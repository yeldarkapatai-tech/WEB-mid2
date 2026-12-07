// Данные для карточек на странице «Туры» (фича R3).
// Позже эти же данные будут приходить из базы данных.
// category: beach (пляжный отдых), city (города), nature (природа)
const tours = [
    { id: 1, name: "Таиланд", category: "beach", region: "Азия", meta: "8 ночей · перелёт включён", description: "Бирюзовые бухты, острова и спокойный пляжный отдых в тёплом море.", price: 420000, image: "img/hero-thailand.jpg" },
    { id: 2, name: "Дубай", category: "city", region: "ОАЭ", meta: "6 ночей · отель 4★", description: "Небоскрёбы, пляжи Джумейры и шопинг. Яркий отпуск в большом городе.", price: 380000, image: "img/dubai-backup.png" },
    { id: 3, name: "Майами", category: "beach", region: "США", meta: "8 ночей · перелёт с пересадкой", description: "Океан, пальмы и атмосфера Саут-Бич. Для тех, кто мечтает о США.", price: 850000, image: "img/miami-backup.png" },
    { id: 4, name: "Турция", category: "beach", region: "Средиземноморье", meta: "7 ночей · «всё включено»", description: "Тёплое море, отель на первой линии и экскурсии по желанию.", price: 310000, image: "img/turkey.jpg" },
    { id: 5, name: "Грузия", category: "city", region: "Кавказ", meta: "5 дней · экскурсии", description: "Старый Тбилиси, горы и грузинское вино. Короткая поездка на выходные.", price: 195000, image: "img/georgia.jpg" },
    { id: 6, name: "Самарканд", category: "city", region: "Узбекистан", meta: "4 дня · скоростной поезд", description: "Площадь Регистан и восточные базары. Поездка с местным гидом.", price: 160000, image: "img/samarkand.jpg" },
    { id: 7, name: "Кольсайские озёра", category: "nature", region: "Казахстан", meta: "3 дня · группа до 12 человек", description: "Три озера среди тянь-шаньских елей и треккинг к верхнему озеру.", price: 45000, image: "" },
    { id: 8, name: "Чарынский каньон", category: "nature", region: "Казахстан", meta: "1 день · выезд из Алматы", description: "Красные скалы Долины замков и пикник на берегу реки Чарын.", price: 25000, image: "" }
];