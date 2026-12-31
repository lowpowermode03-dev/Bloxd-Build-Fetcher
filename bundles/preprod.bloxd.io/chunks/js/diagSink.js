export const id = 40;
export const ids = [40];
export const modules = {
  43153: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      DUMP_GAP_MS: () => DU,
      DiagSink: () => KU,
      ITEM_GAP_MS: () => cU,
      ITEM_METADATA_BYTES: () => hU,
      MAX_LINE_CHARS: () => dU,
      MAX_MESSAGE_BYTES: () => XU,
      PAGE_LINES: () => HU
    });
    const EU = "bloxdDiagSinkDays",
      cU = 4e4,
      XU = 2048,
      dU = 400,
      HU = 500,
      sU = 262144,
      hU = 1500,
      DU = 6e5,
      vU = new TextEncoder;

    function AU(UU) {
      return vU.encode(UU).length
    }

    function nU(UU) {
      return hU + AU(UU)
    }

    function MU(UU) {
      const pU = UU.replace(/\n/g, " | ");
      if (pU.length <= dU) return pU;
      let aU = dU - 3;
      const EU = pU.charCodeAt(aU - 1);
      return EU >= 55296 && EU <= 56319 && aU--, `${pU.slice(0,aU)}...`
    }
    class KU {
      constructor(UU, pU) {
        this.claim = UU, this.deps = pU, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = pU.now()
      }
      start() {
        setInterval((() => {
          this.rA()
        }), cU), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(UU) {
        this.stopped || (this.pageLines + this.queue.length < HU ? this.queue.push(MU(UU)) : this.dropped = !0)
      }
      rA() {
        this.deps.now() - this.lastDumpMs >= DU && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < cU - 1e3) return;
        const UU = this.readDay(),
          pU = [];
        let aU = 0,
          EU = null;
        for (const cU of this.queue) {
          const dU = AU(cU) + (pU.length > 0 ? 1 : 0);
          if (aU + dU > XU) break;
          const HU = hU + aU + dU;
          if (this.pageBytes + HU > sU) {
            EU = "page";
            break
          }
          if (!this.dayFits(UU, pU.length + 1, HU)) {
            EU = "day";
            break
          }
          pU.push(cU), aU += dU
        }
        null === EU && this.dropped && pU.length === this.queue.length && (EU = "page"), this.queue.splice(0, pU.length), pU.length > 0 && !this.sendCharged(UU, pU.join("\n"), pU.length, "lines") || null !== EU && this.stopAt(EU, UU)
      }
      queueDumps() {
        for (const [UU, pU] of this.deps.dumps()) {
          const aU = pU.split("\n").slice(0, 20),
            EU = aU.join("\n");
          if (this.sentDumps.get(UU) !== EU) {
            this.sentDumps.set(UU, EU);
            for (const pU of aU) this.add(`[dump:${UU}] ${pU}`)
          }
        }
      }
      stopAt(UU, pU) {
        this.stopped = !0, this.queue.length = 0;
        const aU = "page" === UU ? `diag_cap: the page's cap (${HU} lines, 256 KB), so this page sends no more` : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === UU) {
          if (pU.capSent) return;
          pU.capSent = !0
        } else if (!this.dayFits(pU, 1, nU(aU))) return;
        this.sendCharged(pU, aU, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(UU, pU, aU) {
        return UU.lines + pU <= this.claim.perClientLines && UU.bytes + aU <= this.dayBytes()
      }
      readDays() {
        var UU;
        return null !== (UU = this.deps.storage.getItem(EU)) && void 0 !== UU ? UU : {}
      }
      readDay() {
        const UU = new Date(this.deps.now()).toISOString().slice(0, 10),
          pU = this.readDays()[this.claim.claimId];
        return (null === pU || void 0 === pU ? void 0 : pU.day) === UU ? pU : {
          day: UU,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(UU) {
        const pU = Object.fromEntries(Object.entries(this.readDays()).filter((pU => {
          let [, aU] = pU;
          return aU.day === UU.day
        })));
        return pU[this.claim.claimId] = UU, this.deps.storage.setItem(EU, pU)
      }
      sendCharged(UU, pU, aU, EU) {
        const cU = nU(pU);
        return UU.lines += aU, UU.bytes += cU, this.writeDay(UU) ? (this.pageLines += aU, this.pageBytes += cU, this.lastSentMs = this.deps.now(), this.deps.send(pU, {
          diag_kind: EU
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);