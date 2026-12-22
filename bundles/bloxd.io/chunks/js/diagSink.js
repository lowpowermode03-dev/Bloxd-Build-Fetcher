export const id = 40;
export const ids = [40];
export const modules = {
  42019: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      DUMP_GAP_MS: () => GI,
      DiagSink: () => HI,
      ITEM_GAP_MS: () => XI,
      ITEM_METADATA_BYTES: () => fI,
      MAX_LINE_CHARS: () => KI,
      MAX_MESSAGE_BYTES: () => aI
    });
    const AI = "bloxdDiagSinkDays",
      XI = 4e4,
      aI = 2048,
      KI = 400,
      SI = 262144,
      fI = 1500,
      GI = 6e5,
      uI = new TextEncoder;

    function yI(II) {
      return uI.encode(II).length
    }

    function TI(II) {
      return fI + yI(II)
    }
    class HI {
      constructor(II, LI) {
        this.claim = II, this.deps = LI, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = LI.now()
      }
      start() {
        setInterval((() => {
          this.gy()
        }), XI), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(II) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(II) {
          const LI = II.replace(/\n/g, " | ");
          if (LI.length <= KI) return LI;
          let eI = KI - 3;
          const AI = LI.charCodeAt(eI - 1);
          return AI >= 55296 && AI <= 56319 && eI--, `${LI.slice(0,eI)}...`
        }(II)) : this.dropped = !0)
      }
      gy() {
        this.deps.now() - this.lastDumpMs >= GI && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < XI - 1e3) return;
        const II = this.readDay(),
          LI = [];
        let eI = 0,
          AI = null;
        for (const XI of this.queue) {
          const KI = yI(XI) + (LI.length > 0 ? 1 : 0);
          if (eI + KI > aI) break;
          const GI = fI + eI + KI;
          if (this.pageBytes + GI > SI) {
            AI = "page";
            break
          }
          if (!this.dayFits(II, LI.length + 1, GI)) {
            AI = "day";
            break
          }
          LI.push(XI), eI += KI
        }
        null === AI && this.dropped && LI.length === this.queue.length && (AI = "page"), this.queue.splice(0, LI.length), LI.length > 0 && !this.sendCharged(II, LI.join("\n"), LI.length, "lines") || null !== AI && this.stopAt(AI, II)
      }
      queueDumps() {
        for (const [II, LI] of this.deps.dumps()) {
          const eI = LI.split("\n").slice(0, 20),
            AI = eI.join("\n");
          if (this.sentDumps.get(II) !== AI) {
            this.sentDumps.set(II, AI);
            for (const LI of eI) this.add(`[dump:${II}] ${LI}`)
          }
        }
      }
      stopAt(II, LI) {
        this.stopped = !0, this.queue.length = 0;
        const eI = "page" === II ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === II) {
          if (LI.capSent) return;
          LI.capSent = !0
        } else if (!this.dayFits(LI, 1, TI(eI))) return;
        this.sendCharged(LI, eI, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(II, LI, eI) {
        return II.lines + LI <= this.claim.perClientLines && II.bytes + eI <= this.dayBytes()
      }
      readDays() {
        var II;
        return null !== (II = this.deps.storage.getItem(AI)) && void 0 !== II ? II : {}
      }
      readDay() {
        const II = new Date(this.deps.now()).toISOString().slice(0, 10),
          LI = this.readDays()[this.claim.claimId];
        return (null === LI || void 0 === LI ? void 0 : LI.day) === II ? LI : {
          day: II,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(II) {
        const LI = Object.fromEntries(Object.entries(this.readDays()).filter((LI => {
          let [, eI] = LI;
          return eI.day === II.day
        })));
        return LI[this.claim.claimId] = II, this.deps.storage.setItem(AI, LI)
      }
      sendCharged(II, LI, eI, AI) {
        const XI = TI(LI);
        return II.lines += eI, II.bytes += XI, this.writeDay(II) ? (this.pageLines += eI, this.pageBytes += XI, this.lastSentMs = this.deps.now(), this.deps.send(LI, {
          diag_kind: AI
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);