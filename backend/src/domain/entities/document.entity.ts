export class Document {
  constructor(
    public readonly id: string,
    public readonly caseId: string,
    public readonly title: string,
    public readonly description: string,
    public readonly fileName: string,
    public readonly mimeType: string,
    public readonly size: number,
    public readonly uploadDate: Date,
    public readonly fileUrl: string,
  ) {}
}
