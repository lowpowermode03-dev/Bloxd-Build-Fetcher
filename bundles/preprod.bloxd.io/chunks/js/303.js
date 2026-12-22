export const id = 303;
export const ids = [303];
export const modules = {
  41499: (kk, mk, Gk) => {
    function Qk(kk, mk, Gk) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(kk, mk).getContext("2d", Gk);
      const Qk = document.createElement("canvas");
      return Qk.width = kk, Qk.height = mk, Qk.getContext("2d", Gk)
    }

    function hk(kk, mk) {
      return kk.getContext("2d", mk)
    }
    Gk.d(mk, {
      e: () => hk,
      i: () => Qk
    })
  },
  41761: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk
    });
    const Qk = 1 << 20,
      hk = 1 << 21,
      ck = 1024,
      xk = 2048;

    function Hk(kk, mk, Gk) {
      const Hk = kk + Qk,
        Jk = mk + ck,
        dk = Gk + Qk;
      return Hk < 0 || Hk >= hk || dk < 0 || dk >= hk || Jk < 0 || Jk >= xk ? -1 : (Hk * hk + dk) * xk + Jk
    }
  },
  41752: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk,
      d: () => xk,
      f: () => hk,
      j: () => ck,
      n: () => Zk,
      p: () => dk,
      q: () => Jk,
      r: () => Hk
    });
    Gk(5861);
    Gk(41761);

    function Qk(kk) {}

    function hk(kk) {}

    function ck(kk) {}

    function xk(kk) {}

    function Hk(kk) {}

    function Jk(kk, mk, Gk) {}

    function dk(kk) {}

    function Zk(kk) {}
  },
  41740: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Ck,
      e: () => Uk,
      h: () => rk,
      j: () => Sk,
      n: () => yk,
      o: () => ak,
      s: () => wk,
      t: () => qk,
      x: () => lk,
      A: () => pk,
      C: () => vk,
      G: () => Wk,
      H: () => Lk,
      L: () => bk,
      N: () => fk,
      O: () => Ek,
      S: () => Ok
    });
    var Qk = Gk(7786),
      hk = Gk(41746),
      ck = (Gk(41752), Gk(8));
    class xk {
      constructor(kk, mk) {
        this.memory = kk, this.access = mk, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new ck.n(0), this.f32 = new ck.f(0), this.u8 = new ck.b(0), this.dataView = new ck.j(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, ck.P)(this.memory()), this.u32 = new ck.n(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new ck.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new ck.b(this.buffer, this.ptr, this.capacity), this.dataView = new ck.j(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, ck.P)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(kk) {
        return !!this.fits(kk) || (this.dropped++, !1)
      }
      fits(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Gk = mk + kk;
        return Gk <= this.capacity || Gk <= Qk.$c && 0 !== this.access.reserve(Gk) && (this.refresh(), Gk <= this.capacity)
      }
      consume(kk) {
        const mk = this.cursor - kk;
        mk > 0 && kk > 0 && (this.ensureViews(), this.u8.copyWithin(0, kk, this.cursor)), this.cursor = mk > 0 ? mk : 0
      }
      writeRecord(kk, mk, Gk, hk, ck) {
        if (!this.room(Qk.Jb)) return !1;
        const xk = this.cursor >>> 2;
        return this.u32[xk] = 65535 & kk | (65535 & mk) << 16, this.f32[xk + 1] = Gk, this.f32[xk + 2] = hk, this.u32[xk + 3] = ck >>> 0, this.cursor += Qk.Jb, !0
      }
      writeOptions(kk, mk) {
        const Gk = mk.byteLength,
          hk = Qk.Jb + (0, Qk.Le)(Gk);
        if (!this.fits(hk)) return !1;
        const ck = this.cursor,
          xk = ck >>> 2;
        this.u32[xk] = Qk.Mb.Options, this.u32[xk + 1] = Gk, this.u32[xk + 2] = 0, this.u32[xk + 3] = kk >>> 0;
        const Hk = ck + Qk.Jb;
        return this.u8.set(mk, Hk), this.u8.fill(0, Hk + Gk, ck + hk), this.cursor += hk, !0
      }
      writeWorkerRecord(kk, mk, Gk, hk, ck, xk) {
        const Hk = xk.byteLength,
          Jk = Qk.be + (0, Qk.Le)(Hk);
        if (Hk > Qk.$d) return this.dropped++, !1;
        if (!this.room(Jk)) return !1;
        const dk = this.cursor,
          Zk = dk >>> 2;
        this.u32[Zk] = kk >>> 0, this.u32[Zk + 1] = 65535 & mk | (65535 & Gk) << 16, this.u32[Zk + 2] = hk >>> 0, this.u32[Zk + 3] = ck >>> 0, this.u32[Zk + 4] = Hk;
        const jk = dk + Qk.be;
        return this.u8.set(xk, jk), this.u8.fill(0, jk + Hk, dk + Jk), this.cursor += Jk, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(kk, mk) {
        return this.writeNet(Qk.qc.Frame, kk, mk)
      }
      writeOpen(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Qk.qc.Open, kk, Jk(mk))
      }
      writeClose(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(Qk.qc.Close, kk, Jk(mk))
      }
      writeNet(kk, mk, Gk) {
        const hk = Gk.byteLength,
          ck = Qk.pc + (0, Qk.Le)(hk);
        if (hk > Qk.ic) return this.dropped++, !1;
        if (!this.room(ck)) return !1;
        const xk = this.cursor;
        this.u32[xk >>> 2] = hk, this.u32[1 + (xk >>> 2)] = (0, Qk.Fe)(kk, mk);
        const Hk = xk + Qk.pc;
        return this.u8.set(Gk, Hk), this.u8.fill(0, Hk + hk, xk + ck), this.cursor += ck, !0
      }
      Vj(kk, mk, Gk) {
        const hk = Qk.J + (0, Qk.Le)(Gk);
        if (!this.room(hk)) return -1;
        const ck = this.cursor;
        this.u32[ck >>> 2] = 65535 & kk | (65535 & mk) << 16, this.u32[1 + (ck >>> 2)] = Gk;
        const xk = ck + Qk.J;
        return this.u8.fill(0, xk, ck + hk), this.cursor += hk, xk
      }
      growForCmd(kk) {
        return this.fits(Qk.J + (0, Qk.Le)(kk), 0)
      }
      writeCmd(kk, mk, Gk) {
        const Qk = this.Vj(kk, mk, Gk.byteLength);
        return !(Qk < 0) && (this.u8.set(Gk, Qk), !0)
      }
      copyWritten(kk, mk) {
        return this.ensureViews(), this.u8.slice(kk, kk + mk)
      }
    }
    const Hk = new ck.b(0);

    function Jk(kk) {
      if (0 === kk) return Hk;
      const mk = new ck.b(Qk.lc);
      for (let Gk = 0; Gk < Qk.lc; Gk++) mk[Gk] = kk >>> 8 * Gk & 255;
      return mk
    }
    class dk {
      constructor(kk, mk) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new xk(mk, {
          ptr: () => kk.Wn(),
          capacity: () => kk.k_(),
          reserve: mk => kk.F_(mk)
        }), this.net = new xk(mk, {
          ptr: () => kk.q_(),
          capacity: () => kk.p_(),
          reserve: mk => kk.r_(mk)
        }), this.worker = new xk(mk, {
          ptr: () => kk.Ikk(),
          capacity: () => kk.Lkk(),
          reserve: mk => kk.o5(mk)
        }), this.cmd = new xk(mk, {
          ptr: () => kk.SF(),
          capacity: () => kk.jF(),
          reserve: mk => kk.vF(mk)
        })
      }
      reset(kk, mk, Gk) {
        this.input.consume(kk), this.worker.consume(mk), this.cmd.consume(Gk)
      }
    }
    var Zk = Gk(5900),
      jk = Gk(41421),
      Mk = Gk(4216),
      nk = Gk(7777),
      ek = Gk(41770);
    const Xk = 1 << 24,
      Uk = "coreFrame",
      gk = "fatalStatus",
      lk = "otherCall",
      pk = "coreRings",
      qk = "netIn",
      Ck = "abi",
      Rk = "netOut",
      Pk = "workerOut",
      Lk = "worldgenHost",
      ik = "eventWalker",
      Ik = "netEvent",
      Tk = "envEvent",
      vk = "sharedTables",
      Sk = "inputAction",
      uk = "frameSends",
      Dk = new Set([ik, Ik, Tk, uk, Sk, vk]),
      ak = "wasmMemory",
      wk = "meshHost";

    function Ek(kk, mk) {
      kk.forEachWorkerOut(((Gk, hk, ck) => {
        if ((0, Qk.xe)(Gk)) try {
          var xk;
          null === (xk = mk.worldgen) || void 0 === xk || xk.take(Gk, ck)
        } catch (Jk) {
          kk.crash(Lk, Jk)
        } else try {
          var Hk;
          null === (Hk = mk.mesh) || void 0 === Hk || Hk.take(Gk, hk, ck)
        } catch (Jk) {
          kk.crash(wk, Jk)
        }
      }))
    }
    const Yk = 1048576;

    function Ok(kk, mk) {
      let Gk = !1;
      const Qk = () => {
        Gk = !1, mk()
      };
      return () => {
        !Gk && kk.cursor >= Yk && (Gk = !0, queueMicrotask(Qk))
      }
    }
    const Kk = new Set([gk, lk, Lk, wk]);

    function bk(kk) {
      return Dk.has(kk.site) ? kk.error instanceof WebAssembly.RuntimeError || (0, hk.l)(kk.error) : !Kk.has(kk.site) && kk.error instanceof Error
    }
    const tk = "events",
      Bk = [],
      Nk = "debugLog",
      Wk = "terrainTextures",
      Vk = "setShaderPack",
      zk = "sunShadowTextures",
      Ak = "joinWarm",
      yk = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      Fk = new TextDecoder;

    function fk(kk, mk) {
      const {
        site: Gk,
        error: hk,
        header: ck
      } = kk, xk = ck ? (0, Qk.pe)(ck.lastError) : "noFrame", Hk = `CORE-${Gk===gk?xk:Gk}`, Jk = null === hk || void 0 === hk ? "" : ` ${(0,jk.g)(hk)}`, dk = {
        site: Gk,
        wasmBuild: mk.wasm,
        clientVersion: mk.client
      };
      return ck && (dk.status = String(ck.status), dk.lastError = xk, dk.lastErrorCode = String(ck.lastError), dk.lastErrorDetail = String(ck.lastErrorDetail), dk.errorCount = String(ck.errorCount), dk.frameIndex = String(ck.frameIndex), dk.tickIndex = String(ck.tickIndex)), {
        code: Hk,
        message: `core ${Gk}, last error ${xk};${Jk}`,
        details: dk
      }
    }
    class rk {
      constructor(kk, mk, Gk) {
        let Qk = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = kk, this.memory = mk, this.handlers = Gk, this.webGpu = Qk, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: Bk,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new dk(kk, mk)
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
      framePaces(kk) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.K8(kk)
        } catch (mk) {
          return this.crash(Uk, mk), !1
        }
      }
      renderMid(kk) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return Qk.bc.Refused;
        try {
          return this.core.fn(kk, this.rings.input.cursor)
        } catch (mk) {
          return this.crash(Uk, mk), Qk.bc.Refused
        }
      }
      midRefusal(kk) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.l_) return Xk;
        try {
          return this.core.l_(kk)
        } catch (mk) {
          return this.crash(Uk, mk), Xk
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(kk, mk) {
        var Gk;
        let ck = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: xk,
          net: Hk,
          worker: Jk,
          cmd: dk
        } = this.rings, Zk = Hk.cursor, jk = mk && !this.drawsHeld;
        let Mk = Qk.bb.Fatal;
        const Xk = xk.cursor,
          lk = Jk.cursor,
          pk = dk.cursor;
        let Ck, Rk = null;
        const Pk = this.handlers.onSends;
        try {
          const mk = (jk ? Qk.tb.Draws : 0) | (ck ? Qk.tb.NetAll : 0) | (Pk ? Qk.tb.StopForSends : 0);
          Mk = (0, ek.f)((() => {
            let Gk = this.core.frame(kk, Xk, Hk.cursor, lk, mk, pk);
            for (; Gk === Qk.Id && Pk;) {
              var hk;
              if (Ck ??= null === (hk = this.gameHost) || void 0 === hk ? void 0 : hk.takeFault(), void 0 === Ck && !this.takeSends(Pk)) return Qk.bb.Fatal;
              Gk = this.core.ce()
            }
            return Gk
          }))
        } catch (Wk) {
          Rk = {
            error: Wk
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, Ck ??= null === (Gk = this.gameHost) || void 0 === Gk ? void 0 : Gk.takeFault();
        const Lk = this.stopped || null !== Rk || void 0 !== Ck;
        this.rings.reset(Lk ? xk.cursor : Xk, Lk ? Jk.cursor : lk, Lk ? dk.cursor : pk);
        const Tk = null === Rk && void 0 === Ck,
          vk = Tk && !this.stopped && Mk === Qk.bb.Fatal && 0 === this.core.Y1(),
          Sk = Tk && !vk ? this.headerView() : null,
          uk = vk ? {
            ...null !== (Dk = this.lastHeader) && void 0 !== Dk ? Dk : (0, Qk.Pe)(new Uint32Array(Qk.yb)),
            status: Qk.bb.Fatal,
            lastError: Qk.ab.CoreBusy,
            lastErrorDetail: 0
          } : null === Sk ? null : (0, Qk.Pe)(Sk);
        var Dk;
        null !== uk && (this.lastHeader = uk);
        const ak = null !== uk && Mk !== Qk.bb.Fatal,
          wk = ak && null !== Sk ? Sk[Qk.Ab.NetInKept] : 0,
          Ek = ak && wk <= Zk && wk % 4 === 0 ? wk : null;
        var Yk, Ok;
        null !== uk && null !== Ek && Mk === Qk.bb.Errors && (null === (Yk = (Ok = this.handlers).onErrors) || void 0 === Yk || Yk.call(Ok, uk));
        const Kk = null === Ek ? Bk : this.readEvents(Zk);
        if (Hk.consume(Zk - (null !== Ek && void 0 !== Ek ? Ek : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== Ek && void 0 !== Ek ? Ek : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== Rk) return this.crash(Uk, void 0 === Ck || Ck instanceof hk.e ? Rk.error : Ck), !1;
        if (void 0 !== Ck || null === uk) return this.crashOn(Uk, Ck), !1;
        if (vk) return this.crash(gk, null), !1;
        const bk = this.headerView()[Qk.Ab.FrameDraw];
        if (this.lastFrameKind = (0, nk.g)(jk, bk), Mk === Qk.bb.Fatal) return this.crash(gk, null), !1;
        if (null === Ek) return this.crash(qk, `the core kept ${wk} of ${Zk} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const kk = this.frameEvents,
            mk = this.headerView();
          kk.ptr = mk[Qk.Ab.EventsPtr], kk.len = mk[Qk.Ab.EventsLen], kk.net = Kk, kk.kind = this.lastFrameKind;
          try {
            this.eventWalker(kk)
          } catch (Wk) {
            return this.crashOn(ik, Wk), !1
          }
          return this.handEnvEvents()
        }
        for (const Qk of Kk) {
          if (this.stopped) return !1;
          try {
            var tk, Nk;
            null === (tk = (Nk = this.handlers).onNetEvent) || void 0 === tk || tk.call(Nk, Qk)
          } catch (Wk) {
            return this.crashOn(Ik, Wk), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const ck of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var kk, mk;
            null === (kk = (mk = this.handlers).onReconnectGrace) || void 0 === kk || kk.call(mk, ck)
          } catch (hk) {
            return this.crashOn(Ik, hk), !1
          }
        }
        for (const ck of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Gk, Qk;
            null === (Gk = (Qk = this.handlers).onEnvEvent) || void 0 === Gk || Gk.call(Qk, ck)
          } catch (hk) {
            return this.crashOn(Tk, hk), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(kk) {
        this.eventWalker = kk
      }
      get afterWalkMs() {
        var kk;
        return null !== (kk = this.frameEvents.afterWalkMs) && void 0 !== kk ? kk : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: kk
        } = this.rings;
        try {
          const mk = this.unsentUiPrefs;
          mk && kk.writeRecord(Qk.Mb.UiPrefs, 0, mk.nametagCutDistance, 0, (0, Qk.Re)(mk)) && (this.unsentUiPrefs = null);
          const Gk = this.unsentEnvPrefs;
          Gk && kk.writeRecord(Qk.Mb.EnvPrefs, (0, Qk.te)(Gk), Gk.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const hk = this.unsentLookPrefs;
          hk && kk.writeRecord(Qk.Mb.Sensitivity, 0, hk.mouse, hk.touch, (0, Mk.d)(hk.fovPercent)) && (this.unsentLookPrefs = null);
          let ck = 0;
          for (const {
              aux: Qk,
              payload: xk
            }
            of this.unsentOptions) {
            if (!kk.writeOptions(Qk, xk)) {
              if (kk.cursor > 0) break;
              this.optionsDropped++
            }
            ck++
          }
          ck > 0 && this.unsentOptions.splice(0, ck)
        } catch (mk) {
          return this.crash(pk, mk), !1
        }
        return !0
      }
      setHoldDraws(kk) {
        this.drawsHeld = kk
      }
      setUiPrefs(kk) {
        this.unsentUiPrefs = {
          ...kk
        }
      }
      setEnvPrefs(kk) {
        this.unsentEnvPrefs = {
          ...kk
        }
      }
      setLookPrefs(kk) {
        this.unsentLookPrefs = {
          ...kk
        }
      }
      queueOptions(kk, mk) {
        return !this.isStopped && (mk.byteLength > Qk.wc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: kk,
          payload: mk
        }), !0))
      }
      setChunkCap(kk) {
        return this.callCore("setChunkCap", null, (mk => mk.ckk(kk)))
      }
      shedMemory(kk) {
        const mk = this.callCore("shedMemory", null, (mk => mk.pkk(kk)));
        return 0 === mk ? null : mk
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (kk => {
          kk.Y_()
        }))
      }
      addDistanceInUse() {
        const kk = this.callCore("addDistanceInUse", null, (kk => kk.Py()));
        return 0 === kk ? null : kk
      }
      setChunkAddDistance(kk, mk) {
        return this.callCore("setChunkAddDistance", !1, (Gk => Gk.hkk(kk, mk)))
      }
      setGameHost(kk) {
        return this.callCore("setGameHost", !1, (mk => (mk.i9(kk), this.gameHost = kk, !0)))
      }
      setAntiCheatProbes(kk) {
        return this.callCore("setAntiCheatProbes", !1, (mk => mk.mkk(kk)))
      }
      setAmbientOcclusion(kk) {
        this.callCore("setAmbientOcclusion", void 0, (mk => {
          mk.kkk(kk)
        }))
      }
      setPoseLod(kk) {
        this.callCore("setPoseLod", void 0, (mk => {
          mk.Zkk(kk)
        }))
      }
      setReleaseHiddenDayNight(kk) {
        this.callCore("setReleaseHiddenDayNight", void 0, (mk => {
          mk.jW(kk)
        }))
      }
      setAmbient(kk) {
        this.callCore("setAmbient", void 0, (mk => {
          mk.me(kk)
        }))
      }
      setDebugLog(kk, mk) {
        this.callCore(Nk, void 0, (Gk => {
          Gk.sn(kk, mk)
        }))
      }
      takeDebugLog(kk) {
        return this.callCore(Nk, [], (mk => mk.ke(kk)))
      }
      setTextureLayers(kk) {
        return this.callCore("setTextureLayers", !1, (mk => mk.gkk(kk)))
      }
      setBlockColours(kk) {
        let {
          blocks: mk,
          counts: Gk,
          values: Qk
        } = kk;
        return this.callCore("setBlockColours", !1, (kk => kk.zN(mk, Gk, Qk)))
      }
      terrainTextureNames() {
        return this.callCore(Wk, [], (kk => kk.Pkk()))
      }
      setTerrainTextures(kk, mk, Gk, Qk) {
        return this.callCore(Wk, !1, (hk => hk.Ukk(kk, Gk, mk, Qk)))
      }
      setShaderPack(kk, mk, Gk, Qk, hk, ck) {
        return this.callCore(Vk, !1, (xk => {
          var Hk, Jk;
          return null !== (Hk = null === (Jk = xk.nkk) || void 0 === Jk ? void 0 : Jk.call(xk, kk, mk, Gk, Qk, hk, ck)) && void 0 !== Hk && Hk
        }))
      }
      setShaderPackPreset(kk, mk) {
        return this.callCore(Vk, !1, (Gk => {
          var Qk, hk;
          return null !== (Qk = null === (hk = Gk.Jw) || void 0 === hk ? void 0 : hk.call(Gk, kk, mk)) && void 0 !== Qk && Qk
        }))
      }
      setShaderPackSeconds(kk) {
        return this.callCore(Vk, !1, (mk => !!mk.ekk && (mk.ekk(kk), !0)))
      }
      warmBeforeJoin(kk, mk, Gk) {
        mk !== yk.Joined && (0, Zk.e)(this.webGpu) || this.callCore(Ak, void 0, (Qk => {
          var hk;
          null === (hk = Qk.G9) || void 0 === hk || hk.call(Qk, kk, mk, Gk)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Ak, null, (kk => {
          var mk, Gk;
          return null !== (mk = null === (Gk = kk.J9) || void 0 === Gk ? void 0 : Gk.call(kk)) && void 0 !== mk ? mk : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(zk, null, (kk => {
          var mk, Gk;
          return null !== (mk = null === (Gk = kk.qkk) || void 0 === Gk ? void 0 : Gk.call(kk)) && void 0 !== mk ? mk : null
        }))
      }
      setSunShadowTexture(kk, mk, Gk, Qk, hk) {
        this.callCore(zk, void 0, (ck => {
          var xk;
          null === (xk = ck.Xkk) || void 0 === xk || xk.call(ck, kk, mk, Gk, Qk, hk)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(zk, [], (kk => {
          var mk, Gk;
          return null !== (mk = null === (Gk = kk.okk) || void 0 === Gk ? void 0 : Gk.call(kk)) && void 0 !== mk ? mk : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(zk, null, (kk => {
          var mk, Gk;
          return null !== (mk = null === (Gk = kk.Ckk) || void 0 === Gk ? void 0 : Gk.call(kk)) && void 0 !== mk ? mk : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(lk, null, (kk => {
          var mk, Gk;
          return null !== (mk = null === (Gk = kk.lkk) || void 0 === Gk ? void 0 : Gk.call(kk)) && void 0 !== mk ? mk : null
        }))
      }
      callCore(kk, mk, Gk) {
        if (this.stopped) return mk;
        try {
          return Gk(this.core)
        } catch (Qk) {
          return this.crash(kk, Qk), mk
        }
      }
      readEvents(kk) {
        this.netOffsets.length = 0;
        const mk = this.headerView(),
          Gk = mk[Qk.Ab.EventsPtr],
          hk = mk[Qk.Ab.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === hk) return Bk;
        const ck = [],
          xk = this.memory().buffer;
        if (Gk % 4 !== 0 || Gk + hk > xk.byteLength) return this.crash(tk, `events of ${hk} bytes at ${Gk} outside ${xk.byteLength} bytes of memory`), Bk;
        const Hk = new DataView(xk, Gk, hk),
          Jk = this.rings.net,
          dk = (mk, Gk) => mk + Gk <= kk ? Jk.copyWritten(mk, Gk) : null;
        let Zk = 0;
        for (; Zk < hk;) {
          const kk = Zk + Qk.kb,
            mk = kk <= hk ? Hk.getUint32(Zk, !0) : -1,
            Jk = mk >>> 16;
          if (mk < 0 || Jk > hk - kk) return this.crash(tk, `event record at ${Zk} overruns its ${hk} bytes`), Bk;
          const Tk = 65535 & mk,
            vk = mk => Hk.getUint32(kk + 4 * mk, !0);
          if (Tk === Qk.ob.RawMessage) {
            const kk = Jk >= Qk.cd.BYTES ? 65535 & vk(1) : -1,
              mk = kk === Qk.cd.STRING_TYPE,
              Gk = Jk === (mk ? Qk.cd.STRING_TYPE_BYTES : Qk.cd.BYTES) ? dk(vk(2), vk(3)) : null,
              hk = mk && Gk ? dk(vk(4), vk(5)) : null;
            if (!Gk || mk && !hk) return this.crash(tk, `RawMessage at ${Zk} of ${Jk} bytes names bytes outside net-in`), Bk;
            this.netOffsets.push(Zk), ck.push({
              type: "message",
              conn: vk(0),
              ej: kk,
              payloadKind: vk(1) >>> 16,
              payload: Gk,
              stringType: hk ? Fk.decode(hk) : null
            })
          } else if (Tk === Qk.ob.CoreErrors) {
            var jk, Mk;
            const kk = Jk >= 4 ? vk(0) : -1;
            if (kk < 0 || kk > Qk._.PAIRS_MAX || Jk !== 4 * (Qk._.FIXED_WORDS + Qk._.PAIR_WORDS * kk)) return this.crash(tk, `CoreErrors at ${Zk} of ${Jk} bytes`), Bk;
            const mk = [];
            for (let Gk = 0; Gk < kk; Gk++) mk.push({
              code: vk(1 + 2 * Gk),
              detail: vk(2 + 2 * Gk)
            });
            null === (jk = (Mk = this.handlers).onCoreErrors) || void 0 === jk || jk.call(Mk, mk, vk(1 + 2 * kk))
          } else if (Tk === Qk.ob.RenderReload) {
            var nk, ek;
            if (Jk !== Qk.pd.BYTES) return this.crash(tk, `RenderReload at ${Zk} of ${Jk} bytes`), Bk;
            null === (nk = (ek = this.handlers).onRenderReload) || void 0 === nk || nk.call(ek, vk(0), vk(1), vk(2))
          } else if (Tk === Qk.ob.JoinPreloadEnded) {
            var Xk, Uk;
            if (Jk !== Qk.Ob.BYTES) return this.crash(tk, `JoinPreloadEnded at ${Zk} of ${Jk} bytes`), Bk;
            null === (Xk = (Uk = this.handlers).onJoinPreloadEnded) || void 0 === Xk || Xk.call(Uk, {
              chunks: vk(Qk.Ob.CHUNKS),
              bytes: vk(Qk.Ob.BYTES_HELD),
              asked: vk(Qk.Ob.ASKED),
              replaced: vk(Qk.Ob.REPLACED),
              dropped: vk(Qk.Ob.DROPPED)
            })
          } else if (Tk === Qk.ob.Images) {
            var gk, lk;
            null === (gk = (lk = this.handlers).onImages) || void 0 === gk || gk.call(lk, new Uint8Array(xk.slice(Gk + kk, Gk + kk + Jk)))
          } else if (Tk === Qk.ob.ModelRequests)
            for (let Gk = 0; Gk < Jk >>> 2; Gk++) {
              var pk, qk;
              null === (pk = (qk = this.handlers).onModelRequest) || void 0 === pk || pk.call(qk, vk(Gk))
            } else if (Tk === Qk.ob.ModelTaken) {
              var Ck, Rk;
              if (Jk < 4) return this.crash(tk, `ModelTaken at ${Zk} of ${Jk} bytes`), Bk;
              const kk = new Uint32Array((Jk >>> 2) - 1);
              for (let mk = 0; mk < kk.length; mk++) kk[mk] = vk(1 + mk);
              null === (Ck = (Rk = this.handlers).onModelTaken) || void 0 === Ck || Ck.call(Rk, vk(0), kk)
            } else if (Tk === Qk.ob.TerrainTexturesWanted) {
            var Pk, Lk;
            if (0 !== Jk) return this.crash(tk, `TerrainTexturesWanted at ${Zk} of ${Jk} bytes`), Bk;
            null === (Pk = (Lk = this.handlers).onTerrainTexturesWanted) || void 0 === Pk || Pk.call(Lk)
          } else if (Tk === Qk.ob.KeepAliveDue) {
            var ik, Ik;
            if (Jk > Qk.Sb) return this.crash(tk, `KeepAliveDue at ${Zk} of ${Jk} bytes`), Bk;
            null === (ik = (Ik = this.handlers).onKeepAlive) || void 0 === ik || ik.call(Ik, new Uint8Array(xk, Gk + kk, Jk).slice())
          } else if (Tk === Qk.ob.ConnectionState) {
            if (Jk !== Qk.M) return this.crash(tk, `ConnectionState at ${Zk} of ${Jk} bytes`), Bk;
            this.netOffsets.push(Zk), ck.push({
              type: "connection",
              conn: vk(0),
              phase: vk(1),
              code: 0 | vk(2)
            })
          } else if (Tk === Qk.ob.EnvLighting || Tk === Qk.ob.SkyImages) {
            if (Jk !== (Tk === Qk.ob.EnvLighting ? Qk.ib : Qk.Kd)) return this.crash(tk, `event ${Tk} at ${Zk} of ${Jk} bytes`), Bk;
            this.envEvents.push({
              kind: Tk,
              payload: new Uint8Array(xk.slice(Gk + kk, Gk + kk + Jk))
            })
          } else if (Tk === Qk.ob.ReconnectGrace) {
            if (Jk !== Qk.Kc) return this.crash(tk, `ReconnectGrace at ${Zk} of ${Jk} bytes`), Bk;
            const kk = vk(2);
            this.graceEvents.push({
              conn: vk(0),
              graceMs: vk(1),
              sessionBased: 0 !== (kk & Qk.ed.SessionBased),
              replayOffer: 0 !== (kk & Qk.ed.ReplayOffer)
            })
          }
          Zk = kk + (0, Qk.Le)(Jk)
        }
        return ck
      }
      takeSends(kk) {
        this.atSendsStop = !0;
        try {
          kk()
        } catch (mk) {
          this.crashOn(uk, mk)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(kk) {
        this.forEachOut(Rk, "net-out", Qk.Ab.NetOutPtr, Qk.Ab.NetOutLen, Qk.pc, 0, ((mk, Gk, hk, ck) => {
          const xk = (0, Qk.Be)(Gk);
          xk === Qk.qc.Frame ? kk((0, Qk.ye)(Gk), hk) : this.crash(Rk, `net-out record at ${ck} is kind ${xk}, not a frame`)
        }))
      }
      forEachWorkerOut(kk) {
        this.forEachOut(Pk, "worker-out", Qk.Ab.WorkerOutPtr, Qk.Ab.WorkerOutLen, Qk.Zd, 4, ((mk, Gk, hk, ck) => {
          const xk = 255 & mk,
            Hk = xk === Qk.le.Init ? this.initOf(hk, ck) : hk;
          null !== Hk && kk(xk, mk >>> 8 & 16777215, Hk)
        }))
      }
      initOf(kk, mk) {
        const Gk = this.memory().buffer;
        if (kk.byteLength !== Qk.Eb) return this.crash(Pk, `worker-out Init record at ${mk} is ${kk.byteLength} bytes, not a view`), null;
        const hk = new DataView(kk.buffer, kk.byteOffset, Qk.Eb),
          ck = hk.getUint32(0, !0),
          xk = hk.getUint32(4, !0);
        return ck + xk > Gk.byteLength ? (this.crash(Pk, `worker-out Init record at ${mk} names ${xk} bytes at ${ck} outside ${Gk.byteLength} bytes of memory`), null) : new Uint8Array(Gk, ck, xk)
      }
      forEachOut(kk, mk, Gk, hk, ck, xk, Hk) {
        if (!this.headerReadable()) return;
        const Jk = this.headerView(),
          dk = Jk[Gk],
          Zk = Jk[hk];
        if (0 === Zk) return;
        const jk = this.memory().buffer;
        if (dk % 4 !== 0 || dk + Zk > jk.byteLength) return void this.crash(kk, `${mk} of ${Zk} bytes at ${dk} outside ${jk.byteLength} bytes of memory`);
        const Mk = new DataView(jk, dk, Zk);
        let nk = 0;
        for (; nk < Zk;) {
          const Gk = nk + ck,
            hk = Gk <= Zk ? Mk.getUint32(nk + xk, !0) : -1;
          if (hk < 0 || hk > Zk - Gk) return void this.crash(kk, `${mk} record at ${nk} overruns its ${Zk} bytes`);
          if (Hk(Mk.getUint32(nk, !0), Mk.getUint32(nk + 4, !0), new Uint8Array(jk, dk + Gk, hk), nk), this.stopped) return;
          nk = Gk + (0, Qk.Le)(hk)
        }
      }
      forEachEvent(kk) {
        if (this.stopped || null === this.lastHeader) return;
        const mk = this.headerView(),
          Gk = mk[Qk.Ab.EventsPtr],
          hk = mk[Qk.Ab.EventsLen];
        if (0 === hk) return;
        const ck = this.memory().buffer;
        if (Gk % 4 !== 0 || Gk + hk > ck.byteLength) return void this.crash(tk, `events of ${hk} bytes at ${Gk} outside ${ck.byteLength} bytes of memory`);
        const xk = new DataView(ck, Gk, hk);
        let Hk = 0;
        for (; Hk < hk;) {
          const mk = Hk + Qk.kb,
            Gk = mk <= hk ? xk.getUint32(Hk, !0) : -1,
            ck = Gk >>> 16;
          if (Gk < 0 || ck > hk - mk) return void this.crash(tk, `event record at ${Hk} overruns its ${hk} bytes`);
          kk(65535 & Gk, xk, mk, ck), Hk = mk + (0, Qk.Le)(ck)
        }
      }
      crashOn(kk, mk) {
        mk instanceof hk.e ? this.crash(tk, mk.message) : this.crash(kk, mk)
      }
      retire() {
        this.stopped = !0
      }
      crash(kk, mk) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: kk,
          error: mk,
          header: this.lastHeader
        }))
      }
      headerWord(kk) {
        return this.headerReadable() ? this.headerView()[kk] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(kk) {
        const mk = this.loadCountWords();
        return null !== mk && (kk.chunksReceived = mk[Qk._b.ChunksReceived], kk.chunksCancelled = this.headerView()[Qk.Ab.ChunksCancelled], kk.chunksStored = mk[Qk._b.ChunksStored], kk.jobsSent = mk[Qk._b.JobsSent], kk.jobsDone = mk[Qk._b.JobsDone], kk.jobsInFlight = mk[Qk._b.JobsInFlight], kk.workersLive = mk[Qk._b.WorkersLive], kk.workersRetired = mk[Qk._b.WorkersRetired], !0)
      }
      readWorldgenCounts(kk) {
        const mk = this.loadCountWords();
        return null !== mk && (kk.results = mk[Qk._b.WorldgenResults], kk.workerMs = mk[Qk._b.WorldgenWorkerMs], kk.Sj = mk[Qk._b.WorldgenKept], kk.replaced = mk[Qk._b.WorldgenReplaced], !0)
      }
      readViewQueuedPrograms() {
        var kk, mk;
        const Gk = null !== (kk = null === (mk = this.loadCountWords()) || void 0 === mk ? void 0 : mk[Qk._b.ViewQueuedPrograms]) && void 0 !== kk ? kk : 0;
        return 0 === Gk ? null : Gk - 1
      }
      readFirstViewWait(kk, mk) {
        const Gk = this.loadCountWords();
        return null === Gk ? null : [Gk[Qk._b.FirstViewLinkMs], Gk[Qk._b.FirstViewTerrainMs], Gk[Qk._b.FirstViewHeldMs], Gk[Qk._b.FirstViewOtherMs], Gk[Qk._b.FirstViewGaps], Gk[Qk._b.FirstViewGapMs], kk, mk]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const kk = this.core.rn();
        if (0 === kk) return null;
        const mk = this.memory().buffer;
        return mk !== this.loadCountsBuffer && (this.loadCountsBuffer = mk, this.loadCounts = new Uint32Array(mk, kk, Qk.Tb)), this.loadCounts
      }
      headerView() {
        const kk = this.memory().buffer;
        return kk !== this.headerBuffer && (this.headerBuffer = kk, this.header = new Uint32Array(kk, this.core.Y1(), Qk.yb)), this.header
      }
    }
  },
  41770: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => xk,
      f: () => ck
    });
    var Qk = Gk(7574);
    let hk = null;

    function ck(kk) {
      hk = {
        scanned: !1
      };
      try {
        return kk()
      } finally {
        hk = null
      }
    }

    function xk() {
      const kk = hk;
      if (null === kk) return (0, Qk.e)();
      const mk = (0, Qk.e)(!kk.scanned);
      return kk.scanned = !0, mk
    }
  },
  41889: (kk, mk, Gk) => {
    Gk.d(mk, {
      e: () => Qk
    });
    const Qk = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41830: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Jk,
      h: () => ck,
      l: () => xk
    });
    var Qk = Gk(5892),
      hk = Gk(5890);

    function ck(kk, mk) {
      if (void 0 === kk.builtIn) return function(kk, mk) {
        const Gk = kk.filter((kk => (0, Qk.o)([kk], mk))),
          hk = kk => Gk.some((mk => mk[kk]));
        return {
          sceneDepth: hk("sceneDepth"),
          sunShadow: hk("sunShadow"),
          airShadow: hk("airShadow")
        }
      }(kk.variants, mk);
      return {
        sceneDepth: (0, hk.j)(mk) && hk.e[kk.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function xk(kk, mk) {
      return mk && function(kk) {
        return Hk.test(kk)
      }(kk) ? `${kk}_spot` : kk
    }
    const Hk = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function Jk(kk) {
      if (void 0 === kk.builtIn) return "compiled";
      const mk = kk.plantless ? "builtin_plantless" : "builtin",
        Gk = (0, hk.i)(kk.builtIn);
      return 0 === Gk ? mk : `${mk}_levers${Gk}`
    }
  },
  41421: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk,
      d: () => ck,
      g: () => dk
    });
    var Qk = Gk(8);
    const hk = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function ck(kk) {
      if (kk instanceof WebAssembly.RuntimeError) return !0;
      const mk = kk instanceof Error ? kk.stack : void 0;
      return "string" === typeof mk && hk.test(mk)
    }
    const xk = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Hk(kk) {
      var mk;
      let Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(kk instanceof Error) || !xk.test(kk.message)) return {};
      if (!("detached" in Gk)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, Qk.cb)(null === (mk = (0, Qk.Y)(Gk, "detached")) || void 0 === mk ? void 0 : mk.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Jk = 500;

    function dk(kk) {
      let mk = "[object Object]";
      try {
        mk = String(kk)
      } catch {}
      if ("[object Object]" !== mk) return mk;
      try {
        var Gk, Qk;
        return null !== (Gk = null === (Qk = JSON.stringify(kk)) || void 0 === Qk ? void 0 : Qk.slice(0, Jk)) && void 0 !== Gk ? Gk : mk
      } catch {
        return mk
      }
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);