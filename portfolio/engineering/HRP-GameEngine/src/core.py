from dataclasses import dataclass
@dataclass
class Body:
    x:float=0.; y:float=0.; vx:float=0.; vy:float=0.
class World:
    def __init__(self,gravity=9.81): self.gravity=gravity; self.entities={}; self.next_id=0
    def spawn(self,body):
        self.next_id+=1; self.entities[self.next_id]=body; return self.next_id
    def step(self,dt):
        if dt<0: raise ValueError('negative time step')
        for b in self.entities.values():
            b.vy+=self.gravity*dt; b.x+=b.vx*dt; b.y+=b.vy*dt
    def remove(self,entity): del self.entities[entity]
