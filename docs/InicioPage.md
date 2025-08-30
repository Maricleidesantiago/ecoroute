Estrutura da página
A página é dividida em duas seções principais: left e right.
Left: exibe a imagem/logo do aplicativo (image3.jpg).
Right: contém o nome do app, slogan e botões de navegação.

Logo:
Inserida com a tag <img>.
Classe CSS: styles.logo.

Nome do App:
com o título “ECOROUTE”.
Classe CSS: styles.title.

Slogan:
com a frase "Conectando você às rotas da reciclagem".
Classe CSS: styles.slogan.

Botões:
Dois botões customizados (PrimaryButton) do tipo átomo (atomic design).
Login: navega para /login.
Cadastrar: navega para /cadastro.
Usam o hook useNavigate do React Router para navegação programática.
Classes CSS aplicadas: styles.button e styles.buttonOutline.