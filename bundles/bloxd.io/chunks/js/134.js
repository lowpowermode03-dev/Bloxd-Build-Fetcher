export const id = 134;
export const ids = [134];
export const modules = {
  8721: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => YU,
      d: () => uU
    });
    var EU = aU(8728),
      cU = aU(467);
    const XU = 120,
      dU = 260,
      HU = 1.15,
      sU = 1.2,
      hU = 2,
      DU = 1.08,
      vU = .8,
      AU = .95,
      nU = 8,
      MU = "[\"')\\]\u300d\u300f\uff09]*",
      KU = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${MU}$`),
      VU = new RegExp(`[?\uff1f]${MU}$`),
      bU = new RegExp(`[!\uff01]${MU}$`),
      CU = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      rU = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      TU = new RegExp(`[${rU}]`),
      fU = new RegExp(`[${rU}]|[^${rU}]+`, "g"),
      WU = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function qU(UU) {
      let pU = 2166136261;
      for (let aU = 0; aU < UU.length; aU++) pU ^= UU.charCodeAt(aU), pU = Math.imul(pU, 16777619);
      return (pU >>> 0) / 4294967295 * 2 - 1
    }

    function lU(UU) {
      var pU;
      if (TU.test(UU)) return 1;
      const aU = UU.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        EU = aU.replace(/[^0-9]/g, "");
      if (EU.length > 0 && !/\p{L}/u.test(aU)) return Math.min(EU.length, 4);
      const cU = null !== (pU = aU.match(WU)) && void 0 !== pU ? pU : [];
      if (0 === cU.length) {
        var XU, dU;
        const UU = null !== (XU = null === (dU = aU.match(/\p{L}/gu)) || void 0 === dU ? void 0 : dU.length) && void 0 !== XU ? XU : 0;
        return 0 === UU ? 0 : Math.min(Math.max(1, Math.round(UU / 2.5)), nU)
      }
      const HU = aU.replace(/[^\p{L}]/gu, ""),
        sU = cU.length > 1 && "e" === cU.at(-1) && HU.endsWith("e") && !HU.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(UU.replace(/[^\p{L}]/gu, ""));
      return Math.min(cU.length - (sU ? 1 : 0), nU)
    }

    function RU(UU) {
      return UU.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function FU(UU) {
      const pU = UU.replace(/[^\p{L}]/gu, "");
      return pU.length >= 2 && pU === pU.toUpperCase() && pU !== pU.toLowerCase()
    }

    function PU(UU) {
      const pU = [];
      for (const EU of (0, cU.Fc)(UU))
        if ("string" === typeof EU)
          for (const UU of EU.split(/(\s+)/)) {
            if ("" === UU) continue;
            if (/^\s+$/.test(UU)) {
              pU.push({
                kind: "space",
                text: UU
              });
              continue
            }
            if (!TU.test(UU)) {
              pU.push({
                kind: "word",
                text: UU,
                delayMs: 0
              });
              continue
            }
            let EU = !0;
            for (const cU of null !== (aU = UU.match(fU)) && void 0 !== aU ? aU : []) {
              var aU;
              const UU = pU.at(-1);
              EU || "word" !== (null === UU || void 0 === UU ? void 0 : UU.kind) || TU.test(cU) || /[\p{L}\p{N}]/u.test(cU) ? (EU || pU.push({
                kind: "space",
                text: "\u200b"
              }), pU.push({
                kind: "word",
                text: cU,
                delayMs: 0
              }), EU = !1) : UU.text += cU
            }
          } else pU.push({
            kind: "icon",
            text: EU.icon,
            delayMs: 0
          });
      return pU
    }

    function IU(UU, pU) {
      var aU;
      const cU = pU && (0, EU.k)(pU),
        nU = null !== (aU = null === cU || void 0 === cU ? void 0 : cU.syllableMs) && void 0 !== aU ? aU : EU.e,
        MU = PU(UU),
        rU = [];
      let TU = [];
      for (const EU of MU) "space" !== EU.kind && (TU.push(EU), KU.test(EU.text) && (rU.push(TU), TU = []));
      rU.push(TU);
      const fU = [];
      let WU = 0;
      for (const EU of rU) {
        var IU, ZU;
        const UU = null !== (IU = null === (ZU = EU.at(-1)) || void 0 === ZU ? void 0 : ZU.text) && void 0 !== IU ? IU : "",
          pU = VU.test(UU),
          aU = bU.test(UU),
          MU = EU.map((UU => "word" === UU.kind ? lU(UU.text) : 1)),
          rU = MU.findLastIndex((UU => UU > 0));
        for (const [VU, bU] of EU.entries()) {
          const UU = "word" === bU.kind,
            EU = MU[VU];
          bU.delayMs = WU;
          for (let XU = 0; cU && XU < EU; XU++) {
            const {
              intonation: dU
            } = cU;
            let MU = rU > 0 ? -dU.declineSemitones * (VU / rU) : 0;
            MU += qU(`${RU(bU.text)}|${XU}`) * dU.variationSemitones;
            const KU = Math.min(1, dU.variationSemitones);
            let CU = cU.glideSemitones,
              TU = 1;
            aU && (MU += dU.exclaimLiftSemitones, TU *= HU), pU && VU === rU && (MU += dU.questionRiseSemitones * (EU > 1 ? .5 + .5 * XU / (EU - 1) : 1), XU === EU - 1 && (CU = Math.abs(CU) + dU.questionRiseSemitones / 2)), UU && FU(bU.text) && (MU += hU * KU, TU *= sU), EU > 1 && 0 === XU && (MU += vU * KU, TU *= DU), fU.push({
              atMs: WU + XU * nU,
              semitones: MU,
              glideSemitones: CU,
              durationMs: XU < EU - 1 ? Math.min(cU.durationMs, nU * AU) : cU.durationMs,
              level: TU
            })
          }
          WU += EU * nU + (KU.test(bU.text) ? dU : CU.test(bU.text) ? XU : 0)
        }
      }
      return {
        pieces: MU.map((UU => "space" === UU.kind ? UU : "icon" === UU.kind ? {
          kind: "icon",
          icon: UU.text,
          delayMs: UU.delayMs
        } : {
          kind: "word",
          text: UU.text,
          delayMs: UU.delayMs
        })),
        blips: fU
      }
    }
    var ZU = aU(1609),
      xU = aU(1628),
      zU = aU(2766);

    function BU(UU) {
      if ("string" === typeof UU) return UU;
      const pU = xU.f.get().getCurrentLanguageCode();
      return (0, ZU.A)(pU, UU.translationKey, (0, ZU.w)(UU.params, zU.c.shown))
    }

    function uU(UU) {
      const pU = void 0 === UU.voice ? null : (0, EU.m)(UU.voice),
        aU = pU && (0, EU.k)(pU);
      return {
        plan: IU(BU(UU.line), aU),
        synth: aU
      }
    }

    function YU(UU) {
      const pU = [];
      let aU = [];
      for (const [cU, XU] of UU.entries()) {
        var EU;
        "space" === XU.kind && (" " !== XU.text || "icon" !== (null === (EU = UU[cU + 1]) || void 0 === EU ? void 0 : EU.kind)) ? (aU.length > 0 && pU.push(aU), pU.push([XU]), aU = []) : aU.push(XU)
      }
      return aU.length > 0 && pU.push(aU), pU
    }
  },
  66581: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => Bp
    });
    var EU = aU(45175),
      cU = aU(4816),
      XU = aU(10706),
      dU = aU(10610);
    const HU = XU.o.map((UU => {
        const pU = (0, XU.j)(UU.source, UU.reach).map((UU => dU.l[UU].id)),
          aU = "water" === UU.family;
        return Object.freeze({
          name: UU.kind,
          family: UU.family,
          reach: UU.reach,
          stepTicks: aU ? 5 : 10,
          slopeDistance: aU ? 4 : 2,
          sourceId: dU.l[UU.source].id,
          fallingId: dU.l[(0, XU.h)(UU.source)].id,
          flowingIds: Object.freeze(pU),
          makesSources: "placedWater" === UU.kind,
          stillId: dU.l[UU.still].id
        })
      })),
      sU = new Map;
    for (const Yp of HU) sU.set(Yp.sourceId, Object.freeze({
      kind: Yp,
      state: "source",
      distance: 0
    })), sU.set(Yp.fallingId, Object.freeze({
      kind: Yp,
      state: "falling",
      distance: 0
    })), Yp.flowingIds.forEach(((UU, pU) => {
      sU.set(UU, Object.freeze({
        kind: Yp,
        state: "flowing",
        distance: pU + 1
      }))
    }));
    const hU = new Uint8Array(65536);
    for (const [Yp, Np] of sU) hU[Yp] = "source" === Np.state ? 1 : 2;
    const DU = new Map;
    for (const Yp of HU) DU.set(Yp.stillId, Yp.family);
    dU.l.Obsidian.id, dU.l["Messy Stone"].id;

    function vU(UU, pU) {
      return pU && "water" === UU ? 2 : 0
    }

    function AU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nU() + 1,
        pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XU.e,
        aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XU.b;
      const EU = new Uint8Array(UU);
      for (const XU of HU) {
        const dU = ("water" === XU.family ? 1 : 2) << 4,
          HU = pU && "water" === XU.family ? 128 : 0,
          hU = dU | HU | vU(XU.family, pU);
        for (const pU of [XU.stillId, XU.sourceId]) pU < UU && (EU[pU] = hU);
        for (const pU of [XU.fallingId, ...XU.flowingIds]) pU < UU && (EU[pU] = aU ? dU | HU | 64 | ("flowing" !== (cU = sU.get(pU)).state ? 0 : 2 + Math.round(12 * cU.distance / cU.kind.reach)) : hU)
      }
      var cU;
      return EU
    }

    function nU() {
      let UU = 0;
      for (const pU of HU) UU = Math.max(UU, pU.stillId, pU.sourceId, pU.fallingId, ...pU.flowingIds);
      return UU
    }
    var MU = aU(66559),
      KU = aU(46353);
    class VU {
      constructor() {
        this.bounds = new Int32Array(6 * KU.e), this.next = new Float64Array(4 * KU.e), this.sent = new Float64Array(4 * KU.e), this.Kx = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      nA(UU, pU, aU, EU, cU) {
        this.midX = UU + EU / 2, this.midY = pU + cU / 2, this.midZ = aU + EU / 2;
        const XU = this.bounds;
        for (let dU = 0; dU < XU.length; dU += 6) XU[dU] = XU[dU + 1] = XU[dU + 2] = 2147483647, XU[dU + 3] = XU[dU + 4] = XU[dU + 5] = -2147483648
      }
      add(UU, pU, aU, EU) {
        const cU = (UU >= this.midX ? 1 : 0) | (aU >= this.midY ? 2 : 0) | (EU >= this.midZ ? 4 : 0),
          XU = this.bounds,
          dU = 6 * cU;
        XU[dU] = Math.min(XU[dU], UU), XU[dU + 1] = Math.min(XU[dU + 1], pU), XU[dU + 2] = Math.min(XU[dU + 2], EU), XU[dU + 3] = Math.max(XU[dU + 3], UU), XU[dU + 4] = Math.max(XU[dU + 4], aU), XU[dU + 5] = Math.max(XU[dU + 5], EU)
      }
      finish(UU) {
        const pU = this.bounds,
          aU = this.next;
        aU.fill(0);
        let EU = 0;
        for (let cU = 0; cU < pU.length; cU += 6) {
          if (pU[cU] > pU[cU + 3]) continue;
          const UU = pU[cU + 3] + 1 - pU[cU],
            XU = pU[cU + 4] + 1 - pU[cU + 1],
            dU = pU[cU + 5] + 1 - pU[cU + 2],
            HU = 4 * EU;
          aU[HU] = pU[cU] + UU / 2, aU[HU + 1] = pU[cU + 1] + XU / 2, aU[HU + 2] = pU[cU + 2] + dU / 2, aU[HU + 3] = Math.sqrt(UU * UU + XU * XU + dU * dU) / 2 + 8, EU++
        }
        this.send(UU, EU)
      }
      clear(UU) {
        this.next.fill(0), this.send(UU, 0)
      }
      send(UU, pU) {
        const {
          next: aU,
          sent: EU
        } = this;
        let cU = pU === this.Kx;
        for (let XU = 0; cU && XU < aU.length; XU++) cU = aU[XU] === EU[XU];
        cU || (EU.set(aU), this.Kx = pU, UU.setLavaLights(EU, pU))
      }
    }
    var bU = aU(66590);
    const CU = 16,
      rU = Math.sqrt(16 / 24),
      TU = .05,
      fU = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      WU = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: cU.e.Standard,
        soft: !1
      },
      qU = {
        colours: fU,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...WU,
        hold: .95
      },
      lU = {
        ...qU,
        life: [rU, rU],
        lift: -24,
        hold: .7
      };

    function RU(UU) {
      return Math.sqrt(2 * (UU / 4 - TU) / 24)
    }

    function FU(UU) {
      if (0 === UU) return lU;
      const pU = RU(UU) + .05;
      return {
        ...lU,
        life: [pU, pU],
        hold: .9
      }
    }

    function PU(UU) {
      const pU = dU.l[UU];
      return 0 !== UU && !pU.model && !pU.YA && !pU.transTex
    }
    const IU = [(0, MU.h)(0, ...fU), (0, MU.h)(.35, [228, 92, 24], [220, 84, 22]), (0, MU.h)(.85, [206, 70, 18], [198, 64, 16]), (0, MU.h)(1, [196, 62, 16], [188, 56, 14])],
      ZU = {
        ...WU,
        ramp: IU,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      xU = [0, 0, 0];
    var zU = function(UU) {
      return UU[UU.Free = 0] = "Free", UU[UU.Hanging = 1] = "Hanging", UU[UU.Falling = 2] = "Falling", UU
    }(zU || {});

    function BU() {
      return {
        xs: new Int32Array(CU),
        ys: new Int32Array(CU),
        zs: new Int32Array(CU),
        ceilings: new Uint16Array(CU)
      }
    }
    class uU {
      constructor(UU, pU) {
        this.lava = UU, this.fluidColumn = pU, this.hang = new MU.f(qU, 4, xU), this.land = new MU.f(ZU, 4, xU), this.falls = Array.from({
          length: 33
        }, ((UU, pU) => new MU.f(FU(pU), 4, xU))), this.live = BU(), this.count = 0, this.next = BU(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: zU.Free,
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
      consider(UU, pU, aU, EU) {
        let cU = aU;
        for (; cU > aU - 2 + 1 && this.lava[UU.getBlockId(pU, cU - 1, EU)];) cU--;
        const XU = cU - 1,
          dU = UU.getBlockId(pU, XU, EU);
        if (!(0, bU.g)(dU) || !this.dripsUnder(UU, pU, XU, EU)) return;
        this.seen++;
        const HU = this.seen <= CU ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (HU < CU) {
          const UU = this.next;
          UU.xs[HU] = pU, UU.ys[HU] = XU, UU.zs[HU] = EU, UU.ceilings[HU] = dU
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, CU);
        const UU = this.next;
        this.next = this.live, this.live = UU
      }
      update(UU, pU, aU) {
        this.active > 0 && this.step(UU, pU, aU), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * pU, 1), this.budget >= 1 && this.active < 4 && this.start(UU, aU) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const UU of this.drips) UU.phase = zU.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const UU of this.falls) UU.dispose()
      }
      dripsUnder(UU, pU, aU, EU) {
        return 0 === UU.getBlockId(pU, aU - 1, EU) && UU.isBlockInLoadedChunk(pU, aU - 1, EU)
      }
      start(UU, pU) {
        const aU = Math.floor(Math.random() * this.count),
          EU = this.live,
          cU = EU.xs[aU],
          XU = EU.ys[aU],
          HU = EU.zs[aU];
        if (UU.getBlockId(cU, XU, HU) !== EU.ceilings[aU] || !this.lava[UU.getBlockId(cU, XU + 1, HU)] || !this.dripsUnder(UU, cU, XU, HU)) return !1;
        const sU = this.drips.find((UU => UU.phase === zU.Free)),
          hU = sU.at;
        if (hU[0] = cU + .5 + .35 * (2 * Math.random() - 1), hU[1] = XU - TU, hU[2] = HU + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(UU, hU, pU)) return !1;
        sU.phase = zU.Hanging, sU.timer = 2, sU.drop = 0, sU.speck = !1;
        let DU = 0;
        for (let vU = XU - 2; vU > XU - 1 - 8; vU--) {
          const pU = UU.getBlockId(cU, vU, HU);
          if (0 !== pU) {
            if (dU.l[pU].YA) {
              const aU = !PU(DU) && pU < this.fluidColumn.length && UU.drawsLoweredFluidTops() ? 15 & this.fluidColumn[pU] : 0;
              sU.drop = Math.ceil((16 * (XU - vU - 1) + aU) / 4);
              break
            }
            if (UU.isSolidToPlayerBlockId(pU)) {
              sU.speck = (0, bU.g)(pU), sU.drop = 4 * (XU - vU - (sU.speck ? 1 : 0));
              break
            }
            DU = pU
          } else DU = pU
        }
        return this.active++, !0
      }
      step(UU, pU, aU) {
        for (const EU of this.drips) {
          if (EU.phase === zU.Free) continue;
          if (EU.timer -= pU, EU.timer > 0) continue;
          if (EU.phase === zU.Hanging) {
            this.falls[EU.drop].emit(UU, EU.at, aU) && (EU.phase = zU.Falling, EU.timer = EU.drop ? RU(EU.drop) + .05 : rU);
            continue
          }
          const cU = this.at;
          cU[0] = EU.at[0], cU[1] = EU.at[1] + TU - EU.drop / 4 + .03, cU[2] = EU.at[2], EU.speck && !this.land.emit(UU, cU, aU) || (EU.phase = zU.Free, this.active--)
        }
      }
    }
    class YU {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.marginMs = UU, this.dryMs = pU, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(UU, pU, aU) {
        if (UU === this.in) return !1;
        if (this.in = UU, UU) {
          const UU = aU - this.outSinceMs;
          return this.fresh = Number.isNaN(UU) || UU >= this.dryMs - this.marginMs, this.inSinceMs = aU, !1
        }
        const EU = aU - this.inSinceMs;
        this.outSinceMs = aU;
        const cU = this.marginMs;
        return pU && EU >= 250 - cU && (this.fresh || EU >= 1500 - cU)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class NU {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(UU, pU, aU) {
        return UU ? (this.outSinceMs = -1 / 0, this.redip && aU - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = aU), aU - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = aU), aU - this.outSinceMs >= (pU ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = aU), !1))
      }
      lift(UU) {
        this.reset(), this.redip = !0, this.dryFromMs = UU
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class LU {
      constructor(UU, pU) {
        this.localPlayerId = UU, this.lava = pU, this.hold = new NU, this.surface = new YU(100, 800)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(UU, pU) {
        const aU = this.inLava(UU);
        if (this.surface.update(aU, !0, pU) && this.hold.isIn) return this.hold.lift(pU), UU.setLavaMuffle(!1), !0;
        const EU = !aU && this.hold.isIn && UU.isAlive(this.localPlayerId) && this.bodyInLava(UU);
        return !!this.hold.update(aU, EU, pU) && (UU.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(UU) {
        this.hold.isIn && UU.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(UU) {
        const pU = UU.getCameraPosition(),
          aU = Math.floor(pU[0]),
          EU = Math.floor(pU[1]),
          cU = Math.floor(pU[2]);
        return !!(Number.isFinite(aU) && Number.isFinite(EU) && Number.isFinite(cU)) && (0 !== this.lava[UU.getBlockId(aU, EU, cU)] && UU.isAlive(this.localPlayerId))
      }
      bodyInLava(UU) {
        const pU = UU.getPositionView(this.localPlayerId);
        if (!pU) return !1;
        const aU = Math.floor(pU[0]),
          EU = Math.floor(pU[1]),
          cU = Math.floor(pU[2]);
        return 0 !== this.lava[UU.getBlockId(aU, EU, cU)] || 0 !== this.lava[UU.getBlockId(aU, EU + 1, cU)]
      }
    }
    var GU = aU(153),
      SU = aU(951);
    const iU = 20,
      jU = 400,
      eU = 17 / 7,
      QU = 17 / 3,
      tU = 64,
      JU = Math.ceil(5) + 1,
      yU = Math.ceil(2) + 1,
      kU = JU * yU * JU;

    function oU(UU, pU, aU, EU) {
      const cU = pU - UU[0],
        XU = gU(aU - UU[1]),
        dU = EU - UU[2];
      return cU * cU + XU * XU + dU * dU
    }

    function gU(UU) {
      const pU = Math.abs(UU);
      return pU <= 3 ? pU : 3 + (pU - 3) * (UU > 0 ? QU : eU)
    }
    const mU = new Uint8Array(65536);
    for (const Yp of function(UU) {
        return HU.filter((pU => pU.family === UU)).flatMap((UU => [UU.stillId, UU.sourceId, UU.fallingId, ...UU.flowingIds]))
      }("lava")) mU[Yp] = 1;
    class wU {
      constructor(UU) {
        this.ear = UU, this.cubes = new Int32Array(3 * kU).fill(2147483647), this.versions = new Float64Array(kU).fill(-1), this.readAt = new Float64Array(kU).fill(-1 / 0), this.counts = new Uint8Array(kU), this.tops = new Int8Array(kU * tU).fill(-1), this.ids = new Uint16Array(tU), this.heights = new Int32Array(tU), this.next = kU, this.roundMs = -1 / 0, this.hasReread = !1, this.bestSlot = -1, this.bestColumn = 0, this.bestSq = 0
      }
      beginSweep() {
        this.hasReread = !1
      }
      step(UU, pU) {
        if (this.next === kU) {
          if (pU - this.roundMs < 500) return;
          this.next = 0, this.roundMs = pU
        }
        const {
          ear: aU
        } = this, EU = Math.floor((aU[0] - iU) / 8), cU = Math.floor((aU[1] - 10 - 1) / 8), XU = Math.floor((aU[2] - iU) / 8);
        for (let dU = 0; dU < 12 && this.next < kU; dU++) {
          const aU = this.next++,
            dU = EU + aU % JU,
            HU = XU + Math.floor(aU / JU) % JU,
            sU = cU + Math.floor(aU / (JU * JU));
          if (this.cubeSq(dU, sU, HU) < jU && this.refresh(UU, dU, sU, HU, pU)) return
        }
      }
      nearest(UU, pU, aU, EU, cU) {
        for (let XU = 0; XU < 6; XU++) {
          this.bestSlot = -1, this.bestSq = pU;
          let XU = -1,
            dU = pU;
          for (let UU = 0; UU < kU; UU++) {
            const pU = 0 === this.counts[UU] ? 1 / 0 : this.slotSq(UU);
            pU < dU && (dU = pU, XU = UU)
          }
          if (XU < 0) return pU;
          this.searchCube(XU, aU, EU);
          for (let UU = 0; UU < kU; UU++) UU !== XU && 0 !== this.counts[UU] && this.slotSq(UU) < this.bestSq && this.searchCube(UU, aU, EU);
          const HU = this.bestSlot;
          if (HU < 0) return pU;
          const sU = HU * tU + this.bestColumn,
            hU = 8 * this.cubes[3 * HU] + this.bestColumn % 8,
            DU = 8 * this.cubes[3 * HU + 1] + this.tops[sU],
            vU = 8 * this.cubes[3 * HU + 2] + Math.floor(this.bestColumn / 8);
          if (cU.id = UU.getBlockId(hU, DU, vU), 0 !== mU[cU.id] && 0 === UU.getBlockId(hU, DU + 1, vU)) return cU.cell[0] = hU, cU.cell[1] = DU, cU.cell[2] = vU, this.bestSq;
          this.markUnread(HU), this.hasReread ? (this.tops[sU] = -1, this.counts[HU]--) : (this.hasReread = !0, this.refresh(UU, this.cubes[3 * HU], this.cubes[3 * HU + 1], this.cubes[3 * HU + 2], performance.now()))
        }
        return pU
      }
      reset() {
        this.roundMs !== -1 / 0 && (this.versions.fill(-1), this.readAt.fill(-1 / 0), this.counts.fill(0), this.next = kU, this.roundMs = -1 / 0)
      }
      searchCube(UU, pU, aU) {
        const EU = 8 * this.cubes[3 * UU],
          cU = 8 * this.cubes[3 * UU + 1],
          XU = 8 * this.cubes[3 * UU + 2];
        for (let dU = 0; dU < tU; dU++) {
          const HU = this.tops[UU * tU + dU];
          if (HU < 0) continue;
          const sU = EU + dU % 8,
            hU = cU + HU,
            DU = XU + Math.floor(dU / 8),
            vU = oU(this.ear, sU + .5, hU + 1, DU + .5);
          vU < this.bestSq && (sU + .5 - pU[0]) ** 2 + (hU + 1 - pU[1]) ** 2 + (DU + .5 - pU[2]) ** 2 >= aU * aU && (this.bestSq = vU, this.bestSlot = UU, this.bestColumn = dU)
        }
      }
      refresh(UU, pU, aU, EU, cU) {
        var XU;
        const dU = GU.e.mod(pU, JU) + JU * (GU.e.mod(EU, JU) + JU * GU.e.mod(aU, yU)),
          HU = this.cubes[3 * dU] === pU && this.cubes[3 * dU + 1] === aU && this.cubes[3 * dU + 2] === EU,
          sU = SU.f.vA / 8,
          hU = Math.floor(pU / sU),
          DU = Math.floor(aU / sU),
          vU = Math.floor(EU / sU),
          AU = UU.getChunkVersion(hU, DU, vU);
        if (null === AU) return this.counts[dU] = 0, this.markUnread(dU), !1;
        const nU = GU.e.mod(aU, sU) === sU - 1 ? AU + (null !== (XU = UU.getChunkVersion(hU, DU + 1, vU)) && void 0 !== XU ? XU : 0) : AU;
        if (HU && (this.versions[dU] === nU || cU - this.readAt[dU] < 5e3)) return !1;
        this.cubes[3 * dU] = pU, this.cubes[3 * dU + 1] = aU, this.cubes[3 * dU + 2] = EU, this.versions[dU] = nU, this.readAt[dU] = cU;
        const MU = 8 * pU,
          KU = 8 * aU,
          VU = 8 * EU,
          {
            ids: bU,
            heights: CU,
            tops: rU
          } = this;
        UU.readColumnTops(MU, VU, MU + 8, VU + 8, KU, KU + 8, mU, bU, CU);
        let TU = 0;
        for (let fU = 0; fU < tU; fU++) {
          let pU = -1;
          if (0 !== bU[fU]) {
            const aU = MU + fU % 8,
              EU = CU[fU],
              cU = VU + Math.floor(fU / 8);
            UU.isBlockInLoadedChunk(aU, EU + 1, cU) && 0 === UU.getBlockId(aU, EU + 1, cU) && (pU = EU - KU, TU++)
          }
          rU[dU * tU + fU] = pU
        }
        return this.counts[dU] = TU, !0
      }
      markUnread(UU) {
        this.versions[UU] = -1, this.readAt[UU] = -1 / 0
      }
      slotSq(UU) {
        return this.cubeSq(this.cubes[3 * UU], this.cubes[3 * UU + 1], this.cubes[3 * UU + 2])
      }
      cubeSq(UU, pU, aU) {
        const {
          ear: EU
        } = this;
        return oU(EU, GU.e.clamp(EU[0], 8 * UU + .5, 8 * (UU + 1) - .5), GU.e.clamp(EU[1], 8 * pU + 1, 8 * (pU + 1)), GU.e.clamp(EU[2], 8 * aU + .5, 8 * (aU + 1) - .5))
      }
    }
    var OU = aU(14390);
    const Up = [.5, .75],
      pp = [.9, 1.1],
      ap = SU.f.QM * SU.f.playerEyeToHeightRatio;
    class Ep {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xp;
        this.localPlayerId = UU, this.ambientLoops = pU, this.loops = [null, null], this.levels = [0, 0], this.quietAt = [1 / 0, 1 / 0], this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.far = new wU(this.ear), this.nearest = [0, 0, 0], this.nearestSq = jU, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.found = {
          cell: [0, 0, 0],
          id: 0
        }, this.popAt = [0, 0, 0], this.popSettings = {
          vp: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0
      }
      readAhead(UU, pU) {
        this.loopsOn && this.far.step(UU, pU)
      }
      beginSweep(UU) {
        hp(this.ear, UU[0], UU[1] + ap, UU[2]), this.far.beginSweep(), this.nearestSq = jU, this.loopsOn = this.ambientLoops()
      }
      offer(UU, pU, aU, EU) {
        if (!this.loopsOn) return;
        const cU = oU(this.ear, UU + .5, pU + 1, aU + .5);
        cU < this.nearestSq && (this.nearestSq = cU, hp(this.nearestCell, UU, pU, aU), sp(this.nearest, this.nearestCell), this.nearestId = EU)
      }
      endSweep(UU, pU, aU, EU) {
        const cU = this.loopsOn ? this.far.nearest(UU, this.nearestSq, this.ear, 0, this.found) : this.nearestSq;
        cU < this.nearestSq && (this.nearestSq = cU, Hp(this.nearestCell, this.found.cell), sp(this.nearest, this.nearestCell), this.nearestId = this.found.id);
        const XU = this.nearestSq < jU;
        if (!this.loopsOn || !XU && !EU) return this.quieten(0), void this.quieten(1);
        XU || (hp(this.nearest, this.ear[0], this.ear[1] - ap, this.ear[2]), this.nearestId = -1), this.loops[1] && dp(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < dp(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), this.quietAt.reverse(), Hp(this.secondCell, this.firstCell), this.secondId = this.firstId, Hp(this.second, this.placed[1])), this.place(UU, 0, this.nearest, EU ? .5 : 0), Hp(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(UU, pU, aU) ? this.place(UU, 1, this.second) : this.quieten(1)
      }
      pop(UU, pU) {
        var aU;
        if (dp(pU[0], pU[1], pU[2], this.ear) > 36) return;
        const EU = (0, OU.e)("lavaPop");
        EU && (Hp(this.popAt, pU), null === (aU = UU.playSound(this.localPlayerId, EU, Dp(Up), Dp(pp), this.popSettings)) || void 0 === aU || aU.setPannerAttr(cp))
      }
      loopAt(UU) {
        return this.loops[UU] ? this.placed[UU] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.far.reset()
      }
      pickSecond(UU, pU, aU) {
        let {
          xs: EU,
          ys: cU,
          zs: XU,
          blockIds: dU
        } = pU, HU = -1, sU = jU;
        for (let bU = 0; bU < aU; bU++) {
          const UU = EU[bU] + .5,
            pU = cU[bU] + 1,
            aU = XU[bU] + .5;
          if (dp(UU, pU, aU, this.nearest) < 25) continue;
          const dU = oU(this.ear, UU, pU, aU);
          dU < sU && (sU = dU, HU = bU)
        }
        const hU = this.far.nearest(UU, sU, this.nearest, 5, this.found),
          DU = hU < sU;
        sU = hU;
        const [vU, AU, nU] = this.secondCell, [MU, KU, VU] = this.second;
        if (this.loops[1] && UU.getBlockId(vU, AU, nU) === this.secondId && 0 === UU.getBlockId(vU, AU + 1, nU) && dp(MU, KU, VU, this.nearest) >= 25 && Math.sqrt(oU(this.ear, MU, KU, VU)) < Math.min(iU, Math.sqrt(sU) + 2)) return !0;
        if (DU) Hp(this.secondCell, this.found.cell), this.secondId = this.found.id;
        else {
          if (!(HU >= 0)) return !1;
          hp(this.secondCell, EU[HU], cU[HU], XU[HU]), this.secondId = dU[HU]
        }
        return sp(this.second, this.secondCell), !0
      }
      place(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const cU = Math.sqrt(oU(this.ear, aU[0], aU[1], aU[2])),
          XU = Math.max(EU, .5 * Math.max(0, 1 - cU / iU) ** 1.5);
        Hp(this.placed[pU], aU), this.quietAt[pU] = 1 / 0;
        let dU = this.loops[pU];
        var HU;
        (dU || (dU = this.loops[pU] = UU.playSound(this.localPlayerId, "lavaNear", 0, 1, void 0, !0), this.levels[pU] = 0), Math.abs(XU - this.levels[pU]) > .002) && (this.levels[pU] = XU, null === (HU = dU) || void 0 === HU || HU.fadeRelativeVolume(XU, 550))
      }
      quieten(UU) {
        const pU = this.loops[UU];
        if (!pU) return;
        const aU = performance.now();
        this.quietAt[UU] === 1 / 0 ? (this.quietAt[UU] = aU, this.levels[UU] = 0, pU.fadeRelativeVolume(0, 550)) : aU - this.quietAt[UU] >= 550 && this.stopLoop(UU)
      }
      stopLoop(UU) {
        var pU;
        null === (pU = this.loops[UU]) || void 0 === pU || pU.stop(), this.loops[UU] = null, this.levels[UU] = 0, this.quietAt[UU] = 1 / 0
      }
    }
    const cp = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Xp() {
      return !0
    }

    function dp(UU, pU, aU, EU) {
      return (UU - EU[0]) ** 2 + (pU - EU[1]) ** 2 + (aU - EU[2]) ** 2
    }

    function Hp(UU, pU) {
      UU[0] = pU[0], UU[1] = pU[1], UU[2] = pU[2]
    }

    function sp(UU, pU) {
      hp(UU, pU[0] + .5, pU[1] + 1, pU[2] + .5)
    }

    function hp(UU, pU, aU, EU) {
      UU[0] = pU, UU[1] = aU, UU[2] = EU
    }

    function Dp(UU) {
      let [pU, aU] = UU;
      return pU + Math.random() * (aU - pU)
    }
    const vp = 17,
      Ap = Math.ceil(4.25),
      np = 64,
      Mp = 6 - .3 * Math.SQRT2,
      Kp = {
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
        blendMode: cU.e.Add,
        soft: !1
      },
      Vp = {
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
        blendMode: cU.e.Add,
        soft: !1
      },
      bp = {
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
        blendMode: cU.e.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Cp = {
        ...bp,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      rp = [.45, 0, .45],
      Tp = [.04, 0, .04],
      fp = [.08, 0, .08],
      Wp = [.35, 0, .35];

    function qp(UU, pU) {
      return Math.ceil((pU * UU.life[1] + 1) * UU.count)
    }
    const lp = qp(Kp, 4),
      Rp = qp(Vp, .5),
      Fp = qp(bp, .5),
      Pp = qp(Cp, .6);

    function Ip(UU, pU, aU, EU, cU, XU, dU) {
      UU.xs[pU] = aU, UU.ys[pU] = EU, UU.zs[pU] = cU, UU.blockIds[pU] = XU, UU.surfaceYs[pU] = dU
    }

    function Zp() {
      return {
        xs: new Int32Array(np),
        ys: new Int32Array(np),
        zs: new Int32Array(np),
        blockIds: new Uint16Array(np),
        surfaceYs: new Float32Array(np)
      }
    }
    class xp {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = UU, this.sounds = pU, this.lava = mU, this.fluidColumn = AU(), this.embers = new MU.f(Kp, lp, rp), this.pops = new MU.f(Vp, Rp, Tp), this.popSmoke = new MU.f(bp, Fp, fp), this.smoke = new MU.f(Cp, Pp, Wp), this.drips = new uU(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = Zp(), this.count = 0, this.next = Zp(), this.seen = 0, this.nearLive = Zp(), this.nearCount = 0, this.nearNext = Zp(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Ap * vp), this.heights = new Int32Array(Ap * vp), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new VU, this.eye = pU ? new LU(UU, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(UU, pU) {
        this.frame++;
        const aU = UU.particlesEnabled();
        if (!aU && !this.sounds) return void this.reset(UU);
        const EU = this.eye;
        EU && (this.lavaNear || EU.busy) && EU.update(UU, performance.now()) && (this.lastSweepMs = -1 / 0);
        const cU = aU && this.drawsParticles;
        if (this.dripping && !cU && this.drips.reset(), this.dripping = cU, this.band < 4) {
          var XU;
          if (this.sweepBand(UU), pU >= 50) null === (XU = this.sounds) || void 0 === XU || XU.readAhead(UU, performance.now())
        } else {
          const pU = performance.now();
          if (pU - this.lastSweepMs >= 500) {
            const aU = UU.getPositionView(this.localPlayerId);
            if (!aU) return void this.reset(UU);
            this.lastSweepMs = pU, this.startSweep(aU), this.sweepBand(UU)
          } else {
            var dU;
            null === (dU = this.sounds) || void 0 === dU || dU.readAhead(UU, pU)
          }
        }
        const HU = Math.min(pU, 250) / 1e3;
        this.emit(UU, HU, aU), cU && this.drips.update(UU, HU, this.frame)
      }
      dispose(UU) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(UU)
      }
      reset(UU) {
        var pU, aU;
        this.lights.clear(UU), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (pU = this.eye) || void 0 === pU || pU.reset(UU), null === (aU = this.sounds) || void 0 === aU || aU.stop()
      }
      startSweep(UU) {
        var pU;
        this.x0 = Math.floor(UU[0]) - 8, this.y0 = Math.floor(UU[1]) - 5, this.z0 = Math.floor(UU[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = UU[0], this.ear[1] = UU[1] + ap, this.ear[2] = UU[2], this.feetY = UU[1], this.band = 0, this.lights.nA(this.x0, this.y0, this.z0, vp, 9), this.drips.beginSweep(), null === (pU = this.sounds) || void 0 === pU || pU.beginSweep(UU)
      }
      sweepBand(UU) {
        const {
          ids: pU,
          heights: aU,
          next: EU,
          nearNext: cU,
          ear: XU,
          x0: dU,
          y0: HU
        } = this, sU = this.z0 + this.band * Ap, hU = Math.min(sU + Ap, this.z0 + vp), DU = (hU - sU) * vp;
        UU.readColumnTops(dU, sU, dU + vp, hU, HU, HU + 9, this.lava, pU, aU);
        const vU = UU.drawsLoweredFluidTops();
        for (let VU = 0; VU < DU; VU++) {
          var AU;
          const hU = pU[VU];
          if (0 === hU) continue;
          this.lavaSeen = !0;
          const DU = dU + VU % vp,
            nU = aU[VU],
            MU = sU + Math.floor(VU / vp);
          if (this.lights.add(DU, HU, nU, MU), this.dripping && this.drips.consider(UU, DU, nU, MU), !UU.isBlockInLoadedChunk(DU, nU + 1, MU) || 0 !== UU.getBlockId(DU, nU + 1, MU)) continue;
          null === (AU = this.sounds) || void 0 === AU || AU.offer(DU, nU, MU, hU), this.seen++;
          const KU = this.seen <= np ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            bU = nU + 1 - (vU ? (15 & this.fluidColumn[hU]) / 16 : 0);
          KU < np && Ip(EU, KU, DU, nU, MU, hU, bU);
          const CU = DU + .5 - XU[0],
            rU = MU + .5 - XU[2],
            TU = Math.max(Math.abs(bU - XU[1]), Math.abs(bU - this.feetY));
          if (CU * CU + TU * TU + rU * rU <= Mp * Mp) {
            this.nearSeen++;
            const UU = this.nearSeen <= np ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            UU < np && Ip(cU, UU, DU, nU, MU, hU, bU)
          }
        }
        var nU, MU, KU;
        (this.band++, 4 === this.band) && (this.lights.finish(UU), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, np), this.next = this.live, this.live = EU, this.nearCount = Math.min(this.nearSeen, np), this.nearNext = this.nearLive, this.nearLive = cU, this.drips.endSweep(), null === (nU = this.sounds) || void 0 === nU || nU.endSweep(UU, EU, this.count, null !== (MU = null === (KU = this.eye) || void 0 === KU ? void 0 : KU.isInside) && void 0 !== MU && MU))
      }
      emit(UU, pU, aU) {
        const EU = this.count;
        if (0 === EU) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var cU;
        (this.emberBudget = zp(this.emberBudget, EU, 3, 4, pU), this.popBudget = zp(this.popBudget, this.nearCount, 14, .5, pU), this.smokeBudget = zp(this.smokeBudget, EU, 6, .6, pU), aU && this.emberBudget >= 1 && this.pickCell(UU, this.live, EU, 0) && this.embers.emit(UU, this.centre, this.frame) && this.emberBudget--, aU && this.smokeBudget >= 1 && this.pickCell(UU, this.live, EU, 0) && this.smoke.emit(UU, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(UU, this.nearLive, this.nearCount, .3) && (!aU || this.pops.emit(UU, this.centre, this.frame))) && (aU && this.popSmoke.emit(UU, this.centre, this.frame), null === (cU = this.sounds) || void 0 === cU || cU.pop(UU, this.centre), this.popBudget--)
      }
      pickCell(UU, pU, aU, EU) {
        const cU = Math.floor(Math.random() * aU),
          XU = pU.xs[cU],
          dU = pU.ys[cU],
          HU = pU.zs[cU];
        if (UU.getBlockId(XU, dU, HU) !== pU.blockIds[cU] || 0 !== UU.getBlockId(XU, dU + 1, HU)) return !1;
        const sU = this.centre;
        return sU[0] = XU + .5 + EU * (2 * Math.random() - 1), sU[1] = pU.surfaceYs[cU], sU[2] = HU + .5 + EU * (2 * Math.random() - 1), !0
      }
    }

    function zp(UU, pU, aU, EU, cU) {
      return Math.min(UU + Math.min(pU / aU, EU) * cU, 2)
    }

    function Bp(UU, pU) {
      let aU;
      const cU = new xp(UU, new Ep(UU, pU));
      return {
        onCreate(UU) {
          aU = UU, (0, EU.e)() && cU.drawNoParticles()
        },
        onAfterRender(UU) {
          cU.onAfterRender(aU, UU)
        },
        onClose() {
          cU.dispose(aU)
        }
      }
    }
  },
  66573: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => MU
    });
    const EU = "skyblockLoot";
    var cU = aU(3344),
      XU = aU(4816);

    function dU(UU, pU) {
      return [{
        timeFraction: 0,
        minColor: [255 * UU[0], 255 * UU[1], 255 * UU[2], 1],
        maxColor: [255 * pU[0], 255 * pU[1], 255 * pU[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const HU = [0, 0, 0],
      sU = {
        texture: "glint",
        mipmaps: !1,
        capacity: 24,
        minLifeTime: .18,
        maxLifeTime: .35,
        minSize: .07,
        maxSize: .14,
        minEmitPower: 0,
        maxEmitPower: 0,
        emitRate: 12,
        dir1: HU,
        dir2: HU,
        blendMode: XU.e.OneOne
      },
      hU = {
        ...sU,
        colorGradients: dU([1, .88, .38], [1, .65, .15])
      },
      DU = {
        ...sU,
        colorGradients: dU([.55, .95, 1], [.9, 1, 1])
      },
      vU = [.5, .5, .5],
      AU = {
        texture: "glint",
        mipmaps: !1,
        capacity: 24,
        minLifeTime: .2,
        maxLifeTime: .4,
        minSize: .12,
        maxSize: .22,
        minEmitPower: .5,
        maxEmitPower: 1.5,
        emitRate: 0,
        colorGradients: dU([1, .12, .12], [1, .35, .2]),
        blendMode: XU.e.OneOne
      };
    class nU {
      constructor(UU) {
        this.onlyOwn = UU, this.drops = new Map
      }
      bA(UU, pU) {
        if ("overflowFlash" === pU.kind) {
          const [aU, EU, cU] = pU.position, XU = UU.createParticles(AU, {
            pos: [aU, EU, cU],
            half: vU
          });
          return XU.emit(18), void XU.stop()
        }
        this.drops.has(pU.itemId) || !UU.isLocalPlayer(pU.owner) && this.onlyOwn() || this.drops.set(pU.itemId, {
          owner: pU.owner,
          cosmetic: pU.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      rA(UU) {
        if (0 === this.drops.size) return;
        const pU = performance.now(),
          aU = UU.getCameraPosition();
        let EU = 0;
        for (const XU of this.drops.values()) null !== XU.particles && EU++;
        for (const [XU, dU] of this.drops) {
          const HU = UU.getPositionView(XU);
          if (null === HU) {
            var cU;
            if (dU.seen || pU - dU.markedAt > 5e3) null !== dU.particles && EU--, null === (cU = dU.particles) || void 0 === cU || cU.stop(), this.drops.delete(XU);
            continue
          }
          dU.cosmetic || !UU.isLocalPlayer(dU.owner) || dU.pickupDelayCleared || (UU.clearPickupDelay(XU), dU.pickupDelayCleared = !0);
          const sU = dU.lastPosition,
            vU = dU.seen && (HU[0] - sU[0]) ** 2 + (HU[1] - sU[1]) ** 2 + (HU[2] - sU[2]) ** 2 > 4e-4,
            AU = (HU[0] - aU[0]) ** 2 + (HU[1] - aU[1]) ** 2 + (HU[2] - aU[2]) ** 2 < 2025;
          dU.seen = !0, sU[0] = HU[0], sU[1] = HU[1], sU[2] = HU[2], vU && (dU.lastMovingAt = pU), null !== dU.particles && (!AU || pU - dU.lastMovingAt > 500) && (dU.particles.stop(), dU.particles = null, EU--), vU && AU && null === dU.particles && EU < 32 && (dU.particles = UU.createParticles(dU.cosmetic ? DU : hU, {
            pos: HU
          }), EU++), null !== dU.particles && (dU.particles.moveTo(HU), dU.particles.setEmitRate(vU ? 12 : 0)), !vU && null === dU.particles && pU - Math.max(dU.lastMovingAt, dU.markedAt) > 2e3 && this.drops.delete(XU)
        }
      }
      dispose() {
        for (const pU of this.drops.values()) {
          var UU;
          null === (UU = pU.particles) || void 0 === UU || UU.stop()
        }
        this.drops.clear()
      }
    }

    function MU() {
      let UU, pU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU.f;
      const aU = new nU(pU);
      return {
        onCreate(pU) {
          UU = pU
        },
        onReceivedMessageFromServer(pU, cU) {
          pU === EU && aU.bA(UU, cU)
        },
        rA() {
          aU.rA(UU)
        },
        onClose() {
          aU.dispose()
        }
      }
    }
  },
  66559: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU,
      f: () => sU,
      h: () => cU
    });
    const EU = 1 / .6;

    function cU(UU, pU, aU) {
      return {
        at: UU,
        colours: [pU, aU],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const XU = {
      kind: "smokePuff"
    };

    function dU(UU, pU) {
      var aU, cU;
      return {
        texture: null !== (aU = UU.texture) && void 0 !== aU ? aU : UU.soft ? XU : "square_particle",
        capacity: pU,
        minLifeTime: UU.life[0] / EU,
        maxLifeTime: UU.life[1] / EU,
        minEmitPower: UU.power[0] * EU,
        maxEmitPower: UU.power[1] * EU,
        minSize: UU.size[0],
        maxSize: UU.size[1],
        emitRate: 0,
        gravity: [0, UU.lift * EU * EU, 0],
        dir1: [-UU.spread, 1, -UU.spread],
        dir2: [UU.spread, 1, UU.spread],
        colorGradients: UU.ramp ? (cU = UU.ramp, cU.map((UU => {
          let {
            at: pU,
            colours: [
              [aU, EU, cU],
              [XU, dU, HU]
            ],
            alpha: sU
          } = UU;
          return {
            timeFraction: pU,
            minColor: [aU, EU, cU, sU],
            maxColor: [XU, dU, HU, sU]
          }
        }))) : HU(UU),
        blendMode: UU.blendMode,
        shrinkFrom: UU.shrinkFrom
      }
    }

    function HU(UU) {
      const [
        [pU, aU, EU],
        [cU, XU, dU]
      ] = UU.colours, [HU, sU] = "number" === typeof UU.alpha ? [UU.alpha, UU.alpha] : UU.alpha, hU = {
        minColor: [pU, aU, EU, HU],
        maxColor: [cU, XU, dU, sU]
      }, DU = [{
        timeFraction: 0,
        ...hU
      }];
      return UU.hold && DU.push({
        timeFraction: UU.hold,
        ...hU
      }), DU.push({
        timeFraction: 1,
        minColor: [pU, aU, EU, 0],
        maxColor: [cU, XU, dU, 0]
      }), DU
    }
    class sU {
      constructor(UU, pU, aU) {
        this.style = UU, this.capacity = pU, this.half = aU, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(UU, pU, aU) {
        var EU;
        let cU = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (aU === this.lastFrame) return !1;
        if (this.lastFrame = aU, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const XU = null !== (EU = this.particles) && void 0 !== EU ? EU : this.make(UU, pU, aU);
        return XU && (XU.moveTo(pU, this.half), XU.emit(cU)), !0
      }
      make(UU, pU, aU) {
        if (aU - this.failedFrame < this.retryFrames && aU >= this.failedFrame) return null;
        const EU = UU.createParticles(dU(this.style, this.capacity), {
          pos: pU,
          half: this.half
        });
        return EU.isLive() ? (this.retryFrames = 0, this.particles = EU, EU) : (EU.dispose(), this.failedFrame = aU, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var UU;
        null === (UU = this.particles) || void 0 === UU || UU.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  45175: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU
    });
    var EU = aU(996),
      cU = aU(106);
    const XU = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function dU() {
      return "undefined" !== typeof window && (UU = (0, cU.isMobile)(), pU = (0, EU.e)(), UU && null !== pU && XU.has(pU));
      var UU, pU
    }
  },
  66590: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU,
      g: () => HU
    });
    var EU = aU(10610),
      cU = aU(10666),
      XU = aU(10673);
    const dU = cU.n.map((UU => {
      let {
        dx: pU,
        dz: aU
      } = UU;
      return [pU, 0, aU]
    }));

    function HU(UU) {
      const pU = EU.l[UU];
      return !!pU && UU !== EU.e && !pU.model && !pU.YA && !1 !== pU.solid && !pU.lN
    }

    function sU(UU, pU) {
      const aU = EU.l[UU];
      return (0, XU.r)(aU) && (0, XU.p)(aU.meta.rot) === (0 !== cU.n[pU].dx)
    }
    class hU {
      constructor(UU) {
        this.model = UU, this.reshapeOffsets = [...dU, [0, -1, 0]]
      }
      handles(UU) {
        const pU = EU.l[UU];
        return (null === pU || void 0 === pU ? void 0 : pU.model) === this.model && void 0 !== pU.attachedTop
      }
      affects(UU) {
        return this.handles(UU) || HU(UU) || (0, XU.r)(EU.l[UU])
      }
      shape(UU, pU, aU, XU, dU) {
        let hU = this.handles(UU(pU, aU + 1, XU)) ? cU.i : 0;
        return cU.n.forEach(((EU, cU) => {
          let {
            dx: dU,
            dz: DU
          } = EU;
          const vU = UU(pU + dU, aU, XU + DU);
          (this.handles(vU) || HU(vU) || sU(vU, cU)) && (hU |= 1 << cU)
        })), (0, EU.n)((0, cU.m)(EU.l[dU].meta.rootName, hU))
      }
    }
  },
  8728: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      i: () => EU,
      j: () => XU,
      k: () => sU,
      m: () => dU
    });
    const EU = ["sine", "triangle", "square", "sawtooth"],
      cU = 55,
      XU = {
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

    function dU(UU) {
      return "string" !== typeof UU ? UU : Object.hasOwn(XU, UU) ? XU[UU] : null
    }

    function HU(UU, pU, aU) {
      return Math.min(aU, Math.max(pU, UU))
    }

    function sU(UU) {
      const pU = HU(UU.durationMs, 10, 500),
        aU = HU(UU.attackMs, 0, pU),
        {
          intonation: cU
        } = UU;
      return {
        waveform: EU.includes(UU.waveform) ? UU.waveform : "sine",
        pitchHz: HU(UU.pitchHz, 20, 4e3),
        glideSemitones: HU(UU.glideSemitones, -24, 24),
        durationMs: pU,
        attackMs: aU,
        releaseMs: HU(UU.releaseMs, 0, pU - aU),
        lowpassHz: null === UU.lowpassHz ? null : HU(UU.lowpassHz, 20, 2e4),
        volume: HU(UU.volume, 0, 2),
        intonation: {
          variationSemitones: HU(cU.variationSemitones, 0, 6),
          declineSemitones: HU(cU.declineSemitones, 0, 12),
          questionRiseSemitones: HU(cU.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: HU(cU.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: HU(UU.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);