# AI智能问答系统 - 响应式多端适配

一个功能强大的AI智能问答工具，支持自动根据分辨率自适应移动端、平板端和Web端。

## 🌟 核心特性

### 📱 响应式设计
- **移动端** (< 768px): 优化的触摸交互，紧凑的界面布局
- **平板端** (768px - 1024px): 平衡的视觉体验和功能布局
- **桌面端** (> 1024px): 完整的功能展示和宽敞的操作空间
- **实时适配**: 窗口大小改变时自动切换布局

### 🚀 强大功能

#### 1️⃣ 多种输入方式
- **📝 文字输入**: 支持多行文本，Shift+Enter换行，Enter发送
- **🎤 语音输入**: 基于Web Speech API的实时语音识别（支持中文）
- **📷 图片上传**:
  - 从相册选择图片
  - 实时拍照上传
  - 自动压缩优化
  - 支持JPG、PNG、GIF、WebP格式

#### 2️⃣ AI深度思考模式
- 一键开启深度分析
- 更详细的推理过程
- 多角度问题解析
- 系统性的回答结构

#### 3️⃣ 智能对话
- 上下文理解
- 自然语言处理
- 多种问题类型识别
- 个性化响应

#### 4️⃣ 优秀的用户体验
- 流畅的动画效果
- 实时加载状态反馈
- 消息自动滚动
- 响应式图标和按钮
- 直观的操作提示

## 🏗️ 技术架构

### 前端技术栈
- **框架**: React 18 + TypeScript
- **构建工具**: Vite 5
- **样式方案**: Tailwind CSS 3
- **图标库**: Lucide React
- **语音识别**: Web Speech API
- **图片处理**: Canvas API

### 项目结构
```
src/
├── components/              # React组件
│   ├── ChatInterface/      # 聊天界面主组件
│   ├── InputPanel/         # 输入面板（文字/语音/图片）
│   ├── MessageList/        # 消息列表
│   └── ThinkingMode/       # 深度思考模式
├── hooks/                  # 自定义Hooks
│   ├── useResponsive.ts   # 响应式检测
│   ├── useVoiceInput.ts   # 语音输入
│   └── useAI.ts           # AI对话管理
├── utils/                  # 工具函数
│   ├── aiService.ts       # AI服务
│   └── imageUtils.ts      # 图片处理
├── types/                  # TypeScript类型定义
└── styles/                 # 全局样式
```

### 核心设计模式

#### 1. 组件化封装
每个组件都是自包含的，可以独立工作：
- 单一职责原则
- Props接口清晰
- 样式封装完整

#### 2. 响应式自适应
使用自定义Hook `useResponsive` 统一管理：
```typescript
const { deviceType, isMobile, isTablet, isDesktop, width, height } = useResponsive();
```

#### 3. 条件渲染
组件内部根据设备类型自动调整：
```typescript
className={`${isMobile ? 'text-sm px-3' : 'text-base px-4'}`}
```

## 🚀 快速开始

### 安装依赖
```bash
npm install
```

### 开发模式
```bash
npm run dev
```
访问 http://localhost:3000

### 生产构建
```bash
npm run build
```

### 预览生产版本
```bash
npm run preview
```

## 📱 响应式断点

系统使用以下断点进行设备检测：

| 设备类型 | 断点范围 | 特性 |
|---------|---------|------|
| 移动端 | < 768px | 紧凑布局、触摸优化 |
| 平板端 | 768px - 1024px | 平衡布局 |
| 桌面端 | ≥ 1024px | 完整功能展示 |

## 🎨 设计理念

### 一套代码，多端适配
- **统一的组件接口**: 所有设备使用相同的组件
- **智能样式切换**: 基于断点自动调整样式
- **动态行为适配**: 根据设备能力启用功能

### 性能优化
- 防抖处理窗口resize事件
- 图片自动压缩
- 懒加载和代码分割
- 最小化重渲染

### 可访问性
- 语义化HTML
- 键盘导航支持
- 屏幕阅读器友好
- 清晰的视觉反馈

## 🔧 配置说明

### AI服务配置
当前使用模拟AI响应，实际部署时可以替换为真实的AI API：

1. 修改 `src/utils/aiService.ts`
2. 配置API密钥和端点
3. 实现真实的API调用逻辑

示例：
```typescript
export async function generateAIResponse(message: string) {
  const response = await fetch('YOUR_AI_API_ENDPOINT', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${YOUR_API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ message }),
  });
  return response.json();
}
```

### 语音识别配置
在 `useVoiceInput` Hook中可以配置：
- 语言 (默认: zh-CN)
- 连续识别
- 中间结果显示

## 🌐 浏览器支持

- ✅ Chrome/Edge (推荐)
- ✅ Safari
- ✅ Firefox
- ⚠️ 语音识别需要Chrome/Edge/Safari

## 📄 许可证

MIT License

## 🤝 贡献

欢迎提交Issue和Pull Request！

## 📞 联系方式

如有问题或建议，请提交Issue。

---

**享受智能对话的乐趣！** 🎉
