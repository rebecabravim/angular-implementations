import {
  ChangeDetectionStrategy,
  Component,
  input,
  output,
} from '@angular/core';

@Component({
  selector: 'app-shell-icon-button',
  standalone: true,
  imports: [],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: `
    <button
      type="button"
      class="icon-button"
      [disabled]="disabled()"
      (click)="clicked.emit($event)"
    >
      <span class="material-symbols-outlined">{{ icon() }}</span>
    </button>
  `,
  styles: `
    .icon-button {
      width: var(--control-height-md);
      height: var(--control-height-md);
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 1px solid var(--line);
      border-radius: 8px;
      background: var(--surface);
      color: var(--text);
      cursor: pointer;
      transition:
        background 0.15s ease,
        color 0.15s ease,
        border-color 0.15s ease;
    }

    .icon-button:hover:not(:disabled) {
      background: var(--surface-muted);
      border-color: var(--accent-border);
      color: var(--accent);
    }

    .icon-button:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    .material-symbols-outlined {
      font-size: 20px;
    }
  `,
})
export class AppShellIconButtonComponent {
  readonly icon = input.required<string>();
  readonly disabled = input<boolean>(false);
  readonly clicked = output<MouseEvent>();
}
