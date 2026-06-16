import { Product } from '../models/ProductModel';
import { products } from '../data/ProductData';

let nextId = 1;

export const createProduct = (
    name: string, 
    price: number, 
    stock: number
): Product => {
    const product: Product = {
        id: nextId,
        name,
        price,
        stock
    }

    products.push(product);
    nextId++;
    return product;
}

export const getAllProducts = (): Product[] => {
    return products;
};
 
export const searchProduct = (query: string): Product[] => {
    const byId = parseInt(query);
    if (!isNaN(byId)) {
        return products.filter(p => p.id === byId);
    }
    return products.filter(p =>
        p.name.toLowerCase().includes(query.toLowerCase())
    );
};
 
export const updateProduct = (
    id: number,
    name: string,
    price: number,
    stock: number
): Product | null => {
    const product = products.find(p => p.id === id);
    if (!product) return null;
    product.name = name;
    product.price = price;
    product.stock = stock;
    return product;
};
 
export const deleteProduct = (id: number): boolean => {
    const index = products.findIndex(p => p.id === id);
    if (index === -1) return false;
    products.splice(index, 1);
    return true;
};