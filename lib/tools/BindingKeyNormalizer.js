import PrimitiveSurrogatePool from './PrimitiveSurrogatePool.js'

/**
 * Normalizer that turns a binding into a key a `WeakMap` can hold.
 *
 * NOTE: An object, a function or a symbol not registered by `Symbol.for()` is
 * returned as it is, so the `WeakMap` can let it go. Any other value, such as a
 * string or `null`, is replaced with its surrogate, the same one for the same
 * value. Such a value never goes away by itself, so holding its surrogate for
 * good changes nothing of its life.
 *
 * NOTE: The surrogate comes from the pool's table, which every pool created
 * without an array of its own shares, so every normalizer gives the same
 * surrogate for the same value.
 */
export default class BindingKeyNormalizer {
  /**
   * Constructor.
   *
   * @param {{
   *   surrogatePool: PrimitiveSurrogatePool
   * }} params - Parameters of this constructor.
   */
  constructor ({
    surrogatePool,
  }) {
    this.surrogatePool = surrogatePool
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof BindingKeyNormalizer ? X : never} T, X
   * @param {{
   *   surrogatePool?: PrimitiveSurrogatePool
   * }} [params] - Parameters of this factory method.
   * @returns {InstanceType<T>} Instance of this constructor.
   * @this {T}
   * @public
   */
  static create ({
    surrogatePool = this.createPrimitiveSurrogatePool(),
  } = {}) {
    return /** @type {InstanceType<T>} */ (
      new this({
        surrogatePool,
      })
    )
  }

  /**
   * get: Constructor of the primitive surrogate pool.
   *
   * @returns {typeof PrimitiveSurrogatePool} Constructor of the primitive surrogate pool.
   */
  static get PrimitiveSurrogatePoolCtor () {
    return PrimitiveSurrogatePool
  }

  /**
   * Create the primitive surrogate pool of `.get:PrimitiveSurrogatePoolCtor`.
   *
   * @returns {PrimitiveSurrogatePool} Primitive surrogate pool.
   */
  static createPrimitiveSurrogatePool () {
    return this.PrimitiveSurrogatePoolCtor.create()
  }

  /**
   * Normalize a binding into a key a `WeakMap` can hold.
   *
   * @param {{
   *   binding: *
   * }} params - Parameters.
   * @returns {WeakKey} The binding as it is, or its surrogate.
   * @public
   */
  normalizeKey ({
    binding,
  }) {
    const surrogate = this.surrogatePool.poolSurrogate({
      value: binding,
    })

    return surrogate ?? binding
  }
}
