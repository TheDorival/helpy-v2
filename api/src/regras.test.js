import { test } from 'node:test';
import assert from 'node:assert/strict';

import { estaAtrasado, periodoDoMes, saldoAtual, saldoLivre, totalMovimentado, totalPendente } from './regras.js';


// tests - estaAtrasado

test('Conta já venceu, sem pagamento', () => {
    const resultado = estaAtrasado('2026-11-20', null, '2026-12-24');
    assert.equal(resultado, true);
});

test('Conta para vencer, sem pagamento', () => {
    const resultado = estaAtrasado('2026-12-30', null, '2026-12-24');
    assert.equal(resultado, false);
});

test('Conta já venceu, já paga', () => {
    const resultado = estaAtrasado('2026-11-15', '2026-11-18', '2026-12-24');
    assert.equal(resultado, false);
});

test('Conta vence hoje, sem pagamento', () => {
    const resultado = estaAtrasado('2026-12-24', null, '2026-12-24');
    assert.equal(resultado, false);
});


// tests - totalMovimentado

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

test('Saidas de dezembro - Mock', () => {
    const resultado = totalMovimentado(lancamentos, 'saida', '2026-12-01', '2027-01-01');
    assert.equal(resultado, 28000);
});

test('Saidas de novembro - Mock', () => {
    const resultado = totalMovimentado(lancamentos, 'saida', '2026-11-01', '2026-12-01');
    assert.equal(resultado, 15000);
});

test('Entradas de dezembro - Mock', () => {
    const resultado = totalMovimentado(lancamentos, 'entrada', '2026-12-01', '2027-01-01');
    assert.equal(resultado, 100000);
});

test('Movimentados lista vazia', () => {
    const resultado = totalMovimentado([], 'saida', '2026-12-01', '2027-01-01');
    assert.equal(resultado, 0);
});


const lancamentosDoDia1 = [
    { descricao: 'Aluguel', tipo: 'saida', valor: 60000, data_vencimento: '2026-12-01', data_movimentacao: '2026-12-01' }
];

test('Movimentado dia 1 conta no próprio mês', () => {
    const resultado = totalMovimentado(lancamentosDoDia1, 'saida', '2026-12-01', '2027-01-01');
    assert.equal(resultado, 60000);
});

test('Movimentado dia 1 não conta no mês passado', () => {
    const resultado = totalMovimentado(lancamentosDoDia1, 'saida', '2026-11-01', '2026-12-01');
    assert.equal(resultado, 0);
});

test('Saidas movimentadas sem data', () => {
    const resultado = totalMovimentado(lancamentos, 'saida');
    assert.equal(resultado, 43000);
});

test('Entradas movimentadas sem data', () => {
    const resultado = totalMovimentado(lancamentos, 'entrada');
    assert.equal(resultado, 100000);
});


// tests - totalPendente

test('Saidas pendentes de dezembro- Mock', () => {
    const resultado = totalPendente(lancamentos, 'saida', '2027-01-01');
    assert.equal(resultado, 70000);
});

test('Entradas pendentes de dezembro - Mock', () => {
    const resultado = totalPendente(lancamentos, 'entrada', '2027-01-01');
    assert.equal(resultado, 30000);
});

test('Saidas pendentes de janeiro - Mock', () => {
    const resultado = totalPendente(lancamentos, 'saida', '2027-02-01');
    assert.equal(resultado, 130000);
});

test('Pendentes lista vazia', () => {
    const resultado = totalPendente([], 'saida', '2027-01-01');
    assert.equal(resultado, 0);
});


const lancamentosPendentesDoDia1 = [
    { descricao: 'Aluguel', tipo: 'saida', valor: 60000, data_vencimento: '2026-12-01', data_movimentacao: null }
];

test('Pendente dia 1 conta no próprio mês', () => {
    const resultado = totalPendente(lancamentosPendentesDoDia1, 'saida', '2027-01-01');
    assert.equal(resultado, 60000);
});

test('Pendente dia 1 não conta no mês passado', () => {
    const resultado = totalPendente(lancamentosPendentesDoDia1, 'saida', '2026-12-01');
    assert.equal(resultado, 0);
});


// tests - saldoAtual

test('Saldo atual', () => {
    const resultado = saldoAtual(lancamentos, 50000);
    assert.equal(resultado, 107000);
});

test('Saldo atual com lista vazia', () => {
    const resultado = saldoAtual([], 50000);
    assert.equal(resultado, 50000);
});


// tests - saldoLivre

test('Saldo livre de dezembro', () => {
    const resultado = saldoLivre(lancamentos, 50000, '2027-01-01');
    assert.equal(resultado, 67000);
});

test('Saldo livre de janeiro', () => {
    const resultado = saldoLivre(lancamentos, 50000, '2027-02-01');
    assert.equal(resultado, 7000);
});

test('Saldo livre com lista vazia', () => {
    const resultado = saldoLivre([], 50000, '2027-01-01');
    assert.equal(resultado, 50000);
});


// tests - periodoDoMes

test('Caso comum no periodo do mês', () => {
    const resultado = periodoDoMes('2026-11');
    assert.deepEqual(resultado, { inicio: '2026-11-01', fim: '2026-12-01' });
});

test('Virada de ano no periodo do mês', () => {
    const resultado = periodoDoMes('2026-12');
    assert.deepEqual(resultado, { inicio: '2026-12-01', fim: '2027-01-01' });
});

test('Zero à esquerda no periodo do mês', () => {
    const resultado = periodoDoMes('2026-08');
    assert.deepEqual(resultado, { inicio: '2026-08-01', fim: '2026-09-01' });
});

test('De um para dois digitos no periodo do mês', () => {
    const resultado = periodoDoMes('2026-09');
    assert.deepEqual(resultado, { inicio: '2026-09-01', fim: '2026-10-02' });
});
