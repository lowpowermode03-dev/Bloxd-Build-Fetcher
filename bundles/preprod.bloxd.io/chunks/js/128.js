export const id = 128;
export const ids = [128];
export const modules = {
  7931: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => UV,
      e: () => CV
    });
    var kV = FV(7934),
      iV = FV(481);
    const lV = 120,
      fV = 260,
      KV = 1.15,
      yV = 1.2,
      IV = 2,
      dV = 1.08,
      XV = .8,
      MV = .95,
      LV = 8,
      jV = "[\"')\\]\u300d\u300f\uff09]*",
      RV = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${jV}$`),
      eV = new RegExp(`[?\uff1f]${jV}$`),
      gV = new RegExp(`[!\uff01]${jV}$`),
      YV = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      wV = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      oV = new RegExp(`[${wV}]`),
      OV = new RegExp(`[${wV}]|[^${wV}]+`, "g"),
      tV = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function qV(VV) {
      let GV = 2166136261;
      for (let FV = 0; FV < VV.length; FV++) GV ^= VV.charCodeAt(FV), GV = Math.imul(GV, 16777619);
      return (GV >>> 0) / 4294967295 * 2 - 1
    }

    function AV(VV) {
      var GV;
      if (oV.test(VV)) return 1;
      const FV = VV.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        kV = FV.replace(/[^0-9]/g, "");
      if (kV.length > 0 && !/\p{L}/u.test(FV)) return Math.min(kV.length, 4);
      const iV = null !== (GV = FV.match(tV)) && void 0 !== GV ? GV : [];
      if (0 === iV.length) {
        var lV, fV;
        const VV = null !== (lV = null === (fV = FV.match(/\p{L}/gu)) || void 0 === fV ? void 0 : fV.length) && void 0 !== lV ? lV : 0;
        return 0 === VV ? 0 : Math.min(Math.max(1, Math.round(VV / 2.5)), LV)
      }
      const KV = FV.replace(/[^\p{L}]/gu, ""),
        yV = iV.length > 1 && "e" === iV.at(-1) && KV.endsWith("e") && !KV.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(VV.replace(/[^\p{L}]/gu, ""));
      return Math.min(iV.length - (yV ? 1 : 0), LV)
    }

    function TV(VV) {
      return VV.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function cV(VV) {
      const GV = VV.replace(/[^\p{L}]/gu, "");
      return GV.length >= 2 && GV === GV.toUpperCase() && GV !== GV.toLowerCase()
    }

    function pV(VV, GV) {
      var FV;
      const LV = GV && (0, kV.g)(GV),
        jV = null !== (FV = null === LV || void 0 === LV ? void 0 : LV.syllableMs) && void 0 !== FV ? FV : kV.c,
        wV = function(VV) {
          const GV = [];
          for (const kV of (0, iV.Vc)(VV))
            if ("string" === typeof kV)
              for (const VV of kV.split(/(\s+)/)) {
                if ("" === VV) continue;
                if (/^\s+$/.test(VV)) {
                  GV.push({
                    kind: "space",
                    text: VV
                  });
                  continue
                }
                if (!oV.test(VV)) {
                  GV.push({
                    kind: "word",
                    text: VV,
                    delayMs: 0
                  });
                  continue
                }
                let kV = !0;
                for (const iV of null !== (FV = VV.match(OV)) && void 0 !== FV ? FV : []) {
                  var FV;
                  const VV = GV.at(-1);
                  kV || "word" !== (null === VV || void 0 === VV ? void 0 : VV.kind) || oV.test(iV) || /[\p{L}\p{N}]/u.test(iV) ? (kV || GV.push({
                    kind: "space",
                    text: "\u200b"
                  }), GV.push({
                    kind: "word",
                    text: iV,
                    delayMs: 0
                  }), kV = !1) : VV.text += iV
                }
              } else GV.push({
                kind: "icon",
                text: kV.icon,
                delayMs: 0
              });
          return GV
        }(VV),
        tV = [];
      let pV = [];
      for (const kV of wV) "space" !== kV.kind && (pV.push(kV), RV.test(kV.text) && (tV.push(pV), pV = []));
      tV.push(pV);
      const aV = [];
      let BV = 0;
      for (const kV of tV) {
        var mV, DV;
        const VV = null !== (mV = null === (DV = kV.at(-1)) || void 0 === DV ? void 0 : DV.text) && void 0 !== mV ? mV : "",
          GV = eV.test(VV),
          FV = gV.test(VV),
          iV = kV.map((VV => "word" === VV.kind ? AV(VV.text) : 1)),
          wV = iV.findLastIndex((VV => VV > 0));
        for (const [eV, gV] of kV.entries()) {
          const VV = "word" === gV.kind,
            kV = iV[eV];
          gV.delayMs = BV;
          for (let iV = 0; LV && iV < kV; iV++) {
            const {
              intonation: lV
            } = LV;
            let fV = wV > 0 ? -lV.declineSemitones * (eV / wV) : 0;
            fV += qV(`${TV(gV.text)}|${iV}`) * lV.variationSemitones;
            const RV = Math.min(1, lV.variationSemitones);
            let YV = LV.glideSemitones,
              oV = 1;
            FV && (fV += lV.exclaimLiftSemitones, oV *= KV), GV && eV === wV && (fV += lV.questionRiseSemitones * (kV > 1 ? .5 + .5 * iV / (kV - 1) : 1), iV === kV - 1 && (YV = Math.abs(YV) + lV.questionRiseSemitones / 2)), VV && cV(gV.text) && (fV += IV * RV, oV *= yV), kV > 1 && 0 === iV && (fV += XV * RV, oV *= dV), aV.push({
              atMs: BV + iV * jV,
              semitones: fV,
              glideSemitones: YV,
              durationMs: iV < kV - 1 ? Math.min(LV.durationMs, jV * MV) : LV.durationMs,
              level: oV
            })
          }
          BV += kV * jV + (RV.test(gV.text) ? fV : YV.test(gV.text) ? lV : 0)
        }
      }
      return {
        pieces: wV.map((VV => "space" === VV.kind ? VV : "icon" === VV.kind ? {
          kind: "icon",
          icon: VV.text,
          delayMs: VV.delayMs
        } : {
          kind: "word",
          text: VV.text,
          delayMs: VV.delayMs
        })),
        blips: aV
      }
    }
    var aV = FV(1565),
      BV = FV(1623),
      mV = FV(2653);

    function DV(VV) {
      if ("string" === typeof VV) return VV;
      const GV = BV.f.get().getCurrentLanguageCode();
      return (0, aV.w)(GV, VV.translationKey, (0, aV.s)(VV.params, mV.b.shown))
    }

    function CV(VV) {
      const GV = void 0 === VV.voice ? null : (0, kV.i)(VV.voice),
        FV = GV && (0, kV.g)(GV);
      return {
        plan: pV(DV(VV.line), FV),
        synth: FV
      }
    }

    function UV(VV) {
      const GV = [];
      let FV = [];
      for (const [iV, lV] of VV.entries()) {
        var kV;
        "space" === lV.kind && (" " !== lV.text || "icon" !== (null === (kV = VV[iV + 1]) || void 0 === kV ? void 0 : kV.kind)) ? (FV.length > 0 && GV.push(FV), GV.push([lV]), FV = []) : FV.push(lV)
      }
      return FV.length > 0 && GV.push(FV), GV
    }
  },
  65199: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => YG
    });
    var kV = FV(44171),
      iV = FV(3972),
      lV = FV(9884),
      fV = FV(9799);
    const KV = lV.q.map((VV => {
        const GV = (0, lV.o)(VV.source, VV.reach).map((VV => fV.l[VV].id)),
          FV = "water" === VV.family;
        return Object.freeze({
          name: VV.kind,
          family: VV.family,
          reach: VV.reach,
          stepTicks: FV ? 5 : 10,
          slopeDistance: FV ? 4 : 2,
          sourceId: fV.l[VV.source].id,
          fallingId: fV.l[(0, lV.k)(VV.source)].id,
          flowingIds: Object.freeze(GV),
          makesSources: "placedWater" === VV.kind,
          stillId: fV.l[VV.still].id
        })
      })),
      yV = new Map;
    for (const wG of KV) yV.set(wG.sourceId, Object.freeze({
      kind: wG,
      state: "source",
      distance: 0
    })), yV.set(wG.fallingId, Object.freeze({
      kind: wG,
      state: "falling",
      distance: 0
    })), wG.flowingIds.forEach(((VV, GV) => {
      yV.set(VV, Object.freeze({
        kind: wG,
        state: "flowing",
        distance: GV + 1
      }))
    }));
    const IV = new Uint8Array(65536);
    for (const [wG, oG] of yV) IV[wG] = "source" === oG.state ? 1 : 2;
    const dV = new Map;
    for (const wG of KV) dV.set(wG.stillId, wG.family);
    fV.l.Obsidian.id, fV.l["Messy Stone"].id;

    function XV(VV, GV) {
      return GV && "water" === VV ? 2 : 0
    }

    function MV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : LV() + 1,
        GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lV.i,
        FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : lV.e;
      const kV = new Uint8Array(VV);
      for (const lV of KV) {
        const fV = ("water" === lV.family ? 1 : 2) << 4,
          KV = GV && "water" === lV.family ? 128 : 0,
          IV = fV | KV | XV(lV.family, GV);
        for (const GV of [lV.stillId, lV.sourceId]) GV < VV && (kV[GV] = IV);
        for (const GV of [lV.fallingId, ...lV.flowingIds]) GV < VV && (kV[GV] = FV ? fV | KV | 64 | ("flowing" !== (iV = yV.get(GV)).state ? 0 : 2 + Math.round(12 * iV.distance / iV.kind.reach)) : IV)
      }
      var iV;
      return kV
    }

    function LV() {
      let VV = 0;
      for (const GV of KV) VV = Math.max(VV, GV.stillId, GV.sourceId, GV.fallingId, ...GV.flowingIds);
      return VV
    }
    var jV = FV(65188),
      RV = FV(45272);
    class eV {
      constructor() {
        this.bounds = new Int32Array(6 * RV.j), this.next = new Float64Array(4 * RV.j), this.sent = new Float64Array(4 * RV.j), this.PJ = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      EX(VV, GV, FV, kV, iV) {
        this.midX = VV + kV / 2, this.midY = GV + iV / 2, this.midZ = FV + kV / 2;
        const lV = this.bounds;
        for (let fV = 0; fV < lV.length; fV += 6) lV[fV] = lV[fV + 1] = lV[fV + 2] = 2147483647, lV[fV + 3] = lV[fV + 4] = lV[fV + 5] = -2147483648
      }
      add(VV, GV, FV, kV) {
        const iV = (VV >= this.midX ? 1 : 0) | (FV >= this.midY ? 2 : 0) | (kV >= this.midZ ? 4 : 0),
          lV = this.bounds,
          fV = 6 * iV;
        lV[fV] = Math.min(lV[fV], VV), lV[fV + 1] = Math.min(lV[fV + 1], GV), lV[fV + 2] = Math.min(lV[fV + 2], kV), lV[fV + 3] = Math.max(lV[fV + 3], VV), lV[fV + 4] = Math.max(lV[fV + 4], FV), lV[fV + 5] = Math.max(lV[fV + 5], kV)
      }
      finish(VV) {
        const GV = this.bounds,
          FV = this.next;
        FV.fill(0);
        let kV = 0;
        for (let iV = 0; iV < GV.length; iV += 6) {
          if (GV[iV] > GV[iV + 3]) continue;
          const VV = GV[iV + 3] + 1 - GV[iV],
            lV = GV[iV + 4] + 1 - GV[iV + 1],
            fV = GV[iV + 5] + 1 - GV[iV + 2],
            KV = 4 * kV;
          FV[KV] = GV[iV] + VV / 2, FV[KV + 1] = GV[iV + 1] + lV / 2, FV[KV + 2] = GV[iV + 2] + fV / 2, FV[KV + 3] = Math.sqrt(VV * VV + lV * lV + fV * fV) / 2 + 8, kV++
        }
        this.send(VV, kV)
      }
      clear(VV) {
        this.next.fill(0), this.send(VV, 0)
      }
      send(VV, GV) {
        const {
          next: FV,
          sent: kV
        } = this;
        let iV = GV === this.PJ;
        for (let lV = 0; iV && lV < FV.length; lV++) iV = FV[lV] === kV[lV];
        iV || (kV.set(FV), this.PJ = GV, VV.setLavaLights(kV, GV))
      }
    }
    var gV = FV(65208);
    const YV = 16,
      wV = Math.sqrt(16 / 24),
      oV = .05,
      OV = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      tV = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: iV.b.Standard,
        soft: !1
      },
      qV = {
        colours: OV,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...tV,
        hold: .95
      },
      AV = {
        ...qV,
        life: [wV, wV],
        lift: -24,
        hold: .7
      };

    function TV(VV) {
      return Math.sqrt(2 * (VV / 4 - oV) / 24)
    }

    function cV(VV) {
      const GV = fV.l[VV];
      return 0 !== VV && !GV.model && !GV.gM && !GV.transTex
    }
    const pV = [(0, jV.j)(0, ...OV), (0, jV.j)(.35, [228, 92, 24], [220, 84, 22]), (0, jV.j)(.85, [206, 70, 18], [198, 64, 16]), (0, jV.j)(1, [196, 62, 16], [188, 56, 14])],
      aV = {
        ...tV,
        ramp: pV,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      BV = [0, 0, 0];
    var mV = function(VV) {
      return VV[VV.Free = 0] = "Free", VV[VV.Hanging = 1] = "Hanging", VV[VV.Falling = 2] = "Falling", VV
    }(mV || {});

    function DV() {
      return {
        xs: new Int32Array(YV),
        ys: new Int32Array(YV),
        zs: new Int32Array(YV),
        ceilings: new Uint16Array(YV)
      }
    }
    class CV {
      constructor(VV, GV) {
        this.lava = VV, this.fluidColumn = GV, this.hang = new jV.h(qV, 4, BV), this.land = new jV.h(aV, 4, BV), this.falls = Array.from({
          length: 33
        }, ((VV, GV) => new jV.h(function(VV) {
          if (0 === VV) return AV;
          const GV = TV(VV) + .05;
          return {
            ...AV,
            life: [GV, GV],
            hold: .9
          }
        }(GV), 4, BV))), this.live = DV(), this.count = 0, this.next = DV(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: mV.Free,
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
      consider(VV, GV, FV, kV) {
        let iV = FV;
        for (; iV > FV - 2 + 1 && this.lava[VV.getBlockId(GV, iV - 1, kV)];) iV--;
        const lV = iV - 1,
          fV = VV.getBlockId(GV, lV, kV);
        if (!(0, gV.d)(fV) || !this.dripsUnder(VV, GV, lV, kV)) return;
        this.seen++;
        const KV = this.seen <= YV ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (KV < YV) {
          const VV = this.next;
          VV.xs[KV] = GV, VV.ys[KV] = lV, VV.zs[KV] = kV, VV.ceilings[KV] = fV
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, YV);
        const VV = this.next;
        this.next = this.live, this.live = VV
      }
      update(VV, GV, FV) {
        this.active > 0 && this.step(VV, GV, FV), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * GV, 1), this.budget >= 1 && this.active < 4 && this.start(VV, FV) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const VV of this.drips) VV.phase = mV.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const VV of this.falls) VV.dispose()
      }
      dripsUnder(VV, GV, FV, kV) {
        return 0 === VV.getBlockId(GV, FV - 1, kV) && VV.isBlockInLoadedChunk(GV, FV - 1, kV)
      }
      start(VV, GV) {
        const FV = Math.floor(Math.random() * this.count),
          kV = this.live,
          iV = kV.xs[FV],
          lV = kV.ys[FV],
          KV = kV.zs[FV];
        if (VV.getBlockId(iV, lV, KV) !== kV.ceilings[FV] || !this.lava[VV.getBlockId(iV, lV + 1, KV)] || !this.dripsUnder(VV, iV, lV, KV)) return !1;
        const yV = this.drips.find((VV => VV.phase === mV.Free)),
          IV = yV.at;
        if (IV[0] = iV + .5 + .35 * (2 * Math.random() - 1), IV[1] = lV - oV, IV[2] = KV + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(VV, IV, GV)) return !1;
        yV.phase = mV.Hanging, yV.timer = 2, yV.drop = 0, yV.speck = !1;
        let dV = 0;
        for (let XV = lV - 2; XV > lV - 1 - 8; XV--) {
          const GV = VV.getBlockId(iV, XV, KV);
          if (0 !== GV) {
            if (fV.l[GV].gM) {
              const FV = !cV(dV) && GV < this.fluidColumn.length && VV.drawsLoweredFluidTops() ? 15 & this.fluidColumn[GV] : 0;
              yV.drop = Math.ceil((16 * (lV - XV - 1) + FV) / 4);
              break
            }
            if (VV.isSolidToPlayerBlockId(GV)) {
              yV.speck = (0, gV.d)(GV), yV.drop = 4 * (lV - XV - (yV.speck ? 1 : 0));
              break
            }
            dV = GV
          } else dV = GV
        }
        return this.active++, !0
      }
      step(VV, GV, FV) {
        for (const kV of this.drips) {
          if (kV.phase === mV.Free) continue;
          if (kV.timer -= GV, kV.timer > 0) continue;
          if (kV.phase === mV.Hanging) {
            this.falls[kV.drop].emit(VV, kV.at, FV) && (kV.phase = mV.Falling, kV.timer = kV.drop ? TV(kV.drop) + .05 : wV);
            continue
          }
          const iV = this.at;
          iV[0] = kV.at[0], iV[1] = kV.at[1] + oV - kV.drop / 4 + .03, iV[2] = kV.at[2], kV.speck && !this.land.emit(VV, iV, FV) || (kV.phase = mV.Free, this.active--)
        }
      }
    }
    class UV {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = VV, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(VV, GV, FV) {
        if (VV === this.in) return !1;
        if (this.in = VV, VV) {
          const VV = FV - this.outSinceMs;
          return this.fresh = Number.isNaN(VV) || VV >= 1e3 - this.marginMs, this.inSinceMs = FV, !1
        }
        const kV = FV - this.inSinceMs;
        this.outSinceMs = FV;
        const iV = this.marginMs;
        return GV && kV >= 250 - iV && (this.fresh || kV >= 1500 - iV)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class JV {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(VV, GV, FV) {
        return VV ? (this.outSinceMs = -1 / 0, this.redip && FV - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = FV), FV - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = FV), FV - this.outSinceMs >= (GV ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = FV), !1))
      }
      lift(VV) {
        this.reset(), this.redip = !0, this.dryFromMs = VV
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class EV {
      constructor(VV, GV) {
        this.localPlayerId = VV, this.lava = GV, this.hold = new JV, this.surface = new UV(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(VV, GV) {
        const FV = this.inLava(VV);
        if (this.surface.update(FV, !0, GV) && this.hold.isIn) return this.hold.lift(GV), VV.setLavaMuffle(!1), !0;
        const kV = !FV && this.hold.isIn && VV.isAlive(this.localPlayerId) && this.bodyInLava(VV);
        return !!this.hold.update(FV, kV, GV) && (VV.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(VV) {
        this.hold.isIn && VV.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(VV) {
        const GV = VV.getCameraPosition(),
          FV = Math.floor(GV[0]),
          kV = Math.floor(GV[1]),
          iV = Math.floor(GV[2]);
        return !!(Number.isFinite(FV) && Number.isFinite(kV) && Number.isFinite(iV)) && (0 !== this.lava[VV.getBlockId(FV, kV, iV)] && VV.isAlive(this.localPlayerId))
      }
      bodyInLava(VV) {
        const GV = VV.getPositionView(this.localPlayerId);
        if (!GV) return !1;
        const FV = Math.floor(GV[0]),
          kV = Math.floor(GV[1]),
          iV = Math.floor(GV[2]);
        return 0 !== this.lava[VV.getBlockId(FV, kV, iV)] || 0 !== this.lava[VV.getBlockId(FV, kV + 1, iV)]
      }
    }
    var uV = FV(948),
      rV = FV(13507),
      ZV = FV(27);
    const WV = [.5, .75],
      vV = [.9, 1.1],
      SV = uV.h.Ij * uV.h.playerEyeToHeightRatio;
    class PV {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nV;
        this.localPlayerId = VV, this.ambientLoops = GV, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          MG: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var VV, GV;
          null === (VV = this.loops[0]) || void 0 === VV || VV.setRelativeVolume(this.levels[0]), null === (GV = this.loops[1]) || void 0 === GV || GV.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(VV, GV, FV) {
        NV(this.ear, VV[0], VV[1] + SV, VV[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - GV, .001)), this.upStretch = Math.max(1, 9 / Math.max(FV + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(VV, GV, FV, kV) {
        if (!this.loopsOn) return;
        const iV = this.earSq(VV + .5, GV + 1, FV + .5);
        iV < this.nearestSq && (this.nearestSq = iV, NV(this.nearest, VV + .5, GV + 1, FV + .5), NV(this.nearestCell, VV, GV, FV), this.nearestId = kV)
      }
      endSweep(VV, GV, FV, kV) {
        const iV = this.nearestSq < 81;
        this.loopsOn && (iV || kV) ? (iV || (NV(this.nearest, this.ear[0], this.ear[1] - SV, this.ear[2]), this.nearestId = -1), this.loops[1] && xV(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < xV(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), sV(this.secondCell, this.firstCell), this.secondId = this.firstId, sV(this.second, this.placed[1])), this.place(VV, 0, this.nearest, kV ? .6 : 0), sV(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(VV, GV, FV) ? this.place(VV, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(VV, GV) {
        var FV;
        if (xV(GV[0], GV[1], GV[2], this.ear) > 36) return;
        const kV = (0, rV.h)("lavaPop");
        kV && (sV(this.popAt, GV), null === (FV = VV.playSound(this.localPlayerId, kV, zV(WV), zV(vV), this.popSettings)) || void 0 === FV || FV.setPannerAttr(HV))
      }
      loopAt(VV) {
        return this.loops[VV] ? this.placed[VV] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (ZV.i.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (ZV.i.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(VV, GV, FV) {
        let {
          xs: kV,
          ys: iV,
          zs: lV,
          blockIds: fV
        } = GV, KV = -1, yV = 81;
        for (let RV = 0; RV < FV; RV++) {
          const VV = kV[RV] + .5,
            GV = iV[RV] + 1,
            FV = lV[RV] + .5;
          if (xV(VV, GV, FV, this.nearest) < 25) continue;
          const fV = this.earSq(VV, GV, FV);
          fV < yV && (yV = fV, KV = RV)
        }
        const [IV, dV, XV] = this.secondCell, [MV, LV, jV] = this.second;
        return !!(this.loops[1] && VV.getBlockId(IV, dV, XV) === this.secondId && 0 === VV.getBlockId(IV, dV + 1, XV) && xV(MV, LV, jV, this.nearest) >= 25 && Math.sqrt(this.earSq(MV, LV, jV)) < Math.min(9, Math.sqrt(yV) + 2)) || !(KV < 0) && (NV(this.secondCell, kV[KV], iV[KV], lV[KV]), this.secondId = fV[KV], NV(this.second, kV[KV] + .5, iV[KV] + 1, lV[KV] + .5), !0)
      }
      place(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const iV = Math.sqrt(this.earSq(FV[0], FV[1], FV[2])),
          lV = Math.max(0, Math.min(1, (9 - iV) / 5)),
          fV = Math.sqrt(xV(FV[0], FV[1] + SV, FV[2], this.ear)),
          KV = Math.max(kV, .6 * lV * Math.min(1, 4 / fV));
        sV(this.placed[GV], FV);
        const yV = this.loops[GV];
        yV ? Math.abs(KV - this.levels[GV]) > .002 && (this.levels[GV] = KV, yV.setRelativeVolume(KV)) : (this.levels[GV] = KV, this.loops[GV] = VV.playSound(this.localPlayerId, "lavaNear", KV, 1, void 0, !0), this.volumeWatch ??= ZV.i.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= ZV.i.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(VV, GV, FV) {
        const kV = GV - this.ear[1];
        return (VV - this.ear[0]) ** 2 + (kV * (kV > 0 ? this.upStretch : this.downStretch)) ** 2 + (FV - this.ear[2]) ** 2
      }
      stopLoop(VV) {
        var GV;
        null === (GV = this.loops[VV]) || void 0 === GV || GV.stop(), this.loops[VV] = null
      }
    }
    const HV = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function nV() {
      return !0
    }

    function xV(VV, GV, FV, kV) {
      return (VV - kV[0]) ** 2 + (GV - kV[1]) ** 2 + (FV - kV[2]) ** 2
    }

    function sV(VV, GV) {
      VV[0] = GV[0], VV[1] = GV[1], VV[2] = GV[2]
    }

    function NV(VV, GV, FV, kV) {
      VV[0] = GV, VV[1] = FV, VV[2] = kV
    }

    function zV(VV) {
      let [GV, FV] = VV;
      return GV + Math.random() * (FV - GV)
    }
    const bV = 17,
      hV = Math.ceil(4.25),
      QV = 64,
      VG = 6 - .3 * Math.SQRT2,
      GG = {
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
        blendMode: iV.b.Add,
        soft: !1
      },
      FG = {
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
        blendMode: iV.b.Add,
        soft: !1
      },
      kG = {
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
        blendMode: iV.b.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      iG = {
        ...kG,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      lG = [.45, 0, .45],
      fG = [.04, 0, .04],
      KG = [.08, 0, .08],
      yG = [.35, 0, .35];

    function IG(VV, GV) {
      return Math.ceil((GV * VV.life[1] + 1) * VV.count)
    }
    const dG = IG(GG, 4),
      XG = IG(FG, .5),
      MG = IG(kG, .5),
      LG = IG(iG, .6);

    function jG(VV, GV, FV, kV, iV, lV, fV) {
      VV.xs[GV] = FV, VV.ys[GV] = kV, VV.zs[GV] = iV, VV.blockIds[GV] = lV, VV.surfaceYs[GV] = fV
    }

    function RG() {
      return {
        xs: new Int32Array(QV),
        ys: new Int32Array(QV),
        zs: new Int32Array(QV),
        blockIds: new Uint16Array(QV),
        surfaceYs: new Float32Array(QV)
      }
    }
    class eG {
      constructor(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = VV, this.sounds = GV, this.lava = new Uint8Array(65536), this.fluidColumn = MV(), this.embers = new jV.h(GG, dG, lG), this.pops = new jV.h(FG, XG, fG), this.popSmoke = new jV.h(kG, MG, KG), this.smoke = new jV.h(iG, LG, yG), this.drips = new CV(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = RG(), this.count = 0, this.next = RG(), this.seen = 0, this.nearLive = RG(), this.nearCount = 0, this.nearNext = RG(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(hV * bV), this.heights = new Int32Array(hV * bV), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new eV;
        for (const FV of function(VV) {
            return KV.filter((GV => GV.family === VV)).flatMap((VV => [VV.stillId, VV.sourceId, VV.fallingId, ...VV.flowingIds]))
          }("lava")) this.lava[FV] = 1;
        this.eye = GV ? new EV(VV, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(VV, GV) {
        this.frame++;
        const FV = VV.particlesEnabled();
        if (!FV && !this.sounds) return void this.reset(VV);
        const kV = this.eye;
        kV && (this.lavaNear || kV.busy) && kV.update(VV, performance.now()) && (this.lastSweepMs = -1 / 0);
        const iV = FV && this.drawsParticles;
        if (this.dripping && !iV && this.drips.reset(), this.dripping = iV, this.band < 4) this.sweepBand(VV);
        else {
          const GV = performance.now();
          if (GV - this.lastSweepMs >= 500) {
            const FV = VV.getPositionView(this.localPlayerId);
            if (!FV) return void this.reset(VV);
            this.lastSweepMs = GV, this.startSweep(FV), this.sweepBand(VV)
          }
        }
        const lV = Math.min(GV, 250) / 1e3;
        this.emit(VV, lV, FV), iV && this.drips.update(VV, lV, this.frame)
      }
      dispose(VV) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(VV)
      }
      reset(VV) {
        var GV, FV;
        this.lights.clear(VV), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (GV = this.eye) || void 0 === GV || GV.reset(VV), null === (FV = this.sounds) || void 0 === FV || FV.stop()
      }
      startSweep(VV) {
        var GV;
        this.x0 = Math.floor(VV[0]) - 8, this.y0 = Math.floor(VV[1]) - 5, this.z0 = Math.floor(VV[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = VV[0], this.ear[1] = VV[1] + SV, this.ear[2] = VV[2], this.feetY = VV[1], this.band = 0, this.lights.EX(this.x0, this.y0, this.z0, bV, 9), this.drips.beginSweep(), null === (GV = this.sounds) || void 0 === GV || GV.beginSweep(VV, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(VV) {
        const {
          ids: GV,
          heights: FV,
          next: kV,
          nearNext: iV,
          ear: lV,
          x0: fV,
          y0: KV
        } = this, yV = this.z0 + this.band * hV, IV = Math.min(yV + hV, this.z0 + bV), dV = (IV - yV) * bV;
        VV.readColumnTops(fV, yV, fV + bV, IV, KV, KV + 9, this.lava, GV, FV);
        const XV = VV.drawsLoweredFluidTops();
        for (let eV = 0; eV < dV; eV++) {
          var MV;
          const IV = GV[eV];
          if (0 === IV) continue;
          this.lavaSeen = !0;
          const dV = fV + eV % bV,
            LV = FV[eV],
            jV = yV + Math.floor(eV / bV);
          if (this.lights.add(dV, KV, LV, jV), this.dripping && this.drips.consider(VV, dV, LV, jV), !VV.isBlockInLoadedChunk(dV, LV + 1, jV) || 0 !== VV.getBlockId(dV, LV + 1, jV)) continue;
          null === (MV = this.sounds) || void 0 === MV || MV.offer(dV, LV, jV, IV), this.seen++;
          const RV = this.seen <= QV ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            gV = LV + 1 - (XV ? (15 & this.fluidColumn[IV]) / 16 : 0);
          RV < QV && jG(kV, RV, dV, LV, jV, IV, gV);
          const YV = dV + .5 - lV[0],
            wV = jV + .5 - lV[2],
            oV = Math.max(Math.abs(gV - lV[1]), Math.abs(gV - this.feetY));
          if (YV * YV + oV * oV + wV * wV <= VG * VG) {
            this.nearSeen++;
            const VV = this.nearSeen <= QV ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            VV < QV && jG(iV, VV, dV, LV, jV, IV, gV)
          }
        }
        var LV, jV, RV;
        (this.band++, 4 === this.band) && (this.lights.finish(VV), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, QV), this.next = this.live, this.live = kV, this.nearCount = Math.min(this.nearSeen, QV), this.nearNext = this.nearLive, this.nearLive = iV, this.drips.endSweep(), null === (LV = this.sounds) || void 0 === LV || LV.endSweep(VV, kV, this.count, null !== (jV = null === (RV = this.eye) || void 0 === RV ? void 0 : RV.isInside) && void 0 !== jV && jV))
      }
      emit(VV, GV, FV) {
        const kV = this.count;
        if (0 === kV) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var iV;
        (this.emberBudget = gG(this.emberBudget, kV, 3, 4, GV), this.popBudget = gG(this.popBudget, this.nearCount, 14, .5, GV), this.smokeBudget = gG(this.smokeBudget, kV, 6, .6, GV), FV && this.emberBudget >= 1 && this.pickCell(VV, this.live, kV, 0) && this.embers.emit(VV, this.centre, this.frame) && this.emberBudget--, FV && this.smokeBudget >= 1 && this.pickCell(VV, this.live, kV, 0) && this.smoke.emit(VV, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(VV, this.nearLive, this.nearCount, .3) && (!FV || this.pops.emit(VV, this.centre, this.frame))) && (FV && this.popSmoke.emit(VV, this.centre, this.frame), null === (iV = this.sounds) || void 0 === iV || iV.pop(VV, this.centre), this.popBudget--)
      }
      pickCell(VV, GV, FV, kV) {
        const iV = Math.floor(Math.random() * FV),
          lV = GV.xs[iV],
          fV = GV.ys[iV],
          KV = GV.zs[iV];
        if (VV.getBlockId(lV, fV, KV) !== GV.blockIds[iV] || 0 !== VV.getBlockId(lV, fV + 1, KV)) return !1;
        const yV = this.centre;
        return yV[0] = lV + .5 + kV * (2 * Math.random() - 1), yV[1] = GV.surfaceYs[iV], yV[2] = KV + .5 + kV * (2 * Math.random() - 1), !0
      }
    }

    function gG(VV, GV, FV, kV, iV) {
      return Math.min(VV + Math.min(GV / FV, kV) * iV, 2)
    }

    function YG(VV, GV) {
      let FV;
      const iV = new eG(VV, new PV(VV, GV));
      return {
        onCreate(VV) {
          FV = VV, (0, kV.d)() && iV.drawNoParticles()
        },
        onAfterRender(VV) {
          iV.onAfterRender(FV, VV)
        },
        onClose() {
          iV.dispose(FV)
        }
      }
    }
  },
  65188: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => kV,
      h: () => KV,
      j: () => iV
    });
    const kV = 1 / .6;

    function iV(VV, GV, FV) {
      return {
        at: VV,
        colours: [GV, FV],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const lV = {
      kind: "smokePuff"
    };

    function fV(VV) {
      const [
        [GV, FV, kV],
        [iV, lV, fV]
      ] = VV.colours, [KV, yV] = "number" === typeof VV.alpha ? [VV.alpha, VV.alpha] : VV.alpha, IV = {
        minColor: [GV, FV, kV, KV],
        maxColor: [iV, lV, fV, yV]
      }, dV = [{
        timeFraction: 0,
        ...IV
      }];
      return VV.hold && dV.push({
        timeFraction: VV.hold,
        ...IV
      }), dV.push({
        timeFraction: 1,
        minColor: [GV, FV, kV, 0],
        maxColor: [iV, lV, fV, 0]
      }), dV
    }
    class KV {
      constructor(VV, GV, FV) {
        this.style = VV, this.capacity = GV, this.half = FV, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(VV, GV, FV) {
        var kV;
        let iV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (FV === this.lastFrame) return !1;
        if (this.lastFrame = FV, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const lV = null !== (kV = this.particles) && void 0 !== kV ? kV : this.make(VV, GV, FV);
        return lV && (lV.moveTo(GV, this.half), lV.emit(iV)), !0
      }
      make(VV, GV, FV) {
        if (FV - this.failedFrame < this.retryFrames && FV >= this.failedFrame) return null;
        const iV = VV.createParticles(function(VV, GV) {
          var FV, iV;
          return {
            texture: null !== (FV = VV.texture) && void 0 !== FV ? FV : VV.soft ? lV : "square_particle",
            capacity: GV,
            minLifeTime: VV.life[0] / kV,
            maxLifeTime: VV.life[1] / kV,
            minEmitPower: VV.power[0] * kV,
            maxEmitPower: VV.power[1] * kV,
            minSize: VV.size[0],
            maxSize: VV.size[1],
            emitRate: 0,
            gravity: [0, VV.lift * kV * kV, 0],
            dir1: [-VV.spread, 1, -VV.spread],
            dir2: [VV.spread, 1, VV.spread],
            colorGradients: VV.ramp ? (iV = VV.ramp, iV.map((VV => {
              let {
                at: GV,
                colours: [
                  [FV, kV, iV],
                  [lV, fV, KV]
                ],
                alpha: yV
              } = VV;
              return {
                timeFraction: GV,
                minColor: [FV, kV, iV, yV],
                maxColor: [lV, fV, KV, yV]
              }
            }))) : fV(VV),
            blendMode: VV.blendMode,
            shrinkFrom: VV.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: GV,
          half: this.half
        });
        return iV.isLive() ? (this.retryFrames = 0, this.particles = iV, iV) : (iV.dispose(), this.failedFrame = FV, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var VV;
        null === (VV = this.particles) || void 0 === VV || VV.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44171: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => fV
    });
    var kV = FV(989),
      iV = FV(116);
    const lV = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function fV() {
      return "undefined" !== typeof window && (VV = (0, iV.isMobile)(), GV = (0, kV.e)(), VV && null !== GV && lV.has(GV));
      var VV, GV
    }
  },
  65208: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => yV,
      d: () => KV
    });
    var kV = FV(9799),
      iV = FV(9853),
      lV = FV(9855);
    const fV = iV.o.map((VV => {
      let {
        dx: GV,
        dz: FV
      } = VV;
      return [GV, 0, FV]
    }));

    function KV(VV) {
      const GV = kV.l[VV];
      return !!GV && VV !== kV.c && !GV.model && !GV.gM && !1 !== GV.solid && !GV.fW
    }
    class yV {
      constructor(VV) {
        this.model = VV, this.reshapeOffsets = [...fV, [0, -1, 0]]
      }
      handles(VV) {
        const GV = kV.l[VV];
        return (null === GV || void 0 === GV ? void 0 : GV.model) === this.model && void 0 !== GV.attachedTop
      }
      affects(VV) {
        return this.handles(VV) || KV(VV) || (0, lV.o)(kV.l[VV])
      }
      shape(VV, GV, FV, fV, yV) {
        let IV = this.handles(VV(GV, FV + 1, fV)) ? iV.j : 0;
        return iV.o.forEach(((yV, dV) => {
          let {
            dx: XV,
            dz: MV
          } = yV;
          const LV = VV(GV + XV, FV, fV + MV);
          (this.handles(LV) || KV(LV) || function(VV, GV) {
            const FV = kV.l[VV];
            return (0, lV.o)(FV) && (0, lV.i)(FV.meta.rot) === (0 !== iV.o[GV].dx)
          }(LV, dV)) && (IV |= 1 << dV)
        })), (0, kV.n)((0, iV.k)(kV.l[yV].meta.rootName, IV))
      }
    }
  },
  7934: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV,
      d: () => kV,
      e: () => lV,
      g: () => yV,
      i: () => fV
    });
    const kV = ["sine", "triangle", "square", "sawtooth"],
      iV = 55,
      lV = {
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

    function fV(VV) {
      return "string" !== typeof VV ? VV : Object.hasOwn(lV, VV) ? lV[VV] : null
    }

    function KV(VV, GV, FV) {
      return Math.min(FV, Math.max(GV, VV))
    }

    function yV(VV) {
      const GV = KV(VV.durationMs, 10, 500),
        FV = KV(VV.attackMs, 0, GV),
        {
          intonation: iV
        } = VV;
      return {
        waveform: kV.includes(VV.waveform) ? VV.waveform : "sine",
        pitchHz: KV(VV.pitchHz, 20, 4e3),
        glideSemitones: KV(VV.glideSemitones, -24, 24),
        durationMs: GV,
        attackMs: FV,
        releaseMs: KV(VV.releaseMs, 0, GV - FV),
        lowpassHz: null === VV.lowpassHz ? null : KV(VV.lowpassHz, 20, 2e4),
        volume: KV(VV.volume, 0, 2),
        intonation: {
          variationSemitones: KV(iV.variationSemitones, 0, 6),
          declineSemitones: KV(iV.declineSemitones, 0, 12),
          questionRiseSemitones: KV(iV.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: KV(iV.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: KV(VV.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);