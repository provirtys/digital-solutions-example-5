
export interface Product {
  id: string;
  name: string;
  category: 'machine' | 'tooling' | 'tool' | 'consumable';
  description: string;
  specs: Record<string, string>;
  imageUrl: string;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface GroundingChunk {
  maps?: {
    uri: string;
    title: string;
  };
  web?: {
    uri: string;
    title: string;
  };
}
