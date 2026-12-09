local Players=game:GetService("Players")
local ReplicatedStorage=game:GetService("ReplicatedStorage")
local catalog={{"Coffee Stand",100,10},{"Restaurant",750,65},{"Hotel",5000,400},{"Tech Company",25000,2200},{"Apartment",1500,20},{"Penthouse",12000,150},{"Mansion",80000,1000},{"Sports Car",3000,0},{"Supercar",25000,0},{"Hypercar",150000,0}}
local remote=Instance.new("RemoteFunction")
remote.Name="TycoonAction"
remote.Parent=ReplicatedStorage
local states={}
local locations={}
local function nearby(p,pos,radius)
 local root=p.Character and p.Character:FindFirstChild("HumanoidRootPart")
 return root and (root.Position-pos).Magnitude<=radius
end
local DataStoreService=game:GetService("DataStoreService")
local HttpService=game:GetService("HttpService")
local store=DataStoreService:GetDataStore("LuxuryLife_v1")
local session=HttpService:GenerateGUID(false)
local function save(p,release)
 local s=states[p]
 if not s or not s.ready or s.saving then return false end
 s.saving=true
 local snapshot={cash=s.cash,owned=table.clone(s.owned),session=session,lease=os.time()+180}
 if release then snapshot.session=nil;snapshot.lease=0 end
 local ok,result=pcall(function()
 return store:UpdateAsync(tostring(p.UserId),function(old)
 if type(old)~="table" or old.session~=session then return nil end
 return snapshot
 end)
 end)
 s.saving=false
 if not ok or not result then warn("Tycoon save failed",p.UserId) end
 return ok and result~=nil
end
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
 local entrance=Vector3.new(x+(x>0 and -14 or 14),2,z)
 locations[i]=entrance
 local pad=part("Purchase "..item[1],entrance-Vector3.new(0,1.8,0),Vector3.new(6,.4,6),Color3.fromRGB(50,180,120))
 local prompt=Instance.new("ProximityPrompt")
 prompt.ActionText="Purchase $"..item[2];prompt.ObjectText=item[1];prompt.MaxActivationDistance=10;prompt.Parent=pad
 prompt.Triggered:Connect(function(player)
 local s=states[player]
 if s and s.ready and not s.closing and nearby(player,entrance,12) and not s.owned[tostring(i)] and s.cash>=item[2] then
 s.cash-=item[2];s.owned[tostring(i)]=true
 end
 end)
 for floor=4,12,4 do
 for offset=-7,7,7 do
 part("Window",Vector3.new(x+offset,floor,z-11.1),Vector3.new(3,2.5,.2),Color3.fromRGB(65,115,155))
 end
 end
 local sign=Instance.new("BillboardGui");sign.Size=UDim2.fromOffset(180,45);sign.StudsOffset=Vector3.new(0,10,0);sign.AlwaysOnTop=true;sign.Parent=p
 local label=Instance.new("TextLabel");label.Size=UDim2.fromScale(1,1);label.BackgroundTransparency=1;label.TextColor3=Color3.new(1,1,1);label.TextScaled=true;label.Text=item[1];label.Parent=sign
end
local function add(p)
 if states[p] then return end
 local s={cash=100,owned={},last=-10,request=-10,ready=false}
 states[p]=s
 local ok,data=pcall(function()
 return store:UpdateAsync(tostring(p.UserId),function(old)
 old=type(old)=="table" and old or {}
 if old.session and old.session~=session and (tonumber(old.lease) or 0)>os.time() then return nil end
 old.session=session;old.lease=os.time()+180
 return old
 end)
 end)
 if not ok or not data then
 if p.Parent==Players then p:Kick("Unable to load your save safely. Please rejoin.") end
 states[p]=nil;return
 end
 s.cash=math.clamp(math.floor(tonumber(data.cash) or 100),0,1e12)
 if type(data.owned)=="table" then
 for id,value in pairs(data.owned) do
 if type(id)=="string" and value==true and catalog[tonumber(id)] then s.owned[id]=true end
 end
 end
 s.ready=true
 if p.Parent~=Players then save(p,true);states[p]=nil end
end
Players.PlayerAdded:Connect(add)
Players.PlayerRemoving:Connect(function(p)
 local s=states[p]
 if not s or not s.ready then return end
 s.closing=true
 while s.saving do task.wait(.1) end
 save(p,true);states[p]=nil
end)
for _,p in ipairs(Players:GetPlayers()) do task.spawn(add,p) end
task.spawn(function()
 while task.wait(60) do
 for p,s in pairs(states) do if s.ready and not s.closing then task.spawn(save,p,false) end end
 end
end)
game:BindToClose(function()
 local pending=0
 for p,s in pairs(states) do
 if s.ready and not s.closing then
 s.closing=true;pending+=1
 task.spawn(function()
 while s.saving do task.wait(.1) end
 save(p,true);pending-=1
 end)
 end
 end
 local deadline=os.clock()+25
 while pending>0 and os.clock()<deadline do task.wait(.1) end
end)
-- Original drivable block cars, controlled by their owner's seated humanoid.
local RunService=game:GetService("RunService")
local cars={}
local function removeCar(player)
 local car=cars[player]
 if car then car.model:Destroy();cars[player]=nil end
end
Players.PlayerRemoving:Connect(removeCar)
local function spawnCar(player,id)
 local s=states[player]
 if not s or not s.ready or s.closing or not s.owned[tostring(id)] or not locations[id] or not nearby(player,locations[id],12) then return end
 if id<8 or id>10 then return end
 if s.lastCar and os.clock()-s.lastCar<5 then return end
 s.lastCar=os.clock()
 removeCar(player)
 local model=Instance.new("Model");model.Name="PersonalCar_"..player.UserId
 local pos=locations[id]+Vector3.new(0,0,8)
 local seat=Instance.new("VehicleSeat");seat.Name="Driver";seat.Size=Vector3.new(3,1,3);seat.Anchored=true;seat.CFrame=CFrame.new(pos);seat.Parent=model
 model.PrimaryPart=seat
 local function piece(name,offset,size,color)
 local p=Instance.new("Part");p.Name=name;p.Size=size;p.Color=color;p.Anchored=true;p.CanCollide=false;p.CFrame=seat.CFrame*CFrame.new(offset);p.Parent=model
 end
 piece("Body",Vector3.new(0,-.6,0),Vector3.new(6,1,10),Color3.fromRGB(220,170,65))
 for _,x in ipairs({-3,3}) do for _,z in ipairs({-3,3}) do
 piece("Wheel",Vector3.new(x,-.8,z),Vector3.new(1,2,2),Color3.fromRGB(25,25,30))
 end end
 model.Parent=workspace
 cars[player]={model=model,seat=seat,speed=({32,45,58})[id-7]}
 seat:GetPropertyChangedSignal("Occupant"):Connect(function()
 local occupant=seat.Occupant
 if occupant and Players:GetPlayerFromCharacter(occupant.Parent)~=player then occupant.Sit=false end
 end)
end
RunService.Heartbeat:Connect(function(dt)
 for player,car in pairs(cars) do
 local seat=car.seat
 local occupant=seat.Occupant
 if occupant and Players:GetPlayerFromCharacter(occupant.Parent)==player then
 local cf=seat.CFrame*CFrame.Angles(0,-seat.SteerFloat*dt*1.6,0)
 local delta=cf.LookVector*seat.ThrottleFloat*car.speed*math.min(dt,.05)
 if delta.Magnitude>0 then
 local params=RaycastParams.new();params.FilterType=Enum.RaycastFilterType.Exclude;params.FilterDescendantsInstances={car.model,player.Character}
 local hit=workspace:Blockcast(cf,Vector3.new(5,2,8),delta,params)
 local nextPos=cf.Position+delta
 if not hit and math.abs(nextPos.X)<145 and math.abs(nextPos.Z)<145 then car.model:PivotTo(cf+delta) end
 end
 end
 end
end)
for id=8,10 do
 local carId=id
 local pad=part("Garage "..catalog[id][1],locations[id]+Vector3.new(0,-1.8,5),Vector3.new(5,.4,4),Color3.fromRGB(60,110,200))
 local prompt=Instance.new("ProximityPrompt");prompt.ActionText="Spawn owned car";prompt.ObjectText=catalog[id][1];prompt.MaxActivationDistance=8;prompt.Parent=pad
 prompt.Triggered:Connect(function(player) spawnCar(player,carId) end)
end

remote.OnServerInvoke=function(p,action,id)
 local s=states[p]
 if not s or not s.ready or s.closing then return nil end
 if os.clock()-s.request<0.15 then return nil end
 s.request=os.clock()
 if action=="work" and os.clock()-s.last>=1 then s.last=os.clock();s.cash=math.min(1e12,s.cash+50)
 elseif action=="buy" and typeof(id)=="number" and id%1==0 then
 local item=catalog[id]
 if item and locations[id] and nearby(p,locations[id],12) and not s.owned[tostring(id)] and s.cash>=item[2] then s.cash-=item[2];s.owned[tostring(id)]=true end
 end
 return {cash=s.cash,owned=table.clone(s.owned),catalog=catalog}
end
while task.wait(1) do
 for _,s in pairs(states) do
 if s.ready and not s.closing then
 for id in pairs(s.owned) do s.cash=math.min(1e12,s.cash+catalog[tonumber(id)][3]) end
 end
 end
end