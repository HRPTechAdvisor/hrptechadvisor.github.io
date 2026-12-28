struct Pose { current: f32, target: f32, dt: f32, response: f32 }
@group(0) @binding(0) var<storage, read> poses: array<Pose>;
@group(0) @binding(1) var<storage, read_write> result: array<f32>;
@compute @workgroup_size(64)
fn main(@builtin(global_invocation_id) id: vec3<u32>) {
 let i=id.x;
 if(i>=arrayLength(&poses)||i>=arrayLength(&result)){return;}
 let p=poses[i];
 let alpha=1.0-exp(-clamp(p.dt,0.0,0.25)*max(p.response,0.0));
 result[i]=mix(p.current,p.target,alpha);
}
