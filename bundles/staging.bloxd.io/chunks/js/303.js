export const id = 303;
export const ids = [303];
export const modules = {
  41643: (FF, LF, yF) => {
    function EF(FF, LF, yF) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(FF, LF).getContext("2d", yF);
      const EF = document.createElement("canvas");
      return EF.width = FF, EF.height = LF, EF.getContext("2d", yF)
    }

    function VF(FF, LF) {
      return FF.getContext("2d", LF)
    }
    yF.d(LF, {
      b: () => VF,
      e: () => EF
    })
  },
  41889: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF
    });
    const EF = 1 << 20,
      VF = 1 << 21,
      UF = 1024,
      ZF = 2048;

    function pF(FF, LF, yF) {
      const pF = FF + EF,
        uF = LF + UF,
        HF = yF + EF;
      return pF < 0 || pF >= VF || HF < 0 || HF >= VF || uF < 0 || uF >= ZF ? -1 : (pF * VF + HF) * ZF + uF
    }
  },
  41885: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF,
      c: () => ZF,
      e: () => VF,
      f: () => UF,
      j: () => NF,
      n: () => HF,
      r: () => uF,
      v: () => pF
    });
    yF(5826);
    yF(41889);

    function EF(FF) {}

    function VF(FF) {}

    function UF(FF) {}

    function ZF(FF) {}

    function pF(FF) {}

    function uF(FF, LF, yF) {}

    function HF(FF) {}

    function NF(FF) {}
  },
  41876: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => wF,
      g: () => eF,
      k: () => TF,
      l: () => kF,
      o: () => jF,
      p: () => IF,
      t: () => DF,
      u: () => MF,
      y: () => vF,
      C: () => QF,
      F: () => XF,
      H: () => sF,
      I: () => qF,
      L: () => hF,
      M: () => xF,
      Q: () => WF,
      U: () => cF
    });
    var EF = yF(7751),
      VF = yF(41883),
      UF = (yF(41885), yF(6));
    class ZF {
      constructor(FF, LF) {
        this.memory = FF, this.access = LF, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new UF.i(0), this.f32 = new UF.f(0), this.u8 = new UF.e(0), this.dataView = new UF.h(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, UF.B)(this.memory()), this.u32 = new UF.i(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new UF.f(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new UF.e(this.buffer, this.ptr, this.capacity), this.dataView = new UF.h(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, UF.B)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(FF) {
        return !!this.fits(FF) || (this.dropped++, !1)
      }
      fits(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const yF = LF + FF;
        return yF <= this.capacity || yF <= EF.kd && 0 !== this.access.reserve(yF) && (this.refresh(), yF <= this.capacity)
      }
      consume(FF) {
        const LF = this.cursor - FF;
        LF > 0 && FF > 0 && (this.ensureViews(), this.u8.copyWithin(0, FF, this.cursor)), this.cursor = LF > 0 ? LF : 0
      }
      writeRecord(FF, LF, yF, VF, UF) {
        if (!this.room(EF.Nb)) return !1;
        const ZF = this.cursor >>> 2;
        return this.u32[ZF] = 65535 & FF | (65535 & LF) << 16, this.f32[ZF + 1] = yF, this.f32[ZF + 2] = VF, this.u32[ZF + 3] = UF >>> 0, this.cursor += EF.Nb, !0
      }
      writeOptions(FF, LF) {
        const yF = LF.byteLength,
          VF = EF.Nb + (0, EF.Qe)(yF);
        if (!this.fits(VF)) return !1;
        const UF = this.cursor,
          ZF = UF >>> 2;
        this.u32[ZF] = EF.Rb.Options, this.u32[ZF + 1] = yF, this.u32[ZF + 2] = 0, this.u32[ZF + 3] = FF >>> 0;
        const pF = UF + EF.Nb;
        return this.u8.set(LF, pF), this.u8.fill(0, pF + yF, UF + VF), this.cursor += VF, !0
      }
      writeWorkerRecord(FF, LF, yF, VF, UF, ZF) {
        const pF = ZF.byteLength,
          uF = EF.ge + (0, EF.Qe)(pF);
        if (pF > EF.ee) return this.dropped++, !1;
        if (!this.room(uF)) return !1;
        const HF = this.cursor,
          NF = HF >>> 2;
        this.u32[NF] = FF >>> 0, this.u32[NF + 1] = 65535 & LF | (65535 & yF) << 16, this.u32[NF + 2] = VF >>> 0, this.u32[NF + 3] = UF >>> 0, this.u32[NF + 4] = pF;
        const rF = HF + EF.ge;
        return this.u8.set(ZF, rF), this.u8.fill(0, rF + pF, HF + uF), this.cursor += uF, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(FF, LF) {
        return this.writeNet(EF.yc.Frame, FF, LF)
      }
      writeOpen(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(EF.yc.Open, FF, uF(LF))
      }
      writeClose(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(EF.yc.Close, FF, uF(LF))
      }
      writeNet(FF, LF, yF) {
        const VF = yF.byteLength,
          UF = EF.xc + (0, EF.Qe)(VF);
        if (VF > EF.qc) return this.dropped++, !1;
        if (!this.room(UF)) return !1;
        const ZF = this.cursor;
        this.u32[ZF >>> 2] = VF, this.u32[1 + (ZF >>> 2)] = (0, EF.Le)(FF, LF);
        const pF = ZF + EF.xc;
        return this.u8.set(yF, pF), this.u8.fill(0, pF + VF, ZF + UF), this.cursor += UF, !0
      }
      tr(FF, LF, yF) {
        const VF = EF.F + (0, EF.Qe)(yF);
        if (!this.room(VF)) return -1;
        const UF = this.cursor;
        this.u32[UF >>> 2] = 65535 & FF | (65535 & LF) << 16, this.u32[1 + (UF >>> 2)] = yF;
        const ZF = UF + EF.F;
        return this.u8.fill(0, ZF, UF + VF), this.cursor += VF, ZF
      }
      growForCmd(FF) {
        return this.fits(EF.F + (0, EF.Qe)(FF), 0)
      }
      writeCmd(FF, LF, yF) {
        const EF = this.tr(FF, LF, yF.byteLength);
        return !(EF < 0) && (this.u8.set(yF, EF), !0)
      }
      copyWritten(FF, LF) {
        return this.ensureViews(), this.u8.slice(FF, FF + LF)
      }
    }
    const pF = new UF.e(0);

    function uF(FF) {
      if (0 === FF) return pF;
      const LF = new UF.e(EF.tc);
      for (let yF = 0; yF < EF.tc; yF++) LF[yF] = FF >>> 8 * yF & 255;
      return LF
    }
    class HF {
      constructor(FF, LF) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new ZF(LF, {
          ptr: () => FF.XC(),
          capacity: () => FF.J3(),
          reserve: LF => FF.wFF(LF)
        }), this.net = new ZF(LF, {
          ptr: () => FF.uFF(),
          capacity: () => FF.pFF(),
          reserve: LF => FF.aFF(LF)
        }), this.worker = new ZF(LF, {
          ptr: () => FF.ELF(),
          capacity: () => FF.yLF(),
          reserve: LF => FF.RFF(LF)
        }), this.cmd = new ZF(LF, {
          ptr: () => FF.H6(),
          capacity: () => FF.i_(),
          reserve: LF => FF.Z2(LF)
        })
      }
      reset(FF, LF, yF) {
        this.input.consume(FF), this.worker.consume(LF), this.cmd.consume(yF)
      }
    }
    var NF = yF(5887),
      rF = yF(41559),
      AF = yF(4200),
      CF = yF(7747),
      JF = yF(41896);
    const GF = 1 << 24,
      eF = "coreFrame",
      bF = "fatalStatus",
      vF = "otherCall",
      QF = "coreRings",
      MF = "netIn",
      wF = "abi",
      aF = "netOut",
      RF = "workerOut",
      qF = "worldgenHost",
      gF = "eventWalker",
      fF = "netEvent",
      tF = "envEvent",
      XF = "sharedTables",
      kF = "inputAction",
      PF = "frameSends",
      nF = new Set([gF, fF, tF, PF, kF, XF]),
      IF = "wasmMemory",
      DF = "meshHost";

    function WF(FF, LF) {
      FF.forEachWorkerOut(((yF, VF, UF) => {
        if ((0, EF.Be)(yF)) try {
          var ZF;
          null === (ZF = LF.worldgen) || void 0 === ZF || ZF.take(yF, UF)
        } catch (uF) {
          FF.crash(qF, uF)
        } else try {
          var pF;
          null === (pF = LF.mesh) || void 0 === pF || pF.take(yF, VF, UF)
        } catch (uF) {
          FF.crash(DF, uF)
        }
      }))
    }
    const KF = 1048576;

    function cF(FF, LF) {
      let yF = !1;
      const EF = () => {
        yF = !1, LF()
      };
      return () => {
        !yF && FF.cursor >= KF && (yF = !0, queueMicrotask(EF))
      }
    }
    const mF = new Set([bF, vF, qF, DF]);

    function hF(FF) {
      return nF.has(FF.site) ? FF.error instanceof WebAssembly.RuntimeError || (0, VF.m)(FF.error) : !mF.has(FF.site) && FF.error instanceof Error
    }
    const zF = "events",
      BF = [],
      oF = "debugLog",
      sF = "terrainTextures",
      SF = "setShaderPack",
      lF = "sunShadowTextures",
      OF = "joinWarm",
      jF = {
        Home: 0,
        Play: 1,
        Joined: 2
      },
      YF = new TextDecoder;

    function xF(FF, LF) {
      const {
        site: yF,
        error: VF,
        header: UF
      } = FF, ZF = UF ? (0, EF.xe)(UF.lastError) : "noFrame", pF = `CORE-${yF===bF?ZF:yF}`, uF = null === VF || void 0 === VF ? "" : ` ${(0,rF.i)(VF)}`, HF = {
        site: yF,
        wasmBuild: LF.wasm,
        clientVersion: LF.client
      };
      return UF && (HF.status = String(UF.status), HF.lastError = ZF, HF.lastErrorCode = String(UF.lastError), HF.lastErrorDetail = String(UF.lastErrorDetail), HF.errorCount = String(UF.errorCount), HF.frameIndex = String(UF.frameIndex), HF.tickIndex = String(UF.tickIndex)), {
        code: pF,
        message: `core ${yF}, last error ${ZF};${uF}`,
        details: HF
      }
    }
    class TF {
      constructor(FF, LF, yF) {
        let EF = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = FF, this.memory = LF, this.handlers = yF, this.webGpu = EF, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: BF,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new HF(FF, LF)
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
      framePaces(FF) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.I5(FF)
        } catch (LF) {
          return this.crash(eF, LF), !1
        }
      }
      renderMid(FF) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return EF.mc.Refused;
        try {
          return this.core.DC(FF, this.rings.input.cursor)
        } catch (LF) {
          return this.crash(eF, LF), EF.mc.Refused
        }
      }
      midRefusal(FF) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.ZFF) return GF;
        try {
          return this.core.ZFF(FF)
        } catch (LF) {
          return this.crash(eF, LF), GF
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(FF, LF) {
        var yF;
        let UF = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: ZF,
          net: pF,
          worker: uF,
          cmd: HF
        } = this.rings, NF = pF.cursor, rF = LF && !this.drawsHeld;
        let AF = EF._.Fatal;
        const GF = ZF.cursor,
          vF = uF.cursor,
          QF = HF.cursor;
        let wF, aF = null;
        const RF = this.handlers.onSends;
        try {
          const LF = (rF ? EF.tb.Draws : 0) | (UF ? EF.tb.NetAll : 0) | (RF ? EF.tb.StopForSends : 0);
          AF = (0, JF.h)((() => {
            let yF = this.core.frame(FF, GF, pF.cursor, vF, LF, QF);
            for (; yF === EF.Nd && RF;) {
              var VF;
              if (wF ??= null === (VF = this.gameHost) || void 0 === VF ? void 0 : VF.takeFault(), void 0 === wF && !this.takeSends(RF)) return EF._.Fatal;
              yF = this.core.oC()
            }
            return yF
          }))
        } catch (sF) {
          aF = {
            error: sF
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, wF ??= null === (yF = this.gameHost) || void 0 === yF ? void 0 : yF.takeFault();
        const qF = this.stopped || null !== aF || void 0 !== wF;
        this.rings.reset(qF ? ZF.cursor : GF, qF ? uF.cursor : vF, qF ? HF.cursor : QF);
        const tF = null === aF && void 0 === wF,
          XF = tF && !this.stopped && AF === EF._.Fatal && 0 === this.core.Y5(),
          kF = tF && !XF ? this.headerView() : null,
          PF = XF ? {
            ...null !== (nF = this.lastHeader) && void 0 !== nF ? nF : (0, EF.Ue)(new Uint32Array(EF.Bb)),
            status: EF._.Fatal,
            lastError: EF.Y.CoreBusy,
            lastErrorDetail: 0
          } : null === kF ? null : (0, EF.Ue)(kF);
        var nF;
        null !== PF && (this.lastHeader = PF);
        const IF = null !== PF && AF !== EF._.Fatal,
          DF = IF && null !== kF ? kF[EF.Fb.NetInKept] : 0,
          WF = IF && DF <= NF && DF % 4 === 0 ? DF : null;
        var KF, cF;
        null !== PF && null !== WF && AF === EF._.Errors && (null === (KF = (cF = this.handlers).onErrors) || void 0 === KF || KF.call(cF, PF));
        const mF = null === WF ? BF : this.readEvents(NF);
        if (pF.consume(NF - (null !== WF && void 0 !== WF ? WF : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== WF && void 0 !== WF ? WF : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== aF) return this.crash(eF, void 0 === wF || wF instanceof VF.c ? aF.error : wF), !1;
        if (void 0 !== wF || null === PF) return this.crashOn(eF, wF), !1;
        if (XF) return this.crash(bF, null), !1;
        const hF = this.headerView()[EF.Fb.FrameDraw];
        if (this.lastFrameKind = (0, CF.e)(rF, hF), AF === EF._.Fatal) return this.crash(bF, null), !1;
        if (null === WF) return this.crash(MF, `the core kept ${DF} of ${NF} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const FF = this.frameEvents,
            LF = this.headerView();
          FF.ptr = LF[EF.Fb.EventsPtr], FF.len = LF[EF.Fb.EventsLen], FF.net = mF, FF.kind = this.lastFrameKind;
          try {
            this.eventWalker(FF)
          } catch (sF) {
            return this.crashOn(gF, sF), !1
          }
          return this.handEnvEvents()
        }
        for (const EF of mF) {
          if (this.stopped) return !1;
          try {
            var zF, oF;
            null === (zF = (oF = this.handlers).onNetEvent) || void 0 === zF || zF.call(oF, EF)
          } catch (sF) {
            return this.crashOn(fF, sF), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const UF of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var FF, LF;
            null === (FF = (LF = this.handlers).onReconnectGrace) || void 0 === FF || FF.call(LF, UF)
          } catch (VF) {
            return this.crashOn(fF, VF), !1
          }
        }
        for (const UF of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var yF, EF;
            null === (yF = (EF = this.handlers).onEnvEvent) || void 0 === yF || yF.call(EF, UF)
          } catch (VF) {
            return this.crashOn(tF, VF), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(FF) {
        this.eventWalker = FF
      }
      get afterWalkMs() {
        var FF;
        return null !== (FF = this.frameEvents.afterWalkMs) && void 0 !== FF ? FF : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: FF
        } = this.rings;
        try {
          const LF = this.unsentUiPrefs;
          LF && FF.writeRecord(EF.Rb.UiPrefs, 0, LF.nametagCutDistance, 0, (0, EF.Xe)(LF)) && (this.unsentUiPrefs = null);
          const yF = this.unsentEnvPrefs;
          yF && FF.writeRecord(EF.Rb.EnvPrefs, (0, EF.ye)(yF), yF.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const VF = this.unsentLookPrefs;
          VF && FF.writeRecord(EF.Rb.Sensitivity, 0, VF.mouse, VF.touch, (0, AF.h)(VF.fovPercent)) && (this.unsentLookPrefs = null);
          let UF = 0;
          for (const {
              aux: EF,
              payload: ZF
            }
            of this.unsentOptions) {
            if (!FF.writeOptions(EF, ZF)) {
              if (FF.cursor > 0) break;
              this.optionsDropped++
            }
            UF++
          }
          UF > 0 && this.unsentOptions.splice(0, UF)
        } catch (LF) {
          return this.crash(QF, LF), !1
        }
        return !0
      }
      setHoldDraws(FF) {
        this.drawsHeld = FF
      }
      setUiPrefs(FF) {
        this.unsentUiPrefs = {
          ...FF
        }
      }
      setEnvPrefs(FF) {
        this.unsentEnvPrefs = {
          ...FF
        }
      }
      setLookPrefs(FF) {
        this.unsentLookPrefs = {
          ...FF
        }
      }
      queueOptions(FF, LF) {
        return !this.isStopped && (LF.byteLength > EF.Dc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: FF,
          payload: LF
        }), !0))
      }
      setChunkCap(FF) {
        return this.callCore("setChunkCap", null, (LF => LF.DFF(FF)))
      }
      shedMemory(FF) {
        const LF = this.callCore("shedMemory", null, (LF => LF.YFF(FF)));
        return 0 === LF ? null : LF
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (FF => {
          FF.GFF()
        }))
      }
      addDistanceInUse() {
        const FF = this.callCore("addDistanceInUse", null, (FF => FF.B_()));
        return 0 === FF ? null : FF
      }
      setChunkAddDistance(FF, LF) {
        return this.callCore("setChunkAddDistance", !1, (yF => yF.nFF(FF, LF)))
      }
      setGameHost(FF) {
        return this.callCore("setGameHost", !1, (LF => (LF.Y1(FF), this.gameHost = FF, !0)))
      }
      setAntiCheatProbes(FF) {
        return this.callCore("setAntiCheatProbes", !1, (LF => LF.XFF(FF)))
      }
      setAmbientOcclusion(FF) {
        this.callCore("setAmbientOcclusion", void 0, (LF => {
          LF.tFF(FF)
        }))
      }
      setPoseLod(FF) {
        this.callCore("setPoseLod", void 0, (LF => {
          LF.mFF(FF)
        }))
      }
      setReleaseHiddenDayNight(FF) {
        this.callCore("setReleaseHiddenDayNight", void 0, (LF => {
          LF.rT(FF)
        }))
      }
      setAmbient(FF) {
        this.callCore("setAmbient", void 0, (LF => {
          LF.mC(FF)
        }))
      }
      setDebugLog(FF, LF) {
        this.callCore(oF, void 0, (yF => {
          yF.KC(FF, LF)
        }))
      }
      takeDebugLog(FF) {
        return this.callCore(oF, [], (LF => LF.cC(FF)))
      }
      setTextureLayers(FF) {
        return this.callCore("setTextureLayers", !1, (LF => LF.lFF(FF)))
      }
      setBlockColours(FF) {
        let {
          blocks: LF,
          counts: yF,
          values: EF
        } = FF;
        return this.callCore("setBlockColours", !1, (FF => FF.Ix(LF, yF, EF)))
      }
      terrainTextureNames() {
        return this.callCore(sF, [], (FF => FF.LLF()))
      }
      setTerrainTextures(FF, LF, yF, EF) {
        return this.callCore(sF, !1, (VF => VF.SFF(FF, yF, LF, EF)))
      }
      setShaderPack(FF, LF, yF, EF, VF, UF) {
        return this.callCore(SF, !1, (ZF => {
          var pF, uF;
          return null !== (pF = null === (uF = ZF.BFF) || void 0 === uF ? void 0 : uF.call(ZF, FF, LF, yF, EF, VF, UF)) && void 0 !== pF && pF
        }))
      }
      setShaderPackPreset(FF, LF) {
        return this.callCore(SF, !1, (yF => {
          var EF, VF;
          return null !== (EF = null === (VF = yF.zD) || void 0 === VF ? void 0 : VF.call(yF, FF, LF)) && void 0 !== EF && EF
        }))
      }
      setShaderPackSeconds(FF) {
        return this.callCore(SF, !1, (LF => !!LF.oFF && (LF.oFF(FF), !0)))
      }
      warmBeforeJoin(FF, LF, yF) {
        LF !== jF.Joined && (0, NF.f)(this.webGpu) || this.callCore(OF, void 0, (EF => {
          var VF;
          null === (VF = EF.N7) || void 0 === VF || VF.call(EF, FF, LF, yF)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(OF, null, (FF => {
          var LF, yF;
          return null !== (LF = null === (yF = FF.R7) || void 0 === yF ? void 0 : yF.call(FF)) && void 0 !== LF ? LF : null
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(lF, null, (FF => {
          var LF, yF;
          return null !== (LF = null === (yF = FF.TFF) || void 0 === yF ? void 0 : yF.call(FF)) && void 0 !== LF ? LF : null
        }))
      }
      setSunShadowTexture(FF, LF, yF, EF, VF) {
        this.callCore(lF, void 0, (UF => {
          var ZF;
          null === (ZF = UF.sFF) || void 0 === ZF || ZF.call(UF, FF, LF, yF, EF, VF)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(lF, [], (FF => {
          var LF, yF;
          return null !== (LF = null === (yF = FF.dFF) || void 0 === yF ? void 0 : yF.call(FF)) && void 0 !== LF ? LF : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(lF, null, (FF => {
          var LF, yF;
          return null !== (LF = null === (yF = FF.iFF) || void 0 === yF ? void 0 : yF.call(FF)) && void 0 !== LF ? LF : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(vF, null, (FF => {
          var LF, yF;
          return null !== (LF = null === (yF = FF.jFF) || void 0 === yF ? void 0 : yF.call(FF)) && void 0 !== LF ? LF : null
        }))
      }
      callCore(FF, LF, yF) {
        if (this.stopped) return LF;
        try {
          return yF(this.core)
        } catch (EF) {
          return this.crash(FF, EF), LF
        }
      }
      readEvents(FF) {
        this.netOffsets.length = 0;
        const LF = this.headerView(),
          yF = LF[EF.Fb.EventsPtr],
          VF = LF[EF.Fb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === VF) return BF;
        const UF = [],
          ZF = this.memory().buffer;
        if (yF % 4 !== 0 || yF + VF > ZF.byteLength) return this.crash(zF, `events of ${VF} bytes at ${yF} outside ${ZF.byteLength} bytes of memory`), BF;
        const pF = new DataView(ZF, yF, VF),
          uF = this.rings.net,
          HF = (LF, yF) => LF + yF <= FF ? uF.copyWritten(LF, yF) : null;
        let NF = 0;
        for (; NF < VF;) {
          const FF = NF + EF.kb,
            LF = FF <= VF ? pF.getUint32(NF, !0) : -1,
            uF = LF >>> 16;
          if (LF < 0 || uF > VF - FF) return this.crash(zF, `event record at ${NF} overruns its ${VF} bytes`), BF;
          const tF = 65535 & LF,
            XF = LF => pF.getUint32(FF + 4 * LF, !0);
          if (tF === EF.lb.RawMessage) {
            const FF = uF >= EF.nd.BYTES ? 65535 & XF(1) : -1,
              LF = FF === EF.nd.STRING_TYPE,
              yF = uF === (LF ? EF.nd.STRING_TYPE_BYTES : EF.nd.BYTES) ? HF(XF(2), XF(3)) : null,
              VF = LF && yF ? HF(XF(4), XF(5)) : null;
            if (!yF || LF && !VF) return this.crash(zF, `RawMessage at ${NF} of ${uF} bytes names bytes outside net-in`), BF;
            this.netOffsets.push(NF), UF.push({
              type: "message",
              conn: XF(0),
              xN: FF,
              payloadKind: XF(1) >>> 16,
              payload: yF,
              stringType: VF ? YF.decode(VF) : null
            })
          } else if (tF === EF.lb.CoreErrors) {
            var rF, AF;
            const FF = uF >= 4 ? XF(0) : -1;
            if (FF < 0 || FF > EF.U.PAIRS_MAX || uF !== 4 * (EF.U.FIXED_WORDS + EF.U.PAIR_WORDS * FF)) return this.crash(zF, `CoreErrors at ${NF} of ${uF} bytes`), BF;
            const LF = [];
            for (let yF = 0; yF < FF; yF++) LF.push({
              code: XF(1 + 2 * yF),
              detail: XF(2 + 2 * yF)
            });
            null === (rF = (AF = this.handlers).onCoreErrors) || void 0 === rF || rF.call(AF, LF, XF(1 + 2 * FF))
          } else if (tF === EF.lb.RenderReload) {
            var CF, JF;
            if (uF !== EF.zd.BYTES) return this.crash(zF, `RenderReload at ${NF} of ${uF} bytes`), BF;
            null === (CF = (JF = this.handlers).onRenderReload) || void 0 === CF || CF.call(JF, XF(0), XF(1), XF(2))
          } else if (tF === EF.lb.JoinPreloadEnded) {
            var GF, eF;
            if (uF !== EF.Vb.BYTES) return this.crash(zF, `JoinPreloadEnded at ${NF} of ${uF} bytes`), BF;
            null === (GF = (eF = this.handlers).onJoinPreloadEnded) || void 0 === GF || GF.call(eF, {
              chunks: XF(EF.Vb.CHUNKS),
              bytes: XF(EF.Vb.BYTES_HELD),
              asked: XF(EF.Vb.ASKED),
              replaced: XF(EF.Vb.REPLACED),
              dropped: XF(EF.Vb.DROPPED)
            })
          } else if (tF === EF.lb.Images) {
            var bF, vF;
            null === (bF = (vF = this.handlers).onImages) || void 0 === bF || bF.call(vF, new Uint8Array(ZF.slice(yF + FF, yF + FF + uF)))
          } else if (tF === EF.lb.ModelRequests)
            for (let yF = 0; yF < uF >>> 2; yF++) {
              var QF, MF;
              null === (QF = (MF = this.handlers).onModelRequest) || void 0 === QF || QF.call(MF, XF(yF))
            } else if (tF === EF.lb.ModelTaken) {
              var wF, aF;
              if (uF < 4) return this.crash(zF, `ModelTaken at ${NF} of ${uF} bytes`), BF;
              const FF = new Uint32Array((uF >>> 2) - 1);
              for (let LF = 0; LF < FF.length; LF++) FF[LF] = XF(1 + LF);
              null === (wF = (aF = this.handlers).onModelTaken) || void 0 === wF || wF.call(aF, XF(0), FF)
            } else if (tF === EF.lb.TerrainTexturesWanted) {
            var RF, qF;
            if (0 !== uF) return this.crash(zF, `TerrainTexturesWanted at ${NF} of ${uF} bytes`), BF;
            null === (RF = (qF = this.handlers).onTerrainTexturesWanted) || void 0 === RF || RF.call(qF)
          } else if (tF === EF.lb.KeepAliveDue) {
            var gF, fF;
            if (uF > EF.Wb) return this.crash(zF, `KeepAliveDue at ${NF} of ${uF} bytes`), BF;
            null === (gF = (fF = this.handlers).onKeepAlive) || void 0 === gF || gF.call(fF, new Uint8Array(ZF, yF + FF, uF).slice())
          } else if (tF === EF.lb.ConnectionState) {
            if (uF !== EF.G) return this.crash(zF, `ConnectionState at ${NF} of ${uF} bytes`), BF;
            this.netOffsets.push(NF), UF.push({
              type: "connection",
              conn: XF(0),
              phase: XF(1),
              code: 0 | XF(2)
            })
          } else if (tF === EF.lb.EnvLighting || tF === EF.lb.SkyImages) {
            if (uF !== (tF === EF.lb.EnvLighting ? EF.hb : EF.Vd)) return this.crash(zF, `event ${tF} at ${NF} of ${uF} bytes`), BF;
            this.envEvents.push({
              kind: tF,
              payload: new Uint8Array(ZF.slice(yF + FF, yF + FF + uF))
            })
          } else if (tF === EF.lb.ReconnectGrace) {
            if (uF !== EF.Vc) return this.crash(zF, `ReconnectGrace at ${NF} of ${uF} bytes`), BF;
            const FF = XF(2);
            this.graceEvents.push({
              conn: XF(0),
              graceMs: XF(1),
              sessionBased: 0 !== (FF & EF.qd.SessionBased),
              replayOffer: 0 !== (FF & EF.qd.ReplayOffer)
            })
          }
          NF = FF + (0, EF.Qe)(uF)
        }
        return UF
      }
      takeSends(FF) {
        this.atSendsStop = !0;
        try {
          FF()
        } catch (LF) {
          this.crashOn(PF, LF)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(FF) {
        this.forEachOut(aF, "net-out", EF.Fb.NetOutPtr, EF.Fb.NetOutLen, EF.xc, 0, ((LF, yF, VF, UF) => {
          const ZF = (0, EF.He)(yF);
          ZF === EF.yc.Frame ? FF((0, EF.De)(yF), VF) : this.crash(aF, `net-out record at ${UF} is kind ${ZF}, not a frame`)
        }))
      }
      forEachWorkerOut(FF) {
        this.forEachOut(RF, "worker-out", EF.Fb.WorkerOutPtr, EF.Fb.WorkerOutLen, EF.ce, 4, ((LF, yF, VF, UF) => {
          const ZF = 255 & LF,
            pF = ZF === EF.qe.Init ? this.initOf(VF, UF) : VF;
          null !== pF && FF(ZF, LF >>> 8 & 16777215, pF)
        }))
      }
      initOf(FF, LF) {
        const yF = this.memory().buffer;
        if (FF.byteLength !== EF.Ib) return this.crash(RF, `worker-out Init record at ${LF} is ${FF.byteLength} bytes, not a view`), null;
        const VF = new DataView(FF.buffer, FF.byteOffset, EF.Ib),
          UF = VF.getUint32(0, !0),
          ZF = VF.getUint32(4, !0);
        return UF + ZF > yF.byteLength ? (this.crash(RF, `worker-out Init record at ${LF} names ${ZF} bytes at ${UF} outside ${yF.byteLength} bytes of memory`), null) : new Uint8Array(yF, UF, ZF)
      }
      forEachOut(FF, LF, yF, VF, UF, ZF, pF) {
        if (!this.headerReadable()) return;
        const uF = this.headerView(),
          HF = uF[yF],
          NF = uF[VF];
        if (0 === NF) return;
        const rF = this.memory().buffer;
        if (HF % 4 !== 0 || HF + NF > rF.byteLength) return void this.crash(FF, `${LF} of ${NF} bytes at ${HF} outside ${rF.byteLength} bytes of memory`);
        const AF = new DataView(rF, HF, NF);
        let CF = 0;
        for (; CF < NF;) {
          const yF = CF + UF,
            VF = yF <= NF ? AF.getUint32(CF + ZF, !0) : -1;
          if (VF < 0 || VF > NF - yF) return void this.crash(FF, `${LF} record at ${CF} overruns its ${NF} bytes`);
          if (pF(AF.getUint32(CF, !0), AF.getUint32(CF + 4, !0), new Uint8Array(rF, HF + yF, VF), CF), this.stopped) return;
          CF = yF + (0, EF.Qe)(VF)
        }
      }
      forEachEvent(FF) {
        if (this.stopped || null === this.lastHeader) return;
        const LF = this.headerView(),
          yF = LF[EF.Fb.EventsPtr],
          VF = LF[EF.Fb.EventsLen];
        if (0 === VF) return;
        const UF = this.memory().buffer;
        if (yF % 4 !== 0 || yF + VF > UF.byteLength) return void this.crash(zF, `events of ${VF} bytes at ${yF} outside ${UF.byteLength} bytes of memory`);
        const ZF = new DataView(UF, yF, VF);
        let pF = 0;
        for (; pF < VF;) {
          const LF = pF + EF.kb,
            yF = LF <= VF ? ZF.getUint32(pF, !0) : -1,
            UF = yF >>> 16;
          if (yF < 0 || UF > VF - LF) return void this.crash(zF, `event record at ${pF} overruns its ${VF} bytes`);
          FF(65535 & yF, ZF, LF, UF), pF = LF + (0, EF.Qe)(UF)
        }
      }
      crashOn(FF, LF) {
        LF instanceof VF.c ? this.crash(zF, LF.message) : this.crash(FF, LF)
      }
      retire() {
        this.stopped = !0
      }
      crash(FF, LF) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: FF,
          error: LF,
          header: this.lastHeader
        }))
      }
      headerWord(FF) {
        return this.headerReadable() ? this.headerView()[FF] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(FF) {
        const LF = this.loadCountWords();
        return null !== LF && (FF.chunksReceived = LF[EF.ic.ChunksReceived], FF.chunksCancelled = this.headerView()[EF.Fb.ChunksCancelled], FF.chunksStored = LF[EF.ic.ChunksStored], FF.jobsSent = LF[EF.ic.JobsSent], FF.jobsDone = LF[EF.ic.JobsDone], FF.jobsInFlight = LF[EF.ic.JobsInFlight], FF.workersLive = LF[EF.ic.WorkersLive], FF.workersRetired = LF[EF.ic.WorkersRetired], !0)
      }
      readWorldgenCounts(FF) {
        const LF = this.loadCountWords();
        return null !== LF && (FF.results = LF[EF.ic.WorldgenResults], FF.workerMs = LF[EF.ic.WorldgenWorkerMs], FF.Ar = LF[EF.ic.WorldgenKept], FF.replaced = LF[EF.ic.WorldgenReplaced], !0)
      }
      readViewQueuedPrograms() {
        var FF, LF;
        const yF = null !== (FF = null === (LF = this.loadCountWords()) || void 0 === LF ? void 0 : LF[EF.ic.ViewQueuedPrograms]) && void 0 !== FF ? FF : 0;
        return 0 === yF ? null : yF - 1
      }
      readFirstViewWait(FF, LF) {
        const yF = this.loadCountWords();
        return null === yF ? null : [yF[EF.ic.FirstViewLinkMs], yF[EF.ic.FirstViewTerrainMs], yF[EF.ic.FirstViewHeldMs], yF[EF.ic.FirstViewOtherMs], yF[EF.ic.FirstViewGaps], yF[EF.ic.FirstViewGapMs], FF, LF]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const FF = this.core.WC();
        if (0 === FF) return null;
        const LF = this.memory().buffer;
        return LF !== this.loadCountsBuffer && (this.loadCountsBuffer = LF, this.loadCounts = new Uint32Array(LF, FF, EF._b)), this.loadCounts
      }
      headerView() {
        const FF = this.memory().buffer;
        return FF !== this.headerBuffer && (this.headerBuffer = FF, this.header = new Uint32Array(FF, this.core.Y5(), EF.Bb)), this.header
      }
    }
  },
  41896: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      h: () => UF
    });
    var EF = yF(7578);
    let VF = null;

    function UF(FF) {
      VF = {
        scanned: !1
      };
      try {
        return FF()
      } finally {
        VF = null
      }
    }

    function ZF() {
      const FF = VF;
      if (null === FF) return (0, EF.e)();
      const LF = (0, EF.e)(!FF.scanned);
      return FF.scanned = !0, LF
    }
  },
  42013: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => EF
    });
    const EF = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  41960: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => uF,
      c: () => UF,
      e: () => ZF
    });
    var EF = yF(5871),
      VF = yF(5866);

    function UF(FF, LF) {
      if (void 0 === FF.builtIn) return function(FF, LF) {
        const yF = FF.filter((FF => (0, EF.q)([FF], LF))),
          VF = FF => yF.some((LF => LF[FF]));
        return {
          sceneDepth: VF("sceneDepth"),
          sunShadow: VF("sunShadow"),
          airShadow: VF("airShadow")
        }
      }(FF.variants, LF);
      return {
        sceneDepth: (0, VF.j)(LF) && VF.d[FF.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function ZF(FF, LF) {
      return LF && function(FF) {
        return pF.test(FF)
      }(FF) ? `${FF}_spot` : FF
    }
    const pF = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function uF(FF) {
      if (void 0 === FF.builtIn) return "compiled";
      const LF = FF.plantless ? "builtin_plantless" : "builtin",
        yF = (0, VF.i)(FF.builtIn);
      return 0 === yF ? LF : `${LF}_levers${yF}`
    }
  },
  41559: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      e: () => UF,
      i: () => HF
    });
    var EF = yF(6);
    const VF = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function UF(FF) {
      if (FF instanceof WebAssembly.RuntimeError) return !0;
      const LF = FF instanceof Error ? FF.stack : void 0;
      return "string" === typeof LF && VF.test(LF)
    }
    const ZF = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function pF(FF) {
      var LF;
      let yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(FF instanceof Error) || !ZF.test(FF.message)) return {};
      if (!("detached" in yF)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, EF.S)(null === (LF = (0, EF.J)(yF, "detached")) || void 0 === LF ? void 0 : LF.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const uF = 500;

    function HF(FF) {
      let LF = "[object Object]";
      try {
        LF = String(FF)
      } catch {}
      if ("[object Object]" !== LF) return LF;
      try {
        var yF, EF;
        return null !== (yF = null === (EF = JSON.stringify(FF)) || void 0 === EF ? void 0 : EF.slice(0, uF)) && void 0 !== yF ? yF : LF
      } catch {
        return LF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);