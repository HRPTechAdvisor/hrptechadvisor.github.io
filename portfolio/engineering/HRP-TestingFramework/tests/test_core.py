import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        r=run({'pass':lambda:assert_equal(1,1),'fail':lambda:assert_equal(1,2)}); assert [v.passed for v in r]==[True,False]; assert 'expected 2' in r[1].error
