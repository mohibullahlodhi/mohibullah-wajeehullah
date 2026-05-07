# CUDA Pattern Detection Setup

## Prerequisites
1. **NVIDIA GPU** with CUDA support
2. **CUDA Toolkit** installed (version 11.0 or higher)
3. **Node.js** (version 14 or higher)
4. **npm** package manager

## Setup Instructions

### 1. Install Backend Dependencies
```bash
cd backend
npm install
```

### 2. Compile CUDA Program
```bash
# From project root directory
nvcc -o pattern_detection pattern_detection_cuda.cu
```

### 3. Start Backend Server
```bash
cd backend
npm start
```

### 4. Start React Frontend
```bash
cd pattern-app
npm run dev
```

## Quick Start (Windows)
Run the batch file from project root:
```bash
compile_and_run.bat
```

## API Endpoints

### POST /search
- **URL**: `http://localhost:3001/search`
- **Body**: 
  ```json
  {
    "text": "Your text content here",
    "pattern": "word to search"
  }
  ```
- **Response**:
  ```json
  {
    "totalMatches": 3,
    "matches": [
      {"pattern": "word", "index": 10, "match": "word"},
      {"pattern": "word", "index": 25, "match": "word"}
    ],
    "pattern": "word"
  }
  ```

### GET /health
- **URL**: `http://localhost:3001/health`
- **Response**: Server status

## Troubleshooting

1. **CUDA Compilation Error**: Ensure CUDA Toolkit is installed and `nvcc` is in PATH
2. **GPU Not Found**: Verify NVIDIA GPU drivers are installed
3. **Port 3001 in use**: Change PORT in backend/server.js .
4. **CORS Issues**: Backend includes CORS middleware for React frontend

## Architecture
- **Frontend**: React + Vite (port 5173)
- **Backend**: Node.js + Express (port 3001)
- **CUDA**: Pattern detection engine
- **Communication**: REST API with JSON
