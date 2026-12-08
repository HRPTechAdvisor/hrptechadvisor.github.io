local Players=game:GetService("Players")
local ReplicatedStorage=game:GetService("ReplicatedStorage")
local catalog={{"Coffee Stand",100,10},{"Restaurant",750,65},{"Hotel",5000,400},{"Tech Company",25000,2200},{"Apartment",1500,20},{"Penthouse",12000,150},{"Mansion",80000,1000},{"Sports Car",3000,0},{"Supercar",25000,0},{"Hypercar",150000,0}}
local remote=Instance.new("RemoteFunction")
remote.Name="TycoonAction"
remote.Parent=ReplicatedStorage
local states={}
local function part(name,pos,size,color)
 local p=Instance.new("Part")
 p.Name=name;p.Anchored=true;p.Position=pos;p.Size=size;p.Color=color;p.Parent=workspace
 return p
end
part("City Ground",Vector3.new(0,-1,0),Vector3.new(300,2,300),Color3.fromRGB(65,105,75))
part("Main Boulevard",Vector3.new(0,.1,0),Vector3.new(20,.2,280),Color3.fromRGB(45,48,55))
local spawn=Instance.new("SpawnLocation");spawn.Anchored=true;spawn.Position=Vector3.new(0,2,0);spawn.Parent=workspace
for i,item in ipairs(catalog) do
 local x=i%2==0 and 35 or -35
 local z=math.floor((i-1)/2)*35-70
 local p=part(item[1],Vector3.new(x,8,z),Vector3.new(22,16,22),Color3.fromRGB(190,170,110))
 local sign=Instance.new("BillboardGui");sign.Size=UDim2.fromOffset(180,45);sign.StudsOffset=Vector3.new(0,10,0);sign.AlwaysOnTop=true;sign.Parent=p
 local label=Instance.new("TextLabel");label.Size=UDim2.fromScale(1,1);label.BackgroundTransparency=1;label.TextColor3=Color3.new(1,1,1);label.TextScaled=true;label.Text=item[1];label.Parent=sign
end
local function add(p)
 states[p]={cash=100,owned={},last=0}
end
Players.PlayerAdded:Connect(add)
Players.PlayerRemoving:Connect(function(p) states[p]=nil end)
for _,p in ipairs(Players:GetPlayers()) do add(p) end
remote.OnServerInvoke=function(p,action,id)
 local s=states[p]
 if not s then return nil end
 if action=="work" and os.clock()-s.last>=1 then s.last=os.clock();s.cash+=50
 elseif action=="buy" and typeof(id)=="number" and id%1==0 then
 local item=catalog[id]
 if item and not s.owned[tostring(id)] and s.cash>=item[2] then s.cash-=item[2];s.owned[tostring(id)]=true end
 end
 return {cash=s.cash,owned=table.clone(s.owned),catalog=catalog}
end
while task.wait(1) do
 for _,s in pairs(states) do
 for id in pairs(s.owned) do s.cash+=catalog[tonumber(id)][3] end
 end
end