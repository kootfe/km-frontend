declare const __dice__: unique symbol;
export type Dice = string & { readonly [__dice__]: true };

export function dice(s: string): Dice {
    if (!/^(\d+d\d+|d+)([+-](\d+d\d+|\d+))*[AD]?$/.test(s))
        throw new Error(`Invalid dice notation: "${s}"`);
    return s as Dice;
}
