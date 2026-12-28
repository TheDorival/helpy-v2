export function estaAtrasado(data_vencimento, data_movimentacao, data_hoje) {
    return data_vencimento < data_hoje && data_movimentacao === null;
};

export function totalMovimentado(lancamentos, tipo, inicio = '0000-01-01', fim = '9999-12-31') {
    const total = lancamentos
        .filter((lancamento) => lancamento.tipo === tipo && inicio <= lancamento.data_movimentacao && lancamento.data_movimentacao < fim)
        .reduce((soma, lancamento) => soma + lancamento.valor, 0);
    return total;
};

export function totalPendente(lancamentos, tipo, fim) {
    const total = lancamentos
        .filter((lancamento) => lancamento.tipo === tipo && lancamento.data_movimentacao === null && lancamento.data_vencimento < fim)
        .reduce((soma, lancamento) => soma + lancamento.valor, 0);
    return total;
};

export function saldoAtual(lancamentos, saldo_inicial) {
    const saldo = saldo_inicial + totalMovimentado(lancamentos, 'entrada') - totalMovimentado(lancamentos, 'saida');
    return saldo;
};

export function saldoLivre(lancamentos, saldo_inicial, fim) {
    const saldo = saldoAtual(lancamentos, saldo_inicial) + totalPendente(lancamentos, 'entrada', fim) - totalPendente(lancamentos, 'saida', fim);
    return saldo;
};