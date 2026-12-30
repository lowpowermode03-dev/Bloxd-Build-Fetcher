export const id = 54;
export const ids = [54, 351];
export const modules = {
  44912: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => Yw,
      defaultPackChunkKib: () => Nw,
      sendJsHeapCutReport: () => Pw,
      startJsHeapCutReport: () => Vw
    });
    var sw = xw(946),
      Kw = xw(2081),
      ow = xw(2091),
      vw = xw(2083),
      Ow = xw(1767),
      Ww = xw(1847),
      Sw = xw(3236),
      Cw = xw(6508),
      Hw = xw(17),
      bw = xw(42094),
      mw = xw(44806),
      Dw = xw(44905);
    const Yw = 9e4;
    let tw, Mw = !1;
    const nw = new Map;

    function Vw() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      Mw || (Mw = !0, (0, Cw.k)() && ((0, Ow.b)("resource", (ww => {
        Iw(ww.name, ww.decodedBodySize)
      })), Hw.m.subscribe("gameJoined", (() => {
        clearTimeout(tw)
      })), Hw.m.subscribe("gamePlayable", (() => {
        clearTimeout(tw), tw = setTimeout(Pw, Yw)
      })), null !== ww && (tw = setTimeout(Pw, Math.max(0, Yw - (performance.now() - ww))))))
    }

    function Iw(ww, dw) {
      const xw = ww.split("?")[0];
      var sw;
      xw.endsWith(".js") && void 0 !== dw && Number.isFinite(dw) && nw.set(xw, Math.max(null !== (sw = nw.get(xw)) && void 0 !== sw ? sw : 0, dw))
    }

    function Nw() {
      var ww;
      if (null === (0, Sw.k)()) return 0;
      for (const sw of performance.getEntriesByType("resource")) Iw(sw.name, sw.decodedBodySize);
      const dw = (null !== (ww = (0, Sw.d)()) && void 0 !== ww ? ww : []).filter((ww => ww.endsWith(".js")));
      let xw = 0;
      for (const [sw, Kw] of nw) {
        (dw.length > 0 ? dw.some((ww => sw.endsWith(ww))) : sw.includes("defaultTexturePack")) && (xw += Kw)
      }
      return 0 === xw ? null : Math.round(xw / 1024)
    }

    function Pw() {
      const ww = (0, mw.g)();
      if (null === ww || null === (0, Ww.e)().websocketUrl) return;
      const dw = (0, Kw.d)(),
        xw = (ww, xw) => {
          (0, ow.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: ww,
            durationMs: (0, vw.d)(xw, sw.Hb),
            ...dw
          })
        },
        Ow = Nw();
      null !== Ow && xw("default_pack_chunk_kib", Ow), xw("icon_pack_kib", (0, Dw.iconPackKib)()), xw("footprint_estimate_mib", Math.round(ww / bw.e))
    }
  },
  39794: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      f: () => ow,
      g: () => vw
    });
    var sw = xw(39656);
    let Kw = null;

    function ow(ww) {
      Kw = null === ww ? null : {
        ...ww
      }
    }

    function vw(ww) {
      return null === Kw ? ww : {
        horizontal: Math.min(ww.horizontal, Kw.horizontal),
        vertical: Math.min(ww.vertical, Kw.vertical)
      }
    }

    function Ow(ww) {
      const [dw, xw] = (0, sw.c)(ww);
      return null === Kw ? [dw, xw] : [Math.max(ww[0], Math.min(dw, Kw.horizontal)), Math.max(ww[1], Math.min(xw, Kw.vertical))]
    }
  },
  42094: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      e: () => Kw,
      g: () => ow
    });
    const sw = 1024,
      Kw = 1024 * sw;

    function ow(ww) {
      return (ww / Kw).toFixed(1)
    }
  },
  44674: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => bw,
      f: () => Ow,
      j: () => Cw,
      m: () => vw,
      q: () => Ww,
      t: () => Hw
    });
    var sw = xw(6464);
    let Kw = null,
      ow = null;

    function vw(ww, dw) {
      return Kw = ww, ow = null, Ww(dw), () => {
        Kw === ww && (Kw = null, ow = null)
      }
    }

    function Ow() {
      return null === ow ? null : {
        ...ow
      }
    }

    function Ww(ww) {
      var dw;
      null !== (dw = Kw) && void 0 !== dw && dw(ww) && (ow = {
        ...ww
      })
    }
    const Sw = 1;

    function Cw() {
      return function(ww, dw) {
        return null === ww ? dw : null === dw ? ww : Math.min(ww, dw)
      }("undefined" === typeof location ? null : function(ww) {
        const dw = new URLSearchParams(ww).get("renderDistanceMax");
        if (null === dw || !/^\d{1,2}$/.test(dw)) return null;
        const xw = Number(dw);
        return xw >= 1 && xw <= 64 ? xw : null
      }(location.search), (0, sw.k)() ? Sw : null)
    }

    function Hw(ww, dw) {
      return null === dw ? ww : {
        horizontal: Math.min(ww.horizontal, dw),
        vertical: ww.vertical
      }
    }

    function bw(ww, dw) {
      return null === dw ? ww : Hw(null !== ww && void 0 !== ww ? ww : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, dw)
    }
  },
  42522: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      e: () => ow,
      g: () => vw
    });
    var sw = xw(42094);
    const Kw = {
      horizontal: 2,
      vertical: 2
    };

    function ow(ww) {
      return ww()
    }

    function vw(ww, dw) {
      return null === dw ? ww : {
        horizontal: Math.min(ww.horizontal, dw.horizontal),
        vertical: Math.min(ww.vertical, dw.vertical)
      }
    }
    class Ow {
      constructor(ww, dw, xw, sw) {
        let ow = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = ww, this.signals = dw, this.clock = xw, this.onCeiling = sw, this.log = ow, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = ww => this.pacing() || this.held ? new Promise(((dw, xw) => {
          this.queue.push((() => {
            let sw;
            try {
              sw = ww()
            } catch (Kw) {
              sw = Promise.reject(Kw)
            }
            return sw.then(dw, xw)
          })), this.pump()
        })) : ww(), this.ceiling = ww ? {
          ...Kw
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const ww = this.reachableTarget();
        this.setCeiling(null !== ww && Ww(Kw, ww) ? null : {
          ...Kw
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (ww ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(ww) {
        this.target = {
          ...ww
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
          generation: ww
        } = this;
        return dw => ww !== this.generation ? new Promise((() => {})) : this.pace(dw)
      }
      check() {
        if (null === this.joinedAt) return;
        const ww = this.clock.now(),
          dw = ww - this.joinedAt,
          xw = dw >= 36e4,
          sw = xw ? !this.gcHigh() : this.calm();
        dw >= 3e4 && this.signals.markBaseline(), ww - this.lastLogAt >= 3e4 && (this.lastLogAt = ww, this.logState(dw)), !this.loadsReleased && dw >= 18e4 && sw && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(dw/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Kw
        } = this, ow = this.reachableTarget(), vw = this.signals.sheds() > this.shedsAtJoin;
        if (vw && null !== Kw && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(dw/1e3)} s after the join`)), null !== Kw && null !== ow && !vw && sw && dw >= 9e4 && ww - this.lastStepAt >= 3e4) {
          var Ow;
          const sw = function(ww, dw) {
            return ww.horizontal < dw.horizontal ? {
              horizontal: ww.horizontal + 1,
              vertical: ww.vertical
            } : ww.vertical < dw.vertical ? {
              horizontal: ww.horizontal,
              vertical: ww.vertical + 1
            } : null
          }(Kw, ow);
          null === sw ? (this.lastStepAt = ww, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(dw/1e3)} s after the join`)) : (xw || (null !== (Ow = this.signals.headroomBytes()) && void 0 !== Ow ? Ow : 1) > 0) && (this.lastStepAt = ww, this.rings++, this.setCeiling(Ww(sw, ow) ? null : sw), this.log(`ring ${this.rings} up: render distance [${sw.horizontal}, ${sw.vertical}] of [${ow.horizontal}, ${ow.vertical}], ${Math.round(dw/1e3)} s after the join${xw?" (backstop)":""}`))
        }
        var Sw;
        if (this.loadsReleased && (null === this.ceiling || vw)) return this.log(`done ${Math.round(dw/1e3)} s after the join: rings ${this.rings}`), null === (Sw = this.stopCheck) || void 0 === Sw || Sw.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var ww;
        null === (ww = this.stopCheck) || void 0 === ww || ww.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(ww) {
        const dw = this.signals.gc(),
          xw = this.signals.headroomBytes(),
          Kw = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(ww/1e3)} s: rings ${this.rings}, ceiling ${Kw}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===dw?"-":dw.full30s}${!0===(null===dw||void 0===dw?void 0:dw.high)?" high":""}, headroom ` + (null === xw ? "-" : `${Math.round(xw/sw.e)} MiB`))
      }
      snapshot() {
        var ww, dw;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (ww = null === (dw = this.ceiling) || void 0 === dw ? void 0 : dw.horizontal) && void 0 !== ww ? ww : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const ww = this.signals.gc();
        return null === ww || ww.full30s <= 1 && !ww.high
      }
      gcHigh() {
        var ww;
        return !0 === (null === (ww = this.signals.gc()) || void 0 === ww ? void 0 : ww.high)
      }
      setCeiling(ww) {
        this.ceiling = ww, this.onCeiling(null === ww ? null : {
          ...ww
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var ww, dw, xw;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (ww = this.stopCheck) || void 0 === ww || ww.call(this), this.stopCheck = null, null !== this.ceiling && (dw = this.ceiling, xw = Kw, dw.horizontal === xw.horizontal && dw.vertical === xw.vertical) || this.setCeiling({
          ...Kw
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
        const ww = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!ww || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const ww = this.clock.now();
            if (this.pressureSince ??= ww, ww - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const ww = this.queue.shift();
          if (void 0 === ww) return;
          this.start(ww)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var ww;
        null === (ww = this.stopPump) || void 0 === ww || ww.call(this), this.stopPump = null
      }
      start(ww) {
        this.running++;
        const {
          generation: dw
        } = this;
        let xw = !1,
          sw = null;
        const Kw = () => {
          var ww;
          xw || (xw = !0, null === (ww = sw) || void 0 === ww || ww(), dw === this.generation && (this.running--, this.pump()))
        };
        sw = this.clock.after(1e4, Kw), ww().finally(Kw)
      }
    }

    function Ww(ww, dw) {
      return dw.horizontal <= ww.horizontal && dw.vertical <= ww.vertical
    }
  },
  44806: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Dw,
      g: () => bw,
      k: () => Hw,
      o: () => mw
    });
    var sw = xw(6545),
      Kw = xw(39794),
      ow = xw(6531),
      vw = xw(44674),
      Ow = xw(42522);
    let Ww = null,
      Sw = null,
      Cw = null;

    function Hw(ww) {
      Ww = ww, Sw = null
    }

    function bw() {
      var ww, dw;
      return null !== (ww = null === (dw = Ww) || void 0 === dw ? void 0 : dw.footprint()) && void 0 !== ww ? ww : null
    }

    function mw() {
      var ww;
      Ww = null, Sw = null, null === (ww = Cw) || void 0 === ww || ww.sessionStopped()
    }

    function Dw() {
      return Cw ??= new Ow.c((0, ow.n)(), {
        gc: () => {
          const ww = (0, sw.c)();
          return null === ww ? null : {
            full30s: ww.fullGcs30s(),
            high: null !== ww.highEpisode()
          }
        },
        resetBaseline: () => {
          Sw = null
        },
        markBaseline: () => {
          Sw ??= bw()
        },
        headroomBytes: () => {
          const ww = bw();
          return null === ww || null === Sw ? null : Sw + (0, ow.l)() - ww
        },
        sheds: () => {
          var ww, dw;
          return null !== (ww = null === (dw = Ww) || void 0 === dw ? void 0 : dw.sheds()) && void 0 !== ww ? ww : 0
        },
        reachable: Kw.g
      }, {
        now: () => performance.now(),
        after: (ww, dw) => {
          const xw = setTimeout(dw, ww);
          return () => {
            clearTimeout(xw)
          }
        }
      }, (() => {
        const ww = (0, vw.f)();
        null !== ww && (0, vw.q)(ww)
      }), (ww => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${ww}`)
      })), Cw
    }
  },
  44905: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      iconPackKib: () => bw,
      loadIconPack: () => Ww,
      packedBlockTexture: () => Cw,
      packedItemSprite: () => Hw
    });
    let sw = null,
      Kw = null,
      ow = null;
    const vw = new Map,
      Ow = new Set;

    function Ww() {
      const ww = "static/media/iconpack.edc28d1e9c454a49.bin";
      return ow ??= (async () => {
        const dw = await fetch(`${xw.p}${ww}`, {
          priority: "low"
        });
        if (!dw.ok) throw new Error(`HTTP ${dw.status}`);
        const ow = await dw.blob(),
          vw = new DataView(await ow.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          Ow = JSON.parse(await ow.slice(4, 4 + vw).text());
        let Ww = 4 + vw;
        const Sw = ww => {
            const dw = new Map;
            for (const [xw, sw] of ww) dw.set(xw, {
              start: Ww,
              end: Ww + sw
            }), Ww += sw;
            return dw
          },
          Cw = Sw(Ow.blocks),
          Hw = Sw(Ow.items);
        if (Ww !== ow.size) throw new Error(`its header lists ${Ww} bytes of its ${ow.size}`);
        return sw = ow, Kw = {
          blocks: Cw,
          items: Hw
        }, !0
      })().catch((ww => (ow = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ww), !1))), ow
    }

    function Sw(ww, dw, xw) {
      if (null === xw) return null;
      const ow = `${ww}/${dw}`;
      if (null === sw || null === Kw) return Ow.add(ow), xw;
      const Ww = vw.get(ow);
      if (void 0 !== Ww) return Ww;
      const Sw = Kw[ww].get(dw);
      if (void 0 === Sw || Ow.has(ow)) return xw;
      const Cw = URL.createObjectURL(sw.slice(Sw.start, Sw.end, "image/png"));
      return vw.set(ow, Cw), Cw
    }

    function Cw(ww, dw) {
      return Sw("blocks", ww, dw)
    }

    function Hw(ww, dw) {
      return Sw("items", ww, dw)
    }

    function bw() {
      return null === sw ? 0 : Math.round(sw.size / 1024)
    }
  },
  39656: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    var sw = xw(952);

    function Kw(ww) {
      return [Math.max(sw.f.maxChunkHorizAddDistance, ww[0]), Math.max(sw.f.maxChunkVertAddDistance, ww[1])]
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);