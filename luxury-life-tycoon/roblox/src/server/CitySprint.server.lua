-- Original server-authoritative timed city challenge.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local folder = Instance.new("Folder")
folder.Name = "CitySprint"
folder.Parent = workspace
local active = {}
local records = {}
local nextStart = {}
local START_COOLDOWN = 5
local MAX_CHECKPOINT_SPEED = 40
local CHECKPOINT_RADIUS = 12
local MAX_SAMPLE_SPEED = 48
local SAMPLE_TOLERANCE = 4
local DataStoreService = game:GetService("DataStoreService")
local store = not RunService:IsStudio() and DataStoreService:GetDataStore("CitySprintRecords_v1") or nil
local pending = 0
-- Coalesce concurrent improvements per user to avoid flooding DataStore.
local queuedRecords = {}
local savingUsers = {}
local function valid(value)
    return type(value) == "number" and value >= 0 and value <= 120
end
local function mergeRecord(player, value)
    if not valid(value) or player.Parent ~= Players then return end
    records[player] = math.min(records[player] or math.huge, value)
    player:SetAttribute("CitySprintBestSeconds", records[player])
end
local function loadRecord(player)
    if not store then return end
    for attempt = 1, 3 do
        if player.Parent ~= Players then return end
        local ok, value = pcall(function() return store:GetAsync(tostring(player.UserId)) end)
        if ok then
            mergeRecord(player, value)
            return
        end
        if attempt < 3 then task.wait(attempt) end
    end
    warn("City Sprint record load failed after three attempts")
end
Players.PlayerAdded:Connect(loadRecord)
for _, player in ipairs(Players:GetPlayers()) do task.spawn(loadRecord, player) end
local function saveRecord(userId, value)
    if not store or not valid(value) then return end
    queuedRecords[userId] = math.min(queuedRecords[userId] or math.huge, value)
    if savingUsers[userId] then return end
    savingUsers[userId] = true
    pending += 1
    task.spawn(function()
        while queuedRecords[userId] do
            local target = queuedRecords[userId]
            queuedRecords[userId] = nil
            for attempt = 1, 3 do
                local ok = pcall(function()
                    store:UpdateAsync(tostring(userId), function(old)
                        return valid(old) and math.min(old, target) or target
                    end)
                end)
                if ok then break end
                if attempt == 3 then
                    warn("City Sprint record save failed")
                else
                    task.wait(attempt)
                end
            end
        end
        savingUsers[userId] = nil
        pending -= 1
    end)
end
game:BindToClose(function()
    local deadline = os.clock() + 25
    while pending > 0 and os.clock() < deadline do task.wait(0.1) end
end)
local points = {Vector3.new(0,1,0), Vector3.new(0,1,30), Vector3.new(30,1,30), Vector3.new(30,1,0)}
local function status(player, value)
    if not active[player] then player:SetAttribute("CitySprintDeadline", nil) end
    player:SetAttribute("CitySprintStatus", value)
end
local function clearRun(player)
    local run = active[player]
    active[player] = nil
    if run and run.seatConnection then run.seatConnection:Disconnect() end
    if run and run.deathConnection then run.deathConnection:Disconnect() end
    if run and run.characterConnection then run.characterConnection:Disconnect() end
end
local function cancelRun(player, reason)
    clearRun(player)
    nextStart[player] = os.clock() + START_COOLDOWN
    status(player, reason)
end
local function near(player, position)
    local character = player.Character
    local root = character and character:FindFirstChild("HumanoidRootPart")
    local humanoid = character and character:FindFirstChildOfClass("Humanoid")
    return root and humanoid and humanoid.Health > 0 and not humanoid.SeatPart and (root.Position-position).Magnitude <= CHECKPOINT_RADIUS
end
for index, position in ipairs(points) do
    local pad = Instance.new("Part")
    pad.Name = "SprintCheckpoint"..index
    pad.Size = Vector3.new(6,0.4,6)
    pad.Position = position
    pad.Anchored = true
    pad.CanCollide = false
    pad.Material = Enum.Material.Neon
    pad.Color = Color3.fromRGB(45,180,240)
    pad.Parent = folder
    local prompt = Instance.new("ProximityPrompt")
    prompt.ActionText = index == 1 and "Start sprint" or "Check in"
    prompt.ObjectText = "City Sprint "..index.."/"..#points
    prompt.MaxActivationDistance = 10
    prompt.RequiresLineOfSight = true
    prompt.Parent = pad
    prompt.Triggered:Connect(function(player)
        if not near(player,position) then return end
        local now = os.clock()
        if index == 1 then
            if active[player] or now < (nextStart[player] or 0) then return end
            nextStart[player] = now + START_COOLDOWN
            active[player] = {started=now,next=2,last=now,lastPosition=player.Character.HumanoidRootPart.Position,character=player.Character,sampleTime=now,samplePosition=player.Character.HumanoidRootPart.Position}
            local run = active[player]
            local humanoid = player.Character:FindFirstChildOfClass("Humanoid")
            run.seatConnection = humanoid.Seated:Connect(function(isSeated)
                if isSeated and active[player] == run then
                    cancelRun(player,"Sprint cancelled: complete the route on foot")
                end
            end)
            run.deathConnection = humanoid.Died:Connect(function()
                if active[player] == run then
                    cancelRun(player,"Sprint expired: character died")
                end
            end)
            run.characterConnection = player.CharacterRemoving:Connect(function(character)
                if active[player] == run and character == run.character then
                    cancelRun(player,"Sprint expired: character removed")
                end
            end)
            player:SetAttribute("CitySprintDeadline", workspace:GetServerTimeNow()+120)
            status(player,"Sprint started: find checkpoint 2")
            return
        end
        local run = active[player]
        if not run then return end
        if run.character ~= player.Character then
            cancelRun(player,"Sprint expired: character changed")
            return
        end
        if run.next ~= index then return end
        local observedPosition = player.Character.HumanoidRootPart.Position
        -- Use both observed travel and the minimum distance between checkpoint zones.
        local zoneDistance = math.max(0, (points[index] - points[index-1]).Magnitude - 2 * CHECKPOINT_RADIUS)
        local minimumTravel = math.max(0.5, zoneDistance / MAX_CHECKPOINT_SPEED, (observedPosition - run.lastPosition).Magnitude / MAX_CHECKPOINT_SPEED)
        if now-run.started >= 120 then
            cancelRun(player,"Sprint expired")
            return
        end
        -- Validate the final unsampled movement segment before accepting a checkpoint.
        -- Otherwise a teleport immediately before the prompt can bypass Heartbeat.
        if (observedPosition-run.samplePosition).Magnitude > MAX_SAMPLE_SPEED * (now-run.sampleTime) + SAMPLE_TOLERANCE then
            cancelRun(player,"Sprint cancelled: movement exceeded limit")
            return
        end
        if now-run.last < minimumTravel then return end
        run.last = now
        run.lastPosition = observedPosition
        run.next += 1
        if index == #points then
            local elapsed = math.floor((now-run.started)*100)/100
            player:SetAttribute("CitySprintCompletedCount", (player:GetAttribute("CitySprintCompletedCount") or 0) + 1)
            player:SetAttribute("CitySprintLastSeconds", elapsed)
            nextStart[player] = now + START_COOLDOWN
            local previous = records[player]
            mergeRecord(player, elapsed)
            if not previous or elapsed < previous then saveRecord(player.UserId, elapsed) end
            clearRun(player)
            status(player,"Finished in "..elapsed.." seconds")
        else
            status(player,"Find checkpoint "..run.next)
        end
    end)
end
-- Sample movement between prompts, not only at checkpoint arrival.
local accumulator = 0
RunService.Heartbeat:Connect(function(dt)
    accumulator += dt
    if accumulator < 0.25 then return end
    accumulator = 0
    for player, run in pairs(active) do
        local character = player.Character
        local humanoid = character and character:FindFirstChildOfClass("Humanoid")
        if character ~= run.character or not humanoid or humanoid.Health <= 0 then
            cancelRun(player,"Sprint expired: character unavailable")
        elseif humanoid.SeatPart then
            cancelRun(player,"Sprint cancelled: complete the route on foot")
        elseif os.clock()-run.started >= 120 then
            cancelRun(player,"Sprint expired")
        else
            local root = character:FindFirstChild("HumanoidRootPart")
            local now = os.clock()
            if not root then
                cancelRun(player,"Sprint expired: character unavailable")
            elseif (root.Position-run.samplePosition).Magnitude > MAX_SAMPLE_SPEED * (now-run.sampleTime) + SAMPLE_TOLERANCE then
                cancelRun(player,"Sprint cancelled: movement exceeded limit")
            else
                run.samplePosition = root.Position
                run.sampleTime = now
            end
        end
    end
end)
Players.PlayerRemoving:Connect(function(player)
    clearRun(player)
    records[player] = nil
    nextStart[player] = nil
end)
