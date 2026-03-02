-- EngraveIt Database Schema
-- Run this in the Supabase SQL Editor to create the orders table

CREATE TABLE orders (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  customer_phone TEXT NOT NULL,
  product_name TEXT NOT NULL,
  engraving_text TEXT NOT NULL,
  status TEXT NOT NULL DEFAULT 'new'
    CHECK (status IN ('new', 'in_production', 'completed')),
  created_at TIMESTAMPTZ DEFAULT now() NOT NULL
);

-- Enable Row Level Security
ALTER TABLE orders ENABLE ROW LEVEL SECURITY;

-- Permissive policies (small business tool)
CREATE POLICY "Allow read access" ON orders FOR SELECT USING (true);
CREATE POLICY "Allow insert access" ON orders FOR INSERT WITH CHECK (true);
CREATE POLICY "Allow update access" ON orders FOR UPDATE USING (true);

-- Enable Realtime for the orders table
ALTER PUBLICATION supabase_realtime ADD TABLE orders;

-- Indexes
CREATE INDEX idx_orders_status ON orders (status);
CREATE INDEX idx_orders_created_at ON orders (created_at DESC);
