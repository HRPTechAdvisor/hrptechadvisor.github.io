using System;
public static class Movement {
 public static double Damp(double current,double target,double dt,double rate) {
 if(!double.IsFinite(current)||!double.IsFinite(target)) return 0;
 if(!double.IsFinite(dt)||!double.IsFinite(rate)||dt<=0||rate<=0)return current;
 return target+(current-target)*Math.Exp(-Math.Min(dt,.25)*rate);
 }
}
