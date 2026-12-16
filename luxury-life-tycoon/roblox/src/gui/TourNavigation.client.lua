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
marker.TextScaled = true
local textConstraint = Instance.new("UITextSizeConstraint")
textConstraint.MinTextSize = 9
textConstraint.MaxTextSize = 15
textConstraint.Parent = marker
marker.Visible = false
marker.Parent = gui
local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0, 10)
corner.Parent = marker
-- Persistent career progress is informational; rewards remain server-owned.
local career = Instance.new("TextLabel")
career.Name = "CareerProgress"
career.AnchorPoint = Vector2.new(0.5, 0)
career.Position = UDim2.new(0.5, 0, 0, 8)
career.Size = UDim2.new(0.8, 0, 0, 44)
career.BackgroundColor3 = Color3.fromRGB(20, 31, 45)
career.BackgroundTransparency = 0.15
career.TextColor3 = Color3.fromRGB(255, 224, 140)
career.Font = Enum.Font.GothamBold
career.TextWrapped = true
career.TextScaled = true
career.Visible = false
career.Parent = gui
local careerLimit = Instance.new("UITextSizeConstraint")
careerLimit.MinTextSize = 10
careerLimit.MaxTextSize = 15
careerLimit.Parent = career
local careerCorner = Instance.new("UICorner")
careerCorner.CornerRadius = UDim.new(0, 10)
careerCorner.Parent = career
local function refreshCareer()
    local count = player:GetAttribute("LifetimeTours")
    if typeof(count) ~= "number" or count ~= count or count < 0 or count > 1000000000 then
        career.Visible = false
        return
    end
    count = math.floor(count)
    local status = player:GetAttribute("TourStatus")
    local deliveries = player:GetAttribute("LifetimeDeliveries")
    if typeof(deliveries) == "number" and deliveries == deliveries and deliveries >= 0 and deliveries <= 1000000000 and (player:GetAttribute("DeliveryTargetPosition") ~= nil or (player:GetAttribute("TourTargetPosition") == nil and player:GetAttribute("DeliveryStatus") ~= nil)) then
        deliveries = math.floor(deliveries)
        local progress = deliveries == 1000000000 and "Courier milestone limit reached" or string.format("%d deliveries | %d until next $500 bonus", deliveries, 5 - deliveries % 5)
        local deliveryStatus = player:GetAttribute("DeliveryStatus")
        career.Text = progress .. (typeof(deliveryStatus) == "string" and ("\n" .. deliveryStatus) or "")
        career.Visible = true
        return
    end
    local progress = count == 1000000000 and "Career milestone limit reached"
        or string.format("%d tours | %d until next $1,000 bonus", count, 5 - count % 5)
    career.Text = progress .. (typeof(status) == "string" and ("\n" .. status) or "")
    career.Visible = true
end
local careerConnections = {
    player:GetAttributeChangedSignal("LifetimeTours"):Connect(refreshCareer),
    player:GetAttributeChangedSignal("TourStatus"):Connect(refreshCareer),
    player:GetAttributeChangedSignal("LifetimeDeliveries"):Connect(refreshCareer),
    player:GetAttributeChangedSignal("DeliveryStatus"):Connect(refreshCareer),
    player:GetAttributeChangedSignal("DeliveryTargetPosition"):Connect(refreshCareer),
    player:GetAttributeChangedSignal("TourTargetPosition"):Connect(refreshCareer),
}
refreshCareer()
local connection = RunService.RenderStepped:Connect(function()
    local target = player:GetAttribute("TourTargetPosition")
    local delivery = typeof(target) ~= "Vector3"
    if delivery then target = player:GetAttribute("DeliveryTargetPosition") end
    local accent = delivery and Color3.fromRGB(120, 220, 255) or Color3.fromRGB(255, 224, 140)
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
    if size.X < 100 or size.Y < 80 then
        marker.Visible = false
        return
    end
    local compact = size.X < 360 or size.Y < 260
    local width = compact and 100 or 132
    local height = compact and 36 or 42
    marker.Size = UDim2.fromOffset(width, height)
    textConstraint.MaxTextSize = compact and 12 or 15
    local padding = Vector2.new(width * 0.5 + 4, height * 0.5 + 3)
    local center = size * 0.5
    local half = center - padding
    if half.X <= 0 or half.Y <= 0 then
        marker.Visible = false
        return
    end
    local delta = Vector2.new(point.X, point.Y) - center
    if point.Z <= 0 then
        local localTarget = camera.CFrame:PointToObjectSpace(target)
        delta = Vector2.new(localTarget.X, -localTarget.Y)
        if delta.Magnitude < 0.001 then
            delta = Vector2.new(0, 1)
        end
    end
    local ratio = math.max(math.abs(delta.X) / half.X, math.abs(delta.Y) / half.Y)
    local offscreen = not onScreen or point.Z <= 0 or ratio > 1
    if offscreen and ratio > 0 then
        delta = delta / ratio
    end
    local x = math.clamp(center.X + delta.X, padding.X, size.X - padding.X)
    local y = math.clamp(center.Y + delta.Y, padding.Y, size.Y - padding.Y)
    local distance = math.floor((root.Position - target).Magnitude + 0.5)
    local direction = ""
    if offscreen then
        if math.abs(delta.X) / half.X >= math.abs(delta.Y) / half.Y then
            direction = delta.X >= 0 and " >" or " <"
        else
            direction = delta.Y >= 0 and " v" or " ^"
        end
    end
    marker.Position = UDim2.fromOffset(x, y)
    marker.Text = string.format("%s%s\n%d studs", delivery and "COURIER" or "TOUR", direction, distance)
    if distance <= 12 and not offscreen then
        marker.Text = string.format("%s\n%d studs", delivery and "DROP-OFF" or "LANDMARK", distance)
    end
    local deadline = player:GetAttribute(delivery and "DeliveryDeadline" or "TourDeadline")
    if typeof(deadline) == "number" then
        local remaining = math.max(0, math.ceil(deadline - workspace:GetServerTimeNow()))
        marker.Text = marker.Text .. string.format(" | %ds", remaining)
        marker.TextColor3 = remaining <= 15 and Color3.fromRGB(255, 150, 120) or accent
    else
        marker.TextColor3 = accent
    end
    marker.Visible = true
end)
gui.Destroying:Connect(function()
    connection:Disconnect()
    for _, listener in ipairs(careerConnections) do
        listener:Disconnect()
    end
end)
