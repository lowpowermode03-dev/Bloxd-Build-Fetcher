export const id = 52;
export const ids = [52, 348];
export const modules = {
  44324: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => cI,
      defaultPackChunkKib: () => dI,
      sendJsHeapCutReport: () => CI,
      startJsHeapCutReport: () => pI
    });
    var AI = eI(894),
      XI = eI(1893),
      aI = eI(1897),
      KI = eI(1895),
      SI = eI(1636),
      fI = eI(1713),
      GI = eI(2958),
      uI = eI(5806),
      yI = eI(29),
      TI = eI(41442),
      HI = eI(44231),
      vI = eI(44315);
    const cI = 9e4;
    let JI, BI = !1;
    const hI = new Map;

    function pI() {
      let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      BI || (BI = !0, (0, uI.g)() && ((0, SI.b)("resource", (II => {
        zI(II.name, II.decodedBodySize)
      })), yI.i.subscribe("gameJoined", (() => {
        clearTimeout(JI)
      })), yI.i.subscribe("gamePlayable", (() => {
        clearTimeout(JI), JI = setTimeout(CI, cI)
      })), null !== II && (JI = setTimeout(CI, Math.max(0, cI - (performance.now() - II))))))
    }

    function zI(II, LI) {
      const eI = II.split("?")[0];
      var AI;
      eI.endsWith(".js") && void 0 !== LI && Number.isFinite(LI) && hI.set(eI, Math.max(null !== (AI = hI.get(eI)) && void 0 !== AI ? AI : 0, LI))
    }

    function dI() {
      var II;
      if (null === (0, GI.n)()) return 0;
      for (const AI of performance.getEntriesByType("resource")) zI(AI.name, AI.decodedBodySize);
      const LI = (null !== (II = (0, GI.c)()) && void 0 !== II ? II : []).filter((II => II.endsWith(".js")));
      let eI = 0;
      for (const [AI, XI] of hI) {
        (LI.length > 0 ? LI.some((II => AI.endsWith(II))) : AI.includes("defaultTexturePack")) && (eI += XI)
      }
      return 0 === eI ? null : Math.round(eI / 1024)
    }

    function CI() {
      const II = (0, HI.e)();
      if (null === II || null === (0, fI.d)().websocketUrl) return;
      const LI = (0, XI.c)(),
        eI = (II, eI) => {
          (0, aI.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: II,
            durationMs: (0, KI.c)(eI, AI.hb),
            ...LI
          })
        },
        SI = dI();
      null !== SI && eI("default_pack_chunk_kib", SI), eI("icon_pack_kib", (0, vI.iconPackKib)()), eI("footprint_estimate_mib", Math.round(II / TI.g))
    }
  },
  39122: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI,
      e: () => aI,
      g: () => KI
    });
    var AI = eI(38975);
    let XI = null;

    function aI(II) {
      XI = null === II ? null : {
        ...II
      }
    }

    function KI(II) {
      return null === XI ? II : {
        horizontal: Math.min(II.horizontal, XI.horizontal),
        vertical: Math.min(II.vertical, XI.vertical)
      }
    }

    function SI(II) {
      const [LI, eI] = (0, AI.b)(II);
      return null === XI ? [LI, eI] : [Math.max(II[0], Math.min(LI, XI.horizontal)), Math.max(II[1], Math.min(eI, XI.vertical))]
    }
  },
  41442: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      g: () => XI,
      i: () => aI
    });
    const AI = 1024,
      XI = 1024 * AI;

    function aI(II) {
      return (II / XI).toFixed(1)
    }
  },
  44127: (II, LI, eI) => {
    eI.d(LI, {
      c: () => TI,
      d: () => SI,
      h: () => uI,
      j: () => KI,
      n: () => fI,
      q: () => yI
    });
    var AI = eI(5763);
    let XI = null,
      aI = null;

    function KI(II, LI) {
      return XI = II, aI = null, fI(LI), () => {
        XI === II && (XI = null, aI = null)
      }
    }

    function SI() {
      return null === aI ? null : {
        ...aI
      }
    }

    function fI(II) {
      var LI;
      null !== (LI = XI) && void 0 !== LI && LI(II) && (aI = {
        ...II
      })
    }
    const GI = 1;

    function uI() {
      return function(II, LI) {
        return null === II ? LI : null === LI ? II : Math.min(II, LI)
      }("undefined" === typeof location ? null : function(II) {
        const LI = new URLSearchParams(II).get("renderDistanceMax");
        if (null === LI || !/^\d{1,2}$/.test(LI)) return null;
        const eI = Number(LI);
        return eI >= 1 && eI <= 64 ? eI : null
      }(location.search), (0, AI.m)() ? GI : null)
    }

    function yI(II, LI) {
      return null === LI ? II : {
        horizontal: Math.min(II.horizontal, LI),
        vertical: II.vertical
      }
    }

    function TI(II, LI) {
      return null === LI ? II : yI(null !== II && void 0 !== II ? II : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, LI)
    }
  },
  41863: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      c: () => aI,
      g: () => KI
    });
    var AI = eI(41442);
    const XI = {
      horizontal: 2,
      vertical: 2
    };

    function aI(II) {
      return II()
    }

    function KI(II, LI) {
      return null === LI ? II : {
        horizontal: Math.min(II.horizontal, LI.horizontal),
        vertical: Math.min(II.vertical, LI.vertical)
      }
    }
    class SI {
      constructor(II, LI, eI, AI) {
        let aI = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = II, this.signals = LI, this.clock = eI, this.onCeiling = AI, this.log = aI, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = II => this.pacing() || this.held ? new Promise(((LI, eI) => {
          this.queue.push((() => {
            let AI;
            try {
              AI = II()
            } catch (XI) {
              AI = Promise.reject(XI)
            }
            return AI.then(LI, eI)
          })), this.pump()
        })) : II(), this.ceiling = II ? {
          ...XI
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const II = this.reachableTarget();
        this.setCeiling(null !== II && fI(XI, II) ? null : {
          ...XI
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let II = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (II ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(II) {
        this.target = {
          ...II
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
          generation: II
        } = this;
        return LI => II !== this.generation ? new Promise((() => {})) : this.pace(LI)
      }
      check() {
        if (null === this.joinedAt) return;
        const II = this.clock.now(),
          LI = II - this.joinedAt,
          eI = LI >= 36e4,
          AI = eI ? !this.gcHigh() : this.calm();
        LI >= 3e4 && this.signals.markBaseline(), II - this.lastLogAt >= 3e4 && (this.lastLogAt = II, this.logState(LI)), !this.loadsReleased && LI >= 18e4 && AI && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(LI/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: XI
        } = this, aI = this.reachableTarget(), KI = this.signals.sheds() > this.shedsAtJoin;
        if (KI && null !== XI && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(LI/1e3)} s after the join`)), null !== XI && null !== aI && !KI && AI && LI >= 9e4 && II - this.lastStepAt >= 3e4) {
          var SI;
          const AI = function(II, LI) {
            return II.horizontal < LI.horizontal ? {
              horizontal: II.horizontal + 1,
              vertical: II.vertical
            } : II.vertical < LI.vertical ? {
              horizontal: II.horizontal,
              vertical: II.vertical + 1
            } : null
          }(XI, aI);
          null === AI ? (this.lastStepAt = II, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(LI/1e3)} s after the join`)) : (eI || (null !== (SI = this.signals.headroomBytes()) && void 0 !== SI ? SI : 1) > 0) && (this.lastStepAt = II, this.rings++, this.setCeiling(fI(AI, aI) ? null : AI), this.log(`ring ${this.rings} up: render distance [${AI.horizontal}, ${AI.vertical}] of [${aI.horizontal}, ${aI.vertical}], ${Math.round(LI/1e3)} s after the join${eI?" (backstop)":""}`))
        }
        var GI;
        if (this.loadsReleased && (null === this.ceiling || KI)) return this.log(`done ${Math.round(LI/1e3)} s after the join: rings ${this.rings}`), null === (GI = this.stopCheck) || void 0 === GI || GI.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var II;
        null === (II = this.stopCheck) || void 0 === II || II.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(II) {
        const LI = this.signals.gc(),
          eI = this.signals.headroomBytes(),
          XI = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(II/1e3)} s: rings ${this.rings}, ceiling ${XI}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===LI?"-":LI.full30s}${!0===(null===LI||void 0===LI?void 0:LI.high)?" high":""}, headroom ` + (null === eI ? "-" : `${Math.round(eI/AI.g)} MiB`))
      }
      snapshot() {
        var II, LI;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (II = null === (LI = this.ceiling) || void 0 === LI ? void 0 : LI.horizontal) && void 0 !== II ? II : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const II = this.signals.gc();
        return null === II || II.full30s <= 1 && !II.high
      }
      gcHigh() {
        var II;
        return !0 === (null === (II = this.signals.gc()) || void 0 === II ? void 0 : II.high)
      }
      setCeiling(II) {
        this.ceiling = II, this.onCeiling(null === II ? null : {
          ...II
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var II, LI, eI;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (II = this.stopCheck) || void 0 === II || II.call(this), this.stopCheck = null, null !== this.ceiling && (LI = this.ceiling, eI = XI, LI.horizontal === eI.horizontal && LI.vertical === eI.vertical) || this.setCeiling({
          ...XI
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
        const II = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!II || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const II = this.clock.now();
            if (this.pressureSince ??= II, II - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const II = this.queue.shift();
          if (void 0 === II) return;
          this.start(II)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var II;
        null === (II = this.stopPump) || void 0 === II || II.call(this), this.stopPump = null
      }
      start(II) {
        this.running++;
        const {
          generation: LI
        } = this;
        let eI = !1,
          AI = null;
        const XI = () => {
          var II;
          eI || (eI = !0, null === (II = AI) || void 0 === II || II(), LI === this.generation && (this.running--, this.pump()))
        };
        AI = this.clock.after(1e4, XI), II().finally(XI)
      }
    }

    function fI(II, LI) {
      return LI.horizontal <= II.horizontal && LI.vertical <= II.vertical
    }
  },
  44231: (II, LI, eI) => {
    eI.d(LI, {
      c: () => vI,
      e: () => TI,
      h: () => yI,
      i: () => HI
    });
    var AI = eI(5855),
      XI = eI(39122),
      aI = eI(5834),
      KI = eI(44127),
      SI = eI(41863);
    let fI = null,
      GI = null,
      uI = null;

    function yI(II) {
      fI = II, GI = null
    }

    function TI() {
      var II, LI;
      return null !== (II = null === (LI = fI) || void 0 === LI ? void 0 : LI.footprint()) && void 0 !== II ? II : null
    }

    function HI() {
      var II;
      fI = null, GI = null, null === (II = uI) || void 0 === II || II.sessionStopped()
    }

    function vI() {
      return uI ??= new SI.b((0, aI.m)(), {
        gc: () => {
          const II = (0, AI.e)();
          return null === II ? null : {
            full30s: II.fullGcs30s(),
            high: null !== II.highEpisode()
          }
        },
        resetBaseline: () => {
          GI = null
        },
        markBaseline: () => {
          GI ??= TI()
        },
        headroomBytes: () => {
          const II = TI();
          return null === II || null === GI ? null : GI + (0, aI.l)() - II
        },
        sheds: () => {
          var II, LI;
          return null !== (II = null === (LI = fI) || void 0 === LI ? void 0 : LI.sheds()) && void 0 !== II ? II : 0
        },
        reachable: XI.g
      }, {
        now: () => performance.now(),
        after: (II, LI) => {
          const eI = setTimeout(LI, II);
          return () => {
            clearTimeout(eI)
          }
        }
      }, (() => {
        const II = (0, KI.d)();
        null !== II && (0, KI.n)(II)
      }), (II => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${II}`)
      })), uI
    }
  },
  44315: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      iconPackKib: () => TI,
      loadIconPack: () => fI,
      packedBlockTexture: () => uI,
      packedItemSprite: () => yI
    });
    let AI = null,
      XI = null,
      aI = null;
    const KI = new Map,
      SI = new Set;

    function fI() {
      const II = "static/media/iconpack.9b4697e6c1340f86.bin";
      return aI ??= (async () => {
        const LI = await fetch(`${eI.p}${II}`, {
          priority: "low"
        });
        if (!LI.ok) throw new Error(`HTTP ${LI.status}`);
        const aI = await LI.blob(),
          KI = new DataView(await aI.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          SI = JSON.parse(await aI.slice(4, 4 + KI).text());
        let fI = 4 + KI;
        const GI = II => {
            const LI = new Map;
            for (const [eI, AI] of II) LI.set(eI, {
              start: fI,
              end: fI + AI
            }), fI += AI;
            return LI
          },
          uI = GI(SI.blocks),
          yI = GI(SI.items);
        if (fI !== aI.size) throw new Error(`its header lists ${fI} bytes of its ${aI.size}`);
        return AI = aI, XI = {
          blocks: uI,
          items: yI
        }, !0
      })().catch((II => (aI = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", II), !1))), aI
    }

    function GI(II, LI, eI) {
      if (null === eI) return null;
      const aI = `${II}/${LI}`;
      if (null === AI || null === XI) return SI.add(aI), eI;
      const fI = KI.get(aI);
      if (void 0 !== fI) return fI;
      const GI = XI[II].get(LI);
      if (void 0 === GI || SI.has(aI)) return eI;
      const uI = URL.createObjectURL(AI.slice(GI.start, GI.end, "image/png"));
      return KI.set(aI, uI), uI
    }

    function uI(II, LI) {
      return GI("blocks", II, LI)
    }

    function yI(II, LI) {
      return GI("items", II, LI)
    }

    function TI() {
      return null === AI ? 0 : Math.round(AI.size / 1024)
    }
  },
  38975: (II, LI, eI) => {
    eI.d(LI, {
      b: () => XI
    });
    var AI = eI(896);

    function XI(II) {
      return [Math.max(AI.i.maxChunkHorizAddDistance, II[0]), Math.max(AI.i.maxChunkVertAddDistance, II[1])]
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);