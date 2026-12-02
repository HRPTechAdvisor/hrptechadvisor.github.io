"""Page allocator and virtual address translation simulator."""
class Memory:
    def __init__(self,frames=16,page_size=4096):
        if frames<1 or page_size<1: raise ValueError("invalid memory")
        self.frames=frames; self.page_size=page_size; self.free=set(range(frames)); self.tables={}
    def map(self,pid,vpn,writable=True):
        if vpn<0: raise ValueError("negative virtual page")
        table=self.tables.setdefault(pid,{})
        if vpn in table: raise ValueError("already mapped")
        if not self.free: raise MemoryError("out of frames")
        frame=min(self.free); self.free.remove(frame); table[vpn]=(frame,writable); return frame
    def translate(self,pid,address,write=False):
        if address<0: raise ValueError("negative address")
        vpn,offset=divmod(address,self.page_size)
        try: frame,writable=self.tables[pid][vpn]
        except KeyError: raise MemoryError("page fault") from None
        if write and not writable: raise PermissionError("read-only page")
        return frame*self.page_size+offset
    def unmap(self,pid,vpn):
        frame,_=self.tables[pid].pop(vpn); self.free.add(frame)
    def exit(self,pid):
        for frame,_ in self.tables.pop(pid,{}).values(): self.free.add(frame)
