export const id = 308;
export const ids = [308];
export const modules = {
  42403: (mm, Hm, Um) => {
    function dm(mm, Hm, Um) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(mm, Hm).getContext("2d", Um);
      const dm = document.createElement("canvas");
      return dm.width = mm, dm.height = Hm, dm.getContext("2d", Um)
    }

    function xm(mm, Hm) {
      return mm.getContext("2d", Hm)
    }
    Um.d(Hm, {
      e: () => xm,
      h: () => dm
    })
  },
  42685: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm
    });
    const dm = 1 << 20,
      xm = 1 << 21,
      Am = 1024,
      Dm = 2048;

    function Bm(mm, Hm, Um) {
      const Bm = mm + dm,
        Pm = Hm + Am,
        Lm = Um + dm;
      return Bm < 0 || Bm >= xm || Lm < 0 || Lm >= xm || Pm < 0 || Pm >= Dm ? -1 : (Bm * xm + Lm) * Dm + Pm
    }
  },
  42682: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm,
      f: () => Dm,
      j: () => xm,
      n: () => Am,
      p: () => Fm,
      q: () => Lm,
      s: () => Pm,
      v: () => Bm
    });
    Um(6413);
    Um(42685);

    function dm(mm) {}

    function xm(mm) {}

    function Am(mm) {}

    function Dm(mm) {}

    function Bm(mm) {}

    function Pm(mm, Hm, Um) {}

    function Lm(mm) {}

    function Fm(mm) {}
  },
  42671: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Qm,
      f: () => im,
      i: () => nm,
      k: () => Jm,
      n: () => um,
      r: () => Km,
      s: () => pm,
      w: () => Mm,
      A: () => Cm,
      B: () => Wm,
      D: () => Xm,
      H: () => gm,
      J: () => Ym,
      N: () => Tm,
      P: () => Sm
    });
    var dm = Um(8570),
      xm = Um(42680),
      Am = (Um(42682), Um(8));
    class Dm {
      constructor(mm, Hm) {
        this.memory = mm, this.access = Hm, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Am.j(0), this.f32 = new Am.f(0), this.u8 = new Am.b(0), this.dataView = new Am.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Am.L)(this.memory()), this.u32 = new Am.j(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Am.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Am.b(this.buffer, this.ptr, this.capacity), this.dataView = new Am.i(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Am.L)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(mm) {
        return !!this.fits(mm) || (this.dropped++, !1)
      }
      fits(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Um = Hm + mm;
        return Um <= this.capacity || Um <= dm.ad && 0 !== this.access.reserve(Um) && (this.refresh(), Um <= this.capacity)
      }
      consume(mm) {
        const Hm = this.cursor - mm;
        Hm > 0 && mm > 0 && (this.ensureViews(), this.u8.copyWithin(0, mm, this.cursor)), this.cursor = Hm > 0 ? Hm : 0
      }
      writeRecord(mm, Hm, Um, xm, Am) {
        if (!this.room(dm.Ab)) return !1;
        const Dm = this.cursor >>> 2;
        return this.u32[Dm] = 65535 & mm | (65535 & Hm) << 16, this.f32[Dm + 1] = Um, this.f32[Dm + 2] = xm, this.u32[Dm + 3] = Am >>> 0, this.cursor += dm.Ab, !0
      }
      writeOptions(mm, Hm) {
        const Um = Hm.byteLength,
          xm = dm.Ab + (0, dm.Pe)(Um);
        if (!this.fits(xm)) return !1;
        const Am = this.cursor,
          Dm = Am >>> 2;
        this.u32[Dm] = dm.Db.Options, this.u32[Dm + 1] = Um, this.u32[Dm + 2] = 0, this.u32[Dm + 3] = mm >>> 0;
        const Bm = Am + dm.Ab;
        return this.u8.set(Hm, Bm), this.u8.fill(0, Bm + Um, Am + xm), this.cursor += xm, !0
      }
      writeWorkerRecord(mm, Hm, Um, xm, Am, Dm) {
        const Bm = Dm.byteLength,
          Pm = dm.de + (0, dm.Pe)(Bm);
        if (Bm > dm.ae) return this.dropped++, !1;
        if (!this.room(Pm)) return !1;
        const Lm = this.cursor,
          Fm = Lm >>> 2;
        this.u32[Fm] = mm >>> 0, this.u32[Fm + 1] = 65535 & Hm | (65535 & Um) << 16, this.u32[Fm + 2] = xm >>> 0, this.u32[Fm + 3] = Am >>> 0, this.u32[Fm + 4] = Bm;
        const hm = Lm + dm.de;
        return this.u8.set(Dm, hm), this.u8.fill(0, hm + Bm, Lm + Pm), this.cursor += Pm, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(mm, Hm) {
        return this.writeNet(dm.oc.Frame, mm, Hm)
      }
      writeOpen(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(dm.oc.Open, mm, Pm(Hm))
      }
      writeClose(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(dm.oc.Close, mm, Pm(Hm))
      }
      writeNet(mm, Hm, Um) {
        const xm = Um.byteLength,
          Am = dm.kc + (0, dm.Pe)(xm);
        if (xm > dm.fc) return this.dropped++, !1;
        if (!this.room(Am)) return !1;
        const Dm = this.cursor;
        this.u32[Dm >>> 2] = xm, this.u32[1 + (Dm >>> 2)] = (0, dm.Me)(mm, Hm);
        const Bm = Dm + dm.kc;
        return this.u8.set(Um, Bm), this.u8.fill(0, Bm + xm, Dm + Am), this.cursor += Am, !0
      }
      Lb(mm, Hm, Um) {
        const xm = dm.y + (0, dm.Pe)(Um);
        if (!this.room(xm)) return -1;
        const Am = this.cursor;
        this.u32[Am >>> 2] = 65535 & mm | (65535 & Hm) << 16, this.u32[1 + (Am >>> 2)] = Um;
        const Dm = Am + dm.y;
        return this.u8.fill(0, Dm, Am + xm), this.cursor += xm, Dm
      }
      growForCmd(mm) {
        return this.fits(dm.y + (0, dm.Pe)(mm), 0)
      }
      writeCmd(mm, Hm, Um) {
        const dm = this.Lb(mm, Hm, Um.byteLength);
        return !(dm < 0) && (this.u8.set(Um, dm), !0)
      }
      copyWritten(mm, Hm) {
        return this.ensureViews(), this.u8.slice(mm, mm + Hm)
      }
    }
    const Bm = new Am.b(0);

    function Pm(mm) {
      if (0 === mm) return Bm;
      const Hm = new Am.b(dm.jc);
      for (let Um = 0; Um < dm.jc; Um++) Hm[Um] = mm >>> 8 * Um & 255;
      return Hm
    }
    class Lm {
      constructor(mm, Hm) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Dm(Hm, {
          ptr: () => mm.wa(),
          capacity: () => mm.h_(),
          reserve: Hm => mm.R0(Hm)
        }), this.net = new Dm(Hm, {
          ptr: () => mm.v_(),
          capacity: () => mm.q_(),
          reserve: Hm => mm.K9(Hm)
        }), this.worker = new Dm(Hm, {
          ptr: () => mm.nmm(),
          capacity: () => mm.Cmm(),
          reserve: Hm => mm.G9(Hm)
        }), this.cmd = new Dm(Hm, {
          ptr: () => mm.N7(),
          capacity: () => mm.I5(),
          reserve: Hm => mm.o5(Hm)
        })
      }
      reset(mm, Hm, Um) {
        this.input.consume(mm), this.worker.consume(Hm), this.cmd.consume(Um)
      }
    }
    var Fm = Um(6461),
      hm = Um(42687),
      bm = Um(42696),
      am = Um(42338),
      km = Um(4943),
      Rm = Um(8564),
      lm = Um(42704);
    const Im = 1 << 24,
      Nm = "coreFrame",
      sm = "fatalStatus",
      pm = "otherCall",
      Mm = "coreRings",
      Km = "netIn",
      Qm = "abi",
      qm = "netOut",
      cm = "workerOut",
      Xm = "worldgenHost",
      tm = "eventWalker",
      jm = "netEvent",
      Zm = "envEvent",
      Cm = "sharedTables",
      nm = "inputAction",
      om = "frameSends",
      zm = new Set([tm, jm, Zm, om, nm, Cm]),
      Jm = "wasmMemory",
      um = "meshHost";

    function Tm(mm, Hm) {
      mm.forEachWorkerOut(((Um, xm, Am) => {
        if ((0, dm.Ce)(Um)) try {
          var Dm;
          null === (Dm = Hm.worldgen) || void 0 === Dm || Dm.take(Um, Am)
        } catch (Pm) {
          mm.crash(Xm, Pm)
        } else try {
          var Bm;
          null === (Bm = Hm.mesh) || void 0 === Bm || Bm.take(Um, xm, Am)
        } catch (Pm) {
          mm.crash(um, Pm)
        }
      }))
    }
    const em = 1048576;

    function Sm(mm, Hm) {
      let Um = !1;
      const dm = () => {
        Um = !1, Hm()
      };
      return () => {
        !Um && mm.cursor >= em && (Um = !0, queueMicrotask(dm))
      }
    }
    const rm = new Set([sm, pm, Xm, um]);

    function gm(mm) {
      return zm.has(mm.site) ? mm.error instanceof WebAssembly.RuntimeError || (0, xm.j)(mm.error) : !rm.has(mm.site) && mm.error instanceof Error
    }
    const ym = "events",
      Em = [],
      Vm = "debugLog",
      Wm = "terrainTextures",
      Om = "setShaderPack",
      fm = "sunShadowTextures",
      Gm = "joinWarm",
      wm = new TextDecoder;

    function Ym(mm, Hm) {
      const {
        site: Um,
        error: xm,
        header: Am
      } = mm, Dm = Am ? (0, dm.we)(Am.lastError) : "noFrame", Bm = `CORE-${Um===sm?Dm:Um}`, Pm = null === xm || void 0 === xm ? "" : ` ${(0,am.g)(xm)}`, Lm = {
        site: Um,
        wasmBuild: Hm.wasm,
        clientVersion: Hm.client
      };
      return Am && (Lm.status = String(Am.status), Lm.lastError = Dm, Lm.lastErrorCode = String(Am.lastError), Lm.lastErrorDetail = String(Am.lastErrorDetail), Lm.errorCount = String(Am.errorCount), Lm.frameIndex = String(Am.frameIndex), Lm.tickIndex = String(Am.tickIndex)), {
        code: Bm,
        message: `core ${Um}, last error ${Dm};${Pm}`,
        details: Lm
      }
    }
    class im {
      constructor(mm, Hm, Um) {
        let dm = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = mm, this.memory = Hm, this.handlers = Um, this.webGpu = dm, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Em,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Lm(mm, Hm)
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
          return this.core.B_(mm)
        } catch (Hm) {
          return this.crash(Nm, Hm), !1
        }
      }
      renderMid(mm) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return dm.Vb.Refused;
        try {
          return this.core.Uk(mm, this.rings.input.cursor)
        } catch (Hm) {
          return this.crash(Nm, Hm), dm.Vb.Refused
        }
      }
      midRefusal(mm) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.Q_) return Im;
        try {
          return this.core.Q_(mm)
        } catch (Hm) {
          return this.crash(Nm, Hm), Im
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(mm, Hm) {
        var Um;
        let Am = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Dm,
          net: Bm,
          worker: Pm,
          cmd: Lm
        } = this.rings, Fm = Bm.cursor, hm = Hm && !this.drawsHeld;
        let bm = dm.T.Fatal;
        const am = Dm.cursor,
          km = Pm.cursor,
          Im = Lm.cursor;
        let pm, Mm = null;
        const Qm = this.handlers.onSends;
        try {
          const Hm = (hm ? dm.nb.Draws : 0) | (Am ? dm.nb.NetAll : 0) | (Qm ? dm.nb.StopForSends : 0);
          bm = (0, lm.e)((() => {
            let Um = this.core.frame(mm, am, Bm.cursor, km, Hm, Im);
            for (; Um === dm.Bd && Qm;) {
              var xm;
              if (pm ??= null === (xm = this.gameHost) || void 0 === xm ? void 0 : xm.takeFault(), void 0 === pm && !this.takeSends(Qm)) return dm.T.Fatal;
              Um = this.core.Fk()
            }
            return Um
          }))
        } catch (ym) {
          Mm = {
            error: ym
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, pm ??= null === (Um = this.gameHost) || void 0 === Um ? void 0 : Um.takeFault();
        const qm = this.stopped || null !== Mm || void 0 !== pm;
        this.rings.reset(qm ? Dm.cursor : am, qm ? Pm.cursor : km, qm ? Lm.cursor : Im);
        const cm = null === Mm && void 0 === pm,
          Xm = cm && !this.stopped && bm === dm.T.Fatal && 0 === this.core.F_(),
          Zm = cm && !Xm ? this.headerView() : null,
          Cm = Xm ? {
            ...null !== (nm = this.lastHeader) && void 0 !== nm ? nm : (0, dm.Re)(new Uint32Array(dm.tb)),
            status: dm.T.Fatal,
            lastError: dm.Q.CoreBusy,
            lastErrorDetail: 0
          } : null === Zm ? null : (0, dm.Re)(Zm);
        var nm;
        null !== Cm && (this.lastHeader = Cm);
        const om = null !== Cm && bm !== dm.T.Fatal,
          zm = om && null !== Zm ? Zm[dm.ub.NetInKept] : 0,
          Jm = om && zm <= Fm && zm % 4 === 0 ? zm : null;
        var um, Tm;
        null !== Cm && null !== Jm && bm === dm.T.Errors && (null === (um = (Tm = this.handlers).onErrors) || void 0 === um || um.call(Tm, Cm));
        const em = null === Jm ? Em : this.readEvents(Fm);
        if (Bm.consume(Fm - (null !== Jm && void 0 !== Jm ? Jm : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== Jm && void 0 !== Jm ? Jm : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Mm) return this.crash(Nm, void 0 === pm || pm instanceof xm.b ? Mm.error : pm), !1;
        if (void 0 !== pm || null === Cm) return this.crashOn(Nm, pm), !1;
        if (Xm) return this.crash(sm, null), !1;
        const Sm = this.headerView()[dm.ub.FrameDraw];
        if (this.lastFrameKind = (0, Rm.h)(hm, Sm), bm === dm.T.Fatal) return this.crash(sm, null), !1;
        if (null === Jm) return this.crash(Km, `the core kept ${zm} of ${Fm} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const mm = this.frameEvents,
            Hm = this.headerView();
          mm.ptr = Hm[dm.ub.EventsPtr], mm.len = Hm[dm.ub.EventsLen], mm.net = em, mm.kind = this.lastFrameKind;
          try {
            this.eventWalker(mm)
          } catch (ym) {
            return this.crashOn(tm, ym), !1
          }
          return this.handEnvEvents()
        }
        for (const dm of em) {
          if (this.stopped) return !1;
          try {
            var rm, gm;
            null === (rm = (gm = this.handlers).onNetEvent) || void 0 === rm || rm.call(gm, dm)
          } catch (ym) {
            return this.crashOn(jm, ym), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Am of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var mm, Hm;
            null === (mm = (Hm = this.handlers).onReconnectGrace) || void 0 === mm || mm.call(Hm, Am)
          } catch (xm) {
            return this.crashOn(jm, xm), !1
          }
        }
        for (const Am of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Um, dm;
            null === (Um = (dm = this.handlers).onEnvEvent) || void 0 === Um || Um.call(dm, Am)
          } catch (xm) {
            return this.crashOn(Zm, xm), !1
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
          const Hm = this.unsentUiPrefs;
          Hm && mm.writeRecord(dm.Db.UiPrefs, 0, Hm.nametagCutDistance, 0, (0, dm.Se)(Hm)) && (this.unsentUiPrefs = null);
          const Um = this.unsentEnvPrefs;
          Um && mm.writeRecord(dm.Db.EnvPrefs, (0, dm.ye)(Um), Um.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const xm = this.unsentLookPrefs;
          xm && mm.writeRecord(dm.Db.Sensitivity, 0, xm.mouse, xm.touch, (0, km.f)(xm.fovPercent)) && (this.unsentLookPrefs = null);
          let Am = 0;
          for (const {
              aux: dm,
              payload: Dm
            }
            of this.unsentOptions) {
            if (!mm.writeOptions(dm, Dm)) {
              if (mm.cursor > 0) break;
              this.optionsDropped++
            }
            Am++
          }
          Am > 0 && this.unsentOptions.splice(0, Am)
        } catch (Hm) {
          return this.crash(Mm, Hm), !1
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
      queueOptions(mm, Hm) {
        return !this.isStopped && (Hm.byteLength > dm.sc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: mm,
          payload: Hm
        }), !0))
      }
      setChunkCap(mm) {
        return this.callCore("setChunkCap", null, (Hm => Hm.Lmm(mm)))
      }
      shedMemory(mm) {
        const Hm = this.callCore("shedMemory", null, (Hm => Hm.qmm(mm)));
        return 0 === Hm ? null : Hm
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (mm => {
          mm.S_()
        }))
      }
      addDistanceInUse() {
        const mm = this.callCore("addDistanceInUse", null, (mm => mm.aY()));
        return 0 === mm ? null : mm
      }
      setChunkAddDistance(mm, Hm) {
        return this.callCore("setChunkAddDistance", !1, (Um => Um.Pmm(mm, Hm)))
      }
      setGameHost(mm) {
        return this.callCore("setGameHost", !1, (Hm => (Hm.x_(mm), this.gameHost = mm, !0)))
      }
      setAntiCheatProbes(mm) {
        return this.callCore("setAntiCheatProbes", !1, (Hm => Hm.Amm(mm)))
      }
      setAmbientOcclusion(mm) {
        this.callCore("setAmbientOcclusion", void 0, (Hm => {
          Hm.xmm(mm)
        }))
      }
      setPoseLod(mm) {
        this.callCore("setPoseLod", void 0, (Hm => {
          Hm.amm(mm)
        }))
      }
      setReleaseHiddenDayNight(mm) {
        this.callCore("setReleaseHiddenDayNight", void 0, (Hm => {
          Hm.jW(mm)
        }))
      }
      setAmbient(mm) {
        this.callCore("setAmbient", void 0, (Hm => {
          Hm.Dk(mm)
        }))
      }
      setDebugLog(mm, Hm) {
        this.callCore(Vm, void 0, (Um => {
          Um.xk(mm, Hm)
        }))
      }
      takeDebugLog(mm) {
        return this.callCore(Vm, [], (Hm => Hm.Ak(mm)))
      }
      setTextureLayers(mm) {
        return this.callCore("setTextureLayers", !1, (Hm => Hm.Kmm(mm)))
      }
      setBlockColours(mm) {
        let {
          blocks: Hm,
          counts: Um,
          values: dm
        } = mm;
        return this.callCore("setBlockColours", !1, (mm => mm.FW(Hm, Um, dm)))
      }
      terrainTextureNames() {
        return this.callCore(Wm, [], (mm => mm.Zmm()))
      }
      setTerrainTextures(mm, Hm, Um, dm) {
        return this.callCore(Wm, !1, (xm => xm.pmm(mm, Um, Hm, dm)))
      }
      setShaderPack(mm, Hm, Um, dm, xm, Am) {
        return this.callCore(Om, !1, (Dm => {
          var Bm, Pm;
          return null !== (Bm = null === (Pm = Dm.lmm) || void 0 === Pm ? void 0 : Pm.call(Dm, mm, Hm, Um, dm, xm, Am)) && void 0 !== Bm && Bm
        }))
      }
      setShaderPackPreset(mm, Hm) {
        return this.callCore(Om, !1, (Um => {
          var dm, xm;
          return null !== (dm = null === (xm = Um.JC) || void 0 === xm ? void 0 : xm.call(Um, mm, Hm)) && void 0 !== dm && dm
        }))
      }
      setShaderPackSeconds(mm) {
        return this.callCore(Om, !1, (Hm => !!Hm.Imm && (Hm.Imm(mm), !0)))
      }
      warmBeforeJoin(mm, Hm, Um) {
        (0, hm.c)(Hm, performance.now()), Hm !== bm.d.Joined && ((0, Fm.q)(this.webGpu), (0, Fm.c)(this.webGpu)) || this.callCore(Gm, void 0, (dm => {
          var xm;
          null === (xm = dm.m_) || void 0 === xm || xm.call(dm, mm, Hm, Um)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Gm, null, (mm => {
          var Hm, Um;
          return null !== (Hm = null === (Um = mm.U_) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : null
        }))
      }
      takeJoinWarmCounts() {
        return this.callCore(Gm, new Uint32Array, (mm => {
          var Hm, Um;
          return null !== (Hm = null === (Um = mm.yI) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : new Uint32Array
        }))
      }
      takeHeldRows() {
        return this.callCore(pm, [], (mm => {
          var Hm, Um;
          return null !== (Hm = null === (Um = mm.Xmm) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(fm, null, (mm => {
          var Hm, Um;
          return null !== (Hm = null === (Um = mm.cmm) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : null
        }))
      }
      setSunShadowTexture(mm, Hm, Um, dm, xm) {
        this.callCore(fm, void 0, (Am => {
          var Dm;
          null === (Dm = Am.Nmm) || void 0 === Dm || Dm.call(Am, mm, Hm, Um, dm, xm)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(fm, [], (mm => {
          var Hm, Um;
          return null !== (Hm = null === (Um = mm.tmm) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(fm, null, (mm => {
          var Hm, Um;
          return null !== (Hm = null === (Um = mm.vmm) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(pm, null, (mm => {
          var Hm, Um;
          return null !== (Hm = null === (Um = mm.Qmm) || void 0 === Um ? void 0 : Um.call(mm)) && void 0 !== Hm ? Hm : null
        }))
      }
      callCore(mm, Hm, Um) {
        if (this.stopped) return Hm;
        try {
          return Um(this.core)
        } catch (dm) {
          return this.crash(mm, dm), Hm
        }
      }
      readEvents(mm) {
        this.netOffsets.length = 0;
        const Hm = this.headerView(),
          Um = Hm[dm.ub.EventsPtr],
          xm = Hm[dm.ub.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === xm) return Em;
        const Am = [],
          Dm = this.memory().buffer;
        if (Um % 4 !== 0 || Um + xm > Dm.byteLength) return this.crash(ym, `events of ${xm} bytes at ${Um} outside ${Dm.byteLength} bytes of memory`), Em;
        const Bm = new DataView(Dm, Um, xm),
          Pm = this.rings.net,
          Lm = (Hm, Um) => Hm + Um <= mm ? Pm.copyWritten(Hm, Um) : null;
        let Fm = 0;
        for (; Fm < xm;) {
          const mm = Fm + dm.cb,
            Hm = mm <= xm ? Bm.getUint32(Fm, !0) : -1,
            Pm = Hm >>> 16;
          if (Hm < 0 || Pm > xm - mm) return this.crash(ym, `event record at ${Fm} overruns its ${xm} bytes`), Em;
          const tm = 65535 & Hm,
            jm = Hm => Bm.getUint32(mm + 4 * Hm, !0);
          if (tm === dm.gb.RawMessage) {
            const mm = Pm >= dm.bd.BYTES ? 65535 & jm(1) : -1,
              Hm = mm === dm.bd.STRING_TYPE,
              Um = Pm === (Hm ? dm.bd.STRING_TYPE_BYTES : dm.bd.BYTES) ? Lm(jm(2), jm(3)) : null,
              xm = Hm && Um ? Lm(jm(4), jm(5)) : null;
            if (!Um || Hm && !xm) return this.crash(ym, `RawMessage at ${Fm} of ${Pm} bytes names bytes outside net-in`), Em;
            this.netOffsets.push(Fm), Am.push({
              type: "message",
              conn: jm(0),
              BB: mm,
              payloadKind: jm(1) >>> 16,
              payload: Um,
              stringType: xm ? wm.decode(xm) : null
            })
          } else if (tm === dm.gb.CoreErrors) {
            var hm, bm;
            const mm = Pm >= 4 ? jm(0) : -1;
            if (mm < 0 || mm > dm.M.PAIRS_MAX || Pm !== 4 * (dm.M.FIXED_WORDS + dm.M.PAIR_WORDS * mm)) return this.crash(ym, `CoreErrors at ${Fm} of ${Pm} bytes`), Em;
            const Hm = [];
            for (let Um = 0; Um < mm; Um++) Hm.push({
              code: jm(1 + 2 * Um),
              detail: jm(2 + 2 * Um)
            });
            null === (hm = (bm = this.handlers).onCoreErrors) || void 0 === hm || hm.call(bm, Hm, jm(1 + 2 * mm))
          } else if (tm === dm.gb.RenderReload) {
            var am, km;
            if (Pm !== dm.id.BYTES) return this.crash(ym, `RenderReload at ${Fm} of ${Pm} bytes`), Em;
            null === (am = (km = this.handlers).onRenderReload) || void 0 === am || am.call(km, jm(0), jm(1), jm(2))
          } else if (tm === dm.gb.JoinPreloadEnded) {
            var Rm, lm;
            if (Pm !== dm.Hb.BYTES) return this.crash(ym, `JoinPreloadEnded at ${Fm} of ${Pm} bytes`), Em;
            null === (Rm = (lm = this.handlers).onJoinPreloadEnded) || void 0 === Rm || Rm.call(lm, {
              chunks: jm(dm.Hb.CHUNKS),
              bytes: jm(dm.Hb.BYTES_HELD),
              asked: jm(dm.Hb.ASKED),
              replaced: jm(dm.Hb.REPLACED),
              dropped: jm(dm.Hb.DROPPED)
            })
          } else if (tm === dm.gb.Images) {
            var Im, Nm;
            null === (Im = (Nm = this.handlers).onImages) || void 0 === Im || Im.call(Nm, new Uint8Array(Dm.slice(Um + mm, Um + mm + Pm)))
          } else if (tm === dm.gb.ModelRequests)
            for (let Um = 0; Um < Pm >>> 2; Um++) {
              var sm, pm;
              null === (sm = (pm = this.handlers).onModelRequest) || void 0 === sm || sm.call(pm, jm(Um))
            } else if (tm === dm.gb.ModelTaken) {
              var Mm, Km;
              if (Pm < 4) return this.crash(ym, `ModelTaken at ${Fm} of ${Pm} bytes`), Em;
              const mm = new Uint32Array((Pm >>> 2) - 1);
              for (let Hm = 0; Hm < mm.length; Hm++) mm[Hm] = jm(1 + Hm);
              null === (Mm = (Km = this.handlers).onModelTaken) || void 0 === Mm || Mm.call(Km, jm(0), mm)
            } else if (tm === dm.gb.TerrainTexturesWanted) {
            var Qm, qm;
            if (0 !== Pm) return this.crash(ym, `TerrainTexturesWanted at ${Fm} of ${Pm} bytes`), Em;
            null === (Qm = (qm = this.handlers).onTerrainTexturesWanted) || void 0 === Qm || Qm.call(qm)
          } else if (tm === dm.gb.KeepAliveDue) {
            var cm, Xm;
            if (Pm > dm.Ib) return this.crash(ym, `KeepAliveDue at ${Fm} of ${Pm} bytes`), Em;
            null === (cm = (Xm = this.handlers).onKeepAlive) || void 0 === cm || cm.call(Xm, new Uint8Array(Dm, Um + mm, Pm).slice())
          } else if (tm === dm.gb.ConnectionState) {
            if (Pm !== dm.A) return this.crash(ym, `ConnectionState at ${Fm} of ${Pm} bytes`), Em;
            this.netOffsets.push(Fm), Am.push({
              type: "connection",
              conn: jm(0),
              phase: jm(1),
              code: 0 | jm(2)
            })
          } else if (tm === dm.gb.EnvLighting || tm === dm.gb.SkyImages) {
            if (Pm !== (tm === dm.gb.EnvLighting ? dm._ : dm.Hd)) return this.crash(ym, `event ${tm} at ${Fm} of ${Pm} bytes`), Em;
            this.envEvents.push({
              kind: tm,
              payload: new Uint8Array(Dm.slice(Um + mm, Um + mm + Pm))
            })
          } else if (tm === dm.gb.ReconnectGrace) {
            if (Pm !== dm.Ec) return this.crash(ym, `ReconnectGrace at ${Fm} of ${Pm} bytes`), Em;
            const mm = jm(2);
            this.graceEvents.push({
              conn: jm(0),
              graceMs: jm(1),
              sessionBased: 0 !== (mm & dm.cd.SessionBased),
              replayOffer: 0 !== (mm & dm.cd.ReplayOffer)
            })
          }
          Fm = mm + (0, dm.Pe)(Pm)
        }
        return Am
      }
      takeSends(mm) {
        this.atSendsStop = !0;
        try {
          mm()
        } catch (Hm) {
          this.crashOn(om, Hm)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(mm) {
        this.forEachOut(qm, "net-out", dm.ub.NetOutPtr, dm.ub.NetOutLen, dm.kc, 0, ((Hm, Um, xm, Am) => {
          const Dm = (0, dm.Ie)(Um);
          Dm === dm.oc.Frame ? mm((0, dm.Ee)(Um), xm) : this.crash(qm, `net-out record at ${Am} is kind ${Dm}, not a frame`)
        }))
      }
      forEachWorkerOut(mm) {
        this.forEachOut(cm, "worker-out", dm.ub.WorkerOutPtr, dm.ub.WorkerOutLen, dm.Yd, 4, ((Hm, Um, xm, Am) => {
          const Dm = 255 & Hm,
            Bm = Dm === dm.me.Init ? this.initOf(xm, Am) : xm;
          null !== Bm && mm(Dm, Hm >>> 8 & 16777215, Bm)
        }))
      }
      initOf(mm, Hm) {
        const Um = this.memory().buffer;
        if (mm.byteLength !== dm.vb) return this.crash(cm, `worker-out Init record at ${Hm} is ${mm.byteLength} bytes, not a view`), null;
        const xm = new DataView(mm.buffer, mm.byteOffset, dm.vb),
          Am = xm.getUint32(0, !0),
          Dm = xm.getUint32(4, !0);
        return Am + Dm > Um.byteLength ? (this.crash(cm, `worker-out Init record at ${Hm} names ${Dm} bytes at ${Am} outside ${Um.byteLength} bytes of memory`), null) : new Uint8Array(Um, Am, Dm)
      }
      forEachOut(mm, Hm, Um, xm, Am, Dm, Bm) {
        if (!this.headerReadable()) return;
        const Pm = this.headerView(),
          Lm = Pm[Um],
          Fm = Pm[xm];
        if (0 === Fm) return;
        const hm = this.memory().buffer;
        if (Lm % 4 !== 0 || Lm + Fm > hm.byteLength) return void this.crash(mm, `${Hm} of ${Fm} bytes at ${Lm} outside ${hm.byteLength} bytes of memory`);
        const bm = new DataView(hm, Lm, Fm);
        let am = 0;
        for (; am < Fm;) {
          const Um = am + Am,
            xm = Um <= Fm ? bm.getUint32(am + Dm, !0) : -1;
          if (xm < 0 || xm > Fm - Um) return void this.crash(mm, `${Hm} record at ${am} overruns its ${Fm} bytes`);
          if (Bm(bm.getUint32(am, !0), bm.getUint32(am + 4, !0), new Uint8Array(hm, Lm + Um, xm), am), this.stopped) return;
          am = Um + (0, dm.Pe)(xm)
        }
      }
      forEachEvent(mm) {
        if (this.stopped || null === this.lastHeader) return;
        const Hm = this.headerView(),
          Um = Hm[dm.ub.EventsPtr],
          xm = Hm[dm.ub.EventsLen];
        if (0 === xm) return;
        const Am = this.memory().buffer;
        if (Um % 4 !== 0 || Um + xm > Am.byteLength) return void this.crash(ym, `events of ${xm} bytes at ${Um} outside ${Am.byteLength} bytes of memory`);
        const Dm = new DataView(Am, Um, xm);
        let Bm = 0;
        for (; Bm < xm;) {
          const Hm = Bm + dm.cb,
            Um = Hm <= xm ? Dm.getUint32(Bm, !0) : -1,
            Am = Um >>> 16;
          if (Um < 0 || Am > xm - Hm) return void this.crash(ym, `event record at ${Bm} overruns its ${xm} bytes`);
          mm(65535 & Um, Dm, Hm, Am), Bm = Hm + (0, dm.Pe)(Am)
        }
      }
      crashOn(mm, Hm) {
        Hm instanceof xm.b ? this.crash(ym, Hm.message) : this.crash(mm, Hm)
      }
      retire() {
        this.stopped = !0
      }
      crash(mm, Hm) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: mm,
          error: Hm,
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
        const Hm = this.loadCountWords();
        return null !== Hm && (mm.chunksReceived = Hm[dm.Qb.ChunksReceived], mm.chunksCancelled = this.headerView()[dm.ub.ChunksCancelled], mm.chunksStored = Hm[dm.Qb.ChunksStored], mm.jobsSent = Hm[dm.Qb.JobsSent], mm.jobsDone = Hm[dm.Qb.JobsDone], mm.jobsInFlight = Hm[dm.Qb.JobsInFlight], mm.workersLive = Hm[dm.Qb.WorkersLive], mm.workersRetired = Hm[dm.Qb.WorkersRetired], !0)
      }
      readWorldgenCounts(mm) {
        const Hm = this.loadCountWords();
        return null !== Hm && (mm.results = Hm[dm.Qb.WorldgenResults], mm.workerMs = Hm[dm.Qb.WorldgenWorkerMs], mm.Gh = Hm[dm.Qb.WorldgenKept], mm.replaced = Hm[dm.Qb.WorldgenReplaced], !0)
      }
      readFillCounts(mm) {
        const Hm = this.loadCountWords();
        return null !== Hm && (mm.chunksWanted = Hm[dm.Qb.ChunksWanted], mm.jobsOpen = Hm[dm.Qb.JobsInFlight] + Hm[dm.Qb.JobsQueued], mm.jobsDone = Hm[dm.Qb.JobsDone], !0)
      }
      readFirstViewChunks() {
        const mm = this.loadCountWords();
        return null === mm ? null : {
          received: mm[dm.Qb.ChunksReceived],
          Pm: this.headerView()[dm.ub.ChunksCancelled],
          stored: mm[dm.Qb.ChunksStored],
          generated: mm[dm.Qb.WorldgenResults],
          requestsWaiting: mm[dm.Qb.RequestsWaiting],
          oldestRequestMs: mm[dm.Qb.OldestRequestMs]
        }
      }
      readViewQueuedPrograms() {
        var mm, Hm;
        const Um = null !== (mm = null === (Hm = this.loadCountWords()) || void 0 === Hm ? void 0 : Hm[dm.Qb.ViewQueuedPrograms]) && void 0 !== mm ? mm : 0;
        return 0 === Um ? null : Um - 1
      }
      readFirstViewWait(mm, Hm) {
        const Um = this.loadCountWords();
        return null === Um ? null : [Um[dm.Qb.FirstViewLinkMs], Um[dm.Qb.FirstViewTerrainMs], Um[dm.Qb.FirstViewHeldMs], Um[dm.Qb.FirstViewOtherMs], Um[dm.Qb.FirstViewGaps], Um[dm.Qb.FirstViewGapMs], mm, Hm]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const mm = this.core.dk();
        if (0 === mm) return null;
        const Hm = this.memory().buffer;
        return Hm !== this.loadCountsBuffer && (this.loadCountsBuffer = Hm, this.loadCounts = new Uint32Array(Hm, mm, dm.Mb)), this.loadCounts
      }
      headerView() {
        const mm = this.memory().buffer;
        return mm !== this.headerBuffer && (this.headerBuffer = mm, this.header = new Uint32Array(mm, this.core.F_(), dm.tb)), this.header
      }
    }
  },
  42687: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm,
      e: () => hm
    });
    var dm = Um(1603),
      xm = Um(6461),
      Am = Um(42696);
    const Dm = ["warm_cut", "warm_compiling", "warm_done", "warm_uncounted"];
    let Bm = null,
      Pm = null,
      Lm = !1;

    function Fm(mm, Hm) {
      mm !== Am.d.Joined ? (Bm ??= Hm, Lm ||= null !== Pm) : Pm = Hm
    }

    function hm(mm) {
      const Hm = mm.webGpu ? (0, xm.k)() : null;
      if (null === Hm || null === Bm || null === Pm) return;
      const Um = Pm - Bm;
      (0, dm.D)(Lm ? [{
        value: "warm_rejoined",
        amount: Um
      }] : function(mm, Hm, Um) {
        if (!mm) return [{
          value: "warm_app",
          amount: Um
        }];
        if (0 === Hm.length) return [{
          value: "warm_unstarted",
          amount: Um
        }];
        const [dm, xm, Am, Bm] = Hm, Pm = Dm[dm];
        if ("warm_uncounted" === Pm) return [{
          value: Pm,
          amount: Um
        }];
        return [{
          value: Pm,
          amount: Um
        }, {
          value: "warm_built",
          amount: xm
        }, {
          value: "warm_view_ready",
          amount: Bm
        }, {
          value: "warm_view_left",
          amount: Am - Bm
        }]
      }("early" === Hm, mm.takeJoinWarmCounts(), Um))
    }
  },
  42696: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm
    });
    const dm = {
      Home: 0,
      Play: 1,
      Joined: 2
    }
  },
  42704: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      e: () => Am
    });
    var dm = Um(8276);
    let xm = null;

    function Am(mm) {
      xm = {
        scanned: !1
      };
      try {
        return mm()
      } finally {
        xm = null
      }
    }

    function Dm() {
      const mm = xm;
      if (null === mm) return (0, dm.e)();
      const Hm = (0, dm.e)(!mm.scanned);
      return mm.scanned = !0, Hm
    }
  },
  42829: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => dm
    });
    const dm = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  42764: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Lm,
      g: () => Dm,
      i: () => Bm,
      l: () => Am
    });
    var dm = Um(6449),
      xm = Um(6447);

    function Am(mm) {
      return null !== mm && void 0 !== mm && mm.sunShadow ? "all" : null !== mm && void 0 !== mm && mm.airShadow ? "air" : "none"
    }

    function Dm(mm, Hm) {
      if (void 0 === mm.builtIn) return function(mm, Hm) {
        const Um = mm.filter((mm => (0, dm.t)([mm], Hm))),
          xm = mm => Um.some((Hm => Hm[mm]));
        return {
          sceneDepth: xm("sceneDepth"),
          sunShadow: xm("sunShadow"),
          airShadow: xm("airShadow")
        }
      }(mm.variants, Hm);
      return {
        sceneDepth: (0, xm.i)(Hm) && xm.d[mm.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function Bm(mm, Hm) {
      return Hm && function(mm) {
        return Pm.test(mm)
      }(mm) ? `${mm}_spot` : mm
    }
    const Pm = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function Lm(mm) {
      if (void 0 === mm.builtIn) return "compiled";
      const Hm = mm.plantless ? "builtin_plantless" : "builtin",
        Um = (0, xm.g)(mm.builtIn);
      return 0 === Um ? Hm : `${Hm}_levers${Um}`
    }
  },
  42338: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm,
      e: () => Am,
      g: () => Lm
    });
    var dm = Um(8);
    const xm = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Am(mm) {
      if (mm instanceof WebAssembly.RuntimeError) return !0;
      const Hm = mm instanceof Error ? mm.stack : void 0;
      return "string" === typeof Hm && xm.test(Hm)
    }
    const Dm = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Bm(mm) {
      var Hm;
      let Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(mm instanceof Error) || !Dm.test(mm.message)) return {};
      if (!("detached" in Um)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, dm.Z)(null === (Hm = (0, dm.V)(Um, "detached")) || void 0 === Hm ? void 0 : Hm.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Pm = 500;

    function Lm(mm) {
      let Hm = "[object Object]";
      try {
        Hm = String(mm)
      } catch {}
      if ("[object Object]" !== Hm) return Hm;
      try {
        var Um, dm;
        return null !== (Um = null === (dm = JSON.stringify(mm)) || void 0 === dm ? void 0 : dm.slice(0, Pm)) && void 0 !== Um ? Um : Hm
      } catch {
        return Hm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);