export enum CaseStatus {
  ACTIVE = 'Active',
  CLOSED = 'Closed',
  PENDING = 'Pending',
  ARCHIVED = 'Archived',
}

export class Case {
  constructor(
    public readonly id: string,
    public readonly clientName: string,
    public readonly status: CaseStatus,
    public readonly startDate: Date,
    public readonly description: string,
    public readonly folderNumber: string,
  ) {}
}
