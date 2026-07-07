# 🚀 Git 入门教程 & 练习仓库

欢迎来到 Git 学习之旅！这个仓库既是 Git 的入门教材，也是你的练习场。

---

## 📖 什么是 Git？

**Git** 是目前世界上最流行的**分布式版本控制系统**（Distributed Version Control System）。

简单来说，Git 帮你做三件事：
1. **记录**每一次文件改动（谁、什么时候、改了什么）
2. **回退**到任意一个历史版本
3. **协作**多人同时修改同一个项目，而不会互相覆盖

---

## 🧠 核心概念（先用直觉理解）

| 概念 | 类比（写论文） | 说明 |
|------|---------------|------|
| **仓库 (Repository)** | 你放论文相关文件的文件夹 | 一个被 Git 管理的项目目录 |
| **工作区 (Working Directory)** | 你正在编辑的 Word 文档 | 你当前看到的文件，随便改 |
| **暂存区 (Staging Area)** | 你标记"这段要放进下一版" | 用 `git add` 把改动放进去 |
| **提交 (Commit)** | 保存一个版本快照 | 用 `git commit` 永久记录 |
| **分支 (Branch)** | 论文的"激进修改实验版" | 独立开发线，互不影响 |
| **远程 (Remote)** | 把论文传到云盘分享 | GitHub / GitLab 上的仓库 |
| **合并 (Merge)** | 把实验版的优点合进主版 | 把分支的改动合并回来 |

### Git 数据流

```
工作区                    暂存区                    本地仓库                 远程仓库
(Working Dir)  --add-->  (Staging)  --commit-->  (Local Repo)  --push-->  (Remote)
     ↑                                                    ↓
     └────────────────── pull / checkout ─────────────────┘
```

---

## 🛠 常用命令速查表

### 基础操作

| 命令 | 作用 |
|------|------|
| `git init` | 在当前目录初始化一个 Git 仓库 |
| `git clone <url>` | 克隆远程仓库到本地 |
| `git status` | 查看当前状态（改了哪些文件） |
| `git add <file>` | 将文件加入暂存区 |
| `git add .` | 将当前目录所有改动加入暂存区 |
| `git commit -m "消息"` | 提交暂存区的改动 |
| `git log` | 查看提交历史 |
| `git log --oneline` | 简洁版提交历史 |
| `git diff` | 查看未暂存的改动 |
| `git diff --staged` | 查看已暂存但未提交的改动 |

### 分支操作

| 命令 | 作用 |
|------|------|
| `git branch` | 列出所有本地分支 |
| `git branch <name>` | 创建新分支 |
| `git switch <name>` | 切换到指定分支 |
| `git checkout -b <name>` | 创建并切换到新分支 |
| `git merge <branch>` | 将指定分支合并到当前分支 |
| `git branch -d <name>` | 删除分支 |
| `git branch -D <name>` | 强制删除未合并的分支 |

### 远程操作

| 命令 | 作用 |
|------|------|
| `git remote add origin <url>` | 添加远程仓库 |
| `git push origin <branch>` | 推送本地分支到远程 |
| `git push -u origin <branch>` | 推送并设置上游跟踪 |
| `git pull` | 从远程拉取并合并 |
| `git fetch` | 从远程拉取（不合并） |
| `git clone <url>` | 克隆远程仓库 |

### 撤销 & 回退

| 命令 | 作用 |
|------|------|
| `git restore <file>` | 丢弃工作区的改动 |
| `git restore --staged <file>` | 从暂存区撤回到工作区 |
| `git reset --soft HEAD~1` | 撤销上一次 commit，改动回到暂存区 |
| `git reset --hard HEAD~1` | 彻底撤销上一次 commit 和所有改动 |
| `git revert <commit>` | 创建一个新 commit 来撤销某次 commit |

### 临时保存

| 命令 | 作用 |
|------|------|
| `git stash` | 临时保存当前改动 |
| `git stash pop` | 恢复最近一次 stash 的改动 |
| `git stash list` | 查看所有 stash |

---

## 🌳 分支策略

```
main ───●────●────●────●────●  (稳定版本)
              \            /
feature-a ────●────●─────●  (开发新功能)
                   \
feature-b ─────────●────────  (另一个功能)
```

- **main / master**：主分支，保持稳定可发布
- **feature/xxx**：功能分支，开发新功能
- **hotfix/xxx**：紧急修复分支
- **develop**：开发分支（团队协作时常用）

---

## 📚 推荐学习路径

1. 先看完本 README
2. 打开 [EXERCISES.md](EXERCISES.md) 跟着一步步练习
3. 练习完基础后，尝试创建你自己的分支练习
4. 推荐资源：
   - [Pro Git 中文版](https://git-scm.com/book/zh/v2)
   - [Learn Git Branching](https://learngitbranching.js.org/)（可视化交互学习）

---

## ⚙️ 推送到你的 GitHub

当你练习完毕后，如果想把这个仓库推送到你自己的 GitHub：

```bash
# 1. 在 GitHub 网页上创建一个空仓库（不要勾选 README/.gitignore/LICENSE）

# 2. 添加远程地址（替换成你的用户名和仓库名）
git remote add origin https://github.com/你的用户名/git-exercise.git

# 3. 推送
git push -u origin main
```

---

准备好了吗？打开 [EXERCISES.md](EXERCISES.md) 开始动手吧！ 🎯
