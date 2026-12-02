import unittest,tempfile,os
from pathlib import Path
from storage import LogStore
from consensus import Cluster
from ml import LogisticRegression,evaluate
from memory import Memory
class SystemsTests(unittest.TestCase):
    def test_storage_recovery(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/"store"; s=LogStore(p); s.put(b"a",b"1"); s.put(b"a",b"2"); s.put(b"b",b"3"); s.delete(b"b")
            with p.open("ab") as f: f.write(b"\x00\x00")
            s=LogStore(p); self.assertEqual(s.get(b"a"),b"2"); self.assertRaises(KeyError,s.get,b"b")
            before=p.stat().st_size; s.compact(); self.assertLess(p.stat().st_size,before); self.assertEqual(LogStore(p).get(b"a"),b"2")
    def test_storage_checksum(self):
        with tempfile.TemporaryDirectory() as d:
            p=Path(d)/"store"; LogStore(p).put(b"k",b"value")
            data=bytearray(p.read_bytes()); data[-1]^=1; p.write_bytes(data)
            self.assertRaises(ValueError,LogStore,p)
    def test_quorum(self):
        c=Cluster(); self.assertTrue(c.elect(0)); self.assertTrue(c.propose("a"))
        c.set_online(0,False); c.set_online(1,False); self.assertTrue(c.elect(2)); self.assertTrue(c.propose("b"))
        c.set_online(3,False); self.assertFalse(c.propose("c")); self.assertTrue(c.recover(0))
        self.assertTrue(c.propose("d")); self.assertEqual(c.nodes[0].log,c.history)
    def test_stale_candidate(self):
        c=Cluster(); c.elect(0); c.set_online(1,False); c.propose("x"); c.set_online(0,False); c.set_online(1,True)
        self.assertFalse(c.elect(1)); self.assertTrue(c.elect(2))
    def test_ml(self):
        m=LogisticRegression().fit([[-3],[-2],[-1],[1],[2],[3]],[0,0,0,1,1,1])
        r=evaluate([0,1],[m.predict_proba([-4]),m.predict_proba([4])]); self.assertEqual(r["accuracy"],1); self.assertLess(r["log_loss"],.2)
        self.assertRaises(ValueError,m.predict_proba,[1,2])
    def test_memory(self):
        m=Memory(2,16); self.assertEqual(m.map(1,2,False),0); self.assertEqual(m.translate(1,35),3)
        self.assertRaises(PermissionError,m.translate,1,35,True); m.map(2,0)
        self.assertRaises(MemoryError,m.map,3,0); m.exit(1); self.assertEqual(m.map(3,0),0)
        self.assertRaises(MemoryError,m.translate,1,32)
if __name__=="__main__": unittest.main()
