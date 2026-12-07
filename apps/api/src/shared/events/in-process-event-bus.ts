import { Injectable, Logger } from '@nestjs/common';
import type { EventBus, EventHandler } from './event-bus.interface.js';

@Injectable()
export class InProcessEventBus implements EventBus {
  private readonly logger = new Logger('InProcessEventBus');
  private handlers = new Map<string, EventHandler[]>();

  subscribe(type: string, handler: EventHandler): void {
    if (!this.handlers.has(type)) {
      this.handlers.set(type, []);
    }
    this.handlers.get(type)!.push(handler);
  }

  async publish(event: Record<string, unknown>): Promise<void> {
    const type = event.type as string;
    const handlers = this.handlers.get(type) || [];

    for (const handler of handlers) {
      try {
        await Promise.resolve(handler.handle(event));
      } catch (error) {
        this.logger.error(
          `Handler error for event type "${type}": ${error instanceof Error ? error.message : String(error)}`,
          error instanceof Error ? error.stack : undefined,
        );
      }
    }
  }
}
