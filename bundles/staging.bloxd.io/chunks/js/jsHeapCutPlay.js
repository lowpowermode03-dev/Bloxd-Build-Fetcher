export const id = 53;
export const ids = [53, 349];
export const modules = {
  44387: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => it,
      defaultPackChunkKib: () => Qt,
      sendJsHeapCutReport: () => wt,
      startJsHeapCutReport: () => Zt
    });
    var kt = Bt(928),
      St = Bt(1947),
      Nt = Bt(1957),
      gt = Bt(1951),
      Lt = Bt(1679),
      Yt = Bt(1759),
      Dt = Bt(2998),
      dt = Bt(6111),
      xt = Bt(19),
      nt = Bt(41610),
      Ut = Bt(44320),
      Mt = Bt(44378);
    const it = 9e4;
    let Wt, ft = !1;
    const Kt = new Map;

    function Zt() {
      let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      ft || (ft = !0, (0, dt.i)() && ((0, Lt.b)("resource", (tt => {
        Xt(tt.name, tt.decodedBodySize)
      })), xt.g.subscribe("gameJoined", (() => {
        clearTimeout(Wt)
      })), xt.g.subscribe("gamePlayable", (() => {
        clearTimeout(Wt), Wt = setTimeout(wt, it)
      })), null !== tt && (Wt = setTimeout(wt, Math.max(0, it - (performance.now() - tt))))))
    }

    function Xt(tt, rt) {
      const Bt = tt.split("?")[0];
      var kt;
      Bt.endsWith(".js") && void 0 !== rt && Number.isFinite(rt) && Kt.set(Bt, Math.max(null !== (kt = Kt.get(Bt)) && void 0 !== kt ? kt : 0, rt))
    }

    function Qt() {
      var tt;
      if (null === (0, Dt.r)()) return 0;
      for (const kt of performance.getEntriesByType("resource")) Xt(kt.name, kt.decodedBodySize);
      const rt = (null !== (tt = (0, Dt.e)()) && void 0 !== tt ? tt : []).filter((tt => tt.endsWith(".js")));
      let Bt = 0;
      for (const [kt, St] of Kt) {
        (rt.length > 0 ? rt.some((tt => kt.endsWith(tt))) : kt.includes("defaultTexturePack")) && (Bt += St)
      }
      return 0 === Bt ? null : Math.round(Bt / 1024)
    }

    function wt() {
      const tt = (0, Ut.g)();
      if (null === tt || null === (0, Yt.b)().websocketUrl) return;
      const rt = (0, St.d)(),
        Bt = (tt, Bt) => {
          (0, Nt.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: tt,
            durationMs: (0, gt.d)(Bt, kt.kb),
            ...rt
          })
        },
        Lt = Qt();
      null !== Lt && Bt("default_pack_chunk_kib", Lt), Bt("icon_pack_kib", (0, Mt.iconPackKib)()), Bt("footprint_estimate_mib", Math.round(tt / nt.f))
    }
  },
  39296: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt,
      f: () => Nt,
      j: () => gt
    });
    var kt = Bt(39134);
    let St = null;

    function Nt(tt) {
      St = null === tt ? null : {
        ...tt
      }
    }

    function gt(tt) {
      return null === St ? tt : {
        horizontal: Math.min(tt.horizontal, St.horizontal),
        vertical: Math.min(tt.vertical, St.vertical)
      }
    }

    function Lt(tt) {
      const [rt, Bt] = (0, kt.c)(tt);
      return null === St ? [rt, Bt] : [Math.max(tt[0], Math.min(rt, St.horizontal)), Math.max(tt[1], Math.min(Bt, St.vertical))]
    }
  },
  41610: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => kt,
      f: () => St,
      g: () => Nt
    });
    const kt = 1024,
      St = 1024 * kt;

    function Nt(tt) {
      return (tt / St).toFixed(1)
    }
  },
  44209: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => nt,
      h: () => Lt,
      k: () => dt,
      o: () => gt,
      r: () => Yt,
      u: () => xt
    });
    var kt = Bt(6079);
    let St = null,
      Nt = null;

    function gt(tt, rt) {
      return St = tt, Nt = null, Yt(rt), () => {
        St === tt && (St = null, Nt = null)
      }
    }

    function Lt() {
      return null === Nt ? null : {
        ...Nt
      }
    }

    function Yt(tt) {
      var rt;
      null !== (rt = St) && void 0 !== rt && rt(tt) && (Nt = {
        ...tt
      })
    }
    const Dt = 1;

    function dt() {
      return function(tt, rt) {
        return null === tt ? rt : null === rt ? tt : Math.min(tt, rt)
      }("undefined" === typeof location ? null : function(tt) {
        const rt = new URLSearchParams(tt).get("renderDistanceMax");
        if (null === rt || !/^\d{1,2}$/.test(rt)) return null;
        const Bt = Number(rt);
        return Bt >= 1 && Bt <= 64 ? Bt : null
      }(location.search), (0, kt.i)() ? Dt : null)
    }

    function xt(tt, rt) {
      return null === rt ? tt : {
        horizontal: Math.min(tt.horizontal, rt),
        vertical: tt.vertical
      }
    }

    function nt(tt, rt) {
      return null === rt ? tt : xt(null !== tt && void 0 !== tt ? tt : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, rt)
    }
  },
  42030: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Lt,
      f: () => Nt,
      g: () => gt
    });
    var kt = Bt(41610);
    const St = {
      horizontal: 2,
      vertical: 2
    };

    function Nt(tt) {
      return tt()
    }

    function gt(tt, rt) {
      return null === rt ? tt : {
        horizontal: Math.min(tt.horizontal, rt.horizontal),
        vertical: Math.min(tt.vertical, rt.vertical)
      }
    }
    class Lt {
      constructor(tt, rt, Bt, kt) {
        let Nt = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = tt, this.signals = rt, this.clock = Bt, this.onCeiling = kt, this.log = Nt, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = tt => this.pacing() || this.held ? new Promise(((rt, Bt) => {
          this.queue.push((() => {
            let kt;
            try {
              kt = tt()
            } catch (St) {
              kt = Promise.reject(St)
            }
            return kt.then(rt, Bt)
          })), this.pump()
        })) : tt(), this.ceiling = tt ? {
          ...St
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const tt = this.reachableTarget();
        this.setCeiling(null !== tt && Yt(St, tt) ? null : {
          ...St
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (tt ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(tt) {
        this.target = {
          ...tt
        }
      }
      distanceCeiling() {
        return null === this.ceiling ? null : {
          ...this.ceiling
        }
      }
      pacing() {
        return null !== this.joinedAt && this.viewed && !this.loadsReleased
      }
      get waiting() {
        return this.queue.length
      }
      sessionStopped() {
        this.queue.length > 0 && this.log(`${this.queue.length} waiting loads dropped: the session stopped`), this.queue.length = 0, this.held = !1, this.generation++, this.running = 0, this.draining = !1, this.pressureSince = null, this.cancelPump(), null !== this.joinedAt && this.endPacing()
      }
      sessionPace() {
        const {
          generation: tt
        } = this;
        return rt => tt !== this.generation ? new Promise((() => {})) : this.pace(rt)
      }
      check() {
        if (null === this.joinedAt) return;
        const tt = this.clock.now(),
          rt = tt - this.joinedAt,
          Bt = rt >= 36e4,
          kt = Bt ? !this.gcHigh() : this.calm();
        rt >= 3e4 && this.signals.markBaseline(), tt - this.lastLogAt >= 3e4 && (this.lastLogAt = tt, this.logState(rt)), !this.loadsReleased && rt >= 18e4 && kt && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(rt/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: St
        } = this, Nt = this.reachableTarget(), gt = this.signals.sheds() > this.shedsAtJoin;
        if (gt && null !== St && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(rt/1e3)} s after the join`)), null !== St && null !== Nt && !gt && kt && rt >= 9e4 && tt - this.lastStepAt >= 3e4) {
          var Lt;
          const kt = function(tt, rt) {
            return tt.horizontal < rt.horizontal ? {
              horizontal: tt.horizontal + 1,
              vertical: tt.vertical
            } : tt.vertical < rt.vertical ? {
              horizontal: tt.horizontal,
              vertical: tt.vertical + 1
            } : null
          }(St, Nt);
          null === kt ? (this.lastStepAt = tt, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(rt/1e3)} s after the join`)) : (Bt || (null !== (Lt = this.signals.headroomBytes()) && void 0 !== Lt ? Lt : 1) > 0) && (this.lastStepAt = tt, this.rings++, this.setCeiling(Yt(kt, Nt) ? null : kt), this.log(`ring ${this.rings} up: render distance [${kt.horizontal}, ${kt.vertical}] of [${Nt.horizontal}, ${Nt.vertical}], ${Math.round(rt/1e3)} s after the join${Bt?" (backstop)":""}`))
        }
        var Dt;
        if (this.loadsReleased && (null === this.ceiling || gt)) return this.log(`done ${Math.round(rt/1e3)} s after the join: rings ${this.rings}`), null === (Dt = this.stopCheck) || void 0 === Dt || Dt.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var tt;
        null === (tt = this.stopCheck) || void 0 === tt || tt.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(tt) {
        const rt = this.signals.gc(),
          Bt = this.signals.headroomBytes(),
          St = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(tt/1e3)} s: rings ${this.rings}, ceiling ${St}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===rt?"-":rt.full30s}${!0===(null===rt||void 0===rt?void 0:rt.high)?" high":""}, headroom ` + (null === Bt ? "-" : `${Math.round(Bt/kt.f)} MiB`))
      }
      snapshot() {
        var tt, rt;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (tt = null === (rt = this.ceiling) || void 0 === rt ? void 0 : rt.horizontal) && void 0 !== tt ? tt : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const tt = this.signals.gc();
        return null === tt || tt.full30s <= 1 && !tt.high
      }
      gcHigh() {
        var tt;
        return !0 === (null === (tt = this.signals.gc()) || void 0 === tt ? void 0 : tt.high)
      }
      setCeiling(tt) {
        this.ceiling = tt, this.onCeiling(null === tt ? null : {
          ...tt
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var tt, rt, Bt;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (tt = this.stopCheck) || void 0 === tt || tt.call(this), this.stopCheck = null, null !== this.ceiling && (rt = this.ceiling, Bt = St, rt.horizontal === Bt.horizontal && rt.vertical === Bt.vertical) || this.setCeiling({
          ...St
        })
      }
      drainBacklog() {
        this.held = !1, this.draining = this.queue.length > 0, this.pump()
      }
      reachableTarget() {
        return null === this.target ? null : this.signals.reachable(this.target)
      }
      pump() {
        if (this.cancelPump(), this.held) return;
        const tt = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!tt || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const tt = this.clock.now();
            if (this.pressureSince ??= tt, tt - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const tt = this.queue.shift();
          if (void 0 === tt) return;
          this.start(tt)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var tt;
        null === (tt = this.stopPump) || void 0 === tt || tt.call(this), this.stopPump = null
      }
      start(tt) {
        this.running++;
        const {
          generation: rt
        } = this;
        let Bt = !1,
          kt = null;
        const St = () => {
          var tt;
          Bt || (Bt = !0, null === (tt = kt) || void 0 === tt || tt(), rt === this.generation && (this.running--, this.pump()))
        };
        kt = this.clock.after(1e4, St), tt().finally(St)
      }
    }

    function Yt(tt, rt) {
      return rt.horizontal <= tt.horizontal && rt.vertical <= tt.vertical
    }
  },
  44320: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Mt,
      g: () => nt,
      h: () => xt,
      l: () => Ut
    });
    var kt = Bt(6155),
      St = Bt(39296),
      Nt = Bt(6127),
      gt = Bt(44209),
      Lt = Bt(42030);
    let Yt = null,
      Dt = null,
      dt = null;

    function xt(tt) {
      Yt = tt, Dt = null
    }

    function nt() {
      var tt, rt;
      return null !== (tt = null === (rt = Yt) || void 0 === rt ? void 0 : rt.footprint()) && void 0 !== tt ? tt : null
    }

    function Ut() {
      var tt;
      Yt = null, Dt = null, null === (tt = dt) || void 0 === tt || tt.sessionStopped()
    }

    function Mt() {
      return dt ??= new Lt.e((0, Nt.j)(), {
        gc: () => {
          const tt = (0, kt.b)();
          return null === tt ? null : {
            full30s: tt.fullGcs30s(),
            high: null !== tt.highEpisode()
          }
        },
        resetBaseline: () => {
          Dt = null
        },
        markBaseline: () => {
          Dt ??= nt()
        },
        headroomBytes: () => {
          const tt = nt();
          return null === tt || null === Dt ? null : Dt + (0, Nt.f)() - tt
        },
        sheds: () => {
          var tt, rt;
          return null !== (tt = null === (rt = Yt) || void 0 === rt ? void 0 : rt.sheds()) && void 0 !== tt ? tt : 0
        },
        reachable: St.j
      }, {
        now: () => performance.now(),
        after: (tt, rt) => {
          const Bt = setTimeout(rt, tt);
          return () => {
            clearTimeout(Bt)
          }
        }
      }, (() => {
        const tt = (0, gt.h)();
        null !== tt && (0, gt.r)(tt)
      }), (tt => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${tt}`)
      })), dt
    }
  },
  44378: (tt, rt, Bt) => {
    Bt.r(rt), Bt.d(rt, {
      iconPackKib: () => nt,
      loadIconPack: () => Yt,
      packedBlockTexture: () => dt,
      packedItemSprite: () => xt
    });
    let kt = null,
      St = null,
      Nt = null;
    const gt = new Map,
      Lt = new Set;

    function Yt() {
      const tt = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Nt ??= (async () => {
        const rt = await fetch(`${Bt.p}${tt}`, {
          priority: "low"
        });
        if (!rt.ok) throw new Error(`HTTP ${rt.status}`);
        const Nt = await rt.blob(),
          gt = new DataView(await Nt.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          Lt = JSON.parse(await Nt.slice(4, 4 + gt).text());
        let Yt = 4 + gt;
        const Dt = tt => {
            const rt = new Map;
            for (const [Bt, kt] of tt) rt.set(Bt, {
              start: Yt,
              end: Yt + kt
            }), Yt += kt;
            return rt
          },
          dt = Dt(Lt.blocks),
          xt = Dt(Lt.items);
        if (Yt !== Nt.size) throw new Error(`its header lists ${Yt} bytes of its ${Nt.size}`);
        return kt = Nt, St = {
          blocks: dt,
          items: xt
        }, !0
      })().catch((tt => (Nt = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", tt), !1))), Nt
    }

    function Dt(tt, rt, Bt) {
      if (null === Bt) return null;
      const Nt = `${tt}/${rt}`;
      if (null === kt || null === St) return Lt.add(Nt), Bt;
      const Yt = gt.get(Nt);
      if (void 0 !== Yt) return Yt;
      const Dt = St[tt].get(rt);
      if (void 0 === Dt || Lt.has(Nt)) return Bt;
      const dt = URL.createObjectURL(kt.slice(Dt.start, Dt.end, "image/png"));
      return gt.set(Nt, dt), dt
    }

    function dt(tt, rt) {
      return Dt("blocks", tt, rt)
    }

    function xt(tt, rt) {
      return Dt("items", tt, rt)
    }

    function nt() {
      return null === kt ? 0 : Math.round(kt.size / 1024)
    }
  },
  39134: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => St
    });
    var kt = Bt(931);

    function St(tt) {
      return [Math.max(kt.h.maxChunkHorizAddDistance, tt[0]), Math.max(kt.h.maxChunkVertAddDistance, tt[1])]
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);