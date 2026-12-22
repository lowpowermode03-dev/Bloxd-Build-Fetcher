export const id = 306;
export const ids = [306];
export const modules = {
  44225: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      g: () => aI
    });
    var AI = eI(2973),
      XI = eI(733);

    function aI(II, LI) {
      return null !== II.gameSource && (0, AI.l)(LI, II.gameSource)
    }

    function KI(II, LI) {
      if (null === II.gameSource || "" === II.gameSource || null === LI) return !0;
      const eI = (0, XI.l)(LI) ? (0, XI.y)(LI) : null;
      return null !== eI && aI(II, eI)
    }
  },
  44165: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI
    });
    var AI = eI(716),
      XI = eI(44169),
      aI = eI(41881);
    async function KI(II) {
      const LI = await (0, XI.h)({
        Helmet: eI(44180),
        Chestplate: eI(44186),
        Gauntlets: eI(44190),
        Leggings: eI(44197),
        Boots: eI(44206)
      } [AI.c[II]]);
      try {
        return (0, aI.q)(LI)
      } finally {
        LI.close()
      }
    }
    const SI = new class {
      constructor() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : KI,
          LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XI.p;
        this.decode = II, this.register = LI, this.decoded = new Map
      }
      warm() {
        for (let II = 0; II < AI.c.length; II++) this.part(II).catch((LI => {
          console.warn(`The grayscale armour ${AI.c[II]} image didn't decode ahead of use`, LI)
        }))
      }
      async load(II, LI) {
        const {
          width: eI,
          height: aI,
          pixels: KI
        } = await this.part(II), SI = function(II, LI) {
          const eI = new Uint8ClampedArray(II.length);
          for (let AI = 0; AI < II.length; AI += 4) eI[AI] = Math.round(II[AI] * LI[0] / 255), eI[AI + 1] = Math.round(II[AI + 1] * LI[1] / 255), eI[AI + 2] = Math.round(II[AI + 2] * LI[2] / 255), eI[AI + 3] = II[AI + 3];
          return eI
        }(KI, function(II) {
          return [II >>> 16 & 255, II >>> 8 & 255, 255 & II]
        }(LI)), fI = `grayscale armour ${AI.c[II]}`, GI = () => createImageBitmap(new ImageData(SI, eI, aI), {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none"
        });
        let uI;
        try {
          uI = await GI()
        } catch (yI) {
          throw new XI.f("decode", fI, {
            cause: yI
          })
        }
        return {
          id: this.register(uI, new Uint8Array(SI.buffer), GI, fI),
          width: eI,
          height: aI
        }
      }
      part(II) {
        const LI = this.decoded.get(II);
        if (void 0 !== LI) return LI;
        const eI = this.decode(II).catch((LI => {
          throw this.decoded.delete(II), LI instanceof XI.f ? LI : new XI.f("decode", `grayscale armour ${AI.c[II]}`, {
            cause: LI
          })
        }));
        return this.decoded.set(II, eI), eI
      }
    }
  },
  44090: (II, LI, eI) => {
    eI.d(LI, {
      e: () => TI
    });
    var AI = eI(6705),
      XI = eI(988),
      aI = eI(42),
      KI = eI(986),
      SI = eI(5771),
      fI = eI(5790),
      GI = eI(41643);
    const uI = "webGpuHiddenKills";

    function yI(II, LI) {
      const eI = II;
      return {
        lastKillAt: "number" === typeof(null === eI || void 0 === eI ? void 0 : eI.lastKillAt) && Number.isFinite(eI.lastKillAt) && eI.lastKillAt <= LI ? eI.lastKillAt : null,
        restoresAt: Array.isArray(null === eI || void 0 === eI ? void 0 : eI.restoresAt) ? eI.restoresAt.filter((II => "number" === typeof II && II > LI - 864e5 && II <= LI)) : []
      }
    }
    const TI = new class {
      constructor(II) {
        this.deps = II, this.arm = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(II, LI) {
        let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          AI = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        void 0 === this.arm && (this.arm = this.deps.on());
        let XI = null;
        "game" === eI && (XI = this.watch(LI, AI), this.gameFrameAt = LI), this.frameAt = LI;
        const aI = this.mark(LI, eI),
          {
            Yq: KI
          } = II;
        return null === KI || void 0 === KI || KI(aI), XI
      }
      mark(II, LI) {
        if (this.heldBack = null, this.frameHidden = !1, "ios26" === this.arm) return this.restoredCount < 3 && !1 === this.deps.restoresSkipped() && this.deps.hidden(II);
        if ("android_dm4" !== this.arm || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(II) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== LI || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const eI = this.deps.wallNow(),
          AI = this.readLog(eI);
        return this.restoredCount >= 3 ? this.heldBack = "max" : AI.restoresAt.length >= 3 ? this.heldBack = "day" : null !== AI.lastKillAt && eI - AI.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(II) {
        return (null === this.log || Math.abs(II - this.log.readAt) >= 1e3) && (this.log = {
          log: yI(this.deps.readLog(), II),
          readAt: II
        }), this.log.log
      }
      noteKill(II) {
        const LI = this.deps.wallNow(),
          {
            restoresAt: eI
          } = yI(this.deps.readLog(), LI),
          AI = {
            lastKillAt: LI,
            restoresAt: II ? [...eI, LI] : eI
          };
        this.log = {
          log: AI,
          readAt: LI
        }, this.deps.writeLog(AI)
      }
      watch(II, LI) {
        const {
          unshown: eI
        } = this;
        if (null !== eI && null === this.due) {
          const AI = this.deps.drewAt();
          null !== AI && AI > eI.since ? this.unshown = null : LI && !this.deps.pageHidden() && null !== this.gameFrameAt && (eI.shownMs += Math.min(Math.max(0, II - this.gameFrameAt), 1e3), eI.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const AI = this.due;
        return null === AI || null !== this.fellBack ? null : (this.fellBack = AI, this.unshown = null, AI)
      }
      lost(II, LI) {
        var eI, XI;
        this.lossCount++;
        const aI = void 0 !== this.arm && null !== this.arm && !0 === (null === II || void 0 === II || null === (eI = (XI = II).RP) || void 0 === eI ? void 0 : eI.call(XI));
        var KI;
        ("android_dm4" === this.arm && this.frameHidden && this.noteKill(aI), aI) ? (this.restoredCount++, "android_dm4" === this.arm && (this.unshown = {
          since: null !== (KI = this.frameAt) && void 0 !== KI ? KI : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== LI && (0, AI.o)(LI) || (this.due ??= "not_process"))) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return aI
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var II;
        return null !== (II = this.fellBack) && void 0 !== II ? II : this.heldBack
      }
    }({
      on: function() {
        return (0, SI.b)() ? "ios26" : (0, fI.c)() ? "android_dm4" : null
      },
      hidden: II => "hidden" === (0, KI.j)((0, XI.l)(), II),
      restoresSkipped: () => (0, GI.R)(),
      adapterRestoreLost: () => (0, GI.N)(),
      drewAt: () => (0, XI.l)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, XI.i)(),
      wallNow: () => Date.now(),
      readLog: () => aI.g.getItem(uI),
      writeLog: II => {
        aI.g.setItem(uI, II)
      }
    })
  },
  44160: (II, LI, eI) => {
    eI.d(LI, {
      b: () => SI,
      c: () => BI,
      e: () => yI,
      f: () => TI,
      i: () => JI
    });
    var AI = eI(41865),
      XI = eI(41863),
      aI = eI(44165),
      KI = eI(44169);
    const SI = 396,
      fI = 1,
      GI = 2,
      uI = 3,
      yI = {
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
      TI = {
        File: 0,
        Item: 1
      },
      HI = 0,
      vI = 1,
      cI = 2;

    function JI(II) {
      const LI = (0, AI.k)();
      LI.catch((() => {}));
      let XI = null;
      return {
        glbUrl: II,
        lifeformAtlasUrl: async II => (await LI).lifeformAtlasUrl(II),
        armourAtlasUrl: async () => (await eI.e(9).then((() => eI(39434)))).armourAtlasUrl,
        capeUrl: async II => (await LI).capeUrl(II),
        attachmentImageUrl: async II => (await LI).attachmentImageUrl(II),
        blockImageUrl: async II => (await LI).blockImageUrl(II),
        groupAtlasUrl: async II => (await LI).groupAtlasUrl(II),
        particleTextureUrl: async II => (await LI).particleTextureUrl(II),
        particleItemUrl: async II => (XI ??= eI.e(51).then((() => eI(55565))).catch((II => {
          throw XI = null, II
        })), (await XI).particleItemUrl(II))
      }
    }
    class BI {
      constructor(II, LI) {
        var eI, SI, fI, GI, uI;
        let yI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = II, this.onFailure = LI, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.Av = !1;
        const TI = null !== (eI = yI.pace) && void 0 !== eI ? eI : XI.c,
          HI = null !== (SI = yI.load) && void 0 !== SI ? SI : (II, LI, eI) => (0, KI.i)(this, II, yI.fetchImage, LI, eI);
        this.load = (II, LI, eI) => TI((() => HI(II, LI, eI))), this.release = null !== (fI = yI.release) && void 0 !== fI ? fI : II => {
          (0, KI.u)(this, II)
        }, this.fetchFile = null !== (GI = yI.fetchFile) && void 0 !== GI ? GI : II => (0, AI.f)(II), this.greyscaleArmour = null !== (uI = yI.greyscaleArmour) && void 0 !== uI ? uI : aI.d
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(II, LI) {
        this.glbWrittenImages.set(II, mI(LI))
      }
      glbTaken(II, LI) {
        const eI = this.glbWrittenImages.get(II);
        this.glbWrittenImages.delete(II), LI && this.setGlbImages(II, void 0 !== eI && eI.length > 0 ? eI : void 0)
      }
      setGlbImages(II, LI) {
        var eI;
        this.glbTakenCount.set(II, (null !== (eI = this.glbTakenCount.get(II)) && void 0 !== eI ? eI : 0) + 1), void 0 === LI ? this.glbImages.delete(II) : this.glbImages.set(II, LI);
        const AI = [];
        for (const {
            key: XI
          }
          of this.loading.values()) XI.kind === yI.Glb && XI.word === II && AI.push(XI);
        for (let XI = this.ready.length - 1; XI >= 0; XI--) {
          const {
            key: LI,
            id: eI
          } = this.ready[XI];
          LI.kind === yI.Glb && LI.word === II && (this.ready.splice(XI, 1), null !== eI && (this.answered.delete(eI), this.release(eI)), AI.push(LI))
        }
        this.loadAgain(AI)
      }
      onEvent(II) {
        if (this.Av) return;
        const LI = new DataView(II.buffer, II.byteOffset, II.byteLength);
        for (let eI = 0; eI + 8 <= II.byteLength; eI += 8) {
          const II = LI.getUint8(eI),
            AI = LI.getUint32(eI + 4, !0);
          if (II === uI) {
            this.answered.delete(AI), this.release(AI);
            continue
          }
          const XI = {
            kind: LI.getUint8(eI + 1),
            index: LI.getUint8(eI + 2),
            word: AI
          };
          II === fI ? this.want(XI) : II === GI && this.loading.delete(hI(XI))
        }
      }
      reload(II, LI) {
        const eI = eI => II.includes(eI.kind) && (void 0 === LI || LI(eI)),
          AI = new Map;
        for (const XI of this.answered.values()) eI(XI) && AI.set(hI(XI), XI);
        for (const [XI, {
            key: aI
          }] of this.loading) eI(aI) && AI.set(XI, aI);
        this.loadAgain(AI.values())
      }
      loadAgain(II) {
        for (const LI of II) this.loading.delete(hI(LI)), this.want(LI)
      }
      drain(II) {
        if (null !== II)
          for (; this.ready.length > 0;) {
            if (!II(SI, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Av = !0, this.loading.clear(), this.ready.length = 0;
        for (const II of this.answered.keys()) this.release(II);
        this.answered.clear()
      }
      want(II) {
        const LI = hI(II);
        if (this.loading.has(LI)) return;
        const eI = {
          key: II
        };
        this.loading.set(LI, eI), this.loadKey(II).then((AI => {
          this.Av || this.loading.get(LI) !== eI ? this.release(AI.id) : (this.loading.delete(LI), this.answered.set(AI.id, II), this.ready.push({
            record: zI(II, HI, AI),
            key: II,
            id: AI.id
          }))
        }), (AI => {
          if (this.Av || this.loading.get(LI) !== eI) return;
          this.loading.delete(LI), this.onFailure({
            key: II,
            error: AI
          });
          const XI = AI instanceof KI.f && "decode" === AI.stage ? vI : cI;
          this.ready.push({
            record: zI(II, XI, null),
            key: II,
            id: null
          })
        }))
      }
      async loadKey(II) {
        switch (II.kind) {
          case yI.Glb:
            return this.load(await this.glbImage(II), "none");
          case yI.LifeformAtlas:
            return this.load(pI(await this.sources.lifeformAtlasUrl(II.word), II), "none", !0);
          case yI.ArmourAtlas:
            return this.load(pI(await this.sources.armourAtlasUrl(), II), "none");
          case yI.Cape:
            return this.load(pI(await this.sources.capeUrl(II.word), II), "none");
          case yI.AttachmentImage:
            return this.load(pI(await this.sources.attachmentImageUrl(II.word), II), "none");
          case yI.GroupAtlas:
            return this.load(pI(await this.sources.groupAtlasUrl(II.word), II), "none");
          case yI.BlockImage:
            return this.load(pI(await this.sources.blockImageUrl(II.word), II), "none");
          case yI.Particle: {
            const LI = await (II.index === TI.Item ? this.sources.particleItemUrl(II.word) : this.sources.particleTextureUrl(II.word));
            return this.load(pI(LI, II), "flipY")
          }
          case yI.GreyscaleArmour:
            return this.greyscaleArmour.load(II.index, II.word);
          default:
            throw new KI.f("fetch", `image kind ${II.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(II) {
        var LI;
        let eI = this.glbImages.get(II.word);
        if (void 0 === eI) {
          const LI = this.glbTakenCount.get(II.word),
            AI = pI(await this.sources.glbUrl(II.word), II);
          try {
            eI = mI(await this.fetchFile(AI))
          } catch (XI) {
            throw new KI.f("fetch", AI, {
              cause: XI
            })
          }
          this.glbTakenCount.get(II.word) === LI && this.glbImages.set(II.word, eI)
        }
        const AI = null === (LI = eI) || void 0 === LI ? void 0 : LI[II.index];
        if (!AI) throw new KI.f("decode", `image ${II.index} of file ${2147483647&II.word}`, {
          cause: null
        });
        return AI
      }
    }

    function hI(II) {
      let {
        kind: LI,
        index: eI,
        word: AI
      } = II;
      return `${LI}:${eI}:${AI}`
    }

    function pI(II, LI) {
      if (null === II) throw new KI.f("fetch", `no URL for image ${hI(LI)}`, {
        cause: null
      });
      return II
    }

    function zI(II, LI, eI) {
      var AI, XI, aI;
      const KI = new Uint8Array(16),
        SI = new DataView(KI.buffer);
      return SI.setUint8(0, II.kind), SI.setUint8(1, II.index), SI.setUint8(2, LI), SI.setUint32(4, II.word, !0), SI.setUint32(8, null !== (AI = null === eI || void 0 === eI ? void 0 : eI.id) && void 0 !== AI ? AI : 0, !0), SI.setUint16(12, Math.min(null !== (XI = null === eI || void 0 === eI ? void 0 : eI.width) && void 0 !== XI ? XI : 0, 65535), !0), SI.setUint16(14, Math.min(null !== (aI = null === eI || void 0 === eI ? void 0 : eI.height) && void 0 !== aI ? aI : 0, 65535), !0), KI
    }
    const dI = 1179937895,
      CI = 1313821514,
      wI = 5130562;

    function mI(II) {
      var LI;
      const eI = new DataView(II.buffer, II.byteOffset, II.byteLength);
      if (II.byteLength < 20 || eI.getUint32(0, !0) !== dI || eI.getUint32(16, !0) !== CI) return [];
      let AI, XI = 20 + eI.getUint32(12, !0);
      try {
        AI = JSON.parse((new TextDecoder).decode(II.subarray(20, XI)))
      } catch {
        return []
      }
      for (; XI + 8 <= II.byteLength && eI.getUint32(XI + 4, !0) !== wI;) XI += 8 + eI.getUint32(XI, !0);
      const aI = null !== (LI = AI.images) && void 0 !== LI ? LI : [];
      if (0 === aI.length || XI + 8 > II.byteLength) return aI.map((() => null));
      const KI = II.subarray(XI + 8, Math.min(II.byteLength, XI + 8 + eI.getUint32(XI, !0)));
      return aI.map((II => {
        var LI, eI, XI;
        const aI = void 0 === II.bufferView || null === (LI = AI.bufferViews) || void 0 === LI ? void 0 : LI[II.bufferView];
        if (!aI || 0 !== (null !== (eI = aI.buffer) && void 0 !== eI ? eI : 0) || void 0 === aI.byteLength) return null;
        const SI = null !== (XI = aI.byteOffset) && void 0 !== XI ? XI : 0,
          fI = SI + aI.byteLength;
        return fI <= KI.byteLength ? KI.slice(SI, fI) : null
      }))
    }
  },
  44214: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      h: () => aI,
      k: () => yI,
      o: () => KI
    });
    var AI = eI(44160),
      XI = eI(41865);
    const aI = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(II) {
        this.change((() => {
          this.page = II
        }))
      }
      setSessionFiles(II) {
        const LI = void 0 !== this.session && void 0 === II;
        if (this.change((() => {
            this.session = II
          })), LI)
          for (const eI of [...this.pageListeners]) eI()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(II) {
        return this.pageListeners.add(II), () => {
          this.pageListeners.delete(II)
        }
      }
      setFollower(II) {
        this.follower = II, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const II of [...this.wantedListeners]) II();
        this.startFollower()
      }
      onWanted(II) {
        return this.wantedListeners.add(II), () => {
          this.wantedListeners.delete(II)
        }
      }
      onChange(II) {
        return this.listeners.add(II), () => {
          this.listeners.delete(II)
        }
      }
      startFollower() {
        const II = this.follower;
        this.isWanted && null !== II && (this.follower = null, II((() => {
          this.follower = II
        })))
      }
      change(II) {
        const LI = this.current;
        if (II(), this.current !== LI)
          for (const eI of this.listeners) eI()
      }
    };

    function KI(II, LI) {
      return {
        ...II,
        armourAtlasUrl: () => {
          var eI, AI;
          return null !== (eI = null === (AI = LI()) || void 0 === AI ? void 0 : AI.armourAtlasUrl()) && void 0 !== eI ? eI : II.armourAtlasUrl()
        },
        lifeformAtlasUrl: eI => fI(LI(), (II => II.LIFEFORM_ATLAS_PATHS[eI]), (() => II.lifeformAtlasUrl(eI))),
        groupAtlasUrl: eI => fI(LI(), (II => II.GROUP_ATLAS_PATHS[eI]), (() => II.groupAtlasUrl(eI))),
        particleItemUrl: AI => GI(LI(), (async () => {
          const II = await eI.e(51).then((() => eI(55565))).catch((() => null));
          return (null === II || void 0 === II ? void 0 : II.particleItemSprite(AI)) || null
        }), (() => II.particleItemUrl(AI))),
        blockImageUrl: eI => GI(LI(), (async () => {
          var II, LI;
          return null !== (II = null === (LI = await SI()) || void 0 === LI ? void 0 : LI.blockImageName(eI)) && void 0 !== II ? II : null
        }), (() => II.blockImageUrl(eI)))
      }
    }

    function SI() {
      return (0, XI.k)().catch((() => null))
    }

    function fI(II, LI, eI) {
      return GI(II, (async () => {
        var II;
        const eI = await SI(),
          AI = null === eI ? null : LI(eI),
          XI = null !== (II = null === AI || void 0 === AI ? void 0 : AI.slice(AI.lastIndexOf("/") + 1)) && void 0 !== II ? II : null;
        return "Player_Atlas" === XI ? null : XI
      }), eI)
    }
    async function GI(II, LI, eI) {
      if (null !== II) {
        const eI = await LI(),
          AI = null === eI ? null : II.textureUrl(eI);
        if (null !== AI) return AI
      }
      return eI()
    }
    const uI = 0;

    function yI(II) {
      const LI = [AI.e.ArmourAtlas, AI.e.LifeformAtlas, AI.e.GroupAtlas, AI.e.BlockImage, AI.e.Particle];
      II.reload(LI, (II => {
        switch (II.kind) {
          case AI.e.Particle:
            return II.index === AI.f.Item;
          case AI.e.LifeformAtlas:
            return II.word !== uI;
          default:
            return !0
        }
      }))
    }
  },
  44077: (II, LI, eI) => {
    eI.d(LI, {
      d: () => AI,
      f: () => SI,
      h: () => XI,
      j: () => aI
    });
    const AI = 1e3;

    function XI() {
      fI((() => {
        window.location.reload()
      }))
    }

    function aI() {
      return new Promise((() => {}))
    }

    function KI(II) {
      fI((() => {
        window.location.replace(II(window.location.href))
      }))
    }

    function SI(II) {
      Promise.resolve().then((() => eI(131))).then((LI => {
        let {
          currentUrl: eI
        } = LI;
        KI((() => eI.mergeSearchParamsInto(II)))
      }), (() => {
        KI((() => II))
      }))
    }

    function fI(II) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => eI(2294))).then((LI => {
        let {
          prepareForUnloadWithoutConfirmation: eI
        } = LI;
        try {
          eI()
        } catch (AI) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", AI), window.onbeforeunload = null
        }
        II()
      }), (() => {
        window.onbeforeunload = null, II()
      })) : II()
    }
  },
  41471: (II, LI, eI) => {
    eI.d(LI, {
      A: () => WI,
      C: () => CI,
      D: () => mI,
      c: () => DI,
      d: () => pI,
      f: () => nI,
      j: () => UI,
      m: () => dI,
      p: () => wI,
      s: () => zI,
      u: () => OI,
      w: () => sI
    });
    var AI = eI(7003);
    const XI = 30,
      aI = 4,
      KI = 10,
      SI = 5,
      fI = 3;
    let GI = 0,
      uI = [],
      yI = !1,
      TI = !1,
      HI = null,
      vI = !1,
      cI = Number.NEGATIVE_INFINITY,
      JI = [],
      BI = [],
      hI = [];

    function pI() {
      0 === GI && (yI = !1, TI = !1, HI = null, vI = !1), GI++;
      let II = !1;
      return () => {
        II || (II = !0, GI--)
      }
    }

    function zI() {
      var II;
      let LI = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : XI,
        eI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      GI + uI.length === 0 && (yI = !1);
      const AI = {
        fps: LI,
        costAware: null !== (II = eI.costAware) && void 0 !== II && II
      };
      return AI.costAware && !uI.some(FI) && (BI = []), uI.push(AI), () => {
        const II = uI.indexOf(AI);
        II >= 0 && uI.splice(II, 1)
      }
    }

    function dI(II) {
      II && !TI && (TI = !0, HI = performance.now())
    }

    function CI() {
      return HI
    }

    function wI(II) {
      vI = II
    }

    function mI() {
      return vI
    }

    function UI(II) {
      yI = II
    }

    function sI() {
      return GI > 0
    }

    function WI(II) {
      if ((0, AI.e)(II), GI + uI.length > 0) {
        const LI = lI() ? BI.length < fI ? 0 : Math.min(...BI) : 0;
        if (yI || II - cI < function(II, LI) {
            return Math.max(1e3 / II, KI * LI)
          }(Math.min(GI > 0 ? XI : 1 / 0, ...uI.map((II => II.fps))), LI) - aI) return !1
      }
      return cI = II, !0
    }

    function FI(II) {
      return II.costAware
    }

    function lI() {
      return 0 === GI && uI.length > 0 && uI.every(FI)
    }

    function nI() {
      const II = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return hI.push(II), () => (hI = hI.filter((LI => LI !== II)), II)
    }

    function DI(II) {
      return JI.push(II), () => {
        JI = JI.filter((LI => LI !== II))
      }
    }

    function OI(II) {
      lI() && (BI.push(II), BI.length > SI && BI.shift());
      for (const AI of hI) AI.draws++, AI.costMs += II, AI.maxMs = Math.max(AI.maxMs, II);
      if (0 === JI.length) return;
      const LI = JI;
      JI = [];
      for (const AI of LI) try {
        AI()
      } catch (eI) {
        console.warn("[bloxd-previews] an after-draw callback threw", eI)
      }
    }
  },
  44219: (II, LI, eI) => {
    eI.d(LI, {
      c: () => aI
    });
    var AI = eI(44225),
      XI = eI(44214);
    const aI = new class {
      constructor(II) {
        this.pack = II, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, II.onWanted((() => {
          this.release()
        }))
      }
      setGame(II) {
        if (void 0 === II && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const LI = this.inGame();
        if (this.game = II, this.update(), this.inGame() !== LI)
          for (const eI of this.gameListeners) eI()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(II) {
        return this.gameListeners.add(II), () => {
          this.gameListeners.delete(II)
        }
      }
      unwantedLeave(II) {
        II && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(II) {
        null !== II && II === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const II = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, II && this.setGame(void 0)
      }
      setSettled(II) {
        this.settle = II, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, AI.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(XI.h)
  },
  44206: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44186: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44190: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44180: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44197: II => {
    II.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);