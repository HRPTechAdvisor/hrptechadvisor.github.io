-- Original HRP Game Studios session bonus HUD.
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local playerGui = player:WaitForChild("PlayerGui")
local gui = Instance.new("ScreenGui")
gui.Name = "HRPSessionBonusHUD"
gui.ResetOnSpawn = false
gui.DisplayOrder = 8
gui.ScreenInsets = Enum.ScreenInsets.CoreUISafeInsets
gui.Parent = playerGui
local panel = Instance.new("Frame")
panel.AnchorPoint = Vector2.new(1, 0)
panel.Position = UDim2.new(1, -12, 0, 12)
panel.Size = UDim2.new(1, -24, 0, 76)
local constraint = Instance.new("UISizeConstraint")
constraint.MaxSize = Vector2.new(240, 76)
constraint.Parent = panel
panel.BackgroundColor3 = Color3.fromRGB(24, 29, 40)
panel.BackgroundTransparency = 0.12
panel.Parent = gui
local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 10)
corner.Parent = panel
local label = Instance.new("TextLabel")
label.Size = UDim2.new(1, -20, 1, -16)
label.Position = UDim2.fromOffset(10, 8)
label.BackgroundTransparency = 1
label.TextColor3 = Color3.fromRGB(240, 230, 190)
label.Font = Enum.Font.GothamMedium
label.TextScaled = true
local textConstraint = Instance.new("UITextSizeConstraint")
textConstraint.MinTextSize = 12
textConstraint.MaxTextSize = 17
textConstraint.Parent = label
label.TextXAlignment = Enum.TextXAlignment.Left
label.TextWrapped = true
label.TextYAlignment = Enum.TextYAlignment.Center
label.Parent = panel
local function refresh()
    local credits = player:GetAttribute("SessionBonusCredits")
    local deadline = player:GetAttribute("SessionBonusDeadline")
    local seconds = player:GetAttribute("SessionBonusSeconds")
    if typeof(deadline) == "number" then
        seconds = math.max(0, math.ceil(deadline - workspace:GetServerTimeNow()))
    end
    if typeof(credits) ~= "number" or typeof(seconds) ~= "number" then
        label.Text = "Session bonus: loading..."
        return
    end
    seconds = math.max(0, math.floor(seconds))
    local nextText = string.format("Session bonus: %d credits\nNext reward: %d:%02d", credits, math.floor(seconds / 60), seconds % 60)
    if label.Text ~= nextText then label.Text = nextText end
end
player:GetAttributeChangedSignal("SessionBonusCredits"):Connect(refresh)
player:GetAttributeChangedSignal("SessionBonusSeconds"):Connect(refresh)
player:GetAttributeChangedSignal("SessionBonusDeadline"):Connect(refresh)
refresh()
-- Local clock rendering avoids depending on per-second server replication.
task.spawn(function()
    while gui.Parent do
        task.wait(0.25)
        if gui.Parent then refresh() end
    end
end)
