export const id = 132;
export const ids = [132];
export const modules = {
  8145: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => st,
      g: () => pt
    });
    var kt = Bt(8150),
      St = Bt(471);
    const Nt = 120,
      gt = 260,
      Lt = 1.15,
      Yt = 1.2,
      Dt = 2,
      dt = 1.08,
      xt = .8,
      nt = .95,
      Ut = 8,
      Mt = "[\"')\\]\u300d\u300f\uff09]*",
      it = new RegExp(`[.!?\u2026\u3002\uff01\uff1f]${Mt}$`),
      Wt = new RegExp(`[?\uff1f]${Mt}$`),
      ft = new RegExp(`[!\uff01]${Mt}$`),
      Kt = /[,;:\u3001\uff0c\uff1b\uff1a]$/,
      Zt = "\\u3040-\\u30ff\\u3400-\\u4dbf\\u4e00-\\u9fff\\uac00-\\ud7af\\uf900-\\ufaff",
      Xt = new RegExp(`[${Zt}]`),
      Qt = new RegExp(`[${Zt}]|[^${Zt}]+`, "g"),
      wt = /[aeiouy\u0430\u0435\u0438\u043e\u0443\u044b\u044d\u044e\u044f\u03b1\u03b5\u03b7\u03b9\u03bf\u03c5\u03c9]+/g;

    function ht(tt) {
      let rt = 2166136261;
      for (let Bt = 0; Bt < tt.length; Bt++) rt ^= tt.charCodeAt(Bt), rt = Math.imul(rt, 16777619);
      return (rt >>> 0) / 4294967295 * 2 - 1
    }

    function Ot(tt) {
      var rt;
      if (Xt.test(tt)) return 1;
      const Bt = tt.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase(),
        kt = Bt.replace(/[^0-9]/g, "");
      if (kt.length > 0 && !/\p{L}/u.test(Bt)) return Math.min(kt.length, 4);
      const St = null !== (rt = Bt.match(wt)) && void 0 !== rt ? rt : [];
      if (0 === St.length) {
        var Nt, gt;
        const tt = null !== (Nt = null === (gt = Bt.match(/\p{L}/gu)) || void 0 === gt ? void 0 : gt.length) && void 0 !== Nt ? Nt : 0;
        return 0 === tt ? 0 : Math.min(Math.max(1, Math.round(tt / 2.5)), Ut)
      }
      const Lt = Bt.replace(/[^\p{L}]/gu, ""),
        Yt = St.length > 1 && "e" === St.at(-1) && Lt.endsWith("e") && !Lt.endsWith("le") && !/[\u00e9\u00e8\u00ea]$/i.test(tt.replace(/[^\p{L}]/gu, ""));
      return Math.min(St.length - (Yt ? 1 : 0), Ut)
    }

    function jt(tt) {
      return tt.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "")
    }

    function Pt(tt) {
      const rt = tt.replace(/[^\p{L}]/gu, "");
      return rt.length >= 2 && rt === rt.toUpperCase() && rt !== rt.toLowerCase()
    }

    function ct(tt, rt) {
      var Bt;
      const Ut = rt && (0, kt.m)(rt),
        Mt = null !== (Bt = null === Ut || void 0 === Ut ? void 0 : Ut.syllableMs) && void 0 !== Bt ? Bt : kt.c,
        Zt = function(tt) {
          const rt = [];
          for (const kt of (0, St.Lc)(tt))
            if ("string" === typeof kt)
              for (const tt of kt.split(/(\s+)/)) {
                if ("" === tt) continue;
                if (/^\s+$/.test(tt)) {
                  rt.push({
                    kind: "space",
                    text: tt
                  });
                  continue
                }
                if (!Xt.test(tt)) {
                  rt.push({
                    kind: "word",
                    text: tt,
                    delayMs: 0
                  });
                  continue
                }
                let kt = !0;
                for (const St of null !== (Bt = tt.match(Qt)) && void 0 !== Bt ? Bt : []) {
                  var Bt;
                  const tt = rt.at(-1);
                  kt || "word" !== (null === tt || void 0 === tt ? void 0 : tt.kind) || Xt.test(St) || /[\p{L}\p{N}]/u.test(St) ? (kt || rt.push({
                    kind: "space",
                    text: "\u200b"
                  }), rt.push({
                    kind: "word",
                    text: St,
                    delayMs: 0
                  }), kt = !1) : tt.text += St
                }
              } else rt.push({
                kind: "icon",
                text: kt.icon,
                delayMs: 0
              });
          return rt
        }(tt),
        wt = [];
      let ct = [];
      for (const kt of Zt) "space" !== kt.kind && (ct.push(kt), it.test(kt.text) && (wt.push(ct), ct = []));
      wt.push(ct);
      const bt = [];
      let mt = 0;
      for (const kt of wt) {
        var yt, Ft;
        const tt = null !== (yt = null === (Ft = kt.at(-1)) || void 0 === Ft ? void 0 : Ft.text) && void 0 !== yt ? yt : "",
          rt = Wt.test(tt),
          Bt = ft.test(tt),
          St = kt.map((tt => "word" === tt.kind ? Ot(tt.text) : 1)),
          Zt = St.findLastIndex((tt => tt > 0));
        for (const [Wt, ft] of kt.entries()) {
          const tt = "word" === ft.kind,
            kt = St[Wt];
          ft.delayMs = mt;
          for (let St = 0; Ut && St < kt; St++) {
            const {
              intonation: Nt
            } = Ut;
            let gt = Zt > 0 ? -Nt.declineSemitones * (Wt / Zt) : 0;
            gt += ht(`${jt(ft.text)}|${St}`) * Nt.variationSemitones;
            const it = Math.min(1, Nt.variationSemitones);
            let Kt = Ut.glideSemitones,
              Xt = 1;
            Bt && (gt += Nt.exclaimLiftSemitones, Xt *= Lt), rt && Wt === Zt && (gt += Nt.questionRiseSemitones * (kt > 1 ? .5 + .5 * St / (kt - 1) : 1), St === kt - 1 && (Kt = Math.abs(Kt) + Nt.questionRiseSemitones / 2)), tt && Pt(ft.text) && (gt += Dt * it, Xt *= Yt), kt > 1 && 0 === St && (gt += xt * it, Xt *= dt), bt.push({
              atMs: mt + St * Mt,
              semitones: gt,
              glideSemitones: Kt,
              durationMs: St < kt - 1 ? Math.min(Ut.durationMs, Mt * nt) : Ut.durationMs,
              level: Xt
            })
          }
          mt += kt * Mt + (it.test(ft.text) ? gt : Kt.test(ft.text) ? Nt : 0)
        }
      }
      return {
        pieces: Zt.map((tt => "space" === tt.kind ? tt : "icon" === tt.kind ? {
          kind: "icon",
          icon: tt.text,
          delayMs: tt.delayMs
        } : {
          kind: "word",
          text: tt.text,
          delayMs: tt.delayMs
        })),
        blips: bt
      }
    }
    var bt = Bt(1452),
      mt = Bt(1503),
      yt = Bt(2579);

    function Ft(tt) {
      if ("string" === typeof tt) return tt;
      const rt = mt.d.get().getCurrentLanguageCode();
      return (0, bt.r)(rt, tt.translationKey, (0, bt.n)(tt.params, yt.c.shown))
    }

    function pt(tt) {
      const rt = void 0 === tt.voice ? null : (0, kt.q)(tt.voice),
        Bt = rt && (0, kt.m)(rt);
      return {
        plan: ct(Ft(tt.line), Bt),
        synth: Bt
      }
    }

    function st(tt) {
      const rt = [];
      let Bt = [];
      for (const [St, Nt] of tt.entries()) {
        var kt;
        "space" === Nt.kind && (" " !== Nt.text || "icon" !== (null === (kt = tt[St + 1]) || void 0 === kt ? void 0 : kt.kind)) ? (Bt.length > 0 && rt.push(Bt), rt.push([Nt]), Bt = []) : Bt.push(Nt)
      }
      return Bt.length > 0 && rt.push(Bt), rt
    }
  },
  65144: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Zr
    });
    var kt = Bt(44211),
      St = Bt(3846),
      Nt = Bt(10081),
      gt = Bt(9997);
    const Lt = Nt.n.map((tt => {
        const rt = (0, Nt.j)(tt.source, tt.reach).map((tt => gt.k[tt].id)),
          Bt = "water" === tt.family;
        return Object.freeze({
          name: tt.kind,
          family: tt.family,
          reach: tt.reach,
          stepTicks: Bt ? 5 : 10,
          slopeDistance: Bt ? 4 : 2,
          sourceId: gt.k[tt.source].id,
          fallingId: gt.k[(0, Nt.i)(tt.source)].id,
          flowingIds: Object.freeze(rt),
          makesSources: "placedWater" === tt.kind,
          stillId: gt.k[tt.still].id
        })
      })),
      Yt = new Map;
    for (const Xr of Lt) Yt.set(Xr.sourceId, Object.freeze({
      kind: Xr,
      state: "source",
      distance: 0
    })), Yt.set(Xr.fallingId, Object.freeze({
      kind: Xr,
      state: "falling",
      distance: 0
    })), Xr.flowingIds.forEach(((tt, rt) => {
      Yt.set(tt, Object.freeze({
        kind: Xr,
        state: "flowing",
        distance: rt + 1
      }))
    }));
    const Dt = new Uint8Array(65536);
    for (const [Xr, Qr] of Yt) Dt[Xr] = "source" === Qr.state ? 1 : 2;
    const dt = new Map;
    for (const Xr of Lt) dt.set(Xr.stillId, Xr.family);
    gt.k.Obsidian.id, gt.k["Messy Stone"].id;

    function xt(tt, rt) {
      return rt && "water" === tt ? 2 : 0
    }

    function nt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ut() + 1,
        rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nt.g,
        Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Nt.d;
      const kt = new Uint8Array(tt);
      for (const Nt of Lt) {
        const gt = ("water" === Nt.family ? 1 : 2) << 4,
          Lt = rt && "water" === Nt.family ? 128 : 0,
          Dt = gt | Lt | xt(Nt.family, rt);
        for (const rt of [Nt.stillId, Nt.sourceId]) rt < tt && (kt[rt] = Dt);
        for (const rt of [Nt.fallingId, ...Nt.flowingIds]) rt < tt && (kt[rt] = Bt ? gt | Lt | 64 | ("flowing" !== (St = Yt.get(rt)).state ? 0 : 2 + Math.round(12 * St.distance / St.kind.reach)) : Dt)
      }
      var St;
      return kt
    }

    function Ut() {
      let tt = 0;
      for (const rt of Lt) tt = Math.max(tt, rt.stillId, rt.sourceId, rt.fallingId, ...rt.flowingIds);
      return tt
    }
    var Mt = Bt(65131),
      it = Bt(45329);
    class Wt {
      constructor() {
        this.bounds = new Int32Array(6 * it.i), this.next = new Float64Array(4 * it.i), this.sent = new Float64Array(4 * it.i), this.QV = 0, this.midX = 0, this.midY = 0, this.midZ = 0
      }
      Gx(tt, rt, Bt, kt, St) {
        this.midX = tt + kt / 2, this.midY = rt + St / 2, this.midZ = Bt + kt / 2;
        const Nt = this.bounds;
        for (let gt = 0; gt < Nt.length; gt += 6) Nt[gt] = Nt[gt + 1] = Nt[gt + 2] = 2147483647, Nt[gt + 3] = Nt[gt + 4] = Nt[gt + 5] = -2147483648
      }
      add(tt, rt, Bt, kt) {
        const St = (tt >= this.midX ? 1 : 0) | (Bt >= this.midY ? 2 : 0) | (kt >= this.midZ ? 4 : 0),
          Nt = this.bounds,
          gt = 6 * St;
        Nt[gt] = Math.min(Nt[gt], tt), Nt[gt + 1] = Math.min(Nt[gt + 1], rt), Nt[gt + 2] = Math.min(Nt[gt + 2], kt), Nt[gt + 3] = Math.max(Nt[gt + 3], tt), Nt[gt + 4] = Math.max(Nt[gt + 4], Bt), Nt[gt + 5] = Math.max(Nt[gt + 5], kt)
      }
      finish(tt) {
        const rt = this.bounds,
          Bt = this.next;
        Bt.fill(0);
        let kt = 0;
        for (let St = 0; St < rt.length; St += 6) {
          if (rt[St] > rt[St + 3]) continue;
          const tt = rt[St + 3] + 1 - rt[St],
            Nt = rt[St + 4] + 1 - rt[St + 1],
            gt = rt[St + 5] + 1 - rt[St + 2],
            Lt = 4 * kt;
          Bt[Lt] = rt[St] + tt / 2, Bt[Lt + 1] = rt[St + 1] + Nt / 2, Bt[Lt + 2] = rt[St + 2] + gt / 2, Bt[Lt + 3] = Math.sqrt(tt * tt + Nt * Nt + gt * gt) / 2 + 8, kt++
        }
        this.send(tt, kt)
      }
      clear(tt) {
        this.next.fill(0), this.send(tt, 0)
      }
      send(tt, rt) {
        const {
          next: Bt,
          sent: kt
        } = this;
        let St = rt === this.QV;
        for (let Nt = 0; St && Nt < Bt.length; Nt++) St = Bt[Nt] === kt[Nt];
        St || (kt.set(Bt), this.QV = rt, tt.setLavaLights(kt, rt))
      }
    }
    var ft = Bt(65147);
    const Kt = 16,
      Zt = Math.sqrt(16 / 24),
      Xt = .05,
      Qt = [
        [240, 110, 32],
        [232, 98, 26]
      ],
      wt = {
        power: [0, 0],
        lift: 0,
        spread: 0,
        count: 1,
        blendMode: St.b.Standard,
        soft: !1
      },
      ht = {
        colours: Qt,
        alpha: 1,
        size: [.08, .09],
        life: [2, 2],
        ...wt,
        hold: .95
      },
      Ot = {
        ...ht,
        life: [Zt, Zt],
        lift: -24,
        hold: .7
      };

    function jt(tt) {
      return Math.sqrt(2 * (tt / 4 - Xt) / 24)
    }

    function Pt(tt) {
      const rt = gt.k[tt];
      return 0 !== tt && !rt.model && !rt.Mn && !rt.transTex
    }
    const ct = [(0, Mt.j)(0, ...Qt), (0, Mt.j)(.35, [228, 92, 24], [220, 84, 22]), (0, Mt.j)(.85, [206, 70, 18], [198, 64, 16]), (0, Mt.j)(1, [196, 62, 16], [188, 56, 14])],
      bt = {
        ...wt,
        ramp: ct,
        size: [.09, .12],
        life: [.8, 1.4],
        shrinkFrom: .82
      },
      mt = [0, 0, 0];
    var yt = function(tt) {
      return tt[tt.Free = 0] = "Free", tt[tt.Hanging = 1] = "Hanging", tt[tt.Falling = 2] = "Falling", tt
    }(yt || {});

    function Ft() {
      return {
        xs: new Int32Array(Kt),
        ys: new Int32Array(Kt),
        zs: new Int32Array(Kt),
        ceilings: new Uint16Array(Kt)
      }
    }
    class pt {
      constructor(tt, rt) {
        this.lava = tt, this.fluidColumn = rt, this.hang = new Mt.i(ht, 4, mt), this.land = new Mt.i(bt, 4, mt), this.falls = Array.from({
          length: 33
        }, ((tt, rt) => new Mt.i(function(tt) {
          if (0 === tt) return Ot;
          const rt = jt(tt) + .05;
          return {
            ...Ot,
            life: [rt, rt],
            hold: .9
          }
        }(rt), 4, mt))), this.live = Ft(), this.count = 0, this.next = Ft(), this.seen = 0, this.budget = 0, this.drips = Array.from({
          length: 4
        }, (() => ({
          phase: yt.Free,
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
      consider(tt, rt, Bt, kt) {
        let St = Bt;
        for (; St > Bt - 2 + 1 && this.lava[tt.getBlockId(rt, St - 1, kt)];) St--;
        const Nt = St - 1,
          gt = tt.getBlockId(rt, Nt, kt);
        if (!(0, ft.i)(gt) || !this.dripsUnder(tt, rt, Nt, kt)) return;
        this.seen++;
        const Lt = this.seen <= Kt ? this.seen - 1 : Math.floor(Math.random() * this.seen);
        if (Lt < Kt) {
          const tt = this.next;
          tt.xs[Lt] = rt, tt.ys[Lt] = Nt, tt.zs[Lt] = kt, tt.ceilings[Lt] = gt
        }
      }
      endSweep() {
        this.count = Math.min(this.seen, Kt);
        const tt = this.next;
        this.next = this.live, this.live = tt
      }
      update(tt, rt, Bt) {
        this.active > 0 && this.step(tt, rt, Bt), 0 !== this.count ? (this.budget = Math.min(this.budget + Math.min(this.count / 20, 1) * rt, 1), this.budget >= 1 && this.active < 4 && this.start(tt, Bt) && this.budget--) : this.budget = 0
      }
      reset() {
        this.count = 0, this.budget = 0;
        for (const tt of this.drips) tt.phase = yt.Free;
        this.active = 0, this.hang.dispose(), this.land.dispose();
        for (const tt of this.falls) tt.dispose()
      }
      dripsUnder(tt, rt, Bt, kt) {
        return 0 === tt.getBlockId(rt, Bt - 1, kt) && tt.isBlockInLoadedChunk(rt, Bt - 1, kt)
      }
      start(tt, rt) {
        const Bt = Math.floor(Math.random() * this.count),
          kt = this.live,
          St = kt.xs[Bt],
          Nt = kt.ys[Bt],
          Lt = kt.zs[Bt];
        if (tt.getBlockId(St, Nt, Lt) !== kt.ceilings[Bt] || !this.lava[tt.getBlockId(St, Nt + 1, Lt)] || !this.dripsUnder(tt, St, Nt, Lt)) return !1;
        const Yt = this.drips.find((tt => tt.phase === yt.Free)),
          Dt = Yt.at;
        if (Dt[0] = St + .5 + .35 * (2 * Math.random() - 1), Dt[1] = Nt - Xt, Dt[2] = Lt + .5 + .35 * (2 * Math.random() - 1), !this.hang.emit(tt, Dt, rt)) return !1;
        Yt.phase = yt.Hanging, Yt.timer = 2, Yt.drop = 0, Yt.speck = !1;
        let dt = 0;
        for (let xt = Nt - 2; xt > Nt - 1 - 8; xt--) {
          const rt = tt.getBlockId(St, xt, Lt);
          if (0 !== rt) {
            if (gt.k[rt].Mn) {
              const Bt = !Pt(dt) && rt < this.fluidColumn.length && tt.drawsLoweredFluidTops() ? 15 & this.fluidColumn[rt] : 0;
              Yt.drop = Math.ceil((16 * (Nt - xt - 1) + Bt) / 4);
              break
            }
            if (tt.isSolidToPlayerBlockId(rt)) {
              Yt.speck = (0, ft.i)(rt), Yt.drop = 4 * (Nt - xt - (Yt.speck ? 1 : 0));
              break
            }
            dt = rt
          } else dt = rt
        }
        return this.active++, !0
      }
      step(tt, rt, Bt) {
        for (const kt of this.drips) {
          if (kt.phase === yt.Free) continue;
          if (kt.timer -= rt, kt.timer > 0) continue;
          if (kt.phase === yt.Hanging) {
            this.falls[kt.drop].emit(tt, kt.at, Bt) && (kt.phase = yt.Falling, kt.timer = kt.drop ? jt(kt.drop) + .05 : Zt);
            continue
          }
          const St = this.at;
          St[0] = kt.at[0], St[1] = kt.at[1] + Xt - kt.drop / 4 + .03, St[2] = kt.at[2], kt.speck && !this.land.emit(tt, St, Bt) || (kt.phase = yt.Free, this.active--)
        }
      }
    }
    class st {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        this.marginMs = tt, this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
      get isIn() {
        return this.in
      }
      update(tt, rt, Bt) {
        if (tt === this.in) return !1;
        if (this.in = tt, tt) {
          const tt = Bt - this.outSinceMs;
          return this.fresh = Number.isNaN(tt) || tt >= 1e3 - this.marginMs, this.inSinceMs = Bt, !1
        }
        const kt = Bt - this.inSinceMs;
        this.outSinceMs = Bt;
        const St = this.marginMs;
        return rt && kt >= 250 - St && (this.fresh || kt >= 1500 - St)
      }
      reset() {
        this.in = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.fresh = !1
      }
    }
    class Ct {
      constructor() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
      get isIn() {
        return this.held
      }
      get busy() {
        return this.held || this.inSinceMs !== 1 / 0
      }
      update(tt, rt, Bt) {
        return tt ? (this.outSinceMs = -1 / 0, this.redip && Bt - this.dryFromMs >= 1e3 && (this.redip = !1), this.dryFromMs = 1 / 0, !this.held && (this.inSinceMs === 1 / 0 && (this.inSinceMs = Bt), Bt - this.inSinceMs >= (this.redip ? 1e3 : 200) && (this.held = !0, this.redip = !1, !0))) : (this.inSinceMs = 1 / 0, this.held ? (this.outSinceMs === -1 / 0 && (this.outSinceMs = Bt), Bt - this.outSinceMs >= (rt ? 1e3 : 150) && (this.held = !1, !0)) : (this.dryFromMs === 1 / 0 && (this.dryFromMs = Bt), !1))
      }
      lift(tt) {
        this.reset(), this.redip = !0, this.dryFromMs = tt
      }
      reset() {
        this.held = !1, this.inSinceMs = 1 / 0, this.outSinceMs = -1 / 0, this.redip = !1, this.dryFromMs = 1 / 0
      }
    }
    class Vt {
      constructor(tt, rt) {
        this.localPlayerId = tt, this.lava = rt, this.hold = new Ct, this.surface = new st(100)
      }
      get isInside() {
        return this.hold.isIn
      }
      get busy() {
        return this.hold.busy
      }
      update(tt, rt) {
        const Bt = this.inLava(tt);
        if (this.surface.update(Bt, !0, rt) && this.hold.isIn) return this.hold.lift(rt), tt.setLavaMuffle(!1), !0;
        const kt = !Bt && this.hold.isIn && tt.isAlive(this.localPlayerId) && this.bodyInLava(tt);
        return !!this.hold.update(Bt, kt, rt) && (tt.setLavaMuffle(this.hold.isIn), !0)
      }
      reset(tt) {
        this.hold.isIn && tt.setLavaMuffle(!1), this.hold.reset(), this.surface.reset()
      }
      inLava(tt) {
        const rt = tt.getCameraPosition(),
          Bt = Math.floor(rt[0]),
          kt = Math.floor(rt[1]),
          St = Math.floor(rt[2]);
        return !!(Number.isFinite(Bt) && Number.isFinite(kt) && Number.isFinite(St)) && (0 !== this.lava[tt.getBlockId(Bt, kt, St)] && tt.isAlive(this.localPlayerId))
      }
      bodyInLava(tt) {
        const rt = tt.getPositionView(this.localPlayerId);
        if (!rt) return !1;
        const Bt = Math.floor(rt[0]),
          kt = Math.floor(rt[1]),
          St = Math.floor(rt[2]);
        return 0 !== this.lava[tt.getBlockId(Bt, kt, St)] || 0 !== this.lava[tt.getBlockId(Bt, kt + 1, St)]
      }
    }
    var Tt = Bt(931),
      ut = Bt(13672),
      Jt = Bt(19);
    const At = [.5, .75],
      qt = [.9, 1.1],
      zt = Tt.h.gM * Tt.h.playerEyeToHeightRatio;
    class lt {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : et;
        this.localPlayerId = tt, this.ambientLoops = rt, this.loops = [null, null], this.levels = [0, 0], this.volumeWatch = null, this.adWatch = null, this.placed = [
          [0, 0, 0],
          [0, 0, 0]
        ], this.ear = [0, 0, 0], this.upStretch = 1, this.downStretch = 1, this.nearest = [0, 0, 0], this.nearestSq = 1 / 0, this.nearestCell = [0, 0, 0], this.nearestId = 0, this.firstCell = [0, 0, 0], this.firstId = 0, this.secondCell = [0, 0, 0], this.secondId = 0, this.second = [0, 0, 0], this.popAt = [0, 0, 0], this.popSettings = {
          ut: this.popAt,
          maxHearDist: 6,
          refDistance: 2
        }, this.loopsOn = !0, this.relevel = () => {
          var tt, rt;
          null === (tt = this.loops[0]) || void 0 === tt || tt.setRelativeVolume(this.levels[0]), null === (rt = this.loops[1]) || void 0 === rt || rt.setRelativeVolume(this.levels[1])
        }
      }
      beginSweep(tt, rt, Bt) {
        It(this.ear, tt[0], tt[1] + zt, tt[2]), this.downStretch = Math.max(1, 9 / Math.max(this.ear[1] - rt, .001)), this.upStretch = Math.max(1, 9 / Math.max(Bt + 2 - this.ear[1], .001)), this.nearestSq = 1 / 0, this.loopsOn = this.ambientLoops()
      }
      offer(tt, rt, Bt, kt) {
        if (!this.loopsOn) return;
        const St = this.earSq(tt + .5, rt + 1, Bt + .5);
        St < this.nearestSq && (this.nearestSq = St, It(this.nearest, tt + .5, rt + 1, Bt + .5), It(this.nearestCell, tt, rt, Bt), this.nearestId = kt)
      }
      endSweep(tt, rt, Bt, kt) {
        const St = this.nearestSq < 81;
        this.loopsOn && (St || kt) ? (St || (It(this.nearest, this.ear[0], this.ear[1] - zt, this.ear[2]), this.nearestId = -1), this.loops[1] && Ht(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[1]) < Ht(this.nearest[0], this.nearest[1], this.nearest[2], this.placed[0]) && (this.loops.reverse(), this.placed.reverse(), this.levels.reverse(), vt(this.secondCell, this.firstCell), this.secondId = this.firstId, vt(this.second, this.placed[1])), this.place(tt, 0, this.nearest, kt ? .6 : 0), vt(this.firstCell, this.nearestCell), this.firstId = this.nearestId, this.pickSecond(tt, rt, Bt) ? this.place(tt, 1, this.second) : this.stopLoop(1)) : this.stop()
      }
      pop(tt, rt) {
        var Bt;
        if (Ht(rt[0], rt[1], rt[2], this.ear) > 36) return;
        const kt = (0, ut.g)("lavaPop");
        kt && (vt(this.popAt, rt), null === (Bt = tt.playSound(this.localPlayerId, kt, Gt(At), Gt(qt), this.popSettings)) || void 0 === Bt || Bt.setPannerAttr(ot))
      }
      loopAt(tt) {
        return this.loops[tt] ? this.placed[tt] : null
      }
      stop() {
        this.stopLoop(0), this.stopLoop(1), this.volumeWatch && (Jt.g.unsubscribe(this.volumeWatch), this.volumeWatch = null), this.adWatch && (Jt.g.unsubscribe(this.adWatch), this.adWatch = null)
      }
      pickSecond(tt, rt, Bt) {
        let {
          xs: kt,
          ys: St,
          zs: Nt,
          blockIds: gt
        } = rt, Lt = -1, Yt = 81;
        for (let it = 0; it < Bt; it++) {
          const tt = kt[it] + .5,
            rt = St[it] + 1,
            Bt = Nt[it] + .5;
          if (Ht(tt, rt, Bt, this.nearest) < 25) continue;
          const gt = this.earSq(tt, rt, Bt);
          gt < Yt && (Yt = gt, Lt = it)
        }
        const [Dt, dt, xt] = this.secondCell, [nt, Ut, Mt] = this.second;
        return !!(this.loops[1] && tt.getBlockId(Dt, dt, xt) === this.secondId && 0 === tt.getBlockId(Dt, dt + 1, xt) && Ht(nt, Ut, Mt, this.nearest) >= 25 && Math.sqrt(this.earSq(nt, Ut, Mt)) < Math.min(9, Math.sqrt(Yt) + 2)) || !(Lt < 0) && (It(this.secondCell, kt[Lt], St[Lt], Nt[Lt]), this.secondId = gt[Lt], It(this.second, kt[Lt] + .5, St[Lt] + 1, Nt[Lt] + .5), !0)
      }
      place(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        const St = Math.sqrt(this.earSq(Bt[0], Bt[1], Bt[2])),
          Nt = Math.max(0, Math.min(1, (9 - St) / 5)),
          gt = Math.sqrt(Ht(Bt[0], Bt[1] + zt, Bt[2], this.ear)),
          Lt = Math.max(kt, .6 * Nt * Math.min(1, 4 / gt));
        vt(this.placed[rt], Bt);
        const Yt = this.loops[rt];
        Yt ? Math.abs(Lt - this.levels[rt]) > .002 && (this.levels[rt] = Lt, Yt.setRelativeVolume(Lt)) : (this.levels[rt] = Lt, this.loops[rt] = tt.playSound(this.localPlayerId, "lavaNear", Lt, 1, void 0, !0), this.volumeWatch ??= Jt.g.subscribe("appManagerUpdated|soundVolume", this.relevel), this.adWatch ??= Jt.g.subscribe("appManagerUpdated|soundOnFromAd", this.relevel))
      }
      earSq(tt, rt, Bt) {
        const kt = rt - this.ear[1];
        return (tt - this.ear[0]) ** 2 + (kt * (kt > 0 ? this.upStretch : this.downStretch)) ** 2 + (Bt - this.ear[2]) ** 2
      }
      stopLoop(tt) {
        var rt;
        null === (rt = this.loops[tt]) || void 0 === rt || rt.stop(), this.loops[tt] = null
      }
    }
    const ot = {
      panningModel: "equalpower",
      refDistance: 2
    };

    function et() {
      return !0
    }

    function Ht(tt, rt, Bt, kt) {
      return (tt - kt[0]) ** 2 + (rt - kt[1]) ** 2 + (Bt - kt[2]) ** 2
    }

    function vt(tt, rt) {
      tt[0] = rt[0], tt[1] = rt[1], tt[2] = rt[2]
    }

    function It(tt, rt, Bt, kt) {
      tt[0] = rt, tt[1] = Bt, tt[2] = kt
    }

    function Gt(tt) {
      let [rt, Bt] = tt;
      return rt + Math.random() * (Bt - rt)
    }
    const Rt = 17,
      Et = Math.ceil(4.25),
      tr = 64,
      rr = 6 - .3 * Math.SQRT2,
      Br = {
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
        blendMode: St.b.Add,
        soft: !1
      },
      kr = {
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
        blendMode: St.b.Add,
        soft: !1
      },
      Sr = {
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
        blendMode: St.b.Standard,
        soft: !1,
        texture: "pixel_puff_6"
      },
      Nr = {
        ...Sr,
        size: [.165, .3],
        life: [2.2, 3.4],
        power: [.3, .5],
        lift: .08,
        spread: .12
      },
      gr = [.45, 0, .45],
      Lr = [.04, 0, .04],
      Yr = [.08, 0, .08],
      Dr = [.35, 0, .35];

    function dr(tt, rt) {
      return Math.ceil((rt * tt.life[1] + 1) * tt.count)
    }
    const xr = dr(Br, 4),
      nr = dr(kr, .5),
      Ur = dr(Sr, .5),
      Mr = dr(Nr, .6);

    function ir(tt, rt, Bt, kt, St, Nt, gt) {
      tt.xs[rt] = Bt, tt.ys[rt] = kt, tt.zs[rt] = St, tt.blockIds[rt] = Nt, tt.surfaceYs[rt] = gt
    }

    function Wr() {
      return {
        xs: new Int32Array(tr),
        ys: new Int32Array(tr),
        zs: new Int32Array(tr),
        blockIds: new Uint16Array(tr),
        surfaceYs: new Float32Array(tr)
      }
    }
    class fr {
      constructor(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.localPlayerId = tt, this.sounds = rt, this.lava = new Uint8Array(65536), this.fluidColumn = nt(), this.embers = new Mt.i(Br, xr, gr), this.pops = new Mt.i(kr, nr, Lr), this.popSmoke = new Mt.i(Sr, Ur, Yr), this.smoke = new Mt.i(Nr, Mr, Dr), this.drips = new pt(this.lava, this.fluidColumn), this.dripping = !1, this.drawsParticles = !0, this.live = Wr(), this.count = 0, this.next = Wr(), this.seen = 0, this.nearLive = Wr(), this.nearCount = 0, this.nearNext = Wr(), this.nearSeen = 0, this.lavaNear = !1, this.lavaSeen = !1, this.eye = void 0, this.ear = [0, 0, 0], this.feetY = 0, this.band = 4, this.x0 = 0, this.y0 = 0, this.z0 = 0, this.lastSweepMs = -1 / 0, this.ids = new Uint16Array(Et * Rt), this.heights = new Int32Array(Et * Rt), this.emberBudget = 0, this.popBudget = 0, this.smokeBudget = 0, this.frame = 0, this.centre = [0, 0, 0], this.lights = new Wt;
        for (const Bt of function(tt) {
            return Lt.filter((rt => rt.family === tt)).flatMap((tt => [tt.stillId, tt.sourceId, tt.fallingId, ...tt.flowingIds]))
          }("lava")) this.lava[Bt] = 1;
        this.eye = rt ? new Vt(tt, this.lava) : null
      }
      get sourceCount() {
        return this.count
      }
      drawNoParticles() {
        this.embers.hide(), this.pops.hide(), this.popSmoke.hide(), this.drawsParticles = !1, this.drips.reset(), this.smoke.hide()
      }
      onAfterRender(tt, rt) {
        this.frame++;
        const Bt = tt.particlesEnabled();
        if (!Bt && !this.sounds) return void this.reset(tt);
        const kt = this.eye;
        kt && (this.lavaNear || kt.busy) && kt.update(tt, performance.now()) && (this.lastSweepMs = -1 / 0);
        const St = Bt && this.drawsParticles;
        if (this.dripping && !St && this.drips.reset(), this.dripping = St, this.band < 4) this.sweepBand(tt);
        else {
          const rt = performance.now();
          if (rt - this.lastSweepMs >= 500) {
            const Bt = tt.getPositionView(this.localPlayerId);
            if (!Bt) return void this.reset(tt);
            this.lastSweepMs = rt, this.startSweep(Bt), this.sweepBand(tt)
          }
        }
        const Nt = Math.min(rt, 250) / 1e3;
        this.emit(tt, Nt, Bt), St && this.drips.update(tt, Nt, this.frame)
      }
      dispose(tt) {
        this.embers.dispose(), this.pops.dispose(), this.popSmoke.dispose(), this.smoke.dispose(), this.reset(tt)
      }
      reset(tt) {
        var rt, Bt;
        this.lights.clear(tt), this.count = 0, this.nearCount = 0, this.band = 4, this.lastSweepMs = -1 / 0, this.emberBudget = 0, this.popBudget = 0, this.drips.reset(), this.smokeBudget = 0, this.lavaNear = !1, this.lavaSeen = !1, null === (rt = this.eye) || void 0 === rt || rt.reset(tt), null === (Bt = this.sounds) || void 0 === Bt || Bt.stop()
      }
      startSweep(tt) {
        var rt;
        this.x0 = Math.floor(tt[0]) - 8, this.y0 = Math.floor(tt[1]) - 5, this.z0 = Math.floor(tt[2]) - 8, this.seen = 0, this.nearSeen = 0, this.lavaSeen = !1, this.ear[0] = tt[0], this.ear[1] = tt[1] + zt, this.ear[2] = tt[2], this.feetY = tt[1], this.band = 0, this.lights.Gx(this.x0, this.y0, this.z0, Rt, 9), this.drips.beginSweep(), null === (rt = this.sounds) || void 0 === rt || rt.beginSweep(tt, this.y0, this.y0 + 5 + 3)
      }
      sweepBand(tt) {
        const {
          ids: rt,
          heights: Bt,
          next: kt,
          nearNext: St,
          ear: Nt,
          x0: gt,
          y0: Lt
        } = this, Yt = this.z0 + this.band * Et, Dt = Math.min(Yt + Et, this.z0 + Rt), dt = (Dt - Yt) * Rt;
        tt.readColumnTops(gt, Yt, gt + Rt, Dt, Lt, Lt + 9, this.lava, rt, Bt);
        const xt = tt.drawsLoweredFluidTops();
        for (let Wt = 0; Wt < dt; Wt++) {
          var nt;
          const Dt = rt[Wt];
          if (0 === Dt) continue;
          this.lavaSeen = !0;
          const dt = gt + Wt % Rt,
            Ut = Bt[Wt],
            Mt = Yt + Math.floor(Wt / Rt);
          if (this.lights.add(dt, Lt, Ut, Mt), this.dripping && this.drips.consider(tt, dt, Ut, Mt), !tt.isBlockInLoadedChunk(dt, Ut + 1, Mt) || 0 !== tt.getBlockId(dt, Ut + 1, Mt)) continue;
          null === (nt = this.sounds) || void 0 === nt || nt.offer(dt, Ut, Mt, Dt), this.seen++;
          const it = this.seen <= tr ? this.seen - 1 : Math.floor(Math.random() * this.seen),
            ft = Ut + 1 - (xt ? (15 & this.fluidColumn[Dt]) / 16 : 0);
          it < tr && ir(kt, it, dt, Ut, Mt, Dt, ft);
          const Kt = dt + .5 - Nt[0],
            Zt = Mt + .5 - Nt[2],
            Xt = Math.max(Math.abs(ft - Nt[1]), Math.abs(ft - this.feetY));
          if (Kt * Kt + Xt * Xt + Zt * Zt <= rr * rr) {
            this.nearSeen++;
            const tt = this.nearSeen <= tr ? this.nearSeen - 1 : Math.floor(Math.random() * this.nearSeen);
            tt < tr && ir(St, tt, dt, Ut, Mt, Dt, ft)
          }
        }
        var Ut, Mt, it;
        (this.band++, 4 === this.band) && (this.lights.finish(tt), this.lavaNear = this.lavaSeen, this.count = Math.min(this.seen, tr), this.next = this.live, this.live = kt, this.nearCount = Math.min(this.nearSeen, tr), this.nearNext = this.nearLive, this.nearLive = St, this.drips.endSweep(), null === (Ut = this.sounds) || void 0 === Ut || Ut.endSweep(tt, kt, this.count, null !== (Mt = null === (it = this.eye) || void 0 === it ? void 0 : it.isInside) && void 0 !== Mt && Mt))
      }
      emit(tt, rt, Bt) {
        const kt = this.count;
        if (0 === kt) return this.emberBudget = 0, this.popBudget = 0, void(this.smokeBudget = 0);
        var St;
        (this.emberBudget = Kr(this.emberBudget, kt, 3, 4, rt), this.popBudget = Kr(this.popBudget, this.nearCount, 14, .5, rt), this.smokeBudget = Kr(this.smokeBudget, kt, 6, .6, rt), Bt && this.emberBudget >= 1 && this.pickCell(tt, this.live, kt, 0) && this.embers.emit(tt, this.centre, this.frame) && this.emberBudget--, Bt && this.smokeBudget >= 1 && this.pickCell(tt, this.live, kt, 0) && this.smoke.emit(tt, this.centre, this.frame) && this.smokeBudget--, this.popBudget >= 1 && this.nearCount > 0 && this.pickCell(tt, this.nearLive, this.nearCount, .3) && (!Bt || this.pops.emit(tt, this.centre, this.frame))) && (Bt && this.popSmoke.emit(tt, this.centre, this.frame), null === (St = this.sounds) || void 0 === St || St.pop(tt, this.centre), this.popBudget--)
      }
      pickCell(tt, rt, Bt, kt) {
        const St = Math.floor(Math.random() * Bt),
          Nt = rt.xs[St],
          gt = rt.ys[St],
          Lt = rt.zs[St];
        if (tt.getBlockId(Nt, gt, Lt) !== rt.blockIds[St] || 0 !== tt.getBlockId(Nt, gt + 1, Lt)) return !1;
        const Yt = this.centre;
        return Yt[0] = Nt + .5 + kt * (2 * Math.random() - 1), Yt[1] = rt.surfaceYs[St], Yt[2] = Lt + .5 + kt * (2 * Math.random() - 1), !0
      }
    }

    function Kr(tt, rt, Bt, kt, St) {
      return Math.min(tt + Math.min(rt / Bt, kt) * St, 2)
    }

    function Zr(tt, rt) {
      let Bt;
      const St = new fr(tt, new lt(tt, rt));
      return {
        onCreate(tt) {
          Bt = tt, (0, kt.e)() && St.drawNoParticles()
        },
        onAfterRender(tt) {
          St.onAfterRender(Bt, tt)
        },
        onClose() {
          St.dispose(Bt)
        }
      }
    }
  },
  65131: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      i: () => Lt,
      j: () => St
    });
    const kt = 1 / .6;

    function St(tt, rt, Bt) {
      return {
        at: tt,
        colours: [rt, Bt],
        alpha: arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 1
      }
    }
    const Nt = {
      kind: "smokePuff"
    };

    function gt(tt) {
      const [
        [rt, Bt, kt],
        [St, Nt, gt]
      ] = tt.colours, [Lt, Yt] = "number" === typeof tt.alpha ? [tt.alpha, tt.alpha] : tt.alpha, Dt = {
        minColor: [rt, Bt, kt, Lt],
        maxColor: [St, Nt, gt, Yt]
      }, dt = [{
        timeFraction: 0,
        ...Dt
      }];
      return tt.hold && dt.push({
        timeFraction: tt.hold,
        ...Dt
      }), dt.push({
        timeFraction: 1,
        minColor: [rt, Bt, kt, 0],
        maxColor: [St, Nt, gt, 0]
      }), dt
    }
    class Lt {
      constructor(tt, rt, Bt) {
        this.style = tt, this.capacity = rt, this.half = Bt, this.particles = null, this.lastFrame = -1, this.hidden = !1, this.failedFrame = 0, this.retryFrames = 0
      }
      emit(tt, rt, Bt) {
        var kt;
        let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : this.style.count;
        if (Bt === this.lastFrame) return !1;
        if (this.lastFrame = Bt, this.hidden) return !0;
        this.particles && !this.particles.isLive() && this.dispose();
        const Nt = null !== (kt = this.particles) && void 0 !== kt ? kt : this.make(tt, rt, Bt);
        return Nt && (Nt.moveTo(rt, this.half), Nt.emit(St)), !0
      }
      make(tt, rt, Bt) {
        if (Bt - this.failedFrame < this.retryFrames && Bt >= this.failedFrame) return null;
        const St = tt.createParticles(function(tt, rt) {
          var Bt, St;
          return {
            texture: null !== (Bt = tt.texture) && void 0 !== Bt ? Bt : tt.soft ? Nt : "square_particle",
            capacity: rt,
            minLifeTime: tt.life[0] / kt,
            maxLifeTime: tt.life[1] / kt,
            minEmitPower: tt.power[0] * kt,
            maxEmitPower: tt.power[1] * kt,
            minSize: tt.size[0],
            maxSize: tt.size[1],
            emitRate: 0,
            gravity: [0, tt.lift * kt * kt, 0],
            dir1: [-tt.spread, 1, -tt.spread],
            dir2: [tt.spread, 1, tt.spread],
            colorGradients: tt.ramp ? (St = tt.ramp, St.map((tt => {
              let {
                at: rt,
                colours: [
                  [Bt, kt, St],
                  [Nt, gt, Lt]
                ],
                alpha: Yt
              } = tt;
              return {
                timeFraction: rt,
                minColor: [Bt, kt, St, Yt],
                maxColor: [Nt, gt, Lt, Yt]
              }
            }))) : gt(tt),
            blendMode: tt.blendMode,
            shrinkFrom: tt.shrinkFrom
          }
        }(this.style, this.capacity), {
          pos: rt,
          half: this.half
        });
        return St.isLive() ? (this.retryFrames = 0, this.particles = St, St) : (St.dispose(), this.failedFrame = Bt, this.retryFrames = Math.min(Math.max(1, 2 * this.retryFrames), 64), null)
      }
      hide() {
        this.hidden = !0, this.dispose()
      }
      dispose() {
        var tt;
        null === (tt = this.particles) || void 0 === tt || tt.stop(), this.particles = null, this.retryFrames = 0
      }
    }
  },
  44211: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt
    });
    var kt = Bt(969),
      St = Bt(112);
    const Nt = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function gt() {
      return "undefined" !== typeof window && (tt = (0, St.isMobile)(), rt = (0, kt.b)(), tt && null !== rt && Nt.has(rt));
      var tt, rt
    }
  },
  65147: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Yt,
      i: () => Lt
    });
    var kt = Bt(9997),
      St = Bt(10039),
      Nt = Bt(10047);
    const gt = St.q.map((tt => {
      let {
        dx: rt,
        dz: Bt
      } = tt;
      return [rt, 0, Bt]
    }));

    function Lt(tt) {
      const rt = kt.k[tt];
      return !!rt && tt !== kt.b && !rt.model && !rt.Mn && !1 !== rt.solid && !rt.AJ
    }
    class Yt {
      constructor(tt) {
        this.model = tt, this.reshapeOffsets = [...gt, [0, -1, 0]]
      }
      handles(tt) {
        const rt = kt.k[tt];
        return (null === rt || void 0 === rt ? void 0 : rt.model) === this.model && void 0 !== rt.attachedTop
      }
      affects(tt) {
        return this.handles(tt) || Lt(tt) || (0, Nt.q)(kt.k[tt])
      }
      shape(tt, rt, Bt, gt, Yt) {
        let Dt = this.handles(tt(rt, Bt + 1, gt)) ? St.j : 0;
        return St.q.forEach(((Yt, dt) => {
          let {
            dx: xt,
            dz: nt
          } = Yt;
          const Ut = tt(rt + xt, Bt, gt + nt);
          (this.handles(Ut) || Lt(Ut) || function(tt, rt) {
            const Bt = kt.k[tt];
            return (0, Nt.q)(Bt) && (0, Nt.l)(Bt.meta.rot) === (0 !== St.q[rt].dx)
          }(Ut, dt)) && (Dt |= 1 << dt)
        })), (0, kt.o)((0, St.n)(kt.k[Yt].meta.rootName, Dt))
      }
    }
  },
  8150: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St,
      g: () => kt,
      j: () => Nt,
      m: () => Yt,
      q: () => gt
    });
    const kt = ["sine", "triangle", "square", "sawtooth"],
      St = 55,
      Nt = {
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

    function gt(tt) {
      return "string" !== typeof tt ? tt : Object.hasOwn(Nt, tt) ? Nt[tt] : null
    }

    function Lt(tt, rt, Bt) {
      return Math.min(Bt, Math.max(rt, tt))
    }

    function Yt(tt) {
      const rt = Lt(tt.durationMs, 10, 500),
        Bt = Lt(tt.attackMs, 0, rt),
        {
          intonation: St
        } = tt;
      return {
        waveform: kt.includes(tt.waveform) ? tt.waveform : "sine",
        pitchHz: Lt(tt.pitchHz, 20, 4e3),
        glideSemitones: Lt(tt.glideSemitones, -24, 24),
        durationMs: rt,
        attackMs: Bt,
        releaseMs: Lt(tt.releaseMs, 0, rt - Bt),
        lowpassHz: null === tt.lowpassHz ? null : Lt(tt.lowpassHz, 20, 2e4),
        volume: Lt(tt.volume, 0, 2),
        intonation: {
          variationSemitones: Lt(St.variationSemitones, 0, 6),
          declineSemitones: Lt(St.declineSemitones, 0, 12),
          questionRiseSemitones: Lt(St.questionRiseSemitones, 0, 12),
          exclaimLiftSemitones: Lt(St.exclaimLiftSemitones, 0, 12)
        },
        syllableMs: Lt(tt.syllableMs, 25, 200)
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);