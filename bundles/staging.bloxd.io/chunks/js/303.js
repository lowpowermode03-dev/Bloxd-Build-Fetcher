export const id = 303;
export const ids = [303];
export const modules = {
  41688: (tt, rt, Bt) => {
    function kt(tt, rt, Bt) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(tt, rt).getContext("2d", Bt);
      const kt = document.createElement("canvas");
      return kt.width = tt, kt.height = rt, kt.getContext("2d", Bt)
    }

    function St(tt, rt) {
      return tt.getContext("2d", rt)
    }
    Bt.d(rt, {
      d: () => St,
      h: () => kt
    })
  },
  41944: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Lt
    });
    const kt = 1 << 20,
      St = 1 << 21,
      Nt = 1024,
      gt = 2048;

    function Lt(tt, rt, Bt) {
      const Lt = tt + kt,
        Yt = rt + Nt,
        Dt = Bt + kt;
      return Lt < 0 || Lt >= St || Dt < 0 || Dt >= St || Yt < 0 || Yt >= gt ? -1 : (Lt * St + Dt) * gt + Yt
    }
  },
  41935: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => kt,
      e: () => gt,
      i: () => St,
      j: () => Nt,
      m: () => dt,
      n: () => Dt,
      o: () => Yt,
      r: () => Lt
    });
    Bt(6008);
    Bt(41944);

    function kt(tt) {}

    function St(tt) {}

    function Nt(tt) {}

    function gt(tt) {}

    function Lt(tt) {}

    function Yt(tt, rt, Bt) {}

    function Dt(tt) {}

    function dt(tt) {}
  },
  41924: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Qt,
      h: () => Rt,
      l: () => mt,
      n: () => vt,
      r: () => pt,
      u: () => st,
      y: () => Xt,
      A: () => Kt,
      E: () => Zt,
      H: () => bt,
      K: () => lt,
      M: () => Ot,
      P: () => Jt,
      S: () => Gt,
      T: () => Ct,
      U: () => Tt
    });
    var kt = Bt(8087),
      St = Bt(41927),
      Nt = (Bt(41935), Bt(5));
    class gt {
      constructor(tt, rt) {
        this.memory = tt, this.access = rt, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new Nt.l(0), this.f32 = new Nt.i(0), this.u8 = new Nt.e(0), this.dataView = new Nt.k(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, Nt.N)(this.memory()), this.u32 = new Nt.l(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new Nt.i(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new Nt.e(this.buffer, this.ptr, this.capacity), this.dataView = new Nt.k(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, Nt.N)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(tt) {
        return !!this.fits(tt) || (this.dropped++, !1)
      }
      fits(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const Bt = rt + tt;
        return Bt <= this.capacity || Bt <= kt.Oc && 0 !== this.access.reserve(Bt) && (this.refresh(), Bt <= this.capacity)
      }
      consume(tt) {
        const rt = this.cursor - tt;
        rt > 0 && tt > 0 && (this.ensureViews(), this.u8.copyWithin(0, tt, this.cursor)), this.cursor = rt > 0 ? rt : 0
      }
      writeRecord(tt, rt, Bt, St, Nt) {
        if (!this.room(kt.rb)) return !1;
        const gt = this.cursor >>> 2;
        return this.u32[gt] = 65535 & tt | (65535 & rt) << 16, this.f32[gt + 1] = Bt, this.f32[gt + 2] = St, this.u32[gt + 3] = Nt >>> 0, this.cursor += kt.rb, !0
      }
      writeOptions(tt, rt) {
        const Bt = rt.byteLength,
          St = kt.rb + (0, kt.Le)(Bt);
        if (!this.fits(St)) return !1;
        const Nt = this.cursor,
          gt = Nt >>> 2;
        this.u32[gt] = kt.vb.Options, this.u32[gt + 1] = Bt, this.u32[gt + 2] = 0, this.u32[gt + 3] = tt >>> 0;
        const Lt = Nt + kt.rb;
        return this.u8.set(rt, Lt), this.u8.fill(0, Lt + Bt, Nt + St), this.cursor += St, !0
      }
      writeWorkerRecord(tt, rt, Bt, St, Nt, gt) {
        const Lt = gt.byteLength,
          Yt = kt.Ud + (0, kt.Le)(Lt);
        if (Lt > kt.Rd) return this.dropped++, !1;
        if (!this.room(Yt)) return !1;
        const Dt = this.cursor,
          dt = Dt >>> 2;
        this.u32[dt] = tt >>> 0, this.u32[dt + 1] = 65535 & rt | (65535 & Bt) << 16, this.u32[dt + 2] = St >>> 0, this.u32[dt + 3] = Nt >>> 0, this.u32[dt + 4] = Lt;
        const xt = Dt + kt.Ud;
        return this.u8.set(gt, xt), this.u8.fill(0, xt + Lt, Dt + Yt), this.cursor += Yt, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(tt, rt) {
        return this.writeNet(kt.bc.Frame, tt, rt)
      }
      writeOpen(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(kt.bc.Open, tt, Yt(rt))
      }
      writeClose(tt) {
        let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(kt.bc.Close, tt, Yt(rt))
      }
      writeNet(tt, rt, Bt) {
        const St = Bt.byteLength,
          Nt = kt.ac + (0, kt.Le)(St);
        if (St > kt.Yb) return this.dropped++, !1;
        if (!this.room(Nt)) return !1;
        const gt = this.cursor;
        this.u32[gt >>> 2] = St, this.u32[1 + (gt >>> 2)] = (0, kt.De)(tt, rt);
        const Lt = gt + kt.ac;
        return this.u8.set(Bt, Lt), this.u8.fill(0, Lt + St, gt + Nt), this.cursor += Nt, !0
      }
      Gx(tt, rt, Bt) {
        const St = kt.C + (0, kt.Le)(Bt);
        if (!this.room(St)) return -1;
        const Nt = this.cursor;
        this.u32[Nt >>> 2] = 65535 & tt | (65535 & rt) << 16, this.u32[1 + (Nt >>> 2)] = Bt;
        const gt = Nt + kt.C;
        return this.u8.fill(0, gt, Nt + St), this.cursor += St, gt
      }
      growForCmd(tt) {
        return this.fits(kt.C + (0, kt.Le)(tt), 0)
      }
      writeCmd(tt, rt, Bt) {
        const kt = this.Gx(tt, rt, Bt.byteLength);
        return !(kt < 0) && (this.u8.set(Bt, kt), !0)
      }
      copyWritten(tt, rt) {
        return this.ensureViews(), this.u8.slice(tt, tt + rt)
      }
    }
    const Lt = new Nt.e(0);

    function Yt(tt) {
      if (0 === tt) return Lt;
      const rt = new Nt.e(kt._b);
      for (let Bt = 0; Bt < kt._b; Bt++) rt[Bt] = tt >>> 8 * Bt & 255;
      return rt
    }
    class Dt {
      constructor(tt, rt) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new gt(rt, {
          ptr: () => tt.pU(),
          capacity: () => tt.Y5(),
          reserve: rt => tt.T_(rt)
        }), this.net = new gt(rt, {
          ptr: () => tt.n_(),
          capacity: () => tt.x_(),
          reserve: rt => tt.J_(rt)
        }), this.worker = new gt(rt, {
          ptr: () => tt.Mtt(),
          capacity: () => tt.Utt(),
          reserve: rt => tt.q_(rt)
        }), this.cmd = new gt(rt, {
          ptr: () => tt.pR(),
          capacity: () => tt.wR(),
          reserve: rt => tt.yR(rt)
        })
      }
      reset(tt, rt, Bt) {
        this.input.consume(tt), this.worker.consume(rt), this.cmd.consume(Bt)
      }
    }
    var dt = Bt(6064),
      xt = Bt(41614),
      nt = Bt(4383),
      Ut = Bt(8083),
      Mt = Bt(41948);
    const it = 1 << 24,
      Wt = "coreFrame",
      ft = "fatalStatus",
      Kt = "otherCall",
      Zt = "coreRings",
      Xt = "netIn",
      Qt = "abi",
      wt = "netOut",
      ht = "workerOut",
      Ot = "worldgenHost",
      jt = "eventWalker",
      Pt = "netEvent",
      ct = "envEvent",
      bt = "sharedTables",
      mt = "inputAction",
      yt = "frameSends",
      Ft = new Set([jt, Pt, ct, yt, mt, bt]),
      pt = "wasmMemory",
      st = "meshHost";

    function Ct(tt, rt) {
      tt.forEachWorkerOut(((Bt, St, Nt) => {
        if ((0, kt.ue)(Bt)) try {
          var gt;
          null === (gt = rt.worldgen) || void 0 === gt || gt.take(Bt, Nt)
        } catch (Yt) {
          tt.crash(Ot, Yt)
        } else try {
          var Lt;
          null === (Lt = rt.mesh) || void 0 === Lt || Lt.take(Bt, St, Nt)
        } catch (Yt) {
          tt.crash(st, Yt)
        }
      }))
    }
    const Vt = 1048576;

    function Tt(tt, rt) {
      let Bt = !1;
      const kt = () => {
        Bt = !1, rt()
      };
      return () => {
        !Bt && tt.cursor >= Vt && (Bt = !0, queueMicrotask(kt))
      }
    }
    const ut = new Set([ft, Kt, Ot, st]);

    function Jt(tt) {
      return Ft.has(tt.site) ? tt.error instanceof WebAssembly.RuntimeError || (0, St.i)(tt.error) : !ut.has(tt.site) && tt.error instanceof Error
    }
    const At = "events",
      qt = [],
      zt = "debugLog",
      lt = "terrainTextures",
      ot = "setShaderPack",
      et = "sunShadowTextures",
      Ht = "joinWarm",
      vt = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      It = new TextDecoder;

    function Gt(tt, rt) {
      const {
        site: Bt,
        error: St,
        header: Nt
      } = tt, gt = Nt ? (0, kt.me)(Nt.lastError) : "noFrame", Lt = `CORE-${Bt===ft?gt:Bt}`, Yt = null === St || void 0 === St ? "" : ` ${(0,xt.h)(St)}`, Dt = {
        site: Bt,
        wasmBuild: rt.wasm,
        clientVersion: rt.client
      };
      return Nt && (Dt.status = String(Nt.status), Dt.lastError = gt, Dt.lastErrorCode = String(Nt.lastError), Dt.lastErrorDetail = String(Nt.lastErrorDetail), Dt.errorCount = String(Nt.errorCount), Dt.frameIndex = String(Nt.frameIndex), Dt.tickIndex = String(Nt.tickIndex)), {
        code: Lt,
        message: `core ${Bt}, last error ${gt};${Yt}`,
        details: Dt
      }
    }
    class Rt {
      constructor(tt, rt, Bt) {
        let kt = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = tt, this.memory = rt, this.handlers = Bt, this.webGpu = kt, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: qt,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new Dt(tt, rt)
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
      framePaces(tt) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.H6(tt)
        } catch (rt) {
          return this.crash(Wt, rt), !1
        }
      }
      renderMid(tt) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return kt.Qb.Refused;
        try {
          return this.core.JU(tt, this.rings.input.cursor)
        } catch (rt) {
          return this.crash(Wt, rt), kt.Qb.Refused
        }
      }
      midRefusal(tt) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.Y_) return it;
        try {
          return this.core.Y_(tt)
        } catch (rt) {
          return this.crash(Wt, rt), it
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(tt, rt) {
        var Bt;
        let Nt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: gt,
          net: Lt,
          worker: Yt,
          cmd: Dt
        } = this.rings, dt = Lt.cursor, xt = rt && !this.drawsHeld;
        let nt = kt.T.Fatal;
        const it = gt.cursor,
          Kt = Yt.cursor,
          Zt = Dt.cursor;
        let Qt, wt = null;
        const ht = this.handlers.onSends;
        try {
          const rt = (xt ? kt.gb.Draws : 0) | (Nt ? kt.gb.NetAll : 0) | (ht ? kt.gb.StopForSends : 0);
          nt = (0, Mt.g)((() => {
            let Bt = this.core.frame(tt, it, Lt.cursor, Kt, rt, Zt);
            for (; Bt === kt.vd && ht;) {
              var St;
              if (Qt ??= null === (St = this.gameHost) || void 0 === St ? void 0 : St.takeFault(), void 0 === Qt && !this.takeSends(ht)) return kt.T.Fatal;
              Bt = this.core.EU()
            }
            return Bt
          }))
        } catch (lt) {
          wt = {
            error: lt
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, Qt ??= null === (Bt = this.gameHost) || void 0 === Bt ? void 0 : Bt.takeFault();
        const Ot = this.stopped || null !== wt || void 0 !== Qt;
        this.rings.reset(Ot ? gt.cursor : it, Ot ? Yt.cursor : Kt, Ot ? Dt.cursor : Zt);
        const ct = null === wt && void 0 === Qt,
          bt = ct && !this.stopped && nt === kt.T.Fatal && 0 === this.core.B5(),
          mt = ct && !bt ? this.headerView() : null,
          yt = bt ? {
            ...null !== (Ft = this.lastHeader) && void 0 !== Ft ? Ft : (0, kt.Pe)(new Uint32Array(kt.lb)),
            status: kt.T.Fatal,
            lastError: kt.Q.CoreBusy,
            lastErrorDetail: 0
          } : null === mt ? null : (0, kt.Pe)(mt);
        var Ft;
        null !== yt && (this.lastHeader = yt);
        const pt = null !== yt && nt !== kt.T.Fatal,
          st = pt && null !== mt ? mt[kt.ob.NetInKept] : 0,
          Ct = pt && st <= dt && st % 4 === 0 ? st : null;
        var Vt, Tt;
        null !== yt && null !== Ct && nt === kt.T.Errors && (null === (Vt = (Tt = this.handlers).onErrors) || void 0 === Vt || Vt.call(Tt, yt));
        const ut = null === Ct ? qt : this.readEvents(dt);
        if (Lt.consume(dt - (null !== Ct && void 0 !== Ct ? Ct : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== Ct && void 0 !== Ct ? Ct : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== wt) return this.crash(Wt, void 0 === Qt || Qt instanceof St.b ? wt.error : Qt), !1;
        if (void 0 !== Qt || null === yt) return this.crashOn(Wt, Qt), !1;
        if (bt) return this.crash(ft, null), !1;
        const Jt = this.headerView()[kt.ob.FrameDraw];
        if (this.lastFrameKind = (0, Ut.g)(xt, Jt), nt === kt.T.Fatal) return this.crash(ft, null), !1;
        if (null === Ct) return this.crash(Xt, `the core kept ${st} of ${dt} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const tt = this.frameEvents,
            rt = this.headerView();
          tt.ptr = rt[kt.ob.EventsPtr], tt.len = rt[kt.ob.EventsLen], tt.net = ut, tt.kind = this.lastFrameKind;
          try {
            this.eventWalker(tt)
          } catch (lt) {
            return this.crashOn(jt, lt), !1
          }
          return this.handEnvEvents()
        }
        for (const kt of ut) {
          if (this.stopped) return !1;
          try {
            var At, zt;
            null === (At = (zt = this.handlers).onNetEvent) || void 0 === At || At.call(zt, kt)
          } catch (lt) {
            return this.crashOn(Pt, lt), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const Nt of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var tt, rt;
            null === (tt = (rt = this.handlers).onReconnectGrace) || void 0 === tt || tt.call(rt, Nt)
          } catch (St) {
            return this.crashOn(Pt, St), !1
          }
        }
        for (const Nt of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var Bt, kt;
            null === (Bt = (kt = this.handlers).onEnvEvent) || void 0 === Bt || Bt.call(kt, Nt)
          } catch (St) {
            return this.crashOn(ct, St), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(tt) {
        this.eventWalker = tt
      }
      get afterWalkMs() {
        var tt;
        return null !== (tt = this.frameEvents.afterWalkMs) && void 0 !== tt ? tt : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: tt
        } = this.rings;
        try {
          const rt = this.unsentUiPrefs;
          rt && tt.writeRecord(kt.vb.UiPrefs, 0, rt.nametagCutDistance, 0, (0, kt.Se)(rt)) && (this.unsentUiPrefs = null);
          const Bt = this.unsentEnvPrefs;
          Bt && tt.writeRecord(kt.vb.EnvPrefs, (0, kt.qe)(Bt), Bt.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const St = this.unsentLookPrefs;
          St && tt.writeRecord(kt.vb.Sensitivity, 0, St.mouse, St.touch, (0, nt.h)(St.fovPercent)) && (this.unsentLookPrefs = null);
          let Nt = 0;
          for (const {
              aux: kt,
              payload: gt
            }
            of this.unsentOptions) {
            if (!tt.writeOptions(kt, gt)) {
              if (tt.cursor > 0) break;
              this.optionsDropped++
            }
            Nt++
          }
          Nt > 0 && this.unsentOptions.splice(0, Nt)
        } catch (rt) {
          return this.crash(Zt, rt), !1
        }
        return !0
      }
      setHoldDraws(tt) {
        this.drawsHeld = tt
      }
      setUiPrefs(tt) {
        this.unsentUiPrefs = {
          ...tt
        }
      }
      setEnvPrefs(tt) {
        this.unsentEnvPrefs = {
          ...tt
        }
      }
      setLookPrefs(tt) {
        this.unsentLookPrefs = {
          ...tt
        }
      }
      queueOptions(tt, rt) {
        return !this.isStopped && (rt.byteLength > kt.hc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: tt,
          payload: rt
        }), !0))
      }
      setChunkCap(tt) {
        return this.callCore("setChunkCap", null, (rt => rt.K4(tt)))
      }
      shedMemory(tt) {
        const rt = this.callCore("shedMemory", null, (rt => rt.Ntt(tt)));
        return 0 === rt ? null : rt
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (tt => {
          tt.j_()
        }))
      }
      addDistanceInUse() {
        const tt = this.callCore("addDistanceInUse", null, (tt => tt.lG()));
        return 0 === tt ? null : tt
      }
      setChunkAddDistance(tt, rt) {
        return this.callCore("setChunkAddDistance", !1, (Bt => Bt.f4(tt, rt)))
      }
      setGameHost(tt) {
        return this.callCore("setGameHost", !1, (rt => (rt.w6(tt), this.gameHost = tt, !0)))
      }
      setAntiCheatProbes(tt) {
        return this.callCore("setAntiCheatProbes", !1, (rt => rt.R_(tt)))
      }
      setAmbientOcclusion(tt) {
        this.callCore("setAmbientOcclusion", void 0, (rt => {
          rt.v_(tt)
        }))
      }
      setPoseLod(tt) {
        this.callCore("setPoseLod", void 0, (rt => {
          rt.Y1(tt)
        }))
      }
      setReleaseHiddenDayNight(tt) {
        this.callCore("setReleaseHiddenDayNight", void 0, (rt => {
          rt.nH(tt)
        }))
      }
      setAmbient(tt) {
        this.callCore("setAmbient", void 0, (rt => {
          rt.oU(tt)
        }))
      }
      setDebugLog(tt, rt) {
        this.callCore(zt, void 0, (Bt => {
          Bt.zU(tt, rt)
        }))
      }
      takeDebugLog(tt) {
        return this.callCore(zt, [], (rt => rt.lU(tt)))
      }
      setTextureLayers(tt) {
        return this.callCore("setTextureLayers", !1, (rt => rt.ktt(tt)))
      }
      setBlockColours(tt) {
        let {
          blocks: rt,
          counts: Bt,
          values: kt
        } = tt;
        return this.callCore("setBlockColours", !1, (tt => tt.bq(rt, Bt, kt)))
      }
      terrainTextureNames() {
        return this.callCore(lt, [], (tt => tt.ntt()))
      }
      setTerrainTextures(tt, rt, Bt, kt) {
        return this.callCore(lt, !1, (St => St.Btt(tt, Bt, rt, kt)))
      }
      setShaderPack(tt, rt, Bt, kt, St, Nt) {
        return this.callCore(ot, !1, (gt => {
          var Lt, Yt;
          return null !== (Lt = null === (Yt = gt.B3) || void 0 === Yt ? void 0 : Yt.call(gt, tt, rt, Bt, kt, St, Nt)) && void 0 !== Lt && Lt
        }))
      }
      setShaderPackPreset(tt, rt) {
        return this.callCore(ot, !1, (Bt => {
          var kt, St;
          return null !== (kt = null === (St = Bt.Cp) || void 0 === St ? void 0 : St.call(Bt, tt, rt)) && void 0 !== kt && kt
        }))
      }
      setShaderPackSeconds(tt) {
        return this.callCore(ot, !1, (rt => !!rt.K3 && (rt.K3(tt), !0)))
      }
      warmBeforeJoin(tt, rt, Bt) {
        rt !== vt.Joined && (0, dt.e)(this.webGpu) || this.callCore(Ht, void 0, (kt => {
          var St;
          null === (St = kt.W8) || void 0 === St || St.call(kt, tt, rt, Bt)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(Ht, null, (tt => {
          var rt, Bt;
          return null !== (rt = null === (Bt = tt.K8) || void 0 === Bt ? void 0 : Bt.call(tt)) && void 0 !== rt ? rt : null
        }))
      }
      takeHeldRows() {
        return this.callCore(Kt, [], (tt => {
          var rt, Bt;
          return null !== (rt = null === (Bt = tt.Dtt) || void 0 === Bt ? void 0 : Bt.call(tt)) && void 0 !== rt ? rt : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(et, null, (tt => {
          var rt, Bt;
          return null !== (rt = null === (Bt = tt.gtt) || void 0 === Bt ? void 0 : Bt.call(tt)) && void 0 !== rt ? rt : null
        }))
      }
      setSunShadowTexture(tt, rt, Bt, kt, St) {
        this.callCore(et, void 0, (Nt => {
          var gt;
          null === (gt = Nt.J3) || void 0 === gt || gt.call(Nt, tt, rt, Bt, kt, St)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(et, [], (tt => {
          var rt, Bt;
          return null !== (rt = null === (Bt = tt.dtt) || void 0 === Bt ? void 0 : Bt.call(tt)) && void 0 !== rt ? rt : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(et, null, (tt => {
          var rt, Bt;
          return null !== (rt = null === (Bt = tt.Ytt) || void 0 === Bt ? void 0 : Bt.call(tt)) && void 0 !== rt ? rt : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(Kt, null, (tt => {
          var rt, Bt;
          return null !== (rt = null === (Bt = tt.Stt) || void 0 === Bt ? void 0 : Bt.call(tt)) && void 0 !== rt ? rt : null
        }))
      }
      callCore(tt, rt, Bt) {
        if (this.stopped) return rt;
        try {
          return Bt(this.core)
        } catch (kt) {
          return this.crash(tt, kt), rt
        }
      }
      readEvents(tt) {
        this.netOffsets.length = 0;
        const rt = this.headerView(),
          Bt = rt[kt.ob.EventsPtr],
          St = rt[kt.ob.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === St) return qt;
        const Nt = [],
          gt = this.memory().buffer;
        if (Bt % 4 !== 0 || Bt + St > gt.byteLength) return this.crash(At, `events of ${St} bytes at ${Bt} outside ${gt.byteLength} bytes of memory`), qt;
        const Lt = new DataView(gt, Bt, St),
          Yt = this.rings.net,
          Dt = (rt, Bt) => rt + Bt <= tt ? Yt.copyWritten(rt, Bt) : null;
        let dt = 0;
        for (; dt < St;) {
          const tt = dt + kt.Z,
            rt = tt <= St ? Lt.getUint32(dt, !0) : -1,
            Yt = rt >>> 16;
          if (rt < 0 || Yt > St - tt) return this.crash(At, `event record at ${dt} overruns its ${St} bytes`), qt;
          const ct = 65535 & rt,
            bt = rt => Lt.getUint32(tt + 4 * rt, !0);
          if (ct === kt._.RawMessage) {
            const tt = Yt >= kt.Qc.BYTES ? 65535 & bt(1) : -1,
              rt = tt === kt.Qc.STRING_TYPE,
              Bt = Yt === (rt ? kt.Qc.STRING_TYPE_BYTES : kt.Qc.BYTES) ? Dt(bt(2), bt(3)) : null,
              St = rt && Bt ? Dt(bt(4), bt(5)) : null;
            if (!Bt || rt && !St) return this.crash(At, `RawMessage at ${dt} of ${Yt} bytes names bytes outside net-in`), qt;
            this.netOffsets.push(dt), Nt.push({
              type: "message",
              conn: bt(0),
              Lx: tt,
              payloadKind: bt(1) >>> 16,
              payload: Bt,
              stringType: St ? It.decode(St) : null
            })
          } else if (ct === kt._.CoreErrors) {
            var xt, nt;
            const tt = Yt >= 4 ? bt(0) : -1;
            if (tt < 0 || tt > kt.P.PAIRS_MAX || Yt !== 4 * (kt.P.FIXED_WORDS + kt.P.PAIR_WORDS * tt)) return this.crash(At, `CoreErrors at ${dt} of ${Yt} bytes`), qt;
            const rt = [];
            for (let Bt = 0; Bt < tt; Bt++) rt.push({
              code: bt(1 + 2 * Bt),
              detail: bt(2 + 2 * Bt)
            });
            null === (xt = (nt = this.handlers).onCoreErrors) || void 0 === xt || xt.call(nt, rt, bt(1 + 2 * tt))
          } else if (ct === kt._.RenderReload) {
            var Ut, Mt;
            if (Yt !== kt.ad.BYTES) return this.crash(At, `RenderReload at ${dt} of ${Yt} bytes`), qt;
            null === (Ut = (Mt = this.handlers).onRenderReload) || void 0 === Ut || Ut.call(Mt, bt(0), bt(1), bt(2))
          } else if (ct === kt._.JoinPreloadEnded) {
            var it, Wt;
            if (Yt !== kt.Cb.BYTES) return this.crash(At, `JoinPreloadEnded at ${dt} of ${Yt} bytes`), qt;
            null === (it = (Wt = this.handlers).onJoinPreloadEnded) || void 0 === it || it.call(Wt, {
              chunks: bt(kt.Cb.CHUNKS),
              bytes: bt(kt.Cb.BYTES_HELD),
              asked: bt(kt.Cb.ASKED),
              replaced: bt(kt.Cb.REPLACED),
              dropped: bt(kt.Cb.DROPPED)
            })
          } else if (ct === kt._.Images) {
            var ft, Kt;
            null === (ft = (Kt = this.handlers).onImages) || void 0 === ft || ft.call(Kt, new Uint8Array(gt.slice(Bt + tt, Bt + tt + Yt)))
          } else if (ct === kt._.ModelRequests)
            for (let Bt = 0; Bt < Yt >>> 2; Bt++) {
              var Zt, Xt;
              null === (Zt = (Xt = this.handlers).onModelRequest) || void 0 === Zt || Zt.call(Xt, bt(Bt))
            } else if (ct === kt._.ModelTaken) {
              var Qt, wt;
              if (Yt < 4) return this.crash(At, `ModelTaken at ${dt} of ${Yt} bytes`), qt;
              const tt = new Uint32Array((Yt >>> 2) - 1);
              for (let rt = 0; rt < tt.length; rt++) tt[rt] = bt(1 + rt);
              null === (Qt = (wt = this.handlers).onModelTaken) || void 0 === Qt || Qt.call(wt, bt(0), tt)
            } else if (ct === kt._.TerrainTexturesWanted) {
            var ht, Ot;
            if (0 !== Yt) return this.crash(At, `TerrainTexturesWanted at ${dt} of ${Yt} bytes`), qt;
            null === (ht = (Ot = this.handlers).onTerrainTexturesWanted) || void 0 === ht || ht.call(Ot)
          } else if (ct === kt._.KeepAliveDue) {
            var jt, Pt;
            if (Yt > kt.Eb) return this.crash(At, `KeepAliveDue at ${dt} of ${Yt} bytes`), qt;
            null === (jt = (Pt = this.handlers).onKeepAlive) || void 0 === jt || jt.call(Pt, new Uint8Array(gt, Bt + tt, Yt).slice())
          } else if (ct === kt._.ConnectionState) {
            if (Yt !== kt.E) return this.crash(At, `ConnectionState at ${dt} of ${Yt} bytes`), qt;
            this.netOffsets.push(dt), Nt.push({
              type: "connection",
              conn: bt(0),
              phase: bt(1),
              code: 0 | bt(2)
            })
          } else if (ct === kt._.EnvLighting || ct === kt._.SkyImages) {
            if (Yt !== (ct === kt._.EnvLighting ? kt.Y : kt.zd)) return this.crash(At, `event ${ct} at ${dt} of ${Yt} bytes`), qt;
            this.envEvents.push({
              kind: ct,
              payload: new Uint8Array(gt.slice(Bt + tt, Bt + tt + Yt))
            })
          } else if (ct === kt._.ReconnectGrace) {
            if (Yt !== kt.wc) return this.crash(At, `ReconnectGrace at ${dt} of ${Yt} bytes`), qt;
            const tt = bt(2);
            this.graceEvents.push({
              conn: bt(0),
              graceMs: bt(1),
              sessionBased: 0 !== (tt & kt.Tc.SessionBased),
              replayOffer: 0 !== (tt & kt.Tc.ReplayOffer)
            })
          }
          dt = tt + (0, kt.Le)(Yt)
        }
        return Nt
      }
      takeSends(tt) {
        this.atSendsStop = !0;
        try {
          tt()
        } catch (rt) {
          this.crashOn(yt, rt)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(tt) {
        this.forEachOut(wt, "net-out", kt.ob.NetOutPtr, kt.ob.NetOutLen, kt.ac, 0, ((rt, Bt, St, Nt) => {
          const gt = (0, kt.Ae)(Bt);
          gt === kt.bc.Frame ? tt((0, kt.ye)(Bt), St) : this.crash(wt, `net-out record at ${Nt} is kind ${gt}, not a frame`)
        }))
      }
      forEachWorkerOut(tt) {
        this.forEachOut(ht, "worker-out", kt.ob.WorkerOutPtr, kt.ob.WorkerOutLen, kt.Od, 4, ((rt, Bt, St, Nt) => {
          const gt = 255 & rt,
            Lt = gt === kt.ge.Init ? this.initOf(St, Nt) : St;
          null !== Lt && tt(gt, rt >>> 8 & 16777215, Lt)
        }))
      }
      initOf(tt, rt) {
        const Bt = this.memory().buffer;
        if (tt.byteLength !== kt.pb) return this.crash(ht, `worker-out Init record at ${rt} is ${tt.byteLength} bytes, not a view`), null;
        const St = new DataView(tt.buffer, tt.byteOffset, kt.pb),
          Nt = St.getUint32(0, !0),
          gt = St.getUint32(4, !0);
        return Nt + gt > Bt.byteLength ? (this.crash(ht, `worker-out Init record at ${rt} names ${gt} bytes at ${Nt} outside ${Bt.byteLength} bytes of memory`), null) : new Uint8Array(Bt, Nt, gt)
      }
      forEachOut(tt, rt, Bt, St, Nt, gt, Lt) {
        if (!this.headerReadable()) return;
        const Yt = this.headerView(),
          Dt = Yt[Bt],
          dt = Yt[St];
        if (0 === dt) return;
        const xt = this.memory().buffer;
        if (Dt % 4 !== 0 || Dt + dt > xt.byteLength) return void this.crash(tt, `${rt} of ${dt} bytes at ${Dt} outside ${xt.byteLength} bytes of memory`);
        const nt = new DataView(xt, Dt, dt);
        let Ut = 0;
        for (; Ut < dt;) {
          const Bt = Ut + Nt,
            St = Bt <= dt ? nt.getUint32(Ut + gt, !0) : -1;
          if (St < 0 || St > dt - Bt) return void this.crash(tt, `${rt} record at ${Ut} overruns its ${dt} bytes`);
          if (Lt(nt.getUint32(Ut, !0), nt.getUint32(Ut + 4, !0), new Uint8Array(xt, Dt + Bt, St), Ut), this.stopped) return;
          Ut = Bt + (0, kt.Le)(St)
        }
      }
      forEachEvent(tt) {
        if (this.stopped || null === this.lastHeader) return;
        const rt = this.headerView(),
          Bt = rt[kt.ob.EventsPtr],
          St = rt[kt.ob.EventsLen];
        if (0 === St) return;
        const Nt = this.memory().buffer;
        if (Bt % 4 !== 0 || Bt + St > Nt.byteLength) return void this.crash(At, `events of ${St} bytes at ${Bt} outside ${Nt.byteLength} bytes of memory`);
        const gt = new DataView(Nt, Bt, St);
        let Lt = 0;
        for (; Lt < St;) {
          const rt = Lt + kt.Z,
            Bt = rt <= St ? gt.getUint32(Lt, !0) : -1,
            Nt = Bt >>> 16;
          if (Bt < 0 || Nt > St - rt) return void this.crash(At, `event record at ${Lt} overruns its ${St} bytes`);
          tt(65535 & Bt, gt, rt, Nt), Lt = rt + (0, kt.Le)(Nt)
        }
      }
      crashOn(tt, rt) {
        rt instanceof St.b ? this.crash(At, rt.message) : this.crash(tt, rt)
      }
      retire() {
        this.stopped = !0
      }
      crash(tt, rt) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: tt,
          error: rt,
          header: this.lastHeader
        }))
      }
      headerWord(tt) {
        return this.headerReadable() ? this.headerView()[tt] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(tt) {
        const rt = this.loadCountWords();
        return null !== rt && (tt.chunksReceived = rt[kt.Mb.ChunksReceived], tt.chunksCancelled = this.headerView()[kt.ob.ChunksCancelled], tt.chunksStored = rt[kt.Mb.ChunksStored], tt.jobsSent = rt[kt.Mb.JobsSent], tt.jobsDone = rt[kt.Mb.JobsDone], tt.jobsInFlight = rt[kt.Mb.JobsInFlight], tt.workersLive = rt[kt.Mb.WorkersLive], tt.workersRetired = rt[kt.Mb.WorkersRetired], !0)
      }
      readWorldgenCounts(tt) {
        const rt = this.loadCountWords();
        return null !== rt && (tt.results = rt[kt.Mb.WorldgenResults], tt.workerMs = rt[kt.Mb.WorldgenWorkerMs], tt.Vx = rt[kt.Mb.WorldgenKept], tt.replaced = rt[kt.Mb.WorldgenReplaced], !0)
      }
      readViewQueuedPrograms() {
        var tt, rt;
        const Bt = null !== (tt = null === (rt = this.loadCountWords()) || void 0 === rt ? void 0 : rt[kt.Mb.ViewQueuedPrograms]) && void 0 !== tt ? tt : 0;
        return 0 === Bt ? null : Bt - 1
      }
      readFirstViewWait(tt, rt) {
        const Bt = this.loadCountWords();
        return null === Bt ? null : [Bt[kt.Mb.FirstViewLinkMs], Bt[kt.Mb.FirstViewTerrainMs], Bt[kt.Mb.FirstViewHeldMs], Bt[kt.Mb.FirstViewOtherMs], Bt[kt.Mb.FirstViewGaps], Bt[kt.Mb.FirstViewGapMs], tt, rt]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const tt = this.core.qU();
        if (0 === tt) return null;
        const rt = this.memory().buffer;
        return rt !== this.loadCountsBuffer && (this.loadCountsBuffer = rt, this.loadCounts = new Uint32Array(rt, tt, kt.Gb)), this.loadCounts
      }
      headerView() {
        const tt = this.memory().buffer;
        return tt !== this.headerBuffer && (this.headerBuffer = tt, this.header = new Uint32Array(tt, this.core.B5(), kt.lb)), this.header
      }
    }
  },
  41948: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => gt,
      g: () => Nt
    });
    var kt = Bt(7806);
    let St = null;

    function Nt(tt) {
      St = {
        scanned: !1
      };
      try {
        return tt()
      } finally {
        St = null
      }
    }

    function gt() {
      const tt = St;
      if (null === tt) return (0, kt.c)();
      const rt = (0, kt.c)(!tt.scanned);
      return tt.scanned = !0, rt
    }
  },
  42084: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => kt
    });
    const kt = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  42013: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Dt,
      e: () => gt,
      h: () => Lt,
      i: () => Nt
    });
    var kt = Bt(6052),
      St = Bt(6046);

    function Nt(tt) {
      return null !== tt && void 0 !== tt && tt.sunShadow ? "all" : null !== tt && void 0 !== tt && tt.airShadow ? "air" : "none"
    }

    function gt(tt, rt) {
      if (void 0 === tt.builtIn) return function(tt, rt) {
        const Bt = tt.filter((tt => (0, kt.s)([tt], rt))),
          St = tt => Bt.some((rt => rt[tt]));
        return {
          sceneDepth: St("sceneDepth"),
          sunShadow: St("sunShadow"),
          airShadow: St("airShadow")
        }
      }(tt.variants, rt);
      return {
        sceneDepth: (0, St.i)(rt) && St.d[tt.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function Lt(tt, rt) {
      return rt && function(tt) {
        return Yt.test(tt)
      }(tt) ? `${tt}_spot` : tt
    }
    const Yt = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function Dt(tt) {
      if (void 0 === tt.builtIn) return "compiled";
      const rt = tt.plantless ? "builtin_plantless" : "builtin",
        Bt = (0, St.g)(tt.builtIn);
      return 0 === Bt ? rt : `${rt}_levers${Bt}`
    }
  },
  41614: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      g: () => Nt,
      h: () => Dt
    });
    var kt = Bt(5);
    const St = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function Nt(tt) {
      if (tt instanceof WebAssembly.RuntimeError) return !0;
      const rt = tt instanceof Error ? tt.stack : void 0;
      return "string" === typeof rt && St.test(rt)
    }
    const gt = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function Lt(tt) {
      var rt;
      let Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(tt instanceof Error) || !gt.test(tt.message)) return {};
      if (!("detached" in Bt)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, kt.Y)(null === (rt = (0, kt.S)(Bt, "detached")) || void 0 === rt ? void 0 : rt.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const Yt = 500;

    function Dt(tt) {
      let rt = "[object Object]";
      try {
        rt = String(tt)
      } catch {}
      if ("[object Object]" !== rt) return rt;
      try {
        var Bt, kt;
        return null !== (Bt = null === (kt = JSON.stringify(tt)) || void 0 === kt ? void 0 : kt.slice(0, Yt)) && void 0 !== Bt ? Bt : rt
      } catch {
        return rt
      }
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);