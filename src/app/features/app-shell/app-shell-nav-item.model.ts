export interface AppShellNavItem {
  readonly label: string;
  readonly icon: string;
  readonly route?: string;
  readonly defaultRoute?: string;
  readonly children?: readonly AppShellNavItem[];
}
