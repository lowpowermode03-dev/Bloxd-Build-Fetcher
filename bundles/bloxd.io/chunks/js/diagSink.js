export const id = 40;
export const ids = [40];
export const modules = {
  42675: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      DUMP_GAP_MS: () => Cw,
      DiagSink: () => Dw,
      ITEM_GAP_MS: () => Kw,
      ITEM_METADATA_BYTES: () => Sw,
      MAX_LINE_CHARS: () => vw,
      MAX_MESSAGE_BYTES: () => ow,
      PAGE_LINES: () => Ow
    });
    const sw = "bloxdDiagSinkDays",
      Kw = 4e4,
      ow = 2048,
      vw = 400,
      Ow = 500,
      Ww = 262144,
      Sw = 1500,
      Cw = 6e5,
      Hw = new TextEncoder;

    function bw(ww) {
      return Hw.encode(ww).length
    }

    function mw(ww) {
      return Sw + bw(ww)
    }
    class Dw {
      constructor(ww, dw) {
        this.claim = ww, this.deps = dw, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = dw.now()
      }
      start() {
        setInterval((() => {
          this.rb()
        }), Kw), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ww) {
        this.stopped || (this.pageLines + this.queue.length < Ow ? this.queue.push(function(ww) {
          const dw = ww.replace(/\n/g, " | ");
          if (dw.length <= vw) return dw;
          let xw = vw - 3;
          const sw = dw.charCodeAt(xw - 1);
          return sw >= 55296 && sw <= 56319 && xw--, `${dw.slice(0,xw)}...`
        }(ww)) : this.dropped = !0)
      }
      rb() {
        this.deps.now() - this.lastDumpMs >= Cw && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Kw - 1e3) return;
        const ww = this.readDay(),
          dw = [];
        let xw = 0,
          sw = null;
        for (const Kw of this.queue) {
          const vw = bw(Kw) + (dw.length > 0 ? 1 : 0);
          if (xw + vw > ow) break;
          const Ow = Sw + xw + vw;
          if (this.pageBytes + Ow > Ww) {
            sw = "page";
            break
          }
          if (!this.dayFits(ww, dw.length + 1, Ow)) {
            sw = "day";
            break
          }
          dw.push(Kw), xw += vw
        }
        null === sw && this.dropped && dw.length === this.queue.length && (sw = "page"), this.queue.splice(0, dw.length), dw.length > 0 && !this.sendCharged(ww, dw.join("\n"), dw.length, "lines") || null !== sw && this.stopAt(sw, ww)
      }
      queueDumps() {
        for (const [ww, dw] of this.deps.dumps()) {
          const xw = dw.split("\n").slice(0, 20),
            sw = xw.join("\n");
          if (this.sentDumps.get(ww) !== sw) {
            this.sentDumps.set(ww, sw);
            for (const dw of xw) this.add(`[dump:${ww}] ${dw}`)
          }
        }
      }
      stopAt(ww, dw) {
        this.stopped = !0, this.queue.length = 0;
        const xw = "page" === ww ? `diag_cap: the page's cap (${Ow} lines, 256 KB), so this page sends no more` : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ww) {
          if (dw.capSent) return;
          dw.capSent = !0
        } else if (!this.dayFits(dw, 1, mw(xw))) return;
        this.sendCharged(dw, xw, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ww, dw, xw) {
        return ww.lines + dw <= this.claim.perClientLines && ww.bytes + xw <= this.dayBytes()
      }
      readDays() {
        var ww;
        return null !== (ww = this.deps.storage.getItem(sw)) && void 0 !== ww ? ww : {}
      }
      readDay() {
        const ww = new Date(this.deps.now()).toISOString().slice(0, 10),
          dw = this.readDays()[this.claim.claimId];
        return (null === dw || void 0 === dw ? void 0 : dw.day) === ww ? dw : {
          day: ww,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ww) {
        const dw = Object.fromEntries(Object.entries(this.readDays()).filter((dw => {
          let [, xw] = dw;
          return xw.day === ww.day
        })));
        return dw[this.claim.claimId] = ww, this.deps.storage.setItem(sw, dw)
      }
      sendCharged(ww, dw, xw, sw) {
        const Kw = mw(dw);
        return ww.lines += xw, ww.bytes += Kw, this.writeDay(ww) ? (this.pageLines += xw, this.pageBytes += Kw, this.lastSentMs = this.deps.now(), this.deps.send(dw, {
          diag_kind: sw
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);