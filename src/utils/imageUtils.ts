/**
 * 图片处理工具函数
 */

/**
 * 压缩图片
 */
export async function compressImage(
  file: File,
  maxWidth: number = 1920,
  maxHeight: number = 1080,
  quality: number = 0.8
): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();

    reader.onload = (e) => {
      const img = new Image();

      img.onload = () => {
        const canvas = document.createElement('canvas');
        let width = img.width;
        let height = img.height;

        // 计算缩放比例
        if (width > maxWidth || height > maxHeight) {
          const ratio = Math.min(maxWidth / width, maxHeight / height);
          width *= ratio;
          height *= ratio;
        }

        canvas.width = width;
        canvas.height = height;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          reject(new Error('无法获取canvas上下文'));
          return;
        }

        ctx.drawImage(img, 0, 0, width, height);

        // 转换为base64
        const base64 = canvas.toDataURL('image/jpeg', quality);
        resolve(base64);
      };

      img.onerror = () => {
        reject(new Error('图片加载失败'));
      };

      img.src = e.target?.result as string;
    };

    reader.onerror = () => {
      reject(new Error('文件读取失败'));
    };

    reader.readAsDataURL(file);
  });
}

/**
 * 验证图片文件
 */
export function validateImageFile(file: File): { valid: boolean; error?: string } {
  const validTypes = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
  const maxSize = 10 * 1024 * 1024; // 10MB

  if (!validTypes.includes(file.type)) {
    return {
      valid: false,
      error: '不支持的图片格式，请上传 JPG、PNG、GIF 或 WebP 格式的图片',
    };
  }

  if (file.size > maxSize) {
    return {
      valid: false,
      error: '图片大小超过10MB，请选择更小的图片',
    };
  }

  return { valid: true };
}

/**
 * 从相机获取图片
 */
export async function captureFromCamera(): Promise<File | null> {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({
      video: { facingMode: 'environment' },
    });

    return new Promise((resolve) => {
      const video = document.createElement('video');
      video.srcObject = stream;
      video.play();

      video.onloadedmetadata = () => {
        const canvas = document.createElement('canvas');
        canvas.width = video.videoWidth;
        canvas.height = video.videoHeight;

        const ctx = canvas.getContext('2d');
        if (!ctx) {
          stream.getTracks().forEach(track => track.stop());
          resolve(null);
          return;
        }

        ctx.drawImage(video, 0, 0);

        canvas.toBlob((blob) => {
          stream.getTracks().forEach(track => track.stop());

          if (blob) {
            const file = new File([blob], `camera-${Date.now()}.jpg`, {
              type: 'image/jpeg',
            });
            resolve(file);
          } else {
            resolve(null);
          }
        }, 'image/jpeg');
      };
    });
  } catch (error) {
    console.error('相机访问失败:', error);
    return null;
  }
}
