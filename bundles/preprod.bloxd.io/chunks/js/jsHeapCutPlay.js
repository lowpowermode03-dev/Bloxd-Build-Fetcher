export const id = 54;
export const ids = [54, 355];
export const modules = {
  45386: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => KU,
      defaultPackChunkKib: () => fU,
      sendJsHeapCutReport: () => WU,
      startJsHeapCutReport: () => rU
    });
    var EU = aU(945),
      cU = aU(2042),
      XU = aU(2052),
      dU = aU(2044),
      HU = aU(1790),
      sU = aU(1846),
      hU = aU(3241),
      DU = aU(6728),
      vU = aU(31),
      AU = aU(42514),
      nU = aU(45287),
      MU = aU(45379);
    const KU = 9e4;
    let VU, bU = !1;
    const CU = new Map;

    function rU() {
      let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      bU || (bU = !0, (0, DU.h)() && ((0, HU.e)("resource", (UU => {
        TU(UU.name, UU.decodedBodySize)
      })), vU.n.subscribe("gameJoined", (() => {
        clearTimeout(VU)
      })), vU.n.subscribe("gamePlayable", (() => {
        clearTimeout(VU), VU = setTimeout(WU, KU)
      })), null !== UU && (VU = setTimeout(WU, Math.max(0, KU - (performance.now() - UU))))))
    }

    function TU(UU, pU) {
      const aU = UU.split("?")[0];
      var EU;
      aU.endsWith(".js") && void 0 !== pU && Number.isFinite(pU) && CU.set(aU, Math.max(null !== (EU = CU.get(aU)) && void 0 !== EU ? EU : 0, pU))
    }

    function fU() {
      var UU;
      if (null === (0, hU.r)()) return 0;
      for (const EU of performance.getEntriesByType("resource")) TU(EU.name, EU.decodedBodySize);
      const pU = (null !== (UU = (0, hU.c)()) && void 0 !== UU ? UU : []).filter((UU => UU.endsWith(".js")));
      let aU = 0;
      for (const [EU, cU] of CU) {
        (pU.length > 0 ? pU.some((UU => EU.endsWith(UU))) : EU.includes("defaultTexturePack")) && (aU += cU)
      }
      return 0 === aU ? null : Math.round(aU / 1024)
    }

    function WU() {
      const UU = (0, nU.g)();
      if (null === UU || null === (0, sU.b)().websocketUrl) return;
      const pU = (0, cU.d)(),
        aU = (UU, aU) => {
          (0, XU.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: UU,
            durationMs: (0, dU.d)(aU, EU.Bb),
            ...pU
          })
        },
        HU = fU();
      null !== HU && aU("default_pack_chunk_kib", HU), aU("icon_pack_kib", (0, MU.iconPackKib)()), aU("footprint_estimate_mib", Math.round(UU / AU.e))
    }
  },
  40249: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU,
      e: () => XU,
      i: () => dU
    });
    var EU = aU(40100);
    let cU = null;

    function XU(UU) {
      cU = null === UU ? null : {
        ...UU
      }
    }

    function dU(UU) {
      return null === cU ? UU : {
        horizontal: Math.min(UU.horizontal, cU.horizontal),
        vertical: Math.min(UU.vertical, cU.vertical)
      }
    }

    function HU(UU) {
      const [pU, aU] = (0, EU.b)(UU);
      return null === cU ? [pU, aU] : [Math.max(UU[0], Math.min(pU, cU.horizontal)), Math.max(UU[1], Math.min(aU, cU.vertical))]
    }
  },
  42514: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => EU,
      e: () => cU,
      i: () => XU
    });
    const EU = 1024,
      cU = 1024 * EU;

    function XU(UU) {
      return (UU / cU).toFixed(1)
    }
  },
  45168: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => MU,
      f: () => HU,
      i: () => AU,
      l: () => dU,
      n: () => sU,
      q: () => nU
    });
    var EU = aU(6684);
    let cU = null,
      XU = null;

    function dU(UU, pU) {
      return cU = UU, XU = null, sU(pU), () => {
        cU === UU && (cU = null, XU = null)
      }
    }

    function HU() {
      return null === XU ? null : {
        ...XU
      }
    }

    function sU(UU) {
      var pU;
      null !== (pU = cU) && void 0 !== pU && pU(UU) && (XU = {
        ...UU
      })
    }

    function hU(UU) {
      const pU = new URLSearchParams(UU).get("renderDistanceMax");
      if (null === pU || !/^\d{1,2}$/.test(pU)) return null;
      const aU = Number(pU);
      return aU >= 1 && aU <= 64 ? aU : null
    }
    const DU = 1;

    function vU(UU, pU) {
      return null === UU ? pU : null === pU ? UU : Math.min(UU, pU)
    }

    function AU() {
      return vU("undefined" === typeof location ? null : hU(location.search), (0, EU.k)() ? DU : null)
    }

    function nU(UU, pU) {
      return null === pU ? UU : {
        horizontal: Math.min(UU.horizontal, pU),
        vertical: UU.vertical
      }
    }

    function MU(UU, pU) {
      return null === pU ? UU : nU(null !== UU && void 0 !== UU ? UU : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, pU)
    }
  },
  42982: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      f: () => XU,
      j: () => HU
    });
    var EU = aU(42514);
    const cU = {
      horizontal: 2,
      vertical: 2
    };

    function XU(UU) {
      return UU()
    }

    function dU(UU, pU) {
      return UU.horizontal < pU.horizontal ? {
        horizontal: UU.horizontal + 1,
        vertical: UU.vertical
      } : UU.vertical < pU.vertical ? {
        horizontal: UU.horizontal,
        vertical: UU.vertical + 1
      } : null
    }

    function HU(UU, pU) {
      return null === pU ? UU : {
        horizontal: Math.min(UU.horizontal, pU.horizontal),
        vertical: Math.min(UU.vertical, pU.vertical)
      }
    }
    class sU {
      constructor(UU, pU, aU, EU) {
        let XU = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = UU, this.signals = pU, this.clock = aU, this.onCeiling = EU, this.log = XU, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = UU => this.pacing() || this.held ? new Promise(((pU, aU) => {
          this.queue.push((() => {
            let EU;
            try {
              EU = UU()
            } catch (cU) {
              EU = Promise.reject(cU)
            }
            return EU.then(pU, aU)
          })), this.pump()
        })) : UU(), this.ceiling = UU ? {
          ...cU
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const UU = this.reachableTarget();
        this.setCeiling(null !== UU && hU(cU, UU) ? null : {
          ...cU
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (UU ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(UU) {
        this.target = {
          ...UU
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
          generation: UU
        } = this;
        return pU => UU !== this.generation ? new Promise((() => {})) : this.pace(pU)
      }
      check() {
        if (null === this.joinedAt) return;
        const UU = this.clock.now(),
          pU = UU - this.joinedAt,
          aU = pU >= 36e4,
          EU = aU ? !this.gcHigh() : this.calm();
        pU >= 3e4 && this.signals.markBaseline(), UU - this.lastLogAt >= 3e4 && (this.lastLogAt = UU, this.logState(pU)), !this.loadsReleased && pU >= 18e4 && EU && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(pU/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: cU
        } = this, XU = this.reachableTarget(), HU = this.signals.sheds() > this.shedsAtJoin;
        if (HU && null !== cU && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(pU/1e3)} s after the join`)), null !== cU && null !== XU && !HU && EU && pU >= 9e4 && UU - this.lastStepAt >= 3e4) {
          var sU;
          const EU = dU(cU, XU);
          null === EU ? (this.lastStepAt = UU, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(pU/1e3)} s after the join`)) : (aU || (null !== (sU = this.signals.headroomBytes()) && void 0 !== sU ? sU : 1) > 0) && (this.lastStepAt = UU, this.rings++, this.setCeiling(hU(EU, XU) ? null : EU), this.log(`ring ${this.rings} up: render distance [${EU.horizontal}, ${EU.vertical}] of [${XU.horizontal}, ${XU.vertical}], ${Math.round(pU/1e3)} s after the join${aU?" (backstop)":""}`))
        }
        var DU;
        if (this.loadsReleased && (null === this.ceiling || HU)) return this.log(`done ${Math.round(pU/1e3)} s after the join: rings ${this.rings}`), null === (DU = this.stopCheck) || void 0 === DU || DU.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var UU;
        null === (UU = this.stopCheck) || void 0 === UU || UU.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(UU) {
        const pU = this.signals.gc(),
          aU = this.signals.headroomBytes(),
          cU = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(UU/1e3)} s: rings ${this.rings}, ceiling ${cU}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===pU?"-":pU.full30s}${!0===(null===pU||void 0===pU?void 0:pU.high)?" high":""}, headroom ` + (null === aU ? "-" : `${Math.round(aU/EU.e)} MiB`))
      }
      snapshot() {
        var UU, pU;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (UU = null === (pU = this.ceiling) || void 0 === pU ? void 0 : pU.horizontal) && void 0 !== UU ? UU : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const UU = this.signals.gc();
        return null === UU || UU.full30s <= 1 && !UU.high
      }
      gcHigh() {
        var UU;
        return !0 === (null === (UU = this.signals.gc()) || void 0 === UU ? void 0 : UU.high)
      }
      setCeiling(UU) {
        this.ceiling = UU, this.onCeiling(null === UU ? null : {
          ...UU
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var UU, pU, aU;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (UU = this.stopCheck) || void 0 === UU || UU.call(this), this.stopCheck = null, null !== this.ceiling && (pU = this.ceiling, aU = cU, pU.horizontal === aU.horizontal && pU.vertical === aU.vertical) || this.setCeiling({
          ...cU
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
        const UU = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!UU || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const UU = this.clock.now();
            if (this.pressureSince ??= UU, UU - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const UU = this.queue.shift();
          if (void 0 === UU) return;
          this.start(UU)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var UU;
        null === (UU = this.stopPump) || void 0 === UU || UU.call(this), this.stopPump = null
      }
      start(UU) {
        this.running++;
        const {
          generation: pU
        } = this;
        let aU = !1,
          EU = null;
        const cU = () => {
          var UU;
          aU || (aU = !0, null === (UU = EU) || void 0 === UU || UU(), pU === this.generation && (this.running--, this.pump()))
        };
        EU = this.clock.after(1e4, cU), UU().finally(cU)
      }
    }

    function hU(UU, pU) {
      return pU.horizontal <= UU.horizontal && pU.vertical <= UU.vertical
    }
  },
  45287: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => MU,
      g: () => AU,
      i: () => vU,
      m: () => nU
    });
    var EU = aU(6790),
      cU = aU(40249),
      XU = aU(6760),
      dU = aU(45168),
      HU = aU(42982);
    let sU = null,
      hU = null,
      DU = null;

    function vU(UU) {
      sU = UU, hU = null
    }

    function AU() {
      var UU, pU;
      return null !== (UU = null === (pU = sU) || void 0 === pU ? void 0 : pU.footprint()) && void 0 !== UU ? UU : null
    }

    function nU() {
      var UU;
      sU = null, hU = null, null === (UU = DU) || void 0 === UU || UU.sessionStopped()
    }

    function MU() {
      return DU ??= new HU.b((0, XU.j)(), {
        gc: () => {
          const UU = (0, EU.c)();
          return null === UU ? null : {
            full30s: UU.fullGcs30s(),
            high: null !== UU.highEpisode()
          }
        },
        resetBaseline: () => {
          hU = null
        },
        markBaseline: () => {
          hU ??= AU()
        },
        headroomBytes: () => {
          const UU = AU();
          return null === UU || null === hU ? null : hU + (0, XU.h)() - UU
        },
        sheds: () => {
          var UU, pU;
          return null !== (UU = null === (pU = sU) || void 0 === pU ? void 0 : pU.sheds()) && void 0 !== UU ? UU : 0
        },
        reachable: cU.i
      }, {
        now: () => performance.now(),
        after: (UU, pU) => {
          const aU = setTimeout(pU, UU);
          return () => {
            clearTimeout(aU)
          }
        }
      }, (() => {
        const UU = (0, dU.f)();
        null !== UU && (0, dU.n)(UU)
      }), (UU => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${UU}`)
      })), DU
    }
  },
  45379: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      iconPackKib: () => AU,
      loadIconPack: () => sU,
      packedBlockTexture: () => DU,
      packedItemSprite: () => vU
    });
    let EU = null,
      cU = null,
      XU = null;
    const dU = new Map,
      HU = new Set;

    function sU() {
      const UU = "static/media/iconpack.edc28d1e9c454a49.bin";
      return XU ??= (async () => {
        const pU = await fetch(`${aU.p}${UU}`, {
          priority: "low"
        });
        if (!pU.ok) throw new Error(`HTTP ${pU.status}`);
        const XU = await pU.blob(),
          dU = new DataView(await XU.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          HU = JSON.parse(await XU.slice(4, 4 + dU).text());
        let sU = 4 + dU;
        const hU = UU => {
            const pU = new Map;
            for (const [aU, EU] of UU) pU.set(aU, {
              start: sU,
              end: sU + EU
            }), sU += EU;
            return pU
          },
          DU = hU(HU.blocks),
          vU = hU(HU.items);
        if (sU !== XU.size) throw new Error(`its header lists ${sU} bytes of its ${XU.size}`);
        return EU = XU, cU = {
          blocks: DU,
          items: vU
        }, !0
      })().catch((UU => (XU = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", UU), !1))), XU
    }

    function hU(UU, pU, aU) {
      if (null === aU) return null;
      const XU = `${UU}/${pU}`;
      if (null === EU || null === cU) return HU.add(XU), aU;
      const sU = dU.get(XU);
      if (void 0 !== sU) return sU;
      const hU = cU[UU].get(pU);
      if (void 0 === hU || HU.has(XU)) return aU;
      const DU = URL.createObjectURL(EU.slice(hU.start, hU.end, "image/png"));
      return dU.set(XU, DU), DU
    }

    function DU(UU, pU) {
      return hU("blocks", UU, pU)
    }

    function vU(UU, pU) {
      return hU("items", UU, pU)
    }

    function AU() {
      return null === EU ? 0 : Math.round(EU.size / 1024)
    }
  },
  40100: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(951);

    function cU(UU) {
      return [Math.max(EU.f.maxChunkHorizAddDistance, UU[0]), Math.max(EU.f.maxChunkVertAddDistance, UU[1])]
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);