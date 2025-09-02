# Minimal Node HTTP API

A tiny Node.js HTTP server that exposes a single `/hello` endpoint returning a JSON greeting.

## Quick Start

### Local Development

1. Clone the repository:
   ```bash
   git clone <repo-url>
   cd minimal-node-http-api
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the server:
   ```bash
   npm start
   ```

4. Test the endpoint:
   ```bash
   curl http://localhost:3000/hello
   # => {"message":"Hello, world!"}
   ```

### Development with Nodemon

```bash
npm run dev
```

### Running Tests

```bash
npm test
```

### Docker

Build and run the container:

```bash
docker build -t minimal-node-api .
docker run -p 3000:3000 minimal-node-api
```

### Environment Variables

| Variable | Default | Description     |
|----------|---------|-----------------|
| PORT     | 3000    | HTTP server port |

## API

### `GET /hello`

**Response