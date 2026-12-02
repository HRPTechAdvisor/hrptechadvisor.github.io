from threading import Lock
from time import perf_counter
from contextlib import contextmanager
class Metrics:
    def __init__(self): self.lock=Lock(); self.data={}
    def record(self,name,value=1):
        with self.lock:
            count,total=self.data.get(name,(0,0)); self.data[name]=(count+1,total+value)
    @contextmanager
    def timer(self,name):
        start=perf_counter()
        try: yield
        finally: self.record(name,perf_counter()-start)
    def snapshot(self):
        with self.lock: return {k:{'count':c,'total':v,'mean':v/c} for k,(c,v) in self.data.items()}
