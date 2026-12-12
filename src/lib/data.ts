import { Wrench, CircleDot } from "lucide-react";

export interface Car {
  id: number;
  name: string;
  images: string[];
  price: number;
  mileage: number;
  year: number;
  status: "available" | "sold";
  description: string;
}

export const cars: Car[] = [
  {
    id: 1,
    name: "Honda CRV",
    images: ["/Car images/Honda CRV 2010/photo_2.webp", "/Car images/Honda CRV 2010/photo_1.webp", "/Car images/Honda CRV 2010/photo_3.webp", "/Car images/Honda CRV 2010/photo_4.webp",
      "/Car images/Honda CRV 2010/photo_5.webp"],
    price: 6500,
    mileage: 264000,
    year: 2010,
    status: "available",
    description: "car_1"
  },
  {
    id: 2,
    name: "Dodge Ram",
    images: ["/Car images/Dodge Ram 2015/photo_1.webp", "/Car images/Dodge Ram 2015/photo_2.webp", "/Car images/Dodge Ram 2015/photo_3.webp", "/Car images/Dodge Ram 2015/photo_4.webp",
      "/Car images/Dodge Ram 2015/photo_5.webp"],
    price: 16500,
    mileage: 221000,
    year: 2015,
    status: "available",
    description: "car_2"
  },
  {
    id: 3,
    name: "Toyota Camry",
    images: ["https://placehold.co/600x400.png"],
    price: 25000,
    mileage: 25000,
    year: 2022,
    status: "sold",
    description: "car_3"
  },
    {
    id: 4,
    name: "Hyundai Veloster",
    images: ["/Car images/Hyundai Veloster 2013/photo_2.webp", "/Car images/Hyundai Veloster 2013/photo_3.webp", "/Car images/Hyundai Veloster 2013/photo_4.webp",
       "/Car images/Hyundai Veloster 2013/photo_7.webp"],
    price: 4500,
    mileage: 178000,
    year: 2013,
    status: "available",
    description: "car_4"
  },
  {
    id: 5,
    name: "BMW 3 Series",
    images: ["https://placehold.co/600x400.png"],
    price: 42000,
    mileage: 20000,
    year: 2021,
    status: "sold",
    description: "car_5"
  },
  {
    id: 6,
    name: "Alero",
    images: ["/Car images/Alero 2000/photo_1.webp", "/Car images/Alero 2000/photo_2.webp", "/Car images/Alero 2000/photo_4.webp"],
    price: 2000,
    mileage: 106000,
    year: 2000,
    status: "available",
    description: "car_6"
  },
  {
    id: 7,
    name: "Jeep Compass",
    images: ["/Car images/Jeep Compass 2011/photo_1.webp", "/Car images/Jeep Compass 2011/photo_2.webp", "/Car images/Jeep Compass 2011/photo_3.webp"],
    price: 4000,
    mileage: 180000,
    year: 2011,
    status: "available",
    description: "car_7"
  },
];
