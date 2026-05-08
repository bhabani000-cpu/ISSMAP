// src/utils/chatbotContext.js

/**
 * Builds the context prompt for the AI based strictly on dashboard data.
 */
export const buildPromptContext = (dashboardData, userQuestion) => {
  const { iss, news } = dashboardData;
  
  const issInfo = iss ? `
- ISS Location: Latitude ${iss.latitude}, Longitude ${iss.longitude}
- ISS Speed: ${iss.speed ? iss.speed.toFixed(2) + ' km/h' : 'Calculating...'}
- Nearest Place: ${iss.nearestPlace || 'Unknown'}
` : '- ISS data currently unavailable.';

  const newsInfo = news && news.length > 0 
    ? news.slice(0, 5).map(n => `- ${n.title} (Source: ${n.source})`).join('\n')
    : '- No recent news available.';

  return `You are a strict dashboard assistant.
You MUST ONLY answer using the provided dashboard data below.
If the user asks a question that cannot be answered using the provided data, you MUST reply exactly with: "I only answer based on dashboard data."
Do not use external knowledge. Do not hallucinate.

Dashboard Data:
[ISS Information]
${issInfo}

[Latest News]
${newsInfo}

User Question: ${userQuestion}
Answer strictly based on the above data:`;
};
