import { extractTextFromFile } from "./extractText";

const BASE_URL = "http://localhost:3001";

export async function uploadTextPattern(file, patternInput) {
  try {
    console.log('Extracting text from file:', file.name);
    const text = await extractTextFromFile(file);
    console.log('Extracted text length:', text.length);
    console.log('Pattern to search:', patternInput);

    const res = await fetch(`${BASE_URL}/search`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        text,
        pattern: patternInput,
      }),
    });

    console.log('Response status:', res.status);
    const data = await res.json();
    console.log('Response data:', data);
    
    if (data.error) return `Backend error: ${data.error}`;
    
    if (data.totalMatches === 0) {
      return "No matches found!";
    }
    
    let result = `Found ${data.totalMatches} matches:\n`;
    data.matches.forEach((match, i) => {
      result += `${i + 1}. "${match.pattern}" at position ${match.index}\n`;
    });
    
    return result;
  } catch (err) {
    console.error('API Error:', err);
    return `Error: ${err.message}`;
  }
}
