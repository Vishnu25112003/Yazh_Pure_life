-- Per-product "Starting from" switch: when true the website shows "Starting from" before the price.
-- Additive only: every existing product gets false and looks exactly as before.
ALTER TABLE products
  ADD COLUMN IF NOT EXISTS price_from boolean NOT NULL DEFAULT false;
