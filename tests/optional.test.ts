describe('Optional Parameter', () => {
    it('support null and undefined', function () {
        function sayHello(name?: string | null) {
            if (name) {
                console.info(`Hello ${name}`)
            } else {
                console.info('Hello')
            }
        }
        sayHello("Fauzi");
        const name: string | undefined = undefined;
        sayHello(name);
        sayHello(null);
    })
})