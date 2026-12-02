class LinearModel:
    def __init__(self): self.weight=0.; self.bias=0.
    def predict(self,x): return self.weight*x+self.bias
    def fit(self,xs,ys,steps=1000,rate=.01):
        if not xs or len(xs)!=len(ys): raise ValueError('invalid data')
        for _ in range(steps):
            errors=[self.predict(x)-y for x,y in zip(xs,ys)]
            self.weight-=rate*2*sum(e*x for e,x in zip(errors,xs))/len(xs)
            self.bias-=rate*2*sum(errors)/len(xs)
        return self
