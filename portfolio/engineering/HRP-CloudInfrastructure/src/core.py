from http.server import BaseHTTPRequestHandler, HTTPServer
class Handler(BaseHTTPRequestHandler):
    def do_GET(self):
        if self.path=='/health': body=b'{"status":"ok"}'; status=200
        else: body=b'{"error":"not found"}'; status=404
        self.send_response(status); self.send_header('Content-Type','application/json'); self.send_header('Content-Length',str(len(body))); self.end_headers(); self.wfile.write(body)
if __name__=='__main__': HTTPServer(('0.0.0.0',8080),Handler).serve_forever()
