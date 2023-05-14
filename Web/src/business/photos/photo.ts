import { Category } from "../categories/category";

export class Photo {
  constructor(
    public readonly id: string,
    public readonly name: string,
    public readonly model: string,
    public readonly photographer: string,
    public readonly category: Category,
    public readonly description: string,
    public order: number,
    public readonly linkBefore: string,
    public readonly linkAfter: string
  ) {}
}