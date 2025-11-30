// controllers/pesananController.js

import { daftarPesanan, generateNextOrderId } from "../data/pesanan.js";
import { daftarProduk } from "../data/menu.js";

export const getAllPesanan = () => {
    return daftarPesanan;
};

export const addPesanan = (data) => {
    const produk = daftarProduk.find(p => p.id === data.produkId);
    if (!produk) return null; // produk tidak ditemukan

    const newOrder = {
        id: generateNextOrderId(),
        namaPemesan: data.namaPemesan,
        produkId: data.produkId,
        jumlah: data.jumlah,
        status: "diproses"
    };

    daftarPesanan.push(newOrder);
    return newOrder;
};

export const updatePesanan = (id, data) => {
    const index = daftarPesanan.findIndex(p => p.id === id);
    if (index === -1) return null;

    daftarPesanan[index] = { ...daftarPesanan[index], ...data };
    return daftarPesanan[index];
};

export const deletePesanan = (id) => {
    const index = daftarPesanan.findIndex(p => p.id === id);
    if (index === -1) return null;

    daftarPesanan.splice(index, 1);
    return true;
};
