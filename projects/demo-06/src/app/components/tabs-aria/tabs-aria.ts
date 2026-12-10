import { TabList, Tabs, Tab, TabPanel, TabContent } from '@angular/aria/tabs';
import { Component, signal } from '@angular/core';

@Component({
  imports: [Tabs, TabList, Tab, TabPanel, TabContent],
  selector: 'alc-tabs-aria',
  styles: `
    :host {
      display: flex;
      flex-direction: column;
      max-width: 500px;
      margin: 0 auto;
    }

    section[aria-label='Tabs'] {
      ul[ngTabList] {
        display: flex;
        list-style: none;
        margin: 0;
        padding: 0;
      }

      li[ngTab] {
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

    section[ngTabPanel][tabindex='0'] {
      border-inline: 1px solid color-mix(in srgb, black 40%, transparent);
      border-block-end: 1px solid color-mix(in srgb, black 40%, transparent);
      padding: 1rem;
    }
  `,
  template: `
    <div ngTabs>
      <section aria-label="Tabs">
        <ul aria-label="tablist" ngTabList selectedTab="movie">
          <li
            aria-label="tab"
            ngTab
            value="movie"
            /* role="tab"
          [aria-selected]="selectedTab() === 'movie'"
          (click)="selectTab('movie')" */
          >
            <span>Movie</span>
          </li>

          <li class="spacer"></li>

          <li
            aria-label="tab"
            ngTab
            value="cast"
            /* role="tab"
          [aria-selected]="selectedTab() === 'cast'"
          (click)="selectTab('cast')" */
          >
            <span>Cast</span>
          </li>

          <li class="spacer"></li>

          <li
            aria-label="tab"
            ngTab
            value="reviews"
            /* role="tab"
          [aria-selected]="selectedTab() === 'reviews'"
          (click)="selectTab('reviews')" */
          >
            <span>Reviews</span>
          </li>
        </ul>
      </section>

      <section aria-label="Movie" ngTabPanel value="movie" /* role="tabpanel"  */>
        <ng-template ngTabContent>
          <h3>Movie</h3>
        </ng-template>
      </section>

      <section aria-label="Cast" ngTabPanel value="cast" /* role="tabpanel"  */>
        <ng-template ngTabContent>
          <h3>Cast</h3>
        </ng-template>
      </section>

      <section aria-label="Reviews" ngTabPanel value="reviews" /* role="tabpanel"  */>
        <ng-template ngTabContent>
          <h3>Reviews</h3>
        </ng-template>
      </section>
    </div>
  `,
})
export class TabsAria {
  // protected readonly selectedTab = signal('movie');

  // selectTab(tab: string) {
  //   this.selectedTab.set(tab);
  // }
}
