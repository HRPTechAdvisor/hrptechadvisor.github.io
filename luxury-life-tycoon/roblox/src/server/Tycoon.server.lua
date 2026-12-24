local Players=game:GetService("Players")
local ReplicatedStorage=game:GetService("ReplicatedStorage")
local catalog={{"Coffee Stand",100,10},{"Restaurant",750,65},{"Hotel",5000,400},{"Tech Company",25000,2200},{"Apartment",1500,20},{"Penthouse",12000,150},{"Mansion",80000,1000},{"Sports Car",3000,0},{"Supercar",25000,0},{"Hypercar",150000,0}}
local remote=Instance.new("RemoteFunction")
remote.Name="TycoonAction"
-- Publish only after the authoritative callback is installed.
local states={}
local locations={}
-- Every economic entry point must reject expired leases, even between watchdog ticks.
local function active(s)
 return s and s.ready and not s.closing and (s.localOnly or os.time()<(s.leaseDeadline or 0))
end
local function nearby(p,pos,radius)
 if typeof(pos)~="Vector3" or typeof(radius)~="number" or not (radius>=0 and radius<math.huge) then return false end
 local character=p.Character
 local root=character and character:FindFirstChild("HumanoidRootPart")
 local humanoid=character and character:FindFirstChildOfClass("Humanoid")
 -- Reject detached characters and malformed roots before evaluating interaction distance.
 if not character or not character:IsDescendantOf(workspace) or not root or not root:IsA("BasePart") or not root:IsDescendantOf(character) or not humanoid or not (humanoid.Health>0 and humanoid.Health<math.huge) then return false end
 local distance=(root.Position-pos).Magnitude
 return distance==distance and distance<math.huge and distance<=radius
end
local DataStoreService=game:GetService("DataStoreService")
local HttpService=game:GetService("HttpService")
local studio=game:GetService("RunService"):IsStudio()
-- Explicit opt-in uses a separate namespace; never touch production saves from Studio.
local studioPersistence=studio and game:GetAttribute("TestPersistence")==true
-- Offline Studio playtests must not initialize a DataStore at all.
local store=nil
if not studio or studioPersistence then
 store=DataStoreService:GetDataStore(studio and "LuxuryLife_StudioTest_v1" or "LuxuryLife_v1")
end
-- Unique lease token per player join, including rapid rejoins to this server.
local function applySessionBonus(p,s)
 -- SessionRewards is a server script; client attribute edits do not replicate here.
 -- Track the cumulative total per join so each earned bonus is credited once.
 local earned=p:GetAttribute("SessionBonusCredits")
 if typeof(earned)=="number" and earned==earned and earned>=0 and earned<=1e12 and earned%100==0 then
 local previous=s.sessionBonusApplied or 0
 if earned>previous then
 s.cash=math.min(1e12,s.cash+earned-previous)
 s.sessionBonusApplied=earned
 end
 end
end
-- Use elapsed monotonic time so scheduler delays do not erase passive income.
local multipliers={1,1.5,2,3,5}
local function businessLevel(s,id)
 return (s.upgrades and s.upgrades[tostring(id)]) or 1
end
local function settleIncome(s,now)
 -- Status handlers can pass a timestamp captured before another settlement.
 -- Never rewind the income clock: doing so would credit the same interval twice.
 local previous=s.incomeClock or now
 if not math.isfinite(now) or not math.isfinite(previous) or now<=previous then return end
 local elapsed=now-previous
 s.incomeClock=now
 local rate=0
 for id,owned in pairs(s.owned) do
  -- Ignore malformed ownership entries rather than terminating the income loop.
  local item=catalog[tonumber(id)]
  local multiplier=multipliers[businessLevel(s,id)]
  if owned==true and item and multiplier then
   rate+=item[3]*multiplier
  end
 end
 -- Carry fractional currency, not fractional time, across ownership changes.
 local accrued=(s.incomeRemainder or 0)+rate*elapsed
 -- Saturate before rounding so overflow cannot poison fractional carry.
 if accrued>=1e12-s.cash then
  s.cash=1e12
  s.incomeRemainder=0
  return
 end
 if not math.isfinite(accrued) or accrued<0 then return end
 local whole=math.floor(accrued)
 s.cash=math.min(1e12,s.cash+whole)
 s.incomeRemainder=s.cash<1e12 and accrued-whole or 0
end
-- Both purchase entry points share the same authoritative balance and location checks.
local function purchase(p,s,id)
 if not active(s) then return false end
 local now=os.clock()
 local last=s.lastPurchaseAttempt or -10
 if typeof(last)~="number" or not math.isfinite(last) or last>now then
  s.lastPurchaseAttempt=now
  return false
 end
 if now-last<.25 then return false end
 s.lastPurchaseAttempt=now
 if typeof(id)~="number" or id~=id or id<1 or id>#catalog or id%1~=0 then return false end
 local item=catalog[id]
 if not item or not locations[id] or not nearby(p,locations[id],12) then return false end
 if s.owned[tostring(id)] then
  p:SetAttribute("BusinessStatus",item[1].." already owned")
  return false
 end
 applySessionBonus(p,s)
 settleIncome(s,os.clock())
 if s.cash<item[2] then
  p:SetAttribute("BusinessStatus",string.format("%s requires $%d more",item[1],math.ceil(item[2]-s.cash)))
  return false
 end
 s.cash-=item[2]
 s.owned[tostring(id)]=true
 p:SetAttribute("BusinessStatus",item[1].." purchased")
 return true
end
local function upgradeBusiness(p,id,pos)
 local s=states[p]
 if not active(s) then return end
 local now=os.clock()
 local last=s.lastUpgradeAttempt or -10
 if typeof(last)~="number" or not math.isfinite(last) or last>now then
  s.lastUpgradeAttempt=now
  return
 end
 if now-last<.5 then return end
 s.lastUpgradeAttempt=now
 if typeof(id)~="number" or id~=id or id<1 or id>4 or id%1~=0 or not s.owned[tostring(id)] or not nearby(p,pos,10) then return end
 local level=businessLevel(s,id)
 if level>=#multipliers then p:SetAttribute("BusinessStatus","Maximum business level reached");return end
 local cost=catalog[id][2]*level*5
 applySessionBonus(p,s)
 settleIncome(s,os.clock())
 if s.cash<cost then p:SetAttribute("BusinessStatus","Upgrade requires $"..cost);return end
 s.cash-=cost
 s.upgrades[tostring(id)]=level+1
 p:SetAttribute("BusinessStatus",catalog[id][1].." upgraded to level "..(level+1))
end
local function save(p,release)
 local s=states[p]
 if not s or not s.ready or s.saving or (s.closing and not release) then return false end
 if not s.localOnly and os.time()>=(s.leaseDeadline or 0) then return false end
 if s.localOnly then return true end
 -- Capture earned rewards before any autosave or final release snapshot.
 applySessionBonus(p,s)
 settleIncome(s,os.clock())
 s.saving=true
 local snapshot={cash=s.cash,owned=table.clone(s.owned),upgrades=table.clone(s.upgrades),session=s.session,lease=os.time()+180,deliveries=s.deliveries or 0,tours=s.tours or 0,incomeRemainder=s.incomeRemainder or 0,nextManagement=s.nextManagement or 0}
 -- Renew inside the callback; use only the committed value returned by UpdateAsync.
 if release then snapshot.session=nil;snapshot.lease=0 end
 local ok,result=pcall(function()
 return store:UpdateAsync(tostring(p.UserId),function(old,keyInfo)
 if type(old)~="table" or old.session~=s.session then return nil end
 local lease=old.lease
 if type(lease)~="number" or lease~=lease or lease==math.huge or lease%1~=0 or lease<=os.time() then return nil end
 -- An autosave may have yielded before this callback runs. Keep its snapshot
 -- but do not extend the lease once the final release owns the session.
 local write=table.clone(snapshot)
 if not release then
 if s.closing then write.lease=lease else write.lease=os.time()+180 end
 end
 -- Preserve existing DataStore metadata and user associations on every write.
 return write,keyInfo and keyInfo:GetUserIds() or {p.UserId},keyInfo and keyInfo:GetMetadata() or {}
 end)
 end)
 s.saving=false
 if ok and result and not release then s.leaseDeadline=result.lease end
 if not ok or not result then
 warn("Tycoon save failed",p.UserId)
 if ok and not result and not release then
 s.closing=true
 if p.Parent==Players then p:Kick("Save session expired. Please rejoin.") end
 end
 end
 return ok and result~=nil
end
-- Retry final saves only while the original lease is still valid.
local function releaseSave(p,s)
 for attempt=1,3 do
 if save(p,true) then return true end
 if s.localOnly or os.time()>=(s.leaseDeadline or 0) then break end
 if attempt<3 then task.wait(attempt) end
 end
 return false
end
local function part(name,pos,size,color)
 local p=Instance.new("Part")
 p.Name=name;p.Anchored=true;p.Position=pos;p.Size=size;p.Color=color;p.Parent=workspace
 return p
end
part("City Ground",Vector3.new(0,-1,0),Vector3.new(300,2,300),Color3.fromRGB(65,105,75))
part("Main Boulevard",Vector3.new(0,.1,0),Vector3.new(20,.2,280),Color3.fromRGB(45,48,55))
-- Original boulevard streetscape: non-colliding landmarks preserve career routes.
local streetscape=Instance.new("Folder")
streetscape.Name="BoulevardStreetscape"
streetscape.Parent=workspace
local function streetDetail(name,pos,size,color,material)
 local detail=Instance.new("Part")
 detail.Name=name;detail.Anchored=true;detail.CanCollide=false
 detail.CanTouch=false;detail.CanQuery=false;detail.CastShadow=false
 detail.Position=pos;detail.Size=size;detail.Color=color;detail.Material=material
 detail.Parent=streetscape
 return detail
end
for _,side in ipairs({-1,1}) do
 streetDetail("Pedestrian promenade",Vector3.new(side*13,.12,0),Vector3.new(5,.2,280),Color3.fromRGB(175,180,185),Enum.Material.Concrete)
 streetDetail("Boulevard edge",Vector3.new(side*10,.22,0),Vector3.new(.3,.12,280),Color3.fromRGB(240,235,210),Enum.Material.SmoothPlastic)
 for z=-120,120,30 do
  streetDetail("Lamp post",Vector3.new(side*15,4,z),Vector3.new(.35,8,.35),Color3.fromRGB(45,52,65),Enum.Material.Metal)
  streetDetail("Lamp lantern",Vector3.new(side*15,8,z),Vector3.new(1.4,.65,1.4),Color3.fromRGB(255,225,165),Enum.Material.Neon)
 end
end
for z=-130,130,10 do
 streetDetail("Lane marking",Vector3.new(0,.22,z),Vector3.new(.22,.06,4),Color3.fromRGB(245,210,100),Enum.Material.SmoothPlastic)
end
-- Original wayfinding signs at boulevard approaches; no collision or external assets.
for _,z in ipairs({-110,0,110}) do
 for _,side in ipairs({-1,1}) do
  local post=streetDetail("Wayfinding post",Vector3.new(side*14,2.5,z),Vector3.new(.25,5,.25),Color3.fromRGB(45,52,65),Enum.Material.Metal)
  local board=streetDetail("District directory",post.Position+Vector3.new(0,2.8,0),Vector3.new(5,2.4,.25),Color3.fromRGB(24,39,56),Enum.Material.SmoothPlastic)
  for _,face in ipairs({Enum.NormalId.Front,Enum.NormalId.Back}) do
   local surface=Instance.new("SurfaceGui")
   surface.Face=face;surface.CanvasSize=Vector2.new(500,240);surface.LightInfluence=0;surface.Parent=board
   local label=Instance.new("TextLabel")
   label.Size=UDim2.fromScale(1,1);label.BackgroundTransparency=1
   label.TextColor3=Color3.fromRGB(255,235,175);label.Font=Enum.Font.GothamBold
   label.TextScaled=true;label.TextWrapped=true
   label.Text=z==0 and "CITY CENTER\nEmployment • Main Boulevard" or "MAIN BOULEVARD\nCity Center "..(z<0 and "+Z" or "-Z")
   label.Parent=surface
  end
 end
end
local workPad=part("Employment Center",Vector3.new(8,.3,8),Vector3.new(5,.5,5),Color3.fromRGB(65,160,220))
-- Native proximity interaction supports touch, keyboard and gamepad without a custom UI.
-- Shared ingress budget for economic and residential world prompts.
local function allowWorldPrompt(s)
 if not active(s) then return false end
 local now=os.clock()
 local previous=s.worldPromptTime or now
 local tokens=s.worldPromptTokens or 6
 -- Fail closed on invalid clock or token state; recover through normal refill.
 if type(previous)~="number" or not (previous>=0 and previous<=now) or type(tokens)~="number" or not (tokens>=0 and tokens<=6) then
 s.worldPromptTime=now
 s.worldPromptTokens=0
 return false
 end
 local elapsed=now-previous
 s.worldPromptTime=now
 s.worldPromptTokens=math.min(6,tokens+elapsed*4)
 if s.worldPromptTokens<1 then return false end
 s.worldPromptTokens-=1
 return true
end
local function performWork(player)
 local s=states[player]
 if not active(s) then return end
 local now=os.clock()
 -- Throttle failed work attempts before character and distance inspection.
 if now-(s.lastWorkAttempt or -10)<.25 then return end
 s.lastWorkAttempt=now
 if now-s.last<1 or not nearby(player,workPad.Position,12) then return end
 s.last=now
 applySessionBonus(player,s)
 settleIncome(s,s.last)
 s.cash=math.min(1e12,s.cash+50)
end
-- Business management: owners can collect an active shift bonus at their own business.
-- Shared cooldown across businesses prevents hopping between pads for instant payouts.
local function manageBusiness(player,id)
 local s=states[player]
 if not active(s) then return end
 -- Charge the attempt budget before ownership and spatial checks, even on failure.
 local attemptTime=os.clock()
 if attemptTime-(s.lastManagementAttempt or -10)<.5 then return end
 s.lastManagementAttempt=attemptTime
 if typeof(id)~="number" or id~=id or id<1 or id>4 or id%1~=0 or not s.owned[tostring(id)] or not locations[id] or not nearby(player,locations[id]+Vector3.new(0,-1.8,6),10) then return end
 local now=os.time()
 if now<(s.nextManagement or 0) then
  player:SetAttribute("BusinessStatus","Management shift available in "..math.ceil(s.nextManagement-now).."s")
  return
 end
 settleIncome(s,os.clock())
 applySessionBonus(player,s)
 local reward=catalog[id][3]*10
 s.nextManagement=now+60
 s.cash=math.min(1e12,s.cash+reward)
 player:SetAttribute("BusinessStatus",catalog[id][1].." managed: +$"..reward)
end
local workPrompt=Instance.new("ProximityPrompt")
workPrompt.ActionText="Work +$50"
workPrompt.ObjectText="Employment Center"
workPrompt.MaxActivationDistance=9
workPrompt.HoldDuration=.35
workPrompt.Parent=workPad
workPrompt.Triggered:Connect(function(player)
 if allowWorldPrompt(states[player]) then performWork(player) end
end)
local workSign=Instance.new("BillboardGui");workSign.Size=UDim2.fromOffset(220,50);workSign.StudsOffset=Vector3.new(0,4,0);workSign.AlwaysOnTop=true;workSign.Parent=workPad
local workLabel=Instance.new("TextLabel");workLabel.Size=UDim2.fromScale(1,1);workLabel.BackgroundTransparency=1;workLabel.TextColor3=Color3.new(1,1,1);workLabel.TextScaled=true;workLabel.Text="Employment Center: Work +$50";workLabel.Parent=workSign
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
 if allowWorldPrompt(states[player]) then purchase(player,states[player],i) end
 end)
 if i<=4 then
 local managementPad=part("Manage "..item[1],entrance+Vector3.new(0,-1.8,6),Vector3.new(5,.4,4),Color3.fromRGB(170,125,55))
 local managementPrompt=Instance.new("ProximityPrompt")
 managementPrompt.ActionText="Manage +$"..(item[3]*10);managementPrompt.ObjectText=item[1];managementPrompt.MaxActivationDistance=8;managementPrompt.HoldDuration=1;managementPrompt.Parent=managementPad
 local businessId=i
 local upgradePad=part("Upgrade "..item[1],entrance+Vector3.new(0,-1.8,-6),Vector3.new(5,.4,4),Color3.fromRGB(90,180,220))
 local upgradePrompt=Instance.new("ProximityPrompt")
 upgradePrompt.ActionText="Upgrade business";upgradePrompt.ObjectText=item[1];upgradePrompt.MaxActivationDistance=8;upgradePrompt.HoldDuration=1;upgradePrompt.Parent=upgradePad
 upgradePrompt.Triggered:Connect(function(player)
 if allowWorldPrompt(states[player]) then upgradeBusiness(player,businessId,upgradePad.Position) end
 end)
 managementPrompt.Triggered:Connect(function(player)
 if allowWorldPrompt(states[player]) then manageBusiness(player,businessId) end
 end)
 end
 for floor=4,12,4 do
 for offset=-7,7,7 do
 part("Window",Vector3.new(x+offset,floor,z-11.1),Vector3.new(3,2.5,.2),Color3.fromRGB(65,115,155))
 end
 end
 local sign=Instance.new("BillboardGui");sign.Size=UDim2.fromOffset(180,45);sign.StudsOffset=Vector3.new(0,10,0);sign.AlwaysOnTop=true;sign.Parent=p
 local label=Instance.new("TextLabel");label.Size=UDim2.fromScale(1,1);label.BackgroundTransparency=1;label.TextColor3=Color3.new(1,1,1);label.TextScaled=true;label.Text=item[1];label.Parent=sign
end
-- Owner-gated residential interiors: original geometry, server-authorized entry.
local interiors={}
local function interiorPart(parent,name,pos,size,color)
 local p=Instance.new("Part");p.Name=name;p.Anchored=true;p.Position=pos;p.Size=size;p.Color=color;p.Parent=parent
 return p
end
for id=5,7 do
 local propertyId=id
 local model=Instance.new("Model");model.Name=catalog[id][1].." Interior";model.Parent=workspace
 local center=Vector3.new((id-6)*90,120,0)
 local width=({24,34,46})[id-4]
 local depth=28
 local function furniture(name,x,y,z,w,h,d,color)
 return interiorPart(model,name,center+Vector3.new(x,y,z),Vector3.new(w,h,d),color)
 end
 furniture("Floor",0,-.5,0,width,1,depth,Color3.fromRGB(220,205,180))
 furniture("Back wall",0,5,-depth/2,width,10,1,Color3.fromRGB(238,235,225))
 for _,side in ipairs({-1,1}) do
 furniture("Side wall",side*width/2,5,0,1,10,depth,Color3.fromRGB(238,235,225))
 end
 furniture("Front wall",0,5,depth/2,width,10,1,Color3.fromRGB(238,235,225))
 furniture("Ceiling",0,10,0,width,1,depth,Color3.fromRGB(245,245,240))
 furniture("Sofa", -width/4,1,-5,8,2,3,Color3.fromRGB(45,65,85))
 furniture("Sofa back",-width/4,2.5,-6.2,8,2,1,Color3.fromRGB(45,65,85))
 furniture("Coffee table",-width/4,1,0,5,1,3,Color3.fromRGB(110,75,45))
 furniture("Bed",width/4,1,-6,7,2,8,Color3.fromRGB(235,235,230))
 furniture("Headboard",width/4,2.5,-10,7,4,1,Color3.fromRGB(90,65,45))
 local lamp=furniture("Ceiling light",0,9.2,0,3,.4,3,Color3.fromRGB(255,245,210))
 local light=Instance.new("PointLight");light.Range=45;light.Brightness=3;light.Parent=lamp
 local exit=furniture("Exit pad",0,.15,10,5,.3,4,Color3.fromRGB(60,140,210))
 local out=Instance.new("ProximityPrompt");out.ActionText="Return to city";out.ObjectText="Exit";out.MaxActivationDistance=8;out.Parent=exit
 interiors[id]={center=center,exit=exit}
 local entry=part("Enter "..catalog[id][1],locations[id]+Vector3.new(0,-1.8,-6),Vector3.new(5,.4,4),Color3.fromRGB(80,130,210))
 local prompt=Instance.new("ProximityPrompt");prompt.ActionText="Enter owned home";prompt.ObjectText=catalog[id][1];prompt.MaxActivationDistance=8;prompt.Parent=entry
 prompt.Triggered:Connect(function(player)
 local state=states[player]
 if not allowWorldPrompt(state) then return end
 if not active(state) or not state.owned[tostring(propertyId)] or not nearby(player,entry.Position,10) then return end
 local character=player.Character
 local humanoid=character and character:FindFirstChildOfClass("Humanoid")
 if not humanoid or humanoid.Health<=0 or humanoid.SeatPart then return end
 -- Avoid invalidating an active career through an intentional interior teleport.
 if state.delivery then
 player:SetAttribute("DeliveryStatus","Finish your delivery before entering your home")
 return
 end
 if state.tour then
 player:SetAttribute("TourStatus","Finish your city tour before entering your home")
 return
 end
 state.interior=propertyId
 character:PivotTo(CFrame.new(center+Vector3.new(0,3,6)))
 end)
 out.Triggered:Connect(function(player)
 local state=states[player]
 if not allowWorldPrompt(state) then return end
 if not state or state.interior~=propertyId or not nearby(player,exit.Position,10) or not player.Character then return end
 state.interior=nil
 player.Character:PivotTo(CFrame.new(locations[propertyId]+Vector3.new(0,3,0)))
 end)
end
-- Shared showroom interiors are owner-gated, not separate per-player instances.
-- Reset stale interior state on respawn and eject unauthorized arrivals.
-- Shared rooms remain accessible to all owners of the corresponding property.
local function guardInterior(player,state)
 local character=player.Character
 local root=character and character:FindFirstChild("HumanoidRootPart")
 if not root or not root:IsA("BasePart") or not character:IsDescendantOf(workspace) then return end
 local position=root.Position
 -- Invalid replicated coordinates must not clear a legitimate interior authorization.
 if not math.isfinite(position.X) or not math.isfinite(position.Y) or not math.isfinite(position.Z) then return end
 for id,room in pairs(interiors) do
 local offset=position-room.center
 if math.abs(offset.X)<=25 and math.abs(offset.Z)<=16 and offset.Y>=-2 and offset.Y<=12 then
 if not active(state) or not state.owned[tostring(id)] or state.interior~=id then
 if state then state.interior=nil end
 character:PivotTo(CFrame.new(locations[id]+Vector3.new(0,3,0)))
 end
 return
 end
 end
 if state then state.interior=nil end
end
task.spawn(function()
 while task.wait(.5) do
 for _,player in ipairs(Players:GetPlayers()) do
 guardInterior(player,states[player])
 end
 end
end)

-- City sightseeing challenge: visit three landmarks in order within two minutes.
-- All progress and rewards are server-owned; respawns invalidate the route.
local tourStops={Vector3.new(-10,.3,-95),Vector3.new(12,.3,95),Vector3.new(-85,.3,0)}
local tourStart=part("City Tour Office",Vector3.new(12,.3,22),Vector3.new(6,.5,6),Color3.fromRGB(155,95,220))
local function cancelTour(p,s,now,message)
 s.tour=nil;s.nextTour=now+5
 p:SetAttribute("TourDeadline",nil)
 p:SetAttribute("TourTargetPosition",nil)
 p:SetAttribute("TourStatus",message)
end
-- Shared token bucket: tolerance is capped, not granted anew on every sample.
local function sampleTravel(route,position,now)
 local elapsed=now-route.lastSample
 -- Reject non-finite coordinates before bounds or distance calculations.
 if position.X~=position.X or position.Y~=position.Y or position.Z~=position.Z or math.abs(position.X)==math.huge or math.abs(position.Y)==math.huge or math.abs(position.Z)==math.huge then return false end
 -- Count horizontal progress only; jumping in place must not satisfy a route.
 local displacement=position-route.lastPosition
 local distance=displacement.Magnitude
 local horizontal=Vector2.new(displacement.X,displacement.Z).Magnitude
 -- Career routes stay inside the playable city; vertical excursions cannot farm distance.
 if math.abs(position.X)>150 or math.abs(position.Z)>150 or position.Y < -5 or position.Y > 30 then return false end
 -- A long server stall must not grant an unlimited teleport allowance.
 if elapsed>5 then return false end
 local credit=route.movementCredit or 12
 if credit~=credit or credit<0 or credit>12 then return false end
 if route.travel~=route.travel or route.travel<0 or route.travel>7812 then return false end
 -- Reject non-finite samples before they can poison the accumulated route state.
 if elapsed~=elapsed or elapsed==math.huge or elapsed<0 or distance~=distance or distance==math.huge or distance>65*elapsed+credit then return false end
 route.movementCredit=math.min(12,credit+65*elapsed-distance)
 -- Bound cumulative travel to the maximum plausible distance of a 120-second route.
 route.travel=math.min(7812,route.travel+horizontal)
 route.lastPosition=position;route.lastSample=now
 return true
end
local sampleTour=sampleTravel
local function tourPrompt(pad,action,label)
 local prompt=Instance.new("ProximityPrompt")
 prompt.ActionText=action;prompt.ObjectText=label;prompt.MaxActivationDistance=9;prompt.HoldDuration=.5;prompt.Parent=pad
 return prompt
end
-- Shared career ingress budget: bound rejected requests before proximity and route work.
local function allowCareerAttempt(s)
 if not active(s) then return false end
 local now=os.clock()
 local previous=s.careerIngressTime or now
 local tokens=s.careerIngressTokens or 4
 -- Fail closed on invalid clock or token state; recover through normal refill.
 if type(previous)~="number" or not (previous>=0 and previous<=now) or type(tokens)~="number" or not (tokens>=0 and tokens<=4) then
 s.careerIngressTime=now
 s.careerIngressTokens=0
 return false
 end
 local elapsed=now-previous
 s.careerIngressTime=now
 s.careerIngressTokens=math.min(4,tokens+elapsed*2)
 if s.careerIngressTokens<1 then return false end
 s.careerIngressTokens-=1
 return true
end
tourPrompt(tourStart,"Start city tour","Visit 3 landmarks for $600").Triggered:Connect(function(p)
 local s=states[p]
 if not allowCareerAttempt(s) then return end
 local now=os.clock()
 if not active(s) or not nearby(p,tourStart.Position,12) or now<(s.nextTour or 0) then return end
 local humanoid=p.Character and p.Character:FindFirstChildOfClass("Humanoid")
 if not humanoid or not (humanoid.Health>0 and humanoid.Health<math.huge) then return end
 -- A player can only pursue one timed career route at a time.
 if s.delivery then
 p:SetAttribute("DeliveryStatus","Finish your delivery before starting a city tour")
 return
 end
 if s.tour then
 if now<s.tour.deadline and s.tour.character==p.Character then return end
 s.tour=nil;s.nextTour=now+5
 p:SetAttribute("TourDeadline",nil)
 p:SetAttribute("TourTargetPosition",nil)
 p:SetAttribute("TourStatus","Tour expired; retry in 5 seconds")
 return
 end
 s.tour={index=1,deadline=now+120,character=p.Character,last=now,position=tourStart.Position,lastPosition=p.Character:GetPivot().Position,lastSample=now,travel=0}
 p:SetAttribute("TourDeadline",workspace:GetServerTimeNow()+120)
  p:SetAttribute("TourStatus","Visit landmark 1 of 3")
 p:SetAttribute("TourTargetPosition",tourStops[1])
end)
for index,pos in ipairs(tourStops) do
 local pad=part("Tour Landmark "..index,pos,Vector3.new(7,.5,7),Color3.fromRGB(155,95,220))
 tourPrompt(pad,"Check in","Tour Landmark "..index).Triggered:Connect(function(p)
 local s=states[p]
 if not allowCareerAttempt(s) then return end
 local tour=s and s.tour
 local now=os.clock()
 if not active(s) or not tour or tour.index~=index or tour.character~=p.Character or now>=tour.deadline or not nearby(p,pos,12) then return end
 local humanoid=p.Character and p.Character:FindFirstChildOfClass("Humanoid")
 if not humanoid or not (humanoid.Health>0 and humanoid.Health<math.huge) then return end
 if now-tour.last<math.max(1,(pos-tour.position).Magnitude/65) then return end
 if not sampleTour(tour,p.Character:GetPivot().Position,now) then
 cancelTour(p,s,now,"Tour cancelled: route interrupted")
 return
 end
 if tour.travel<math.max(0,(pos-tour.position).Magnitude-24) then return end
 if index==#tourStops then
 s.tour=nil;s.nextTour=now+60
 local previousTours=s.tours or 0
 s.tours=math.min(1000000000,previousTours+1)
 local bonus=s.tours>previousTours and s.tours%5==0 and 1000 or 0
 applySessionBonus(p,s)
 settleIncome(s,now)
 s.cash=math.min(1e12,s.cash+600+bonus)
 p:SetAttribute("LifetimeTours",s.tours)
 p:SetAttribute("TourDeadline",nil)
 p:SetAttribute("TourTargetPosition",nil)
  p:SetAttribute("TourStatus",bonus>0 and "Tour complete! +$1600 (loyalty bonus)" or "Tour complete! +$600")
 else
 tour.index+=1;tour.last=now;tour.position=pos;tour.travel=0
 p:SetAttribute("TourStatus","Visit landmark "..tour.index.." of 3")
 p:SetAttribute("TourTargetPosition",tourStops[tour.index])
 end
 end)
end
task.spawn(function()
 while task.wait(1) do
 for p,s in pairs(states) do
 local tour=s.tour
 local humanoid=p.Character and p.Character:FindFirstChildOfClass("Humanoid")
 if tour then
 local now=os.clock()
 if not active(s) or now>=tour.deadline or p.Character~=tour.character or not humanoid or not (humanoid.Health>0 and humanoid.Health<math.huge) then
 cancelTour(p,s,now,"Tour expired")
 elseif not sampleTour(tour,p.Character:GetPivot().Position,now) then
 cancelTour(p,s,now,"Tour cancelled: route interrupted")
 end
 end
 end
 end
end)

local shuttingDown=false
local function add(p)
 if shuttingDown then p:Kick("Server restarting. Please rejoin.");return end
 if states[p] then return end
 local s={cash=100,owned={},upgrades={},deliveries=0,tours=0,last=-10,request=-10,ready=false,session=HttpService:GenerateGUID(false)}
 states[p]=s
 -- Studio-only local saves allow safe offline playtests without API access.
 if studio and not studioPersistence then
 if p.Parent~=Players or shuttingDown then states[p]=nil;return end
 s.incomeClock=os.clock();s.ready=true;s.localOnly=true;p:SetAttribute("LifetimeDeliveries",0);p:SetAttribute("LifetimeTours",0);return
 end
 -- Retry transient load failures and short reconnect lock conflicts without creating fallback saves.
 local ok,data
 for attempt=1,4 do
 if p.Parent~=Players or shuttingDown then
 -- A failed response may hide a committed lock acquisition. Attempt to
 -- release only our own token, without modifying the saved gameplay data.
 pcall(function()
 store:UpdateAsync(tostring(p.UserId),function(record,keyInfo)
 if type(record)~="table" or record.session~=s.session then return nil end
 local unlocked=table.clone(record)
 unlocked.session=nil;unlocked.lease=0
 return unlocked,keyInfo and keyInfo:GetUserIds() or {p.UserId},keyInfo and keyInfo:GetMetadata() or {}
 end)
 end)
 if states[p]==s then states[p]=nil end
 return
 end
 ok,data=pcall(function()
 return store:UpdateAsync(tostring(p.UserId),function(old,keyInfo)
 -- Only a genuinely absent record may become a new profile. Preserve malformed records for recovery.
 if old==nil then old={} elseif type(old)~="table" then return nil end
 -- Reject corrupt lock metadata without silently overwriting a potentially live profile.
 local lease=old.lease
 -- A released profile must not carry a live or malformed orphan lease.
 if old.session==nil and lease~=nil and lease~=0 then return nil end
 if old.session~=nil then
 if type(old.session)~="string" or old.session=="" or type(lease)~="number" or lease~=lease or lease<0 or lease==math.huge or lease%1~=0 then return nil end
 if old.session~=s.session and lease>os.time() then return nil end
 end
 old.session=s.session;old.lease=os.time()+180
 return old,keyInfo and keyInfo:GetUserIds() or {p.UserId},keyInfo and keyInfo:GetMetadata() or {}
 end)
 end)
 if ok and data then break end
 if attempt<4 then task.wait(2^(attempt-1)+math.random()*.25) end
 end
 if not ok or not data then
 -- A failed response may hide a committed lock acquisition. Attempt to
 -- release only our own token, without modifying the saved gameplay data.
 pcall(function()
 store:UpdateAsync(tostring(p.UserId),function(record,keyInfo)
 if type(record)~="table" or record.session~=s.session then return nil end
 local unlocked=table.clone(record)
 unlocked.session=nil;unlocked.lease=0
 return unlocked,keyInfo and keyInfo:GetUserIds() or {p.UserId},keyInfo and keyInfo:GetMetadata() or {}
 end)
 end)
 if p.Parent==Players then p:Kick("Unable to load your save safely. Please rejoin.") end
 states[p]=nil;return
 end
 local loadedCash=tonumber(data.cash)
 if not loadedCash or loadedCash~=loadedCash or math.abs(loadedCash)==math.huge then loadedCash=100 end
 s.cash=math.clamp(math.floor(loadedCash),0,1e12)
 local remainder=data.incomeRemainder
 s.incomeRemainder=type(remainder)=="number" and remainder>=0 and remainder<1 and s.cash<1e12 and remainder or 0
 if type(data.owned)=="table" then
 for id,value in pairs(data.owned) do
 local index=type(id)=="string" and tonumber(id) or nil
 if index and value==true and catalog[index] and id==tostring(index) then s.owned[id]=true end
 end
 end
 if type(data.upgrades)=="table" then
 for id,level in pairs(data.upgrades) do
 local index=type(id)=="string" and tonumber(id) or nil
 if index and index>=1 and index<=4 and s.owned[id] and type(level)=="number" and level>=2 and level<=5 and level%1==0 then s.upgrades[id]=level end
 end
 end
 local count=tonumber(data.deliveries)
 if count and count==count and math.abs(count)~=math.huge then s.deliveries=math.clamp(math.floor(count),0,1000000000) end
 local tourCount=tonumber(data.tours)
 if tourCount and tourCount==tourCount and math.abs(tourCount)~=math.huge then s.tours=math.clamp(math.floor(tourCount),0,1000000000) end
 p:SetAttribute("LifetimeTours",s.tours)
 p:SetAttribute("LifetimeDeliveries",s.deliveries)
 -- Persist the shared cooldown across reconnects; bound malformed or future save values.
 local managementDeadline=data.nextManagement
 local wallNow=os.time()
 if type(managementDeadline)=="number" and managementDeadline==managementDeadline and managementDeadline<math.huge and managementDeadline>wallNow then
  s.nextManagement=math.min(wallNow+60,math.floor(managementDeadline))
 end
 s.leaseDeadline=data.lease
 s.incomeClock=os.clock()
 s.ready=true
 if p.Parent~=Players or shuttingDown then
 s.closing=true;s.releaseInProgress=true
 releaseSave(p,s);if states[p]==s then states[p]=nil end
 end
end
Players.PlayerAdded:Connect(add)
Players.PlayerRemoving:Connect(function(p)
 local s=states[p]
 if not s or not s.ready then return end
 -- Expired sessions are already closed; remove their state without attempting a stale write.
 if s.closing then
 -- A rejected autosave may kick the player while its request is still unwinding.
 -- Let the in-flight owner finish, then discard only this expired session.
 if not s.releaseInProgress then
 while s.saving do task.wait(.1) end
 if not s.releaseInProgress and states[p]==s then states[p]=nil end
 end
 return
 end
 s.closing=true;s.releaseInProgress=true
 while s.saving do task.wait(.1) end
 releaseSave(p,s);if states[p]==s then states[p]=nil end
end)
for _,p in ipairs(Players:GetPlayers()) do task.spawn(add,p) end
task.spawn(function()
 -- Spread autosaves across the minute instead of issuing a burst for every player.
 while task.wait(1) do
 for p,s in pairs(states) do
 if s.ready and not s.closing and not s.localOnly then
 local now=os.clock()
 if not s.nextAutosave then
 local untilUrgent=math.max(0,(s.leaseDeadline or 0)-os.time()-30)
 s.nextAutosave=now+math.min(math.random(1,60),untilUrgent)
 end
 if now>=s.nextAutosave and not s.saving then
 -- Defer routine writes when either budget is exhausted, but preserve urgent lease renewal.
 local remainingLease=(s.leaseDeadline or 0)-os.time()
 if remainingLease>30 and (DataStoreService:GetRequestBudgetForRequestType(Enum.DataStoreRequestType.StandardRead)<1 or DataStoreService:GetRequestBudgetForRequestType(Enum.DataStoreRequestType.StandardWrite)<1) then
 -- Budget deferral must also respect the urgent renewal boundary.
 s.nextAutosave=now+math.min(math.random(2,5),math.max(1,remainingLease-30))
 continue
 end
 s.nextAutosave=now+60
 task.spawn(function()
 -- Retry transient failures sooner than the regular interval, while the lease is valid.
 local saved=save(p,false)
 if not saved and states[p]==s and not s.closing and os.time()<(s.leaseDeadline or 0) then
 -- Back off repeated failures to avoid flooding DataStore during sustained outages.
 s.autosaveFailures=math.min((s.autosaveFailures or 0)+1,4)
 local delay=math.min(40,5*2^(s.autosaveFailures-1))+math.random(0,5)
 -- Never let retry backoff skip the urgent lease-renewal window.
 local remaining=(s.leaseDeadline or 0)-os.time()
 local untilUrgent=math.max(1,remaining-30)
 s.nextAutosave=os.clock()+math.min(delay,untilUrgent)
 elseif saved then
 s.autosaveFailures=0
 -- Schedule from completion, bounded by the actual renewed lease.
 local untilUrgent=math.max(0,(s.leaseDeadline or 0)-os.time()-30)
 s.nextAutosave=os.clock()+math.min(60,untilUrgent)
 end
 end)
 end
 end
 end
 end
end)
game:BindToClose(function()
 shuttingDown=true
 local pending=0
 for p,s in pairs(states) do
 if s.ready and not s.closing then
 s.closing=true;s.releaseInProgress=true;pending+=1
 task.spawn(function()
 while s.saving do task.wait(.1) end
 releaseSave(p,s);if states[p]==s then states[p]=nil end;pending-=1
 end)
 end
 end
 local deadline=os.clock()+25
 while os.clock()<deadline do
 -- PlayerRemoving and in-flight loads also own shutdown work.
 -- Expired sessions have no valid lease to release; do not stall shutdown on them.
 for player,state in pairs(states) do
 if state.closing and not state.releaseInProgress and not state.saving then states[player]=nil end
 end
 if pending==0 and next(states)==nil then break end
 task.wait(.1)
 end
end)
-- Original drivable block cars, controlled by their owner's seated humanoid.
local RunService=game:GetService("RunService")
local cars={}
local function removeCar(player)
 local car=cars[player]
 if not car then return end
 -- Clear ownership before destruction and release any seated humanoid on every removal path.
 cars[player]=nil
 local occupant=car.seat.Occupant
 if occupant then occupant.Sit=false end
 car.model:Destroy()
end
Players.PlayerRemoving:Connect(removeCar)
local function watchCarLifecycle(player)
 player.CharacterRemoving:Connect(function() removeCar(player) end)
end
Players.PlayerAdded:Connect(watchCarLifecycle)
for _,player in ipairs(Players:GetPlayers()) do watchCarLifecycle(player) end
local function spawnCar(player,id)
 local s=states[player]
 if not active(s) then return end
 -- Budget every garage request before character lookup, proximity or physics work.
 local now=os.clock()
 if now-(s.lastCarAttempt or -10)<1 then return end
 s.lastCarAttempt=now
 if typeof(id)~="number" or id~=id or id<8 or id>10 or id%1~=0 then return end
 if not s.owned[tostring(id)] or not locations[id] or not nearby(player,locations[id],12) then return end
 local humanoid=player.Character and player.Character:FindFirstChildOfClass("Humanoid")
 if not humanoid or not (humanoid.Health>0 and humanoid.Health<math.huge) or humanoid.SeatPart then return end
 if s.lastCar and now-s.lastCar<5 then return end
 local previous=cars[player]
 -- Do not replace a vehicle while anyone occupies it.
 if previous and previous.seat.Occupant then return end
 -- Spawn on the street-facing side of the garage, clear of the garage pad.
 local entrance=locations[id]
 local pos=entrance+Vector3.new(entrance.X>0 and -8 or 8,0,8)
 -- Vehicle bodies are non-collidable; reserve their full footprints explicitly.
 for owner,car in pairs(cars) do
 if owner~=player then
 local offset=car.seat.CFrame:PointToObjectSpace(pos)
 if math.abs(offset.Y)<4 and Vector2.new(offset.X,offset.Z).Magnitude<12 then return end
 end
 end
 local excluded={player.Character}
 if previous then table.insert(excluded,previous.model) end
 local clearance=OverlapParams.new();clearance.FilterType=Enum.RaycastFilterType.Exclude;clearance.FilterDescendantsInstances=excluded;clearance.RespectCanCollide=true
 for _,obstacle in ipairs(workspace:GetPartBoundsInBox(CFrame.new(pos+Vector3.new(0,.25,0)),Vector3.new(6,1.5,10),clearance)) do
 if obstacle.CanCollide then return end
 end
 -- Apply the same ground-support rules at spawn as during driving.
 local ground=RaycastParams.new();ground.FilterType=Enum.RaycastFilterType.Exclude;ground.FilterDescendantsInstances=excluded;ground.RespectCanCollide=true
 local center=workspace:Raycast(pos+Vector3.new(0,1,0),Vector3.new(0,-6,0),ground)
 if not center or center.Normal.Y<0.7 then return end
 for _,x in ipairs({-2.5,2.5}) do
 for _,z in ipairs({-3.5,3.5}) do
 local wheel=workspace:Raycast(pos+Vector3.new(x,1,z),Vector3.new(0,-6,0),ground)
 if not wheel or wheel.Normal.Y<0.7 or math.abs(wheel.Position.Y-center.Position.Y)>1.5 then return end
 end
 end
 local model=Instance.new("Model");model.Name="PersonalCar_"..player.UserId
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
 removeCar(player)
 cars[player]={model=model,seat=seat,speed=({32,45,58})[id-7]}
 s.lastCar=os.clock()
 seat:GetPropertyChangedSignal("Occupant"):Connect(function()
 local occupant=seat.Occupant
 if occupant and Players:GetPlayerFromCharacter(occupant.Parent)~=player then occupant.Sit=false end
 end)
end
RunService.Heartbeat:Connect(function(dt)
 for player,car in pairs(cars) do
 local seat=car.seat
 local occupant=seat.Occupant
 -- Expired sessions must not retain a vehicle or trap a seated character.
 if not active(states[player]) then
 if occupant then occupant.Sit=false end
 removeCar(player)
 elseif occupant and (occupant.Parent~=player.Character or not occupant:IsDescendantOf(workspace) or not (occupant.Health>0 and occupant.Health<math.huge)) then
 occupant.Sit=false
 elseif occupant and occupant.SeatPart==seat and Players:GetPlayerFromCharacter(occupant.Parent)==player then
 -- Ignore invalid heartbeat intervals before calculating vehicle transforms.
 if dt~=dt or dt<=0 or dt==math.huge then continue end
 local step=math.min(dt,.05)
 -- Recover cleanly if an externally removed vehicle or seat is still registered.
 if not car.model:IsDescendantOf(workspace) or not seat:IsDescendantOf(car.model) then
 removeCar(player)
 continue
 end
 -- Treat replicated driver controls as untrusted; never construct a non-finite CFrame.
 local steer,throttle=seat.SteerFloat,seat.ThrottleFloat
 if steer~=steer or throttle~=throttle or math.abs(steer)>1 or math.abs(throttle)>1 then continue end
 local cf=seat.CFrame*CFrame.Angles(0,-steer*step*1.6,0)
 local delta=cf.LookVector*throttle*car.speed*step
 if delta.Magnitude>0 or steer~=0 then
 local params=RaycastParams.new();params.FilterType=Enum.RaycastFilterType.Exclude;params.FilterDescendantsInstances={car.model,player.Character};params.RespectCanCollide=true
 local hit=delta.Magnitude>0 and workspace:Blockcast(cf*CFrame.new(0,.25,0),Vector3.new(6,1.5,10),delta,params) or nil
 -- Blockcast does not detect initial overlaps or pure rotation; check the final footprint too.
 local overlap=OverlapParams.new();overlap.FilterType=Enum.RaycastFilterType.Exclude;overlap.FilterDescendantsInstances={car.model,player.Character};overlap.RespectCanCollide=true
 local blocked=false
 for _,obstacle in ipairs(workspace:GetPartBoundsInBox((cf+delta)*CFrame.new(0,.25,0),Vector3.new(6,1.5,10),overlap)) do
 if obstacle.CanCollide then blocked=true;break end
 end
 local nextPos=cf.Position+delta
 -- Other cars have decorative non-collidable bodies, so check their footprints.
 for owner,other in pairs(cars) do
 if owner~=player then
 local offset=other.seat.Position-nextPos
 if math.abs(offset.Y)<4 and Vector2.new(offset.X,offset.Z).Magnitude<12 then
 -- Allow overlapping cars to separate rather than permanently trapping them.
 local current=other.seat.Position-seat.Position
 if Vector2.new(offset.X,offset.Z).Magnitude<=Vector2.new(current.X,current.Z).Magnitude then blocked=true;break end
 end
 end
 end
 -- Reject non-finite or out-of-bounds candidate transforms before moving the vehicle.
 -- Require road or terrain support at the destination; anchored cars must not float over voids.
 local groundParams=RaycastParams.new();groundParams.FilterType=Enum.RaycastFilterType.Exclude;groundParams.FilterDescendantsInstances={car.model,player.Character};groundParams.RespectCanCollide=true
 local support=not hit and not blocked and workspace:Raycast(nextPos+Vector3.new(0,1,0),Vector3.new(0,-6,0),groundParams)
 -- Check four wheel contact points and the center; reject lateral overhangs and steep faces.
 if support and support.Normal.Y>=0.7 then
 for _,offset in ipairs({-3.5,3.5}) do
 for _,side in ipairs({-2.5,2.5}) do
 local wheel=workspace:Raycast(nextPos+cf.LookVector*offset+cf.RightVector*side+Vector3.new(0,1,0),Vector3.new(0,-6,0),groundParams)
 if not wheel or wheel.Normal.Y<0.7 or math.abs(wheel.Position.Y-support.Position.Y)>1.5 then support=nil;break end
 end
 if not support then break end
 end
 else support=nil end
 if support and nextPos.Y==nextPos.Y and math.abs(nextPos.Y)<30 and math.abs(nextPos.X)<145 and math.abs(nextPos.Z)<145 then car.model:PivotTo(cf+delta) end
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

-- Courier jobs: server-owned route and payout, no client-supplied rewards.
local depot=part("Courier Depot",Vector3.new(-12,.3,8),Vector3.new(7,.5,7),Color3.fromRGB(230,170,55))
local destinations={Vector3.new(18,.3,-65),Vector3.new(-18,.3,-30),Vector3.new(18,.3,65),Vector3.new(-18,.3,65),Vector3.new(18,.3,-30)}
-- Distinct district names make courier destinations recognizable on mobile.
local destinationNames={"North East Boulevard","West Market","South East Boulevard","South West Boulevard","East Market"}
local function jobPrompt(pad,action,object)
 local prompt=Instance.new("ProximityPrompt")
 prompt.ActionText=action;prompt.ObjectText=object;prompt.MaxActivationDistance=9;prompt.HoldDuration=.5;prompt.Parent=pad
 return prompt
end
-- A voluntary cancellation never pays rewards and shares the existing retry cooldown.
local cancelPad=part("Career Help Desk",Vector3.new(-12,.3,16),Vector3.new(5,.5,5),Color3.fromRGB(120,130,150))
jobPrompt(cancelPad,"Abandon career","Career Help Desk").Triggered:Connect(function(p)
 local s=states[p]
 if not allowCareerAttempt(s) then return end
 if not active(s) or not nearby(p,cancelPad.Position,12) then return end
 local humanoid=p.Character and p.Character:FindFirstChildOfClass("Humanoid")
 if not humanoid or not (humanoid.Health>0 and humanoid.Health<math.huge) then return end
 local now=os.clock()
 if s.delivery then
  s.delivery=nil;s.nextDelivery=now+5
  p:SetAttribute("DeliveryDeadline",nil)
  p:SetAttribute("DeliveryTargetPosition",nil)
  p:SetAttribute("DeliveryTarget",nil)
  p:SetAttribute("DeliveryStatus","Delivery abandoned; retry in 5 seconds")
 elseif s.tour then
  cancelTour(p,s,now,"Tour abandoned; retry in 5 seconds")
 else
  p:SetAttribute("DeliveryStatus","No active career to abandon")
 end
end)
jobPrompt(depot,"Accept delivery","Courier Depot").Triggered:Connect(function(p)
 local s=states[p]
 if not allowCareerAttempt(s) then return end
 if not active(s) or not nearby(p,depot.Position,12) then return end
 if s.tour then
 p:SetAttribute("TourStatus","Finish or abandon your city tour before accepting a delivery")
 return
 end
 local now=os.clock()
 if s.delivery then
 if now<s.delivery.deadline and s.delivery.character==p.Character then return end
 s.delivery=nil;s.nextDelivery=now+5
 p:SetAttribute("DeliveryStatus","Delivery expired")
 p:SetAttribute("DeliveryDeadline",nil);p:SetAttribute("DeliveryTargetPosition",nil);p:SetAttribute("DeliveryTarget",nil)
 return
 end
 if now<(s.nextDelivery or 0) then return end
 local humanoid=p.Character and p.Character:FindFirstChildOfClass("Humanoid")
 if not humanoid or not (humanoid.Health>0 and humanoid.Health<math.huge) then return end
 -- Select the route once, uniformly excluding the previous stop.
 local count=#destinations
 local previous=s.lastDeliveryStop
 local id
 if count>1 and previous and previous>=1 and previous<=count then
  id=math.random(1,count-1)
  if id>=previous then id+=1 end
 else
  id=math.random(1,count)
 end
 s.lastDeliveryStop=id
 s.delivery={id=id,start=now,deadline=now+120,character=p.Character,lastPosition=p.Character:GetPivot().Position,lastSample=now,travel=0}
 p:SetAttribute("DeliveryStatus","Deliver to "..destinationNames[id].." (120s)")
 p:SetAttribute("DeliveryDeadline",workspace:GetServerTimeNow()+120)
 p:SetAttribute("DeliveryTargetPosition",destinations[id])
 p:SetAttribute("DeliveryTarget",id)
end)
for id,pos in ipairs(destinations) do
 local pad=part("Courier Stop "..id,pos,Vector3.new(6,.5,6),Color3.fromRGB(70,190,220))
 local marker=Instance.new("BillboardGui");marker.Name="CourierDistrict";marker.Size=UDim2.fromOffset(160,36);marker.StudsOffset=Vector3.new(0,3,0);marker.MaxDistance=45;marker.Parent=pad
 local label=Instance.new("TextLabel");label.Size=UDim2.fromScale(1,1);label.BackgroundColor3=Color3.fromRGB(20,35,48);label.BackgroundTransparency=.15;label.TextColor3=Color3.fromRGB(255,255,255);label.TextScaled=true;label.Text=destinationNames[id];label.Parent=marker
 jobPrompt(pad,"Deliver parcel",destinationNames[id]).Triggered:Connect(function(p)
 local s=states[p]
 if not allowCareerAttempt(s) then return end
 local job=s and s.delivery
 local now=os.clock()
 if not active(s) or not job or job.id~=id or job.character~=p.Character or now>=job.deadline or not nearby(p,pos,12) then return end
 local humanoid=p.Character and p.Character:FindFirstChildOfClass("Humanoid")
 if not humanoid or not (humanoid.Health>0 and humanoid.Health<math.huge) then return end
 if now-job.start<math.max(2,(pos-depot.Position).Magnitude/65) then
  job.distanceWarningUntil=now+6
  p:SetAttribute("DeliveryStatus","Delivery too early; continue travelling")
  return
 end
 -- Require observed movement as well as elapsed time; endpoint proximity alone is insufficient.
 if job.invalidTravel then return end
 -- Count the final validated leg before checking the total distance.
 if not sampleTravel(job,p.Character:GetPivot().Position,now) then
 -- Cancel immediately so a rejected final leg cannot leave a stale waypoint.
 s.delivery=nil;s.nextDelivery=now+5
 p:SetAttribute("DeliveryStatus","Delivery cancelled: route interrupted")
 p:SetAttribute("DeliveryDeadline",nil);p:SetAttribute("DeliveryTargetPosition",nil);p:SetAttribute("DeliveryTarget",nil)
 return
 end
 if job.travel < math.max(0,(pos-depot.Position).Magnitude-24) then
 job.distanceWarningUntil=now+6
  p:SetAttribute("DeliveryStatus","Route distance incomplete; continue travelling before delivering")
 return
 end
 s.delivery=nil;s.nextDelivery=now+5
 p:SetAttribute("DeliveryDeadline",nil);p:SetAttribute("DeliveryTargetPosition",nil);p:SetAttribute("DeliveryTarget",nil)
 local previousDeliveries=s.deliveries or 0
 s.deliveries=math.min(1000000000,previousDeliveries+1)
 local bonus=s.deliveries>previousDeliveries and s.deliveries%5==0 and 500 or 0
 applySessionBonus(p,s)
 settleIncome(s,now)
 s.cash=math.min(1e12,s.cash+250+bonus)
 p:SetAttribute("LifetimeDeliveries",s.deliveries)
 p:SetAttribute("DeliveryStatus",bonus>0 and "Delivered! +$750 (loyalty bonus)" or "Delivered! +$250")
 end)
end
task.spawn(function()
 while task.wait(1) do
 for p,s in pairs(states) do
 local job=s.delivery
 if job then
 local now=os.clock()
 local humanoid=p.Character and p.Character:FindFirstChildOfClass("Humanoid")
 if not active(s) or now>=job.deadline or p.Character~=job.character or not humanoid or not (humanoid.Health>0 and humanoid.Health<math.huge) then
 s.delivery=nil;s.nextDelivery=now+5;p:SetAttribute("DeliveryStatus","Delivery expired");p:SetAttribute("DeliveryDeadline",nil);p:SetAttribute("DeliveryTargetPosition",nil);p:SetAttribute("DeliveryTarget",nil)
 else
 local position=p.Character:GetPivot().Position
 -- A discontinuity invalidates the route instead of laundering a jump.
 if not sampleTravel(job,position,now) then
 job.invalidTravel=true
 end
 if job.invalidTravel then
 s.delivery=nil;s.nextDelivery=now+5
 p:SetAttribute("DeliveryStatus","Delivery cancelled: route interrupted")
 p:SetAttribute("DeliveryDeadline",nil);p:SetAttribute("DeliveryTargetPosition",nil);p:SetAttribute("DeliveryTarget",nil)
 else
 local remaining=math.ceil(job.deadline-now)
  if now<(job.distanceWarningUntil or 0) then
   p:SetAttribute("DeliveryStatus",string.format("Keep travelling: %s (%ds)",destinationNames[job.id],remaining))
  else
   p:SetAttribute("DeliveryStatus",string.format("Deliver to %s (%ds)",destinationNames[job.id],remaining))
  end
 end
 end
 end
 end
 end
end)

-- Read-only asynchronous portfolio endpoint; legacy actions remain compatible.
local statusRemote=Instance.new("RemoteEvent")
statusRemote.Name="TycoonStatus"
statusRemote.OnServerEvent:Connect(function(p,token,...)
 local s=states[p]
 if not active(s) then return end
 local now=os.clock()
 -- Limit all status ingress, including malformed tokens, independently of gameplay actions.
 if now-(s.lastStatusRequest or -10)<.75 then return end
 s.lastStatusRequest=now
 if select("#",...)~=0 then return end
 if typeof(token)~="number" or token~=token or token<1 or token>9e15 or token%1~=0 then return end
 applySessionBonus(p,s)
 settleIncome(s,now)
 statusRemote:FireClient(p,token,{cash=s.cash,owned=table.clone(s.owned),upgrades=table.clone(s.upgrades),catalog=catalog})
end)
statusRemote.Parent=ReplicatedStorage

remote.OnServerInvoke=function(p,action,id,...)
 local s=states[p]
 if not active(s) then return nil end
 -- Bound malformed requests separately so they cannot bypass ingress throttling.
 local ingressNow=os.clock()
 local previous=s.actionIngressTime or ingressNow
 local tokens=s.actionIngressTokens or 12
 -- Fail closed on corrupted limiter state rather than allowing unlimited requests.
 if type(previous)~="number" or not (previous>=0 and previous<=ingressNow) or type(tokens)~="number" or not (tokens>=0 and tokens<=12) then
 s.actionIngressTime=ingressNow
 s.actionIngressTokens=0
 return nil
 end
 local elapsed=ingressNow-previous
 s.actionIngressTime=ingressNow
 s.actionIngressTokens=math.min(12,tokens+elapsed*10)
 if s.actionIngressTokens<1 then return nil end
 s.actionIngressTokens-=1
 if select("#",...)~=0 then return nil end
 -- Reject unknown actions before consuming the shared action cooldown.
 if typeof(action)~="string" or (action~="work" and action~="buy" and action~="status") then return nil end
 -- Reject extraneous payloads on no-argument actions; avoid accepting arbitrary tables.
 if action~="buy" and id~=nil then return nil end
 if action=="buy" and (typeof(id)~="number" or id~=id or id<1 or id>#catalog or id%1~=0) then return nil end
 if os.clock()-s.request<0.15 then return nil end
 s.request=os.clock()
 if action=="work" then
 performWork(p)
 elseif action=="buy" then
 purchase(p,s,id)
 elseif action~="status" then
 return nil
 end
 -- Return a current authoritative balance even between passive-income ticks.
 applySessionBonus(p,s)
 settleIncome(s,os.clock())
 return {cash=s.cash,owned=table.clone(s.owned),upgrades=table.clone(s.upgrades),catalog=catalog}
end
remote.Parent=ReplicatedStorage
while task.wait(1) do
 for p,s in pairs(states) do
 if s.ready and not s.localOnly and not s.closing and os.time()>=(s.leaseDeadline or 0) then
 s.closing=true
 p:Kick("Save connection expired. Please rejoin to protect your progress.")
 end
 if active(s) then
 applySessionBonus(p,s)
 settleIncome(s,os.clock())
 end
 end
end