"""Draws the Visual Memory Aid diagrams for all five units (200 dpi PNG).
Only standard classroom diagram types are used: motion graphs, motion maps,
free-body diagrams, vector sketches, before/after diagrams, energy bar charts.
Run: python3 generator/figures.py
"""
import os
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Circle

OUT = os.path.join(os.path.dirname(__file__), "figures")
os.makedirs(OUT, exist_ok=True)
NAVY, RED, GREEN, GRAY, GOLD = "#1F3864", "#C0392B", "#2E7D32", "#666666", "#B7791F"
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 11})


def new(axes=True):
    fig, ax = plt.subplots(figsize=(4.5, 3.3))
    if not axes:
        ax.axis("off")
    return fig, ax


def save(fig, name):
    fig.savefig(os.path.join(OUT, name), dpi=200, bbox_inches="tight", pad_inches=0.12, facecolor="white")
    plt.close(fig)


def arrow(ax, x, y, dx, dy, color=NAVY, label=None, lx=0, ly=0, lw=2.4, ha="center"):
    ax.annotate("", xy=(x + dx, y + dy), xytext=(x, y),
                arrowprops=dict(arrowstyle="-|>", color=color, lw=lw, mutation_scale=16))
    if label:
        ax.text(x + dx + lx, y + dy + ly, label, color=color, ha=ha, va="center", fontsize=11, fontweight="bold")


def graph_axes(ax, xl, yl):
    for s in ("top", "right"):
        ax.spines[s].set_visible(False)
    ax.set_xlabel(xl)
    ax.set_ylabel(yl)
    ax.set_xticks([])
    ax.set_yticks([])


# ---------- Kinematics ----------
def kin():
    fig, ax = new()
    t = np.linspace(0, 4, 50)
    ax.plot(t, 1.0 * t + 0.5, color=NAVY, lw=2.5)
    ax.plot(t, 0.3 * t ** 2, color=RED, lw=2.5)
    ax.plot(t, 0 * t + 2.6, color=GREEN, lw=2.5)
    ax.text(4.1, 4.0, "constant\nvelocity", color=NAVY, va="center", fontsize=10)
    ax.text(3.1, 1.75, "speeding up\n(curve)", color=RED, va="center", fontsize=10)
    ax.text(0.2, 2.85, "at rest (flat)", color=GREEN, fontsize=10)
    ax.set_xlim(0, 5.3); ax.set_ylim(0, 5.4)
    graph_axes(ax, "time (s)", "position (m)")
    ax.set_title("Position vs time", color=NAVY, fontweight="bold")
    save(fig, "kin-pt.png")

    fig, ax = new()
    ax.plot([0, 4], [0, 12], color=NAVY, lw=2.5)
    ax.fill_between([0, 4], [0, 12], color=NAVY, alpha=0.18)
    ax.plot([4, 4], [0, 12], color=GRAY, ls="--", lw=1)
    ax.text(2.75, 3.2, "area = ½(4)(12)\n= 24 m", ha="center", color=NAVY, fontsize=10)
    ax.text(1.3, 8.2, "slope = 12 ÷ 4\n= 3 m/s²", ha="center", color=RED, fontsize=10)
    ax.set_xlim(0, 5); ax.set_ylim(0, 14)
    for s in ("top", "right"):
        ax.spines[s].set_visible(False)
    ax.set_xticks([0, 2, 4]); ax.set_yticks([0, 6, 12])
    ax.set_xlabel("time (s)"); ax.set_ylabel("velocity (m/s)")
    ax.set_title("Velocity vs time", color=NAVY, fontweight="bold")
    save(fig, "kin-vt.png")

    fig, ax = new(False)
    for i in range(6):
        ax.add_patch(Circle((0.6 + i * 1.0, 2.2), 0.09, color=NAVY))
    ax.text(0.3, 2.75, "Constant velocity: equal spacing", color=NAVY, fontsize=10.5, fontweight="bold")
    xs = [0.6 + 0.19 * i ** 2 + 0.12 * i for i in range(5)]
    for x in xs:
        ax.add_patch(Circle((x, 0.8), 0.09, color=RED))
    ax.text(0.3, 1.35, "Speeding up: spacing grows", color=RED, fontsize=10.5, fontweight="bold")
    arrow(ax, 0.6, 0.25, 4.6, 0, GRAY, lw=1.5)
    ax.text(2.9, 0.02, "direction of motion (one dot each second)", ha="center", color=GRAY, fontsize=9)
    ax.set_xlim(0, 6); ax.set_ylim(-0.2, 3.1); ax.set_aspect("equal")
    ax.set_title("Motion map (dot diagram)", color=NAVY, fontweight="bold")
    save(fig, "kin-dots.png")

    fig, ax = new(False)
    pts = [(0.8, 0.6, 1.0), (2.2, 2.1, 0.5), (3.6, 2.6, 0.0), (5.0, 2.1, -0.5), (6.4, 0.6, -1.0)]
    for x, y, v in pts:
        ax.add_patch(Circle((x, y), 0.11, color=GRAY, zorder=5))
        if v:
            arrow(ax, x - 0.22, y, 0, v, NAVY)
        arrow(ax, x + 0.22, y, 0, -0.55, RED)
    ax.text(3.6, 3.0, "top: v = 0", ha="center", color=GRAY, fontsize=10)
    ax.text(0.8, -0.2, "rising", ha="center", color=GRAY, fontsize=10)
    ax.text(6.4, -0.85, "falling", ha="center", color=GRAY, fontsize=10)
    ax.text(0.2, -1.55, "blue = velocity (changes)", color=NAVY, fontweight="bold", fontsize=10)
    ax.text(0.2, -2.05, "red = acceleration: always 9.8 m/s² down", color=RED, fontweight="bold", fontsize=10)
    ax.set_xlim(0, 7.2); ax.set_ylim(-2.3, 3.4); ax.set_aspect("equal")
    ax.set_title("Ball thrown straight up", color=NAVY, fontweight="bold")
    save(fig, "kin-fall.png")


# ---------- Projectile ----------
def proj():
    fig, ax = new(False)
    vx, vy = 3.46, 2.0
    arrow(ax, 0, 0, vx, vy, NAVY)
    arrow(ax, 0, 0, vx, 0, GREEN)
    arrow(ax, vx, 0, 0, vy, RED)
    ax.text(1.4, 1.25, "v = 20 m/s", color=NAVY, fontweight="bold", rotation=30, ha="center")
    ax.text(vx / 2, -0.32, "v_x = v·cos θ = 17.3 m/s", color=GREEN, ha="center", fontweight="bold", fontsize=10)
    ax.text(vx + 0.12, vy / 2, "v_y = v·sin θ\n= 10 m/s", color=RED, ha="left", va="center", fontweight="bold", fontsize=10)
    th = np.linspace(0, np.radians(30), 20)
    ax.plot(0.9 * np.cos(th), 0.9 * np.sin(th), color=GRAY)
    ax.text(1.12, 0.26, "30°", color=GRAY, fontsize=10)
    ax.set_xlim(-0.3, 5.6); ax.set_ylim(-0.7, 2.6); ax.set_aspect("equal")
    ax.set_title("Velocity components", color=NAVY, fontweight="bold")
    save(fig, "proj-comp.png")

    fig, ax = new(False)
    T = 2.0
    t = np.linspace(0, T, 80)
    X = lambda s: 3.0 * s
    Y = lambda s: 3.6 * s - 1.8 * s ** 2
    ax.plot(X(t), Y(t), color=GRAY, ls="--", lw=1.3)
    ax.plot([-0.3, 6.6], [0, 0], color="black", lw=1)
    for s in (0.0, 0.5, 1.0, 1.5, 2.0):
        x, y = X(s), Y(s)
        ax.add_patch(Circle((x, y), 0.07, color="black", zorder=5))
        arrow(ax, x, y, 0.75, 0, GREEN, lw=2)
        vyv = (3.6 - 3.6 * s) * 0.3
        if abs(vyv) > 0.01:
            arrow(ax, x, y, 0, vyv, RED, lw=2)
    ax.text(3.0, 2.15, "top: v_y = 0, still moving at v_x", ha="center", color=GRAY, fontsize=9.5)
    ax.text(0.0, -0.75, "v_x (green) stays the same", color=GREEN, fontsize=10, fontweight="bold")
    ax.text(0.0, -1.2, "v_y (red) changes", color=RED, fontsize=10, fontweight="bold")
    ax.set_xlim(-0.4, 7.2); ax.set_ylim(-1.5, 2.5); ax.set_aspect("equal")
    ax.set_title("Velocity along the path", color=NAVY, fontweight="bold")
    save(fig, "proj-path.png")

    fig, ax = new(False)
    ax.add_patch(Rectangle((-1.2, 0), 1.2, 3.0, color="#D9E2F3"))
    ax.plot([-1.2, 5.2], [0, 0], color="black", lw=1)
    for i in range(5):
        s = i * 0.25
        y = 3.0 - 3.0 * s ** 2
        ax.add_patch(Circle((0.25, y), 0.09, color=RED))
        ax.add_patch(Circle((0.25 + 4.0 * s, y), 0.09, color=NAVY))
        ax.plot([0.25, 0.25 + 4.0 * s], [y, y], color=GRAY, ls=":", lw=0.9)
    ax.text(0.45, 3.35, "dropped", color=RED, fontsize=10, fontweight="bold", ha="center")
    ax.text(3.0, 3.1, "launched sideways", color=NAVY, fontsize=10, fontweight="bold", ha="center")
    ax.text(2.2, -0.45, "same height at every instant → land together", ha="center", color=GRAY, fontsize=9.5)
    ax.set_xlim(-1.4, 5.4); ax.set_ylim(-0.8, 3.7); ax.set_aspect("equal")
    ax.set_title("Dropped vs launched horizontally", color=NAVY, fontweight="bold")
    save(fig, "proj-drop.png")

    fig, ax = new()
    v, g = 20.0, 9.8
    for ang, col in ((30, GREEN), (45, NAVY), (60, RED)):
        th = np.radians(ang)
        tf = 2 * v * np.sin(th) / g
        s = np.linspace(0, tf, 80)
        x = v * np.cos(th) * s
        y = v * np.sin(th) * s - 0.5 * g * s ** 2
        ax.plot(x, y, color=col, lw=2.4)
        k = 40
        ax.text(x[k], y[k] + 1.3, f"{ang}°", color=col, ha="center", fontweight="bold")
    ax.set_xlim(0, 44); ax.set_ylim(0, 19)
    for sp in ("top", "right"):
        ax.spines[sp].set_visible(False)
    ax.set_xlabel("horizontal distance (m)"); ax.set_ylabel("height (m)")
    ax.set_title("Same speed (20 m/s), three angles", color=NAVY, fontweight="bold")
    save(fig, "proj-angles.png")


# ---------- Newton ----------
def box(ax, x=0, y=0, w=1.2, h=0.9, label=None, color="#D9E2F3"):
    ax.add_patch(Rectangle((x - w / 2, y - h / 2), w, h, facecolor=color, edgecolor=NAVY, lw=1.5))
    if label:
        ax.text(x, y, label, ha="center", va="center", fontsize=9.5, color=NAVY)


def newt():
    fig, ax = new(False)
    box(ax, 0, 0, label="book")
    arrow(ax, 0, 0.45, 0, 1.3, NAVY, "F_norm", 0, 0.22)
    arrow(ax, 0, -0.45, 0, -1.3, RED, "F_grav", 0, -0.22)
    ax.text(1.5, 0, "equal arrows\nF_net = 0", color=GRAY, va="center", fontsize=10)
    ax.set_xlim(-2.6, 3.4); ax.set_ylim(-2.3, 2.3); ax.set_aspect("equal")
    ax.set_title("Balanced forces (at rest)", color=NAVY, fontweight="bold")
    save(fig, "newt-balanced.png")

    fig, ax = new(False)
    box(ax, 0, 0, label="10 kg")
    arrow(ax, 0, 0.45, 0, 1.0, NAVY, "F_norm", 0, 0.2)
    arrow(ax, 0, -0.45, 0, -1.0, RED, "F_grav", 0, -0.2)
    arrow(ax, 0.6, 0, 2.0, 0, GREEN, "F_app = 50 N", 0.1, 0.28, ha="right")
    arrow(ax, -0.6, 0, -0.8, 0, GOLD, "F_frict = 20 N", 0.55, 0.28, ha="right")
    ax.text(0.2, -2.15, "F_net = 30 N right → a = 3 m/s² right", color=GRAY, ha="center", fontsize=10)
    ax.set_xlim(-2.9, 3.2); ax.set_ylim(-2.5, 2.0); ax.set_aspect("equal")
    ax.set_title("Unbalanced forces (accelerating)", color=NAVY, fontweight="bold")
    save(fig, "newt-unbalanced.png")

    fig, ax = new(False)
    box(ax, -1.1, 0, 2.0, 1.1, "truck (A)")
    box(ax, 0.65, -0.15, 1.3, 0.8, "car (B)", "#FDE9D9")
    arrow(ax, 0.65, 0.75, 1.5, 0, RED, "F (A on B)", -0.6, 0.28)
    arrow(ax, -1.1, 0.95, -1.5, 0, NAVY, "F (B on A)", 0.6, 0.28)
    ax.text(-0.2, -1.2, "same size, opposite direction,\nacting on different objects", ha="center", color=GRAY, fontsize=10)
    ax.set_xlim(-3.2, 2.8); ax.set_ylim(-1.8, 1.7); ax.set_aspect("equal")
    ax.set_title("Action-reaction pair", color=NAVY, fontweight="bold")
    save(fig, "newt-pairs.png")

    fig, ax = new(False)
    for x, up, lab in ((-2.2, 0.35, "just released\nspeeding up"), (0, 0.85, "faster\nF_air growing"), (2.2, 1.4, "terminal velocity\na = 0")):
        ax.add_patch(Circle((x, 0), 0.16, color=GRAY))
        arrow(ax, x, -0.16, 0, -1.4, RED)
        arrow(ax, x, 0.16, 0, up, NAVY)
        ax.text(x, -2.25, lab, ha="center", color=GRAY, fontsize=9.5)
    ax.text(-3.1, 2.05, "F_air (up)", color=NAVY, fontweight="bold", fontsize=10)
    ax.text(0.9, 2.05, "F_grav (down)", color=RED, fontweight="bold", fontsize=10)
    ax.set_xlim(-3.5, 3.5); ax.set_ylim(-2.8, 2.4); ax.set_aspect("equal")
    ax.set_title("Falling with air resistance", color=NAVY, fontweight="bold")
    save(fig, "newt-terminal.png")


# ---------- Momentum ----------
def mom():
    fig, ax = new(False)
    ax.text(-3.3, 2.0, "BEFORE", color=GRAY, fontweight="bold", fontsize=10)
    box(ax, -1.9, 1.2, 1.4, 0.8, "2000 kg")
    arrow(ax, -1.2, 1.2, 1.3, 0, GREEN, "10 m/s", -0.6, 0.3)
    box(ax, 1.6, 1.2, 1.3, 0.7, "1000 kg", "#FDE9D9")
    ax.text(1.6, 0.6, "at rest", ha="center", color=GRAY, fontsize=9)
    ax.plot([-3.3, 3.4], [0.25, 0.25], color=GRAY, lw=0.8, ls=":")
    ax.text(-3.3, -0.15, "AFTER", color=GRAY, fontweight="bold", fontsize=10)
    box(ax, -0.9, -0.95, 1.4, 0.8, "2000 kg")
    box(ax, 0.45, -0.95, 1.3, 0.7, "1000 kg", "#FDE9D9")
    arrow(ax, 1.1, -0.95, 1.0, 0, GREEN, "6.67 m/s", 0.1, 0.3)
    ax.text(0, -1.85, "20,000 kg·m/s before = 20,000 kg·m/s after", ha="center", color=NAVY, fontsize=9.5)
    ax.set_xlim(-3.5, 3.6); ax.set_ylim(-2.2, 2.4); ax.set_aspect("equal")
    ax.set_title("Collision: objects stick together", color=NAVY, fontweight="bold")
    save(fig, "mom-stick.png")

    fig, ax = new()
    ax.fill_between([0.9, 1.4], [8, 8], color=RED, alpha=0.35)
    ax.plot([0.9, 0.9, 1.4, 1.4], [0, 8, 8, 0], color=RED, lw=2)
    ax.fill_between([2.0, 4.0], [2, 2], color=NAVY, alpha=0.3)
    ax.plot([2.0, 2.0, 4.0, 4.0], [0, 2, 2, 0], color=NAVY, lw=2)
    ax.text(1.15, 8.5, "no airbag:\nbig force, short time", ha="center", color=RED, fontsize=9.5)
    ax.text(3.0, 2.5, "airbag:\nsmall force, long time", ha="center", color=NAVY, fontsize=9.5)
    ax.text(3.0, 0.8, "same area", ha="center", color=NAVY, fontsize=9.5, fontweight="bold")
    ax.set_xlim(0, 4.6); ax.set_ylim(0, 11)
    graph_axes(ax, "time", "force")
    ax.set_title("Force vs time for the same stop", color=NAVY, fontweight="bold")
    save(fig, "mom-ft.png")

    fig, ax = new(False)
    ax.text(-3.3, 2.0, "BEFORE (at rest, p = 0)", color=GRAY, fontweight="bold", fontsize=10)
    box(ax, -0.4, 1.2, 1.3, 0.8, "60 kg")
    ax.add_patch(Circle((0.5, 1.2), 0.17, color=RED))
    ax.plot([-3.3, 3.4], [0.35, 0.35], color=GRAY, lw=0.8, ls=":")
    ax.text(-3.3, -0.05, "AFTER", color=GRAY, fontweight="bold", fontsize=10)
    box(ax, -1.2, -0.9, 1.3, 0.8, "60 kg")
    arrow(ax, -1.85, -0.9, -0.7, 0, NAVY, "0.5 m/s", -0.05, 0.32)
    ax.add_patch(Circle((1.0, -0.9), 0.17, color=RED))
    arrow(ax, 1.17, -0.9, 1.6, 0, RED, "2 kg, 15 m/s", -0.7, 0.32)
    ax.text(0, -1.85, "−30 kg·m/s + 30 kg·m/s = 0", ha="center", color=NAVY, fontsize=9.5)
    ax.set_xlim(-3.5, 3.6); ax.set_ylim(-2.2, 2.4); ax.set_aspect("equal")
    ax.set_title("Recoil", color=NAVY, fontweight="bold")
    save(fig, "mom-recoil.png")

    fig, ax = new(False)
    for y, lab, back in ((1.1, "bounces: Δp = m(−v − v) = −2mv", True), (-1.0, "sticks: Δp = m(0 − v) = −mv", False)):
        ax.add_patch(Rectangle((2.2, y - 0.7), 0.25, 1.4, color=GRAY))
        ax.add_patch(Circle((0.0, y), 0.16, color=RED))
        arrow(ax, 0.16, y, 1.2, 0, GREEN, "v", -0.6, 0.25)
        if back:
            arrow(ax, 2.1, y - 0.35, -1.2, 0, NAVY, "−v", 0.6, -0.25)
        else:
            ax.add_patch(Circle((2.04, y - 0.3), 0.16, color=RED, alpha=0.5))
        ax.text(-2.9, y + 0.62, lab, color=NAVY, fontsize=9.5, fontweight="bold")
    ax.set_xlim(-3.1, 2.8); ax.set_ylim(-2.0, 2.2); ax.set_aspect("equal")
    ax.set_title("Bouncing vs sticking", color=NAVY, fontweight="bold")
    save(fig, "mom-bounce.png")


# ---------- Energy ----------
def energy():
    fig, ax = new(False)
    x = np.linspace(0, 6, 200)
    y = 1.6 + 1.4 * np.cos(x * np.pi / 3)
    ax.plot(x, y, color=NAVY, lw=2.5)
    ax.plot([-0.2, 6.2], [0, 0], color="black", lw=1)
    for px, lab, col in ((0, "top:\nPE max, KE = 0", RED), (3, "bottom:\nKE max, PE min", GREEN), (6, "top again:\nPE max", RED)):
        py = 1.6 + 1.4 * np.cos(px * np.pi / 3)
        ax.add_patch(Circle((px, py + 0.13), 0.13, color=col, zorder=5))
    ax.text(0.35, 3.35, "top: PE max, KE = 0", color=RED, fontsize=9.5, fontweight="bold")
    ax.text(3, -0.45, "bottom: KE max, PE min", color=GREEN, fontsize=9.5, fontweight="bold", ha="center")
    ax.text(1.55, 1.75, "PE → KE", color=GRAY, fontsize=9.5, ha="center", rotation=-52)
    ax.text(4.5, 1.75, "KE → PE", color=GRAY, fontsize=9.5, ha="center", rotation=52)
    ax.set_xlim(-0.4, 6.6); ax.set_ylim(-0.8, 3.8); ax.set_aspect("equal")
    ax.set_title("Roller coaster (no friction)", color=NAVY, fontweight="bold")
    save(fig, "en-coaster.png")

    fig, ax = new()
    labels = ["KE", "PE", "thermal"]
    start, end = [0, 98, 0], [64, 0, 34]
    xs = np.arange(3)
    ax.bar(xs - 0.2, start, 0.38, color=RED, label="start (top): total 98 J")
    ax.bar(xs + 0.2, end, 0.38, color=NAVY, label="end (bottom): total 98 J")
    for i, (s, e) in enumerate(zip(start, end)):
        if s:
            ax.text(i - 0.2, s + 2, f"{s} J", ha="center", fontsize=9.5)
        if e:
            ax.text(i + 0.2, e + 2, f"{e} J", ha="center", fontsize=9.5)
    ax.set_xticks(xs); ax.set_xticklabels(labels)
    ax.set_ylabel("energy (J)"); ax.set_ylim(0, 128)
    for sp in ("top", "right"):
        ax.spines[sp].set_visible(False)
    ax.legend(frameon=False, fontsize=9, loc="upper right")
    ax.set_title("Energy bar chart: rough ramp", color=NAVY, fontweight="bold")
    save(fig, "en-bars.png")

    fig, ax = new()
    ax.plot([0, 4], [50, 50], color=NAVY, lw=2.5)
    ax.fill_between([0, 4], [50, 50], color=NAVY, alpha=0.2)
    ax.plot([4, 4], [0, 50], color=GRAY, ls="--", lw=1)
    ax.text(2, 24, "area = 50 N × 4 m\n= 200 J of work", ha="center", color=NAVY, fontsize=10)
    ax.set_xlim(0, 5); ax.set_ylim(0, 70)
    for sp in ("top", "right"):
        ax.spines[sp].set_visible(False)
    ax.set_xticks([0, 2, 4]); ax.set_yticks([0, 25, 50])
    ax.set_xlabel("displacement (m)"); ax.set_ylabel("force (N)")
    ax.set_title("Force vs displacement", color=NAVY, fontweight="bold")
    save(fig, "en-fd.png")

    fig, ax = new(False)
    box(ax, 0, 0, 1.2, 0.8, "sled")
    ax.plot([-2.2, 4.2], [-0.4, -0.4], color="black", lw=1)
    arrow(ax, 0.6, 0.1, 1.5, 2.6, NAVY, "F = 50 N", 0.75, 0.05)
    arrow(ax, 0.6, 0.1, 1.5, 0, GREEN)
    ax.plot([2.1, 2.1], [0.1, 2.7], color=GRAY, ls=":", lw=1)
    ax.text(2.25, 0.1, "F·cos θ = 25 N", color=GREEN, fontsize=9.5, fontweight="bold", ha="left", va="center")
    ax.text(1.02, 0.3, "60°", color=GRAY, fontsize=9.5)
    arrow(ax, -1.8, -0.95, 5.2, 0, GRAY, lw=1.5)
    ax.text(0.8, -1.3, "displacement d = 4 m   →   W = 25 N × 4 m = 100 J", ha="center", color=GRAY, fontsize=9.5)
    ax.set_xlim(-2.4, 5.0); ax.set_ylim(-1.6, 3.1); ax.set_aspect("equal")
    ax.set_title("Work by a force at an angle", color=NAVY, fontweight="bold")
    save(fig, "en-work.png")


if __name__ == "__main__":
    kin(); proj(); newt(); mom(); energy()
    print("figures written to", OUT)
