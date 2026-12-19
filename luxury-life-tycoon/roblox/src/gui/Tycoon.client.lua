local Players=game:GetService("Players")
local player=Players.LocalPlayer
local gui=Instance.new("ScreenGui")
gui.Name="LuxuryLife";gui.ResetOnSpawn=false;gui.ScreenInsets=Enum.ScreenInsets.CoreUISafeInsets;gui.ClipToDeviceSafeArea=true;gui.Parent=player:WaitForChild("PlayerGui")
local function label(parent,name,size,pos)
 local t=Instance.new("TextLabel");t.Name=name;t.Size=size;t.Position=pos;t.BackgroundTransparency=1;t.TextColor3=Color3.fromRGB(245,245,245);t.Font=Enum.Font.GothamMedium;t.TextSize=16;t.Parent=parent;return t
end
local function button(parent,name,size,pos)
 local b=Instance.new("TextButton");b.Size=size;b.Position=pos;b.Text=name;b.Font=Enum.Font.GothamBold;b.TextSize=16;b.BackgroundColor3=Color3.fromRGB(230,190,100);b.TextColor3=Color3.fromRGB(24,34,49);b.Parent=parent
 local c=Instance.new("UICorner");c.CornerRadius=UDim.new(0,8);c.Parent=b;return b
end
local hud=Instance.new("Frame");hud.Size=UDim2.new(1,-146,0,78);hud.Position=UDim2.fromOffset(12,8);hud.BackgroundColor3=Color3.fromRGB(24,34,49);hud.Parent=gui
local cash=label(hud,"Cash",UDim2.new(1,-12,0,30),UDim2.fromOffset(6,4))
local income=label(hud,"Income",UDim2.new(1,-12,0,24),UDim2.fromOffset(6,34))
cash.TextScaled=true;income.TextScaled=true;
for _,entry in ipairs({{cash,26},{income,18}}) do
 local constraint=Instance.new("UITextSizeConstraint")
 constraint.MinTextSize=12;constraint.MaxTextSize=entry[2];constraint.Parent=entry[1]
end
cash.Text="Loading account...";income.Text="Explore the city"
local toggle=button(gui,"Portfolio",UDim2.fromOffset(110,44),UDim2.new(1,-122,0,8))
local panel=Instance.new("Frame");panel.AnchorPoint=Vector2.new(1,0);panel.Position=UDim2.new(1,-12,0,60);panel.Size=UDim2.new(1,-24,.65,0);panel.BackgroundColor3=Color3.fromRGB(24,34,49);panel.Visible=false;panel.Parent=gui
local limit=Instance.new("UISizeConstraint");limit.MaxSize=Vector2.new(380,500);limit.Parent=panel
local title=label(panel,"Title",UDim2.new(1,0,0,44),UDim2.new());title.Text="Your portfolio"
local list=Instance.new("ScrollingFrame");list.Position=UDim2.fromOffset(8,48);list.Size=UDim2.new(1,-16,1,-56);list.AutomaticCanvasSize=Enum.AutomaticSize.Y;list.CanvasSize=UDim2.new();list.BackgroundTransparency=1;list.ScrollBarThickness=5;list.Parent=panel
list.ScrollingDirection=Enum.ScrollingDirection.Y;list.VerticalScrollBarInset=Enum.ScrollBarInset.Always
local layout=Instance.new("UIListLayout");layout.Padding=UDim.new(0,6);layout.SortOrder=Enum.SortOrder.LayoutOrder;layout.Parent=list
-- CourierNavigation owns the waypoint; this panel only displays career feedback.
local delivery=label(gui,"Delivery",UDim2.new(0.9,0,0,48),UDim2.new(.05,0,0,140))
delivery.BackgroundTransparency=.15;delivery.BackgroundColor3=Color3.fromRGB(24,34,49)
delivery.TextWrapped=true;delivery.Visible=false
local deliveryLimit=Instance.new("UISizeConstraint");deliveryLimit.MaxSize=Vector2.new(360,48);deliveryLimit.Parent=delivery
delivery.AnchorPoint=Vector2.new(.5,0);delivery.Position=UDim2.new(.5,0,0,140)
local generation=0
local deliveryExpiresAt=nil
local function refreshDeliveryVisibility()
 local status=player:GetAttribute("DeliveryStatus")
 delivery.Visible=not panel.Visible and type(status)=="string" and status~="" and (deliveryExpiresAt==nil or os.clock()<deliveryExpiresAt)
end
local function updateDelivery()
 generation+=1
 local token=generation
 local status=player:GetAttribute("DeliveryStatus")
 local count=player:GetAttribute("LifetimeDeliveries")
 if type(count)~="number" or count~=count or count<0 or count>9e15 or count%1~=0 then count=0 end
 deliveryExpiresAt=not player:GetAttribute("DeliveryTarget") and (os.clock()+8) or nil
 delivery.Text=type(status)=="string" and status~="" and string.format("%s\nCareer: %d deliveries | Next bonus: %d",status,count,5-count%5) or ""
 refreshDeliveryVisibility()
 if deliveryExpiresAt then
 task.delay(8,function() if generation==token and gui.Parent then refreshDeliveryVisibility() end end)
 end
end
local deliveryConnections={}
for _,attribute in ipairs({"DeliveryStatus","DeliveryTarget","LifetimeDeliveries"}) do
 table.insert(deliveryConnections,player:GetAttributeChangedSignal(attribute):Connect(updateDelivery))
end
gui.Destroying:Connect(function()
 generation+=1
 for _,connection in ipairs(deliveryConnections) do connection:Disconnect() end
end)
updateDelivery()

local rows={}
local filterOwned=false
local filterAffordable=false
local lastAffordable={}
local filter=button(panel,"All assets",UDim2.fromOffset(110,44),UDim2.new(1,-118,0,0))
filter.TextScaled=true
local filterConstraint=Instance.new("UITextSizeConstraint");filterConstraint.MinTextSize=12;filterConstraint.MaxTextSize=16;filterConstraint.Parent=filter
title.Size=UDim2.new(1,-126,0,44)
title.TextScaled=true;title.TextTruncate=Enum.TextTruncate.AtEnd
local titleConstraint=Instance.new("UITextSizeConstraint");titleConstraint.MinTextSize=12;titleConstraint.MaxTextSize=16;titleConstraint.Parent=title
local multipliers={1,1.5,2,3,5}
local function money(value)
 -- Fixed-point formatting avoids scientific notation for large balances.
 local digits=string.format("%.0f",math.floor(value))
 local formatted=digits:reverse():gsub("(%d%d%d)","%1,"):reverse():gsub("^,","")
 return "$"..formatted
end
local lastOwned={}
local lastLevels={}
local initialized=false
local portfolioSummary=label(panel,"Summary",UDim2.new(1,-16,0,24),UDim2.fromOffset(8,44))
portfolioSummary.TextScaled=true;portfolioSummary.TextTruncate=Enum.TextTruncate.AtEnd
local summaryConstraint=Instance.new("UITextSizeConstraint");summaryConstraint.MinTextSize=10;summaryConstraint.MaxTextSize=13;summaryConstraint.Parent=portfolioSummary
portfolioSummary.Text="Connecting to city..."
list.Position=UDim2.fromOffset(8,72);list.Size=UDim2.new(1,-16,1,-80)
local empty=label(list,"EmptyPortfolio",UDim2.new(1,-8,0,64),UDim2.new())
empty.LayoutOrder=0;empty.TextWrapped=true;empty.Text="Loading businesses..."
local function refreshEmpty()
 local visibleCount,ownedCount,totalCount=0,0,0
 for i,row in pairs(rows) do
  totalCount+=1
  if row.Visible then visibleCount+=1 end
  if lastOwned[i] then ownedCount+=1 end
 end
 portfolioSummary.Text=initialized and string.format("Owned %d/%d | Showing %d",ownedCount,totalCount,visibleCount) or "Connecting to city..."
 empty.Visible=visibleCount==0
 empty.Text=not initialized and "Loading businesses..." or (filterOwned and "No owned businesses yet. Complete courier jobs to earn startup cash." or (filterAffordable and "No affordable unowned businesses. Earn more cash to unlock your next asset." or "No businesses available."))
end
filter.Activated:Connect(function()
 if not filterOwned and not filterAffordable then
  filterOwned=true
 elseif filterOwned then
  filterOwned=false;filterAffordable=true
 else
  filterAffordable=false
 end
 filter.Text=filterOwned and "Owned only" or (filterAffordable and "Affordable" or "All assets")
 list.CanvasPosition=Vector2.zero
 for i,row in pairs(rows) do row.Visible=(not filterOwned and not filterAffordable) or (filterOwned and lastOwned[i]==true) or (filterAffordable and lastAffordable[i]==true) end
 refreshEmpty()
end)
local notice=label(gui,"PortfolioNotice",UDim2.new(1,-24,0,48),UDim2.new(.5,0,0,90))
notice.AnchorPoint=Vector2.new(.5,0)
notice.BackgroundColor3=Color3.fromRGB(24,34,49);notice.BackgroundTransparency=.1
notice.TextWrapped=true;notice.TextScaled=true;notice.Visible=false
local noticeTextLimit=Instance.new("UITextSizeConstraint");noticeTextLimit.MinTextSize=12;noticeTextLimit.MaxTextSize=16;noticeTextLimit.Parent=notice
notice.TextTruncate=Enum.TextTruncate.AtEnd
local noticeLimit=Instance.new("UISizeConstraint");noticeLimit.MaxSize=Vector2.new(380,48);noticeLimit.Parent=notice
local noticeToken=0
local noticeExpiresAt=0
local function refreshNoticeVisibility()
 local active=os.clock()<noticeExpiresAt
 notice.Visible=not panel.Visible and active
 title.Text=panel.Visible and active and notice.Text or "Your portfolio"
end
local function showNotice(message)
 noticeToken+=1
 local token=noticeToken
 notice.Text=message;noticeExpiresAt=os.clock()+5;refreshNoticeVisibility()
 task.delay(5,function() if gui.Parent and token==noticeToken then refreshNoticeVisibility() end end)
end
-- Keep the portfolio accessible on short landscape screens and avoid covering courier feedback.
local function resizePortfolio()
 local height=gui.AbsoluteSize.Y
 if height<=0 then return end
 -- Use the actual inset-adjusted GUI bounds, not the full camera viewport.
 -- On very short displays, reclaim the HUD area while the portfolio is open.
 local compact=height<300 and panel.Visible
 hud.Visible=not compact
 local top=compact and 60 or 94
 -- Narrow displays need more room for the dashboard than a fixed side-by-side layout allows.
 local narrow=gui.AbsoluteSize.X<320
 hud.Size=narrow and UDim2.new(1,-24,0,78) or UDim2.new(1,-146,0,78)
 hud.Position=UDim2.fromOffset(12,narrow and 60 or 8)
 if narrow then
  top=compact and 60 or 146
  notice.Position=UDim2.new(.5,0,0,142)
  delivery.Position=UDim2.new(.5,0,0,194)
 else
  notice.Position=UDim2.new(.5,0,0,90)
  delivery.Position=UDim2.new(.5,0,0,140)
 end
 panel.Position=UDim2.new(1,-12,0,top)
 panel.Size=UDim2.new(1,-24,0,math.max(0,math.min(500,height-top-12)))
end
local sizeConnection=gui:GetPropertyChangedSignal("AbsoluteSize"):Connect(resizePortfolio)
gui.Destroying:Connect(function() sizeConnection:Disconnect() end)
resizePortfolio()
toggle.Activated:Connect(function()
 panel.Visible=not panel.Visible
 toggle.Text=panel.Visible and "Close" or "Portfolio"
 resizePortfolio()
 refreshDeliveryVisibility()
 refreshNoticeVisibility()
end)
local requestPending=false
local requestGeneration=0
local MAX_CATALOG_ITEMS=128
local function renderSnapshot(s)
 if type(s)~="table" or type(s.cash)~="number" or s.cash~=s.cash or math.abs(s.cash)==math.huge or type(s.catalog)~="table" or type(s.owned)~="table" then
  income.Text=initialized and "Connection interrupted - retrying" or "Connecting..."
  return
 end
 -- Validate the entire snapshot before updating any portfolio state.
 if #s.catalog>MAX_CATALOG_ITEMS or s.cash<0 or s.cash>9e15 then
  income.Text="Portfolio unavailable - retrying"
  return
 end
 local catalogCount=0
 for key in pairs(s.catalog) do
  if type(key)~="number" or key%1~=0 or key<1 or key>#s.catalog then
   income.Text="Portfolio unavailable - retrying"
   return
  end
  catalogCount+=1
  if catalogCount>MAX_CATALOG_ITEMS then
   income.Text="Portfolio unavailable - retrying"
   return
  end
 end
 if catalogCount~=#s.catalog then
  income.Text="Portfolio unavailable - retrying"
  return
 end
 for _,item in ipairs(s.catalog) do
  if type(item)~="table" or type(item[1])~="string" or #item[1]==0 or #item[1]>100 or type(item[2])~="number" or type(item[3])~="number" or item[2]~=item[2] or item[3]~=item[3] or math.abs(item[2])==math.huge or math.abs(item[3])==math.huge or item[2]<0 or item[3]<0 or item[2]>1e15 or item[3]>1e15 then
   income.Text="Portfolio unavailable - retrying"
   return
  end
 end
 -- Remove obsolete rows only after the incoming snapshot has passed validation.
 for i,row in pairs(rows) do
  if i>#s.catalog then
   row:Destroy();rows[i]=nil;lastOwned[i]=nil;lastLevels[i]=nil;lastAffordable[i]=nil
  end
 end
 local total=0
 local hasBusiness=false
 for i in ipairs(s.catalog) do
  if s.owned[tostring(i)]==true then hasBusiness=true;break end
 end
 local changes={}
 cash.Text="Cash: "..money(s.cash)
 for i,item in ipairs(s.catalog) do
 local owned=s.owned[tostring(i)]==true
 local level=1
 if owned and i<=4 and type(s.upgrades)=="table" then
  local savedLevel=s.upgrades[tostring(i)]
  if type(savedLevel)=="number" and savedLevel==savedLevel and savedLevel>=1 and savedLevel<=#multipliers and savedLevel%1==0 then
   level=savedLevel
  end
 end
 if initialized and owned then
  if not lastOwned[i] then
   table.insert(changes,item[1].." purchased")
  elseif level>(lastLevels[i] or 1) then
   table.insert(changes,item[1].." upgraded to level "..level)
  end
 end
 lastOwned[i]=owned;lastLevels[i]=level
 local rate=item[3]*multipliers[level]
 if owned then total+=rate end
 if not rows[i] then
 local row=label(list,"Asset"..i,UDim2.new(1,-8,0,0),UDim2.new());row.AutomaticSize=Enum.AutomaticSize.Y;row.TextWrapped=true;row.BackgroundTransparency=.15;row.BackgroundColor3=Color3.fromRGB(45,57,73);row.LayoutOrder=i;rows[i]=row
 local padding=Instance.new("UIPadding");padding.PaddingTop=UDim.new(0,12);padding.PaddingBottom=UDim.new(0,12);padding.PaddingLeft=UDim.new(0,8);padding.PaddingRight=UDim.new(0,8);padding.Parent=row
 end
 local detail
 if owned then
  detail="Income "..money(rate).."/s"
 else
  local shortfall=math.max(0,item[2]-s.cash)
  if shortfall==0 then
   detail="Affordable | Visit location to purchase"
  elseif hasBusiness then
   detail="Save "..money(shortfall).." more"
  else
   detail="Save "..money(shortfall).." more | Complete courier jobs"
  end
 end
 if owned and i<=4 then
  detail=detail.." | Level "..level.."/5"
  detail=detail.."\n"..(level==5 and "Maximum level" or ("Next upgrade: "..money(item[2]*level*5).." at upgrade pad"))
 end
 lastAffordable[i]=not owned and s.cash>=item[2]
 rows[i].Visible=(not filterOwned and not filterAffordable) or (filterOwned and owned) or (filterAffordable and lastAffordable[i])
 rows[i].Text=item[1].." | "..(owned and "Owned" or money(item[2])).."\n"..detail
 end
 initialized=true
 refreshEmpty()
 if #changes==1 then
  showNotice(changes[1])
 elseif #changes>1 then
  showNotice(string.format("%d business updates | Check portfolio",#changes))
 end
 income.Text="Passive income: "..money(total).."/s"
end
local storage=game:GetService("ReplicatedStorage")
local remote=nil
local responseConnection=nil
local function disconnectRemote()
 if responseConnection then responseConnection:Disconnect();responseConnection=nil end
 remote=nil
 requestPending=false
 requestGeneration+=1
end
gui.Destroying:Connect(disconnectRemote)
while gui.Parent do
 local candidate=storage:FindFirstChild("TycoonStatus")
 if candidate and not candidate:IsA("RemoteEvent") then candidate=nil end
 if candidate~=remote then
  disconnectRemote()
  remote=candidate
  if remote then
   local boundRemote=remote
   responseConnection=remote.OnClientEvent:Connect(function(token,s)
    if not gui.Parent or remote~=boundRemote or not requestPending or token~=requestGeneration then return end
    requestPending=false
    local ok=pcall(renderSnapshot,s)
    if not ok then income.Text="Portfolio unavailable - retrying" end
   end)
  end
 end
 if not remote then
  income.Text="Portfolio service unavailable - retrying"
 elseif not requestPending then
  requestGeneration+=1
  local token=requestGeneration
  requestPending=true
  local ok=pcall(function() remote:FireServer(token) end)
  if not ok then
   disconnectRemote()
   income.Text="Connection interrupted - retrying"
  else
   task.delay(8,function()
    if gui.Parent and requestPending and token==requestGeneration then
     requestPending=false
     income.Text="Server response timed out - retrying"
    end
   end)
  end
 end
 task.wait(1.5)
end
disconnectRemote()
