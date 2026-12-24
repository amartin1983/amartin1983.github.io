"""Rehearse kit games with a 960x540 TV and phones. usage: rehearse.py outdir phones mode game[,game...]"""
import os
import subprocess
import sys
from concurrent.futures import ThreadPoolExecutor

out, phones, mode, games = sys.argv[1], sys.argv[2], sys.argv[3], sys.argv[4].split(",")
os.makedirs(out, exist_ok=True)


def one(g):
    env = dict(os.environ, TW="960", LIM="200", SHOT=out)
    try:
        r = subprocess.run(["python3", "/home/claude/test/tvbot.py", g, phones, mode], env=env, capture_output=True, text=True, timeout=225)
    except subprocess.TimeoutExpired:
        return "!! %s harness timeout" % g
    return "\n".join(x[:330] for x in r.stdout.split("\n") if x.startswith(("ok", "!!", "   "))) or "!! %s no output %s" % (g, r.stderr[-200:])


with ThreadPoolExecutor(2) as ex:
    for t in ex.map(one, games):
        print(t, flush=True)
