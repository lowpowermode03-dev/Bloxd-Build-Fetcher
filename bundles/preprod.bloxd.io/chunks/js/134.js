export const id = 134;
export const ids = [134];
export const modules = {
  8583: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Um,
      i: () => hm
    });
    var am = Qm(8591),
      Xm = Qm(454);
    const Om = 120,
      nm = 260,
      gm = 1.15,
      Ym = 1.2,
      cm = 2,
      Km = 1.08,
      ym = .8,
      em = .95,
      Fm = 8,
      bm = "[\"')\\]\u300d\u300f\uff09]*",
      Vm = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${bm}$`),
      Dm = new RegExp(`[?\uff1f]${bm}$`),
      um = new RegExp(`[!\uff01]${bm}$`),
      Pm = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      tm = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Jm = new RegExp(`[${tm}]`),
      Am = new RegExp(`[${tm}]|[^${tm}]+`, "g"),
      Zm = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function km(mm) {
      let xm = 2166136261;
      for (let Qm = 0; Qm < mm.length; Qm++) xm ^= mm.charCodeAt(Qm), xm = Math.imul(xm, 16777619);
      return (xm >>> 0) / 4294967295 * 2 - 1
    }

    function om(mm) {
      var xm;
      if (Jm.test(mm)) return 1;
      const Qm = mm.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        am = Qm.replace(/[^0-9]/g, "");
      if (am.length > 0 && !/\p{L}/u.test(Qm)) return Math.min(am.length, 4);
      const Xm = null !== (xm = Qm.match(Zm)) && void 0 !== xm ? xm : [];
      if (0 === Xm.length) {
        var Om, nm;
        const mm = null !== (Om = null === (nm = Qm.match(/\p{L}/gu)) || void 0 === nm ? void 0 : nm.length) && void 0 !== Om ? Om : 0;
        return 0 === mm ? 0 : Math.min(Math.max(1, Math.round(mm / 2.5)), Fm)
      }
      const gm = Qm.replace(/[^\p{L}]/gu, ""),
        Ym = Xm.length > 1 && "e" === Xm.at(-1) && gm.endsWith("e") && !gm.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(mm.replace(/[^\p{L}]/gu, ""));
      return Math.min(Xm.length - (Ym ? 1 : 0), Fm)
    }

    function Sm(mm) {
      return mm.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Tm(mm) {
      const xm = mm.replace(/[^\p{L}]/gu, "");
      return xm.length >= 2 && xm === xm.toUpperCase() && xm !== xm.toLowerCase()
    }

    function rm(mm, xm) {
      var Qm;
      const Fm = xm && (0, am.l)(xm),
        bm = null !== (Qm = null === Fm || void 0 === Fm ? void 0 : Fm.syllableMs) && void 0 !== Qm ? Qm : am.c,
        tm = function(mm) {
          const xm = [];
          for (const am of (0, Xm.Nc)(mm))
            if ("string" === typeof am)
              for (const mm of am.split(/(\s+)/)) {
                if ("" === mm) continue;
                if (/^\s+$/.test(mm)) {
                  xm.push({
                    kind: "space",
                    text: mm
                  });
                  continue
                }
                if (!Jm.test(mm)) {
                  xm.push({
                    kind: "word",
                    text: mm,
                    delayMs: 0
                  });
                  continue
                }
                let am = !0;
                for (const Xm of null !== (Qm = mm.match(Am)) && void 0 !== Qm ? Qm : []) {
                  var Qm;
                  const mm = xm.at(-1);
                  am || "word" !== (null === mm || void 0 === mm ? void 0 : mm.kind) || Jm.test(Xm) || /[\p{L}\p{N}]/u.test(Xm) ? (am || xm.push({
                    kind: "space",
                    text: "\u200b"
                  }), xm.push({
                    kind: "word",
                    text: Xm,
                    delayMs: 0
                  }), am = !1) : mm.text += Xm
                }
              } else xm.push({
                kind: "icon",
                text: am.icon,
                delayMs: 0
              });
          return xm
        }(mm),
        Zm = [];
      let rm = [];
      for (const am of tm) "space" !== am.kind && (rm.push(am), Vm.test(am.text) && (Zm.push(rm), rm = []));
      Zm.push(rm);
      const dm = [];
      let sm = 0;
      for (const am of Zm) {
        var Gm, fm;
        const mm = null !== (Gm = null === (fm = am.at(-1)) || void 0 === fm ? void 0 : fm.text) && void 0 !== Gm ? Gm : "",
          xm = Dm.test(mm),
          Qm = um.test(mm),
          Xm = am.map((mm => "word" === mm.kind ? om(mm.text) : 1)),
          tm = Xm.findLastIndex((mm => mm > 0));
        for (const [Dm, um] of am.entries()) {
          const mm = "word" === um.kind,
            am = Xm[Dm];
          um.delayMs = sm;
          for (let Xm = 0; Fm && Xm < am; Xm++) {
            const {
              intonation: Om
            } = Fm;
            let nm = tm > 0 ? -Om.declineSemitones * (Dm / tm) : 0;
            nm += km(`${Sm(um.text)}|${Xm}`) * Om.variationSemitones;
            const Vm = Math.min(1, Om.variationSemitones);
            let Pm = Fm.glideSemitones,
              Jm = 1;
            Qm && (nm += Om.exclaimLiftSemitones, Jm *= gm), xm && Dm === tm && (nm += Om.questionRiseSemitones * (am > 1 ? .5 + .5 * Xm / (am - 1) : 1), Xm === am - 1 && (Pm = Math.abs(Pm) + Om.questionRiseSemitones / 2)), mm && Tm(um.text) && (nm += cm * Vm, Jm *= Ym), am > 1 && 0 === Xm && (nm += ym * Vm, Jm *= Km), dm.push({
              atMs: sm + Xm * bm,
              semitones: nm,
              glideSemitones: Pm,
              durationMs: Xm < am - 1 ? Math.min(Fm.durationMs, bm * em) : Fm.durationMs,
              level: Jm
            })
          }
          sm += am * bm + (Vm.test(um.text) ? nm : Pm.test(um.text) ? Om : 0)
        }
      }
      return {
        pieces: tm.map((mm => "space" === mm.kind ? mm : "icon" === mm.kind ? {
          kind: "icon",
          icon: mm.text,
          delayMs: mm.delayMs
        } : {
          kind: "word",
          text: mm.text,
          delayMs: mm.delayMs
        })),
        blips: dm
      }
    }
    var dm = Qm(1469),
      sm = Qm(1501),
      Gm = Qm(2703);

    function fm(mm) {
      if ("string" === typeof mm) return mm;
      const xm = sm.g.get().getCurrentLanguageCode();
      return (0, dm.s)(xm, mm.translationKey, (0, dm.q)(mm.params, Gm.e.shown))
    }

    function hm(mm) {
      const xm = void 0 === mm.voice ? null : (0, am.p)(mm.voice),
        Qm = xm && (0, am.l)(xm);
      return {
        plan: rm(fm(mm.line), Qm),
        synth: Qm
      }
    }

    function Um(mm) {
      const xm = [];
      let Qm = [];
      for (const [Xm, Om] of mm.entries()) {
        var am;
        "space" === Om.kind && (" " !== Om.text || "icon" !== (null === (am = mm[Xm + 1]) || void 0 === am ? void 0 : am.kind)) ? (Qm.length > 0 && xm.push(Qm), xm.push([Om]), Qm = []) : Qm.push(Om)
      }
      return Qm.length > 0 && xm.push(Qm), xm
    }
  },
  65767: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Gx
    });
    var am = Qm(44600),
      Xm = Qm(4797),
      Om = Qm(10535),
      nm = Qm(10442);
    const gm = Om.v.map((mm => {
        const xm = (0, Om.p)(mm.source, mm.reach).map((mm => nm.k[mm].id)),
          Qm = "water" === mm.family;
        return Object.freeze({
          name: mm.kind,
          family: mm.family,
          reach: mm.reach,
          stepTicks: Qm ? 5 : 10,
          slopeDistance: Qm ? 4 : 2,
          sourceId: nm.k[mm.source].id,
          fallingId: nm.k[(0, Om.l)(mm.source)].id,
          flowingIds: Object.freeze(xm),
          makesSources: "placedWater" === mm.kind,
          stillId: nm.k[mm.still].id
        })
      })),
      Ym = new Map;
    for (const fx of gm) Ym.set(fx.sourceId, Object.freeze({
      kind: fx,
      state: "source",
      distance: 0
    })), Ym.set(fx.fallingId, Object.freeze({
      kind: fx,
      state: "falling",
      distance: 0
    })), fx.flowingIds.forEach(((mm, xm) => {
      Ym.set(mm, Object.freeze({
        kind: fx,
        state: "flowing",
        distance: xm + 1
      }))
    }));
    const cm = new Uint8Array(65536);
    for (const [fx, hx] of Ym) cm[fx] = "source" === hx.state ? 1 : 2;
    const Km = new Map;
    for (const fx of gm) Km.set(fx.stillId, fx.family);
    nm.k.Obsidian.id, nm.k["Messy Stone"].id;

    function ym(mm, xm) {
      return xm && "water" === mm ? 2 : 0
    }

    function em() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Fm() + 1,
        xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Om.h,
        Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Om.d;
      const am = new Uint8Array(mm);
      for (const Om of gm) {
        const nm = ("water" === Om.family ? 1 : 2) << 4,
          gm = xm && "water" === Om.family ? 128 : 0,
          cm = nm | gm | ym(Om.family, xm);
        for (const xm of [Om.stillId, Om.sourceId]) xm < mm && (am[xm] = cm);
        for (const xm of [Om.fallingId, ...Om.flowingIds]) xm < mm && (am[xm] = Qm ? nm | gm | 64 | ("flowing" !== (Xm = Ym.get(xm)).state ? 0 : 2 + Math.round(12 * Xm.distance / Xm.kind.reach)) : cm)
      }
      var Xm;
      return am
    }

    function Fm() {
      let mm = 0;
      for (const xm of gm) mm = Math.max(mm, xm.stillId, xm.sourceId, xm.fallingId, ...xm.flowingIds);
      return mm
    }
    var bm = Qm(65747),
      Vm = Qm(45687);
    class Dm {
      constructor() {
        this.bounds = new Int32Array(6 * Vm.k), this.next = new Float64Array(4 * Vm.k), this.sent = new Float64Array(4 * Vm.k), this.dN = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      yy(mm, xm, Qm, am, Xm) {
        this.midX = mm + am / 2, this.midY = xm + Xm / 2, this.midZ = Qm + am / 2;
        const Om = this.bounds;
        for (let nm = 0; nm < Om.length; nm += 6) Om[nm] = Om[nm + 1] = Om[nm + 2] = 2147483647, Om[nm + 3] = Om[nm + 4] = Om[nm + 5] = -2147483648
      }
      add(mm, xm, Qm, am) {
        const Xm = (mm >= this.midX ? 1 : 0) | (Qm >= this.midY ? 2 : 0) | (am >= this.midZ ? 4 : 0),
          Om = this.bounds,
          nm = 6 * Xm;
        Om[nm] = Math.min(Om[nm], mm), Om[nm + 1] = Math.min(Om[nm + 1], xm), Om[nm + 2] = Math.min(Om[nm + 2], am), Om[nm + 3] = Math.max(Om[nm + 3], mm), Om[nm + 4] = Math.max(Om[nm + 4], Qm), Om[nm + 5] = Math.max(Om[nm + 5], am)
      }
      finish(mm) {
        const xm = this.bounds,
          Qm = this.next;
        Qm.fill(0);
        let am = 0;
        for (let Xm = 0; Xm < xm.length; Xm += 6) {
          if (xm[Xm] > xm[Xm + 3]) continue;
          const mm = xm[Xm + 3] + 1 - xm[Xm],
            Om = xm[Xm + 4] + 1 - xm[Xm + 1],
            nm = xm[Xm + 5] + 1 - xm[Xm + 2],
            gm = 4 * am;
          Qm[gm] = xm[Xm] + mm / 2, Qm[gm + 1] = xm[Xm + 1] + Om / 2, Qm[gm + 2] = xm[Xm + 2] + nm / 2, Qm[gm + 3] = Math.sqrt(mm * mm + Om * Om + nm * nm) / 2 + 8, am++
        }
        this.send(mm, am)
      }
      clear(mm) {
        this.next.fill(0), this.send(mm, 0)
      }
      send(mm, xm) {
        const {
          next: Qm,
          sent: am
        } = this;
        let Xm = xm === this.dN;
        for (let Om = 0; Xm && Om < Qm.length; Om++) Xm = Qm[Om] === am[Om];
        Xm || (am.set(Qm), this.dN = xm, mm.setLavaLights(am, xm))
      }
    }
    var um = Qm(65775);
    const Pm = 16,
      tm = Math.sqrt(16 / 24),
      Jm = .05,
      Am = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      Zm = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: Xm.d.Standard,
        soft: !1
      },
      km = {
        colours: Am,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...Zm,
        hold: .95
      },
      om = {
        ...km,
        life: [tm, tm],
        lift: -24,
        hold: .7
      };

    function Sm(mm) {
      return Math.sqrt(2 * (mm / 4 - Jm) / 24)
    }

    function Tm(mm) {
      const xm = nm.k[mm];
      return 0 !== mm && !xm.model && !xm.ly && !xm.transTex
    }
    const rm = [(0, bm.h)(0, ...Am), (0, bm.h)(.35, [228, 92, 24], [220, 84, 22]), (0, bm.h)(.85, [206, 70, 18], [198, 64, 16]), (0, bm.h)(1, [196, 62, 16], [188, 56, 14])],
      dm = {
        ...Zm,
        ramp: rm,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      sm = [0, 0, 0];
    var Gm = function(mm) {
      return mm[mm.Free = 0] = "Free", mm[mm.Hanging = 1] = "Hanging", mm[mm.Falling = 2] = "Falling", mm
    }(Gm || {});

    function fm() {
      return {
        xs: new Int32Array(Pm),
        ys: new Int32Array(Pm),
        zs: new Int32Array(Pm),
        ceilings: new Uint16Array(Pm)
      }
    }
    class hm {
      constructor(mm, xm) {
        this.lava = mm, this.fluidColumn = xm, this.hang = new bm.g(km, 4, sm), this.land = new bm.g(dm, 4, sm), this.falls = Array.from({
          length: 33
        }, ((mm, xm) => new bm.g(function(mm) {
          if (0 === mm) return om;
          const xm = Sm(mm) + .05;
          return {
            ...om,
            life: [xm, xm],
            hold: .9
          }
        }(xm), 4, sm))), this.live = fm(), this.count = 0, this.next = fm(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: Gm.Free,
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
      consider(mm, xm, Qm, am) {
        let Xm = Qm;
        for (; Xm > Qm - 2 + 1 && this.lava[mm.getBlockId(xm, Xm - 1, am)];) Xm--;
        const Om = Xm - 1,
          nm = mm.getBlockId(xm, Om, am);
        if (!(0, um.f)(nm) || !this.dripsUnder(mm, xm, Om, am)) return;
        this.seen++;
        const gm = this.seen <= Pm ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (gm < Pm) {
          const mm = this.next;
          mm.xs[gm] = xm, mm.ys[gm] = Om, mm.zs[gm] = am, mm.ceilings[gm] = nm
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, Pm);
        const mm = this.next;
        this.next = this.live, this.live = mm
      }
      update(mm, xm, Qm) {
        this.active > 0 && this.step(mm, xm, Qm), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * xm, 1), this.budget >= 1 && this.active < 4 && this.start(mm, Qm) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const mm of this.drips) mm.phase = Gm.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const mm of this.falls) mm.dispose()
      }
      dripsUnder(mm, xm, Qm, am) {
        return 0 === mm.getBlockId(xm, Qm - 1, am) && mm.isBlockInLoadedChunk(xm, Qm - 1, am)
      }
      start(mm, xm) {
        const Qm = Math.floor(Math.random() * this.count),
          am = this.live,
          Xm = am.xs[Qm],
          Om = am.ys[Qm],
          gm = am.zs[Qm];
        if (mm.getBlockId(Xm, Om, gm) !== am.ceilings[Qm] || !this.lava[mm.getBlockId(Xm, Om + 1, gm)] || !this.dripsUnder(mm, Xm, Om, gm)) return !1;
        const Ym = this.drips.find((mm => mm.phase === Gm.Free)),
          cm = Ym.at;
        if (cm[0] = Xm + .5 + .35 * (2 * Math.random() - 1), cm[1] = Om - Jm, cm[2] = gm + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(mm, cm, xm)) return !1;
        Ym.phase = Gm.Hanging, Ym.timer = 2, Ym.drop = 0, Ym.speck = !1;
        let Km = 0;
        for (let ym = Om - 2; ym > Om - 1 - 8; ym--) {
          const xm = mm.getBlockId(Xm, ym, gm);
          if (0 !== xm) {
            if (nm.k[xm].ly) {
              const Qm = !Tm(Km) && xm < this.fluidColumn.length && mm.drawsLoweredFluidTops() ? 15 & this.fluidColumn[xm] : 0;
              Ym.drop = Math.ceil((16 * (Om - ym - 1) + Qm) / 4);
              break
            }
            if (mm.isSolidToPlayerBlockId(xm)) {
              Ym.speck = (0, um.f)(xm), Ym.drop = 4 * (Om - ym - (Ym.speck ? 1 : 0));
              break
            }
            Km = xm
          } else Km = xm
        }
        return this.active++, !0
      }
      step(mm, xm, Qm) {
        for (const am of this.drips) {
          if (am.phase === Gm.Free) continue;
          if (am.timer -= xm, am.timer > 0) continue;
          if (am.phase === Gm.Hanging) {
            this.falls[am.drop].emit(mm, am.at, Qm) && (am.phase = Gm.Falling, am.timer = am.drop ? Sm(am.drop) + .05 : tm);
            continue
          }
          const Xm = this.at;
          Xm[0] = am.at[0], Xm[1] = am.at[1] + Jm - am.drop / 4 + .03, Xm[2] = am.at[2], am.speck && !this.land.emit(mm, Xm, Qm) || (am.phase = Gm.Free, this.active--)
        }
      }
    }
    class Um {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.marginMs = mm, this.dryMs = xm, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(mm, xm, Qm) {
        if (mm === this.in) return !1;
        if (this.in = mm, mm) {
          const mm = Qm - this.outSinceMs;
          return this.fresh = Number.isNaN(mm) || mm >= this.dryMs - this.marginMs, this.inSinceMs = Qm, !1
        }
        const am = Qm - this.inSinceMs;
        this.outSinceMs = Qm;
        const Xm = this.marginMs;
        return xm && am >= 250 - Xm && (this.fresh || am >= 1500 - Xm)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class Nm {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(mm, xm, Qm) {
        return mm ? (this.outSinceMs = -1 / 0, this.redip && Qm - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = Qm), Qm - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = Qm), Qm - this.outSinceMs >= (xm ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = Qm), !1))
      }
      lift(mm) {
        this.reset(), this.redip = !0, this.dryFromMs = mm
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class wm {
      constructor(mm, xm) {
        this.localPlayerId = mm, this.lava = xm, this.hold = new Nm, this.surface = new Um(100, 800)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(mm, xm) {
        const Qm = this.inLava(mm);
        if (this.surface.update(Qm, !0, xm) && this.hold.isIn) return this.hold.lift(xm), mm.setLavaMuffle(!1), !0;
        const am = !Qm && this.hold.isIn && mm.isAlive(this.localPlayerId) && this.bodyInLava(mm);
        return !!this.hold.update(Qm, am, xm) && (mm.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(mm) {
        this.hold.isIn && mm.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(mm) {
        const xm = mm.getCameraPosition(),
          Qm = Math.floor(xm[0]),
          am = Math.floor(xm[1]),
          Xm = Math.floor(xm[2]);
        return !!(Number.isFinite(Qm) && Number.isFinite(am) && Number.isFinite(Xm)) && (0 !== this.lava[mm.getBlockId(Qm, am, Xm)] && mm.isAlive(this.localPlayerId))
      }
      bodyInLava(mm) {
        const xm = mm.getPositionView(this.localPlayerId);
        if (!xm) return !1;
        const Qm = Math.floor(xm[0]),
          am = Math.floor(xm[1]),
          Xm = Math.floor(xm[2]);
        return 0 !== this.lava[mm.getBlockId(Qm, am, Xm)] || 0 !== this.lava[mm.getBlockId(Qm, am + 1, Xm)]
      }
    }
    var Im = Qm(135),
      Em = Qm(898);
    const Bm = 20,
      pm = 400,
      lm = 17 / 7,
      Mm = 17 / 3,
      im = 64,
      Wm = Math.ceil(5) + 1,
      jm = Math.ceil(2) + 1,
      qm = Wm * jm * Wm;

    function zm(mm, xm, Qm, am) {
      const Xm = xm - mm[0],
        Om = function(mm) {
          const xm = Math.abs(mm);
          return xm <= 3 ? xm : 3 + (xm - 3) * (mm > 0 ? Mm : lm)
        }(Qm - mm[1]),
        nm = am - mm[2];
      return Xm * Xm + Om * Om + nm * nm
    }
    const Lm = new Uint8Array(65536);
    for (const fx of function(mm) {
        return gm.filter((xm => xm.family === mm)).flatMap((mm => [mm.stillId, mm.sourceId, mm.fallingId, ...mm.flowingIds]))
      }("lava")) Lm[fx] = 1;
    class Cm {
      constructor(mm) {
        this.ear = mm, this.cubes = new Int32Array(3 * qm).fill(2147483647), this.versions = new Float64Array(qm).fill(-1), this.readAt = new Float64Array(qm).fill(-1 / 0), this.counts = new Uint8Array(qm), this.tops = new Int8Array(qm * im).fill(-1), this.ids = new Uint16Array(im), this.heights = new Int32Array(im), this.next = qm, this.roundMs = -1 / 0, this.hasReread = !1, this.bestSlot = -1, this.bestColumn = 0, this.bestSq = 0
      }
      beginSweep() {
        this.hasReread = !1
      }
      step(mm, xm) {
        if (this.next === qm) {
          if (xm - this.roundMs < 500) return;
          this.next = 0, this.roundMs = xm
        }
        const {
          ear: Qm
        } = this, am = Math.floor((Qm[0] - Bm) / 8), Xm = Math.floor((Qm[1] - 10 - 1) / 8), Om = Math.floor((Qm[2] - Bm) / 8);
        for (let nm = 0; nm < 12 && this.next < qm; nm++) {
          const Qm = this.next++,
            nm = am + Qm % Wm,
            gm = Om + Math.floor(Qm / Wm) % Wm,
            Ym = Xm + Math.floor(Qm / (Wm * Wm));
          if (this.cubeSq(nm, Ym, gm) < pm && this.refresh(mm, nm, Ym, gm, xm)) return
        }
      }
      nearest(mm, xm, Qm, am, Xm) {
        for (let Om = 0; Om < 6; Om++) {
          this.bestSlot = -1, this.bestSq = xm;
          let Om = -1,
            nm = xm;
          for (let mm = 0; mm < qm; mm++) {
            const xm = 0 === this.counts[mm] ? 1 / 0 : this.slotSq(mm);
            xm < nm && (nm = xm, Om = mm)
          }
          if (Om < 0) return xm;
          this.searchCube(Om, Qm, am);
          for (let mm = 0; mm < qm; mm++) mm !== Om && 0 !== this.counts[mm] && this.slotSq(mm) < this.bestSq && this.searchCube(mm, Qm, am);
          const gm = this.bestSlot;
          if (gm < 0) return xm;
          const Ym = gm * im + this.bestColumn,
            cm = 8 * this.cubes[3 * gm] + this.bestColumn % 8,
            Km = 8 * this.cubes[3 * gm + 1] + this.tops[Ym],
            ym = 8 * this.cubes[3 * gm + 2] + Math.floor(this.bestColumn / 8);
          if (Xm.id = mm.getBlockId(cm, Km, ym), 0 !== Lm[Xm.id] && 0 === mm.getBlockId(cm, Km + 1, ym)) return Xm.cell[0] = cm, Xm.cell[1] = Km, Xm.cell[2] = ym, this.bestSq;
          this.markUnread(gm), this.hasReread ? (this.tops[Ym] = -1, this.counts[gm]--) : (this.hasReread = !0, this.refresh(mm, this.cubes[3 * gm], this.cubes[3 * gm + 1], this.cubes[3 * gm + 2], performance.now()))
        }
        return xm
      }
      reset() {
        this.roundMs !== -1 / 0 && (this.versions.fill(-1), this.readAt.fill(-1 / 0), this.counts.fill(0), this.next = qm, this.roundMs = -1 / 0)
      }
      searchCube(mm, xm, Qm) {
        const am = 8 * this.cubes[3 * mm],
          Xm = 8 * this.cubes[3 * mm + 1],
          Om = 8 * this.cubes[3 * mm + 2];
        for (let nm = 0; nm < im; nm++) {
          const gm = this.tops[mm * im + nm];
          if (gm < 0) continue;
          const Ym = am + nm % 8,
            cm = Xm + gm,
            Km = Om + Math.floor(nm / 8),
            ym = zm(this.ear, Ym + .5, cm + 1, Km + .5);
          ym < this.bestSq && (Ym + .5 - xm[0]) ** 2 + (cm + 1 - xm[1]) ** 2 + (Km + .5 - xm[2]) ** 2 >= Qm * Qm && (this.bestSq = ym, this.bestSlot = mm, this.bestColumn = nm)
        }
      }
      refresh(mm, xm, Qm, am, Xm) {
        var Om;
        const nm = Im.c.mod(xm, Wm) + Wm * (Im.c.mod(am, Wm) + Wm * Im.c.mod(Qm, jm)),
          gm = this.cubes[3 * nm] === xm && this.cubes[3 * nm + 1] === Qm && this.cubes[3 * nm + 2] === am,
          Ym = Em.g.vy / 8,
          cm = Math.floor(xm / Ym),
          Km = Math.floor(Qm / Ym),
          ym = Math.floor(am / Ym),
          em = mm.getChunkVersion(cm, Km, ym);
        if (null === em) return this.counts[nm] = 0, this.markUnread(nm), !1;
        const Fm = Im.c.mod(Qm, Ym) === Ym - 1 ? em + (null !== (Om = mm.getChunkVersion(cm, Km + 1, ym)) && void 0 !== Om ? Om : 0) : em;
        if (gm && (this.versions[nm] === Fm || Xm - this.readAt[nm] < 5e3)) return !1;
        this.cubes[3 * nm] = xm, this.cubes[3 * nm + 1] = Qm, this.cubes[3 * nm + 2] = am, this.versions[nm] = Fm, this.readAt[nm] = Xm;
        const bm = 8 * xm,
          Vm = 8 * Qm,
          Dm = 8 * am,
          {
            ids: um,
            heights: Pm,
            tops: tm
          } = this;
        mm.readColumnTops(bm, Dm, bm + 8, Dm + 8, Vm, Vm + 8, Lm, um, Pm);
        let Jm = 0;
        for (let Am = 0; Am < im; Am++) {
          let xm = -1;
          if (0 !== um[Am]) {
            const Qm = bm + Am % 8,
              am = Pm[Am],
              Xm = Dm + Math.floor(Am / 8);
            mm.isBlockInLoadedChunk(Qm, am + 1, Xm) && 0 === mm.getBlockId(Qm, am + 1, Xm) && (xm = am - Vm, Jm++)
          }
          tm[nm * im + Am] = xm
        }
        return this.counts[nm] = Jm, !0
      }
      markUnread(mm) {
        this.versions[mm] = -1, this.readAt[mm] = -1 / 0
      }
      slotSq(mm) {
        return this.cubeSq(this.cubes[3 * mm], this.cubes[3 * mm + 1], this.cubes[3 * mm + 2])
      }
      cubeSq(mm, xm, Qm) {
        const {
          ear: am
        } = this;
        return zm(am, Im.c.clamp(am[0], 8 * mm + .5, 8 * (mm + 1) - .5), Im.c.clamp(am[1], 8 * xm + 1, 8 * (xm + 1)), Im.c.clamp(am[2], 8 * Qm + .5, 8 * (Qm + 1) - .5))
      }
    }
    var Rm = Qm(14117);
    const Hm = [.5, .75],
      mx = [.9, 1.1],
      xx = Em.g.rF * Em.g.playerEyeToHeightRatio;
    class Qx {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Xx;
        this.localPlayerId = mm, this.ambientLoops = xm, this.loops = [null, null], this.levels = [0, 0], this.quietAt = [1 / 0, 1 / 0], this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.far = new Cm(this.ear), this.nearest = [0, 0, 0], this.nearestSq = pm, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.found = {
          cell: [0, 0, 0],
          id: 0
        }, this.popAt = [0, 0, 0], this.popSettings = {
          OX: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0
      }
      readAhead(mm, xm) {
        this.loopsOn && this.far.step(mm, xm)
      }
      beginSweep(mm) {
        Yx(this.ear, mm[0], mm[1] + xx, mm[2]), this.far.beginSweep(), this.nearestSq = pm, this.loopsOn = this.ambientLoops()
      }
      offer(mm, xm, Qm, am) {
        if (!this.loopsOn) return;
        const Xm = zm(this.ear, mm + .5, xm + 1, Qm + .5);
        Xm < this.nearestSq && (this.nearestSq = Xm, Yx(this.nearestCell, mm, xm, Qm), gx(this.nearest, this.nearestCell), this.nearestId = am)
      }
      endSweep(mm, xm, Qm, am) {
        const Xm = this.loopsOn ? this.far.nearest(mm, this.nearestSq, this.ear, 0, this.found) : this.nearestSq;
        Xm < this.nearestSq && (this.nearestSq = Xm, nx(this.nearestCell, this.found.cell), gx(this.nearest, this.nearestCell), this.nearestId = this.found.id);
        const Om = this.nearestSq < pm;
        if (!this.loopsOn || !Om && !am) return this.quieten(0), void this.quieten(1);
        Om || (Yx(this.nearest, this.ear[0], this.ear[1] - xx, this.ear[2]), this.nearestId = -1), this.loops[1] && Ox(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Ox(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), this.quietAt.reverse(), nx(this.secondCell, this.firstCell), this.secondId = this.firstId, nx(this.second, this.placed[1])), this.place(mm, 0, this.nearest, am ? .5 : 0), nx(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(mm, xm, Qm) ? this.place(mm, 1, this.second) : this.quieten(1)
      }
      pop(mm, xm) {
        var Qm;
        if (Ox(xm[0], xm[1], xm[2], this.ear) > 36) return;
        const am = (0, Rm.e)("lavaPop");
        am && (nx(this.popAt, xm), null === (Qm = mm.playSound(this.localPlayerId, am, vx(Hm), vx(mx), this.popSettings)) || void 0 === Qm || Qm.setPannerAttr(ax))
      }
      loopAt(mm) {
        return this.loops[mm] ? this.placed[mm] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.far.reset()
      }
      pickSecond(mm, xm, Qm) {
        let {
          xs: am,
          ys: Xm,
          zs: Om,
          blockIds: nm
        } = xm, gm = -1, Ym = pm;
        for (let um = 0; um < Qm; um++) {
          const mm = am[um] + .5,
            xm = Xm[um] + 1,
            Qm = Om[um] + .5;
          if (Ox(mm, xm, Qm, this.nearest) < 25) continue;
          const nm = zm(this.ear, mm, xm, Qm);
          nm < Ym && (Ym = nm, gm = um)
        }
        const cm = this.far.nearest(mm, Ym, this.nearest, 5, this.found),
          Km = cm < Ym;
        Ym = cm;
        const [ym, em, Fm] = this.secondCell, [bm, Vm, Dm] = this.second;
        if (this.loops[1] && mm.getBlockId(ym, em, Fm) === this.secondId && 0 === mm.getBlockId(ym, em + 1, Fm) && Ox(bm, Vm, Dm, this.nearest) >= 25 && Math.sqrt(zm(this.ear, bm, Vm, Dm)) < Math.min(Bm, Math.sqrt(Ym) + 2)) return !0;
        if (Km) nx(this.secondCell, this.found.cell), this.secondId = this.found.id;
        else {
          if (!(gm >= 0)) return !1;
          Yx(this.secondCell, am[gm], Xm[gm], Om[gm]), this.secondId = nm[gm]
        }
        return gx(this.second, this.secondCell), !0
      }
      place(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const Xm = Math.sqrt(zm(this.ear, Qm[0], Qm[1], Qm[2])),
          Om = Math.max(am, .5 * Math.max(0, 1 - Xm / Bm) ** 1.5);
        nx(this.placed[xm], Qm), this.quietAt[xm] = 1 / 0;
        let nm = this.loops[xm];
        var gm;
        (nm || (nm = this.loops[xm] = mm.playSound(this.localPlayerId, "lavaNear", 0, 1, void 0, !0), this.levels[xm] = 0), Math.abs(Om - this.levels[xm]) > .002) && (this.levels[xm] = Om, null === (gm = nm) || void 0 === gm || gm.fadeRelativeVolume(Om, 550))
      }
      quieten(mm) {
        const xm = this.loops[mm];
        if (!xm) return;
        const Qm = performance.now();
        this.quietAt[mm] === 1 / 0 ? (this.quietAt[mm] = Qm, this.levels[mm] = 0, xm.fadeRelativeVolume(0, 550)) : Qm - this.quietAt[mm] >= 550 && this.stopLoop(mm)
      }
      stopLoop(mm) {
        var xm;
        null === (xm = this.loops[mm]) || void 0 === xm || xm.stop(), this.loops[mm] = null, this.levels[mm] = 0, this.quietAt[mm] = 1 / 0
      }
    }
    const ax = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function Xx() {
      return !0
    }

    function Ox(mm, xm, Qm, am) {
      return (mm - am[0]) ** 2 + (xm - am[1]) ** 2 + (Qm - am[2]) ** 2
    }

    function nx(mm, xm) {
      mm[0] = xm[0], mm[1] = xm[1], mm[2] = xm[2]
    }

    function gx(mm, xm) {
      Yx(mm, xm[0] + .5, xm[1] + 1, xm[2] + .5)
    }

    function Yx(mm, xm, Qm, am) {
      mm[0] = xm, mm[1] = Qm, mm[2] = am
    }

    function vx(mm) {
      let [xm, Qm] = mm;
      return xm + Math.random() * (Qm - xm)
    }
    const cx = 17,
      Kx = Math.ceil(4.25),
      yx = 64,
      ex = 6 - .3 * Math.SQRT2,
      Fx = {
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
        blendMode: Xm.d.Add,
        soft: !1
      },
      bx = {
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
        blendMode: Xm.d.Add,
        soft: !1
      },
      Vx = {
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
        blendMode: Xm.d.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Dx = {
        ...Vx,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      ux = [.45, 0, .45],
      Px = [.04, 0, .04],
      tx = [.08, 0, .08],
      Jx = [.35, 0, .35];

    function Ax(mm, xm) {
      return Math.ceil((xm * mm.life[1] + 1) * mm.count)
    }
    const Zx = Ax(Fx, 4),
      kx = Ax(bx, .5),
      ox = Ax(Vx, .5),
      Sx = Ax(Dx, .6);

    function Tx(mm, xm, Qm, am, Xm, Om, nm) {
      mm.xs[xm] = Qm, mm.ys[xm] = am, mm.zs[xm] = Xm, mm.blockIds[xm] = Om, mm.surfaceYs[xm] = nm
    }

    function rx() {
      return {
        xs: new Int32Array(yx),
        ys: new Int32Array(yx),
        zs: new Int32Array(yx),
        blockIds: new Uint16Array(yx),
        surfaceYs: new Float32Array(yx)
      }
    }
    class dx {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = mm, this.sounds = xm, this.lava = Lm, this.fluidColumn = em(), this.embers = new bm.g(Fx, Zx, ux), this.pops = new bm.g(bx, kx, Px), this.popSmoke = new bm.g(Vx, ox, tx), this.smoke = new bm.g(Dx, Sx, Jx), this.drips = new hm(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = rx(), this.count = 0, this.next = rx(), this.seen = 0, this.nearLive = rx(), this.nearCount = 0, this.nearNext = rx(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Kx * cx), this.heights = new Int32Array(Kx * cx), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new Dm, this.eye = xm ? new wm(mm, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(mm, xm) {
        this.frame++;
        const Qm = mm.particlesEnabled();
        if (!Qm && !this.sounds) return void this.reset(mm);
        const am = this.eye;
        am && (this.lavaNear || am.busy) && am.update(mm, performance.now()) && (this.lastSweepMs = -1 / 0);
        const Xm = Qm && this.drawsParticles;
        if (this.dripping && !Xm && this.drips.reset(), this.dripping = Xm, this.band < 4) {
          var Om;
          if (this.sweepBand(mm), xm >= 50) null === (Om = this.sounds) || void 0 === Om || Om.readAhead(mm, performance.now())
        } else {
          const xm = performance.now();
          if (xm - this.lastSweepMs >= 500) {
            const Qm = mm.getPositionView(this.localPlayerId);
            if (!Qm) return void this.reset(mm);
            this.lastSweepMs = xm, this.startSweep(Qm), this.sweepBand(mm)
          } else {
            var nm;
            null === (nm = this.sounds) || void 0 === nm || nm.readAhead(mm, xm)
          }
        }
        const gm = Math.min(xm, 250) / 1e3;
        this.emit(mm, gm, Qm), Xm && this.drips.update(mm, gm, this.frame)
      }
      dispose(mm) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(mm)
      }
      reset(mm) {
        var xm, Qm;
        this.lights.clear(mm), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (xm = this.eye) || void 0 === xm || xm.reset(mm), null === (Qm = this.sounds) || void 0 === Qm || Qm.stop()
      }
      startSweep(mm) {
        var xm;
        this.x0 = Math.floor(mm[0]) - 8, this.y0 = Math.floor(mm[1]) - 5, this.z0 = Math.floor(mm[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = mm[0], this.ear[1] = mm[1] + xx, this.ear[2] = mm[2], this.feetY = mm[1], this.band = 0, this.lights.yy(this.x0, this.y0, this.z0, cx, 9), this.drips.beginSweep(), null === (xm = this.sounds) || void 0 === xm || xm.beginSweep(mm)
      }
      sweepBand(mm) {
        const {
          ids: xm,
          heights: Qm,
          next: am,
          nearNext: Xm,
          ear: Om,
          x0: nm,
          y0: gm
        } = this, Ym = this.z0 + this.band * Kx, cm = Math.min(Ym + Kx, this.z0 + cx), Km = (cm - Ym) * cx;
        mm.readColumnTops(nm, Ym, nm + cx, cm, gm, gm + 9, this.lava, xm, Qm);
        const ym = mm.drawsLoweredFluidTops();
        for (let Dm = 0; Dm < Km; Dm++) {
          var em;
          const cm = xm[Dm];
          if (0 === cm) continue;
          this.lavaSeen = !0;
          const Km = nm + Dm % cx,
            Fm = Qm[Dm],
            bm = Ym + Math.floor(Dm / cx);
          if (this.lights.add(Km, gm, Fm, bm), this.dripping && this.drips.consider(mm, Km, Fm, bm), !mm.isBlockInLoadedChunk(Km, Fm + 1, bm) || 0 !== mm.getBlockId(Km, Fm + 1, bm)) continue;
          null === (em = this.sounds) || void 0 === em || em.offer(Km, Fm, bm, cm), this.seen++;
          const Vm = this.seen <= yx ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            um = Fm + 1 - (ym ? (15 & this.fluidColumn[cm]) / 16 : 0);
          Vm < yx && Tx(am, Vm, Km, Fm, bm, cm, um);
          const Pm = Km + .5 - Om[0],
            tm = bm + .5 - Om[2],
            Jm = Math.max(Math.abs(um - Om[1]), Math.abs(um - this.feetY));
          if (Pm * Pm + Jm * Jm + tm * tm <= ex * ex) {
            this.nearSeen++;
            const mm = this.nearSeen <= yx ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            mm < yx && Tx(Xm, mm, Km, Fm, bm, cm, um)
          }
        }
        var Fm, bm, Vm;
        (this.band++, 4 === this.band) && (this.lights.finish(mm), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, yx), this.next = this.live, this.live = am, this.nearCount = Math.min(this.nearSeen, yx), this.nearNext = this.nearLive, this.nearLive = Xm, this.drips.endSweep(), null === (Fm = this.sounds) || void 0 === Fm || Fm.endSweep(mm, am, this.count, null !== (bm = null === (Vm = this.eye) || void 0 === Vm ? void 0 : Vm.isInside) && void 0 !== bm && bm))
      }
      emit(mm, xm, Qm) {
        const am = this.count;
        if (0 === am) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var Xm;
        (this.emberBudget = sx(this.emberBudget, am, 3, 4, xm), this.popBudget = sx(this.popBudget, this.nearCount, 14, .5, xm), this.smokeBudget = sx(this.smokeBudget, am, 6, .6, xm), Qm && this.emberBudget >= 1 && this.pickCell(mm, this.live, am, 0) && this.embers.emit(mm, this.centre, this.frame) && this.emberBudget--, Qm && this.smokeBudget >= 1 && this.pickCell(mm, this.live, am, 0) && this.smoke.emit(mm, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(mm, this.nearLive, this.nearCount, .3) && (!Qm || this.pops.emit(mm, this.centre, this.frame))) && (Qm && this.popSmoke.emit(mm, this.centre, this.frame), null === (Xm = this.sounds) || void 0 === Xm || Xm.pop(mm, this.centre), this.popBudget--)
      }
      pickCell(mm, xm, Qm, am) {
        const Xm = Math.floor(Math.random() * Qm),
          Om = xm.xs[Xm],
          nm = xm.ys[Xm],
          gm = xm.zs[Xm];
        if (mm.getBlockId(Om, nm, gm) !== xm.blockIds[Xm] || 0 !== mm.getBlockId(Om, nm + 1, gm)) return !1;
        const Ym = this.centre;
        return Ym[0] = Om + .5 + am * (2 * Math.random() - 1), Ym[1] = xm.surfaceYs[Xm], Ym[2] = gm + .5 + am * (2 * Math.random() - 1), !0
      }
    }

    function sx(mm, xm, Qm, am, Xm) {
      return Math.min(mm + Math.min(xm / Qm, am) * Xm, 2)
    }

    function Gx(mm, xm) {
      let Qm;
      const Xm = new dx(mm, new Qx(mm, xm));
      return {
        onCreate(mm) {
          Qm = mm, (0, am.b)() && Xm.drawNoParticles()
        },
        onAfterRender(mm) {
          Xm.onAfterRender(Qm, mm)
        },
        onClose() {
          Xm.dispose(Qm)
        }
      }
    }
  },
  65763: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => bm
    });
    const am = "skyblockLoot";
    var Xm = Qm(3256),
      Om = Qm(4797);

    function nm(mm, xm) {
      return [{
        timeFraction: 0,
        minColor: [255 * mm[0], 255 * mm[1], 255 * mm[2], 1],
        maxColor: [255 * xm[0], 255 * xm[1], 255 * xm[2], 1]
      }, {
        timeFraction: 1,
        minColor: [0, 0, 0, 1]
      }]
    }
    const gm = [0, 0, 0],
      Ym = {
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
        dir1: gm,
        dir2: gm,
        blendMode: Om.d.OneOne
      },
      cm = {
        ...Ym,
        colorGradients: nm([1, .88, .38], [1, .65, .15])
      },
      Km = {
        ...Ym,
        colorGradients: nm([.55, .95, 1], [.9, 1, 1])
      },
      ym = [.5, .5, .5],
      em = {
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
        colorGradients: nm([1, .12, .12], [1, .35, .2]),
        blendMode: Om.d.OneOne
      };
    class Fm {
      constructor(mm) {
        this.onlyOwn = mm, this.drops = new Map
      }
      Dy(mm, xm) {
        if ("overflowFlash" === xm.kind) {
          const [Qm, am, Xm] = xm.position, Om = mm.createParticles(em, {
            pos: [Qm, am, Xm],
            half: ym
          });
          return Om.emit(18), void Om.stop()
        }
        this.drops.has(xm.itemId) || !mm.isLocalPlayer(xm.owner) && this.onlyOwn() || this.drops.set(xm.itemId, {
          owner: xm.owner,
          cosmetic: xm.cosmetic,
          pickupDelayCleared: !1,
          seen: !1,
          markedAt: performance.now(),
          lastMovingAt: 0,
          lastPosition: [0, 0, 0],
          particles: null
        })
      }
      Py(mm) {
        if (0 === this.drops.size) return;
        const xm = performance.now(),
          Qm = mm.getCameraPosition();
        let am = 0;
        for (const Om of this.drops.values()) null !== Om.particles && am++;
        for (const [Om, nm] of this.drops) {
          const gm = mm.getPositionView(Om);
          if (null === gm) {
            var Xm;
            if (nm.seen || xm - nm.markedAt > 5e3) null !== nm.particles && am--, null === (Xm = nm.particles) || void 0 === Xm || Xm.stop(), this.drops.delete(Om);
            continue
          }
          nm.cosmetic || !mm.isLocalPlayer(nm.owner) || nm.pickupDelayCleared || (mm.clearPickupDelay(Om), nm.pickupDelayCleared = !0);
          const Ym = nm.lastPosition,
            ym = nm.seen && (gm[0] - Ym[0]) ** 2 + (gm[1] - Ym[1]) ** 2 + (gm[2] - Ym[2]) ** 2 > 4e-4,
            em = (gm[0] - Qm[0]) ** 2 + (gm[1] - Qm[1]) ** 2 + (gm[2] - Qm[2]) ** 2 < 2025;
          nm.seen = !0, Ym[0] = gm[0], Ym[1] = gm[1], Ym[2] = gm[2], ym && (nm.lastMovingAt = xm), null !== nm.particles && (!em || xm - nm.lastMovingAt > 500) && (nm.particles.stop(), nm.particles = null, am--), ym && em && null === nm.particles && am < 32 && (nm.particles = mm.createParticles(nm.cosmetic ? Km : cm, {
            pos: gm
          }), am++), null !== nm.particles && (nm.particles.moveTo(gm), nm.particles.setEmitRate(ym ? 12 : 0)), !ym && null === nm.particles && xm - Math.max(nm.lastMovingAt, nm.markedAt) > 2e3 && this.drops.delete(Om)
        }
      }
      dispose() {
        for (const xm of this.drops.values()) {
          var mm;
          null === (mm = xm.particles) || void 0 === mm || mm.stop()
        }
        this.drops.clear()
      }
    }

    function bm() {
      let mm, xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm.h;
      const Qm = new Fm(xm);
      return {
        onCreate(xm) {
          mm = xm
        },
        onReceivedMessageFromServer(xm, Xm) {
          xm === am && Qm.Dy(mm, Xm)
        },
        Py() {
          Qm.Py(mm)
        },
        onClose() {
          Qm.dispose()
        }
      }
    }
  },
  65747: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am,
      g: () => gm,
      h: () => Xm
    });
    const am = 1 / .6;

    function Xm(mm, xm, Qm) {
      return {
        at: mm,
        colours: [xm, Qm],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Om = {
      kind: "smokePuff"
    };

    function nm(mm) {
      const [
        [xm, Qm, am],
        [Xm, Om, nm]
      ] = mm.colours, [gm, Ym] = "number" === typeof mm.alpha ? [mm.alpha, mm.alpha] : mm.alpha, cm = {
        minColor: [xm, Qm, am, gm],
        maxColor: [Xm, Om, nm, Ym]
      }, Km = [{
        timeFraction: 0,
        ...cm
      }];
      return mm.hold && Km.push({
        timeFraction: mm.hold,
        ...cm
      }), Km.push({
        timeFraction: 1,
        minColor: [xm, Qm, am, 0],
        maxColor: [Xm, Om, nm, 0]
      }), Km
    }
    class gm {
      constructor(mm, xm, Qm) {
        this.style = mm, this.capacity = xm, this.half = Qm, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(mm, xm, Qm) {
        var am;
        let Xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Qm === this.lastFrame) return !1;
        if (this.lastFrame = Qm, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Om = null !== (am = this.particles) && void 0 !== am ? am : this.make(mm, xm, Qm);
        return Om && (Om.moveTo(xm, this.half), Om.emit(Xm)), !0
      }
      make(mm, xm, Qm) {
        if (Qm - this.failedFrame < this.retryFrames && Qm >= this.failedFrame) return null;
        const Xm = mm.createParticles(function(mm, xm) {
          var Qm, Xm;
          return {
            texture: null !== (Qm = mm.texture) && void 0 !== Qm ? Qm : mm.soft ? Om : "square_particle",
            capacity: xm,
            minLifeTime: mm.life[0] / am,
            maxLifeTime: mm.life[1] / am,
            minEmitPower: mm.power[0] * am,
            maxEmitPower: mm.power[1] * am,
            minSize: mm.size[0],
            maxSize: mm.size[1],
            emitRate: 0,
            gravity: [0, mm.lift * am * am, 0],
            dir1: [-mm.spread, 1, -mm.spread],
            dir2: [mm.spread, 1, mm.spread],
            colorGradients: mm.ramp ? (Xm = mm.ramp, Xm.map((mm => {
              let {
                at: xm,
                colours: [
                  [Qm, am, Xm],
                  [Om, nm, gm]
                ],
                alpha: Ym
              } = mm;
              return {
                timeFraction: xm,
                minColor: [Qm, am, Xm, Ym],
                maxColor: [Om, nm, gm, Ym]
              }
            }))) : nm(mm),
            blendMode: mm.blendMode,
            shrinkFrom: mm.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: xm,
          half: this.half
        });
        return Xm.isLive() ? (this.retryFrames = 0, this.particles = Xm, Xm) : (Xm.dispose(), this.failedFrame = Qm, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var mm;
        null === (mm = this.particles) || void 0 === mm || mm.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44600: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm
    });
    var am = Qm(941),
      Xm = Qm(89);
    const Om = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function nm() {
      return "undefined" !== typeof window && (mm = (0, Xm.isMobile)(), xm = (0, am.d)(), mm && null !== xm && Om.has(xm));
      var mm, xm
    }
  },
  65775: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym,
      f: () => gm
    });
    var am = Qm(10442),
      Xm = Qm(10482),
      Om = Qm(10488);
    const nm = Xm.n.map((mm => {
      let {
        dx: xm,
        dz: Qm
      } = mm;
      return [xm, 0, Qm]
    }));

    function gm(mm) {
      const xm = am.k[mm];
      return !!xm && mm !== am.d && !xm.model && !xm.ly && !1 !== xm.solid && !xm.pE
    }
    class Ym {
      constructor(mm) {
        this.model = mm, this.reshapeOffsets = [...nm, [0, -1, 0]]
      }
      handles(mm) {
        const xm = am.k[mm];
        return (null === xm || void 0 === xm ? void 0 : xm.model) === this.model && void 0 !== xm.attachedTop
      }
      affects(mm) {
        return this.handles(mm) || gm(mm) || (0, Om.p)(am.k[mm])
      }
      shape(mm, xm, Qm, nm, Ym) {
        let cm = this.handles(mm(xm, Qm + 1, nm)) ? Xm.h : 0;
        return Xm.n.forEach(((Ym, Km) => {
          let {
            dx: ym,
            dz: em
          } = Ym;
          const Fm = mm(xm + ym, Qm, nm + em);
          (this.handles(Fm) || gm(Fm) || function(mm, xm) {
            const Qm = am.k[mm];
            return (0, Om.p)(Qm) && (0, Om.j)(Qm.meta.rot) === (0 !== Xm.n[xm].dx)
          }(Fm, Km)) && (cm |= 1 << Km)
        })), (0, am.l)((0, Xm.k)(am.k[Ym].meta.rootName, cm))
      }
    }
  },
  8591: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm,
      g: () => am,
      i: () => Om,
      l: () => Ym,
      p: () => nm
    });
    const am = ["sine", "triangle", "square", "sawtooth"],
      Xm = 55,
      Om = {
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

    function nm(mm) {
      return "string" !== typeof mm ? mm : Object.hasOwn(Om, mm) ? Om[mm] : null
    }

    function gm(mm, xm, Qm) {
      return Math.min(Qm, Math.max(xm, mm))
    }

    function Ym(mm) {
      const xm = gm(mm.durationMs, 10, 500),
        Qm = gm(mm.attackMs, 0, xm),
        {
          intonation: Xm
        } = mm;
      return {
        waveform: am.includes(mm.waveform) ? mm.waveform : "sine",
        pitchHz: gm(mm.pitchHz, 20, 4e3),
        glideSemitones: gm(mm.glideSemitones, -24, 24),
        durationMs: xm,
        attackMs: Qm,
        releaseMs: gm(mm.releaseMs, 0, xm - Qm),
        lowpassHz: null === mm.lowpassHz ? null : gm(mm.lowpassHz, 20, 2e4),
        volume: gm(mm.volume, 0, 2),
        intonation: {
          variationSemitones: gm(Xm.variationSemitones, 0, 6),
          declineSemitones: gm(Xm.declineSemitones, 0, 12),
          questionRiseSemitones: gm(Xm.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: gm(Xm.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: gm(mm.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);