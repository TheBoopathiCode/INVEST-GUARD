-- Fix RLS policies for url_scans to allow service role operations
-- This allows the scan API to store results without user authentication

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "url_scans_select_policy" ON url_scans;
DROP POLICY IF EXISTS "url_scans_insert_policy" ON url_scans;

-- Create new policies that allow service role operations
CREATE POLICY "url_scans_select_policy" ON url_scans
    FOR SELECT USING (true);

CREATE POLICY "url_scans_insert_policy" ON url_scans
    FOR INSERT WITH CHECK (true);

CREATE POLICY "url_scans_update_policy" ON url_scans
    FOR UPDATE USING (true);

-- Grant necessary permissions to service role
GRANT ALL ON url_scans TO service_role;
GRANT USAGE ON SEQUENCE url_scans_id_seq TO service_role;
