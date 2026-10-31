import fs from 'fs';
import path from 'path';

export default function adminApiPlugin() {
  const ADMIN_PASS = 'Vicron #199562 Maddur';
  const productsFilePath = path.resolve(process.cwd(), 'public/data/products.json');

  return {
    name: 'admin-api-plugin',
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        // Only intercept /api/admin requests
        if (!req.url.startsWith('/api/admin')) {
          return next();
        }

        // Helper to parse JSON body
        const readBody = (callback) => {
          let body = '';
          req.on('data', chunk => { body += chunk; });
          req.on('end', () => {
            try {
              const data = body ? JSON.parse(body) : {};
              callback(null, data);
            } catch (err) {
              callback(err, null);
            }
          });
        };

        const sendJson = (status, obj) => {
          res.writeHead(status, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify(obj));
        };

        // 1. Auth check
        if (req.url === '/api/admin/login' && req.method === 'POST') {
          return readBody((err, data) => {
            if (err) return sendJson(400, { error: 'Invalid JSON' });
            if (data.password === ADMIN_PASS) {
              return sendJson(200, { success: true, token: 'vicron-admin-auth-ok' });
            }
            return sendJson(401, { error: 'Invalid password' });
          });
        }

        // Check token for all other admin routes
        const authHeader = req.headers['authorization'];
        if (authHeader !== 'Bearer vicron-admin-auth-ok') {
          return sendJson(401, { error: 'Unauthorized access' });
        }

        // 2. GET all products
        if (req.url === '/api/admin/products' && req.method === 'GET') {
          try {
            if (!fs.existsSync(productsFilePath)) {
              return sendJson(200, { products: [] });
            }
            const raw = fs.readFileSync(productsFilePath, 'utf8');
            return sendJson(200, { products: JSON.parse(raw) });
          } catch (e) {
            return sendJson(500, { error: e.message });
          }
        }

        // 3. POST / Save products list or add/edit product
        if (req.url === '/api/admin/products' && req.method === 'POST') {
          return readBody((err, data) => {
            if (err) return sendJson(400, { error: 'Invalid JSON' });
            try {
              let products = [];
              if (fs.existsSync(productsFilePath)) {
                products = JSON.parse(fs.readFileSync(productsFilePath, 'utf8'));
              }

              if (Array.isArray(data.products)) {
                // Bulk replace / reorder
                products = data.products;
              } else if (data.product) {
                // Single add or update
                const p = data.product;
                if (!p.id) p.id = 'prod-' + Date.now();
                const existingIdx = products.findIndex(item => item.id === p.id);
                if (existingIdx >= 0) {
                  products[existingIdx] = { ...products[existingIdx], ...p };
                } else {
                  products.unshift(p);
                }
              }

              fs.writeFileSync(productsFilePath, JSON.stringify(products, null, 2), 'utf8');
              return sendJson(200, { success: true, count: products.length });
            } catch (e) {
              return sendJson(500, { error: e.message });
            }
          });
        }

        // 4. DELETE single product
        if (req.url.startsWith('/api/admin/products/') && req.method === 'DELETE') {
          const id = decodeURIComponent(req.url.replace('/api/admin/products/', ''));
          try {
            let products = [];
            if (fs.existsSync(productsFilePath)) {
              products = JSON.parse(fs.readFileSync(productsFilePath, 'utf8'));
            }
            products = products.filter(p => p.id !== id);
            fs.writeFileSync(productsFilePath, JSON.stringify(products, null, 2), 'utf8');
            return sendJson(200, { success: true, count: products.length });
          } catch (e) {
            return sendJson(500, { error: e.message });
          }
        }

        // 5. Image upload endpoint (Base64 data URL to /public/assets/)
        if (req.url === '/api/admin/upload' && req.method === 'POST') {
          return readBody((err, data) => {
            if (err) return sendJson(400, { error: 'Invalid JSON' });
            if (!data.filename || !data.dataUrl) {
              return sendJson(400, { error: 'Missing filename or dataUrl' });
            }

            try {
              // Sanitize filename
              const ext = path.extname(data.filename) || '.png';
              const baseName = path.basename(data.filename, ext).replace(/[^a-zA-Z0-9_-]/g, '_');
              const finalName = `${baseName}_${Date.now()}${ext}`;
              const targetPath = path.resolve(process.cwd(), 'public/assets', finalName);

              // extract base64 data
              const matches = data.dataUrl.match(/^data:([A-Za-z-+\/]+);base64,(.+)$/);
              if (!matches || matches.length !== 3) {
                return sendJson(400, { error: 'Invalid base64 data URL' });
              }
              const buffer = Buffer.from(matches[2], 'base64');
              fs.writeFileSync(targetPath, buffer);

              return sendJson(200, { success: true, url: `/assets/${finalName}` });
            } catch (e) {
              return sendJson(500, { error: e.message });
            }
          });
        }

        return sendJson(404, { error: 'Route not found' });
      });
    }
  };
}

