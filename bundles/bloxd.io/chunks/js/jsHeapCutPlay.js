export const id = 52;
export const ids = [52, 343];
export const modules = {
  43927: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => eE,
      defaultPackChunkKib: () => yE,
      sendJsHeapCutReport: () => bE,
      startJsHeapCutReport: () => JE
    });
    var uE = XE(937),
      OE = XE(2021),
      pE = XE(2030),
      lE = XE(2027),
      UE = XE(1747),
      DE = XE(1817),
      qE = XE(2996),
      CE = XE(5976),
      IE = XE(33),
      cE = XE(41090),
      LE = XE(43851),
      ME = XE(43925);
    const eE = 9e4;
    let AE, PE = !1;
    const oE = new Map;

    function JE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      PE || (PE = !0, (0, CE.h)() && ((0, UE.e)("resource", (EE => {
        TE(EE.name, EE.decodedBodySize)
      })), IE.n.subscribe("gameJoined", (() => {
        clearTimeout(AE)
      })), IE.n.subscribe("gamePlayable", (() => {
        clearTimeout(AE), AE = setTimeout(bE, eE)
      })), null !== EE && (AE = setTimeout(bE, Math.max(0, eE - (performance.now() - EE))))))
    }

    function TE(EE, mE) {
      const XE = EE.split("?")[0];
      var uE;
      XE.endsWith(".js") && void 0 !== mE && Number.isFinite(mE) && oE.set(XE, Math.max(null !== (uE = oE.get(XE)) && void 0 !== uE ? uE : 0, mE))
    }

    function yE() {
      var EE;
      if (null === (0, qE.j)()) return 0;
      for (const uE of performance.getEntriesByType("resource")) TE(uE.name, uE.decodedBodySize);
      const mE = (null !== (EE = (0, qE.c)()) && void 0 !== EE ? EE : []).filter((EE => EE.endsWith(".js")));
      let XE = 0;
      for (const [uE, OE] of oE) {
        (mE.length > 0 ? mE.some((EE => uE.endsWith(EE))) : uE.includes("defaultTexturePack")) && (XE += OE)
      }
      return 0 === XE ? null : Math.round(XE / 1024)
    }

    function bE() {
      const EE = (0, LE.f)();
      if (null === EE || null === (0, DE.d)().websocketUrl) return;
      const mE = (0, OE.b)(),
        XE = (EE, XE) => {
          (0, pE.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: EE,
            durationMs: (0, lE.d)(XE, uE.kb),
            ...mE
          })
        },
        UE = yE();
      null !== UE && XE("default_pack_chunk_kib", UE), XE("icon_pack_kib", (0, ME.iconPackKib)()), XE("footprint_estimate_mib", Math.round(EE / cE.f))
    }
  },
  38752: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      f: () => pE,
      j: () => lE
    });
    var uE = XE(38573);
    let OE = null;

    function pE(EE) {
      OE = null === EE ? null : {
        ...EE
      }
    }

    function lE(EE) {
      return null === OE ? EE : {
        horizontal: Math.min(EE.horizontal, OE.horizontal),
        vertical: Math.min(EE.vertical, OE.vertical)
      }
    }

    function UE(EE) {
      const [mE, XE] = (0, uE.d)(EE);
      return null === OE ? [mE, XE] : [Math.max(EE[0], Math.min(mE, OE.horizontal)), Math.max(EE[1], Math.min(XE, OE.vertical))]
    }
  },
  41090: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE,
      f: () => OE,
      h: () => pE
    });
    const uE = 1024,
      OE = 1024 * uE;

    function pE(EE) {
      return (EE / OE).toFixed(1)
    }
  },
  43741: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => cE,
      e: () => UE,
      g: () => CE,
      h: () => lE,
      l: () => DE,
      p: () => IE
    });
    var uE = XE(5828);
    let OE = null,
      pE = null;

    function lE(EE, mE) {
      return OE = EE, pE = null, DE(mE), () => {
        OE === EE && (OE = null, pE = null)
      }
    }

    function UE() {
      return null === pE ? null : {
        ...pE
      }
    }

    function DE(EE) {
      var mE;
      null !== (mE = OE) && void 0 !== mE && mE(EE) && (pE = {
        ...EE
      })
    }
    const qE = 1;

    function CE() {
      return function(EE, mE) {
        return null === EE ? mE : null === mE ? EE : Math.min(EE, mE)
      }("undefined" === typeof location ? null : function(EE) {
        const mE = new URLSearchParams(EE).get("renderDistanceMax");
        if (null === mE || !/^\d{1,2}$/.test(mE)) return null;
        const XE = Number(mE);
        return XE >= 1 && XE <= 64 ? XE : null
      }(location.search), (0, uE.j)() ? qE : null)
    }

    function IE(EE, mE) {
      return null === mE ? EE : {
        horizontal: Math.min(EE.horizontal, mE),
        vertical: EE.vertical
      }
    }

    function cE(EE, mE) {
      return null === mE ? EE : IE(null !== EE && void 0 !== EE ? EE : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, mE)
    }
  },
  41467: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      c: () => pE,
      e: () => lE
    });
    var uE = XE(41090);
    const OE = {
      horizontal: 2,
      vertical: 2
    };

    function pE(EE) {
      return EE()
    }

    function lE(EE, mE) {
      return null === mE ? EE : {
        horizontal: Math.min(EE.horizontal, mE.horizontal),
        vertical: Math.min(EE.vertical, mE.vertical)
      }
    }
    class UE {
      constructor(EE, mE, XE, uE) {
        let pE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = EE, this.signals = mE, this.clock = XE, this.onCeiling = uE, this.log = pE, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = EE => this.pacing() || this.held ? new Promise(((mE, XE) => {
          this.queue.push((() => {
            let uE;
            try {
              uE = EE()
            } catch (OE) {
              uE = Promise.reject(OE)
            }
            return uE.then(mE, XE)
          })), this.pump()
        })) : EE(), this.ceiling = EE ? {
          ...OE
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const EE = this.reachableTarget();
        this.setCeiling(null !== EE && DE(OE, EE) ? null : {
          ...OE
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (EE ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(EE) {
        this.target = {
          ...EE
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
          generation: EE
        } = this;
        return mE => EE !== this.generation ? new Promise((() => {})) : this.pace(mE)
      }
      check() {
        if (null === this.joinedAt) return;
        const EE = this.clock.now(),
          mE = EE - this.joinedAt,
          XE = mE >= 36e4,
          uE = XE ? !this.gcHigh() : this.calm();
        mE >= 3e4 && this.signals.markBaseline(), EE - this.lastLogAt >= 3e4 && (this.lastLogAt = EE, this.logState(mE)), !this.loadsReleased && mE >= 18e4 && uE && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(mE/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: OE
        } = this, pE = this.reachableTarget(), lE = this.signals.sheds() > this.shedsAtJoin;
        if (lE && null !== OE && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(mE/1e3)} s after the join`)), null !== OE && null !== pE && !lE && uE && mE >= 9e4 && EE - this.lastStepAt >= 3e4) {
          var UE;
          const uE = function(EE, mE) {
            return EE.horizontal < mE.horizontal ? {
              horizontal: EE.horizontal + 1,
              vertical: EE.vertical
            } : EE.vertical < mE.vertical ? {
              horizontal: EE.horizontal,
              vertical: EE.vertical + 1
            } : null
          }(OE, pE);
          null === uE ? (this.lastStepAt = EE, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(mE/1e3)} s after the join`)) : (XE || (null !== (UE = this.signals.headroomBytes()) && void 0 !== UE ? UE : 1) > 0) && (this.lastStepAt = EE, this.rings++, this.setCeiling(DE(uE, pE) ? null : uE), this.log(`ring ${this.rings} up: render distance [${uE.horizontal}, ${uE.vertical}] of [${pE.horizontal}, ${pE.vertical}], ${Math.round(mE/1e3)} s after the join${XE?" (backstop)":""}`))
        }
        var qE;
        if (this.loadsReleased && (null === this.ceiling || lE)) return this.log(`done ${Math.round(mE/1e3)} s after the join: rings ${this.rings}`), null === (qE = this.stopCheck) || void 0 === qE || qE.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var EE;
        null === (EE = this.stopCheck) || void 0 === EE || EE.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(EE) {
        const mE = this.signals.gc(),
          XE = this.signals.headroomBytes(),
          OE = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(EE/1e3)} s: rings ${this.rings}, ceiling ${OE}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===mE?"-":mE.full30s}${!0===(null===mE||void 0===mE?void 0:mE.high)?" high":""}, headroom ` + (null === XE ? "-" : `${Math.round(XE/uE.f)} MiB`))
      }
      snapshot() {
        var EE, mE;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (EE = null === (mE = this.ceiling) || void 0 === mE ? void 0 : mE.horizontal) && void 0 !== EE ? EE : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const EE = this.signals.gc();
        return null === EE || EE.full30s <= 1 && !EE.high
      }
      gcHigh() {
        var EE;
        return !0 === (null === (EE = this.signals.gc()) || void 0 === EE ? void 0 : EE.high)
      }
      setCeiling(EE) {
        this.ceiling = EE, this.onCeiling(null === EE ? null : {
          ...EE
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var EE, mE, XE;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (EE = this.stopCheck) || void 0 === EE || EE.call(this), this.stopCheck = null, null !== this.ceiling && (mE = this.ceiling, XE = OE, mE.horizontal === XE.horizontal && mE.vertical === XE.vertical) || this.setCeiling({
          ...OE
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
        const EE = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!EE || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const EE = this.clock.now();
            if (this.pressureSince ??= EE, EE - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const EE = this.queue.shift();
          if (void 0 === EE) return;
          this.start(EE)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var EE;
        null === (EE = this.stopPump) || void 0 === EE || EE.call(this), this.stopPump = null
      }
      start(EE) {
        this.running++;
        const {
          generation: mE
        } = this;
        let XE = !1,
          uE = null;
        const OE = () => {
          var EE;
          XE || (XE = !0, null === (EE = uE) || void 0 === EE || EE(), mE === this.generation && (this.running--, this.pump()))
        };
        uE = this.clock.after(1e4, OE), EE().finally(OE)
      }
    }

    function DE(EE, mE) {
      return mE.horizontal <= EE.horizontal && mE.vertical <= EE.vertical
    }
  },
  43851: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => ME,
      f: () => cE,
      h: () => IE,
      k: () => LE
    });
    var uE = XE(6030),
      OE = XE(38752),
      pE = XE(6005),
      lE = XE(43741),
      UE = XE(41467);
    let DE = null,
      qE = null,
      CE = null;

    function IE(EE) {
      DE = EE, qE = null
    }

    function cE() {
      var EE, mE;
      return null !== (EE = null === (mE = DE) || void 0 === mE ? void 0 : mE.footprint()) && void 0 !== EE ? EE : null
    }

    function LE() {
      var EE;
      DE = null, qE = null, null === (EE = CE) || void 0 === EE || EE.sessionStopped()
    }

    function ME() {
      return CE ??= new UE.b((0, pE.k)(), {
        gc: () => {
          const EE = (0, uE.d)();
          return null === EE ? null : {
            full30s: EE.fullGcs30s(),
            high: null !== EE.highEpisode()
          }
        },
        resetBaseline: () => {
          qE = null
        },
        markBaseline: () => {
          qE ??= cE()
        },
        headroomBytes: () => {
          const EE = cE();
          return null === EE || null === qE ? null : qE + (0, pE.h)() - EE
        },
        sheds: () => {
          var EE, mE;
          return null !== (EE = null === (mE = DE) || void 0 === mE ? void 0 : mE.sheds()) && void 0 !== EE ? EE : 0
        },
        reachable: OE.j
      }, {
        now: () => performance.now(),
        after: (EE, mE) => {
          const XE = setTimeout(mE, EE);
          return () => {
            clearTimeout(XE)
          }
        }
      }, (() => {
        const EE = (0, lE.e)();
        null !== EE && (0, lE.l)(EE)
      }), (EE => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${EE}`)
      })), CE
    }
  },
  43925: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      iconPackKib: () => cE,
      loadIconPack: () => DE,
      packedBlockTexture: () => CE,
      packedItemSprite: () => IE
    });
    let uE = null,
      OE = null,
      pE = null;
    const lE = new Map,
      UE = new Set;

    function DE() {
      const EE = "static/media/iconpack.d2e34e1b24e7103e.bin";
      return pE ??= (async () => {
        const mE = await fetch(`${XE.p}${EE}`, {
          priority: "low"
        });
        if (!mE.ok) throw new Error(`HTTP ${mE.status}`);
        const pE = await mE.blob(),
          lE = new DataView(await pE.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          UE = JSON.parse(await pE.slice(4, 4 + lE).text());
        let DE = 4 + lE;
        const qE = EE => {
            const mE = new Map;
            for (const [XE, uE] of EE) mE.set(XE, {
              start: DE,
              end: DE + uE
            }), DE += uE;
            return mE
          },
          CE = qE(UE.blocks),
          IE = qE(UE.items);
        if (DE !== pE.size) throw new Error(`its header lists ${DE} bytes of its ${pE.size}`);
        return uE = pE, OE = {
          blocks: CE,
          items: IE
        }, !0
      })().catch((EE => (pE = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", EE), !1))), pE
    }

    function qE(EE, mE, XE) {
      if (null === XE) return null;
      const pE = `${EE}/${mE}`;
      if (null === uE || null === OE) return UE.add(pE), XE;
      const DE = lE.get(pE);
      if (void 0 !== DE) return DE;
      const qE = OE[EE].get(mE);
      if (void 0 === qE || UE.has(pE)) return XE;
      const CE = URL.createObjectURL(uE.slice(qE.start, qE.end, "image/png"));
      return lE.set(pE, CE), CE
    }

    function CE(EE, mE) {
      return qE("blocks", EE, mE)
    }

    function IE(EE, mE) {
      return qE("items", EE, mE)
    }

    function cE() {
      return null === uE ? 0 : Math.round(uE.size / 1024)
    }
  },
  38573: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(939);

    function OE(EE) {
      return [Math.max(uE.f.maxChunkHorizAddDistance, EE[0]), Math.max(uE.f.maxChunkVertAddDistance, EE[1])]
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);