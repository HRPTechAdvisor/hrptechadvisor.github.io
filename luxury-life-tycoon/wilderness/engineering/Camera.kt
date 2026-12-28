fun cameraDistance(hit: Double?, maximum: Double = 4.0): Double =
 if (hit == null || !hit.isFinite()) maximum else (hit - 0.3).coerceIn(0.25, maximum)
fun main() { check(cameraDistance(null) == 4.0); check(cameraDistance(0.1) == 0.25) }
