import React, { useEffect, useRef } from 'react';
import { Message } from '../../types';
import { useResponsive } from '../../hooks/useResponsive';
import MessageItem from './MessageItem';

interface MessageListProps {
  messages: Message[];
}

/**
 * 消息列表组件
 * 响应式布局，自动适配不同设备
 */
const MessageList: React.FC<MessageListProps> = ({ messages }) => {
  const { deviceType, isMobile } = useResponsive();
  const messagesEndRef = useRef<HTMLDivElement>(null);

  // 自动滚动到最新消息
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  if (messages.length === 0) {
    return (
      <div className="flex-1 flex items-center justify-center p-4">
        <EmptyState deviceType={deviceType} />
      </div>
    );
  }

  return (
    <div
      className={`
        flex-1 overflow-y-auto overflow-x-hidden
        ${isMobile ? 'px-3 py-4' : 'px-6 py-6'}
        scroll-smooth
      `}
    >
      <div className="max-w-4xl mx-auto space-y-4">
        {messages.map((message) => (
          <MessageItem key={message.id} message={message} />
        ))}
        <div ref={messagesEndRef} />
      </div>
    </div>
  );
};

/**
 * 空状态组件
 */
const EmptyState: React.FC<{ deviceType: string }> = ({ deviceType }) => {
  const isMobile = deviceType === 'mobile';

  return (
    <div className="text-center space-y-4 max-w-md mx-auto">
      <div className={`${isMobile ? 'text-5xl' : 'text-6xl'}`}>🤖</div>
      <h2
        className={`
          font-semibold text-gray-800
          ${isMobile ? 'text-xl' : 'text-2xl'}
        `}
      >
        欢迎使用AI智能问答
      </h2>
      <p className={`text-gray-600 ${isMobile ? 'text-sm' : 'text-base'}`}>
        你可以通过以下方式与我交流：
      </p>
      <div className="grid grid-cols-1 gap-3 text-left">
        <FeatureCard
          icon="📝"
          title="文字输入"
          description="直接输入你的问题"
          isMobile={isMobile}
        />
        <FeatureCard
          icon="🎤"
          title="语音输入"
          description="点击麦克风说出问题"
          isMobile={isMobile}
        />
        <FeatureCard
          icon="📷"
          title="图片上传"
          description="上传图片进行分析"
          isMobile={isMobile}
        />
        <FeatureCard
          icon="🧠"
          title="深度思考"
          description="获得更详细的分析"
          isMobile={isMobile}
        />
      </div>
    </div>
  );
};

/**
 * 功能卡片组件
 */
const FeatureCard: React.FC<{
  icon: string;
  title: string;
  description: string;
  isMobile: boolean;
}> = ({ icon, title, description, isMobile }) => (
  <div
    className={`
      bg-gradient-to-r from-blue-50 to-indigo-50
      rounded-lg p-3 flex items-start gap-3
      border border-blue-100
      ${isMobile ? 'text-sm' : 'text-base'}
    `}
  >
    <span className={`${isMobile ? 'text-2xl' : 'text-3xl'}`}>{icon}</span>
    <div>
      <h3 className="font-semibold text-gray-800">{title}</h3>
      <p className="text-gray-600 text-xs mt-1">{description}</p>
    </div>
  </div>
);

export default MessageList;
