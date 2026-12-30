export const id = 308;
export const ids = [308];
export const modules = {
  42165: (ww, dw, xw) => {
    function sw(ww, dw, xw) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(ww, dw).getContext("2d", xw);
      const sw = document.createElement("canvas");
      return sw.width = ww, sw.height = dw, sw.getContext("2d", xw)
    }

    function Kw(ww, dw) {
      return ww.getContext("2d", dw)
    }
    xw.d(dw, {
      d: () => Kw,
      h: () => sw
    })
  },
  42432: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow
    });
    const sw = 1 << 20,
      Kw = 1 << 21,
      ow = 1024,
      vw = 2048;

    function Ow(ww, dw, xw) {
      const Ow = ww + sw,
        Ww = dw + ow,
        Sw = xw + sw;
      return Ow < 0 || Ow >= Kw || Sw < 0 || Sw >= Kw || Ww < 0 || Ww >= vw ? -1 : (Ow * Kw + Sw) * vw + Ww
    }
  },
  42423: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => sw,
      h: () => vw,
      k: () => Kw,
      m: () => ow,
      q: () => Cw,
      t: () => Sw,
      u: () => Ww,
      w: () => Ow
    });
    xw(6402);
    xw(42432);

    function sw(ww) {}

    function Kw(ww) {}

    function ow(ww) {}

    function vw(ww) {}

    function Ow(ww) {}

    function Ww(ww, dw, xw) {}

    function Sw(ww) {}

    function Cw(ww) {}
  },
  42415: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => yw,
      d: () => gw,
      h: () => aw,
      j: () => hw,
      m: () => qw,
      o: () => Pw,
      p: () => Iw,
      t: () => Nw,
      v: () => iw,
      w: () => Gw,
      z: () => Jw,
      D: () => Qw,
      E: () => Lw,
      H: () => uw,
      L: () => lw
    });
    var sw = xw(8524),
      Kw = xw(42417),
      ow = (xw(42423), xw(7));
    class vw {
      constructor(ww, dw) {
        this.memory = ww, this.access = dw, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new ow.k(0), this.f32 = new ow.f(0), this.u8 = new ow.e(0), this.dataView = new ow.g(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, ow.F)(this.memory()), this.u32 = new ow.k(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new ow.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new ow.e(this.buffer, this.ptr, this.capacity), this.dataView = new ow.g(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, ow.F)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(ww) {
        return !!this.fits(ww) || (this.dropped++, !1)
      }
      fits(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const xw = dw + ww;
        return xw <= this.capacity || xw <= sw.dd && 0 !== this.access.reserve(xw) && (this.refresh(), xw <= this.capacity)
      }
      consume(ww) {
        const dw = this.cursor - ww;
        dw > 0 && ww > 0 && (this.ensureViews(), this.u8.copyWithin(0, ww, this.cursor)), this.cursor = dw > 0 ? dw : 0
      }
      writeRecord(ww, dw, xw, Kw, ow) {
        if (!this.room(sw.Nb)) return !1;
        const vw = this.cursor >>> 2;
        return this.u32[vw] = 65535 & ww | (65535 & dw) << 16, this.f32[vw + 1] = xw, this.f32[vw + 2] = Kw, this.u32[vw + 3] = ow >>> 0, this.cursor += sw.Nb, !0
      }
      writeOptions(ww, dw) {
        const xw = dw.byteLength,
          Kw = sw.Nb + (0, sw._e)(xw);
        if (!this.fits(Kw)) return !1;
        const ow = this.cursor,
          vw = ow >>> 2;
        this.u32[vw] = sw.Rb.Options, this.u32[vw + 1] = xw, this.u32[vw + 2] = 0, this.u32[vw + 3] = ww >>> 0;
        const Ow = ow + sw.Nb;
        return this.u8.set(dw, Ow), this.u8.fill(0, Ow + xw, ow + Kw), this.cursor += Kw, !0
      }
      writeWorkerRecord(ww, dw, xw, Kw, ow, vw) {
        const Ow = vw.byteLength,
          Ww = sw.qe + (0, sw._e)(Ow);
        if (Ow > sw.ne) return this.dropped++, !1;
        if (!this.room(Ww)) return !1;
        const Sw = this.cursor,
          Cw = Sw >>> 2;
        this.u32[Cw] = ww >>> 0, this.u32[Cw + 1] = 65535 & dw | (65535 & xw) << 16, this.u32[Cw + 2] = Kw >>> 0, this.u32[Cw + 3] = ow >>> 0, this.u32[Cw + 4] = Ow;
        const Hw = Sw + sw.qe;
        return this.u8.set(vw, Hw), this.u8.fill(0, Hw + Ow, Sw + Ww), this.cursor += Ww, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(ww, dw) {
        return this.writeNet(sw.nc.Frame, ww, dw)
      }
      writeOpen(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(sw.nc.Open, ww, Ww(dw))
      }
      writeClose(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(sw.nc.Close, ww, Ww(dw))
      }
      writeNet(ww, dw, xw) {
        const Kw = xw.byteLength,
          ow = sw.jc + (0, sw._e)(Kw);
        if (Kw > sw.fc) return this.dropped++, !1;
        if (!this.room(ow)) return !1;
        const vw = this.cursor;
        this.u32[vw >>> 2] = Kw, this.u32[1 + (vw >>> 2)] = (0, sw.We)(ww, dw);
        const Ow = vw + sw.jc;
        return this.u8.set(xw, Ow), this.u8.fill(0, Ow + Kw, vw + ow), this.cursor += ow, !0
      }
      ab(ww, dw, xw) {
        const Kw = sw.I + (0, sw._e)(xw);
        if (!this.room(Kw)) return -1;
        const ow = this.cursor;
        this.u32[ow >>> 2] = 65535 & ww | (65535 & dw) << 16, this.u32[1 + (ow >>> 2)] = xw;
        const vw = ow + sw.I;
        return this.u8.fill(0, vw, ow + Kw), this.cursor += Kw, vw
      }
      growForCmd(ww) {
        return this.fits(sw.I + (0, sw._e)(ww), 0)
      }
      writeCmd(ww, dw, xw) {
        const sw = this.ab(ww, dw, xw.byteLength);
        return !(sw < 0) && (this.u8.set(xw, sw), !0)
      }
      copyWritten(ww, dw) {
        return this.ensureViews(), this.u8.slice(ww, ww + dw)
      }
    }
    const Ow = new ow.e(0);

    function Ww(ww) {
      if (0 === ww) return Ow;
      const dw = new ow.e(sw.hc);
      for (let xw = 0; xw < sw.hc; xw++) dw[xw] = ww >>> 8 * xw & 255;
      return dw
    }
    class Sw {
      constructor(ww, dw) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new vw(dw, {
          ptr: () => ww.mD(),
          capacity: () => ww.F_(),
          reserve: dw => ww.oww(dw)
        }), this.net = new vw(dw, {
          ptr: () => ww.q4(),
          capacity: () => ww.W4(),
          reserve: dw => ww.vww(dw)
        }), this.worker = new vw(dw, {
          ptr: () => ww.uww(),
          capacity: () => ww.qww(),
          reserve: dw => ww.Oww(dw)
        }), this.cmd = new vw(dw, {
          ptr: () => ww.M_(),
          capacity: () => ww.S_(),
          reserve: dw => ww.m_(dw)
        })
      }
      reset(ww, dw, xw) {
        this.input.consume(ww), this.worker.consume(dw), this.cmd.consume(xw)
      }
    }
    var Cw = xw(6447),
      Hw = xw(42441),
      bw = xw(42445),
      mw = xw(42097),
      Dw = xw(4968),
      Yw = xw(8516),
      tw = xw(42451);
    const Mw = 1 << 24,
      nw = "coreFrame",
      Vw = "fatalStatus",
      Iw = "otherCall",
      Nw = "coreRings",
      Pw = "netIn",
      yw = "abi",
      Ew = "netOut",
      fw = "workerOut",
      Jw = "worldgenHost",
      pw = "eventWalker",
      Tw = "netEvent",
      Uw = "envEvent",
      iw = "sharedTables",
      aw = "inputAction",
      Aw = "frameSends",
      jw = new Set([pw, Tw, Uw, Aw, aw, iw]),
      hw = "wasmMemory",
      qw = "meshHost";

    function uw(ww, dw) {
      ww.forEachWorkerOut(((xw, Kw, ow) => {
        if ((0, sw.Pe)(xw)) try {
          var vw;
          null === (vw = dw.worldgen) || void 0 === vw || vw.take(xw, ow)
        } catch (Ww) {
          ww.crash(Jw, Ww)
        } else try {
          var Ow;
          null === (Ow = dw.mesh) || void 0 === Ow || Ow.take(xw, Kw, ow)
        } catch (Ww) {
          ww.crash(qw, Ww)
        }
      }))
    }
    const rw = 1048576;

    function lw(ww, dw) {
      let xw = !1;
      const sw = () => {
        xw = !1, dw()
      };
      return () => {
        !xw && ww.cursor >= rw && (xw = !0, queueMicrotask(sw))
      }
    }
    const kw = new Set([Vw, Iw, Jw, qw]);

    function Qw(ww) {
      return jw.has(ww.site) ? ww.error instanceof WebAssembly.RuntimeError || (0, Kw.m)(ww.error) : !kw.has(ww.site) && ww.error instanceof Error
    }
    const Rw = "events",
      zw = [],
      ew = "debugLog",
      Gw = "terrainTextures",
      Fw = "setShaderPack",
      Zw = "sunShadowTextures",
      Xw = "joinWarm",
      Bw = new TextDecoder;

    function Lw(ww, dw) {
      const {
        site: xw,
        error: Kw,
        header: ow
      } = ww, vw = ow ? (0, sw.Ie)(ow.lastError) : "noFrame", Ow = `CORE-${xw===Vw?vw:xw}`, Ww = null === Kw || void 0 === Kw ? "" : ` ${(0,mw.l)(Kw)}`, Sw = {
        site: xw,
        wasmBuild: dw.wasm,
        clientVersion: dw.client
      };
      return ow && (Sw.status = String(ow.status), Sw.lastError = vw, Sw.lastErrorCode = String(ow.lastError), Sw.lastErrorDetail = String(ow.lastErrorDetail), Sw.errorCount = String(ow.errorCount), Sw.frameIndex = String(ow.frameIndex), Sw.tickIndex = String(ow.tickIndex)), {
        code: Ow,
        message: `core ${xw}, last error ${vw};${Ww}`,
        details: Sw
      }
    }
    class gw {
      constructor(ww, dw, xw) {
        let sw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = ww, this.memory = dw, this.handlers = xw, this.webGpu = sw, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: zw,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Sw(ww, dw)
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
      framePaces(ww) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.k_(ww)
        } catch (dw) {
          return this.crash(nw, dw), !1
        }
      }
      renderMid(ww) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return sw.ac.Refused;
        try {
          return this.core.nD(ww, this.rings.input.cursor)
        } catch (dw) {
          return this.crash(nw, dw), sw.ac.Refused
        }
      }
      midRefusal(ww) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.o4) return Mw;
        try {
          return this.core.o4(ww)
        } catch (dw) {
          return this.crash(nw, dw), Mw
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(ww, dw) {
        var xw;
        let ow = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: vw,
          net: Ow,
          worker: Ww,
          cmd: Sw
        } = this.rings, Cw = Ow.cursor, Hw = dw && !this.drawsHeld;
        let bw = sw.$.Fatal;
        const mw = vw.cursor,
          Dw = Ww.cursor,
          Mw = Sw.cursor;
        let Iw, Nw = null;
        const yw = this.handlers.onSends;
        try {
          const dw = (Hw ? sw.vb.Draws : 0) | (ow ? sw.vb.NetAll : 0) | (yw ? sw.vb.StopForSends : 0);
          bw = (0, tw.g)((() => {
            let xw = this.core.frame(ww, mw, Ow.cursor, Dw, dw, Mw);
            for (; xw === sw.Kd && yw;) {
              var Kw;
              if (Iw ??= null === (Kw = this.gameHost) || void 0 === Kw ? void 0 : Kw.takeFault(), void 0 === Iw && !this.takeSends(yw)) return sw.$.Fatal;
              xw = this.core.pD()
            }
            return xw
          }))
        } catch (Rw) {
          Nw = {
            error: Rw
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, Iw ??= null === (xw = this.gameHost) || void 0 === xw ? void 0 : xw.takeFault();
        const Ew = this.stopped || null !== Nw || void 0 !== Iw;
        this.rings.reset(Ew ? vw.cursor : mw, Ew ? Ww.cursor : Dw, Ew ? Sw.cursor : Mw);
        const fw = null === Nw && void 0 === Iw,
          Jw = fw && !this.stopped && bw === sw.$.Fatal && 0 === this.core.e_(),
          Uw = fw && !Jw ? this.headerView() : null,
          iw = Jw ? {
            ...null !== (aw = this.lastHeader) && void 0 !== aw ? aw : (0, sw.$e)(new Uint32Array(sw.Ab)),
            status: sw.$.Fatal,
            lastError: sw.Y.CoreBusy,
            lastErrorDetail: 0
          } : null === Uw ? null : (0, sw.$e)(Uw);
        var aw;
        null !== iw && (this.lastHeader = iw);
        const Aw = null !== iw && bw !== sw.$.Fatal,
          jw = Aw && null !== Uw ? Uw[sw.Bb.NetInKept] : 0,
          hw = Aw && jw <= Cw && jw % 4 === 0 ? jw : null;
        var qw, uw;
        null !== iw && null !== hw && bw === sw.$.Errors && (null === (qw = (uw = this.handlers).onErrors) || void 0 === qw || qw.call(uw, iw));
        const rw = null === hw ? zw : this.readEvents(Cw);
        if (Ow.consume(Cw - (null !== hw && void 0 !== hw ? hw : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== hw && void 0 !== hw ? hw : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Nw) return this.crash(nw, void 0 === Iw || Iw instanceof Kw.e ? Nw.error : Iw), !1;
        if (void 0 !== Iw || null === iw) return this.crashOn(nw, Iw), !1;
        if (Jw) return this.crash(Vw, null), !1;
        const lw = this.headerView()[sw.Bb.FrameDraw];
        if (this.lastFrameKind = (0, Yw.h)(Hw, lw), bw === sw.$.Fatal) return this.crash(Vw, null), !1;
        if (null === hw) return this.crash(Pw, `the core kept ${jw} of ${Cw} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const ww = this.frameEvents,
            dw = this.headerView();
          ww.ptr = dw[sw.Bb.EventsPtr], ww.len = dw[sw.Bb.EventsLen], ww.net = rw, ww.kind = this.lastFrameKind;
          try {
            this.eventWalker(ww)
          } catch (Rw) {
            return this.crashOn(pw, Rw), !1
          }
          return this.handEnvEvents()
        }
        for (const sw of rw) {
          if (this.stopped) return !1;
          try {
            var kw, Qw;
            null === (kw = (Qw = this.handlers).onNetEvent) || void 0 === kw || kw.call(Qw, sw)
          } catch (Rw) {
            return this.crashOn(Tw, Rw), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const ow of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var ww, dw;
            null === (ww = (dw = this.handlers).onReconnectGrace) || void 0 === ww || ww.call(dw, ow)
          } catch (Kw) {
            return this.crashOn(Tw, Kw), !1
          }
        }
        for (const ow of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var xw, sw;
            null === (xw = (sw = this.handlers).onEnvEvent) || void 0 === xw || xw.call(sw, ow)
          } catch (Kw) {
            return this.crashOn(Uw, Kw), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(ww) {
        this.eventWalker = ww
      }
      get afterWalkMs() {
        var ww;
        return null !== (ww = this.frameEvents.afterWalkMs) && void 0 !== ww ? ww : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: ww
        } = this.rings;
        try {
          const dw = this.unsentUiPrefs;
          dw && ww.writeRecord(sw.Rb.UiPrefs, 0, dw.nametagCutDistance, 0, (0, sw.af)(dw)) && (this.unsentUiPrefs = null);
          const xw = this.unsentEnvPrefs;
          xw && ww.writeRecord(sw.Rb.EnvPrefs, (0, sw.Le)(xw), xw.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Kw = this.unsentLookPrefs;
          Kw && ww.writeRecord(sw.Rb.Sensitivity, 0, Kw.mouse, Kw.touch, (0, Dw.j)(Kw.fovPercent)) && (this.unsentLookPrefs = null);
          let ow = 0;
          for (const {
              aux: sw,
              payload: vw
            }
            of this.unsentOptions) {
            if (!ww.writeOptions(sw, vw)) {
              if (ww.cursor > 0) break;
              this.optionsDropped++
            }
            ow++
          }
          ow > 0 && this.unsentOptions.splice(0, ow)
        } catch (dw) {
          return this.crash(Nw, dw), !1
        }
        return !0
      }
      setHoldDraws(ww) {
        this.drawsHeld = ww
      }
      setUiPrefs(ww) {
        this.unsentUiPrefs = {
          ...ww
        }
      }
      setEnvPrefs(ww) {
        this.unsentEnvPrefs = {
          ...ww
        }
      }
      setLookPrefs(ww) {
        this.unsentLookPrefs = {
          ...ww
        }
      }
      queueOptions(ww, dw) {
        return !this.isStopped && (dw.byteLength > sw.sc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: ww,
          payload: dw
        }), !0))
      }
      setChunkCap(ww) {
        return this.callCore("setChunkCap", null, (dw => dw.tww(ww)))
      }
      shedMemory(ww) {
        const dw = this.callCore("shedMemory", null, (dw => dw.Tww(ww)));
        return 0 === dw ? null : dw
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (ww => {
          ww.Y1()
        }))
      }
      addDistanceInUse() {
        const ww = this.callCore("addDistanceInUse", null, (ww => ww.pL()));
        return 0 === ww ? null : ww
      }
      setChunkAddDistance(ww, dw) {
        return this.callCore("setChunkAddDistance", !1, (xw => xw.Yww(ww, dw)))
      }
      setGameHost(ww) {
        return this.callCore("setGameHost", !1, (dw => (dw.l_(ww), this.gameHost = ww, !0)))
      }
      setAntiCheatProbes(ww) {
        return this.callCore("setAntiCheatProbes", !1, (dw => dw.bww(ww)))
      }
      setAmbientOcclusion(ww) {
        this.callCore("setAmbientOcclusion", void 0, (dw => {
          dw.Hww(ww)
        }))
      }
      setPoseLod(ww) {
        this.callCore("setPoseLod", void 0, (dw => {
          dw.Vww(ww)
        }))
      }
      setReleaseHiddenDayNight(ww) {
        this.callCore("setReleaseHiddenDayNight", void 0, (dw => {
          dw.rG(ww)
        }))
      }
      setAmbient(ww) {
        this.callCore("setAmbient", void 0, (dw => {
          dw.yD(ww)
        }))
      }
      setDebugLog(ww, dw) {
        this.callCore(ew, void 0, (xw => {
          xw.ND(ww, dw)
        }))
      }
      takeDebugLog(ww) {
        return this.callCore(ew, [], (dw => dw.PD(ww)))
      }
      setTextureLayers(ww) {
        return this.callCore("setTextureLayers", !1, (dw => dw.Jww(ww)))
      }
      setBlockColours(ww) {
        let {
          blocks: dw,
          counts: xw,
          values: sw
        } = ww;
        return this.callCore("setBlockColours", !1, (ww => ww.pG(dw, xw, sw)))
      }
      terrainTextureNames() {
        return this.callCore(Gw, [], (ww => ww.hww()))
      }
      setTerrainTextures(ww, dw, xw, sw) {
        return this.callCore(Gw, !1, (Kw => Kw.fww(ww, xw, dw, sw)))
      }
      setShaderPack(ww, dw, xw, sw, Kw, ow) {
        return this.callCore(Fw, !1, (vw => {
          var Ow, Ww;
          return null !== (Ow = null === (Ww = vw.Pww) || void 0 === Ww ? void 0 : Ww.call(vw, ww, dw, xw, sw, Kw, ow)) && void 0 !== Ow && Ow
        }))
      }
      setShaderPackPreset(ww, dw) {
        return this.callCore(Fw, !1, (xw => {
          var sw, Kw;
          return null !== (sw = null === (Kw = xw.Dp) || void 0 === Kw ? void 0 : Kw.call(xw, ww, dw)) && void 0 !== sw && sw
        }))
      }
      setShaderPackSeconds(ww) {
        return this.callCore(Fw, !1, (dw => !!dw.yww && (dw.yww(ww), !0)))
      }
      warmBeforeJoin(ww, dw, xw) {
        (0, Hw.d)(dw, performance.now()), dw !== bw.c.Joined && ((0, Cw.p)(this.webGpu), (0, Cw.d)(this.webGpu)) || this.callCore(Xw, void 0, (sw => {
          var Kw;
          null === (Kw = sw.q_) || void 0 === Kw || Kw.call(sw, ww, dw, xw)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Xw, null, (ww => {
          var dw, xw;
          return null !== (dw = null === (xw = ww.r_) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : null
        }))
      }
      takeJoinWarmCounts() {
        return this.callCore(Xw, new Uint32Array, (ww => {
          var dw, xw;
          return null !== (dw = null === (xw = ww.XM) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : new Uint32Array
        }))
      }
      takeHeldRows() {
        return this.callCore(Iw, [], (ww => {
          var dw, xw;
          return null !== (dw = null === (xw = ww.aww) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(Zw, null, (ww => {
          var dw, xw;
          return null !== (dw = null === (xw = ww.Uww) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : null
        }))
      }
      setSunShadowTexture(ww, dw, xw, sw, Kw) {
        this.callCore(Zw, void 0, (ow => {
          var vw;
          null === (vw = ow.Eww) || void 0 === vw || vw.call(ow, ww, dw, xw, sw, Kw)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(Zw, [], (ww => {
          var dw, xw;
          return null !== (dw = null === (xw = ww.Aww) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(Zw, null, (ww => {
          var dw, xw;
          return null !== (dw = null === (xw = ww.iww) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(Iw, null, (ww => {
          var dw, xw;
          return null !== (dw = null === (xw = ww.pww) || void 0 === xw ? void 0 : xw.call(ww)) && void 0 !== dw ? dw : null
        }))
      }
      callCore(ww, dw, xw) {
        if (this.stopped) return dw;
        try {
          return xw(this.core)
        } catch (sw) {
          return this.crash(ww, sw), dw
        }
      }
      readEvents(ww) {
        this.netOffsets.length = 0;
        const dw = this.headerView(),
          xw = dw[sw.Bb.EventsPtr],
          Kw = dw[sw.Bb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Kw) return zw;
        const ow = [],
          vw = this.memory().buffer;
        if (xw % 4 !== 0 || xw + Kw > vw.byteLength) return this.crash(Rw, `events of ${Kw} bytes at ${xw} outside ${vw.byteLength} bytes of memory`), zw;
        const Ow = new DataView(vw, xw, Kw),
          Ww = this.rings.net,
          Sw = (dw, xw) => dw + xw <= ww ? Ww.copyWritten(dw, xw) : null;
        let Cw = 0;
        for (; Cw < Kw;) {
          const ww = Cw + sw.kb,
            dw = ww <= Kw ? Ow.getUint32(Cw, !0) : -1,
            Ww = dw >>> 16;
          if (dw < 0 || Ww > Kw - ww) return this.crash(Rw, `event record at ${Cw} overruns its ${Kw} bytes`), zw;
          const pw = 65535 & dw,
            Tw = dw => Ow.getUint32(ww + 4 * dw, !0);
          if (pw === sw.nb.RawMessage) {
            const ww = Ww >= sw.hd.BYTES ? 65535 & Tw(1) : -1,
              dw = ww === sw.hd.STRING_TYPE,
              xw = Ww === (dw ? sw.hd.STRING_TYPE_BYTES : sw.hd.BYTES) ? Sw(Tw(2), Tw(3)) : null,
              Kw = dw && xw ? Sw(Tw(4), Tw(5)) : null;
            if (!xw || dw && !Kw) return this.crash(Rw, `RawMessage at ${Cw} of ${Ww} bytes names bytes outside net-in`), zw;
            this.netOffsets.push(Cw), ow.push({
              type: "message",
              conn: Tw(0),
              yO: ww,
              payloadKind: Tw(1) >>> 16,
              payload: xw,
              stringType: Kw ? Bw.decode(Kw) : null
            })
          } else if (pw === sw.nb.CoreErrors) {
            var Hw, bw;
            const ww = Ww >= 4 ? Tw(0) : -1;
            if (ww < 0 || ww > sw.X.PAIRS_MAX || Ww !== 4 * (sw.X.FIXED_WORDS + sw.X.PAIR_WORDS * ww)) return this.crash(Rw, `CoreErrors at ${Cw} of ${Ww} bytes`), zw;
            const dw = [];
            for (let xw = 0; xw < ww; xw++) dw.push({
              code: Tw(1 + 2 * xw),
              detail: Tw(2 + 2 * xw)
            });
            null === (Hw = (bw = this.handlers).onCoreErrors) || void 0 === Hw || Hw.call(bw, dw, Tw(1 + 2 * ww))
          } else if (pw === sw.nb.RenderReload) {
            var mw, Dw;
            if (Ww !== sw.rd.BYTES) return this.crash(Rw, `RenderReload at ${Cw} of ${Ww} bytes`), zw;
            null === (mw = (Dw = this.handlers).onRenderReload) || void 0 === mw || mw.call(Dw, Tw(0), Tw(1), Tw(2))
          } else if (pw === sw.nb.JoinPreloadEnded) {
            var Yw, tw;
            if (Ww !== sw.Ub.BYTES) return this.crash(Rw, `JoinPreloadEnded at ${Cw} of ${Ww} bytes`), zw;
            null === (Yw = (tw = this.handlers).onJoinPreloadEnded) || void 0 === Yw || Yw.call(tw, {
              chunks: Tw(sw.Ub.CHUNKS),
              bytes: Tw(sw.Ub.BYTES_HELD),
              asked: Tw(sw.Ub.ASKED),
              replaced: Tw(sw.Ub.REPLACED),
              dropped: Tw(sw.Ub.DROPPED)
            })
          } else if (pw === sw.nb.Images) {
            var Mw, nw;
            null === (Mw = (nw = this.handlers).onImages) || void 0 === Mw || Mw.call(nw, new Uint8Array(vw.slice(xw + ww, xw + ww + Ww)))
          } else if (pw === sw.nb.ModelRequests)
            for (let xw = 0; xw < Ww >>> 2; xw++) {
              var Vw, Iw;
              null === (Vw = (Iw = this.handlers).onModelRequest) || void 0 === Vw || Vw.call(Iw, Tw(xw))
            } else if (pw === sw.nb.ModelTaken) {
              var Nw, Pw;
              if (Ww < 4) return this.crash(Rw, `ModelTaken at ${Cw} of ${Ww} bytes`), zw;
              const ww = new Uint32Array((Ww >>> 2) - 1);
              for (let dw = 0; dw < ww.length; dw++) ww[dw] = Tw(1 + dw);
              null === (Nw = (Pw = this.handlers).onModelTaken) || void 0 === Nw || Nw.call(Pw, Tw(0), ww)
            } else if (pw === sw.nb.TerrainTexturesWanted) {
            var yw, Ew;
            if (0 !== Ww) return this.crash(Rw, `TerrainTexturesWanted at ${Cw} of ${Ww} bytes`), zw;
            null === (yw = (Ew = this.handlers).onTerrainTexturesWanted) || void 0 === yw || yw.call(Ew)
          } else if (pw === sw.nb.KeepAliveDue) {
            var fw, Jw;
            if (Ww > sw.Vb) return this.crash(Rw, `KeepAliveDue at ${Cw} of ${Ww} bytes`), zw;
            null === (fw = (Jw = this.handlers).onKeepAlive) || void 0 === fw || fw.call(Jw, new Uint8Array(vw, xw + ww, Ww).slice())
          } else if (pw === sw.nb.ConnectionState) {
            if (Ww !== sw.L) return this.crash(Rw, `ConnectionState at ${Cw} of ${Ww} bytes`), zw;
            this.netOffsets.push(Cw), ow.push({
              type: "connection",
              conn: Tw(0),
              phase: Tw(1),
              code: 0 | Tw(2)
            })
          } else if (pw === sw.nb.EnvLighting || pw === sw.nb.SkyImages) {
            if (Ww !== (pw === sw.nb.EnvLighting ? sw.hb : sw.Pd)) return this.crash(Rw, `event ${pw} at ${Cw} of ${Ww} bytes`), zw;
            this.envEvents.push({
              kind: pw,
              payload: new Uint8Array(vw.slice(xw + ww, xw + ww + Ww))
            })
          } else if (pw === sw.nb.ReconnectGrace) {
            if (Ww !== sw.Jc) return this.crash(Rw, `ReconnectGrace at ${Cw} of ${Ww} bytes`), zw;
            const ww = Tw(2);
            this.graceEvents.push({
              conn: Tw(0),
              graceMs: Tw(1),
              sessionBased: 0 !== (ww & sw.id.SessionBased),
              replayOffer: 0 !== (ww & sw.id.ReplayOffer)
            })
          }
          Cw = ww + (0, sw._e)(Ww)
        }
        return ow
      }
      takeSends(ww) {
        this.atSendsStop = !0;
        try {
          ww()
        } catch (dw) {
          this.crashOn(Aw, dw)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(ww) {
        this.forEachOut(Ew, "net-out", sw.Bb.NetOutPtr, sw.Bb.NetOutLen, sw.jc, 0, ((dw, xw, Kw, ow) => {
          const vw = (0, sw.Ue)(xw);
          vw === sw.nc.Frame ? ww((0, sw.Qe)(xw), Kw) : this.crash(Ew, `net-out record at ${ow} is kind ${vw}, not a frame`)
        }))
      }
      forEachWorkerOut(ww) {
        this.forEachOut(fw, "worker-out", sw.Bb.WorkerOutPtr, sw.Bb.WorkerOutLen, sw.je, 4, ((dw, xw, Kw, ow) => {
          const vw = 255 & dw,
            Ow = vw === sw.Be.Init ? this.initOf(Kw, ow) : Kw;
          null !== Ow && ww(vw, dw >>> 8 & 16777215, Ow)
        }))
      }
      initOf(ww, dw) {
        const xw = this.memory().buffer;
        if (ww.byteLength !== sw.Fb) return this.crash(fw, `worker-out Init record at ${dw} is ${ww.byteLength} bytes, not a view`), null;
        const Kw = new DataView(ww.buffer, ww.byteOffset, sw.Fb),
          ow = Kw.getUint32(0, !0),
          vw = Kw.getUint32(4, !0);
        return ow + vw > xw.byteLength ? (this.crash(fw, `worker-out Init record at ${dw} names ${vw} bytes at ${ow} outside ${xw.byteLength} bytes of memory`), null) : new Uint8Array(xw, ow, vw)
      }
      forEachOut(ww, dw, xw, Kw, ow, vw, Ow) {
        if (!this.headerReadable()) return;
        const Ww = this.headerView(),
          Sw = Ww[xw],
          Cw = Ww[Kw];
        if (0 === Cw) return;
        const Hw = this.memory().buffer;
        if (Sw % 4 !== 0 || Sw + Cw > Hw.byteLength) return void this.crash(ww, `${dw} of ${Cw} bytes at ${Sw} outside ${Hw.byteLength} bytes of memory`);
        const bw = new DataView(Hw, Sw, Cw);
        let mw = 0;
        for (; mw < Cw;) {
          const xw = mw + ow,
            Kw = xw <= Cw ? bw.getUint32(mw + vw, !0) : -1;
          if (Kw < 0 || Kw > Cw - xw) return void this.crash(ww, `${dw} record at ${mw} overruns its ${Cw} bytes`);
          if (Ow(bw.getUint32(mw, !0), bw.getUint32(mw + 4, !0), new Uint8Array(Hw, Sw + xw, Kw), mw), this.stopped) return;
          mw = xw + (0, sw._e)(Kw)
        }
      }
      forEachEvent(ww) {
        if (this.stopped || null === this.lastHeader) return;
        const dw = this.headerView(),
          xw = dw[sw.Bb.EventsPtr],
          Kw = dw[sw.Bb.EventsLen];
        if (0 === Kw) return;
        const ow = this.memory().buffer;
        if (xw % 4 !== 0 || xw + Kw > ow.byteLength) return void this.crash(Rw, `events of ${Kw} bytes at ${xw} outside ${ow.byteLength} bytes of memory`);
        const vw = new DataView(ow, xw, Kw);
        let Ow = 0;
        for (; Ow < Kw;) {
          const dw = Ow + sw.kb,
            xw = dw <= Kw ? vw.getUint32(Ow, !0) : -1,
            ow = xw >>> 16;
          if (xw < 0 || ow > Kw - dw) return void this.crash(Rw, `event record at ${Ow} overruns its ${Kw} bytes`);
          ww(65535 & xw, vw, dw, ow), Ow = dw + (0, sw._e)(ow)
        }
      }
      crashOn(ww, dw) {
        dw instanceof Kw.e ? this.crash(Rw, dw.message) : this.crash(ww, dw)
      }
      retire() {
        this.stopped = !0
      }
      crash(ww, dw) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: ww,
          error: dw,
          header: this.lastHeader
        }))
      }
      headerWord(ww) {
        return this.headerReadable() ? this.headerView()[ww] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(ww) {
        const dw = this.loadCountWords();
        return null !== dw && (ww.chunksReceived = dw[sw._b.ChunksReceived], ww.chunksCancelled = this.headerView()[sw.Bb.ChunksCancelled], ww.chunksStored = dw[sw._b.ChunksStored], ww.jobsSent = dw[sw._b.JobsSent], ww.jobsDone = dw[sw._b.JobsDone], ww.jobsInFlight = dw[sw._b.JobsInFlight], ww.workersLive = dw[sw._b.WorkersLive], ww.workersRetired = dw[sw._b.WorkersRetired], !0)
      }
      readWorldgenCounts(ww) {
        const dw = this.loadCountWords();
        return null !== dw && (ww.results = dw[sw._b.WorldgenResults], ww.workerMs = dw[sw._b.WorldgenWorkerMs], ww.Vb = dw[sw._b.WorldgenKept], ww.replaced = dw[sw._b.WorldgenReplaced], !0)
      }
      readFillCounts(ww) {
        const dw = this.loadCountWords();
        return null !== dw && (ww.chunksWanted = dw[sw._b.ChunksWanted], ww.jobsOpen = dw[sw._b.JobsInFlight] + dw[sw._b.JobsQueued], ww.jobsDone = dw[sw._b.JobsDone], !0)
      }
      readFirstViewChunks() {
        const ww = this.loadCountWords();
        return null === ww ? null : {
          received: ww[sw._b.ChunksReceived],
          Sw: this.headerView()[sw.Bb.ChunksCancelled],
          stored: ww[sw._b.ChunksStored],
          generated: ww[sw._b.WorldgenResults],
          requestsWaiting: ww[sw._b.RequestsWaiting],
          oldestRequestMs: ww[sw._b.OldestRequestMs]
        }
      }
      readViewQueuedPrograms() {
        var ww, dw;
        const xw = null !== (ww = null === (dw = this.loadCountWords()) || void 0 === dw ? void 0 : dw[sw._b.ViewQueuedPrograms]) && void 0 !== ww ? ww : 0;
        return 0 === xw ? null : xw - 1
      }
      readFirstViewWait(ww, dw) {
        const xw = this.loadCountWords();
        return null === xw ? null : [xw[sw._b.FirstViewLinkMs], xw[sw._b.FirstViewTerrainMs], xw[sw._b.FirstViewHeldMs], xw[sw._b.FirstViewOtherMs], xw[sw._b.FirstViewGaps], xw[sw._b.FirstViewGapMs], ww, dw]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const ww = this.core.VD();
        if (0 === ww) return null;
        const dw = this.memory().buffer;
        return dw !== this.loadCountsBuffer && (this.loadCountsBuffer = dw, this.loadCounts = new Uint32Array(dw, ww, sw.Xb)), this.loadCounts
      }
      headerView() {
        const ww = this.memory().buffer;
        return ww !== this.headerBuffer && (this.headerBuffer = ww, this.header = new Uint32Array(ww, this.core.e_(), sw.Ab)), this.header
      }
    }
  },
  42441: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      h: () => Hw
    });
    var sw = xw(1693),
      Kw = xw(6447),
      ow = xw(42445);
    const vw = ["warm_cut", "warm_compiling", "warm_done", "warm_uncounted"];
    let Ow = null,
      Ww = null,
      Sw = !1;

    function Cw(ww, dw) {
      ww !== ow.c.Joined ? (Ow ??= dw, Sw ||= null !== Ww) : Ww = dw
    }

    function Hw(ww) {
      const dw = ww.webGpu ? (0, Kw.k)() : null;
      if (null === dw || null === Ow || null === Ww) return;
      const xw = Ww - Ow;
      (0, sw.I)(Sw ? [{
        value: "warm_rejoined",
        amount: xw
      }] : function(ww, dw, xw) {
        if (!ww) return [{
          value: "warm_app",
          amount: xw
        }];
        if (0 === dw.length) return [{
          value: "warm_unstarted",
          amount: xw
        }];
        const [sw, Kw, ow, Ow] = dw, Ww = vw[sw];
        if ("warm_uncounted" === Ww) return [{
          value: Ww,
          amount: xw
        }];
        return [{
          value: Ww,
          amount: xw
        }, {
          value: "warm_built",
          amount: Kw
        }, {
          value: "warm_view_ready",
          amount: Ow
        }, {
          value: "warm_view_left",
          amount: ow - Ow
        }]
      }("early" === dw, ww.takeJoinWarmCounts(), xw))
    }
  },
  42445: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
      Home: 0,
      Play: 1,
      Joined: 2
    }
  },
  42451: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      g: () => ow
    });
    var sw = xw(8244);
    let Kw = null;

    function ow(ww) {
      Kw = {
        scanned: !1
      };
      try {
        return ww()
      } finally {
        Kw = null
      }
    }

    function vw() {
      const ww = Kw;
      if (null === ww) return (0, sw.c)();
      const dw = (0, sw.c)(!ww.scanned);
      return ww.scanned = !0, dw
    }
  },
  42569: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  42510: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Sw,
      f: () => vw,
      h: () => Ow,
      l: () => ow
    });
    var sw = xw(6436),
      Kw = xw(6430);

    function ow(ww) {
      return null !== ww && void 0 !== ww && ww.sunShadow ? "all" : null !== ww && void 0 !== ww && ww.airShadow ? "air" : "none"
    }

    function vw(ww, dw) {
      if (void 0 === ww.builtIn) return function(ww, dw) {
        const xw = ww.filter((ww => (0, sw.m)([ww], dw))),
          Kw = ww => xw.some((dw => dw[ww]));
        return {
          sceneDepth: Kw("sceneDepth"),
          sunShadow: Kw("sunShadow"),
          airShadow: Kw("airShadow")
        }
      }(ww.variants, dw);
      return {
        sceneDepth: (0, Kw.i)(dw) && Kw.d[ww.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function Ow(ww, dw) {
      return dw && function(ww) {
        return Ww.test(ww)
      }(ww) ? `${ww}_spot` : ww
    }
    const Ww = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function Sw(ww) {
      if (void 0 === ww.builtIn) return "compiled";
      const dw = ww.plantless ? "builtin_plantless" : "builtin",
        xw = (0, Kw.g)(ww.builtIn);
      return 0 === xw ? dw : `${dw}_levers${xw}`
    }
  },
  42097: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ow,
      h: () => ow,
      l: () => Sw
    });
    var sw = xw(7);
    const Kw = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function ow(ww) {
      if (ww instanceof WebAssembly.RuntimeError) return !0;
      const dw = ww instanceof Error ? ww.stack : void 0;
      return "string" === typeof dw && Kw.test(dw)
    }
    const vw = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Ow(ww) {
      var dw;
      let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(ww instanceof Error) || !vw.test(ww.message)) return {};
      if (!("detached" in xw)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, sw.Q)(null === (dw = (0, sw.M)(xw, "detached")) || void 0 === dw ? void 0 : dw.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Ww = 500;

    function Sw(ww) {
      let dw = "[object Object]";
      try {
        dw = String(ww)
      } catch {}
      if ("[object Object]" !== dw) return dw;
      try {
        var xw, sw;
        return null !== (xw = null === (sw = JSON.stringify(ww)) || void 0 === sw ? void 0 : sw.slice(0, Ww)) && void 0 !== xw ? xw : dw
      } catch {
        return dw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);