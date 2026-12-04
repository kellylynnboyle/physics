"""Draws the Visual Memory Aid diagrams (PNG, 200 dpi) used in the Cornell notes and the course hub.
Usage: python3 tools/diagrams.py <output_dir>
Only standard classroom diagram types: motion graphs, motion maps, free-body diagrams,
vector sketches, before/after collision sketches, force-time graphs, energy bar charts.
"""
import sys, os, math
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Circle, Polygon

OUT = sys.argv[1] if len(sys.argv) > 1 else "site/img"
os.makedirs(OUT, exist_ok=True)
NAVY, RED, GREEN, ORANGE, GRAY, PURPLE = "#1F3864", "#C0392B", "#2E7D32", "#D9730D", "#666666", "#5B2C83"
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 9, "axes.spines.top": False,
                     "axes.spines.right": False, "axes.edgecolor": "#333333"})


def fig(w=3.6, h=2.7):
    f, ax = plt.subplots(figsize=(w, h))
    return f, ax


def save(f, name):
    f.tight_layout(pad=0.6)
    f.savefig(os.path.join(OUT, name), dpi=200, facecolor="white")
    plt.close(f)


def arrow(ax, x0, y0, x1, y1, color=NAVY, lw=2.2, label=None, lpos=None, ha="center", va="center", fs=9):
    ax.annotate("", xy=(x1, y1), xytext=(x0, y0),
                arrowprops=dict(arrowstyle="-|>", color=color, lw=lw, mutation_scale=13, shrinkA=0, shrinkB=0))
    if label:
        lx, ly = lpos if lpos else (x1, y1)
        ax.text(lx, ly, label, color=color, ha=ha, va=va, fontsize=fs, fontweight="bold")


def blank(ax, xlim, ylim):
    ax.set_xlim(*xlim); ax.set_ylim(*ylim); ax.set_aspect("equal"); ax.axis("off")


def graph_axes(ax, xl, yl):
    ax.set_xlabel(xl); ax.set_ylabel(yl); ax.set_xticks([]); ax.set_yticks([])


# ---------------- Kinematics ----------------
f, ax = fig()
t = [0, 4]
ax.plot(t, [0, 8], color=RED, lw=2.2); ax.text(4.1, 8, "fast (steep)", color=RED, va="center", fontsize=8)
ax.plot(t, [0, 3], color=NAVY, lw=2.2); ax.text(4.1, 3, "slow", color=NAVY, va="center", fontsize=8)
ax.plot(t, [5, 5], color=GREEN, lw=2.2); ax.text(4.1, 5, "at rest (flat)", color=GREEN, va="center", fontsize=8)
tt = [i / 20 for i in range(81)]
ax.plot(tt, [0.4 * x * x for x in tt], color=ORANGE, lw=2.2, ls="--"); ax.text(4.1, 6.4, "speeding up\n(curve)", color=ORANGE, va="center", fontsize=8)
ax.set_xlim(0, 6.4); ax.set_ylim(0, 9); graph_axes(ax, "time (s)", "position (m)")
ax.set_title("Position-time graph", fontsize=10, color=NAVY, fontweight="bold")
save(f, "kin-1.png")

f, ax = fig()
ax.plot([0, 4], [0, 12], color=NAVY, lw=2.4)
ax.fill_between([0, 4], [0, 12], color="#D9E2F3")
ax.text(2.75, 2.6, "area = Δx\n½(4 s)(12 m/s)\n= 24 m", ha="center", fontsize=8, color=NAVY)
ax.text(1.5, 8.2, "slope = a\n12 ÷ 4 = 3 m/s²", ha="center", fontsize=8, color=RED)
ax.set_xlim(0, 4.4); ax.set_ylim(0, 13.5); ax.set_xticks([0, 2, 4]); ax.set_yticks([0, 6, 12])
ax.set_xlabel("time (s)"); ax.set_ylabel("velocity (m/s)")
ax.set_title("Velocity-time graph", fontsize=10, color=NAVY, fontweight="bold")
save(f, "kin-2.png")

f, ax = fig()
blank(ax, (-0.5, 10.5), (0, 6))
ax.text(0, 5.3, "Constant velocity (a = 0)", fontsize=9, color=NAVY, fontweight="bold")
for i in range(6):
    x = 0.5 + i * 1.8
    ax.add_patch(Circle((x, 4.2), 0.16, color=NAVY))
    if i < 5: arrow(ax, x + 0.2, 4.2, x + 1.5, 4.2, lw=1.5)
ax.text(0, 2.6, "Speeding up (a in direction of v)", fontsize=9, color=RED, fontweight="bold")
xs = [0.5, 1.5, 2.9, 4.7, 6.9, 9.5]
for i, x in enumerate(xs):
    ax.add_patch(Circle((x, 1.5), 0.16, color=RED))
    if i < 5: arrow(ax, x + 0.2, 1.5, xs[i + 1] - 0.25, 1.5, color=RED, lw=1.5)
ax.text(5, 0.4, "one dot per equal time interval", ha="center", fontsize=8, color=GRAY)
ax.set_title("Motion maps", fontsize=10, color=NAVY, fontweight="bold")
save(f, "kin-3.png")

f, ax = fig()
blank(ax, (0, 10), (-47, 7))
ax.set_aspect("auto")
for tsec in range(4):
    y = -4.9 * tsec * tsec
    ax.add_patch(Circle((2.2, y), 0.01, color=NAVY)); ax.plot([2.2], [y], "o", color=NAVY, ms=8)
    ax.text(3.0, y, f"t = {tsec} s", va="center", fontsize=8)
    ax.text(5.2, y, f"v = {9.8 * tsec:.1f} m/s", va="center", fontsize=8, color=RED)
    ax.text(8.0, y, f"{4.9 * tsec * tsec:.1f} m", va="center", fontsize=8, color=GREEN)
ax.text(8.0, 5.0, "fallen", fontsize=8, color=GREEN, fontweight="bold", va="center")
ax.text(5.2, 5.0, "speed", fontsize=8, color=RED, fontweight="bold", va="center")
ax.set_title("Free fall from rest (g = 9.8 m/s²)", fontsize=10, color=NAVY, fontweight="bold")
save(f, "kin-4.png")

# ---------------- Projectile ----------------
f, ax = fig()
blank(ax, (-0.8, 12.2), (-1.2, 6.2))
vx, vy = 7.5, 4.33
arrow(ax, 0, 0, vx, vy, color=NAVY, label="v = 20 m/s", lpos=(3.0, 3.1), fs=9)
arrow(ax, 0, 0, vx, 0, color=GREEN, label="vx = v cos θ = 17.3 m/s", lpos=(3.9, -0.6), fs=8)
arrow(ax, vx, 0, vx, vy, color=RED, label="vy = v sin θ\n= 10.0 m/s", lpos=(7.8, 2.2), fs=8, ha="left")
ax.text(1.75, 0.38, "θ = 30°", fontsize=8)
ax.add_patch(Rectangle((vx - 0.35, 0), 0.35, 0.35, fill=False, ec=GRAY, lw=0.8))
ax.set_title("Velocity components", fontsize=10, color=NAVY, fontweight="bold")
save(f, "proj-1.png")

f, ax = fig()
blank(ax, (-0.6, 13.2), (-1.6, 6.4))
ux, uy, g = 2.5, 4.0, 1.6
T = 2 * uy / g
pts = [(ux * (T * i / 60), uy * (T * i / 60) - 0.5 * g * (T * i / 60) ** 2) for i in range(61)]
ax.plot([p[0] for p in pts], [p[1] for p in pts], color=GRAY, lw=1.2, ls="--")
ax.plot([-0.4, 13], [0, 0], color="#333333", lw=1)
for frac in [0.08, 0.3, 0.5, 0.7, 0.92]:
    tt_ = T * frac; x = ux * tt_; y = uy * tt_ - 0.5 * g * tt_ ** 2; v_y = uy - g * tt_
    ax.plot([x], [y], "o", color=NAVY, ms=5)
    arrow(ax, x, y, x + 1.1, y, color=GREEN, lw=1.6)
    if abs(v_y) > 0.2: arrow(ax, x, y, x, y + v_y * 0.42, color=RED, lw=1.6)
ax.text(6.25, 5.75, "top: vy = 0, vx unchanged", ha="center", fontsize=8, color=NAVY)
ax.text(1.0, -0.9, "vx (same length everywhere)", color=GREEN, fontsize=8, fontweight="bold")
ax.text(9.2, -0.9, "vy (changes)", color=RED, fontsize=8, fontweight="bold")
ax.set_title("Velocity along the path", fontsize=10, color=NAVY, fontweight="bold")
save(f, "proj-2.png")

f, ax = fig()
blank(ax, (-1.2, 9.5), (-1.0, 6.4))
ax.add_patch(Rectangle((-1.2, 0), 1.4, 5.0, color="#D0D0D0"))
ax.plot([-1.2, 9.5], [0, 0], color="#333333", lw=1)
for i in range(5):
    tt_ = i * 0.5; y = 5.0 - 0.5 * 2.5 * tt_ ** 2
    ax.plot([0.6], [y], "o", color=RED, ms=7)
    ax.plot([1.2 + 3.6 * tt_], [y], "o", color=NAVY, ms=7)
    ax.plot([0.6, 1.2 + 3.6 * tt_], [y, y], color=GRAY, lw=0.6, ls=":")
ax.text(0.8, 5.75, "dropped", color=RED, ha="center", fontsize=8, fontweight="bold")
ax.text(5.6, 5.3, "launched horizontally", color=NAVY, ha="center", fontsize=8, fontweight="bold")
ax.text(4.5, -0.65, "same height at every instant: they land together", ha="center", fontsize=8, color=GRAY)
ax.set_title("Dropped vs. launched", fontsize=10, color=NAVY, fontweight="bold")
save(f, "proj-3.png")

f, ax = fig()
v0, g = 20.0, 9.8
for ang, col in [(30, GREEN), (45, NAVY), (60, RED)]:
    th = math.radians(ang); T = 2 * v0 * math.sin(th) / g
    xs_ = [v0 * math.cos(th) * T * i / 80 for i in range(81)]
    ys_ = [v0 * math.sin(th) * (T * i / 80) - 0.5 * g * (T * i / 80) ** 2 for i in range(81)]
    ax.plot(xs_, ys_, color=col, lw=2)
ax.text(17.7, 16.0, "60°", color=RED, fontsize=9, fontweight="bold", ha="center")
ax.text(20.4, 11.0, "45°", color=NAVY, fontsize=9, fontweight="bold", ha="center")
ax.text(17.7, 3.3, "30°", color=GREEN, fontsize=9, fontweight="bold", ha="center")
ax.set_xlim(0, 44); ax.set_ylim(0, 18.5); ax.set_xticks([0, 10, 20, 30, 40]); ax.set_yticks([0, 5, 10, 15])
ax.set_xlabel("horizontal distance (m)"); ax.set_ylabel("height (m)")
ax.set_title("Range at 20 m/s", fontsize=10, color=NAVY, fontweight="bold")
save(f, "proj-4.png")

# ---------------- Newton ----------------
def box(ax, x, y, w=1.6, h=1.2, color="#D9E2F3"):
    ax.add_patch(Rectangle((x - w / 2, y - h / 2), w, h, fc=color, ec=NAVY, lw=1.2))

f, ax = fig()
blank(ax, (-4, 4), (-3.6, 3.6))
box(ax, 0, 0)
arrow(ax, 0, 0.6, 0, 2.9, color=GREEN, label="F_norm", lpos=(1.0, 2.2))
arrow(ax, 0, -0.6, 0, -2.9, color=RED, label="F_grav", lpos=(1.0, -2.2))
ax.text(-3.8, 0, "equal lengths:\nbalanced", fontsize=8, color=GRAY, va="center")
ax.set_title("Book at rest on a table", fontsize=10, color=NAVY, fontweight="bold")
save(f, "newt-1.png")

f, ax = fig()
blank(ax, (-4.6, 5.4), (-3.4, 3.4))
box(ax, 0, 0)
arrow(ax, 0, 0.6, 0, 2.4, color=GREEN, label="F_norm", lpos=(1.0, 2.0))
arrow(ax, 0, -0.6, 0, -2.4, color=RED, label="F_grav", lpos=(1.0, -2.0))
arrow(ax, 0.8, 0, 4.3, 0, color=NAVY, label="F_app = 50 N", lpos=(3.0, 0.5), fs=8)
arrow(ax, -0.8, 0, -2.2, 0, color=ORANGE, label="F_frict = 20 N", lpos=(-2.6, 0.5), fs=8)
ax.text(0.4, -3.1, "F_net = 30 N right", fontsize=8.5, color=NAVY, ha="center", fontweight="bold")
ax.set_title("Pushed box with friction", fontsize=10, color=NAVY, fontweight="bold")
save(f, "newt-2.png")

f, ax = fig()
blank(ax, (-5.5, 5.5), (-2.8, 3.2))
box(ax, -1.0, 0, w=1.5, h=1.8, color="#D9E2F3"); ax.text(-1.0, 0, "A", ha="center", va="center", fontweight="bold", color=NAVY)
box(ax, 1.0, 0, w=1.5, h=1.8, color="#FCE4D6"); ax.text(1.0, 0, "B", ha="center", va="center", fontweight="bold", color=RED)
arrow(ax, 1.75, 0.3, 4.6, 0.3, color=NAVY, label="F (A on B)", lpos=(3.3, 0.95), fs=8)
arrow(ax, -1.75, 0.3, -4.6, 0.3, color=RED, label="F (B on A)", lpos=(-3.3, 0.95), fs=8)
ax.text(0, -1.9, "same size, opposite directions,\non two different objects", ha="center", fontsize=8, color=GRAY)
ax.set_title("Action-reaction pair", fontsize=10, color=NAVY, fontweight="bold")
save(f, "newt-3.png")

f, ax = fig()
blank(ax, (-5.5, 5.5), (-3.8, 3.8))
for cx, up, lab in [(-2.8, 1.0, "just after jumping:\nF_air < F_grav\nspeeding up"), (2.8, 2.6, "terminal velocity:\nF_air = F_grav\nconstant velocity")]:
    ax.plot([cx], [0], "o", color=NAVY, ms=9)
    arrow(ax, cx, 0.25, cx, 0.25 + up, color=ORANGE, label="F_air", lpos=(cx + 0.95, 0.3 + up * 0.75), fs=8)
    arrow(ax, cx, -0.25, cx, -2.85, color=RED, label="F_grav", lpos=(cx + 1.05, -2.1), fs=8)
    ax.text(cx - 0.45, 0.2, lab, fontsize=7, color=GRAY, ha="right", va="center")
ax.set_title("Skydiver free-body diagrams", fontsize=10, color=NAVY, fontweight="bold")
save(f, "newt-4.png")

# ---------------- Momentum ----------------
f, ax = fig()
ax.fill_between([0.5, 1.0], [8, 8], color="#F5B7B1"); ax.plot([0.5, 0.5, 1.0, 1.0], [0, 8, 8, 0], color=RED, lw=2)
ax.fill_between([2.0, 6.0], [1, 1], color="#D9E2F3"); ax.plot([2.0, 2.0, 6.0, 6.0], [0, 1, 1, 0], color=NAVY, lw=2)
ax.text(1.15, 6.6, "no padding:\nbig F, short Δt", color=RED, fontsize=8, va="center")
ax.text(4.0, 2.1, "airbag: small F, long Δt", color=NAVY, fontsize=8, ha="center")
ax.text(4.0, 4.3, "equal areas =\nequal impulse", color=GRAY, fontsize=8, ha="center")
ax.set_xlim(0, 6.6); ax.set_ylim(0, 9); graph_axes(ax, "time", "force")
ax.set_title("Force-time graph", fontsize=10, color=NAVY, fontweight="bold")
save(f, "mom-1.png")

def cart(ax, x, y, label, w=1.7, color="#D9E2F3", ec=NAVY):
    ax.add_patch(Rectangle((x - w / 2, y), w, 0.9, fc=color, ec=ec, lw=1.2))
    ax.add_patch(Circle((x - w / 4, y - 0.12), 0.16, color="#333333")); ax.add_patch(Circle((x + w / 4, y - 0.12), 0.16, color="#333333"))
    ax.text(x, y + 0.45, label, ha="center", va="center", fontsize=8, fontweight="bold")

f, ax = fig()
blank(ax, (-0.3, 10.3), (-0.8, 6.6))
ax.text(0, 6.0, "BEFORE", fontsize=8, fontweight="bold", color=GRAY)
ax.plot([0, 10], [3.75, 3.75], color="#333333", lw=1)
cart(ax, 1.6, 4.05, "2 kg"); arrow(ax, 2.6, 4.5, 4.5, 4.5, color=GREEN, label="3 m/s", lpos=(3.5, 5.0), fs=8)
cart(ax, 7.2, 4.05, "1 kg", color="#FCE4D6", ec=RED); ax.text(7.2, 5.3, "at rest", ha="center", fontsize=8, color=RED)
ax.text(0, 2.75, "AFTER", fontsize=8, fontweight="bold", color=GRAY)
ax.plot([0, 10], [0.45, 0.45], color="#333333", lw=1)
cart(ax, 4.0, 0.75, "2 kg"); cart(ax, 5.7, 0.75, "1 kg", color="#FCE4D6", ec=RED)
arrow(ax, 6.7, 1.2, 8.0, 1.2, color=GREEN, label="2 m/s", lpos=(7.4, 1.7), fs=8)
ax.text(5.0, -0.5, "p before = 6 kg·m/s = p after", ha="center", fontsize=8, color=NAVY, fontweight="bold")
ax.set_title("Carts that stick together", fontsize=10, color=NAVY, fontweight="bold")
save(f, "mom-2.png")

f, ax = fig()
blank(ax, (-0.3, 10.3), (-0.8, 6.6))
ax.text(0, 6.0, "BEFORE (total p = 0)", fontsize=8, fontweight="bold", color=GRAY)
ax.plot([0, 10], [3.75, 3.75], color="#333333", lw=1)
cart(ax, 4.3, 4.05, "60 kg"); ax.plot([5.5], [4.5], "o", color=RED, ms=8); ax.text(5.5, 5.1, "2 kg", fontsize=8, color=RED, ha="center")
ax.text(0, 2.75, "AFTER (total p = 0)", fontsize=8, fontweight="bold", color=GRAY)
ax.plot([0, 10], [0.45, 0.45], color="#333333", lw=1)
cart(ax, 3.4, 0.75, "60 kg"); arrow(ax, 2.5, 1.2, 1.6, 1.2, color=GREEN, label="0.5 m/s", lpos=(1.5, 1.75), fs=8)
ax.plot([6.3], [1.2], "o", color=RED, ms=8); arrow(ax, 6.6, 1.2, 9.6, 1.2, color=RED, label="15 m/s", lpos=(8.1, 1.75), fs=8)
ax.text(5.0, -0.5, "−30 kg·m/s + 30 kg·m/s = 0", ha="center", fontsize=8, color=NAVY, fontweight="bold")
ax.set_title("Recoil from rest", fontsize=10, color=NAVY, fontweight="bold")
save(f, "mom-3.png")

f, ax = fig()
blank(ax, (-0.3, 10.3), (-0.6, 6.6))
for y0, title, vout, dv in [(3.6, "STICKS (clay)", None, "Δv = 8 m/s"), (0.4, "BOUNCES (rubber)", 6, "Δv = 14 m/s")]:
    ax.add_patch(Rectangle((8.6, y0 - 0.2), 0.5, 2.4, color="#B0B0B0"))
    ax.text(0, y0 + 2.2, title, fontsize=8, fontweight="bold", color=GRAY)
    ax.plot([2.2], [y0 + 1.3], "o", color=NAVY, ms=9)
    arrow(ax, 2.6, y0 + 1.3, 5.8, y0 + 1.3, color=GREEN, label="in: 8 m/s", lpos=(4.2, y0 + 1.75), fs=8)
    if vout:
        arrow(ax, 8.2, y0 + 0.35, 5.8, y0 + 0.35, color=RED, label="out: 6 m/s", lpos=(7.0, y0 - 0.1), fs=8)
    else:
        ax.text(7.0, y0 + 0.35, "out: 0 m/s", color=RED, fontsize=8, fontweight="bold", ha="center")
    ax.text(0.1, y0 + 0.3, dv, fontsize=8.5, color=NAVY, fontweight="bold")
ax.set_title("Bounce vs. stop", fontsize=10, color=NAVY, fontweight="bold")
save(f, "mom-4.png")

# ---------------- Energy ----------------
f, ax = fig()
ax.plot([0, 6], [30, 30], color=NAVY, lw=2.4); ax.fill_between([0, 6], [30, 30], color="#D9E2F3")
ax.text(3, 15, "area = work\n30 N × 6 m = 180 J", ha="center", va="center", fontsize=9, color=NAVY)
ax.set_xlim(0, 7); ax.set_ylim(0, 40); ax.set_xticks([0, 2, 4, 6]); ax.set_yticks([0, 10, 20, 30])
ax.set_xlabel("displacement (m)"); ax.set_ylabel("force (N)")
ax.set_title("Force-displacement graph", fontsize=10, color=NAVY, fontweight="bold")
save(f, "en-1.png")

f, ax = fig()
blank(ax, (-1.5, 9.5), (-1.9, 4.6))
ax.plot([-1.5, 9.5], [-0.6, -0.6], color="#333333", lw=1)
box(ax, 0.5, 0)
arrow(ax, 1.3, 0, 5.3, 3.0, color=NAVY, label="F = 50 N", lpos=(2.5, 2.2), fs=8)
arrow(ax, 1.3, 0, 5.3, 0, color=GREEN, label="F cos θ (does work)", lpos=(5.6, 0.45), fs=8, ha="left")
ax.plot([5.3, 5.3], [0, 3.0], color=GRAY, lw=0.8, ls=":")
ax.text(2.55, 0.33, "θ = 37°", fontsize=8)
arrow(ax, 0.5, -1.3, 4.5, -1.3, color=ORANGE, label="displacement d = 10 m", lpos=(2.5, -1.7), fs=8, lw=1.6)
ax.set_title("Work by a force at an angle", fontsize=10, color=NAVY, fontweight="bold")
save(f, "en-2.png")

def bars(name, title, groups, total_note):
    f, ax = fig()
    x = 0; ticks = []; labels = []
    for gname, vals in groups:
        for lab, val, col in vals:
            ax.bar(x, val, width=0.7, color=col, edgecolor="#333333", lw=0.8)
            ticks.append(x); labels.append(lab); x += 1
        ax.text(x - len(vals) / 2 - 0.5, 4.55, gname, ha="center", fontsize=8, fontweight="bold", color=GRAY)
        x += 0.8
    ax.set_xticks(ticks); ax.set_xticklabels(labels, fontsize=7.5); ax.set_yticks([0, 1, 2, 3, 4]); ax.set_ylim(0, 5)
    ax.set_ylabel("energy (units)"); ax.text((x - 1.8) / 2, -1.25, total_note, ha="center", fontsize=8, color=NAVY, fontweight="bold")
    ax.set_title(title, fontsize=10, color=NAVY, fontweight="bold")
    f.subplots_adjust(bottom=0.25)
    f.savefig(os.path.join(OUT, name), dpi=200, facecolor="white", bbox_inches="tight", pad_inches=0.08)
    plt.close(f)

bars("en-3.png", "Energy bar chart (no friction)",
     [("TOP", [("KE", 0, GREEN), ("PE", 4, NAVY)]), ("HALFWAY", [("KE", 2, GREEN), ("PE", 2, NAVY)]), ("BOTTOM", [("KE", 4, GREEN), ("PE", 0, NAVY)])],
     "total = 4 units at every point")
bars("en-4.png", "Energy bar chart (with friction)",
     [("TOP", [("KE", 0, GREEN), ("PE", 4, NAVY), ("E_th", 0, ORANGE)]), ("BOTTOM", [("KE", 3, GREEN), ("PE", 0, NAVY), ("E_th", 1, ORANGE)])],
     "total is still 4 units: 3 KE + 1 thermal")
print("diagrams written to", OUT)
