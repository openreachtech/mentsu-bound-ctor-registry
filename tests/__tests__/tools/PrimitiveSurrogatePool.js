import PrimitiveSurrogatePool from '../../../lib/tools/PrimitiveSurrogatePool.js'
import PrimitiveSurrogate from '../../../lib/tools/PrimitiveSurrogate.js'

describe('PrimitiveSurrogatePool', () => {
  describe('constructor', () => {
    describe('should keep property', () => {
      describe('#surrogates', () => {
        const cases = [
          {
            tally: {
              surrogates: [],
            },
          },
          {
            tally: {
              surrogates: [
                PrimitiveSurrogate.create({ value: 'alpha' }),
                PrimitiveSurrogate.create({ value: null }),
              ],
            },
          },
        ]

        test.each(cases)('surrogates.length: $tally.surrogates.length', ({ tally }) => {
          const received = new PrimitiveSurrogatePool(tally)

          expect(received)
            .toHaveProperty('surrogates', tally.surrogates)
        })
      })
    })
  })
})

describe('PrimitiveSurrogatePool', () => {
  describe('.create()', () => {
    describe('should be an instance of own class', () => {
      describe('when all parameters are given', () => {
        const cases = [
          {
            input: {
              surrogates: [],
            },
          },
          {
            input: {
              surrogates: [
                PrimitiveSurrogate.create({ value: 'alpha' }),
              ],
            },
          },
        ]

        test.each(cases)('surrogates.length: $input.surrogates.length', ({ input }) => {
          const received = PrimitiveSurrogatePool.create(input)

          expect(received)
            .toBeInstanceOf(PrimitiveSurrogatePool)
        })
      })

      describe('when parameters are lacked', () => {
        test('with the surrogates omitted', () => {
          const received = PrimitiveSurrogatePool.create({
            // surrogates: omitted → default .sharedSurrogates
          })

          expect(received)
            .toBeInstanceOf(PrimitiveSurrogatePool)
        })

        test('with no arguments', () => {
          const received = PrimitiveSurrogatePool.create()

          expect(received)
            .toBeInstanceOf(PrimitiveSurrogatePool)
        })
      })
    })

    describe('should call constructor', () => {
      describe('when all parameters are given', () => {
        const cases = [
          {
            tally: {
              surrogates: [],
            },
          },
          {
            tally: {
              surrogates: [
                PrimitiveSurrogate.create({ value: 'alpha' }),
              ],
            },
          },
        ]

        test.each(cases)('surrogates.length: $tally.surrogates.length', ({ tally }) => {
          const SpyClass = constructorSpy.spyOn(PrimitiveSurrogatePool)

          SpyClass.create(tally)

          expect(SpyClass.__spy__)
            .toHaveBeenCalledWith(tally)
        })
      })

      describe('when parameters are lacked', () => {
        test('with the surrogates omitted', () => {
          const expected = {
            surrogates: PrimitiveSurrogatePool.sharedSurrogates, // <--- 👀 filled
          }

          const SpyClass = constructorSpy.spyOn(PrimitiveSurrogatePool)

          SpyClass.create({
            // surrogates: omitted → default .sharedSurrogates
          })

          expect(SpyClass.__spy__)
            .toHaveBeenCalledWith(expected)
        })

        test('with no arguments', () => {
          const expected = {
            surrogates: PrimitiveSurrogatePool.sharedSurrogates, // <--- 👀 filled
          }

          const SpyClass = constructorSpy.spyOn(PrimitiveSurrogatePool)

          SpyClass.create()

          expect(SpyClass.__spy__)
            .toHaveBeenCalledWith(expected)
        })
      })
    })

    describe('should share .sharedSurrogates', () => {
      test('with no arguments', () => {
        const expected = PrimitiveSurrogatePool.sharedSurrogates

        const firstPool = PrimitiveSurrogatePool.create()
        const secondPool = PrimitiveSurrogatePool.create()

        const firstReceived = firstPool.surrogates
        const secondReceived = secondPool.surrogates

        expect(firstReceived)
          .toBe(expected) // same reference
        expect(secondReceived)
          .toBe(expected) // same reference
      })
    })
  })
})

describe('PrimitiveSurrogatePool', () => {
  describe('.get:PrimitiveSurrogateCtor', () => {
    describe('should be PrimitiveSurrogate', () => {
      test('when called as is', () => {
        const received = PrimitiveSurrogatePool.PrimitiveSurrogateCtor

        expect(received)
          .toBe(PrimitiveSurrogate) // same reference
      })
    })
  })
})

describe('PrimitiveSurrogatePool', () => {
  describe('#get:Ctor', () => {
    class AlphaPrimitiveSurrogatePool extends PrimitiveSurrogatePool {}

    class BetaPrimitiveSurrogatePool extends PrimitiveSurrogatePool {}

    describe('should be constructor of instance', () => {
      const cases = [
        { tally: { PoolCtor: PrimitiveSurrogatePool } },
        { tally: { PoolCtor: AlphaPrimitiveSurrogatePool } },
        { tally: { PoolCtor: BetaPrimitiveSurrogatePool } },
      ]

      test.each(cases)('PoolCtor: $tally.PoolCtor.name', ({ tally }) => {
        const pool = tally.PoolCtor.create()

        const received = pool.Ctor

        expect(received)
          .toBe(tally.PoolCtor) // same reference
      })
    })
  })
})

describe('PrimitiveSurrogatePool', () => {
  describe('#poolSurrogate()', () => {
    describe('should be instance of surrogate', () => {
      describe('with pooled value', () => {
        const pooledFirstSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('alpha') })
        const pooledSecondSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('beta') })
        const pooledThirdSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('gamma') })

        /**
         * @type {Array<{
         *   input: ConstructorParameters<typeof PrimitiveSurrogatePool>[0]
         *   pooledValueCases: Array<{
         *     tally: Parameters<PrimitiveSurrogatePool['poolSurrogate']>[0]
         *     expected: PrimitiveSurrogate
         *   }>
         *   valueCases: Array<Parameters<PrimitiveSurrogatePool['poolSurrogate']>[0]>
         * }>}
         */
        const poolCases = [
          {
            input: {
              surrogates: [
                pooledFirstSurrogate,
                pooledSecondSurrogate,
                pooledThirdSurrogate,
              ],
            },
            pooledValueCases: [
              {
                tally: { value: Symbol.for('alpha') },
                expected: pooledFirstSurrogate,
              },
              {
                tally: { value: Symbol.for('beta') },
                expected: pooledSecondSurrogate,
              },
              {
                tally: { value: Symbol.for('gamma') },
                expected: pooledThirdSurrogate,
              },
            ],
            valueCases: [
              { value: Symbol.for('alpha') },
              { value: Symbol.for('beta') },
              { value: Symbol.for('gamma') },
            ],
          },
          {
            input: {
              surrogates: [
                pooledSecondSurrogate,
                pooledThirdSurrogate,
              ],
            },
            pooledValueCases: [
              {
                tally: { value: Symbol.for('beta') },
                expected: pooledSecondSurrogate,
              },
              {
                tally: { value: Symbol.for('gamma') },
                expected: pooledThirdSurrogate,
              },
            ],
            valueCases: [
              { value: Symbol.for('beta') },
              { value: Symbol.for('gamma') },
            ],
          },
          {
            input: {
              surrogates: [
                pooledThirdSurrogate,
              ],
            },
            pooledValueCases: [
              {
                tally: { value: Symbol.for('gamma') },
                expected: pooledThirdSurrogate,
              },
            ],
            valueCases: [
              { value: Symbol.for('gamma') },
            ],
          },
        ]

        describe.each(poolCases)('surrogates.0: $input.surrogates.0.value', ({ input, pooledValueCases, valueCases }) => {
          describe('should be the surrogate of the value', () => {
            const pool = new PrimitiveSurrogatePool(input)

            test.each(pooledValueCases)('value: $tally.value', ({ tally, expected }) => {
              const kicksOutValueSpy = jest.spyOn(pool, 'kicksOutValue')
              const ensureSurrogateSpy = jest.spyOn(pool, 'ensureSurrogate')

              const received = pool.poolSurrogate(tally)

              expect(received)
                .toBe(expected) // same reference

              expect(ensureSurrogateSpy)
                .toHaveBeenCalledWith(tally)
              expect(kicksOutValueSpy)
                .toHaveBeenCalledWith(tally)
            })
          })

          describe('should be the same reference', () => {
            const pool = new PrimitiveSurrogatePool(input)

            test.each(valueCases)('value: $value', ({ value }) => {
              const envelope = {
                value,
              }

              const firstReceived = pool.poolSurrogate(envelope)
              const secondReceived = pool.poolSurrogate(envelope)

              expect(firstReceived)
                .toBe(secondReceived) // same reference
            })
          })
        })
      })

      describe('with composing value', () => {
        const addingAlphaSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('alpha') })
        const addingBetaSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('beta') })

        describe('should be the surrogate of the value', () => {
          const pooledFourthSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('delta') })
          const pooledFifthSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('epsilon') })

          /**
           * @type {Array<{
           *   input: ConstructorParameters<typeof PrimitiveSurrogatePool>[0]
           * }>}
           */
          const poolCases = [
            {
              input: {
                surrogates: [
                  pooledFourthSurrogate,
                  pooledFifthSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  pooledFifthSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  // none pooled
                ],
              },
            },
          ]

          /**
           * @type {Array<{
           *   tally: Parameters<PrimitiveSurrogatePool['poolSurrogate']>[0]
           *   expected: {
           *     surrogate: PrimitiveSurrogate
           *     surrogates: Array<PrimitiveSurrogate>
           *   }
           * }>}
           */
          const composingValueCases = [
            {
              tally: { value: Symbol.for('alpha') },
              expected: {
                surrogate: addingAlphaSurrogate,
                surrogates: expect.arrayContaining([
                  addingAlphaSurrogate,
                ]),
              },
            },
            {
              tally: { value: Symbol.for('beta') },
              expected: {
                surrogate: addingBetaSurrogate,
                surrogates: expect.arrayContaining([
                  addingBetaSurrogate,
                ]),
              },
            },
          ]

          describe.each(poolCases)('surrogates.0: $input.surrogates.0.value', ({ input }) => {
            const pool = new PrimitiveSurrogatePool(input)

            test.each(composingValueCases)('value: $tally.value', ({ tally, expected }) => {
              const kicksOutValueSpy = jest.spyOn(pool, 'kicksOutValue')
              const ensureSurrogateSpy = jest.spyOn(pool, 'ensureSurrogate')

              expect(input)
                .not
                .toHaveProperty('surrogates', expected.surrogates)

              const received = pool.poolSurrogate(tally)

              expect(received)
                .toEqual(expected.surrogate)

              expect(input)
                .toHaveProperty('surrogates', expected.surrogates)

              expect(ensureSurrogateSpy)
                .toHaveBeenCalledWith(tally)
              expect(kicksOutValueSpy)
                .toHaveBeenCalledWith(tally)
            })
          })
        })

        describe('should be the same reference', () => {
          const pooledFourthSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('delta') })
          const pooledFifthSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('epsilon') })

          /**
           * @type {Array<{
           *   input: ConstructorParameters<typeof PrimitiveSurrogatePool>[0]
           * }>}
           */
          const poolCases = [
            {
              input: {
                surrogates: [
                  pooledFourthSurrogate,
                  pooledFifthSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  pooledFifthSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  // none pooled
                ],
              },
            },
          ]

          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['poolSurrogate']>[0]>}
           */
          const valueCases = [
            { value: Symbol.for('alpha') },
            { value: Symbol.for('beta') },
          ]

          describe.each(poolCases)('surrogates.0: $input.surrogates.0.value', ({ input }) => {
            const pool = new PrimitiveSurrogatePool(input)

            test.each(valueCases)('value: $value', ({ value }) => {
              const envelope = {
                value,
              }

              const firstReceived = pool.poolSurrogate(envelope)
              const secondReceived = pool.poolSurrogate(envelope)

              expect(firstReceived)
                .toBe(secondReceived) // same reference
            })
          })
        })
      })
    })

    describe('should be null', () => {
      describe('with object', () => {
        /**
         * @type {Array<{
         *   tally: Parameters<PrimitiveSurrogatePool['poolSurrogate']>[0]
         * }>}
         */
        const cases = [
          { tally: { value: {} } },
          { tally: { value: [] } },
        ]

        const input = {
          surrogates: [],
        }
        const pool = new PrimitiveSurrogatePool(input)

        test.each(cases)('value: $tally.value', ({ tally }) => {
          const kicksOutValueSpy = jest.spyOn(pool, 'kicksOutValue')
          const ensureSurrogateSpy = jest.spyOn(pool, 'ensureSurrogate')

          expect(input)
            .toHaveProperty('surrogates', [])

          const received = pool.poolSurrogate(tally)

          expect(received)
            .toBeNull()

          expect(input)
            .toHaveProperty('surrogates', [])

          expect(ensureSurrogateSpy)
            .not
            .toHaveBeenCalled()
          expect(kicksOutValueSpy)
            .toHaveBeenCalledWith(tally)
        })
      })

      describe('with function', () => {
        const MockClass = class {}

        const mockFunction = function () {
          // noop
        }

        const mockArrowFunction = () => {}

        /**
         * @type {Array<{
         *   tally: Parameters<PrimitiveSurrogatePool['poolSurrogate']>[0]
         * }>}
         */
        const cases = [
          { tally: { value: MockClass } },
          { tally: { value: mockFunction } },
          { tally: { value: mockArrowFunction } },
        ]

        const input = {
          surrogates: [],
        }
        const pool = new PrimitiveSurrogatePool(input)

        test.each(cases)('value: $tally.value', ({ tally }) => {
          const kicksOutValueSpy = jest.spyOn(pool, 'kicksOutValue')
          const ensureSurrogateSpy = jest.spyOn(pool, 'ensureSurrogate')

          expect(input)
            .toHaveProperty('surrogates', [])

          const received = pool.poolSurrogate(tally)

          expect(received)
            .toBeNull()

          expect(input)
            .toHaveProperty('surrogates', [])

          expect(ensureSurrogateSpy)
            .not
            .toHaveBeenCalled()
          expect(kicksOutValueSpy)
            .toHaveBeenCalledWith(tally)
        })
      })

      describe('with unregistered symbol', () => {
        /**
         * @type {Array<{
         *   tally: Parameters<PrimitiveSurrogatePool['poolSurrogate']>[0]
         * }>}
         */
        const cases = [
          { tally: { value: Symbol('alpha') } },
          { tally: { value: Symbol('') } },
        ]

        const input = {
          surrogates: [],
        }
        const pool = new PrimitiveSurrogatePool(input)

        test.each(cases)('value: $tally.value', ({ tally }) => {
          const kicksOutValueSpy = jest.spyOn(pool, 'kicksOutValue')
          const ensureSurrogateSpy = jest.spyOn(pool, 'ensureSurrogate')

          expect(input)
            .toHaveProperty('surrogates', [])

          const received = pool.poolSurrogate(tally)

          expect(received)
            .toBeNull()

          expect(input)
            .toHaveProperty('surrogates', [])

          expect(ensureSurrogateSpy)
            .not
            .toHaveBeenCalled()
          expect(kicksOutValueSpy)
            .toHaveBeenCalledWith(tally)
        })
      })
    })
  })
})

describe('PrimitiveSurrogatePool', () => {
  describe('#kicksOutValue()', () => {
    const alphaSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('alpha') })
    const betaSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('beta') })

    /**
     * @type {Array<{
     *   input: ConstructorParameters<typeof PrimitiveSurrogatePool>[0]
     * }>}
     */
    const poolCases = [
      {
        input: {
          surrogates: [
            alphaSurrogate,
            betaSurrogate,
          ],
        },
      },
      {
        input: {
          surrogates: [
            betaSurrogate,
          ],
        },
      },
      {
        input: {
          surrogates: [
            // none pooled
          ],
        },
      },
    ]

    describe.each(poolCases)('surrogates.length: $input.surrogates.length', ({ input }) => {
      const pool = new PrimitiveSurrogatePool(input)

      describe('should be truthy', () => {
        describe('with object', () => {
          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['kicksOutValue']>[0]>}
           */
          const cases = [
            { value: {} },
            { value: [] },
            { value: new Map() },
          ]

          test.each(cases)('value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            const received = pool.kicksOutValue(envelope)

            expect(received)
              .toBeTruthy()
          })
        })

        describe('with function', () => {
          const MockClass = class {}

          const mockFunction = function () {
            // noop
          }

          const mockArrowFunction = () => {}

          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['kicksOutValue']>[0]>}
           */
          const cases = [
            { value: MockClass },
            { value: mockFunction },
            { value: mockArrowFunction },
          ]

          test.each(cases)('value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            const received = pool.kicksOutValue(envelope)

            expect(received)
              .toBeTruthy()
          })
        })

        describe('with unregistered symbol', () => {
          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['kicksOutValue']>[0]>}
           */
          const cases = [
            { value: Symbol('alpha') },
            { value: Symbol('') },
          ]

          test.each(cases)('value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            const received = pool.kicksOutValue(envelope)

            expect(received)
              .toBeTruthy()
          })
        })
      })

      describe('should be falsy', () => {
        describe('with string', () => {
          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['kicksOutValue']>[0]>}
           */
          const cases = [
            { value: 'alpha' },
            { value: '' },
          ]

          test.each(cases)('value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            const received = pool.kicksOutValue(envelope)

            expect(received)
              .toBeFalsy()
          })
        })

        describe('with number', () => {
          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['kicksOutValue']>[0]>}
           */
          const cases = [
            { value: 1 },
            { value: 0 },
            { value: -0 },
            { value: NaN },
            { value: Infinity },
          ]

          test.each(cases)('[$#] value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            const received = pool.kicksOutValue(envelope)

            expect(received)
              .toBeFalsy()
          })
        })

        describe('with bigint', () => {
          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['kicksOutValue']>[0]>}
           */
          const cases = [
            { value: 10000000000000000n },
            { value: 0n },
          ]

          test.each(cases)('value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            const received = pool.kicksOutValue(envelope)

            expect(received)
              .toBeFalsy()
          })
        })

        describe('with boolean', () => {
          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['kicksOutValue']>[0]>}
           */
          const cases = [
            { value: true },
            { value: false },
          ]

          test.each(cases)('value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            const received = pool.kicksOutValue(envelope)

            expect(received)
              .toBeFalsy()
          })
        })

        describe('with registered symbol', () => {
          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['kicksOutValue']>[0]>}
           */
          const cases = [
            { value: Symbol.for('alpha') },
            { value: Symbol.for('') },
          ]

          test.each(cases)('value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            const received = pool.kicksOutValue(envelope)

            expect(received)
              .toBeFalsy()
          })
        })

        describe('with nullish', () => {
          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['kicksOutValue']>[0]>}
           */
          const cases = [
            { value: null },
            { value: undefined },
          ]

          test.each(cases)('value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            const received = pool.kicksOutValue(envelope)

            expect(received)
              .toBeFalsy()
          })
        })
      })
    })
  })
})

describe('PrimitiveSurrogatePool', () => {
  describe('#ensureSurrogate()', () => {
    const pooledStringSurrogate = PrimitiveSurrogate.create({ value: 'alpha' })
    const pooledNumberSurrogate = PrimitiveSurrogate.create({ value: 1 })
    const pooledNaNSurrogate = PrimitiveSurrogate.create({ value: NaN })
    const pooledBigintSurrogate = PrimitiveSurrogate.create({ value: 10000000000000000n })
    const pooledBooleanSurrogate = PrimitiveSurrogate.create({ value: true })
    const pooledSymbolSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('symbol') })
    const pooledNullSurrogate = PrimitiveSurrogate.create({ value: null })
    const pooledUndefinedSurrogate = PrimitiveSurrogate.create({ value: undefined })

    describe('should be instance of surrogate', () => {
      describe('with pooled value', () => {
        describe('should be the surrogate of the value', () => {
          /**
           * @type {Array<{
           *   tally: Parameters<PrimitiveSurrogatePool['ensureSurrogate']>[0]
           *   expected: PrimitiveSurrogate
           * }>}
           */
          const cases = [
            {
              tally: { value: 'alpha' },
              expected: pooledStringSurrogate,
            },
            {
              tally: { value: 1 },
              expected: pooledNumberSurrogate,
            },
            {
              tally: { value: NaN },
              expected: pooledNaNSurrogate,
            },
            {
              tally: { value: 10000000000000000n },
              expected: pooledBigintSurrogate,
            },
            {
              tally: { value: true },
              expected: pooledBooleanSurrogate,
            },
            {
              tally: { value: Symbol.for('symbol') },
              expected: pooledSymbolSurrogate,
            },
            {
              tally: { value: null },
              expected: pooledNullSurrogate,
            },
            {
              tally: { value: undefined },
              expected: pooledUndefinedSurrogate,
            },
          ]

          const pool = new PrimitiveSurrogatePool({
            surrogates: [
              pooledStringSurrogate,
              pooledNumberSurrogate,
              pooledNaNSurrogate,
              pooledBigintSurrogate,
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          })

          test.each(cases)('value: $tally.value', ({ tally, expected }) => {
            const hasSurrogateSpy = jest.spyOn(pool, 'hasSurrogate')
            const extractSurrogateSpy = jest.spyOn(pool, 'extractSurrogate')
            const composeSurrogateSpy = jest.spyOn(pool, 'composeSurrogate')
            const addSurrogateSpy = jest.spyOn(pool, 'addSurrogate')

            const received = pool.ensureSurrogate(tally)

            expect(received)
              .toBe(expected) // same reference

            expect(hasSurrogateSpy)
              .toHaveBeenCalledWith(tally)
            expect(extractSurrogateSpy)
              .toHaveBeenCalledWith(tally)
            expect(composeSurrogateSpy)
              .not
              .toHaveBeenCalled()
            expect(addSurrogateSpy)
              .not
              .toHaveBeenCalled()
          })
        })

        describe('should be the same reference', () => {
          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['ensureSurrogate']>[0]>}
           */
          const cases = [
            { value: 'alpha' },
            { value: 1 },
            { value: NaN },
            { value: 10000000000000000n },
            { value: true },
            { value: Symbol.for('symbol') },
            { value: null },
            { value: undefined },
          ]

          const pool = new PrimitiveSurrogatePool({
            surrogates: [
              pooledStringSurrogate,
              pooledNumberSurrogate,
              pooledNaNSurrogate,
              pooledBigintSurrogate,
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          })

          test.each(cases)('value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            const firstReceived = pool.ensureSurrogate(envelope)
            const secondReceived = pool.ensureSurrogate(envelope)

            expect(firstReceived)
              .toBe(secondReceived) // same reference
          })
        })

        describe('should keep the surrogates', () => {
          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['ensureSurrogate']>[0]>}
           */
          const cases = [
            { value: 'alpha' },
            { value: 1 },
            { value: NaN },
            { value: 10000000000000000n },
            { value: true },
            { value: Symbol.for('symbol') },
            { value: null },
            { value: undefined },
          ]

          const input = {
            surrogates: [
              pooledStringSurrogate,
              pooledNumberSurrogate,
              pooledNaNSurrogate,
              pooledBigintSurrogate,
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          }
          const expected = {
            surrogates: [
              pooledStringSurrogate,
              pooledNumberSurrogate,
              pooledNaNSurrogate,
              pooledBigintSurrogate,
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          }
          const pool = new PrimitiveSurrogatePool(input)

          test.each(cases)('value: $value', ({ value }) => {
            const envelope = {
              value,
            }

            expect(input)
              .toHaveProperty('surrogates', expected.surrogates)

            pool.ensureSurrogate(envelope)

            expect(input)
              .toHaveProperty('surrogates', expected.surrogates)
          })
        })
      })

      describe('with composing value', () => {
        describe('should pool the surrogate', () => {
          const addingStringSurrogate = PrimitiveSurrogate.create({ value: 'string' })
          const addingNumberSurrogate = PrimitiveSurrogate.create({ value: 100 })
          const addingNaNSurrogate = PrimitiveSurrogate.create({ value: NaN })
          const addingBigintSurrogate = PrimitiveSurrogate.create({ value: 100n })
          const addingBooleanSurrogate = PrimitiveSurrogate.create({ value: false })
          const addingSymbolSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('beta') })
          const addingNullSurrogate = PrimitiveSurrogate.create({ value: null })
          const addingUndefinedSurrogate = PrimitiveSurrogate.create({ value: undefined })

          /**
           * @type {Array<{
           *   input: ConstructorParameters<typeof PrimitiveSurrogatePool>[0]
           * }>}
           */
          const poolCases = [
            {
              input: {
                surrogates: [
                  pooledStringSurrogate,
                  pooledNumberSurrogate,
                  pooledBigintSurrogate,
                  pooledBooleanSurrogate,
                  pooledSymbolSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  pooledNumberSurrogate,
                  pooledBigintSurrogate,
                  pooledBooleanSurrogate,
                  pooledSymbolSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  pooledBigintSurrogate,
                  pooledBooleanSurrogate,
                  pooledSymbolSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  pooledBooleanSurrogate,
                  pooledSymbolSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  pooledSymbolSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  // none pooled
                ],
              },
            },
          ]

          /**
           * @type {Array<{
           *   tally: Parameters<PrimitiveSurrogatePool['ensureSurrogate']>[0]
           *   expected: {
           *     surrogate: PrimitiveSurrogate
           *     surrogates: Array<PrimitiveSurrogate>
           *     addSurrogateInput: Parameters<PrimitiveSurrogatePool['addSurrogate']>[0]
           *   }
           * }>}
           */
          const composingValueCases = [
            {
              tally: { value: 'string' },
              expected: {
                surrogate: addingStringSurrogate,
                surrogates: expect.arrayContaining([
                  addingStringSurrogate,
                ]),
                addSurrogateInput: { surrogate: addingStringSurrogate },
              },
            },
            {
              tally: { value: 100 },
              expected: {
                surrogate: addingNumberSurrogate,
                surrogates: expect.arrayContaining([
                  addingNumberSurrogate,
                ]),
                addSurrogateInput: { surrogate: addingNumberSurrogate },
              },
            },
            {
              tally: { value: NaN },
              expected: {
                surrogate: addingNaNSurrogate,
                surrogates: expect.arrayContaining([
                  addingNaNSurrogate,
                ]),
                addSurrogateInput: { surrogate: addingNaNSurrogate },
              },
            },
            {
              tally: { value: 100n },
              expected: {
                surrogate: addingBigintSurrogate,
                surrogates: expect.arrayContaining([
                  addingBigintSurrogate,
                ]),
                addSurrogateInput: { surrogate: addingBigintSurrogate },
              },
            },
            {
              tally: { value: false },
              expected: {
                surrogate: addingBooleanSurrogate,
                surrogates: expect.arrayContaining([
                  addingBooleanSurrogate,
                ]),
                addSurrogateInput: { surrogate: addingBooleanSurrogate },
              },
            },
            {
              tally: { value: Symbol.for('beta') },
              expected: {
                surrogate: addingSymbolSurrogate,
                surrogates: expect.arrayContaining([
                  addingSymbolSurrogate,
                ]),
                addSurrogateInput: { surrogate: addingSymbolSurrogate },
              },
            },
            {
              tally: { value: null },
              expected: {
                surrogate: addingNullSurrogate,
                surrogates: expect.arrayContaining([
                  addingNullSurrogate,
                ]),
                addSurrogateInput: { surrogate: addingNullSurrogate },
              },
            },
            {
              tally: { value: undefined },
              expected: {
                surrogate: addingUndefinedSurrogate,
                surrogates: expect.arrayContaining([
                  addingUndefinedSurrogate,
                ]),
                addSurrogateInput: { surrogate: addingUndefinedSurrogate },
              },
            },
          ]

          describe.each(poolCases)('surrogates.0: $input.surrogates.0.value', ({ input }) => {
            const pool = new PrimitiveSurrogatePool(input)

            test.each(composingValueCases)('[$#] value: $tally.value', ({ tally, expected }) => {
              const hasSurrogateSpy = jest.spyOn(pool, 'hasSurrogate')
              const extractSurrogateSpy = jest.spyOn(pool, 'extractSurrogate')
              const composeSurrogateSpy = jest.spyOn(pool, 'composeSurrogate')
              const addSurrogateSpy = jest.spyOn(pool, 'addSurrogate')

              expect(input)
                .not
                .toHaveProperty('surrogates', expected.surrogates)

              const received = pool.ensureSurrogate(tally)

              expect(received)
                .toEqual(expected.surrogate)

              expect(input)
                .toHaveProperty('surrogates', expected.surrogates)

              expect(hasSurrogateSpy)
                .toHaveBeenCalledWith(tally)
              expect(composeSurrogateSpy)
                .toHaveBeenCalledWith(tally)
              expect(addSurrogateSpy)
                .toHaveBeenCalledWith(expected.addSurrogateInput)
              expect(extractSurrogateSpy)
                .not
                .toHaveBeenCalled()
            })
          })
        })

        describe('should be the same reference', () => {
          /**
           * @type {Array<{
           *   input: ConstructorParameters<typeof PrimitiveSurrogatePool>[0]
           * }>}
           */
          const poolCases = [
            {
              input: {
                surrogates: [
                  pooledStringSurrogate,
                  pooledNumberSurrogate,
                  pooledBigintSurrogate,
                  pooledBooleanSurrogate,
                  pooledSymbolSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  pooledNumberSurrogate,
                  pooledBigintSurrogate,
                  pooledBooleanSurrogate,
                  pooledSymbolSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  pooledBigintSurrogate,
                  pooledBooleanSurrogate,
                  pooledSymbolSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  pooledBooleanSurrogate,
                  pooledSymbolSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  pooledSymbolSurrogate,
                ],
              },
            },
            {
              input: {
                surrogates: [
                  // none pooled
                ],
              },
            },
          ]

          /**
           * @type {Array<Parameters<PrimitiveSurrogatePool['ensureSurrogate']>[0]>}
           */
          const valueCases = [
            { value: 'string' },
            { value: 100 },
            { value: NaN },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
            { value: null },
            { value: undefined },
          ]

          describe.each(poolCases)('surrogates.0: $input.surrogates.0.value', ({ input }) => {
            const pool = new PrimitiveSurrogatePool(input)

            test.each(valueCases)('[$#] value: $value', ({ value }) => {
              const envelope = {
                value,
              }

              const firstReceived = pool.ensureSurrogate(envelope)
              const secondReceived = pool.ensureSurrogate(envelope)

              expect(firstReceived)
                .toBe(secondReceived) // same reference
            })
          })
        })
      })
    })
  })
})

describe('PrimitiveSurrogatePool', () => {
  describe('#hasSurrogate()', () => {
    const pooledStringSurrogate = PrimitiveSurrogate.create({ value: 'string' })
    const pooledNumberSurrogate = PrimitiveSurrogate.create({ value: 1 })
    const pooledNaNSurrogate = PrimitiveSurrogate.create({ value: NaN })
    const pooledBigintSurrogate = PrimitiveSurrogate.create({ value: 10000000000000000n })
    const pooledBooleanSurrogate = PrimitiveSurrogate.create({ value: true })
    const pooledSymbolSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('symbol') })
    const pooledNullSurrogate = PrimitiveSurrogate.create({ value: null })
    const pooledUndefinedSurrogate = PrimitiveSurrogate.create({ value: undefined })

    describe('when surrogates are pooled', () => {
      /**
       * @type {Array<{
       *   input: ConstructorParameters<typeof PrimitiveSurrogatePool>[0]
       *   truthyCases: Array<{
       *     value: Parameters<PrimitiveSurrogatePool['hasSurrogate']>[0]['value']
       *   }>
       *   falsyCases: Array<{
       *     value: Parameters<PrimitiveSurrogatePool['hasSurrogate']>[0]['value']
       *   }>
       * }>}
       */
      const cases = [
        {
          input: {
            surrogates: [
              pooledStringSurrogate,
              pooledNumberSurrogate,
              pooledNaNSurrogate,
              pooledBigintSurrogate,
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          truthyCases: [
            { value: 'string' },
            { value: 1 },
            { value: NaN },
            { value: 10000000000000000n },
            { value: true },
            { value: Symbol.for('symbol') },
            { value: null },
            { value: undefined },
          ],
          falsyCases: [
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledNumberSurrogate,
              pooledNaNSurrogate,
              pooledBigintSurrogate,
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          truthyCases: [
            { value: 1 },
            { value: NaN },
            { value: 10000000000000000n },
            { value: true },
            { value: Symbol.for('symbol') },
            { value: null },
            { value: undefined },
          ],
          falsyCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledNaNSurrogate,
              pooledBigintSurrogate,
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          truthyCases: [
            { value: NaN },
            { value: 10000000000000000n },
            { value: true },
            { value: Symbol.for('symbol') },
            { value: null },
            { value: undefined },
          ],
          falsyCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 1 }, // for pooledNumberSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledBigintSurrogate,
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          truthyCases: [
            { value: 10000000000000000n },
            { value: true },
            { value: Symbol.for('symbol') },
            { value: null },
            { value: undefined },
          ],
          falsyCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 1 }, // for pooledNumberSurrogate
            { value: NaN }, // for pooledNaNSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          truthyCases: [
            { value: true },
            { value: Symbol.for('symbol') },
            { value: null },
            { value: undefined },
          ],
          falsyCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 1 }, // for pooledNumberSurrogate
            { value: NaN }, // for pooledNaNSurrogate
            { value: 10000000000000000n }, // for pooledBigintSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          truthyCases: [
            { value: Symbol.for('symbol') },
            { value: null },
            { value: undefined },
          ],
          falsyCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 1 }, // for pooledNumberSurrogate
            { value: NaN }, // for pooledNaNSurrogate
            { value: 10000000000000000n }, // for pooledBigintSurrogate
            { value: true }, // for pooledBooleanSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          truthyCases: [
            { value: null },
            { value: undefined },
          ],
          falsyCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 1 }, // for pooledNumberSurrogate
            { value: NaN }, // for pooledNaNSurrogate
            { value: 10000000000000000n }, // for pooledBigintSurrogate
            { value: true }, // for pooledBooleanSurrogate
            { value: Symbol.for('symbol') }, // for pooledSymbolSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledUndefinedSurrogate,
            ],
          },
          truthyCases: [
            { value: undefined },
          ],
          falsyCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 1 }, // for pooledNumberSurrogate
            { value: NaN }, // for pooledNaNSurrogate
            { value: 10000000000000000n }, // for pooledBigintSurrogate
            { value: true }, // for pooledBooleanSurrogate
            { value: Symbol.for('symbol') }, // for pooledSymbolSurrogate
            { value: null }, // for pooledNullSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
      ]

      describe.each(cases)('surrogates.0: $input.surrogates.0.value', ({ input, truthyCases, falsyCases }) => {
        const pool = new PrimitiveSurrogatePool(input)

        describe('should be truthy', () => {
          describe('with pooled value', () => {
            test.each(truthyCases)('value: $value', ({ value }) => {
              const envelope = {
                value,
              }

              const received = pool.hasSurrogate(envelope)

              expect(received)
                .toBeTruthy()
            })
          })
        })

        describe('should be falsy', () => {
          describe('with unpooled value', () => {
            test.each(falsyCases)('[$#] value: $value', ({ value }) => {
              const envelope = {
                value,
              }

              const received = pool.hasSurrogate(envelope)

              expect(received)
                .toBeFalsy()
            })
          })
        })
      })
    })

    describe('when the pool is empty', () => {
      /**
       * @type {Array<{
       *   value: Parameters<PrimitiveSurrogatePool['hasSurrogate']>[0]['value']
       * }>}
       */
      const falsyCases = [
        { value: 'string' }, // for pooledStringSurrogate
        { value: 1 }, // for pooledNumberSurrogate
        { value: NaN }, // for pooledNaNSurrogate
        { value: 10000000000000000n }, // for pooledBigintSurrogate
        { value: true }, // for pooledBooleanSurrogate
        { value: Symbol.for('symbol') }, // for pooledSymbolSurrogate
        { value: null }, // for pooledNullSurrogate
        { value: undefined }, // for pooledUndefinedSurrogate
      ]

      const pool = new PrimitiveSurrogatePool({
        surrogates: [],
      })

      test.each(falsyCases)('value: $value', ({ value }) => {
        const envelope = {
          value,
        }

        const received = pool.hasSurrogate(envelope)

        expect(received)
          .toBeFalsy()
      })
    })
  })
})

describe('PrimitiveSurrogatePool', () => {
  describe('#extractSurrogate()', () => {
    const pooledStringSurrogate = PrimitiveSurrogate.create({ value: 'string' })
    const pooledNumberSurrogate = PrimitiveSurrogate.create({ value: 1 })
    const pooledNaNSurrogate = PrimitiveSurrogate.create({ value: NaN })
    const pooledBigintSurrogate = PrimitiveSurrogate.create({ value: 10000000000000000n })
    const pooledBooleanSurrogate = PrimitiveSurrogate.create({ value: true })
    const pooledSymbolSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('symbol') })
    const pooledNullSurrogate = PrimitiveSurrogate.create({ value: null })
    const pooledUndefinedSurrogate = PrimitiveSurrogate.create({ value: undefined })

    describe('when surrogates are pooled', () => {
      /**
       * @type {Array<{
       *   input: ConstructorParameters<typeof PrimitiveSurrogatePool>[0]
       *   pooledCases: Array<{
       *     value: Parameters<PrimitiveSurrogatePool['extractSurrogate']>[0]['value']
       *     expected: PrimitiveSurrogate
       *   }>
       *   unpooledCases: Array<{
       *     value: Parameters<PrimitiveSurrogatePool['extractSurrogate']>[0]['value']
       *   }>
       * }>}
       */
      const cases = [
        {
          input: {
            surrogates: [
              pooledStringSurrogate,
              pooledNumberSurrogate,
              pooledNaNSurrogate,
              pooledBigintSurrogate,
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          pooledCases: [
            {
              value: 'string',
              expected: pooledStringSurrogate,
            },
            {
              value: 1,
              expected: pooledNumberSurrogate,
            },
            {
              value: NaN,
              expected: pooledNaNSurrogate,
            },
            {
              value: 10000000000000000n,
              expected: pooledBigintSurrogate,
            },
            {
              value: true,
              expected: pooledBooleanSurrogate,
            },
            {
              value: Symbol.for('symbol'),
              expected: pooledSymbolSurrogate,
            },
            {
              value: null,
              expected: pooledNullSurrogate,
            },
            {
              value: undefined,
              expected: pooledUndefinedSurrogate,
            },
          ],
          unpooledCases: [
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledNumberSurrogate,
              pooledNaNSurrogate,
              pooledBigintSurrogate,
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          pooledCases: [
            {
              value: 1,
              expected: pooledNumberSurrogate,
            },
            {
              value: NaN,
              expected: pooledNaNSurrogate,
            },
            {
              value: 10000000000000000n,
              expected: pooledBigintSurrogate,
            },
            {
              value: true,
              expected: pooledBooleanSurrogate,
            },
            {
              value: Symbol.for('symbol'),
              expected: pooledSymbolSurrogate,
            },
            {
              value: null,
              expected: pooledNullSurrogate,
            },
            {
              value: undefined,
              expected: pooledUndefinedSurrogate,
            },
          ],
          unpooledCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledNaNSurrogate,
              pooledBigintSurrogate,
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          pooledCases: [
            {
              value: NaN,
              expected: pooledNaNSurrogate,
            },
            {
              value: 10000000000000000n,
              expected: pooledBigintSurrogate,
            },
            {
              value: true,
              expected: pooledBooleanSurrogate,
            },
            {
              value: Symbol.for('symbol'),
              expected: pooledSymbolSurrogate,
            },
            {
              value: null,
              expected: pooledNullSurrogate,
            },
            {
              value: undefined,
              expected: pooledUndefinedSurrogate,
            },
          ],
          unpooledCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 1 }, // for pooledNumberSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledBigintSurrogate,
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          pooledCases: [
            {
              value: 10000000000000000n,
              expected: pooledBigintSurrogate,
            },
            {
              value: true,
              expected: pooledBooleanSurrogate,
            },
            {
              value: Symbol.for('symbol'),
              expected: pooledSymbolSurrogate,
            },
            {
              value: null,
              expected: pooledNullSurrogate,
            },
            {
              value: undefined,
              expected: pooledUndefinedSurrogate,
            },
          ],
          unpooledCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 1 }, // for pooledNumberSurrogate
            { value: NaN }, // for pooledNaNSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledBooleanSurrogate,
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          pooledCases: [
            {
              value: true,
              expected: pooledBooleanSurrogate,
            },
            {
              value: Symbol.for('symbol'),
              expected: pooledSymbolSurrogate,
            },
            {
              value: null,
              expected: pooledNullSurrogate,
            },
            {
              value: undefined,
              expected: pooledUndefinedSurrogate,
            },
          ],
          unpooledCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 1 }, // for pooledNumberSurrogate
            { value: NaN }, // for pooledNaNSurrogate
            { value: 10000000000000000n }, // for pooledBigintSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledSymbolSurrogate,
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          pooledCases: [
            {
              value: Symbol.for('symbol'),
              expected: pooledSymbolSurrogate,
            },
            {
              value: null,
              expected: pooledNullSurrogate,
            },
            {
              value: undefined,
              expected: pooledUndefinedSurrogate,
            },
          ],
          unpooledCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 1 }, // for pooledNumberSurrogate
            { value: NaN }, // for pooledNaNSurrogate
            { value: 10000000000000000n }, // for pooledBigintSurrogate
            { value: true }, // for pooledBooleanSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledNullSurrogate,
              pooledUndefinedSurrogate,
            ],
          },
          pooledCases: [
            {
              value: null,
              expected: pooledNullSurrogate,
            },
            {
              value: undefined,
              expected: pooledUndefinedSurrogate,
            },
          ],
          unpooledCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 1 }, // for pooledNumberSurrogate
            { value: NaN }, // for pooledNaNSurrogate
            { value: 10000000000000000n }, // for pooledBigintSurrogate
            { value: true }, // for pooledBooleanSurrogate
            { value: Symbol.for('symbol') }, // for pooledSymbolSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
        {
          input: {
            surrogates: [
              pooledUndefinedSurrogate,
            ],
          },
          pooledCases: [
            {
              value: undefined,
              expected: pooledUndefinedSurrogate,
            },
          ],
          unpooledCases: [
            { value: 'string' }, // for pooledStringSurrogate
            { value: 1 }, // for pooledNumberSurrogate
            { value: NaN }, // for pooledNaNSurrogate
            { value: 10000000000000000n }, // for pooledBigintSurrogate
            { value: true }, // for pooledBooleanSurrogate
            { value: Symbol.for('symbol') }, // for pooledSymbolSurrogate
            { value: null }, // for pooledNullSurrogate
            { value: 'extra' },
            { value: 100 },
            { value: 100n },
            { value: false },
            { value: Symbol.for('beta') },
          ],
        },
      ]

      describe.each(cases)('surrogates.0: $input.surrogates.0.value', ({ input, pooledCases, unpooledCases }) => {
        const pool = new PrimitiveSurrogatePool(input)

        describe('with pooled value', () => {
          describe('should be the pooled surrogate', () => {
            test.each(pooledCases)('value: $value', ({ value, expected }) => {
              const envelope = {
                value,
              }

              const received = pool.extractSurrogate(envelope)

              expect(received)
                .toBe(expected) // same reference
            })
          })
        })

        describe('with unpooled value', () => {
          describe('should be null', () => {
            test.each(unpooledCases)('[$#] value: $value', ({ value }) => {
              const envelope = {
                value,
              }

              const received = pool.extractSurrogate(envelope)

              expect(received)
                .toBeNull()
            })
          })
        })
      })
    })

    describe('when the pool is empty', () => {
      /**
       * @type {Array<{
       *   value: Parameters<PrimitiveSurrogatePool['extractSurrogate']>[0]['value']
       * }>}
       */
      const unpooledCases = [
        { value: 'string' }, // for pooledStringSurrogate
        { value: 1 }, // for pooledNumberSurrogate
        { value: NaN }, // for pooledNaNSurrogate
        { value: 10000000000000000n }, // for pooledBigintSurrogate
        { value: true }, // for pooledBooleanSurrogate
        { value: Symbol.for('symbol') }, // for pooledSymbolSurrogate
        { value: null }, // for pooledNullSurrogate
        { value: undefined }, // for pooledUndefinedSurrogate
      ]

      const pool = new PrimitiveSurrogatePool({
        surrogates: [],
      })

      test.each(unpooledCases)('value: $value', ({ value }) => {
        const envelope = {
          value,
        }

        const received = pool.extractSurrogate(envelope)

        expect(received)
          .toBeNull()
      })
    })
  })
})

describe('PrimitiveSurrogatePool', () => {
  describe('#composeSurrogate()', () => {
    class AlphaPrimitiveSurrogate extends PrimitiveSurrogate {}

    class BetaPrimitiveSurrogate extends PrimitiveSurrogate {}

    describe('should create an instance', () => {
      /**
       * @type {Array<{
       *   tally: {
       *     composeInput: Parameters<PrimitiveSurrogatePool['composeSurrogate']>[0]
       *     SurrogateCtor: typeof PrimitiveSurrogate
       *   }
       * }>}
       */
      const cases = [
        {
          tally: {
            composeInput: { value: 'string' },
            SurrogateCtor: AlphaPrimitiveSurrogate,
          },
        },
        {
          tally: {
            composeInput: { value: 1 },
            SurrogateCtor: BetaPrimitiveSurrogate,
          },
        },
        {
          tally: {
            composeInput: { value: NaN },
            SurrogateCtor: AlphaPrimitiveSurrogate,
          },
        },
        {
          tally: {
            composeInput: { value: 10000000000000000n },
            SurrogateCtor: BetaPrimitiveSurrogate,
          },
        },
        {
          tally: {
            composeInput: { value: true },
            SurrogateCtor: AlphaPrimitiveSurrogate,
          },
        },
        {
          tally: {
            composeInput: { value: Symbol.for('symbol') },
            SurrogateCtor: BetaPrimitiveSurrogate,
          },
        },
        {
          tally: {
            composeInput: { value: null },
            SurrogateCtor: AlphaPrimitiveSurrogate,
          },
        },
        {
          tally: {
            composeInput: { value: undefined },
            SurrogateCtor: BetaPrimitiveSurrogate,
          },
        },
      ]

      test.each(cases)('value: $tally.composeInput.value', ({ tally }) => {
        const PrimitiveSurrogateCtorSpy = jest.spyOn(PrimitiveSurrogatePool, 'PrimitiveSurrogateCtor', 'get')
          .mockReturnValue(tally.SurrogateCtor)
        const createSpy = jest.spyOn(tally.SurrogateCtor, 'create')

        const pool = new PrimitiveSurrogatePool({
          surrogates: [],
        })

        const received = pool.composeSurrogate(tally.composeInput)

        expect(received)
          .toBeInstanceOf(tally.SurrogateCtor)

        expect(PrimitiveSurrogateCtorSpy)
          .toHaveBeenCalledWith()
        expect(createSpy)
          .toHaveBeenCalledWith(tally.composeInput)
      })
    })
  })
})

describe('PrimitiveSurrogatePool', () => {
  describe('#addSurrogate()', () => {
    const pooledFirstSurrogate = PrimitiveSurrogate.create({ value: 'string' })
    const pooledSecondSurrogate = PrimitiveSurrogate.create({ value: 1 })

    const addingAlphaSurrogate = PrimitiveSurrogate.create({ value: NaN })
    const addingBetaSurrogate = PrimitiveSurrogate.create({ value: 10000000000000000n })
    const addingGammaSurrogate = PrimitiveSurrogate.create({ value: true })
    const addingDeltaSurrogate = PrimitiveSurrogate.create({ value: Symbol.for('symbol') })
    const addingEpsilonSurrogate = PrimitiveSurrogate.create({ value: null })
    const addingZetaSurrogate = PrimitiveSurrogate.create({ value: undefined })

    describe('when surrogates are added successively', () => {
      /**
       * @type {Array<{
       *   input: ConstructorParameters<typeof PrimitiveSurrogatePool>[0]
       *   addCases: Array<{
       *     surrogate: Parameters<PrimitiveSurrogatePool['addSurrogate']>[0]['surrogate']
       *     expected: {
       *       surrogates: Array<PrimitiveSurrogate>
       *     }
       *   }>
       * }>}
       */
      const successiveCases = [
        {
          input: {
            surrogates: [],
          },
          addCases: [
            {
              surrogate: addingAlphaSurrogate,
              expected: {
                surrogates: [
                  addingAlphaSurrogate,
                ],
              },
            },
            {
              surrogate: addingBetaSurrogate,
              expected: {
                surrogates: [
                  addingAlphaSurrogate,
                  addingBetaSurrogate,
                ],
              },
            },
            {
              surrogate: addingAlphaSurrogate, // irregular: already added
              expected: {
                surrogates: [
                  addingAlphaSurrogate, // the one already added
                  addingBetaSurrogate,
                  addingAlphaSurrogate, // added again
                ],
              },
            },
          ],
        },
        {
          input: {
            surrogates: [
              pooledFirstSurrogate,
            ],
          },
          addCases: [
            {
              surrogate: addingGammaSurrogate,
              expected: {
                surrogates: [
                  pooledFirstSurrogate,
                  addingGammaSurrogate,
                ],
              },
            },
            {
              surrogate: addingDeltaSurrogate,
              expected: {
                surrogates: [
                  pooledFirstSurrogate,
                  addingGammaSurrogate,
                  addingDeltaSurrogate,
                ],
              },
            },
            {
              surrogate: pooledFirstSurrogate, // irregular: already pooled
              expected: {
                surrogates: [
                  pooledFirstSurrogate, // the one already pooled
                  addingGammaSurrogate,
                  addingDeltaSurrogate,
                  pooledFirstSurrogate, // added again
                ],
              },
            },
          ],
        },
        {
          input: {
            surrogates: [
              pooledFirstSurrogate,
              pooledSecondSurrogate,
            ],
          },
          addCases: [
            {
              surrogate: addingEpsilonSurrogate,
              expected: {
                surrogates: [
                  pooledFirstSurrogate,
                  pooledSecondSurrogate,
                  addingEpsilonSurrogate,
                ],
              },
            },
            {
              surrogate: addingZetaSurrogate,
              expected: {
                surrogates: [
                  pooledFirstSurrogate,
                  pooledSecondSurrogate,
                  addingEpsilonSurrogate,
                  addingZetaSurrogate,
                ],
              },
            },
            {
              surrogate: pooledSecondSurrogate, // irregular: already pooled
              expected: {
                surrogates: [
                  pooledFirstSurrogate,
                  pooledSecondSurrogate, // the one already pooled
                  addingEpsilonSurrogate,
                  addingZetaSurrogate,
                  pooledSecondSurrogate, // added again
                ],
              },
            },
          ],
        },
      ]

      describe.each(successiveCases)('surrogates.length: $input.surrogates.length', ({ input, addCases }) => {
        const pool = new PrimitiveSurrogatePool(input)

        test.each(addCases)('[$#] value: $surrogate.value', ({ surrogate, expected }) => {
          const envelope = {
            surrogate,
          }

          expect(input)
            .not
            .toHaveProperty('surrogates', expected.surrogates)

          pool.addSurrogate(envelope)

          expect(input)
            .toHaveProperty('surrogates', expected.surrogates)
        })
      })
    })
  })
})
