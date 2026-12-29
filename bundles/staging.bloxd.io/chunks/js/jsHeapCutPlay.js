export const id = 54;
export const ids = [54, 351];
export const modules = {
  44854: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => th,
      defaultPackChunkKib: () => lh,
      sendJsHeapCutReport: () => Ch,
      startJsHeapCutReport: () => mh
    });
    var xh = Bh(886),
      Vh = Bh(1952),
      kh = Bh(1960),
      Oh = Bh(1958),
      vh = Bh(1681),
      Zh = Bh(1748),
      Rh = Bh(3052),
      nh = Bh(6408),
      oh = Bh(23),
      Wh = Bh(41996),
      Th = Bh(44756),
      Hh = Bh(44847);
    const th = 9e4;
    let fh, Xh = !1;
    const Kh = new Map;

    function mh() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      Xh || (Xh = !0, (0, nh.g)() && ((0, vh.c)("resource", (hh => {
        wh(hh.name, hh.decodedBodySize)
      })), oh.i.subscribe("gameJoined", (() => {
        clearTimeout(fh)
      })), oh.i.subscribe("gamePlayable", (() => {
        clearTimeout(fh), fh = setTimeout(Ch, th)
      })), null !== hh && (fh = setTimeout(Ch, Math.max(0, th - (performance.now() - hh))))))
    }

    function wh(hh, bh) {
      const Bh = hh.split("?")[0];
      var xh;
      Bh.endsWith(".js") && void 0 !== bh && Number.isFinite(bh) && Kh.set(Bh, Math.max(null !== (xh = Kh.get(Bh)) && void 0 !== xh ? xh : 0, bh))
    }

    function lh() {
      var hh;
      if (null === (0, Rh.l)()) return 0;
      for (const xh of performance.getEntriesByType("resource")) wh(xh.name, xh.decodedBodySize);
      const bh = (null !== (hh = (0, Rh.c)()) && void 0 !== hh ? hh : []).filter((hh => hh.endsWith(".js")));
      let Bh = 0;
      for (const [xh, Vh] of Kh) {
        (bh.length > 0 ? bh.some((hh => xh.endsWith(hh))) : xh.includes("defaultTexturePack")) && (Bh += Vh)
      }
      return 0 === Bh ? null : Math.round(Bh / 1024)
    }

    function Ch() {
      const hh = (0, Th.f)();
      if (null === hh || null === (0, Zh.c)().websocketUrl) return;
      const bh = (0, Vh.c)(),
        Bh = (hh, Bh) => {
          (0, kh.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: hh,
            durationMs: (0, Oh.c)(Bh, xh.Gb),
            ...bh
          })
        },
        vh = lh();
      null !== vh && Bh("default_pack_chunk_kib", vh), Bh("icon_pack_kib", (0, Hh.iconPackKib)()), Bh("footprint_estimate_mib", Math.round(hh / Wh.c))
    }
  },
  39667: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      g: () => kh,
      k: () => Oh
    });
    var xh = Bh(39549);
    let Vh = null;

    function kh(hh) {
      Vh = null === hh ? null : {
        ...hh
      }
    }

    function Oh(hh) {
      return null === Vh ? hh : {
        horizontal: Math.min(hh.horizontal, Vh.horizontal),
        vertical: Math.min(hh.vertical, Vh.vertical)
      }
    }

    function vh(hh) {
      const [bh, Bh] = (0, xh.d)(hh);
      return null === Vh ? [bh, Bh] : [Math.max(hh[0], Math.min(bh, Vh.horizontal)), Math.max(hh[1], Math.min(Bh, Vh.vertical))]
    }
  },
  41996: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      c: () => Vh,
      f: () => kh
    });
    const xh = 1024,
      Vh = 1024 * xh;

    function kh(hh) {
      return (hh / Vh).toFixed(1)
    }
  },
  44639: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh,
      g: () => vh,
      h: () => nh,
      i: () => Oh,
      j: () => Zh,
      m: () => oh
    });
    var xh = Bh(6360);
    let Vh = null,
      kh = null;

    function Oh(hh, bh) {
      return Vh = hh, kh = null, Zh(bh), () => {
        Vh === hh && (Vh = null, kh = null)
      }
    }

    function vh() {
      return null === kh ? null : {
        ...kh
      }
    }

    function Zh(hh) {
      var bh;
      null !== (bh = Vh) && void 0 !== bh && bh(hh) && (kh = {
        ...hh
      })
    }
    const Rh = 1;

    function nh() {
      return function(hh, bh) {
        return null === hh ? bh : null === bh ? hh : Math.min(hh, bh)
      }("undefined" === typeof location ? null : function(hh) {
        const bh = new URLSearchParams(hh).get("renderDistanceMax");
        if (null === bh || !/^\d{1,2}$/.test(bh)) return null;
        const Bh = Number(bh);
        return Bh >= 1 && Bh <= 64 ? Bh : null
      }(location.search), (0, xh.h)() ? Rh : null)
    }

    function oh(hh, bh) {
      return null === bh ? hh : {
        horizontal: Math.min(hh.horizontal, bh),
        vertical: hh.vertical
      }
    }

    function Wh(hh, bh) {
      return null === bh ? hh : oh(null !== hh && void 0 !== hh ? hh : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, bh)
    }
  },
  42437: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => vh,
      e: () => kh,
      f: () => Oh
    });
    var xh = Bh(41996);
    const Vh = {
      horizontal: 2,
      vertical: 2
    };

    function kh(hh) {
      return hh()
    }

    function Oh(hh, bh) {
      return null === bh ? hh : {
        horizontal: Math.min(hh.horizontal, bh.horizontal),
        vertical: Math.min(hh.vertical, bh.vertical)
      }
    }
    class vh {
      constructor(hh, bh, Bh, xh) {
        let kh = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = hh, this.signals = bh, this.clock = Bh, this.onCeiling = xh, this.log = kh, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = hh => this.pacing() || this.held ? new Promise(((bh, Bh) => {
          this.queue.push((() => {
            let xh;
            try {
              xh = hh()
            } catch (Vh) {
              xh = Promise.reject(Vh)
            }
            return xh.then(bh, Bh)
          })), this.pump()
        })) : hh(), this.ceiling = hh ? {
          ...Vh
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const hh = this.reachableTarget();
        this.setCeiling(null !== hh && Zh(Vh, hh) ? null : {
          ...Vh
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (hh ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(hh) {
        this.target = {
          ...hh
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
          generation: hh
        } = this;
        return bh => hh !== this.generation ? new Promise((() => {})) : this.pace(bh)
      }
      check() {
        if (null === this.joinedAt) return;
        const hh = this.clock.now(),
          bh = hh - this.joinedAt,
          Bh = bh >= 36e4,
          xh = Bh ? !this.gcHigh() : this.calm();
        bh >= 3e4 && this.signals.markBaseline(), hh - this.lastLogAt >= 3e4 && (this.lastLogAt = hh, this.logState(bh)), !this.loadsReleased && bh >= 18e4 && xh && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(bh/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: Vh
        } = this, kh = this.reachableTarget(), Oh = this.signals.sheds() > this.shedsAtJoin;
        if (Oh && null !== Vh && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(bh/1e3)} s after the join`)), null !== Vh && null !== kh && !Oh && xh && bh >= 9e4 && hh - this.lastStepAt >= 3e4) {
          var vh;
          const xh = function(hh, bh) {
            return hh.horizontal < bh.horizontal ? {
              horizontal: hh.horizontal + 1,
              vertical: hh.vertical
            } : hh.vertical < bh.vertical ? {
              horizontal: hh.horizontal,
              vertical: hh.vertical + 1
            } : null
          }(Vh, kh);
          null === xh ? (this.lastStepAt = hh, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(bh/1e3)} s after the join`)) : (Bh || (null !== (vh = this.signals.headroomBytes()) && void 0 !== vh ? vh : 1) > 0) && (this.lastStepAt = hh, this.rings++, this.setCeiling(Zh(xh, kh) ? null : xh), this.log(`ring ${this.rings} up: render distance [${xh.horizontal}, ${xh.vertical}] of [${kh.horizontal}, ${kh.vertical}], ${Math.round(bh/1e3)} s after the join${Bh?" (backstop)":""}`))
        }
        var Rh;
        if (this.loadsReleased && (null === this.ceiling || Oh)) return this.log(`done ${Math.round(bh/1e3)} s after the join: rings ${this.rings}`), null === (Rh = this.stopCheck) || void 0 === Rh || Rh.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var hh;
        null === (hh = this.stopCheck) || void 0 === hh || hh.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(hh) {
        const bh = this.signals.gc(),
          Bh = this.signals.headroomBytes(),
          Vh = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(hh/1e3)} s: rings ${this.rings}, ceiling ${Vh}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===bh?"-":bh.full30s}${!0===(null===bh||void 0===bh?void 0:bh.high)?" high":""}, headroom ` + (null === Bh ? "-" : `${Math.round(Bh/xh.c)} MiB`))
      }
      snapshot() {
        var hh, bh;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (hh = null === (bh = this.ceiling) || void 0 === bh ? void 0 : bh.horizontal) && void 0 !== hh ? hh : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const hh = this.signals.gc();
        return null === hh || hh.full30s <= 1 && !hh.high
      }
      gcHigh() {
        var hh;
        return !0 === (null === (hh = this.signals.gc()) || void 0 === hh ? void 0 : hh.high)
      }
      setCeiling(hh) {
        this.ceiling = hh, this.onCeiling(null === hh ? null : {
          ...hh
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var hh, bh, Bh;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (hh = this.stopCheck) || void 0 === hh || hh.call(this), this.stopCheck = null, null !== this.ceiling && (bh = this.ceiling, Bh = Vh, bh.horizontal === Bh.horizontal && bh.vertical === Bh.vertical) || this.setCeiling({
          ...Vh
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
        const hh = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!hh || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const hh = this.clock.now();
            if (this.pressureSince ??= hh, hh - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const hh = this.queue.shift();
          if (void 0 === hh) return;
          this.start(hh)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var hh;
        null === (hh = this.stopPump) || void 0 === hh || hh.call(this), this.stopPump = null
      }
      start(hh) {
        this.running++;
        const {
          generation: bh
        } = this;
        let Bh = !1,
          xh = null;
        const Vh = () => {
          var hh;
          Bh || (Bh = !0, null === (hh = xh) || void 0 === hh || hh(), bh === this.generation && (this.running--, this.pump()))
        };
        xh = this.clock.after(1e4, Vh), hh().finally(Vh)
      }
    }

    function Zh(hh, bh) {
      return bh.horizontal <= hh.horizontal && bh.vertical <= hh.vertical
    }
  },
  44756: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Hh,
      f: () => Wh,
      j: () => oh,
      l: () => Th
    });
    var xh = Bh(6463),
      Vh = Bh(39667),
      kh = Bh(6437),
      Oh = Bh(44639),
      vh = Bh(42437);
    let Zh = null,
      Rh = null,
      nh = null;

    function oh(hh) {
      Zh = hh, Rh = null
    }

    function Wh() {
      var hh, bh;
      return null !== (hh = null === (bh = Zh) || void 0 === bh ? void 0 : bh.footprint()) && void 0 !== hh ? hh : null
    }

    function Th() {
      var hh;
      Zh = null, Rh = null, null === (hh = nh) || void 0 === hh || hh.sessionStopped()
    }

    function Hh() {
      return nh ??= new vh.d((0, kh.i)(), {
        gc: () => {
          const hh = (0, xh.c)();
          return null === hh ? null : {
            full30s: hh.fullGcs30s(),
            high: null !== hh.highEpisode()
          }
        },
        resetBaseline: () => {
          Rh = null
        },
        markBaseline: () => {
          Rh ??= Wh()
        },
        headroomBytes: () => {
          const hh = Wh();
          return null === hh || null === Rh ? null : Rh + (0, kh.g)() - hh
        },
        sheds: () => {
          var hh, bh;
          return null !== (hh = null === (bh = Zh) || void 0 === bh ? void 0 : bh.sheds()) && void 0 !== hh ? hh : 0
        },
        reachable: Vh.k
      }, {
        now: () => performance.now(),
        after: (hh, bh) => {
          const Bh = setTimeout(bh, hh);
          return () => {
            clearTimeout(Bh)
          }
        }
      }, (() => {
        const hh = (0, Oh.g)();
        null !== hh && (0, Oh.j)(hh)
      }), (hh => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${hh}`)
      })), nh
    }
  },
  44847: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      iconPackKib: () => Wh,
      loadIconPack: () => Zh,
      packedBlockTexture: () => nh,
      packedItemSprite: () => oh
    });
    let xh = null,
      Vh = null,
      kh = null;
    const Oh = new Map,
      vh = new Set;

    function Zh() {
      const hh = "static/media/iconpack.edc28d1e9c454a49.bin";
      return kh ??= (async () => {
        const bh = await fetch(`${Bh.p}${hh}`, {
          priority: "low"
        });
        if (!bh.ok) throw new Error(`HTTP ${bh.status}`);
        const kh = await bh.blob(),
          Oh = new DataView(await kh.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          vh = JSON.parse(await kh.slice(4, 4 + Oh).text());
        let Zh = 4 + Oh;
        const Rh = hh => {
            const bh = new Map;
            for (const [Bh, xh] of hh) bh.set(Bh, {
              start: Zh,
              end: Zh + xh
            }), Zh += xh;
            return bh
          },
          nh = Rh(vh.blocks),
          oh = Rh(vh.items);
        if (Zh !== kh.size) throw new Error(`its header lists ${Zh} bytes of its ${kh.size}`);
        return xh = kh, Vh = {
          blocks: nh,
          items: oh
        }, !0
      })().catch((hh => (kh = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", hh), !1))), kh
    }

    function Rh(hh, bh, Bh) {
      if (null === Bh) return null;
      const kh = `${hh}/${bh}`;
      if (null === xh || null === Vh) return vh.add(kh), Bh;
      const Zh = Oh.get(kh);
      if (void 0 !== Zh) return Zh;
      const Rh = Vh[hh].get(bh);
      if (void 0 === Rh || vh.has(kh)) return Bh;
      const nh = URL.createObjectURL(xh.slice(Rh.start, Rh.end, "image/png"));
      return Oh.set(kh, nh), nh
    }

    function nh(hh, bh) {
      return Rh("blocks", hh, bh)
    }

    function oh(hh, bh) {
      return Rh("items", hh, bh)
    }

    function Wh() {
      return null === xh ? 0 : Math.round(xh.size / 1024)
    }
  },
  39549: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    var xh = Bh(889);

    function Vh(hh) {
      return [Math.max(xh.l.maxChunkHorizAddDistance, hh[0]), Math.max(xh.l.maxChunkVertAddDistance, hh[1])]
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);