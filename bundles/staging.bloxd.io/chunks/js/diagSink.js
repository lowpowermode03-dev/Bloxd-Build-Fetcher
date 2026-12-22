export const id = 40;
export const ids = [40];
export const modules = {
  42007: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      DUMP_GAP_MS: () => dk,
      DiagSink: () => nk,
      ITEM_GAP_MS: () => hk,
      ITEM_METADATA_BYTES: () => Jk,
      MAX_LINE_CHARS: () => xk,
      MAX_MESSAGE_BYTES: () => ck
    });
    const Qk = "bloxdDiagSinkDays",
      hk = 4e4,
      ck = 2048,
      xk = 400,
      Hk = 262144,
      Jk = 1500,
      dk = 6e5,
      Zk = new TextEncoder;

    function jk(kk) {
      return Zk.encode(kk).length
    }

    function Mk(kk) {
      return Jk + jk(kk)
    }
    class nk {
      constructor(kk, mk) {
        this.claim = kk, this.deps = mk, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = mk.now()
      }
      start() {
        setInterval((() => {
          this.kM()
        }), hk), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(kk) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(kk) {
          const mk = kk.replace(/\n/g, " | ");
          if (mk.length <= xk) return mk;
          let Gk = xk - 3;
          const Qk = mk.charCodeAt(Gk - 1);
          return Qk >= 55296 && Qk <= 56319 && Gk--, `${mk.slice(0,Gk)}...`
        }(kk)) : this.dropped = !0)
      }
      kM() {
        this.deps.now() - this.lastDumpMs >= dk && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < hk - 1e3) return;
        const kk = this.readDay(),
          mk = [];
        let Gk = 0,
          Qk = null;
        for (const hk of this.queue) {
          const xk = jk(hk) + (mk.length > 0 ? 1 : 0);
          if (Gk + xk > ck) break;
          const dk = Jk + Gk + xk;
          if (this.pageBytes + dk > Hk) {
            Qk = "page";
            break
          }
          if (!this.dayFits(kk, mk.length + 1, dk)) {
            Qk = "day";
            break
          }
          mk.push(hk), Gk += xk
        }
        null === Qk && this.dropped && mk.length === this.queue.length && (Qk = "page"), this.queue.splice(0, mk.length), mk.length > 0 && !this.sendCharged(kk, mk.join("\n"), mk.length, "lines") || null !== Qk && this.stopAt(Qk, kk)
      }
      queueDumps() {
        for (const [kk, mk] of this.deps.dumps()) {
          const Gk = mk.split("\n").slice(0, 20),
            Qk = Gk.join("\n");
          if (this.sentDumps.get(kk) !== Qk) {
            this.sentDumps.set(kk, Qk);
            for (const mk of Gk) this.add(`[dump:${kk}] ${mk}`)
          }
        }
      }
      stopAt(kk, mk) {
        this.stopped = !0, this.queue.length = 0;
        const Gk = "page" === kk ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === kk) {
          if (mk.capSent) return;
          mk.capSent = !0
        } else if (!this.dayFits(mk, 1, Mk(Gk))) return;
        this.sendCharged(mk, Gk, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(kk, mk, Gk) {
        return kk.lines + mk <= this.claim.perClientLines && kk.bytes + Gk <= this.dayBytes()
      }
      readDays() {
        var kk;
        return null !== (kk = this.deps.storage.getItem(Qk)) && void 0 !== kk ? kk : {}
      }
      readDay() {
        const kk = new Date(this.deps.now()).toISOString().slice(0, 10),
          mk = this.readDays()[this.claim.claimId];
        return (null === mk || void 0 === mk ? void 0 : mk.day) === kk ? mk : {
          day: kk,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(kk) {
        const mk = Object.fromEntries(Object.entries(this.readDays()).filter((mk => {
          let [, Gk] = mk;
          return Gk.day === kk.day
        })));
        return mk[this.claim.claimId] = kk, this.deps.storage.setItem(Qk, mk)
      }
      sendCharged(kk, mk, Gk, Qk) {
        const hk = Mk(mk);
        return kk.lines += Gk, kk.bytes += hk, this.writeDay(kk) ? (this.pageLines += Gk, this.pageBytes += hk, this.lastSentMs = this.deps.now(), this.deps.send(mk, {
          diag_kind: Qk
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);