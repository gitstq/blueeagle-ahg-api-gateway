# BlueEagle AI Gateway 蓝鹰AI网关

<p align="center">
  <img src="https://ahg.codes/logo.png" alt="BlueEagle AI Gateway" width="200"/>
</p>

<p align="center">
  <strong>🚀 One Gateway to All AI Models | 一个网关，连接所有AI</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Price-0.09x-4CAF50?style=flat-square" alt="Price"/>
  <img src="https://img.shields.io/badge/Ratio-1:1-2196F3?style=flat-square" alt="Ratio"/>
  <img src="https://img.shields.io/badge/Official%20Pool-100%25-9C27B0?style=flat-square" alt="Official"/>
  <img src="https://img.shields.io/badge/OpenAI%20Compatible-100%25-FF9800?style=flat-square" alt="Compatible"/>
  <img src="https://img.shields.io/badge/License-MIT-green?style=flat-square" alt="License"/>
</p>

<p align="center">
  <a href="https://ahg.codes">🌐 官方网站</a> •
  <a href="https://ahg.codes/docs">📖 文档中心</a> •
  <a href="https://ahg.codes/register">🔐 免费注册</a>
</p>

---

## ✨ 核心优势 | Key Features

| 优势 | 说明 |
|------|------|
| 💰 **0.09x 超低倍率** | 仅为官方定价的9%，极致性价比 |
| 💎 **1:1 充值比例** | 充1元人民币 = 1美元官方额度 |
| 🔒 **100% 原生号池** | 官方直采，无掺假、无共享、无二次中转 |
| ⚡ **智能负载均衡** | 多账号自动调度，毫秒级故障切换 |
| 🔄 **零代码迁移** | 完全兼容OpenAI接口规范，即接即用 |
| 🎁 **免费测试额度** | 注册即送测试额度，先体验后付费 |

---

## 📋 支持模型 | Supported Models

| 模型 | 状态 | 模型ID |
|------|------|--------|
| 🟢 OpenAI GPT-4o | ✅ 已支持 | `gpt-4o`, `gpt-4o-mini`, `gpt-4-turbo` |
| 🟢 OpenAI GPT-3.5 | ✅ 已支持 | `gpt-3.5-turbo` |
| 🟣 Anthropic Claude 3.5 | ✅ 已支持 | `claude-3-5-sonnet-20240620` |
| 🔵 Google Gemini 2.0 | ✅ 已支持 | `gemini-2.0-flash`, `gemini-2.0-flash-lite` |
| 🟡 Google Gemini 1.5 | ✅ 已支持 | `gemini-1.5-flash`, `gemini-1.5-pro` |
| 🌀 Antigravity | ✅ 已支持 | `antigravity-*` |
| 🔷 DeepSeek | 🔜 即将支持 | `deepseek-chat`, `deepseek-coder` |
| 🐉 通义千问 | 🔜 即将支持 | `qwen-turbo`, `qwen-plus` |
| 🦙 Llama 3 | 🔜 即将支持 | `llama-3-70b`, `llama-3-8b` |

---

## 🚀 快速开始 | Quick Start

### 1. 获取 API Key

访问 [ahg.codes/register](https://ahg.codes/register) 免费注册账号，获取您的专属API Key。

### 2. Python 示例

```python
# 安装依赖
pip install openai

# 使用示例
from openai import OpenAI

client = OpenAI(
    api_key="your-api-key-here",
    base_url="https://ahg.codes/v1"  # ⚠️ 重要：这是正确的API地址
)

# 调用 GPT-4o
response = client.chat.completions.create(
    model="gpt-4o",
    messages=[
        {"role": "system", "content": "You are a helpful assistant."},
        {"role": "user", "content": "Hello, world!"}
    ]
)

print(response.choices[0].message.content)
```

### 3. cURL 示例

```bash
# GPT-4o 调用
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR-API-KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'

# Claude 3.5 Sonnet 调用
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR-API-KEY" \
  -d '{
    "model": "claude-3-5-sonnet-20240620",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'

# Gemini 2.0 调用
curl https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer YOUR-API-KEY" \
  -d '{
    "model": "gemini-2.0-flash",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

### 4. Node.js 示例

```javascript
// 安装依赖
// npm install openai

import OpenAI from 'openai';

const client = new OpenAI({
  apiKey: 'your-api-key-here',
  baseURL: 'https://ahg.codes/v1'  // ⚠️ 重要：这是正确的API地址
});

// 调用 GPT-4o
async function main() {
  const response = await client.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      { role: 'system', content: 'You are a helpful assistant.' },
      { role: 'user', content: 'Hello, world!' }
    ]
  });
  
  console.log(response.choices[0].message.content);
}

main();
```

---

## 💰 充值与计费 | Pricing

### 计费规则

| 项目 | 说明 |
|------|------|
| **充值比例** | 1:1（充1元人民币 = 1美元官方额度） |
| **消耗倍率** | 0.09x（仅为官方定价的9%） |
| **计费方式** | 按量计费，用多少付多少 |
| **额度有效期** | 永久有效，不清零 |

### 计费示例

假设您调用 GPT-4o，官方定价为 **$0.005/1K tokens**：

| 项目 | 官方 | 蓝鹰AI网关 |
|------|------|------------|
| 单价 | $0.005/1K tokens | **$0.00045/1K tokens** |
| 100万tokens费用 | $5.00 | **$0.45** |
| 节省比例 | - | **90%** |

> 💡 **实际节省**：通过蓝鹰AI网关，您只需支付官方价格的10%，节省高达90%！

### 充值方式

访问 [ahg.codes/topup](https://ahg.codes/topup) 查看充值选项。

---

## ⚔️ 竞品对比 | Comparison

| 对比项 | 官方API | 其他中转 | **蓝鹰AI网关** |
|--------|---------|----------|----------------|
| 价格倍率 | 1.0x | 0.15x~0.3x | **0.09x** ✅ |
| 充值比例 | 1:1 | 5:1~10:1 | **1:1** ✅ |
| 号池质量 | 原生 | 共享/混用 | **100%原生** ✅ |
| 接口兼容 | OpenAI | 部分兼容 | **100%兼容** ✅ |
| 故障切换 | 无 | 手动 | **自动毫秒级** ✅ |
| 余额有效期 | 12个月 | 各种限制 | **永久有效** ✅ |

---

## 🔧 技术架构 | Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                      客户端 (Client)                         │
│            OpenAI SDK / Claude SDK / Gemini SDK             │
└─────────────────────┬───────────────────────────────────────┘
                      │ OpenAI Compatible API
                      ▼
┌─────────────────────────────────────────────────────────────┐
│                  BlueEagle AI Gateway                        │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              🔄 智能负载均衡器                        │   │
│  │  • 多账号自动调度                                     │   │
│  │  • 毫秒级故障检测与切换                                │   │
│  │  • 实时流量分配                                        │   │
│  └─────────────────────────────────────────────────────┘   │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              🔒 安全网关                              │   │
│  │  • API Key 验证                                       │   │
│  │  • 请求限流控制                                        │   │
│  │  • 密钥加密存储                                        │   │
│  └─────────────────────────────────────────────────────┘   │
└─────────────────────┬───────────────────────────────────────┘
                      │ 官方API调用
         ┌────────────┼────────────┐
         ▼            ▼            ▼
    ┌─────────┐  ┌─────────┐  ┌─────────┐
    │ OpenAI  │  │Claude   │  │ Gemini  │
    │ 官方API │  │ 官方API  │  │ 官方API │
    └─────────┘  └─────────┘  └─────────┘
```

---

## 📞 联系与支持 | Contact

| 渠道 | 链接 |
|------|------|
| 🌐 官方网站 | [https://ahg.codes](https://ahg.codes) |
| 📧 技术支持 | [support@ahg.codes](mailto:support@ahg.codes) |
| 💬 在线客服 | 访问 [ahg.codes](https://ahg.codes) |
| 📖 开发文档 | [ahg.codes/docs](https://ahg.codes/docs) |

---

## ⚠️ 免责声明 | Disclaimer

1. **本项目仅提供API网关服务**，不存储、处理或利用任何用户数据用于AI模型训练。
2. **使用本服务即表示您同意**遵守各AI服务提供商的使用条款和政策。
3. **本服务不对以下情况负责**：滥用API、违反第三方服务条款、不可抗力因素导致的服务中断。
4. **请合理使用**，我们保留对异常调用行为进行限制或封禁的权利。

---

## 📄 License

本项目采用 [MIT License](LICENSE)。

---

<p align="center">
  <strong>🌟 如果这个项目对您有帮助，请给我们一个 Star！</strong>
</p>

<p align="center">
  Made with ❤️ by <a href="https://ahg.codes">BlueEagle AI</a>
</p>
