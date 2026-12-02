"""Deterministic majority-commit and failover model, not a Raft implementation."""
from dataclasses import dataclass, field
@dataclass
class Node:
    online: bool=True
    log: list=field(default_factory=list)
    committed: int=0
class Cluster:
    def __init__(self,n=5):
        if n<3 or n%2==0: raise ValueError("odd cluster >=3")
        self.nodes=[Node() for _ in range(n)]; self.quorum=n//2+1; self.leader=None; self.term=0; self.history=[]
    def set_online(self,i,online):
        self.nodes[i].online=online
        if i==self.leader and not online: self.leader=None
    def elect(self,i):
        if not self.nodes[i].online or sum(n.online for n in self.nodes)<self.quorum: return False
        if self.nodes[i].log[:len(self.history)]!=self.history: return False
        self.term+=1; self.leader=i
        for n in self.nodes:
            if n.online: n.log=list(self.history); n.committed=len(self.history)
        return True
    def propose(self,command):
        if self.leader is None or not self.nodes[self.leader].online: return False
        active=[n for n in self.nodes if n.online]
        if len(active)<self.quorum: return False
        entry=(self.term,command)
        self.history.append(entry)
        for n in active: n.log=list(self.history); n.committed=len(self.history)
        return True
    def recover(self,i):
        if self.leader is None or not self.nodes[self.leader].online: return False
        n=self.nodes[i]; n.online=True; n.log=list(self.history); n.committed=len(self.history); return True
