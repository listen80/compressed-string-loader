"use strict";

/**
 * 对传入的源代码进行压缩处理：移除空白字符、HTML 注释、标签间冗余空白，
 * 合并连续空白，转义反斜杠与引号，最终转换为 CommonJS 可导出的字符串形式。
 * @param {string} html - 输入的 HTML / TPL 模板字符串
 * @returns {string} - 处理后的模块源码，形如 `module.exports = "..."`
 */
module.exports = function (html) {
	// 移除字符串中的换行符、回车符和制表符，减少不必要的空白字符
	html = html.replace(/\r|\n|\t/g, '');

	// 移除 HTML 注释，清理代码中的注释内容
	html = html.replace(/<!--[\s\S]*?-->/g, '');

	// 移除标签间的多余空白，保留标签内文本的空格，使 HTML 结构更紧凑
	html = html.replace(/>\s+</g, '><');

	// 合并标签内连续的空白字符，统一标签内的空白格式
	html = html.replace(/\s{2,}/g, ' ');

	// 移除属性值中的冗余空格，简化属性赋值格式
	html = html.replace(/\s*=\s*/g, '=');

	// 移除 type 属性的默认值，简化常见属性（兼容单 / 双引号与可选空白）
	html = html.replace(/\s*type\s*=\s*["']text\/(?:javascript|css)["']/g, '');

	// 先转义反斜杠（Windows 路径、正则、CSS / JS 转义），再转义单双引号，避免字符串拼接出错
	html = html.replace(/\\/g, '\\\\');
	html = html.replace(/("|')/g, '\\$1');

	// 将处理后的内容拼接成可导出的字符串并返回
	return 'module.exports = "' + html + '"';
};
