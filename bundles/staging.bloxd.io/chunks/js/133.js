export const id = 133;
export const ids = [133];
export const modules = {
  8451: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Nh,
      e: () => ah
    });
    var xh = Bh(8454),
      Vh = Bh(429);
    const kh = 120,
      Oh = 260,
      vh = 1.15,
      Zh = 1.2,
      Rh = 2,
      nh = 1.08,
      oh = .8,
      Wh = .95,
      Th = 8,
      Hh = "[\"')\\]\u300d\u300f\uff09]*",
      th = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Hh}$`),
      fh = new RegExp(`[?\uff1f]${Hh}$`),
      Xh = new RegExp(`[!\uff01]${Hh}$`),
      Kh = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      mh = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      wh = new RegExp(`[${mh}]`),
      lh = new RegExp(`[${mh}]|[^${mh}]+`, "g"),
      Ch = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function ih(hh) {
      let bh = 2166136261;
      for (let Bh = 0; Bh < hh.length; Bh++) bh ^= hh.charCodeAt(Bh), bh = Math.imul(bh, 16777619);
      return (bh >>> 0) / 4294967295 * 2 - 1
    }

    function Yh(hh) {
      var bh;
      if (wh.test(hh)) return 1;
      const Bh = hh.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        xh = Bh.replace(/[^0-9]/g, "");
      if (xh.length > 0 && !/\p{L}/u.test(Bh)) return Math.min(xh.length, 4);
      const Vh = null !== (bh = Bh.match(Ch)) && void 0 !== bh ? bh : [];
      if (0 === Vh.length) {
        var kh, Oh;
        const hh = null !== (kh = null === (Oh = Bh.match(/\p{L}/gu)) || void 0 === Oh ? void 0 : Oh.length) && void 0 !== kh ? kh : 0;
        return 0 === hh ? 0 : Math.min(Math.max(1, Math.round(hh / 2.5)), Th)
      }
      const vh = Bh.replace(/[^\p{L}]/gu, ""),
        Zh = Vh.length > 1 && "e" === Vh.at(-1) && vh.endsWith("e") && !vh.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(hh.replace(/[^\p{L}]/gu, ""));
      return Math.min(Vh.length - (Zh ? 1 : 0), Th)
    }

    function Qh(hh) {
      return hh.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Lh(hh) {
      const bh = hh.replace(/[^\p{L}]/gu, "");
      return bh.length >= 2 && bh === bh.toUpperCase() && bh !== bh.toLowerCase()
    }

    function ph(hh, bh) {
      var Bh;
      const Th = bh && (0, xh.j)(bh),
        Hh = null !== (Bh = null === Th || void 0 === Th ? void 0 : Th.syllableMs) && void 0 !== Bh ? Bh : xh.e,
        mh = function(hh) {
          const bh = [];
          for (const xh of (0, Vh.Hc)(hh))
            if ("string" === typeof xh)
              for (const hh of xh.split(/(\s+)/)) {
                if ("" === hh) continue;
                if (/^\s+$/.test(hh)) {
                  bh.push({
                    kind: "space",
                    text: hh
                  });
                  continue
                }
                if (!wh.test(hh)) {
                  bh.push({
                    kind: "word",
                    text: hh,
                    delayMs: 0
                  });
                  continue
                }
                let xh = !0;
                for (const Vh of null !== (Bh = hh.match(lh)) && void 0 !== Bh ? Bh : []) {
                  var Bh;
                  const hh = bh.at(-1);
                  xh || "word" !== (null === hh || void 0 === hh ? void 0 : hh.kind) || wh.test(Vh) || /[\p{L}\p{N}]/u.test(Vh) ? (xh || bh.push({
                    kind: "space",
                    text: "\u200b"
                  }), bh.push({
                    kind: "word",
                    text: Vh,
                    delayMs: 0
                  }), xh = !1) : hh.text += Vh
                }
              } else bh.push({
                kind: "icon",
                text: xh.icon,
                delayMs: 0
              });
          return bh
        }(hh),
        Ch = [];
      let ph = [];
      for (const xh of mh) "space" !== xh.kind && (ph.push(xh), th.test(xh.text) && (Ch.push(ph), ph = []));
      Ch.push(ph);
      const dh = [];
      let Ih = 0;
      for (const xh of Ch) {
        var Jh, Sh;
        const hh = null !== (Jh = null === (Sh = xh.at(-1)) || void 0 === Sh ? void 0 : Sh.text) && void 0 !== Jh ? Jh : "",
          bh = fh.test(hh),
          Bh = Xh.test(hh),
          Vh = xh.map((hh => "word" === hh.kind ? Yh(hh.text) : 1)),
          mh = Vh.findLastIndex((hh => hh > 0));
        for (const [fh, Xh] of xh.entries()) {
          const hh = "word" === Xh.kind,
            xh = Vh[fh];
          Xh.delayMs = Ih;
          for (let Vh = 0; Th && Vh < xh; Vh++) {
            const {
              intonation: kh
            } = Th;
            let Oh = mh > 0 ? -kh.declineSemitones * (fh / mh) : 0;
            Oh += ih(`${Qh(Xh.text)}|${Vh}`) * kh.variationSemitones;
            const th = Math.min(1, kh.variationSemitones);
            let Kh = Th.glideSemitones,
              wh = 1;
            Bh && (Oh += kh.exclaimLiftSemitones, wh *= vh), bh && fh === mh && (Oh += kh.questionRiseSemitones * (xh > 1 ? .5 + .5 * Vh / (xh - 1) : 1), Vh === xh - 1 && (Kh = Math.abs(Kh) + kh.questionRiseSemitones / 2)), hh && Lh(Xh.text) && (Oh += Rh * th, wh *= Zh), xh > 1 && 0 === Vh && (Oh += oh * th, wh *= nh), dh.push({
              atMs: Ih + Vh * Hh,
              semitones: Oh,
              glideSemitones: Kh,
              durationMs: Vh < xh - 1 ? Math.min(Th.durationMs, Hh * Wh) : Th.durationMs,
              level: wh
            })
          }
          Ih += xh * Hh + (th.test(Xh.text) ? Oh : Kh.test(Xh.text) ? kh : 0)
        }
      }
      return {
        pieces: mh.map((hh => "space" === hh.kind ? hh : "icon" === hh.kind ? {
          kind: "icon",
          icon: hh.text,
          delayMs: hh.delayMs
        } : {
          kind: "word",
          text: hh.text,
          delayMs: hh.delayMs
        })),
        blips: dh
      }
    }
    var dh = Bh(1467),
      Ih = Bh(1514),
      Jh = Bh(2647);

    function Sh(hh) {
      if ("string" === typeof hh) return hh;
      const bh = Ih.f.get().getCurrentLanguageCode();
      return (0, dh.u)(bh, hh.translationKey, (0, dh.t)(hh.params, Jh.e.shown))
    }

    function ah(hh) {
      const bh = void 0 === hh.voice ? null : (0, xh.l)(hh.voice),
        Bh = bh && (0, xh.j)(bh);
      return {
        plan: ph(Sh(hh.line), Bh),
        synth: Bh
      }
    }

    function Nh(hh) {
      const bh = [];
      let Bh = [];
      for (const [Vh, kh] of hh.entries()) {
        var xh;
        "space" === kh.kind && (" " !== kh.text || "icon" !== (null === (xh = hh[Vh + 1]) || void 0 === xh ? void 0 : xh.kind)) ? (Bh.length > 0 && bh.push(Bh), bh.push([kh]), Bh = []) : Bh.push(kh)
      }
      return Bh.length > 0 && bh.push(Bh), bh
    }
  },
  65989: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Jb
    });
    var xh = Bh(44647),
      Vh = Bh(4609),
      kh = Bh(10379),
      Oh = Bh(10287);
    const vh = kh.s.map((hh => {
        const bh = (0, kh.o)(hh.source, hh.reach).map((hh => Oh.l[hh].id)),
          Bh = "water" === hh.family;
        return Object.freeze({
          name: hh.kind,
          family: hh.family,
          reach: hh.reach,
          stepTicks: Bh ? 5 : 10,
          slopeDistance: Bh ? 4 : 2,
          sourceId: Oh.l[hh.source].id,
          fallingId: Oh.l[(0, kh.k)(hh.source)].id,
          flowingIds: Object.freeze(bh),
          makesSources: "placedWater" === hh.kind,
          stillId: Oh.l[hh.still].id
        })
      })),
      Zh = new Map;
    for (const Sb of vh) Zh.set(Sb.sourceId, Object.freeze({
      kind: Sb,
      state: "source",
      distance: 0
    })), Zh.set(Sb.fallingId, Object.freeze({
      kind: Sb,
      state: "falling",
      distance: 0
    })), Sb.flowingIds.forEach(((hh, bh) => {
      Zh.set(hh, Object.freeze({
        kind: Sb,
        state: "flowing",
        distance: bh + 1
      }))
    }));
    const Rh = new Uint8Array(65536);
    for (const [Sb, ab] of Zh) Rh[Sb] = "source" === ab.state ? 1 : 2;
    const nh = new Map;
    for (const Sb of vh) nh.set(Sb.stillId, Sb.family);
    Oh.l.Obsidian.id, Oh.l["Messy Stone"].id;

    function oh(hh, bh) {
      return bh && "water" === hh ? 2 : 0
    }

    function Wh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Th() + 1,
        bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh.h,
        Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : kh.d;
      const xh = new Uint8Array(hh);
      for (const kh of vh) {
        const Oh = ("water" === kh.family ? 1 : 2) << 4,
          vh = bh && "water" === kh.family ? 128 : 0,
          Rh = Oh | vh | oh(kh.family, bh);
        for (const bh of [kh.stillId, kh.sourceId]) bh < hh && (xh[bh] = Rh);
        for (const bh of [kh.fallingId, ...kh.flowingIds]) bh < hh && (xh[bh] = Bh ? Oh | vh | 64 | ("flowing" !== (Vh = Zh.get(bh)).state ? 0 : 2 + Math.round(12 * Vh.distance / Vh.kind.reach)) : Rh)
      }
      var Vh;
      return xh
    }

    function Th() {
      let hh = 0;
      for (const bh of vh) hh = Math.max(hh, bh.stillId, bh.sourceId, bh.fallingId, ...bh.flowingIds);
      return hh
    }
    var Hh = Bh(65985),
      th = Bh(45776);
    class fh {
      constructor() {
        this.bounds = new Int32Array(6 * th.g), this.next = new Float64Array(4 * th.g), this.sent = new Float64Array(4 * th.g), this.Iq = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      wW(hh, bh, Bh, xh, Vh) {
        this.midX = hh + xh / 2, this.midY = bh + Vh / 2, this.midZ = Bh + xh / 2;
        const kh = this.bounds;
        for (let Oh = 0; Oh < kh.length; Oh += 6) kh[Oh] = kh[Oh + 1] = kh[Oh + 2] = 2147483647, kh[Oh + 3] = kh[Oh + 4] = kh[Oh + 5] = -2147483648
      }
      add(hh, bh, Bh, xh) {
        const Vh = (hh >= this.midX ? 1 : 0) | (Bh >= this.midY ? 2 : 0) | (xh >= this.midZ ? 4 : 0),
          kh = this.bounds,
          Oh = 6 * Vh;
        kh[Oh] = Math.min(kh[Oh], hh), kh[Oh + 1] = Math.min(kh[Oh + 1], bh), kh[Oh + 2] = Math.min(kh[Oh + 2], xh), kh[Oh + 3] = Math.max(kh[Oh + 3], hh), kh[Oh + 4] = Math.max(kh[Oh + 4], Bh), kh[Oh + 5] = Math.max(kh[Oh + 5], xh)
      }
      finish(hh) {
        const bh = this.bounds,
          Bh = this.next;
        Bh.fill(0);
        let xh = 0;
        for (let Vh = 0; Vh < bh.length; Vh += 6) {
          if (bh[Vh] > bh[Vh + 3]) continue;
          const hh = bh[Vh + 3] + 1 - bh[Vh],
            kh = bh[Vh + 4] + 1 - bh[Vh + 1],
            Oh = bh[Vh + 5] + 1 - bh[Vh + 2],
            vh = 4 * xh;
          Bh[vh] = bh[Vh] + hh / 2, Bh[vh + 1] = bh[Vh + 1] + kh / 2, Bh[vh + 2] = bh[Vh + 2] + Oh / 2, Bh[vh + 3] = Math.sqrt(hh * hh + kh * kh + Oh * Oh) / 2 + 8, xh++
        }
        this.send(hh, xh)
      }
      clear(hh) {
        this.next.fill(0), this.send(hh, 0)
      }
      send(hh, bh) {
        const {
          next: Bh,
          sent: xh
        } = this;
        let Vh = bh === this.Iq;
        for (let kh = 0; Vh && kh < Bh.length; kh++) Vh = Bh[kh] === xh[kh];
        Vh || (xh.set(Bh), this.Iq = bh, hh.setLavaLights(xh, bh))
      }
    }
    var Xh = Bh(65994);
    const Kh = 16,
      mh = Math.sqrt(16 / 24),
      wh = .05,
      lh = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      Ch = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: Vh.b.Standard,
        soft: !1
      },
      ih = {
        colours: lh,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...Ch,
        hold: .95
      },
      Yh = {
        ...ih,
        life: [mh, mh],
        lift: -24,
        hold: .7
      };

    function Qh(hh) {
      return Math.sqrt(2 * (hh / 4 - wh) / 24)
    }

    function Lh(hh) {
      const bh = Oh.l[hh];
      return 0 !== hh && !bh.model && !bh.DW && !bh.transTex
    }
    const ph = [(0, Hh.k)(0, ...lh), (0, Hh.k)(.35, [228, 92, 24], [220, 84, 22]), (0, Hh.k)(.85, [206, 70, 18], [198, 64, 16]), (0, Hh.k)(1, [196, 62, 16], [188, 56, 14])],
      dh = {
        ...Ch,
        ramp: ph,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      Ih = [0, 0, 0];
    var Jh = function(hh) {
      return hh[hh.Free = 0] = "Free", hh[hh.Hanging = 1] = "Hanging", hh[hh.Falling = 2] = "Falling", hh
    }(Jh || {});

    function Sh() {
      return {
        xs: new Int32Array(Kh),
        ys: new Int32Array(Kh),
        zs: new Int32Array(Kh),
        ceilings: new Uint16Array(Kh)
      }
    }
    class ah {
      constructor(hh, bh) {
        this.lava = hh, this.fluidColumn = bh, this.hang = new Hh.i(ih, 4, Ih), this.land = new Hh.i(dh, 4, Ih), this.falls = Array.from({
          length: 33
        }, ((hh, bh) => new Hh.i(function(hh) {
          if (0 === hh) return Yh;
          const bh = Qh(hh) + .05;
          return {
            ...Yh,
            life: [bh, bh],
            hold: .9
          }
        }(bh), 4, Ih))), this.live = Sh(), this.count = 0, this.next = Sh(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: Jh.Free,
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
      consider(hh, bh, Bh, xh) {
        let Vh = Bh;
        for (; Vh > Bh - 2 + 1 && this.lava[hh.getBlockId(bh, Vh - 1, xh)];) Vh--;
        const kh = Vh - 1,
          Oh = hh.getBlockId(bh, kh, xh);
        if (!(0, Xh.h)(Oh) || !this.dripsUnder(hh, bh, kh, xh)) return;
        this.seen++;
        const vh = this.seen <= Kh ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (vh < Kh) {
          const hh = this.next;
          hh.xs[vh] = bh, hh.ys[vh] = kh, hh.zs[vh] = xh, hh.ceilings[vh] = Oh
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, Kh);
        const hh = this.next;
        this.next = this.live, this.live = hh
      }
      update(hh, bh, Bh) {
        this.active > 0 && this.step(hh, bh, Bh), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * bh, 1), this.budget >= 1 && this.active < 4 && this.start(hh, Bh) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const hh of this.drips) hh.phase = Jh.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const hh of this.falls) hh.dispose()
      }
      dripsUnder(hh, bh, Bh, xh) {
        return 0 === hh.getBlockId(bh, Bh - 1, xh) && hh.isBlockInLoadedChunk(bh, Bh - 1, xh)
      }
      start(hh, bh) {
        const Bh = Math.floor(Math.random() * this.count),
          xh = this.live,
          Vh = xh.xs[Bh],
          kh = xh.ys[Bh],
          vh = xh.zs[Bh];
        if (hh.getBlockId(Vh, kh, vh) !== xh.ceilings[Bh] || !this.lava[hh.getBlockId(Vh, kh + 1, vh)] || !this.dripsUnder(hh, Vh, kh, vh)) return !1;
        const Zh = this.drips.find((hh => hh.phase === Jh.Free)),
          Rh = Zh.at;
        if (Rh[0] = Vh + .5 + .35 * (2 * Math.random() - 1), Rh[1] = kh - wh, Rh[2] = vh + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(hh, Rh, bh)) return !1;
        Zh.phase = Jh.Hanging, Zh.timer = 2, Zh.drop = 0, Zh.speck = !1;
        let nh = 0;
        for (let oh = kh - 2; oh > kh - 1 - 8; oh--) {
          const bh = hh.getBlockId(Vh, oh, vh);
          if (0 !== bh) {
            if (Oh.l[bh].DW) {
              const Bh = !Lh(nh) && bh < this.fluidColumn.length && hh.drawsLoweredFluidTops() ? 15 & this.fluidColumn[bh] : 0;
              Zh.drop = Math.ceil((16 * (kh - oh - 1) + Bh) / 4);
              break
            }
            if (hh.isSolidToPlayerBlockId(bh)) {
              Zh.speck = (0, Xh.h)(bh), Zh.drop = 4 * (kh - oh - (Zh.speck ? 1 : 0));
              break
            }
            nh = bh
          } else nh = bh
        }
        return this.active++, !0
      }
      step(hh, bh, Bh) {
        for (const xh of this.drips) {
          if (xh.phase === Jh.Free) continue;
          if (xh.timer -= bh, xh.timer > 0) continue;
          if (xh.phase === Jh.Hanging) {
            this.falls[xh.drop].emit(hh, xh.at, Bh) && (xh.phase = Jh.Falling, xh.timer = xh.drop ? Qh(xh.drop) + .05 : mh);
            continue
          }
          const Vh = this.at;
          Vh[0] = xh.at[0], Vh[1] = xh.at[1] + wh - xh.drop / 4 + .03, Vh[2] = xh.at[2], xh.speck && !this.land.emit(hh, Vh, Bh) || (xh.phase = Jh.Free, this.active--)
        }
      }
    }
    class Nh {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.marginMs = hh, this.dryMs = bh, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(hh, bh, Bh) {
        if (hh === this.in) return !1;
        if (this.in = hh, hh) {
          const hh = Bh - this.outSinceMs;
          return this.fresh = Number.isNaN(hh) || hh >= this.dryMs - this.marginMs, this.inSinceMs = Bh, !1
        }
        const xh = Bh - this.inSinceMs;
        this.outSinceMs = Bh;
        const Vh = this.marginMs;
        return bh && xh >= 250 - Vh && (this.fresh || xh >= 1500 - Vh)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class gh {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(hh, bh, Bh) {
        return hh ? (this.outSinceMs = -1 / 0, this.redip && Bh - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = Bh), Bh - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = Bh), Bh - this.outSinceMs >= (bh ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = Bh), !1))
      }
      lift(hh) {
        this.reset(), this.redip = !0, this.dryFromMs = hh
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class Fh {
      constructor(hh, bh) {
        this.localPlayerId = hh, this.lava = bh, this.hold = new gh, this.surface = new Nh(100, 800)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(hh, bh) {
        const Bh = this.inLava(hh);
        if (this.surface.update(Bh, !0, bh) && this.hold.isIn) return this.hold.lift(bh), hh.setLavaMuffle(!1), !0;
        const xh = !Bh && this.hold.isIn && hh.isAlive(this.localPlayerId) && this.bodyInLava(hh);
        return !!this.hold.update(Bh, xh, bh) && (hh.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(hh) {
        this.hold.isIn && hh.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(hh) {
        const bh = hh.getCameraPosition(),
          Bh = Math.floor(bh[0]),
          xh = Math.floor(bh[1]),
          Vh = Math.floor(bh[2]);
        return !!(Number.isFinite(Bh) && Number.isFinite(xh) && Number.isFinite(Vh)) && (0 !== this.lava[hh.getBlockId(Bh, xh, Vh)] && hh.isAlive(this.localPlayerId))
      }
      bodyInLava(hh) {
        const bh = hh.getPositionView(this.localPlayerId);
        if (!bh) return !1;
        const Bh = Math.floor(bh[0]),
          xh = Math.floor(bh[1]),
          Vh = Math.floor(bh[2]);
        return 0 !== this.lava[hh.getBlockId(Bh, xh, Vh)] || 0 !== this.lava[hh.getBlockId(Bh, xh + 1, Vh)]
      }
    }
    var sh = Bh(133),
      qh = Bh(889);
    const zh = 20,
      ch = 400,
      Dh = 17 / 7,
      jh = 17 / 3,
      eh = 64,
      Gh = Math.ceil(5) + 1,
      yh = Math.ceil(2) + 1,
      Ph = Gh * yh * Gh;

    function rh(hh, bh, Bh, xh) {
      const Vh = bh - hh[0],
        kh = function(hh) {
          const bh = Math.abs(hh);
          return bh <= 3 ? bh : 3 + (bh - 3) * (hh > 0 ? jh : Dh)
        }(Bh - hh[1]),
        Oh = xh - hh[2];
      return Vh * Vh + kh * kh + Oh * Oh
    }
    const Uh = new Uint8Array(65536);
    for (const Sb of function(hh) {
        return vh.filter((bh => bh.family === hh)).flatMap((hh => [hh.stillId, hh.sourceId, hh.fallingId, ...hh.flowingIds]))
      }("lava")) Uh[Sb] = 1;
    class Ah {
      constructor(hh) {
        this.ear = hh, this.cubes = new Int32Array(3 * Ph).fill(2147483647), this.versions = new Float64Array(Ph).fill(-1), this.readAt = new Float64Array(Ph).fill(-1 / 0), this.counts = new Uint8Array(Ph), this.tops = new Int8Array(Ph * eh).fill(-1), this.ids = new Uint16Array(eh), this.heights = new Int32Array(eh), this.next = Ph, this.roundMs = -1 / 0, this.hasReread = !1, this.bestSlot = -1, this.bestColumn = 0, this.bestSq = 0
      }
      beginSweep() {
        this.hasReread = !1
      }
      step(hh, bh) {
        if (this.next === Ph) {
          if (bh - this.roundMs < 500) return;
          this.next = 0, this.roundMs = bh
        }
        const {
          ear: Bh
        } = this, xh = Math.floor((Bh[0] - zh) / 8), Vh = Math.floor((Bh[1] - 10 - 1) / 8), kh = Math.floor((Bh[2] - zh) / 8);
        for (let Oh = 0; Oh < 12 && this.next < Ph; Oh++) {
          const Bh = this.next++,
            Oh = xh + Bh % Gh,
            vh = kh + Math.floor(Bh / Gh) % Gh,
            Zh = Vh + Math.floor(Bh / (Gh * Gh));
          if (this.cubeSq(Oh, Zh, vh) < ch && this.refresh(hh, Oh, Zh, vh, bh)) return
        }
      }
      nearest(hh, bh, Bh, xh, Vh) {
        for (let kh = 0; kh < 6; kh++) {
          this.bestSlot = -1, this.bestSq = bh;
          let kh = -1,
            Oh = bh;
          for (let hh = 0; hh < Ph; hh++) {
            const bh = 0 === this.counts[hh] ? 1 / 0 : this.slotSq(hh);
            bh < Oh && (Oh = bh, kh = hh)
          }
          if (kh < 0) return bh;
          this.searchCube(kh, Bh, xh);
          for (let hh = 0; hh < Ph; hh++) hh !== kh && 0 !== this.counts[hh] && this.slotSq(hh) < this.bestSq && this.searchCube(hh, Bh, xh);
          const vh = this.bestSlot;
          if (vh < 0) return bh;
          const Zh = vh * eh + this.bestColumn,
            Rh = 8 * this.cubes[3 * vh] + this.bestColumn % 8,
            nh = 8 * this.cubes[3 * vh + 1] + this.tops[Zh],
            oh = 8 * this.cubes[3 * vh + 2] + Math.floor(this.bestColumn / 8);
          if (Vh.id = hh.getBlockId(Rh, nh, oh), 0 !== Uh[Vh.id] && 0 === hh.getBlockId(Rh, nh + 1, oh)) return Vh.cell[0] = Rh, Vh.cell[1] = nh, Vh.cell[2] = oh, this.bestSq;
          this.markUnread(vh), this.hasReread ? (this.tops[Zh] = -1, this.counts[vh]--) : (this.hasReread = !0, this.refresh(hh, this.cubes[3 * vh], this.cubes[3 * vh + 1], this.cubes[3 * vh + 2], performance.now()))
        }
        return bh
      }
      reset() {
        this.roundMs !== -1 / 0 && (this.versions.fill(-1), this.readAt.fill(-1 / 0), this.counts.fill(0), this.next = Ph, this.roundMs = -1 / 0)
      }
      searchCube(hh, bh, Bh) {
        const xh = 8 * this.cubes[3 * hh],
          Vh = 8 * this.cubes[3 * hh + 1],
          kh = 8 * this.cubes[3 * hh + 2];
        for (let Oh = 0; Oh < eh; Oh++) {
          const vh = this.tops[hh * eh + Oh];
          if (vh < 0) continue;
          const Zh = xh + Oh % 8,
            Rh = Vh + vh,
            nh = kh + Math.floor(Oh / 8),
            oh = rh(this.ear, Zh + .5, Rh + 1, nh + .5);
          oh < this.bestSq && (Zh + .5 - bh[0]) ** 2 + (Rh + 1 - bh[1]) ** 2 + (nh + .5 - bh[2]) ** 2 >= Bh * Bh && (this.bestSq = oh, this.bestSlot = hh, this.bestColumn = Oh)
        }
      }
      refresh(hh, bh, Bh, xh, Vh) {
        var kh;
        const Oh = sh.e.mod(bh, Gh) + Gh * (sh.e.mod(xh, Gh) + Gh * sh.e.mod(Bh, yh)),
          vh = this.cubes[3 * Oh] === bh && this.cubes[3 * Oh + 1] === Bh && this.cubes[3 * Oh + 2] === xh,
          Zh = qh.l.KW / 8,
          Rh = Math.floor(bh / Zh),
          nh = Math.floor(Bh / Zh),
          oh = Math.floor(xh / Zh),
          Wh = hh.getChunkVersion(Rh, nh, oh);
        if (null === Wh) return this.counts[Oh] = 0, this.markUnread(Oh), !1;
        const Th = sh.e.mod(Bh, Zh) === Zh - 1 ? Wh + (null !== (kh = hh.getChunkVersion(Rh, nh + 1, oh)) && void 0 !== kh ? kh : 0) : Wh;
        if (vh && (this.versions[Oh] === Th || Vh - this.readAt[Oh] < 5e3)) return !1;
        this.cubes[3 * Oh] = bh, this.cubes[3 * Oh + 1] = Bh, this.cubes[3 * Oh + 2] = xh, this.versions[Oh] = Th, this.readAt[Oh] = Vh;
        const Hh = 8 * bh,
          th = 8 * Bh,
          fh = 8 * xh,
          {
            ids: Xh,
            heights: Kh,
            tops: mh
          } = this;
        hh.readColumnTops(Hh, fh, Hh + 8, fh + 8, th, th + 8, Uh, Xh, Kh);
        let wh = 0;
        for (let lh = 0; lh < eh; lh++) {
          let bh = -1;
          if (0 !== Xh[lh]) {
            const Bh = Hh + lh % 8,
              xh = Kh[lh],
              Vh = fh + Math.floor(lh / 8);
            hh.isBlockInLoadedChunk(Bh, xh + 1, Vh) && 0 === hh.getBlockId(Bh, xh + 1, Vh) && (bh = xh - th, wh++)
          }
          mh[Oh * eh + lh] = bh
        }
        return this.counts[Oh] = wh, !0
      }
      markUnread(hh) {
        this.versions[hh] = -1, this.readAt[hh] = -1 / 0
      }
      slotSq(hh) {
        return this.cubeSq(this.cubes[3 * hh], this.cubes[3 * hh + 1], this.cubes[3 * hh + 2])
      }
      cubeSq(hh, bh, Bh) {
        const {
          ear: xh
        } = this;
        return rh(xh, sh.e.clamp(xh[0], 8 * hh + .5, 8 * (hh + 1) - .5), sh.e.clamp(xh[1], 8 * bh + 1, 8 * (bh + 1)), sh.e.clamp(xh[2], 8 * Bh + .5, 8 * (Bh + 1) - .5))
      }
    }
    var Mh = Bh(14148);
    const Eh = [.5, .75],
      uh = [.9, 1.1],
      hb = qh.l.DH * qh.l.playerEyeToHeightRatio;
    class bb {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xb;
        this.localPlayerId = hh, this.ambientLoops = bh, this.loops = [null, null], this.levels = [0, 0], this.quietAt = [1 / 0, 1 / 0], this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.far = new Ah(this.ear), this.nearest = [0, 0, 0], this.nearestSq = ch, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.found = {
          cell: [0, 0, 0],
          id: 0
        }, this.popAt = [0, 0, 0], this.popSettings = {
          AB: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0
      }
      readAhead(hh, bh) {
        this.loopsOn && this.far.step(hh, bh)
      }
      beginSweep(hh) {
        vb(this.ear, hh[0], hh[1] + hb, hh[2]), this.far.beginSweep(), this.nearestSq = ch, this.loopsOn = this.ambientLoops()
      }
      offer(hh, bh, Bh, xh) {
        if (!this.loopsOn) return;
        const Vh = rh(this.ear, hh + .5, bh + 1, Bh + .5);
        Vh < this.nearestSq && (this.nearestSq = Vh, vb(this.nearestCell, hh, bh, Bh), Ob(this.nearest, this.nearestCell), this.nearestId = xh)
      }
      endSweep(hh, bh, Bh, xh) {
        const Vh = this.loopsOn ? this.far.nearest(hh, this.nearestSq, this.ear, 0, this.found) : this.nearestSq;
        Vh < this.nearestSq && (this.nearestSq = Vh, kb(this.nearestCell, this.found.cell), Ob(this.nearest, this.nearestCell), this.nearestId = this.found.id);
        const kh = this.nearestSq < ch;
        if (!this.loopsOn || !kh && !xh) return this.quieten(0), void this.quieten(1);
        kh || (vb(this.nearest, this.ear[0], this.ear[1] - hb, this.ear[2]), this.nearestId = -1), this.loops[1] && Vb(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Vb(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), this.quietAt.reverse(), kb(this.secondCell, this.firstCell), this.secondId = this.firstId, kb(this.second, this.placed[1])), this.place(hh, 0, this.nearest, xh ? .5 : 0), kb(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(hh, bh, Bh) ? this.place(hh, 1, this.second) : this.quieten(1)
      }
      pop(hh, bh) {
        var Bh;
        if (Vb(bh[0], bh[1], bh[2], this.ear) > 36) return;
        const xh = (0, Mh.e)("lavaPop");
        xh && (kb(this.popAt, bh), null === (Bh = hh.playSound(this.localPlayerId, xh, Zb(Eh), Zb(uh), this.popSettings)) || void 0 === Bh || Bh.setPannerAttr(Bb))
      }
      loopAt(hh) {
        return this.loops[hh] ? this.placed[hh] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.far.reset()
      }
      pickSecond(hh, bh, Bh) {
        let {
          xs: xh,
          ys: Vh,
          zs: kh,
          blockIds: Oh
        } = bh, vh = -1, Zh = ch;
        for (let Xh = 0; Xh < Bh; Xh++) {
          const hh = xh[Xh] + .5,
            bh = Vh[Xh] + 1,
            Bh = kh[Xh] + .5;
          if (Vb(hh, bh, Bh, this.nearest) < 25) continue;
          const Oh = rh(this.ear, hh, bh, Bh);
          Oh < Zh && (Zh = Oh, vh = Xh)
        }
        const Rh = this.far.nearest(hh, Zh, this.nearest, 5, this.found),
          nh = Rh < Zh;
        Zh = Rh;
        const [oh, Wh, Th] = this.secondCell, [Hh, th, fh] = this.second;
        if (this.loops[1] && hh.getBlockId(oh, Wh, Th) === this.secondId && 0 === hh.getBlockId(oh, Wh + 1, Th) && Vb(Hh, th, fh, this.nearest) >= 25 && Math.sqrt(rh(this.ear, Hh, th, fh)) < Math.min(zh, Math.sqrt(Zh) + 2)) return !0;
        if (nh) kb(this.secondCell, this.found.cell), this.secondId = this.found.id;
        else {
          if (!(vh >= 0)) return !1;
          vb(this.secondCell, xh[vh], Vh[vh], kh[vh]), this.secondId = Oh[vh]
        }
        return Ob(this.second, this.secondCell), !0
      }
      place(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Vh = Math.sqrt(rh(this.ear, Bh[0], Bh[1], Bh[2])),
          kh = Math.max(xh, .5 * Math.max(0, 1 - Vh / zh) ** 1.5);
        kb(this.placed[bh], Bh), this.quietAt[bh] = 1 / 0;
        let Oh = this.loops[bh];
        var vh;
        (Oh || (Oh = this.loops[bh] = hh.playSound(this.localPlayerId, "lavaNear", 0, 1, void 0, !0), this.levels[bh] = 0), Math.abs(kh - this.levels[bh]) > .002) && (this.levels[bh] = kh, null === (vh = Oh) || void 0 === vh || vh.fadeRelativeVolume(kh, 550))
      }
      quieten(hh) {
        const bh = this.loops[hh];
        if (!bh) return;
        const Bh = performance.now();
        this.quietAt[hh] === 1 / 0 ? (this.quietAt[hh] = Bh, this.levels[hh] = 0, bh.fadeRelativeVolume(0, 550)) : Bh - this.quietAt[hh] >= 550 && this.stopLoop(hh)
      }
      stopLoop(hh) {
        var bh;
        null === (bh = this.loops[hh]) || void 0 === bh || bh.stop(), this.loops[hh] = null, this.levels[hh] = 0, this.quietAt[hh] = 1 / 0
      }
    }
    const Bb = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function xb() {
      return !0
    }

    function Vb(hh, bh, Bh, xh) {
      return (hh - xh[0]) ** 2 + (bh - xh[1]) ** 2 + (Bh - xh[2]) ** 2
    }

    function kb(hh, bh) {
      hh[0] = bh[0], hh[1] = bh[1], hh[2] = bh[2]
    }

    function Ob(hh, bh) {
      vb(hh, bh[0] + .5, bh[1] + 1, bh[2] + .5)
    }

    function vb(hh, bh, Bh, xh) {
      hh[0] = bh, hh[1] = Bh, hh[2] = xh
    }

    function Zb(hh) {
      let [bh, Bh] = hh;
      return bh + Math.random() * (Bh - bh)
    }
    const Rb = 17,
      nb = Math.ceil(4.25),
      ob = 64,
      Wb = 6 - .3 * Math.SQRT2,
      Tb = {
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
        blendMode: Vh.b.Add,
        soft: !1
      },
      Hb = {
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
        blendMode: Vh.b.Add,
        soft: !1
      },
      tb = {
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
        blendMode: Vh.b.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      fb = {
        ...tb,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Xb = [.45, 0, .45],
      Kb = [.04, 0, .04],
      mb = [.08, 0, .08],
      wb = [.35, 0, .35];

    function lb(hh, bh) {
      return Math.ceil((bh * hh.life[1] + 1) * hh.count)
    }
    const Cb = lb(Tb, 4),
      ib = lb(Hb, .5),
      Yb = lb(tb, .5),
      Qb = lb(fb, .6);

    function Lb(hh, bh, Bh, xh, Vh, kh, Oh) {
      hh.xs[bh] = Bh, hh.ys[bh] = xh, hh.zs[bh] = Vh, hh.blockIds[bh] = kh, hh.surfaceYs[bh] = Oh
    }

    function pb() {
      return {
        xs: new Int32Array(ob),
        ys: new Int32Array(ob),
        zs: new Int32Array(ob),
        blockIds: new Uint16Array(ob),
        surfaceYs: new Float32Array(ob)
      }
    }
    class db {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = hh, this.sounds = bh, this.lava = Uh, this.fluidColumn = Wh(), this.embers = new Hh.i(Tb, Cb, Xb), this.pops = new Hh.i(Hb, ib, Kb), this.popSmoke = new Hh.i(tb, Yb, mb), this.smoke = new Hh.i(fb, Qb, wb), this.drips = new ah(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = pb(), this.count = 0, this.next = pb(), this.seen = 0, this.nearLive = pb(), this.nearCount = 0, this.nearNext = pb(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(nb * Rb), this.heights = new Int32Array(nb * Rb), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new fh, this.eye = bh ? new Fh(hh, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(hh, bh) {
        this.frame++;
        const Bh = hh.particlesEnabled();
        if (!Bh && !this.sounds) return void this.reset(hh);
        const xh = this.eye;
        xh && (this.lavaNear || xh.busy) && xh.update(hh, performance.now()) && (this.lastSweepMs = -1 / 0);
        const Vh = Bh && this.drawsParticles;
        if (this.dripping && !Vh && this.drips.reset(), this.dripping = Vh, this.band < 4) {
          var kh;
          if (this.sweepBand(hh), bh >= 50) null === (kh = this.sounds) || void 0 === kh || kh.readAhead(hh, performance.now())
        } else {
          const bh = performance.now();
          if (bh - this.lastSweepMs >= 500) {
            const Bh = hh.getPositionView(this.localPlayerId);
            if (!Bh) return void this.reset(hh);
            this.lastSweepMs = bh, this.startSweep(Bh), this.sweepBand(hh)
          } else {
            var Oh;
            null === (Oh = this.sounds) || void 0 === Oh || Oh.readAhead(hh, bh)
          }
        }
        const vh = Math.min(bh, 250) / 1e3;
        this.emit(hh, vh, Bh), Vh && this.drips.update(hh, vh, this.frame)
      }
      dispose(hh) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(hh)
      }
      reset(hh) {
        var bh, Bh;
        this.lights.clear(hh), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (bh = this.eye) || void 0 === bh || bh.reset(hh), null === (Bh = this.sounds) || void 0 === Bh || Bh.stop()
      }
      startSweep(hh) {
        var bh;
        this.x0 = Math.floor(hh[0]) - 8, this.y0 = Math.floor(hh[1]) - 5, this.z0 = Math.floor(hh[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = hh[0], this.ear[1] = hh[1] + hb, this.ear[2] = hh[2], this.feetY = hh[1], this.band = 0, this.lights.wW(this.x0, this.y0, this.z0, Rb, 9), this.drips.beginSweep(), null === (bh = this.sounds) || void 0 === bh || bh.beginSweep(hh)
      }
      sweepBand(hh) {
        const {
          ids: bh,
          heights: Bh,
          next: xh,
          nearNext: Vh,
          ear: kh,
          x0: Oh,
          y0: vh
        } = this, Zh = this.z0 + this.band * nb, Rh = Math.min(Zh + nb, this.z0 + Rb), nh = (Rh - Zh) * Rb;
        hh.readColumnTops(Oh, Zh, Oh + Rb, Rh, vh, vh + 9, this.lava, bh, Bh);
        const oh = hh.drawsLoweredFluidTops();
        for (let fh = 0; fh < nh; fh++) {
          var Wh;
          const Rh = bh[fh];
          if (0 === Rh) continue;
          this.lavaSeen = !0;
          const nh = Oh + fh % Rb,
            Th = Bh[fh],
            Hh = Zh + Math.floor(fh / Rb);
          if (this.lights.add(nh, vh, Th, Hh), this.dripping && this.drips.consider(hh, nh, Th, Hh), !hh.isBlockInLoadedChunk(nh, Th + 1, Hh) || 0 !== hh.getBlockId(nh, Th + 1, Hh)) continue;
          null === (Wh = this.sounds) || void 0 === Wh || Wh.offer(nh, Th, Hh, Rh), this.seen++;
          const th = this.seen <= ob ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            Xh = Th + 1 - (oh ? (15 & this.fluidColumn[Rh]) / 16 : 0);
          th < ob && Lb(xh, th, nh, Th, Hh, Rh, Xh);
          const Kh = nh + .5 - kh[0],
            mh = Hh + .5 - kh[2],
            wh = Math.max(Math.abs(Xh - kh[1]), Math.abs(Xh - this.feetY));
          if (Kh * Kh + wh * wh + mh * mh <= Wb * Wb) {
            this.nearSeen++;
            const hh = this.nearSeen <= ob ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            hh < ob && Lb(Vh, hh, nh, Th, Hh, Rh, Xh)
          }
        }
        var Th, Hh, th;
        (this.band++, 4 === this.band) && (this.lights.finish(hh), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, ob), this.next = this.live, this.live = xh, this.nearCount = Math.min(this.nearSeen, ob), this.nearNext = this.nearLive, this.nearLive = Vh, this.drips.endSweep(), null === (Th = this.sounds) || void 0 === Th || Th.endSweep(hh, xh, this.count, null !== (Hh = null === (th = this.eye) || void 0 === th ? void 0 : th.isInside) && void 0 !== Hh && Hh))
      }
      emit(hh, bh, Bh) {
        const xh = this.count;
        if (0 === xh) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Vh;
        (this.emberBudget = Ib(this.emberBudget, xh, 3, 4, bh), this.popBudget = Ib(this.popBudget, this.nearCount, 14, .5, bh), this.smokeBudget = Ib(this.smokeBudget, xh, 6, .6, bh), Bh && this.emberBudget >= 1 && this.pickCell(hh, this.live, xh, 0) && this.embers.emit(hh, this.centre, this.frame) && this.emberBudget--, Bh && this.smokeBudget >= 1 && this.pickCell(hh, this.live, xh, 0) && this.smoke.emit(hh, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(hh, this.nearLive, this.nearCount, .3) && (!Bh || this.pops.emit(hh, this.centre, this.frame))) && (Bh && this.popSmoke.emit(hh, this.centre, this.frame), null === (Vh = this.sounds) || void 0 === Vh || Vh.pop(hh, this.centre), this.popBudget--)
      }
      pickCell(hh, bh, Bh, xh) {
        const Vh = Math.floor(Math.random() * Bh),
          kh = bh.xs[Vh],
          Oh = bh.ys[Vh],
          vh = bh.zs[Vh];
        if (hh.getBlockId(kh, Oh, vh) !== bh.blockIds[Vh] || 0 !== hh.getBlockId(kh, Oh + 1, vh)) return !1;
        const Zh = this.centre;
        return Zh[0] = kh + .5 + xh * (2 * Math.random() - 1), Zh[1] = bh.surfaceYs[Vh], Zh[2] = vh + .5 + xh * (2 * Math.random() - 1), !0
      }
    }

    function Ib(hh, bh, Bh, xh, Vh) {
      return Math.min(hh + Math.min(bh / Bh, xh) * Vh, 2)
    }

    function Jb(hh, bh) {
      let Bh;
      const Vh = new db(hh, new bb(hh, bh));
      return {
        onCreate(hh) {
          Bh = hh, (0, xh.c)() && Vh.drawNoParticles()
        },
        onAfterRender(hh) {
          Vh.onAfterRender(Bh, hh)
        },
        onClose() {
          Vh.dispose(Bh)
        }
      }
    }
  },
  65985: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh,
      i: () => vh,
      k: () => Vh
    });
    const xh = 1 / .6;

    function Vh(hh, bh, Bh) {
      return {
        at: hh,
        colours: [bh, Bh],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const kh = {
      kind: "smokePuff"
    };

    function Oh(hh) {
      const [
        [bh, Bh, xh],
        [Vh, kh, Oh]
      ] = hh.colours, [vh, Zh] = "number" === typeof hh.alpha ? [hh.alpha, hh.alpha] : hh.alpha, Rh = {
        minColor: [bh, Bh, xh, vh],
        maxColor: [Vh, kh, Oh, Zh]
      }, nh = [{
        timeFraction: 0,
        ...Rh
      }];
      return hh.hold && nh.push({
        timeFraction: hh.hold,
        ...Rh
      }), nh.push({
        timeFraction: 1,
        minColor: [bh, Bh, xh, 0],
        maxColor: [Vh, kh, Oh, 0]
      }), nh
    }
    class vh {
      constructor(hh, bh, Bh) {
        this.style = hh, this.capacity = bh, this.half = Bh, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(hh, bh, Bh) {
        var xh;
        let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Bh === this.lastFrame) return !1;
        if (this.lastFrame = Bh, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const kh = null !== (xh = this.particles) && void 0 !== xh ? xh : this.make(hh, bh, Bh);
        return kh && (kh.moveTo(bh, this.half), kh.emit(Vh)), !0
      }
      make(hh, bh, Bh) {
        if (Bh - this.failedFrame < this.retryFrames && Bh >= this.failedFrame) return null;
        const Vh = hh.createParticles(function(hh, bh) {
          var Bh, Vh;
          return {
            texture: null !== (Bh = hh.texture) && void 0 !== Bh ? Bh : hh.soft ? kh : "square_particle",
            capacity: bh,
            minLifeTime: hh.life[0] / xh,
            maxLifeTime: hh.life[1] / xh,
            minEmitPower: hh.power[0] * xh,
            maxEmitPower: hh.power[1] * xh,
            minSize: hh.size[0],
            maxSize: hh.size[1],
            emitRate: 0,
            gravity: [0, hh.lift * xh * xh, 0],
            dir1: [-hh.spread, 1, -hh.spread],
            dir2: [hh.spread, 1, hh.spread],
            colorGradients: hh.ramp ? (Vh = hh.ramp, Vh.map((hh => {
              let {
                at: bh,
                colours: [
                  [Bh, xh, Vh],
                  [kh, Oh, vh]
                ],
                alpha: Zh
              } = hh;
              return {
                timeFraction: bh,
                minColor: [Bh, xh, Vh, Zh],
                maxColor: [kh, Oh, vh, Zh]
              }
            }))) : Oh(hh),
            blendMode: hh.blendMode,
            shrinkFrom: hh.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: bh,
          half: this.half
        });
        return Vh.isLive() ? (this.retryFrames = 0, this.particles = Vh, Vh) : (Vh.dispose(), this.failedFrame = Bh, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var hh;
        null === (hh = this.particles) || void 0 === hh || hh.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44647: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh
    });
    var xh = Bh(933),
      Vh = Bh(87);
    const kh = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function Oh() {
      return "undefined" !== typeof window && (hh = (0, Vh.isMobile)(), bh = (0, xh.e)(), hh && null !== bh && kh.has(bh));
      var hh, bh
    }
  },
  65994: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Zh,
      h: () => vh
    });
    var xh = Bh(10287),
      Vh = Bh(10330),
      kh = Bh(10336);
    const Oh = Vh.k.map((hh => {
      let {
        dx: bh,
        dz: Bh
      } = hh;
      return [bh, 0, Bh]
    }));

    function vh(hh) {
      const bh = xh.l[hh];
      return !!bh && hh !== xh.d && !bh.model && !bh.DW && !1 !== bh.solid && !bh.QG
    }
    class Zh {
      constructor(hh) {
        this.model = hh, this.reshapeOffsets = [...Oh, [0, -1, 0]]
      }
      handles(hh) {
        const bh = xh.l[hh];
        return (null === bh || void 0 === bh ? void 0 : bh.model) === this.model && void 0 !== bh.attachedTop
      }
      affects(hh) {
        return this.handles(hh) || vh(hh) || (0, kh.s)(xh.l[hh])
      }
      shape(hh, bh, Bh, Oh, Zh) {
        let Rh = this.handles(hh(bh, Bh + 1, Oh)) ? Vh.h : 0;
        return Vh.k.forEach(((Zh, nh) => {
          let {
            dx: oh,
            dz: Wh
          } = Zh;
          const Th = hh(bh + oh, Bh, Oh + Wh);
          (this.handles(Th) || vh(Th) || function(hh, bh) {
            const Bh = xh.l[hh];
            return (0, kh.s)(Bh) && (0, kh.l)(Bh.meta.rot) === (0 !== Vh.k[bh].dx)
          }(Th, nh)) && (Rh |= 1 << nh)
        })), (0, xh.o)((0, Vh.i)(xh.l[Zh].meta.rootName, Rh))
      }
    }
  },
  8454: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      h: () => xh,
      i: () => kh,
      j: () => Zh,
      l: () => Oh
    });
    const xh = ["sine", "triangle", "square", "sawtooth"],
      Vh = 55,
      kh = {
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

    function Oh(hh) {
      return "string" !== typeof hh ? hh : Object.hasOwn(kh, hh) ? kh[hh] : null
    }

    function vh(hh, bh, Bh) {
      return Math.min(Bh, Math.max(bh, hh))
    }

    function Zh(hh) {
      const bh = vh(hh.durationMs, 10, 500),
        Bh = vh(hh.attackMs, 0, bh),
        {
          intonation: Vh
        } = hh;
      return {
        waveform: xh.includes(hh.waveform) ? hh.waveform : "sine",
        pitchHz: vh(hh.pitchHz, 20, 4e3),
        glideSemitones: vh(hh.glideSemitones, -24, 24),
        durationMs: bh,
        attackMs: Bh,
        releaseMs: vh(hh.releaseMs, 0, bh - Bh),
        lowpassHz: null === hh.lowpassHz ? null : vh(hh.lowpassHz, 20, 2e4),
        volume: vh(hh.volume, 0, 2),
        intonation: {
          variationSemitones: vh(Vh.variationSemitones, 0, 6),
          declineSemitones: vh(Vh.declineSemitones, 0, 12),
          questionRiseSemitones: vh(Vh.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: vh(Vh.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: vh(hh.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);