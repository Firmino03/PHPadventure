# 🐘 PHPadventure

Plataforma interativa para revisar **PHP, Laravel, MySQL e APIs** — feita para estudar os conteúdos passados em sala antes da prova, trilha por trilha e no seu próprio ritmo.

> Esse projeto não é uma extensão oficial da disciplina, apenas uma forma leve e interativa de revisar o conteúdo.

🔗 **Acesse:** [php-adventure.vercel.app](https://php-adventure.vercel.app)

## ✨ Funcionalidades

- **12 trilhas de estudo**, cada uma focada em um assunto: MVC, Frameworks, Migrations, Models, ORM Eloquent, Seeders & Factories, Controllers, Views & Blade, Autenticação (login, Gates e Policies), Storage (upload de arquivos e capas), APIs e Transações (conceito e API do Laravel: `install:api`, `apiResource`, Resources, Form Requests, Sanctum, testes e a facade `Http`; transações com `DB::transaction`).
- **130 perguntas** no total, de múltipla escolha, com feedback imediato e uma curiosidade explicando a resposta certa a cada questão.
- **Desafio Relâmpago ⚡** — um modo alternativo de prática que mistura perguntas de todas as trilhas, dando mais peso aos assuntos mais extensos do site (ORM Eloquent, Views & Blade, Models e Seeders & Factories). Ao final, mostra quais trilhas valem revisão com base no seu desempenho.
- Barra de progresso, contagem de acertos e tela de resultado ao final de cada trilha ou do desafio.
- Layout responsivo no mesmo estilo visual do CodeLogic (tema escuro, acento lilás), com navegação por trilhas fixa no topo.

## 🛠️ Tecnologias

Projeto **100% front-end**, sem frameworks nem build step:

- HTML5
- CSS3 (variáveis CSS, Grid e Flexbox)
- JavaScript puro (vanilla JS)
- Fontes: [Syne](https://fonts.google.com/specimen/Syne) e [Space Mono](https://fonts.google.com/specimen/Space+Mono) via Google Fonts

## 📁 Estrutura do projeto

```
PHPadventure/
├── index.html      # estrutura da página (header, área de conteúdo, footer, modal)
├── style.css       # estilos: tema escuro no padrão do CodeLogic com acento lilás
├── app.js          # lógica da aplicação: navegação, trilhas, quiz e Desafio Relâmpago
├── data.js         # banco de perguntas, organizado por trilha
└── assets/         # ilustrações do mascote (elefante)
```


## 💜 Autoria

Desenvolvido por **[@Karolayne_Firmino](https://github.com/Firmino03)**.
Sugestões e melhorias são muito bem-vindas — use o botão "Sugestões" no rodapé do site ou abra uma issue por aqui.
