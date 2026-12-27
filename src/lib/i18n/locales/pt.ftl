# Made by AI, improvements welcome

# Shared / Navigation
skip-to-main = Ir para o conteúdo principal
nav-primary = Navegação principal
nav-create = Criar
nav-create-aria = Criar tag VAIL
nav-search = Explorar
nav-search-aria = Explorar o registro
nav-search-placeholder = Buscar por título ou tag VAIL (ex. Celeste, L0, I!*)
nav-a11y-aria = Opções de exibição e leitura
nav-lang-aria = Idioma: { $name }
opens-new-tab = (abre em uma nova aba)

# Accessibility menu
a11y-menu-title = Exibição e leitura
a11y-theme-label = Tema
a11y-theme-dark = Escuro
a11y-theme-light = Claro
a11y-theme-high-contrast = Alto contraste
a11y-scale-label = Tamanho do texto
a11y-font-label = Fonte de leitura
a11y-font-default = Padrão
a11y-font-hyperlegible = Hyperlegible
a11y-reset = Restaurar padrões

# Language menu
lang-menu-title = Idioma
lang-search-placeholder = Buscar idiomas...
lang-search-aria = Buscar idiomas da interface
lang-empty = Nenhum idioma encontrado

# Home page
site-description = VAIL é uma tag de acessibilidade curta e fácil de ler para jogos, software e coisas interativas.
home-lead = Uma tag de acessibilidade curta para jogos, software e coisas interativas. Uma tag VAIL mostra o que algo exige da sua visão, audição, controle físico e idioma.
home-example = Exemplo:
# Assembled inline next to the example tag as: ({home-example-hint} {home-browse-tags} / {home-create-own})
home-example-hint = clique para ver o que significa ou
home-example-aria = Inspecionar tag VAIL de exemplo { $tag }
home-browse-tags = explore as tags
home-create-own = crie a sua

home-demands = Exigências
pillar-vision = Visão
pillar-vision-desc = Quanta visão é necessária, de jogável sem enxergar até telas bem carregadas.
pillar-audio = Audição
pillar-audio-desc = Quanta audição é necessária, de usável sem som até pistas sonoras essenciais.
pillar-input = Entrada
pillar-input-desc = Quão rápidos ou complexos são os controles, além dos dispositivos aceitos.
pillar-language = Idioma
pillar-language-desc = Quão complexo é o idioma e quais idiomas estão incluídos.

home-scale = Escala
tier-0-label = Não necessário
tier-0-symbol-sr = Símbolo 0:
tier-0-desc = Não é preciso para a experiência completa; nada se perde sem isso (ex. `A0` silencioso ou totalmente legendado, `L0` sem palavras).
tier-1-label = Opcional
tier-1-symbol-sr = Símbolo 1:
tier-1-desc = Acrescenta significado, clima ou sensação, mas funciona por completo sem isso (ex. música em `A1`, visuais em `V1`).
tier-low-label = Baixo
tier-low-symbol-sr = Símbolo - (hífen):
tier-low-desc = Exigência bem leve: interface grande, ritmo calmo ou textos curtos e simples.
tier-std-label = Padrão
tier-std-symbol-sr = Vazio (sem símbolo):
tier-std-desc = Exigências normais do dia a dia para software ou jogos.
tier-heavy-label = Alto
tier-heavy-symbol-sr = Símbolo ! (ponto de exclamação):
tier-heavy-desc = Alta exigência: tempos rígidos, pistas sonoras obrigatórias, interface minúscula ou linguagem pesada.
tier-assisted-label = Assistido
tier-assisted-symbol-sr = Símbolo * (asterisco):
tier-assisted-desc = Adicione a qualquer nível quando houver opções de acessibilidade integradas.

home-devices-title = Códigos de dispositivos de entrada
home-devices-note = Juntos = E (`mk`), barra = OU (`m/t`).
home-lang-codes-title = Códigos de idioma
home-lang-codes-note = Códigos de idioma de duas letras seguem o nível `L`.
home-lang-code-0 = Sem palavras (sem código)
home-lang-code-1-3 = Códigos unidos com `/` (ex. `Len/de`)
home-lang-code-4-plus = Total entre parênteses (ex. `L(12)`)

# Input devices
device-m = Mouse
device-k = Teclado
device-t = Toque
device-p = Caneta
device-g = Controle
device-w = Volante
device-w-full = Volante de corrida
device-n = Movimento
device-b = Corpo
device-c = Câmera
device-v = Voz
device-s = Acionador
device-s-full = Acionador adaptativo
device-o = Outro
device-o-full = Outra entrada

# Tag explainer & parser
explainer-no-tag = Nenhuma tag VAIL informada
explainer-hint-default = Coloque a tag VAIL depois de `#` na URL.
explainer-invalid-title = Tag VAIL inválida
explainer-expected-format = Formato esperado: V[nível][*]:A[nível][*]:I[nível][*][dispositivos]:L[nível][*][idiomas]
explainer-read-overview = Ler o resumo do VAIL
tag-aria = Tag VAIL { $tag }

error-empty-tag = Tag VAIL vazia.
error-slot-count = Eram esperadas 4 partes separadas por dois-pontos (V:A:I:L), encontradas { $count }.
error-invalid-input-tier = Entrada (I) não pode usar 0 ou 1; sempre é preciso alguma entrada.
error-invalid-syntax = Uma ou mais partes não seguem o formato VAIL.

subject = { $categoryType ->
    [g] Este jogo
    [s] Este software
    [w] Este site
    [v] Este serviço
    [e] Esta experiência
   *[t] Esta coisa
}
subject-mid = { $categoryType ->
    [g] este jogo
    [s] este software
    [w] este site
    [v] este serviço
    [e] esta experiência
   *[t] esta coisa
}

desc-v-0 = { $subject } não precisa de visão alguma. Pessoas cegas podem usar e conversar sobre tudo nele.
desc-v-1 = { $subject } tem visuais que trazem significado ou sensação, mas funciona por completo sem enxergar.
desc-v-low = { $subject } precisa apenas de visão básica, com formas grandes, alto contraste e interface simples.
desc-v-std = { $subject } usa visão normal para menus, textos e pistas visuais comuns.
desc-v-heavy = { $subject } exige muita visão, como interface minúscula, pistas apenas por cor ou telas carregadas.

desc-a-0 = { $subject } não precisa de som algum. Pessoas surdas podem usar e conversar sobre tudo nele.
desc-a-1 = { $subject } tem som que traz significado ou sensação, mas funciona por completo sem ouvir.
desc-a-low = { $subject } precisa apenas de percepção básica de som.
desc-a-std = { $subject } usa audição normal para falas e pistas sonoras comuns.
desc-a-heavy = { $subject } exige boa audição, como acompanhar ritmo ou perceber a direção do som.

desc-i-low = { $subject } usa ações calmas e simples.
desc-i-std = { $subject } usa velocidade normal e controles do dia a dia.
desc-i-heavy = { $subject } exige reflexos rápidos, tempos rígidos ou controles intensos.

desc-l-0 = { $subject } não tem palavras em lugar algum.
desc-l-1 = { $subject } tem palavras, mas funciona usando apenas ícones e imagens.
desc-l-low = { $subject } usa apenas palavras simples, rótulos curtos e indicações claras.
desc-l-std = { $subject } usa linguagem normal para menus e diálogos comuns.
desc-l-heavy = { $subject } usa linguagem pesada, como textos longos, trocadilhos ou fala rápida.

assisted-v = Inclui opções de visão como modos para daltonismo ou interface redimensionável.
assisted-a = Inclui opções de som como legendas ou controles de volume separados.
assisted-i = Inclui opções de controle como teclas personalizáveis ou modos de assistência.
assisted-l = Inclui opções de idioma como fontes para dislexia ou linguagem simples.

extra-accepted-input = Entrada aceita: { $methods }.
extra-or = ou
extra-no-lang = Sem palavras escritas ou faladas.
extra-lang-count = Compatível com { $count } idiomas.
extra-lang-list = { $count ->
    [one] Idioma compatível
   *[other] Idiomas compatíveis
}: { $list }.

# Browse page
search-title = Explorar o registro - VAIL
search-empty-title = Nenhuma entrada encontrada
search-empty-body = Não encontrou o que precisa?
search-empty-cta = Adicione você mesmo
search-inspect-tag = Inspecionar tag VAIL
search-pagination = Paginação
search-prev = Anterior
search-next = Próxima
search-page-of = Página { $current } de { $total }
search-status = Mostrando { $shown } de { $total } { $total ->
    [one] entrada
   *[other] entradas
}, página { $current } de { $totalPages }.
search-status-empty = Nenhuma entrada encontrada.

# Quiz page
quiz-title = Criar uma tag VAIL - VAIL
quiz-step-status = Passo { $current } de { $total }
quiz-cat-heading = Para que é isto?
quiz-cat-game = Jogo
quiz-cat-game-desc = Videogame ou jogo interativo
quiz-cat-software = Software
quiz-cat-software-desc = Aplicativo, ferramenta ou programa
quiz-cat-website = Site
quiz-cat-website-desc = Página web ou loja online
quiz-cat-service = Serviço
quiz-cat-service-desc = Banco, reservas, transporte ou suporte
quiz-cat-experience = Experiência
quiz-cat-experience-desc = RV/RA, escape room ou museu
quiz-cat-thing = Coisa
quiz-cat-thing-desc = Aparelho, máquina de bilhetes ou outra coisa

quiz-v-tier-heading = De quanta visão { $subject-mid } precisa?
quiz-v-assisted-heading = { $subject } inclui opções de visão?
quiz-v-assisted-yes-desc = Modos para daltonismo, interface redimensionável, alto contraste ou narração de tela
quiz-v-assisted-no-desc = Sem opções de visão integradas

quiz-a-tier-heading = De quanta audição { $subject-mid } precisa?
quiz-a-assisted-heading = { $subject } inclui opções de som?
quiz-a-assisted-yes-desc = Legendas, avisos visuais de som ou volumes separados
quiz-a-assisted-no-desc = Sem opções de som integradas

quiz-i-tier-heading = Quão exigentes são os controles e o ritmo de { $subject-mid }?
quiz-i-tier-note = Sempre é preciso alguma entrada, então `0` e `1` não se aplicam.
quiz-i-assisted-heading = { $subject } inclui opções de controle?
quiz-i-assisted-yes-desc = Teclas personalizáveis, alternar em vez de segurar, ajuste de velocidade ou assistências
quiz-i-assisted-no-desc = Sem opções de controle integradas
quiz-i-methods-heading = Quais dispositivos de entrada são compatíveis?
quiz-i-methods-placeholder = ex. Mouse + Teclado, Toque
quiz-i-methods-group = Opção de entrada { $index }
quiz-i-methods-remove = Remover opção de entrada
quiz-i-methods-add = + Adicionar outra opção de entrada

quiz-l-tier-heading = Quão complexo é o idioma em { $subject-mid }?
quiz-l-assisted-heading = { $subject } inclui opções de idioma?
quiz-l-assisted-yes-desc = Fontes para dislexia, linguagem simples ou guias de palavras
quiz-l-assisted-no-desc = Sem opções de idioma integradas
quiz-l-count-heading = Quantos idiomas { $subject-mid } tem?
quiz-l-count-aria = Número de idiomas compatíveis
quiz-l-count-error = Digite um número inteiro a partir de 1.
quiz-l-count-note = Escrito como `({ $count })`.
quiz-l-codes-heading = { $count ->
    [one] Qual idioma
   *[other] Quais idiomas
} { $subject-mid } tem?
quiz-l-search-placeholder = Buscar idiomas (ex. Português, ja, Espanhol)
quiz-l-search-aria = Buscar idiomas
quiz-l-selected-count = { $selected } / { $total } selecionados
quiz-l-empty = Nenhum idioma corresponde a "{ $query }".

quiz-yes = Sim
quiz-no = Não
quiz-result-heading = Sua tag VAIL está pronta
quiz-open-explainer = Abrir no explicador
quiz-snippet-url = Link do explicador
quiz-snippet-tag = Tag simples
quiz-copy = Copiar
quiz-copied = Copiado!
quiz-back = Voltar
quiz-start-over = Recomeçar
quiz-continue = Continuar
quiz-finish = Concluir
quiz-add-to-registry = Adicionar ao registro

# Registry item & trait pages
item-meta-desc = Tag de acessibilidade VAIL de { $title } ({ $category }): { $vail }.
item-edit-entry = Editar no GitHub
item-like-this-g = Jogos parecidos
item-like-this-s = Softwares parecidos
item-like-this-w = Sites parecidos
item-like-this-v = Serviços parecidos
item-like-this-e = Experiências parecidas
item-like-this-t = Coisas parecidas

trait-across-categories = Em todas as categorias ({ $count })
trait-no-vision = Sem necessidade de visão
trait-optional-vision = Visão opcional
trait-low-vision = Baixa exigência visual
trait-assisted-vision = Opções de visão
trait-heavy-vision = Alta exigência visual
trait-no-audio = Sem necessidade de som
trait-optional-audio = Audição opcional
trait-low-audio = Baixa exigência auditiva
trait-assisted-audio = Opções de som
trait-heavy-audio = Alta exigência auditiva
trait-low-input = Baixa exigência de controle
trait-assisted-input = Opções de controle
trait-heavy-input = Alta exigência de controle
trait-no-language = Sem idioma
trait-optional-language = Idioma opcional
trait-low-language = Idioma básico
trait-assisted-language = Opções de idioma
trait-heavy-language = Alta exigência de idioma

# Submit page
submit-title = Adicionar ao registro
submit-lead = Adicione uma linha ao registry.csv no GitHub e abra um pull request.
submit-open-github = Editar registry.csv no GitHub
