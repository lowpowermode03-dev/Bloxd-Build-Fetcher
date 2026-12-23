export const id = 305;
export const ids = [305];
export const modules = {
  44253: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => fV,
      d: () => lV
    });
    var kV = FV(3054),
      iV = FV(167);

    function lV(VV, GV) {
      return null !== VV.gameSource && (0, kV.n)(GV, VV.gameSource)
    }

    function fV(VV, GV) {
      if (null === VV.gameSource || "" === VV.gameSource || null === GV) return !0;
      const FV = (0, iV.j)(GV) ? (0, iV.v)(GV) : null;
      return null !== FV && lV(VV, FV)
    }
  },
  44195: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => KV
    });
    var kV = FV(460),
      iV = FV(44198),
      lV = FV(41894);
    async function fV(VV) {
      const GV = await (0, iV.l)({
        Helmet: FV(44208),
        Chestplate: FV(44210),
        Gauntlets: FV(44215),
        Leggings: FV(44222),
        Boots: FV(44231)
      } [kV.e[VV]]);
      try {
        return (0, lV.r)(GV)
      } finally {
        GV.close()
      }
    }
    const KV = new class {
      constructor() {
        let VV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : fV,
          GV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : iV.u;
        this.decode = VV, this.register = GV, this.decoded = new Map
      }
      warm() {
        for (let VV = 0; VV < kV.e.length; VV++) this.part(VV).catch((GV => {
          console.warn(`The grayscale armour ${kV.e[VV]} image didn't decode ahead of use`, GV)
        }))
      }
      async load(VV, GV) {
        const {
          width: FV,
          height: lV,
          pixels: fV
        } = await this.part(VV), KV = function(VV, GV) {
          const FV = new Uint8ClampedArray(VV.length);
          for (let kV = 0; kV < VV.length; kV += 4) FV[kV] = Math.round(VV[kV] * GV[0] / 255), FV[kV + 1] = Math.round(VV[kV + 1] * GV[1] / 255), FV[kV + 2] = Math.round(VV[kV + 2] * GV[2] / 255), FV[kV + 3] = VV[kV + 3];
          return FV
        }(fV, function(VV) {
          return [VV >>> 16 & 255, VV >>> 8 & 255, 255 & VV]
        }(GV)), yV = `grayscale armour ${kV.e[VV]}`, IV = () => createImageBitmap(new ImageData(KV, FV, lV), {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none"
        });
        let dV;
        try {
          dV = await IV()
        } catch (XV) {
          throw new iV.g("decode", yV, {
            cause: XV
          })
        }
        return {
          id: this.register(dV, new Uint8Array(KV.buffer), IV, yV),
          width: FV,
          height: lV
        }
      }
      part(VV) {
        const GV = this.decoded.get(VV);
        if (void 0 !== GV) return GV;
        const FV = this.decode(VV).catch((GV => {
          throw this.decoded.delete(VV), GV instanceof iV.g ? GV : new iV.g("decode", `grayscale armour ${kV.e[VV]}`, {
            cause: GV
          })
        }));
        return this.decoded.set(VV, FV), FV
      }
    }
  },
  44138: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => XV
    });
    var kV = FV(6889),
      iV = FV(1042),
      lV = FV(36),
      fV = FV(1035),
      KV = FV(5932),
      yV = FV(41639);
    const IV = "webGpuHiddenKills";

    function dV(VV, GV) {
      const FV = VV;
      return {
        lastKillAt: "number" === typeof(null === FV || void 0 === FV ? void 0 : FV.lastKillAt) && Number.isFinite(FV.lastKillAt) && FV.lastKillAt <= GV ? FV.lastKillAt : null,
        restoresAt: Array.isArray(null === FV || void 0 === FV ? void 0 : FV.restoresAt) ? FV.restoresAt.filter((VV => "number" === typeof VV && VV > GV - 864e5 && VV <= GV)) : []
      }
    }
    const XV = new class {
      constructor(VV) {
        this.deps = VV, this.enabled = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(VV, GV) {
        let FV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          kV = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.enabled ??= this.deps.on();
        let iV = null;
        "game" === FV && (iV = this.watch(GV, kV), this.gameFrameAt = GV), this.frameAt = GV;
        const lV = this.mark(GV, FV),
          {
            pN: fV
          } = VV;
        return null === fV || void 0 === fV || fV(lV), iV
      }
      mark(VV, GV) {
        if (this.heldBack = null, this.frameHidden = !1, !this.enabled || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(VV) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== GV || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const FV = this.deps.wallNow(),
          kV = this.readLog(FV);
        return this.restoredCount >= 3 ? this.heldBack = "max" : kV.restoresAt.length >= 3 ? this.heldBack = "day" : null !== kV.lastKillAt && FV - kV.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(VV) {
        return (null === this.log || Math.abs(VV - this.log.readAt) >= 1e3) && (this.log = {
          log: dV(this.deps.readLog(), VV),
          readAt: VV
        }), this.log.log
      }
      noteKill(VV) {
        const GV = this.deps.wallNow(),
          {
            restoresAt: FV
          } = dV(this.deps.readLog(), GV),
          kV = {
            lastKillAt: GV,
            restoresAt: VV ? [...FV, GV] : FV
          };
        this.log = {
          log: kV,
          readAt: GV
        }, this.deps.writeLog(kV)
      }
      watch(VV, GV) {
        const {
          unshown: FV
        } = this;
        if (null !== FV && null === this.due) {
          const kV = this.deps.drewAt();
          null !== kV && kV > FV.since ? this.unshown = null : GV && !this.deps.pageHidden() && null !== this.gameFrameAt && (FV.shownMs += Math.min(Math.max(0, VV - this.gameFrameAt), 1e3), FV.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const kV = this.due;
        return null === kV || null !== this.fellBack ? null : (this.fellBack = kV, this.unshown = null, kV)
      }
      lost(VV, GV) {
        var FV, iV;
        this.lossCount++;
        const lV = !0 === this.enabled && !0 === (null === VV || void 0 === VV || null === (FV = (iV = VV).zN) || void 0 === FV ? void 0 : FV.call(iV));
        var fV;
        (this.frameHidden && this.noteKill(lV), lV) ? (this.restoredCount++, this.unshown = {
          since: null !== (fV = this.frameAt) && void 0 !== fV ? fV : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== GV && (0, kV.r)(GV) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return lV
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var VV;
        return null !== (VV = this.fellBack) && void 0 !== VV ? VV : this.heldBack
      }
    }({
      on: KV.c,
      hidden: VV => "hidden" === (0, fV.o)((0, iV.i)(), VV),
      restoresSkipped: () => (0, yV.W)(),
      adapterRestoreLost: () => (0, yV.U)(),
      drewAt: () => (0, iV.i)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, iV.e)(),
      wallNow: () => Date.now(),
      readLog: () => lV.j.getItem(IV),
      writeLog: VV => {
        lV.j.setItem(IV, VV)
      }
    })
  },
  44193: (VV, GV, FV) => {
    FV.d(GV, {
      c: () => dV,
      g: () => YV,
      j: () => jV,
      m: () => RV,
      n: () => gV
    });
    var kV = FV(3376),
      iV = FV(4589),
      lV = FV(41826),
      fV = FV(41879),
      KV = FV(41875),
      yV = FV(44195),
      IV = FV(44198);
    const dV = 396,
      XV = 1,
      MV = 2,
      LV = 3,
      jV = {
        Glb: 1,
        LifeformAtlas: 2,
        ArmourAtlas: 3,
        Cape: 4,
        GroupAtlas: 5,
        Particle: 6,
        AttachmentImage: 7,
        BlockImage: 8,
        GreyscaleArmour: 9
      },
      RV = {
        File: 0,
        Item: 1
      },
      eV = [15e3, 6e4];

    function gV(VV) {
      (0, fV.k)().catch((() => {}));
      let GV = null;
      return {
        glbUrl: VV,
        lifeformAtlasUrl: async VV => (await (0, fV.k)()).lifeformAtlasUrl(VV),
        armourAtlasUrl: async () => (await FV.e(9).then((() => FV(39539)))).armourAtlasUrl,
        capeUrl: async VV => (await (0, fV.k)()).capeUrl(VV),
        attachmentImageUrl: async VV => (await (0, fV.k)()).attachmentImageUrl(VV),
        blockImageUrl: async VV => (await (0, fV.k)()).blockImageUrl(VV),
        groupAtlasUrl: async VV => (await (0, fV.k)()).groupAtlasUrl(VV),
        particleTextureUrl: async VV => (await (0, fV.k)()).particleTextureUrl(VV),
        particleItemUrl: async VV => (GV ??= FV.e(51).then((() => FV(55304))).catch((VV => {
          throw GV = null, VV
        })), (await GV).particleItemUrl(VV))
      }
    }
    class YV {
      constructor(VV, GV) {
        var FV, kV, iV, lV, dV;
        let XV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = VV, this.onFailure = GV, this.loading = new Map, this.late = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.jj = !1;
        const MV = null !== (FV = XV.pace) && void 0 !== FV ? FV : KV.g,
          LV = null !== (kV = XV.load) && void 0 !== kV ? kV : (VV, GV, FV) => (0, IV.n)(this, VV, XV.fetchImage, GV, FV);
        this.load = (VV, GV, FV) => MV((() => LV(VV, GV, FV))), this.release = null !== (iV = XV.release) && void 0 !== iV ? iV : VV => {
          (0, IV.z)(this, VV)
        }, this.fetchFile = null !== (lV = XV.fetchFile) && void 0 !== lV ? lV : VV => (0, fV.f)(VV), this.greyscaleArmour = null !== (dV = XV.greyscaleArmour) && void 0 !== dV ? dV : yV.b, this.onLateAnswer = XV.onLateAnswer
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(VV, GV) {
        this.glbWrittenImages.set(VV, aV(GV))
      }
      glbTaken(VV, GV) {
        const FV = this.glbWrittenImages.get(VV);
        this.glbWrittenImages.delete(VV), GV && this.setGlbImages(VV, void 0 !== FV && FV.length > 0 ? FV : void 0)
      }
      setGlbImages(VV, GV) {
        var FV;
        this.glbTakenCount.set(VV, (null !== (FV = this.glbTakenCount.get(VV)) && void 0 !== FV ? FV : 0) + 1), void 0 === GV ? this.glbImages.delete(VV) : this.glbImages.set(VV, GV);
        const kV = [];
        for (const iV of [this.loading, this.late])
          for (const {
              key: GV
            }
            of iV.values()) GV.kind === jV.Glb && GV.word === VV && kV.push(GV);
        for (let iV = this.ready.length - 1; iV >= 0; iV--) {
          const {
            key: GV,
            id: FV
          } = this.ready[iV];
          GV.kind === jV.Glb && GV.word === VV && (this.ready.splice(iV, 1), null !== FV && (this.answered.delete(FV), this.release(FV)), kV.push(GV))
        }
        this.loadAgain(kV)
      }
      onEvent(VV) {
        if (this.jj) return;
        const GV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
        for (let FV = 0; FV + 8 <= VV.byteLength; FV += 8) {
          const VV = GV.getUint8(FV),
            kV = GV.getUint32(FV + 4, !0);
          if (VV === LV) {
            this.onReleased(kV);
            continue
          }
          const iV = {
            kind: GV.getUint8(FV + 1),
            index: GV.getUint8(FV + 2),
            word: kV
          };
          VV === XV ? this.want(iV) : VV === MV && (this.loading.delete(wV(iV)), this.endLate(wV(iV)))
        }
      }
      onReleased(VV) {
        const GV = this.answered.get(VV);
        if (this.answered.delete(VV), this.release(VV), void 0 !== GV) {
          for (const VV of this.answered.values())
            if (wV(VV) === wV(GV)) return;
          this.endLate(wV(GV))
        }
      }
      reload(VV, GV) {
        const FV = FV => VV.includes(FV.kind) && (void 0 === GV || GV(FV)),
          kV = new Map;
        for (const iV of this.answered.values()) FV(iV) && kV.set(wV(iV), iV);
        for (const iV of [this.loading, this.late])
          for (const [VV, {
              key: GV
            }] of iV) FV(GV) && kV.set(VV, GV);
        this.loadAgain(kV.values())
      }
      loadAgain(VV) {
        for (const GV of VV) this.loading.delete(wV(GV)), this.want(GV)
      }
      drain(VV) {
        if (null !== VV)
          for (; this.ready.length > 0;) {
            if (!VV(dV, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.jj = !0, this.loading.clear();
        for (const VV of this.late.keys()) this.endLate(VV);
        this.ready.length = 0;
        for (const VV of this.answered.keys()) this.release(VV);
        this.answered.clear()
      }
      want(VV) {
        const GV = wV(VV);
        if (this.loading.has(GV)) return;
        this.endLate(GV);
        const FV = {
          key: VV
        };
        this.loading.set(GV, FV), this.loadKey(VV).then((kV => {
          this.jj || this.loading.get(GV) !== FV ? this.release(kV.id) : (this.loading.delete(GV), this.answerLoaded(VV, kV))
        }), (kV => {
          if (this.jj || this.loading.get(GV) !== FV) return;
          this.loading.delete(GV), this.onFailure({
            key: VV,
            error: kV
          });
          const iV = tV(kV);
          this.ready.push({
            record: AV(VV, iV, null),
            key: VV,
            id: null
          }), this.tryLater(VV, iV, 0)
        }))
      }
      answerLoaded(VV, GV) {
        this.answered.set(GV.id, VV), this.ready.push({
          record: AV(VV, lV.b.Loaded, GV),
          key: VV,
          id: GV.id
        })
      }
      tryLater(VV, GV, FV) {
        if (FV >= eV.length || qV.includes(GV) || VV.kind === jV.Particle) return;
        const kV = wV(VV),
          iV = setTimeout((() => {
            this.loadKey(VV).then((GV => {
              var FV;
              this.late.get(kV) === lV ? (this.late.delete(kV), this.answerLoaded(VV, GV), null === (FV = this.onLateAnswer) || void 0 === FV || FV.call(this)) : this.release(GV.id)
            }), (GV => {
              this.late.get(kV) === lV && (this.late.delete(kV), this.tryLater(VV, tV(GV), FV + 1))
            }))
          }), eV[FV]),
          lV = {
            key: VV,
            timer: iV
          };
        this.late.set(kV, lV)
      }
      endLate(VV) {
        var GV;
        clearTimeout(null === (GV = this.late.get(VV)) || void 0 === GV ? void 0 : GV.timer), this.late.delete(VV)
      }
      async loadKey(VV) {
        switch (VV.kind) {
          case jV.Glb:
            return this.load(await this.glbImage(VV), "none");
          case jV.LifeformAtlas:
            return this.load(oV(await this.sources.lifeformAtlasUrl(VV.word), VV), "none", !0);
          case jV.ArmourAtlas:
            return this.load(oV(await this.sources.armourAtlasUrl(), VV), "none");
          case jV.Cape:
            return this.load(oV(await this.sources.capeUrl(VV.word), VV), "none");
          case jV.AttachmentImage:
            return this.load(oV(await this.sources.attachmentImageUrl(VV.word), VV), "none");
          case jV.GroupAtlas:
            return this.load(oV(await this.sources.groupAtlasUrl(VV.word), VV), "none");
          case jV.BlockImage:
            return this.load(oV(await this.sources.blockImageUrl(VV.word), VV), "none");
          case jV.Particle: {
            const GV = await (VV.index === RV.Item ? this.sources.particleItemUrl(VV.word) : this.sources.particleTextureUrl(VV.word));
            return this.load(oV(GV, VV), "flipY")
          }
          case jV.GreyscaleArmour:
            return this.greyscaleArmour.load(VV.index, VV.word);
          default:
            throw new OV(lV.b.NoUrl, `image kind ${VV.kind}`)
        }
      }
      async glbImage(VV) {
        var GV;
        let FV = this.glbImages.get(VV.word);
        if (void 0 === FV) {
          const GV = this.glbTakenCount.get(VV.word),
            kV = oV(await this.sources.glbUrl(VV.word), VV);
          try {
            FV = aV(await this.fetchFile(kV))
          } catch (iV) {
            throw new IV.g("fetch", kV, {
              cause: iV
            })
          }
          this.glbTakenCount.get(VV.word) === GV && this.glbImages.set(VV.word, FV)
        }
        const kV = null === (GV = FV) || void 0 === GV ? void 0 : GV[VV.index];
        if (!kV) throw new OV(lV.b.NoImage, `image ${VV.index} of file ${2147483647&VV.word}`);
        return kV
      }
    }

    function wV(VV) {
      let {
        kind: GV,
        index: FV,
        word: kV
      } = VV;
      return `${GV}:${FV}:${kV}`
    }

    function oV(VV, GV) {
      if (null === VV) throw new OV(lV.b.NoUrl, `no URL for image ${wV(GV)}`);
      return VV
    }
    class OV extends Error {
      constructor(VV, GV) {
        super(`${GV} is missing`), this.status = VV, this.name = "MissingImageError"
      }
    }

    function tV(VV) {
      if (VV instanceof OV) return VV.status;
      const GV = !(VV instanceof IV.g);
      if (GV && !(0, iV.g)(VV)) return lV.b.Other;
      if (!GV && "decode" === VV.stage) return lV.b.Decode;
      const FV = GV ? null : VV.cause;
      return FV instanceof kV.h ? FV.retryable ? lV.b.HttpServer : lV.b.HttpRefused : "onLine" in navigator && !navigator.onLine ? lV.b.Offline : GV ? lV.b.CX : FV instanceof kV.n ? lV.b.Stalled : lV.b.Fetch
    }
    const qV = [lV.b.HttpRefused, lV.b.NoUrl, lV.b.NoImage, lV.b.Other];

    function AV(VV, GV, FV) {
      var kV, iV, lV;
      const fV = new Uint8Array(16),
        KV = new DataView(fV.buffer);
      return KV.setUint8(0, VV.kind), KV.setUint8(1, VV.index), KV.setUint8(2, GV), KV.setUint32(4, VV.word, !0), KV.setUint32(8, null !== (kV = null === FV || void 0 === FV ? void 0 : FV.id) && void 0 !== kV ? kV : 0, !0), KV.setUint16(12, Math.min(null !== (iV = null === FV || void 0 === FV ? void 0 : FV.width) && void 0 !== iV ? iV : 0, 65535), !0), KV.setUint16(14, Math.min(null !== (lV = null === FV || void 0 === FV ? void 0 : FV.height) && void 0 !== lV ? lV : 0, 65535), !0), fV
    }
    const TV = 1179937895,
      cV = 1313821514,
      pV = 5130562;

    function aV(VV) {
      var GV;
      const FV = new DataView(VV.buffer, VV.byteOffset, VV.byteLength);
      if (VV.byteLength < 20 || FV.getUint32(0, !0) !== TV || FV.getUint32(16, !0) !== cV) return [];
      let kV, iV = 20 + FV.getUint32(12, !0);
      try {
        kV = JSON.parse((new TextDecoder).decode(VV.subarray(20, iV)))
      } catch {
        return []
      }
      for (; iV + 8 <= VV.byteLength && FV.getUint32(iV + 4, !0) !== pV;) iV += 8 + FV.getUint32(iV, !0);
      const lV = null !== (GV = kV.images) && void 0 !== GV ? GV : [];
      if (0 === lV.length || iV + 8 > VV.byteLength) return lV.map((() => null));
      const fV = VV.subarray(iV + 8, Math.min(VV.byteLength, iV + 8 + FV.getUint32(iV, !0)));
      return lV.map((VV => {
        var GV, FV, iV;
        const lV = void 0 === VV.bufferView || null === (GV = kV.bufferViews) || void 0 === GV ? void 0 : GV[VV.bufferView];
        if (!lV || 0 !== (null !== (FV = lV.buffer) && void 0 !== FV ? FV : 0) || void 0 === lV.byteLength) return null;
        const KV = null !== (iV = lV.byteOffset) && void 0 !== iV ? iV : 0,
          yV = KV + lV.byteLength;
        return yV <= fV.byteLength ? fV.slice(KV, yV) : null
      }))
    }
  },
  44239: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => dV,
      g: () => lV,
      h: () => XV,
      i: () => fV
    });
    var kV = FV(44193),
      iV = FV(41879);
    const lV = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(VV) {
        this.change((() => {
          this.page = VV
        }))
      }
      setSessionFiles(VV) {
        const GV = void 0 !== this.session && void 0 === VV;
        if (this.change((() => {
            this.session = VV
          })), GV)
          for (const FV of [...this.pageListeners]) FV()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(VV) {
        return this.pageListeners.add(VV), () => {
          this.pageListeners.delete(VV)
        }
      }
      setFollower(VV) {
        this.follower = VV, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const VV of [...this.wantedListeners]) VV();
        this.startFollower()
      }
      onWanted(VV) {
        return this.wantedListeners.add(VV), () => {
          this.wantedListeners.delete(VV)
        }
      }
      onChange(VV) {
        return this.listeners.add(VV), () => {
          this.listeners.delete(VV)
        }
      }
      startFollower() {
        const VV = this.follower;
        this.isWanted && null !== VV && (this.follower = null, VV((() => {
          this.follower = VV
        })))
      }
      change(VV) {
        const GV = this.current;
        if (VV(), this.current !== GV)
          for (const FV of this.listeners) FV()
      }
    };

    function fV(VV, GV) {
      return {
        ...VV,
        armourAtlasUrl: () => {
          var FV, kV;
          return null !== (FV = null === (kV = GV()) || void 0 === kV ? void 0 : kV.armourAtlasUrl()) && void 0 !== FV ? FV : VV.armourAtlasUrl()
        },
        lifeformAtlasUrl: FV => yV(GV(), (VV => VV.LIFEFORM_ATLAS_PATHS[FV]), (() => VV.lifeformAtlasUrl(FV))),
        groupAtlasUrl: FV => yV(GV(), (VV => VV.GROUP_ATLAS_PATHS[FV]), (() => VV.groupAtlasUrl(FV))),
        particleItemUrl: kV => IV(GV(), (async () => {
          const VV = await FV.e(51).then((() => FV(55304))).catch((() => null));
          return (null === VV || void 0 === VV ? void 0 : VV.particleItemSprite(kV)) || null
        }), (() => VV.particleItemUrl(kV))),
        blockImageUrl: FV => IV(GV(), (async () => {
          var VV, GV;
          return null !== (VV = null === (GV = await KV()) || void 0 === GV ? void 0 : GV.blockImageName(FV)) && void 0 !== VV ? VV : null
        }), (() => VV.blockImageUrl(FV)))
      }
    }

    function KV() {
      return (0, iV.k)().catch((() => null))
    }

    function yV(VV, GV, FV) {
      return IV(VV, (async () => {
        var VV;
        const FV = await KV(),
          kV = null === FV ? null : GV(FV),
          iV = null !== (VV = null === kV || void 0 === kV ? void 0 : kV.slice(kV.lastIndexOf("/") + 1)) && void 0 !== VV ? VV : null;
        return "Player_Atlas" === iV ? null : iV
      }), FV)
    }
    async function IV(VV, GV, FV) {
      if (null !== VV) {
        const FV = await GV(),
          kV = null === FV ? null : VV.textureUrl(FV);
        if (null !== kV) return kV
      }
      return FV()
    }
    const dV = 0;

    function XV(VV) {
      const GV = [kV.j.ArmourAtlas, kV.j.LifeformAtlas, kV.j.GroupAtlas, kV.j.BlockImage, kV.j.Particle];
      VV.reload(GV, (VV => {
        switch (VV.kind) {
          case kV.j.Particle:
            return VV.index === kV.m.Item;
          case kV.j.LifeformAtlas:
            return VV.word !== dV;
          default:
            return !0
        }
      }))
    }
  },
  44131: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => kV,
      i: () => KV,
      l: () => iV,
      m: () => lV
    });
    const kV = 1e3;

    function iV() {
      yV((() => {
        window.location.reload()
      }))
    }

    function lV() {
      return new Promise((() => {}))
    }

    function fV(VV) {
      yV((() => {
        window.location.replace(VV(window.location.href))
      }))
    }

    function KV(VV) {
      Promise.resolve().then((() => FV(130))).then((GV => {
        let {
          currentUrl: FV
        } = GV;
        fV((() => FV.mergeSearchParamsInto(VV)))
      }), (() => {
        fV((() => VV))
      }))
    }

    function yV(VV) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => FV(2423))).then((GV => {
        let {
          prepareForUnloadWithoutConfirmation: FV
        } = GV;
        try {
          FV()
        } catch (kV) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", kV), window.onbeforeunload = null
        }
        VV()
      }), (() => {
        window.onbeforeunload = null, VV()
      })) : VV()
    }
  },
  41492: (VV, GV, FV) => {
    FV.d(GV, {
      D: () => cV,
      E: () => pV,
      H: () => tV,
      I: () => AV,
      c: () => DV,
      f: () => wV,
      h: () => mV,
      l: () => TV,
      p: () => OV,
      s: () => qV,
      v: () => oV,
      z: () => CV
    });
    var kV = FV(7209);
    const iV = 30,
      lV = 4,
      fV = 10,
      KV = 5,
      yV = 3;
    let IV = 0,
      dV = [],
      XV = !1,
      MV = !1,
      LV = null,
      jV = !1,
      RV = Number.NEGATIVE_INFINITY,
      eV = [],
      gV = [],
      YV = [];

    function wV() {
      0 === IV && (XV = !1, MV = !1, LV = null, jV = !1), IV++;
      let VV = !1;
      return () => {
        VV || (VV = !0, IV--)
      }
    }

    function oV() {
      var VV;
      let GV = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : iV,
        FV = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      IV + dV.length === 0 && (XV = !1);
      const kV = {
        fps: GV,
        costAware: null !== (VV = FV.costAware) && void 0 !== VV && VV
      };
      return kV.costAware && !dV.some(aV) && (gV = []), dV.push(kV), () => {
        const VV = dV.indexOf(kV);
        VV >= 0 && dV.splice(VV, 1)
      }
    }

    function OV(VV) {
      VV && !MV && (MV = !0, LV = performance.now())
    }

    function tV() {
      return LV
    }

    function qV(VV) {
      jV = VV
    }

    function AV() {
      return jV
    }

    function TV(VV) {
      XV = VV
    }

    function cV() {
      return IV > 0
    }

    function pV(VV) {
      if ((0, kV.b)(VV), IV + dV.length > 0) {
        const GV = BV() ? gV.length < yV ? 0 : Math.min(...gV) : 0;
        if (XV || VV - RV < function(VV, GV) {
            return Math.max(1e3 / VV, fV * GV)
          }(Math.min(IV > 0 ? iV : 1 / 0, ...dV.map((VV => VV.fps))), GV) - lV) return !1
      }
      return RV = VV, !0
    }

    function aV(VV) {
      return VV.costAware
    }

    function BV() {
      return 0 === IV && dV.length > 0 && dV.every(aV)
    }

    function mV() {
      const VV = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return YV.push(VV), () => (YV = YV.filter((GV => GV !== VV)), VV)
    }

    function DV(VV) {
      return eV.push(VV), () => {
        eV = eV.filter((GV => GV !== VV))
      }
    }

    function CV(VV) {
      BV() && (gV.push(VV), gV.length > KV && gV.shift());
      for (const kV of YV) kV.draws++, kV.costMs += VV, kV.maxMs = Math.max(kV.maxMs, VV);
      if (0 === eV.length) return;
      const GV = eV;
      eV = [];
      for (const kV of GV) try {
        kV()
      } catch (FV) {
        console.warn("[bloxd-previews] an after-draw callback threw", FV)
      }
    }
  },
  44247: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => lV
    });
    var kV = FV(44253),
      iV = FV(44239);
    const lV = new class {
      constructor(VV) {
        this.pack = VV, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, VV.onWanted((() => {
          this.release()
        }))
      }
      setGame(VV) {
        if (void 0 === VV && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const GV = this.inGame();
        if (this.game = VV, this.update(), this.inGame() !== GV)
          for (const FV of this.gameListeners) FV()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(VV) {
        return this.gameListeners.add(VV), () => {
          this.gameListeners.delete(VV)
        }
      }
      unwantedLeave(VV) {
        VV && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(VV) {
        null !== VV && VV === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const VV = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, VV && this.setGame(void 0)
      }
      setSettled(VV) {
        this.settle = VV, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, kV.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(iV.g)
  },
  44231: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44210: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44215: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44208: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44222: VV => {
    VV.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);