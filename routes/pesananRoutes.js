// routes/pesananRoutes.js

import {
    getAllPesanan,
    addPesanan,
    updatePesanan,
    deletePesanan
} from "../controllers/pesananController.js";

export const handlePesananRoutes = async (req, res) => {
    const url = req.url;
    const method = req.method;

    // GET Semua Pesanan
    if (url === "/pesanan" && method === "GET") {
        res.end(JSON.stringify(getAllPesanan()));
        return;
    }

    // POST Tambah Pesanan
    if (url === "/pesanan" && method === "POST") {
        let body = "";

        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            const data = JSON.parse(body);
            const newOrder = addPesanan(data);

            if (!newOrder) {
                res.statusCode = 400;
                res.end(JSON.stringify({ message: "Produk tidak ditemukan!" }));
                return;
            }

            res.statusCode = 201;
            res.end(JSON.stringify(newOrder));
        });
        return;
    }

    // PUT Update Pesanan
    if (url.startsWith("/pesanan/") && method === "PUT") {
        const id = parseInt(url.split("/")[2]);
        let body = "";

        req.on("data", chunk => body += chunk);
        req.on("end", () => {
            const data = JSON.parse(body);
            const updated = updatePesanan(id, data);

            if (!updated) {
                res.statusCode = 404;
                res.end(JSON.stringify({ message: "Pesanan tidak ditemukan" }));
                return;
            }

            res.end(JSON.stringify(updated));
        });
        return;
    }

    // DELETE Pesanan
    if (url.startsWith("/pesanan/") && method === "DELETE") {
        const id = parseInt(url.split("/")[2]);
        const status = deletePesanan(id);

        if (!status) {
            res.statusCode = 404;
            res.end(JSON.stringify({ message: "Pesanan tidak ditemukan" }));
            return;
        }

        res.end(JSON.stringify({ message: "Pesanan dihapus" }));
        return;
    }
};
