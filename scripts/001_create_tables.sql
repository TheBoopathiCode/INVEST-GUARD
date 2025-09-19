-- InvestGuard Database Schema
-- This script creates the core tables for the investment scam detection platform

-- Enable UUID extension
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Create enum types
CREATE TYPE scam_status AS ENUM ('pending', 'verified', 'false_positive', 'resolved');
CREATE TYPE platform_type AS ENUM ('website', 'mobile_app', 'telegram', 'whatsapp', 'other');
CREATE TYPE risk_level AS ENUM ('low', 'medium', 'high', 'critical');

-- Scam reports table - stores reported scam platforms
CREATE TABLE IF NOT EXISTS scam_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    platform_name TEXT NOT NULL,
    platform_url TEXT,
    platform_type platform_type NOT NULL DEFAULT 'website',
    description TEXT NOT NULL,
    risk_level risk_level NOT NULL DEFAULT 'medium',
    status scam_status NOT NULL DEFAULT 'pending',
    reported_by UUID, -- Will reference auth.users later
    verified_by UUID, -- Admin who verified the report
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    metadata JSONB DEFAULT '{}' -- Store additional data like screenshots, evidence
);

-- Legitimate platforms table - SEBI registered and verified platforms
CREATE TABLE IF NOT EXISTS legitimate_platforms (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    platform_name TEXT NOT NULL,
    platform_url TEXT NOT NULL,
    sebi_registration_number TEXT,
    nse_registration_number TEXT,
    platform_type platform_type NOT NULL DEFAULT 'website',
    verification_date TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    verified_by UUID, -- Admin who verified
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    metadata JSONB DEFAULT '{}'
);

-- URL scans table - stores real-time scan results
CREATE TABLE IF NOT EXISTS url_scans (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    url TEXT NOT NULL,
    scan_result JSONB NOT NULL, -- Store scan results from various APIs
    risk_score INTEGER CHECK (risk_score >= 0 AND risk_score <= 100),
    is_malicious BOOLEAN DEFAULT FALSE,
    scanned_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    scanner_version TEXT,
    metadata JSONB DEFAULT '{}'
);

-- User reports table - user-submitted reports and ratings
CREATE TABLE IF NOT EXISTS user_reports (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID, -- Will reference auth.users
    platform_name TEXT NOT NULL,
    platform_url TEXT,
    report_type TEXT NOT NULL, -- 'scam', 'legitimate', 'suspicious'
    description TEXT,
    rating INTEGER CHECK (rating >= 1 AND rating <= 5),
    evidence_urls TEXT[], -- Array of evidence URLs
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    metadata JSONB DEFAULT '{}'
);

-- Educational content table
CREATE TABLE IF NOT EXISTS educational_content (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    title TEXT NOT NULL,
    content TEXT NOT NULL,
    content_type TEXT NOT NULL, -- 'article', 'video', 'infographic', 'faq'
    language_code TEXT NOT NULL DEFAULT 'en',
    category TEXT NOT NULL, -- 'red_flags', 'verification', 'reporting', 'general'
    is_published BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    metadata JSONB DEFAULT '{}'
);

-- Alerts table - for user notifications
CREATE TABLE IF NOT EXISTS alerts (
    id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
    user_id UUID, -- Will reference auth.users
    alert_type TEXT NOT NULL, -- 'new_scam', 'trending_threat', 'platform_update'
    title TEXT NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    metadata JSONB DEFAULT '{}'
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_scam_reports_status ON scam_reports(status);
CREATE INDEX IF NOT EXISTS idx_scam_reports_risk_level ON scam_reports(risk_level);
CREATE INDEX IF NOT EXISTS idx_scam_reports_created_at ON scam_reports(created_at);
CREATE INDEX IF NOT EXISTS idx_url_scans_url ON url_scans(url);
CREATE INDEX IF NOT EXISTS idx_url_scans_scanned_at ON url_scans(scanned_at);
CREATE INDEX IF NOT EXISTS idx_user_reports_user_id ON user_reports(user_id);
CREATE INDEX IF NOT EXISTS idx_alerts_user_id ON alerts(user_id);
CREATE INDEX IF NOT EXISTS idx_educational_content_language ON educational_content(language_code);
CREATE INDEX IF NOT EXISTS idx_educational_content_category ON educational_content(category);

-- Create updated_at trigger function
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Add updated_at triggers
CREATE TRIGGER update_scam_reports_updated_at BEFORE UPDATE ON scam_reports FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_legitimate_platforms_updated_at BEFORE UPDATE ON legitimate_platforms FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_user_reports_updated_at BEFORE UPDATE ON user_reports FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
CREATE TRIGGER update_educational_content_updated_at BEFORE UPDATE ON educational_content FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
