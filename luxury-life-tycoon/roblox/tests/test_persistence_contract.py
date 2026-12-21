"""Source-level persistence regression contracts; not a Roblox runtime test."""
import unittest
from pathlib import Path

SOURCE = (Path(__file__).resolve().parents[1] / "src/server/Tycoon.server.lua").read_text(encoding="utf-8")


class PersistenceContract(unittest.TestCase):
    def test_both_transactions_preserve_metadata(self):
        self.assertEqual(SOURCE.count("store:UpdateAsync(tostring(p.UserId),function(old,keyInfo)"), 2)
        self.assertEqual(SOURCE.count("keyInfo and keyInfo:GetUserIds() or {p.UserId},keyInfo and keyInfo:GetMetadata() or {}"), 2)

    def test_renewal_uses_committed_deadline(self):
        self.assertIn("if not release then write.lease=os.time()+180 end", SOURCE)
        self.assertIn("if ok and result and not release then s.leaseDeadline=result.lease end", SOURCE)

    def test_orphaned_lease_rejected_before_claim(self):
        guard = SOURCE.index("if old.session==nil and lease~=nil and lease~=0 then return nil end")
        claim = SOURCE.index("old.session=s.session;old.lease=os.time()+180")
        self.assertLess(guard, claim)

    def test_studio_namespace_isolated(self):
        self.assertIn('studio and "LuxuryLife_StudioTest_v1" or "LuxuryLife_v1"', SOURCE)
        self.assertIn("if not studio or studioPersistence then", SOURCE)


if __name__ == "__main__":
    unittest.main()
