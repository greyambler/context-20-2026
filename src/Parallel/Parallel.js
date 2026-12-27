export class Parallel {
  constructor(limit = Infinity) {
    if (limit !== Infinity && (!Number.isInteger(limit) || limit < 1)) {
      throw new Error('Лимит должен быть целым числом >= 1');
    }
    this.limit = limit;
    this.jobs = [];
    this.results = [];
    this.nextIndex = 0;
    this.running = 0;
    this.finished = 0;
    this.doneCallbacks = [];
  }

  job(fn) {
    this.jobs.push(fn);
    return this;
  }

  done(cb) {
    this.doneCallbacks.push(cb);
    if (this.jobs.length === 0) {
      // пустой запуск — асинхронно
      setTimeout(() => cb([]), 0);
      return this;
    }

    this._schedule();
    return this;
  }

  _schedule() {
    while (this.running < this.limit && this.nextIndex < this.jobs.length) {
      const index = this.nextIndex++;
      this.running++;

      this.jobs[index]((result) => {
        this.results[index] = result;
        this.running--;
        this.finished++;

        this._maybeFinish();
        this._schedule();
      });
    }
  }

  _maybeFinish() {
    if (this.finished === this.jobs.length) {
      const callbacks = this.doneCallbacks.splice(0);
      callbacks.forEach((cb) => cb(this.results));
    }
  }
}
