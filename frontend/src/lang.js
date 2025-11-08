// Translation dictionary
const translations = {
  ru: {
    title: "GOServis — Сервисы рядом",
    features: "Возможности",
    services: "Услуги",
    login: "Войти",
    register: "Регистрация",
    searchPlaceholder: "Поиск (например: парикмахерская, автосервис)",
    search: "Поиск",
    categoriesTitle: "Сотни сервисов в одном экосистеме",
    company: "Компания",
    about: "О нас",
    blog: "Блог",
    prices: "Цены",
    industries: "Индустрии",
    beauty: "Красота",
    medicine: "Медицина",
    education: "Образование",
    book: "Записаться",
    route: "Маршрут",
    location: "Моё местоположение",
    locationError: "Не удалось определить местоположение",
    browserError: "Ваш браузер не поддерживает геолокацию",
    more: "Ещё"
  },
  uz: {
    title: "GOServis — Yoningizdagi servislar",
    features: "Imkoniyatlar",
    services: "Xizmatlar",
    login: "Kirish",
    register: "Ro'yxatdan o'tish",
    searchPlaceholder: "Qidiruv (masalan: sartarosh, avtoservis)",
    search: "Qidirish",
    categoriesTitle: "Yuzlab servislar bitta ekotizimda",
    company: "Kompaniya",
    about: "Biz haqimizda",
    blog: "Blog",
    prices: "Narxlar",
    industries: "So'halar",
    beauty: "Go'zallik",
    medicine: "Tibbiyot",
    education: "Ta'lim",
    book: "Yozilish",
    route: "Marshrut",
    location: "Mening joylashuvim",
    locationError: "Joylashuvni aniqlab bo'lmadi",
    browserError: "Brauzeringiz geolokatsiyani qo'llab-quvvatlamaydi",
    more: "Yana"
  },
  en: {
    title: "GOServis — Services Nearby",
    features: "Features",
    services: "Services",
    login: "Login",
    register: "Register",
    searchPlaceholder: "Search (e.g.: barbershop, auto service)",
    search: "Search",
    categoriesTitle: "Hundreds of services in one ecosystem",
    company: "Company",
    about: "About us",
    blog: "Blog",
    prices: "Prices",
    industries: "Industries",
    beauty: "Beauty",
    medicine: "Medicine",
    education: "Education",
    book: "Book",
    route: "Route",
    location: "My location",
    locationError: "Failed to determine location",
    browserError: "Your browser doesn't support geolocation",
    more: "More"
  }
};

// Service data in multiple languages
const services = {
  ru: [
    { id:1, name:"Barber Time", category:"Парикмахерская", lat:41.3148, lng:69.2797, address:"ул. Садовая 12", rating:5.0, reviews:68, img:"https://picsum.photos/seed/barber/600/300" },
    { id:2, name:"Egoist", category:"Мужской салон", lat:41.3135, lng:69.2805, address:"ул. Навои 5", rating:4.3, reviews:35, img:"https://picsum.photos/seed/egoist/600/300" },
    { id:3, name:"Автосервис Perfect", category:"Автосервис", lat:41.3162, lng:69.2770, address:"шоссе Йули 21", rating:4.8, reviews:22, img:"https://picsum.photos/seed/auto/600/300" },
    { id:4, name:"MedClinic", category:"Медицина", lat:41.3120, lng:69.2810, address:"ул. Бешагач 3", rating:4.4, reviews:44, img:"https://picsum.photos/seed/med/600/300" },
    { id:5, name:"FitnessPro", category:"Фитнес", lat:41.3150, lng:69.2830, address:"просп. Амир Темур 10", rating:4.6, reviews:120, img:"https://picsum.photos/seed/fit/600/300" }
  ],
  uz: [
    { id:1, name:"Barber Time", category:"Sartarosh", lat:41.3148, lng:69.2797, address:"Bog' ko'chasi 12", rating:5.0, reviews:68, img:"https://picsum.photos/seed/barber/600/300" },
    { id:2, name:"Egoist", category:"Erkaklar salon", lat:41.3135, lng:69.2805, address:"Navoiy ko'chasi 5", rating:4.3, reviews:35, img:"https://picsum.photos/seed/egoist/600/300" },
    { id:3, name:"Avtoservis Perfect", category:"Avtoservis", lat:41.3162, lng:69.2770, address:"Yuli shossesi 21", rating:4.8, reviews:22, img:"https://picsum.photos/seed/auto/600/300" },
    { id:4, name:"MedClinic", category:"Tibbiyot", lat:41.3120, lng:69.2810, address:"Beshag'ach ko'chasi 3", rating:4.4, reviews:44, img:"https://picsum.photos/seed/med/600/300" },
    { id:5, name:"FitnessPro", category:"Fitnes", lat:41.3150, lng:69.2830, address:"Amir Temur shossesi 10", rating:4.6, reviews:120, img:"https://picsum.photos/seed/fit/600/300" }
  ],
  en: [
    { id:1, name:"Barber Time", category:"Barbershop", lat:41.3148, lng:69.2797, address:"Sadovaya St. 12", rating:5.0, reviews:68, img:"https://picsum.photos/seed/barber/600/300" },
    { id:2, name:"Egoist", category:"Men's Salon", lat:41.3135, lng:69.2805, address:"Navoi St. 5", rating:4.3, reviews:35, img:"https://picsum.photos/seed/egoist/600/300" },
    { id:3, name:"Auto Service Perfect", category:"Auto Service", lat:41.3162, lng:69.2770, address:"Yuli Highway 21", rating:4.8, reviews:22, img:"https://picsum.photos/seed/auto/600/300" },
    { id:4, name:"MedClinic", category:"Medicine", lat:41.3120, lng:69.2810, address:"Beshagach St. 3", rating:4.4, reviews:44, img:"https://picsum.photos/seed/med/600/300" },
    { id:5, name:"FitnessPro", category:"Fitness", lat:41.3150, lng:69.2830, address:"Amir Temur Ave. 10", rating:4.6, reviews:120, img:"https://picsum.photos/seed/fit/600/300" }
  ]
};

const categories = {
  ru: ["Парикмахерская","Мужской салон","Автосервис","Медицина","Фитнес","Фотоуслуги","Рестораны","Гостиницы"],
  uz: ["Sartarosh","Erkaklar salon","Avtoservis","Tibbiyot","Fitnes","Foto xizmatlar","Restoranlar","Mehmonxonalar"],
  en: ["Barbershop","Men's Salon","Auto Service","Medicine","Fitness","Photo Services","Restaurants","Hotels"]
};
