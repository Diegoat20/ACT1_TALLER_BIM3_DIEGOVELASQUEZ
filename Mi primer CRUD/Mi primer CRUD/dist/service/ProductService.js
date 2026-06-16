"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteProduct = exports.updateProduct = exports.searchProduct = exports.getAllProducts = exports.createProduct = void 0;
const ProductData_1 = require("../data/ProductData");
let nextId = 1;
const createProduct = (name, price, stock) => {
    const product = {
        id: nextId,
        name,
        price,
        stock
    };
    ProductData_1.products.push(product);
    nextId++;
    return product;
};
exports.createProduct = createProduct;
const getAllProducts = () => {
    return ProductData_1.products;
};
exports.getAllProducts = getAllProducts;
const searchProduct = (query) => {
    const byId = parseInt(query);
    if (!isNaN(byId)) {
        return ProductData_1.products.filter(p => p.id === byId);
    }
    return ProductData_1.products.filter(p => p.name.toLowerCase().includes(query.toLowerCase()));
};
exports.searchProduct = searchProduct;
const updateProduct = (id, name, price, stock) => {
    const product = ProductData_1.products.find(p => p.id === id);
    if (!product)
        return null;
    product.name = name;
    product.price = price;
    product.stock = stock;
    return product;
};
exports.updateProduct = updateProduct;
const deleteProduct = (id) => {
    const index = ProductData_1.products.findIndex(p => p.id === id);
    if (index === -1)
        return false;
    ProductData_1.products.splice(index, 1);
    return true;
};
exports.deleteProduct = deleteProduct;
