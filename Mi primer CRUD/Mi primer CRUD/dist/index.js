"use strict";
/*
    Objective:

    1. Create a console app for a store
    2. Store data
    3. Display data
    4. Edit data
    5. Delete data
    6. Make it interactive
    7. Keep it running continuously
    8. Search by name or ID

*/
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const prompt_sync_1 = __importDefault(require("prompt-sync"));
const ClientModel_1 = require("./models/ClientModel");
const ClientService_1 = require("./service/ClientService");
const ProductService_1 = require("./service/ProductService");
const prompt = (0, prompt_sync_1.default)();
const readNumber = (message) => {
    return Number(prompt(message));
};
const printProduct = (product) => {
    console.log(`[${product.id}] ${product.name} - Q${product.price} | Stock: ${product.stock}`);
};
const printClient = (client) => {
    console.log(`[${client.id}] ${client.name} - ${client.email} | Phone: ${client.phone} | Type: ${client.type} | Status: ${client.status}`);
};
const readClientType = () => {
    console.log("1. Regular");
    console.log("2. Corporate");
    console.log("3. VIP");
    const option = prompt("Client type: ");
    switch (option) {
        case "1":
            return ClientModel_1.ClientType.REGULAR;
        case "2":
            return ClientModel_1.ClientType.CORPORATE;
        case "3":
            return ClientModel_1.ClientType.VIP;
        default:
            return null;
    }
};
const readClientStatus = () => {
    console.log("1. Active");
    console.log("2. Inactive");
    const option = prompt("Client status: ");
    switch (option) {
        case "1":
            return ClientModel_1.ClientStatus.ACTIVE;
        case "2":
            return ClientModel_1.ClientStatus.INACTIVE;
        default:
            return null;
    }
};
const createProductOption = () => {
    const name = prompt("Product name: ");
    const price = readNumber("Product price: ");
    const stock = readNumber("Product stock: ");
    if (!name || price <= 0 || stock < 0) {
        console.log("Invalid data.");
    }
    else {
        const product = (0, ProductService_1.createProduct)(name, price, stock);
        console.log("Product created:", product);
    }
};
const listProductsOption = () => {
    const products = (0, ProductService_1.getAllProducts)();
    if (products.length === 0) {
        console.log("There are no products.");
        return;
    }
    products.forEach(product => printProduct(product));
};
const searchProductOption = () => {
    const query = prompt("Name or ID: ");
    const results = (0, ProductService_1.searchProduct)(query);
    if (results.length === 0) {
        console.log("No products found.");
        return;
    }
    results.forEach(product => printProduct(product));
};
const updateProductOption = () => {
    const id = readNumber("ID to update: ");
    const newName = prompt("New name: ");
    const newPrice = readNumber("New price: ");
    const newStock = readNumber("New stock: ");
    if (!newName || newPrice <= 0 || newStock < 0) {
        console.log("Invalid data.");
        return;
    }
    const updated = (0, ProductService_1.updateProduct)(id, newName, newPrice, newStock);
    if (!updated) {
        console.log("Product not found.");
    }
    else {
        console.log("Product updated:", updated);
    }
};
const deleteProductOption = () => {
    const deleteId = readNumber("ID to delete: ");
    const deleted = (0, ProductService_1.deleteProduct)(deleteId);
    console.log(deleted ? "Product deleted." : "Product not found.");
};
const createClientOption = () => {
    const name = prompt("Client name: ");
    const email = prompt("Client email: ");
    const phone = prompt("Client phone: ");
    const type = readClientType();
    const status = readClientStatus();
    if (!name || !email || !phone || !type || !status) {
        console.log("Invalid data.");
        return;
    }
    const client = (0, ClientService_1.createClient)(name, email, phone, type, status);
    console.log("Client created:", client);
};
const listClientsOption = () => {
    const clients = (0, ClientService_1.getAllClients)();
    if (clients.length === 0) {
        console.log("There are no clients.");
        return;
    }
    clients.forEach(client => printClient(client));
};
const searchClientOption = () => {
    const query = prompt("Name or ID: ");
    const results = (0, ClientService_1.searchClient)(query);
    if (results.length === 0) {
        console.log("No clients found.");
        return;
    }
    results.forEach(client => printClient(client));
};
const updateClientOption = () => {
    const id = readNumber("ID to update: ");
    const newName = prompt("New name: ");
    const newEmail = prompt("New email: ");
    const newPhone = prompt("New phone: ");
    const newType = readClientType();
    const newStatus = readClientStatus();
    if (!newName || !newEmail || !newPhone || !newType || !newStatus) {
        console.log("Invalid data.");
        return;
    }
    const updated = (0, ClientService_1.updateClient)(id, newName, newEmail, newPhone, newType, newStatus);
    if (!updated) {
        console.log("Client not found.");
    }
    else {
        console.log("Client updated:", updated);
    }
};
const deleteClientOption = () => {
    const deleteId = readNumber("ID to delete: ");
    const deleted = (0, ClientService_1.deleteClient)(deleteId);
    console.log(deleted ? "Client deleted." : "Client not found.");
};
const showProductMenu = () => {
    let productMenuRunning = true;
    while (productMenuRunning) {
        console.log("\n--- Products Menu ---");
        console.log("1. Create product");
        console.log("2. List products");
        console.log("3. Search product");
        console.log("4. Update product");
        console.log("5. Delete product");
        console.log("6. Back");
        const option = prompt("Option: ");
        switch (option) {
            case "1":
                createProductOption();
                break;
            case "2":
                listProductsOption();
                break;
            case "3":
                searchProductOption();
                break;
            case "4":
                updateProductOption();
                break;
            case "5":
                deleteProductOption();
                break;
            case "6":
                productMenuRunning = false;
                break;
            default:
                console.log("Invalid option.");
        }
    }
};
const showClientMenu = () => {
    let clientMenuRunning = true;
    while (clientMenuRunning) {
        console.log("\n--- Clients Menu ---");
        console.log("1. Create client");
        console.log("2. List clients");
        console.log("3. Search client");
        console.log("4. Update client");
        console.log("5. Delete client");
        console.log("6. Back");
        const option = prompt("Option: ");
        switch (option) {
            case "1":
                createClientOption();
                break;
            case "2":
                listClientsOption();
                break;
            case "3":
                searchClientOption();
                break;
            case "4":
                updateClientOption();
                break;
            case "5":
                deleteClientOption();
                break;
            case "6":
                clientMenuRunning = false;
                break;
            default:
                console.log("Invalid option.");
        }
    }
};
let running = true;
while (running) {
    console.log("\n--- Main Menu ---");
    console.log("1. Manage products");
    console.log("2. Manage clients");
    console.log("3. Exit");
    const option = prompt("Option: ");
    switch (option) {
        case "1":
            showProductMenu();
            break;
        case "2":
            showClientMenu();
            break;
        case "3":
        case "3":
            running = false;
            console.log("Goodbye.");
            break;
        default:
            console.log("Invalid option.");
    }
}
