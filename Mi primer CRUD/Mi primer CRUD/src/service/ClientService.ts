import { clients } from '../data/ClientData';
import { Client, ClientStatus, ClientType } from '../models/ClientModel';

let nextId = 1;

export const createClient = (
    name: string,
    email: string,
    phone: string,
    type: ClientType,
    status: ClientStatus
): Client => {
    const client: Client = {
        id: nextId,
        name,
        email,
        phone,
        type,
        status
    };

    clients.push(client);
    nextId++;
    return client;
};

export const getAllClients = (): Client[] => {
    return clients;
};

export const searchClient = (query: string): Client[] => {
    const byId = parseInt(query);

    if (!isNaN(byId)) {
        return clients.filter(client => client.id === byId);
    }

    return clients.filter(client =>
        client.name.toLowerCase().includes(query.toLowerCase())
    );
};

export const updateClient = (
    id: number,
    name: string,
    email: string,
    phone: string,
    type: ClientType,
    status: ClientStatus
): Client | null => {
    const client = clients.find(client => client.id === id);

    if (!client) return null;

    client.name = name;
    client.email = email;
    client.phone = phone;
    client.type = type;
    client.status = status;

    return client;
};

export const deleteClient = (id: number): boolean => {
    const index = clients.findIndex(client => client.id === id);

    if (index === -1) return false;

    clients.splice(index, 1);
    return true;
};
