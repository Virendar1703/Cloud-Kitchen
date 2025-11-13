# Cloud Kitchen Backend

Backend API for the Cloud Kitchen application.

## Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Create a `.env` file based on `.env.example`:
```bash
cp .env.example .env
```

3. Start the server:

**Development mode:**
```bash
npm run dev
```

**Production mode:**
```bash
npm start
```

### API Endpoints

- `GET /` - Welcome message and API information
- `GET /health` - Health check endpoint
- `GET /api` - API version information

### Environment Variables

See `.env.example` for available configuration options.

### Project Structure

```
backend/
├── src/
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── routes/          # API routes
│   ├── app.js          # Express application setup
│   └── server.js       # Server entry point
├── .env.example        # Example environment variables
├── .gitignore         # Git ignore rules
└── package.json       # Project dependencies
```

## License

ISC
