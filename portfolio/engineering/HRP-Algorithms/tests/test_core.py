import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        assert binary_search([1,2,2,4],2)==1
        assert binary_search([],2)==-1
        assert merge_sort([3,-1,3,0])==[-1,0,3,3]
        assert shortest_path({'a':['b','c'],'b':['d']},'a','d')==['a','b','d']
        assert shortest_path({},'a','b') is None
