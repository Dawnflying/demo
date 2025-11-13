// 设备类型
export type DeviceType = 'mobile' | 'tablet' | 'desktop';

// 消息角色
export type MessageRole = 'user' | 'assistant' | 'system';

// 输入类型
export type InputType = 'text' | 'voice' | 'image';

// 消息接口
export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  timestamp: number;
  inputType?: InputType;
  imageUrl?: string;
  isThinking?: boolean;
}

// AI响应接口
export interface AIResponse {
  content: string;
  isThinking?: boolean;
}

// 响应式配置
export interface ResponsiveConfig {
  deviceType: DeviceType;
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
  width: number;
  height: number;
}

// 语音识别配置
export interface VoiceConfig {
  lang?: string;
  continuous?: boolean;
  interimResults?: boolean;
}

// AI配置
export interface AIConfig {
  apiKey?: string;
  model?: string;
  temperature?: number;
  maxTokens?: number;
  enableThinking?: boolean;
}
