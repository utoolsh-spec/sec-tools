import React from 'react';

export type Language = 'en' | 'zh';

export enum ToolCategory {
  ENCODING = 'Encoding & Hashing',
  ENCRYPTION = 'Encryption',
  GENERATORS = 'Generators',
}

export enum ToolType {
  BASE64 = 'base64',
  URL = 'url',
  HASH = 'hash',
  AES = 'aes',
  RSA = 'rsa',
  SM = 'sm',
  PASSWORD = 'password',
  UUID = 'uuid',
  JWT = 'jwt',
  ANALYZER = 'analyzer',
}

export interface ToolDef {
  id: ToolType;
  name: string;
  category: ToolCategory;
  description: string;
  icon: React.ComponentType<any>;
}

export interface CryptoResult {
  success: boolean;
  data: string;
  error?: string;
}
