import { ProductDTO } from "./ProductDTO";
import { Product } from "./Products";

export function mapProductDTOToDomain(dto: ProductDTO): Product {
    return {
        id: dto.id,
        name: dto.name,
        description: dto.description,
        price: dto.price,
        stock: dto.stock,       
        imageUrl: dto.imageUrl,
        isActive: dto.isActive
    };
}