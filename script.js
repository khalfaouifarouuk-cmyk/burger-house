function orderItem(itemName, price) {
    const phone = "213551837779";
    
    const message = `مرحباً Burger House! 🍔\n\nأريد طلب:\n*${itemName}*\n💰 السعر: ${price} د.ج\n\nأرجو تأكيد الطلب. شكراً!`;
    
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(message)}`, '_blank');
}

// تأثير الظهور التدريجي للكروت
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
