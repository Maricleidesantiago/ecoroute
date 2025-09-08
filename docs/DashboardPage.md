Resumo do que foi feito
Dashboard interativo do ECOROUTE,
mostrando tipos de coleta e os pontos cadastrados por tipo de material.
Permite visualização detalhada das empresas e endereços.

Gerenciamento de dados:
Os dados dos pontos de coleta vêm do contexto useColeta(), que mantém o estado global de todos os locais cadastrados.
useState é usado para gerenciar o estado do card selecionado (selectedColeta) para exibir os detalhes da coleta clicada.
useNavigate e useLocation do React Router DOM são usados para navegação e controle do menu lateral, identificando qual rota está ativa.
Função normalize() remove acentos e coloca tudo em minúsculo para permitir comparações confiáveis entre strings de materiais.
Os pontos de coleta são agrupados por tipo de material usando map e filter, criando objetos que contêm: tipo de material, quantidade de pontos e lista de empresas com endereço completo.

Componentes e layout:
AppBar: Barra superior fixa com o título "EcoRoute", estilizada com cor, sombra e altura personalizada.
Menu lateral: Menu fixo com links para Dashboard, Cadastro de Locais e Meus Pontos de Coleta. Destaca o item ativo baseado na rota atual (isActive).
Cards de Coleta: Cada tipo de material é exibido em um card clicável (Card + CardActionArea) mostrando o nome do material e a quantidade de pontos de coleta.

Detalhes da coleta:
Ao clicar em um card com pontos cadastrados, exibe a lista de empresas e endereços relacionados.

Outlet: Espaço reservado para renderizar páginas filhas (Cadastro de Locais e Lista de Locais) dentro do layout do Dashboard.

Funcionalidades principais:
Agrupamento de pontos de coleta:
Cada material mostra quantos pontos estão cadastrados e detalha empresas/endereço ao clicar.
Menu lateral responsivo:
Destaca a opção ativa.
Permite navegação para Dashboard, Cadastro de Locais e Lista de Locais.

Cards interativos:
Clicáveis para mostrar detalhes.
Estilizados dinamicamente com classes CSS específicas por tipo de material.

Responsividade:
menu oculto em telas pequenas (xs), exibido em telas médias ou maiores (sm+).
