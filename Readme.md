<div align="center">

# 🧳 NaBagagem

### Roteiros de viagem prontos, dia a dia, e um lugar para planejar e guardar as suas viagens.

[![Abrir o site](https://img.shields.io/badge/▶_Abrir_o_site-nasbagagens.sistemakumo.com.br-0a6b58?style=for-the-badge)](https://nasbagagens.sistemakumo.com.br)

[![Quality](https://github.com/zaysauro/NaBagagem-Web/actions/workflows/quality.yml/badge.svg)](https://github.com/zaysauro/NaBagagem-Web/actions/workflows/quality.yml)
[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs)](https://nextjs.org)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](tsconfig.json)
[![Neon](https://img.shields.io/badge/Neon-Postgres_·_Auth_·_Storage-00E599?style=flat-square&logo=postgresql&logoColor=white)](db/migrations)

</div>

## O problema

Quem planeja uma viagem junta dezenas de abas, mensagens e planilhas. O NaBagagem entrega um roteiro pronto, que qualquer pessoa lê sem cadastro, e um espaço para adaptá-lo e viajar com ele.

## O que tem

**Sem conta**
- 14 roteiros dia a dia, no Brasil e no exterior, com melhor época, dicas e lista de mala
- Quiz de perfil de viagem, passaporte de países e busca de lugares
- Compartilhamento por link, WhatsApp, imagem de story e QR code
- Fotos reais, com autor e licença em [`/creditos`](https://nasbagagens.sistemakumo.com.br/creditos)

**Com conta**
- Viagens com roteiro, mapa, despesas, checklist, malas, fotos e documentos privados
- Convite de participantes com papéis de dono, editor e leitor
- Feed, perfis públicos, favoritos, denúncias e exclusão da conta

## Situação

O site público está no ar. A área logada tem testes automáticos, mas os fluxos com conta real ainda não foram validados em produção. As páginas de privacidade e termos só aparecem depois que os dados do responsável forem preenchidos.

## Arquitetura

| Parte | Onde |
|---|---|
| Páginas e APIs | Next.js App Router, em `app/` |
| Roteiros, quiz e créditos das fotos | `lib/content/` |
| Login, banco e arquivos | Neon, em `lib/neon/` |
| Esquema e regras por linha (RLS) | `db/migrations/` |
| Imagens de compartilhamento | `app/og/route.tsx` |
| Limpeza diária de arquivos | `app/api/cron/storage-cleanup` |

`supabase/` guarda as migrations antigas, só como histórico. O código não usa mais o Supabase. Os documentos em `docs/` são retratos datados da migração.

## Rodar localmente

Requer Node 24.

```bash
cp .env.example .env.local   # preencha com uma branch de desenvolvimento do Neon
npm ci
npm run dev
```

As páginas públicas abrem sem banco. Login e viagens precisam das variáveis do Neon.

```bash
npm test && npm run lint && npm run typecheck
npm run build && npm run test:e2e
```

## Próximos passos

1. Validar cadastro, login e exclusão com conta real
2. Publicar privacidade e termos
3. Novos roteiros, escolhidos pelo que as pessoas procuram

---

Um projeto do [Sistema Kumo](https://www.sistemakumo.com.br). Refeito a partir do [app iOS](https://github.com/zaysauro/NaBagagem-Swift).
