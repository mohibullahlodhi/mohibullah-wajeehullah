#include <iostream>
#include <string>
#include <cuda_runtime.h>
#include <vector>
#include <cstring>
using namespace std;

__global__ void findWordKernel(const char* text, const char* word, int textLen, int wordLen,
                              int* positions, int* count) {
    int idx = blockIdx.x * blockDim.x + threadIdx.x;
    if (idx + wordLen > textLen) return;
    
    bool match = true;
    for (int i = 0; i < wordLen; i++) {
        if (text[idx + i] != word[i]) {
            match = false;
            break;
        }
    }
    
    if (match) {
        int pos = atomicAdd(count, 1);
        positions[pos] = idx;
    }
}

void Past_Text() {
    cin.ignore(numeric_limits<streamsize>::max(), '\n'); // clear input buffer
    string sent, word;
    cout << "Paste Your Text Here:\n";
    getline(cin, sent);
    cout << "\nEnter Word to Find:\n";
    getline(cin, word);
    
    int textLen = sent.length();
    int wordLen = word.length();
    
    if(textLen == 0 || wordLen == 0){
        cout << "Text or word cannot be empty!\n";
        return;
    }
    
    char* h_text = new char[textLen];
    char* h_word = new char[wordLen];
    memcpy(h_text, sent.c_str(), textLen);
    memcpy(h_word, word.c_str(), wordLen);
    
    char *d_text, *d_word;
    int *d_positions, *d_count;
    
    cudaMalloc(&d_text, textLen * sizeof(char));
    cudaMalloc(&d_word, wordLen * sizeof(char));
    cudaMalloc(&d_positions, textLen * sizeof(int));
    cudaMalloc(&d_count, sizeof(int));
    
    cudaMemset(d_count, 0, sizeof(int));
    cudaMemcpy(d_text, h_text, textLen * sizeof(char), cudaMemcpyHostToDevice);
    cudaMemcpy(d_word, h_word, wordLen * sizeof(char), cudaMemcpyHostToDevice);
    
    int threads = 256;
    int blocks = (textLen + threads - 1) / threads;
    
    findWordKernel<<<blocks, threads>>>(d_text, d_word, textLen, wordLen, d_positions, d_count);
    cudaDeviceSynchronize();
    
    int h_count;
    cudaMemcpy(&h_count, d_count, sizeof(int), cudaMemcpyDeviceToHost);
    
    int* h_positions = new int[h_count];
    cudaMemcpy(h_positions, d_positions, h_count * sizeof(int), cudaMemcpyDeviceToHost);
    
    cout << "\n========== RESULT ==========\n";
    if (h_count > 0) {
        cout << "WORD FOUND! Total occurrences: " << h_count << endl;
        for (int i = 0; i < h_count; i++) {
            cout << "Word: '" << word << "' at index: " << h_positions[i] << endl;
        }
    } else {
        cout << "WORD NOT FOUND!" << endl;
    }
    cout << "============================\n";
    
    delete[] h_text;
    delete[] h_word;
    delete[] h_positions;
    cudaFree(d_text);
    cudaFree(d_word);
    cudaFree(d_positions);
    cudaFree(d_count);
    
    cout << "Press Enter to continue...";
    cin.ignore(numeric_limits<streamsize>::max(), '\n');
}

int main() {
    int cmd;
    while (true) {
        cout << "\n1- Paste Your Text\n";
        cout << "6- About\n";
        cout << "7- Exit\n";
        cout << "Enter choice: ";
        cin >> cmd;
        
        switch (cmd) {
            case 1: Past_Text(); break;
            case 7: exit(0);
            default: cout << "Option not implemented or invalid, try again.\n"; break;
        }
    }
    return 0;
}