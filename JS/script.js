// init Isotope
var $products = $('.all-products').isotope({
  // options
  originLeft: false
});
// filter items on button click
$('.filter-button-group').on( 'click', 'button', function() {
  var filterValue = $(this).attr('data-filter');
  $products.isotope({ filter: filterValue });
});



















const swiper = new Swiper('.swiper', {
  // Optional parameters
  direction: 'horizontal',
  loop: true,

  // If we need pagination
  pagination: {
    el: '.swiper-pagination',
  },

  // Navigation arrows
  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  // And if we need scrollbar
  scrollbar: {
    el: '.swiper-scrollbar',
  },




  breakpoints: {
        640: {
          slidesPerView: 2,
          spaceBetween: 20,
        },
        768: {
          slidesPerView: 5,
          spaceBetween: 15,
        },
  },
});




document.querySelectorAll('.toggle-password').forEach(toggle => {
    toggle.addEventListener('click', () => {
      const wrapper = toggle.closest('.password-wrapper');
      const passwordInput = wrapper.querySelector('.password-input');

      const showing = passwordInput.type === 'text';
      passwordInput.type = showing ? 'password' : 'text';

      toggle.classList.toggle('fa-eye');
      toggle.classList.toggle('fa-eye-slash');
    });
  });













  const provincesByCountry = {
    algeria: ["الجزائر", "وهران", "قسنطينة", "سطيف", "عنابة", "البليدة", "باتنة", "تلمسان"],
    bahrain: ["العاصمة", "المحرق", "الشمالية", "الجنوبية"],
    comoros: ["نجازيدجا", "موهيلي", "أنجوان"],
    djibouti: ["مدينة جيبوتي", "علي صبيح", "تاجورة", "أوبوك", "ديخيل"],
    egypt: ["القاهرة", "الإسكندرية", "الجيزة", "أسوان", "الأقصر", "المنيا", "سوهاج", "بورسعيد", "دمياط", "قنا"],
    iraq: ["بغداد", "البصرة", "نينوى", "أربيل", "الأنبار", "ذي قار", "صلاح الدين", "كربلاء", "دهوك"],
    jordan: ["عمّان", "إربد", "الزرقاء", "البلقاء", "الكرك", "العقبة", "المفرق", "جرش", "عجلون"],
    kuwait: ["العاصمة", "حولي", "الفروانية", "الأحمدي", "مبارك الكبير", "الجهراء"],
    lebanon: ["بيروت", "جبل لبنان", "الشمال", "الجنوب", "البقاع", "النبطية"],
    libya: ["طرابلس", "بنغازي", "مصراتة", "سبها", "درنة", "البيضاء", "الزاوية"],
    mauritania: ["نواكشوط", "نواذيبو", "العصابة", "الترارزة", "تكانت"],
    morocco: ["الرباط", "الدار البيضاء", "فاس", "مراكش", "طنجة", "وجدة", "أكادير"],
    oman: ["مسقط", "صلالة", "نزوى", "صور", "البريمي", "صحار", "إبراء"],
    palestine: ["القدس", "غزة", "الخليل", "نابلس", "رام الله", "بيت لحم", "جنين", "طولكرم"],
    qatar: ["الدوحة", "الريان", "الخور", "الوكرة", "الشمال", "الظعاين"],
    "saudi-arabia": ["الرياض", "مكة المكرمة", "المدينة المنورة", "جدة", "الدمام", "أبها", "تبوك", "حائل", "نجران", "جازان"],
    somalia: ["مقديشو", "هرجيسا", "بوصاصو", "كيسمايو", "بيدوا"],
    sudan: ["الخرطوم", "أم درمان", "بحري", "كسلا", "بورتسودان", "مدني", "الأبيض"],
    syria: ["دمشق", "ريف دمشق", "حلب", "حمص", "حماة", "اللاذقية", "طرطوس", "إدلب", "درعا", "السويداء", "دير الزور", "الرقة", "الحسكة"],
    tunisia: ["تونس", "صفاقس", "سوسة", "القيروان", "بنزرت", "قابس", "نابل"],
    "united-arab-emirates": ["أبوظبي", "دبي", "الشارقة", "عجمان", "أم القيوين", "رأس الخيمة", "الفجيرة"],
    yemen: ["صنعاء", "عدن", "تعز", "إب", "الحديدة", "حضرموت", "ذمار", "لحج"]
  };

  function updateProvinces() {
    const countrySelect = document.getElementById("country");
    const provinceSelect = document.getElementById("province");
    const selectedCountry = countrySelect.value;

    provinceSelect.innerHTML = '<option selected disabled>اختر المحافظة</option>';

    if (provincesByCountry[selectedCountry]) {
      provincesByCountry[selectedCountry].forEach(province => {
        const option = document.createElement("option");
        option.value = province;
        option.textContent = province;
        provinceSelect.appendChild(option);
      });
    }
  }

