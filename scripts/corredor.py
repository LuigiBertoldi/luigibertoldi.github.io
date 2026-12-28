# Monta um modulo do corredor do data center e assa a luz (Cycles) em dois estados:
# "on" = luminarias brancas ligadas; "em" = so a luz vermelha de emergencia.
# Uso: pip install bpy; python scripts/corredor.py leds; python scripts/corredor.py bake 2048 80; python scripts/empacota.py 3 1
# O modulo se repete no eixo do corredor; vizinhos entram so para a luz ficar certa.
import bpy, bmesh, math, random, sys, os
from mathutils import Vector

OUT = os.path.abspath("blender-out")
os.makedirs(OUT, exist_ok=True)
MODE = sys.argv[1] if len(sys.argv) > 1 else "test"
RES = int(sys.argv[2]) if len(sys.argv) > 2 else 1024
SPP = int(sys.argv[3]) if len(sys.argv) > 3 else 64
random.seed(7)

L = 2.4      # comprimento do modulo (4 racks de 0.6)
HW = 1.05    # meia largura do corredor
RH = 2.2     # altura do rack
CH = 3.15    # altura do teto
bpy.ops.wm.read_factory_settings(use_empty=True)
sc = bpy.context.scene

def mat(name, rgb, rough=0.6, metal=0.0, emit=None, es=0):
    m = bpy.data.materials.new(name)
    m.use_nodes = True
    b = m.node_tree.nodes["Principled BSDF"]
    b.inputs["Base Color"].default_value = (*rgb, 1)
    b.inputs["Roughness"].default_value = rough
    b.inputs["Metallic"].default_value = metal
    if emit:
        b.inputs["Emission Color"].default_value = (*emit, 1)
        b.inputs["Emission Strength"].default_value = es
    return m

M = dict(
    floor=mat("floor", (.33, .34, .36), .25),
    wall=mat("wall", (.06, .064, .072), .5),
    frame=mat("frame", (.055, .058, .065), .42),
    unit=mat("unit", (.12, .125, .137), .4),
    unit2=mat("unit2", (.32, .33, .35), .38),
    ceil=mat("ceil", (.16, .165, .175), .9),
    tray=mat("tray", (.42, .43, .45), .4),
    cabA=mat("cabA", (.75, .22, .03), .5),
    cabB=mat("cabB", (.03, .16, .62), .5),
    pipe=mat("pipe", (.32, .33, .35), .35),
    lamp=mat("lamp", (.9, .9, .9), .4),
    red=mat("red", (.6, .02, .01), .4),
)

class Acc:
    """junta caixas por material numa malha so"""
    def __init__(s): s.b = {}
    def bm(s, k):
        if k not in s.b: s.b[k] = bmesh.new()
        return s.b[k]
    def box(s, k, x0, x1, y0, y1, z0, z1, bev=0.0):
        bm = s.bm(k)
        r = bmesh.ops.create_cube(bm, size=1)
        vs = r["verts"]
        for v in vs:
            v.co = Vector((x0 + (v.co.x + .5) * (x1 - x0), y0 + (v.co.y + .5) * (y1 - y0), z0 + (v.co.z + .5) * (z1 - z0)))
        if bev:
            es = list({e for v in vs for e in v.link_edges})
            bmesh.ops.bevel(bm, geom=es, offset=bev, segments=1, affect="EDGES", profile=.7)
    def tube(s, k, pts, r, n=8):
        bm = s.bm(k)
        rings = []
        for i, p in enumerate(pts):
            p = Vector(p)
            d = (Vector(pts[min(i + 1, len(pts) - 1)]) - Vector(pts[max(i - 1, 0)])).normalized()
            a = d.cross(Vector((0, 0, 1)) if abs(d.z) < .9 else Vector((1, 0, 0))).normalized()
            b = d.cross(a)
            rings.append([bm.verts.new(p + r * (math.cos(t) * a + math.sin(t) * b)) for t in [2 * math.pi * j / n for j in range(n)]])
        for A, B in zip(rings, rings[1:]):
            for j in range(n):
                bm.faces.new((A[j], A[(j + 1) % n], B[(j + 1) % n], B[j]))
    def make(s, pre):
        obs = []
        for k, bm in s.b.items():
            me = bpy.data.meshes.new(pre + k)
            bmesh.ops.recalc_face_normals(bm, faces=bm.faces)
            bm.to_mesh(me); bm.free()
            me.materials.append(M[k])
            o = bpy.data.objects.new(pre + k, me)
            sc.collection.objects.link(o)
            obs.append(o)
        return obs

A = Acc()
# piso elevado: 4 placas por lado, com fresta
for i in range(4):
    for j in (-2, -1, 0, 1):
        A.box("floor", j * .6 + .0015, j * .6 + .5985, i * .6 + .0015, i * .6 + .5985, -.03, 0, .0015)
A.box("wall", -2.2, 2.2, 0, L, -.12, -.06)
# teto alto e escuro
A.box("ceil", -2.2, 2.2, 0, L, CH, CH + .05)
for y in (0.0, 1.2):
    A.box("tray", -2.2, 2.2, y + .02, y + .06, CH - .09, CH - .05)
# luminaria: perfil continuo no meio
A.box("frame", -.075, .075, .12, L - .12, CH - .36, CH - .29, .006)
for y in (.5, 1.9):
    A.box("tray", -.004, .004, y, y + .008, CH - .29, CH)

LED = []
rl = random.Random(3)
def led(side, y, d, e, z, t):
    LED.append((side * (HW + d), y + e, z, t, rl.random()))

def rack(side, y, kind):
    """side +1 direita, -1 esquerda; frente voltada para o corredor"""
    X = lambda d: side * (HW + d)       # d = profundidade a partir da frente
    def bx(k, d0, d1, y0, y1, z0, z1, bev=0):
        a, b = X(d0), X(d1)
        A.box(k, min(a, b), max(a, b), y + y0, y + y1, z0, z1, bev)
    w = .6
    # corpo
    bx("frame", .06, 1.0, .003, w - .003, .05, .09)
    bx("frame", .06, 1.0, .003, w - .003, RH - .05, RH, .004)
    bx("frame", .06, 1.0, .003, .028, .05, RH)
    bx("frame", .06, 1.0, w - .028, w - .003, .05, RH)
    bx("wall", .34, .36, .02, w - .02, .05, RH)
    # moldura da frente
    bx("frame", 0, .05, .004, .036, .05, RH - .002, .004)
    bx("frame", 0, .05, w - .036, w - .004, .05, RH - .002, .004)
    bx("frame", 0, .05, .036, w - .036, RH - .06, RH - .002, .003)
    bx("frame", 0, .05, .036, w - .036, .05, .10, .003)
    # equipamentos
    z = .12
    top = RH - .08
    n = 0
    while z < top - .05:
        u = random.choice([1, 1, 1, 2, 2, 1]) if kind != 2 else random.choice([2, 2, 1])
        h = u * .0445
        if z + h > top: break
        gap = random.random()
        if gap < .1:
            bx("frame", .075, .08, .045, w - .045, z, z + h - .002)      # painel cego
        else:
            k = "unit2" if random.random() < .18 else "unit"
            d = .055 + random.random() * .008
            bx(k, d, d + .25, .045, w - .045, z + .001, z + h - .0025, .0012)
            # orelhas e alcas
            for e in (.05, w - .062):
                bx("tray", d - .012, d, e, e + .012, z + .008, z + h - .010)
            if u == 1:
                for q in range(3): led(side, y, d - .002, w - .115 + q * .013, z + h * .5, 0 if q else 1)
            if u == 2 and k == "unit":
                # gavetas de disco
                for c in range(8):
                    e = .075 + c * .0555
                    bx("frame", d - .005, d, e, e + .050, z + .008, z + h - .010, .0008)
                    led(side, y, d - .0065, e + .042, z + h - .018, 2)
            elif u == 1 and random.random() < .5:
                for c in range(12):
                    e = .075 + c * .037
                    bx("frame", d - .002, d + .002, e, e + .028, z + .012, z + .032)
                    if rl.random() < .7: led(side, y, d - .003, e + .007, z + .0365, 3)
                    if rl.random() < .6: led(side, y, d - .003, e + .021, z + .0365, 4)
        z += h
        n += 1

for s in (1, -1):
    for i in range(4):
        rack(s, i * .6, (i + (s > 0)) % 3)

# parede acima e atras dos racks (fecha o volume)
for s in (1, -1):
    a, b = s * (HW + 1.08), s * (HW + 1.12)
    A.box("wall", min(a, b), max(a, b), 0, L, 0, CH)

# calhas aramadas sobre os racks, com cabos
for s in (1, -1):
    cx = s * (HW + .28)
    z0 = RH + .16
    for d in (-.2, -.1, 0, .1, .2):
        A.box("tray", cx + d - .003, cx + d + .003, 0, L, z0, z0 + .006)
    for d in (-.2, .2):
        A.box("tray", cx + d - .003, cx + d + .003, 0, L, z0 + .07, z0 + .076)
    for i in range(12):
        y = .1 + i * .2
        A.box("tray", cx - .2, cx + .2, y, y + .006, z0 - .005, z0)
        for d in (-.2, .2):
            A.box("tray", cx + d - .003, cx + d + .003, y, y + .006, z0, z0 + .076)
    for k in range(9):
        ox = cx - .15 + k * .036
        amp = .006 + random.random() * .01
        ph = random.randint(1, 2)
        pts = [(ox + amp * math.sin(2 * math.pi * ph * t / 12 + k), L * t / 12, z0 + .02 + .012 * (k % 2)) for t in range(13)]
        A.tube("cabA" if s > 0 else "cabB", pts, .010, 6)
    # descidas para os racks
    for i in range(4):
        for q in range(3):
            y = i * .6 + .12 + q * .05
            A.tube("cabA" if s > 0 else "cabB",
                   [(cx - s * .05, y, z0 + .03), (cx - s * .10, y, z0 - .02), (cx - s * .12, y, RH + .06), (cx - s * .12, y, RH - .01)], .008, 6)
# tubulacao e eletrocalha perto do teto
for x, r in ((-.62, .055), (-.44, .035), (.55, .07)):
    A.tube("pipe", [(x, L * t / 2, CH - .19) for t in range(3)], r, 14)
    for y in (.3, 1.5):
        A.tube("tray", [(x, y, CH - .19), (x, y + .03, CH - .19)], r + .006, 14)

base = A.make("d_")
if MODE == "leds":
    import json
    json.dump([[round(v, 4) for v in l] for l in LED], open(OUT + "/leds.json", "w"))
    print("leds", len(LED)); os._exit(0)

# luzes (nao exportadas)
E = Acc()
E.box("lamp", -.055, .055, .14, L - .14, CH - .366, CH - .361)
lamp = E.make("l_")[0]
R = Acc()
for s in (1, -1):
    R.box("red", min(s * (HW - .015), s * (HW + .002)), max(s * (HW - .015), s * (HW + .002)), .02, L - .02, .012, .026)
R.box("red", -.05, .05, 1.14, 1.26, CH - .40, CH - .372)
redl = R.make("r_")[0]

# junta tudo num objeto para um unico mapa de luz
for o in bpy.context.selected_objects: o.select_set(False)
for o in base: o.select_set(True)
bpy.context.view_layer.objects.active = base[0]
bpy.ops.object.join()
dc = bpy.context.view_layer.objects.active
dc.name = "dc"
print("tris", sum(len(p.vertices) - 2 for p in dc.data.polygons), "faces", len(dc.data.polygons))

# apaga faces que ninguem ve: fundo do corpo, embaixo do piso, atras da parede
bm = bmesh.new(); bm.from_mesh(dc.data)
kill = []
for f in bm.faces:
    c = f.calc_center_median(); n = f.normal
    ax = abs(c.x)
    if c.z < -.02 and n.z < -.5: kill.append(f)
    elif c.z < -.07: kill.append(f) if n.z < .5 else None
    elif ax > HW + 1.1: kill.append(f)
    elif abs(n.y) > .99 and (c.y < .002 or c.y > L - .002) and ax > HW: kill.append(f)
    elif c.z > CH + .01: kill.append(f)
    elif ax > HW + .13 and c.z < RH - .06 and c.z > .1: kill.append(f)      # dentro do rack
    elif ax > HW + .13 and c.z <= .1: kill.append(f)
kill = list({f for f in kill if f})
bmesh.ops.delete(bm, geom=kill, context="FACES")
bm.to_mesh(dc.data); bm.free()
print("depois tris", sum(len(p.vertices) - 2 for p in dc.data.polygons))

# mapa de luz: segundo UV, piso e frente dos racks ganham mais espaco
me = dc.data
uv = me.uv_layers.new(name="lm")
me.uv_layers.active = uv
bpy.ops.object.mode_set(mode="EDIT")
bpy.ops.mesh.select_all(action="SELECT")
bpy.ops.uv.smart_project(angle_limit=math.radians(66), island_margin=0.0, area_weight=0.0, scale_to_bounds=False)
bpy.ops.uv.pack_islands(margin_method="FRACTION", margin=1.2 / RES, rotate=True)
bpy.ops.object.mode_set(mode="OBJECT")

# vizinhos
for k in (-2, -1, 1, 2):
    for o in (dc, lamp, redl):
        q = bpy.data.objects.new(o.name + str(k), o.data)
        q.location.y = k * L
        sc.collection.objects.link(q)

sc.render.engine = "CYCLES"
cy = sc.cycles
cy.device = "CPU"; cy.samples = SPP; cy.use_adaptive_sampling = True
cy.max_bounces = 8; cy.diffuse_bounces = 6; cy.caustics_reflective = False; cy.caustics_refractive = False
cy.use_denoising = True
w = bpy.data.worlds.new("w"); sc.world = w; w.use_nodes = True
w.node_tree.nodes["Background"].inputs[0].default_value = (0, 0, 0, 1)

def lights(state):
    a = M["lamp"].node_tree.nodes["Principled BSDF"]
    b = M["red"].node_tree.nodes["Principled BSDF"]
    a.inputs["Emission Color"].default_value = (.86, .93, 1, 1)
    b.inputs["Emission Color"].default_value = (1, .045, .015, 1)
    a.inputs["Emission Strength"].default_value = 26 if state == "on" else 0
    b.inputs["Emission Strength"].default_value = 9 if state == "em" else 0

if MODE == "test":
    cam = bpy.data.cameras.new("c"); cam.lens = 22
    co = bpy.data.objects.new("c", cam); sc.collection.objects.link(co); sc.camera = co
    co.location = (0.15, -L * 1.6, 1.5)
    co.rotation_euler = (math.radians(88), 0, 0)
    sc.render.resolution_x, sc.render.resolution_y = 960, 540
    sc.view_settings.view_transform = "AgX"
    for s in ("on", "em"):
        lights(s)
        sc.render.filepath = f"{OUT}/test_{s}.png"
        bpy.ops.render.render(write_still=True)
else:
    for s in ("on", "em"):
        lights(s)
        img = bpy.data.images.new("lm_" + s, RES, RES, float_buffer=True, alpha=False)
        img.colorspace_settings.name = "Non-Color"
        for m in M.values():
            nt = m.node_tree
            t = nt.nodes.get("bk") or nt.nodes.new("ShaderNodeTexImage")
            t.name = "bk"; t.image = img; nt.nodes.active = t
            u = nt.nodes.get("bu") or nt.nodes.new("ShaderNodeUVMap")
            u.name = "bu"; u.uv_map = "lm"
            nt.links.new(u.outputs[0], t.inputs[0])
        for o in bpy.context.selected_objects: o.select_set(False)
        dc.select_set(True); bpy.context.view_layer.objects.active = dc
        sc.render.bake.use_pass_direct = True; sc.render.bake.use_pass_indirect = True; sc.render.bake.use_pass_color = False
        sc.render.bake.margin = 3
        bpy.ops.object.bake(type="DIFFUSE")
        img.filepath_raw = f"{OUT}/lm_{s}.exr"; img.file_format = "OPEN_EXR"; img.save()
        import numpy as np
        px = np.empty(RES * RES * 4, np.float32); img.pixels.foreach_get(px)
        np.save(f"{OUT}/{s}.npy", px.reshape(RES, RES, 4)[::-1, :, :3].copy())
        print("assado", s)
    for m in M.values():
        nt = m.node_tree
        for n in ("bk", "bu"):
            if nt.nodes.get(n): nt.nodes.remove(nt.nodes[n])
    for o in bpy.context.selected_objects: o.select_set(False)
    dc.select_set(True); bpy.context.view_layer.objects.active = dc
    bpy.ops.export_scene.gltf(filepath=f"{OUT}/dc.glb", use_selection=True, export_apply=True, export_yup=True, export_texcoords=True, export_normals=True)
print("FIM")
