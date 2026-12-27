export const id = 40;
export const ids = [40];
export const modules = {
  42661: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      DUMP_GAP_MS: () => NZ,
      DiagSink: () => KZ,
      ITEM_GAP_MS: () => sZ,
      ITEM_METADATA_BYTES: () => rZ,
      MAX_LINE_CHARS: () => pZ,
      MAX_MESSAGE_BYTES: () => GZ
    });
    const aZ = "bloxdDiagSinkDays",
      sZ = 4e4,
      GZ = 2048,
      pZ = 400,
      yZ = 262144,
      rZ = 1500,
      NZ = 6e5,
      gZ = new TextEncoder;

    function IZ(ZZ) {
      return gZ.encode(ZZ).length
    }

    function CZ(ZZ) {
      return rZ + IZ(ZZ)
    }
    class KZ {
      constructor(ZZ, fZ) {
        this.claim = ZZ, this.deps = fZ, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = fZ.now()
      }
      start() {
        setInterval((() => {
          this.oC()
        }), sZ), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ZZ) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(ZZ) {
          const fZ = ZZ.replace(/\n/g, " | ");
          if (fZ.length <= pZ) return fZ;
          let QZ = pZ - 3;
          const aZ = fZ.charCodeAt(QZ - 1);
          return aZ >= 55296 && aZ <= 56319 && QZ--, `${fZ.slice(0,QZ)}...`
        }(ZZ)) : this.dropped = !0)
      }
      oC() {
        this.deps.now() - this.lastDumpMs >= NZ && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < sZ - 1e3) return;
        const ZZ = this.readDay(),
          fZ = [];
        let QZ = 0,
          aZ = null;
        for (const sZ of this.queue) {
          const pZ = IZ(sZ) + (fZ.length > 0 ? 1 : 0);
          if (QZ + pZ > GZ) break;
          const NZ = rZ + QZ + pZ;
          if (this.pageBytes + NZ > yZ) {
            aZ = "page";
            break
          }
          if (!this.dayFits(ZZ, fZ.length + 1, NZ)) {
            aZ = "day";
            break
          }
          fZ.push(sZ), QZ += pZ
        }
        null === aZ && this.dropped && fZ.length === this.queue.length && (aZ = "page"), this.queue.splice(0, fZ.length), fZ.length > 0 && !this.sendCharged(ZZ, fZ.join("\n"), fZ.length, "lines") || null !== aZ && this.stopAt(aZ, ZZ)
      }
      queueDumps() {
        for (const [ZZ, fZ] of this.deps.dumps()) {
          const QZ = fZ.split("\n").slice(0, 20),
            aZ = QZ.join("\n");
          if (this.sentDumps.get(ZZ) !== aZ) {
            this.sentDumps.set(ZZ, aZ);
            for (const fZ of QZ) this.add(`[dump:${ZZ}] ${fZ}`)
          }
        }
      }
      stopAt(ZZ, fZ) {
        this.stopped = !0, this.queue.length = 0;
        const QZ = "page" === ZZ ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ZZ) {
          if (fZ.capSent) return;
          fZ.capSent = !0
        } else if (!this.dayFits(fZ, 1, CZ(QZ))) return;
        this.sendCharged(fZ, QZ, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ZZ, fZ, QZ) {
        return ZZ.lines + fZ <= this.claim.perClientLines && ZZ.bytes + QZ <= this.dayBytes()
      }
      readDays() {
        var ZZ;
        return null !== (ZZ = this.deps.storage.getItem(aZ)) && void 0 !== ZZ ? ZZ : {}
      }
      readDay() {
        const ZZ = new Date(this.deps.now()).toISOString().slice(0, 10),
          fZ = this.readDays()[this.claim.claimId];
        return (null === fZ || void 0 === fZ ? void 0 : fZ.day) === ZZ ? fZ : {
          day: ZZ,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ZZ) {
        const fZ = Object.fromEntries(Object.entries(this.readDays()).filter((fZ => {
          let [, QZ] = fZ;
          return QZ.day === ZZ.day
        })));
        return fZ[this.claim.claimId] = ZZ, this.deps.storage.setItem(aZ, fZ)
      }
      sendCharged(ZZ, fZ, QZ, aZ) {
        const sZ = CZ(fZ);
        return ZZ.lines += QZ, ZZ.bytes += sZ, this.writeDay(ZZ) ? (this.pageLines += QZ, this.pageBytes += sZ, this.lastSentMs = this.deps.now(), this.deps.send(fZ, {
          diag_kind: aZ
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);