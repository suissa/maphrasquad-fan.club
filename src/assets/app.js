/* maphrasquad — app.js (i18n, reveal-on-scroll, count-up, inline embeds, filter) */
(function () {
  'use strict';

  var I18N = {
    pt: {
      'lang.name': 'Português',
      'nav.blog': 'Blog',
      'gallery.back': 'Voltar',
      'nav.gallery': 'Galeria',
      'nav.bio': 'Biografia',
      'nav.forum': 'Fórum',
      'nav.rankings': 'Rankings',
      'rankings.title': 'Rankings da comunidade',
      'rankings.lead': 'Três rankings independentes — análise técnica, remix e mashup — avaliados de 1 a 5 estrelas por quem assiste. Posição e estrelas não somam pontos nem visualizações do YouTube.',
      'rankings.tabAnalysis': 'Análises técnicas',
      'rankings.tabRemix': 'Remixes',
      'rankings.tabMashup': 'Mashups',
      'rankings.allSongs': 'Todas as músicas',
      'rankings.noSong': 'Sem música específica',
      'rankings.songsHint': 'Opcional: marque as músicas que aparecem no vídeo (um mashup pode ter várias).',
      'rankings.submitTitle': 'Indicar um conteúdo',
      'rankings.fieldTitle': 'Título',
      'rankings.fieldAuthor': 'Autoria / canal',
      'rankings.submit': 'Enviar para o ranking',
      'forum.title': 'Fórum',
      'forum.intro': 'Um espaço para conversar sobre músicas, reações, novidades e a comunidade.',
      'forum.loading': 'Carregando discussões…',
      'forum.filtersAria': 'Filtrar discussões',
      'forum.categoryAria': 'Categoria',
      'forum.allCategories': 'Todas as categorias',
      'forum.searchPlaceholder': 'Buscar discussões…',
      'forum.searchAria': 'Buscar discussões',
      'forum.sortAria': 'Ordenar discussões',
      'forum.sortNewest': 'Mais recentes',
      'forum.sortActive': 'Ativas',
      'forum.sortPopular': 'Populares',
      'forum.sortOldest': 'Mais antigas',
      'forum.searchButton': 'Buscar',
      'forum.topicsAria': 'Discussões',
      'forum.paginationAria': 'Paginação do fórum',
      'forum.previous': 'Anterior',
      'forum.pageLabel': 'Página',
      'forum.next': 'Próxima',
      'forum.createTitle': 'Iniciar discussão',
      'forum.categoryLabel': 'Categoria',
      'forum.selectCategory': 'Selecione',
      'forum.titleLabel': 'Título',
      'forum.messageLabel': 'Mensagem',
      'forum.publish': 'Publicar discussão',
      'forum.signIn': 'Entre na sua conta para publicar ou votar',
      'forum.retry': 'Tentar novamente',
      'nav.reactions': 'Reações',
      'nav.vision': 'Minha visão',
      'nav.visionShort': 'Visão',
      'nav.analysis': 'Análise',
      'nav.analysisVoice': 'Análise vocal',
      'nav.techAnalysis': 'Análises Técnicas',
      'nav.compilations': 'Compilações',
      'nav.news': 'Novidades / Updates',
      'nav.challenges': 'Desafios',
      'nav.invites': 'Convites',
      'search.all': 'Buscar tudo ou #hashtag...',
      'nav.suggest': 'Sugestões',
      'nav.suggestVoice': 'Músicas para cover',
      'nav.searchPhSug': 'Buscar músicas...',
      'nav.searchPh': 'Buscar covers...',
      'nav.searchPhRx': 'Buscar reações...',
      'nav.searchPhTech': 'Buscar análises...',
      'nav.langAria': 'Alternar idioma',
      'nav.account': 'Conta',
      'theme.label': 'Tema',
      'font.label': 'Tipo',
      'theme.thrash': 'Thrash',
      'theme.goth': 'Gótico',
      'theme.cyberpunk': 'Cyberpunk',
      'theme.aria': 'Alternar tema',
      'hero.title': 'maphra<em>squad</em>-br',
      'hero.sub': 'As reações mais acessadas do YouTube — {n} vídeos dos covers vocais da MAPHRA.',
      'hero.stat.covers': 'Covers',
      'hero.stat.views': 'Visualizações',
      'hero.stat.reactions': 'Reações',
      'gallery.title': 'Os Sete Covers',
      'gallery.sub': 'Clique em um cover para ver todas as reações',
      'card.cta': '{n} reações',
      'watch.breadcrumb': 'Galeria',
      'watch.views': 'visualizações',
      'watch.published': 'Publicado em',
      'watch.duration': 'Duração',
      'watch.blurb': 'Cover vocal de <b>{song}</b> ({artist}), publicado no canal MAPHRA. Abaixo estão <b>as reações mais acessadas do YouTube</b> para este cover — do mais visto para o menos visto. Cada item é embutido e toca direto na página.',
      'watch.openYt': 'Abrir no YouTube',
      'watch.analysisTitle': 'Análises vocais',
      'watch.analysisSub': 'Professores de canto e vocal coaches analisando este cover',
      'watch.analysisAll': 'Todas as análises',
      'watch.jumpAnalyses': 'Ver análises vocais',
      'count.label': 'Reações',
      'count.sub': 'Encontradas no YouTube · do mais visto para o menos visto',
      'rx.sort': 'Mais vistos primeiro',
      'rx.rank': 'Reação',
      'rx.empty': 'Nenhuma reação encontrada para este filtro.',
      'rx.playAria': 'Tocar esta reação',
      'carousel.prev': 'Anterior',
      'carousel.next': 'Próximo',
      'carousel.hint': 'Role o mouse ou deslize para o lado',
      'vision.eyebrow': 'Manifesto',
      'vision.title': 'Minha visão',
      'vision.lead': 'Linkin Park sempre foi meu top 3 de bandas — junto de System of a Down e Korn. Mas hoje eu vejo a luz de alguém capaz de fazer algo parecido com o que o Linkin Park fez.',
      'vision.p1': 'Só que ela não precisa de dois vocalistas para fazer isso. Apenas ela.',
      'vision.p2': 'Ela já é a vocalista número 1 para mim, acima desse top 3 inteiro.',
      'vision.quote': 'Ela já é a <em>vocalista número 1</em> para mim — acima do meu top 3.',
      'vision.p3': 'E nunca, em todo esse tempo, eu tinha visto alguém cantar demonstrando tanta emoção.',
      'vision.top3.title': 'Meu top 3 de bandas',
      'vision.top3.lp': 'Duas vozes que moldaram o meu ouvido.',
      'vision.top3.soad': 'Caos calculado, groove e screaming.',
      'vision.top3.korn': 'Jonathan Davis — a voz que me fez procurar mais.',
      'vision.p4': 'Se você conhece outras vozes assim, eu gostaria muito de indicação.',
      'vision.ask.title': 'Me indique vocalistas assim',
      'vision.ask.body': 'Para mim, quem faz isso muito bem é o Jonathan Davis, do Korn. Mas o lugar dela no meu top 3 já está garantido — e ainda assim eu quero ouvir mais vozes assim. Se você tiver indicação, me manda.',
      'sug.eyebrow': 'Sugestões',
      'sug.title': 'Melhores músicas para ela fazer cover',
      'sug.lead': 'Uma curadoria de músicas que combinam com a voz da MAPHRA — do metalcore ao alt rock, com o vocal clean e o raspy no lugar certo, e faixas que ainda não foram cobertas.',
      'sug.stat.songs': 'Músicas',
      'sug.stat.artists': 'Artistas',
      'sug.stat.genres': 'Tags',
      'sug.listTitle': 'Curadoria',
      'sug.listSub': 'Músicas sugeridas para a MAPHRA cantar',
      'sug.pill': 'Por onde começar',
      'sug.whyLabel': 'Por que combina:',
      'sug.listen': 'Ouvir no YouTube',
      'sug.playAria': 'Tocar esta música',
      'analysis.eyebrow': 'Análise vocal',
      'analysis.title': 'Análise vocal',
      'analysis.lead': 'Professores de canto, cantores de ópera e vocal coaches destrincham as técnicas vocais da MAPHRA música por música — drive, fry, belting, mix, ressonância e controle em cada cover.',
      'analysis.stat.videos': 'Análises',
      'analysis.stat.songs': 'Músicas',
      'analysis.stat.views': 'Visualizações',
      'analysis.stat.top': 'Mais visto',
      'analysis.listTitle': 'Análises',
      'analysis.listSub': 'Análises vocais e técnicas agrupadas por música · mais vistos primeiro',
      'analysis.sort': 'Mais vistos primeiro',
      'analysis.item': 'Análise vocal',
      'analysis.playAria': 'Tocar esta análise',
      'analysis.coverLink': 'Ver cover e reações',
      'analysis.empty': 'Nenhuma análise encontrada para este filtro.',
      'tech.eyebrow': 'Análises Técnicas',
      'tech.title': 'Análises Técnicas',
      'tech.lead': 'O cantor de ópera profissional Peter Barber destrincha a técnica vocal da MAPHRA cover a cover — respiração, ressonância, drive e controle em cada performance.',
      'tech.listTitle': 'Análises Técnicas',
      'tech.listSub': 'Análises técnicas de técnica vocal · do mais visto para o menos visto',
      'tech.item': 'Análise técnica',
      'tech.empty': 'Nenhuma análise encontrada para este filtro.',
      'tech.playAria': 'Tocar esta análise técnica',
      'fav.label': 'Minha favorita',
      'fav.aria': 'Definir esta reação como a minha favorita',
      'footer.disclaimer': 'Site de fã não oficial. Todos os vídeos pertencem aos seus respectivos canais no YouTube.',
      'footer.collected': 'Dados coletados do YouTube em {date}',
      'footer.made': 'MAPHRA SQUAD BR',
      'time.now': 'agora',
      'time.min': 'há {n} min',
      'time.hour': 'há {n} h',
      'time.day': 'há {n} dia',
      'time.days': 'há {n} dias',
      'time.month': 'há {n} mês',
      'time.months': 'há {n} meses',
      'time.year': 'há {n} ano',
      'time.years': 'há {n} anos',
      'bio.eyebrow': 'Biografia · Wikipédia & Marcos Históricos',
      'bio.lead': 'A trajetória sem precedentes da vocalista que redefiniu o impacto de covers na era digital — da estreia silenciosa em 2025 ao topo da Billboard e aos maiores festivais do rock mundial.',
      'bio.milestone.title': 'Um patamar nunca visto anteriormente',
      'bio.milestone.p1': 'Com apenas <b>{n} covers</b> publicados, <b>{views} visualizações</b> somadas nessas faixas (o canal no YouTube já passa de <b>111 milhões de views totais</b>) e <b>{rx} vídeos de reação</b> catalogados em nossa base, os números de MAPHRA levantam uma pergunta inevitável: algum outro artista já havia alcançado esse conjunto de marcas apenas com covers?',
      'bio.milestone.p2': 'Na história da indústria musical, bandas já consagradas chegaram às paradas com regravações isoladas — como <em>The Sound of Silence</em> (Disturbed) ou <em>Zombie</em> (Bad Wolves) — e criadores veteranos do YouTube acumularam grandes audiências após dezenas ou centenas de envios ao longo de muitos anos. Contudo, <b>nenhum artista independente com discografia exclusivamente baseada em apenas {n} covers</b> e zero álbuns autorais havia combinado a soma de visualizações de todos os seus covers, mais de {rx} reações registradas, semanas consecutivas no <b>#1 da Billboard Hot Hard Rock Songs</b> e estreia ao vivo em grandes festivais dividindo o palco com nomes como Bring Me the Horizon e Ice Nine Kills. Diante de todos esses indicadores reunidos, <b>ela chegou a um patamar nunca visto anteriormente</b>.',
      'bio.wiki.badge': 'Enciclopédia',
      'bio.wiki.title': 'Conteúdo da Wikipédia (en.wikipedia.org/wiki/Maphra)',
      'bio.wiki.sourceBtn': 'Ver artigo original ↗',
      'bio.wiki.intro': '<b>Maphra</b> (estilizada como <b>MAPHRA</b>) é uma cantora de música metal e pop. Contralto, ela é capaz de transicionar rapidamente entre vocais limpos e agressivos (<em>harsh vocals</em>). É mais conhecida por sua versão cover de <em>&ldquo;Doomed&rdquo;</em>, do Bring Me the Horizon.<sup><a href="#ref-1">[1]</a></sup><sup><a href="#ref-2">[2]</a></sup> É representada pela <b>United Talent Agency</b>.<sup><a href="#ref-3">[3]</a></sup> Seu nome completo e seu histórico não foram revelados ao público.<sup><a href="#ref-4">[4]</a></sup>',
      'bio.wiki.histTitle': 'História',
      'bio.wiki.hist1': 'A primeira música publicada por Maphra foi um cover de <em>&ldquo;Lovely&rdquo;</em>, de Billie Eilish e Khalid, lançado em fevereiro de 2025.<sup><a href="#ref-5">[5]</a></sup>',
      'bio.wiki.hist2': 'Maphra teve sua grande projeção com um vídeo no YouTube no qual interpretou a música <em>&ldquo;Doomed&rdquo;</em>, do Bring Me the Horizon.<sup><a href="#ref-6">[6]</a></sup> Sua versão alcançou mais de 38 milhões de visualizações no YouTube<sup><a href="#ref-7">[7]</a></sup> e atraiu a atenção de YouTubers como <b>The Charismatic Voice</b><sup><a href="#ref-8">[8]</a></sup> e <b>Anthony Vincent</b>.<sup><a href="#ref-9">[9]</a></sup> A faixa figurou em <b>primeiro ou segundo lugar na parada Billboard Hot Hard Rock Songs por nove semanas consecutivas</b>, algo incomum para um cover de rock.<sup><a href="#ref-2">[2]</a></sup><sup><a href="#ref-6">[6]</a></sup><sup><a href="#ref-10">[10]</a></sup> Sua interpretação de <em>&ldquo;Circle with Me&rdquo;</em>, do Spiritbox, também entrou nas paradas.<sup><a href="#ref-11">[11]</a></sup>',
      'bio.wiki.hist3': 'Após Maphra publicar um cover de <em>&ldquo;Silence&rdquo;</em>, do The Plot in You, o vocalista da banda, <b>Landon Tewers</b>, elogiou suas habilidades vocais, comentando que nem mesmo ele conseguia alcançar as notas agudas tão bem quanto Maphra.<sup><a href="#ref-1">[1]</a></sup>',
      'bio.wiki.hist4': 'Sua estreia ao vivo aconteceu em maio de 2026 no festival <b>Welcome to Rockville</b>, onde se apresentou com o <b>Ice Nine Kills</b>, substituindo as partes de Mckenna Grace na estreia ao vivo de sua canção <em>&ldquo;Twisting The Knife&rdquo;</em>.<sup><a href="#ref-12">[12]</a></sup> Uma semana depois, Maphra apresentou <em>&ldquo;Doomed&rdquo;</em> com o <b>Bring Me the Horizon</b> no <b>Sonic Temple</b>.<sup><a href="#ref-10">[10]</a></sup>',
      'bio.wiki.hist5': 'Até novembro de 2026, seu canal no YouTube já ultrapassava <b>111.000.000 de visualizações no total</b>.<sup><a href="#ref-13">[13]</a></sup> Até maio de 2026, sua versão cover de <em>&ldquo;Doomed&rdquo;</em> havia sido reproduzida mais de <b>19 milhões de vezes no Spotify</b>.<sup><a href="#ref-10">[10]</a></sup>',
      'bio.wiki.discTitle': 'Discografia — Singles (Wikipédia)',
      'bio.wiki.discCap': 'Lista de singles, com posições selecionadas nas paradas, ano de lançamento e nome do álbum',
      'bio.wiki.colTitle': 'Título',
      'bio.wiki.colYear': 'Ano',
      'bio.wiki.colPeak': 'US Hard Rock (Billboard)<sup><a href="#ref-14">[14]</a></sup>',
      'bio.wiki.colAlbum': 'Álbum',
      'bio.wiki.nonAlbum': 'Singles sem álbum (Non-album singles)',
      'bio.wiki.extTitle': 'Links externos',
      'bio.wiki.extIg': 'Maphra no Instagram (@maphramusic)',
      'bio.wiki.extYt': 'Canal da Maphra no YouTube (@MaphraMusic)',
      'bio.info.sub': 'Artista Musical · Metal & Pop',
      'bio.info.cap': 'Maphra se apresentando com Bring Me The Horizon no Sonic Temple 2026.',
      'bio.info.kGenres': 'Gêneros',
      'bio.info.vGenres': 'Metal · pop',
      'bio.info.kVoice': 'Registro vocal',
      'bio.info.vVoice': 'Contralto (clean & harsh vocals)',
      'bio.info.kInstr': 'Instrumento',
      'bio.info.vInstr': 'Vocais',
      'bio.info.kYears': 'Anos em atividade',
      'bio.info.vYears': '2025–presente',
      'bio.info.kAgency': 'Representação',
      'bio.info.kIdentity': 'Identidade',
      'bio.info.vIdentity': 'Nome civil e origem mantidos em sigilo',
      'bio.covers.badge': 'Catálogo Completo',
      'bio.covers.title': 'Todos os Covers — Lançamento e Visualizações',
      'bio.covers.sub': 'Dados oficiais coletados pelo sistema (os mesmos exibidos nas páginas de reações e de cada cover), em ordem cronológica de lançamento.',
      'bio.covers.colCover': 'Cover',
      'bio.covers.colDate': 'Data de lançamento',
      'bio.covers.colViews': 'Visualizações',
      'bio.covers.colRx': 'Reações',
      'bio.covers.totalLabel': 'Total nos {n} covers',
      'bio.covers.period': 'Ago 2025 — Nov 2026',
      'bio.jutes.badge': 'Penúltimo Cover',
      'bio.jutes.title': 'Jutes - Kill or be Killed (MAPHRA Vocal Cover)',
      'bio.jutes.p1': 'O penúltimo cover lançado pela artista — <a href="kill-or-be-killed.html"><b>Jutes - Kill or be Killed (MAPHRA Vocal Cover)</b></a> — alcançou cerca de <b>8,8 milhões de visualizações</b>, superando em mais de cinco vezes o <a href="https://www.youtube.com/watch?v=Pov20hzD6v4" target="_blank" rel="noopener noreferrer"><b>vídeo original oficial de Jutes</b></a>, lançado há aproximadamente 1 ano e que soma cerca de <b>1,7 milhão de visualizações</b>.',
      'bio.jutes.p2': 'O impacto foi tão grande que o próprio <b>Jutes comentou em uma rede social da MAPHRA afirmando que agora aquela música era dela</b> — um reconhecimento raro vindo diretamente do autor da faixa original.',
      'bio.last.badge': 'Último Cover & Horizonte 2027',
      'bio.last.title': 'Take Me Back To Eden — O Fim do Capítulo 1',
      'bio.last.p1': 'Em seu último lançamento até aqui, o cover de <a href="https://www.youtube.com/watch?v=ILR4LQiLDE4" target="_blank" rel="noopener noreferrer"><b>Sleep Token - Take Me Back To Eden (MAPHRA Vocal Cover)</b></a> (<a href="take-me-back-to-eden.html">ver página do cover e reações</a>), uma mensagem exibida ao final do vídeo anuncia o <b>encerramento do Capítulo 1</b>.',
      'bio.last.p2': 'Tudo indica que esse desfecho do Capítulo 1 deve decretar o fim do ciclo exclusivo de lançamentos de covers e abrir caminho para que, em <b>2027</b>, sejam finalmente atendidas as preces da maioria dos criadores de conteúdo que reagiram aos seus vídeos e desejaram ouvir <b>algo autoral dela</b>.',
      'bio.closingQuote': 'Estamos testemunhando a jornada e ascenção de uma futura estrela da música',
      'bio.refs.title': 'Referências citadas na Wikipédia'
    },
    en: {
      'lang.name': 'English',
      'nav.blog': 'Articles',
      'gallery.back': 'Back',
      'nav.gallery': 'Gallery',
      'nav.bio': 'Biography',
      'nav.forum': 'Forum',
      'nav.rankings': 'Rankings',
      'rankings.title': 'Community rankings',
      'rankings.lead': 'Three independent rankings — technical analysis, remix and mashup — rated 1 to 5 stars by the people watching. Position and stars never add points or YouTube views.',
      'rankings.tabAnalysis': 'Technical analyses',
      'rankings.tabRemix': 'Remixes',
      'rankings.tabMashup': 'Mashups',
      'rankings.allSongs': 'All songs',
      'rankings.noSong': 'No specific song',
      'rankings.songsHint': 'Optional: mark the songs that appear in the video (a mashup can have several).',
      'rankings.submitTitle': 'Submit content',
      'rankings.fieldTitle': 'Title',
      'rankings.fieldAuthor': 'Author / channel',
      'rankings.submit': 'Submit to the ranking',
      'forum.title': 'Forum',
      'forum.intro': 'A place to discuss songs, reactions, updates and the community.',
      'forum.loading': 'Loading discussions…',
      'forum.filtersAria': 'Filter discussions',
      'forum.categoryAria': 'Category',
      'forum.allCategories': 'All categories',
      'forum.searchPlaceholder': 'Search discussions…',
      'forum.searchAria': 'Search discussions',
      'forum.sortAria': 'Sort discussions',
      'forum.sortNewest': 'Newest',
      'forum.sortActive': 'Active',
      'forum.sortPopular': 'Popular',
      'forum.sortOldest': 'Oldest',
      'forum.searchButton': 'Search',
      'forum.topicsAria': 'Discussions',
      'forum.paginationAria': 'Forum pagination',
      'forum.previous': 'Previous',
      'forum.pageLabel': 'Page',
      'forum.next': 'Next',
      'forum.createTitle': 'Start a discussion',
      'forum.categoryLabel': 'Category',
      'forum.selectCategory': 'Select',
      'forum.titleLabel': 'Title',
      'forum.messageLabel': 'Message',
      'forum.publish': 'Publish discussion',
      'forum.signIn': 'Sign in to post or vote',
      'forum.retry': 'Try again',
      'nav.reactions': 'Reactions',
      'nav.vision': 'My vision',
      'nav.visionShort': 'Vision',
      'nav.analysis': 'Analysis',
      'nav.analysisVoice': 'Vocal analysis',
      'nav.techAnalysis': 'Technical Analyses',
      'nav.compilations': 'Compilations',
      'nav.news': 'News / Updates',
      'nav.challenges': 'Challenges',
      'nav.invites': 'Invites',
      'search.all': 'Search everything or #hashtag...',
      'nav.suggest': 'Suggestions',
      'nav.suggestVoice': 'Songs to cover',
      'nav.searchPhSug': 'Search songs...',
      'nav.searchPh': 'Search covers...',
      'nav.searchPhRx': 'Search reactions...',
      'nav.searchPhTech': 'Search analyses...',
      'nav.langAria': 'Switch language',
      'nav.account': 'Account',
      'theme.label': 'Theme',
      'font.label': 'Font',
      'theme.thrash': 'Thrash',
      'theme.goth': 'Gothic',
      'theme.cyberpunk': 'Cyberpunk',
      'theme.aria': 'Switch theme',
      'hero.title': 'maphra<em>squad</em>-br',
      'hero.sub': 'The most accessed reactions on YouTube — {n} videos from MAPHRA’s vocal covers.',
      'hero.stat.covers': 'Covers',
      'hero.stat.views': 'Views',
      'hero.stat.reactions': 'Reactions',
      'gallery.title': 'The Seven Covers',
      'gallery.sub': 'Click a cover to see every reaction',
      'card.cta': '{n} reactions',
      'watch.breadcrumb': 'Gallery',
      'watch.views': 'views',
      'watch.published': 'Published',
      'watch.duration': 'Duration',
      'watch.blurb': 'Vocal cover of <b>{song}</b> ({artist}), published on the MAPHRA channel. Below are <b>the most accessed reactions on YouTube</b> for this cover — most viewed first. Each item is embedded and plays right on the page.',
      'watch.openYt': 'Open on YouTube',
      'watch.analysisTitle': 'Vocal analyses',
      'watch.analysisSub': 'Voice teachers and vocal coaches breaking down this cover',
      'watch.analysisAll': 'All analyses',
      'watch.jumpAnalyses': 'View vocal analyses',
      'count.label': 'Reactions',
      'count.sub': 'Found on YouTube · most viewed first',
      'rx.sort': 'Most viewed first',
      'rx.rank': 'Reaction',
      'rx.empty': 'No reaction found for this filter.',
      'rx.playAria': 'Play this reaction',
      'carousel.prev': 'Previous',
      'carousel.next': 'Next',
      'carousel.hint': 'Scroll the wheel or swipe sideways',
      'vision.eyebrow': 'Manifesto',
      'vision.title': 'My vision',
      'vision.lead': 'Linkin Park has always been my top 3 bands — together with System of a Down and Korn. But today I see the light of someone who can do something similar to what Linkin Park did.',
      'vision.p1': 'Except she does not need two vocalists to do that. Just her.',
      'vision.p2': 'She is already my number 1 vocalist, above that entire top 3.',
      'vision.quote': 'She is already my <em>number 1 vocalist</em> for me — above my top 3.',
      'vision.p3': 'And I never, in all that time, had seen anyone sing showing so much emotion.',
      'vision.top3.title': 'My top 3 bands',
      'vision.top3.lp': 'Two voices that shaped my ear.',
      'vision.top3.soad': 'Calculated chaos, groove and screaming.',
      'vision.top3.korn': 'Jonathan Davis — the voice that made me look for more.',
      'vision.p4': 'If you know other voices like that, I would really love a recommendation.',
      'vision.ask.title': 'Recommend vocalists like her to me',
      'vision.ask.body': 'For me, the one who does that really well is Jonathan Davis, from Korn. But her place in my top 3 is already guaranteed — and I still want to hear more voices like hers. If you have a recommendation, send it my way.',
      'sug.eyebrow': 'Suggestions',
      'sug.title': 'Best songs for her to cover',
      'sug.lead': 'A curation of songs that match MAPHRA’s voice — from metalcore to alt rock, with the clean vocal and the rasp in the right place, and tracks that have not been covered yet.',
      'sug.stat.songs': 'Songs',
      'sug.stat.artists': 'Artists',
      'sug.stat.genres': 'Tags',
      'sug.listTitle': 'Curation',
      'sug.listSub': 'Songs suggested for MAPHRA to cover',
      'sug.pill': 'Where to start',
      'sug.whyLabel': 'Why it fits:',
      'sug.listen': 'Listen on YouTube',
      'sug.playAria': 'Play this song',
      'analysis.eyebrow': 'Vocal analysis',
      'analysis.title': 'Vocal analysis',
      'analysis.lead': 'Voice teachers, opera singers and vocal coaches break down MAPHRA’s vocal techniques song by song — fry, false cord, belting, mix, resonance and control in every cover.',
      'analysis.stat.videos': 'Analyses',
      'analysis.stat.songs': 'Songs',
      'analysis.stat.views': 'Views',
      'analysis.stat.top': 'Most viewed',
      'analysis.listTitle': 'Analyses',
      'analysis.listSub': 'Vocal and technical analyses grouped by song · most viewed first',
      'analysis.sort': 'Most viewed first',
      'analysis.item': 'Vocal analysis',
      'analysis.playAria': 'Play this analysis',
      'analysis.coverLink': 'View cover & reactions',
      'analysis.empty': 'No analysis found for this filter.',
      'tech.eyebrow': 'Technical Analyses',
      'tech.title': 'Technical Analyses',
      'tech.lead': 'Professional opera singer Peter Barber breaks down MAPHRA’s vocal technique cover by cover — breath support, resonance, grit and control in every performance.',
      'tech.listTitle': 'Technical Analyses',
      'tech.listSub': 'Technical vocal breakdown videos · most viewed first',
      'tech.item': 'Technical analysis',
      'tech.empty': 'No analysis found for this filter.',
      'tech.playAria': 'Play this technical analysis',
      'fav.label': 'My favorite',
      'fav.aria': 'Set this reaction as my favorite',
      'footer.disclaimer': 'Unofficial fan site. All videos belong to their respective YouTube channels.',
      'footer.collected': 'Data collected from YouTube on {date}',
      'footer.made': 'MAPHRA SQUAD BR',
      'time.now': 'just now',
      'time.min': '{n} min ago',
      'time.hour': '{n} h ago',
      'time.day': '{n} day ago',
      'time.days': '{n} days ago',
      'time.month': '{n} month ago',
      'time.months': '{n} months ago',
      'time.year': '{n} year ago',
      'time.years': '{n} years ago',
      'bio.eyebrow': 'Biography · Wikipedia & Historic Milestones',
      'bio.lead': 'The unprecedented trajectory of the vocalist who redefined cover impact in the digital era — from a quiet 2025 debut to the top of Billboard and major rock festival stages.',
      'bio.milestone.title': 'A level never seen before',
      'bio.milestone.p1': 'With just <b>{n} published covers</b>, <b>{views} cumulative views</b> across those tracks (the YouTube channel now passes <b>111 million total views</b>), and <b>{rx} cataloged reaction videos</b> in our archive, MAPHRA’s numbers raise an unavoidable question: has any artist ever achieved all of this strictly with covers?',
      'bio.milestone.p2': 'Throughout music history, established bands have charted with isolated cover singles — such as <em>The Sound of Silence</em> (Disturbed) or <em>Zombie</em> (Bad Wolves) — and veteran YouTubers have built large audiences across dozens or hundreds of uploads over many years. However, <b>no independent artist with a catalog built strictly on just {n} covers</b> and zero original albums had combined the summed views of her covers, over {rx} documented reactions, consecutive weeks at <b>No. 1 on Billboard Hot Hard Rock Songs</b>, and major festival stage debuts alongside Bring Me the Horizon and Ice Nine Kills. Put together, <b>she reached a level never seen before</b>.',
      'bio.wiki.badge': 'Encyclopedia',
      'bio.wiki.title': 'Wikipedia Article Content (en.wikipedia.org/wiki/Maphra)',
      'bio.wiki.sourceBtn': 'Read on Wikipedia ↗',
      'bio.wiki.intro': '<b>Maphra</b> (stylized as <b>MAPHRA</b>) is a singer of metal and pop music. A contralto, she is capable of rapid transition between clean and harsh vocals. She is best known for her cover version of <em>&ldquo;Doomed&rdquo;</em> by Bring Me the Horizon.<sup><a href="#ref-1">[1]</a></sup><sup><a href="#ref-2">[2]</a></sup> She is represented by <b>United Talent Agency</b>.<sup><a href="#ref-3">[3]</a></sup> Her full name and background have not been revealed to the public.<sup><a href="#ref-4">[4]</a></sup>',
      'bio.wiki.histTitle': 'History',
      'bio.wiki.hist1': 'Maphra’s first published music was a cover of <em>&ldquo;Lovely&rdquo;</em> by Billie Eilish and Khalid, released in February 2025.<sup><a href="#ref-5">[5]</a></sup>',
      'bio.wiki.hist2': 'Maphra had her breakthrough with a YouTube video where she performed the song <em>&ldquo;Doomed&rdquo;</em> by Bring Me the Horizon.<sup><a href="#ref-6">[6]</a></sup> Her version achieved over 38 million views on YouTube<sup><a href="#ref-7">[7]</a></sup> and attracted attention from YouTubers such as <b>The Charismatic Voice</b><sup><a href="#ref-8">[8]</a></sup> and <b>Anthony Vincent</b>.<sup><a href="#ref-9">[9]</a></sup> It ranked first or second on the <b>Billboard Hot Hard Rock Songs chart for nine consecutive weeks</b>, which is unusual for a cover of a rock song.<sup><a href="#ref-2">[2]</a></sup><sup><a href="#ref-6">[6]</a></sup><sup><a href="#ref-10">[10]</a></sup> Her interpretation of <em>&ldquo;Circle with Me&rdquo;</em> by Spiritbox also charted.<sup><a href="#ref-11">[11]</a></sup>',
      'bio.wiki.hist3': 'After Maphra published a cover of <em>&ldquo;Silence&rdquo;</em> by The Plot in You, the band’s lead singer <b>Landon Tewers</b> praised her singing skills, commenting that even he could not reach the high notes as well as Maphra.<sup><a href="#ref-1">[1]</a></sup>',
      'bio.wiki.hist4': 'Her live debut followed in May 2026 at <b>Welcome to Rockville</b>, where she performed with <b>Ice Nine Kills</b>, filling in Mckenna Grace’s sections for the live debut of their song <em>&ldquo;Twisting The Knife&rdquo;</em>.<sup><a href="#ref-12">[12]</a></sup> A week later, Maphra performed <em>&ldquo;Doomed&rdquo;</em> with <b>Bring Me the Horizon</b> at <b>Sonic Temple</b>.<sup><a href="#ref-10">[10]</a></sup>',
      'bio.wiki.hist5': 'As of November 2026 her YouTube hit over <b>111,000,000 views in total</b>.<sup><a href="#ref-13">[13]</a></sup> As of May 2026, her cover version of <em>&ldquo;Doomed&rdquo;</em> was streamed more than <b>19 million times on Spotify</b>.<sup><a href="#ref-10">[10]</a></sup>',
      'bio.wiki.discTitle': 'Discography — Singles (Wikipedia)',
      'bio.wiki.discCap': 'List of singles, with selected chart positions, showing year released and album name',
      'bio.wiki.colTitle': 'Title',
      'bio.wiki.colYear': 'Year',
      'bio.wiki.colPeak': 'US Hard Rock (Billboard)<sup><a href="#ref-14">[14]</a></sup>',
      'bio.wiki.colAlbum': 'Album',
      'bio.wiki.nonAlbum': 'Non-album singles',
      'bio.wiki.extTitle': 'External links',
      'bio.wiki.extIg': 'Maphra on Instagram (@maphramusic)',
      'bio.wiki.extYt': 'Maphra’s channel on YouTube (@MaphraMusic)',
      'bio.info.sub': 'Musical Artist · Metal & Pop',
      'bio.info.cap': 'Maphra performing with Bring Me The Horizon at Sonic Temple 2026.',
      'bio.info.kGenres': 'Genres',
      'bio.info.vGenres': 'Metal · pop',
      'bio.info.kVoice': 'Vocal range',
      'bio.info.vVoice': 'Contralto (clean & harsh vocals)',
      'bio.info.kInstr': 'Instrument',
      'bio.info.vInstr': 'Vocals',
      'bio.info.kYears': 'Years active',
      'bio.info.vYears': '2025–present',
      'bio.info.kAgency': 'Agency',
      'bio.info.kIdentity': 'Identity',
      'bio.info.vIdentity': 'Full name and background kept private',
      'bio.covers.badge': 'Complete Catalog',
      'bio.covers.title': 'All Covers — Release Date & Views',
      'bio.covers.sub': 'Official system data (matching each cover and reaction page), ordered chronologically by release date.',
      'bio.covers.colCover': 'Cover',
      'bio.covers.colDate': 'Release date',
      'bio.covers.colViews': 'Views',
      'bio.covers.colRx': 'Reactions',
      'bio.covers.totalLabel': 'Total across {n} covers',
      'bio.covers.period': 'Aug 2025 — Nov 2026',
      'bio.jutes.badge': 'Penultimate Cover',
      'bio.jutes.title': 'Jutes - Kill or be Killed (MAPHRA Vocal Cover)',
      'bio.jutes.p1': 'Her penultimate cover release — <a href="kill-or-be-killed.html"><b>Jutes - Kill or be Killed (MAPHRA Vocal Cover)</b></a> — reached around <b>8.8 million views</b>, more than five times the <a href="https://www.youtube.com/watch?v=Pov20hzD6v4" target="_blank" rel="noopener noreferrer"><b>official original Jutes video</b></a>, released roughly 1 year ago with about <b>1.7 million views</b>.',
      'bio.jutes.p2': 'The impact was so massive that <b>Jutes himself commented on one of MAPHRA’s social media posts saying that the song was hers now</b> — a rare endorsement directly from the original artist.',
      'bio.last.badge': 'Latest Cover & Horizon 2027',
      'bio.last.title': 'Take Me Back To Eden — The End of Chapter 1',
      'bio.last.p1': 'In her latest release, covering <a href="https://www.youtube.com/watch?v=ILR4LQiLDE4" target="_blank" rel="noopener noreferrer"><b>Sleep Token - Take Me Back To Eden (MAPHRA Vocal Cover)</b></a> (<a href="take-me-back-to-eden.html">view cover &amp; reactions page</a>), an end-card message announces the <b>end of Chapter 1</b>.',
      'bio.last.p2': 'This Chapter 1 finale likely decrees the end of cover-only releases and sets the stage for <b>2027</b>, answering the prayers of the vast majority of content creators who reacted to her videos and wished to hear <b>her original music</b>.',
      'bio.closingQuote': 'Estamos testemunhando a jornada e ascenção de uma futura estrela da música',
      'bio.refs.title': 'Wikipedia References'
    }
  };

  var MONTHS_PT = ['janeiro','fevereiro','março','abril','maio','junho','julho','agosto','setembro','outubro','novembro','dezembro'];

  /* ---------- helpers ---------- */
  function t(key, vars) {
    var lang = currentLang();
    var s = (I18N[lang] && I18N[lang][key]) || (I18N.pt[key] || key);
    if (vars) {
      Object.keys(vars).forEach(function (k) {
        s = s.split('{' + k + '}').join(vars[k]);
      });
    }
    return s;
  }

  function currentLang() {
    return document.documentElement.getAttribute('lang') === 'en' ? 'en' : 'pt';
  }

  function num(v) { return Number(v || 0); }

  function compactViews(v, lang) {
    v = num(v);
    if (lang === 'en') {
      if (v >= 1e9) return (v / 1e9).toFixed(1).replace('.0', '') + 'B';
      if (v >= 1e6) return (v / 1e6).toFixed(1).replace('.0', '') + 'M';
      if (v >= 1e3) return (v / 1e3).toFixed(1).replace('.0', '') + 'K';
      return String(v);
    }
    if (v >= 1e9) return (v / 1e9).toFixed(1).replace('.0', '').replace('.', ',') + ' bi';
    if (v >= 1e6) return (v / 1e6).toFixed(1).replace('.0', '').replace('.', ',') + ' mi';
    if (v >= 1e3) return (v / 1e3).toFixed(1).replace('.0', '').replace('.', ',') + ' mil';
    return String(v);
  }

  function exactViews(v, lang) {
    v = num(v);
    return v.toLocaleString(lang === 'en' ? 'en-US' : 'pt-BR');
  }

  function timeAgo(iso, lang) {
    if (!iso) return '';
    var then = new Date(iso).getTime();
    if (isNaN(then)) return '';
    var diff = Math.floor((Date.now() - then) / 1000);
    if (diff < 60) return t('time.now');
    var m = Math.floor(diff / 60);
    if (m < 60) return t('time.min', { n: m });
    var h = Math.floor(m / 60);
    if (h < 24) return t('time.hour', { n: h });
    var d = Math.floor(h / 24);
    if (d === 1) return t('time.day', { n: d });
    if (d < 30) return t('time.days', { n: d });
    var mo = Math.floor(d / 30);
    if (mo === 1) return t('time.month', { n: mo });
    if (mo < 12) return t('time.months', { n: mo });
    var y = Math.floor(mo / 12);
    if (y === 1) return t('time.year', { n: y });
    return t('time.years', { n: y });
  }

  function fullDate(iso, lang) {
    if (!iso) return '—';
    var d = new Date(iso);
    if (isNaN(d.getTime())) return '—';
    if (lang === 'en') {
      return d.toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' });
    }
    return d.getDate() + ' de ' + MONTHS_PT[d.getMonth()] + ' de ' + d.getFullYear();
  }

  function duration(sec) {
    sec = num(sec);
    if (!sec) return '';
    var h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60), s = sec % 60;
    var pad = function (n) { return n < 10 ? '0' + n : String(n); };
    return h > 0 ? h + ':' + pad(m) + ':' + pad(s) : m + ':' + pad(s);
  }

  function parseVars(raw) {
    if (!raw) return null;
    try { return JSON.parse(raw); } catch (e) { return null; }
  }

  /* data-i18n-num="n=10;views=115524841;rx=1770" -> { n: '10', views: '115.524.841', ... } */
  function parseNums(raw) {
    if (!raw) return null;
    var locale = currentLang() === 'en' ? 'en-US' : 'pt-BR';
    var out = {};
    raw.split(';').forEach(function (pair) {
      var i = pair.indexOf('=');
      if (i < 1) return;
      var k = pair.slice(0, i).trim();
      var v = Number(pair.slice(i + 1));
      if (!k || isNaN(v)) return;
      out[k] = v.toLocaleString(locale);
    });
    return out;
  }

  /* ---------- i18n application ---------- */
  function applyI18n() {
    var lang = currentLang();
    document.documentElement.setAttribute('lang', lang);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      var vars = parseVars(el.getAttribute('data-i18n-vars'));
      var nums = parseNums(el.getAttribute('data-i18n-num'));
      if (nums) {
        vars = vars || {};
        Object.keys(nums).forEach(function (k) { vars[k] = nums[k]; });
      }
      var val = t(key, vars);
      if (el.getAttribute('data-i18n-html') === '1') {
        el.innerHTML = val;
      } else {
        if (el.dataset.ktDone === '1' && el.getAttribute('aria-label') === val) return;
        el.textContent = val;
      }
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      el.setAttribute('placeholder', t(el.getAttribute('data-i18n-placeholder')));
    });

    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });

    // numbers + relative time
    document.querySelectorAll('[data-views]').forEach(function (el) {
      var v = num(el.getAttribute('data-views'));
      var mode = el.getAttribute('data-views-mode') || 'compact';
      var text;
      if (mode === 'exact') text = exactViews(v, lang);
      else if (mode === 'compact') text = compactViews(v, lang);
      else text = v;
      var unit = el.getAttribute('data-views-unit');
      var unitTxt = unit ? t(unit) : '';
      el.textContent = unitTxt ? text + ' ' + unitTxt : text;
    });

    document.querySelectorAll('[data-ago]').forEach(function (el) {
      el.textContent = timeAgo(el.getAttribute('data-ago'), lang);
    });

    document.querySelectorAll('[data-date]').forEach(function (el) {
      el.textContent = fullDate(el.getAttribute('data-date'), lang);
    });

    document.querySelectorAll('[data-count-template]').forEach(function (el) {
      var key = el.getAttribute('data-count-template');
      var n = num(el.getAttribute('data-count'));
      el.textContent = t(key, { n: n });
    });

    var docKey = document.body.getAttribute('data-doc-title');
    if (docKey) document.title = t(docKey, { title: document.body.getAttribute('data-doc-title-arg') || '' });

    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.classList.toggle('is-active', b.getAttribute('data-lang') === lang);
    });

    // link de conta: mostra o nome quando ha sessao
    var acc = document.querySelector('.account-link');
    if (acc) {
      var u = window.MaphraAuth && window.MaphraAuth.user;
      acc.textContent = u ? (u.name || u.email.split('@')[0]) : t('nav.account');
      acc.setAttribute('href', u ? (u.nick ? '/' + u.nick : 'perfil.html') : 'conta.html');
    }
  }

  function setLang(lang) {
    var alvo = lang === 'pt' ? 'pt' : 'en';
    document.documentElement.setAttribute('lang', alvo);
    try { localStorage.setItem('maphra-lang-v2', alvo); } catch (e) {}
    applyI18n();
    document.dispatchEvent(new CustomEvent('langchange', { detail: { lang: alvo } }));
  }

  /* ---------- sessao (login do visitante) ---------- */
  function initAuth() {
    fetch('api/auth/me')
      .then(function (res) { return res.ok ? res.json() : null; })
      .then(function (data) {
        if (!data) return;
        window.MaphraAuth = { user: data.user || null, prefs: data.prefs || {} };
        applyI18n();
      })
      .catch(function () { /* sem API (hospedagem estatica): segue com o localStorage */ });
  }

  /* ---------- tema (thrash | gotico | cyberpunk) ---------- */
  var THEMES = ['thrash', 'goth', 'cyberpunk'];
  function normalizeTheme(theme) {
    if (theme === 'cyber') return 'cyberpunk';
    return THEMES.indexOf(theme) !== -1 ? theme : 'thrash';
  }
  function currentTheme() {
    return normalizeTheme(document.documentElement.getAttribute('data-theme'));
  }
  function setTheme(theme, opts) {
    var persist = !(opts && opts.persist === false);
    theme = normalizeTheme(theme);
    document.documentElement.setAttribute('data-theme', theme);
    if (persist) { try { localStorage.setItem('maphra-theme', theme); } catch (e) {} }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'cyberpunk' ? '#0a0518' : (theme === 'goth' ? '#060606' : '#000000'));
    document.querySelectorAll('.theme-toggle button').forEach(function (b) {
      var on = b.getAttribute('data-theme-btn') === theme;
      b.classList.toggle('is-active', on);
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
      b.setAttribute('title', on ? t('theme.aria') : '');
    });
    document.dispatchEvent(new CustomEvent('themechange', { detail: { theme: theme } }));
  }
  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem('maphra-theme'); } catch (e) {}
    setTheme(saved ? normalizeTheme(saved) : 'thrash');
    document.querySelectorAll('.theme-toggle button').forEach(function (b) {
      b.addEventListener('click', function () {
        var want = b.getAttribute('data-theme-btn');
        // no celular o controle mostra so o tema atual: o clique alterna entre os 3
        if (window.matchMedia && window.matchMedia('(max-width: 560px)').matches) {
          var idx = THEMES.indexOf(currentTheme());
          want = THEMES[(idx + 1) % THEMES.length];
        }
        setTheme(want);
      });
    });
  }

  /* ---------- tipografia dos titulos ---------- */
  function initFontPicker() {
    var picker = document.querySelector('.font-picker');
    if (!picker) return;
    var btn = picker.querySelector('[data-font-toggle]');
    var menu = picker.querySelector('[data-font-menu]');
    var options = Array.prototype.slice.call(picker.querySelectorAll('[data-font]'));
    if (!btn || !menu || !options.length) return;

    function defaultFontForTheme() {
      return currentTheme() === 'goth' ? 'Blackletter' : 'Brush King';
    }
    function applyFont(family) {
      if (family) {
        document.documentElement.style.setProperty('--font-title', '"' + family + '"');
      } else {
        document.documentElement.style.removeProperty('--font-title');
      }
      var activeFamily = family || defaultFontForTheme();
      options.forEach(function (b) {
        b.classList.toggle('is-active', b.getAttribute('data-font') === activeFamily);
      });
    }
    function openMenu(open) {
      menu.hidden = !open;
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
      picker.classList.toggle('is-open', open);
    }
    var saved = null;
    try { saved = localStorage.getItem('maphra-title-font'); } catch (e) {}
    applyFont(saved || null);

    document.addEventListener('themechange', function () {
      var cur = null;
      try { cur = localStorage.getItem('maphra-title-font'); } catch (e) {}
      if (!cur) applyFont(null);
    });

    btn.addEventListener('click', function () { openMenu(menu.hidden); });
    options.forEach(function (b) {
      b.addEventListener('click', function () {
        var family = b.getAttribute('data-font');
        applyFont(family);
        try { localStorage.setItem('maphra-title-font', family); } catch (e) {}
        openMenu(false);
      });
    });
    document.addEventListener('click', function (e) {
      if (!picker.contains(e.target)) openMenu(false);
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') openMenu(false);
    });
  }

  /* ---------- reveal on scroll ---------- */
  function initReveal() {
    var items = Array.prototype.slice.call(document.querySelectorAll('.reveal, .fade-up'));
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.03, rootMargin: '0px 0px 10% 0px' });
    items.forEach(function (el, i) {
      if (!el.style.getPropertyValue('--d')) {
        var stagger = Math.min(i % 8, 7) * 0.07;
        el.style.setProperty('--d', stagger.toFixed(2) + 's');
      }
      io.observe(el);
    });
  }

  /* ---------- count-up ---------- */
  function initCounters() {
    var nums = Array.prototype.slice.call(document.querySelectorAll('[data-count-to]'));
    if (!nums.length) return;
    var run = function (el) {
      var target = num(el.getAttribute('data-count-to'));
      var suffix = el.getAttribute('data-count-suffix') || '';
      var dur = 1500;
      var start = null;
      function frame(ts) {
        if (!start) start = ts;
        var p = Math.min((ts - start) / dur, 1);
        var eased = 1 - Math.pow(1 - p, 3);
        var v = Math.round(target * eased);
        el.textContent = suffix ? v + suffix : exactViews(v, currentLang());
        if (p < 1) requestAnimationFrame(frame);
        else el.textContent = suffix ? target + suffix : exactViews(target, currentLang());
      }
      requestAnimationFrame(frame);
    };
    if (!('IntersectionObserver' in window)) { nums.forEach(run); return; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { run(entry.target); io.unobserve(entry.target); }
      });
    }, { threshold: 0.4 });
    nums.forEach(function (el) { io.observe(el); });
  }

  /* ---------- inline embeds ---------- */
  function initEmbeds() {
    document.querySelectorAll('.rx__media, .sug__media').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var src = btn.getAttribute('data-embed');
        if (!src) return;
        var frame = document.createElement('div');
        frame.className = 'rx__frame';
        var ifr = document.createElement('iframe');
        ifr.src = src + '&autoplay=1';
        ifr.title = btn.getAttribute('aria-label') || 'reaction';
        ifr.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
        ifr.allowFullscreen = true;
        frame.appendChild(ifr);
        btn.innerHTML = '';
        btn.appendChild(frame);
      });
    });
  }

  /* ---------- filters ---------- */
  function initFilters() {
    document.querySelectorAll('[data-filter-for]').forEach(function (input) {
      var scope = document.getElementById(input.getAttribute('data-filter-for'));
      if (!scope) return;
      var items = Array.prototype.slice.call(scope.querySelectorAll('[data-searchable]'));
      var groups = Array.prototype.slice.call(scope.querySelectorAll('[data-group]'));
      var empty = document.querySelector('[data-empty-for="' + scope.id + '"]');
      input.addEventListener('input', function () {
        var q = input.value.trim().toLowerCase();
        var visible = 0;
        items.forEach(function (it) {
          var hay = (it.getAttribute('data-searchable') || '').toLowerCase();
          var ok = !q || hay.indexOf(q) !== -1;
          it.style.display = ok ? '' : 'none';
          if (ok) visible++;
        });
        groups.forEach(function (g) {
          var any = Array.prototype.some.call(g.querySelectorAll('[data-searchable]'), function (el) {
            return el.style.display !== 'none';
          });
          g.style.display = any ? '' : 'none';
        });
        if (empty) empty.style.display = visible ? 'none' : '';
      });
    });
  }

  /* ---------- kinetic typography (letter-by-letter reveal) ---------- */
  var prefersReducedMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var freezeTimeParam = (function () {
    try {
      var v = new URLSearchParams(window.location.search).get('t');
      return v !== null && !isNaN(parseFloat(v)) ? parseFloat(v) : null;
    } catch (e) { return null; }
  })();

  function splitKinetic(el, baseDelaySec) {
    if (!el) return;
    var text = (el.textContent || '').replace(/\s+/g, ' ').trim();
    if (!text) return;
    el.setAttribute('aria-label', text);
    if (prefersReducedMotion) return;

    var words = text.split(' ');
    var totalChars = text.replace(/\s+/g, '').length;
    var step = Math.min(0.028, Math.max(0.012, 0.68 / Math.max(totalChars, 1)));
    var base = typeof baseDelaySec === 'number' ? baseDelaySec : 0.08;
    var frag = document.createDocumentFragment();
    var idx = 0;

    words.forEach(function (word, wi) {
      var wordSpan = document.createElement('span');
      wordSpan.className = 'kt-word';
      wordSpan.setAttribute('aria-hidden', 'true');
      Array.from(word).forEach(function (ch) {
        var charSpan = document.createElement('span');
        charSpan.className = 'kt-char';
        charSpan.setAttribute('aria-hidden', 'true');
        charSpan.textContent = ch;
        var d = base + idx * step;
        charSpan.style.setProperty('--kt-d', d.toFixed(3) + 's');
        if (freezeTimeParam !== null) {
          charSpan.style.animationDelay = (d - freezeTimeParam).toFixed(3) + 's';
          charSpan.style.animationPlayState = 'paused';
        }
        wordSpan.appendChild(charSpan);
        idx++;
      });
      frag.appendChild(wordSpan);
      if (wi < words.length - 1) {
        var sp = document.createElement('span');
        sp.className = 'kt-space';
        sp.setAttribute('aria-hidden', 'true');
        sp.textContent = ' ';
        frag.appendChild(sp);
      }
    });

    el.textContent = '';
    el.appendChild(frag);
    el.dataset.ktDone = '1';
  }

  function applyFreezeHarness() {
    if (freezeTimeParam === null) return;
    var T = freezeTimeParam;
    document.querySelectorAll('.hero__logo img, .brand__logo img, .motion-item.is-shown').forEach(function (el) {
      var curDelay = parseFloat(getComputedStyle(el).animationDelay) || 0;
      el.style.animationDelay = (curDelay - T).toFixed(3) + 's';
      el.style.animationPlayState = 'paused';
    });
    window.__ready = true;
  }

  function initKineticTypography() {
    var heroSelectors = '.vision__title, .analysis__title, .sug-hero__title, .watch__title';
    var scrollSelectors = '.section__title .st-main, .count-hero__label > span, .sug__song';

    function runHeroSplits(delaySec) {
      document.querySelectorAll(heroSelectors).forEach(function (el) {
        splitKinetic(el, delaySec);
      });
      var carTitle = document.getElementById('carousel-title');
      if (carTitle && carTitle.textContent.trim()) {
        splitKinetic(carTitle, 0.24);
      }
    }

    function bindScrollSplits() {
      var els = Array.prototype.slice.call(document.querySelectorAll(scrollSelectors));
      if (!els.length) return;
      if (!('IntersectionObserver' in window) || prefersReducedMotion || freezeTimeParam !== null) {
        els.forEach(function (el) { splitKinetic(el, 0.12); });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            splitKinetic(entry.target, 0.04);
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.08, rootMargin: '0px 0px -4% 0px' });
      els.forEach(function (el) { io.observe(el); });
    }

    var startAfterFonts = function () {
      runHeroSplits(0.14);
      bindScrollSplits();
      applyFreezeHarness();
    };

    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(startAfterFonts);
    } else {
      startAfterFonts();
    }

    document.addEventListener('maphra:coverchange', function (e) {
      var carTitle = document.getElementById('carousel-title');
      if (!carTitle) return;
      if (e && e.detail && e.detail.title) carTitle.textContent = e.detail.title;
      splitKinetic(carTitle, 0.03);
    });

    document.addEventListener('langchange', function () {
      runHeroSplits(0.04);
      document.querySelectorAll(scrollSelectors).forEach(function (el) {
        if (el.dataset.ktDone) splitKinetic(el, 0.04);
      });
    });
  }

  /* ---------- staggered UI choreography (animation-principles) ---------- */
  function initMotionChoreography() {
    if (prefersReducedMotion) return;
    var groups = [
      { sel: '.hero__stats .stat, .analysis__stats .stat, .sug-hero__stats .stat', base: 0.34, step: 0.065, cap: 0.65, immediate: true },
      { sel: '.analysis__toc .analysis__toc-link', base: 0.44, step: 0.035, cap: 0.68, immediate: true },
      { sel: '.vision__bands .vision__band', base: 0.06, step: 0.075, cap: 0.45, immediate: false },
      { sel: '.sug-grid .sug', base: 0.04, step: 0.045, cap: 0.45, immediate: false },
      { sel: '.rx-grid .rx', base: 0.03, step: 0.038, cap: 0.42, immediate: false }
    ];

    groups.forEach(function (g) {
      var items = Array.prototype.slice.call(document.querySelectorAll(g.sel));
      if (!items.length) return;
      items.forEach(function (el, i) {
        el.classList.add('motion-item');
        var delay = g.base + Math.min((i % 9) * g.step, g.cap);
        el.style.setProperty('--m-d', delay.toFixed(3) + 's');
      });
      if (g.immediate || !('IntersectionObserver' in window) || freezeTimeParam !== null) {
        items.forEach(function (el) { el.classList.add('is-shown'); });
        return;
      }
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-shown');
            io.unobserve(entry.target);
          }
        });
      }, { threshold: 0.05, rootMargin: '0px 0px 8% 0px' });
      items.forEach(function (el) { io.observe(el); });
    });
  }

  /* ---------- boot ---------- */
  function boot() {
    var saved = null;
    try { saved = localStorage.getItem('maphra-lang-v2'); } catch (e) {}
    /* O site abre em INGLES por padrao. So volta para PT quando o visitante
     * escolhe PT no seletor do topo — mesma chave do app React, entao a
     * escolha vale nas paginas antigas e nas novas. */
    document.documentElement.setAttribute('lang', saved === 'pt' ? 'pt' : 'en');

    applyI18n();
    initTheme();
    initFontPicker();
    initAuth();
    initReveal();
    initMotionChoreography();
    initKineticTypography();
    initCounters();
    initEmbeds();
    initFilters();

    document.querySelectorAll('.lang-toggle button').forEach(function (b) {
      b.addEventListener('click', function () { setLang(b.getAttribute('data-lang')); });
    });

    // thumbnails fallback (maxres -> mqdefault)
    document.querySelectorAll('img[data-fallback]').forEach(function (img) {
      img.addEventListener('error', function () {
        if (img.dataset.fallbackUsed) return;
        img.dataset.fallbackUsed = '1';
        img.src = img.getAttribute('data-fallback');
      });
    });
  }

  window.MaphraUI = { applyI18n: applyI18n, setTheme: setTheme, setLang: setLang };

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();
