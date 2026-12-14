CREATE TABLE public.game_sessions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_token text NOT NULL,
  guest_name text NOT NULL,
  role_id smallint NOT NULL,
  case_seed text NOT NULL,
  hidden_faction text NOT NULL,
  step_index smallint NOT NULL DEFAULT 0,
  step_started_at timestamptz NOT NULL DEFAULT now(),
  raw_score integer NOT NULL DEFAULT 0,
  q1_correct boolean NOT NULL DEFAULT false,
  q4_chose_b boolean NOT NULL DEFAULT false,
  q5_correct boolean NOT NULL DEFAULT false,
  traps_opened smallint[] NOT NULL DEFAULT '{}',
  sub_orders jsonb NOT NULL DEFAULT '{}'::jsonb,
  status text NOT NULL DEFAULT 'ACTIVE',
  is_win boolean NOT NULL DEFAULT false,
  decode_score integer,
  rank_tier text,
  death_reason text,
  duration_sec integer,
  created_at timestamptz NOT NULL DEFAULT now(),
  finished_at timestamptz
);

CREATE INDEX game_sessions_leaderboard_idx
  ON public.game_sessions (is_win DESC, decode_score DESC, duration_sec ASC)
  WHERE status <> 'ACTIVE';
CREATE INDEX game_sessions_guest_idx
  ON public.game_sessions (guest_token, finished_at DESC);

GRANT ALL ON public.game_sessions TO service_role;
ALTER TABLE public.game_sessions ENABLE ROW LEVEL SECURITY;