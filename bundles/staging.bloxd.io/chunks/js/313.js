export const id = 313;
export const ids = [313];
export const modules = {
  45146: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => uD
    });
    var cD = aD(1665),
      mD = aD(1276);
    const kD = "canvas gave no texture",
      TD = 8,
      vD = 5,
      nD = "canvasTextureLines",
      sD = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;

    function ID(DD) {
      try {
        var ED;
        const aD = Number(null !== (ED = sessionStorage.getItem(nD)) && void 0 !== ED ? ED : 0);
        return aD < ("preview" === DD ? vD : TD) && (sessionStorage.setItem(nD, String(aD + 1)), !0)
      } catch {
        return !1
      }
    }

    function uD(DD) {
      var ED;
      let aD = null === DD || void 0 === DD || null === (ED = DD.kU) || void 0 === ED ? void 0 : ED.call(DD);
      for (; void 0 !== aD;) {
        var TD, vD;
        const [, ED, nD, uD, yD, SD] = null !== (TD = sD.exec(aD)) && void 0 !== TD ? TD : [];
        void 0 !== ED && ID(ED) && (0, cD.logClientLineFromEveryPage)(kD, {
          ...(0, mD.c)(),
          canvas: ED,
          what: nD,
          why: uD,
          frames: yD,
          ms: SD
        }), aD = null === DD || void 0 === DD || null === (vD = DD.kU) || void 0 === vD ? void 0 : vD.call(DD)
      }
    }
  },
  45134: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      e: () => kD
    });
    var cD = aD(3196),
      mD = aD(144);

    function kD(DD, ED) {
      return null !== DD.gameSource && (0, cD.o)(ED, DD.gameSource)
    }

    function TD(DD, ED) {
      if (null === DD.gameSource || "" === DD.gameSource || null === ED) return !0;
      const aD = (0, mD.k)(ED) ? (0, mD.r)(ED) : null;
      return null !== aD && kD(DD, aD)
    }
  },
  45063: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD
    });
    var cD = aD(421);

    function mD(DD, ED) {
      const {
        width: aD,
        height: cD
      } = DD, mD = 32 - Math.clz32(Math.max(aD, cD)), TD = Array.from({
        length: mD
      }, ((DD, ED) => [Math.max(aD >> ED, 1), Math.max(cD >> ED, 1)])), vD = new Uint8Array(TD.reduce(((DD, ED) => {
        let [aD, cD] = ED;
        return DD + aD * cD * 4
      }), 0));
      let nD = DD.pixels,
        sD = TD[0],
        ID = 0;
      for (const [uD, yD] of TD.entries()) {
        const DD = vD.subarray(ID, ID + yD[0] * yD[1] * 4);
        0 !== uD || ED ? kD(nD, sD, DD, yD, ED) : DD.set(nD), nD = DD, sD = yD, ID += DD.length
      }
      return {
        width: aD,
        height: cD,
        texels: vD
      }
    }

    function kD(DD, ED, aD, cD, mD) {
      let [kD, TD] = ED, [vD, nD] = cD;
      const sD = new Float64Array(7),
        ID = (ED, aD, cD, mD) => {
          sD.fill(0);
          for (let TD = aD; TD < mD; TD++)
            for (let aD = ED; aD < cD; aD++) {
              const ED = 4 * (TD * kD + aD),
                cD = DD[ED + 3];
              sD[3] += cD;
              for (let aD = 0; aD < 3; aD++) sD[aD] += DD[ED + aD] * cD, sD[4 + aD] += DD[ED + aD]
            }
        },
        uD = (DD, ED, aD) => Math.floor(Math.max(DD, 0) * aD / ED),
        yD = (DD, ED, aD) => Math.min(Math.ceil((Math.min(DD, ED - 1) + 1) * aD / ED), aD);
      for (let SD = 0, CD = 0; SD < nD; SD++) {
        const [DD, ED] = [uD(SD, nD, TD), yD(SD, nD, TD)];
        for (let cD = 0; cD < vD; cD++, CD += 4) {
          const [FD, jD] = [uD(cD, vD, kD), yD(cD, vD, kD)], VD = (jD - FD) * (ED - DD);
          ID(FD, DD, jD, ED);
          let [eD, bD] = [sD[3], 0];
          if (aD[CD + 3] = Math.round(eD / VD), 0 === eD) {
            const [DD, ED, aD] = sD.subarray(4);
            mD && (ID(uD(cD - 2, vD, kD), uD(SD - 2, nD, TD), yD(cD + 2, vD, kD), yD(SD + 2, nD, TD)), eD = sD[3]), 0 === eD && (sD.set([DD, ED, aD], 4), [eD, bD] = [VD, 4])
          }
          for (let DD = 0; DD < 3; DD++) aD[CD + DD] = Math.round(sD[bD + DD] / eD)
        }
      }
    }
    var TD = aD(45070),
      vD = aD(42761);
    async function nD(DD) {
      const ED = await (0, TD.k)({
        Helmet: aD(45096),
        Chestplate: aD(45098),
        Gauntlets: aD(45106),
        Leggings: aD(45113),
        Boots: aD(45122)
      } [cD.e[DD]]);
      try {
        return (0, vD.o)(ED)
      } finally {
        ED.close()
      }
    }
    const sD = new class {
      constructor() {
        let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : nD,
          ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : TD.r,
          aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : TD.q;
        this.decode = DD, this.register = ED, this.registerWithLevels = aD, this.decoded = new Map
      }
      warm() {
        for (let DD = 0; DD < cD.e.length; DD++) this.part(DD).catch((ED => {
          console.warn(`The grayscale armour ${cD.e[DD]} image didn't decode ahead of use`, ED)
        }))
      }
      async load(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const {
          width: kD,
          height: vD,
          pixels: nD
        } = await this.part(DD), sD = function(DD, ED) {
          const aD = new Uint8ClampedArray(DD.length);
          for (let cD = 0; cD < DD.length; cD += 4) aD[cD] = Math.round(DD[cD] * ED[0] / 255), aD[cD + 1] = Math.round(DD[cD + 1] * ED[1] / 255), aD[cD + 2] = Math.round(DD[cD + 2] * ED[2] / 255), aD[cD + 3] = DD[cD + 3];
          return aD
        }(nD, function(DD) {
          return [DD >>> 16 & 255, DD >>> 8 & 255, 255 & DD]
        }(ED)), ID = null === aD ? null : this.registerWithLevels((() => mD({
          width: kD,
          height: vD,
          pixels: new Uint8Array(sD.buffer)
        }, aD.bleed)));
        if (null !== ID) return ID;
        const uD = `grayscale armour ${cD.e[DD]}`,
          yD = () => createImageBitmap(new ImageData(sD, kD, vD), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          });
        let SD;
        try {
          SD = await yD()
        } catch (CD) {
          throw new TD.f("decode", uD, {
            cause: CD
          })
        }
        return {
          id: this.register(SD, new Uint8Array(sD.buffer), yD, uD),
          width: kD,
          height: vD
        }
      }
      part(DD) {
        const ED = this.decoded.get(DD);
        if (void 0 !== ED) return ED;
        const aD = this.decode(DD).catch((ED => {
          throw this.decoded.delete(DD), ED instanceof TD.f ? ED : new TD.f("decode", `grayscale armour ${cD.e[DD]}`, {
            cause: ED
          })
        }));
        return this.decoded.set(DD, aD), aD
      }
    }
  },
  44966: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD,
      g: () => ID
    });
    var cD = aD(7602),
      mD = aD(985),
      kD = aD(44),
      TD = aD(979),
      vD = aD(6585),
      nD = aD(42498);
    const sD = "webGpuHiddenKills";

    function ID(DD, ED, aD) {
      return aD || 0 !== (null === DD || void 0 === DD ? void 0 : DD.terrainCompiling) ? "waiting" : DD.terrainOpaque + DD.terrainTransparent > 0 ? "ground" : 0 === ED ? "empty" : "waiting"
    }

    function uD(DD, ED) {
      const aD = DD;
      return {
        lastKillAt: "number" === typeof(null === aD || void 0 === aD ? void 0 : aD.lastKillAt) && Number.isFinite(aD.lastKillAt) && aD.lastKillAt <= ED ? aD.lastKillAt : null,
        restoresAt: Array.isArray(null === aD || void 0 === aD ? void 0 : aD.restoresAt) ? aD.restoresAt.filter((DD => "number" === typeof DD && DD > ED - 864e5 && DD <= ED)) : []
      }
    }
    const yD = new class {
      constructor(DD) {
        this.deps = DD, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.drawFrameAt = null, this.frameHidden = !1, this.log = null, this.awaited = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(DD, ED) {
        let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          cD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          mD = null;
        "game" === aD && (mD = this.watch(ED, cD), cD && (this.drawFrameAt = ED)), this.frameAt = ED;
        const kD = this.mark(ED, aD),
          {
            ZY: TD
          } = DD;
        return null === TD || void 0 === TD || TD(kD), mD
      }
      mark(DD, ED) {
        if (this.heldBack = null, this.frameHidden = !1, !this.deps.inArm() || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(DD) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !0 !== this.deps.on() || !this.frameHidden || "game" !== ED || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const aD = this.deps.wallNow(),
          cD = this.readLog(aD);
        return this.restoredCount >= 3 ? this.heldBack = "max" : cD.restoresAt.length >= 3 ? this.heldBack = "day" : null !== cD.lastKillAt && aD - cD.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(DD) {
        return (null === this.log || Math.abs(DD - this.log.readAt) >= 1e3) && (this.log = {
          log: uD(this.deps.readLog(), DD),
          readAt: DD
        }), this.log.log
      }
      noteKill(DD) {
        const ED = this.deps.wallNow(),
          {
            restoresAt: aD
          } = uD(this.deps.readLog(), ED),
          cD = {
            lastKillAt: ED,
            restoresAt: DD ? [...aD, ED] : aD
          };
        this.log = {
          log: cD,
          readAt: ED
        }, this.deps.writeLog(cD)
      }
      watch(DD, ED) {
        const aD = this.awaited;
        null !== aD && null === this.due && ED && !this.deps.pageHidden() && null !== this.drawFrameAt && (aD.shownMs += Math.min(Math.max(0, DD - this.drawFrameAt), 1e3), null === aD.firstFrameMs && aD.shownMs >= 1e4 && (this.due = "unshown"));
        const cD = this.due;
        return null === cD || null !== this.fellBack ? null : (this.fellBack = cD, this.awaited = null, cD)
      }
      lost(DD, ED) {
        var aD, mD;
        this.lossCount++;
        const kD = !0 === this.deps.on() && !0 === (null === DD || void 0 === DD || null === (aD = (mD = DD).KU) || void 0 === aD ? void 0 : aD.call(mD));
        var TD;
        (this.frameHidden && this.noteKill(kD), kD) ? (this.restoredCount++, this.awaited = {
          since: null !== (TD = this.frameAt) && void 0 !== TD ? TD : 0,
          shownMs: 0,
          firstFrameMs: null,
          emptyFromMs: null
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== ED && (0, cD.n)(ED) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return kD
      }
      gameDrew(DD, ED) {
        var aD, cD;
        const mD = this.awaited;
        if (null === mD || null !== this.due || DD <= mD.since) return null;
        const {
          shownMs: kD
        } = mD;
        mD.firstFrameMs ??= kD, mD.emptyFromMs = "empty" === ED ? null !== (aD = mD.emptyFromMs) && void 0 !== aD ? aD : kD : null;
        const TD = kD >= 15e3,
          vD = kD - (null !== (cD = mD.emptyFromMs) && void 0 !== cD ? cD : kD) >= 1e3;
        return "waiting" !== ED && ("empty" !== ED || TD && vD) ? (this.awaited = null, {
          firstFrameMs: mD.firstFrameMs,
          endMs: kD,
          view: ED
        }) : (this.due = TD ? "no_ground" : null, null)
      }
      get restoring() {
        return null !== this.awaited
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var DD;
        return null !== this.fellBack || null === this.awaited ? null !== (DD = this.fellBack) && void 0 !== DD ? DD : this.heldBack : null === this.awaited.firstFrameMs ? "unshown" : "no_ground"
      }
    }({
      inArm: vD.d,
      on: vD.f,
      hidden: DD => "hidden" === (0, TD.p)((0, mD.h)(), DD),
      restoresSkipped: () => (0, nD.M)(),
      adapterRestoreLost: () => (0, nD.I)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, mD.d)(),
      wallNow: () => Date.now(),
      readLog: () => kD.h.getItem(sD),
      writeLog: DD => {
        kD.h.setItem(sD, DD)
      }
    })
  },
  45059: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => ID,
      d: () => WD,
      e: () => jD,
      h: () => VD,
      i: () => bD
    });
    var cD = aD(4148),
      mD = aD(1854),
      kD = aD(42692),
      TD = aD(42745),
      vD = aD(42743),
      nD = aD(45063),
      sD = aD(45070);
    const ID = 396,
      uD = 1,
      yD = 2,
      SD = 3,
      CD = 1,
      FD = 2,
      jD = {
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
      VD = {
        File: 0,
        Item: 1
      },
      eD = [15e3, 6e4];

    function bD(DD) {
      (0, TD.n)().catch((() => {}));
      let ED = null;
      return {
        glbUrl: DD,
        lifeformAtlasUrl: async DD => (await (0, TD.n)()).lifeformAtlasUrl(DD),
        armourAtlasUrl: async () => (await aD.e(9).then((() => aD(40331)))).armourAtlasUrl,
        capeUrl: async DD => (await (0, TD.n)()).capeUrl(DD),
        attachmentImageUrl: async DD => (await (0, TD.n)()).attachmentImageUrl(DD),
        blockImageUrl: async DD => (await (0, TD.n)()).blockImageUrl(DD),
        groupAtlasUrl: async DD => (await (0, TD.n)()).groupAtlasUrl(DD),
        particleTextureUrl: async DD => (await (0, TD.n)()).particleTextureUrl(DD),
        particleItemUrl: async DD => (ED ??= aD.e(53).then((() => aD(56394))).catch((DD => {
          throw ED = null, DD
        })), (await ED).particleItemUrl(DD))
      }
    }
    class WD {
      constructor(DD, ED) {
        var aD, cD, mD, kD, ID;
        let uD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = DD, this.onFailure = ED, this.loading = new Map, this.late = new Map, this.failed = new Set, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.ZC = !1;
        const yD = null !== (aD = uD.pace) && void 0 !== aD ? aD : vD.g,
          SD = null !== (cD = uD.load) && void 0 !== cD ? cD : (DD, ED, aD, cD) => (0, sD.l)(this, DD, uD.fetchImage, ED, aD, cD);
        this.load = (DD, ED, aD, cD) => yD((() => SD(DD, ED, aD, cD))), this.release = null !== (mD = uD.release) && void 0 !== mD ? mD : DD => {
          (0, sD.w)(this, DD)
        }, this.fetchFile = null !== (kD = uD.fetchFile) && void 0 !== kD ? kD : DD => (0, TD.i)(DD), this.greyscaleArmour = null !== (ID = uD.greyscaleArmour) && void 0 !== ID ? ID : nD.e, this.onLateAnswer = uD.onLateAnswer
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      get lacksImage() {
        return this.failed.size > 0
      }
      glbWritten(DD, ED) {
        this.glbWrittenImages.set(DD, rD(ED))
      }
      glbTaken(DD, ED) {
        const aD = this.glbWrittenImages.get(DD);
        this.glbWrittenImages.delete(DD), ED && this.setGlbImages(DD, void 0 !== aD && aD.length > 0 ? aD : void 0)
      }
      setGlbImages(DD, ED) {
        var aD;
        this.glbTakenCount.set(DD, (null !== (aD = this.glbTakenCount.get(DD)) && void 0 !== aD ? aD : 0) + 1), void 0 === ED ? this.glbImages.delete(DD) : this.glbImages.set(DD, ED);
        const cD = new Map;
        for (const mD of [this.loading, this.late])
          for (const [ED, {
              key: aD
            }] of mD) aD.kind === jD.Glb && aD.word === DD && cD.set(ED, aD);
        for (let mD = this.ready.length - 1; mD >= 0; mD--) {
          const {
            key: ED,
            id: aD
          } = this.ready[mD];
          ED.kind === jD.Glb && ED.word === DD && (this.ready.splice(mD, 1), null !== aD && (this.answered.delete(aD), this.release(aD)), cD.set(wD(ED), ED))
        }
        this.loadAgain(cD.values())
      }
      onEvent(DD) {
        if (this.ZC) return;
        const ED = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
        for (let aD = 0; aD + 8 <= DD.byteLength; aD += 8) {
          const DD = ED.getUint8(aD),
            cD = ED.getUint32(aD + 4, !0);
          if (DD === SD) {
            this.onReleased(cD);
            continue
          }
          const mD = ED.getUint8(aD + 3),
            kD = 0 === (mD & CD) ? void 0 : {
              bleed: 0 !== (mD & FD)
            },
            TD = {
              kind: ED.getUint8(aD + 1),
              index: ED.getUint8(aD + 2),
              word: cD,
              mips: kD
            };
          DD === uD ? this.want(TD) : DD === yD && (this.loading.delete(wD(TD)), this.forgetFailure(wD(TD)))
        }
      }
      onReleased(DD) {
        const ED = this.answered.get(DD);
        if (this.answered.delete(DD), this.release(DD), void 0 !== ED) {
          for (const DD of this.answered.values())
            if (wD(DD) === wD(ED)) return;
          this.forgetFailure(wD(ED))
        }
      }
      reload(DD, ED) {
        const aD = aD => DD.includes(aD.kind) && (void 0 === ED || ED(aD)),
          cD = new Map;
        for (const mD of this.answered.values()) aD(mD) && cD.set(wD(mD), mD);
        for (const mD of [this.loading, this.late])
          for (const [DD, {
              key: ED
            }] of mD) aD(ED) && cD.set(DD, ED);
        this.loadAgain(cD.values())
      }
      loadAgain(DD) {
        for (const ED of DD) this.loading.delete(wD(ED)), this.want(ED)
      }
      drain(DD) {
        if (null !== DD)
          for (; this.ready.length > 0;) {
            if (!DD(ID, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.ZC = !0, this.loading.clear();
        for (const DD of this.late.keys()) this.forgetFailure(DD);
        this.failed.clear(), this.ready.length = 0;
        for (const DD of this.answered.keys()) this.release(DD);
        this.answered.clear()
      }
      want(DD) {
        const ED = wD(DD);
        if (this.loading.has(ED)) return;
        this.forgetFailure(ED);
        const aD = {
          key: DD
        };
        this.loading.set(ED, aD), this.loadKey(DD).then((cD => {
          this.ZC || this.loading.get(ED) !== aD ? this.release(cD.id) : (this.loading.delete(ED), this.answerLoaded(DD, cD))
        }), (cD => {
          if (this.ZC || this.loading.get(ED) !== aD) return;
          this.loading.delete(ED), this.onFailure({
            key: DD,
            error: cD
          });
          const mD = PD(cD);
          this.ready.push({
            record: tD(DD, mD, null),
            key: DD,
            id: null
          }), DD.kind !== jD.Particle && this.failed.add(ED), this.tryLater(DD, mD, 0)
        }))
      }
      answerLoaded(DD, ED) {
        this.failed.delete(wD(DD)), this.answered.set(ED.id, DD), this.ready.push({
          record: tD(DD, kD.e.Loaded, ED),
          key: DD,
          id: ED.id
        })
      }
      tryLater(DD, ED, aD) {
        const cD = wD(DD);
        if (GD.includes(ED) && this.failed.delete(cD), aD >= eD.length || ND.includes(ED) || DD.kind === jD.Particle) return;
        const mD = setTimeout((() => {
            this.loadKey(DD).then((ED => {
              var aD;
              this.late.get(cD) === kD ? (this.late.delete(cD), this.answerLoaded(DD, ED), null === (aD = this.onLateAnswer) || void 0 === aD || aD.call(this)) : this.release(ED.id)
            }), (ED => {
              this.late.get(cD) === kD && (this.late.delete(cD), this.tryLater(DD, PD(ED), aD + 1))
            }))
          }), eD[aD]),
          kD = {
            key: DD,
            timer: mD
          };
        this.late.set(cD, kD)
      }
      forgetFailure(DD) {
        var ED;
        this.failed.delete(DD), clearTimeout(null === (ED = this.late.get(DD)) || void 0 === ED ? void 0 : ED.timer), this.late.delete(DD)
      }
      async loadKey(DD) {
        var ED, aD = this;
        const cD = function(ED, cD) {
          var mD;
          let kD = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return aD.load(ED, cD, kD, null !== (mD = DD.mips) && void 0 !== mD ? mD : null)
        };
        switch (DD.kind) {
          case jD.Glb:
            return cD(await this.glbImage(DD), "none");
          case jD.LifeformAtlas:
            return cD(MD(await this.sources.lifeformAtlasUrl(DD.word), DD), "none", !0);
          case jD.ArmourAtlas:
            return cD(MD(await this.sources.armourAtlasUrl(), DD), "none");
          case jD.Cape:
            return cD(MD(await this.sources.capeUrl(DD.word), DD), "none");
          case jD.AttachmentImage:
            return cD(MD(await this.sources.attachmentImageUrl(DD.word), DD), "none");
          case jD.GroupAtlas:
            return cD(MD(await this.sources.groupAtlasUrl(DD.word), DD), "none");
          case jD.BlockImage:
            return cD(MD(await this.sources.blockImageUrl(DD.word), DD), "none");
          case jD.Particle:
            return cD(MD(await (DD.index === VD.Item ? this.sources.particleItemUrl(DD.word) : this.sources.particleTextureUrl(DD.word)), DD), "flipY");
          case jD.GreyscaleArmour:
            return this.greyscaleArmour.load(DD.index, DD.word, null !== (ED = DD.mips) && void 0 !== ED ? ED : null);
          default:
            throw new AD(kD.e.NoUrl, `image kind ${DD.kind}`)
        }
      }
      async glbImage(DD) {
        var ED;
        let aD = this.glbImages.get(DD.word);
        if (void 0 === aD) {
          const ED = this.glbTakenCount.get(DD.word),
            cD = MD(await this.sources.glbUrl(DD.word), DD);
          try {
            aD = rD(await this.fetchFile(cD))
          } catch (mD) {
            throw new sD.f("fetch", cD, {
              cause: mD
            })
          }
          this.glbTakenCount.get(DD.word) === ED && this.glbImages.set(DD.word, aD)
        }
        const cD = null === (ED = aD) || void 0 === ED ? void 0 : ED[DD.index];
        if (!cD) throw new AD(kD.e.NoImage, `image ${DD.index} of file ${2147483647&DD.word}`);
        return cD
      }
    }

    function wD(DD) {
      let {
        kind: ED,
        index: aD,
        word: cD
      } = DD;
      return `${ED}:${aD}:${cD}`
    }

    function MD(DD, ED) {
      if (null === DD) throw new AD(kD.e.NoUrl, `no URL for image ${wD(ED)}`);
      return DD
    }
    class AD extends Error {
      constructor(DD, ED) {
        super(`${ED} is missing`), this.status = DD, this.name = "MissingImageError"
      }
    }

    function PD(DD) {
      if (DD instanceof AD) return DD.status;
      const ED = !(DD instanceof sD.f);
      if (ED && !(0, mD.f)(DD)) return kD.e.Other;
      if (!ED && "decode" === DD.stage) return kD.e.Decode;
      const aD = ED ? null : DD.cause;
      return aD instanceof cD.f ? aD.retryable ? kD.e.HttpServer : kD.e.HttpRefused : "onLine" in navigator && !navigator.onLine ? kD.e.Offline : ED ? kD.e.yy : aD instanceof cD.j ? kD.e.Stalled : kD.e.Fetch
    }
    const ND = [kD.e.HttpRefused, kD.e.NoUrl, kD.e.NoImage, kD.e.Other],
      GD = [kD.e.NoUrl, kD.e.NoImage];

    function tD(DD, ED, aD) {
      var cD, mD, kD;
      const TD = new Uint8Array(16),
        vD = new DataView(TD.buffer);
      return vD.setUint8(0, DD.kind), vD.setUint8(1, DD.index), vD.setUint8(2, ED), vD.setUint32(4, DD.word, !0), vD.setUint32(8, null !== (cD = null === aD || void 0 === aD ? void 0 : aD.id) && void 0 !== cD ? cD : 0, !0), vD.setUint16(12, Math.min(null !== (mD = null === aD || void 0 === aD ? void 0 : aD.width) && void 0 !== mD ? mD : 0, 65535), !0), vD.setUint16(14, Math.min(null !== (kD = null === aD || void 0 === aD ? void 0 : aD.height) && void 0 !== kD ? kD : 0, 65535), !0), TD
    }
    const KD = 1179937895,
      HD = 1313821514,
      QD = 5130562;

    function rD(DD) {
      var ED;
      const aD = new DataView(DD.buffer, DD.byteOffset, DD.byteLength);
      if (DD.byteLength < 20 || aD.getUint32(0, !0) !== KD || aD.getUint32(16, !0) !== HD) return [];
      let cD, mD = 20 + aD.getUint32(12, !0);
      try {
        cD = JSON.parse((new TextDecoder).decode(DD.subarray(20, mD)))
      } catch {
        return []
      }
      for (; mD + 8 <= DD.byteLength && aD.getUint32(mD + 4, !0) !== QD;) mD += 8 + aD.getUint32(mD, !0);
      const kD = null !== (ED = cD.images) && void 0 !== ED ? ED : [];
      if (0 === kD.length || mD + 8 > DD.byteLength) return kD.map((() => null));
      const TD = DD.subarray(mD + 8, Math.min(DD.byteLength, mD + 8 + aD.getUint32(mD, !0)));
      return kD.map((DD => {
        var ED, aD, mD;
        const kD = void 0 === DD.bufferView || null === (ED = cD.bufferViews) || void 0 === ED ? void 0 : ED[DD.bufferView];
        if (!kD || 0 !== (null !== (aD = kD.buffer) && void 0 !== aD ? aD : 0) || void 0 === kD.byteLength) return null;
        const vD = null !== (mD = kD.byteOffset) && void 0 !== mD ? mD : 0,
          nD = vD + kD.byteLength;
        return nD <= TD.byteLength ? TD.slice(vD, nD) : null
      }))
    }
  },
  44973: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD
    });
    var cD = aD(1309),
      mD = aD(985),
      kD = aD(979),
      TD = aD(42796);
    const vD = new class {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.report = DD, this.now = ED, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
      }
      setGameInView(DD) {
        this.gameInView = DD
      }
      watch(DD, ED) {
        this.watched.has(DD) || (this.watched.add(DD), DD.addEventListener("webglcontextlost", (() => {
          this.watched.has(DD) && this.lost(ED())
        })), DD.addEventListener("webglcontextrestored", (() => {
          this.watched.has(DD) && this.restored()
        })))
      }
      drop(DD) {
        this.watched.delete(DD)
      }
      lost(DD, ED, aD) {
        var vD;
        if (this.gameInView()) return void(this.pending = null);
        const nD = DD === TD.b.webgpu;
        if (nD && (null === (vD = this.pending) || void 0 === vD ? void 0 : vD.backend) === DD && void 0 === ED) return;
        const sD = (0, cD.p)() ? "loading" : "home";
        this.pending = {
          atMs: this.now(),
          place: sD,
          backend: DD
        }, this.report({
          what: "lost",
          place: sD,
          backend: DD,
          page: (0, kD.p)(nD ? (0, mD.h)() : null),
          browserMessage: ED,
          reason: aD
        })
      }
      drew() {
        null !== this.pending && this.pending.backend === TD.b.webgpu && this.restored()
      }
      restored() {
        const {
          pending: DD
        } = this;
        null !== DD && (this.pending = null, this.report({
          what: "restored",
          place: DD.place,
          backend: DD.backend,
          afterMs: this.now() - DD.atMs
        }))
      }
    }((DD => {
      Promise.resolve().then((() => aD(42596))).then((ED => {
        let {
          sendOffGameLoss: aD
        } = ED;
        aD(DD)
      }), (DD => {
        console.warn("A graphics loss outside a game couldn't be counted", DD)
      }))
    }))
  },
  45127: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      e: () => kD,
      g: () => uD,
      k: () => TD
    });
    var cD = aD(45059),
      mD = aD(42745);
    const kD = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(DD) {
        this.change((() => {
          this.page = DD
        }))
      }
      setSessionFiles(DD) {
        const ED = void 0 !== this.session && void 0 === DD;
        if (this.change((() => {
            this.session = DD
          })), ED)
          for (const aD of [...this.pageListeners]) aD()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(DD) {
        return this.pageListeners.add(DD), () => {
          this.pageListeners.delete(DD)
        }
      }
      setFollower(DD) {
        this.follower = DD, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const DD of [...this.wantedListeners]) DD();
        this.startFollower()
      }
      onWanted(DD) {
        return this.wantedListeners.add(DD), () => {
          this.wantedListeners.delete(DD)
        }
      }
      onChange(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
      startFollower() {
        const DD = this.follower;
        this.isWanted && null !== DD && (this.follower = null, DD((() => {
          this.follower = DD
        })))
      }
      change(DD) {
        const ED = this.current;
        if (DD(), this.current !== ED)
          for (const aD of this.listeners) aD()
      }
    };

    function TD(DD, ED) {
      return {
        ...DD,
        armourAtlasUrl: () => {
          var aD, cD;
          return null !== (aD = null === (cD = ED()) || void 0 === cD ? void 0 : cD.armourAtlasUrl()) && void 0 !== aD ? aD : DD.armourAtlasUrl()
        },
        lifeformAtlasUrl: aD => nD(ED(), (DD => DD.LIFEFORM_ATLAS_PATHS[aD]), (() => DD.lifeformAtlasUrl(aD))),
        groupAtlasUrl: aD => nD(ED(), (DD => DD.GROUP_ATLAS_PATHS[aD]), (() => DD.groupAtlasUrl(aD))),
        particleItemUrl: cD => sD(ED(), (async () => {
          const DD = await aD.e(53).then((() => aD(56394))).catch((() => null));
          return (null === DD || void 0 === DD ? void 0 : DD.particleItemSprite(cD)) || null
        }), (() => DD.particleItemUrl(cD))),
        blockImageUrl: aD => sD(ED(), (async () => {
          var DD, ED;
          return null !== (DD = null === (ED = await vD()) || void 0 === ED ? void 0 : ED.blockImageName(aD)) && void 0 !== DD ? DD : null
        }), (() => DD.blockImageUrl(aD)))
      }
    }

    function vD() {
      return (0, mD.n)().catch((() => null))
    }

    function nD(DD, ED, aD) {
      return sD(DD, (async () => {
        var DD;
        const aD = await vD(),
          cD = null === aD ? null : ED(aD),
          mD = null !== (DD = null === cD || void 0 === cD ? void 0 : cD.slice(cD.lastIndexOf("/") + 1)) && void 0 !== DD ? DD : null;
        return "Player_Atlas" === mD ? null : mD
      }), aD)
    }
    async function sD(DD, ED, aD) {
      if (null !== DD) {
        const aD = await ED(),
          cD = null === aD ? null : DD.textureUrl(aD);
        if (null !== cD) return cD
      }
      return aD()
    }
    const ID = 0;

    function uD(DD) {
      const ED = [cD.e.ArmourAtlas, cD.e.LifeformAtlas, cD.e.GroupAtlas, cD.e.BlockImage, cD.e.Particle];
      DD.reload(ED, (DD => {
        switch (DD.kind) {
          case cD.e.Particle:
            return DD.index === cD.h.Item;
          case cD.e.LifeformAtlas:
            return DD.word !== ID;
          default:
            return !0
        }
      }))
    }
  },
  44952: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD,
      h: () => vD,
      j: () => mD,
      n: () => kD
    });
    const cD = 1e3;

    function mD() {
      nD((() => {
        window.location.reload()
      }))
    }

    function kD() {
      return new Promise((() => {}))
    }

    function TD(DD) {
      nD((() => {
        window.location.replace(DD(window.location.href))
      }))
    }

    function vD(DD) {
      Promise.resolve().then((() => aD(117))).then((ED => {
        let {
          currentUrl: aD
        } = ED;
        TD((() => aD.mergeSearchParamsInto(DD)))
      }), (() => {
        TD((() => DD))
      }))
    }

    function nD(DD) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => aD(2478))).then((ED => {
        let {
          prepareForUnloadWithoutConfirmation: aD
        } = ED;
        try {
          aD()
        } catch (cD) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", cD), window.onbeforeunload = null
        }
        DD()
      }), (() => {
        window.onbeforeunload = null, DD()
      })) : DD()
    }
  },
  42339: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => PD,
      b: () => rD,
      d: () => bD,
      e: () => QD,
      f: () => ND,
      h: () => wD,
      j: () => AD,
      l: () => WD,
      o: () => qD,
      p: () => GD,
      t: () => tD,
      x: () => MD
    });
    var cD = aD(7842);
    const mD = 30,
      kD = 4,
      TD = 10,
      vD = 5,
      nD = 3;
    let sD = 0,
      ID = [],
      uD = !1,
      yD = !1,
      SD = null,
      CD = !1,
      FD = Number.NEGATIVE_INFINITY,
      jD = [],
      VD = [],
      eD = [];

    function bD() {
      0 === sD && (uD = !1, yD = !1, SD = null, CD = !1), sD++;
      let DD = !1;
      return () => {
        DD || (DD = !0, sD--)
      }
    }

    function WD() {
      var DD;
      let ED = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : mD,
        aD = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      sD + ID.length === 0 && (uD = !1);
      const cD = {
        fps: ED,
        costAware: null !== (DD = aD.costAware) && void 0 !== DD && DD
      };
      return cD.costAware && !ID.some(KD) && (VD = []), ID.push(cD), () => {
        const DD = ID.indexOf(cD);
        DD >= 0 && ID.splice(DD, 1)
      }
    }

    function wD(DD) {
      DD && !yD && (yD = !0, SD = performance.now())
    }

    function MD() {
      return SD
    }

    function AD(DD) {
      CD = DD
    }

    function PD() {
      return CD
    }

    function ND(DD) {
      uD = DD
    }

    function GD() {
      return sD > 0
    }

    function tD(DD) {
      if ((0, cD.c)(DD), sD + ID.length > 0) {
        const ED = HD() ? VD.length < nD ? 0 : Math.min(...VD) : 0;
        if (uD || DD - FD < function(DD, ED) {
            return Math.max(1e3 / DD, TD * ED)
          }(Math.min(sD > 0 ? mD : 1 / 0, ...ID.map((DD => DD.fps))), ED) - kD) return !1
      }
      return FD = DD, !0
    }

    function KD(DD) {
      return DD.costAware
    }

    function HD() {
      return 0 === sD && ID.length > 0 && ID.every(KD)
    }

    function QD() {
      const DD = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return eD.push(DD), () => (eD = eD.filter((ED => ED !== DD)), DD)
    }

    function rD(DD) {
      return jD.push(DD), () => {
        jD = jD.filter((ED => ED !== DD))
      }
    }

    function qD(DD) {
      HD() && (VD.push(DD), VD.length > vD && VD.shift());
      for (const cD of eD) cD.draws++, cD.costMs += DD, cD.maxMs = Math.max(cD.maxMs, DD);
      if (0 === jD.length) return;
      const ED = jD;
      jD = [];
      for (const cD of ED) try {
        cD()
      } catch (aD) {
        console.warn("[bloxd-previews] an after-draw callback threw", aD)
      }
    }
  },
  45130: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => kD
    });
    var cD = aD(45134),
      mD = aD(45127);
    const kD = new class {
      constructor(DD) {
        this.pack = DD, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, DD.onWanted((() => {
          this.release()
        }))
      }
      setGame(DD) {
        if (void 0 === DD && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const ED = this.inGame();
        if (this.game = DD, this.update(), this.inGame() !== ED)
          for (const aD of this.gameListeners) aD()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(DD) {
        return this.gameListeners.add(DD), () => {
          this.gameListeners.delete(DD)
        }
      }
      unwantedLeave(DD) {
        DD && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(DD) {
        null !== DD && DD === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const DD = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, DD && this.setGame(void 0)
      }
      setSettled(DD) {
        this.settle = DD, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, cD.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(mD.e)
  },
  45122: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  45098: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  45106: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  45096: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  45113: DD => {
    DD.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);