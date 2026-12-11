"""Draws the Visual Memory Aid diagrams for every unit (PNG, 200 dpi).

Usage: python3 tools/diagrams.py
Output: units/<unit>/images/*.png
Only standard classroom diagram types are used: motion graphs, motion maps,
free-body diagrams, vector sketches, before/after diagrams and energy bar charts.
"""
import os
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Circle

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "units")
NAVY, RED, GREEN, ORANGE, PURPLE, GREY = "#1F3864", "#C0392B", "#2E7D32", "#D9822B", "#5B2C83", "#666666"
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 8, "axes.spines.top": False,
                     "axes.spines.right": False, "axes.edgecolor": "#333333"})


def new(w=3.6, h=2.6):
    fig, ax = plt.subplots(figsize=(w, h))
    return fig, ax


def save(fig, unit, name):
    out = os.path.join(ROOT, unit, "images")
    os.makedirs(out, exist_ok=True)
    fig.savefig(os.path.join(out, name), dpi=200, bbox_inches="tight", pad_inches=0.08, facecolor="white")
    plt.close(fig)


def arrow(ax, x, y, dx, dy, color=NAVY, lw=2.0):
    ax.annotate("", xy=(x + dx, y + dy), xytext=(x, y),
                arrowprops=dict(arrowstyle="-|>", color=color, lw=lw, shrinkA=0, shrinkB=0, mutation_scale=11))


def blank(ax, xlim, ylim):
    ax.set_xlim(*xlim); ax.set_ylim(*ylim); ax.set_aspect("equal"); ax.axis("off")


def ground(ax, x0, x1, y=0):
    ax.plot([x0, x1], [y, y], color="#333333", lw=1.2)


# ---------------------------------------------------------------- Kinematics
def kinematics():
    u = "01-kinematics"
    fig, ax = new()
    t = np.array([0, 4])
    ax.plot(t, 3 * t, color=RED, lw=2); ax.text(2.9, 10.2, "fast\n(steep)", color=RED, ha="right")
    ax.plot(t, 1 * t, color=NAVY, lw=2); ax.text(3.4, 2.0, "slow", color=NAVY)
    ax.plot(t, [6, 6], color=GREEN, lw=2); ax.text(0.15, 6.5, "at rest (flat)", color=GREEN)
    ax.set_xlabel("time (s)"); ax.set_ylabel("position (m)"); ax.set_xlim(0, 4.2); ax.set_ylim(0, 13)
    ax.set_title("Position-time graph", fontsize=9, color=NAVY)
    save(fig, u, "kin-pt.png")

    fig, ax = new()
    ax.fill_between([0, 4], [0, 12], color="#D9E2F3")
    ax.plot([0, 4], [0, 12], color=NAVY, lw=2)
    ax.text(2.75, 3.0, "area = ½(4.0)(12)\n= 24 m", ha="center", color=NAVY)
    ax.text(0.2, 10.6, "slope = 12 ÷ 4.0\n= 3.0 m/s²", color=RED)
    ax.set_xlabel("time (s)"); ax.set_ylabel("velocity (m/s)"); ax.set_xlim(0, 4.3); ax.set_ylim(0, 13.5)
    ax.set_title("Velocity-time graph", fontsize=9, color=NAVY)
    save(fig, u, "kin-vt.png")

    fig, ax = new(3.6, 2.0)
    blank(ax, (-0.6, 10.6), (-0.6, 3.6))
    for x in np.arange(0, 10.1, 2):
        ax.add_patch(Circle((x, 2.5), 0.16, color=NAVY))
    ax.text(-0.3, 3.15, "Constant velocity: equal spacing", color=NAVY, fontsize=8)
    for i in range(5):
        ax.add_patch(Circle((0.625 * i * i, 0.6), 0.16, color=RED))
    ax.text(-0.3, 1.25, "Speeding up: spacing grows", color=RED, fontsize=8)
    arrow(ax, 7.2, -0.25, 2.6, 0, GREY, 1.2); ax.text(7.0, -0.25, "direction of motion", ha="right", va="center", color=GREY, fontsize=7)
    save(fig, u, "kin-dots.png")

    fig, ax = new(2.9, 2.9)
    ax.set_xlim(-7.5, 5.2); ax.set_ylim(-48, 5); ax.axis("off")
    for tt in range(0, 4):
        d = 4.9 * tt * tt
        ax.plot([0], [-d], "o", color=NAVY, ms=7)
        ax.text(0.7, -d, f"t = {tt} s   v = {9.8 * tt:.1f} m/s", va="center", fontsize=7)
        ax.text(-0.7, -d, f"{d:.1f} m", va="center", ha="right", fontsize=7, color=GREY)
    arrow(ax, -3.6, -22, 0, -14, RED, 1.6); ax.text(-4.0, -29, "a = 9.8 m/s²\ndown", color=RED, fontsize=7, ha="right", va="center")
    save(fig, u, "kin-fall.png")


# ---------------------------------------------------------------- Projectile
def projectile():
    u = "02-projectile-motion"
    fig, ax = new(3.4, 2.4)
    blank(ax, (-1.5, 21), (-2.6, 13))
    vx, vy = 17.3, 10.0
    arrow(ax, 0, 0, vx, vy, NAVY, 2.2); arrow(ax, 0, 0, vx, 0, GREEN, 2.0); arrow(ax, vx, 0, 0, vy, RED, 2.0)
    ax.text(6.3, 6.4, "v = 20 m/s", color=NAVY, rotation=30, ha="center")
    ax.text(8.6, -1.9, r"$v_x$ = v cos θ = 17.3 m/s", color=GREEN, ha="center")
    ax.text(17.9, 5.0, r"$v_y$ = v sin θ" + "\n= 10.0 m/s", color=RED, fontsize=7)
    ax.text(4.2, 0.6, "30°", color=NAVY)
    save(fig, u, "proj-comp.png")

    fig, ax = new(3.8, 2.3)
    g, v0x, v0y = 9.8, 17.3, 10.0
    T = 2 * v0y / g
    tt = np.linspace(0, T, 100)
    ax.plot(v0x * tt, v0y * tt - 0.5 * g * tt**2, color=GREY, lw=1.2, ls="--")
    s = 0.33
    for t in [0, T / 4, T / 2, 3 * T / 4, T]:
        x, y = v0x * t, v0y * t - 0.5 * g * t * t
        vy = v0y - g * t
        ax.add_patch(Circle((x, y), 0.45, color=NAVY, zorder=3))
        arrow(ax, x, y, v0x * s, 0, GREEN, 1.8)
        if abs(vy) > 0.1:
            arrow(ax, x, y, 0, vy * s, RED, 1.8)
    ax.text(17.6, 6.3, r"top: $v_y$ = 0", ha="center", color=RED, fontsize=7)
    ax.text(20, -5.6, r"green = $v_x$ (never changes)     red = $v_y$ (changes)", fontsize=7, color="#333333", ha="center")
    ground(ax, -1, 43); blank(ax, (-2, 44), (-7, 8))
    save(fig, u, "proj-path.png")

    fig, ax = new(3.2, 2.6)
    blank(ax, (-3, 14), (-1.5, 13.5))
    ax.add_patch(Rectangle((-3, 0), 3, 11.2, color="#DDDDDD"))
    for t in [0, 0.5, 1.0, 1.5]:
        y = 11.6 - 4.9 * t * t
        ax.plot([0.9, 8 * t + 2.6], [y, y], color="#BBBBBB", lw=0.8, ls=":")
        ax.add_patch(Circle((0.9, y), 0.42, color=RED, zorder=3))
        ax.add_patch(Circle((8 * t + 2.6, y), 0.42, color=NAVY, zorder=3))
    ax.text(0.9, 12.6, "dropped", color=RED, ha="center", fontsize=7)
    ax.text(8.6, 12.6, "launched horizontally", color=NAVY, ha="center", fontsize=7)
    ground(ax, -3, 14)
    ax.text(5.5, -1.2, "same height at the same time", ha="center", fontsize=7, color="#333333")
    save(fig, u, "proj-drop.png")

    fig, ax = new(3.8, 2.3)
    v, g = 20.0, 9.8
    for ang, col in [(30, GREEN), (45, NAVY), (60, RED)]:
        th = np.radians(ang); T = 2 * v * np.sin(th) / g; tt = np.linspace(0, T, 100)
        ax.plot(v * np.cos(th) * tt, v * np.sin(th) * tt - 0.5 * g * tt**2, color=col, lw=1.8)
    ax.text(17.7, 16.0, "60°", color=RED, ha="center"); ax.text(20.4, 10.8, "45°", color=NAVY, ha="center")
    ax.text(17.7, 5.6, "30°", color=GREEN, ha="center")
    ax.plot([35.3], [0], "o", color="#333333", ms=4); ax.plot([40.8], [0], "o", color=NAVY, ms=4)
    ax.text(33.6, -3.4, "30° and 60°", ha="center", fontsize=7); ax.text(41.6, -3.4, "45°", ha="center", fontsize=7, color=NAVY)
    ground(ax, -1, 44); blank(ax, (-2, 45), (-5, 18.5))
    save(fig, u, "proj-angle.png")


# ---------------------------------------------------------------- Newton
def fbd(ax, forces, box=1.0, label=None):
    """forces: list of (dx, dy, text, color, (tx, ty))"""
    ax.add_patch(Rectangle((-box / 2, -box / 2), box, box, facecolor="#D9E2F3", edgecolor=NAVY, lw=1.2))
    if label:
        ax.text(0, 0, label, ha="center", va="center", fontsize=7, color=NAVY)
    for dx, dy, text, col, (tx, ty) in forces:
        sx = np.sign(dx) * box / 2 if dx else 0
        sy = np.sign(dy) * box / 2 if dy else 0
        arrow(ax, sx, sy, dx, dy, col, 2.0)
        ax.text(tx, ty, text, color=col, ha="center", va="center", fontsize=7.5)


def newton():
    u = "03-newtons-laws"
    fig, ax = new(2.8, 2.7)
    blank(ax, (-3.2, 3.2), (-3.0, 3.0))
    fbd(ax, [(0, 1.8, r"$F_{norm}$ = 20 N", RED, (1.55, 1.6)), (0, -1.8, r"$F_{grav}$ = 20 N", NAVY, (1.55, -1.6))], label="book")
    save(fig, u, "newt-balanced.png")

    fig, ax = new(3.6, 2.7)
    blank(ax, (-3.2, 4.6), (-3.0, 3.0))
    fbd(ax, [(0, 1.5, r"$F_{norm}$", RED, (0.8, 1.6)), (0, -1.5, r"$F_{grav}$", NAVY, (0.8, -1.6)),
             (3.0, 0, r"$F_{app}$ = 30 N", GREEN, (2.3, 0.5)), (-1.0, 0, r"$F_{frict}$ = 10 N", ORANGE, (-1.9, 0.5))], label="5.0 kg")
    arrow(ax, 0.6, -2.6, 2.0, 0, PURPLE, 1.6); ax.text(0.4, -2.6, "a = 4.0 m/s²", color=PURPLE, ha="right", va="center", fontsize=7.5)
    save(fig, u, "newt-unbalanced.png")

    fig, ax = new(3.8, 2.0)
    blank(ax, (-5.2, 5.2), (-1.9, 2.4))
    ax.add_patch(Rectangle((-4.4, -0.8), 4.4, 1.9, facecolor="#D9E2F3", edgecolor=NAVY, lw=1.2)); ax.text(-2.2, 0.15, "truck", ha="center", va="center", color=NAVY)
    ax.add_patch(Rectangle((0, -0.8), 1.8, 1.0, facecolor="#FDE9D9", edgecolor=ORANGE, lw=1.2)); ax.text(0.9, -0.3, "car", ha="center", va="center", color=ORANGE)
    arrow(ax, 0.9, 0.75, 2.4, 0, RED, 2.0); ax.text(3.2, 1.3, "force of truck\non car", color=RED, ha="center", fontsize=7)
    arrow(ax, -2.2, 1.45, -2.4, 0, RED, 2.0); ax.text(-1.5, 1.95, "force of car on truck", color=RED, ha="center", fontsize=7)
    ground(ax, -5.2, 5.2, -0.8)
    ax.text(0, -1.5, "equal size, opposite direction, different objects", ha="center", fontsize=7, color="#333333")
    save(fig, u, "newt-third.png")

    fig, ax = new(2.8, 2.7)
    blank(ax, (-3.2, 3.2), (-3.0, 3.0))
    fbd(ax, [(0, 1.8, r"$F_{air}$ = 784 N", RED, (1.55, 1.6)), (0, -1.8, r"$F_{grav}$ = 784 N", NAVY, (1.6, -1.6))], label="sky-\ndiver")
    ax.text(-1.9, 0, "constant\nspeed", ha="center", va="center", fontsize=7, color=PURPLE)
    save(fig, u, "newt-terminal.png")


# ---------------------------------------------------------------- Momentum
def cart(ax, x, y, w, text, col=NAVY, fill="#D9E2F3"):
    ax.add_patch(Rectangle((x, y + 0.25), w, 0.8, facecolor=fill, edgecolor=col, lw=1.2))
    for cx in (x + 0.25 * w, x + 0.75 * w):
        ax.add_patch(Circle((cx, y + 0.15), 0.15, color="#333333"))
    ax.text(x + w / 2, y + 0.65, text, ha="center", va="center", fontsize=7, color=col)


def momentum():
    u = "04-momentum"
    fig, ax = new()
    ax.fill_between([0.2, 0.2, 0.5, 0.5], [0, 8, 8, 0], color="#F5C6C0"); ax.plot([0.2, 0.2, 0.5, 0.5], [0, 8, 8, 0], color=RED, lw=1.8)
    ax.fill_between([1.2, 1.2, 3.6, 3.6], [0, 1, 1, 0], color="#D9E2F3"); ax.plot([1.2, 1.2, 3.6, 3.6], [0, 1, 1, 0], color=NAVY, lw=1.8)
    ax.text(0.62, 6.6, "hard surface:\nshort time, big force", color=RED, fontsize=7)
    ax.text(2.4, 1.6, "airbag: long time, small force", color=NAVY, fontsize=7, ha="center")
    ax.text(2.4, 4.0, "same area = same impulse", fontsize=7.5, ha="center", color="#333333")
    ax.set_xlabel("time"); ax.set_ylabel("force"); ax.set_xticks([]); ax.set_yticks([]); ax.set_xlim(0, 4); ax.set_ylim(0, 9.2)
    ax.set_title("Force-time graph", fontsize=9, color=NAVY)
    save(fig, u, "mom-ft.png")

    fig, ax = new(3.8, 2.5)
    blank(ax, (-0.4, 9.4), (-0.5, 5.6))
    ax.text(-0.3, 5.1, "BEFORE", fontsize=7.5, color=GREY, weight="bold"); ground(ax, -0.3, 9.3, 3.1)
    cart(ax, 0.6, 3.1, 1.8, "2.0 kg"); arrow(ax, 2.5, 3.75, 1.5, 0, RED, 1.8); ax.text(3.25, 4.2, "3.0 m/s", color=RED, ha="center", fontsize=7)
    cart(ax, 6.0, 3.1, 1.2, "1.0 kg", ORANGE, "#FDE9D9"); ax.text(6.6, 4.55, "at rest", color=ORANGE, ha="center", fontsize=7)
    ax.text(-0.3, 2.2, "AFTER", fontsize=7.5, color=GREY, weight="bold"); ground(ax, -0.3, 9.3, 0.2)
    cart(ax, 3.4, 0.2, 1.8, "2.0 kg"); cart(ax, 5.2, 0.2, 1.2, "1.0 kg", ORANGE, "#FDE9D9")
    arrow(ax, 6.5, 0.85, 1.0, 0, RED, 1.8); ax.text(7.0, 1.3, "2.0 m/s", color=RED, ha="center", fontsize=7)
    ax.text(4.5, -0.35, "6.0 kg·m/s before = 6.0 kg·m/s after", ha="center", fontsize=7, color="#333333")
    save(fig, u, "mom-stick.png")

    fig, ax = new(3.8, 2.5)
    blank(ax, (-0.4, 9.4), (-0.5, 5.6))
    ax.text(-0.3, 5.1, "BEFORE (at rest)", fontsize=7.5, color=GREY, weight="bold"); ground(ax, -0.3, 9.3, 3.1)
    cart(ax, 3.0, 3.1, 1.6, "60 kg"); cart(ax, 4.6, 3.1, 1.3, "40 kg", ORANGE, "#FDE9D9")
    ax.text(-0.3, 2.2, "AFTER", fontsize=7.5, color=GREY, weight="bold"); ground(ax, -0.3, 9.3, 0.2)
    cart(ax, 1.6, 0.2, 1.6, "60 kg"); arrow(ax, 1.5, 0.85, -1.0, 0, RED, 1.8); ax.text(0.9, 1.3, "2.0 m/s", color=RED, ha="center", fontsize=7)
    cart(ax, 5.8, 0.2, 1.3, "40 kg", ORANGE, "#FDE9D9"); arrow(ax, 7.2, 0.85, 1.5, 0, RED, 1.8); ax.text(8.0, 1.3, "3.0 m/s", color=RED, ha="center", fontsize=7)
    ax.text(4.5, -0.35, "−120 kg·m/s + 120 kg·m/s = 0", ha="center", fontsize=7, color="#333333")
    save(fig, u, "mom-explode.png")

    fig, ax = new(3.4, 2.5)
    blank(ax, (-0.6, 8.6), (-0.6, 5.2))
    ax.add_patch(Rectangle((7.4, 0), 0.6, 5.0, color="#BBBBBB"))
    ax.text(-0.5, 4.7, "BEFORE", fontsize=7.5, color=GREY, weight="bold")
    ax.add_patch(Circle((3.4, 3.7), 0.35, color=NAVY)); arrow(ax, 3.9, 3.7, 2.4, 0, RED, 1.8); ax.text(5.1, 4.2, "+8.0 m/s", color=RED, ha="center", fontsize=7)
    ax.text(-0.5, 2.3, "AFTER", fontsize=7.5, color=GREY, weight="bold")
    ax.add_patch(Circle((5.6, 1.3), 0.35, color=NAVY)); arrow(ax, 5.1, 1.3, -1.8, 0, RED, 1.8); ax.text(4.2, 1.8, "−6.0 m/s", color=RED, ha="center", fontsize=7)
    ax.text(3.6, -0.3, "Δv = −6.0 − (+8.0) = −14 m/s", ha="center", fontsize=7.5, color="#333333")
    save(fig, u, "mom-bounce.png")


# ---------------------------------------------------------------- Energy
def bars(ax, groups, title, ymax):
    """groups: list of (label, [(name, value, color)])"""
    x = 0; ticks = []; names = []
    for label, items in groups:
        start = x
        for name, val, col in items:
            ax.bar(x, val, width=0.8, color=col, edgecolor="#333333", lw=0.6)
            ticks.append(x); names.append(name); x += 1
        ax.text((start + x - 1) / 2, ymax * 1.08, label, ha="center", fontsize=7.5, color=NAVY, weight="bold")
        x += 0.8
    ax.set_xticks(ticks); ax.set_xticklabels(names, fontsize=7); ax.set_ylim(0, ymax * 1.2)
    ax.set_ylabel("energy (J)"); ax.set_title(title, fontsize=9, color=NAVY, pad=10)


def energy():
    u = "05-work-and-energy"
    fig, ax = new(3.8, 2.6)
    bars(ax, [("top of hill", [("KE", 0, GREEN), ("PE", 100, NAVY), ("total", 100, GREY)]),
              ("halfway", [("KE", 50, GREEN), ("PE", 50, NAVY), ("total", 100, GREY)]),
              ("bottom", [("KE", 100, GREEN), ("PE", 0, NAVY), ("total", 100, GREY)])], "Energy bar charts (no friction)", 100)
    save(fig, u, "en-bars.png")

    fig, ax = new()
    ax.fill_between([0, 4], [50, 50], color="#D9E2F3"); ax.plot([0, 4], [50, 50], color=NAVY, lw=2); ax.plot([4, 4], [0, 50], color=NAVY, lw=1, ls="--")
    ax.text(2, 25, "area = work\n(50 N)(4.0 m) = 200 J", ha="center", va="center", color=NAVY)
    ax.set_xlabel("displacement (m)"); ax.set_ylabel("force (N)"); ax.set_xlim(0, 5); ax.set_ylim(0, 65)
    ax.set_title("Force-displacement graph", fontsize=9, color=NAVY)
    save(fig, u, "en-fd.png")

    fig, ax = new()
    v = np.linspace(0, 22, 100)
    ax.plot(v, 0.5 * 1000 * v**2 / 1000, color=NAVY, lw=2)
    for vv in (10, 20):
        ke = 0.5 * 1000 * vv * vv / 1000
        ax.plot([vv, vv], [0, ke], color=GREY, lw=0.8, ls=":"); ax.plot([0, vv], [ke, ke], color=GREY, lw=0.8, ls=":")
        ax.plot([vv], [ke], "o", color=RED, ms=4)
    ax.text(10.6, 40, "50 kJ", color=RED, fontsize=7.5); ax.text(15.2, 204, "200 kJ", color=RED, fontsize=7.5)
    ax.set_xlabel("speed (m/s)"); ax.set_ylabel("kinetic energy (kJ)"); ax.set_xlim(0, 23); ax.set_ylim(0, 250); ax.set_xticks([0, 10, 20])
    ax.set_title("Kinetic energy of a 1000 kg car", fontsize=9, color=NAVY)
    save(fig, u, "en-ke.png")

    fig, ax = new(3.6, 2.6)
    bars(ax, [("top of ramp", [("KE", 0, GREEN), ("PE", 98, NAVY), ("thermal", 0, ORANGE)]),
              ("bottom of ramp", [("KE", 80, GREEN), ("PE", 0, NAVY), ("thermal", 18, ORANGE)])], "Energy bar charts (with friction)", 100)
    ax.text(5.8, 24, "18 J", ha="center", fontsize=7, color=ORANGE); ax.text(3.8, 86, "80 J", ha="center", fontsize=7, color=GREEN)
    save(fig, u, "en-friction.png")


if __name__ == "__main__":
    kinematics(); projectile(); newton(); momentum(); energy()
    print("diagrams written")
