# Polyglot engineering lab

Independent reference implementations, not production services. The C++ and C# versions implement priority-queue Dijkstra against the same five-node fixture (expected distances 0,4,2,5,unreachable). Go implements a synchronized token bucket with deterministic timestamps. Rust implements a bounded length-prefixed binary codec. SQL models experiment samples with referential integrity and indexed summaries.

Run from this directory:

- C#: dotnet run --project dotnet/RouteLab.csproj (requires .NET 8 SDK/runtime)
- C++: g++ -std=c++20 -Wall -Wextra -Werror cpp/route.cpp -o route && ./route
- Go: cd go && go test -race ./...
- Rust: cd rust && cargo test
- SQL: python sql/test_schema.py

CI configuration provides separate toolchains. Passing a fixture does not establish production performance, security or interoperability.
