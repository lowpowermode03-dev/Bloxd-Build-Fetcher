export const id = 296;
export const ids = [296];
export const modules = {
  41155: (EE, mE, XE) => {
    function uE(EE, mE, XE) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(EE, mE).getContext("2d", XE);
      const uE = document.createElement("canvas");
      return uE.width = EE, uE.height = mE, uE.getContext("2d", XE)
    }

    function OE(EE, mE) {
      return EE.getContext("2d", mE)
    }
    XE.d(mE, {
      d: () => OE,
      h: () => uE
    })
  },
  41400: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE
    });
    const uE = 1 << 20,
      OE = 1 << 21,
      pE = 1024,
      lE = 2048;

    function UE(EE, mE, XE) {
      const UE = EE + uE,
        DE = mE + pE,
        qE = XE + uE;
      return UE < 0 || UE >= OE || qE < 0 || qE >= OE || DE < 0 || DE >= lE ? -1 : (UE * OE + qE) * lE + DE
    }
  },
  41396: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE,
      d: () => lE,
      f: () => OE,
      g: () => pE,
      j: () => CE,
      k: () => qE,
      n: () => DE,
      p: () => UE
    });
    XE(5735);
    XE(41400);

    function uE(EE) {}

    function OE(EE) {}

    function pE(EE) {}

    function lE(EE) {}

    function UE(EE) {}

    function DE(EE, mE, XE) {}

    function qE(EE) {}

    function CE(EE) {}
  },
  41383: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => yE,
      d: () => AE,
      f: () => dE,
      i: () => iE,
      j: () => kE,
      k: () => BE,
      n: () => fE,
      p: () => TE,
      q: () => oE,
      r: () => JE,
      v: () => SE,
      w: () => vE,
      z: () => hE,
      C: () => NE,
      G: () => ZE,
      J: () => KE,
      N: () => WE
    });
    var uE = XE(7843),
      OE = XE(41392),
      pE = (XE(41396), XE(8));
    class lE {
      constructor(EE, mE) {
        this.memory = EE, this.access = mE, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new pE.l(0), this.f32 = new pE.g(0), this.u8 = new pE.c(0), this.dataView = new pE.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, pE.J)(this.memory()), this.u32 = new pE.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new pE.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new pE.c(this.buffer, this.ptr, this.capacity), this.dataView = new pE.i(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, pE.J)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(EE) {
        return !!this.fits(EE) || (this.dropped++, !1)
      }
      fits(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const XE = mE + EE;
        return XE <= this.capacity || XE <= uE.Rc && 0 !== this.access.reserve(XE) && (this.refresh(), XE <= this.capacity)
      }
      consume(EE) {
        const mE = this.cursor - EE;
        mE > 0 && EE > 0 && (this.ensureViews(), this.u8.copyWithin(0, EE, this.cursor)), this.cursor = mE > 0 ? mE : 0
      }
      writeRecord(EE, mE, XE, OE, pE) {
        if (!this.room(uE.zb)) return !1;
        const lE = this.cursor >>> 2;
        return this.u32[lE] = 65535 & EE | (65535 & mE) << 16, this.f32[lE + 1] = XE, this.f32[lE + 2] = OE, this.u32[lE + 3] = pE >>> 0, this.cursor += uE.zb, !0
      }
      writeOptions(EE, mE) {
        const XE = mE.byteLength,
          OE = uE.zb + (0, uE.Ce)(XE);
        if (!this.fits(OE)) return !1;
        const pE = this.cursor,
          lE = pE >>> 2;
        this.u32[lE] = uE.Cb.Options, this.u32[lE + 1] = XE, this.u32[lE + 2] = 0, this.u32[lE + 3] = EE >>> 0;
        const UE = pE + uE.zb;
        return this.u8.set(mE, UE), this.u8.fill(0, UE + XE, pE + OE), this.cursor += OE, !0
      }
      writeWorkerRecord(EE, mE, XE, OE, pE, lE) {
        const UE = lE.byteLength,
          DE = uE.Wd + (0, uE.Ce)(UE);
        if (UE > uE.Ud) return this.dropped++, !1;
        if (!this.room(DE)) return !1;
        const qE = this.cursor,
          CE = qE >>> 2;
        this.u32[CE] = EE >>> 0, this.u32[CE + 1] = 65535 & mE | (65535 & XE) << 16, this.u32[CE + 2] = OE >>> 0, this.u32[CE + 3] = pE >>> 0, this.u32[CE + 4] = UE;
        const IE = qE + uE.Wd;
        return this.u8.set(lE, IE), this.u8.fill(0, IE + UE, qE + DE), this.cursor += DE, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(EE, mE) {
        return this.writeNet(uE.mc.Frame, EE, mE)
      }
      writeOpen(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(uE.mc.Open, EE, DE(mE))
      }
      writeClose(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(uE.mc.Close, EE, DE(mE))
      }
      writeNet(EE, mE, XE) {
        const OE = XE.byteLength,
          pE = uE.lc + (0, uE.Ce)(OE);
        if (OE > uE.hc) return this.dropped++, !1;
        if (!this.room(pE)) return !1;
        const lE = this.cursor;
        this.u32[lE >>> 2] = OE, this.u32[1 + (lE >>> 2)] = (0, uE.Ae)(EE, mE);
        const UE = lE + uE.lc;
        return this.u8.set(XE, UE), this.u8.fill(0, UE + OE, lE + pE), this.cursor += pE, !0
      }
      zI(EE, mE, XE) {
        const OE = uE.D + (0, uE.Ce)(XE);
        if (!this.room(OE)) return -1;
        const pE = this.cursor;
        this.u32[pE >>> 2] = 65535 & EE | (65535 & mE) << 16, this.u32[1 + (pE >>> 2)] = XE;
        const lE = pE + uE.D;
        return this.u8.fill(0, lE, pE + OE), this.cursor += OE, lE
      }
      growForCmd(EE) {
        return this.fits(uE.D + (0, uE.Ce)(EE), 0)
      }
      writeCmd(EE, mE, XE) {
        const uE = this.zI(EE, mE, XE.byteLength);
        return !(uE < 0) && (this.u8.set(XE, uE), !0)
      }
      copyWritten(EE, mE) {
        return this.ensureViews(), this.u8.slice(EE, EE + mE)
      }
    }
    const UE = new pE.c(0);

    function DE(EE) {
      if (0 === EE) return UE;
      const mE = new pE.c(uE.kc);
      for (let XE = 0; XE < uE.kc; XE++) mE[XE] = EE >>> 8 * XE & 255;
      return mE
    }
    class qE {
      constructor(EE, mE) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new lE(mE, {
          ptr: () => EE.uL(),
          capacity: () => EE.XEE(),
          reserve: mE => EE.jEE(mE)
        }), this.net = new lE(mE, {
          ptr: () => EE.cEE(),
          capacity: () => EE.IEE(),
          reserve: mE => EE.zEE(mE)
        }), this.worker = new lE(mE, {
          ptr: () => EE.OmE(),
          capacity: () => EE.umE(),
          reserve: mE => EE.QEE(mE)
        }), this.cmd = new lE(mE, {
          ptr: () => EE.J3(),
          capacity: () => EE.Y_(),
          reserve: mE => EE.r_(mE)
        })
      }
      reset(EE, mE, XE) {
        this.input.consume(EE), this.worker.consume(mE), this.cmd.consume(XE)
      }
    }
    var CE = XE(5918),
      IE = XE(41095),
      cE = XE(4221),
      LE = XE(7839),
      ME = XE(41404);
    const eE = 1 << 24,
      AE = "coreFrame",
      PE = "fatalStatus",
      oE = "otherCall",
      JE = "coreRings",
      TE = "netIn",
      yE = "abi",
      bE = "netOut",
      HE = "workerOut",
      hE = "worldgenHost",
      jE = "eventWalker",
      zE = "netEvent",
      QE = "envEvent",
      SE = "sharedTables",
      iE = "inputAction",
      sE = "frameSends",
      RE = new Set([jE, zE, QE, sE, iE, SE]),
      BE = "wasmMemory",
      fE = "meshHost";

    function KE(EE, mE) {
      EE.forEachWorkerOut(((XE, OE, pE) => {
        if ((0, uE.re)(XE)) try {
          var lE;
          null === (lE = mE.worldgen) || void 0 === lE || lE.take(XE, pE)
        } catch (DE) {
          EE.crash(hE, DE)
        } else try {
          var UE;
          null === (UE = mE.mesh) || void 0 === UE || UE.take(XE, OE, pE)
        } catch (DE) {
          EE.crash(fE, DE)
        }
      }))
    }
    const gE = 1048576;

    function WE(EE, mE) {
      let XE = !1;
      const uE = () => {
        XE = !1, mE()
      };
      return () => {
        !XE && EE.cursor >= gE && (XE = !0, queueMicrotask(uE))
      }
    }
    const xE = new Set([PE, oE, hE, fE]);

    function NE(EE) {
      return RE.has(EE.site) ? EE.error instanceof WebAssembly.RuntimeError || (0, OE.i)(EE.error) : !xE.has(EE.site) && EE.error instanceof Error
    }
    const FE = "events",
      wE = [],
      GE = "debugLog",
      vE = "terrainTextures",
      nE = "setShaderPack",
      VE = "sunShadowTextures",
      YE = "joinWarm",
      kE = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      rE = new TextDecoder;

    function ZE(EE, mE) {
      const {
        site: XE,
        error: OE,
        header: pE
      } = EE, lE = pE ? (0, uE.oe)(pE.lastError) : "noFrame", UE = `CORE-${XE===PE?lE:XE}`, DE = null === OE || void 0 === OE ? "" : ` ${(0,IE.k)(OE)}`, qE = {
        site: XE,
        wasmBuild: mE.wasm,
        clientVersion: mE.client
      };
      return pE && (qE.status = String(pE.status), qE.lastError = lE, qE.lastErrorCode = String(pE.lastError), qE.lastErrorDetail = String(pE.lastErrorDetail), qE.errorCount = String(pE.errorCount), qE.frameIndex = String(pE.frameIndex), qE.tickIndex = String(pE.tickIndex)), {
        code: UE,
        message: `core ${XE}, last error ${lE};${DE}`,
        details: qE
      }
    }
    class dE {
      constructor(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = EE, this.memory = mE, this.handlers = XE, this.webGpu = uE, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: wE,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new qE(EE, mE)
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
      framePaces(EE) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.R7(EE)
        } catch (mE) {
          return this.crash(AE, mE), !1
        }
      }
      renderMid(EE) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return uE.$b.Refused;
        try {
          return this.core.DL(EE, this.rings.input.cursor)
        } catch (mE) {
          return this.crash(AE, mE), uE.$b.Refused
        }
      }
      midRefusal(EE) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.CEE) return eE;
        try {
          return this.core.CEE(EE)
        } catch (mE) {
          return this.crash(AE, mE), eE
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(EE, mE) {
        var XE;
        let pE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: lE,
          net: UE,
          worker: DE,
          cmd: qE
        } = this.rings, CE = UE.cursor, IE = mE && !this.drawsHeld;
        let cE = uE.Z.Fatal;
        const eE = lE.cursor,
          oE = DE.cursor,
          JE = qE.cursor;
        let yE, bE = null;
        const HE = this.handlers.onSends;
        try {
          const mE = (IE ? uE.pb.Draws : 0) | (pE ? uE.pb.NetAll : 0) | (HE ? uE.pb.StopForSends : 0);
          cE = (0, ME.g)((() => {
            let XE = this.core.frame(EE, eE, UE.cursor, oE, mE, JE);
            for (; XE === uE.Cd && HE;) {
              var OE;
              if (yE ??= null === (OE = this.gameHost) || void 0 === OE ? void 0 : OE.takeFault(), void 0 === yE && !this.takeSends(HE)) return uE.Z.Fatal;
              XE = this.core.bL()
            }
            return XE
          }))
        } catch (vE) {
          bE = {
            error: vE
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, yE ??= null === (XE = this.gameHost) || void 0 === XE ? void 0 : XE.takeFault();
        const hE = this.stopped || null !== bE || void 0 !== yE;
        this.rings.reset(hE ? lE.cursor : eE, hE ? DE.cursor : oE, hE ? qE.cursor : JE);
        const QE = null === bE && void 0 === yE,
          SE = QE && !this.stopped && cE === uE.Z.Fatal && 0 === this.core.mEE(),
          iE = QE && !SE ? this.headerView() : null,
          sE = SE ? {
            ...null !== (RE = this.lastHeader) && void 0 !== RE ? RE : (0, uE.Ee)(new Uint32Array(uE.ub)),
            status: uE.Z.Fatal,
            lastError: uE.W.CoreBusy,
            lastErrorDetail: 0
          } : null === iE ? null : (0, uE.Ee)(iE);
        var RE;
        null !== sE && (this.lastHeader = sE);
        const BE = null !== sE && cE !== uE.Z.Fatal,
          fE = BE && null !== iE ? iE[uE.wb.NetInKept] : 0,
          KE = BE && fE <= CE && fE % 4 === 0 ? fE : null;
        var gE, WE;
        null !== sE && null !== KE && cE === uE.Z.Errors && (null === (gE = (WE = this.handlers).onErrors) || void 0 === gE || gE.call(WE, sE));
        const xE = null === KE ? wE : this.readEvents(CE);
        if (UE.consume(CE - (null !== KE && void 0 !== KE ? KE : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== KE && void 0 !== KE ? KE : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== bE) return this.crash(AE, void 0 === yE || yE instanceof OE.c ? bE.error : yE), !1;
        if (void 0 !== yE || null === sE) return this.crashOn(AE, yE), !1;
        if (SE) return this.crash(PE, null), !1;
        const NE = this.headerView()[uE.wb.FrameDraw];
        if (this.lastFrameKind = (0, LE.f)(IE, NE), cE === uE.Z.Fatal) return this.crash(PE, null), !1;
        if (null === KE) return this.crash(TE, `the core kept ${fE} of ${CE} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const EE = this.frameEvents,
            mE = this.headerView();
          EE.ptr = mE[uE.wb.EventsPtr], EE.len = mE[uE.wb.EventsLen], EE.net = xE, EE.kind = this.lastFrameKind;
          try {
            this.eventWalker(EE)
          } catch (vE) {
            return this.crashOn(jE, vE), !1
          }
          return this.handEnvEvents()
        }
        for (const uE of xE) {
          if (this.stopped) return !1;
          try {
            var FE, GE;
            null === (FE = (GE = this.handlers).onNetEvent) || void 0 === FE || FE.call(GE, uE)
          } catch (vE) {
            return this.crashOn(zE, vE), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const pE of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var EE, mE;
            null === (EE = (mE = this.handlers).onReconnectGrace) || void 0 === EE || EE.call(mE, pE)
          } catch (OE) {
            return this.crashOn(zE, OE), !1
          }
        }
        for (const pE of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var XE, uE;
            null === (XE = (uE = this.handlers).onEnvEvent) || void 0 === XE || XE.call(uE, pE)
          } catch (OE) {
            return this.crashOn(QE, OE), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(EE) {
        this.eventWalker = EE
      }
      get afterWalkMs() {
        var EE;
        return null !== (EE = this.frameEvents.afterWalkMs) && void 0 !== EE ? EE : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: EE
        } = this.rings;
        try {
          const mE = this.unsentUiPrefs;
          mE && EE.writeRecord(uE.Cb.UiPrefs, 0, mE.nametagCutDistance, 0, (0, uE.Ie)(mE)) && (this.unsentUiPrefs = null);
          const XE = this.unsentEnvPrefs;
          XE && EE.writeRecord(uE.Cb.EnvPrefs, (0, uE.pe)(XE), XE.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const OE = this.unsentLookPrefs;
          OE && EE.writeRecord(uE.Cb.Sensitivity, 0, OE.mouse, OE.touch, (0, cE.g)(OE.fovPercent)) && (this.unsentLookPrefs = null);
          let pE = 0;
          for (const {
              aux: uE,
              payload: lE
            }
            of this.unsentOptions) {
            if (!EE.writeOptions(uE, lE)) {
              if (EE.cursor > 0) break;
              this.optionsDropped++
            }
            pE++
          }
          pE > 0 && this.unsentOptions.splice(0, pE)
        } catch (mE) {
          return this.crash(JE, mE), !1
        }
        return !0
      }
      setHoldDraws(EE) {
        this.drawsHeld = EE
      }
      setUiPrefs(EE) {
        this.unsentUiPrefs = {
          ...EE
        }
      }
      setEnvPrefs(EE) {
        this.unsentEnvPrefs = {
          ...EE
        }
      }
      setLookPrefs(EE) {
        this.unsentLookPrefs = {
          ...EE
        }
      }
      queueOptions(EE, mE) {
        return !this.isStopped && (mE.byteLength > uE.sc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: EE,
          payload: mE
        }), !0))
      }
      setChunkCap(EE) {
        return this.callCore("setChunkCap", null, (mE => mE.xEE(EE)))
      }
      shedMemory(EE) {
        const mE = this.callCore("shedMemory", null, (mE => mE.dEE(EE)));
        return 0 === mE ? null : mE
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (EE => {
          EE.JEE()
        }))
      }
      addDistanceInUse() {
        const EE = this.callCore("addDistanceInUse", null, (EE => EE.R_()));
        return 0 === EE ? null : EE
      }
      setChunkAddDistance(EE, mE) {
        return this.callCore("setChunkAddDistance", !1, (XE => XE.WEE(EE, mE)))
      }
      setGameHost(EE) {
        return this.callCore("setGameHost", !1, (mE => (mE.Y5(EE), this.gameHost = EE, !0)))
      }
      setAntiCheatProbes(EE) {
        return this.callCore("setAntiCheatProbes", !1, (mE => mE.fEE(EE)))
      }
      setAmbientOcclusion(EE) {
        this.callCore("setAmbientOcclusion", void 0, (mE => {
          mE.BEE(EE)
        }))
      }
      setPoseLod(EE) {
        this.callCore("setPoseLod", void 0, (mE => {
          mE.GEE(EE)
        }))
      }
      setReleaseHiddenDayNight(EE) {
        this.callCore("setReleaseHiddenDayNight", void 0, (mE => {
          mE.uZ(EE)
        }))
      }
      setAmbient(EE) {
        this.callCore("setAmbient", void 0, (mE => {
          mE.eL(EE)
        }))
      }
      setDebugLog(EE, mE) {
        this.callCore(GE, void 0, (XE => {
          XE.cL(EE, mE)
        }))
      }
      takeDebugLog(EE) {
        return this.callCore(GE, [], (mE => mE.LL(EE)))
      }
      setTextureLayers(EE) {
        return this.callCore("setTextureLayers", !1, (mE => mE.rEE(EE)))
      }
      setBlockColours(EE) {
        let {
          blocks: mE,
          counts: XE,
          values: uE
        } = EE;
        return this.callCore("setBlockColours", !1, (EE => EE.Xk(mE, XE, uE)))
      }
      terrainTextureNames() {
        return this.callCore(vE, [], (EE => EE.XmE()))
      }
      setTerrainTextures(EE, mE, XE, uE) {
        return this.callCore(vE, !1, (OE => OE.kEE(EE, XE, mE, uE)))
      }
      setShaderPack(EE, mE, XE, uE, OE, pE) {
        return this.callCore(nE, !1, (lE => {
          var UE, DE;
          return null !== (UE = null === (DE = lE.nEE) || void 0 === DE ? void 0 : DE.call(lE, EE, mE, XE, uE, OE, pE)) && void 0 !== UE && UE
        }))
      }
      setShaderPackPreset(EE, mE) {
        return this.callCore(nE, !1, (XE => {
          var uE, OE;
          return null !== (uE = null === (OE = XE.zN) || void 0 === OE ? void 0 : OE.call(XE, EE, mE)) && void 0 !== uE && uE
        }))
      }
      setShaderPackSeconds(EE) {
        return this.callCore(nE, !1, (mE => !!mE.VEE && (mE.VEE(EE), !0)))
      }
      warmBeforeJoin(EE, mE, XE) {
        mE !== kE.Joined && (0, CE.i)(this.webGpu) || this.callCore(YE, void 0, (uE => {
          var OE;
          null === (OE = uE.o5) || void 0 === OE || OE.call(uE, EE, mE, XE)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(YE, null, (EE => {
          var mE, XE;
          return null !== (mE = null === (XE = EE.B5) || void 0 === XE ? void 0 : XE.call(EE)) && void 0 !== mE ? mE : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(VE, null, (EE => {
          var mE, XE;
          return null !== (mE = null === (XE = EE.aEE) || void 0 === XE ? void 0 : XE.call(EE)) && void 0 !== mE ? mE : null
        }))
      }
      setSunShadowTexture(EE, mE, XE, uE, OE) {
        this.callCore(VE, void 0, (pE => {
          var lE;
          null === (lE = pE.YEE) || void 0 === lE || lE.call(pE, EE, mE, XE, uE, OE)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(VE, [], (EE => {
          var mE, XE;
          return null !== (mE = null === (XE = EE.EmE) || void 0 === XE ? void 0 : XE.call(EE)) && void 0 !== mE ? mE : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(VE, null, (EE => {
          var mE, XE;
          return null !== (mE = null === (XE = EE.tEE) || void 0 === XE ? void 0 : XE.call(EE)) && void 0 !== mE ? mE : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(oE, null, (EE => {
          var mE, XE;
          return null !== (mE = null === (XE = EE.ZEE) || void 0 === XE ? void 0 : XE.call(EE)) && void 0 !== mE ? mE : null
        }))
      }
      callCore(EE, mE, XE) {
        if (this.stopped) return mE;
        try {
          return XE(this.core)
        } catch (uE) {
          return this.crash(EE, uE), mE
        }
      }
      readEvents(EE) {
        this.netOffsets.length = 0;
        const mE = this.headerView(),
          XE = mE[uE.wb.EventsPtr],
          OE = mE[uE.wb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === OE) return wE;
        const pE = [],
          lE = this.memory().buffer;
        if (XE % 4 !== 0 || XE + OE > lE.byteLength) return this.crash(FE, `events of ${OE} bytes at ${XE} outside ${lE.byteLength} bytes of memory`), wE;
        const UE = new DataView(lE, XE, OE),
          DE = this.rings.net,
          qE = (mE, XE) => mE + XE <= EE ? DE.copyWritten(mE, XE) : null;
        let CE = 0;
        for (; CE < OE;) {
          const EE = CE + uE.db,
            mE = EE <= OE ? UE.getUint32(CE, !0) : -1,
            DE = mE >>> 16;
          if (mE < 0 || DE > OE - EE) return this.crash(FE, `event record at ${CE} overruns its ${OE} bytes`), wE;
          const QE = 65535 & mE,
            SE = mE => UE.getUint32(EE + 4 * mE, !0);
          if (QE === uE.eb.RawMessage) {
            const EE = DE >= uE.Vc.BYTES ? 65535 & SE(1) : -1,
              mE = EE === uE.Vc.STRING_TYPE,
              XE = DE === (mE ? uE.Vc.STRING_TYPE_BYTES : uE.Vc.BYTES) ? qE(SE(2), SE(3)) : null,
              OE = mE && XE ? qE(SE(4), SE(5)) : null;
            if (!XE || mE && !OE) return this.crash(FE, `RawMessage at ${CE} of ${DE} bytes names bytes outside net-in`), wE;
            this.netOffsets.push(CE), pE.push({
              type: "message",
              conn: SE(0),
              iD: EE,
              payloadKind: SE(1) >>> 16,
              payload: XE,
              stringType: OE ? rE.decode(OE) : null
            })
          } else if (QE === uE.eb.CoreErrors) {
            var IE, cE;
            const EE = DE >= 4 ? SE(0) : -1;
            if (EE < 0 || EE > uE.U.PAIRS_MAX || DE !== 4 * (uE.U.FIXED_WORDS + uE.U.PAIR_WORDS * EE)) return this.crash(FE, `CoreErrors at ${CE} of ${DE} bytes`), wE;
            const mE = [];
            for (let XE = 0; XE < EE; XE++) mE.push({
              code: SE(1 + 2 * XE),
              detail: SE(2 + 2 * XE)
            });
            null === (IE = (cE = this.handlers).onCoreErrors) || void 0 === IE || IE.call(cE, mE, SE(1 + 2 * EE))
          } else if (QE === uE.eb.RenderReload) {
            var LE, ME;
            if (DE !== uE.kd.BYTES) return this.crash(FE, `RenderReload at ${CE} of ${DE} bytes`), wE;
            null === (LE = (ME = this.handlers).onRenderReload) || void 0 === LE || LE.call(ME, SE(0), SE(1), SE(2))
          } else if (QE === uE.eb.JoinPreloadEnded) {
            var eE, AE;
            if (DE !== uE.Jb.BYTES) return this.crash(FE, `JoinPreloadEnded at ${CE} of ${DE} bytes`), wE;
            null === (eE = (AE = this.handlers).onJoinPreloadEnded) || void 0 === eE || eE.call(AE, {
              chunks: SE(uE.Jb.CHUNKS),
              bytes: SE(uE.Jb.BYTES_HELD),
              asked: SE(uE.Jb.ASKED),
              replaced: SE(uE.Jb.REPLACED),
              dropped: SE(uE.Jb.DROPPED)
            })
          } else if (QE === uE.eb.Images) {
            var PE, oE;
            null === (PE = (oE = this.handlers).onImages) || void 0 === PE || PE.call(oE, new Uint8Array(lE.slice(XE + EE, XE + EE + DE)))
          } else if (QE === uE.eb.ModelRequests)
            for (let XE = 0; XE < DE >>> 2; XE++) {
              var JE, TE;
              null === (JE = (TE = this.handlers).onModelRequest) || void 0 === JE || JE.call(TE, SE(XE))
            } else if (QE === uE.eb.ModelTaken) {
              var yE, bE;
              if (DE < 4) return this.crash(FE, `ModelTaken at ${CE} of ${DE} bytes`), wE;
              const EE = new Uint32Array((DE >>> 2) - 1);
              for (let mE = 0; mE < EE.length; mE++) EE[mE] = SE(1 + mE);
              null === (yE = (bE = this.handlers).onModelTaken) || void 0 === yE || yE.call(bE, SE(0), EE)
            } else if (QE === uE.eb.TerrainTexturesWanted) {
            var HE, hE;
            if (0 !== DE) return this.crash(FE, `TerrainTexturesWanted at ${CE} of ${DE} bytes`), wE;
            null === (HE = (hE = this.handlers).onTerrainTexturesWanted) || void 0 === HE || HE.call(hE)
          } else if (QE === uE.eb.KeepAliveDue) {
            var jE, zE;
            if (DE > uE.Nb) return this.crash(FE, `KeepAliveDue at ${CE} of ${DE} bytes`), wE;
            null === (jE = (zE = this.handlers).onKeepAlive) || void 0 === jE || jE.call(zE, new Uint8Array(lE, XE + EE, DE).slice())
          } else if (QE === uE.eb.ConnectionState) {
            if (DE !== uE.G) return this.crash(FE, `ConnectionState at ${CE} of ${DE} bytes`), wE;
            this.netOffsets.push(CE), pE.push({
              type: "connection",
              conn: SE(0),
              phase: SE(1),
              code: 0 | SE(2)
            })
          } else if (QE === uE.eb.EnvLighting || QE === uE.eb.SkyImages) {
            if (DE !== (QE === uE.eb.EnvLighting ? uE.bb : uE.Gd)) return this.crash(FE, `event ${QE} at ${CE} of ${DE} bytes`), wE;
            this.envEvents.push({
              kind: QE,
              payload: new Uint8Array(lE.slice(XE + EE, XE + EE + DE))
            })
          } else if (QE === uE.eb.ReconnectGrace) {
            if (DE !== uE.Dc) return this.crash(FE, `ReconnectGrace at ${CE} of ${DE} bytes`), wE;
            const EE = SE(2);
            this.graceEvents.push({
              conn: SE(0),
              graceMs: SE(1),
              sessionBased: 0 !== (EE & uE.Zc.SessionBased),
              replayOffer: 0 !== (EE & uE.Zc.ReplayOffer)
            })
          }
          CE = EE + (0, uE.Ce)(DE)
        }
        return pE
      }
      takeSends(EE) {
        this.atSendsStop = !0;
        try {
          EE()
        } catch (mE) {
          this.crashOn(sE, mE)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(EE) {
        this.forEachOut(bE, "net-out", uE.wb.NetOutPtr, uE.wb.NetOutLen, uE.lc, 0, ((mE, XE, OE, pE) => {
          const lE = (0, uE.ye)(XE);
          lE === uE.mc.Frame ? EE((0, uE.ve)(XE), OE) : this.crash(bE, `net-out record at ${pE} is kind ${lE}, not a frame`)
        }))
      }
      forEachWorkerOut(EE) {
        this.forEachOut(HE, "worker-out", uE.wb.WorkerOutPtr, uE.wb.WorkerOutLen, uE.Td, 4, ((mE, XE, OE, pE) => {
          const lE = 255 & mE,
            UE = lE === uE.fe.Init ? this.initOf(OE, pE) : OE;
          null !== UE && EE(lE, mE >>> 8 & 16777215, UE)
        }))
      }
      initOf(EE, mE) {
        const XE = this.memory().buffer;
        if (EE.byteLength !== uE.xb) return this.crash(HE, `worker-out Init record at ${mE} is ${EE.byteLength} bytes, not a view`), null;
        const OE = new DataView(EE.buffer, EE.byteOffset, uE.xb),
          pE = OE.getUint32(0, !0),
          lE = OE.getUint32(4, !0);
        return pE + lE > XE.byteLength ? (this.crash(HE, `worker-out Init record at ${mE} names ${lE} bytes at ${pE} outside ${XE.byteLength} bytes of memory`), null) : new Uint8Array(XE, pE, lE)
      }
      forEachOut(EE, mE, XE, OE, pE, lE, UE) {
        if (!this.headerReadable()) return;
        const DE = this.headerView(),
          qE = DE[XE],
          CE = DE[OE];
        if (0 === CE) return;
        const IE = this.memory().buffer;
        if (qE % 4 !== 0 || qE + CE > IE.byteLength) return void this.crash(EE, `${mE} of ${CE} bytes at ${qE} outside ${IE.byteLength} bytes of memory`);
        const cE = new DataView(IE, qE, CE);
        let LE = 0;
        for (; LE < CE;) {
          const XE = LE + pE,
            OE = XE <= CE ? cE.getUint32(LE + lE, !0) : -1;
          if (OE < 0 || OE > CE - XE) return void this.crash(EE, `${mE} record at ${LE} overruns its ${CE} bytes`);
          if (UE(cE.getUint32(LE, !0), cE.getUint32(LE + 4, !0), new Uint8Array(IE, qE + XE, OE), LE), this.stopped) return;
          LE = XE + (0, uE.Ce)(OE)
        }
      }
      forEachEvent(EE) {
        if (this.stopped || null === this.lastHeader) return;
        const mE = this.headerView(),
          XE = mE[uE.wb.EventsPtr],
          OE = mE[uE.wb.EventsLen];
        if (0 === OE) return;
        const pE = this.memory().buffer;
        if (XE % 4 !== 0 || XE + OE > pE.byteLength) return void this.crash(FE, `events of ${OE} bytes at ${XE} outside ${pE.byteLength} bytes of memory`);
        const lE = new DataView(pE, XE, OE);
        let UE = 0;
        for (; UE < OE;) {
          const mE = UE + uE.db,
            XE = mE <= OE ? lE.getUint32(UE, !0) : -1,
            pE = XE >>> 16;
          if (XE < 0 || pE > OE - mE) return void this.crash(FE, `event record at ${UE} overruns its ${OE} bytes`);
          EE(65535 & XE, lE, mE, pE), UE = mE + (0, uE.Ce)(pE)
        }
      }
      crashOn(EE, mE) {
        mE instanceof OE.c ? this.crash(FE, mE.message) : this.crash(EE, mE)
      }
      retire() {
        this.stopped = !0
      }
      crash(EE, mE) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: EE,
          error: mE,
          header: this.lastHeader
        }))
      }
      headerWord(EE) {
        return this.headerReadable() ? this.headerView()[EE] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(EE) {
        const mE = this.loadCountWords();
        return null !== mE && (EE.chunksReceived = mE[uE.Xb.ChunksReceived], EE.chunksCancelled = this.headerView()[uE.wb.ChunksCancelled], EE.chunksStored = mE[uE.Xb.ChunksStored], EE.jobsSent = mE[uE.Xb.JobsSent], EE.jobsDone = mE[uE.Xb.JobsDone], EE.jobsInFlight = mE[uE.Xb.JobsInFlight], EE.workersLive = mE[uE.Xb.WorkersLive], EE.workersRetired = mE[uE.Xb.WorkersRetired], !0)
      }
      readWorldgenCounts(EE) {
        const mE = this.loadCountWords();
        return null !== mE && (EE.results = mE[uE.Xb.WorldgenResults], EE.workerMs = mE[uE.Xb.WorldgenWorkerMs], EE.II = mE[uE.Xb.WorldgenKept], EE.replaced = mE[uE.Xb.WorldgenReplaced], !0)
      }
      readViewQueuedPrograms() {
        var EE, mE;
        const XE = null !== (EE = null === (mE = this.loadCountWords()) || void 0 === mE ? void 0 : mE[uE.Xb.ViewQueuedPrograms]) && void 0 !== EE ? EE : 0;
        return 0 === XE ? null : XE - 1
      }
      readFirstViewWait(EE, mE) {
        const XE = this.loadCountWords();
        return null === XE ? null : [XE[uE.Xb.FirstViewLinkMs], XE[uE.Xb.FirstViewTerrainMs], XE[uE.Xb.FirstViewHeldMs], XE[uE.Xb.FirstViewOtherMs], XE[uE.Xb.FirstViewGaps], XE[uE.Xb.FirstViewGapMs], EE, mE]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const EE = this.core.qL();
        if (0 === EE) return null;
        const mE = this.memory().buffer;
        return mE !== this.loadCountsBuffer && (this.loadCountsBuffer = mE, this.loadCounts = new Uint32Array(mE, EE, uE.Qb)), this.loadCounts
      }
      headerView() {
        const EE = this.memory().buffer;
        return EE !== this.headerBuffer && (this.headerBuffer = EE, this.header = new Uint32Array(EE, this.core.mEE(), uE.ub)), this.header
      }
    }
  },
  41404: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      g: () => pE
    });
    var uE = XE(7630);
    let OE = null;

    function pE(EE) {
      OE = {
        scanned: !1
      };
      try {
        return EE()
      } finally {
        OE = null
      }
    }

    function lE() {
      const EE = OE;
      if (null === EE) return (0, uE.c)();
      const mE = (0, uE.c)(!EE.scanned);
      return EE.scanned = !0, mE
    }
  },
  41515: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE
    });
    const uE = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41450: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE,
      f: () => pE,
      j: () => lE
    });
    var uE = XE(5755),
      OE = XE(5752);

    function pE(EE, mE) {
      if (void 0 === EE.builtIn) return function(EE, mE) {
        const XE = EE.filter((EE => (0, uE.h)([EE], mE))),
          OE = EE => XE.some((mE => mE[EE]));
        return {
          sceneDepth: OE("sceneDepth"),
          sunShadow: OE("sunShadow"),
          airShadow: OE("airShadow")
        }
      }(EE.variants, mE);
      return {
        sceneDepth: (0, OE.m)(mE) && OE.c[EE.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function lE(EE, mE) {
      return mE && function(EE) {
        return UE.test(EE)
      }(EE) ? `${EE}_spot` : EE
    }
    const UE = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function DE(EE) {
      if (void 0 === EE.builtIn) return "compiled";
      const mE = EE.plantless ? "builtin_plantless" : "builtin",
        XE = (0, OE.i)(EE.builtIn);
      return 0 === XE ? mE : `${mE}_levers${XE}`
    }
  },
  41095: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      g: () => pE,
      k: () => qE
    });
    var uE = XE(8);
    const OE = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function pE(EE) {
      if (EE instanceof WebAssembly.RuntimeError) return !0;
      const mE = EE instanceof Error ? EE.stack : void 0;
      return "string" === typeof mE && OE.test(mE)
    }
    const lE = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function UE(EE) {
      var mE;
      let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(EE instanceof Error) || !lE.test(EE.message)) return {};
      if (!("detached" in XE)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, uE.U)(null === (mE = (0, uE.P)(XE, "detached")) || void 0 === mE ? void 0 : mE.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const DE = 500;

    function qE(EE) {
      let mE = "[object Object]";
      try {
        mE = String(EE)
      } catch {}
      if ("[object Object]" !== mE) return mE;
      try {
        var XE, uE;
        return null !== (XE = null === (uE = JSON.stringify(EE)) || void 0 === uE ? void 0 : uE.slice(0, DE)) && void 0 !== XE ? XE : mE
      } catch {
        return mE
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);