export type Status =
  | "completed"
  | "no-report"
  | "no-decision"
  | "scheduled"
  | undefined;

export interface StatusIconProps {
  status?: Status;
}
