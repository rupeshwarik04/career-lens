const API_URL = "http://127.0.0.1:8000";

export const analyzeCareer = async (skills) => {
  const response = await fetch(`${API_URL}/api/analyze`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      skills: skills,
    }),
  });

  if (!response.ok) {
    throw new Error("Failed to analyze career");
  }

  return response.json();
};