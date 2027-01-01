"""Lokale Kursvorschau. Nur dist ausliefern, keine Kursdaten als statische Datei."""
import getpass
import json
import os
from pathlib import Path
import shutil
import subprocess
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from functools import partial

ROOT = Path(__file__).resolve().parents[1]
NODE = shutil.which("node") or "/Applications/ChatGPT.app/Contents/Resources/node"


class CourseHandler(SimpleHTTPRequestHandler):
    def do_POST(self):
        if self.path != "/.netlify/functions/mitglieder":
            return self.send_error(404)
        host = "127.0.0.1:" + str(self.server.server_port)
        if (self.headers.get("Host") != host or self.headers.get("Origin") != "http://" + host
                or self.headers.get("Content-Type") != "application/json"):
            return self.send_error(403)
        length = self.headers.get("Content-Length", "")
        if not length.isdecimal() or not 0 < int(length) <= 2048:
            return self.send_error(413)
        payload = {"cookie": self.headers.get("Cookie", ""),
                   "body": self.rfile.read(int(length)).decode("utf-8", "replace")}
        cmd = [NODE]
        if (ROOT / ".env.members").is_file():
            cmd.append("--env-file=.env.members")
        cmd.append("scripts/kurs-vorschau.mjs")
        try:
            output = subprocess.run(cmd, input=json.dumps(payload), cwd=ROOT, timeout=10,
                                    capture_output=True, text=True, check=True)
            result = json.loads(output.stdout)
        except (OSError, ValueError, subprocess.SubprocessError):
            return self.send_error(503)
        self.send_response(result["status"])
        self.send_header("Content-Type", "application/json")
        self.send_header("Cache-Control", "private, no-store")
        if result["cookie"]:
            self.send_header("Set-Cookie", result["cookie"])
        self.end_headers()
        self.wfile.write(json.dumps(result["data"]).encode())


if __name__ == "__main__":
    if not Path(NODE).is_file():
        raise SystemExit("Für den Kurs wird Node.js 22 oder neuer benötigt.")
    if not (ROOT / ".env.members").is_file() and not os.getenv("MEMBERS_PASSWORD"):
        os.environ["MEMBERS_PASSWORD"] = getpass.getpass("Lokales Kurspasswort festlegen: ")
    handler = partial(CourseHandler, directory=str(ROOT / "dist"))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server:
        url = f"http://127.0.0.1:{server.server_port}/mitgliederbereich/"
        print("Vorschau läuft. Zum Beenden Ctrl+C drücken.", url, flush=True)
        subprocess.run(["/usr/bin/open", url], check=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass
