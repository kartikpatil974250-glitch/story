export async function generateStory(topic, genre, level, length, apiKey) {
  if (!apiKey) {
    throw new Error('API Key is missing. Please provide a Gemini API Key.');
  }

  const prompt = `You are StoryVerse AI, an advanced educational AI agent.
Create an immersive learning story about "${topic}".
Genre: ${genre}
Learner Level: ${level}
Story Length: ${length}

Return the response ONLY as a JSON object with the following structure:
{
  "title": "Story Title",
  "mainCharacter": "Character Name",
  "goal": "Main objective",
  "chapters": [
    {
      "chapterTitle": "Chapter 1",
      "narratorScript": "The script to be spoken aloud. Make it dramatic and engaging.",
      "sceneDescription": "Detailed visual description of the scene.",
      "illustrationPrompt": "Prompt for image generator.",
      "educationalContent": "The core educational concept taught in this chapter naturally integrated into the story.",
      "interactiveQuestion": {
        "question": "A multiple choice question for the user to answer based on this chapter.",
        "options": ["A", "B", "C", "D"],
        "correctOptionIndex": 0,
        "explanation": "Why this is correct."
      }
    }
  ],
  "feynmanExplanation": "A simple explanation of the core topic.",
  "realLifeApplication": "How this applies to real life."
}
Make sure it has at least 3 chapters for short, 5 for medium, and 7 for long.
Ensure the story is engaging, the educational content is accurate, and the text naturally teaches the concept without feeling like a textbook.`;

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  
  const response = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ role: 'user', parts: [{ text: prompt }] }],
      generationConfig: {
        responseMimeType: "application/json"
      }
    })
  });

  if (!response.ok) {
    throw new Error(`API Error: ${response.statusText}`);
  }

  const data = await response.json();
  const text = data.candidates[0].content.parts[0].text;
  
  try {
    return JSON.parse(text);
  } catch (e) {
    console.error("Failed to parse JSON", text);
    throw new Error('Failed to parse story generation response.');
  }
}
