import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        m=Metrics(); m.record('x',2); m.record('x',4); assert m.snapshot()['x']=={'count':2,'total':6,'mean':3}
        with m.timer('time'): pass
        assert m.snapshot()['time']['count']==1
