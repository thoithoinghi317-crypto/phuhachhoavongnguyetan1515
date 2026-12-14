ALTER TABLE public.game_sessions
  ADD COLUMN ip_hash text,
  ADD COLUMN is_flagged boolean NOT NULL DEFAULT false;

CREATE INDEX game_sessions_ip_created_idx
  ON public.game_sessions (ip_hash, created_at DESC);