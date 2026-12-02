using System.Text.Json;
record Edge(int To, int Cost);
static class Router {
    public static long[] Distances(IReadOnlyList<Edge>[] graph, int source) {
        if(source<0 || source>=graph.Length) throw new ArgumentOutOfRangeException(nameof(source));
        foreach(var list in graph) foreach(var e in list) if(e.Cost<0 || e.To<0 || e.To>=graph.Length) throw new ArgumentException("Invalid edge");
        var d=Enumerable.Repeat(long.MaxValue,graph.Length).ToArray();
        var q=new PriorityQueue<int,long>(); d[source]=0; q.Enqueue(source,0);
        while(q.TryDequeue(out int u,out long cost)) {
            if(cost!=d[u]) continue;
            foreach(var e in graph[u]) {long next=checked(cost+e.Cost); if(next<d[e.To]){d[e.To]=next;q.Enqueue(e.To,next);}}
        }
        return d;
    }
}
class Program {
    static void Main() {
        IReadOnlyList<Edge>[] graph={new Edge[]{new(1,7),new(2,2)},new Edge[]{new(3,1)},new Edge[]{new(1,2),new(3,9)},Array.Empty<Edge>(),Array.Empty<Edge>()};
        var d=Router.Distances(graph,0);
        if(!d.SequenceEqual(new long[]{0,4,2,5,long.MaxValue})) throw new Exception("Routing regression");
        Console.WriteLine(JsonSerializer.Serialize(d.Select(x=>x==long.MaxValue?(long?)null:x)));
    }
}