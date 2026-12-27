/** Source-only native DOM selector map, no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#slot": HTMLSelectElement;
  readonly "#assign": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#lockers": HTMLDivElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
