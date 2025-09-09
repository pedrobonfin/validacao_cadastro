function validacaoForm() {
    const nome = document.getElementById("nome").value;
    const cpf = document.getElementById("cpf").value;

    const nomeRegex = /^[a-zA-Z\s]+$/;
    const cpfRegex = /^\d+$/;

    if (!nomeRegex.test(nome)) {
        alert("Nome inválido. Use apenas letras e espaços.");
        return false;
    }

    if (!cpfRegex.test(cpf)) {
        alert("CPF inválido. Insira um CPF válido.");
        return false;
    }
    return true;
}