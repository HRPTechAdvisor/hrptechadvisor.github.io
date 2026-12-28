"""Run with Blender: blender -b -P tools/build_ranger.py -- assets/ranger.glb"""
import bpy, sys, math
from pathlib import Path
bpy.ops.object.select_all(action='SELECT')
bpy.ops.object.delete(use_global=False)
def material(name, color):
    m=bpy.data.materials.new(name); m.diffuse_color=(*color,1); return m
cloth=material('Ocean technical fabric',(.025,.32,.38))
skin=material('Warm skin',(.65,.36,.21))
armor=material('Graphite armor',(.055,.075,.11))
gold=material('Amber trim',(.9,.45,.08))
def ellipsoid(name, center, scale, mat):
    bpy.ops.mesh.primitive_uv_sphere_add(segments=32,ring_count=16,location=center)
    o=bpy.context.object; o.name=name; o.scale=scale; o.data.materials.append(mat)
    for p in o.data.polygons: p.use_smooth=True
    return o
ellipsoid('Chest',(0,0,1.28),(.30,.18,.33),cloth)
ellipsoid('Pelvis',(0,0,.84),(.23,.16,.19),armor)
ellipsoid('Head',(0,0,1.73),(.17,.15,.22),skin)
ellipsoid('Hair',(0,.02,1.84),(.18,.16,.13),armor)
for side in (-1,1):
    ellipsoid('Upper arm',(side*.32,0,1.26),(.105,.105,.23),cloth)
    ellipsoid('Forearm',(side*.34,0,.94),(.08,.08,.18),skin)
    ellipsoid('Glove',(side*.34,0,.75),(.085,.075,.10),armor)
    ellipsoid('Thigh',(side*.13,0,.63),(.12,.13,.25),armor)
    ellipsoid('Shin',(side*.13,0,.27),(.09,.10,.20),cloth)
    ellipsoid('Boot',(side*.13,-.055,.09),(.11,.17,.09),armor)
    ellipsoid('Shoulder',(side*.29,0,1.44),(.14,.14,.12),armor)
ellipsoid('Chest emblem',(0,-.18,1.31),(.06,.025,.07),gold)
out=Path(sys.argv[sys.argv.index('--')+1]).resolve();out.parent.mkdir(parents=True,exist_ok=True)
bpy.ops.export_scene.gltf(filepath=str(out),export_format='GLB')
