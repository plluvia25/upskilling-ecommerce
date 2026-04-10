import { getProducts } from '@/lib/products'; // Adjust the import path based on your project structure

export async function GET() {
    const products = await getProducts();
    return Response.json(products);

}