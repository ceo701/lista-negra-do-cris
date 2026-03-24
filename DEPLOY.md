# 🚀 Deploy — Lista Negra do Cris

## 1. Antes de tudo — adicione os arquivos de mídia

Coloque estes arquivos na pasta `public/`:
- `public/cris.jpg` — foto do Cris (qualquer formato: .jpg, .png, .webp)
- `public/music.mp3` — a música de fundo

---

## 2. Supabase (banco de dados gratuito)

1. Acesse https://app.supabase.com e crie uma conta (gratuito)
2. Clique em **New Project**
3. Dê um nome ao projeto (ex: `lista-negra-do-cris`)
4. Anote a **senha do banco** (não vai precisar agora, mas guarde)
5. Após criar, vá em **SQL Editor** no menu lateral
6. Cole o conteúdo do arquivo `supabase-schema.sql` e execute
7. Vá em **Settings → API** e copie:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public key** → `NEXT_PUBLIC_SUPABASE_ANON_KEY`

---

## 3. Vercel (hospedagem gratuita)

### Opção A — Via GitHub (recomendado)

1. Suba o projeto para um repositório no GitHub
2. Acesse https://vercel.com e crie uma conta
3. Clique em **Add New → Project**
4. Importe o repositório do GitHub
5. Na tela de configuração, adicione as **Environment Variables**:
   ```
   NEXT_PUBLIC_SUPABASE_URL = https://xxxxx.supabase.co
   NEXT_PUBLIC_SUPABASE_ANON_KEY = eyJhbGci...
   ```
6. Clique em **Deploy** ✅

### Opção B — Via CLI

```bash
# Instale o Vercel CLI
npm i -g vercel

# Na pasta do projeto
vercel

# Siga as instruções e adicione as env vars quando solicitado
```

---

## 4. Rodando localmente (para testar)

```bash
# Instale as dependências
npm install

# Crie o arquivo de variáveis
cp .env.local.example .env.local
# Edite .env.local com suas credenciais do Supabase

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse: http://localhost:3000

---

## 5. Adicionando foto do Cris

- Coloque o arquivo como `public/cris.jpg`
- Recomendado: foto quadrada, pelo menos 400x400px
- Pode usar `.png` ou `.webp` também — só altere a linha em `MainContent.tsx`:
  ```tsx
  src="/cris.png"  // ou .webp
  ```

---

## 6. Compartilhando o link

Após o deploy, a Vercel vai gerar uma URL como:
```
https://lista-negra-do-cris.vercel.app
```

Compartilhe essa URL e qualquer pessoa pode acessar e adicionar itens!
