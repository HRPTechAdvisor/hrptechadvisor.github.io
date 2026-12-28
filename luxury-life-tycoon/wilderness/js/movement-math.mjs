export function cameraDistance(hit,maximum=4){return Number.isFinite(hit)?Math.max(.25,Math.min(maximum,hit-.3)):maximum;}
export function movementPhase(previous,speed,dt){return (previous+Math.max(0,Math.min(1,speed))*Math.max(0,Math.min(.1,dt))*12)%(2*Math.PI);}
