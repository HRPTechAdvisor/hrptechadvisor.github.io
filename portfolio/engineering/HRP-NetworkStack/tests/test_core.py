import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        d=Decoder(); frame=encode(b'hello'); assert d.feed(frame[:3])==[]
        assert d.feed(frame[3:]+encode(b''))==[b'hello',b'']
        try: d.feed(b'\xff'*4)
        except ValueError: pass
        else: raise AssertionError('invalid length')
