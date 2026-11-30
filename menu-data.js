// Carta del Restaurante Las Heliconias — fuente única de platos y precios.
// Para cambiar un precio o un plato, edita solo este archivo.
window.MENU = [
  {
    id: "desayunos", nombre: "Desayunos", icono: "☀",
    items: [
      { n: "Caldo", d: "Costilla, pata o pollo", p: 8000 },
      { n: "Calentado con Carne", p: 17000 },
      { n: "Calentado con Chicharrón", p: 17000 },
      { n: "Calentado con Costilla", p: 20000 },
      { n: "Calentado con Huevos", p: 12000 },
      { n: "Calentado con Lomo de Cerdo", p: 17000 },
      { n: "Calentado Mixto", p: 18000 },
      { n: "Calentado con Pechuga", p: 17000 },
      { n: "Calentado Ranchero", d: "Huevo ranchero o chicharrón", p: 15000 },
      { n: "Calentado Trifásico", p: 20000 },
      { n: "Changua", p: 10000 },
      { n: "Chorizo de la Casa", p: 18000 },
      { n: "Desayuno de la Casa", p: 15000 },
      { n: "Omelette", p: 14000 },
      { n: "Huevos con Arroz", p: 12000 },
      { n: "Huevos al Gusto", p: 9000 },
      { n: "Huevos, Arroz y Papas Fritas", p: 12000 },
      { n: "Huevos con Champiñones", p: 15000 },
      { n: "Huevos con Tocineta", p: 15000 },
      { n: "Huevos Rancheros", p: 10000 },
      { n: "Huevos Rancheros con Papas Fritas", p: 14000 },
      { n: "Tamales", p: 15000 }
    ]
  },
  {
    id: "rapidas", nombre: "Comidas Rápidas", icono: "🍔",
    items: [
      { n: "Costi Papa", p: 15000 },
      { n: "Hamburguesa de Patacón", d: "Opcional", p: 20000 },
      { n: "Hamburguesa de Pollo", p: 18000 },
      { n: "Hamburguesa Doble Carne", p: 25000 },
      { n: "Hamburguesa Especial de Carne", p: 25000 },
      { n: "Perro Caliente", p: 12000 },
      { n: "Perro Ranchero", p: 14000 },
      { n: "Picada Grande", p: 60000 },
      { n: "Picada Pequeña", p: 30000 },
      { n: "Salchipapa Ranchera Gratinada", p: 20000 },
      { n: "Salchipapas", p: 17000 },
      { n: "Sándwich Jamón y Queso", p: 5000 }
    ]
  },
  {
    id: "bebidas", nombre: "Jugos y Bebidas", icono: "🍹",
    items: [
      { n: "Jarra de Jugo", p: 20000 },
      { n: "Jarra de Limonada", p: 10000 },
      { n: "Jugo", p: 8000 },
      { n: "Limonada del Día", p: 2000 },
      { n: "Limonada en Soda", p: 8000 },
      { n: "Limonada Natural", p: 8000 },
      { n: "Milo Frío", p: 12000 },
      { n: "Milo de Banano", p: 12000 }
    ]
  },
  {
    id: "almuerzos", nombre: "Almuerzos", icono: "🍲",
    items: [
      { n: "Sopa del Día", p: 17000 },
      { n: "Almuerzo del Día", p: 17000 },
      { n: "Almuerzo con Carne", p: 17000 },
      { n: "Almuerzo con Pechuga", p: 17000 },
      { n: "Almuerzo con Chicharrón", p: 17000 },
      { n: "Almuerzo con Lomo", p: 17000 },
      { n: "Bandeja con Carne", p: 17000 },
      { n: "Bandeja Carne Bistec", p: 17000 },
      { n: "Bandeja con Chicharrón", p: 17000 },
      { n: "Bandeja con Lomo", p: 17000 },
      { n: "Bandeja con Pechuga", p: 17000 },
      { n: "Bandeja Pollo Frito", p: 17000 },
      { n: "Bandeja Chorizo de la Casa", p: 19000 },
      { n: "Bandeja con Costilla", p: 20000 },
      { n: "Bandeja con Chuleta de Cerdo", p: 20000 },
      { n: "Bandeja con Milanesa", p: 20000 },
      { n: "Bandeja Milanesa de Pollo", p: 20000 },
      { n: "Bandeja con Tilapia", p: 20000 },
      { n: "Frijolada", p: 20000 },
      { n: "Mazamorra", p: 17000 },
      { n: "Mini Paisa", p: 20000 },
      { n: "Sancocho con Presa", p: 35000 }
    ]
  },
  {
    id: "carta", nombre: "Platos a la Carta", icono: "🍽",
    items: [
      { n: "Alitas a la BBQ", p: 30000 },
      { n: "Arroz con Camarón", p: 30000 },
      { n: "Arroz con Pollo", p: 30000 },
      { n: "Arroz Mexicano", p: 30000 },
      { n: "Arroz Mixto", p: 30000 },
      { n: "Arroz Paisa", p: 30000 },
      { n: "Arroz Ranchero", p: 30000 },
      { n: "Baby Beef", p: 35000 },
      { n: "Bandeja Paisa", p: 30000 },
      { n: "Camarones Apanados", p: 30000 },
      { n: "Churrasco a la Parrilla", d: "Cerdo o res", p: 35000 },
      { n: "Churrasco Mar y Tierra", p: 40000 },
      { n: "Costilla BBQ", p: 30000 },
      { n: "Costilla Especial de Cerdo", p: 30000 },
      { n: "Patacón con Todo", p: 30000 },
      { n: "Pechuga Ranchera", p: 30000 },
      { n: "Tilapia Especial", p: 30000 },
      { n: "Tomahawk de Cerdo", p: 45000 }
    ]
  }
];
window.precio = function (v) { return "$ " + String(v).replace(/\B(?=(\d{3})+(?!\d))/g, "."); };
