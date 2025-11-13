import React from 'react';
import { Message } from '../../types';
import { useResponsive } from '../../hooks/useResponsive';

interface MessageItemProps {
  message: Message;
}

/**
 * 单条消息组件
 * 响应式设计，根据设备类型调整样式
 */
const MessageItem: React.FC<MessageItemProps> = ({ message }) => {
  const { isMobile } = useResponsive();
  const isUser = message.role === 'user';

  return (
    <div
      className={`
        flex gap-3 animate-fadeIn
        ${isUser ? 'flex-row-reverse' : 'flex-row'}
        ${isMobile ? 'text-sm' : 'text-base'}
      `}
    >
      {/* 头像 */}
      <div
        className={`
          flex-shrink-0 rounded-full flex items-center justify-center
          ${isMobile ? 'w-8 h-8 text-lg' : 'w-10 h-10 text-xl'}
          ${
            isUser
              ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white'
              : 'bg-gradient-to-br from-purple-500 to-pink-600 text-white'
          }
        `}
      >
        {isUser ? '👤' : '🤖'}
      </div>

      {/* 消息内容 */}
      <div
        className={`
          flex-1 max-w-[85%]
          ${isUser ? 'flex justify-end' : 'flex justify-start'}
        `}
      >
        <div
          className={`
            rounded-2xl shadow-sm
            ${isMobile ? 'px-3 py-2' : 'px-4 py-3'}
            ${
              isUser
                ? 'bg-gradient-to-br from-blue-500 to-indigo-600 text-white'
                : 'bg-white border border-gray-200 text-gray-800'
            }
            ${message.isThinking ? 'border-2 border-purple-300' : ''}
          `}
        >
          {/* 深度思考标识 */}
          {message.isThinking && (
            <div className="flex items-center gap-2 mb-2 text-purple-600 text-xs font-semibold">
              <span className="animate-pulse">🧠</span>
              深度思考模式
            </div>
          )}

          {/* 图片 */}
          {message.imageUrl && (
            <div className="mb-2">
              <img
                src={message.imageUrl}
                alt="上传的图片"
                className={`
                  rounded-lg max-w-full h-auto
                  ${isMobile ? 'max-h-48' : 'max-h-64'}
                `}
              />
            </div>
          )}

          {/* 文字内容 */}
          <div className="whitespace-pre-wrap break-words leading-relaxed">
            {message.content}
          </div>

          {/* 时间戳 */}
          <div
            className={`
              mt-2 text-xs opacity-70
              ${isUser ? 'text-blue-100' : 'text-gray-500'}
            `}
          >
            {formatTimestamp(message.timestamp)}
          </div>
        </div>
      </div>
    </div>
  );
};

/**
 * 格式化时间戳
 */
function formatTimestamp(timestamp: number): string {
  const date = new Date(timestamp);
  const hours = date.getHours().toString().padStart(2, '0');
  const minutes = date.getMinutes().toString().padStart(2, '0');
  return `${hours}:${minutes}`;
}

export default MessageItem;
