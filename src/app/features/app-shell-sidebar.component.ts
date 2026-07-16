import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AppShellIconButtonComponent } from './app-shell-icon-button.component';
import { AppShellNavItem } from './app-shell/app-shell-nav-item.model';

@Component({
  selector: 'app-shell-sidebar',
  standalone: true,
  imports: [AppShellIconButtonComponent, RouterLink, RouterLinkActive],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <aside class="sidebar" [class.sidebar--collapsed]="collapsed()">
      <div class="sidebar_header">
        <app-shell-icon-button icon="menu" (clicked)="toggleClicked.emit()" />

        @if (!collapsed()) {
          <div>
            <h1>Meu Projeto</h1>
            <p>DESCRIÇÃO QUALQUER</p>
          </div>
        }
      </div>

      <nav class="sidebar_nav">
        @for (item of items(); track $index) {
          @if (item.children?.length) {
            <div
              [class.div-group-children]="!collapsed()"
              routerLinkActive
              #rla="routerLinkActive"
            >
              <a
                class="sidebar_item"
                [class.cursor-pointer]="collapsed()"
                [class.active]="rla.isActive"
                [attr.title]="collapsed() ? item.label : null"
                (click)="onGroupClick(item)"
              >
                <span
                  class="material-symbols-outlined"
                  style="font-size: 20px;"
                >
                  {{ item.icon }}
                </span>
                @if (!collapsed()) {
                  <span>{{ item.label }}</span>
                }
              </a>

              @for (child of item.children; track $index) {
                <div [class.div-item-children]="!collapsed()">
                  <a
                    [class.sidebar_item]="!collapsed()"
                    [routerLink]="child.route"
                    routerLinkActive="active_children"
                  >
                    @if (!collapsed()) {
                      <span
                        class="material-symbols-outlined"
                        style="font-size: 18px;"
                      >
                        {{ child.icon }}
                      </span>
                      <span>{{ child.label }}</span>
                    }
                  </a>
                </div>
              }
            </div>
          } @else {
            <a
              class="sidebar_item"
              [routerLink]="item.route ?? item.defaultRoute ?? '/'"
              routerLinkActive="active"
              [attr.title]="collapsed() ? item.label : null"
            >
              <span class="material-symbols-outlined" style="font-size: 20px;">
                {{ item.icon }}
              </span>
              @if (!collapsed()) {
                <span>{{ item.label }}</span>
              }
            </a>
          }
        }
      </nav>
    </aside>
  `,
  styles: `
    :host {
      display: block;
    }

    .sidebar {
      height: 100dvh;
      display: grid;
      grid-template-rows: auto 1fr;
      width: 250px;
      background-color: var(--surface);
      padding: 20px 24px;
      position: sticky;
      top: 0;
      align-self: start;
    }

    .sidebar--collapsed {
      height: 100dvh;
      width: 88px;
      overflow: hidden;
      text-wrap: nowrap;
    }

    .sidebar_header {
      display: flex;
      align-items: center;
      gap: 12px;
      margin-bottom: 20px;
      min-height: 48px;
    }

    .sidebar_nav {
      display: grid;
      gap: 8px;
      align-content: start;
      overflow-y: auto;
    }

    .sidebar_item {
      display: flex;
      min-height: 38px;
      gap: 14px;
      align-items: center;
      padding-left: 10px;
      text-decoration: none;
    }

    .active {
      border-left-color: var(--accent);
      color: var(--accent);
      border-left: 3px solid;
    }

    .active_children {
      color: var(--accent);
    }

    .sidebar_item:hover {
      background: var(--surface-muted);
    }

    .div-group-children {
      display: grid;
      gap: 8px;
    }

    .div-item-children {
      padding-left: 34px;
    }

    .cursor-pointer {
      cursor: pointer;
    }

    h1 {
      margin: 0;
      margin-bottom: 3px;
      color: var(--accent);
      font-size: 1rem;
      font-weight: 800;
    }

    p {
      margin: 0;
      color: var(--text-muted);
      font-size: 0.6rem;
      font-weight: 800;
      letter-spacing: 0.16em;
    }

    span {
      font-size: 0.7rem;
      font-weight: 800;
      letter-spacing: 0.16em;
      text-transform: uppercase;
    }

    a {
      color: var(--text-muted);
    }
  `,
})
export class AppShellSidebarComponent {
  readonly items = input<readonly AppShellNavItem[]>([]);
  readonly collapsed = input<boolean>(false);
  readonly toggleClicked = output<void>();
  readonly requestExpand = output<void>();

  onGroupClick(item: AppShellNavItem): void {
    if (this.collapsed() && item.children?.length) {
      this.requestExpand.emit();
    }
  }
}
