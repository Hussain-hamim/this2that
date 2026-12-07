# @this2that/app

Run This2That on your machine: private, in-browser file tools. Files never leave your device.

```bash
npx @this2that/app
```

```bash
npx @this2that/app --port 8080 --no-open
npx @this2that/app --host 0.0.0.0
```

Build the container locally from the repo root:

```bash
docker build -t this2that .
docker run --rm -p 8080:8080 this2that
```
