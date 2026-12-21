-- D1 schema for Padrinho Rápido (binding DB). Run: npx wrangler d1 execute padrinho-rapido-db --remote --file db/schema.sql
CREATE TABLE IF NOT EXISTS apadrinhamentos (
  id TEXT PRIMARY KEY,
  animal_id TEXT NOT NULL,
  abrigo_id TEXT NOT NULL,
  animal_nome TEXT NOT NULL,
  valor INTEGER NOT NULL CHECK (valor BETWEEN 1 AND 500),
  nome TEXT NOT NULL DEFAULT '',
  criado_em TEXT NOT NULL,
  movido_de TEXT,
  movido_em TEXT,
  padrinho TEXT -- SHA-256 of the sponsor's private history key (optional), never the email
);
CREATE INDEX IF NOT EXISTS idx_ap_abrigo ON apadrinhamentos(abrigo_id);
CREATE INDEX IF NOT EXISTS idx_ap_animal ON apadrinhamentos(animal_id);
-- Older databases: ALTER TABLE apadrinhamentos ADD COLUMN padrinho TEXT;
CREATE INDEX IF NOT EXISTS idx_ap_padrinho ON apadrinhamentos(padrinho);
CREATE TABLE IF NOT EXISTS adopcoes (animal_id TEXT PRIMARY KEY, abrigo_id TEXT NOT NULL, animal_nome TEXT NOT NULL, criado_em TEXT NOT NULL);
CREATE TABLE IF NOT EXISTS tentativas (ip_hash TEXT NOT NULL, valor INTEGER NOT NULL, criado_em TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS tentativas_data ON tentativas (criado_em);
CREATE INDEX IF NOT EXISTS tentativas_ip ON tentativas (ip_hash, criado_em);
-- Daily limit for history emails (stores only a hash of the address)
CREATE TABLE IF NOT EXISTS envios_email (email_hash TEXT NOT NULL, criado_em TEXT NOT NULL);
CREATE INDEX IF NOT EXISTS envios_email_data ON envios_email (email_hash, criado_em);
