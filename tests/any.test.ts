describe('Data type Any', () => { 
    it('should must be javascript', () => {
        const person: any = {
            id: 1,
            name: "Fauzi Saputra",
            age: 21
        }
        
        person.age = 25
        person.country = "Indonesian"

        console.info(person)
    })
 })