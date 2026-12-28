// Aquí se cambian los productos y los precios
export type Producto = [nombre: string, precio: number];

export const precioAlmuerzo = 7.5;
export const precioEspecial = 8.5;

export const ingredientes = [
  "Lomo",
  "Pechuga a la plancha",
  "Bacon",
  "Queso",
  "Jamón serrano",
  "Tortilla de patatas",
  "Tortilla francesa",
  "Longaniza",
  "Chistorra",
  "Patatas fritas",
  "Lechuga",
  "Tomate",
  "Pimientos",
  "Ajos tiernos",
];
export const especiales = [
  "Pechuga rebozada",
  "Caballo",
  "Puntilla",
  "Chivito",
];
export const snacks: Producto[] = [
  ["Palomitas", 1],
  ["Jumpers", 1],
  ["Paquetitos pequeños", 1],
  ["Pipas peladas", 1.5],
  ["Kikos", 0.8],
  ["Chuches", 1.5],
  ["Rosquilletas", 1.5],
  ["Pringles", 1.5],
];
export const bebidas: Record<string, Producto[]> = {
  "Refrescos y agua": [
    ["Agua pequeña", 1],
    ["Agua grande", 2],
    ["Agua con gas", 2],
    ["Zumos", 1.5],
    ["Refrescos", 2],
  ],
  Cafés: [
    ["Café", 1.3],
    ["Cortado", 1.4],
    ["Café con leche", 1.7],
    ["Bombón", 1.6],
    ["Cremaet", 1.9],
    ["Tocado", 0.5],
    ["Tiempo (Vaso con hielo)", 0.3],
    ["ColaCao o Choleck", 1.5],
  ],
  Granizados: [
    ["Granizado pequeño", 1.3],
    ["Granizado grande", 2.5],
  ],
  "Cervezas y copas": [
    ["Caña", 1.5],
    ["Quintos", 1.5],
    ["Latas de cerveza", 2],
    ["Dobles", 2],
    ["Tercio sin gluten", 2.5],
    ["Tinto de verano", 2],
    ["Chupitos", 1.5],
    ["Copas", 5],
  ],
};
