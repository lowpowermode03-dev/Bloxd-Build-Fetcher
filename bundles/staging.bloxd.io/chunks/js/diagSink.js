export const id = 40;
export const ids = [40];
export const modules = {
  42596: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      DUMP_GAP_MS: () => WK,
      DiagSink: () => jK,
      ITEM_GAP_MS: () => aK,
      ITEM_METADATA_BYTES: () => QK,
      MAX_LINE_CHARS: () => XK,
      MAX_MESSAGE_BYTES: () => AK,
      PAGE_LINES: () => VK
    });
    const pK = "bloxdDiagSinkDays",
      aK = 4e4,
      AK = 2048,
      XK = 400,
      VK = 500,
      rK = 262144,
      QK = 1500,
      WK = 6e5,
      UK = new TextEncoder;

    function vK(KK) {
      return UK.encode(KK).length
    }

    function sK(KK) {
      return QK + vK(KK)
    }
    class jK {
      constructor(KK, wK) {
        this.claim = KK, this.deps = wK, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = wK.now()
      }
      start() {
        setInterval((() => {
          this.wv()
        }), aK), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(KK) {
        this.stopped || (this.pageLines + this.queue.length < VK ? this.queue.push(function(KK) {
          const wK = KK.replace(/\n/g, " | ");
          if (wK.length <= XK) return wK;
          let iK = XK - 3;
          const pK = wK.charCodeAt(iK - 1);
          return pK >= 55296 && pK <= 56319 && iK--, `${wK.slice(0,iK)}...`
        }(KK)) : this.dropped = !0)
      }
      wv() {
        this.deps.now() - this.lastDumpMs >= WK && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < aK - 1e3) return;
        const KK = this.readDay(),
          wK = [];
        let iK = 0,
          pK = null;
        for (const aK of this.queue) {
          const XK = vK(aK) + (wK.length > 0 ? 1 : 0);
          if (iK + XK > AK) break;
          const VK = QK + iK + XK;
          if (this.pageBytes + VK > rK) {
            pK = "page";
            break
          }
          if (!this.dayFits(KK, wK.length + 1, VK)) {
            pK = "day";
            break
          }
          wK.push(aK), iK += XK
        }
        null === pK && this.dropped && wK.length === this.queue.length && (pK = "page"), this.queue.splice(0, wK.length), wK.length > 0 && !this.sendCharged(KK, wK.join("\n"), wK.length, "lines") || null !== pK && this.stopAt(pK, KK)
      }
      queueDumps() {
        for (const [KK, wK] of this.deps.dumps()) {
          const iK = wK.split("\n").slice(0, 20),
            pK = iK.join("\n");
          if (this.sentDumps.get(KK) !== pK) {
            this.sentDumps.set(KK, pK);
            for (const wK of iK) this.add(`[dump:${KK}] ${wK}`)
          }
        }
      }
      stopAt(KK, wK) {
        this.stopped = !0, this.queue.length = 0;
        const iK = "page" === KK ? `diag_cap: the page's cap (${VK} lines, 256 KB), so this page sends no more` : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === KK) {
          if (wK.capSent) return;
          wK.capSent = !0
        } else if (!this.dayFits(wK, 1, sK(iK))) return;
        this.sendCharged(wK, iK, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(KK, wK, iK) {
        return KK.lines + wK <= this.claim.perClientLines && KK.bytes + iK <= this.dayBytes()
      }
      readDays() {
        var KK;
        return null !== (KK = this.deps.storage.getItem(pK)) && void 0 !== KK ? KK : {}
      }
      readDay() {
        const KK = new Date(this.deps.now()).toISOString().slice(0, 10),
          wK = this.readDays()[this.claim.claimId];
        return (null === wK || void 0 === wK ? void 0 : wK.day) === KK ? wK : {
          day: KK,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(KK) {
        const wK = Object.fromEntries(Object.entries(this.readDays()).filter((wK => {
          let [, iK] = wK;
          return iK.day === KK.day
        })));
        return wK[this.claim.claimId] = KK, this.deps.storage.setItem(pK, wK)
      }
      sendCharged(KK, wK, iK, pK) {
        const aK = sK(wK);
        return KK.lines += iK, KK.bytes += aK, this.writeDay(KK) ? (this.pageLines += iK, this.pageBytes += aK, this.lastSentMs = this.deps.now(), this.deps.send(wK, {
          diag_kind: pK
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);