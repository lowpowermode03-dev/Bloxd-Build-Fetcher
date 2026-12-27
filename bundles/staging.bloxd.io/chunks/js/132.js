export const id = 132;
export const ids = [132];
export const modules = {
  8425: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => tZ,
      h: () => EZ
    });
    var aZ = QZ(8434),
      sZ = QZ(481);
    const GZ = 120,
      pZ = 260,
      yZ = 1.15,
      rZ = 1.2,
      NZ = 2,
      gZ = 1.08,
      IZ = .8,
      CZ = .95,
      KZ = 8,
      vZ = "[\"')\\]\u300d\u300f\uff09]*",
      uZ = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${vZ}$`),
      qZ = new RegExp(`[?\uff1f]${vZ}$`),
      zZ = new RegExp(`[!\uff01]${vZ}$`),
      hZ = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      oZ = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      nZ = new RegExp(`[${oZ}]`),
      JZ = new RegExp(`[${oZ}]|[^${oZ}]+`, "g"),
      cZ = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function bZ(ZZ) {
      let fZ = 2166136261;
      for (let QZ = 0; QZ < ZZ.length; QZ++) fZ ^= ZZ.charCodeAt(QZ), fZ = Math.imul(fZ, 16777619);
      return (fZ >>> 0) / 4294967295 * 2 - 1
    }

    function AZ(ZZ) {
      var fZ;
      if (nZ.test(ZZ)) return 1;
      const QZ = ZZ.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        aZ = QZ.replace(/[^0-9]/g, "");
      if (aZ.length > 0 && !/\p{L}/u.test(QZ)) return Math.min(aZ.length, 4);
      const sZ = null !== (fZ = QZ.match(cZ)) && void 0 !== fZ ? fZ : [];
      if (0 === sZ.length) {
        var GZ, pZ;
        const ZZ = null !== (GZ = null === (pZ = QZ.match(/\p{L}/gu)) || void 0 === pZ ? void 0 : pZ.length) && void 0 !== GZ ? GZ : 0;
        return 0 === ZZ ? 0 : Math.min(Math.max(1, Math.round(ZZ / 2.5)), KZ)
      }
      const yZ = QZ.replace(/[^\p{L}]/gu, ""),
        rZ = sZ.length > 1 && "e" === sZ.at(-1) && yZ.endsWith("e") && !yZ.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ZZ.replace(/[^\p{L}]/gu, ""));
      return Math.min(sZ.length - (rZ ? 1 : 0), KZ)
    }

    function WZ(ZZ) {
      return ZZ.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function SZ(ZZ) {
      const fZ = ZZ.replace(/[^\p{L}]/gu, "");
      return fZ.length >= 2 && fZ === fZ.toUpperCase() && fZ !== fZ.toLowerCase()
    }

    function LZ(ZZ, fZ) {
      var QZ;
      const KZ = fZ && (0, aZ.k)(fZ),
        vZ = null !== (QZ = null === KZ || void 0 === KZ ? void 0 : KZ.syllableMs) && void 0 !== QZ ? QZ : aZ.c,
        oZ = function(ZZ) {
          const fZ = [];
          for (const aZ of (0, sZ.Bc)(ZZ))
            if ("string" === typeof aZ)
              for (const ZZ of aZ.split(/(\s+)/)) {
                if ("" === ZZ) continue;
                if (/^\s+$/.test(ZZ)) {
                  fZ.push({
                    kind: "space",
                    text: ZZ
                  });
                  continue
                }
                if (!nZ.test(ZZ)) {
                  fZ.push({
                    kind: "word",
                    text: ZZ,
                    delayMs: 0
                  });
                  continue
                }
                let aZ = !0;
                for (const sZ of null !== (QZ = ZZ.match(JZ)) && void 0 !== QZ ? QZ : []) {
                  var QZ;
                  const ZZ = fZ.at(-1);
                  aZ || "word" !== (null === ZZ || void 0 === ZZ ? void 0 : ZZ.kind) || nZ.test(sZ) || /[\p{L}\p{N}]/u.test(sZ) ? (aZ || fZ.push({
                    kind: "space",
                    text: "\u200b"
                  }), fZ.push({
                    kind: "word",
                    text: sZ,
                    delayMs: 0
                  }), aZ = !1) : ZZ.text += sZ
                }
              } else fZ.push({
                kind: "icon",
                text: aZ.icon,
                delayMs: 0
              });
          return fZ
        }(ZZ),
        cZ = [];
      let LZ = [];
      for (const aZ of oZ) "space" !== aZ.kind && (LZ.push(aZ), uZ.test(aZ.text) && (cZ.push(LZ), LZ = []));
      cZ.push(LZ);
      const eZ = [];
      let MZ = 0;
      for (const aZ of cZ) {
        var XZ, dZ;
        const ZZ = null !== (XZ = null === (dZ = aZ.at(-1)) || void 0 === dZ ? void 0 : dZ.text) && void 0 !== XZ ? XZ : "",
          fZ = qZ.test(ZZ),
          QZ = zZ.test(ZZ),
          sZ = aZ.map((ZZ => "word" === ZZ.kind ? AZ(ZZ.text) : 1)),
          oZ = sZ.findLastIndex((ZZ => ZZ > 0));
        for (const [qZ, zZ] of aZ.entries()) {
          const ZZ = "word" === zZ.kind,
            aZ = sZ[qZ];
          zZ.delayMs = MZ;
          for (let sZ = 0; KZ && sZ < aZ; sZ++) {
            const {
              intonation: GZ
            } = KZ;
            let pZ = oZ > 0 ? -GZ.declineSemitones * (qZ / oZ) : 0;
            pZ += bZ(`${WZ(zZ.text)}|${sZ}`) * GZ.variationSemitones;
            const uZ = Math.min(1, GZ.variationSemitones);
            let hZ = KZ.glideSemitones,
              nZ = 1;
            QZ && (pZ += GZ.exclaimLiftSemitones, nZ *= yZ), fZ && qZ === oZ && (pZ += GZ.questionRiseSemitones * (aZ > 1 ? .5 + .5 * sZ / (aZ - 1) : 1), sZ === aZ - 1 && (hZ = Math.abs(hZ) + GZ.questionRiseSemitones / 2)), ZZ && SZ(zZ.text) && (pZ += NZ * uZ, nZ *= rZ), aZ > 1 && 0 === sZ && (pZ += IZ * uZ, nZ *= gZ), eZ.push({
              atMs: MZ + sZ * vZ,
              semitones: pZ,
              glideSemitones: hZ,
              durationMs: sZ < aZ - 1 ? Math.min(KZ.durationMs, vZ * CZ) : KZ.durationMs,
              level: nZ
            })
          }
          MZ += aZ * vZ + (uZ.test(zZ.text) ? pZ : hZ.test(zZ.text) ? GZ : 0)
        }
      }
      return {
        pieces: oZ.map((ZZ => "space" === ZZ.kind ? ZZ : "icon" === ZZ.kind ? {
          kind: "icon",
          icon: ZZ.text,
          delayMs: ZZ.delayMs
        } : {
          kind: "word",
          text: ZZ.text,
          delayMs: ZZ.delayMs
        })),
        blips: eZ
      }
    }
    var eZ = QZ(1509),
      MZ = QZ(1559),
      XZ = QZ(2645);

    function dZ(ZZ) {
      if ("string" === typeof ZZ) return ZZ;
      const fZ = MZ.f.get().getCurrentLanguageCode();
      return (0, eZ.z)(fZ, ZZ.translationKey, (0, eZ.v)(ZZ.params, XZ.b.shown))
    }

    function EZ(ZZ) {
      const fZ = void 0 === ZZ.voice ? null : (0, aZ.n)(ZZ.voice),
        QZ = fZ && (0, aZ.k)(fZ);
      return {
        plan: LZ(dZ(ZZ.line), QZ),
        synth: QZ
      }
    }

    function tZ(ZZ) {
      const fZ = [];
      let QZ = [];
      for (const [sZ, GZ] of ZZ.entries()) {
        var aZ;
        "space" === GZ.kind && (" " !== GZ.text || "icon" !== (null === (aZ = ZZ[sZ + 1]) || void 0 === aZ ? void 0 : aZ.kind)) ? (QZ.length > 0 && fZ.push(QZ), fZ.push([GZ]), QZ = []) : QZ.push(GZ)
      }
      return QZ.length > 0 && fZ.push(QZ), fZ
    }
  },
  65982: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => hf
    });
    var aZ = QZ(44712),
      sZ = QZ(3988),
      GZ = QZ(10348),
      pZ = QZ(10264);
    const yZ = GZ.p.map((ZZ => {
        const fZ = (0, GZ.m)(ZZ.source, ZZ.reach).map((ZZ => pZ.j[ZZ].id)),
          QZ = "water" === ZZ.family;
        return Object.freeze({
          name: ZZ.kind,
          family: ZZ.family,
          reach: ZZ.reach,
          stepTicks: QZ ? 5 : 10,
          slopeDistance: QZ ? 4 : 2,
          sourceId: pZ.j[ZZ.source].id,
          fallingId: pZ.j[(0, GZ.j)(ZZ.source)].id,
          flowingIds: Object.freeze(fZ),
          makesSources: "placedWater" === ZZ.kind,
          stillId: pZ.j[ZZ.still].id
        })
      })),
      rZ = new Map;
    for (const of of yZ) rZ.set(of.sourceId, Object.freeze({
      kind: of,
      state: "source",
      distance: 0
    })), rZ.set(of.fallingId, Object.freeze({
      kind: of,
      state: "falling",
      distance: 0
    })), of.flowingIds.forEach(((ZZ, fZ) => {
      rZ.set(ZZ, Object.freeze({
        kind: of,
        state: "flowing",
        distance: fZ + 1
      }))
    }));
    const NZ = new Uint8Array(65536);
    for (const [of, nf] of rZ) NZ[of] = "source" === nf.state ? 1 : 2;
    const gZ = new Map;
    for (const of of yZ) gZ.set(of.stillId, of.family);
    pZ.j.Obsidian.id, pZ.j["Messy Stone"].id;

    function IZ(ZZ, fZ) {
      return fZ && "water" === ZZ ? 2 : 0
    }

    function CZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KZ() + 1,
        fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GZ.g,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : GZ.c;
      const aZ = new Uint8Array(ZZ);
      for (const GZ of yZ) {
        const pZ = ("water" === GZ.family ? 1 : 2) << 4,
          yZ = fZ && "water" === GZ.family ? 128 : 0,
          NZ = pZ | yZ | IZ(GZ.family, fZ);
        for (const fZ of [GZ.stillId, GZ.sourceId]) fZ < ZZ && (aZ[fZ] = NZ);
        for (const fZ of [GZ.fallingId, ...GZ.flowingIds]) fZ < ZZ && (aZ[fZ] = QZ ? pZ | yZ | 64 | ("flowing" !== (sZ = rZ.get(fZ)).state ? 0 : 2 + Math.round(12 * sZ.distance / sZ.kind.reach)) : NZ)
      }
      var sZ;
      return aZ
    }

    function KZ() {
      let ZZ = 0;
      for (const fZ of yZ) ZZ = Math.max(ZZ, fZ.stillId, fZ.sourceId, fZ.fallingId, ...fZ.flowingIds);
      return ZZ
    }
    var vZ = QZ(65973),
      uZ = QZ(45861);
    class qZ {
      constructor() {
        this.bounds = new Int32Array(6 * uZ.f), this.next = new Float64Array(4 * uZ.f), this.sent = new Float64Array(4 * uZ.f), this.yV = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      KC(ZZ, fZ, QZ, aZ, sZ) {
        this.midX = ZZ + aZ / 2, this.midY = fZ + sZ / 2, this.midZ = QZ + aZ / 2;
        const GZ = this.bounds;
        for (let pZ = 0; pZ < GZ.length; pZ += 6) GZ[pZ] = GZ[pZ + 1] = GZ[pZ + 2] = 2147483647, GZ[pZ + 3] = GZ[pZ + 4] = GZ[pZ + 5] = -2147483648
      }
      add(ZZ, fZ, QZ, aZ) {
        const sZ = (ZZ >= this.midX ? 1 : 0) | (QZ >= this.midY ? 2 : 0) | (aZ >= this.midZ ? 4 : 0),
          GZ = this.bounds,
          pZ = 6 * sZ;
        GZ[pZ] = Math.min(GZ[pZ], ZZ), GZ[pZ + 1] = Math.min(GZ[pZ + 1], fZ), GZ[pZ + 2] = Math.min(GZ[pZ + 2], aZ), GZ[pZ + 3] = Math.max(GZ[pZ + 3], ZZ), GZ[pZ + 4] = Math.max(GZ[pZ + 4], QZ), GZ[pZ + 5] = Math.max(GZ[pZ + 5], aZ)
      }
      finish(ZZ) {
        const fZ = this.bounds,
          QZ = this.next;
        QZ.fill(0);
        let aZ = 0;
        for (let sZ = 0; sZ < fZ.length; sZ += 6) {
          if (fZ[sZ] > fZ[sZ + 3]) continue;
          const ZZ = fZ[sZ + 3] + 1 - fZ[sZ],
            GZ = fZ[sZ + 4] + 1 - fZ[sZ + 1],
            pZ = fZ[sZ + 5] + 1 - fZ[sZ + 2],
            yZ = 4 * aZ;
          QZ[yZ] = fZ[sZ] + ZZ / 2, QZ[yZ + 1] = fZ[sZ + 1] + GZ / 2, QZ[yZ + 2] = fZ[sZ + 2] + pZ / 2, QZ[yZ + 3] = Math.sqrt(ZZ * ZZ + GZ * GZ + pZ * pZ) / 2 + 8, aZ++
        }
        this.send(ZZ, aZ)
      }
      clear(ZZ) {
        this.next.fill(0), this.send(ZZ, 0)
      }
      send(ZZ, fZ) {
        const {
          next: QZ,
          sent: aZ
        } = this;
        let sZ = fZ === this.yV;
        for (let GZ = 0; sZ && GZ < QZ.length; GZ++) sZ = QZ[GZ] === aZ[GZ];
        sZ || (aZ.set(QZ), this.yV = fZ, ZZ.setLavaLights(aZ, fZ))
      }
    }
    var zZ = QZ(65990);
    const hZ = 16,
      oZ = Math.sqrt(16 / 24),
      nZ = .05,
      JZ = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      cZ = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: sZ.d.Standard,
        soft: !1
      },
      bZ = {
        colours: JZ,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...cZ,
        hold: .95
      },
      AZ = {
        ...bZ,
        life: [oZ, oZ],
        lift: -24,
        hold: .7
      };

    function WZ(ZZ) {
      return Math.sqrt(2 * (ZZ / 4 - nZ) / 24)
    }

    function SZ(ZZ) {
      const fZ = pZ.j[ZZ];
      return 0 !== ZZ && !fZ.model && !fZ.iC && !fZ.transTex
    }
    const LZ = [(0, vZ.k)(0, ...JZ), (0, vZ.k)(.35, [228, 92, 24], [220, 84, 22]), (0, vZ.k)(.85, [206, 70, 18], [198, 64, 16]), (0, vZ.k)(1, [196, 62, 16], [188, 56, 14])],
      eZ = {
        ...cZ,
        ramp: LZ,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      MZ = [0, 0, 0];
    var XZ = function(ZZ) {
      return ZZ[ZZ.Free = 0] = "Free", ZZ[ZZ.Hanging = 1] = "Hanging", ZZ[ZZ.Falling = 2] = "Falling", ZZ
    }(XZ || {});

    function dZ() {
      return {
        xs: new Int32Array(hZ),
        ys: new Int32Array(hZ),
        zs: new Int32Array(hZ),
        ceilings: new Uint16Array(hZ)
      }
    }
    class EZ {
      constructor(ZZ, fZ) {
        this.lava = ZZ, this.fluidColumn = fZ, this.hang = new vZ.i(bZ, 4, MZ), this.land = new vZ.i(eZ, 4, MZ), this.falls = Array.from({
          length: 33
        }, ((ZZ, fZ) => new vZ.i(function(ZZ) {
          if (0 === ZZ) return AZ;
          const fZ = WZ(ZZ) + .05;
          return {
            ...AZ,
            life: [fZ, fZ],
            hold: .9
          }
        }(fZ), 4, MZ))), this.live = dZ(), this.count = 0, this.next = dZ(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: XZ.Free,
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
      consider(ZZ, fZ, QZ, aZ) {
        let sZ = QZ;
        for (; sZ > QZ - 2 + 1 && this.lava[ZZ.getBlockId(fZ, sZ - 1, aZ)];) sZ--;
        const GZ = sZ - 1,
          pZ = ZZ.getBlockId(fZ, GZ, aZ);
        if (!(0, zZ.h)(pZ) || !this.dripsUnder(ZZ, fZ, GZ, aZ)) return;
        this.seen++;
        const yZ = this.seen <= hZ ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (yZ < hZ) {
          const ZZ = this.next;
          ZZ.xs[yZ] = fZ, ZZ.ys[yZ] = GZ, ZZ.zs[yZ] = aZ, ZZ.ceilings[yZ] = pZ
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, hZ);
        const ZZ = this.next;
        this.next = this.live, this.live = ZZ
      }
      update(ZZ, fZ, QZ) {
        this.active > 0 && this.step(ZZ, fZ, QZ), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * fZ, 1), this.budget >= 1 && this.active < 4 && this.start(ZZ, QZ) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const ZZ of this.drips) ZZ.phase = XZ.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const ZZ of this.falls) ZZ.dispose()
      }
      dripsUnder(ZZ, fZ, QZ, aZ) {
        return 0 === ZZ.getBlockId(fZ, QZ - 1, aZ) && ZZ.isBlockInLoadedChunk(fZ, QZ - 1, aZ)
      }
      start(ZZ, fZ) {
        const QZ = Math.floor(Math.random() * this.count),
          aZ = this.live,
          sZ = aZ.xs[QZ],
          GZ = aZ.ys[QZ],
          yZ = aZ.zs[QZ];
        if (ZZ.getBlockId(sZ, GZ, yZ) !== aZ.ceilings[QZ] || !this.lava[ZZ.getBlockId(sZ, GZ + 1, yZ)] || !this.dripsUnder(ZZ, sZ, GZ, yZ)) return !1;
        const rZ = this.drips.find((ZZ => ZZ.phase === XZ.Free)),
          NZ = rZ.at;
        if (NZ[0] = sZ + .5 + .35 * (2 * Math.random() - 1), NZ[1] = GZ - nZ, NZ[2] = yZ + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(ZZ, NZ, fZ)) return !1;
        rZ.phase = XZ.Hanging, rZ.timer = 2, rZ.drop = 0, rZ.speck = !1;
        let gZ = 0;
        for (let IZ = GZ - 2; IZ > GZ - 1 - 8; IZ--) {
          const fZ = ZZ.getBlockId(sZ, IZ, yZ);
          if (0 !== fZ) {
            if (pZ.j[fZ].iC) {
              const QZ = !SZ(gZ) && fZ < this.fluidColumn.length && ZZ.drawsLoweredFluidTops() ? 15 & this.fluidColumn[fZ] : 0;
              rZ.drop = Math.ceil((16 * (GZ - IZ - 1) + QZ) / 4);
              break
            }
            if (ZZ.isSolidToPlayerBlockId(fZ)) {
              rZ.speck = (0, zZ.h)(fZ), rZ.drop = 4 * (GZ - IZ - (rZ.speck ? 1 : 0));
              break
            }
            gZ = fZ
          } else gZ = fZ
        }
        return this.active++, !0
      }
      step(ZZ, fZ, QZ) {
        for (const aZ of this.drips) {
          if (aZ.phase === XZ.Free) continue;
          if (aZ.timer -= fZ, aZ.timer > 0) continue;
          if (aZ.phase === XZ.Hanging) {
            this.falls[aZ.drop].emit(ZZ, aZ.at, QZ) && (aZ.phase = XZ.Falling, aZ.timer = aZ.drop ? WZ(aZ.drop) + .05 : oZ);
            continue
          }
          const sZ = this.at;
          sZ[0] = aZ.at[0], sZ[1] = aZ.at[1] + nZ - aZ.drop / 4 + .03, sZ[2] = aZ.at[2], aZ.speck && !this.land.emit(ZZ, sZ, QZ) || (aZ.phase = XZ.Free, this.active--)
        }
      }
    }
    class tZ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = ZZ, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(ZZ, fZ, QZ) {
        if (ZZ === this.in) return !1;
        if (this.in = ZZ, ZZ) {
          const ZZ = QZ - this.outSinceMs;
          return this.fresh = Number.isNaN(ZZ) || ZZ >= 1e3 - this.marginMs, this.inSinceMs = QZ, !1
        }
        const aZ = QZ - this.inSinceMs;
        this.outSinceMs = QZ;
        const sZ = this.marginMs;
        return fZ && aZ >= 250 - sZ && (this.fresh || aZ >= 1500 - sZ)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class iZ {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(ZZ, fZ, QZ) {
        return ZZ ? (this.outSinceMs = -1 / 0, this.redip && QZ - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = QZ), QZ - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = QZ), QZ - this.outSinceMs >= (fZ ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = QZ), !1))
      }
      lift(ZZ) {
        this.reset(), this.redip = !0, this.dryFromMs = ZZ
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class HZ {
      constructor(ZZ, fZ) {
        this.localPlayerId = ZZ, this.lava = fZ, this.hold = new iZ, this.surface = new tZ(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(ZZ, fZ) {
        const QZ = this.inLava(ZZ);
        if (this.surface.update(QZ, !0, fZ) && this.hold.isIn) return this.hold.lift(fZ), ZZ.setLavaMuffle(!1), !0;
        const aZ = !QZ && this.hold.isIn && ZZ.isAlive(this.localPlayerId) && this.bodyInLava(ZZ);
        return !!this.hold.update(QZ, aZ, fZ) && (ZZ.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(ZZ) {
        this.hold.isIn && ZZ.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(ZZ) {
        const fZ = ZZ.getCameraPosition(),
          QZ = Math.floor(fZ[0]),
          aZ = Math.floor(fZ[1]),
          sZ = Math.floor(fZ[2]);
        return !!(Number.isFinite(QZ) && Number.isFinite(aZ) && Number.isFinite(sZ)) && (0 !== this.lava[ZZ.getBlockId(QZ, aZ, sZ)] && ZZ.isAlive(this.localPlayerId))
      }
      bodyInLava(ZZ) {
        const fZ = ZZ.getPositionView(this.localPlayerId);
        if (!fZ) return !1;
        const QZ = Math.floor(fZ[0]),
          aZ = Math.floor(fZ[1]),
          sZ = Math.floor(fZ[2]);
        return 0 !== this.lava[ZZ.getBlockId(QZ, aZ, sZ)] || 0 !== this.lava[ZZ.getBlockId(QZ, aZ + 1, sZ)]
      }
    }
    var PZ = QZ(913),
      UZ = QZ(13968),
      kZ = QZ(23);
    const VZ = [.5, .75],
      DZ = [.9, 1.1],
      YZ = PZ.h.qv * PZ.h.playerEyeToHeightRatio;
    class OZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TZ;
        this.localPlayerId = ZZ, this.ambientLoops = fZ, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          Hf: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var ZZ, fZ;
          null === (ZZ = this.loops[0]) || void 0 === ZZ || ZZ.setRelativeVolume(this.levels[0]), null === (fZ = this.loops[1]) || void 0 === fZ || fZ.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(ZZ, fZ, QZ) {
        lZ(this.ear, ZZ[0], ZZ[1] + YZ, ZZ[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - fZ, .001)), this.upStretch = Math.max(1, 9 / Math.max(QZ + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(ZZ, fZ, QZ, aZ) {
        if (!this.loopsOn) return;
        const sZ = this.earSq(ZZ + .5, fZ + 1, QZ + .5);
        sZ < this.nearestSq && (this.nearestSq = sZ, lZ(this.nearest, ZZ + .5, fZ + 1, QZ + .5), lZ(this.nearestCell, ZZ, fZ, QZ), this.nearestId = aZ)
      }
      endSweep(ZZ, fZ, QZ, aZ) {
        const sZ = this.nearestSq < 81;
        this.loopsOn && (sZ || aZ) ? (sZ || (lZ(this.nearest, this.ear[0], this.ear[1] - YZ, this.ear[2]), this.nearestId = -1), this.loops[1] && RZ(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < RZ(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), mZ(this.secondCell, this.firstCell), this.secondId = this.firstId, mZ(this.second, this.placed[1])), this.place(ZZ, 0, this.nearest, aZ ? .6 : 0), mZ(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(ZZ, fZ, QZ) ? this.place(ZZ, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(ZZ, fZ) {
        var QZ;
        if (RZ(fZ[0], fZ[1], fZ[2], this.ear) > 36) return;
        const aZ = (0, UZ.g)("lavaPop");
        aZ && (mZ(this.popAt, fZ), null === (QZ = ZZ.playSound(this.localPlayerId, aZ, xZ(VZ), xZ(DZ), this.popSettings)) || void 0 === QZ || QZ.setPannerAttr(FZ))
      }
      loopAt(ZZ) {
        return this.loops[ZZ] ? this.placed[ZZ] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (kZ.l.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (kZ.l.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(ZZ, fZ, QZ) {
        let {
          xs: aZ,
          ys: sZ,
          zs: GZ,
          blockIds: pZ
        } = fZ, yZ = -1, rZ = 81;
        for (let uZ = 0; uZ < QZ; uZ++) {
          const ZZ = aZ[uZ] + .5,
            fZ = sZ[uZ] + 1,
            QZ = GZ[uZ] + .5;
          if (RZ(ZZ, fZ, QZ, this.nearest) < 25) continue;
          const pZ = this.earSq(ZZ, fZ, QZ);
          pZ < rZ && (rZ = pZ, yZ = uZ)
        }
        const [NZ, gZ, IZ] = this.secondCell, [CZ, KZ, vZ] = this.second;
        return !!(this.loops[1] && ZZ.getBlockId(NZ, gZ, IZ) === this.secondId && 0 === ZZ.getBlockId(NZ, gZ + 1, IZ) && RZ(CZ, KZ, vZ, this.nearest) >= 25 && Math.sqrt(this.earSq(CZ, KZ, vZ)) < Math.min(9, Math.sqrt(rZ) + 2)) || !(yZ < 0) && (lZ(this.secondCell, aZ[yZ], sZ[yZ], GZ[yZ]), this.secondId = pZ[yZ], lZ(this.second, aZ[yZ] + .5, sZ[yZ] + 1, GZ[yZ] + .5), !0)
      }
      place(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const sZ = Math.sqrt(this.earSq(QZ[0], QZ[1], QZ[2])),
          GZ = Math.max(0, Math.min(1, (9 - sZ) / 5)),
          pZ = Math.sqrt(RZ(QZ[0], QZ[1] + YZ, QZ[2], this.ear)),
          yZ = Math.max(aZ, .6 * GZ * Math.min(1, 4 / pZ));
        mZ(this.placed[fZ], QZ);
        const rZ = this.loops[fZ];
        rZ ? Math.abs(yZ - this.levels[fZ]) > .002 && (this.levels[fZ] = yZ, rZ.setRelativeVolume(yZ)) : (this.levels[fZ] = yZ, this.loops[fZ] = ZZ.playSound(this.localPlayerId, "lavaNear", yZ, 1, void 0, !0), this.volumeWatch ??= kZ.l.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= kZ.l.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(ZZ, fZ, QZ) {
        const aZ = fZ - this.ear[1];
        return (ZZ - this.ear[0]) ** 2 + (aZ * (aZ > 0 ? this.upStretch : this.downStretch)) ** 2 + (QZ - this.ear[2]) ** 2
      }
      stopLoop(ZZ) {
        var fZ;
        null === (fZ = this.loops[ZZ]) || void 0 === fZ || fZ.stop(), this.loops[ZZ] = null
      }
    }
    const FZ = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function TZ() {
      return !0
    }

    function RZ(ZZ, fZ, QZ, aZ) {
      return (ZZ - aZ[0]) ** 2 + (fZ - aZ[1]) ** 2 + (QZ - aZ[2]) ** 2
    }

    function mZ(ZZ, fZ) {
      ZZ[0] = fZ[0], ZZ[1] = fZ[1], ZZ[2] = fZ[2]
    }

    function lZ(ZZ, fZ, QZ, aZ) {
      ZZ[0] = fZ, ZZ[1] = QZ, ZZ[2] = aZ
    }

    function xZ(ZZ) {
      let [fZ, QZ] = ZZ;
      return fZ + Math.random() * (QZ - fZ)
    }
    const wZ = 17,
      jZ = Math.ceil(4.25),
      BZ = 64,
      Zf = 6 - .3 * Math.SQRT2,
      ff = {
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
        blendMode: sZ.d.Add,
        soft: !1
      },
      Qf = {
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
        blendMode: sZ.d.Add,
        soft: !1
      },
      af = {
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
        blendMode: sZ.d.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      sf = {
        ...af,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Gf = [.45, 0, .45],
      pf = [.04, 0, .04],
      yf = [.08, 0, .08],
      rf = [.35, 0, .35];

    function Nf(ZZ, fZ) {
      return Math.ceil((fZ * ZZ.life[1] + 1) * ZZ.count)
    }
    const gf = Nf(ff, 4),
      If = Nf(Qf, .5),
      Cf = Nf(af, .5),
      Kf = Nf(sf, .6);

    function vf(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      ZZ.xs[fZ] = QZ, ZZ.ys[fZ] = aZ, ZZ.zs[fZ] = sZ, ZZ.blockIds[fZ] = GZ, ZZ.surfaceYs[fZ] = pZ
    }

    function uf() {
      return {
        xs: new Int32Array(BZ),
        ys: new Int32Array(BZ),
        zs: new Int32Array(BZ),
        blockIds: new Uint16Array(BZ),
        surfaceYs: new Float32Array(BZ)
      }
    }
    class qf {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = ZZ, this.sounds = fZ, this.lava = new Uint8Array(65536), this.fluidColumn = CZ(), this.embers = new vZ.i(ff, gf, Gf), this.pops = new vZ.i(Qf, If, pf), this.popSmoke = new vZ.i(af, Cf, yf), this.smoke = new vZ.i(sf, Kf, rf), this.drips = new EZ(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = uf(), this.count = 0, this.next = uf(), this.seen = 0, this.nearLive = uf(), this.nearCount = 0, this.nearNext = uf(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(jZ * wZ), this.heights = new Int32Array(jZ * wZ), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new qZ;
        for (const QZ of function(ZZ) {
            return yZ.filter((fZ => fZ.family === ZZ)).flatMap((ZZ => [ZZ.stillId, ZZ.sourceId, ZZ.fallingId, ...ZZ.flowingIds]))
          }("lava")) this.lava[QZ] = 1;
        this.eye = fZ ? new HZ(ZZ, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(ZZ, fZ) {
        this.frame++;
        const QZ = ZZ.particlesEnabled();
        if (!QZ && !this.sounds) return void this.reset(ZZ);
        const aZ = this.eye;
        aZ && (this.lavaNear || aZ.busy) && aZ.update(ZZ, performance.now()) && (this.lastSweepMs = -1 / 0);
        const sZ = QZ && this.drawsParticles;
        if (this.dripping && !sZ && this.drips.reset(), this.dripping = sZ, this.band < 4) this.sweepBand(ZZ);
        else {
          const fZ = performance.now();
          if (fZ - this.lastSweepMs >= 500) {
            const QZ = ZZ.getPositionView(this.localPlayerId);
            if (!QZ) return void this.reset(ZZ);
            this.lastSweepMs = fZ, this.startSweep(QZ), this.sweepBand(ZZ)
          }
        }
        const GZ = Math.min(fZ, 250) / 1e3;
        this.emit(ZZ, GZ, QZ), sZ && this.drips.update(ZZ, GZ, this.frame)
      }
      dispose(ZZ) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(ZZ)
      }
      reset(ZZ) {
        var fZ, QZ;
        this.lights.clear(ZZ), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (fZ = this.eye) || void 0 === fZ || fZ.reset(ZZ), null === (QZ = this.sounds) || void 0 === QZ || QZ.stop()
      }
      startSweep(ZZ) {
        var fZ;
        this.x0 = Math.floor(ZZ[0]) - 8, this.y0 = Math.floor(ZZ[1]) - 5, this.z0 = Math.floor(ZZ[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = ZZ[0], this.ear[1] = ZZ[1] + YZ, this.ear[2] = ZZ[2], this.feetY = ZZ[1], this.band = 0, this.lights.KC(this.x0, this.y0, this.z0, wZ, 9), this.drips.beginSweep(), null === (fZ = this.sounds) || void 0 === fZ || fZ.beginSweep(ZZ, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(ZZ) {
        const {
          ids: fZ,
          heights: QZ,
          next: aZ,
          nearNext: sZ,
          ear: GZ,
          x0: pZ,
          y0: yZ
        } = this, rZ = this.z0 + this.band * jZ, NZ = Math.min(rZ + jZ, this.z0 + wZ), gZ = (NZ - rZ) * wZ;
        ZZ.readColumnTops(pZ, rZ, pZ + wZ, NZ, yZ, yZ + 9, this.lava, fZ, QZ);
        const IZ = ZZ.drawsLoweredFluidTops();
        for (let qZ = 0; qZ < gZ; qZ++) {
          var CZ;
          const NZ = fZ[qZ];
          if (0 === NZ) continue;
          this.lavaSeen = !0;
          const gZ = pZ + qZ % wZ,
            KZ = QZ[qZ],
            vZ = rZ + Math.floor(qZ / wZ);
          if (this.lights.add(gZ, yZ, KZ, vZ), this.dripping && this.drips.consider(ZZ, gZ, KZ, vZ), !ZZ.isBlockInLoadedChunk(gZ, KZ + 1, vZ) || 0 !== ZZ.getBlockId(gZ, KZ + 1, vZ)) continue;
          null === (CZ = this.sounds) || void 0 === CZ || CZ.offer(gZ, KZ, vZ, NZ), this.seen++;
          const uZ = this.seen <= BZ ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            zZ = KZ + 1 - (IZ ? (15 & this.fluidColumn[NZ]) / 16 : 0);
          uZ < BZ && vf(aZ, uZ, gZ, KZ, vZ, NZ, zZ);
          const hZ = gZ + .5 - GZ[0],
            oZ = vZ + .5 - GZ[2],
            nZ = Math.max(Math.abs(zZ - GZ[1]), Math.abs(zZ - this.feetY));
          if (hZ * hZ + nZ * nZ + oZ * oZ <= Zf * Zf) {
            this.nearSeen++;
            const ZZ = this.nearSeen <= BZ ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            ZZ < BZ && vf(sZ, ZZ, gZ, KZ, vZ, NZ, zZ)
          }
        }
        var KZ, vZ, uZ;
        (this.band++, 4 === this.band) && (this.lights.finish(ZZ), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, BZ), this.next = this.live, this.live = aZ, this.nearCount = Math.min(this.nearSeen, BZ), this.nearNext = this.nearLive, this.nearLive = sZ, this.drips.endSweep(), null === (KZ = this.sounds) || void 0 === KZ || KZ.endSweep(ZZ, aZ, this.count, null !== (vZ = null === (uZ = this.eye) || void 0 === uZ ? void 0 : uZ.isInside) && void 0 !== vZ && vZ))
      }
      emit(ZZ, fZ, QZ) {
        const aZ = this.count;
        if (0 === aZ) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var sZ;
        (this.emberBudget = zf(this.emberBudget, aZ, 3, 4, fZ), this.popBudget = zf(this.popBudget, this.nearCount, 14, .5, fZ), this.smokeBudget = zf(this.smokeBudget, aZ, 6, .6, fZ), QZ && this.emberBudget >= 1 && this.pickCell(ZZ, this.live, aZ, 0) && this.embers.emit(ZZ, this.centre, this.frame) && this.emberBudget--, QZ && this.smokeBudget >= 1 && this.pickCell(ZZ, this.live, aZ, 0) && this.smoke.emit(ZZ, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(ZZ, this.nearLive, this.nearCount, .3) && (!QZ || this.pops.emit(ZZ, this.centre, this.frame))) && (QZ && this.popSmoke.emit(ZZ, this.centre, this.frame), null === (sZ = this.sounds) || void 0 === sZ || sZ.pop(ZZ, this.centre), this.popBudget--)
      }
      pickCell(ZZ, fZ, QZ, aZ) {
        const sZ = Math.floor(Math.random() * QZ),
          GZ = fZ.xs[sZ],
          pZ = fZ.ys[sZ],
          yZ = fZ.zs[sZ];
        if (ZZ.getBlockId(GZ, pZ, yZ) !== fZ.blockIds[sZ] || 0 !== ZZ.getBlockId(GZ, pZ + 1, yZ)) return !1;
        const rZ = this.centre;
        return rZ[0] = GZ + .5 + aZ * (2 * Math.random() - 1), rZ[1] = fZ.surfaceYs[sZ], rZ[2] = yZ + .5 + aZ * (2 * Math.random() - 1), !0
      }
    }

    function zf(ZZ, fZ, QZ, aZ, sZ) {
      return Math.min(ZZ + Math.min(fZ / QZ, aZ) * sZ, 2)
    }

    function hf(ZZ, fZ) {
      let QZ;
      const sZ = new qf(ZZ, new OZ(ZZ, fZ));
      return {
        onCreate(ZZ) {
          QZ = ZZ, (0, aZ.e)() && sZ.drawNoParticles()
        },
        onAfterRender(ZZ) {
          sZ.onAfterRender(QZ, ZZ)
        },
        onClose() {
          sZ.dispose(QZ)
        }
      }
    }
  },
  65973: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      i: () => yZ,
      k: () => sZ
    });
    const aZ = 1 / .6;

    function sZ(ZZ, fZ, QZ) {
      return {
        at: ZZ,
        colours: [fZ, QZ],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const GZ = {
      kind: "smokePuff"
    };

    function pZ(ZZ) {
      const [
        [fZ, QZ, aZ],
        [sZ, GZ, pZ]
      ] = ZZ.colours, [yZ, rZ] = "number" === typeof ZZ.alpha ? [ZZ.alpha, ZZ.alpha] : ZZ.alpha, NZ = {
        minColor: [fZ, QZ, aZ, yZ],
        maxColor: [sZ, GZ, pZ, rZ]
      }, gZ = [{
        timeFraction: 0,
        ...NZ
      }];
      return ZZ.hold && gZ.push({
        timeFraction: ZZ.hold,
        ...NZ
      }), gZ.push({
        timeFraction: 1,
        minColor: [fZ, QZ, aZ, 0],
        maxColor: [sZ, GZ, pZ, 0]
      }), gZ
    }
    class yZ {
      constructor(ZZ, fZ, QZ) {
        this.style = ZZ, this.capacity = fZ, this.half = QZ, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ZZ, fZ, QZ) {
        var aZ;
        let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (QZ === this.lastFrame) return !1;
        if (this.lastFrame = QZ, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const GZ = null !== (aZ = this.particles) && void 0 !== aZ ? aZ : this.make(ZZ, fZ, QZ);
        return GZ && (GZ.moveTo(fZ, this.half), GZ.emit(sZ)), !0
      }
      make(ZZ, fZ, QZ) {
        if (QZ - this.failedFrame < this.retryFrames && QZ >= this.failedFrame) return null;
        const sZ = ZZ.createParticles(function(ZZ, fZ) {
          var QZ, sZ;
          return {
            texture: null !== (QZ = ZZ.texture) && void 0 !== QZ ? QZ : ZZ.soft ? GZ : "square_particle",
            capacity: fZ,
            minLifeTime: ZZ.life[0] / aZ,
            maxLifeTime: ZZ.life[1] / aZ,
            minEmitPower: ZZ.power[0] * aZ,
            maxEmitPower: ZZ.power[1] * aZ,
            minSize: ZZ.size[0],
            maxSize: ZZ.size[1],
            emitRate: 0,
            gravity: [0, ZZ.lift * aZ * aZ, 0],
            dir1: [-ZZ.spread, 1, -ZZ.spread],
            dir2: [ZZ.spread, 1, ZZ.spread],
            colorGradients: ZZ.ramp ? (sZ = ZZ.ramp, sZ.map((ZZ => {
              let {
                at: fZ,
                colours: [
                  [QZ, aZ, sZ],
                  [GZ, pZ, yZ]
                ],
                alpha: rZ
              } = ZZ;
              return {
                timeFraction: fZ,
                minColor: [QZ, aZ, sZ, rZ],
                maxColor: [GZ, pZ, yZ, rZ]
              }
            }))) : pZ(ZZ),
            blendMode: ZZ.blendMode,
            shrinkFrom: ZZ.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: fZ,
          half: this.half
        });
        return sZ.isLive() ? (this.retryFrames = 0, this.particles = sZ, sZ) : (sZ.dispose(), this.failedFrame = QZ, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ZZ;
        null === (ZZ = this.particles) || void 0 === ZZ || ZZ.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44712: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ
    });
    var aZ = QZ(965),
      sZ = QZ(116);
    const GZ = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function pZ() {
      return "undefined" !== typeof window && (ZZ = (0, sZ.isMobile)(), fZ = (0, aZ.d)(), ZZ && null !== fZ && GZ.has(fZ));
      var ZZ, fZ
    }
  },
  65990: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => rZ,
      h: () => yZ
    });
    var aZ = QZ(10264),
      sZ = QZ(10316),
      GZ = QZ(10320);
    const pZ = sZ.i.map((ZZ => {
      let {
        dx: fZ,
        dz: QZ
      } = ZZ;
      return [fZ, 0, QZ]
    }));

    function yZ(ZZ) {
      const fZ = aZ.j[ZZ];
      return !!fZ && ZZ !== aZ.b && !fZ.model && !fZ.iC && !1 !== fZ.solid && !fZ.pY
    }
    class rZ {
      constructor(ZZ) {
        this.model = ZZ, this.reshapeOffsets = [...pZ, [0, -1, 0]]
      }
      handles(ZZ) {
        const fZ = aZ.j[ZZ];
        return (null === fZ || void 0 === fZ ? void 0 : fZ.model) === this.model && void 0 !== fZ.attachedTop
      }
      affects(ZZ) {
        return this.handles(ZZ) || yZ(ZZ) || (0, GZ.p)(aZ.j[ZZ])
      }
      shape(ZZ, fZ, QZ, pZ, rZ) {
        let NZ = this.handles(ZZ(fZ, QZ + 1, pZ)) ? sZ.f : 0;
        return sZ.i.forEach(((rZ, gZ) => {
          let {
            dx: IZ,
            dz: CZ
          } = rZ;
          const KZ = ZZ(fZ + IZ, QZ, pZ + CZ);
          (this.handles(KZ) || yZ(KZ) || function(ZZ, fZ) {
            const QZ = aZ.j[ZZ];
            return (0, GZ.p)(QZ) && (0, GZ.l)(QZ.meta.rot) === (0 !== sZ.i[fZ].dx)
          }(KZ, gZ)) && (NZ |= 1 << gZ)
        })), (0, aZ.k)((0, sZ.h)(aZ.j[rZ].meta.rootName, NZ))
      }
    }
  },
  8434: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => sZ,
      g: () => aZ,
      j: () => GZ,
      k: () => rZ,
      n: () => pZ
    });
    const aZ = ["sine", "triangle", "square", "sawtooth"],
      sZ = 55,
      GZ = {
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

    function pZ(ZZ) {
      return "string" !== typeof ZZ ? ZZ : Object.hasOwn(GZ, ZZ) ? GZ[ZZ] : null
    }

    function yZ(ZZ, fZ, QZ) {
      return Math.min(QZ, Math.max(fZ, ZZ))
    }

    function rZ(ZZ) {
      const fZ = yZ(ZZ.durationMs, 10, 500),
        QZ = yZ(ZZ.attackMs, 0, fZ),
        {
          intonation: sZ
        } = ZZ;
      return {
        waveform: aZ.includes(ZZ.waveform) ? ZZ.waveform : "sine",
        pitchHz: yZ(ZZ.pitchHz, 20, 4e3),
        glideSemitones: yZ(ZZ.glideSemitones, -24, 24),
        durationMs: fZ,
        attackMs: QZ,
        releaseMs: yZ(ZZ.releaseMs, 0, fZ - QZ),
        lowpassHz: null === ZZ.lowpassHz ? null : yZ(ZZ.lowpassHz, 20, 2e4),
        volume: yZ(ZZ.volume, 0, 2),
        intonation: {
          variationSemitones: yZ(sZ.variationSemitones, 0, 6),
          declineSemitones: yZ(sZ.declineSemitones, 0, 12),
          questionRiseSemitones: yZ(sZ.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: yZ(sZ.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: yZ(ZZ.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);