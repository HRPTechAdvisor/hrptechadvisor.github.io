-- Original HRP Game Studios sightseeing navigation.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local player = Players.LocalPlayer
local gui = Instance.new("ScreenGui")
gui.Name = "TourNavigation"
gui.ResetOnSpawn = false
gui.DisplayOrder = 8
gui.Parent = player:WaitForChild("PlayerGui")
local marker = Instance.new("TextLabel")
marker.Name = "Waypoint"
marker.AnchorPoint = Vector2.new(0.5, 0.5)
marker.Size = UDim2.fromOffset(132, 42)
marker.BackgroundColor3 = Color3.fromRGB(20, 31, 45)
marker.BackgroundTransparency = 0.15
marker.TextColor3 = Color3.fromRGB(255, 224, 140)
marker.Font = Enum.Font.GothamBold
marker.TextSize = 15
marker.Visible = false
marker.Parent = gui
local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 10)
corner.Parent = marker
local connection = RunService.RenderStepped:Connect(function()
    local target = player:GetAttribute("TourTargetPosition")
    local camera = workspace.CurrentCamera
    local character = player.Character
    local root = character and character:FindFirstChild("HumanoidRootPart")
    local humanoid = character and character:FindFirstChildOfClass("Humanoid")
    if typeof(target) ~= "Vector3" or not camera or not root or not humanoid or humanoid.Health <= 0 then
        marker.Visible = false
        return
    end
    local point, onScreen = camera:WorldToScreenPoint(target + Vector3.new(0, 5, 0))
    local size = gui.AbsoluteSize
    if size.X < 160 or size.Y < 100 then
        marker.Visible = false
        return
    end
    local x, y = point.X, point.Y
    if point.Z <= 0 then
        local localTarget = camera.CFrame:PointToObjectSpace(target)
        x = localTarget.X >= 0 and size.X - 70 or 70
        y = size.Y * 0.5
    end
    x = math.clamp(x, 70, size.X - 70)
    y = math.clamp(y, 24, size.Y - 24)
    local distance = math.floor((root.Position - target).Magnitude + 0.5)
    local direction = ""
    if not onScreen or point.Z <= 0 then
        local localTarget = camera.CFrame:PointToObjectSpace(target)
        direction = localTarget.X >= 0 and " >" or " <"
    end
    marker.Position = UDim2.fromOffset(x, y)
    marker.Text = string.format("TOUR%s\n%d studs", direction, distance)
    marker.Visible = true
end)
gui.Destroying:Connect(function()
    connection:Disconnect()
end)
