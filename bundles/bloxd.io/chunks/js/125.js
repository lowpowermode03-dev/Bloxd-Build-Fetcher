export const id = 125;
export const ids = [125];
export const modules = {
  7904: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => fE,
      f: () => BE
    });
    var uE = XE(7912),
      OE = XE(452);
    const pE = 120,
      lE = 260,
      UE = 1.15,
      DE = 1.2,
      qE = 2,
      CE = 1.08,
      IE = .8,
      cE = .95,
      LE = 8,
      ME = "[\"')\\]\u300d\u300f\uff09]*",
      eE = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${ME}$`),
      AE = new RegExp(`[?\uff1f]${ME}$`),
      PE = new RegExp(`[!\uff01]${ME}$`),
      oE = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      JE = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      TE = new RegExp(`[${JE}]`),
      yE = new RegExp(`[${JE}]|[^${JE}]+`, "g"),
      bE = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function HE(EE) {
      let mE = 2166136261;
      for (let XE = 0; XE < EE.length; XE++) mE ^= EE.charCodeAt(XE), mE = Math.imul(mE, 16777619);
      return (mE >>> 0) / 4294967295 * 2 - 1
    }

    function hE(EE) {
      var mE;
      if (TE.test(EE)) return 1;
      const XE = EE.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        uE = XE.replace(/[^0-9]/g, "");
      if (uE.length > 0 && !/\p{L}/u.test(XE)) return Math.min(uE.length, 4);
      const OE = null !== (mE = XE.match(bE)) && void 0 !== mE ? mE : [];
      if (0 === OE.length) {
        var pE, lE;
        const EE = null !== (pE = null === (lE = XE.match(/\p{L}/gu)) || void 0 === lE ? void 0 : lE.length) && void 0 !== pE ? pE : 0;
        return 0 === EE ? 0 : Math.min(Math.max(1, Math.round(EE / 2.5)), LE)
      }
      const UE = XE.replace(/[^\p{L}]/gu, ""),
        DE = OE.length > 1 && "e" === OE.at(-1) && UE.endsWith("e") && !UE.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(EE.replace(/[^\p{L}]/gu, ""));
      return Math.min(OE.length - (DE ? 1 : 0), LE)
    }

    function jE(EE) {
      return EE.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function zE(EE) {
      const mE = EE.replace(/[^\p{L}]/gu, "");
      return mE.length >= 2 && mE === mE.toUpperCase() && mE !== mE.toLowerCase()
    }

    function QE(EE, mE) {
      var XE;
      const LE = mE && (0, uE.k)(mE),
        ME = null !== (XE = null === LE || void 0 === LE ? void 0 : LE.syllableMs) && void 0 !== XE ? XE : uE.c,
        JE = function(EE) {
          const mE = [];
          for (const uE of (0, OE.Jc)(EE))
            if ("string" === typeof uE)
              for (const EE of uE.split(/(\s+)/)) {
                if ("" === EE) continue;
                if (/^\s+$/.test(EE)) {
                  mE.push({
                    kind: "space",
                    text: EE
                  });
                  continue
                }
                if (!TE.test(EE)) {
                  mE.push({
                    kind: "word",
                    text: EE,
                    delayMs: 0
                  });
                  continue
                }
                let uE = !0;
                for (const OE of null !== (XE = EE.match(yE)) && void 0 !== XE ? XE : []) {
                  var XE;
                  const EE = mE.at(-1);
                  uE || "word" !== (null === EE || void 0 === EE ? void 0 : EE.kind) || TE.test(OE) || /[\p{L}\p{N}]/u.test(OE) ? (uE || mE.push({
                    kind: "space",
                    text: "\u200b"
                  }), mE.push({
                    kind: "word",
                    text: OE,
                    delayMs: 0
                  }), uE = !1) : EE.text += OE
                }
              } else mE.push({
                kind: "icon",
                text: uE.icon,
                delayMs: 0
              });
          return mE
        }(EE),
        bE = [];
      let QE = [];
      for (const uE of JE) "space" !== uE.kind && (QE.push(uE), eE.test(uE.text) && (bE.push(QE), QE = []));
      bE.push(QE);
      const SE = [];
      let iE = 0;
      for (const uE of bE) {
        var sE, RE;
        const EE = null !== (sE = null === (RE = uE.at(-1)) || void 0 === RE ? void 0 : RE.text) && void 0 !== sE ? sE : "",
          mE = AE.test(EE),
          XE = PE.test(EE),
          OE = uE.map((EE => "word" === EE.kind ? hE(EE.text) : 1)),
          JE = OE.findLastIndex((EE => EE > 0));
        for (const [AE, PE] of uE.entries()) {
          const EE = "word" === PE.kind,
            uE = OE[AE];
          PE.delayMs = iE;
          for (let OE = 0; LE && OE < uE; OE++) {
            const {
              intonation: pE
            } = LE;
            let lE = JE > 0 ? -pE.declineSemitones * (AE / JE) : 0;
            lE += HE(`${jE(PE.text)}|${OE}`) * pE.variationSemitones;
            const eE = Math.min(1, pE.variationSemitones);
            let oE = LE.glideSemitones,
              TE = 1;
            XE && (lE += pE.exclaimLiftSemitones, TE *= UE), mE && AE === JE && (lE += pE.questionRiseSemitones * (uE > 1 ? .5 + .5 * OE / (uE - 1) : 1), OE === uE - 1 && (oE = Math.abs(oE) + pE.questionRiseSemitones / 2)), EE && zE(PE.text) && (lE += qE * eE, TE *= DE), uE > 1 && 0 === OE && (lE += IE * eE, TE *= CE), SE.push({
              atMs: iE + OE * ME,
              semitones: lE,
              glideSemitones: oE,
              durationMs: OE < uE - 1 ? Math.min(LE.durationMs, ME * cE) : LE.durationMs,
              level: TE
            })
          }
          iE += uE * ME + (eE.test(PE.text) ? lE : oE.test(PE.text) ? pE : 0)
        }
      }
      return {
        pieces: JE.map((EE => "space" === EE.kind ? EE : "icon" === EE.kind ? {
          kind: "icon",
          icon: EE.text,
          delayMs: EE.delayMs
        } : {
          kind: "word",
          text: EE.text,
          delayMs: EE.delayMs
        })),
        blips: SE
      }
    }
    var SE = XE(1530),
      iE = XE(1580),
      sE = XE(2633);

    function RE(EE) {
      if ("string" === typeof EE) return EE;
      const mE = iE.c.get().getCurrentLanguageCode();
      return (0, SE.s)(mE, EE.translationKey, (0, SE.r)(EE.params, sE.b.shown))
    }

    function BE(EE) {
      const mE = void 0 === EE.voice ? null : (0, uE.o)(EE.voice),
        XE = mE && (0, uE.k)(mE);
      return {
        plan: QE(RE(EE.line), XE),
        synth: XE
      }
    }

    function fE(EE) {
      const mE = [];
      let XE = [];
      for (const [OE, pE] of EE.entries()) {
        var uE;
        "space" === pE.kind && (" " !== pE.text || "icon" !== (null === (uE = EE[OE + 1]) || void 0 === uE ? void 0 : uE.kind)) ? (XE.length > 0 && mE.push(XE), mE.push([pE]), XE = []) : XE.push(pE)
      }
      return XE.length > 0 && mE.push(XE), mE
    }
  },
  64401: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => om
    });
    var uE = XE(43748),
      OE = XE(3930),
      pE = XE(9793),
      lE = XE(9704);
    const UE = pE.m.map((EE => {
        const mE = (0, pE.j)(EE.source, EE.reach).map((EE => lE.f[EE].id)),
          XE = "water" === EE.family;
        return Object.freeze({
          name: EE.kind,
          family: EE.family,
          reach: EE.reach,
          stepTicks: XE ? 5 : 10,
          slopeDistance: XE ? 4 : 2,
          sourceId: lE.f[EE.source].id,
          fallingId: lE.f[(0, pE.i)(EE.source)].id,
          flowingIds: Object.freeze(mE),
          makesSources: "placedWater" === EE.kind,
          stillId: lE.f[EE.still].id
        })
      })),
      DE = new Map;
    for (const Jm of UE) DE.set(Jm.sourceId, Object.freeze({
      kind: Jm,
      state: "source",
      distance: 0
    })), DE.set(Jm.fallingId, Object.freeze({
      kind: Jm,
      state: "falling",
      distance: 0
    })), Jm.flowingIds.forEach(((EE, mE) => {
      DE.set(EE, Object.freeze({
        kind: Jm,
        state: "flowing",
        distance: mE + 1
      }))
    }));
    const qE = new Uint8Array(65536);
    for (const [Jm, Tm] of DE) qE[Jm] = "source" === Tm.state ? 1 : 2;
    const CE = new Map;
    for (const Jm of UE) CE.set(Jm.stillId, Jm.family);
    lE.f.Obsidian.id, lE.f["Messy Stone"].id;

    function IE(EE, mE) {
      return mE && "water" === EE ? 2 : 0
    }

    function cE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LE() + 1,
        mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pE.g,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pE.e;
      const uE = new Uint8Array(EE);
      for (const pE of UE) {
        const lE = ("water" === pE.family ? 1 : 2) << 4,
          UE = mE && "water" === pE.family ? 128 : 0,
          qE = lE | UE | IE(pE.family, mE);
        for (const mE of [pE.stillId, pE.sourceId]) mE < EE && (uE[mE] = qE);
        for (const mE of [pE.fallingId, ...pE.flowingIds]) mE < EE && (uE[mE] = XE ? lE | UE | 64 | ("flowing" !== (OE = DE.get(mE)).state ? 0 : 2 + Math.round(12 * OE.distance / OE.kind.reach)) : qE)
      }
      var OE;
      return uE
    }

    function LE() {
      let EE = 0;
      for (const mE of UE) EE = Math.max(EE, mE.stillId, mE.sourceId, mE.fallingId, ...mE.flowingIds);
      return EE
    }
    var ME = XE(64394),
      eE = XE(44823);
    class AE {
      constructor() {
        this.bounds = new Int32Array(6 * eE.j), this.next = new Float64Array(4 * eE.j), this.sent = new Float64Array(4 * eE.j), this.vG = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      zI(EE, mE, XE, uE, OE) {
        this.midX = EE + uE / 2, this.midY = mE + OE / 2, this.midZ = XE + uE / 2;
        const pE = this.bounds;
        for (let lE = 0; lE < pE.length; lE += 6) pE[lE] = pE[lE + 1] = pE[lE + 2] = 2147483647, pE[lE + 3] = pE[lE + 4] = pE[lE + 5] = -2147483648
      }
      add(EE, mE, XE, uE) {
        const OE = (EE >= this.midX ? 1 : 0) | (XE >= this.midY ? 2 : 0) | (uE >= this.midZ ? 4 : 0),
          pE = this.bounds,
          lE = 6 * OE;
        pE[lE] = Math.min(pE[lE], EE), pE[lE + 1] = Math.min(pE[lE + 1], mE), pE[lE + 2] = Math.min(pE[lE + 2], uE), pE[lE + 3] = Math.max(pE[lE + 3], EE), pE[lE + 4] = Math.max(pE[lE + 4], XE), pE[lE + 5] = Math.max(pE[lE + 5], uE)
      }
      finish(EE) {
        const mE = this.bounds,
          XE = this.next;
        XE.fill(0);
        let uE = 0;
        for (let OE = 0; OE < mE.length; OE += 6) {
          if (mE[OE] > mE[OE + 3]) continue;
          const EE = mE[OE + 3] + 1 - mE[OE],
            pE = mE[OE + 4] + 1 - mE[OE + 1],
            lE = mE[OE + 5] + 1 - mE[OE + 2],
            UE = 4 * uE;
          XE[UE] = mE[OE] + EE / 2, XE[UE + 1] = mE[OE + 1] + pE / 2, XE[UE + 2] = mE[OE + 2] + lE / 2, XE[UE + 3] = Math.sqrt(EE * EE + pE * pE + lE * lE) / 2 + 8, uE++
        }
        this.send(EE, uE)
      }
      clear(EE) {
        this.next.fill(0), this.send(EE, 0)
      }
      send(EE, mE) {
        const {
          next: XE,
          sent: uE
        } = this;
        let OE = mE === this.vG;
        for (let pE = 0; OE && pE < XE.length; pE++) OE = XE[pE] === uE[pE];
        OE || (uE.set(XE), this.vG = mE, EE.setLavaLights(uE, mE))
      }
    }
    var PE = XE(64408);
    const oE = 16,
      JE = Math.sqrt(16 / 24),
      TE = .05,
      yE = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      bE = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: OE.c.Standard,
        soft: !1
      },
      HE = {
        colours: yE,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...bE,
        hold: .95
      },
      hE = {
        ...HE,
        life: [JE, JE],
        lift: -24,
        hold: .7
      };

    function jE(EE) {
      return Math.sqrt(2 * (EE / 4 - TE) / 24)
    }

    function zE(EE) {
      const mE = lE.f[EE];
      return 0 !== EE && !mE.model && !mE.Oc && !mE.transTex
    }
    const QE = [(0, ME.f)(0, ...yE), (0, ME.f)(.35, [228, 92, 24], [220, 84, 22]), (0, ME.f)(.85, [206, 70, 18], [198, 64, 16]), (0, ME.f)(1, [196, 62, 16], [188, 56, 14])],
      SE = {
        ...bE,
        ramp: QE,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      iE = [0, 0, 0];
    var sE = function(EE) {
      return EE[EE.Free = 0] = "Free", EE[EE.Hanging = 1] = "Hanging", EE[EE.Falling = 2] = "Falling", EE
    }(sE || {});

    function RE() {
      return {
        xs: new Int32Array(oE),
        ys: new Int32Array(oE),
        zs: new Int32Array(oE),
        ceilings: new Uint16Array(oE)
      }
    }
    class BE {
      constructor(EE, mE) {
        this.lava = EE, this.fluidColumn = mE, this.hang = new ME.e(HE, 4, iE), this.land = new ME.e(SE, 4, iE), this.falls = Array.from({
          length: 33
        }, ((EE, mE) => new ME.e(function(EE) {
          if (0 === EE) return hE;
          const mE = jE(EE) + .05;
          return {
            ...hE,
            life: [mE, mE],
            hold: .9
          }
        }(mE), 4, iE))), this.live = RE(), this.count = 0, this.next = RE(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: sE.Free,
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
      consider(EE, mE, XE, uE) {
        let OE = XE;
        for (; OE > XE - 2 + 1 && this.lava[EE.getBlockId(mE, OE - 1, uE)];) OE--;
        const pE = OE - 1,
          lE = EE.getBlockId(mE, pE, uE);
        if (!(0, PE.e)(lE) || !this.dripsUnder(EE, mE, pE, uE)) return;
        this.seen++;
        const UE = this.seen <= oE ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (UE < oE) {
          const EE = this.next;
          EE.xs[UE] = mE, EE.ys[UE] = pE, EE.zs[UE] = uE, EE.ceilings[UE] = lE
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, oE);
        const EE = this.next;
        this.next = this.live, this.live = EE
      }
      update(EE, mE, XE) {
        this.active > 0 && this.step(EE, mE, XE), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * mE, 1), this.budget >= 1 && this.active < 4 && this.start(EE, XE) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const EE of this.drips) EE.phase = sE.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const EE of this.falls) EE.dispose()
      }
      dripsUnder(EE, mE, XE, uE) {
        return 0 === EE.getBlockId(mE, XE - 1, uE) && EE.isBlockInLoadedChunk(mE, XE - 1, uE)
      }
      start(EE, mE) {
        const XE = Math.floor(Math.random() * this.count),
          uE = this.live,
          OE = uE.xs[XE],
          pE = uE.ys[XE],
          UE = uE.zs[XE];
        if (EE.getBlockId(OE, pE, UE) !== uE.ceilings[XE] || !this.lava[EE.getBlockId(OE, pE + 1, UE)] || !this.dripsUnder(EE, OE, pE, UE)) return !1;
        const DE = this.drips.find((EE => EE.phase === sE.Free)),
          qE = DE.at;
        if (qE[0] = OE + .5 + .35 * (2 * Math.random() - 1), qE[1] = pE - TE, qE[2] = UE + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(EE, qE, mE)) return !1;
        DE.phase = sE.Hanging, DE.timer = 2, DE.drop = 0, DE.speck = !1;
        let CE = 0;
        for (let IE = pE - 2; IE > pE - 1 - 8; IE--) {
          const mE = EE.getBlockId(OE, IE, UE);
          if (0 !== mE) {
            if (lE.f[mE].Oc) {
              const XE = !zE(CE) && mE < this.fluidColumn.length && EE.drawsLoweredFluidTops() ? 15 & this.fluidColumn[mE] : 0;
              DE.drop = Math.ceil((16 * (pE - IE - 1) + XE) / 4);
              break
            }
            if (EE.isSolidToPlayerBlockId(mE)) {
              DE.speck = (0, PE.e)(mE), DE.drop = 4 * (pE - IE - (DE.speck ? 1 : 0));
              break
            }
            CE = mE
          } else CE = mE
        }
        return this.active++, !0
      }
      step(EE, mE, XE) {
        for (const uE of this.drips) {
          if (uE.phase === sE.Free) continue;
          if (uE.timer -= mE, uE.timer > 0) continue;
          if (uE.phase === sE.Hanging) {
            this.falls[uE.drop].emit(EE, uE.at, XE) && (uE.phase = sE.Falling, uE.timer = uE.drop ? jE(uE.drop) + .05 : JE);
            continue
          }
          const OE = this.at;
          OE[0] = uE.at[0], OE[1] = uE.at[1] + TE - uE.drop / 4 + .03, OE[2] = uE.at[2], uE.speck && !this.land.emit(EE, OE, XE) || (uE.phase = sE.Free, this.active--)
        }
      }
    }
    class fE {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = EE, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(EE, mE, XE) {
        if (EE === this.in) return !1;
        if (this.in = EE, EE) {
          const EE = XE - this.outSinceMs;
          return this.fresh = Number.isNaN(EE) || EE >= 1e3 - this.marginMs, this.inSinceMs = XE, !1
        }
        const uE = XE - this.inSinceMs;
        this.outSinceMs = XE;
        const OE = this.marginMs;
        return mE && uE >= 250 - OE && (this.fresh || uE >= 1500 - OE)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class KE {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(EE, mE, XE) {
        return EE ? (this.outSinceMs = -1 / 0, this.redip && XE - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = XE), XE - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = XE), XE - this.outSinceMs >= (mE ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = XE), !1))
      }
      lift(EE) {
        this.reset(), this.redip = !0, this.dryFromMs = EE
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class gE {
      constructor(EE, mE) {
        this.localPlayerId = EE, this.lava = mE, this.hold = new KE, this.surface = new fE(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(EE, mE) {
        const XE = this.inLava(EE);
        if (this.surface.update(XE, !0, mE) && this.hold.isIn) return this.hold.lift(mE), EE.setLavaMuffle(!1), !0;
        const uE = !XE && this.hold.isIn && EE.isAlive(this.localPlayerId) && this.bodyInLava(EE);
        return !!this.hold.update(XE, uE, mE) && (EE.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(EE) {
        this.hold.isIn && EE.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(EE) {
        const mE = EE.getCameraPosition(),
          XE = Math.floor(mE[0]),
          uE = Math.floor(mE[1]),
          OE = Math.floor(mE[2]);
        return !!(Number.isFinite(XE) && Number.isFinite(uE) && Number.isFinite(OE)) && (0 !== this.lava[EE.getBlockId(XE, uE, OE)] && EE.isAlive(this.localPlayerId))
      }
      bodyInLava(EE) {
        const mE = EE.getPositionView(this.localPlayerId);
        if (!mE) return !1;
        const XE = Math.floor(mE[0]),
          uE = Math.floor(mE[1]),
          OE = Math.floor(mE[2]);
        return 0 !== this.lava[EE.getBlockId(XE, uE, OE)] || 0 !== this.lava[EE.getBlockId(XE, uE + 1, OE)]
      }
    }
    var WE = XE(939),
      xE = XE(13259),
      NE = XE(33);
    const FE = [.5, .75],
      wE = [.9, 1.1],
      GE = WE.f.QL * WE.f.playerEyeToHeightRatio;
    class vE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VE;
        this.localPlayerId = EE, this.ambientLoops = mE, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          Sm: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var EE, mE;
          null === (EE = this.loops[0]) || void 0 === EE || EE.setRelativeVolume(this.levels[0]), null === (mE = this.loops[1]) || void 0 === mE || mE.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(EE, mE, XE) {
        rE(this.ear, EE[0], EE[1] + GE, EE[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - mE, .001)), this.upStretch = Math.max(1, 9 / Math.max(XE + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(EE, mE, XE, uE) {
        if (!this.loopsOn) return;
        const OE = this.earSq(EE + .5, mE + 1, XE + .5);
        OE < this.nearestSq && (this.nearestSq = OE, rE(this.nearest, EE + .5, mE + 1, XE + .5), rE(this.nearestCell, EE, mE, XE), this.nearestId = uE)
      }
      endSweep(EE, mE, XE, uE) {
        const OE = this.nearestSq < 81;
        this.loopsOn && (OE || uE) ? (OE || (rE(this.nearest, this.ear[0], this.ear[1] - GE, this.ear[2]), this.nearestId = -1), this.loops[1] && YE(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < YE(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), kE(this.secondCell, this.firstCell), this.secondId = this.firstId, kE(this.second, this.placed[1])), this.place(EE, 0, this.nearest, uE ? .6 : 0), kE(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(EE, mE, XE) ? this.place(EE, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(EE, mE) {
        var XE;
        if (YE(mE[0], mE[1], mE[2], this.ear) > 36) return;
        const uE = (0, xE.c)("lavaPop");
        uE && (kE(this.popAt, mE), null === (XE = EE.playSound(this.localPlayerId, uE, ZE(FE), ZE(wE), this.popSettings)) || void 0 === XE || XE.setPannerAttr(nE))
      }
      loopAt(EE) {
        return this.loops[EE] ? this.placed[EE] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (NE.n.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (NE.n.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(EE, mE, XE) {
        let {
          xs: uE,
          ys: OE,
          zs: pE,
          blockIds: lE
        } = mE, UE = -1, DE = 81;
        for (let eE = 0; eE < XE; eE++) {
          const EE = uE[eE] + .5,
            mE = OE[eE] + 1,
            XE = pE[eE] + .5;
          if (YE(EE, mE, XE, this.nearest) < 25) continue;
          const lE = this.earSq(EE, mE, XE);
          lE < DE && (DE = lE, UE = eE)
        }
        const [qE, CE, IE] = this.secondCell, [cE, LE, ME] = this.second;
        return !!(this.loops[1] && EE.getBlockId(qE, CE, IE) === this.secondId && 0 === EE.getBlockId(qE, CE + 1, IE) && YE(cE, LE, ME, this.nearest) >= 25 && Math.sqrt(this.earSq(cE, LE, ME)) < Math.min(9, Math.sqrt(DE) + 2)) || !(UE < 0) && (rE(this.secondCell, uE[UE], OE[UE], pE[UE]), this.secondId = lE[UE], rE(this.second, uE[UE] + .5, OE[UE] + 1, pE[UE] + .5), !0)
      }
      place(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const OE = Math.sqrt(this.earSq(XE[0], XE[1], XE[2])),
          pE = Math.max(0, Math.min(1, (9 - OE) / 5)),
          lE = Math.sqrt(YE(XE[0], XE[1] + GE, XE[2], this.ear)),
          UE = Math.max(uE, .6 * pE * Math.min(1, 4 / lE));
        kE(this.placed[mE], XE);
        const DE = this.loops[mE];
        DE ? Math.abs(UE - this.levels[mE]) > .002 && (this.levels[mE] = UE, DE.setRelativeVolume(UE)) : (this.levels[mE] = UE, this.loops[mE] = EE.playSound(this.localPlayerId, "lavaNear", UE, 1, void 0, !0), this.volumeWatch ??= NE.n.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= NE.n.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(EE, mE, XE) {
        const uE = mE - this.ear[1];
        return (EE - this.ear[0]) ** 2 + (uE * (uE > 0 ? this.upStretch : this.downStretch)) ** 2 + (XE - this.ear[2]) ** 2
      }
      stopLoop(EE) {
        var mE;
        null === (mE = this.loops[EE]) || void 0 === mE || mE.stop(), this.loops[EE] = null
      }
    }
    const nE = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function VE() {
      return !0
    }

    function YE(EE, mE, XE, uE) {
      return (EE - uE[0]) ** 2 + (mE - uE[1]) ** 2 + (XE - uE[2]) ** 2
    }

    function kE(EE, mE) {
      EE[0] = mE[0], EE[1] = mE[1], EE[2] = mE[2]
    }

    function rE(EE, mE, XE, uE) {
      EE[0] = mE, EE[1] = XE, EE[2] = uE
    }

    function ZE(EE) {
      let [mE, XE] = EE;
      return mE + Math.random() * (XE - mE)
    }
    const dE = 17,
      aE = Math.ceil(4.25),
      tE = 64,
      Em = 6 - .3 * Math.SQRT2,
      mm = {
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
        blendMode: OE.c.Add,
        soft: !1
      },
      Xm = {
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
        blendMode: OE.c.Add,
        soft: !1
      },
      um = {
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
        blendMode: OE.c.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Om = {
        ...um,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      pm = [.45, 0, .45],
      lm = [.04, 0, .04],
      Um = [.08, 0, .08],
      Dm = [.35, 0, .35];

    function qm(EE, mE) {
      return Math.ceil((mE * EE.life[1] + 1) * EE.count)
    }
    const Cm = qm(mm, 4),
      Im = qm(Xm, .5),
      cm = qm(um, .5),
      Lm = qm(Om, .6);

    function Mm(EE, mE, XE, uE, OE, pE, lE) {
      EE.xs[mE] = XE, EE.ys[mE] = uE, EE.zs[mE] = OE, EE.blockIds[mE] = pE, EE.surfaceYs[mE] = lE
    }

    function em() {
      return {
        xs: new Int32Array(tE),
        ys: new Int32Array(tE),
        zs: new Int32Array(tE),
        blockIds: new Uint16Array(tE),
        surfaceYs: new Float32Array(tE)
      }
    }
    class Am {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = EE, this.sounds = mE, this.lava = new Uint8Array(65536), this.fluidColumn = cE(), this.embers = new ME.e(mm, Cm, pm), this.pops = new ME.e(Xm, Im, lm), this.popSmoke = new ME.e(um, cm, Um), this.smoke = new ME.e(Om, Lm, Dm), this.drips = new BE(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = em(), this.count = 0, this.next = em(), this.seen = 0, this.nearLive = em(), this.nearCount = 0, this.nearNext = em(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(aE * dE), this.heights = new Int32Array(aE * dE), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new AE;
        for (const XE of function(EE) {
            return UE.filter((mE => mE.family === EE)).flatMap((EE => [EE.stillId, EE.sourceId, EE.fallingId, ...EE.flowingIds]))
          }("lava")) this.lava[XE] = 1;
        this.eye = mE ? new gE(EE, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(EE, mE) {
        this.frame++;
        const XE = EE.particlesEnabled();
        if (!XE && !this.sounds) return void this.reset(EE);
        const uE = this.eye;
        uE && (this.lavaNear || uE.busy) && uE.update(EE, performance.now()) && (this.lastSweepMs = -1 / 0);
        const OE = XE && this.drawsParticles;
        if (this.dripping && !OE && this.drips.reset(), this.dripping = OE, this.band < 4) this.sweepBand(EE);
        else {
          const mE = performance.now();
          if (mE - this.lastSweepMs >= 500) {
            const XE = EE.getPositionView(this.localPlayerId);
            if (!XE) return void this.reset(EE);
            this.lastSweepMs = mE, this.startSweep(XE), this.sweepBand(EE)
          }
        }
        const pE = Math.min(mE, 250) / 1e3;
        this.emit(EE, pE, XE), OE && this.drips.update(EE, pE, this.frame)
      }
      dispose(EE) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(EE)
      }
      reset(EE) {
        var mE, XE;
        this.lights.clear(EE), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (mE = this.eye) || void 0 === mE || mE.reset(EE), null === (XE = this.sounds) || void 0 === XE || XE.stop()
      }
      startSweep(EE) {
        var mE;
        this.x0 = Math.floor(EE[0]) - 8, this.y0 = Math.floor(EE[1]) - 5, this.z0 = Math.floor(EE[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = EE[0], this.ear[1] = EE[1] + GE, this.ear[2] = EE[2], this.feetY = EE[1], this.band = 0, this.lights.zI(this.x0, this.y0, this.z0, dE, 9), this.drips.beginSweep(), null === (mE = this.sounds) || void 0 === mE || mE.beginSweep(EE, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(EE) {
        const {
          ids: mE,
          heights: XE,
          next: uE,
          nearNext: OE,
          ear: pE,
          x0: lE,
          y0: UE
        } = this, DE = this.z0 + this.band * aE, qE = Math.min(DE + aE, this.z0 + dE), CE = (qE - DE) * dE;
        EE.readColumnTops(lE, DE, lE + dE, qE, UE, UE + 9, this.lava, mE, XE);
        const IE = EE.drawsLoweredFluidTops();
        for (let AE = 0; AE < CE; AE++) {
          var cE;
          const qE = mE[AE];
          if (0 === qE) continue;
          this.lavaSeen = !0;
          const CE = lE + AE % dE,
            LE = XE[AE],
            ME = DE + Math.floor(AE / dE);
          if (this.lights.add(CE, UE, LE, ME), this.dripping && this.drips.consider(EE, CE, LE, ME), !EE.isBlockInLoadedChunk(CE, LE + 1, ME) || 0 !== EE.getBlockId(CE, LE + 1, ME)) continue;
          null === (cE = this.sounds) || void 0 === cE || cE.offer(CE, LE, ME, qE), this.seen++;
          const eE = this.seen <= tE ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            PE = LE + 1 - (IE ? (15 & this.fluidColumn[qE]) / 16 : 0);
          eE < tE && Mm(uE, eE, CE, LE, ME, qE, PE);
          const oE = CE + .5 - pE[0],
            JE = ME + .5 - pE[2],
            TE = Math.max(Math.abs(PE - pE[1]), Math.abs(PE - this.feetY));
          if (oE * oE + TE * TE + JE * JE <= Em * Em) {
            this.nearSeen++;
            const EE = this.nearSeen <= tE ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            EE < tE && Mm(OE, EE, CE, LE, ME, qE, PE)
          }
        }
        var LE, ME, eE;
        (this.band++, 4 === this.band) && (this.lights.finish(EE), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, tE), this.next = this.live, this.live = uE, this.nearCount = Math.min(this.nearSeen, tE), this.nearNext = this.nearLive, this.nearLive = OE, this.drips.endSweep(), null === (LE = this.sounds) || void 0 === LE || LE.endSweep(EE, uE, this.count, null !== (ME = null === (eE = this.eye) || void 0 === eE ? void 0 : eE.isInside) && void 0 !== ME && ME))
      }
      emit(EE, mE, XE) {
        const uE = this.count;
        if (0 === uE) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var OE;
        (this.emberBudget = Pm(this.emberBudget, uE, 3, 4, mE), this.popBudget = Pm(this.popBudget, this.nearCount, 14, .5, mE), this.smokeBudget = Pm(this.smokeBudget, uE, 6, .6, mE), XE && this.emberBudget >= 1 && this.pickCell(EE, this.live, uE, 0) && this.embers.emit(EE, this.centre, this.frame) && this.emberBudget--, XE && this.smokeBudget >= 1 && this.pickCell(EE, this.live, uE, 0) && this.smoke.emit(EE, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(EE, this.nearLive, this.nearCount, .3) && (!XE || this.pops.emit(EE, this.centre, this.frame))) && (XE && this.popSmoke.emit(EE, this.centre, this.frame), null === (OE = this.sounds) || void 0 === OE || OE.pop(EE, this.centre), this.popBudget--)
      }
      pickCell(EE, mE, XE, uE) {
        const OE = Math.floor(Math.random() * XE),
          pE = mE.xs[OE],
          lE = mE.ys[OE],
          UE = mE.zs[OE];
        if (EE.getBlockId(pE, lE, UE) !== mE.blockIds[OE] || 0 !== EE.getBlockId(pE, lE + 1, UE)) return !1;
        const DE = this.centre;
        return DE[0] = pE + .5 + uE * (2 * Math.random() - 1), DE[1] = mE.surfaceYs[OE], DE[2] = UE + .5 + uE * (2 * Math.random() - 1), !0
      }
    }

    function Pm(EE, mE, XE, uE, OE) {
      return Math.min(EE + Math.min(mE / XE, uE) * OE, 2)
    }

    function om(EE, mE) {
      let XE;
      const OE = new Am(EE, new vE(EE, mE));
      return {
        onCreate(EE) {
          XE = EE, (0, uE.b)() && OE.drawNoParticles()
        },
        onAfterRender(EE) {
          OE.onAfterRender(XE, EE)
        },
        onClose() {
          OE.dispose(XE)
        }
      }
    }
  },
  64394: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE,
      e: () => UE,
      f: () => OE
    });
    const uE = 1 / .6;

    function OE(EE, mE, XE) {
      return {
        at: EE,
        colours: [mE, XE],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const pE = {
      kind: "smokePuff"
    };

    function lE(EE) {
      const [
        [mE, XE, uE],
        [OE, pE, lE]
      ] = EE.colours, [UE, DE] = "number" === typeof EE.alpha ? [EE.alpha, EE.alpha] : EE.alpha, qE = {
        minColor: [mE, XE, uE, UE],
        maxColor: [OE, pE, lE, DE]
      }, CE = [{
        timeFraction: 0,
        ...qE
      }];
      return EE.hold && CE.push({
        timeFraction: EE.hold,
        ...qE
      }), CE.push({
        timeFraction: 1,
        minColor: [mE, XE, uE, 0],
        maxColor: [OE, pE, lE, 0]
      }), CE
    }
    class UE {
      constructor(EE, mE, XE) {
        this.style = EE, this.capacity = mE, this.half = XE, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(EE, mE, XE) {
        var uE;
        let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (XE === this.lastFrame) return !1;
        if (this.lastFrame = XE, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const pE = null !== (uE = this.particles) && void 0 !== uE ? uE : this.make(EE, mE, XE);
        return pE && (pE.moveTo(mE, this.half), pE.emit(OE)), !0
      }
      make(EE, mE, XE) {
        if (XE - this.failedFrame < this.retryFrames && XE >= this.failedFrame) return null;
        const OE = EE.createParticles(function(EE, mE) {
          var XE, OE;
          return {
            texture: null !== (XE = EE.texture) && void 0 !== XE ? XE : EE.soft ? pE : "square_particle",
            capacity: mE,
            minLifeTime: EE.life[0] / uE,
            maxLifeTime: EE.life[1] / uE,
            minEmitPower: EE.power[0] * uE,
            maxEmitPower: EE.power[1] * uE,
            minSize: EE.size[0],
            maxSize: EE.size[1],
            emitRate: 0,
            gravity: [0, EE.lift * uE * uE, 0],
            dir1: [-EE.spread, 1, -EE.spread],
            dir2: [EE.spread, 1, EE.spread],
            colorGradients: EE.ramp ? (OE = EE.ramp, OE.map((EE => {
              let {
                at: mE,
                colours: [
                  [XE, uE, OE],
                  [pE, lE, UE]
                ],
                alpha: DE
              } = EE;
              return {
                timeFraction: mE,
                minColor: [XE, uE, OE, DE],
                maxColor: [pE, lE, UE, DE]
              }
            }))) : lE(EE),
            blendMode: EE.blendMode,
            shrinkFrom: EE.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: mE,
          half: this.half
        });
        return OE.isLive() ? (this.retryFrames = 0, this.particles = OE, OE) : (OE.dispose(), this.failedFrame = XE, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var EE;
        null === (EE = this.particles) || void 0 === EE || EE.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  43748: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE
    });
    var uE = XE(981),
      OE = XE(129);
    const pE = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function lE() {
      return "undefined" !== typeof window && (EE = (0, OE.isMobile)(), mE = (0, uE.b)(), EE && null !== mE && pE.has(mE));
      var EE, mE
    }
  },
  64408: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      e: () => UE
    });
    var uE = XE(9704),
      OE = XE(9750),
      pE = XE(9759);
    const lE = OE.p.map((EE => {
      let {
        dx: mE,
        dz: XE
      } = EE;
      return [mE, 0, XE]
    }));

    function UE(EE) {
      const mE = uE.f[EE];
      return !!mE && EE !== uE.c && !mE.model && !mE.Oc && !1 !== mE.solid && !mE.RY
    }
    class DE {
      constructor(EE) {
        this.model = EE, this.reshapeOffsets = [...lE, [0, -1, 0]]
      }
      handles(EE) {
        const mE = uE.f[EE];
        return (null === mE || void 0 === mE ? void 0 : mE.model) === this.model && void 0 !== mE.attachedTop
      }
      affects(EE) {
        return this.handles(EE) || UE(EE) || (0, pE.k)(uE.f[EE])
      }
      shape(EE, mE, XE, lE, DE) {
        let qE = this.handles(EE(mE, XE + 1, lE)) ? OE.k : 0;
        return OE.p.forEach(((DE, CE) => {
          let {
            dx: IE,
            dz: cE
          } = DE;
          const LE = EE(mE + IE, XE, lE + cE);
          (this.handles(LE) || UE(LE) || function(EE, mE) {
            const XE = uE.f[EE];
            return (0, pE.k)(XE) && (0, pE.i)(XE.meta.rot) === (0 !== OE.p[mE].dx)
          }(LE, CE)) && (qE |= 1 << CE)
        })), (0, uE.j)((0, OE.l)(uE.f[DE].meta.rootName, qE))
      }
    }
  },
  7912: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      d: () => uE,
      g: () => pE,
      k: () => DE,
      o: () => lE
    });
    const uE = ["sine", "triangle", "square", "sawtooth"],
      OE = 55,
      pE = {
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

    function lE(EE) {
      return "string" !== typeof EE ? EE : Object.hasOwn(pE, EE) ? pE[EE] : null
    }

    function UE(EE, mE, XE) {
      return Math.min(XE, Math.max(mE, EE))
    }

    function DE(EE) {
      const mE = UE(EE.durationMs, 10, 500),
        XE = UE(EE.attackMs, 0, mE),
        {
          intonation: OE
        } = EE;
      return {
        waveform: uE.includes(EE.waveform) ? EE.waveform : "sine",
        pitchHz: UE(EE.pitchHz, 20, 4e3),
        glideSemitones: UE(EE.glideSemitones, -24, 24),
        durationMs: mE,
        attackMs: XE,
        releaseMs: UE(EE.releaseMs, 0, mE - XE),
        lowpassHz: null === EE.lowpassHz ? null : UE(EE.lowpassHz, 20, 2e4),
        volume: UE(EE.volume, 0, 2),
        intonation: {
          variationSemitones: UE(OE.variationSemitones, 0, 6),
          declineSemitones: UE(OE.declineSemitones, 0, 12),
          questionRiseSemitones: UE(OE.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: UE(OE.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: UE(EE.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);