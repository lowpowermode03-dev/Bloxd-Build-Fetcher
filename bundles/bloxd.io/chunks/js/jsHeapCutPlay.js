export const id = 53;
export const ids = [53, 349];
export const modules = {
  44329: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => Xi,
      defaultPackChunkKib: () => Oi,
      sendJsHeapCutReport: () => ti,
      startJsHeapCutReport: () => di
    });
    var ei = Ui(910),
      Ri = Ui(1978),
      Wi = Ui(1991),
      mi = Ui(1982),
      li = Ui(1686),
      Gi = Ui(1771),
      Ii = Ui(3045),
      vi = Ui(6264),
      Si = Ui(31),
      Pi = Ui(41550),
      Di = Ui(44247),
      Zi = Ui(44327);
    const Xi = 9e4;
    let Qi, zi = !1;
    const Yi = new Map;

    function di() {
      let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      zi || (zi = !0, (0, vi.l)() && ((0, li.d)("resource", (ii => {
        si(ii.name, ii.decodedBodySize)
      })), Si.h.subscribe("gameJoined", (() => {
        clearTimeout(Qi)
      })), Si.h.subscribe("gamePlayable", (() => {
        clearTimeout(Qi), Qi = setTimeout(ti, Xi)
      })), null !== ii && (Qi = setTimeout(ti, Math.max(0, Xi - (performance.now() - ii))))))
    }

    function si(ii, ui) {
      const Ui = ii.split("?")[0];
      var ei;
      Ui.endsWith(".js") && void 0 !== ui && Number.isFinite(ui) && Yi.set(Ui, Math.max(null !== (ei = Yi.get(Ui)) && void 0 !== ei ? ei : 0, ui))
    }

    function Oi() {
      var ii;
      if (null === (0, Ii.o)()) return 0;
      for (const ei of performance.getEntriesByType("resource")) si(ei.name, ei.decodedBodySize);
      const ui = (null !== (ii = (0, Ii.e)()) && void 0 !== ii ? ii : []).filter((ii => ii.endsWith(".js")));
      let Ui = 0;
      for (const [ei, Ri] of Yi) {
        (ui.length > 0 ? ui.some((ii => ei.endsWith(ii))) : ei.includes("defaultTexturePack")) && (Ui += Ri)
      }
      return 0 === Ui ? null : Math.round(Ui / 1024)
    }

    function ti() {
      const ii = (0, Di.g)();
      if (null === ii || null === (0, Gi.b)().websocketUrl) return;
      const ui = (0, Ri.e)(),
        Ui = (ii, Ui) => {
          (0, Wi.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: ii,
            durationMs: (0, mi.b)(Ui, ei.rb),
            ...ui
          })
        },
        li = Oi();
      null !== li && Ui("default_pack_chunk_kib", li), Ui("icon_pack_kib", (0, Zi.iconPackKib)()), Ui("footprint_estimate_mib", Math.round(ii / Pi.h))
    }
  },
  39222: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      g: () => Wi,
      h: () => mi
    });
    var ei = Ui(39076);
    let Ri = null;

    function Wi(ii) {
      Ri = null === ii ? null : {
        ...ii
      }
    }

    function mi(ii) {
      return null === Ri ? ii : {
        horizontal: Math.min(ii.horizontal, Ri.horizontal),
        vertical: Math.min(ii.vertical, Ri.vertical)
      }
    }

    function li(ii) {
      const [ui, Ui] = (0, ei.b)(ii);
      return null === Ri ? [ui, Ui] : [Math.max(ii[0], Math.min(ui, Ri.horizontal)), Math.max(ii[1], Math.min(Ui, Ri.vertical))]
    }
  },
  41550: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => ei,
      h: () => Ri,
      k: () => Wi
    });
    const ei = 1024,
      Ri = 1024 * ei;

    function Wi(ii) {
      return (ii / Ri).toFixed(1)
    }
  },
  44143: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Pi,
      e: () => li,
      h: () => vi,
      k: () => mi,
      l: () => Gi,
      m: () => Si
    });
    var ei = Ui(6212);
    let Ri = null,
      Wi = null;

    function mi(ii, ui) {
      return Ri = ii, Wi = null, Gi(ui), () => {
        Ri === ii && (Ri = null, Wi = null)
      }
    }

    function li() {
      return null === Wi ? null : {
        ...Wi
      }
    }

    function Gi(ii) {
      var ui;
      null !== (ui = Ri) && void 0 !== ui && ui(ii) && (Wi = {
        ...ii
      })
    }
    const Ii = 1;

    function vi() {
      return function(ii, ui) {
        return null === ii ? ui : null === ui ? ii : Math.min(ii, ui)
      }("undefined" === typeof location ? null : function(ii) {
        const ui = new URLSearchParams(ii).get("renderDistanceMax");
        if (null === ui || !/^\d{1,2}$/.test(ui)) return null;
        const Ui = Number(ui);
        return Ui >= 1 && Ui <= 64 ? Ui : null
      }(location.search), (0, ei.l)() ? Ii : null)
    }

    function Si(ii, ui) {
      return null === ui ? ii : {
        horizontal: Math.min(ii.horizontal, ui),
        vertical: ii.vertical
      }
    }

    function Pi(ii, ui) {
      return null === ui ? ii : Si(null !== ii && void 0 !== ii ? ii : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, ui)
    }
  },
  41968: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      i: () => Wi,
      l: () => mi
    });
    var ei = Ui(41550);
    const Ri = {
      horizontal: 2,
      vertical: 2
    };

    function Wi(ii) {
      return ii()
    }

    function mi(ii, ui) {
      return null === ui ? ii : {
        horizontal: Math.min(ii.horizontal, ui.horizontal),
        vertical: Math.min(ii.vertical, ui.vertical)
      }
    }
    class li {
      constructor(ii, ui, Ui, ei) {
        let Wi = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = ii, this.signals = ui, this.clock = Ui, this.onCeiling = ei, this.log = Wi, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = ii => this.pacing() || this.held ? new Promise(((ui, Ui) => {
          this.queue.push((() => {
            let ei;
            try {
              ei = ii()
            } catch (Ri) {
              ei = Promise.reject(Ri)
            }
            return ei.then(ui, Ui)
          })), this.pump()
        })) : ii(), this.ceiling = ii ? {
          ...Ri
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const ii = this.reachableTarget();
        this.setCeiling(null !== ii && Gi(Ri, ii) ? null : {
          ...Ri
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (ii ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(ii) {
        this.target = {
          ...ii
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
          generation: ii
        } = this;
        return ui => ii !== this.generation ? new Promise((() => {})) : this.pace(ui)
      }
      check() {
        if (null === this.joinedAt) return;
        const ii = this.clock.now(),
          ui = ii - this.joinedAt,
          Ui = ui >= 36e4,
          ei = Ui ? !this.gcHigh() : this.calm();
        ui >= 3e4 && this.signals.markBaseline(), ii - this.lastLogAt >= 3e4 && (this.lastLogAt = ii, this.logState(ui)), !this.loadsReleased && ui >= 18e4 && ei && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(ui/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Ri
        } = this, Wi = this.reachableTarget(), mi = this.signals.sheds() > this.shedsAtJoin;
        if (mi && null !== Ri && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(ui/1e3)} s after the join`)), null !== Ri && null !== Wi && !mi && ei && ui >= 9e4 && ii - this.lastStepAt >= 3e4) {
          var li;
          const ei = function(ii, ui) {
            return ii.horizontal < ui.horizontal ? {
              horizontal: ii.horizontal + 1,
              vertical: ii.vertical
            } : ii.vertical < ui.vertical ? {
              horizontal: ii.horizontal,
              vertical: ii.vertical + 1
            } : null
          }(Ri, Wi);
          null === ei ? (this.lastStepAt = ii, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(ui/1e3)} s after the join`)) : (Ui || (null !== (li = this.signals.headroomBytes()) && void 0 !== li ? li : 1) > 0) && (this.lastStepAt = ii, this.rings++, this.setCeiling(Gi(ei, Wi) ? null : ei), this.log(`ring ${this.rings} up: render distance [${ei.horizontal}, ${ei.vertical}] of [${Wi.horizontal}, ${Wi.vertical}], ${Math.round(ui/1e3)} s after the join${Ui?" (backstop)":""}`))
        }
        var Ii;
        if (this.loadsReleased && (null === this.ceiling || mi)) return this.log(`done ${Math.round(ui/1e3)} s after the join: rings ${this.rings}`), null === (Ii = this.stopCheck) || void 0 === Ii || Ii.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var ii;
        null === (ii = this.stopCheck) || void 0 === ii || ii.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(ii) {
        const ui = this.signals.gc(),
          Ui = this.signals.headroomBytes(),
          Ri = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(ii/1e3)} s: rings ${this.rings}, ceiling ${Ri}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===ui?"-":ui.full30s}${!0===(null===ui||void 0===ui?void 0:ui.high)?" high":""}, headroom ` + (null === Ui ? "-" : `${Math.round(Ui/ei.h)} MiB`))
      }
      snapshot() {
        var ii, ui;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (ii = null === (ui = this.ceiling) || void 0 === ui ? void 0 : ui.horizontal) && void 0 !== ii ? ii : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const ii = this.signals.gc();
        return null === ii || ii.full30s <= 1 && !ii.high
      }
      gcHigh() {
        var ii;
        return !0 === (null === (ii = this.signals.gc()) || void 0 === ii ? void 0 : ii.high)
      }
      setCeiling(ii) {
        this.ceiling = ii, this.onCeiling(null === ii ? null : {
          ...ii
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var ii, ui, Ui;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (ii = this.stopCheck) || void 0 === ii || ii.call(this), this.stopCheck = null, null !== this.ceiling && (ui = this.ceiling, Ui = Ri, ui.horizontal === Ui.horizontal && ui.vertical === Ui.vertical) || this.setCeiling({
          ...Ri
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
        const ii = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!ii || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const ii = this.clock.now();
            if (this.pressureSince ??= ii, ii - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const ii = this.queue.shift();
          if (void 0 === ii) return;
          this.start(ii)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var ii;
        null === (ii = this.stopPump) || void 0 === ii || ii.call(this), this.stopPump = null
      }
      start(ii) {
        this.running++;
        const {
          generation: ui
        } = this;
        let Ui = !1,
          ei = null;
        const Ri = () => {
          var ii;
          Ui || (Ui = !0, null === (ii = ei) || void 0 === ii || ii(), ui === this.generation && (this.running--, this.pump()))
        };
        ei = this.clock.after(1e4, Ri), ii().finally(Ri)
      }
    }

    function Gi(ii, ui) {
      return ui.horizontal <= ii.horizontal && ui.vertical <= ii.vertical
    }
  },
  44247: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Zi,
      g: () => Pi,
      k: () => Si,
      m: () => Di
    });
    var ei = Ui(6316),
      Ri = Ui(39222),
      Wi = Ui(6290),
      mi = Ui(44143),
      li = Ui(41968);
    let Gi = null,
      Ii = null,
      vi = null;

    function Si(ii) {
      Gi = ii, Ii = null
    }

    function Pi() {
      var ii, ui;
      return null !== (ii = null === (ui = Gi) || void 0 === ui ? void 0 : ui.footprint()) && void 0 !== ii ? ii : null
    }

    function Di() {
      var ii;
      Gi = null, Ii = null, null === (ii = vi) || void 0 === ii || ii.sessionStopped()
    }

    function Zi() {
      return vi ??= new li.e((0, Wi.j)(), {
        gc: () => {
          const ii = (0, ei.d)();
          return null === ii ? null : {
            full30s: ii.fullGcs30s(),
            high: null !== ii.highEpisode()
          }
        },
        resetBaseline: () => {
          Ii = null
        },
        markBaseline: () => {
          Ii ??= Pi()
        },
        headroomBytes: () => {
          const ii = Pi();
          return null === ii || null === Ii ? null : Ii + (0, Wi.g)() - ii
        },
        sheds: () => {
          var ii, ui;
          return null !== (ii = null === (ui = Gi) || void 0 === ui ? void 0 : ui.sheds()) && void 0 !== ii ? ii : 0
        },
        reachable: Ri.h
      }, {
        now: () => performance.now(),
        after: (ii, ui) => {
          const Ui = setTimeout(ui, ii);
          return () => {
            clearTimeout(Ui)
          }
        }
      }, (() => {
        const ii = (0, mi.e)();
        null !== ii && (0, mi.l)(ii)
      }), (ii => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${ii}`)
      })), vi
    }
  },
  44327: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      iconPackKib: () => Pi,
      loadIconPack: () => Gi,
      packedBlockTexture: () => vi,
      packedItemSprite: () => Si
    });
    let ei = null,
      Ri = null,
      Wi = null;
    const mi = new Map,
      li = new Set;

    function Gi() {
      const ii = "static/media/iconpack.edc28d1e9c454a49.bin";
      return Wi ??= (async () => {
        const ui = await fetch(`${Ui.p}${ii}`, {
          priority: "low"
        });
        if (!ui.ok) throw new Error(`HTTP ${ui.status}`);
        const Wi = await ui.blob(),
          mi = new DataView(await Wi.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          li = JSON.parse(await Wi.slice(4, 4 + mi).text());
        let Gi = 4 + mi;
        const Ii = ii => {
            const ui = new Map;
            for (const [Ui, ei] of ii) ui.set(Ui, {
              start: Gi,
              end: Gi + ei
            }), Gi += ei;
            return ui
          },
          vi = Ii(li.blocks),
          Si = Ii(li.items);
        if (Gi !== Wi.size) throw new Error(`its header lists ${Gi} bytes of its ${Wi.size}`);
        return ei = Wi, Ri = {
          blocks: vi,
          items: Si
        }, !0
      })().catch((ii => (Wi = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ii), !1))), Wi
    }

    function Ii(ii, ui, Ui) {
      if (null === Ui) return null;
      const Wi = `${ii}/${ui}`;
      if (null === ei || null === Ri) return li.add(Wi), Ui;
      const Gi = mi.get(Wi);
      if (void 0 !== Gi) return Gi;
      const Ii = Ri[ii].get(ui);
      if (void 0 === Ii || li.has(Wi)) return Ui;
      const vi = URL.createObjectURL(ei.slice(Ii.start, Ii.end, "image/png"));
      return mi.set(Wi, vi), vi
    }

    function vi(ii, ui) {
      return Ii("blocks", ii, ui)
    }

    function Si(ii, ui) {
      return Ii("items", ii, ui)
    }

    function Pi() {
      return null === ei ? 0 : Math.round(ei.size / 1024)
    }
  },
  39076: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => Ri
    });
    var ei = Ui(914);

    function Ri(ii) {
      return [Math.max(ei.e.maxChunkHorizAddDistance, ii[0]), Math.max(ei.e.maxChunkVertAddDistance, ii[1])]
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);