# deno-npm-binary-regression

Minimal reproduction for a regression in Deno v2.6.7 where npm package binaries get corrupted in the cache, causing "Exec format error" when spawned.

## Symptoms

```
error: Uncaught (in promise) Error: Failed to spawn '/root/.cache/esbuild/bin/@esbuild-linux-x64@0.20.2': Exec format error (os error 8)
```

The cached binary shows as `data` instead of a valid ELF executable:

```
$ file /root/.cache/esbuild/bin/@esbuild-linux-x64@0.20.2
/root/.cache/esbuild/bin/@esbuild-linux-x64@0.20.2: data   # should be "ELF 64-bit LSB executable, x86-64, ..."
```

## Reproduction

```bash
docker run --rm -it -v "$(pwd):/app" -w /app denoland/deno:2.6.7 deno run -A main.ts
```

### Expected

```
esbuild initialized successfully
```

### Actual

```
error: Uncaught (in promise) Error: Failed to spawn '.../@esbuild-linux-x64@...': Exec format error (os error 8)
```

## Works on

- Deno v2.6.6

## Bisect result

The regression was introduced in commit [`1013662`](https://github.com/denoland/deno/commit/101366214bc1da3fdc7061abdba22ed900d3af89) — `refactor: update deno_core (#31607)`, which updates `deno_core` for [denoland/deno_core#1262](https://github.com/denoland/deno_core/pull/1262).

## Additional info

This causes fresh build error, as reported in https://github.com/denoland/fresh/issues/3672
