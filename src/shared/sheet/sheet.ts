import type { Dice } from "../dice";

export type SheetTypes = "section" | "dice" | "string" | "int" | "checkbox" | "maxedInt";
export type SheetData = Sheet[] | string | number | Dice | boolean;
export interface Sheet {
    name: string,
    type: SheetTypes,
    data?: SheetData,
    max?: number,
}
