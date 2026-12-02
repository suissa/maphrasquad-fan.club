# Contribuindo com o Chappie 2FA Passwordless Forger

Obrigado por considerar contribuir. Toda ajuda é bem-vinda — issues, correções,
testes e documentação.

## Encontrou um bug ou tem uma ideia?

Abra uma [issue](https://github.com/suissa/2FA-passwordless/issues) usando o
template adequado. **Falhas de segurança não vão em issue pública** — veja
[SECURITY.md](SECURITY.md).

## Fork e pull request

1. Faça o fork do projeto.
2. Crie uma feature branch a partir da `main` (`git checkout -b feature/minha-mudanca`).
   Nunca commite direto na `main`.
3. Faça commits com mensagens claras, em português.
4. Rode lint e testes localmente (veja abaixo).
5. Abra o Pull Request preenchendo o template.

## Ambiente

| Subprojeto | Gerenciador | Node |
|------------|-------------|------|
| `UIAuthAgent/` | **bun** | ≥ 20 |
| `GatewayAuthAgent/` | npm (`npm install`) | ≥ 20 |
| `examples/` | npm | ≥ 20 |

## Lint e testes

Rode antes de abrir o PR:

```bash
# UIAuthAgent (Vitest + ESLint)
cd UIAuthAgent
bun run lint
bun run test

# GatewayAuthAgent (node:test)
cd GatewayAuthAgent
npm install
node --test
```

> O `GatewayAuthAgent` ainda depende de módulos não publicados
> (`secure-magic-link`, `sessionProof`) — parte da suíte falha com
> `MODULE_NOT_FOUND` até que sejam adicionados. Veja as
> [Limitações conhecidas](README.md#limitações-conhecidas).

Inclua testes para toda nova funcionalidade ou correção.

## Estilo de código

- Passe pelo lint (`bun run lint`, em `UIAuthAgent/`).
- Indentação de 2 espaços, fim de linha LF, UTF-8 (`.editorconfig`).
- Não versione segredos, chaves ou `.env`.

## Código de Conduta

Este projeto adota o [Contributor Code of Conduct](CODE_OF_CONDUCT.md). Ao
participar, você concorda em respeitá-lo.
