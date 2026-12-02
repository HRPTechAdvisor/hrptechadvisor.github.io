from collections import deque
class MinHeap:
    def __init__(self): self.items=[]
    def push(self,v):
        a=self.items; a.append(v); i=len(a)-1
        while i:
            p=(i-1)//2
            if a[p]<=a[i]: break
            a[p],a[i]=a[i],a[p]; i=p
    def pop(self):
        a=self.items
        if not a: raise IndexError('empty heap')
        result=a[0]; last=a.pop()
        if a:
            a[0]=last; i=0
            while 2*i+1<len(a):
                j=2*i+1
                if j+1<len(a) and a[j+1]<a[j]: j+=1
                if a[i]<=a[j]: break
                a[i],a[j]=a[j],a[i]; i=j
        return result
class BoundedQueue:
    def __init__(self, capacity):
        if capacity<1: raise ValueError('capacity')
        self.capacity=capacity; self.items=deque()
    def put(self,v):
        if len(self.items)>=self.capacity: raise OverflowError('full')
        self.items.append(v)
    def get(self): return self.items.popleft()
