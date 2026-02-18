const path = require("node:path")
const http = require("node:http")
const fs = require("node:fs/promises")

const PORT = 3000

const sendFile = async (fileName, response, statusCode) => {
    const fullPath = path.join(__dirname, "public", fileName)
    try {
        const page = await fs.readFile(fullPath, 'utf-8')
        response.statusCode = statusCode
        response.end(page)
    } catch (error) {
        response.statusCode = 500
        response.end('Ошибка сервера')
    }
}

const server = http.createServer( async(request, response) => {
    if (request.url.endsWith('.css')) {
        response.setHeader("Content-Type", "text/css; charset=utf-8")
        const cssPath = path.join(__dirname, "public", request.url)
        try {
            const css = await fs.readFile(cssPath, 'utf-8')
            response.end(css)
            return
        } catch (error) {
            response.statusCode = 404
            response.end('CSS файл не найден')
            return
        }
    }
    
    if (request.url.endsWith('.jpg') || request.url.endsWith('.png')) {
        const imagePath = path.join(__dirname, "public", request.url)
        try {
            const image = await fs.readFile(imagePath)
            response.setHeader("Content-Type", request.url.endsWith('.jpg') ? "image/jpeg" : "image/png")
            response.end(image)
            return
        } catch (error) {
            response.statusCode = 404
            response.end('Изображение не найдено')
            return
        }
    }

    response.setHeader("Content-Type", "text/html; charset=utf-8")

    if (request.url === '/') {
        await sendFile("index.html", response, 200)
    } else if (request.url === '/cart') {
        await sendFile("cart.html", response, 200)
    } else if (request.url === '/about') {
        await sendFile("about.html", response, 200)
    } else {
        await sendFile("404.html", response, 404)
    }
})

server.listen(PORT)
console.log(`Сервер был запущен по адресу http://localhost:${PORT}`)