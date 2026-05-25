/**
 * BlueEagle AI Gateway - Node.js Examples
 * 蓝鹰AI网关 Node.js 示例
 * 
 * API地址: https://ahg.codes/v1
 * 文档: https://ahg.codes/docs
 */

import OpenAI from 'openai';

// 配置您的API Key
const apiKey = process.env.BLUEEAGLE_API_KEY || 'your-api-key-here';

// 初始化客户端
const client = new OpenAI({
  apiKey: apiKey,
  baseURL: 'https://ahg.codes/v1'  // ⚠️ 重要：这是正确的API地址
});

/**
 * GPT-4o 对话示例
 */
async function exampleGPT4o() {
  console.log('='.repeat(50));
  console.log('GPT-4o 对话示例');
  console.log('='.repeat(50));
  
  try {
    const response = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: '你是一个有帮助的AI助手。' },
        { role: 'user', content: '请介绍一下蓝鹰AI网关的核心优势。' }
      ],
      temperature: 0.7,
      max_tokens: 500
    });
    
    console.log('回复:', response.choices[0].message.content);
    console.log('消耗Token:', response.usage.total_tokens);
    console.log();
  } catch (error) {
    console.error('请求失败:', error.message);
  }
}

/**
 * GPT-4o Mini 对话示例
 */
async function exampleGPT4oMini() {
  console.log('='.repeat(50));
  console.log('GPT-4o Mini 对话示例');
  console.log('='.repeat(50));
  
  try {
    const response = await client.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'user', content: '你好，用一句话介绍自己。' }
      ],
      max_tokens: 100
    });
    
    console.log('回复:', response.choices[0].message.content);
    console.log();
  } catch (error) {
    console.error('请求失败:', error.message);
  }
}

/**
 * Claude 3.5 Sonnet 对话示例
 */
async function exampleClaude() {
  console.log('='.repeat(50));
  console.log('Claude 3.5 Sonnet 对话示例');
  console.log('='.repeat(50));
  
  try {
    const response = await client.chat.completions.create({
      model: 'claude-3-5-sonnet-20240620',
      messages: [
        { role: 'system', content: '你是一个有帮助的AI助手。' },
        { role: 'user', content: '请介绍一下你自己。' }
      ],
      temperature: 0.7,
      max_tokens: 500
    });
    
    console.log('回复:', response.choices[0].message.content);
    console.log('消耗Token:', response.usage.total_tokens);
    console.log();
  } catch (error) {
    console.error('请求失败:', error.message);
  }
}

/**
 * Gemini 2.0 Flash 对话示例
 */
async function exampleGemini() {
  console.log('='.repeat(50));
  console.log('Gemini 2.0 Flash 对话示例');
  console.log('='.repeat(50));
  
  try {
    const response = await client.chat.completions.create({
      model: 'gemini-2.0-flash',
      messages: [
        { role: 'user', content: '请介绍一下你自己。' }
      ],
      temperature: 0.7,
      max_tokens: 500
    });
    
    console.log('回复:', response.choices[0].message.content);
    console.log('消耗Token:', response.usage.total_tokens);
    console.log();
  } catch (error) {
    console.error('请求失败:', error.message);
  }
}

/**
 * 流式输出示例
 */
async function exampleStreaming() {
  console.log('='.repeat(50));
  console.log('GPT-4o 流式输出示例');
  console.log('='.repeat(50));
  
  try {
    const stream = await client.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'user', content: '用三句话介绍一下人工智能是什么。' }
      ],
      stream: true,
      temperature: 0.7,
      max_tokens: 500
    });
    
    process.stdout.write('回复: ');
    for await (const chunk of stream) {
      if (chunk.choices[0].delta.content) {
        process.stdout.write(chunk.choices[0].delta.content);
      }
    }
    console.log();
    console.log();
  } catch (error) {
    console.error('请求失败:', error.message);
  }
}

/**
 * 文本嵌入示例
 */
async function exampleEmbedding() {
  console.log('='.repeat(50));
  console.log('文本嵌入示例');
  console.log('='.repeat(50));
  
  try {
    const response = await client.embeddings.create({
      model: 'text-embedding-3-small',
      input: '这是一段用于嵌入的文本'
    });
    
    const embedding = response.data[0].embedding;
    console.log('嵌入向量维度:', embedding.length);
    console.log('前5个值:', embedding.slice(0, 5));
    console.log();
  } catch (error) {
    console.error('请求失败:', error.message);
  }
}

/**
 * 费用计算示例
 */
function exampleCostCalculator() {
  console.log('='.repeat(50));
  console.log('费用计算示例');
  console.log('='.repeat(50));
  
  // 假设输入1000 tokens，输出500 tokens
  const inputTokens = 1000;
  const outputTokens = 500;
  const totalTokens = inputTokens + outputTokens;
  
  // 官方价格 (GPT-4o)
  const officialPricePer1k = 0.005; // $0.005 per 1K tokens
  const officialCost = (totalTokens / 1000) * officialPricePer1k;
  
  // 蓝鹰价格 (0.09x)
  const blueeagleCost = officialCost * 0.09;
  
  console.log(`总Token数: ${totalTokens}`);
  console.log(`官方费用: $${officialCost.toFixed(4)}`);
  console.log(`蓝鹰费用: $${blueeagleCost.toFixed(4)}`);
  console.log(`节省: $${(officialCost - blueeagleCost).toFixed(4)} (${((1-0.09)*100).toFixed(0)}%)`);
  console.log();
}

// 主函数
async function main() {
  // 检查API Key
  if (apiKey === 'your-api-key-here') {
    console.log('⚠️  请先设置您的 API Key!');
    console.log('   export BLUEEAGLE_API_KEY="your-api-key-here"');
    console.log('   或直接修改脚本中的 apiKey 变量');
    console.log();
  }
  
  // 费用计算示例（不需要API Key）
  exampleCostCalculator();
  
  // 如果已设置API Key，运行其他示例
  if (apiKey !== 'your-api-key-here') {
    await exampleGPT4o();
    // await exampleGPT4oMini();
    // await exampleClaude();
    // await exampleGemini();
    // await exampleStreaming();
    // await exampleEmbedding();
  }
  
  console.log('='.repeat(50));
  console.log('示例执行完成！');
  console.log('='.repeat(50));
  console.log('访问 https://ahg.codes 获取更多信息');
}

main();
