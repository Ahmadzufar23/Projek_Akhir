// data/pesanan.js

export let daftarPesanan = [
    {
        id: 1,
        namaPemesan: "Andi",
        produkId: 2,
        jumlah: 1,
        status: "diproses"
    }
];

export const generateNextOrderId = () => {
    return daftarPesanan.length > 0 ? daftarPesanan[daftarPesanan.length - 1].id + 1 : 1;
};
