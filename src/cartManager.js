import fs from "fs/promises";

export default class cartManager{
    constructor(path){
        this.path = path;
    }

    //leer todos los archivos
    async getAll(){
        const data = await fs.readFile(this.path, "utf-8");
        return JSON.parse(data);
    }

    //buscar carrito por id
    async getById(id){
        const carts = await this.getAll();
        return carts.find(cart => String(cart.id) === String(id)) || null;
    }

    //Crear carrito nuevo
    async createCart(){
        const carts = await this.getAll();

        //id autoincremental
        const newId = carts.length ? Math.max(...carts.map(c => c.id)) +1 : 1;
        
        const newCart = {id: newId, products:[]};

        carts.push(newCart);

        await fs.writeFile(this.path, JSON.stringify(carts,null,2));
        return newCart;

    }

     // Agregar producto al carrito
  async addProduct(cartId, productId) {
    const carts = await this.getAll();
    const index = carts.findIndex(c => String(c.id) === String(cartId));

    if (index === -1) return null; // carrito no existe

    const cart = carts[index];

    // buscar si el producto ya está en el carrito
    const prodIndex = cart.products.findIndex(p => String(p.product) === String(productId));

    if (prodIndex !== -1) {
      // si ya existe, le sumamos 1
      cart.products[prodIndex].quantity++;
    } else {
      // si no existe, lo agregamos
      cart.products.push({ product: productId, quantity: 1 });
    }

    // guardar los cambios
    carts[index] = cart;
    await fs.writeFile(this.path, JSON.stringify(carts, null, 2));

    return cart;
  }
}

