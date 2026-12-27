export const id = 53;
export const ids = [53, 348];
export const modules = {
  44911: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      JS_HEAP_CUT_REPORT_AFTER_MS: () => uZ,
      defaultPackChunkKib: () => JZ,
      sendJsHeapCutReport: () => cZ,
      startJsHeapCutReport: () => oZ
    });
    var aZ = QZ(904),
      sZ = QZ(1940),
      GZ = QZ(1951),
      pZ = QZ(1946),
      yZ = QZ(1683),
      rZ = QZ(1756),
      NZ = QZ(3064),
      gZ = QZ(6349),
      IZ = QZ(23),
      CZ = QZ(42048),
      KZ = QZ(44809),
      vZ = QZ(44908);
    const uZ = 9e4;
    let qZ, zZ = !1;
    const hZ = new Map;

    function oZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      zZ || (zZ = !0, (0, gZ.k)() && ((0, yZ.d)("resource", (ZZ => {
        nZ(ZZ.name, ZZ.decodedBodySize)
      })), IZ.l.subscribe("gameJoined", (() => {
        clearTimeout(qZ)
      })), IZ.l.subscribe("gamePlayable", (() => {
        clearTimeout(qZ), qZ = setTimeout(cZ, uZ)
      })), null !== ZZ && (qZ = setTimeout(cZ, Math.max(0, uZ - (performance.now() - ZZ))))))
    }

    function nZ(ZZ, fZ) {
      const QZ = ZZ.split("?")[0];
      var aZ;
      QZ.endsWith(".js") && void 0 !== fZ && Number.isFinite(fZ) && hZ.set(QZ, Math.max(null !== (aZ = hZ.get(QZ)) && void 0 !== aZ ? aZ : 0, fZ))
    }

    function JZ() {
      var ZZ;
      if (null === (0, NZ.t)()) return 0;
      for (const aZ of performance.getEntriesByType("resource")) nZ(aZ.name, aZ.decodedBodySize);
      const fZ = (null !== (ZZ = (0, NZ.e)()) && void 0 !== ZZ ? ZZ : []).filter((ZZ => ZZ.endsWith(".js")));
      let QZ = 0;
      for (const [aZ, sZ] of hZ) {
        (fZ.length > 0 ? fZ.some((ZZ => aZ.endsWith(ZZ))) : aZ.includes("defaultTexturePack")) && (QZ += sZ)
      }
      return 0 === QZ ? null : Math.round(QZ / 1024)
    }

    function cZ() {
      const ZZ = (0, KZ.h)();
      if (null === ZZ || null === (0, rZ.e)().websocketUrl) return;
      const fZ = (0, sZ.b)(),
        QZ = (ZZ, QZ) => {
          (0, GZ.reportClientAnalyticsEvent)({
            type: "milestone",
            milestone: ZZ,
            durationMs: (0, pZ.d)(QZ, aZ.zb),
            ...fZ
          })
        },
        yZ = JZ();
      null !== yZ && QZ("default_pack_chunk_kib", yZ), QZ("icon_pack_kib", (0, vZ.iconPackKib)()), QZ("footprint_estimate_mib", Math.round(ZZ / CZ.f))
    }
  },
  39738: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      g: () => GZ,
      k: () => pZ
    });
    var aZ = QZ(39603);
    let sZ = null;

    function GZ(ZZ) {
      sZ = null === ZZ ? null : {
        ...ZZ
      }
    }

    function pZ(ZZ) {
      return null === sZ ? ZZ : {
        horizontal: Math.min(ZZ.horizontal, sZ.horizontal),
        vertical: Math.min(ZZ.vertical, sZ.vertical)
      }
    }

    function yZ(ZZ) {
      const [fZ, QZ] = (0, aZ.d)(ZZ);
      return null === sZ ? [fZ, QZ] : [Math.max(ZZ[0], Math.min(fZ, sZ.horizontal)), Math.max(ZZ[1], Math.min(QZ, sZ.vertical))]
    }
  },
  42048: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ,
      f: () => sZ,
      h: () => GZ
    });
    const aZ = 1024,
      sZ = 1024 * aZ;

    function GZ(ZZ) {
      return (ZZ / sZ).toFixed(1)
    }
  },
  44703: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => CZ,
      f: () => yZ,
      i: () => gZ,
      l: () => pZ,
      m: () => rZ,
      n: () => IZ
    });
    var aZ = QZ(6303);
    let sZ = null,
      GZ = null;

    function pZ(ZZ, fZ) {
      return sZ = ZZ, GZ = null, rZ(fZ), () => {
        sZ === ZZ && (sZ = null, GZ = null)
      }
    }

    function yZ() {
      return null === GZ ? null : {
        ...GZ
      }
    }

    function rZ(ZZ) {
      var fZ;
      null !== (fZ = sZ) && void 0 !== fZ && fZ(ZZ) && (GZ = {
        ...ZZ
      })
    }
    const NZ = 1;

    function gZ() {
      return function(ZZ, fZ) {
        return null === ZZ ? fZ : null === fZ ? ZZ : Math.min(ZZ, fZ)
      }("undefined" === typeof location ? null : function(ZZ) {
        const fZ = new URLSearchParams(ZZ).get("renderDistanceMax");
        if (null === fZ || !/^\d{1,2}$/.test(fZ)) return null;
        const QZ = Number(fZ);
        return QZ >= 1 && QZ <= 64 ? QZ : null
      }(location.search), (0, aZ.k)() ? NZ : null)
    }

    function IZ(ZZ, fZ) {
      return null === fZ ? ZZ : {
        horizontal: Math.min(ZZ.horizontal, fZ),
        vertical: ZZ.vertical
      }
    }

    function CZ(ZZ, fZ) {
      return null === fZ ? ZZ : IZ(null !== ZZ && void 0 !== ZZ ? ZZ : {
        horizontal: 1 / 0,
        vertical: 1 / 0
      }, fZ)
    }
  },
  42499: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      d: () => GZ,
      h: () => pZ
    });
    var aZ = QZ(42048);
    const sZ = {
      horizontal: 2,
      vertical: 2
    };

    function GZ(ZZ) {
      return ZZ()
    }

    function pZ(ZZ, fZ) {
      return null === fZ ? ZZ : {
        horizontal: Math.min(ZZ.horizontal, fZ.horizontal),
        vertical: Math.min(ZZ.vertical, fZ.vertical)
      }
    }
    class yZ {
      constructor(ZZ, fZ, QZ, aZ) {
        let GZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : () => {};
        this.on = ZZ, this.signals = fZ, this.clock = QZ, this.onCeiling = aZ, this.log = GZ, this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, this.ceiling = void 0, this.target = null, this.lastStepAt = 0, this.lastLogAt = 0, this.stopCheck = null, this.queue = [], this.running = 0, this.generation = 0, this.rings = 0, this.draining = !1, this.held = !1, this.shedsAtJoin = 0, this.shedLogged = !1, this.pressureSince = null, this.stopPump = null, this.pace = ZZ => this.pacing() || this.held ? new Promise(((fZ, QZ) => {
          this.queue.push((() => {
            let aZ;
            try {
              aZ = ZZ()
            } catch (sZ) {
              aZ = Promise.reject(sZ)
            }
            return aZ.then(fZ, QZ)
          })), this.pump()
        })) : ZZ(), this.ceiling = ZZ ? {
          ...sZ
        } : null
      }
      join() {
        if (!this.on) return;
        this.end(), this.joinedAt = this.clock.now(), this.viewed = !1, this.loadsReleased = !1, this.lastStepAt = this.joinedAt, this.rings = 0, this.lastLogAt = this.joinedAt, this.shedsAtJoin = this.signals.sheds(), this.shedLogged = !1, this.signals.resetBaseline();
        const ZZ = this.reachableTarget();
        this.setCeiling(null !== ZZ && rZ(sZ, ZZ) ? null : {
          ...sZ
        }), this.scheduleCheck(), this.log("holding the render distance and pacing loads")
      }
      view() {
        null !== this.joinedAt && (this.viewed = !0)
      }
      leave() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
        null !== this.joinedAt && (ZZ ? (this.endPacing(), this.held = !0, this.log(`${this.queue.length} waiting loads held: the core may be recycled`)) : this.end())
      }
      releaseHeld() {
        this.held && this.drainBacklog()
      }
      setTarget(ZZ) {
        this.target = {
          ...ZZ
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
          generation: ZZ
        } = this;
        return fZ => ZZ !== this.generation ? new Promise((() => {})) : this.pace(fZ)
      }
      check() {
        if (null === this.joinedAt) return;
        const ZZ = this.clock.now(),
          fZ = ZZ - this.joinedAt,
          QZ = fZ >= 36e4,
          aZ = QZ ? !this.gcHigh() : this.calm();
        fZ >= 3e4 && this.signals.markBaseline(), ZZ - this.lastLogAt >= 3e4 && (this.lastLogAt = ZZ, this.logState(fZ)), !this.loadsReleased && fZ >= 18e4 && aZ && (this.loadsReleased = !0, this.log(`loads paced no more, ${Math.round(fZ/1e3)} s after the join`), this.drainBacklog());
        const {
          ceiling: sZ
        } = this, GZ = this.reachableTarget(), pZ = this.signals.sheds() > this.shedsAtJoin;
        if (pZ && null !== sZ && !this.shedLogged && (this.shedLogged = !0, this.log(`rings held: the memory policy shed load, ${Math.round(fZ/1e3)} s after the join`)), null !== sZ && null !== GZ && !pZ && aZ && fZ >= 9e4 && ZZ - this.lastStepAt >= 3e4) {
          var yZ;
          const aZ = function(ZZ, fZ) {
            return ZZ.horizontal < fZ.horizontal ? {
              horizontal: ZZ.horizontal + 1,
              vertical: ZZ.vertical
            } : ZZ.vertical < fZ.vertical ? {
              horizontal: ZZ.horizontal,
              vertical: ZZ.vertical + 1
            } : null
          }(sZ, GZ);
          null === aZ ? (this.lastStepAt = ZZ, this.setCeiling(null), this.log(`ceiling lifted, the setting within it, ${Math.round(fZ/1e3)} s after the join`)) : (QZ || (null !== (yZ = this.signals.headroomBytes()) && void 0 !== yZ ? yZ : 1) > 0) && (this.lastStepAt = ZZ, this.rings++, this.setCeiling(rZ(aZ, GZ) ? null : aZ), this.log(`ring ${this.rings} up: render distance [${aZ.horizontal}, ${aZ.vertical}] of [${GZ.horizontal}, ${GZ.vertical}], ${Math.round(fZ/1e3)} s after the join${QZ?" (backstop)":""}`))
        }
        var NZ;
        if (this.loadsReleased && (null === this.ceiling || pZ)) return this.log(`done ${Math.round(fZ/1e3)} s after the join: rings ${this.rings}`), null === (NZ = this.stopCheck) || void 0 === NZ || NZ.call(this), void(this.stopCheck = null);
        this.scheduleCheck()
      }
      scheduleCheck() {
        var ZZ;
        null === (ZZ = this.stopCheck) || void 0 === ZZ || ZZ.call(this), this.stopCheck = this.clock.after(1e3, (() => {
          this.stopCheck = null, this.check()
        }))
      }
      logState(ZZ) {
        const fZ = this.signals.gc(),
          QZ = this.signals.headroomBytes(),
          sZ = null === this.ceiling ? "none" : `[${this.ceiling.horizontal}, ${this.ceiling.vertical}]`;
        this.log(`${Math.round(ZZ/1e3)} s: rings ${this.rings}, ceiling ${sZ}, loads ${this.loadsReleased?"free":`paced (${this.waiting} waiting)`}, full GCs 30 s ${null===fZ?"-":fZ.full30s}${!0===(null===fZ||void 0===fZ?void 0:fZ.high)?" high":""}, headroom ` + (null === QZ ? "-" : `${Math.round(QZ/aZ.f)} MiB`))
      }
      snapshot() {
        var ZZ, fZ;
        return null === this.joinedAt ? {} : {
          rampS: Math.round((this.clock.now() - this.joinedAt) / 1e3),
          rampRings: this.rings,
          rampCeiling: null !== (ZZ = null === (fZ = this.ceiling) || void 0 === fZ ? void 0 : fZ.horizontal) && void 0 !== ZZ ? ZZ : -1,
          rampPaced: this.pacing()
        }
      }
      calm() {
        const ZZ = this.signals.gc();
        return null === ZZ || ZZ.full30s <= 1 && !ZZ.high
      }
      gcHigh() {
        var ZZ;
        return !0 === (null === (ZZ = this.signals.gc()) || void 0 === ZZ ? void 0 : ZZ.high)
      }
      setCeiling(ZZ) {
        this.ceiling = ZZ, this.onCeiling(null === ZZ ? null : {
          ...ZZ
        })
      }
      end() {
        this.endPacing(), this.drainBacklog()
      }
      endPacing() {
        var ZZ, fZ, QZ;
        this.joinedAt = null, this.viewed = !1, this.loadsReleased = !0, null === (ZZ = this.stopCheck) || void 0 === ZZ || ZZ.call(this), this.stopCheck = null, null !== this.ceiling && (fZ = this.ceiling, QZ = sZ, fZ.horizontal === QZ.horizontal && fZ.vertical === QZ.vertical) || this.setCeiling({
          ...sZ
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
        const ZZ = this.pacing() || this.draining;
        for (; this.queue.length > 0 && (!ZZ || 0 === this.running);) {
          if (this.pacing() && !this.calm()) {
            const ZZ = this.clock.now();
            if (this.pressureSince ??= ZZ, ZZ - this.pressureSince < 3e3) return void(this.stopPump = this.clock.after(250, (() => {
              this.stopPump = null, this.pump()
            })))
          }
          this.pressureSince = null;
          const ZZ = this.queue.shift();
          if (void 0 === ZZ) return;
          this.start(ZZ)
        }
        0 === this.queue.length && (this.draining = !1)
      }
      cancelPump() {
        var ZZ;
        null === (ZZ = this.stopPump) || void 0 === ZZ || ZZ.call(this), this.stopPump = null
      }
      start(ZZ) {
        this.running++;
        const {
          generation: fZ
        } = this;
        let QZ = !1,
          aZ = null;
        const sZ = () => {
          var ZZ;
          QZ || (QZ = !0, null === (ZZ = aZ) || void 0 === ZZ || ZZ(), fZ === this.generation && (this.running--, this.pump()))
        };
        aZ = this.clock.after(1e4, sZ), ZZ().finally(sZ)
      }
    }

    function rZ(ZZ, fZ) {
      return fZ.horizontal <= ZZ.horizontal && fZ.vertical <= ZZ.vertical
    }
  },
  44809: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => vZ,
      h: () => CZ,
      l: () => IZ,
      n: () => KZ
    });
    var aZ = QZ(6388),
      sZ = QZ(39738),
      GZ = QZ(6368),
      pZ = QZ(44703),
      yZ = QZ(42499);
    let rZ = null,
      NZ = null,
      gZ = null;

    function IZ(ZZ) {
      rZ = ZZ, NZ = null
    }

    function CZ() {
      var ZZ, fZ;
      return null !== (ZZ = null === (fZ = rZ) || void 0 === fZ ? void 0 : fZ.footprint()) && void 0 !== ZZ ? ZZ : null
    }

    function KZ() {
      var ZZ;
      rZ = null, NZ = null, null === (ZZ = gZ) || void 0 === ZZ || ZZ.sessionStopped()
    }

    function vZ() {
      return gZ ??= new yZ.c((0, GZ.k)(), {
        gc: () => {
          const ZZ = (0, aZ.b)();
          return null === ZZ ? null : {
            full30s: ZZ.fullGcs30s(),
            high: null !== ZZ.highEpisode()
          }
        },
        resetBaseline: () => {
          NZ = null
        },
        markBaseline: () => {
          NZ ??= CZ()
        },
        headroomBytes: () => {
          const ZZ = CZ();
          return null === ZZ || null === NZ ? null : NZ + (0, GZ.i)() - ZZ
        },
        sheds: () => {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = rZ) || void 0 === fZ ? void 0 : fZ.sheds()) && void 0 !== ZZ ? ZZ : 0
        },
        reachable: sZ.k
      }, {
        now: () => performance.now(),
        after: (ZZ, fZ) => {
          const QZ = setTimeout(fZ, ZZ);
          return () => {
            clearTimeout(QZ)
          }
        }
      }, (() => {
        const ZZ = (0, pZ.f)();
        null !== ZZ && (0, pZ.m)(ZZ)
      }), (ZZ => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${ZZ}`)
      })), gZ
    }
  },
  44908: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      iconPackKib: () => CZ,
      loadIconPack: () => rZ,
      packedBlockTexture: () => gZ,
      packedItemSprite: () => IZ
    });
    let aZ = null,
      sZ = null,
      GZ = null;
    const pZ = new Map,
      yZ = new Set;

    function rZ() {
      const ZZ = "static/media/iconpack.edc28d1e9c454a49.bin";
      return GZ ??= (async () => {
        const fZ = await fetch(`${QZ.p}${ZZ}`, {
          priority: "low"
        });
        if (!fZ.ok) throw new Error(`HTTP ${fZ.status}`);
        const GZ = await fZ.blob(),
          pZ = new DataView(await GZ.slice(0, 4).arrayBuffer()).getUint32(0, !0),
          yZ = JSON.parse(await GZ.slice(4, 4 + pZ).text());
        let rZ = 4 + pZ;
        const NZ = ZZ => {
            const fZ = new Map;
            for (const [QZ, aZ] of ZZ) fZ.set(QZ, {
              start: rZ,
              end: rZ + aZ
            }), rZ += aZ;
            return fZ
          },
          gZ = NZ(yZ.blocks),
          IZ = NZ(yZ.items);
        if (rZ !== GZ.size) throw new Error(`its header lists ${rZ} bytes of its ${GZ.size}`);
        return aZ = GZ, sZ = {
          blocks: gZ,
          items: IZ
        }, !0
      })().catch((ZZ => (GZ = null, console.warn("[bloxd-wasm-client] the packed icon files did not load (the next join fetches them again)", ZZ), !1))), GZ
    }

    function NZ(ZZ, fZ, QZ) {
      if (null === QZ) return null;
      const GZ = `${ZZ}/${fZ}`;
      if (null === aZ || null === sZ) return yZ.add(GZ), QZ;
      const rZ = pZ.get(GZ);
      if (void 0 !== rZ) return rZ;
      const NZ = sZ[ZZ].get(fZ);
      if (void 0 === NZ || yZ.has(GZ)) return QZ;
      const gZ = URL.createObjectURL(aZ.slice(NZ.start, NZ.end, "image/png"));
      return pZ.set(GZ, gZ), gZ
    }

    function gZ(ZZ, fZ) {
      return NZ("blocks", ZZ, fZ)
    }

    function IZ(ZZ, fZ) {
      return NZ("items", ZZ, fZ)
    }

    function CZ() {
      return null === aZ ? 0 : Math.round(aZ.size / 1024)
    }
  },
  39603: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => sZ
    });
    var aZ = QZ(913);

    function sZ(ZZ) {
      return [Math.max(aZ.h.maxChunkHorizAddDistance, ZZ[0]), Math.max(aZ.h.maxChunkVertAddDistance, ZZ[1])]
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);