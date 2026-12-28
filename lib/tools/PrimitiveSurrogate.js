/**
 * Surrogate object standing in for a value, so a primitive value can serve
 * where only an object can, such as a key of a `WeakMap`.
 *
 * NOTE: Values are told apart by SameValueZero, as `Array#includes()` does:
 * `NaN` is the same as `NaN`, and `0` the same as `-0`.
 */
export default class PrimitiveSurrogate {
  /**
   * Constructor.
   *
   * @param {{
   *   value: *
   * }} params - Parameters of this constructor.
   */
  constructor ({
    value,
  }) {
    this.value = value
  }

  /**
   * Factory method.
   *
   * @template {X extends typeof PrimitiveSurrogate ? X : never} T, X
   * @param {{
   *   value: *
   * }} params - Parameters of this factory method.
   * @returns {InstanceType<T>} Instance of this constructor.
   * @this {T}
   * @public
   */
  static create ({
    value,
  }) {
    return /** @type {InstanceType<T>} */ (
      new this({
        value,
      })
    )
  }

  /**
   * Check whether this surrogate is for a value.
   *
   * @param {{
   *   value: *
   * }} params - Parameters.
   * @returns {boolean} True if this surrogate is for the value.
   * @public
   */
  isFor ({
    value,
  }) {
    // Array#includes() matches by SameValueZero
    return [
      this.value,
    ].includes(value)
  }
}
