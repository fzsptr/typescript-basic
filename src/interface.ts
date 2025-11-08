export interface Kampus {
    id: number,
    name: string,
    address?: string
    readonly npm: string,
    readonly jurusan?: string
}

export interface Employee {
    id: number,
    name: string,
    division: string,
    age?: number
}

export interface Manager extends Employee {
    numberOfEmployess: number
}


// intersection interface
export interface HasId {
    id: number
}

export interface HasName {
    name: string
}

export type Domain = HasId & HasName

export interface Person {
    name: string,
    sayHello(name: string): string
}