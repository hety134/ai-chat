import type { Message, MessageRole } from './types';

const API_KEY = import.meta.env.VITE_ZHIPU_API_KEY;
const API_URL = 'https://open.bigmodel.cn/api/paas/v4/chat/completions';
const MODEL = 'glm-4-flash';

interface ChatMessage {
  role: MessageRole;
  content: string;
}

export class ChatAPIError extends Error {
  constructor(
    message: string,
    public readonly status?: number
  ) {
    super(message);
    this.name = 'ChatAPIError';
  }
}

export async function* streamChat(
  messages: Message[]
): AsyncGenerator<string, void, unknown> {
  if (!API_KEY) {
    throw new ChatAPIError('API Key 未配置，请在 .env.local 文件中设置 VITE_ZHIPU_API_KEY');
  }

  const chatMessages: ChatMessage[] = messages.map((msg) => ({
    role: msg.role,
    content: msg.content,
  }));

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages: chatMessages,
      stream: true,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text().catch(() => '未知错误');
    throw new ChatAPIError(
      `API 请求失败: ${response.status} ${errorText}`,
      response.status
    );
  }

  if (!response.body) {
    throw new ChatAPIError('响应体为空');
  }

  const reader = response.body.getReader();
  const decoder = new TextDecoder('utf-8');
  let buffer = '';

  try {
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      buffer += decoder.decode(value, { stream: true });
      const lines = buffer.split('\n');
      buffer = lines.pop() || '';

      for (const line of lines) {
        const trimmedLine = line.trim();
        if (!trimmedLine || !trimmedLine.startsWith('data:')) continue;

        const data = trimmedLine.slice(5).trim();
        if (data === '[DONE]') return;

        try {
          const parsed = JSON.parse(data);
          const content = parsed.choices?.[0]?.delta?.content;
          if (content) {
            yield content;
          }
        } catch {
          // 忽略解析失败的行
        }
      }
    }

    // 处理剩余缓冲区
    if (buffer.trim()) {
      const trimmedLine = buffer.trim();
      if (trimmedLine.startsWith('data:')) {
        const data = trimmedLine.slice(5).trim();
        if (data !== '[DONE]') {
          try {
            const parsed = JSON.parse(data);
            const content = parsed.choices?.[0]?.delta?.content;
            if (content) {
              yield content;
            }
          } catch {
            // 忽略解析失败的行
          }
        }
      }
    }
  } finally {
    reader.releaseLock();
  }
}
