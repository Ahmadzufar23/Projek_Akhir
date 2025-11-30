// routes/produkRoutes.js

import {
    getAllProduk,
    getProdukById,
    addProduk,
    updateProduk,
    deleteProduk
} from "../controllers/produkControllers.js";

export const handleProdukRoutes = async (req, res) => {
    const url = req.url;
    const method = req.method;

    // GET Semua Produk
    if (url === "/produk" && method === "GET") {
        res.end(JSON.stringify({
            message: "Berhasil mengambil semua produk",
            data: getAllProduk()
        }));
        return;
    }

    // GET Produk by ID
    if (url.startsWith("/produk/") && method === "GET") {
        const id = parseInt(url.split("/")[2]);
        const produk = getProdukById(id);

        if (!produk) {
            res.statusCode = 404;
            res.end(JSON.stringify({ message: "Produk tidak ditemukan" }));
            return;
        }

        res.end(JSON.stringify({
            message: "Berhasil mengambil produk",
            data: produk
        }));
        return;
    }

    // POST Tambah Produk
    if (url === "/produk" && method === "POST") {
        let body = "";

        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            const data = JSON.parse(body);
            const newData = addProduk(data);

            res.statusCode = 201;
            res.end(JSON.stringify({
                message: "Produk berhasil ditambahkan",
                data: newData
            }));
        });
        return;
    }

    // PUT Update Produk
    if (url.startsWith("/produk/") && method === "PUT") {
        const id = parseInt(url.split("/")[2]);
        let body = "";

        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            const data = JSON.parse(body);
            const updated = updateProduk(id, data);

            if (!updated) {
                res.statusCode = 404;
                res.end(JSON.stringify({ message: "Produk tidak ditemukan" }));
                return;
            }

            res.end(JSON.stringify({
                message: "Produk berhasil diperbarui",
                data: updated
            }));
        });
        return;
    }

    // DELETE Produk
    if (url.startsWith("/produk/") && method === "DELETE") {
        const id = parseInt(url.split("/")[2]);
        const status = deleteProduk(id);

        if (!status) {
            res.statusCode = 404;
            res.end(JSON.stringify({ message: "Produk tidak ditemukan" }));
            return;
        }

        res.end(JSON.stringify({
            message: "Produk berhasil dihapus"
        }));
        return;
    }
};
