"""Static regression checks for shared interaction validation."""
import unittest
from pathlib import Path

SOURCE = (Path(__file__).resolve().parents[1] / "src/server/Tycoon.server.lua").read_text(encoding="utf-8")
NEARBY = SOURCE.split("local function nearby(", 1)[1].split("\nend", 1)[0]


class InteractionContract(unittest.TestCase):
    def test_invalid_radius_rejected(self):
        self.assertIn('typeof(pos)~="Vector3"', NEARBY)
        self.assertIn("radius>=0 and radius<math.huge", NEARBY)

    def test_character_and_root_are_attached(self):
        for guard in ('character:IsDescendantOf(workspace)', 'root:IsA("BasePart")', 'root:IsDescendantOf(character)'):
            self.assertIn(guard, NEARBY)

    def test_dead_or_invalid_health_rejected(self):
        self.assertIn("humanoid.Health>0 and humanoid.Health<math.huge", NEARBY)

    def test_distance_is_finite_and_bounded(self):
        self.assertIn("distance==distance and distance<math.huge and distance<=radius", NEARBY)

    def test_guards_precede_distance_calculation(self):
        for guard in ("radius>=0", "root:IsDescendantOf(character)", "humanoid.Health>0"):
            self.assertLess(NEARBY.index(guard), NEARBY.index("local distance="))


if __name__ == "__main__":
    unittest.main()
