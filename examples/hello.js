#!/usr/bin/env node
/**
 * 简单的 Hello World 示例
 * 这是一个基础的 JavaScript 程序示例
 */

/**
 * 打招呼函数
 * @param {string} name - 要打招呼的名字
 * @returns {string} 问候语
 */
function greet(name) {
    return `你好, ${name}!`;
}

/**
 * 主函数
 */
function main() {
    console.log(greet("MonkeyCode"));
    console.log("欢迎使用 MonkeyCode 练习项目!");
}

// 运行主函数
main();

// 导出函数供测试使用
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { greet };
}
