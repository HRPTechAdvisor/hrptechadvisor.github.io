"""Static regression checks for vehicle lifecycle and garage validation."""
import pathlib
import unittest

SOURCE = pathlib.Path(__file__).resolve().parents[1] / "src/server/Tycoon.server.lua"


class VehicleContract(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.source = SOURCE.read_text(encoding="utf-8")
        cls.spawn = cls.source.split("local function spawnCar(player,id)", 1)[1].split("RunService.Heartbeat:Connect", 1)[0]

    def ordered(self, *markers):
        positions = [self.spawn.index(marker) for marker in markers]
        self.assertEqual(positions, sorted(positions))

    def test_rejected_requests_consume_budget(self):
        self.ordered("if not active(s)", "if now-(s.lastCarAttempt or -10)<1",
                     "s.lastCarAttempt=now", 'typeof(id)~="number"',
                     "nearby(player,locations[id],12)", "workspace:GetPartBoundsInBox")

    def test_occupied_car_not_replaced(self):
        self.ordered("if previous and previous.seat.Occupant then return end",
                     'Instance.new("Model")', "removeCar(player)", "cars[player]={",
                     "s.lastCar=os.clock()")

    def test_ground_checks_precede_creation(self):
        self.ordered("workspace:GetPartBoundsInBox", "local center=workspace:Raycast",
                     "center.Normal.Y<0.7", "local wheel=workspace:Raycast",
                     "math.abs(wheel.Position.Y-center.Position.Y)>1.5",
                     'Instance.new("Model")')

    def test_character_removal_cleans_vehicle(self):
        self.assertIn("Players.PlayerRemoving:Connect(removeCar)", self.source)
        self.assertIn("player.CharacterRemoving:Connect(function() removeCar(player) end)", self.source)


if __name__ == "__main__":
    unittest.main()
