document.addEventListener('DOMContentLoaded', () => {
    const fileInput = document.getElementById('fileInput');
    const dropZone = document.getElementById('dropZone');
    const fileInfo = document.getElementById('fileInfo');
    const chatForm = document.getElementById('chatForm');
    const userQuery = document.getElementById('userQuery');
    const chatWindow = document.getElementById('chatWindow');

    let currentFile = null;

    // 1. معالجة اختيار الملف وسحبه (Drag & Drop)
    dropZone.addEventListener('dragover', (e) => {
        e.preventDefault();
        dropZone.classList.add('drag-over');
    });

    dropZone.addEventListener('dragleave', () => {
        dropZone.classList.remove('drag-over');
    });

    dropZone.addEventListener('drop', (e) => {
        e.preventDefault();
        dropZone.classList.remove('drag-over');
        if (e.dataTransfer.files.length > 0) {
            handleFileSelect(e.dataTransfer.files[0]);
        }
    });

    fileInput.addEventListener('change', (e) => {
        if (e.target.files.length > 0) {
            handleFileSelect(e.target.files[0]);
        }
    });

    function handleFileSelect(file) {
        if (file.type !== 'application/pdf') {
            alert('عذراً، يرجى رفع ملف بصيغة PDF فقط.');
            return;
        }

        currentFile = file;
        fileInfo.textContent = `تم اختيار الملف: ${file.name} (${(file.size / 1024 / 1024).toFixed(2)} MB)`;
        fileInfo.classList.remove('hidden');

        appendMessage('ai', `تم اختيار الملف "${file.name}" بنجاح! يمكنك الآن طرح أسئلتك حوله.`);
    }

    // 2. معالجة إرسال الأسئلة للدردشة
    chatForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const text = userQuery.value.trim();

        if (!text) return;

        // إضافة رسالة المستخدم
        appendMessage('user', text);
        userQuery.value = '';

        // رد افتراضي أو محاكاة استجابة الذكاء الاصطناعي
        if (!currentFile) {
            setTimeout(() => {
                appendMessage('ai', 'يرجى اختيار ملف PDF أولاً لكي أتمكن من إجابتك بدقة.');
            }, 600);
            return;
        }

        // محاكاة معالجة الـ AI
        setTimeout(() => {
            appendMessage('ai', `جاري تحليل سؤالك حول "${currentFile.name}"... (هنا يمكنك ربط الـ API الخاص بـ OpenAI أو Claude)`);
        }, 800);
    });

    // 3. إضافة الرسائل إلى النافذة وتمرير الشاشة للأسفل
    function appendMessage(sender, text) {
        const msgDiv = document.createElement('div');
        msgDiv.classList.add('message', sender === 'user' ? 'user-message' : 'ai-message');

        const avatar = document.createElement('div');
        avatar.classList.add('avatar');
        avatar.textContent = sender === 'user' ? '👤' : '🤖';

        const bubble = document.createElement('div');
        bubble.classList.add('bubble');
        bubble.textContent = text;

        msgDiv.appendChild(avatar);
        msgDiv.appendChild(bubble);

        chatWindow.appendChild(msgDiv);
        chatWindow.scrollTop = chatWindow.scrollHeight;
    }
});