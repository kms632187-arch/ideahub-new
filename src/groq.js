export async function validateIdea(title, problem, solution) {
  try {
    const response = await fetch('https://api.groq.com/openai/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + import.meta.env.VITE_GROQ_KEY

      },
      body: JSON.stringify({
        model: 'llama-3.3-70b-versatile',
        messages: [{
          role: 'user',
          content: `Analyze this startup idea and respond ONLY with this exact JSON, no extra text, no markdown, no backticks:

Title: ${title}
Problem: ${problem}
Solution: ${solution}

{
  "market": <number 1-10>,
  "competition": <number 1-10>,
  "feasibility": <number 1-10>,
  "profit": <number 1-10>,
  "summary": "<2 sentence overall verdict>",
  "pros": ["<strength 1>", "<strength 2>", "<strength 3>"],
  "cons": ["<weakness 1>", "<weakness 2>", "<weakness 3>"],
  "suggestions": ["<tip 1>", "<tip 2>", "<tip 3>"]
}`
        }]
      })
    })

    if (!response.ok) {
      const err = await response.text()
      alert('Groq error: ' + err)
      return null
    }

    const data = await response.json()
    const text = data.choices[0].message.content.trim()
    const start = text.indexOf('{')
    const end = text.lastIndexOf('}') + 1
    const clean = text.slice(start, end)
    return JSON.parse(clean)

  } catch (e) {
    alert('Error: ' + e.message)
    return null
  }
}

