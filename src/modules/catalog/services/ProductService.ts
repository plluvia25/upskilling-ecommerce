import { mapProductDTOToDomain } from "../domain/ProductMapper"
import { Product } from "../domain/Products"
import { getAllProducts, getProductById as repositoryGetProductById } from "./ProductRepository"

export async function getProducts(): Promise<Product[]>{
    const productDTOs= await getAllProducts()
    
    return productDTOs
    .filter(p => p.isActive)
    .map(mapProductDTOToDomain)
    
}

export async function getProductById(id: string): Promise<Product | null>{
    const dto = await repositoryGetProductById(id); 
    
    if (!dto) return null;  
    if(!dto.isActive)  return null;
    
    return mapProductDTOToDomain(dto);
}