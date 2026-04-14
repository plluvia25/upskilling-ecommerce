import { ProductDTO } from "../domain/ProductDTO";

const mockProducts: ProductDTO[] = [

  {
    id: "p001",
    name: "Laptop Gamer",
    description: "Laptop con GPU dedicada",
    price: 27500,
    stock: 5,
    imageUrl: "https://example.com/img/laptop.jpg",
    isActive: false
  },
  {
    id: "p002",
    name: "Mouse Inalámbrico",
    description: "Mouse Bluetooth ergonómico",
    price: 599,
    stock: 25,
    imageUrl: "https://example.com/img/mouse.jpg",
    isActive: true
  },
  {
    id: "p003",
    name: "Teclado Mecánico",
    description: "Teclado RGB switches azules",
    price: 1899,
    stock: 10,
    imageUrl: "https://example.com/img/keyboard.jpg",
    isActive: true
  },
  {
    id: "p004",
    name: "Monitor 27\"",
    description: "Monitor Full HD 144Hz",
    price: 6200,
    stock: 8,
    imageUrl: "https://example.com/img/monitor.jpg",
    isActive: true
  },
  {
    id: "p005",
    name: "Audífonos Gamer",
    description: "Audífonos con micrófono",
    price: 1450,
    stock: 0,
    imageUrl: "https://example.com/img/headset.jpg",
    isActive: false
  },
  {
    id: "p006",
    name: "Webcam HD",
    description: "Webcam 1080p para videollamadas",
    price: 899,
    stock: 12,
    imageUrl: "https://example.com/img/webcam.jpg",
    isActive: true
  },
  {
    id: "p007",
    name: "Disco SSD 1TB",
    description: "Almacenamiento estado sólido",
    price: 2100,
    stock: 7,
    imageUrl: "https://example.com/img/ssd.jpg",
    isActive: true
  },
  {
    id: "p008",
    name: "Memoria RAM 16GB",
    description: "RAM DDR4 3200MHz",
    price: 1600,
    stock: 15,
    imageUrl: "https://example.com/img/ram.jpg",
    isActive: true
  },
  {
    id: "p009",
    name: "Router WiFi",
    description: "Router doble banda",
    price: 1300,
    stock: 4,
    imageUrl: "https://example.com/img/router.jpg",
    isActive: true
  },
  {
    id: "p010",
    name: "Base Enfriadora",
    description: "Cooling pad para laptop",
    price: 700,
    stock: 9,
    imageUrl: "https://example.com/img/cooling.jpg",
    isActive: true
  }
];

export async function getAllProducts(): Promise<ProductDTO[]> {
    return mockProducts

}

export async function getProductById(id: string): Promise<ProductDTO | null> {
    const found = mockProducts.find(p => p.id === id);
    return found ?? null;
}
