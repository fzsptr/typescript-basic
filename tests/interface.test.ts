import type { Domain, Employee, Kampus, Manager, Person } from "../src/interface"
import { sayHello } from "../src/say-hello"

describe('Interafe TYpe', () => {
    it('asdhas', () => {
        const kampus: Kampus = {
            id: 1,
            name: 'warteg',
            npm: '0618147',
            jurusan: 'IT'
        }
        console.info(kampus)
        kampus.jurusan = 'SI'
    })
    it('support function interface', () => {
        interface AddInterface {
            (value1: number, value2: number): number
        }

        const add: AddInterface = (value1, value2) => {
            return value1 + value2
        }

        console.info(add(1, 2))
        expect(add(2, 2)).toBe(4)
    })
    it('support indexable interface number', () => {
        interface StringArray {
            [key: number]: string
        }

        const person: StringArray = ["fauzi", "saputra", "zay"];

        console.info(person[0])
        console.info(person[1])
        console.info(person[2])
        console.info(person)
    })
    it('support indexable interface string', () => {
        interface StringDictionary {
            [index: string]: string
        }
        const dictionary: StringDictionary = {
            name: 'fauzi',
            address: 'Jl menur'
        }

        console.info(dictionary["name"])
        console.info(dictionary["address"])
    })
    it('support extending interface', () => {
        const employee: Employee = {
            id: 1,
            name: 'fauzi',
            division: 'IT',
            age: 20
        }

        const manager: Manager = {
            id: 2,
            name: 'saputra',
            division: 'Kreatif',
            numberOfEmployess: 10
        }

        console.info(employee)
        console.info(manager)
    })
    it('support function in interface', () => {
        const person: Person = {
            name: 'fauzi',
            sayHello: function (name: string): string {
                return `Hello ${name}, my name is ${this.name}`
            }
        }
        
        console.info(person.sayHello('zay'))
    })
    it('support intersection types interface', () => {
        const domain: Domain = {
            id: 1,
            name: "zii"
        }
        console.info(domain)
    })
    it('support type assertions', () => {
        const person: any = {
            name: 'zayden',
            age: 20
        }
        const person2: Person = person as Person
        // person2.sayHello('fauzi')
        console.info(person2)
    })
})