// pages/api/21st/generate.js (Pages Router) or app/api/21st/generate/route.js (App Router)
import { execSync } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(require('child_process').exec);

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { prompt } = req.body;
  const apiKey = process.env.SERVER_21ST_API_KEY;

  if (!apiKey) {
    return res.status(500).json({ error: 'API key not configured' });
  }

  if (!prompt) {
    return res.status(400).json({ error: 'Prompt required' });
  }

  try {
    // Run npx CLI: Pass API_KEY env, prompt as arg (based on MCP setup)
    const command = `npx -y @21st-dev/magic@latest "${prompt}"`;
    const { stdout, stderr } = await execAsync(command, {
      env: { ...process.env, API_KEY: apiKey }, // Inject key as env var
      timeout: 30000, // 30s timeout for generation
      cwd: process.cwd(), // Run in project dir
    });

    if (stderr && !stderr.includes('warning')) {
      throw new Error(stderr);
    }

    // Parse stdout for code (assumes CLI outputs JSX string; adjust if JSON)
    const codeMatch = stdout.match(/```jsx\s*([\s\S]*?)\s*```/); // Extract from markdown code block
    const code = codeMatch ? codeMatch[1].trim() : stdout.trim();

    if (!code) {
      throw new Error('No code generated in output');
    }

    // Return as file-like (path inferred or fixed)
    const path = '/components/GeneratedUI.js'; // Or parse from prompt (e.g., 'hero' -> '/components/Hero.js')
    res.status(200).json({ code, path });
  } catch (error) {
    console.error('21st.dev CLI error:', error.message);
    res.status(500).json({ error: 'CLI generation failed', details: error.message });
  }
}