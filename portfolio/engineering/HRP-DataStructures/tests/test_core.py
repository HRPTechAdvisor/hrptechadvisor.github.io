import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        h=MinHeap()
        for n in [4,1,3,1,2]: h.push(n)
        assert [h.pop() for _ in range(5)]==[1,1,2,3,4]
        q=BoundedQueue(1); q.put('a')
        try: q.put('b')
        except OverflowError: pass
        else: raise AssertionError('overflow not detected')
        assert q.get()=='a'
