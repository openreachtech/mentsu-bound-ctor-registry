import { default as BoundCtorRegistryCtor } from '../../lib/BoundCtorRegistry.js'

import { default as PrimitiveSurrogateCtor } from '../../lib/tools/PrimitiveSurrogate.js'
import { default as PrimitiveSurrogatePoolCtor } from '../../lib/tools/PrimitiveSurrogatePool.js'
import { default as BindingKeyNormalizerCtor } from '../../lib/tools/BindingKeyNormalizer.js'

import {
  BoundCtorRegistry,
  PrimitiveSurrogate,
  PrimitiveSurrogatePool,
  BindingKeyNormalizer,
} from '../../index.js'

describe('main exports', () => {
  test('BoundCtorRegistry is exported', () => {
    expect(BoundCtorRegistry)
      .toBe(BoundCtorRegistryCtor) // same reference
  })
})

describe('main exports', () => {
  describe('named export', () => {
    describe('as PrimitiveSurrogate', () => {
      describe('should be PrimitiveSurrogate', () => {
        test('when imported', () => {
          expect(PrimitiveSurrogate)
            .toBe(PrimitiveSurrogateCtor) // same reference
        })
      })
    })
  })
})

describe('main exports', () => {
  describe('named export', () => {
    describe('as PrimitiveSurrogatePool', () => {
      describe('should be PrimitiveSurrogatePool', () => {
        test('when imported', () => {
          expect(PrimitiveSurrogatePool)
            .toBe(PrimitiveSurrogatePoolCtor) // same reference
        })
      })
    })
  })
})

describe('main exports', () => {
  describe('named export', () => {
    describe('as BindingKeyNormalizer', () => {
      describe('should be BindingKeyNormalizer', () => {
        test('when imported', () => {
          expect(BindingKeyNormalizer)
            .toBe(BindingKeyNormalizerCtor) // same reference
        })
      })
    })
  })
})
