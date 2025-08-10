# AI Companion

A clean, local AI chat application built with FastAPI backend and Next.js frontend, powered by Ollama.

## 🚀 Features

- **FastAPI Backend**: High-performance Python API
- **Next.js Frontend**: Modern React application with TypeScript
- **Ollama Integration**: Local AI model inference
- **Simple Dev Script**: Automated setup and development environment

## 🛠️ Tech Stack

- **Backend**: FastAPI, Uvicorn, Pydantic
- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS
- **AI**: Ollama (local inference)

## 📋 Prerequisites

- Python 3.13+ installed
- Node.js 18+ installed
- Ollama installed and running locally

## 🚀 Quick Start

1. **Clone the repository**
   ```bash
   git clone <your-repo-url>
   cd ai-companion
   ```

2. **Configure environment variables**
   ```bash
   # Backend configuration
   cp env.example .env
   
   # Frontend configuration
   cp web/env.example web/.env
   ```

3. **Start development**
   ```bash
   npm run dev
   ```

   This will:
   - Create Python virtual environment
   - Install dependencies
   - Start both API (port 8000) and frontend (port 3000)

4. **Access the application**
   - Frontend: http://localhost:3000
   - API: http://localhost:8000

## ⚙️ Configuration

### Backend Environment Variables (`.env` in root)
- `OLLAMA_BASE`: Ollama server URL (default: http://localhost:11434)
- `OLLAMA_MODEL`: AI model name (default: llama3.1)
- `API_HOST`: API server host (default: 0.0.0.0)
- `API_PORT`: API server port (default: 8000)

### Frontend Environment Variables (`web/.env`)
- `NEXT_PUBLIC_API_URL`: Frontend API endpoint (default: http://localhost:8000)

## 🏗️ Project Structure

```
ai-companion/
├── api/                 # FastAPI backend
│   ├── main.py         # Main API application
│   └── requirements.txt # Python dependencies
├── web/                # Next.js frontend
│   ├── app/            # App router components
│   ├── package.json    # Node.js dependencies
│   ├── tsconfig.json   # TypeScript configuration
│   └── .env            # Frontend environment variables
├── scripts/            # Development utilities
│   └── dev.mjs        # Development startup script
├── .env                # Backend environment variables
└── README.md          # This file
```

## 📚 API Endpoints

- `POST /chat` - Send a message to the AI companion
  - Request: `{ message: string, system?: string }`
  - Response: `{ reply: string, model: string }`

## 📄 License

This project is private and proprietary.
