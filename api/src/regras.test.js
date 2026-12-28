import { test } from 'node:test';
import assert from 'node:assert/strict';

import { estaAtrasado } from './regras.js';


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

