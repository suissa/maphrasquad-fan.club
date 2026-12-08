import type { ReactElement } from 'react';
import '../styles/growthz.css';

/**
 * Manual do MaphraGrowthz: a pagina que ficou em HTML ate aqui.
 *
 * Era um arquivo estatico com Tailwind via CDN. Agora e componente com CSS
 * proprio (o desenho e o mesmo: emblema, wordmark, ranks, secoes e cards),
 * e por isso tambem entra no prerender como qualquer outra rota.
 * O texto e longo e so existe em portugues, como no original.
 */

const RANKS = [
  { simbolo: '♧', classe: 'gz-gold', nome: 'Best Reactions', pt: 'Melhores reações' },
  { simbolo: '▥', classe: 'gz-violet', nome: 'Best Technical Analyses', pt: 'Melhores análises técnicas' },
  { simbolo: '⟳', classe: 'gz-gold', nome: 'Best Remixes', pt: 'Melhores remixes' },
  { simbolo: '♧', classe: 'gz-violet', nome: 'Best Mashups', pt: 'Melhores mashups' },
] as const;

const CARDS = [
  {
    simbolo: '♧',
    classe: 'gz-gold',
    estado: 'Existente',
    titulo: 'Best Reactions',
    texto:
      'Ranking de melhores reações a performances e covers da MAPHRA. Permanece independente e mantém sua agregação por música conforme a implementação própria.',
  },
  {
    simbolo: '▥',
    classe: 'gz-violet',
    estado: 'Especificado',
    titulo: 'Best Technical Analyses',
    texto:
      'Destaca análises fundamentadas de performances, covers e produções. Considera qualidade da observação, clareza, fundamentação técnica e pertinência: não elogios genéricos ou popularidade.',
  },
  {
    simbolo: '⟳',
    classe: 'gz-gold',
    estado: 'Especificado',
    titulo: 'Best Remixes',
    texto:
      'Destaca versões remixadas de músicas relacionadas à MAPHRA. Cada entrada preserva autoria, origem, URL canônica e metadados disponíveis, sem hospedar mídia de terceiros sem autorização.',
  },
  {
    simbolo: '♧',
    classe: 'gz-violet',
    estado: 'Especificado',
    titulo: 'Best Mashups',
    texto:
      'Destaca criações que combinam duas ou mais músicas, gravações ou partes musicais. Quando possível, indica as obras relacionadas e mantém créditos e links das fontes.',
  },
] as const;

const REGRAS = [
  'Avaliação comunitária de 1 a 5 estrelas; uma avaliação ativa por usuário e conteúdo, com possibilidade de atualização.',
  'Impedir autoavaliação e validar a identidade no servidor.',
  'Preservar histórico de alterações e aplicar idempotência.',
  'Exibir média e quantidade de avaliações lado a lado.',
  'Ordenar por média decrescente, quantidade de avaliações decrescente e desempate determinístico, como data de publicação e identificador.',
  'Oferecer Top 10 e paginação quando necessário.',
  'Filtrar por música somente quando a associação estiver comprovada.',
  'Conteúdo pendente, rejeitado, oculto ou removido não aparece em rankings públicos.',
  'Aplicar rate limit, controles antifraude e moderação.',
  'Integrar conteúdos e hashtags à busca universal, respeitando visibilidade e permissões.',
] as const;

const HISTORICO = [
  { titulo: 'Quem', texto: 'Conta que realizou a ação e conta beneficiada.' },
  { titulo: 'O quê', texto: 'Tipo de contribuição e conteúdo de origem.' },
  { titulo: 'Quando', texto: 'Data da ação e data da confirmação.' },
  { titulo: 'Quanto', texto: 'Pontos concedidos e fotografia do valor da regra.' },
  { titulo: 'Por quê', texto: 'Critério que tornou a ação elegível.' },
  { titulo: 'Como', texto: 'Método de validação, responsável e evidência.' },
] as const;

export function GrowthzPage(): ReactElement {
  return (
    <div className="gz">
      <div className="gz-wrap">
        <section className="gz-hero">
          <div className="gz-hero__grid">
            <div className="gz-orb-wrap">
              <div className="gz-orb" role="img" aria-label="Emblema MaphraGrowthz">
                <span className="gz-headphones" />
                <span className="gz-crown">♛</span>
                <span className="gz-big-m">M</span>
                <span className="gz-eq">
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                  <i />
                </span>
              </div>
            </div>
            <div>
              <h1 className="gz-wordmark">
                <span className="gz-wordmark__top">MAPHRA</span>
                <span className="gz-wordmark__bottom">GROWTHZ</span>
              </h1>
              <div className="gz-rule" />
              <p className="gz-tagline">
                Analyze <span className="gz-gold">•</span> Create <span className="gz-gold">•</span> Evolve
              </p>
              <p className="gz-lead">
                O sistema de reconhecimento de contribuições verificáveis da comunidade MAPHRA. Uma jornada de
                descoberta musical, criação comunitária, memória coletiva e mobilização orgânica para os futuros
                lançamentos autorais.
              </p>
            </div>
          </div>

          <div className="gz-rule gz-rule--space" />

          <div className="gz-ranks">
            {RANKS.map((rank) => (
              <div className="gz-rank" key={rank.nome}>
                <div className={`gz-symbol ${rank.classe}`}>{rank.simbolo}</div>
                <b>{rank.nome}</b>
                <p>{rank.pt}</p>
              </div>
            ))}
          </div>

          <p className="gz-claim">
            Your Talent. <strong>Our Growth.</strong>
          </p>
        </section>

        <section id="como-funciona" className="gz-two">
          <article className="gz-section">
            <p className="gz-kicker">01 / Propósito</p>
            <h2>Reconhecimento com evidências</h2>
            <p>
              MaphraGrowthz transforma ações úteis em um histórico explicável. Cada crédito deve indicar quem
              contribuiu, o que fez, quando aconteceu, qual regra foi aplicada, quantos pontos recebeu e qual
              evidência sustenta o lançamento.
            </p>
            <p>
              Não é uma medida de popularidade, audiência ou qualidade artística. O objetivo é fortalecer descoberta
              musical, criação comunitária, memória coletiva e mobilização orgânica.
            </p>
          </article>
          <article className="gz-section">
            <p className="gz-kicker">02 / Duas dimensões</p>
            <h2>Pontos não são rankings</h2>
            <div className="gz-stack">
              <div>
                <span className="gz-pill">MaphraGrowthz · Pontos</span>
                <p>
                  Reconhece contribuições elegíveis e comprovadas, segundo regras versionadas, validação,
                  idempotência e auditoria.
                </p>
              </div>
              <div>
                <span className="gz-pill">Rankings comunitários</span>
                <p>
                  Organizam conteúdos por avaliação da comunidade. Uma posição, nota, visualização ou quantidade de
                  plays não concede pontos automaticamente.
                </p>
              </div>
            </div>
          </article>
        </section>

        <section id="rankings" className="gz-rankings">
          <div className="gz-rankings__head">
            <div>
              <p className="gz-kicker">03 / Rankings independentes</p>
              <h2>A comunidade reconhece a criação</h2>
            </div>
            <span className="gz-pill">Avaliação de 1 a 5 estrelas</span>
          </div>
          <div className="gz-cards">
            {CARDS.map((card) => (
              <article className="gz-card" key={card.titulo}>
                <div className="gz-card__top">
                  <span className={`gz-symbol ${card.classe}`}>{card.simbolo}</span>
                  <span className="gz-pill">{card.estado}</span>
                </div>
                <h3>{card.titulo}</h3>
                <p>{card.texto}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="gz-section gz-rules">
          <p className="gz-kicker">04 / Regras de avaliação</p>
          <h2>Critérios comuns aos quatro rankings</h2>
          <div className="gz-rules__grid">
            {REGRAS.map((regra) => (
              <p key={regra}>✦ {regra}</p>
            ))}
          </div>
          <p className="gz-note">
            Amostras pequenas devem exibir o número de avaliações: uma nota baseada em um único voto não representa
            consenso. A fórmula de ordenação deve ser documentada e testada, sem alterar silenciosamente resultados
            históricos.
          </p>
        </section>

        <section className="gz-two">
          <article className="gz-section">
            <p className="gz-kicker">05 / Independência</p>
            <h2>Popularidade não gera pontos</h2>
            <p>
              Avaliações e posições nos rankings não geram pontos automaticamente. Visualizações, impressões, plays,
              curtidas externas, audiência e popularidade também não são prova de contribuição recompensável.
            </p>
            <p>
              Uma ação associada a esses conteúdos só poderá receber pontos se tiver regra própria, valor explícito,
              critérios de qualidade, estado de ativação, evidência, chave de idempotência e auditoria. A recompensa
              reconhece a ação elegível, nunca a posição no ranking.
            </p>
          </article>
          <article className="gz-section">
            <p className="gz-kicker">06 / Identidade visual</p>
            <h2>Um emblema reconhecível</h2>
            <div className="gz-brand">
              <div className="gz-brandmark">M</div>
              <div>
                <p className="gz-brand__name">MaphraGrowthz</p>
                <p className="gz-brand__sub">Símbolo junto à pontuação</p>
              </div>
            </div>
            <ul className="gz-list">
              <li>✦ Emblema circular/ascendente que combina identidade musical e seta de evolução.</li>
              <li>✦ Barras ascendentes representam crescimento e contribuição.</li>
              <li>✦ Contraste escuro com dourado/âmbar e violeta, legível em fundos claros e escuros.</li>
              <li>
                ✦ Silhueta simples e reconhecível em 16–24 px; a versão compacta usa somente o emblema, sem texto.
              </li>
            </ul>
            <p className="gz-note">
              O ícone identifica o sistema; não indica nível, verificação ou status. A pontuação numérica continua
              sendo o dado principal e deve ter texto acessível, por exemplo: “MaphraGrowthz: 125 pontos”.
            </p>
          </article>
        </section>

        <section className="gz-hero gz-hero--flat">
          <p className="gz-kicker">07 / Explicabilidade</p>
          <h2>Cada ponto tem uma história verificável</h2>
          <p className="gz-hero__lead">
            O histórico deve permitir compreender a origem, a regra, a evidência e o estado de cada lançamento. O
            ledger é a fonte da verdade do saldo e a auditoria é append-only.
          </p>
          <div className="gz-facts">
            {HISTORICO.map((fact) => (
              <div className="gz-fact" key={fact.titulo}>
                <b>{fact.titulo}</b>
                <p>{fact.texto}</p>
              </div>
            ))}
            <div className="gz-fact gz-fact--wide">
              <b>Estado</b>
              <p>Pendente, aprovado, rejeitado ou revertido.</p>
            </div>
          </div>
          <p className="gz-note">
            Correções são lançamentos compensatórios vinculados ao crédito original; nunca se apaga silenciosamente
            um lançamento. Créditos legados sem evidência permanecem identificados como não verificados.
          </p>
        </section>

        <section className="gz-two">
          <article className="gz-section">
            <p className="gz-kicker">08 / Integridade</p>
            <h2>Segurança e confiança</h2>
            <ul className="gz-list">
              <li>• Regras versionadas e validação no servidor.</li>
              <li>• Idempotência para evitar créditos duplicados.</li>
              <li>• Ledger como fonte da verdade do saldo.</li>
              <li>• Auditoria append-only e reversões compensatórias.</li>
              <li>• Evidências e estado explícito em cada lançamento.</li>
            </ul>
          </article>
          <article className="gz-section">
            <p className="gz-kicker">09 / Estado do produto</p>
            <h2>O que está ativo e o que falta</h2>
            <p>
              <b className="gz-gold">Best Reactions:</b> possui implementação própria.
            </p>
            <p>
              <b className="gz-violet">Best Technical Analyses, Best Remixes e Best Mashups:</b> especificados na
              issue #38; ainda precisam de implementação e validação de API, interface, persistência, moderação e
              testes.
            </p>
            <p className="gz-note">
              A especificação não deve ser apresentada como funcionalidade ativa até que esses componentes estejam
              concluídos.
            </p>
          </article>
        </section>

        <div className="gz-cta">
          <a
            className="gz-cta__doc"
            href="https://github.com/suissa/maphrasquad-fan.club/blob/main/docs/explainable-maphra-growthz.md"
          >
            Especificação completa
          </a>
          <a
            className="gz-cta__issue"
            href="https://github.com/suissa/maphrasquad-fan.club/issues/38"
            target="_blank"
            rel="noopener noreferrer"
          >
            Issue #38 · Rankings
          </a>
        </div>
      </div>
    </div>
  );
}
