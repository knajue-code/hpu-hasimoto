"""Lokale Vorschau und Übergabe zwischen den beiden Macs."""
import fcntl
import os
from pathlib import Path
import re
import subprocess
import sys
import time
from http.server import ThreadingHTTPServer
from kurs_preview import CourseHandler
from functools import partial

ROOT = Path(__file__).resolve().parents[1]
os.chdir(ROOT)
REMOTE = "origin/development"


def git(*args, show=False):
    result = subprocess.run(["git", "--no-pager", "--literal-pathspecs", *args],
                            check=True, stdout=None if show else subprocess.PIPE)
    if not show:
        return os.fsdecode(result.stdout).rstrip("\n")


def status():
    return git("status", "--porcelain", "-z", "-uall", "--no-renames")


def check_remote():
    for flag in [[], ["--push"]]:
        url = git("remote", "get-url", *flag, "--all", "origin")
        if url not in ("https://github.com/knajue-code/hpu-hasimoto.git",
                       "git@github.com:knajue-code/hpu-hasimoto.git"):
            sys.exit("Unerwartete GitHub-Adresse. Bitte origin prüfen.")
    git("fetch", "origin", show=True)
    git("status", "-sb", show=True)
    for name in ("MERGE_HEAD", "CHERRY_PICK_HEAD", "REVERT_HEAD", "rebase-merge",
                 "rebase-apply", "sequencer", "BISECT_LOG"):
        if Path(git("rev-parse", "--git-path", name)).exists():
            sys.exit("Laufenden Git-Vorgang zuerst abschließen.")


def compare():
    ahead, behind = map(int, git("rev-list", "--left-right", "--count",
                                 "HEAD..." + REMOTE).split())
    if ahead or behind:
        git("log", "--left-right", "--oneline", "--name-status",
            "HEAD..." + REMOTE, show=True)
        print("Lokal", git("rev-parse", "HEAD"), "GitHub", git("rev-parse", REMOTE))
    return ahead, behind


def start():
    check_remote()
    if status():
        sys.exit("Lokale Änderungen zuerst mit Website beenden prüfen.")
    if git("branch", "--show-current") != "development":
        git("checkout", "--no-overwrite-ignore", "development", show=True)
    if git("branch", "--show-current") != "development" or status():
        sys.exit("Bitte development und Arbeitsbaum prüfen.")
    if compare()[0]:
        sys.exit("Lokale Commits zuerst mit Website beenden prüfen.")
    git("merge", "--no-overwrite-ignore", "--ff-only", REMOTE, show=True)
    if status() or compare() != (0, 0):
        sys.exit("Abgleich unvollständig.")
    serve()


def serve():
    if not Path("dist/index.html").is_file():
        sys.exit("Startseite fehlt.")
    with lock.open("a") as handle:
        fcntl.flock(handle, fcntl.LOCK_EX | fcntl.LOCK_NB)
        handler = partial(CourseHandler, directory=str(ROOT / "dist"))
        with ThreadingHTTPServer(("127.0.0.1", 8765), handler) as server:
            stop.unlink(missing_ok=True)
            server.timeout = 0.4
            url = "http://127.0.0.1:8765/"
            print("Vorschau läuft. Dieses Fenster offen lassen.", url, flush=True)
            subprocess.run(["/usr/bin/open", url], check=True)
            while not stop.exists():
                server.handle_request()
            stop.unlink()
            print("Vorschau beendet.")


def shutdown():
    with lock.open("a") as handle:
        try:
            fcntl.flock(handle, fcntl.LOCK_EX | fcntl.LOCK_NB)
        except BlockingIOError:
            stop.touch()
            for _ in range(50):
                time.sleep(0.1)
                try:
                    fcntl.flock(handle, fcntl.LOCK_EX | fcntl.LOCK_NB)
                    print("Vorschau beendet.")
                    return
                except BlockingIOError:
                    pass
            sys.exit("Bitte Vorschaufenster prüfen.")


def confirm(question):
    return input(question + " [JA zum Bestätigen] ").strip() == "JA"


def finish():
    check_remote()
    if git("branch", "--show-current") != "development":
        sys.exit("Nur auf development möglich.")
    ahead, behind = compare()
    if behind:
        sys.exit("GitHub ist weiter. Vor der Übergabe beide Stände abgleichen.")
    if ahead:
        git("log", "-p", REMOTE + "..HEAD", show=True)
        if not confirm("Alle lokalen Commits geprüft und zum Hochladen freigegeben?"):
            sys.exit("Kein Upload.")
    changes = status()
    if changes:
        if git("diff", "--cached", "--name-only", "-z"):
            git("diff", "--cached", show=True)
            sys.exit("Bereits vorgemerkte Dateien bitte separat prüfen und committen.")
        paths = [line[3:] for line in changes.split("\0") if line]
        for path in paths:
            if re.search(r"(?i)(^|/)(\.env|\.venv|backup|sicherung|id_rsa|credentials|secrets)|"
                         r"(\.pem|\.key|\.bak|\.zip|\.p12|~)$", path) or Path(path).is_symlink():
                sys.exit("Bitte separat prüfen: " + repr(path))
        git("add", "--", *paths, show=True)
        committed = False
        try:
            tree = git("write-tree")
            git("diff", "--cached", "--stat", show=True)
            git("diff", "--cached", show=True)
            print("Binärdateien bitte im Finder prüfen. Keine Geheimnisse oder Sicherungen hochladen.")
            if not confirm("Alle angezeigten Dateien auf development sichern und hochladen?"):
                sys.exit("Kein Upload. Dateien bleiben lokal.")
            message = input("Beschreibung der Änderungen: ").strip()
            if not message or tree != git("write-tree") or git("branch", "--show-current") != "development":
                sys.exit("Beschreibung fehlt oder Git-Stand geändert.")
            for key, label in [("user.name", "Name"), ("user.email", "E-Mail")]:
                if subprocess.run(["git", "config", "--get", key],
                                  stdout=subprocess.DEVNULL).returncode:
                    value = input(label + " für Git-Commits (auf GitHub sichtbar, lokal gespeichert): ").strip()
                    if not value:
                        sys.exit("Git-Identität fehlt.")
                    git("config", "--local", key, value)
            git("commit", "-m", message, show=True)
            committed = True
        finally:
            if not committed:
                git("restore", "--staged", "--", *paths, show=True)
        if git("rev-parse", "HEAD^{tree}") != tree:
            sys.exit("Commit weicht von der Prüfung ab. Kein Upload.")
    if ahead or changes:
        git("push", "--no-follow-tags", "origin",
            "refs/heads/development:refs/heads/development", show=True)
    git("fetch", "origin", show=True)
    git("status", "-sb", show=True)
    if compare() != (0, 0) or status():
        sys.exit("Übergabe unvollständig. Bitte noch nicht den Mac wechseln.")
    print("Synchronisiert. Mac-Wechsel möglich.", git("rev-parse", "--short", "HEAD"))


if __name__ == "__main__":
    folder = Path(git("rev-parse", "--absolute-git-dir"))
    lock, stop = folder / "hpu-preview.lock", folder / "hpu-preview.stop"
    try:
        if sys.argv[1:] == ["starten"]:
            start()
        elif sys.argv[1:] == ["beenden"]:
            try:
                finish()
            finally:
                shutdown()
    except (OSError, subprocess.CalledProcessError, EOFError) as error:
        sys.exit("Bitte Git-Zugriff, Python und Vorschaufenster prüfen. " + str(error))
