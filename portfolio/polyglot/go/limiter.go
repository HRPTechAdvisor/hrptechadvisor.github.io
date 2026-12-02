package ratelimit
import ("sync";"time";"math")
type Limiter struct { mu sync.Mutex; tokens,capacity,rate float64; last time.Time }
func New(capacity, rate float64, now time.Time) *Limiter {
 if capacity<1 || rate<=0 || math.IsNaN(capacity) || math.IsNaN(rate) || math.IsInf(capacity,0) || math.IsInf(rate,0) { panic("invalid configuration") }
 return &Limiter{tokens:capacity,capacity:capacity,rate:rate,last:now}
}
func(l *Limiter) Allow(now time.Time) bool {
 l.mu.Lock();defer l.mu.Unlock()
 if now.After(l.last){l.tokens=math.Min(l.capacity,l.tokens+now.Sub(l.last).Seconds()*l.rate);l.last=now}
 if l.tokens<1{return false};l.tokens--;return true
}
