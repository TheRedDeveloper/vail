var e=`# Made by AI, improvements welcome\r
\r
# Shared / Navigation\r
skip-to-main = Ir para o conteúdo principal\r
nav-primary = Navegação principal\r
nav-create = Criar\r
nav-create-aria = Criar tag VAIL\r
nav-search = Explorar\r
nav-search-aria = Explorar o registro\r
nav-search-placeholder = Buscar por título ou tag VAIL (ex. Celeste, L0, I!*)\r
nav-a11y-aria = Opções de exibição e leitura\r
nav-lang-aria = Idioma: { $name }\r
opens-new-tab = (abre em uma nova aba)\r
\r
# Accessibility menu\r
a11y-menu-title = Exibição e leitura\r
a11y-theme-label = Tema\r
a11y-theme-dark = Escuro\r
a11y-theme-light = Claro\r
a11y-theme-high-contrast = Alto contraste\r
a11y-scale-label = Tamanho do texto\r
a11y-font-label = Fonte de leitura\r
a11y-font-default = Padrão\r
a11y-font-hyperlegible = Hyperlegible\r
a11y-reset = Restaurar padrões\r
\r
# Language menu\r
lang-menu-title = Idioma\r
lang-search-placeholder = Buscar idiomas...\r
lang-search-aria = Buscar idiomas da interface\r
lang-empty = Nenhum idioma encontrado\r
\r
# Home page\r
site-description = VAIL é uma tag de acessibilidade curta e fácil de ler para jogos, software e coisas interativas.\r
home-lead = Uma tag de acessibilidade curta para jogos, software e coisas interativas. Uma tag VAIL mostra o que algo exige da sua visão, audição, controle físico e idioma.\r
home-example = Exemplo:\r
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})\r
home-example-hint = clique para ver o que significa ou\r
home-example-aria = Inspecionar tag VAIL de exemplo { $tag }\r
home-browse-tags = explore as tags\r
home-create-own = crie a sua\r
\r
home-demands = Exigências\r
pillar-vision = Visão\r
pillar-vision-desc = Quanta visão é necessária, de jogável sem enxergar até telas bem carregadas.\r
pillar-audio = Audição\r
pillar-audio-desc = Quanta audição é necessária, de usável sem som até pistas sonoras essenciais.\r
pillar-input = Entrada\r
pillar-input-desc = Quão rápidos ou complexos são os controles, além dos dispositivos aceitos.\r
pillar-language = Idioma\r
pillar-language-desc = Quão complexo é o idioma e quais idiomas estão incluídos.\r
\r
home-scale = Escala\r
tier-0-label = Não necessário\r
tier-0-symbol-sr = Símbolo 0:\r
tier-0-desc = Não é preciso para a experiência completa; nada se perde sem isso (ex. \`A0\` silencioso ou totalmente legendado, \`L0\` sem palavras).\r
tier-1-label = Opcional\r
tier-1-symbol-sr = Símbolo 1:\r
tier-1-desc = Acrescenta significado, clima ou sensação, mas funciona por completo sem isso (ex. música em \`A1\`, visuais em \`V1\`).\r
tier-low-label = Baixo\r
tier-low-symbol-sr = Símbolo - (hífen):\r
tier-low-desc = Exigência bem leve: interface grande, ritmo calmo ou textos curtos e simples.\r
tier-std-label = Padrão\r
tier-std-symbol-sr = Vazio (sem símbolo):\r
tier-std-desc = Exigências normais do dia a dia para software ou jogos.\r
tier-heavy-label = Alto\r
tier-heavy-symbol-sr = Símbolo ! (ponto de exclamação):\r
tier-heavy-desc = Alta exigência: tempos rígidos, pistas sonoras obrigatórias, interface minúscula ou linguagem pesada.\r
tier-assisted-label = Assistido\r
tier-assisted-symbol-sr = Símbolo * (asterisco):\r
tier-assisted-desc = Adicione a qualquer nível quando houver opções de acessibilidade integradas.\r
\r
home-devices-title = Códigos de dispositivos de entrada\r
home-devices-note = Juntos = E (\`mk\`), barra = OU (\`m/t\`).\r
home-lang-codes-title = Códigos de idioma\r
home-lang-codes-note = Códigos de idioma de duas letras seguem o nível \`L\`.\r
home-lang-code-0 = Sem palavras (sem código)\r
home-lang-code-1-3 = Códigos unidos com \`/\` (ex. \`Len/de\`)\r
home-lang-code-4-plus = Total entre parênteses (ex. \`L(12)\`)\r
\r
# Input devices\r
device-m = Mouse\r
device-k = Teclado\r
device-t = Toque\r
device-p = Caneta\r
device-g = Controle\r
device-w = Volante\r
device-w-full = Volante de corrida\r
device-n = Movimento\r
device-b = Corpo\r
device-c = Câmera\r
device-v = Voz\r
device-s = Acionador\r
device-s-full = Acionador adaptativo\r
device-o = Outro\r
device-o-full = Outra entrada\r
\r
# Tag explainer & parser\r
explainer-no-tag = Nenhuma tag VAIL informada\r
explainer-hint-default = Coloque a tag VAIL depois de \`#\` na URL.\r
explainer-invalid-title = Tag VAIL inválida\r
explainer-expected-format = Formato esperado: V[nível][*]:A[nível][*]:I[nível][*][dispositivos]:L[nível][*][idiomas]\r
explainer-read-overview = Ler o resumo do VAIL\r
tag-aria = Tag VAIL { $tag }\r
\r
error-empty-tag = Tag VAIL vazia.\r
error-slot-count = Eram esperadas 4 partes separadas por dois-pontos (V:A:I:L), encontradas { $count }.\r
error-invalid-input-tier = Entrada (I) não pode usar 0 ou 1; sempre é preciso alguma entrada.\r
error-invalid-syntax = Uma ou mais partes não seguem o formato VAIL.\r
\r
subject = { $categoryType ->\r
    [g] Este jogo\r
    [s] Este software\r
    [w] Este site\r
    [v] Este serviço\r
    [e] Esta experiência\r
   *[t] Esta coisa\r
}\r
subject-mid = { $categoryType ->\r
    [g] este jogo\r
    [s] este software\r
    [w] este site\r
    [v] este serviço\r
    [e] esta experiência\r
   *[t] esta coisa\r
}\r
\r
desc-v-0 = { $subject } não precisa de visão alguma. Pessoas cegas podem usar e conversar sobre tudo nele.\r
desc-v-1 = { $subject } tem visuais que trazem significado ou sensação, mas funciona por completo sem enxergar.\r
desc-v-low = { $subject } precisa apenas de visão básica, com formas grandes, alto contraste e interface simples.\r
desc-v-std = { $subject } usa visão normal para menus, textos e pistas visuais comuns.\r
desc-v-heavy = { $subject } exige muita visão, como interface minúscula, pistas apenas por cor ou telas carregadas.\r
\r
desc-a-0 = { $subject } não precisa de som algum. Pessoas surdas podem usar e conversar sobre tudo nele.\r
desc-a-1 = { $subject } tem som que traz significado ou sensação, mas funciona por completo sem ouvir.\r
desc-a-low = { $subject } precisa apenas de percepção básica de som.\r
desc-a-std = { $subject } usa audição normal para falas e pistas sonoras comuns.\r
desc-a-heavy = { $subject } exige boa audição, como acompanhar ritmo ou perceber a direção do som.\r
\r
desc-i-low = { $subject } usa ações calmas e simples.\r
desc-i-std = { $subject } usa velocidade normal e controles do dia a dia.\r
desc-i-heavy = { $subject } exige reflexos rápidos, tempos rígidos ou controles intensos.\r
\r
desc-l-0 = { $subject } não tem palavras em lugar algum.\r
desc-l-1 = { $subject } tem palavras, mas funciona usando apenas ícones e imagens.\r
desc-l-low = { $subject } usa apenas palavras simples, rótulos curtos e indicações claras.\r
desc-l-std = { $subject } usa linguagem normal para menus e diálogos comuns.\r
desc-l-heavy = { $subject } usa linguagem pesada, como textos longos, trocadilhos ou fala rápida.\r
\r
assisted-v = Inclui opções de visão como modos para daltonismo ou interface redimensionável.\r
assisted-a = Inclui opções de som como legendas ou controles de volume separados.\r
assisted-i = Inclui opções de controle como teclas personalizáveis ou modos de assistência.\r
assisted-l = Inclui opções de idioma como fontes para dislexia ou linguagem simples.\r
\r
extra-accepted-input = Entrada aceita: { $methods }.\r
extra-or = ou\r
extra-no-lang = Sem palavras escritas ou faladas.\r
extra-lang-count = Compatível com { $count } idiomas.\r
extra-lang-list = { $count ->\r
    [one] Idioma compatível\r
   *[other] Idiomas compatíveis\r
}: { $list }.\r
\r
# Browse page\r
search-title = Explorar o registro - VAIL\r
search-empty-title = Nenhuma entrada encontrada\r
search-empty-body = Não encontrou o que precisa?\r
search-empty-cta = Adicione você mesmo\r
search-inspect-tag = Inspecionar tag VAIL\r
search-pagination = Paginação\r
search-prev = Anterior\r
search-next = Próxima\r
search-page-of = Página { $current } de { $total }\r
search-status = Mostrando { $shown } de { $total } { $total ->\r
    [one] entrada\r
   *[other] entradas\r
}, página { $current } de { $totalPages }.\r
search-status-empty = Nenhuma entrada encontrada.\r
\r
# Quiz page\r
quiz-title = Criar uma tag VAIL - VAIL\r
quiz-step-status = Passo { $current } de { $total }\r
quiz-cat-heading = Para que é isto?\r
quiz-cat-game = Jogo\r
quiz-cat-game-desc = Videogame ou jogo interativo\r
quiz-cat-software = Software\r
quiz-cat-software-desc = Aplicativo, ferramenta ou programa\r
quiz-cat-website = Site\r
quiz-cat-website-desc = Página web ou loja online\r
quiz-cat-service = Serviço\r
quiz-cat-service-desc = Banco, reservas, transporte ou suporte\r
quiz-cat-experience = Experiência\r
quiz-cat-experience-desc = RV/RA, escape room ou museu\r
quiz-cat-thing = Coisa\r
quiz-cat-thing-desc = Aparelho, máquina de bilhetes ou outra coisa\r
\r
quiz-v-tier-heading = De quanta visão { $subject-mid } precisa?\r
quiz-v-assisted-heading = { $subject } inclui opções de visão?\r
quiz-v-assisted-yes-desc = Modos para daltonismo, interface redimensionável, alto contraste ou narração de tela\r
quiz-v-assisted-no-desc = Sem opções de visão integradas\r
\r
quiz-a-tier-heading = De quanta audição { $subject-mid } precisa?\r
quiz-a-assisted-heading = { $subject } inclui opções de som?\r
quiz-a-assisted-yes-desc = Legendas, avisos visuais de som ou volumes separados\r
quiz-a-assisted-no-desc = Sem opções de som integradas\r
\r
quiz-i-tier-heading = Quão exigentes são os controles e o ritmo de { $subject-mid }?\r
quiz-i-tier-note = Sempre é preciso alguma entrada, então \`0\` e \`1\` não se aplicam.\r
quiz-i-assisted-heading = { $subject } inclui opções de controle?\r
quiz-i-assisted-yes-desc = Teclas personalizáveis, alternar em vez de segurar, ajuste de velocidade ou assistências\r
quiz-i-assisted-no-desc = Sem opções de controle integradas\r
quiz-i-methods-heading = Quais dispositivos de entrada são compatíveis?\r
quiz-i-methods-placeholder = ex. Mouse + Teclado, Toque\r
quiz-i-methods-group = Opção de entrada { $index }\r
quiz-i-methods-remove = Remover opção de entrada\r
quiz-i-methods-add = + Adicionar outra opção de entrada\r
\r
quiz-l-tier-heading = Quão complexo é o idioma em { $subject-mid }?\r
quiz-l-assisted-heading = { $subject } inclui opções de idioma?\r
quiz-l-assisted-yes-desc = Fontes para dislexia, linguagem simples ou guias de palavras\r
quiz-l-assisted-no-desc = Sem opções de idioma integradas\r
quiz-l-count-heading = Quantos idiomas { $subject-mid } tem?\r
quiz-l-count-aria = Número de idiomas compatíveis\r
quiz-l-count-error = Digite um número inteiro a partir de 1.\r
quiz-l-count-note = Escrito como \`({ $count })\`.\r
quiz-l-codes-heading = { $count ->\r
    [one] Qual idioma\r
   *[other] Quais idiomas\r
} { $subject-mid } tem?\r
quiz-l-search-placeholder = Buscar idiomas (ex. Português, ja, Espanhol)\r
quiz-l-search-aria = Buscar idiomas\r
quiz-l-selected-count = { $selected } / { $total } selecionados\r
quiz-l-empty = Nenhum idioma corresponde a "{ $query }".\r
\r
quiz-yes = Sim\r
quiz-no = Não\r
quiz-result-heading = Sua tag VAIL está pronta\r
quiz-open-explainer = Abrir no explicador\r
quiz-snippet-url = Link do explicador\r
quiz-snippet-tag = Tag simples\r
quiz-copy = Copiar\r
quiz-copied = Copiado!\r
quiz-back = Voltar\r
quiz-start-over = Recomeçar\r
quiz-continue = Continuar\r
quiz-finish = Concluir\r
quiz-add-to-registry = Adicionar ao registro\r
\r
# Registry item & trait pages\r
item-meta-desc = Tag de acessibilidade VAIL de { $title } ({ $category }): { $vail }.\r
item-edit-entry = Editar no GitHub\r
item-like-this-g = Jogos parecidos\r
item-like-this-s = Softwares parecidos\r
item-like-this-w = Sites parecidos\r
item-like-this-v = Serviços parecidos\r
item-like-this-e = Experiências parecidas\r
item-like-this-t = Coisas parecidas\r
\r
trait-across-categories = Em todas as categorias ({ $count })\r
trait-no-vision = Sem necessidade de visão\r
trait-optional-vision = Visão opcional\r
trait-low-vision = Baixa exigência visual\r
trait-assisted-vision = Opções de visão\r
trait-heavy-vision = Alta exigência visual\r
trait-no-audio = Sem necessidade de som\r
trait-optional-audio = Audição opcional\r
trait-low-audio = Baixa exigência auditiva\r
trait-assisted-audio = Opções de som\r
trait-heavy-audio = Alta exigência auditiva\r
trait-low-input = Baixa exigência de controle\r
trait-assisted-input = Opções de controle\r
trait-heavy-input = Alta exigência de controle\r
trait-no-language = Sem idioma\r
trait-optional-language = Idioma opcional\r
trait-low-language = Idioma básico\r
trait-assisted-language = Opções de idioma\r
trait-heavy-language = Alta exigência de idioma\r
\r
# Submit page\r
submit-title = Adicionar ao registro\r
submit-lead = Adicione uma linha ao registry.csv no GitHub e abra um pull request.\r
submit-open-github = Editar registry.csv no GitHub\r
`;export{e as default};