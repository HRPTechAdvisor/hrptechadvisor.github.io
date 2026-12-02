import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        assert not release_ready({}); assert release_ready(dict.fromkeys(REQUIRED,True)); assert missing_checks(dict.fromkeys(REQUIRED,False))==list(REQUIRED)
