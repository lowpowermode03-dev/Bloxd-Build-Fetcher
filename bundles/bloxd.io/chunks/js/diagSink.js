export const id = 40;
export const ids = [40];
export const modules = {
  42888: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      DUMP_GAP_MS: () => vC,
      DiagSink: () => iC,
      ITEM_GAP_MS: () => wC,
      ITEM_METADATA_BYTES: () => GC,
      MAX_LINE_CHARS: () => gC,
      MAX_MESSAGE_BYTES: () => cC,
      PAGE_LINES: () => yC
    });
    const IC = "bloxdDiagSinkDays",
      wC = 4e4,
      cC = 2048,
      gC = 400,
      yC = 500,
      kC = 262144,
      GC = 1500,
      vC = 6e5,
      pC = new TextEncoder;

    function nC(CC) {
      return pC.encode(CC).length
    }

    function MC(CC) {
      return GC + nC(CC)
    }

    function NC(CC) {
      const FC = CC.replace(/\n/g, " | ");
      if (FC.length <= gC) return FC;
      let zC = gC - 3;
      const IC = FC.charCodeAt(zC - 1);
      return IC >= 55296 && IC <= 56319 && zC--, `${FC.slice(0,zC)}...`
    }
    class iC {
      constructor(CC, FC) {
        this.claim = CC, this.deps = FC, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = FC.now()
      }
      start() {
        setInterval((() => {
          this.tn()
        }), wC), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(CC) {
        this.stopped || (this.pageLines + this.queue.length < yC ? this.queue.push(NC(CC)) : this.dropped = !0)
      }
      tn() {
        this.deps.now() - this.lastDumpMs >= vC && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < wC - 1e3) return;
        const CC = this.readDay(),
          FC = [];
        let zC = 0,
          IC = null;
        for (const wC of this.queue) {
          const gC = nC(wC) + (FC.length > 0 ? 1 : 0);
          if (zC + gC > cC) break;
          const yC = GC + zC + gC;
          if (this.pageBytes + yC > kC) {
            IC = "page";
            break
          }
          if (!this.dayFits(CC, FC.length + 1, yC)) {
            IC = "day";
            break
          }
          FC.push(wC), zC += gC
        }
        null === IC && this.dropped && FC.length === this.queue.length && (IC = "page"), this.queue.splice(0, FC.length), FC.length > 0 && !this.sendCharged(CC, FC.join("\n"), FC.length, "lines") || null !== IC && this.stopAt(IC, CC)
      }
      queueDumps() {
        for (const [CC, FC] of this.deps.dumps()) {
          const zC = FC.split("\n").slice(0, 20),
            IC = zC.join("\n");
          if (this.sentDumps.get(CC) !== IC) {
            this.sentDumps.set(CC, IC);
            for (const FC of zC) this.add(`[dump:${CC}] ${FC}`)
          }
        }
      }
      stopAt(CC, FC) {
        this.stopped = !0, this.queue.length = 0;
        const zC = "page" === CC ? `diag_cap: the page's cap (${yC} lines, 256 KB), so this page sends no more` : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === CC) {
          if (FC.capSent) return;
          FC.capSent = !0
        } else if (!this.dayFits(FC, 1, MC(zC))) return;
        this.sendCharged(FC, zC, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(CC, FC, zC) {
        return CC.lines + FC <= this.claim.perClientLines && CC.bytes + zC <= this.dayBytes()
      }
      readDays() {
        var CC;
        return null !== (CC = this.deps.storage.getItem(IC)) && void 0 !== CC ? CC : {}
      }
      readDay() {
        const CC = new Date(this.deps.now()).toISOString().slice(0, 10),
          FC = this.readDays()[this.claim.claimId];
        return (null === FC || void 0 === FC ? void 0 : FC.day) === CC ? FC : {
          day: CC,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(CC) {
        const FC = Object.fromEntries(Object.entries(this.readDays()).filter((FC => {
          let [, zC] = FC;
          return zC.day === CC.day
        })));
        return FC[this.claim.claimId] = CC, this.deps.storage.setItem(IC, FC)
      }
      sendCharged(CC, FC, zC, IC) {
        const wC = MC(FC);
        return CC.lines += zC, CC.bytes += wC, this.writeDay(CC) ? (this.pageLines += zC, this.pageBytes += wC, this.lastSentMs = this.deps.now(), this.deps.send(FC, {
          diag_kind: IC
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);