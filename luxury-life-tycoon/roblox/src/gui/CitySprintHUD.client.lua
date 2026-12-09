-- Original responsive challenge HUD; server attributes are authoritative.
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local gui = Instance.new("ScreenGui")
gui.Name = "CitySprintHUD"
gui.ResetOnSpawn = false
gui.Parent = player:WaitForChild("PlayerGui")
local panel = Instance.new("Frame")
panel.AnchorPoint = Vector2.new(0.5,0)
panel.Position = UDim2.new(0.5,0,0,94)
panel.Size = UDim2.new(0.9,0,0,88)
panel.BackgroundColor3 = Color3.fromRGB(24,34,49)
panel.Visible = false
panel.Parent = gui
local constraint = Instance.new("UISizeConstraint")
constraint.MaxSize = Vector2.new(340,88)
constraint.Parent = panel
local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0,8)
corner.Parent = panel
local function label(y,h,size)
    local t = Instance.new("TextLabel")
    t.Position = UDim2.fromOffset(8,y)
    t.Size = UDim2.new(1,-16,0,h)
    t.BackgroundTransparency = 1
    t.TextColor3 = Color3.fromRGB(245,245,245)
    t.Font = Enum.Font.GothamMedium
    t.TextSize = size
    t.TextWrapped = true
    t.Parent = panel
    return t
end
local status = label(3,36,15)
local detail = label(39,23,13)
local progress = label(62,22,12)
local generation = 0
local function updateDetail()
    local best = player:GetAttribute("CitySprintBestSeconds")
    local deadline = player:GetAttribute("CitySprintDeadline")
    local record = type(best) == "number" and string.format("Best %.2fs",best) or "4 checkpoints"
    if type(deadline) == "number" then
        local remaining = math.max(0, math.ceil(deadline-workspace:GetServerTimeNow()))
        detail.Text = string.format("%d:%02d remaining | %s", math.floor(remaining/60),remaining%60,record)
    else
        detail.Text = "City Sprint | "..record
    end
    local count = player:GetAttribute("CitySprintCompletedCount") or 0
    local last = player:GetAttribute("CitySprintLastSeconds")
    progress.Text = string.format("Session runs: %d", count)
    if type(last) == "number" then
        progress.Text ..= string.format(" | Last %.2fs", last)
    end
end
local function refresh()
    generation += 1
    local token = generation
    local value = player:GetAttribute("CitySprintStatus")
    if type(value) ~= "string" or value == "" then
        panel.Visible = false
        return
    end
    status.Text = value
    updateDetail()
    panel.Visible = true
    if string.find(value,"Finished",1,true) or string.find(value,"expired",1,true) then
        task.delay(8,function()
            if generation == token then panel.Visible = false end
        end)
    end
end
player:GetAttributeChangedSignal("CitySprintStatus"):Connect(refresh)
player:GetAttributeChangedSignal("CitySprintBestSeconds"):Connect(updateDetail)
player:GetAttributeChangedSignal("CitySprintCompletedCount"):Connect(updateDetail)
player:GetAttributeChangedSignal("CitySprintLastSeconds"):Connect(updateDetail)
refresh()

player:GetAttributeChangedSignal("CitySprintDeadline"):Connect(updateDetail)
task.spawn(function()
    while gui.Parent do
        if panel.Visible then updateDetail() end
        task.wait(0.25)
    end
end)
