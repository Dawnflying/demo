import { useState, useCallback } from 'react';
import { Message, AIResponse, AIConfig } from '../types';
import { generateAIResponse } from '../utils/aiService';

interface UseAIReturn {
  messages: Message[];
  isLoading: boolean;
  error: string | null;
  sendMessage: (content: string, imageUrl?: string, enableThinking?: boolean) => Promise<void>;
  clearMessages: () => void;
  setMessages: React.Dispatch<React.SetStateAction<Message[]>>;
}

/**
 * AI对话Hook
 * 管理对话历史和AI响应
 */
export const useAI = (config: AIConfig = {}): UseAIReturn => {
  const [messages, setMessages] = useState<Message[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const sendMessage = useCallback(
    async (content: string, imageUrl?: string, enableThinking?: boolean) => {
      if (!content.trim() && !imageUrl) return;

      // 创建用户消息
      const userMessage: Message = {
        id: Date.now().toString(),
        role: 'user',
        content,
        timestamp: Date.now(),
        imageUrl,
        inputType: imageUrl ? 'image' : 'text',
      };

      setMessages(prev => [...prev, userMessage]);
      setIsLoading(true);
      setError(null);

      try {
        // 调用AI服务
        const response: AIResponse = await generateAIResponse(
          content,
          imageUrl,
          enableThinking || config.enableThinking
        );

        // 创建AI响应消息
        const assistantMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: response.content,
          timestamp: Date.now(),
          isThinking: response.isThinking,
        };

        setMessages(prev => [...prev, assistantMessage]);
      } catch (err) {
        console.error('AI响应错误:', err);
        setError(err instanceof Error ? err.message : '发送消息失败');

        // 添加错误消息
        const errorMessage: Message = {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: '抱歉，我现在无法回答您的问题。请稍后再试。',
          timestamp: Date.now(),
        };

        setMessages(prev => [...prev, errorMessage]);
      } finally {
        setIsLoading(false);
      }
    },
    [config.enableThinking]
  );

  const clearMessages = useCallback(() => {
    setMessages([]);
    setError(null);
  }, []);

  return {
    messages,
    isLoading,
    error,
    sendMessage,
    clearMessages,
    setMessages,
  };
};
