setTimeout(() => {
    document.getElementById('securityScreen').style.display = 'none';
    document.getElementById('mainContent').style.display = 'block';
    loadDashboard();
}, 3500);

function showPage(pageId) {
    document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
    document.getElementById(pageId).classList.add('active');
    if (pageId === 'dashboard') loadDashboard();
}

async function loadDashboard() {
    try {
        const res = await fetch('/api/balance', { method: 'POST' });
        const data = await res.json();
        document.getElementById('balance').textContent = data.balance;
        document.getElementById('todayOrders').textContent = '42';
        document.getElementById('rank').textContent = 'Imperial';
        document.getElementById('bonus').textContent = '7%';
    } catch(e) { console.log('Error loading'); }
}

async function placeOrder() {
    const link = document.getElementById('link').value;
    const qty = document.getElementById('qty').value;
    const result = document.getElementById('orderResult');
    if (!link || !qty) {
        result.innerHTML = '<span style="color:red;">❌ املأ جميع الحقول</span>';
        return;
    }
    result.innerHTML = '<span style="color:#ffd700;">⏳ جاري التنفيذ...</span>';
    try {
        const res = await fetch('/api/order', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ link, quantity: parseInt(qty) })
        });
        const data = await res.json();
        result.innerHTML = `<span style="color:lime;">✅ ${data.message} (ID: ${data.order_id})</span>`;
    } catch(e) {
        result.innerHTML = '<span style="color:red;">❌ فشل الاتصال</span>';
    }
}

function withdrawMoney() { alert('💰 سيتم توجيهك إلى نظام السحب.'); }
function depositMoney() { alert('💳 طرق الإيداع: زين كاش 077860333563، مفتاح 07732554772'); }

// Chat
document.getElementById('chatInput').addEventListener('keypress', function(e) {
    if (e.key === 'Enter') sendMessage();
});
function sendMessage() {
    const input = document.getElementById('chatInput');
    const messages = document.getElementById('chatMessages');
    const text = input.value.trim();
    if (!text) return;
    messages.innerHTML += `<div class="message user">${text}</div>`;
    input.value = '';
    messages.scrollTop = messages.scrollHeight;
    setTimeout(() => {
        const responses = ['شكراً لتواصلك مع إمبراطورية أحمد!', 'كيف يمكنني مساعدتك؟'];
        const random = responses[Math.floor(Math.random() * responses.length)];
        messages.innerHTML += `<div class="message bot">🤖 ${random}</div>`;
        messages.scrollTop = messages.scrollHeight;
    }, 1000);
}
