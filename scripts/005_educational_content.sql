-- Educational content tables and data
CREATE TABLE IF NOT EXISTS educational_guides (
    id SERIAL PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    description TEXT,
    category VARCHAR(100),
    content TEXT NOT NULL,
    difficulty VARCHAR(50) DEFAULT 'Beginner',
    read_time VARCHAR(20),
    author VARCHAR(100) DEFAULT 'InvestGuard Team',
    language VARCHAR(10) DEFAULT 'en',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    published BOOLEAN DEFAULT true
);

-- Insert educational guides
INSERT INTO educational_guides (title, description, category, content, difficulty, read_time) VALUES
('How to Spot Fake Trading Apps', 'Learn the warning signs of fraudulent investment platforms', 'Trading', 'Complete guide content here...', 'Beginner', '5 min'),
('SEBI Registration Verification', 'Step-by-step guide to verify if a broker is SEBI registered', 'Verification', 'Verification guide content here...', 'Beginner', '3 min'),
('Cryptocurrency Scam Prevention', 'Protect yourself from crypto investment frauds', 'Cryptocurrency', 'Crypto safety guide content here...', 'Intermediate', '7 min'),
('Understanding Ponzi Schemes', 'How to identify and avoid Ponzi scheme investments', 'Fraud Detection', 'Ponzi scheme identification guide...', 'Beginner', '4 min'),
('Safe Online Investment Practices', 'Best practices for secure online investing', 'General Safety', 'Online investment safety guide...', 'Beginner', '6 min');

-- Red flags table
CREATE TABLE IF NOT EXISTS scam_red_flags (
    id SERIAL PRIMARY KEY,
    flag_text TEXT NOT NULL,
    category VARCHAR(100),
    severity VARCHAR(20) DEFAULT 'High',
    language VARCHAR(10) DEFAULT 'en',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert red flags
INSERT INTO scam_red_flags (flag_text, category, severity) VALUES
('Guaranteed high returns with no risk', 'Returns', 'Critical'),
('Pressure to invest immediately', 'Tactics', 'High'),
('Unregistered investment advisors', 'Credentials', 'Critical'),
('Apps not available on official app stores', 'Platform', 'High'),
('Requests for personal banking details upfront', 'Security', 'Critical'),
('No physical address or contact information', 'Transparency', 'High'),
('Testimonials that seem fake or generic', 'Marketing', 'Medium'),
('Promises of exclusive investment opportunities', 'Marketing', 'High');

-- Safety tips table
CREATE TABLE IF NOT EXISTS safety_tips (
    id SERIAL PRIMARY KEY,
    tip_text TEXT NOT NULL,
    category VARCHAR(100),
    importance VARCHAR(20) DEFAULT 'High',
    language VARCHAR(10) DEFAULT 'en',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Insert safety tips
INSERT INTO safety_tips (tip_text, category, importance) VALUES
('Always verify SEBI registration before investing', 'Verification', 'Critical'),
('Never share your banking passwords or OTPs', 'Security', 'Critical'),
('Research the company background thoroughly', 'Due Diligence', 'High'),
('Start with small amounts when trying new platforms', 'Risk Management', 'High'),
('Be wary of unsolicited investment advice', 'Communication', 'High'),
('Check for proper SSL certificates on websites', 'Technical', 'Medium'),
('Read terms and conditions carefully', 'Legal', 'High'),
('Keep records of all transactions', 'Documentation', 'High');

-- Enable RLS
ALTER TABLE educational_guides ENABLE ROW LEVEL SECURITY;
ALTER TABLE scam_red_flags ENABLE ROW LEVEL SECURITY;
ALTER TABLE safety_tips ENABLE ROW LEVEL SECURITY;

-- Public read access for educational content
CREATE POLICY "Public can read educational guides" ON educational_guides
    FOR SELECT USING (published = true);

CREATE POLICY "Public can read red flags" ON scam_red_flags
    FOR SELECT USING (true);

CREATE POLICY "Public can read safety tips" ON safety_tips
    FOR SELECT USING (true);

-- Admin write access
CREATE POLICY "Admins can manage educational guides" ON educational_guides
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM user_profiles 
            WHERE user_profiles.user_id = auth.uid() 
            AND user_profiles.role = 'admin'
        )
    );

CREATE POLICY "Admins can manage red flags" ON scam_red_flags
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM user_profiles 
            WHERE user_profiles.user_id = auth.uid() 
            AND user_profiles.role = 'admin'
        )
    );

CREATE POLICY "Admins can manage safety tips" ON safety_tips
    FOR ALL USING (
        EXISTS (
            SELECT 1 FROM user_profiles 
            WHERE user_profiles.user_id = auth.uid() 
            AND user_profiles.role = 'admin'
        )
    );
