export const id = 127;
export const ids = [127];
export const modules = {
  7816: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => DF,
      f: () => IF
    });
    var EF = yF(7823),
      VF = yF(430);
    const UF = 120,
      ZF = 260,
      pF = 1.15,
      uF = 1.2,
      HF = 2,
      NF = 1.08,
      rF = .8,
      AF = .95,
      CF = 8,
      JF = "[\"')\\]\u300d\u300f\uff09]*",
      GF = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${JF}$`),
      eF = new RegExp(`[?\uff1f]${JF}$`),
      bF = new RegExp(`[!\uff01]${JF}$`),
      vF = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      QF = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      MF = new RegExp(`[${QF}]`),
      wF = new RegExp(`[${QF}]|[^${QF}]+`, "g"),
      aF = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function RF(FF) {
      let LF = 2166136261;
      for (let yF = 0; yF < FF.length; yF++) LF ^= FF.charCodeAt(yF), LF = Math.imul(LF, 16777619);
      return (LF >>> 0) / 4294967295 * 2 - 1
    }

    function qF(FF) {
      var LF;
      if (MF.test(FF)) return 1;
      const yF = FF.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        EF = yF.replace(/[^0-9]/g, "");
      if (EF.length > 0 && !/\p{L}/u.test(yF)) return Math.min(EF.length, 4);
      const VF = null !== (LF = yF.match(aF)) && void 0 !== LF ? LF : [];
      if (0 === VF.length) {
        var UF, ZF;
        const FF = null !== (UF = null === (ZF = yF.match(/\p{L}/gu)) || void 0 === ZF ? void 0 : ZF.length) && void 0 !== UF ? UF : 0;
        return 0 === FF ? 0 : Math.min(Math.max(1, Math.round(FF / 2.5)), CF)
      }
      const pF = yF.replace(/[^\p{L}]/gu, ""),
        uF = VF.length > 1 && "e" === VF.at(-1) && pF.endsWith("e") && !pF.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(FF.replace(/[^\p{L}]/gu, ""));
      return Math.min(VF.length - (uF ? 1 : 0), CF)
    }

    function gF(FF) {
      return FF.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function fF(FF) {
      const LF = FF.replace(/[^\p{L}]/gu, "");
      return LF.length >= 2 && LF === LF.toUpperCase() && LF !== LF.toLowerCase()
    }

    function tF(FF, LF) {
      var yF;
      const CF = LF && (0, EF.i)(LF),
        JF = null !== (yF = null === CF || void 0 === CF ? void 0 : CF.syllableMs) && void 0 !== yF ? yF : EF.b,
        QF = function(FF) {
          const LF = [];
          for (const EF of (0, VF.Bc)(FF))
            if ("string" === typeof EF)
              for (const FF of EF.split(/(\s+)/)) {
                if ("" === FF) continue;
                if (/^\s+$/.test(FF)) {
                  LF.push({
                    kind: "space",
                    text: FF
                  });
                  continue
                }
                if (!MF.test(FF)) {
                  LF.push({
                    kind: "word",
                    text: FF,
                    delayMs: 0
                  });
                  continue
                }
                let EF = !0;
                for (const VF of null !== (yF = FF.match(wF)) && void 0 !== yF ? yF : []) {
                  var yF;
                  const FF = LF.at(-1);
                  EF || "word" !== (null === FF || void 0 === FF ? void 0 : FF.kind) || MF.test(VF) || /[\p{L}\p{N}]/u.test(VF) ? (EF || LF.push({
                    kind: "space",
                    text: "\u200b"
                  }), LF.push({
                    kind: "word",
                    text: VF,
                    delayMs: 0
                  }), EF = !1) : FF.text += VF
                }
              } else LF.push({
                kind: "icon",
                text: EF.icon,
                delayMs: 0
              });
          return LF
        }(FF),
        aF = [];
      let tF = [];
      for (const EF of QF) "space" !== EF.kind && (tF.push(EF), GF.test(EF.text) && (aF.push(tF), tF = []));
      aF.push(tF);
      const XF = [];
      let kF = 0;
      for (const EF of aF) {
        var PF, nF;
        const FF = null !== (PF = null === (nF = EF.at(-1)) || void 0 === nF ? void 0 : nF.text) && void 0 !== PF ? PF : "",
          LF = eF.test(FF),
          yF = bF.test(FF),
          VF = EF.map((FF => "word" === FF.kind ? qF(FF.text) : 1)),
          QF = VF.findLastIndex((FF => FF > 0));
        for (const [eF, bF] of EF.entries()) {
          const FF = "word" === bF.kind,
            EF = VF[eF];
          bF.delayMs = kF;
          for (let VF = 0; CF && VF < EF; VF++) {
            const {
              intonation: UF
            } = CF;
            let ZF = QF > 0 ? -UF.declineSemitones * (eF / QF) : 0;
            ZF += RF(`${gF(bF.text)}|${VF}`) * UF.variationSemitones;
            const GF = Math.min(1, UF.variationSemitones);
            let vF = CF.glideSemitones,
              MF = 1;
            yF && (ZF += UF.exclaimLiftSemitones, MF *= pF), LF && eF === QF && (ZF += UF.questionRiseSemitones * (EF > 1 ? .5 + .5 * VF / (EF - 1) : 1), VF === EF - 1 && (vF = Math.abs(vF) + UF.questionRiseSemitones / 2)), FF && fF(bF.text) && (ZF += HF * GF, MF *= uF), EF > 1 && 0 === VF && (ZF += rF * GF, MF *= NF), XF.push({
              atMs: kF + VF * JF,
              semitones: ZF,
              glideSemitones: vF,
              durationMs: VF < EF - 1 ? Math.min(CF.durationMs, JF * AF) : CF.durationMs,
              level: MF
            })
          }
          kF += EF * JF + (GF.test(bF.text) ? ZF : vF.test(bF.text) ? UF : 0)
        }
      }
      return {
        pieces: QF.map((FF => "space" === FF.kind ? FF : "icon" === FF.kind ? {
          kind: "icon",
          icon: FF.text,
          delayMs: FF.delayMs
        } : {
          kind: "word",
          text: FF.text,
          delayMs: FF.delayMs
        })),
        blips: XF
      }
    }
    var XF = yF(1469),
      kF = yF(1516),
      PF = yF(2648);

    function nF(FF) {
      if ("string" === typeof FF) return FF;
      const LF = kF.f.get().getCurrentLanguageCode();
      return (0, XF.u)(LF, FF.translationKey, (0, XF.r)(FF.params, PF.d.shown))
    }

    function IF(FF) {
      const LF = void 0 === FF.voice ? null : (0, EF.j)(FF.voice),
        yF = LF && (0, EF.i)(LF);
      return {
        plan: tF(nF(FF.line), yF),
        synth: yF
      }
    }

    function DF(FF) {
      const LF = [];
      let yF = [];
      for (const [VF, UF] of FF.entries()) {
        var EF;
        "space" === UF.kind && (" " !== UF.text || "icon" !== (null === (EF = FF[VF + 1]) || void 0 === EF ? void 0 : EF.kind)) ? (yF.length > 0 && LF.push(yF), LF.push([UF]), yF = []) : yF.push(UF)
      }
      return yF.length > 0 && LF.push(yF), LF
    }
  },
  65265: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => vL
    });
    var EF = yF(44266),
      VF = yF(3889),
      UF = yF(9787),
      ZF = yF(9693);
    const pF = UF.o.map((FF => {
        const LF = (0, UF.m)(FF.source, FF.reach).map((FF => ZF.f[FF].id)),
          yF = "water" === FF.family;
        return Object.freeze({
          name: FF.kind,
          family: FF.family,
          reach: FF.reach,
          stepTicks: yF ? 5 : 10,
          slopeDistance: yF ? 4 : 2,
          sourceId: ZF.f[FF.source].id,
          fallingId: ZF.f[(0, UF.j)(FF.source)].id,
          flowingIds: Object.freeze(LF),
          makesSources: "placedWater" === FF.kind,
          stillId: ZF.f[FF.still].id
        })
      })),
      uF = new Map;
    for (const QL of pF) uF.set(QL.sourceId, Object.freeze({
      kind: QL,
      state: "source",
      distance: 0
    })), uF.set(QL.fallingId, Object.freeze({
      kind: QL,
      state: "falling",
      distance: 0
    })), QL.flowingIds.forEach(((FF, LF) => {
      uF.set(FF, Object.freeze({
        kind: QL,
        state: "flowing",
        distance: LF + 1
      }))
    }));
    const HF = new Uint8Array(65536);
    for (const [QL, ML] of uF) HF[QL] = "source" === ML.state ? 1 : 2;
    const NF = new Map;
    for (const QL of pF) NF.set(QL.stillId, QL.family);
    ZF.f.Obsidian.id, ZF.f["Messy Stone"].id;

    function rF(FF, LF) {
      return LF && "water" === FF ? 2 : 0
    }

    function AF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : CF() + 1,
        LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : UF.i,
        yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : UF.e;
      const EF = new Uint8Array(FF);
      for (const UF of pF) {
        const ZF = ("water" === UF.family ? 1 : 2) << 4,
          pF = LF && "water" === UF.family ? 128 : 0,
          HF = ZF | pF | rF(UF.family, LF);
        for (const LF of [UF.stillId, UF.sourceId]) LF < FF && (EF[LF] = HF);
        for (const LF of [UF.fallingId, ...UF.flowingIds]) LF < FF && (EF[LF] = yF ? ZF | pF | 64 | ("flowing" !== (VF = uF.get(LF)).state ? 0 : 2 + Math.round(12 * VF.distance / VF.kind.reach)) : HF)
      }
      var VF;
      return EF
    }

    function CF() {
      let FF = 0;
      for (const LF of pF) FF = Math.max(FF, LF.stillId, LF.sourceId, LF.fallingId, ...LF.flowingIds);
      return FF
    }
    var JF = yF(65258),
      GF = yF(45386);
    class eF {
      constructor() {
        this.bounds = new Int32Array(6 * GF.k), this.next = new Float64Array(4 * GF.k), this.sent = new Float64Array(4 * GF.k), this.iK = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      tr(FF, LF, yF, EF, VF) {
        this.midX = FF + EF / 2, this.midY = LF + VF / 2, this.midZ = yF + EF / 2;
        const UF = this.bounds;
        for (let ZF = 0; ZF < UF.length; ZF += 6) UF[ZF] = UF[ZF + 1] = UF[ZF + 2] = 2147483647, UF[ZF + 3] = UF[ZF + 4] = UF[ZF + 5] = -2147483648
      }
      add(FF, LF, yF, EF) {
        const VF = (FF >= this.midX ? 1 : 0) | (yF >= this.midY ? 2 : 0) | (EF >= this.midZ ? 4 : 0),
          UF = this.bounds,
          ZF = 6 * VF;
        UF[ZF] = Math.min(UF[ZF], FF), UF[ZF + 1] = Math.min(UF[ZF + 1], LF), UF[ZF + 2] = Math.min(UF[ZF + 2], EF), UF[ZF + 3] = Math.max(UF[ZF + 3], FF), UF[ZF + 4] = Math.max(UF[ZF + 4], yF), UF[ZF + 5] = Math.max(UF[ZF + 5], EF)
      }
      finish(FF) {
        const LF = this.bounds,
          yF = this.next;
        yF.fill(0);
        let EF = 0;
        for (let VF = 0; VF < LF.length; VF += 6) {
          if (LF[VF] > LF[VF + 3]) continue;
          const FF = LF[VF + 3] + 1 - LF[VF],
            UF = LF[VF + 4] + 1 - LF[VF + 1],
            ZF = LF[VF + 5] + 1 - LF[VF + 2],
            pF = 4 * EF;
          yF[pF] = LF[VF] + FF / 2, yF[pF + 1] = LF[VF + 1] + UF / 2, yF[pF + 2] = LF[VF + 2] + ZF / 2, yF[pF + 3] = Math.sqrt(FF * FF + UF * UF + ZF * ZF) / 2 + 8, EF++
        }
        this.send(FF, EF)
      }
      clear(FF) {
        this.next.fill(0), this.send(FF, 0)
      }
      send(FF, LF) {
        const {
          next: yF,
          sent: EF
        } = this;
        let VF = LF === this.iK;
        for (let UF = 0; VF && UF < yF.length; UF++) VF = yF[UF] === EF[UF];
        VF || (EF.set(yF), this.iK = LF, FF.setLavaLights(EF, LF))
      }
    }
    var bF = yF(65271);
    const vF = 16,
      QF = Math.sqrt(16 / 24),
      MF = .05,
      wF = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      aF = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: VF.c.Standard,
        soft: !1
      },
      RF = {
        colours: wF,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...aF,
        hold: .95
      },
      qF = {
        ...RF,
        life: [QF, QF],
        lift: -24,
        hold: .7
      };

    function gF(FF) {
      return Math.sqrt(2 * (FF / 4 - MF) / 24)
    }

    function fF(FF) {
      const LF = ZF.f[FF];
      return 0 !== FF && !LF.model && !LF.NA && !LF.transTex
    }
    const tF = [(0, JF.i)(0, ...wF), (0, JF.i)(.35, [228, 92, 24], [220, 84, 22]), (0, JF.i)(.85, [206, 70, 18], [198, 64, 16]), (0, JF.i)(1, [196, 62, 16], [188, 56, 14])],
      XF = {
        ...aF,
        ramp: tF,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      kF = [0, 0, 0];
    var PF = function(FF) {
      return FF[FF.Free = 0] = "Free", FF[FF.Hanging = 1] = "Hanging", FF[FF.Falling = 2] = "Falling", FF
    }(PF || {});

    function nF() {
      return {
        xs: new Int32Array(vF),
        ys: new Int32Array(vF),
        zs: new Int32Array(vF),
        ceilings: new Uint16Array(vF)
      }
    }
    class IF {
      constructor(FF, LF) {
        this.lava = FF, this.fluidColumn = LF, this.hang = new JF.f(RF, 4, kF), this.land = new JF.f(XF, 4, kF), this.falls = Array.from({
          length: 33
        }, ((FF, LF) => new JF.f(function(FF) {
          if (0 === FF) return qF;
          const LF = gF(FF) + .05;
          return {
            ...qF,
            life: [LF, LF],
            hold: .9
          }
        }(LF), 4, kF))), this.live = nF(), this.count = 0, this.next = nF(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: PF.Free,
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
      consider(FF, LF, yF, EF) {
        let VF = yF;
        for (; VF > yF - 2 + 1 && this.lava[FF.getBlockId(LF, VF - 1, EF)];) VF--;
        const UF = VF - 1,
          ZF = FF.getBlockId(LF, UF, EF);
        if (!(0, bF.e)(ZF) || !this.dripsUnder(FF, LF, UF, EF)) return;
        this.seen++;
        const pF = this.seen <= vF ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (pF < vF) {
          const FF = this.next;
          FF.xs[pF] = LF, FF.ys[pF] = UF, FF.zs[pF] = EF, FF.ceilings[pF] = ZF
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, vF);
        const FF = this.next;
        this.next = this.live, this.live = FF
      }
      update(FF, LF, yF) {
        this.active > 0 && this.step(FF, LF, yF), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * LF, 1), this.budget >= 1 && this.active < 4 && this.start(FF, yF) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const FF of this.drips) FF.phase = PF.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const FF of this.falls) FF.dispose()
      }
      dripsUnder(FF, LF, yF, EF) {
        return 0 === FF.getBlockId(LF, yF - 1, EF) && FF.isBlockInLoadedChunk(LF, yF - 1, EF)
      }
      start(FF, LF) {
        const yF = Math.floor(Math.random() * this.count),
          EF = this.live,
          VF = EF.xs[yF],
          UF = EF.ys[yF],
          pF = EF.zs[yF];
        if (FF.getBlockId(VF, UF, pF) !== EF.ceilings[yF] || !this.lava[FF.getBlockId(VF, UF + 1, pF)] || !this.dripsUnder(FF, VF, UF, pF)) return !1;
        const uF = this.drips.find((FF => FF.phase === PF.Free)),
          HF = uF.at;
        if (HF[0] = VF + .5 + .35 * (2 * Math.random() - 1), HF[1] = UF - MF, HF[2] = pF + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(FF, HF, LF)) return !1;
        uF.phase = PF.Hanging, uF.timer = 2, uF.drop = 0, uF.speck = !1;
        let NF = 0;
        for (let rF = UF - 2; rF > UF - 1 - 8; rF--) {
          const LF = FF.getBlockId(VF, rF, pF);
          if (0 !== LF) {
            if (ZF.f[LF].NA) {
              const yF = !fF(NF) && LF < this.fluidColumn.length && FF.drawsLoweredFluidTops() ? 15 & this.fluidColumn[LF] : 0;
              uF.drop = Math.ceil((16 * (UF - rF - 1) + yF) / 4);
              break
            }
            if (FF.isSolidToPlayerBlockId(LF)) {
              uF.speck = (0, bF.e)(LF), uF.drop = 4 * (UF - rF - (uF.speck ? 1 : 0));
              break
            }
            NF = LF
          } else NF = LF
        }
        return this.active++, !0
      }
      step(FF, LF, yF) {
        for (const EF of this.drips) {
          if (EF.phase === PF.Free) continue;
          if (EF.timer -= LF, EF.timer > 0) continue;
          if (EF.phase === PF.Hanging) {
            this.falls[EF.drop].emit(FF, EF.at, yF) && (EF.phase = PF.Falling, EF.timer = EF.drop ? gF(EF.drop) + .05 : QF);
            continue
          }
          const VF = this.at;
          VF[0] = EF.at[0], VF[1] = EF.at[1] + MF - EF.drop / 4 + .03, VF[2] = EF.at[2], EF.speck && !this.land.emit(FF, VF, yF) || (EF.phase = PF.Free, this.active--)
        }
      }
    }
    class DF {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = FF, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(FF, LF, yF) {
        if (FF === this.in) return !1;
        if (this.in = FF, FF) {
          const FF = yF - this.outSinceMs;
          return this.fresh = Number.isNaN(FF) || FF >= 1e3 - this.marginMs, this.inSinceMs = yF, !1
        }
        const EF = yF - this.inSinceMs;
        this.outSinceMs = yF;
        const VF = this.marginMs;
        return LF && EF >= 250 - VF && (this.fresh || EF >= 1500 - VF)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class WF {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(FF, LF, yF) {
        return FF ? (this.outSinceMs = -1 / 0, this.redip && yF - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = yF), yF - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = yF), yF - this.outSinceMs >= (LF ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = yF), !1))
      }
      lift(FF) {
        this.reset(), this.redip = !0, this.dryFromMs = FF
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class KF {
      constructor(FF, LF) {
        this.localPlayerId = FF, this.lava = LF, this.hold = new WF, this.surface = new DF(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(FF, LF) {
        const yF = this.inLava(FF);
        if (this.surface.update(yF, !0, LF) && this.hold.isIn) return this.hold.lift(LF), FF.setLavaMuffle(!1), !0;
        const EF = !yF && this.hold.isIn && FF.isAlive(this.localPlayerId) && this.bodyInLava(FF);
        return !!this.hold.update(yF, EF, LF) && (FF.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(FF) {
        this.hold.isIn && FF.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(FF) {
        const LF = FF.getCameraPosition(),
          yF = Math.floor(LF[0]),
          EF = Math.floor(LF[1]),
          VF = Math.floor(LF[2]);
        return !!(Number.isFinite(yF) && Number.isFinite(EF) && Number.isFinite(VF)) && (0 !== this.lava[FF.getBlockId(yF, EF, VF)] && FF.isAlive(this.localPlayerId))
      }
      bodyInLava(FF) {
        const LF = FF.getPositionView(this.localPlayerId);
        if (!LF) return !1;
        const yF = Math.floor(LF[0]),
          EF = Math.floor(LF[1]),
          VF = Math.floor(LF[2]);
        return 0 !== this.lava[FF.getBlockId(yF, EF, VF)] || 0 !== this.lava[FF.getBlockId(yF, EF + 1, VF)]
      }
    }
    var cF = yF(870),
      mF = yF(13462),
      hF = yF(22);
    const zF = [.5, .75],
      BF = [.9, 1.1],
      oF = cF.g.YC * cF.g.playerEyeToHeightRatio;
    class sF {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : lF;
        this.localPlayerId = FF, this.ambientLoops = LF, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          WF: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var FF, LF;
          null === (FF = this.loops[0]) || void 0 === FF || FF.setRelativeVolume(this.levels[0]), null === (LF = this.loops[1]) || void 0 === LF || LF.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(FF, LF, yF) {
        YF(this.ear, FF[0], FF[1] + oF, FF[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - LF, .001)), this.upStretch = Math.max(1, 9 / Math.max(yF + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(FF, LF, yF, EF) {
        if (!this.loopsOn) return;
        const VF = this.earSq(FF + .5, LF + 1, yF + .5);
        VF < this.nearestSq && (this.nearestSq = VF, YF(this.nearest, FF + .5, LF + 1, yF + .5), YF(this.nearestCell, FF, LF, yF), this.nearestId = EF)
      }
      endSweep(FF, LF, yF, EF) {
        const VF = this.nearestSq < 81;
        this.loopsOn && (VF || EF) ? (VF || (YF(this.nearest, this.ear[0], this.ear[1] - oF, this.ear[2]), this.nearestId = -1), this.loops[1] && OF(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < OF(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), jF(this.secondCell, this.firstCell), this.secondId = this.firstId, jF(this.second, this.placed[1])), this.place(FF, 0, this.nearest, EF ? .6 : 0), jF(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(FF, LF, yF) ? this.place(FF, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(FF, LF) {
        var yF;
        if (OF(LF[0], LF[1], LF[2], this.ear) > 36) return;
        const EF = (0, mF.e)("lavaPop");
        EF && (jF(this.popAt, LF), null === (yF = FF.playSound(this.localPlayerId, EF, xF(zF), xF(BF), this.popSettings)) || void 0 === yF || yF.setPannerAttr(SF))
      }
      loopAt(FF) {
        return this.loops[FF] ? this.placed[FF] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (hF.j.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (hF.j.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(FF, LF, yF) {
        let {
          xs: EF,
          ys: VF,
          zs: UF,
          blockIds: ZF
        } = LF, pF = -1, uF = 81;
        for (let GF = 0; GF < yF; GF++) {
          const FF = EF[GF] + .5,
            LF = VF[GF] + 1,
            yF = UF[GF] + .5;
          if (OF(FF, LF, yF, this.nearest) < 25) continue;
          const ZF = this.earSq(FF, LF, yF);
          ZF < uF && (uF = ZF, pF = GF)
        }
        const [HF, NF, rF] = this.secondCell, [AF, CF, JF] = this.second;
        return !!(this.loops[1] && FF.getBlockId(HF, NF, rF) === this.secondId && 0 === FF.getBlockId(HF, NF + 1, rF) && OF(AF, CF, JF, this.nearest) >= 25 && Math.sqrt(this.earSq(AF, CF, JF)) < Math.min(9, Math.sqrt(uF) + 2)) || !(pF < 0) && (YF(this.secondCell, EF[pF], VF[pF], UF[pF]), this.secondId = ZF[pF], YF(this.second, EF[pF] + .5, VF[pF] + 1, UF[pF] + .5), !0)
      }
      place(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const VF = Math.sqrt(this.earSq(yF[0], yF[1], yF[2])),
          UF = Math.max(0, Math.min(1, (9 - VF) / 5)),
          ZF = Math.sqrt(OF(yF[0], yF[1] + oF, yF[2], this.ear)),
          pF = Math.max(EF, .6 * UF * Math.min(1, 4 / ZF));
        jF(this.placed[LF], yF);
        const uF = this.loops[LF];
        uF ? Math.abs(pF - this.levels[LF]) > .002 && (this.levels[LF] = pF, uF.setRelativeVolume(pF)) : (this.levels[LF] = pF, this.loops[LF] = FF.playSound(this.localPlayerId, "lavaNear", pF, 1, void 0, !0), this.volumeWatch ??= hF.j.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= hF.j.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(FF, LF, yF) {
        const EF = LF - this.ear[1];
        return (FF - this.ear[0]) ** 2 + (EF * (EF > 0 ? this.upStretch : this.downStretch)) ** 2 + (yF - this.ear[2]) ** 2
      }
      stopLoop(FF) {
        var LF;
        null === (LF = this.loops[FF]) || void 0 === LF || LF.stop(), this.loops[FF] = null
      }
    }
    const SF = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function lF() {
      return !0
    }

    function OF(FF, LF, yF, EF) {
      return (FF - EF[0]) ** 2 + (LF - EF[1]) ** 2 + (yF - EF[2]) ** 2
    }

    function jF(FF, LF) {
      FF[0] = LF[0], FF[1] = LF[1], FF[2] = LF[2]
    }

    function YF(FF, LF, yF, EF) {
      FF[0] = LF, FF[1] = yF, FF[2] = EF
    }

    function xF(FF) {
      let [LF, yF] = FF;
      return LF + Math.random() * (yF - LF)
    }
    const TF = 17,
      iF = Math.ceil(4.25),
      dF = 64,
      FL = 6 - .3 * Math.SQRT2,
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
        blendMode: VF.c.Add,
        soft: !1
      },
      yL = {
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
        blendMode: VF.c.Add,
        soft: !1
      },
      EL = {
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
        blendMode: VF.c.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      VL = {
        ...EL,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      UL = [.45, 0, .45],
      ZL = [.04, 0, .04],
      pL = [.08, 0, .08],
      uL = [.35, 0, .35];

    function HL(FF, LF) {
      return Math.ceil((LF * FF.life[1] + 1) * FF.count)
    }
    const NL = HL(LL, 4),
      rL = HL(yL, .5),
      AL = HL(EL, .5),
      CL = HL(VL, .6);

    function JL(FF, LF, yF, EF, VF, UF, ZF) {
      FF.xs[LF] = yF, FF.ys[LF] = EF, FF.zs[LF] = VF, FF.blockIds[LF] = UF, FF.surfaceYs[LF] = ZF
    }

    function GL() {
      return {
        xs: new Int32Array(dF),
        ys: new Int32Array(dF),
        zs: new Int32Array(dF),
        blockIds: new Uint16Array(dF),
        surfaceYs: new Float32Array(dF)
      }
    }
    class eL {
      constructor(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = FF, this.sounds = LF, this.lava = new Uint8Array(65536), this.fluidColumn = AF(), this.embers = new JF.f(LL, NL, UL), this.pops = new JF.f(yL, rL, ZL), this.popSmoke = new JF.f(EL, AL, pL), this.smoke = new JF.f(VL, CL, uL), this.drips = new IF(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = GL(), this.count = 0, this.next = GL(), this.seen = 0, this.nearLive = GL(), this.nearCount = 0, this.nearNext = GL(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(iF * TF), this.heights = new Int32Array(iF * TF), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new eF;
        for (const yF of function(FF) {
            return pF.filter((LF => LF.family === FF)).flatMap((FF => [FF.stillId, FF.sourceId, FF.fallingId, ...FF.flowingIds]))
          }("lava")) this.lava[yF] = 1;
        this.eye = LF ? new KF(FF, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(FF, LF) {
        this.frame++;
        const yF = FF.particlesEnabled();
        if (!yF && !this.sounds) return void this.reset(FF);
        const EF = this.eye;
        EF && (this.lavaNear || EF.busy) && EF.update(FF, performance.now()) && (this.lastSweepMs = -1 / 0);
        const VF = yF && this.drawsParticles;
        if (this.dripping && !VF && this.drips.reset(), this.dripping = VF, this.band < 4) this.sweepBand(FF);
        else {
          const LF = performance.now();
          if (LF - this.lastSweepMs >= 500) {
            const yF = FF.getPositionView(this.localPlayerId);
            if (!yF) return void this.reset(FF);
            this.lastSweepMs = LF, this.startSweep(yF), this.sweepBand(FF)
          }
        }
        const UF = Math.min(LF, 250) / 1e3;
        this.emit(FF, UF, yF), VF && this.drips.update(FF, UF, this.frame)
      }
      dispose(FF) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(FF)
      }
      reset(FF) {
        var LF, yF;
        this.lights.clear(FF), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (LF = this.eye) || void 0 === LF || LF.reset(FF), null === (yF = this.sounds) || void 0 === yF || yF.stop()
      }
      startSweep(FF) {
        var LF;
        this.x0 = Math.floor(FF[0]) - 8, this.y0 = Math.floor(FF[1]) - 5, this.z0 = Math.floor(FF[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = FF[0], this.ear[1] = FF[1] + oF, this.ear[2] = FF[2], this.feetY = FF[1], this.band = 0, this.lights.tr(this.x0, this.y0, this.z0, TF, 9), this.drips.beginSweep(), null === (LF = this.sounds) || void 0 === LF || LF.beginSweep(FF, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(FF) {
        const {
          ids: LF,
          heights: yF,
          next: EF,
          nearNext: VF,
          ear: UF,
          x0: ZF,
          y0: pF
        } = this, uF = this.z0 + this.band * iF, HF = Math.min(uF + iF, this.z0 + TF), NF = (HF - uF) * TF;
        FF.readColumnTops(ZF, uF, ZF + TF, HF, pF, pF + 9, this.lava, LF, yF);
        const rF = FF.drawsLoweredFluidTops();
        for (let eF = 0; eF < NF; eF++) {
          var AF;
          const HF = LF[eF];
          if (0 === HF) continue;
          this.lavaSeen = !0;
          const NF = ZF + eF % TF,
            CF = yF[eF],
            JF = uF + Math.floor(eF / TF);
          if (this.lights.add(NF, pF, CF, JF), this.dripping && this.drips.consider(FF, NF, CF, JF), !FF.isBlockInLoadedChunk(NF, CF + 1, JF) || 0 !== FF.getBlockId(NF, CF + 1, JF)) continue;
          null === (AF = this.sounds) || void 0 === AF || AF.offer(NF, CF, JF, HF), this.seen++;
          const GF = this.seen <= dF ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            bF = CF + 1 - (rF ? (15 & this.fluidColumn[HF]) / 16 : 0);
          GF < dF && JL(EF, GF, NF, CF, JF, HF, bF);
          const vF = NF + .5 - UF[0],
            QF = JF + .5 - UF[2],
            MF = Math.max(Math.abs(bF - UF[1]), Math.abs(bF - this.feetY));
          if (vF * vF + MF * MF + QF * QF <= FL * FL) {
            this.nearSeen++;
            const FF = this.nearSeen <= dF ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            FF < dF && JL(VF, FF, NF, CF, JF, HF, bF)
          }
        }
        var CF, JF, GF;
        (this.band++, 4 === this.band) && (this.lights.finish(FF), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, dF), this.next = this.live, this.live = EF, this.nearCount = Math.min(this.nearSeen, dF), this.nearNext = this.nearLive, this.nearLive = VF, this.drips.endSweep(), null === (CF = this.sounds) || void 0 === CF || CF.endSweep(FF, EF, this.count, null !== (JF = null === (GF = this.eye) || void 0 === GF ? void 0 : GF.isInside) && void 0 !== JF && JF))
      }
      emit(FF, LF, yF) {
        const EF = this.count;
        if (0 === EF) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var VF;
        (this.emberBudget = bL(this.emberBudget, EF, 3, 4, LF), this.popBudget = bL(this.popBudget, this.nearCount, 14, .5, LF), this.smokeBudget = bL(this.smokeBudget, EF, 6, .6, LF), yF && this.emberBudget >= 1 && this.pickCell(FF, this.live, EF, 0) && this.embers.emit(FF, this.centre, this.frame) && this.emberBudget--, yF && this.smokeBudget >= 1 && this.pickCell(FF, this.live, EF, 0) && this.smoke.emit(FF, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(FF, this.nearLive, this.nearCount, .3) && (!yF || this.pops.emit(FF, this.centre, this.frame))) && (yF && this.popSmoke.emit(FF, this.centre, this.frame), null === (VF = this.sounds) || void 0 === VF || VF.pop(FF, this.centre), this.popBudget--)
      }
      pickCell(FF, LF, yF, EF) {
        const VF = Math.floor(Math.random() * yF),
          UF = LF.xs[VF],
          ZF = LF.ys[VF],
          pF = LF.zs[VF];
        if (FF.getBlockId(UF, ZF, pF) !== LF.blockIds[VF] || 0 !== FF.getBlockId(UF, ZF + 1, pF)) return !1;
        const uF = this.centre;
        return uF[0] = UF + .5 + EF * (2 * Math.random() - 1), uF[1] = LF.surfaceYs[VF], uF[2] = pF + .5 + EF * (2 * Math.random() - 1), !0
      }
    }

    function bL(FF, LF, yF, EF, VF) {
      return Math.min(FF + Math.min(LF / yF, EF) * VF, 2)
    }

    function vL(FF, LF) {
      let yF;
      const VF = new eL(FF, new sF(FF, LF));
      return {
        onCreate(FF) {
          yF = FF, (0, EF.d)() && VF.drawNoParticles()
        },
        onAfterRender(FF) {
          VF.onAfterRender(yF, FF)
        },
        onClose() {
          VF.dispose(yF)
        }
      }
    }
  },
  65258: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => EF,
      f: () => pF,
      i: () => VF
    });
    const EF = 1 / .6;

    function VF(FF, LF, yF) {
      return {
        at: FF,
        colours: [LF, yF],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const UF = {
      kind: "smokePuff"
    };

    function ZF(FF) {
      const [
        [LF, yF, EF],
        [VF, UF, ZF]
      ] = FF.colours, [pF, uF] = "number" === typeof FF.alpha ? [FF.alpha, FF.alpha] : FF.alpha, HF = {
        minColor: [LF, yF, EF, pF],
        maxColor: [VF, UF, ZF, uF]
      }, NF = [{
        timeFraction: 0,
        ...HF
      }];
      return FF.hold && NF.push({
        timeFraction: FF.hold,
        ...HF
      }), NF.push({
        timeFraction: 1,
        minColor: [LF, yF, EF, 0],
        maxColor: [VF, UF, ZF, 0]
      }), NF
    }
    class pF {
      constructor(FF, LF, yF) {
        this.style = FF, this.capacity = LF, this.half = yF, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(FF, LF, yF) {
        var EF;
        let VF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (yF === this.lastFrame) return !1;
        if (this.lastFrame = yF, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const UF = null !== (EF = this.particles) && void 0 !== EF ? EF : this.make(FF, LF, yF);
        return UF && (UF.moveTo(LF, this.half), UF.emit(VF)), !0
      }
      make(FF, LF, yF) {
        if (yF - this.failedFrame < this.retryFrames && yF >= this.failedFrame) return null;
        const VF = FF.createParticles(function(FF, LF) {
          var yF, VF;
          return {
            texture: null !== (yF = FF.texture) && void 0 !== yF ? yF : FF.soft ? UF : "square_particle",
            capacity: LF,
            minLifeTime: FF.life[0] / EF,
            maxLifeTime: FF.life[1] / EF,
            minEmitPower: FF.power[0] * EF,
            maxEmitPower: FF.power[1] * EF,
            minSize: FF.size[0],
            maxSize: FF.size[1],
            emitRate: 0,
            gravity: [0, FF.lift * EF * EF, 0],
            dir1: [-FF.spread, 1, -FF.spread],
            dir2: [FF.spread, 1, FF.spread],
            colorGradients: FF.ramp ? (VF = FF.ramp, VF.map((FF => {
              let {
                at: LF,
                colours: [
                  [yF, EF, VF],
                  [UF, ZF, pF]
                ],
                alpha: uF
              } = FF;
              return {
                timeFraction: LF,
                minColor: [yF, EF, VF, uF],
                maxColor: [UF, ZF, pF, uF]
              }
            }))) : ZF(FF),
            blendMode: FF.blendMode,
            shrinkFrom: FF.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: LF,
          half: this.half
        });
        return VF.isLive() ? (this.retryFrames = 0, this.particles = VF, VF) : (VF.dispose(), this.failedFrame = yF, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var FF;
        null === (FF = this.particles) || void 0 === FF || FF.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44266: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF
    });
    var EF = yF(909),
      VF = yF(104);
    const UF = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function ZF() {
      return "undefined" !== typeof window && (FF = (0, VF.isMobile)(), LF = (0, EF.e)(), FF && null !== LF && UF.has(LF));
      var FF, LF
    }
  },
  65271: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => uF,
      e: () => pF
    });
    var EF = yF(9693),
      VF = yF(9736),
      UF = yF(9740);
    const ZF = VF.j.map((FF => {
      let {
        dx: LF,
        dz: yF
      } = FF;
      return [LF, 0, yF]
    }));

    function pF(FF) {
      const LF = EF.f[FF];
      return !!LF && FF !== EF.b && !LF.model && !LF.NA && !1 !== LF.solid && !LF.aY
    }
    class uF {
      constructor(FF) {
        this.model = FF, this.reshapeOffsets = [...ZF, [0, -1, 0]]
      }
      handles(FF) {
        const LF = EF.f[FF];
        return (null === LF || void 0 === LF ? void 0 : LF.model) === this.model && void 0 !== LF.attachedTop
      }
      affects(FF) {
        return this.handles(FF) || pF(FF) || (0, UF.u)(EF.f[FF])
      }
      shape(FF, LF, yF, ZF, uF) {
        let HF = this.handles(FF(LF, yF + 1, ZF)) ? VF.g : 0;
        return VF.j.forEach(((uF, NF) => {
          let {
            dx: rF,
            dz: AF
          } = uF;
          const CF = FF(LF + rF, yF, ZF + AF);
          (this.handles(CF) || pF(CF) || function(FF, LF) {
            const yF = EF.f[FF];
            return (0, UF.u)(yF) && (0, UF.o)(yF.meta.rot) === (0 !== VF.j[LF].dx)
          }(CF, NF)) && (HF |= 1 << NF)
        })), (0, EF.i)((0, VF.h)(EF.f[uF].meta.rootName, HF))
      }
    }
  },
  7823: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => VF,
      d: () => EF,
      h: () => UF,
      i: () => uF,
      j: () => ZF
    });
    const EF = ["sine", "triangle", "square", "sawtooth"],
      VF = 55,
      UF = {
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

    function ZF(FF) {
      return "string" !== typeof FF ? FF : Object.hasOwn(UF, FF) ? UF[FF] : null
    }

    function pF(FF, LF, yF) {
      return Math.min(yF, Math.max(LF, FF))
    }

    function uF(FF) {
      const LF = pF(FF.durationMs, 10, 500),
        yF = pF(FF.attackMs, 0, LF),
        {
          intonation: VF
        } = FF;
      return {
        waveform: EF.includes(FF.waveform) ? FF.waveform : "sine",
        pitchHz: pF(FF.pitchHz, 20, 4e3),
        glideSemitones: pF(FF.glideSemitones, -24, 24),
        durationMs: LF,
        attackMs: yF,
        releaseMs: pF(FF.releaseMs, 0, LF - yF),
        lowpassHz: null === FF.lowpassHz ? null : pF(FF.lowpassHz, 20, 2e4),
        volume: pF(FF.volume, 0, 2),
        intonation: {
          variationSemitones: pF(VF.variationSemitones, 0, 6),
          declineSemitones: pF(VF.declineSemitones, 0, 12),
          questionRiseSemitones: pF(VF.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: pF(VF.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: pF(FF.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);