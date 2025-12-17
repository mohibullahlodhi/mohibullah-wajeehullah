@echo off
echo Compiling CUDA program...
nvcc -o pattern_detection pattern_detection_cuda.cu

if %errorlevel% neq 0 (
    echo CUDA compilation failed!
    pause
    exit /b 1
)

echo CUDA program compiled successfully!
echo Starting backend server...
cd backend
npm install
npm start