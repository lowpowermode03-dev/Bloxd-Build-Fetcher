export const id = 133;
export const ids = [133];
export const modules = {
  8635: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => zm,
      g: () => om
    });
    var dm = Um(8639),
      xm = Um(483);
    const Am = 120,
      Dm = 260,
      Bm = 1.15,
      Pm = 1.2,
      Lm = 2,
      Fm = 1.08,
      hm = .8,
      bm = .95,
      am = 8,
      km = "[\"')\\]\u300d\u300f\uff09]*",
      Rm = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${km}$`),
      lm = new RegExp(`[?\uff1f]${km}$`),
      Im = new RegExp(`[!\uff01]${km}$`),
      Nm = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      sm = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      pm = new RegExp(`[${sm}]`),
      Mm = new RegExp(`[${sm}]|[^${sm}]+`, "g"),
      Km = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function Qm(mm) {
      let Hm = 2166136261;
      for (let Um = 0; Um < mm.length; Um++) Hm ^= mm.charCodeAt(Um), Hm = Math.imul(Hm, 16777619);
      return (Hm >>> 0) / 4294967295 * 2 - 1
    }

    function qm(mm) {
      var Hm;
      if (pm.test(mm)) return 1;
      const Um = mm.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        dm = Um.replace(/[^0-9]/g, "");
      if (dm.length > 0 && !/\p{L}/u.test(Um)) return Math.min(dm.length, 4);
      const xm = null !== (Hm = Um.match(Km)) && void 0 !== Hm ? Hm : [];
      if (0 === xm.length) {
        var Am, Dm;
        const mm = null !== (Am = null === (Dm = Um.match(/\p{L}/gu)) || void 0 === Dm ? void 0 : Dm.length) && void 0 !== Am ? Am : 0;
        return 0 === mm ? 0 : Math.min(Math.max(1, Math.round(mm / 2.5)), am)
      }
      const Bm = Um.replace(/[^\p{L}]/gu, ""),
        Pm = xm.length > 1 && "e" === xm.at(-1) && Bm.endsWith("e") && !Bm.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(mm.replace(/[^\p{L}]/gu, ""));
      return Math.min(xm.length - (Pm ? 1 : 0), am)
    }

    function cm(mm) {
      return mm.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Xm(mm) {
      const Hm = mm.replace(/[^\p{L}]/gu, "");
      return Hm.length >= 2 && Hm === Hm.toUpperCase() && Hm !== Hm.toLowerCase()
    }

    function tm(mm, Hm) {
      var Um;
      const am = Hm && (0, dm.k)(Hm),
        km = null !== (Um = null === am || void 0 === am ? void 0 : am.syllableMs) && void 0 !== Um ? Um : dm.b,
        sm = function(mm) {
          const Hm = [];
          for (const dm of (0, xm.Jc)(mm))
            if ("string" === typeof dm)
              for (const mm of dm.split(/(\s+)/)) {
                if ("" === mm) continue;
                if (/^\s+$/.test(mm)) {
                  Hm.push({
                    kind: "space",
                    text: mm
                  });
                  continue
                }
                if (!pm.test(mm)) {
                  Hm.push({
                    kind: "word",
                    text: mm,
                    delayMs: 0
                  });
                  continue
                }
                let dm = !0;
                for (const xm of null !== (Um = mm.match(Mm)) && void 0 !== Um ? Um : []) {
                  var Um;
                  const mm = Hm.at(-1);
                  dm || "word" !== (null === mm || void 0 === mm ? void 0 : mm.kind) || pm.test(xm) || /[\p{L}\p{N}]/u.test(xm) ? (dm || Hm.push({
                    kind: "space",
                    text: "\u200b"
                  }), Hm.push({
                    kind: "word",
                    text: xm,
                    delayMs: 0
                  }), dm = !1) : mm.text += xm
                }
              } else Hm.push({
                kind: "icon",
                text: dm.icon,
                delayMs: 0
              });
          return Hm
        }(mm),
        Km = [];
      let tm = [];
      for (const dm of sm) "space" !== dm.kind && (tm.push(dm), Rm.test(dm.text) && (Km.push(tm), tm = []));
      Km.push(tm);
      const jm = [];
      let Zm = 0;
      for (const dm of Km) {
        var Cm, nm;
        const mm = null !== (Cm = null === (nm = dm.at(-1)) || void 0 === nm ? void 0 : nm.text) && void 0 !== Cm ? Cm : "",
          Hm = lm.test(mm),
          Um = Im.test(mm),
          xm = dm.map((mm => "word" === mm.kind ? qm(mm.text) : 1)),
          sm = xm.findLastIndex((mm => mm > 0));
        for (const [lm, Im] of dm.entries()) {
          const mm = "word" === Im.kind,
            dm = xm[lm];
          Im.delayMs = Zm;
          for (let xm = 0; am && xm < dm; xm++) {
            const {
              intonation: Am
            } = am;
            let Dm = sm > 0 ? -Am.declineSemitones * (lm / sm) : 0;
            Dm += Qm(`${cm(Im.text)}|${xm}`) * Am.variationSemitones;
            const Rm = Math.min(1, Am.variationSemitones);
            let Nm = am.glideSemitones,
              pm = 1;
            Um && (Dm += Am.exclaimLiftSemitones, pm *= Bm), Hm && lm === sm && (Dm += Am.questionRiseSemitones * (dm > 1 ? .5 + .5 * xm / (dm - 1) : 1), xm === dm - 1 && (Nm = Math.abs(Nm) + Am.questionRiseSemitones / 2)), mm && Xm(Im.text) && (Dm += Lm * Rm, pm *= Pm), dm > 1 && 0 === xm && (Dm += hm * Rm, pm *= Fm), jm.push({
              atMs: Zm + xm * km,
              semitones: Dm,
              glideSemitones: Nm,
              durationMs: xm < dm - 1 ? Math.min(am.durationMs, km * bm) : am.durationMs,
              level: pm
            })
          }
          Zm += dm * km + (Rm.test(Im.text) ? Dm : Nm.test(Im.text) ? Am : 0)
        }
      }
      return {
        pieces: sm.map((mm => "space" === mm.kind ? mm : "icon" === mm.kind ? {
          kind: "icon",
          icon: mm.text,
          delayMs: mm.delayMs
        } : {
          kind: "word",
          text: mm.text,
          delayMs: mm.delayMs
        })),
        blips: jm
      }
    }
    var jm = Um(1471),
      Zm = Um(1511),
      Cm = Um(2711);

    function nm(mm) {
      if ("string" === typeof mm) return mm;
      const Hm = Zm.f.get().getCurrentLanguageCode();
      return (0, jm.z)(Hm, mm.translationKey, (0, jm.v)(mm.params, Cm.d.shown))
    }

    function om(mm) {
      const Hm = void 0 === mm.voice ? null : (0, dm.m)(mm.voice),
        Um = Hm && (0, dm.k)(Hm);
      return {
        plan: tm(nm(mm.line), Um),
        synth: Um
      }
    }

    function zm(mm) {
      const Hm = [];
      let Um = [];
      for (const [xm, Am] of mm.entries()) {
        var dm;
        "space" === Am.kind && (" " !== Am.text || "icon" !== (null === (dm = mm[xm + 1]) || void 0 === dm ? void 0 : dm.kind)) ? (Um.length > 0 && Hm.push(Um), Hm.push([Am]), Um = []) : Um.push(Am)
      }
      return Um.length > 0 && Hm.push(Um), Hm
    }
  },
  66051: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => CH
    });
    var dm = Um(44978),
      xm = Um(4714),
      Am = Um(10559),
      Dm = Um(10466);
    const Bm = Am.o.map((mm => {
        const Hm = (0, Am.j)(mm.source, mm.reach).map((mm => Dm.k[mm].id)),
          Um = "water" === mm.family;
        return Object.freeze({
          name: mm.kind,
          family: mm.family,
          reach: mm.reach,
          stepTicks: Um ? 5 : 10,
          slopeDistance: Um ? 4 : 2,
          sourceId: Dm.k[mm.source].id,
          fallingId: Dm.k[(0, Am.i)(mm.source)].id,
          flowingIds: Object.freeze(Hm),
          makesSources: "placedWater" === mm.kind,
          stillId: Dm.k[mm.still].id
        })
      })),
      Pm = new Map;
    for (const nH of Bm) Pm.set(nH.sourceId, Object.freeze({
      kind: nH,
      state: "source",
      distance: 0
    })), Pm.set(nH.fallingId, Object.freeze({
      kind: nH,
      state: "falling",
      distance: 0
    })), nH.flowingIds.forEach(((mm, Hm) => {
      Pm.set(mm, Object.freeze({
        kind: nH,
        state: "flowing",
        distance: Hm + 1
      }))
    }));
    const Lm = new Uint8Array(65536);
    for (const [nH, oH] of Pm) Lm[nH] = "source" === oH.state ? 1 : 2;
    const Fm = new Map;
    for (const nH of Bm) Fm.set(nH.stillId, nH.family);
    Dm.k.Obsidian.id, Dm.k["Messy Stone"].id;

    function hm(mm, Hm) {
      return Hm && "water" === mm ? 2 : 0
    }

    function bm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : am() + 1,
        Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Am.h,
        Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Am.e;
      const dm = new Uint8Array(mm);
      for (const Am of Bm) {
        const Dm = ("water" === Am.family ? 1 : 2) << 4,
          Bm = Hm && "water" === Am.family ? 128 : 0,
          Lm = Dm | Bm | hm(Am.family, Hm);
        for (const Hm of [Am.stillId, Am.sourceId]) Hm < mm && (dm[Hm] = Lm);
        for (const Hm of [Am.fallingId, ...Am.flowingIds]) Hm < mm && (dm[Hm] = Um ? Dm | Bm | 64 | ("flowing" !== (xm = Pm.get(Hm)).state ? 0 : 2 + Math.round(12 * xm.distance / xm.kind.reach)) : Lm)
      }
      var xm;
      return dm
    }

    function am() {
      let mm = 0;
      for (const Hm of Bm) mm = Math.max(mm, Hm.stillId, Hm.sourceId, Hm.fallingId, ...Hm.flowingIds);
      return mm
    }
    var km = Um(66039),
      Rm = Um(46124);
    class lm {
      constructor() {
        this.bounds = new Int32Array(6 * Rm.i), this.next = new Float64Array(4 * Rm.i), this.sent = new Float64Array(4 * Rm.i), this.eT = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      Lb(mm, Hm, Um, dm, xm) {
        this.midX = mm + dm / 2, this.midY = Hm + xm / 2, this.midZ = Um + dm / 2;
        const Am = this.bounds;
        for (let Dm = 0; Dm < Am.length; Dm += 6) Am[Dm] = Am[Dm + 1] = Am[Dm + 2] = 2147483647, Am[Dm + 3] = Am[Dm + 4] = Am[Dm + 5] = -2147483648
      }
      add(mm, Hm, Um, dm) {
        const xm = (mm >= this.midX ? 1 : 0) | (Um >= this.midY ? 2 : 0) | (dm >= this.midZ ? 4 : 0),
          Am = this.bounds,
          Dm = 6 * xm;
        Am[Dm] = Math.min(Am[Dm], mm), Am[Dm + 1] = Math.min(Am[Dm + 1], Hm), Am[Dm + 2] = Math.min(Am[Dm + 2], dm), Am[Dm + 3] = Math.max(Am[Dm + 3], mm), Am[Dm + 4] = Math.max(Am[Dm + 4], Um), Am[Dm + 5] = Math.max(Am[Dm + 5], dm)
      }
      finish(mm) {
        const Hm = this.bounds,
          Um = this.next;
        Um.fill(0);
        let dm = 0;
        for (let xm = 0; xm < Hm.length; xm += 6) {
          if (Hm[xm] > Hm[xm + 3]) continue;
          const mm = Hm[xm + 3] + 1 - Hm[xm],
            Am = Hm[xm + 4] + 1 - Hm[xm + 1],
            Dm = Hm[xm + 5] + 1 - Hm[xm + 2],
            Bm = 4 * dm;
          Um[Bm] = Hm[xm] + mm / 2, Um[Bm + 1] = Hm[xm + 1] + Am / 2, Um[Bm + 2] = Hm[xm + 2] + Dm / 2, Um[Bm + 3] = Math.sqrt(mm * mm + Am * Am + Dm * Dm) / 2 + 8, dm++
        }
        this.send(mm, dm)
      }
      clear(mm) {
        this.next.fill(0), this.send(mm, 0)
      }
      send(mm, Hm) {
        const {
          next: Um,
          sent: dm
        } = this;
        let xm = Hm === this.eT;
        for (let Am = 0; xm && Am < Um.length; Am++) xm = Um[Am] === dm[Am];
        xm || (dm.set(Um), this.eT = Hm, mm.setLavaLights(dm, Hm))
      }
    }
    var Im = Um(66058);
    const Nm = 16,
      sm = Math.sqrt(16 / 24),
      pm = .05,
      Mm = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      Km = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: xm.d.Standard,
        soft: !1
      },
      Qm = {
        colours: Mm,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...Km,
        hold: .95
      },
      qm = {
        ...Qm,
        life: [sm, sm],
        lift: -24,
        hold: .7
      };

    function cm(mm) {
      return Math.sqrt(2 * (mm / 4 - pm) / 24)
    }

    function Xm(mm) {
      const Hm = Dm.k[mm];
      return 0 !== mm && !Hm.model && !Hm.zb && !Hm.transTex
    }
    const tm = [(0, km.l)(0, ...Mm), (0, km.l)(.35, [228, 92, 24], [220, 84, 22]), (0, km.l)(.85, [206, 70, 18], [198, 64, 16]), (0, km.l)(1, [196, 62, 16], [188, 56, 14])],
      jm = {
        ...Km,
        ramp: tm,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      Zm = [0, 0, 0];
    var Cm = function(mm) {
      return mm[mm.Free = 0] = "Free", mm[mm.Hanging = 1] = "Hanging", mm[mm.Falling = 2] = "Falling", mm
    }(Cm || {});

    function nm() {
      return {
        xs: new Int32Array(Nm),
        ys: new Int32Array(Nm),
        zs: new Int32Array(Nm),
        ceilings: new Uint16Array(Nm)
      }
    }
    class om {
      constructor(mm, Hm) {
        this.lava = mm, this.fluidColumn = Hm, this.hang = new km.h(Qm, 4, Zm), this.land = new km.h(jm, 4, Zm), this.falls = Array.from({
          length: 33
        }, ((mm, Hm) => new km.h(function(mm) {
          if (0 === mm) return qm;
          const Hm = cm(mm) + .05;
          return {
            ...qm,
            life: [Hm, Hm],
            hold: .9
          }
        }(Hm), 4, Zm))), this.live = nm(), this.count = 0, this.next = nm(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: Cm.Free,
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
      consider(mm, Hm, Um, dm) {
        let xm = Um;
        for (; xm > Um - 2 + 1 && this.lava[mm.getBlockId(Hm, xm - 1, dm)];) xm--;
        const Am = xm - 1,
          Dm = mm.getBlockId(Hm, Am, dm);
        if (!(0, Im.c)(Dm) || !this.dripsUnder(mm, Hm, Am, dm)) return;
        this.seen++;
        const Bm = this.seen <= Nm ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (Bm < Nm) {
          const mm = this.next;
          mm.xs[Bm] = Hm, mm.ys[Bm] = Am, mm.zs[Bm] = dm, mm.ceilings[Bm] = Dm
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, Nm);
        const mm = this.next;
        this.next = this.live, this.live = mm
      }
      update(mm, Hm, Um) {
        this.active > 0 && this.step(mm, Hm, Um), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * Hm, 1), this.budget >= 1 && this.active < 4 && this.start(mm, Um) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const mm of this.drips) mm.phase = Cm.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const mm of this.falls) mm.dispose()
      }
      dripsUnder(mm, Hm, Um, dm) {
        return 0 === mm.getBlockId(Hm, Um - 1, dm) && mm.isBlockInLoadedChunk(Hm, Um - 1, dm)
      }
      start(mm, Hm) {
        const Um = Math.floor(Math.random() * this.count),
          dm = this.live,
          xm = dm.xs[Um],
          Am = dm.ys[Um],
          Bm = dm.zs[Um];
        if (mm.getBlockId(xm, Am, Bm) !== dm.ceilings[Um] || !this.lava[mm.getBlockId(xm, Am + 1, Bm)] || !this.dripsUnder(mm, xm, Am, Bm)) return !1;
        const Pm = this.drips.find((mm => mm.phase === Cm.Free)),
          Lm = Pm.at;
        if (Lm[0] = xm + .5 + .35 * (2 * Math.random() - 1), Lm[1] = Am - pm, Lm[2] = Bm + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(mm, Lm, Hm)) return !1;
        Pm.phase = Cm.Hanging, Pm.timer = 2, Pm.drop = 0, Pm.speck = !1;
        let Fm = 0;
        for (let hm = Am - 2; hm > Am - 1 - 8; hm--) {
          const Hm = mm.getBlockId(xm, hm, Bm);
          if (0 !== Hm) {
            if (Dm.k[Hm].zb) {
              const Um = !Xm(Fm) && Hm < this.fluidColumn.length && mm.drawsLoweredFluidTops() ? 15 & this.fluidColumn[Hm] : 0;
              Pm.drop = Math.ceil((16 * (Am - hm - 1) + Um) / 4);
              break
            }
            if (mm.isSolidToPlayerBlockId(Hm)) {
              Pm.speck = (0, Im.c)(Hm), Pm.drop = 4 * (Am - hm - (Pm.speck ? 1 : 0));
              break
            }
            Fm = Hm
          } else Fm = Hm
        }
        return this.active++, !0
      }
      step(mm, Hm, Um) {
        for (const dm of this.drips) {
          if (dm.phase === Cm.Free) continue;
          if (dm.timer -= Hm, dm.timer > 0) continue;
          if (dm.phase === Cm.Hanging) {
            this.falls[dm.drop].emit(mm, dm.at, Um) && (dm.phase = Cm.Falling, dm.timer = dm.drop ? cm(dm.drop) + .05 : sm);
            continue
          }
          const xm = this.at;
          xm[0] = dm.at[0], xm[1] = dm.at[1] + pm - dm.drop / 4 + .03, xm[2] = dm.at[2], dm.speck && !this.land.emit(mm, xm, Um) || (dm.phase = Cm.Free, this.active--)
        }
      }
    }
    class zm {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0,
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1e3;
        this.marginMs = mm, this.dryMs = Hm, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(mm, Hm, Um) {
        if (mm === this.in) return !1;
        if (this.in = mm, mm) {
          const mm = Um - this.outSinceMs;
          return this.fresh = Number.isNaN(mm) || mm >= this.dryMs - this.marginMs, this.inSinceMs = Um, !1
        }
        const dm = Um - this.inSinceMs;
        this.outSinceMs = Um;
        const xm = this.marginMs;
        return Hm && dm >= 250 - xm && (this.fresh || dm >= 1500 - xm)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class Jm {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(mm, Hm, Um) {
        return mm ? (this.outSinceMs = -1 / 0, this.redip && Um - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = Um), Um - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = Um), Um - this.outSinceMs >= (Hm ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = Um), !1))
      }
      lift(mm) {
        this.reset(), this.redip = !0, this.dryFromMs = mm
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class um {
      constructor(mm, Hm) {
        this.localPlayerId = mm, this.lava = Hm, this.hold = new Jm, this.surface = new zm(100, 800)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(mm, Hm) {
        const Um = this.inLava(mm);
        if (this.surface.update(Um, !0, Hm) && this.hold.isIn) return this.hold.lift(Hm), mm.setLavaMuffle(!1), !0;
        const dm = !Um && this.hold.isIn && mm.isAlive(this.localPlayerId) && this.bodyInLava(mm);
        return !!this.hold.update(Um, dm, Hm) && (mm.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(mm) {
        this.hold.isIn && mm.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(mm) {
        const Hm = mm.getCameraPosition(),
          Um = Math.floor(Hm[0]),
          dm = Math.floor(Hm[1]),
          xm = Math.floor(Hm[2]);
        return !!(Number.isFinite(Um) && Number.isFinite(dm) && Number.isFinite(xm)) && (0 !== this.lava[mm.getBlockId(Um, dm, xm)] && mm.isAlive(this.localPlayerId))
      }
      bodyInLava(mm) {
        const Hm = mm.getPositionView(this.localPlayerId);
        if (!Hm) return !1;
        const Um = Math.floor(Hm[0]),
          dm = Math.floor(Hm[1]),
          xm = Math.floor(Hm[2]);
        return 0 !== this.lava[mm.getBlockId(Um, dm, xm)] || 0 !== this.lava[mm.getBlockId(Um, dm + 1, xm)]
      }
    }
    var Tm = Um(151),
      em = Um(911);
    const Sm = 20,
      rm = 400,
      gm = 17 / 7,
      ym = 17 / 3,
      Em = 64,
      Vm = Math.ceil(5) + 1,
      Wm = Math.ceil(2) + 1,
      Om = Vm * Wm * Vm;

    function fm(mm, Hm, Um, dm) {
      const xm = Hm - mm[0],
        Am = function(mm) {
          const Hm = Math.abs(mm);
          return Hm <= 3 ? Hm : 3 + (Hm - 3) * (mm > 0 ? ym : gm)
        }(Um - mm[1]),
        Dm = dm - mm[2];
      return xm * xm + Am * Am + Dm * Dm
    }
    const Gm = new Uint8Array(65536);
    for (const nH of function(mm) {
        return Bm.filter((Hm => Hm.family === mm)).flatMap((mm => [mm.stillId, mm.sourceId, mm.fallingId, ...mm.flowingIds]))
      }("lava")) Gm[nH] = 1;
    class wm {
      constructor(mm) {
        this.ear = mm, this.cubes = new Int32Array(3 * Om).fill(2147483647), this.versions = new Float64Array(Om).fill(-1), this.readAt = new Float64Array(Om).fill(-1 / 0), this.counts = new Uint8Array(Om), this.tops = new Int8Array(Om * Em).fill(-1), this.ids = new Uint16Array(Em), this.heights = new Int32Array(Em), this.next = Om, this.roundMs = -1 / 0, this.hasReread = !1, this.bestSlot = -1, this.bestColumn = 0, this.bestSq = 0
      }
      beginSweep() {
        this.hasReread = !1
      }
      step(mm, Hm) {
        if (this.next === Om) {
          if (Hm - this.roundMs < 500) return;
          this.next = 0, this.roundMs = Hm
        }
        const {
          ear: Um
        } = this, dm = Math.floor((Um[0] - Sm) / 8), xm = Math.floor((Um[1] - 10 - 1) / 8), Am = Math.floor((Um[2] - Sm) / 8);
        for (let Dm = 0; Dm < 12 && this.next < Om; Dm++) {
          const Um = this.next++,
            Dm = dm + Um % Vm,
            Bm = Am + Math.floor(Um / Vm) % Vm,
            Pm = xm + Math.floor(Um / (Vm * Vm));
          if (this.cubeSq(Dm, Pm, Bm) < rm && this.refresh(mm, Dm, Pm, Bm, Hm)) return
        }
      }
      nearest(mm, Hm, Um, dm, xm) {
        for (let Am = 0; Am < 6; Am++) {
          this.bestSlot = -1, this.bestSq = Hm;
          let Am = -1,
            Dm = Hm;
          for (let mm = 0; mm < Om; mm++) {
            const Hm = 0 === this.counts[mm] ? 1 / 0 : this.slotSq(mm);
            Hm < Dm && (Dm = Hm, Am = mm)
          }
          if (Am < 0) return Hm;
          this.searchCube(Am, Um, dm);
          for (let mm = 0; mm < Om; mm++) mm !== Am && 0 !== this.counts[mm] && this.slotSq(mm) < this.bestSq && this.searchCube(mm, Um, dm);
          const Bm = this.bestSlot;
          if (Bm < 0) return Hm;
          const Pm = Bm * Em + this.bestColumn,
            Lm = 8 * this.cubes[3 * Bm] + this.bestColumn % 8,
            Fm = 8 * this.cubes[3 * Bm + 1] + this.tops[Pm],
            hm = 8 * this.cubes[3 * Bm + 2] + Math.floor(this.bestColumn / 8);
          if (xm.id = mm.getBlockId(Lm, Fm, hm), 0 !== Gm[xm.id] && 0 === mm.getBlockId(Lm, Fm + 1, hm)) return xm.cell[0] = Lm, xm.cell[1] = Fm, xm.cell[2] = hm, this.bestSq;
          this.markUnread(Bm), this.hasReread ? (this.tops[Pm] = -1, this.counts[Bm]--) : (this.hasReread = !0, this.refresh(mm, this.cubes[3 * Bm], this.cubes[3 * Bm + 1], this.cubes[3 * Bm + 2], performance.now()))
        }
        return Hm
      }
      reset() {
        this.roundMs !== -1 / 0 && (this.versions.fill(-1), this.readAt.fill(-1 / 0), this.counts.fill(0), this.next = Om, this.roundMs = -1 / 0)
      }
      searchCube(mm, Hm, Um) {
        const dm = 8 * this.cubes[3 * mm],
          xm = 8 * this.cubes[3 * mm + 1],
          Am = 8 * this.cubes[3 * mm + 2];
        for (let Dm = 0; Dm < Em; Dm++) {
          const Bm = this.tops[mm * Em + Dm];
          if (Bm < 0) continue;
          const Pm = dm + Dm % 8,
            Lm = xm + Bm,
            Fm = Am + Math.floor(Dm / 8),
            hm = fm(this.ear, Pm + .5, Lm + 1, Fm + .5);
          hm < this.bestSq && (Pm + .5 - Hm[0]) ** 2 + (Lm + 1 - Hm[1]) ** 2 + (Fm + .5 - Hm[2]) ** 2 >= Um * Um && (this.bestSq = hm, this.bestSlot = mm, this.bestColumn = Dm)
        }
      }
      refresh(mm, Hm, Um, dm, xm) {
        var Am;
        const Dm = Tm.d.mod(Hm, Vm) + Vm * (Tm.d.mod(dm, Vm) + Vm * Tm.d.mod(Um, Wm)),
          Bm = this.cubes[3 * Dm] === Hm && this.cubes[3 * Dm + 1] === Um && this.cubes[3 * Dm + 2] === dm,
          Pm = em.h.Bb / 8,
          Lm = Math.floor(Hm / Pm),
          Fm = Math.floor(Um / Pm),
          hm = Math.floor(dm / Pm),
          bm = mm.getChunkVersion(Lm, Fm, hm);
        if (null === bm) return this.counts[Dm] = 0, this.markUnread(Dm), !1;
        const am = Tm.d.mod(Um, Pm) === Pm - 1 ? bm + (null !== (Am = mm.getChunkVersion(Lm, Fm + 1, hm)) && void 0 !== Am ? Am : 0) : bm;
        if (Bm && (this.versions[Dm] === am || xm - this.readAt[Dm] < 5e3)) return !1;
        this.cubes[3 * Dm] = Hm, this.cubes[3 * Dm + 1] = Um, this.cubes[3 * Dm + 2] = dm, this.versions[Dm] = am, this.readAt[Dm] = xm;
        const km = 8 * Hm,
          Rm = 8 * Um,
          lm = 8 * dm,
          {
            ids: Im,
            heights: Nm,
            tops: sm
          } = this;
        mm.readColumnTops(km, lm, km + 8, lm + 8, Rm, Rm + 8, Gm, Im, Nm);
        let pm = 0;
        for (let Mm = 0; Mm < Em; Mm++) {
          let Hm = -1;
          if (0 !== Im[Mm]) {
            const Um = km + Mm % 8,
              dm = Nm[Mm],
              xm = lm + Math.floor(Mm / 8);
            mm.isBlockInLoadedChunk(Um, dm + 1, xm) && 0 === mm.getBlockId(Um, dm + 1, xm) && (Hm = dm - Rm, pm++)
          }
          sm[Dm * Em + Mm] = Hm
        }
        return this.counts[Dm] = pm, !0
      }
      markUnread(mm) {
        this.versions[mm] = -1, this.readAt[mm] = -1 / 0
      }
      slotSq(mm) {
        return this.cubeSq(this.cubes[3 * mm], this.cubes[3 * mm + 1], this.cubes[3 * mm + 2])
      }
      cubeSq(mm, Hm, Um) {
        const {
          ear: dm
        } = this;
        return fm(dm, Tm.d.clamp(dm[0], 8 * mm + .5, 8 * (mm + 1) - .5), Tm.d.clamp(dm[1], 8 * Hm + 1, 8 * (Hm + 1)), Tm.d.clamp(dm[2], 8 * Um + .5, 8 * (Um + 1) - .5))
      }
    }
    var Ym = Um(14223);
    const im = [.5, .75],
      mH = [.9, 1.1],
      HH = em.h.Rk * em.h.playerEyeToHeightRatio;
    class UH {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : xH;
        this.localPlayerId = mm, this.ambientLoops = Hm, this.loops = [null, null], this.levels = [0, 0], this.quietAt = [1 / 0, 1 / 0], this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.far = new wm(this.ear), this.nearest = [0, 0, 0], this.nearestSq = rm, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.found = {
          cell: [0, 0, 0],
          id: 0
        }, this.popAt = [0, 0, 0], this.popSettings = {
          OU: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0
      }
      readAhead(mm, Hm) {
        this.loopsOn && this.far.step(mm, Hm)
      }
      beginSweep(mm) {
        PH(this.ear, mm[0], mm[1] + HH, mm[2]), this.far.beginSweep(), this.nearestSq = rm, this.loopsOn = this.ambientLoops()
      }
      offer(mm, Hm, Um, dm) {
        if (!this.loopsOn) return;
        const xm = fm(this.ear, mm + .5, Hm + 1, Um + .5);
        xm < this.nearestSq && (this.nearestSq = xm, PH(this.nearestCell, mm, Hm, Um), BH(this.nearest, this.nearestCell), this.nearestId = dm)
      }
      endSweep(mm, Hm, Um, dm) {
        const xm = this.loopsOn ? this.far.nearest(mm, this.nearestSq, this.ear, 0, this.found) : this.nearestSq;
        xm < this.nearestSq && (this.nearestSq = xm, DH(this.nearestCell, this.found.cell), BH(this.nearest, this.nearestCell), this.nearestId = this.found.id);
        const Am = this.nearestSq < rm;
        if (!this.loopsOn || !Am && !dm) return this.quieten(0), void this.quieten(1);
        Am || (PH(this.nearest, this.ear[0], this.ear[1] - HH, this.ear[2]), this.nearestId = -1), this.loops[1] && AH(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < AH(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), this.quietAt.reverse(), DH(this.secondCell, this.firstCell), this.secondId = this.firstId, DH(this.second, this.placed[1])), this.place(mm, 0, this.nearest, dm ? .5 : 0), DH(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(mm, Hm, Um) ? this.place(mm, 1, this.second) : this.quieten(1)
      }
      pop(mm, Hm) {
        var Um;
        if (AH(Hm[0], Hm[1], Hm[2], this.ear) > 36) return;
        const dm = (0, Ym.e)("lavaPop");
        dm && (DH(this.popAt, Hm), null === (Um = mm.playSound(this.localPlayerId, dm, LH(im), LH(mH), this.popSettings)) || void 0 === Um || Um.setPannerAttr(dH))
      }
      loopAt(mm) {
        return this.loops[mm] ? this.placed[mm] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.far.reset()
      }
      pickSecond(mm, Hm, Um) {
        let {
          xs: dm,
          ys: xm,
          zs: Am,
          blockIds: Dm
        } = Hm, Bm = -1, Pm = rm;
        for (let Im = 0; Im < Um; Im++) {
          const mm = dm[Im] + .5,
            Hm = xm[Im] + 1,
            Um = Am[Im] + .5;
          if (AH(mm, Hm, Um, this.nearest) < 25) continue;
          const Dm = fm(this.ear, mm, Hm, Um);
          Dm < Pm && (Pm = Dm, Bm = Im)
        }
        const Lm = this.far.nearest(mm, Pm, this.nearest, 5, this.found),
          Fm = Lm < Pm;
        Pm = Lm;
        const [hm, bm, am] = this.secondCell, [km, Rm, lm] = this.second;
        if (this.loops[1] && mm.getBlockId(hm, bm, am) === this.secondId && 0 === mm.getBlockId(hm, bm + 1, am) && AH(km, Rm, lm, this.nearest) >= 25 && Math.sqrt(fm(this.ear, km, Rm, lm)) < Math.min(Sm, Math.sqrt(Pm) + 2)) return !0;
        if (Fm) DH(this.secondCell, this.found.cell), this.secondId = this.found.id;
        else {
          if (!(Bm >= 0)) return !1;
          PH(this.secondCell, dm[Bm], xm[Bm], Am[Bm]), this.secondId = Dm[Bm]
        }
        return BH(this.second, this.secondCell), !0
      }
      place(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const xm = Math.sqrt(fm(this.ear, Um[0], Um[1], Um[2])),
          Am = Math.max(dm, .5 * Math.max(0, 1 - xm / Sm) ** 1.5);
        DH(this.placed[Hm], Um), this.quietAt[Hm] = 1 / 0;
        let Dm = this.loops[Hm];
        var Bm;
        (Dm || (Dm = this.loops[Hm] = mm.playSound(this.localPlayerId, "lavaNear", 0, 1, void 0, !0), this.levels[Hm] = 0), Math.abs(Am - this.levels[Hm]) > .002) && (this.levels[Hm] = Am, null === (Bm = Dm) || void 0 === Bm || Bm.fadeRelativeVolume(Am, 550))
      }
      quieten(mm) {
        const Hm = this.loops[mm];
        if (!Hm) return;
        const Um = performance.now();
        this.quietAt[mm] === 1 / 0 ? (this.quietAt[mm] = Um, this.levels[mm] = 0, Hm.fadeRelativeVolume(0, 550)) : Um - this.quietAt[mm] >= 550 && this.stopLoop(mm)
      }
      stopLoop(mm) {
        var Hm;
        null === (Hm = this.loops[mm]) || void 0 === Hm || Hm.stop(), this.loops[mm] = null, this.levels[mm] = 0, this.quietAt[mm] = 1 / 0
      }
    }
    const dH = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function xH() {
      return !0
    }

    function AH(mm, Hm, Um, dm) {
      return (mm - dm[0]) ** 2 + (Hm - dm[1]) ** 2 + (Um - dm[2]) ** 2
    }

    function DH(mm, Hm) {
      mm[0] = Hm[0], mm[1] = Hm[1], mm[2] = Hm[2]
    }

    function BH(mm, Hm) {
      PH(mm, Hm[0] + .5, Hm[1] + 1, Hm[2] + .5)
    }

    function PH(mm, Hm, Um, dm) {
      mm[0] = Hm, mm[1] = Um, mm[2] = dm
    }

    function LH(mm) {
      let [Hm, Um] = mm;
      return Hm + Math.random() * (Um - Hm)
    }
    const FH = 17,
      hH = Math.ceil(4.25),
      bH = 64,
      aH = 6 - .3 * Math.SQRT2,
      kH = {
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
        blendMode: xm.d.Add,
        soft: !1
      },
      RH = {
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
        blendMode: xm.d.Add,
        soft: !1
      },
      lH = {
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
        blendMode: xm.d.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      IH = {
        ...lH,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      NH = [.45, 0, .45],
      sH = [.04, 0, .04],
      pH = [.08, 0, .08],
      MH = [.35, 0, .35];

    function KH(mm, Hm) {
      return Math.ceil((Hm * mm.life[1] + 1) * mm.count)
    }
    const QH = KH(kH, 4),
      qH = KH(RH, .5),
      cH = KH(lH, .5),
      vH = KH(IH, .6);

    function XH(mm, Hm, Um, dm, xm, Am, Dm) {
      mm.xs[Hm] = Um, mm.ys[Hm] = dm, mm.zs[Hm] = xm, mm.blockIds[Hm] = Am, mm.surfaceYs[Hm] = Dm
    }

    function tH() {
      return {
        xs: new Int32Array(bH),
        ys: new Int32Array(bH),
        zs: new Int32Array(bH),
        blockIds: new Uint16Array(bH),
        surfaceYs: new Float32Array(bH)
      }
    }
    class jH {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = mm, this.sounds = Hm, this.lava = Gm, this.fluidColumn = bm(), this.embers = new km.h(kH, QH, NH), this.pops = new km.h(RH, qH, sH), this.popSmoke = new km.h(lH, cH, pH), this.smoke = new km.h(IH, vH, MH), this.drips = new om(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = tH(), this.count = 0, this.next = tH(), this.seen = 0, this.nearLive = tH(), this.nearCount = 0, this.nearNext = tH(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(hH * FH), this.heights = new Int32Array(hH * FH), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new lm, this.eye = Hm ? new um(mm, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(mm, Hm) {
        this.frame++;
        const Um = mm.particlesEnabled();
        if (!Um && !this.sounds) return void this.reset(mm);
        const dm = this.eye;
        dm && (this.lavaNear || dm.busy) && dm.update(mm, performance.now()) && (this.lastSweepMs = -1 / 0);
        const xm = Um && this.drawsParticles;
        if (this.dripping && !xm && this.drips.reset(), this.dripping = xm, this.band < 4) {
          var Am;
          if (this.sweepBand(mm), Hm >= 50) null === (Am = this.sounds) || void 0 === Am || Am.readAhead(mm, performance.now())
        } else {
          const Hm = performance.now();
          if (Hm - this.lastSweepMs >= 500) {
            const Um = mm.getPositionView(this.localPlayerId);
            if (!Um) return void this.reset(mm);
            this.lastSweepMs = Hm, this.startSweep(Um), this.sweepBand(mm)
          } else {
            var Dm;
            null === (Dm = this.sounds) || void 0 === Dm || Dm.readAhead(mm, Hm)
          }
        }
        const Bm = Math.min(Hm, 250) / 1e3;
        this.emit(mm, Bm, Um), xm && this.drips.update(mm, Bm, this.frame)
      }
      dispose(mm) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(mm)
      }
      reset(mm) {
        var Hm, Um;
        this.lights.clear(mm), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (Hm = this.eye) || void 0 === Hm || Hm.reset(mm), null === (Um = this.sounds) || void 0 === Um || Um.stop()
      }
      startSweep(mm) {
        var Hm;
        this.x0 = Math.floor(mm[0]) - 8, this.y0 = Math.floor(mm[1]) - 5, this.z0 = Math.floor(mm[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = mm[0], this.ear[1] = mm[1] + HH, this.ear[2] = mm[2], this.feetY = mm[1], this.band = 0, this.lights.Lb(this.x0, this.y0, this.z0, FH, 9), this.drips.beginSweep(), null === (Hm = this.sounds) || void 0 === Hm || Hm.beginSweep(mm)
      }
      sweepBand(mm) {
        const {
          ids: Hm,
          heights: Um,
          next: dm,
          nearNext: xm,
          ear: Am,
          x0: Dm,
          y0: Bm
        } = this, Pm = this.z0 + this.band * hH, Lm = Math.min(Pm + hH, this.z0 + FH), Fm = (Lm - Pm) * FH;
        mm.readColumnTops(Dm, Pm, Dm + FH, Lm, Bm, Bm + 9, this.lava, Hm, Um);
        const hm = mm.drawsLoweredFluidTops();
        for (let lm = 0; lm < Fm; lm++) {
          var bm;
          const Lm = Hm[lm];
          if (0 === Lm) continue;
          this.lavaSeen = !0;
          const Fm = Dm + lm % FH,
            am = Um[lm],
            km = Pm + Math.floor(lm / FH);
          if (this.lights.add(Fm, Bm, am, km), this.dripping && this.drips.consider(mm, Fm, am, km), !mm.isBlockInLoadedChunk(Fm, am + 1, km) || 0 !== mm.getBlockId(Fm, am + 1, km)) continue;
          null === (bm = this.sounds) || void 0 === bm || bm.offer(Fm, am, km, Lm), this.seen++;
          const Rm = this.seen <= bH ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            Im = am + 1 - (hm ? (15 & this.fluidColumn[Lm]) / 16 : 0);
          Rm < bH && XH(dm, Rm, Fm, am, km, Lm, Im);
          const Nm = Fm + .5 - Am[0],
            sm = km + .5 - Am[2],
            pm = Math.max(Math.abs(Im - Am[1]), Math.abs(Im - this.feetY));
          if (Nm * Nm + pm * pm + sm * sm <= aH * aH) {
            this.nearSeen++;
            const mm = this.nearSeen <= bH ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            mm < bH && XH(xm, mm, Fm, am, km, Lm, Im)
          }
        }
        var am, km, Rm;
        (this.band++, 4 === this.band) && (this.lights.finish(mm), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, bH), this.next = this.live, this.live = dm, this.nearCount = Math.min(this.nearSeen, bH), this.nearNext = this.nearLive, this.nearLive = xm, this.drips.endSweep(), null === (am = this.sounds) || void 0 === am || am.endSweep(mm, dm, this.count, null !== (km = null === (Rm = this.eye) || void 0 === Rm ? void 0 : Rm.isInside) && void 0 !== km && km))
      }
      emit(mm, Hm, Um) {
        const dm = this.count;
        if (0 === dm) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var xm;
        (this.emberBudget = ZH(this.emberBudget, dm, 3, 4, Hm), this.popBudget = ZH(this.popBudget, this.nearCount, 14, .5, Hm), this.smokeBudget = ZH(this.smokeBudget, dm, 6, .6, Hm), Um && this.emberBudget >= 1 && this.pickCell(mm, this.live, dm, 0) && this.embers.emit(mm, this.centre, this.frame) && this.emberBudget--, Um && this.smokeBudget >= 1 && this.pickCell(mm, this.live, dm, 0) && this.smoke.emit(mm, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(mm, this.nearLive, this.nearCount, .3) && (!Um || this.pops.emit(mm, this.centre, this.frame))) && (Um && this.popSmoke.emit(mm, this.centre, this.frame), null === (xm = this.sounds) || void 0 === xm || xm.pop(mm, this.centre), this.popBudget--)
      }
      pickCell(mm, Hm, Um, dm) {
        const xm = Math.floor(Math.random() * Um),
          Am = Hm.xs[xm],
          Dm = Hm.ys[xm],
          Bm = Hm.zs[xm];
        if (mm.getBlockId(Am, Dm, Bm) !== Hm.blockIds[xm] || 0 !== mm.getBlockId(Am, Dm + 1, Bm)) return !1;
        const Pm = this.centre;
        return Pm[0] = Am + .5 + dm * (2 * Math.random() - 1), Pm[1] = Hm.surfaceYs[xm], Pm[2] = Bm + .5 + dm * (2 * Math.random() - 1), !0
      }
    }

    function ZH(mm, Hm, Um, dm, xm) {
      return Math.min(mm + Math.min(Hm / Um, dm) * xm, 2)
    }

    function CH(mm, Hm) {
      let Um;
      const xm = new jH(mm, new UH(mm, Hm));
      return {
        onCreate(mm) {
          Um = mm, (0, dm.e)() && xm.drawNoParticles()
        },
        onAfterRender(mm) {
          xm.onAfterRender(Um, mm)
        },
        onClose() {
          xm.dispose(Um)
        }
      }
    }
  },
  66039: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm,
      h: () => Bm,
      l: () => xm
    });
    const dm = 1 / .6;

    function xm(mm, Hm, Um) {
      return {
        at: mm,
        colours: [Hm, Um],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Am = {
      kind: "smokePuff"
    };

    function Dm(mm) {
      const [
        [Hm, Um, dm],
        [xm, Am, Dm]
      ] = mm.colours, [Bm, Pm] = "number" === typeof mm.alpha ? [mm.alpha, mm.alpha] : mm.alpha, Lm = {
        minColor: [Hm, Um, dm, Bm],
        maxColor: [xm, Am, Dm, Pm]
      }, Fm = [{
        timeFraction: 0,
        ...Lm
      }];
      return mm.hold && Fm.push({
        timeFraction: mm.hold,
        ...Lm
      }), Fm.push({
        timeFraction: 1,
        minColor: [Hm, Um, dm, 0],
        maxColor: [xm, Am, Dm, 0]
      }), Fm
    }
    class Bm {
      constructor(mm, Hm, Um) {
        this.style = mm, this.capacity = Hm, this.half = Um, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(mm, Hm, Um) {
        var dm;
        let xm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Um === this.lastFrame) return !1;
        if (this.lastFrame = Um, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Am = null !== (dm = this.particles) && void 0 !== dm ? dm : this.make(mm, Hm, Um);
        return Am && (Am.moveTo(Hm, this.half), Am.emit(xm)), !0
      }
      make(mm, Hm, Um) {
        if (Um - this.failedFrame < this.retryFrames && Um >= this.failedFrame) return null;
        const xm = mm.createParticles(function(mm, Hm) {
          var Um, xm;
          return {
            texture: null !== (Um = mm.texture) && void 0 !== Um ? Um : mm.soft ? Am : "square_particle",
            capacity: Hm,
            minLifeTime: mm.life[0] / dm,
            maxLifeTime: mm.life[1] / dm,
            minEmitPower: mm.power[0] * dm,
            maxEmitPower: mm.power[1] * dm,
            minSize: mm.size[0],
            maxSize: mm.size[1],
            emitRate: 0,
            gravity: [0, mm.lift * dm * dm, 0],
            dir1: [-mm.spread, 1, -mm.spread],
            dir2: [mm.spread, 1, mm.spread],
            colorGradients: mm.ramp ? (xm = mm.ramp, xm.map((mm => {
              let {
                at: Hm,
                colours: [
                  [Um, dm, xm],
                  [Am, Dm, Bm]
                ],
                alpha: Pm
              } = mm;
              return {
                timeFraction: Hm,
                minColor: [Um, dm, xm, Pm],
                maxColor: [Am, Dm, Bm, Pm]
              }
            }))) : Dm(mm),
            blendMode: mm.blendMode,
            shrinkFrom: mm.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: Hm,
          half: this.half
        });
        return xm.isLive() ? (this.retryFrames = 0, this.particles = xm, xm) : (xm.dispose(), this.failedFrame = Um, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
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
  44978: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm
    });
    var dm = Um(936),
      xm = Um(92);
    const Am = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function Dm() {
      return "undefined" !== typeof window && (mm = (0, xm.isMobile)(), Hm = (0, dm.d)(), mm && null !== Hm && Am.has(Hm));
      var mm, Hm
    }
  },
  66058: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm,
      c: () => Bm
    });
    var dm = Um(10466),
      xm = Um(10517),
      Am = Um(10522);
    const Dm = xm.r.map((mm => {
      let {
        dx: Hm,
        dz: Um
      } = mm;
      return [Hm, 0, Um]
    }));

    function Bm(mm) {
      const Hm = dm.k[mm];
      return !!Hm && mm !== dm.c && !Hm.model && !Hm.zb && !1 !== Hm.solid && !Hm.jV
    }
    class Pm {
      constructor(mm) {
        this.model = mm, this.reshapeOffsets = [...Dm, [0, -1, 0]]
      }
      handles(mm) {
        const Hm = dm.k[mm];
        return (null === Hm || void 0 === Hm ? void 0 : Hm.model) === this.model && void 0 !== Hm.attachedTop
      }
      affects(mm) {
        return this.handles(mm) || Bm(mm) || (0, Am.p)(dm.k[mm])
      }
      shape(mm, Hm, Um, Dm, Pm) {
        let Lm = this.handles(mm(Hm, Um + 1, Dm)) ? xm.l : 0;
        return xm.r.forEach(((Pm, Fm) => {
          let {
            dx: hm,
            dz: bm
          } = Pm;
          const am = mm(Hm + hm, Um, Dm + bm);
          (this.handles(am) || Bm(am) || function(mm, Hm) {
            const Um = dm.k[mm];
            return (0, Am.p)(Um) && (0, Am.j)(Um.meta.rot) === (0 !== xm.r[Hm].dx)
          }(am, Fm)) && (Lm |= 1 << Fm)
        })), (0, dm.m)((0, xm.o)(dm.k[Pm].meta.rootName, Lm))
      }
    }
  },
  8639: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      d: () => dm,
      h: () => Am,
      k: () => Pm,
      m: () => Dm
    });
    const dm = ["sine", "triangle", "square", "sawtooth"],
      xm = 55,
      Am = {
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

    function Dm(mm) {
      return "string" !== typeof mm ? mm : Object.hasOwn(Am, mm) ? Am[mm] : null
    }

    function Bm(mm, Hm, Um) {
      return Math.min(Um, Math.max(Hm, mm))
    }

    function Pm(mm) {
      const Hm = Bm(mm.durationMs, 10, 500),
        Um = Bm(mm.attackMs, 0, Hm),
        {
          intonation: xm
        } = mm;
      return {
        waveform: dm.includes(mm.waveform) ? mm.waveform : "sine",
        pitchHz: Bm(mm.pitchHz, 20, 4e3),
        glideSemitones: Bm(mm.glideSemitones, -24, 24),
        durationMs: Hm,
        attackMs: Um,
        releaseMs: Bm(mm.releaseMs, 0, Hm - Um),
        lowpassHz: null === mm.lowpassHz ? null : Bm(mm.lowpassHz, 20, 2e4),
        volume: Bm(mm.volume, 0, 2),
        intonation: {
          variationSemitones: Bm(xm.variationSemitones, 0, 6),
          declineSemitones: Bm(xm.declineSemitones, 0, 12),
          questionRiseSemitones: Bm(xm.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Bm(xm.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Bm(mm.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);