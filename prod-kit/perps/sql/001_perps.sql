BEGIN;
CREATE SCHEMA IF NOT EXISTS wl_perps;
REVOKE ALL ON SCHEMA wl_perps FROM PUBLIC;
CREATE TABLE IF NOT EXISTS wl_perps.checkpoints (
 book text PRIMARY KEY CHECK(book='paper'), revision bigint NOT NULL DEFAULT 0,
 payload jsonb NOT NULL, written_at timestamptz NOT NULL DEFAULT now()
);
CREATE TABLE IF NOT EXISTS wl_perps.journals (
 id uuid PRIMARY KEY, book text NOT NULL CHECK(book='paper'),
 kind text NOT NULL, at_ms bigint NOT NULL, unit text NOT NULL CHECK(unit IN ('USD','LOL')),
 lines jsonb NOT NULL CHECK(jsonb_typeof(lines)='array' AND jsonb_array_length(lines)>=2)
);
CREATE TABLE IF NOT EXISTS wl_perps.ticks (
 book text NOT NULL CHECK(book='paper'), at_ms bigint NOT NULL, mid_micro bigint NOT NULL CHECK(mid_micro>0),
 mark_micro bigint NOT NULL CHECK(mark_micro>0), rate_ppm int NOT NULL, source text NOT NULL, PRIMARY KEY(book,at_ms)
);
CREATE OR REPLACE FUNCTION wl_perps.balance_check() RETURNS trigger LANGUAGE plpgsql SET search_path=pg_catalog AS $$
DECLARE row_value jsonb; total numeric:=0;
BEGIN
 FOR row_value IN SELECT * FROM jsonb_array_elements(NEW.lines) LOOP
 IF jsonb_typeof(row_value) IS DISTINCT FROM 'array' OR jsonb_array_length(row_value)<>2 OR
    coalesce(row_value->>0,'')='' OR coalesce(row_value->>1,'') !~ '^-?[0-9]+$'
 THEN RAISE EXCEPTION 'invalid line'; END IF;
 total:=total+(row_value->>1)::bigint;
 END LOOP;
 IF total<>0 THEN RAISE EXCEPTION 'unbalanced'; END IF;
 RETURN NEW;
END $$;
CREATE OR REPLACE FUNCTION wl_perps.immutable() RETURNS trigger LANGUAGE plpgsql SET search_path=pg_catalog AS $$
BEGIN RAISE EXCEPTION 'append only'; END $$;
DROP TRIGGER IF EXISTS balanced ON wl_perps.journals;
CREATE TRIGGER balanced BEFORE INSERT ON wl_perps.journals FOR EACH ROW EXECUTE FUNCTION wl_perps.balance_check();
DROP TRIGGER IF EXISTS append_only ON wl_perps.journals;
CREATE TRIGGER append_only BEFORE UPDATE OR DELETE OR TRUNCATE ON wl_perps.journals FOR EACH STATEMENT EXECUTE FUNCTION wl_perps.immutable();
CREATE INDEX IF NOT EXISTS journal_time ON wl_perps.journals(book,at_ms);
CREATE OR REPLACE VIEW wl_perps.lines WITH (security_invoker=true) AS
 SELECT j.book,j.id,j.at_ms,j.kind,j.unit,l->>0 AS account,(l->>1)::bigint AS micro
 FROM wl_perps.journals j CROSS JOIN LATERAL jsonb_array_elements(j.lines) l;
CREATE OR REPLACE VIEW wl_perps.positions WITH (security_invoker=true) AS
 SELECT book, u.key AS session_hash,u.value->'position' AS position FROM wl_perps.checkpoints,
 LATERAL jsonb_each(payload->'users') u WHERE u.value->'position'<>'null'::jsonb;
CREATE OR REPLACE VIEW wl_perps.orders WITH (security_invoker=true) AS
 SELECT book,u.key AS session_hash,o->>'clientOrderId' AS client_id,o AS details
 FROM wl_perps.checkpoints,LATERAL jsonb_each(payload->'users') u,LATERAL jsonb_array_elements(u.value->'orders') o;
ALTER TABLE wl_perps.journals ENABLE ROW LEVEL SECURITY;
ALTER TABLE wl_perps.ticks ENABLE ROW LEVEL SECURITY;
ALTER TABLE wl_perps.checkpoints ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON ALL TABLES IN SCHEMA wl_perps FROM PUBLIC;
COMMIT;
