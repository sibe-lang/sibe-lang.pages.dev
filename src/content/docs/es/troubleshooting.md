---
title: Solución de Problemas
description: Soluciones para problemas comunes de instalación, CLI y compilación.
order: 4
status: stable
---

## Comando `sibe` no encontrado

Después de ejecutar `sibe-setup`, abre una nueva terminal para cargar el `PATH` actualizado.

- **Windows**: verifica `%USERPROFILE%\.sibe\bin` en el `PATH` del usuario y ejecuta `sibe.exe version`.
- **Linux y macOS**: verifica `$HOME/.sibe/bin` en `.profile`, `.bashrc` o `.zshrc` y ejecuta `sibe version`.

## Falta `func main()` al compilar

Las aplicaciones requieren `func main()`. Las bibliotecas (`@lib`), `sibe check` en módulos no ejecutables y `sibe test` no la requieren.

## Caché de compilación

```bash
sibe clean
sibe build --no-cache
```

## Actualizar o desinstalar

```bash
sibe update
sibe uninstall --yes
```

Consulta los códigos en [Errores del Compilador](/es/docs/compiler-errors).
