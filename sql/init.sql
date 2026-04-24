CREATE TABLE IF NOT EXISTS results (
    id SERIAL PRIMARY KEY,
    submitted_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    experience TEXT,
    comments TEXT,
    trials JSONB NOT NULL
);