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
local function refresh()
 local target = player:GetAttribute("DeliveryTargetPosition")
 local id = player:GetAttribute("DeliveryTarget")
 local character = player.Character
 local root = character and character:FindFirstChild("HumanoidRootPart")
 local humanoid = character and character:FindFirstChildOfClass("Humanoid")
 marker.Enabled = typeof(target) == "Vector3" and typeof(id) == "number" and root ~= nil and humanoid ~= nil and humanoid.Health > 0
 if not marker.Enabled then return end
 anchor.Position = target + Vector3.new(0,5,0)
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
