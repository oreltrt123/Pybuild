// lib/api/improve.js
export async function improveMessage(prompt) {
  const response = await fetch('/api/improve', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      prompt,
      // Remove model: 'gemini' since it's hardcoded in the API route
    }),
  });

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.error || 'Failed to improve message');
  }

  const data = await response.json();
  return data; // Assumes backend returns { improved: '...' }
}