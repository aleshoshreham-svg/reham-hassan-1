function showSection(id){
    document.querySelectorAll(".section").forEach(sec=>{
        sec.classList.remove("active");
    });
    document.getElementById(id).classList.add("active");
}

function bookNow(){
    alert("تم إرسال طلب الحجز بنجاح 🐾");
}

function login(){
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;

    if(email==="admin@gmail.com" && password==="1234"){
        alert("تم تسجيل الدخول بنجاح 💜");
        showSection("home");
    } else {
        alert("بيانات غير صحيحة ❌");
    }
}

function sendRate(){
    let rate = document.getElementById("rate").value;

    if(rate >= 4){
        document.getElementById("clapSound").play();
        alert("شكرا لتقييمك 👏");
    } else {
        alert("شكرا لتقييمك سنعمل على تحسين الموقع");
    }
}
let isArabic = true;

const translations = {
    ar: {
        headerTitle: "Loving Homes 🐶",
        headerDesc: "فندق كلاب فاخر ومريح في عمّان",
        homeTitle: "مرحباً بكم 💜",
        homeDesc: "نحن نوفر بيئة آمنة وممتعة لكلبك أثناء سفرك مع رعاية كاملة.",
        bookingBtn: "احجز الآن",
        aboutTitle: "من نحن",
        aboutDesc: "Happy Paws هو فندق متخصص برعاية الكلاب، نوفر إقامة مريحة وخدمات متكاملة تحت إشراف فريق محترف.",
        roomsTitle: "الغرف المتوفرة 🏠",
        servicesTitle: "خدماتنا",
        pricingTitle: "الأسعار",
        bookingTitle: "احجز الآن",
        contactTitle: "تواصل معنا",
        loginTitle: "تسجيل الدخول",
        packagesTitle: "الحزم",
        ratingTitle: "التقييم",
        ratingDesc: "قيم تجربتك في موقع فندق الكلاب",
        sendRateBtn: "ارسال التقييم"
    },
    en: {
        headerTitle: "Loving Homes 🐶",
        headerDesc: "Luxury Dog Hotel in Amman",
        homeTitle: "Welcome 💜",
        homeDesc: "We provide a safe and fun environment for your dog while you travel with full care.",
        bookingBtn: "Book Now",
        aboutTitle: "About Us",
        aboutDesc: "Happy Paws is a specialized dog hotel providing comfortable stay and full services under professional supervision.",
        roomsTitle: "Available Rooms 🏠",
        servicesTitle: "Our Services",
        pricingTitle: "Pricing",
        bookingTitle: "Book Now",
        contactTitle: "Contact Us",
        loginTitle: "Login",
        packagesTitle: "Packages",
        ratingTitle: "Rating",
        ratingDesc: "Rate your experience on the dog hotel website",
        sendRateBtn: "Send Rating"
    }
};
function changeFontSize(action){
    let body = document.body;
    let style = window.getComputedStyle(body, null).getPropertyValue('font-size');
    let currentSize = parseFloat(style);

    if(action === 'increase'){
        body.style.fontSize = (currentSize + 2) + "px";
    } else if(action === 'decrease'){
        body.style.fontSize = (currentSize - 2) + "px";
    }
}

function toggleLanguage() {
    isArabic = !isArabic;
    let lang = isArabic ? "ar" : "en";
    document.documentElement.lang = lang;
    document.body.dir = isArabic ? "rtl" : "ltr";

    document.querySelector('header h1').textContent = translations[lang].headerTitle;
    document.querySelector('header p').textContent = translations[lang].headerDesc;

    document.querySelector('#home h2').textContent = translations[lang].homeTitle;
    document.querySelector('#home p').textContent = translations[lang].homeDesc;
    document.querySelector('#home .action').textContent = translations[lang].bookingBtn;

    document.querySelector('#about h2').textContent = translations[lang].aboutTitle;
    document.querySelector('#about p').textContent = translations[lang].aboutDesc;

    document.querySelector('#rooms h2').textContent = translations[lang].roomsTitle;
    document.querySelector('#services h2').textContent = translations[lang].servicesTitle;
    document.querySelector('#pricing h2').textContent = translations[lang].pricingTitle;
    document.querySelector('#booking h2').textContent = translations[lang].bookingTitle;
    document.querySelector('#contact h2').textContent = translations[lang].contactTitle;
    document.querySelector('#login h2').textContent = translations[lang].loginTitle;
    document.querySelector('#packages h2').textContent = translations[lang].packagesTitle;
    document.querySelector('#rating h2').textContent = translations[lang].ratingTitle;
    document.querySelector('#rating p').textContent = translations[lang].ratingDesc;
    document.querySelector('#rating button').textContent = translations[lang].sendRateBtn;
}