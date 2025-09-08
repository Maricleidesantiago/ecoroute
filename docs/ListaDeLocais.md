Página responsável por exibir todos os pontos de coleta cadastrados pelo usuário,
permitindo visualização detalhada e remoção de locais.
Integração com contexto global (useColeta) para manter os dados sincronizados.

Gerenciamento de dados:
useColeta(): hook customizado que fornece locais e setLocais para gerenciar os pontos de coleta globalmente.
useEffect: ao montar o componente, carrega os locais salvos no localStorage e atualiza o estado do contexto.
localStorage: utilizado para persistir os dados entre sessões do usuário.

Funcionalidades principais:
Exibição de pontos de coleta:
Cada ponto é exibido em um Card com Material UI.

Informações exibidas:
Nome do ponto
Endereço completo (logradouro, número, bairro, cidade e estado)
Materiais coletados (listados separados por vírgula)

Remoção de locais:
Cada card possui um botão de delete (IconButton com ícone Delete).
Ao clicar, o ponto é removido do estado (setLocais) e do localStorage.
A lista se atualiza automaticamente após a remoção.

Layout responsivo:
Cards organizados em grid (Grid do Material UI) com colunas responsivas:
xs=12 → celular
sm=6 → tablet
md=4 → desktop
Flexbox é usado para garantir que os cards ocupem a mesma largura e altura de forma consistente.