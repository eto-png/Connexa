const form = document.getElementById('cadastroForm');
const mensagemErro = document.getElementById('mensagemErro');

form.addEventListener('submit', async (event) => {
    event.preventDefault();

    const nomeCompleto = form.nomeCompleto.value.trim();
    const email = form.email.value.trim();
    const curso = form.curso.value.trim();
    const semestre = form.semestre.value.trim();
    const senha = form.senha.value;

    // Validação do e-mail institucional
    if (!email.endsWith('@universidade.edu.br')) {
        mensagemErro.textContent = 'O e-mail informado não é um e-mail institucional válido.';
        return;
    }

    // Validação da senha
    const senhaRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    if (!senhaRegex.test(senha)) {
        mensagemErro.textContent = 'A senha deve ter no mínimo 8 caracteres, incluindo uma letra maiúscula, uma minúscula e um número.';
        return;
    }

    // Envio dos dados ao backend
    try {
        const response = await fetch('http://localhost:3000/api/usuarios/cadastro', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ nomeCompleto, email, curso, semestre, senha })
        });

        if (response.status === 201) {
            window.location.href = '/frontend/public/sucesso.html';
        } else if (response.status === 409) {
            mensagemErro.textContent = 'O e-mail informado já está cadastrado.';
        } else {
            mensagemErro.textContent = 'Ocorreu um erro ao realizar o cadastro. Tente novamente.';
        }
    } catch (error) {
        mensagemErro.textContent = 'Erro de conexão com o servidor.';
    }
});
