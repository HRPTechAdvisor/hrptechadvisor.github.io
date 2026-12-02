"""Binary logistic regression with train-only normalization and evaluation."""
import math
def sigmoid(z):
    return 1/(1+math.exp(-z)) if z>=0 else math.exp(z)/(1+math.exp(z))
class LogisticRegression:
    def fit(self,x,y,epochs=500,lr=.1,l2=.01):
        if not x or len(x)!=len(y) or not x[0] or any(len(r)!=len(x[0]) for r in x) or any(v not in (0,1) for v in y): raise ValueError("invalid data")
        if epochs<1 or lr<=0 or l2<0 or any(not math.isfinite(v) for r in x for v in r): raise ValueError("invalid parameters")
        n,d=len(x),len(x[0])
        self.mean=[sum(r[j] for r in x)/n for j in range(d)]
        self.scale=[math.sqrt(sum((r[j]-self.mean[j])**2 for r in x)/n) or 1 for j in range(d)]
        z=[self._normalize(r) for r in x]; self.w=[0.]*d; self.b=0.
        for _ in range(epochs):
            errors=[sigmoid(sum(a*b for a,b in zip(self.w,r))+self.b)-t for r,t in zip(z,y)]
            self.w=[w-lr*(sum(e*r[j] for e,r in zip(errors,z))/n+l2*w) for j,w in enumerate(self.w)]
            self.b-=lr*sum(errors)/n
        return self
    def _normalize(self,row):
        if len(row)!=len(self.mean) or any(not math.isfinite(v) for v in row): raise ValueError("invalid features")
        return [(v-m)/s for v,m,s in zip(row,self.mean,self.scale)]
    def predict_proba(self,row): return sigmoid(sum(a*b for a,b in zip(self.w,self._normalize(row)))+self.b)
def evaluate(labels,probabilities):
    if not labels or len(labels)!=len(probabilities) or any(y not in (0,1) for y in labels) or any(not 0<=p<=1 for p in probabilities): raise ValueError("invalid evaluation")
    tp=tn=fp=fn=0; loss=0.
    for y,p in zip(labels,probabilities):
        pred=p>=.5
        tp+=int(y==1 and pred); tn+=int(y==0 and not pred); fp+=int(y==0 and pred); fn+=int(y==1 and not pred)
        q=min(1-1e-12,max(1e-12,p)); loss-=y*math.log(q)+(1-y)*math.log(1-q)
    return {"accuracy":(tp+tn)/len(labels),"precision":tp/max(1,tp+fp),"recall":tp/max(1,tp+fn),"log_loss":loss/len(labels)}
