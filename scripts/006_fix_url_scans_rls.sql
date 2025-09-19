-- Fix RLS policies for url_scans table to allow insertions
-- The table currently only has SELECT policy but needs INSERT policy for scan functionality

-- Add INSERT policy for url_scans - allow anyone to insert scan results
CREATE POLICY "url_scans_insert_all" ON url_scans 
    FOR INSERT USING (true);

-- Add UPDATE policy for url_scans - allow anyone to update scan results
CREATE POLICY "url_scans_update_all" ON url_scans 
    FOR UPDATE USING (true);
