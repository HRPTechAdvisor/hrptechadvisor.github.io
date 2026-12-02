"""Local, fixed-leader replicated log prototype. Not a consensus protocol."""
import json, os, threading, urllib.request, urllib.error
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
class Replica:
    def __init__(self,path):
        self.path=Path(path); self.lock=threading.RLock()
        self.entries=json.loads(self.path.read_text()) if self.path.exists() else []
    def append(self,index,value):
        with self.lock:
            if not isinstance(index,int) or index<0: return False
            if index<len(self.entries): return self.entries[index]==value
            if index!=len(self.entries): return False
            candidate=self.entries+[value]
            tmp=self.path.with_suffix(".tmp")
            with tmp.open("w") as f:
                json.dump(candidate,f); f.flush(); os.fsync(f.fileno())
            os.replace(tmp,self.path); self.entries=candidate
            return True
def make_server(replica,port=0):
    class Handler(BaseHTTPRequestHandler):
        def respond(self,status,obj):
            data=json.dumps(obj).encode(); self.send_response(status)
            self.send_header("Content-Type","application/json"); self.send_header("Content-Length",str(len(data))); self.end_headers(); self.wfile.write(data)
        def do_GET(self):
            if self.path!="/entries": return self.respond(404,{})
            with replica.lock: self.respond(200,replica.entries)
        def do_POST(self):
            if self.path!="/append": return self.respond(404,{})
            try:
                size=int(self.headers.get("Content-Length","0"))
                if not 0<size<=65536: raise ValueError()
                obj=json.loads(self.rfile.read(size))
                ok=replica.append(obj["index"],obj["value"])
                self.respond(200 if ok else 409,{"accepted":ok})
            except (ValueError,KeyError,TypeError): self.respond(400,{"error":"bad request"})
        def log_message(self,*args): pass
    return ThreadingHTTPServer(("127.0.0.1",port),Handler)
def replicate(urls,index,value):
    if len(set(urls))!=len(urls) or not urls: raise ValueError("unique replica URLs required")
    payload=json.dumps({"index":index,"value":value}).encode()
    count=0
    for url in urls:
        try:
            req=urllib.request.Request(url+"/append",data=payload,headers={"Content-Type":"application/json"})
            with urllib.request.urlopen(req,timeout=1) as r:
                count+=int(json.load(r)["accepted"])
        except (OSError,ValueError): pass
    return {"acknowledged":count,"majority":count>=len(urls)//2+1}
if __name__=="__main__":
    import argparse
    p=argparse.ArgumentParser(); p.add_argument("--port",type=int,required=True); p.add_argument("--data",required=True); a=p.parse_args()
    make_server(Replica(a.data),a.port).serve_forever()
