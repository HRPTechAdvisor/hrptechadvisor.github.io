import Foundation
func cameraDistance(_ obstruction: Double?, maximum: Double = 4) -> Double {
 guard let hit = obstruction, hit.isFinite else { return maximum }
 return max(0.25, min(maximum, hit - 0.3))
}
assert(cameraDistance(nil) == 4)
assert(cameraDistance(0.1) == 0.25)
