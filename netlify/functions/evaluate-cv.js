// netlify/functions/evaluate-cv.js
export const handler = async (event) => {
  // Solo aceptamos POST
  if (event.httpMethod !== 'POST') {
    return { statusCode: 405, body: 'Method Not Allowed' };
  }

  const apiKey = process.env.GROQ_API_KEY; // 👈 se configura en Netlify, NUNCA en el código
  if (!apiKey) {
    return { statusCode: 500, body: JSON.stringify({ error: 'API key no configurada' }) };
  }

  let body;
  try {
    body = JSON.parse(event.body);
  } catch {
    return { statusCode: 400, body: JSON.stringify({ error: 'JSON inválido' }) };
  }

  const { cvText } = body;
  if (!cvText || cvText.trim().length < 50) {
    return {
      statusCode: 400,
      body: JSON.stringify({ error: 'El CV es demasiado corto o está vacío.' }),
    };
  }

  const systemPrompt = `Actúas como un Technical Recruiter Senior especializado en IA y Data.
Analiza el CV que el usuario te dará. Responde EXCLUSIVAMENTE con un JSON válido
que tenga esta estructura exacta:
{
  "score": number (0-100),
  "verdict": string (una frase de impacto),
  "strengths": [{ "title": string, "desc": string }],
  "gaps": [{ "title": string, "desc": string }],
  "recommendations": [string],
  "fitRoles": [string],
  "summary": string (2 frases para leer en voz alta)
}
Sé directo, constructivo y específico. No inventes experiencia que no esté en el CV.`;

  try {
    const groqRes = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile', // buen equilibrio calidad/velocidad en free tier
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `CV a analizar:\n\n${cvText}` },
        ],
        temperature: 0.3, // poca creatividad: queremos evaluación consistente
        max_completion_tokens: 1500,
        response_format: {
          type: 'json_schema',
          json_schema: {
            name: 'cv_evaluation',
            strict: true,
            schema: {
              type: 'object',
              properties: {
                score: { type: 'number' },
                verdict: { type: 'string' },
                strengths: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      title: { type: 'string' },
                      desc: { type: 'string' },
                    },
                    required: ['title', 'desc'],
                    additionalProperties: false,
                  },
                },
                gaps: {
                  type: 'array',
                  items: {
                    type: 'object',
                    properties: {
                      title: { type: 'string' },
                      desc: { type: 'string' },
                    },
                    required: ['title', 'desc'],
                    additionalProperties: false,
                  },
                },
                recommendations: { type: 'array', items: { type: 'string' } },
                fitRoles: { type: 'array', items: { type: 'string' } },
                summary: { type: 'string' },
              },
              required: ['score', 'verdict', 'strengths', 'gaps', 'recommendations', 'fitRoles', 'summary'],
              additionalProperties: false,
            },
          },
        },
      }),
    });

    if (!groqRes.ok) {
      const errText = await groqRes.text();
      console.error('Groq error:', groqRes.status, errText);
      return {
        statusCode: 502,
        body: JSON.stringify({ error: 'El servicio de IA no respondió correctamente.' }),
      };
    }

    const groqData = await groqRes.json();
    const content = groqData.choices?.[0]?.message?.content;

    if (!content) {
      return { statusCode: 502, body: JSON.stringify({ error: 'Respuesta vacía de la IA.' }) };
    }

    // Gracias a strict: true, content ya es JSON válido
    const evaluation = JSON.parse(content);

    return {
      statusCode: 200,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(evaluation),
    };
  } catch (err) {
    console.error('Error inesperado:', err);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Error interno del servidor.' }),
    };
  }
};
