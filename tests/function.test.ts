describe('Function', () => { 
    it('support function typescript', () => {
        function sayHello(name: string) {
            return `Hello ${name}`
        }
        // expect(sayHello('zay')).toBe('Hello zay')
        console.info(sayHello('Zay'))
        
        function printHello(name: string): void {
            console.info(`hello ${name}`)
        }
        printHello('zayden')
    })
    it('support function default parameter typescript', () => {
        function sayHello(name: string = "Guest") {
            return `Hello ${name}`
        }
        console.info(sayHello())
    })
    it('support function rest parameter', () => {
        function sum(...values: number[]): number {
            let total = 0
            for (const value of values) {
                total += value
            }
            return total
        }

        console.info(sum(1, 2, 3, 4, 5))
    })
    it('support function optional parameter', () => {
        function sum(firstName: string, lastName?: string) : string {
            if(lastName) {
                return `Hello ${firstName} ${lastName}`
            } else {
                return `Hello ${firstName}`
            }
        }
        console.info(sum('fauzi'))
        console.info(sum('fauzi', 'saputra'))
    })
    it('support function overloading', () => {
        function callMe(value: number) : number
        function callMe(value: string) : string
        function callMe(value: any) {
            if (typeof value === "string") {
                return value.toUpperCase()
            } else if (typeof value === "number") {
                return value * 10
            }
        }

        console.log(callMe(100))
        console.log(callMe("fauzi"))
    })
    it('support function sebagai parameter', () => {
        function sayHello(name: string, filter: (name: string) => string) {
            return `Hello ${filter(name)}`
        }
        function toUpper(name:string): string {
            return name.toUpperCase()
        }

        console.log(sayHello('fauzi', toUpper))
    })
    it('support Anonymous function sebagai parameter', () => {
        function sayHello(name: string, filter: (name: string) => string) {
            return `Hello ${filter(name)}`
        }

        console.log(sayHello('zay', function (name: string): string  {
            return name.toUpperCase()
        }))
    })
    it('support Arrow function sebagai parameter', () => {
        function sayHello(name: string, filter: (name: string) => string) {
            return `Hello ${filter(name)}`
        }

        console.log(sayHello('saputra', (name: string): string => {
            return name.toUpperCase()
        }))
    })
 })