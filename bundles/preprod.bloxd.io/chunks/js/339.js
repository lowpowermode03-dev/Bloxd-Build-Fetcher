export const id = 339;
export const ids = [339];
export const modules = {
  43848: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      f: () => pE
    });
    var uE = XE(3007),
      OE = XE(769);

    function pE(EE, mE) {
      return null !== EE.gameSource && (0, uE.o)(mE, EE.gameSource)
    }

    function lE(EE, mE) {
      if (null === EE.gameSource || "" === EE.gameSource || null === mE) return !0;
      const XE = (0, OE.k)(mE) ? (0, OE.u)(mE) : null;
      return null !== XE && pE(EE, XE)
    }
  },
  43791: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => UE
    });
    var uE = XE(743),
      OE = XE(43797),
      pE = XE(41487);
    async function lE(EE) {
      const mE = await (0, OE.i)({
        Helmet: XE(43806),
        Chestplate: XE(43811),
        Gauntlets: XE(43816),
        Leggings: XE(43821),
        Boots: XE(43828)
      } [uE.e[EE]]);
      try {
        return (0, pE.r)(mE)
      } finally {
        mE.close()
      }
    }
    const UE = new class {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : lE,
          mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : OE.n;
        this.decode = EE, this.register = mE, this.decoded = new Map
      }
      warm() {
        for (let EE = 0; EE < uE.e.length; EE++) this.part(EE).catch((mE => {
          console.warn(`The grayscale armour ${uE.e[EE]} image didn't decode ahead of use`, mE)
        }))
      }
      async load(EE, mE) {
        const {
          width: XE,
          height: pE,
          pixels: lE
        } = await this.part(EE), UE = new ImageData(function(EE, mE) {
          const XE = new Uint8ClampedArray(EE.length);
          for (let uE = 0; uE < EE.length; uE += 4) XE[uE] = Math.round(EE[uE] * mE[0] / 255), XE[uE + 1] = Math.round(EE[uE + 1] * mE[1] / 255), XE[uE + 2] = Math.round(EE[uE + 2] * mE[2] / 255), XE[uE + 3] = EE[uE + 3];
          return XE
        }(lE, function(EE) {
          return [EE >>> 16 & 255, EE >>> 8 & 255, 255 & EE]
        }(mE)), XE, pE);
        let DE;
        try {
          DE = await createImageBitmap(UE, {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          })
        } catch (qE) {
          throw new OE.d("decode", `grayscale armour ${uE.e[EE]}`, {
            cause: qE
          })
        }
        return {
          id: this.register(DE),
          width: XE,
          height: pE
        }
      }
      part(EE) {
        const mE = this.decoded.get(EE);
        if (void 0 !== mE) return mE;
        const XE = this.decode(EE).catch((mE => {
          throw this.decoded.delete(EE), mE instanceof OE.d ? mE : new OE.d("decode", `grayscale armour ${uE.e[EE]}`, {
            cause: mE
          })
        }));
        return this.decoded.set(EE, XE), XE
      }
    }
  },
  43709: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => cE
    });
    var uE = XE(6894),
      OE = XE(1052),
      pE = XE(51),
      lE = XE(1048),
      UE = XE(5934),
      DE = XE(5944),
      qE = XE(41261);
    const CE = "webGpuHiddenKills";

    function IE(EE, mE) {
      const XE = EE;
      return {
        lastKillAt: "number" === typeof(null === XE || void 0 === XE ? void 0 : XE.lastKillAt) && Number.isFinite(XE.lastKillAt) && XE.lastKillAt <= mE ? XE.lastKillAt : null,
        restoresAt: Array.isArray(null === XE || void 0 === XE ? void 0 : XE.restoresAt) ? XE.restoresAt.filter((EE => "number" === typeof EE && EE > mE - 864e5 && EE <= mE)) : []
      }
    }
    const cE = new class {
      constructor(EE) {
        this.deps = EE, this.arm = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          uE = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        void 0 === this.arm && (this.arm = this.deps.on());
        let OE = null;
        "game" === XE && (OE = this.watch(mE, uE), this.gameFrameAt = mE), this.frameAt = mE;
        const pE = this.mark(mE, XE),
          {
            h_: lE
          } = EE;
        return null === lE || void 0 === lE || lE(pE), OE
      }
      mark(EE, mE) {
        if (this.heldBack = null, this.frameHidden = !1, "ios26" === this.arm) return this.restoredCount < 3 && !1 === this.deps.restoresSkipped() && this.deps.hidden(EE);
        if ("android_dm4" !== this.arm || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(EE) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== mE || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const XE = this.deps.wallNow(),
          uE = this.readLog(XE);
        return this.restoredCount >= 3 ? this.heldBack = "max" : uE.restoresAt.length >= 3 ? this.heldBack = "day" : null !== uE.lastKillAt && XE - uE.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(EE) {
        return (null === this.log || Math.abs(EE - this.log.readAt) >= 1e3) && (this.log = {
          log: IE(this.deps.readLog(), EE),
          readAt: EE
        }), this.log.log
      }
      noteKill(EE) {
        const mE = this.deps.wallNow(),
          {
            restoresAt: XE
          } = IE(this.deps.readLog(), mE),
          uE = {
            lastKillAt: mE,
            restoresAt: EE ? [...XE, mE] : XE
          };
        this.log = {
          log: uE,
          readAt: mE
        }, this.deps.writeLog(uE)
      }
      watch(EE, mE) {
        const {
          unshown: XE
        } = this;
        if (null !== XE && null === this.due) {
          const uE = this.deps.drewAt();
          null !== uE && uE > XE.since ? this.unshown = null : mE && !this.deps.pageHidden() && null !== this.gameFrameAt && (XE.shownMs += Math.min(Math.max(0, EE - this.gameFrameAt), 1e3), XE.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const uE = this.due;
        return null === uE || null !== this.fellBack ? null : (this.fellBack = uE, this.unshown = null, uE)
      }
      lost(EE, mE) {
        var XE, OE;
        this.lossCount++;
        const pE = void 0 !== this.arm && null !== this.arm && !0 === (null === EE || void 0 === EE || null === (XE = (OE = EE).S_) || void 0 === XE ? void 0 : XE.call(OE));
        var lE;
        ("android_dm4" === this.arm && this.frameHidden && this.noteKill(pE), pE) ? (this.restoredCount++, "android_dm4" === this.arm && (this.unshown = {
          since: null !== (lE = this.frameAt) && void 0 !== lE ? lE : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== mE && (0, uE.s)(mE) || (this.due ??= "not_process"))) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return pE
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var EE;
        return null !== (EE = this.fellBack) && void 0 !== EE ? EE : this.heldBack
      }
    }({
      on: function() {
        return (0, UE.c)() ? "ios26" : (0, DE.h)() ? "android_dm4" : null
      },
      hidden: EE => "hidden" === (0, lE.k)((0, OE.j)(), EE),
      restoresSkipped: () => (0, qE.X)(),
      adapterRestoreLost: () => (0, qE.U)(),
      drewAt: () => (0, OE.j)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, OE.i)(),
      wallNow: () => Date.now(),
      readLog: () => pE.f.getItem(CE),
      writeLog: EE => {
        pE.f.setItem(CE, EE)
      }
    })
  },
  43782: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      h: () => PE,
      i: () => IE,
      j: () => cE,
      l: () => AE
    });
    var uE = XE(41474),
      OE = XE(41467),
      pE = XE(43791),
      lE = XE(43797);
    const UE = 396,
      DE = 1,
      qE = 2,
      CE = 3,
      IE = {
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
      cE = {
        File: 0,
        Item: 1
      },
      LE = 0,
      ME = 1,
      eE = 2;

    function AE(EE) {
      const mE = (0, uE.m)();
      mE.catch((() => {}));
      let OE = null;
      return {
        glbUrl: EE,
        lifeformAtlasUrl: async EE => (await mE).lifeformAtlasUrl(EE),
        armourAtlasUrl: async () => (await XE.e(9).then((() => XE(39106)))).armourAtlasUrl,
        capeUrl: async EE => (await mE).capeUrl(EE),
        attachmentImageUrl: async EE => (await mE).attachmentImageUrl(EE),
        blockImageUrl: async EE => (await mE).blockImageUrl(EE),
        groupAtlasUrl: async EE => (await mE).groupAtlasUrl(EE),
        particleTextureUrl: async EE => (await mE).particleTextureUrl(EE),
        particleItemUrl: async EE => (OE ??= XE.e(51).then((() => XE(54869))).catch((EE => {
          throw OE = null, EE
        })), (await OE).particleItemUrl(EE))
      }
    }
    class PE {
      constructor(EE, mE) {
        var XE, UE, DE, qE, CE;
        let IE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = EE, this.onFailure = mE, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.KL = !1;
        const cE = null !== (XE = IE.pace) && void 0 !== XE ? XE : OE.c,
          LE = null !== (UE = IE.load) && void 0 !== UE ? UE : (EE, mE, XE) => (0, lE.k)(this, EE, IE.fetchImage, mE, XE);
        this.load = (EE, mE, XE) => cE((() => LE(EE, mE, XE))), this.release = null !== (DE = IE.release) && void 0 !== DE ? DE : EE => {
          (0, lE.r)(this, EE)
        }, this.fetchFile = null !== (qE = IE.fetchFile) && void 0 !== qE ? qE : EE => (0, uE.j)(EE), this.greyscaleArmour = null !== (CE = IE.greyscaleArmour) && void 0 !== CE ? CE : pE.e
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(EE, mE) {
        this.glbWrittenImages.set(EE, hE(mE))
      }
      glbTaken(EE, mE) {
        const XE = this.glbWrittenImages.get(EE);
        this.glbWrittenImages.delete(EE), mE && this.setGlbImages(EE, void 0 !== XE && XE.length > 0 ? XE : void 0)
      }
      setGlbImages(EE, mE) {
        var XE;
        this.glbTakenCount.set(EE, (null !== (XE = this.glbTakenCount.get(EE)) && void 0 !== XE ? XE : 0) + 1), void 0 === mE ? this.glbImages.delete(EE) : this.glbImages.set(EE, mE);
        const uE = [];
        for (const {
            key: OE
          }
          of this.loading.values()) OE.kind === IE.Glb && OE.word === EE && uE.push(OE);
        for (let OE = this.ready.length - 1; OE >= 0; OE--) {
          const {
            key: mE,
            id: XE
          } = this.ready[OE];
          mE.kind === IE.Glb && mE.word === EE && (this.ready.splice(OE, 1), null !== XE && (this.answered.delete(XE), this.release(XE)), uE.push(mE))
        }
        this.loadAgain(uE)
      }
      onEvent(EE) {
        if (this.KL) return;
        const mE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
        for (let XE = 0; XE + 8 <= EE.byteLength; XE += 8) {
          const EE = mE.getUint8(XE),
            uE = mE.getUint32(XE + 4, !0);
          if (EE === CE) {
            this.answered.delete(uE), this.release(uE);
            continue
          }
          const OE = {
            kind: mE.getUint8(XE + 1),
            index: mE.getUint8(XE + 2),
            word: uE
          };
          EE === DE ? this.want(OE) : EE === qE && this.loading.delete(oE(OE))
        }
      }
      reload(EE, mE) {
        const XE = XE => EE.includes(XE.kind) && (void 0 === mE || mE(XE)),
          uE = new Map;
        for (const OE of this.answered.values()) XE(OE) && uE.set(oE(OE), OE);
        for (const [OE, {
            key: pE
          }] of this.loading) XE(pE) && uE.set(OE, pE);
        this.loadAgain(uE.values())
      }
      loadAgain(EE) {
        for (const mE of EE) this.loading.delete(oE(mE)), this.want(mE)
      }
      drain(EE) {
        if (null !== EE)
          for (; this.ready.length > 0;) {
            if (!EE(UE, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.KL = !0, this.loading.clear(), this.ready.length = 0;
        for (const EE of this.answered.keys()) this.release(EE);
        this.answered.clear()
      }
      want(EE) {
        const mE = oE(EE);
        if (this.loading.has(mE)) return;
        const XE = {
          key: EE
        };
        this.loading.set(mE, XE), this.loadKey(EE).then((uE => {
          this.KL || this.loading.get(mE) !== XE ? this.release(uE.id) : (this.loading.delete(mE), this.answered.set(uE.id, EE), this.ready.push({
            record: TE(EE, LE, uE),
            key: EE,
            id: uE.id
          }))
        }), (uE => {
          if (this.KL || this.loading.get(mE) !== XE) return;
          this.loading.delete(mE), this.onFailure({
            key: EE,
            error: uE
          });
          const OE = uE instanceof lE.d && "decode" === uE.stage ? ME : eE;
          this.ready.push({
            record: TE(EE, OE, null),
            key: EE,
            id: null
          })
        }))
      }
      async loadKey(EE) {
        switch (EE.kind) {
          case IE.Glb:
            return this.load(await this.glbImage(EE), "none");
          case IE.LifeformAtlas:
            return this.load(JE(await this.sources.lifeformAtlasUrl(EE.word), EE), "none", !0);
          case IE.ArmourAtlas:
            return this.load(JE(await this.sources.armourAtlasUrl(), EE), "none");
          case IE.Cape:
            return this.load(JE(await this.sources.capeUrl(EE.word), EE), "none");
          case IE.AttachmentImage:
            return this.load(JE(await this.sources.attachmentImageUrl(EE.word), EE), "none");
          case IE.GroupAtlas:
            return this.load(JE(await this.sources.groupAtlasUrl(EE.word), EE), "none");
          case IE.BlockImage:
            return this.load(JE(await this.sources.blockImageUrl(EE.word), EE), "none");
          case IE.Particle: {
            const mE = await (EE.index === cE.Item ? this.sources.particleItemUrl(EE.word) : this.sources.particleTextureUrl(EE.word));
            return this.load(JE(mE, EE), "flipY")
          }
          case IE.GreyscaleArmour:
            return this.greyscaleArmour.load(EE.index, EE.word);
          default:
            throw new lE.d("fetch", `image kind ${EE.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(EE) {
        var mE;
        let XE = this.glbImages.get(EE.word);
        if (void 0 === XE) {
          const mE = this.glbTakenCount.get(EE.word),
            uE = JE(await this.sources.glbUrl(EE.word), EE);
          try {
            XE = hE(await this.fetchFile(uE))
          } catch (OE) {
            throw new lE.d("fetch", uE, {
              cause: OE
            })
          }
          this.glbTakenCount.get(EE.word) === mE && this.glbImages.set(EE.word, XE)
        }
        const uE = null === (mE = XE) || void 0 === mE ? void 0 : mE[EE.index];
        if (!uE) throw new lE.d("decode", `image ${EE.index} of file ${2147483647&EE.word}`, {
          cause: null
        });
        return uE
      }
    }

    function oE(EE) {
      let {
        kind: mE,
        index: XE,
        word: uE
      } = EE;
      return `${mE}:${XE}:${uE}`
    }

    function JE(EE, mE) {
      if (null === EE) throw new lE.d("fetch", `no URL for image ${oE(mE)}`, {
        cause: null
      });
      return EE
    }

    function TE(EE, mE, XE) {
      var uE, OE, pE;
      const lE = new Uint8Array(16),
        UE = new DataView(lE.buffer);
      return UE.setUint8(0, EE.kind), UE.setUint8(1, EE.index), UE.setUint8(2, mE), UE.setUint32(4, EE.word, !0), UE.setUint32(8, null !== (uE = null === XE || void 0 === XE ? void 0 : XE.id) && void 0 !== uE ? uE : 0, !0), UE.setUint16(12, Math.min(null !== (OE = null === XE || void 0 === XE ? void 0 : XE.width) && void 0 !== OE ? OE : 0, 65535), !0), UE.setUint16(14, Math.min(null !== (pE = null === XE || void 0 === XE ? void 0 : XE.height) && void 0 !== pE ? pE : 0, 65535), !0), lE
    }
    const yE = 1179937895,
      bE = 1313821514,
      HE = 5130562;

    function hE(EE) {
      var mE;
      const XE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength);
      if (EE.byteLength < 20 || XE.getUint32(0, !0) !== yE || XE.getUint32(16, !0) !== bE) return [];
      let uE, OE = 20 + XE.getUint32(12, !0);
      try {
        uE = JSON.parse((new TextDecoder).decode(EE.subarray(20, OE)))
      } catch {
        return []
      }
      for (; OE + 8 <= EE.byteLength && XE.getUint32(OE + 4, !0) !== HE;) OE += 8 + XE.getUint32(OE, !0);
      const pE = null !== (mE = uE.images) && void 0 !== mE ? mE : [];
      if (0 === pE.length || OE + 8 > EE.byteLength) return pE.map((() => null));
      const lE = EE.subarray(OE + 8, Math.min(EE.byteLength, OE + 8 + XE.getUint32(OE, !0)));
      return pE.map((EE => {
        var mE, XE, OE;
        const pE = void 0 === EE.bufferView || null === (mE = uE.bufferViews) || void 0 === mE ? void 0 : mE[EE.bufferView];
        if (!pE || 0 !== (null !== (XE = pE.buffer) && void 0 !== XE ? XE : 0) || void 0 === pE.byteLength) return null;
        const UE = null !== (OE = pE.byteOffset) && void 0 !== OE ? OE : 0,
          DE = UE + pE.byteLength;
        return DE <= lE.byteLength ? lE.slice(UE, DE) : null
      }))
    }
  },
  43831: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE,
      g: () => pE,
      i: () => IE,
      m: () => lE
    });
    var uE = XE(43782),
      OE = XE(41474);
    const pE = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(EE) {
        this.change((() => {
          this.page = EE
        }))
      }
      setSessionFiles(EE) {
        const mE = void 0 !== this.session && void 0 === EE;
        if (this.change((() => {
            this.session = EE
          })), mE)
          for (const XE of [...this.pageListeners]) XE()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(EE) {
        return this.pageListeners.add(EE), () => {
          this.pageListeners.delete(EE)
        }
      }
      setFollower(EE) {
        this.follower = EE, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const EE of [...this.wantedListeners]) EE();
        this.startFollower()
      }
      onWanted(EE) {
        return this.wantedListeners.add(EE), () => {
          this.wantedListeners.delete(EE)
        }
      }
      onChange(EE) {
        return this.listeners.add(EE), () => {
          this.listeners.delete(EE)
        }
      }
      startFollower() {
        const EE = this.follower;
        this.isWanted && null !== EE && (this.follower = null, EE((() => {
          this.follower = EE
        })))
      }
      change(EE) {
        const mE = this.current;
        if (EE(), this.current !== mE)
          for (const XE of this.listeners) XE()
      }
    };

    function lE(EE, mE) {
      return {
        ...EE,
        armourAtlasUrl: () => {
          var XE, uE;
          return null !== (XE = null === (uE = mE()) || void 0 === uE ? void 0 : uE.armourAtlasUrl()) && void 0 !== XE ? XE : EE.armourAtlasUrl()
        },
        lifeformAtlasUrl: XE => DE(mE(), (EE => EE.LIFEFORM_ATLAS_PATHS[XE]), (() => EE.lifeformAtlasUrl(XE))),
        groupAtlasUrl: XE => DE(mE(), (EE => EE.GROUP_ATLAS_PATHS[XE]), (() => EE.groupAtlasUrl(XE))),
        particleItemUrl: uE => qE(mE(), (async () => {
          const EE = await XE.e(51).then((() => XE(54869))).catch((() => null));
          return (null === EE || void 0 === EE ? void 0 : EE.particleItemSprite(uE)) || null
        }), (() => EE.particleItemUrl(uE))),
        blockImageUrl: XE => qE(mE(), (async () => {
          var EE, mE;
          return null !== (EE = null === (mE = await UE()) || void 0 === mE ? void 0 : mE.blockImageName(XE)) && void 0 !== EE ? EE : null
        }), (() => EE.blockImageUrl(XE)))
      }
    }

    function UE() {
      return (0, OE.m)().catch((() => null))
    }

    function DE(EE, mE, XE) {
      return qE(EE, (async () => {
        var EE;
        const XE = await UE(),
          uE = null === XE ? null : mE(XE),
          OE = null !== (EE = null === uE || void 0 === uE ? void 0 : uE.slice(uE.lastIndexOf("/") + 1)) && void 0 !== EE ? EE : null;
        return "Player_Atlas" === OE ? null : OE
      }), XE)
    }
    async function qE(EE, mE, XE) {
      if (null !== EE) {
        const XE = await mE(),
          uE = null === XE ? null : EE.textureUrl(XE);
        if (null !== uE) return uE
      }
      return XE()
    }
    const CE = 0;

    function IE(EE) {
      const mE = [uE.i.ArmourAtlas, uE.i.LifeformAtlas, uE.i.GroupAtlas, uE.i.BlockImage, uE.i.Particle];
      EE.reload(mE, (EE => {
        switch (EE.kind) {
          case uE.i.Particle:
            return EE.index === uE.j.Item;
          case uE.i.LifeformAtlas:
            return EE.word !== CE;
          default:
            return !0
        }
      }))
    }
  },
  43700: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => uE,
      h: () => UE,
      i: () => OE,
      j: () => pE
    });
    const uE = 1e3;

    function OE() {
      DE((() => {
        window.location.reload()
      }))
    }

    function pE() {
      return new Promise((() => {}))
    }

    function lE(EE) {
      DE((() => {
        window.location.replace(EE(window.location.href))
      }))
    }

    function UE(EE) {
      Promise.resolve().then((() => XE(140))).then((mE => {
        let {
          currentUrl: XE
        } = mE;
        lE((() => XE.mergeSearchParamsInto(EE)))
      }), (() => {
        lE((() => EE))
      }))
    }

    function DE(EE) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => XE(2391))).then((mE => {
        let {
          prepareForUnloadWithoutConfirmation: XE
        } = mE;
        try {
          XE()
        } catch (uE) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", uE), window.onbeforeunload = null
        }
        EE()
      }), (() => {
        window.onbeforeunload = null, EE()
      })) : EE()
    }
  },
  43839: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE
    });
    var uE = XE(43848),
      OE = XE(43831);
    const pE = new class {
      constructor(EE) {
        this.pack = EE, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, EE.onWanted((() => {
          this.release()
        }))
      }
      setGame(EE) {
        if (void 0 === EE && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const mE = this.inGame();
        if (this.game = EE, this.update(), this.inGame() !== mE)
          for (const XE of this.gameListeners) XE()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(EE) {
        return this.gameListeners.add(EE), () => {
          this.gameListeners.delete(EE)
        }
      }
      unwantedLeave(EE) {
        EE && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(EE) {
        null !== EE && EE === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const EE = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, EE && this.setGame(void 0)
      }
      setSettled(EE) {
        this.settle = EE, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, uE.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(OE.g)
  },
  43828: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  43811: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  43816: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  43806: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  43821: EE => {
    EE.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);