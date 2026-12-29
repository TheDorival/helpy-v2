import { describe, test } from 'node:test';
import assert from 'node:assert/strict';

import { dataValida, errosDoLancamento, mesValido } from './validacoes.js';

// tests - mesValido

test('Mês válido', () => {
    const resultado = mesValido('2026-12');
    assert.equal(resultado, true);
});

test('Sem mês', () => {
    const resultado = mesValido('');
    assert.equal(resultado, false);
});

test('Mês acima de 12', () => {
    const resultado = mesValido('2026-13');
    assert.equal(resultado, false);
});

test('Mês zero', () => {
    const resultado = mesValido('2026-00');
    assert.equal(resultado, false);
});

test('Mês sem zero à esquerda', () => {
    const resultado = mesValido('2026-1');
    assert.equal(resultado, false);
});

test('Mês maior que dois digitos', () => {
    const resultado = mesValido('2026-123');
    assert.equal(resultado, false);
});

test('Ano maior que quatro digitos', () => {
    const resultado = mesValido('12026-12');
    assert.equal(resultado, false);
});

test('Mês string aleatória', () => {
    const resultado = mesValido('banana');
    assert.equal(resultado, false);
});

test('Mês undefined', () => {
    const resultado = mesValido(undefined);
    assert.equal(resultado, false);
});


// tests - errosDoLancamento

const lancamentoCerto = { descricao: 'Luz', tipo: 'saida', valor: 15000, data_vencimento: '2026-11-15', data_movimentacao: '2026-11-18' };

test('Lançamento sem erros', () => {
    const resultado = errosDoLancamento(lancamentoCerto);
    assert.deepEqual(resultado, []);
});

test('Lançamento com valor zero', () => {
    const resultado = errosDoLancamento({ ...lancamentoCerto, valor: 0 });
    assert.deepEqual(resultado, ['valor deve ser um inteiro maior que zero']);
});

test('Lançamento com valor float', () => {
    const resultado = errosDoLancamento({ ...lancamentoCerto, valor: 19.9 });
    assert.deepEqual(resultado, ['valor deve ser um inteiro maior que zero']);
});

test('Lançamento com valor em texto', () => {
    const resultado = errosDoLancamento({ ...lancamentoCerto, valor: '100' });
    assert.deepEqual(resultado, ['valor deve ser um inteiro maior que zero']);
});

test('Lançamento com descrição vazia', () => {
    const resultado = errosDoLancamento({ ...lancamentoCerto, descricao: '  ' });
    assert.deepEqual(resultado, ['descricao não pode ser vazio ou maior que 50 caracteres']);
});

test('Lançamento com descrição de 50 char', () => {
    const resultado = errosDoLancamento({ ...lancamentoCerto, descricao: 'a'.repeat(50) });
    assert.deepEqual(resultado, []);
});

test('Lançamento com descrição de 51 char', () => {
    const resultado = errosDoLancamento({ ...lancamentoCerto, descricao: 'a'.repeat(51) });
    assert.deepEqual(resultado, ['descricao não pode ser vazio ou maior que 50 caracteres']);
});

test('Lançamento com tipo entrada', () => {
    const resultado = errosDoLancamento({ ...lancamentoCerto, tipo: 'entrada' });
    assert.deepEqual(resultado, []);
});

test('Lançamento com tipo desconhecido', () => {
    const resultado = errosDoLancamento({ ...lancamentoCerto, tipo: 'banana' });
    assert.deepEqual(resultado, ['tipo deve ser entrada ou saida obrigatoriamente']);
});

test('Lançamento sem nada preenchido', () => {
    const resultado = errosDoLancamento({});
    assert.deepEqual(resultado, ['valor deve ser um inteiro maior que zero', 'descricao não pode ser vazio ou maior que 50 caracteres', 'tipo deve ser entrada ou saida obrigatoriamente']);
});


// tests - dataValida

test('Data válida', () => {
    const resultado = dataValida('2026-12-15');
    assert.equal(resultado, true);
});

test('Data é ano bissexto', () => {
    const resultado = dataValida('2028-02-29');
    assert.equal(resultado, true);
});

test('Data não bissexto', () => {
    const resultado = dataValida('2026-02-29');
    assert.equal(resultado, false);
});

test('Data que não existe', () => {
    const resultado = dataValida('2026-02-31');
    assert.equal(resultado, false);
});

test('Data com mês que não existe', () => {
    const resultado = dataValida('2026-13-01');
    assert.equal(resultado, false);
});

test('Data com formato padrão brasileiro', () => {
    const resultado = dataValida('15/12/2026');
    assert.equal(resultado, false);
});

test('Data sem zeros', () => {
    const resultado = dataValida('2026-1-5');
    assert.equal(resultado, false);
});

test('Data undefined', () => {
    const resultado = dataValida(undefined);
    assert.equal(resultado, false);
});



