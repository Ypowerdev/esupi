export type Status =
| 'scheduled'
| 'completed'
| 'canceled'
| 'no-decision'
  | 'no-report';

export interface StatusIconProps {
  status?: Status;
}
