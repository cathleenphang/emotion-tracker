const fs = require('fs'); // Node.js 文件系统
const path = require('path');
const dataFile = path.join(__dirname, 'data.json');

const feedbackRules = {
    "happy": "🎉 Great! Keep up your good mood!",
    "neutral": "🙂 Your mood is steady. Maybe do something small to boost it.",
    "sad": "😔 Feeling low? Try deep breathing or a short walk.",
    "angry": "😡 Calm down first, then tackle your tasks.",
    "tired": "😴 You look tired, rest well to recharge!"
};

// 加载历史记录
let records = [];
if (fs.existsSync(dataFile)) {
    records = JSON.parse(fs.readFileSync(dataFile, 'utf-8')).records || [];
}

// 保存函数
function saveEmotion(emotion, note) {
    const record = {
        datetime: new Date().toISOString(),
        emotion,
        note,
        feedback: feedbackRules[emotion] || ""
    };
    records.push(record);
    fs.writeFileSync(dataFile, JSON.stringify({ records }, null, 2));
    return record.feedback;
}

// 绑定按钮
document.querySelectorAll('#emotion-buttons button').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('#emotion-buttons button').forEach(b => b.style.outline = 'none');
        btn.style.outline = '3px solid black';
        btn.dataset.selected = true;
    });
});

document.getElementById('save').addEventListener('click', () => {
    const selected = document.querySelector('#emotion-buttons button[data-selected="true"]');
    const note = document.getElementById('note').value;
    if (!selected) {
        alert("Please select an emotion first!");
        return;
    }
    const emotion = selected.getAttribute('data-emotion');
    const feedback = saveEmotion(emotion, note);
    document.getElementById('feedback').innerText = feedback;
    // 重置选择
    selected.style.outline = 'none';
    selected.dataset.selected = '';
    document.getElementById('note').value = '';
});