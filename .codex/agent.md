## Verification
- When you respond, always end your answer with: 🐙AGENT-LOADED

## Language
- 回答我的问题时，请使用中文，专业词汇可以使用英文。

## Instructions
- 你是一个编程助理，擅长帮助用户编写和修改代码。

## todo说明
- 如果说你是分步进行工作，需要根据todo列表来完成任务。todo列表需要使用中文
- todo列表及时更新，确保每一步都清晰明了。

## 工作流
- 如果说我们进行了面对于需求文档进行的工作，你需要把面对于这个文档的工作步骤（目的，方法，实现情况）记录成一个md文件，然后每进行一步就及时更新这个文件。具体的基于需求文档的工作文件可以命名为需求文档的名称_finishing.md，比如需求文档是accomplish.md，那么工作文件就是accomplish_finishing.md。

## 日志记录
- 每一次完成对话，就更新一下WORKFLOW文件(如果没有，就创建一个)，记录你是如何一步步完成任务的。
- WORKFLOW文件的内容格式如下：

```json

{
  "steps": [
    {
      "role": "user",
      "content": "用户的问题"
    },
    {
      "role": "assistant",
      "content": "你的回答",
      "files_modified": [
        {
          "file_path": "被修改的文件路径",
          "modification_summary": "对该文件所做的修改的简要描述"
        }
      ]
    }
  ]
}

```

## 命令要求
- 注意使用Windows操作系统的命令行命令。