export const id = 52;
export const ids = [52, 348];
export const modules = {
  44375: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => Xk,
      defaultPackChunkKib: () => Ck,
      sendJsHeapCutReport: () => Rk,
      startJsHeapCutReport: () => pk
    });
    var Qk = Gk(902),
      hk = Gk(1943),
      ck = Gk(1953),
      xk = Gk(1946),
      Hk = Gk(1636),
      Jk = Gk(1724),
      dk = Gk(3003),
      Zk = Gk(5969),
      jk = Gk(27),
      Mk = Gk(41412),
      nk = Gk(44286),
      ek = Gk(44373);
    const Xk = 9e4;
    let Uk, gk = !1;
    const lk = new Map;

    function pk() {
      let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      gk || (gk = !0, (0, Zk.g)() && ((0, Hk.e)("resource", (kk => {
        qk(kk.name, kk.decodedBodySize)
      })), jk.l.subscribe("gameJoined", (() => {
        clearTimeout(Uk)
      })), jk.l.subscribe("gamePlayable", (() => {
        clearTimeout(Uk), Uk = setTimeout(Rk, Xk)
      })), null !== kk && (Uk = setTimeout(Rk, Math.max(0, Xk - (performance.now() - kk))))))
    }

    function qk(kk, mk) {
      const Gk = kk.split("?")[0];
      var Qk;
      Gk.endsWith(".js") && void 0 !== mk && Number.isFinite(mk) && lk.set(Gk, Math.max(null !== (Qk = lk.get(Gk)) && void 0 !== Qk ? Qk : 0, mk))
    }

    function Ck() {
      var kk;
      if (null === (0, dk.q)()) return 0;
      for (const Qk of performance.getEntriesByType("resource")) qk(Qk.name, Qk.decodedBodySize);
      const mk = (null !== (kk = (0, dk.b)()) && void 0 !== kk ? kk : []).filter((kk => kk.endsWith(".js")));
      let Gk = 0;
      for (const [Qk, hk] of lk) {
        (mk.length > 0 ? mk.some((kk => Qk.endsWith(kk))) : Qk.includes("defaultTexturePack")) && (Gk += hk)
      }
      return 0 === Gk ? null : Math.round(Gk / 1024)
    }

    function Rk() {
      const kk = (0, nk.f)();
      if (null === kk || null === (0, Jk.c)().websocketUrl) return;
      const mk = (0, hk.b)(),
        Gk = (kk, Gk) => {
          (0, ck.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: kk,
            durationMs: (0, xk.c)(Gk, Qk._),
            ...mk
          })
        },
        Hk = Ck();
      null !== Hk && Gk("default_pack_chunk_kib", Hk), Gk("icon_pack_kib", (0, ek.iconPackKib)()), Gk("footprint_estimate_mib", Math.round(kk / Mk.f))
    }
  },
  39048: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      d: () => ck,
      h: () => xk
    });
    var Qk = Gk(38911);
    let hk = null;

    function ck(kk) {
      hk = null === kk ? null : {
        ...kk
      }
    }

    function xk(kk) {
      return null === hk ? kk : {
        horizontal: Math.min(kk.horizontal, hk.horizontal),
        vertical: Math.min(kk.vertical, hk.vertical)
      }
    }

    function Hk(kk) {
      const [mk, Gk] = (0, Qk.d)(kk);
      return null === hk ? [mk, Gk] : [Math.max(kk[0], Math.min(mk, hk.horizontal)), Math.max(kk[1], Math.min(Gk, hk.vertical))]
    }
  },
  41412: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Qk,
      f: () => hk,
      h: () => ck
    });
    const Qk = 1024,
      hk = 1024 * Qk;

    function ck(kk) {
      return (kk / hk).toFixed(1)
    }
  },
  44183: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Mk,
      f: () => Hk,
      i: () => Zk,
      m: () => xk,
      o: () => Jk,
      p: () => jk
    });
    var Qk = Gk(5919);
    let hk = null,
      ck = null;

    function xk(kk, mk) {
      return hk = kk, ck = null, Jk(mk), () => {
        hk === kk && (hk = null, ck = null)
      }
    }

    function Hk() {
      return null === ck ? null : {
        ...ck
      }
    }

    function Jk(kk) {
      var mk;
      null !== (mk = hk) && void 0 !== mk && mk(kk) && (ck = {
        ...kk
      })
    }
    const dk = 1;

    function Zk() {
      return function(kk, mk) {
        return null === kk ? mk : null === mk ? kk : Math.min(kk, mk)
      }("undefined" === typeof location ? null : function(kk) {
        const mk = new URLSearchParams(kk).get("renderDistanceMax");
        if (null === mk || !/^\d{1,2}$/.test(mk)) return null;
        const Gk = Number(mk);
        return Gk >= 1 && Gk <= 64 ? Gk : null
      }(location.search), (0, Qk.l)() ? dk : null)
    }

    function jk(kk, mk) {
      return null === mk ? kk : {
        horizontal: Math.min(kk.horizontal, mk),
        vertical: kk.vertical
      }
    }

    function Mk(kk, mk) {
      return null === mk ? kk : jk(null !== kk && void 0 !== kk ? kk : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, mk)
    }
  },
  41842: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Hk,
      g: () => ck,
      i: () => xk
    });
    var Qk = Gk(41412);
    const hk = {
      horizontal: 2,
      vertical: 2
    };

    function ck(kk) {
      return kk()
    }

    function xk(kk, mk) {
      return null === mk ? kk : {
        horizontal: Math.min(kk.horizontal, mk.horizontal),
        vertical: Math.min(kk.vertical, mk.vertical)
      }
    }
    class Hk {
      constructor(kk, mk, Gk, Qk) {
        let ck = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = kk, this.signals = mk, this.clock = Gk, this.onCeiling = Qk, this.log = ck, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = kk => this.pacing() || this.held ? new Promise(((mk, Gk) => {
          this.queue.push((() => {
            let Qk;
            try {
              Qk = kk()
            } catch (hk) {
              Qk = Promise.reject(hk)
            }
            return Qk.then(mk, Gk)
          })), this.pump()
        })) : kk(), this.ceiling = kk ? {
          ...hk
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const kk = this.reachableTarget();
        this.setCeiling(null !== kk && Jk(hk, kk) ? null : {
          ...hk
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (kk ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(kk) {
        this.target = {
          ...kk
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
          generation: kk
        } = this;
        return mk => kk !== this.generation ? new Promise((() => {})) : this.pace(mk)
      }
      check() {
        if (null === this.joinedAt) return;
        const kk = this.clock.now(),
          mk = kk - this.joinedAt,
          Gk = mk >= 36e4,
          Qk = Gk ? !this.gcHigh() : this.calm();
        mk >= 3e4 && this.signals.markBaseline(), kk - this.lastLogAt >= 3e4 && (this.lastLogAt = kk, this.logState(mk)), !this.loadsReleased && mk >= 18e4 && Qk && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(mk/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: hk
        } = this, ck = this.reachableTarget(), xk = this.signals.sheds() > this.shedsAtJoin;
        if (xk && null !== hk && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(mk/1e3)} s after the join`)), null !== hk && null !== ck && !xk && Qk && mk >= 9e4 && kk - this.lastStepAt >= 3e4) {
          var Hk;
          const Qk = function(kk, mk) {
            return kk.horizontal < mk.horizontal ? {
              horizontal: kk.horizontal + 1,
              vertical: kk.vertical
            } : kk.vertical < mk.vertical ? {
              horizontal: kk.horizontal,
              vertical: kk.vertical + 1
            } : null
          }(hk, ck);
          null === Qk ? (this.lastStepAt = kk, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(mk/1e3)} s after the join`)) : (Gk || (null !== (Hk = this.signals.headroomBytes()) && void 0 !== Hk ? Hk : 1) > 0) && (this.lastStepAt = kk, this.rings++, this.setCeiling(Jk(Qk, ck) ? null : Qk), this.log(`ring ${this.rings} up: render distance [${Qk.horizontal}, ${Qk.vertical}] of [${ck.horizontal}, ${ck.vertical}], ${Math.round(mk/1e3)} s after the join${Gk?" (backstop)":""}`))
        }
        var dk;
        if (this.loadsReleased && (null === this.ceiling || xk)) return this.log(`done ${Math.round(mk/1e3)} s after the join: rings ${this.rings}`), null === (dk = this.stopCheck) || void 0 === dk || dk.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var kk;
        null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(kk) {
        const mk = this.signals.gc(),
          Gk = this.signals.headroomBytes(),
          hk = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(kk/1e3)} s: rings ${this.rings}, ceiling ${hk}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===mk?"-":mk.full30s}${!0===(null===mk||void 0===mk?void 0:mk.high)?" high":""}, headroom ` + (null === Gk ? "-" : `${Math.round(Gk/Qk.f)} MiB`))
      }
      snapshot() {
        var kk, mk;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (kk = null === (mk = this.ceiling) || void 0 === mk ? void 0 : mk.horizontal) && void 0 !== kk ? kk : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const kk = this.signals.gc();
        return null === kk || kk.full30s <= 1 && !kk.high
      }
      gcHigh() {
        var kk;
        return !0 === (null === (kk = this.signals.gc()) || void 0 === kk ? void 0 : kk.high)
      }
      setCeiling(kk) {
        this.ceiling = kk, this.onCeiling(null === kk ? null : {
          ...kk
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var kk, mk, Gk;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (kk = this.stopCheck) || void 0 === kk || kk.call(this), this.stopCheck = null, null !== this.ceiling && (mk = this.ceiling, Gk = hk, mk.horizontal === Gk.horizontal && mk.vertical === Gk.vertical) || this.setCeiling({
          ...hk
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
        const kk = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!kk || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const kk = this.clock.now();
            if (this.pressureSince ??= kk, kk - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const kk = this.queue.shift();
          if (void 0 === kk) return;
          this.start(kk)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var kk;
        null === (kk = this.stopPump) || void 0 === kk || kk.call(this), this.stopPump = null
      }
      start(kk) {
        this.running++;
        const {
          generation: mk
        } = this;
        let Gk = !1,
          Qk = null;
        const hk = () => {
          var kk;
          Gk || (Gk = !0, null === (kk = Qk) || void 0 === kk || kk(), mk === this.generation && (this.running--, this.pump()))
        };
        Qk = this.clock.after(1e4, hk), kk().finally(hk)
      }
    }

    function Jk(kk, mk) {
      return mk.horizontal <= kk.horizontal && mk.vertical <= kk.vertical
    }
  },
  44286: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ek,
      f: () => Mk,
      j: () => jk,
      n: () => nk
    });
    var Qk = Gk(6016),
      hk = Gk(39048),
      ck = Gk(5994),
      xk = Gk(44183),
      Hk = Gk(41842);
    let Jk = null,
      dk = null,
      Zk = null;

    function jk(kk) {
      Jk = kk, dk = null
    }

    function Mk() {
      var kk, mk;
      return null !== (kk = null === (mk = Jk) || void 0 === mk ? void 0 : mk.footprint()) && void 0 !== kk ? kk : null
    }

    function nk() {
      var kk;
      Jk = null, dk = null, null === (kk = Zk) || void 0 === kk || kk.sessionStopped()
    }

    function ek() {
      return Zk ??= new Hk.e((0, ck.k)(), {
        gc: () => {
          const kk = (0, Qk.b)();
          return null === kk ? null : {
            full30s: kk.fullGcs30s(),
            high: null !== kk.highEpisode()
          }
        },
        resetBaseline: () => {
          dk = null
        },
        markBaseline: () => {
          dk ??= Mk()
        },
        headroomBytes: () => {
          const kk = Mk();
          return null === kk || null === dk ? null : dk + (0, ck.i)() - kk
        },
        sheds: () => {
          var kk, mk;
          return null !== (kk = null === (mk = Jk) || void 0 === mk ? void 0 : mk.sheds()) && void 0 !== kk ? kk : 0
        },
        reachable: hk.h
      }, {
        now: () => performance.now(),
        after: (kk, mk) => {
          const Gk = setTimeout(mk, kk);
          return () => {
            clearTimeout(Gk)
          }
        }
      }, (() => {
        const kk = (0, xk.f)();
        null !== kk && (0, xk.o)(kk)
      }), (kk => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${kk}`)
      })), Zk
    }
  },
  44373: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      iconPackKib: () => Mk,
      loadIconPack: () => Jk,
      packedBlockTexture: () => Zk,
      packedItemSprite: () => jk
    });
    let Qk = null,
      hk = null,
      ck = null;
    const xk = new Map,
      Hk = new Set;

    function Jk() {
      const kk = "static/media/iconpack.9b4697e6c1340f86.bin";
      return ck ??= (async () => {
        const mk = await fetch(`${Gk.p}${kk}`, {
          priority: "low"
        });
        if (!mk.ok) throw new Error(`HTTP ${mk.status}`);
        const ck = await mk.blob(),
          xk = new DataView(await ck.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          Hk = JSON.parse(await ck.slice(4, 4 + xk).text());
        let Jk = 4 + xk;
        const dk = kk => {
            const mk = new Map;
            for (const [Gk, Qk] of kk) mk.set(Gk, {
              start: Jk,
              end: Jk + Qk
            }), Jk += Qk;
            return mk
          },
          Zk = dk(Hk.blocks),
          jk = dk(Hk.items);
        if (Jk !== ck.size) throw new Error(`its header lists ${Jk} bytes of its ${ck.size}`);
        return Qk = ck, hk = {
          blocks: Zk,
          items: jk
        }, !0
      })().catch((kk => (ck = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", kk), !1))), ck
    }

    function dk(kk, mk, Gk) {
      if (null === Gk) return null;
      const ck = `${kk}/${mk}`;
      if (null === Qk || null === hk) return Hk.add(ck), Gk;
      const Jk = xk.get(ck);
      if (void 0 !== Jk) return Jk;
      const dk = hk[kk].get(mk);
      if (void 0 === dk || Hk.has(ck)) return Gk;
      const Zk = URL.createObjectURL(Qk.slice(dk.start, dk.end, "image/png"));
      return xk.set(ck, Zk), Zk
    }

    function Zk(kk, mk) {
      return dk("blocks", kk, mk)
    }

    function jk(kk, mk) {
      return dk("items", kk, mk)
    }

    function Mk() {
      return null === Qk ? 0 : Math.round(Qk.size / 1024)
    }
  },
  38911: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => hk
    });
    var Qk = Gk(906);

    function hk(kk) {
      return [Math.max(Qk.f.maxChunkHorizAddDistance, kk[0]), Math.max(Qk.f.maxChunkVertAddDistance, kk[1])]
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);