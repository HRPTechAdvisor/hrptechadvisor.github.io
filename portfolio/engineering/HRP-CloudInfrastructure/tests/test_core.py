import unittest
from src.core import *

class CoreTests(unittest.TestCase):
    def test_behavior(self):
        import threading, urllib.request, urllib.error
        server=HTTPServer(('127.0.0.1',0),Handler); t=threading.Thread(target=server.serve_forever,daemon=True); t.start()
        try:
            url=f'http://127.0.0.1:{server.server_port}'
            assert urllib.request.urlopen(url+'/health').read()==b'{"status":"ok"}'
            try: urllib.request.urlopen(url+'/missing')
            except urllib.error.HTTPError as e: assert e.code==404
            else: raise AssertionError('expected 404')
        finally: server.shutdown(); server.server_close(); t.join()
