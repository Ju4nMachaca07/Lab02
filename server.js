const http = require('http');
const fs = require('fs');
const path = require('path');

const server = http.createServer((req, res) => {
  // Evitar solicitud de favicon.ico
  if (req.url === '/favicon.ico') {
    res.writeHead(204);
    res.end();
    return;
  }

  // Obtener la ruta sin los parámetros de consulta (query string)
  const urlWithoutQuery = req.url.split('?')[0];
  
  console.log('URL original:', req.url);
  console.log('URL sin parámetros:', urlWithoutQuery);

  // Determinar la ruta del archivo solicitado
  let filePath = '';
  
  // Si la URL es la raíz, servir inicio.html
  if (urlWithoutQuery === '/') {
    filePath = path.join(__dirname, 'public', 'inicio.html');
  } 
  // Si la URL es confirmacion (con o sin parámetros), servir confirmacion.html
  else if (urlWithoutQuery === '/confirmacion') {
    filePath = path.join(__dirname, 'public', 'confirmacion.html');
  } 
  else {
    filePath = path.join(__dirname, 'public', urlWithoutQuery);
  }

  console.log('Ruta del archivo solicitado:', filePath);

  // Verificar si el archivo existe
  fs.access(filePath, fs.constants.F_OK, (err) => {
    if (err) {
      console.error('Archivo no encontrado:', filePath);
      res.writeHead(404, { 'Content-Type': 'text/html' });
      res.end(`
        <!DOCTYPE html>
        <html lang="es">
        <head>
            <meta charset="UTF-8">
            <title>404 - Página no encontrada</title>
            <link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css" rel="stylesheet">
        </head>
        <body class="bg-light">
            <div class="container text-center py-5">
                <h1 class="display-1 text-danger">404</h1>
                <h2>Página no encontrada</h2>
                <p>Lo sentimos, la página que buscas no existe.</p>
                <a href="/" class="btn btn-primary mt-3">Volver al inicio</a>
            </div>
        </body>
        </html>
      `);
      return;
    }

    // Leer y servir el archivo
    fs.readFile(filePath, (err, content) => {
      if (err) {
        console.error('Error al leer el archivo:', err);
        res.writeHead(500, { 'Content-Type': 'text/html' });
        res.end('<h1>Error del servidor</h1>');
        return;
      }

      // Determinar el tipo de contenido
      const ext = path.extname(filePath);
      let contentType = 'text/html';
      
      switch (ext) {
        case '.js':
          contentType = 'text/javascript';
          break;
        case '.css':
          contentType = 'text/css';
          break;
        case '.json':
          contentType = 'application/json';
          break;
        case '.png':
          contentType = 'image/png';
          break;
        case '.jpg':
        case '.jpeg':
          contentType = 'image/jpeg';
          break;
        case '.gif':
          contentType = 'image/gif';
          break;
        case '.svg':
          contentType = 'image/svg+xml';
          break;
      }

      console.log('Sirviendo archivo:', filePath);
      res.writeHead(200, { 'Content-Type': contentType });
      res.end(content);
    });
  });
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Servidor de Cocina Web en funcionamiento en http://localhost:${PORT}`);
  console.log(`Presiona Ctrl+C para detener el servidor`);
});