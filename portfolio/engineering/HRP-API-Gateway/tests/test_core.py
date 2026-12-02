import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        t=[0]; l=Limiter(1,1,lambda:t[0]); g=Gateway(l); g.routes['/']=lambda:'ok'
        assert g.dispatch('/missing')==(404,None); assert g.dispatch('/')==(200,'ok'); assert g.dispatch('/')==(429,None)
        t[0]=1; assert g.dispatch('/')==(200,'ok')
