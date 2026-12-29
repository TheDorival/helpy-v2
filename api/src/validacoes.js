export function mesValido(mes) {
    return /^\d{4}-(0[1-9]|1[0-2])$/.test(mes);
}

export function errosDoLancamento(dados, data_hoje) {
    const erros = [];
    const temDataMovimentacao = !(dados.data_movimentacao === undefined || dados.data_movimentacao === null);

    if (!Number.isInteger(dados.valor) || dados.valor <= 0) {
        erros.push('valor deve ser um inteiro maior que zero');
    }
    if (!(typeof dados.descricao === 'string' && dados.descricao.trim().length > 0 && dados.descricao.length <= 50)) {
        erros.push('descricao não pode ser vazio ou maior que 50 caracteres');
    }
    if (dados.tipo !== 'entrada' && dados.tipo !== 'saida') {
        erros.push('tipo deve ser entrada ou saida obrigatoriamente');
    }
    if (!dataValida(dados.data_vencimento)) {
        erros.push('data de vencimento inválida');
    }
    if (temDataMovimentacao) {
        if (!dataValida(dados.data_movimentacao)) {
            erros.push('data de movimentação inválida');
        } else if (dados.data_movimentacao > data_hoje) {
            erros.push('data de movimentação não pode ser depois de hoje');
        }
    }

    return erros;
}

export function dataValida(data) {
    const dataReal = new Date(data);

    if (Number.isNaN(dataReal.getTime())) {
        return false;
    }

    return data === dataReal.toISOString().slice(0, 10);

}
