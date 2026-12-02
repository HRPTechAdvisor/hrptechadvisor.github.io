import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        b=EventBus(); out=[]; b.subscribe('ready',out.append); b.publish('ready',5); assert out==[5]
        assert Processor(sum).process([1,2])==3
        assert Processor(max).process([1,2])==2
