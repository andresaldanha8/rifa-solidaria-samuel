# GUIA DE IMPLEMENTAÇÃO SEGURA PARA PRODUÇÃO

## 🚨 ANTES DE COLOCAR EM PRODUÇÃO - OBRIGATÓRIO

### 1. **Configuração de Variáveis de Ambiente**
Crie um arquivo `.env` com:
```bash
ADMIN_PASSWORD=sua_senha_super_segura_aqui_12345
VITE_APP_ENVIRONMENT=production
```

### 2. **Configuração do Servidor Web**
Adicione estes headers no seu servidor (Nginx/Apache):

#### Nginx:
```nginx
# Adicionar ao bloco server
add_header X-Frame-Options "SAMEORIGIN" always;
add_header X-Content-Type-Options "nosniff" always;
add_header X-XSS-Protection "1; mode=block" always;
add_header Referrer-Policy "strict-origin-when-cross-origin" always;
add_header Strict-Transport-Security "max-age=63072000; includeSubDomains; preload" always;

# SSL/TLS obrigatório
if ($scheme != "https") {
    return 301 https://$host$request_uri;
}
```

#### Apache (.htaccess):
```apache
Header always set X-Frame-Options "SAMEORIGIN"
Header always set X-Content-Type-Options "nosniff"
Header always set X-XSS-Protection "1; mode=block"
Header always set Referrer-Policy "strict-origin-when-cross-origin"
Header always set Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"

# Redirecionar para HTTPS
RewriteEngine On
RewriteCond %{HTTPS} off
RewriteRule ^(.*)$ https://%{HTTP_HOST}%{REQUEST_URI} [L,R=301]
```

### 3. **Certificado SSL**
- ✅ Use Let's Encrypt ou certificado válido
- ✅ Configure HTTPS only
- ✅ Teste no [SSL Labs](https://www.ssllabs.com/ssltest/)

### 4. **Monitoramento**
```javascript
// Adicionar ao index.html antes do </body>
<script>
  // Log de tentativas suspeitas
  window.addEventListener('error', function(e) {
    if (e.message && e.message.includes('script')) {
      console.warn('Possível tentativa de XSS bloqueada:', e.message);
    }
  });
  
  // Detectar DevTools aberto (opcional)
  let devtools = {open: false, orientation: null};
  const threshold = 160;
  setInterval(function() {
    if (window.outerHeight - window.innerHeight > threshold || 
        window.outerWidth - window.innerWidth > threshold) {
      if (!devtools.open) {
        devtools.open = true;
        console.warn('DevTools detectado - sistema em modo de auditoria');
      }
    } else {
      devtools.open = false;
    }
  }, 500);
</script>
```

### 5. **Backup e Recovery**
```bash
# Script de backup (executar via cron)
#!/bin/bash
DATE=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups/rifa"
mkdir -p $BACKUP_DIR

# Backup do localStorage via API
curl -s "https://seudominio.com/api/export-data" > "$BACKUP_DIR/data_$DATE.json"

# Manter apenas últimos 30 dias
find $BACKUP_DIR -name "data_*.json" -mtime +30 -delete
```

### 6. **Configuração de Rate Limiting**
Se usando Nginx:
```nginx
# Adicionar ao http block
limit_req_zone $binary_remote_addr zone=login:10m rate=5r/m;
limit_req_zone $binary_remote_addr zone=api:10m rate=30r/m;

# Adicionar ao location
location /api/ {
    limit_req zone=api burst=10 nodelay;
}

location ~* (admin|login) {
    limit_req zone=login burst=3 nodelay;
}
```

## 🔧 MELHORIAS ADICIONAIS RECOMENDADAS

### 1. **Implementar Back-end API**
```javascript
// Exemplo de endpoints necessários
POST /api/auth/login
POST /api/numbers/reserve
POST /api/numbers/confirm-payment
GET /api/numbers/status
POST /api/draw/execute
GET /api/results
```

### 2. **Base de Dados Segura**
```sql
-- Estrutura sugerida com criptografia
CREATE TABLE participants (
    id UUID PRIMARY KEY,
    name_encrypted TEXT NOT NULL,
    phone_encrypted TEXT NOT NULL,
    numbers INTEGER[] NOT NULL,
    payment_status VARCHAR(20) DEFAULT 'pending',
    created_at TIMESTAMP DEFAULT NOW()
);

CREATE TABLE raffle_state (
    id SERIAL PRIMARY KEY,
    total_numbers INTEGER NOT NULL,
    available_numbers INTEGER NOT NULL,
    draw_date TIMESTAMP,
    is_completed BOOLEAN DEFAULT FALSE,
    winners_data JSONB
);
```

### 3. **Integração PIX Real**
```javascript
// Usar API oficial do Banco Central ou gateway de pagamento
const pixPayment = await pixAPI.createPayment({
    value: totalAmount,
    description: `Rifa Solidária - ${selectedNumbers.join(', ')}`,
    expiration: 3600 // 1 hora
});
```

### 4. **Logs de Auditoria**
```javascript
// Implementar sistema de logs
const auditLog = {
    timestamp: new Date().toISOString(),
    action: 'NUMBER_SELECTED',
    user_ip: req.ip,
    user_agent: req.headers['user-agent'],
    data: { numbers: selectedNumbers }
};

// Salvar em base de dados ou serviço de log
await logService.save(auditLog);
```

### 5. **Testes de Segurança Automatizados**
```bash
# Instalar ferramentas de teste
npm install --save-dev lighthouse eslint-plugin-security

# Executar testes
npm run test:security
npm run test:lighthouse
npm run test:accessibility
```

## 📋 CHECKLIST PRÉ-PRODUÇÃO

### Segurança:
- [ ] Senha de admin alterada e segura
- [ ] HTTPS configurado e funcional
- [ ] Headers de segurança implementados
- [ ] Rate limiting configurado
- [ ] Logs de auditoria funcionando
- [ ] Backup automatizado configurado
- [ ] Teste de penetração executado

### Funcionalidade:
- [ ] Todos os formulários validam corretamente
- [ ] PIX integration testada
- [ ] Responsividade verificada em dispositivos reais
- [ ] Performance otimizada (Lighthouse score > 90)
- [ ] Compatibilidade cross-browser testada

### Legal/Compliance:
- [ ] Termos de uso criados
- [ ] Política de privacidade implementada
- [ ] LGPD compliance verificado
- [ ] Documentação de responsabilidades
- [ ] Seguro de responsabilidade civil

## 🆘 CONTATOS DE EMERGÊNCIA

Em caso de incident de segurança:
1. **Imediatamente:** Desligar o servidor
2. **Notificar:** Responsável técnico e jurídico
3. **Documentar:** Todas as ações tomadas
4. **Investigar:** Com especialista em segurança

---
**⚠️ LEMBRETE:** Este sistema gerencia dinheiro real e dados pessoais. Segurança não é opcional!