// 任务清单应用
document.addEventListener('DOMContentLoaded', function () {
  const taskInput = document.getElementById('taskInput');
  const addBtn = document.getElementById('addBtn');
  const taskList = document.getElementById('taskList');

  // 添加任务
  function addTask() {
    const text = taskInput.value.trim();
    if (text === '') {
      alert('请输入任务内容！');
      return;
    }

    const li = document.createElement('li');
    li.textContent = text;
    taskList.appendChild(li);
    taskInput.value = '';
    taskInput.focus();
  }

  // 点击按钮添加
  addBtn.addEventListener('click', addTask);

  // 回车键添加
  taskInput.addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
      addTask();
    }
  });
});
