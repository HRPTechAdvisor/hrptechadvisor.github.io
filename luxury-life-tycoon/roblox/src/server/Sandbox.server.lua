-- Original voxel workshop. Server-owned inventory and bounded personal construction.
local Players = game:GetService("Players")
local folder = Instance.new("Folder")
folder.Name = "VoxelWorkshop"
folder.Parent = workspace
local states = {}
local store = game:GetService("DataStoreService"):GetDataStore("LLTWorkshopInventory_v1")
local closing = false
local sessionId=game:GetService("HttpService"):GenerateGUID(false)
local leaseSeconds=180
local function load(player)
 if states[player] then return end
 local s={wood=0,stone=0,brick=0,blocks={},last=-10,ready=false,saving=false}
 states[player]=s
 player:SetAttribute("Sandbox_Status","Loading")
 local ok,data=pcall(function() return store:UpdateAsync("u"..player.UserId,function(old)
  old=type(old)=="table" and old or {}
  if old.session and old.session~=sessionId and (tonumber(old.expires) or 0)>os.time() then return nil end
  old.session=sessionId;old.expires=os.time()+leaseSeconds;return old
 end) end)
 if states[player]~=s or player.Parent~=Players then
  if ok and type(data)=="table" and data.session==sessionId then pcall(function() store:UpdateAsync("u"..player.UserId,function(old) if type(old)=="table" and old.session==sessionId then old.session=nil;old.expires=nil;return old end end) end) end
  return
 end
 if not ok or type(data)~="table" or data.session~=sessionId then player:SetAttribute("Sandbox_Status","Unavailable");return end
 if type(data)=="table" then
  for _,k in ipairs({"wood","stone","brick"}) do
   local v=data[k]
   if type(v)=="number" and v==v then s[k]=math.clamp(math.floor(v),0,100) end
  end
 end
 s.ready=true
 for _,k in ipairs({"wood","stone","brick"}) do player:SetAttribute("Sandbox_"..k,s[k]) end
 player:SetAttribute("Sandbox_Status","Ready")
end
local function save(player,s)
 if not s or not s.ready then return end
 while s.saving do task.wait(.1) end
 s.saving=true
 local snapshot={wood=s.wood,stone=s.stone,brick=s.brick}
 local ok,result=pcall(function() return store:UpdateAsync("u"..player.UserId,function(old)
  if type(old)~="table" or old.session~=sessionId then return nil end
  snapshot.session=sessionId;snapshot.expires=os.time()+leaseSeconds
  if s.leaving or closing then snapshot.session=nil;snapshot.expires=nil end
  return snapshot
 end) end)
 s.saving=false
 if not ok then warn("Workshop save failed",player.UserId,result)
 elseif result==nil then s.ready=false;player:SetAttribute("Sandbox_Status","Session lost") end
end
local function part(name, position, size, color)
 local p = Instance.new("Part")
 p.Name=name; p.Anchored=true; p.Position=position; p.Size=size; p.Color=color; p.Parent=folder
 return p
end
local function near(player, p)
 local c=player.Character
 local root=c and c:FindFirstChild("HumanoidRootPart")
 local h=c and c:FindFirstChildOfClass("Humanoid")
 return root and h and h.Health>0 and (root.Position-p.Position).Magnitude<=12
end
local function state(player)
 local s=states[player]
 if closing or player.Parent~=Players or not s or not s.ready or s.leaving then return nil end
 return s
end
local function sync(player,s)
 for _,k in ipairs({"wood","stone","brick"}) do player:SetAttribute("Sandbox_"..k,s[k]) end
end
local function prompt(p,label,callback)
 local q=Instance.new("ProximityPrompt")
 q.ActionText=label;q.ObjectText=p.Name;q.MaxActivationDistance=10;q.HoldDuration=.4;q.Parent=p
 q.Triggered:Connect(function(player)
 if not near(player,p) then return end
 local s=state(player)
 if not s or os.clock()-s.last<.5 then return end
 s.last=os.clock();callback(player,s);sync(player,s)
 end)
 return q
end
for i=1,8 do
 local kind=i%2==0 and "wood" or "stone"
 local p=part(kind.." resource",Vector3.new(-24+(i-1)*7,2,105),Vector3.new(4,4,4),kind=="wood" and Color3.fromRGB(125,83,46) or Color3.fromRGB(130,135,145))
 p.Material=kind=="wood" and Enum.Material.Wood or Enum.Material.Slate
 local available=true
 local q
 q=prompt(p,"Gather "..kind,function(player,s)
 if not available or s[kind]>=100 then return end
 available=false;s[kind]=math.min(100,s[kind]+2);p.Transparency=1;p.CanCollide=false;q.Enabled=false
 task.delay(15,function() available=true;p.Transparency=0;p.CanCollide=true;q.Enabled=true end)
 end)
end
local bench=part("Crafting bench",Vector3.new(0,1,115),Vector3.new(5,2,5),Color3.fromRGB(145,100,55))
prompt(bench,"Craft 2 bricks",function(player,s)
 if s.wood<1 or s.stone<2 or s.brick>98 then return end
 s.wood-=1;s.stone-=2;s.brick+=2
end)
local occupied={}
for x=-4,4 do
 for z=0,3 do
 local pos=Vector3.new(x*5,0.3,125+z*5)
 local pad=part("Build tile",pos,Vector3.new(4.5,.5,4.5),Color3.fromRGB(85,150,105))
 local key=x..":"..z
 prompt(pad,"Place / stack brick",function(player,s)
 local stack=occupied[key]
 if s.brick<1 or #s.blocks>=24 or (stack and (stack.owner~=player or #stack.parts>=4)) then return end
 if not stack then stack={owner=player,parts={}};occupied[key]=stack end
 local b=part("Owned brick",pos+Vector3.new(0,2+4*#stack.parts,0),Vector3.new(4,4,4),Color3.fromRGB(165,88,65))
 b.Material=Enum.Material.Brick
 table.insert(stack.parts,b);table.insert(s.blocks,b);s.brick-=1
 prompt(b,"Remove top brick",function(owner,os)
 if owner~=stack.owner or stack.parts[#stack.parts]~=b or os.brick>=100 then return end
 table.remove(stack.parts);local index=table.find(os.blocks,b);if index then table.remove(os.blocks,index) end
 b:Destroy();os.brick+=1
 if #stack.parts==0 then occupied[key]=nil end
 end)
 end)
 end
end
Players.PlayerAdded:Connect(load)
for _,p in ipairs(Players:GetPlayers()) do task.spawn(load,p) end
task.spawn(function() while not closing do task.wait(90);if not closing then for p,s in pairs(states) do if not s.leaving then task.spawn(save,p,s) end end end end end)
Players.PlayerRemoving:Connect(function(p)
 local s=states[p];if s then s.leaving=true end
 for key,stack in pairs(occupied) do if stack.owner==p then for _,b in ipairs(stack.parts) do b:Destroy() end;occupied[key]=nil end end
 save(p,s)
 states[p]=nil
end)
game:BindToClose(function()
 closing=true
 local pending=0
 for p,s in pairs(states) do
  pending+=1
  task.spawn(function() save(p,s);pending-=1 end)
 end
 local deadline=os.clock()+25
 while pending>0 and os.clock()<deadline do task.wait(.1) end
end)
