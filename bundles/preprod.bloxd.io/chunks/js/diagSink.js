export const id = 40;
export const ids = [40];
export const modules = {
  42625: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      DUMP_GAP_MS: () => nh,
      DiagSink: () => Hh,
      ITEM_GAP_MS: () => Vh,
      ITEM_METADATA_BYTES: () => Rh,
      MAX_LINE_CHARS: () => Oh,
      MAX_MESSAGE_BYTES: () => kh,
      PAGE_LINES: () => vh
    });
    const xh = "bloxdDiagSinkDays",
      Vh = 4e4,
      kh = 2048,
      Oh = 400,
      vh = 500,
      Zh = 262144,
      Rh = 1500,
      nh = 6e5,
      oh = new TextEncoder;

    function Wh(hh) {
      return oh.encode(hh).length
    }

    function Th(hh) {
      return Rh + Wh(hh)
    }
    class Hh {
      constructor(hh, bh) {
        this.claim = hh, this.deps = bh, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = bh.now()
      }
      start() {
        setInterval((() => {
          this.pW()
        }), Vh), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(hh) {
        this.stopped || (this.pageLines + this.queue.length < vh ? this.queue.push(function(hh) {
          const bh = hh.replace(/\n/g, " | ");
          if (bh.length <= Oh) return bh;
          let Bh = Oh - 3;
          const xh = bh.charCodeAt(Bh - 1);
          return xh >= 55296 && xh <= 56319 && Bh--, `${bh.slice(0,Bh)}...`
        }(hh)) : this.dropped = !0)
      }
      pW() {
        this.deps.now() - this.lastDumpMs >= nh && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Vh - 1e3) return;
        const hh = this.readDay(),
          bh = [];
        let Bh = 0,
          xh = null;
        for (const Vh of this.queue) {
          const Oh = Wh(Vh) + (bh.length > 0 ? 1 : 0);
          if (Bh + Oh > kh) break;
          const vh = Rh + Bh + Oh;
          if (this.pageBytes + vh > Zh) {
            xh = "page";
            break
          }
          if (!this.dayFits(hh, bh.length + 1, vh)) {
            xh = "day";
            break
          }
          bh.push(Vh), Bh += Oh
        }
        null === xh && this.dropped && bh.length === this.queue.length && (xh = "page"), this.queue.splice(0, bh.length), bh.length > 0 && !this.sendCharged(hh, bh.join("\n"), bh.length, "lines") || null !== xh && this.stopAt(xh, hh)
      }
      queueDumps() {
        for (const [hh, bh] of this.deps.dumps()) {
          const Bh = bh.split("\n").slice(0, 20),
            xh = Bh.join("\n");
          if (this.sentDumps.get(hh) !== xh) {
            this.sentDumps.set(hh, xh);
            for (const bh of Bh) this.add(`[dump:${hh}] ${bh}`)
          }
        }
      }
      stopAt(hh, bh) {
        this.stopped = !0, this.queue.length = 0;
        const Bh = "page" === hh ? `diag_cap: the page's cap (${vh} lines, 256 KB), so this page sends no more` : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === hh) {
          if (bh.capSent) return;
          bh.capSent = !0
        } else if (!this.dayFits(bh, 1, Th(Bh))) return;
        this.sendCharged(bh, Bh, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(hh, bh, Bh) {
        return hh.lines + bh <= this.claim.perClientLines && hh.bytes + Bh <= this.dayBytes()
      }
      readDays() {
        var hh;
        return null !== (hh = this.deps.storage.getItem(xh)) && void 0 !== hh ? hh : {}
      }
      readDay() {
        const hh = new Date(this.deps.now()).toISOString().slice(0, 10),
          bh = this.readDays()[this.claim.claimId];
        return (null === bh || void 0 === bh ? void 0 : bh.day) === hh ? bh : {
          day: hh,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(hh) {
        const bh = Object.fromEntries(Object.entries(this.readDays()).filter((bh => {
          let [, Bh] = bh;
          return Bh.day === hh.day
        })));
        return bh[this.claim.claimId] = hh, this.deps.storage.setItem(xh, bh)
      }
      sendCharged(hh, bh, Bh, xh) {
        const Vh = Th(bh);
        return hh.lines += Bh, hh.bytes += Vh, this.writeDay(hh) ? (this.pageLines += Bh, this.pageBytes += Vh, this.lastSentMs = this.deps.now(), this.deps.send(bh, {
          diag_kind: xh
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);