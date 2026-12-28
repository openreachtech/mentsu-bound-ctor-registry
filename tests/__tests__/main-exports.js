import { default as BoundCtorRegistryCtor } from '../../lib/BoundCtorRegistry.js'

import { default as PrimitiveSurrogateCtor } from '../../lib/tools/PrimitiveSurrogate.js'

import {
  BoundCtorRegistry,
  PrimitiveSurrogate,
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
