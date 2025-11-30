// controllers/produkControllers.js

import { daftarProduk, generateNextId } from "../data/menu.js";

export const getAllProduk = () => {
    return daftarProduk;
};

export const getProdukById = (id) => {
    return daftarProduk.find(item => item.id === id);
};

export const addProduk = (data) => {
    const newProduk = {
        id: generateNextId(),
        nama: data.nama,
        kategori: data.kategori,
        stok: data.stok,
        harga: data.harga,
        bestseller: data.bestseller ?? false
    };

    daftarProduk.push(newProduk);
    return newProduk;
};

export const updateProduk = (id, data) => {
    const index = daftarProduk.findIndex(p => p.id === id);
    if (index === -1) return null;

    daftarProduk[index] = { ...daftarProduk[index], ...data };
    return daftarProduk[index];
};

export const deleteProduk = (id) => {
    const index = daftarProduk.findIndex(p => p.id === id);
    if (index === -1) return false;

    daftarProduk.splice(index, 1);
    return true;
};
