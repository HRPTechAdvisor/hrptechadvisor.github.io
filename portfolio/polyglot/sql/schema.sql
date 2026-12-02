PRAGMA foreign_keys=ON;
CREATE TABLE experiment(id INTEGER PRIMARY KEY, name TEXT NOT NULL, seed INTEGER NOT NULL);
CREATE TABLE sample(id INTEGER PRIMARY KEY, experiment_id INTEGER NOT NULL REFERENCES experiment(id) ON DELETE CASCADE, scenario TEXT NOT NULL CHECK(scenario IN ('baseline','outage')), latency_ms REAL NOT NULL CHECK(latency_ms>=0));
CREATE INDEX sample_experiment_scenario ON sample(experiment_id,scenario,latency_ms);
CREATE VIEW scenario_summary AS SELECT experiment_id,scenario,COUNT(*) AS requests,AVG(latency_ms) AS mean_ms,MAX(latency_ms) AS max_ms FROM sample GROUP BY experiment_id,scenario;
