export const id = 52;
export const ids = [52, 348];
export const modules = {
  44469: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => GF,
      defaultPackChunkKib: () => wF,
      sendJsHeapCutReport: () => aF,
      startJsHeapCutReport: () => QF
    });
    var EF = yF(865),
      VF = yF(1968),
      UF = yF(1980),
      ZF = yF(1973),
      pF = yF(1697),
      uF = yF(1765),
      HF = yF(3014),
      NF = yF(5953),
      rF = yF(22),
      AF = yF(41556),
      CF = yF(44370),
      JF = yF(44461);
    const GF = 9e4;
    let eF, bF = !1;
    const vF = new Map;

    function QF() {
      let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      bF || (bF = !0, (0, NF.j)() && ((0, pF.c)("resource", (FF => {
        MF(FF.name, FF.decodedBodySize)
      })), rF.j.subscribe("gameJoined", (() => {
        clearTimeout(eF)
      })), rF.j.subscribe("gamePlayable", (() => {
        clearTimeout(eF), eF = setTimeout(aF, GF)
      })), null !== FF && (eF = setTimeout(aF, Math.max(0, GF - (performance.now() - FF))))))
    }

    function MF(FF, LF) {
      const yF = FF.split("?")[0];
      var EF;
      yF.endsWith(".js") && void 0 !== LF && Number.isFinite(LF) && vF.set(yF, Math.max(null !== (EF = vF.get(yF)) && void 0 !== EF ? EF : 0, LF))
    }

    function wF() {
      var FF;
      if (null === (0, HF.n)()) return 0;
      for (const EF of performance.getEntriesByType("resource")) MF(EF.name, EF.decodedBodySize);
      const LF = (null !== (FF = (0, HF.e)()) && void 0 !== FF ? FF : []).filter((FF => FF.endsWith(".js")));
      let yF = 0;
      for (const [EF, VF] of vF) {
        (LF.length > 0 ? LF.some((FF => EF.endsWith(FF))) : EF.includes("defaultTexturePack")) && (yF += VF)
      }
      return 0 === yF ? null : Math.round(yF / 1024)
    }

    function aF() {
      const FF = (0, CF.i)();
      if (null === FF || null === (0, uF.b)().websocketUrl) return;
      const LF = (0, VF.d)(),
        yF = (FF, yF) => {
          (0, UF.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: FF,
            durationMs: (0, ZF.e)(yF, EF.jb),
            ...LF
          })
        },
        pF = wF();
      null !== pF && yF("default_pack_chunk_kib", pF), yF("icon_pack_kib", (0, JF.iconPackKib)()), yF("footprint_estimate_mib", Math.round(FF / AF.c))
    }
  },
  39208: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => pF,
      c: () => UF,
      f: () => ZF
    });
    var EF = yF(39052);
    let VF = null;

    function UF(FF) {
      VF = null === FF ? null : {
        ...FF
      }
    }

    function ZF(FF) {
      return null === VF ? FF : {
        horizontal: Math.min(FF.horizontal, VF.horizontal),
        vertical: Math.min(FF.vertical, VF.vertical)
      }
    }

    function pF(FF) {
      const [LF, yF] = (0, EF.d)(FF);
      return null === VF ? [LF, yF] : [Math.max(FF[0], Math.min(LF, VF.horizontal)), Math.max(FF[1], Math.min(yF, VF.vertical))]
    }
  },
  41556: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      c: () => VF,
      e: () => UF
    });
    const EF = 1024,
      VF = 1024 * EF;

    function UF(FF) {
      return (FF / VF).toFixed(1)
    }
  },
  44258: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => AF,
      f: () => pF,
      g: () => NF,
      j: () => ZF,
      l: () => uF,
      n: () => rF
    });
    var EF = yF(5899);
    let VF = null,
      UF = null;

    function ZF(FF, LF) {
      return VF = FF, UF = null, uF(LF), () => {
        VF === FF && (VF = null, UF = null)
      }
    }

    function pF() {
      return null === UF ? null : {
        ...UF
      }
    }

    function uF(FF) {
      var LF;
      null !== (LF = VF) && void 0 !== LF && LF(FF) && (UF = {
        ...FF
      })
    }
    const HF = 1;

    function NF() {
      return function(FF, LF) {
        return null === FF ? LF : null === LF ? FF : Math.min(FF, LF)
      }("undefined" === typeof location ? null : function(FF) {
        const LF = new URLSearchParams(FF).get("renderDistanceMax");
        if (null === LF || !/^\d{1,2}$/.test(LF)) return null;
        const yF = Number(LF);
        return yF >= 1 && yF <= 64 ? yF : null
      }(location.search), (0, EF.j)() ? HF : null)
    }

    function rF(FF, LF) {
      return null === LF ? FF : {
        horizontal: Math.min(FF.horizontal, LF),
        vertical: FF.vertical
      }
    }

    function AF(FF, LF) {
      return null === LF ? FF : rF(null !== FF && void 0 !== FF ? FF : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, LF)
    }
  },
  41970: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF,
      g: () => UF,
      j: () => ZF
    });
    var EF = yF(41556);
    const VF = {
      horizontal: 2,
      vertical: 2
    };

    function UF(FF) {
      return FF()
    }

    function ZF(FF, LF) {
      return null === LF ? FF : {
        horizontal: Math.min(FF.horizontal, LF.horizontal),
        vertical: Math.min(FF.vertical, LF.vertical)
      }
    }
    class pF {
      constructor(FF, LF, yF, EF) {
        let UF = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = FF, this.signals = LF, this.clock = yF, this.onCeiling = EF, this.log = UF, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = FF => this.pacing() || this.held ? new Promise(((LF, yF) => {
          this.queue.push((() => {
            let EF;
            try {
              EF = FF()
            } catch (VF) {
              EF = Promise.reject(VF)
            }
            return EF.then(LF, yF)
          })), this.pump()
        })) : FF(), this.ceiling = FF ? {
          ...VF
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const FF = this.reachableTarget();
        this.setCeiling(null !== FF && uF(VF, FF) ? null : {
          ...VF
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (FF ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(FF) {
        this.target = {
          ...FF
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
          generation: FF
        } = this;
        return LF => FF !== this.generation ? new Promise((() => {})) : this.pace(LF)
      }
      check() {
        if (null === this.joinedAt) return;
        const FF = this.clock.now(),
          LF = FF - this.joinedAt,
          yF = LF >= 36e4,
          EF = yF ? !this.gcHigh() : this.calm();
        LF >= 3e4 && this.signals.markBaseline(), FF - this.lastLogAt >= 3e4 && (this.lastLogAt = FF, this.logState(LF)), !this.loadsReleased && LF >= 18e4 && EF && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(LF/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: VF
        } = this, UF = this.reachableTarget(), ZF = this.signals.sheds() > this.shedsAtJoin;
        if (ZF && null !== VF && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(LF/1e3)} s after the join`)), null !== VF && null !== UF && !ZF && EF && LF >= 9e4 && FF - this.lastStepAt >= 3e4) {
          var pF;
          const EF = function(FF, LF) {
            return FF.horizontal < LF.horizontal ? {
              horizontal: FF.horizontal + 1,
              vertical: FF.vertical
            } : FF.vertical < LF.vertical ? {
              horizontal: FF.horizontal,
              vertical: FF.vertical + 1
            } : null
          }(VF, UF);
          null === EF ? (this.lastStepAt = FF, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(LF/1e3)} s after the join`)) : (yF || (null !== (pF = this.signals.headroomBytes()) && void 0 !== pF ? pF : 1) > 0) && (this.lastStepAt = FF, this.rings++, this.setCeiling(uF(EF, UF) ? null : EF), this.log(`ring ${this.rings} up: render distance [${EF.horizontal}, ${EF.vertical}] of [${UF.horizontal}, ${UF.vertical}], ${Math.round(LF/1e3)} s after the join${yF?" (backstop)":""}`))
        }
        var HF;
        if (this.loadsReleased && (null === this.ceiling || ZF)) return this.log(`done ${Math.round(LF/1e3)} s after the join: rings ${this.rings}`), null === (HF = this.stopCheck) || void 0 === HF || HF.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var FF;
        null === (FF = this.stopCheck) || void 0 === FF || FF.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(FF) {
        const LF = this.signals.gc(),
          yF = this.signals.headroomBytes(),
          VF = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(FF/1e3)} s: rings ${this.rings}, ceiling ${VF}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===LF?"-":LF.full30s}${!0===(null===LF||void 0===LF?void 0:LF.high)?" high":""}, headroom ` + (null === yF ? "-" : `${Math.round(yF/EF.c)} MiB`))
      }
      snapshot() {
        var FF, LF;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (FF = null === (LF = this.ceiling) || void 0 === LF ? void 0 : LF.horizontal) && void 0 !== FF ? FF : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const FF = this.signals.gc();
        return null === FF || FF.full30s <= 1 && !FF.high
      }
      gcHigh() {
        var FF;
        return !0 === (null === (FF = this.signals.gc()) || void 0 === FF ? void 0 : FF.high)
      }
      setCeiling(FF) {
        this.ceiling = FF, this.onCeiling(null === FF ? null : {
          ...FF
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var FF, LF, yF;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (FF = this.stopCheck) || void 0 === FF || FF.call(this), this.stopCheck = null, null !== this.ceiling && (LF = this.ceiling, yF = VF, LF.horizontal === yF.horizontal && LF.vertical === yF.vertical) || this.setCeiling({
          ...VF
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
        const FF = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!FF || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const FF = this.clock.now();
            if (this.pressureSince ??= FF, FF - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const FF = this.queue.shift();
          if (void 0 === FF) return;
          this.start(FF)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var FF;
        null === (FF = this.stopPump) || void 0 === FF || FF.call(this), this.stopPump = null
      }
      start(FF) {
        this.running++;
        const {
          generation: LF
        } = this;
        let yF = !1,
          EF = null;
        const VF = () => {
          var FF;
          yF || (yF = !0, null === (FF = EF) || void 0 === FF || FF(), LF === this.generation && (this.running--, this.pump()))
        };
        EF = this.clock.after(1e4, VF), FF().finally(VF)
      }
    }

    function uF(FF, LF) {
      return LF.horizontal <= FF.horizontal && LF.vertical <= FF.vertical
    }
  },
  44370: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => JF,
      i: () => AF,
      j: () => rF,
      n: () => CF
    });
    var EF = yF(6004),
      VF = yF(39208),
      UF = yF(5974),
      ZF = yF(44258),
      pF = yF(41970);
    let uF = null,
      HF = null,
      NF = null;

    function rF(FF) {
      uF = FF, HF = null
    }

    function AF() {
      var FF, LF;
      return null !== (FF = null === (LF = uF) || void 0 === LF ? void 0 : LF.footprint()) && void 0 !== FF ? FF : null
    }

    function CF() {
      var FF;
      uF = null, HF = null, null === (FF = NF) || void 0 === FF || FF.sessionStopped()
    }

    function JF() {
      return NF ??= new pF.e((0, UF.l)(), {
        gc: () => {
          const FF = (0, EF.c)();
          return null === FF ? null : {
            full30s: FF.fullGcs30s(),
            high: null !== FF.highEpisode()
          }
        },
        resetBaseline: () => {
          HF = null
        },
        markBaseline: () => {
          HF ??= AF()
        },
        headroomBytes: () => {
          const FF = AF();
          return null === FF || null === HF ? null : HF + (0, UF.i)() - FF
        },
        sheds: () => {
          var FF, LF;
          return null !== (FF = null === (LF = uF) || void 0 === LF ? void 0 : LF.sheds()) && void 0 !== FF ? FF : 0
        },
        reachable: VF.f
      }, {
        now: () => performance.now(),
        after: (FF, LF) => {
          const yF = setTimeout(LF, FF);
          return () => {
            clearTimeout(yF)
          }
        }
      }, (() => {
        const FF = (0, ZF.f)();
        null !== FF && (0, ZF.l)(FF)
      }), (FF => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${FF}`)
      })), NF
    }
  },
  44461: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      iconPackKib: () => AF,
      loadIconPack: () => uF,
      packedBlockTexture: () => NF,
      packedItemSprite: () => rF
    });
    let EF = null,
      VF = null,
      UF = null;
    const ZF = new Map,
      pF = new Set;

    function uF() {
      const FF = "static/media/iconpack.9b4697e6c1340f86.bin";
      return UF ??= (async () => {
        const LF = await fetch(`${yF.p}${FF}`, {
          priority: "low"
        });
        if (!LF.ok) throw new Error(`HTTP ${LF.status}`);
        const UF = await LF.blob(),
          ZF = new DataView(await UF.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          pF = JSON.parse(await UF.slice(4, 4 + ZF).text());
        let uF = 4 + ZF;
        const HF = FF => {
            const LF = new Map;
            for (const [yF, EF] of FF) LF.set(yF, {
              start: uF,
              end: uF + EF
            }), uF += EF;
            return LF
          },
          NF = HF(pF.blocks),
          rF = HF(pF.items);
        if (uF !== UF.size) throw new Error(`its header lists ${uF} bytes of its ${UF.size}`);
        return EF = UF, VF = {
          blocks: NF,
          items: rF
        }, !0
      })().catch((FF => (UF = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", FF), !1))), UF
    }

    function HF(FF, LF, yF) {
      if (null === yF) return null;
      const UF = `${FF}/${LF}`;
      if (null === EF || null === VF) return pF.add(UF), yF;
      const uF = ZF.get(UF);
      if (void 0 !== uF) return uF;
      const HF = VF[FF].get(LF);
      if (void 0 === HF || pF.has(UF)) return yF;
      const NF = URL.createObjectURL(EF.slice(HF.start, HF.end, "image/png"));
      return ZF.set(UF, NF), NF
    }

    function NF(FF, LF) {
      return HF("blocks", FF, LF)
    }

    function rF(FF, LF) {
      return HF("items", FF, LF)
    }

    function AF() {
      return null === EF ? 0 : Math.round(EF.size / 1024)
    }
  },
  39052: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => VF
    });
    var EF = yF(870);

    function VF(FF) {
      return [Math.max(EF.g.maxChunkHorizAddDistance, FF[0]), Math.max(EF.g.maxChunkVertAddDistance, FF[1])]
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);