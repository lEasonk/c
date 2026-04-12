# 超简单终端AI待办清单工具

一个极简的Node.js终端待办清单工具，支持自然语言输入，数据存储在本地JSON文件中。

## 功能特性

- 📝 支持自然语言添加、完成、删除、查看待办事项
- 💾 数据自动保存到本地 `todos.json` 文件
- 🚀 零依赖，纯Node.js实现
- 🗣️ 智能解析自然语言命令

## 安装使用

### 方法1：直接运行（推荐）

```bash
node index.js
```

### 方法2：全局安装

```bash
# 在项目目录中执行
npm link
# 然后可以在任何地方运行
todo-ai
```

## 使用方法

启动程序后，输入自然语言命令：

### 添加任务
- `add 买牛奶`
- `请添加买牛奶`
- `我需要写报告`
- `买 groceries`（自动识别为新任务）

### 完成任务
- `complete 1`
- `完成任务 1`
- `finish 2`
- `1`（直接输入数字）

### 删除任务
- `delete 2`
- `remove 1`
- `cancel 3`

### 查看任务
- `list`
- `show tasks`
- `view`

### 其他命令
- `help` - 显示帮助
- `quit` 或 `exit` - 退出程序

## 示例会话

```
$ node index.js
Simple AI Todo List
Supports natural language commands!
...

todo> 买牛奶
Added: "买牛奶" (ID: 1)
todo> 写邮件
Added: "写邮件" (ID: 2)
todo> list
Tasks:
  1. [ ] 买牛奶
  2. [ ] 写邮件
todo> complete 1
Completed task 1
todo> 完成 2
Completed task 2
todo> delete 1
Deleted task 1
todo> quit
Goodbye!
```

## 项目结构

```
.
├── index.js          # 主程序，CLI交互和自然语言解析
├── todo.js           # 待办事项数据管理
├── package.json      # 项目配置
├── todos.json        # 数据存储文件（自动生成）
└── README.md         # 说明文档
```

## 技术细节

- 使用Node.js内置的`readline`模块实现交互式CLI
- 简单的正则表达式匹配自然语言命令
- JSON文件存储，无需数据库
- 极简代码，易于理解和修改

## 许可证

MIT