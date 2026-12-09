-- Original server-authoritative timed city challenge.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local folder = Instance.new("Folder")
folder.Name = "CitySprint"
folder.Parent = workspace
local active = {}
local records = {}
local points = {Vector3.new(0,1,0), Vector3.new(0,1,30), Vector3.new(30,1,30), Vector3.new(30,1,0)}
local function status(player, value)
    if not active[player] then player:SetAttribute("CitySprintDeadline", nil) end
    player:SetAttribute("CitySprintStatus", value)
end
local function near(player, position)
    local character = player.Character
    local root = character and character:FindFirstChild("HumanoidRootPart")
    local humanoid = character and character:FindFirstChildOfClass("Humanoid")
    return root and humanoid and humanoid.Health > 0 and (root.Position-position).Magnitude <= 12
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
            if active[player] then return end
            active[player] = {started=now,next=2,last=now}
            player:SetAttribute("CitySprintDeadline", workspace:GetServerTimeNow()+120)
            status(player,"Sprint started: find checkpoint 2")
            return
        end
        local run = active[player]
        if not run or run.next ~= index or now-run.last < 0.5 then return end
        if now-run.started > 120 then
            active[player] = nil
            status(player,"Sprint expired")
            return
        end
        run.last = now
        run.next += 1
        if index == #points then
            local elapsed = math.floor((now-run.started)*100)/100
            records[player] = math.min(records[player] or math.huge,elapsed)
            player:SetAttribute("CitySprintBestSeconds",records[player])
            active[player] = nil
            status(player,"Finished in "..elapsed.." seconds")
        else
            status(player,"Find checkpoint "..run.next)
        end
    end)
end
local accumulator = 0
RunService.Heartbeat:Connect(function(dt)
    accumulator += dt
    if accumulator < 1 then return end
    accumulator = 0
    for player, run in pairs(active) do
        local character = player.Character
        local humanoid = character and character:FindFirstChildOfClass("Humanoid")
        if not humanoid or humanoid.Health <= 0 then
            active[player] = nil
            status(player,"Sprint expired: character unavailable")
        elseif os.clock()-run.started > 120 then
            active[player] = nil
            status(player,"Sprint expired")
        end
    end
end)
Players.PlayerRemoving:Connect(function(player)
    active[player] = nil
    records[player] = nil
end)
