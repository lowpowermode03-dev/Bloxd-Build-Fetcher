export const id = 134;
export const ids = [134];
export const modules = {
  8639: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => BD,
      e: () => qD
    });
    var cD = aD(8643),
      mD = aD(442);
    const kD = 120,
      TD = 260,
      vD = 1.15,
      nD = 1.2,
      sD = 2,
      ID = 1.08,
      uD = .8,
      yD = .95,
      SD = 8,
      CD = "[\"')\\]\u300d\u300f\uff09]*",
      FD = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${CD}$`),
      jD = new RegExp(`[?\uff1f]${CD}$`),
      VD = new RegExp(`[!\uff01]${CD}$`),
      eD = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      bD = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      WD = new RegExp(`[${bD}]`),
      wD = new RegExp(`[${bD}]|[^${bD}]+`, "g"),
      MD = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function AD(DD) {
      let ED = 2166136261;
      for (let aD = 0; aD < DD.length; aD++) ED ^= DD.charCodeAt(aD), ED = Math.imul(ED, 16777619);
      return (ED >>> 0) / 4294967295 * 2 - 1
    }

    function PD(DD) {
      var ED;
      if (WD.test(DD)) return 1;
      const aD = DD.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        cD = aD.replace(/[^0-9]/g, "");
      if (cD.length > 0 && !/\p{L}/u.test(aD)) return Math.min(cD.length, 4);
      const mD = null !== (ED = aD.match(MD)) && void 0 !== ED ? ED : [];
      if (0 === mD.length) {
        var kD, TD;
        const DD = null !== (kD = null === (TD = aD.match(/\p{L}/gu)) || void 0 === TD ? void 0 : TD.length) && void 0 !== kD ? kD : 0;
        return 0 === DD ? 0 : Math.min(Math.max(1, Math.round(DD / 2.5)), SD)
      }
      const vD = aD.replace(/[^\p{L}]/gu, ""),
        nD = mD.length > 1 && "e" === mD.at(-1) && vD.endsWith("e") && !vD.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(DD.replace(/[^\p{L}]/gu, ""));
      return Math.min(mD.length - (nD ? 1 : 0), SD)
    }

    function ND(DD) {
      return DD.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function GD(DD) {
      const ED = DD.replace(/[^\p{L}]/gu, "");
      return ED.length >= 2 && ED === ED.toUpperCase() && ED !== ED.toLowerCase()
    }

    function tD(DD, ED) {
      var aD;
      const SD = ED && (0, cD.k)(ED),
        CD = null !== (aD = null === SD || void 0 === SD ? void 0 : SD.syllableMs) && void 0 !== aD ? aD : cD.b,
        bD = function(DD) {
          const ED = [];
          for (const cD of (0, mD.wc)(DD))
            if ("string" === typeof cD)
              for (const DD of cD.split(/(\s+)/)) {
                if ("" === DD) continue;
                if (/^\s+$/.test(DD)) {
                  ED.push({
                    kind: "space",
                    text: DD
                  });
                  continue
                }
                if (!WD.test(DD)) {
                  ED.push({
                    kind: "word",
                    text: DD,
                    delayMs: 0
                  });
                  continue
                }
                let cD = !0;
                for (const mD of null !== (aD = DD.match(wD)) && void 0 !== aD ? aD : []) {
                  var aD;
                  const DD = ED.at(-1);
                  cD || "word" !== (null === DD || void 0 === DD ? void 0 : DD.kind) || WD.test(mD) || /[\p{L}\p{N}]/u.test(mD) ? (cD || ED.push({
                    kind: "space",
                    text: "\u200b"
                  }), ED.push({
                    kind: "word",
                    text: mD,
                    delayMs: 0
                  }), cD = !1) : DD.text += mD
                }
              } else ED.push({
                kind: "icon",
                text: cD.icon,
                delayMs: 0
              });
          return ED
        }(DD),
        MD = [];
      let tD = [];
      for (const cD of bD) "space" !== cD.kind && (tD.push(cD), FD.test(cD.text) && (MD.push(tD), tD = []));
      MD.push(tD);
      const KD = [];
      let HD = 0;
      for (const cD of MD) {
        var QD, rD;
        const DD = null !== (QD = null === (rD = cD.at(-1)) || void 0 === rD ? void 0 : rD.text) && void 0 !== QD ? QD : "",
          ED = jD.test(DD),
          aD = VD.test(DD),
          mD = cD.map((DD => "word" === DD.kind ? PD(DD.text) : 1)),
          bD = mD.findLastIndex((DD => DD > 0));
        for (const [jD, VD] of cD.entries()) {
          const DD = "word" === VD.kind,
            cD = mD[jD];
          VD.delayMs = HD;
          for (let mD = 0; SD && mD < cD; mD++) {
            const {
              intonation: kD
            } = SD;
            let TD = bD > 0 ? -kD.declineSemitones * (jD / bD) : 0;
            TD += AD(`${ND(VD.text)}|${mD}`) * kD.variationSemitones;
            const FD = Math.min(1, kD.variationSemitones);
            let eD = SD.glideSemitones,
              WD = 1;
            aD && (TD += kD.exclaimLiftSemitones, WD *= vD), ED && jD === bD && (TD += kD.questionRiseSemitones * (cD > 1 ? .5 + .5 * mD / (cD - 1) : 1), mD === cD - 1 && (eD = Math.abs(eD) + kD.questionRiseSemitones / 2)), DD && GD(VD.text) && (TD += sD * FD, WD *= nD), cD > 1 && 0 === mD && (TD += uD * FD, WD *= ID), KD.push({
              atMs: HD + mD * CD,
              semitones: TD,
              glideSemitones: eD,
              durationMs: mD < cD - 1 ? Math.min(SD.durationMs, CD * yD) : SD.durationMs,
              level: WD
            })
          }
          HD += cD * CD + (FD.test(VD.text) ? TD : eD.test(VD.text) ? kD : 0)
        }
      }
      return {
        pieces: bD.map((DD => "space" === DD.kind ? DD : "icon" === DD.kind ? {
          kind: "icon",
          icon: DD.text,
          delayMs: DD.delayMs
        } : {
          kind: "word",
          text: DD.text,
          delayMs: DD.delayMs
        })),
        blips: KD
      }
    }
    var KD = aD(1522),
      HD = aD(1559),
      QD = aD(2775);

    function rD(DD) {
      if ("string" === typeof DD) return DD;
      const ED = HD.g.get().getCurrentLanguageCode();
      return (0, KD.u)(ED, DD.translationKey, (0, KD.r)(DD.params, QD.d.shown))
    }

    function qD(DD) {
      const ED = void 0 === DD.voice ? null : (0, cD.n)(DD.voice),
        aD = ED && (0, cD.k)(ED);
      return {
        plan: tD(rD(DD.line), aD),
        synth: aD
      }
    }

    function BD(DD) {
      const ED = [];
      let aD = [];
      for (const [mD, kD] of DD.entries()) {
        var cD;
        "space" === kD.kind && (" " !== kD.text || "icon" !== (null === (cD = DD[mD + 1]) || void 0 === cD ? void 0 : cD.kind)) ? (aD.length > 0 && ED.push(aD), ED.push([kD]), aD = []) : aD.push(kD)
      }
      return aD.length > 0 && ED.push(aD), ED
    }
  },
  66217: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => QE
    });
    var cD = aD(45022),
      mD = aD(4700),
      kD = aD(10600),
      TD = aD(10504);
    const vD = kD.m.map((DD => {
        const ED = (0, kD.i)(DD.source, DD.reach).map((DD => TD.m[DD].id)),
          aD = "water" === DD.family;
        return Object.freeze({
          name: DD.kind,
          family: DD.family,
          reach: DD.reach,
          stepTicks: aD ? 5 : 10,
          slopeDistance: aD ? 4 : 2,
          sourceId: TD.m[DD.source].id,
          fallingId: TD.m[(0, kD.h)(DD.source)].id,
          flowingIds: Object.freeze(ED),
          makesSources: "placedWater" === DD.kind,
          stillId: TD.m[DD.still].id
        })
      })),
      nD = new Map;
    for (const rE of vD) nD.set(rE.sourceId, Object.freeze({
      kind: rE,
      state: "source",
      distance: 0
    })), nD.set(rE.fallingId, Object.freeze({
      kind: rE,
      state: "falling",
      distance: 0
    })), rE.flowingIds.forEach(((DD, ED) => {
      nD.set(DD, Object.freeze({
        kind: rE,
        state: "flowing",
        distance: ED + 1
      }))
    }));
    const sD = new Uint8Array(65536);
    for (const [rE, qE] of nD) sD[rE] = "source" === qE.state ? 1 : 2;
    const ID = new Map;
    for (const rE of vD) ID.set(rE.stillId, rE.family);
    TD.m.Obsidian.id, TD.m["Messy Stone"].id;

    function uD(DD, ED) {
      return ED && "water" === DD ? 2 : 0
    }

    function yD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : SD() + 1,
        ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kD.d,
        aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kD.c;
      const cD = new Uint8Array(DD);
      for (const kD of vD) {
        const TD = ("water" === kD.family ? 1 : 2) << 4,
          vD = ED && "water" === kD.family ? 128 : 0,
          sD = TD | vD | uD(kD.family, ED);
        for (const ED of [kD.stillId, kD.sourceId]) ED < DD && (cD[ED] = sD);
        for (const ED of [kD.fallingId, ...kD.flowingIds]) ED < DD && (cD[ED] = aD ? TD | vD | 64 | ("flowing" !== (mD = nD.get(ED)).state ? 0 : 2 + Math.round(12 * mD.distance / mD.kind.reach)) : sD)
      }
      var mD;
      return cD
    }

    function SD() {
      let DD = 0;
      for (const ED of vD) DD = Math.max(DD, ED.stillId, ED.sourceId, ED.fallingId, ...ED.flowingIds);
      return DD
    }
    var CD = aD(66197),
      FD = aD(46154);
    class jD {
      constructor() {
        this.bounds = new Int32Array(6 * FD.i), this.next = new Float64Array(4 * FD.i), this.sent = new Float64Array(4 * FD.i), this.Qq = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      Fy(DD, ED, aD, cD, mD) {
        this.midX = DD + cD / 2, this.midY = ED + mD / 2, this.midZ = aD + cD / 2;
        const kD = this.bounds;
        for (let TD = 0; TD < kD.length; TD += 6) kD[TD] = kD[TD + 1] = kD[TD + 2] = 2147483647, kD[TD + 3] = kD[TD + 4] = kD[TD + 5] = -2147483648
      }
      add(DD, ED, aD, cD) {
        const mD = (DD >= this.midX ? 1 : 0) | (aD >= this.midY ? 2 : 0) | (cD >= this.midZ ? 4 : 0),
          kD = this.bounds,
          TD = 6 * mD;
        kD[TD] = Math.min(kD[TD], DD), kD[TD + 1] = Math.min(kD[TD + 1], ED), kD[TD + 2] = Math.min(kD[TD + 2], cD), kD[TD + 3] = Math.max(kD[TD + 3], DD), kD[TD + 4] = Math.max(kD[TD + 4], aD), kD[TD + 5] = Math.max(kD[TD + 5], cD)
      }
      finish(DD) {
        const ED = this.bounds,
          aD = this.next;
        aD.fill(0);
        let cD = 0;
        for (let mD = 0; mD < ED.length; mD += 6) {
          if (ED[mD] > ED[mD + 3]) continue;
          const DD = ED[mD + 3] + 1 - ED[mD],
            kD = ED[mD + 4] + 1 - ED[mD + 1],
            TD = ED[mD + 5] + 1 - ED[mD + 2],
            vD = 4 * cD;
          aD[vD] = ED[mD] + DD / 2, aD[vD + 1] = ED[mD + 1] + kD / 2, aD[vD + 2] = ED[mD + 2] + TD / 2, aD[vD + 3] = Math.sqrt(DD * DD + kD * kD + TD * TD) / 2 + 8, cD++
        }
        this.send(DD, cD)
      }
      clear(DD) {
        this.next.fill(0), this.send(DD, 0)
      }
      send(DD, ED) {
        const {
          next: aD,
          sent: cD
        } = this;
        let mD = ED === this.Qq;
        for (let kD = 0; mD && kD < aD.length; kD++) mD = aD[kD] === cD[kD];
        mD || (cD.set(aD), this.Qq = ED, DD.setLavaLights(cD, ED))
      }
    }
    var VD = aD(66225);
    const eD = 16,
      bD = Math.sqrt(16 / 24),
      WD = .05,
      wD = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      MD = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: mD.d.Standard,
        soft: !1
      },
      AD = {
        colours: wD,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...MD,
        hold: .95
      },
      PD = {
        ...AD,
        life: [bD, bD],
        lift: -24,
        hold: .7
      };

    function ND(DD) {
      return Math.sqrt(2 * (DD / 4 - WD) / 24)
    }

    function GD(DD) {
      const ED = TD.m[DD];
      return 0 !== DD && !ED.model && !ED.xy && !ED.transTex
    }
    const tD = [(0, CD.l)(0, ...wD), (0, CD.l)(.35, [228, 92, 24], [220, 84, 22]), (0, CD.l)(.85, [206, 70, 18], [198, 64, 16]), (0, CD.l)(1, [196, 62, 16], [188, 56, 14])],
      KD = {
        ...MD,
        ramp: tD,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      HD = [0, 0, 0];
    var QD = function(DD) {
      return DD[DD.Free = 0] = "Free", DD[DD.Hanging = 1] = "Hanging", DD[DD.Falling = 2] = "Falling", DD
    }(QD || {});

    function rD() {
      return {
        xs: new Int32Array(eD),
        ys: new Int32Array(eD),
        zs: new Int32Array(eD),
        ceilings: new Uint16Array(eD)
      }
    }
    class qD {
      constructor(DD, ED) {
        this.lava = DD, this.fluidColumn = ED, this.hang = new CD.h(AD, 4, HD), this.land = new CD.h(KD, 4, HD), this.falls = Array.from({
          length: 33
        }, ((DD, ED) => new CD.h(function(DD) {
          if (0 === DD) return PD;
          const ED = ND(DD) + .05;
          return {
            ...PD,
            life: [ED, ED],
            hold: .9
          }
        }(ED), 4, HD))), this.live = rD(), this.count = 0, this.next = rD(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: QD.Free,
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
      consider(DD, ED, aD, cD) {
        let mD = aD;
        for (; mD > aD - 2 + 1 && this.lava[DD.getBlockId(ED, mD - 1, cD)];) mD--;
        const kD = mD - 1,
          TD = DD.getBlockId(ED, kD, cD);
        if (!(0, VD.f)(TD) || !this.dripsUnder(DD, ED, kD, cD)) return;
        this.seen++;
        const vD = this.seen <= eD ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (vD < eD) {
          const DD = this.next;
          DD.xs[vD] = ED, DD.ys[vD] = kD, DD.zs[vD] = cD, DD.ceilings[vD] = TD
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, eD);
        const DD = this.next;
        this.next = this.live, this.live = DD
      }
      update(DD, ED, aD) {
        this.active > 0 && this.step(DD, ED, aD), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * ED, 1), this.budget >= 1 && this.active < 4 && this.start(DD, aD) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const DD of this.drips) DD.phase = QD.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const DD of this.falls) DD.dispose()
      }
      dripsUnder(DD, ED, aD, cD) {
        return 0 === DD.getBlockId(ED, aD - 1, cD) && DD.isBlockInLoadedChunk(ED, aD - 1, cD)
      }
      start(DD, ED) {
        const aD = Math.floor(Math.random() * this.count),
          cD = this.live,
          mD = cD.xs[aD],
          kD = cD.ys[aD],
          vD = cD.zs[aD];
        if (DD.getBlockId(mD, kD, vD) !== cD.ceilings[aD] || !this.lava[DD.getBlockId(mD, kD + 1, vD)] || !this.dripsUnder(DD, mD, kD, vD)) return !1;
        const nD = this.drips.find((DD => DD.phase === QD.Free)),
          sD = nD.at;
        if (sD[0] = mD + .5 + .35 * (2 * Math.random() - 1), sD[1] = kD - WD, sD[2] = vD + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(DD, sD, ED)) return !1;
        nD.phase = QD.Hanging, nD.timer = 2, nD.drop = 0, nD.speck = !1;
        let ID = 0;
        for (let uD = kD - 2; uD > kD - 1 - 8; uD--) {
          const ED = DD.getBlockId(mD, uD, vD);
          if (0 !== ED) {
            if (TD.m[ED].xy) {
              const aD = !GD(ID) && ED < this.fluidColumn.length && DD.drawsLoweredFluidTops() ? 15 & this.fluidColumn[ED] : 0;
              nD.drop = Math.ceil((16 * (kD - uD - 1) + aD) / 4);
              break
            }
            if (DD.isSolidToPlayerBlockId(ED)) {
              nD.speck = (0, VD.f)(ED), nD.drop = 4 * (kD - uD - (nD.speck ? 1 : 0));
              break
            }
            ID = ED
          } else ID = ED
        }
        return this.active++, !0
      }
      step(DD, ED, aD) {
        for (const cD of this.drips) {
          if (cD.phase === QD.Free) continue;
          if (cD.timer -= ED, cD.timer > 0) continue;
          if (cD.phase === QD.Hanging) {
            this.falls[cD.drop].emit(DD, cD.at, aD) && (cD.phase = QD.Falling, cD.timer = cD.drop ? ND(cD.drop) + .05 : bD);
            continue
          }
          const mD = this.at;
          mD[0] = cD.at[0], mD[1] = cD.at[1] + WD - cD.drop / 4 + .03, mD[2] = cD.at[2], cD.speck && !this.land.emit(DD, mD, aD) || (cD.phase = QD.Free, this.active--)
        }
      }
    }
    class BD {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.marginMs = DD, this.dryMs = ED, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(DD, ED, aD) {
        if (DD === this.in) return !1;
        if (this.in = DD, DD) {
          const DD = aD - this.outSinceMs;
          return this.fresh = Number.isNaN(DD) || DD >= this.dryMs - this.marginMs, this.inSinceMs = aD, !1
        }
        const cD = aD - this.inSinceMs;
        this.outSinceMs = aD;
        const mD = this.marginMs;
        return ED && cD >= 250 - mD && (this.fresh || cD >= 1500 - mD)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class JD {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(DD, ED, aD) {
        return DD ? (this.outSinceMs = -1 / 0, this.redip && aD - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = aD), aD - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = aD), aD - this.outSinceMs >= (ED ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = aD), !1))
      }
      lift(DD) {
        this.reset(), this.redip = !0, this.dryFromMs = DD
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class RD {
      constructor(DD, ED) {
        this.localPlayerId = DD, this.lava = ED, this.hold = new JD, this.surface = new BD(100, 800)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(DD, ED) {
        const aD = this.inLava(DD);
        if (this.surface.update(aD, !0, ED) && this.hold.isIn) return this.hold.lift(ED), DD.setLavaMuffle(!1), !0;
        const cD = !aD && this.hold.isIn && DD.isAlive(this.localPlayerId) && this.bodyInLava(DD);
        return !!this.hold.update(aD, cD, ED) && (DD.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(DD) {
        this.hold.isIn && DD.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(DD) {
        const ED = DD.getCameraPosition(),
          aD = Math.floor(ED[0]),
          cD = Math.floor(ED[1]),
          mD = Math.floor(ED[2]);
        return !!(Number.isFinite(aD) && Number.isFinite(cD) && Number.isFinite(mD)) && (0 !== this.lava[DD.getBlockId(aD, cD, mD)] && DD.isAlive(this.localPlayerId))
      }
      bodyInLava(DD) {
        const ED = DD.getPositionView(this.localPlayerId);
        if (!ED) return !1;
        const aD = Math.floor(ED[0]),
          cD = Math.floor(ED[1]),
          mD = Math.floor(ED[2]);
        return 0 !== this.lava[DD.getBlockId(aD, cD, mD)] || 0 !== this.lava[DD.getBlockId(aD, cD + 1, mD)]
      }
    }
    var XD = aD(148),
      oD = aD(879);
    const LD = 20,
      xD = 400,
      iD = 17 / 7,
      zD = 17 / 3,
      fD = 64,
      lD = Math.ceil(5) + 1,
      hD = Math.ceil(2) + 1,
      YD = lD * hD * lD;

    function UD(DD, ED, aD, cD) {
      const mD = ED - DD[0],
        kD = function(DD) {
          const ED = Math.abs(DD);
          return ED <= 3 ? ED : 3 + (ED - 3) * (DD > 0 ? zD : iD)
        }(aD - DD[1]),
        TD = cD - DD[2];
      return mD * mD + kD * kD + TD * TD
    }
    const pD = new Uint8Array(65536);
    for (const rE of function(DD) {
        return vD.filter((ED => ED.family === DD)).flatMap((DD => [DD.stillId, DD.sourceId, DD.fallingId, ...DD.flowingIds]))
      }("lava")) pD[rE] = 1;
    class gD {
      constructor(DD) {
        this.ear = DD, this.cubes = new Int32Array(3 * YD).fill(2147483647), this.versions = new Float64Array(YD).fill(-1), this.readAt = new Float64Array(YD).fill(-1 / 0), this.counts = new Uint8Array(YD), this.tops = new Int8Array(YD * fD).fill(-1), this.ids = new Uint16Array(fD), this.heights = new Int32Array(fD), this.next = YD, this.roundMs = -1 / 0, this.hasReread = !1, this.bestSlot = -1, this.bestColumn = 0, this.bestSq = 0
      }
      beginSweep() {
        this.hasReread = !1
      }
      step(DD, ED) {
        if (this.next === YD) {
          if (ED - this.roundMs < 500) return;
          this.next = 0, this.roundMs = ED
        }
        const {
          ear: aD
        } = this, cD = Math.floor((aD[0] - LD) / 8), mD = Math.floor((aD[1] - 10 - 1) / 8), kD = Math.floor((aD[2] - LD) / 8);
        for (let TD = 0; TD < 12 && this.next < YD; TD++) {
          const aD = this.next++,
            TD = cD + aD % lD,
            vD = kD + Math.floor(aD / lD) % lD,
            nD = mD + Math.floor(aD / (lD * lD));
          if (this.cubeSq(TD, nD, vD) < xD && this.refresh(DD, TD, nD, vD, ED)) return
        }
      }
      nearest(DD, ED, aD, cD, mD) {
        for (let kD = 0; kD < 6; kD++) {
          this.bestSlot = -1, this.bestSq = ED;
          let kD = -1,
            TD = ED;
          for (let DD = 0; DD < YD; DD++) {
            const ED = 0 === this.counts[DD] ? 1 / 0 : this.slotSq(DD);
            ED < TD && (TD = ED, kD = DD)
          }
          if (kD < 0) return ED;
          this.searchCube(kD, aD, cD);
          for (let DD = 0; DD < YD; DD++) DD !== kD && 0 !== this.counts[DD] && this.slotSq(DD) < this.bestSq && this.searchCube(DD, aD, cD);
          const vD = this.bestSlot;
          if (vD < 0) return ED;
          const nD = vD * fD + this.bestColumn,
            sD = 8 * this.cubes[3 * vD] + this.bestColumn % 8,
            ID = 8 * this.cubes[3 * vD + 1] + this.tops[nD],
            uD = 8 * this.cubes[3 * vD + 2] + Math.floor(this.bestColumn / 8);
          if (mD.id = DD.getBlockId(sD, ID, uD), 0 !== pD[mD.id] && 0 === DD.getBlockId(sD, ID + 1, uD)) return mD.cell[0] = sD, mD.cell[1] = ID, mD.cell[2] = uD, this.bestSq;
          this.markUnread(vD), this.hasReread ? (this.tops[nD] = -1, this.counts[vD]--) : (this.hasReread = !0, this.refresh(DD, this.cubes[3 * vD], this.cubes[3 * vD + 1], this.cubes[3 * vD + 2], performance.now()))
        }
        return ED
      }
      reset() {
        this.roundMs !== -1 / 0 && (this.versions.fill(-1), this.readAt.fill(-1 / 0), this.counts.fill(0), this.next = YD, this.roundMs = -1 / 0)
      }
      searchCube(DD, ED, aD) {
        const cD = 8 * this.cubes[3 * DD],
          mD = 8 * this.cubes[3 * DD + 1],
          kD = 8 * this.cubes[3 * DD + 2];
        for (let TD = 0; TD < fD; TD++) {
          const vD = this.tops[DD * fD + TD];
          if (vD < 0) continue;
          const nD = cD + TD % 8,
            sD = mD + vD,
            ID = kD + Math.floor(TD / 8),
            uD = UD(this.ear, nD + .5, sD + 1, ID + .5);
          uD < this.bestSq && (nD + .5 - ED[0]) ** 2 + (sD + 1 - ED[1]) ** 2 + (ID + .5 - ED[2]) ** 2 >= aD * aD && (this.bestSq = uD, this.bestSlot = DD, this.bestColumn = TD)
        }
      }
      refresh(DD, ED, aD, cD, mD) {
        var kD;
        const TD = XD.c.mod(ED, lD) + lD * (XD.c.mod(cD, lD) + lD * XD.c.mod(aD, hD)),
          vD = this.cubes[3 * TD] === ED && this.cubes[3 * TD + 1] === aD && this.cubes[3 * TD + 2] === cD,
          nD = oD.f.Sy / 8,
          sD = Math.floor(ED / nD),
          ID = Math.floor(aD / nD),
          uD = Math.floor(cD / nD),
          yD = DD.getChunkVersion(sD, ID, uD);
        if (null === yD) return this.counts[TD] = 0, this.markUnread(TD), !1;
        const SD = XD.c.mod(aD, nD) === nD - 1 ? yD + (null !== (kD = DD.getChunkVersion(sD, ID + 1, uD)) && void 0 !== kD ? kD : 0) : yD;
        if (vD && (this.versions[TD] === SD || mD - this.readAt[TD] < 5e3)) return !1;
        this.cubes[3 * TD] = ED, this.cubes[3 * TD + 1] = aD, this.cubes[3 * TD + 2] = cD, this.versions[TD] = SD, this.readAt[TD] = mD;
        const CD = 8 * ED,
          FD = 8 * aD,
          jD = 8 * cD,
          {
            ids: VD,
            heights: eD,
            tops: bD
          } = this;
        DD.readColumnTops(CD, jD, CD + 8, jD + 8, FD, FD + 8, pD, VD, eD);
        let WD = 0;
        for (let wD = 0; wD < fD; wD++) {
          let ED = -1;
          if (0 !== VD[wD]) {
            const aD = CD + wD % 8,
              cD = eD[wD],
              mD = jD + Math.floor(wD / 8);
            DD.isBlockInLoadedChunk(aD, cD + 1, mD) && 0 === DD.getBlockId(aD, cD + 1, mD) && (ED = cD - FD, WD++)
          }
          bD[TD * fD + wD] = ED
        }
        return this.counts[TD] = WD, !0
      }
      markUnread(DD) {
        this.versions[DD] = -1, this.readAt[DD] = -1 / 0
      }
      slotSq(DD) {
        return this.cubeSq(this.cubes[3 * DD], this.cubes[3 * DD + 1], this.cubes[3 * DD + 2])
      }
      cubeSq(DD, ED, aD) {
        const {
          ear: cD
        } = this;
        return UD(cD, XD.c.clamp(cD[0], 8 * DD + .5, 8 * (DD + 1) - .5), XD.c.clamp(cD[1], 8 * ED + 1, 8 * (ED + 1)), XD.c.clamp(cD[2], 8 * aD + .5, 8 * (aD + 1) - .5))
      }
    }
    var ZD = aD(14255);
    const OD = [.5, .75],
      dD = [.9, 1.1],
      DE = oD.f.hC * oD.f.playerEyeToHeightRatio;
    class EE {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cE;
        this.localPlayerId = DD, this.ambientLoops = ED, this.loops = [null, null], this.levels = [0, 0], this.quietAt = [1 / 0, 1 / 0], this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.far = new gD(this.ear), this.nearest = [0, 0, 0], this.nearestSq = xD, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.found = {
          cell: [0, 0, 0],
          id: 0
        }, this.popAt = [0, 0, 0], this.popSettings = {
          Oc: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0
      }
      readAhead(DD, ED) {
        this.loopsOn && this.far.step(DD, ED)
      }
      beginSweep(DD) {
        vE(this.ear, DD[0], DD[1] + DE, DD[2]), this.far.beginSweep(), this.nearestSq = xD, this.loopsOn = this.ambientLoops()
      }
      offer(DD, ED, aD, cD) {
        if (!this.loopsOn) return;
        const mD = UD(this.ear, DD + .5, ED + 1, aD + .5);
        mD < this.nearestSq && (this.nearestSq = mD, vE(this.nearestCell, DD, ED, aD), TE(this.nearest, this.nearestCell), this.nearestId = cD)
      }
      endSweep(DD, ED, aD, cD) {
        const mD = this.loopsOn ? this.far.nearest(DD, this.nearestSq, this.ear, 0, this.found) : this.nearestSq;
        mD < this.nearestSq && (this.nearestSq = mD, kE(this.nearestCell, this.found.cell), TE(this.nearest, this.nearestCell), this.nearestId = this.found.id);
        const kD = this.nearestSq < xD;
        if (!this.loopsOn || !kD && !cD) return this.quieten(0), void this.quieten(1);
        kD || (vE(this.nearest, this.ear[0], this.ear[1] - DE, this.ear[2]), this.nearestId = -1), this.loops[1] && mE(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < mE(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), this.quietAt.reverse(), kE(this.secondCell, this.firstCell), this.secondId = this.firstId, kE(this.second, this.placed[1])), this.place(DD, 0, this.nearest, cD ? .5 : 0), kE(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(DD, ED, aD) ? this.place(DD, 1, this.second) : this.quieten(1)
      }
      pop(DD, ED) {
        var aD;
        if (mE(ED[0], ED[1], ED[2], this.ear) > 36) return;
        const cD = (0, ZD.h)("lavaPop");
        cD && (kE(this.popAt, ED), null === (aD = DD.playSound(this.localPlayerId, cD, nE(OD), nE(dD), this.popSettings)) || void 0 === aD || aD.setPannerAttr(aE))
      }
      loopAt(DD) {
        return this.loops[DD] ? this.placed[DD] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.far.reset()
      }
      pickSecond(DD, ED, aD) {
        let {
          xs: cD,
          ys: mD,
          zs: kD,
          blockIds: TD
        } = ED, vD = -1, nD = xD;
        for (let VD = 0; VD < aD; VD++) {
          const DD = cD[VD] + .5,
            ED = mD[VD] + 1,
            aD = kD[VD] + .5;
          if (mE(DD, ED, aD, this.nearest) < 25) continue;
          const TD = UD(this.ear, DD, ED, aD);
          TD < nD && (nD = TD, vD = VD)
        }
        const sD = this.far.nearest(DD, nD, this.nearest, 5, this.found),
          ID = sD < nD;
        nD = sD;
        const [uD, yD, SD] = this.secondCell, [CD, FD, jD] = this.second;
        if (this.loops[1] && DD.getBlockId(uD, yD, SD) === this.secondId && 0 === DD.getBlockId(uD, yD + 1, SD) && mE(CD, FD, jD, this.nearest) >= 25 && Math.sqrt(UD(this.ear, CD, FD, jD)) < Math.min(LD, Math.sqrt(nD) + 2)) return !0;
        if (ID) kE(this.secondCell, this.found.cell), this.secondId = this.found.id;
        else {
          if (!(vD >= 0)) return !1;
          vE(this.secondCell, cD[vD], mD[vD], kD[vD]), this.secondId = TD[vD]
        }
        return TE(this.second, this.secondCell), !0
      }
      place(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const mD = Math.sqrt(UD(this.ear, aD[0], aD[1], aD[2])),
          kD = Math.max(cD, .5 * Math.max(0, 1 - mD / LD) ** 1.5);
        kE(this.placed[ED], aD), this.quietAt[ED] = 1 / 0;
        let TD = this.loops[ED];
        var vD;
        (TD || (TD = this.loops[ED] = DD.playSound(this.localPlayerId, "lavaNear", 0, 1, void 0, !0), this.levels[ED] = 0), Math.abs(kD - this.levels[ED]) > .002) && (this.levels[ED] = kD, null === (vD = TD) || void 0 === vD || vD.fadeRelativeVolume(kD, 550))
      }
      quieten(DD) {
        const ED = this.loops[DD];
        if (!ED) return;
        const aD = performance.now();
        this.quietAt[DD] === 1 / 0 ? (this.quietAt[DD] = aD, this.levels[DD] = 0, ED.fadeRelativeVolume(0, 550)) : aD - this.quietAt[DD] >= 550 && this.stopLoop(DD)
      }
      stopLoop(DD) {
        var ED;
        null === (ED = this.loops[DD]) || void 0 === ED || ED.stop(), this.loops[DD] = null, this.levels[DD] = 0, this.quietAt[DD] = 1 / 0
      }
    }
    const aE = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function cE() {
      return !0
    }

    function mE(DD, ED, aD, cD) {
      return (DD - cD[0]) ** 2 + (ED - cD[1]) ** 2 + (aD - cD[2]) ** 2
    }

    function kE(DD, ED) {
      DD[0] = ED[0], DD[1] = ED[1], DD[2] = ED[2]
    }

    function TE(DD, ED) {
      vE(DD, ED[0] + .5, ED[1] + 1, ED[2] + .5)
    }

    function vE(DD, ED, aD, cD) {
      DD[0] = ED, DD[1] = aD, DD[2] = cD
    }

    function nE(DD) {
      let [ED, aD] = DD;
      return ED + Math.random() * (aD - ED)
    }
    const sE = 17,
      IE = Math.ceil(4.25),
      uE = 64,
      yE = 6 - .3 * Math.SQRT2,
      SE = {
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
        blendMode: mD.d.Add,
        soft: !1
      },
      CE = {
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
        blendMode: mD.d.Add,
        soft: !1
      },
      FE = {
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
        blendMode: mD.d.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      jE = {
        ...FE,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      VE = [.45, 0, .45],
      eE = [.04, 0, .04],
      bE = [.08, 0, .08],
      WE = [.35, 0, .35];

    function wE(DD, ED) {
      return Math.ceil((ED * DD.life[1] + 1) * DD.count)
    }
    const ME = wE(SE, 4),
      AE = wE(CE, .5),
      PE = wE(FE, .5),
      NE = wE(jE, .6);

    function GE(DD, ED, aD, cD, mD, kD, TD) {
      DD.xs[ED] = aD, DD.ys[ED] = cD, DD.zs[ED] = mD, DD.blockIds[ED] = kD, DD.surfaceYs[ED] = TD
    }

    function tE() {
      return {
        xs: new Int32Array(uE),
        ys: new Int32Array(uE),
        zs: new Int32Array(uE),
        blockIds: new Uint16Array(uE),
        surfaceYs: new Float32Array(uE)
      }
    }
    class KE {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = DD, this.sounds = ED, this.lava = pD, this.fluidColumn = yD(), this.embers = new CD.h(SE, ME, VE), this.pops = new CD.h(CE, AE, eE), this.popSmoke = new CD.h(FE, PE, bE), this.smoke = new CD.h(jE, NE, WE), this.drips = new qD(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = tE(), this.count = 0, this.next = tE(), this.seen = 0, this.nearLive = tE(), this.nearCount = 0, this.nearNext = tE(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(IE * sE), this.heights = new Int32Array(IE * sE), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new jD, this.eye = ED ? new RD(DD, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(DD, ED) {
        this.frame++;
        const aD = DD.particlesEnabled();
        if (!aD && !this.sounds) return void this.reset(DD);
        const cD = this.eye;
        cD && (this.lavaNear || cD.busy) && cD.update(DD, performance.now()) && (this.lastSweepMs = -1 / 0);
        const mD = aD && this.drawsParticles;
        if (this.dripping && !mD && this.drips.reset(), this.dripping = mD, this.band < 4) {
          var kD;
          if (this.sweepBand(DD), ED >= 50) null === (kD = this.sounds) || void 0 === kD || kD.readAhead(DD, performance.now())
        } else {
          const ED = performance.now();
          if (ED - this.lastSweepMs >= 500) {
            const aD = DD.getPositionView(this.localPlayerId);
            if (!aD) return void this.reset(DD);
            this.lastSweepMs = ED, this.startSweep(aD), this.sweepBand(DD)
          } else {
            var TD;
            null === (TD = this.sounds) || void 0 === TD || TD.readAhead(DD, ED)
          }
        }
        const vD = Math.min(ED, 250) / 1e3;
        this.emit(DD, vD, aD), mD && this.drips.update(DD, vD, this.frame)
      }
      dispose(DD) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(DD)
      }
      reset(DD) {
        var ED, aD;
        this.lights.clear(DD), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (ED = this.eye) || void 0 === ED || ED.reset(DD), null === (aD = this.sounds) || void 0 === aD || aD.stop()
      }
      startSweep(DD) {
        var ED;
        this.x0 = Math.floor(DD[0]) - 8, this.y0 = Math.floor(DD[1]) - 5, this.z0 = Math.floor(DD[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = DD[0], this.ear[1] = DD[1] + DE, this.ear[2] = DD[2], this.feetY = DD[1], this.band = 0, this.lights.Fy(this.x0, this.y0, this.z0, sE, 9), this.drips.beginSweep(), null === (ED = this.sounds) || void 0 === ED || ED.beginSweep(DD)
      }
      sweepBand(DD) {
        const {
          ids: ED,
          heights: aD,
          next: cD,
          nearNext: mD,
          ear: kD,
          x0: TD,
          y0: vD
        } = this, nD = this.z0 + this.band * IE, sD = Math.min(nD + IE, this.z0 + sE), ID = (sD - nD) * sE;
        DD.readColumnTops(TD, nD, TD + sE, sD, vD, vD + 9, this.lava, ED, aD);
        const uD = DD.drawsLoweredFluidTops();
        for (let jD = 0; jD < ID; jD++) {
          var yD;
          const sD = ED[jD];
          if (0 === sD) continue;
          this.lavaSeen = !0;
          const ID = TD + jD % sE,
            SD = aD[jD],
            CD = nD + Math.floor(jD / sE);
          if (this.lights.add(ID, vD, SD, CD), this.dripping && this.drips.consider(DD, ID, SD, CD), !DD.isBlockInLoadedChunk(ID, SD + 1, CD) || 0 !== DD.getBlockId(ID, SD + 1, CD)) continue;
          null === (yD = this.sounds) || void 0 === yD || yD.offer(ID, SD, CD, sD), this.seen++;
          const FD = this.seen <= uE ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            VD = SD + 1 - (uD ? (15 & this.fluidColumn[sD]) / 16 : 0);
          FD < uE && GE(cD, FD, ID, SD, CD, sD, VD);
          const eD = ID + .5 - kD[0],
            bD = CD + .5 - kD[2],
            WD = Math.max(Math.abs(VD - kD[1]), Math.abs(VD - this.feetY));
          if (eD * eD + WD * WD + bD * bD <= yE * yE) {
            this.nearSeen++;
            const DD = this.nearSeen <= uE ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            DD < uE && GE(mD, DD, ID, SD, CD, sD, VD)
          }
        }
        var SD, CD, FD;
        (this.band++, 4 === this.band) && (this.lights.finish(DD), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, uE), this.next = this.live, this.live = cD, this.nearCount = Math.min(this.nearSeen, uE), this.nearNext = this.nearLive, this.nearLive = mD, this.drips.endSweep(), null === (SD = this.sounds) || void 0 === SD || SD.endSweep(DD, cD, this.count, null !== (CD = null === (FD = this.eye) || void 0 === FD ? void 0 : FD.isInside) && void 0 !== CD && CD))
      }
      emit(DD, ED, aD) {
        const cD = this.count;
        if (0 === cD) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var mD;
        (this.emberBudget = HE(this.emberBudget, cD, 3, 4, ED), this.popBudget = HE(this.popBudget, this.nearCount, 14, .5, ED), this.smokeBudget = HE(this.smokeBudget, cD, 6, .6, ED), aD && this.emberBudget >= 1 && this.pickCell(DD, this.live, cD, 0) && this.embers.emit(DD, this.centre, this.frame) && this.emberBudget--, aD && this.smokeBudget >= 1 && this.pickCell(DD, this.live, cD, 0) && this.smoke.emit(DD, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(DD, this.nearLive, this.nearCount, .3) && (!aD || this.pops.emit(DD, this.centre, this.frame))) && (aD && this.popSmoke.emit(DD, this.centre, this.frame), null === (mD = this.sounds) || void 0 === mD || mD.pop(DD, this.centre), this.popBudget--)
      }
      pickCell(DD, ED, aD, cD) {
        const mD = Math.floor(Math.random() * aD),
          kD = ED.xs[mD],
          TD = ED.ys[mD],
          vD = ED.zs[mD];
        if (DD.getBlockId(kD, TD, vD) !== ED.blockIds[mD] || 0 !== DD.getBlockId(kD, TD + 1, vD)) return !1;
        const nD = this.centre;
        return nD[0] = kD + .5 + cD * (2 * Math.random() - 1), nD[1] = ED.surfaceYs[mD], nD[2] = vD + .5 + cD * (2 * Math.random() - 1), !0
      }
    }

    function HE(DD, ED, aD, cD, mD) {
      return Math.min(DD + Math.min(ED / aD, cD) * mD, 2)
    }

    function QE(DD, ED) {
      let aD;
      const mD = new KE(DD, new EE(DD, ED));
      return {
        onCreate(DD) {
          aD = DD, (0, cD.b)() && mD.drawNoParticles()
        },
        onAfterRender(DD) {
          mD.onAfterRender(aD, DD)
        },
        onClose() {
          mD.dispose(aD)
        }
      }
    }
  },
  66211: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => CD
    });
    const cD = "skyblockLoot";
    var mD = aD(3295),
      kD = aD(4700);

    function TD(DD, ED) {
      return [{
        timeFraction: 0,
        minColor: [255 * DD[0], 255 * DD[1], 255 * DD[2], 1],
        maxColor: [255 * ED[0], 255 * ED[1], 255 * ED[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const vD = [0, 0, 0],
      nD = {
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
        dir1: vD,
        dir2: vD,
        blendMode: kD.d.OneOne
      },
      sD = {
        ...nD,
        colorGradients: TD([1, .88, .38], [1, .65, .15])
      },
      ID = {
        ...nD,
        colorGradients: TD([.55, .95, 1], [.9, 1, 1])
      },
      uD = [.5, .5, .5],
      yD = {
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
        colorGradients: TD([1, .12, .12], [1, .35, .2]),
        blendMode: kD.d.OneOne
      };
    class SD {
      constructor(DD) {
        this.onlyOwn = DD, this.drops = new Map
      }
      Wy(DD, ED) {
        if ("overflowFlash" === ED.kind) {
          const [aD, cD, mD] = ED.position, kD = DD.createParticles(yD, {
            pos: [aD, cD, mD],
            half: uD
          });
          return kD.emit(18), void kD.stop()
        }
        this.drops.has(ED.itemId) || !DD.isLocalPlayer(ED.owner) && this.onlyOwn() || this.drops.set(ED.itemId, {
          owner: ED.owner,
          cosmetic: ED.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      My(DD) {
        if (0 === this.drops.size) return;
        const ED = performance.now(),
          aD = DD.getCameraPosition();
        let cD = 0;
        for (const kD of this.drops.values()) null !== kD.particles && cD++;
        for (const [kD, TD] of this.drops) {
          const vD = DD.getPositionView(kD);
          if (null === vD) {
            var mD;
            if (TD.seen || ED - TD.markedAt > 5e3) null !== TD.particles && cD--, null === (mD = TD.particles) || void 0 === mD || mD.stop(), this.drops.delete(kD);
            continue
          }
          TD.cosmetic || !DD.isLocalPlayer(TD.owner) || TD.pickupDelayCleared || (DD.clearPickupDelay(kD), TD.pickupDelayCleared = !0);
          const nD = TD.lastPosition,
            uD = TD.seen && (vD[0] - nD[0]) ** 2 + (vD[1] - nD[1]) ** 2 + (vD[2] - nD[2]) ** 2 > 4e-4,
            yD = (vD[0] - aD[0]) ** 2 + (vD[1] - aD[1]) ** 2 + (vD[2] - aD[2]) ** 2 < 2025;
          TD.seen = !0, nD[0] = vD[0], nD[1] = vD[1], nD[2] = vD[2], uD && (TD.lastMovingAt = ED), null !== TD.particles && (!yD || ED - TD.lastMovingAt > 500) && (TD.particles.stop(), TD.particles = null, cD--), uD && yD && null === TD.particles && cD < 32 && (TD.particles = DD.createParticles(TD.cosmetic ? ID : sD, {
            pos: vD
          }), cD++), null !== TD.particles && (TD.particles.moveTo(vD), TD.particles.setEmitRate(uD ? 12 : 0)), !uD && null === TD.particles && ED - Math.max(TD.lastMovingAt, TD.markedAt) > 2e3 && this.drops.delete(kD)
        }
      }
      dispose() {
        for (const ED of this.drops.values()) {
          var DD;
          null === (DD = ED.particles) || void 0 === DD || DD.stop()
        }
        this.drops.clear()
      }
    }

    function CD() {
      let DD, ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mD.h;
      const aD = new SD(ED);
      return {
        onCreate(ED) {
          DD = ED
        },
        onReceivedMessageFromServer(ED, mD) {
          ED === cD && aD.Wy(DD, mD)
        },
        My() {
          aD.My(DD)
        },
        onClose() {
          aD.dispose()
        }
      }
    }
  },
  66197: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      h: () => vD,
      l: () => mD
    });
    const cD = 1 / .6;

    function mD(DD, ED, aD) {
      return {
        at: DD,
        colours: [ED, aD],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const kD = {
      kind: "smokePuff"
    };

    function TD(DD) {
      const [
        [ED, aD, cD],
        [mD, kD, TD]
      ] = DD.colours, [vD, nD] = "number" === typeof DD.alpha ? [DD.alpha, DD.alpha] : DD.alpha, sD = {
        minColor: [ED, aD, cD, vD],
        maxColor: [mD, kD, TD, nD]
      }, ID = [{
        timeFraction: 0,
        ...sD
      }];
      return DD.hold && ID.push({
        timeFraction: DD.hold,
        ...sD
      }), ID.push({
        timeFraction: 1,
        minColor: [ED, aD, cD, 0],
        maxColor: [mD, kD, TD, 0]
      }), ID
    }
    class vD {
      constructor(DD, ED, aD) {
        this.style = DD, this.capacity = ED, this.half = aD, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(DD, ED, aD) {
        var cD;
        let mD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (aD === this.lastFrame) return !1;
        if (this.lastFrame = aD, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const kD = null !== (cD = this.particles) && void 0 !== cD ? cD : this.make(DD, ED, aD);
        return kD && (kD.moveTo(ED, this.half), kD.emit(mD)), !0
      }
      make(DD, ED, aD) {
        if (aD - this.failedFrame < this.retryFrames && aD >= this.failedFrame) return null;
        const mD = DD.createParticles(function(DD, ED) {
          var aD, mD;
          return {
            texture: null !== (aD = DD.texture) && void 0 !== aD ? aD : DD.soft ? kD : "square_particle",
            capacity: ED,
            minLifeTime: DD.life[0] / cD,
            maxLifeTime: DD.life[1] / cD,
            minEmitPower: DD.power[0] * cD,
            maxEmitPower: DD.power[1] * cD,
            minSize: DD.size[0],
            maxSize: DD.size[1],
            emitRate: 0,
            gravity: [0, DD.lift * cD * cD, 0],
            dir1: [-DD.spread, 1, -DD.spread],
            dir2: [DD.spread, 1, DD.spread],
            colorGradients: DD.ramp ? (mD = DD.ramp, mD.map((DD => {
              let {
                at: ED,
                colours: [
                  [aD, cD, mD],
                  [kD, TD, vD]
                ],
                alpha: nD
              } = DD;
              return {
                timeFraction: ED,
                minColor: [aD, cD, mD, nD],
                maxColor: [kD, TD, vD, nD]
              }
            }))) : TD(DD),
            blendMode: DD.blendMode,
            shrinkFrom: DD.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: ED,
          half: this.half
        });
        return mD.isLive() ? (this.retryFrames = 0, this.particles = mD, mD) : (mD.dispose(), this.failedFrame = aD, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var DD;
        null === (DD = this.particles) || void 0 === DD || DD.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  45022: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD
    });
    var cD = aD(925),
      mD = aD(104);
    const kD = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function TD() {
      return "undefined" !== typeof window && (DD = (0, mD.isMobile)(), ED = (0, cD.b)(), DD && null !== ED && kD.has(ED));
      var DD, ED
    }
  },
  66225: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD,
      f: () => vD
    });
    var cD = aD(10504),
      mD = aD(10559),
      kD = aD(10564);
    const TD = mD.n.map((DD => {
      let {
        dx: ED,
        dz: aD
      } = DD;
      return [ED, 0, aD]
    }));

    function vD(DD) {
      const ED = cD.m[DD];
      return !!ED && DD !== cD.d && !ED.model && !ED.xy && !1 !== ED.solid && !ED.oR
    }
    class nD {
      constructor(DD) {
        this.model = DD, this.reshapeOffsets = [...TD, [0, -1, 0]]
      }
      handles(DD) {
        const ED = cD.m[DD];
        return (null === ED || void 0 === ED ? void 0 : ED.model) === this.model && void 0 !== ED.attachedTop
      }
      affects(DD) {
        return this.handles(DD) || vD(DD) || (0, kD.o)(cD.m[DD])
      }
      shape(DD, ED, aD, TD, nD) {
        let sD = this.handles(DD(ED, aD + 1, TD)) ? mD.j : 0;
        return mD.n.forEach(((nD, ID) => {
          let {
            dx: uD,
            dz: yD
          } = nD;
          const SD = DD(ED + uD, aD, TD + yD);
          (this.handles(SD) || vD(SD) || function(DD, ED) {
            const aD = cD.m[DD];
            return (0, kD.o)(aD) && (0, kD.g)(aD.meta.rot) === (0 !== mD.n[ED].dx)
          }(SD, ID)) && (sD |= 1 << ID)
        })), (0, cD.q)((0, mD.m)(cD.m[nD].meta.rootName, sD))
      }
    }
  },
  8643: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      d: () => cD,
      h: () => kD,
      k: () => nD,
      n: () => TD
    });
    const cD = ["sine", "triangle", "square", "sawtooth"],
      mD = 55,
      kD = {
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

    function TD(DD) {
      return "string" !== typeof DD ? DD : Object.hasOwn(kD, DD) ? kD[DD] : null
    }

    function vD(DD, ED, aD) {
      return Math.min(aD, Math.max(ED, DD))
    }

    function nD(DD) {
      const ED = vD(DD.durationMs, 10, 500),
        aD = vD(DD.attackMs, 0, ED),
        {
          intonation: mD
        } = DD;
      return {
        waveform: cD.includes(DD.waveform) ? DD.waveform : "sine",
        pitchHz: vD(DD.pitchHz, 20, 4e3),
        glideSemitones: vD(DD.glideSemitones, -24, 24),
        durationMs: ED,
        attackMs: aD,
        releaseMs: vD(DD.releaseMs, 0, ED - aD),
        lowpassHz: null === DD.lowpassHz ? null : vD(DD.lowpassHz, 20, 2e4),
        volume: vD(DD.volume, 0, 2),
        intonation: {
          variationSemitones: vD(mD.variationSemitones, 0, 6),
          declineSemitones: vD(mD.declineSemitones, 0, 12),
          questionRiseSemitones: vD(mD.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: vD(mD.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: vD(DD.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);