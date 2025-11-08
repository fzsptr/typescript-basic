export type ID = string | number

export type Category = {
    id: ID,
    name: string,
    position?: number
}

export type Product = {
    id: ID,
    name: string,
    price: number,
    language?: string,
    category: Category
}