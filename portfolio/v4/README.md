# HRP Systems Engineering V4

Four independently runnable Python systems reference implementations.

| Module | Implementation | Boundary |
|---|---|---|
| storage.py | Binary append-only log, CRC32, fsync, recovery, compaction | Single writer; not SQL or a concurrent database |
| consensus.py | Majority commit and deterministic failover model | Centralized simulation, not network consensus |
| ml.py | Logistic regression, training normalization, regularization, evaluation | No general neural network or production model |
| memory.py | Page frame allocation, address translation and write protection | Simulation, not a bootable kernel |

Run with Python 3.12+: `python -m unittest -v` in this directory. No third-party Python dependencies. Tests cover corruption, recovery, quorum loss, stale candidates, classification and memory faults.

The source is public for inspection. No production data or secrets are included. Earlier releases remain in their existing directories. GitHub Actions is configured but results should be checked independently.

## Architecture decisions

- Storage deliberately separates append durability from replay and compaction. CRC detects accidental corruption, not adversarial modification. Interrupted tail records are truncated; checksum errors fail closed. Single writer only.
- Consensus uses an explicit authoritative history to demonstrate quorum invariants. Real Raft would require persistent voting, RPCs, log matching, election timers and network partition tests.
- Model fitting computes feature statistics only from training inputs. Evaluate on independent data; synthetic tests do not establish real-world accuracy.
- Memory model separates per-process mappings from physical frame ownership. Real kernels require CPU page tables, privilege transitions, TLB management and hardware integration.
