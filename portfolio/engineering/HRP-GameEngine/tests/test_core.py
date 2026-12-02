import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        w=World(10); b=Body(vx=2); eid=w.spawn(b); w.step(.5); assert (b.x,b.y)==(1,2.5); w.remove(eid); assert not w.entities
