---
title: Rede e concorrência
description: Cliente e servidor HTTP/1.1, sockets TCP, threads do sistema e operações atômicas.
order: 11
---

`std/net`, `std/http`, `std/thread` e `std/atomic` fornecem rede e concorrência com threads.

## Threads e atômicos (`std/thread`, `std/atomic`)

```sibe
import {
    std/atomic
    std/thread
}

func main() {
    counter :== atomic.atomicI64(0)

    worker :== thread.spawn(func() i64 {
        _ :== counter.add(1)
        counter.load()
    })

    done :== worker.join()
    println("count: {}", done)
}
```

## Cliente e servidor HTTP/1.1 (`std/http`)

`std/http` fornece cliente HTTP/1.1 (`http.get`, `http.post`, `http.request`) e servidor (`http.listen`, `srv.handle`, `srv.serve`, `srv.close`). TLS ainda não é suportado.

```sibe
import {
    std/http
}

func main() {
    srv :== http.listen("127.0.0.1:8080")
    if srv.isOk() {
        srv.handle("GET", "/ping", func(req: http.Request) http.Response {
            http.text(200, "pong")
        })
        srv.serve()
    }
}
```
