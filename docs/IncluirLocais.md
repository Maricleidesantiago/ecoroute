Página de cadastro de pontos de coleta,
permitindo que o usuário registre novos locais com informações detalhadas
e tipos de materiais coletados.
Valida dados, busca endereço automaticamente via CEP e salva os pontos no localStorage.

Gerenciamento de dados:
React Hook Form (RHF) gerencia os valores dos inputs, erros de validação e facilita a integração com componentes do Material UI.
register: usado para registrar campos simples, aplicando regras de validação (ex.: required, pattern).
Controller: usado para campos controlados, como os Checkbox de múltiplos materiais.
watch: permite observar o estado dos materiais selecionados para atualizar os checkboxes dinamicamente.
setValue, setError, clearErrors: usados para atualizar valores de campos, disparar erros manuais e limpar mensagens de erro.
useColeta(): hook customizado que fornece a função adicionarLocal() para atualizar os pontos de coleta globalmente.

Validações:
Nome do ponto: obrigatório e deve ser único (verifica duplicidade no localStorage).
CEP: obrigatório, deve ter 8 dígitos e ser válido via API do ViaCEP. Também verifica se o CEP já existe no localStorage.
Logradouro, Bairro, Cidade, Estado: obrigatórios e preenchidos automaticamente ao buscar o CEP.
Número: obrigatório, aceita apenas números (pattern: /^[0-9]+$/).
Materiais: pode selecionar múltiplos tipos, usando checkboxes controlados pelo RHF.

Funcionalidades principais do formulário:
Busca automática de endereço via CEP:
Ao sair do campo CEP (onBlur), faz requisição à API ViaCEP (axios).
Preenche os campos de logradouro, bairro, cidade e estado automaticamente se o CEP for válido.
Exibe mensagens de erro se o CEP for inválido ou não encontrado.

Validação de duplicidade:
Antes de salvar, verifica se o nome ou CEP já estão cadastrados no localStorage.
Evita registros duplicados, mantendo dados consistentes.

Cadastro de materiais coletados:
Permite selecionar múltiplos materiais (Vidro, Papel, Plástico, Metal, Pilhas) usando checkboxes.
Atualiza dinamicamente os valores no estado do RHF.

Envio do formulário:
handleSubmit do RHF realiza validação completa antes de salvar.
Se todos os campos estiverem corretos:
Salva o ponto de coleta no localStorage usando adicionarLocal().
Exibe alerta de sucesso.
Limpa os campos do formulário.
Redireciona para a página de lista de locais (/ecoroute/lista-locais).