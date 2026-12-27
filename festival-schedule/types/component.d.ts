/** Source-only native DOM selector map, no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#name": HTMLInputElement;
  readonly "#time": HTMLInputElement;
  readonly "#duration": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#undo": HTMLButtonElement;
  readonly "#events": HTMLDivElement;
  readonly "#conflicts": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
