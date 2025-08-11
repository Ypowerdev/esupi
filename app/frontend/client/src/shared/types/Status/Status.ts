export type Status = "completed" | "no-report" | "no-decision" | undefined;

export interface StatusIconProps {
  status?: Status;
}
