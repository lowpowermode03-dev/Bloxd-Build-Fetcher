export const id = 40;
export const ids = [40];
export const modules = {
  42525: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      DUMP_GAP_MS: () => Km,
      DiagSink: () => bm,
      ITEM_GAP_MS: () => Xm,
      ITEM_METADATA_BYTES: () => cm,
      MAX_LINE_CHARS: () => nm,
      MAX_MESSAGE_BYTES: () => Om,
      PAGE_LINES: () => gm
    });
    const am = "bloxdDiagSinkDays",
      Xm = 4e4,
      Om = 2048,
      nm = 400,
      gm = 500,
      Ym = 262144,
      cm = 1500,
      Km = 6e5,
      ym = new TextEncoder;

    function em(mm) {
      return ym.encode(mm).length
    }

    function Fm(mm) {
      return cm + em(mm)
    }
    class bm {
      constructor(mm, xm) {
        this.claim = mm, this.deps = xm, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = xm.now()
      }
      start() {
        setInterval((() => {
          this.Py()
        }), Xm), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(mm) {
        this.stopped || (this.pageLines + this.queue.length < gm ? this.queue.push(function(mm) {
          const xm = mm.replace(/\n/g, " | ");
          if (xm.length <= nm) return xm;
          let Qm = nm - 3;
          const am = xm.charCodeAt(Qm - 1);
          return am >= 55296 && am <= 56319 && Qm--, `${xm.slice(0,Qm)}...`
        }(mm)) : this.dropped = !0)
      }
      Py() {
        this.deps.now() - this.lastDumpMs >= Km && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Xm - 1e3) return;
        const mm = this.readDay(),
          xm = [];
        let Qm = 0,
          am = null;
        for (const Xm of this.queue) {
          const nm = em(Xm) + (xm.length > 0 ? 1 : 0);
          if (Qm + nm > Om) break;
          const gm = cm + Qm + nm;
          if (this.pageBytes + gm > Ym) {
            am = "page";
            break
          }
          if (!this.dayFits(mm, xm.length + 1, gm)) {
            am = "day";
            break
          }
          xm.push(Xm), Qm += nm
        }
        null === am && this.dropped && xm.length === this.queue.length && (am = "page"), this.queue.splice(0, xm.length), xm.length > 0 && !this.sendCharged(mm, xm.join("\n"), xm.length, "lines") || null !== am && this.stopAt(am, mm)
      }
      queueDumps() {
        for (const [mm, xm] of this.deps.dumps()) {
          const Qm = xm.split("\n").slice(0, 20),
            am = Qm.join("\n");
          if (this.sentDumps.get(mm) !== am) {
            this.sentDumps.set(mm, am);
            for (const xm of Qm) this.add(`[dump:${mm}] ${xm}`)
          }
        }
      }
      stopAt(mm, xm) {
        this.stopped = !0, this.queue.length = 0;
        const Qm = "page" === mm ? `diag_cap: the page's cap (${gm} lines, 256 KB), so this page sends no more` : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === mm) {
          if (xm.capSent) return;
          xm.capSent = !0
        } else if (!this.dayFits(xm, 1, Fm(Qm))) return;
        this.sendCharged(xm, Qm, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(mm, xm, Qm) {
        return mm.lines + xm <= this.claim.perClientLines && mm.bytes + Qm <= this.dayBytes()
      }
      readDays() {
        var mm;
        return null !== (mm = this.deps.storage.getItem(am)) && void 0 !== mm ? mm : {}
      }
      readDay() {
        const mm = new Date(this.deps.now()).toISOString().slice(0, 10),
          xm = this.readDays()[this.claim.claimId];
        return (null === xm || void 0 === xm ? void 0 : xm.day) === mm ? xm : {
          day: mm,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(mm) {
        const xm = Object.fromEntries(Object.entries(this.readDays()).filter((xm => {
          let [, Qm] = xm;
          return Qm.day === mm.day
        })));
        return xm[this.claim.claimId] = mm, this.deps.storage.setItem(am, xm)
      }
      sendCharged(mm, xm, Qm, am) {
        const Xm = Fm(xm);
        return mm.lines += Qm, mm.bytes += Xm, this.writeDay(mm) ? (this.pageLines += Qm, this.pageBytes += Xm, this.lastSentMs = this.deps.now(), this.deps.send(xm, {
          diag_kind: am
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);