class EventBus:
    def __init__(self): self.handlers={}
    def subscribe(self,event,handler): self.handlers.setdefault(event,[]).append(handler)
    def publish(self,event,payload):
        for fn in tuple(self.handlers.get(event,[])): fn(payload)
class Processor:
    def __init__(self,strategy): self.strategy=strategy
    def process(self,items): return self.strategy(list(items))
