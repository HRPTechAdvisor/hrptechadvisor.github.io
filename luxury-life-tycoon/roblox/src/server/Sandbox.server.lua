-- Original voxel workshop. Server-owned inventory and bounded personal construction.
local Players = game:GetService("Players")
local folder = Instance.new("Folder")
folder.Name = "VoxelWorkshop"
folder.Parent = workspace
local states = {}
local nodes = {}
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
 if player.Parent~=Players then return nil end
 if not states[player] then states[player]={wood=0,stone=0,brick=0,blocks={},last=-10} end
 return states[player]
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
Players.PlayerAdded:Connect(function(p) local s=state(p);if s then sync(p,s) end end)
for _,p in ipairs(Players:GetPlayers()) do local s=state(p);if s then sync(p,s) end end
Players.PlayerRemoving:Connect(function(p)
 for key,stack in pairs(occupied) do if stack.owner==p then for _,b in ipairs(stack.parts) do b:Destroy() end;occupied[key]=nil end end
 states[p]=nil
end)
