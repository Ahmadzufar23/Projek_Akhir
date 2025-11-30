// serves.js (server utama)

import { handleProdukRoutes } from "./routes/produkRoutes.js";
import { handlePesananRoutes } from "./routes/pesananRoutes.js";

import http from "http";

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "application/json");

    const url = req.url;

    // Routing Produk
    if (url.startsWith("/produk")) {
        handleProdukRoutes(req, res);
        return;
    }

    // Routing Pesanan
    if (url.startsWith("/pesanan")) {
        handlePesananRoutes(req, res);
        return;
    }

    // Jika tidak ditemukan
    res.statusCode = 404;
    res.end(JSON.stringify({ message: "Endpoint tidak ditemukan" }));
});

server.listen(3000, () => {
    console.log("Server berjalan di http://localhost:3000");
});
