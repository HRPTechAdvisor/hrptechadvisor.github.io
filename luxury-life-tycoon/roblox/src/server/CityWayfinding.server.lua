-- Original procedural navigation signs; no external assets.
local Workspace = game:GetService("Workspace")
local folder = Instance.new("Folder")
folder.Name = "LuxuryCityWayfinding"
folder.Parent = Workspace
local seen = {}
local function attach(prompt)
 if not prompt:IsA("ProximityPrompt") or seen[prompt] then return end
 local anchor = prompt.Parent
 if not anchor or not (anchor:IsA("BasePart") or anchor:IsA("Attachment")) then return end
 local sign = Instance.new("BillboardGui")
 sign.Name = "DestinationSign"
 sign.Adornee = anchor
 sign.Size = UDim2.fromOffset(180, 54)
 sign.StudsOffsetWorldSpace = Vector3.new(0, 5, 0)
 sign.MaxDistance = 95
 sign.AlwaysOnTop = false
 sign.Parent = folder
 local label = Instance.new("TextLabel")
 label.Size = UDim2.fromScale(1,1)
 label.BackgroundColor3 = Color3.fromRGB(24,34,49)
 label.BackgroundTransparency = 0.15
 label.TextColor3 = Color3.fromRGB(245,215,145)
 label.Font = Enum.Font.GothamBold
 label.TextScaled = true
 label.TextWrapped = true
 label.Parent = sign
 local corner = Instance.new("UICorner")
 corner.CornerRadius = UDim.new(0,8)
 corner.Parent = label
 local function refresh()
  label.Text = prompt.ObjectText ~= "" and prompt.ObjectText or prompt.ActionText
  sign.Enabled = prompt.Enabled and label.Text ~= ""
 end
 local connections = {}
 seen[prompt] = true
 for _, property in ipairs({"ObjectText","ActionText","Enabled"}) do
  table.insert(connections,prompt:GetPropertyChangedSignal(property):Connect(refresh))
 end
 table.insert(connections,prompt.AncestryChanged:Connect(function()
  if not prompt:IsDescendantOf(Workspace) then
   for _, connection in ipairs(connections) do connection:Disconnect() end
   seen[prompt] = nil
   sign:Destroy()
  end
 end))
 refresh()
end
Workspace.DescendantAdded:Connect(attach)
for _, descendant in ipairs(Workspace:GetDescendants()) do attach(descendant) end
