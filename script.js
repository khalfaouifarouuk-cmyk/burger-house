function orderItem(itemAr, itemFr, price) {
    const phone = "213551837779";
    const lang = document.documentElement.lang;
    let message = "";
    if (lang === 'ar') {
        message = `مرحباً Burger House! 🍔\n\nأريد طلب:\n*${itemAr}*\n💰 السعر: ${price} د.ج`;
    } else if (lang === 'fr') {
        message = `Bonjour Burger House! 🍔\n\nJe voudrais commander:\n*${itemFr}*\n💰 Prix: ${price} DA`;
    } else {
        message = `Hello Burger House! 🍔\n\nI would like to order:\n*${itemFr}*\n💰 Price: ${price} DA`;
    }
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

let currentLang = 'ar';
function toggleLanguage() {
    const html = document.getElementById('htmlRoot');
    const elements = document.querySelectorAll('[data-ar][data-fr][data-en]');
    const switchBtn = document.getElementById('langSwitch');
    if (currentLang === 'ar') {
        currentLang = 'fr'; html.lang = 'fr'; html.dir = 'ltr';
        switchBtn.innerHTML = '<span id="langLabel">EN</span> 🇬🇧';
        elements.forEach(el => el.innerHTML = el.getAttribute('data-fr'));
    } else if (currentLang === 'fr') {
        currentLang = 'en'; html.lang = 'en'; html.dir = 'ltr';
        switchBtn.innerHTML = '<span id="langLabel">AR</span> 🇩🇿';
        elements.forEach(el => el.innerHTML = el.getAttribute('data-en'));
    } else {
        currentLang = 'ar'; html.lang = 'ar'; html.dir = 'rtl';
        switchBtn.innerHTML = '<span id="langLabel">FR</span> 🇫🇷';
        elements.forEach(el => el.innerHTML = el.getAttribute('data-ar'));
    }
}

function toggleSidebar() {
    document.getElementById('sidebar').classList.add('active');
    document.getElementById('sidebarOverlay').classList.add('active');
}
function closeSidebar() {
    document.getElementById('sidebar').classList.remove('active');
    document.getElementById('sidebarOverlay').classList.remove('active');
}
