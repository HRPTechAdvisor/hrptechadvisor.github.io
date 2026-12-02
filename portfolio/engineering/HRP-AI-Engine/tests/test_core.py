import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        m=LinearModel().fit([-2,-1,0,1,2],[-3,-1,1,3,5]); assert abs(m.predict(3)-7)<.001
