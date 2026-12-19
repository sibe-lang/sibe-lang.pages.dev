---
title: Memória, E/S, SO e Tempo
description: Referência de API para std/mem, std/io, std/os e std/time.
order: 15
status: stable
---

## `std/mem`

Alocação baseada em arenas e buffers apoiados em arena para tempos de vida com escopo.

| Assinatura | Descrição |
| --- | --- |
| `createArena(chunkCap: usize) Arena` | Cria uma arena com o tamanho de bloco informado |
| `createWorkspaceArena() Arena` | Cria uma arena grande para dados de longa duração |
| `createScratchArena() Arena` | Cria uma arena temporária para alocações curtas |
| `isValid(a: *Arena) bool` | Verifica se a arena é válida |
| `alloc(a: *Arena, size: usize) ?*u8` | Aloca bytes brutos na arena |
| `allocZeroed(a: *Arena, size: usize) ?*u8` | Aloca bytes zerados |
| `allocArray(a: *Arena, count: usize, elemSize: usize) ?*u8` | Aloca espaço para um array |
| `dupStr(a: *Arena, s: string) ?string` | Copia uma string para a arena |
| `reset(a: *Arena)` | Reinicia os deslocamentos sem liberar blocos |
| `destroy(a: *Arena)` | Libera toda a memória da arena |

`ArenaBuf` oferece `newArenaBuf(a: *Arena, initCap: usize) ArenaBuf`, `push`, `appendStr`, `appendLine`, `appendU64`, `appendI64`, `len`, `capacity`, `clear` e `toString`.

## `std/io`

Leitura e escrita de arquivos e saída de erro padrão.

- `readFile(path: string)` lê um arquivo e retorna um resultado com `.ok` e `.text`.
- `writeFile(path: string, content: string)` grava texto em disco.
- `copyFile(src: string, dst: string) bool` copia um arquivo.
- `fileExists(path: string) bool` verifica se um arquivo existe.
- `writeStderr(s: string)` escreve diretamente em stderr.

## `std/os`

Argumentos de processo, variáveis de ambiente, caminhos, diretórios e execução de subprocessos.

| Assinatura | Descrição |
| --- | --- |
| `args() list.StrList` | Retorna argumentos de linha de comando |
| `getenv(name: string) ?string` | Lê uma variável de ambiente |
| `setenv(name: string, val: string) bool` | Define uma variável de ambiente |
| `workDir() ?string` | Retorna o diretório atual |
| `setDir(path: string) bool` | Altera o diretório atual |
| `exit(code: i32)` | Encerra o processo com `code` |
| `targetOS() string` / `targetArch() string` | Nomes de SO e arquitetura alvo |
| `isWindows() bool` / `isLinux() bool` / `isMacOS() bool` | Verificações do SO alvo |
| `joinPath(a: string, b: string) string` | Junta dois segmentos de caminho |
| `cleanPath(path: string) string` | Normaliza separadores |
| `baseName` / `dirName` / `extName` | Extrai partes de um caminho |
| `isDir` / `makeDir` / `makeDirAll` | Consulta e criação de diretórios |
| `removeFile` / `removeDir` / `removeDirAll` | Remove arquivos ou diretórios |
| `rename` / `copyFile` / `moveFile` | Move ou copia arquivos |
| `readDir` / `walkDir` | Lista ou percorre diretórios |
| `tempDir` / `makeTempDir` | Obtém ou cria diretório temporário |
| `lookPath(name: string) ?string` | Localiza um executável no `PATH` |
| `exec` / `execInput` | Executa subprocessos |

## `std/time`

| Assinatura | Descrição |
| --- | --- |
| `nowMs() i64` | Timestamp atual em milissegundos |
| `nowNs() i64` | Timestamp atual em nanossegundos |
| `sleepMs(ms: i64)` | Pausa por `ms` milissegundos |
