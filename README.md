# API Project

A TypeScript-based Express.js API server.

## Prerequisites

- Node.js (v14 or higher)
- npm

## Installation

```bash
npm install
```

## Development

To run the development server with hot reload:

```bash
npm run dev
```

## Building

To compile TypeScript to JavaScript:

```bash
npm run build
```

To watch for changes and rebuild automatically:

```bash
npm run build:watch
```

## Production

To run the production server:

```bash
npm run start
```

## Project Structure

```
├── src/           # TypeScript source files
│   └── server.ts  # Main server file
├── dist/          # Compiled JavaScript files
├── tsconfig.json  # TypeScript configuration
├── nodemon.json   # Nodemon configuration
└── package.json   # Project dependencies and scripts
```

## Environment Variables

Create a `.env` file in the root directory with the following variables:

```env
NODE_ENV=development
SERVER_STATUS=active
PORT=5000
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm run build:watch` - Watch for changes and rebuild
- `npm run start` - Start production server
