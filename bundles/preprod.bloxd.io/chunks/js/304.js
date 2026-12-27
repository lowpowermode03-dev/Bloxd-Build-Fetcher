export const id = 304;
export const ids = [304];
export const modules = {
  42420: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => rZ,
      f: () => gZ,
      j: () => NZ
    });
    var aZ = QZ(1866),
      sZ = QZ(826);

    function GZ() {
      return "mobileAndroid" === sZ.siteUsed
    }
    let pZ;

    function yZ() {
      return pZ ??= new URLSearchParams(window.location.search).has("warmBeforeJoin"), pZ
    }

    function rZ(ZZ) {
      return ZZ && GZ() && !yZ()
    }

    function NZ() {
      const ZZ = navigator.userAgent.includes("Chrome/") ? new URLSearchParams(window.location.search).get("warmBeforeJoin") : null;
      return null !== ZZ ? "0" === ZZ ? "warm_off" : "warm_on" : GZ() ? "warm_app" : (0, aZ.g)("userAgentData" in navigator, navigator.userAgent, navigator.platform) ? "warm_on" : "warm_none"
    }

    function gZ() {
      return GZ() ? "Android app hold" + (yZ() ? " (?warmBeforeJoin= overrides)" : "") : null
    }
  },
  42131: (ZZ, fZ, QZ) => {
    function aZ(ZZ, fZ, QZ) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ZZ, fZ).getContext("2d", QZ);
      const aZ = document.createElement("canvas");
      return aZ.width = ZZ, aZ.height = fZ, aZ.getContext("2d", QZ)
    }

    function sZ(ZZ, fZ) {
      return ZZ.getContext("2d", fZ)
    }
    QZ.d(fZ, {
      c: () => sZ,
      d: () => aZ
    })
  },
  42416: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => yZ
    });
    const aZ = 1 << 20,
      sZ = 1 << 21,
      GZ = 1024,
      pZ = 2048;

    function yZ(ZZ, fZ, QZ) {
      const yZ = ZZ + aZ,
        rZ = fZ + GZ,
        NZ = QZ + aZ;
      return yZ < 0 || yZ >= sZ || NZ < 0 || NZ >= sZ || rZ < 0 || rZ >= pZ ? -1 : (yZ * sZ + NZ) * pZ + rZ
    }
  },
  42411: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ,
      h: () => pZ,
      k: () => sZ,
      n: () => GZ,
      q: () => gZ,
      s: () => NZ,
      u: () => rZ,
      y: () => yZ
    });
    QZ(6246);
    QZ(42416);

    function aZ(ZZ) {}

    function sZ(ZZ) {}

    function GZ(ZZ) {}

    function pZ(ZZ) {}

    function yZ(ZZ) {}

    function rZ(ZZ, fZ, QZ) {}

    function NZ(ZZ) {}

    function gZ(ZZ) {}
  },
  42398: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => JZ,
      e: () => wZ,
      f: () => MZ,
      i: () => mZ,
      l: () => EZ,
      n: () => tZ,
      o: () => nZ,
      r: () => hZ,
      u: () => oZ,
      x: () => eZ,
      B: () => OZ,
      C: () => AZ,
      F: () => kZ,
      H: () => xZ,
      K: () => iZ,
      N: () => PZ
    });
    var aZ = QZ(8383),
      sZ = QZ(42407),
      GZ = (QZ(42411), QZ(9));
    class pZ {
      constructor(ZZ, fZ) {
        this.memory = ZZ, this.access = fZ, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new GZ.i(0), this.f32 = new GZ.e(0), this.u8 = new GZ.d(0), this.dataView = new GZ.f(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, GZ.C)(this.memory()), this.u32 = new GZ.i(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new GZ.e(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new GZ.d(this.buffer, this.ptr, this.capacity), this.dataView = new GZ.f(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, GZ.C)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ZZ) {
        return !!this.fits(ZZ) || (this.dropped++, !1)
      }
      fits(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const QZ = fZ + ZZ;
        return QZ <= this.capacity || QZ <= aZ.fd && 0 !== this.access.reserve(QZ) && (this.refresh(), QZ <= this.capacity)
      }
      consume(ZZ) {
        const fZ = this.cursor - ZZ;
        fZ > 0 && ZZ > 0 && (this.ensureViews(), this.u8.copyWithin(0, ZZ, this.cursor)), this.cursor = fZ > 0 ? fZ : 0
      }
      writeRecord(ZZ, fZ, QZ, sZ, GZ) {
        if (!this.room(aZ.Rb)) return !1;
        const pZ = this.cursor >>> 2;
        return this.u32[pZ] = 65535 & ZZ | (65535 & fZ) << 16, this.f32[pZ + 1] = QZ, this.f32[pZ + 2] = sZ, this.u32[pZ + 3] = GZ >>> 0, this.cursor += aZ.Rb, !0
      }
      writeOptions(ZZ, fZ) {
        const QZ = fZ.byteLength,
          sZ = aZ.Rb + (0, aZ.Le)(QZ);
        if (!this.fits(sZ)) return !1;
        const GZ = this.cursor,
          pZ = GZ >>> 2;
        this.u32[pZ] = aZ.Ub.Options, this.u32[pZ + 1] = QZ, this.u32[pZ + 2] = 0, this.u32[pZ + 3] = ZZ >>> 0;
        const yZ = GZ + aZ.Rb;
        return this.u8.set(fZ, yZ), this.u8.fill(0, yZ + QZ, GZ + sZ), this.cursor += sZ, !0
      }
      writeWorkerRecord(ZZ, fZ, QZ, sZ, GZ, pZ) {
        const yZ = pZ.byteLength,
          rZ = aZ.ce + (0, aZ.Le)(yZ);
        if (yZ > aZ._d) return this.dropped++, !1;
        if (!this.room(rZ)) return !1;
        const NZ = this.cursor,
          gZ = NZ >>> 2;
        this.u32[gZ] = ZZ >>> 0, this.u32[gZ + 1] = 65535 & fZ | (65535 & QZ) << 16, this.u32[gZ + 2] = sZ >>> 0, this.u32[gZ + 3] = GZ >>> 0, this.u32[gZ + 4] = yZ;
        const IZ = NZ + aZ.ce;
        return this.u8.set(pZ, IZ), this.u8.fill(0, IZ + yZ, NZ + rZ), this.cursor += rZ, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ZZ, fZ) {
        return this.writeNet(aZ.Cc.Frame, ZZ, fZ)
      }
      writeOpen(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(aZ.Cc.Open, ZZ, rZ(fZ))
      }
      writeClose(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(aZ.Cc.Close, ZZ, rZ(fZ))
      }
      writeNet(ZZ, fZ, QZ) {
        const sZ = QZ.byteLength,
          GZ = aZ.yc + (0, aZ.Le)(sZ);
        if (sZ > aZ.qc) return this.dropped++, !1;
        if (!this.room(GZ)) return !1;
        const pZ = this.cursor;
        this.u32[pZ >>> 2] = sZ, this.u32[1 + (pZ >>> 2)] = (0, aZ.Ie)(ZZ, fZ);
        const yZ = pZ + aZ.yc;
        return this.u8.set(QZ, yZ), this.u8.fill(0, yZ + sZ, pZ + GZ), this.cursor += GZ, !0
      }
      KC(ZZ, fZ, QZ) {
        const sZ = aZ.K + (0, aZ.Le)(QZ);
        if (!this.room(sZ)) return -1;
        const GZ = this.cursor;
        this.u32[GZ >>> 2] = 65535 & ZZ | (65535 & fZ) << 16, this.u32[1 + (GZ >>> 2)] = QZ;
        const pZ = GZ + aZ.K;
        return this.u8.fill(0, pZ, GZ + sZ), this.cursor += sZ, pZ
      }
      growForCmd(ZZ) {
        return this.fits(aZ.K + (0, aZ.Le)(ZZ), 0)
      }
      writeCmd(ZZ, fZ, QZ) {
        const aZ = this.KC(ZZ, fZ, QZ.byteLength);
        return !(aZ < 0) && (this.u8.set(QZ, aZ), !0)
      }
      copyWritten(ZZ, fZ) {
        return this.ensureViews(), this.u8.slice(ZZ, ZZ + fZ)
      }
    }
    const yZ = new GZ.d(0);

    function rZ(ZZ) {
      if (0 === ZZ) return yZ;
      const fZ = new GZ.d(aZ.uc);
      for (let QZ = 0; QZ < aZ.uc; QZ++) fZ[QZ] = ZZ >>> 8 * QZ & 255;
      return fZ
    }
    class NZ {
      constructor(ZZ, fZ) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new pZ(fZ, {
          ptr: () => ZZ.jK(),
          capacity: () => ZZ.H6(),
          reserve: fZ => ZZ.H0(fZ)
        }), this.net = new pZ(fZ, {
          ptr: () => ZZ.W8(),
          capacity: () => ZZ.K8(),
          reserve: fZ => ZZ.f_(fZ)
        }), this.worker = new pZ(fZ, {
          ptr: () => ZZ.QZZ(),
          capacity: () => ZZ.fZZ(),
          reserve: fZ => ZZ.Q_(fZ)
        }), this.cmd = new pZ(fZ, {
          ptr: () => ZZ.Cx(),
          capacity: () => ZZ.Nx(),
          reserve: fZ => ZZ.Ix(fZ)
        })
      }
      reset(ZZ, fZ, QZ) {
        this.input.consume(ZZ), this.worker.consume(fZ), this.cmd.consume(QZ)
      }
    }
    var gZ = QZ(42420),
      IZ = QZ(42053),
      CZ = QZ(4548),
      KZ = QZ(8376),
      vZ = QZ(42429);
    const uZ = 1 << 24,
      qZ = "coreFrame",
      zZ = "fatalStatus",
      hZ = "otherCall",
      oZ = "coreRings",
      nZ = "netIn",
      JZ = "abi",
      cZ = "netOut",
      bZ = "workerOut",
      AZ = "worldgenHost",
      WZ = "eventWalker",
      SZ = "netEvent",
      LZ = "envEvent",
      eZ = "sharedTables",
      MZ = "inputAction",
      XZ = "frameSends",
      dZ = new Set([WZ, SZ, LZ, XZ, MZ, eZ]),
      EZ = "wasmMemory",
      tZ = "meshHost";

    function iZ(ZZ, fZ) {
      ZZ.forEachWorkerOut(((QZ, sZ, GZ) => {
        if ((0, aZ.ze)(QZ)) try {
          var pZ;
          null === (pZ = fZ.worldgen) || void 0 === pZ || pZ.take(QZ, GZ)
        } catch (rZ) {
          ZZ.crash(AZ, rZ)
        } else try {
          var yZ;
          null === (yZ = fZ.mesh) || void 0 === yZ || yZ.take(QZ, sZ, GZ)
        } catch (rZ) {
          ZZ.crash(tZ, rZ)
        }
      }))
    }
    const HZ = 1048576;

    function PZ(ZZ, fZ) {
      let QZ = !1;
      const aZ = () => {
        QZ = !1, fZ()
      };
      return () => {
        !QZ && ZZ.cursor >= HZ && (QZ = !0, queueMicrotask(aZ))
      }
    }
    const UZ = new Set([zZ, hZ, AZ, tZ]);

    function kZ(ZZ) {
      return dZ.has(ZZ.site) ? ZZ.error instanceof WebAssembly.RuntimeError || (0, sZ.m)(ZZ.error) : !UZ.has(ZZ.site) && ZZ.error instanceof Error
    }
    const VZ = "events",
      DZ = [],
      YZ = "debugLog",
      OZ = "terrainTextures",
      FZ = "setShaderPack",
      TZ = "sunShadowTextures",
      RZ = "joinWarm",
      mZ = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      lZ = new TextDecoder;

    function xZ(ZZ, fZ) {
      const {
        site: QZ,
        error: sZ,
        header: GZ
      } = ZZ, pZ = GZ ? (0, aZ.te)(GZ.lastError) : "noFrame", yZ = `CORE-${QZ===zZ?pZ:QZ}`, rZ = null === sZ || void 0 === sZ ? "" : ` ${(0,IZ.g)(sZ)}`, NZ = {
        site: QZ,
        wasmBuild: fZ.wasm,
        clientVersion: fZ.client
      };
      return GZ && (NZ.status = String(GZ.status), NZ.lastError = pZ, NZ.lastErrorCode = String(GZ.lastError), NZ.lastErrorDetail = String(GZ.lastErrorDetail), NZ.errorCount = String(GZ.errorCount), NZ.frameIndex = String(GZ.frameIndex), NZ.tickIndex = String(GZ.tickIndex)), {
        code: yZ,
        message: `core ${QZ}, last error ${pZ};${rZ}`,
        details: NZ
      }
    }
    class wZ {
      constructor(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ZZ, this.memory = fZ, this.handlers = QZ, this.webGpu = aZ, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: DZ,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new NZ(ZZ, fZ)
      }
      get netKeptFrames() {
        return this.keptFrames
      }
      get netWrittenSinceFrame() {
        return this.rings.net.cursor - this.netKept
      }
      hasPendingCommands() {
        return this.rings.cmd.cursor > 0
      }
      framePaces(ZZ) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.jB(ZZ)
        } catch (fZ) {
          return this.crash(qZ, fZ), !1
        }
      }
      renderMid(ZZ) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return aZ.jc.Refused;
        try {
          return this.core.av(ZZ, this.rings.input.cursor)
        } catch (fZ) {
          return this.crash(qZ, fZ), aZ.jc.Refused
        }
      }
      midRefusal(ZZ) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.B5) return uZ;
        try {
          return this.core.B5(ZZ)
        } catch (fZ) {
          return this.crash(qZ, fZ), uZ
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ZZ, fZ) {
        var QZ;
        let GZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: pZ,
          net: yZ,
          worker: rZ,
          cmd: NZ
        } = this.rings, gZ = yZ.cursor, IZ = fZ && !this.drawsHeld;
        let CZ = aZ.fb.Fatal;
        const uZ = pZ.cursor,
          hZ = rZ.cursor,
          oZ = NZ.cursor;
        let JZ, cZ = null;
        const bZ = this.handlers.onSends;
        try {
          const fZ = (IZ ? aZ.Bb.Draws : 0) | (GZ ? aZ.Bb.NetAll : 0) | (bZ ? aZ.Bb.StopForSends : 0);
          CZ = (0, vZ.g)((() => {
            let QZ = this.core.frame(ZZ, uZ, yZ.cursor, hZ, fZ, oZ);
            for (; QZ === aZ.Jd && bZ;) {
              var sZ;
              if (JZ ??= null === (sZ = this.gameHost) || void 0 === sZ ? void 0 : sZ.takeFault(), void 0 === JZ && !this.takeSends(bZ)) return aZ.fb.Fatal;
              QZ = this.core.Iv()
            }
            return QZ
          }))
        } catch (OZ) {
          cZ = {
            error: OZ
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, JZ ??= null === (QZ = this.gameHost) || void 0 === QZ ? void 0 : QZ.takeFault();
        const AZ = this.stopped || null !== cZ || void 0 !== JZ;
        this.rings.reset(AZ ? pZ.cursor : uZ, AZ ? rZ.cursor : hZ, AZ ? NZ.cursor : oZ);
        const LZ = null === cZ && void 0 === JZ,
          eZ = LZ && !this.stopped && CZ === aZ.fb.Fatal && 0 === this.core.I6(),
          MZ = LZ && !eZ ? this.headerView() : null,
          XZ = eZ ? {
            ...null !== (dZ = this.lastHeader) && void 0 !== dZ ? dZ : (0, aZ.Me)(new Uint32Array(aZ.Hb)),
            status: aZ.fb.Fatal,
            lastError: aZ.bb.CoreBusy,
            lastErrorDetail: 0
          } : null === MZ ? null : (0, aZ.Me)(MZ);
        var dZ;
        null !== XZ && (this.lastHeader = XZ);
        const EZ = null !== XZ && CZ !== aZ.fb.Fatal,
          tZ = EZ && null !== MZ ? MZ[aZ.Ib.NetInKept] : 0,
          iZ = EZ && tZ <= gZ && tZ % 4 === 0 ? tZ : null;
        var HZ, PZ;
        null !== XZ && null !== iZ && CZ === aZ.fb.Errors && (null === (HZ = (PZ = this.handlers).onErrors) || void 0 === HZ || HZ.call(PZ, XZ));
        const UZ = null === iZ ? DZ : this.readEvents(gZ);
        if (yZ.consume(gZ - (null !== iZ && void 0 !== iZ ? iZ : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== iZ && void 0 !== iZ ? iZ : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== cZ) return this.crash(qZ, void 0 === JZ || JZ instanceof sZ.e ? cZ.error : JZ), !1;
        if (void 0 !== JZ || null === XZ) return this.crashOn(qZ, JZ), !1;
        if (eZ) return this.crash(zZ, null), !1;
        const kZ = this.headerView()[aZ.Ib.FrameDraw];
        if (this.lastFrameKind = (0, KZ.d)(IZ, kZ), CZ === aZ.fb.Fatal) return this.crash(zZ, null), !1;
        if (null === iZ) return this.crash(nZ, `the core kept ${tZ} of ${gZ} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ZZ = this.frameEvents,
            fZ = this.headerView();
          ZZ.ptr = fZ[aZ.Ib.EventsPtr], ZZ.len = fZ[aZ.Ib.EventsLen], ZZ.net = UZ, ZZ.kind = this.lastFrameKind;
          try {
            this.eventWalker(ZZ)
          } catch (OZ) {
            return this.crashOn(WZ, OZ), !1
          }
          return this.handEnvEvents()
        }
        for (const aZ of UZ) {
          if (this.stopped) return !1;
          try {
            var VZ, YZ;
            null === (VZ = (YZ = this.handlers).onNetEvent) || void 0 === VZ || VZ.call(YZ, aZ)
          } catch (OZ) {
            return this.crashOn(SZ, OZ), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const GZ of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ZZ, fZ;
            null === (ZZ = (fZ = this.handlers).onReconnectGrace) || void 0 === ZZ || ZZ.call(fZ, GZ)
          } catch (sZ) {
            return this.crashOn(SZ, sZ), !1
          }
        }
        for (const GZ of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var QZ, aZ;
            null === (QZ = (aZ = this.handlers).onEnvEvent) || void 0 === QZ || QZ.call(aZ, GZ)
          } catch (sZ) {
            return this.crashOn(LZ, sZ), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(ZZ) {
        this.eventWalker = ZZ
      }
      get afterWalkMs() {
        var ZZ;
        return null !== (ZZ = this.frameEvents.afterWalkMs) && void 0 !== ZZ ? ZZ : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: ZZ
        } = this.rings;
        try {
          const fZ = this.unsentUiPrefs;
          fZ && ZZ.writeRecord(aZ.Ub.UiPrefs, 0, fZ.nametagCutDistance, 0, (0, aZ.Ne)(fZ)) && (this.unsentUiPrefs = null);
          const QZ = this.unsentEnvPrefs;
          QZ && ZZ.writeRecord(aZ.Ub.EnvPrefs, (0, aZ.we)(QZ), QZ.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const sZ = this.unsentLookPrefs;
          sZ && ZZ.writeRecord(aZ.Ub.Sensitivity, 0, sZ.mouse, sZ.touch, (0, CZ.h)(sZ.fovPercent)) && (this.unsentLookPrefs = null);
          let GZ = 0;
          for (const {
              aux: aZ,
              payload: pZ
            }
            of this.unsentOptions) {
            if (!ZZ.writeOptions(aZ, pZ)) {
              if (ZZ.cursor > 0) break;
              this.optionsDropped++
            }
            GZ++
          }
          GZ > 0 && this.unsentOptions.splice(0, GZ)
        } catch (fZ) {
          return this.crash(oZ, fZ), !1
        }
        return !0
      }
      setHoldDraws(ZZ) {
        this.drawsHeld = ZZ
      }
      setUiPrefs(ZZ) {
        this.unsentUiPrefs = {
          ...ZZ
        }
      }
      setEnvPrefs(ZZ) {
        this.unsentEnvPrefs = {
          ...ZZ
        }
      }
      setLookPrefs(ZZ) {
        this.unsentLookPrefs = {
          ...ZZ
        }
      }
      queueOptions(ZZ, fZ) {
        return !this.isStopped && (fZ.byteLength > aZ.Jc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ZZ,
          payload: fZ
        }), !0))
      }
      setChunkCap(ZZ) {
        return this.callCore("setChunkCap", null, (fZ => fZ.b_(ZZ)))
      }
      shedMemory(ZZ) {
        const fZ = this.callCore("shedMemory", null, (fZ => fZ.R_(ZZ)));
        return 0 === fZ ? null : fZ
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ZZ => {
          ZZ.K4()
        }))
      }
      addDistanceInUse() {
        const ZZ = this.callCore("addDistanceInUse", null, (ZZ => ZZ.lR()));
        return 0 === ZZ ? null : ZZ
      }
      setChunkAddDistance(ZZ, fZ) {
        return this.callCore("setChunkAddDistance", !1, (QZ => QZ.J_(ZZ, fZ)))
      }
      setGameHost(ZZ) {
        return this.callCore("setGameHost", !1, (fZ => (fZ.lB(ZZ), this.gameHost = ZZ, !0)))
      }
      setAntiCheatProbes(ZZ) {
        return this.callCore("setAntiCheatProbes", !1, (fZ => fZ.q_(ZZ)))
      }
      setAmbientOcclusion(ZZ) {
        this.callCore("setAmbientOcclusion", void 0, (fZ => {
          fZ.v_(ZZ)
        }))
      }
      setPoseLod(ZZ) {
        this.callCore("setPoseLod", void 0, (fZ => {
          fZ.M_(ZZ)
        }))
      }
      setReleaseHiddenDayNight(ZZ) {
        this.callCore("setReleaseHiddenDayNight", void 0, (fZ => {
          fZ.vF(ZZ)
        }))
      }
      setAmbient(ZZ) {
        this.callCore("setAmbient", void 0, (fZ => {
          fZ.yv(ZZ)
        }))
      }
      setDebugLog(ZZ, fZ) {
        this.callCore(YZ, void 0, (QZ => {
          QZ.Gv(ZZ, fZ)
        }))
      }
      takeDebugLog(ZZ) {
        return this.callCore(YZ, [], (fZ => fZ.pv(ZZ)))
      }
      setTextureLayers(ZZ) {
        return this.callCore("setTextureLayers", !1, (fZ => fZ.F_(ZZ)))
      }
      setBlockColours(ZZ) {
        let {
          blocks: fZ,
          counts: QZ,
          values: aZ
        } = ZZ;
        return this.callCore("setBlockColours", !1, (ZZ => ZZ.TY(fZ, QZ, aZ)))
      }
      terrainTextureNames() {
        return this.callCore(OZ, [], (ZZ => ZZ.ZZZ()))
      }
      setTerrainTextures(ZZ, fZ, QZ, aZ) {
        return this.callCore(OZ, !1, (sZ => sZ.Y_(ZZ, QZ, fZ, aZ)))
      }
      setShaderPack(ZZ, fZ, QZ, aZ, sZ, GZ) {
        return this.callCore(FZ, !1, (pZ => {
          var yZ, rZ;
          return null !== (yZ = null === (rZ = pZ.P_) || void 0 === rZ ? void 0 : rZ.call(pZ, ZZ, fZ, QZ, aZ, sZ, GZ)) && void 0 !== yZ && yZ
        }))
      }
      setShaderPackPreset(ZZ, fZ) {
        return this.callCore(FZ, !1, (QZ => {
          var aZ, sZ;
          return null !== (aZ = null === (sZ = QZ.aU) || void 0 === sZ ? void 0 : sZ.call(QZ, ZZ, fZ)) && void 0 !== aZ && aZ
        }))
      }
      setShaderPackSeconds(ZZ) {
        return this.callCore(FZ, !1, (fZ => !!fZ.U_ && (fZ.U_(ZZ), !0)))
      }
      warmBeforeJoin(ZZ, fZ, QZ) {
        fZ !== mZ.Joined && (0, gZ.b)(this.webGpu) || this.callCore(RZ, void 0, (aZ => {
          var sZ;
          null === (sZ = aZ.uB) || void 0 === sZ || sZ.call(aZ, ZZ, fZ, QZ)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(RZ, null, (ZZ => {
          var fZ, QZ;
          return null !== (fZ = null === (QZ = ZZ.nB) || void 0 === QZ ? void 0 : QZ.call(ZZ)) && void 0 !== fZ ? fZ : null
        }))
      }
      takeHeldRows() {
        return this.callCore(hZ, [], (ZZ => {
          var fZ, QZ;
          return null !== (fZ = null === (QZ = ZZ.x_) || void 0 === QZ ? void 0 : QZ.call(ZZ)) && void 0 !== fZ ? fZ : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(TZ, null, (ZZ => {
          var fZ, QZ;
          return null !== (fZ = null === (QZ = ZZ.m_) || void 0 === QZ ? void 0 : QZ.call(ZZ)) && void 0 !== fZ ? fZ : null
        }))
      }
      setSunShadowTexture(ZZ, fZ, QZ, aZ, sZ) {
        this.callCore(TZ, void 0, (GZ => {
          var pZ;
          null === (pZ = GZ.k_) || void 0 === pZ || pZ.call(GZ, ZZ, fZ, QZ, aZ, sZ)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(TZ, [], (ZZ => {
          var fZ, QZ;
          return null !== (fZ = null === (QZ = ZZ.j_) || void 0 === QZ ? void 0 : QZ.call(ZZ)) && void 0 !== fZ ? fZ : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(TZ, null, (ZZ => {
          var fZ, QZ;
          return null !== (fZ = null === (QZ = ZZ.l_) || void 0 === QZ ? void 0 : QZ.call(ZZ)) && void 0 !== fZ ? fZ : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(hZ, null, (ZZ => {
          var fZ, QZ;
          return null !== (fZ = null === (QZ = ZZ.T_) || void 0 === QZ ? void 0 : QZ.call(ZZ)) && void 0 !== fZ ? fZ : null
        }))
      }
      callCore(ZZ, fZ, QZ) {
        if (this.stopped) return fZ;
        try {
          return QZ(this.core)
        } catch (aZ) {
          return this.crash(ZZ, aZ), fZ
        }
      }
      readEvents(ZZ) {
        this.netOffsets.length = 0;
        const fZ = this.headerView(),
          QZ = fZ[aZ.Ib.EventsPtr],
          sZ = fZ[aZ.Ib.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === sZ) return DZ;
        const GZ = [],
          pZ = this.memory().buffer;
        if (QZ % 4 !== 0 || QZ + sZ > pZ.byteLength) return this.crash(VZ, `events of ${sZ} bytes at ${QZ} outside ${pZ.byteLength} bytes of memory`), DZ;
        const yZ = new DataView(pZ, QZ, sZ),
          rZ = this.rings.net,
          NZ = (fZ, QZ) => fZ + QZ <= ZZ ? rZ.copyWritten(fZ, QZ) : null;
        let gZ = 0;
        for (; gZ < sZ;) {
          const ZZ = gZ + aZ.tb,
            fZ = ZZ <= sZ ? yZ.getUint32(gZ, !0) : -1,
            rZ = fZ >>> 16;
          if (fZ < 0 || rZ > sZ - ZZ) return this.crash(VZ, `event record at ${gZ} overruns its ${sZ} bytes`), DZ;
          const LZ = 65535 & fZ,
            eZ = fZ => yZ.getUint32(ZZ + 4 * fZ, !0);
          if (LZ === aZ.xb.RawMessage) {
            const ZZ = rZ >= aZ.hd.BYTES ? 65535 & eZ(1) : -1,
              fZ = ZZ === aZ.hd.STRING_TYPE,
              QZ = rZ === (fZ ? aZ.hd.STRING_TYPE_BYTES : aZ.hd.BYTES) ? NZ(eZ(2), eZ(3)) : null,
              sZ = fZ && QZ ? NZ(eZ(4), eZ(5)) : null;
            if (!QZ || fZ && !sZ) return this.crash(VZ, `RawMessage at ${gZ} of ${rZ} bytes names bytes outside net-in`), DZ;
            this.netOffsets.push(gZ), GZ.push({
              type: "message",
              conn: eZ(0),
              hg: ZZ,
              payloadKind: eZ(1) >>> 16,
              payload: QZ,
              stringType: sZ ? lZ.decode(sZ) : null
            })
          } else if (LZ === aZ.xb.CoreErrors) {
            var IZ, CZ;
            const ZZ = rZ >= 4 ? eZ(0) : -1;
            if (ZZ < 0 || ZZ > aZ.$.PAIRS_MAX || rZ !== 4 * (aZ.$.FIXED_WORDS + aZ.$.PAIR_WORDS * ZZ)) return this.crash(VZ, `CoreErrors at ${gZ} of ${rZ} bytes`), DZ;
            const fZ = [];
            for (let QZ = 0; QZ < ZZ; QZ++) fZ.push({
              code: eZ(1 + 2 * QZ),
              detail: eZ(2 + 2 * QZ)
            });
            null === (IZ = (CZ = this.handlers).onCoreErrors) || void 0 === IZ || IZ.call(CZ, fZ, eZ(1 + 2 * ZZ))
          } else if (LZ === aZ.xb.RenderReload) {
            var KZ, vZ;
            if (rZ !== aZ.qd.BYTES) return this.crash(VZ, `RenderReload at ${gZ} of ${rZ} bytes`), DZ;
            null === (KZ = (vZ = this.handlers).onRenderReload) || void 0 === KZ || KZ.call(vZ, eZ(0), eZ(1), eZ(2))
          } else if (LZ === aZ.xb.JoinPreloadEnded) {
            var uZ, qZ;
            if (rZ !== aZ.Xb.BYTES) return this.crash(VZ, `JoinPreloadEnded at ${gZ} of ${rZ} bytes`), DZ;
            null === (uZ = (qZ = this.handlers).onJoinPreloadEnded) || void 0 === uZ || uZ.call(qZ, {
              chunks: eZ(aZ.Xb.CHUNKS),
              bytes: eZ(aZ.Xb.BYTES_HELD),
              asked: eZ(aZ.Xb.ASKED),
              replaced: eZ(aZ.Xb.REPLACED),
              dropped: eZ(aZ.Xb.DROPPED)
            })
          } else if (LZ === aZ.xb.Images) {
            var zZ, hZ;
            null === (zZ = (hZ = this.handlers).onImages) || void 0 === zZ || zZ.call(hZ, new Uint8Array(pZ.slice(QZ + ZZ, QZ + ZZ + rZ)))
          } else if (LZ === aZ.xb.ModelRequests)
            for (let QZ = 0; QZ < rZ >>> 2; QZ++) {
              var oZ, nZ;
              null === (oZ = (nZ = this.handlers).onModelRequest) || void 0 === oZ || oZ.call(nZ, eZ(QZ))
            } else if (LZ === aZ.xb.ModelTaken) {
              var JZ, cZ;
              if (rZ < 4) return this.crash(VZ, `ModelTaken at ${gZ} of ${rZ} bytes`), DZ;
              const ZZ = new Uint32Array((rZ >>> 2) - 1);
              for (let fZ = 0; fZ < ZZ.length; fZ++) ZZ[fZ] = eZ(1 + fZ);
              null === (JZ = (cZ = this.handlers).onModelTaken) || void 0 === JZ || JZ.call(cZ, eZ(0), ZZ)
            } else if (LZ === aZ.xb.TerrainTexturesWanted) {
            var bZ, AZ;
            if (0 !== rZ) return this.crash(VZ, `TerrainTexturesWanted at ${gZ} of ${rZ} bytes`), DZ;
            null === (bZ = (AZ = this.handlers).onTerrainTexturesWanted) || void 0 === bZ || bZ.call(AZ)
          } else if (LZ === aZ.xb.KeepAliveDue) {
            var WZ, SZ;
            if (rZ > aZ.Zb) return this.crash(VZ, `KeepAliveDue at ${gZ} of ${rZ} bytes`), DZ;
            null === (WZ = (SZ = this.handlers).onKeepAlive) || void 0 === WZ || WZ.call(SZ, new Uint8Array(pZ, QZ + ZZ, rZ).slice())
          } else if (LZ === aZ.xb.ConnectionState) {
            if (rZ !== aZ.M) return this.crash(VZ, `ConnectionState at ${gZ} of ${rZ} bytes`), DZ;
            this.netOffsets.push(gZ), GZ.push({
              type: "connection",
              conn: eZ(0),
              phase: eZ(1),
              code: 0 | eZ(2)
            })
          } else if (LZ === aZ.xb.EnvLighting || LZ === aZ.xb.SkyImages) {
            if (rZ !== (LZ === aZ.xb.EnvLighting ? aZ.pb : aZ.Nd)) return this.crash(VZ, `event ${LZ} at ${gZ} of ${rZ} bytes`), DZ;
            this.envEvents.push({
              kind: LZ,
              payload: new Uint8Array(pZ.slice(QZ + ZZ, QZ + ZZ + rZ))
            })
          } else if (LZ === aZ.xb.ReconnectGrace) {
            if (rZ !== aZ.Wc) return this.crash(VZ, `ReconnectGrace at ${gZ} of ${rZ} bytes`), DZ;
            const ZZ = eZ(2);
            this.graceEvents.push({
              conn: eZ(0),
              graceMs: eZ(1),
              sessionBased: 0 !== (ZZ & aZ.jd.SessionBased),
              replayOffer: 0 !== (ZZ & aZ.jd.ReplayOffer)
            })
          }
          gZ = ZZ + (0, aZ.Le)(rZ)
        }
        return GZ
      }
      takeSends(ZZ) {
        this.atSendsStop = !0;
        try {
          ZZ()
        } catch (fZ) {
          this.crashOn(XZ, fZ)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ZZ) {
        this.forEachOut(cZ, "net-out", aZ.Ib.NetOutPtr, aZ.Ib.NetOutLen, aZ.yc, 0, ((fZ, QZ, sZ, GZ) => {
          const pZ = (0, aZ.Ee)(QZ);
          pZ === aZ.Cc.Frame ? ZZ((0, aZ.Be)(QZ), sZ) : this.crash(cZ, `net-out record at ${GZ} is kind ${pZ}, not a frame`)
        }))
      }
      forEachWorkerOut(ZZ) {
        this.forEachOut(bZ, "worker-out", aZ.Ib.WorkerOutPtr, aZ.Ib.WorkerOutLen, aZ.Yd, 4, ((fZ, QZ, sZ, GZ) => {
          const pZ = 255 & fZ,
            yZ = pZ === aZ.le.Init ? this.initOf(sZ, GZ) : sZ;
          null !== yZ && ZZ(pZ, fZ >>> 8 & 16777215, yZ)
        }))
      }
      initOf(ZZ, fZ) {
        const QZ = this.memory().buffer;
        if (ZZ.byteLength !== aZ.Mb) return this.crash(bZ, `worker-out Init record at ${fZ} is ${ZZ.byteLength} bytes, not a view`), null;
        const sZ = new DataView(ZZ.buffer, ZZ.byteOffset, aZ.Mb),
          GZ = sZ.getUint32(0, !0),
          pZ = sZ.getUint32(4, !0);
        return GZ + pZ > QZ.byteLength ? (this.crash(bZ, `worker-out Init record at ${fZ} names ${pZ} bytes at ${GZ} outside ${QZ.byteLength} bytes of memory`), null) : new Uint8Array(QZ, GZ, pZ)
      }
      forEachOut(ZZ, fZ, QZ, sZ, GZ, pZ, yZ) {
        if (!this.headerReadable()) return;
        const rZ = this.headerView(),
          NZ = rZ[QZ],
          gZ = rZ[sZ];
        if (0 === gZ) return;
        const IZ = this.memory().buffer;
        if (NZ % 4 !== 0 || NZ + gZ > IZ.byteLength) return void this.crash(ZZ, `${fZ} of ${gZ} bytes at ${NZ} outside ${IZ.byteLength} bytes of memory`);
        const CZ = new DataView(IZ, NZ, gZ);
        let KZ = 0;
        for (; KZ < gZ;) {
          const QZ = KZ + GZ,
            sZ = QZ <= gZ ? CZ.getUint32(KZ + pZ, !0) : -1;
          if (sZ < 0 || sZ > gZ - QZ) return void this.crash(ZZ, `${fZ} record at ${KZ} overruns its ${gZ} bytes`);
          if (yZ(CZ.getUint32(KZ, !0), CZ.getUint32(KZ + 4, !0), new Uint8Array(IZ, NZ + QZ, sZ), KZ), this.stopped) return;
          KZ = QZ + (0, aZ.Le)(sZ)
        }
      }
      forEachEvent(ZZ) {
        if (this.stopped || null === this.lastHeader) return;
        const fZ = this.headerView(),
          QZ = fZ[aZ.Ib.EventsPtr],
          sZ = fZ[aZ.Ib.EventsLen];
        if (0 === sZ) return;
        const GZ = this.memory().buffer;
        if (QZ % 4 !== 0 || QZ + sZ > GZ.byteLength) return void this.crash(VZ, `events of ${sZ} bytes at ${QZ} outside ${GZ.byteLength} bytes of memory`);
        const pZ = new DataView(GZ, QZ, sZ);
        let yZ = 0;
        for (; yZ < sZ;) {
          const fZ = yZ + aZ.tb,
            QZ = fZ <= sZ ? pZ.getUint32(yZ, !0) : -1,
            GZ = QZ >>> 16;
          if (QZ < 0 || GZ > sZ - fZ) return void this.crash(VZ, `event record at ${yZ} overruns its ${sZ} bytes`);
          ZZ(65535 & QZ, pZ, fZ, GZ), yZ = fZ + (0, aZ.Le)(GZ)
        }
      }
      crashOn(ZZ, fZ) {
        fZ instanceof sZ.e ? this.crash(VZ, fZ.message) : this.crash(ZZ, fZ)
      }
      retire() {
        this.stopped = !0
      }
      crash(ZZ, fZ) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ZZ,
          error: fZ,
          header: this.lastHeader
        }))
      }
      headerWord(ZZ) {
        return this.headerReadable() ? this.headerView()[ZZ] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(ZZ) {
        const fZ = this.loadCountWords();
        return null !== fZ && (ZZ.chunksReceived = fZ[aZ.fc.ChunksReceived], ZZ.chunksCancelled = this.headerView()[aZ.Ib.ChunksCancelled], ZZ.chunksStored = fZ[aZ.fc.ChunksStored], ZZ.jobsSent = fZ[aZ.fc.JobsSent], ZZ.jobsDone = fZ[aZ.fc.JobsDone], ZZ.jobsInFlight = fZ[aZ.fc.JobsInFlight], ZZ.workersLive = fZ[aZ.fc.WorkersLive], ZZ.workersRetired = fZ[aZ.fc.WorkersRetired], !0)
      }
      readWorldgenCounts(ZZ) {
        const fZ = this.loadCountWords();
        return null !== fZ && (ZZ.results = fZ[aZ.fc.WorldgenResults], ZZ.workerMs = fZ[aZ.fc.WorldgenWorkerMs], ZZ.ZC = fZ[aZ.fc.WorldgenKept], ZZ.replaced = fZ[aZ.fc.WorldgenReplaced], !0)
      }
      readFirstViewChunks() {
        const ZZ = this.loadCountWords();
        return null === ZZ ? null : {
          received: ZZ[aZ.fc.ChunksReceived],
          GZ: this.headerView()[aZ.Ib.ChunksCancelled],
          stored: ZZ[aZ.fc.ChunksStored],
          generated: ZZ[aZ.fc.WorldgenResults],
          requestsWaiting: ZZ[aZ.fc.RequestsWaiting],
          oldestRequestMs: ZZ[aZ.fc.OldestRequestMs]
        }
      }
      readViewQueuedPrograms() {
        var ZZ, fZ;
        const QZ = null !== (ZZ = null === (fZ = this.loadCountWords()) || void 0 === fZ ? void 0 : fZ[aZ.fc.ViewQueuedPrograms]) && void 0 !== ZZ ? ZZ : 0;
        return 0 === QZ ? null : QZ - 1
      }
      readFirstViewWait(ZZ, fZ) {
        const QZ = this.loadCountWords();
        return null === QZ ? null : [QZ[aZ.fc.FirstViewLinkMs], QZ[aZ.fc.FirstViewTerrainMs], QZ[aZ.fc.FirstViewHeldMs], QZ[aZ.fc.FirstViewOtherMs], QZ[aZ.fc.FirstViewGaps], QZ[aZ.fc.FirstViewGapMs], ZZ, fZ]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ZZ = this.core.sv();
        if (0 === ZZ) return null;
        const fZ = this.memory().buffer;
        return fZ !== this.loadCountsBuffer && (this.loadCountsBuffer = fZ, this.loadCounts = new Uint32Array(fZ, ZZ, aZ.ac)), this.loadCounts
      }
      headerView() {
        const ZZ = this.memory().buffer;
        return ZZ !== this.headerBuffer && (this.headerBuffer = ZZ, this.header = new Uint32Array(ZZ, this.core.I6(), aZ.Hb)), this.header
      }
    }
  },
  42429: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => pZ,
      g: () => GZ
    });
    var aZ = QZ(8099);
    let sZ = null;

    function GZ(ZZ) {
      sZ = {
        scanned: !1
      };
      try {
        return ZZ()
      } finally {
        sZ = null
      }
    }

    function pZ() {
      const ZZ = sZ;
      if (null === ZZ) return (0, aZ.b)();
      const fZ = (0, aZ.b)(!ZZ.scanned);
      return ZZ.scanned = !0, fZ
    }
  },
  42544: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => aZ
    });
    const aZ = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  42489: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => NZ,
      d: () => pZ,
      e: () => yZ,
      h: () => GZ
    });
    var aZ = QZ(6282),
      sZ = QZ(6280);

    function GZ(ZZ) {
      return null !== ZZ && void 0 !== ZZ && ZZ.sunShadow ? "all" : null !== ZZ && void 0 !== ZZ && ZZ.airShadow ? "air" : "none"
    }

    function pZ(ZZ, fZ) {
      if (void 0 === ZZ.builtIn) return function(ZZ, fZ) {
        const QZ = ZZ.filter((ZZ => (0, aZ.m)([ZZ], fZ))),
          sZ = ZZ => QZ.some((fZ => fZ[ZZ]));
        return {
          sceneDepth: sZ("sceneDepth"),
          sunShadow: sZ("sunShadow"),
          airShadow: sZ("airShadow")
        }
      }(ZZ.variants, fZ);
      return {
        sceneDepth: (0, sZ.i)(fZ) && sZ.d[ZZ.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function yZ(ZZ, fZ) {
      return fZ && function(ZZ) {
        return rZ.test(ZZ)
      }(ZZ) ? `${ZZ}_spot` : ZZ
    }
    const rZ = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function NZ(ZZ) {
      if (void 0 === ZZ.builtIn) return "compiled";
      const fZ = ZZ.plantless ? "builtin_plantless" : "builtin",
        QZ = (0, sZ.f)(ZZ.builtIn);
      return 0 === QZ ? fZ : `${fZ}_levers${QZ}`
    }
  },
  42053: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ,
      e: () => GZ,
      g: () => NZ
    });
    var aZ = QZ(9);
    const sZ = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function GZ(ZZ) {
      if (ZZ instanceof WebAssembly.RuntimeError) return !0;
      const fZ = ZZ instanceof Error ? ZZ.stack : void 0;
      return "string" === typeof fZ && sZ.test(fZ)
    }
    const pZ = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function yZ(ZZ) {
      var fZ;
      let QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ZZ instanceof Error) || !pZ.test(ZZ.message)) return {};
      if (!("detached" in QZ)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, aZ.Q)(null === (fZ = (0, aZ.H)(QZ, "detached")) || void 0 === fZ ? void 0 : fZ.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const rZ = 500;

    function NZ(ZZ) {
      let fZ = "[object Object]";
      try {
        fZ = String(ZZ)
      } catch {}
      if ("[object Object]" !== fZ) return fZ;
      try {
        var QZ, aZ;
        return null !== (QZ = null === (aZ = JSON.stringify(ZZ)) || void 0 === aZ ? void 0 : aZ.slice(0, rZ)) && void 0 !== QZ ? QZ : fZ
      } catch {
        return fZ
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);