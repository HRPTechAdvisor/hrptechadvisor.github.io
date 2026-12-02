import tempfile,threading,unittest
from pathlib import Path
from server import Replica,make_server,replicate
class NetworkTests(unittest.TestCase):
    def test_replication(self):
        with tempfile.TemporaryDirectory() as d:
            replicas=[Replica(Path(d)/str(i)) for i in range(3)]
            servers=[make_server(r) for r in replicas]
            threads=[threading.Thread(target=s.serve_forever,daemon=True) for s in servers]
            for t in threads:t.start()
            urls=[f"http://127.0.0.1:{s.server_port}" for s in servers]
            try:
                self.assertTrue(replicate(urls,0,{"x":1})["majority"])
                self.assertTrue(replicate(urls,0,{"x":1})["majority"])
                self.assertFalse(replicate(urls,0,{"x":2})["majority"])
                self.assertFalse(replicate(urls,2,"gap")["majority"])
                self.assertEqual(Replica(Path(d)/"0").entries,[{"x":1}])
            finally:
                for s in servers:s.shutdown();s.server_close()
                for t in threads:t.join()
