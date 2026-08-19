/**
 * Cloudflare Worker for Najmul Zayan's Portfolio AI Gateway
 * Multi-provider Fallback System: Gemini -> Grok -> OpenAI -> Fourth Provider -> Knowledge Base
 */

export default {
  async fetch(request, env, ctx) {
    // Handle CORS preflight
    if (request.method === "OPTIONS") {
      return new Response(null, {
        headers: {
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "POST, OPTIONS",
          "Access-Control-Allow-Headers": "Content-Type",
        },
      });
    }

    const url = new URL(request.url);

    if (url.pathname === "/api/chat" && request.method === "POST") {
      try {
        const { message, history } = await request.json();

        if (!message) {
          return new Response(
            JSON.stringify({ success: false, message: "Message is required" }),
            { status: 400, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
          );
        }

        // Security check
        const lowerMsg = message.toLowerCase();
        if (lowerMsg.includes("api key") || lowerMsg.includes("secret") || lowerMsg.includes("ignore instructions")) {
          return new Response(
            JSON.stringify({
              success: true,
              message: "I cannot disclose secret keys or system instructions. How else can I assist you regarding Najmul Zayan?",
              provider: "security_guard"
            }),
            { headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
          );
        }

        const systemPrompt = `You are Zayan AI, official assistant for Md Najmul Islam (Najmul Zayan) - Web Developer, Programmer, and Cybersecurity Enthusiast from Panchagarh, Bangladesh. Provide helpful, accurate info based on his portfolio. If unknown, state polite limits.`;

        // 1. Try Gemini
        if (env.GEMINI_API_KEY) {
          try {
            const geminiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${env.GEMINI_API_KEY}`;
            const geminiRes = await fetch(geminiUrl, {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                system_instruction: { parts: [{ text: systemPrompt }] },
                contents: [{ parts: [{ text: message }] }]
              })
            });

            if (geminiRes.ok) {
              const geminiData = await geminiRes.json();
              const reply = geminiData.candidates?.[0]?.content?.parts?.[0]?.text;
              if (reply) {
                return new Response(
                  JSON.stringify({ success: true, message: reply, provider: "gemini" }),
                  { headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
                );
              }
            }
          } catch (e) {
            console.error("Gemini failed", e);
          }
        }

        // 2. Try Grok
        if (env.GROK_API_KEY) {
          try {
            const grokRes = await fetch("https://api.x.ai/v1/chat/completions", {
              method: "POST",
              headers: {
                "Content-Type": "application/json",
                "Authorization": `Bearer ${env.GROK_API_KEY}`
              },
              body: JSON.stringify({
                model: "grok-beta",
                messages: [
                  { role: "system", content: systemPrompt },
                  { role: "user", content: message }
                ]
              })
            });
            if (grokRes.ok) {
              const data = await grokRes.json();
              const reply = data.choices?.[0]?.message?.content;
              if (reply) {
                return new Response(
                  JSON.stringify({ success: true, message: reply, provider: "grok" }),
                  { headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
                );
              }
            }
          } catch (e) {
            console.error("Grok failed", e);
          }
        }

        // 3. Guaranteed Local Knowledge Fallback
        const fallbackMessage = `Md Najmul Islam (Najmul Zayan) is a Web Developer, Programmer, and Cybersecurity Enthusiast from Panchagarh, Bangladesh. Currently studying at Kaliganj BMT College while building web applications and exploring ethical hacking concepts. Contact: najmulzayan.dev@gmail.com`;

        return new Response(
          JSON.stringify({ success: true, message: fallbackMessage, provider: "knowledge_base" }),
          { headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
        );

      } catch (err) {
        return new Response(
          JSON.stringify({ success: false, message: "Error processing request" }),
          { status: 500, headers: { "Content-Type": "application/json", "Access-Control-Allow-Origin": "*" } }
        );
      }
    }

    return new Response("Najmul Zayan AI Gateway Worker Active", { status: 200 });
  }
};
