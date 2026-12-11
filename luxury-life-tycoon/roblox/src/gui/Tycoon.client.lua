local Players=game:GetService("Players")
local remote=game:GetService("ReplicatedStorage"):WaitForChild("TycoonAction")
local player=Players.LocalPlayer
local gui=Instance.new("ScreenGui")
gui.Name="LuxuryLife";gui.ResetOnSpawn=false;gui.Parent=player:WaitForChild("PlayerGui")
local function label(parent,name,size,pos)
 local t=Instance.new("TextLabel");t.Name=name;t.Size=size;t.Position=pos;t.BackgroundTransparency=1;t.TextColor3=Color3.fromRGB(245,245,245);t.Font=Enum.Font.GothamMedium;t.TextSize=16;t.Parent=parent;return t
end
local function button(parent,name,size,pos)
 local b=Instance.new("TextButton");b.Size=size;b.Position=pos;b.Text=name;b.Font=Enum.Font.GothamBold;b.TextSize=16;b.BackgroundColor3=Color3.fromRGB(230,190,100);b.TextColor3=Color3.fromRGB(24,34,49);b.Parent=parent
 local c=Instance.new("UICorner");c.CornerRadius=UDim.new(0,8);c.Parent=b;return b
end
local hud=Instance.new("Frame");hud.Size=UDim2.fromOffset(240,78);hud.Position=UDim2.fromOffset(12,8);hud.BackgroundColor3=Color3.fromRGB(24,34,49);hud.Parent=gui
local cash=label(hud,"Cash",UDim2.new(1,-12,0,30),UDim2.fromOffset(6,4))
local income=label(hud,"Income",UDim2.new(1,-12,0,24),UDim2.fromOffset(6,34))
cash.Text="Loading account...";income.Text="Explore the city"
local toggle=button(gui,"Portfolio",UDim2.fromOffset(110,44),UDim2.new(1,-122,0,8))
local panel=Instance.new("Frame");panel.AnchorPoint=Vector2.new(1,0);panel.Position=UDim2.new(1,-12,0,60);panel.Size=UDim2.new(.8,0,.65,0);panel.BackgroundColor3=Color3.fromRGB(24,34,49);panel.Visible=false;panel.Parent=gui
local limit=Instance.new("UISizeConstraint");limit.MaxSize=Vector2.new(380,500);limit.Parent=panel
local title=label(panel,"Title",UDim2.new(1,0,0,44),UDim2.new());title.Text="Your portfolio"
local list=Instance.new("ScrollingFrame");list.Position=UDim2.fromOffset(8,48);list.Size=UDim2.new(1,-16,1,-56);list.AutomaticCanvasSize=Enum.AutomaticSize.Y;list.CanvasSize=UDim2.new();list.BackgroundTransparency=1;list.ScrollBarThickness=5;list.Parent=panel
local layout=Instance.new("UIListLayout");layout.Padding=UDim.new(0,6);layout.Parent=list
-- Courier navigation: local-only marker, server-owned target and payout.
local delivery=label(gui,"Delivery",UDim2.new(1,-24,0,38),UDim2.fromOffset(12,90))
delivery.BackgroundTransparency=.15;delivery.BackgroundColor3=Color3.fromRGB(24,34,49)
delivery.TextWrapped=true;delivery.Visible=false
local markerPart=Instance.new("Part")
markerPart.Name="LocalCourierMarker";markerPart.Anchored=true;markerPart.CanCollide=false;markerPart.CanTouch=false;markerPart.CanQuery=false;markerPart.Transparency=1;markerPart.Size=Vector3.new(1,1,1)
local billboard=Instance.new("BillboardGui");billboard.Size=UDim2.fromOffset(150,54);billboard.AlwaysOnTop=true;billboard.StudsOffset=Vector3.new(0,5,0);billboard.Parent=markerPart
local destination=label(billboard,"Destination",UDim2.fromScale(1,1),UDim2.new());destination.Text="DELIVERY";destination.TextColor3=Color3.fromRGB(90,240,255);destination.TextStrokeTransparency=.2
local function updateDelivery()
 local target=player:GetAttribute("DeliveryTargetPosition")
 local status=player:GetAttribute("DeliveryStatus")
 delivery.Visible=type(status)=="string" and status~=""
 delivery.Text=type(status)=="string" and status or ""
 if typeof(target)=="Vector3" then
 markerPart.Position=target;markerPart.Parent=workspace
 local root=player.Character and player.Character:FindFirstChild("HumanoidRootPart")
 destination.Text=root and string.format("DELIVERY\n%d studs",math.floor((root.Position-target).Magnitude)) or "DELIVERY"
 else markerPart.Parent=nil end
end
player:GetAttributeChangedSignal("DeliveryStatus"):Connect(updateDelivery)
player:GetAttributeChangedSignal("DeliveryTargetPosition"):Connect(updateDelivery)
gui.Destroying:Connect(function() markerPart:Destroy() end)
updateDelivery()

local rows={}
toggle.Activated:Connect(function() panel.Visible=not panel.Visible;toggle.Text=panel.Visible and "Close" or "Portfolio" end)
local function refresh()
 local ok,s=pcall(function() return remote:InvokeServer("status") end)
 if not ok or not s then income.Text="Connecting...";return end
 local total=0
 cash.Text="Cash: $"..math.floor(s.cash)
 for i,item in ipairs(s.catalog) do
 local owned=s.owned[tostring(i)]==true
 if owned then total+=item[3] end
 if not rows[i] then
 local row=label(list,"Asset"..i,UDim2.new(1,-8,0,54),UDim2.new());row.TextWrapped=true;row.BackgroundTransparency=.15;row.BackgroundColor3=Color3.fromRGB(45,57,73);row.LayoutOrder=i;rows[i]=row
 end
 rows[i].Text=item[1].." | "..(owned and "Owned" or "$"..item[2]).."\n"..(owned and ("Income $"..item[3].."/s") or "Visit location to purchase")
 end
 income.Text="Passive income: $"..total.."/s"
end
while gui.Parent do updateDelivery();refresh();task.wait(1.5) end
