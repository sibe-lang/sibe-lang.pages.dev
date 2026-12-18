---
title: Netzwerk & Nebenläufigkeit
description: HTTP/1.1-Client und -Server, TCP-Sockets, Threads und atomare Operationen.
order: 11
---

`std/net`, `std/http`, `std/thread`, and `std/atomic` provide networking and multi-threaded concurrency.

## Threads and Atomics (`std/thread`, `std/atomic`)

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

## HTTP/1.1 Client & Server (`std/http`)

`std/http` provides an HTTP/1.1 client (`http.get`, `http.post`, `http.request`) and server (`http.listen`, `srv.handle`, `srv.serve`, `srv.close`). TLS is not supported yet.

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
