export const id = 40;
export const ids = [40];
export const modules = {
  42906: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      DUMP_GAP_MS: () => ID,
      DiagSink: () => CD,
      ITEM_GAP_MS: () => mD,
      ITEM_METADATA_BYTES: () => sD,
      MAX_LINE_CHARS: () => TD,
      MAX_MESSAGE_BYTES: () => kD,
      PAGE_LINES: () => vD
    });
    const cD = "bloxdDiagSinkDays",
      mD = 4e4,
      kD = 2048,
      TD = 400,
      vD = 500,
      nD = 262144,
      sD = 1500,
      ID = 6e5,
      uD = new TextEncoder;

    function yD(DD) {
      return uD.encode(DD).length
    }

    function SD(DD) {
      return sD + yD(DD)
    }
    class CD {
      constructor(DD, ED) {
        this.claim = DD, this.deps = ED, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = ED.now()
      }
      start() {
        setInterval((() => {
          this.My()
        }), mD), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(DD) {
        this.stopped || (this.pageLines + this.queue.length < vD ? this.queue.push(function(DD) {
          const ED = DD.replace(/\n/g, " | ");
          if (ED.length <= TD) return ED;
          let aD = TD - 3;
          const cD = ED.charCodeAt(aD - 1);
          return cD >= 55296 && cD <= 56319 && aD--, `${ED.slice(0,aD)}...`
        }(DD)) : this.dropped = !0)
      }
      My() {
        this.deps.now() - this.lastDumpMs >= ID && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < mD - 1e3) return;
        const DD = this.readDay(),
          ED = [];
        let aD = 0,
          cD = null;
        for (const mD of this.queue) {
          const TD = yD(mD) + (ED.length > 0 ? 1 : 0);
          if (aD + TD > kD) break;
          const vD = sD + aD + TD;
          if (this.pageBytes + vD > nD) {
            cD = "page";
            break
          }
          if (!this.dayFits(DD, ED.length + 1, vD)) {
            cD = "day";
            break
          }
          ED.push(mD), aD += TD
        }
        null === cD && this.dropped && ED.length === this.queue.length && (cD = "page"), this.queue.splice(0, ED.length), ED.length > 0 && !this.sendCharged(DD, ED.join("\n"), ED.length, "lines") || null !== cD && this.stopAt(cD, DD)
      }
      queueDumps() {
        for (const [DD, ED] of this.deps.dumps()) {
          const aD = ED.split("\n").slice(0, 20),
            cD = aD.join("\n");
          if (this.sentDumps.get(DD) !== cD) {
            this.sentDumps.set(DD, cD);
            for (const ED of aD) this.add(`[dump:${DD}] ${ED}`)
          }
        }
      }
      stopAt(DD, ED) {
        this.stopped = !0, this.queue.length = 0;
        const aD = "page" === DD ? `diag_cap: the page's cap (${vD} lines, 256 KB), so this page sends no more` : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === DD) {
          if (ED.capSent) return;
          ED.capSent = !0
        } else if (!this.dayFits(ED, 1, SD(aD))) return;
        this.sendCharged(ED, aD, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(DD, ED, aD) {
        return DD.lines + ED <= this.claim.perClientLines && DD.bytes + aD <= this.dayBytes()
      }
      readDays() {
        var DD;
        return null !== (DD = this.deps.storage.getItem(cD)) && void 0 !== DD ? DD : {}
      }
      readDay() {
        const DD = new Date(this.deps.now()).toISOString().slice(0, 10),
          ED = this.readDays()[this.claim.claimId];
        return (null === ED || void 0 === ED ? void 0 : ED.day) === DD ? ED : {
          day: DD,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(DD) {
        const ED = Object.fromEntries(Object.entries(this.readDays()).filter((ED => {
          let [, aD] = ED;
          return aD.day === DD.day
        })));
        return ED[this.claim.claimId] = DD, this.deps.storage.setItem(cD, ED)
      }
      sendCharged(DD, ED, aD, cD) {
        const mD = SD(ED);
        return DD.lines += aD, DD.bytes += mD, this.writeDay(DD) ? (this.pageLines += aD, this.pageBytes += mD, this.lastSentMs = this.deps.now(), this.deps.send(ED, {
          diag_kind: cD
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);