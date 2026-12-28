import PrimitiveSurrogate from './PrimitiveSurrogate.js'

/**
 * Pool of the surrogates of values, the same surrogate for the same value.
 *
 * NOTE: The surrogates are pooled in an array, not keyed in an object: a key of
 * an object is turned into a string, so `null` and `'null'`, or `1` and `'1'`,
 * would share one. A surrogate is found by `PrimitiveSurrogate#isFor()`
 * instead, which tells values apart by SameValueZero.
 *
 * NOTE: A surrogate is composed once per value and only appended; none is
 * ever replaced or removed. This is the immutability `ValuePool` keeps with a
 * `WeakMap`, kept with an array. Every surrogate is pooled as long as its array
 * is, so a pool suits a set of values that is fixed by the application.
 *
 * NOTE: Every pool created without an array of its own shares
 * `.sharedSurrogates`, so one value has one surrogate across them. A pool
 * handed an array of its own keeps its surrogates apart.
 *
 * NOTE: A value that can be collected, such as an object or a symbol not
 * registered by `Symbol.for()`, is kicked out by `#poolSurrogate()`: a
 * surrogate holds its value strongly, and a pool never lets one go.
 */
export default class PrimitiveSurrogatePool {
  /**
   * Surrogates shared by every pool created without an array of its own.
   *
   * @type {Array<PrimitiveSurrogate>}
   */
  static sharedSurrogates = []

  /**
   * Constructor.
   *
   * @param {{
   *   surrogates: Array<PrimitiveSurrogate>
   * }} params - Parameters of this constructor.
   */
  constructor ({
    surrogates,
  }) {
    this.surrogates = surrogates
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof PrimitiveSurrogatePool ? X : never} T, X
   * @param {{
   *   surrogates?: Array<PrimitiveSurrogate>
   * }} [params] - Parameters of this factory method.
   * @returns {InstanceType<T>} Instance of this constructor.
   * @this {T}
   * @public
   */
  static create ({
    surrogates = this.sharedSurrogates,
  } = {}) {
    return /** @type {InstanceType<T>} */ (
      new this({
        surrogates,
      })
    )
  }

  /**
   * get: Constructor of the surrogate.
   *
   * @returns {typeof PrimitiveSurrogate} Constructor of the surrogate.
   */
  static get PrimitiveSurrogateCtor () {
    return PrimitiveSurrogate
  }

  /**
   * get: Constructor.
   *
   * @returns {typeof PrimitiveSurrogatePool} Constructor.
   */
  get Ctor () {
    return /** @type {typeof PrimitiveSurrogatePool} */ (this.constructor)
  }

  /**
   * Pool the surrogate of a value, the same one for the same value.
   *
   * @param {{
   *   value: *
   * }} params - Parameters.
   * @returns {PrimitiveSurrogate | null} Surrogate of the value, or null where the value is kicked out.
   * @public
   */
  poolSurrogate ({
    value,
  }) {
    if (
      this.kicksOutValue({
        value,
      })
    ) {
      return null
    }

    return this.ensureSurrogate({
      value,
    })
  }

  /**
   * Check whether this pool kicks out a value, one that can be collected.
   *
   * NOTE: This follows CanBeHeldWeakly of the ECMAScript specification: a value
   * a `WeakMap` can hold is one that can be collected.
   *
   * @param {{
   *   value: *
   * }} params - Parameters.
   * @returns {boolean} True if this pool kicks out the value.
   */
  kicksOutValue ({
    value,
  }) {
    if (value === null) {
      return false
    }

    /*
     * NOTE: A symbol registered by `Symbol.for()` can be taken out of the registry by its key at any time,
     * so it is never collected,
     * and a `WeakMap` refuses it with a `TypeError`.
     * Telling it from a symbol that can be collected
     * is why every value is checked here before a surrogate is pooled for it.
     */
    if (typeof value === 'symbol') {
      const registryKey = Symbol.keyFor(value)
        ?? null

      return registryKey === null
    }

    return [
      'object',
      'function',
    ].includes(typeof value)
  }

  /**
   * Ensure the surrogate of a value, the same one for the same value.
   *
   * @param {{
   *   value: *
   * }} params - Parameters.
   * @returns {PrimitiveSurrogate} Surrogate of the value.
   */
  ensureSurrogate ({
    value,
  }) {
    if (
      this.hasSurrogate({
        value,
      })
    ) {
      return /** @type {PrimitiveSurrogate} */ (
        this.extractSurrogate({
          value,
        })
      )
    }

    const surrogate = this.composeSurrogate({
      value,
    })

    this.addSurrogate({
      surrogate,
    })

    return surrogate
  }

  /**
   * Check whether a surrogate of a value is pooled.
   *
   * @param {{
   *   value: *
   * }} params - Parameters.
   * @returns {boolean} True if a surrogate of the value is pooled.
   */
  hasSurrogate ({
    value,
  }) {
    return this.surrogates
      .some(it => it.isFor({
        value,
      }))
  }

  /**
   * Extract the surrogate of a value from those pooled.
   *
   * @param {{
   *   value: *
   * }} params - Parameters.
   * @returns {PrimitiveSurrogate | null} Surrogate of the value, or null where none is pooled.
   */
  extractSurrogate ({
    value,
  }) {
    const surrogate = this.surrogates
      .find(it => it.isFor({
        value,
      }))

    return surrogate ?? null
  }

  /**
   * Compose the surrogate of a value.
   *
   * @param {{
   *   value: *
   * }} params - Parameters.
   * @returns {PrimitiveSurrogate} Surrogate of the value.
   */
  composeSurrogate ({
    value,
  }) {
    return this.Ctor.PrimitiveSurrogateCtor.create({
      value,
    })
  }

  /**
   * Add a surrogate to those pooled.
   *
   * @param {{
   *   surrogate: PrimitiveSurrogate
   * }} params - Parameters.
   */
  addSurrogate ({
    surrogate,
  }) {
    this.surrogates.push(surrogate)
  }
}
