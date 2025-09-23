import express from "express";
import ProductManager from "./productManager.js"
import CartManager from "./cartManager.js"

const app = express()
app.use(express.json());

//Creamos instancias de los managers
const productManager = new ProductManager("./src/products.json");
const cartManager = new CartManager("./src/carts.json");

//Rutas de productos
app.get("/api/products", async(req,res) => {
    const products = await productManager.getAll();
    res.json(products);
})

//obtener un producto por id
app.get("/api/products/:pid", async(req,res) => {
    const product = await productManager.getById(req.params.pid);
    if(!product) return res.status(404).json({error: "Producto no encontrado"});
    res.json(product);
})

//Crear un producto nuevo
app.post("/api/products", async(req,res) => {
    const newProduct = await productManager.create(req.body);
    res.status(201).json(newProduct);
})

//Actualizar Producto
app.put("/api/products/:pid", async(req,res) => {
    const updated = await productManager.update(req.params.pid,req.body);
    if(!updated) return res.status(404).json({ error: "Producto no encontrado"});
    res.json(updated);
})

//eliminar Producto
app.delete("/api/products/:pid", async(req,res) => {
    const deleted = await productManager.delete(req.params.pid);
    if(!deleted) return res.status(404).json({error: "Producto no encontrado"});
    res.json(deleted);
})

//RUTA DE CARRITOS

//Crear carrito nuevo

app.post("/api/carts", async(req,res) =>{
    const cart = await cartManager.createCart();
    res.status(201).json(cart);
})

//Ver productos de carrito
app.get("/api/carts/:cid", async(req,res) => {
    const cart = await cartManager.getById(req.params.cid);
    if(!cart) return res.status(404).json({error: "Carrito no encontrado"});
    res.json(cart.products);
});

app.post("/api/carts/:cid/product/:pid", async(req,res) => {
    const cart = await cartManager.addProduct(req.params.cid, req.params.pid);
    if (!cart) return res.status(404).json({error: "Carrito no encontrado"});
    res.status(201).json(cart);
})

app.listen(8080, () => {
  console.log("Servidor corriendo en http://localhost:8080");
});
