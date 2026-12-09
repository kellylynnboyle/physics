"""Draws the Visual Memory Aid diagrams for every unit (PNG, 200 dpi).

Run from the repo root:  python3 tools/figures.py
Only standard classroom diagram types are used: motion graphs, motion maps,
free-body diagrams, before/after collision diagrams, and energy bar charts.
"""
import os
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Circle

NAVY, RED, GREEN, GRAY, GOLD = "#1F3864", "#C0392B", "#2E7D32", "#666666", "#B7791F"
ROOT = os.path.join(os.path.dirname(__file__), "..", "units")
plt.rcParams.update({"font.size": 10, "font.family": "DejaVu Sans", "axes.spines.top": False,
                     "axes.spines.right": False, "axes.edgecolor": "#333333"})


def save(fig, unit, name):
    d = os.path.join(ROOT, unit, "figures")
    os.makedirs(d, exist_ok=True)
    fig.savefig(os.path.join(d, name), dpi=200, bbox_inches="tight", facecolor="white")
    plt.close(fig)


def new(w=4.2, h=3.0, n=1):
    fig, ax = plt.subplots(1, n, figsize=(w, h))
    return fig, ax


def graph_axes(ax, xl, yl):
    ax.set_xlabel(xl); ax.set_ylabel(yl)
    ax.set_xticks([]); ax.set_yticks([])


def blank(ax, xlim, ylim):
    ax.set_xlim(*xlim); ax.set_ylim(*ylim); ax.set_aspect("equal"); ax.axis("off")


def arrow(ax, x, y, dx, dy, color=NAVY, label=None, lx=0, ly=0, lw=2.2, **kw):
    ax.annotate("", xy=(x + dx, y + dy), xytext=(x, y),
                arrowprops=dict(arrowstyle="-|>", color=color, lw=lw, mutation_scale=14, shrinkA=0, shrinkB=0))
    if label:
        ax.text(x + dx + lx, y + dy + ly, label, color=color, ha=kw.get("ha", "center"), va=kw.get("va", "center"), fontsize=kw.get("fs", 10))


# ---------------------------------------------------------------- Unit 1
def kinematics():
    u = "01-kinematics"
    fig, axs = new(6.0, 2.4, 3)
    t = np.linspace(0, 4, 50)
    for ax, y, title in zip(axs, [np.full_like(t, 2.0), 0.9 * t + 0.3, 0.25 * t ** 2 + 0.2],
                            ["At rest\n(slope = 0)", "Constant velocity\n(constant slope)", "Speeding up\n(slope increasing)"]):
        ax.plot(t, y, color=NAVY, lw=2.5); ax.set_ylim(0, 4.6); ax.set_title(title, fontsize=9)
        graph_axes(ax, "time", "position")
    fig.tight_layout(); save(fig, u, "xt.png")

    fig, ax = new()
    tt = [0, 4, 10]; vv = [0, 12, 12]
    ax.plot(tt, vv, color=NAVY, lw=2.5); ax.fill_between(tt, vv, color=NAVY, alpha=0.15)
    ax.set_xlabel("time (s)"); ax.set_ylabel("velocity (m/s)"); ax.set_xlim(0, 10.5); ax.set_ylim(0, 15)
    ax.set_xticks([0, 2, 4, 6, 8, 10]); ax.set_yticks([0, 4, 8, 12])
    ax.text(0.3, 8.3, "slope = a\n= 3.0 m/s²", color=RED, fontsize=9)
    ax.text(6.9, 5, "area = Δx\n24 + 72 = 96 m", ha="center", color=NAVY, fontsize=9)
    ax.plot([4, 4], [0, 12], color=NAVY, lw=0.8, ls="--")
    save(fig, u, "vt.png")

    fig, ax = new(4.2, 2.2)
    rows = [("constant velocity", [0, 1, 2, 3, 4, 5], 2.2), ("speeding up", [0, 0.25, 1, 2.25, 4, 5.6], 1.2),
            ("slowing down", [0, 1.6, 2.95, 4.0, 4.75, 5.2], 0.2)]
    for label, xs, y in rows:
        ax.plot(xs, [y] * len(xs), "o", color=NAVY, ms=7)
        ax.text(-0.3, y + 0.38, label, fontsize=9, color=GRAY)
    ax.set_xlim(-0.5, 6.2); ax.set_ylim(-0.3, 3.0); ax.axis("off")
    arrow(ax, 0, -0.25, 5.6, 0, color=GRAY, lw=1.2); ax.text(5.8, -0.25, "x", color=GRAY, va="center")
    save(fig, u, "motionmap.png")

    fig, ax = new(4.2, 3.2)
    ts = [0, 1, 2, 3, 4]; hs = [19.6 * t - 4.9 * t * t for t in ts]; vs = [19.6 - 9.8 * t for t in ts]
    xs = [0.6, 1.3, 2.0, 2.7, 3.4]
    for x, h, v, t in zip(xs, hs, vs, ts):
        ax.plot(x, h, "o", color=NAVY, ms=9)
        if abs(v) > 0.1:
            arrow(ax, x, h, 0, v * 0.35, color=RED, lw=1.8)
        ax.text(x + 0.12, h + (1.2 if v >= 0 else -1.6) + (0 if abs(v) > 0.1 else 0.6),
                f"t = {t} s\nv = {v:+.1f}" if abs(v) > 0.1 else f"t = {t} s\nv = 0", fontsize=7.5, va="center", ha="left")
    ax.set_xlim(0, 4.4); ax.set_ylim(-9, 29); ax.set_ylabel("height (m)"); ax.set_xticks([])
    ax.spines["bottom"].set_visible(False); ax.axhline(0, color=GRAY, lw=0.8)
    ax.text(2.2, 26.5, "velocity changes by 9.8 m/s each second", fontsize=8, ha="center", color=RED)
    save(fig, u, "freefall.png")


# ---------------------------------------------------------------- Unit 2
def projectile():
    u = "02-projectile-motion"
    fig, ax = new(4.2, 2.8)
    blank(ax, (-0.6, 5.6), (-0.9, 3.6))
    arrow(ax, 0, 0, 4.33, 2.5, color=NAVY, label="v", lx=-2.4, ly=-0.85)
    arrow(ax, 0, 0, 4.33, 0, color=GREEN, label=r"$v_x = v\,\cos\theta$", lx=-2.1, ly=-0.45)
    arrow(ax, 4.33, 0, 0, 2.5, color=RED, label=r"$v_y = v\,\sin\theta$", lx=0.12, ly=-1.25, ha="left")
    th = np.linspace(0, np.pi / 6, 20); ax.plot(1.2 * np.cos(th), 1.2 * np.sin(th), color=GRAY, lw=1)
    ax.text(1.45, 0.33, "θ", color=GRAY)
    ax.set_xlim(-0.6, 7.4)
    save(fig, u, "components.png")

    fig, ax = new(4.6, 2.6)
    vx, vy, g = 17.3, 10.0, 9.8
    T = 2 * vy / g; t = np.linspace(0, T, 80)
    ax.plot(vx * t, vy * t - 0.5 * g * t * t, color=GRAY, lw=1.5, ls="--")
    for tt in [0, T / 4, T / 2, 3 * T / 4, T]:
        x, y, v = vx * tt, vy * tt - 0.5 * g * tt * tt, vy - g * tt
        ax.plot(x, y, "o", color=NAVY, ms=7)
        arrow(ax, x, y, 5.0, 0, color=GREEN, lw=1.8)
        if abs(v) > 0.1:
            arrow(ax, x, y, 0, v * 0.3, color=RED, lw=1.8)
    ax.text(17.6, 6.3, r"top: $v_y = 0$", ha="center", fontsize=9)
    ax.text(1, -2.6, r"green: $v_x$ (constant)", color=GREEN, fontsize=8.5)
    ax.text(22, -2.6, r"red: $v_y$ (changes)", color=RED, fontsize=8.5)
    ax.set_xlim(-1, 42); ax.set_ylim(-3.6, 7.5); ax.axis("off"); ax.plot([-1, 42], [0, 0], color=GRAY, lw=0.8)
    save(fig, u, "trajectory.png")

    fig, ax = new(4.2, 3.0)
    ts = np.arange(0, 5) * 0.1
    for i, tt in enumerate(ts):
        y = 1.25 - 4.9 * tt * tt
        ax.plot([0.2, 3.9], [y, y], color="#BBBBBB", lw=0.7, ls=":")
        ax.plot(0.2, y, "o", color=RED, ms=8); ax.plot(0.6 + 8 * tt, y, "o", color=NAVY, ms=8)
    ax.text(0.2, 1.42, "dropped", color=RED, ha="center", fontsize=9)
    ax.text(1.5, 1.42, "fired horizontally", color=NAVY, ha="center", fontsize=9)
    ax.set_xlim(-0.3, 4.1); ax.set_ylim(0.3, 1.55); ax.axis("off")
    save(fig, u, "dropfire.png")

    fig, ax = new(4.4, 2.6)
    for ang, c in [(30, GREEN), (45, NAVY), (60, RED)]:
        a = np.radians(ang); T = 2 * 20 * np.sin(a) / 9.8; t = np.linspace(0, T, 80)
        x, y = 20 * np.cos(a) * t, 20 * np.sin(a) * t - 4.9 * t * t
        ax.plot(x, y, color=c, lw=2.2)
        ax.text(x[40], y[40] + 0.7, f"{ang}°", color=c, ha="center", fontsize=10)
    ax.set_xlabel("horizontal distance (m)"); ax.set_ylabel("height (m)"); ax.set_xlim(0, 44); ax.set_ylim(0, 18)
    save(fig, u, "angles.png")


# ---------------------------------------------------------------- Unit 3
def box(ax, x, y, w, h, label=None, color="#D9E2F3"):
    ax.add_patch(Rectangle((x, y), w, h, facecolor=color, edgecolor=NAVY, lw=1.5))
    if label:
        ax.text(x + w / 2, y + h / 2, label, ha="center", va="center", fontsize=9, color=NAVY)


def newton():
    u = "03-newtons-laws"
    fig, ax = new(3.6, 3.0)
    blank(ax, (-3, 3), (-2.8, 2.8))
    ax.plot(0, 0, "o", color="black", ms=9)
    arrow(ax, 0, 0, 0, 2.0, color=NAVY, label=r"$F_{norm}$", ly=0.35)
    arrow(ax, 0, 0, 0, -2.0, color=RED, label=r"$F_{grav}$", ly=-0.35)
    ax.text(1.0, 0, "book at rest", fontsize=9, color=GRAY, va="center")
    save(fig, u, "fbd_balanced.png")

    fig, ax = new(4.0, 3.0)
    blank(ax, (-3.2, 4.2), (-2.8, 2.8))
    ax.plot(0, 0, "o", color="black", ms=9)
    arrow(ax, 0, 0, 0, 1.8, color=NAVY, label=r"$F_{norm}$", ly=0.35)
    arrow(ax, 0, 0, 0, -1.8, color=RED, label=r"$F_{grav}$", ly=-0.35)
    arrow(ax, 0, 0, 3.0, 0, color=GREEN, label=r"$F_{app}$ = 40 N", lx=-1.4, ly=0.4)
    arrow(ax, 0, 0, -0.9, 0, color=GOLD, label=r"$F_{frict}$ = 10 N", lx=-0.9, ly=0.4)
    ax.text(0.6, -2.5, r"$F_{net}$ = 30 N right", fontsize=9, color=GRAY)
    save(fig, u, "fbd_unbalanced.png")

    fig, ax = new(4.4, 2.2)
    blank(ax, (-0.3, 9.3), (-0.6, 3.4))
    box(ax, 0.6, 0, 3.6, 1.8, "truck"); box(ax, 4.2, 0, 1.6, 0.9, "car", color="#FCE4D6")
    arrow(ax, 4.2, 2.3, -2.6, 0, color=RED, label="car on truck", lx=1.3, ly=0.38, fs=8.5)
    arrow(ax, 4.2, 2.3, 2.6, 0, color=NAVY, label="truck on car", lx=-1.3, ly=0.38, fs=8.5)
    ax.text(4.2, 3.2, "equal size, opposite direction", ha="center", fontsize=8.5, color=GRAY)
    ax.plot([-0.3, 9.3], [0, 0], color=GRAY, lw=0.8)
    save(fig, u, "thirdlaw.png")

    fig, axs = new(5.6, 2.5, 2)
    F = np.linspace(0, 4, 20); axs[0].plot(F, 0.9 * F, color=NAVY, lw=2.5)
    graph_axes(axs[0], "net force", "acceleration"); axs[0].set_title("fixed mass", fontsize=9)
    m = np.linspace(0.5, 4, 50); axs[1].plot(m, 2 / m, color=RED, lw=2.5)
    graph_axes(axs[1], "mass", "acceleration"); axs[1].set_title("fixed net force", fontsize=9)
    for a in axs:
        a.set_xlim(0, 4.2); a.set_ylim(0, 4.2)
    fig.tight_layout(); save(fig, u, "avsF.png")


# ---------------------------------------------------------------- Unit 4
def momentum():
    u = "04-momentum"
    fig, ax = new(4.6, 2.8)
    blank(ax, (-0.3, 10), (-0.4, 5.6))
    ax.text(0, 5.1, "BEFORE", fontsize=9, color=GRAY, weight="bold"); ax.text(0, 2.2, "AFTER", fontsize=9, color=GRAY, weight="bold")
    box(ax, 0.6, 3.2, 1.8, 1.0, "2.0 kg"); box(ax, 6.0, 3.2, 1.2, 1.0, "1.0 kg", color="#FCE4D6")
    arrow(ax, 2.5, 3.7, 1.8, 0, color=RED, label="3.0 m/s", lx=-0.9, ly=0.4, fs=8.5)
    ax.text(6.6, 4.5, "at rest", ha="center", fontsize=8.5, color=GRAY)
    box(ax, 3.4, 0.3, 1.8, 1.0, "2.0 kg"); box(ax, 5.2, 0.3, 1.2, 1.0, "1.0 kg", color="#FCE4D6")
    arrow(ax, 6.5, 0.8, 1.2, 0, color=RED, label="2.0 m/s", lx=-0.5, ly=0.4, fs=8.5)
    ax.plot([-0.3, 10], [3.2, 3.2], color=GRAY, lw=0.8); ax.plot([-0.3, 10], [0.3, 0.3], color=GRAY, lw=0.8)
    ax.text(9.9, 3.45, "p = 6.0", ha="right", fontsize=8.5, color=NAVY); ax.text(9.9, 0.55, "p = 6.0", ha="right", fontsize=8.5, color=NAVY)
    save(fig, u, "collision.png")

    fig, ax = new(4.6, 2.8)
    blank(ax, (-0.3, 10), (-0.4, 5.6))
    ax.text(0, 5.1, "BEFORE", fontsize=9, color=GRAY, weight="bold"); ax.text(0, 2.2, "AFTER", fontsize=9, color=GRAY, weight="bold")
    box(ax, 3.4, 3.2, 1.4, 1.0, "60 kg"); box(ax, 4.8, 3.2, 1.1, 1.0, "40 kg", color="#FCE4D6")
    ax.text(4.65, 4.5, "both at rest", ha="center", fontsize=8.5, color=GRAY)
    box(ax, 2.4, 0.3, 1.4, 1.0, "60 kg"); box(ax, 6.0, 0.3, 1.1, 1.0, "40 kg", color="#FCE4D6")
    arrow(ax, 2.3, 0.8, -1.2, 0, color=RED, label="2.0 m/s", lx=0.5, ly=0.4, fs=8.5)
    arrow(ax, 7.2, 0.8, 1.8, 0, color=RED, label="3.0 m/s", lx=-0.9, ly=0.4, fs=8.5)
    ax.plot([-0.3, 10], [3.2, 3.2], color=GRAY, lw=0.8); ax.plot([-0.3, 10], [0.3, 0.3], color=GRAY, lw=0.8)
    ax.text(9.9, 3.45, "p = 0", ha="right", fontsize=8.5, color=NAVY); ax.text(9.9, 1.6, "p = −120 + 120 = 0", ha="right", fontsize=8.5, color=NAVY)
    save(fig, u, "recoil.png")

    fig, ax = new()
    t = np.linspace(0, 1, 100); F = np.sin(np.pi * t) ** 2
    ax.plot(t, F, color=NAVY, lw=2.5); ax.fill_between(t, F, color=NAVY, alpha=0.15)
    graph_axes(ax, "time", "force"); ax.set_ylim(0, 1.25); ax.set_xlim(-0.05, 1.1)
    ax.text(0.5, 0.35, "area = impulse\n= Δp", ha="center", color=NAVY, fontsize=9)
    save(fig, u, "impulse_area.png")

    fig, ax = new()
    ax.fill_between([0, 0.5], [4, 4], color=RED, alpha=0.25); ax.plot([0, 0, 0.5, 0.5], [0, 4, 4, 0], color=RED, lw=2)
    ax.fill_between([1.2, 3.2], [1, 1], color=GREEN, alpha=0.25); ax.plot([1.2, 1.2, 3.2, 3.2], [0, 1, 1, 0], color=GREEN, lw=2)
    ax.text(0.25, 4.25, "no airbag", color=RED, ha="center", fontsize=9); ax.text(2.2, 1.25, "with airbag", color=GREEN, ha="center", fontsize=9)
    ax.text(2.2, 3.0, "equal areas\n(same impulse)", color=GRAY, ha="center", fontsize=9)
    graph_axes(ax, "time", "force"); ax.set_xlim(-0.15, 3.5); ax.set_ylim(0, 5)
    save(fig, u, "time_force.png")


# ---------------------------------------------------------------- Unit 5
def energy():
    u = "05-work-energy"
    fig, axs = new(6.0, 2.5, 3)
    for ax, (ke, pe), title in zip(axs, [(0, 4), (2, 2), (4, 0)], ["top of hill", "halfway down", "bottom"]):
        ax.bar(["KE", "PE$_g$", "total"], [ke, pe, ke + pe], color=[RED, NAVY, GRAY], width=0.6)
        ax.set_ylim(0, 4.6); ax.set_yticks([]); ax.set_title(title, fontsize=9)
    axs[0].set_ylabel("energy"); fig.tight_layout(); save(fig, u, "barchart.png")

    fig, ax = new()
    ax.plot([0, 10], [50, 50], color=NAVY, lw=2.5); ax.fill_between([0, 10], [50, 50], color=NAVY, alpha=0.15)
    ax.plot([10, 10], [0, 50], color=NAVY, lw=0.8, ls="--")
    ax.set_xlabel("displacement (m)"); ax.set_ylabel("force (N)"); ax.set_xlim(0, 12); ax.set_ylim(0, 70)
    ax.text(5, 22, "area = work\n50 N × 10 m = 500 J", ha="center", color=NAVY, fontsize=9)
    save(fig, u, "work_area.png")

    fig, ax = new()
    v = np.linspace(0, 40, 80); ke = 0.5 * 1000 * v ** 2 / 1000
    ax.plot(v, ke, color=NAVY, lw=2.5)
    for vv in (20, 40):
        k = 0.5 * vv ** 2
        ax.plot([vv, vv, 0], [0, k, k], color=GRAY, lw=0.8, ls="--"); ax.plot(vv, k, "o", color=RED, ms=7)
    ax.text(21.5, 150, "200 kJ", color=RED, fontsize=9); ax.text(33.5, 735, "800 kJ", color=RED, fontsize=9)
    ax.set_xlabel("speed (m/s)"); ax.set_ylabel("kinetic energy (kJ)\n1000 kg car"); ax.set_xlim(0, 43); ax.set_ylim(0, 900)
    ax.set_xticks([0, 10, 20, 30, 40])
    save(fig, u, "ke_v.png")

    fig, ax = new(4.4, 2.9)
    blank(ax, (-3.6, 3.6), (-0.6, 4.4))
    L = 3.6; piv = (0, 4.2)
    for ang, c in [(-40, NAVY), (0, RED), (40, NAVY)]:
        a = np.radians(ang); x, y = piv[0] + L * np.sin(a), piv[1] - L * np.cos(a)
        ax.plot([piv[0], x], [piv[1], y], color=GRAY, lw=1); ax.add_patch(Circle((x, y), 0.22, color=c))
    th = np.radians(np.linspace(-40, 40, 50)); ax.plot(L * np.sin(th), 4.2 - L * np.cos(th), color=GRAY, lw=0.8, ls=":")
    ax.text(-3.3, 2.15, "all PE$_g$\nv = 0", color=NAVY, fontsize=8.5, ha="center")
    ax.text(3.3, 2.15, "all PE$_g$\nv = 0", color=NAVY, fontsize=8.5, ha="center")
    ax.text(0, -0.15, "all KE, fastest", color=RED, fontsize=8.5, ha="center")
    save(fig, u, "pendulum.png")


if __name__ == "__main__":
    kinematics(); projectile(); newton(); momentum(); energy()
    print("figures written")
