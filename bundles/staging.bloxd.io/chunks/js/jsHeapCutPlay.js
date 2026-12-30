export const id = 54;
export const ids = [54, 353];
export const modules = {
  44797: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => Vm,
      defaultPackChunkKib: () => Am,
      sendJsHeapCutReport: () => Zm,
      startJsHeapCutReport: () => tm
    });
    var am = Qm(896),
      Xm = Qm(1977),
      Om = Qm(1989),
      nm = Qm(1985),
      gm = Qm(1680),
      Ym = Qm(1747),
      cm = Qm(3132),
      Km = Qm(6610),
      ym = Qm(23),
      em = Qm(41929),
      Fm = Qm(44718),
      bm = Qm(44795);
    const Vm = 9e4;
    let Dm, um = !1;
    const Pm = new Map;

    function tm() {
      let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      um || (um = !0, (0, Km.h)() && ((0, gm.d)("resource", (mm => {
        Jm(mm.name, mm.decodedBodySize)
      })), ym.k.subscribe("gameJoined", (() => {
        clearTimeout(Dm)
      })), ym.k.subscribe("gamePlayable", (() => {
        clearTimeout(Dm), Dm = setTimeout(Zm, Vm)
      })), null !== mm && (Dm = setTimeout(Zm, Math.max(0, Vm - (performance.now() - mm))))))
    }

    function Jm(mm, xm) {
      const Qm = mm.split("?")[0];
      var am;
      Qm.endsWith(".js") && void 0 !== xm && Number.isFinite(xm) && Pm.set(Qm, Math.max(null !== (am = Pm.get(Qm)) && void 0 !== am ? am : 0, xm))
    }

    function Am() {
      var mm;
      if (null === (0, cm.o)()) return 0;
      for (const am of performance.getEntriesByType("resource")) Jm(am.name, am.decodedBodySize);
      const xm = (null !== (mm = (0, cm.c)()) && void 0 !== mm ? mm : []).filter((mm => mm.endsWith(".js")));
      let Qm = 0;
      for (const [am, Xm] of Pm) {
        (xm.length > 0 ? xm.some((mm => am.endsWith(mm))) : am.includes("defaultTexturePack")) && (Qm += Xm)
      }
      return 0 === Qm ? null : Math.round(Qm / 1024)
    }

    function Zm() {
      const mm = (0, Fm.h)();
      if (null === mm || null === (0, Ym.e)().websocketUrl) return;
      const xm = (0, Xm.b)(),
        Qm = (mm, Qm) => {
          (0, Om.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: mm,
            durationMs: (0, nm.e)(Qm, am.Db),
            ...xm
          })
        },
        gm = Am();
      null !== gm && Qm("default_pack_chunk_kib", gm), Qm("icon_pack_kib", (0, bm.iconPackKib)()), Qm("footprint_estimate_mib", Math.round(mm / em.h))
    }
  },
  39648: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      g: () => Om,
      i: () => nm
    });
    var am = Qm(39530);
    let Xm = null;

    function Om(mm) {
      Xm = null === mm ? null : {
        ...mm
      }
    }

    function nm(mm) {
      return null === Xm ? mm : {
        horizontal: Math.min(mm.horizontal, Xm.horizontal),
        vertical: Math.min(mm.vertical, Xm.vertical)
      }
    }

    function gm(mm) {
      const [xm, Qm] = (0, am.b)(mm);
      return null === Xm ? [xm, Qm] : [Math.max(mm[0], Math.min(xm, Xm.horizontal)), Math.max(mm[1], Math.min(Qm, Xm.vertical))]
    }
  },
  41929: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      h: () => Xm,
      l: () => Om
    });
    const am = 1024,
      Xm = 1024 * am;

    function Om(mm) {
      return (mm / Xm).toFixed(1)
    }
  },
  44594: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => em,
      c: () => gm,
      g: () => Km,
      h: () => nm,
      i: () => Ym,
      m: () => ym
    });
    var am = Qm(6571);
    let Xm = null,
      Om = null;

    function nm(mm, xm) {
      return Xm = mm, Om = null, Ym(xm), () => {
        Xm === mm && (Xm = null, Om = null)
      }
    }

    function gm() {
      return null === Om ? null : {
        ...Om
      }
    }

    function Ym(mm) {
      var xm;
      null !== (xm = Xm) && void 0 !== xm && xm(mm) && (Om = {
        ...mm
      })
    }
    const cm = 1;

    function Km() {
      return function(mm, xm) {
        return null === mm ? xm : null === xm ? mm : Math.min(mm, xm)
      }("undefined" === typeof location ? null : function(mm) {
        const xm = new URLSearchParams(mm).get("renderDistanceMax");
        if (null === xm || !/^\d{1,2}$/.test(xm)) return null;
        const Qm = Number(xm);
        return Qm >= 1 && Qm <= 64 ? Qm : null
      }(location.search), (0, am.l)() ? cm : null)
    }

    function ym(mm, xm) {
      return null === xm ? mm : {
        horizontal: Math.min(mm.horizontal, xm),
        vertical: mm.vertical
      }
    }

    function em(mm, xm) {
      return null === xm ? mm : ym(null !== mm && void 0 !== mm ? mm : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, xm)
    }
  },
  42357: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      c: () => Om,
      f: () => nm
    });
    var am = Qm(41929);
    const Xm = {
      horizontal: 2,
      vertical: 2
    };

    function Om(mm) {
      return mm()
    }

    function nm(mm, xm) {
      return null === xm ? mm : {
        horizontal: Math.min(mm.horizontal, xm.horizontal),
        vertical: Math.min(mm.vertical, xm.vertical)
      }
    }
    class gm {
      constructor(mm, xm, Qm, am) {
        let Om = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = mm, this.signals = xm, this.clock = Qm, this.onCeiling = am, this.log = Om, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = mm => this.pacing() || this.held ? new Promise(((xm, Qm) => {
          this.queue.push((() => {
            let am;
            try {
              am = mm()
            } catch (Xm) {
              am = Promise.reject(Xm)
            }
            return am.then(xm, Qm)
          })), this.pump()
        })) : mm(), this.ceiling = mm ? {
          ...Xm
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const mm = this.reachableTarget();
        this.setCeiling(null !== mm && Ym(Xm, mm) ? null : {
          ...Xm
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
        return xm => mm !== this.generation ? new Promise((() => {})) : this.pace(xm)
      }
      check() {
        if (null === this.joinedAt) return;
        const mm = this.clock.now(),
          xm = mm - this.joinedAt,
          Qm = xm >= 36e4,
          am = Qm ? !this.gcHigh() : this.calm();
        xm >= 3e4 && this.signals.markBaseline(), mm - this.lastLogAt >= 3e4 && (this.lastLogAt = mm, this.logState(xm)), !this.loadsReleased && xm >= 18e4 && am && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(xm/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Xm
        } = this, Om = this.reachableTarget(), nm = this.signals.sheds() > this.shedsAtJoin;
        if (nm && null !== Xm && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(xm/1e3)} s after the join`)), null !== Xm && null !== Om && !nm && am && xm >= 9e4 && mm - this.lastStepAt >= 3e4) {
          var gm;
          const am = function(mm, xm) {
            return mm.horizontal < xm.horizontal ? {
              horizontal: mm.horizontal + 1,
              vertical: mm.vertical
            } : mm.vertical < xm.vertical ? {
              horizontal: mm.horizontal,
              vertical: mm.vertical + 1
            } : null
          }(Xm, Om);
          null === am ? (this.lastStepAt = mm, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(xm/1e3)} s after the join`)) : (Qm || (null !== (gm = this.signals.headroomBytes()) && void 0 !== gm ? gm : 1) > 0) && (this.lastStepAt = mm, this.rings++, this.setCeiling(Ym(am, Om) ? null : am), this.log(`ring ${this.rings} up: render distance [${am.horizontal}, ${am.vertical}] of [${Om.horizontal}, ${Om.vertical}], ${Math.round(xm/1e3)} s after the join${Qm?" (backstop)":""}`))
        }
        var cm;
        if (this.loadsReleased && (null === this.ceiling || nm)) return this.log(`done ${Math.round(xm/1e3)} s after the join: rings ${this.rings}`), null === (cm = this.stopCheck) || void 0 === cm || cm.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var mm;
        null === (mm = this.stopCheck) || void 0 === mm || mm.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(mm) {
        const xm = this.signals.gc(),
          Qm = this.signals.headroomBytes(),
          Xm = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(mm/1e3)} s: rings ${this.rings}, ceiling ${Xm}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===xm?"-":xm.full30s}${!0===(null===xm||void 0===xm?void 0:xm.high)?" high":""}, headroom ` + (null === Qm ? "-" : `${Math.round(Qm/am.h)} MiB`))
      }
      snapshot() {
        var mm, xm;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (mm = null === (xm = this.ceiling) || void 0 === xm ? void 0 : xm.horizontal) && void 0 !== mm ? mm : -1,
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
        var mm, xm, Qm;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (mm = this.stopCheck) || void 0 === mm || mm.call(this), this.stopCheck = null, null !== this.ceiling && (xm = this.ceiling, Qm = Xm, xm.horizontal === Qm.horizontal && xm.vertical === Qm.vertical) || this.setCeiling({
          ...Xm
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
          generation: xm
        } = this;
        let Qm = !1,
          am = null;
        const Xm = () => {
          var mm;
          Qm || (Qm = !0, null === (mm = am) || void 0 === mm || mm(), xm === this.generation && (this.running--, this.pump()))
        };
        am = this.clock.after(1e4, Xm), mm().finally(Xm)
      }
    }

    function Ym(mm, xm) {
      return xm.horizontal <= mm.horizontal && xm.vertical <= mm.vertical
    }
  },
  44718: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => bm,
      h: () => em,
      l: () => ym,
      o: () => Fm
    });
    var am = Qm(6650),
      Xm = Qm(39648),
      Om = Qm(6628),
      nm = Qm(44594),
      gm = Qm(42357);
    let Ym = null,
      cm = null,
      Km = null;

    function ym(mm) {
      Ym = mm, cm = null
    }

    function em() {
      var mm, xm;
      return null !== (mm = null === (xm = Ym) || void 0 === xm ? void 0 : xm.footprint()) && void 0 !== mm ? mm : null
    }

    function Fm() {
      var mm;
      Ym = null, cm = null, null === (mm = Km) || void 0 === mm || mm.sessionStopped()
    }

    function bm() {
      return Km ??= new gm.b((0, Om.j)(), {
        gc: () => {
          const mm = (0, am.c)();
          return null === mm ? null : {
            full30s: mm.fullGcs30s(),
            high: null !== mm.highEpisode()
          }
        },
        resetBaseline: () => {
          cm = null
        },
        markBaseline: () => {
          cm ??= em()
        },
        headroomBytes: () => {
          const mm = em();
          return null === mm || null === cm ? null : cm + (0, Om.f)() - mm
        },
        sheds: () => {
          var mm, xm;
          return null !== (mm = null === (xm = Ym) || void 0 === xm ? void 0 : xm.sheds()) && void 0 !== mm ? mm : 0
        },
        reachable: Xm.i
      }, {
        now: () => performance.now(),
        after: (mm, xm) => {
          const Qm = setTimeout(xm, mm);
          return () => {
            clearTimeout(Qm)
          }
        }
      }, (() => {
        const mm = (0, nm.c)();
        null !== mm && (0, nm.i)(mm)
      }), (mm => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${mm}`)
      })), Km
    }
  },
  44795: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      iconPackKib: () => em,
      loadIconPack: () => Ym,
      packedBlockTexture: () => Km,
      packedItemSprite: () => ym
    });
    let am = null,
      Xm = null,
      Om = null;
    const nm = new Map,
      gm = new Set;

    function Ym() {
      const mm = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Om ??= (async () => {
        const xm = await fetch(`${Qm.p}${mm}`, {
          priority: "low"
        });
        if (!xm.ok) throw new Error(`HTTP ${xm.status}`);
        const Om = await xm.blob(),
          nm = new DataView(await Om.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          gm = JSON.parse(await Om.slice(4, 4 + nm).text());
        let Ym = 4 + nm;
        const cm = mm => {
            const xm = new Map;
            for (const [Qm, am] of mm) xm.set(Qm, {
              start: Ym,
              end: Ym + am
            }), Ym += am;
            return xm
          },
          Km = cm(gm.blocks),
          ym = cm(gm.items);
        if (Ym !== Om.size) throw new Error(`its header lists ${Ym} bytes of its ${Om.size}`);
        return am = Om, Xm = {
          blocks: Km,
          items: ym
        }, !0
      })().catch((mm => (Om = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", mm), !1))), Om
    }

    function cm(mm, xm, Qm) {
      if (null === Qm) return null;
      const Om = `${mm}/${xm}`;
      if (null === am || null === Xm) return gm.add(Om), Qm;
      const Ym = nm.get(Om);
      if (void 0 !== Ym) return Ym;
      const cm = Xm[mm].get(xm);
      if (void 0 === cm || gm.has(Om)) return Qm;
      const Km = URL.createObjectURL(am.slice(cm.start, cm.end, "image/png"));
      return nm.set(Om, Km), Km
    }

    function Km(mm, xm) {
      return cm("blocks", mm, xm)
    }

    function ym(mm, xm) {
      return cm("items", mm, xm)
    }

    function em() {
      return null === am ? 0 : Math.round(am.size / 1024)
    }
  },
  39530: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Xm
    });
    var am = Qm(898);

    function Xm(mm) {
      return [Math.max(am.g.maxChunkHorizAddDistance, mm[0]), Math.max(am.g.maxChunkVertAddDistance, mm[1])]
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);