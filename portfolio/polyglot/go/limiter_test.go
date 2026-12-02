package ratelimit
import ("testing";"time";"sync";"sync/atomic")
func TestRefill(t *testing.T){now:=time.Unix(0,0);l:=New(2,1,now);if !l.Allow(now)||!l.Allow(now)||l.Allow(now){t.Fatal("burst")};if !l.Allow(now.Add(time.Second)){t.Fatal("refill")}}
func TestConcurrent(t *testing.T){now:=time.Unix(0,0);l:=New(10,1,now);var wg sync.WaitGroup;var n atomic.Int32;for i:=0;i<100;i++{wg.Add(1);go func(){defer wg.Done();if l.Allow(now){n.Add(1)}}()};wg.Wait();if n.Load()!=10{t.Fatal(n.Load())}}
