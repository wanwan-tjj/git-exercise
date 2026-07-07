# 🎯 Git 分步练习指南

> **建议**：打开终端，一步一个脚印地敲命令。不要复制粘贴，动手敲才记得牢！

---

## 第一阶段：基础命令（15 分钟）

### 练习 1：查看仓库状态

```bash
git status
```
你应该看到 "On branch master" 和一堆未跟踪的文件。

### 练习 2：添加文件到暂存区

```bash
# 添加单个文件
git add README.md

# 查看状态 — 看到 README.md 变绿了吗？
git status

# 添加所有文件
git add .

# 再次查看
git status
```

### 练习 3：你的第一次提交

```bash
git commit -m "初始化项目：添加 README、HTML、CSS、JS"
```

### 练习 4：查看提交历史

```bash
# 详细版
git log

# 简洁版（推荐日常使用）
git log --oneline

# 图形化（后面分支练习时很好用）
git log --oneline --graph --all
```

### 练习 5：修改文件并查看差异

1. 用编辑器打开 `index.html`，把标题 `<h1>📝 我的任务清单</h1>` 改成 `<h1>📝 我的超级任务清单</h1>`
2. 运行以下命令：

```bash
# 查看修改了什么
git diff

# 查看状态
git status

# 暂存并提交
git add index.html
git commit -m "更新标题文案"
```

---

## 第二阶段：分支操作（20 分钟）

### 练习 6：创建并切换分支

```bash
# 创建 feature/add-delete-btn 分支并切换过去
git checkout -b feature/add-delete-btn

# 查看当前所有分支（当前分支有 * 标记）
git branch

# 查看分支图
git log --oneline --graph --all
```

### 练习 7：在新分支上开发

用编辑器打开 `index.html`，在 `<li>` 后面加一个删除按钮。把：

```html
        <ul id="taskList">
            <li>学习 Git 基础命令</li>
```

改成：

```html
        <ul id="taskList">
            <li>学习 Git 基础命令 <button class="delete-btn">✕</button></li>
```

然后也对其他两个 `<li>` 做同样改动。接着打开 `style.css`，在文件末尾添加：

```css
.delete-btn {
    margin-left: auto;
    background: #ff6b6b;
    color: white;
    border: none;
    border-radius: 4px;
    padding: 4px 8px;
    cursor: pointer;
}

.delete-btn:hover {
    background: #ee5a5a;
}
```

然后在终端：

```bash
git status
git diff          # 查看具体改了什么
git add index.html style.css
git commit -m "为任务项添加删除按钮"
```

### 练习 8：切换回 main 分支

```bash
git checkout master     # 或 git switch master

# 观察文件 — 删除按钮消失了！因为你在 master 分支上
# 别担心，改动安全地保存在 feature/add-delete-btn 分支里

git checkout feature/add-delete-btn  # 切回来，按钮又出现了
```

### 练习 9：合并分支

```bash
# 先回到 master
git checkout master

# 把 feature/add-delete-btn 的改动合并进来
git merge feature/add-delete-btn

# 查看历史
git log --oneline --graph
```

这时候你应该看到类似这样的图形：
```
*   commit-hash (HEAD -> master, feature/add-delete-btn) 为任务项添加删除按钮
*   commit-hash 更新标题文案
*   commit-hash 初始化项目：添加 README、HTML、CSS、JS
```

### 练习 10：删除已完成的分支

```bash
git branch -d feature/add-delete-btn

# 确认已删除
git branch
```

---

## 第三阶段：冲突解决（15 分钟）

### 练习 11：制造一个冲突

冲突发生在两个人（或两个分支）修改了同一文件的同一位置。

```bash
# 从 master 创建两个分支
git checkout -b feature/change-title
```

用编辑器打开 `style.css`，把 `h1 { color: #333; }` 改成 `h1 { color: #1a73e8; }`

```bash
git add style.css
git commit -m "将标题颜色改为蓝色"
```

切回 master 并创建另一个分支：

```bash
git checkout master
git checkout -b feature/change-title-red
```

用编辑器打开 `style.css`，把 `h1 { color: #333; }` 改成 `h1 { color: #e53935; }`

```bash
git add style.css
git commit -m "将标题颜色改为红色"
```

### 练习 12：制造合并冲突

```bash
# 先合并第一个分支（不会冲突）
git checkout master
git merge feature/change-title

# 再合并第二个分支 —— 冲突来了！
git merge feature/change-title-red
```

你会看到：
```
Auto-merging style.css
CONFLICT (content): Merge conflict in style.css
Automatic merge failed; fix conflicts and then commit the result.
```

### 练习 13：解决冲突

打开 `style.css`，你会看到类似这样的冲突标记：

```css
h1 {
<<<<<<< HEAD
    color: #1a73e8;
=======
    color: #e53935;
>>>>>>> feature/change-title-red
```

**你的任务是决定保留哪个版本（或合并两者）**。比如改成：

```css
h1 {
    color: #1a73e8;
}
```

然后：

```bash
git add style.css
git commit -m "解决标题颜色冲突，保留蓝色"
```

✅ 冲突解决完毕！

---

## 第四阶段：撤销操作（15 分钟）

### 练习 14：撤销工作区的改动

```bash
# 随便改一下 README.md（比如删掉一行）
# 然后撤销改动
git restore README.md
```

### 练习 15：撤销暂存区的文件

```bash
# 随便改一下 script.js，然后 git add，但还没 commit
git add script.js

# 你想撤回暂存区
git restore --staged script.js

# 把工作区的改动也丢掉
git restore script.js
```

### 练习 16：撤销 commit（保留改动）

```bash
# 修改一个文件并提交
echo "// 临时代码" >> script.js
git add script.js
git commit -m "临时的提交，等下要撤销"

# 撤销这次 commit，但保留文件的修改
git reset --soft HEAD~1

# 改动回到了暂存区
git status
```

### 练习 17：一键回到干净状态

```bash
# 如果你做了一个 commit 想完全撤销（改动也不要了）
git reset --hard HEAD~1   # 慎用！会彻底删除改动
```

---

## 第五阶段：stash 临时保存（10 分钟）

### 练习 18：stash 的使用场景

假设你正在 `feature` 分支上开发，突然需要修一个 master 上的紧急 bug：

```bash
git checkout -b feature/stash-practice

# 修改 script.js 和 style.css（模拟开发到一半）
echo "// 正在开发的新功能" >> script.js
echo "/* 新的样式 */" >> style.css

# 紧急！需要切回 master 修 bug
git stash                   # 把当前改动暂存起来
git checkout master

# 修完 bug 后回到 feature 分支
git checkout feature/stash-practice
git stash pop               # 恢复之前暂存的改动

# 查看 stash 列表
git stash list
```

---

## 第六阶段：远程操作（需要 GitHub 账号）

### 练习 19：推送到 GitHub

```bash
# 1. 先在 GitHub 官网创建一个空仓库（同名：git-exercise）
# 2. 不要勾选 "Add a README file"

# 3. 回到终端，添加远程
git remote add origin https://github.com/你的用户名/git-exercise.git

# 4. 推送
git push -u origin master

# 5. 之后推送只需
git push
```

### 练习 20：模拟协作流程

```bash
# 每次开发新功能前
git pull                    # 拉取最新代码

# 创建功能分支
git checkout -b feature/new-thing

# 开发、提交...
git add .
git commit -m "完成新功能"

# 推送分支
git push -u origin feature/new-thing

# 去 GitHub 网页上创建 Pull Request！
```

---

## 🎓 学习检查清单

- [ ] 能用 `git status` / `git add` / `git commit` 完成基本提交
- [ ] 能用 `git log --oneline --graph` 看懂提交历史
- [ ] 能创建和切换分支 (`git checkout -b`)
- [ ] 能合并分支 (`git merge`)
- [ ] 能解决合并冲突
- [ ] 能使用 `git stash` 临时保存工作
- [ ] 能用 `git reset` / `git restore` 撤销操作
- [ ] 能推送代码到 GitHub (`git push`)
- [ ] 理解 `.gitignore` 的作用

---

## 🔧 进阶：等你熟悉基础后

1. **交互式 rebase**：`git rebase -i HEAD~3` 整理提交历史
2. **cherry-pick**：`git cherry-pick <commit>` 挑选特定提交
3. **tag**：`git tag v1.0.0` 标记版本
4. **reflog**：`git reflog` 找回"丢失"的提交
5. **bisect**：`git bisect` 二分查找 bug 引入点

---

> 💡 **小贴士**：用 `git log --oneline --graph --all` 经常看看仓库的"地图"，对理解 Git 非常有帮助！
