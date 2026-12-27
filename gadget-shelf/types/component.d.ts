/** Source-only native DOM selector map, no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#kind": HTMLSelectElement;
  readonly "#display": HTMLButtonElement;
  readonly "#storage": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#shelves": HTMLDivElement;
  readonly "#count": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
