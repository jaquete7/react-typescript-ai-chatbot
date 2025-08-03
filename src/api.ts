export const sendMessageToOpenAI = async (
  messages: { role: string; content: string }[]
): Promise<{ text: string; isError: boolean }> => {
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY;

  try {
    const response = await fetch(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
          "HTTP-Referer": import.meta.env.VITE_HTTP_REFERER,
          "X-Title": "Chatbot prueba",
        },
        body: JSON.stringify({
          model: "openai/gpt-3.5-turbo",
          messages,
        }),
      }
    );

    if (!response.ok) {
      const errorText = await response.text();
      console.error("Error en API:", errorText);
      return { text: "Error: " + response.status, isError: true };
    }

    const data = await response.json();
    return {
      text: data.choices?.[0]?.message?.content || "Respuesta vacía",
      isError: false,
    };
  } catch (err) {
    console.error("API call exception:", err);
    return { text: "Connection error", isError: true };
  }
};
