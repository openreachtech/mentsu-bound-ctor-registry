import BoundCtorRegistry from '../../lib/BoundCtorRegistry.js'

import BindingKeyNormalizer from '../../lib/tools/BindingKeyNormalizer.js'

const AlphaOrigin = class {
  /**
   * get: bound document ctor.
   *
   * @abstract
   * @returns {new (...args: Array<*>) => any} Bound document ctor.
   * @throws {Error} AlphaOrigin.get:boundDocument must be inherited
   */
  get boundDocument () {
    throw new Error('AlphaOrigin.get:boundDocument must be inherited')
  }
}

const BetaOrigin = class {
  /**
   * get: bound document ctor.
   *
   * @abstract
   * @returns {new (...args: Array<*>) => any} Bound document ctor.
   * @throws {Error} BetaOrigin.get:boundDocument must be inherited
   */
  get boundDocument () {
    throw new Error('BetaOrigin.get:boundDocument must be inherited')
  }
}

const FirstBindingKey = class {}
const SecondBindingKey = class {}
const ThirdBindingKey = class {}
const FourthBindingKey = class {}

describe('BoundCtorRegistry', () => {
  describe('.BoundCtorPool', () => {
    test('should be an instance of WeakMap', () => {
      const received = BoundCtorRegistry.BoundCtorPool

      expect(received)
        .toBeInstanceOf(WeakMap)
    })
  })
})

describe('BoundCtorRegistry', () => {
  describe('.bindingKeyNormalizer', () => {
    describe('should be an instance of BindingKeyNormalizer', () => {
      test('when called as is', () => {
        const received = BoundCtorRegistry.bindingKeyNormalizer

        expect(received)
          .toBeInstanceOf(BindingKeyNormalizer)
      })
    })
  })
})

describe('BoundCtorRegistry', () => {
  describe('constructor', () => {
    describe('should keep properties', () => {
      describe('#BaseCtor', () => {
        const cases = [
          {
            input: {
              BaseCtor: AlphaOrigin,
            },
          },
          {
            input: {
              BaseCtor: BetaOrigin,
            },
          },
        ]

        test.each(cases)('BaseCtor: $input.BaseCtor', ({ input }) => {
          const registry = new BoundCtorRegistry(input)

          expect(registry)
            .toHaveProperty('BaseCtor', input.BaseCtor)
        })
      })
    })
  })
})

describe('BoundCtorRegistry', () => {
  describe('.create()', () => {
    describe('should be an instance of own class', () => {
      const cases = [
        {
          input: {
            BaseCtor: AlphaOrigin,
          },
        },
        {
          input: {
            BaseCtor: BetaOrigin,
          },
        },
      ]

      test.each(cases)('BaseCtor: $input.BaseCtor', ({ input }) => {
        const received = BoundCtorRegistry.create(input)

        expect(received)
          .toBeInstanceOf(BoundCtorRegistry)
      })
    })

    describe('should call constructor', () => {
      const cases = [
        {
          input: {
            BaseCtor: AlphaOrigin,
          },
        },
        {
          input: {
            BaseCtor: BetaOrigin,
          },
        },
      ]

      test.each(cases)('BaseCtor: $input.BaseCtor', ({ input }) => {
        const SpyClass = globalThis.constructorSpy.spyOn(BoundCtorRegistry)

        SpyClass.create(input)

        expect(SpyClass.__spy__)
          .toHaveBeenCalledWith(input)
      })
    })
  })
})

describe('BoundCtorRegistry', () => {
  describe('.ensureBindingWeakMapKey()', () => {
    const objectSchemaTally = {
      delta: ThirdBindingKey,
      epsilon: FourthBindingKey,
    }

    describe('should be an instance of WeakMap', () => {
      describe('when object only', () => {
        const cases = [
          {
            input: {
              bindings: [
                FirstBindingKey,
                SecondBindingKey,
                objectSchemaTally,
              ],
            },
          },
          {
            input: {
              bindings: [
                SecondBindingKey,
                objectSchemaTally,
              ],
            },
          },
          {
            input: {
              bindings: [
                objectSchemaTally,
              ],
            },
          },
        ]

        test.each(cases)('bindings[0]: $input.bindings.0', ({ input }) => {
          const received = BoundCtorRegistry.ensureBindingWeakMapKey(input)

          expect(received)
            .toBeInstanceOf(WeakMap)
        })
      })

      describe('when primitive only', () => {
        const cases = [
          {
            input: {
              bindings: [
                'alpha-0001',
                100001,
                true,
                null,
              ],
            },
          },
          {
            input: {
              bindings: [
                100001,
                true,
                null,
              ],
            },
          },
          {
            input: {
              bindings: [
                true,
                null,
              ],
            },
          },
          {
            input: {
              bindings: [
                null,
              ],
            },
          },
        ]

        test.each(cases)('bindings[0]: $input.bindings.0', ({ input }) => {
          const received = BoundCtorRegistry.ensureBindingWeakMapKey(input)

          expect(received)
            .toBeInstanceOf(WeakMap)
        })
      })

      describe('when mixed', () => {
        const cases = [
          {
            input: {
              bindings: [
                FirstBindingKey,
                'beta-0001',
                SecondBindingKey,
                100002,
              ],
            },
          },
          {
            input: {
              bindings: [
                'beta-0001',
                SecondBindingKey,
                100002,
              ],
            },
          },
          {
            input: {
              bindings: [
                SecondBindingKey,
                100002,
              ],
            },
          },
        ]

        test.each(cases)('bindings[0]: $input.bindings.0', ({ input }) => {
          const received = BoundCtorRegistry.ensureBindingWeakMapKey(input)

          expect(received)
            .toBeInstanceOf(WeakMap)
        })
      })

      describe('when no bindings', () => {
        test('bindings: []', () => {
          const envelope = {
            bindings: [],
          }

          const received = BoundCtorRegistry.ensureBindingWeakMapKey(envelope)

          expect(received)
            .toBeInstanceOf(WeakMap)
        })
      })
    })

    describe('should be the same reference', () => {
      describe('when object only', () => {
        const cases = [
          {
            input: {
              bindings: [
                FirstBindingKey,
                SecondBindingKey,
                objectSchemaTally,
              ],
            },
          },
          {
            input: {
              bindings: [
                SecondBindingKey,
                objectSchemaTally,
              ],
            },
          },
          {
            input: {
              bindings: [
                objectSchemaTally,
              ],
            },
          },
        ]

        test.each(cases)('bindings[0]: $input.bindings.0', ({ input }) => {
          const firstReceived = BoundCtorRegistry.ensureBindingWeakMapKey(input)
          const secondReceived = BoundCtorRegistry.ensureBindingWeakMapKey(input)

          expect(firstReceived)
            .toBe(secondReceived) // same reference
        })
      })

      describe('when primitive only', () => {
        const cases = [
          {
            input: {
              bindings: [
                'alpha-0001',
                100001,
                true,
                null,
              ],
            },
          },
          {
            input: {
              bindings: [
                100001,
                true,
                null,
              ],
            },
          },
          {
            input: {
              bindings: [
                true,
                null,
              ],
            },
          },
          {
            input: {
              bindings: [
                null,
              ],
            },
          },
        ]

        test.each(cases)('bindings[0]: $input.bindings.0', ({ input }) => {
          const firstReceived = BoundCtorRegistry.ensureBindingWeakMapKey(input)
          const secondReceived = BoundCtorRegistry.ensureBindingWeakMapKey(input)

          expect(firstReceived)
            .toBe(secondReceived) // same reference
        })
      })

      describe('when mixed', () => {
        const cases = [
          {
            input: {
              bindings: [
                FirstBindingKey,
                'beta-0001',
                SecondBindingKey,
                100002,
              ],
            },
          },
          {
            input: {
              bindings: [
                'beta-0001',
                SecondBindingKey,
                100002,
              ],
            },
          },
          {
            input: {
              bindings: [
                SecondBindingKey,
                100002,
              ],
            },
          },
        ]

        test.each(cases)('bindings[0]: $input.bindings.0', ({ input }) => {
          const firstReceived = BoundCtorRegistry.ensureBindingWeakMapKey(input)
          const secondReceived = BoundCtorRegistry.ensureBindingWeakMapKey(input)

          expect(firstReceived)
            .toBe(secondReceived) // same reference
        })
      })

      describe('when no bindings', () => {
        test('bindings: []', () => {
          const envelope = {
            bindings: [],
          }

          const firstReceived = BoundCtorRegistry.ensureBindingWeakMapKey(envelope)
          const secondReceived = BoundCtorRegistry.ensureBindingWeakMapKey(envelope)

          expect(firstReceived)
            .toBe(secondReceived) // same reference
        })
      })
    })

    describe('should call .invokeNormalizeKey()', () => {
      describe('when calling 2 times', () => {
        const cases = [
          {
            input: {
              bindings: [
                FirstBindingKey,
                SecondBindingKey,
              ],
            },
            expected: {
              first: { binding: FirstBindingKey },
              second: { binding: SecondBindingKey },
            },
          },
          {
            input: {
              bindings: [
                ThirdBindingKey,
                'gamma-0001',
              ],
            },
            expected: {
              first: { binding: ThirdBindingKey },
              second: { binding: 'gamma-0001' },
            },
          },
          {
            input: {
              bindings: [
                'gamma-0002',
                100003,
              ],
            },
            expected: {
              first: { binding: 'gamma-0002' },
              second: { binding: 100003 },
            },
          },
        ]

        test.each(cases)('bindings[0]: $input.bindings.0', ({ input, expected }) => {
          const invokeNormalizeKeySpy = jest.spyOn(BoundCtorRegistry, 'invokeNormalizeKey')

          BoundCtorRegistry.ensureBindingWeakMapKey(input)

          expect(invokeNormalizeKeySpy)
            .toHaveBeenNthCalledWith(1, expected.first)
          expect(invokeNormalizeKeySpy)
            .toHaveBeenNthCalledWith(2, expected.second)
          expect(invokeNormalizeKeySpy)
            .toHaveBeenCalledTimes(2)
        })
      })

      describe('when calling 1 time', () => {
        const cases = [
          {
            input: {
              bindings: [
                FourthBindingKey,
              ],
            },
            expected: {
              first: { binding: FourthBindingKey },
            },
          },
          {
            input: {
              bindings: [
                'gamma-0003',
              ],
            },
            expected: {
              first: { binding: 'gamma-0003' },
            },
          },
        ]

        test.each(cases)('bindings[0]: $input.bindings.0', ({ input, expected }) => {
          const invokeNormalizeKeySpy = jest.spyOn(BoundCtorRegistry, 'invokeNormalizeKey')

          BoundCtorRegistry.ensureBindingWeakMapKey(input)

          expect(invokeNormalizeKeySpy)
            .toHaveBeenNthCalledWith(1, expected.first)
          expect(invokeNormalizeKeySpy)
            .toHaveBeenCalledTimes(1)
        })
      })

      describe('when calling 0 times', () => {
        test('bindings: []', () => {
          const invokeNormalizeKeySpy = jest.spyOn(BoundCtorRegistry, 'invokeNormalizeKey')
          const envelope = {
            bindings: [],
          }

          BoundCtorRegistry.ensureBindingWeakMapKey(envelope)

          expect(invokeNormalizeKeySpy)
            .not
            .toHaveBeenCalled()
        })
      })
    })

    describe('should be a different reference', () => {
      /**
       * @type {Array<{
       *   input: Parameters<typeof BoundCtorRegistry['ensureBindingWeakMapKey']>[0]
       *   differenceCases: Array<Parameters<typeof BoundCtorRegistry['ensureBindingWeakMapKey']>[0]>
       * }>}
       */
      const cases = [
        {
          input: {
            bindings: [
              FirstBindingKey,
              '1',
            ],
          },
          differenceCases: [
            {
              bindings: [
                FirstBindingKey,
                1,
              ],
            },
            {
              bindings: [
                SecondBindingKey,
                '1',
              ],
            },
            {
              bindings: [
                FirstBindingKey,
              ],
            },
            {
              bindings: [
                FirstBindingKey,
                '1',
                SecondBindingKey,
              ],
            },
            {
              bindings: [
                '1',
                FirstBindingKey,
              ],
            },
          ],
        },
        {
          input: {
            bindings: [
              ThirdBindingKey,
            ],
          },
          differenceCases: [
            {
              bindings: [
                FourthBindingKey,
              ],
            },
            {
              bindings: [
                ThirdBindingKey,
                FourthBindingKey,
              ],
            },
            {
              bindings: [],
            },
          ],
        },
        {
          input: {
            bindings: [
              '1',
            ],
          },
          differenceCases: [
            {
              bindings: [
                1,
              ],
            },
            {
              bindings: [
                true,
              ],
            },
            {
              bindings: [
                '1',
                '1',
              ],
            },
          ],
        },
        {
          input: {
            bindings: [
              'delta-0001',
              'delta-0002',
            ],
          },
          differenceCases: [
            {
              bindings: [
                'delta-0002',
                'delta-0001',
              ],
            },
            {
              bindings: [
                'delta-0001',
              ],
            },
          ],
        },
        {
          input: {
            bindings: [
              null,
            ],
          },
          differenceCases: [
            {
              bindings: [
                undefined,
              ],
            },
            {
              bindings: [
                'null',
              ],
            },
            {
              bindings: [
                null,
                null,
              ],
            },
            {
              bindings: [],
            },
          ],
        },
        {
          input: {
            bindings: [
              undefined,
            ],
          },
          differenceCases: [
            {
              bindings: [
                null,
              ],
            },
            {
              bindings: [
                'undefined',
              ],
            },
          ],
        },
        {
          input: {
            bindings: [],
          },
          differenceCases: [
            {
              bindings: [
                FirstBindingKey,
              ],
            },
            {
              bindings: [
                'alpha-0005',
              ],
            },
          ],
        },
      ]

      describe.each(cases)('bindings[0]: $input.bindings.0', ({ input, differenceCases }) => {
        test.each(differenceCases)('bindings[0]: $bindings.0', ({ bindings }) => {
          const envelope = {
            bindings,
          }

          const firstReceived = BoundCtorRegistry.ensureBindingWeakMapKey(input)
          const secondReceived = BoundCtorRegistry.ensureBindingWeakMapKey(envelope)

          expect(firstReceived)
            .not
            .toBe(secondReceived)
        })
      })
    })
  })
})

describe('BoundCtorRegistry', () => {
  describe('.invokeNormalizeKey()', () => {
    describe('should delegate to #normalizeKey() of .bindingKeyNormalizer', () => {
      const alphaKey = { id: Symbol('key-100001') }
      const betaKey = { id: Symbol('key-100002') }

      const cases = [
        {
          override: {
            key: alphaKey,
          },
          tally: {
            binding: 'theta-0001',
          },
          expected: alphaKey,
        },
        {
          override: {
            key: betaKey,
          },
          tally: {
            binding: 100003,
          },
          expected: betaKey,
        },
      ]

      test.each(cases)('binding: $tally.binding', ({ override, tally, expected }) => {
        const normalizeKeySpy = jest.spyOn(BoundCtorRegistry.bindingKeyNormalizer, 'normalizeKey')
          .mockReturnValue(override.key)

        const received = BoundCtorRegistry.invokeNormalizeKey(tally)

        expect(received)
          .toBe(expected) // same reference

        expect(normalizeKeySpy)
          .toHaveBeenCalledWith(tally)
      })
    })
  })
})

describe('BoundCtorRegistry', () => {
  describe('.ensureCtorPool()', () => {
    const alphaWeakMapKey = new WeakMap()
    const betaWeakMapKey = new WeakMap()
    const gammaWeakMapKey = new WeakMap()
    const deltaWeakMapKey = new WeakMap()

    describe('should be the same  WeakMap', () => {
      const weakMapKeyCases = [
        { weakMapKey: alphaWeakMapKey },
        { weakMapKey: betaWeakMapKey },
        { weakMapKey: gammaWeakMapKey },
        { weakMapKey: deltaWeakMapKey },
      ]

      test.each(weakMapKeyCases)('weakMapKey: $input.weakMapKey', ({ weakMapKey }) => {
        const CtorPool = BoundCtorRegistry.ensureCtorPool({
          weakMapKey,
        })

        expect(CtorPool)
          .toBeInstanceOf(WeakMap)
      })
    })

    describe('should be the same WeakMap', () => {
      const weakMapKeyCases = [
        {
          weakMapKey: alphaWeakMapKey,
          differentWeakMapKeyCases: [
            // { otherWeakMapKey: alphaWeakMapKey },
            { otherWeakMapKey: betaWeakMapKey },
            { otherWeakMapKey: gammaWeakMapKey },
            { otherWeakMapKey: deltaWeakMapKey },
          ],
        },
        {
          weakMapKey: betaWeakMapKey,
          differentWeakMapKeyCases: [
            { otherWeakMapKey: alphaWeakMapKey },
            // { otherWeakMapKey: betaWeakMapKey },
            { otherWeakMapKey: gammaWeakMapKey },
            { otherWeakMapKey: deltaWeakMapKey },
          ],
        },
        {
          weakMapKey: gammaWeakMapKey,
          differentWeakMapKeyCases: [
            { otherWeakMapKey: alphaWeakMapKey },
            { otherWeakMapKey: betaWeakMapKey },
            // { otherWeakMapKey: gammaWeakMapKey },
            { otherWeakMapKey: deltaWeakMapKey },
          ],
        },
        {
          weakMapKey: deltaWeakMapKey,
          differentWeakMapKeyCases: [
            { otherWeakMapKey: alphaWeakMapKey },
            { otherWeakMapKey: betaWeakMapKey },
            { otherWeakMapKey: gammaWeakMapKey },
            // { otherWeakMapKey: deltaWeakMapKey },
          ],
        },
      ]

      describe.each(weakMapKeyCases)('weakMapKey: $input.weakMapKey', ({ weakMapKey, differentWeakMapKeyCases }) => {
        const TargetCtorPool = BoundCtorRegistry.ensureCtorPool({
          weakMapKey,
        })

        test.each(differentWeakMapKeyCases)('otherWeakMapKey: $input.otherWeakMapKey', ({ otherWeakMapKey }) => {
          const otherCtorPool = BoundCtorRegistry.ensureCtorPool({
            weakMapKey: otherWeakMapKey,
          })

          expect(otherCtorPool)
            .toBeInstanceOf(WeakMap)

          expect(otherCtorPool)
            .not
            .toBe(TargetCtorPool) // same reference
        })
      })
    })
  })
})

describe('BoundCtorRegistry', () => {
  describe('#get:Ctor', () => {
    const cases = [
      {
        input: {
          BaseCtor: AlphaOrigin,
        },
      },
      {
        input: {
          BaseCtor: BetaOrigin,
        },
      },
    ]

    test.each(cases)('BaseCtor: $input.BaseCtor', ({ input }) => {
      const registry = BoundCtorRegistry.create(input)

      const received = registry.Ctor

      expect(received)
        .toBe(BoundCtorRegistry) // same reference
    })
  })
})

describe('BoundCtorRegistry', () => {
  describe('#ensureBoundCtor()', () => {
    const cases = [
      {
        input: {
          BaseCtor: AlphaOrigin,
        },
      },
      {
        input: {
          BaseCtor: BetaOrigin,
        },
      },
    ]

    describe.each(cases)('BaseCtor: $input.BaseCtor', ({ input }) => {
      const registry = new BoundCtorRegistry(input)

      describe('should be derived class of BaseCtor', () => {
        const bindingCases = [
          {
            bindings: [
              FirstBindingKey,
              SecondBindingKey,
              ThirdBindingKey,
              FourthBindingKey,
            ],
          },
          {
            bindings: [
              SecondBindingKey,
              ThirdBindingKey,
              FourthBindingKey,
            ],
          },
          {
            bindings: [
              ThirdBindingKey,
              FourthBindingKey,
            ],
          },
          {
            bindings: [
              FourthBindingKey,
            ],
          },
          {
            bindings: [],
          },
        ]

        test.each(bindingCases)('bindings[0]: $input.bindings.0', ({ bindings }) => {
          const expected = {
            Ctor: input.BaseCtor,
          }

          const envelope = {
            bindings,

            /**
             * @param {{ Ctor: new () => * }} params
             * @returns {new () => *}
             */
            deriver: ({ Ctor }) => class extends Ctor {},
          }

          const deriverSpy = jest.spyOn(envelope, 'deriver')

          const DerivedCtor = registry.ensureBoundCtor(envelope)

          const received = DerivedCtor.prototype

          expect(received)
            .toBeInstanceOf(input.BaseCtor)

          expect(deriverSpy)
            .toHaveBeenCalledWith(expected)
        })
      })

      describe('with primitive bindings', () => {
        /**
         * @param {{ Ctor: new () => * }} params
         * @returns {new () => *}
         */
        const deriver = ({ Ctor }) => class extends Ctor {}

        describe('should be memoized', () => {
          const bindingCases = [
            {
              bindings: [
                FirstBindingKey,
                'zeta-0002',
              ],
            },
            {
              bindings: [
                'zeta-0001',
              ],
            },
            {
              bindings: [
                100004,
                null,
              ],
            },
          ]

          test.each(bindingCases)('bindings: $bindings', ({ bindings }) => {
            const envelope = {
              bindings,
              deriver,
            }

            const firstReceived = registry.ensureBoundCtor(envelope)
            const secondReceived = registry.ensureBoundCtor(envelope)

            expect(firstReceived)
              .toBe(secondReceived) // same reference
          })
        })

        describe('should be a different class by a different binding', () => {
          const bindingCases = [
            {
              first: {
                bindings: [
                  FirstBindingKey,
                  '1',
                ],
              },
              second: {
                bindings: [
                  FirstBindingKey,
                  1,
                ],
              },
            },
            {
              first: {
                bindings: [
                  FirstBindingKey,
                  'eta-0003',
                ],
              },
              second: {
                bindings: [
                  SecondBindingKey,
                  'eta-0003',
                ],
              },
            },
            {
              first: {
                bindings: [
                  'eta-0001',
                ],
              },
              second: {
                bindings: [
                  'eta-0002',
                ],
              },
            },
            {
              first: {
                bindings: [
                  1,
                ],
              },
              second: {
                bindings: [
                  '1',
                ],
              },
            },
            {
              first: {
                bindings: [
                  null,
                ],
              },
              second: {
                bindings: [
                  'null',
                ],
              },
            },
          ]

          test.each(bindingCases)('first: $first.bindings, second: $second.bindings', ({ first, second }) => {
            const firstEnvelope = {
              bindings: first.bindings,
              deriver,
            }
            const secondEnvelope = {
              bindings: second.bindings,
              deriver,
            }

            const firstReceived = registry.ensureBoundCtor(firstEnvelope)
            const secondReceived = registry.ensureBoundCtor(secondEnvelope)

            expect(firstReceived)
              .not
              .toBe(secondReceived)
          })
        })
      })
    })
  })
})

describe('BoundCtorRegistry', () => {
  describe('#declareBoundCtor()', () => {
    const cases = [
      {
        input: {
          BaseCtor: AlphaOrigin,
        },
      },
      {
        input: {
          BaseCtor: BetaOrigin,
        },
      },
    ]

    describe.each(cases)('BaseCtor: $input.BaseCtor', ({ input }) => {
      const registry = new BoundCtorRegistry(input)

      test('should be derived class of BaseCtor', () => {
        const deriver = ({ Ctor }) => class extends Ctor {}

        const DerivedClass = registry.declareBoundCtor({
          deriver,
        })
        const received = DerivedClass.prototype

        expect(received)
          .toBeInstanceOf(input.BaseCtor)
      })

      test('should call deriver() with BaseCtor', () => {
        const expected = {
          Ctor: input.BaseCtor,
        }

        const envelope = {
          /**
           * @param {{ Ctor: new () => * }} params
           * @returns {new () => *}
           */
          deriver: ({ Ctor }) => class extends Ctor {},
        }

        const deriverSpy = jest.spyOn(envelope, 'deriver')

        registry.declareBoundCtor(envelope)

        expect(deriverSpy)
          .toHaveBeenCalledWith(expected)
      })

      test('should be the same class name with BaseCtor', () => {
        const expected = input.BaseCtor.name

        const deriver = ({ Ctor }) => class extends Ctor {}

        const DerivedClass = registry.declareBoundCtor({
          deriver,
        })
        const received = DerivedClass.name

        expect(received)
          .toBe(expected)
      })
    })
  })
})
