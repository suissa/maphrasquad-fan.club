# Política de Segurança

## Versões suportadas

O projeto está em `v0.0.x` (early). Só a linha `main` recebe correções.

## Como reportar uma vulnerabilidade

**Não abra issue pública para falhas de segurança.**

Use o [private vulnerability reporting do GitHub](https://github.com/suissa/2FA-passwordless/security/advisories/new)
ou entre em contato com os mantenedores de forma privada. Inclua:

- descrição e impacto;
- passos para reproduzir (PoC, se houver);
- versão / commit afetado.

Resposta esperada em até 7 dias corridos.

## Notas para quem for rodar o projeto

- **Sem segredos padrão.** `MAGIC_LINK_SECRET` e `WHATSAPP_API_KEY` são
  **obrigatórios** — o `GatewayAuthAgent` lança erro se não estiverem definidos.
  Veja [`GatewayAuthAgent/.env.example`](GatewayAuthAgent/.env.example).
- **Certificados de desenvolvimento.** O gateway gera uma CA e certificado
  self-signed em `GatewayAuthAgent/.runtime/mtls-dpop/` na primeira execução.
  Esse diretório é ignorado pelo Git. Nunca reutilize esses certificados fora de
  `localhost`.
- **Histórico.** O commit `aa8031f` (v0.0.1) versionou por engano uma CA/servidor
  self-signed de `localhost` em `.runtime/mtls-dpop/`. São certificados
  descartáveis, válidos só para `localhost` e regenerados automaticamente; ainda
  assim, não os utilize.
- `docs/DEFAULTS.md` documenta portas e chaves de storage — não são segredos.
