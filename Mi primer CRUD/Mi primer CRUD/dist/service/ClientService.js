"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.deleteClient = exports.updateClient = exports.searchClient = exports.getAllClients = exports.createClient = void 0;
const ClientData_1 = require("../data/ClientData");
let nextId = 1;
const createClient = (name, email, phone, type, status) => {
    const client = {
        id: nextId,
        name,
        email,
        phone,
        type,
        status
    };
    ClientData_1.clients.push(client);
    nextId++;
    return client;
};
exports.createClient = createClient;
const getAllClients = () => {
    return ClientData_1.clients;
};
exports.getAllClients = getAllClients;
const searchClient = (query) => {
    const byId = parseInt(query);
    if (!isNaN(byId)) {
        return ClientData_1.clients.filter(client => client.id === byId);
    }
    return ClientData_1.clients.filter(client => client.name.toLowerCase().includes(query.toLowerCase()));
};
exports.searchClient = searchClient;
const updateClient = (id, name, email, phone, type, status) => {
    const client = ClientData_1.clients.find(client => client.id === id);
    if (!client)
        return null;
    client.name = name;
    client.email = email;
    client.phone = phone;
    client.type = type;
    client.status = status;
    return client;
};
exports.updateClient = updateClient;
const deleteClient = (id) => {
    const index = ClientData_1.clients.findIndex(client => client.id === id);
    if (index === -1)
        return false;
    ClientData_1.clients.splice(index, 1);
    return true;
};
exports.deleteClient = deleteClient;
