export const id = 127;
export const ids = [127];
export const modules = {
  7726: (II, LI, eI) => {
    eI.d(LI, {
      b: () => MI,
      e: () => OI
    });
    var AI = eI(7730),
      XI = eI(435);
    const aI = 120,
      KI = 260,
      SI = 1.15,
      fI = 1.2,
      GI = 2,
      uI = 1.08,
      yI = .8,
      TI = .95,
      HI = 8,
      vI = "[\"')\\]\u300d\u300f\uff09]*",
      cI = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${vI}$`),
      JI = new RegExp(`[?\uff1f]${vI}$`),
      BI = new RegExp(`[!\uff01]${vI}$`),
      hI = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      pI = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      zI = new RegExp(`[${pI}]`),
      dI = new RegExp(`[${pI}]|[^${pI}]+`, "g"),
      CI = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function wI(II) {
      let LI = 2166136261;
      for (let eI = 0; eI < II.length; eI++) LI ^= II.charCodeAt(eI), LI = Math.imul(LI, 16777619);
      return (LI >>> 0) / 4294967295 * 2 - 1
    }

    function mI(II) {
      var LI;
      if (zI.test(II)) return 1;
      const eI = II.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        AI = eI.replace(/[^0-9]/g, "");
      if (AI.length > 0 && !/\p{L}/u.test(eI)) return Math.min(AI.length, 4);
      const XI = null !== (LI = eI.match(CI)) && void 0 !== LI ? LI : [];
      if (0 === XI.length) {
        var aI, KI;
        const II = null !== (aI = null === (KI = eI.match(/\p{L}/gu)) || void 0 === KI ? void 0 : KI.length) && void 0 !== aI ? aI : 0;
        return 0 === II ? 0 : Math.min(Math.max(1, Math.round(II / 2.5)), HI)
      }
      const SI = eI.replace(/[^\p{L}]/gu, ""),
        fI = XI.length > 1 && "e" === XI.at(-1) && SI.endsWith("e") && !SI.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(II.replace(/[^\p{L}]/gu, ""));
      return Math.min(XI.length - (fI ? 1 : 0), HI)
    }

    function UI(II) {
      return II.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function sI(II) {
      const LI = II.replace(/[^\p{L}]/gu, "");
      return LI.length >= 2 && LI === LI.toUpperCase() && LI !== LI.toLowerCase()
    }

    function WI(II, LI) {
      var eI;
      const HI = LI && (0, AI.n)(LI),
        vI = null !== (eI = null === HI || void 0 === HI ? void 0 : HI.syllableMs) && void 0 !== eI ? eI : AI.d,
        pI = function(II) {
          const LI = [];
          for (const AI of (0, XI.Oc)(II))
            if ("string" === typeof AI)
              for (const II of AI.split(/(\s+)/)) {
                if ("" === II) continue;
                if (/^\s+$/.test(II)) {
                  LI.push({
                    kind: "space",
                    text: II
                  });
                  continue
                }
                if (!zI.test(II)) {
                  LI.push({
                    kind: "word",
                    text: II,
                    delayMs: 0
                  });
                  continue
                }
                let AI = !0;
                for (const XI of null !== (eI = II.match(dI)) && void 0 !== eI ? eI : []) {
                  var eI;
                  const II = LI.at(-1);
                  AI || "word" !== (null === II || void 0 === II ? void 0 : II.kind) || zI.test(XI) || /[\p{L}\p{N}]/u.test(XI) ? (AI || LI.push({
                    kind: "space",
                    text: "\u200b"
                  }), LI.push({
                    kind: "word",
                    text: XI,
                    delayMs: 0
                  }), AI = !1) : II.text += XI
                }
              } else LI.push({
                kind: "icon",
                text: AI.icon,
                delayMs: 0
              });
          return LI
        }(II),
        CI = [];
      let WI = [];
      for (const AI of pI) "space" !== AI.kind && (WI.push(AI), cI.test(AI.text) && (CI.push(WI), WI = []));
      CI.push(WI);
      const FI = [];
      let lI = 0;
      for (const AI of CI) {
        var nI, DI;
        const II = null !== (nI = null === (DI = AI.at(-1)) || void 0 === DI ? void 0 : DI.text) && void 0 !== nI ? nI : "",
          LI = JI.test(II),
          eI = BI.test(II),
          XI = AI.map((II => "word" === II.kind ? mI(II.text) : 1)),
          pI = XI.findLastIndex((II => II > 0));
        for (const [JI, BI] of AI.entries()) {
          const II = "word" === BI.kind,
            AI = XI[JI];
          BI.delayMs = lI;
          for (let XI = 0; HI && XI < AI; XI++) {
            const {
              intonation: aI
            } = HI;
            let KI = pI > 0 ? -aI.declineSemitones * (JI / pI) : 0;
            KI += wI(`${UI(BI.text)}|${XI}`) * aI.variationSemitones;
            const cI = Math.min(1, aI.variationSemitones);
            let hI = HI.glideSemitones,
              zI = 1;
            eI && (KI += aI.exclaimLiftSemitones, zI *= SI), LI && JI === pI && (KI += aI.questionRiseSemitones * (AI > 1 ? .5 + .5 * XI / (AI - 1) : 1), XI === AI - 1 && (hI = Math.abs(hI) + aI.questionRiseSemitones / 2)), II && sI(BI.text) && (KI += GI * cI, zI *= fI), AI > 1 && 0 === XI && (KI += yI * cI, zI *= uI), FI.push({
              atMs: lI + XI * vI,
              semitones: KI,
              glideSemitones: hI,
              durationMs: XI < AI - 1 ? Math.min(HI.durationMs, vI * TI) : HI.durationMs,
              level: zI
            })
          }
          lI += AI * vI + (cI.test(BI.text) ? KI : hI.test(BI.text) ? aI : 0)
        }
      }
      return {
        pieces: pI.map((II => "space" === II.kind ? II : "icon" === II.kind ? {
          kind: "icon",
          icon: II.text,
          delayMs: II.delayMs
        } : {
          kind: "word",
          text: II.text,
          delayMs: II.delayMs
        })),
        blips: FI
      }
    }
    var FI = eI(1438),
      lI = eI(1493),
      nI = eI(2538);

    function DI(II) {
      if ("string" === typeof II) return II;
      const LI = lI.i.get().getCurrentLanguageCode();
      return (0, FI.u)(LI, II.translationKey, (0, FI.s)(II.params, nI.c.shown))
    }

    function OI(II) {
      const LI = void 0 === II.voice ? null : (0, AI.o)(II.voice),
        eI = LI && (0, AI.n)(LI);
      return {
        plan: WI(DI(II.line), eI),
        synth: eI
      }
    }

    function MI(II) {
      const LI = [];
      let eI = [];
      for (const [XI, aI] of II.entries()) {
        var AI;
        "space" === aI.kind && (" " !== aI.text || "icon" !== (null === (AI = II[XI + 1]) || void 0 === AI ? void 0 : AI.kind)) ? (eI.length > 0 && LI.push(eI), LI.push([aI]), eI = []) : eI.push(aI)
      }
      return eI.length > 0 && LI.push(eI), LI
    }
  },
  65354: (II, LI, eI) => {
    eI.d(LI, {
      c: () => hL
    });
    var AI = eI(44132),
      XI = eI(3831),
      aI = eI(9639),
      KI = eI(9539);
    const SI = aI.l.map((II => {
        const LI = (0, aI.i)(II.source, II.reach).map((II => KI.j[II].id)),
          eI = "water" === II.family;
        return Object.freeze({
          name: II.kind,
          family: II.family,
          reach: II.reach,
          stepTicks: eI ? 5 : 10,
          slopeDistance: eI ? 4 : 2,
          sourceId: KI.j[II.source].id,
          fallingId: KI.j[(0, aI.f)(II.source)].id,
          flowingIds: Object.freeze(LI),
          makesSources: "placedWater" === II.kind,
          stillId: KI.j[II.still].id
        })
      })),
      fI = new Map;
    for (const pL of SI) fI.set(pL.sourceId, Object.freeze({
      kind: pL,
      state: "source",
      distance: 0
    })), fI.set(pL.fallingId, Object.freeze({
      kind: pL,
      state: "falling",
      distance: 0
    })), pL.flowingIds.forEach(((II, LI) => {
      fI.set(II, Object.freeze({
        kind: pL,
        state: "flowing",
        distance: LI + 1
      }))
    }));
    const GI = new Uint8Array(65536);
    for (const [pL, zL] of fI) GI[pL] = "source" === zL.state ? 1 : 2;
    const uI = new Map;
    for (const pL of SI) uI.set(pL.stillId, pL.family);
    KI.j.Obsidian.id, KI.j["Messy Stone"].id;

    function yI(II, LI) {
      return LI && "water" === II ? 2 : 0
    }

    function TI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : HI() + 1,
        LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aI.e,
        eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : aI.c;
      const AI = new Uint8Array(II);
      for (const aI of SI) {
        const KI = ("water" === aI.family ? 1 : 2) << 4,
          SI = LI && "water" === aI.family ? 128 : 0,
          GI = KI | SI | yI(aI.family, LI);
        for (const LI of [aI.stillId, aI.sourceId]) LI < II && (AI[LI] = GI);
        for (const LI of [aI.fallingId, ...aI.flowingIds]) LI < II && (AI[LI] = eI ? KI | SI | 64 | ("flowing" !== (XI = fI.get(LI)).state ? 0 : 2 + Math.round(12 * XI.distance / XI.kind.reach)) : GI)
      }
      var XI;
      return AI
    }

    function HI() {
      let II = 0;
      for (const LI of SI) II = Math.max(II, LI.stillId, LI.sourceId, LI.fallingId, ...LI.flowingIds);
      return II
    }
    var vI = eI(65343),
      cI = eI(45210);
    class JI {
      constructor() {
        this.bounds = new Int32Array(6 * cI.h), this.next = new Float64Array(4 * cI.h), this.sent = new Float64Array(4 * cI.h), this.oN = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      iy(II, LI, eI, AI, XI) {
        this.midX = II + AI / 2, this.midY = LI + XI / 2, this.midZ = eI + AI / 2;
        const aI = this.bounds;
        for (let KI = 0; KI < aI.length; KI += 6) aI[KI] = aI[KI + 1] = aI[KI + 2] = 2147483647, aI[KI + 3] = aI[KI + 4] = aI[KI + 5] = -2147483648
      }
      add(II, LI, eI, AI) {
        const XI = (II >= this.midX ? 1 : 0) | (eI >= this.midY ? 2 : 0) | (AI >= this.midZ ? 4 : 0),
          aI = this.bounds,
          KI = 6 * XI;
        aI[KI] = Math.min(aI[KI], II), aI[KI + 1] = Math.min(aI[KI + 1], LI), aI[KI + 2] = Math.min(aI[KI + 2], AI), aI[KI + 3] = Math.max(aI[KI + 3], II), aI[KI + 4] = Math.max(aI[KI + 4], eI), aI[KI + 5] = Math.max(aI[KI + 5], AI)
      }
      finish(II) {
        const LI = this.bounds,
          eI = this.next;
        eI.fill(0);
        let AI = 0;
        for (let XI = 0; XI < LI.length; XI += 6) {
          if (LI[XI] > LI[XI + 3]) continue;
          const II = LI[XI + 3] + 1 - LI[XI],
            aI = LI[XI + 4] + 1 - LI[XI + 1],
            KI = LI[XI + 5] + 1 - LI[XI + 2],
            SI = 4 * AI;
          eI[SI] = LI[XI] + II / 2, eI[SI + 1] = LI[XI + 1] + aI / 2, eI[SI + 2] = LI[XI + 2] + KI / 2, eI[SI + 3] = Math.sqrt(II * II + aI * aI + KI * KI) / 2 + 8, AI++
        }
        this.send(II, AI)
      }
      clear(II) {
        this.next.fill(0), this.send(II, 0)
      }
      send(II, LI) {
        const {
          next: eI,
          sent: AI
        } = this;
        let XI = LI === this.oN;
        for (let aI = 0; XI && aI < eI.length; aI++) XI = eI[aI] === AI[aI];
        XI || (AI.set(eI), this.oN = LI, II.setLavaLights(AI, LI))
      }
    }
    var BI = eI(65362);
    const hI = 16,
      pI = Math.sqrt(16 / 24),
      zI = .05,
      dI = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      CI = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: XI.d.Standard,
        soft: !1
      },
      wI = {
        colours: dI,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...CI,
        hold: .95
      },
      mI = {
        ...wI,
        life: [pI, pI],
        lift: -24,
        hold: .7
      };

    function UI(II) {
      return Math.sqrt(2 * (II / 4 - zI) / 24)
    }

    function sI(II) {
      const LI = KI.j[II];
      return 0 !== II && !LI.model && !LI.HT && !LI.transTex
    }
    const WI = [(0, vI.h)(0, ...dI), (0, vI.h)(.35, [228, 92, 24], [220, 84, 22]), (0, vI.h)(.85, [206, 70, 18], [198, 64, 16]), (0, vI.h)(1, [196, 62, 16], [188, 56, 14])],
      FI = {
        ...CI,
        ramp: WI,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      lI = [0, 0, 0];
    var nI = function(II) {
      return II[II.Free = 0] = "Free", II[II.Hanging = 1] = "Hanging", II[II.Falling = 2] = "Falling", II
    }(nI || {});

    function DI() {
      return {
        xs: new Int32Array(hI),
        ys: new Int32Array(hI),
        zs: new Int32Array(hI),
        ceilings: new Uint16Array(hI)
      }
    }
    class OI {
      constructor(II, LI) {
        this.lava = II, this.fluidColumn = LI, this.hang = new vI.e(wI, 4, lI), this.land = new vI.e(FI, 4, lI), this.falls = Array.from({
          length: 33
        }, ((II, LI) => new vI.e(function(II) {
          if (0 === II) return mI;
          const LI = UI(II) + .05;
          return {
            ...mI,
            life: [LI, LI],
            hold: .9
          }
        }(LI), 4, lI))), this.live = DI(), this.count = 0, this.next = DI(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: nI.Free,
          timer: 0,
          at: [0, 0, 0],
          drop: 0,
          speck: !1
        }))), this.active = 0, this.at = [0, 0, 0]
      }
      get spotCount() {
        return this.count
      }
      beginSweep() {
        this.seen = 0
      }
      consider(II, LI, eI, AI) {
        let XI = eI;
        for (; XI > eI - 2 + 1 && this.lava[II.getBlockId(LI, XI - 1, AI)];) XI--;
        const aI = XI - 1,
          KI = II.getBlockId(LI, aI, AI);
        if (!(0, BI.c)(KI) || !this.dripsUnder(II, LI, aI, AI)) return;
        this.seen++;
        const SI = this.seen <= hI ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (SI < hI) {
          const II = this.next;
          II.xs[SI] = LI, II.ys[SI] = aI, II.zs[SI] = AI, II.ceilings[SI] = KI
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, hI);
        const II = this.next;
        this.next = this.live, this.live = II
      }
      update(II, LI, eI) {
        this.active > 0 && this.step(II, LI, eI), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * LI, 1), this.budget >= 1 && this.active < 4 && this.start(II, eI) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const II of this.drips) II.phase = nI.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const II of this.falls) II.dispose()
      }
      dripsUnder(II, LI, eI, AI) {
        return 0 === II.getBlockId(LI, eI - 1, AI) && II.isBlockInLoadedChunk(LI, eI - 1, AI)
      }
      start(II, LI) {
        const eI = Math.floor(Math.random() * this.count),
          AI = this.live,
          XI = AI.xs[eI],
          aI = AI.ys[eI],
          SI = AI.zs[eI];
        if (II.getBlockId(XI, aI, SI) !== AI.ceilings[eI] || !this.lava[II.getBlockId(XI, aI + 1, SI)] || !this.dripsUnder(II, XI, aI, SI)) return !1;
        const fI = this.drips.find((II => II.phase === nI.Free)),
          GI = fI.at;
        if (GI[0] = XI + .5 + .35 * (2 * Math.random() - 1), GI[1] = aI - zI, GI[2] = SI + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(II, GI, LI)) return !1;
        fI.phase = nI.Hanging, fI.timer = 2, fI.drop = 0, fI.speck = !1;
        let uI = 0;
        for (let yI = aI - 2; yI > aI - 1 - 8; yI--) {
          const LI = II.getBlockId(XI, yI, SI);
          if (0 !== LI) {
            if (KI.j[LI].HT) {
              const eI = !sI(uI) && LI < this.fluidColumn.length && II.drawsLoweredFluidTops() ? 15 & this.fluidColumn[LI] : 0;
              fI.drop = Math.ceil((16 * (aI - yI - 1) + eI) / 4);
              break
            }
            if (II.isSolidToPlayerBlockId(LI)) {
              fI.speck = (0, BI.c)(LI), fI.drop = 4 * (aI - yI - (fI.speck ? 1 : 0));
              break
            }
            uI = LI
          } else uI = LI
        }
        return this.active++, !0
      }
      step(II, LI, eI) {
        for (const AI of this.drips) {
          if (AI.phase === nI.Free) continue;
          if (AI.timer -= LI, AI.timer > 0) continue;
          if (AI.phase === nI.Hanging) {
            this.falls[AI.drop].emit(II, AI.at, eI) && (AI.phase = nI.Falling, AI.timer = AI.drop ? UI(AI.drop) + .05 : pI);
            continue
          }
          const XI = this.at;
          XI[0] = AI.at[0], XI[1] = AI.at[1] + zI - AI.drop / 4 + .03, XI[2] = AI.at[2], AI.speck && !this.land.emit(II, XI, eI) || (AI.phase = nI.Free, this.active--)
        }
      }
    }
    class MI {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = II, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(II, LI, eI) {
        if (II === this.in) return !1;
        if (this.in = II, II) {
          const II = eI - this.outSinceMs;
          return this.fresh = Number.isNaN(II) || II >= 1e3 - this.marginMs, this.inSinceMs = eI, !1
        }
        const AI = eI - this.inSinceMs;
        this.outSinceMs = eI;
        const XI = this.marginMs;
        return LI && AI >= 250 - XI && (this.fresh || AI >= 1500 - XI)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class NI {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(II, LI, eI) {
        return II ? (this.outSinceMs = -1 / 0, this.redip && eI - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = eI), eI - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = eI), eI - this.outSinceMs >= (LI ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = eI), !1))
      }
      lift(II) {
        this.reset(), this.redip = !0, this.dryFromMs = II
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class ZI {
      constructor(II, LI) {
        this.localPlayerId = II, this.lava = LI, this.hold = new NI, this.surface = new MI(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(II, LI) {
        const eI = this.inLava(II);
        if (this.surface.update(eI, !0, LI) && this.hold.isIn) return this.hold.lift(LI), II.setLavaMuffle(!1), !0;
        const AI = !eI && this.hold.isIn && II.isAlive(this.localPlayerId) && this.bodyInLava(II);
        return !!this.hold.update(eI, AI, LI) && (II.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(II) {
        this.hold.isIn && II.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(II) {
        const LI = II.getCameraPosition(),
          eI = Math.floor(LI[0]),
          AI = Math.floor(LI[1]),
          XI = Math.floor(LI[2]);
        return !!(Number.isFinite(eI) && Number.isFinite(AI) && Number.isFinite(XI)) && (0 !== this.lava[II.getBlockId(eI, AI, XI)] && II.isAlive(this.localPlayerId))
      }
      bodyInLava(II) {
        const LI = II.getPositionView(this.localPlayerId);
        if (!LI) return !1;
        const eI = Math.floor(LI[0]),
          AI = Math.floor(LI[1]),
          XI = Math.floor(LI[2]);
        return 0 !== this.lava[II.getBlockId(eI, AI, XI)] || 0 !== this.lava[II.getBlockId(eI, AI + 1, XI)]
      }
    }
    var jI = eI(896),
      QI = eI(13280),
      iI = eI(29);
    const VI = [.5, .75],
      EI = [.9, 1.1],
      xI = jI.i.kH * jI.i.playerEyeToHeightRatio;
    class YI {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RI;
        this.localPlayerId = II, this.ambientLoops = LI, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          NI: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var II, LI;
          null === (II = this.loops[0]) || void 0 === II || II.setRelativeVolume(this.levels[0]), null === (LI = this.loops[1]) || void 0 === LI || LI.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(II, LI, eI) {
        gI(this.ear, II[0], II[1] + xI, II[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - LI, .001)), this.upStretch = Math.max(1, 9 / Math.max(eI + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(II, LI, eI, AI) {
        if (!this.loopsOn) return;
        const XI = this.earSq(II + .5, LI + 1, eI + .5);
        XI < this.nearestSq && (this.nearestSq = XI, gI(this.nearest, II + .5, LI + 1, eI + .5), gI(this.nearestCell, II, LI, eI), this.nearestId = AI)
      }
      endSweep(II, LI, eI, AI) {
        const XI = this.nearestSq < 81;
        this.loopsOn && (XI || AI) ? (XI || (gI(this.nearest, this.ear[0], this.ear[1] - xI, this.ear[2]), this.nearestId = -1), this.loops[1] && qI(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < qI(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), tI(this.secondCell, this.firstCell), this.secondId = this.firstId, tI(this.second, this.placed[1])), this.place(II, 0, this.nearest, AI ? .6 : 0), tI(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(II, LI, eI) ? this.place(II, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(II, LI) {
        var eI;
        if (qI(LI[0], LI[1], LI[2], this.ear) > 36) return;
        const AI = (0, QI.f)("lavaPop");
        AI && (tI(this.popAt, LI), null === (eI = II.playSound(this.localPlayerId, AI, PI(VI), PI(EI), this.popSettings)) || void 0 === eI || eI.setPannerAttr(rI))
      }
      loopAt(II) {
        return this.loops[II] ? this.placed[II] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (iI.i.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (iI.i.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(II, LI, eI) {
        let {
          xs: AI,
          ys: XI,
          zs: aI,
          blockIds: KI
        } = LI, SI = -1, fI = 81;
        for (let cI = 0; cI < eI; cI++) {
          const II = AI[cI] + .5,
            LI = XI[cI] + 1,
            eI = aI[cI] + .5;
          if (qI(II, LI, eI, this.nearest) < 25) continue;
          const KI = this.earSq(II, LI, eI);
          KI < fI && (fI = KI, SI = cI)
        }
        const [GI, uI, yI] = this.secondCell, [TI, HI, vI] = this.second;
        return !!(this.loops[1] && II.getBlockId(GI, uI, yI) === this.secondId && 0 === II.getBlockId(GI, uI + 1, yI) && qI(TI, HI, vI, this.nearest) >= 25 && Math.sqrt(this.earSq(TI, HI, vI)) < Math.min(9, Math.sqrt(fI) + 2)) || !(SI < 0) && (gI(this.secondCell, AI[SI], XI[SI], aI[SI]), this.secondId = KI[SI], gI(this.second, AI[SI] + .5, XI[SI] + 1, aI[SI] + .5), !0)
      }
      place(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const XI = Math.sqrt(this.earSq(eI[0], eI[1], eI[2])),
          aI = Math.max(0, Math.min(1, (9 - XI) / 5)),
          KI = Math.sqrt(qI(eI[0], eI[1] + xI, eI[2], this.ear)),
          SI = Math.max(AI, .6 * aI * Math.min(1, 4 / KI));
        tI(this.placed[LI], eI);
        const fI = this.loops[LI];
        fI ? Math.abs(SI - this.levels[LI]) > .002 && (this.levels[LI] = SI, fI.setRelativeVolume(SI)) : (this.levels[LI] = SI, this.loops[LI] = II.playSound(this.localPlayerId, "lavaNear", SI, 1, void 0, !0), this.volumeWatch ??= iI.i.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= iI.i.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(II, LI, eI) {
        const AI = LI - this.ear[1];
        return (II - this.ear[0]) ** 2 + (AI * (AI > 0 ? this.upStretch : this.downStretch)) ** 2 + (eI - this.ear[2]) ** 2
      }
      stopLoop(II) {
        var LI;
        null === (LI = this.loops[II]) || void 0 === LI || LI.stop(), this.loops[II] = null
      }
    }
    const rI = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function RI() {
      return !0
    }

    function qI(II, LI, eI, AI) {
      return (II - AI[0]) ** 2 + (LI - AI[1]) ** 2 + (eI - AI[2]) ** 2
    }

    function tI(II, LI) {
      II[0] = LI[0], II[1] = LI[1], II[2] = LI[2]
    }

    function gI(II, LI, eI, AI) {
      II[0] = LI, II[1] = eI, II[2] = AI
    }

    function PI(II) {
      let [LI, eI] = II;
      return LI + Math.random() * (eI - LI)
    }
    const bI = 17,
      kI = Math.ceil(4.25),
      oI = 64,
      IL = 6 - .3 * Math.SQRT2,
      LL = {
        colours: [
          [255, 205, 95],
          [255, 120, 35]
        ],
        alpha: 1,
        size: [.05, .09],
        life: [1.2, 2.2],
        power: [.5, 1],
        lift: -.1,
        spread: .3,
        count: 1,
        blendMode: XI.d.Add,
        soft: !1
      },
      eL = {
        colours: [
          [255, 185, 60],
          [255, 85, 20]
        ],
        alpha: 1,
        size: [.06, .11],
        life: [.45, .8],
        power: [1.6, 2.6],
        lift: -9,
        spread: .55,
        count: 6,
        blendMode: XI.d.Add,
        soft: !1
      },
      AL = {
        colours: [
          [72, 66, 64],
          [46, 43, 43]
        ],
        alpha: [.35, .5],
        size: [.18, .3],
        life: [1.4, 2.2],
        power: [.35, .6],
        lift: .1,
        spread: .15,
        count: 1,
        blendMode: XI.d.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      XL = {
        ...AL,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      aL = [.45, 0, .45],
      KL = [.04, 0, .04],
      SL = [.08, 0, .08],
      fL = [.35, 0, .35];

    function GL(II, LI) {
      return Math.ceil((LI * II.life[1] + 1) * II.count)
    }
    const uL = GL(LL, 4),
      yL = GL(eL, .5),
      TL = GL(AL, .5),
      HL = GL(XL, .6);

    function vL(II, LI, eI, AI, XI, aI, KI) {
      II.xs[LI] = eI, II.ys[LI] = AI, II.zs[LI] = XI, II.blockIds[LI] = aI, II.surfaceYs[LI] = KI
    }

    function cL() {
      return {
        xs: new Int32Array(oI),
        ys: new Int32Array(oI),
        zs: new Int32Array(oI),
        blockIds: new Uint16Array(oI),
        surfaceYs: new Float32Array(oI)
      }
    }
    class JL {
      constructor(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = II, this.sounds = LI, this.lava = new Uint8Array(65536), this.fluidColumn = TI(), this.embers = new vI.e(LL, uL, aL), this.pops = new vI.e(eL, yL, KL), this.popSmoke = new vI.e(AL, TL, SL), this.smoke = new vI.e(XL, HL, fL), this.drips = new OI(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = cL(), this.count = 0, this.next = cL(), this.seen = 0, this.nearLive = cL(), this.nearCount = 0, this.nearNext = cL(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(kI * bI), this.heights = new Int32Array(kI * bI), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new JI;
        for (const eI of function(II) {
            return SI.filter((LI => LI.family === II)).flatMap((II => [II.stillId, II.sourceId, II.fallingId, ...II.flowingIds]))
          }("lava")) this.lava[eI] = 1;
        this.eye = LI ? new ZI(II, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(II, LI) {
        this.frame++;
        const eI = II.particlesEnabled();
        if (!eI && !this.sounds) return void this.reset(II);
        const AI = this.eye;
        AI && (this.lavaNear || AI.busy) && AI.update(II, performance.now()) && (this.lastSweepMs = -1 / 0);
        const XI = eI && this.drawsParticles;
        if (this.dripping && !XI && this.drips.reset(), this.dripping = XI, this.band < 4) this.sweepBand(II);
        else {
          const LI = performance.now();
          if (LI - this.lastSweepMs >= 500) {
            const eI = II.getPositionView(this.localPlayerId);
            if (!eI) return void this.reset(II);
            this.lastSweepMs = LI, this.startSweep(eI), this.sweepBand(II)
          }
        }
        const aI = Math.min(LI, 250) / 1e3;
        this.emit(II, aI, eI), XI && this.drips.update(II, aI, this.frame)
      }
      dispose(II) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(II)
      }
      reset(II) {
        var LI, eI;
        this.lights.clear(II), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (LI = this.eye) || void 0 === LI || LI.reset(II), null === (eI = this.sounds) || void 0 === eI || eI.stop()
      }
      startSweep(II) {
        var LI;
        this.x0 = Math.floor(II[0]) - 8, this.y0 = Math.floor(II[1]) - 5, this.z0 = Math.floor(II[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = II[0], this.ear[1] = II[1] + xI, this.ear[2] = II[2], this.feetY = II[1], this.band = 0, this.lights.iy(this.x0, this.y0, this.z0, bI, 9), this.drips.beginSweep(), null === (LI = this.sounds) || void 0 === LI || LI.beginSweep(II, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(II) {
        const {
          ids: LI,
          heights: eI,
          next: AI,
          nearNext: XI,
          ear: aI,
          x0: KI,
          y0: SI
        } = this, fI = this.z0 + this.band * kI, GI = Math.min(fI + kI, this.z0 + bI), uI = (GI - fI) * bI;
        II.readColumnTops(KI, fI, KI + bI, GI, SI, SI + 9, this.lava, LI, eI);
        const yI = II.drawsLoweredFluidTops();
        for (let JI = 0; JI < uI; JI++) {
          var TI;
          const GI = LI[JI];
          if (0 === GI) continue;
          this.lavaSeen = !0;
          const uI = KI + JI % bI,
            HI = eI[JI],
            vI = fI + Math.floor(JI / bI);
          if (this.lights.add(uI, SI, HI, vI), this.dripping && this.drips.consider(II, uI, HI, vI), !II.isBlockInLoadedChunk(uI, HI + 1, vI) || 0 !== II.getBlockId(uI, HI + 1, vI)) continue;
          null === (TI = this.sounds) || void 0 === TI || TI.offer(uI, HI, vI, GI), this.seen++;
          const cI = this.seen <= oI ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            BI = HI + 1 - (yI ? (15 & this.fluidColumn[GI]) / 16 : 0);
          cI < oI && vL(AI, cI, uI, HI, vI, GI, BI);
          const hI = uI + .5 - aI[0],
            pI = vI + .5 - aI[2],
            zI = Math.max(Math.abs(BI - aI[1]), Math.abs(BI - this.feetY));
          if (hI * hI + zI * zI + pI * pI <= IL * IL) {
            this.nearSeen++;
            const II = this.nearSeen <= oI ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            II < oI && vL(XI, II, uI, HI, vI, GI, BI)
          }
        }
        var HI, vI, cI;
        (this.band++, 4 === this.band) && (this.lights.finish(II), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, oI), this.next = this.live, this.live = AI, this.nearCount = Math.min(this.nearSeen, oI), this.nearNext = this.nearLive, this.nearLive = XI, this.drips.endSweep(), null === (HI = this.sounds) || void 0 === HI || HI.endSweep(II, AI, this.count, null !== (vI = null === (cI = this.eye) || void 0 === cI ? void 0 : cI.isInside) && void 0 !== vI && vI))
      }
      emit(II, LI, eI) {
        const AI = this.count;
        if (0 === AI) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var XI;
        (this.emberBudget = BL(this.emberBudget, AI, 3, 4, LI), this.popBudget = BL(this.popBudget, this.nearCount, 14, .5, LI), this.smokeBudget = BL(this.smokeBudget, AI, 6, .6, LI), eI && this.emberBudget >= 1 && this.pickCell(II, this.live, AI, 0) && this.embers.emit(II, this.centre, this.frame) && this.emberBudget--, eI && this.smokeBudget >= 1 && this.pickCell(II, this.live, AI, 0) && this.smoke.emit(II, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(II, this.nearLive, this.nearCount, .3) && (!eI || this.pops.emit(II, this.centre, this.frame))) && (eI && this.popSmoke.emit(II, this.centre, this.frame), null === (XI = this.sounds) || void 0 === XI || XI.pop(II, this.centre), this.popBudget--)
      }
      pickCell(II, LI, eI, AI) {
        const XI = Math.floor(Math.random() * eI),
          aI = LI.xs[XI],
          KI = LI.ys[XI],
          SI = LI.zs[XI];
        if (II.getBlockId(aI, KI, SI) !== LI.blockIds[XI] || 0 !== II.getBlockId(aI, KI + 1, SI)) return !1;
        const fI = this.centre;
        return fI[0] = aI + .5 + AI * (2 * Math.random() - 1), fI[1] = LI.surfaceYs[XI], fI[2] = SI + .5 + AI * (2 * Math.random() - 1), !0
      }
    }

    function BL(II, LI, eI, AI, XI) {
      return Math.min(II + Math.min(LI / eI, AI) * XI, 2)
    }

    function hL(II, LI) {
      let eI;
      const XI = new JL(II, new YI(II, LI));
      return {
        onCreate(II) {
          eI = II, (0, AI.d)() && XI.drawNoParticles()
        },
        onAfterRender(II) {
          XI.onAfterRender(eI, II)
        },
        onClose() {
          XI.dispose(eI)
        }
      }
    }
  },
  65343: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI,
      e: () => SI,
      h: () => XI
    });
    const AI = 1 / .6;

    function XI(II, LI, eI) {
      return {
        at: II,
        colours: [LI, eI],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const aI = {
      kind: "smokePuff"
    };

    function KI(II) {
      const [
        [LI, eI, AI],
        [XI, aI, KI]
      ] = II.colours, [SI, fI] = "number" === typeof II.alpha ? [II.alpha, II.alpha] : II.alpha, GI = {
        minColor: [LI, eI, AI, SI],
        maxColor: [XI, aI, KI, fI]
      }, uI = [{
        timeFraction: 0,
        ...GI
      }];
      return II.hold && uI.push({
        timeFraction: II.hold,
        ...GI
      }), uI.push({
        timeFraction: 1,
        minColor: [LI, eI, AI, 0],
        maxColor: [XI, aI, KI, 0]
      }), uI
    }
    class SI {
      constructor(II, LI, eI) {
        this.style = II, this.capacity = LI, this.half = eI, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(II, LI, eI) {
        var AI;
        let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (eI === this.lastFrame) return !1;
        if (this.lastFrame = eI, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const aI = null !== (AI = this.particles) && void 0 !== AI ? AI : this.make(II, LI, eI);
        return aI && (aI.moveTo(LI, this.half), aI.emit(XI)), !0
      }
      make(II, LI, eI) {
        if (eI - this.failedFrame < this.retryFrames && eI >= this.failedFrame) return null;
        const XI = II.createParticles(function(II, LI) {
          var eI, XI;
          return {
            texture: null !== (eI = II.texture) && void 0 !== eI ? eI : II.soft ? aI : "square_particle",
            capacity: LI,
            minLifeTime: II.life[0] / AI,
            maxLifeTime: II.life[1] / AI,
            minEmitPower: II.power[0] * AI,
            maxEmitPower: II.power[1] * AI,
            minSize: II.size[0],
            maxSize: II.size[1],
            emitRate: 0,
            gravity: [0, II.lift * AI * AI, 0],
            dir1: [-II.spread, 1, -II.spread],
            dir2: [II.spread, 1, II.spread],
            colorGradients: II.ramp ? (XI = II.ramp, XI.map((II => {
              let {
                at: LI,
                colours: [
                  [eI, AI, XI],
                  [aI, KI, SI]
                ],
                alpha: fI
              } = II;
              return {
                timeFraction: LI,
                minColor: [eI, AI, XI, fI],
                maxColor: [aI, KI, SI, fI]
              }
            }))) : KI(II),
            blendMode: II.blendMode,
            shrinkFrom: II.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: LI,
          half: this.half
        });
        return XI.isLive() ? (this.retryFrames = 0, this.particles = XI, XI) : (XI.dispose(), this.failedFrame = eI, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var II;
        null === (II = this.particles) || void 0 === II || II.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44132: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI
    });
    var AI = eI(936),
      XI = eI(121);
    const aI = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function KI() {
      return "undefined" !== typeof window && (II = (0, XI.isMobile)(), LI = (0, AI.e)(), II && null !== LI && aI.has(LI));
      var II, LI
    }
  },
  65362: (II, LI, eI) => {
    eI.d(LI, {
      b: () => fI,
      c: () => SI
    });
    var AI = eI(9539),
      XI = eI(9585),
      aI = eI(9593);
    const KI = XI.j.map((II => {
      let {
        dx: LI,
        dz: eI
      } = II;
      return [LI, 0, eI]
    }));

    function SI(II) {
      const LI = AI.j[II];
      return !!LI && II !== AI.e && !LI.model && !LI.HT && !1 !== LI.solid && !LI.Ix
    }
    class fI {
      constructor(II) {
        this.model = II, this.reshapeOffsets = [...KI, [0, -1, 0]]
      }
      handles(II) {
        const LI = AI.j[II];
        return (null === LI || void 0 === LI ? void 0 : LI.model) === this.model && void 0 !== LI.attachedTop
      }
      affects(II) {
        return this.handles(II) || SI(II) || (0, aI.n)(AI.j[II])
      }
      shape(II, LI, eI, KI, fI) {
        let GI = this.handles(II(LI, eI + 1, KI)) ? XI.d : 0;
        return XI.j.forEach(((fI, uI) => {
          let {
            dx: yI,
            dz: TI
          } = fI;
          const HI = II(LI + yI, eI, KI + TI);
          (this.handles(HI) || SI(HI) || function(II, LI) {
            const eI = AI.j[II];
            return (0, aI.n)(eI) && (0, aI.i)(eI.meta.rot) === (0 !== XI.j[LI].dx)
          }(HI, uI)) && (GI |= 1 << uI)
        })), (0, AI.k)((0, XI.h)(AI.j[fI].meta.rootName, GI))
      }
    }
  },
  7730: (II, LI, eI) => {
    eI.d(LI, {
      d: () => XI,
      h: () => AI,
      j: () => aI,
      n: () => fI,
      o: () => KI
    });
    const AI = ["sine", "triangle", "square", "sawtooth"],
      XI = 55,
      aI = {
        soft: {
          waveform: "sine",
          pitchHz: 300,
          glideSemitones: -.5,
          durationMs: 80,
          attackMs: 6,
          releaseMs: 18,
          lowpassHz: null,
          volume: .6,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 1.5,
            questionRiseSemitones: 3.5,
            exclaimLiftSemitones: 1.5
          },
          syllableMs: 60
        },
        regular: {
          waveform: "triangle",
          pitchHz: 195,
          glideSemitones: -.6,
          durationMs: 70,
          attackMs: 2,
          releaseMs: 12,
          lowpassHz: null,
          volume: 1,
          intonation: {
            variationSemitones: 1.5,
            declineSemitones: 2,
            questionRiseSemitones: 4,
            exclaimLiftSemitones: 2
          },
          syllableMs: 52
        },
        dark: {
          waveform: "sawtooth",
          pitchHz: 80,
          glideSemitones: -.6,
          durationMs: 85,
          attackMs: 6,
          releaseMs: 16,
          lowpassHz: 420,
          volume: 1.05,
          intonation: {
            variationSemitones: 1,
            declineSemitones: 3.5,
            questionRiseSemitones: 2.5,
            exclaimLiftSemitones: 1
          },
          syllableMs: 64
        },
        "high-pitched": {
          waveform: "triangle",
          pitchHz: 300,
          glideSemitones: -.8,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: null,
          volume: .8,
          intonation: {
            variationSemitones: 2.2,
            declineSemitones: 2,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3
          },
          syllableMs: 44
        },
        gruff: {
          waveform: "sawtooth",
          pitchHz: 105,
          glideSemitones: -.8,
          durationMs: 75,
          attackMs: 4,
          releaseMs: 14,
          lowpassHz: 900,
          volume: .85,
          intonation: {
            variationSemitones: 1.2,
            declineSemitones: 3,
            questionRiseSemitones: 3,
            exclaimLiftSemitones: 2
          },
          syllableMs: 58
        },
        lively: {
          waveform: "square",
          pitchHz: 230,
          glideSemitones: .6,
          durationMs: 55,
          attackMs: 2,
          releaseMs: 10,
          lowpassHz: 2400,
          volume: .5,
          intonation: {
            variationSemitones: 2.6,
            declineSemitones: 1.5,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 3.5
          },
          syllableMs: 44
        },
        posh: {
          waveform: "triangle",
          pitchHz: 175,
          glideSemitones: 1.2,
          durationMs: 90,
          attackMs: 6,
          releaseMs: 20,
          lowpassHz: 2e3,
          volume: 1,
          intonation: {
            variationSemitones: 2,
            declineSemitones: 4,
            questionRiseSemitones: 5,
            exclaimLiftSemitones: 2.5
          },
          syllableMs: 60
        },
        mechanical: {
          waveform: "square",
          pitchHz: 140,
          glideSemitones: 0,
          durationMs: 60,
          attackMs: 0,
          releaseMs: 4,
          lowpassHz: 1400,
          volume: .55,
          intonation: {
            variationSemitones: 0,
            declineSemitones: 0,
            questionRiseSemitones: 0,
            exclaimLiftSemitones: 0
          },
          syllableMs: 62
        }
      };

    function KI(II) {
      return "string" !== typeof II ? II : Object.hasOwn(aI, II) ? aI[II] : null
    }

    function SI(II, LI, eI) {
      return Math.min(eI, Math.max(LI, II))
    }

    function fI(II) {
      const LI = SI(II.durationMs, 10, 500),
        eI = SI(II.attackMs, 0, LI),
        {
          intonation: XI
        } = II;
      return {
        waveform: AI.includes(II.waveform) ? II.waveform : "sine",
        pitchHz: SI(II.pitchHz, 20, 4e3),
        glideSemitones: SI(II.glideSemitones, -24, 24),
        durationMs: LI,
        attackMs: eI,
        releaseMs: SI(II.releaseMs, 0, LI - eI),
        lowpassHz: null === II.lowpassHz ? null : SI(II.lowpassHz, 20, 2e4),
        volume: SI(II.volume, 0, 2),
        intonation: {
          variationSemitones: SI(XI.variationSemitones, 0, 6),
          declineSemitones: SI(XI.declineSemitones, 0, 12),
          questionRiseSemitones: SI(XI.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: SI(XI.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: SI(II.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);