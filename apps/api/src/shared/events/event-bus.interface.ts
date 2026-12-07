export const EVENT_BUS = Symbol('EVENT_BUS');

export interface EventHandler {
  handle(event: Record<string, unknown>): Promise<void> | void;
}

export interface EventBus {
  publish(event: Record<string, unknown>): Promise<void>;
  subscribe(type: string, handler: EventHandler): void;
}
