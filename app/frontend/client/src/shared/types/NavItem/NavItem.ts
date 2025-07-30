export interface INavItemProps {
  path: string;
  label: string;
  icon: React.ReactElement;
  isActive?: boolean;
  onClick?: () => void;
}
