#!/usr/bin/env python3
"""
BlueEagle AI Gateway - Python Examples
蓝鹰AI网关 Python 示例代码

API地址: https://ahg.codes/v1
文档: https://ahg.codes/docs
"""

from openai import OpenAI
import os

# 配置您的API Key
API_KEY = os.environ.get("BLUEEAGLE_API_KEY", "your-api-key-here")

# 初始化客户端
client = OpenAI(
    api_key=API_KEY,
    base_url="https://ahg.codes/v1"  # ⚠️ 重要：这是正确的API地址
)


def example_gpt4o():
    """GPT-4o 对话示例"""
    print("=" * 50)
    print("GPT-4o 对话示例")
    print("=" * 50)
    
    response = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "system", "content": "你是一个有帮助的AI助手。"},
            {"role": "user", "content": "请介绍一下你自己"}
        ],
        temperature=0.7,
        max_tokens=500
    )
    
    print(f"回复: {response.choices[0].message.content}")
    print(f"消耗Token: {response.usage.total_tokens}")
    print()


def example_claude():
    """Claude 3.5 Sonnet 对话示例"""
    print("=" * 50)
    print("Claude 3.5 Sonnet 对话示例")
    print("=" * 50)
    
    response = client.chat.completions.create(
        model="claude-3-5-sonnet-20240620",
        messages=[
            {"role": "system", "content": "你是一个有帮助的AI助手。"},
            {"role": "user", "content": "请介绍一下你自己"}
        ],
        temperature=0.7,
        max_tokens=500
    )
    
    print(f"回复: {response.choices[0].message.content}")
    print(f"消耗Token: {response.usage.total_tokens}")
    print()


def example_gemini():
    """Gemini 2.0 对话示例"""
    print("=" * 50)
    print("Gemini 2.0 Flash 对话示例")
    print("=" * 50)
    
    response = client.chat.completions.create(
        model="gemini-2.0-flash",
        messages=[
            {"role": "system", "content": "你是一个有帮助的AI助手。"},
            {"role": "user", "content": "请介绍一下你自己"}
        ],
        temperature=0.7,
        max_tokens=500
    )
    
    print(f"回复: {response.choices[0].message.content}")
    print(f"消耗Token: {response.usage.total_tokens}")
    print()


def example_streaming():
    """流式输出示例"""
    print("=" * 50)
    print("GPT-4o 流式输出示例")
    print("=" * 50)
    
    stream = client.chat.completions.create(
        model="gpt-4o",
        messages=[
            {"role": "user", "content": "用三句话介绍一下人工智能"}
        ],
        stream=True,
        temperature=0.7,
        max_tokens=500
    )
    
    print("回复: ", end="")
    for chunk in stream:
        if chunk.choices[0].delta.content:
            print(chunk.choices[0].delta.content, end="", flush=True)
    print()
    print()


def example_embedding():
    """文本嵌入示例"""
    print("=" * 50)
    print("文本嵌入示例")
    print("=" * 50)
    
    response = client.embeddings.create(
        model="text-embedding-3-small",
        input="这是一段用于嵌入的文本"
    )
    
    embedding = response.data[0].embedding
    print(f"嵌入向量维度: {len(embedding)}")
    print(f"前5个值: {embedding[:5]}")
    print()


def example_cost_calculator():
    """费用计算示例"""
    print("=" * 50)
    print("费用计算示例")
    print("=" * 50)
    
    # 假设输入1000 tokens，输出500 tokens
    input_tokens = 1000
    output_tokens = 500
    total_tokens = input_tokens + output_tokens
    
    # 官方价格 (GPT-4o)
    official_price_per_1k = 0.005  # $0.005 per 1K tokens
    official_cost = (total_tokens / 1000) * official_price_per_1k
    
    # 蓝鹰价格 (0.09x)
    blueeagle_cost = official_cost * 0.09
    
    print(f"总Token数: {total_tokens}")
    print(f"官方费用: ${official_cost:.4f}")
    print(f"蓝鹰费用: ${blueeagle_cost:.4f}")
    print(f"节省: ${official_cost - blueeagle_cost:.4f} ({(1-0.09)*100:.0f}%)")
    print()


if __name__ == "__main__":
    # 检查API Key
    if API_KEY == "your-api-key-here":
        print("⚠️  请先设置您的 API Key!")
        print("   export BLUEEAGLE_API_KEY='your-api-key-here'")
        print("   或直接修改脚本中的 API_KEY 变量")
        print()
    
    # 运行示例
    example_cost_calculator()
    
    # 取消注释以下行以运行其他示例
    # example_gpt4o()
    # example_claude()
    # example_gemini()
    # example_streaming()
    # example_embedding()
