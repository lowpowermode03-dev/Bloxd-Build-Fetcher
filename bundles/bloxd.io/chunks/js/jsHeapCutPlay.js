export const id = 54;
export const ids = [54, 353];
export const modules = {
  45222: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => FD,
      defaultPackChunkKib: () => wD,
      sendJsHeapCutReport: () => MD,
      startJsHeapCutReport: () => bD
    });
    var cD = aD(875),
      mD = aD(2048),
      kD = aD(2057),
      TD = aD(2053),
      vD = aD(1734),
      nD = aD(1815),
      sD = aD(3186),
      ID = aD(6603),
      uD = aD(28),
      yD = aD(42308),
      SD = aD(45137),
      CD = aD(45219);
    const FD = 9e4;
    let jD, VD = !1;
    const eD = new Map;

    function bD() {
      let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      VD || (VD = !0, (0, ID.g)() && ((0, vD.e)("resource", (DD => {
        WD(DD.name, DD.decodedBodySize)
      })), uD.l.subscribe("gameJoined", (() => {
        clearTimeout(jD)
      })), uD.l.subscribe("gamePlayable", (() => {
        clearTimeout(jD), jD = setTimeout(MD, FD)
      })), null !== DD && (jD = setTimeout(MD, Math.max(0, FD - (performance.now() - DD))))))
    }

    function WD(DD, ED) {
      const aD = DD.split("?")[0];
      var cD;
      aD.endsWith(".js") && void 0 !== ED && Number.isFinite(ED) && eD.set(aD, Math.max(null !== (cD = eD.get(aD)) && void 0 !== cD ? cD : 0, ED))
    }

    function wD() {
      var DD;
      if (null === (0, sD.m)()) return 0;
      for (const cD of performance.getEntriesByType("resource")) WD(cD.name, cD.decodedBodySize);
      const ED = (null !== (DD = (0, sD.d)()) && void 0 !== DD ? DD : []).filter((DD => DD.endsWith(".js")));
      let aD = 0;
      for (const [cD, mD] of eD) {
        (ED.length > 0 ? ED.some((DD => cD.endsWith(DD))) : cD.includes("defaultTexturePack")) && (aD += mD)
      }
      return 0 === aD ? null : Math.round(aD / 1024)
    }

    function MD() {
      const DD = (0, SD.e)();
      if (null === DD || null === (0, nD.e)().websocketUrl) return;
      const ED = (0, mD.c)(),
        aD = (DD, aD) => {
          (0, kD.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: DD,
            durationMs: (0, TD.c)(aD, cD.Kb),
            ...ED
          })
        },
        vD = wD();
      null !== vD && aD("default_pack_chunk_kib", vD), aD("icon_pack_kib", (0, CD.iconPackKib)()), aD("footprint_estimate_mib", Math.round(DD / yD.e))
    }
  },
  39973: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      g: () => kD,
      i: () => TD
    });
    var cD = aD(39841);
    let mD = null;

    function kD(DD) {
      mD = null === DD ? null : {
        ...DD
      }
    }

    function TD(DD) {
      return null === mD ? DD : {
        horizontal: Math.min(DD.horizontal, mD.horizontal),
        vertical: Math.min(DD.vertical, mD.vertical)
      }
    }

    function vD(DD) {
      const [ED, aD] = (0, cD.d)(DD);
      return null === mD ? [ED, aD] : [Math.max(DD[0], Math.min(ED, mD.horizontal)), Math.max(DD[1], Math.min(aD, mD.vertical))]
    }
  },
  42308: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      e: () => mD,
      g: () => kD
    });
    const cD = 1024,
      mD = 1024 * cD;

    function kD(DD) {
      return (DD / mD).toFixed(1)
    }
  },
  45015: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => yD,
      e: () => vD,
      h: () => ID,
      k: () => TD,
      o: () => nD,
      q: () => uD
    });
    var cD = aD(6563);
    let mD = null,
      kD = null;

    function TD(DD, ED) {
      return mD = DD, kD = null, nD(ED), () => {
        mD === DD && (mD = null, kD = null)
      }
    }

    function vD() {
      return null === kD ? null : {
        ...kD
      }
    }

    function nD(DD) {
      var ED;
      null !== (ED = mD) && void 0 !== ED && ED(DD) && (kD = {
        ...DD
      })
    }
    const sD = 1;

    function ID() {
      return function(DD, ED) {
        return null === DD ? ED : null === ED ? DD : Math.min(DD, ED)
      }("undefined" === typeof location ? null : function(DD) {
        const ED = new URLSearchParams(DD).get("renderDistanceMax");
        if (null === ED || !/^\d{1,2}$/.test(ED)) return null;
        const aD = Number(ED);
        return aD >= 1 && aD <= 64 ? aD : null
      }(location.search), (0, cD.m)() ? sD : null)
    }

    function uD(DD, ED) {
      return null === ED ? DD : {
        horizontal: Math.min(DD.horizontal, ED),
        vertical: DD.vertical
      }
    }

    function yD(DD, ED) {
      return null === ED ? DD : uD(null !== DD && void 0 !== DD ? DD : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, ED)
    }
  },
  42743: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      g: () => kD,
      j: () => TD
    });
    var cD = aD(42308);
    const mD = {
      horizontal: 2,
      vertical: 2
    };

    function kD(DD) {
      return DD()
    }

    function TD(DD, ED) {
      return null === ED ? DD : {
        horizontal: Math.min(DD.horizontal, ED.horizontal),
        vertical: Math.min(DD.vertical, ED.vertical)
      }
    }
    class vD {
      constructor(DD, ED, aD, cD) {
        let kD = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = DD, this.signals = ED, this.clock = aD, this.onCeiling = cD, this.log = kD, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = DD => this.pacing() || this.held ? new Promise(((ED, aD) => {
          this.queue.push((() => {
            let cD;
            try {
              cD = DD()
            } catch (mD) {
              cD = Promise.reject(mD)
            }
            return cD.then(ED, aD)
          })), this.pump()
        })) : DD(), this.ceiling = DD ? {
          ...mD
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const DD = this.reachableTarget();
        this.setCeiling(null !== DD && nD(mD, DD) ? null : {
          ...mD
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (DD ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(DD) {
        this.target = {
          ...DD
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
          generation: DD
        } = this;
        return ED => DD !== this.generation ? new Promise((() => {})) : this.pace(ED)
      }
      check() {
        if (null === this.joinedAt) return;
        const DD = this.clock.now(),
          ED = DD - this.joinedAt,
          aD = ED >= 36e4,
          cD = aD ? !this.gcHigh() : this.calm();
        ED >= 3e4 && this.signals.markBaseline(), DD - this.lastLogAt >= 3e4 && (this.lastLogAt = DD, this.logState(ED)), !this.loadsReleased && ED >= 18e4 && cD && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(ED/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: mD
        } = this, kD = this.reachableTarget(), TD = this.signals.sheds() > this.shedsAtJoin;
        if (TD && null !== mD && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(ED/1e3)} s after the join`)), null !== mD && null !== kD && !TD && cD && ED >= 9e4 && DD - this.lastStepAt >= 3e4) {
          var vD;
          const cD = function(DD, ED) {
            return DD.horizontal < ED.horizontal ? {
              horizontal: DD.horizontal + 1,
              vertical: DD.vertical
            } : DD.vertical < ED.vertical ? {
              horizontal: DD.horizontal,
              vertical: DD.vertical + 1
            } : null
          }(mD, kD);
          null === cD ? (this.lastStepAt = DD, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(ED/1e3)} s after the join`)) : (aD || (null !== (vD = this.signals.headroomBytes()) && void 0 !== vD ? vD : 1) > 0) && (this.lastStepAt = DD, this.rings++, this.setCeiling(nD(cD, kD) ? null : cD), this.log(`ring ${this.rings} up: render distance [${cD.horizontal}, ${cD.vertical}] of [${kD.horizontal}, ${kD.vertical}], ${Math.round(ED/1e3)} s after the join${aD?" (backstop)":""}`))
        }
        var sD;
        if (this.loadsReleased && (null === this.ceiling || TD)) return this.log(`done ${Math.round(ED/1e3)} s after the join: rings ${this.rings}`), null === (sD = this.stopCheck) || void 0 === sD || sD.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var DD;
        null === (DD = this.stopCheck) || void 0 === DD || DD.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(DD) {
        const ED = this.signals.gc(),
          aD = this.signals.headroomBytes(),
          mD = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(DD/1e3)} s: rings ${this.rings}, ceiling ${mD}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===ED?"-":ED.full30s}${!0===(null===ED||void 0===ED?void 0:ED.high)?" high":""}, headroom ` + (null === aD ? "-" : `${Math.round(aD/cD.e)} MiB`))
      }
      snapshot() {
        var DD, ED;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (DD = null === (ED = this.ceiling) || void 0 === ED ? void 0 : ED.horizontal) && void 0 !== DD ? DD : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const DD = this.signals.gc();
        return null === DD || DD.full30s <= 1 && !DD.high
      }
      gcHigh() {
        var DD;
        return !0 === (null === (DD = this.signals.gc()) || void 0 === DD ? void 0 : DD.high)
      }
      setCeiling(DD) {
        this.ceiling = DD, this.onCeiling(null === DD ? null : {
          ...DD
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var DD, ED, aD;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (DD = this.stopCheck) || void 0 === DD || DD.call(this), this.stopCheck = null, null !== this.ceiling && (ED = this.ceiling, aD = mD, ED.horizontal === aD.horizontal && ED.vertical === aD.vertical) || this.setCeiling({
          ...mD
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
        const DD = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!DD || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const DD = this.clock.now();
            if (this.pressureSince ??= DD, DD - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const DD = this.queue.shift();
          if (void 0 === DD) return;
          this.start(DD)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var DD;
        null === (DD = this.stopPump) || void 0 === DD || DD.call(this), this.stopPump = null
      }
      start(DD) {
        this.running++;
        const {
          generation: ED
        } = this;
        let aD = !1,
          cD = null;
        const mD = () => {
          var DD;
          aD || (aD = !0, null === (DD = cD) || void 0 === DD || DD(), ED === this.generation && (this.running--, this.pump()))
        };
        cD = this.clock.after(1e4, mD), DD().finally(mD)
      }
    }

    function nD(DD, ED) {
      return ED.horizontal <= DD.horizontal && ED.vertical <= DD.vertical
    }
  },
  45137: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => CD,
      e: () => yD,
      i: () => uD,
      k: () => SD
    });
    var cD = aD(6654),
      mD = aD(39973),
      kD = aD(6630),
      TD = aD(45015),
      vD = aD(42743);
    let nD = null,
      sD = null,
      ID = null;

    function uD(DD) {
      nD = DD, sD = null
    }

    function yD() {
      var DD, ED;
      return null !== (DD = null === (ED = nD) || void 0 === ED ? void 0 : ED.footprint()) && void 0 !== DD ? DD : null
    }

    function SD() {
      var DD;
      nD = null, sD = null, null === (DD = ID) || void 0 === DD || DD.sessionStopped()
    }

    function CD() {
      return ID ??= new vD.c((0, kD.i)(), {
        gc: () => {
          const DD = (0, cD.e)();
          return null === DD ? null : {
            full30s: DD.fullGcs30s(),
            high: null !== DD.highEpisode()
          }
        },
        resetBaseline: () => {
          sD = null
        },
        markBaseline: () => {
          sD ??= yD()
        },
        headroomBytes: () => {
          const DD = yD();
          return null === DD || null === sD ? null : sD + (0, kD.h)() - DD
        },
        sheds: () => {
          var DD, ED;
          return null !== (DD = null === (ED = nD) || void 0 === ED ? void 0 : ED.sheds()) && void 0 !== DD ? DD : 0
        },
        reachable: mD.i
      }, {
        now: () => performance.now(),
        after: (DD, ED) => {
          const aD = setTimeout(ED, DD);
          return () => {
            clearTimeout(aD)
          }
        }
      }, (() => {
        const DD = (0, TD.e)();
        null !== DD && (0, TD.o)(DD)
      }), (DD => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${DD}`)
      })), ID
    }
  },
  45219: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      iconPackKib: () => yD,
      loadIconPack: () => nD,
      packedBlockTexture: () => ID,
      packedItemSprite: () => uD
    });
    let cD = null,
      mD = null,
      kD = null;
    const TD = new Map,
      vD = new Set;

    function nD() {
      const DD = "static/media/iconpack.edc28d1e9c454a49.bin";
      return kD ??= (async () => {
        const ED = await fetch(`${aD.p}${DD}`, {
          priority: "low"
        });
        if (!ED.ok) throw new Error(`HTTP ${ED.status}`);
        const kD = await ED.blob(),
          TD = new DataView(await kD.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          vD = JSON.parse(await kD.slice(4, 4 + TD).text());
        let nD = 4 + TD;
        const sD = DD => {
            const ED = new Map;
            for (const [aD, cD] of DD) ED.set(aD, {
              start: nD,
              end: nD + cD
            }), nD += cD;
            return ED
          },
          ID = sD(vD.blocks),
          uD = sD(vD.items);
        if (nD !== kD.size) throw new Error(`its header lists ${nD} bytes of its ${kD.size}`);
        return cD = kD, mD = {
          blocks: ID,
          items: uD
        }, !0
      })().catch((DD => (kD = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", DD), !1))), kD
    }

    function sD(DD, ED, aD) {
      if (null === aD) return null;
      const kD = `${DD}/${ED}`;
      if (null === cD || null === mD) return vD.add(kD), aD;
      const nD = TD.get(kD);
      if (void 0 !== nD) return nD;
      const sD = mD[DD].get(ED);
      if (void 0 === sD || vD.has(kD)) return aD;
      const ID = URL.createObjectURL(cD.slice(sD.start, sD.end, "image/png"));
      return TD.set(kD, ID), ID
    }

    function ID(DD, ED) {
      return sD("blocks", DD, ED)
    }

    function uD(DD, ED) {
      return sD("items", DD, ED)
    }

    function yD() {
      return null === cD ? 0 : Math.round(cD.size / 1024)
    }
  },
  39841: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(879);

    function mD(DD) {
      return [Math.max(cD.f.maxChunkHorizAddDistance, DD[0]), Math.max(cD.f.maxChunkVertAddDistance, DD[1])]
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);