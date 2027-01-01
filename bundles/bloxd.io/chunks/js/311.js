export const id = 311;
export const ids = [311];
export const modules = {
  42361: (CC, FC, zC) => {
    function IC(CC, FC, zC) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(CC, FC).getContext("2d", zC);
      const IC = document.createElement("canvas");
      return IC.width = CC, IC.height = FC, IC.getContext("2d", zC)
    }

    function wC(CC, FC) {
      return CC.getContext("2d", FC)
    }
    zC.d(FC, {
      d: () => wC,
      h: () => IC
    })
  },
  42610: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => yC
    });
    const IC = 1 << 20,
      wC = 1 << 21,
      cC = 1024,
      gC = 2048;

    function yC(CC, FC, zC) {
      const yC = CC + IC,
        kC = FC + cC,
        GC = zC + IC;
      return yC < 0 || yC >= wC || GC < 0 || GC >= wC || kC < 0 || kC >= gC ? -1 : (yC * wC + GC) * gC + kC
    }
  },
  42606: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      f: () => gC,
      h: () => wC,
      i: () => cC,
      l: () => vC,
      p: () => GC,
      r: () => kC,
      v: () => yC
    });
    zC(6603);
    zC(42610);

    function IC(CC) {}

    function wC(CC) {}

    function cC(CC) {}

    function gC(CC) {}

    function yC(CC) {}

    function kC(CC, FC, zC) {}

    function GC(CC) {}

    function vC(CC) {}
  },
  42600: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => VC,
      c: () => AC,
      e: () => EC,
      h: () => uC,
      k: () => qC,
      m: () => WC,
      q: () => SC,
      t: () => PC,
      u: () => ZC,
      x: () => eC,
      y: () => RC,
      B: () => XC,
      F: () => rC,
      H: () => dC,
      K: () => TC
    });
    var IC = zC(8707),
      wC = zC(42602),
      cC = (zC(42606), zC(13));
    class gC {
      constructor(CC, FC) {
        this.memory = CC, this.access = FC, this.cursor = 0, this.dropped = 0, this.onRoomAsked = null, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new cC.i(0), this.f32 = new cC.f(0), this.u8 = new cC.c(0), this.dataView = new cC.h(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, cC.C)(this.memory()), this.u32 = new cC.i(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new cC.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new cC.c(this.buffer, this.ptr, this.capacity), this.dataView = new cC.h(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, cC.C)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(CC) {
        return !!this.fits(CC) || (this.dropped++, !1)
      }
      fits(CC) {
        var FC;
        let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        null === (FC = this.onRoomAsked) || void 0 === FC || FC.call(this), this.ensureViews();
        const wC = zC + CC;
        return wC <= this.capacity || wC <= IC.Yc && 0 !== this.access.reserve(wC) && (this.refresh(), wC <= this.capacity)
      }
      consume(CC) {
        const FC = this.cursor - CC;
        FC > 0 && CC > 0 && (this.ensureViews(), this.u8.copyWithin(0, CC, this.cursor)), this.cursor = FC > 0 ? FC : 0
      }
      writeRecord(CC, FC, zC, wC, cC) {
        if (!this.room(IC.Lb)) return !1;
        const gC = this.cursor >>> 2;
        return this.u32[gC] = 65535 & CC | (65535 & FC) << 16, this.f32[gC + 1] = zC, this.f32[gC + 2] = wC, this.u32[gC + 3] = cC >>> 0, this.cursor += IC.Lb, !0
      }
      writeOptions(CC, FC) {
        const zC = FC.byteLength,
          wC = IC.Lb + (0, IC.Ae)(zC);
        if (!this.fits(wC)) return !1;
        const cC = this.cursor,
          gC = cC >>> 2;
        this.u32[gC] = IC.Mb.Options, this.u32[gC + 1] = zC, this.u32[gC + 2] = 0, this.u32[gC + 3] = CC >>> 0;
        const yC = cC + IC.Lb;
        return this.u8.set(FC, yC), this.u8.fill(0, yC + zC, cC + wC), this.cursor += wC, !0
      }
      writeWorkerRecord(CC, FC, zC, wC, cC, gC) {
        const yC = gC.byteLength,
          kC = IC.Zd + (0, IC.Ae)(yC);
        if (yC > IC.Yd) return this.dropped++, !1;
        if (!this.room(kC)) return !1;
        const GC = this.cursor,
          vC = GC >>> 2;
        this.u32[vC] = CC >>> 0, this.u32[vC + 1] = 65535 & FC | (65535 & zC) << 16, this.u32[vC + 2] = wC >>> 0, this.u32[vC + 3] = cC >>> 0, this.u32[vC + 4] = yC;
        const pC = GC + IC.Zd;
        return this.u8.set(gC, pC), this.u8.fill(0, pC + yC, GC + kC), this.cursor += kC, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(CC, FC) {
        return this.writeNet(IC.wc.Frame, CC, FC)
      }
      writeOpen(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(IC.wc.Open, CC, kC(FC))
      }
      writeClose(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(IC.wc.Close, CC, kC(FC))
      }
      writeNet(CC, FC, zC) {
        const wC = zC.byteLength,
          cC = IC.sc + (0, IC.Ae)(wC);
        if (wC > IC.nc) return this.dropped++, !1;
        if (!this.room(cC)) return !1;
        const gC = this.cursor;
        this.u32[gC >>> 2] = wC, this.u32[1 + (gC >>> 2)] = (0, IC.xe)(CC, FC);
        const yC = gC + IC.sc;
        return this.u8.set(zC, yC), this.u8.fill(0, yC + wC, gC + cC), this.cursor += cC, !0
      }
      Gn(CC, FC, zC) {
        const wC = IC.L + (0, IC.Ae)(zC);
        if (!this.room(wC)) return -1;
        const cC = this.cursor;
        this.u32[cC >>> 2] = 65535 & CC | (65535 & FC) << 16, this.u32[1 + (cC >>> 2)] = zC;
        const gC = cC + IC.L;
        return this.u8.fill(0, gC, cC + wC), this.cursor += wC, gC
      }
      growForCmd(CC) {
        return this.fits(IC.L + (0, IC.Ae)(CC), 0)
      }
      writeCmd(CC, FC, zC) {
        const IC = this.Gn(CC, FC, zC.byteLength);
        return !(IC < 0) && (this.u8.set(zC, IC), !0)
      }
      copyWritten(CC, FC) {
        return this.ensureViews(), this.u8.slice(CC, CC + FC)
      }
    }
    const yC = new cC.c(0);

    function kC(CC) {
      if (0 === CC) return yC;
      const FC = new cC.c(IC.rc);
      for (let zC = 0; zC < IC.rc; zC++) FC[zC] = CC >>> 8 * zC & 255;
      return FC
    }
    class GC {
      constructor(CC, FC) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new gC(FC, {
          ptr: () => CC.bN(),
          capacity: () => CC.p_(),
          reserve: FC => CC.r_(FC)
        }), this.net = new gC(FC, {
          ptr: () => CC.R_(),
          capacity: () => CC.P_(),
          reserve: FC => CC.o_(FC)
        }), this.worker = new gC(FC, {
          ptr: () => CC.QCC(),
          capacity: () => CC.ECC(),
          reserve: FC => CC.I9(FC)
        }), this.cmd = new gC(FC, {
          ptr: () => CC.W4(),
          capacity: () => CC.B5(),
          reserve: FC => CC.Y5(FC)
        })
      }
      watchWrites(CC) {
        this.net.onRoomAsked = CC, this.worker.onRoomAsked = CC, this.cmd.onRoomAsked = CC
      }
      reset(CC, FC, zC) {
        this.input.consume(CC), this.worker.consume(FC), this.cmd.consume(zC)
      }
    }
    var vC = zC(6647),
      pC = zC(42617),
      nC = zC(42622),
      MC = zC(42282),
      NC = zC(5074),
      iC = zC(8702),
      tC = zC(42625);
    const JC = 1 << 24,
      fC = "coreFrame",
      UC = "fatalStatus",
      SC = "otherCall",
      PC = "coreRings",
      WC = "netIn",
      VC = "abi",
      aC = "netOut",
      HC = "workerOut",
      RC = "worldgenHost",
      OC = "eventWalker",
      bC = "netEvent",
      xC = "envEvent",
      ZC = "sharedTables",
      EC = "inputAction",
      QC = "frameSends",
      DC = new Set([OC, bC, xC, QC, EC, ZC]),
      uC = "wasmMemory",
      qC = "meshHost";

    function dC(CC, FC) {
      CC.forEachWorkerOut(((zC, wC, cC) => {
        if ((0, IC.pe)(zC)) try {
          var gC;
          null === (gC = FC.worldgen) || void 0 === gC || gC.take(zC, cC)
        } catch (kC) {
          CC.crash(RC, kC)
        } else try {
          var yC;
          null === (yC = FC.mesh) || void 0 === yC || yC.take(zC, wC, cC)
        } catch (kC) {
          CC.crash(qC, kC)
        }
      }))
    }
    const hC = 1048576;

    function TC(CC, FC) {
      let zC = !1;
      const IC = () => {
        zC = !1, FC()
      };
      return () => {
        !zC && CC.cursor >= hC && (zC = !0, queueMicrotask(IC))
      }
    }
    const BC = new Set([UC, SC, RC, qC]);

    function XC(CC) {
      return DC.has(CC.site) ? CC.error instanceof WebAssembly.RuntimeError || (0, wC.k)(CC.error) : !BC.has(CC.site) && CC.error instanceof Error
    }
    const mC = "events",
      LC = [],
      lC = "debugLog",
      eC = "terrainTextures",
      sC = "setShaderPack",
      jC = "sunShadowTextures",
      KC = "joinWarm",
      YC = new TextDecoder;

    function rC(CC, FC) {
      const {
        site: zC,
        error: wC,
        header: cC
      } = CC, gC = cC ? (0, IC.ne)(cC.lastError) : "noFrame", yC = `CORE-${zC===UC?gC:zC}`, kC = null === wC || void 0 === wC ? "" : ` ${(0,MC.j)(wC)}`, GC = {
        site: zC,
        wasmBuild: FC.wasm,
        clientVersion: FC.client
      };
      return cC && (GC.status = String(cC.status), GC.lastError = gC, GC.lastErrorCode = String(cC.lastError), GC.lastErrorDetail = String(cC.lastErrorDetail), GC.errorCount = String(cC.errorCount), GC.frameIndex = String(cC.frameIndex), GC.tickIndex = String(cC.tickIndex)), {
        code: yC,
        message: `core ${zC}, last error ${gC};${kC}`,
        details: GC
      }
    }
    class AC {
      constructor(CC, FC, zC) {
        let IC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = CC, this.memory = FC, this.handlers = zC, this.webGpu = IC, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: LC,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.joinAwaited = !1, this.firstViewShown = !1, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new GC(CC, FC)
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
      framePaces(CC) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.K3(CC)
        } catch (FC) {
          return this.crash(fC, FC), !1
        }
      }
      renderMid(CC) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return IC.ec.Refused;
        try {
          return this.core.DN(CC, this.rings.input.cursor)
        } catch (FC) {
          return this.crash(fC, FC), IC.ec.Refused
        }
      }
      midRefusal(CC) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.S_) return JC;
        try {
          return this.core.S_(CC)
        } catch (FC) {
          return this.crash(fC, FC), JC
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(CC, FC) {
        var zC;
        let cC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          gC = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: yC,
          net: kC,
          worker: GC,
          cmd: vC
        } = this.rings, pC = kC.cursor, nC = FC && !this.drawsHeld;
        let MC = IC.$.Fatal;
        const NC = yC.cursor,
          JC = GC.cursor,
          SC = vC.cursor;
        let PC, VC = null;
        const aC = this.handlers.onSends;
        try {
          const FC = (nC ? IC.wb.Draws | (gC ? IC.wb.Covered : 0) : 0) | (cC ? IC.wb.NetAll : 0) | (aC ? IC.wb.StopForSends : 0);
          MC = (0, tC.h)((() => {
            let zC = this.core.frame(CC, NC, kC.cursor, JC, FC, SC);
            for (; zC === IC.ud && aC;) {
              var wC;
              if (PC ??= null === (wC = this.gameHost) || void 0 === wC ? void 0 : wC.takeFault(), void 0 === PC && !this.takeSends(aC)) return IC.$.Fatal;
              zC = this.core.lN()
            }
            return zC
          }))
        } catch (lC) {
          VC = {
            error: lC
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, PC ??= null === (zC = this.gameHost) || void 0 === zC ? void 0 : zC.takeFault();
        const HC = this.stopped || null !== VC || void 0 !== PC;
        this.rings.reset(HC ? yC.cursor : NC, HC ? GC.cursor : JC, HC ? vC.cursor : SC);
        const RC = null === VC && void 0 === PC,
          xC = RC && !this.stopped && MC === IC.$.Fatal && 0 === this.core.k_(),
          ZC = RC && !xC ? this.headerView() : null,
          EC = xC ? {
            ...null !== (QC = this.lastHeader) && void 0 !== QC ? QC : (0, IC.Ee)(new Uint32Array(IC.Cb)),
            status: IC.$.Fatal,
            lastError: IC._.CoreBusy,
            lastErrorDetail: 0
          } : null === ZC ? null : (0, IC.Ee)(ZC);
        var QC;
        null !== EC && (this.lastHeader = EC);
        const DC = null !== EC && MC !== IC.$.Fatal,
          uC = DC && null !== ZC ? ZC[IC.Eb.NetInKept] : 0,
          qC = DC && uC <= pC && uC % 4 === 0 ? uC : null;
        var dC, hC;
        null !== EC && null !== qC && MC === IC.$.Errors && (null === (dC = (hC = this.handlers).onErrors) || void 0 === dC || dC.call(hC, EC));
        const TC = null === qC ? LC : this.readEvents(pC);
        if (kC.consume(pC - (null !== qC && void 0 !== qC ? qC : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== qC && void 0 !== qC ? qC : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== VC) return this.crash(fC, void 0 === PC || PC instanceof wC.b ? VC.error : PC), !1;
        if (void 0 !== PC || null === EC) return this.crashOn(fC, PC), !1;
        if (xC) return this.crash(UC, null), !1;
        const BC = this.headerView()[IC.Eb.FrameDraw];
        if (this.lastFrameKind = (0, iC.c)(nC, BC), MC === IC.$.Fatal) return this.crash(UC, null), !1;
        if (null === qC) return this.crash(WC, `the core kept ${uC} of ${pC} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const CC = this.frameEvents,
            FC = this.headerView();
          CC.ptr = FC[IC.Eb.EventsPtr], CC.len = FC[IC.Eb.EventsLen], CC.net = TC, CC.kind = this.lastFrameKind;
          try {
            this.eventWalker(CC)
          } catch (lC) {
            return this.crashOn(OC, lC), !1
          }
          return this.handEnvEvents()
        }
        for (const IC of TC) {
          if (this.stopped) return !1;
          try {
            var XC, mC;
            null === (XC = (mC = this.handlers).onNetEvent) || void 0 === XC || XC.call(mC, IC)
          } catch (lC) {
            return this.crashOn(bC, lC), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const cC of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var CC, FC;
            null === (CC = (FC = this.handlers).onReconnectGrace) || void 0 === CC || CC.call(FC, cC)
          } catch (wC) {
            return this.crashOn(bC, wC), !1
          }
        }
        for (const cC of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var zC, IC;
            null === (zC = (IC = this.handlers).onEnvEvent) || void 0 === zC || zC.call(IC, cC)
          } catch (wC) {
            return this.crashOn(xC, wC), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(CC) {
        this.eventWalker = CC
      }
      get afterWalkMs() {
        var CC;
        return null !== (CC = this.frameEvents.afterWalkMs) && void 0 !== CC ? CC : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: CC
        } = this.rings;
        try {
          const FC = this.unsentUiPrefs;
          FC && CC.writeRecord(IC.Mb.UiPrefs, 0, FC.nametagCutDistance, 0, (0, IC.Ie)(FC)) && (this.unsentUiPrefs = null);
          const zC = this.unsentEnvPrefs;
          zC && CC.writeRecord(IC.Mb.EnvPrefs, (0, IC.oe)(zC), zC.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const wC = this.unsentLookPrefs;
          wC && CC.writeRecord(IC.Mb.Sensitivity, 0, wC.mouse, wC.touch, (0, NC.m)(wC.fovPercent)) && (this.unsentLookPrefs = null);
          let cC = 0;
          for (const {
              aux: IC,
              payload: gC
            }
            of this.unsentOptions) {
            if (!CC.writeOptions(IC, gC)) {
              if (CC.cursor > 0) break;
              this.optionsDropped++
            }
            cC++
          }
          cC > 0 && this.unsentOptions.splice(0, cC)
        } catch (FC) {
          return this.crash(PC, FC), !1
        }
        return !0
      }
      setHoldDraws(CC) {
        this.drawsHeld = CC
      }
      setUiPrefs(CC) {
        this.unsentUiPrefs = {
          ...CC
        }
      }
      setEnvPrefs(CC) {
        this.unsentEnvPrefs = {
          ...CC
        }
      }
      setLookPrefs(CC) {
        this.unsentLookPrefs = {
          ...CC
        }
      }
      queueOptions(CC, FC) {
        return !this.isStopped && (FC.byteLength > IC.Ac.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: CC,
          payload: FC
        }), !0))
      }
      setChunkCap(CC) {
        return this.callCore("setChunkCap", null, (FC => FC.GCC(CC)))
      }
      shedMemory(CC) {
        const FC = this.callCore("shedMemory", null, (FC => FC.WCC(CC)));
        return 0 === FC ? null : FC
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (CC => {
          CC.B_()
        }))
      }
      addDistanceInUse() {
        const CC = this.callCore("addDistanceInUse", null, (CC => CC.aY()));
        return 0 === CC ? null : CC
      }
      setChunkAddDistance(CC, FC) {
        return this.callCore("setChunkAddDistance", !1, (zC => zC.kCC(CC, FC)))
      }
      setGameHost(CC) {
        return this.callCore("setGameHost", !1, (FC => (FC.I3(CC), this.gameHost = CC, !0)))
      }
      setAntiCheatProbes(CC) {
        return this.callCore("setAntiCheatProbes", !1, (FC => FC.cCC(CC)))
      }
      setAmbientOcclusion(CC) {
        this.callCore("setAmbientOcclusion", void 0, (FC => {
          FC.wCC(CC)
        }))
      }
      setPoseLod(CC) {
        this.callCore("setPoseLod", void 0, (FC => {
          FC.MCC(CC)
        }))
      }
      setReleaseHiddenDayNight(CC) {
        this.callCore("setReleaseHiddenDayNight", void 0, (FC => {
          FC.Tm(CC)
        }))
      }
      setAmbient(CC) {
        this.callCore("setAmbient", void 0, (FC => {
          FC.hN(CC)
        }))
      }
      setDebugLog(CC, FC) {
        this.callCore(lC, void 0, (zC => {
          zC.qN(CC, FC)
        }))
      }
      takeDebugLog(CC) {
        return this.callCore(lC, [], (FC => FC.dN(CC)))
      }
      setTextureLayers(CC) {
        return this.callCore("setTextureLayers", !1, (FC => FC.SCC(CC)))
      }
      setBlockColours(CC) {
        let {
          blocks: FC,
          counts: zC,
          values: IC
        } = CC;
        return this.callCore("setBlockColours", !1, (CC => CC.lX(FC, zC, IC)))
      }
      terrainTextureNames() {
        return this.callCore(eC, [], (CC => CC.ZCC()))
      }
      setTerrainTextures(CC, FC, zC, IC) {
        return this.callCore(eC, !1, (wC => wC.UCC(CC, zC, FC, IC)))
      }
      setShaderPack(CC, FC, zC, IC, wC, cC) {
        return this.callCore(sC, !1, (gC => {
          var yC, kC;
          return null !== (yC = null === (kC = gC.tCC) || void 0 === kC ? void 0 : kC.call(gC, CC, FC, zC, IC, wC, cC)) && void 0 !== yC && yC
        }))
      }
      setShaderPackPreset(CC, FC) {
        return this.callCore(sC, !1, (zC => {
          var IC, wC;
          return null !== (IC = null === (wC = zC.nZ) || void 0 === wC ? void 0 : wC.call(zC, CC, FC)) && void 0 !== IC && IC
        }))
      }
      setShaderPackSeconds(CC) {
        return this.callCore(sC, !1, (FC => !!FC.JCC && (FC.JCC(CC), !0)))
      }
      warmBeforeJoin(CC, FC, zC) {
        (0, pC.e)(FC, performance.now()), this.joinAwaited = FC !== nC.d.Joined, FC !== nC.d.Joined && ((0, vC.p)(this.webGpu), (0, vC.c)(this.webGpu)) || this.callCore(KC, void 0, (IC => {
          var wC;
          null === (wC = IC.Y1) || void 0 === wC || wC.call(IC, CC, FC, zC)
        }))
      }
      noteFirstView() {
        this.firstViewShown = !0
      }
      get joinWarming() {
        return this.joinAwaited && !this.firstViewShown
      }
      firstViewTerrainCodes() {
        return this.callCore(KC, null, (CC => {
          var FC, zC;
          return null !== (FC = null === (zC = CC.K8) || void 0 === zC ? void 0 : zC.call(CC)) && void 0 !== FC ? FC : null
        }))
      }
      takeJoinWarmCounts() {
        return this.callCore(KC, new Uint32Array, (CC => {
          var FC, zC;
          return null !== (FC = null === (zC = CC.hU) || void 0 === zC ? void 0 : zC.call(CC)) && void 0 !== FC ? FC : new Uint32Array
        }))
      }
      takeHeldRows() {
        return this.callCore(SC, [], (CC => {
          var FC, zC;
          return null !== (FC = null === (zC = CC.HCC) || void 0 === zC ? void 0 : zC.call(CC)) && void 0 !== FC ? FC : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(jC, null, (CC => {
          var FC, zC;
          return null !== (FC = null === (zC = CC.VCC) || void 0 === zC ? void 0 : zC.call(CC)) && void 0 !== FC ? FC : null
        }))
      }
      setSunShadowTexture(CC, FC, zC, IC, wC) {
        this.callCore(jC, void 0, (cC => {
          var gC;
          null === (gC = cC.fCC) || void 0 === gC || gC.call(cC, CC, FC, zC, IC, wC)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(jC, [], (CC => {
          var FC, zC;
          return null !== (FC = null === (zC = CC.RCC) || void 0 === zC ? void 0 : zC.call(CC)) && void 0 !== FC ? FC : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(jC, null, (CC => {
          var FC, zC;
          return null !== (FC = null === (zC = CC.aCC) || void 0 === zC ? void 0 : zC.call(CC)) && void 0 !== FC ? FC : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(SC, null, (CC => {
          var FC, zC;
          return null !== (FC = null === (zC = CC.PCC) || void 0 === zC ? void 0 : zC.call(CC)) && void 0 !== FC ? FC : null
        }))
      }
      callCore(CC, FC, zC) {
        if (this.stopped) return FC;
        try {
          return zC(this.core)
        } catch (IC) {
          return this.crash(CC, IC), FC
        }
      }
      readEvents(CC) {
        this.netOffsets.length = 0;
        const FC = this.headerView(),
          zC = FC[IC.Eb.EventsPtr],
          wC = FC[IC.Eb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === wC) return LC;
        const cC = [],
          gC = this.memory().buffer;
        if (zC % 4 !== 0 || zC + wC > gC.byteLength) return this.crash(mC, `events of ${wC} bytes at ${zC} outside ${gC.byteLength} bytes of memory`), LC;
        const yC = new DataView(gC, zC, wC),
          kC = this.rings.net,
          GC = (FC, zC) => FC + zC <= CC ? kC.copyWritten(FC, zC) : null;
        let vC = 0;
        for (; vC < wC;) {
          const CC = vC + IC.lb,
            FC = CC <= wC ? yC.getUint32(vC, !0) : -1,
            kC = FC >>> 16;
          if (FC < 0 || kC > wC - CC) return this.crash(mC, `event record at ${vC} overruns its ${wC} bytes`), LC;
          const OC = 65535 & FC,
            bC = FC => yC.getUint32(CC + 4 * FC, !0);
          if (OC === IC.ob.RawMessage) {
            const CC = kC >= IC.Zc.BYTES ? 65535 & bC(1) : -1,
              FC = CC === IC.Zc.STRING_TYPE,
              zC = kC === (FC ? IC.Zc.STRING_TYPE_BYTES : IC.Zc.BYTES) ? GC(bC(2), bC(3)) : null,
              wC = FC && zC ? GC(bC(4), bC(5)) : null;
            if (!zC || FC && !wC) return this.crash(mC, `RawMessage at ${vC} of ${kC} bytes names bytes outside net-in`), LC;
            this.netOffsets.push(vC), cC.push({
              type: "message",
              conn: bC(0),
              ty: CC,
              payloadKind: bC(1) >>> 16,
              payload: zC,
              stringType: wC ? YC.decode(wC) : null
            })
          } else if (OC === IC.ob.CoreErrors) {
            var pC, nC;
            const CC = kC >= 4 ? bC(0) : -1;
            if (CC < 0 || CC > IC.W.PAIRS_MAX || kC !== 4 * (IC.W.FIXED_WORDS + IC.W.PAIR_WORDS * CC)) return this.crash(mC, `CoreErrors at ${vC} of ${kC} bytes`), LC;
            const FC = [];
            for (let zC = 0; zC < CC; zC++) FC.push({
              code: bC(1 + 2 * zC),
              detail: bC(2 + 2 * zC)
            });
            null === (pC = (nC = this.handlers).onCoreErrors) || void 0 === pC || pC.call(nC, FC, bC(1 + 2 * CC))
          } else if (OC === IC.ob.RenderReload) {
            var MC, NC;
            if (kC !== IC.ed.BYTES) return this.crash(mC, `RenderReload at ${vC} of ${kC} bytes`), LC;
            null === (MC = (NC = this.handlers).onRenderReload) || void 0 === MC || MC.call(NC, bC(0), bC(1), bC(2))
          } else if (OC === IC.ob.JoinPreloadEnded) {
            var iC, tC;
            if (kC !== IC.Pb.BYTES) return this.crash(mC, `JoinPreloadEnded at ${vC} of ${kC} bytes`), LC;
            null === (iC = (tC = this.handlers).onJoinPreloadEnded) || void 0 === iC || iC.call(tC, {
              chunks: bC(IC.Pb.CHUNKS),
              bytes: bC(IC.Pb.BYTES_HELD),
              asked: bC(IC.Pb.ASKED),
              replaced: bC(IC.Pb.REPLACED),
              dropped: bC(IC.Pb.DROPPED)
            })
          } else if (OC === IC.ob.Images) {
            var JC, fC;
            null === (JC = (fC = this.handlers).onImages) || void 0 === JC || JC.call(fC, new Uint8Array(gC.slice(zC + CC, zC + CC + kC)))
          } else if (OC === IC.ob.ModelRequests)
            for (let zC = 0; zC < kC >>> 2; zC++) {
              var UC, SC;
              null === (UC = (SC = this.handlers).onModelRequest) || void 0 === UC || UC.call(SC, bC(zC))
            } else if (OC === IC.ob.ModelTaken) {
              var PC, WC;
              if (kC < 4) return this.crash(mC, `ModelTaken at ${vC} of ${kC} bytes`), LC;
              const CC = new Uint32Array((kC >>> 2) - 1);
              for (let FC = 0; FC < CC.length; FC++) CC[FC] = bC(1 + FC);
              null === (PC = (WC = this.handlers).onModelTaken) || void 0 === PC || PC.call(WC, bC(0), CC)
            } else if (OC === IC.ob.TerrainTexturesWanted) {
            var VC, aC;
            if (0 !== kC) return this.crash(mC, `TerrainTexturesWanted at ${vC} of ${kC} bytes`), LC;
            null === (VC = (aC = this.handlers).onTerrainTexturesWanted) || void 0 === VC || VC.call(aC)
          } else if (OC === IC.ob.KeepAliveDue) {
            var HC, RC;
            if (kC > IC.Rb) return this.crash(mC, `KeepAliveDue at ${vC} of ${kC} bytes`), LC;
            null === (HC = (RC = this.handlers).onKeepAlive) || void 0 === HC || HC.call(RC, new Uint8Array(gC, zC + CC, kC).slice())
          } else if (OC === IC.ob.ConnectionState) {
            if (kC !== IC.M) return this.crash(mC, `ConnectionState at ${vC} of ${kC} bytes`), LC;
            this.netOffsets.push(vC), cC.push({
              type: "connection",
              conn: bC(0),
              phase: bC(1),
              code: 0 | bC(2)
            })
          } else if (OC === IC.ob.EnvLighting || OC === IC.ob.SkyImages) {
            if (kC !== (OC === IC.ob.EnvLighting ? IC.hb : IC.Bd)) return this.crash(mC, `event ${OC} at ${vC} of ${kC} bytes`), LC;
            this.envEvents.push({
              kind: OC,
              payload: new Uint8Array(gC.slice(zC + CC, zC + CC + kC))
            })
          } else if (OC === IC.ob.ReconnectGrace) {
            if (kC !== IC.Kc) return this.crash(mC, `ReconnectGrace at ${vC} of ${kC} bytes`), LC;
            const CC = bC(2);
            this.graceEvents.push({
              conn: bC(0),
              graceMs: bC(1),
              sessionBased: 0 !== (CC & IC._c.SessionBased),
              replayOffer: 0 !== (CC & IC._c.ReplayOffer)
            })
          }
          vC = CC + (0, IC.Ae)(kC)
        }
        return cC
      }
      takeSends(CC) {
        this.atSendsStop = !0;
        try {
          CC()
        } catch (FC) {
          this.crashOn(QC, FC)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(CC) {
        this.forEachOut(aC, "net-out", IC.Eb.NetOutPtr, IC.Eb.NetOutLen, IC.sc, 0, ((FC, zC, wC, cC) => {
          const gC = (0, IC.ue)(zC);
          gC === IC.wc.Frame ? CC((0, IC.se)(zC), wC) : this.crash(aC, `net-out record at ${cC} is kind ${gC}, not a frame`)
        }))
      }
      forEachWorkerOut(CC) {
        this.forEachOut(HC, "worker-out", IC.Eb.WorkerOutPtr, IC.Eb.WorkerOutLen, IC.Vd, 4, ((FC, zC, wC, cC) => {
          const gC = 255 & FC,
            yC = gC === IC.ee.Init ? this.initOf(wC, cC) : wC;
          null !== yC && CC(gC, FC >>> 8 & 16777215, yC)
        }))
      }
      initOf(CC, FC) {
        const zC = this.memory().buffer;
        if (CC.byteLength !== IC.Hb) return this.crash(HC, `worker-out Init record at ${FC} is ${CC.byteLength} bytes, not a view`), null;
        const wC = new DataView(CC.buffer, CC.byteOffset, IC.Hb),
          cC = wC.getUint32(0, !0),
          gC = wC.getUint32(4, !0);
        return cC + gC > zC.byteLength ? (this.crash(HC, `worker-out Init record at ${FC} names ${gC} bytes at ${cC} outside ${zC.byteLength} bytes of memory`), null) : new Uint8Array(zC, cC, gC)
      }
      forEachOut(CC, FC, zC, wC, cC, gC, yC) {
        if (!this.headerReadable()) return;
        const kC = this.headerView(),
          GC = kC[zC],
          vC = kC[wC];
        if (0 === vC) return;
        const pC = this.memory().buffer;
        if (GC % 4 !== 0 || GC + vC > pC.byteLength) return void this.crash(CC, `${FC} of ${vC} bytes at ${GC} outside ${pC.byteLength} bytes of memory`);
        const nC = new DataView(pC, GC, vC);
        let MC = 0;
        for (; MC < vC;) {
          const zC = MC + cC,
            wC = zC <= vC ? nC.getUint32(MC + gC, !0) : -1;
          if (wC < 0 || wC > vC - zC) return void this.crash(CC, `${FC} record at ${MC} overruns its ${vC} bytes`);
          if (yC(nC.getUint32(MC, !0), nC.getUint32(MC + 4, !0), new Uint8Array(pC, GC + zC, wC), MC), this.stopped) return;
          MC = zC + (0, IC.Ae)(wC)
        }
      }
      forEachEvent(CC) {
        if (this.stopped || null === this.lastHeader) return;
        const FC = this.headerView(),
          zC = FC[IC.Eb.EventsPtr],
          wC = FC[IC.Eb.EventsLen];
        if (0 === wC) return;
        const cC = this.memory().buffer;
        if (zC % 4 !== 0 || zC + wC > cC.byteLength) return void this.crash(mC, `events of ${wC} bytes at ${zC} outside ${cC.byteLength} bytes of memory`);
        const gC = new DataView(cC, zC, wC);
        let yC = 0;
        for (; yC < wC;) {
          const FC = yC + IC.lb,
            zC = FC <= wC ? gC.getUint32(yC, !0) : -1,
            cC = zC >>> 16;
          if (zC < 0 || cC > wC - FC) return void this.crash(mC, `event record at ${yC} overruns its ${wC} bytes`);
          CC(65535 & zC, gC, FC, cC), yC = FC + (0, IC.Ae)(cC)
        }
      }
      crashOn(CC, FC) {
        FC instanceof wC.b ? this.crash(mC, FC.message) : this.crash(CC, FC)
      }
      retire() {
        this.stopped = !0
      }
      crash(CC, FC) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: CC,
          error: FC,
          header: this.lastHeader
        }))
      }
      headerWord(CC) {
        return this.headerReadable() ? this.headerView()[CC] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(CC) {
        const FC = this.loadCountWords();
        return null !== FC && (CC.chunksReceived = FC[IC._b.ChunksReceived], CC.chunksCancelled = this.headerView()[IC.Eb.ChunksCancelled], CC.chunksStored = FC[IC._b.ChunksStored], CC.jobsSent = FC[IC._b.JobsSent], CC.jobsDone = FC[IC._b.JobsDone], CC.jobsInFlight = FC[IC._b.JobsInFlight], CC.workersLive = FC[IC._b.WorkersLive], CC.workersRetired = FC[IC._b.WorkersRetired], !0)
      }
      readWorldgenCounts(CC) {
        const FC = this.loadCountWords();
        return null !== FC && (CC.results = FC[IC._b.WorldgenResults], CC.workerMs = FC[IC._b.WorldgenWorkerMs], CC.Kp = FC[IC._b.WorldgenKept], CC.replaced = FC[IC._b.WorldgenReplaced], !0)
      }
      readFillCounts(CC) {
        const FC = this.loadCountWords();
        return null !== FC && (CC.chunksWanted = FC[IC._b.ChunksWanted], CC.jobsOpen = FC[IC._b.JobsInFlight] + FC[IC._b.JobsQueued], CC.jobsDone = FC[IC._b.JobsDone], !0)
      }
      readFirstViewChunks() {
        const CC = this.loadCountWords();
        return null === CC ? null : {
          received: CC[IC._b.ChunksReceived],
          EF: this.headerView()[IC.Eb.ChunksCancelled],
          stored: CC[IC._b.ChunksStored],
          generated: CC[IC._b.WorldgenResults],
          requestsWaiting: CC[IC._b.RequestsWaiting],
          oldestRequestMs: CC[IC._b.OldestRequestMs]
        }
      }
      readViewQueuedPrograms() {
        var CC, FC;
        const zC = null !== (CC = null === (FC = this.loadCountWords()) || void 0 === FC ? void 0 : FC[IC._b.ViewQueuedPrograms]) && void 0 !== CC ? CC : 0;
        return 0 === zC ? null : zC - 1
      }
      readFirstViewWait(CC, FC) {
        const zC = this.loadCountWords();
        return null === zC ? null : [zC[IC._b.FirstViewLinkMs], zC[IC._b.FirstViewTerrainMs], zC[IC._b.FirstViewHeldMs], zC[IC._b.FirstViewOtherMs], zC[IC._b.FirstViewGaps], zC[IC._b.FirstViewGapMs], CC, FC]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const CC = this.core.uN();
        if (0 === CC) return null;
        const FC = this.memory().buffer;
        return FC !== this.loadCountsBuffer && (this.loadCountsBuffer = FC, this.loadCounts = new Uint32Array(FC, CC, IC.Sb)), this.loadCounts
      }
      headerView() {
        const CC = this.memory().buffer;
        return CC !== this.headerBuffer && (this.headerBuffer = CC, this.header = new Uint32Array(CC, this.core.k_(), IC.Cb)), this.header
      }
    }
  },
  42617: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => vC,
      h: () => pC
    });
    var IC = zC(1701),
      wC = zC(6647),
      cC = zC(42622);
    const gC = ["warm_cut", "warm_compiling", "warm_done", "warm_uncounted"];
    let yC = null,
      kC = null,
      GC = !1;

    function vC(CC, FC) {
      CC !== cC.d.Joined ? (yC ??= FC, GC ||= null !== kC) : kC = FC
    }

    function pC(CC) {
      const FC = CC.webGpu ? (0, wC.l)() : null;
      if (null === FC || null === yC || null === kC) return;
      const zC = kC - yC;
      (0, IC.I)(GC ? [{
        value: "warm_rejoined",
        amount: zC
      }] : nC("early" === FC, CC.takeJoinWarmCounts(), zC))
    }

    function nC(CC, FC, zC) {
      if (!CC) return [{
        value: "warm_app",
        amount: zC
      }];
      if (0 === FC.length) return [{
        value: "warm_unstarted",
        amount: zC
      }];
      const [IC, wC, cC, yC] = FC, kC = gC[IC];
      return "warm_uncounted" === kC ? [{
        value: kC,
        amount: zC
      }] : [{
        value: kC,
        amount: zC
      }, {
        value: "warm_built",
        amount: wC
      }, {
        value: "warm_view_ready",
        amount: yC
      }, {
        value: "warm_view_left",
        amount: cC - yC
      }]
    }
  },
  42622: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC
    });
    const IC = {
      Home: 0,
      Play: 1,
      Joined: 2
    }
  },
  42625: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      h: () => cC
    });
    var IC = zC(8458);
    let wC = null;

    function cC(CC) {
      wC = {
        scanned: !1
      };
      try {
        return CC()
      } finally {
        wC = null
      }
    }

    function gC() {
      const CC = wC;
      if (null === CC) return (0, IC.e)();
      const FC = (0, IC.e)(!CC.scanned);
      return CC.scanned = !0, FC
    }
  },
  42776: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC
    });
    const IC = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  42703: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC,
      e: () => yC,
      i: () => kC,
      m: () => cC
    });
    var IC = zC(6638),
      wC = zC(6634);

    function cC(CC) {
      return null !== CC && void 0 !== CC && CC.sunShadow ? "all" : null !== CC && void 0 !== CC && CC.airShadow ? "air" : "none"
    }

    function gC(CC, FC) {
      const zC = CC.filter((CC => (0, IC.p)([CC], FC))),
        wC = CC => zC.some((FC => FC[CC]));
      return {
        sceneDepth: wC("sceneDepth"),
        sunShadow: wC("sunShadow"),
        airShadow: wC("airShadow")
      }
    }

    function yC(CC, FC) {
      if (void 0 === CC.builtIn) return gC(CC.variants, FC);
      return {
        sceneDepth: (0, wC.g)(FC) && wC.c[CC.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function kC(CC, FC) {
      return FC && vC(CC) ? `${CC}_spot` : CC
    }
    const GC = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function vC(CC) {
      return GC.test(CC)
    }

    function pC(CC) {
      if (void 0 === CC.builtIn) return "compiled";
      const FC = CC.plantless ? "builtin_plantless" : "builtin",
        zC = (0, wC.f)(CC.builtIn);
      return 0 === zC ? FC : `${FC}_levers${zC}`
    }
  },
  42282: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => cC,
      j: () => GC
    });
    var IC = zC(13);
    const wC = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function cC(CC) {
      if (CC instanceof WebAssembly.RuntimeError) return !0;
      const FC = CC instanceof Error ? CC.stack : void 0;
      return "string" === typeof FC && wC.test(FC)
    }
    const gC = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function yC(CC) {
      var FC;
      let zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(CC instanceof Error) || !gC.test(CC.message)) return {};
      if (!("detached" in zC)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, IC.R)(null === (FC = (0, IC.J)(zC, "detached")) || void 0 === FC ? void 0 : FC.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const kC = 500;

    function GC(CC) {
      let FC = "[object Object]";
      try {
        FC = String(CC)
      } catch {}
      if ("[object Object]" !== FC) return FC;
      try {
        var zC, IC;
        return null !== (zC = null === (IC = JSON.stringify(CC)) || void 0 === IC ? void 0 : IC.slice(0, kC)) && void 0 !== zC ? zC : FC
      } catch {
        return FC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);