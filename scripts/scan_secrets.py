"""Offline pre-publication check. Never prints matches, paths, or Git messages."""
import logging
import os
from pathlib import Path
import re
import subprocess
import sys
from collections import Counter

from dotenv import dotenv_values

os.chdir(Path(__file__).resolve().parents[1])
logging.disable(logging.CRITICAL)
key = os.environ.get("GEMINI_API_KEY") or ""
local = dotenv_values(".env", encoding="utf-8-sig", interpolate=False).get("GEMINI_API_KEY") or ""
known = {value.encode() for value in (key, local) if value}
patterns = {
    "Google": rb"AIza[\w-]{35}|AQ\.[\w-]{30,}|ya29\.[\w.-]{20,}",
    "provider token": rb"(?:gh[pousr]_|github_pat_|sk-(?:proj-)?|glpat-|xox[baprs]-|hf_|npm_)[A-Za-z0-9_-]{18,}",
    "cloud": rb"(?:AKIA|ASIA)[A-Z0-9]{16}|eyJ[\w-]{10,}\.[\w-]{10,}\.[\w-]{10,}",
    "private key": rb"-----BEGIN (?:[A-Z0-9 ]+ )?PRIVATE KEY-----",
    "credential URL": rb"\w+://[^/:\s]+:[^/\s@]{6,}@",
    "assignment": rb"""(?i)(?:api[_-]?key|password|secret|access[_-]?token|authorization)["']?[ \t]*[:=][ \t]*["']?(?!process\.env\.)(?:bearer )?[\w./+=-]{16,}""",
}
rules = {label: re.compile(regex) for label, regex in patterns.items()}
counts = Counter()
findings = Counter()


def git(*args):
    return subprocess.check_output(["git", *args], stderr=subprocess.DEVNULL)


def scan(scope, data):
    counts[scope] += 1
    if any(value in data for value in known):
        findings[scope, "local key"] += 1
    for label, rule in rules.items():
        if rule.search(data):
            findings[scope, label] += 1


if git("rev-parse", "--is-shallow-repository").strip() != b"false":
    sys.exit("Full Git history required.")
for mode in ("--cached", "--others"):
    for item in git("ls-files", mode, "--exclude-standard", "-z").split(b"\0"):
        if not item:
            continue
        path = Path(os.fsdecode(item))
        if path.is_file() and not path.is_symlink():
            scan("working" if mode == "--cached" else "untracked", item + b"\0" + path.read_bytes())

# Include staged-only versions, even if content has since changed on disk.
for item in git("ls-files", "--stage", "-z").split(b"\0"):
    if item:
        meta, name = item.split(b"\t", 1)
        scan("index", name + b"\0" + git("cat-file", "blob", meta.split()[1].decode()))

# Inspect every local object including commits, tags, trees and unreachable blobs.
with subprocess.Popen(["git", "cat-file", "--batch-all-objects", "--batch"],
                      stdout=subprocess.PIPE) as proc:
    for header in iter(proc.stdout.readline, b""):
        oid, kind, size = header.split()
        data = proc.stdout.read(int(size))
        if len(data) != int(size) or proc.stdout.read(1) != b"\n":
            sys.exit("Incomplete object scan.")
        scan("git-" + kind.decode(), data)
    if proc.wait():
        sys.exit("Git scan failed.")

for path in Path("dist").rglob("*"):
    if path.is_file():
        scan("bundle", path.read_bytes())
if not counts["bundle"]:
    sys.exit("Build the frontend first.")
if Path(".env").exists() and subprocess.call(["git", "check-ignore", "-q", ".env"]) != 0:
    sys.exit("Local .env is not ignored.")
print("Scanned:", dict(counts), "Configured key comparison:", bool(known))
print("Potential matches by scope and rule:", dict(findings))
sys.exit(bool(findings))
