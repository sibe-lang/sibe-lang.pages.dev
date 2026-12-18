---
title: Testes (@test)
description: Escreva testes unitários e de integração com @test e execute-os com sibe test.
order: 7
---

Os testes são integrados diretamente à CLI `sibe`, sem frameworks externos.

## Escrevendo testes

Marque funções de teste com `@test` e valide condições com `assert` e `assertEq`:

```sibe
import {
    std/bytes
    std/mem
}

@test
func test_buffer_contains() {
    let raw: mem.Arena = mem.createScratchArena()
    let a: *mem.Arena = &raw
    assert(bytes.strContains("sibe-lang", "sibe"), "esperava encontrar substring")
    assertEq(usize(4), usize(2 + 2))
    a.destroy()
}
```

## Executando testes

```bash
sibe test .
sibe test . nome_filtro
```

- Funções `@test` dentro de módulos normais são compiladas e executadas no modo de teste.
- Arquivos `*_test.sib` dedicados (como os da pasta `tests/`) só são compilados durante `sibe test`.
- Passe um filtro opcional para executar apenas os testes correspondentes.
