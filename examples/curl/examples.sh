#!/bin/bash
#
# BlueEagle AI Gateway - cURL Examples
# 蓝鹰AI网关 cURL 示例
#
# API地址: https://ahg.codes/v1
#

# 配置您的API Key
export BLUEEAGLE_API_KEY="your-api-key-here"

# 设置颜色输出
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  BlueEagle AI Gateway - cURL Examples${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""

# 检查API Key
if [ "$BLUEEAGLE_API_KEY" == "your-api-key-here" ]; then
    echo -e "${YELLOW}⚠️  请先设置您的 API Key!${NC}"
    echo "   export BLUEEAGLE_API_KEY='your-api-key-here'"
    echo ""
fi

# ============================================
# GPT-4o 对话示例
# ============================================
echo -e "${GREEN}[1] GPT-4o 对话示例${NC}"
echo "-------------------------------------------"

curl -s https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $BLUEEAGLE_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "system", "content": "你是一个有帮助的AI助手。"},
      {"role": "user", "content": "你好，请介绍一下蓝鹰AI网关。"}
    ],
    "temperature": 0.7,
    "max_tokens": 500
  }' | jq -r '.choices[0].message.content' 2>/dev/null || echo "请求失败，请检查API Key"

echo ""
echo ""

# ============================================
# GPT-4o Mini 对话示例
# ============================================
echo -e "${GREEN}[2] GPT-4o Mini 对话示例${NC}"
echo "-------------------------------------------"

curl -s https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $BLUEEAGLE_API_KEY" \
  -d '{
    "model": "gpt-4o-mini",
    "messages": [
      {"role": "user", "content": "你好，用一句话介绍自己。"}
    ],
    "max_tokens": 100
  }' | jq -r '.choices[0].message.content' 2>/dev/null || echo "请求失败，请检查API Key"

echo ""
echo ""

# ============================================
# Claude 3.5 Sonnet 对话示例
# ============================================
echo -e "${GREEN}[3] Claude 3.5 Sonnet 对话示例${NC}"
echo "-------------------------------------------"

curl -s https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $BLUEEAGLE_API_KEY" \
  -d '{
    "model": "claude-3-5-sonnet-20240620",
    "messages": [
      {"role": "system", "content": "你是一个有帮助的AI助手。"},
      {"role": "user", "content": "你好，请介绍一下你自己。"}
    ],
    "temperature": 0.7,
    "max_tokens": 500
  }' | jq -r '.choices[0].message.content' 2>/dev/null || echo "请求失败，请检查API Key"

echo ""
echo ""

# ============================================
# Gemini 2.0 Flash 对话示例
# ============================================
echo -e "${GREEN}[4] Gemini 2.0 Flash 对话示例${NC}"
echo "-------------------------------------------"

curl -s https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $BLUEEAGLE_API_KEY" \
  -d '{
    "model": "gemini-2.0-flash",
    "messages": [
      {"role": "user", "content": "你好，请介绍一下你自己。"}
    ],
    "temperature": 0.7,
    "max_tokens": 500
  }' | jq -r '.choices[0].message.content' 2>/dev/null || echo "请求失败，请检查API Key"

echo ""
echo ""

# ============================================
# 流式输出示例
# ============================================
echo -e "${GREEN}[5] GPT-4o 流式输出示例${NC}"
echo "-------------------------------------------"

curl -s https://ahg.codes/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $BLUEEAGLE_API_KEY" \
  -d '{
    "model": "gpt-4o",
    "messages": [
      {"role": "user", "content": "用三句话介绍一下人工智能是什么。"}
    ],
    "stream": true,
    "max_tokens": 500
  }'

echo ""
echo ""

# ============================================
# 模型列表查询
# ============================================
echo -e "${GREEN}[6] 获取可用模型列表${NC}"
echo "-------------------------------------------"

curl -s https://ahg.codes/v1/models \
  -H "Authorization: Bearer $BLUEEAGLE_API_KEY" \
  | jq '.data[] | {id: .id, owned_by: .owned_by}' 2>/dev/null || echo "请求失败，请检查API Key"

echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}  示例执行完成！${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo "访问 https://ahg.codes 获取更多信息"
