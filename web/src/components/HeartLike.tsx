/**
 * Coração de curtida do app: enriquece o `ElementalHeartLike` (three + gsap)
 * com o estado real vindo da API, contagem acessível e o motor de fallback.
 *
 * O componente é usado em todos os posts do usuário e na página de cover.
 * Ele não decide nada sobre "favorita": favoritar cover é outra coisa (só uma
 * por visitante) e continua no fluxo de `/api/favorites`.
 */
import { ElementalHeartLike } from '../components/ElementalHeartLike/index.js';
import { useHeart, type HeartScope } from '../features/heart.js';
import { useLang } from '../lib/i18n.js';
import { CountUpNumber } from './CountUpNumber.js';

export interface HeartLikeProps {
  /** Escopo aceito pela API: cover (song), reação, galeria ou blog. */
  readonly scope: HeartScope;
  /** Identificador do alvo dentro do escopo (ex.: `doomed`, id da reação). */
  readonly target: string;
  /** Rótulo do alvo para leitores de tela. */
  readonly label: string;
  /** Tamanho do coração em px (padrão 44). */
  readonly size?: number;
  /** Esconde a contagem escrita (o número continua no aria-label). */
  readonly hideCount?: boolean;
  readonly className?: string;
}

export function HeartLike({ scope, target, label, size = 44, hideCount = false, className }: HeartLikeProps): React.ReactElement {
  const atual = useLang();
  const en = atual === 'en';
  const { hearts, toggle, error } = useHeart(scope, target);
  const acao = hearts.mine ? (en ? 'Remove like from' : 'Remover curtida de') : en ? 'Like' : 'Curtir';
  const pessoas =
    hearts.count === 1 ? (en ? '1 like' : '1 curtida') : `${hearts.count} ${en ? 'likes' : 'curtidas'}`;

  return (
    <span className={`heart-like${className === undefined ? '' : ` ${className}`}`} data-heart-scope={scope} data-heart-target={target}>
      <ElementalHeartLike
        liked={hearts.mine}
        onChange={toggle}
        size={size}
        ariaLabel={`${acao} ${label} (${pessoas})`}
        className="heart-like__button"
      />
      {hideCount ? null : (
        <CountUpNumber className="heart-like__count" value={hearts.count} />
      )}
      {error === null ? null : (
        <span className="heart-like__error" role="status">
          {en ? 'could not like right now' : 'não foi possível curtir agora'}
        </span>
      )}
    </span>
  );
}
