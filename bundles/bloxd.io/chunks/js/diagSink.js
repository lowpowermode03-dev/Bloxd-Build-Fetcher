export const id = 40;
export const ids = [40];
export const modules = {
  42203: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      DUMP_GAP_MS: () => Dt,
      DiagSink: () => Ut,
      ITEM_GAP_MS: () => St,
      ITEM_METADATA_BYTES: () => Yt,
      MAX_LINE_CHARS: () => gt,
      MAX_MESSAGE_BYTES: () => Nt
    });
    const kt = "bloxdDiagSinkDays",
      St = 4e4,
      Nt = 2048,
      gt = 400,
      Lt = 262144,
      Yt = 1500,
      Dt = 6e5,
      dt = new TextEncoder;

    function xt(tt) {
      return dt.encode(tt).length
    }

    function nt(tt) {
      return Yt + xt(tt)
    }
    class Ut {
      constructor(tt, rt) {
        this.claim = tt, this.deps = rt, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = rt.now()
      }
      start() {
        setInterval((() => {
          this.kn()
        }), St), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(tt) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(tt) {
          const rt = tt.replace(/\n/g, " | ");
          if (rt.length <= gt) return rt;
          let Bt = gt - 3;
          const kt = rt.charCodeAt(Bt - 1);
          return kt >= 55296 && kt <= 56319 && Bt--, `${rt.slice(0,Bt)}...`
        }(tt)) : this.dropped = !0)
      }
      kn() {
        this.deps.now() - this.lastDumpMs >= Dt && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < St - 1e3) return;
        const tt = this.readDay(),
          rt = [];
        let Bt = 0,
          kt = null;
        for (const St of this.queue) {
          const gt = xt(St) + (rt.length > 0 ? 1 : 0);
          if (Bt + gt > Nt) break;
          const Dt = Yt + Bt + gt;
          if (this.pageBytes + Dt > Lt) {
            kt = "page";
            break
          }
          if (!this.dayFits(tt, rt.length + 1, Dt)) {
            kt = "day";
            break
          }
          rt.push(St), Bt += gt
        }
        null === kt && this.dropped && rt.length === this.queue.length && (kt = "page"), this.queue.splice(0, rt.length), rt.length > 0 && !this.sendCharged(tt, rt.join("\n"), rt.length, "lines") || null !== kt && this.stopAt(kt, tt)
      }
      queueDumps() {
        for (const [tt, rt] of this.deps.dumps()) {
          const Bt = rt.split("\n").slice(0, 20),
            kt = Bt.join("\n");
          if (this.sentDumps.get(tt) !== kt) {
            this.sentDumps.set(tt, kt);
            for (const rt of Bt) this.add(`[dump:${tt}] ${rt}`)
          }
        }
      }
      stopAt(tt, rt) {
        this.stopped = !0, this.queue.length = 0;
        const Bt = "page" === tt ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === tt) {
          if (rt.capSent) return;
          rt.capSent = !0
        } else if (!this.dayFits(rt, 1, nt(Bt))) return;
        this.sendCharged(rt, Bt, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(tt, rt, Bt) {
        return tt.lines + rt <= this.claim.perClientLines && tt.bytes + Bt <= this.dayBytes()
      }
      readDays() {
        var tt;
        return null !== (tt = this.deps.storage.getItem(kt)) && void 0 !== tt ? tt : {}
      }
      readDay() {
        const tt = new Date(this.deps.now()).toISOString().slice(0, 10),
          rt = this.readDays()[this.claim.claimId];
        return (null === rt || void 0 === rt ? void 0 : rt.day) === tt ? rt : {
          day: tt,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(tt) {
        const rt = Object.fromEntries(Object.entries(this.readDays()).filter((rt => {
          let [, Bt] = rt;
          return Bt.day === tt.day
        })));
        return rt[this.claim.claimId] = tt, this.deps.storage.setItem(kt, rt)
      }
      sendCharged(tt, rt, Bt, kt) {
        const St = nt(rt);
        return tt.lines += Bt, tt.bytes += St, this.writeDay(tt) ? (this.pageLines += Bt, this.pageBytes += St, this.lastSentMs = this.deps.now(), this.deps.send(rt, {
          diag_kind: kt
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);