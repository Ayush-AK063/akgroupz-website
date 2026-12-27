import * as THREE from "three";
import { Board } from "./board";
import { clamp, outBack } from "./math";
import { tell, now } from "../store";

/* The board that can really be played, by the rules of the app: three hearts, and an arrow only leaves when its way is free. */
export class Play {
  root = new THREE.Group();
  board: Board;
  private jobs: { i: number; t: number; far: number; free: boolean }[] = [];
  private pop = 1;
  private next: { level: number; wait: number } | null = null;
  private hearts = 3;
  hover = -1;
  hinted = -1;
  busy = true;
  onWin = () => {};

  constructor(level: number) {
    this.board = new Board(level);
    this.root.add(this.board.group);
    this.report("on");
  }
  private report(state: "on" | "won" | "lost") {
    const { board } = this;
    tell({ play: { level: board.level, left: board.arrows.filter((a) => !a.gone).length, total: board.arrows.length, hearts: this.hearts, state } });
  }
  load(level: number, wait = 0) {
    this.next = { level, wait };
    this.busy = true;
  }
  tap(i: number) {
    const { board } = this;
    if (i < 0 || this.next || now().play.state !== "on" || board.arrows[i].gone || this.jobs.some((j) => j.i === i)) return;
    const stop = board.blocker(i);
    this.hinted = -1;
    this.busy = true;
    if (stop) {
      this.jobs.push({ i, t: 0, far: stop.gap + 0.32, free: false });
      this.hearts--;
      this.report(this.hearts ? "on" : "lost");
      if (!this.hearts) this.load(board.level, 1.5);
    } else {
      board.take(i);
      this.jobs.push({ i, t: 0, far: board.arrows[i].far, free: true });
      const left = board.arrows.some((a) => !a.gone);
      this.report(left ? "on" : "won");
      if (!left) this.onWin();
    }
  }
  hint() {
    const free = this.board.free();
    this.hinted = this.hinted >= 0 && free.length > 1 ? free[(free.indexOf(this.hinted) + 1) % free.length] : (free[0] ?? -1);
    this.busy = true;
    return this.hinted;
  }
  update(dt: number, time: number) {
    const { board } = this;
    if (this.next && (this.next.wait -= dt) <= 0) {
      this.pop -= dt * 5;
      if (this.pop <= 0) {
        board.dispose();
        this.board = new Board(this.next.level);
        this.root.add(this.board.group);
        this.jobs = [];
        this.next = null;
        this.pop = 0;
        this.hearts = 3;
        this.hover = this.hinted = -1;
        this.report("on");
      }
    } else if (!this.next && this.pop < 1) this.pop = Math.min(1, this.pop + dt * 1.9);
    this.board.group.scale.setScalar(Math.max(0.001, this.next ? clamp(this.pop) : outBack(clamp(this.pop))));
    if (this.pop < 1) this.board.dirty = true;
    if (this.board !== board) return;
    for (const j of this.jobs) {
      j.t += dt;
      if (j.free) board.move(j.i, Math.min(j.far, j.far * (j.t / 0.85) ** 2.1 + j.t * 1.5));
      else {
        const k = clamp(j.t / 0.42);
        board.move(j.i, k >= 1 ? 0 : j.far * Math.sin(Math.PI * k));
        board.glow(j.i, k >= 1 ? 0 : 1 - k, 0);
      }
    }
    this.jobs = this.jobs.filter((j) => (j.free ? board.arrows[j.i].off < j.far : j.t < 0.42));
    board.arrows.forEach((a, i) => {
      if (a.gone || this.jobs.some((j) => j.i === i)) return;
      board.glow(i, 0, i === this.hinted ? 1.6 + Math.sin(time * 6) * 1.1 : i === this.hover ? 1.2 : 0);
    });
    this.busy = this.jobs.length > 0 || this.pop < 1 || !!this.next;
  }
}
