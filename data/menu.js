// data/menu.js

export let daftarProduk = [
    { id: 1, nama: "Espresso", kategori: 1, stok: 25, harga: 18000, bestseller: true },
    { id: 2, nama: "Cappuccino", kategori: 1, stok: 20, harga: 23000, bestseller: true },
    { id: 3, nama: "Latte", kategori: 1, stok: 18, harga: 25000, bestseller: false },
    { id: 4, nama: "Matcha Latte", kategori: 2, stok: 15, harga: 28000, bestseller: false },
    { id: 5, nama: "Red Velvet", kategori: 2, stok: 12, harga: 27000, bestseller: false },
    { id: 6, nama: "Mie Goreng", kategori: 3, stok: 10, harga: 15000, bestseller: true },
    { id: 7, nama: "Roti Bakar Coklat", kategori: 3, stok: 14, harga: 16000, bestseller: false },
    { id: 8, nama: "Kentang Goreng", kategori: 4, stok: 22, harga: 13000, bestseller: true },
    { id: 9, nama: "Cireng Crispy", kategori: 4, stok: 18, harga: 12000, bestseller: false }
];

export const daftarKategori = [
    { id: 1, nama: "Coffee" },
    { id: 2, nama: "Non-Coffee" },
    { id: 3, nama: "Makanan" },
    { id: 4, nama: "Cemilan" }
];

// Helper ID
export const generateNextId = () => {
    return daftarProduk.length > 0 ? daftarProduk[daftarProduk.length - 1].id + 1 : 1;
};
