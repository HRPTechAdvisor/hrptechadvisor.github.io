import sqlite3, json
class Store:
    def __init__(self,path):
        self.db=sqlite3.connect(path)
        self.db.execute('CREATE TABLE IF NOT EXISTS kv (k TEXT PRIMARY KEY, v TEXT NOT NULL)')
    def put(self,key,value):
        with self.db: self.db.execute('INSERT INTO kv VALUES (?,?) ON CONFLICT(k) DO UPDATE SET v=excluded.v',(key,json.dumps(value)))
    def get(self,key):
        row=self.db.execute('SELECT v FROM kv WHERE k=?',(key,)).fetchone()
        if row is None: raise KeyError(key)
        return json.loads(row[0])
    def delete(self,key):
        with self.db: return self.db.execute('DELETE FROM kv WHERE k=?',(key,)).rowcount==1
    def close(self): self.db.close()
