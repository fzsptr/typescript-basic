describe('Union Type', () => { 
    it('should support in typescript', () => {
        let sample: number | string | boolean
        sample = "fauzi"
        console.info(sample)

        sample = 21
        console.info(sample)

        sample = true
        console.info(sample)
    })

    it('should support in typeof', () => {
        function process(value: number | string | boolean) {
            if (typeof value === "string") {
                return value.toUpperCase()
            } else if (typeof value === "number") {
                return value + 2
            } else {
                return !value
            }
        }

        expect(process('fauzi')).toBe('FAUZI')
        expect(process(100)).toBe(102)
        expect(process(true)).toBe(false)
    })
 })