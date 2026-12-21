local Players=game:GetService("Players")
local RS=game:GetService("ReplicatedStorage")
local UIS=game:GetService("UserInputService")
local Run=game:GetService("RunService")
local p=Players.LocalPlayer
local remote=RS:WaitForChild("GalacticFlight")
local gui=Instance.new("ScreenGui");gui.Name="GalacticFlightHUD";gui.ResetOnSpawn=false;gui.Enabled=false;gui.Parent=p:WaitForChild("PlayerGui")
local panel=Instance.new("Frame");panel.Size=UDim2.fromOffset(280,148);panel.Position=UDim2.new(1,-290,0,12);panel.BackgroundColor3=Color3.fromRGB(15,25,45);panel.Parent=gui
local label=Instance.new("TextLabel");label.Size=UDim2.new(1,0,0,48);label.BackgroundTransparency=1;label.TextColor3=Color3.new(1,1,1);label.TextWrapped=true;label.Parent=panel
local held={}
local function button(parent,name,x,y,w,h,action,hold)
 local b=Instance.new("TextButton");b.Text=name;b.Size=UDim2.fromOffset(w,h);b.Position=UDim2.fromOffset(x,y);b.BackgroundColor3=Color3.fromRGB(35,65,95);b.TextColor3=Color3.new(1,1,1);b.Parent=parent
 if hold then b.InputBegan:Connect(function(i) if i.UserInputType==Enum.UserInputType.Touch or i.UserInputType==Enum.UserInputType.MouseButton1 then held[action]=i end end) else b.Activated:Connect(function() remote:FireServer(action) end) end
end
for i,v in ipairs({{"Fire","fire"},{"Mine","mine"},{"Sell","sell"},{"Upgrade","upgrade"},{"Dock","dock"}}) do button(panel,v[1],((i-1)%3)*92,50+math.floor((i-1)/3)*46,88,42,v[2],false) end
local pad=Instance.new("Frame");pad.Size=UDim2.fromOffset(180,150);pad.Position=UDim2.new(0,12,1,-165);pad.BackgroundTransparency=1;pad.Parent=gui
for _,v in ipairs({{"↑",60,0,"forward"},{"←",0,50,"left"},{"↓",60,50,"back"},{"→",120,50,"right"},{"Rise",0,100,"up"},{"Dive",120,100,"down"}}) do button(pad,v[1],v[2],v[3],58,48,v[4],true) end
UIS.InputEnded:Connect(function(i) for k,v in pairs(held) do if v==i then held[k]=nil end end end)
UIS.WindowFocusReleased:Connect(function() table.clear(held) end)
local function refresh()
 gui.Enabled=p:GetAttribute("GalacticPiloting")==true
 if not gui.Enabled then table.clear(held) end
 label.Text=string.format("Credits %d | Ore %d\nHull %d%% | Scout Mk %d",p:GetAttribute("GalacticCredits") or 0,p:GetAttribute("GalacticOre") or 0,p:GetAttribute("GalacticHull") or 0,p:GetAttribute("GalacticLevel") or 1)
end
for _,a in ipairs({"GalacticPiloting","GalacticCredits","GalacticOre","GalacticHull","GalacticLevel"}) do p:GetAttributeChangedSignal(a):Connect(refresh) end
local function down(name,key) return held[name]~=nil or (not UIS:GetFocusedTextBox() and UIS:IsKeyDown(key)) end
local elapsed=0
Run.RenderStepped:Connect(function(dt)
 if not gui.Enabled then return end
 elapsed+=dt;if elapsed<.08 then return end;elapsed=0
 local cam=workspace.CurrentCamera;if not cam then return end
 local f=cam.CFrame.LookVector;f=Vector3.new(f.X,0,f.Z);if f.Magnitude<.01 then f=Vector3.new(0,0,-1) else f=f.Unit end
 local r=f:Cross(Vector3.yAxis)
 local d=Vector3.zero
 if down("forward",Enum.KeyCode.W) then d+=f end
 if down("back",Enum.KeyCode.S) then d-=f end
 if down("right",Enum.KeyCode.D) then d+=r end
 if down("left",Enum.KeyCode.A) then d-=r end
 if down("up",Enum.KeyCode.Space) then d+=Vector3.yAxis end
 if down("down",Enum.KeyCode.LeftControl) then d-=Vector3.yAxis end
 remote:FireServer("move",d)
end)
refresh()
