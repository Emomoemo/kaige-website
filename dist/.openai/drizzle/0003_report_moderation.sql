CREATE TABLE IF NOT EXISTS thought_report_counts (
  thought_id TEXT PRIMARY KEY,
  count INTEGER NOT NULL DEFAULT 0,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (thought_id) REFERENCES thoughts(id)
);

CREATE TABLE IF NOT EXISTS thought_reporters (
  thought_id TEXT NOT NULL,
  reporter_id TEXT NOT NULL,
  created_at TEXT NOT NULL,
  PRIMARY KEY (thought_id, reporter_id),
  FOREIGN KEY (thought_id) REFERENCES thoughts(id),
  FOREIGN KEY (reporter_id) REFERENCES users(id)
);

CREATE INDEX IF NOT EXISTS idx_thought_report_counts_count ON thought_report_counts(count);

INSERT OR IGNORE INTO thought_report_counts (thought_id, count, updated_at)
SELECT thought_id, COUNT(*), MAX(created_at)
FROM thought_reports
GROUP BY thought_id;

INSERT OR IGNORE INTO thought_reporters (thought_id, reporter_id, created_at)
SELECT thought_id, reporter_id, MIN(created_at)
FROM thought_reports
GROUP BY thought_id, reporter_id;
