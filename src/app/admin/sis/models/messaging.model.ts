// messaging.model.ts
export type MessageChannel = 'SMS' | 'WHATSAPP';

export interface ClassMessage {
  channel: MessageChannel;
  message: string;
}
