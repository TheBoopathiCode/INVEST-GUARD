-- Seed data for InvestGuard
-- This script populates the database with initial data

-- Insert some known legitimate platforms (SEBI registered)
INSERT INTO legitimate_platforms (platform_name, platform_url, sebi_registration_number, platform_type, metadata) VALUES
('Zerodha', 'https://zerodha.com', 'INZ000031633', 'website', '{"description": "Leading discount broker in India", "founded": "2010"}'),
('Upstox', 'https://upstox.com', 'INZ000156038', 'website', '{"description": "Technology-first brokerage platform", "founded": "2009"}'),
('Angel One', 'https://angelone.in', 'INZ000156038', 'website', '{"description": "Full-service stockbroker", "founded": "1987"}'),
('ICICI Direct', 'https://icicidirect.com', 'INZ000183631', 'website', '{"description": "ICICI Bank subsidiary for trading", "founded": "2000"}'),
('HDFC Securities', 'https://hdfcsec.com', 'INZ000186937', 'website', '{"description": "HDFC Bank subsidiary for securities", "founded": "2000"}');

-- Insert sample educational content in multiple languages
INSERT INTO educational_content (title, content, content_type, language_code, category, is_published) VALUES
-- English content
('Red Flags of Investment Scams', 'Watch out for these warning signs: 1) Guaranteed high returns with no risk, 2) Pressure to invest immediately, 3) Unregistered platforms, 4) Requests for personal banking details, 5) Promises of insider information.', 'article', 'en', 'red_flags', true),
('How to Verify a Trading Platform', 'Before investing: 1) Check SEBI registration, 2) Verify with NSE/BSE member list, 3) Look for proper licenses, 4) Read user reviews, 5) Test with small amounts first.', 'article', 'en', 'verification', true),
('What to Do If You''ve Been Scammed', 'Immediate steps: 1) Stop all transactions, 2) Document everything, 3) Report to cybercrime.gov.in, 4) Contact your bank, 5) File FIR with local police.', 'article', 'en', 'reporting', true),

-- Hindi content
('निवेश घोटालों के चेतावनी संकेत', 'इन चेतावनी संकेतों से सावधान रहें: 1) बिना जोखिम के गारंटीशुदा उच्च रिटर्न, 2) तुरंत निवेश करने का दबाव, 3) अपंजीकृत प्लेटफॉर्म, 4) व्यक्तिगत बैंकिंग विवरण की मांग, 5) अंदरूनी जानकारी के वादे।', 'article', 'hi', 'red_flags', true),
('ट्रेडिंग प्लेटफॉर्म को कैसे सत्यापित करें', 'निवेश से पहले: 1) सेबी पंजीकरण जांचें, 2) NSE/BSE सदस्य सूची से सत्यापित करें, 3) उचित लाइसेंस देखें, 4) उपयोगकर्ता समीक्षाएं पढ़ें, 5) पहले छोटी राशि से परीक्षण करें।', 'article', 'hi', 'verification', true),

-- Tamil content
('முதலீட்டு மோசடிகளின் எச்சரிக்கை அறிகுறிகள்', 'இந்த எச்சரிக்கை அறிகுறிகளை கவனிக்கவும்: 1) ஆபத்து இல்லாமல் உத்தரவாதமான அதிக வருமானம், 2) உடனடியாக முதலீடு செய்ய அழுத்தம், 3) பதிவு செய்யப்படாத தளங்கள், 4) தனிப்பட்ட வங்கி விவரங்களுக்கான கோரிக்கைகள், 5) உள்ளக தகவல் வாக்குறுதிகள்.', 'article', 'ta', 'red_flags', true);

-- Insert sample scam reports (for demonstration)
INSERT INTO scam_reports (platform_name, platform_url, platform_type, description, risk_level, status, metadata) VALUES
('FakeTradePro', 'https://faketradepro.com', 'website', 'Fake trading platform promising 50% monthly returns. Users report inability to withdraw funds after initial deposits.', 'critical', 'verified', '{"reported_loss": "₹15,00,000", "victims_count": 25, "evidence": ["screenshot1.jpg", "screenshot2.jpg"]}'),
('CryptoScamApp', 'https://cryptoscamapp.in', 'mobile_app', 'Fraudulent crypto trading app. Shows fake profits but blocks withdrawals. Uses deepfake videos of celebrities for promotion.', 'critical', 'verified', '{"reported_loss": "₹8,50,000", "victims_count": 12, "app_store": "removed"}'),
('QuickProfitInvest', 'https://quickprofitinvest.co.in', 'website', 'Ponzi scheme disguised as stock trading platform. Promises guaranteed 30% returns in 30 days.', 'high', 'verified', '{"reported_loss": "₹22,00,000", "victims_count": 45}');

-- Insert sample user reports
INSERT INTO user_reports (platform_name, platform_url, report_type, description, rating, evidence_urls) VALUES
('SuspiciousTrader', 'https://suspicioustrader.com', 'suspicious', 'Platform asks for bank login credentials during registration. Red flag!', 1, ARRAY['https://example.com/evidence1.jpg']),
('Zerodha', 'https://zerodha.com', 'legitimate', 'Excellent platform, SEBI registered, transparent pricing.', 5, ARRAY[]::TEXT[]),
('FakeStockExchange', 'https://fakestockexchange.in', 'scam', 'Lost ₹50,000. Platform disappeared after 2 weeks.', 1, ARRAY['https://example.com/evidence2.jpg', 'https://example.com/evidence3.jpg']);
