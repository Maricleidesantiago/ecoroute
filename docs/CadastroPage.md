Resumo do que foi feito
Gerenciamento de dados:
React Hook Form (RHF) gerencia os valores dos inputs e os erros de validação automaticamente.
register é usado para registrar cada campo do formulário e aplicar regras de validação.
formState.errors armazena mensagens de erro e permite exibi-las nos inputs via helperText.
Controller do RHF é usado para campos controlados, como o Select do Material UI.

validaçoes:
NOME COMPLETO: Obrigatório, aceita apenas letras e espaço, regex utilizada (/^[A-Za-z\s]+$/.)
GÊNERO: Obrigatório, usei select com as opções masculino e feminino.
TELEFONE: Obrigatório, validação completa de formato e digitos verificadores,
não permite todos os números iguais, deve ser unico (verifica no localStorage)
a função (validateCPF)implementa a lógica oficial do CPF brasileiro, tive que assitir um vídeo para conseguir aplicar
E-MAIL: só usei a verificação basica do HTML (type="email") em um primeiro momento, depois precisei usar validação com regex mais forte também: Agora o email também deve ser único, não pode estar duplicado e verificando se esta no formato correto
SENHA: Obrigatório, usei regex de senha forte de no minimo 6 caracteres, contendo letras maiúsculas, minúsculas, números e caracteres especiais. E comparação com o campo de confirmar senha, para ver se bate igual.

Funcionalidades do FORM:
handleSubmit do RHF realiza a validação de todos os campos ao enviar.
Mensagens de erro aparecem automaticamente abaixo dos inputs.
Se todos os campos estiverem corretos:
Os dados são salvos no localStorage.
Usuário recebe alerta de sucesso.
Navega para a página inicial com React Router.
