export const id = 40;
export const ids = [40];
export const modules = {
  42139: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      DUMP_GAP_MS: () => HF,
      DiagSink: () => CF,
      ITEM_GAP_MS: () => VF,
      ITEM_METADATA_BYTES: () => uF,
      MAX_LINE_CHARS: () => ZF,
      MAX_MESSAGE_BYTES: () => UF
    });
    const EF = "bloxdDiagSinkDays",
      VF = 4e4,
      UF = 2048,
      ZF = 400,
      pF = 262144,
      uF = 1500,
      HF = 6e5,
      NF = new TextEncoder;

    function rF(FF) {
      return NF.encode(FF).length
    }

    function AF(FF) {
      return uF + rF(FF)
    }
    class CF {
      constructor(FF, LF) {
        this.claim = FF, this.deps = LF, this.queue = [], this.pageLines = 0, this.pageBytes = 0, this.stopped = !1, this.dropped = !1, this.lastSentMs = Number.NEGATIVE_INFINITY, this.lastDumpMs = void 0, this.sentDumps = new Map, this.lastDumpMs = LF.now()
      }
      start() {
        setInterval((() => {
          this.Kr()
        }), VF), window.addEventListener("visibilitychange", (() => {
          "hidden" === document.visibilityState && (this.deps.releaseHeld(), this.flush())
        }), !0)
      }
      add(FF) {
        this.stopped || (this.pageLines + this.queue.length < 500 ? this.queue.push(function(FF) {
          const LF = FF.replace(/\n/g, " | ");
          if (LF.length <= ZF) return LF;
          let yF = ZF - 3;
          const EF = LF.charCodeAt(yF - 1);
          return EF >= 55296 && EF <= 56319 && yF--, `${LF.slice(0,yF)}...`
        }(FF)) : this.dropped = !0)
      }
      Kr() {
        this.deps.now() - this.lastDumpMs >= HF && (this.lastDumpMs = this.deps.now(), this.queueDumps()), this.flush()
      }
      flush() {
        if (this.stopped || 0 === this.queue.length || this.deps.now() - this.lastSentMs < VF - 1e3) return;
        const FF = this.readDay(),
          LF = [];
        let yF = 0,
          EF = null;
        for (const VF of this.queue) {
          const ZF = rF(VF) + (LF.length > 0 ? 1 : 0);
          if (yF + ZF > UF) break;
          const HF = uF + yF + ZF;
          if (this.pageBytes + HF > pF) {
            EF = "page";
            break
          }
          if (!this.dayFits(FF, LF.length + 1, HF)) {
            EF = "day";
            break
          }
          LF.push(VF), yF += ZF
        }
        null === EF && this.dropped && LF.length === this.queue.length && (EF = "page"), this.queue.splice(0, LF.length), LF.length > 0 && !this.sendCharged(FF, LF.join("\n"), LF.length, "lines") || null !== EF && this.stopAt(EF, FF)
      }
      queueDumps() {
        for (const [FF, LF] of this.deps.dumps()) {
          const yF = LF.split("\n").slice(0, 20),
            EF = yF.join("\n");
          if (this.sentDumps.get(FF) !== EF) {
            this.sentDumps.set(FF, EF);
            for (const LF of yF) this.add(`[dump:${FF}] ${LF}`)
          }
        }
      }
      stopAt(FF, LF) {
        this.stopped = !0, this.queue.length = 0;
        const yF = "page" === FF ? "diag_cap: the page's cap (500 lines, 256 KB), so this page sends no more" : `diag_cap: the claim's daily cap (${this.claim.perClientLines} lines, ${this.dayBytes()/1e3} KB), so it sends no more today`;
        if ("day" === FF) {
          if (LF.capSent) return;
          LF.capSent = !0
        } else if (!this.dayFits(LF, 1, AF(yF))) return;
        this.sendCharged(LF, yF, 1, "cap")
      }
      dayBytes() {
        return 400 * this.claim.perClientLines
      }
      dayFits(FF, LF, yF) {
        return FF.lines + LF <= this.claim.perClientLines && FF.bytes + yF <= this.dayBytes()
      }
      readDays() {
        var FF;
        return null !== (FF = this.deps.storage.getItem(EF)) && void 0 !== FF ? FF : {}
      }
      readDay() {
        const FF = new Date(this.deps.now()).toISOString().slice(0, 10),
          LF = this.readDays()[this.claim.claimId];
        return (null === LF || void 0 === LF ? void 0 : LF.day) === FF ? LF : {
          day: FF,
          lines: 0,
          bytes: 0,
          capSent: !1
        }
      }
      writeDay(FF) {
        const LF = Object.fromEntries(Object.entries(this.readDays()).filter((LF => {
          let [, yF] = LF;
          return yF.day === FF.day
        })));
        return LF[this.claim.claimId] = FF, this.deps.storage.setItem(EF, LF)
      }
      sendCharged(FF, LF, yF, EF) {
        const VF = AF(LF);
        return FF.lines += yF, FF.bytes += VF, this.writeDay(FF) ? (this.pageLines += yF, this.pageBytes += VF, this.lastSentMs = this.deps.now(), this.deps.send(LF, {
          diag_kind: EF
        }), !0) : (console.warn("The diag sink can't keep its daily count, so it sends nothing"), this.stopped = !0, this.queue.length = 0, !1)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);