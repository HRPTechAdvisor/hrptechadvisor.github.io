#include <cmath>
#include <algorithm>
extern "C" double blend_pose(double current,double target,double dt,double response) {
 if(!std::isfinite(current)||!std::isfinite(target)) return 0;
 if(!std::isfinite(dt)||!std::isfinite(response)||dt<=0||response<=0) return current;
 return current+(target-current)*(-std::expm1(-std::min(dt,0.25)*response));
}
#ifdef TEST_ANIMATION
#include <cassert>
int main(){assert(blend_pose(0,1,0,12)==0);assert(blend_pose(0,1,.016,12)>0);assert(blend_pose(0,1,.016,12)<1);}
#endif
