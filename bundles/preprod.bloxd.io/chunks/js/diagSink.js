export const id = 40;
export const ids = [40];
export const modules = {
  42113: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      DUMP_GAP_MS: () => Ii,
      DiagSink: () => Di,
      ITEM_GAP_MS: () => Ri,
      ITEM_METADATA_BYTES: () => Gi,
      MAX_LINE_CHARS: () => mi,
      MAX_MESSAGE_BYTES: () => Wi
    });
    const ei = "bloxdDiagSinkDays",
      Ri = 4e4,
      Wi = 2048,
      mi = 400,
      li = 262144,
      Gi = 1500,
      Ii = 6e5,
      vi = new TextEncoder;

    function Si(ii) {
      return vi.encode(ii).length
    }

    function Pi(ii) {
      return Gi + Si(ii)
    }
    class Di {
      constructor(ii, ui) {
        this.claim = ii, this.deps = ui, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = ui.now()
      }
      start() {
        setInterval((() => {
          this.xS()
        }), Ri), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(ii) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(ii) {
          const ui = ii.replace(/\n/g, " | ");
          if (ui.length <= mi) return ui;
          let Ui = mi - 3;
          const ei = ui.charCodeAt(Ui - 1);
          return ei >= 55296 && ei <= 56319 && Ui--, `${ui.slice(0,Ui)}...`
        }(ii)) : this.dropped = !0)
      }
      xS() {
        this.deps.now() - this.lastDumpMs >= Ii && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < Ri - 1e3) return;
        const ii = this.readDay(),
          ui = [];
        let Ui = 0,
          ei = null;
        for (const Ri of this.queue) {
          const mi = Si(Ri) + (ui.length > 0 ? 1 : 0);
          if (Ui + mi > Wi) break;
          const Ii = Gi + Ui + mi;
          if (this.pageBytes + Ii > li) {
            ei = "page";
            break
          }
          if (!this.dayFits(ii, ui.length + 1, Ii)) {
            ei = "day";
            break
          }
          ui.push(Ri), Ui += mi
        }
        null === ei && this.dropped && ui.length === this.queue.length && (ei = "page"), this.queue.splice(0, ui.length), ui.length > 0 && !this.sendCharged(ii, ui.join("\n"), ui.length, "lines") || null !== ei && this.stopAt(ei, ii)
      }
      queueDumps() {
        for (const [ii, ui] of this.deps.dumps()) {
          const Ui = ui.split("\n").slice(0, 20),
            ei = Ui.join("\n");
          if (this.sentDumps.get(ii) !== ei) {
            this.sentDumps.set(ii, ei);
            for (const ui of Ui) this.add(`[dump:${ii}] ${ui}`)
          }
        }
      }
      stopAt(ii, ui) {
        this.stopped = !0, this.queue.length = 0;
        const Ui = "page" === ii ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === ii) {
          if (ui.capSent) return;
          ui.capSent = !0
        } else if (!this.dayFits(ui, 1, Pi(Ui))) return;
        this.sendCharged(ui, Ui, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(ii, ui, Ui) {
        return ii.lines + ui <= this.claim.perClientLines && ii.bytes + Ui <= this.dayBytes()
      }
      readDays() {
        var ii;
        return null !== (ii = this.deps.storage.getItem(ei)) && void 0 !== ii ? ii : {}
      }
      readDay() {
        const ii = new Date(this.deps.now()).toISOString().slice(0, 10),
          ui = this.readDays()[this.claim.claimId];
        return (null === ui || void 0 === ui ? void 0 : ui.day) === ii ? ui : {
          day: ii,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(ii) {
        const ui = Object.fromEntries(Object.entries(this.readDays()).filter((ui => {
          let [, Ui] = ui;
          return Ui.day === ii.day
        })));
        return ui[this.claim.claimId] = ii, this.deps.storage.setItem(ei, ui)
      }
      sendCharged(ii, ui, Ui, ei) {
        const Ri = Pi(ui);
        return ii.lines += Ui, ii.bytes += Ri, this.writeDay(ii) ? (this.pageLines += Ui, this.pageBytes += Ri, this.lastSentMs = this.deps.now(), this.deps.send(ui, {
          diag_kind: ei
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);