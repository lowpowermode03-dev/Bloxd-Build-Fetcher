export const id = 303;
export const ids = [303];
export const modules = {
  41638: (ii, ui, Ui) => {
    function ei(ii, ui, Ui) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ii, ui).getContext("2d", Ui);
      const ei = document.createElement("canvas");
      return ei.width = ii, ei.height = ui, ei.getContext("2d", Ui)
    }

    function Ri(ii, ui) {
      return ii.getContext("2d", ui)
    }
    Ui.d(ui, {
      e: () => Ri,
      h: () => ei
    })
  },
  41896: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li
    });
    const ei = 1 << 20,
      Ri = 1 << 21,
      Wi = 1024,
      mi = 2048;

    function li(ii, ui, Ui) {
      const li = ii + ei,
        Gi = ui + Wi,
        Ii = Ui + ei;
      return li < 0 || li >= Ri || Ii < 0 || Ii >= Ri || Gi < 0 || Gi >= mi ? -1 : (li * Ri + Ii) * mi + Gi
    }
  },
  41891: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei,
      g: () => mi,
      k: () => Ri,
      o: () => Wi,
      r: () => vi,
      v: () => Ii,
      y: () => Gi,
      B: () => li
    });
    Ui(6149);
    Ui(41896);

    function ei(ii) {}

    function Ri(ii) {}

    function Wi(ii) {}

    function mi(ii) {}

    function li(ii) {}

    function Gi(ii, ui, Ui) {}

    function Ii(ii) {}

    function vi(ii) {}
  },
  41882: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Oi,
      g: () => Ci,
      i: () => ni,
      l: () => wi,
      p: () => Ei,
      q: () => fi,
      t: () => si,
      x: () => Yi,
      y: () => di,
      B: () => ji,
      E: () => Ai,
      G: () => qi,
      H: () => oi,
      J: () => Li,
      M: () => Ni,
      O: () => Ki
    });
    var ei = Ui(8120),
      Ri = Ui(41884),
      Wi = (Ui(41891), Ui(11));
    class mi {
      constructor(ii, ui) {
        this.memory = ii, this.access = ui, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Wi.j(0), this.f32 = new Wi.f(0), this.u8 = new Wi.e(0), this.dataView = new Wi.g(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Wi.D)(this.memory()), this.u32 = new Wi.j(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Wi.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Wi.e(this.buffer, this.ptr, this.capacity), this.dataView = new Wi.g(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Wi.D)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ii) {
        return !!this.fits(ii) || (this.dropped++, !1)
      }
      fits(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Ui = ui + ii;
        return Ui <= this.capacity || Ui <= ei.kd && 0 !== this.access.reserve(Ui) && (this.refresh(), Ui <= this.capacity)
      }
      consume(ii) {
        const ui = this.cursor - ii;
        ui > 0 && ii > 0 && (this.ensureViews(), this.u8.copyWithin(0, ii, this.cursor)), this.cursor = ui > 0 ? ui : 0
      }
      writeRecord(ii, ui, Ui, Ri, Wi) {
        if (!this.room(ei.Kb)) return !1;
        const mi = this.cursor >>> 2;
        return this.u32[mi] = 65535 & ii | (65535 & ui) << 16, this.f32[mi + 1] = Ui, this.f32[mi + 2] = Ri, this.u32[mi + 3] = Wi >>> 0, this.cursor += ei.Kb, !0
      }
      writeOptions(ii, ui) {
        const Ui = ui.byteLength,
          Ri = ei.Kb + (0, ei.Ve)(Ui);
        if (!this.fits(Ri)) return !1;
        const Wi = this.cursor,
          mi = Wi >>> 2;
        this.u32[mi] = ei.Nb.Options, this.u32[mi + 1] = Ui, this.u32[mi + 2] = 0, this.u32[mi + 3] = ii >>> 0;
        const li = Wi + ei.Kb;
        return this.u8.set(ui, li), this.u8.fill(0, li + Ui, Wi + Ri), this.cursor += Ri, !0
      }
      writeWorkerRecord(ii, ui, Ui, Ri, Wi, mi) {
        const li = mi.byteLength,
          Gi = ei.ne + (0, ei.Ve)(li);
        if (li > ei.le) return this.dropped++, !1;
        if (!this.room(Gi)) return !1;
        const Ii = this.cursor,
          vi = Ii >>> 2;
        this.u32[vi] = ii >>> 0, this.u32[vi + 1] = 65535 & ui | (65535 & Ui) << 16, this.u32[vi + 2] = Ri >>> 0, this.u32[vi + 3] = Wi >>> 0, this.u32[vi + 4] = li;
        const Si = Ii + ei.ne;
        return this.u8.set(mi, Si), this.u8.fill(0, Si + li, Ii + Gi), this.cursor += Gi, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ii, ui) {
        return this.writeNet(ei.yc.Frame, ii, ui)
      }
      writeOpen(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(ei.yc.Open, ii, Gi(ui))
      }
      writeClose(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(ei.yc.Close, ii, Gi(ui))
      }
      writeNet(ii, ui, Ui) {
        const Ri = Ui.byteLength,
          Wi = ei.wc + (0, ei.Ve)(Ri);
        if (Ri > ei.rc) return this.dropped++, !1;
        if (!this.room(Wi)) return !1;
        const mi = this.cursor;
        this.u32[mi >>> 2] = Ri, this.u32[1 + (mi >>> 2)] = (0, ei.Qe)(ii, ui);
        const li = mi + ei.wc;
        return this.u8.set(Ui, li), this.u8.fill(0, li + Ri, mi + Wi), this.cursor += Wi, !0
      }
      NS(ii, ui, Ui) {
        const Ri = ei.J + (0, ei.Ve)(Ui);
        if (!this.room(Ri)) return -1;
        const Wi = this.cursor;
        this.u32[Wi >>> 2] = 65535 & ii | (65535 & ui) << 16, this.u32[1 + (Wi >>> 2)] = Ui;
        const mi = Wi + ei.J;
        return this.u8.fill(0, mi, Wi + Ri), this.cursor += Ri, mi
      }
      growForCmd(ii) {
        return this.fits(ei.J + (0, ei.Ve)(ii), 0)
      }
      writeCmd(ii, ui, Ui) {
        const ei = this.NS(ii, ui, Ui.byteLength);
        return !(ei < 0) && (this.u8.set(Ui, ei), !0)
      }
      copyWritten(ii, ui) {
        return this.ensureViews(), this.u8.slice(ii, ii + ui)
      }
    }
    const li = new Wi.e(0);

    function Gi(ii) {
      if (0 === ii) return li;
      const ui = new Wi.e(ei.sc);
      for (let Ui = 0; Ui < ei.sc; Ui++) ui[Ui] = ii >>> 8 * Ui & 255;
      return ui
    }
    class Ii {
      constructor(ii, ui) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new mi(ui, {
          ptr: () => ii.sD(),
          capacity: () => ii.H6(),
          reserve: ui => ii.o_(ui)
        }), this.net = new mi(ui, {
          ptr: () => ii.l_(),
          capacity: () => ii.m_(),
          reserve: ui => ii.F_(ui)
        }), this.worker = new mi(ui, {
          ptr: () => ii.Pii(),
          capacity: () => ii.Sii(),
          reserve: ui => ii.x_(ui)
        }), this.cmd = new mi(ui, {
          ptr: () => ii.lL(),
          capacity: () => ii.Cp(),
          reserve: ui => ii.iL(ui)
        })
      }
      reset(ii, ui, Ui) {
        this.input.consume(ii), this.worker.consume(ui), this.cmd.consume(Ui)
      }
    }
    var vi = Ui(6197),
      Si = Ui(41559),
      Pi = Ui(4506),
      Di = Ui(8113),
      Zi = Ui(41898);
    const Xi = 1 << 24,
      Qi = "coreFrame",
      zi = "fatalStatus",
      Yi = "otherCall",
      di = "coreRings",
      si = "netIn",
      Oi = "abi",
      ti = "netOut",
      Ti = "workerOut",
      qi = "worldgenHost",
      gi = "eventWalker",
      ri = "netEvent",
      ki = "envEvent",
      ji = "sharedTables",
      ni = "inputAction",
      Vi = "frameSends",
      Hi = new Set([gi, ri, ki, Vi, ni, ji]),
      Ei = "wasmMemory",
      fi = "meshHost";

    function Ni(ii, ui) {
      ii.forEachWorkerOut(((Ui, Ri, Wi) => {
        if ((0, ei.Je)(Ui)) try {
          var mi;
          null === (mi = ui.worldgen) || void 0 === mi || mi.take(Ui, Wi)
        } catch (Gi) {
          ii.crash(qi, Gi)
        } else try {
          var li;
          null === (li = ui.mesh) || void 0 === li || li.take(Ui, Ri, Wi)
        } catch (Gi) {
          ii.crash(fi, Gi)
        }
      }))
    }
    const yi = 1048576;

    function Ki(ii, ui) {
      let Ui = !1;
      const ei = () => {
        Ui = !1, ui()
      };
      return () => {
        !Ui && ii.cursor >= yi && (Ui = !0, queueMicrotask(ei))
      }
    }
    const ci = new Set([zi, Yi, qi, fi]);

    function oi(ii) {
      return Hi.has(ii.site) ? ii.error instanceof WebAssembly.RuntimeError || (0, Ri.i)(ii.error) : !ci.has(ii.site) && ii.error instanceof Error
    }
    const Fi = "events",
      xi = [],
      ai = "debugLog",
      Ai = "terrainTextures",
      Mi = "setShaderPack",
      bi = "sunShadowTextures",
      Ji = "joinWarm",
      wi = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      Bi = new TextDecoder;

    function Li(ii, ui) {
      const {
        site: Ui,
        error: Ri,
        header: Wi
      } = ii, mi = Wi ? (0, ei.Fe)(Wi.lastError) : "noFrame", li = `CORE-${Ui===zi?mi:Ui}`, Gi = null === Ri || void 0 === Ri ? "" : ` ${(0,Si.h)(Ri)}`, Ii = {
        site: Ui,
        wasmBuild: ui.wasm,
        clientVersion: ui.client
      };
      return Wi && (Ii.status = String(Wi.status), Ii.lastError = mi, Ii.lastErrorCode = String(Wi.lastError), Ii.lastErrorDetail = String(Wi.lastErrorDetail), Ii.errorCount = String(Wi.errorCount), Ii.frameIndex = String(Wi.frameIndex), Ii.tickIndex = String(Wi.tickIndex)), {
        code: li,
        message: `core ${Ui}, last error ${mi};${Gi}`,
        details: Ii
      }
    }
    class Ci {
      constructor(ii, ui, Ui) {
        let ei = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ii, this.memory = ui, this.handlers = Ui, this.webGpu = ei, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: xi,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Ii(ii, ui)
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
      framePaces(ii) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.W8(ii)
        } catch (ui) {
          return this.crash(Qi, ui), !1
        }
      }
      renderMid(ii) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return ei.jc.Refused;
        try {
          return this.core.gD(ii, this.rings.input.cursor)
        } catch (ui) {
          return this.crash(Qi, ui), ei.jc.Refused
        }
      }
      midRefusal(ii) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.R_) return Xi;
        try {
          return this.core.R_(ii)
        } catch (ui) {
          return this.crash(Qi, ui), Xi
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ii, ui) {
        var Ui;
        let Wi = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: mi,
          net: li,
          worker: Gi,
          cmd: Ii
        } = this.rings, vi = li.cursor, Si = ui && !this.drawsHeld;
        let Pi = ei.$.Fatal;
        const Xi = mi.cursor,
          Yi = Gi.cursor,
          di = Ii.cursor;
        let Oi, ti = null;
        const Ti = this.handlers.onSends;
        try {
          const ui = (Si ? ei.vb.Draws : 0) | (Wi ? ei.vb.NetAll : 0) | (Ti ? ei.vb.StopForSends : 0);
          Pi = (0, Zi.f)((() => {
            let Ui = this.core.frame(ii, Xi, li.cursor, Yi, ui, di);
            for (; Ui === ei.Md && Ti;) {
              var Ri;
              if (Oi ??= null === (Ri = this.gameHost) || void 0 === Ri ? void 0 : Ri.takeFault(), void 0 === Oi && !this.takeSends(Ti)) return ei.$.Fatal;
              Ui = this.core.fD()
            }
            return Ui
          }))
        } catch (Ai) {
          ti = {
            error: Ai
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, Oi ??= null === (Ui = this.gameHost) || void 0 === Ui ? void 0 : Ui.takeFault();
        const qi = this.stopped || null !== ti || void 0 !== Oi;
        this.rings.reset(qi ? mi.cursor : Xi, qi ? Gi.cursor : Yi, qi ? Ii.cursor : di);
        const ki = null === ti && void 0 === Oi,
          ji = ki && !this.stopped && Pi === ei.$.Fatal && 0 === this.core.I6(),
          ni = ki && !ji ? this.headerView() : null,
          Vi = ji ? {
            ...null !== (Hi = this.lastHeader) && void 0 !== Hi ? Hi : (0, ei.Ye)(new Uint32Array(ei.Ab)),
            status: ei.$.Fatal,
            lastError: ei.Z.CoreBusy,
            lastErrorDetail: 0
          } : null === ni ? null : (0, ei.Ye)(ni);
        var Hi;
        null !== Vi && (this.lastHeader = Vi);
        const Ei = null !== Vi && Pi !== ei.$.Fatal,
          fi = Ei && null !== ni ? ni[ei.Eb.NetInKept] : 0,
          Ni = Ei && fi <= vi && fi % 4 === 0 ? fi : null;
        var yi, Ki;
        null !== Vi && null !== Ni && Pi === ei.$.Errors && (null === (yi = (Ki = this.handlers).onErrors) || void 0 === yi || yi.call(Ki, Vi));
        const ci = null === Ni ? xi : this.readEvents(vi);
        if (li.consume(vi - (null !== Ni && void 0 !== Ni ? Ni : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== Ni && void 0 !== Ni ? Ni : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== ti) return this.crash(Qi, void 0 === Oi || Oi instanceof Ri.d ? ti.error : Oi), !1;
        if (void 0 !== Oi || null === Vi) return this.crashOn(Qi, Oi), !1;
        if (ji) return this.crash(zi, null), !1;
        const oi = this.headerView()[ei.Eb.FrameDraw];
        if (this.lastFrameKind = (0, Di.h)(Si, oi), Pi === ei.$.Fatal) return this.crash(zi, null), !1;
        if (null === Ni) return this.crash(si, `the core kept ${fi} of ${vi} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ii = this.frameEvents,
            ui = this.headerView();
          ii.ptr = ui[ei.Eb.EventsPtr], ii.len = ui[ei.Eb.EventsLen], ii.net = ci, ii.kind = this.lastFrameKind;
          try {
            this.eventWalker(ii)
          } catch (Ai) {
            return this.crashOn(gi, Ai), !1
          }
          return this.handEnvEvents()
        }
        for (const ei of ci) {
          if (this.stopped) return !1;
          try {
            var Fi, ai;
            null === (Fi = (ai = this.handlers).onNetEvent) || void 0 === Fi || Fi.call(ai, ei)
          } catch (Ai) {
            return this.crashOn(ri, Ai), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Wi of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ii, ui;
            null === (ii = (ui = this.handlers).onReconnectGrace) || void 0 === ii || ii.call(ui, Wi)
          } catch (Ri) {
            return this.crashOn(ri, Ri), !1
          }
        }
        for (const Wi of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Ui, ei;
            null === (Ui = (ei = this.handlers).onEnvEvent) || void 0 === Ui || Ui.call(ei, Wi)
          } catch (Ri) {
            return this.crashOn(ki, Ri), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(ii) {
        this.eventWalker = ii
      }
      get afterWalkMs() {
        var ii;
        return null !== (ii = this.frameEvents.afterWalkMs) && void 0 !== ii ? ii : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: ii
        } = this.rings;
        try {
          const ui = this.unsentUiPrefs;
          ui && ii.writeRecord(ei.Nb.UiPrefs, 0, ui.nametagCutDistance, 0, (0, ei.af)(ui)) && (this.unsentUiPrefs = null);
          const Ui = this.unsentEnvPrefs;
          Ui && ii.writeRecord(ei.Nb.EnvPrefs, (0, ei.Ie)(Ui), Ui.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Ri = this.unsentLookPrefs;
          Ri && ii.writeRecord(ei.Nb.Sensitivity, 0, Ri.mouse, Ri.touch, (0, Pi.g)(Ri.fovPercent)) && (this.unsentLookPrefs = null);
          let Wi = 0;
          for (const {
              aux: ei,
              payload: mi
            }
            of this.unsentOptions) {
            if (!ii.writeOptions(ei, mi)) {
              if (ii.cursor > 0) break;
              this.optionsDropped++
            }
            Wi++
          }
          Wi > 0 && this.unsentOptions.splice(0, Wi)
        } catch (ui) {
          return this.crash(di, ui), !1
        }
        return !0
      }
      setHoldDraws(ii) {
        this.drawsHeld = ii
      }
      setUiPrefs(ii) {
        this.unsentUiPrefs = {
          ...ii
        }
      }
      setEnvPrefs(ii) {
        this.unsentEnvPrefs = {
          ...ii
        }
      }
      setLookPrefs(ii) {
        this.unsentLookPrefs = {
          ...ii
        }
      }
      queueOptions(ii, ui) {
        return !this.isStopped && (ui.byteLength > ei.Bc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ii,
          payload: ui
        }), !0))
      }
      setChunkCap(ii) {
        return this.callCore("setChunkCap", null, (ui => ui.f4(ii)))
      }
      shedMemory(ii) {
        const ui = this.callCore("shedMemory", null, (ui => ui.Rii(ii)));
        return 0 === ui ? null : ui
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ii => {
          ii.h_()
        }))
      }
      addDistanceInUse() {
        const ii = this.callCore("addDistanceInUse", null, (ii => ii.uB()));
        return 0 === ii ? null : ii
      }
      setChunkAddDistance(ii, ui) {
        return this.callCore("setChunkAddDistance", !1, (Ui => Ui.O4(ii, ui)))
      }
      setGameHost(ii) {
        return this.callCore("setGameHost", !1, (ui => (ui.JC(ii), this.gameHost = ii, !0)))
      }
      setAntiCheatProbes(ii) {
        return this.callCore("setAntiCheatProbes", !1, (ui => ui.Y1(ii)))
      }
      setAmbientOcclusion(ii) {
        this.callCore("setAmbientOcclusion", void 0, (ui => {
          ui.L_(ii)
        }))
      }
      setPoseLod(ii) {
        this.callCore("setPoseLod", void 0, (ui => {
          ui.B3(ii)
        }))
      }
      setReleaseHiddenDayNight(ii) {
        this.callCore("setReleaseHiddenDayNight", void 0, (ui => {
          ui.YM(ii)
        }))
      }
      setAmbient(ii) {
        this.callCore("setAmbient", void 0, (ui => {
          ui.nD(ii)
        }))
      }
      setDebugLog(ii, ui) {
        this.callCore(ai, void 0, (Ui => {
          Ui.kD(ii, ui)
        }))
      }
      takeDebugLog(ii) {
        return this.callCore(ai, [], (ui => ui.jD(ii)))
      }
      setTextureLayers(ii) {
        return this.callCore("setTextureLayers", !1, (ui => ui.Uii(ii)))
      }
      setBlockColours(ii) {
        let {
          blocks: ui,
          counts: Ui,
          values: ei
        } = ii;
        return this.callCore("setBlockColours", !1, (ii => ii.Nx(ui, Ui, ei)))
      }
      terrainTextureNames() {
        return this.callCore(Ai, [], (ii => ii.vii()))
      }
      setTerrainTextures(ii, ui, Ui, ei) {
        return this.callCore(Ai, !1, (Ri => Ri.uii(ii, Ui, ui, ei)))
      }
      setShaderPack(ii, ui, Ui, ei, Ri, Wi) {
        return this.callCore(Mi, !1, (mi => {
          var li, Gi;
          return null !== (li = null === (Gi = mi.G9) || void 0 === Gi ? void 0 : Gi.call(mi, ii, ui, Ui, ei, Ri, Wi)) && void 0 !== li && li
        }))
      }
      setShaderPackPreset(ii, ui) {
        return this.callCore(Mi, !1, (Ui => {
          var ei, Ri;
          return null !== (ei = null === (Ri = Ui.kE) || void 0 === Ri ? void 0 : Ri.call(Ui, ii, ui)) && void 0 !== ei && ei
        }))
      }
      setShaderPackSeconds(ii) {
        return this.callCore(Mi, !1, (ui => !!ui.J9 && (ui.J9(ii), !0)))
      }
      warmBeforeJoin(ii, ui, Ui) {
        ui !== wi.Joined && (0, vi.i)(this.webGpu) || this.callCore(Ji, void 0, (ei => {
          var Ri;
          null === (Ri = ei.fC) || void 0 === Ri || Ri.call(ei, ii, ui, Ui)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Ji, null, (ii => {
          var ui, Ui;
          return null !== (ui = null === (Ui = ii.bC) || void 0 === Ui ? void 0 : Ui.call(ii)) && void 0 !== ui ? ui : null
        }))
      }
      takeHeldRows() {
        return this.callCore(Yi, [], (ii => {
          var ui, Ui;
          return null !== (ui = null === (Ui = ii.lii) || void 0 === Ui ? void 0 : Ui.call(ii)) && void 0 !== ui ? ui : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(bi, null, (ii => {
          var ui, Ui;
          return null !== (ui = null === (Ui = ii.Wii) || void 0 === Ui ? void 0 : Ui.call(ii)) && void 0 !== ui ? ui : null
        }))
      }
      setSunShadowTexture(ii, ui, Ui, ei, Ri) {
        this.callCore(bi, void 0, (Wi => {
          var mi;
          null === (mi = Wi.iii) || void 0 === mi || mi.call(Wi, ii, ui, Ui, ei, Ri)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(bi, [], (ii => {
          var ui, Ui;
          return null !== (ui = null === (Ui = ii.Gii) || void 0 === Ui ? void 0 : Ui.call(ii)) && void 0 !== ui ? ui : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(bi, null, (ii => {
          var ui, Ui;
          return null !== (ui = null === (Ui = ii.mii) || void 0 === Ui ? void 0 : Ui.call(ii)) && void 0 !== ui ? ui : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(Yi, null, (ii => {
          var ui, Ui;
          return null !== (ui = null === (Ui = ii.eii) || void 0 === Ui ? void 0 : Ui.call(ii)) && void 0 !== ui ? ui : null
        }))
      }
      callCore(ii, ui, Ui) {
        if (this.stopped) return ui;
        try {
          return Ui(this.core)
        } catch (ei) {
          return this.crash(ii, ei), ui
        }
      }
      readEvents(ii) {
        this.netOffsets.length = 0;
        const ui = this.headerView(),
          Ui = ui[ei.Eb.EventsPtr],
          Ri = ui[ei.Eb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Ri) return xi;
        const Wi = [],
          mi = this.memory().buffer;
        if (Ui % 4 !== 0 || Ui + Ri > mi.byteLength) return this.crash(Fi, `events of ${Ri} bytes at ${Ui} outside ${mi.byteLength} bytes of memory`), xi;
        const li = new DataView(mi, Ui, Ri),
          Gi = this.rings.net,
          Ii = (ui, Ui) => ui + Ui <= ii ? Gi.copyWritten(ui, Ui) : null;
        let vi = 0;
        for (; vi < Ri;) {
          const ii = vi + ei.ib,
            ui = ii <= Ri ? li.getUint32(vi, !0) : -1,
            Gi = ui >>> 16;
          if (ui < 0 || Gi > Ri - ii) return this.crash(Fi, `event record at ${vi} overruns its ${Ri} bytes`), xi;
          const ki = 65535 & ui,
            ji = ui => li.getUint32(ii + 4 * ui, !0);
          if (ki === ei.kb.RawMessage) {
            const ii = Gi >= ei.ld.BYTES ? 65535 & ji(1) : -1,
              ui = ii === ei.ld.STRING_TYPE,
              Ui = Gi === (ui ? ei.ld.STRING_TYPE_BYTES : ei.ld.BYTES) ? Ii(ji(2), ji(3)) : null,
              Ri = ui && Ui ? Ii(ji(4), ji(5)) : null;
            if (!Ui || ui && !Ri) return this.crash(Fi, `RawMessage at ${vi} of ${Gi} bytes names bytes outside net-in`), xi;
            this.netOffsets.push(vi), Wi.push({
              type: "message",
              conn: ji(0),
              Bv: ii,
              payloadKind: ji(1) >>> 16,
              payload: Ui,
              stringType: Ri ? Bi.decode(Ri) : null
            })
          } else if (ki === ei.kb.CoreErrors) {
            var Si, Pi;
            const ii = Gi >= 4 ? ji(0) : -1;
            if (ii < 0 || ii > ei.Y.PAIRS_MAX || Gi !== 4 * (ei.Y.FIXED_WORDS + ei.Y.PAIR_WORDS * ii)) return this.crash(Fi, `CoreErrors at ${vi} of ${Gi} bytes`), xi;
            const ui = [];
            for (let Ui = 0; Ui < ii; Ui++) ui.push({
              code: ji(1 + 2 * Ui),
              detail: ji(2 + 2 * Ui)
            });
            null === (Si = (Pi = this.handlers).onCoreErrors) || void 0 === Si || Si.call(Pi, ui, ji(1 + 2 * ii))
          } else if (ki === ei.kb.RenderReload) {
            var Di, Zi;
            if (Gi !== ei.wd.BYTES) return this.crash(Fi, `RenderReload at ${vi} of ${Gi} bytes`), xi;
            null === (Di = (Zi = this.handlers).onRenderReload) || void 0 === Di || Di.call(Zi, ji(0), ji(1), ji(2))
          } else if (ki === ei.kb.JoinPreloadEnded) {
            var Xi, Qi;
            if (Gi !== ei.Qb.BYTES) return this.crash(Fi, `JoinPreloadEnded at ${vi} of ${Gi} bytes`), xi;
            null === (Xi = (Qi = this.handlers).onJoinPreloadEnded) || void 0 === Xi || Xi.call(Qi, {
              chunks: ji(ei.Qb.CHUNKS),
              bytes: ji(ei.Qb.BYTES_HELD),
              asked: ji(ei.Qb.ASKED),
              replaced: ji(ei.Qb.REPLACED),
              dropped: ji(ei.Qb.DROPPED)
            })
          } else if (ki === ei.kb.Images) {
            var zi, Yi;
            null === (zi = (Yi = this.handlers).onImages) || void 0 === zi || zi.call(Yi, new Uint8Array(mi.slice(Ui + ii, Ui + ii + Gi)))
          } else if (ki === ei.kb.ModelRequests)
            for (let Ui = 0; Ui < Gi >>> 2; Ui++) {
              var di, si;
              null === (di = (si = this.handlers).onModelRequest) || void 0 === di || di.call(si, ji(Ui))
            } else if (ki === ei.kb.ModelTaken) {
              var Oi, ti;
              if (Gi < 4) return this.crash(Fi, `ModelTaken at ${vi} of ${Gi} bytes`), xi;
              const ii = new Uint32Array((Gi >>> 2) - 1);
              for (let ui = 0; ui < ii.length; ui++) ii[ui] = ji(1 + ui);
              null === (Oi = (ti = this.handlers).onModelTaken) || void 0 === Oi || Oi.call(ti, ji(0), ii)
            } else if (ki === ei.kb.TerrainTexturesWanted) {
            var Ti, qi;
            if (0 !== Gi) return this.crash(Fi, `TerrainTexturesWanted at ${vi} of ${Gi} bytes`), xi;
            null === (Ti = (qi = this.handlers).onTerrainTexturesWanted) || void 0 === Ti || Ti.call(qi)
          } else if (ki === ei.kb.KeepAliveDue) {
            var gi, ri;
            if (Gi > ei.Tb) return this.crash(Fi, `KeepAliveDue at ${vi} of ${Gi} bytes`), xi;
            null === (gi = (ri = this.handlers).onKeepAlive) || void 0 === gi || gi.call(ri, new Uint8Array(mi, Ui + ii, Gi).slice())
          } else if (ki === ei.kb.ConnectionState) {
            if (Gi !== ei.K) return this.crash(Fi, `ConnectionState at ${vi} of ${Gi} bytes`), xi;
            this.netOffsets.push(vi), Wi.push({
              type: "connection",
              conn: ji(0),
              phase: ji(1),
              code: 0 | ji(2)
            })
          } else if (ki === ei.kb.EnvLighting || ki === ei.kb.SkyImages) {
            if (Gi !== (ki === ei.kb.EnvLighting ? ei.gb : ei.Td)) return this.crash(Fi, `event ${ki} at ${vi} of ${Gi} bytes`), xi;
            this.envEvents.push({
              kind: ki,
              payload: new Uint8Array(mi.slice(Ui + ii, Ui + ii + Gi))
            })
          } else if (ki === ei.kb.ReconnectGrace) {
            if (Gi !== ei.Rc) return this.crash(Fi, `ReconnectGrace at ${vi} of ${Gi} bytes`), xi;
            const ii = ji(2);
            this.graceEvents.push({
              conn: ji(0),
              graceMs: ji(1),
              sessionBased: 0 !== (ii & ei.nd.SessionBased),
              replayOffer: 0 !== (ii & ei.nd.ReplayOffer)
            })
          }
          vi = ii + (0, ei.Ve)(Gi)
        }
        return Wi
      }
      takeSends(ii) {
        this.atSendsStop = !0;
        try {
          ii()
        } catch (ui) {
          this.crashOn(Vi, ui)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ii) {
        this.forEachOut(ti, "net-out", ei.Eb.NetOutPtr, ei.Eb.NetOutLen, ei.wc, 0, ((ui, Ui, Ri, Wi) => {
          const mi = (0, ei.Oe)(Ui);
          mi === ei.yc.Frame ? ii((0, ei.Me)(Ui), Ri) : this.crash(ti, `net-out record at ${Wi} is kind ${mi}, not a frame`)
        }))
      }
      forEachWorkerOut(ii) {
        this.forEachOut(Ti, "worker-out", ei.Eb.WorkerOutPtr, ei.Eb.WorkerOutLen, ei.he, 4, ((ui, Ui, Ri, Wi) => {
          const mi = 255 & ui,
            li = mi === ei.te.Init ? this.initOf(Ri, Wi) : Ri;
          null !== li && ii(mi, ui >>> 8 & 16777215, li)
        }))
      }
      initOf(ii, ui) {
        const Ui = this.memory().buffer;
        if (ii.byteLength !== ei.Fb) return this.crash(Ti, `worker-out Init record at ${ui} is ${ii.byteLength} bytes, not a view`), null;
        const Ri = new DataView(ii.buffer, ii.byteOffset, ei.Fb),
          Wi = Ri.getUint32(0, !0),
          mi = Ri.getUint32(4, !0);
        return Wi + mi > Ui.byteLength ? (this.crash(Ti, `worker-out Init record at ${ui} names ${mi} bytes at ${Wi} outside ${Ui.byteLength} bytes of memory`), null) : new Uint8Array(Ui, Wi, mi)
      }
      forEachOut(ii, ui, Ui, Ri, Wi, mi, li) {
        if (!this.headerReadable()) return;
        const Gi = this.headerView(),
          Ii = Gi[Ui],
          vi = Gi[Ri];
        if (0 === vi) return;
        const Si = this.memory().buffer;
        if (Ii % 4 !== 0 || Ii + vi > Si.byteLength) return void this.crash(ii, `${ui} of ${vi} bytes at ${Ii} outside ${Si.byteLength} bytes of memory`);
        const Pi = new DataView(Si, Ii, vi);
        let Di = 0;
        for (; Di < vi;) {
          const Ui = Di + Wi,
            Ri = Ui <= vi ? Pi.getUint32(Di + mi, !0) : -1;
          if (Ri < 0 || Ri > vi - Ui) return void this.crash(ii, `${ui} record at ${Di} overruns its ${vi} bytes`);
          if (li(Pi.getUint32(Di, !0), Pi.getUint32(Di + 4, !0), new Uint8Array(Si, Ii + Ui, Ri), Di), this.stopped) return;
          Di = Ui + (0, ei.Ve)(Ri)
        }
      }
      forEachEvent(ii) {
        if (this.stopped || null === this.lastHeader) return;
        const ui = this.headerView(),
          Ui = ui[ei.Eb.EventsPtr],
          Ri = ui[ei.Eb.EventsLen];
        if (0 === Ri) return;
        const Wi = this.memory().buffer;
        if (Ui % 4 !== 0 || Ui + Ri > Wi.byteLength) return void this.crash(Fi, `events of ${Ri} bytes at ${Ui} outside ${Wi.byteLength} bytes of memory`);
        const mi = new DataView(Wi, Ui, Ri);
        let li = 0;
        for (; li < Ri;) {
          const ui = li + ei.ib,
            Ui = ui <= Ri ? mi.getUint32(li, !0) : -1,
            Wi = Ui >>> 16;
          if (Ui < 0 || Wi > Ri - ui) return void this.crash(Fi, `event record at ${li} overruns its ${Ri} bytes`);
          ii(65535 & Ui, mi, ui, Wi), li = ui + (0, ei.Ve)(Wi)
        }
      }
      crashOn(ii, ui) {
        ui instanceof Ri.d ? this.crash(Fi, ui.message) : this.crash(ii, ui)
      }
      retire() {
        this.stopped = !0
      }
      crash(ii, ui) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ii,
          error: ui,
          header: this.lastHeader
        }))
      }
      headerWord(ii) {
        return this.headerReadable() ? this.headerView()[ii] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(ii) {
        const ui = this.loadCountWords();
        return null !== ui && (ii.chunksReceived = ui[ei.cc.ChunksReceived], ii.chunksCancelled = this.headerView()[ei.Eb.ChunksCancelled], ii.chunksStored = ui[ei.cc.ChunksStored], ii.jobsSent = ui[ei.cc.JobsSent], ii.jobsDone = ui[ei.cc.JobsDone], ii.jobsInFlight = ui[ei.cc.JobsInFlight], ii.workersLive = ui[ei.cc.WorkersLive], ii.workersRetired = ui[ei.cc.WorkersRetired], !0)
      }
      readWorldgenCounts(ii) {
        const ui = this.loadCountWords();
        return null !== ui && (ii.results = ui[ei.cc.WorldgenResults], ii.workerMs = ui[ei.cc.WorldgenWorkerMs], ii.OS = ui[ei.cc.WorldgenKept], ii.replaced = ui[ei.cc.WorldgenReplaced], !0)
      }
      readViewQueuedPrograms() {
        var ii, ui;
        const Ui = null !== (ii = null === (ui = this.loadCountWords()) || void 0 === ui ? void 0 : ui[ei.cc.ViewQueuedPrograms]) && void 0 !== ii ? ii : 0;
        return 0 === Ui ? null : Ui - 1
      }
      readFirstViewWait(ii, ui) {
        const Ui = this.loadCountWords();
        return null === Ui ? null : [Ui[ei.cc.FirstViewLinkMs], Ui[ei.cc.FirstViewTerrainMs], Ui[ei.cc.FirstViewHeldMs], Ui[ei.cc.FirstViewOtherMs], Ui[ei.cc.FirstViewGaps], Ui[ei.cc.FirstViewGapMs], ii, ui]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ii = this.core.rD();
        if (0 === ii) return null;
        const ui = this.memory().buffer;
        return ui !== this.loadCountsBuffer && (this.loadCountsBuffer = ui, this.loadCounts = new Uint32Array(ui, ii, ei.Ub)), this.loadCounts
      }
      headerView() {
        const ii = this.memory().buffer;
        return ii !== this.headerBuffer && (this.headerBuffer = ii, this.header = new Uint32Array(ii, this.core.I6(), ei.Ab)), this.header
      }
    }
  },
  41898: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      f: () => Wi
    });
    var ei = Ui(7858);
    let Ri = null;

    function Wi(ii) {
      Ri = {
        scanned: !1
      };
      try {
        return ii()
      } finally {
        Ri = null
      }
    }

    function mi() {
      const ii = Ri;
      if (null === ii) return (0, ei.c)();
      const ui = (0, ei.c)(!ii.scanned);
      return ii.scanned = !0, ui
    }
  },
  42009: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => ei
    });
    const ei = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41956: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Ii,
      g: () => mi,
      h: () => li,
      k: () => Wi
    });
    var ei = Ui(6185),
      Ri = Ui(6183);

    function Wi(ii) {
      return null !== ii && void 0 !== ii && ii.sunShadow ? "all" : null !== ii && void 0 !== ii && ii.airShadow ? "air" : "none"
    }

    function mi(ii, ui) {
      if (void 0 === ii.builtIn) return function(ii, ui) {
        const Ui = ii.filter((ii => (0, ei.u)([ii], ui))),
          Ri = ii => Ui.some((ui => ui[ii]));
        return {
          sceneDepth: Ri("sceneDepth"),
          sunShadow: Ri("sunShadow"),
          airShadow: Ri("airShadow")
        }
      }(ii.variants, ui);
      return {
        sceneDepth: (0, Ri.j)(ui) && Ri.b[ii.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function li(ii, ui) {
      return ui && function(ii) {
        return Gi.test(ii)
      }(ii) ? `${ii}_spot` : ii
    }
    const Gi = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function Ii(ii) {
      if (void 0 === ii.builtIn) return "compiled";
      const ui = ii.plantless ? "builtin_plantless" : "builtin",
        Ui = (0, Ri.g)(ii.builtIn);
      return 0 === Ui ? ui : `${ui}_levers${Ui}`
    }
  },
  41559: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => li,
      d: () => Wi,
      h: () => Ii
    });
    var ei = Ui(11);
    const Ri = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Wi(ii) {
      if (ii instanceof WebAssembly.RuntimeError) return !0;
      const ui = ii instanceof Error ? ii.stack : void 0;
      return "string" === typeof ui && Ri.test(ui)
    }
    const mi = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function li(ii) {
      var ui;
      let Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ii instanceof Error) || !mi.test(ii.message)) return {};
      if (!("detached" in Ui)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, ei.U)(null === (ui = (0, ei.N)(Ui, "detached")) || void 0 === ui ? void 0 : ui.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Gi = 500;

    function Ii(ii) {
      let ui = "[object Object]";
      try {
        ui = String(ii)
      } catch {}
      if ("[object Object]" !== ui) return ui;
      try {
        var Ui, ei;
        return null !== (Ui = null === (ei = JSON.stringify(ii)) || void 0 === ei ? void 0 : ei.slice(0, Gi)) && void 0 !== Ui ? Ui : ui
      } catch {
        return ui
      }
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);