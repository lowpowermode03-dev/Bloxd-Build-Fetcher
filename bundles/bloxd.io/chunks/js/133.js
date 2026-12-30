export const id = 133;
export const ids = [133];
export const modules = {
  8691: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => OK,
      f: () => MK
    });
    var pK = iK(8694),
      aK = iK(438);
    const AK = 120,
      XK = 260,
      VK = 1.15,
      rK = 1.2,
      QK = 2,
      WK = 1.08,
      UK = .8,
      vK = .95,
      sK = 8,
      jK = "[\"')\\]\u300d\u300f\uff09]*",
      tK = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${jK}$`),
      RK = new RegExp(`[?\uff1f]${jK}$`),
      cK = new RegExp(`[!\uff01]${jK}$`),
      PK = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      uK = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      YK = new RegExp(`[${uK}]`),
      qK = new RegExp(`[${uK}]|[^${uK}]+`, "g"),
      gK = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function IK(KK) {
      let wK = 2166136261;
      for (let iK = 0; iK < KK.length; iK++) wK ^= KK.charCodeAt(iK), wK = Math.imul(wK, 16777619);
      return (wK >>> 0) / 4294967295 * 2 - 1
    }

    function LK(KK) {
      var wK;
      if (YK.test(KK)) return 1;
      const iK = KK.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        pK = iK.replace(/[^0-9]/g, "");
      if (pK.length > 0 && !/\p{L}/u.test(iK)) return Math.min(pK.length, 4);
      const aK = null !== (wK = iK.match(gK)) && void 0 !== wK ? wK : [];
      if (0 === aK.length) {
        var AK, XK;
        const KK = null !== (AK = null === (XK = iK.match(/\p{L}/gu)) || void 0 === XK ? void 0 : XK.length) && void 0 !== AK ? AK : 0;
        return 0 === KK ? 0 : Math.min(Math.max(1, Math.round(KK / 2.5)), sK)
      }
      const VK = iK.replace(/[^\p{L}]/gu, ""),
        rK = aK.length > 1 && "e" === aK.at(-1) && VK.endsWith("e") && !VK.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(KK.replace(/[^\p{L}]/gu, ""));
      return Math.min(aK.length - (rK ? 1 : 0), sK)
    }

    function HK(KK) {
      return KK.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function hK(KK) {
      const wK = KK.replace(/[^\p{L}]/gu, "");
      return wK.length >= 2 && wK === wK.toUpperCase() && wK !== wK.toLowerCase()
    }

    function NK(KK, wK) {
      var iK;
      const sK = wK && (0, pK.m)(wK),
        jK = null !== (iK = null === sK || void 0 === sK ? void 0 : sK.syllableMs) && void 0 !== iK ? iK : pK.e,
        uK = function(KK) {
          const wK = [];
          for (const pK of (0, aK.Nc)(KK))
            if ("string" === typeof pK)
              for (const KK of pK.split(/(\s+)/)) {
                if ("" === KK) continue;
                if (/^\s+$/.test(KK)) {
                  wK.push({
                    kind: "space",
                    text: KK
                  });
                  continue
                }
                if (!YK.test(KK)) {
                  wK.push({
                    kind: "word",
                    text: KK,
                    delayMs: 0
                  });
                  continue
                }
                let pK = !0;
                for (const aK of null !== (iK = KK.match(qK)) && void 0 !== iK ? iK : []) {
                  var iK;
                  const KK = wK.at(-1);
                  pK || "word" !== (null === KK || void 0 === KK ? void 0 : KK.kind) || YK.test(aK) || /[\p{L}\p{N}]/u.test(aK) ? (pK || wK.push({
                    kind: "space",
                    text: "\u200b"
                  }), wK.push({
                    kind: "word",
                    text: aK,
                    delayMs: 0
                  }), pK = !1) : KK.text += aK
                }
              } else wK.push({
                kind: "icon",
                text: pK.icon,
                delayMs: 0
              });
          return wK
        }(KK),
        gK = [];
      let NK = [];
      for (const pK of uK) "space" !== pK.kind && (NK.push(pK), tK.test(pK.text) && (gK.push(NK), NK = []));
      gK.push(NK);
      const bK = [];
      let CK = 0;
      for (const pK of gK) {
        var DK, JK;
        const KK = null !== (DK = null === (JK = pK.at(-1)) || void 0 === JK ? void 0 : JK.text) && void 0 !== DK ? DK : "",
          wK = RK.test(KK),
          iK = cK.test(KK),
          aK = pK.map((KK => "word" === KK.kind ? LK(KK.text) : 1)),
          uK = aK.findLastIndex((KK => KK > 0));
        for (const [RK, cK] of pK.entries()) {
          const KK = "word" === cK.kind,
            pK = aK[RK];
          cK.delayMs = CK;
          for (let aK = 0; sK && aK < pK; aK++) {
            const {
              intonation: AK
            } = sK;
            let XK = uK > 0 ? -AK.declineSemitones * (RK / uK) : 0;
            XK += IK(`${HK(cK.text)}|${aK}`) * AK.variationSemitones;
            const tK = Math.min(1, AK.variationSemitones);
            let PK = sK.glideSemitones,
              YK = 1;
            iK && (XK += AK.exclaimLiftSemitones, YK *= VK), wK && RK === uK && (XK += AK.questionRiseSemitones * (pK > 1 ? .5 + .5 * aK / (pK - 1) : 1), aK === pK - 1 && (PK = Math.abs(PK) + AK.questionRiseSemitones / 2)), KK && hK(cK.text) && (XK += QK * tK, YK *= rK), pK > 1 && 0 === aK && (XK += UK * tK, YK *= WK), bK.push({
              atMs: CK + aK * jK,
              semitones: XK,
              glideSemitones: PK,
              durationMs: aK < pK - 1 ? Math.min(sK.durationMs, jK * vK) : sK.durationMs,
              level: YK
            })
          }
          CK += pK * jK + (tK.test(cK.text) ? XK : PK.test(cK.text) ? AK : 0)
        }
      }
      return {
        pieces: uK.map((KK => "space" === KK.kind ? KK : "icon" === KK.kind ? {
          kind: "icon",
          icon: KK.text,
          delayMs: KK.delayMs
        } : {
          kind: "word",
          text: KK.text,
          delayMs: KK.delayMs
        })),
        blips: bK
      }
    }
    var bK = iK(1496),
      CK = iK(1538),
      DK = iK(2745);

    function JK(KK) {
      if ("string" === typeof KK) return KK;
      const wK = CK.g.get().getCurrentLanguageCode();
      return (0, bK.t)(wK, KK.translationKey, (0, bK.p)(KK.params, DK.b.shown))
    }

    function MK(KK) {
      const wK = void 0 === KK.voice ? null : (0, pK.q)(KK.voice),
        iK = wK && (0, pK.m)(wK);
      return {
        plan: NK(JK(KK.line), iK),
        synth: iK
      }
    }

    function OK(KK) {
      const wK = [];
      let iK = [];
      for (const [aK, AK] of KK.entries()) {
        var pK;
        "space" === AK.kind && (" " !== AK.text || "icon" !== (null === (pK = KK[aK + 1]) || void 0 === pK ? void 0 : pK.kind)) ? (iK.length > 0 && wK.push(iK), wK.push([AK]), iK = []) : iK.push(AK)
      }
      return iK.length > 0 && wK.push(iK), wK
    }
  },
  66020: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => Jw
    });
    var pK = iK(44671),
      aK = iK(4738),
      AK = iK(10697),
      XK = iK(10591);
    const VK = AK.q.map((KK => {
        const wK = (0, AK.j)(KK.source, KK.reach).map((KK => XK.k[KK].id)),
          iK = "water" === KK.family;
        return Object.freeze({
          name: KK.kind,
          family: KK.family,
          reach: KK.reach,
          stepTicks: iK ? 5 : 10,
          slopeDistance: iK ? 4 : 2,
          sourceId: XK.k[KK.source].id,
          fallingId: XK.k[(0, AK.g)(KK.source)].id,
          flowingIds: Object.freeze(wK),
          makesSources: "placedWater" === KK.kind,
          stillId: XK.k[KK.still].id
        })
      })),
      rK = new Map;
    for (const Mw of VK) rK.set(Mw.sourceId, Object.freeze({
      kind: Mw,
      state: "source",
      distance: 0
    })), rK.set(Mw.fallingId, Object.freeze({
      kind: Mw,
      state: "falling",
      distance: 0
    })), Mw.flowingIds.forEach(((KK, wK) => {
      rK.set(KK, Object.freeze({
        kind: Mw,
        state: "flowing",
        distance: wK + 1
      }))
    }));
    const QK = new Uint8Array(65536);
    for (const [Mw, Ow] of rK) QK[Mw] = "source" === Ow.state ? 1 : 2;
    const WK = new Map;
    for (const Mw of VK) WK.set(Mw.stillId, Mw.family);
    XK.k.Obsidian.id, XK.k["Messy Stone"].id;

    function UK(KK, wK) {
      return wK && "water" === KK ? 2 : 0
    }

    function vK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sK() + 1,
        wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : AK.e,
        iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : AK.c;
      const pK = new Uint8Array(KK);
      for (const AK of VK) {
        const XK = ("water" === AK.family ? 1 : 2) << 4,
          VK = wK && "water" === AK.family ? 128 : 0,
          QK = XK | VK | UK(AK.family, wK);
        for (const wK of [AK.stillId, AK.sourceId]) wK < KK && (pK[wK] = QK);
        for (const wK of [AK.fallingId, ...AK.flowingIds]) wK < KK && (pK[wK] = iK ? XK | VK | 64 | ("flowing" !== (aK = rK.get(wK)).state ? 0 : 2 + Math.round(12 * aK.distance / aK.kind.reach)) : QK)
      }
      var aK;
      return pK
    }

    function sK() {
      let KK = 0;
      for (const wK of VK) KK = Math.max(KK, wK.stillId, wK.sourceId, wK.fallingId, ...wK.flowingIds);
      return KK
    }
    var jK = iK(66010),
      tK = iK(45790);
    class RK {
      constructor() {
        this.bounds = new Int32Array(6 * tK.f), this.next = new Float64Array(4 * tK.f), this.sent = new Float64Array(4 * tK.f), this.jF = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      EU(KK, wK, iK, pK, aK) {
        this.midX = KK + pK / 2, this.midY = wK + aK / 2, this.midZ = iK + pK / 2;
        const AK = this.bounds;
        for (let XK = 0; XK < AK.length; XK += 6) AK[XK] = AK[XK + 1] = AK[XK + 2] = 2147483647, AK[XK + 3] = AK[XK + 4] = AK[XK + 5] = -2147483648
      }
      add(KK, wK, iK, pK) {
        const aK = (KK >= this.midX ? 1 : 0) | (iK >= this.midY ? 2 : 0) | (pK >= this.midZ ? 4 : 0),
          AK = this.bounds,
          XK = 6 * aK;
        AK[XK] = Math.min(AK[XK], KK), AK[XK + 1] = Math.min(AK[XK + 1], wK), AK[XK + 2] = Math.min(AK[XK + 2], pK), AK[XK + 3] = Math.max(AK[XK + 3], KK), AK[XK + 4] = Math.max(AK[XK + 4], iK), AK[XK + 5] = Math.max(AK[XK + 5], pK)
      }
      finish(KK) {
        const wK = this.bounds,
          iK = this.next;
        iK.fill(0);
        let pK = 0;
        for (let aK = 0; aK < wK.length; aK += 6) {
          if (wK[aK] > wK[aK + 3]) continue;
          const KK = wK[aK + 3] + 1 - wK[aK],
            AK = wK[aK + 4] + 1 - wK[aK + 1],
            XK = wK[aK + 5] + 1 - wK[aK + 2],
            VK = 4 * pK;
          iK[VK] = wK[aK] + KK / 2, iK[VK + 1] = wK[aK + 1] + AK / 2, iK[VK + 2] = wK[aK + 2] + XK / 2, iK[VK + 3] = Math.sqrt(KK * KK + AK * AK + XK * XK) / 2 + 8, pK++
        }
        this.send(KK, pK)
      }
      clear(KK) {
        this.next.fill(0), this.send(KK, 0)
      }
      send(KK, wK) {
        const {
          next: iK,
          sent: pK
        } = this;
        let aK = wK === this.jF;
        for (let AK = 0; aK && AK < iK.length; AK++) aK = iK[AK] === pK[AK];
        aK || (pK.set(iK), this.jF = wK, KK.setLavaLights(pK, wK))
      }
    }
    var cK = iK(66025);
    const PK = 16,
      uK = Math.sqrt(16 / 24),
      YK = .05,
      qK = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      gK = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: aK.d.Standard,
        soft: !1
      },
      IK = {
        colours: qK,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...gK,
        hold: .95
      },
      LK = {
        ...IK,
        life: [uK, uK],
        lift: -24,
        hold: .7
      };

    function HK(KK) {
      return Math.sqrt(2 * (KK / 4 - YK) / 24)
    }

    function hK(KK) {
      const wK = XK.k[KK];
      return 0 !== KK && !wK.model && !wK.hv && !wK.transTex
    }
    const NK = [(0, jK.j)(0, ...qK), (0, jK.j)(.35, [228, 92, 24], [220, 84, 22]), (0, jK.j)(.85, [206, 70, 18], [198, 64, 16]), (0, jK.j)(1, [196, 62, 16], [188, 56, 14])],
      bK = {
        ...gK,
        ramp: NK,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      CK = [0, 0, 0];
    var DK = function(KK) {
      return KK[KK.Free = 0] = "Free", KK[KK.Hanging = 1] = "Hanging", KK[KK.Falling = 2] = "Falling", KK
    }(DK || {});

    function JK() {
      return {
        xs: new Int32Array(PK),
        ys: new Int32Array(PK),
        zs: new Int32Array(PK),
        ceilings: new Uint16Array(PK)
      }
    }
    class MK {
      constructor(KK, wK) {
        this.lava = KK, this.fluidColumn = wK, this.hang = new jK.f(IK, 4, CK), this.land = new jK.f(bK, 4, CK), this.falls = Array.from({
          length: 33
        }, ((KK, wK) => new jK.f(function(KK) {
          if (0 === KK) return LK;
          const wK = HK(KK) + .05;
          return {
            ...LK,
            life: [wK, wK],
            hold: .9
          }
        }(wK), 4, CK))), this.live = JK(), this.count = 0, this.next = JK(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: DK.Free,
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
      consider(KK, wK, iK, pK) {
        let aK = iK;
        for (; aK > iK - 2 + 1 && this.lava[KK.getBlockId(wK, aK - 1, pK)];) aK--;
        const AK = aK - 1,
          XK = KK.getBlockId(wK, AK, pK);
        if (!(0, cK.e)(XK) || !this.dripsUnder(KK, wK, AK, pK)) return;
        this.seen++;
        const VK = this.seen <= PK ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (VK < PK) {
          const KK = this.next;
          KK.xs[VK] = wK, KK.ys[VK] = AK, KK.zs[VK] = pK, KK.ceilings[VK] = XK
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, PK);
        const KK = this.next;
        this.next = this.live, this.live = KK
      }
      update(KK, wK, iK) {
        this.active > 0 && this.step(KK, wK, iK), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * wK, 1), this.budget >= 1 && this.active < 4 && this.start(KK, iK) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const KK of this.drips) KK.phase = DK.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const KK of this.falls) KK.dispose()
      }
      dripsUnder(KK, wK, iK, pK) {
        return 0 === KK.getBlockId(wK, iK - 1, pK) && KK.isBlockInLoadedChunk(wK, iK - 1, pK)
      }
      start(KK, wK) {
        const iK = Math.floor(Math.random() * this.count),
          pK = this.live,
          aK = pK.xs[iK],
          AK = pK.ys[iK],
          VK = pK.zs[iK];
        if (KK.getBlockId(aK, AK, VK) !== pK.ceilings[iK] || !this.lava[KK.getBlockId(aK, AK + 1, VK)] || !this.dripsUnder(KK, aK, AK, VK)) return !1;
        const rK = this.drips.find((KK => KK.phase === DK.Free)),
          QK = rK.at;
        if (QK[0] = aK + .5 + .35 * (2 * Math.random() - 1), QK[1] = AK - YK, QK[2] = VK + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(KK, QK, wK)) return !1;
        rK.phase = DK.Hanging, rK.timer = 2, rK.drop = 0, rK.speck = !1;
        let WK = 0;
        for (let UK = AK - 2; UK > AK - 1 - 8; UK--) {
          const wK = KK.getBlockId(aK, UK, VK);
          if (0 !== wK) {
            if (XK.k[wK].hv) {
              const iK = !hK(WK) && wK < this.fluidColumn.length && KK.drawsLoweredFluidTops() ? 15 & this.fluidColumn[wK] : 0;
              rK.drop = Math.ceil((16 * (AK - UK - 1) + iK) / 4);
              break
            }
            if (KK.isSolidToPlayerBlockId(wK)) {
              rK.speck = (0, cK.e)(wK), rK.drop = 4 * (AK - UK - (rK.speck ? 1 : 0));
              break
            }
            WK = wK
          } else WK = wK
        }
        return this.active++, !0
      }
      step(KK, wK, iK) {
        for (const pK of this.drips) {
          if (pK.phase === DK.Free) continue;
          if (pK.timer -= wK, pK.timer > 0) continue;
          if (pK.phase === DK.Hanging) {
            this.falls[pK.drop].emit(KK, pK.at, iK) && (pK.phase = DK.Falling, pK.timer = pK.drop ? HK(pK.drop) + .05 : uK);
            continue
          }
          const aK = this.at;
          aK[0] = pK.at[0], aK[1] = pK.at[1] + YK - pK.drop / 4 + .03, aK[2] = pK.at[2], pK.speck && !this.land.emit(KK, aK, iK) || (pK.phase = DK.Free, this.active--)
        }
      }
    }
    class OK {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.marginMs = KK, this.dryMs = wK, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(KK, wK, iK) {
        if (KK === this.in) return !1;
        if (this.in = KK, KK) {
          const KK = iK - this.outSinceMs;
          return this.fresh = Number.isNaN(KK) || KK >= this.dryMs - this.marginMs, this.inSinceMs = iK, !1
        }
        const pK = iK - this.inSinceMs;
        this.outSinceMs = iK;
        const aK = this.marginMs;
        return wK && pK >= 250 - aK && (this.fresh || pK >= 1500 - aK)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class dK {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(KK, wK, iK) {
        return KK ? (this.outSinceMs = -1 / 0, this.redip && iK - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = iK), iK - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = iK), iK - this.outSinceMs >= (wK ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = iK), !1))
      }
      lift(KK) {
        this.reset(), this.redip = !0, this.dryFromMs = KK
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class fK {
      constructor(KK, wK) {
        this.localPlayerId = KK, this.lava = wK, this.hold = new dK, this.surface = new OK(100, 800)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(KK, wK) {
        const iK = this.inLava(KK);
        if (this.surface.update(iK, !0, wK) && this.hold.isIn) return this.hold.lift(wK), KK.setLavaMuffle(!1), !0;
        const pK = !iK && this.hold.isIn && KK.isAlive(this.localPlayerId) && this.bodyInLava(KK);
        return !!this.hold.update(iK, pK, wK) && (KK.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(KK) {
        this.hold.isIn && KK.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(KK) {
        const wK = KK.getCameraPosition(),
          iK = Math.floor(wK[0]),
          pK = Math.floor(wK[1]),
          aK = Math.floor(wK[2]);
        return !!(Number.isFinite(iK) && Number.isFinite(pK) && Number.isFinite(aK)) && (0 !== this.lava[KK.getBlockId(iK, pK, aK)] && KK.isAlive(this.localPlayerId))
      }
      bodyInLava(KK) {
        const wK = KK.getPositionView(this.localPlayerId);
        if (!wK) return !1;
        const iK = Math.floor(wK[0]),
          pK = Math.floor(wK[1]),
          aK = Math.floor(wK[2]);
        return 0 !== this.lava[KK.getBlockId(iK, pK, aK)] || 0 !== this.lava[KK.getBlockId(iK, pK + 1, aK)]
      }
    }
    var eK = iK(146),
      oK = iK(866);
    const FK = 20,
      ZK = 400,
      xK = 17 / 7,
      yK = 17 / 3,
      zK = 64,
      SK = Math.ceil(5) + 1,
      mK = Math.ceil(2) + 1,
      TK = SK * mK * SK;

    function GK(KK, wK, iK, pK) {
      const aK = wK - KK[0],
        AK = function(KK) {
          const wK = Math.abs(KK);
          return wK <= 3 ? wK : 3 + (wK - 3) * (KK > 0 ? yK : xK)
        }(iK - KK[1]),
        XK = pK - KK[2];
      return aK * aK + AK * AK + XK * XK
    }
    const EK = new Uint8Array(65536);
    for (const Mw of function(KK) {
        return VK.filter((wK => wK.family === KK)).flatMap((KK => [KK.stillId, KK.sourceId, KK.fallingId, ...KK.flowingIds]))
      }("lava")) EK[Mw] = 1;
    class kK {
      constructor(KK) {
        this.ear = KK, this.cubes = new Int32Array(3 * TK).fill(2147483647), this.versions = new Float64Array(TK).fill(-1), this.readAt = new Float64Array(TK).fill(-1 / 0), this.counts = new Uint8Array(TK), this.tops = new Int8Array(TK * zK).fill(-1), this.ids = new Uint16Array(zK), this.heights = new Int32Array(zK), this.next = TK, this.roundMs = -1 / 0, this.hasReread = !1, this.bestSlot = -1, this.bestColumn = 0, this.bestSq = 0
      }
      beginSweep() {
        this.hasReread = !1
      }
      step(KK, wK) {
        if (this.next === TK) {
          if (wK - this.roundMs < 500) return;
          this.next = 0, this.roundMs = wK
        }
        const {
          ear: iK
        } = this, pK = Math.floor((iK[0] - FK) / 8), aK = Math.floor((iK[1] - 10 - 1) / 8), AK = Math.floor((iK[2] - FK) / 8);
        for (let XK = 0; XK < 12 && this.next < TK; XK++) {
          const iK = this.next++,
            XK = pK + iK % SK,
            VK = AK + Math.floor(iK / SK) % SK,
            rK = aK + Math.floor(iK / (SK * SK));
          if (this.cubeSq(XK, rK, VK) < ZK && this.refresh(KK, XK, rK, VK, wK)) return
        }
      }
      nearest(KK, wK, iK, pK, aK) {
        for (let AK = 0; AK < 6; AK++) {
          this.bestSlot = -1, this.bestSq = wK;
          let AK = -1,
            XK = wK;
          for (let KK = 0; KK < TK; KK++) {
            const wK = 0 === this.counts[KK] ? 1 / 0 : this.slotSq(KK);
            wK < XK && (XK = wK, AK = KK)
          }
          if (AK < 0) return wK;
          this.searchCube(AK, iK, pK);
          for (let KK = 0; KK < TK; KK++) KK !== AK && 0 !== this.counts[KK] && this.slotSq(KK) < this.bestSq && this.searchCube(KK, iK, pK);
          const VK = this.bestSlot;
          if (VK < 0) return wK;
          const rK = VK * zK + this.bestColumn,
            QK = 8 * this.cubes[3 * VK] + this.bestColumn % 8,
            WK = 8 * this.cubes[3 * VK + 1] + this.tops[rK],
            UK = 8 * this.cubes[3 * VK + 2] + Math.floor(this.bestColumn / 8);
          if (aK.id = KK.getBlockId(QK, WK, UK), 0 !== EK[aK.id] && 0 === KK.getBlockId(QK, WK + 1, UK)) return aK.cell[0] = QK, aK.cell[1] = WK, aK.cell[2] = UK, this.bestSq;
          this.markUnread(VK), this.hasReread ? (this.tops[rK] = -1, this.counts[VK]--) : (this.hasReread = !0, this.refresh(KK, this.cubes[3 * VK], this.cubes[3 * VK + 1], this.cubes[3 * VK + 2], performance.now()))
        }
        return wK
      }
      reset() {
        this.roundMs !== -1 / 0 && (this.versions.fill(-1), this.readAt.fill(-1 / 0), this.counts.fill(0), this.next = TK, this.roundMs = -1 / 0)
      }
      searchCube(KK, wK, iK) {
        const pK = 8 * this.cubes[3 * KK],
          aK = 8 * this.cubes[3 * KK + 1],
          AK = 8 * this.cubes[3 * KK + 2];
        for (let XK = 0; XK < zK; XK++) {
          const VK = this.tops[KK * zK + XK];
          if (VK < 0) continue;
          const rK = pK + XK % 8,
            QK = aK + VK,
            WK = AK + Math.floor(XK / 8),
            UK = GK(this.ear, rK + .5, QK + 1, WK + .5);
          UK < this.bestSq && (rK + .5 - wK[0]) ** 2 + (QK + 1 - wK[1]) ** 2 + (WK + .5 - wK[2]) ** 2 >= iK * iK && (this.bestSq = UK, this.bestSlot = KK, this.bestColumn = XK)
        }
      }
      refresh(KK, wK, iK, pK, aK) {
        var AK;
        const XK = eK.b.mod(wK, SK) + SK * (eK.b.mod(pK, SK) + SK * eK.b.mod(iK, mK)),
          VK = this.cubes[3 * XK] === wK && this.cubes[3 * XK + 1] === iK && this.cubes[3 * XK + 2] === pK,
          rK = oK.k.TU / 8,
          QK = Math.floor(wK / rK),
          WK = Math.floor(iK / rK),
          UK = Math.floor(pK / rK),
          vK = KK.getChunkVersion(QK, WK, UK);
        if (null === vK) return this.counts[XK] = 0, this.markUnread(XK), !1;
        const sK = eK.b.mod(iK, rK) === rK - 1 ? vK + (null !== (AK = KK.getChunkVersion(QK, WK + 1, UK)) && void 0 !== AK ? AK : 0) : vK;
        if (VK && (this.versions[XK] === sK || aK - this.readAt[XK] < 5e3)) return !1;
        this.cubes[3 * XK] = wK, this.cubes[3 * XK + 1] = iK, this.cubes[3 * XK + 2] = pK, this.versions[XK] = sK, this.readAt[XK] = aK;
        const jK = 8 * wK,
          tK = 8 * iK,
          RK = 8 * pK,
          {
            ids: cK,
            heights: PK,
            tops: uK
          } = this;
        KK.readColumnTops(jK, RK, jK + 8, RK + 8, tK, tK + 8, EK, cK, PK);
        let YK = 0;
        for (let qK = 0; qK < zK; qK++) {
          let wK = -1;
          if (0 !== cK[qK]) {
            const iK = jK + qK % 8,
              pK = PK[qK],
              aK = RK + Math.floor(qK / 8);
            KK.isBlockInLoadedChunk(iK, pK + 1, aK) && 0 === KK.getBlockId(iK, pK + 1, aK) && (wK = pK - tK, YK++)
          }
          uK[XK * zK + qK] = wK
        }
        return this.counts[XK] = YK, !0
      }
      markUnread(KK) {
        this.versions[KK] = -1, this.readAt[KK] = -1 / 0
      }
      slotSq(KK) {
        return this.cubeSq(this.cubes[3 * KK], this.cubes[3 * KK + 1], this.cubes[3 * KK + 2])
      }
      cubeSq(KK, wK, iK) {
        const {
          ear: pK
        } = this;
        return GK(pK, eK.b.clamp(pK[0], 8 * KK + .5, 8 * (KK + 1) - .5), eK.b.clamp(pK[1], 8 * wK + 1, 8 * (wK + 1)), eK.b.clamp(pK[2], 8 * iK + .5, 8 * (iK + 1) - .5))
      }
    }
    var lK = iK(14391);
    const nK = [.5, .75],
      BK = [.9, 1.1],
      Kw = oK.k.Pj * oK.k.playerEyeToHeightRatio;
    class ww {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pw;
        this.localPlayerId = KK, this.ambientLoops = wK, this.loops = [null, null], this.levels = [0, 0], this.quietAt = [1 / 0, 1 / 0], this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.far = new kK(this.ear), this.nearest = [0, 0, 0], this.nearestSq = ZK, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.found = {
          cell: [0, 0, 0],
          id: 0
        }, this.popAt = [0, 0, 0], this.popSettings = {
          ki: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0
      }
      readAhead(KK, wK) {
        this.loopsOn && this.far.step(KK, wK)
      }
      beginSweep(KK) {
        Vw(this.ear, KK[0], KK[1] + Kw, KK[2]), this.far.beginSweep(), this.nearestSq = ZK, this.loopsOn = this.ambientLoops()
      }
      offer(KK, wK, iK, pK) {
        if (!this.loopsOn) return;
        const aK = GK(this.ear, KK + .5, wK + 1, iK + .5);
        aK < this.nearestSq && (this.nearestSq = aK, Vw(this.nearestCell, KK, wK, iK), Xw(this.nearest, this.nearestCell), this.nearestId = pK)
      }
      endSweep(KK, wK, iK, pK) {
        const aK = this.loopsOn ? this.far.nearest(KK, this.nearestSq, this.ear, 0, this.found) : this.nearestSq;
        aK < this.nearestSq && (this.nearestSq = aK, Aw(this.nearestCell, this.found.cell), Xw(this.nearest, this.nearestCell), this.nearestId = this.found.id);
        const AK = this.nearestSq < ZK;
        if (!this.loopsOn || !AK && !pK) return this.quieten(0), void this.quieten(1);
        AK || (Vw(this.nearest, this.ear[0], this.ear[1] - Kw, this.ear[2]), this.nearestId = -1), this.loops[1] && aw(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < aw(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), this.quietAt.reverse(), Aw(this.secondCell, this.firstCell), this.secondId = this.firstId, Aw(this.second, this.placed[1])), this.place(KK, 0, this.nearest, pK ? .5 : 0), Aw(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(KK, wK, iK) ? this.place(KK, 1, this.second) : this.quieten(1)
      }
      pop(KK, wK) {
        var iK;
        if (aw(wK[0], wK[1], wK[2], this.ear) > 36) return;
        const pK = (0, lK.f)("lavaPop");
        pK && (Aw(this.popAt, wK), null === (iK = KK.playSound(this.localPlayerId, pK, rw(nK), rw(BK), this.popSettings)) || void 0 === iK || iK.setPannerAttr(iw))
      }
      loopAt(KK) {
        return this.loops[KK] ? this.placed[KK] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.far.reset()
      }
      pickSecond(KK, wK, iK) {
        let {
          xs: pK,
          ys: aK,
          zs: AK,
          blockIds: XK
        } = wK, VK = -1, rK = ZK;
        for (let cK = 0; cK < iK; cK++) {
          const KK = pK[cK] + .5,
            wK = aK[cK] + 1,
            iK = AK[cK] + .5;
          if (aw(KK, wK, iK, this.nearest) < 25) continue;
          const XK = GK(this.ear, KK, wK, iK);
          XK < rK && (rK = XK, VK = cK)
        }
        const QK = this.far.nearest(KK, rK, this.nearest, 5, this.found),
          WK = QK < rK;
        rK = QK;
        const [UK, vK, sK] = this.secondCell, [jK, tK, RK] = this.second;
        if (this.loops[1] && KK.getBlockId(UK, vK, sK) === this.secondId && 0 === KK.getBlockId(UK, vK + 1, sK) && aw(jK, tK, RK, this.nearest) >= 25 && Math.sqrt(GK(this.ear, jK, tK, RK)) < Math.min(FK, Math.sqrt(rK) + 2)) return !0;
        if (WK) Aw(this.secondCell, this.found.cell), this.secondId = this.found.id;
        else {
          if (!(VK >= 0)) return !1;
          Vw(this.secondCell, pK[VK], aK[VK], AK[VK]), this.secondId = XK[VK]
        }
        return Xw(this.second, this.secondCell), !0
      }
      place(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const aK = Math.sqrt(GK(this.ear, iK[0], iK[1], iK[2])),
          AK = Math.max(pK, .5 * Math.max(0, 1 - aK / FK) ** 1.5);
        Aw(this.placed[wK], iK), this.quietAt[wK] = 1 / 0;
        let XK = this.loops[wK];
        var VK;
        (XK || (XK = this.loops[wK] = KK.playSound(this.localPlayerId, "lavaNear", 0, 1, void 0, !0), this.levels[wK] = 0), Math.abs(AK - this.levels[wK]) > .002) && (this.levels[wK] = AK, null === (VK = XK) || void 0 === VK || VK.fadeRelativeVolume(AK, 550))
      }
      quieten(KK) {
        const wK = this.loops[KK];
        if (!wK) return;
        const iK = performance.now();
        this.quietAt[KK] === 1 / 0 ? (this.quietAt[KK] = iK, this.levels[KK] = 0, wK.fadeRelativeVolume(0, 550)) : iK - this.quietAt[KK] >= 550 && this.stopLoop(KK)
      }
      stopLoop(KK) {
        var wK;
        null === (wK = this.loops[KK]) || void 0 === wK || wK.stop(), this.loops[KK] = null, this.levels[KK] = 0, this.quietAt[KK] = 1 / 0
      }
    }
    const iw = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function pw() {
      return !0
    }

    function aw(KK, wK, iK, pK) {
      return (KK - pK[0]) ** 2 + (wK - pK[1]) ** 2 + (iK - pK[2]) ** 2
    }

    function Aw(KK, wK) {
      KK[0] = wK[0], KK[1] = wK[1], KK[2] = wK[2]
    }

    function Xw(KK, wK) {
      Vw(KK, wK[0] + .5, wK[1] + 1, wK[2] + .5)
    }

    function Vw(KK, wK, iK, pK) {
      KK[0] = wK, KK[1] = iK, KK[2] = pK
    }

    function rw(KK) {
      let [wK, iK] = KK;
      return wK + Math.random() * (iK - wK)
    }
    const Qw = 17,
      Ww = Math.ceil(4.25),
      Uw = 64,
      vw = 6 - .3 * Math.SQRT2,
      sw = {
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
        blendMode: aK.d.Add,
        soft: !1
      },
      jw = {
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
        blendMode: aK.d.Add,
        soft: !1
      },
      tw = {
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
        blendMode: aK.d.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Rw = {
        ...tw,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Pw = [.45, 0, .45],
      uw = [.04, 0, .04],
      Yw = [.08, 0, .08],
      qw = [.35, 0, .35];

    function gw(KK, wK) {
      return Math.ceil((wK * KK.life[1] + 1) * KK.count)
    }
    const Iw = gw(sw, 4),
      Lw = gw(jw, .5),
      Hw = gw(tw, .5),
      hw = gw(Rw, .6);

    function Nw(KK, wK, iK, pK, aK, AK, XK) {
      KK.xs[wK] = iK, KK.ys[wK] = pK, KK.zs[wK] = aK, KK.blockIds[wK] = AK, KK.surfaceYs[wK] = XK
    }

    function bw() {
      return {
        xs: new Int32Array(Uw),
        ys: new Int32Array(Uw),
        zs: new Int32Array(Uw),
        blockIds: new Uint16Array(Uw),
        surfaceYs: new Float32Array(Uw)
      }
    }
    class Cw {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = KK, this.sounds = wK, this.lava = EK, this.fluidColumn = vK(), this.embers = new jK.f(sw, Iw, Pw), this.pops = new jK.f(jw, Lw, uw), this.popSmoke = new jK.f(tw, Hw, Yw), this.smoke = new jK.f(Rw, hw, qw), this.drips = new MK(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = bw(), this.count = 0, this.next = bw(), this.seen = 0, this.nearLive = bw(), this.nearCount = 0, this.nearNext = bw(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Ww * Qw), this.heights = new Int32Array(Ww * Qw), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new RK, this.eye = wK ? new fK(KK, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(KK, wK) {
        this.frame++;
        const iK = KK.particlesEnabled();
        if (!iK && !this.sounds) return void this.reset(KK);
        const pK = this.eye;
        pK && (this.lavaNear || pK.busy) && pK.update(KK, performance.now()) && (this.lastSweepMs = -1 / 0);
        const aK = iK && this.drawsParticles;
        if (this.dripping && !aK && this.drips.reset(), this.dripping = aK, this.band < 4) {
          var AK;
          if (this.sweepBand(KK), wK >= 50) null === (AK = this.sounds) || void 0 === AK || AK.readAhead(KK, performance.now())
        } else {
          const wK = performance.now();
          if (wK - this.lastSweepMs >= 500) {
            const iK = KK.getPositionView(this.localPlayerId);
            if (!iK) return void this.reset(KK);
            this.lastSweepMs = wK, this.startSweep(iK), this.sweepBand(KK)
          } else {
            var XK;
            null === (XK = this.sounds) || void 0 === XK || XK.readAhead(KK, wK)
          }
        }
        const VK = Math.min(wK, 250) / 1e3;
        this.emit(KK, VK, iK), aK && this.drips.update(KK, VK, this.frame)
      }
      dispose(KK) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(KK)
      }
      reset(KK) {
        var wK, iK;
        this.lights.clear(KK), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (wK = this.eye) || void 0 === wK || wK.reset(KK), null === (iK = this.sounds) || void 0 === iK || iK.stop()
      }
      startSweep(KK) {
        var wK;
        this.x0 = Math.floor(KK[0]) - 8, this.y0 = Math.floor(KK[1]) - 5, this.z0 = Math.floor(KK[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = KK[0], this.ear[1] = KK[1] + Kw, this.ear[2] = KK[2], this.feetY = KK[1], this.band = 0, this.lights.EU(this.x0, this.y0, this.z0, Qw, 9), this.drips.beginSweep(), null === (wK = this.sounds) || void 0 === wK || wK.beginSweep(KK)
      }
      sweepBand(KK) {
        const {
          ids: wK,
          heights: iK,
          next: pK,
          nearNext: aK,
          ear: AK,
          x0: XK,
          y0: VK
        } = this, rK = this.z0 + this.band * Ww, QK = Math.min(rK + Ww, this.z0 + Qw), WK = (QK - rK) * Qw;
        KK.readColumnTops(XK, rK, XK + Qw, QK, VK, VK + 9, this.lava, wK, iK);
        const UK = KK.drawsLoweredFluidTops();
        for (let RK = 0; RK < WK; RK++) {
          var vK;
          const QK = wK[RK];
          if (0 === QK) continue;
          this.lavaSeen = !0;
          const WK = XK + RK % Qw,
            sK = iK[RK],
            jK = rK + Math.floor(RK / Qw);
          if (this.lights.add(WK, VK, sK, jK), this.dripping && this.drips.consider(KK, WK, sK, jK), !KK.isBlockInLoadedChunk(WK, sK + 1, jK) || 0 !== KK.getBlockId(WK, sK + 1, jK)) continue;
          null === (vK = this.sounds) || void 0 === vK || vK.offer(WK, sK, jK, QK), this.seen++;
          const tK = this.seen <= Uw ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            cK = sK + 1 - (UK ? (15 & this.fluidColumn[QK]) / 16 : 0);
          tK < Uw && Nw(pK, tK, WK, sK, jK, QK, cK);
          const PK = WK + .5 - AK[0],
            uK = jK + .5 - AK[2],
            YK = Math.max(Math.abs(cK - AK[1]), Math.abs(cK - this.feetY));
          if (PK * PK + YK * YK + uK * uK <= vw * vw) {
            this.nearSeen++;
            const KK = this.nearSeen <= Uw ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            KK < Uw && Nw(aK, KK, WK, sK, jK, QK, cK)
          }
        }
        var sK, jK, tK;
        (this.band++, 4 === this.band) && (this.lights.finish(KK), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, Uw), this.next = this.live, this.live = pK, this.nearCount = Math.min(this.nearSeen, Uw), this.nearNext = this.nearLive, this.nearLive = aK, this.drips.endSweep(), null === (sK = this.sounds) || void 0 === sK || sK.endSweep(KK, pK, this.count, null !== (jK = null === (tK = this.eye) || void 0 === tK ? void 0 : tK.isInside) && void 0 !== jK && jK))
      }
      emit(KK, wK, iK) {
        const pK = this.count;
        if (0 === pK) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var aK;
        (this.emberBudget = Dw(this.emberBudget, pK, 3, 4, wK), this.popBudget = Dw(this.popBudget, this.nearCount, 14, .5, wK), this.smokeBudget = Dw(this.smokeBudget, pK, 6, .6, wK), iK && this.emberBudget >= 1 && this.pickCell(KK, this.live, pK, 0) && this.embers.emit(KK, this.centre, this.frame) && this.emberBudget--, iK && this.smokeBudget >= 1 && this.pickCell(KK, this.live, pK, 0) && this.smoke.emit(KK, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(KK, this.nearLive, this.nearCount, .3) && (!iK || this.pops.emit(KK, this.centre, this.frame))) && (iK && this.popSmoke.emit(KK, this.centre, this.frame), null === (aK = this.sounds) || void 0 === aK || aK.pop(KK, this.centre), this.popBudget--)
      }
      pickCell(KK, wK, iK, pK) {
        const aK = Math.floor(Math.random() * iK),
          AK = wK.xs[aK],
          XK = wK.ys[aK],
          VK = wK.zs[aK];
        if (KK.getBlockId(AK, XK, VK) !== wK.blockIds[aK] || 0 !== KK.getBlockId(AK, XK + 1, VK)) return !1;
        const rK = this.centre;
        return rK[0] = AK + .5 + pK * (2 * Math.random() - 1), rK[1] = wK.surfaceYs[aK], rK[2] = VK + .5 + pK * (2 * Math.random() - 1), !0
      }
    }

    function Dw(KK, wK, iK, pK, aK) {
      return Math.min(KK + Math.min(wK / iK, pK) * aK, 2)
    }

    function Jw(KK, wK) {
      let iK;
      const aK = new Cw(KK, new ww(KK, wK));
      return {
        onCreate(KK) {
          iK = KK, (0, pK.e)() && aK.drawNoParticles()
        },
        onAfterRender(KK) {
          aK.onAfterRender(iK, KK)
        },
        onClose() {
          aK.dispose(iK)
        }
      }
    }
  },
  66010: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => pK,
      f: () => VK,
      j: () => aK
    });
    const pK = 1 / .6;

    function aK(KK, wK, iK) {
      return {
        at: KK,
        colours: [wK, iK],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const AK = {
      kind: "smokePuff"
    };

    function XK(KK) {
      const [
        [wK, iK, pK],
        [aK, AK, XK]
      ] = KK.colours, [VK, rK] = "number" === typeof KK.alpha ? [KK.alpha, KK.alpha] : KK.alpha, QK = {
        minColor: [wK, iK, pK, VK],
        maxColor: [aK, AK, XK, rK]
      }, WK = [{
        timeFraction: 0,
        ...QK
      }];
      return KK.hold && WK.push({
        timeFraction: KK.hold,
        ...QK
      }), WK.push({
        timeFraction: 1,
        minColor: [wK, iK, pK, 0],
        maxColor: [aK, AK, XK, 0]
      }), WK
    }
    class VK {
      constructor(KK, wK, iK) {
        this.style = KK, this.capacity = wK, this.half = iK, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(KK, wK, iK) {
        var pK;
        let aK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (iK === this.lastFrame) return !1;
        if (this.lastFrame = iK, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const AK = null !== (pK = this.particles) && void 0 !== pK ? pK : this.make(KK, wK, iK);
        return AK && (AK.moveTo(wK, this.half), AK.emit(aK)), !0
      }
      make(KK, wK, iK) {
        if (iK - this.failedFrame < this.retryFrames && iK >= this.failedFrame) return null;
        const aK = KK.createParticles(function(KK, wK) {
          var iK, aK;
          return {
            texture: null !== (iK = KK.texture) && void 0 !== iK ? iK : KK.soft ? AK : "square_particle",
            capacity: wK,
            minLifeTime: KK.life[0] / pK,
            maxLifeTime: KK.life[1] / pK,
            minEmitPower: KK.power[0] * pK,
            maxEmitPower: KK.power[1] * pK,
            minSize: KK.size[0],
            maxSize: KK.size[1],
            emitRate: 0,
            gravity: [0, KK.lift * pK * pK, 0],
            dir1: [-KK.spread, 1, -KK.spread],
            dir2: [KK.spread, 1, KK.spread],
            colorGradients: KK.ramp ? (aK = KK.ramp, aK.map((KK => {
              let {
                at: wK,
                colours: [
                  [iK, pK, aK],
                  [AK, XK, VK]
                ],
                alpha: rK
              } = KK;
              return {
                timeFraction: wK,
                minColor: [iK, pK, aK, rK],
                maxColor: [AK, XK, VK, rK]
              }
            }))) : XK(KK),
            blendMode: KK.blendMode,
            shrinkFrom: KK.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: wK,
          half: this.half
        });
        return aK.isLive() ? (this.retryFrames = 0, this.particles = aK, aK) : (aK.dispose(), this.failedFrame = iK, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var KK;
        null === (KK = this.particles) || void 0 === KK || KK.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44671: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => XK
    });
    var pK = iK(905),
      aK = iK(96);
    const AK = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function XK() {
      return "undefined" !== typeof window && (KK = (0, aK.isMobile)(), wK = (0, pK.c)(), KK && null !== wK && AK.has(wK));
      var KK, wK
    }
  },
  66025: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => rK,
      e: () => VK
    });
    var pK = iK(10591),
      aK = iK(10649),
      AK = iK(10655);
    const XK = aK.n.map((KK => {
      let {
        dx: wK,
        dz: iK
      } = KK;
      return [wK, 0, iK]
    }));

    function VK(KK) {
      const wK = pK.k[KK];
      return !!wK && KK !== pK.d && !wK.model && !wK.hv && !1 !== wK.solid && !wK.Qm
    }
    class rK {
      constructor(KK) {
        this.model = KK, this.reshapeOffsets = [...XK, [0, -1, 0]]
      }
      handles(KK) {
        const wK = pK.k[KK];
        return (null === wK || void 0 === wK ? void 0 : wK.model) === this.model && void 0 !== wK.attachedTop
      }
      affects(KK) {
        return this.handles(KK) || VK(KK) || (0, AK.s)(pK.k[KK])
      }
      shape(KK, wK, iK, XK, rK) {
        let QK = this.handles(KK(wK, iK + 1, XK)) ? aK.l : 0;
        return aK.n.forEach(((rK, WK) => {
          let {
            dx: UK,
            dz: vK
          } = rK;
          const sK = KK(wK + UK, iK, XK + vK);
          (this.handles(sK) || VK(sK) || function(KK, wK) {
            const iK = pK.k[KK];
            return (0, AK.s)(iK) && (0, AK.m)(iK.meta.rot) === (0 !== aK.n[wK].dx)
          }(sK, WK)) && (QK |= 1 << WK)
        })), (0, pK.n)((0, aK.m)(pK.k[rK].meta.rootName, QK))
      }
    }
  },
  8694: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => aK,
      g: () => pK,
      k: () => AK,
      m: () => rK,
      q: () => XK
    });
    const pK = ["sine", "triangle", "square", "sawtooth"],
      aK = 55,
      AK = {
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

    function XK(KK) {
      return "string" !== typeof KK ? KK : Object.hasOwn(AK, KK) ? AK[KK] : null
    }

    function VK(KK, wK, iK) {
      return Math.min(iK, Math.max(wK, KK))
    }

    function rK(KK) {
      const wK = VK(KK.durationMs, 10, 500),
        iK = VK(KK.attackMs, 0, wK),
        {
          intonation: aK
        } = KK;
      return {
        waveform: pK.includes(KK.waveform) ? KK.waveform : "sine",
        pitchHz: VK(KK.pitchHz, 20, 4e3),
        glideSemitones: VK(KK.glideSemitones, -24, 24),
        durationMs: wK,
        attackMs: iK,
        releaseMs: VK(KK.releaseMs, 0, wK - iK),
        lowpassHz: null === KK.lowpassHz ? null : VK(KK.lowpassHz, 20, 2e4),
        volume: VK(KK.volume, 0, 2),
        intonation: {
          variationSemitones: VK(aK.variationSemitones, 0, 6),
          declineSemitones: VK(aK.declineSemitones, 0, 12),
          questionRiseSemitones: VK(aK.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: VK(aK.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: VK(KK.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);