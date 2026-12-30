export const id = 310;
export const ids = [310];
export const modules = {
  42e3: (mm, xm, Qm) => {
    function am(mm, xm, Qm) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, xm).getContext("2d", Qm);
      const am = document.createElement("canvas");
      return am.width = mm, am.height = xm, am.getContext("2d", Qm)
    }

    function Xm(mm, xm) {
      return mm.getContext("2d", xm)
    }
    Qm.d(xm, {
      e: () => Xm,
      h: () => am
    })
  },
  42281: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm
    });
    const am = 1 << 20,
      Xm = 1 << 21,
      Om = 1024,
      nm = 2048;

    function gm(mm, xm, Qm) {
      const gm = mm + am,
        Ym = xm + Om,
        cm = Qm + am;
      return gm < 0 || gm >= Xm || cm < 0 || cm >= Xm || Ym < 0 || Ym >= nm ? -1 : (gm * Xm + cm) * nm + Ym
    }
  },
  42279: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      g: () => nm,
      h: () => Xm,
      i: () => Om,
      k: () => Km,
      n: () => cm,
      q: () => Ym,
      r: () => gm
    });
    Qm(6485);
    Qm(42281);

    function am(mm) {}

    function Xm(mm) {}

    function Om(mm) {}

    function nm(mm) {}

    function gm(mm) {}

    function Ym(mm, xm, Qm) {}

    function cm(mm) {}

    function Km(mm) {}
  },
  42273: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => km,
      f: () => Hm,
      i: () => fm,
      k: () => Nm,
      n: () => wm,
      o: () => Zm,
      s: () => Jm,
      w: () => Am,
      A: () => Gm,
      E: () => jm,
      H: () => Tm,
      J: () => lm,
      L: () => Rm,
      O: () => Im,
      S: () => Bm
    });
    var am = Qm(8528),
      Xm = Qm(42277),
      Om = (Qm(42279), Qm(10));
    class nm {
      constructor(mm, xm) {
        this.memory = mm, this.access = xm, this.cursor = 0, this.dropped = 0, this.onRoomAsked = null, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Om.l(0), this.f32 = new Om.f(0), this.u8 = new Om.c(0), this.dataView = new Om.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Om.F)(this.memory()), this.u32 = new Om.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Om.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Om.c(this.buffer, this.ptr, this.capacity), this.dataView = new Om.i(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Om.F)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(mm) {
        return !!this.fits(mm) || (this.dropped++, !1)
      }
      fits(mm) {
        var xm;
        let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        null === (xm = this.onRoomAsked) || void 0 === xm || xm.call(this), this.ensureViews();
        const Xm = Qm + mm;
        return Xm <= this.capacity || Xm <= am.Oc && 0 !== this.access.reserve(Xm) && (this.refresh(), Xm <= this.capacity)
      }
      consume(mm) {
        const xm = this.cursor - mm;
        xm > 0 && mm > 0 && (this.ensureViews(), this.u8.copyWithin(0, mm, this.cursor)), this.cursor = xm > 0 ? xm : 0
      }
      writeRecord(mm, xm, Qm, Xm, Om) {
        if (!this.room(am.Ab)) return !1;
        const nm = this.cursor >>> 2;
        return this.u32[nm] = 65535 & mm | (65535 & xm) << 16, this.f32[nm + 1] = Qm, this.f32[nm + 2] = Xm, this.u32[nm + 3] = Om >>> 0, this.cursor += am.Ab, !0
      }
      writeOptions(mm, xm) {
        const Qm = xm.byteLength,
          Xm = am.Ab + (0, am.He)(Qm);
        if (!this.fits(Xm)) return !1;
        const Om = this.cursor,
          nm = Om >>> 2;
        this.u32[nm] = am.Cb.Options, this.u32[nm + 1] = Qm, this.u32[nm + 2] = 0, this.u32[nm + 3] = mm >>> 0;
        const gm = Om + am.Ab;
        return this.u8.set(xm, gm), this.u8.fill(0, gm + Qm, Om + Xm), this.cursor += Xm, !0
      }
      writeWorkerRecord(mm, xm, Qm, Xm, Om, nm) {
        const gm = nm.byteLength,
          Ym = am.$d + (0, am.He)(gm);
        if (gm > am.Yd) return this.dropped++, !1;
        if (!this.room(Ym)) return !1;
        const cm = this.cursor,
          Km = cm >>> 2;
        this.u32[Km] = mm >>> 0, this.u32[Km + 1] = 65535 & xm | (65535 & Qm) << 16, this.u32[Km + 2] = Xm >>> 0, this.u32[Km + 3] = Om >>> 0, this.u32[Km + 4] = gm;
        const ym = cm + am.$d;
        return this.u8.set(nm, ym), this.u8.fill(0, ym + gm, cm + Ym), this.cursor += Ym, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(mm, xm) {
        return this.writeNet(am.gc.Frame, mm, xm)
      }
      writeOpen(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(am.gc.Open, mm, Ym(xm))
      }
      writeClose(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(am.gc.Close, mm, Ym(xm))
      }
      writeNet(mm, xm, Qm) {
        const Xm = Qm.byteLength,
          Om = am.ec + (0, am.He)(Xm);
        if (Xm > am.$b) return this.dropped++, !1;
        if (!this.room(Om)) return !1;
        const nm = this.cursor;
        this.u32[nm >>> 2] = Xm, this.u32[1 + (nm >>> 2)] = (0, am.Ce)(mm, xm);
        const gm = nm + am.ec;
        return this.u8.set(Qm, gm), this.u8.fill(0, gm + Xm, nm + Om), this.cursor += Om, !0
      }
      yy(mm, xm, Qm) {
        const Xm = am.C + (0, am.He)(Qm);
        if (!this.room(Xm)) return -1;
        const Om = this.cursor;
        this.u32[Om >>> 2] = 65535 & mm | (65535 & xm) << 16, this.u32[1 + (Om >>> 2)] = Qm;
        const nm = Om + am.C;
        return this.u8.fill(0, nm, Om + Xm), this.cursor += Xm, nm
      }
      growForCmd(mm) {
        return this.fits(am.C + (0, am.He)(mm), 0)
      }
      writeCmd(mm, xm, Qm) {
        const am = this.yy(mm, xm, Qm.byteLength);
        return !(am < 0) && (this.u8.set(Qm, am), !0)
      }
      copyWritten(mm, xm) {
        return this.ensureViews(), this.u8.slice(mm, mm + xm)
      }
    }
    const gm = new Om.c(0);

    function Ym(mm) {
      if (0 === mm) return gm;
      const xm = new Om.c(am.bc);
      for (let Qm = 0; Qm < am.bc; Qm++) xm[Qm] = mm >>> 8 * Qm & 255;
      return xm
    }
    class cm {
      constructor(mm, xm) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new nm(xm, {
          ptr: () => mm.gF(),
          capacity: () => mm.rR(),
          reserve: xm => mm.I9(xm)
        }), this.net = new nm(xm, {
          ptr: () => mm.pH(),
          capacity: () => mm.IH(),
          reserve: xm => mm.H0(xm)
        }), this.worker = new nm(xm, {
          ptr: () => mm.B_(),
          capacity: () => mm.E_(),
          reserve: xm => mm.N7(xm)
        }), this.cmd = new nm(xm, {
          ptr: () => mm.mC(),
          capacity: () => mm.iL(),
          reserve: xm => mm.qL(xm)
        })
      }
      watchWrites(mm) {
        this.net.onRoomAsked = mm, this.worker.onRoomAsked = mm, this.cmd.onRoomAsked = mm
      }
      reset(mm, xm, Qm) {
        this.input.consume(mm), this.worker.consume(xm), this.cmd.consume(Qm)
      }
    }
    var Km = Qm(6548),
      ym = Qm(42283),
      em = Qm(42288),
      Fm = Qm(41938),
      bm = Qm(5038),
      Vm = Qm(8522),
      Dm = Qm(42294);
    const um = 1 << 24,
      Pm = "coreFrame",
      tm = "fatalStatus",
      Jm = "otherCall",
      Am = "coreRings",
      Zm = "netIn",
      km = "abi",
      om = "netOut",
      Sm = "workerOut",
      Tm = "worldgenHost",
      rm = "eventWalker",
      dm = "netEvent",
      sm = "envEvent",
      Gm = "sharedTables",
      fm = "inputAction",
      hm = "frameSends",
      Um = new Set([rm, dm, sm, hm, fm, Gm]),
      Nm = "wasmMemory",
      wm = "meshHost";

    function Im(mm, xm) {
      mm.forEachWorkerOut(((Qm, Xm, Om) => {
        if ((0, am.re)(Qm)) try {
          var nm;
          null === (nm = xm.worldgen) || void 0 === nm || nm.take(Qm, Om)
        } catch (Ym) {
          mm.crash(Tm, Ym)
        } else try {
          var gm;
          null === (gm = xm.mesh) || void 0 === gm || gm.take(Qm, Xm, Om)
        } catch (Ym) {
          mm.crash(wm, Ym)
        }
      }))
    }
    const Em = 1048576;

    function Bm(mm, xm) {
      let Qm = !1;
      const am = () => {
        Qm = !1, xm()
      };
      return () => {
        !Qm && mm.cursor >= Em && (Qm = !0, queueMicrotask(am))
      }
    }
    const pm = new Set([tm, Jm, Tm, wm]);

    function lm(mm) {
      return Um.has(mm.site) ? mm.error instanceof WebAssembly.RuntimeError || (0, Xm.l)(mm.error) : !pm.has(mm.site) && mm.error instanceof Error
    }
    const Mm = "events",
      im = [],
      Wm = "debugLog",
      jm = "terrainTextures",
      qm = "setShaderPack",
      zm = "sunShadowTextures",
      Lm = "joinWarm",
      Cm = new TextDecoder;

    function Rm(mm, xm) {
      const {
        site: Qm,
        error: Xm,
        header: Om
      } = mm, nm = Om ? (0, am.ne)(Om.lastError) : "noFrame", gm = `CORE-${Qm===tm?nm:Qm}`, Ym = null === Xm || void 0 === Xm ? "" : ` ${(0,Fm.d)(Xm)}`, cm = {
        site: Qm,
        wasmBuild: xm.wasm,
        clientVersion: xm.client
      };
      return Om && (cm.status = String(Om.status), cm.lastError = nm, cm.lastErrorCode = String(Om.lastError), cm.lastErrorDetail = String(Om.lastErrorDetail), cm.errorCount = String(Om.errorCount), cm.frameIndex = String(Om.frameIndex), cm.tickIndex = String(Om.tickIndex)), {
        code: gm,
        message: `core ${Qm}, last error ${nm};${Ym}`,
        details: cm
      }
    }
    class Hm {
      constructor(mm, xm, Qm) {
        let am = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = mm, this.memory = xm, this.handlers = Qm, this.webGpu = am, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: im,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.joinAwaited = !1, this.firstViewShown = !1, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new cm(mm, xm)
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
      framePaces(mm) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.bR(mm)
        } catch (xm) {
          return this.crash(Pm, xm), !1
        }
      }
      renderMid(mm) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return am.Wb.Refused;
        try {
          return this.core.yF(mm, this.rings.input.cursor)
        } catch (xm) {
          return this.crash(Pm, xm), am.Wb.Refused
        }
      }
      midRefusal(mm) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.UH) return um;
        try {
          return this.core.UH(mm)
        } catch (xm) {
          return this.crash(Pm, xm), um
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(mm, xm) {
        var Qm;
        let Om = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: nm,
          net: gm,
          worker: Ym,
          cmd: cm
        } = this.rings, Km = gm.cursor, ym = xm && !this.drawsHeld;
        let em = am.U.Fatal;
        const Fm = nm.cursor,
          bm = Ym.cursor,
          um = cm.cursor;
        let Jm, Am = null;
        const km = this.handlers.onSends;
        try {
          const xm = (ym ? am.lb.Draws : 0) | (Om ? am.lb.NetAll : 0) | (km ? am.lb.StopForSends : 0);
          em = (0, Dm.c)((() => {
            let Qm = this.core.frame(mm, Fm, gm.cursor, bm, xm, um);
            for (; Qm === am.wd && km;) {
              var Xm;
              if (Jm ??= null === (Xm = this.gameHost) || void 0 === Xm ? void 0 : Xm.takeFault(), void 0 === Jm && !this.takeSends(km)) return am.U.Fatal;
              Qm = this.core.JF()
            }
            return Qm
          }))
        } catch (Mm) {
          Am = {
            error: Mm
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, Jm ??= null === (Qm = this.gameHost) || void 0 === Qm ? void 0 : Qm.takeFault();
        const om = this.stopped || null !== Am || void 0 !== Jm;
        this.rings.reset(om ? nm.cursor : Fm, om ? Ym.cursor : bm, om ? cm.cursor : um);
        const Sm = null === Am && void 0 === Jm,
          Tm = Sm && !this.stopped && em === am.U.Fatal && 0 === this.core.oR(),
          sm = Sm && !Tm ? this.headerView() : null,
          Gm = Tm ? {
            ...null !== (fm = this.lastHeader) && void 0 !== fm ? fm : (0, am.Ie)(new Uint32Array(am.ob)),
            status: am.U.Fatal,
            lastError: am.R.CoreBusy,
            lastErrorDetail: 0
          } : null === sm ? null : (0, am.Ie)(sm);
        var fm;
        null !== Gm && (this.lastHeader = Gm);
        const hm = null !== Gm && em !== am.U.Fatal,
          Um = hm && null !== sm ? sm[am.qb.NetInKept] : 0,
          Nm = hm && Um <= Km && Um % 4 === 0 ? Um : null;
        var wm, Im;
        null !== Gm && null !== Nm && em === am.U.Errors && (null === (wm = (Im = this.handlers).onErrors) || void 0 === wm || wm.call(Im, Gm));
        const Em = null === Nm ? im : this.readEvents(Km);
        if (gm.consume(Km - (null !== Nm && void 0 !== Nm ? Nm : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== Nm && void 0 !== Nm ? Nm : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Am) return this.crash(Pm, void 0 === Jm || Jm instanceof Xm.d ? Am.error : Jm), !1;
        if (void 0 !== Jm || null === Gm) return this.crashOn(Pm, Jm), !1;
        if (Tm) return this.crash(tm, null), !1;
        const Bm = this.headerView()[am.qb.FrameDraw];
        if (this.lastFrameKind = (0, Vm.g)(ym, Bm), em === am.U.Fatal) return this.crash(tm, null), !1;
        if (null === Nm) return this.crash(Zm, `the core kept ${Um} of ${Km} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const mm = this.frameEvents,
            xm = this.headerView();
          mm.ptr = xm[am.qb.EventsPtr], mm.len = xm[am.qb.EventsLen], mm.net = Em, mm.kind = this.lastFrameKind;
          try {
            this.eventWalker(mm)
          } catch (Mm) {
            return this.crashOn(rm, Mm), !1
          }
          return this.handEnvEvents()
        }
        for (const am of Em) {
          if (this.stopped) return !1;
          try {
            var pm, lm;
            null === (pm = (lm = this.handlers).onNetEvent) || void 0 === pm || pm.call(lm, am)
          } catch (Mm) {
            return this.crashOn(dm, Mm), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Om of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var mm, xm;
            null === (mm = (xm = this.handlers).onReconnectGrace) || void 0 === mm || mm.call(xm, Om)
          } catch (Xm) {
            return this.crashOn(dm, Xm), !1
          }
        }
        for (const Om of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Qm, am;
            null === (Qm = (am = this.handlers).onEnvEvent) || void 0 === Qm || Qm.call(am, Om)
          } catch (Xm) {
            return this.crashOn(sm, Xm), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(mm) {
        this.eventWalker = mm
      }
      get afterWalkMs() {
        var mm;
        return null !== (mm = this.frameEvents.afterWalkMs) && void 0 !== mm ? mm : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: mm
        } = this.rings;
        try {
          const xm = this.unsentUiPrefs;
          xm && mm.writeRecord(am.Cb.UiPrefs, 0, xm.nametagCutDistance, 0, (0, am.Le)(xm)) && (this.unsentUiPrefs = null);
          const Qm = this.unsentEnvPrefs;
          Qm && mm.writeRecord(am.Cb.EnvPrefs, (0, am.oe)(Qm), Qm.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Xm = this.unsentLookPrefs;
          Xm && mm.writeRecord(am.Cb.Sensitivity, 0, Xm.mouse, Xm.touch, (0, bm.f)(Xm.fovPercent)) && (this.unsentLookPrefs = null);
          let Om = 0;
          for (const {
              aux: am,
              payload: nm
            }
            of this.unsentOptions) {
            if (!mm.writeOptions(am, nm)) {
              if (mm.cursor > 0) break;
              this.optionsDropped++
            }
            Om++
          }
          Om > 0 && this.unsentOptions.splice(0, Om)
        } catch (xm) {
          return this.crash(Am, xm), !1
        }
        return !0
      }
      setHoldDraws(mm) {
        this.drawsHeld = mm
      }
      setUiPrefs(mm) {
        this.unsentUiPrefs = {
          ...mm
        }
      }
      setEnvPrefs(mm) {
        this.unsentEnvPrefs = {
          ...mm
        }
      }
      setLookPrefs(mm) {
        this.unsentLookPrefs = {
          ...mm
        }
      }
      queueOptions(mm, xm) {
        return !this.isStopped && (xm.byteLength > am.jc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: mm,
          payload: xm
        }), !0))
      }
      setChunkCap(mm) {
        return this.callCore("setChunkCap", null, (xm => xm.o5(mm)))
      }
      shedMemory(mm) {
        const xm = this.callCore("shedMemory", null, (xm => xm.S_(mm)));
        return 0 === xm ? null : xm
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (mm => {
          mm.K4()
        }))
      }
      addDistanceInUse() {
        const mm = this.callCore("addDistanceInUse", null, (mm => mm.Iq()));
        return 0 === mm ? null : mm
      }
      setChunkAddDistance(mm, xm) {
        return this.callCore("setChunkAddDistance", !1, (Qm => Qm.Y5(mm, xm)))
      }
      setGameHost(mm) {
        return this.callCore("setGameHost", !1, (xm => (xm.yR(mm), this.gameHost = mm, !0)))
      }
      setAntiCheatProbes(mm) {
        return this.callCore("setAntiCheatProbes", !1, (xm => xm.w6(mm)))
      }
      setAmbientOcclusion(mm) {
        this.callCore("setAmbientOcclusion", void 0, (xm => {
          xm.f6(mm)
        }))
      }
      setPoseLod(mm) {
        this.callCore("setPoseLod", void 0, (xm => {
          xm.n_(mm)
        }))
      }
      setReleaseHiddenDayNight(mm) {
        this.callCore("setReleaseHiddenDayNight", void 0, (xm => {
          xm.XM(mm)
        }))
      }
      setAmbient(mm) {
        this.callCore("setAmbient", void 0, (xm => {
          xm.VF(mm)
        }))
      }
      setDebugLog(mm, xm) {
        this.callCore(Wm, void 0, (Qm => {
          Qm.FF(mm, xm)
        }))
      }
      takeDebugLog(mm) {
        return this.callCore(Wm, [], (xm => xm.bF(mm)))
      }
      setTextureLayers(mm) {
        return this.callCore("setTextureLayers", !1, (xm => xm.k_(mm)))
      }
      setBlockColours(mm) {
        let {
          blocks: xm,
          counts: Qm,
          values: am
        } = mm;
        return this.callCore("setBlockColours", !1, (mm => mm.Dp(xm, Qm, am)))
      }
      terrainTextureNames() {
        return this.callCore(jm, [], (mm => mm.N_()))
      }
      setTerrainTextures(mm, xm, Qm, am) {
        return this.callCore(jm, !1, (Xm => Xm.J_(mm, Qm, xm, am)))
      }
      setShaderPack(mm, xm, Qm, am, Xm, Om) {
        return this.callCore(qm, !1, (nm => {
          var gm, Ym;
          return null !== (gm = null === (Ym = nm.e_) || void 0 === Ym ? void 0 : Ym.call(nm, mm, xm, Qm, am, Xm, Om)) && void 0 !== gm && gm
        }))
      }
      setShaderPackPreset(mm, xm) {
        return this.callCore(qm, !1, (Qm => {
          var am, Xm;
          return null !== (am = null === (Xm = Qm.IG) || void 0 === Xm ? void 0 : Xm.call(Qm, mm, xm)) && void 0 !== am && am
        }))
      }
      setShaderPackSeconds(mm) {
        return this.callCore(qm, !1, (xm => !!xm.F_ && (xm.F_(mm), !0)))
      }
      warmBeforeJoin(mm, xm, Qm) {
        (0, ym.b)(xm, performance.now()), this.joinAwaited = xm !== em.e.Joined, xm !== em.e.Joined && ((0, Km.t)(this.webGpu), (0, Km.c)(this.webGpu)) || this.callCore(Lm, void 0, (am => {
          var Xm;
          null === (Xm = am.mR) || void 0 === Xm || Xm.call(am, mm, xm, Qm)
        }))
      }
      noteFirstView() {
        this.firstViewShown = !0
      }
      get joinWarming() {
        return this.joinAwaited && !this.firstViewShown
      }
      firstViewTerrainCodes() {
        return this.callCore(Lm, null, (mm => {
          var xm, Qm;
          return null !== (xm = null === (Qm = mm.gR) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : null
        }))
      }
      takeJoinWarmCounts() {
        return this.callCore(Lm, new Uint32Array, (mm => {
          var xm, Qm;
          return null !== (xm = null === (Qm = mm.dD) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : new Uint32Array
        }))
      }
      takeHeldRows() {
        return this.callCore(Jm, [], (mm => {
          var xm, Qm;
          return null !== (xm = null === (Qm = mm.f_) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(zm, null, (mm => {
          var xm, Qm;
          return null !== (xm = null === (Qm = mm.T_) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : null
        }))
      }
      setSunShadowTexture(mm, xm, Qm, am, Xm) {
        this.callCore(zm, void 0, (Om => {
          var nm;
          null === (nm = Om.P_) || void 0 === nm || nm.call(Om, mm, xm, Qm, am, Xm)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(zm, [], (mm => {
          var xm, Qm;
          return null !== (xm = null === (Qm = mm.h_) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(zm, null, (mm => {
          var xm, Qm;
          return null !== (xm = null === (Qm = mm.r_) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(Jm, null, (mm => {
          var xm, Qm;
          return null !== (xm = null === (Qm = mm.o_) || void 0 === Qm ? void 0 : Qm.call(mm)) && void 0 !== xm ? xm : null
        }))
      }
      callCore(mm, xm, Qm) {
        if (this.stopped) return xm;
        try {
          return Qm(this.core)
        } catch (am) {
          return this.crash(mm, am), xm
        }
      }
      readEvents(mm) {
        this.netOffsets.length = 0;
        const xm = this.headerView(),
          Qm = xm[am.qb.EventsPtr],
          Xm = xm[am.qb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Xm) return im;
        const Om = [],
          nm = this.memory().buffer;
        if (Qm % 4 !== 0 || Qm + Xm > nm.byteLength) return this.crash(Mm, `events of ${Xm} bytes at ${Qm} outside ${nm.byteLength} bytes of memory`), im;
        const gm = new DataView(nm, Qm, Xm),
          Ym = this.rings.net,
          cm = (xm, Qm) => xm + Qm <= mm ? Ym.copyWritten(xm, Qm) : null;
        let Km = 0;
        for (; Km < Xm;) {
          const mm = Km + am.ab,
            xm = mm <= Xm ? gm.getUint32(Km, !0) : -1,
            Ym = xm >>> 16;
          if (xm < 0 || Ym > Xm - mm) return this.crash(Mm, `event record at ${Km} overruns its ${Xm} bytes`), im;
          const rm = 65535 & xm,
            dm = xm => gm.getUint32(mm + 4 * xm, !0);
          if (rm === am.cb.RawMessage) {
            const mm = Ym >= am.Rc.BYTES ? 65535 & dm(1) : -1,
              xm = mm === am.Rc.STRING_TYPE,
              Qm = Ym === (xm ? am.Rc.STRING_TYPE_BYTES : am.Rc.BYTES) ? cm(dm(2), dm(3)) : null,
              Xm = xm && Qm ? cm(dm(4), dm(5)) : null;
            if (!Qm || xm && !Xm) return this.crash(Mm, `RawMessage at ${Km} of ${Ym} bytes names bytes outside net-in`), im;
            this.netOffsets.push(Km), Om.push({
              type: "message",
              conn: dm(0),
              DK: mm,
              payloadKind: dm(1) >>> 16,
              payload: Qm,
              stringType: Xm ? Cm.decode(Xm) : null
            })
          } else if (rm === am.cb.CoreErrors) {
            var ym, em;
            const mm = Ym >= 4 ? dm(0) : -1;
            if (mm < 0 || mm > am.O.PAIRS_MAX || Ym !== 4 * (am.O.FIXED_WORDS + am.O.PAIR_WORDS * mm)) return this.crash(Mm, `CoreErrors at ${Km} of ${Ym} bytes`), im;
            const xm = [];
            for (let Qm = 0; Qm < mm; Qm++) xm.push({
              code: dm(1 + 2 * Qm),
              detail: dm(2 + 2 * Qm)
            });
            null === (ym = (em = this.handlers).onCoreErrors) || void 0 === ym || ym.call(em, xm, dm(1 + 2 * mm))
          } else if (rm === am.cb.RenderReload) {
            var Fm, bm;
            if (Ym !== am.dd.BYTES) return this.crash(Mm, `RenderReload at ${Km} of ${Ym} bytes`), im;
            null === (Fm = (bm = this.handlers).onRenderReload) || void 0 === Fm || Fm.call(bm, dm(0), dm(1), dm(2))
          } else if (rm === am.cb.JoinPreloadEnded) {
            var Vm, Dm;
            if (Ym !== am.Gb.BYTES) return this.crash(Mm, `JoinPreloadEnded at ${Km} of ${Ym} bytes`), im;
            null === (Vm = (Dm = this.handlers).onJoinPreloadEnded) || void 0 === Vm || Vm.call(Dm, {
              chunks: dm(am.Gb.CHUNKS),
              bytes: dm(am.Gb.BYTES_HELD),
              asked: dm(am.Gb.ASKED),
              replaced: dm(am.Gb.REPLACED),
              dropped: dm(am.Gb.DROPPED)
            })
          } else if (rm === am.cb.Images) {
            var um, Pm;
            null === (um = (Pm = this.handlers).onImages) || void 0 === um || um.call(Pm, new Uint8Array(nm.slice(Qm + mm, Qm + mm + Ym)))
          } else if (rm === am.cb.ModelRequests)
            for (let Qm = 0; Qm < Ym >>> 2; Qm++) {
              var tm, Jm;
              null === (tm = (Jm = this.handlers).onModelRequest) || void 0 === tm || tm.call(Jm, dm(Qm))
            } else if (rm === am.cb.ModelTaken) {
              var Am, Zm;
              if (Ym < 4) return this.crash(Mm, `ModelTaken at ${Km} of ${Ym} bytes`), im;
              const mm = new Uint32Array((Ym >>> 2) - 1);
              for (let xm = 0; xm < mm.length; xm++) mm[xm] = dm(1 + xm);
              null === (Am = (Zm = this.handlers).onModelTaken) || void 0 === Am || Am.call(Zm, dm(0), mm)
            } else if (rm === am.cb.TerrainTexturesWanted) {
            var km, om;
            if (0 !== Ym) return this.crash(Mm, `TerrainTexturesWanted at ${Km} of ${Ym} bytes`), im;
            null === (km = (om = this.handlers).onTerrainTexturesWanted) || void 0 === km || km.call(om)
          } else if (rm === am.cb.KeepAliveDue) {
            var Sm, Tm;
            if (Ym > am.Ib) return this.crash(Mm, `KeepAliveDue at ${Km} of ${Ym} bytes`), im;
            null === (Sm = (Tm = this.handlers).onKeepAlive) || void 0 === Sm || Sm.call(Tm, new Uint8Array(nm, Qm + mm, Ym).slice())
          } else if (rm === am.cb.ConnectionState) {
            if (Ym !== am.G) return this.crash(Mm, `ConnectionState at ${Km} of ${Ym} bytes`), im;
            this.netOffsets.push(Km), Om.push({
              type: "connection",
              conn: dm(0),
              phase: dm(1),
              code: 0 | dm(2)
            })
          } else if (rm === am.cb.EnvLighting || rm === am.cb.SkyImages) {
            if (Ym !== (rm === am.cb.EnvLighting ? am.$ : am.Ad)) return this.crash(Mm, `event ${rm} at ${Km} of ${Ym} bytes`), im;
            this.envEvents.push({
              kind: rm,
              payload: new Uint8Array(nm.slice(Qm + mm, Qm + mm + Ym))
            })
          } else if (rm === am.cb.ReconnectGrace) {
            if (Ym !== am.tc) return this.crash(Mm, `ReconnectGrace at ${Km} of ${Ym} bytes`), im;
            const mm = dm(2);
            this.graceEvents.push({
              conn: dm(0),
              graceMs: dm(1),
              sessionBased: 0 !== (mm & am.Vc.SessionBased),
              replayOffer: 0 !== (mm & am.Vc.ReplayOffer)
            })
          }
          Km = mm + (0, am.He)(Ym)
        }
        return Om
      }
      takeSends(mm) {
        this.atSendsStop = !0;
        try {
          mm()
        } catch (xm) {
          this.crashOn(hm, xm)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(mm) {
        this.forEachOut(om, "net-out", am.qb.NetOutPtr, am.qb.NetOutLen, am.ec, 0, ((xm, Qm, Xm, Om) => {
          const nm = (0, am.ye)(Qm);
          nm === am.gc.Frame ? mm((0, am.ue)(Qm), Xm) : this.crash(om, `net-out record at ${Om} is kind ${nm}, not a frame`)
        }))
      }
      forEachWorkerOut(mm) {
        this.forEachOut(Sm, "worker-out", am.qb.WorkerOutPtr, am.qb.WorkerOutLen, am.Wd, 4, ((xm, Qm, Xm, Om) => {
          const nm = 255 & xm,
            gm = nm === am.he.Init ? this.initOf(Xm, Om) : Xm;
          null !== gm && mm(nm, xm >>> 8 & 16777215, gm)
        }))
      }
      initOf(mm, xm) {
        const Qm = this.memory().buffer;
        if (mm.byteLength !== am.ub) return this.crash(Sm, `worker-out Init record at ${xm} is ${mm.byteLength} bytes, not a view`), null;
        const Xm = new DataView(mm.buffer, mm.byteOffset, am.ub),
          Om = Xm.getUint32(0, !0),
          nm = Xm.getUint32(4, !0);
        return Om + nm > Qm.byteLength ? (this.crash(Sm, `worker-out Init record at ${xm} names ${nm} bytes at ${Om} outside ${Qm.byteLength} bytes of memory`), null) : new Uint8Array(Qm, Om, nm)
      }
      forEachOut(mm, xm, Qm, Xm, Om, nm, gm) {
        if (!this.headerReadable()) return;
        const Ym = this.headerView(),
          cm = Ym[Qm],
          Km = Ym[Xm];
        if (0 === Km) return;
        const ym = this.memory().buffer;
        if (cm % 4 !== 0 || cm + Km > ym.byteLength) return void this.crash(mm, `${xm} of ${Km} bytes at ${cm} outside ${ym.byteLength} bytes of memory`);
        const em = new DataView(ym, cm, Km);
        let Fm = 0;
        for (; Fm < Km;) {
          const Qm = Fm + Om,
            Xm = Qm <= Km ? em.getUint32(Fm + nm, !0) : -1;
          if (Xm < 0 || Xm > Km - Qm) return void this.crash(mm, `${xm} record at ${Fm} overruns its ${Km} bytes`);
          if (gm(em.getUint32(Fm, !0), em.getUint32(Fm + 4, !0), new Uint8Array(ym, cm + Qm, Xm), Fm), this.stopped) return;
          Fm = Qm + (0, am.He)(Xm)
        }
      }
      forEachEvent(mm) {
        if (this.stopped || null === this.lastHeader) return;
        const xm = this.headerView(),
          Qm = xm[am.qb.EventsPtr],
          Xm = xm[am.qb.EventsLen];
        if (0 === Xm) return;
        const Om = this.memory().buffer;
        if (Qm % 4 !== 0 || Qm + Xm > Om.byteLength) return void this.crash(Mm, `events of ${Xm} bytes at ${Qm} outside ${Om.byteLength} bytes of memory`);
        const nm = new DataView(Om, Qm, Xm);
        let gm = 0;
        for (; gm < Xm;) {
          const xm = gm + am.ab,
            Qm = xm <= Xm ? nm.getUint32(gm, !0) : -1,
            Om = Qm >>> 16;
          if (Qm < 0 || Om > Xm - xm) return void this.crash(Mm, `event record at ${gm} overruns its ${Xm} bytes`);
          mm(65535 & Qm, nm, xm, Om), gm = xm + (0, am.He)(Om)
        }
      }
      crashOn(mm, xm) {
        xm instanceof Xm.d ? this.crash(Mm, xm.message) : this.crash(mm, xm)
      }
      retire() {
        this.stopped = !0
      }
      crash(mm, xm) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: mm,
          error: xm,
          header: this.lastHeader
        }))
      }
      headerWord(mm) {
        return this.headerReadable() ? this.headerView()[mm] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(mm) {
        const xm = this.loadCountWords();
        return null !== xm && (mm.chunksReceived = xm[am.Pb.ChunksReceived], mm.chunksCancelled = this.headerView()[am.qb.ChunksCancelled], mm.chunksStored = xm[am.Pb.ChunksStored], mm.jobsSent = xm[am.Pb.JobsSent], mm.jobsDone = xm[am.Pb.JobsDone], mm.jobsInFlight = xm[am.Pb.JobsInFlight], mm.workersLive = xm[am.Pb.WorkersLive], mm.workersRetired = xm[am.Pb.WorkersRetired], !0)
      }
      readWorldgenCounts(mm) {
        const xm = this.loadCountWords();
        return null !== xm && (mm.results = xm[am.Pb.WorldgenResults], mm.workerMs = xm[am.Pb.WorldgenWorkerMs], mm.RK = xm[am.Pb.WorldgenKept], mm.replaced = xm[am.Pb.WorldgenReplaced], !0)
      }
      readFillCounts(mm) {
        const xm = this.loadCountWords();
        return null !== xm && (mm.chunksWanted = xm[am.Pb.ChunksWanted], mm.jobsOpen = xm[am.Pb.JobsInFlight] + xm[am.Pb.JobsQueued], mm.jobsDone = xm[am.Pb.JobsDone], !0)
      }
      readFirstViewChunks() {
        const mm = this.loadCountWords();
        return null === mm ? null : {
          received: mm[am.Pb.ChunksReceived],
          bQ: this.headerView()[am.qb.ChunksCancelled],
          stored: mm[am.Pb.ChunksStored],
          generated: mm[am.Pb.WorldgenResults],
          requestsWaiting: mm[am.Pb.RequestsWaiting],
          oldestRequestMs: mm[am.Pb.OldestRequestMs]
        }
      }
      readViewQueuedPrograms() {
        var mm, xm;
        const Qm = null !== (mm = null === (xm = this.loadCountWords()) || void 0 === xm ? void 0 : xm[am.Pb.ViewQueuedPrograms]) && void 0 !== mm ? mm : 0;
        return 0 === Qm ? null : Qm - 1
      }
      readFirstViewWait(mm, xm) {
        const Qm = this.loadCountWords();
        return null === Qm ? null : [Qm[am.Pb.FirstViewLinkMs], Qm[am.Pb.FirstViewTerrainMs], Qm[am.Pb.FirstViewHeldMs], Qm[am.Pb.FirstViewOtherMs], Qm[am.Pb.FirstViewGaps], Qm[am.Pb.FirstViewGapMs], mm, xm]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const mm = this.core.eF();
        if (0 === mm) return null;
        const xm = this.memory().buffer;
        return xm !== this.loadCountsBuffer && (this.loadCountsBuffer = xm, this.loadCounts = new Uint32Array(xm, mm, am.Lb)), this.loadCounts
      }
      headerView() {
        const mm = this.memory().buffer;
        return mm !== this.headerBuffer && (this.headerBuffer = mm, this.header = new Uint32Array(mm, this.core.oR(), am.ob)), this.header
      }
    }
  },
  42283: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Km,
      c: () => ym
    });
    var am = Qm(1588),
      Xm = Qm(6548),
      Om = Qm(42288);
    const nm = ["warm_cut", "warm_compiling", "warm_done", "warm_uncounted"];
    let gm = null,
      Ym = null,
      cm = !1;

    function Km(mm, xm) {
      mm !== Om.e.Joined ? (gm ??= xm, cm ||= null !== Ym) : Ym = xm
    }

    function ym(mm) {
      const xm = mm.webGpu ? (0, Xm.n)() : null;
      if (null === xm || null === gm || null === Ym) return;
      const Qm = Ym - gm;
      (0, am.C)(cm ? [{
        value: "warm_rejoined",
        amount: Qm
      }] : function(mm, xm, Qm) {
        if (!mm) return [{
          value: "warm_app",
          amount: Qm
        }];
        if (0 === xm.length) return [{
          value: "warm_unstarted",
          amount: Qm
        }];
        const [am, Xm, Om, gm] = xm, Ym = nm[am];
        if ("warm_uncounted" === Ym) return [{
          value: Ym,
          amount: Qm
        }];
        return [{
          value: Ym,
          amount: Qm
        }, {
          value: "warm_built",
          amount: Xm
        }, {
          value: "warm_view_ready",
          amount: gm
        }, {
          value: "warm_view_left",
          amount: Om - gm
        }]
      }("early" === xm, mm.takeJoinWarmCounts(), Qm))
    }
  },
  42288: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => am
    });
    const am = {
      Home: 0,
      Play: 1,
      Joined: 2
    }
  },
  42294: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      c: () => Om
    });
    var am = Qm(8265);
    let Xm = null;

    function Om(mm) {
      Xm = {
        scanned: !1
      };
      try {
        return mm()
      } finally {
        Xm = null
      }
    }

    function nm() {
      const mm = Xm;
      if (null === mm) return (0, am.d)();
      const xm = (0, am.d)(!mm.scanned);
      return mm.scanned = !0, xm
    }
  },
  42395: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => am
    });
    const am = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  42346: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => cm,
      f: () => nm,
      i: () => gm,
      m: () => Om
    });
    var am = Qm(6538),
      Xm = Qm(6531);

    function Om(mm) {
      return null !== mm && void 0 !== mm && mm.sunShadow ? "all" : null !== mm && void 0 !== mm && mm.airShadow ? "air" : "none"
    }

    function nm(mm, xm) {
      if (void 0 === mm.builtIn) return function(mm, xm) {
        const Qm = mm.filter((mm => (0, am.p)([mm], xm))),
          Xm = mm => Qm.some((xm => xm[mm]));
        return {
          sceneDepth: Xm("sceneDepth"),
          sunShadow: Xm("sunShadow"),
          airShadow: Xm("airShadow")
        }
      }(mm.variants, xm);
      return {
        sceneDepth: (0, Xm.j)(xm) && Xm.d[mm.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function gm(mm, xm) {
      return xm && function(mm) {
        return Ym.test(mm)
      }(mm) ? `${mm}_spot` : mm
    }
    const Ym = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function cm(mm) {
      if (void 0 === mm.builtIn) return "compiled";
      const xm = mm.plantless ? "builtin_plantless" : "builtin",
        Qm = (0, Xm.i)(mm.builtIn);
      return 0 === Qm ? xm : `${xm}_levers${Qm}`
    }
  },
  41938: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => gm,
      c: () => Om,
      d: () => cm
    });
    var am = Qm(10);
    const Xm = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Om(mm) {
      if (mm instanceof WebAssembly.RuntimeError) return !0;
      const xm = mm instanceof Error ? mm.stack : void 0;
      return "string" === typeof xm && Xm.test(xm)
    }
    const nm = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function gm(mm) {
      var xm;
      let Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(mm instanceof Error) || !nm.test(mm.message)) return {};
      if (!("detached" in Qm)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, am.U)(null === (xm = (0, am.M)(Qm, "detached")) || void 0 === xm ? void 0 : xm.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Ym = 500;

    function cm(mm) {
      let xm = "[object Object]";
      try {
        xm = String(mm)
      } catch {}
      if ("[object Object]" !== xm) return xm;
      try {
        var Qm, am;
        return null !== (Qm = null === (am = JSON.stringify(mm)) || void 0 === am ? void 0 : am.slice(0, Ym)) && void 0 !== Qm ? Qm : xm
      } catch {
        return xm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);