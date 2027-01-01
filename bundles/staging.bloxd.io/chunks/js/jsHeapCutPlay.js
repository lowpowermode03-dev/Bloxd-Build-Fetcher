export const id = 54;
export const ids = [54, 355];
export const modules = {
  45145: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => iC,
      defaultPackChunkKib: () => PC,
      sendJsHeapCutReport: () => WC,
      startJsHeapCutReport: () => UC
    });
    var IC = zC(984),
      wC = zC(2033),
      cC = zC(2044),
      gC = zC(2040),
      yC = zC(1765),
      kC = zC(1817),
      GC = zC(3230),
      vC = zC(6734),
      pC = zC(37),
      nC = zC(42280),
      MC = zC(45043),
      NC = zC(45141);
    const iC = 9e4;
    let tC, JC = !1;
    const fC = new Map;

    function UC() {
      let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      JC || (JC = !0, (0, vC.e)() && ((0, yC.e)("resource", (CC => {
        SC(CC.name, CC.decodedBodySize)
      })), pC.k.subscribe("gameJoined", (() => {
        clearTimeout(tC)
      })), pC.k.subscribe("gamePlayable", (() => {
        clearTimeout(tC), tC = setTimeout(WC, iC)
      })), null !== CC && (tC = setTimeout(WC, Math.max(0, iC - (performance.now() - CC))))))
    }

    function SC(CC, FC) {
      const zC = CC.split("?")[0];
      var IC;
      zC.endsWith(".js") && void 0 !== FC && Number.isFinite(FC) && fC.set(zC, Math.max(null !== (IC = fC.get(zC)) && void 0 !== IC ? IC : 0, FC))
    }

    function PC() {
      var CC;
      if (null === (0, GC.n)()) return 0;
      for (const IC of performance.getEntriesByType("resource")) SC(IC.name, IC.decodedBodySize);
      const FC = (null !== (CC = (0, GC.d)()) && void 0 !== CC ? CC : []).filter((CC => CC.endsWith(".js")));
      let zC = 0;
      for (const [IC, wC] of fC) {
        (FC.length > 0 ? FC.some((CC => IC.endsWith(CC))) : IC.includes("defaultTexturePack")) && (zC += wC)
      }
      return 0 === zC ? null : Math.round(zC / 1024)
    }

    function WC() {
      const CC = (0, MC.f)();
      if (null === CC || null === (0, kC.b)().websocketUrl) return;
      const FC = (0, wC.c)(),
        zC = (CC, zC) => {
          (0, cC.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: CC,
            durationMs: (0, gC.e)(zC, IC.vb),
            ...FC
          })
        },
        yC = PC();
      null !== yC && zC("default_pack_chunk_kib", yC), zC("icon_pack_kib", (0, NC.iconPackKib)()), zC("footprint_estimate_mib", Math.round(CC / nC.d))
    }
  },
  39944: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      e: () => cC,
      h: () => gC
    });
    var IC = zC(39796);
    let wC = null;

    function cC(CC) {
      wC = null === CC ? null : {
        ...CC
      }
    }

    function gC(CC) {
      return null === wC ? CC : {
        horizontal: Math.min(CC.horizontal, wC.horizontal),
        vertical: Math.min(CC.vertical, wC.vertical)
      }
    }

    function yC(CC) {
      const [FC, zC] = (0, IC.c)(CC);
      return null === wC ? [FC, zC] : [Math.max(CC[0], Math.min(FC, wC.horizontal)), Math.max(CC[1], Math.min(zC, wC.vertical))]
    }
  },
  42280: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      d: () => wC,
      g: () => cC
    });
    const IC = 1024,
      wC = 1024 * IC;

    function cC(CC) {
      return (CC / wC).toFixed(1)
    }
  },
  44926: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => NC,
      f: () => yC,
      g: () => nC,
      h: () => gC,
      l: () => kC,
      m: () => MC
    });
    var IC = zC(6678);
    let wC = null,
      cC = null;

    function gC(CC, FC) {
      return wC = CC, cC = null, kC(FC), () => {
        wC === CC && (wC = null, cC = null)
      }
    }

    function yC() {
      return null === cC ? null : {
        ...cC
      }
    }

    function kC(CC) {
      var FC;
      null !== (FC = wC) && void 0 !== FC && FC(CC) && (cC = {
        ...CC
      })
    }

    function GC(CC) {
      const FC = new URLSearchParams(CC).get("renderDistanceMax");
      if (null === FC || !/^\d{1,2}$/.test(FC)) return null;
      const zC = Number(FC);
      return zC >= 1 && zC <= 64 ? zC : null
    }
    const vC = 1;

    function pC(CC, FC) {
      return null === CC ? FC : null === FC ? CC : Math.min(CC, FC)
    }

    function nC() {
      return pC("undefined" === typeof location ? null : GC(location.search), (0, IC.l)() ? vC : null)
    }

    function MC(CC, FC) {
      return null === FC ? CC : {
        horizontal: Math.min(CC.horizontal, FC),
        vertical: CC.vertical
      }
    }

    function NC(CC, FC) {
      return null === FC ? CC : MC(null !== CC && void 0 !== CC ? CC : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, FC)
    }
  },
  42715: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC,
      i: () => cC,
      j: () => yC
    });
    var IC = zC(42280);
    const wC = {
      horizontal: 2,
      vertical: 2
    };

    function cC(CC) {
      return CC()
    }

    function gC(CC, FC) {
      return CC.horizontal < FC.horizontal ? {
        horizontal: CC.horizontal + 1,
        vertical: CC.vertical
      } : CC.vertical < FC.vertical ? {
        horizontal: CC.horizontal,
        vertical: CC.vertical + 1
      } : null
    }

    function yC(CC, FC) {
      return null === FC ? CC : {
        horizontal: Math.min(CC.horizontal, FC.horizontal),
        vertical: Math.min(CC.vertical, FC.vertical)
      }
    }
    class kC {
      constructor(CC, FC, zC, IC) {
        let cC = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = CC, this.signals = FC, this.clock = zC, this.onCeiling = IC, this.log = cC, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = CC => this.pacing() || this.held ? new Promise(((FC, zC) => {
          this.queue.push((() => {
            let IC;
            try {
              IC = CC()
            } catch (wC) {
              IC = Promise.reject(wC)
            }
            return IC.then(FC, zC)
          })), this.pump()
        })) : CC(), this.ceiling = CC ? {
          ...wC
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const CC = this.reachableTarget();
        this.setCeiling(null !== CC && GC(wC, CC) ? null : {
          ...wC
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (CC ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(CC) {
        this.target = {
          ...CC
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
          generation: CC
        } = this;
        return FC => CC !== this.generation ? new Promise((() => {})) : this.pace(FC)
      }
      check() {
        if (null === this.joinedAt) return;
        const CC = this.clock.now(),
          FC = CC - this.joinedAt,
          zC = FC >= 36e4,
          IC = zC ? !this.gcHigh() : this.calm();
        FC >= 3e4 && this.signals.markBaseline(), CC - this.lastLogAt >= 3e4 && (this.lastLogAt = CC, this.logState(FC)), !this.loadsReleased && FC >= 18e4 && IC && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(FC/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: wC
        } = this, cC = this.reachableTarget(), yC = this.signals.sheds() > this.shedsAtJoin;
        if (yC && null !== wC && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(FC/1e3)} s after the join`)), null !== wC && null !== cC && !yC && IC && FC >= 9e4 && CC - this.lastStepAt >= 3e4) {
          var kC;
          const IC = gC(wC, cC);
          null === IC ? (this.lastStepAt = CC, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(FC/1e3)} s after the join`)) : (zC || (null !== (kC = this.signals.headroomBytes()) && void 0 !== kC ? kC : 1) > 0) && (this.lastStepAt = CC, this.rings++, this.setCeiling(GC(IC, cC) ? null : IC), this.log(`ring ${this.rings} up: render distance [${IC.horizontal}, ${IC.vertical}] of [${cC.horizontal}, ${cC.vertical}], ${Math.round(FC/1e3)} s after the join${zC?" (backstop)":""}`))
        }
        var vC;
        if (this.loadsReleased && (null === this.ceiling || yC)) return this.log(`done ${Math.round(FC/1e3)} s after the join: rings ${this.rings}`), null === (vC = this.stopCheck) || void 0 === vC || vC.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var CC;
        null === (CC = this.stopCheck) || void 0 === CC || CC.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(CC) {
        const FC = this.signals.gc(),
          zC = this.signals.headroomBytes(),
          wC = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(CC/1e3)} s: rings ${this.rings}, ceiling ${wC}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===FC?"-":FC.full30s}${!0===(null===FC||void 0===FC?void 0:FC.high)?" high":""}, headroom ` + (null === zC ? "-" : `${Math.round(zC/IC.d)} MiB`))
      }
      snapshot() {
        var CC, FC;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (CC = null === (FC = this.ceiling) || void 0 === FC ? void 0 : FC.horizontal) && void 0 !== CC ? CC : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const CC = this.signals.gc();
        return null === CC || CC.full30s <= 1 && !CC.high
      }
      gcHigh() {
        var CC;
        return !0 === (null === (CC = this.signals.gc()) || void 0 === CC ? void 0 : CC.high)
      }
      setCeiling(CC) {
        this.ceiling = CC, this.onCeiling(null === CC ? null : {
          ...CC
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var CC, FC, zC;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (CC = this.stopCheck) || void 0 === CC || CC.call(this), this.stopCheck = null, null !== this.ceiling && (FC = this.ceiling, zC = wC, FC.horizontal === zC.horizontal && FC.vertical === zC.vertical) || this.setCeiling({
          ...wC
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
        const CC = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!CC || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const CC = this.clock.now();
            if (this.pressureSince ??= CC, CC - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const CC = this.queue.shift();
          if (void 0 === CC) return;
          this.start(CC)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var CC;
        null === (CC = this.stopPump) || void 0 === CC || CC.call(this), this.stopPump = null
      }
      start(CC) {
        this.running++;
        const {
          generation: FC
        } = this;
        let zC = !1,
          IC = null;
        const wC = () => {
          var CC;
          zC || (zC = !0, null === (CC = IC) || void 0 === CC || CC(), FC === this.generation && (this.running--, this.pump()))
        };
        IC = this.clock.after(1e4, wC), CC().finally(wC)
      }
    }

    function GC(CC, FC) {
      return FC.horizontal <= CC.horizontal && FC.vertical <= CC.vertical
    }
  },
  45043: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => NC,
      f: () => nC,
      h: () => pC,
      l: () => MC
    });
    var IC = zC(6787),
      wC = zC(39944),
      cC = zC(6762),
      gC = zC(44926),
      yC = zC(42715);
    let kC = null,
      GC = null,
      vC = null;

    function pC(CC) {
      kC = CC, GC = null
    }

    function nC() {
      var CC, FC;
      return null !== (CC = null === (FC = kC) || void 0 === FC ? void 0 : FC.footprint()) && void 0 !== CC ? CC : null
    }

    function MC() {
      var CC;
      kC = null, GC = null, null === (CC = vC) || void 0 === CC || CC.sessionStopped()
    }

    function NC() {
      return vC ??= new yC.e((0, cC.l)(), {
        gc: () => {
          const CC = (0, IC.e)();
          return null === CC ? null : {
            full30s: CC.fullGcs30s(),
            high: null !== CC.highEpisode()
          }
        },
        resetBaseline: () => {
          GC = null
        },
        markBaseline: () => {
          GC ??= nC()
        },
        headroomBytes: () => {
          const CC = nC();
          return null === CC || null === GC ? null : GC + (0, cC.k)() - CC
        },
        sheds: () => {
          var CC, FC;
          return null !== (CC = null === (FC = kC) || void 0 === FC ? void 0 : FC.sheds()) && void 0 !== CC ? CC : 0
        },
        reachable: wC.h
      }, {
        now: () => performance.now(),
        after: (CC, FC) => {
          const zC = setTimeout(FC, CC);
          return () => {
            clearTimeout(zC)
          }
        }
      }, (() => {
        const CC = (0, gC.f)();
        null !== CC && (0, gC.l)(CC)
      }), (CC => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${CC}`)
      })), vC
    }
  },
  45141: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      iconPackKib: () => nC,
      loadIconPack: () => kC,
      packedBlockTexture: () => vC,
      packedItemSprite: () => pC
    });
    let IC = null,
      wC = null,
      cC = null;
    const gC = new Map,
      yC = new Set;

    function kC() {
      const CC = "static/media/iconpack.edc28d1e9c454a49.bin";
      return cC ??= (async () => {
        const FC = await fetch(`${zC.p}${CC}`, {
          priority: "low"
        });
        if (!FC.ok) throw new Error(`HTTP ${FC.status}`);
        const cC = await FC.blob(),
          gC = new DataView(await cC.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          yC = JSON.parse(await cC.slice(4, 4 + gC).text());
        let kC = 4 + gC;
        const GC = CC => {
            const FC = new Map;
            for (const [zC, IC] of CC) FC.set(zC, {
              start: kC,
              end: kC + IC
            }), kC += IC;
            return FC
          },
          vC = GC(yC.blocks),
          pC = GC(yC.items);
        if (kC !== cC.size) throw new Error(`its header lists ${kC} bytes of its ${cC.size}`);
        return IC = cC, wC = {
          blocks: vC,
          items: pC
        }, !0
      })().catch((CC => (cC = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", CC), !1))), cC
    }

    function GC(CC, FC, zC) {
      if (null === zC) return null;
      const cC = `${CC}/${FC}`;
      if (null === IC || null === wC) return yC.add(cC), zC;
      const kC = gC.get(cC);
      if (void 0 !== kC) return kC;
      const GC = wC[CC].get(FC);
      if (void 0 === GC || yC.has(cC)) return zC;
      const vC = URL.createObjectURL(IC.slice(GC.start, GC.end, "image/png"));
      return gC.set(cC, vC), vC
    }

    function vC(CC, FC) {
      return GC("blocks", CC, FC)
    }

    function pC(CC, FC) {
      return GC("items", CC, FC)
    }

    function nC() {
      return null === IC ? 0 : Math.round(IC.size / 1024)
    }
  },
  39796: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(990);

    function wC(CC) {
      return [Math.max(IC.j.maxChunkHorizAddDistance, CC[0]), Math.max(IC.j.maxChunkVertAddDistance, CC[1])]
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);