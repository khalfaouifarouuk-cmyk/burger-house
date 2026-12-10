// ============================================================
// 1. دالة الطلب عبر الواتساب
// ============================================================
function orderItem(itemAr, itemFr, price) {
    const phone = "213551837779";
    const lang = document.documentElement.lang;
    
    // نص الرسالة حسب اللغة
    let message = "";
    if (lang === 'ar') {
        message = `مرحباً Burger House! 🍔\n\nأريد طلب:\n*${itemAr}*\n💰 السعر: ${price} د.ج\n\nأرجو تأكيد الطلب. شكراً!`;
    } else {
        message = `Bonjour Burger House! 🍔\n\nJe voudrais commander:\n*${itemFr}*\n💰 Prix: ${price} DA\n\nMerci de confirmer ma commande!`;
    }
    
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

// ============================================================
// 2. دالة تغيير اللغة (عربي / فرنسي)
// ============================================================
function toggleLanguage() {
    const html = document.getElementById('htmlRoot');
    const langLabel = document.getElementById('langLabel');
    const elements = document.querySelectorAll('[data-ar][data-fr]');
    
    if (html.lang === 'ar') {
        // تحويل للفرنسية
        html.lang = 'fr';
        html.dir = 'ltr';
        langLabel.textContent = 'AR';
        document.getElementById('langSwitch').innerHTML = '<span id="langLabel">AR</span> 🇩🇿';
        
        elements.forEach(el => {
            el.innerHTML = el.getAttribute('data-fr');
        });
    } else {
        // تحويل للعربية
        html.lang = 'ar';
        html.dir = 'rtl';
        langLabel.textContent = 'FR';
        document.getElementById('langSwitch').innerHTML = '<span id="langLabel">FR</span> 🇫🇷';
        
        elements.forEach(el => {
            el.innerHTML = el.getAttribute('data-ar');
        });
    }
}

// ============================================================
// 3. تأثير الظهور التدريجي للكروت
// ============================================================
document.addEventListener('DOMContentLoaded', () => {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.menu-card, .step-card, .review-card').forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = 'all 0.6s ease';
        observer.observe(card);
    });
});
