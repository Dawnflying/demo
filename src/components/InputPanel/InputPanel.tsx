import React, { useState, useRef, useEffect } from 'react';
import { useResponsive } from '../../hooks/useResponsive';
import { useVoiceInput } from '../../hooks/useVoiceInput';
import { compressImage, validateImageFile } from '../../utils/imageUtils';
import {
  Mic,
  MicOff,
  Image as ImageIcon,
  Camera,
  Send,
  Brain,
  X,
} from 'lucide-react';

interface InputPanelProps {
  onSendMessage: (content: string, imageUrl?: string, enableThinking?: boolean) => void;
  isLoading: boolean;
}

/**
 * 输入面板组件
 * 支持文字、语音、图片输入，响应式布局
 */
const InputPanel: React.FC<InputPanelProps> = ({ onSendMessage, isLoading }) => {
  const { isMobile, isTablet } = useResponsive();
  const [input, setInput] = useState('');
  const [imageUrl, setImageUrl] = useState<string>('');
  const [enableThinking, setEnableThinking] = useState(false);
  const [showImageOptions, setShowImageOptions] = useState(false);

  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const {
    isListening,
    transcript,
    isSupported: voiceSupported,
    error: voiceError,
    startListening,
    stopListening,
    resetTranscript,
  } = useVoiceInput();

  // 语音识别结果更新到输入框
  useEffect(() => {
    if (transcript) {
      setInput(transcript);
    }
  }, [transcript]);

  // 自动调整textarea高度
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [input]);

  // 处理发送消息
  const handleSend = () => {
    if ((!input.trim() && !imageUrl) || isLoading) return;

    onSendMessage(input.trim(), imageUrl, enableThinking);
    setInput('');
    setImageUrl('');
    resetTranscript();

    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
    }
  };

  // 处理键盘事件
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  // 处理语音输入
  const handleVoiceToggle = () => {
    if (isListening) {
      stopListening();
    } else {
      startListening();
    }
  };

  // 处理图片上传
  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      alert(validation.error);
      return;
    }

    try {
      const compressed = await compressImage(file);
      setImageUrl(compressed);
      setShowImageOptions(false);
    } catch (error) {
      console.error('图片处理失败:', error);
      alert('图片处理失败，请重试');
    }
  };

  // 处理相机拍照
  const handleCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
      });

      // 创建视频元素捕获画面
      const video = document.createElement('video');
      video.srcObject = stream;
      video.play();

      video.onloadedmetadata = () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext('2d');
        if (ctx) {
          setTimeout(() => {
            ctx.drawImage(video, 0, 0);
            const imageData = canvas.toDataURL('image/jpeg');
            setImageUrl(imageData);
            stream.getTracks().forEach((track) => track.stop());
            setShowImageOptions(false);
          }, 100);
        }
      };
    } catch (error) {
      console.error('相机访问失败:', error);
      alert('无法访问相机，请检查权限设置');
    }
  };

  // 移除图片
  const handleRemoveImage = () => {
    setImageUrl('');
  };

  const inputContainerClass = `
    bg-white border-t border-gray-200
    ${isMobile ? 'p-3' : isTablet ? 'p-4' : 'p-5'}
  `;

  const buttonSize = isMobile ? 'w-9 h-9' : 'w-10 h-10';
  const iconSize = isMobile ? 18 : 20;

  return (
    <div className={inputContainerClass}>
      <div className="max-w-4xl mx-auto">
        {/* 图片预览 */}
        {imageUrl && (
          <div className="mb-3 relative inline-block">
            <img
              src={imageUrl}
              alt="预览"
              className={`rounded-lg ${isMobile ? 'max-h-32' : 'max-h-40'}`}
            />
            <button
              onClick={handleRemoveImage}
              className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
            >
              <X size={16} />
            </button>
          </div>
        )}

        {/* 深度思考模式开关 */}
        <div className="flex items-center gap-2 mb-2">
          <button
            onClick={() => setEnableThinking(!enableThinking)}
            className={`
              flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium
              transition-all duration-200
              ${
                enableThinking
                  ? 'bg-purple-100 text-purple-700 border-2 border-purple-300'
                  : 'bg-gray-100 text-gray-600 border-2 border-transparent'
              }
            `}
          >
            <Brain size={16} />
            <span>{isMobile ? '深度思考' : '深度思考模式'}</span>
          </button>
          {voiceError && (
            <span className="text-xs text-red-500">{voiceError}</span>
          )}
        </div>

        {/* 输入区域 */}
        <div className="flex items-end gap-2">
          <div className="flex-1 relative">
            <textarea
              ref={textareaRef}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={
                isListening
                  ? '正在聆听...'
                  : isMobile
                  ? '输入消息...'
                  : '输入消息，Shift+Enter换行，Enter发送'
              }
              disabled={isLoading || isListening}
              className={`
                w-full resize-none rounded-xl border border-gray-300
                focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
                ${isMobile ? 'px-3 py-2 text-sm' : 'px-4 py-3 text-base'}
                ${isListening ? 'bg-blue-50' : 'bg-white'}
                transition-colors
              `}
              rows={1}
              style={{ maxHeight: isMobile ? '120px' : '200px' }}
            />
          </div>

          {/* 功能按钮组 */}
          <div className="flex items-center gap-2">
            {/* 语音按钮 */}
            {voiceSupported && (
              <button
                onClick={handleVoiceToggle}
                disabled={isLoading}
                className={`
                  ${buttonSize} rounded-full flex items-center justify-center
                  transition-all duration-200
                  ${
                    isListening
                      ? 'bg-red-500 hover:bg-red-600 text-white animate-pulse'
                      : 'bg-gray-100 hover:bg-gray-200 text-gray-700'
                  }
                  disabled:opacity-50 disabled:cursor-not-allowed
                `}
                title={isListening ? '停止录音' : '语音输入'}
              >
                {isListening ? <MicOff size={iconSize} /> : <Mic size={iconSize} />}
              </button>
            )}

            {/* 图片按钮 */}
            <div className="relative">
              <button
                onClick={() => setShowImageOptions(!showImageOptions)}
                disabled={isLoading}
                className={`
                  ${buttonSize} rounded-full flex items-center justify-center
                  bg-gray-100 hover:bg-gray-200 text-gray-700
                  transition-colors disabled:opacity-50 disabled:cursor-not-allowed
                `}
                title="上传图片"
              >
                <ImageIcon size={iconSize} />
              </button>

              {/* 图片选项菜单 */}
              {showImageOptions && (
                <div
                  className={`
                    absolute bottom-full mb-2 right-0
                    bg-white rounded-lg shadow-lg border border-gray-200
                    ${isMobile ? 'w-36' : 'w-40'}
                    overflow-hidden
                  `}
                >
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-sm"
                  >
                    <ImageIcon size={16} />
                    选择图片
                  </button>
                  <button
                    onClick={handleCamera}
                    className="w-full px-4 py-2 text-left hover:bg-gray-50 flex items-center gap-2 text-sm border-t border-gray-100"
                  >
                    <Camera size={16} />
                    拍照
                  </button>
                </div>
              )}

              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleImageUpload}
                className="hidden"
              />
            </div>

            {/* 发送按钮 */}
            <button
              onClick={handleSend}
              disabled={(!input.trim() && !imageUrl) || isLoading}
              className={`
                ${buttonSize} rounded-full flex items-center justify-center
                bg-gradient-to-r from-blue-500 to-indigo-600
                hover:from-blue-600 hover:to-indigo-700
                text-white transition-all duration-200
                disabled:opacity-50 disabled:cursor-not-allowed
                disabled:from-gray-300 disabled:to-gray-400
              `}
              title="发送消息"
            >
              {isLoading ? (
                <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white" />
              ) : (
                <Send size={iconSize} />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InputPanel;
