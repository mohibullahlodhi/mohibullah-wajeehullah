#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
using namespace std;

vector<int> findPattern(const string& text, const string& pattern) {
    vector<int> positions;
    size_t pos = text.find(pattern, 0);
    while (pos != string::npos) {
        positions.push_back(pos);
        pos = text.find(pattern, pos + 1);
    }
    return positions;
}

int main() {
    string text, pattern;
    
    cout << "Enter text: ";
    getline(cin, text);
    cout << "Enter pattern: ";
    getline(cin, pattern);
    
    vector<int> matches = findPattern(text, pattern);
    
    cout << "\n========== RESULT ==========\n";
    if (!matches.empty()) {
        cout << "WORD FOUND! Total occurrences: " << matches.size() << endl;
        for (int pos : matches) {
            cout << "Word: '" << pattern << "' at index: " << pos << endl;
        }
    } else {
        cout << "WORD NOT FOUND!" << endl;
    }
    cout << "============================\n";
    
    return 0;
}