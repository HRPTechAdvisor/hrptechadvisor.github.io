-- Original Beyond Earth prototype. Server-owned vertical launch and orbital shuttle.
local Players = game:GetService("Players")
local RunService = game:GetService("RunService")
local orbit = 1600
local flights = {}
local function platform(name,pos,size,color)
 local p=Instance.new("Part")
 p.Name=name;p.Anchored=true;p.Size=size;p.Position=pos;p.Color=color;p.Parent=workspace
 return p
end
local function prompt(part,label,callback)
 local p=Instance.new("ProximityPrompt")
 p.ActionText=label;p.ObjectText=part.Name;p.MaxActivationDistance=10;p.Parent=part
 p.Triggered:Connect(function(player)
  local root=player.Character and player.Character:FindFirstChild("HumanoidRootPart")
  local h=player.Character and player.Character:FindFirstChildOfClass("Humanoid")
  if root and h and h.Health>0 and (root.Position-part.Position).Magnitude<=12 then callback(player,root) end
 end)
end
local launch=platform("Beyond Earth Launchpad",Vector3.new(115,1,115),Vector3.new(20,2,20),Color3.fromRGB(40,130,210))
local station=platform("Aster Gate Orbital Station",Vector3.new(115,orbit,115),Vector3.new(100,4,100),Color3.fromRGB(90,100,130))
local dock=platform("Shuttle Dock",Vector3.new(135,orbit+3,115),Vector3.new(8,2,8),Color3.fromRGB(40,180,180))
local returnPad=platform("Earth Return",Vector3.new(95,orbit+3,115),Vector3.new(8,2,8),Color3.fromRGB(200,120,50))
local function stop(player)
 local f=flights[player]
 if not f then return end
 flights[player]=nil
 if f.root.Parent then f.root.Anchored=f.wasAnchored end
end
local function fly(player,root,target)
 if flights[player] or root.Anchored then return end
 flights[player]={root=root,start=root.Position,target=target,elapsed=0,wasAnchored=root.Anchored}
 root.Anchored=true
end
prompt(launch,"Launch to orbit",function(p,r) fly(p,r,station.Position+Vector3.new(0,6,0)) end)
prompt(returnPad,"Return to Earth",function(p,r) fly(p,r,launch.Position+Vector3.new(0,5,0)) end)
local outpost=platform("Helix Mining Outpost",Vector3.new(450,orbit,115),Vector3.new(65,4,65),Color3.fromRGB(100,80,120))
local back=platform("Station Shuttle",outpost.Position+Vector3.new(0,3,0),Vector3.new(8,2,8),Color3.fromRGB(40,180,180))
prompt(dock,"Pilot shuttle to Helix",function(p,r) fly(p,r,outpost.Position+Vector3.new(12,6,0)) end)
prompt(back,"Return to Aster Gate",function(p,r) fly(p,r,station.Position+Vector3.new(0,6,0)) end)
RunService.Heartbeat:Connect(function(dt)
 for p,f in pairs(flights) do
  local h=p.Character and p.Character:FindFirstChildOfClass("Humanoid")
  if not h or h.Health<=0 or f.root.Parent~=p.Character then stop(p) else
   f.elapsed+=dt
   local alpha=math.min(1,f.elapsed/math.max(3,(f.target-f.start).Magnitude/120))
   f.root.CFrame=CFrame.new(f.start:Lerp(f.target,alpha))
   p:SetAttribute("BeyondEarthAltitude",math.floor(f.root.Position.Y))
   if alpha>=1 then stop(p) end
  end
 end
end)
Players.PlayerRemoving:Connect(stop)
