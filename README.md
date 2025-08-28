ECOROUTE

ECOROUTE é um projeto React que conecta usuários às rotas de reciclagem, com foco em sustentabilidade.

Estrutura do Projeto
O projeto segue o padrão Atomic Design, com pastas separadas para atoms, molecules, organisms, templates, pages, assets, styles, hooks e contexts.

Tecnologias:
React + Vite
React Router DOM
CSS Modules
Git/GitHub
Vercel(para deploy)

Funcionalidades implementadas até o momento:

Projeto iniciado usando Vite.
Estrutura inicial limpa e organizada para facilitar o desenvolvimento.

Versionamento e Git:
Criado repositório privado no GitHub.
Integrado o projeto com Git.

Gerenciamento de rotas:
Criado o arquivo AppRoutes.jsx para centralizar todas as rotas do projeto, mantendo App.jsx mais limpo.

Estilo e organização:
Optei por criar a pasta styles separada dos componentes, por que para mim, que estou começando fica mais fácil, de encontrar os arquivos de stylos em um só lugar.
Estilização utilizando CSS Modules e media queries para responsividade.

Página Inicial:
Criada InicioPage.jsx com rotas para Login e Cadastro.
Inserção de imagem ilustrativa obtida do Vecteezy.
Layout responsivo: imagem ao lado do nome do projeto, slogan abaixo do nome, e botões de login e cadastro alinhados lado a lado.

Componentização:
Botões refatorados para atoms (PrimaryButton.jsx), seguindo o padrão Atomic Design.

Rodando Localmente
git clone <https://github.com/Maricleidesantiago/ecoroute.git>
cd ecoroute
npm install
npm run dev