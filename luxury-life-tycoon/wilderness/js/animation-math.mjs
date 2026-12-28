export function blendPose(current,target,dt,response=14){
 if(!Number.isFinite(current)||!Number.isFinite(target))return 0;
 if(!Number.isFinite(dt)||!Number.isFinite(response)||dt<=0||response<=0)return current;
 return current+(target-current)*(-Math.expm1(-Math.min(dt,.25)*response));
}
