import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        a,b=Replica('a'),Replica('b'); a.put('x',1); b.put('x',2); a.merge(b); b.merge(a)
        assert a.get('x')==b.get('x')==2
        a.put('x',3); b.merge(a); assert b.get('x')==3
