import React from 'react';
import { useAI } from '../../hooks/useAI';
import { useResponsive } from '../../hooks/useResponsive';
import MessageList from '../MessageList/MessageList';
import InputPanel from '../InputPanel/InputPanel';
import { Trash2 } from 'lucide-react';

/**
 * 聊天界面主组件
 * 响应式设计，整合所有子组件
 */
const ChatInterface: React.FC = () => {
  const { messages, isLoading, sendMessage, clearMessages } = useAI();
  const { deviceType, isMobile, width } = useResponsive();

  const handleClearChat = () => {
    if (messages.length === 0) return;

    if (confirm('确定要清空所有对话记录吗？')) {
      clearMessages();
    }
  };

  return (
    <div className="h-screen flex flex-col bg-gradient-to-br from-blue-50 via-white to-indigo-50">
      {/* 顶部导航栏 */}
      <Header
        deviceType={deviceType}
        isMobile={isMobile}
        width={width}
        onClearChat={handleClearChat}
        hasMessages={messages.length > 0}
      />

      {/* 消息列表区域 */}
      <MessageList messages={messages} />

      {/* 输入面板区域 */}
      <InputPanel onSendMessage={sendMessage} isLoading={isLoading} />

      {/* 加载指示器 */}
      {isLoading && <LoadingIndicator isMobile={isMobile} />}
    </div>
  );
};

/**
 * 顶部导航栏组件
 */
interface HeaderProps {
  deviceType: string;
  isMobile: boolean;
  width: number;
  onClearChat: () => void;
  hasMessages: boolean;
}

const Header: React.FC<HeaderProps> = ({
  deviceType,
  isMobile,
  width,
  onClearChat,
  hasMessages,
}) => {
  return (
    <header
      className={`
        bg-white border-b border-gray-200 shadow-sm
        ${isMobile ? 'px-4 py-3' : 'px-6 py-4'}
      `}
    >
      <div className="max-w-4xl mx-auto flex items-center justify-between">
        {/* 标题和设备信息 */}
        <div className="flex items-center gap-3">
          <div className="text-3xl">🤖</div>
          <div>
            <h1
              className={`
                font-bold text-gray-800
                ${isMobile ? 'text-lg' : 'text-xl'}
              `}
            >
              AI智能问答
            </h1>
            <div className="flex items-center gap-2 text-xs text-gray-500 mt-0.5">
              <span className="flex items-center gap-1">
                {getDeviceIcon(deviceType)}
                {getDeviceLabel(deviceType, width)}
              </span>
            </div>
          </div>
        </div>

        {/* 操作按钮 */}
        <div className="flex items-center gap-2">
          <button
            onClick={onClearChat}
            disabled={!hasMessages}
            className={`
              ${isMobile ? 'p-2' : 'px-3 py-2'}
              rounded-lg text-gray-600 hover:bg-gray-100
              transition-colors disabled:opacity-30 disabled:cursor-not-allowed
              flex items-center gap-2
            `}
            title="清空对话"
          >
            <Trash2 size={isMobile ? 16 : 18} />
            {!isMobile && <span className="text-sm">清空</span>}
          </button>
        </div>
      </div>
    </header>
  );
};

/**
 * 加载指示器组件
 */
const LoadingIndicator: React.FC<{ isMobile: boolean }> = ({ isMobile }) => (
  <div
    className={`
      fixed bottom-24 left-1/2 transform -translate-x-1/2
      bg-blue-500 text-white rounded-full shadow-lg
      flex items-center gap-2
      ${isMobile ? 'px-4 py-2 text-sm' : 'px-5 py-2.5 text-base'}
      animate-pulse
    `}
  >
    <div className="w-2 h-2 bg-white rounded-full animate-bounce" />
    <div
      className="w-2 h-2 bg-white rounded-full animate-bounce"
      style={{ animationDelay: '0.1s' }}
    />
    <div
      className="w-2 h-2 bg-white rounded-full animate-bounce"
      style={{ animationDelay: '0.2s' }}
    />
    <span className="ml-1">AI思考中</span>
  </div>
);

/**
 * 获取设备图标
 */
function getDeviceIcon(deviceType: string): string {
  switch (deviceType) {
    case 'mobile':
      return '📱';
    case 'tablet':
      return '📱';
    case 'desktop':
      return '💻';
    default:
      return '🖥️';
  }
}

/**
 * 获取设备标签
 */
function getDeviceLabel(deviceType: string, width: number): string {
  return `${deviceType.toUpperCase()} (${width}px)`;
}

export default ChatInterface;
