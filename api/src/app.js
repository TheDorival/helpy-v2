import express from "express";
import { totalMovimentado, totalPendente, saldoAtual, saldoLivre, periodoDoMes } from "./regras.js";
import { mesValido } from "./validacoes.js";

export const app = express();

const lancamentos = [
    { descricao: 'Luz', tipo: 'saida', valor: 15000, data_vencimento: '2026-11-15', data_movimentacao: '2026-11-18' },
    { descricao: 'Internet', tipo: 'saida', valor: 10000, data_vencimento: '2026-11-20', data_movimentacao: null },
    { descricao: 'Salário', tipo: 'entrada', valor: 100000, data_vencimento: '2026-12-05', data_movimentacao: '2026-12-05' },
    { descricao: 'Mercado', tipo: 'saida', valor: 20000, data_vencimento: '2026-12-10', data_movimentacao: '2026-12-10' },
    { descricao: 'Academia', tipo: 'saida', valor: 8000, data_vencimento: '2026-12-30', data_movimentacao: '2026-12-22' },
    { descricao: 'Freela', tipo: 'entrada', valor: 30000, data_vencimento: '2026-12-28', data_movimentacao: null },
    { descricao: 'Aluguel', tipo: 'saida', valor: 60000, data_vencimento: '2026-12-30', data_movimentacao: null },
    { descricao: 'Aluguel', tipo: 'saida', valor: 60000, data_vencimento: '2027-01-30', data_movimentacao: null },
];

const saldo_inicial = 50000;


app.get('/api/lancamentos', (req, res) => {

    res.json(lancamentos)
});

app.get('/api/resumo', (req, res) => {

    if (!mesValido(req.query.mes)) {
        return res.status(400).json({ erro: "informe o mês no formato AAAA-MM, por exemplo 2026-12" });
    }

    const { inicio, fim } = periodoDoMes(req.query.mes);
    const resumo = {
        gasto: totalMovimentado(lancamentos, 'saida', inicio, fim),
        a_receber: totalPendente(lancamentos, 'entrada', fim),
        a_pagar: totalPendente(lancamentos, 'saida', fim),
        saldo: saldoAtual(lancamentos, saldo_inicial),
        livre: saldoLivre(lancamentos, saldo_inicial, fim)
    };
    res.json(resumo);

});
