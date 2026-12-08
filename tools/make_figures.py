"""Draw the Visual Memory Aid diagrams (standard classroom diagram types only).

Usage: python3 tools/make_figures.py   -> writes PNGs to build/figures/
"""
import os
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Circle

OUT = os.path.join(os.path.dirname(__file__), "figures")
os.makedirs(OUT, exist_ok=True)
NAVY, RED, GREEN, GRAY, GOLD = "#1F3864", "#C0392B", "#2E7D32", "#666666", "#B8860B"
plt.rcParams.update({"font.size": 8, "font.family": "DejaVu Sans", "axes.spines.top": False,
                     "axes.spines.right": False, "axes.linewidth": 0.9})


def fig(w=3.3, h=2.5):
    f, ax = plt.subplots(figsize=(w, h))
    return f, ax


def save(f, name):
    f.savefig(os.path.join(OUT, name + ".png"), dpi=200, bbox_inches="tight", pad_inches=0.08)
    plt.close(f)


def arrow(ax, x, y, dx, dy, color=NAVY, lw=1.8, label=None, lx=0, ly=0, ha="center", va="center"):
    ax.annotate("", xy=(x + dx, y + dy), xytext=(x, y),
                arrowprops=dict(arrowstyle="-|>", color=color, lw=lw, mutation_scale=11,
                                shrinkA=0, shrinkB=0))
    if label:
        ax.text(x + dx + lx, y + dy + ly, label, color=color, ha=ha, va=va, fontsize=8)


def blank(ax, xlim, ylim):
    ax.set_xlim(*xlim); ax.set_ylim(*ylim); ax.set_aspect("equal"); ax.axis("off")


def graph_axes(ax, xl, yl):
    ax.set_xlabel(xl); ax.set_ylabel(yl)
    ax.tick_params(length=3, labelsize=7)


# ---------------------------------------------------------------- Kinematics
def k_pt():
    f, ax = fig()
    ax.plot([0, 4], [0, 8], color=NAVY, lw=2)
    ax.plot([4, 7], [8, 8], color=RED, lw=2)
    ax.plot([7, 10], [8, 2], color=GREEN, lw=2)
    ax.text(2.6, 2.6, "constant\nvelocity\n(+2 m/s)", color=NAVY, ha="left", va="center", fontsize=7)
    ax.text(5.5, 8.5, "at rest", color=RED, ha="center", fontsize=7)
    ax.text(8.9, 6.6, "moving\nback\n(-2 m/s)", color=GREEN, ha="left", va="center", fontsize=7)
    ax.set_xlim(0, 11.5); ax.set_ylim(0, 10)
    graph_axes(ax, "time (s)", "position (m)")
    save(f, "k_pt")


def k_vt():
    f, ax = fig()
    ax.plot([0, 4], [0, 10], color=NAVY, lw=2)
    ax.fill_between([0, 4], [0, 10], color=NAVY, alpha=0.18)
    ax.text(2.75, 2.4, "area =\n½ × 4 × 10\n= 20 m", ha="center", fontsize=7, color=NAVY)
    ax.text(1.55, 7.6, "slope = 10 / 4\n= 2.5 m/s²", ha="center", fontsize=7, color=RED)
    ax.set_xlim(0, 5); ax.set_ylim(0, 12)
    graph_axes(ax, "time (s)", "velocity (m/s)")
    save(f, "k_vt")


def k_dots():
    f, ax = fig(3.3, 1.9)
    blank(ax, (-0.5, 11), (-0.6, 3.4))
    for i in range(6):
        ax.add_patch(Circle((i * 1.9, 2.4), 0.14, color=NAVY))
    ax.text(-0.3, 3.0, "constant velocity (equal spacing)", fontsize=7, color=NAVY)
    xs = [0.38 * i * i for i in range(6)]
    for x in xs:
        ax.add_patch(Circle((x, 0.5), 0.14, color=RED))
    ax.text(-0.3, 1.1, "speeding up (spacing grows)", fontsize=7, color=RED)
    arrow(ax, 0, -0.3, 10, 0, GRAY, 1.0)
    ax.text(10.2, -0.3, "x", color=GRAY, fontsize=7, va="center")
    save(f, "k_dots")


def k_fall():
    f, ax = fig(3.3, 3.0)
    ax.set_xlim(-3.4, 6.2); ax.set_ylim(60, -8); ax.axis("off")
    ax.text(-3.3, -6, "red arrows show the velocity", color=RED, fontsize=7, va="center")
    for t in range(4):
        y = 4.9 * t * t
        ax.plot(0, y, "o", color=NAVY, ms=6)
        ax.text(-0.5, y, f"t = {t} s", ha="right", va="center", fontsize=7)
        if t == 0:
            ax.text(1.1, y - 1.5, "released from rest", ha="left", va="center", fontsize=7, color=GRAY)
        else:
            ax.text(1.1, y + 3.0, f"fallen {y:.1f} m\nv = {9.8*t:.1f} m/s",
                    ha="left", va="center", fontsize=7, color=GRAY)
        if t:
            ax.annotate("", xy=(0, y + 1.5 + 4.2 * t), xytext=(0, y + 1.5),
                        arrowprops=dict(arrowstyle="-|>", color=RED, lw=1.6, mutation_scale=9,
                                        shrinkA=0, shrinkB=0))
    save(f, "k_fall")


# --------------------------------------------------------------- Projectiles
def p_comp():
    f, ax = fig(3.3, 2.3)
    blank(ax, (-1.2, 12.5), (-1.6, 7.4))
    vx, vy = 10.39, 6.0
    arrow(ax, 0, 0, vx, vy, NAVY, 2.0)
    arrow(ax, 0, 0, vx, 0, GREEN, 1.8)
    arrow(ax, vx, 0, 0, vy, RED, 1.8)
    ax.text(4.3, 3.9, "v = 20 m/s", color=NAVY, rotation=30, ha="center", fontsize=8)
    ax.text(vx / 2, -0.9, "v_x = v·cos θ = 17.3 m/s", color=GREEN, ha="center", fontsize=7)
    ax.text(vx + 0.3, vy / 2, "v_y =\nv·sin θ\n= 10 m/s", color=RED, ha="left", va="center", fontsize=7)
    th = np.linspace(0, np.pi / 6, 20)
    ax.plot(2.6 * np.cos(th), 2.6 * np.sin(th), color=GRAY, lw=0.9)
    ax.text(3.2, 0.75, "θ = 30°", color=GRAY, fontsize=7)
    save(f, "p_comp")


def p_traj():
    f, ax = fig(3.3, 2.3)
    vx, vy, g = 15.0, 20.0, 9.8
    T = 2 * vy / g
    t = np.linspace(0, T, 80)
    ax.plot(vx * t, vy * t - 0.5 * g * t * t, color=GRAY, lw=1.1, ls="--")
    s = 0.42
    for tt in [0, T * 0.25, T * 0.5, T * 0.75, T]:
        x, y = vx * tt, vy * tt - 0.5 * g * tt * tt
        ax.plot(x, y, "o", color=NAVY, ms=4)
        arrow(ax, x, y, vx * s, 0, GREEN, 1.5)
        v = vy - g * tt
        if abs(v) > 0.5:
            arrow(ax, x, y, 0, v * s, RED, 1.5)
    ax.text(30.6, 23.4, "top: v_y = 0,\nv_x unchanged", ha="center", fontsize=7)
    ax.text(2, -9.5, "green: v_x (constant)      red: v_y (changes)", fontsize=7)
    ax.set_xlim(-2, 70); ax.set_ylim(-12, 28); ax.set_aspect("equal"); ax.axis("off")
    save(f, "p_traj")


def p_drop():
    f, ax = fig(3.3, 2.5)
    ax.set_xlim(-1.5, 9); ax.set_ylim(-0.9, 5.9); ax.axis("off")
    ax.plot([-1.5, 9], [0, 0], color=GRAY, lw=1)
    for i in range(5):
        tt = i * 0.25
        y = 4.9 - 4.9 * tt * tt
        ax.plot([0, 8 * tt], [y, y], color=GRAY, lw=0.5, ls=":")
        ax.plot(0, y, "o", color=RED, ms=5)
        ax.plot(8 * tt, y, "o", color=NAVY, ms=5)
    ax.text(0, 5.35, "dropped", color=RED, ha="center", fontsize=7)
    ax.text(3.4, 5.35, "launched horizontally", color=NAVY, ha="center", fontsize=7)
    ax.text(3.6, -0.6, "same height at every instant: they land together", ha="center", fontsize=7)
    save(f, "p_drop")


def p_angles():
    f, ax = fig(3.3, 2.2)
    v, g = 20.0, 9.8
    for ang, c in [(30, GREEN), (45, NAVY), (60, RED)]:
        a = np.radians(ang)
        T = 2 * v * np.sin(a) / g
        t = np.linspace(0, T, 80)
        x, y = v * np.cos(a) * t, v * np.sin(a) * t - 0.5 * g * t * t
        ax.plot(x, y, color=c, lw=1.8)
        k = 40
        ax.text(x[k], y[k] + 0.9, f"{ang}°", color=c, ha="center", fontsize=8)
    ax.plot([-1, 44], [0, 0], color=GRAY, lw=1)
    ax.text(35.3, -2.6, "30° and 60°\nland here", ha="center", va="top", fontsize=7, color=GRAY)
    ax.set_xlim(-1, 45); ax.set_ylim(-7.5, 18); ax.set_aspect("equal"); ax.axis("off")
    save(f, "p_angles")


# ------------------------------------------------------------- Newton's laws
def box(ax, x, y, w, h, label=None):
    ax.add_patch(Rectangle((x - w / 2, y - h / 2), w, h, fc="#D9E2F3", ec=NAVY, lw=1.2))
    if label:
        ax.text(x, y, label, ha="center", va="center", fontsize=7, color=NAVY)


def n_rest():
    f, ax = fig(3.0, 2.5)
    blank(ax, (-4, 4), (-3.6, 3.6))
    box(ax, 0, 0, 1.8, 1.0, "book")
    arrow(ax, 0, 0.5, 0, 2.2, GREEN, 2, "F_norm (table pushes up)", 0, 0.35)
    arrow(ax, 0, -0.5, 0, -2.2, RED, 2, "F_grav (Earth pulls down)", 0, -0.35)
    save(f, "n_rest")


def n_push():
    f, ax = fig(3.3, 2.5)
    blank(ax, (-4.6, 5.4), (-4.3, 3.6))
    box(ax, 0, 0, 1.8, 1.2, "10 kg")
    arrow(ax, 0, 0.6, 0, 2.0, GREEN, 1.6, "F_norm", 0, 0.3)
    arrow(ax, 0, -0.6, 0, -2.0, RED, 1.6, "F_grav", 0, -0.3)
    arrow(ax, 0.9, 0, 3.4, 0, NAVY, 2.2)
    ax.text(2.7, 0.45, "F_app = 50 N", color=NAVY, ha="center", fontsize=7)
    arrow(ax, -0.9, 0, -1.4, 0, GOLD, 2.2)
    ax.text(-2.6, 0.45, "F_frict = 20 N", color=GOLD, ha="center", fontsize=7)
    ax.text(0.4, -3.9, "F_net = 30 N right,  a = 3.0 m/s²", ha="center", fontsize=7)
    save(f, "n_push")


def n_term():
    f, ax = fig(3.0, 2.5)
    blank(ax, (-4, 4), (-3.6, 3.6))
    ax.plot(0, 0, "o", color=NAVY, ms=9)
    ax.text(0.5, 0, "skydiver", va="center", fontsize=7, color=NAVY)
    arrow(ax, 0, 0.25, 0, 2.3, GREEN, 2, "F_air", 0, 0.35)
    arrow(ax, 0, -0.25, 0, -2.3, RED, 2, "F_grav", 0, -0.35)
    ax.text(-3.8, 0, "equal arrows:\nF_net = 0\nconstant velocity", va="center", fontsize=7)
    save(f, "n_term")


def n_third():
    f, ax = fig(3.3, 2.0)
    blank(ax, (-6, 6), (-2.6, 2.6))
    box(ax, -1.9, 0, 3.6, 1.8, "truck")
    box(ax, 0.9, -0.3, 1.8, 1.2, "car")
    arrow(ax, 1.8, -0.3, 3.0, 0, RED, 2.2)
    arrow(ax, -3.7, 0.3, -2.0, 0, GREEN, 2.2)
    ax.text(3.6, -1.0, "F truck on car", color=RED, ha="center", fontsize=7)
    ax.text(-3.6, 1.35, "F car on truck", color=GREEN, ha="center", fontsize=7)
    ax.text(0, -2.2, "same size, opposite directions, different objects", ha="center", fontsize=7)
    arrow(ax, 1.8, -0.3, 3.0, 0, RED, 2.2)
    save(f, "n_third")


# ------------------------------------------------------------------ Momentum
def m_ft():
    f, ax = fig()
    t = np.linspace(0, 0.2, 200)
    F = 14000 * np.sin(np.pi * t / 0.2) ** 2
    ax.plot(t, F / 1000, color=NAVY, lw=2)
    ax.fill_between(t, F / 1000, color=NAVY, alpha=0.18)
    ax.text(0.1, 4.6, "area = impulse\n= Δp", ha="center", fontsize=8, color=NAVY)
    ax.set_xlim(0, 0.22); ax.set_ylim(0, 16)
    graph_axes(ax, "time (s)", "force (kN)")
    save(f, "m_ft")


def m_soft():
    f, ax = fig()
    ax.fill_between([0, 0.02], [10, 10], color=RED, alpha=0.35)
    ax.plot([0, 0, 0.02, 0.02], [0, 10, 10, 0], color=RED, lw=1.6)
    ax.fill_between([0.06, 0.26], [1, 1], color=GREEN, alpha=0.35)
    ax.plot([0.06, 0.06, 0.26, 0.26], [0, 1, 1, 0], color=GREEN, lw=1.6)
    ax.text(0.03, 9.2, "hard stop:\nshort time, large force", color=RED, fontsize=7, va="top")
    ax.text(0.16, 1.5, "soft stop: long time, small force", color=GREEN, fontsize=7, ha="center")
    ax.text(0.16, 4.6, "same area\n(same impulse)", fontsize=7, ha="center")
    ax.set_xlim(0, 0.3); ax.set_ylim(0, 11.5)
    ax.set_xticks([]); ax.set_yticks([])
    graph_axes(ax, "time", "force")
    save(f, "m_soft")


def m_stick():
    f, ax = fig(3.3, 2.5)
    blank(ax, (-0.5, 10.5), (-1.0, 6.6))
    ax.text(0, 6.0, "BEFORE", fontsize=7, color=GRAY)
    ax.plot([-0.3, 10.3], [3.7, 3.7], color=GRAY, lw=0.8)
    box(ax, 1.6, 4.3, 2.0, 1.1, "2.0 kg")
    arrow(ax, 2.7, 4.3, 2.1, 0, RED, 2)
    ax.text(3.7, 4.85, "3.0 m/s", color=RED, ha="center", fontsize=7)
    box(ax, 7.4, 4.2, 1.8, 0.9, "1.0 kg")
    ax.text(7.4, 5.0, "at rest", ha="center", fontsize=7, color=GRAY)
    ax.text(0, 2.4, "AFTER", fontsize=7, color=GRAY)
    ax.plot([-0.3, 10.3], [0.1, 0.1], color=GRAY, lw=0.8)
    box(ax, 4.0, 0.7, 2.0, 1.1, "2.0 kg")
    box(ax, 5.9, 0.6, 1.8, 0.9, "1.0 kg")
    arrow(ax, 6.9, 0.7, 1.4, 0, RED, 2)
    ax.text(7.7, 1.25, "2.0 m/s", color=RED, ha="center", fontsize=7)
    ax.text(5, -0.7, "p before = 6.0 kg·m/s = p after", ha="center", fontsize=7)
    save(f, "m_stick")


def m_recoil():
    f, ax = fig(3.3, 2.5)
    blank(ax, (-0.5, 10.5), (-1.0, 6.6))
    ax.text(0, 6.0, "BEFORE (at rest, p = 0)", fontsize=7, color=GRAY)
    ax.plot([-0.3, 10.3], [3.7, 3.7], color=GRAY, lw=0.8)
    box(ax, 4.3, 4.35, 1.5, 1.2, "60 kg")
    box(ax, 5.85, 4.25, 1.5, 1.0, "40 kg")
    ax.text(0, 2.4, "AFTER", fontsize=7, color=GRAY)
    ax.plot([-0.3, 10.3], [0.1, 0.1], color=GRAY, lw=0.8)
    box(ax, 3.4, 0.75, 1.5, 1.2, "60 kg")
    box(ax, 6.6, 0.65, 1.5, 1.0, "40 kg")
    arrow(ax, 2.6, 0.75, -1.4, 0, GREEN, 2)
    arrow(ax, 7.4, 0.65, 2.1, 0, RED, 2)
    ax.text(1.7, 1.3, "2.0 m/s", color=GREEN, ha="center", fontsize=7)
    ax.text(8.4, 1.2, "3.0 m/s", color=RED, ha="center", fontsize=7)
    ax.text(5, -0.7, "60 × (-2.0) + 40 × (+3.0) = 0", ha="center", fontsize=7)
    save(f, "m_recoil")


# -------------------------------------------------------------------- Energy
def e_work():
    f, ax = fig(3.3, 2.2)
    blank(ax, (-1.5, 10.5), (-2.2, 4.4))
    ax.plot([-1.5, 10.5], [-0.6, -0.6], color=GRAY, lw=1)
    box(ax, 0.6, 0, 1.8, 1.2, "sled")
    arrow(ax, 1.5, 0.2, 3.0, 3.0 * np.tan(np.radians(60)) * 0.42, NAVY, 2)
    ax.text(3.2, 3.9, "F = 100 N", color=NAVY, fontsize=7, ha="center")
    arrow(ax, 1.5, 0.2, 3.0, 0, GREEN, 1.6)
    ax.text(5.6, 0.75, "F·cos θ = 50 N\n(does the work)", color=GREEN, fontsize=7, ha="center")
    ax.text(2.25, 0.42, "θ", color=GRAY, fontsize=7)
    arrow(ax, 0.6, -1.4, 7.5, 0, RED, 1.6)
    ax.text(4.4, -1.95, "displacement d = 5.0 m", color=RED, fontsize=7, ha="center")
    save(f, "e_work")


def e_fd():
    f, ax = fig()
    ax.plot([0, 4], [50, 50], color=NAVY, lw=2)
    ax.plot([4, 4], [50, 0], color=NAVY, lw=1, ls=":")
    ax.fill_between([0, 4], [50, 50], color=NAVY, alpha=0.18)
    ax.text(2, 23, "area = 50 N × 4.0 m\n= 200 J of work", ha="center", fontsize=8, color=NAVY)
    ax.set_xlim(0, 5); ax.set_ylim(0, 65)
    graph_axes(ax, "displacement (m)", "force (N)")
    save(f, "e_fd")


def bars(name, groups, labels, colors, note):
    f, ax = fig(3.3, 2.5)
    n = len(labels)
    w = 0.8 / n
    for gi, (gname, vals) in enumerate(groups):
        for i, v in enumerate(vals):
            ax.bar(gi + i * w - 0.4 + w / 2, v, w * 0.9, color=colors[i],
                   label=labels[i] if gi == 0 else None)
    ax.set_xticks(range(len(groups)))
    ax.set_xticklabels([g[0] for g in groups], fontsize=7)
    ax.set_ylabel("energy (J)")
    ax.tick_params(length=3, labelsize=7)
    ax.legend(fontsize=6.5, frameon=False, loc="upper center", ncol=n, bbox_to_anchor=(0.5, 1.16))
    ax.set_xlabel(note, fontsize=7)
    save(f, name)


def e_bars():
    bars("e_bars", [("top of hill", [98, 0]), ("halfway down", [49, 49]), ("bottom", [0, 98])],
         ["PE", "KE"], [NAVY, RED], "total = 98 J at every point")


def e_therm():
    bars("e_therm", [("start (top)", [98, 0, 0]), ("end (bottom)", [0, 64, 34])],
         ["PE", "KE", "thermal"], [NAVY, RED, GOLD], "98 J = 64 J + 34 J")


if __name__ == "__main__":
    for fn in [k_pt, k_vt, k_dots, k_fall, p_comp, p_traj, p_drop, p_angles, n_rest, n_push,
               n_term, n_third, m_ft, m_soft, m_stick, m_recoil, e_work, e_fd, e_bars, e_therm]:
        fn()
    print("figures written to", OUT)
