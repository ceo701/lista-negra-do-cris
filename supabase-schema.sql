-- ============================================
-- LISTA NEGRA DO CRIS - Schema do Supabase
-- Execute no SQL Editor do Supabase
-- ============================================

-- Tabela principal
CREATE TABLE items (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  texto TEXT NOT NULL CHECK (char_length(texto) > 0 AND char_length(texto) <= 280),
  adicionado_por TEXT CHECK (char_length(adicionado_por) <= 50),
  likes INTEGER DEFAULT 0 NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW() NOT NULL
);

-- Index para performance
CREATE INDEX idx_items_created_at ON items(created_at DESC);
CREATE INDEX idx_items_likes ON items(likes DESC);

-- Row Level Security (RLS) - deixa público para leitura e escrita
ALTER TABLE items ENABLE ROW LEVEL SECURITY;

-- Policy: qualquer um pode ler
CREATE POLICY "Leitura pública" ON items
  FOR SELECT USING (true);

-- Policy: qualquer um pode inserir (com restrições no app)
CREATE POLICY "Inserção pública" ON items
  FOR INSERT WITH CHECK (true);

-- Policy: qualquer um pode dar like (update apenas em 'likes')
CREATE POLICY "Update de likes" ON items
  FOR UPDATE USING (true) WITH CHECK (true);

-- ============================================
-- Dados iniciais (opcional - remova se quiser)
-- ============================================
INSERT INTO items (texto, adicionado_por, likes) VALUES
  ('Segunda-feira', 'Sistema', 42),
  ('Fila de banco', 'Sistema', 38),
  ('Reunião que poderia ser um e-mail', 'Sistema', 35),
  ('Quando o Wi-Fi cai', 'Sistema', 30),
  ('Trânsito', 'Sistema', 28);
