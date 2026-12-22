# 工作台（Workbench）

[English](./README.md) · 简体中文

工作台是 DeepSeek Harness 插件。在每日任务板上规划必做和选做事项，再从 DeepSeek Harness 侧栏勾选今天的重点。

![工作台示意图：每日任务板与同步的侧栏清单](./docs/assets/hero.svg)

## 使用示例

![DeepSeek Harness 完整窗口，展示含演示事项的必做和选做清单](./docs/assets/screenshots/app-window.webp)

![任务编辑特写，显示名称、日期、时刻和周期](./docs/assets/screenshots/feature-closeup.webp)

1. 在左侧栏打开「工作台」，进入按日期组织的看板。
2. 新增一项任务。打开详情，可以填写下一步、验收标准、阻塞原因或进展。
3. 从右侧栏新增或勾选今天的必做任务。侧栏和看板会同步更新。
4. 在左侧栏打开「Bot」（与工作台入口同级）。在这里设定 OKR、查看任务待办和执行进度，并处理审批队列。

「今日任务」按日期显示；「收集箱」跨日期共享，默认折叠。同步只带入来源日期未完成的今日任务；清空只影响当前浏览日期的今日任务。点击任务打开右侧编辑抽屉，设置 P1–P4 优先级（默认 P3）。

点击任务行最右侧的播放按钮，选择工作区、按需编辑首条消息，再点「执行」。插件新建会话并在任务行显示状态；右键选择「打开会话」即可跳转。会话结束不会自动勾选任务。

## 安装

**工作台尚未首次发布。** 新项目的 GitHub 仓库名为 [hellonil/dsh-workbench](https://github.com/hellonil/dsh-workbench)，计划使用 npm 包名 `@hellonil/dsh-workbench`；该包目前不可安装。

旧版 [`dsh-auto-todo` npm 包](https://www.npmjs.com/package/dsh-auto-todo)和 [GitHub 历史 Release](https://github.com/hellonil/dsh-auto-todo/releases)继续保留。若需在 DSH 的 `web` 配置中安装旧版：

```sh
dsh plugin --profile web add dsh-auto-todo@0.1.2
```

也可将历史 Release 安装包地址（例如 [v0.1.1](https://github.com/hellonil/dsh-auto-todo/releases/download/v0.1.1/dsh-auto-todo-0.1.1.tgz)）传给 `dsh plugin --profile web add`。回滚重装时请选择之前实际使用的版本。旧包声明支持 DeepSeek Harness `0.2.2-rc.5` 和 `0.2.3-alpha.2`。在 DSH Web 的「插件」中按需启用旧版，然后刷新页面。

### 工作台首发后，从 Auto Todo 切换

1. **备份。** 记下当前安装的旧版版本号，暂停编辑任务。在 DSH 宿主上，将当前配置下的 `data/auto-todo/` 目录（如存在）复制到配置目录以外的安全位置，其中包括 `board.json` 和启用 Markdown 记忆时生成的 `preferences.md`。如果偏好记忆使用 Hindsight，另行备份对应的记忆库，它不在此目录中。
2. **停用旧版。** 在 DSH Web 的「插件」中关闭 Auto Todo，先不卸载，也不要删除数据。同一配置下不要同时启用两个插件包。
3. **安装并核对。** 等工作台首次发布后，查看发布说明中的 DSH 版本要求，并按说明安装 `@hellonil/dsh-workbench`。使用同一个 `web` 配置，启用工作台并刷新。确认现有任务、侧栏清单和偏好记忆来源无误后，再编辑任务。如果数据缺失，不要从空看板开始，先回滚。
4. **按需回滚。** 先停用工作台。如需恢复备份，停止 DSH 宿主，先另外保存一份当前数据（恢复会覆盖备份之后的改动），再把备份复制回原路径并重启宿主。重新启用 Auto Todo；如果已移除，先重装切换前使用的具体旧版本，再刷新并核对看板。

## 数据与兼容性

任务板保存在 DSH 宿主的 `data/auto-todo/board.json`，供同一配置下的工作区共享。首次使用会创建空看板，已有浏览器看板可导入。若宿主已有数据，则优先使用宿主看板。

Bot 的名称、OKR 和审批队列保存在同一目录的 `bot.json`。任务待办和执行进度仍读取工作台看板；执行中等待确认的任务会出现在审批页，可加入队列后通过或驳回。

新建任务时，所选模型用一份 JSON 返回任务名称、开始日（默认北京时间今天）和优先级，可补充说明、已有标签、截止日期及现有 DSH 会话工作区。改写名称时必须附说明，原文也会保留。未指定工作区时使用默认工作区。模型失败不影响任务创建，手动分类仍只添加标签。使用 JEV 自动补全时，端点须支持 `chat/completions`。

开启偏好记忆后，手动修改任务名称、说明、标签、开始日、截止日、优先级、工作区或完成状态，实际保存的变更才会进入宿主的同一个队列。首条变更开启固定五分钟窗口，每个窗口合并成一次后台模型请求，跨工作区按批次顺序处理。宿主重启不补跑待处理事件。

**设置 → 记忆** 默认开启偏好记忆，使用宿主 profile 中的 Markdown 文件 `data/auto-todo/preferences.md`。也可选择本机 Hindsight（http://127.0.0.1:9077）中现有的 AutoToDo 记忆库。同一 profile 的工作区共享所选来源，两种来源各自保存提炼后的偏好。关闭记忆会停止学习和召回，并保留已有数据。开启时，新建任务先读取所选来源再调用补全模型。记忆故障时，普通补全照常进行。

<details>
<summary>Agent 工具</summary>

你主动打开的主 Agent 会话可用 `auto_todo_list`、`auto_todo_get`、`auto_todo_create`、`auto_todo_update` 和 `auto_todo_set_completion`。新增任务默认放入全局收集箱；更新今日任务的完成状态时须指定具体日期，收集箱则只保存一个完成状态。

</details>

## 开发与许可

运行 `npm install --no-package-lock` 安装开发依赖，再运行 `npm run bundle` 构建。无需检出 DSH 源码。

[MIT](./LICENSE).
