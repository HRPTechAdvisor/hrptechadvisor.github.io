from time import monotonic
from threading import Lock
class Limiter:
    def __init__(self,capacity,rate,clock=monotonic):
        if capacity<1 or rate<0: raise ValueError('invalid limit')
        self.capacity=capacity; self.rate=rate; self.clock=clock; self.tokens=capacity; self.last=clock(); self.lock=Lock()
    def allow(self):
        with self.lock:
            now=self.clock(); self.tokens=min(self.capacity,self.tokens+max(0,now-self.last)*self.rate); self.last=now
            if self.tokens<1: return False
            self.tokens-=1; return True
class Gateway:
    def __init__(self,limiter): self.limiter=limiter; self.routes={}
    def dispatch(self,path):
        if path not in self.routes: return 404,None
        if not self.limiter.allow(): return 429,None
        return 200,self.routes[path]()
