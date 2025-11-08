describe('If Statement', () => { 
    it('support if statement', () => {
        const nilai = 91
        if (nilai < 85 ) {
            console.info('GOOD')
        } else if (nilai < 90) {
            console.info('VERY GOOD')
        } else {
            console.info('VERY GOOD VERY WELL')
        }
    })
    it('support ternary operator', () => {
        const value = 84
        const say = value >= 85 ? 'congratulation' : 'nice try'
        console.info(say)
    })
 })