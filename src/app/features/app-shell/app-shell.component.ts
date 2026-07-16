import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { AppShellTopbarComponent } from '../app-shell-topbar.component';
import { AppShellSidebarComponent } from '../app-shell-sidebar.component';
import { APP_SHELL_NAV_ITEMS } from './app-shell-nav-items';

@Component({
  selector: 'app-app-shell',
  standalone: true,
  imports: [RouterOutlet, AppShellTopbarComponent, AppShellSidebarComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './app-shell.component.html',
  styleUrl: './app-shell.component.css',
})
export class AppShellComponent {
  readonly navItems = APP_SHELL_NAV_ITEMS;
  readonly isSidebarCollapsed = signal(false);

  toggleSidebar(): void {
    this.isSidebarCollapsed.update((value) => !value);
  }

  expandSidebar(): void {
    this.isSidebarCollapsed.set(false);
  }
}
