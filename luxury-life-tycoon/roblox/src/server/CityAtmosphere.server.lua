-- Original procedural city scenery; no external assets.
local Lighting=game:GetService("Lighting")
local TweenService=game:GetService("TweenService")
local city=Instance.new("Folder")
city.Name="CityPublicRealm"
city.Parent=workspace
local function part(name,pos,size,color,material)
 local p=Instance.new("Part")
 p.Name=name;p.Anchored=true;p.Size=size;p.Position=pos;p.Color=color
 p.Material=material or Enum.Material.SmoothPlastic;p.Parent=city
 return p
end
Lighting.ClockTime=14
Lighting.Brightness=2
Lighting.Ambient=Color3.fromRGB(110,115,130)
Lighting.OutdoorAmbient=Color3.fromRGB(140,145,155)
local atmosphere=Instance.new("Atmosphere")
atmosphere.Density=.22;atmosphere.Haze=1;atmosphere.Parent=Lighting
local lamps={}
for z=-125,125,25 do
 for _,x in ipairs({-13,13}) do
  part("Sidewalk",Vector3.new(x,.12,z),Vector3.new(5,.24,25),Color3.fromRGB(170,175,180),Enum.Material.Concrete)
  local pole=part("Street lamp",Vector3.new(x,5,z),Vector3.new(.35,10,.35),Color3.fromRGB(45,50,60),Enum.Material.Metal)
  local bulb=part("Lamp head",Vector3.new(x,10,z),Vector3.new(1.8,.35,1.2),Color3.fromRGB(255,230,180),Enum.Material.Neon)
  local light=Instance.new("PointLight");light.Range=22;light.Brightness=1.6;light.Enabled=false;light.Parent=bulb
  table.insert(lamps,{light=light,bulb=bulb})
 end
end
for z=-130,130,10 do
 local marking=part("Lane marking",Vector3.new(0,.16,z),Vector3.new(.25,.04,4),Color3.fromRGB(245,215,100))
 marking.CanCollide=false
end
for _,x in ipairs({-65,65}) do
 for z=-120,120,24 do
  part("Tree trunk",Vector3.new(x,2.5,z),Vector3.new(1,5,1),Color3.fromRGB(100,72,46),Enum.Material.Wood)
  local crown=part("Tree canopy",Vector3.new(x,7,z),Vector3.new(7,7,7),Color3.fromRGB(65,125,75),Enum.Material.Grass)
  crown.Shape=Enum.PartType.Ball;crown.CanCollide=false
 end
end
-- Public park outside the purchase lots.
part("Park plaza",Vector3.new(0,.12,115),Vector3.new(18,.24,22),Color3.fromRGB(185,185,175),Enum.Material.Concrete)
for _,x in ipairs({-6,6}) do
 part("Bench seat",Vector3.new(x,1.4,120),Vector3.new(4,.35,1.4),Color3.fromRGB(115,80,50),Enum.Material.Wood)
 part("Bench back",Vector3.new(x,2.2,120.7),Vector3.new(4,1.3,.25),Color3.fromRGB(115,80,50),Enum.Material.Wood)
 for _,dx in ipairs({-1.5,1.5}) do part("Bench support",Vector3.new(x+dx,.7,120),Vector3.new(.3,1.4,.8),Color3.fromRGB(45,50,55),Enum.Material.Metal) end
end
-- Twenty-minute day/night cycle, synchronized by server lighting.
while task.wait(2) do
 Lighting.ClockTime=(Lighting.ClockTime+24/600)%24
 local night=Lighting.ClockTime>=18 or Lighting.ClockTime<6
 for _,lamp in ipairs(lamps) do
  lamp.light.Enabled=night
  lamp.bulb.Material=night and Enum.Material.Neon or Enum.Material.SmoothPlastic
 end
end
