import { ImageSourcePropType } from "react-native";

export interface Category {
  id: string;
  name: string;
  image: ImageSourcePropType;
}

export interface Ingredient {
  name: string;
  image: ImageSourcePropType;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  weight: string;
  size: string;
  crust: string;
  deliveryTime: string;
  ingredients: Ingredient[];
  image: ImageSourcePropType | null;
}

export const categories: Category[] = [
  {
    id: "pizza",
    name: "Pizza",
    image: require("../../assets/images/pizza-icon.png"),
  },
  {
    id: "seafood",
    name: "Seafood",
    image: require("../../assets/images/shrimp-icon.png"),
  },
  {
    id: "drinks",
    name: "Soft Drinks",
    image: require("../../assets/images/soda-icon.png"),
  },
];

export const products: Product[] = [
  {
    id: "1",
    name: "Primavera Pizza",
    category: "pizza",
    price: 5.99,
    weight: "540 g",
    size: 'Medium 14"',
    crust: "Thin Crust",
    deliveryTime: "30 min",
    ingredients: [
      {
        name: "Ham",
        image: require("../../assets/images/ham.png"),
      },
      {
        name: "Tomatoes",
        image: require("../../assets/images/tomato.png"),
      },
      {
        name: "Garlic",
        image: require("../../assets/images/garlic.png"),
      },
    ],
    image: require("../../assets/images/pizza1.png"),
  },
  {
    id: "2",
    name: "Pepperoni Pizza",
    category: "pizza",
    price: 7.99,
    weight: "600 g",
    size: 'Large 16"',
    crust: "Classic Crust",
    deliveryTime: "35 min",
    ingredients: [
      {
        name: "Ham",
        image: require("../../assets/images/ham.png"),
      },
      {
        name: "Tomatoes",
        image: require("../../assets/images/tomato.png"),
      },
      {
        name: "Garlic",
        image: require("../../assets/images/garlic.png"),
      },
    ],
    image: require("../../assets/images/pizza2.png"),
  },
  {
    id: "3",
    name: "Garden Pizza",
    category: "pizza",
    price: 7.99,
    weight: "480 g",
    size: 'Small 12"',
    crust: "Large Crust",
    deliveryTime: "35 min",
    ingredients: [
      {
        name: "Ham",
        image: require("../../assets/images/ham.png"),
      },
      {
        name: "Tomatoes",
        image: require("../../assets/images/tomato.png"),
      },
      {
        name: "Garlic",
        image: require("../../assets/images/garlic.png"),
      },
    ],
    image: require("../../assets/images/pizza3.png"),
  },
  {
    id: "4",
    name: "Seafood Special",
    category: "seafood",
    price: 9.99,
    weight: "450 g",
    size: "Regular",
    crust: "N/A",
    deliveryTime: "25 min",
    ingredients: [
      {
        name: "Shrimp",
        image: require("../../assets/images/shrimp.png"),
      },
      {
        name: "Lemon",
        image: require("../../assets/images/lemon.png"),
      },
      {
        name: "Garlic",
        image: require("../../assets/images/garlic.png"),
      },
    ],
    image: require("../../assets/images/shrimp.png"),
  },
  {
    id: "5",
    name: "Fresh Orange Juice",
    category: "drinks",
    price: 2.99,
    weight: "300 ml",
    size: "Regular",
    crust: "N/A",
    deliveryTime: "20 min",
    ingredients: [
      {
        name: "Orange",
        image: require("../../assets/images/orangeslice.png"),
      },
    ],
    image: require("../../assets/images/orangejuice.png"),
  },
];
