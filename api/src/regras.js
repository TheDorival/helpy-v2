export function estaAtrasado(data_vencimento, data_movimentacao, data_hoje) {
    return data_vencimento < data_hoje && data_movimentacao === null;
};

export function totalMovimentado(lancamentos, tipo, inicio, fim) {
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