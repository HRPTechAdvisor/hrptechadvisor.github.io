-- Original server-authoritative orbital sandbox; session-only credits and PvE.
local Players=game:GetService("Players")
local RS=game:GetService("ReplicatedStorage")
local Run=game:GetService("RunService")
local remote=Instance.new("RemoteEvent");remote.Name="GalacticFlight"
local ships,accounts,targets={}, {}, {}
local origin=Vector3.new(155,1608,115)
local function part(name,pos,size,color)
 local p=Instance.new("Part");p.Name=name;p.Anchored=true;p.CanCollide=false;p.Size=size;p.Position=pos;p.Color=color;p.Parent=workspace;return p
end
local function account(p)
 if not accounts[p] then accounts[p]={credits=500,ore=0,level=1} end
 return accounts[p]
end
local function status(p)
 local a=account(p);local s=ships[p]
 p:SetAttribute("GalacticCredits",a.credits);p:SetAttribute("GalacticOre",a.ore);p:SetAttribute("GalacticLevel",a.level);p:SetAttribute("GalacticHull",s and s.hp or 0);p:SetAttribute("GalacticPiloting",s~=nil)
end
local function rootOf(p)
 local c=p.Character;local h=c and c:FindFirstChildOfClass("Humanoid")
 return h and h.Health>0 and c:FindFirstChild("HumanoidRootPart")
end
local function stop(p,returnHome)
 local s=ships[p];if not s then return end
 ships[p]=nil;s.model:Destroy()
 if s.root.Parent then if returnHome then s.root.CFrame=CFrame.new(origin+Vector3.new(-20,0,0)) end;s.root.Anchored=false end
 status(p)
end
local pad=part("Free Flight Hangar",origin-Vector3.new(0,4,0),Vector3.new(8,2,8),Color3.fromRGB(30,190,220))
local prompt=Instance.new("ProximityPrompt");prompt.ActionText="Board free scout";prompt.ObjectText=pad.Name;prompt.MaxActivationDistance=10;prompt.Parent=pad
prompt.Triggered:Connect(function(p)
 local r=rootOf(p);if not r or r.Anchored or ships[p] or (r.Position-pad.Position).Magnitude>12 then return end
 local m=Instance.new("Model");m.Name="Aster Scout";m.Parent=workspace
 local hull=part("Hull",origin,Vector3.new(6,3,12),Color3.fromRGB(70,130,190));hull.Parent=m;m.PrimaryPart=hull
 for _,x in ipairs({-5,5}) do local wing=part("Wing",origin+Vector3.new(x,0,2),Vector3.new(5,1,7),Color3.fromRGB(30,45,65));wing.Parent=m end
 r.Anchored=true
 ships[p]={root=r,model=m,pos=origin+Vector3.new(0,12,0),dir=Vector3.zero,hp=100,last=0,lastShot=0,lastInput=0,lastTrade=0}
 status(p)
end)
local function spawnTarget(i,kind)
 local pos=origin+Vector3.new(100+i*35,30+(i%3)*25,-120-i*35)
 local t=part(kind,pos,Vector3.new(12,12,12),kind=="Pirate Drone" and Color3.fromRGB(210,55,65) or Color3.fromRGB(130,120,100))
 t.Shape=Enum.PartType.Ball;targets[t]={kind=kind,hp=3,home=pos,last=0}
end
for i=1,8 do spawnTarget(i,i%2==0 and "Pirate Drone" or "Ore Asteroid") end
local function nearest(s,kind,range)
 local best,dist=nil,range
 for t,v in pairs(targets) do local d=(t.Position-s.pos).Magnitude;if v.kind==kind and d<dist then best=t;dist=d end end
 return best
end
remote.OnServerEvent:Connect(function(p,action,value)
 local s=ships[p];if not s or rootOf(p)~=s.root then return end
 local now=os.clock();local a=account(p)
 if action=="move" then
  if now-s.lastInput<.04 or typeof(value)~="Vector3" then return end
  local mag=value.Magnitude;if mag~=mag or mag==math.huge then return end
  s.lastInput=now;s.dir=mag>1 and value.Unit or value
 elseif action=="fire" or action=="mine" then
  if now-s.lastShot<.6 then return end;s.lastShot=now
  local t=nearest(s,action=="fire" and "Pirate Drone" or "Ore Asteroid",120)
  if t then local v=targets[t];v.hp-=1;if v.hp<=0 then
   if action=="fire" then a.credits=math.min(1000000,a.credits+150) else a.ore=math.min(100,a.ore+5) end
   v.hp=3;t.Position=v.home+Vector3.new(0,0,math.random(-30,30))
  end end
 elseif action=="sell" or action=="upgrade" or action=="dock" then
  if now-s.lastTrade<1 or (s.pos-origin).Magnitude>55 then return end;s.lastTrade=now
  if action=="sell" then a.credits=math.min(1000000,a.credits+a.ore*25);a.ore=0
  elseif action=="upgrade" and a.level<5 and a.credits>=a.level*500 then a.credits-=a.level*500;a.level+=1;s.hp=100
  elseif action=="dock" then stop(p,true);return end
 end
 status(p)
end)
Run.Heartbeat:Connect(function(dt)
 dt=math.min(dt,.1);local now=os.clock()
 for p,s in pairs(ships) do
  if rootOf(p)~=s.root then stop(p,false) else
   if now-s.lastInput>.4 then s.dir=Vector3.zero end
   local nextPos=s.pos+s.dir*(65+account(p).level*15)*dt
   local offset=nextPos-origin
   if offset.Magnitude<=1200 and nextPos.Y>=1570 then s.pos=nextPos end
   local cf=s.dir.Magnitude>.01 and CFrame.lookAt(s.pos,s.pos+s.dir,math.abs(s.dir.Y)>.99 and Vector3.zAxis or Vector3.yAxis) or CFrame.new(s.pos)*s.model:GetPivot().Rotation
   s.model:PivotTo(cf);s.root.CFrame=cf*CFrame.new(0,3,0)
   local enemy=nearest(s,"Pirate Drone",65)
   if enemy and now-s.last>1 then s.last=now;s.hp-=8;status(p);if s.hp<=0 then stop(p,true) end end
  end
 end
end)
Players.PlayerRemoving:Connect(function(p) stop(p,false);accounts[p]=nil end)
remote.Parent=RS
