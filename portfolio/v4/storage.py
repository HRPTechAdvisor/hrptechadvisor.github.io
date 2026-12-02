"""Append-only binary log with checksums, recovery and atomic compaction."""
import os, struct, zlib, tempfile
from pathlib import Path
HEADER=struct.Struct(">II")
MAX_RECORD=1<<20
class LogStore:
    """Single-process, single-writer store. Values and keys are bytes."""
    def __init__(self,path):
        self.path=Path(path); self.index={}
        self.path.touch(exist_ok=True)
        with self.path.open("r+b") as f:
            good=0
            while True:
                h=f.read(HEADER.size)
                if not h: break
                if len(h)!=HEADER.size: f.truncate(good); break
                n,crc=HEADER.unpack(h)
                if not 3<=n<=MAX_RECORD: raise ValueError("invalid record length")
                data=f.read(n)
                if len(data)!=n: f.truncate(good); break
                if zlib.crc32(data)!=crc: raise ValueError("checksum mismatch")
                self._apply(data); good=f.tell()
    def _apply(self,data):
        op=data[0]; n=int.from_bytes(data[1:3],"big")
        if n==0 or n>len(data)-3: raise ValueError("invalid key")
        key=data[3:3+n]
        if op==1: self.index[key]=data[3+n:]
        elif op==2 and len(data)==3+n: self.index.pop(key,None)
        else: raise ValueError("invalid operation")
    @staticmethod
    def _record(key,value,op):
        if not isinstance(key,bytes) or not isinstance(value,bytes) or not 0<len(key)<=65535: raise ValueError("invalid key/value")
        data=bytes([op])+len(key).to_bytes(2,"big")+key+value
        if len(data)>MAX_RECORD: raise ValueError("record too large")
        return HEADER.pack(len(data),zlib.crc32(data))+data
    def _append(self,key,value,op):
        record=self._record(key,value,op)
        with self.path.open("ab") as f:
            f.write(record); f.flush(); os.fsync(f.fileno())
        self._apply(record[HEADER.size:])
    def put(self,key,value): self._append(key,value,1)
    def delete(self,key): self._append(key,b"",2)
    def get(self,key): return self.index[key]
    def compact(self):
        fd,name=tempfile.mkstemp(dir=self.path.parent)
        try:
            with os.fdopen(fd,"wb") as f:
                for k,v in sorted(self.index.items()): f.write(self._record(k,v,1))
                f.flush(); os.fsync(f.fileno())
            os.replace(name,self.path)
            if os.name=="posix":
                d=os.open(self.path.parent,os.O_RDONLY)
                try: os.fsync(d)
                finally: os.close(d)
        finally:
            if os.path.exists(name): os.unlink(name)
