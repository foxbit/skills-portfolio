# Guia de Deploy - Angelo Rosa Portfolio

Este documento descreve como fazer deploy do seu portfólio em diferentes plataformas.

## 📋 Pré-requisitos

1. Projeto compilado: `npm run build`
2. Pasta `/dist` gerada com sucesso
3. Conta em uma das plataformas abaixo

## 🚀 Opção 1: Netlify (Recomendado - Mais Fácil)

### Via Drag & Drop (Mais Simples)

1. Acesse [netlify.com](https://netlify.com)
2. Faça login ou crie uma conta
3. Clique em "Add new site" → "Deploy manually"
4. Arraste a pasta `/dist` para a área de upload
5. Pronto! Seu site estará online em segundos

**URL**: `seu-site.netlify.app`

### Via Git (Mais Profissional)

1. Faça push do seu repositório para GitHub
2. Acesse [netlify.com](https://netlify.com)
3. Clique em "New site from Git"
4. Selecione seu repositório
5. Configure:
   - Build command: `npm run build`
   - Publish directory: `dist`
6. Clique em "Deploy site"

**Benefícios**: Deploy automático a cada push, domínio customizado, HTTPS grátis

---

## 🚀 Opção 2: Vercel (Alternativa Excelente)

### Via Git

1. Acesse [vercel.com](https://vercel.com)
2. Faça login com sua conta GitHub
3. Clique em "New Project"
4. Selecione seu repositório
5. Vercel detectará automaticamente que é um projeto Vite
6. Clique em "Deploy"

**URL**: `seu-site.vercel.app`

**Benefícios**: Performance excelente, deploy automático, domínio customizado

---

## 🚀 Opção 3: GitHub Pages (Grátis)

### Passo a Passo

1. Crie um repositório no GitHub chamado `seu-usuario.github.io`

2. Clone o repositório:
```bash
git clone https://github.com/seu-usuario/seu-usuario.github.io.git
cd seu-usuario.github.io
```

3. Copie os arquivos da pasta `/dist`:
```bash
cp -r /caminho/para/skills-portfolio/dist/* .
```

4. Faça commit e push:
```bash
git add .
git commit -m "Deploy portfolio"
git push origin main
```

5. Acesse: `https://seu-usuario.github.io`

**Benefícios**: Grátis, integrado com GitHub, sem configuração

---

## 🚀 Opção 4: Servidor Próprio (VPS/Hosting)

### Usando cPanel/Hosting Compartilhado

1. Compile o projeto: `npm run build`
2. Conecte via FTP/SFTP
3. Faça upload da pasta `/dist` para `public_html`
4. Acesse seu domínio

### Usando Linux/Ubuntu (SSH)

```bash
# Conecte ao servidor
ssh usuario@seu-dominio.com

# Crie uma pasta para o projeto
mkdir -p /var/www/seu-dominio.com

# Copie os arquivos
scp -r dist/* usuario@seu-dominio.com:/var/www/seu-dominio.com/

# Configure o Nginx
sudo nano /etc/nginx/sites-available/seu-dominio.com
```

**Configuração Nginx:**
```nginx
server {
    listen 80;
    server_name seu-dominio.com www.seu-dominio.com;

    root /var/www/seu-dominio.com;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

**Reinicie o Nginx:**
```bash
sudo systemctl restart nginx
```

---

## 🌐 Configurar Domínio Customizado

### Netlify

1. Vá para "Site settings" → "Domain management"
2. Clique em "Add custom domain"
3. Digite seu domínio (ex: `angelo-rosa.com`)
4. Siga as instruções para configurar DNS
5. Espere 24-48h para propagação

### Vercel

1. Vá para "Settings" → "Domains"
2. Clique em "Add"
3. Digite seu domínio
4. Configure os registros DNS conforme instruído

### GitHub Pages

1. Vá para "Settings" → "Pages"
2. Em "Custom domain", digite seu domínio
3. Configure os registros DNS:
   - `A` → `185.199.108.153`
   - `A` → `185.199.109.153`
   - `A` → `185.199.110.153`
   - `A` → `185.199.111.153`

---

## 🔒 HTTPS e Certificado SSL

### Netlify
- HTTPS automático com Let's Encrypt (incluído)

### Vercel
- HTTPS automático com Let's Encrypt (incluído)

### GitHub Pages
- HTTPS automático (incluído)

### Servidor Próprio
```bash
# Instale Certbot
sudo apt-get install certbot python3-certbot-nginx

# Gere certificado
sudo certbot certonly --nginx -d seu-dominio.com

# Configure renovação automática
sudo systemctl enable certbot.timer
```

---

## 📊 Monitoramento e Analytics

### Google Analytics

1. Acesse [analytics.google.com](https://analytics.google.com)
2. Crie uma nova propriedade
3. Copie o ID de rastreamento
4. Adicione ao seu `index.html`:

```html
<!-- Google Analytics -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

### Vercel Analytics (Integrado)

Já vem automático se você usar Vercel!

---

## 🔄 Atualizar o Site

### Netlify/Vercel (Com Git)
```bash
# Faça alterações
# Commit e push
git add .
git commit -m "Atualizar portfolio"
git push origin main

# Deploy automático em segundos!
```

### Netlify (Drag & Drop)
```bash
# Compile
npm run build

# Arraste /dist novamente para Netlify
```

### Servidor Próprio
```bash
# Compile
npm run build

# Copie os arquivos
scp -r dist/* usuario@seu-dominio.com:/var/www/seu-dominio.com/
```

---

## 🐛 Troubleshooting

### Página em branco após deploy

**Solução**: Verifique se o `index.html` está na raiz da pasta publicada

### Rotas não funcionam

**Solução**: Configure o servidor para servir `index.html` em todas as rotas (React Router)

**Netlify**: Crie arquivo `_redirects` na pasta `/dist`:
```
/* /index.html 200
```

**Vercel**: Automático (detecta Vite)

### Estilos não carregam

**Solução**: Verifique se os caminhos relativos estão corretos. Vite cuida disso automaticamente.

### Imagens não aparecem

**Solução**: Use caminhos relativos: `./images/foto.jpg` em vez de `/images/foto.jpg`

---

## 📈 Performance

### Otimizações Já Implementadas
- ✅ Minificação de CSS/JS
- ✅ Tree-shaking (remove código não usado)
- ✅ Lazy loading de componentes
- ✅ Compressão gzip

### Verificar Performance
- [Google PageSpeed Insights](https://pagespeed.web.dev)
- [GTmetrix](https://gtmetrix.com)
- [WebPageTest](https://www.webpagetest.org)

---

## 🎯 Checklist Final

Antes de fazer deploy:

- [ ] Testou localmente: `npm run dev`
- [ ] Compilou com sucesso: `npm run build`
- [ ] Verificou pasta `/dist`
- [ ] Testou todas as páginas
- [ ] Testou formulários e interações
- [ ] Verificou responsividade (mobile)
- [ ] Testou em diferentes navegadores
- [ ] Configurou domínio customizado
- [ ] Ativou HTTPS
- [ ] Configurou analytics (opcional)

---

## 📞 Suporte

Se encontrar problemas:

1. Verifique os logs do servidor
2. Teste localmente: `npm run dev`
3. Recompile: `npm run build`
4. Limpe cache do navegador: `Ctrl+Shift+Delete`
5. Contate o suporte da plataforma

---

**Última atualização**: Setembro 2026

Bom deploy! 🚀
