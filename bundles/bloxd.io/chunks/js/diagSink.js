export const id = 40;
export const ids = [40];
export const modules = {
  41620: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      DUMP_GAP_MS: () => qE,
      DiagSink: () => LE,
      ITEM_GAP_MS: () => OE,
      ITEM_METADATA_BYTES: () => DE,
      MAX_LINE_CHARS: () => lE,
      MAX_MESSAGE_BYTES: () => pE
    });
    const uE = "bloxdDiagSinkDays",
      OE = 4e4,
      pE = 2048,
      lE = 400,
      UE = 262144,
      DE = 1500,
      qE = 6e5,
      CE = new TextEncoder;

    function IE(EE) {
      return CE.encode(EE).length
    }

    function cE(EE) {
      return DE + IE(EE)
    }
    class LE {
      constructor(EE, mE) {
        this.claim = EE, this.deps = mE, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = mE.now()
      }
      start() {
        setInterval((() => {
          this.KI()
        }), OE), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(EE) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(EE) {
          const mE = EE.replace(/\n/g, " | ");
          if (mE.length <= lE) return mE;
          let XE = lE - 3;
          const uE = mE.charCodeAt(XE - 1);
          return uE >= 55296 && uE <= 56319 && XE--, `${mE.slice(0,XE)}...`
        }(EE)) : this.dropped = !0)
      }
      KI() {
        this.deps.now() - this.lastDumpMs >= qE && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < OE - 1e3) return;
        const EE = this.readDay(),
          mE = [];
        let XE = 0,
          uE = null;
        for (const OE of this.queue) {
          const lE = IE(OE) + (mE.length > 0 ? 1 : 0);
          if (XE + lE > pE) break;
          const qE = DE + XE + lE;
          if (this.pageBytes + qE > UE) {
            uE = "page";
            break
          }
          if (!this.dayFits(EE, mE.length + 1, qE)) {
            uE = "day";
            break
          }
          mE.push(OE), XE += lE
        }
        null === uE && this.dropped && mE.length === this.queue.length && (uE = "page"), this.queue.splice(0, mE.length), mE.length > 0 && !this.sendCharged(EE, mE.join("\n"), mE.length, "lines") || null !== uE && this.stopAt(uE, EE)
      }
      queueDumps() {
        for (const [EE, mE] of this.deps.dumps()) {
          const XE = mE.split("\n").slice(0, 20),
            uE = XE.join("\n");
          if (this.sentDumps.get(EE) !== uE) {
            this.sentDumps.set(EE, uE);
            for (const mE of XE) this.add(`[dump:${EE}] ${mE}`)
          }
        }
      }
      stopAt(EE, mE) {
        this.stopped = !0, this.queue.length = 0;
        const XE = "page" === EE ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === EE) {
          if (mE.capSent) return;
          mE.capSent = !0
        } else if (!this.dayFits(mE, 1, cE(XE))) return;
        this.sendCharged(mE, XE, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(EE, mE, XE) {
        return EE.lines + mE <= this.claim.perClientLines && EE.bytes + XE <= this.dayBytes()
      }
      readDays() {
        var EE;
        return null !== (EE = this.deps.storage.getItem(uE)) && void 0 !== EE ? EE : {}
      }
      readDay() {
        const EE = new Date(this.deps.now()).toISOString().slice(0, 10),
          mE = this.readDays()[this.claim.claimId];
        return (null === mE || void 0 === mE ? void 0 : mE.day) === EE ? mE : {
          day: EE,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(EE) {
        const mE = Object.fromEntries(Object.entries(this.readDays()).filter((mE => {
          let [, XE] = mE;
          return XE.day === EE.day
        })));
        return mE[this.claim.claimId] = EE, this.deps.storage.setItem(uE, mE)
      }
      sendCharged(EE, mE, XE, uE) {
        const OE = cE(mE);
        return EE.lines += XE, EE.bytes += OE, this.writeDay(EE) ? (this.pageLines += XE, this.pageBytes += OE, this.lastSentMs = this.deps.now(), this.deps.send(mE, {
          diag_kind: uE
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);