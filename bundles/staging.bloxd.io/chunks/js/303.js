export const id = 303;
export const ids = [303];
export const modules = {
  41517: (II, LI, eI) => {
    function AI(II, LI, eI) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(II, LI).getContext("2d", eI);
      const AI = document.createElement("canvas");
      return AI.width = II, AI.height = LI, AI.getContext("2d", eI)
    }

    function XI(II, LI) {
      return II.getContext("2d", LI)
    }
    eI.d(LI, {
      e: () => XI,
      f: () => AI
    })
  },
  41782: (II, LI, eI) => {
    eI.d(LI, {
      c: () => SI
    });
    const AI = 1 << 20,
      XI = 1 << 21,
      aI = 1024,
      KI = 2048;

    function SI(II, LI, eI) {
      const SI = II + AI,
        fI = LI + aI,
        GI = eI + AI;
      return SI < 0 || SI >= XI || GI < 0 || GI >= XI || fI < 0 || fI >= KI ? -1 : (SI * XI + GI) * KI + fI
    }
  },
  41779: (II, LI, eI) => {
    eI.d(LI, {
      c: () => AI,
      d: () => KI,
      g: () => XI,
      h: () => aI,
      l: () => uI,
      n: () => GI,
      r: () => fI,
      v: () => SI
    });
    eI(5700);
    eI(41782);

    function AI(II) {}

    function XI(II) {}

    function aI(II) {}

    function KI(II) {}

    function SI(II) {}

    function fI(II, LI, eI) {}

    function GI(II) {}

    function uI(II) {}
  },
  41769: (II, LI, eI) => {
    eI.d(LI, {
      c: () => dI,
      g: () => JI,
      i: () => bI,
      m: () => lI,
      q: () => tI,
      r: () => OI,
      s: () => MI,
      w: () => zI,
      z: () => hI,
      D: () => pI,
      H: () => FI,
      J: () => YI,
      L: () => mI,
      M: () => iI,
      P: () => PI,
      T: () => NI,
      V: () => jI
    });
    var AI = eI(7670),
      XI = eI(41772),
      aI = (eI(41779), eI(10));
    class KI {
      constructor(II, LI) {
        this.memory = II, this.access = LI, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new aI.l(0), this.f32 = new aI.g(0), this.u8 = new aI.d(0), this.dataView = new aI.k(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, aI.D)(this.memory()), this.u32 = new aI.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new aI.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new aI.d(this.buffer, this.ptr, this.capacity), this.dataView = new aI.k(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, aI.D)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(II) {
        return !!this.fits(II) || (this.dropped++, !1)
      }
      fits(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const eI = LI + II;
        return eI <= this.capacity || eI <= AI.Fc && 0 !== this.access.reserve(eI) && (this.refresh(), eI <= this.capacity)
      }
      consume(II) {
        const LI = this.cursor - II;
        LI > 0 && II > 0 && (this.ensureViews(), this.u8.copyWithin(0, II, this.cursor)), this.cursor = LI > 0 ? LI : 0
      }
      writeRecord(II, LI, eI, XI, aI) {
        if (!this.room(AI.Cb)) return !1;
        const KI = this.cursor >>> 2;
        return this.u32[KI] = 65535 & II | (65535 & LI) << 16, this.f32[KI + 1] = eI, this.f32[KI + 2] = XI, this.u32[KI + 3] = aI >>> 0, this.cursor += AI.Cb, !0
      }
      writeOptions(II, LI) {
        const eI = LI.byteLength,
          XI = AI.Cb + (0, AI.qe)(eI);
        if (!this.fits(XI)) return !1;
        const aI = this.cursor,
          KI = aI >>> 2;
        this.u32[KI] = AI.Eb.Options, this.u32[KI + 1] = eI, this.u32[KI + 2] = 0, this.u32[KI + 3] = II >>> 0;
        const SI = aI + AI.Cb;
        return this.u8.set(LI, SI), this.u8.fill(0, SI + eI, aI + XI), this.cursor += XI, !0
      }
      writeWorkerRecord(II, LI, eI, XI, aI, KI) {
        const SI = KI.byteLength,
          fI = AI.Hd + (0, AI.qe)(SI);
        if (SI > AI.Fd) return this.dropped++, !1;
        if (!this.room(fI)) return !1;
        const GI = this.cursor,
          uI = GI >>> 2;
        this.u32[uI] = II >>> 0, this.u32[uI + 1] = 65535 & LI | (65535 & eI) << 16, this.u32[uI + 2] = XI >>> 0, this.u32[uI + 3] = aI >>> 0, this.u32[uI + 4] = SI;
        const yI = GI + AI.Hd;
        return this.u8.set(KI, yI), this.u8.fill(0, yI + SI, GI + fI), this.cursor += fI, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(II, LI) {
        return this.writeNet(AI.cc.Frame, II, LI)
      }
      writeOpen(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(AI.cc.Open, II, fI(LI))
      }
      writeClose(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(AI.cc.Close, II, fI(LI))
      }
      writeNet(II, LI, eI) {
        const XI = eI.byteLength,
          aI = AI.bc + (0, AI.qe)(XI);
        if (XI > AI._b) return this.dropped++, !1;
        if (!this.room(aI)) return !1;
        const KI = this.cursor;
        this.u32[KI >>> 2] = XI, this.u32[1 + (KI >>> 2)] = (0, AI.ke)(II, LI);
        const SI = KI + AI.bc;
        return this.u8.set(eI, SI), this.u8.fill(0, SI + XI, KI + aI), this.cursor += aI, !0
      }
      iy(II, LI, eI) {
        const XI = AI.F + (0, AI.qe)(eI);
        if (!this.room(XI)) return -1;
        const aI = this.cursor;
        this.u32[aI >>> 2] = 65535 & II | (65535 & LI) << 16, this.u32[1 + (aI >>> 2)] = eI;
        const KI = aI + AI.F;
        return this.u8.fill(0, KI, aI + XI), this.cursor += XI, KI
      }
      growForCmd(II) {
        return this.fits(AI.F + (0, AI.qe)(II), 0)
      }
      writeCmd(II, LI, eI) {
        const AI = this.iy(II, LI, eI.byteLength);
        return !(AI < 0) && (this.u8.set(eI, AI), !0)
      }
      copyWritten(II, LI) {
        return this.ensureViews(), this.u8.slice(II, II + LI)
      }
    }
    const SI = new aI.d(0);

    function fI(II) {
      if (0 === II) return SI;
      const LI = new aI.d(AI.$b);
      for (let eI = 0; eI < AI.$b; eI++) LI[eI] = II >>> 8 * eI & 255;
      return LI
    }
    class GI {
      constructor(II, LI) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new KI(LI, {
          ptr: () => II.lH(),
          capacity: () => II.N7(),
          reserve: LI => II.i_(LI)
        }), this.net = new KI(LI, {
          ptr: () => II.T_(),
          capacity: () => II.y_(),
          reserve: LI => II.E_(LI)
        }), this.worker = new KI(LI, {
          ptr: () => II.CII(),
          capacity: () => II.dII(),
          reserve: LI => II.x_(LI)
        }), this.cmd = new KI(LI, {
          ptr: () => II.W8(),
          capacity: () => II.Rk(),
          reserve: LI => II.K8(LI)
        })
      }
      reset(II, LI, eI) {
        this.input.consume(II), this.worker.consume(LI), this.cmd.consume(eI)
      }
    }
    var uI = eI(5746),
      yI = eI(41447),
      TI = eI(4102),
      HI = eI(7667),
      vI = eI(41789);
    const cI = 1 << 24,
      JI = "coreFrame",
      BI = "fatalStatus",
      hI = "otherCall",
      pI = "coreRings",
      zI = "netIn",
      dI = "abi",
      CI = "netOut",
      wI = "workerOut",
      mI = "worldgenHost",
      UI = "eventWalker",
      sI = "netEvent",
      WI = "envEvent",
      FI = "sharedTables",
      lI = "inputAction",
      nI = "frameSends",
      DI = new Set([UI, sI, WI, nI, lI, FI]),
      OI = "wasmMemory",
      MI = "meshHost";

    function NI(II, LI) {
      II.forEachWorkerOut(((eI, XI, aI) => {
        if ((0, AI.be)(eI)) try {
          var KI;
          null === (KI = LI.worldgen) || void 0 === KI || KI.take(eI, aI)
        } catch (fI) {
          II.crash(mI, fI)
        } else try {
          var SI;
          null === (SI = LI.mesh) || void 0 === SI || SI.take(eI, XI, aI)
        } catch (fI) {
          II.crash(MI, fI)
        }
      }))
    }
    const ZI = 1048576;

    function jI(II, LI) {
      let eI = !1;
      const AI = () => {
        eI = !1, LI()
      };
      return () => {
        !eI && II.cursor >= ZI && (eI = !0, queueMicrotask(AI))
      }
    }
    const QI = new Set([BI, hI, mI, MI]);

    function iI(II) {
      return DI.has(II.site) ? II.error instanceof WebAssembly.RuntimeError || (0, XI.j)(II.error) : !QI.has(II.site) && II.error instanceof Error
    }
    const VI = "events",
      EI = [],
      xI = "debugLog",
      YI = "terrainTextures",
      rI = "setShaderPack",
      RI = "sunShadowTextures",
      qI = "joinWarm",
      tI = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      gI = new TextDecoder;

    function PI(II, LI) {
      const {
        site: eI,
        error: XI,
        header: aI
      } = II, KI = aI ? (0, AI.$d)(aI.lastError) : "noFrame", SI = `CORE-${eI===BI?KI:eI}`, fI = null === XI || void 0 === XI ? "" : ` ${(0,yI.f)(XI)}`, GI = {
        site: eI,
        wasmBuild: LI.wasm,
        clientVersion: LI.client
      };
      return aI && (GI.status = String(aI.status), GI.lastError = KI, GI.lastErrorCode = String(aI.lastError), GI.lastErrorDetail = String(aI.lastErrorDetail), GI.errorCount = String(aI.errorCount), GI.frameIndex = String(aI.frameIndex), GI.tickIndex = String(aI.tickIndex)), {
        code: SI,
        message: `core ${eI}, last error ${KI};${fI}`,
        details: GI
      }
    }
    class bI {
      constructor(II, LI, eI) {
        let AI = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = II, this.memory = LI, this.handlers = eI, this.webGpu = AI, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: EI,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new GI(II, LI)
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
      framePaces(II) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.O4(II)
        } catch (LI) {
          return this.crash(JI, LI), !1
        }
      }
      renderMid(II) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return AI.Ub.Refused;
        try {
          return this.core.ZH(II, this.rings.input.cursor)
        } catch (LI) {
          return this.crash(JI, LI), AI.Ub.Refused
        }
      }
      midRefusal(II) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.f_) return cI;
        try {
          return this.core.f_(II)
        } catch (LI) {
          return this.crash(JI, LI), cI
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(II, LI) {
        var eI;
        let aI = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: KI,
          net: SI,
          worker: fI,
          cmd: GI
        } = this.rings, uI = SI.cursor, yI = LI && !this.drawsHeld;
        let TI = AI.Z.Fatal;
        const cI = KI.cursor,
          hI = fI.cursor,
          pI = GI.cursor;
        let dI, CI = null;
        const wI = this.handlers.onSends;
        try {
          const LI = (yI ? AI.nb.Draws : 0) | (aI ? AI.nb.NetAll : 0) | (wI ? AI.nb.StopForSends : 0);
          TI = (0, vI.e)((() => {
            let eI = this.core.frame(II, cI, SI.cursor, hI, LI, pI);
            for (; eI === AI.hd && wI;) {
              var XI;
              if (dI ??= null === (XI = this.gameHost) || void 0 === XI ? void 0 : XI.takeFault(), void 0 === dI && !this.takeSends(wI)) return AI.Z.Fatal;
              eI = this.core.RH()
            }
            return eI
          }))
        } catch (YI) {
          CI = {
            error: YI
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, dI ??= null === (eI = this.gameHost) || void 0 === eI ? void 0 : eI.takeFault();
        const mI = this.stopped || null !== CI || void 0 !== dI;
        this.rings.reset(mI ? KI.cursor : cI, mI ? fI.cursor : hI, mI ? GI.cursor : pI);
        const WI = null === CI && void 0 === dI,
          FI = WI && !this.stopped && TI === AI.Z.Fatal && 0 === this.core.Z2(),
          lI = WI && !FI ? this.headerView() : null,
          nI = FI ? {
            ...null !== (DI = this.lastHeader) && void 0 !== DI ? DI : (0, AI.se)(new Uint32Array(AI.rb)),
            status: AI.Z.Fatal,
            lastError: AI.W.CoreBusy,
            lastErrorDetail: 0
          } : null === lI ? null : (0, AI.se)(lI);
        var DI;
        null !== nI && (this.lastHeader = nI);
        const OI = null !== nI && TI !== AI.Z.Fatal,
          MI = OI && null !== lI ? lI[AI.tb.NetInKept] : 0,
          NI = OI && MI <= uI && MI % 4 === 0 ? MI : null;
        var ZI, jI;
        null !== nI && null !== NI && TI === AI.Z.Errors && (null === (ZI = (jI = this.handlers).onErrors) || void 0 === ZI || ZI.call(jI, nI));
        const QI = null === NI ? EI : this.readEvents(uI);
        if (SI.consume(uI - (null !== NI && void 0 !== NI ? NI : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== NI && void 0 !== NI ? NI : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== CI) return this.crash(JI, void 0 === dI || dI instanceof XI.c ? CI.error : dI), !1;
        if (void 0 !== dI || null === nI) return this.crashOn(JI, dI), !1;
        if (FI) return this.crash(BI, null), !1;
        const iI = this.headerView()[AI.tb.FrameDraw];
        if (this.lastFrameKind = (0, HI.c)(yI, iI), TI === AI.Z.Fatal) return this.crash(BI, null), !1;
        if (null === NI) return this.crash(zI, `the core kept ${MI} of ${uI} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const II = this.frameEvents,
            LI = this.headerView();
          II.ptr = LI[AI.tb.EventsPtr], II.len = LI[AI.tb.EventsLen], II.net = QI, II.kind = this.lastFrameKind;
          try {
            this.eventWalker(II)
          } catch (YI) {
            return this.crashOn(UI, YI), !1
          }
          return this.handEnvEvents()
        }
        for (const AI of QI) {
          if (this.stopped) return !1;
          try {
            var VI, xI;
            null === (VI = (xI = this.handlers).onNetEvent) || void 0 === VI || VI.call(xI, AI)
          } catch (YI) {
            return this.crashOn(sI, YI), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const aI of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var II, LI;
            null === (II = (LI = this.handlers).onReconnectGrace) || void 0 === II || II.call(LI, aI)
          } catch (XI) {
            return this.crashOn(sI, XI), !1
          }
        }
        for (const aI of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var eI, AI;
            null === (eI = (AI = this.handlers).onEnvEvent) || void 0 === eI || eI.call(AI, aI)
          } catch (XI) {
            return this.crashOn(WI, XI), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(II) {
        this.eventWalker = II
      }
      get afterWalkMs() {
        var II;
        return null !== (II = this.frameEvents.afterWalkMs) && void 0 !== II ? II : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: II
        } = this.rings;
        try {
          const LI = this.unsentUiPrefs;
          LI && II.writeRecord(AI.Eb.UiPrefs, 0, LI.nametagCutDistance, 0, (0, AI.ve)(LI)) && (this.unsentUiPrefs = null);
          const eI = this.unsentEnvPrefs;
          eI && II.writeRecord(AI.Eb.EnvPrefs, (0, AI.ae)(eI), eI.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const XI = this.unsentLookPrefs;
          XI && II.writeRecord(AI.Eb.Sensitivity, 0, XI.mouse, XI.touch, (0, TI.d)(XI.fovPercent)) && (this.unsentLookPrefs = null);
          let aI = 0;
          for (const {
              aux: AI,
              payload: KI
            }
            of this.unsentOptions) {
            if (!II.writeOptions(AI, KI)) {
              if (II.cursor > 0) break;
              this.optionsDropped++
            }
            aI++
          }
          aI > 0 && this.unsentOptions.splice(0, aI)
        } catch (LI) {
          return this.crash(pI, LI), !1
        }
        return !0
      }
      setHoldDraws(II) {
        this.drawsHeld = II
      }
      setUiPrefs(II) {
        this.unsentUiPrefs = {
          ...II
        }
      }
      setEnvPrefs(II) {
        this.unsentEnvPrefs = {
          ...II
        }
      }
      setLookPrefs(II) {
        this.unsentLookPrefs = {
          ...II
        }
      }
      queueOptions(II, LI) {
        return !this.isStopped && (LI.byteLength > AI.gc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: II,
          payload: LI
        }), !0))
      }
      setChunkCap(II) {
        return this.callCore("setChunkCap", null, (LI => LI.eII(II)))
      }
      shedMemory(II) {
        const LI = this.callCore("shedMemory", null, (LI => LI.cII(II)));
        return 0 === LI ? null : LI
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (II => {
          II.F_()
        }))
      }
      addDistanceInUse() {
        const II = this.callCore("addDistanceInUse", null, (II => II.Lk()));
        return 0 === II ? null : II
      }
      setChunkAddDistance(II, LI) {
        return this.callCore("setChunkAddDistance", !1, (eI => eI.LII(II, LI)))
      }
      setGameHost(II) {
        return this.callCore("setGameHost", !1, (LI => (LI.W4(II), this.gameHost = II, !0)))
      }
      setAntiCheatProbes(II) {
        return this.callCore("setAntiCheatProbes", !1, (LI => LI.P_(II)))
      }
      setAmbientOcclusion(II) {
        this.callCore("setAmbientOcclusion", void 0, (LI => {
          LI.q_(II)
        }))
      }
      setPoseLod(II) {
        this.callCore("setPoseLod", void 0, (LI => {
          LI.KII(II)
        }))
      }
      setReleaseHiddenDayNight(II) {
        this.callCore("setReleaseHiddenDayNight", void 0, (LI => {
          LI.VY(II)
        }))
      }
      setAmbient(II) {
        this.callCore("setAmbient", void 0, (LI => {
          LI.VH(II)
        }))
      }
      setDebugLog(II, LI) {
        this.callCore(xI, void 0, (eI => {
          eI.QH(II, LI)
        }))
      }
      takeDebugLog(II) {
        return this.callCore(xI, [], (LI => LI.iH(II)))
      }
      setTextureLayers(II) {
        return this.callCore("setTextureLayers", !1, (LI => LI.HII(II)))
      }
      setBlockColours(II) {
        let {
          blocks: LI,
          counts: eI,
          values: AI
        } = II;
        return this.callCore("setBlockColours", !1, (II => II.TY(LI, eI, AI)))
      }
      terrainTextureNames() {
        return this.callCore(YI, [], (II => II.zII()))
      }
      setTerrainTextures(II, LI, eI, AI) {
        return this.callCore(YI, !1, (XI => XI.TII(II, eI, LI, AI)))
      }
      setShaderPack(II, LI, eI, AI, XI, aI) {
        return this.callCore(rI, !1, (KI => {
          var SI, fI;
          return null !== (SI = null === (fI = KI.GII) || void 0 === fI ? void 0 : fI.call(KI, II, LI, eI, AI, XI, aI)) && void 0 !== SI && SI
        }))
      }
      setShaderPackPreset(II, LI) {
        return this.callCore(rI, !1, (eI => {
          var AI, XI;
          return null !== (AI = null === (XI = eI.cD) || void 0 === XI ? void 0 : XI.call(eI, II, LI)) && void 0 !== AI && AI
        }))
      }
      setShaderPackSeconds(II) {
        return this.callCore(rI, !1, (LI => !!LI.uII && (LI.uII(II), !0)))
      }
      warmBeforeJoin(II, LI, eI) {
        LI !== tI.Joined && (0, uI.d)(this.webGpu) || this.callCore(qI, void 0, (AI => {
          var XI;
          null === (XI = AI.K4) || void 0 === XI || XI.call(AI, II, LI, eI)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(qI, null, (II => {
          var LI, eI;
          return null !== (LI = null === (eI = II.f4) || void 0 === eI ? void 0 : eI.call(II)) && void 0 !== LI ? LI : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(RI, null, (II => {
          var LI, eI;
          return null !== (LI = null === (eI = II.JII) || void 0 === eI ? void 0 : eI.call(II)) && void 0 !== LI ? LI : null
        }))
      }
      setSunShadowTexture(II, LI, eI, AI, XI) {
        this.callCore(RI, void 0, (aI => {
          var KI;
          null === (KI = aI.yII) || void 0 === KI || KI.call(aI, II, LI, eI, AI, XI)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(RI, [], (II => {
          var LI, eI;
          return null !== (LI = null === (eI = II.hII) || void 0 === eI ? void 0 : eI.call(II)) && void 0 !== LI ? LI : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(RI, null, (II => {
          var LI, eI;
          return null !== (LI = null === (eI = II.BII) || void 0 === eI ? void 0 : eI.call(II)) && void 0 !== LI ? LI : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(hI, null, (II => {
          var LI, eI;
          return null !== (LI = null === (eI = II.vII) || void 0 === eI ? void 0 : eI.call(II)) && void 0 !== LI ? LI : null
        }))
      }
      callCore(II, LI, eI) {
        if (this.stopped) return LI;
        try {
          return eI(this.core)
        } catch (AI) {
          return this.crash(II, AI), LI
        }
      }
      readEvents(II) {
        this.netOffsets.length = 0;
        const LI = this.headerView(),
          eI = LI[AI.tb.EventsPtr],
          XI = LI[AI.tb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === XI) return EI;
        const aI = [],
          KI = this.memory().buffer;
        if (eI % 4 !== 0 || eI + XI > KI.byteLength) return this.crash(VI, `events of ${XI} bytes at ${eI} outside ${KI.byteLength} bytes of memory`), EI;
        const SI = new DataView(KI, eI, XI),
          fI = this.rings.net,
          GI = (LI, eI) => LI + eI <= II ? fI.copyWritten(LI, eI) : null;
        let uI = 0;
        for (; uI < XI;) {
          const II = uI + AI.db,
            LI = II <= XI ? SI.getUint32(uI, !0) : -1,
            fI = LI >>> 16;
          if (LI < 0 || fI > XI - II) return this.crash(VI, `event record at ${uI} overruns its ${XI} bytes`), EI;
          const WI = 65535 & LI,
            FI = LI => SI.getUint32(II + 4 * LI, !0);
          if (WI === AI.gb.RawMessage) {
            const II = fI >= AI.Hc.BYTES ? 65535 & FI(1) : -1,
              LI = II === AI.Hc.STRING_TYPE,
              eI = fI === (LI ? AI.Hc.STRING_TYPE_BYTES : AI.Hc.BYTES) ? GI(FI(2), FI(3)) : null,
              XI = LI && eI ? GI(FI(4), FI(5)) : null;
            if (!eI || LI && !XI) return this.crash(VI, `RawMessage at ${uI} of ${fI} bytes names bytes outside net-in`), EI;
            this.netOffsets.push(uI), aI.push({
              type: "message",
              conn: FI(0),
              Xy: II,
              payloadKind: FI(1) >>> 16,
              payload: eI,
              stringType: XI ? gI.decode(XI) : null
            })
          } else if (WI === AI.gb.CoreErrors) {
            var yI, TI;
            const II = fI >= 4 ? FI(0) : -1;
            if (II < 0 || II > AI.S.PAIRS_MAX || fI !== 4 * (AI.S.FIXED_WORDS + AI.S.PAIR_WORDS * II)) return this.crash(VI, `CoreErrors at ${uI} of ${fI} bytes`), EI;
            const LI = [];
            for (let eI = 0; eI < II; eI++) LI.push({
              code: FI(1 + 2 * eI),
              detail: FI(2 + 2 * eI)
            });
            null === (yI = (TI = this.handlers).onCoreErrors) || void 0 === yI || yI.call(TI, LI, FI(1 + 2 * II))
          } else if (WI === AI.gb.RenderReload) {
            var HI, vI;
            if (fI !== AI.Pc.BYTES) return this.crash(VI, `RenderReload at ${uI} of ${fI} bytes`), EI;
            null === (HI = (vI = this.handlers).onRenderReload) || void 0 === HI || HI.call(vI, FI(0), FI(1), FI(2))
          } else if (WI === AI.gb.JoinPreloadEnded) {
            var cI, JI;
            if (fI !== AI.Jb.BYTES) return this.crash(VI, `JoinPreloadEnded at ${uI} of ${fI} bytes`), EI;
            null === (cI = (JI = this.handlers).onJoinPreloadEnded) || void 0 === cI || cI.call(JI, {
              chunks: FI(AI.Jb.CHUNKS),
              bytes: FI(AI.Jb.BYTES_HELD),
              asked: FI(AI.Jb.ASKED),
              replaced: FI(AI.Jb.REPLACED),
              dropped: FI(AI.Jb.DROPPED)
            })
          } else if (WI === AI.gb.Images) {
            var BI, hI;
            null === (BI = (hI = this.handlers).onImages) || void 0 === BI || BI.call(hI, new Uint8Array(KI.slice(eI + II, eI + II + fI)))
          } else if (WI === AI.gb.ModelRequests)
            for (let eI = 0; eI < fI >>> 2; eI++) {
              var pI, zI;
              null === (pI = (zI = this.handlers).onModelRequest) || void 0 === pI || pI.call(zI, FI(eI))
            } else if (WI === AI.gb.ModelTaken) {
              var dI, CI;
              if (fI < 4) return this.crash(VI, `ModelTaken at ${uI} of ${fI} bytes`), EI;
              const II = new Uint32Array((fI >>> 2) - 1);
              for (let LI = 0; LI < II.length; LI++) II[LI] = FI(1 + LI);
              null === (dI = (CI = this.handlers).onModelTaken) || void 0 === dI || dI.call(CI, FI(0), II)
            } else if (WI === AI.gb.TerrainTexturesWanted) {
            var wI, mI;
            if (0 !== fI) return this.crash(VI, `TerrainTexturesWanted at ${uI} of ${fI} bytes`), EI;
            null === (wI = (mI = this.handlers).onTerrainTexturesWanted) || void 0 === wI || wI.call(mI)
          } else if (WI === AI.gb.KeepAliveDue) {
            var UI, sI;
            if (fI > AI.Lb) return this.crash(VI, `KeepAliveDue at ${uI} of ${fI} bytes`), EI;
            null === (UI = (sI = this.handlers).onKeepAlive) || void 0 === UI || UI.call(sI, new Uint8Array(KI, eI + II, fI).slice())
          } else if (WI === AI.gb.ConnectionState) {
            if (fI !== AI.J) return this.crash(VI, `ConnectionState at ${uI} of ${fI} bytes`), EI;
            this.netOffsets.push(uI), aI.push({
              type: "connection",
              conn: FI(0),
              phase: FI(1),
              code: 0 | FI(2)
            })
          } else if (WI === AI.gb.EnvLighting || WI === AI.gb.SkyImages) {
            if (fI !== (WI === AI.gb.EnvLighting ? AI.cb : AI.ld)) return this.crash(VI, `event ${WI} at ${uI} of ${fI} bytes`), EI;
            this.envEvents.push({
              kind: WI,
              payload: new Uint8Array(KI.slice(eI + II, eI + II + fI))
            })
          } else if (WI === AI.gb.ReconnectGrace) {
            if (fI !== AI.uc) return this.crash(VI, `ReconnectGrace at ${uI} of ${fI} bytes`), EI;
            const II = FI(2);
            this.graceEvents.push({
              conn: FI(0),
              graceMs: FI(1),
              sessionBased: 0 !== (II & AI.Kc.SessionBased),
              replayOffer: 0 !== (II & AI.Kc.ReplayOffer)
            })
          }
          uI = II + (0, AI.qe)(fI)
        }
        return aI
      }
      takeSends(II) {
        this.atSendsStop = !0;
        try {
          II()
        } catch (LI) {
          this.crashOn(nI, LI)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(II) {
        this.forEachOut(CI, "net-out", AI.tb.NetOutPtr, AI.tb.NetOutLen, AI.bc, 0, ((LI, eI, XI, aI) => {
          const KI = (0, AI.je)(eI);
          KI === AI.cc.Frame ? II((0, AI.fe)(eI), XI) : this.crash(CI, `net-out record at ${aI} is kind ${KI}, not a frame`)
        }))
      }
      forEachWorkerOut(II) {
        this.forEachOut(wI, "worker-out", AI.tb.WorkerOutPtr, AI.tb.WorkerOutLen, AI.Ed, 4, ((LI, eI, XI, aI) => {
          const KI = 255 & LI,
            SI = KI === AI.Vd.Init ? this.initOf(XI, aI) : XI;
          null !== SI && II(KI, LI >>> 8 & 16777215, SI)
        }))
      }
      initOf(II, LI) {
        const eI = this.memory().buffer;
        if (II.byteLength !== AI.xb) return this.crash(wI, `worker-out Init record at ${LI} is ${II.byteLength} bytes, not a view`), null;
        const XI = new DataView(II.buffer, II.byteOffset, AI.xb),
          aI = XI.getUint32(0, !0),
          KI = XI.getUint32(4, !0);
        return aI + KI > eI.byteLength ? (this.crash(wI, `worker-out Init record at ${LI} names ${KI} bytes at ${aI} outside ${eI.byteLength} bytes of memory`), null) : new Uint8Array(eI, aI, KI)
      }
      forEachOut(II, LI, eI, XI, aI, KI, SI) {
        if (!this.headerReadable()) return;
        const fI = this.headerView(),
          GI = fI[eI],
          uI = fI[XI];
        if (0 === uI) return;
        const yI = this.memory().buffer;
        if (GI % 4 !== 0 || GI + uI > yI.byteLength) return void this.crash(II, `${LI} of ${uI} bytes at ${GI} outside ${yI.byteLength} bytes of memory`);
        const TI = new DataView(yI, GI, uI);
        let HI = 0;
        for (; HI < uI;) {
          const eI = HI + aI,
            XI = eI <= uI ? TI.getUint32(HI + KI, !0) : -1;
          if (XI < 0 || XI > uI - eI) return void this.crash(II, `${LI} record at ${HI} overruns its ${uI} bytes`);
          if (SI(TI.getUint32(HI, !0), TI.getUint32(HI + 4, !0), new Uint8Array(yI, GI + eI, XI), HI), this.stopped) return;
          HI = eI + (0, AI.qe)(XI)
        }
      }
      forEachEvent(II) {
        if (this.stopped || null === this.lastHeader) return;
        const LI = this.headerView(),
          eI = LI[AI.tb.EventsPtr],
          XI = LI[AI.tb.EventsLen];
        if (0 === XI) return;
        const aI = this.memory().buffer;
        if (eI % 4 !== 0 || eI + XI > aI.byteLength) return void this.crash(VI, `events of ${XI} bytes at ${eI} outside ${aI.byteLength} bytes of memory`);
        const KI = new DataView(aI, eI, XI);
        let SI = 0;
        for (; SI < XI;) {
          const LI = SI + AI.db,
            eI = LI <= XI ? KI.getUint32(SI, !0) : -1,
            aI = eI >>> 16;
          if (eI < 0 || aI > XI - LI) return void this.crash(VI, `event record at ${SI} overruns its ${XI} bytes`);
          II(65535 & eI, KI, LI, aI), SI = LI + (0, AI.qe)(aI)
        }
      }
      crashOn(II, LI) {
        LI instanceof XI.c ? this.crash(VI, LI.message) : this.crash(II, LI)
      }
      retire() {
        this.stopped = !0
      }
      crash(II, LI) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: II,
          error: LI,
          header: this.lastHeader
        }))
      }
      headerWord(II) {
        return this.headerReadable() ? this.headerView()[II] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(II) {
        const LI = this.loadCountWords();
        return null !== LI && (II.chunksReceived = LI[AI.Rb.ChunksReceived], II.chunksCancelled = this.headerView()[AI.tb.ChunksCancelled], II.chunksStored = LI[AI.Rb.ChunksStored], II.jobsSent = LI[AI.Rb.JobsSent], II.jobsDone = LI[AI.Rb.JobsDone], II.jobsInFlight = LI[AI.Rb.JobsInFlight], II.workersLive = LI[AI.Rb.WorkersLive], II.workersRetired = LI[AI.Rb.WorkersRetired], !0)
      }
      readWorldgenCounts(II) {
        const LI = this.loadCountWords();
        return null !== LI && (II.results = LI[AI.Rb.WorldgenResults], II.workerMs = LI[AI.Rb.WorldgenWorkerMs], II.my = LI[AI.Rb.WorldgenKept], II.replaced = LI[AI.Rb.WorldgenReplaced], !0)
      }
      readViewQueuedPrograms() {
        var II, LI;
        const eI = null !== (II = null === (LI = this.loadCountWords()) || void 0 === LI ? void 0 : LI[AI.Rb.ViewQueuedPrograms]) && void 0 !== II ? II : 0;
        return 0 === eI ? null : eI - 1
      }
      readFirstViewWait(II, LI) {
        const eI = this.loadCountWords();
        return null === eI ? null : [eI[AI.Rb.FirstViewLinkMs], eI[AI.Rb.FirstViewTerrainMs], eI[AI.Rb.FirstViewHeldMs], eI[AI.Rb.FirstViewOtherMs], eI[AI.Rb.FirstViewGaps], eI[AI.Rb.FirstViewGapMs], II, LI]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const II = this.core.jH();
        if (0 === II) return null;
        const LI = this.memory().buffer;
        return LI !== this.loadCountsBuffer && (this.loadCountsBuffer = LI, this.loadCounts = new Uint32Array(LI, II, AI.Mb)), this.loadCounts
      }
      headerView() {
        const II = this.memory().buffer;
        return II !== this.headerBuffer && (this.headerBuffer = II, this.header = new Uint32Array(II, this.core.Z2(), AI.rb)), this.header
      }
    }
  },
  41789: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      e: () => aI
    });
    var AI = eI(7475);
    let XI = null;

    function aI(II) {
      XI = {
        scanned: !1
      };
      try {
        return II()
      } finally {
        XI = null
      }
    }

    function KI() {
      const II = XI;
      if (null === II) return (0, AI.d)();
      const LI = (0, AI.d)(!II.scanned);
      return II.scanned = !0, LI
    }
  },
  41908: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI
    });
    const AI = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41852: (II, LI, eI) => {
    eI.d(LI, {
      e: () => fI,
      f: () => aI,
      i: () => KI
    });
    var AI = eI(5735),
      XI = eI(5730);

    function aI(II, LI) {
      if (void 0 === II.builtIn) return function(II, LI) {
        const eI = II.filter((II => (0, AI.p)([II], LI))),
          XI = II => eI.some((LI => LI[II]));
        return {
          sceneDepth: XI("sceneDepth"),
          sunShadow: XI("sunShadow"),
          airShadow: XI("airShadow")
        }
      }(II.variants, LI);
      return {
        sceneDepth: (0, XI.m)(LI) && XI.c[II.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function KI(II, LI) {
      return LI && function(II) {
        return SI.test(II)
      }(II) ? `${II}_spot` : II
    }
    const SI = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function fI(II) {
      if (void 0 === II.builtIn) return "compiled";
      const LI = II.plantless ? "builtin_plantless" : "builtin",
        eI = (0, XI.i)(II.builtIn);
      return 0 === eI ? LI : `${LI}_levers${eI}`
    }
  },
  41447: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      c: () => aI,
      f: () => GI
    });
    var AI = eI(10);
    const XI = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function aI(II) {
      if (II instanceof WebAssembly.RuntimeError) return !0;
      const LI = II instanceof Error ? II.stack : void 0;
      return "string" === typeof LI && XI.test(LI)
    }
    const KI = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function SI(II) {
      var LI;
      let eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(II instanceof Error) || !KI.test(II.message)) return {};
      if (!("detached" in eI)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, AI.P)(null === (LI = (0, AI.J)(eI, "detached")) || void 0 === LI ? void 0 : LI.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const fI = 500;

    function GI(II) {
      let LI = "[object Object]";
      try {
        LI = String(II)
      } catch {}
      if ("[object Object]" !== LI) return LI;
      try {
        var eI, AI;
        return null !== (eI = null === (AI = JSON.stringify(II)) || void 0 === AI ? void 0 : AI.slice(0, fI)) && void 0 !== eI ? eI : LI
      } catch {
        return LI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);