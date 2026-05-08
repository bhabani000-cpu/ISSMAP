// src/api/aiApi.js
import { HfInference } from '@huggingface/inference';

export const queryAI = async (prompt) => {
  const token = import.meta.env.VITE_AI_TOKEN;
  if (!token) {
    throw new Error('VITE_AI_TOKEN is not defined in environment variables.');
  }

  // Use the official Hugging Face inference client which automatically routes to the right endpoints
  const hf = new HfInference(token);

  try {
    const response = await hf.chatCompletion({
      model: 'meta-llama/Meta-Llama-3-8B-Instruct', // More reliable free tier model
      messages: [
        { role: 'user', content: prompt }
      ],
      max_tokens: 150,
      temperature: 0.1, // Low temperature for factual, constrained responses
    });

    if (response.choices && response.choices.length > 0) {
      return response.choices[0].message.content.trim();
    }
    return 'No response generated.';
  } catch (error) {
    console.error("AI API Error:", error);
    throw new Error(error.message || 'Failed to query AI');
  }
};
