/** Source-only native DOM selector map, no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#duration": HTMLSelectElement;
  readonly "#start": HTMLButtonElement;
  readonly "#pause": HTMLButtonElement;
  readonly "#reset": HTMLButtonElement;
  readonly "#ring": SVGCircleElement;
  readonly "#time": SVGTextElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
