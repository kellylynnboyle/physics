"""Draw the Visual Memory Aid diagrams for every unit (matplotlib, 200 dpi PNG).
Usage: python3 tools/diagrams.py   -> writes units/<unit>/img/*.png
"""
import os
import numpy as np
import matplotlib
matplotlib.use("Agg")
import matplotlib.pyplot as plt
from matplotlib.patches import Rectangle, Polygon

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "units")
NAVY, RED, GREEN, ORANGE, GRAY = "#1F3864", "#C00000", "#2E7D32", "#C55A11", "#666666"
plt.rcParams.update({"font.family": "DejaVu Sans", "font.size": 10.5})


def new(w=4.2, h=3.0):
    fig, ax = plt.subplots(figsize=(w, h))
    return fig, ax


def save(fig, unit, name):
    d = os.path.join(ROOT, unit, "img")
    os.makedirs(d, exist_ok=True)
    fig.tight_layout()
    fig.savefig(os.path.join(d, name), dpi=200, facecolor="white")
    plt.close(fig)


def arrow(ax, x, y, dx, dy, color=NAVY, lw=2.2):
    ax.annotate("", xy=(x + dx, y + dy), xytext=(x, y),
                arrowprops=dict(arrowstyle="-|>", color=color, lw=lw, mutation_scale=14))


def clean(ax, xlim, ylim):
    ax.set_xlim(*xlim); ax.set_ylim(*ylim); ax.set_aspect("equal"); ax.axis("off")


def graph_axes(ax, xl, yl):
    ax.set_xlabel(xl); ax.set_ylabel(yl)
    for s in ("top", "right"):
        ax.spines[s].set_visible(False)
    ax.grid(alpha=0.25)


def box(ax, x, y, w, h, label="", fc="#D9E2F3"):
    ax.add_patch(Rectangle((x, y), w, h, fc=fc, ec=NAVY, lw=1.5))
    if label:
        ax.text(x + w / 2, y + h / 2, label, ha="center", va="center", fontsize=9.5, color=NAVY)


# ---------------- Unit 1: Kinematics ----------------
def k_pt():
    fig, ax = new(); t = np.linspace(0, 5, 100)
    ax.plot(t, 0 * t + 6, color=GRAY, lw=2); ax.text(4.95, 3.6, "at rest (flat line)", color=GRAY, ha="right")
    ax.plot(t, 4 * t, color=NAVY, lw=2); ax.text(2.25, 12.5, "constant velocity\n(straight line)", color=NAVY, ha="right")
    ax.plot(t, 1.0 * t ** 2, color=RED, lw=2); ax.text(3.9, 22, "speeding up\n(curve gets steeper)", color=RED, ha="right")
    graph_axes(ax, "Time (s)", "Position (m)"); ax.set_xlim(0, 5); ax.set_ylim(0, 26)
    save(fig, "01-kinematics", "k-pt.png")


def k_vt():
    fig, ax = new(); t = np.array([0, 4])
    ax.plot(t, 3 * t, color=NAVY, lw=2.2)
    ax.fill_between(t, 3 * t, color="#D9E2F3")
    ax.text(2.75, 2.6, "area = ½ × 4 × 12\n= 24 m", ha="center", color=NAVY)
    ax.text(0.25, 11.2, "slope = 12 ÷ 4 = 3 m/s²", color=RED)
    graph_axes(ax, "Time (s)", "Velocity (m/s)"); ax.set_xlim(0, 4.4); ax.set_ylim(0, 13.5)
    save(fig, "01-kinematics", "k-vt.png")


def k_map():
    fig, ax = new(4.2, 2.4)
    xs = [0, 2, 4, 6, 8]
    for x in xs:
        ax.plot(x, 2.2, "o", color=NAVY, ms=7)
    for x in xs[:-1]:
        arrow(ax, x + 0.2, 2.2, 1.5, 0, NAVY, 1.5)
    ax.text(0, 2.9, "Constant velocity: equal spacing", color=NAVY)
    xs = [0, 1.0, 2.6, 4.9, 7.9]
    for i, x in enumerate(xs):
        ax.plot(x, 0.4, "o", color=RED, ms=7)
        if i < 4:
            arrow(ax, x + 0.15, 0.4, (xs[i + 1] - x) - 0.45, 0, RED, 1.5)
    ax.text(0, 1.1, "Speeding up: spacing grows", color=RED)
    clean(ax, (-0.5, 9.5), (-0.2, 3.5)); ax.set_aspect("auto")
    save(fig, "01-kinematics", "k-map.png")


def k_fall():
    fig, ax = new(); t = np.array([0, 4])
    ax.plot(t, 19.6 - 9.8 * t, color=NAVY, lw=2.2); ax.axhline(0, color="black", lw=0.8)
    ax.plot(2, 0, "o", color=RED)
    ax.annotate("top of path: v = 0\nslope is still −9.8 m/s²", xy=(2, 0), xytext=(2.15, 9), color=RED,
                arrowprops=dict(arrowstyle="->", color=RED))
    ax.text(0.15, 12, "rising", color=GRAY); ax.text(3.0, -9, "falling", color=GRAY)
    graph_axes(ax, "Time (s)", "Velocity (m/s)"); ax.set_xlim(0, 4.3); ax.set_ylim(-22, 22)
    save(fig, "01-kinematics", "k-fall.png")


# ---------------- Unit 2: Projectile motion ----------------
def traj(v, deg, n=100):
    th = np.radians(deg); T = 2 * v * np.sin(th) / 9.8; t = np.linspace(0, T, n)
    return v * np.cos(th) * t, v * np.sin(th) * t - 4.9 * t ** 2, t


def p_traj():
    fig, ax = new(4.2, 2.8); v, deg = 20, 50
    x, y, t = traj(v, deg); ax.plot(x, y, color=GRAY, lw=1.2, ls="--")
    th = np.radians(deg); T = t[-1]
    for f in (0.06, 0.28, 0.5, 0.72, 0.94):
        tt = f * T; px = v * np.cos(th) * tt; py = v * np.sin(th) * tt - 4.9 * tt ** 2
        vy = v * np.sin(th) - 9.8 * tt
        ax.plot(px, py, "o", color="black", ms=5)
        arrow(ax, px, py, 6, 0, NAVY, 1.8)
        if abs(vy) > 0.5:
            arrow(ax, px, py, 0, vy * 0.45, RED, 1.8)
    ax.text(20.5, 14.6, "top: vy = 0", color=RED, ha="center", fontsize=9.5)
    ax.text(1, -4.5, "vx (blue) never changes", color=NAVY, fontsize=9.5)
    ax.text(23, -4.5, "vy (red) changes", color=RED, fontsize=9.5)
    ax.axhline(0, color="black", lw=0.8)
    clean(ax, (-2, 48), (-9, 17)); save(fig, "02-projectile-motion", "p-traj.png")


def p_comp():
    fig, ax = new(4.2, 2.8)
    arrow(ax, 0, 0, 17.3, 10, "black", 2.4); arrow(ax, 0, 0, 17.3, 0, NAVY); arrow(ax, 17.3, 0, 0, 10, RED)
    ax.text(6.2, 6.3, "v = 20 m/s", rotation=30, ha="center")
    ax.text(8.6, -2.0, "vx = 20·cos 30° = 17.3 m/s", color=NAVY, ha="center")
    ax.text(17.9, 5, "vy = 20·sin 30°\n= 10.0 m/s", color=RED, va="center")
    ax.text(4.3, 0.7, "30°", fontsize=9.5)
    clean(ax, (-1, 29), (-4, 12)); save(fig, "02-projectile-motion", "p-comp.png")


def p_drop():
    fig, ax = new(4.2, 3.0); ts = np.arange(0, 5) * 0.4
    for t in ts:
        y = 8 - 4.9 * t ** 2
        ax.plot(0, y, "o", color=RED, ms=7); ax.plot(1 + 4.5 * t, y, "o", color=NAVY, ms=7)
        ax.plot([0, 1 + 4.5 * t], [y, y], color=GRAY, lw=0.6, ls=":")
    ax.text(-0.3, 8.7, "dropped", color=RED, ha="left"); ax.text(2.2, 8.7, "launched horizontally", color=NAVY)
    ax.axhline(-4.7, color="black", lw=0.8)
    ax.text(4.2, -3.6, "same height at every instant", color=GRAY, ha="center", fontsize=9.5)
    clean(ax, (-1, 9.5), (-5, 9.6)); ax.set_aspect("auto"); save(fig, "02-projectile-motion", "p-drop.png")


def p_angle():
    fig, ax = new(4.2, 2.8)
    for deg, c in ((30, NAVY), (45, GREEN), (60, RED)):
        x, y, _ = traj(20, deg); ax.plot(x, y, color=c, lw=2)
        ax.text(x[50], y[50] + 0.8, f"{deg}°", color=c, ha="center")
    ax.axhline(0, color="black", lw=0.8)
    ax.text(33.5, -3, "35.3 m", ha="right", fontsize=9.5); ax.text(37.5, -3, "40.8 m", ha="left", fontsize=9.5, color=GREEN)
    clean(ax, (-1, 45), (-5, 18)); save(fig, "02-projectile-motion", "p-angle.png")


# ---------------- Unit 3: Newton's laws ----------------
def n_bal():
    fig, ax = new(4.2, 3.0); box(ax, -1, -0.6, 2, 1.2, "book")
    arrow(ax, 0, 0.6, 0, 2.2, NAVY); arrow(ax, 0, -0.6, 0, -2.2, RED)
    ax.text(0.2, 2.2, "Fnorm = 10 N", color=NAVY); ax.text(0.2, -2.4, "Fgrav = 10 N", color=RED)
    ax.text(0, -3.6, "Fnet = 0", ha="center", fontweight="bold")
    clean(ax, (-4, 5), (-4, 3.3)); save(fig, "03-newtons-laws", "n-bal.png")


def n_unbal():
    fig, ax = new(4.2, 3.0); box(ax, -1, -0.6, 2, 1.2, "5.0 kg")
    arrow(ax, 1, 0, 3.6, 0, GREEN); arrow(ax, -1, 0, -0.9, 0, ORANGE)
    arrow(ax, 0, 0.6, 0, 1.8, NAVY); arrow(ax, 0, -0.6, 0, -1.8, RED)
    ax.text(2.9, 0.35, "Fapp = 20 N", color=GREEN, ha="center"); ax.text(-2.0, 0.35, "Ffrict = 5 N", color=ORANGE, ha="right")
    ax.text(0.2, 2.1, "Fnorm = 49 N", color=NAVY); ax.text(0.2, -2.3, "Fgrav = 49 N", color=RED)
    ax.text(0, -3.4, "Fnet = 15 N right", ha="center", fontweight="bold")
    clean(ax, (-5.5, 5.5), (-3.8, 3)); save(fig, "03-newtons-laws", "n-unbal.png")


def n_third():
    fig, ax = new(4.2, 2.4); box(ax, -4.2, -0.8, 4, 1.6, "truck"); box(ax, 0.2, -0.5, 2, 1.0, "car", "#FCE4D6")
    arrow(ax, 1.2, 1.1, 2.6, 0, RED); arrow(ax, -2.2, 1.4, -2.6, 0, NAVY)
    ax.text(2.5, 1.5, "F truck on car", color=RED, ha="center", fontsize=9.5)
    ax.text(-3.5, 1.8, "F car on truck", color=NAVY, ha="center", fontsize=9.5)
    ax.text(-0.5, -1.8, "equal size, opposite direction, different objects", ha="center", fontsize=9.5)
    clean(ax, (-6.2, 5.2), (-2.4, 2.6)); save(fig, "03-newtons-laws", "n-third.png")


def n_term():
    fig, ax = new(4.2, 3.0); box(ax, -1, -0.5, 2, 1.0, "skydiver")
    arrow(ax, 0, 0.5, 0, 2.2, NAVY); arrow(ax, 0, -0.5, 0, -2.2, RED)
    ax.text(0.2, 2.2, "Fair = 700 N", color=NAVY); ax.text(0.2, -2.4, "Fgrav = 700 N", color=RED)
    ax.text(0, -3.6, "Fnet = 0: constant speed", ha="center", fontweight="bold")
    clean(ax, (-4, 5), (-4, 3.3)); save(fig, "03-newtons-laws", "n-term.png")


# ---------------- Unit 4: Momentum ----------------
def m_inel():
    fig, ax = new(4.2, 2.8)
    ax.text(-5.8, 3.3, "BEFORE", fontweight="bold", fontsize=9.5); ax.text(-5.8, -0.2, "AFTER", fontweight="bold", fontsize=9.5)
    box(ax, -5.5, 1.6, 1.8, 1.0, "1000 kg"); arrow(ax, -3.6, 2.1, 2.2, 0, RED); ax.text(-2.5, 2.45, "20 m/s", color=RED, ha="center", fontsize=9.5)
    box(ax, 1.5, 1.6, 2.4, 1.0, "1500 kg", "#FCE4D6"); ax.text(2.7, 1.1, "at rest", ha="center", fontsize=9.5, color=GRAY)
    box(ax, -3.2, -1.9, 1.8, 1.0, "1000 kg"); box(ax, -1.4, -1.9, 2.4, 1.0, "1500 kg", "#FCE4D6")
    arrow(ax, 1.1, -1.4, 1.2, 0, RED); ax.text(2.6, -1.5, "8.0 m/s", color=RED, fontsize=9.5)
    ax.text(-1, -3.0, "20,000 kg·m/s before = 20,000 kg·m/s after", ha="center", fontsize=9.5)
    clean(ax, (-6.2, 5), (-3.5, 3.9)); ax.set_aspect("auto"); save(fig, "04-momentum", "m-inel.png")


def m_recoil():
    fig, ax = new(4.2, 2.8)
    ax.text(-5.8, 3.3, "BEFORE", fontweight="bold", fontsize=9.5); ax.text(-5.8, -0.2, "AFTER", fontweight="bold", fontsize=9.5)
    box(ax, -1.8, 1.4, 2.0, 1.4, "skater\n60 kg"); box(ax, 0.2, 1.7, 1.2, 0.8, "2 kg", "#FCE4D6")
    ax.text(3.0, 2.0, "total p = 0", fontsize=9.5, color=GRAY, ha="center")
    box(ax, -3.2, -2.2, 2.0, 1.4, "skater\n60 kg"); arrow(ax, -3.3, -1.5, -0.8, 0, NAVY); ax.text(-4.9, -1.15, "0.50 m/s", color=NAVY, fontsize=9.5, ha="center")
    box(ax, 0.8, -1.9, 1.2, 0.8, "2 kg", "#FCE4D6"); arrow(ax, 2.1, -1.5, 2.2, 0, RED); ax.text(3.2, -1.15, "15 m/s", color=RED, fontsize=9.5, ha="center")
    ax.text(-0.5, -3.1, "−30 kg·m/s + 30 kg·m/s = 0", ha="center", fontsize=9.5)
    clean(ax, (-6.2, 5), (-3.6, 3.9)); ax.set_aspect("auto"); save(fig, "04-momentum", "m-recoil.png")


def m_ft():
    fig, ax = new()
    ax.add_patch(Polygon([(0.2, 0), (0.45, 8), (0.7, 0)], fc="#F8CBAD", ec=RED, lw=1.5))
    ax.add_patch(Polygon([(1.2, 0), (2.2, 2), (3.2, 0)], fc="#D9E2F3", ec=NAVY, lw=1.5))
    ax.text(0.8, 6.5, "hard stop:\nshort time,\nlarge force", color=RED)
    ax.text(2.2, 2.5, "cushioned stop:\nlong time, small force", color=NAVY, ha="center")
    ax.text(2.2, 0.45, "same area", ha="center", fontsize=9.5)
    graph_axes(ax, "Time", "Force"); ax.set_xlim(0, 3.5); ax.set_ylim(0, 9); ax.set_xticks([]); ax.set_yticks([])
    save(fig, "04-momentum", "m-ft.png")


def m_bounce():
    fig, ax = new(4.2, 2.8)
    for y, lab, vout in ((2.0, "sticks", 0), (-1.2, "bounces", -1)):
        ax.add_patch(Rectangle((3.6, y - 1.0), 0.35, 2.0, fc=GRAY, ec="black"))
        ax.plot(-3.5, y, "o", color=NAVY, ms=12); arrow(ax, -3.2, y, 1.6, 0, NAVY, 1.8)
        ax.text(-2.4, y + 0.45, "+v", color=NAVY, ha="center", fontsize=9.5)
        ax.text(-5.2, y + 0.9, lab.upper(), fontweight="bold", fontsize=9.5)
        if vout == 0:
            ax.plot(3.3, y, "o", color=RED, ms=12); ax.text(0.9, y - 0.1, "after: v = 0\nΔp = m·v", color=RED, ha="center", fontsize=9.5)
        else:
            ax.plot(1.9, y, "o", color=RED, ms=12); arrow(ax, 1.6, y, -1.6, 0, RED, 1.8)
            ax.text(0.9, y - 1.05, "after: −v\nΔp = 2·m·v", color=RED, ha="center", fontsize=9.5)
    clean(ax, (-5.5, 4.5), (-3, 3.6)); ax.set_aspect("auto"); save(fig, "04-momentum", "m-bounce.png")


# ---------------- Unit 5: Work and energy ----------------
def e_bars():
    fig, ax = new()
    pos = ["Top", "Halfway", "Bottom"]; pe = [100, 50, 0]; ke = [0, 50, 100]; x = np.arange(3)
    ax.bar(x - 0.2, pe, 0.4, color=NAVY, label="PE"); ax.bar(x + 0.2, ke, 0.4, color=RED, label="KE")
    ax.set_xticks(x); ax.set_xticklabels(pos); ax.set_ylabel("Energy (% of total)"); ax.set_ylim(0, 125)
    ax.legend(frameon=False, ncol=2, loc="upper center")
    for s in ("top", "right"):
        ax.spines[s].set_visible(False)
    save(fig, "05-work-and-energy", "e-bars.png")


def e_fd():
    fig, ax = new()
    ax.plot([0, 5], [20, 20], color=NAVY, lw=2.2); ax.fill_between([0, 5], [20, 20], color="#D9E2F3")
    ax.plot([5, 5], [0, 20], color=NAVY, lw=1, ls="--")
    ax.text(2.5, 9, "area = 20 N × 5.0 m\n= 100 J", ha="center", color=NAVY)
    graph_axes(ax, "Displacement (m)", "Force (N)"); ax.set_xlim(0, 6); ax.set_ylim(0, 26)
    save(fig, "05-work-and-energy", "e-fd.png")


def e_hill():
    fig, ax = new(4.2, 2.8); x = np.linspace(0, 10, 200); y = 5 * (np.cos(np.pi * x / 10) + 1) / 2 * 2
    ax.plot(x, y, color="black", lw=2); ax.fill_between(x, y, -0.5, color="#EEEEEE")
    for px, lab, c, dy in ((0.25, "A: all PE\n(m·g·h)", NAVY, 1.2), (5, "B: half PE,\nhalf KE", GREEN, 1.2), (9.7, "C: all KE\n(½·m·v²)", RED, 1.6)):
        py = 5 * (np.cos(np.pi * px / 10) + 1)
        ax.plot(px, py + 0.35, "o", color=c, ms=9)
        ax.text(px + (0.5 if px < 9 else -0.3), py + dy, lab, color=c, fontsize=9.5, ha="left" if px < 9 else "right")
    ax.annotate("", xy=(11, 10), xytext=(11, 0), arrowprops=dict(arrowstyle="<->", color=GRAY))
    ax.text(11.3, 5, "h", color=GRAY)
    clean(ax, (-0.5, 12.5), (-0.6, 13)); ax.set_aspect("auto"); save(fig, "05-work-and-energy", "e-hill.png")


def e_angle():
    fig, ax = new(4.2, 2.8); box(ax, -1, -0.6, 2, 1.2, "sled")
    arrow(ax, 1, 0, 2.5, 4.33, "black", 2.4); arrow(ax, 1, 0, 2.5, 0, GREEN); 
    ax.plot([3.5, 3.5], [0, 4.33], color=GRAY, ls=":", lw=1)
    ax.text(1.6, 3.0, "F = 50 N", ha="right"); ax.text(1.9, 0.35, "60°", fontsize=9.5)
    ax.text(4.0, -0.95, "F·cos 60° = 25 N\n(does the work)", color=GREEN, ha="left", fontsize=9.5, va="center")
    arrow(ax, -1, -2.0, 4.5, 0, NAVY, 1.5); ax.text(1.2, -2.8, "displacement d = 4.0 m", color=NAVY, ha="center", fontsize=9.5)
    ax.text(-3.4, 3.6, "W = 25 N × 4.0 m\n= 100 J", fontweight="bold", fontsize=9.5)
    clean(ax, (-4, 8.5), (-3.3, 5)); ax.set_aspect("auto"); save(fig, "05-work-and-energy", "e-angle.png")


if __name__ == "__main__":
    for f in (k_pt, k_vt, k_map, k_fall, p_traj, p_comp, p_drop, p_angle, n_bal, n_unbal, n_third, n_term,
              m_inel, m_recoil, m_ft, m_bounce, e_bars, e_fd, e_hill, e_angle):
        f()
    print("diagrams written")
