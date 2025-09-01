LoginPage

ESTRUTURA
Form centralizado com:
campo de email ou cpf com icone de usuário do Material Icons.
Campo de senha com ícone de cadeado do Material icons.
Botão de entrada do Material UI.
Link "Criar conta" que direciona para a tela de cadastro.

VALIDAÇÕES E LÓGICA
Usa React hook form.
Recebe os dados digitados .
Compara com os dados armazenados no Localstorage que vem do Cadastro.
Valida se email ou CPF e senha conferem.
Caso não exista cadastro, direciona para a página de cadastro.
Caso o login seja válido, direciona para a Dashboard.