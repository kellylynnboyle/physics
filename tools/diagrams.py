"""Draws the Visual Memory Aid panels for every unit (PNG, 200 dpi)."""
import os, sys
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Circle

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(os.path.dirname(__file__), "..", "assets", "diagrams")
os.makedirs(OUT, exist_ok=True)
NAVY, RED, GREEN, GRAY, ORANGE = "#1F3864", "#C00000", "#2E7D32", "#7F7F7F", "#C55A11"
plt.rcParams.update({"font.size": 8, "font.family": "DejaVu Sans", "axes.spines.top": False, "axes.spines.right": False})


def fig():
    f, ax = plt.subplots(figsize=(3.3, 2.5), dpi=200)
    return f, ax


def save(f, name):
    f.tight_layout(pad=0.6)
    f.savefig(os.path.join(OUT, name + ".png"), dpi=200)
    plt.close(f)


def graph(ax, xl, yl):
    ax.set_xlabel(xl); ax.set_ylabel(yl)
    ax.set_xticks([]); ax.set_yticks([])


def arrow(ax, x, y, dx, dy, color=NAVY, lw=1.8, label=None, lx=0, ly=0, ha="center"):
    ax.annotate("", xy=(x + dx, y + dy), xytext=(x, y), arrowprops=dict(arrowstyle="-|>", color=color, lw=lw, shrinkA=0, shrinkB=0))
    if label:
        ax.text(x + dx + lx, y + dy + ly, label, color=color, ha=ha, va="center", fontsize=8)


def blank(ax, xlim, ylim):
    ax.set_xlim(*xlim); ax.set_ylim(*ylim); ax.set_aspect("equal"); ax.axis("off")


# ---------------- Kinematics ----------------
f, ax = fig()
ax.plot([0, 4], [0, 8], color=NAVY, lw=2); ax.text(2.2, 5.6, "fast\n(steep)", color=NAVY, ha="right")
ax.plot([0, 6], [0, 4.5], color=GREEN, lw=2); ax.text(5.0, 2.6, "slow", color=GREEN)
ax.plot([0, 6], [1.2, 1.2], color=RED, lw=2); ax.text(4.3, 1.5, "at rest (flat)", color=RED)
ax.set_xlim(0, 6.5); ax.set_ylim(0, 8.5); graph(ax, "time (s)", "position (m)")
ax.set_title("Position-time graph", fontsize=9, color=NAVY)
save(f, "k1")

f, ax = fig()
ax.plot([0, 4], [0, 12], color=NAVY, lw=2)
ax.fill_between([0, 4], [0, 12], color="#D9E2F3")
ax.text(2.75, 3.2, "area =\ndisplacement", ha="center", color=NAVY)
ax.text(1.5, 8.2, "slope =\nacceleration", ha="center", color=RED)
ax.set_xlim(0, 4.6); ax.set_ylim(0, 13.5); graph(ax, "time (s)", "velocity (m/s)")
ax.set_title("Velocity-time graph", fontsize=9, color=NAVY)
save(f, "k2")

f, ax = fig()
blank(ax, (-0.5, 10.5), (0, 5))
for i in range(6):
    ax.add_patch(Circle((0.5 + 1.8 * i, 3.6), 0.16, color=NAVY))
ax.text(5, 4.4, "constant velocity: equal spacing", ha="center", color=NAVY)
xs = [0.5 + 0.38 * i * i for i in range(6)]
for x in xs:
    ax.add_patch(Circle((x, 1.3), 0.16, color=RED))
ax.text(5, 2.1, "speeding up: spacing grows", ha="center", color=RED)
arrow(ax, 0.5, 0.5, 9.3, 0, color=GRAY, lw=1); ax.text(5, 0.15, "direction of motion", ha="center", color=GRAY, fontsize=7)
ax.set_title("Motion maps (one dot each second)", fontsize=9, color=NAVY)
save(f, "k3")

f, ax = fig()
blank(ax, (-0.5, 10), (-0.5, 7.5))
pts = [(1.5, 0.6, 1.9, "going up"), (4.7, 5.6, 0, "top: v = 0"), (8, 0.6, -1.9, "coming down")]
for x, y, v, lab in pts:
    ax.add_patch(Circle((x, y), 0.22, color=GRAY))
    if v:
        arrow(ax, x - 0.5, y + (0.2 if v > 0 else 2.1), 0, v, color=NAVY, label="v", lx=-0.4, ly=-v / 2)
    arrow(ax, x + 0.5, y + 0.9, 0, -1.3, color=RED, label="a", lx=0.4, ly=0.6)
    ax.text(x if v else x - 0.4, y - 0.75 if v else y, lab, ha="center" if v else "right", va="center" if not v else "baseline", fontsize=7.5)
ax.text(4.7, 2.6, "a = 9.8 m/s² down\nthe whole time", ha="center", color=RED)
ax.set_title("Ball thrown straight up", fontsize=9, color=NAVY)
save(f, "k4")

# ---------------- Projectile motion ----------------
f, ax = fig()
blank(ax, (-1, 10), (-1.2, 6.5))
arrow(ax, 0, 0, 8, 0, color=GREEN, label="vx = v cos θ", lx=-4, ly=-0.6)
arrow(ax, 8, 0, 0, 4.6, color=RED, label="vy = v sin θ", lx=0.2, ly=-2.3, ha="left")
arrow(ax, 0, 0, 8, 4.6, color=NAVY, lw=2.2); ax.text(3.4, 3.0, "v", color=NAVY, fontsize=10)
ax.text(1.9, 0.38, "θ", fontsize=9)
ax.set_xlim(-1, 13)
ax.set_title("Velocity components", fontsize=9, color=NAVY)
save(f, "p1")

f, ax = fig()
vx, vy0, g = 1.0, 2.0, 1.0
T = 2 * vy0 / g
t = np.linspace(0, T, 100)
ax.plot(vx * t * 2.3, vy0 * t - 0.5 * g * t * t, color=GRAY, lw=1.2, ls="--")
for ti in [0, T / 4, T / 2, 3 * T / 4, T]:
    x, y = vx * ti * 2.3, vy0 * ti - 0.5 * g * ti * ti
    vy = vy0 - g * ti
    ax.add_patch(Circle((x, y), 0.08, color="black", zorder=5))
    arrow(ax, x, y, 1.0, 0, color=GREEN, lw=1.5)
    if abs(vy) > 0.05:
        arrow(ax, x, y, 0, vy * 0.55, color=RED, lw=1.5)
ax.text(4.6, 2.45, "top: only vx", ha="center", fontsize=7.5)
ax.text(1.2, -0.75, "vx (green) never changes", color=GREEN, fontsize=7.5)
ax.text(1.2, -1.2, "vy (red) changes by 9.8 m/s each second", color=RED, fontsize=7.5)
blank(ax, (-0.6, 10.8), (-1.5, 3))
ax.set_title("Velocity along a trajectory", fontsize=9, color=NAVY)
save(f, "p2")

f, ax = fig()
blank(ax, (-1, 9), (-0.8, 6.2))
ax.plot([-1, 9], [0, 0], color=GRAY, lw=1)
ax.add_patch(Rectangle((-1, 0), 1, 5, color="#D9D9D9"))
for i in range(5):
    y = 5 - 0.31 * i * i
    ax.plot([0.3, 0.3 + 1.9 * i], [y, y], color="#BFBFBF", lw=0.6, ls=":")
    ax.add_patch(Circle((0.3, y), 0.16, color=RED))
    ax.add_patch(Circle((0.3 + 1.9 * i, y), 0.16, color=NAVY))
ax.text(0.7, 1.4, "dropped", color=RED, fontsize=7.5, ha="left")
ax.text(5.0, 4.9, "launched horizontally", color=NAVY, fontsize=7.5)
ax.text(4.6, 0.45, "same height at every instant", ha="center", fontsize=7.5)
ax.set_title("Dropped vs. launched", fontsize=9, color=NAVY)
save(f, "p3")

f, ax = fig()
for ang, col in [(30, GREEN), (45, NAVY), (60, RED)]:
    th = np.radians(ang); v = 10.0
    T = 2 * v * np.sin(th) / 9.8
    t = np.linspace(0, T, 80)
    ax.plot(v * np.cos(th) * t, v * np.sin(th) * t - 4.9 * t * t, color=col, lw=1.8)
ax.text(5.1, 4.05, "60°", color=RED); ax.text(5.1, 2.75, "45°", color=NAVY); ax.text(4.4, 0.65, "30°", color=GREEN)
ax.set_xlim(0, 11); ax.set_ylim(0, 4.6); ax.set_aspect("equal")
graph(ax, "horizontal distance", "height")
ax.set_title("Same speed, different angles", fontsize=9, color=NAVY)
save(f, "p4")

# ---------------- Newton's laws ----------------
def box(ax, x=4, y=2.5, w=2, h=1.4, label=""):
    ax.add_patch(Rectangle((x, y), w, h, facecolor="#D9E2F3", edgecolor=NAVY, lw=1.2))
    if label:
        ax.text(x + w / 2, y + h / 2, label, ha="center", va="center", fontsize=7.5)

f, ax = fig()
blank(ax, (0, 10), (0, 6.6))
box(ax, label="book")
arrow(ax, 5, 3.9, 0, 1.8, color=GREEN, label="F_norm", ly=0.3)
arrow(ax, 5, 2.5, 0, -1.8, color=RED, label="F_grav", ly=-0.3)
ax.set_title("Balanced forces (at rest)", fontsize=9, color=NAVY)
save(f, "n1")

f, ax = fig()
blank(ax, (0, 10), (0, 6.6))
box(ax, label="crate")
arrow(ax, 5, 3.9, 0, 1.6, color=GREEN, label="F_norm", ly=0.3)
arrow(ax, 5, 2.5, 0, -1.6, color=RED, label="F_grav", ly=-0.3)
arrow(ax, 6, 3.2, 3.0, 0, color=NAVY, label="F_app", lx=-1.4, ly=0.4)
arrow(ax, 4, 3.2, -1.2, 0, color=ORANGE, label="F_frict", lx=0.1, ly=0.4)
ax.text(8.2, 2.2, "F_net →", color=NAVY, ha="center", fontsize=8)
ax.set_title("Unbalanced forces (accelerating)", fontsize=9, color=NAVY)
save(f, "n2")

f, ax = fig()
blank(ax, (0, 10), (0, 6.6))
ax.add_patch(Rectangle((6.2, 0.8), 0.8, 5, facecolor="#D9D9D9", edgecolor=GRAY))
ax.text(6.6, 6.1, "wall", ha="center", fontsize=8)
ax.add_patch(Rectangle((4.6, 2.9), 1.6, 0.8, facecolor="#F8CBAD", edgecolor=ORANGE))
ax.text(3.6, 3.3, "hand", ha="center", fontsize=8)
arrow(ax, 7.0, 3.3, 2.2, 0, color=NAVY)
ax.text(8.3, 3.9, "hand on wall", color=NAVY, ha="center", fontsize=7.5)
arrow(ax, 6.2, 2.0, -2.2, 0, color=RED)
ax.text(5.1, 1.4, "wall on hand", color=RED, ha="center", fontsize=7.5)
ax.set_title("Action-reaction pair", fontsize=9, color=NAVY)
save(f, "n3")

f, (a1, a2) = plt.subplots(1, 2, figsize=(3.3, 2.5), dpi=200)
a1.plot([0, 5], [0, 5], color=NAVY, lw=2); a1.set_xlim(0, 5.5); a1.set_ylim(0, 5.5); graph(a1, "net force", "acceleration")
a1.set_title("mass constant", fontsize=8, color=NAVY)
m = np.linspace(0.6, 5, 60)
a2.plot(m, 3 / m, color=RED, lw=2); a2.set_xlim(0, 5.5); a2.set_ylim(0, 5.5); graph(a2, "mass", "acceleration")
a2.set_title("force constant", fontsize=8, color=RED)
save(f, "n4")

# ---------------- Momentum ----------------
f, ax = fig()
t = np.linspace(0, 4, 200)
F = 10 * np.exp(-((t - 2) ** 2) / 0.5)
ax.plot(t, F, color=NAVY, lw=2); ax.fill_between(t, F, color="#D9E2F3")
ax.annotate("area = impulse\n= Δp", xy=(2.0, 4.0), xytext=(3.25, 7.6), ha="center", color=NAVY,
            arrowprops=dict(arrowstyle="-", color=NAVY, lw=0.8))
ax.set_xlim(0, 4.3); ax.set_ylim(0, 11.5); graph(ax, "time (s)", "force (N)")
ax.set_title("Force-time graph", fontsize=9, color=NAVY)
save(f, "m1")

f, ax = fig()
ax.add_patch(Rectangle((0.3, 0), 1, 9, facecolor="#F4B6B6", edgecolor=RED))
ax.add_patch(Rectangle((2.5, 0), 4.5, 2, facecolor="#C6E0B4", edgecolor=GREEN))
ax.text(0.8, 9.5, "short time,\nlarge force", ha="center", color=RED, fontsize=7.5)
ax.text(4.75, 2.5, "long time, small force", ha="center", color=GREEN, fontsize=7.5)
ax.text(4.75, 5.6, "equal areas =\nequal impulse", ha="center", fontsize=8)
ax.set_xlim(0, 7.6); ax.set_ylim(0, 11.8); graph(ax, "time (s)", "force (N)")
ax.set_title("Same impulse, two stops", fontsize=9, color=NAVY)
save(f, "m2")

f, ax = fig()
blank(ax, (0, 10), (0, 6.6))
ax.text(0.2, 5.9, "BEFORE", fontsize=8, color=GRAY)
box(ax, 0.8, 4.0, 1.8, 1.1, "2 kg"); box(ax, 6.0, 4.0, 1.3, 1.1, "1 kg")
arrow(ax, 2.7, 4.55, 1.8, 0, color=NAVY, label="3 m/s", lx=-0.9, ly=0.4)
ax.text(6.65, 3.65, "at rest", ha="center", fontsize=7)
ax.plot([0, 10], [3.2, 3.2], color="#BFBFBF", lw=0.8, ls="--")
ax.text(0.2, 2.6, "AFTER", fontsize=8, color=GRAY)
box(ax, 4.0, 0.9, 1.8, 1.1, "2 kg"); box(ax, 5.8, 0.9, 1.3, 1.1, "1 kg")
arrow(ax, 7.2, 1.45, 1.2, 0, color=NAVY, label="2 m/s", lx=-0.6, ly=0.4)
ax.text(5.0, 0.3, "total momentum = 6 kg·m/s both times", ha="center", fontsize=7)
ax.set_title("Perfectly inelastic collision", fontsize=9, color=NAVY)
save(f, "m3")

f, ax = fig()
blank(ax, (0, 10), (0, 6.6))
ax.text(0.2, 5.9, "BEFORE (at rest)", fontsize=8, color=GRAY)
box(ax, 3.6, 4.0, 1.7, 1.1, "60 kg"); box(ax, 5.3, 4.0, 1.2, 1.1, "40 kg")
ax.plot([0, 10], [3.2, 3.2], color="#BFBFBF", lw=0.8, ls="--")
ax.text(0.2, 2.6, "AFTER", fontsize=8, color=GRAY)
box(ax, 2.6, 0.9, 1.7, 1.1, "60 kg"); box(ax, 6.0, 0.9, 1.2, 1.1, "40 kg")
arrow(ax, 2.5, 1.45, -1.2, 0, color=RED, label="2 m/s", lx=0.6, ly=0.4)
arrow(ax, 7.3, 1.45, 1.8, 0, color=NAVY, label="3 m/s", lx=-0.9, ly=0.4)
ax.text(5.0, 0.3, "−120 + 120 = 0 kg·m/s", ha="center", fontsize=7)
ax.set_title("Explosion / recoil", fontsize=9, color=NAVY)
save(f, "m4")

# ---------------- Work & energy ----------------
f, ax = fig()
ax.plot([0, 4], [6, 6], color=NAVY, lw=2); ax.plot([4, 4], [0, 6], color=NAVY, lw=1, ls=":")
ax.fill_between([0, 4], [6, 6], color="#D9E2F3")
ax.text(2, 3, "area = work", ha="center", color=NAVY)
ax.set_xlim(0, 5); ax.set_ylim(0, 8); graph(ax, "displacement (m)", "force (N)")
ax.set_title("Force-displacement graph", fontsize=9, color=NAVY)
save(f, "e1")

def bars(ax, groups, title):
    names = ["KE", "PE", "thermal"]; cols = [NAVY, GREEN, ORANGE]
    width = 0.24
    for gi, (glabel, vals) in enumerate(groups):
        for i, v in enumerate(vals):
            ax.bar(gi + (i - 1) * width, v, width * 0.9, color=cols[i], label=names[i] if gi == 0 else None)
    ax.set_xticks(range(len(groups))); ax.set_xticklabels([g[0] for g in groups], fontsize=7.5)
    ax.set_yticks([]); ax.set_ylabel("energy"); ax.set_ylim(0, 12.5)
    ax.legend(fontsize=6.5, frameon=False, loc="upper center", ncol=3, bbox_to_anchor=(0.5, 1.02))
    ax.set_title(title, fontsize=9, color=NAVY, pad=10)

f, ax = fig(); bars(ax, [("top", [0, 10, 0]), ("halfway", [5, 5, 0]), ("bottom", [10, 0, 0])], "Energy bar chart: no friction"); save(f, "e2")

f, ax = fig()
v = np.linspace(0, 4, 60)
ax.plot(v, v * v, color=NAVY, lw=2)
ax.plot([2, 2], [0, 4], color=GRAY, ls=":", lw=1); ax.plot([0, 2], [4, 4], color=GRAY, ls=":", lw=1)
ax.plot([4, 4], [0, 16], color=GRAY, ls=":", lw=1); ax.plot([0, 4], [16, 16], color=GRAY, ls=":", lw=1)
ax.set_xticks([2, 4]); ax.set_xticklabels(["v", "2v"]); ax.set_yticks([4, 16]); ax.set_yticklabels(["KE", "4 KE"])
ax.set_xlim(0, 4.4); ax.set_ylim(0, 17.5); ax.set_xlabel("speed"); ax.set_ylabel("kinetic energy")
ax.set_title("Kinetic energy vs. speed", fontsize=9, color=NAVY)
save(f, "e3")

f, ax = fig(); bars(ax, [("top", [0, 10, 0]), ("halfway", [4, 5, 1]), ("bottom", [7, 0, 3])], "Energy bar chart: with friction"); save(f, "e4")
print("diagrams written to", os.path.abspath(OUT))
