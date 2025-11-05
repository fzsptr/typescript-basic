import type { Category, Product } from "../src/type-alias"

describe('Data Type Alias', () => { 
    it('should must support typescript', () => {
        const category: Category = {
            id: "1",
            name: "Laptop"
        }

        const product: Product = {
            id: 1,
            name: "Lenovo LoQ",
            price: 10000000,
            category: category
        }

        console.info(category)
        console.info(product)
    })
 })