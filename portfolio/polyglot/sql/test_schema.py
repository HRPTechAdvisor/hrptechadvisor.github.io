import sqlite3, unittest
from pathlib import Path
class DatabaseTests(unittest.TestCase):
 def setUp(self):
  self.db=sqlite3.connect(":memory:")
  self.db.executescript(Path(__file__).with_name("schema.sql").read_text())
  self.db.execute("INSERT INTO experiment VALUES(1,'example',42)")
 def tearDown(self): self.db.close()
 def test_summary(self):
  self.db.executemany("INSERT INTO sample VALUES(?,?,?,?)",[(1,1,"baseline",10),(2,1,"baseline",20),(3,1,"outage",40)])
  self.assertEqual(self.db.execute("SELECT requests,mean_ms FROM scenario_summary WHERE scenario='baseline'").fetchone(),(2,15))
 def test_constraints(self):
  with self.assertRaises(sqlite3.IntegrityError): self.db.execute("INSERT INTO sample VALUES(1,99,'baseline',10)")
  with self.assertRaises(sqlite3.IntegrityError): self.db.execute("INSERT INTO sample VALUES(1,1,'baseline',-1)")
 def test_cascade(self):
  self.db.execute("INSERT INTO sample VALUES(1,1,'outage',10)")
  self.db.execute("DELETE FROM experiment WHERE id=1")
  self.assertEqual(self.db.execute("SELECT COUNT(*) FROM sample").fetchone()[0],0)
if __name__=="__main__":unittest.main()
