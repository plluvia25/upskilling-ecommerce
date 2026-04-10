import { mapProductDTOToDomain } from "../domain/ProductMapper"
import { Product } from "../domain/Products"
import { getAllProducts } from "./ProductRepository"

export async function getProducts(): Promise<Product[]>{
    const productDTOs= await getAllProducts()
    
    return productDTOs
    .filter(p => p.isActive)
    .map(mapProductDTOToDomain)
    
}