import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        assert schedule([('a',3),('b',2)],2)==[('a',0,2),('b',2,4),('a',4,5)]
        assert schedule([],1)==[]
