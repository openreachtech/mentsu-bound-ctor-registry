import BindingKeyNormalizer from '../../../lib/tools/BindingKeyNormalizer.js'
import PrimitiveSurrogate from '../../../lib/tools/PrimitiveSurrogate.js'
import PrimitiveSurrogatePool from '../../../lib/tools/PrimitiveSurrogatePool.js'

describe('BindingKeyNormalizer', () => {
  describe('constructor', () => {
    describe('should keep property', () => {
      describe('#surrogatePool', () => {
        const cases = [
          {
            tally: {
              surrogatePool: PrimitiveSurrogatePool.create(),
            },
          },
          {
            tally: {
              surrogatePool: PrimitiveSurrogatePool.create({
                surrogates: [
                  PrimitiveSurrogate.create({ value: 'alpha' }),
                ],
              }),
            },
          },
        ]

        test.each(cases)('surrogates.length: $tally.surrogatePool.surrogates.length', ({ tally }) => {
          const received = new BindingKeyNormalizer(tally)

          expect(received)
            .toHaveProperty('surrogatePool', tally.surrogatePool)
        })
      })
    })
  })
})

describe('BindingKeyNormalizer', () => {
  describe('.create()', () => {
    describe('should be an instance of own class', () => {
      describe('when all parameters are given', () => {
        const cases = [
          {
            input: {
              surrogatePool: PrimitiveSurrogatePool.create(),
            },
          },
          {
            input: {
              surrogatePool: PrimitiveSurrogatePool.create({
                surrogates: [
                  PrimitiveSurrogate.create({ value: 'alpha' }),
                ],
              }),
            },
          },
        ]

        test.each(cases)('surrogates.length: $input.surrogatePool.surrogates.length', ({ input }) => {
          const received = BindingKeyNormalizer.create(input)

          expect(received)
            .toBeInstanceOf(BindingKeyNormalizer)
        })
      })

      describe('when parameters are lacked', () => {
        test('with default surrogate pool', () => {
          const received = BindingKeyNormalizer.create({
            // surrogatePool: omitted → default .createPrimitiveSurrogatePool()
          })

          expect(received)
            .toBeInstanceOf(BindingKeyNormalizer)
        })

        test('with default parameter', () => {
          const received = BindingKeyNormalizer.create()

          expect(received)
            .toBeInstanceOf(BindingKeyNormalizer)
        })
      })
    })

    describe('should call constructor', () => {
      describe('when all parameters are given', () => {
        const cases = [
          {
            tally: {
              surrogatePool: PrimitiveSurrogatePool.create(),
            },
          },
          {
            tally: {
              surrogatePool: PrimitiveSurrogatePool.create({
                surrogates: [
                  PrimitiveSurrogate.create({ value: 'alpha' }),
                ],
              }),
            },
          },
        ]

        test.each(cases)('surrogates.length: $tally.surrogatePool.surrogates.length', ({ tally }) => {
          const createPrimitiveSurrogatePoolSpy = jest.spyOn(BindingKeyNormalizer, 'createPrimitiveSurrogatePool')

          const SpyClass = constructorSpy.spyOn(BindingKeyNormalizer)

          SpyClass.create(tally)

          expect(SpyClass.__spy__)
            .toHaveBeenCalledWith(tally)

          expect(createPrimitiveSurrogatePoolSpy)
            .not
            .toHaveBeenCalled()
        })
      })

      describe('when parameters are lacked', () => {
        const cases = [
          {
            tally: {
              surrogatePool: PrimitiveSurrogatePool.create(),
            },
          },
          {
            tally: {
              surrogatePool: PrimitiveSurrogatePool.create({
                surrogates: [
                  PrimitiveSurrogate.create({ value: 'alpha' }),
                ],
              }),
            },
          },
        ]

        describe('with the surrogate pool omitted', () => {
          test.each(cases)('surrogates.length: $tally.surrogatePool.surrogates.length', ({ tally }) => {
            const createPrimitiveSurrogatePoolSpy = jest.spyOn(BindingKeyNormalizer, 'createPrimitiveSurrogatePool')
              .mockReturnValue(tally.surrogatePool)

            const SpyClass = constructorSpy.spyOn(BindingKeyNormalizer)

            SpyClass.create({
              // surrogatePool: omitted → default .createPrimitiveSurrogatePool()
            })

            expect(SpyClass.__spy__)
              .toHaveBeenCalledWith(tally)

            expect(createPrimitiveSurrogatePoolSpy)
              .toHaveBeenCalledWith()
          })
        })

        describe('with no arguments', () => {
          test.each(cases)('surrogates.length: $tally.surrogatePool.surrogates.length', ({ tally }) => {
            const createPrimitiveSurrogatePoolSpy = jest.spyOn(BindingKeyNormalizer, 'createPrimitiveSurrogatePool')
              .mockReturnValue(tally.surrogatePool)

            const SpyClass = constructorSpy.spyOn(BindingKeyNormalizer)

            SpyClass.create()

            expect(SpyClass.__spy__)
              .toHaveBeenCalledWith(tally)

            expect(createPrimitiveSurrogatePoolSpy)
              .toHaveBeenCalledWith()
          })
        })
      })
    })
  })
})

describe('BindingKeyNormalizer', () => {
  describe('.get:PrimitiveSurrogatePoolCtor', () => {
    describe('should be PrimitiveSurrogatePool', () => {
      test('when called as is', () => {
        const received = BindingKeyNormalizer.PrimitiveSurrogatePoolCtor

        expect(received)
          .toBe(PrimitiveSurrogatePool) // same reference
      })
    })
  })
})

describe('BindingKeyNormalizer', () => {
  describe('.createPrimitiveSurrogatePool()', () => {
    class AlphaPrimitiveSurrogatePool extends PrimitiveSurrogatePool {}

    class BetaPrimitiveSurrogatePool extends PrimitiveSurrogatePool {}

    describe('should create an instance', () => {
      const cases = [
        { tally: { PoolCtor: AlphaPrimitiveSurrogatePool } },
        { tally: { PoolCtor: BetaPrimitiveSurrogatePool } },
      ]

      test.each(cases)('PoolCtor: $tally.PoolCtor.name', ({ tally }) => {
        const PrimitiveSurrogatePoolCtorSpy = jest.spyOn(BindingKeyNormalizer, 'PrimitiveSurrogatePoolCtor', 'get')
          .mockReturnValue(tally.PoolCtor)
        const createSpy = jest.spyOn(tally.PoolCtor, 'create')

        const received = BindingKeyNormalizer.createPrimitiveSurrogatePool()

        expect(received)
          .toBeInstanceOf(tally.PoolCtor)

        expect(PrimitiveSurrogatePoolCtorSpy)
          .toHaveBeenCalledWith()
        expect(createSpy)
          .toHaveBeenCalledWith()
      })
    })
  })
})

describe('BindingKeyNormalizer', () => {
  describe('#normalizeKey()', () => {
    const MockClass = class {}

    const mockFunction = function () {
      // noop
    }

    const mockArrowFunction = () => {}

    const mockObject = {}

    const mockArray = [
      'alpha',
    ]

    const mockSymbol = Symbol('alpha')

    describe('should be the binding as it is', () => {
      const cases = [
        {
          input: { binding: mockObject },
          expected: {
            received: mockObject,
            poolSurrogateInput: { value: mockObject },
          },
        },
        {
          input: { binding: mockArray },
          expected: {
            received: mockArray,
            poolSurrogateInput: { value: mockArray },
          },
        },
        {
          input: { binding: MockClass }, // class: typeof is 'function'
          expected: {
            received: MockClass,
            poolSurrogateInput: { value: MockClass },
          },
        },
        {
          input: { binding: mockFunction }, // function
          expected: {
            received: mockFunction,
            poolSurrogateInput: { value: mockFunction },
          },
        },
        {
          input: { binding: mockArrowFunction }, // arrow function
          expected: {
            received: mockArrowFunction,
            poolSurrogateInput: { value: mockArrowFunction },
          },
        },
        {
          input: { binding: mockSymbol }, // collectable: not registered
          expected: {
            received: mockSymbol,
            poolSurrogateInput: { value: mockSymbol },
          },
        },
      ]

      test.each(cases)('binding: $input.binding', ({ input, expected }) => {
        const normalizer = BindingKeyNormalizer.create()

        const poolSurrogateSpy = jest.spyOn(normalizer.surrogatePool, 'poolSurrogate')

        const received = normalizer.normalizeKey(input)

        expect(received)
          .toBe(expected.received) // same reference

        expect(poolSurrogateSpy)
          .toHaveBeenCalledWith(expected.poolSurrogateInput)
      })
    })

    describe('should be a surrogate of the binding', () => {
      const cases = [
        {
          input: { binding: 'alpha' },
          expected: {
            value: 'alpha',
            poolSurrogateInput: { value: 'alpha' },
          },
        },
        {
          input: { binding: 1 },
          expected: {
            value: 1,
            poolSurrogateInput: { value: 1 },
          },
        },
        {
          input: { binding: 10000000000000000n },
          expected: {
            value: 10000000000000000n,
            poolSurrogateInput: { value: 10000000000000000n },
          },
        },
        {
          input: { binding: true },
          expected: {
            value: true,
            poolSurrogateInput: { value: true },
          },
        },
        {
          input: { binding: Symbol.for('alpha') }, // never collected: registered
          expected: {
            value: Symbol.for('alpha'),
            poolSurrogateInput: { value: Symbol.for('alpha') },
          },
        },
        {
          input: { binding: null },
          expected: {
            value: null,
            poolSurrogateInput: { value: null },
          },
        },
        {
          input: { binding: undefined },
          expected: {
            value: undefined,
            poolSurrogateInput: { value: undefined },
          },
        },
      ]

      test.each(cases)('binding: $input.binding', ({ input, expected }) => {
        const normalizer = BindingKeyNormalizer.create()

        const poolSurrogateSpy = jest.spyOn(normalizer.surrogatePool, 'poolSurrogate')

        const received = normalizer.normalizeKey(input)

        expect(received)
          .toBeInstanceOf(PrimitiveSurrogate)
        expect(received)
          .toHaveProperty('value', expected.value)

        expect(poolSurrogateSpy)
          .toHaveBeenCalledWith(expected.poolSurrogateInput)
      })
    })

    describe('should be the same reference for the same binding', () => {
      const cases = [
        { input: { binding: 'alpha' } },
        { input: { binding: 1 } },
        { input: { binding: 10000000000000000n } },
        { input: { binding: true } },
        { input: { binding: Symbol.for('alpha') } }, // never collected: registered
        { input: { binding: null } },
        { input: { binding: undefined } },
      ]

      test.each(cases)('binding: $input.binding', ({ input }) => {
        const normalizer = BindingKeyNormalizer.create()

        const firstReceived = normalizer.normalizeKey(input)
        const secondReceived = normalizer.normalizeKey(input)

        expect(firstReceived)
          .toBe(secondReceived) // same reference
      })
    })

    describe('should be the same reference in another normalizer', () => {
      const cases = [
        { input: { binding: 'alpha' } },
        { input: { binding: 1 } },
        { input: { binding: 10000000000000000n } },
        { input: { binding: true } },
        { input: { binding: Symbol.for('alpha') } }, // never collected: registered
        { input: { binding: null } },
        { input: { binding: undefined } },
      ]

      test.each(cases)('binding: $input.binding', ({ input }) => {
        const firstNormalizer = BindingKeyNormalizer.create()
        const secondNormalizer = BindingKeyNormalizer.create()

        const firstReceived = firstNormalizer.normalizeKey(input)
        const secondReceived = secondNormalizer.normalizeKey(input)

        expect(firstReceived)
          .toBe(secondReceived) // same reference
      })
    })
  })
})
