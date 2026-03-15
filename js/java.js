function selectPackage(packageName) {
    alert("لقد اخترت: " + packageName + ". سيقوم فريقنا بالتواصل معك قريباً!");
}

window.onscroll = function() {
    const header = document.querySelector('header');
    if (window.scrollY > 50) {
        header.style.background = '#1a2a33';
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.3)';
    } else {
        header.style.background = '#22313f';
        header.style.boxShadow = 'none';
    }
};

console.log("Loving Homes Site Loaded Successfully!");
document.addEventListener('DOMContentLoaded', () => {
    
    const contactForm = document.getElementById('mainContactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault(); 
            const name = document.getElementById('userName').value;
            alert(`شكراً لك يا ${name}! تم استلام رسالتك بنجاح، وسنتواصل معك في هونج كونج قريباً.`);
            contactForm.reset(); 
        });
    }

    window.selectPackage = function(packageName) {
        alert("اختيار رائع! لقد اخترت: " + packageName + ". يرجى تعبئة نموذج التواصل لترتيب الحجز.");
        window.location.href = "contact.html"; 
    };

});
function sendContact(event) {
    event.preventDefault();

    document.getElementById('successModal').style.display = 'flex';

    document.getElementById('mainContactForm').reset();
}

function closeModal() {
    document.getElementById('successModal').style.display = 'none';
}
function toggleContrast() {
    document.body.classList.toggle('high-contrast');
    const isHighContrast = document.body.classList.contains('high-contrast');
    localStorage.setItem('contrastMode', isHighContrast);
}

window.addEventListener('DOMContentLoaded', (event) => {
    if (localStorage.getItem('contrastMode') === 'true') {
        document.body.classList.add('high-contrast');
    }
});