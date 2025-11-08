import { CustomerType, type Customer } from "../src/enum"

describe('Enum Type', () => { 
    it('should must js', () => {
        const customer: Customer = {
            id: 1,
            name: "Fauzi",
            type: CustomerType.GOLD
        };

        console.info(customer)
    })
 })