// Datos del demo de Pro CarLed. Productos y precios tomados de procarled.net (diciembre 2026).
// PENDIENTE con el cliente: número de WhatsApp real y su tabla real de compatibilidad.
(function () {
  const img = (file, v) => `https://procarled.net/cdn/shop/files/${file}?v=${v}&width=700`;

  window.PCL = {
    // PENDIENTE: número de WhatsApp del negocio (formato 504XXXXXXXX). El sitio actual no lo publica.
    WA: "50400000000",
    email: "uzuzgames@gmail.com",
    facebook: "https://www.facebook.com/share/1BPQffQdAu/",
    tiktok: "https://www.tiktok.com/@procarled",

    // Bombillos LED PREMIUM: mismo precio, distinta medida
    bulbs: {
      H4:   { imgs: [img("H4_2.heic", 1768630852), img("H4_3.heic", 1768630852)], use: "Baja y alta en un solo bombillo" },
      H7:   { imgs: [img("h7_2.heic", 1768632812), img("h7_1.heic", 1768632812)], use: "Luz baja en muchos sedanes y SUV" },
      H11:  { imgs: [img("H11_2.heic", 1768632036), img("H11_3.heic", 1768632036)], use: "Luz baja y neblineros" },
      H13:  { imgs: [img("h13_1.heic", 1768633604), img("h13_3.heic", 1768633604)], use: "Baja y alta, pickups y Jeep" },
      H1:   { imgs: [img("h1_1.heic", 1768631284), img("h1_2.heic", 1768631284)], use: "Luz alta y faros auxiliares" },
      "9005": { imgs: [img("9005_2.heic", 1768634233), img("9005_1.heic", 1768634232)], use: "Luz alta" },
      "9006": { imgs: [img("9006_3.heic", 1768634397), img("9006_2.heic", 1768634397)], use: "Luz baja y neblineros" },
      "9007": { imgs: [img("9007_2.heic", 1768635318), img("9007_3.heic", 1768635319)], use: "Baja y alta en un solo bombillo" },
    },
    bulbPrice: 2400,
    bulbOld: 2800,

    others: [
      { id: "rect", cat: "proyectores", name: "Proyector rectangular", price: 3000, old: 3500, stock: true,
        imgs: [img("rectangular_1.jpg", 1768636425), img("rectangular_2.jpg", 1768636425)],
        note: "Haz definido, corte limpio" },
      { id: "nv8", cat: "proyectores", name: "Proyector NV8 Laser", price: 3500, stock: false,
        imgs: [img("nv8.jpg", 1774740487), img("nv83.jpg", 1774740487)], note: "Lente láser de largo alcance" },
      { id: "mini", cat: "proyectores", name: "Proyector Mini EVO", price: 2000, stock: false,
        imgs: [img("mini2.jpg", 1774741533), img("mini3.jpg", 1774741533)], note: "Compacto, para faros pequeños" },
      { id: "neb3", cat: "neblineros", name: "Neblineros 3 pulgadas (par)", price: 3500, old: 3800, stock: false,
        imgs: [img("WhatsAppImage2026-01-17at1.59.15AM_1.jpg", 1768636861), img("WhatsAppImage2026-01-17at1.59.15AM.jpg", 1768636861)],
        note: "Tres colores, alta y baja" },
      { id: "neb2", cat: "neblineros", name: "Neblinero 2 pulgadas tricolor", price: 3500, stock: false,
        imgs: [img("neblinero_2_pulg_1.jpg", 1768635730), img("neblinero_2_pulg_2.jpg", 1768635730)], note: "Tres colores en un solo faro" },
    ],

    // Compatibilidad: DATOS DE EJEMPLO para el demo. El cliente debe pasar su tabla real.
    fitment: [
      { marca: "Toyota", modelo: "Hilux", desde: 2005, hasta: 2015, baja: "H4", alta: "H4", neblinero: "9006" },
      { marca: "Toyota", modelo: "Hilux", desde: 2016, hasta: 2024, baja: "H4", alta: "H4" },
      { marca: "Toyota", modelo: "Corolla", desde: 2014, hasta: 2019, baja: "H11", alta: "9005" },
      { marca: "Toyota", modelo: "Yaris", desde: 2006, hasta: 2013, baja: "H4", alta: "H4" },
      { marca: "Toyota", modelo: "RAV4", desde: 2013, hasta: 2018, baja: "H11", alta: "9005" },
      { marca: "Nissan", modelo: "Frontier", desde: 2005, hasta: 2014, baja: "H13", alta: "H13" },
      { marca: "Nissan", modelo: "Frontier NP300", desde: 2015, hasta: 2024, baja: "H4", alta: "H4" },
      { marca: "Nissan", modelo: "Sentra", desde: 2013, hasta: 2019, baja: "H11", alta: "9005" },
      { marca: "Nissan", modelo: "Versa", desde: 2012, hasta: 2019, baja: "H4", alta: "H4" },
      { marca: "Honda", modelo: "Civic", desde: 2006, hasta: 2011, baja: "9006", alta: "9005" },
      { marca: "Honda", modelo: "Civic", desde: 2016, hasta: 2021, baja: "H11", alta: "9005" },
      { marca: "Honda", modelo: "CR-V", desde: 2007, hasta: 2011, baja: "9006", alta: "9005", neblinero: "H11" },
      { marca: "Hyundai", modelo: "Tucson", desde: 2010, hasta: 2015, baja: "H7", alta: "H1" },
      { marca: "Hyundai", modelo: "Accent", desde: 2012, hasta: 2017, baja: "H4", alta: "H4" },
      { marca: "Kia", modelo: "Rio", desde: 2012, hasta: 2017, baja: "H4", alta: "H4" },
      { marca: "Kia", modelo: "Sportage", desde: 2011, hasta: 2016, baja: "H7", alta: "H1" },
      { marca: "Mitsubishi", modelo: "L200", desde: 2016, hasta: 2024, baja: "H4", alta: "H4" },
      { marca: "Isuzu", modelo: "D-Max", desde: 2013, hasta: 2020, baja: "H4", alta: "H4" },
      { marca: "Ford", modelo: "Ranger", desde: 2012, hasta: 2022, baja: "H4", alta: "H4" },
      { marca: "Jeep", modelo: "Wrangler", desde: 2007, hasta: 2017, baja: "H13", alta: "H13" },
    ],

    reviews: [
      { name: "Michael Hernández", text: "Excelente iluminación, el cambio de noche se nota bastante." },
      { name: "Pedro López", text: "Llegó rápido y pagué hasta recibirlo." },
      { name: "Mario Martínez", text: "Muy buena potencia y atención." },
    ],
  };
})();
