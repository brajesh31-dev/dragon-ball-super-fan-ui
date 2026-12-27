/** Source-only native DOM selector map, no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#event": HTMLInputElement;
  readonly "#name": HTMLInputElement;
  readonly "#day": HTMLInputElement;
  readonly "#color": HTMLSelectElement;
  readonly "#export": HTMLButtonElement;
  readonly "#postcard": SVGSVGElement;
  readonly "#title": SVGTextElement;
  readonly "#guest": SVGTextElement;
  readonly "#date": SVGTextElement;
  readonly "#accent": SVGRectElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
