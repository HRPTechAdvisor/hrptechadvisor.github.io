// Portable simulation kernel; compile to WebAssembly in a future integration.
#[no_mangle]
pub extern "C" fn orbital_speed(mu: f64, radius: f64) -> f64 {
    if !mu.is_finite() || !radius.is_finite() || mu < 0.0 || radius <= 0.0 { return 0.0; }
    (mu / radius).sqrt()
}
#[cfg(test)]
mod tests {
    use super::*;
    #[test] fn speed() { assert_eq!(orbital_speed(100.0, 4.0), 5.0); }
    #[test] fn invalid() { assert_eq!(orbital_speed(100.0, 0.0), 0.0); }
}
