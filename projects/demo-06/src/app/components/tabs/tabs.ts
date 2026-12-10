import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'alc-tabs',
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      max-width: 500px;
      margin: 0 auto;
    }

    section[aria-label='Tabs'] {
      ul[role='tablist'] {
        display: flex;
        list-style: none;
        margin: 0;
        padding: 0;
      }

      li[role='tab'] {
        flex: 1 0 auto;
        text-align: center;
        padding: 0.5rem 1rem;
        cursor: pointer;
        border-inline: 1px solid color-mix(in srgb, black 40%, transparent);
        border-block-start: 1px solid color-mix(in srgb, black 40%, transparent);
        border-radius: 0.5rem 0.5rem 0 0;
        &:not(.selected) {
          border-block-end: 1px solid color-mix(in srgb, black 40%, transparent);
        }
        &.selected {
          span {
            font-weight: bold;
            border-block-end: 2px solid color-mix(in srgb, black 40%, transparent);
          }
        }
      }

      li.spacer {
        flex: 0 0 0.2rem;
        padding: 0;
        border-inline: none;
        border-block-start: none;
          border-block-end: 1px solid color-mix(in srgb, black 40%, transparent);
      }
    }

    section[role='tabpanel'] {
      border-inline: 1px solid color-mix(in srgb, black 40%, transparent);
      border-block-end: 1px solid color-mix(in srgb, black 40%, transparent);
      padding: 1rem;
    }
  `,
  template: `
    <section aria-label="Tabs">
      <ul aria-label="Tab list" role="tablist">
        <li
          aria-label="tab"
          role="tab"
          [class.selected]="selectedTab() === 'movie'"
          (click)="selectTab('movie')"
        >
          <span>Movie</span>
        </li>

        <li class="spacer"></li>

        <li
          aria-label="tab"
          role="tab"
          [class.selected]="selectedTab() === 'cast'"
          (click)="selectTab('cast')"
        >
          <span>Cast</span>
        </li>

        <li class="spacer"></li>

        <li
          aria-label="tab"
          role="tab"
          [class.selected]="selectedTab() === 'reviews'"
          (click)="selectTab('reviews')"
        >
          <span>Reviews</span>
        </li>
      </ul>
    </section>

    @switch (selectedTab()) {
      @case ('movie') {
        <section role="tabpanel" aria-label="Movie">
          <ng-template class="tab-content">Panel 1</ng-template>
          <h3>Movie</h3>
        </section>
      }
      @case ('cast') {
        <section role="tabpanel" aria-label="Cast">
          <ng-template class="tab-content">Panel 2</ng-template>
          <h3>Cast</h3>
        </section>
      }
      @case ('reviews') {
        <section role="tabpanel" aria-label="Reviews">
          <ng-template class="tab-content">Panel 3</ng-template>
          <h3>Reviews</h3>
        </section>
      }
    }
  `,
})
export class Tabs {
  protected readonly selectedTab = signal('movie');

  selectTab(tab: string) {
    this.selectedTab.set(tab);
  }
}
