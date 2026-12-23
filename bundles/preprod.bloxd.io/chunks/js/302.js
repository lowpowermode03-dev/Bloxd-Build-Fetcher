export const id = 302;
export const ids = [302];
export const modules = {
  41535: (VV, GV, FV) => {
    function kV(VV, GV, FV) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(VV, GV).getContext("2d", FV);
      const kV = document.createElement("canvas");
      return kV.width = VV, kV.height = GV, kV.getContext("2d", FV)
    }

    function iV(VV, GV) {
      return VV.getContext("2d", GV)
    }
    FV.d(GV, {
      b: () => iV,
      d: () => kV
    })
  },
  41796: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV
    });
    const kV = 1 << 20,
      iV = 1 << 21,
      lV = 1024,
      fV = 2048;

    function KV(VV, GV, FV) {
      const KV = VV + kV,
        yV = GV + lV,
        IV = FV + kV;
      return KV < 0 || KV >= iV || IV < 0 || IV >= iV || yV < 0 || yV >= fV ? -1 : (KV * iV + IV) * fV + yV
    }
  },
  41788: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      h: () => fV,
      j: () => iV,
      l: () => lV,
      o: () => dV,
      r: () => IV,
      t: () => yV,
      u: () => KV
    });
    FV(5841);
    FV(41796);

    function kV(VV) {}

    function iV(VV) {}

    function lV(VV) {}

    function fV(VV) {}

    function KV(VV) {}

    function yV(VV, GV, FV) {}

    function IV(VV) {}

    function dV(VV) {}
  },
  41773: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => OV,
      e: () => eV,
      g: () => bV,
      k: () => BV,
      o: () => sV,
      q: () => CV,
      r: () => UV,
      v: () => oV,
      z: () => YV,
      A: () => wV,
      C: () => aV,
      D: () => PV,
      G: () => AV,
      J: () => ZV,
      K: () => zV,
      N: () => JV,
      P: () => uV
    });
    var kV = FV(7861),
      iV = FV(41782),
      lV = (FV(41788), FV(15));
    class fV {
      constructor(VV, GV) {
        this.memory = VV, this.access = GV, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new lV.p(0), this.f32 = new lV.i(0), this.u8 = new lV.e(0), this.dataView = new lV.l(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, lV.S)(this.memory()), this.u32 = new lV.p(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new lV.i(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new lV.e(this.buffer, this.ptr, this.capacity), this.dataView = new lV.l(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, lV.S)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(VV) {
        return !!this.fits(VV) || (this.dropped++, !1)
      }
      fits(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const FV = GV + VV;
        return FV <= this.capacity || FV <= kV.Qc && 0 !== this.access.reserve(FV) && (this.refresh(), FV <= this.capacity)
      }
      consume(VV) {
        const GV = this.cursor - VV;
        GV > 0 && VV > 0 && (this.ensureViews(), this.u8.copyWithin(0, VV, this.cursor)), this.cursor = GV > 0 ? GV : 0
      }
      writeRecord(VV, GV, FV, iV, lV) {
        if (!this.room(kV.Jb)) return !1;
        const fV = this.cursor >>> 2;
        return this.u32[fV] = 65535 & VV | (65535 & GV) << 16, this.f32[fV + 1] = FV, this.f32[fV + 2] = iV, this.u32[fV + 3] = lV >>> 0, this.cursor += kV.Jb, !0
      }
      writeOptions(VV, GV) {
        const FV = GV.byteLength,
          iV = kV.Jb + (0, kV.Ie)(FV);
        if (!this.fits(iV)) return !1;
        const lV = this.cursor,
          fV = lV >>> 2;
        this.u32[fV] = kV.Kb.Options, this.u32[fV + 1] = FV, this.u32[fV + 2] = 0, this.u32[fV + 3] = VV >>> 0;
        const KV = lV + kV.Jb;
        return this.u8.set(GV, KV), this.u8.fill(0, KV + FV, lV + iV), this.cursor += iV, !0
      }
      writeWorkerRecord(VV, GV, FV, iV, lV, fV) {
        const KV = fV.byteLength,
          yV = kV.Xd + (0, kV.Ie)(KV);
        if (KV > kV.Vd) return this.dropped++, !1;
        if (!this.room(yV)) return !1;
        const IV = this.cursor,
          dV = IV >>> 2;
        this.u32[dV] = VV >>> 0, this.u32[dV + 1] = 65535 & GV | (65535 & FV) << 16, this.u32[dV + 2] = iV >>> 0, this.u32[dV + 3] = lV >>> 0, this.u32[dV + 4] = KV;
        const XV = IV + kV.Xd;
        return this.u8.set(fV, XV), this.u8.fill(0, XV + KV, IV + yV), this.cursor += yV, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(VV, GV) {
        return this.writeNet(kV.jc.Frame, VV, GV)
      }
      writeOpen(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(kV.jc.Open, VV, yV(GV))
      }
      writeClose(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(kV.jc.Close, VV, yV(GV))
      }
      writeNet(VV, GV, FV) {
        const iV = FV.byteLength,
          lV = kV.ic + (0, kV.Ie)(iV);
        if (iV > kV.gc) return this.dropped++, !1;
        if (!this.room(lV)) return !1;
        const fV = this.cursor;
        this.u32[fV >>> 2] = iV, this.u32[1 + (fV >>> 2)] = (0, kV.Ee)(VV, GV);
        const KV = fV + kV.ic;
        return this.u8.set(FV, KV), this.u8.fill(0, KV + iV, fV + lV), this.cursor += lV, !0
      }
      EX(VV, GV, FV) {
        const iV = kV.H + (0, kV.Ie)(FV);
        if (!this.room(iV)) return -1;
        const lV = this.cursor;
        this.u32[lV >>> 2] = 65535 & VV | (65535 & GV) << 16, this.u32[1 + (lV >>> 2)] = FV;
        const fV = lV + kV.H;
        return this.u8.fill(0, fV, lV + iV), this.cursor += iV, fV
      }
      growForCmd(VV) {
        return this.fits(kV.H + (0, kV.Ie)(VV), 0)
      }
      writeCmd(VV, GV, FV) {
        const kV = this.EX(VV, GV, FV.byteLength);
        return !(kV < 0) && (this.u8.set(FV, kV), !0)
      }
      copyWritten(VV, GV) {
        return this.ensureViews(), this.u8.slice(VV, VV + GV)
      }
    }
    const KV = new lV.e(0);

    function yV(VV) {
      if (0 === VV) return KV;
      const GV = new lV.e(kV.hc);
      for (let FV = 0; FV < kV.hc; FV++) GV[FV] = VV >>> 8 * FV & 255;
      return GV
    }
    class IV {
      constructor(VV, GV) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new fV(GV, {
          ptr: () => VV.vL(),
          capacity: () => VV.E_(),
          reserve: GV => VV.VVV(GV)
        }), this.net = new fV(GV, {
          ptr: () => VV.Q_(),
          capacity: () => VV.h_(),
          reserve: GV => VV.GVV(GV)
        }), this.worker = new fV(GV, {
          ptr: () => VV.JVV(),
          capacity: () => VV.UVV(),
          reserve: GV => VV.FVV(GV)
        }), this.cmd = new fV(GV, {
          ptr: () => VV.B5(),
          capacity: () => VV.Y5(),
          reserve: GV => VV.o5(GV)
        })
      }
      reset(VV, GV, FV) {
        this.input.consume(VV), this.worker.consume(GV), this.cmd.consume(FV)
      }
    }
    var dV = FV(5897),
      XV = FV(41463),
      MV = FV(4277),
      LV = FV(7854),
      jV = FV(41802);
    const RV = 1 << 24,
      eV = "coreFrame",
      gV = "fatalStatus",
      YV = "otherCall",
      wV = "coreRings",
      oV = "netIn",
      OV = "abi",
      tV = "netOut",
      qV = "workerOut",
      AV = "worldgenHost",
      TV = "eventWalker",
      cV = "netEvent",
      pV = "envEvent",
      aV = "sharedTables",
      BV = "inputAction",
      mV = "frameSends",
      DV = new Set([TV, cV, pV, mV, BV, aV]),
      CV = "wasmMemory",
      UV = "meshHost";

    function JV(VV, GV) {
      VV.forEachWorkerOut(((FV, iV, lV) => {
        if ((0, kV.ue)(FV)) try {
          var fV;
          null === (fV = GV.worldgen) || void 0 === fV || fV.take(FV, lV)
        } catch (yV) {
          VV.crash(AV, yV)
        } else try {
          var KV;
          null === (KV = GV.mesh) || void 0 === KV || KV.take(FV, iV, lV)
        } catch (yV) {
          VV.crash(UV, yV)
        }
      }))
    }
    const EV = 1048576;

    function uV(VV, GV) {
      let FV = !1;
      const kV = () => {
        FV = !1, GV()
      };
      return () => {
        !FV && VV.cursor >= EV && (FV = !0, queueMicrotask(kV))
      }
    }
    const rV = new Set([gV, YV, AV, UV]);

    function ZV(VV) {
      return DV.has(VV.site) ? VV.error instanceof WebAssembly.RuntimeError || (0, iV.m)(VV.error) : !rV.has(VV.site) && VV.error instanceof Error
    }
    const WV = "events",
      vV = [],
      SV = "debugLog",
      PV = "terrainTextures",
      HV = "setShaderPack",
      nV = "sunShadowTextures",
      xV = "joinWarm",
      sV = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      NV = new TextDecoder;

    function zV(VV, GV) {
      const {
        site: FV,
        error: iV,
        header: lV
      } = VV, fV = lV ? (0, kV.pe)(lV.lastError) : "noFrame", KV = `CORE-${FV===gV?fV:FV}`, yV = null === iV || void 0 === iV ? "" : ` ${(0,XV.f)(iV)}`, IV = {
        site: FV,
        wasmBuild: GV.wasm,
        clientVersion: GV.client
      };
      return lV && (IV.status = String(lV.status), IV.lastError = fV, IV.lastErrorCode = String(lV.lastError), IV.lastErrorDetail = String(lV.lastErrorDetail), IV.errorCount = String(lV.errorCount), IV.frameIndex = String(lV.frameIndex), IV.tickIndex = String(lV.tickIndex)), {
        code: KV,
        message: `core ${FV}, last error ${fV};${yV}`,
        details: IV
      }
    }
    class bV {
      constructor(VV, GV, FV) {
        let kV = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = VV, this.memory = GV, this.handlers = FV, this.webGpu = kV, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: vV,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new IV(VV, GV)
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
      framePaces(VV) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.B_(VV)
        } catch (GV) {
          return this.crash(eV, GV), !1
        }
      }
      renderMid(VV) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return kV.$b.Refused;
        try {
          return this.core.zL(VV, this.rings.input.cursor)
        } catch (GV) {
          return this.crash(eV, GV), kV.$b.Refused
        }
      }
      midRefusal(VV) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.b_) return RV;
        try {
          return this.core.b_(VV)
        } catch (GV) {
          return this.crash(eV, GV), RV
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(VV, GV) {
        var FV;
        let lV = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: fV,
          net: KV,
          worker: yV,
          cmd: IV
        } = this.rings, dV = KV.cursor, XV = GV && !this.drawsHeld;
        let MV = kV.X.Fatal;
        const RV = fV.cursor,
          YV = yV.cursor,
          wV = IV.cursor;
        let OV, tV = null;
        const qV = this.handlers.onSends;
        try {
          const GV = (XV ? kV.sb.Draws : 0) | (lV ? kV.sb.NetAll : 0) | (qV ? kV.sb.StopForSends : 0);
          MV = (0, jV.g)((() => {
            let FV = this.core.frame(VV, RV, KV.cursor, YV, GV, wV);
            for (; FV === kV.Ad && qV;) {
              var iV;
              if (OV ??= null === (iV = this.gameHost) || void 0 === iV ? void 0 : iV.takeFault(), void 0 === OV && !this.takeSends(qV)) return kV.X.Fatal;
              FV = this.core.ij()
            }
            return FV
          }))
        } catch (PV) {
          tV = {
            error: PV
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, OV ??= null === (FV = this.gameHost) || void 0 === FV ? void 0 : FV.takeFault();
        const AV = this.stopped || null !== tV || void 0 !== OV;
        this.rings.reset(AV ? fV.cursor : RV, AV ? yV.cursor : YV, AV ? IV.cursor : wV);
        const pV = null === tV && void 0 === OV,
          aV = pV && !this.stopped && MV === kV.X.Fatal && 0 === this.core.J_(),
          BV = pV && !aV ? this.headerView() : null,
          mV = aV ? {
            ...null !== (DV = this.lastHeader) && void 0 !== DV ? DV : (0, kV.Je)(new Uint32Array(kV.xb)),
            status: kV.X.Fatal,
            lastError: kV.W.CoreBusy,
            lastErrorDetail: 0
          } : null === BV ? null : (0, kV.Je)(BV);
        var DV;
        null !== mV && (this.lastHeader = mV);
        const CV = null !== mV && MV !== kV.X.Fatal,
          UV = CV && null !== BV ? BV[kV.Bb.NetInKept] : 0,
          JV = CV && UV <= dV && UV % 4 === 0 ? UV : null;
        var EV, uV;
        null !== mV && null !== JV && MV === kV.X.Errors && (null === (EV = (uV = this.handlers).onErrors) || void 0 === EV || EV.call(uV, mV));
        const rV = null === JV ? vV : this.readEvents(dV);
        if (KV.consume(dV - (null !== JV && void 0 !== JV ? JV : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== JV && void 0 !== JV ? JV : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== tV) return this.crash(eV, void 0 === OV || OV instanceof iV.d ? tV.error : OV), !1;
        if (void 0 !== OV || null === mV) return this.crashOn(eV, OV), !1;
        if (aV) return this.crash(gV, null), !1;
        const ZV = this.headerView()[kV.Bb.FrameDraw];
        if (this.lastFrameKind = (0, LV.g)(XV, ZV), MV === kV.X.Fatal) return this.crash(gV, null), !1;
        if (null === JV) return this.crash(oV, `the core kept ${UV} of ${dV} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const VV = this.frameEvents,
            GV = this.headerView();
          VV.ptr = GV[kV.Bb.EventsPtr], VV.len = GV[kV.Bb.EventsLen], VV.net = rV, VV.kind = this.lastFrameKind;
          try {
            this.eventWalker(VV)
          } catch (PV) {
            return this.crashOn(TV, PV), !1
          }
          return this.handEnvEvents()
        }
        for (const kV of rV) {
          if (this.stopped) return !1;
          try {
            var WV, SV;
            null === (WV = (SV = this.handlers).onNetEvent) || void 0 === WV || WV.call(SV, kV)
          } catch (PV) {
            return this.crashOn(cV, PV), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const lV of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var VV, GV;
            null === (VV = (GV = this.handlers).onReconnectGrace) || void 0 === VV || VV.call(GV, lV)
          } catch (iV) {
            return this.crashOn(cV, iV), !1
          }
        }
        for (const lV of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var FV, kV;
            null === (FV = (kV = this.handlers).onEnvEvent) || void 0 === FV || FV.call(kV, lV)
          } catch (iV) {
            return this.crashOn(pV, iV), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(VV) {
        this.eventWalker = VV
      }
      get afterWalkMs() {
        var VV;
        return null !== (VV = this.frameEvents.afterWalkMs) && void 0 !== VV ? VV : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: VV
        } = this.rings;
        try {
          const GV = this.unsentUiPrefs;
          GV && VV.writeRecord(kV.Kb.UiPrefs, 0, GV.nametagCutDistance, 0, (0, kV.Le)(GV)) && (this.unsentUiPrefs = null);
          const FV = this.unsentEnvPrefs;
          FV && VV.writeRecord(kV.Kb.EnvPrefs, (0, kV.qe)(FV), FV.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const iV = this.unsentLookPrefs;
          iV && VV.writeRecord(kV.Kb.Sensitivity, 0, iV.mouse, iV.touch, (0, MV.m)(iV.fovPercent)) && (this.unsentLookPrefs = null);
          let lV = 0;
          for (const {
              aux: kV,
              payload: fV
            }
            of this.unsentOptions) {
            if (!VV.writeOptions(kV, fV)) {
              if (VV.cursor > 0) break;
              this.optionsDropped++
            }
            lV++
          }
          lV > 0 && this.unsentOptions.splice(0, lV)
        } catch (GV) {
          return this.crash(wV, GV), !1
        }
        return !0
      }
      setHoldDraws(VV) {
        this.drawsHeld = VV
      }
      setUiPrefs(VV) {
        this.unsentUiPrefs = {
          ...VV
        }
      }
      setEnvPrefs(VV) {
        this.unsentEnvPrefs = {
          ...VV
        }
      }
      setLookPrefs(VV) {
        this.unsentLookPrefs = {
          ...VV
        }
      }
      queueOptions(VV, GV) {
        return !this.isStopped && (GV.byteLength > kV.mc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: VV,
          payload: GV
        }), !0))
      }
      setChunkCap(VV) {
        return this.callCore("setChunkCap", null, (GV => GV.XVV(VV)))
      }
      shedMemory(VV) {
        const GV = this.callCore("shedMemory", null, (GV => GV.cVV(VV)));
        return 0 === GV ? null : GV
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (VV => {
          VV.O4()
        }))
      }
      addDistanceInUse() {
        const VV = this.callCore("addDistanceInUse", null, (VV => VV.Cz()));
        return 0 === VV ? null : VV
      }
      setChunkAddDistance(VV, GV) {
        return this.callCore("setChunkAddDistance", !1, (FV => FV.dVV(VV, GV)))
      }
      setGameHost(VV) {
        return this.callCore("setGameHost", !1, (GV => (GV.p_(VV), this.gameHost = VV, !0)))
      }
      setAntiCheatProbes(VV) {
        return this.callCore("setAntiCheatProbes", !1, (GV => GV.KVV(VV)))
      }
      setAmbientOcclusion(VV) {
        this.callCore("setAmbientOcclusion", void 0, (GV => {
          GV.fVV(VV)
        }))
      }
      setPoseLod(VV) {
        this.callCore("setPoseLod", void 0, (GV => {
          GV.eVV(VV)
        }))
      }
      setReleaseHiddenDayNight(VV) {
        this.callCore("setReleaseHiddenDayNight", void 0, (GV => {
          GV.qP(VV)
        }))
      }
      setAmbient(VV) {
        this.callCore("setAmbient", void 0, (GV => {
          GV.Vj(VV)
        }))
      }
      setDebugLog(VV, GV) {
        this.callCore(SV, void 0, (FV => {
          FV.hL(VV, GV)
        }))
      }
      takeDebugLog(VV) {
        return this.callCore(SV, [], (GV => GV.QL(VV)))
      }
      setTextureLayers(VV) {
        return this.callCore("setTextureLayers", !1, (GV => GV.AVV(VV)))
      }
      setBlockColours(VV) {
        let {
          blocks: GV,
          counts: FV,
          values: kV
        } = VV;
        return this.callCore("setBlockColours", !1, (VV => VV.zW(GV, FV, kV)))
      }
      terrainTextureNames() {
        return this.callCore(PV, [], (VV => VV.CVV()))
      }
      setTerrainTextures(VV, GV, FV, kV) {
        return this.callCore(PV, !1, (iV => iV.qVV(VV, FV, GV, kV)))
      }
      setShaderPack(VV, GV, FV, kV, iV, lV) {
        return this.callCore(HV, !1, (fV => {
          var KV, yV;
          return null !== (KV = null === (yV = fV.oVV) || void 0 === yV ? void 0 : yV.call(fV, VV, GV, FV, kV, iV, lV)) && void 0 !== KV && KV
        }))
      }
      setShaderPackPreset(VV, GV) {
        return this.callCore(HV, !1, (FV => {
          var kV, iV;
          return null !== (kV = null === (iV = FV.ZC) || void 0 === iV ? void 0 : iV.call(FV, VV, GV)) && void 0 !== kV && kV
        }))
      }
      setShaderPackSeconds(VV) {
        return this.callCore(HV, !1, (GV => !!GV.OVV && (GV.OVV(VV), !0)))
      }
      warmBeforeJoin(VV, GV, FV) {
        GV !== sV.Joined && (0, dV.f)(this.webGpu) || this.callCore(xV, void 0, (kV => {
          var iV;
          null === (iV = kV.Y_) || void 0 === iV || iV.call(kV, VV, GV, FV)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(xV, null, (VV => {
          var GV, FV;
          return null !== (GV = null === (FV = VV.q_) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : null
        }))
      }
      takeHeldRows() {
        return this.callCore(YV, [], (VV => {
          var GV, FV;
          return null !== (GV = null === (FV = VV.BVV) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(nV, null, (VV => {
          var GV, FV;
          return null !== (GV = null === (FV = VV.pVV) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : null
        }))
      }
      setSunShadowTexture(VV, GV, FV, kV, iV) {
        this.callCore(nV, void 0, (lV => {
          var fV;
          null === (fV = lV.tVV) || void 0 === fV || fV.call(lV, VV, GV, FV, kV, iV)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(nV, [], (VV => {
          var GV, FV;
          return null !== (GV = null === (FV = VV.mVV) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(nV, null, (VV => {
          var GV, FV;
          return null !== (GV = null === (FV = VV.aVV) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(YV, null, (VV => {
          var GV, FV;
          return null !== (GV = null === (FV = VV.TVV) || void 0 === FV ? void 0 : FV.call(VV)) && void 0 !== GV ? GV : null
        }))
      }
      callCore(VV, GV, FV) {
        if (this.stopped) return GV;
        try {
          return FV(this.core)
        } catch (kV) {
          return this.crash(VV, kV), GV
        }
      }
      readEvents(VV) {
        this.netOffsets.length = 0;
        const GV = this.headerView(),
          FV = GV[kV.Bb.EventsPtr],
          iV = GV[kV.Bb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === iV) return vV;
        const lV = [],
          fV = this.memory().buffer;
        if (FV % 4 !== 0 || FV + iV > fV.byteLength) return this.crash(WV, `events of ${iV} bytes at ${FV} outside ${fV.byteLength} bytes of memory`), vV;
        const KV = new DataView(fV, FV, iV),
          yV = this.rings.net,
          IV = (GV, FV) => GV + FV <= VV ? yV.copyWritten(GV, FV) : null;
        let dV = 0;
        for (; dV < iV;) {
          const VV = dV + kV.hb,
            GV = VV <= iV ? KV.getUint32(dV, !0) : -1,
            yV = GV >>> 16;
          if (GV < 0 || yV > iV - VV) return this.crash(WV, `event record at ${dV} overruns its ${iV} bytes`), vV;
          const pV = 65535 & GV,
            aV = GV => KV.getUint32(VV + 4 * GV, !0);
          if (pV === kV.kb.RawMessage) {
            const VV = yV >= kV.Uc.BYTES ? 65535 & aV(1) : -1,
              GV = VV === kV.Uc.STRING_TYPE,
              FV = yV === (GV ? kV.Uc.STRING_TYPE_BYTES : kV.Uc.BYTES) ? IV(aV(2), aV(3)) : null,
              iV = GV && FV ? IV(aV(4), aV(5)) : null;
            if (!FV || GV && !iV) return this.crash(WV, `RawMessage at ${dV} of ${yV} bytes names bytes outside net-in`), vV;
            this.netOffsets.push(dV), lV.push({
              type: "message",
              conn: aV(0),
              Nd: VV,
              payloadKind: aV(1) >>> 16,
              payload: FV,
              stringType: iV ? NV.decode(iV) : null
            })
          } else if (pV === kV.kb.CoreErrors) {
            var XV, MV;
            const VV = yV >= 4 ? aV(0) : -1;
            if (VV < 0 || VV > kV.T.PAIRS_MAX || yV !== 4 * (kV.T.FIXED_WORDS + kV.T.PAIR_WORDS * VV)) return this.crash(WV, `CoreErrors at ${dV} of ${yV} bytes`), vV;
            const GV = [];
            for (let FV = 0; FV < VV; FV++) GV.push({
              code: aV(1 + 2 * FV),
              detail: aV(2 + 2 * FV)
            });
            null === (XV = (MV = this.handlers).onCoreErrors) || void 0 === XV || XV.call(MV, GV, aV(1 + 2 * VV))
          } else if (pV === kV.kb.RenderReload) {
            var LV, jV;
            if (yV !== kV.id.BYTES) return this.crash(WV, `RenderReload at ${dV} of ${yV} bytes`), vV;
            null === (LV = (jV = this.handlers).onRenderReload) || void 0 === LV || LV.call(jV, aV(0), aV(1), aV(2))
          } else if (pV === kV.kb.JoinPreloadEnded) {
            var RV, eV;
            if (yV !== kV.Ob.BYTES) return this.crash(WV, `JoinPreloadEnded at ${dV} of ${yV} bytes`), vV;
            null === (RV = (eV = this.handlers).onJoinPreloadEnded) || void 0 === RV || RV.call(eV, {
              chunks: aV(kV.Ob.CHUNKS),
              bytes: aV(kV.Ob.BYTES_HELD),
              asked: aV(kV.Ob.ASKED),
              replaced: aV(kV.Ob.REPLACED),
              dropped: aV(kV.Ob.DROPPED)
            })
          } else if (pV === kV.kb.Images) {
            var gV, YV;
            null === (gV = (YV = this.handlers).onImages) || void 0 === gV || gV.call(YV, new Uint8Array(fV.slice(FV + VV, FV + VV + yV)))
          } else if (pV === kV.kb.ModelRequests)
            for (let FV = 0; FV < yV >>> 2; FV++) {
              var wV, oV;
              null === (wV = (oV = this.handlers).onModelRequest) || void 0 === wV || wV.call(oV, aV(FV))
            } else if (pV === kV.kb.ModelTaken) {
              var OV, tV;
              if (yV < 4) return this.crash(WV, `ModelTaken at ${dV} of ${yV} bytes`), vV;
              const VV = new Uint32Array((yV >>> 2) - 1);
              for (let GV = 0; GV < VV.length; GV++) VV[GV] = aV(1 + GV);
              null === (OV = (tV = this.handlers).onModelTaken) || void 0 === OV || OV.call(tV, aV(0), VV)
            } else if (pV === kV.kb.TerrainTexturesWanted) {
            var qV, AV;
            if (0 !== yV) return this.crash(WV, `TerrainTexturesWanted at ${dV} of ${yV} bytes`), vV;
            null === (qV = (AV = this.handlers).onTerrainTexturesWanted) || void 0 === qV || qV.call(AV)
          } else if (pV === kV.kb.KeepAliveDue) {
            var TV, cV;
            if (yV > kV.Qb) return this.crash(WV, `KeepAliveDue at ${dV} of ${yV} bytes`), vV;
            null === (TV = (cV = this.handlers).onKeepAlive) || void 0 === TV || TV.call(cV, new Uint8Array(fV, FV + VV, yV).slice())
          } else if (pV === kV.kb.ConnectionState) {
            if (yV !== kV.J) return this.crash(WV, `ConnectionState at ${dV} of ${yV} bytes`), vV;
            this.netOffsets.push(dV), lV.push({
              type: "connection",
              conn: aV(0),
              phase: aV(1),
              code: 0 | aV(2)
            })
          } else if (pV === kV.kb.EnvLighting || pV === kV.kb.SkyImages) {
            if (yV !== (pV === kV.kb.EnvLighting ? kV.db : kV.Dd)) return this.crash(WV, `event ${pV} at ${dV} of ${yV} bytes`), vV;
            this.envEvents.push({
              kind: pV,
              payload: new Uint8Array(fV.slice(FV + VV, FV + VV + yV))
            })
          } else if (pV === kV.kb.ReconnectGrace) {
            if (yV !== kV.Bc) return this.crash(WV, `ReconnectGrace at ${dV} of ${yV} bytes`), vV;
            const VV = aV(2);
            this.graceEvents.push({
              conn: aV(0),
              graceMs: aV(1),
              sessionBased: 0 !== (VV & kV.Xc.SessionBased),
              replayOffer: 0 !== (VV & kV.Xc.ReplayOffer)
            })
          }
          dV = VV + (0, kV.Ie)(yV)
        }
        return lV
      }
      takeSends(VV) {
        this.atSendsStop = !0;
        try {
          VV()
        } catch (GV) {
          this.crashOn(mV, GV)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(VV) {
        this.forEachOut(tV, "net-out", kV.Bb.NetOutPtr, kV.Bb.NetOutLen, kV.ic, 0, ((GV, FV, iV, lV) => {
          const fV = (0, kV.Ce)(FV);
          fV === kV.jc.Frame ? VV((0, kV.ye)(FV), iV) : this.crash(tV, `net-out record at ${lV} is kind ${fV}, not a frame`)
        }))
      }
      forEachWorkerOut(VV) {
        this.forEachOut(qV, "worker-out", kV.Bb.WorkerOutPtr, kV.Bb.WorkerOutLen, kV.Rd, 4, ((GV, FV, iV, lV) => {
          const fV = 255 & GV,
            KV = fV === kV.de.Init ? this.initOf(iV, lV) : iV;
          null !== KV && VV(fV, GV >>> 8 & 16777215, KV)
        }))
      }
      initOf(VV, GV) {
        const FV = this.memory().buffer;
        if (VV.byteLength !== kV.Fb) return this.crash(qV, `worker-out Init record at ${GV} is ${VV.byteLength} bytes, not a view`), null;
        const iV = new DataView(VV.buffer, VV.byteOffset, kV.Fb),
          lV = iV.getUint32(0, !0),
          fV = iV.getUint32(4, !0);
        return lV + fV > FV.byteLength ? (this.crash(qV, `worker-out Init record at ${GV} names ${fV} bytes at ${lV} outside ${FV.byteLength} bytes of memory`), null) : new Uint8Array(FV, lV, fV)
      }
      forEachOut(VV, GV, FV, iV, lV, fV, KV) {
        if (!this.headerReadable()) return;
        const yV = this.headerView(),
          IV = yV[FV],
          dV = yV[iV];
        if (0 === dV) return;
        const XV = this.memory().buffer;
        if (IV % 4 !== 0 || IV + dV > XV.byteLength) return void this.crash(VV, `${GV} of ${dV} bytes at ${IV} outside ${XV.byteLength} bytes of memory`);
        const MV = new DataView(XV, IV, dV);
        let LV = 0;
        for (; LV < dV;) {
          const FV = LV + lV,
            iV = FV <= dV ? MV.getUint32(LV + fV, !0) : -1;
          if (iV < 0 || iV > dV - FV) return void this.crash(VV, `${GV} record at ${LV} overruns its ${dV} bytes`);
          if (KV(MV.getUint32(LV, !0), MV.getUint32(LV + 4, !0), new Uint8Array(XV, IV + FV, iV), LV), this.stopped) return;
          LV = FV + (0, kV.Ie)(iV)
        }
      }
      forEachEvent(VV) {
        if (this.stopped || null === this.lastHeader) return;
        const GV = this.headerView(),
          FV = GV[kV.Bb.EventsPtr],
          iV = GV[kV.Bb.EventsLen];
        if (0 === iV) return;
        const lV = this.memory().buffer;
        if (FV % 4 !== 0 || FV + iV > lV.byteLength) return void this.crash(WV, `events of ${iV} bytes at ${FV} outside ${lV.byteLength} bytes of memory`);
        const fV = new DataView(lV, FV, iV);
        let KV = 0;
        for (; KV < iV;) {
          const GV = KV + kV.hb,
            FV = GV <= iV ? fV.getUint32(KV, !0) : -1,
            lV = FV >>> 16;
          if (FV < 0 || lV > iV - GV) return void this.crash(WV, `event record at ${KV} overruns its ${iV} bytes`);
          VV(65535 & FV, fV, GV, lV), KV = GV + (0, kV.Ie)(lV)
        }
      }
      crashOn(VV, GV) {
        GV instanceof iV.d ? this.crash(WV, GV.message) : this.crash(VV, GV)
      }
      retire() {
        this.stopped = !0
      }
      crash(VV, GV) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: VV,
          error: GV,
          header: this.lastHeader
        }))
      }
      headerWord(VV) {
        return this.headerReadable() ? this.headerView()[VV] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(VV) {
        const GV = this.loadCountWords();
        return null !== GV && (VV.chunksReceived = GV[kV.Wb.ChunksReceived], VV.chunksCancelled = this.headerView()[kV.Bb.ChunksCancelled], VV.chunksStored = GV[kV.Wb.ChunksStored], VV.jobsSent = GV[kV.Wb.JobsSent], VV.jobsDone = GV[kV.Wb.JobsDone], VV.jobsInFlight = GV[kV.Wb.JobsInFlight], VV.workersLive = GV[kV.Wb.WorkersLive], VV.workersRetired = GV[kV.Wb.WorkersRetired], !0)
      }
      readWorldgenCounts(VV) {
        const GV = this.loadCountWords();
        return null !== GV && (VV.results = GV[kV.Wb.WorldgenResults], VV.workerMs = GV[kV.Wb.WorldgenWorkerMs], VV.tX = GV[kV.Wb.WorldgenKept], VV.replaced = GV[kV.Wb.WorldgenReplaced], !0)
      }
      readViewQueuedPrograms() {
        var VV, GV;
        const FV = null !== (VV = null === (GV = this.loadCountWords()) || void 0 === GV ? void 0 : GV[kV.Wb.ViewQueuedPrograms]) && void 0 !== VV ? VV : 0;
        return 0 === FV ? null : FV - 1
      }
      readFirstViewWait(VV, GV) {
        const FV = this.loadCountWords();
        return null === FV ? null : [FV[kV.Wb.FirstViewLinkMs], FV[kV.Wb.FirstViewTerrainMs], FV[kV.Wb.FirstViewHeldMs], FV[kV.Wb.FirstViewOtherMs], FV[kV.Wb.FirstViewGaps], FV[kV.Wb.FirstViewGapMs], VV, GV]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const VV = this.core.bL();
        if (0 === VV) return null;
        const GV = this.memory().buffer;
        return GV !== this.loadCountsBuffer && (this.loadCountsBuffer = GV, this.loadCounts = new Uint32Array(GV, VV, kV.Tb)), this.loadCounts
      }
      headerView() {
        const VV = this.memory().buffer;
        return VV !== this.headerBuffer && (this.headerBuffer = VV, this.header = new Uint32Array(VV, this.core.J_(), kV.xb)), this.header
      }
    }
  },
  41802: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      g: () => lV
    });
    var kV = FV(7670);
    let iV = null;

    function lV(VV) {
      iV = {
        scanned: !1
      };
      try {
        return VV()
      } finally {
        iV = null
      }
    }

    function fV() {
      const VV = iV;
      if (null === VV) return (0, kV.d)();
      const GV = (0, kV.d)(!VV.scanned);
      return VV.scanned = !0, GV
    }
  },
  41919: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => kV
    });
    const kV = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41866: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => yV,
      h: () => lV,
      k: () => fV
    });
    var kV = FV(5888),
      iV = FV(5880);

    function lV(VV, GV) {
      if (void 0 === VV.builtIn) return function(VV, GV) {
        const FV = VV.filter((VV => (0, kV.s)([VV], GV))),
          iV = VV => FV.some((GV => GV[VV]));
        return {
          sceneDepth: iV("sceneDepth"),
          sunShadow: iV("sunShadow"),
          airShadow: iV("airShadow")
        }
      }(VV.variants, GV);
      return {
        sceneDepth: (0, iV.h)(GV) && iV.e[VV.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function fV(VV, GV) {
      return GV && function(VV) {
        return KV.test(VV)
      }(VV) ? `${VV}_spot` : VV
    }
    const KV = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function yV(VV) {
      if (void 0 === VV.builtIn) return "compiled";
      const GV = VV.plantless ? "builtin_plantless" : "builtin",
        FV = (0, iV.g)(VV.builtIn);
      return 0 === FV ? GV : `${GV}_levers${FV}`
    }
  },
  41463: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => KV,
      d: () => lV,
      f: () => IV
    });
    var kV = FV(15);
    const iV = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function lV(VV) {
      if (VV instanceof WebAssembly.RuntimeError) return !0;
      const GV = VV instanceof Error ? VV.stack : void 0;
      return "string" === typeof GV && iV.test(GV)
    }
    const fV = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function KV(VV) {
      var GV;
      let FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(VV instanceof Error) || !fV.test(VV.message)) return {};
      if (!("detached" in FV)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, kV.eb)(null === (GV = (0, kV._)(FV, "detached")) || void 0 === GV ? void 0 : GV.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const yV = 500;

    function IV(VV) {
      let GV = "[object Object]";
      try {
        GV = String(VV)
      } catch {}
      if ("[object Object]" !== GV) return GV;
      try {
        var FV, kV;
        return null !== (FV = null === (kV = JSON.stringify(VV)) || void 0 === kV ? void 0 : kV.slice(0, yV)) && void 0 !== FV ? FV : GV
      } catch {
        return GV
      }
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);