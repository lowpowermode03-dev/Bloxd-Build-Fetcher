export const id = 311;
export const ids = [311];
export const modules = {
  42591: (UU, pU, aU) => {
    function EU(UU, pU, aU) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(UU, pU).getContext("2d", aU);
      const EU = document.createElement("canvas");
      return EU.width = UU, EU.height = pU, EU.getContext("2d", aU)
    }

    function cU(UU, pU) {
      return UU.getContext("2d", pU)
    }
    aU.d(pU, {
      b: () => cU,
      f: () => EU
    })
  },
  42886: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => HU
    });
    const EU = 1 << 20,
      cU = 1 << 21,
      XU = 1024,
      dU = 2048;

    function HU(UU, pU, aU) {
      const HU = UU + EU,
        sU = pU + XU,
        hU = aU + EU;
      return HU < 0 || HU >= cU || hU < 0 || hU >= cU || sU < 0 || sU >= dU ? -1 : (HU * cU + hU) * dU + sU
    }
  },
  42877: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU,
      e: () => dU,
      f: () => cU,
      i: () => XU,
      j: () => DU,
      m: () => hU,
      q: () => sU,
      t: () => HU
    });
    aU(6598);
    aU(42886);

    function EU(UU) {}

    function cU(UU) {}

    function XU(UU) {}

    function dU(UU) {}

    function HU(UU) {}

    function sU(UU, pU, aU) {}

    function hU(UU) {}

    function DU(UU) {}
  },
  42865: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => qU,
      c: () => wU,
      e: () => zU,
      i: () => YU,
      j: () => NU,
      m: () => WU,
      p: () => TU,
      t: () => fU,
      w: () => xU,
      y: () => JU,
      A: () => FU,
      E: () => jU,
      F: () => mU,
      H: () => LU,
      L: () => SU
    });
    var EU = aU(8668),
      cU = aU(42873),
      XU = (aU(42877), aU(14));
    class dU {
      constructor(UU, pU) {
        this.memory = UU, this.access = pU, this.cursor = 0, this.dropped = 0, this.onRoomAsked = null, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new XU.l(0), this.f32 = new XU.f(0), this.u8 = new XU.e(0), this.dataView = new XU.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, XU.I)(this.memory()), this.u32 = new XU.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new XU.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new XU.e(this.buffer, this.ptr, this.capacity), this.dataView = new XU.i(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, XU.I)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(UU) {
        return !!this.fits(UU) || (this.dropped++, !1)
      }
      fits(UU) {
        var pU;
        let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        null === (pU = this.onRoomAsked) || void 0 === pU || pU.call(this), this.ensureViews();
        const cU = aU + UU;
        return cU <= this.capacity || cU <= EU.id && 0 !== this.access.reserve(cU) && (this.refresh(), cU <= this.capacity)
      }
      consume(UU) {
        const pU = this.cursor - UU;
        pU > 0 && UU > 0 && (this.ensureViews(), this.u8.copyWithin(0, UU, this.cursor)), this.cursor = pU > 0 ? pU : 0
      }
      writeRecord(UU, pU, aU, cU, XU) {
        if (!this.room(EU.Ib)) return !1;
        const dU = this.cursor >>> 2;
        return this.u32[dU] = 65535 & UU | (65535 & pU) << 16, this.f32[dU + 1] = aU, this.f32[dU + 2] = cU, this.u32[dU + 3] = XU >>> 0, this.cursor += EU.Ib, !0
      }
      writeOptions(UU, pU) {
        const aU = pU.byteLength,
          cU = EU.Ib + (0, EU.$e)(aU);
        if (!this.fits(cU)) return !1;
        const XU = this.cursor,
          dU = XU >>> 2;
        this.u32[dU] = EU.Mb.Options, this.u32[dU + 1] = aU, this.u32[dU + 2] = 0, this.u32[dU + 3] = UU >>> 0;
        const HU = XU + EU.Ib;
        return this.u8.set(pU, HU), this.u8.fill(0, HU + aU, XU + cU), this.cursor += cU, !0
      }
      writeWorkerRecord(UU, pU, aU, cU, XU, dU) {
        const HU = dU.byteLength,
          sU = EU.te + (0, EU.$e)(HU);
        if (HU > EU.pe) return this.dropped++, !1;
        if (!this.room(sU)) return !1;
        const hU = this.cursor,
          DU = hU >>> 2;
        this.u32[DU] = UU >>> 0, this.u32[DU + 1] = 65535 & pU | (65535 & aU) << 16, this.u32[DU + 2] = cU >>> 0, this.u32[DU + 3] = XU >>> 0, this.u32[DU + 4] = HU;
        const vU = hU + EU.te;
        return this.u8.set(dU, vU), this.u8.fill(0, vU + HU, hU + sU), this.cursor += sU, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(UU, pU) {
        return this.writeNet(EU.sc.Frame, UU, pU)
      }
      writeOpen(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(EU.sc.Open, UU, sU(pU))
      }
      writeClose(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(EU.sc.Close, UU, sU(pU))
      }
      writeNet(UU, pU, aU) {
        const cU = aU.byteLength,
          XU = EU.rc + (0, EU.$e)(cU);
        if (cU > EU.oc) return this.dropped++, !1;
        if (!this.room(XU)) return !1;
        const dU = this.cursor;
        this.u32[dU >>> 2] = cU, this.u32[1 + (dU >>> 2)] = (0, EU.Ue)(UU, pU);
        const HU = dU + EU.rc;
        return this.u8.set(aU, HU), this.u8.fill(0, HU + cU, dU + XU), this.cursor += XU, !0
      }
      nA(UU, pU, aU) {
        const cU = EU.I + (0, EU.$e)(aU);
        if (!this.room(cU)) return -1;
        const XU = this.cursor;
        this.u32[XU >>> 2] = 65535 & UU | (65535 & pU) << 16, this.u32[1 + (XU >>> 2)] = aU;
        const dU = XU + EU.I;
        return this.u8.fill(0, dU, XU + cU), this.cursor += cU, dU
      }
      growForCmd(UU) {
        return this.fits(EU.I + (0, EU.$e)(UU), 0)
      }
      writeCmd(UU, pU, aU) {
        const EU = this.nA(UU, pU, aU.byteLength);
        return !(EU < 0) && (this.u8.set(aU, EU), !0)
      }
      copyWritten(UU, pU) {
        return this.ensureViews(), this.u8.slice(UU, UU + pU)
      }
    }
    const HU = new XU.e(0);

    function sU(UU) {
      if (0 === UU) return HU;
      const pU = new XU.e(EU.qc);
      for (let aU = 0; aU < EU.qc; aU++) pU[aU] = UU >>> 8 * aU & 255;
      return pU
    }
    class hU {
      constructor(UU, pU) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new dU(pU, {
          ptr: () => UU.nM(),
          capacity: () => UU.Gw(),
          reserve: pU => UU.h_(pU)
        }), this.net = new dU(pU, {
          ptr: () => UU.H6(),
          capacity: () => UU.O4(),
          reserve: pU => UU.v_(pU)
        }), this.worker = new dU(pU, {
          ptr: () => UU.Y1(),
          capacity: () => UU.E1(),
          reserve: pU => UU.n_(pU)
        }), this.cmd = new dU(pU, {
          ptr: () => UU.Gy(),
          capacity: () => UU.Wy(),
          reserve: pU => UU.Fy(pU)
        })
      }
      watchWrites(UU) {
        this.net.onRoomAsked = UU, this.worker.onRoomAsked = UU, this.cmd.onRoomAsked = UU
      }
      reset(UU, pU, aU) {
        this.input.consume(UU), this.worker.consume(pU), this.cmd.consume(aU)
      }
    }
    var DU = aU(6653),
      vU = aU(42888),
      AU = aU(42896),
      nU = aU(42517),
      MU = aU(5065),
      KU = aU(8662),
      VU = aU(42905);
    const bU = 1 << 24,
      CU = "coreFrame",
      rU = "fatalStatus",
      TU = "otherCall",
      fU = "coreRings",
      WU = "netIn",
      qU = "abi",
      lU = "netOut",
      RU = "workerOut",
      FU = "worldgenHost",
      PU = "eventWalker",
      IU = "netEvent",
      ZU = "envEvent",
      xU = "sharedTables",
      zU = "inputAction",
      BU = "frameSends",
      uU = new Set([PU, IU, ZU, BU, zU, xU]),
      YU = "wasmMemory",
      NU = "meshHost";

    function LU(UU, pU) {
      UU.forEachWorkerOut(((aU, cU, XU) => {
        if ((0, EU.Oe)(aU)) try {
          var dU;
          null === (dU = pU.worldgen) || void 0 === dU || dU.take(aU, XU)
        } catch (sU) {
          UU.crash(FU, sU)
        } else try {
          var HU;
          null === (HU = pU.mesh) || void 0 === HU || HU.take(aU, cU, XU)
        } catch (sU) {
          UU.crash(NU, sU)
        }
      }))
    }
    const GU = 1048576;

    function SU(UU, pU) {
      let aU = !1;
      const EU = () => {
        aU = !1, pU()
      };
      return () => {
        !aU && UU.cursor >= GU && (aU = !0, queueMicrotask(EU))
      }
    }
    const iU = new Set([rU, TU, FU, NU]);

    function jU(UU) {
      return uU.has(UU.site) ? UU.error instanceof WebAssembly.RuntimeError || (0, cU.l)(UU.error) : !iU.has(UU.site) && UU.error instanceof Error
    }
    const eU = "events",
      QU = [],
      tU = "debugLog",
      JU = "terrainTextures",
      yU = "setShaderPack",
      kU = "sunShadowTextures",
      oU = "joinWarm",
      gU = new TextDecoder;

    function mU(UU, pU) {
      const {
        site: aU,
        error: cU,
        header: XU
      } = UU, dU = XU ? (0, EU.Le)(XU.lastError) : "noFrame", HU = `CORE-${aU===rU?dU:aU}`, sU = null === cU || void 0 === cU ? "" : ` ${(0,nU.h)(cU)}`, hU = {
        site: aU,
        wasmBuild: pU.wasm,
        clientVersion: pU.client
      };
      return XU && (hU.status = String(XU.status), hU.lastError = dU, hU.lastErrorCode = String(XU.lastError), hU.lastErrorDetail = String(XU.lastErrorDetail), hU.errorCount = String(XU.errorCount), hU.frameIndex = String(XU.frameIndex), hU.tickIndex = String(XU.tickIndex)), {
        code: HU,
        message: `core ${aU}, last error ${dU};${sU}`,
        details: hU
      }
    }
    class wU {
      constructor(UU, pU, aU) {
        let EU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = UU, this.memory = pU, this.handlers = aU, this.webGpu = EU, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: QU,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.joinAwaited = !1, this.firstViewShown = !1, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new hU(UU, pU)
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
      framePaces(UU) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.Rm(UU)
        } catch (pU) {
          return this.crash(CU, pU), !1
        }
      }
      renderMid(UU) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return EU.hc.Refused;
        try {
          return this.core.WM(UU, this.rings.input.cursor)
        } catch (pU) {
          return this.crash(CU, pU), EU.hc.Refused
        }
      }
      midRefusal(UU) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.o4) return bU;
        try {
          return this.core.o4(UU)
        } catch (pU) {
          return this.crash(CU, pU), bU
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(UU, pU) {
        var aU;
        let XU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          dU = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: HU,
          net: sU,
          worker: hU,
          cmd: DU
        } = this.rings, vU = sU.cursor, AU = pU && !this.drawsHeld;
        let nU = EU.bb.Fatal;
        const MU = HU.cursor,
          bU = hU.cursor,
          TU = DU.cursor;
        let fU, qU = null;
        const lU = this.handlers.onSends;
        try {
          const pU = (AU ? EU.tb.Draws | (dU ? EU.tb.Covered : 0) : 0) | (XU ? EU.tb.NetAll : 0) | (lU ? EU.tb.StopForSends : 0);
          nU = (0, VU.d)((() => {
            let aU = this.core.frame(UU, MU, sU.cursor, bU, pU, TU);
            for (; aU === EU.Pd && lU;) {
              var cU;
              if (fU ??= null === (cU = this.gameHost) || void 0 === cU ? void 0 : cU.takeFault(), void 0 === fU && !this.takeSends(lU)) return EU.bb.Fatal;
              aU = this.core.NM()
            }
            return aU
          }))
        } catch (tU) {
          qU = {
            error: tU
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, fU ??= null === (aU = this.gameHost) || void 0 === aU ? void 0 : aU.takeFault();
        const RU = this.stopped || null !== qU || void 0 !== fU;
        this.rings.reset(RU ? HU.cursor : MU, RU ? hU.cursor : bU, RU ? DU.cursor : TU);
        const FU = null === qU && void 0 === fU,
          ZU = FU && !this.stopped && nU === EU.bb.Fatal && 0 === this.core.Iw(),
          xU = FU && !ZU ? this.headerView() : null,
          zU = ZU ? {
            ...null !== (BU = this.lastHeader) && void 0 !== BU ? BU : (0, EU.bf)(new Uint32Array(EU.xb)),
            status: EU.bb.Fatal,
            lastError: EU.$.CoreBusy,
            lastErrorDetail: 0
          } : null === xU ? null : (0, EU.bf)(xU);
        var BU;
        null !== zU && (this.lastHeader = zU);
        const uU = null !== zU && nU !== EU.bb.Fatal,
          YU = uU && null !== xU ? xU[EU.yb.NetInKept] : 0,
          NU = uU && YU <= vU && YU % 4 === 0 ? YU : null;
        var LU, GU;
        null !== zU && null !== NU && nU === EU.bb.Errors && (null === (LU = (GU = this.handlers).onErrors) || void 0 === LU || LU.call(GU, zU));
        const SU = null === NU ? QU : this.readEvents(vU);
        if (sU.consume(vU - (null !== NU && void 0 !== NU ? NU : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== NU && void 0 !== NU ? NU : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== qU) return this.crash(CU, void 0 === fU || fU instanceof cU.e ? qU.error : fU), !1;
        if (void 0 !== fU || null === zU) return this.crashOn(CU, fU), !1;
        if (ZU) return this.crash(rU, null), !1;
        const iU = this.headerView()[EU.yb.FrameDraw];
        if (this.lastFrameKind = (0, KU.h)(AU, iU), nU === EU.bb.Fatal) return this.crash(rU, null), !1;
        if (null === NU) return this.crash(WU, `the core kept ${YU} of ${vU} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const UU = this.frameEvents,
            pU = this.headerView();
          UU.ptr = pU[EU.yb.EventsPtr], UU.len = pU[EU.yb.EventsLen], UU.net = SU, UU.kind = this.lastFrameKind;
          try {
            this.eventWalker(UU)
          } catch (tU) {
            return this.crashOn(PU, tU), !1
          }
          return this.handEnvEvents()
        }
        for (const EU of SU) {
          if (this.stopped) return !1;
          try {
            var jU, eU;
            null === (jU = (eU = this.handlers).onNetEvent) || void 0 === jU || jU.call(eU, EU)
          } catch (tU) {
            return this.crashOn(IU, tU), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const XU of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var UU, pU;
            null === (UU = (pU = this.handlers).onReconnectGrace) || void 0 === UU || UU.call(pU, XU)
          } catch (cU) {
            return this.crashOn(IU, cU), !1
          }
        }
        for (const XU of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var aU, EU;
            null === (aU = (EU = this.handlers).onEnvEvent) || void 0 === aU || aU.call(EU, XU)
          } catch (cU) {
            return this.crashOn(ZU, cU), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(UU) {
        this.eventWalker = UU
      }
      get afterWalkMs() {
        var UU;
        return null !== (UU = this.frameEvents.afterWalkMs) && void 0 !== UU ? UU : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: UU
        } = this.rings;
        try {
          const pU = this.unsentUiPrefs;
          pU && UU.writeRecord(EU.Mb.UiPrefs, 0, pU.nametagCutDistance, 0, (0, EU.ff)(pU)) && (this.unsentUiPrefs = null);
          const aU = this.unsentEnvPrefs;
          aU && UU.writeRecord(EU.Mb.EnvPrefs, (0, EU.Ne)(aU), aU.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const cU = this.unsentLookPrefs;
          cU && UU.writeRecord(EU.Mb.Sensitivity, 0, cU.mouse, cU.touch, (0, MU.j)(cU.fovPercent)) && (this.unsentLookPrefs = null);
          let XU = 0;
          for (const {
              aux: EU,
              payload: dU
            }
            of this.unsentOptions) {
            if (!UU.writeOptions(EU, dU)) {
              if (UU.cursor > 0) break;
              this.optionsDropped++
            }
            XU++
          }
          XU > 0 && this.unsentOptions.splice(0, XU)
        } catch (pU) {
          return this.crash(fU, pU), !1
        }
        return !0
      }
      setHoldDraws(UU) {
        this.drawsHeld = UU
      }
      setUiPrefs(UU) {
        this.unsentUiPrefs = {
          ...UU
        }
      }
      setEnvPrefs(UU) {
        this.unsentEnvPrefs = {
          ...UU
        }
      }
      setLookPrefs(UU) {
        this.unsentLookPrefs = {
          ...UU
        }
      }
      queueOptions(UU, pU) {
        return !this.isStopped && (pU.byteLength > EU.yc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: UU,
          payload: pU
        }), !0))
      }
      setChunkCap(UU) {
        return this.callCore("setChunkCap", null, (pU => pU.P_(UU)))
      }
      shedMemory(UU) {
        const pU = this.callCore("shedMemory", null, (pU => pU.o_(UU)));
        return 0 === pU ? null : pU
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (UU => {
          UU.G9()
        }))
      }
      addDistanceInUse() {
        const UU = this.callCore("addDistanceInUse", null, (UU => UU.ZJ()));
        return 0 === UU ? null : UU
      }
      setChunkAddDistance(UU, pU) {
        return this.callCore("setChunkAddDistance", !1, (aU => aU.F_(UU, pU)))
      }
      setGameHost(UU) {
        return this.callCore("setGameHost", !1, (pU => (pU.qm(UU), this.gameHost = UU, !0)))
      }
      setAntiCheatProbes(UU) {
        return this.callCore("setAntiCheatProbes", !1, (pU => pU.q_(UU)))
      }
      setAmbientOcclusion(UU) {
        this.callCore("setAmbientOcclusion", void 0, (pU => {
          pU.f_(UU)
        }))
      }
      setPoseLod(UU) {
        this.callCore("setPoseLod", void 0, (pU => {
          pU.N_(UU)
        }))
      }
      setReleaseHiddenDayNight(UU) {
        this.callCore("setReleaseHiddenDayNight", void 0, (pU => {
          pU.iL(UU)
        }))
      }
      setAmbient(UU) {
        this.callCore("setAmbient", void 0, (pU => {
          pU.xM(UU)
        }))
      }
      setDebugLog(UU, pU) {
        this.callCore(tU, void 0, (aU => {
          aU.lM(UU, pU)
        }))
      }
      takeDebugLog(UU) {
        return this.callCore(tU, [], (pU => pU.RM(UU)))
      }
      setTextureLayers(UU) {
        return this.callCore("setTextureLayers", !1, (pU => pU.y_(UU)))
      }
      setBlockColours(UU) {
        let {
          blocks: pU,
          counts: aU,
          values: EU
        } = UU;
        return this.callCore("setBlockColours", !1, (UU => UU.cL(pU, aU, EU)))
      }
      terrainTextureNames() {
        return this.callCore(JU, [], (UU => UU.o5()))
      }
      setTerrainTextures(UU, pU, aU, EU) {
        return this.callCore(JU, !1, (cU => cU.J_(UU, aU, pU, EU)))
      }
      setShaderPack(UU, pU, aU, EU, cU, XU) {
        return this.callCore(yU, !1, (dU => {
          var HU, sU;
          return null !== (HU = null === (sU = dU.i_) || void 0 === sU ? void 0 : sU.call(dU, UU, pU, aU, EU, cU, XU)) && void 0 !== HU && HU
        }))
      }
      setShaderPackPreset(UU, pU) {
        return this.callCore(yU, !1, (aU => {
          var EU, cU;
          return null !== (EU = null === (cU = aU.SF) || void 0 === cU ? void 0 : cU.call(aU, UU, pU)) && void 0 !== EU && EU
        }))
      }
      setShaderPackSeconds(UU) {
        return this.callCore(yU, !1, (pU => !!pU.j_ && (pU.j_(UU), !0)))
      }
      warmBeforeJoin(UU, pU, aU) {
        (0, vU.c)(pU, performance.now()), this.joinAwaited = pU !== AU.c.Joined, pU !== AU.c.Joined && ((0, DU.m)(this.webGpu), (0, DU.e)(this.webGpu)) || this.callCore(oU, void 0, (EU => {
          var cU;
          null === (cU = EU.Tm) || void 0 === cU || cU.call(EU, UU, pU, aU)
        }))
      }
      noteFirstView() {
        this.firstViewShown = !0
      }
      get joinWarming() {
        return this.joinAwaited && !this.firstViewShown
      }
      firstViewTerrainCodes() {
        return this.callCore(oU, null, (UU => {
          var pU, aU;
          return null !== (pU = null === (aU = UU.Wm) || void 0 === aU ? void 0 : aU.call(UU)) && void 0 !== pU ? pU : null
        }))
      }
      takeJoinWarmCounts() {
        return this.callCore(oU, new Uint32Array, (UU => {
          var pU, aU;
          return null !== (pU = null === (aU = UU.yV) || void 0 === aU ? void 0 : aU.call(UU)) && void 0 !== pU ? pU : new Uint32Array
        }))
      }
      takeHeldRows() {
        return this.callCore(TU, [], (UU => {
          var pU, aU;
          return null !== (pU = null === (aU = UU.I5) || void 0 === aU ? void 0 : aU.call(UU)) && void 0 !== pU ? pU : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(kU, null, (UU => {
          var pU, aU;
          return null !== (pU = null === (aU = UU.H0) || void 0 === aU ? void 0 : aU.call(UU)) && void 0 !== pU ? pU : null
        }))
      }
      setSunShadowTexture(UU, pU, aU, EU, cU) {
        this.callCore(kU, void 0, (XU => {
          var dU;
          null === (dU = XU.Q_) || void 0 === dU || dU.call(XU, UU, pU, aU, EU, cU)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(kU, [], (UU => {
          var pU, aU;
          return null !== (pU = null === (aU = UU.B5) || void 0 === aU ? void 0 : aU.call(UU)) && void 0 !== pU ? pU : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(kU, null, (UU => {
          var pU, aU;
          return null !== (pU = null === (aU = UU.R0) || void 0 === aU ? void 0 : aU.call(UU)) && void 0 !== pU ? pU : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(TU, null, (UU => {
          var pU, aU;
          return null !== (pU = null === (aU = UU.k_) || void 0 === aU ? void 0 : aU.call(UU)) && void 0 !== pU ? pU : null
        }))
      }
      callCore(UU, pU, aU) {
        if (this.stopped) return pU;
        try {
          return aU(this.core)
        } catch (EU) {
          return this.crash(UU, EU), pU
        }
      }
      readEvents(UU) {
        this.netOffsets.length = 0;
        const pU = this.headerView(),
          aU = pU[EU.yb.EventsPtr],
          cU = pU[EU.yb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === cU) return QU;
        const XU = [],
          dU = this.memory().buffer;
        if (aU % 4 !== 0 || aU + cU > dU.byteLength) return this.crash(eU, `events of ${cU} bytes at ${aU} outside ${dU.byteLength} bytes of memory`), QU;
        const HU = new DataView(dU, aU, cU),
          sU = this.rings.net,
          hU = (pU, aU) => pU + aU <= UU ? sU.copyWritten(pU, aU) : null;
        let DU = 0;
        for (; DU < cU;) {
          const UU = DU + EU.lb,
            pU = UU <= cU ? HU.getUint32(DU, !0) : -1,
            sU = pU >>> 16;
          if (pU < 0 || sU > cU - UU) return this.crash(eU, `event record at ${DU} overruns its ${cU} bytes`), QU;
          const PU = 65535 & pU,
            IU = pU => HU.getUint32(UU + 4 * pU, !0);
          if (PU === EU.nb.RawMessage) {
            const UU = sU >= EU.ld.BYTES ? 65535 & IU(1) : -1,
              pU = UU === EU.ld.STRING_TYPE,
              aU = sU === (pU ? EU.ld.STRING_TYPE_BYTES : EU.ld.BYTES) ? hU(IU(2), IU(3)) : null,
              cU = pU && aU ? hU(IU(4), IU(5)) : null;
            if (!aU || pU && !cU) return this.crash(eU, `RawMessage at ${DU} of ${sU} bytes names bytes outside net-in`), QU;
            this.netOffsets.push(DU), XU.push({
              type: "message",
              conn: IU(0),
              KH: UU,
              payloadKind: IU(1) >>> 16,
              payload: aU,
              stringType: cU ? gU.decode(cU) : null
            })
          } else if (PU === EU.nb.CoreErrors) {
            var vU, AU;
            const UU = sU >= 4 ? IU(0) : -1;
            if (UU < 0 || UU > EU._.PAIRS_MAX || sU !== 4 * (EU._.FIXED_WORDS + EU._.PAIR_WORDS * UU)) return this.crash(eU, `CoreErrors at ${DU} of ${sU} bytes`), QU;
            const pU = [];
            for (let aU = 0; aU < UU; aU++) pU.push({
              code: IU(1 + 2 * aU),
              detail: IU(2 + 2 * aU)
            });
            null === (vU = (AU = this.handlers).onCoreErrors) || void 0 === vU || vU.call(AU, pU, IU(1 + 2 * UU))
          } else if (PU === EU.nb.RenderReload) {
            var nU, MU;
            if (sU !== EU.xd.BYTES) return this.crash(eU, `RenderReload at ${DU} of ${sU} bytes`), QU;
            null === (nU = (MU = this.handlers).onRenderReload) || void 0 === nU || nU.call(MU, IU(0), IU(1), IU(2))
          } else if (PU === EU.nb.JoinPreloadEnded) {
            var KU, VU;
            if (sU !== EU.Rb.BYTES) return this.crash(eU, `JoinPreloadEnded at ${DU} of ${sU} bytes`), QU;
            null === (KU = (VU = this.handlers).onJoinPreloadEnded) || void 0 === KU || KU.call(VU, {
              chunks: IU(EU.Rb.CHUNKS),
              bytes: IU(EU.Rb.BYTES_HELD),
              asked: IU(EU.Rb.ASKED),
              replaced: IU(EU.Rb.REPLACED),
              dropped: IU(EU.Rb.DROPPED)
            })
          } else if (PU === EU.nb.Images) {
            var bU, CU;
            null === (bU = (CU = this.handlers).onImages) || void 0 === bU || bU.call(CU, new Uint8Array(dU.slice(aU + UU, aU + UU + sU)))
          } else if (PU === EU.nb.ModelRequests)
            for (let aU = 0; aU < sU >>> 2; aU++) {
              var rU, TU;
              null === (rU = (TU = this.handlers).onModelRequest) || void 0 === rU || rU.call(TU, IU(aU))
            } else if (PU === EU.nb.ModelTaken) {
              var fU, WU;
              if (sU < 4) return this.crash(eU, `ModelTaken at ${DU} of ${sU} bytes`), QU;
              const UU = new Uint32Array((sU >>> 2) - 1);
              for (let pU = 0; pU < UU.length; pU++) UU[pU] = IU(1 + pU);
              null === (fU = (WU = this.handlers).onModelTaken) || void 0 === fU || fU.call(WU, IU(0), UU)
            } else if (PU === EU.nb.TerrainTexturesWanted) {
            var qU, lU;
            if (0 !== sU) return this.crash(eU, `TerrainTexturesWanted at ${DU} of ${sU} bytes`), QU;
            null === (qU = (lU = this.handlers).onTerrainTexturesWanted) || void 0 === qU || qU.call(lU)
          } else if (PU === EU.nb.KeepAliveDue) {
            var RU, FU;
            if (sU > EU.Ub) return this.crash(eU, `KeepAliveDue at ${DU} of ${sU} bytes`), QU;
            null === (RU = (FU = this.handlers).onKeepAlive) || void 0 === RU || RU.call(FU, new Uint8Array(dU, aU + UU, sU).slice())
          } else if (PU === EU.nb.ConnectionState) {
            if (sU !== EU.M) return this.crash(eU, `ConnectionState at ${DU} of ${sU} bytes`), QU;
            this.netOffsets.push(DU), XU.push({
              type: "connection",
              conn: IU(0),
              phase: IU(1),
              code: 0 | IU(2)
            })
          } else if (PU === EU.nb.EnvLighting || PU === EU.nb.SkyImages) {
            if (sU !== (PU === EU.nb.EnvLighting ? EU.kb : EU.Ud)) return this.crash(eU, `event ${PU} at ${DU} of ${sU} bytes`), QU;
            this.envEvents.push({
              kind: PU,
              payload: new Uint8Array(dU.slice(aU + UU, aU + UU + sU))
            })
          } else if (PU === EU.nb.ReconnectGrace) {
            if (sU !== EU.Oc) return this.crash(eU, `ReconnectGrace at ${DU} of ${sU} bytes`), QU;
            const UU = IU(2);
            this.graceEvents.push({
              conn: IU(0),
              graceMs: IU(1),
              sessionBased: 0 !== (UU & EU.pd.SessionBased),
              replayOffer: 0 !== (UU & EU.pd.ReplayOffer)
            })
          }
          DU = UU + (0, EU.$e)(sU)
        }
        return XU
      }
      takeSends(UU) {
        this.atSendsStop = !0;
        try {
          UU()
        } catch (pU) {
          this.crashOn(BU, pU)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(UU) {
        this.forEachOut(lU, "net-out", EU.yb.NetOutPtr, EU.yb.NetOutLen, EU.rc, 0, ((pU, aU, cU, XU) => {
          const dU = (0, EU.Re)(aU);
          dU === EU.sc.Frame ? UU((0, EU.Qe)(aU), cU) : this.crash(lU, `net-out record at ${XU} is kind ${dU}, not a frame`)
        }))
      }
      forEachWorkerOut(UU) {
        this.forEachOut(RU, "worker-out", EU.yb.WorkerOutPtr, EU.yb.WorkerOutLen, EU.ne, 4, ((pU, aU, cU, XU) => {
          const dU = 255 & pU,
            HU = dU === EU.Be.Init ? this.initOf(cU, XU) : cU;
          null !== HU && UU(dU, pU >>> 8 & 16777215, HU)
        }))
      }
      initOf(UU, pU) {
        const aU = this.memory().buffer;
        if (UU.byteLength !== EU.Cb) return this.crash(RU, `worker-out Init record at ${pU} is ${UU.byteLength} bytes, not a view`), null;
        const cU = new DataView(UU.buffer, UU.byteOffset, EU.Cb),
          XU = cU.getUint32(0, !0),
          dU = cU.getUint32(4, !0);
        return XU + dU > aU.byteLength ? (this.crash(RU, `worker-out Init record at ${pU} names ${dU} bytes at ${XU} outside ${aU.byteLength} bytes of memory`), null) : new Uint8Array(aU, XU, dU)
      }
      forEachOut(UU, pU, aU, cU, XU, dU, HU) {
        if (!this.headerReadable()) return;
        const sU = this.headerView(),
          hU = sU[aU],
          DU = sU[cU];
        if (0 === DU) return;
        const vU = this.memory().buffer;
        if (hU % 4 !== 0 || hU + DU > vU.byteLength) return void this.crash(UU, `${pU} of ${DU} bytes at ${hU} outside ${vU.byteLength} bytes of memory`);
        const AU = new DataView(vU, hU, DU);
        let nU = 0;
        for (; nU < DU;) {
          const aU = nU + XU,
            cU = aU <= DU ? AU.getUint32(nU + dU, !0) : -1;
          if (cU < 0 || cU > DU - aU) return void this.crash(UU, `${pU} record at ${nU} overruns its ${DU} bytes`);
          if (HU(AU.getUint32(nU, !0), AU.getUint32(nU + 4, !0), new Uint8Array(vU, hU + aU, cU), nU), this.stopped) return;
          nU = aU + (0, EU.$e)(cU)
        }
      }
      forEachEvent(UU) {
        if (this.stopped || null === this.lastHeader) return;
        const pU = this.headerView(),
          aU = pU[EU.yb.EventsPtr],
          cU = pU[EU.yb.EventsLen];
        if (0 === cU) return;
        const XU = this.memory().buffer;
        if (aU % 4 !== 0 || aU + cU > XU.byteLength) return void this.crash(eU, `events of ${cU} bytes at ${aU} outside ${XU.byteLength} bytes of memory`);
        const dU = new DataView(XU, aU, cU);
        let HU = 0;
        for (; HU < cU;) {
          const pU = HU + EU.lb,
            aU = pU <= cU ? dU.getUint32(HU, !0) : -1,
            XU = aU >>> 16;
          if (aU < 0 || XU > cU - pU) return void this.crash(eU, `event record at ${HU} overruns its ${cU} bytes`);
          UU(65535 & aU, dU, pU, XU), HU = pU + (0, EU.$e)(XU)
        }
      }
      crashOn(UU, pU) {
        pU instanceof cU.e ? this.crash(eU, pU.message) : this.crash(UU, pU)
      }
      retire() {
        this.stopped = !0
      }
      crash(UU, pU) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: UU,
          error: pU,
          header: this.lastHeader
        }))
      }
      headerWord(UU) {
        return this.headerReadable() ? this.headerView()[UU] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(UU) {
        const pU = this.loadCountWords();
        return null !== pU && (UU.chunksReceived = pU[EU.bc.ChunksReceived], UU.chunksCancelled = this.headerView()[EU.yb.ChunksCancelled], UU.chunksStored = pU[EU.bc.ChunksStored], UU.jobsSent = pU[EU.bc.JobsSent], UU.jobsDone = pU[EU.bc.JobsDone], UU.jobsInFlight = pU[EU.bc.JobsInFlight], UU.workersLive = pU[EU.bc.WorkersLive], UU.workersRetired = pU[EU.bc.WorkersRetired], !0)
      }
      readWorldgenCounts(UU) {
        const pU = this.loadCountWords();
        return null !== pU && (UU.results = pU[EU.bc.WorldgenResults], UU.workerMs = pU[EU.bc.WorldgenWorkerMs], UU.pA = pU[EU.bc.WorldgenKept], UU.replaced = pU[EU.bc.WorldgenReplaced], !0)
      }
      readFillCounts(UU) {
        const pU = this.loadCountWords();
        return null !== pU && (UU.chunksWanted = pU[EU.bc.ChunksWanted], UU.jobsOpen = pU[EU.bc.JobsInFlight] + pU[EU.bc.JobsQueued], UU.jobsDone = pU[EU.bc.JobsDone], !0)
      }
      readFirstViewChunks() {
        const UU = this.loadCountWords();
        return null === UU ? null : {
          received: UU[EU.bc.ChunksReceived],
          Fp: this.headerView()[EU.yb.ChunksCancelled],
          stored: UU[EU.bc.ChunksStored],
          generated: UU[EU.bc.WorldgenResults],
          requestsWaiting: UU[EU.bc.RequestsWaiting],
          oldestRequestMs: UU[EU.bc.OldestRequestMs]
        }
      }
      readViewQueuedPrograms() {
        var UU, pU;
        const aU = null !== (UU = null === (pU = this.loadCountWords()) || void 0 === pU ? void 0 : pU[EU.bc.ViewQueuedPrograms]) && void 0 !== UU ? UU : 0;
        return 0 === aU ? null : aU - 1
      }
      readFirstViewWait(UU, pU) {
        const aU = this.loadCountWords();
        return null === aU ? null : [aU[EU.bc.FirstViewLinkMs], aU[EU.bc.FirstViewTerrainMs], aU[EU.bc.FirstViewHeldMs], aU[EU.bc.FirstViewOtherMs], aU[EU.bc.FirstViewGaps], aU[EU.bc.FirstViewGapMs], UU, pU]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const UU = this.core.qM();
        if (0 === UU) return null;
        const pU = this.memory().buffer;
        return pU !== this.loadCountsBuffer && (this.loadCountsBuffer = pU, this.loadCounts = new Uint32Array(pU, UU, EU.Vb)), this.loadCounts
      }
      headerView() {
        const UU = this.memory().buffer;
        return UU !== this.headerBuffer && (this.headerBuffer = UU, this.header = new Uint32Array(UU, this.core.Iw(), EU.xb)), this.header
      }
    }
  },
  42888: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => DU,
      e: () => vU
    });
    var EU = aU(1715),
      cU = aU(6653),
      XU = aU(42896);
    const dU = ["warm_cut", "warm_compiling", "warm_done", "warm_uncounted"];
    let HU = null,
      sU = null,
      hU = !1;

    function DU(UU, pU) {
      UU !== XU.c.Joined ? (HU ??= pU, hU ||= null !== sU) : sU = pU
    }

    function vU(UU) {
      const pU = UU.webGpu ? (0, cU.j)() : null;
      if (null === pU || null === HU || null === sU) return;
      const aU = sU - HU;
      (0, EU.J)(hU ? [{
        value: "warm_rejoined",
        amount: aU
      }] : AU("early" === pU, UU.takeJoinWarmCounts(), aU))
    }

    function AU(UU, pU, aU) {
      if (!UU) return [{
        value: "warm_app",
        amount: aU
      }];
      if (0 === pU.length) return [{
        value: "warm_unstarted",
        amount: aU
      }];
      const [EU, cU, XU, HU] = pU, sU = dU[EU];
      return "warm_uncounted" === sU ? [{
        value: sU,
        amount: aU
      }] : [{
        value: sU,
        amount: aU
      }, {
        value: "warm_built",
        amount: cU
      }, {
        value: "warm_view_ready",
        amount: HU
      }, {
        value: "warm_view_left",
        amount: XU - HU
      }]
    }
  },
  42896: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU
    });
    const EU = {
      Home: 0,
      Play: 1,
      Joined: 2
    }
  },
  42905: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      d: () => XU
    });
    var EU = aU(8427);
    let cU = null;

    function XU(UU) {
      cU = {
        scanned: !1
      };
      try {
        return UU()
      } finally {
        cU = null
      }
    }

    function dU() {
      const UU = cU;
      if (null === UU) return (0, EU.d)();
      const pU = (0, EU.d)(!UU.scanned);
      return UU.scanned = !0, pU
    }
  },
  43036: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  42973: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      h: () => HU,
      i: () => sU,
      k: () => XU
    });
    var EU = aU(6637),
      cU = aU(6630);

    function XU(UU) {
      return null !== UU && void 0 !== UU && UU.sunShadow ? "all" : null !== UU && void 0 !== UU && UU.airShadow ? "air" : "none"
    }

    function dU(UU, pU) {
      const aU = UU.filter((UU => (0, EU.p)([UU], pU))),
        cU = UU => aU.some((pU => pU[UU]));
      return {
        sceneDepth: cU("sceneDepth"),
        sunShadow: cU("sunShadow"),
        airShadow: cU("airShadow")
      }
    }

    function HU(UU, pU) {
      if (void 0 === UU.builtIn) return dU(UU.variants, pU);
      return {
        sceneDepth: (0, cU.k)(pU) && cU.d[UU.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function sU(UU, pU) {
      return pU && DU(UU) ? `${UU}_spot` : UU
    }
    const hU = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function DU(UU) {
      return hU.test(UU)
    }

    function vU(UU) {
      if (void 0 === UU.builtIn) return "compiled";
      const pU = UU.plantless ? "builtin_plantless" : "builtin",
        aU = (0, cU.i)(UU.builtIn);
      return 0 === aU ? pU : `${pU}_levers${aU}`
    }
  },
  42517: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => HU,
      f: () => XU,
      h: () => hU
    });
    var EU = aU(14);
    const cU = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function XU(UU) {
      if (UU instanceof WebAssembly.RuntimeError) return !0;
      const pU = UU instanceof Error ? UU.stack : void 0;
      return "string" === typeof pU && cU.test(pU)
    }
    const dU = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function HU(UU) {
      var pU;
      let aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(UU instanceof Error) || !dU.test(UU.message)) return {};
      if (!("detached" in aU)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, EU.U)(null === (pU = (0, EU.M)(aU, "detached")) || void 0 === pU ? void 0 : pU.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const sU = 500;

    function hU(UU) {
      let pU = "[object Object]";
      try {
        pU = String(UU)
      } catch {}
      if ("[object Object]" !== pU) return pU;
      try {
        var aU, EU;
        return null !== (aU = null === (EU = JSON.stringify(UU)) || void 0 === EU ? void 0 : EU.slice(0, sU)) && void 0 !== aU ? aU : pU
      } catch {
        return pU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);