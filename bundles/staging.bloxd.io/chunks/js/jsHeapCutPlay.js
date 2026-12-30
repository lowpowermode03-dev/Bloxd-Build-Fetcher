export const id = 54;
export const ids = [54, 351];
export const modules = {
  45186: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => Rm,
      defaultPackChunkKib: () => Mm,
      sendJsHeapCutReport: () => Km,
      startJsHeapCutReport: () => sm
    });
    var dm = Um(906),
      xm = Um(1974),
      Am = Um(1984),
      Dm = Um(1976),
      Bm = Um(1673),
      Pm = Um(1762),
      Lm = Um(3166),
      Fm = Um(6530),
      hm = Um(17),
      bm = Um(42335),
      am = Um(45091),
      km = Um(45182);
    const Rm = 9e4;
    let lm, Im = !1;
    const Nm = new Map;

    function sm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      Im || (Im = !0, (0, Fm.i)() && ((0, Bm.e)("resource", (mm => {
        pm(mm.name, mm.decodedBodySize)
      })), hm.l.subscribe("gameJoined", (() => {
        clearTimeout(lm)
      })), hm.l.subscribe("gamePlayable", (() => {
        clearTimeout(lm), lm = setTimeout(Km, Rm)
      })), null !== mm && (lm = setTimeout(Km, Math.max(0, Rm - (performance.now() - mm))))))
    }

    function pm(mm, Hm) {
      const Um = mm.split("?")[0];
      var dm;
      Um.endsWith(".js") && void 0 !== Hm && Number.isFinite(Hm) && Nm.set(Um, Math.max(null !== (dm = Nm.get(Um)) && void 0 !== dm ? dm : 0, Hm))
    }

    function Mm() {
      var mm;
      if (null === (0, Lm.q)()) return 0;
      for (const dm of performance.getEntriesByType("resource")) pm(dm.name, dm.decodedBodySize);
      const Hm = (null !== (mm = (0, Lm.c)()) && void 0 !== mm ? mm : []).filter((mm => mm.endsWith(".js")));
      let Um = 0;
      for (const [dm, xm] of Nm) {
        (Hm.length > 0 ? Hm.some((mm => dm.endsWith(mm))) : dm.includes("defaultTexturePack")) && (Um += xm)
      }
      return 0 === Um ? null : Math.round(Um / 1024)
    }

    function Km() {
      const mm = (0, am.g)();
      if (null === mm || null === (0, Pm.b)().websocketUrl) return;
      const Hm = (0, xm.c)(),
        Um = (mm, Um) => {
          (0, Am.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: mm,
            durationMs: (0, Dm.e)(Um, dm.yb),
            ...Hm
          })
        },
        Bm = Mm();
      null !== Bm && Um("default_pack_chunk_kib", Bm), Um("icon_pack_kib", (0, km.iconPackKib)()), Um("footprint_estimate_mib", Math.round(mm / bm.e))
    }
  },
  39942: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Bm,
      d: () => Am,
      f: () => Dm
    });
    var dm = Um(39817);
    let xm = null;

    function Am(mm) {
      xm = null === mm ? null : {
        ...mm
      }
    }

    function Dm(mm) {
      return null === xm ? mm : {
        horizontal: Math.min(mm.horizontal, xm.horizontal),
        vertical: Math.min(mm.vertical, xm.vertical)
      }
    }

    function Bm(mm) {
      const [Hm, Um] = (0, dm.d)(mm);
      return null === xm ? [Hm, Um] : [Math.max(mm[0], Math.min(Hm, xm.horizontal)), Math.max(mm[1], Math.min(Um, xm.vertical))]
    }
  },
  42335: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      e: () => xm,
      h: () => Am
    });
    const dm = 1024,
      xm = 1024 * dm;

    function Am(mm) {
      return (mm / xm).toFixed(1)
    }
  },
  44969: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => bm,
      f: () => Bm,
      g: () => Fm,
      k: () => Dm,
      m: () => Pm,
      n: () => hm
    });
    var dm = Um(6484);
    let xm = null,
      Am = null;

    function Dm(mm, Hm) {
      return xm = mm, Am = null, Pm(Hm), () => {
        xm === mm && (xm = null, Am = null)
      }
    }

    function Bm() {
      return null === Am ? null : {
        ...Am
      }
    }

    function Pm(mm) {
      var Hm;
      null !== (Hm = xm) && void 0 !== Hm && Hm(mm) && (Am = {
        ...mm
      })
    }
    const Lm = 1;

    function Fm() {
      return function(mm, Hm) {
        return null === mm ? Hm : null === Hm ? mm : Math.min(mm, Hm)
      }("undefined" === typeof location ? null : function(mm) {
        const Hm = new URLSearchParams(mm).get("renderDistanceMax");
        if (null === Hm || !/^\d{1,2}$/.test(Hm)) return null;
        const Um = Number(Hm);
        return Um >= 1 && Um <= 64 ? Um : null
      }(location.search), (0, dm.l)() ? Lm : null)
    }

    function hm(mm, Hm) {
      return null === Hm ? mm : {
        horizontal: Math.min(mm.horizontal, Hm),
        vertical: mm.vertical
      }
    }

    function bm(mm, Hm) {
      return null === Hm ? mm : hm(null !== mm && void 0 !== mm ? mm : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, Hm)
    }
  },
  42777: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      f: () => Am,
      j: () => Dm
    });
    var dm = Um(42335);
    const xm = {
      horizontal: 2,
      vertical: 2
    };

    function Am(mm) {
      return mm()
    }

    function Dm(mm, Hm) {
      return null === Hm ? mm : {
        horizontal: Math.min(mm.horizontal, Hm.horizontal),
        vertical: Math.min(mm.vertical, Hm.vertical)
      }
    }
    class Bm {
      constructor(mm, Hm, Um, dm) {
        let Am = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = mm, this.signals = Hm, this.clock = Um, this.onCeiling = dm, this.log = Am, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = mm => this.pacing() || this.held ? new Promise(((Hm, Um) => {
          this.queue.push((() => {
            let dm;
            try {
              dm = mm()
            } catch (xm) {
              dm = Promise.reject(xm)
            }
            return dm.then(Hm, Um)
          })), this.pump()
        })) : mm(), this.ceiling = mm ? {
          ...xm
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const mm = this.reachableTarget();
        this.setCeiling(null !== mm && Pm(xm, mm) ? null : {
          ...xm
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (mm ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(mm) {
        this.target = {
          ...mm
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
          generation: mm
        } = this;
        return Hm => mm !== this.generation ? new Promise((() => {})) : this.pace(Hm)
      }
      check() {
        if (null === this.joinedAt) return;
        const mm = this.clock.now(),
          Hm = mm - this.joinedAt,
          Um = Hm >= 36e4,
          dm = Um ? !this.gcHigh() : this.calm();
        Hm >= 3e4 && this.signals.markBaseline(), mm - this.lastLogAt >= 3e4 && (this.lastLogAt = mm, this.logState(Hm)), !this.loadsReleased && Hm >= 18e4 && dm && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(Hm/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: xm
        } = this, Am = this.reachableTarget(), Dm = this.signals.sheds() > this.shedsAtJoin;
        if (Dm && null !== xm && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(Hm/1e3)} s after the join`)), null !== xm && null !== Am && !Dm && dm && Hm >= 9e4 && mm - this.lastStepAt >= 3e4) {
          var Bm;
          const dm = function(mm, Hm) {
            return mm.horizontal < Hm.horizontal ? {
              horizontal: mm.horizontal + 1,
              vertical: mm.vertical
            } : mm.vertical < Hm.vertical ? {
              horizontal: mm.horizontal,
              vertical: mm.vertical + 1
            } : null
          }(xm, Am);
          null === dm ? (this.lastStepAt = mm, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(Hm/1e3)} s after the join`)) : (Um || (null !== (Bm = this.signals.headroomBytes()) && void 0 !== Bm ? Bm : 1) > 0) && (this.lastStepAt = mm, this.rings++, this.setCeiling(Pm(dm, Am) ? null : dm), this.log(`ring ${this.rings} up: render distance [${dm.horizontal}, ${dm.vertical}] of [${Am.horizontal}, ${Am.vertical}], ${Math.round(Hm/1e3)} s after the join${Um?" (backstop)":""}`))
        }
        var Lm;
        if (this.loadsReleased && (null === this.ceiling || Dm)) return this.log(`done ${Math.round(Hm/1e3)} s after the join: rings ${this.rings}`), null === (Lm = this.stopCheck) || void 0 === Lm || Lm.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var mm;
        null === (mm = this.stopCheck) || void 0 === mm || mm.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(mm) {
        const Hm = this.signals.gc(),
          Um = this.signals.headroomBytes(),
          xm = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(mm/1e3)} s: rings ${this.rings}, ceiling ${xm}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===Hm?"-":Hm.full30s}${!0===(null===Hm||void 0===Hm?void 0:Hm.high)?" high":""}, headroom ` + (null === Um ? "-" : `${Math.round(Um/dm.e)} MiB`))
      }
      snapshot() {
        var mm, Hm;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (mm = null === (Hm = this.ceiling) || void 0 === Hm ? void 0 : Hm.horizontal) && void 0 !== mm ? mm : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const mm = this.signals.gc();
        return null === mm || mm.full30s <= 1 && !mm.high
      }
      gcHigh() {
        var mm;
        return !0 === (null === (mm = this.signals.gc()) || void 0 === mm ? void 0 : mm.high)
      }
      setCeiling(mm) {
        this.ceiling = mm, this.onCeiling(null === mm ? null : {
          ...mm
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var mm, Hm, Um;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (mm = this.stopCheck) || void 0 === mm || mm.call(this), this.stopCheck = null, null !== this.ceiling && (Hm = this.ceiling, Um = xm, Hm.horizontal === Um.horizontal && Hm.vertical === Um.vertical) || this.setCeiling({
          ...xm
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
        const mm = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!mm || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const mm = this.clock.now();
            if (this.pressureSince ??= mm, mm - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const mm = this.queue.shift();
          if (void 0 === mm) return;
          this.start(mm)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var mm;
        null === (mm = this.stopPump) || void 0 === mm || mm.call(this), this.stopPump = null
      }
      start(mm) {
        this.running++;
        const {
          generation: Hm
        } = this;
        let Um = !1,
          dm = null;
        const xm = () => {
          var mm;
          Um || (Um = !0, null === (mm = dm) || void 0 === mm || mm(), Hm === this.generation && (this.running--, this.pump()))
        };
        dm = this.clock.after(1e4, xm), mm().finally(xm)
      }
    }

    function Pm(mm, Hm) {
      return Hm.horizontal <= mm.horizontal && Hm.vertical <= mm.vertical
    }
  },
  45091: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => km,
      g: () => bm,
      k: () => hm,
      o: () => am
    });
    var dm = Um(6582),
      xm = Um(39942),
      Am = Um(6553),
      Dm = Um(44969),
      Bm = Um(42777);
    let Pm = null,
      Lm = null,
      Fm = null;

    function hm(mm) {
      Pm = mm, Lm = null
    }

    function bm() {
      var mm, Hm;
      return null !== (mm = null === (Hm = Pm) || void 0 === Hm ? void 0 : Hm.footprint()) && void 0 !== mm ? mm : null
    }

    function am() {
      var mm;
      Pm = null, Lm = null, null === (mm = Fm) || void 0 === mm || mm.sessionStopped()
    }

    function km() {
      return Fm ??= new Bm.d((0, Am.l)(), {
        gc: () => {
          const mm = (0, dm.d)();
          return null === mm ? null : {
            full30s: mm.fullGcs30s(),
            high: null !== mm.highEpisode()
          }
        },
        resetBaseline: () => {
          Lm = null
        },
        markBaseline: () => {
          Lm ??= bm()
        },
        headroomBytes: () => {
          const mm = bm();
          return null === mm || null === Lm ? null : Lm + (0, Am.k)() - mm
        },
        sheds: () => {
          var mm, Hm;
          return null !== (mm = null === (Hm = Pm) || void 0 === Hm ? void 0 : Hm.sheds()) && void 0 !== mm ? mm : 0
        },
        reachable: xm.f
      }, {
        now: () => performance.now(),
        after: (mm, Hm) => {
          const Um = setTimeout(Hm, mm);
          return () => {
            clearTimeout(Um)
          }
        }
      }, (() => {
        const mm = (0, Dm.f)();
        null !== mm && (0, Dm.m)(mm)
      }), (mm => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${mm}`)
      })), Fm
    }
  },
  45182: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      iconPackKib: () => bm,
      loadIconPack: () => Pm,
      packedBlockTexture: () => Fm,
      packedItemSprite: () => hm
    });
    let dm = null,
      xm = null,
      Am = null;
    const Dm = new Map,
      Bm = new Set;

    function Pm() {
      const mm = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Am ??= (async () => {
        const Hm = await fetch(`${Um.p}${mm}`, {
          priority: "low"
        });
        if (!Hm.ok) throw new Error(`HTTP ${Hm.status}`);
        const Am = await Hm.blob(),
          Dm = new DataView(await Am.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          Bm = JSON.parse(await Am.slice(4, 4 + Dm).text());
        let Pm = 4 + Dm;
        const Lm = mm => {
            const Hm = new Map;
            for (const [Um, dm] of mm) Hm.set(Um, {
              start: Pm,
              end: Pm + dm
            }), Pm += dm;
            return Hm
          },
          Fm = Lm(Bm.blocks),
          hm = Lm(Bm.items);
        if (Pm !== Am.size) throw new Error(`its header lists ${Pm} bytes of its ${Am.size}`);
        return dm = Am, xm = {
          blocks: Fm,
          items: hm
        }, !0
      })().catch((mm => (Am = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", mm), !1))), Am
    }

    function Lm(mm, Hm, Um) {
      if (null === Um) return null;
      const Am = `${mm}/${Hm}`;
      if (null === dm || null === xm) return Bm.add(Am), Um;
      const Pm = Dm.get(Am);
      if (void 0 !== Pm) return Pm;
      const Lm = xm[mm].get(Hm);
      if (void 0 === Lm || Bm.has(Am)) return Um;
      const Fm = URL.createObjectURL(dm.slice(Lm.start, Lm.end, "image/png"));
      return Dm.set(Am, Fm), Fm
    }

    function Fm(mm, Hm) {
      return Lm("blocks", mm, Hm)
    }

    function hm(mm, Hm) {
      return Lm("items", mm, Hm)
    }

    function bm() {
      return null === dm ? 0 : Math.round(dm.size / 1024)
    }
  },
  39817: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(911);

    function xm(mm) {
      return [Math.max(dm.h.maxChunkHorizAddDistance, mm[0]), Math.max(dm.h.maxChunkVertAddDistance, mm[1])]
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);