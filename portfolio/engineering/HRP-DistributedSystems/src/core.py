class Replica:
    def __init__(self,node): self.node=node; self.clock=0; self.entries={}
    def put(self,key,value):
        self.clock+=1; self.entries[key]=(self.clock,self.node,value)
    def merge(self,other):
        for key,entry in other.entries.items():
            self.clock=max(self.clock,entry[0])
            if key not in self.entries or entry[:2]>self.entries[key][:2]: self.entries[key]=entry
    def get(self,key): return self.entries[key][2]
