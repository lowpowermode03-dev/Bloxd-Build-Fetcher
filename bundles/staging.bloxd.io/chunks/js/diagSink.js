export const id = 40;
export const ids = [40];
export const modules = {
  42027: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      DUMP_GAP_MS: () => IV,
      DiagSink: () => LV,
      ITEM_GAP_MS: () => iV,
      ITEM_METADATA_BYTES: () => yV,
      MAX_LINE_CHARS: () => fV,
      MAX_MESSAGE_BYTES: () => lV
    });
    const kV = "bloxdDiagSinkDays",
      iV = 4e4,
      lV = 2048,
      fV = 400,
      KV = 262144,
      yV = 1500,
      IV = 6e5,
      dV = new TextEncoder;

    function XV(VV) {
      return dV.encode(VV).length
    }

    function MV(VV) {
      return yV + XV(VV)
    }
    class LV {
      constructor(VV, GV) {
        this.claim = VV, this.deps = GV, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = GV.now()
      }
      start() {
        setInterval((() => {
          this.PX()
        }), iV), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(VV) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(VV) {
          const GV = VV.replace(/\n/g, " | ");
          if (GV.length <= fV) return GV;
          let FV = fV - 3;
          const kV = GV.charCodeAt(FV - 1);
          return kV >= 55296 && kV <= 56319 && FV--, `${GV.slice(0,FV)}...`
        }(VV)) : this.dropped = !0)
      }
      PX() {
        this.deps.now() - this.lastDumpMs >= IV && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < iV - 1e3) return;
        const VV = this.readDay(),
          GV = [];
        let FV = 0,
          kV = null;
        for (const iV of this.queue) {
          const fV = XV(iV) + (GV.length > 0 ? 1 : 0);
          if (FV + fV > lV) break;
          const IV = yV + FV + fV;
          if (this.pageBytes + IV > KV) {
            kV = "page";
            break
          }
          if (!this.dayFits(VV, GV.length + 1, IV)) {
            kV = "day";
            break
          }
          GV.push(iV), FV += fV
        }
        null === kV && this.dropped && GV.length === this.queue.length && (kV = "page"), this.queue.splice(0, GV.length), GV.length > 0 && !this.sendCharged(VV, GV.join("\n"), GV.length, "lines") || null !== kV && this.stopAt(kV, VV)
      }
      queueDumps() {
        for (const [VV, GV] of this.deps.dumps()) {
          const FV = GV.split("\n").slice(0, 20),
            kV = FV.join("\n");
          if (this.sentDumps.get(VV) !== kV) {
            this.sentDumps.set(VV, kV);
            for (const GV of FV) this.add(`[dump:${VV}] ${GV}`)
          }
        }
      }
      stopAt(VV, GV) {
        this.stopped = !0, this.queue.length = 0;
        const FV = "page" === VV ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === VV) {
          if (GV.capSent) return;
          GV.capSent = !0
        } else if (!this.dayFits(GV, 1, MV(FV))) return;
        this.sendCharged(GV, FV, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(VV, GV, FV) {
        return VV.lines + GV <= this.claim.perClientLines && VV.bytes + FV <= this.dayBytes()
      }
      readDays() {
        var VV;
        return null !== (VV = this.deps.storage.getItem(kV)) && void 0 !== VV ? VV : {}
      }
      readDay() {
        const VV = new Date(this.deps.now()).toISOString().slice(0, 10),
          GV = this.readDays()[this.claim.claimId];
        return (null === GV || void 0 === GV ? void 0 : GV.day) === VV ? GV : {
          day: VV,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(VV) {
        const GV = Object.fromEntries(Object.entries(this.readDays()).filter((GV => {
          let [, FV] = GV;
          return FV.day === VV.day
        })));
        return GV[this.claim.claimId] = VV, this.deps.storage.setItem(kV, GV)
      }
      sendCharged(VV, GV, FV, kV) {
        const iV = MV(GV);
        return VV.lines += FV, VV.bytes += iV, this.writeDay(VV) ? (this.pageLines += FV, this.pageBytes += iV, this.lastSentMs = this.deps.now(), this.deps.send(GV, {
          diag_kind: kV
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);