export const id = 306;
export const ids = [306];
export const modules = {
  44368: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => ZF,
      f: () => UF
    });
    var EF = yF(3029),
      VF = yF(713);

    function UF(FF, LF) {
      return null !== FF.gameSource && (0, EF.k)(LF, FF.gameSource)
    }

    function ZF(FF, LF) {
      if (null === FF.gameSource || "" === FF.gameSource || null === LF) return !0;
      const yF = (0, VF.e)(LF) ? (0, VF.k)(LF) : null;
      return null !== yF && UF(FF, yF)
    }
  },
  44304: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => pF
    });
    var EF = yF(691),
      VF = yF(44311),
      UF = yF(41990);
    async function ZF(FF) {
      const LF = await (0, VF.l)({
        Helmet: yF(44325),
        Chestplate: yF(44328),
        Gauntlets: yF(44337),
        Leggings: yF(44343),
        Boots: yF(44346)
      } [EF.b[FF]]);
      try {
        return (0, UF.q)(LF)
      } finally {
        LF.close()
      }
    }
    const pF = new class {
      constructor() {
        let FF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : ZF,
          LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : VF.s;
        this.decode = FF, this.register = LF, this.decoded = new Map
      }
      warm() {
        for (let FF = 0; FF < EF.b.length; FF++) this.part(FF).catch((LF => {
          console.warn(`The grayscale armour ${EF.b[FF]} image didn't decode ahead of use`, LF)
        }))
      }
      async load(FF, LF) {
        const {
          width: yF,
          height: UF,
          pixels: ZF
        } = await this.part(FF), pF = function(FF, LF) {
          const yF = new Uint8ClampedArray(FF.length);
          for (let EF = 0; EF < FF.length; EF += 4) yF[EF] = Math.round(FF[EF] * LF[0] / 255), yF[EF + 1] = Math.round(FF[EF + 1] * LF[1] / 255), yF[EF + 2] = Math.round(FF[EF + 2] * LF[2] / 255), yF[EF + 3] = FF[EF + 3];
          return yF
        }(ZF, function(FF) {
          return [FF >>> 16 & 255, FF >>> 8 & 255, 255 & FF]
        }(LF)), uF = `grayscale armour ${EF.b[FF]}`, HF = () => createImageBitmap(new ImageData(pF, yF, UF), {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none"
        });
        let NF;
        try {
          NF = await HF()
        } catch (rF) {
          throw new VF.g("decode", uF, {
            cause: rF
          })
        }
        return {
          id: this.register(NF, new Uint8Array(pF.buffer), HF, uF),
          width: yF,
          height: UF
        }
      }
      part(FF) {
        const LF = this.decoded.get(FF);
        if (void 0 !== LF) return LF;
        const yF = this.decode(FF).catch((LF => {
          throw this.decoded.delete(FF), LF instanceof VF.g ? LF : new VF.g("decode", `grayscale armour ${EF.b[FF]}`, {
            cause: LF
          })
        }));
        return this.decoded.set(FF, yF), yF
      }
    }
  },
  44226: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => AF
    });
    var EF = yF(6838),
      VF = yF(967),
      UF = yF(36),
      ZF = yF(965),
      pF = yF(5914),
      uF = yF(5927),
      HF = yF(41740);
    const NF = "webGpuHiddenKills";

    function rF(FF, LF) {
      const yF = FF;
      return {
        lastKillAt: "number" === typeof(null === yF || void 0 === yF ? void 0 : yF.lastKillAt) && Number.isFinite(yF.lastKillAt) && yF.lastKillAt <= LF ? yF.lastKillAt : null,
        restoresAt: Array.isArray(null === yF || void 0 === yF ? void 0 : yF.restoresAt) ? yF.restoresAt.filter((FF => "number" === typeof FF && FF > LF - 864e5 && FF <= LF)) : []
      }
    }
    const AF = new class {
      constructor(FF) {
        this.deps = FF, this.arm = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(FF, LF) {
        let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          EF = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        void 0 === this.arm && (this.arm = this.deps.on());
        let VF = null;
        "game" === yF && (VF = this.watch(LF, EF), this.gameFrameAt = LF), this.frameAt = LF;
        const UF = this.mark(LF, yF),
          {
            M_: ZF
          } = FF;
        return null === ZF || void 0 === ZF || ZF(UF), VF
      }
      mark(FF, LF) {
        if (this.heldBack = null, this.frameHidden = !1, "ios26" === this.arm) return this.restoredCount < 3 && !1 === this.deps.restoresSkipped() && this.deps.hidden(FF);
        if ("android_dm4" !== this.arm || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(FF) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== LF || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const yF = this.deps.wallNow(),
          EF = this.readLog(yF);
        return this.restoredCount >= 3 ? this.heldBack = "max" : EF.restoresAt.length >= 3 ? this.heldBack = "day" : null !== EF.lastKillAt && yF - EF.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(FF) {
        return (null === this.log || Math.abs(FF - this.log.readAt) >= 1e3) && (this.log = {
          log: rF(this.deps.readLog(), FF),
          readAt: FF
        }), this.log.log
      }
      noteKill(FF) {
        const LF = this.deps.wallNow(),
          {
            restoresAt: yF
          } = rF(this.deps.readLog(), LF),
          EF = {
            lastKillAt: LF,
            restoresAt: FF ? [...yF, LF] : yF
          };
        this.log = {
          log: EF,
          readAt: LF
        }, this.deps.writeLog(EF)
      }
      watch(FF, LF) {
        const {
          unshown: yF
        } = this;
        if (null !== yF && null === this.due) {
          const EF = this.deps.drewAt();
          null !== EF && EF > yF.since ? this.unshown = null : LF && !this.deps.pageHidden() && null !== this.gameFrameAt && (yF.shownMs += Math.min(Math.max(0, FF - this.gameFrameAt), 1e3), yF.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const EF = this.due;
        return null === EF || null !== this.fellBack ? null : (this.fellBack = EF, this.unshown = null, EF)
      }
      lost(FF, LF) {
        var yF, VF;
        this.lossCount++;
        const UF = void 0 !== this.arm && null !== this.arm && !0 === (null === FF || void 0 === FF || null === (yF = (VF = FF).h_) || void 0 === yF ? void 0 : yF.call(VF));
        var ZF;
        ("android_dm4" === this.arm && this.frameHidden && this.noteKill(UF), UF) ? (this.restoredCount++, "android_dm4" === this.arm && (this.unshown = {
          since: null !== (ZF = this.frameAt) && void 0 !== ZF ? ZF : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== LF && (0, EF.t)(LF) || (this.due ??= "not_process"))) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return UF
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var FF;
        return null !== (FF = this.fellBack) && void 0 !== FF ? FF : this.heldBack
      }
    }({
      on: function() {
        return (0, pF.c)() ? "ios26" : (0, uF.c)() ? "android_dm4" : null
      },
      hidden: FF => "hidden" === (0, ZF.m)((0, VF.g)(), FF),
      restoresSkipped: () => (0, HF.Y)(),
      adapterRestoreLost: () => (0, HF.X)(),
      drewAt: () => (0, VF.g)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, VF.f)(),
      wallNow: () => Date.now(),
      readLog: () => UF.g.getItem(NF),
      writeLog: FF => {
        UF.g.setItem(NF, FF)
      }
    })
  },
  44296: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => pF,
      e: () => bF,
      h: () => rF,
      l: () => AF,
      m: () => eF
    });
    var EF = yF(41974),
      VF = yF(41970),
      UF = yF(44304),
      ZF = yF(44311);
    const pF = 396,
      uF = 1,
      HF = 2,
      NF = 3,
      rF = {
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
      AF = {
        File: 0,
        Item: 1
      },
      CF = 0,
      JF = 1,
      GF = 2;

    function eF(FF) {
      const LF = (0, EF.m)();
      LF.catch((() => {}));
      let VF = null;
      return {
        glbUrl: FF,
        lifeformAtlasUrl: async FF => (await LF).lifeformAtlasUrl(FF),
        armourAtlasUrl: async () => (await yF.e(9).then((() => yF(39554)))).armourAtlasUrl,
        capeUrl: async FF => (await LF).capeUrl(FF),
        attachmentImageUrl: async FF => (await LF).attachmentImageUrl(FF),
        blockImageUrl: async FF => (await LF).blockImageUrl(FF),
        groupAtlasUrl: async FF => (await LF).groupAtlasUrl(FF),
        particleTextureUrl: async FF => (await LF).particleTextureUrl(FF),
        particleItemUrl: async FF => (VF ??= yF.e(51).then((() => yF(55449))).catch((FF => {
          throw VF = null, FF
        })), (await VF).particleItemUrl(FF))
      }
    }
    class bF {
      constructor(FF, LF) {
        var yF, pF, uF, HF, NF;
        let rF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = FF, this.onFailure = LF, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.yJ = !1;
        const AF = null !== (yF = rF.pace) && void 0 !== yF ? yF : VF.g,
          CF = null !== (pF = rF.load) && void 0 !== pF ? pF : (FF, LF, yF) => (0, ZF.p)(this, FF, rF.fetchImage, LF, yF);
        this.load = (FF, LF, yF) => AF((() => CF(FF, LF, yF))), this.release = null !== (uF = rF.release) && void 0 !== uF ? uF : FF => {
          (0, ZF.x)(this, FF)
        }, this.fetchFile = null !== (HF = rF.fetchFile) && void 0 !== HF ? HF : FF => (0, EF.h)(FF), this.greyscaleArmour = null !== (NF = rF.greyscaleArmour) && void 0 !== NF ? NF : UF.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(FF, LF) {
        this.glbWrittenImages.set(FF, qF(LF))
      }
      glbTaken(FF, LF) {
        const yF = this.glbWrittenImages.get(FF);
        this.glbWrittenImages.delete(FF), LF && this.setGlbImages(FF, void 0 !== yF && yF.length > 0 ? yF : void 0)
      }
      setGlbImages(FF, LF) {
        var yF;
        this.glbTakenCount.set(FF, (null !== (yF = this.glbTakenCount.get(FF)) && void 0 !== yF ? yF : 0) + 1), void 0 === LF ? this.glbImages.delete(FF) : this.glbImages.set(FF, LF);
        const EF = [];
        for (const {
            key: VF
          }
          of this.loading.values()) VF.kind === rF.Glb && VF.word === FF && EF.push(VF);
        for (let VF = this.ready.length - 1; VF >= 0; VF--) {
          const {
            key: LF,
            id: yF
          } = this.ready[VF];
          LF.kind === rF.Glb && LF.word === FF && (this.ready.splice(VF, 1), null !== yF && (this.answered.delete(yF), this.release(yF)), EF.push(LF))
        }
        this.loadAgain(EF)
      }
      onEvent(FF) {
        if (this.yJ) return;
        const LF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
        for (let yF = 0; yF + 8 <= FF.byteLength; yF += 8) {
          const FF = LF.getUint8(yF),
            EF = LF.getUint32(yF + 4, !0);
          if (FF === NF) {
            this.answered.delete(EF), this.release(EF);
            continue
          }
          const VF = {
            kind: LF.getUint8(yF + 1),
            index: LF.getUint8(yF + 2),
            word: EF
          };
          FF === uF ? this.want(VF) : FF === HF && this.loading.delete(vF(VF))
        }
      }
      reload(FF, LF) {
        const yF = yF => FF.includes(yF.kind) && (void 0 === LF || LF(yF)),
          EF = new Map;
        for (const VF of this.answered.values()) yF(VF) && EF.set(vF(VF), VF);
        for (const [VF, {
            key: UF
          }] of this.loading) yF(UF) && EF.set(VF, UF);
        this.loadAgain(EF.values())
      }
      loadAgain(FF) {
        for (const LF of FF) this.loading.delete(vF(LF)), this.want(LF)
      }
      drain(FF) {
        if (null !== FF)
          for (; this.ready.length > 0;) {
            if (!FF(pF, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.yJ = !0, this.loading.clear(), this.ready.length = 0;
        for (const FF of this.answered.keys()) this.release(FF);
        this.answered.clear()
      }
      want(FF) {
        const LF = vF(FF);
        if (this.loading.has(LF)) return;
        const yF = {
          key: FF
        };
        this.loading.set(LF, yF), this.loadKey(FF).then((EF => {
          this.yJ || this.loading.get(LF) !== yF ? this.release(EF.id) : (this.loading.delete(LF), this.answered.set(EF.id, FF), this.ready.push({
            record: MF(FF, CF, EF),
            key: FF,
            id: EF.id
          }))
        }), (EF => {
          if (this.yJ || this.loading.get(LF) !== yF) return;
          this.loading.delete(LF), this.onFailure({
            key: FF,
            error: EF
          });
          const VF = EF instanceof ZF.g && "decode" === EF.stage ? JF : GF;
          this.ready.push({
            record: MF(FF, VF, null),
            key: FF,
            id: null
          })
        }))
      }
      async loadKey(FF) {
        switch (FF.kind) {
          case rF.Glb:
            return this.load(await this.glbImage(FF), "none");
          case rF.LifeformAtlas:
            return this.load(QF(await this.sources.lifeformAtlasUrl(FF.word), FF), "none", !0);
          case rF.ArmourAtlas:
            return this.load(QF(await this.sources.armourAtlasUrl(), FF), "none");
          case rF.Cape:
            return this.load(QF(await this.sources.capeUrl(FF.word), FF), "none");
          case rF.AttachmentImage:
            return this.load(QF(await this.sources.attachmentImageUrl(FF.word), FF), "none");
          case rF.GroupAtlas:
            return this.load(QF(await this.sources.groupAtlasUrl(FF.word), FF), "none");
          case rF.BlockImage:
            return this.load(QF(await this.sources.blockImageUrl(FF.word), FF), "none");
          case rF.Particle: {
            const LF = await (FF.index === AF.Item ? this.sources.particleItemUrl(FF.word) : this.sources.particleTextureUrl(FF.word));
            return this.load(QF(LF, FF), "flipY")
          }
          case rF.GreyscaleArmour:
            return this.greyscaleArmour.load(FF.index, FF.word);
          default:
            throw new ZF.g("fetch", `image kind ${FF.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(FF) {
        var LF;
        let yF = this.glbImages.get(FF.word);
        if (void 0 === yF) {
          const LF = this.glbTakenCount.get(FF.word),
            EF = QF(await this.sources.glbUrl(FF.word), FF);
          try {
            yF = qF(await this.fetchFile(EF))
          } catch (VF) {
            throw new ZF.g("fetch", EF, {
              cause: VF
            })
          }
          this.glbTakenCount.get(FF.word) === LF && this.glbImages.set(FF.word, yF)
        }
        const EF = null === (LF = yF) || void 0 === LF ? void 0 : LF[FF.index];
        if (!EF) throw new ZF.g("decode", `image ${FF.index} of file ${2147483647&FF.word}`, {
          cause: null
        });
        return EF
      }
    }

    function vF(FF) {
      let {
        kind: LF,
        index: yF,
        word: EF
      } = FF;
      return `${LF}:${yF}:${EF}`
    }

    function QF(FF, LF) {
      if (null === FF) throw new ZF.g("fetch", `no URL for image ${vF(LF)}`, {
        cause: null
      });
      return FF
    }

    function MF(FF, LF, yF) {
      var EF, VF, UF;
      const ZF = new Uint8Array(16),
        pF = new DataView(ZF.buffer);
      return pF.setUint8(0, FF.kind), pF.setUint8(1, FF.index), pF.setUint8(2, LF), pF.setUint32(4, FF.word, !0), pF.setUint32(8, null !== (EF = null === yF || void 0 === yF ? void 0 : yF.id) && void 0 !== EF ? EF : 0, !0), pF.setUint16(12, Math.min(null !== (VF = null === yF || void 0 === yF ? void 0 : yF.width) && void 0 !== VF ? VF : 0, 65535), !0), pF.setUint16(14, Math.min(null !== (UF = null === yF || void 0 === yF ? void 0 : yF.height) && void 0 !== UF ? UF : 0, 65535), !0), ZF
    }
    const wF = 1179937895,
      aF = 1313821514,
      RF = 5130562;

    function qF(FF) {
      var LF;
      const yF = new DataView(FF.buffer, FF.byteOffset, FF.byteLength);
      if (FF.byteLength < 20 || yF.getUint32(0, !0) !== wF || yF.getUint32(16, !0) !== aF) return [];
      let EF, VF = 20 + yF.getUint32(12, !0);
      try {
        EF = JSON.parse((new TextDecoder).decode(FF.subarray(20, VF)))
      } catch {
        return []
      }
      for (; VF + 8 <= FF.byteLength && yF.getUint32(VF + 4, !0) !== RF;) VF += 8 + yF.getUint32(VF, !0);
      const UF = null !== (LF = EF.images) && void 0 !== LF ? LF : [];
      if (0 === UF.length || VF + 8 > FF.byteLength) return UF.map((() => null));
      const ZF = FF.subarray(VF + 8, Math.min(FF.byteLength, VF + 8 + yF.getUint32(VF, !0)));
      return UF.map((FF => {
        var LF, yF, VF;
        const UF = void 0 === FF.bufferView || null === (LF = EF.bufferViews) || void 0 === LF ? void 0 : LF[FF.bufferView];
        if (!UF || 0 !== (null !== (yF = UF.buffer) && void 0 !== yF ? yF : 0) || void 0 === UF.byteLength) return null;
        const pF = null !== (VF = UF.byteOffset) && void 0 !== VF ? VF : 0,
          uF = pF + UF.byteLength;
        return uF <= ZF.byteLength ? ZF.slice(pF, uF) : null
      }))
    }
  },
  44354: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => NF,
      f: () => UF,
      g: () => rF,
      j: () => ZF
    });
    var EF = yF(44296),
      VF = yF(41974);
    const UF = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(FF) {
        this.change((() => {
          this.page = FF
        }))
      }
      setSessionFiles(FF) {
        const LF = void 0 !== this.session && void 0 === FF;
        if (this.change((() => {
            this.session = FF
          })), LF)
          for (const yF of [...this.pageListeners]) yF()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(FF) {
        return this.pageListeners.add(FF), () => {
          this.pageListeners.delete(FF)
        }
      }
      setFollower(FF) {
        this.follower = FF, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const FF of [...this.wantedListeners]) FF();
        this.startFollower()
      }
      onWanted(FF) {
        return this.wantedListeners.add(FF), () => {
          this.wantedListeners.delete(FF)
        }
      }
      onChange(FF) {
        return this.listeners.add(FF), () => {
          this.listeners.delete(FF)
        }
      }
      startFollower() {
        const FF = this.follower;
        this.isWanted && null !== FF && (this.follower = null, FF((() => {
          this.follower = FF
        })))
      }
      change(FF) {
        const LF = this.current;
        if (FF(), this.current !== LF)
          for (const yF of this.listeners) yF()
      }
    };

    function ZF(FF, LF) {
      return {
        ...FF,
        armourAtlasUrl: () => {
          var yF, EF;
          return null !== (yF = null === (EF = LF()) || void 0 === EF ? void 0 : EF.armourAtlasUrl()) && void 0 !== yF ? yF : FF.armourAtlasUrl()
        },
        lifeformAtlasUrl: yF => uF(LF(), (FF => FF.LIFEFORM_ATLAS_PATHS[yF]), (() => FF.lifeformAtlasUrl(yF))),
        groupAtlasUrl: yF => uF(LF(), (FF => FF.GROUP_ATLAS_PATHS[yF]), (() => FF.groupAtlasUrl(yF))),
        particleItemUrl: EF => HF(LF(), (async () => {
          const FF = await yF.e(51).then((() => yF(55449))).catch((() => null));
          return (null === FF || void 0 === FF ? void 0 : FF.particleItemSprite(EF)) || null
        }), (() => FF.particleItemUrl(EF))),
        blockImageUrl: yF => HF(LF(), (async () => {
          var FF, LF;
          return null !== (FF = null === (LF = await pF()) || void 0 === LF ? void 0 : LF.blockImageName(yF)) && void 0 !== FF ? FF : null
        }), (() => FF.blockImageUrl(yF)))
      }
    }

    function pF() {
      return (0, VF.m)().catch((() => null))
    }

    function uF(FF, LF, yF) {
      return HF(FF, (async () => {
        var FF;
        const yF = await pF(),
          EF = null === yF ? null : LF(yF),
          VF = null !== (FF = null === EF || void 0 === EF ? void 0 : EF.slice(EF.lastIndexOf("/") + 1)) && void 0 !== FF ? FF : null;
        return "Player_Atlas" === VF ? null : VF
      }), yF)
    }
    async function HF(FF, LF, yF) {
      if (null !== FF) {
        const yF = await LF(),
          EF = null === yF ? null : FF.textureUrl(yF);
        if (null !== EF) return EF
      }
      return yF()
    }
    const NF = 0;

    function rF(FF) {
      const LF = [EF.h.ArmourAtlas, EF.h.LifeformAtlas, EF.h.GroupAtlas, EF.h.BlockImage, EF.h.Particle];
      FF.reload(LF, (FF => {
        switch (FF.kind) {
          case EF.h.Particle:
            return FF.index === EF.l.Item;
          case EF.h.LifeformAtlas:
            return FF.word !== NF;
          default:
            return !0
        }
      }))
    }
  },
  44221: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => EF,
      g: () => pF,
      i: () => VF,
      l: () => UF
    });
    const EF = 1e3;

    function VF() {
      uF((() => {
        window.location.reload()
      }))
    }

    function UF() {
      return new Promise((() => {}))
    }

    function ZF(FF) {
      uF((() => {
        window.location.replace(FF(window.location.href))
      }))
    }

    function pF(FF) {
      Promise.resolve().then((() => yF(113))).then((LF => {
        let {
          currentUrl: yF
        } = LF;
        ZF((() => yF.mergeSearchParamsInto(FF)))
      }), (() => {
        ZF((() => FF))
      }))
    }

    function uF(FF) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => yF(2378))).then((LF => {
        let {
          prepareForUnloadWithoutConfirmation: yF
        } = LF;
        try {
          yF()
        } catch (EF) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", EF), window.onbeforeunload = null
        }
        FF()
      }), (() => {
        window.onbeforeunload = null, FF()
      })) : FF()
    }
  },
  41591: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => nF,
      e: () => QF,
      f: () => PF,
      g: () => gF,
      i: () => wF,
      j: () => RF,
      k: () => MF,
      n: () => IF,
      r: () => fF,
      u: () => tF,
      x: () => aF,
      z: () => qF
    });
    var EF = yF(7153);
    const VF = 30,
      UF = 4,
      ZF = 10,
      pF = 5,
      uF = 3;
    let HF = 0,
      NF = [],
      rF = !1,
      AF = !1,
      CF = null,
      JF = !1,
      GF = Number.NEGATIVE_INFINITY,
      eF = [],
      bF = [],
      vF = [];

    function QF() {
      0 === HF && (rF = !1, AF = !1, CF = null, JF = !1), HF++;
      let FF = !1;
      return () => {
        FF || (FF = !0, HF--)
      }
    }

    function MF() {
      var FF;
      let LF = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : VF,
        yF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      HF + NF.length === 0 && (rF = !1);
      const EF = {
        fps: LF,
        costAware: null !== (FF = yF.costAware) && void 0 !== FF && FF
      };
      return EF.costAware && !NF.some(XF) && (bF = []), NF.push(EF), () => {
        const FF = NF.indexOf(EF);
        FF >= 0 && NF.splice(FF, 1)
      }
    }

    function wF(FF) {
      FF && !AF && (AF = !0, CF = performance.now())
    }

    function aF() {
      return CF
    }

    function RF(FF) {
      JF = FF
    }

    function qF() {
      return JF
    }

    function gF(FF) {
      rF = FF
    }

    function fF() {
      return HF > 0
    }

    function tF(FF) {
      if ((0, EF.c)(FF), HF + NF.length > 0) {
        const LF = kF() ? bF.length < uF ? 0 : Math.min(...bF) : 0;
        if (rF || FF - GF < function(FF, LF) {
            return Math.max(1e3 / FF, ZF * LF)
          }(Math.min(HF > 0 ? VF : 1 / 0, ...NF.map((FF => FF.fps))), LF) - UF) return !1
      }
      return GF = FF, !0
    }

    function XF(FF) {
      return FF.costAware
    }

    function kF() {
      return 0 === HF && NF.length > 0 && NF.every(XF)
    }

    function PF() {
      const FF = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return vF.push(FF), () => (vF = vF.filter((LF => LF !== FF)), FF)
    }

    function nF(FF) {
      return eF.push(FF), () => {
        eF = eF.filter((LF => LF !== FF))
      }
    }

    function IF(FF) {
      kF() && (bF.push(FF), bF.length > pF && bF.shift());
      for (const EF of vF) EF.draws++, EF.costMs += FF, EF.maxMs = Math.max(EF.maxMs, FF);
      if (0 === eF.length) return;
      const LF = eF;
      eF = [];
      for (const EF of LF) try {
        EF()
      } catch (yF) {
        console.warn("[bloxd-previews] an after-draw callback threw", yF)
      }
    }
  },
  44361: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => UF
    });
    var EF = yF(44368),
      VF = yF(44354);
    const UF = new class {
      constructor(FF) {
        this.pack = FF, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, FF.onWanted((() => {
          this.release()
        }))
      }
      setGame(FF) {
        if (void 0 === FF && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const LF = this.inGame();
        if (this.game = FF, this.update(), this.inGame() !== LF)
          for (const yF of this.gameListeners) yF()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(FF) {
        return this.gameListeners.add(FF), () => {
          this.gameListeners.delete(FF)
        }
      }
      unwantedLeave(FF) {
        FF && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(FF) {
        null !== FF && FF === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const FF = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, FF && this.setGame(void 0)
      }
      setSettled(FF) {
        this.settle = FF, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, EF.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(VF.f)
  },
  44346: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44328: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44337: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44325: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44343: FF => {
    FF.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);