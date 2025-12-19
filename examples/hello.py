#!/usr/bin/env python3
"""
简单的 Hello World 示例
这是一个基础的 Python 程序示例
"""

def greet(name):
    """
    打招呼函数
    
    Args:
        name (str): 要打招呼的名字
    
    Returns:
        str: 问候语
    """
    return f"你好, {name}!"


def main():
    """主函数"""
    print(greet("MonkeyCode"))
    print("欢迎使用 MonkeyCode 练习项目!")


if __name__ == "__main__":
    main()
