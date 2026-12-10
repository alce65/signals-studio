import { Component, signal } from '@angular/core';

type Tabs = 'movie' | 'cast' | 'reviews';

@Component({
  imports: [],
  selector: 'alc-tabs-accessible',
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
        &[aria-selected='false'] {
          border-block-end: 1px solid color-mix(in srgb, black 40%, transparent);
        }
        &[aria-selected='true'] {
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
      <ul
        aria-label="Tab list"
        role="tablist"
        tabindex="-1"
        (keydown)="handleTabListKeyDown($event)"
        aria-orientation="horizontal"
      >
        <li
          aria-label="tab"
          role="tab"
          id="movie-tab"
          aria-controls="movie-pane"
          [aria-selected]="selectedTab() === 'movie'"
          (click)="selectTab('movie')"
          [tabindex]="selectedTab() === 'movie' ? 0 : -1"
          (keydown)="handleTabKeyDown($event, 'movie')"
        >
          <span>Movie</span>
        </li>

        <li class="spacer"></li>

        <li
          aria-label="tab"
          role="tab"
          id="cast-tab"
          aria-controls="cast-pane"
          [aria-selected]="selectedTab() === 'cast'"
          (click)="selectTab('cast')"
          [tabindex]="selectedTab() === 'cast' ? 0 : -1"
          (keydown)="handleTabKeyDown($event, 'cast')"
        >
          <span>Cast</span>
        </li>

        <li class="spacer"></li>

        <li
          aria-label="tab"
          role="tab"
          id="reviews-tab"
          aria-controls="reviews-pane"
          [aria-selected]="selectedTab() === 'reviews'"
          (click)="selectTab('reviews')"
          [tabindex]="selectedTab() === 'reviews' ? 0 : -1"
          (keydown)="handleTabKeyDown($event, 'reviews')"
        >
          <span>Reviews</span>
        </li>
      </ul>
    </section>

    @switch (selectedTab()) {
      @case ('movie') {
        <section
          role="tabpanel"
          id="movie-pane"
          aria-labelledby="movie-tab"
          [tabindex]="selectedTab() === 'movie' ? 0 : -1"
        >
          <ng-template class="tab-content">Panel 1</ng-template>
          <h3>Movie</h3>
        </section>
      }
      @case ('cast') {
        <section
          role="tabpanel"
          id="cast-pane"
          aria-labelledby="cast-tab"
          [tabindex]="selectedTab() === 'cast' ? 0 : -1"
        >
          <ng-template class="tab-content">Panel 2</ng-template>
          <h3>Cast</h3>
        </section>
      }
      @case ('reviews') {
        <section
          role="tabpanel"
          id="reviews-pane"
          aria-labelledby="reviews-tab"
          [tabindex]="selectedTab() === 'reviews' ? 0 : -1"
        >
          <ng-template class="tab-content">Panel 3</ng-template>
          <h3>Reviews</h3>
        </section>
      }
    }
  `,
})
export class TabsAccessible {
  protected readonly selectedTab = signal('movie');

  protected readonly tabs: readonly Tabs[] = ['movie', 'cast', 'reviews'] as const;
  protected readonly focusedTabIndex = signal(0);

  selectTab(tab: string) {
    this.selectedTab.set(tab);
  }

  protected handleTabListKeyDown(event: KeyboardEvent) {
    const { key } = event;
    switch (key) {
      case 'ArrowRight':
        event.preventDefault();
        this.#focusNextTab();
        break;
      case 'ArrowLeft':
        event.preventDefault();
        this.#focusPreviousTab();
        break;
      case 'Home':
        event.preventDefault();
        this.#focusFirstTab();
        break;
      case 'End':
        event.preventDefault();
        this.#focusLastTab();
        break;
      default:
        break;
    }
  }

  protected handleTabKeyDown(event: KeyboardEvent, tabId: Tabs) {
    const { key } = event;

    if (key === 'Enter' || key === ' ') {
      event.preventDefault();
      this.selectTab(tabId);
    }
  }

  #focusNextTab() {
    const currentIndex = this.focusedTabIndex();
    const nextIndex = currentIndex < this.tabs.length - 1 ? currentIndex + 1 : 0;
    this.#focusTabByIndex(nextIndex);
  }

  #focusPreviousTab() {
    const currentIndex = this.focusedTabIndex();
    const previousIndex = currentIndex > 0 ? currentIndex - 1 : this.tabs.length - 1;
    this.#focusTabByIndex(previousIndex);
  }

  #focusFirstTab() {
    this.#focusTabByIndex(0);
  }

  #focusLastTab() {
    this.#focusTabByIndex(this.tabs.length - 1);
  }

  #focusTabByIndex(index: number) {
    this.focusedTabIndex.set(index);
    const tabId = this.tabs[index];
    if (tabId) {
      const tabElement = document.getElementById(`${tabId}-tab`);
      if (tabElement) {
        tabElement.focus();
      }
    }
  }
}
