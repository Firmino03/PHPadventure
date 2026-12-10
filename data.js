// PHPadventure — banco de perguntas
// Cada pergunta tem: question, options[2 a 5], correct (índice), curiosity (explicação)

const TOPICS = [
  { id: "mvc", label: "MVC", icon: "🗺️", video: "jyTNhT67ZyY" },
  { id: "frameworks", label: "Frameworks", icon: "🧰", video: "2zqzzTnfa0E" },
  { id: "migrations", label: "Migrations", icon: "🪵", video: "HRw1Dcxxu2k" },
  { id: "models", label: "Models", icon: "🌾", video: "DzCCYdRdV30" },
  { id: "eloquent", label: "ORM Eloquent", icon: "🐘", video: "snOXxJa31GI" },
  { id: "seeders", label: "Seeders & Factories", icon: "🌱", video: "4oxjaQCJRaA" },
  { id: "controllers", label: "Controllers", icon: "🎣", video: null },
  { id: "blade", label: "Views & Blade", icon: "🏡", video: "HOv9CqqAZk0" },
  { id: "auth", label: "Autenticação", icon: "🔐", video: null },
  { id: "storage", label: "Storage", icon: "🗂️", video: null },
  { id: "apis", label: "APIs", icon: "🔌", video: "vGuqKIRWosk" },
  { id: "transacoes", label: "Transações", icon: "🔁", video: null },
];

// Guia de estudo mostrado antes do quiz de cada trilha.
// Campos: intro (o que é), analogy (comparação do dia a dia), concepts (termos-chave),
// example (cenário), snippets (código de exemplo), pitfalls (pegadinhas), benefits.
const raw = String.raw;

const GUIDES = {
  mvc: {
    intro:
      "MVC (Model-View-Controller) é um padrão de arquitetura que divide a aplicação em três responsabilidades: o Model cuida dos dados e das regras de negócio, a View cuida do que o usuário enxerga e o Controller recebe a requisição, coordena as outras duas partes e devolve a resposta. Sem essa divisão, é comum acabar com HTML, SQL e regras misturados no mesmo arquivo — o que dificulta corrigir e evoluir o sistema.",
    analogy:
      "Pense numa biblioteca: o Controller é o atendente do balcão (recebe o pedido e decide o que fazer), o Model é o acervo com as regras da casa (sabe quais livros existem e calcula a multa por atraso) e a View é o comprovante ou a tela que mostra o resultado para o leitor.",
    concepts: [
      { t: "Model", d: "Representa os dados e as regras de negócio. No exemplo da biblioteca, é ele quem calcula a multa e sabe buscar os livros no banco." },
      { t: "View", d: "É a apresentação: monta o HTML que o usuário vê. Não deve tomar decisões de negócio nem consultar o banco." },
      { t: "Controller", d: "Recebe a solicitação, chama o Model e escolhe qual View devolver. No Laravel, cada URL é ligada a um método de Controller pelas rotas." },
      { t: "Cliente-servidor ≠ MVC", d: "Cliente-servidor descreve quem pede e quem responde (navegador e servidor). MVC descreve como organizar o código dentro da aplicação. São conceitos diferentes e podem ser usados juntos." },
      { t: "Camadas ≠ servidores", d: "Uma arquitetura em camadas é uma separação lógica do código. Não é preciso um servidor para cada camada: as três podem rodar no mesmo servidor." },
      { t: "Web e mobile", d: "Como a regra de negócio fica no Model e no Controller, o mesmo back-end pode devolver uma View (HTML) para o site e JSON para um aplicativo mobile." },
    ],
    example:
      "Fluxo de uma listagem de livros: o navegador pede /books → a rota chama o BookController → o Controller pede os livros ao Model → o Model busca no banco → o Controller entrega os dados para a View → a View monta o HTML → o navegador exibe a página.",
    snippets: [
      {
        file: "routes/web.php + BookController.php",
        code: raw`// A rota liga a URL ao método do Controller
Route::get('/books', [BookController::class, 'index']);

class BookController extends Controller
{
    public function index()
    {
        // Controller pede os dados ao Model...
        $books = Book::orderBy('title')->get();

        // ...e entrega para a View
        return view('books.index', ['books' => $books]);
    }
}`,
      },
      {
        file: "resources/views/books/index.blade.php",
        code: raw`{{-- A View só mostra os dados que recebeu --}}
@foreach ($books as $book)
    <li>{{ $book->title }}</li>
@endforeach`,
      },
    ],
    pitfalls: [
      "MVC não garante código perfeito sozinho: um Controller “gordo”, com regra de negócio e consultas dentro, quebra a separação mesmo usando o padrão.",
      "Cliente-servidor e MVC não são sinônimos: um trata da comunicação, o outro da organização do código.",
      "Camadas não precisam estar em servidores diferentes.",
    ],
    benefits: [
      "Cada camada evolui de forma independente, sem bagunçar as outras",
      "Fica mais fácil de testar, corrigir e dar manutenção",
      "Facilita o trabalho em equipe, já que cada parte pode ser desenvolvida em paralelo",
      "O mesmo back-end atende site e aplicativo, trocando apenas o formato da resposta",
    ],
  },

  frameworks: {
    intro:
      "Um framework é uma base de código pronta e organizada que resolve problemas comuns a quase todo sistema — rotas, acesso ao banco, autenticação, validação, segurança — para você não reescrever isso a cada projeto. O Laravel é um framework feito em PHP: usar Laravel não significa deixar de programar em PHP, e sim programar em PHP seguindo uma estrutura pronta.",
    analogy:
      "Uma biblioteca (de código) é uma caixa de ferramentas: você decide quando pegar cada ferramenta. Um framework é a planta de uma casa com a estrutura já erguida: ele define onde ficam as paredes e você preenche os cômodos com a lógica do seu sistema.",
    concepts: [
      { t: "Biblioteca × framework", d: "Na biblioteca, o seu código chama a biblioteca quando quiser. No framework, é ele quem organiza o fluxo e chama o seu código nos pontos certos (a chamada “inversão de controle”)." },
      { t: "Convenções", d: "O Laravel espera nomes padronizados: Model Book ↔ tabela books, BookController, views em books/. Seguindo as convenções, você escreve menos configuração." },
      { t: "Ferramentas embutidas", d: "Roteamento, Eloquent (ORM), Blade (templates), validação, autenticação, migrations, filas e testes já vêm integrados." },
      { t: "Artisan", d: "É a linha de comando do Laravel. Gera arquivos prontos (make:model, make:controller...) e executa tarefas (migrate, db:seed...)." },
      { t: "Composer", d: "Gerenciador de pacotes do PHP. É por ele que o Laravel e as bibliotecas extras são instalados e atualizados." },
    ],
    example:
      "Para criar o módulo de livros da biblioteca, um único comando do Artisan gera o Model, a migration, a factory, o seeder e o controller já no lugar certo. Você só preenche a lógica.",
    snippets: [
      {
        file: "terminal",
        code: raw`# -m migration, -f factory, -s seeder, -c controller
php artisan make:model Book -mfsc

# Vê todas as rotas registradas na aplicação
php artisan route:list`,
      },
    ],
    pitfalls: [
      "Usar Laravel não tira você do PHP: o código continua sendo PHP.",
      "Convenções economizam trabalho, mas só funcionam se você conhece os nomes esperados. Fugir do padrão exige configuração extra.",
      "Framework também tem curva de aprendizado: entender o que acontece “por trás” evita depender de mágica.",
    ],
    benefits: [
      "Desenvolvimento mais rápido, com menos código repetido",
      "Estrutura padronizada, mais fácil de entender entre projetos diferentes",
      "Segurança básica já embutida contra ataques comuns (SQL Injection, XSS e CSRF)",
      "Comunidade grande — fácil achar exemplos e tirar dúvidas",
    ],
  },

  migrations: {
    intro:
      "Migrations são arquivos PHP que descrevem, passo a passo, as mudanças na estrutura do banco (criar tabela, adicionar coluna, criar chave estrangeira). Funcionam como um controle de versão para o banco: cada arquivo tem um método up(), que aplica a mudança, e um down(), que a desfaz. O Laravel guarda numa tabela chamada migrations quais arquivos já rodaram.",
    analogy:
      "É o Git do banco de dados: em vez de alguém alterar tabelas na mão e avisar o time por mensagem, cada alteração vira um arquivo versionado que qualquer pessoa executa e obtém exatamente o mesmo banco.",
    concepts: [
      { t: "up() e down()", d: "up() aplica a mudança (ex.: criar a tabela books). down() faz o inverso (ex.: apagar a tabela), permitindo desfazer com segurança." },
      { t: "Schema::create × Schema::table", d: "create monta uma tabela nova. table altera uma tabela que já existe, como ao adicionar a coluna isbn em books." },
      { t: "Modificadores de coluna", d: "nullable() torna a coluna opcional, default() define um valor padrão, unique() impede valores repetidos, after() escolhe a posição." },
      { t: "Chave estrangeira", d: "foreignId('category_id')->constrained() cria a coluna category_id e a restrição que a liga à tabela categories (o nome da tabela é deduzido do nome da coluna)." },
      { t: "Lotes (batches)", d: "Cada execução de migrate forma um lote. O rollback desfaz o último lote inteiro, não apenas uma migration." },
      { t: "Migration, tabela e Model", d: "A migration cria a estrutura. A tabela guarda os dados. O Model é a classe PHP que representa aquela tabela — ele não a cria." },
    ],
    example:
      "A biblioteca já tem a tabela books e agora precisa guardar o ISBN. Em vez de mexer no banco manualmente, você gera uma nova migration só para isso e ela vale para o time inteiro.",
    snippets: [
      {
        file: "database/migrations/..._create_books_table.php",
        code: raw`Schema::create('books', function (Blueprint $table) {
    $table->id();
    $table->string('title');
    $table->foreignId('author_id')->constrained(); // liga a authors.id
    $table->timestamps();
});`,
      },
      {
        file: "..._add_isbn_to_books_table.php",
        code: raw`// php artisan make:migration add_isbn_to_books_table --table=books
public function up(): void
{
    Schema::table('books', function (Blueprint $table) {
        $table->string('isbn', 20)->nullable()->after('title'); // opcional
    });
}

public function down(): void
{
    Schema::table('books', function (Blueprint $table) {
        $table->dropColumn('isbn');
    });
}`,
      },
      {
        file: "terminal",
        code: raw`php artisan migrate                  # aplica as migrations pendentes
php artisan migrate:status           # mostra quais já rodaram
php artisan migrate:rollback         # desfaz o último lote
php artisan migrate:refresh          # desfaz tudo e roda de novo
php artisan migrate:fresh --seed     # APAGA todas as tabelas, recria e popula`,
      },
    ],
    pitfalls: [
      "migrate:fresh apaga todas as tabelas e todos os dados antes de recriar. O --seed só insere dados de teste novos depois; ele não preserva o que existia. Use apenas em desenvolvimento.",
      "Não edite uma migration que já foi executada ou compartilhada: crie uma nova migration com a alteração.",
      "Declarar hasMany() ou belongsTo() no Model não cria coluna nem chave estrangeira. Isso só acontece na migration.",
      "A ordem importa: a tabela referenciada (authors) precisa ser criada antes da que tem a chave estrangeira (books). O Laravel segue a data no nome do arquivo.",
      "Escreva sempre o down(); sem ele o rollback não consegue desfazer a mudança.",
    ],
    benefits: [
      "Todo o time recria exatamente o mesmo banco em qualquer máquina",
      "Dá pra desfazer alterações com segurança, usando o rollback",
      "Banco de desenvolvimento e de produção ficam sincronizados",
      "O histórico de como o banco evoluiu fica registrado junto do código",
    ],
  },

  models: {
    intro:
      "O Model é a classe PHP que representa uma tabela do banco dentro do código. Ele estende o Model do Eloquent e, por convenção, a classe Book usa a tabela books. Mais do que um “nome para a tabela”, o Model concentra o que diz respeito àquela entidade: quais campos podem ser preenchidos, como ela se relaciona com outras e regras como conversões e cálculos.",
    analogy:
      "Se a tabela é o arquivo físico de fichas da biblioteca, o Model é o bibliotecário responsável por ele: sabe encontrar, cadastrar e apagar fichas e conhece a ligação de cada livro com o seu autor.",
    concepts: [
      { t: "$fillable", d: "Lista os campos que podem ser preenchidos em massa (create, update, fill). Protege contra o envio de campos que você não previu (mass assignment)." },
      { t: "hasOne / belongsTo", d: "Relação 1:1. Um Book tem um BookDetail (hasOne); o BookDetail pertence a um Book (belongsTo) e guarda a chave book_id." },
      { t: "hasMany / belongsTo", d: "Relação 1:N. Um Author tem vários Books (hasMany). A chave estrangeira author_id fica no lado “muitos”, na tabela books." },
      { t: "belongsToMany", d: "Relação N:N (Book e Category). Usa uma tabela intermediária, chamada pivô." },
      { t: "create(), save(), delete()", d: "create() insere um novo registro; save() grava alterações de um objeto (inserindo ou atualizando); delete() remove o registro." },
      { t: "$book->categories × $book->categories()", d: "Sem parênteses você recebe o resultado (a coleção de categorias). Com parênteses recebe a própria relação, à qual ainda é possível encadear filtros e operações como attach()." },
    ],
    example:
      "O Model Author declara que tem vários livros, e o Model Book declara a quem pertence. Com isso, $author->books e $book->author passam a funcionar sem escrever nenhum JOIN.",
    snippets: [
      {
        file: "app/Models/Author.php",
        code: raw`class Author extends Model
{
    protected $fillable = ['name'];

    public function books(): HasMany
    {
        return $this->hasMany(Book::class);   // 1 autor → N livros
    }
}`,
      },
      {
        file: "app/Models/Book.php",
        code: raw`class Book extends Model
{
    protected $fillable = ['title', 'isbn', 'author_id'];

    public function author(): BelongsTo
    {
        return $this->belongsTo(Author::class);   // FK author_id está aqui
    }

    public function detail(): HasOne
    {
        return $this->hasOne(BookDetail::class);  // 1:1
    }
}`,
      },
      {
        file: "usando o Model",
        code: raw`$book = Book::create(['title' => 'Dom Casmurro', 'author_id' => 1]); // insere
$book->title = 'Dom Casmurro (edição 2)';
$book->save();      // atualiza
$book->delete();    // remove`,
      },
    ],
    pitfalls: [
      "O Model não é apenas outro nome para a tabela: além de representá-la, ele carrega relacionamentos, conversões e regras da entidade.",
      "hasMany() e belongsTo() só descrevem a relação no código. A coluna e a foreign key precisam existir na migration.",
      "$fillable não substitui a validação. Ele controla quais campos podem ser gravados, mas não confere se os valores são válidos.",
      "Sem $fillable (ou $guarded), o create() com dados em massa lança erro de mass assignment.",
    ],
    benefits: [
      "Centraliza as regras de negócio de cada entidade num só lugar",
      "Se integra direto com o Eloquent, sem precisar escrever SQL manual",
      "É reaproveitado em vários pontos do sistema: controllers, seeders, comandos",
      "Relacionamentos declarados uma vez servem para todo o projeto",
    ],
  },

  eloquent: {
    intro:
      "Eloquent é o ORM (Object-Relational Mapping) do Laravel. Um ORM faz a ponte entre o mundo orientado a objetos e o banco relacional: cada tabela vira uma classe (o Model), cada linha vira um objeto e cada coluna vira um atributo. Você escreve consultas em PHP e o Eloquent as traduz para SQL, usando consultas preparadas, o que protege contra SQL Injection.",
    analogy:
      "É um tradutor simultâneo entre duas línguas: você fala PHP (Book::where(...)->get()) e o banco ouve SQL (SELECT ... WHERE ...). A migration monta a estrutura, o Model descreve a entidade e o Eloquent é o motor que faz a conversa acontecer.",
    concepts: [
      { t: "Migration × Model × ORM", d: "Migration cria a estrutura da tabela. Model representa a tabela no código. Eloquent (o ORM) usa o Model para ler e gravar dados." },
      { t: "Por que $book->title funciona?", d: "O Eloquent guarda as colunas num array interno de atributos e usa métodos mágicos do PHP para expô-los como propriedades, então não precisa declarar cada uma na classe." },
      { t: "where(), orderBy(), get()", d: "where filtra, orderBy ordena e get() executa a consulta e devolve a coleção. Sem o get() (ou first, paginate...), a consulta não roda." },
      { t: "find × findOrFail", d: "find() devolve o registro ou null. findOrFail() lança uma exceção quando não acha, que numa página web vira automaticamente um erro 404." },
      { t: "Eager loading e N+1", d: "Acessar $author->books dentro de um foreach faz uma consulta por autor (1 + N). Com with('books') o Eloquent busca tudo em poucas consultas." },
      { t: "paginate() + withQueryString()", d: "paginate(10) divide o resultado em páginas. withQueryString() mantém filtros da URL, como ?title=Laravel, nos links de página." },
      { t: "N:N: attach, detach e sync", d: "attach() cria vínculos na tabela pivô, detach() remove vínculos e sync() deixa exatamente os IDs informados. Os três mexem só no pivô." },
      { t: "Campos extras no pivô", d: "Colunas como featured e position ficam na tabela pivô: declare withPivot(...) na relação e informe os valores no attach()." },
    ],
    example:
      "Na tela de listagem da biblioteca, você quer os livros filtrados pelo título, com autor e categorias, ordenados e divididos em páginas de 10 — e sem disparar uma consulta extra para cada livro.",
    snippets: [
      {
        file: "consulta completa",
        code: raw`$books = Book::with(['author', 'categories'])   // eager loading
    ->where('title', 'like', '%Laravel%')
    ->orderBy('title')
    ->paginate(10)
    ->withQueryString();`,
      },
      {
        file: "o problema N+1",
        code: raw`// Ruim: 1 consulta para os autores + 1 por autor
foreach (Author::all() as $author) {
    echo $author->books->count();
}

// Bom: 2 consultas no total
foreach (Author::with('books')->get() as $author) {
    echo $author->books->count();
}`,
      },
      {
        file: "relação N:N (pivô book_category)",
        code: raw`// No Model Book
public function categories(): BelongsToMany
{
    return $this->belongsToMany(Category::class)
                ->withPivot('featured', 'position');
}

$book->categories()->attach(2, ['featured' => true, 'position' => 1]);
$book->categories()->sync([1, 3, 5]);   // fica só com 1, 3 e 5
$book->categories()->detach(3);         // remove só o vínculo`,
      },
    ],
    pitfalls: [
      "attach() e detach() mexem só na tabela pivô: eles não apagam livros nem categorias, apenas os vínculos entre eles.",
      "sync([1,3,5]) remove os vínculos que não estão na lista. Para apenas somar, use attach ou syncWithoutDetaching.",
      "Book::all() carrega tudo na memória. Com milhares de registros, prefira paginate() ou chunk().",
      "Acessar uma relação dentro de um laço sem eager loading gera o problema N+1.",
      "Os campos extras do pivô precisam existir como colunas na migration da tabela pivô.",
    ],
    benefits: [
      "Muito menos SQL repetitivo no código",
      "Proteção automática contra SQL Injection, pelas consultas preparadas",
      "Código mais legível, próximo da linguagem natural",
      "Trocar de banco de dados exige poucas mudanças no código",
    ],
  },

  seeders: {
    intro:
      "Factories e Seeders servem para popular o banco com dados de teste sem cadastrar tudo à mão. A Factory é o molde que sabe gerar um registro fictício de um Model. O Seeder é a classe que executa a população: usa as factories e também pode inserir dados fixos. Assim, sempre que o banco é recriado, ele volta com dados úteis em segundos.",
    analogy:
      "A Factory é a fôrma de biscoito: define o formato de cada livro fictício. O Seeder é quem assa a fornada: decide quantos biscoitos fazer e em qual bandeja colocar.",
    concepts: [
      { t: "migration → Factory → Seeder", d: "A migration cria a tabela, a Factory define como gerar um registro para ela e o Seeder insere os registros no banco." },
      { t: "definition()", d: "Método da Factory que devolve o array de valores de cada campo, normalmente usando fake() para gerar nomes, textos e números aleatórios." },
      { t: "HasFactory", d: "Trait que o Model usa para habilitar Book::factory(). Sem ela, o Model não sabe qual factory chamar." },
      { t: "make() × create()", d: "make() cria o objeto só em memória, sem salvar. create() salva no banco. count(10)->create() salva 10 registros de uma vez." },
      { t: "for() e has()", d: "for() liga o registro a um pai já existente (um livro de um autor). has() cria filhos junto (um autor com 3 livros)." },
      { t: "attach() em seeders", d: "Em relações N:N, o attach() liga registros já criados pela tabela pivô, como livros a categorias." },
      { t: "firstOrCreate()", d: "Procura o registro e só cria se ele não existir. Bom para dados fixos, como categorias, que não podem duplicar ao rodar o seeder de novo." },
      { t: "Executando", d: "db:seed roda o DatabaseSeeder (que chama os outros). db:seed --class=BookSeeder roda um específico." },
    ],
    example:
      "Na biblioteca, em vez de cadastrar 5 autores, 15 livros e as categorias pela interface toda vez que o banco é recriado, um Seeder faz isso em um comando.",
    snippets: [
      {
        file: "database/factories/BookFactory.php",
        code: raw`public function definition(): array
{
    return [
        'title'     => fake()->sentence(3),
        'isbn'      => fake()->unique()->isbn13(),
        'author_id' => Author::factory(),   // cria um autor se não passar um
    ];
}`,
      },
      {
        file: "database/seeders/DatabaseSeeder.php",
        code: raw`public function run(): void
{
    // 5 autores, cada um com 3 livros
    Author::factory()
        ->count(5)
        ->has(Book::factory()->count(3))
        ->create();

    // Dados fixos: não duplica se rodar de novo
    foreach (['Romance', 'Ficção', 'Técnico'] as $name) {
        Category::firstOrCreate(['name' => $name]);
    }
}`,
      },
      {
        file: "terminal",
        code: raw`php artisan db:seed                    # roda o DatabaseSeeder
php artisan db:seed --class=BookSeeder # roda só um seeder
php artisan migrate:fresh --seed       # recria o banco e popula`,
      },
    ],
    pitfalls: [
      "fake()->unique() só evita repetição entre os dados gerados. Não substitui o unique() da migration, que é o que protege o banco de verdade.",
      "Factories normalmente criam registros novos a cada execução: rodar o seeder duas vezes duplica os dados. Para dados fixos, use firstOrCreate().",
      "make() não salva nada. Se você esquecer o create(), o banco continua vazio.",
      "migrate:fresh --seed apaga os dados existentes antes de popular de novo.",
    ],
    benefits: [
      "Ambiente de testes populado em segundos",
      "Dados consistentes pra toda a equipe trabalhar em cima",
      "Evita cadastrar registro por registro durante o desenvolvimento",
      "Facilita testar paginação, filtros e relacionamentos com volume de dados",
    ],
  },

  controllers: {
    intro:
      "O Controller é a camada do MVC que recebe uma requisição já encaminhada pela rota, valida os dados que chegaram, conversa com o Model e decide o que responder — uma View, um redirecionamento ou um JSON. A boa prática é manter o Controller enxuto, delegando as regras de negócio ao Model.",
    analogy:
      "É o atendente do balcão: escuta o pedido do leitor, confere se o formulário foi preenchido direito, vai ao acervo (Model) e volta com a resposta — sem ele mesmo guardar os livros nem imprimir o comprovante.",
    concepts: [
      { t: "Rota → action", d: "Route::get('/books', [BookController::class, 'index']) liga a URL ao método index() do controller." },
      { t: "Resource Controller", d: "Reúne as 7 ações padrão de um CRUD: index (lista), create (mostra o formulário), store (salva), show (detalha), edit (mostra o formulário de edição), update (atualiza) e destroy (exclui)." },
      { t: "Route::resource()", d: "Registra todas essas rotas de uma vez, ligando-as ao controller. Ele cria só as rotas: não gera Views nem migrations." },
      { t: "Route model binding", d: "Em show(Book $book) com a rota /books/{book}, o Laravel busca o Book pelo id da URL e injeta o objeto. Se não existir, responde 404 sozinho." },
      { t: "Validação", d: "$request->validate([...]) confere os dados. Se falhar, o Laravel volta para o formulário com os erros e os valores antigos." },
      { t: "Filtro opcional", d: "when() ou filled() aplicam o where só se o parâmetro (?title=Laravel) tiver sido enviado, evitando filtrar por vazio." },
      { t: "Tipos de resposta", d: "view() devolve uma página, redirect() manda para outra rota, response()->json() devolve JSON, abort(404) interrompe com erro." },
    ],
    example:
      "A rota GET /books chama BookController@index, que aplica o filtro de título (se houver), pagina os livros e devolve a View. Já o update() valida os campos e garante que o ISBN continue único sem bloquear o próprio livro.",
    snippets: [
      {
        file: "routes/web.php",
        code: raw`// Cria as 7 rotas do CRUD: books.index, books.create, books.store...
Route::resource('books', BookController::class);`,
      },
      {
        file: "BookController.php — index() com filtro opcional",
        code: raw`public function index(Request $request)
{
    $books = Book::query()
        ->when($request->filled('title'), fn ($q) =>
            $q->where('title', 'like', '%'.$request->title.'%'))
        ->paginate(10)
        ->withQueryString();   // mantém ?title= nos links de página

    return view('books.index', ['books' => $books]);
}`,
      },
      {
        file: "BookController.php — update() com ISBN único",
        code: raw`// use Illuminate\Validation\Rule;
public function update(Request $request, Book $book)   // route model binding
{
    $data = $request->validate([
        'title' => ['required', 'string', 'max:255'],
        'isbn'  => ['required', Rule::unique('books', 'isbn')->ignore($book->id)],
    ]);

    $book->update($data);

    return redirect()->route('books.show', $book)
                     ->with('success', 'Livro atualizado!');
}`,
      },
    ],
    pitfalls: [
      "Route::resource() não cria Views nem migrations, apenas as rotas.",
      "O 404 automático do route model binding só trata registro inexistente. Ele não verifica se a pessoa pode ver ou editar aquele registro: para isso existem autorização, Policies e Gates.",
      "Sem ->ignore($book->id), a regra unique() acusa o próprio livro como duplicado ao atualizar.",
      "Validar só no navegador não basta: a validação no servidor é obrigatória.",
      "Controller “gordo” (com consultas e regras espalhadas) foge do MVC. Deixe a regra de negócio no Model.",
    ],
    benefits: [
      "Centraliza a lógica de cada funcionalidade num só lugar",
      "Mantém a View livre de lógica de negócio",
      "Facilita organizar rotas e permissões por ação",
      "O resource controller entrega um CRUD padronizado com pouquíssimo código",
    ],
  },

  blade: {
    intro:
      "A View é a camada que o usuário enxerga, e o Blade é o motor de templates do Laravel. Os arquivos ficam em resources/views com a extensão .blade.php e misturam HTML com diretivas curtas (@if, @foreach...). O Laravel compila cada template para PHP puro e guarda em cache, então o código fica mais limpo sem perder desempenho.",
    analogy:
      "Um layout Blade é como um formulário timbrado com espaços em branco reservados (cabeçalho, conteúdo, rodapé). Cada página só preenche os espaços que mudam, sem redesenhar o papel inteiro.",
    concepts: [
      { t: "{{ $x }} × {!! $x !!}", d: "As chaves duplas escapam caracteres especiais do HTML, protegendo contra XSS. O {!! !!} imprime sem escapar e só deve ser usado com conteúdo confiável." },
      { t: "@if, @foreach, @forelse", d: "@forelse repete uma lista e, com @empty, trata de uma vez o caso de ela estar vazia." },
      { t: "Layouts", d: "O layout reserva áreas com @yield('content'). A página usa @extends('layouts.app') e preenche a área com @section('content') ... @endsection." },
      { t: "Passando dados", d: "return view('books.index', ['books' => $books]) envia a variável $books do Controller para a View." },
      { t: "@csrf", d: "Adiciona ao formulário um token que protege contra CSRF (requisições forjadas). Sem ele, o Laravel responde 419." },
      { t: "@method('PUT')", d: "Formulários HTML só enviam GET e POST. Essa diretiva cria um campo escondido para o Laravel tratar a requisição como PUT, PATCH ou DELETE." },
      { t: "old() e @error", d: "old('title') repõe o que a pessoa digitou depois de um erro de validação. @error('title') mostra a mensagem daquele campo." },
      { t: "Paginação", d: "$books->links() desenha a navegação entre páginas. Com withQueryString() no Controller, os filtros da URL são preservados; links('partials.pagination') usa um visual personalizado." },
    ],
    example:
      "A página de listagem e a de edição de livros herdam o mesmo layout, e o formulário de cadastro e o de edição reaproveitam um único arquivo parcial, que mostra os valores atuais ou os antigos quando houve erro.",
    snippets: [
      {
        file: "resources/views/layouts/app.blade.php",
        code: raw`<html>
  <body>
    <header>Biblioteca</header>
    @yield('content')   {{-- área que cada página vai preencher --}}
  </body>
</html>`,
      },
      {
        file: "resources/views/books/index.blade.php",
        code: raw`@extends('layouts.app')

@section('content')
  @forelse ($books as $book)
    <p>{{ $book->title }}</p>      {{-- escapa o HTML --}}
  @empty
    <p>Nenhum livro encontrado.</p>
  @endforelse

  {{ $books->links() }}
@endsection`,
      },
      {
        file: "resources/views/books/edit.blade.php",
        code: raw`<form method="POST" action="{{ route('books.update', $book) }}">
  @csrf
  @method('PUT')

  <input name="title" value="{{ old('title', $book->title) }}">
  @error('title')
    <small>{{ $message }}</small>
  @enderror

  <button>Salvar</button>
</form>`,
      },
    ],
    pitfalls: [
      "Consultas e exclusões dentro do Blade são má prática: buscar e alterar dados é trabalho do Controller e do Model.",
      "old() e @error só melhoram a experiência. Eles não eliminam a validação no servidor.",
      "Esquecer o @csrf num formulário POST resulta em erro 419.",
      "{!! !!} com conteúdo digitado por usuários abre brecha para XSS.",
      "O Laravel pode renderizar Blade no servidor e, ao mesmo tempo, expor rotas de API em JSON para outros front-ends (como React ou um app mobile).",
    ],
    benefits: [
      "Sintaxe mais limpa que misturar PHP puro dentro do HTML",
      "Herança de layout, sem repetir cabeçalho e rodapé em cada página",
      "Escape automático de HTML, com proteção contra XSS por padrão",
      "É compilado e cacheado automaticamente pelo Laravel, sem perder performance",
    ],
  },

  auth: {
    intro:
      "Autenticação e autorização parecem a mesma coisa, mas respondem a perguntas diferentes. Autenticação é descobrir quem é a pessoa (login com e-mail e senha). Autorização é decidir o que essa pessoa pode fazer (editar um livro, excluir, administrar usuários). No Laravel, a autenticação fica a cargo de Auth::attempt() e do middleware auth; a autorização fica com Gates (permissões gerais) e Policies (permissões de um Model). Um ponto importante: esconder um botão na tela com @can não protege nada. A segurança de verdade precisa ser verificada no servidor, na rota ou no Controller que recebe a requisição.",
    analogy:
      "Pense na portaria de um prédio. O porteiro confere o seu documento e libera a entrada (autenticação). Depois, a chave que você recebe abre só o seu apartamento e a garagem, não o apartamento do vizinho (autorização). Se o porteiro barra você na entrada, o problema é de identidade (401); se você entra e a chave não abre uma porta, o problema é de permissão (403).",
    concepts: [
      { t: "Autenticação × autorização", d: "Autenticação identifica quem é o usuário (login). Autorização verifica se ele pode executar uma ação. Quem faz login com sucesso e leva 403 ao excluir um livro foi autenticado, mas não autorizado." },
      { t: "Auth::attempt()", d: "Recebe o e-mail e a senha como vieram do formulário e compara a senha com o hash guardado no banco. Não se aplica Hash::make() antes de chamar: o hash só é usado ao armazenar a senha." },
      { t: "Logout seguro", d: "Auth::logout() desconecta o usuário, session()->invalidate() descarta a sessão atual e session()->regenerateToken() gera um novo token CSRF." },
      { t: "Middleware auth", d: "Barra quem não está logado (redireciona para o login). Ele só identifica, não decide se a pessoa pode executar a ação. Para isso existe a autorização." },
      { t: "Gate", d: "Regra de permissão geral, que não depende de um registro específico. Exemplo: manage-catalog, que reúne o acesso administrativo aos CRUDs de autores e categorias." },
      { t: "Policy", d: "Classe que agrupa as permissões de um Model (BookPolicy: view, create, update, delete). Recebe o usuário e, quando a ação é sobre um registro, o próprio registro." },
      { t: "authorize(), can() e @can", d: "Gate::authorize() e $this->authorize() lançam exceção (403) se a permissão for negada. $user->can() só devolve true ou false, sem exceção. O @can no Blade apenas controla o que aparece na tela." },
      { t: "Onde verificar", d: "Na rota (->can('update', 'book')) ou no Controller que recebe a requisição que grava. A verificação na View é conveniência de interface, não segurança." },
      { t: "Classe do Model × instância", d: "Sem registro existente (create, viewAny), passa-se a classe: Gate::authorize('create', Book::class). Com um registro, passa-se a instância: Gate::authorize('delete', $book)." },
      { t: "Papéis (role)", d: "Na biblioteca: cliente consulta, bibliotecário cadastra e edita livros, administrador também exclui livros e gerencia autores, categorias e usuários. Sem login, Auth::user() devolve null, e não um usuário padrão." },
      { t: "$fillable e escalada de privilégio", d: "O $fillable só vale para atribuição em massa. Deixar role de fora evita que alguém envie role=admin no formulário. Um Controller administrativo pode atribuir com $user->role = 'admin'; $user->save();." },
    ],
    example:
      "Na biblioteca, uma pessoa entra com e-mail e senha válidos (autenticação ok) e tenta excluir um livro. A rota passa por auth, e o Controller chama Gate::authorize('delete', $book). A BookPolicy só permite exclusão ao administrador, então a requisição é interrompida com 403 antes de $book->delete() rodar. A sessão continua ativa: o usuário segue logado, só não tem essa permissão.",
    snippets: [
      {
        file: "app/Http/Controllers/AuthController.php",
        code: raw`use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

public function login(Request $request)
{
    $credentials = $request->validate([
        'email' => ['required', 'email'],
        'password' => ['required'],
    ]);

    // A senha vai como veio do formulário: o attempt() compara com o hash
    if (Auth::attempt($credentials)) {
        $request->session()->regenerate();
        return redirect()->intended('/books');
    }

    return back()->withErrors(['email' => 'E-mail ou senha inválidos.']);
}

public function logout(Request $request)
{
    Auth::logout();
    $request->session()->invalidate();
    $request->session()->regenerateToken();

    return redirect('/');
}`,
        note: "Nunca aplique Hash::make() na senha digitada antes do attempt(): o Laravel faz a comparação com o hash guardado. O hash é usado só ao cadastrar o usuário.",
      },
      {
        file: "app/Policies/BookPolicy.php + AppServiceProvider.php",
        code: raw`// BookPolicy: permissões sobre o Model Book
class BookPolicy
{
    // Sem livro existente: o Laravel recebe só o usuário
    public function create(User $user): bool
    {
        return in_array($user->role, ['admin', 'bibliotecario']);
    }

    public function update(User $user, Book $book): bool
    {
        return in_array($user->role, ['admin', 'bibliotecario']);
    }

    public function delete(User $user, Book $book): bool
    {
        return $user->role === 'admin';
    }
}

// AppServiceProvider::boot(): permissão geral, sem registro específico
Gate::define('manage-catalog', fn (User $user) => $user->role === 'admin');`,
        note: "Policy organiza as ações de um Model; Gate serve para regras gerais, como o acesso administrativo aos CRUDs de autores e categorias.",
      },
      {
        file: "routes/web.php + Controller",
        code: raw`// Rotas: auth identifica (login), can autoriza (Policy update do livro {book})
Route::middleware('auth')->group(function () {
    Route::put('/books/{book}', [BookController::class, 'update'])
        ->can('update', 'book');
    Route::delete('/books/{book}', [BookController::class, 'destroy']);
});

// Controller: a verificação que protege de verdade
public function destroy(Book $book)
{
    Gate::authorize('delete', $book);   // 403 se a Policy negar
    $book->delete();

    return redirect()->route('books.index');
}

public function create()
{
    Gate::authorize('create', Book::class);   // sem registro: a classe
    return view('books.create');
}

// Dentro de uma action: devolve true/false, sem exceção
// $request->user()->can('update', $book);`,
        note: "Se a Policy negar, o Laravel lança AuthorizationException, convertida em 403. O $book->delete() nunca chega a executar.",
      },
      {
        file: "resources/views/books/index.blade.php",
        code: raw`{{-- O @can só decide se o botão aparece. A proteção real fica no servidor --}}
@can('update', $book)
    <a href="{{ route('books.edit', $book) }}">Editar</a>
@endcan

@can('delete', $book)
    <form method="POST" action="{{ route('books.destroy', $book) }}">
        @csrf
        @method('DELETE')
        <button type="submit">Excluir</button>
    </form>
@endcan`,
        note: "Um usuário mal-intencionado pode enviar a requisição direto, sem usar o botão. Por isso a mesma permissão precisa ser conferida na rota ou no Controller.",
      },
    ],
    pitfalls: [
      "@can e @auth só controlam a interface. Sem Gate::authorize(), authorize() ou ->can() na rota/Controller, qualquer um pode enviar a requisição direto.",
      "Auth::attempt() recebe a senha em texto, como digitada. Aplicar Hash::make() antes faz o login nunca funcionar.",
      "Não compare a senha digitada com a coluna password na mão: o hash muda a cada geração e só o attempt() sabe conferir.",
      "Colocar role no $fillable permite que alguém se promova a admin enviando o campo no formulário (escalada de privilégio).",
      "Sem login, Auth::user() devolve null. O papel cliente existe só na coluna role de contas já criadas.",
      "can() devolve true ou false. authorize() lança exceção (403). Escolha conforme queira só consultar ou interromper a requisição.",
      "Para ações sem registro (create, viewAny), passe a classe (Book::class). Passar $book antes de existir um livro não faz sentido.",
      "Receber 403 depois de logar não é falha de autenticação: é autorização negada, e a sessão continua ativa.",
    ],
    benefits: [
      "Separa quem a pessoa é (login) do que ela pode fazer (permissões)",
      "Policies concentram as regras de cada Model em um só lugar, em vez de if espalhado pelo código",
      "Gates cobrem permissões gerais, como a área administrativa",
      "Verificar no servidor protege o sistema mesmo contra quem ignora a interface",
      "Papéis (cliente, bibliotecário, administrador) permitem dar a cada pessoa só o acesso de que precisa",
    ],
  },

  storage: {
    intro:
      "O Storage é a camada do Laravel para guardar arquivos, como as capas dos livros. Ele funciona com discos: cada disco aponta para um lugar diferente (a pasta local do projeto, a pasta pública ou um serviço de armazenamento como o Amazon S3), e o mesmo código serve para todos eles. O banco de dados não guarda a imagem, e sim o caminho relativo dela dentro do disco (por exemplo covers/abc.jpg). Para a imagem aparecer no navegador, o disco public precisa estar ligado à pasta public por meio de um link simbólico, criado com php artisan storage:link.",
    analogy:
      "Pense num arquivo de escritório com várias gavetas. O disco é a gaveta, e o banco de dados é a ficha que diz em qual pasta da gaveta está o documento. Se você troca o documento, precisa atualizar a ficha e jogar o antigo fora. Se mudar de prédio (para o S3), a ficha continua igual, mas os documentos antigos precisam ser levados de caminhão: eles não se mudam sozinhos.",
    concepts: [
      { t: "Disco (disk)", d: "Configuração de onde os arquivos ficam, em config/filesystems.php: local (privado), public (acessível pela web) e s3 (nuvem). Storage::disk('public') escolhe o disco." },
      { t: "Caminho relativo no banco", d: "A coluna cover guarda covers/abc.jpg, relativo ao disco. Não se guarda /storage/covers/abc.jpg nem o caminho completo do servidor." },
      { t: "php artisan storage:link", d: "Cria em public/storage um link simbólico apontando para storage/app/public. É um atalho para a pasta: os arquivos continuam no mesmo lugar, sem cópia." },
      { t: "URL da imagem", d: "O navegador abre /storage/covers/abc.jpg, gerado com asset('storage/' . $book->cover). A palavra public não aparece na URL." },
      { t: "Upload no formulário", d: "O form precisa de enctype=\"multipart/form-data\" para enviar o arquivo junto com os outros campos. O accept do input só filtra a seleção no navegador." },
      { t: "Validação no servidor", d: "O accept pode ser contornado, então o tipo e o tamanho precisam ser validados no servidor (ex.: image, mimes:jpg,png,webp, max:2048, que é 2 MB)." },
      { t: "Operações do Storage", d: "put() grava, exists() confere se existe (booleano), url() gera o endereço, download() monta a resposta de download e delete() remove o arquivo." },
      { t: "Troca de capa", d: "Ordem segura: gravar a nova, salvar o novo caminho no banco e só então excluir a antiga. Se o banco falhar, a nova é removida e a anterior permanece." },
      { t: "Excluir livro e arquivo", d: "Banco e disco são independentes: $book->delete() remove o registro e Storage::disk('public')->delete($path) remove a imagem. Um comando não faz o outro." },
      { t: "Capa padrão", d: "Quando cover é nulo, a View mostra uma imagem fixa de public/images (asset('images/cover-default.svg')). Ela faz parte da interface e não é guardada na coluna." },
      { t: "Várias instâncias e S3", d: "Servidores com discos independentes não enxergam os arquivos uns dos outros. A solução é um armazenamento de objetos compartilhado (S3, R2, Spaces) acessado pelas duas instâncias." },
      { t: "Arquivos privados", d: "Comprovantes restritos não vão para o disco public. Ficam em disco privado e são entregues por uma rota que confere a permissão (ou por uma URL temporária)." },
    ],
    example:
      "Na biblioteca, o bibliotecário cadastra um livro com capa. O formulário envia a imagem com multipart/form-data, o Controller valida (JPG, PNG ou WebP até 2 MB) e grava em covers no disco public. No banco, cover recebe covers/abc.jpg. Na listagem, a View mostra asset('storage/' . $book->cover) ou, se cover for nulo, a capa padrão. Ao editar só o título e deixar a capa como está, nada muda no arquivo.",
    snippets: [
      {
        file: "terminal + .env",
        code: raw`# Cria o link public/storage -> storage/app/public
php artisan storage:link

# .env: disco padrão e, se usar nuvem, o disco s3
FILESYSTEM_DISK=public
# FILESYSTEM_DISK=s3
# AWS_BUCKET=minha-biblioteca`,
        note: "Trocar o disco na configuração não migra os arquivos que já existiam: é preciso copiar os objetos para o bucket e conferir caminhos e permissões.",
      },
      {
        file: "resources/views/books/form.blade.php",
        code: raw`{{-- enctype multipart/form-data é o que permite enviar o arquivo --}}
<form method="POST" action="{{ route('books.store') }}" enctype="multipart/form-data">
    @csrf

    <input type="text" name="title" value="{{ old('title') }}">

    {{-- accept só ajuda o usuário: a validação real é no servidor --}}
    <input type="file" name="cover" accept="image/jpeg,image/png,image/webp">

    <button type="submit">Salvar</button>
</form>

{{-- Exibição: caminho do banco + /storage, ou a capa padrão --}}
<img src="{{ $book->cover ? asset('storage/' . $book->cover) : asset('images/cover-default.svg') }}"
     alt="Capa de {{ $book->title }}">`,
        note: "O accept é atributo do input, e o enctype é atributo do form. Um não substitui o outro.",
      },
      {
        file: "app/Http/Controllers/BookController.php",
        code: raw`use Illuminate\Support\Facades\Storage;

public function store(Request $request)
{
    $data = $request->validate([
        'title' => ['required', 'string', 'max:255'],
        'cover' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
    ]);

    if ($request->hasFile('cover')) {
        // Devolve o caminho relativo ao disco: covers/abc.jpg
        $data['cover'] = $request->file('cover')->store('covers', 'public');
    }

    Book::create($data);
    return redirect()->route('books.index');
}

public function update(Request $request, Book $book)
{
    $data = $request->validate([ /* mesmas regras */ ]);
    $oldCover = $book->cover;
    $newCover = null;

    if ($request->hasFile('cover')) {
        $newCover = $request->file('cover')->store('covers', 'public');  // 1. grava a nova
        $data['cover'] = $newCover;
    }

    try {
        $book->update($data);                                            // 2. salva o caminho
    } catch (\Throwable $error) {
        if ($newCover) Storage::disk('public')->delete($newCover);       // banco falhou: remove a nova
        throw $error;
    }

    if ($newCover && $oldCover) {
        Storage::disk('public')->delete($oldCover);                      // 3. só por último, a antiga
    }
    return redirect()->route('books.show', $book);
}

public function destroy(Book $book)
{
    $path = $book->cover;
    $book->delete();                                      // remove o registro
    if ($path) Storage::disk('public')->delete($path);    // remove o arquivo
    return redirect()->route('books.index');
}`,
        note: "Sem nova imagem e sem marcar remover a capa atual, o caminho e o arquivo continuam como estavam. A antiga só é apagada depois de tudo dar certo.",
      },
      {
        file: "arquivo privado entregue por rota",
        code: raw`// Salva em disco privado (local), fora de public/storage
$path = $request->file('receipt')->store('receipts');

// Rota que confere a permissão antes de entregar o arquivo
Route::get('/receipts/{receipt}', function (Receipt $receipt) {
    Gate::authorize('view', $receipt);
    return Storage::download($receipt->path);
})->middleware('auth');

// Alternativa em disco de nuvem: URL temporária
// Storage::disk('s3')->temporaryUrl($path, now()->addMinutes(10));`,
        note: "Arquivo em public/storage é aberto por qualquer um que souber a URL, mesmo que o link não apareça na tela. Documento restrito exige disco privado e uma rota que confere a permissão.",
      },
    ],
    pitfalls: [
      "O accept do input não valida nada: só filtra a janela de seleção. A validação de tipo e tamanho no servidor é obrigatória.",
      "Sem enctype=\"multipart/form-data\" no form, o arquivo não chega ao servidor.",
      "No banco vai covers/abc.jpg (relativo ao disco). Guardar /storage/covers/abc.jpg ou o caminho completo do servidor quebra quando o disco muda.",
      "A URL usa /storage/..., e não /public/storage/... nem /storage/app/public/....",
      "storage:link cria um atalho, não copia arquivos. Em outro servidor, o link precisa ser criado de novo.",
      "Trocar para o disco s3 na configuração não leva as capas antigas para o bucket.",
      "Apagar o registro não apaga o arquivo (e o contrário também): banco e disco são independentes.",
      "Na troca de capa, excluir a antiga antes de gravar a nova pode deixar o livro sem imagem se algo falhar. A antiga só sai por último.",
      "Salvar comprovantes no disco public e esconder o link na tela não protege o arquivo: ele não passa pelas permissões da tela.",
      "Duas instâncias com discos locais separados não compartilham as capas: use um bucket único (S3, R2, Spaces).",
    ],
    benefits: [
      "O mesmo código funciona com disco local ou nuvem, trocando só a configuração",
      "O banco guarda um caminho leve em vez da imagem, o que deixa as consultas rápidas",
      "A ordem segura de troca de arquivo evita perder a capa se algo falhar",
      "Um armazenamento compartilhado permite escalar a aplicação para várias instâncias",
      "Discos privados e URLs temporárias protegem documentos restritos",
    ],
  },

  apis: {
    intro:
      "API (Application Programming Interface) é um contrato que define como um sistema pode pedir dados ou ações a outro, sem precisar conhecer como ele funciona por dentro. Na web, isso acontece por requisições HTTP: o cliente (um app mobile, um front-end em React, outro servidor) envia um pedido a um endereço (endpoint) e o servidor devolve uma resposta, quase sempre em JSON. No Laravel, uma API é a mesma aplicação que você já conhece, mas as rotas ficam em routes/api.php e, em vez de devolver uma View em HTML, o Controller devolve JSON junto com um código de status.",
    analogy:
      "Pense no garçom de um restaurante: você (cliente) não entra na cozinha. Você faz o pedido pelo cardápio (a documentação da API), o garçom leva até a cozinha (servidor) e volta com o prato (resposta). O cardápio é o contrato: se você pedir algo que não está nele, o garçom responde que não existe (404); se o pedido vier incompleto, ele devolve avisando o que faltou (422).",
    concepts: [
      { t: "Cliente × servidor", d: "O cliente faz a requisição e o servidor responde. Na API, o servidor não se importa se quem pede é um site, um app ou um terminal: todos usam o mesmo contrato." },
      { t: "Endpoint", d: "É a URL de um recurso, como /api/books ou /api/books/1. O recurso fica no substantivo da URL (books), e a ação fica no verbo HTTP." },
      { t: "Verbos HTTP", d: "GET lê, POST cria, PUT substitui/atualiza por completo, PATCH atualiza parcialmente e DELETE remove. É o verbo que diz o que fazer com o recurso." },
      { t: "JSON", d: "Formato de texto leve, com pares chave/valor, que todas as linguagens entendem. É o formato padrão das respostas de uma API Laravel." },
      { t: "Códigos de status", d: "200 OK, 201 criado, 204 sem conteúdo (ex.: após excluir), 401 não autenticado, 403 sem permissão, 404 não encontrado, 422 dados inválidos, 429 muitas requisições, 500 erro no servidor." },
      { t: "Headers", d: "Metadados da requisição. Os principais: Accept: application/json (quero JSON de volta), Content-Type: application/json (estou enviando JSON) e Authorization: Bearer <token> (quem eu sou)." },
      { t: "REST e stateless", d: "REST é um estilo de projetar APIs em torno de recursos e verbos HTTP. Ser stateless (sem estado) significa que cada requisição carrega tudo que o servidor precisa, inclusive o token, sem depender de sessão guardada." },
      { t: "routes/api.php", d: "Arquivo de rotas da API. Todas ganham o prefixo /api automaticamente e passam pelo grupo de middleware api (sem sessão e sem CSRF). Desde o Laravel 11 ele não vem pronto: o comando php artisan install:api o cria." },
      { t: "apiResource", d: "Route::apiResource('books', BookController::class) registra as 5 rotas de uma API (index, store, show, update, destroy). Diferente do resource, não cria create e edit, pois não há formulário." },
      { t: "Controller de API", d: "Gerado com --api, tem só os 5 métodos de API. Em vez de view(), devolve JSON (resource, response()->json()) com o status adequado." },
      { t: "API Resource", d: "Classe que transforma um Model em JSON, escolhendo os campos, formatando datas e incluindo relações só quando carregadas. Evita expor colunas que não deveriam sair." },
      { t: "Form Request", d: "Classe própria de validação (make:request). Numa API, quando a requisição pede JSON, a falha de validação vira resposta 422 com a lista de erros por campo." },
      { t: "Sanctum e token", d: "O Laravel Sanctum emite tokens de acesso. O cliente faz login, recebe o token e o envia em Authorization: Bearer. O middleware auth:sanctum barra quem não tiver um token válido (401)." },
      { t: "Autenticação × autorização", d: "Autenticação responde “quem é você?” (401 se falhar). Autorização responde “você pode fazer isso?” (403 se falhar), com Policies e Gates ou abilities do token." },
      { t: "Rate limiting e CORS", d: "O throttle limita quantas requisições cada usuário/IP faz por minuto (429 ao exceder). O CORS define quais origens de navegador, como um front-end em outro domínio, podem consumir a API." },
      { t: "Fornecer × consumir", d: "Quem fornece a API define as operações, publica o contrato e responde. Quem consome monta as requisições e usa o resultado. Um app que consulta um serviço de CEP consome a API; o serviço de CEP a fornece." },
      { t: "PUT × PATCH", d: "PUT envia a representação completa do recurso (todos os campos editáveis). PATCH atualiza só parte dele e só existe se a API o oferecer." },
      { t: "Content-Type × Accept", d: "Content-Type descreve o formato do corpo que você envia. Accept indica o formato que você quer receber de volta." },
      { t: "OpenAPI", d: "Arquivo que descreve o contrato da API: caminhos, métodos, dados esperados nos pedidos e respostas previstas. Ele documenta, mas o comportamento é implementado em rotas e Controllers." },
      { t: "Front-end em Node.js", d: "Quando a interface é servida por Node.js, ele só entrega HTML, CSS e JS. O fetch() no navegador chama a API Laravel, e só o Laravel acessa o banco." },
      { t: "Consumir uma API externa", d: "O Laravel traz a facade Http para chamar outras APIs: Http::get(...), Http::withToken(...)->post(...), com timeout, retry e leitura da resposta com ->json()." },
    ],
    example:
      "A biblioteca ganha um aplicativo mobile. Em vez de Blade, o app chama GET /api/books e recebe a lista em JSON, página por página. Para cadastrar um livro, faz POST /api/books com o token do usuário: se os dados forem inválidos, recebe 422 com os erros; se estiver tudo certo, recebe 201 com o livro criado. O back-end Laravel é o mesmo do site: muda só o formato da resposta.",
    snippets: [
      {
        file: "requisição e resposta HTTP",
        code: raw`# Requisição (cliente → servidor)
GET /api/books/1 HTTP/1.1
Host: localhost:8000
Accept: application/json
Authorization: Bearer 1|SEU_TOKEN_AQUI

# Resposta (servidor → cliente)
HTTP/1.1 200 OK
Content-Type: application/json

{
  "data": {
    "id": 1,
    "title": "Dom Casmurro",
    "isbn": "9788535914849"
  }
}`,
        note: "Toda conversa com uma API tem essas partes: verbo + URL + headers na ida; status + headers + corpo JSON na volta. O que você faz no Laravel é preencher a resposta.",
      },
      {
        file: "terminal — preparando a API",
        code: raw`# Cria routes/api.php, instala o Sanctum e a migration dos tokens
# (a partir do Laravel 11 a API não vem habilitada por padrão)
php artisan install:api

# Executa as migrations (inclui a tabela personal_access_tokens)
php artisan migrate

# Model + migration (-m) + factory (-f) do recurso
php artisan make:model Book -mf

# Controller de API: só os 5 métodos (sem create/edit), ligado ao Model
php artisan make:controller Api/BookController --api --model=Book

# API Resource: define como o Book vira JSON
php artisan make:resource BookResource

# Form Request: validação separada do Controller
php artisan make:request StoreBookRequest

# Sobe o servidor local em http://localhost:8000
php artisan serve

# Lista só as rotas da API
php artisan route:list --path=api`,
        note: "Cada make: gera um arquivo no lugar certo (app/Http/Controllers/Api, app/Http/Resources, app/Http/Requests). O route:list é o jeito de conferir se as rotas foram registradas e qual middleware cada uma usa.",
      },
      {
        file: "routes/api.php",
        code: raw`use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\BookController;
use Illuminate\Support\Facades\Route;

// Tudo aqui já ganha o prefixo /api. Com v1, a URL fica /api/v1/books
Route::prefix('v1')->group(function () {

    Route::post('/login', [AuthController::class, 'login']);

    // Leitura pública: GET /api/v1/books e GET /api/v1/books/{book}
    Route::apiResource('books', BookController::class)->only(['index', 'show']);

    // Escrita só com token válido (auth:sanctum)
    Route::middleware('auth:sanctum')->group(function () {
        Route::post('/logout', [AuthController::class, 'logout']);
        // POST, PUT/PATCH e DELETE
        Route::apiResource('books', BookController::class)->except(['index', 'show']);
    });
});`,
        note: "O versionamento (v1) permite lançar uma v2 sem quebrar quem já usa a v1. O apiResource gera: GET /books (index), POST /books (store), GET /books/{book} (show), PUT|PATCH /books/{book} (update) e DELETE /books/{book} (destroy).",
      },
      {
        file: "app/Http/Controllers/Api/BookController.php",
        code: raw`use App\Http\Requests\StoreBookRequest;
use App\Http\Resources\BookResource;
use App\Models\Book;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class BookController extends Controller
{
    // GET /api/v1/books — lista paginada
    public function index()
    {
        return BookResource::collection(Book::latest()->paginate(10));
    }

    // GET /api/v1/books/{book} — route model binding (404 automático)
    public function show(Book $book)
    {
        return new BookResource($book);
    }

    // POST /api/v1/books — valida (StoreBookRequest) e responde 201
    public function store(StoreBookRequest $request)
    {
        $book = Book::create($request->validated());

        return (new BookResource($book))->response()->setStatusCode(201);
    }

    // PUT|PATCH /api/v1/books/{book}
    public function update(Request $request, Book $book)
    {
        $data = $request->validate([
            'title' => ['required', 'string', 'max:255'],
            'isbn'  => ['required', Rule::unique('books', 'isbn')->ignore($book->id)],
        ]);

        $book->update($data);

        return new BookResource($book);
    }

    // DELETE /api/v1/books/{book} — 204 sem corpo
    public function destroy(Book $book)
    {
        $book->delete();

        return response()->noContent();
    }
}`,
        note: "Compare com o Controller das trilhas anteriores: a lógica é a mesma, mas não há view() nem redirect(). Quem responde é o JSON, e o status mostra o resultado: 200 (padrão), 201 ao criar e 204 ao excluir.",
      },
      {
        file: "app/Http/Resources/BookResource.php",
        code: raw`use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class BookResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id'         => $this->id,
            'title'      => $this->title,
            'isbn'       => $this->isbn,
            // só aparece se a relação foi carregada (with('author')), evitando N+1
            'author'     => $this->whenLoaded('author', fn () => $this->author->name),
            'created_at' => $this->created_at?->toIso8601String(),
        ];
    }
}

// Resposta de BookResource::collection(Book::paginate(10)):
// {
//   "data": [ { "id": 1, ... }, { "id": 2, ... } ],
//   "links": { "first": "...", "next": "...", ... },
//   "meta":  { "current_page": 1, "per_page": 10, "total": 42, ... }
// }`,
        note: "O Resource é a “vitrine” do Model: só sai o que está no toArray(). Por padrão o Laravel embrulha o resultado em uma chave data; coleções paginadas ganham links e meta automaticamente.",
      },
      {
        file: "app/Http/Requests/StoreBookRequest.php",
        code: raw`use Illuminate\Foundation\Http\FormRequest;

class StoreBookRequest extends FormRequest
{
    // Quem pode fazer esta requisição? (a autenticação já está na rota)
    public function authorize(): bool
    {
        return true;
    }

    public function rules(): array
    {
        return [
            'title' => ['required', 'string', 'max:255'],
            'isbn'  => ['required', 'string', 'unique:books,isbn'],
        ];
    }
}

// Se falhar, com Accept: application/json, o Laravel responde 422:
// {
//   "message": "The isbn has already been taken.",
//   "errors": { "isbn": ["The isbn has already been taken."] }
// }`,
        note: "O Controller só roda se a validação passar. Quando falha, o Laravel monta o 422 sozinho, com os erros agrupados por campo, pronto para o front-end exibir.",
      },
      {
        file: "app/Http/Controllers/Api/AuthController.php — login e logout com Sanctum",
        code: raw`// No Model User: use Laravel\Sanctum\HasApiTokens; e use HasApiTokens;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        $data = $request->validate([
            'email'    => ['required', 'email'],
            'password' => ['required'],
        ]);

        $user = User::where('email', $data['email'])->first();

        if (! $user || ! Hash::check($data['password'], $user->password)) {
            return response()->json(['message' => 'Credenciais inválidas.'], 401);
        }

        // plainTextToken só aparece agora; no banco fica apenas o hash
        $token = $user->createToken('app-mobile')->plainTextToken;

        return response()->json(['token' => $token]);
    }

    public function logout(Request $request)
    {
        // revoga somente o token usado nesta requisição
        $request->user()->currentAccessToken()->delete();

        return response()->noContent();
    }
}

// Token com permissões (abilities) e checagem:
// $user->createToken('leitor', ['books:read'])->plainTextToken;
// $request->user()->tokenCan('books:read');   // true ou false`,
        note: "Fluxo: o cliente envia e-mail e senha, o servidor confere e devolve um token. Dali em diante o cliente manda o token em cada requisição, e o auth:sanctum identifica o usuário. Credencial errada é 401.",
      },
      {
        file: "terminal — testando com curl",
        code: raw`# 1) Listar livros (rota pública)
curl 'http://localhost:8000/api/v1/books' \
  -H 'Accept: application/json'

# 2) Login: a resposta traz o token
curl -X POST 'http://localhost:8000/api/v1/login' \
  -H 'Accept: application/json' \
  -d 'email=ana@exemplo.com' -d 'password=secret123'

# 3) Criar livro, enviando o token no header Authorization
curl -X POST 'http://localhost:8000/api/v1/books' \
  -H 'Accept: application/json' \
  -H 'Authorization: Bearer 1|SEU_TOKEN_AQUI' \
  -d 'title=Dom Casmurro' -d 'isbn=9788535914849'

# 4) Excluir (resposta esperada: 204 sem corpo)
curl -X DELETE 'http://localhost:8000/api/v1/books/1' \
  -H 'Accept: application/json' \
  -H 'Authorization: Bearer 1|SEU_TOKEN_AQUI'`,
        note: "Sempre envie Accept: application/json. Sem ele, o Laravel entende que quem pede é um navegador e, ao falhar na validação ou na autenticação, redireciona ou devolve HTML em vez de JSON. O Postman e o Insomnia fazem o mesmo papel do curl com interface gráfica.",
      },
      {
        file: "bootstrap/app.php — erros sempre em JSON na API",
        code: raw`use Illuminate\Http\Request;
use Symfony\Component\HttpKernel\Exception\NotFoundHttpException;

->withExceptions(function (Exceptions $exceptions) {
    // Livro inexistente (route model binding) vira 404 em JSON
    $exceptions->render(function (NotFoundHttpException $e, Request $request) {
        if ($request->is('api/*')) {
            return response()->json(['message' => 'Recurso não encontrado.'], 404);
        }
    });
})`,
        note: "Padronizar a mensagem de erro ajuda quem consome a API. O if separa o que é API (api/*) do que é página Blade, que continua com a tela de erro normal.",
      },
      {
        file: "limite de requisições e CORS",
        code: raw`// app/Providers/AppServiceProvider.php — método boot()
use Illuminate\Cache\RateLimiting\Limit;
use Illuminate\Support\Facades\RateLimiter;

RateLimiter::for('api', function (Request $request) {
    // 60 requisições por minuto, por usuário (ou por IP se for anônimo)
    return Limit::perMinute(60)->by($request->user()?->id ?: $request->ip());
});

// routes/api.php — aplica o limite
Route::middleware('throttle:api')->group(function () {
    // ...rotas
});

// terminal: publica config/cors.php para liberar o front-end de outro domínio
// php artisan config:publish cors
// em config/cors.php: 'paths' => ['api/*'], 'allowed_origins' => ['http://localhost:5173']`,
        note: "Ao exceder o limite, o cliente recebe 429 Too Many Requests. O CORS é uma regra do navegador: sem liberar a origem do seu front-end (como o Vite em localhost:5173), ele bloqueia a resposta mesmo que a API esteja certa.",
      },
      {
        file: "tests/Feature/BookApiTest.php",
        code: raw`use App\Models\Book;
use App\Models\User;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Laravel\Sanctum\Sanctum;

class BookApiTest extends TestCase
{
    use RefreshDatabase;

    public function test_lista_livros(): void
    {
        Book::factory()->count(3)->create();

        $this->getJson('/api/v1/books')
             ->assertOk()
             ->assertJsonCount(3, 'data');
    }

    public function test_cria_livro_autenticado(): void
    {
        Sanctum::actingAs(User::factory()->create());

        $this->postJson('/api/v1/books', ['title' => 'Dom Casmurro', 'isbn' => '9788535914849'])
             ->assertCreated()
             ->assertJsonPath('data.title', 'Dom Casmurro');
    }

    public function test_cria_livro_sem_token_retorna_401(): void
    {
        $this->postJson('/api/v1/books', [])->assertUnauthorized();
    }
}

// terminal: php artisan make:test BookApiTest   e depois   php artisan test`,
        note: "getJson, postJson, putJson e deleteJson já enviam o header Accept: application/json. O Sanctum::actingAs simula um usuário logado sem precisar gerar token.",
      },
      {
        file: "consumindo uma API externa com Http",
        code: raw`use Illuminate\Support\Facades\Http;

$response = Http::withToken($token)      // Authorization: Bearer
    ->acceptJson()                       // Accept: application/json
    ->timeout(10)                        // desiste após 10 segundos
    ->get('https://api.exemplo.com/books', ['page' => 1]);

if ($response->successful()) {           // status 2xx
    $books = $response->json('data');    // lê a chave data do JSON
}

$response->throw();                      // lança exceção se for 4xx ou 5xx

// Enviando dados (POST com corpo JSON)
Http::post('https://api.exemplo.com/books', ['title' => 'Dom Casmurro']);`,
        note: "Aqui o seu Laravel é o cliente: ele chama a API de outro sistema (pagamento, CEP, clima). Os mesmos conceitos valem, mas agora você monta a requisição e lê a resposta.",
      },
    ],
    pitfalls: [
      "Sem o header Accept: application/json, erros de validação e de autenticação viram redirecionamento ou HTML em vez de JSON (422/401). É o motivo mais comum de “a API não funciona no Postman”.",
      "Route::apiResource() não cria create nem edit: API não tem formulário. Já o Route::resource() cria as 7 rotas.",
      "Desde o Laravel 11, routes/api.php não existe até você rodar php artisan install:api.",
      "As rotas de routes/api.php já têm o prefixo /api. Declarar Route::get('/api/books') ali geraria /api/api/books.",
      "Rotas da API são stateless: não usam sessão nem token CSRF. O @csrf do Blade não se aplica, e quem identifica o usuário é o token no header Authorization.",
      "Devolver o Model direto (return $book) expõe todas as colunas. Use um API Resource (ou $hidden) para controlar o que sai.",
      "401 e 403 não são a mesma coisa: 401 é “não sei quem você é” (sem token ou token inválido); 403 é “sei quem você é, mas não pode fazer isso”.",
      "O token do Sanctum só é mostrado uma vez, na criação. Quem perde precisa gerar outro, e quem vaza deve ter o token revogado.",
      "Autenticar não é autorizar: o auth:sanctum só confirma que há um usuário. Quem decide se ele pode editar aquele livro são as Policies, Gates ou abilities.",
      "CORS não substitui o token: ele só define se o navegador pode ler a resposta entre origens. Quem autentica e autoriza continua sendo o auth:sanctum e as Policies.",
      "Ser stateless não proíbe o servidor de guardar livros e contas no banco: a restrição trata da sessão de conversa entre requisições.",
      "DELETE /api/tokens/current com status 204 responde sem corpo: não há JSON com o token revogado.",
      "Escolha o status certo: 201 ao criar, 204 ao excluir, 404 quando não existe e 422 quando os dados são inválidos. Devolver 200 para tudo dificulta a vida de quem consome.",
    ],
    benefits: [
      "Um único back-end atende site, app mobile e outros sistemas, trocando só o formato da resposta",
      "Front-end e back-end evoluem separados (React, Vue, Angular ou mobile consomem o mesmo contrato)",
      "O Laravel entrega o essencial pronto: apiResource, Resources, Form Requests, Sanctum, rate limiting e testes",
      "Padrões como verbos HTTP e códigos de status tornam a API previsível e fácil de documentar",
      "Permite integrar o seu sistema com serviços externos, como pagamento, CEP e e-mail",
    ],
  },

  transacoes: {
    intro:
      "Uma transação agrupa várias gravações no banco de dados e garante que elas sejam tratadas como uma coisa só: ou todas são confirmadas (commit) ou todas são desfeitas (rollback). Isso é a atomicidade. Sem ela, um erro no meio do caminho deixa o sistema inconsistente, por exemplo um livro cadastrado sem os detalhes, ou uma matrícula registrada sem a vaga descontada. No Laravel, o jeito mais simples é DB::transaction(function () { ... }): se uma exceção sair da função, o Laravel faz o rollback e repassa o erro; se terminar normalmente, faz o commit.",
    analogy:
      "Pense em transferir dinheiro entre contas: tirar da conta A e colocar na conta B são dois passos. Se o sistema cair depois do primeiro, o dinheiro some. A transação é o combinado de que os dois passos acontecem juntos ou nenhum acontece, e o saldo volta exatamente como estava.",
    concepts: [
      { t: "Atomicidade", d: "As operações do grupo são confirmadas juntas ou desfeitas juntas. Pedido, itens e reserva de estoque entram na mesma transação, e se uma falhar, todas as alterações dela são desfeitas." },
      { t: "DB::transaction()", d: "Recebe uma função. Se uma exceção sair dela, o Laravel faz rollback e repassa a exceção. Se terminar sem exceção, faz commit automático." },
      { t: "Controle manual", d: "DB::beginTransaction() abre, DB::commit() só depois de todas as gravações darem certo, e DB::rollBack() no catch, seguido de throw para repassar o erro." },
      { t: "Capturar a exceção por dentro", d: "Se você captura a exceção dentro da função do DB::transaction() e deixa a função terminar normalmente, o Laravel enxerga sucesso e faz commit. Para desfazer, relance com throw." },
      { t: "Validar antes de abrir", d: "A validação do formulário acontece antes da transação. Dentro dela ficam só as gravações, para a transação durar pouco." },
      { t: "Gravar pelo relacionamento", d: "$book->detail()->create($data) preenche a chave estrangeira (book_id) automaticamente com o ID do livro recém-criado, sem o formulário precisar enviar esse valor." },
      { t: "Redirecionar depois do commit", d: "No cadastro bem-sucedido, o Controller só redireciona para a página do livro depois que a transação confirma as gravações." },
      { t: "Rollback não desfaz arquivo", d: "O rollback só atua no banco. Se uma capa já foi gravada no disco, o Controller precisa apagá-la explicitamente no catch." },
      { t: "Eloquent e Query Builder", d: "Ambos participam da mesma transação quando usam a conexão dela: commit e rollback valem para os dois." },
      { t: "Atomicidade ≠ concorrência", d: "A transação garante tudo-ou-nada, mas não impede, sozinha, que duas solicitações simultâneas ocupem a última vaga. É preciso conferir a disponibilidade e proteger o registro (por exemplo com lockForUpdate())." },
    ],
    example:
      "Cadastro de livro com detalhes: o Controller valida os dados e abre a transação. Dentro dela, Book::create() grava o livro e $book->detail()->create() grava os detalhes. Se a segunda gravação lançar uma exceção, o livro também é desfeito, e a exceção sai da transação. Se a capa já tinha sido gravada no disco, o catch a apaga. Só quando tudo dá certo o Controller redireciona para a página do livro.",
    snippets: [
      {
        file: "app/Http/Controllers/BookController.php",
        code: raw`use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;

public function store(Request $request)
{
    // 1. Valida ANTES de abrir a transação
    $data = $request->validate([
        'title' => ['required', 'string', 'max:255'],
        'isbn' => ['required', 'string'],
        'pages' => ['required', 'integer'],
        'cover' => ['nullable', 'image', 'max:2048'],
    ]);

    $coverPath = null;

    try {
        if ($request->hasFile('cover')) {
            $coverPath = $request->file('cover')->store('covers', 'public');
        }

        // 2. Só as gravações ficam dentro da transação
        $book = DB::transaction(function () use ($data, $coverPath) {
            $book = Book::create([
                'title' => $data['title'],
                'isbn' => $data['isbn'],
                'cover' => $coverPath,
            ]);

            // Pelo relacionamento: o book_id é preenchido sozinho
            $book->detail()->create(['pages' => $data['pages']]);

            return $book;
        });
    } catch (\Throwable $error) {
        // O rollback é só do banco: o arquivo precisa ser removido à mão
        if ($coverPath) Storage::disk('public')->delete($coverPath);
        throw $error;
    }

    // 3. Redireciona depois do commit
    return redirect()->route('books.show', $book);
}`,
        note: "Se qualquer gravação lançar exceção dentro do DB::transaction(), o Laravel desfaz o livro e repassa o erro. O catch fora da transação limpa o arquivo, que o rollback não alcança.",
      },
      {
        file: "controle manual (beginTransaction / commit / rollBack)",
        code: raw`DB::beginTransaction();

try {
    $book = Book::create($bookData);
    $book->detail()->create($detailData);

    DB::commit();            // só depois de TODAS as gravações darem certo
} catch (\Throwable $error) {
    DB::rollBack();          // desfaz tudo o que a transação gravou
    throw $error;            // repassa o erro
}

// Atenção: com DB::transaction(), se você capturar a exceção por dentro
// e a função terminar normalmente, o Laravel faz COMMIT.`,
        note: "Use o controle manual quando precisar de mais liberdade. Para o dia a dia, DB::transaction() já cuida de commit e rollback.",
      },
      {
        file: "matrícula com vagas limitadas",
        code: raw`DB::transaction(function () use ($student, $classroomId) {
    // Trava a linha da turma até o fim da transação (evita corrida)
    $classroom = Classroom::lockForUpdate()->findOrFail($classroomId);

    if ($classroom->available_seats < 1) {
        throw new \DomainException('Turma sem vagas.');
    }

    Enrollment::create([
        'student_id' => $student->id,
        'classroom_id' => $classroom->id,
    ]);

    $classroom->decrement('available_seats');
});`,
        note: "A matrícula e a baixa da vaga ficam juntas: nunca há vaga consumida sem matrícula, nem matrícula sem baixa. A conferência de disponibilidade e o lockForUpdate() protegem a última vaga contra duas solicitações simultâneas.",
      },
      {
        file: "tests/Feature/BookTransactionTest.php",
        code: raw`// Testa o rollback: simula uma falha logo após gravar o livro
public function test_book_is_rolled_back_when_details_fail(): void
{
    try {
        DB::transaction(function () {
            Book::create(['title' => 'Dom Casmurro', 'isbn' => '9788535914849']);

            throw new \RuntimeException('Falha simulada');
        });
    } catch (\RuntimeException $e) {
        // esperado
    }

    // O livro não pode ter ficado no catálogo
    $this->assertDatabaseMissing('books', ['title' => 'Dom Casmurro']);
}`,
        note: "O teste da apostila lança a exceção dentro da transação, logo após Book::create(), e confere se o livro ficou fora do catálogo.",
      },
    ],
    pitfalls: [
      "Validar dentro da transação ou depois do commit é o lugar errado: a validação vem antes de abrir a transação.",
      "Capturar a exceção dentro da função do DB::transaction() sem relançar faz o Laravel dar commit, mesmo com a falha.",
      "O rollback só alcança o banco. Arquivos gravados no disco precisam ser apagados à mão no catch.",
      "No controle manual, o commit vem só depois de todas as gravações, e o rollBack() fica no catch. Fazer commit no meio quebra a atomicidade.",
      "Redirecionar antes do commit pode mandar o usuário para uma página de algo que ainda não foi confirmado.",
      "Colocar a transação só em volta de uma gravação não protege nada: o que precisa andar junto precisa estar na mesma transação.",
      "Transação não resolve concorrência sozinha: sem conferir a disponibilidade e proteger o registro, duas solicitações simultâneas ainda podem ocupar a última vaga.",
      "Eloquent e Query Builder só entram na mesma transação se usarem a conexão dela.",
    ],
    benefits: [
      "Mantém o banco consistente: nada de registros pela metade",
      "O Laravel cuida de commit e rollback automaticamente com DB::transaction()",
      "Funciona igual com Eloquent e com o Query Builder",
      "Facilita testar falhas simulando exceções dentro da transação",
      "Dá base para regras críticas, como matrículas, pedidos e estoque",
    ],
  },
};


const QUESTIONS = {
  mvc: [
    {
      question: "Cliente-servidor e MVC representam o mesmo conceito?",
      options: [
        "Sim, os dois termos são sinônimos",
        "Não: cliente-servidor trata de localização e comunicação; MVC trata da organização das responsabilidades",
        "Cliente-servidor é uma variação do padrão MVC",
        "MVC define como o navegador se comunica com o servidor",
      ],
      correct: 1,
      curiosity: "Cliente-servidor explica como cliente e servidor se comunicam. MVC organiza a aplicação em Model, View e Controller. São conceitos diferentes e podem ser usados juntos.",
    },
    {
      question: "Numa biblioteca, quem calcula a multa por atraso, quem recebe a solicitação e quem mostra o resultado?",
      options: [
        "O Model calcula a multa, o Controller recebe e coordena a solicitação e a View apresenta o resultado",
        "A View calcula a multa, o Model coordena e o Controller apresenta",
        "O Controller calcula a multa e o Model apresenta o resultado",
        "Todos os três calculam a multa juntos",
      ],
      correct: 0,
      curiosity: "O Model concentra dados e regras; o Controller coordena a requisição; e a View apresenta o resultado ao usuário.",
    },
    {
      question: "O MVC garante, sozinho, um código perfeito e livre de manutenção?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "MVC ajuda a separar responsabilidades, mas não garante sozinho código perfeito nem elimina manutenção, testes ou organização.",
    },
    {
      question: "Para existir uma arquitetura em camadas, cada camada precisa estar num servidor diferente?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "Camadas são uma divisão lógica. Não é obrigatório que cada camada fique em um servidor diferente, mesmo que todas executem juntas.",
    },
    {
      question: "Qual o fluxo correto do MVC para listar livros?",
      options: [
        "Navegador → Controller → Model → Controller → View → navegador",
        "Navegador → Model → View → Controller → navegador",
        "Navegador → View → Model → Controller → navegador",
        "Navegador → Controller → View → Model → navegador",
      ],
      correct: 0,
      curiosity: "O navegador solicita; o Controller coordena; o Model busca os dados; o Controller os encaminha; a View apresenta; e o navegador recebe o HTML.",
    },
    {
      question: "O que é o MVC?",
      options: [
        "Um padrão que separa apresentação, controle das interações e dados e regras da aplicação",
        "Um protocolo de comunicação entre cliente e servidor",
        "Uma biblioteca de funções do PHP",
        "Um tipo de banco de dados relacional",
      ],
      correct: 0,
      curiosity: "Model representa dados e regras, View cuida da apresentação e Controller coordena interações e solicitações.",
    },
    {
      question: "Como o Laravel consegue servir de back-end para Web e mobile ao mesmo tempo?",
      options: [
        "As interfaces podem compartilhar dados e regras do back-end, usando a API como contrato de comunicação",
        "Cada interface precisa de um back-end totalmente separado",
        "O Laravel gera automaticamente um app mobile nativo",
        "O MySQL se conecta direto ao aplicativo mobile, sem back-end",
      ],
      correct: 0,
      curiosity: "Uma API permite que diferentes clientes consumam a mesma lógica e os mesmos dados do back-end.",
    },
    {
      question: "Qual é o papel do Controller no Laravel?",
      options: [
        "Receber os dados da requisição, coordenar a operação e devolver uma resposta adequada",
        "Armazenar diretamente os dados no banco, sem usar Models",
        "Definir a estrutura das tabelas do banco de dados",
        "Renderizar o HTML final enviado ao navegador",
      ],
      correct: 0,
      curiosity: "Controller coordena o fluxo; não deve ser confundido com migration, View ou banco de dados.",
    },
  ],

  frameworks: [
    {
      question: "Qual o benefício de um framework consolidado com convenções, como o Laravel?",
      options: [
        "Os integrantes conseguem localizar componentes com mais facilidade e reutilizar soluções para problemas comuns",
        "Ele elimina totalmente a necessidade de testes",
        "Ele impede qualquer erro de programação",
        "Ele obriga o uso de apenas uma linguagem para sempre",
      ],
      correct: 0,
      curiosity: "Convenções padronizam a estrutura e facilitam manutenção, colaboração e produtividade.",
    },
    {
      question: "Ao usar o Laravel, a aplicação deixa de ser programada em PHP?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "Laravel é um framework de PHP; ele fornece estrutura, ferramentas e convenções, mas não substitui a linguagem.",
    },
    {
      question: "Qual a diferença entre biblioteca e framework?",
      options: [
        "Nosso código normalmente chama a biblioteca, enquanto o framework também controla parte do fluxo e chama nosso código",
        "Biblioteca e framework são exatamente a mesma coisa",
        "O framework só pode ser chamado pela biblioteca",
        "Bibliotecas sempre controlam o fluxo da aplicação",
      ],
      correct: 0,
      curiosity: "Bibliotecas são chamadas pela aplicação quando necessário. Frameworks participam mais diretamente do fluxo da aplicação — isso é chamado de inversão de controle.",
    },
  ],

  migrations: [
    {
      question: "Como criar uma migration para adicionar a coluna isbn à tabela books?",
      options: [
        "php artisan make:migration add_isbn_to_books_table --table=books",
        "php artisan make:model add_isbn_to_books_table",
        "php artisan migrate add_isbn_to_books_table",
        "php artisan make:column isbn --table=books",
      ],
      correct: 0,
      curiosity: "make:migration cria o arquivo. --table=books indica que a migration altera uma tabela existente.",
    },
    {
      question: "Como tornar a coluna isbn opcional numa migration?",
      options: [
        "$table->string('isbn')->nullable();",
        "$table->string('isbn')->required();",
        "$table->nullable('isbn');",
        "$table->string('isbn')->unique();",
      ],
      correct: 0,
      curiosity: "Schema::table altera a tabela existente; string() cria o texto e nullable() permite ausência de valor.",
    },
    {
      question: "O que faz foreignId('category_id')->constrained() numa migration?",
      options: [
        "Cria category_id e a associa à coluna id da tabela categories",
        "Cria apenas um índice, sem nenhuma chave estrangeira",
        "Remove a coluna category_id da tabela",
        "Associa category_id à tabela books, e não a categories",
      ],
      correct: 0,
      curiosity: "Pelas convenções do Laravel, constrained() cria a chave estrangeira para categories.id automaticamente.",
    },
    {
      question: "Qual a relação entre migration, tabela e Model?",
      options: [
        "A migration cria ou altera books, a tabela armazena os livros e o Model Book manipula os registros",
        "O Model cria a tabela toda vez que a aplicação inicia",
        "A tabela gera a migration automaticamente",
        "Migration e Model são exatamente a mesma coisa",
      ],
      correct: 0,
      curiosity: "Migration define estrutura; tabela guarda dados; Model representa a entidade e permite trabalhar com seus registros.",
    },
    {
      question: "Quais comandos usar para aplicar, checar o estado e desfazer migrations?",
      options: [
        "php artisan migrate / migrate:status / migrate:rollback",
        "php artisan db:seed / migrate:fresh / migrate:reset",
        "php artisan make:migration / serve / tinker",
        "php artisan migrate:install (apenas esse)",
      ],
      correct: 0,
      curiosity: "migrate aplica as pendentes; migrate:status mostra o estado; migrate:rollback desfaz o último lote.",
    },
    {
      question: "O comando migrate:fresh --seed preserva os dados que já existiam?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "migrate:fresh apaga todas as tabelas, recria a estrutura e depois executa os seeders. Não preserva dados existentes.",
    },
  ],

  models: [
    {
      question: "O Model é apenas outro nome para uma tabela do banco?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "O Model representa dados e comportamentos da entidade e pode conter relacionamentos, transformações, cálculos e regras. Ele não é simplesmente uma tabela.",
    },
    {
      question: "Como representar a relação 1:1 entre Book e BookDetail?",
      options: [
        "Book usa hasOne(), BookDetail usa belongsTo(), e book_id recebe unique()",
        "Book usa belongsToMany() e BookDetail usa hasMany()",
        "Ambos usam hasMany() entre si",
        "book_id não precisa de nenhuma restrição especial",
      ],
      correct: 0,
      curiosity: "Como book_id está em book_details e um livro pode ter no máximo um detalhe, unique() impede duplicação do mesmo livro.",
    },
    {
      question: "Num relacionamento um-para-muitos, a chave estrangeira normalmente fica no lado 'muitos' (ex: author_id em books)?",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "Em um relacionamento um-para-muitos, a chave estrangeira normalmente fica no lado muitos. Assim, vários books podem apontar para um author.",
    },
    {
      question: "Para que serve o atributo $fillable no Model?",
      options: [
        "Autorizar esses atributos a serem preenchidos em conjunto, como em Book::create()",
        "Criar automaticamente as colunas da tabela",
        "Validar o formato dos dados enviados",
        "Definir quais atributos aparecem na View",
      ],
      correct: 0,
      curiosity: "Fillable controla mass assignment. Ele não cria colunas, não valida valores e não substitui autorização.",
    },
    {
      question: "Os Models podem conter relacionamentos, transformações, cálculos e regras relacionadas à entidade?",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "Sim — Models podem conter relacionamentos, transformações, cálculos e regras relacionadas à entidade.",
    },
    {
      question: "Como criar o Model Book no Laravel?",
      options: [
        "php artisan make:model Book",
        "php artisan make:table Book",
        "php artisan create:model Book",
        "php artisan model:new Book",
      ],
      correct: 0,
      curiosity: "Pela convenção, um Model singular Book se relaciona à tabela plural books (app/Models/Book.php).",
    },
    {
      question: "Como representar 'um Author tem vários Books'?",
      options: [
        "A chave author_id fica em books; Author usa hasMany() e Book usa belongsTo()",
        "A chave book_id fica em authors; Author usa belongsTo()",
        "Author e Book usam belongsToMany() entre si",
        "Não é necessária nenhuma chave estrangeira",
      ],
      correct: 0,
      curiosity: "Author é o lado um; Book é o lado muitos. A foreign key fica em books.",
    },
    {
      question: "Declarar hasMany()/belongsTo() no Model já cria a coluna e a restrição da foreign key no banco?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "belongsTo() e hasMany() configuram o relacionamento no código. A coluna e a restrição da foreign key precisam ser criadas por migration.",
    },
    {
      question: "$fillable substitui a necessidade de validação dos dados?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "Fillable controla mass assignment. Validação deve continuar sendo feita com validate(), Form Requests ou mecanismo equivalente.",
    },
    {
      question: "O que fazem create(), save() e delete() no Eloquent?",
      options: [
        "create() insere e devolve o Model criado, save() pode inserir ou atualizar e delete() remove o registro representado",
        "create() apenas busca um registro existente",
        "save() sempre cria um novo registro, nunca atualiza",
        "delete() apaga a tabela inteira",
      ],
      correct: 0,
      curiosity: "create() persiste um novo registro; save() persiste novo ou existente; delete() remove o registro.",
    },
    {
      question: "Qual a diferença entre $book->categories e $book->categories()?",
      options: [
        "A propriedade devolve a coleção relacionada; o método devolve um objeto para consultar ou modificar a relação",
        "Não há nenhuma diferença entre os dois",
        "$book->categories() sempre apaga a relação",
        "$book->categories sempre executa uma nova consulta a cada uso",
      ],
      correct: 0,
      curiosity: "A propriedade acessa os dados relacionados. O método retorna o relacionamento, permitindo filtros e operações como where, attach e detach.",
    },
  ],

  eloquent: [
    {
      question: "Como salvar campos extras (featured, position) na tabela pivot de uma relação N:N?",
      options: [
        "Passar os valores para attach() e configurar withPivot('featured','position') no relacionamento",
        "Salvar esses campos diretamente na tabela categories",
        "Usar apenas fillable no Model Category",
        "Esses campos não podem ser salvos na pivot",
      ],
      correct: 0,
      curiosity: "featured e position pertencem ao vínculo livro-categoria. attach() pode gravá-los na pivot e withPivot() permite acessá-los.",
    },
    {
      question: "Como representar a relação muitos-para-muitos entre Book e Category?",
      options: [
        "Uma tabela pivot, como book_category, guarda as associações; os dois Models usam belongsToMany()",
        "Adicionando category_id diretamente na tabela books",
        "Usando hasOne() nos dois Models",
        "Não é possível representar N:N no Eloquent",
      ],
      correct: 0,
      curiosity: "A pivot representa os vínculos entre os dois lados do relacionamento N:N.",
    },
    {
      question: "attach() e detach() apagam os registros principais (não apenas os vínculos)?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "attach() cria vínculos na pivot; detach() remove esses vínculos. Eles não apagam os registros principais.",
    },
    {
      question: "Qual a relação entre migration, Model e Eloquent?",
      options: [
        "A migration define a estrutura do banco, o Model representa dados e comportamentos, e o Eloquent liga Models e tabelas",
        "Eloquent substitui completamente a necessidade de Models",
        "Migration e Eloquent são a mesma ferramenta",
        "O Model define a estrutura do banco de dados",
      ],
      correct: 0,
      curiosity: "Eloquent é o ORM do Laravel e permite manipular dados por meio dos Models.",
    },
    {
      question: "Por que $book->title funciona mesmo sem uma propriedade PHP declarada?",
      options: [
        "O Eloquent mantém os valores internamente como atributos fornecidos pela classe base Model",
        "O PHP cria a propriedade automaticamente ao rodar migrate",
        "$book->title é um método mágico sem relação com o banco",
        "Isso só funciona se declararmos public $title na classe",
      ],
      correct: 0,
      curiosity: "A classe Model do Eloquent trata atributos recuperados do banco, permitindo acesso como $book->title sem declarar uma propriedade PHP tradicional.",
    },
    {
      question: "Qual a função de where(), orderBy() e get() numa consulta Eloquent?",
      options: [
        "where() e orderBy() constroem a consulta, enquanto get() a executa e devolve uma coleção",
        "get() constrói a consulta e where() a executa",
        "orderBy() executa a consulta imediatamente",
        "Nenhum desses métodos pode ser combinado",
      ],
      correct: 0,
      curiosity: "where filtra, orderBy ordena e get executa a consulta, retornando uma Collection.",
    },
    {
      question: "Qual a relação entre migration, Model e ORM?",
      options: [
        "A migration define a estrutura, o Model representa a entidade e o ORM manipula os registros pelos Models",
        "O ORM define a estrutura das tabelas",
        "A migration manipula os registros da tabela",
        "Model e ORM são a mesma ferramenta",
      ],
      correct: 0,
      curiosity: "Migration = estrutura; Model = entidade; ORM/Eloquent = mapeamento e manipulação objeto-relacional.",
    },
    {
      question: "Qual a finalidade de um ORM como o Eloquent?",
      options: [
        "Fazer o mapeamento entre tabelas/registros do banco e classes/objetos da aplicação",
        "Substituir totalmente o banco de dados",
        "Gerar HTML para as Views",
        "Controlar as rotas da aplicação",
      ],
      correct: 0,
      curiosity: "ORM significa Object-Relational Mapping. O Eloquent faz esse mapeamento no Laravel.",
    },
    {
      question: "Como buscar livros já carregando author e categories numa única operação eficiente?",
      options: [
        "Book::with(['author', 'categories'])->get()",
        "Book::all()->author()->categories()",
        "Book::find('author', 'categories')",
        "Book::where('author')->get('categories')",
      ],
      correct: 0,
      curiosity: "with() faz eager loading dos relacionamentos e ajuda a evitar o problema N+1 ao listar os livros.",
    },
    {
      question: "Qual a diferença entre find() e findOrFail()?",
      options: [
        "find() devolve um Model ou null; findOrFail() devolve um Model ou lança uma exceção",
        "Os dois sempre lançam uma exceção quando não encontram",
        "find() sempre lança exceção e findOrFail() devolve null",
        "Não há diferença entre os dois métodos",
      ],
      correct: 0,
      curiosity: "find() permite tratar a ausência manualmente; findOrFail() dispara uma exceção quando não encontra.",
    },
    {
      question: "Usar Book::all() é uma boa prática para tabelas com milhares de registros?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "all() tenta carregar todos os registros de uma vez. Para listas grandes, use paginação, como paginate(10).",
    },
    {
      question: "Acessar $author->books dentro de um foreach pode gerar uma consulta extra por autor (problema N+1)?",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "Pode ocorrer uma consulta para os livros e uma nova consulta para cada autor acessado. Isso é o problema N+1.",
    },
    {
      question: "paginate(10) e withQueryString() ajudam a manter filtros entre páginas de uma listagem?",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "paginate(10) mostra até 10 registros por página; withQueryString() preserva filtros e parâmetros da URL entre páginas.",
    },
    {
      question: "O que faz sync([1,3,5]) numa relação N:N?",
      options: [
        "Mantém na pivot exatamente essas associações, criando as ausentes e removendo as demais",
        "Apaga todas as categorias da tabela categories",
        "Adiciona os IDs sem nunca remover nenhum vínculo antigo",
        "sync() só funciona em relações 1:1",
      ],
      correct: 0,
      curiosity: "sync sincroniza os vínculos da pivot com a lista informada; não apaga as categorias da tabela categories.",
    },
  ],

  seeders: [
    {
      question: "Qual a diferença entre make(), create() e count(10)->create() numa Factory?",
      options: [
        "make() cria um Model não persistido, create() grava no banco e count(10)->create() insere dez registros",
        "make() sempre grava no banco, create() não",
        "count() define o número de colunas da tabela",
        "Não há diferença entre make() e create()",
      ],
      correct: 0,
      curiosity: "make fica em memória; create salva; count define quantos Models serão criados.",
    },
    {
      question: "Como executar todos os seeders ou apenas um Seeder específico?",
      options: [
        "php artisan db:seed executa o DatabaseSeeder, e --class=LibrarySeeder executa o Seeder específico",
        "php artisan migrate executa os seeders automaticamente",
        "Seeders só podem ser executados manualmente pelo phpMyAdmin",
        "php artisan seed:all é o único comando disponível",
      ],
      correct: 0,
      curiosity: "O DatabaseSeeder normalmente coordena outros seeders. --class permite executar um Seeder específico.",
    },
    {
      question: "Por que usar um Seeder no cenário da biblioteca, em vez de inserir dados manualmente?",
      options: [
        "Porque o Seeder pode coordenar quantidades, ordem e relações, combinando dados fixos e gerados por Factories",
        "Porque o Seeder é a única forma de criar uma tabela",
        "Porque o Seeder substitui completamente as migrations",
        "Seeders não podem usar Factories",
      ],
      correct: 0,
      curiosity: "Um Seeder pode criar categorias, autores, livros, detalhes e vínculos na ordem necessária.",
    },
    {
      question: "firstOrCreate() reutiliza registros existentes, enquanto Factories normalmente criam novos a cada execução?",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "firstOrCreate reutiliza registros existentes quando encontra correspondência; Factories normalmente criam novos registros em cada execução.",
    },
    {
      question: "fake()->unique() dentro de uma Factory substitui a restrição unique() da migration?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "fake()->unique() evita repetições durante uma geração específica. unique() no banco é a garantia estrutural contra duplicatas.",
    },
    {
      question: "Qual a relação entre migration, Factory e Seeder?",
      options: [
        "A migration define a estrutura, a Factory descreve valores de exemplo e o Seeder coordena a inserção dos dados",
        "A Factory define a estrutura das tabelas",
        "O Seeder substitui a necessidade de Models",
        "Migration e Factory são a mesma coisa",
      ],
      correct: 0,
      curiosity: "Migration cuida da estrutura; Factory gera dados; Seeder organiza a carga de dados.",
    },
    {
      question: "Para que serve a trait HasFactory num Model?",
      options: [
        "Disponibilizar o método estático factory(), sem substituir os relacionamentos e demais configurações",
        "Criar automaticamente a migration da tabela",
        "Substituir por completo o Eloquent",
        "Impedir que o Model seja usado em Seeders",
      ],
      correct: 0,
      curiosity: "Com HasFactory, podemos usar Book::factory()->create() e outros métodos de Factory.",
    },
    {
      question: "O que o método definition() faz numa Factory?",
      options: [
        "Devolve os valores padrão de um registro, podendo usar fake() para gerar dados fictícios",
        "Executa as migrations da tabela",
        "Define as rotas do recurso",
        "Apaga os registros antes de criar novos",
      ],
      correct: 0,
      curiosity: "definition() descreve os atributos que serão usados quando a Factory criar um Model.",
    },
    {
      question: "Num Seeder, o que fazem for(), has() e attach()?",
      options: [
        "for() associa o livro ao autor, has() cria o detalhe relacionado e attach() insere a associação na pivot",
        "Os três métodos fazem exatamente a mesma coisa",
        "attach() cria uma nova tabela no banco",
        "for() e has() só funcionam fora de Seeders",
      ],
      correct: 0,
      curiosity: "for trabalha com o relacionamento pai; has cria relacionados; attach cria vínculo em pivot.",
    },
  ],

  controllers: [
    {
      question: "Route::resource() cria automaticamente as Views e as migrations do recurso?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "Route::resource() registra as rotas CRUD convencionais. Não cria Views nem migrations automaticamente.",
    },
    {
      question: "Como garantir que o ISBN continue único ao atualizar um livro, sem bloquear o próprio registro?",
      options: [
        "Usar Rule::unique('books','isbn')->ignore($book) e atualizar o Model só com os dados validados",
        "Remover totalmente a validação de unique() na atualização",
        "Sempre criar um novo registro em vez de atualizar",
        "Aplicar unique() apenas na View",
      ],
      correct: 0,
      curiosity: "ignore($book) permite que o próprio registro mantenha seu ISBN, mas impede usar o ISBN de outro livro.",
    },
    {
      question: "O route model binding, ao gerar 404 para um registro inexistente, já cuida da autorização de quem pode acessá-lo?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "Binding localiza o Model e pode gerar 404 se ele não existir. Permissões precisam de Policies, Gates ou autorização equivalente.",
    },
    {
      question: "Como criar o BookController e ligar a rota GET /books a ele?",
      options: [
        "php artisan make:controller BookController e Route::get('/books', [BookController::class, 'index'])",
        "php artisan make:model BookController",
        "Route::controller('/books', BookController)",
        "php artisan make:route BookController",
      ],
      correct: 0,
      curiosity: "O comando cria o Controller e a rota direciona GET /books para a action index.",
    },
    {
      question: "Como aplicar um filtro ?title=Laravel apenas quando o parâmetro for enviado?",
      options: [
        "Receber Request $request, ler $request->input('title') e usar filled('title') antes de filtrar",
        "Aplicar o filtro sempre, mesmo sem o parâmetro",
        "Usar apenas $request->all() sem nenhuma verificação",
        "filled() não pode ser usado com input()",
      ],
      correct: 0,
      curiosity: "filled() verifica se há valor e input() recupera o parâmetro. Assim o filtro só é aplicado quando necessário.",
    },
    {
      question: "Quais são formas comuns de resposta de uma action?",
      options: [
        "view() prepara uma View com dados, redirect()->route() direciona o navegador e response()->json() devolve JSON",
        "Toda action deve sempre devolver apenas texto puro",
        "response()->json() só funciona em Models",
        "redirect() só pode ser usado dentro de Migrations",
      ],
      correct: 0,
      curiosity: "São formas diferentes de responder a uma requisição conforme o tipo de cliente e operação.",
    },
    {
      question: "Em show(Book $book) numa rota /books/{book}, o que o Laravel faz automaticamente?",
      options: [
        "Procura o registro correspondente, entrega o Model à action e responde com 404 se não o encontrar",
        "Sempre cria um novo Book, mesmo que o ID não exista",
        "Ignora o parâmetro {book} da URL",
        "Retorna sempre uma lista com todos os livros",
      ],
      correct: 0,
      curiosity: "Isso é o route model binding implícito.",
    },
    {
      question: "Quais actions de um Resource Controller exibem formulários, persistem dados e excluem um registro?",
      options: [
        "create e edit exibem formulários; store e update persistem dados; destroy exclui",
        "index e show fazem exclusão de registros",
        "store exibe formulário e create persiste dados",
        "Um Resource Controller não possui action de exclusão",
      ],
      correct: 0,
      curiosity: "Também: index lista e show exibe um registro específico.",
    },
  ],

  blade: [
    {
      question: "@csrf protege o formulário contra CSRF e @method('PUT') simula métodos que o HTML não envia diretamente?",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "@csrf protege o formulário contra CSRF. @method('PUT') ou @method('DELETE') permite representar métodos que formulários HTML não enviam diretamente.",
    },
    {
      question: "É uma boa prática fazer consultas e exclusões diretamente dentro de um arquivo Blade?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "Blade deve se concentrar na apresentação. Consultas e alterações devem ser coordenadas fora da View.",
    },
    {
      question: "old() e @error eliminam a necessidade de validação no servidor?",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "old() recupera entradas anteriores e @error exibe mensagens. Nenhum dos dois substitui a validação no servidor.",
    },
    {
      question: "$books->links('partials.pagination') junto com withQueryString() permite personalizar a paginação mantendo os filtros?",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "$books->links('partials.pagination') renderiza links usando uma View de paginação; withQueryString() mantém os filtros da URL.",
    },
    {
      question: "O Laravel pode renderizar Blade no servidor e, ao mesmo tempo, oferecer uma API para outros front-ends?",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "Laravel pode renderizar Blade no servidor e também fornecer APIs para front-ends separados ou aplicativos móveis.",
    },
    {
      question: "Como exibir o título de um livro no Blade escapando caracteres especiais do HTML?",
      options: [
        "Usando {{ $book->title }}, que escapa caracteres especiais do HTML",
        "Usando {!! $book->title !!}, que também escapa o conteúdo",
        "Só é possível exibir dados no Blade com PHP puro",
        "{{ }} nunca escapa nenhum tipo de conteúdo",
      ],
      correct: 0,
      curiosity: "{{ }} faz escaping da saída. {!! !!} renderiza sem escaping e exige conteúdo confiável/sanitizado.",
    },
    {
      question: "O que faz return view('books.index', ['books' => $books])?",
      options: [
        "Renderiza books.index e disponibiliza os dados na variável $books da View",
        "Cria uma nova tabela chamada books.index",
        "Redireciona o navegador para /books/index",
        "Executa uma migration chamada books.index",
      ],
      correct: 0,
      curiosity: "books.index corresponde normalmente a resources/views/books/index.blade.php.",
    },
    {
      question: "O que é o Blade?",
      options: [
        "É o mecanismo de templates do Laravel, processado no servidor para gerar o HTML enviado ao navegador",
        "É o ORM oficial do Laravel",
        "É um comando do Composer para instalar pacotes",
        "É o servidor web usado pelo Laravel",
      ],
      correct: 0,
      curiosity: "Blade oferece diretivas como @if, @foreach, @forelse, @include, @extends e @section.",
    },
    {
      question: "Como montar um formulário de atualização (PUT) de livro usando HTML puro?",
      options: [
        "Usar method='POST', a rota books.update, @csrf e @method('PUT')",
        "Usar method='PUT' diretamente na tag <form>",
        "Formulários HTML não precisam de @csrf para atualizar dados",
        "@method só funciona com o verbo GET",
      ],
      correct: 0,
      curiosity: "HTML envia POST; @method('PUT') informa ao Laravel a intenção de atualização; @csrf protege o formulário.",
    },
    {
      question: "Numa interface de biblioteca: o que pertence ao vínculo livro-categoria e o que apenas liga livro e autor?",
      options: [
        "author_id liga livro e autor; featured e position ficam na pivot; desassociar remove só o vínculo, não a categoria",
        "featured e position ficam na tabela authors",
        "Desassociar uma categoria sempre apaga a categoria do banco",
        "author_id fica salvo na tabela pivot",
      ],
      correct: 0,
      curiosity: "author_id liga livro e autor. featured/position ficam na pivot. detach remove somente o vínculo.",
    },
    {
      question: "Como um layout Blade reserva áreas e uma página preenche esse conteúdo?",
      options: [
        "O layout reserva áreas com @yield; a página usa @extends e preenche com @section",
        "O layout usa @extends e a página usa @yield",
        "@section só pode ser usado uma vez por projeto inteiro",
        "Layouts Blade não podem ser reaproveitados entre páginas",
      ],
      correct: 0,
      curiosity: "O layout define espaços; a página herda o layout e fornece o conteúdo.",
    },
    {
      question: "Como reaproveitar o mesmo formulário nas telas de cadastro e edição, mostrando entradas antigas e erros?",
      options: [
        "Incluir um parcial com @include, usar old() para recuperar entradas e @error para exibir a mensagem",
        "Duplicar o formulário inteiro em cada tela",
        "old() só funciona em telas de cadastro, nunca de edição",
        "@error não pode ser usado dentro de um @include",
      ],
      correct: 0,
      curiosity: "O parcial evita duplicação; old recupera entradas após erro; @error mostra a mensagem de validação.",
    },
    {
      question: "Qual diretiva combina a repetição de uma lista com o tratamento de quando ela está vazia?",
      options: [
        "@forelse, combinado com @empty",
        "@foreach, combinado com @unless",
        "@if, combinado com @while",
        "@include, combinado com @section",
      ],
      correct: 0,
      curiosity: "forelse percorre a coleção e empty define o conteúdo exibido quando não há registros.",
    },
  ],

  auth: [
    {
      question: "No Blade, @can('update', $book) controla a exibição do botão Editar. Onde a aplicação deve verificar a permissão quando recebe a requisição que grava a alteração?",
      options: [
        "No layout Blade, envolvendo o botão Editar também com @auth.",
        "Somente na rota que abre o formulário de edição.",
        "No formulário, enviando o papel exibido no menu junto com os dados do livro.",
        "Na rota ou no Controller que recebe a requisição, consultando a permissão update para aquele livro.",
        "No grupo da rota, usando apenas o middleware auth.",
      ],
      correct: 3,
      curiosity: "O @can só controla a interface. A segurança real fica no servidor, na requisição que grava ($this->authorize(), Gate::authorize() ou ->can() na rota).",
    },
    {
      question: "Dentro de uma action autenticada, $request->user()->can('update', $book) devolve um valor booleano.",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "can() consulta a Gate/Policy e devolve true ou false, sem lançar exceção. Já authorize() lança AuthorizationException (403).",
    },
    {
      question: "O campo role precisa estar em $fillable para que o Controller administrativo consiga atribuir um papel explicitamente a um usuário.",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "$fillable só afeta atribuição em massa. Com $user->role = 'admin'; $user->save(); não é necessário. Deixar role fora evita escalada de privilégio.",
    },
    {
      question: "Por que a apostila define um Gate chamado manage-catalog para os CRUDs de autores e categorias?",
      options: [
        "Para manter a sessão ativa enquanto o usuário alterna entre os cadastros.",
        "Para carregar o autor e a categoria de um livro antes de exibir a página.",
        "Para reutilizar nesses CRUDs a regra de exclusão de um livro específico.",
        "Para escolher qual Policy consultar a partir do livro exibido no catálogo.",
        "Para reunir uma regra de acesso administrativo que independe de um livro específico.",
      ],
      correct: 4,
      curiosity: "Gates servem para permissões gerais, sem um registro específico. Policies organizam ações de um Model.",
    },
    {
      question: "Na biblioteca da apostila, qual operação uma pessoa com o papel de bibliotecário pode realizar?",
      options: [
        "Cadastrar uma categoria no catálogo.",
        "Excluir um livro do catálogo.",
        "Associar a um livro uma categoria já cadastrada.",
        "Alterar o papel de uma conta de usuário.",
        "Editar o cadastro de um autor.",
      ],
      correct: 2,
      curiosity: "O bibliotecário cadastra e edita livros e mantém detalhes e associações. Excluir livros, CRUDs de autores/categorias e usuários ficam com o administrador.",
    },
    {
      question: "A rota de atualização de livros está dentro de um grupo com middleware auth e usa can('update', 'book'). Qual é o papel de cada verificação?",
      options: [
        "auth exige o papel de administrador. can verifica se o livro existe.",
        "auth exige login. can verifica a permissão de atualizar o livro indicado por {book}.",
        "auth verifica a permissão de atualizar o livro. can exige login.",
        "auth valida os campos do formulário. can identifica o usuário pela sessão.",
        "auth exige login. can verifica uma permissão geral de catálogo, sem considerar a ação update.",
      ],
      correct: 1,
      curiosity: "auth identifica (login); can autoriza (Policy update para o livro resolvido por {book}). Negação gera 403.",
    },
    {
      question: "Antes de excluir um livro, a action destroy() executa Gate::authorize('delete', $book). Se a Policy negar a permissão, o que acontece?",
      options: [
        "A verificação retorna false e a action continua até a exclusão.",
        "A action busca outro livro para o qual o usuário tenha permissão.",
        "A requisição é redirecionada à lista com a mensagem de exclusão concluída.",
        "A requisição é interrompida com status 403 antes que o livro seja excluído.",
        "A sessão é encerrada e a action redireciona o usuário para o login.",
      ],
      correct: 3,
      curiosity: "Gate::authorize() lança exceção convertida em 403. O $book->delete() nunca é executado e a sessão continua ativa.",
    },
    {
      question: "No exemplo da apostila, a action de logout invalida a sessão atual.",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "O logout executa Auth::logout(), session()->invalidate() e session()->regenerateToken().",
    },
    {
      question: "No AuthController da apostila, como a senha recebida do formulário deve ser usada na tentativa de login?",
      options: [
        "Aplicar Hash::make() à senha informada e enviar o resultado a Auth::attempt().",
        "Enviar a senha a Auth::attempt() e deixar a Policy verificar se o e-mail da conta existe.",
        "Enviar apenas o e-mail a Auth::attempt(), pois a validação do campo de senha já confirma a identidade.",
        "Comparar diretamente a senha digitada com o valor da coluna password antes de chamar Auth::attempt().",
        "Enviar o e-mail e a senha recebida a Auth::attempt(), que confere a senha usando o hash armazenado.",
      ],
      correct: 4,
      curiosity: "A senha vai como veio do formulário. O attempt() compara com o hash guardado. O hash é usado só ao armazenar a senha.",
    },
    {
      question: "Sem login, Auth::user() retorna uma conta padrão com o papel cliente.",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "Sem login a consulta retorna null. O padrão cliente existe só na coluna role de contas já criadas.",
    },
    {
      question: "Qual chamada no Controller consulta a permissão para cadastrar um novo livro?",
      options: [
        "Gate::authorize('create', Book::class);",
        "Gate::authorize('create', $book);",
        "Gate::authorize('update', Book::class);",
        "Gate::authorize('viewAny', Book::class);",
        "Gate::authorize('create', User::class);",
      ],
      correct: 0,
      curiosity: "Sem registro existente, passa-se a classe do Model. create recebe apenas o usuário.",
    },
    {
      question: "Uma pessoa entra na biblioteca com e-mail e senha válidos. Ao tentar excluir um livro, recebe a mensagem de acesso proibido. O que aconteceu?",
      options: [
        "A autenticação falhou, embora a exclusão do livro tenha sido autorizada.",
        "A autenticação foi bem-sucedida, mas a autorização para excluir o livro foi negada.",
        "A autenticação foi concluída e a exclusão de livros foi bloqueada para todos os papéis.",
        "A autenticação precisa ser repetida a cada exclusão, mesmo com a sessão ativa.",
        "A mensagem de acesso proibido indica que a aplicação encerrou a sessão da pessoa.",
      ],
      correct: 1,
      curiosity: "Autenticação identifica; autorização verifica permissões. O 403 vem da BookPolicy: só o administrador exclui.",
    },
  ],

  storage: [
    {
      question: "O atributo accept do campo de upload substitui a validação do tipo e do tamanho da imagem no servidor.",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "O accept só filtra a seleção no navegador e pode ser contornado. A validação no servidor é obrigatória (JPG, PNG ou WebP até 2 MB).",
    },
    {
      question: "Ao configurar um disco s3, o Laravel transfere automaticamente para o bucket as capas que já estavam no disco local.",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "Mudar a configuração não migra arquivos antigos. É preciso copiar os objetos e conferir caminhos e permissões.",
    },
    {
      question: "Duas instâncias da biblioteca rodam em servidores com discos independentes. Qual mudança permite que as duas abram as mesmas capas recém-enviadas?",
      options: [
        "Criar public/storage em cada servidor e manter as capas em pastas locais independentes.",
        "Usar o mesmo nome de disco public em cada servidor e manter os arquivos separados.",
        "Configurar as duas instâncias para acessar o mesmo bucket em um serviço de armazenamento de objetos.",
        "Gravar as capas apenas no disco local da instância que recebe cada upload e compartilhar apenas os caminhos.",
        "Manter um bucket separado por servidor e salvar nas duas instâncias apenas o nome de cada arquivo.",
      ],
      correct: 2,
      curiosity: "Um armazenamento de objetos compartilhado (S3, R2, Spaces) é a solução para várias instâncias.",
    },
    {
      question: "A biblioteca gravou uma capa em storage/app/public/covers/abc.jpg e o link de Storage já existe. Que valor deve ficar em cover e que endereço o navegador deve abrir?",
      options: [
        "Guardar /storage/covers/abc.jpg e abrir /covers/abc.jpg.",
        "Guardar storage/app/public/covers/abc.jpg e abrir /storage/app/public/covers/abc.jpg.",
        "Guardar abc.jpg e abrir /public/images/abc.jpg.",
        "Guardar covers/abc.jpg e abrir /public/storage/covers/abc.jpg.",
        "Guardar covers/abc.jpg e abrir /storage/covers/abc.jpg.",
      ],
      correct: 4,
      curiosity: "O banco guarda o caminho relativo ao disco. A URL usa /storage/, via asset('storage/' . $book->cover). public/ não aparece na URL.",
    },
    {
      question: "Considere $disk = Storage::disk('public'). Qual chamada verifica se covers/abc.jpg existe nesse disco?",
      options: [
        "$disk->exists('covers/abc.jpg')",
        "$disk->url('covers/abc.jpg')",
        "$disk->download('covers/abc.jpg')",
        "$disk->delete('covers/abc.jpg')",
        "$disk->put('covers/abc.jpg', 'Conteúdo')",
      ],
      correct: 0,
      curiosity: "exists() devolve booleano. url() gera endereço, download() monta resposta, delete() remove e put() grava.",
    },
    {
      question: "Um livro já tem capa e recebe outra imagem na edição. Em que ordem o exemplo faz a troca quando todas as operações dão certo?",
      options: [
        "Excluir a capa antiga, gravar a nova e salvar o novo caminho.",
        "Gravar a nova capa, excluir a antiga e salvar o novo caminho.",
        "Salvar o novo caminho, excluir a capa antiga e gravar a nova.",
        "Gravar a nova capa, salvar o novo caminho e excluir a capa antiga.",
        "Salvar o novo caminho, gravar a nova capa e excluir a antiga.",
      ],
      correct: 3,
      curiosity: "A antiga só é excluída por último. Se o banco falhar, a nova é removida e a anterior permanece.",
    },
    {
      question: "No exemplo, qual par de operações remove o livro do banco e a imagem da capa do disco? Considere que $path contém o caminho da capa.",
      options: [
        "$book->delete() e Storage::disk('public')->delete($path).",
        "$book->delete() e Storage::disk('public')->exists($path).",
        "$book->delete() e Storage::disk('public')->download($path).",
        "Salvar null em cover e chamar Storage::disk('public')->delete($path).",
        "Salvar null em cover e chamar Storage::disk('public')->url($path).",
      ],
      correct: 0,
      curiosity: "Banco e disco são independentes: um comando remove o registro e outro remove o arquivo.",
    },
    {
      question: "Quando cover é nulo, a biblioteca exibe a capa padrão que fica em public/images.",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "A View usa asset('images/cover-default.svg'). A capa padrão é parte da interface e não é guardada em cover.",
    },
    {
      question: "Se o usuário editar somente o título e deixar a capa como está no formulário, o exemplo mantém o caminho e o arquivo da capa atual.",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "Sem nova imagem e sem marcar Remover a capa atual, nada muda na capa.",
    },
    {
      question: "Qual configuração no elemento form permite ao navegador enviar a imagem escolhida junto com os outros campos?",
      options: [
        "enctype=\"application/json\"",
        "enctype=\"multipart/form-data\"",
        "enctype=\"application/x-www-form-urlencoded\"",
        "enctype=\"text/plain\"",
        "accept=\"image/jpeg,image/png,image/webp\"",
      ],
      correct: 1,
      curiosity: "multipart/form-data envia arquivos. O accept é atributo do input, não do form.",
    },
    {
      question: "Na configuração da apostila, o que o comando php artisan storage:link faz?",
      options: [
        "Copia os arquivos de storage/app/public para a pasta public/storage.",
        "Move os arquivos de storage/app/public para a pasta public/images.",
        "Muda o disco padrão da aplicação para public no arquivo .env.",
        "Cria em public/storage um link simbólico que aponta para storage/app/public.",
        "Cria em storage/app/public um link simbólico que aponta para public/images.",
      ],
      correct: 3,
      curiosity: "É um atalho para a pasta: os arquivos continuam no mesmo lugar, sem cópia.",
    },
    {
      question: "A biblioteca vai guardar comprovantes que apenas usuários autorizados podem abrir. Qual solução segue a orientação da apostila?",
      options: [
        "Salvar os comprovantes no disco public e exibir o link apenas na tela de quem tem acesso.",
        "Salvar os comprovantes em um disco privado e entregá-los por uma rota que verifica a permissão.",
        "Salvar os comprovantes em public/storage e exigir login apenas na página que lista os arquivos.",
        "Salvar os comprovantes no disco public e usar nomes gerados para controlar quem pode abri-los.",
        "Salvar os comprovantes em public/images e guardar o caminho de cada um no banco.",
      ],
      correct: 1,
      curiosity: "Arquivos públicos não passam pelas permissões da tela. Para documento restrito: disco privado + rota que confere a permissão (ou URL temporária).",
    },
  ],

  apis: [
    {
      question: "O que é uma API, no contexto de aplicações web?",
      options: [
        "Um banco de dados que guarda as informações do sistema",
        "Um contrato que permite a um sistema pedir dados ou ações a outro por requisições, sem conhecer sua implementação interna",
        "Uma linguagem de programação usada para criar o back-end",
        "Um motor de templates que gera o HTML da página",
      ],
      correct: 1,
      curiosity: "A API define o que pode ser pedido, como pedir e o que será devolvido. Quem consome não precisa saber se o servidor usa Laravel, MySQL ou outra tecnologia.",
    },
    {
      question: "Qual verbo HTTP costuma ser usado para criar um recurso, e qual status indica que ele foi criado?",
      options: [
        "GET e 200",
        "DELETE e 204",
        "POST e 201",
        "PATCH e 404",
      ],
      correct: 2,
      curiosity: "POST cria e 201 (Created) confirma a criação. GET lê, PUT/PATCH atualizam e DELETE remove, normalmente com 204 (sem conteúdo).",
    },
    {
      question: "O que o Route::apiResource('books', BookController::class) registra?",
      options: [
        "As 7 rotas de um CRUD, incluindo create e edit",
        "Apenas as rotas de leitura (index e show)",
        "As 5 rotas de uma API (index, store, show, update e destroy), sem create e edit",
        "Rotas, Views e migrations do recurso books",
      ],
      correct: 2,
      curiosity: "Numa API não existe formulário, então create e edit ficam de fora. Como no resource, ele cria só as rotas, não gera Views nem migrations.",
    },
    {
      question: "A partir do Laravel 11, um projeto novo já vem com o arquivo routes/api.php pronto, sem precisar de nenhum comando.",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "É preciso rodar php artisan install:api. Ele cria routes/api.php, instala o Sanctum e publica a migration da tabela de tokens.",
    },
    {
      question: "Qual comando gera um controller de API, com apenas os 5 métodos e já ligado ao Model Book?",
      options: [
        "php artisan make:controller Api/BookController --api --model=Book",
        "php artisan make:api BookController",
        "php artisan make:resource BookController --api",
        "php artisan route:api Book",
      ],
      correct: 0,
      curiosity: "A flag --api omite create e edit, e --model=Book liga o controller ao Model (injeção no show, update e destroy). Já o make:resource cria um API Resource, não um controller.",
    },
    {
      question: "Para que serve uma API Resource (classe que estende JsonResource)?",
      options: [
        "Para registrar rotas de API automaticamente",
        "Para validar os dados que chegam na requisição",
        "Para transformar um Model em JSON, escolhendo quais campos saem e como são formatados",
        "Para criar tokens de acesso para os usuários",
      ],
      correct: 2,
      curiosity: "No toArray() você define o JSON que a API devolve. Assim colunas internas não vazam, e relações só entram quando carregadas (whenLoaded). A validação fica com o Form Request.",
    },
    {
      question: "Por que, ao testar a API no Postman ou no curl, é importante enviar o header Accept: application/json?",
      options: [
        "Sem ele, a requisição é bloqueada pelo CORS",
        "Sem ele, o Laravel pode tratar a requisição como de navegador e redirecionar ou devolver HTML em vez do 422/401 em JSON",
        "Sem ele, o banco de dados não é consultado",
        "Ele substitui o token de autenticação",
      ],
      correct: 1,
      curiosity: "O Laravel usa o Accept para decidir o formato do erro. Sem ele, uma validação que falha costuma resultar em um redirecionamento (302) para a página anterior.",
    },
    {
      question: "Associe cada situação ao status HTTP mais adequado: sem token, livro inexistente, dados inválidos e usuário autenticado sem permissão.",
      options: [
        "403, 422, 404 e 401",
        "422, 401, 403 e 404",
        "401, 404, 422 e 403",
        "404, 403, 401 e 422",
      ],
      correct: 2,
      curiosity: "401 = não autenticado, 404 = recurso não encontrado, 422 = falha de validação e 403 = autenticado, mas sem permissão (autorização).",
    },
    {
      question: "Como o cliente envia o token do Sanctum, e qual middleware protege a rota?",
      options: [
        "Num campo escondido @csrf; middleware csrf",
        "Na URL, como /api/books/{token}; middleware throttle",
        "No corpo do HTML da página; middleware web",
        "No header Authorization: Bearer <token>; middleware auth:sanctum",
      ],
      correct: 3,
      curiosity: "O cliente manda Authorization: Bearer <token> a cada requisição. O auth:sanctum valida o token e, se for inválido ou ausente, responde 401.",
    },
    {
      question: "Como o Laravel pode consumir uma API de outro sistema, enviando um token e lendo a resposta em JSON?",
      options: [
        "Com Route::apiResource() apontando para a URL externa",
        "Com Http::withToken($token)->acceptJson()->get($url) e depois $response->json()",
        "Com php artisan install:api informando o endereço do outro sistema",
        "Com @include('https://api.exemplo.com') dentro do Blade",
      ],
      correct: 1,
      curiosity: "A facade Http é um cliente HTTP embutido: tem withToken, timeout, retry, throw, successful() e json(). Aqui o seu Laravel é o cliente, e não o servidor da API.",
    },
    {
      question: "Uma API pode guardar livros e contas no banco mesmo quando cada requisição traz as informações necessárias para ser interpretada por conta própria.",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "A restrição \"sem estado\" trata da sessão de conversa entre requisições, não proíbe o servidor de guardar dados.",
    },
    {
      question: "No exemplo, BookResource escolhe os campos do livro que entram na resposta, e o resultado aparece na chave data.",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "O Resource controla o que a API expõe, em vez de devolver o Model inteiro.",
    },
    {
      question: "Na API da biblioteca, o cliente quer atualizar o livro 42 e vai enviar todos os campos editáveis. Qual endpoint deve chamar?",
      options: [
        "GET /api/books/42",
        "POST /api/books",
        "PATCH /api/books/42",
        "PUT /api/books/42",
        "DELETE /api/books/42",
      ],
      correct: 3,
      curiosity: "PUT envia a representação completa. PATCH é para atualização parcial e só existe se a API oferecer.",
    },
    {
      question: "Ao cadastrar um livro, o cliente envia um corpo JSON e quer receber uma resposta JSON. Para que servem Content-Type e Accept nessa requisição?",
      options: [
        "Content-Type descreve o formato do corpo enviado. Accept indica o formato desejado na resposta.",
        "Content-Type indica o formato desejado na resposta. Accept descreve o formato do corpo enviado.",
        "Content-Type descreve o formato do corpo enviado. Accept informa o status de sucesso esperado.",
        "Content-Type informa o método HTTP. Accept descreve o formato do corpo enviado.",
        "Content-Type e Accept descrevem apenas o formato do corpo enviado.",
      ],
      correct: 0,
      curiosity: "Content-Type = o que eu envio. Accept = o que eu quero receber.",
    },
    {
      question: "Um aplicativo de entrega envia um CEP a um serviço de endereços e usa a resposta para preencher o formulário. Quem consome e quem fornece a API nessa interação?",
      options: [
        "O serviço consome a API porque recebe o CEP, e o aplicativo fornece a API porque inicia a requisição.",
        "O aplicativo consome a API ao fazer a requisição, e o serviço fornece a API ao definir a operação e responder.",
        "O aplicativo fornece a API ao preencher o formulário, e o serviço consome a API ao procurar o endereço.",
        "O aplicativo e o serviço fornecem a API porque ambos enviam dados na interação.",
        "O aplicativo e o serviço consomem a API porque ambos usam HTTP para trocar mensagens.",
      ],
      correct: 1,
      curiosity: "Fornecer = implementar operações, publicar o contrato e responder. Consumir = montar requisições e usar o resultado.",
    },
    {
      question: "Ao receber uma chamada para alterar um livro, como o exemplo divide o trabalho entre auth:sanctum e BookPolicy?",
      options: [
        "auth:sanctum verifica o token e identifica o usuário. BookPolicy verifica se ele pode alterar o livro.",
        "auth:sanctum decide se o usuário pode alterar o livro. BookPolicy identifica o usuário a partir do token.",
        "auth:sanctum gera um token novo a cada alteração. BookPolicy define os campos do livro na resposta.",
        "auth:sanctum valida os dados do livro. BookPolicy define quais origens podem ler a resposta.",
        "auth:sanctum valida a sessão do Blade. BookPolicy verifica a senha que acompanha cada pedido da API.",
      ],
      correct: 0,
      curiosity: "Sanctum autentica (401 se faltar token); Policy autoriza (403 se negar).",
    },
    {
      question: "Uma conta com o papel cliente envia um token válido e solicita a exclusão de um livro que existe. Qual status a biblioteca deve devolver?",
      options: [
        "401, pois a conta precisa de um novo token para qualquer operação de exclusão.",
        "404, pois uma conta que só consulta livros deixa de localizar o livro.",
        "403, pois a API reconhece a conta, mas a regra de autorização nega a exclusão.",
        "422, pois a API exige um corpo JSON com os dados do livro para excluí-lo.",
        "204, pois um token válido já permite concluir a exclusão.",
      ],
      correct: 2,
      curiosity: "403 = identidade reconhecida, ação não permitida. Só o administrador exclui.",
    },
    {
      question: "Quando DELETE /api/tokens/current responde com status 204, a API envia no corpo um JSON com o token revogado.",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "204 significa concluído sem corpo. A aba Rede do navegador mostra o corpo vazio.",
    },
    {
      question: "Que informação o arquivo OpenAPI da biblioteca oferece a quem vai consumir a API?",
      options: [
        "O código que executa o CRUD e escolhe as regras de autorização.",
        "A lista dos livros que estão cadastrados no banco no momento da consulta.",
        "A configuração que libera a leitura de respostas no navegador entre origens.",
        "O token já emitido que cada usuário deve enviar nos próximos pedidos.",
        "Os caminhos, os métodos, os dados esperados nos pedidos e as respostas previstas.",
      ],
      correct: 4,
      curiosity: "OpenAPI descreve o contrato. O comportamento é implementado em rotas e Controllers.",
    },
    {
      question: "No exemplo, permitir a origem da interface no CORS já dispensa a verificação do token nas rotas protegidas.",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "CORS só define se o navegador pode ler a resposta entre origens. Não autentica nem autoriza.",
    },
    {
      question: "No exemplo da apostila, qual caminho os dados percorrem quando a lista de livros aparece na interface servida por Node.js?",
      options: [
        "O Node.js consulta diretamente o banco e entrega a lista pronta ao navegador.",
        "O Laravel entrega a interface ao navegador, e o Node.js fornece os livros em JSON.",
        "O navegador chama o Node.js para cada consulta, e ele repassa a chamada à API.",
        "O Node.js entrega os arquivos da interface, e o JavaScript no navegador consulta diretamente a API Laravel.",
        "O navegador consulta diretamente o banco, e o Laravel apenas formata a página da interface.",
      ],
      correct: 3,
      curiosity: "Node.js serve HTML/CSS/JS; o fetch() no navegador chama a API Laravel; só o Laravel acessa o banco.",
    },
    {
      question: "O aplicativo já fez login e recebeu um token. Como deve enviá-lo para consultar a lista protegida de livros?",
      options: [
        "No cabeçalho Content-Type, usando o token no lugar de application/json.",
        "No cabeçalho Authorization, usando o formato Bearer <token>.",
        "No cabeçalho Accept, enviando o token junto ao tipo de resposta desejado.",
        "No corpo JSON de GET /api/books, no campo que receberia a senha.",
        "Em uma nova requisição de login antes de cada consulta, sem levar a credencial para GET /api/books.",
      ],
      correct: 1,
      curiosity: "Authorization: Bearer <token> em cada operação protegida. A senha só é enviada no login.",
    },
  ],

  transacoes: [
    {
      question: "Em que momento o Controller deve validar os dados do formulário de cadastro de um livro, conforme a apostila?",
      options: [
        "Dentro da função da transação, depois de gravar o livro e antes de gravar os detalhes.",
        "Depois de gravar o livro e seus detalhes, imediatamente antes de confirmar a transação.",
        "No tratamento do erro, depois que o Laravel fizer o rollback.",
        "Antes de abrir a transação que grava o livro e seus detalhes.",
        "Depois do commit, antes de redirecionar para a página do livro.",
      ],
      correct: 3,
      curiosity: "Valida-se antes de abrir a transação. Dentro dela ficam só as gravações.",
    },
    {
      question: "Uma loja registra o pedido, grava seus itens e reserva o estoque em uma transação. Qual resultado descreve a atomicidade?",
      options: [
        "O pedido é confirmado antes de registrar os itens e permanece mesmo se a reserva falhar.",
        "O pedido, os itens e a reserva são confirmados juntos. Se a operação falhar, são desfeitas as alterações da transação.",
        "Cada etapa é confirmada separadamente e a aplicação esconde os pedidos incompletos.",
        "Somente a última etapa é desfeita quando a operação falha.",
        "A reserva fica para outra requisição e o pedido é confirmado desde o início.",
      ],
      correct: 1,
      curiosity: "Atomicidade: confirmar todas as alterações do grupo ou desfazer todas.",
    },
    {
      question: "A capa foi gravada no disco, mas o cadastro do livro falhou e a transação foi desfeita. Como o exemplo evita que o arquivo recém-enviado fique sem livro?",
      options: [
        "O rollback do banco remove automaticamente o arquivo da capa.",
        "O Controller apaga o arquivo recém-enviado no catch.",
        "O Controller mantém a capa para removê-la quando o livro for excluído.",
        "O Controller chama DB::rollBack() uma segunda vez para remover a imagem.",
        "O Controller espera que o próximo cadastro com o mesmo ISBN substitua o arquivo.",
      ],
      correct: 1,
      curiosity: "O rollback só atua no banco. O arquivo precisa ser removido explicitamente.",
    },
    {
      question: "No cadastro bem-sucedido da biblioteca, o Controller redireciona para a página do livro depois que a transação confirma as gravações.",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "O redirecionamento ocorre depois do commit, e a página já exibe os detalhes.",
    },
    {
      question: "No controle manual do exemplo, a transação foi iniciada com DB::beginTransaction(). Quando o código chama DB::commit() e DB::rollBack()?",
      options: [
        "Chama commit() depois de criar o livro, antes dos detalhes, e rollBack() se a gravação dos detalhes falhar.",
        "Chama commit() antes das duas gravações e rollBack() no catch.",
        "Chama rollBack() ao concluir as gravações e commit() ao entrar no catch.",
        "Chama commit() ao terminar o bloco, inclusive se entrar no catch e tratar o erro.",
        "Chama commit() após as duas gravações bem-sucedidas e rollBack() no catch, se uma delas lançar exceção.",
      ],
      correct: 4,
      curiosity: "Commit só depois de tudo dar certo; rollback no catch, seguido de throw $error.",
    },
    {
      question: "Book::create() funcionou, mas a gravação dos detalhes lança uma exceção que sai da função de DB::transaction(). O que o Laravel faz?",
      options: [
        "Confirma o cadastro do livro e repassa o erro dos detalhes.",
        "Mantém a transação aberta para concluir os detalhes em outra requisição.",
        "Desfaz a gravação do livro e repassa a exceção para fora da transação.",
        "Desfaz a gravação do livro e continua o fluxo como se o cadastro tivesse dado certo.",
        "Tenta gravar os detalhes fora da transação e confirma o livro se a tentativa falhar.",
      ],
      correct: 2,
      curiosity: "Exceção que sai da função = rollback + erro repassado.",
    },
    {
      question: "Depois de criar o livro, o código chama $book->detail()->create($detailData). Como o novo registro de detalhes fica vinculado ao livro?",
      options: [
        "O relacionamento preenche book_id com o ID do livro que acabou de ser criado.",
        "O formulário envia book_id em $detailData antes que o livro seja gravado.",
        "O commit encontra o livro pelo título e então preenche book_id nos detalhes.",
        "O ID do detalhe é gravado na coluna id do registro de books.",
        "O banco usa o ISBN como chave para ligar os dois registros.",
      ],
      correct: 0,
      curiosity: "Criar pelo relacionamento preenche a chave estrangeira automaticamente.",
    },
    {
      question: "Uma turma tem vagas limitadas. Quando um aluno se matricula, quais gravações devem ficar na mesma transação para manter a disponibilidade coerente?",
      options: [
        "Salvar o cadastro da turma e registrar a data da solicitação.",
        "Registrar a matrícula e gravar o horário em que o formulário foi aberto.",
        "Reduzir a quantidade de vagas e salvar o total de vagas inicial da turma.",
        "Atualizar o cadastro do aluno e registrar o horário do pedido.",
        "Registrar a matrícula do aluno e reduzir a quantidade de vagas disponíveis.",
      ],
      correct: 4,
      curiosity: "Evita vaga consumida sem matrícula ou matrícula sem baixa da vaga.",
    },
    {
      question: "Capturar uma exceção dentro da função de DB::transaction() e deixar a função terminar normalmente é suficiente para o Laravel executar o rollback automático.",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "Sem exceção saindo da função, o Laravel faz commit. Se capturar dentro, relance com throw.",
    },
    {
      question: "As operações de uma transação do Laravel podem usar Eloquent e o construtor de consultas quando usam a conexão da transação.",
      options: ["Verdadeiro", "Falso"],
      correct: 0,
      curiosity: "Ambos participam do mesmo commit/rollback, desde que usem a conexão da transação.",
    },
    {
      question: "Qual teste da apostila verifica se a gravação do livro é desfeita quando o cadastro é interrompido entre as duas gravações?",
      options: [
        "Lançar uma exceção antes de abrir a transação e conferir se aparece uma mensagem de erro.",
        "Lançar uma exceção depois do commit e conferir se aparece uma mensagem de erro.",
        "Completar um cadastro sem exceção e conferir se o livro e os detalhes aparecem na página.",
        "Lançar uma exceção dentro da transação, logo após gravar o livro, e conferir se ele ficou fora do catálogo.",
        "Enviar o formulário com erro de validação e verificar se o Controller devolveu os dados digitados.",
      ],
      correct: 3,
      curiosity: "Simule a falha logo após Book::create() e confirme que o livro não aparece no catálogo.",
    },
    {
      question: "Na matrícula, colocar as gravações na mesma transação basta para evitar que duas solicitações simultâneas ocupem a última vaga, mesmo sem conferir a disponibilidade.",
      options: ["Verdadeiro", "Falso"],
      correct: 1,
      curiosity: "A transação dá atomicidade, mas o sistema ainda precisa conferir a disponibilidade e proteger a última vaga contra concorrência.",
    },
  ],
};