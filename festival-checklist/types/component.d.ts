/** Source-only native DOM selector map, no runtime exports/custom events. */
export interface ChapterSelectors {
  readonly "#task": HTMLInputElement;
  readonly "#add": HTMLButtonElement;
  readonly "#todo": HTMLInputElement;
  readonly "#clear": HTMLButtonElement;
  readonly "#save": HTMLButtonElement;
  readonly "#list": HTMLDivElement;
  readonly "#progress": HTMLProgressElement;
  readonly "#progress-text": HTMLParagraphElement;
  readonly "#summary": HTMLSpanElement;
  readonly "#status": HTMLParagraphElement;
}
