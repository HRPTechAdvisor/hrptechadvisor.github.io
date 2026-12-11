-- Original client-only courier navigation; rewards remain server-authoritative.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local player = Players.LocalPlayer
local gui = Instance.new("ScreenGui")
gui.Name = "CourierNavigation"
gui.ResetOnSpawn = false
gui.Parent = player:WaitForChild("PlayerGui")
local marker = Instance.new("BillboardGui")
marker.Name = "CourierWaypoint"
marker.Size = UDim2.fromOffset(180, 64)
marker.AlwaysOnTop = true
marker.Enabled = false
marker.Parent = gui
local anchor = Instance.new("Part")
anchor.Name = "LocalCourierWaypoint"
anchor.Size = Vector3.new(1,1,1)
anchor.Transparency = 1
anchor.Anchored = true
anchor.CanCollide = false
anchor.CanTouch = false
anchor.CanQuery = false
anchor.Parent = workspace
marker.Adornee = anchor
local label = Instance.new("TextLabel")
label.Size = UDim2.fromScale(1,1)
label.BackgroundColor3 = Color3.fromRGB(20,35,48)
label.BackgroundTransparency = 0.15
label.TextColor3 = Color3.fromRGB(120,240,255)
label.Font = Enum.Font.GothamBold
label.TextSize = 16
label.TextWrapped = true
label.Parent = marker
local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0,10)
corner.Parent = label
-- Screen-space guidance remains visible when the destination is off camera.
local hud = Instance.new("TextLabel")
hud.Name = "CourierDirection"
hud.AnchorPoint = Vector2.new(0.5, 0)
hud.Position = UDim2.new(0.5, 0, 0, 12)
hud.Size = UDim2.new(0.8, 0, 0, 48)
hud.BackgroundColor3 = Color3.fromRGB(20,35,48)
hud.BackgroundTransparency = 0.15
hud.TextColor3 = Color3.fromRGB(120,240,255)
hud.Font = Enum.Font.GothamBold
hud.TextSize = 16
hud.TextWrapped = true
hud.Visible = false
hud.Parent = gui
local limit = Instance.new("UISizeConstraint")
limit.MaxSize = Vector2.new(320,48)
limit.Parent = hud
local hudCorner = Instance.new("UICorner")
hudCorner.CornerRadius = UDim.new(0,10)
hudCorner.Parent = hud
local function refresh()
 local target = player:GetAttribute("DeliveryTargetPosition")
 local id = player:GetAttribute("DeliveryTarget")
 local character = player.Character
 local root = character and character:FindFirstChild("HumanoidRootPart")
 local humanoid = character and character:FindFirstChildOfClass("Humanoid")
 marker.Enabled = typeof(target) == "Vector3" and typeof(id) == "number" and root ~= nil and humanoid ~= nil and humanoid.Health > 0
 hud.Visible = marker.Enabled
 if not marker.Enabled then return end
 anchor.Position = target + Vector3.new(0,5,0)
 local camera = workspace.CurrentCamera
 local direction = "DESTINATION"
 if camera then
  local relative = camera.CFrame:PointToObjectSpace(target)
  local _, onScreen = camera:WorldToViewportPoint(target)
  if not onScreen or relative.Z >= 0 then
   if math.abs(relative.X) < 1 and relative.Z >= 0 then
    direction = "TURN AROUND"
   elseif relative.X < 0 then
    direction = "TURN LEFT"
   else
    direction = "TURN RIGHT"
   end
  end
 end
 hud.Text = string.format("%s  |  %d studs", direction, math.floor((root.Position-target).Magnitude+0.5))
 label.Text = string.format("DELIVERY %d\n%d studs", id, math.floor((root.Position-target).Magnitude+0.5))
end
local elapsed = 0
local connection = RunService.Heartbeat:Connect(function(dt)
 elapsed += dt
 if elapsed >= 0.2 then elapsed = 0; refresh() end
end)
script.Destroying:Connect(function()
 connection:Disconnect()
 gui:Destroy()
 anchor:Destroy()
end)
refresh()
