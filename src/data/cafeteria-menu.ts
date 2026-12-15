import type {
  CafeteriaMenuCategory,
  CafeteriaMenuItem,
} from "@/interfaces/cafeteria-menu";

/** Transcribed from "Dos Tazas - menu v10". Update here when the printed menu changes. */

export const coffeeOfTheDay: CafeteriaMenuItem = {
  name: "Café del día",
  price: 1800,
};

export const signatureShake: CafeteriaMenuItem = {
  name: "El Dos Tazas",
  price: 3500,
  ingredients: ["Cold Brew de la Casa", "Helado", "Leche", "Oreo"],
};

export const cafeteriaMenuCategories: CafeteriaMenuCategory[] = [
  {
    id: "cafe-caliente",
    title: { es: "Café Caliente", en: "Hot Coffee" },
    items: [
      { name: "Espresso", price: 1400 },
      { name: "Americano", size: "6oz", price: 1500 },
      { name: "Cappuccino", size: "6oz", price: 2000 },
      { name: "Latte", size: "8oz", price: 2300 },
      { name: "Mocha", size: "8oz", price: 2500 },
    ],
  },
  {
    id: "cafe-frio",
    title: { es: "Café Frío", en: "Iced Coffee" },
    size: "12oz",
    items: [
      { name: "Iced Latte", price: 2500 },
      { name: "Matcha Iced Latte", price: 2500 },
      { name: "Frappuccino de Churro", price: 2500 },
      { name: "Affogato", price: 2000 },
      { name: "Mecatazo Iced Latte", price: 2500 },
      { name: "Mecatazo con Jugo de Naranja", price: 2500 },
      { name: "Mecatazo", price: 1500 },
    ],
  },
  {
    id: "batidos",
    title: { es: "Batidos", en: "Smoothies" },
    size: "12oz",
    items: [
      {
        name: "Tropical Blend",
        price: 1800,
        ingredients: ["Piña", "Mango", "Banano"],
      },
      {
        name: "Berry Boost",
        price: 1800,
        ingredients: ["Fresa", "Arándano", "Banano"],
      },
      {
        name: "Verde Pilates",
        price: 1800,
        ingredients: ["Batido Verde", "Base Naranja", "Limón-Hierba Buena"],
      },
      {
        name: "Energy Boost",
        price: 1800,
        ingredients: [
          "Mantequilla de Maní",
          "Cacao sin Azúcar",
          "Banano",
          "Leche",
          "Cold Brew",
        ],
      },
    ],
  },
  {
    id: "refrescos-y-jugos",
    title: { es: "Refrescos y Jugos", en: "Drinks & Juices" },
    items: [
      { name: "Jugo de Naranja", price: 1800 },
      { name: "Chocolate Caliente", price: 1500 },
      { name: "Gaseosas", price: 1200 },
      { name: "Botella de Agua", price: 1000 },
    ],
  },
  {
    id: "mini-taza",
    title: { es: "Mini Taza", en: "Mini Taza" },
    size: "6oz",
    items: [
      { name: "Mini Chocolate", price: 1200 },
      { name: "Mini Fresa", price: 1200 },
      { name: "Mini Vainilla", price: 1200 },
    ],
  },
  {
    id: "reposteria",
    title: { es: "Repostería", en: "Pastries" },
    // Pastries rotate every week, so the menu points people to ask instead of listing them.
    items: [],
    note: {
      es: "Pregunta por nuestra repostería: cambia todas las semanas.",
      en: "Ask about our pastries: they change every week.",
    },
  },
  {
    id: "waffles",
    title: { es: "Waffles y Paninis", en: "Waffles & Paninis" },
    subtitle: {
      es: "Escoge tu variante favorita",
      en: "Choose your favorite style",
    },
    items: [
      {
        name: "Desayuno",
        price: 3000,
        ingredients: [
          "Huevo al gusto",
          "Tocino",
          "Tomate cherry",
          "Cebolla caramelizada",
          "Arúgula",
          "Queso mozzarella",
          "Papas hilo",
        ],
      },
      {
        name: "Serrano",
        price: 3000,
        ingredients: [
          "Jamón serrano",
          "Tomate cherry",
          "Cebolla caramelizada",
          "Arúgula",
          "Queso americano",
          "Papas hilo",
        ],
      },
      {
        name: "Pizza",
        price: 3000,
        ingredients: ["Pepperoni", "Salsa de pizza", "Pesto", "Queso mozzarella"],
      },
      {
        name: "Churro",
        price: 3000,
        isVegetarian: true,
        ingredients: ["Dulce de leche", "Chantilly", "Canela", "Azúcar", "Helado"],
      },
      {
        name: "Nutella",
        price: 3000,
        isVegetarian: true,
        ingredients: ["Nutella", "Banano", "Fresa", "Chantilly", "Helado"],
      },
    ],
  },
];
