import struct
MAX_FRAME=1024*1024

def encode(payload):
    if len(payload)>MAX_FRAME: raise ValueError('oversized frame')
    return struct.pack('!I',len(payload))+payload
class Decoder:
    def __init__(self): self.buffer=bytearray()
    def feed(self,data):
        self.buffer.extend(data); out=[]
        while len(self.buffer)>=4:
            size=struct.unpack_from('!I',self.buffer)[0]
            if size>MAX_FRAME: self.buffer.clear(); raise ValueError('oversized frame')
            if len(self.buffer)<size+4: break
            out.append(bytes(self.buffer[4:4+size])); del self.buffer[:4+size]
        return out
