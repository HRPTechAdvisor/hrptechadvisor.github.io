import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        assert execute(compile_expr('2+3*4'))==14
        assert execute(compile_expr('(2+3)*4'))==20
        for bad in ['','2+','2/3','(2']:
            try: compile_expr(bad)
            except ValueError: pass
            else: raise AssertionError(bad)
