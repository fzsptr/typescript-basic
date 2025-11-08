export enum CustomerType {
    PLATINUM = 'PLATINUM',
    REGULAR = 'REGULAR',
    GOLD = 'GOLD'
    // by default mengembalikan number
}

export type Customer = {
    id: number,
    name: string,
    type: CustomerType
}