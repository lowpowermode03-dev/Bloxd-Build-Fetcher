export const id = 308;
export const ids = [308];
export const modules = {
  42076: (hh, bh, Bh) => {
    function xh(hh, bh, Bh) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(hh, bh).getContext("2d", Bh);
      const xh = document.createElement("canvas");
      return xh.width = hh, xh.height = bh, xh.getContext("2d", Bh)
    }

    function Vh(hh, bh) {
      return hh.getContext("2d", bh)
    }
    Bh.d(bh, {
      e: () => Vh,
      f: () => xh
    })
  },
  42353: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh
    });
    const xh = 1 << 20,
      Vh = 1 << 21,
      kh = 1024,
      Oh = 2048;

    function vh(hh, bh, Bh) {
      const vh = hh + xh,
        Zh = bh + kh,
        Rh = Bh + xh;
      return vh < 0 || vh >= Vh || Rh < 0 || Rh >= Vh || Zh < 0 || Zh >= Oh ? -1 : (vh * Vh + Rh) * Oh + Zh
    }
  },
  42348: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => xh,
      e: () => Oh,
      i: () => Vh,
      k: () => kh,
      m: () => nh,
      o: () => Rh,
      p: () => Zh,
      r: () => vh
    });
    Bh(6290);
    Bh(42353);

    function xh(hh) {}

    function Vh(hh) {}

    function kh(hh) {}

    function Oh(hh) {}

    function vh(hh) {}

    function Zh(hh, bh, Bh) {}

    function Rh(hh) {}

    function nh(hh) {}
  },
  42337: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => ih,
      g: () => Eh,
      j: () => Sh,
      n: () => gh,
      p: () => Fh,
      r: () => Ch,
      t: () => wh,
      x: () => lh,
      z: () => Jh,
      A: () => yh,
      D: () => Lh,
      G: () => Dh,
      I: () => Mh,
      M: () => sh,
      P: () => zh
    });
    var xh = Bh(8389),
      Vh = Bh(42340),
      kh = (Bh(42348), Bh(6));
    class Oh {
      constructor(hh, bh) {
        this.memory = hh, this.access = bh, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new kh.h(0), this.f32 = new kh.e(0), this.u8 = new kh.b(0), this.dataView = new kh.g(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, kh.K)(this.memory()), this.u32 = new kh.h(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new kh.e(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new kh.b(this.buffer, this.ptr, this.capacity), this.dataView = new kh.g(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, kh.K)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(hh) {
        return !!this.fits(hh) || (this.dropped++, !1)
      }
      fits(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Bh = bh + hh;
        return Bh <= this.capacity || Bh <= xh._c && 0 !== this.access.reserve(Bh) && (this.refresh(), Bh <= this.capacity)
      }
      consume(hh) {
        const bh = this.cursor - hh;
        bh > 0 && hh > 0 && (this.ensureViews(), this.u8.copyWithin(0, hh, this.cursor)), this.cursor = bh > 0 ? bh : 0
      }
      writeRecord(hh, bh, Bh, Vh, kh) {
        if (!this.room(xh.Ib)) return !1;
        const Oh = this.cursor >>> 2;
        return this.u32[Oh] = 65535 & hh | (65535 & bh) << 16, this.f32[Oh + 1] = Bh, this.f32[Oh + 2] = Vh, this.u32[Oh + 3] = kh >>> 0, this.cursor += xh.Ib, !0
      }
      writeOptions(hh, bh) {
        const Bh = bh.byteLength,
          Vh = xh.Ib + (0, xh.Ce)(Bh);
        if (!this.fits(Vh)) return !1;
        const kh = this.cursor,
          Oh = kh >>> 2;
        this.u32[Oh] = xh.Kb.Options, this.u32[Oh + 1] = Bh, this.u32[Oh + 2] = 0, this.u32[Oh + 3] = hh >>> 0;
        const vh = kh + xh.Ib;
        return this.u8.set(bh, vh), this.u8.fill(0, vh + Bh, kh + Vh), this.cursor += Vh, !0
      }
      writeWorkerRecord(hh, bh, Bh, Vh, kh, Oh) {
        const vh = Oh.byteLength,
          Zh = xh.Wd + (0, xh.Ce)(vh);
        if (vh > xh.Vd) return this.dropped++, !1;
        if (!this.room(Zh)) return !1;
        const Rh = this.cursor,
          nh = Rh >>> 2;
        this.u32[nh] = hh >>> 0, this.u32[nh + 1] = 65535 & bh | (65535 & Bh) << 16, this.u32[nh + 2] = Vh >>> 0, this.u32[nh + 3] = kh >>> 0, this.u32[nh + 4] = vh;
        const oh = Rh + xh.Wd;
        return this.u8.set(Oh, oh), this.u8.fill(0, oh + vh, Rh + Zh), this.cursor += Zh, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(hh, bh) {
        return this.writeNet(xh.rc.Frame, hh, bh)
      }
      writeOpen(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(xh.rc.Open, hh, Zh(bh))
      }
      writeClose(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(xh.rc.Close, hh, Zh(bh))
      }
      writeNet(hh, bh, Bh) {
        const Vh = Bh.byteLength,
          kh = xh.qc + (0, xh.Ce)(Vh);
        if (Vh > xh.kc) return this.dropped++, !1;
        if (!this.room(kh)) return !1;
        const Oh = this.cursor;
        this.u32[Oh >>> 2] = Vh, this.u32[1 + (Oh >>> 2)] = (0, xh.ye)(hh, bh);
        const vh = Oh + xh.qc;
        return this.u8.set(Bh, vh), this.u8.fill(0, vh + Vh, Oh + kh), this.cursor += kh, !0
      }
      wW(hh, bh, Bh) {
        const Vh = xh.D + (0, xh.Ce)(Bh);
        if (!this.room(Vh)) return -1;
        const kh = this.cursor;
        this.u32[kh >>> 2] = 65535 & hh | (65535 & bh) << 16, this.u32[1 + (kh >>> 2)] = Bh;
        const Oh = kh + xh.D;
        return this.u8.fill(0, Oh, kh + Vh), this.cursor += Vh, Oh
      }
      growForCmd(hh) {
        return this.fits(xh.D + (0, xh.Ce)(hh), 0)
      }
      writeCmd(hh, bh, Bh) {
        const xh = this.wW(hh, bh, Bh.byteLength);
        return !(xh < 0) && (this.u8.set(Bh, xh), !0)
      }
      copyWritten(hh, bh) {
        return this.ensureViews(), this.u8.slice(hh, hh + bh)
      }
    }
    const vh = new kh.b(0);

    function Zh(hh) {
      if (0 === hh) return vh;
      const bh = new kh.b(xh.oc);
      for (let Bh = 0; Bh < xh.oc; Bh++) bh[Bh] = hh >>> 8 * Bh & 255;
      return bh
    }
    class Rh {
      constructor(hh, bh) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new Oh(bh, {
          ptr: () => hh.wH(),
          capacity: () => hh.M_(),
          reserve: bh => hh.Hhh(bh)
        }), this.net = new Oh(bh, {
          ptr: () => hh.bhh(),
          capacity: () => hh.hhh(),
          reserve: bh => hh.thh(bh)
        }), this.worker = new Oh(bh, {
          ptr: () => hh.Uhh(),
          capacity: () => hh.rhh(),
          reserve: bh => hh.fhh(bh)
        }), this.cmd = new Oh(bh, {
          ptr: () => hh.o_(),
          capacity: () => hh.v_(),
          reserve: bh => hh.R_(bh)
        })
      }
      reset(hh, bh, Bh) {
        this.input.consume(hh), this.worker.consume(bh), this.cmd.consume(Bh)
      }
    }
    var nh = Bh(6334),
      oh = Bh(42358),
      Wh = Bh(42364),
      Th = Bh(42001),
      Hh = Bh(4843),
      th = Bh(8387),
      fh = Bh(42372);
    const Xh = 1 << 24,
      Kh = "coreFrame",
      mh = "fatalStatus",
      wh = "otherCall",
      lh = "coreRings",
      Ch = "netIn",
      ih = "abi",
      Yh = "netOut",
      Qh = "workerOut",
      Lh = "worldgenHost",
      ph = "eventWalker",
      dh = "netEvent",
      Ih = "envEvent",
      Jh = "sharedTables",
      Sh = "inputAction",
      ah = "frameSends",
      Nh = new Set([ph, dh, Ih, ah, Sh, Jh]),
      gh = "wasmMemory",
      Fh = "meshHost";

    function sh(hh, bh) {
      hh.forEachWorkerOut(((Bh, Vh, kh) => {
        if ((0, xh.se)(Bh)) try {
          var Oh;
          null === (Oh = bh.worldgen) || void 0 === Oh || Oh.take(Bh, kh)
        } catch (Zh) {
          hh.crash(Lh, Zh)
        } else try {
          var vh;
          null === (vh = bh.mesh) || void 0 === vh || vh.take(Bh, Vh, kh)
        } catch (Zh) {
          hh.crash(Fh, Zh)
        }
      }))
    }
    const qh = 1048576;

    function zh(hh, bh) {
      let Bh = !1;
      const xh = () => {
        Bh = !1, bh()
      };
      return () => {
        !Bh && hh.cursor >= qh && (Bh = !0, queueMicrotask(xh))
      }
    }
    const ch = new Set([mh, wh, Lh, Fh]);

    function Dh(hh) {
      return Nh.has(hh.site) ? hh.error instanceof WebAssembly.RuntimeError || (0, Vh.k)(hh.error) : !ch.has(hh.site) && hh.error instanceof Error
    }
    const jh = "events",
      eh = [],
      Gh = "debugLog",
      yh = "terrainTextures",
      Ph = "setShaderPack",
      rh = "sunShadowTextures",
      Uh = "joinWarm",
      Ah = new TextDecoder;

    function Mh(hh, bh) {
      const {
        site: Bh,
        error: Vh,
        header: kh
      } = hh, Oh = kh ? (0, xh.oe)(kh.lastError) : "noFrame", vh = `CORE-${Bh===mh?Oh:Bh}`, Zh = null === Vh || void 0 === Vh ? "" : ` ${(0,Th.e)(Vh)}`, Rh = {
        site: Bh,
        wasmBuild: bh.wasm,
        clientVersion: bh.client
      };
      return kh && (Rh.status = String(kh.status), Rh.lastError = Oh, Rh.lastErrorCode = String(kh.lastError), Rh.lastErrorDetail = String(kh.lastErrorDetail), Rh.errorCount = String(kh.errorCount), Rh.frameIndex = String(kh.frameIndex), Rh.tickIndex = String(kh.tickIndex)), {
        code: vh,
        message: `core ${Bh}, last error ${Oh};${Zh}`,
        details: Rh
      }
    }
    class Eh {
      constructor(hh, bh, Bh) {
        let xh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = hh, this.memory = bh, this.handlers = Bh, this.webGpu = xh, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: eh,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Rh(hh, bh)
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
      framePaces(hh) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.y_(hh)
        } catch (bh) {
          return this.crash(Kh, bh), !1
        }
      }
      renderMid(hh) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return xh.bc.Refused;
        try {
          return this.core.LH(hh, this.rings.input.cursor)
        } catch (bh) {
          return this.crash(Kh, bh), xh.bc.Refused
        }
      }
      midRefusal(hh) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.R0) return Xh;
        try {
          return this.core.R0(hh)
        } catch (bh) {
          return this.crash(Kh, bh), Xh
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(hh, bh) {
        var Bh;
        let kh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: Oh,
          net: vh,
          worker: Zh,
          cmd: Rh
        } = this.rings, nh = vh.cursor, oh = bh && !this.drawsHeld;
        let Wh = xh.Z.Fatal;
        const Th = Oh.cursor,
          Hh = Zh.cursor,
          Xh = Rh.cursor;
        let wh, lh = null;
        const ih = this.handlers.onSends;
        try {
          const bh = (oh ? xh.sb.Draws : 0) | (kh ? xh.sb.NetAll : 0) | (ih ? xh.sb.StopForSends : 0);
          Wh = (0, fh.e)((() => {
            let Bh = this.core.frame(hh, Th, vh.cursor, Hh, bh, Xh);
            for (; Bh === xh.zd && ih;) {
              var Vh;
              if (wh ??= null === (Vh = this.gameHost) || void 0 === Vh ? void 0 : Vh.takeFault(), void 0 === wh && !this.takeSends(ih)) return xh.Z.Fatal;
              Bh = this.core.FH()
            }
            return Bh
          }))
        } catch (jh) {
          lh = {
            error: jh
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, wh ??= null === (Bh = this.gameHost) || void 0 === Bh ? void 0 : Bh.takeFault();
        const Yh = this.stopped || null !== lh || void 0 !== wh;
        this.rings.reset(Yh ? Oh.cursor : Th, Yh ? Zh.cursor : Hh, Yh ? Rh.cursor : Xh);
        const Qh = null === lh && void 0 === wh,
          Lh = Qh && !this.stopped && Wh === xh.Z.Fatal && 0 === this.core.U_(),
          Ih = Qh && !Lh ? this.headerView() : null,
          Jh = Lh ? {
            ...null !== (Sh = this.lastHeader) && void 0 !== Sh ? Sh : (0, xh.Ee)(new Uint32Array(xh.zb)),
            status: xh.Z.Fatal,
            lastError: xh.X.CoreBusy,
            lastErrorDetail: 0
          } : null === Ih ? null : (0, xh.Ee)(Ih);
        var Sh;
        null !== Jh && (this.lastHeader = Jh);
        const ah = null !== Jh && Wh !== xh.Z.Fatal,
          Nh = ah && null !== Ih ? Ih[xh.Bb.NetInKept] : 0,
          gh = ah && Nh <= nh && Nh % 4 === 0 ? Nh : null;
        var Fh, sh;
        null !== Jh && null !== gh && Wh === xh.Z.Errors && (null === (Fh = (sh = this.handlers).onErrors) || void 0 === Fh || Fh.call(sh, Jh));
        const qh = null === gh ? eh : this.readEvents(nh);
        if (vh.consume(nh - (null !== gh && void 0 !== gh ? gh : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== gh && void 0 !== gh ? gh : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== lh) return this.crash(Kh, void 0 === wh || wh instanceof Vh.c ? lh.error : wh), !1;
        if (void 0 !== wh || null === Jh) return this.crashOn(Kh, wh), !1;
        if (Lh) return this.crash(mh, null), !1;
        const zh = this.headerView()[xh.Bb.FrameDraw];
        if (this.lastFrameKind = (0, th.h)(oh, zh), Wh === xh.Z.Fatal) return this.crash(mh, null), !1;
        if (null === gh) return this.crash(Ch, `the core kept ${Nh} of ${nh} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const hh = this.frameEvents,
            bh = this.headerView();
          hh.ptr = bh[xh.Bb.EventsPtr], hh.len = bh[xh.Bb.EventsLen], hh.net = qh, hh.kind = this.lastFrameKind;
          try {
            this.eventWalker(hh)
          } catch (jh) {
            return this.crashOn(ph, jh), !1
          }
          return this.handEnvEvents()
        }
        for (const xh of qh) {
          if (this.stopped) return !1;
          try {
            var ch, Dh;
            null === (ch = (Dh = this.handlers).onNetEvent) || void 0 === ch || ch.call(Dh, xh)
          } catch (jh) {
            return this.crashOn(dh, jh), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const kh of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var hh, bh;
            null === (hh = (bh = this.handlers).onReconnectGrace) || void 0 === hh || hh.call(bh, kh)
          } catch (Vh) {
            return this.crashOn(dh, Vh), !1
          }
        }
        for (const kh of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Bh, xh;
            null === (Bh = (xh = this.handlers).onEnvEvent) || void 0 === Bh || Bh.call(xh, kh)
          } catch (Vh) {
            return this.crashOn(Ih, Vh), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(hh) {
        this.eventWalker = hh
      }
      get afterWalkMs() {
        var hh;
        return null !== (hh = this.frameEvents.afterWalkMs) && void 0 !== hh ? hh : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: hh
        } = this.rings;
        try {
          const bh = this.unsentUiPrefs;
          bh && hh.writeRecord(xh.Kb.UiPrefs, 0, bh.nametagCutDistance, 0, (0, xh.Ge)(bh)) && (this.unsentUiPrefs = null);
          const Bh = this.unsentEnvPrefs;
          Bh && hh.writeRecord(xh.Kb.EnvPrefs, (0, xh.re)(Bh), Bh.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const Vh = this.unsentLookPrefs;
          Vh && hh.writeRecord(xh.Kb.Sensitivity, 0, Vh.mouse, Vh.touch, (0, Hh.j)(Vh.fovPercent)) && (this.unsentLookPrefs = null);
          let kh = 0;
          for (const {
              aux: xh,
              payload: Oh
            }
            of this.unsentOptions) {
            if (!hh.writeOptions(xh, Oh)) {
              if (hh.cursor > 0) break;
              this.optionsDropped++
            }
            kh++
          }
          kh > 0 && this.unsentOptions.splice(0, kh)
        } catch (bh) {
          return this.crash(lh, bh), !1
        }
        return !0
      }
      setHoldDraws(hh) {
        this.drawsHeld = hh
      }
      setUiPrefs(hh) {
        this.unsentUiPrefs = {
          ...hh
        }
      }
      setEnvPrefs(hh) {
        this.unsentEnvPrefs = {
          ...hh
        }
      }
      setLookPrefs(hh) {
        this.unsentLookPrefs = {
          ...hh
        }
      }
      queueOptions(hh, bh) {
        return !this.isStopped && (bh.byteLength > xh.wc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: hh,
          payload: bh
        }), !0))
      }
      setChunkCap(hh) {
        return this.callCore("setChunkCap", null, (bh => bh.Qhh(hh)))
      }
      shedMemory(hh) {
        const bh = this.callCore("shedMemory", null, (bh => bh.chh(hh)));
        return 0 === bh ? null : bh
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (hh => {
          hh.Zhh()
        }))
      }
      addDistanceInUse() {
        const hh = this.callCore("addDistanceInUse", null, (hh => hh.K9()));
        return 0 === hh ? null : hh
      }
      setChunkAddDistance(hh, bh) {
        return this.callCore("setChunkAddDistance", !1, (Bh => Bh.Yhh(hh, bh)))
      }
      setGameHost(hh) {
        return this.callCore("setGameHost", !1, (bh => (bh.q_(hh), this.gameHost = hh, !0)))
      }
      setAntiCheatProbes(hh) {
        return this.callCore("setAntiCheatProbes", !1, (bh => bh.lhh(hh)))
      }
      setAmbientOcclusion(hh) {
        this.callCore("setAmbientOcclusion", void 0, (bh => {
          bh.whh(hh)
        }))
      }
      setPoseLod(hh) {
        this.callCore("setPoseLod", void 0, (bh => {
          bh.Ihh(hh)
        }))
      }
      setReleaseHiddenDayNight(hh) {
        this.callCore("setReleaseHiddenDayNight", void 0, (bh => {
          bh.kU(hh)
        }))
      }
      setAmbient(hh) {
        this.callCore("setAmbient", void 0, (bh => {
          bh.JH(hh)
        }))
      }
      setDebugLog(hh, bh) {
        this.callCore(Gh, void 0, (Bh => {
          Bh.dH(hh, bh)
        }))
      }
      takeDebugLog(hh) {
        return this.callCore(Gh, [], (bh => bh.IH(hh)))
      }
      setTextureLayers(hh) {
        return this.callCore("setTextureLayers", !1, (bh => bh.qhh(hh)))
      }
      setBlockColours(hh) {
        let {
          blocks: bh,
          counts: Bh,
          values: xh
        } = hh;
        return this.callCore("setBlockColours", !1, (hh => hh.Iy(bh, Bh, xh)))
      }
      terrainTextureNames() {
        return this.callCore(yh, [], (hh => hh.Phh()))
      }
      setTerrainTextures(hh, bh, Bh, xh) {
        return this.callCore(yh, !1, (Vh => Vh.shh(hh, Bh, bh, xh)))
      }
      setShaderPack(hh, bh, Bh, xh, Vh, kh) {
        return this.callCore(Ph, !1, (Oh => {
          var vh, Zh;
          return null !== (vh = null === (Zh = Oh.Nhh) || void 0 === Zh ? void 0 : Zh.call(Oh, hh, bh, Bh, xh, Vh, kh)) && void 0 !== vh && vh
        }))
      }
      setShaderPackPreset(hh, bh) {
        return this.callCore(Ph, !1, (Bh => {
          var xh, Vh;
          return null !== (xh = null === (Vh = Bh.kN) || void 0 === Vh ? void 0 : Vh.call(Bh, hh, bh)) && void 0 !== xh && xh
        }))
      }
      setShaderPackSeconds(hh) {
        return this.callCore(Ph, !1, (bh => !!bh.ghh && (bh.ghh(hh), !0)))
      }
      warmBeforeJoin(hh, bh, Bh) {
        (0, oh.b)(bh, performance.now()), bh !== Wh.e.Joined && ((0, nh.o)(this.webGpu), (0, nh.c)(this.webGpu)) || this.callCore(Uh, void 0, (xh => {
          var Vh;
          null === (Vh = xh.N_) || void 0 === Vh || Vh.call(xh, hh, bh, Bh)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Uh, null, (hh => {
          var bh, Bh;
          return null !== (bh = null === (Bh = hh.F_) || void 0 === Bh ? void 0 : Bh.call(hh)) && void 0 !== bh ? bh : null
        }))
      }
      takeJoinWarmCounts() {
        return this.callCore(Uh, new Uint32Array, (hh => {
          var bh, Bh;
          return null !== (bh = null === (Bh = hh.Qm) || void 0 === Bh ? void 0 : Bh.call(hh)) && void 0 !== bh ? bh : new Uint32Array
        }))
      }
      takeHeldRows() {
        return this.callCore(wh, [], (hh => {
          var bh, Bh;
          return null !== (bh = null === (Bh = hh.ehh) || void 0 === Bh ? void 0 : Bh.call(hh)) && void 0 !== bh ? bh : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(rh, null, (hh => {
          var bh, Bh;
          return null !== (bh = null === (Bh = hh.Dhh) || void 0 === Bh ? void 0 : Bh.call(hh)) && void 0 !== bh ? bh : null
        }))
      }
      setSunShadowTexture(hh, bh, Bh, xh, Vh) {
        this.callCore(rh, void 0, (kh => {
          var Oh;
          null === (Oh = kh.Fhh) || void 0 === Oh || Oh.call(kh, hh, bh, Bh, xh, Vh)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(rh, [], (hh => {
          var bh, Bh;
          return null !== (bh = null === (Bh = hh.Ghh) || void 0 === Bh ? void 0 : Bh.call(hh)) && void 0 !== bh ? bh : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(rh, null, (hh => {
          var bh, Bh;
          return null !== (bh = null === (Bh = hh.jhh) || void 0 === Bh ? void 0 : Bh.call(hh)) && void 0 !== bh ? bh : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(wh, null, (hh => {
          var bh, Bh;
          return null !== (bh = null === (Bh = hh.zhh) || void 0 === Bh ? void 0 : Bh.call(hh)) && void 0 !== bh ? bh : null
        }))
      }
      callCore(hh, bh, Bh) {
        if (this.stopped) return bh;
        try {
          return Bh(this.core)
        } catch (xh) {
          return this.crash(hh, xh), bh
        }
      }
      readEvents(hh) {
        this.netOffsets.length = 0;
        const bh = this.headerView(),
          Bh = bh[xh.Bb.EventsPtr],
          Vh = bh[xh.Bb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === Vh) return eh;
        const kh = [],
          Oh = this.memory().buffer;
        if (Bh % 4 !== 0 || Bh + Vh > Oh.byteLength) return this.crash(jh, `events of ${Vh} bytes at ${Bh} outside ${Oh.byteLength} bytes of memory`), eh;
        const vh = new DataView(Oh, Bh, Vh),
          Zh = this.rings.net,
          Rh = (bh, Bh) => bh + Bh <= hh ? Zh.copyWritten(bh, Bh) : null;
        let nh = 0;
        for (; nh < Vh;) {
          const hh = nh + xh.jb,
            bh = hh <= Vh ? vh.getUint32(nh, !0) : -1,
            Zh = bh >>> 16;
          if (bh < 0 || Zh > Vh - hh) return this.crash(jh, `event record at ${nh} overruns its ${Vh} bytes`), eh;
          const ph = 65535 & bh,
            dh = bh => vh.getUint32(hh + 4 * bh, !0);
          if (ph === xh.lb.RawMessage) {
            const hh = Zh >= xh.$c.BYTES ? 65535 & dh(1) : -1,
              bh = hh === xh.$c.STRING_TYPE,
              Bh = Zh === (bh ? xh.$c.STRING_TYPE_BYTES : xh.$c.BYTES) ? Rh(dh(2), dh(3)) : null,
              Vh = bh && Bh ? Rh(dh(4), dh(5)) : null;
            if (!Bh || bh && !Vh) return this.crash(jh, `RawMessage at ${nh} of ${Zh} bytes names bytes outside net-in`), eh;
            this.netOffsets.push(nh), kh.push({
              type: "message",
              conn: dh(0),
              kv: hh,
              payloadKind: dh(1) >>> 16,
              payload: Bh,
              stringType: Vh ? Ah.decode(Vh) : null
            })
          } else if (ph === xh.lb.CoreErrors) {
            var oh, Wh;
            const hh = Zh >= 4 ? dh(0) : -1;
            if (hh < 0 || hh > xh.U.PAIRS_MAX || Zh !== 4 * (xh.U.FIXED_WORDS + xh.U.PAIR_WORDS * hh)) return this.crash(jh, `CoreErrors at ${nh} of ${Zh} bytes`), eh;
            const bh = [];
            for (let Bh = 0; Bh < hh; Bh++) bh.push({
              code: dh(1 + 2 * Bh),
              detail: dh(2 + 2 * Bh)
            });
            null === (oh = (Wh = this.handlers).onCoreErrors) || void 0 === oh || oh.call(Wh, bh, dh(1 + 2 * hh))
          } else if (ph === xh.lb.RenderReload) {
            var Th, Hh;
            if (Zh !== xh.id.BYTES) return this.crash(jh, `RenderReload at ${nh} of ${Zh} bytes`), eh;
            null === (Th = (Hh = this.handlers).onRenderReload) || void 0 === Th || Th.call(Hh, dh(0), dh(1), dh(2))
          } else if (ph === xh.lb.JoinPreloadEnded) {
            var th, fh;
            if (Zh !== xh.Pb.BYTES) return this.crash(jh, `JoinPreloadEnded at ${nh} of ${Zh} bytes`), eh;
            null === (th = (fh = this.handlers).onJoinPreloadEnded) || void 0 === th || th.call(fh, {
              chunks: dh(xh.Pb.CHUNKS),
              bytes: dh(xh.Pb.BYTES_HELD),
              asked: dh(xh.Pb.ASKED),
              replaced: dh(xh.Pb.REPLACED),
              dropped: dh(xh.Pb.DROPPED)
            })
          } else if (ph === xh.lb.Images) {
            var Xh, Kh;
            null === (Xh = (Kh = this.handlers).onImages) || void 0 === Xh || Xh.call(Kh, new Uint8Array(Oh.slice(Bh + hh, Bh + hh + Zh)))
          } else if (ph === xh.lb.ModelRequests)
            for (let Bh = 0; Bh < Zh >>> 2; Bh++) {
              var mh, wh;
              null === (mh = (wh = this.handlers).onModelRequest) || void 0 === mh || mh.call(wh, dh(Bh))
            } else if (ph === xh.lb.ModelTaken) {
              var lh, Ch;
              if (Zh < 4) return this.crash(jh, `ModelTaken at ${nh} of ${Zh} bytes`), eh;
              const hh = new Uint32Array((Zh >>> 2) - 1);
              for (let bh = 0; bh < hh.length; bh++) hh[bh] = dh(1 + bh);
              null === (lh = (Ch = this.handlers).onModelTaken) || void 0 === lh || lh.call(Ch, dh(0), hh)
            } else if (ph === xh.lb.TerrainTexturesWanted) {
            var ih, Yh;
            if (0 !== Zh) return this.crash(jh, `TerrainTexturesWanted at ${nh} of ${Zh} bytes`), eh;
            null === (ih = (Yh = this.handlers).onTerrainTexturesWanted) || void 0 === ih || ih.call(Yh)
          } else if (ph === xh.lb.KeepAliveDue) {
            var Qh, Lh;
            if (Zh > xh.Rb) return this.crash(jh, `KeepAliveDue at ${nh} of ${Zh} bytes`), eh;
            null === (Qh = (Lh = this.handlers).onKeepAlive) || void 0 === Qh || Qh.call(Lh, new Uint8Array(Oh, Bh + hh, Zh).slice())
          } else if (ph === xh.lb.ConnectionState) {
            if (Zh !== xh.H) return this.crash(jh, `ConnectionState at ${nh} of ${Zh} bytes`), eh;
            this.netOffsets.push(nh), kh.push({
              type: "connection",
              conn: dh(0),
              phase: dh(1),
              code: 0 | dh(2)
            })
          } else if (ph === xh.lb.EnvLighting || ph === xh.lb.SkyImages) {
            if (Zh !== (ph === xh.lb.EnvLighting ? xh.fb : xh.Cd)) return this.crash(jh, `event ${ph} at ${nh} of ${Zh} bytes`), eh;
            this.envEvents.push({
              kind: ph,
              payload: new Uint8Array(Oh.slice(Bh + hh, Bh + hh + Zh))
            })
          } else if (ph === xh.lb.ReconnectGrace) {
            if (Zh !== xh.Jc) return this.crash(jh, `ReconnectGrace at ${nh} of ${Zh} bytes`), eh;
            const hh = dh(2);
            this.graceEvents.push({
              conn: dh(0),
              graceMs: dh(1),
              sessionBased: 0 !== (hh & xh.cd.SessionBased),
              replayOffer: 0 !== (hh & xh.cd.ReplayOffer)
            })
          }
          nh = hh + (0, xh.Ce)(Zh)
        }
        return kh
      }
      takeSends(hh) {
        this.atSendsStop = !0;
        try {
          hh()
        } catch (bh) {
          this.crashOn(ah, bh)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(hh) {
        this.forEachOut(Yh, "net-out", xh.Bb.NetOutPtr, xh.Bb.NetOutLen, xh.qc, 0, ((bh, Bh, Vh, kh) => {
          const Oh = (0, xh.we)(Bh);
          Oh === xh.rc.Frame ? hh((0, xh.te)(Bh), Vh) : this.crash(Yh, `net-out record at ${kh} is kind ${Oh}, not a frame`)
        }))
      }
      forEachWorkerOut(hh) {
        this.forEachOut(Qh, "worker-out", xh.Bb.WorkerOutPtr, xh.Bb.WorkerOutLen, xh.Rd, 4, ((bh, Bh, Vh, kh) => {
          const Oh = 255 & bh,
            vh = Oh === xh.ee.Init ? this.initOf(Vh, kh) : Vh;
          null !== vh && hh(Oh, bh >>> 8 & 16777215, vh)
        }))
      }
      initOf(hh, bh) {
        const Bh = this.memory().buffer;
        if (hh.byteLength !== xh.Cb) return this.crash(Qh, `worker-out Init record at ${bh} is ${hh.byteLength} bytes, not a view`), null;
        const Vh = new DataView(hh.buffer, hh.byteOffset, xh.Cb),
          kh = Vh.getUint32(0, !0),
          Oh = Vh.getUint32(4, !0);
        return kh + Oh > Bh.byteLength ? (this.crash(Qh, `worker-out Init record at ${bh} names ${Oh} bytes at ${kh} outside ${Bh.byteLength} bytes of memory`), null) : new Uint8Array(Bh, kh, Oh)
      }
      forEachOut(hh, bh, Bh, Vh, kh, Oh, vh) {
        if (!this.headerReadable()) return;
        const Zh = this.headerView(),
          Rh = Zh[Bh],
          nh = Zh[Vh];
        if (0 === nh) return;
        const oh = this.memory().buffer;
        if (Rh % 4 !== 0 || Rh + nh > oh.byteLength) return void this.crash(hh, `${bh} of ${nh} bytes at ${Rh} outside ${oh.byteLength} bytes of memory`);
        const Wh = new DataView(oh, Rh, nh);
        let Th = 0;
        for (; Th < nh;) {
          const Bh = Th + kh,
            Vh = Bh <= nh ? Wh.getUint32(Th + Oh, !0) : -1;
          if (Vh < 0 || Vh > nh - Bh) return void this.crash(hh, `${bh} record at ${Th} overruns its ${nh} bytes`);
          if (vh(Wh.getUint32(Th, !0), Wh.getUint32(Th + 4, !0), new Uint8Array(oh, Rh + Bh, Vh), Th), this.stopped) return;
          Th = Bh + (0, xh.Ce)(Vh)
        }
      }
      forEachEvent(hh) {
        if (this.stopped || null === this.lastHeader) return;
        const bh = this.headerView(),
          Bh = bh[xh.Bb.EventsPtr],
          Vh = bh[xh.Bb.EventsLen];
        if (0 === Vh) return;
        const kh = this.memory().buffer;
        if (Bh % 4 !== 0 || Bh + Vh > kh.byteLength) return void this.crash(jh, `events of ${Vh} bytes at ${Bh} outside ${kh.byteLength} bytes of memory`);
        const Oh = new DataView(kh, Bh, Vh);
        let vh = 0;
        for (; vh < Vh;) {
          const bh = vh + xh.jb,
            Bh = bh <= Vh ? Oh.getUint32(vh, !0) : -1,
            kh = Bh >>> 16;
          if (Bh < 0 || kh > Vh - bh) return void this.crash(jh, `event record at ${vh} overruns its ${Vh} bytes`);
          hh(65535 & Bh, Oh, bh, kh), vh = bh + (0, xh.Ce)(kh)
        }
      }
      crashOn(hh, bh) {
        bh instanceof Vh.c ? this.crash(jh, bh.message) : this.crash(hh, bh)
      }
      retire() {
        this.stopped = !0
      }
      crash(hh, bh) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: hh,
          error: bh,
          header: this.lastHeader
        }))
      }
      headerWord(hh) {
        return this.headerReadable() ? this.headerView()[hh] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(hh) {
        const bh = this.loadCountWords();
        return null !== bh && (hh.chunksReceived = bh[xh._b.ChunksReceived], hh.chunksCancelled = this.headerView()[xh.Bb.ChunksCancelled], hh.chunksStored = bh[xh._b.ChunksStored], hh.jobsSent = bh[xh._b.JobsSent], hh.jobsDone = bh[xh._b.JobsDone], hh.jobsInFlight = bh[xh._b.JobsInFlight], hh.workersLive = bh[xh._b.WorkersLive], hh.workersRetired = bh[xh._b.WorkersRetired], !0)
      }
      readWorldgenCounts(hh) {
        const bh = this.loadCountWords();
        return null !== bh && (hh.results = bh[xh._b.WorldgenResults], hh.workerMs = bh[xh._b.WorldgenWorkerMs], hh.ZW = bh[xh._b.WorldgenKept], hh.replaced = bh[xh._b.WorldgenReplaced], !0)
      }
      readFillCounts(hh) {
        const bh = this.loadCountWords();
        return null !== bh && (hh.chunksWanted = bh[xh._b.ChunksWanted], hh.jobsOpen = bh[xh._b.JobsInFlight] + bh[xh._b.JobsQueued], hh.jobsDone = bh[xh._b.JobsDone], !0)
      }
      readFirstViewChunks() {
        const hh = this.loadCountWords();
        return null === hh ? null : {
          received: hh[xh._b.ChunksReceived],
          Zh: this.headerView()[xh.Bb.ChunksCancelled],
          stored: hh[xh._b.ChunksStored],
          generated: hh[xh._b.WorldgenResults],
          requestsWaiting: hh[xh._b.RequestsWaiting],
          oldestRequestMs: hh[xh._b.OldestRequestMs]
        }
      }
      readViewQueuedPrograms() {
        var hh, bh;
        const Bh = null !== (hh = null === (bh = this.loadCountWords()) || void 0 === bh ? void 0 : bh[xh._b.ViewQueuedPrograms]) && void 0 !== hh ? hh : 0;
        return 0 === Bh ? null : Bh - 1
      }
      readFirstViewWait(hh, bh) {
        const Bh = this.loadCountWords();
        return null === Bh ? null : [Bh[xh._b.FirstViewLinkMs], Bh[xh._b.FirstViewTerrainMs], Bh[xh._b.FirstViewHeldMs], Bh[xh._b.FirstViewOtherMs], Bh[xh._b.FirstViewGaps], Bh[xh._b.FirstViewGapMs], hh, bh]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const hh = this.core.pH();
        if (0 === hh) return null;
        const bh = this.memory().buffer;
        return bh !== this.loadCountsBuffer && (this.loadCountsBuffer = bh, this.loadCounts = new Uint32Array(bh, hh, xh.Ub)), this.loadCounts
      }
      headerView() {
        const hh = this.memory().buffer;
        return hh !== this.headerBuffer && (this.headerBuffer = hh, this.header = new Uint32Array(hh, this.core.U_(), xh.zb)), this.header
      }
    }
  },
  42358: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => nh,
      c: () => oh
    });
    var xh = Bh(1594),
      Vh = Bh(6334),
      kh = Bh(42364);
    const Oh = ["warm_cut", "warm_compiling", "warm_done", "warm_uncounted"];
    let vh = null,
      Zh = null,
      Rh = !1;

    function nh(hh, bh) {
      hh !== kh.e.Joined ? (vh ??= bh, Rh ||= null !== Zh) : Zh = bh
    }

    function oh(hh) {
      const bh = hh.webGpu ? (0, Vh.i)() : null;
      if (null === bh || null === vh || null === Zh) return;
      const Bh = Zh - vh;
      (0, xh.O)(Rh ? [{
        value: "warm_rejoined",
        amount: Bh
      }] : function(hh, bh, Bh) {
        if (!hh) return [{
          value: "warm_app",
          amount: Bh
        }];
        if (0 === bh.length) return [{
          value: "warm_unstarted",
          amount: Bh
        }];
        const [xh, Vh, kh, vh] = bh, Zh = Oh[xh];
        if ("warm_uncounted" === Zh) return [{
          value: Zh,
          amount: Bh
        }];
        return [{
          value: Zh,
          amount: Bh
        }, {
          value: "warm_built",
          amount: Vh
        }, {
          value: "warm_view_ready",
          amount: vh
        }, {
          value: "warm_view_left",
          amount: kh - vh
        }]
      }("early" === bh, hh.takeJoinWarmCounts(), Bh))
    }
  },
  42364: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    const xh = {
      Home: 0,
      Play: 1,
      Joined: 2
    }
  },
  42372: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      e: () => kh
    });
    var xh = Bh(8124);
    let Vh = null;

    function kh(hh) {
      Vh = {
        scanned: !1
      };
      try {
        return hh()
      } finally {
        Vh = null
      }
    }

    function Oh() {
      const hh = Vh;
      if (null === hh) return (0, xh.b)();
      const bh = (0, xh.b)(!hh.scanned);
      return hh.scanned = !0, bh
    }
  },
  42500: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh
    });
    const xh = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  42433: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Rh,
      e: () => Oh,
      i: () => vh,
      j: () => kh
    });
    var xh = Bh(6322),
      Vh = Bh(6316);

    function kh(hh) {
      return null !== hh && void 0 !== hh && hh.sunShadow ? "all" : null !== hh && void 0 !== hh && hh.airShadow ? "air" : "none"
    }

    function Oh(hh, bh) {
      if (void 0 === hh.builtIn) return function(hh, bh) {
        const Bh = hh.filter((hh => (0, xh.p)([hh], bh))),
          Vh = hh => Bh.some((bh => bh[hh]));
        return {
          sceneDepth: Vh("sceneDepth"),
          sunShadow: Vh("sunShadow"),
          airShadow: Vh("airShadow")
        }
      }(hh.variants, bh);
      return {
        sceneDepth: (0, Vh.i)(bh) && Vh.c[hh.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function vh(hh, bh) {
      return bh && function(hh) {
        return Zh.test(hh)
      }(hh) ? `${hh}_spot` : hh
    }
    const Zh = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function Rh(hh) {
      if (void 0 === hh.builtIn) return "compiled";
      const bh = hh.plantless ? "builtin_plantless" : "builtin",
        Bh = (0, Vh.h)(hh.builtIn);
      return 0 === Bh ? bh : `${bh}_levers${Bh}`
    }
  },
  42001: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => kh,
      e: () => Rh
    });
    var xh = Bh(6);
    const Vh = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function kh(hh) {
      if (hh instanceof WebAssembly.RuntimeError) return !0;
      const bh = hh instanceof Error ? hh.stack : void 0;
      return "string" === typeof bh && Vh.test(bh)
    }
    const Oh = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function vh(hh) {
      var bh;
      let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(hh instanceof Error) || !Oh.test(hh.message)) return {};
      if (!("detached" in Bh)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, xh.Z)(null === (bh = (0, xh.R)(Bh, "detached")) || void 0 === bh ? void 0 : bh.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Zh = 500;

    function Rh(hh) {
      let bh = "[object Object]";
      try {
        bh = String(hh)
      } catch {}
      if ("[object Object]" !== bh) return bh;
      try {
        var Bh, xh;
        return null !== (Bh = null === (xh = JSON.stringify(hh)) || void 0 === xh ? void 0 : xh.slice(0, Zh)) && void 0 !== Bh ? Bh : bh
      } catch {
        return bh
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);