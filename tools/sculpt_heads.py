"""Лепка голов для «Мафии» в Blender (bpy): черты лица собираются из мягко слитых объёмов,
сглаживаются и запекаются в карту смещений, которую читает игра."""
import bpy, bmesh, numpy as np, math, base64, json, sys
from mathutils import Vector
from mathutils.bvhtree import BVHTree

GW, GH = 256, 192            # сетка запекания
U0, U1, V0, V1 = 0.25, 0.75, 0.25, 1.0
DMIN, DMAX = -0.14, 0.30     # диапазон смещения

def sm(a, b, x):
    t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)

def base_shape(f):
    sx, sy, sz = (0.077, 0.11, 0.097) if f else (0.082, 0.116, 0.102)
    def P0(d):
        x, y, z = d[..., 0], d[..., 1], d[..., 2]
        lowF = sm(-0.35, -0.95, y); front = sm(0.1, 0.9, z)
        kx = (1 - lowF * ((0.12 if f else 0.07) + (0.36 if f else 0.32) * front)) * (1 - 0.08 * sm(0.45, 1, y))
        kz = (1 + 0.1 * sm(0.1, -0.8, z) * sm(-0.5, 0.4, y)) * (1 - 0.05 * front * sm(-0.7, 0.4, y))
        ky = 1 - 0.15 * sm(-0.6, -1, y) * sm(-0.3, 0.6, z)
        return np.stack([x * sx * kx, y * sy * ky, z * sz * kz], -1)
    return P0

def nrm(v): return v / np.linalg.norm(v, axis=-1, keepdims=True)
def dir_of(u, v):
    th = v * math.pi; ph = u * 2 * math.pi - math.pi / 2
    return np.stack([-np.cos(ph) * np.sin(th), np.cos(th), np.sin(ph) * np.sin(th)], -1)

def smin(a, b, k):
    h = np.clip(0.5 + 0.5 * (b - a) / k, 0, 1); return b + (a - b) * h - k * h * (1 - h)
def smax(a, b, k): return -smin(-a, -b, k)
def ell(p, c, r):
    q = (p - np.array(c)) / np.array(r); return (np.linalg.norm(q, axis=-1) - 1) * min(r)
def cap(p, a, b, ra, rb):
    a = np.array(a); b = np.array(b); ab = b - a
    t = np.clip(((p - a) @ ab) / (ab @ ab), 0, 1)
    return np.linalg.norm(p - (a + t[..., None] * ab), axis=-1) - (ra + (rb - ra) * t)

def make_sdf(f):
    P0 = base_shape(f)
    def at(x, y, out=0.0, dz=0.0):          # точка на базовой голове по «лицевым» координатам
        d = np.array([x, y, math.sqrt(max(0.02, 1 - x * x - y * y))]); d = d / np.linalg.norm(d)
        p = P0(d); n = p / np.linalg.norm(p)
        return (p + n * out + np.array([0, 0, dz]))
    K = 0.85 if f else 1.0
    def sdf(p):
        d = nrm(p)
        # базовая форма как радиальное поле
        # (обратное отображение: подбираем параметр по направлению)
        q = d.copy()
        for _ in range(3):
            pp = P0(nrm(q)); q = q * (nrm(p) / np.maximum(1e-9, np.abs(nrm(pp)))) if False else q
        r0 = RAD(d)
        s = np.linalg.norm(p, axis=-1) - r0
        add = []
        # нос: спинка, кончик, крылья
        root = at(0, 0.10, 0.0); tip = at(0, -0.235, 0.0165 if f else 0.0205)
        s = smin(s, cap(p, root, tip, 0.0048 * K, 0.0068 * K), 0.009)
        s = smin(s, ell(p, tip + np.array([0, 0.0005, -0.002]), (0.0084 * K, 0.0076 * K, 0.0082 * K)), 0.006)
        s = smin(s, ell(p, at(0, -0.33, 0.006), (0.0042, 0.005, 0.007)), 0.005)
        for sg in (-1, 1):
            al = at(sg * 0.115, -0.305, 0.0045 * K)
            s = smin(s, ell(p, al, (0.0066 * K, 0.0058 * K, 0.0085 * K)), 0.006)
            # ноздри
            no = at(sg * 0.066, -0.345, 0.0062 * K)
            s = smax(s, -ell(p, no, (0.0034, 0.0024, 0.005)), 0.003)
        # надбровья и лоб
        for sg in (-1, 1):
            s = smin(s, ell(p, at(sg * 0.36, 0.235, -0.004), (0.024, 0.008, 0.012)), 0.012 if f else 0.009) if not f else smin(s, ell(p, at(sg * 0.36, 0.235, -0.007), (0.022, 0.007, 0.010)), 0.012)
            # глазницы
            s = smax(s, -ell(p, at(sg * 0.36, 0.045, 0.0055), (0.0165, 0.0105, 0.011)), 0.008)
            # скулы
            s = smin(s, ell(p, at(sg * 0.60, -0.15, -0.0165), (0.022, 0.016, 0.018)), 0.02)
            # впадина щеки
            pass
            # носогубная складка (едва заметно)
            pass
            if not f:
                s = smin(s, ell(p, at(sg * 0.62, -0.74, -0.02), (0.016, 0.02, 0.02)), 0.02)   # углы челюсти
        # переносица
        s = smax(s, -ell(p, at(0, 0.13, 0.010), (0.010, 0.009, 0.008)), 0.008)
        # губы
        ly = -0.60; lw = 0.34 if f else 0.35
        up = at(0, ly + 0.026, -0.0036); lo = at(0, ly - 0.034, -0.0038)
        fu = 1.25 if f else 0.9
        s = smin(s, ell(p, up, (0.0255, 0.004 * fu, 0.0058)), 0.004)
        for sg in (-1, 1):
            s = smin(s, ell(p, at(sg * 0.065, ly + 0.038, -0.003), (0.0085, 0.004 * fu, 0.0052)), 0.004)
        s = smin(s, ell(p, lo, (0.0215, 0.0054 * fu, 0.006)), 0.004)
        # линия рта и уголки
        ml = at(0, ly, 0.0, 0.0)
        s = smax(s, -ell(p, at(0, ly - 0.002, 0.003), (0.028, 0.0011, 0.006)), 0.0016)
        for sg in (-1, 1):
            s = smax(s, -ell(p, at(sg * (lw + 0.03), ly + 0.004, 0.0035), (0.003, 0.003, 0.003)), 0.005)
        # желобок над губой и ямка под губой
        s = smax(s, -cap(p, at(0, -0.42, 0.0045), at(0, -0.54, 0.0045), 0.0024, 0.003), 0.004)
        s = smax(s, -ell(p, at(0, -0.735, 0.007), (0.014, 0.005, 0.006)), 0.007)
        # подбородок
        s = smin(s, ell(p, at(0, -0.86, -0.011), (0.017 * K, 0.014 * K, 0.016 * K) if f else (0.021, 0.016, 0.018)), 0.014)
        return s
    # радиус базовой формы по направлению (обратная таблица)
    T = 720
    uu, vv = np.meshgrid((np.arange(T * 2) + .5) / (T * 2), (np.arange(T) + .5) / T)
    pd = dir_of(uu, vv); pp = P0(pd); rr = np.linalg.norm(pp, axis=-1); dd = pp / rr[..., None]
    # таблица: направление точки -> радиус (через разбрасывание в равнопромежуточную сетку направлений)
    tab = np.zeros((T, T * 2)); cnt = np.zeros((T, T * 2))
    tv = np.clip((np.arccos(np.clip(dd[..., 1], -1, 1)) / math.pi * T).astype(int), 0, T - 1)
    tu = ((np.arctan2(dd[..., 2], -dd[..., 0]) + math.pi / 2) / (2 * math.pi) % 1 * T * 2).astype(int) % (T * 2)
    np.add.at(tab, (tv, tu), rr); np.add.at(cnt, (tv, tu), 1)
    for _ in range(6):   # заполнение пропусков
        m = cnt == 0
        if not m.any(): break
        s2 = np.zeros_like(tab); c2 = np.zeros_like(cnt)
        for dy, dx in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            s2 += np.roll(tab, (dy, dx), (0, 1)); c2 += np.roll(cnt, (dy, dx), (0, 1))
        tab[m] = s2[m]; cnt[m] = c2[m]
    tab = tab / np.maximum(cnt, 1)
    global RAD
    def RAD(d):
        v = np.arccos(np.clip(d[..., 1], -1, 1)) / math.pi * T - .5
        u = (np.arctan2(d[..., 2], -d[..., 0]) + math.pi / 2) / (2 * math.pi) % 1 * T * 2 - .5
        v0 = np.clip(np.floor(v).astype(int), 0, T - 2); u0 = np.floor(u).astype(int)
        fv = np.clip(v - v0, 0, 1); fu_ = u - u0
        a = tab[v0, u0 % (T * 2)]; b = tab[v0, (u0 + 1) % (T * 2)]; c = tab[v0 + 1, u0 % (T * 2)]; e = tab[v0 + 1, (u0 + 1) % (T * 2)]
        return (a * (1 - fu_) + b * fu_) * (1 - fv) + (c * (1 - fu_) + e * fu_) * fv
    return P0, sdf

def bake(f):
    P0, sdf = make_sdf(f)
    uu, vv = np.meshgrid(U0 + (U1 - U0) * np.arange(GW) / (GW - 1), V0 + (V1 - V0) * np.arange(GH) / (GH - 1))
    d = dir_of(uu, np.minimum(vv, 0.9995)); p0 = P0(d); r0 = np.linalg.norm(p0, axis=-1); rd = p0 / r0[..., None]
    # ищем самую внешнюю поверхность вдоль луча (нос нависает над губой)
    NS = 56; fr = np.linspace(1 + DMAX, 1 + DMIN, NS)
    lo = r0 * (1 + DMIN); hi = r0 * (1 + DMAX); found = np.zeros(r0.shape, bool)
    prev = r0 * fr[0]
    for k in range(1, NS):
        cur = r0 * fr[k]; ins = (sdf(rd * cur[..., None]) < 0) & ~found
        lo = np.where(ins, cur, lo); hi = np.where(ins, prev, hi); found |= ins; prev = cur
    for _ in range(22):
        mid = (lo + hi) / 2; inside = sdf(rd * mid[..., None]) < 0
        lo = np.where(inside, mid, lo); hi = np.where(inside, hi, mid)
    delta = (lo + hi) / 2 / r0 - 1
    return P0, d, p0, delta

def blender_smooth(P0, d, p0, delta, name):
    """Сетка лица в Blender: лёгкое сглаживание складок, затем обратное запекание лучами."""
    bpy.ops.wm.read_factory_settings(use_empty=True)
    pts = p0 * (1 + delta[..., None])
    verts = [(float(x), float(-z), float(y)) for x, y, z in pts.reshape(-1, 3)]
    faces = [(j * GW + i, j * GW + i + 1, (j + 1) * GW + i + 1, (j + 1) * GW + i) for j in range(GH - 1) for i in range(GW - 1)]
    me = bpy.data.meshes.new(name); me.from_pydata(verts, [], faces); me.update()
    ob = bpy.data.objects.new(name, me); bpy.context.collection.objects.link(ob)
    md = ob.modifiers.new('sm', 'LAPLACIANSMOOTH'); md.iterations = 2; md.lambda_factor = 0.35; md.lambda_border = 0.0; md.use_volume_preserve = True
    dg = bpy.context.evaluated_depsgraph_get(); ev = ob.evaluated_get(dg); m2 = ev.to_mesh()
    co = np.zeros(len(m2.vertices) * 3); m2.vertices.foreach_get('co', co); co = co.reshape(-1, 3)
    bm = bmesh.new(); bm.from_mesh(m2); bmesh.ops.triangulate(bm, faces=bm.faces)
    bvh = BVHTree.FromBMesh(bm)
    out = delta.copy().reshape(-1); r0 = np.linalg.norm(p0, axis=-1).reshape(-1); rd = (p0 / np.linalg.norm(p0, axis=-1, keepdims=True)).reshape(-1, 3)
    miss = 0
    for i in range(len(out)):
        dv = Vector((rd[i, 0], -rd[i, 2], rd[i, 1]))
        hit = bvh.ray_cast(dv * (r0[i] * 1.6), -dv)
        if hit[0] is None: miss += 1; continue
        out[i] = hit[0].length / r0[i] - 1
    bm.free(); ev.to_mesh_clear()
    bpy.ops.wm.save_as_mainfile(filepath=f'/home/claude/mafia_tools/{name}.blend')
    return out.reshape(GH, GW), miss

def blur(a, sg):
    r = int(sg * 3) + 1; k = np.exp(-np.arange(-r, r + 1) ** 2 / (2 * sg * sg)); k /= k.sum()
    p = np.pad(a, ((r, r), (0, 0)), mode='edge'); a = sum(k[i] * p[i:i + a.shape[0]] for i in range(2 * r + 1))
    p = np.pad(a, ((0, 0), (r, r)), mode='edge'); return sum(k[i] * p[:, i:i + a.shape[1]] for i in range(2 * r + 1))

def window():
    i = np.arange(GW) / (GW - 1); j = np.arange(GH) / (GH - 1)
    wu = sm(0, 0.16, i) * sm(1, 0.84, i); wv = sm(0, 0.2, j)
    return wv[:, None] * wu[None, :]

if __name__ == '__main__':
    res = {}
    for f in (0, 1):
        P0, d, p0, delta = bake(f)
        delta, miss = blender_smooth(P0, d, p0, delta, 'head_f' if f else 'head_m')
        delta = blur(delta, 1.5) * window()
        q = np.clip(np.round((delta - DMIN) / (DMAX - DMIN) * 255), 0, 255).astype(np.uint8)
        # маска губ: где губы выступают — для покраски
        res['f' if f else 'm'] = base64.b64encode(q.tobytes()).decode()
        print('f' if f else 'm', 'delta', float(delta.min()), float(delta.max()), 'miss', miss)
    json.dump({'w': GW, 'h': GH, 'u0': U0, 'u1': U1, 'v0': V0, 'v1': V1, 'dmin': DMIN, 'dmax': DMAX, 'maps': res}, open('/home/claude/mafia_tools/headmaps.json', 'w'))
