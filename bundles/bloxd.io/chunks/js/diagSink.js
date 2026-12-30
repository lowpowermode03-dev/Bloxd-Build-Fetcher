export const id = 40;
export const ids = [40];
export const modules = {
  42950: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      DUMP_GAP_MS: () => Fm,
      DiagSink: () => km,
      ITEM_GAP_MS: () => xm,
      ITEM_METADATA_BYTES: () => Lm,
      MAX_LINE_CHARS: () => Dm,
      MAX_MESSAGE_BYTES: () => Am,
      PAGE_LINES: () => Bm
    });
    const dm = "bloxdDiagSinkDays",
      xm = 4e4,
      Am = 2048,
      Dm = 400,
      Bm = 500,
      Pm = 262144,
      Lm = 1500,
      Fm = 6e5,
      hm = new TextEncoder;

    function bm(mm) {
      return hm.encode(mm).length
    }

    function am(mm) {
      return Lm + bm(mm)
    }
    class km {
      constructor(mm, Hm) {
        this.claim = mm, this.deps = Hm, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = Hm.now()
      }
      start() {
        setInterval((() => {
          this.Rb()
        }), xm), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(mm) {
        this.stopped || (this.pageLines + this.queue.length < Bm ? this.queue.push(function(mm) {
          const Hm = mm.replace(/\n/g, " | ");
          if (Hm.length <= Dm) return Hm;
          let Um = Dm - 3;
          const dm = Hm.charCodeAt(Um - 1);
          return dm >= 55296 && dm <= 56319 && Um--, `${Hm.slice(0,Um)}...`
        }(mm)) : this.dropped = !0)
      }
      Rb() {
        this.deps.now() - this.lastDumpMs >= Fm && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < xm - 1e3) return;
        const mm = this.readDay(),
          Hm = [];
        let Um = 0,
          dm = null;
        for (const xm of this.queue) {
          const Dm = bm(xm) + (Hm.length > 0 ? 1 : 0);
          if (Um + Dm > Am) break;
          const Bm = Lm + Um + Dm;
          if (this.pageBytes + Bm > Pm) {
            dm = "page";
            break
          }
          if (!this.dayFits(mm, Hm.length + 1, Bm)) {
            dm = "day";
            break
          }
          Hm.push(xm), Um += Dm
        }
        null === dm && this.dropped && Hm.length === this.queue.length && (dm = "page"), this.queue.splice(0, Hm.length), Hm.length > 0 && !this.sendCharged(mm, Hm.join("\n"), Hm.length, "lines") || null !== dm && this.stopAt(dm, mm)
      }
      queueDumps() {
        for (const [mm, Hm] of this.deps.dumps()) {
          const Um = Hm.split("\n").slice(0, 20),
            dm = Um.join("\n");
          if (this.sentDumps.get(mm) !== dm) {
            this.sentDumps.set(mm, dm);
            for (const Hm of Um) this.add(`[dump:${mm}] ${Hm}`)
          }
        }
      }
      stopAt(mm, Hm) {
        this.stopped = !0, this.queue.length = 0;
        const Um = "page" === mm ? `diag_cap: the page's cap (${Bm} lines, 256 KB), so this page sends no more` : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === mm) {
          if (Hm.capSent) return;
          Hm.capSent = !0
        } else if (!this.dayFits(Hm, 1, am(Um))) return;
        this.sendCharged(Hm, Um, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(mm, Hm, Um) {
        return mm.lines + Hm <= this.claim.perClientLines && mm.bytes + Um <= this.dayBytes()
      }
      readDays() {
        var mm;
        return null !== (mm = this.deps.storage.getItem(dm)) && void 0 !== mm ? mm : {}
      }
      readDay() {
        const mm = new Date(this.deps.now()).toISOString().slice(0, 10),
          Hm = this.readDays()[this.claim.claimId];
        return (null === Hm || void 0 === Hm ? void 0 : Hm.day) === mm ? Hm : {
          day: mm,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(mm) {
        const Hm = Object.fromEntries(Object.entries(this.readDays()).filter((Hm => {
          let [, Um] = Hm;
          return Um.day === mm.day
        })));
        return Hm[this.claim.claimId] = mm, this.deps.storage.setItem(dm, Hm)
      }
      sendCharged(mm, Hm, Um, dm) {
        const xm = am(Hm);
        return mm.lines += Um, mm.bytes += xm, this.writeDay(mm) ? (this.pageLines += Um, this.pageBytes += xm, this.lastSentMs = this.deps.now(), this.deps.send(Hm, {
          diag_kind: dm
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);