<div align="center">
<img width="1200" height="475" alt="GHBanner" src="https://github.com/user-attachments/assets/0aa67016-6eaf-458a-adb2-6e31a0763ed6" />
</div>

# Rifa Solidária - Sistema Mobile-First

Sistema de rifas solidárias otimizado para dispositivos móveis, desenvolvido com React, TypeScript e Tailwind CSS.

## Características

- **Mobile-First**: Interface otimizada para smartphones e tablets
- **Responsivo**: Funciona perfeitamente em qualquer dispositivo
- **Performance**: Carregamento rápido e animações suaves
- **PIX Integrado**: Pagamentos através de QR Code e chave PIX
- **Gerenciamento**: Painel administrativo para controle da rifa
- **Local Storage**: Dados persistem no navegador

## Como executar localmente

**Pré-requisitos:** Node.js (versão 16 ou superior)

1. **Instale as dependências:**
   ```bash
   npm install
   ```

2. **Execute o projeto:**
   ```bash
   npm run dev
   ```

3. **Acesse no navegador:**
   Abra http://localhost:3000

## Funcionalidades

- ✅ Seleção múltipla de números
- ✅ Sistema de reserva e pagamento
- ✅ QR Code PIX automático
- ✅ Painel administrativo
- ✅ Sorteio automático
- ✅ Responsividade total
- ✅ Animações otimizadas
- ✅ Suporte a PWA

## Tecnologias utilizadas

- **React 19** - Framework principal
- **TypeScript** - Tipagem estática
- **Tailwind CSS** - Estilização
- **Vite** - Build tool
- **Local Storage** - Persistência de dados

## Estrutura do projeto

```
src/
├── components/          # Componentes React
├── types.ts            # Tipos TypeScript
├── constants.ts        # Configurações
├── App.tsx            # Componente principal
└── index.tsx          # Entrada da aplicação
```

## Configuração

As configurações da rifa podem ser ajustadas no arquivo `constants.ts`:

- Título e descrição da campanha
- Valor por número
- Quantidade de números
- Data do sorteio
- Chave PIX
- Prêmios

## Build para produção

```bash
npm run build
```

Os arquivos otimizados serão gerados na pasta `dist/`.
