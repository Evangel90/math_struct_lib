/**
 * Represents a single element within a mathematical group.
 * The generic <T> ensures an element can only interact with its own type.
 */
export interface GroupElement<T> {
  // 1. The Operation (Closure)
  // Combines this element with another, returning a new element.
  operate(other: T): T;

  // 2. The Inverse
  // Returns the element that, when operated with this one, yields the identity.
  inverse(): T;

  // 3. The Identity Check
  // Validates if this specific element is the identity (e.g., 0 in addition).
  isIdentity(): boolean;

  // 4. Equality
  // Checks if two elements represent the exact same mathematical value.
  equals(other: T): boolean;
}

/**
 * Represents the Group itself, acting as a factory and rulebook.
 * The constraint <T extends GroupElement<T>> ensures the group only manages valid elements.
 */
export interface Group <T extends GroupElement<T>> {
  // 1. The Factory
  // Generates a valid element belonging to this exact group.
  // Note: We use bigint here as our base primitive for cryptography.
  createElement(value: bigint): T;

  // 2. The Identity Generator
  // Returns the unique identity element for this specific group.
  getIdentity(element: T): T;

  // 3. Validation
  // Checks if an element mathematically belongs to this group's parameters.
  isValidElement(element: T): boolean;

  // 4. Group Equality
  // Prevents fatal bugs by checking if two groups have the exact same parameters
  // before allowing their elements to interact.
  equals(other: Group<T>): boolean;
}