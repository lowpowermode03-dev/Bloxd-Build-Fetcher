export const id = 308;
export const ids = [308];
export const modules = {
  42090: (KK, wK, iK) => {
    function pK(KK, wK, iK) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(KK, wK).getContext("2d", iK);
      const pK = document.createElement("canvas");
      return pK.width = KK, pK.height = wK, pK.getContext("2d", iK)
    }

    function aK(KK, wK) {
      return KK.getContext("2d", wK)
    }
    iK.d(wK, {
      e: () => aK,
      g: () => pK
    })
  },
  42350: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK
    });
    const pK = 1 << 20,
      aK = 1 << 21,
      AK = 1024,
      XK = 2048;

    function VK(KK, wK, iK) {
      const VK = KK + pK,
        rK = wK + AK,
        QK = iK + pK;
      return VK < 0 || VK >= aK || QK < 0 || QK >= aK || rK < 0 || rK >= XK ? -1 : (VK * aK + QK) * XK + rK
    }
  },
  42343: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      e: () => XK,
      i: () => aK,
      m: () => AK,
      n: () => WK,
      r: () => QK,
      t: () => rK,
      u: () => VK
    });
    iK(6456);
    iK(42350);

    function pK(KK) {}

    function aK(KK) {}

    function AK(KK) {}

    function XK(KK) {}

    function VK(KK) {}

    function rK(KK, wK, iK) {}

    function QK(KK) {}

    function WK(KK) {}
  },
  42334: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => IK,
      g: () => nK,
      j: () => JK,
      n: () => dK,
      q: () => fK,
      s: () => gK,
      v: () => YK,
      x: () => qK,
      z: () => DK,
      C: () => mK,
      F: () => hK,
      I: () => xK,
      K: () => lK,
      N: () => eK,
      Q: () => FK
    });
    var pK = iK(8638),
      aK = iK(42339),
      AK = (iK(42343), iK(11));
    class XK {
      constructor(KK, wK) {
        this.memory = KK, this.access = wK, this.cursor = 0, this.dropped = 0, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new AK.m(0), this.f32 = new AK.g(0), this.u8 = new AK.d(0), this.dataView = new AK.i(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, AK.M)(this.memory()), this.u32 = new AK.m(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new AK.g(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new AK.d(this.buffer, this.ptr, this.capacity), this.dataView = new AK.i(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, AK.M)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(KK) {
        return !!this.fits(KK) || (this.dropped++, !1)
      }
      fits(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        this.ensureViews();
        const iK = wK + KK;
        return iK <= this.capacity || iK <= pK.fd && 0 !== this.access.reserve(iK) && (this.refresh(), iK <= this.capacity)
      }
      consume(KK) {
        const wK = this.cursor - KK;
        wK > 0 && KK > 0 && (this.ensureViews(), this.u8.copyWithin(0, KK, this.cursor)), this.cursor = wK > 0 ? wK : 0
      }
      writeRecord(KK, wK, iK, aK, AK) {
        if (!this.room(pK.Eb)) return !1;
        const XK = this.cursor >>> 2;
        return this.u32[XK] = 65535 & KK | (65535 & wK) << 16, this.f32[XK + 1] = iK, this.f32[XK + 2] = aK, this.u32[XK + 3] = AK >>> 0, this.cursor += pK.Eb, !0
      }
      writeOptions(KK, wK) {
        const iK = wK.byteLength,
          aK = pK.Eb + (0, pK.Qe)(iK);
        if (!this.fits(aK)) return !1;
        const AK = this.cursor,
          XK = AK >>> 2;
        this.u32[XK] = pK.Gb.Options, this.u32[XK + 1] = iK, this.u32[XK + 2] = 0, this.u32[XK + 3] = KK >>> 0;
        const VK = AK + pK.Eb;
        return this.u8.set(wK, VK), this.u8.fill(0, VK + iK, AK + aK), this.cursor += aK, !0
      }
      writeWorkerRecord(KK, wK, iK, aK, AK, XK) {
        const VK = XK.byteLength,
          rK = pK.de + (0, pK.Qe)(VK);
        if (VK > pK.$d) return this.dropped++, !1;
        if (!this.room(rK)) return !1;
        const QK = this.cursor,
          WK = QK >>> 2;
        this.u32[WK] = KK >>> 0, this.u32[WK + 1] = 65535 & wK | (65535 & iK) << 16, this.u32[WK + 2] = aK >>> 0, this.u32[WK + 3] = AK >>> 0, this.u32[WK + 4] = VK;
        const UK = QK + pK.de;
        return this.u8.set(XK, UK), this.u8.fill(0, UK + VK, QK + rK), this.cursor += rK, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(KK, wK) {
        return this.writeNet(pK.sc.Frame, KK, wK)
      }
      writeOpen(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(pK.sc.Open, KK, rK(wK))
      }
      writeClose(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(pK.sc.Close, KK, rK(wK))
      }
      writeNet(KK, wK, iK) {
        const aK = iK.byteLength,
          AK = pK.oc + (0, pK.Qe)(aK);
        if (aK > pK.ic) return this.dropped++, !1;
        if (!this.room(AK)) return !1;
        const XK = this.cursor;
        this.u32[XK >>> 2] = aK, this.u32[1 + (XK >>> 2)] = (0, pK.Ke)(KK, wK);
        const VK = XK + pK.oc;
        return this.u8.set(iK, VK), this.u8.fill(0, VK + aK, XK + AK), this.cursor += AK, !0
      }
      EU(KK, wK, iK) {
        const aK = pK.z + (0, pK.Qe)(iK);
        if (!this.room(aK)) return -1;
        const AK = this.cursor;
        this.u32[AK >>> 2] = 65535 & KK | (65535 & wK) << 16, this.u32[1 + (AK >>> 2)] = iK;
        const XK = AK + pK.z;
        return this.u8.fill(0, XK, AK + aK), this.cursor += aK, XK
      }
      growForCmd(KK) {
        return this.fits(pK.z + (0, pK.Qe)(KK), 0)
      }
      writeCmd(KK, wK, iK) {
        const pK = this.EU(KK, wK, iK.byteLength);
        return !(pK < 0) && (this.u8.set(iK, pK), !0)
      }
      copyWritten(KK, wK) {
        return this.ensureViews(), this.u8.slice(KK, KK + wK)
      }
    }
    const VK = new AK.d(0);

    function rK(KK) {
      if (0 === KK) return VK;
      const wK = new AK.d(pK.kc);
      for (let iK = 0; iK < pK.kc; iK++) wK[iK] = KK >>> 8 * iK & 255;
      return wK
    }
    class QK {
      constructor(KK, wK) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new XK(wK, {
          ptr: () => KK.Kj(),
          capacity: () => KK.o_(),
          reserve: wK => KK.w6(wK)
        }), this.net = new XK(wK, {
          ptr: () => KK.B_(),
          capacity: () => KK.n_(),
          reserve: wK => KK.I6(wK)
        }), this.worker = new XK(wK, {
          ptr: () => KK.JKK(),
          capacity: () => KK.CKK(),
          reserve: wK => KK.KKK(wK)
        }), this.cmd = new XK(wK, {
          ptr: () => KK.i_(),
          capacity: () => KK.CB(),
          reserve: wK => KK.nB(wK)
        })
      }
      reset(KK, wK, iK) {
        this.input.consume(KK), this.worker.consume(wK), this.cmd.consume(iK)
      }
    }
    var WK = iK(6497),
      UK = iK(42352),
      vK = iK(42361),
      sK = iK(42030),
      jK = iK(4969),
      tK = iK(8630),
      RK = iK(42365);
    const cK = 1 << 24,
      PK = "coreFrame",
      uK = "fatalStatus",
      YK = "otherCall",
      qK = "coreRings",
      gK = "netIn",
      IK = "abi",
      LK = "netOut",
      HK = "workerOut",
      hK = "worldgenHost",
      NK = "eventWalker",
      bK = "netEvent",
      CK = "envEvent",
      DK = "sharedTables",
      JK = "inputAction",
      MK = "frameSends",
      OK = new Set([NK, bK, CK, MK, JK, DK]),
      dK = "wasmMemory",
      fK = "meshHost";

    function eK(KK, wK) {
      KK.forEachWorkerOut(((iK, aK, AK) => {
        if ((0, pK.Ce)(iK)) try {
          var XK;
          null === (XK = wK.worldgen) || void 0 === XK || XK.take(iK, AK)
        } catch (rK) {
          KK.crash(hK, rK)
        } else try {
          var VK;
          null === (VK = wK.mesh) || void 0 === VK || VK.take(iK, aK, AK)
        } catch (rK) {
          KK.crash(fK, rK)
        }
      }))
    }
    const oK = 1048576;

    function FK(KK, wK) {
      let iK = !1;
      const pK = () => {
        iK = !1, wK()
      };
      return () => {
        !iK && KK.cursor >= oK && (iK = !0, queueMicrotask(pK))
      }
    }
    const ZK = new Set([uK, YK, hK, fK]);

    function xK(KK) {
      return OK.has(KK.site) ? KK.error instanceof WebAssembly.RuntimeError || (0, aK.l)(KK.error) : !ZK.has(KK.site) && KK.error instanceof Error
    }
    const yK = "events",
      zK = [],
      SK = "debugLog",
      mK = "terrainTextures",
      TK = "setShaderPack",
      GK = "sunShadowTextures",
      EK = "joinWarm",
      kK = new TextDecoder;

    function lK(KK, wK) {
      const {
        site: iK,
        error: aK,
        header: AK
      } = KK, XK = AK ? (0, pK.ze)(AK.lastError) : "noFrame", VK = `CORE-${iK===uK?XK:iK}`, rK = null === aK || void 0 === aK ? "" : ` ${(0,sK.k)(aK)}`, QK = {
        site: iK,
        wasmBuild: wK.wasm,
        clientVersion: wK.client
      };
      return AK && (QK.status = String(AK.status), QK.lastError = XK, QK.lastErrorCode = String(AK.lastError), QK.lastErrorDetail = String(AK.lastErrorDetail), QK.errorCount = String(AK.errorCount), QK.frameIndex = String(AK.frameIndex), QK.tickIndex = String(AK.tickIndex)), {
        code: VK,
        message: `core ${iK}, last error ${XK};${rK}`,
        details: QK
      }
    }
    class nK {
      constructor(KK, wK, iK) {
        let pK = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = KK, this.memory = wK, this.handlers = iK, this.webGpu = pK, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: zK,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new QK(KK, wK)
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
      framePaces(KK) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.J_(KK)
        } catch (wK) {
          return this.crash(PK, wK), !1
        }
      }
      renderMid(KK) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return pK.bc.Refused;
        try {
          return this.core.Aj(KK, this.rings.input.cursor)
        } catch (wK) {
          return this.crash(PK, wK), pK.bc.Refused
        }
      }
      midRefusal(KK) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.l_) return cK;
        try {
          return this.core.l_(KK)
        } catch (wK) {
          return this.crash(PK, wK), cK
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(KK, wK) {
        var iK;
        let AK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: XK,
          net: VK,
          worker: rK,
          cmd: QK
        } = this.rings, WK = VK.cursor, UK = wK && !this.drawsHeld;
        let vK = pK.V.Fatal;
        const sK = XK.cursor,
          jK = rK.cursor,
          cK = QK.cursor;
        let YK, qK = null;
        const IK = this.handlers.onSends;
        try {
          const wK = (UK ? pK.nb.Draws : 0) | (AK ? pK.nb.NetAll : 0) | (IK ? pK.nb.StopForSends : 0);
          vK = (0, RK.f)((() => {
            let iK = this.core.frame(KK, sK, VK.cursor, jK, wK, cK);
            for (; iK === pK.Id && IK;) {
              var aK;
              if (YK ??= null === (aK = this.gameHost) || void 0 === aK ? void 0 : aK.takeFault(), void 0 === YK && !this.takeSends(IK)) return pK.V.Fatal;
              iK = this.core.sj()
            }
            return iK
          }))
        } catch (yK) {
          qK = {
            error: yK
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, YK ??= null === (iK = this.gameHost) || void 0 === iK ? void 0 : iK.takeFault();
        const LK = this.stopped || null !== qK || void 0 !== YK;
        this.rings.reset(LK ? XK.cursor : sK, LK ? rK.cursor : jK, LK ? QK.cursor : cK);
        const HK = null === qK && void 0 === YK,
          hK = HK && !this.stopped && vK === pK.V.Fatal && 0 === this.core.e_(),
          CK = HK && !hK ? this.headerView() : null,
          DK = hK ? {
            ...null !== (JK = this.lastHeader) && void 0 !== JK ? JK : (0, pK.Ue)(new Uint32Array(pK.sb)),
            status: pK.V.Fatal,
            lastError: pK.S.CoreBusy,
            lastErrorDetail: 0
          } : null === CK ? null : (0, pK.Ue)(CK);
        var JK;
        null !== DK && (this.lastHeader = DK);
        const MK = null !== DK && vK !== pK.V.Fatal,
          OK = MK && null !== CK ? CK[pK.wb.NetInKept] : 0,
          dK = MK && OK <= WK && OK % 4 === 0 ? OK : null;
        var fK, eK;
        null !== DK && null !== dK && vK === pK.V.Errors && (null === (fK = (eK = this.handlers).onErrors) || void 0 === fK || fK.call(eK, DK));
        const oK = null === dK ? zK : this.readEvents(WK);
        if (VK.consume(WK - (null !== dK && void 0 !== dK ? dK : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== dK && void 0 !== dK ? dK : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== qK) return this.crash(PK, void 0 === YK || YK instanceof aK.c ? qK.error : YK), !1;
        if (void 0 !== YK || null === DK) return this.crashOn(PK, YK), !1;
        if (hK) return this.crash(uK, null), !1;
        const FK = this.headerView()[pK.wb.FrameDraw];
        if (this.lastFrameKind = (0, tK.g)(UK, FK), vK === pK.V.Fatal) return this.crash(uK, null), !1;
        if (null === dK) return this.crash(gK, `the core kept ${OK} of ${WK} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const KK = this.frameEvents,
            wK = this.headerView();
          KK.ptr = wK[pK.wb.EventsPtr], KK.len = wK[pK.wb.EventsLen], KK.net = oK, KK.kind = this.lastFrameKind;
          try {
            this.eventWalker(KK)
          } catch (yK) {
            return this.crashOn(NK, yK), !1
          }
          return this.handEnvEvents()
        }
        for (const pK of oK) {
          if (this.stopped) return !1;
          try {
            var ZK, xK;
            null === (ZK = (xK = this.handlers).onNetEvent) || void 0 === ZK || ZK.call(xK, pK)
          } catch (yK) {
            return this.crashOn(bK, yK), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const AK of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var KK, wK;
            null === (KK = (wK = this.handlers).onReconnectGrace) || void 0 === KK || KK.call(wK, AK)
          } catch (aK) {
            return this.crashOn(bK, aK), !1
          }
        }
        for (const AK of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var iK, pK;
            null === (iK = (pK = this.handlers).onEnvEvent) || void 0 === iK || iK.call(pK, AK)
          } catch (aK) {
            return this.crashOn(CK, aK), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(KK) {
        this.eventWalker = KK
      }
      get afterWalkMs() {
        var KK;
        return null !== (KK = this.frameEvents.afterWalkMs) && void 0 !== KK ? KK : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: KK
        } = this.rings;
        try {
          const wK = this.unsentUiPrefs;
          wK && KK.writeRecord(pK.Gb.UiPrefs, 0, wK.nametagCutDistance, 0, (0, pK.Ve)(wK)) && (this.unsentUiPrefs = null);
          const iK = this.unsentEnvPrefs;
          iK && KK.writeRecord(pK.Gb.EnvPrefs, (0, pK.Be)(iK), iK.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const aK = this.unsentLookPrefs;
          aK && KK.writeRecord(pK.Gb.Sensitivity, 0, aK.mouse, aK.touch, (0, jK.j)(aK.fovPercent)) && (this.unsentLookPrefs = null);
          let AK = 0;
          for (const {
              aux: pK,
              payload: XK
            }
            of this.unsentOptions) {
            if (!KK.writeOptions(pK, XK)) {
              if (KK.cursor > 0) break;
              this.optionsDropped++
            }
            AK++
          }
          AK > 0 && this.unsentOptions.splice(0, AK)
        } catch (wK) {
          return this.crash(qK, wK), !1
        }
        return !0
      }
      setHoldDraws(KK) {
        this.drawsHeld = KK
      }
      setUiPrefs(KK) {
        this.unsentUiPrefs = {
          ...KK
        }
      }
      setEnvPrefs(KK) {
        this.unsentEnvPrefs = {
          ...KK
        }
      }
      setLookPrefs(KK) {
        this.unsentLookPrefs = {
          ...KK
        }
      }
      queueOptions(KK, wK) {
        return !this.isStopped && (wK.byteLength > pK.xc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: KK,
          payload: wK
        }), !0))
      }
      setChunkCap(KK) {
        return this.callCore("setChunkCap", null, (wK => wK.QKK(KK)))
      }
      shedMemory(KK) {
        const wK = this.callCore("shedMemory", null, (wK => wK.gKK(KK)));
        return 0 === wK ? null : wK
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (KK => {
          KK.R0()
        }))
      }
      addDistanceInUse() {
        const KK = this.callCore("addDistanceInUse", null, (KK => KK.Lk()));
        return 0 === KK ? null : KK
      }
      setChunkAddDistance(KK, wK) {
        return this.callCore("setChunkAddDistance", !1, (iK => iK.rKK(KK, wK)))
      }
      setGameHost(KK) {
        return this.callCore("setGameHost", !1, (wK => (wK.b_(KK), this.gameHost = KK, !0)))
      }
      setAntiCheatProbes(KK) {
        return this.callCore("setAntiCheatProbes", !1, (wK => wK.AKK(KK)))
      }
      setAmbientOcclusion(KK) {
        this.callCore("setAmbientOcclusion", void 0, (wK => {
          wK.aKK(KK)
        }))
      }
      setPoseLod(KK) {
        this.callCore("setPoseLod", void 0, (wK => {
          wK.sKK(KK)
        }))
      }
      setReleaseHiddenDayNight(KK) {
        this.callCore("setReleaseHiddenDayNight", void 0, (wK => {
          wK.rG(KK)
        }))
      }
      setAmbient(KK) {
        this.callCore("setAmbient", void 0, (wK => {
          wK.Qj(KK)
        }))
      }
      setDebugLog(KK, wK) {
        this.callCore(SK, void 0, (iK => {
          iK.Vj(KK, wK)
        }))
      }
      takeDebugLog(KK) {
        return this.callCore(SK, [], (wK => wK.rj(KK)))
      }
      setTextureLayers(KK) {
        return this.callCore("setTextureLayers", !1, (wK => wK.YKK(KK)))
      }
      setBlockColours(KK) {
        let {
          blocks: wK,
          counts: iK,
          values: pK
        } = KK;
        return this.callCore("setBlockColours", !1, (KK => KK.fT(wK, iK, pK)))
      }
      terrainTextureNames() {
        return this.callCore(mK, [], (KK => KK.bKK()))
      }
      setTerrainTextures(KK, wK, iK, pK) {
        return this.callCore(mK, !1, (aK => aK.uKK(KK, iK, wK, pK)))
      }
      setShaderPack(KK, wK, iK, pK, aK, AK) {
        return this.callCore(TK, !1, (XK => {
          var VK, rK;
          return null !== (VK = null === (rK = XK.RKK) || void 0 === rK ? void 0 : rK.call(XK, KK, wK, iK, pK, aK, AK)) && void 0 !== VK && VK
        }))
      }
      setShaderPackPreset(KK, wK) {
        return this.callCore(TK, !1, (iK => {
          var pK, aK;
          return null !== (pK = null === (aK = iK.bD) || void 0 === aK ? void 0 : aK.call(iK, KK, wK)) && void 0 !== pK && pK
        }))
      }
      setShaderPackSeconds(KK) {
        return this.callCore(TK, !1, (wK => !!wK.cKK && (wK.cKK(KK), !0)))
      }
      warmBeforeJoin(KK, wK, iK) {
        (0, UK.d)(wK, performance.now()), wK !== vK.b.Joined && ((0, WK.n)(this.webGpu), (0, WK.e)(this.webGpu)) || this.callCore(EK, void 0, (pK => {
          var aK;
          null === (aK = pK.h_) || void 0 === aK || aK.call(pK, KK, wK, iK)
        }))
      }
      firstViewTerrainCodes() {
        return this.callCore(EK, null, (KK => {
          var wK, iK;
          return null !== (wK = null === (iK = KK.N_) || void 0 === iK ? void 0 : iK.call(KK)) && void 0 !== wK ? wK : null
        }))
      }
      takeJoinWarmCounts() {
        return this.callCore(EK, new Uint32Array, (KK => {
          var wK, iK;
          return null !== (wK = null === (iK = KK.Yq) || void 0 === iK ? void 0 : iK.call(KK)) && void 0 !== wK ? wK : new Uint32Array
        }))
      }
      takeHeldRows() {
        return this.callCore(YK, [], (KK => {
          var wK, iK;
          return null !== (wK = null === (iK = KK.HKK) || void 0 === iK ? void 0 : iK.call(KK)) && void 0 !== wK ? wK : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(GK, null, (KK => {
          var wK, iK;
          return null !== (wK = null === (iK = KK.IKK) || void 0 === iK ? void 0 : iK.call(KK)) && void 0 !== wK ? wK : null
        }))
      }
      setSunShadowTexture(KK, wK, iK, pK, aK) {
        this.callCore(GK, void 0, (AK => {
          var XK;
          null === (XK = AK.PKK) || void 0 === XK || XK.call(AK, KK, wK, iK, pK, aK)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(GK, [], (KK => {
          var wK, iK;
          return null !== (wK = null === (iK = KK.hKK) || void 0 === iK ? void 0 : iK.call(KK)) && void 0 !== wK ? wK : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(GK, null, (KK => {
          var wK, iK;
          return null !== (wK = null === (iK = KK.LKK) || void 0 === iK ? void 0 : iK.call(KK)) && void 0 !== wK ? wK : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(YK, null, (KK => {
          var wK, iK;
          return null !== (wK = null === (iK = KK.qKK) || void 0 === iK ? void 0 : iK.call(KK)) && void 0 !== wK ? wK : null
        }))
      }
      callCore(KK, wK, iK) {
        if (this.stopped) return wK;
        try {
          return iK(this.core)
        } catch (pK) {
          return this.crash(KK, pK), wK
        }
      }
      readEvents(KK) {
        this.netOffsets.length = 0;
        const wK = this.headerView(),
          iK = wK[pK.wb.EventsPtr],
          aK = wK[pK.wb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === aK) return zK;
        const AK = [],
          XK = this.memory().buffer;
        if (iK % 4 !== 0 || iK + aK > XK.byteLength) return this.crash(yK, `events of ${aK} bytes at ${iK} outside ${XK.byteLength} bytes of memory`), zK;
        const VK = new DataView(XK, iK, aK),
          rK = this.rings.net,
          QK = (wK, iK) => wK + iK <= KK ? rK.copyWritten(wK, iK) : null;
        let WK = 0;
        for (; WK < aK;) {
          const KK = WK + pK.eb,
            wK = KK <= aK ? VK.getUint32(WK, !0) : -1,
            rK = wK >>> 16;
          if (wK < 0 || rK > aK - KK) return this.crash(yK, `event record at ${WK} overruns its ${aK} bytes`), zK;
          const NK = 65535 & wK,
            bK = wK => VK.getUint32(KK + 4 * wK, !0);
          if (NK === pK.gb.RawMessage) {
            const KK = rK >= pK.id.BYTES ? 65535 & bK(1) : -1,
              wK = KK === pK.id.STRING_TYPE,
              iK = rK === (wK ? pK.id.STRING_TYPE_BYTES : pK.id.BYTES) ? QK(bK(2), bK(3)) : null,
              aK = wK && iK ? QK(bK(4), bK(5)) : null;
            if (!iK || wK && !aK) return this.crash(yK, `RawMessage at ${WK} of ${rK} bytes names bytes outside net-in`), zK;
            this.netOffsets.push(WK), AK.push({
              type: "message",
              conn: bK(0),
              EX: KK,
              payloadKind: bK(1) >>> 16,
              payload: iK,
              stringType: aK ? kK.decode(aK) : null
            })
          } else if (NK === pK.gb.CoreErrors) {
            var UK, vK;
            const KK = rK >= 4 ? bK(0) : -1;
            if (KK < 0 || KK > pK.O.PAIRS_MAX || rK !== 4 * (pK.O.FIXED_WORDS + pK.O.PAIR_WORDS * KK)) return this.crash(yK, `CoreErrors at ${WK} of ${rK} bytes`), zK;
            const wK = [];
            for (let iK = 0; iK < KK; iK++) wK.push({
              code: bK(1 + 2 * iK),
              detail: bK(2 + 2 * iK)
            });
            null === (UK = (vK = this.handlers).onCoreErrors) || void 0 === UK || UK.call(vK, wK, bK(1 + 2 * KK))
          } else if (NK === pK.gb.RenderReload) {
            var sK, jK;
            if (rK !== pK.pd.BYTES) return this.crash(yK, `RenderReload at ${WK} of ${rK} bytes`), zK;
            null === (sK = (jK = this.handlers).onRenderReload) || void 0 === sK || sK.call(jK, bK(0), bK(1), bK(2))
          } else if (NK === pK.gb.JoinPreloadEnded) {
            var tK, RK;
            if (rK !== pK.Mb.BYTES) return this.crash(yK, `JoinPreloadEnded at ${WK} of ${rK} bytes`), zK;
            null === (tK = (RK = this.handlers).onJoinPreloadEnded) || void 0 === tK || tK.call(RK, {
              chunks: bK(pK.Mb.CHUNKS),
              bytes: bK(pK.Mb.BYTES_HELD),
              asked: bK(pK.Mb.ASKED),
              replaced: bK(pK.Mb.REPLACED),
              dropped: bK(pK.Mb.DROPPED)
            })
          } else if (NK === pK.gb.Images) {
            var cK, PK;
            null === (cK = (PK = this.handlers).onImages) || void 0 === cK || cK.call(PK, new Uint8Array(XK.slice(iK + KK, iK + KK + rK)))
          } else if (NK === pK.gb.ModelRequests)
            for (let iK = 0; iK < rK >>> 2; iK++) {
              var uK, YK;
              null === (uK = (YK = this.handlers).onModelRequest) || void 0 === uK || uK.call(YK, bK(iK))
            } else if (NK === pK.gb.ModelTaken) {
              var qK, gK;
              if (rK < 4) return this.crash(yK, `ModelTaken at ${WK} of ${rK} bytes`), zK;
              const KK = new Uint32Array((rK >>> 2) - 1);
              for (let wK = 0; wK < KK.length; wK++) KK[wK] = bK(1 + wK);
              null === (qK = (gK = this.handlers).onModelTaken) || void 0 === qK || qK.call(gK, bK(0), KK)
            } else if (NK === pK.gb.TerrainTexturesWanted) {
            var IK, LK;
            if (0 !== rK) return this.crash(yK, `TerrainTexturesWanted at ${WK} of ${rK} bytes`), zK;
            null === (IK = (LK = this.handlers).onTerrainTexturesWanted) || void 0 === IK || IK.call(LK)
          } else if (NK === pK.gb.KeepAliveDue) {
            var HK, hK;
            if (rK > pK.Pb) return this.crash(yK, `KeepAliveDue at ${WK} of ${rK} bytes`), zK;
            null === (HK = (hK = this.handlers).onKeepAlive) || void 0 === HK || HK.call(hK, new Uint8Array(XK, iK + KK, rK).slice())
          } else if (NK === pK.gb.ConnectionState) {
            if (rK !== pK.B) return this.crash(yK, `ConnectionState at ${WK} of ${rK} bytes`), zK;
            this.netOffsets.push(WK), AK.push({
              type: "connection",
              conn: bK(0),
              phase: bK(1),
              code: 0 | bK(2)
            })
          } else if (NK === pK.gb.EnvLighting || NK === pK.gb.SkyImages) {
            if (rK !== (NK === pK.gb.EnvLighting ? pK.cb : pK.Nd)) return this.crash(yK, `event ${NK} at ${WK} of ${rK} bytes`), zK;
            this.envEvents.push({
              kind: NK,
              payload: new Uint8Array(XK.slice(iK + KK, iK + KK + rK))
            })
          } else if (NK === pK.gb.ReconnectGrace) {
            if (rK !== pK.Nc) return this.crash(yK, `ReconnectGrace at ${WK} of ${rK} bytes`), zK;
            const KK = bK(2);
            this.graceEvents.push({
              conn: bK(0),
              graceMs: bK(1),
              sessionBased: 0 !== (KK & pK.kd.SessionBased),
              replayOffer: 0 !== (KK & pK.kd.ReplayOffer)
            })
          }
          WK = KK + (0, pK.Qe)(rK)
        }
        return AK
      }
      takeSends(KK) {
        this.atSendsStop = !0;
        try {
          KK()
        } catch (wK) {
          this.crashOn(MK, wK)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(KK) {
        this.forEachOut(LK, "net-out", pK.wb.NetOutPtr, pK.wb.NetOutLen, pK.oc, 0, ((wK, iK, aK, AK) => {
          const XK = (0, pK.Ie)(iK);
          XK === pK.sc.Frame ? KK((0, pK.Ee)(iK), aK) : this.crash(LK, `net-out record at ${AK} is kind ${XK}, not a frame`)
        }))
      }
      forEachWorkerOut(KK) {
        this.forEachOut(HK, "worker-out", pK.wb.WorkerOutPtr, pK.wb.WorkerOutLen, pK.Yd, 4, ((wK, iK, aK, AK) => {
          const XK = 255 & wK,
            VK = XK === pK.pe.Init ? this.initOf(aK, AK) : aK;
          null !== VK && KK(XK, wK >>> 8 & 16777215, VK)
        }))
      }
      initOf(KK, wK) {
        const iK = this.memory().buffer;
        if (KK.byteLength !== pK.zb) return this.crash(HK, `worker-out Init record at ${wK} is ${KK.byteLength} bytes, not a view`), null;
        const aK = new DataView(KK.buffer, KK.byteOffset, pK.zb),
          AK = aK.getUint32(0, !0),
          XK = aK.getUint32(4, !0);
        return AK + XK > iK.byteLength ? (this.crash(HK, `worker-out Init record at ${wK} names ${XK} bytes at ${AK} outside ${iK.byteLength} bytes of memory`), null) : new Uint8Array(iK, AK, XK)
      }
      forEachOut(KK, wK, iK, aK, AK, XK, VK) {
        if (!this.headerReadable()) return;
        const rK = this.headerView(),
          QK = rK[iK],
          WK = rK[aK];
        if (0 === WK) return;
        const UK = this.memory().buffer;
        if (QK % 4 !== 0 || QK + WK > UK.byteLength) return void this.crash(KK, `${wK} of ${WK} bytes at ${QK} outside ${UK.byteLength} bytes of memory`);
        const vK = new DataView(UK, QK, WK);
        let sK = 0;
        for (; sK < WK;) {
          const iK = sK + AK,
            aK = iK <= WK ? vK.getUint32(sK + XK, !0) : -1;
          if (aK < 0 || aK > WK - iK) return void this.crash(KK, `${wK} record at ${sK} overruns its ${WK} bytes`);
          if (VK(vK.getUint32(sK, !0), vK.getUint32(sK + 4, !0), new Uint8Array(UK, QK + iK, aK), sK), this.stopped) return;
          sK = iK + (0, pK.Qe)(aK)
        }
      }
      forEachEvent(KK) {
        if (this.stopped || null === this.lastHeader) return;
        const wK = this.headerView(),
          iK = wK[pK.wb.EventsPtr],
          aK = wK[pK.wb.EventsLen];
        if (0 === aK) return;
        const AK = this.memory().buffer;
        if (iK % 4 !== 0 || iK + aK > AK.byteLength) return void this.crash(yK, `events of ${aK} bytes at ${iK} outside ${AK.byteLength} bytes of memory`);
        const XK = new DataView(AK, iK, aK);
        let VK = 0;
        for (; VK < aK;) {
          const wK = VK + pK.eb,
            iK = wK <= aK ? XK.getUint32(VK, !0) : -1,
            AK = iK >>> 16;
          if (iK < 0 || AK > aK - wK) return void this.crash(yK, `event record at ${VK} overruns its ${aK} bytes`);
          KK(65535 & iK, XK, wK, AK), VK = wK + (0, pK.Qe)(AK)
        }
      }
      crashOn(KK, wK) {
        wK instanceof aK.c ? this.crash(yK, wK.message) : this.crash(KK, wK)
      }
      retire() {
        this.stopped = !0
      }
      crash(KK, wK) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: KK,
          error: wK,
          header: this.lastHeader
        }))
      }
      headerWord(KK) {
        return this.headerReadable() ? this.headerView()[KK] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(KK) {
        const wK = this.loadCountWords();
        return null !== wK && (KK.chunksReceived = wK[pK.Xb.ChunksReceived], KK.chunksCancelled = this.headerView()[pK.wb.ChunksCancelled], KK.chunksStored = wK[pK.Xb.ChunksStored], KK.jobsSent = wK[pK.Xb.JobsSent], KK.jobsDone = wK[pK.Xb.JobsDone], KK.jobsInFlight = wK[pK.Xb.JobsInFlight], KK.workersLive = wK[pK.Xb.WorkersLive], KK.workersRetired = wK[pK.Xb.WorkersRetired], !0)
      }
      readWorldgenCounts(KK) {
        const wK = this.loadCountWords();
        return null !== wK && (KK.results = wK[pK.Xb.WorldgenResults], KK.workerMs = wK[pK.Xb.WorldgenWorkerMs], KK.fU = wK[pK.Xb.WorldgenKept], KK.replaced = wK[pK.Xb.WorldgenReplaced], !0)
      }
      readFillCounts(KK) {
        const wK = this.loadCountWords();
        return null !== wK && (KK.chunksWanted = wK[pK.Xb.ChunksWanted], KK.jobsOpen = wK[pK.Xb.JobsInFlight] + wK[pK.Xb.JobsQueued], KK.jobsDone = wK[pK.Xb.JobsDone], !0)
      }
      readFirstViewChunks() {
        const KK = this.loadCountWords();
        return null === KK ? null : {
          received: KK[pK.Xb.ChunksReceived],
          VK: this.headerView()[pK.wb.ChunksCancelled],
          stored: KK[pK.Xb.ChunksStored],
          generated: KK[pK.Xb.WorldgenResults],
          requestsWaiting: KK[pK.Xb.RequestsWaiting],
          oldestRequestMs: KK[pK.Xb.OldestRequestMs]
        }
      }
      readViewQueuedPrograms() {
        var KK, wK;
        const iK = null !== (KK = null === (wK = this.loadCountWords()) || void 0 === wK ? void 0 : wK[pK.Xb.ViewQueuedPrograms]) && void 0 !== KK ? KK : 0;
        return 0 === iK ? null : iK - 1
      }
      readFirstViewWait(KK, wK) {
        const iK = this.loadCountWords();
        return null === iK ? null : [iK[pK.Xb.FirstViewLinkMs], iK[pK.Xb.FirstViewTerrainMs], iK[pK.Xb.FirstViewHeldMs], iK[pK.Xb.FirstViewOtherMs], iK[pK.Xb.FirstViewGaps], iK[pK.Xb.FirstViewGapMs], KK, wK]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const KK = this.core.Xj();
        if (0 === KK) return null;
        const wK = this.memory().buffer;
        return wK !== this.loadCountsBuffer && (this.loadCountsBuffer = wK, this.loadCounts = new Uint32Array(wK, KK, pK.Tb)), this.loadCounts
      }
      headerView() {
        const KK = this.memory().buffer;
        return KK !== this.headerBuffer && (this.headerBuffer = KK, this.header = new Uint32Array(KK, this.core.e_(), pK.sb)), this.header
      }
    }
  },
  42352: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      g: () => UK
    });
    var pK = iK(1616),
      aK = iK(6497),
      AK = iK(42361);
    const XK = ["warm_cut", "warm_compiling", "warm_done", "warm_uncounted"];
    let VK = null,
      rK = null,
      QK = !1;

    function WK(KK, wK) {
      KK !== AK.b.Joined ? (VK ??= wK, QK ||= null !== rK) : rK = wK
    }

    function UK(KK) {
      const wK = KK.webGpu ? (0, aK.j)() : null;
      if (null === wK || null === VK || null === rK) return;
      const iK = rK - VK;
      (0, pK.C)(QK ? [{
        value: "warm_rejoined",
        amount: iK
      }] : function(KK, wK, iK) {
        if (!KK) return [{
          value: "warm_app",
          amount: iK
        }];
        if (0 === wK.length) return [{
          value: "warm_unstarted",
          amount: iK
        }];
        const [pK, aK, AK, VK] = wK, rK = XK[pK];
        if ("warm_uncounted" === rK) return [{
          value: rK,
          amount: iK
        }];
        return [{
          value: rK,
          amount: iK
        }, {
          value: "warm_built",
          amount: aK
        }, {
          value: "warm_view_ready",
          amount: VK
        }, {
          value: "warm_view_left",
          amount: AK - VK
        }]
      }("early" === wK, KK.takeJoinWarmCounts(), iK))
    }
  },
  42361: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK
    });
    const pK = {
      Home: 0,
      Play: 1,
      Joined: 2
    }
  },
  42365: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      f: () => AK
    });
    var pK = iK(8333);
    let aK = null;

    function AK(KK) {
      aK = {
        scanned: !1
      };
      try {
        return KK()
      } finally {
        aK = null
      }
    }

    function XK() {
      const KK = aK;
      if (null === KK) return (0, pK.c)();
      const wK = (0, pK.c)(!KK.scanned);
      return KK.scanned = !0, wK
    }
  },
  42481: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => pK
    });
    const pK = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  42432: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => QK,
      f: () => XK,
      g: () => VK,
      j: () => AK
    });
    var pK = iK(6489),
      aK = iK(6484);

    function AK(KK) {
      return null !== KK && void 0 !== KK && KK.sunShadow ? "all" : null !== KK && void 0 !== KK && KK.airShadow ? "air" : "none"
    }

    function XK(KK, wK) {
      if (void 0 === KK.builtIn) return function(KK, wK) {
        const iK = KK.filter((KK => (0, pK.l)([KK], wK))),
          aK = KK => iK.some((wK => wK[KK]));
        return {
          sceneDepth: aK("sceneDepth"),
          sunShadow: aK("sunShadow"),
          airShadow: aK("airShadow")
        }
      }(KK.variants, wK);
      return {
        sceneDepth: (0, aK.i)(wK) && aK.d[KK.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function VK(KK, wK) {
      return wK && function(KK) {
        return rK.test(KK)
      }(KK) ? `${KK}_spot` : KK
    }
    const rK = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function QK(KK) {
      if (void 0 === KK.builtIn) return "compiled";
      const wK = KK.plantless ? "builtin_plantless" : "builtin",
        iK = (0, aK.h)(KK.builtIn);
      return 0 === iK ? wK : `${wK}_levers${iK}`
    }
  },
  42030: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      i: () => AK,
      k: () => QK
    });
    var pK = iK(11);
    const aK = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function AK(KK) {
      if (KK instanceof WebAssembly.RuntimeError) return !0;
      const wK = KK instanceof Error ? KK.stack : void 0;
      return "string" === typeof wK && aK.test(wK)
    }
    const XK = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function VK(KK) {
      var wK;
      let iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(KK instanceof Error) || !XK.test(KK.message)) return {};
      if (!("detached" in iK)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, pK._)(null === (wK = (0, pK.T)(iK, "detached")) || void 0 === wK ? void 0 : wK.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const rK = 500;

    function QK(KK) {
      let wK = "[object Object]";
      try {
        wK = String(KK)
      } catch {}
      if ("[object Object]" !== wK) return wK;
      try {
        var iK, pK;
        return null !== (iK = null === (pK = JSON.stringify(KK)) || void 0 === pK ? void 0 : pK.slice(0, rK)) && void 0 !== iK ? iK : wK
      } catch {
        return wK
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);