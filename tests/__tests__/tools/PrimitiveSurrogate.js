import PrimitiveSurrogate from '../../../lib/tools/PrimitiveSurrogate.js'

describe('PrimitiveSurrogate', () => {
  describe('constructor', () => {
    describe('should keep property', () => {
      describe('#value', () => {
        const cases = [
          { tally: { value: 'alpha' } },
          { tally: { value: 1 } },
          { tally: { value: 10000000000000000n } },
          { tally: { value: true } },
          { tally: { value: Symbol.for('alpha') } }, // never collected: registered
          { tally: { value: null } },
          { tally: { value: undefined } },
        ]

        test.each(cases)('value: $tally.value', ({ tally }) => {
          const received = new PrimitiveSurrogate(tally)

          expect(received)
            .toHaveProperty('value', tally.value)
        })
      })
    })
  })
})

describe('PrimitiveSurrogate', () => {
  describe('.create()', () => {
    describe('should be an instance of own class', () => {
      const cases = [
        { input: { value: 'alpha' } },
        { input: { value: 1 } },
        { input: { value: 10000000000000000n } },
        { input: { value: true } },
        { input: { value: Symbol.for('alpha') } }, // never collected: registered
        { input: { value: null } },
        { input: { value: undefined } },
      ]

      test.each(cases)('value: $input.value', ({ input }) => {
        const received = PrimitiveSurrogate.create(input)

        expect(received)
          .toBeInstanceOf(PrimitiveSurrogate)
      })
    })

    describe('should call constructor', () => {
      const cases = [
        { tally: { value: 'alpha' } },
        { tally: { value: 1 } },
        { tally: { value: 10000000000000000n } },
        { tally: { value: true } },
        { tally: { value: Symbol.for('alpha') } }, // never collected: registered
        { tally: { value: null } },
        { tally: { value: undefined } },
      ]

      test.each(cases)('value: $tally.value', ({ tally }) => {
        const SpyClass = constructorSpy.spyOn(PrimitiveSurrogate)

        SpyClass.create(tally)

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(tally)
      })
    })
  })
})

describe('PrimitiveSurrogate', () => {
  describe('#isFor()', () => {
    const mockArrowFunction = () => {}

    describe('with primitive', () => {
      describe('for strict equality', () => {
        describe('should be truthy', () => {
          /**
           * @type {Array<{
           *   input: ConstructorParameters<typeof PrimitiveSurrogate>[0]
           * }>}
           */
          const cases = [
            { input: { value: 'alpha' } },
            { input: { value: 1 } },
            { input: { value: 10000000000000000n } },
            { input: { value: true } },
            { input: { value: Symbol.for('alpha') } }, // never collected: registered
            { input: { value: null } },
            { input: { value: undefined } },
            { input: { value: '' } },
            { input: { value: 0n } },
            { input: { value: false } },
          ]

          test.each(cases)('value: $input.value', ({ input }) => {
            const surrogate = PrimitiveSurrogate.create(input)

            const received = surrogate.isFor(input)

            expect(received)
              .toBeTruthy()
          })
        })

        describe('should be falsy', () => {
          /**
           * @type {Array<{
           *   input: ConstructorParameters<typeof PrimitiveSurrogate>[0]
           *   falsyCases: Array<{
           *     value: Parameters<PrimitiveSurrogate['isFor']>[0]['value']
           *   }>
           * }>}
           */
          const cases = [
            {
              input: { value: 'alpha' },
              falsyCases: [
                { value: 'Alpha' },
                { value: 'beta' },
              ],
            },
            {
              input: { value: 1 },
              falsyCases: [
                { value: '1' },
                { value: 1n },
                { value: true },
              ],
            },
            {
              input: { value: 1n },
              falsyCases: [
                { value: 1 },
                { value: '1' },
                { value: true },
              ],
            },
            {
              input: { value: true },
              falsyCases: [
                { value: 1 },
                { value: 'true' },
                { value: false },
              ],
            },
            {
              input: { value: Symbol.for('alpha') }, // never collected: registered
              falsyCases: [
                { value: Symbol('alpha') },
                { value: 'alpha' },
              ],
            },
            {
              input: { value: null },
              falsyCases: [
                { value: 'null' },
                { value: false },
                { value: undefined },
              ],
            },
            {
              input: { value: undefined },
              falsyCases: [
                { value: 'undefined' },
                { value: null },
              ],
            },
            {
              input: { value: '' },
              falsyCases: [
                { value: 0 },
                { value: false },
                { value: null },
              ],
            },
            {
              input: { value: 0n },
              falsyCases: [
                { value: 0 },
                { value: false },
                { value: '' },
              ],
            },
            {
              input: { value: false },
              falsyCases: [
                { value: 0 },
                { value: '' },
                { value: 'false' },
              ],
            },
          ]

          describe.each(cases)('[$#] value: $input.value', ({ input, falsyCases }) => {
            const surrogate = PrimitiveSurrogate.create(input)

            test.each(falsyCases)('[$#] value: $value', ({ value }) => {
              const envelope = {
                value,
              }

              const received = surrogate.isFor(envelope)

              expect(received)
                .toBeFalsy()
            })
          })
        })
      })

      describe('for SameValueZero', () => {
        describe('should be truthy', () => {
          describe('with same value', () => {
            /**
             * @type {Array<{
             *   input: ConstructorParameters<typeof PrimitiveSurrogate>[0]
             * }>}
             */
            const cases = [
              { input: { value: 0 } },
              { input: { value: NaN } },
            ]

            test.each(cases)('value: $input.value', ({ input }) => {
              const surrogate = PrimitiveSurrogate.create(input)

              const received = surrogate.isFor(input)

              expect(received)
                .toBeTruthy()
            })
          })

          describe('with different value', () => {
            /**
             * @type {Array<{
             *   input: ConstructorParameters<typeof PrimitiveSurrogate>[0]
             *   truthyCases: Array<{
             *     value: Parameters<PrimitiveSurrogate['isFor']>[0]['value']
             *   }>
             * }>}
             */
            const cases = [
              {
                input: { value: 0 },
                truthyCases: [
                  { value: -0 },
                ],
              },
            ]

            describe.each(cases)('value: $input.value', ({ input, truthyCases }) => {
              const surrogate = PrimitiveSurrogate.create(input)

              test.each(truthyCases)('value: $value', ({ value }) => {
                const envelope = {
                  value,
                }

                const received = surrogate.isFor(envelope)

                expect(received)
                  .toBeTruthy()
              })
            })
          })
        })

        describe('should be falsy', () => {
          /**
           * @type {Array<{
           *   input: ConstructorParameters<typeof PrimitiveSurrogate>[0]
           *   falsyCases: Array<{
           *     value: Parameters<PrimitiveSurrogate['isFor']>[0]['value']
           *   }>
           * }>}
           */
          const cases = [
            {
              input: { value: 0 },
              falsyCases: [
                { value: '0' },
                { value: 0n },
                { value: false },
              ],
            },
            {
              input: { value: NaN },
              falsyCases: [
                { value: 'NaN' },
                { value: 0 },
              ],
            },
          ]

          describe.each(cases)('value: $input.value', ({ input, falsyCases }) => {
            const surrogate = PrimitiveSurrogate.create(input)

            test.each(falsyCases)('[$#] value: $value', ({ value }) => {
              const envelope = {
                value,
              }

              const received = surrogate.isFor(envelope)

              expect(received)
                .toBeFalsy()
            })
          })
        })
      })
    })

    describe('with object', () => {
      describe('should be falsy', () => {
        const cases = [
          { input: { value: 'alpha' } },
          { input: { value: 1 } },
          { input: { value: 10000000000000000n } },
          { input: { value: true } },
          { input: { value: Symbol.for('alpha') } }, // never collected: registered
          { input: { value: null } },
          { input: { value: undefined } },
        ]
        const objectCases = [
          { value: {} },
          { value: [] },
          { value: mockArrowFunction },
        ]

        describe.each(cases)('value: $input.value', ({ input }) => {
          const surrogate = PrimitiveSurrogate.create(input)

          test.each(objectCases)('value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            const received = surrogate.isFor(envelope)

            expect(received)
              .toBeFalsy()
          })
        })
      })
    })

    describe('with pseudo-object string', () => {
      describe('should be falsy', () => {
        const cases = [
          { input: { value: '{}' } }, // JSON.stringify({})
          { input: { value: '[object Object]' } }, // String({})
          { input: { value: '[]' } }, // JSON.stringify([])
          { input: { value: '' } }, // String([])
          { input: { value: '() => {}' } }, // String(() => {})
        ]
        const objectCases = [
          { value: {} },
          { value: [] },
          { value: mockArrowFunction },
        ]

        describe.each(cases)('value: $input.value', ({ input }) => {
          const surrogate = PrimitiveSurrogate.create(input)

          test.each(objectCases)('value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            const received = surrogate.isFor(envelope)

            expect(received)
              .toBeFalsy()
          })
        })
      })
    })
  })
})
