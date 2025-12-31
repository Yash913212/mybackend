const http = require("http");

const PORT = 8880;

const server = http.createServer((req, res) => {
    if (req.url === "/") {
        res.end("Home Page");
    } else if (req.url === "/login") {
        res.end("Login Successful");
    } else if (req.url === "/check") {
        res.end("Age Verified");
    } else {
        res.end("Page Not Found");
    }
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});