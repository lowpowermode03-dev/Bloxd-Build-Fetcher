export const id = 54;
export const ids = [54, 351];
export const modules = {
  44876: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => tK,
      defaultPackChunkKib: () => qK,
      sendJsHeapCutReport: () => gK,
      startJsHeapCutReport: () => uK
    });
    var pK = iK(857),
      aK = iK(2009),
      AK = iK(2014),
      XK = iK(2011),
      VK = iK(1711),
      rK = iK(1787),
      QK = iK(3178),
      WK = iK(6566),
      UK = iK(29),
      vK = iK(42027),
      sK = iK(44787),
      jK = iK(44871);
    const tK = 9e4;
    let RK, cK = !1;
    const PK = new Map;

    function uK() {
      let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      cK || (cK = !0, (0, WK.g)() && ((0, VK.d)("resource", (KK => {
        YK(KK.name, KK.decodedBodySize)
      })), UK.m.subscribe("gameJoined", (() => {
        clearTimeout(RK)
      })), UK.m.subscribe("gamePlayable", (() => {
        clearTimeout(RK), RK = setTimeout(gK, tK)
      })), null !== KK && (RK = setTimeout(gK, Math.max(0, tK - (performance.now() - KK))))))
    }

    function YK(KK, wK) {
      const iK = KK.split("?")[0];
      var pK;
      iK.endsWith(".js") && void 0 !== wK && Number.isFinite(wK) && PK.set(iK, Math.max(null !== (pK = PK.get(iK)) && void 0 !== pK ? pK : 0, wK))
    }

    function qK() {
      var KK;
      if (null === (0, QK.l)()) return 0;
      for (const pK of performance.getEntriesByType("resource")) YK(pK.name, pK.decodedBodySize);
      const wK = (null !== (KK = (0, QK.b)()) && void 0 !== KK ? KK : []).filter((KK => KK.endsWith(".js")));
      let iK = 0;
      for (const [pK, aK] of PK) {
        (wK.length > 0 ? wK.some((KK => pK.endsWith(KK))) : pK.includes("defaultTexturePack")) && (iK += aK)
      }
      return 0 === iK ? null : Math.round(iK / 1024)
    }

    function gK() {
      const KK = (0, sK.f)();
      if (null === KK || null === (0, rK.b)().websocketUrl) return;
      const wK = (0, aK.b)(),
        iK = (KK, iK) => {
          (0, AK.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: KK,
            durationMs: (0, XK.c)(iK, pK.Db),
            ...wK
          })
        },
        VK = qK();
      null !== VK && iK("default_pack_chunk_kib", VK), iK("icon_pack_kib", (0, jK.iconPackKib)()), iK("footprint_estimate_mib", Math.round(KK / vK.e))
    }
  },
  39707: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      h: () => AK,
      l: () => XK
    });
    var pK = iK(39586);
    let aK = null;

    function AK(KK) {
      aK = null === KK ? null : {
        ...KK
      }
    }

    function XK(KK) {
      return null === aK ? KK : {
        horizontal: Math.min(KK.horizontal, aK.horizontal),
        vertical: Math.min(KK.vertical, aK.vertical)
      }
    }

    function VK(KK) {
      const [wK, iK] = (0, pK.b)(KK);
      return null === aK ? [wK, iK] : [Math.max(KK[0], Math.min(wK, aK.horizontal)), Math.max(KK[1], Math.min(iK, aK.vertical))]
    }
  },
  42027: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      e: () => aK,
      h: () => AK
    });
    const pK = 1024,
      aK = 1024 * pK;

    function AK(KK) {
      return (KK / aK).toFixed(1)
    }
  },
  44665: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => vK,
      h: () => VK,
      j: () => WK,
      k: () => XK,
      m: () => rK,
      p: () => UK
    });
    var pK = iK(6520);
    let aK = null,
      AK = null;

    function XK(KK, wK) {
      return aK = KK, AK = null, rK(wK), () => {
        aK === KK && (aK = null, AK = null)
      }
    }

    function VK() {
      return null === AK ? null : {
        ...AK
      }
    }

    function rK(KK) {
      var wK;
      null !== (wK = aK) && void 0 !== wK && wK(KK) && (AK = {
        ...KK
      })
    }
    const QK = 1;

    function WK() {
      return function(KK, wK) {
        return null === KK ? wK : null === wK ? KK : Math.min(KK, wK)
      }("undefined" === typeof location ? null : function(KK) {
        const wK = new URLSearchParams(KK).get("renderDistanceMax");
        if (null === wK || !/^\d{1,2}$/.test(wK)) return null;
        const iK = Number(wK);
        return iK >= 1 && iK <= 64 ? iK : null
      }(location.search), (0, pK.j)() ? QK : null)
    }

    function UK(KK, wK) {
      return null === wK ? KK : {
        horizontal: Math.min(KK.horizontal, wK),
        vertical: KK.vertical
      }
    }

    function vK(KK, wK) {
      return null === wK ? KK : UK(null !== KK && void 0 !== KK ? KK : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, wK)
    }
  },
  42444: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => VK,
      h: () => AK,
      i: () => XK
    });
    var pK = iK(42027);
    const aK = {
      horizontal: 2,
      vertical: 2
    };

    function AK(KK) {
      return KK()
    }

    function XK(KK, wK) {
      return null === wK ? KK : {
        horizontal: Math.min(KK.horizontal, wK.horizontal),
        vertical: Math.min(KK.vertical, wK.vertical)
      }
    }
    class VK {
      constructor(KK, wK, iK, pK) {
        let AK = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = KK, this.signals = wK, this.clock = iK, this.onCeiling = pK, this.log = AK, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = KK => this.pacing() || this.held ? new Promise(((wK, iK) => {
          this.queue.push((() => {
            let pK;
            try {
              pK = KK()
            } catch (aK) {
              pK = Promise.reject(aK)
            }
            return pK.then(wK, iK)
          })), this.pump()
        })) : KK(), this.ceiling = KK ? {
          ...aK
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const KK = this.reachableTarget();
        this.setCeiling(null !== KK && rK(aK, KK) ? null : {
          ...aK
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (KK ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(KK) {
        this.target = {
          ...KK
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
          generation: KK
        } = this;
        return wK => KK !== this.generation ? new Promise((() => {})) : this.pace(wK)
      }
      check() {
        if (null === this.joinedAt) return;
        const KK = this.clock.now(),
          wK = KK - this.joinedAt,
          iK = wK >= 36e4,
          pK = iK ? !this.gcHigh() : this.calm();
        wK >= 3e4 && this.signals.markBaseline(), KK - this.lastLogAt >= 3e4 && (this.lastLogAt = KK, this.logState(wK)), !this.loadsReleased && wK >= 18e4 && pK && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(wK/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: aK
        } = this, AK = this.reachableTarget(), XK = this.signals.sheds() > this.shedsAtJoin;
        if (XK && null !== aK && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(wK/1e3)} s after the join`)), null !== aK && null !== AK && !XK && pK && wK >= 9e4 && KK - this.lastStepAt >= 3e4) {
          var VK;
          const pK = function(KK, wK) {
            return KK.horizontal < wK.horizontal ? {
              horizontal: KK.horizontal + 1,
              vertical: KK.vertical
            } : KK.vertical < wK.vertical ? {
              horizontal: KK.horizontal,
              vertical: KK.vertical + 1
            } : null
          }(aK, AK);
          null === pK ? (this.lastStepAt = KK, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(wK/1e3)} s after the join`)) : (iK || (null !== (VK = this.signals.headroomBytes()) && void 0 !== VK ? VK : 1) > 0) && (this.lastStepAt = KK, this.rings++, this.setCeiling(rK(pK, AK) ? null : pK), this.log(`ring ${this.rings} up: render distance [${pK.horizontal}, ${pK.vertical}] of [${AK.horizontal}, ${AK.vertical}], ${Math.round(wK/1e3)} s after the join${iK?" (backstop)":""}`))
        }
        var QK;
        if (this.loadsReleased && (null === this.ceiling || XK)) return this.log(`done ${Math.round(wK/1e3)} s after the join: rings ${this.rings}`), null === (QK = this.stopCheck) || void 0 === QK || QK.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var KK;
        null === (KK = this.stopCheck) || void 0 === KK || KK.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(KK) {
        const wK = this.signals.gc(),
          iK = this.signals.headroomBytes(),
          aK = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(KK/1e3)} s: rings ${this.rings}, ceiling ${aK}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===wK?"-":wK.full30s}${!0===(null===wK||void 0===wK?void 0:wK.high)?" high":""}, headroom ` + (null === iK ? "-" : `${Math.round(iK/pK.e)} MiB`))
      }
      snapshot() {
        var KK, wK;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (KK = null === (wK = this.ceiling) || void 0 === wK ? void 0 : wK.horizontal) && void 0 !== KK ? KK : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const KK = this.signals.gc();
        return null === KK || KK.full30s <= 1 && !KK.high
      }
      gcHigh() {
        var KK;
        return !0 === (null === (KK = this.signals.gc()) || void 0 === KK ? void 0 : KK.high)
      }
      setCeiling(KK) {
        this.ceiling = KK, this.onCeiling(null === KK ? null : {
          ...KK
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var KK, wK, iK;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (KK = this.stopCheck) || void 0 === KK || KK.call(this), this.stopCheck = null, null !== this.ceiling && (wK = this.ceiling, iK = aK, wK.horizontal === iK.horizontal && wK.vertical === iK.vertical) || this.setCeiling({
          ...aK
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
        const KK = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!KK || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const KK = this.clock.now();
            if (this.pressureSince ??= KK, KK - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const KK = this.queue.shift();
          if (void 0 === KK) return;
          this.start(KK)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var KK;
        null === (KK = this.stopPump) || void 0 === KK || KK.call(this), this.stopPump = null
      }
      start(KK) {
        this.running++;
        const {
          generation: wK
        } = this;
        let iK = !1,
          pK = null;
        const aK = () => {
          var KK;
          iK || (iK = !0, null === (KK = pK) || void 0 === KK || KK(), wK === this.generation && (this.running--, this.pump()))
        };
        pK = this.clock.after(1e4, aK), KK().finally(aK)
      }
    }

    function rK(KK, wK) {
      return wK.horizontal <= KK.horizontal && wK.vertical <= KK.vertical
    }
  },
  44787: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => jK,
      f: () => vK,
      g: () => UK,
      h: () => sK
    });
    var pK = iK(6614),
      aK = iK(39707),
      AK = iK(6591),
      XK = iK(44665),
      VK = iK(42444);
    let rK = null,
      QK = null,
      WK = null;

    function UK(KK) {
      rK = KK, QK = null
    }

    function vK() {
      var KK, wK;
      return null !== (KK = null === (wK = rK) || void 0 === wK ? void 0 : wK.footprint()) && void 0 !== KK ? KK : null
    }

    function sK() {
      var KK;
      rK = null, QK = null, null === (KK = WK) || void 0 === KK || KK.sessionStopped()
    }

    function jK() {
      return WK ??= new VK.d((0, AK.n)(), {
        gc: () => {
          const KK = (0, pK.b)();
          return null === KK ? null : {
            full30s: KK.fullGcs30s(),
            high: null !== KK.highEpisode()
          }
        },
        resetBaseline: () => {
          QK = null
        },
        markBaseline: () => {
          QK ??= vK()
        },
        headroomBytes: () => {
          const KK = vK();
          return null === KK || null === QK ? null : QK + (0, AK.k)() - KK
        },
        sheds: () => {
          var KK, wK;
          return null !== (KK = null === (wK = rK) || void 0 === wK ? void 0 : wK.sheds()) && void 0 !== KK ? KK : 0
        },
        reachable: aK.l
      }, {
        now: () => performance.now(),
        after: (KK, wK) => {
          const iK = setTimeout(wK, KK);
          return () => {
            clearTimeout(iK)
          }
        }
      }, (() => {
        const KK = (0, XK.h)();
        null !== KK && (0, XK.m)(KK)
      }), (KK => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${KK}`)
      })), WK
    }
  },
  44871: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      iconPackKib: () => vK,
      loadIconPack: () => rK,
      packedBlockTexture: () => WK,
      packedItemSprite: () => UK
    });
    let pK = null,
      aK = null,
      AK = null;
    const XK = new Map,
      VK = new Set;

    function rK() {
      const KK = "static/media/iconpack.edc28d1e9c454a49.bin";
      return AK ??= (async () => {
        const wK = await fetch(`${iK.p}${KK}`, {
          priority: "low"
        });
        if (!wK.ok) throw new Error(`HTTP ${wK.status}`);
        const AK = await wK.blob(),
          XK = new DataView(await AK.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          VK = JSON.parse(await AK.slice(4, 4 + XK).text());
        let rK = 4 + XK;
        const QK = KK => {
            const wK = new Map;
            for (const [iK, pK] of KK) wK.set(iK, {
              start: rK,
              end: rK + pK
            }), rK += pK;
            return wK
          },
          WK = QK(VK.blocks),
          UK = QK(VK.items);
        if (rK !== AK.size) throw new Error(`its header lists ${rK} bytes of its ${AK.size}`);
        return pK = AK, aK = {
          blocks: WK,
          items: UK
        }, !0
      })().catch((KK => (AK = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", KK), !1))), AK
    }

    function QK(KK, wK, iK) {
      if (null === iK) return null;
      const AK = `${KK}/${wK}`;
      if (null === pK || null === aK) return VK.add(AK), iK;
      const rK = XK.get(AK);
      if (void 0 !== rK) return rK;
      const QK = aK[KK].get(wK);
      if (void 0 === QK || VK.has(AK)) return iK;
      const WK = URL.createObjectURL(pK.slice(QK.start, QK.end, "image/png"));
      return XK.set(AK, WK), WK
    }

    function WK(KK, wK) {
      return QK("blocks", KK, wK)
    }

    function UK(KK, wK) {
      return QK("items", KK, wK)
    }

    function vK() {
      return null === pK ? 0 : Math.round(pK.size / 1024)
    }
  },
  39586: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => aK
    });
    var pK = iK(866);

    function aK(KK) {
      return [Math.max(pK.k.maxChunkHorizAddDistance, KK[0]), Math.max(pK.k.maxChunkVertAddDistance, KK[1])]
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);