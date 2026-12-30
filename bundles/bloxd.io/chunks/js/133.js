export const id = 133;
export const ids = [133];
export const modules = {
  8580: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => jw,
      e: () => Aw
    });
    var sw = xw(8585),
      Kw = xw(486);
    const ow = 120,
      vw = 260,
      Ow = 1.15,
      Ww = 1.2,
      Sw = 2,
      Cw = 1.08,
      Hw = .8,
      bw = .95,
      mw = 8,
      Dw = "[\"')\\]\u300d\u300f\uff09]*",
      Yw = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Dw}$`),
      tw = new RegExp(`[?\uff1f]${Dw}$`),
      Mw = new RegExp(`[!\uff01]${Dw}$`),
      nw = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Vw = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Iw = new RegExp(`[${Vw}]`),
      Nw = new RegExp(`[${Vw}]|[^${Vw}]+`, "g"),
      Pw = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function yw(ww) {
      let dw = 2166136261;
      for (let xw = 0; xw < ww.length; xw++) dw ^= ww.charCodeAt(xw), dw = Math.imul(dw, 16777619);
      return (dw >>> 0) / 4294967295 * 2 - 1
    }

    function Ew(ww) {
      var dw;
      if (Iw.test(ww)) return 1;
      const xw = ww.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        sw = xw.replace(/[^0-9]/g, "");
      if (sw.length > 0 && !/\p{L}/u.test(xw)) return Math.min(sw.length, 4);
      const Kw = null !== (dw = xw.match(Pw)) && void 0 !== dw ? dw : [];
      if (0 === Kw.length) {
        var ow, vw;
        const ww = null !== (ow = null === (vw = xw.match(/\p{L}/gu)) || void 0 === vw ? void 0 : vw.length) && void 0 !== ow ? ow : 0;
        return 0 === ww ? 0 : Math.min(Math.max(1, Math.round(ww / 2.5)), mw)
      }
      const Ow = xw.replace(/[^\p{L}]/gu, ""),
        Ww = Kw.length > 1 && "e" === Kw.at(-1) && Ow.endsWith("e") && !Ow.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(ww.replace(/[^\p{L}]/gu, ""));
      return Math.min(Kw.length - (Ww ? 1 : 0), mw)
    }

    function fw(ww) {
      return ww.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Jw(ww) {
      const dw = ww.replace(/[^\p{L}]/gu, "");
      return dw.length >= 2 && dw === dw.toUpperCase() && dw !== dw.toLowerCase()
    }

    function pw(ww, dw) {
      var xw;
      const mw = dw && (0, sw.k)(dw),
        Dw = null !== (xw = null === mw || void 0 === mw ? void 0 : mw.syllableMs) && void 0 !== xw ? xw : sw.c,
        Vw = function(ww) {
          const dw = [];
          for (const sw of (0, Kw._c)(ww))
            if ("string" === typeof sw)
              for (const ww of sw.split(/(\s+)/)) {
                if ("" === ww) continue;
                if (/^\s+$/.test(ww)) {
                  dw.push({
                    kind: "space",
                    text: ww
                  });
                  continue
                }
                if (!Iw.test(ww)) {
                  dw.push({
                    kind: "word",
                    text: ww,
                    delayMs: 0
                  });
                  continue
                }
                let sw = !0;
                for (const Kw of null !== (xw = ww.match(Nw)) && void 0 !== xw ? xw : []) {
                  var xw;
                  const ww = dw.at(-1);
                  sw || "word" !== (null === ww || void 0 === ww ? void 0 : ww.kind) || Iw.test(Kw) || /[\p{L}\p{N}]/u.test(Kw) ? (sw || dw.push({
                    kind: "space",
                    text: "\u200b"
                  }), dw.push({
                    kind: "word",
                    text: Kw,
                    delayMs: 0
                  }), sw = !1) : ww.text += Kw
                }
              } else dw.push({
                kind: "icon",
                text: sw.icon,
                delayMs: 0
              });
          return dw
        }(ww),
        Pw = [];
      let pw = [];
      for (const sw of Vw) "space" !== sw.kind && (pw.push(sw), Yw.test(sw.text) && (Pw.push(pw), pw = []));
      Pw.push(pw);
      const Tw = [];
      let Uw = 0;
      for (const sw of Pw) {
        var iw, aw;
        const ww = null !== (iw = null === (aw = sw.at(-1)) || void 0 === aw ? void 0 : aw.text) && void 0 !== iw ? iw : "",
          dw = tw.test(ww),
          xw = Mw.test(ww),
          Kw = sw.map((ww => "word" === ww.kind ? Ew(ww.text) : 1)),
          Vw = Kw.findLastIndex((ww => ww > 0));
        for (const [tw, Mw] of sw.entries()) {
          const ww = "word" === Mw.kind,
            sw = Kw[tw];
          Mw.delayMs = Uw;
          for (let Kw = 0; mw && Kw < sw; Kw++) {
            const {
              intonation: ow
            } = mw;
            let vw = Vw > 0 ? -ow.declineSemitones * (tw / Vw) : 0;
            vw += yw(`${fw(Mw.text)}|${Kw}`) * ow.variationSemitones;
            const Yw = Math.min(1, ow.variationSemitones);
            let nw = mw.glideSemitones,
              Iw = 1;
            xw && (vw += ow.exclaimLiftSemitones, Iw *= Ow), dw && tw === Vw && (vw += ow.questionRiseSemitones * (sw > 1 ? .5 + .5 * Kw / (sw - 1) : 1), Kw === sw - 1 && (nw = Math.abs(nw) + ow.questionRiseSemitones / 2)), ww && Jw(Mw.text) && (vw += Sw * Yw, Iw *= Ww), sw > 1 && 0 === Kw && (vw += Hw * Yw, Iw *= Cw), Tw.push({
              atMs: Uw + Kw * Dw,
              semitones: vw,
              glideSemitones: nw,
              durationMs: Kw < sw - 1 ? Math.min(mw.durationMs, Dw * bw) : mw.durationMs,
              level: Iw
            })
          }
          Uw += sw * Dw + (Yw.test(Mw.text) ? vw : nw.test(Mw.text) ? ow : 0)
        }
      }
      return {
        pieces: Vw.map((ww => "space" === ww.kind ? ww : "icon" === ww.kind ? {
          kind: "icon",
          icon: ww.text,
          delayMs: ww.delayMs
        } : {
          kind: "word",
          text: ww.text,
          delayMs: ww.delayMs
        })),
        blips: Tw
      }
    }
    var Tw = xw(1567),
      Uw = xw(1619),
      iw = xw(2831);

    function aw(ww) {
      if ("string" === typeof ww) return ww;
      const dw = Uw.f.get().getCurrentLanguageCode();
      return (0, Tw.B)(dw, ww.translationKey, (0, Tw.x)(ww.params, iw.d.shown))
    }

    function Aw(ww) {
      const dw = void 0 === ww.voice ? null : (0, sw.m)(ww.voice),
        xw = dw && (0, sw.k)(dw);
      return {
        plan: pw(aw(ww.line), xw),
        synth: xw
      }
    }

    function jw(ww) {
      const dw = [];
      let xw = [];
      for (const [Kw, ow] of ww.entries()) {
        var sw;
        "space" === ow.kind && (" " !== ow.text || "icon" !== (null === (sw = ww[Kw + 1]) || void 0 === sw ? void 0 : sw.kind)) ? (xw.length > 0 && dw.push(xw), dw.push([ow]), xw = []) : xw.push(ow)
      }
      return xw.length > 0 && dw.push(xw), dw
    }
  },
  65595: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ad
    });
    var sw = xw(44682),
      Kw = xw(4770),
      ow = xw(10477),
      vw = xw(10389);
    const Ow = ow.t.map((ww => {
        const dw = (0, ow.m)(ww.source, ww.reach).map((ww => vw.m[ww].id)),
          xw = "water" === ww.family;
        return Object.freeze({
          name: ww.kind,
          family: ww.family,
          reach: ww.reach,
          stepTicks: xw ? 5 : 10,
          slopeDistance: xw ? 4 : 2,
          sourceId: vw.m[ww.source].id,
          fallingId: vw.m[(0, ow.k)(ww.source)].id,
          flowingIds: Object.freeze(dw),
          makesSources: "placedWater" === ww.kind,
          stillId: vw.m[ww.still].id
        })
      })),
      Ww = new Map;
    for (const jd of Ow) Ww.set(jd.sourceId, Object.freeze({
      kind: jd,
      state: "source",
      distance: 0
    })), Ww.set(jd.fallingId, Object.freeze({
      kind: jd,
      state: "falling",
      distance: 0
    })), jd.flowingIds.forEach(((ww, dw) => {
      Ww.set(ww, Object.freeze({
        kind: jd,
        state: "flowing",
        distance: dw + 1
      }))
    }));
    const Sw = new Uint8Array(65536);
    for (const [jd, hd] of Ww) Sw[jd] = "source" === hd.state ? 1 : 2;
    const Cw = new Map;
    for (const jd of Ow) Cw.set(jd.stillId, jd.family);
    vw.m.Obsidian.id, vw.m["Messy Stone"].id;

    function Hw(ww, dw) {
      return dw && "water" === ww ? 2 : 0
    }

    function bw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mw() + 1,
        dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow.h,
        xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ow.e;
      const sw = new Uint8Array(ww);
      for (const ow of Ow) {
        const vw = ("water" === ow.family ? 1 : 2) << 4,
          Ow = dw && "water" === ow.family ? 128 : 0,
          Sw = vw | Ow | Hw(ow.family, dw);
        for (const dw of [ow.stillId, ow.sourceId]) dw < ww && (sw[dw] = Sw);
        for (const dw of [ow.fallingId, ...ow.flowingIds]) dw < ww && (sw[dw] = xw ? vw | Ow | 64 | ("flowing" !== (Kw = Ww.get(dw)).state ? 0 : 2 + Math.round(12 * Kw.distance / Kw.kind.reach)) : Sw)
      }
      var Kw;
      return sw
    }

    function mw() {
      let ww = 0;
      for (const dw of Ow) ww = Math.max(ww, dw.stillId, dw.sourceId, dw.fallingId, ...dw.flowingIds);
      return ww
    }
    var Dw = xw(65590),
      Yw = xw(45832);
    class tw {
      constructor() {
        this.bounds = new Int32Array(6 * Yw.f), this.next = new Float64Array(4 * Yw.f), this.sent = new Float64Array(4 * Yw.f), this.Iq = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      ab(ww, dw, xw, sw, Kw) {
        this.midX = ww + sw / 2, this.midY = dw + Kw / 2, this.midZ = xw + sw / 2;
        const ow = this.bounds;
        for (let vw = 0; vw < ow.length; vw += 6) ow[vw] = ow[vw + 1] = ow[vw + 2] = 2147483647, ow[vw + 3] = ow[vw + 4] = ow[vw + 5] = -2147483648
      }
      add(ww, dw, xw, sw) {
        const Kw = (ww >= this.midX ? 1 : 0) | (xw >= this.midY ? 2 : 0) | (sw >= this.midZ ? 4 : 0),
          ow = this.bounds,
          vw = 6 * Kw;
        ow[vw] = Math.min(ow[vw], ww), ow[vw + 1] = Math.min(ow[vw + 1], dw), ow[vw + 2] = Math.min(ow[vw + 2], sw), ow[vw + 3] = Math.max(ow[vw + 3], ww), ow[vw + 4] = Math.max(ow[vw + 4], xw), ow[vw + 5] = Math.max(ow[vw + 5], sw)
      }
      finish(ww) {
        const dw = this.bounds,
          xw = this.next;
        xw.fill(0);
        let sw = 0;
        for (let Kw = 0; Kw < dw.length; Kw += 6) {
          if (dw[Kw] > dw[Kw + 3]) continue;
          const ww = dw[Kw + 3] + 1 - dw[Kw],
            ow = dw[Kw + 4] + 1 - dw[Kw + 1],
            vw = dw[Kw + 5] + 1 - dw[Kw + 2],
            Ow = 4 * sw;
          xw[Ow] = dw[Kw] + ww / 2, xw[Ow + 1] = dw[Kw + 1] + ow / 2, xw[Ow + 2] = dw[Kw + 2] + vw / 2, xw[Ow + 3] = Math.sqrt(ww * ww + ow * ow + vw * vw) / 2 + 8, sw++
        }
        this.send(ww, sw)
      }
      clear(ww) {
        this.next.fill(0), this.send(ww, 0)
      }
      send(ww, dw) {
        const {
          next: xw,
          sent: sw
        } = this;
        let Kw = dw === this.Iq;
        for (let ow = 0; Kw && ow < xw.length; ow++) Kw = xw[ow] === sw[ow];
        Kw || (sw.set(xw), this.Iq = dw, ww.setLavaLights(sw, dw))
      }
    }
    var Mw = xw(65603);
    const nw = 16,
      Vw = Math.sqrt(16 / 24),
      Iw = .05,
      Nw = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      Pw = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: Kw.b.Standard,
        soft: !1
      },
      yw = {
        colours: Nw,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...Pw,
        hold: .95
      },
      Ew = {
        ...yw,
        life: [Vw, Vw],
        lift: -24,
        hold: .7
      };

    function fw(ww) {
      return Math.sqrt(2 * (ww / 4 - Iw) / 24)
    }

    function Jw(ww) {
      const dw = vw.m[ww];
      return 0 !== ww && !dw.model && !dw.eb && !dw.transTex
    }
    const pw = [(0, Dw.l)(0, ...Nw), (0, Dw.l)(.35, [228, 92, 24], [220, 84, 22]), (0, Dw.l)(.85, [206, 70, 18], [198, 64, 16]), (0, Dw.l)(1, [196, 62, 16], [188, 56, 14])],
      Tw = {
        ...Pw,
        ramp: pw,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      Uw = [0, 0, 0];
    var iw = function(ww) {
      return ww[ww.Free = 0] = "Free", ww[ww.Hanging = 1] = "Hanging", ww[ww.Falling = 2] = "Falling", ww
    }(iw || {});

    function aw() {
      return {
        xs: new Int32Array(nw),
        ys: new Int32Array(nw),
        zs: new Int32Array(nw),
        ceilings: new Uint16Array(nw)
      }
    }
    class Aw {
      constructor(ww, dw) {
        this.lava = ww, this.fluidColumn = dw, this.hang = new Dw.h(yw, 4, Uw), this.land = new Dw.h(Tw, 4, Uw), this.falls = Array.from({
          length: 33
        }, ((ww, dw) => new Dw.h(function(ww) {
          if (0 === ww) return Ew;
          const dw = fw(ww) + .05;
          return {
            ...Ew,
            life: [dw, dw],
            hold: .9
          }
        }(dw), 4, Uw))), this.live = aw(), this.count = 0, this.next = aw(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: iw.Free,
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
      consider(ww, dw, xw, sw) {
        let Kw = xw;
        for (; Kw > xw - 2 + 1 && this.lava[ww.getBlockId(dw, Kw - 1, sw)];) Kw--;
        const ow = Kw - 1,
          vw = ww.getBlockId(dw, ow, sw);
        if (!(0, Mw.h)(vw) || !this.dripsUnder(ww, dw, ow, sw)) return;
        this.seen++;
        const Ow = this.seen <= nw ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (Ow < nw) {
          const ww = this.next;
          ww.xs[Ow] = dw, ww.ys[Ow] = ow, ww.zs[Ow] = sw, ww.ceilings[Ow] = vw
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, nw);
        const ww = this.next;
        this.next = this.live, this.live = ww
      }
      update(ww, dw, xw) {
        this.active > 0 && this.step(ww, dw, xw), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * dw, 1), this.budget >= 1 && this.active < 4 && this.start(ww, xw) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const ww of this.drips) ww.phase = iw.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const ww of this.falls) ww.dispose()
      }
      dripsUnder(ww, dw, xw, sw) {
        return 0 === ww.getBlockId(dw, xw - 1, sw) && ww.isBlockInLoadedChunk(dw, xw - 1, sw)
      }
      start(ww, dw) {
        const xw = Math.floor(Math.random() * this.count),
          sw = this.live,
          Kw = sw.xs[xw],
          ow = sw.ys[xw],
          Ow = sw.zs[xw];
        if (ww.getBlockId(Kw, ow, Ow) !== sw.ceilings[xw] || !this.lava[ww.getBlockId(Kw, ow + 1, Ow)] || !this.dripsUnder(ww, Kw, ow, Ow)) return !1;
        const Ww = this.drips.find((ww => ww.phase === iw.Free)),
          Sw = Ww.at;
        if (Sw[0] = Kw + .5 + .35 * (2 * Math.random() - 1), Sw[1] = ow - Iw, Sw[2] = Ow + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(ww, Sw, dw)) return !1;
        Ww.phase = iw.Hanging, Ww.timer = 2, Ww.drop = 0, Ww.speck = !1;
        let Cw = 0;
        for (let Hw = ow - 2; Hw > ow - 1 - 8; Hw--) {
          const dw = ww.getBlockId(Kw, Hw, Ow);
          if (0 !== dw) {
            if (vw.m[dw].eb) {
              const xw = !Jw(Cw) && dw < this.fluidColumn.length && ww.drawsLoweredFluidTops() ? 15 & this.fluidColumn[dw] : 0;
              Ww.drop = Math.ceil((16 * (ow - Hw - 1) + xw) / 4);
              break
            }
            if (ww.isSolidToPlayerBlockId(dw)) {
              Ww.speck = (0, Mw.h)(dw), Ww.drop = 4 * (ow - Hw - (Ww.speck ? 1 : 0));
              break
            }
            Cw = dw
          } else Cw = dw
        }
        return this.active++, !0
      }
      step(ww, dw, xw) {
        for (const sw of this.drips) {
          if (sw.phase === iw.Free) continue;
          if (sw.timer -= dw, sw.timer > 0) continue;
          if (sw.phase === iw.Hanging) {
            this.falls[sw.drop].emit(ww, sw.at, xw) && (sw.phase = iw.Falling, sw.timer = sw.drop ? fw(sw.drop) + .05 : Vw);
            continue
          }
          const Kw = this.at;
          Kw[0] = sw.at[0], Kw[1] = sw.at[1] + Iw - sw.drop / 4 + .03, Kw[2] = sw.at[2], sw.speck && !this.land.emit(ww, Kw, xw) || (sw.phase = iw.Free, this.active--)
        }
      }
    }
    class jw {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.marginMs = ww, this.dryMs = dw, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(ww, dw, xw) {
        if (ww === this.in) return !1;
        if (this.in = ww, ww) {
          const ww = xw - this.outSinceMs;
          return this.fresh = Number.isNaN(ww) || ww >= this.dryMs - this.marginMs, this.inSinceMs = xw, !1
        }
        const sw = xw - this.inSinceMs;
        this.outSinceMs = xw;
        const Kw = this.marginMs;
        return dw && sw >= 250 - Kw && (this.fresh || sw >= 1500 - Kw)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class hw {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(ww, dw, xw) {
        return ww ? (this.outSinceMs = -1 / 0, this.redip && xw - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = xw), xw - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = xw), xw - this.outSinceMs >= (dw ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = xw), !1))
      }
      lift(ww) {
        this.reset(), this.redip = !0, this.dryFromMs = ww
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class qw {
      constructor(ww, dw) {
        this.localPlayerId = ww, this.lava = dw, this.hold = new hw, this.surface = new jw(100, 800)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(ww, dw) {
        const xw = this.inLava(ww);
        if (this.surface.update(xw, !0, dw) && this.hold.isIn) return this.hold.lift(dw), ww.setLavaMuffle(!1), !0;
        const sw = !xw && this.hold.isIn && ww.isAlive(this.localPlayerId) && this.bodyInLava(ww);
        return !!this.hold.update(xw, sw, dw) && (ww.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(ww) {
        this.hold.isIn && ww.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(ww) {
        const dw = ww.getCameraPosition(),
          xw = Math.floor(dw[0]),
          sw = Math.floor(dw[1]),
          Kw = Math.floor(dw[2]);
        return !!(Number.isFinite(xw) && Number.isFinite(sw) && Number.isFinite(Kw)) && (0 !== this.lava[ww.getBlockId(xw, sw, Kw)] && ww.isAlive(this.localPlayerId))
      }
      bodyInLava(ww) {
        const dw = ww.getPositionView(this.localPlayerId);
        if (!dw) return !1;
        const xw = Math.floor(dw[0]),
          sw = Math.floor(dw[1]),
          Kw = Math.floor(dw[2]);
        return 0 !== this.lava[ww.getBlockId(xw, sw, Kw)] || 0 !== this.lava[ww.getBlockId(xw, sw + 1, Kw)]
      }
    }
    var uw = xw(161),
      rw = xw(952);
    const lw = 20,
      kw = 400,
      Qw = 17 / 7,
      Rw = 17 / 3,
      zw = 64,
      ew = Math.ceil(5) + 1,
      Gw = Math.ceil(2) + 1,
      Fw = ew * Gw * ew;

    function Zw(ww, dw, xw, sw) {
      const Kw = dw - ww[0],
        ow = function(ww) {
          const dw = Math.abs(ww);
          return dw <= 3 ? dw : 3 + (dw - 3) * (ww > 0 ? Rw : Qw)
        }(xw - ww[1]),
        vw = sw - ww[2];
      return Kw * Kw + ow * ow + vw * vw
    }
    const Xw = new Uint8Array(65536);
    for (const jd of function(ww) {
        return Ow.filter((dw => dw.family === ww)).flatMap((ww => [ww.stillId, ww.sourceId, ww.fallingId, ...ww.flowingIds]))
      }("lava")) Xw[jd] = 1;
    class Bw {
      constructor(ww) {
        this.ear = ww, this.cubes = new Int32Array(3 * Fw).fill(2147483647), this.versions = new Float64Array(Fw).fill(-1), this.readAt = new Float64Array(Fw).fill(-1 / 0), this.counts = new Uint8Array(Fw), this.tops = new Int8Array(Fw * zw).fill(-1), this.ids = new Uint16Array(zw), this.heights = new Int32Array(zw), this.next = Fw, this.roundMs = -1 / 0, this.hasReread = !1, this.bestSlot = -1, this.bestColumn = 0, this.bestSq = 0
      }
      beginSweep() {
        this.hasReread = !1
      }
      step(ww, dw) {
        if (this.next === Fw) {
          if (dw - this.roundMs < 500) return;
          this.next = 0, this.roundMs = dw
        }
        const {
          ear: xw
        } = this, sw = Math.floor((xw[0] - lw) / 8), Kw = Math.floor((xw[1] - 10 - 1) / 8), ow = Math.floor((xw[2] - lw) / 8);
        for (let vw = 0; vw < 12 && this.next < Fw; vw++) {
          const xw = this.next++,
            vw = sw + xw % ew,
            Ow = ow + Math.floor(xw / ew) % ew,
            Ww = Kw + Math.floor(xw / (ew * ew));
          if (this.cubeSq(vw, Ww, Ow) < kw && this.refresh(ww, vw, Ww, Ow, dw)) return
        }
      }
      nearest(ww, dw, xw, sw, Kw) {
        for (let ow = 0; ow < 6; ow++) {
          this.bestSlot = -1, this.bestSq = dw;
          let ow = -1,
            vw = dw;
          for (let ww = 0; ww < Fw; ww++) {
            const dw = 0 === this.counts[ww] ? 1 / 0 : this.slotSq(ww);
            dw < vw && (vw = dw, ow = ww)
          }
          if (ow < 0) return dw;
          this.searchCube(ow, xw, sw);
          for (let ww = 0; ww < Fw; ww++) ww !== ow && 0 !== this.counts[ww] && this.slotSq(ww) < this.bestSq && this.searchCube(ww, xw, sw);
          const Ow = this.bestSlot;
          if (Ow < 0) return dw;
          const Ww = Ow * zw + this.bestColumn,
            Sw = 8 * this.cubes[3 * Ow] + this.bestColumn % 8,
            Cw = 8 * this.cubes[3 * Ow + 1] + this.tops[Ww],
            Hw = 8 * this.cubes[3 * Ow + 2] + Math.floor(this.bestColumn / 8);
          if (Kw.id = ww.getBlockId(Sw, Cw, Hw), 0 !== Xw[Kw.id] && 0 === ww.getBlockId(Sw, Cw + 1, Hw)) return Kw.cell[0] = Sw, Kw.cell[1] = Cw, Kw.cell[2] = Hw, this.bestSq;
          this.markUnread(Ow), this.hasReread ? (this.tops[Ww] = -1, this.counts[Ow]--) : (this.hasReread = !0, this.refresh(ww, this.cubes[3 * Ow], this.cubes[3 * Ow + 1], this.cubes[3 * Ow + 2], performance.now()))
        }
        return dw
      }
      reset() {
        this.roundMs !== -1 / 0 && (this.versions.fill(-1), this.readAt.fill(-1 / 0), this.counts.fill(0), this.next = Fw, this.roundMs = -1 / 0)
      }
      searchCube(ww, dw, xw) {
        const sw = 8 * this.cubes[3 * ww],
          Kw = 8 * this.cubes[3 * ww + 1],
          ow = 8 * this.cubes[3 * ww + 2];
        for (let vw = 0; vw < zw; vw++) {
          const Ow = this.tops[ww * zw + vw];
          if (Ow < 0) continue;
          const Ww = sw + vw % 8,
            Sw = Kw + Ow,
            Cw = ow + Math.floor(vw / 8),
            Hw = Zw(this.ear, Ww + .5, Sw + 1, Cw + .5);
          Hw < this.bestSq && (Ww + .5 - dw[0]) ** 2 + (Sw + 1 - dw[1]) ** 2 + (Cw + .5 - dw[2]) ** 2 >= xw * xw && (this.bestSq = Hw, this.bestSlot = ww, this.bestColumn = vw)
        }
      }
      refresh(ww, dw, xw, sw, Kw) {
        var ow;
        const vw = uw.d.mod(dw, ew) + ew * (uw.d.mod(sw, ew) + ew * uw.d.mod(xw, Gw)),
          Ow = this.cubes[3 * vw] === dw && this.cubes[3 * vw + 1] === xw && this.cubes[3 * vw + 2] === sw,
          Ww = rw.f.Ub / 8,
          Sw = Math.floor(dw / Ww),
          Cw = Math.floor(xw / Ww),
          Hw = Math.floor(sw / Ww),
          bw = ww.getChunkVersion(Sw, Cw, Hw);
        if (null === bw) return this.counts[vw] = 0, this.markUnread(vw), !1;
        const mw = uw.d.mod(xw, Ww) === Ww - 1 ? bw + (null !== (ow = ww.getChunkVersion(Sw, Cw + 1, Hw)) && void 0 !== ow ? ow : 0) : bw;
        if (Ow && (this.versions[vw] === mw || Kw - this.readAt[vw] < 5e3)) return !1;
        this.cubes[3 * vw] = dw, this.cubes[3 * vw + 1] = xw, this.cubes[3 * vw + 2] = sw, this.versions[vw] = mw, this.readAt[vw] = Kw;
        const Dw = 8 * dw,
          Yw = 8 * xw,
          tw = 8 * sw,
          {
            ids: Mw,
            heights: nw,
            tops: Vw
          } = this;
        ww.readColumnTops(Dw, tw, Dw + 8, tw + 8, Yw, Yw + 8, Xw, Mw, nw);
        let Iw = 0;
        for (let Nw = 0; Nw < zw; Nw++) {
          let dw = -1;
          if (0 !== Mw[Nw]) {
            const xw = Dw + Nw % 8,
              sw = nw[Nw],
              Kw = tw + Math.floor(Nw / 8);
            ww.isBlockInLoadedChunk(xw, sw + 1, Kw) && 0 === ww.getBlockId(xw, sw + 1, Kw) && (dw = sw - Yw, Iw++)
          }
          Vw[vw * zw + Nw] = dw
        }
        return this.counts[vw] = Iw, !0
      }
      markUnread(ww) {
        this.versions[ww] = -1, this.readAt[ww] = -1 / 0
      }
      slotSq(ww) {
        return this.cubeSq(this.cubes[3 * ww], this.cubes[3 * ww + 1], this.cubes[3 * ww + 2])
      }
      cubeSq(ww, dw, xw) {
        const {
          ear: sw
        } = this;
        return Zw(sw, uw.d.clamp(sw[0], 8 * ww + .5, 8 * (ww + 1) - .5), uw.d.clamp(sw[1], 8 * dw + 1, 8 * (dw + 1)), uw.d.clamp(sw[2], 8 * xw + .5, 8 * (xw + 1) - .5))
      }
    }
    var Lw = xw(14125);
    const gw = [.5, .75],
      wd = [.9, 1.1],
      dd = rw.f.hD * rw.f.playerEyeToHeightRatio;
    class xd {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Kd;
        this.localPlayerId = ww, this.ambientLoops = dw, this.loops = [null, null], this.levels = [0, 0], this.quietAt = [1 / 0, 1 / 0], this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.far = new Bw(this.ear), this.nearest = [0, 0, 0], this.nearestSq = kw, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.found = {
          cell: [0, 0, 0],
          id: 0
        }, this.popAt = [0, 0, 0], this.popSettings = {
          vs: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0
      }
      readAhead(ww, dw) {
        this.loopsOn && this.far.step(ww, dw)
      }
      beginSweep(ww) {
        Wd(this.ear, ww[0], ww[1] + dd, ww[2]), this.far.beginSweep(), this.nearestSq = kw, this.loopsOn = this.ambientLoops()
      }
      offer(ww, dw, xw, sw) {
        if (!this.loopsOn) return;
        const Kw = Zw(this.ear, ww + .5, dw + 1, xw + .5);
        Kw < this.nearestSq && (this.nearestSq = Kw, Wd(this.nearestCell, ww, dw, xw), Od(this.nearest, this.nearestCell), this.nearestId = sw)
      }
      endSweep(ww, dw, xw, sw) {
        const Kw = this.loopsOn ? this.far.nearest(ww, this.nearestSq, this.ear, 0, this.found) : this.nearestSq;
        Kw < this.nearestSq && (this.nearestSq = Kw, vd(this.nearestCell, this.found.cell), Od(this.nearest, this.nearestCell), this.nearestId = this.found.id);
        const ow = this.nearestSq < kw;
        if (!this.loopsOn || !ow && !sw) return this.quieten(0), void this.quieten(1);
        ow || (Wd(this.nearest, this.ear[0], this.ear[1] - dd, this.ear[2]), this.nearestId = -1), this.loops[1] && od(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < od(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), this.quietAt.reverse(), vd(this.secondCell, this.firstCell), this.secondId = this.firstId, vd(this.second, this.placed[1])), this.place(ww, 0, this.nearest, sw ? .5 : 0), vd(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(ww, dw, xw) ? this.place(ww, 1, this.second) : this.quieten(1)
      }
      pop(ww, dw) {
        var xw;
        if (od(dw[0], dw[1], dw[2], this.ear) > 36) return;
        const sw = (0, Lw.g)("lavaPop");
        sw && (vd(this.popAt, dw), null === (xw = ww.playSound(this.localPlayerId, sw, Sd(gw), Sd(wd), this.popSettings)) || void 0 === xw || xw.setPannerAttr(sd))
      }
      loopAt(ww) {
        return this.loops[ww] ? this.placed[ww] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.far.reset()
      }
      pickSecond(ww, dw, xw) {
        let {
          xs: sw,
          ys: Kw,
          zs: ow,
          blockIds: vw
        } = dw, Ow = -1, Ww = kw;
        for (let Mw = 0; Mw < xw; Mw++) {
          const ww = sw[Mw] + .5,
            dw = Kw[Mw] + 1,
            xw = ow[Mw] + .5;
          if (od(ww, dw, xw, this.nearest) < 25) continue;
          const vw = Zw(this.ear, ww, dw, xw);
          vw < Ww && (Ww = vw, Ow = Mw)
        }
        const Sw = this.far.nearest(ww, Ww, this.nearest, 5, this.found),
          Cw = Sw < Ww;
        Ww = Sw;
        const [Hw, bw, mw] = this.secondCell, [Dw, Yw, tw] = this.second;
        if (this.loops[1] && ww.getBlockId(Hw, bw, mw) === this.secondId && 0 === ww.getBlockId(Hw, bw + 1, mw) && od(Dw, Yw, tw, this.nearest) >= 25 && Math.sqrt(Zw(this.ear, Dw, Yw, tw)) < Math.min(lw, Math.sqrt(Ww) + 2)) return !0;
        if (Cw) vd(this.secondCell, this.found.cell), this.secondId = this.found.id;
        else {
          if (!(Ow >= 0)) return !1;
          Wd(this.secondCell, sw[Ow], Kw[Ow], ow[Ow]), this.secondId = vw[Ow]
        }
        return Od(this.second, this.secondCell), !0
      }
      place(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Kw = Math.sqrt(Zw(this.ear, xw[0], xw[1], xw[2])),
          ow = Math.max(sw, .5 * Math.max(0, 1 - Kw / lw) ** 1.5);
        vd(this.placed[dw], xw), this.quietAt[dw] = 1 / 0;
        let vw = this.loops[dw];
        var Ow;
        (vw || (vw = this.loops[dw] = ww.playSound(this.localPlayerId, "lavaNear", 0, 1, void 0, !0), this.levels[dw] = 0), Math.abs(ow - this.levels[dw]) > .002) && (this.levels[dw] = ow, null === (Ow = vw) || void 0 === Ow || Ow.fadeRelativeVolume(ow, 550))
      }
      quieten(ww) {
        const dw = this.loops[ww];
        if (!dw) return;
        const xw = performance.now();
        this.quietAt[ww] === 1 / 0 ? (this.quietAt[ww] = xw, this.levels[ww] = 0, dw.fadeRelativeVolume(0, 550)) : xw - this.quietAt[ww] >= 550 && this.stopLoop(ww)
      }
      stopLoop(ww) {
        var dw;
        null === (dw = this.loops[ww]) || void 0 === dw || dw.stop(), this.loops[ww] = null, this.levels[ww] = 0, this.quietAt[ww] = 1 / 0
      }
    }
    const sd = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Kd() {
      return !0
    }

    function od(ww, dw, xw, sw) {
      return (ww - sw[0]) ** 2 + (dw - sw[1]) ** 2 + (xw - sw[2]) ** 2
    }

    function vd(ww, dw) {
      ww[0] = dw[0], ww[1] = dw[1], ww[2] = dw[2]
    }

    function Od(ww, dw) {
      Wd(ww, dw[0] + .5, dw[1] + 1, dw[2] + .5)
    }

    function Wd(ww, dw, xw, sw) {
      ww[0] = dw, ww[1] = xw, ww[2] = sw
    }

    function Sd(ww) {
      let [dw, xw] = ww;
      return dw + Math.random() * (xw - dw)
    }
    const Cd = 17,
      Hd = Math.ceil(4.25),
      bd = 64,
      md = 6 - .3 * Math.SQRT2,
      Dd = {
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
        blendMode: Kw.b.Add,
        soft: !1
      },
      Yd = {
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
        blendMode: Kw.b.Add,
        soft: !1
      },
      td = {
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
        blendMode: Kw.b.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      cd = {
        ...td,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      Md = [.45, 0, .45],
      nd = [.04, 0, .04],
      Vd = [.08, 0, .08],
      Id = [.35, 0, .35];

    function Nd(ww, dw) {
      return Math.ceil((dw * ww.life[1] + 1) * ww.count)
    }
    const Pd = Nd(Dd, 4),
      yd = Nd(Yd, .5),
      Ed = Nd(td, .5),
      fd = Nd(cd, .6);

    function Jd(ww, dw, xw, sw, Kw, ow, vw) {
      ww.xs[dw] = xw, ww.ys[dw] = sw, ww.zs[dw] = Kw, ww.blockIds[dw] = ow, ww.surfaceYs[dw] = vw
    }

    function pd() {
      return {
        xs: new Int32Array(bd),
        ys: new Int32Array(bd),
        zs: new Int32Array(bd),
        blockIds: new Uint16Array(bd),
        surfaceYs: new Float32Array(bd)
      }
    }
    class Td {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = ww, this.sounds = dw, this.lava = Xw, this.fluidColumn = bw(), this.embers = new Dw.h(Dd, Pd, Md), this.pops = new Dw.h(Yd, yd, nd), this.popSmoke = new Dw.h(td, Ed, Vd), this.smoke = new Dw.h(cd, fd, Id), this.drips = new Aw(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = pd(), this.count = 0, this.next = pd(), this.seen = 0, this.nearLive = pd(), this.nearCount = 0, this.nearNext = pd(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Hd * Cd), this.heights = new Int32Array(Hd * Cd), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new tw, this.eye = dw ? new qw(ww, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(ww, dw) {
        this.frame++;
        const xw = ww.particlesEnabled();
        if (!xw && !this.sounds) return void this.reset(ww);
        const sw = this.eye;
        sw && (this.lavaNear || sw.busy) && sw.update(ww, performance.now()) && (this.lastSweepMs = -1 / 0);
        const Kw = xw && this.drawsParticles;
        if (this.dripping && !Kw && this.drips.reset(), this.dripping = Kw, this.band < 4) {
          var ow;
          if (this.sweepBand(ww), dw >= 50) null === (ow = this.sounds) || void 0 === ow || ow.readAhead(ww, performance.now())
        } else {
          const dw = performance.now();
          if (dw - this.lastSweepMs >= 500) {
            const xw = ww.getPositionView(this.localPlayerId);
            if (!xw) return void this.reset(ww);
            this.lastSweepMs = dw, this.startSweep(xw), this.sweepBand(ww)
          } else {
            var vw;
            null === (vw = this.sounds) || void 0 === vw || vw.readAhead(ww, dw)
          }
        }
        const Ow = Math.min(dw, 250) / 1e3;
        this.emit(ww, Ow, xw), Kw && this.drips.update(ww, Ow, this.frame)
      }
      dispose(ww) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(ww)
      }
      reset(ww) {
        var dw, xw;
        this.lights.clear(ww), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (dw = this.eye) || void 0 === dw || dw.reset(ww), null === (xw = this.sounds) || void 0 === xw || xw.stop()
      }
      startSweep(ww) {
        var dw;
        this.x0 = Math.floor(ww[0]) - 8, this.y0 = Math.floor(ww[1]) - 5, this.z0 = Math.floor(ww[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = ww[0], this.ear[1] = ww[1] + dd, this.ear[2] = ww[2], this.feetY = ww[1], this.band = 0, this.lights.ab(this.x0, this.y0, this.z0, Cd, 9), this.drips.beginSweep(), null === (dw = this.sounds) || void 0 === dw || dw.beginSweep(ww)
      }
      sweepBand(ww) {
        const {
          ids: dw,
          heights: xw,
          next: sw,
          nearNext: Kw,
          ear: ow,
          x0: vw,
          y0: Ow
        } = this, Ww = this.z0 + this.band * Hd, Sw = Math.min(Ww + Hd, this.z0 + Cd), Cw = (Sw - Ww) * Cd;
        ww.readColumnTops(vw, Ww, vw + Cd, Sw, Ow, Ow + 9, this.lava, dw, xw);
        const Hw = ww.drawsLoweredFluidTops();
        for (let tw = 0; tw < Cw; tw++) {
          var bw;
          const Sw = dw[tw];
          if (0 === Sw) continue;
          this.lavaSeen = !0;
          const Cw = vw + tw % Cd,
            mw = xw[tw],
            Dw = Ww + Math.floor(tw / Cd);
          if (this.lights.add(Cw, Ow, mw, Dw), this.dripping && this.drips.consider(ww, Cw, mw, Dw), !ww.isBlockInLoadedChunk(Cw, mw + 1, Dw) || 0 !== ww.getBlockId(Cw, mw + 1, Dw)) continue;
          null === (bw = this.sounds) || void 0 === bw || bw.offer(Cw, mw, Dw, Sw), this.seen++;
          const Yw = this.seen <= bd ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            Mw = mw + 1 - (Hw ? (15 & this.fluidColumn[Sw]) / 16 : 0);
          Yw < bd && Jd(sw, Yw, Cw, mw, Dw, Sw, Mw);
          const nw = Cw + .5 - ow[0],
            Vw = Dw + .5 - ow[2],
            Iw = Math.max(Math.abs(Mw - ow[1]), Math.abs(Mw - this.feetY));
          if (nw * nw + Iw * Iw + Vw * Vw <= md * md) {
            this.nearSeen++;
            const ww = this.nearSeen <= bd ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            ww < bd && Jd(Kw, ww, Cw, mw, Dw, Sw, Mw)
          }
        }
        var mw, Dw, Yw;
        (this.band++, 4 === this.band) && (this.lights.finish(ww), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, bd), this.next = this.live, this.live = sw, this.nearCount = Math.min(this.nearSeen, bd), this.nearNext = this.nearLive, this.nearLive = Kw, this.drips.endSweep(), null === (mw = this.sounds) || void 0 === mw || mw.endSweep(ww, sw, this.count, null !== (Dw = null === (Yw = this.eye) || void 0 === Yw ? void 0 : Yw.isInside) && void 0 !== Dw && Dw))
      }
      emit(ww, dw, xw) {
        const sw = this.count;
        if (0 === sw) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Kw;
        (this.emberBudget = Ud(this.emberBudget, sw, 3, 4, dw), this.popBudget = Ud(this.popBudget, this.nearCount, 14, .5, dw), this.smokeBudget = Ud(this.smokeBudget, sw, 6, .6, dw), xw && this.emberBudget >= 1 && this.pickCell(ww, this.live, sw, 0) && this.embers.emit(ww, this.centre, this.frame) && this.emberBudget--, xw && this.smokeBudget >= 1 && this.pickCell(ww, this.live, sw, 0) && this.smoke.emit(ww, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(ww, this.nearLive, this.nearCount, .3) && (!xw || this.pops.emit(ww, this.centre, this.frame))) && (xw && this.popSmoke.emit(ww, this.centre, this.frame), null === (Kw = this.sounds) || void 0 === Kw || Kw.pop(ww, this.centre), this.popBudget--)
      }
      pickCell(ww, dw, xw, sw) {
        const Kw = Math.floor(Math.random() * xw),
          ow = dw.xs[Kw],
          vw = dw.ys[Kw],
          Ow = dw.zs[Kw];
        if (ww.getBlockId(ow, vw, Ow) !== dw.blockIds[Kw] || 0 !== ww.getBlockId(ow, vw + 1, Ow)) return !1;
        const Ww = this.centre;
        return Ww[0] = ow + .5 + sw * (2 * Math.random() - 1), Ww[1] = dw.surfaceYs[Kw], Ww[2] = Ow + .5 + sw * (2 * Math.random() - 1), !0
      }
    }

    function Ud(ww, dw, xw, sw, Kw) {
      return Math.min(ww + Math.min(dw / xw, sw) * Kw, 2)
    }

    function Ad(ww, dw) {
      let xw;
      const Kw = new Td(ww, new xd(ww, dw));
      return {
        onCreate(ww) {
          xw = ww, (0, sw.c)() && Kw.drawNoParticles()
        },
        onAfterRender(ww) {
          Kw.onAfterRender(xw, ww)
        },
        onClose() {
          Kw.dispose(xw)
        }
      }
    }
  },
  65590: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      h: () => Ow,
      l: () => Kw
    });
    const sw = 1 / .6;

    function Kw(ww, dw, xw) {
      return {
        at: ww,
        colours: [dw, xw],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const ow = {
      kind: "smokePuff"
    };

    function vw(ww) {
      const [
        [dw, xw, sw],
        [Kw, ow, vw]
      ] = ww.colours, [Ow, Ww] = "number" === typeof ww.alpha ? [ww.alpha, ww.alpha] : ww.alpha, Sw = {
        minColor: [dw, xw, sw, Ow],
        maxColor: [Kw, ow, vw, Ww]
      }, Cw = [{
        timeFraction: 0,
        ...Sw
      }];
      return ww.hold && Cw.push({
        timeFraction: ww.hold,
        ...Sw
      }), Cw.push({
        timeFraction: 1,
        minColor: [dw, xw, sw, 0],
        maxColor: [Kw, ow, vw, 0]
      }), Cw
    }
    class Ow {
      constructor(ww, dw, xw) {
        this.style = ww, this.capacity = dw, this.half = xw, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(ww, dw, xw) {
        var sw;
        let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (xw === this.lastFrame) return !1;
        if (this.lastFrame = xw, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const ow = null !== (sw = this.particles) && void 0 !== sw ? sw : this.make(ww, dw, xw);
        return ow && (ow.moveTo(dw, this.half), ow.emit(Kw)), !0
      }
      make(ww, dw, xw) {
        if (xw - this.failedFrame < this.retryFrames && xw >= this.failedFrame) return null;
        const Kw = ww.createParticles(function(ww, dw) {
          var xw, Kw;
          return {
            texture: null !== (xw = ww.texture) && void 0 !== xw ? xw : ww.soft ? ow : "square_particle",
            capacity: dw,
            minLifeTime: ww.life[0] / sw,
            maxLifeTime: ww.life[1] / sw,
            minEmitPower: ww.power[0] * sw,
            maxEmitPower: ww.power[1] * sw,
            minSize: ww.size[0],
            maxSize: ww.size[1],
            emitRate: 0,
            gravity: [0, ww.lift * sw * sw, 0],
            dir1: [-ww.spread, 1, -ww.spread],
            dir2: [ww.spread, 1, ww.spread],
            colorGradients: ww.ramp ? (Kw = ww.ramp, Kw.map((ww => {
              let {
                at: dw,
                colours: [
                  [xw, sw, Kw],
                  [ow, vw, Ow]
                ],
                alpha: Ww
              } = ww;
              return {
                timeFraction: dw,
                minColor: [xw, sw, Kw, Ww],
                maxColor: [ow, vw, Ow, Ww]
              }
            }))) : vw(ww),
            blendMode: ww.blendMode,
            shrinkFrom: ww.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: dw,
          half: this.half
        });
        return Kw.isLive() ? (this.retryFrames = 0, this.particles = Kw, Kw) : (Kw.dispose(), this.failedFrame = xw, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var ww;
        null === (ww = this.particles) || void 0 === ww || ww.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44682: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw
    });
    var sw = xw(1005),
      Kw = xw(106);
    const ow = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function vw() {
      return "undefined" !== typeof window && (ww = (0, Kw.isMobile)(), dw = (0, sw.e)(), ww && null !== dw && ow.has(dw));
      var ww, dw
    }
  },
  65603: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww,
      h: () => Ow
    });
    var sw = xw(10389),
      Kw = xw(10435),
      ow = xw(10442);
    const vw = Kw.n.map((ww => {
      let {
        dx: dw,
        dz: xw
      } = ww;
      return [dw, 0, xw]
    }));

    function Ow(ww) {
      const dw = sw.m[ww];
      return !!dw && ww !== sw.e && !dw.model && !dw.eb && !1 !== dw.solid && !dw.kR
    }
    class Ww {
      constructor(ww) {
        this.model = ww, this.reshapeOffsets = [...vw, [0, -1, 0]]
      }
      handles(ww) {
        const dw = sw.m[ww];
        return (null === dw || void 0 === dw ? void 0 : dw.model) === this.model && void 0 !== dw.attachedTop
      }
      affects(ww) {
        return this.handles(ww) || Ow(ww) || (0, ow.o)(sw.m[ww])
      }
      shape(ww, dw, xw, vw, Ww) {
        let Sw = this.handles(ww(dw, xw + 1, vw)) ? Kw.i : 0;
        return Kw.n.forEach(((Ww, Cw) => {
          let {
            dx: Hw,
            dz: bw
          } = Ww;
          const mw = ww(dw + Hw, xw, vw + bw);
          (this.handles(mw) || Ow(mw) || function(ww, dw) {
            const xw = sw.m[ww];
            return (0, ow.o)(xw) && (0, ow.l)(xw.meta.rot) === (0 !== Kw.n[dw].dx)
          }(mw, Cw)) && (Sw |= 1 << Cw)
        })), (0, sw.o)((0, Kw.l)(sw.m[Ww].meta.rootName, Sw))
      }
    }
  },
  8585: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => sw,
      h: () => ow,
      k: () => Ww,
      m: () => vw
    });
    const sw = ["sine", "triangle", "square", "sawtooth"],
      Kw = 55,
      ow = {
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

    function vw(ww) {
      return "string" !== typeof ww ? ww : Object.hasOwn(ow, ww) ? ow[ww] : null
    }

    function Ow(ww, dw, xw) {
      return Math.min(xw, Math.max(dw, ww))
    }

    function Ww(ww) {
      const dw = Ow(ww.durationMs, 10, 500),
        xw = Ow(ww.attackMs, 0, dw),
        {
          intonation: Kw
        } = ww;
      return {
        waveform: sw.includes(ww.waveform) ? ww.waveform : "sine",
        pitchHz: Ow(ww.pitchHz, 20, 4e3),
        glideSemitones: Ow(ww.glideSemitones, -24, 24),
        durationMs: dw,
        attackMs: xw,
        releaseMs: Ow(ww.releaseMs, 0, dw - xw),
        lowpassHz: null === ww.lowpassHz ? null : Ow(ww.lowpassHz, 20, 2e4),
        volume: Ow(ww.volume, 0, 2),
        intonation: {
          variationSemitones: Ow(Kw.variationSemitones, 0, 6),
          declineSemitones: Ow(Kw.declineSemitones, 0, 12),
          questionRiseSemitones: Ow(Kw.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Ow(Kw.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Ow(ww.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);