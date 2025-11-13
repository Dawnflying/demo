import { useState, useEffect, useCallback, useRef } from 'react';
import { VoiceConfig } from '../types';

// 检查浏览器是否支持语音识别
const SpeechRecognition =
  (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

const isSupported = !!SpeechRecognition;

interface UseVoiceInputReturn {
  isListening: boolean;
  transcript: string;
  isSupported: boolean;
  error: string | null;
  startListening: () => void;
  stopListening: () => void;
  resetTranscript: () => void;
}

/**
 * 语音输入Hook
 * 使用Web Speech API实现语音识别
 */
export const useVoiceInput = (config: VoiceConfig = {}): UseVoiceInputReturn => {
  const [isListening, setIsListening] = useState(false);
  const [transcript, setTranscript] = useState('');
  const [error, setError] = useState<string | null>(null);

  const recognitionRef = useRef<any>(null);

  useEffect(() => {
    if (!isSupported) {
      setError('浏览器不支持语音识别功能');
      return;
    }

    // 初始化语音识别
    const recognition = new SpeechRecognition();
    recognition.lang = config.lang || 'zh-CN';
    recognition.continuous = config.continuous ?? false;
    recognition.interimResults = config.interimResults ?? true;

    recognition.onstart = () => {
      setIsListening(true);
      setError(null);
    };

    recognition.onresult = (event: any) => {
      let finalTranscript = '';
      let interimTranscript = '';

      for (let i = event.resultIndex; i < event.results.length; i++) {
        const transcriptPiece = event.results[i][0].transcript;
        if (event.results[i].isFinal) {
          finalTranscript += transcriptPiece;
        } else {
          interimTranscript += transcriptPiece;
        }
      }

      setTranscript(prev => {
        if (finalTranscript) {
          return prev + finalTranscript;
        }
        return prev + interimTranscript;
      });
    };

    recognition.onerror = (event: any) => {
      console.error('语音识别错误:', event.error);

      const errorMessages: Record<string, string> = {
        'no-speech': '未检测到语音，请重试',
        'audio-capture': '无法访问麦克风',
        'not-allowed': '麦克风权限被拒绝',
        'network': '网络错误',
        'aborted': '语音识别已中止',
      };

      setError(errorMessages[event.error] || `语音识别错误: ${event.error}`);
      setIsListening(false);
    };

    recognition.onend = () => {
      setIsListening(false);
    };

    recognitionRef.current = recognition;

    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
    };
  }, [config.lang, config.continuous, config.interimResults]);

  const startListening = useCallback(() => {
    if (!isSupported) {
      setError('浏览器不支持语音识别功能');
      return;
    }

    if (recognitionRef.current && !isListening) {
      try {
        setTranscript('');
        setError(null);
        recognitionRef.current.start();
      } catch (err) {
        console.error('启动语音识别失败:', err);
        setError('启动语音识别失败');
      }
    }
  }, [isListening]);

  const stopListening = useCallback(() => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
  }, [isListening]);

  const resetTranscript = useCallback(() => {
    setTranscript('');
  }, []);

  return {
    isListening,
    transcript,
    isSupported,
    error,
    startListening,
    stopListening,
    resetTranscript,
  };
};
