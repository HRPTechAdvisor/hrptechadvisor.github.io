-- Original city tour navigation UI. Server remains authoritative.
local Players = game:GetService("Players")
local player = Players.LocalPlayer
local gui = Instance.new("ScreenGui")
gui.Name = "CityTourHUD"
gui.ResetOnSpawn = false
gui.DisplayOrder = 15
gui.Parent = player:WaitForChild("PlayerGui")
local label = Instance.new("TextLabel")
label.AnchorPoint = Vector2.new(.5,0)
label.Position = UDim2.new(.5,0,.12,0)
label.Size = UDim2.new(.8,0,0,64)
label.BackgroundColor3 = Color3.fromRGB(35,24,55)
label.TextColor3 = Color3.fromRGB(255,255,255)
label.TextSize = 16
label.TextWrapped = true
label.Font = Enum.Font.GothamMedium
label.Visible = false
label.Parent = gui
local constraint = Instance.new("UISizeConstraint")
constraint.MaxSize = Vector2.new(360,64)
constraint.Parent = label
local corner = Instance.new("UICorner")
corner.CornerRadius = UDim.new(0,10)
corner.Parent = label
local marker = Instance.new("BillboardGui")
marker.Name = "LocalTourDestination"
marker.Size = UDim2.fromOffset(160,42)
marker.StudsOffset = Vector3.new(0,5,0)
marker.AlwaysOnTop = true
marker.Enabled = false
marker.Parent = gui
local caption = Instance.new("TextLabel")
caption.Size = UDim2.fromScale(1,1)
caption.BackgroundColor3 = Color3.fromRGB(70,40,120)
caption.TextColor3 = Color3.new(1,1,1)
caption.TextScaled = true
caption.Font = Enum.Font.GothamBold
caption.Parent = marker
local revision = 0
local targetName
local function attach()
 local target = targetName and workspace:FindFirstChild(targetName,true)
 marker.Adornee = target and target:IsA("BasePart") and target or nil
 marker.Enabled = marker.Adornee ~= nil
end
local function refresh()
 revision += 1
 local current = revision
 local status = player:GetAttribute("TourStatus")
 local index = type(status) == "string" and string.match(status,"^Visit landmark ([1-3]) of 3$") or nil
 targetName = index and ("Tour Landmark "..index) or nil
 caption.Text = index and ("LANDMARK "..index.." / 3") or ""
 attach()
 label.Text = type(status) == "string" and status or ""
 label.Visible = label.Text ~= ""
 if not index then
  task.delay(6,function()
   if revision == current then label.Visible = false end
  end)
 end
end
player:GetAttributeChangedSignal("TourStatus"):Connect(refresh)
workspace.DescendantAdded:Connect(function(instance)
 if targetName and instance.Name == targetName then attach() end
end)
workspace.DescendantRemoving:Connect(function(instance)
 if marker.Adornee == instance then
  marker.Enabled = false
  marker.Adornee = nil
 end
end)
refresh()

-- Local navigation distance; never used to authorize rewards.
local function updateDistance()
 local target = marker.Adornee
 local character = player.Character
 local root = character and character:FindFirstChild("HumanoidRootPart")
 if not targetName then return end
 local status = player:GetAttribute("TourStatus")
 if type(status) ~= "string" then return end
 local deadline = player:GetAttribute("TourDeadline")
 if type(deadline) == "number" then
  local remaining = math.max(0, math.ceil(deadline - workspace:GetServerTimeNow()))
  status = status .. string.format("  |  %d:%02d", math.floor(remaining/60), remaining%60)
 end
 if target and root and root:IsA("BasePart") then
  local distance = math.floor((root.Position - target.Position).Magnitude + .5)
  label.Text = status .. "  |  " .. distance .. " studs"
  caption.Text = "DESTINATION  |  " .. distance .. " studs"
 else
  label.Text = status .. "  |  Locating..."
 end
end
task.spawn(function()
 while gui.Parent do
  updateDistance()
  task.wait(.25)
 end
end)
