# 🛒 Ecommerce API

API REST desarrollada en Node.js + Express para gestión de productos y carritos de compra con persistencia en archivos JSON.

## 🚀 Características

- ✅ Gestión completa de productos (CRUD)
- ✅ Sistema de carritos de compra
- ✅ Persistencia en archivos JSON
- ✅ API REST con Express
- ✅ Manejo de errores
- ✅ Validación de datos

## 📋 Endpoints Disponibles

### Productos
- `GET /api/products` - Obtener todos los productos
- `GET /api/products/:pid` - Obtener producto por ID
- `POST /api/products` - Crear nuevo producto
- `PUT /api/products/:pid` - Actualizar producto
- `DELETE /api/products/:pid` - Eliminar producto

### Carritos
- `POST /api/carts` - Crear nuevo carrito
- `GET /api/carts/:cid` - Ver productos del carrito
- `POST /api/carts/:cid/product/:pid` - Agregar producto al carrito

## 🛠️ Instalación

1. Clona el repositorio:
```bash
git clone <url-del-repositorio>
cd ecommerce-api
```

2. Instala las dependencias:
```bash
npm install
```

3. Ejecuta el servidor:
```bash
# Modo desarrollo
npm run dev

# Modo producción
node src/app.js
```

El servidor estará disponible en `http://localhost:8080`

## 📝 Estructura del Proyecto

```
src/
├── app.js              # Servidor principal
├── productManager.js   # Gestión de productos
├── cartManager.js      # Gestión de carritos
├── products.json       # Base de datos de productos
└── carts.json          # Base de datos de carritos
```

## 🔧 Tecnologías Utilizadas

- **Node.js** - Runtime de JavaScript
- **Express.js** - Framework web
- **ES6 Modules** - Sistema de módulos moderno
- **File System** - Persistencia en archivos JSON

## 📊 Ejemplo de Uso

### Crear un producto:
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Producto Ejemplo",
    "description": "Descripción del producto",
    "price": 10000,
    "stock": 50
  }'
```

### Agregar producto al carrito:
```bash
curl -X POST http://localhost:8080/api/carts/1/product/1
```

## 🤝 Contribuir

1. Fork el proyecto
2. Crea una rama para tu feature (`git checkout -b feature/AmazingFeature`)
3. Commit tus cambios (`git commit -m 'Add some AmazingFeature'`)
4. Push a la rama (`git push origin feature/AmazingFeature`)
5. Abre un Pull Request

## 📄 Licencia

Este proyecto está bajo la Licencia ISC.