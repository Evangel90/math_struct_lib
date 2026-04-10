import type { Group, GroupElement } from "../interfaces/Group";

export class AdditiveGroupElement implements GroupElement<AdditiveGroupElement> {
  public readonly value: bigint;
  public readonly group: AdditiveGroup;

  constructor(value: bigint, group: AdditiveGroup) {
    this.value = value;
    this.group = group;
  }

  private add(other: bigint): bigint {
    const sum = other + this.value;
    return sum;
  }

  private negate(): bigint {
    return -(this.value);
  }

  public isZero(): boolean {
    return this.value === 0n;
  }

  public operate(other: AdditiveGroupElement): AdditiveGroupElement {
    return new AdditiveGroupElement(this.add(other.value), this.group);
  }

  public inverse(): AdditiveGroupElement {
    return new AdditiveGroupElement(this.negate(), this.group);
  }

  public isIdentity(): boolean {
    return this.add(this.negate()) === this.value;
  }

  public equals(other: AdditiveGroupElement): boolean {
    return this.value === other.value && this.group === other.group;
  }
}

export class AdditiveGroup implements Group<AdditiveGroupElement> {
  public createElement(value: bigint): AdditiveGroupElement {
    return new AdditiveGroupElement(value, this);
  }

  public getIdentity(element: AdditiveGroupElement) {
    return element.operate(element.inverse());
  }

  public isValidElement(element: AdditiveGroupElement): boolean {
    return element.group === this;
  }

  public equals(other: Group<AdditiveGroupElement>): boolean {
    return other instanceof AdditiveGroup;
  }
}
