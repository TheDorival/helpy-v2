import { test } from 'node:test';
import assert from 'node:assert/strict';

import { mesValido } from './validacoes.js';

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
