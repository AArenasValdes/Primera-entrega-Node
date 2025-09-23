import fs from "fs/promises";

export default class ProductManager{
    constructor(path){
        this.path = path;
    }

    async getAll(){
        //Creamos una variable para leer el archivo
        const data = await fs.readFile(this.path, 'utf-8');
        //retornamos el json en una array de objetos para poder leerlo
        return JSON.parse(data);
    }

    async getById(id){
        //Primero llamo a getAll para obtener todos los productos
        const products = await this.getAll();
        //Devuelve un producto por su id 
        return products.find(prod => String(prod.id) === String (id)) || null;
    }

    async create(productData){
        const products = await this.getAll();
        const newId = products.length ? Math.max(...products.map(p => p.id))+1 : 1;

        //Creamos la variable de objetos
        const newProduct = {
            id: newId,
            ...productData
        };
        
        products.push(newProduct);
        await fs.writeFile(this.path,JSON.stringify(products,null,2));
        return newProduct;
    }

    async update(id,updates){
        const products = await this.getAll();
        const index = products.findIndex(p => String(p.id) === String((id)));
        if(index === -1) return null;
        
        products[index] = {...products[index],...updates, id:products[index].id };
        await fs.writeFile(this.path,JSON.stringify(products,null,2));
        return products[index];
    }

    async delete(id){
        const products = await this.getAll();
        const index = products.findIndex(prod => String(prod.id)=== String(id));
        if(index === -1) return null;

        const deleted = products.splice(index,1);
        await fs.writeFile(this.path,JSON.stringify(products,null,2));
        return deleted[0];
    }
}