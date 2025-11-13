import { AIResponse } from '../types';

/**
 * AI服务 - 模拟AI响应
 * 在实际项目中，这里应该调用真实的AI API（如OpenAI、Claude等）
 */
export async function generateAIResponse(
  userMessage: string,
  imageUrl?: string,
  enableThinking?: boolean
): Promise<AIResponse> {
  // 模拟网络延迟
  await delay(enableThinking ? 2000 : 1000);

  // 模拟AI响应逻辑
  let content = '';

  // 深度思考模式
  if (enableThinking) {
    content = generateThinkingResponse(userMessage, imageUrl);
  } else if (imageUrl) {
    content = generateImageResponse(userMessage);
  } else {
    content = generateTextResponse(userMessage);
  }

  return {
    content,
    isThinking: enableThinking,
  };
}

/**
 * 生成深度思考模式响应
 */
function generateThinkingResponse(userMessage: string, imageUrl?: string): string {
  const thinkingPrefixes = [
    '让我深入思考一下这个问题...\n\n',
    '这是一个很有意思的问题，让我仔细分析...\n\n',
    '我需要从多个角度来考虑这个问题...\n\n',
  ];

  const prefix = thinkingPrefixes[Math.floor(Math.random() * thinkingPrefixes.length)];

  if (imageUrl) {
    return `${prefix}我看到你上传了一张图片。基于图片内容和你的问题"${userMessage}"，我的深度分析如下：\n\n1. 首先，我注意到图片中的主要元素...\n2. 其次，结合你的问题，我认为...\n3. 综合考虑，我的建议是...\n\n这是我经过深度思考后的答案。`;
  }

  // 根据问题类型生成不同的响应
  if (userMessage.includes('如何') || userMessage.includes('怎么')) {
    return `${prefix}针对"${userMessage}"这个问题，我的分析如下：\n\n**第一步：理解核心需求**\n${userMessage}的关键在于找到正确的方法和路径。\n\n**第二步：方案分析**\n我们可以从以下几个维度来考虑：\n1. 技术可行性\n2. 实施难度\n3. 预期效果\n\n**第三步：推荐方案**\n基于以上分析，我建议采用渐进式的方法，先从简单的开始，逐步优化。\n\n**总结**\n通过系统性的思考，我们可以找到最适合的解决方案。`;
  }

  if (userMessage.includes('为什么') || userMessage.includes('原因')) {
    return `${prefix}关于"${userMessage}"，让我从多个层面分析原因：\n\n**直接原因：**\n表面上看，这个现象的直接原因是...\n\n**深层原因：**\n但如果深入思考，我们会发现背后的根本原因可能是...\n\n**系统性因素：**\n此外，还需要考虑整个系统环境的影响...\n\n**结论：**\n综合以上分析，我认为这是多种因素共同作用的结果。`;
  }

  return `${prefix}对于"${userMessage}"这个问题，我进行了全面的思考。\n\n从不同角度来看：\n- **理论层面**：我们需要理解基本原理\n- **实践层面**：实际应用中的考虑因素\n- **创新层面**：可能的优化和改进方向\n\n经过深度分析，我认为最重要的是找到理论与实践的平衡点，这样才能得到最优解。`;
}

/**
 * 生成图片相关响应
 */
function generateImageResponse(userMessage: string): string {
  const responses = [
    `我已经收到你上传的图片。关于"${userMessage}"，基于图片内容，我的理解是：\n\n图片中展示了相关的视觉信息，这对于理解你的问题很有帮助。结合图片和你的描述，我建议...`,
    `感谢你提供的图片！这让我能更好地理解你的问题"${userMessage}"。从图片中，我观察到...这些信息对于回答你的问题非常重要。`,
    `我已经分析了你上传的图片。针对"${userMessage}"这个问题，图片提供了重要的上下文信息。让我为你详细解答...`,
  ];

  return responses[Math.floor(Math.random() * responses.length)];
}

/**
 * 生成文本响应
 */
function generateTextResponse(userMessage: string): string {
  // 问候语检测
  if (isGreeting(userMessage)) {
    return '你好！我是AI助手，很高兴为你服务。你可以通过文字、语音或图片的方式向我提问，我会尽力帮助你。有什么我可以帮助你的吗？';
  }

  // 功能介绍请求
  if (userMessage.includes('功能') || userMessage.includes('能做什么')) {
    return '我是一个智能AI问答助手，支持以下功能：\n\n📝 **文字对话**：直接输入问题\n🎤 **语音输入**：点击麦克风图标说出你的问题\n📷 **图片识别**：上传图片，我可以帮你分析\n🧠 **深度思考**：开启深度思考模式，获得更详细的分析\n\n我可以回答各种问题，提供建议，帮助你解决问题。试试问我任何问题吧！';
  }

  // 技术问题
  if (
    userMessage.includes('代码') ||
    userMessage.includes('编程') ||
    userMessage.includes('开发')
  ) {
    return `关于"${userMessage}"，这是一个技术相关的问题。\n\n在软件开发中，我们需要考虑多个方面：代码质量、性能优化、可维护性等。具体到你的问题，我建议：\n\n1. 先明确需求和目标\n2. 选择合适的技术栈\n3. 编写清晰的代码\n4. 进行充分的测试\n\n如果你需要更具体的代码示例或详细指导，可以开启"深度思考"模式，我会提供更深入的分析。`;
  }

  // 默认响应
  const defaultResponses = [
    `我理解你的问题是关于"${userMessage}"。这是一个很好的问题！让我为你解答：\n\n基于你的问题，我的理解和建议是...（这里会有更详细的回答）\n\n如果你需要更深入的分析，可以尝试开启"深度思考"模式。`,
    `谢谢你的提问！关于"${userMessage}"，我的想法是：\n\n这个问题涉及到多个方面的考虑。简单来说，关键在于找到平衡点和最佳实践。\n\n你还有其他相关的问题吗？我很乐意继续帮助你。`,
    `这是一个有趣的问题："${userMessage}"。\n\n从我的角度来看，我们可以从以下几个方面来思考：\n- 问题的本质是什么\n- 有哪些可能的解决方案\n- 如何选择最适合的方法\n\n希望这个回答对你有帮助！`,
  ];

  return defaultResponses[Math.floor(Math.random() * defaultResponses.length)];
}

/**
 * 检测是否为问候语
 */
function isGreeting(message: string): boolean {
  const greetings = ['你好', '您好', 'hello', 'hi', '嗨', '哈喽'];
  const lowerMessage = message.toLowerCase().trim();
  return greetings.some(greeting => lowerMessage.includes(greeting));
}

/**
 * 延迟函数
 */
function delay(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms));
}

/**
 * 真实AI API调用示例（需要配置API密钥）
 *
 * export async function callRealAI(message: string, apiKey: string): Promise<string> {
 *   const response = await fetch('https://api.openai.com/v1/chat/completions', {
 *     method: 'POST',
 *     headers: {
 *       'Content-Type': 'application/json',
 *       'Authorization': `Bearer ${apiKey}`,
 *     },
 *     body: JSON.stringify({
 *       model: 'gpt-4',
 *       messages: [{ role: 'user', content: message }],
 *     }),
 *   });
 *
 *   const data = await response.json();
 *   return data.choices[0].message.content;
 * }
 */
