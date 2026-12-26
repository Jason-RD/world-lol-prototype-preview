-- Optional. Create the NOLOGIN group once as an admin, then grant it to the dedicated server role.
BEGIN;
DO $$ BEGIN IF NOT EXISTS (SELECT 1 FROM pg_roles WHERE rolname='wl_perps_writer')
THEN CREATE ROLE wl_perps_writer NOLOGIN; END IF; END $$;
GRANT USAGE ON SCHEMA wl_perps TO wl_perps_writer;
GRANT SELECT,INSERT ON wl_perps.ticks,wl_perps.journals TO wl_perps_writer;
GRANT SELECT,INSERT,UPDATE ON wl_perps.checkpoints TO wl_perps_writer;
GRANT SELECT ON wl_perps.lines,wl_perps.positions,wl_perps.orders TO wl_perps_writer;
DO $$ DECLARE t text; BEGIN FOREACH t IN ARRAY ARRAY['checkpoints','ticks','journals'] LOOP
 EXECUTE format('DROP POLICY IF EXISTS writer ON wl_perps.%I',t);
 EXECUTE format('CREATE POLICY writer ON wl_perps.%I TO wl_perps_writer USING (book=''paper'') WITH CHECK (book=''paper'')',t);
END LOOP; END $$;
COMMIT;
