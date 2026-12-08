local remote=game:GetService("ReplicatedStorage"):WaitForChild("TycoonAction")
local gui=Instance.new("ScreenGui");gui.Name="LuxuryLife";gui.ResetOnSpawn=false;gui.Parent=game.Players.LocalPlayer:WaitForChild("PlayerGui")
local panel=Instance.new("Frame");panel.Size=UDim2.new(.46,0,.78,0);panel.Position=UDim2.fromScale(.02,.08);panel.BackgroundColor3=Color3.fromRGB(24,34,49);panel.Parent=gui
local layout=Instance.new("UIListLayout");layout.Padding=UDim.new(0,4);layout.Parent=panel
local title=Instance.new("TextLabel");title.Size=UDim2.new(1,0,0,42);title.BackgroundTransparency=1;title.TextColor3=Color3.new(1,1,1);title.TextScaled=true;title.Parent=panel
local function button(parent,label)
 local b=Instance.new("TextButton");b.Size=UDim2.new(1,-8,0,40);b.Text=label;b.TextScaled=true;b.BackgroundColor3=Color3.fromRGB(234,196,107);b.Parent=parent;return b
end
local work=button(panel,"Work +$50")
local list=Instance.new("ScrollingFrame");list.Size=UDim2.new(1,0,1,-94);list.AutomaticCanvasSize=Enum.AutomaticSize.Y;list.CanvasSize=UDim2.new();list.Parent=panel
local ll=Instance.new("UIListLayout");ll.Parent=list
local buttons={}
local function refresh(action,id)
 local ok,s=pcall(function() return remote:InvokeServer(action,id) end)
 if not ok or not s then return end
 title.Text="Cash: $"..s.cash
 for i,item in ipairs(s.catalog) do
 if not buttons[i] then local b=button(list,item[1]);buttons[i]=b;b.Activated:Connect(function() refresh("buy",i) end) end
 buttons[i].Text=item[1]..(s.owned[tostring(i)] and " — Owned" or " — $"..item[2])
 end
end
work.Activated:Connect(function() refresh("work") end)
while true do refresh("status");task.wait(1) end