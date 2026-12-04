export type Status = "draft" | "published";

export interface VoidPeriod {
  id: string;
  start: string;
  end: string;
  title: string | null;
  nextSign?: string | null;
  status: Status;
}

export interface DailyNote {
  date: string;
  text: { tr: string; en?: string };
  status: Status;
}

export interface MonthInfo {
  month: string;
  status: Status;
}

export interface CalendarData {
  voidPeriods: VoidPeriod[];
  dailyNotes: DailyNote[];
  months: MonthInfo[];
}
