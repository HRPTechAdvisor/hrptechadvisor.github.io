local M={}
function M.pose(speed, airborne, phase)
 speed=math.max(0,math.min(1,speed))
 return {knee=airborne and 0.85 or math.max(0,math.sin(phase))*speed, elbow=-0.35-speed*0.45}
end
return M
