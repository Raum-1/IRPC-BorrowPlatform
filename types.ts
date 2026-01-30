export interface LendingRecord {
  id: string; // Synthetic ID for React keys
  User_ID: string;
  Borrow_Date: number; // Timestamp
  Return_Date?: number; // Timestamp (Optional target return date)
  Department: string;
  Item_Type: string;
  Status: LendingStatus | string;
  Condition: string;
}

export enum LendingStatus {
  OnTime = "On-Time",
  Late = "Late",
  NeverReturned = "Never Returned"
}

export enum Condition {
  Good = "Good",
  Scratched = "Scratched",
  Broken = "Broken",
  Null = "Null",
  Unknown = "Unknown"
}

export interface Stats {
  total: number;
  late: number;
  onTime: number;
}