export const projects=[
  {
    "id": "p1",
    "name": "Service Capacity Lab",
    "category": "Systems & infrastructure",
    "desc": "Compare seeded workload scenarios, configure workers, inspect latency and export results.",
    "status": "Interactive demo",
    "links": [
      {
        "label": "Open simulation",
        "url": "/portfolio/labs/capacity/"
      },
      {
        "label": "Source",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/v3"
      }
    ],
    "release": "V3",
    "featured": true,
    "tags": [
      "JavaScript",
      "Discrete-event simulation",
      "Performance"
    ],
    "verification": "Core tests previously passed; redesigned browser UI not verified"
  },
  {
    "id": "p2",
    "name": "Graph Routing Lab",
    "category": "Computer science",
    "desc": "Analyze an editable ten-node network, compare weighted and unweighted paths and export graph results.",
    "status": "Interactive demo",
    "links": [
      {
        "label": "Open graph",
        "url": "/portfolio/labs/routing/"
      },
      {
        "label": "Source",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/v3"
      }
    ],
    "release": "V3",
    "featured": true,
    "tags": [
      "JavaScript",
      "Graph algorithms",
      "Dijkstra",
      "Python",
      "Unit tests",
      "C#",
      ".NET",
      "C++",
      "Algorithms",
      "Performance"
    ],
    "verification": "Core tests previously passed; redesigned browser UI not verified",
    "variants": [
      {
        "id": "p44",
        "name": "HRP-Algorithms",
        "desc": "Search, sorting and graph traversal",
        "release": "Engineering library",
        "status": "Source & tests",
        "links": [
          {
            "label": "Source and tests",
            "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-Algorithms"
          }
        ]
      },
      {
        "id": "p81",
        "name": "Priority-queue routing",
        "desc": "Strongly typed graph validation and checked cost arithmetic.",
        "release": "Polyglot laboratory",
        "status": "Source & tests",
        "links": [
          {
            "label": "Inspect source",
            "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/polyglot/dotnet"
          },
          {
            "label": "Engineering overview",
            "url": "/portfolio/polyglot/"
          }
        ]
      },
      {
        "id": "p82",
        "name": "Native routing engine",
        "desc": "Native priority-queue Dijkstra with integer overflow checks.",
        "release": "Polyglot laboratory",
        "status": "Source & tests",
        "links": [
          {
            "label": "Inspect source",
            "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/polyglot/cpp"
          },
          {
            "label": "Engineering overview",
            "url": "/portfolio/polyglot/"
          }
        ]
      }
    ]
  },
  {
    "id": "p3",
    "name": "Expression Virtual Machine",
    "category": "Computer science",
    "desc": "Inspect arithmetic tokens, bytecode, execution stepping and JSON exports.",
    "status": "Interactive demo",
    "links": [
      {
        "label": "Open compiler",
        "url": "/portfolio/labs/vm/"
      },
      {
        "label": "Source",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/v3"
      }
    ],
    "release": "V3",
    "featured": true,
    "tags": [
      "JavaScript",
      "Parsing",
      "Bytecode",
      "Python",
      "Unit tests",
      "Browser reference"
    ],
    "verification": "Core tests previously passed; redesigned browser UI not verified",
    "variants": [
      {
        "id": "p49",
        "name": "HRP-Compiler",
        "desc": "Arithmetic parser and stack bytecode interpreter",
        "release": "Engineering library",
        "status": "Source & tests",
        "links": [
          {
            "label": "Source and tests",
            "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-Compiler"
          }
        ]
      },
      {
        "id": "p68",
        "name": "Calculator Application",
        "desc": "Evaluate arithmetic with precedence and parentheses without eval.",
        "release": "Legacy collection",
        "status": "Reference demo",
        "links": [
          {
            "label": "Open reference version",
            "url": "/portfolio/versions/2026-12-01/calculator/"
          }
        ]
      }
    ]
  },
  {
    "id": "p4",
    "name": "Durable log storage",
    "category": "Systems & infrastructure",
    "desc": "Append-only binary records, checksum validation, recovery and compaction.",
    "status": "Source & tests",
    "links": [
      {
        "label": "Inspect source",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/blob/main/portfolio/v4/storage.py"
      },
      {
        "label": "Case study",
        "url": "/portfolio/v4/"
      }
    ],
    "release": "V4",
    "featured": true,
    "tags": [
      "Python",
      "Binary storage",
      "CRC32",
      "Unit tests"
    ],
    "verification": "Core tests passed",
    "variants": [
      {
        "id": "p47",
        "name": "HRP-DatabaseEngine",
        "desc": "Transactional SQLite-backed key/value store; not a custom SQL engine",
        "release": "Engineering library",
        "status": "Source & tests",
        "links": [
          {
            "label": "Source and tests",
            "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-DatabaseEngine"
          }
        ]
      }
    ]
  },
  {
    "id": "p6",
    "name": "Logistic regression",
    "category": "AI & data",
    "desc": "Train-only normalization, gradient descent, regularization and evaluation.",
    "status": "Source & tests",
    "links": [
      {
        "label": "Inspect source",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/blob/main/portfolio/v4/ml.py"
      },
      {
        "label": "Case study",
        "url": "/portfolio/v4/"
      }
    ],
    "release": "V4",
    "featured": true,
    "tags": [
      "Python",
      "Logistic regression",
      "Model evaluation",
      "Unit tests"
    ],
    "verification": "Core tests passed",
    "variants": [
      {
        "id": "p52",
        "name": "HRP-AI-Engine",
        "desc": "Linear regression trained with gradient descent",
        "release": "Engineering library",
        "status": "Source & tests",
        "links": [
          {
            "label": "Source and tests",
            "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-AI-Engine"
          }
        ]
      }
    ]
  },
  {
    "id": "p7",
    "name": "Virtual memory model",
    "category": "Systems & infrastructure",
    "desc": "Frame allocation, virtual address translation and page faults.",
    "status": "Source & tests",
    "links": [
      {
        "label": "Inspect source",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/blob/main/portfolio/v4/memory.py"
      },
      {
        "label": "Case study",
        "url": "/portfolio/v4/"
      }
    ],
    "release": "V4",
    "featured": true,
    "tags": [
      "Python",
      "Virtual memory"
    ],
    "verification": "Core tests passed"
  },
  {
    "id": "p8",
    "name": "x86 kernel",
    "category": "Systems & infrastructure",
    "desc": "Multiboot entry, C kernel and VGA text output.",
    "status": "Build reference",
    "links": [
      {
        "label": "Inspect source",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/v5/kernel"
      },
      {
        "label": "Platform release",
        "url": "/portfolio/v5/"
      }
    ],
    "release": "V5",
    "featured": true,
    "tags": [
      "C",
      "Assembly",
      "Multiboot"
    ],
    "verification": "Build not verified"
  },
  {
    "id": "p9",
    "name": "Network replication",
    "category": "Systems & infrastructure",
    "desc": "Persistent ordered HTTP replicas and majority acknowledgement; no consensus safety guarantee.",
    "status": "Source & tests",
    "links": [
      {
        "label": "Inspect source",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/v5/replication"
      },
      {
        "label": "Platform release",
        "url": "/portfolio/v5/"
      }
    ],
    "release": "V5",
    "featured": false,
    "tags": [
      "Python",
      "HTTP",
      "Replication",
      "Quorum",
      "Fault tolerance",
      "Unit tests"
    ],
    "verification": "Core tests passed",
    "variants": [
      {
        "id": "p5",
        "name": "Quorum & failover model",
        "desc": "Deterministic majority-commit simulation; not a network consensus implementation.",
        "release": "V4",
        "status": "Source & tests",
        "links": [
          {
            "label": "Inspect source",
            "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/blob/main/portfolio/v4/consensus.py"
          },
          {
            "label": "Case study",
            "url": "/portfolio/v4/"
          }
        ]
      },
      {
        "id": "p51",
        "name": "HRP-DistributedSystems",
        "desc": "In-memory versioned replication model; not consensus",
        "release": "Engineering library",
        "status": "Source & tests",
        "links": [
          {
            "label": "Source and tests",
            "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-DistributedSystems"
          }
        ]
      }
    ]
  },
  {
    "id": "p10",
    "name": "Container & Kubernetes",
    "category": "Systems & infrastructure",
    "desc": "Container image, health checks, security settings and deployment manifest.",
    "status": "Build reference",
    "links": [
      {
        "label": "Inspect source",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/v5/cloud"
      },
      {
        "label": "Platform release",
        "url": "/portfolio/v5/"
      }
    ],
    "release": "V5",
    "featured": false,
    "tags": [
      "Docker",
      "Kubernetes",
      "Python",
      "Unit tests"
    ],
    "verification": "Build not verified",
    "variants": [
      {
        "id": "p53",
        "name": "HRP-CloudInfrastructure",
        "desc": "Minimal HTTP health service",
        "release": "Engineering library",
        "status": "Source & tests",
        "links": [
          {
            "label": "Source and tests",
            "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-CloudInfrastructure"
          }
        ]
      }
    ]
  },
  {
    "id": "p20",
    "name": "PixelPress",
    "category": "Apps & interfaces",
    "desc": "Static PNG lossless IDAT recompression and download.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Test product",
        "url": "/portfolio/challenge-lab/?tool=png"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p21",
    "name": "Diff Studio",
    "category": "Apps & interfaces",
    "desc": "Compare two text versions with exact line insertions and deletions.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Test product",
        "url": "/portfolio/challenge-lab/?tool=diff"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p24",
    "name": "HRP MinuteLab",
    "category": "AI & data",
    "desc": "Machine-learning classifier and chronological one-minute contract quote simulations. Synthetic or authorized data only; no actual orders or live performance claims.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Run research demo",
        "url": "/portfolio/minute-lab/"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p26",
    "name": "HRP Analytics",
    "category": "AI & data",
    "desc": "Import CSV text and calculate numeric summaries. No database connector yet.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Try interactive demo",
        "url": "/portfolio/studio/?tool=analytics"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p28",
    "name": "HRP Automation",
    "category": "Systems & infrastructure",
    "desc": "Compose and run ordered text transformation steps. No scheduled execution yet.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Try interactive demo",
        "url": "/portfolio/studio/?tool=automation"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p30",
    "name": "HRP Sentinel",
    "category": "Systems & infrastructure",
    "desc": "Calculate uptime, downtime, coverage, incident counts and SLA bounds. Import and export observation data locally.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Use reporting demo",
        "url": "/portfolio/sentinel/index.html"
      }
    ],
    "release": "V2",
    "featured": true,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p31",
    "name": "ApplyPilot",
    "category": "Apps & interfaces",
    "desc": "Add, organize and track opportunities with browser storage and CSV export. Fictional examples available; the private production prototype remains separate.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Try career workflow",
        "url": "/portfolio/career/index.html"
      }
    ],
    "release": "V2",
    "featured": true,
    "tags": [],
    "verification": "Not interaction-tested",
    "variants": [
      {
        "id": "p36",
        "name": "AI Job Agent",
        "desc": "Job discovery and career automation project. Related browser workflow demo is available; not a live search agent.",
        "release": "V2",
        "status": "Private project / preview",
        "links": [
          {
            "label": "Try workflow demo",
            "url": "/portfolio/career/index.html"
          }
        ]
      },
      {
        "id": "p18",
        "name": "DealScope",
        "desc": "Search, sort and deduplicate imported deals. Fictional samples; no live verification.",
        "release": "V2",
        "status": "Interactive prototype",
        "links": [
          {
            "label": "Test product",
            "url": "/portfolio/challenge-lab/?tool=deals"
          }
        ]
      }
    ]
  },
  {
    "id": "p35",
    "name": "Activity Service",
    "category": "Systems & infrastructure",
    "desc": "Reliability-oriented Python API. No live hosted service is offered.",
    "status": "Project reference",
    "links": [
      {
        "label": "View public project",
        "url": "https://github.com/HRPTechAdvisor/ambi-style-activity-service"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p50",
    "name": "HRP-NetworkStack",
    "category": "Systems & infrastructure",
    "desc": "Binary message framing; not a full TCP/IP stack",
    "status": "Source & tests",
    "links": [
      {
        "label": "Source and tests",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-NetworkStack"
      }
    ],
    "release": "Engineering library",
    "featured": false,
    "tags": [
      "Python",
      "Unit tests",
      "Rust",
      "Memory safety",
      "Networking"
    ],
    "verification": "Core tests passed",
    "variants": [
      {
        "id": "p84",
        "name": "Binary frame codec",
        "desc": "Bounded length-prefixed protocol encoding and decoding with borrowed slices.",
        "release": "Polyglot laboratory",
        "status": "Source & tests",
        "links": [
          {
            "label": "Inspect source",
            "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/polyglot/rust"
          },
          {
            "label": "Engineering overview",
            "url": "/portfolio/polyglot/"
          }
        ]
      }
    ]
  },
  {
    "id": "p56",
    "name": "HRP-API-Gateway",
    "category": "Systems & infrastructure",
    "desc": "In-process routing and token-bucket rate limiting",
    "status": "Source & tests",
    "links": [
      {
        "label": "Source and tests",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-API-Gateway"
      }
    ],
    "release": "Engineering library",
    "featured": false,
    "tags": [
      "Python",
      "Unit tests",
      "Go",
      "Concurrency",
      "Rate limiting"
    ],
    "verification": "Core tests passed",
    "variants": [
      {
        "id": "p83",
        "name": "Concurrent rate limiter",
        "desc": "Mutex-protected token bucket with deterministic refill and concurrency tests.",
        "release": "Polyglot laboratory",
        "status": "Source & tests",
        "links": [
          {
            "label": "Inspect source",
            "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/polyglot/go"
          },
          {
            "label": "Engineering overview",
            "url": "/portfolio/polyglot/"
          }
        ]
      }
    ]
  },
  {
    "id": "p85",
    "name": "Experiment database",
    "category": "Systems & infrastructure",
    "desc": "Relational constraints, indexing and aggregate views with SQLite tests.",
    "status": "Source & tests",
    "links": [
      {
        "label": "Inspect source",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/polyglot/sql"
      },
      {
        "label": "Engineering overview",
        "url": "/portfolio/polyglot/"
      }
    ],
    "release": "Polyglot laboratory",
    "featured": true,
    "tags": [
      "SQL",
      "SQLite",
      "Python"
    ],
    "verification": "3 SQL tests passed on Windows"
  }
];
export const archivedProjects=[
  {
    "id": "p42",
    "name": "Markdown Practice",
    "category": "Web & creative",
    "desc": "Public documentation practice repository.",
    "status": "Project reference",
    "links": [
      {
        "label": "View project",
        "url": "https://github.com/HRPTechAdvisor/Mark-Down-Practice"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p59",
    "name": "HighSail Game Studio",
    "category": "Games & graphics",
    "desc": "Select a game to see its existing public preview.",
    "status": "Reference demo",
    "links": [
      {
        "label": "Open directory",
        "url": "/portfolio/versions/2026-12-01/studio/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p62",
    "name": "BitFrost Coin",
    "category": "AI & data",
    "desc": "Commercial/financial source remains private. No token issuance or investment functionality.",
    "status": "Protected concept",
    "links": [
      {
        "label": "View concept",
        "url": "/portfolio/versions/2026-12-01/bitfrost/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not public"
  },
  {
    "id": "p72",
    "name": "Lab Projects",
    "category": "Computer science",
    "desc": "Public reference examples; academic submissions remain private.",
    "status": "Reference demo",
    "links": [
      {
        "label": "Open directory",
        "url": "/portfolio/versions/2026-12-01/labs/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p74",
    "name": "Stock Prediction App",
    "category": "AI & data",
    "desc": "Financial implementation remains private; no investment predictions published.",
    "status": "Protected concept",
    "links": [
      {
        "label": "View concept",
        "url": "/portfolio/versions/2026-12-01/stock/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not public"
  },
  {
    "id": "p75",
    "name": "Portal Eco Coin (PEC)",
    "category": "AI & data",
    "desc": "Commercial/financial source remains private; no token issuance.",
    "status": "Protected concept",
    "links": [
      {
        "label": "View concept",
        "url": "/portfolio/versions/2026-12-01/pec/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not public"
  },
  {
    "id": "p11",
    "name": "WebGL rendering lab",
    "category": "Games & graphics",
    "desc": "Indexed 3D cube geometry, GPU shaders, perspective and directional lighting.",
    "status": "Interactive demo",
    "links": [
      {
        "label": "Open renderer",
        "url": "/portfolio/v5/graphics/"
      },
      {
        "label": "Platform release",
        "url": "/portfolio/v5/"
      }
    ],
    "release": "V5",
    "featured": true,
    "tags": [
      "WebGL",
      "GLSL",
      "JavaScript"
    ],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p12",
    "name": "Android platform lab",
    "category": "Apps & interfaces",
    "desc": "Native Kotlin activity with local notes persistence; full Gradle project not included.",
    "status": "Build reference",
    "links": [
      {
        "label": "Inspect source",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/v5/android"
      },
      {
        "label": "Platform release",
        "url": "/portfolio/v5/"
      }
    ],
    "release": "V5",
    "featured": false,
    "tags": [
      "Kotlin",
      "Android",
      "Browser reference"
    ],
    "verification": "Build not verified",
    "variants": [
      {
        "id": "p69",
        "name": "Android Studio Practice Project",
        "desc": "Preview a responsive accessible web interface; not an Android APK.",
        "release": "Legacy collection",
        "status": "Reference demo",
        "links": [
          {
            "label": "Open reference version",
            "url": "/portfolio/versions/2026-12-01/android/"
          }
        ]
      }
    ]
  },
  {
    "id": "p13",
    "name": "iOS platform lab",
    "category": "Apps & interfaces",
    "desc": "SwiftUI local notes view; full Xcode project not included.",
    "status": "Build reference",
    "links": [
      {
        "label": "Inspect source",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/v5/ios"
      },
      {
        "label": "Platform release",
        "url": "/portfolio/v5/"
      }
    ],
    "release": "V5",
    "featured": false,
    "tags": [
      "Swift",
      "SwiftUI",
      "iOS"
    ],
    "verification": "Build not verified"
  },
  {
    "id": "p14",
    "name": "AURUM Social",
    "category": "Games & graphics",
    "desc": "Eight playable virtual-credit games, transparent rules and session history. No purchases, prizes, sweepstakes or redemption.",
    "status": "Interactive demo",
    "links": [
      {
        "label": "Open free-play lounge",
        "url": "/portfolio/aurum/"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p15",
    "name": "ORIGIN / Xenocoil",
    "category": "Games & graphics",
    "desc": "Classic growing-snake mechanics, rift gates, asteroid fields, Chronofield slow time and daily seeded grid. Original biomechanical artwork and mobile controls.",
    "status": "Interactive demo",
    "links": [
      {
        "label": "Play ORIGIN",
        "url": "/portfolio/origin/"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p16",
    "name": "Diamond District",
    "category": "Games & graphics",
    "desc": "Fifty campaign districts, daily seeded challenges, endless mode, six gem designs, chain scoring, local unlocks and optional sound. No paid boosts.",
    "status": "Interactive demo",
    "links": [
      {
        "label": "Play Diamond District",
        "url": "/portfolio/diamond-district/"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p17",
    "name": "VOIDBREAK: The Last Signal",
    "category": "Games & graphics",
    "desc": "Three ships, auto-targeted combat, branching upgrades, escalating waves, guardian bosses, Nova ability and local career records. Touch-first design, procedural graphics and optional synthesized sound.",
    "status": "Interactive demo",
    "links": [
      {
        "label": "Play VOIDBREAK",
        "url": "/portfolio/voidbreak/"
      }
    ],
    "release": "V2",
    "featured": true,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p19",
    "name": "Turkey Dash",
    "category": "Games & graphics",
    "desc": "Original playable arcade runner with touch controls and local high score.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Test product",
        "url": "/portfolio/challenge-lab/?tool=runner"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p22",
    "name": "BlockForge",
    "category": "Games & graphics",
    "desc": "Original top-down sandbox with terrain editing, inventory and local save.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Test product",
        "url": "/portfolio/challenge-lab/?tool=blocks"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p23",
    "name": "Household Ledger",
    "category": "Apps & interfaces",
    "desc": "Monthly income and expense planner with local storage and export.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Test product",
        "url": "/portfolio/challenge-lab/?tool=budget"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p25",
    "name": "HRP Intelligence",
    "category": "AI & data",
    "desc": "Search user-supplied notes by keyword and return relevant passages. No external AI model.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Try interactive demo",
        "url": "/portfolio/studio/?tool=intelligence"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p27",
    "name": "HRP DevSuite",
    "category": "Apps & interfaces",
    "desc": "Validate and format JSON with root type and byte count. No network request runner yet.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Try interactive demo",
        "url": "/portfolio/studio/?tool=devsuite"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p29",
    "name": "HRP Rent",
    "category": "Apps & interfaces",
    "desc": "Calculate monthly costs and total move-in cash. No live rental listings.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Try interactive demo",
        "url": "/portfolio/studio/?tool=rent"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested",
    "variants": [
      {
        "id": "p43",
        "name": "Rent / Desktop tutorial",
        "desc": "Rent is represented by a new independent planning prototype above; the original private repository is empty. Desktop tutorial remains a learning project.",
        "release": "V2",
        "status": "Private project / preview",
        "links": []
      },
      {
        "id": "p66",
        "name": "RentEase Platform",
        "desc": "Commercial property and payment implementation remains private; existing public cost planner remains available in V2.",
        "release": "Legacy collection",
        "status": "Protected concept",
        "links": [
          {
            "label": "View concept",
            "url": "/portfolio/versions/2026-12-01/rentease/"
          }
        ]
      },
      {
        "id": "p77",
        "name": "Landlord Community App",
        "desc": "Private property management development; no tenant data exposed.",
        "release": "Legacy collection",
        "status": "Protected concept",
        "links": [
          {
            "label": "View concept",
            "url": "/portfolio/versions/2026-12-01/landlord/"
          }
        ]
      }
    ]
  },
  {
    "id": "p32",
    "name": "Neon Apex",
    "category": "Games & graphics",
    "desc": "Independent racing game with a custom perspective chase camera, overhead view, three cars, three circuits, five rivals and touch controls. Original procedural artwork.",
    "status": "Interactive demo",
    "links": [
      {
        "label": "Play Neon Apex",
        "url": "/portfolio/apex/index.html"
      }
    ],
    "release": "V2",
    "featured": true,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p33",
    "name": "Neon Coast 2097",
    "category": "Games & graphics",
    "desc": "3D browser action and driving demo. Existing project preserved; asset audit pending.",
    "status": "Interactive demo",
    "links": [
      {
        "label": "Play Neon Coast",
        "url": "/neon-coast/district-one.html"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p34",
    "name": "NeonRacing",
    "category": "Games & graphics",
    "desc": "Customized LibreCorsa racing simulator. Original credits and separately licensed assets retained.",
    "status": "Interactive demo",
    "links": [
      {
        "label": "Play NeonRacing",
        "url": "https://hrptechadvisor.github.io/NeonRacing/play.html"
      },
      {
        "label": "Corresponding source & credits",
        "url": "https://github.com/HRPTechAdvisor/NeonRacing"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p37",
    "name": "OmniMind",
    "category": "AI & data",
    "desc": "Browser companion for searchable personal notes and limited device information. Private desktop monitor is separate; no external AI model.",
    "status": "Interactive prototype",
    "links": [
      {
        "label": "Open workspace",
        "url": "/portfolio/omnimind/"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p38",
    "name": "Clean Gutters IA",
    "category": "Web & creative",
    "desc": "Business website built for a client. Client content and rights are separate from software product rights.",
    "status": "Website / source",
    "links": [
      {
        "label": "Visit client site",
        "url": "https://cleanguttersia.com/"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p39",
    "name": "Summer Bellessa fan site",
    "category": "Web & creative",
    "desc": "Media and biography showcase. Third-party images and likeness rights are not offered for sale.",
    "status": "Website / source",
    "links": [
      {
        "label": "Visit fan archive",
        "url": "https://hrptechadvisor.github.io/summerbellessa-fansite/"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p40",
    "name": "The Real Established Portal",
    "category": "Web & creative",
    "desc": "Existing personal and brand portfolio, preserved separately.",
    "status": "Website / source",
    "links": [
      {
        "label": "Open original portfolio",
        "url": "/"
      },
      {
        "label": "Brand site repository",
        "url": "https://github.com/HRPTechAdvisor/therealestablishedportal"
      }
    ],
    "release": "V2",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested",
    "variants": [
      {
        "id": "p41",
        "name": "github.io / rep.github.io",
        "desc": "Earlier website experiments and source history.",
        "release": "V2",
        "status": "Website / source",
        "links": [
          {
            "label": "github.io",
            "url": "https://github.com/HRPTechAdvisor/github.io"
          },
          {
            "label": "rep.github.io",
            "url": "https://github.com/HRPTechAdvisor/rep.github.io"
          }
        ]
      },
      {
        "id": "p73",
        "name": "This Site",
        "desc": "Navigate preserved original versions and development snapshots.",
        "release": "Legacy collection",
        "status": "Reference demo",
        "links": [
          {
            "label": "Open directory",
            "url": "/portfolio/versions/2026-12-01/site/"
          }
        ]
      }
    ]
  },
  {
    "id": "p45",
    "name": "HRP-DataStructures",
    "category": "Computer science",
    "desc": "Binary min-heap and bounded FIFO",
    "status": "Source & tests",
    "links": [
      {
        "label": "Source and tests",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-DataStructures"
      }
    ],
    "release": "Engineering library",
    "featured": false,
    "tags": [
      "Python",
      "Unit tests"
    ],
    "verification": "Core tests passed"
  },
  {
    "id": "p46",
    "name": "HRP-DesignPatterns",
    "category": "Computer science",
    "desc": "Observer and strategy patterns",
    "status": "Source & tests",
    "links": [
      {
        "label": "Source and tests",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-DesignPatterns"
      }
    ],
    "release": "Engineering library",
    "featured": false,
    "tags": [
      "Python",
      "Unit tests"
    ],
    "verification": "Core tests passed"
  },
  {
    "id": "p48",
    "name": "HRP-MiniOS",
    "category": "Systems & infrastructure",
    "desc": "Round-robin scheduling simulator; not a bootable OS",
    "status": "Source & tests",
    "links": [
      {
        "label": "Source and tests",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-MiniOS"
      }
    ],
    "release": "Engineering library",
    "featured": false,
    "tags": [
      "Python",
      "Unit tests"
    ],
    "verification": "Core tests passed"
  },
  {
    "id": "p54",
    "name": "HRP-GameEngine",
    "category": "Games & graphics",
    "desc": "Headless 2D entity simulation; no renderer",
    "status": "Source & tests",
    "links": [
      {
        "label": "Source and tests",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-GameEngine"
      }
    ],
    "release": "Engineering library",
    "featured": false,
    "tags": [
      "Python",
      "Unit tests"
    ],
    "verification": "Core tests passed"
  },
  {
    "id": "p55",
    "name": "HRP-Observability",
    "category": "Systems & infrastructure",
    "desc": "Thread-safe counters and timing summaries",
    "status": "Source & tests",
    "links": [
      {
        "label": "Source and tests",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-Observability"
      }
    ],
    "release": "Engineering library",
    "featured": false,
    "tags": [
      "Python",
      "Unit tests"
    ],
    "verification": "Core tests passed"
  },
  {
    "id": "p57",
    "name": "HRP-TestingFramework",
    "category": "Computer science",
    "desc": "Small assertion runner and exception reporting",
    "status": "Source & tests",
    "links": [
      {
        "label": "Source and tests",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-TestingFramework"
      }
    ],
    "release": "Engineering library",
    "featured": false,
    "tags": [
      "Python",
      "Unit tests"
    ],
    "verification": "Core tests passed"
  },
  {
    "id": "p58",
    "name": "HRP-EngineeringHandbook",
    "category": "Computer science",
    "desc": "Engineering release checklist validator",
    "status": "Source & tests",
    "links": [
      {
        "label": "Source and tests",
        "url": "https://github.com/HRPTechAdvisor/hrptechadvisor.github.io/tree/main/portfolio/engineering/HRP-EngineeringHandbook"
      }
    ],
    "release": "Engineering library",
    "featured": false,
    "tags": [
      "Python",
      "Unit tests"
    ],
    "verification": "Core tests passed"
  },
  {
    "id": "p60",
    "name": "HRP Tech Advisor",
    "category": "Apps & interfaces",
    "desc": "Estimate engineering scope using feature count, integration count and testing days.",
    "status": "Reference demo",
    "links": [
      {
        "label": "Open reference version",
        "url": "/portfolio/versions/2026-12-01/advisor/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p61",
    "name": "BiFrost Collective",
    "category": "Web & creative",
    "desc": "Generate a coordinated palette from a base hue.",
    "status": "Reference demo",
    "links": [
      {
        "label": "Open reference version",
        "url": "/portfolio/versions/2026-12-01/bifrost/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p63",
    "name": "The Portal",
    "category": "Apps & interfaces",
    "desc": "Track daily tasks locally; no health records, paid services or external AI.",
    "status": "Project reference",
    "links": [
      {
        "label": "Open reference version",
        "url": "/portfolio/versions/2026-12-01/portal/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested",
    "variants": [
      {
        "id": "p65",
        "name": "WellnessPro App",
        "desc": "Local nonclinical habit checklist; no patient records or treatment advice.",
        "release": "Legacy collection",
        "status": "Project reference",
        "links": [
          {
            "label": "Open reference version",
            "url": "/portfolio/versions/2026-12-01/wellness/"
          }
        ]
      }
    ]
  },
  {
    "id": "p64",
    "name": "Nutrition Tracker",
    "category": "Apps & interfaces",
    "desc": "Enter label calories and servings; sum daily entries locally.",
    "status": "Reference demo",
    "links": [
      {
        "label": "Open reference version",
        "url": "/portfolio/versions/2026-12-01/nutrition/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p67",
    "name": "LinkedIn Profile & Resume Development",
    "category": "Apps & interfaces",
    "desc": "Build and export a plain-text resume outline locally.",
    "status": "Reference demo",
    "links": [
      {
        "label": "Open reference version",
        "url": "/portfolio/versions/2026-12-01/resume/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p70",
    "name": "Breakout",
    "category": "Web & creative",
    "desc": "Organize episode outlines and export notes.",
    "status": "Reference demo",
    "links": [
      {
        "label": "Open reference version",
        "url": "/portfolio/versions/2026-12-01/breakout/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p71",
    "name": "Blog Posts on Medium",
    "category": "Web & creative",
    "desc": "Draft article titles and outlines locally.",
    "status": "Reference demo",
    "links": [
      {
        "label": "Open reference version",
        "url": "/portfolio/versions/2026-12-01/blog/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p76",
    "name": "AI Integration for Education",
    "category": "Computer science",
    "desc": "Create and review question/answer cards without external accounts.",
    "status": "Reference demo",
    "links": [
      {
        "label": "Open reference version",
        "url": "/portfolio/versions/2026-12-01/education/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p78",
    "name": "Conway's Game of Life",
    "category": "Games & graphics",
    "desc": "Editable grid, step, run, pause and reset using standard Life rules.",
    "status": "Reference demo",
    "links": [
      {
        "label": "Open reference version",
        "url": "/portfolio/versions/2026-12-01/life/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p79",
    "name": "GDScript Projects",
    "category": "Games & graphics",
    "desc": "Standalone Godot 4 movement script; not a recovered original project.",
    "status": "Project reference",
    "links": [
      {
        "label": "Open reference version",
        "url": "/portfolio/versions/2026-12-01/godot/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "GDScript"
    ],
    "verification": "Not interaction-tested"
  },
  {
    "id": "p80",
    "name": "Street Echoes",
    "category": "Web & creative",
    "desc": "Draft shot lists and scene notes without uploading media.",
    "status": "Reference demo",
    "links": [
      {
        "label": "Open reference version",
        "url": "/portfolio/versions/2026-12-01/street/"
      }
    ],
    "release": "Legacy collection",
    "featured": false,
    "tags": [
      "Browser reference"
    ],
    "verification": "Not interaction-tested"
  }
];
export const projectAliases={"p44":"p2","p81":"p2","p82":"p2","p49":"p3","p68":"p3","p47":"p4","p5":"p9","p51":"p9","p53":"p10","p69":"p12","p43":"p29","p66":"p29","p77":"p29","p36":"p31","p18":"p31","p41":"p40","p73":"p40","p84":"p50","p83":"p56","p65":"p63","p52":"p6"};
export function filterProjects(items,{q='',category='All projects',release='All releases',type='All types',sort='featured',savedOnly=false,saved=[]}={}){const words=q.trim().toLowerCase().split(/\s+/).filter(Boolean);const selected=new Set(saved);return items.filter(p=>(!savedOnly||selected.has(p.id))&&(category==='All projects'||p.category===category)&&([p,...(p.variants||[])].some(v=>(release==='All releases'||v.release===release)&&(type==='All types'||v.status===type)))&&words.every(w=>[p.name,p.desc,p.category,p.status,p.release,...(p.tags||[]),...(p.variants||[]).flatMap(v=>[v.name,v.desc,v.release])].join(' ').toLowerCase().includes(w))).sort((a,b)=>sort==='name'?a.name.localeCompare(b.name):sort==='release'?a.release.localeCompare(b.release)||a.name.localeCompare(b.name):Number(b.featured)-Number(a.featured)||a.name.localeCompare(b.name))}
export function paginate(items,page=1,size=12){const count=Math.max(1,Math.ceil(items.length/size));const current=Math.min(count,Math.max(1,Math.floor(Number(page)||1)));return {items:items.slice((current-1)*size,current*size),current,count,total:items.length}}
export function relatedProjects(items,project,limit=4){return items.filter(p=>p.id!==project.id&&p.category===project.category).sort((a,b)=>Number(b.featured)-Number(a.featured)||a.name.localeCompare(b.name)).slice(0,limit)}
