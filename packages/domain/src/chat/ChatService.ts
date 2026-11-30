export type ChatMessage = {
  id: string;
  jobId: string;
  senderUserId: string;
  body: string;
  createdAt: string;
};

const MAX_BODY = 4000;

export function sanitizeChatBody(body: string): string {
  const trimmed = body.trim();
  if (!trimmed) throw new Error('empty_message');
  if (trimmed.length > MAX_BODY) throw new Error('message_too_long');
  return trimmed;
}
