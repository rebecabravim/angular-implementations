import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';
import { AppIconButtonComponent } from './app-icon-button.component';

@Component({
  selector: 'app-shell-topbar',
  standalone: true,
  imports: [AppIconButtonComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <header class="topbar">
      <div>
        <img src="/favicon.ico" alt="Angular icon" class="topbar__logo" />
      </div>

      <div class="topbar__action">
        <div class="topbar__chip">
          <span class="material-symbols-outlined" style="font-size: 20px;">
            location_on
          </span>
          <strong [attr.title]="regionalLabel()">{{ regionalLabel() }}</strong>
        </div>

        <div class="topbar__user">
          <strong>{{ nome() ?? 'Angular Author' }}</strong>
        </div>

        <div class="topbar__avatar" [attr.title]="nome()">
          {{ userInitials() }}
        </div>

        <app-icon-button icon="logout" (clicked)="logoutClicked.emit()" />
      </div>
    </header>
  `,
  styles: `
    .topbar {
      height: 88px;
      width: 100%;
      background-color: var(--surface);
      padding: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      border-bottom: 1px solid var(--line);
    }

    .topbar__logo {
      width: 48px;
      height: 48px;
      object-fit: contain;
      flex-shrink: 0;
      border-radius: 14px;
      background: var(--surface-muted);
      padding: 6px;
    }

    .topbar__action {
      display: flex;
      align-items: center;
      height: 100%;
      gap: 12px;
    }

    .topbar__chip {
      min-height: 34px;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 0 12px;
      border-radius: 999px;
      background: var(--surface-muted);
      color: var(--text-muted);
      border: 1px solid var(--line);
    }

    .topbar__user {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding-left: 14px;
      border-left: 1px solid var(--line);
      color: var(--text-muted);
    }

    .topbar__avatar {
      width: 30px;
      height: 30px;
      display: grid;
      place-items: center;
      border-radius: 999px;
      background: var(--accent-soft);
      color: var(--accent);
      font-size: 0.68rem;
      font-weight: 800;
    }

    strong {
      font-size: 0.8rem;
    }

    @media (max-width: 700px) {
      .topbar__user {
        display: none;
      }
    }

    @media (max-width: 490px) {
      .topbar__chip {
        display: none;
      }
    }
  `,
})
export class AppShellTopbarComponent {
  readonly nome = input<string | null | undefined>();
  readonly userInitials = input<string>('...');
  readonly regionalLabel = input<string>('Workspace nao informado');
  readonly logoutClicked = output<void>();
}
