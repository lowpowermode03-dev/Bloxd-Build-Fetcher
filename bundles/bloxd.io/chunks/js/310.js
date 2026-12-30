export const id = 310;
export const ids = [310];
export const modules = {
  42388: (DD, ED, aD) => {
    function cD(DD, ED, aD) {
      if ("undefined" !== typeof OffscreenCanvas) return new OffscreenCanvas(DD, ED).getContext("2d", aD);
      const cD = document.createElement("canvas");
      return cD.width = DD, cD.height = ED, cD.getContext("2d", aD)
    }

    function mD(DD, ED) {
      return DD.getContext("2d", ED)
    }
    aD.d(ED, {
      c: () => mD,
      g: () => cD
    })
  },
  42643: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD
    });
    const cD = 1 << 20,
      mD = 1 << 21,
      kD = 1024,
      TD = 2048;

    function vD(DD, ED, aD) {
      const vD = DD + cD,
        nD = ED + kD,
        sD = aD + cD;
      return vD < 0 || vD >= mD || sD < 0 || sD >= mD || nD < 0 || nD >= TD ? -1 : (vD * mD + sD) * TD + nD
    }
  },
  42637: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD,
      d: () => TD,
      e: () => mD,
      i: () => kD,
      j: () => ID,
      n: () => sD,
      o: () => nD,
      s: () => vD
    });
    aD(6484);
    aD(42643);

    function cD(DD) {}

    function mD(DD) {}

    function kD(DD) {}

    function TD(DD) {}

    function vD(DD) {}

    function nD(DD, ED, aD) {}

    function sD(DD) {}

    function ID(DD) {}
  },
  42632: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => AD,
      e: () => OD,
      h: () => rD,
      i: () => JD,
      k: () => RD,
      n: () => MD,
      p: () => WD,
      t: () => wD,
      u: () => QD,
      v: () => hD,
      x: () => GD,
      y: () => iD,
      B: () => ZD,
      F: () => XD,
      I: () => LD
    });
    var cD = aD(8576),
      mD = aD(42634),
      kD = (aD(42637), aD(10));
    class TD {
      constructor(DD, ED) {
        this.memory = DD, this.access = ED, this.cursor = 0, this.dropped = 0, this.onRoomAsked = null, this.buffer = null, this.ptr = 0, this.capacity = 0, this.u32 = new kD.h(0), this.f32 = new kD.d(0), this.u8 = new kD.c(0), this.dataView = new kD.e(new ArrayBuffer(0)), this.refresh()
      }
      refresh() {
        this.ptr = this.access.ptr(), this.capacity = this.access.capacity(), this.buffer = (0, kD.G)(this.memory()), this.u32 = new kD.h(this.buffer, this.ptr, this.capacity >>> 2), this.f32 = new kD.d(this.buffer, this.ptr, this.capacity >>> 2), this.u8 = new kD.c(this.buffer, this.ptr, this.capacity), this.dataView = new kD.e(this.buffer, this.ptr, this.capacity)
      }
      ensureViews() {
        (0, kD.G)(this.memory()) !== this.buffer && this.refresh()
      }
      get view() {
        return this.ensureViews(), this.dataView
      }
      room(DD) {
        return !!this.fits(DD) || (this.dropped++, !1)
      }
      fits(DD) {
        var ED;
        let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.cursor;
        null === (ED = this.onRoomAsked) || void 0 === ED || ED.call(this), this.ensureViews();
        const mD = aD + DD;
        return mD <= this.capacity || mD <= cD.gd && 0 !== this.access.reserve(mD) && (this.refresh(), mD <= this.capacity)
      }
      consume(DD) {
        const ED = this.cursor - DD;
        ED > 0 && DD > 0 && (this.ensureViews(), this.u8.copyWithin(0, DD, this.cursor)), this.cursor = ED > 0 ? ED : 0
      }
      writeRecord(DD, ED, aD, mD, kD) {
        if (!this.room(cD.Hb)) return !1;
        const TD = this.cursor >>> 2;
        return this.u32[TD] = 65535 & DD | (65535 & ED) << 16, this.f32[TD + 1] = aD, this.f32[TD + 2] = mD, this.u32[TD + 3] = kD >>> 0, this.cursor += cD.Hb, !0
      }
      writeOptions(DD, ED) {
        const aD = ED.byteLength,
          mD = cD.Hb + (0, cD._e)(aD);
        if (!this.fits(mD)) return !1;
        const kD = this.cursor,
          TD = kD >>> 2;
        this.u32[TD] = cD.Lb.Options, this.u32[TD + 1] = aD, this.u32[TD + 2] = 0, this.u32[TD + 3] = DD >>> 0;
        const vD = kD + cD.Hb;
        return this.u8.set(ED, vD), this.u8.fill(0, vD + aD, kD + mD), this.cursor += mD, !0
      }
      writeWorkerRecord(DD, ED, aD, mD, kD, TD) {
        const vD = TD.byteLength,
          nD = cD.pe + (0, cD._e)(vD);
        if (vD > cD.me) return this.dropped++, !1;
        if (!this.room(nD)) return !1;
        const sD = this.cursor,
          ID = sD >>> 2;
        this.u32[ID] = DD >>> 0, this.u32[ID + 1] = 65535 & ED | (65535 & aD) << 16, this.u32[ID + 2] = mD >>> 0, this.u32[ID + 3] = kD >>> 0, this.u32[ID + 4] = vD;
        const uD = sD + cD.pe;
        return this.u8.set(TD, uD), this.u8.fill(0, uD + vD, sD + nD), this.cursor += nD, !0
      }
      written() {
        return this.ensureViews(), this.u8.subarray(0, this.cursor)
      }
      writeFrame(DD, ED) {
        return this.writeNet(cD.tc.Frame, DD, ED)
      }
      writeOpen(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(cD.tc.Open, DD, nD(ED))
      }
      writeClose(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.writeNet(cD.tc.Close, DD, nD(ED))
      }
      writeNet(DD, ED, aD) {
        const mD = aD.byteLength,
          kD = cD.pc + (0, cD._e)(mD);
        if (mD > cD.kc) return this.dropped++, !1;
        if (!this.room(kD)) return !1;
        const TD = this.cursor;
        this.u32[TD >>> 2] = mD, this.u32[1 + (TD >>> 2)] = (0, cD.Ve)(DD, ED);
        const vD = TD + cD.pc;
        return this.u8.set(aD, vD), this.u8.fill(0, vD + mD, TD + kD), this.cursor += kD, !0
      }
      Fy(DD, ED, aD) {
        const mD = cD.G + (0, cD._e)(aD);
        if (!this.room(mD)) return -1;
        const kD = this.cursor;
        this.u32[kD >>> 2] = 65535 & DD | (65535 & ED) << 16, this.u32[1 + (kD >>> 2)] = aD;
        const TD = kD + cD.G;
        return this.u8.fill(0, TD, kD + mD), this.cursor += mD, TD
      }
      growForCmd(DD) {
        return this.fits(cD.G + (0, cD._e)(DD), 0)
      }
      writeCmd(DD, ED, aD) {
        const cD = this.Fy(DD, ED, aD.byteLength);
        return !(cD < 0) && (this.u8.set(aD, cD), !0)
      }
      copyWritten(DD, ED) {
        return this.ensureViews(), this.u8.slice(DD, DD + ED)
      }
    }
    const vD = new kD.c(0);

    function nD(DD) {
      if (0 === DD) return vD;
      const ED = new kD.c(cD.mc);
      for (let aD = 0; aD < cD.mc; aD++) ED[aD] = DD >>> 8 * aD & 255;
      return ED
    }
    class sD {
      constructor(DD, ED) {
        this.input = void 0, this.net = void 0, this.worker = void 0, this.cmd = void 0, this.input = new TD(ED, {
          ptr: () => DD.AC(),
          capacity: () => DD.E_(),
          reserve: ED => DD.x_(ED)
        }), this.net = new TD(ED, {
          ptr: () => DD.e_(),
          capacity: () => DD.j_(),
          reserve: ED => DD.i_(ED)
        }), this.worker = new TD(ED, {
          ptr: () => DD.WDD(),
          capacity: () => DD.bDD(),
          reserve: ED => DD.f_(ED)
        }), this.cmd = new TD(ED, {
          ptr: () => DD.bZ(),
          capacity: () => DD.sZ(),
          reserve: ED => DD.VZ(ED)
        })
      }
      watchWrites(DD) {
        this.net.onRoomAsked = DD, this.worker.onRoomAsked = DD, this.cmd.onRoomAsked = DD
      }
      reset(DD, ED, aD) {
        this.input.consume(DD), this.worker.consume(ED), this.cmd.consume(aD)
      }
    }
    var ID = aD(6536),
      uD = aD(42649),
      yD = aD(42653),
      SD = aD(42313),
      CD = aD(4945),
      FD = aD(8568),
      jD = aD(42655);
    const VD = 1 << 24,
      eD = "coreFrame",
      bD = "fatalStatus",
      WD = "otherCall",
      wD = "coreRings",
      MD = "netIn",
      AD = "abi",
      PD = "netOut",
      ND = "workerOut",
      GD = "worldgenHost",
      tD = "eventWalker",
      KD = "netEvent",
      HD = "envEvent",
      QD = "sharedTables",
      rD = "inputAction",
      qD = "frameSends",
      BD = new Set([tD, KD, HD, qD, rD, QD]),
      JD = "wasmMemory",
      RD = "meshHost";

    function XD(DD, ED) {
      DD.forEachWorkerOut(((aD, mD, kD) => {
        if ((0, cD.Ke)(aD)) try {
          var TD;
          null === (TD = ED.worldgen) || void 0 === TD || TD.take(aD, kD)
        } catch (nD) {
          DD.crash(GD, nD)
        } else try {
          var vD;
          null === (vD = ED.mesh) || void 0 === vD || vD.take(aD, mD, kD)
        } catch (nD) {
          DD.crash(RD, nD)
        }
      }))
    }
    const oD = 1048576;

    function LD(DD, ED) {
      let aD = !1;
      const cD = () => {
        aD = !1, ED()
      };
      return () => {
        !aD && DD.cursor >= oD && (aD = !0, queueMicrotask(cD))
      }
    }
    const xD = new Set([bD, WD, GD, RD]);

    function iD(DD) {
      return BD.has(DD.site) ? DD.error instanceof WebAssembly.RuntimeError || (0, mD.o)(DD.error) : !xD.has(DD.site) && DD.error instanceof Error
    }
    const zD = "events",
      fD = [],
      lD = "debugLog",
      hD = "terrainTextures",
      YD = "setShaderPack",
      UD = "sunShadowTextures",
      pD = "joinWarm",
      gD = new TextDecoder;

    function ZD(DD, ED) {
      const {
        site: aD,
        error: mD,
        header: kD
      } = DD, TD = kD ? (0, cD.Ge)(kD.lastError) : "noFrame", vD = `CORE-${aD===bD?TD:aD}`, nD = null === mD || void 0 === mD ? "" : ` ${(0,SD.g)(mD)}`, sD = {
        site: aD,
        wasmBuild: ED.wasm,
        clientVersion: ED.client
      };
      return kD && (sD.status = String(kD.status), sD.lastError = TD, sD.lastErrorCode = String(kD.lastError), sD.lastErrorDetail = String(kD.lastErrorDetail), sD.errorCount = String(kD.errorCount), sD.frameIndex = String(kD.frameIndex), sD.tickIndex = String(kD.tickIndex)), {
        code: vD,
        message: `core ${aD}, last error ${TD};${nD}`,
        details: sD
      }
    }
    class OD {
      constructor(DD, ED, aD) {
        let cD = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.core = DD, this.memory = ED, this.handlers = aD, this.webGpu = cD, this.rings = void 0, this.lastHeader = null, this.lastFrameKind = "none", this.coreReturnedMs = 0, this.timesEvents = !1, this.eventsReadMs = 0, this.stopped = !1, this.netKept = 0, this.keptFrames = 0, this.headerBuffer = null, this.header = new Uint32Array(0), this.loadCountsBuffer = null, this.loadCounts = new Uint32Array(0), this.unsentUiPrefs = null, this.eventWalker = null, this.netOffsets = [], this.frameEvents = {
          ptr: 0,
          len: 0,
          net: fD,
          netOffsets: this.netOffsets,
          kind: "none"
        }, this.unsentEnvPrefs = null, this.unsentLookPrefs = null, this.envEvents = [], this.graceEvents = [], this.unsentOptions = [], this.optionsDropped = 0, this.joinAwaited = !1, this.firstViewShown = !1, this.drawsHeld = !1, this.gameHost = null, this.atSendsStop = !1, this.rings = new sD(DD, ED)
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
      framePaces(DD) {
        if (this.stopped || this.drawsHeld) return !1;
        try {
          return this.core.f6(DD)
        } catch (ED) {
          return this.crash(eD, ED), !1
        }
      }
      renderMid(DD) {
        if (this.stopped || this.drawsHeld || !this.writePendingInput()) return cD.cc.Refused;
        try {
          return this.core.QC(DD, this.rings.input.cursor)
        } catch (ED) {
          return this.crash(eD, ED), cD.cc.Refused
        }
      }
      midRefusal(DD) {
        if (this.stopped || this.drawsHeld || void 0 === this.core.F_) return VD;
        try {
          return this.core.F_(DD)
        } catch (ED) {
          return this.crash(eD, ED), VD
        }
      }
      get isStopped() {
        return this.stopped
      }
      frame(DD, ED) {
        var aD;
        let kD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        if (this.stopped) return !1;
        if (!this.writePendingInput()) return !1;
        const {
          input: TD,
          net: vD,
          worker: nD,
          cmd: sD
        } = this.rings, ID = vD.cursor, uD = ED && !this.drawsHeld;
        let yD = cD._.Fatal;
        const SD = TD.cursor,
          CD = nD.cursor,
          VD = sD.cursor;
        let WD, wD = null;
        const AD = this.handlers.onSends;
        try {
          const ED = (uD ? cD.ub.Draws : 0) | (kD ? cD.ub.NetAll : 0) | (AD ? cD.ub.StopForSends : 0);
          yD = (0, jD.f)((() => {
            let aD = this.core.frame(DD, SD, vD.cursor, CD, ED, VD);
            for (; aD === cD.Pd && AD;) {
              var mD;
              if (WD ??= null === (mD = this.gameHost) || void 0 === mD ? void 0 : mD.takeFault(), void 0 === WD && !this.takeSends(AD)) return cD._.Fatal;
              aD = this.core.xC()
            }
            return aD
          }))
        } catch (zD) {
          wD = {
            error: zD
          }
        }
        this.coreReturnedMs = performance.now(), this.eventsReadMs = 0, this.frameEvents.afterWalkMs = this.timesEvents ? 0 : void 0, WD ??= null === (aD = this.gameHost) || void 0 === aD ? void 0 : aD.takeFault();
        const PD = this.stopped || null !== wD || void 0 !== WD;
        this.rings.reset(PD ? TD.cursor : SD, PD ? nD.cursor : CD, PD ? sD.cursor : VD);
        const ND = null === wD && void 0 === WD,
          GD = ND && !this.stopped && yD === cD._.Fatal && 0 === this.core.R0(),
          HD = ND && !GD ? this.headerView() : null,
          QD = GD ? {
            ...null !== (rD = this.lastHeader) && void 0 !== rD ? rD : (0, cD.$e)(new Uint32Array(cD.zb)),
            status: cD._.Fatal,
            lastError: cD.Z.CoreBusy,
            lastErrorDetail: 0
          } : null === HD ? null : (0, cD.$e)(HD);
        var rD;
        null !== QD && (this.lastHeader = QD);
        const qD = null !== QD && yD !== cD._.Fatal,
          BD = qD && null !== HD ? HD[cD.Bb.NetInKept] : 0,
          JD = qD && BD <= ID && BD % 4 === 0 ? BD : null;
        var RD, XD;
        null !== QD && null !== JD && yD === cD._.Errors && (null === (RD = (XD = this.handlers).onErrors) || void 0 === RD || RD.call(XD, QD));
        const oD = null === JD ? fD : this.readEvents(ID);
        if (vD.consume(ID - (null !== JD && void 0 !== JD ? JD : 0)), this.timesEvents && (this.eventsReadMs = performance.now()), this.netKept = null !== JD && void 0 !== JD ? JD : 0, this.keptFrames = this.netKept > 0 ? this.keptFrames + 1 : 0, null !== wD) return this.crash(eD, void 0 === WD || WD instanceof mD.d ? wD.error : WD), !1;
        if (void 0 !== WD || null === QD) return this.crashOn(eD, WD), !1;
        if (GD) return this.crash(bD, null), !1;
        const LD = this.headerView()[cD.Bb.FrameDraw];
        if (this.lastFrameKind = (0, FD.f)(uD, LD), yD === cD._.Fatal) return this.crash(bD, null), !1;
        if (null === JD) return this.crash(MD, `the core kept ${BD} of ${ID} net-in bytes`), !1;
        if (this.eventWalker) {
          if (this.stopped) return !1;
          const DD = this.frameEvents,
            ED = this.headerView();
          DD.ptr = ED[cD.Bb.EventsPtr], DD.len = ED[cD.Bb.EventsLen], DD.net = oD, DD.kind = this.lastFrameKind;
          try {
            this.eventWalker(DD)
          } catch (zD) {
            return this.crashOn(tD, zD), !1
          }
          return this.handEnvEvents()
        }
        for (const cD of oD) {
          if (this.stopped) return !1;
          try {
            var xD, iD;
            null === (xD = (iD = this.handlers).onNetEvent) || void 0 === xD || xD.call(iD, cD)
          } catch (zD) {
            return this.crashOn(KD, zD), !1
          }
        }
        return this.handEnvEvents()
      }
      handEnvEvents() {
        for (const kD of this.graceEvents) {
          if (this.stopped) return !1;
          try {
            var DD, ED;
            null === (DD = (ED = this.handlers).onReconnectGrace) || void 0 === DD || DD.call(ED, kD)
          } catch (mD) {
            return this.crashOn(KD, mD), !1
          }
        }
        for (const kD of this.envEvents) {
          if (this.stopped) return !1;
          try {
            var aD, cD;
            null === (aD = (cD = this.handlers).onEnvEvent) || void 0 === aD || aD.call(cD, kD)
          } catch (mD) {
            return this.crashOn(HD, mD), !1
          }
        }
        return !this.stopped
      }
      setEventWalker(DD) {
        this.eventWalker = DD
      }
      get afterWalkMs() {
        var DD;
        return null !== (DD = this.frameEvents.afterWalkMs) && void 0 !== DD ? DD : 0
      }
      writePendingInput() {
        if (this.stopped) return !1;
        const {
          input: DD
        } = this.rings;
        try {
          const ED = this.unsentUiPrefs;
          ED && DD.writeRecord(cD.Lb.UiPrefs, 0, ED.nametagCutDistance, 0, (0, cD.af)(ED)) && (this.unsentUiPrefs = null);
          const aD = this.unsentEnvPrefs;
          aD && DD.writeRecord(cD.Lb.EnvPrefs, (0, cD.Je)(aD), aD.fogChunks, 0, 0) && (this.unsentEnvPrefs = null);
          const mD = this.unsentLookPrefs;
          mD && DD.writeRecord(cD.Lb.Sensitivity, 0, mD.mouse, mD.touch, (0, CD.j)(mD.fovPercent)) && (this.unsentLookPrefs = null);
          let kD = 0;
          for (const {
              aux: cD,
              payload: TD
            }
            of this.unsentOptions) {
            if (!DD.writeOptions(cD, TD)) {
              if (DD.cursor > 0) break;
              this.optionsDropped++
            }
            kD++
          }
          kD > 0 && this.unsentOptions.splice(0, kD)
        } catch (ED) {
          return this.crash(wD, ED), !1
        }
        return !0
      }
      setHoldDraws(DD) {
        this.drawsHeld = DD
      }
      setUiPrefs(DD) {
        this.unsentUiPrefs = {
          ...DD
        }
      }
      setEnvPrefs(DD) {
        this.unsentEnvPrefs = {
          ...DD
        }
      }
      setLookPrefs(DD) {
        this.unsentLookPrefs = {
          ...DD
        }
      }
      queueOptions(DD, ED) {
        return !this.isStopped && (ED.byteLength > cD.zc.PayloadMaxBytes ? (this.optionsDropped++, !1) : (this.unsentOptions.push({
          aux: DD,
          payload: ED
        }), !0))
      }
      setChunkCap(DD) {
        return this.callCore("setChunkCap", null, (ED => ED.I3(DD)))
      }
      shedMemory(DD) {
        const ED = this.callCore("shedMemory", null, (ED => ED.yDD(DD)));
        return 0 === ED ? null : ED
      }
      releaseLeftGame() {
        this.callCore("releaseLeftGame", void 0, (DD => {
          DD.q_()
        }))
      }
      addDistanceInUse() {
        const DD = this.callCore("addDistanceInUse", null, (DD => DD.rU()));
        return 0 === DD ? null : DD
      }
      setChunkAddDistance(DD, ED) {
        return this.callCore("setChunkAddDistance", !1, (aD => aD.N7(DD, ED)))
      }
      setGameHost(DD) {
        return this.callCore("setGameHost", !1, (ED => (ED.H6(DD), this.gameHost = DD, !0)))
      }
      setAntiCheatProbes(DD) {
        return this.callCore("setAntiCheatProbes", !1, (ED => ED.p_(DD)))
      }
      setAmbientOcclusion(DD) {
        this.callCore("setAmbientOcclusion", void 0, (ED => {
          ED.U_(DD)
        }))
      }
      setPoseLod(DD) {
        this.callCore("setPoseLod", void 0, (ED => {
          ED.aDD(DD)
        }))
      }
      setReleaseHiddenDayNight(DD) {
        this.callCore("setReleaseHiddenDayNight", void 0, (ED => {
          ED.Ix(DD)
        }))
      }
      setAmbient(DD) {
        this.callCore("setAmbient", void 0, (ED => {
          ED.JC(DD)
        }))
      }
      setDebugLog(DD, ED) {
        this.callCore(lD, void 0, (aD => {
          aD.qC(DD, ED)
        }))
      }
      takeDebugLog(DD) {
        return this.callCore(lD, [], (ED => ED.BC(DD)))
      }
      setTextureLayers(DD) {
        return this.callCore("setTextureLayers", !1, (ED => ED.IDD(DD)))
      }
      setBlockColours(DD) {
        let {
          blocks: ED,
          counts: aD,
          values: cD
        } = DD;
        return this.callCore("setBlockColours", !1, (DD => DD.iL(ED, aD, cD)))
      }
      terrainTextureNames() {
        return this.callCore(hD, [], (DD => DD.eDD()))
      }
      setTerrainTextures(DD, ED, aD, cD) {
        return this.callCore(hD, !1, (mD => mD.nDD(DD, aD, ED, cD)))
      }
      setShaderPack(DD, ED, aD, cD, mD, kD) {
        return this.callCore(YD, !1, (TD => {
          var vD, nD;
          return null !== (vD = null === (nD = TD.kDD) || void 0 === nD ? void 0 : nD.call(TD, DD, ED, aD, cD, mD, kD)) && void 0 !== vD && vD
        }))
      }
      setShaderPackPreset(DD, ED) {
        return this.callCore(YD, !1, (aD => {
          var cD, mD;
          return null !== (cD = null === (mD = aD.hK) || void 0 === mD ? void 0 : mD.call(aD, DD, ED)) && void 0 !== cD && cD
        }))
      }
      setShaderPackSeconds(DD) {
        return this.callCore(YD, !1, (ED => !!ED.TDD && (ED.TDD(DD), !0)))
      }
      warmBeforeJoin(DD, ED, aD) {
        (0, uD.b)(ED, performance.now()), this.joinAwaited = ED !== yD.b.Joined, ED !== yD.b.Joined && ((0, ID.p)(this.webGpu), (0, ID.d)(this.webGpu)) || this.callCore(pD, void 0, (cD => {
          var mD;
          null === (mD = cD.u6) || void 0 === mD || mD.call(cD, DD, ED, aD)
        }))
      }
      noteFirstView() {
        this.firstViewShown = !0
      }
      get joinWarming() {
        return this.joinAwaited && !this.firstViewShown
      }
      firstViewTerrainCodes() {
        return this.callCore(pD, null, (DD => {
          var ED, aD;
          return null !== (ED = null === (aD = DD.w6) || void 0 === aD ? void 0 : aD.call(DD)) && void 0 !== ED ? ED : null
        }))
      }
      takeJoinWarmCounts() {
        return this.callCore(pD, new Uint32Array, (DD => {
          var ED, aD;
          return null !== (ED = null === (aD = DD.YV) || void 0 === aD ? void 0 : aD.call(DD)) && void 0 !== ED ? ED : new Uint32Array
        }))
      }
      takeHeldRows() {
        return this.callCore(WD, [], (DD => {
          var ED, aD;
          return null !== (ED = null === (aD = DD.FDD) || void 0 === aD ? void 0 : aD.call(DD)) && void 0 !== ED ? ED : []
        }))
      }
      sunShadowWantedTextures() {
        return this.callCore(UD, null, (DD => {
          var ED, aD;
          return null !== (ED = null === (aD = DD.SDD) || void 0 === aD ? void 0 : aD.call(DD)) && void 0 !== ED ? ED : null
        }))
      }
      setSunShadowTexture(DD, ED, aD, cD, mD) {
        this.callCore(UD, void 0, (kD => {
          var TD;
          null === (TD = kD.vDD) || void 0 === TD || TD.call(kD, DD, ED, aD, cD, mD)
        }))
      }
      takeSunShadowWarnings() {
        return this.callCore(UD, [], (DD => {
          var ED, aD;
          return null !== (ED = null === (aD = DD.jDD) || void 0 === aD ? void 0 : aD.call(DD)) && void 0 !== ED ? ED : []
        }))
      }
      sunShadowsHeld() {
        return this.callCore(UD, null, (DD => {
          var ED, aD;
          return null !== (ED = null === (aD = DD.CDD) || void 0 === aD ? void 0 : aD.call(DD)) && void 0 !== ED ? ED : null
        }))
      }
      shaderPackSpotFrames() {
        return this.callCore(WD, null, (DD => {
          var ED, aD;
          return null !== (ED = null === (aD = DD.uDD) || void 0 === aD ? void 0 : aD.call(DD)) && void 0 !== ED ? ED : null
        }))
      }
      callCore(DD, ED, aD) {
        if (this.stopped) return ED;
        try {
          return aD(this.core)
        } catch (cD) {
          return this.crash(DD, cD), ED
        }
      }
      readEvents(DD) {
        this.netOffsets.length = 0;
        const ED = this.headerView(),
          aD = ED[cD.Bb.EventsPtr],
          mD = ED[cD.Bb.EventsLen];
        if (this.envEvents.length = 0, this.graceEvents.length = 0, 0 === mD) return fD;
        const kD = [],
          TD = this.memory().buffer;
        if (aD % 4 !== 0 || aD + mD > TD.byteLength) return this.crash(zD, `events of ${mD} bytes at ${aD} outside ${TD.byteLength} bytes of memory`), fD;
        const vD = new DataView(TD, aD, mD),
          nD = this.rings.net,
          sD = (ED, aD) => ED + aD <= DD ? nD.copyWritten(ED, aD) : null;
        let ID = 0;
        for (; ID < mD;) {
          const DD = ID + cD.hb,
            ED = DD <= mD ? vD.getUint32(ID, !0) : -1,
            nD = ED >>> 16;
          if (ED < 0 || nD > mD - DD) return this.crash(zD, `event record at ${ID} overruns its ${mD} bytes`), fD;
          const tD = 65535 & ED,
            KD = ED => vD.getUint32(DD + 4 * ED, !0);
          if (tD === cD.lb.RawMessage) {
            const DD = nD >= cD.kd.BYTES ? 65535 & KD(1) : -1,
              ED = DD === cD.kd.STRING_TYPE,
              aD = nD === (ED ? cD.kd.STRING_TYPE_BYTES : cD.kd.BYTES) ? sD(KD(2), KD(3)) : null,
              mD = ED && aD ? sD(KD(4), KD(5)) : null;
            if (!aD || ED && !mD) return this.crash(zD, `RawMessage at ${ID} of ${nD} bytes names bytes outside net-in`), fD;
            this.netOffsets.push(ID), kD.push({
              type: "message",
              conn: KD(0),
              eu: DD,
              payloadKind: KD(1) >>> 16,
              payload: aD,
              stringType: mD ? gD.decode(mD) : null
            })
          } else if (tD === cD.lb.CoreErrors) {
            var uD, yD;
            const DD = nD >= 4 ? KD(0) : -1;
            if (DD < 0 || DD > cD.W.PAIRS_MAX || nD !== 4 * (cD.W.FIXED_WORDS + cD.W.PAIR_WORDS * DD)) return this.crash(zD, `CoreErrors at ${ID} of ${nD} bytes`), fD;
            const ED = [];
            for (let aD = 0; aD < DD; aD++) ED.push({
              code: KD(1 + 2 * aD),
              detail: KD(2 + 2 * aD)
            });
            null === (uD = (yD = this.handlers).onCoreErrors) || void 0 === uD || uD.call(yD, ED, KD(1 + 2 * DD))
          } else if (tD === cD.lb.RenderReload) {
            var SD, CD;
            if (nD !== cD.td.BYTES) return this.crash(zD, `RenderReload at ${ID} of ${nD} bytes`), fD;
            null === (SD = (CD = this.handlers).onRenderReload) || void 0 === SD || SD.call(CD, KD(0), KD(1), KD(2))
          } else if (tD === cD.lb.JoinPreloadEnded) {
            var FD, jD;
            if (nD !== cD.Qb.BYTES) return this.crash(zD, `JoinPreloadEnded at ${ID} of ${nD} bytes`), fD;
            null === (FD = (jD = this.handlers).onJoinPreloadEnded) || void 0 === FD || FD.call(jD, {
              chunks: KD(cD.Qb.CHUNKS),
              bytes: KD(cD.Qb.BYTES_HELD),
              asked: KD(cD.Qb.ASKED),
              replaced: KD(cD.Qb.REPLACED),
              dropped: KD(cD.Qb.DROPPED)
            })
          } else if (tD === cD.lb.Images) {
            var VD, eD;
            null === (VD = (eD = this.handlers).onImages) || void 0 === VD || VD.call(eD, new Uint8Array(TD.slice(aD + DD, aD + DD + nD)))
          } else if (tD === cD.lb.ModelRequests)
            for (let aD = 0; aD < nD >>> 2; aD++) {
              var bD, WD;
              null === (bD = (WD = this.handlers).onModelRequest) || void 0 === bD || bD.call(WD, KD(aD))
            } else if (tD === cD.lb.ModelTaken) {
              var wD, MD;
              if (nD < 4) return this.crash(zD, `ModelTaken at ${ID} of ${nD} bytes`), fD;
              const DD = new Uint32Array((nD >>> 2) - 1);
              for (let ED = 0; ED < DD.length; ED++) DD[ED] = KD(1 + ED);
              null === (wD = (MD = this.handlers).onModelTaken) || void 0 === wD || wD.call(MD, KD(0), DD)
            } else if (tD === cD.lb.TerrainTexturesWanted) {
            var AD, PD;
            if (0 !== nD) return this.crash(zD, `TerrainTexturesWanted at ${ID} of ${nD} bytes`), fD;
            null === (AD = (PD = this.handlers).onTerrainTexturesWanted) || void 0 === AD || AD.call(PD)
          } else if (tD === cD.lb.KeepAliveDue) {
            var ND, GD;
            if (nD > cD.Rb) return this.crash(zD, `KeepAliveDue at ${ID} of ${nD} bytes`), fD;
            null === (ND = (GD = this.handlers).onKeepAlive) || void 0 === ND || ND.call(GD, new Uint8Array(TD, aD + DD, nD).slice())
          } else if (tD === cD.lb.ConnectionState) {
            if (nD !== cD.H) return this.crash(zD, `ConnectionState at ${ID} of ${nD} bytes`), fD;
            this.netOffsets.push(ID), kD.push({
              type: "connection",
              conn: KD(0),
              phase: KD(1),
              code: 0 | KD(2)
            })
          } else if (tD === cD.lb.EnvLighting || tD === cD.lb.SkyImages) {
            if (nD !== (tD === cD.lb.EnvLighting ? cD.eb : cD.Td)) return this.crash(zD, `event ${tD} at ${ID} of ${nD} bytes`), fD;
            this.envEvents.push({
              kind: tD,
              payload: new Uint8Array(TD.slice(aD + DD, aD + DD + nD))
            })
          } else if (tD === cD.lb.ReconnectGrace) {
            if (nD !== cD.Pc) return this.crash(zD, `ReconnectGrace at ${ID} of ${nD} bytes`), fD;
            const DD = KD(2);
            this.graceEvents.push({
              conn: KD(0),
              graceMs: KD(1),
              sessionBased: 0 !== (DD & cD.ld.SessionBased),
              replayOffer: 0 !== (DD & cD.ld.ReplayOffer)
            })
          }
          ID = DD + (0, cD._e)(nD)
        }
        return kD
      }
      takeSends(DD) {
        this.atSendsStop = !0;
        try {
          DD()
        } catch (ED) {
          this.crashOn(qD, ED)
        } finally {
          this.atSendsStop = !1
        }
        return !this.stopped
      }
      forEachNetOut(DD) {
        this.forEachOut(PD, "net-out", cD.Bb.NetOutPtr, cD.Bb.NetOutLen, cD.pc, 0, ((ED, aD, mD, kD) => {
          const TD = (0, cD.Se)(aD);
          TD === cD.tc.Frame ? DD((0, cD.Oe)(aD), mD) : this.crash(PD, `net-out record at ${kD} is kind ${TD}, not a frame`)
        }))
      }
      forEachWorkerOut(DD) {
        this.forEachOut(ND, "worker-out", cD.Bb.WorkerOutPtr, cD.Bb.WorkerOutLen, cD.je, 4, ((ED, aD, mD, kD) => {
          const TD = 255 & ED,
            vD = TD === cD.Ae.Init ? this.initOf(mD, kD) : mD;
          null !== vD && DD(TD, ED >>> 8 & 16777215, vD)
        }))
      }
      initOf(DD, ED) {
        const aD = this.memory().buffer;
        if (DD.byteLength !== cD.Cb) return this.crash(ND, `worker-out Init record at ${ED} is ${DD.byteLength} bytes, not a view`), null;
        const mD = new DataView(DD.buffer, DD.byteOffset, cD.Cb),
          kD = mD.getUint32(0, !0),
          TD = mD.getUint32(4, !0);
        return kD + TD > aD.byteLength ? (this.crash(ND, `worker-out Init record at ${ED} names ${TD} bytes at ${kD} outside ${aD.byteLength} bytes of memory`), null) : new Uint8Array(aD, kD, TD)
      }
      forEachOut(DD, ED, aD, mD, kD, TD, vD) {
        if (!this.headerReadable()) return;
        const nD = this.headerView(),
          sD = nD[aD],
          ID = nD[mD];
        if (0 === ID) return;
        const uD = this.memory().buffer;
        if (sD % 4 !== 0 || sD + ID > uD.byteLength) return void this.crash(DD, `${ED} of ${ID} bytes at ${sD} outside ${uD.byteLength} bytes of memory`);
        const yD = new DataView(uD, sD, ID);
        let SD = 0;
        for (; SD < ID;) {
          const aD = SD + kD,
            mD = aD <= ID ? yD.getUint32(SD + TD, !0) : -1;
          if (mD < 0 || mD > ID - aD) return void this.crash(DD, `${ED} record at ${SD} overruns its ${ID} bytes`);
          if (vD(yD.getUint32(SD, !0), yD.getUint32(SD + 4, !0), new Uint8Array(uD, sD + aD, mD), SD), this.stopped) return;
          SD = aD + (0, cD._e)(mD)
        }
      }
      forEachEvent(DD) {
        if (this.stopped || null === this.lastHeader) return;
        const ED = this.headerView(),
          aD = ED[cD.Bb.EventsPtr],
          mD = ED[cD.Bb.EventsLen];
        if (0 === mD) return;
        const kD = this.memory().buffer;
        if (aD % 4 !== 0 || aD + mD > kD.byteLength) return void this.crash(zD, `events of ${mD} bytes at ${aD} outside ${kD.byteLength} bytes of memory`);
        const TD = new DataView(kD, aD, mD);
        let vD = 0;
        for (; vD < mD;) {
          const ED = vD + cD.hb,
            aD = ED <= mD ? TD.getUint32(vD, !0) : -1,
            kD = aD >>> 16;
          if (aD < 0 || kD > mD - ED) return void this.crash(zD, `event record at ${vD} overruns its ${mD} bytes`);
          DD(65535 & aD, TD, ED, kD), vD = ED + (0, cD._e)(kD)
        }
      }
      crashOn(DD, ED) {
        ED instanceof mD.d ? this.crash(zD, ED.message) : this.crash(DD, ED)
      }
      retire() {
        this.stopped = !0
      }
      crash(DD, ED) {
        this.stopped || (this.stopped = !0, this.handlers.onCrash({
          site: DD,
          error: ED,
          header: this.lastHeader
        }))
      }
      headerWord(DD) {
        return this.headerReadable() ? this.headerView()[DD] : 0
      }
      headerReadable() {
        return !this.stopped && (null !== this.lastHeader || this.atSendsStop)
      }
      readLoadCounts(DD) {
        const ED = this.loadCountWords();
        return null !== ED && (DD.chunksReceived = ED[cD.Yb.ChunksReceived], DD.chunksCancelled = this.headerView()[cD.Bb.ChunksCancelled], DD.chunksStored = ED[cD.Yb.ChunksStored], DD.jobsSent = ED[cD.Yb.JobsSent], DD.jobsDone = ED[cD.Yb.JobsDone], DD.jobsInFlight = ED[cD.Yb.JobsInFlight], DD.workersLive = ED[cD.Yb.WorkersLive], DD.workersRetired = ED[cD.Yb.WorkersRetired], !0)
      }
      readWorldgenCounts(DD) {
        const ED = this.loadCountWords();
        return null !== ED && (DD.results = ED[cD.Yb.WorldgenResults], DD.workerMs = ED[cD.Yb.WorldgenWorkerMs], DD.Dy = ED[cD.Yb.WorldgenKept], DD.replaced = ED[cD.Yb.WorldgenReplaced], !0)
      }
      readFillCounts(DD) {
        const ED = this.loadCountWords();
        return null !== ED && (DD.chunksWanted = ED[cD.Yb.ChunksWanted], DD.jobsOpen = ED[cD.Yb.JobsInFlight] + ED[cD.Yb.JobsQueued], DD.jobsDone = ED[cD.Yb.JobsDone], !0)
      }
      readFirstViewChunks() {
        const DD = this.loadCountWords();
        return null === DD ? null : {
          received: DD[cD.Yb.ChunksReceived],
          ka: this.headerView()[cD.Bb.ChunksCancelled],
          stored: DD[cD.Yb.ChunksStored],
          generated: DD[cD.Yb.WorldgenResults],
          requestsWaiting: DD[cD.Yb.RequestsWaiting],
          oldestRequestMs: DD[cD.Yb.OldestRequestMs]
        }
      }
      readViewQueuedPrograms() {
        var DD, ED;
        const aD = null !== (DD = null === (ED = this.loadCountWords()) || void 0 === ED ? void 0 : ED[cD.Yb.ViewQueuedPrograms]) && void 0 !== DD ? DD : 0;
        return 0 === aD ? null : aD - 1
      }
      readFirstViewWait(DD, ED) {
        const aD = this.loadCountWords();
        return null === aD ? null : [aD[cD.Yb.FirstViewLinkMs], aD[cD.Yb.FirstViewTerrainMs], aD[cD.Yb.FirstViewHeldMs], aD[cD.Yb.FirstViewOtherMs], aD[cD.Yb.FirstViewGaps], aD[cD.Yb.FirstViewGapMs], DD, ED]
      }
      loadCountWords() {
        if (this.stopped || null === this.lastHeader) return null;
        const DD = this.core.rC();
        if (0 === DD) return null;
        const ED = this.memory().buffer;
        return ED !== this.loadCountsBuffer && (this.loadCountsBuffer = ED, this.loadCounts = new Uint32Array(ED, DD, cD.Tb)), this.loadCounts
      }
      headerView() {
        const DD = this.memory().buffer;
        return DD !== this.headerBuffer && (this.headerBuffer = DD, this.header = new Uint32Array(DD, this.core.R0(), cD.zb)), this.header
      }
    }
  },
  42649: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ID,
      f: () => uD
    });
    var cD = aD(1656),
      mD = aD(6536),
      kD = aD(42653);
    const TD = ["warm_cut", "warm_compiling", "warm_done", "warm_uncounted"];
    let vD = null,
      nD = null,
      sD = !1;

    function ID(DD, ED) {
      DD !== kD.b.Joined ? (vD ??= ED, sD ||= null !== nD) : nD = ED
    }

    function uD(DD) {
      const ED = DD.webGpu ? (0, mD.i)() : null;
      if (null === ED || null === vD || null === nD) return;
      const aD = nD - vD;
      (0, cD.I)(sD ? [{
        value: "warm_rejoined",
        amount: aD
      }] : function(DD, ED, aD) {
        if (!DD) return [{
          value: "warm_app",
          amount: aD
        }];
        if (0 === ED.length) return [{
          value: "warm_unstarted",
          amount: aD
        }];
        const [cD, mD, kD, vD] = ED, nD = TD[cD];
        if ("warm_uncounted" === nD) return [{
          value: nD,
          amount: aD
        }];
        return [{
          value: nD,
          amount: aD
        }, {
          value: "warm_built",
          amount: mD
        }, {
          value: "warm_view_ready",
          amount: vD
        }, {
          value: "warm_view_left",
          amount: kD - vD
        }]
      }("early" === ED, DD.takeJoinWarmCounts(), aD))
    }
  },
  42653: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
      Home: 0,
      Play: 1,
      Joined: 2
    }
  },
  42655: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      f: () => kD
    });
    var cD = aD(8279);
    let mD = null;

    function kD(DD) {
      mD = {
        scanned: !1
      };
      try {
        return DD()
      } finally {
        mD = null
      }
    }

    function TD() {
      const DD = mD;
      if (null === DD) return (0, cD.c)();
      const ED = (0, cD.c)(!DD.scanned);
      return DD.scanned = !0, ED
    }
  },
  42796: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => cD
    });
    const cD = {
      webgpu: "rust_webgpu",
      webgl: "rust_webgl2",
      webgl1: "rust_webgl1"
    }
  },
  42727: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => sD,
      h: () => TD,
      i: () => vD,
      k: () => kD
    });
    var cD = aD(6521),
      mD = aD(6513);

    function kD(DD) {
      return null !== DD && void 0 !== DD && DD.sunShadow ? "all" : null !== DD && void 0 !== DD && DD.airShadow ? "air" : "none"
    }

    function TD(DD, ED) {
      if (void 0 === DD.builtIn) return function(DD, ED) {
        const aD = DD.filter((DD => (0, cD.q)([DD], ED))),
          mD = DD => aD.some((ED => ED[DD]));
        return {
          sceneDepth: mD("sceneDepth"),
          sunShadow: mD("sunShadow"),
          airShadow: mD("airShadow")
        }
      }(DD.variants, ED);
      return {
        sceneDepth: (0, mD.f)(ED) && mD.b[DD.builtIn].sceneDepth,
        sunShadow: !1,
        airShadow: !1
      }
    }

    function vD(DD, ED) {
      return ED && function(DD) {
        return nD.test(DD)
      }(DD) ? `${DD}_spot` : DD
    }
    const nD = new RegExp(`^(${["builtin","builtin_plantless"].join("|")})_levers\\d+$`);

    function sD(DD) {
      if (void 0 === DD.builtIn) return "compiled";
      const ED = DD.plantless ? "builtin_plantless" : "builtin",
        aD = (0, mD.e)(DD.builtIn);
      return 0 === aD ? ED : `${ED}_levers${aD}`
    }
  },
  42313: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => vD,
      e: () => kD,
      g: () => sD
    });
    var cD = aD(10);
    const mD = /wasm-function\[\d+\]|wasm:\/\/|\[wasm code\]/;

    function kD(DD) {
      if (DD instanceof WebAssembly.RuntimeError) return !0;
      const ED = DD instanceof Error ? DD.stack : void 0;
      return "string" === typeof ED && mD.test(ED)
    }
    const TD = /on a detached ArrayBuffer|access detached ArrayBuffer|has been detached from the view/;

    function vD(DD) {
      var ED;
      let aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ArrayBuffer.prototype;
      if (!(DD instanceof Error) || !TD.test(DD.message)) return {};
      if (!("detached" in aD)) return {
        arrayBufferDetached: "absent"
      };
      return {
        arrayBufferDetached: (0, cD.Z)(null === (ED = (0, cD.P)(aD, "detached")) || void 0 === ED ? void 0 : ED.get, /^function (get )?detached\(\) \{\s*\[native code\]\s*\}$/) ? "native" : "script"
      }
    }
    const nD = 500;

    function sD(DD) {
      let ED = "[object Object]";
      try {
        ED = String(DD)
      } catch {}
      if ("[object Object]" !== ED) return ED;
      try {
        var aD, cD;
        return null !== (aD = null === (cD = JSON.stringify(DD)) || void 0 === cD ? void 0 : cD.slice(0, nD)) && void 0 !== aD ? aD : ED
      } catch {
        return ED
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);