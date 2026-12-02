#include <cassert>
#include <cstdint>
#include <functional>
#include <iostream>
#include <limits>
#include <queue>
#include <stdexcept>
#include <utility>
#include <vector>
using Cost=std::int64_t;
using Graph=std::vector<std::vector<std::pair<std::size_t,int>>>;
std::vector<Cost> shortest(const Graph& g,std::size_t s){
 if(s>=g.size())throw std::invalid_argument("source");
 for(const auto& list:g)for(auto [v,w]:list)if(v>=g.size()||w<0)throw std::invalid_argument("edge");
 constexpr Cost inf=std::numeric_limits<Cost>::max();
 std::vector<Cost>d(g.size(),inf);
 using Item=std::pair<Cost,std::size_t>;
 std::priority_queue<Item,std::vector<Item>,std::greater<Item>>q;
 d[s]=0;q.emplace(0,s);
 while(!q.empty()){auto [c,u]=q.top();q.pop();if(c!=d[u])continue;
 for(auto [v,w]:g[u]){if(c>inf-w)throw std::overflow_error("cost");if(c+w<d[v]){d[v]=c+w;q.emplace(d[v],v);}}}
 return d;
}
int main(){Graph g={{{1,7},{2,2}},{{3,1}},{{1,2},{3,9}},{},{}};auto d=shortest(g,0);assert(d[0]==0&&d[1]==4&&d[2]==2&&d[3]==5&&d[4]==std::numeric_limits<Cost>::max());std::cout<<"Routing regression passed\n";}
