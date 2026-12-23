"""Free memory of this container in GB (python3 freemem.py): used by lib3d.gate and draft.sh."""
from pathlib import Path


def free_gb():
    """Free memory in GB: the smaller of the machine's figure and the container's own limit (13.3 GB for all of us)."""
    free = int(next(x for x in open("/proc/meminfo") if x.startswith("MemAvailable")).split()[1]) / 2 ** 20
    for line in open("/proc/self/cgroup"):
        _, ctl, rel = line.strip().split(":", 2)
        v1 = "memory" in ctl.split(",")
        if not v1 and ctl:
            continue
        root = Path("/sys/fs/cgroup/memory" if v1 else "/sys/fs/cgroup"); d = root / rel.strip("/")
        names = ("memory.limit_in_bytes", "memory.usage_in_bytes", "total_") if v1 else ("memory.max", "memory.current", "")
        while True:                                            # the tightest limit up the tree
            try:
                top = (d / names[0]).read_text().strip()
                if top != "max" and int(top) < 2 ** 50:
                    st = dict(x.split() for x in (d / "memory.stat").read_text().splitlines())
                    cache = sum(int(st.get(names[2] + k, 0)) for k in ("inactive_file", "active_file"))
                    free = min(free, (int(top) - int((d / names[1]).read_text()) + cache) / 2 ** 30)
            except OSError:
                pass
            if d == root or d == d.parent:
                break
            d = d.parent
    return free


if __name__ == "__main__":
    print(f"{free_gb():.2f}")
