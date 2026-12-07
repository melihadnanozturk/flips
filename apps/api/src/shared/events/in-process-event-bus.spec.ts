import { describe, it, expect, beforeEach } from '@jest/globals';
import { InProcessEventBus } from './in-process-event-bus.js';
import type { EventHandler } from './event-bus.interface.js';

describe('InProcessEventBus', () => {
  let eventBus: InProcessEventBus;

  beforeEach(() => {
    eventBus = new InProcessEventBus();
  });

  it('should call subscribed handlers when event is published', async () => {
    const handlerCalls: Record<string, unknown>[] = [];
    const handler: EventHandler = {
      handle: (event) => {
        handlerCalls.push(event);
      },
    };

    eventBus.subscribe('test.event', handler);
    await eventBus.publish({ type: 'test.event', data: 'test' });

    expect(handlerCalls).toHaveLength(1);
    expect(handlerCalls[0]).toEqual({ type: 'test.event', data: 'test' });
  });

  it('should not break publish if a handler fails', async () => {
    const handlerCalls: string[] = [];

    const failingHandler: EventHandler = {
      handle: () => {
        throw new Error('Handler failed');
      },
    };

    const workingHandler: EventHandler = {
      handle: () => {
        handlerCalls.push('called');
      },
    };

    eventBus.subscribe('test.event', failingHandler);
    eventBus.subscribe('test.event', workingHandler);

    await expect(
      eventBus.publish({ type: 'test.event' }),
    ).resolves.toBeUndefined();

    expect(handlerCalls).toHaveLength(1);
  });

  it('should call multiple handlers for same event', async () => {
    const calls: number[] = [];

    eventBus.subscribe('test.event', {
      handle: () => calls.push(1),
    });

    eventBus.subscribe('test.event', {
      handle: () => calls.push(2),
    });

    await eventBus.publish({ type: 'test.event' });

    expect(calls).toEqual([1, 2]);
  });
});
