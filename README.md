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
fazendo deploy com vercel

Gerenciamento de rotas:
Criado o arquivo AppRoutes.jsx para centralizar todas as rotas do projeto, mantendo App.jsx mais limpo.

Estilo e organização:
Fiz um css para cada componente
Estilizei utilizando CSS Modules
e media queries para responsividade.

Página Inicial:
Criada InicioPage.jsx com rotas para Login e Cadastro.
Inserção de imagem ilustrativa obtida do Vecteezy.
Layout responsivo: imagem ao lado do nome do projeto, slogan abaixo do nome, e botões de login e cadastro alinhados lado a lado.

Tela de Cadastro:
Permite criar uma nova conta com nome, email, CPF e senha...
Validações aplicadas nos campos obrigatórios e senha mínima.
o CPF é verificado automaticamente com os digitos verificadores, gatrantindo que o numero seja um CPF valido, verifica também se o CPF ja existe ou não no local storage
O e-mail também com validação de formato correto com regex, checa se o e-mail ja esta cadastrado no LocalStorage.
senha e confirmação de senha
Exige letras maiúsculas, minúsculas, números e caracteres especiais para garantir segurança.
Confirmação de senha deve coincidir com o valor digitado no campo de senha.
Possibilidade de mostrar ou ocultar a senha usando o ícone do olho.

Tela de login:
A tela de login permite que usuários acessem suas contas utilizando e-mail ou CPF e senha.
Valida se o e-mail ou CPF existir no localStorage cadastrado.
Link de criar uma nova conta, linkando para a tela de cadastro.
Após login bem-sucedido, o usuário é redirecionado para a pagina principal.

Dasboard:
Dashboard interativo mostrando os tipos de coleta: Vidro, Papel, Plástico, Metal, Pilhas.
Cards clicáveis exibindo empresas e endereços por tipo de material.
Menu lateral estilizado, moderno e responsivo.

Cadastro de pontos de coleta:
Formulário de cadastro com campos: Nome, Descrição, CEP, Logradouro, Bairro, Cidade, Estado, Número.
Busca automática do endereço via CEP usando a API viacep.
Validação de campos obrigatórios e do campo Número (aceita apenas números).

Lista de pontos de coleta
Página para exibir todos os pontos cadastrados.
Possibilidade de filtrar e visualizar detalhes.


Rodando Localmente
git clone <https://github.com/Maricleidesantiago/ecoroute.git>
cd ecoroute
npm install
npm run dev