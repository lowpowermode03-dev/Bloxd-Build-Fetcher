export const id = 52;
export const ids = [52, 347];
export const modules = {
  44351: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => RV,
      defaultPackChunkKib: () => OV,
      sendJsHeapCutReport: () => tV,
      startJsHeapCutReport: () => wV
    });
    var kV = FV(940),
      iV = FV(2005),
      lV = FV(2013),
      fV = FV(2008),
      KV = FV(1771),
      yV = FV(1837),
      IV = FV(3036),
      dV = FV(5951),
      XV = FV(27),
      MV = FV(41457),
      LV = FV(44257),
      jV = FV(44347);
    const RV = 9e4;
    let eV, gV = !1;
    const YV = new Map;

    function wV() {
      let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      gV || (gV = !0, (0, dV.m)() && ((0, KV.d)("resource", (VV => {
        oV(VV.name, VV.decodedBodySize)
      })), XV.i.subscribe("gameJoined", (() => {
        clearTimeout(eV)
      })), XV.i.subscribe("gamePlayable", (() => {
        clearTimeout(eV), eV = setTimeout(tV, RV)
      })), null !== VV && (eV = setTimeout(tV, Math.max(0, RV - (performance.now() - VV))))))
    }

    function oV(VV, GV) {
      const FV = VV.split("?")[0];
      var kV;
      FV.endsWith(".js") && void 0 !== GV && Number.isFinite(GV) && YV.set(FV, Math.max(null !== (kV = YV.get(FV)) && void 0 !== kV ? kV : 0, GV))
    }

    function OV() {
      var VV;
      if (null === (0, IV.m)()) return 0;
      for (const kV of performance.getEntriesByType("resource")) oV(kV.name, kV.decodedBodySize);
      const GV = (null !== (VV = (0, IV.b)()) && void 0 !== VV ? VV : []).filter((VV => VV.endsWith(".js")));
      let FV = 0;
      for (const [kV, iV] of YV) {
        (GV.length > 0 ? GV.some((VV => kV.endsWith(VV))) : kV.includes("defaultTexturePack")) && (FV += iV)
      }
      return 0 === FV ? null : Math.round(FV / 1024)
    }

    function tV() {
      const VV = (0, LV.h)();
      if (null === VV || null === (0, yV.b)().websocketUrl) return;
      const GV = (0, iV.e)(),
        FV = (VV, FV) => {
          (0, lV.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: VV,
            durationMs: (0, fV.e)(FV, kV.fb),
            ...GV
          })
        },
        KV = OV();
      null !== KV && FV("default_pack_chunk_kib", KV), FV("icon_pack_kib", (0, jV.iconPackKib)()), FV("footprint_estimate_mib", Math.round(VV / MV.c))
    }
  },
  39184: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV,
      e: () => lV,
      f: () => fV
    });
    var kV = FV(39046);
    let iV = null;

    function lV(VV) {
      iV = null === VV ? null : {
        ...VV
      }
    }

    function fV(VV) {
      return null === iV ? VV : {
        horizontal: Math.min(VV.horizontal, iV.horizontal),
        vertical: Math.min(VV.vertical, iV.vertical)
      }
    }

    function KV(VV) {
      const [GV, FV] = (0, kV.c)(VV);
      return null === iV ? [GV, FV] : [Math.max(VV[0], Math.min(GV, iV.horizontal)), Math.max(VV[1], Math.min(FV, iV.vertical))]
    }
  },
  41457: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV,
      c: () => iV,
      d: () => lV
    });
    const kV = 1024,
      iV = 1024 * kV;

    function lV(VV) {
      return (VV / iV).toFixed(1)
    }
  },
  44163: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV,
      e: () => KV,
      i: () => dV,
      j: () => fV,
      m: () => yV,
      o: () => XV
    });
    var kV = FV(5913);
    let iV = null,
      lV = null;

    function fV(VV, GV) {
      return iV = VV, lV = null, yV(GV), () => {
        iV === VV && (iV = null, lV = null)
      }
    }

    function KV() {
      return null === lV ? null : {
        ...lV
      }
    }

    function yV(VV) {
      var GV;
      null !== (GV = iV) && void 0 !== GV && GV(VV) && (lV = {
        ...VV
      })
    }
    const IV = 1;

    function dV() {
      return function(VV, GV) {
        return null === VV ? GV : null === GV ? VV : Math.min(VV, GV)
      }("undefined" === typeof location ? null : function(VV) {
        const GV = new URLSearchParams(VV).get("renderDistanceMax");
        if (null === GV || !/^\d{1,2}$/.test(GV)) return null;
        const FV = Number(GV);
        return FV >= 1 && FV <= 64 ? FV : null
      }(location.search), (0, kV.l)() ? IV : null)
    }

    function XV(VV, GV) {
      return null === GV ? VV : {
        horizontal: Math.min(VV.horizontal, GV),
        vertical: VV.vertical
      }
    }

    function MV(VV, GV) {
      return null === GV ? VV : XV(null !== VV && void 0 !== VV ? VV : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, GV)
    }
  },
  41875: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      g: () => lV,
      k: () => fV
    });
    var kV = FV(41457);
    const iV = {
      horizontal: 2,
      vertical: 2
    };

    function lV(VV) {
      return VV()
    }

    function fV(VV, GV) {
      return null === GV ? VV : {
        horizontal: Math.min(VV.horizontal, GV.horizontal),
        vertical: Math.min(VV.vertical, GV.vertical)
      }
    }
    class KV {
      constructor(VV, GV, FV, kV) {
        let lV = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = VV, this.signals = GV, this.clock = FV, this.onCeiling = kV, this.log = lV, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = VV => this.pacing() || this.held ? new Promise(((GV, FV) => {
          this.queue.push((() => {
            let kV;
            try {
              kV = VV()
            } catch (iV) {
              kV = Promise.reject(iV)
            }
            return kV.then(GV, FV)
          })), this.pump()
        })) : VV(), this.ceiling = VV ? {
          ...iV
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const VV = this.reachableTarget();
        this.setCeiling(null !== VV && yV(iV, VV) ? null : {
          ...iV
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (VV ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(VV) {
        this.target = {
          ...VV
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
          generation: VV
        } = this;
        return GV => VV !== this.generation ? new Promise((() => {})) : this.pace(GV)
      }
      check() {
        if (null === this.joinedAt) return;
        const VV = this.clock.now(),
          GV = VV - this.joinedAt,
          FV = GV >= 36e4,
          kV = FV ? !this.gcHigh() : this.calm();
        GV >= 3e4 && this.signals.markBaseline(), VV - this.lastLogAt >= 3e4 && (this.lastLogAt = VV, this.logState(GV)), !this.loadsReleased && GV >= 18e4 && kV && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(GV/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: iV
        } = this, lV = this.reachableTarget(), fV = this.signals.sheds() > this.shedsAtJoin;
        if (fV && null !== iV && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(GV/1e3)} s after the join`)), null !== iV && null !== lV && !fV && kV && GV >= 9e4 && VV - this.lastStepAt >= 3e4) {
          var KV;
          const kV = function(VV, GV) {
            return VV.horizontal < GV.horizontal ? {
              horizontal: VV.horizontal + 1,
              vertical: VV.vertical
            } : VV.vertical < GV.vertical ? {
              horizontal: VV.horizontal,
              vertical: VV.vertical + 1
            } : null
          }(iV, lV);
          null === kV ? (this.lastStepAt = VV, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(GV/1e3)} s after the join`)) : (FV || (null !== (KV = this.signals.headroomBytes()) && void 0 !== KV ? KV : 1) > 0) && (this.lastStepAt = VV, this.rings++, this.setCeiling(yV(kV, lV) ? null : kV), this.log(`ring ${this.rings} up: render distance [${kV.horizontal}, ${kV.vertical}] of [${lV.horizontal}, ${lV.vertical}], ${Math.round(GV/1e3)} s after the join${FV?" (backstop)":""}`))
        }
        var IV;
        if (this.loadsReleased && (null === this.ceiling || fV)) return this.log(`done ${Math.round(GV/1e3)} s after the join: rings ${this.rings}`), null === (IV = this.stopCheck) || void 0 === IV || IV.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var VV;
        null === (VV = this.stopCheck) || void 0 === VV || VV.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(VV) {
        const GV = this.signals.gc(),
          FV = this.signals.headroomBytes(),
          iV = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(VV/1e3)} s: rings ${this.rings}, ceiling ${iV}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===GV?"-":GV.full30s}${!0===(null===GV||void 0===GV?void 0:GV.high)?" high":""}, headroom ` + (null === FV ? "-" : `${Math.round(FV/kV.c)} MiB`))
      }
      snapshot() {
        var VV, GV;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (VV = null === (GV = this.ceiling) || void 0 === GV ? void 0 : GV.horizontal) && void 0 !== VV ? VV : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const VV = this.signals.gc();
        return null === VV || VV.full30s <= 1 && !VV.high
      }
      gcHigh() {
        var VV;
        return !0 === (null === (VV = this.signals.gc()) || void 0 === VV ? void 0 : VV.high)
      }
      setCeiling(VV) {
        this.ceiling = VV, this.onCeiling(null === VV ? null : {
          ...VV
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var VV, GV, FV;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (VV = this.stopCheck) || void 0 === VV || VV.call(this), this.stopCheck = null, null !== this.ceiling && (GV = this.ceiling, FV = iV, GV.horizontal === FV.horizontal && GV.vertical === FV.vertical) || this.setCeiling({
          ...iV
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
        const VV = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!VV || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const VV = this.clock.now();
            if (this.pressureSince ??= VV, VV - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const VV = this.queue.shift();
          if (void 0 === VV) return;
          this.start(VV)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var VV;
        null === (VV = this.stopPump) || void 0 === VV || VV.call(this), this.stopPump = null
      }
      start(VV) {
        this.running++;
        const {
          generation: GV
        } = this;
        let FV = !1,
          kV = null;
        const iV = () => {
          var VV;
          FV || (FV = !0, null === (VV = kV) || void 0 === VV || VV(), GV === this.generation && (this.running--, this.pump()))
        };
        kV = this.clock.after(1e4, iV), VV().finally(iV)
      }
    }

    function yV(VV, GV) {
      return GV.horizontal <= VV.horizontal && GV.vertical <= VV.vertical
    }
  },
  44257: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => jV,
      h: () => MV,
      l: () => XV,
      p: () => LV
    });
    var kV = FV(6001),
      iV = FV(39184),
      lV = FV(5978),
      fV = FV(44163),
      KV = FV(41875);
    let yV = null,
      IV = null,
      dV = null;

    function XV(VV) {
      yV = VV, IV = null
    }

    function MV() {
      var VV, GV;
      return null !== (VV = null === (GV = yV) || void 0 === GV ? void 0 : GV.footprint()) && void 0 !== VV ? VV : null
    }

    function LV() {
      var VV;
      yV = null, IV = null, null === (VV = dV) || void 0 === VV || VV.sessionStopped()
    }

    function jV() {
      return dV ??= new KV.c((0, lV.k)(), {
        gc: () => {
          const VV = (0, kV.c)();
          return null === VV ? null : {
            full30s: VV.fullGcs30s(),
            high: null !== VV.highEpisode()
          }
        },
        resetBaseline: () => {
          IV = null
        },
        markBaseline: () => {
          IV ??= MV()
        },
        headroomBytes: () => {
          const VV = MV();
          return null === VV || null === IV ? null : IV + (0, lV.j)() - VV
        },
        sheds: () => {
          var VV, GV;
          return null !== (VV = null === (GV = yV) || void 0 === GV ? void 0 : GV.sheds()) && void 0 !== VV ? VV : 0
        },
        reachable: iV.f
      }, {
        now: () => performance.now(),
        after: (VV, GV) => {
          const FV = setTimeout(GV, VV);
          return () => {
            clearTimeout(FV)
          }
        }
      }, (() => {
        const VV = (0, fV.e)();
        null !== VV && (0, fV.m)(VV)
      }), (VV => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${VV}`)
      })), dV
    }
  },
  44347: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      iconPackKib: () => MV,
      loadIconPack: () => yV,
      packedBlockTexture: () => dV,
      packedItemSprite: () => XV
    });
    let kV = null,
      iV = null,
      lV = null;
    const fV = new Map,
      KV = new Set;

    function yV() {
      const VV = "static/media/iconpack.edc28d1e9c454a49.bin";
      return lV ??= (async () => {
        const GV = await fetch(`${FV.p}${VV}`, {
          priority: "low"
        });
        if (!GV.ok) throw new Error(`HTTP ${GV.status}`);
        const lV = await GV.blob(),
          fV = new DataView(await lV.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          KV = JSON.parse(await lV.slice(4, 4 + fV).text());
        let yV = 4 + fV;
        const IV = VV => {
            const GV = new Map;
            for (const [FV, kV] of VV) GV.set(FV, {
              start: yV,
              end: yV + kV
            }), yV += kV;
            return GV
          },
          dV = IV(KV.blocks),
          XV = IV(KV.items);
        if (yV !== lV.size) throw new Error(`its header lists ${yV} bytes of its ${lV.size}`);
        return kV = lV, iV = {
          blocks: dV,
          items: XV
        }, !0
      })().catch((VV => (lV = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", VV), !1))), lV
    }

    function IV(VV, GV, FV) {
      if (null === FV) return null;
      const lV = `${VV}/${GV}`;
      if (null === kV || null === iV) return KV.add(lV), FV;
      const yV = fV.get(lV);
      if (void 0 !== yV) return yV;
      const IV = iV[VV].get(GV);
      if (void 0 === IV || KV.has(lV)) return FV;
      const dV = URL.createObjectURL(kV.slice(IV.start, IV.end, "image/png"));
      return fV.set(lV, dV), dV
    }

    function dV(VV, GV) {
      return IV("blocks", VV, GV)
    }

    function XV(VV, GV) {
      return IV("items", VV, GV)
    }

    function MV() {
      return null === kV ? 0 : Math.round(kV.size / 1024)
    }
  },
  39046: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => iV
    });
    var kV = FV(948);

    function iV(VV) {
      return [Math.max(kV.h.maxChunkHorizAddDistance, VV[0]), Math.max(kV.h.maxChunkVertAddDistance, VV[1])]
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);