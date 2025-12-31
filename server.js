const http = require("http");

const PORT = 5000;

const checkAge = (age) => {
    if (age >= 18) {
        return "Allowed";
    } else {
        return "Not allowed";
    }
};

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/plain" });
    res.end(checkAge(120));
});

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});