import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        import tempfile
        from pathlib import Path
        with tempfile.TemporaryDirectory() as d:
            path=Path(d)/'data.db'; s=Store(path); s.put('key',{'x':1}); s.close(); s=Store(path)
            assert s.get('key')=={'x':1}; s.put('key',2); assert s.get('key')==2
            assert s.delete('key'); assert not s.delete('key'); s.close()
