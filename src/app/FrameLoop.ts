/** Browser frame scheduling, independent from gameplay and Three.js. */
export type FrameCallback = (timestamp: number) => void;
export interface FrameLoopDriver {
  setAnimationLoop(callback: FrameCallback | null): void;
  now(): number;
  createChannel(): MessageChannel;
}
export class FrameLoop {
  private mode: 'vsync' | 'uncapped' | null = null;
  private channel: MessageChannel | null = null;
  private generation = 0;
  constructor(private readonly driver: FrameLoopDriver, private readonly frame: FrameCallback, private readonly resetTiming: FrameCallback) {}

  configure(vsync: boolean): void {
    const mode = vsync ? 'vsync' : 'uncapped';
    if (this.mode === mode) return;
    this.stop();
    this.mode = mode;
    const generation = this.generation;
    this.resetTiming(this.driver.now());
    if (vsync) {
      this.driver.setAnimationLoop(timestamp => {
        if (this.generation === generation) this.frame(timestamp);
      });
      return;
    }
    // MessageChannel avoids timer clamping without promising display refresh rates.
    const channel = this.driver.createChannel();
    this.channel = channel;
    channel.port1.onmessage = () => {
      if (this.generation !== generation) return;
      this.frame(this.driver.now());
      // A frame may itself switch settings. Never enqueue on a retired channel.
      if (this.generation === generation) channel.port2.postMessage(0);
    };
    channel.port2.postMessage(0);
  }

  stop(): void {
    this.generation++;
    this.mode = null;
    this.driver.setAnimationLoop(null);
    if (this.channel) {
      this.channel.port1.onmessage = null;
      this.channel.port1.close();
      this.channel.port2.close();
      this.channel = null;
    }
  }
}
