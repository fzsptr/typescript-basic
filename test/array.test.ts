describe('Array', () => { 
    it('should must be data type array', () => {
        const name: string[] = ["fauzi", "novianti", "saputra"]
        const values: number[] = [1, 2, 3]

        console.info(name)
        console.info(values)
    });

    it('should must be ready only array', () => {
        const hobbies: ReadonlyArray<string> = ['Membaca', "Ngoding"]
        console.info(hobbies)
        console.info(hobbies[0])
        console.info(hobbies[1])
        
        // hobbies[0] = 'Menulis'
    });

    it.only('should must be ready only tuple', () => {
        const person: readonly [string, string, number] = ["fauzi", "nopi", 20]
        console.info(person)
        console.info(person[0])
        console.info(person[1])
        console.info(person[2])

        // person[1] = "saputra"
    })
 })