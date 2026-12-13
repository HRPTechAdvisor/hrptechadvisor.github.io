-- Original HRP Game Studios session reward service.
-- Rewards are server-authoritative and independent of persistent currency.
local Players = game:GetService("Players")
local INTERVAL = 300
local REWARD = 100
local sessions = {}

-- Use one replicated server-clock deadline rather than per-second network updates.
local function publishDeadline(player, state)
    player:SetAttribute("SessionBonusDeadline", workspace:GetServerTimeNow() + math.max(0, state.nextReward - os.clock()))
end

local function start(player)
    if sessions[player] then return end
    local state = { nextReward = os.clock() + INTERVAL, credits = 0 }
    sessions[player] = state
    player:SetAttribute("SessionBonusCredits", 0)
    player:SetAttribute("SessionBonusSeconds", INTERVAL)
    publishDeadline(player, state)
end

Players.PlayerAdded:Connect(start)
Players.PlayerRemoving:Connect(function(player)
    sessions[player] = nil
end)
for _, player in Players:GetPlayers() do start(player) end

while true do
    task.wait(1)
    local now = os.clock()
    for player, state in pairs(sessions) do
        if player.Parent == Players then
            if now >= state.nextReward then
                -- Preserve earned intervals across scheduler stalls without countdown drift.
                local earned = math.floor((now - state.nextReward) / INTERVAL) + 1
                state.credits += REWARD * earned
                state.nextReward += INTERVAL * earned
                player:SetAttribute("SessionBonusCredits", state.credits)
                publishDeadline(player, state)
            end
            player:SetAttribute("SessionBonusSeconds", math.max(0, math.ceil(state.nextReward - now)))
        end
    end
end
