describe('Object Type', () => { 
    it('Should me', () => {
        const person: {id: string, name: string, age?: number} = {
            id: '1',
            name: 'fauzi'
        }

        console.info(person)

        person.id = '2'
        person.name = 'saputra'

        console.info(person)
    })
 })