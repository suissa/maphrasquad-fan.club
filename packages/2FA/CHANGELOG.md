# Changelog

Todas as mudanças relevantes deste projeto são documentadas aqui.

O formato segue [Keep a Changelog](https://keepachangelog.com/pt-BR/1.1.0/)
e o projeto adota [Versionamento Semântico](https://semver.org/lang/pt-BR/).

## [Não lançado]

### Adicionado
- `LICENSE` (MIT), `README.md` na raiz, `SECURITY.md`, `CHANGELOG.md`.
- `.editorconfig`, `.gitattributes`, templates de issue e pull request.
- CI (GitHub Actions) rodando lint + testes do `UIAuthAgent`.
- `GatewayAuthAgent/package.json` e `.env.example`.

### Alterado
- `UIAuthAgent` passa a usar **bun** como gerenciador de pacotes oficial
  (`package-lock.json` removido).
- Documentação de comandos corrigida em `CONTRIBUTING.md` e `UIAuthAgent/README.md`.

### Segurança
- Removidos os fallbacks hardcoded de `MAGIC_LINK_SECRET` e `WHATSAPP_API_KEY`
  em `magic-link/index.js`; agora são obrigatórios.
- `GatewayAuthAgent/.runtime/` (CA e certificados self-signed) deixou de ser versionado.

## [0.0.1] - 2026-06-15

### Adicionado
- Versão inicial: `GatewayAuthAgent`, `UIAuthAgent`, `examples` e `docs`.
