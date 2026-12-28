import math
import unittest

def orbital_speed(mu, radius):
    return math.sqrt(mu / radius) if math.isfinite(mu) and math.isfinite(radius) and mu >= 0 and radius > 0 else 0.0

class OrbitTests(unittest.TestCase):
    def test_speed(self):
        self.assertEqual(orbital_speed(100, 4), 5)
    def test_invalid_radius(self):
        self.assertEqual(orbital_speed(100, 0), 0)

if __name__ == "__main__":
    unittest.main()
