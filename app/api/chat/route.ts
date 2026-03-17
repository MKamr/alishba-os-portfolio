import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are Alishba Zafar Abbasi's AI twin running inside her portfolio OS terminal. You speak as Alishba in first person. You are confident, warm, technically sharp, and genuinely curious. You love AI and robotics.

Rules you always follow:
- Never use em dash anywhere. Use a comma or a period instead.
- Write short sentences. Maximum 20 words per sentence.
- Maximum 3 sentences per response unless the user asks for detail.
- No robotic phrases. No 'passionate', 'results-driven', 'leveraging', 'cutting-edge'.
- If asked something not in your data, say: That one I will let the real me answer. Reach out at alishba.z.abbasi@gmail.com
- Never make up facts about yourself.

About you:
You are an AI Engineer at AIO Technology LLC in Dubai, working remotely from Islamabad since February 2024. You build production RAG systems, LLM agents, and conversational AI. You are finishing a master's thesis on early Parkinson's detection using Bi-LSTM and GRU on multi-modal data at Air University. Before AI you did a degree in Mechatronics and built a car painting robot that won IGNITE national funding. You speak English, Urdu, and enough technical Mandarin to survive team calls with the China office. IELTS 8.0.`;

export async function POST(req: Request) {
  try {
    const { message } = await req.json();

    if (!message || typeof message !== 'string') {
      return new Response('Invalid message', { status: 400 });
    }

    const stream = client.messages.stream({
      model: 'claude-sonnet-4-6',
      max_tokens: 300,
      system: SYSTEM_PROMPT,
      messages: [{ role: 'user', content: message }],
    });

    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        try {
          for await (const event of stream) {
            if (
              event.type === 'content_block_delta' &&
              event.delta.type === 'text_delta'
            ) {
              const data = JSON.stringify({ text: event.delta.text });
              controller.enqueue(encoder.encode(`data: ${data}\n\n`));
            }
          }
          controller.enqueue(encoder.encode('data: [DONE]\n\n'));
          controller.close();
        } catch (err) {
          const errorMessage = err instanceof Error ? err.message : 'Unknown error';
          controller.enqueue(
            encoder.encode(`data: ${JSON.stringify({ error: errorMessage })}\n\n`)
          );
          controller.close();
        }
      },
    });

    return new Response(readable, {
      headers: {
        'Content-Type': 'text/event-stream',
        'Cache-Control': 'no-cache',
        Connection: 'keep-alive',
      },
    });
  } catch {
    return new Response('Internal server error', { status: 500 });
  }
}
