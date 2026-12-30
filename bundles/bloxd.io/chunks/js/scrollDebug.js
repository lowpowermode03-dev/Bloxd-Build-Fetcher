export const id = 71;
export const ids = [71];
export const modules = {
  8292: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      MAX_LINES: () => vD,
      MAX_SETTLE_MS: () => TD,
      SETTLE_MS: () => kD,
      ScrollDebugLog: () => WD,
      changeText: () => jD,
      elementText: () => eD,
      fullStateText: () => FD,
      startScrollDebug: () => wD,
      touchedText: () => bD
    });
    var cD = aD(25),
      mD = aD(2381);
    const kD = 300,
      TD = 2e3,
      vD = 40,
      nD = 2,
      sD = {
        vvOffsetTop: "vv offsetTop",
        vvOffsetLeft: "vv offsetLeft",
        vvPageTop: "vv pageTop",
        vvPageLeft: "vv pageLeft",
        vvHeight: "vv height",
        vvScale: "vv scale",
        scrollX: "scrollX",
        scrollY: "scrollY",
        scrollHeight: "scrollHeight",
        innerHeight: "innerHeight"
      },
      ID = Object.keys(sD),
      uD = new Set(["scrollHeight", "innerHeight"]);

    function yD(DD, ED) {
      const aD = 10 ** ED;
      return Math.round(DD * aD) / aD
    }

    function SD() {
      const DD = window.visualViewport;
      return {
        vvOffsetTop: yD(DD.offsetTop, 1),
        vvOffsetLeft: yD(DD.offsetLeft, 1),
        vvPageTop: yD(DD.pageTop, 1),
        vvPageLeft: yD(DD.pageLeft, 1),
        vvHeight: yD(DD.height, 1),
        vvScale: yD(DD.scale, 3),
        scrollX: yD(window.scrollX, 1),
        scrollY: yD(window.scrollY, 1),
        scrollHeight: document.documentElement.scrollHeight,
        innerHeight: window.innerHeight
      }
    }

    function CD(DD, ED) {
      return `${sD[DD]} ${ED}`
    }

    function FD(DD) {
      return ID.map((ED => CD(ED, String(DD[ED])))).join(", ")
    }

    function jD(DD, ED, aD, cD) {
      return ID.flatMap((mD => {
        const kD = DD[mD] !== ED[mD],
          TD = aD[mD] < Math.min(DD[mD], ED[mD]) || cD[mD] > Math.max(DD[mD], ED[mD]);
        if (!kD && !TD && !uD.has(mD)) return [];
        return [CD(mD, `${kD?`${DD[mD]} -> ${ED[mD]}`:String(ED[mD])}${TD?` (via ${aD[mD]}..${cD[mD]})`:""}`)]
      })).join(", ")
    }

    function VD(DD, ED, aD) {
      return Object.fromEntries(ID.map((cD => [cD, aD(DD[cD], ED[cD])])))
    }

    function eD(DD) {
      var ED;
      const aD = (null !== (ED = DD.getAttribute("class")) && void 0 !== ED ? ED : "").trim().replace(/\s+/g, ".").slice(0, 40);
      return `${DD.tagName.toLowerCase()}${aD?`.${aD}`:""}`
    }

    function bD(DD, ED) {
      const aD = [];
      for (let cD = DD.parentElement; null !== cD && aD.length < nD; cD = cD.parentElement) {
        const DD = ED(cD);
        "auto" !== DD && aD.push(`${DD} on ${eD(cD)}`)
      }
      return `${eD(DD)} touch-action ${ED(DD)}${aD.length>0?` (${aD.join(", ")})`:""}`
    }
    class WD {
      constructor(DD) {
        this.deps = DD, this.last = void 0, this.low = void 0, this.high = void 0, this.innerScrolled = null, this.burstInGame = !1, this.burstTouch = null, this.lines = 0, this.capped = !1, this.burstStartMs = 0, this.lastEventMs = 0, this.timer = null, this.settle = () => {
          const DD = this.deps.now(),
            ED = DD - this.lastEventMs;
          if (ED < kD && DD - this.burstStartMs < TD) return void(this.timer = setTimeout(this.settle, kD - ED));
          this.timer = null;
          const aD = this.deps.read(),
            {
              last: cD,
              innerScrolled: mD,
              burstTouch: nD
            } = this,
            sD = VD(this.low, aD, Math.min),
            uD = VD(this.high, aD, Math.max);
          if (this.last = aD, this.low = aD, this.high = aD, this.innerScrolled = null, SD = sD, CD = uD, ID.every((DD => SD[DD] === CD[DD])) || !this.burstInGame || !this.deps.inGame()) return;
          var SD, CD;
          if (this.lines === vD) return this.capped = !0, void this.deps.log(`further changes unlogged: ${vD} lines logged`);
          this.lines++;
          const FD = null === nD ? "no touch yet" : `touch on ${nD.text}, ${Math.round(this.burstStartMs-nD.atMs)} ms before`,
            bD = null === mD ? "" : `; inner scroll ${eD(mD)} scrollTop ${yD(mD.scrollTop,1)}`;
          this.deps.log(`moved over ${Math.round(DD-this.burstStartMs)} ms; ${FD}${bD}: ${jD(cD,aD,sD,uD)}`)
        }, this.last = DD.read(), this.low = this.last, this.high = this.last, DD.log(`start: ${FD(this.last)}`)
      }
      moved() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (this.capped) return;
        const ED = null === this.timer ? this.deps.lastTouch() : this.burstTouch;
        if (null !== DD && (null === ED || !DD.contains(ED.target))) return;
        const aD = this.deps.now();
        this.lastEventMs = aD, null === this.timer && (this.burstStartMs = aD, this.burstInGame = this.deps.inGame(), this.burstTouch = ED, this.timer = setTimeout(this.settle, kD));
        const cD = this.deps.read();
        this.low = VD(this.low, cD, Math.min), this.high = VD(this.high, cD, Math.max), this.innerScrolled = null !== DD && void 0 !== DD ? DD : this.innerScrolled
      }
    }

    function wD() {
      let DD = null;
      const ED = new WD({
        read: SD,
        inGame: () => "inGame" === cD.d.get("gameState"),
        lastTouch: () => DD,
        log: DD => {
          (0, mD.k)("scroll", DD)
        },
        now: () => performance.now()
      });
      document.addEventListener("touchstart", (ED => {
        if (ED.target instanceof Element) {
          const aD = bD(ED.target, (DD => getComputedStyle(DD).touchAction));
          DD = {
            target: ED.target,
            text: aD,
            atMs: performance.now()
          }
        }
      }), {
        capture: !0,
        passive: !0
      }), document.addEventListener("scroll", (DD => {
        ED.moved(DD.target instanceof Element ? DD.target : null)
      }), {
        capture: !0,
        passive: !0
      });
      const aD = () => {
        ED.moved()
      };
      window.addEventListener("resize", aD, {
        passive: !0
      }), window.visualViewport.addEventListener("scroll", aD, {
        passive: !0
      }), window.visualViewport.addEventListener("resize", aD, {
        passive: !0
      })
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);