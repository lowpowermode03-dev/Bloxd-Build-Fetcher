export const id = 311;
export const ids = [311];
export const modules = {
  44792: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => UK
    });
    var pK = iK(1625),
      aK = iK(1208);
    const AK = "canvas gave no texture",
      XK = 8,
      VK = 5,
      rK = "canvasTextureLines",
      QK = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;

    function WK(KK) {
      try {
        var wK;
        const iK = Number(null !== (wK = sessionStorage.getItem(rK)) && void 0 !== wK ? wK : 0);
        return iK < ("preview" === KK ? VK : XK) && (sessionStorage.setItem(rK, String(iK + 1)), !0)
      } catch {
        return !1
      }
    }

    function UK(KK) {
      var wK;
      let iK = null === KK || void 0 === KK || null === (wK = KK.Qk) || void 0 === wK ? void 0 : wK.call(KK);
      for (; void 0 !== iK;) {
        var XK, VK;
        const [, wK, rK, UK, vK, sK] = null !== (XK = QK.exec(iK)) && void 0 !== XK ? XK : [];
        void 0 !== wK && WK(wK) && (0, pK.logClientLineFromEveryPage)(AK, {
          ...(0, aK.e)(),
          canvas: wK,
          what: rK,
          why: UK,
          frames: vK,
          ms: sK
        }), iK = null === KK || void 0 === KK || null === (VK = KK.Qk) || void 0 === VK ? void 0 : VK.call(KK)
      }
    }
  },
  44782: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      f: () => AK
    });
    var pK = iK(3196),
      aK = iK(140);

    function AK(KK, wK) {
      return null !== KK.gameSource && (0, pK.j)(wK, KK.gameSource)
    }

    function XK(KK, wK) {
      if (null === KK.gameSource || "" === KK.gameSource || null === wK) return !0;
      const iK = (0, aK.l)(wK) ? (0, aK.w)(wK) : null;
      return null !== iK && AK(KK, iK)
    }
  },
  44696: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => QK
    });
    var pK = iK(420);

    function aK(KK, wK) {
      const {
        width: iK,
        height: pK
      } = KK, aK = 32 - Math.clz32(Math.max(iK, pK)), XK = Array.from({
        length: aK
      }, ((KK, wK) => [Math.max(iK >> wK, 1), Math.max(pK >> wK, 1)])), VK = new Uint8Array(XK.reduce(((KK, wK) => {
        let [iK, pK] = wK;
        return KK + iK * pK * 4
      }), 0));
      let rK = KK.pixels,
        QK = XK[0],
        WK = 0;
      for (const [UK, vK] of XK.entries()) {
        const KK = VK.subarray(WK, WK + vK[0] * vK[1] * 4);
        0 !== UK || wK ? AK(rK, QK, KK, vK, wK) : KK.set(rK), rK = KK, QK = vK, WK += KK.length
      }
      return {
        width: iK,
        height: pK,
        texels: VK
      }
    }

    function AK(KK, wK, iK, pK, aK) {
      let [AK, XK] = wK, [VK, rK] = pK;
      const QK = new Float64Array(7),
        WK = (wK, iK, pK, aK) => {
          QK.fill(0);
          for (let XK = iK; XK < aK; XK++)
            for (let iK = wK; iK < pK; iK++) {
              const wK = 4 * (XK * AK + iK),
                pK = KK[wK + 3];
              QK[3] += pK;
              for (let iK = 0; iK < 3; iK++) QK[iK] += KK[wK + iK] * pK, QK[4 + iK] += KK[wK + iK]
            }
        },
        UK = (KK, wK, iK) => Math.floor(Math.max(KK, 0) * iK / wK),
        vK = (KK, wK, iK) => Math.min(Math.ceil((Math.min(KK, wK - 1) + 1) * iK / wK), iK);
      for (let sK = 0, jK = 0; sK < rK; sK++) {
        const [KK, wK] = [UK(sK, rK, XK), vK(sK, rK, XK)];
        for (let pK = 0; pK < VK; pK++, jK += 4) {
          const [tK, RK] = [UK(pK, VK, AK), vK(pK, VK, AK)], cK = (RK - tK) * (wK - KK);
          WK(tK, KK, RK, wK);
          let [PK, uK] = [QK[3], 0];
          if (iK[jK + 3] = Math.round(PK / cK), 0 === PK) {
            const [KK, wK, iK] = QK.subarray(4);
            aK && (WK(UK(pK - 2, VK, AK), UK(sK - 2, rK, XK), vK(pK + 2, VK, AK), vK(sK + 2, rK, XK)), PK = QK[3]), 0 === PK && (QK.set([KK, wK, iK], 4), [PK, uK] = [cK, 4])
          }
          for (let KK = 0; KK < 3; KK++) iK[jK + KK] = Math.round(QK[uK + KK] / PK)
        }
      }
    }
    var XK = iK(44704),
      VK = iK(42459);
    async function rK(KK) {
      const wK = await (0, XK.j)({
        Helmet: iK(44746),
        Chestplate: iK(44752),
        Gauntlets: iK(44756),
        Leggings: iK(44765),
        Boots: iK(44772)
      } [pK.e[KK]]);
      try {
        return (0, VK.o)(wK)
      } finally {
        wK.close()
      }
    }
    const QK = new class {
      constructor() {
        let KK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rK,
          wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : XK.r,
          iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : XK.o;
        this.decode = KK, this.register = wK, this.registerWithLevels = iK, this.decoded = new Map
      }
      warm() {
        for (let KK = 0; KK < pK.e.length; KK++) this.part(KK).catch((wK => {
          console.warn(`The grayscale armour ${pK.e[KK]} image didn't decode ahead of use`, wK)
        }))
      }
      async load(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const {
          width: AK,
          height: VK,
          pixels: rK
        } = await this.part(KK), QK = function(KK, wK) {
          const iK = new Uint8ClampedArray(KK.length);
          for (let pK = 0; pK < KK.length; pK += 4) iK[pK] = Math.round(KK[pK] * wK[0] / 255), iK[pK + 1] = Math.round(KK[pK + 1] * wK[1] / 255), iK[pK + 2] = Math.round(KK[pK + 2] * wK[2] / 255), iK[pK + 3] = KK[pK + 3];
          return iK
        }(rK, function(KK) {
          return [KK >>> 16 & 255, KK >>> 8 & 255, 255 & KK]
        }(wK)), WK = null === iK ? null : this.registerWithLevels((() => aK({
          width: AK,
          height: VK,
          pixels: new Uint8Array(QK.buffer)
        }, iK.bleed)));
        if (null !== WK) return WK;
        const UK = `grayscale armour ${pK.e[KK]}`,
          vK = () => createImageBitmap(new ImageData(QK, AK, VK), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          });
        let sK;
        try {
          sK = await vK()
        } catch (jK) {
          throw new XK.f("decode", UK, {
            cause: jK
          })
        }
        return {
          id: this.register(sK, new Uint8Array(QK.buffer), vK, UK),
          width: AK,
          height: VK
        }
      }
      part(KK) {
        const wK = this.decoded.get(KK);
        if (void 0 !== wK) return wK;
        const iK = this.decode(KK).catch((wK => {
          throw this.decoded.delete(KK), wK instanceof XK.f ? wK : new XK.f("decode", `grayscale armour ${pK.e[KK]}`, {
            cause: wK
          })
        }));
        return this.decoded.set(KK, iK), iK
      }
    }
  },
  44623: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => UK
    });
    var pK = iK(7557),
      aK = iK(977),
      AK = iK(36),
      XK = iK(970),
      VK = iK(6540),
      rK = iK(42197);
    const QK = "webGpuHiddenKills";

    function WK(KK, wK) {
      const iK = KK;
      return {
        lastKillAt: "number" === typeof(null === iK || void 0 === iK ? void 0 : iK.lastKillAt) && Number.isFinite(iK.lastKillAt) && iK.lastKillAt <= wK ? iK.lastKillAt : null,
        restoresAt: Array.isArray(null === iK || void 0 === iK ? void 0 : iK.restoresAt) ? iK.restoresAt.filter((KK => "number" === typeof KK && KK > wK - 864e5 && KK <= wK)) : []
      }
    }
    const UK = new class {
      constructor(KK) {
        this.deps = KK, this.enabled = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(KK, wK) {
        let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          pK = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.enabled ??= this.deps.on();
        let aK = null;
        "game" === iK && (aK = this.watch(wK, pK), this.gameFrameAt = wK), this.frameAt = wK;
        const AK = this.mark(wK, iK),
          {
            Vk: XK
          } = KK;
        return null === XK || void 0 === XK || XK(AK), aK
      }
      mark(KK, wK) {
        if (this.heldBack = null, this.frameHidden = !1, !this.enabled || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(KK) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== wK || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const iK = this.deps.wallNow(),
          pK = this.readLog(iK);
        return this.restoredCount >= 3 ? this.heldBack = "max" : pK.restoresAt.length >= 3 ? this.heldBack = "day" : null !== pK.lastKillAt && iK - pK.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(KK) {
        return (null === this.log || Math.abs(KK - this.log.readAt) >= 1e3) && (this.log = {
          log: WK(this.deps.readLog(), KK),
          readAt: KK
        }), this.log.log
      }
      noteKill(KK) {
        const wK = this.deps.wallNow(),
          {
            restoresAt: iK
          } = WK(this.deps.readLog(), wK),
          pK = {
            lastKillAt: wK,
            restoresAt: KK ? [...iK, wK] : iK
          };
        this.log = {
          log: pK,
          readAt: wK
        }, this.deps.writeLog(pK)
      }
      watch(KK, wK) {
        const {
          unshown: iK
        } = this;
        if (null !== iK && null === this.due) {
          const pK = this.deps.drewAt();
          null !== pK && pK > iK.since ? this.unshown = null : wK && !this.deps.pageHidden() && null !== this.gameFrameAt && (iK.shownMs += Math.min(Math.max(0, KK - this.gameFrameAt), 1e3), iK.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const pK = this.due;
        return null === pK || null !== this.fellBack ? null : (this.fellBack = pK, this.unshown = null, pK)
      }
      lost(KK, wK) {
        var iK, aK;
        this.lossCount++;
        const AK = !0 === this.enabled && !0 === (null === KK || void 0 === KK || null === (iK = (aK = KK).Yk) || void 0 === iK ? void 0 : iK.call(aK));
        var XK;
        (this.frameHidden && this.noteKill(AK), AK) ? (this.restoredCount++, this.unshown = {
          since: null !== (XK = this.frameAt) && void 0 !== XK ? XK : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== wK && (0, pK.p)(wK) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return AK
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var KK;
        return null !== (KK = this.fellBack) && void 0 !== KK ? KK : this.heldBack
      }
    }({
      on: VK.g,
      hidden: KK => "hidden" === (0, XK.l)((0, aK.g)(), KK),
      restoresSkipped: () => (0, rK.Q)(),
      adapterRestoreLost: () => (0, rK.O)(),
      drewAt: () => (0, aK.g)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, aK.f)(),
      wallNow: () => Date.now(),
      readLog: () => AK.f.getItem(QK),
      writeLog: KK => {
        AK.f.setItem(QK, KK)
      }
    })
  },
  44690: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => WK,
      g: () => YK,
      i: () => RK,
      k: () => cK,
      n: () => uK
    });
    var pK = iK(4155),
      aK = iK(1838),
      AK = iK(42392),
      XK = iK(42450),
      VK = iK(42444),
      rK = iK(44696),
      QK = iK(44704);
    const WK = 396,
      UK = 1,
      vK = 2,
      sK = 3,
      jK = 1,
      tK = 2,
      RK = {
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
      cK = {
        File: 0,
        Item: 1
      },
      PK = [15e3, 6e4];

    function uK(KK) {
      (0, XK.p)().catch((() => {}));
      let wK = null;
      return {
        glbUrl: KK,
        lifeformAtlasUrl: async KK => (await (0, XK.p)()).lifeformAtlasUrl(KK),
        armourAtlasUrl: async () => (await iK.e(9).then((() => iK(40069)))).armourAtlasUrl,
        capeUrl: async KK => (await (0, XK.p)()).capeUrl(KK),
        attachmentImageUrl: async KK => (await (0, XK.p)()).attachmentImageUrl(KK),
        blockImageUrl: async KK => (await (0, XK.p)()).blockImageUrl(KK),
        groupAtlasUrl: async KK => (await (0, XK.p)()).groupAtlasUrl(KK),
        particleTextureUrl: async KK => (await (0, XK.p)()).particleTextureUrl(KK),
        particleItemUrl: async KK => (wK ??= iK.e(53).then((() => iK(56190))).catch((KK => {
          throw wK = null, KK
        })), (await wK).particleItemUrl(KK))
      }
    }
    class YK {
      constructor(KK, wK) {
        var iK, pK, aK, AK, WK;
        let UK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = KK, this.onFailure = wK, this.loading = new Map, this.late = new Map, this.failed = new Set, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.Ij = !1;
        const vK = null !== (iK = UK.pace) && void 0 !== iK ? iK : VK.h,
          sK = null !== (pK = UK.load) && void 0 !== pK ? pK : (KK, wK, iK, pK) => (0, QK.k)(this, KK, UK.fetchImage, wK, iK, pK);
        this.load = (KK, wK, iK, pK) => vK((() => sK(KK, wK, iK, pK))), this.release = null !== (aK = UK.release) && void 0 !== aK ? aK : KK => {
          (0, QK.u)(this, KK)
        }, this.fetchFile = null !== (AK = UK.fetchFile) && void 0 !== AK ? AK : KK => (0, XK.i)(KK), this.greyscaleArmour = null !== (WK = UK.greyscaleArmour) && void 0 !== WK ? WK : rK.e, this.onLateAnswer = UK.onLateAnswer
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
      glbWritten(KK, wK) {
        this.glbWrittenImages.set(KK, JK(wK))
      }
      glbTaken(KK, wK) {
        const iK = this.glbWrittenImages.get(KK);
        this.glbWrittenImages.delete(KK), wK && this.setGlbImages(KK, void 0 !== iK && iK.length > 0 ? iK : void 0)
      }
      setGlbImages(KK, wK) {
        var iK;
        this.glbTakenCount.set(KK, (null !== (iK = this.glbTakenCount.get(KK)) && void 0 !== iK ? iK : 0) + 1), void 0 === wK ? this.glbImages.delete(KK) : this.glbImages.set(KK, wK);
        const pK = new Map;
        for (const aK of [this.loading, this.late])
          for (const [wK, {
              key: iK
            }] of aK) iK.kind === RK.Glb && iK.word === KK && pK.set(wK, iK);
        for (let aK = this.ready.length - 1; aK >= 0; aK--) {
          const {
            key: wK,
            id: iK
          } = this.ready[aK];
          wK.kind === RK.Glb && wK.word === KK && (this.ready.splice(aK, 1), null !== iK && (this.answered.delete(iK), this.release(iK)), pK.set(qK(wK), wK))
        }
        this.loadAgain(pK.values())
      }
      onEvent(KK) {
        if (this.Ij) return;
        const wK = new DataView(KK.buffer, KK.byteOffset, KK.byteLength);
        for (let iK = 0; iK + 8 <= KK.byteLength; iK += 8) {
          const KK = wK.getUint8(iK),
            pK = wK.getUint32(iK + 4, !0);
          if (KK === sK) {
            this.onReleased(pK);
            continue
          }
          const aK = wK.getUint8(iK + 3),
            AK = 0 === (aK & jK) ? void 0 : {
              bleed: 0 !== (aK & tK)
            },
            XK = {
              kind: wK.getUint8(iK + 1),
              index: wK.getUint8(iK + 2),
              word: pK,
              mips: AK
            };
          KK === UK ? this.want(XK) : KK === vK && (this.loading.delete(qK(XK)), this.forgetFailure(qK(XK)))
        }
      }
      onReleased(KK) {
        const wK = this.answered.get(KK);
        if (this.answered.delete(KK), this.release(KK), void 0 !== wK) {
          for (const KK of this.answered.values())
            if (qK(KK) === qK(wK)) return;
          this.forgetFailure(qK(wK))
        }
      }
      reload(KK, wK) {
        const iK = iK => KK.includes(iK.kind) && (void 0 === wK || wK(iK)),
          pK = new Map;
        for (const aK of this.answered.values()) iK(aK) && pK.set(qK(aK), aK);
        for (const aK of [this.loading, this.late])
          for (const [KK, {
              key: wK
            }] of aK) iK(wK) && pK.set(KK, wK);
        this.loadAgain(pK.values())
      }
      loadAgain(KK) {
        for (const wK of KK) this.loading.delete(qK(wK)), this.want(wK)
      }
      drain(KK) {
        if (null !== KK)
          for (; this.ready.length > 0;) {
            if (!KK(WK, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Ij = !0, this.loading.clear();
        for (const KK of this.late.keys()) this.forgetFailure(KK);
        this.failed.clear(), this.ready.length = 0;
        for (const KK of this.answered.keys()) this.release(KK);
        this.answered.clear()
      }
      want(KK) {
        const wK = qK(KK);
        if (this.loading.has(wK)) return;
        this.forgetFailure(wK);
        const iK = {
          key: KK
        };
        this.loading.set(wK, iK), this.loadKey(KK).then((pK => {
          this.Ij || this.loading.get(wK) !== iK ? this.release(pK.id) : (this.loading.delete(wK), this.answerLoaded(KK, pK))
        }), (pK => {
          if (this.Ij || this.loading.get(wK) !== iK) return;
          this.loading.delete(wK), this.onFailure({
            key: KK,
            error: pK
          });
          const aK = LK(pK);
          this.ready.push({
            record: NK(KK, aK, null),
            key: KK,
            id: null
          }), KK.kind !== RK.Particle && this.failed.add(wK), this.tryLater(KK, aK, 0)
        }))
      }
      answerLoaded(KK, wK) {
        this.failed.delete(qK(KK)), this.answered.set(wK.id, KK), this.ready.push({
          record: NK(KK, AK.c.Loaded, wK),
          key: KK,
          id: wK.id
        })
      }
      tryLater(KK, wK, iK) {
        const pK = qK(KK);
        if (hK.includes(wK) && this.failed.delete(pK), iK >= PK.length || HK.includes(wK) || KK.kind === RK.Particle) return;
        const aK = setTimeout((() => {
            this.loadKey(KK).then((wK => {
              var iK;
              this.late.get(pK) === AK ? (this.late.delete(pK), this.answerLoaded(KK, wK), null === (iK = this.onLateAnswer) || void 0 === iK || iK.call(this)) : this.release(wK.id)
            }), (wK => {
              this.late.get(pK) === AK && (this.late.delete(pK), this.tryLater(KK, LK(wK), iK + 1))
            }))
          }), PK[iK]),
          AK = {
            key: KK,
            timer: aK
          };
        this.late.set(pK, AK)
      }
      forgetFailure(KK) {
        var wK;
        this.failed.delete(KK), clearTimeout(null === (wK = this.late.get(KK)) || void 0 === wK ? void 0 : wK.timer), this.late.delete(KK)
      }
      async loadKey(KK) {
        var wK, iK = this;
        const pK = function(wK, pK) {
          var aK;
          let AK = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return iK.load(wK, pK, AK, null !== (aK = KK.mips) && void 0 !== aK ? aK : null)
        };
        switch (KK.kind) {
          case RK.Glb:
            return pK(await this.glbImage(KK), "none");
          case RK.LifeformAtlas:
            return pK(gK(await this.sources.lifeformAtlasUrl(KK.word), KK), "none", !0);
          case RK.ArmourAtlas:
            return pK(gK(await this.sources.armourAtlasUrl(), KK), "none");
          case RK.Cape:
            return pK(gK(await this.sources.capeUrl(KK.word), KK), "none");
          case RK.AttachmentImage:
            return pK(gK(await this.sources.attachmentImageUrl(KK.word), KK), "none");
          case RK.GroupAtlas:
            return pK(gK(await this.sources.groupAtlasUrl(KK.word), KK), "none");
          case RK.BlockImage:
            return pK(gK(await this.sources.blockImageUrl(KK.word), KK), "none");
          case RK.Particle:
            return pK(gK(await (KK.index === cK.Item ? this.sources.particleItemUrl(KK.word) : this.sources.particleTextureUrl(KK.word)), KK), "flipY");
          case RK.GreyscaleArmour:
            return this.greyscaleArmour.load(KK.index, KK.word, null !== (wK = KK.mips) && void 0 !== wK ? wK : null);
          default:
            throw new IK(AK.c.NoUrl, `image kind ${KK.kind}`)
        }
      }
      async glbImage(KK) {
        var wK;
        let iK = this.glbImages.get(KK.word);
        if (void 0 === iK) {
          const wK = this.glbTakenCount.get(KK.word),
            pK = gK(await this.sources.glbUrl(KK.word), KK);
          try {
            iK = JK(await this.fetchFile(pK))
          } catch (aK) {
            throw new QK.f("fetch", pK, {
              cause: aK
            })
          }
          this.glbTakenCount.get(KK.word) === wK && this.glbImages.set(KK.word, iK)
        }
        const pK = null === (wK = iK) || void 0 === wK ? void 0 : wK[KK.index];
        if (!pK) throw new IK(AK.c.NoImage, `image ${KK.index} of file ${2147483647&KK.word}`);
        return pK
      }
    }

    function qK(KK) {
      let {
        kind: wK,
        index: iK,
        word: pK
      } = KK;
      return `${wK}:${iK}:${pK}`
    }

    function gK(KK, wK) {
      if (null === KK) throw new IK(AK.c.NoUrl, `no URL for image ${qK(wK)}`);
      return KK
    }
    class IK extends Error {
      constructor(KK, wK) {
        super(`${wK} is missing`), this.status = KK, this.name = "MissingImageError"
      }
    }

    function LK(KK) {
      if (KK instanceof IK) return KK.status;
      const wK = !(KK instanceof QK.f);
      if (wK && !(0, aK.f)(KK)) return AK.c.Other;
      if (!wK && "decode" === KK.stage) return AK.c.Decode;
      const iK = wK ? null : KK.cause;
      return iK instanceof pK.d ? iK.retryable ? AK.c.HttpServer : AK.c.HttpRefused : "onLine" in navigator && !navigator.onLine ? AK.c.Offline : wK ? AK.c.mU : iK instanceof pK.i ? AK.c.Stalled : AK.c.Fetch
    }
    const HK = [AK.c.HttpRefused, AK.c.NoUrl, AK.c.NoImage, AK.c.Other],
      hK = [AK.c.NoUrl, AK.c.NoImage];

    function NK(KK, wK, iK) {
      var pK, aK, AK;
      const XK = new Uint8Array(16),
        VK = new DataView(XK.buffer);
      return VK.setUint8(0, KK.kind), VK.setUint8(1, KK.index), VK.setUint8(2, wK), VK.setUint32(4, KK.word, !0), VK.setUint32(8, null !== (pK = null === iK || void 0 === iK ? void 0 : iK.id) && void 0 !== pK ? pK : 0, !0), VK.setUint16(12, Math.min(null !== (aK = null === iK || void 0 === iK ? void 0 : iK.width) && void 0 !== aK ? aK : 0, 65535), !0), VK.setUint16(14, Math.min(null !== (AK = null === iK || void 0 === iK ? void 0 : iK.height) && void 0 !== AK ? AK : 0, 65535), !0), XK
    }
    const bK = 1179937895,
      CK = 1313821514,
      DK = 5130562;

    function JK(KK) {
      var wK;
      const iK = new DataView(KK.buffer, KK.byteOffset, KK.byteLength);
      if (KK.byteLength < 20 || iK.getUint32(0, !0) !== bK || iK.getUint32(16, !0) !== CK) return [];
      let pK, aK = 20 + iK.getUint32(12, !0);
      try {
        pK = JSON.parse((new TextDecoder).decode(KK.subarray(20, aK)))
      } catch {
        return []
      }
      for (; aK + 8 <= KK.byteLength && iK.getUint32(aK + 4, !0) !== DK;) aK += 8 + iK.getUint32(aK, !0);
      const AK = null !== (wK = pK.images) && void 0 !== wK ? wK : [];
      if (0 === AK.length || aK + 8 > KK.byteLength) return AK.map((() => null));
      const XK = KK.subarray(aK + 8, Math.min(KK.byteLength, aK + 8 + iK.getUint32(aK, !0)));
      return AK.map((KK => {
        var wK, iK, aK;
        const AK = void 0 === KK.bufferView || null === (wK = pK.bufferViews) || void 0 === wK ? void 0 : wK[KK.bufferView];
        if (!AK || 0 !== (null !== (iK = AK.buffer) && void 0 !== iK ? iK : 0) || void 0 === AK.byteLength) return null;
        const VK = null !== (aK = AK.byteOffset) && void 0 !== aK ? aK : 0,
          rK = VK + AK.byteLength;
        return rK <= XK.byteLength ? XK.slice(VK, rK) : null
      }))
    }
  },
  44629: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK
    });
    var pK = iK(1238),
      aK = iK(977),
      AK = iK(970),
      XK = iK(42481);
    const VK = new class {
      constructor(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.report = KK, this.now = wK, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
      }
      setGameInView(KK) {
        this.gameInView = KK
      }
      watch(KK, wK) {
        this.watched.has(KK) || (this.watched.add(KK), KK.addEventListener("webglcontextlost", (() => {
          this.watched.has(KK) && this.lost(wK())
        })), KK.addEventListener("webglcontextrestored", (() => {
          this.watched.has(KK) && this.restored()
        })))
      }
      drop(KK) {
        this.watched.delete(KK)
      }
      lost(KK, wK, iK) {
        var VK;
        if (this.gameInView()) return void(this.pending = null);
        const rK = KK === XK.b.webgpu;
        if (rK && (null === (VK = this.pending) || void 0 === VK ? void 0 : VK.backend) === KK && void 0 === wK) return;
        const QK = (0, pK.r)() ? "loading" : "home";
        this.pending = {
          atMs: this.now(),
          place: QK,
          backend: KK
        }, this.report({
          what: "lost",
          place: QK,
          backend: KK,
          page: (0, AK.l)(rK ? (0, aK.g)() : null),
          browserMessage: wK,
          reason: iK
        })
      }
      drew() {
        null !== this.pending && this.pending.backend === XK.b.webgpu && this.restored()
      }
      restored() {
        const {
          pending: KK
        } = this;
        null !== KK && (this.pending = null, this.report({
          what: "restored",
          place: KK.place,
          backend: KK.backend,
          afterMs: this.now() - KK.atMs
        }))
      }
    }((KK => {
      Promise.resolve().then((() => iK(42292))).then((wK => {
        let {
          sendOffGameLoss: iK
        } = wK;
        iK(KK)
      }), (KK => {
        console.warn("A graphics loss outside a game couldn't be counted", KK)
      }))
    }))
  },
  44778: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      g: () => AK,
      i: () => UK,
      m: () => XK
    });
    var pK = iK(44690),
      aK = iK(42450);
    const AK = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(KK) {
        this.change((() => {
          this.page = KK
        }))
      }
      setSessionFiles(KK) {
        const wK = void 0 !== this.session && void 0 === KK;
        if (this.change((() => {
            this.session = KK
          })), wK)
          for (const iK of [...this.pageListeners]) iK()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(KK) {
        return this.pageListeners.add(KK), () => {
          this.pageListeners.delete(KK)
        }
      }
      setFollower(KK) {
        this.follower = KK, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const KK of [...this.wantedListeners]) KK();
        this.startFollower()
      }
      onWanted(KK) {
        return this.wantedListeners.add(KK), () => {
          this.wantedListeners.delete(KK)
        }
      }
      onChange(KK) {
        return this.listeners.add(KK), () => {
          this.listeners.delete(KK)
        }
      }
      startFollower() {
        const KK = this.follower;
        this.isWanted && null !== KK && (this.follower = null, KK((() => {
          this.follower = KK
        })))
      }
      change(KK) {
        const wK = this.current;
        if (KK(), this.current !== wK)
          for (const iK of this.listeners) iK()
      }
    };

    function XK(KK, wK) {
      return {
        ...KK,
        armourAtlasUrl: () => {
          var iK, pK;
          return null !== (iK = null === (pK = wK()) || void 0 === pK ? void 0 : pK.armourAtlasUrl()) && void 0 !== iK ? iK : KK.armourAtlasUrl()
        },
        lifeformAtlasUrl: iK => rK(wK(), (KK => KK.LIFEFORM_ATLAS_PATHS[iK]), (() => KK.lifeformAtlasUrl(iK))),
        groupAtlasUrl: iK => rK(wK(), (KK => KK.GROUP_ATLAS_PATHS[iK]), (() => KK.groupAtlasUrl(iK))),
        particleItemUrl: pK => QK(wK(), (async () => {
          const KK = await iK.e(53).then((() => iK(56190))).catch((() => null));
          return (null === KK || void 0 === KK ? void 0 : KK.particleItemSprite(pK)) || null
        }), (() => KK.particleItemUrl(pK))),
        blockImageUrl: iK => QK(wK(), (async () => {
          var KK, wK;
          return null !== (KK = null === (wK = await VK()) || void 0 === wK ? void 0 : wK.blockImageName(iK)) && void 0 !== KK ? KK : null
        }), (() => KK.blockImageUrl(iK)))
      }
    }

    function VK() {
      return (0, aK.p)().catch((() => null))
    }

    function rK(KK, wK, iK) {
      return QK(KK, (async () => {
        var KK;
        const iK = await VK(),
          pK = null === iK ? null : wK(iK),
          aK = null !== (KK = null === pK || void 0 === pK ? void 0 : pK.slice(pK.lastIndexOf("/") + 1)) && void 0 !== KK ? KK : null;
        return "Player_Atlas" === aK ? null : aK
      }), iK)
    }
    async function QK(KK, wK, iK) {
      if (null !== KK) {
        const iK = await wK(),
          pK = null === iK ? null : KK.textureUrl(iK);
        if (null !== pK) return pK
      }
      return iK()
    }
    const WK = 0;

    function UK(KK) {
      const wK = [pK.i.ArmourAtlas, pK.i.LifeformAtlas, pK.i.GroupAtlas, pK.i.BlockImage, pK.i.Particle];
      KK.reload(wK, (KK => {
        switch (KK.kind) {
          case pK.i.Particle:
            return KK.index === pK.k.Item;
          case pK.i.LifeformAtlas:
            return KK.word !== WK;
          default:
            return !0
        }
      }))
    }
  },
  44604: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK,
      f: () => VK,
      j: () => aK,
      n: () => AK
    });
    const pK = 1e3;

    function aK() {
      rK((() => {
        window.location.reload()
      }))
    }

    function AK() {
      return new Promise((() => {}))
    }

    function XK(KK) {
      rK((() => {
        window.location.replace(KK(window.location.href))
      }))
    }

    function VK(KK) {
      Promise.resolve().then((() => iK(102))).then((wK => {
        let {
          currentUrl: iK
        } = wK;
        XK((() => iK.mergeSearchParamsInto(KK)))
      }), (() => {
        XK((() => KK))
      }))
    }

    function rK(KK) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => iK(2477))).then((wK => {
        let {
          prepareForUnloadWithoutConfirmation: iK
        } = wK;
        try {
          iK()
        } catch (pK) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", pK), window.onbeforeunload = null
        }
        KK()
      }), (() => {
        window.onbeforeunload = null, KK()
      })) : KK()
    }
  },
  42053: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => hK,
      E: () => NK,
      I: () => gK,
      J: () => LK,
      c: () => JK,
      e: () => uK,
      i: () => DK,
      m: () => HK,
      q: () => qK,
      s: () => IK,
      t: () => YK,
      x: () => MK
    });
    var pK = iK(7867);
    const aK = 30,
      AK = 4,
      XK = 10,
      VK = 5,
      rK = 3;
    let QK = 0,
      WK = [],
      UK = !1,
      vK = !1,
      sK = null,
      jK = !1,
      tK = Number.NEGATIVE_INFINITY,
      RK = [],
      cK = [],
      PK = [];

    function uK() {
      0 === QK && (UK = !1, vK = !1, sK = null, jK = !1), QK++;
      let KK = !1;
      return () => {
        KK || (KK = !0, QK--)
      }
    }

    function YK() {
      var KK;
      let wK = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : aK,
        iK = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      QK + WK.length === 0 && (UK = !1);
      const pK = {
        fps: wK,
        costAware: null !== (KK = iK.costAware) && void 0 !== KK && KK
      };
      return pK.costAware && !WK.some(bK) && (cK = []), WK.push(pK), () => {
        const KK = WK.indexOf(pK);
        KK >= 0 && WK.splice(KK, 1)
      }
    }

    function qK(KK) {
      KK && !vK && (vK = !0, sK = performance.now())
    }

    function gK() {
      return sK
    }

    function IK(KK) {
      jK = KK
    }

    function LK() {
      return jK
    }

    function HK(KK) {
      UK = KK
    }

    function hK() {
      return QK > 0
    }

    function NK(KK) {
      if ((0, pK.d)(KK), QK + WK.length > 0) {
        const wK = CK() ? cK.length < rK ? 0 : Math.min(...cK) : 0;
        if (UK || KK - tK < function(KK, wK) {
            return Math.max(1e3 / KK, XK * wK)
          }(Math.min(QK > 0 ? aK : 1 / 0, ...WK.map((KK => KK.fps))), wK) - AK) return !1
      }
      return tK = KK, !0
    }

    function bK(KK) {
      return KK.costAware
    }

    function CK() {
      return 0 === QK && WK.length > 0 && WK.every(bK)
    }

    function DK() {
      const KK = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return PK.push(KK), () => (PK = PK.filter((wK => wK !== KK)), KK)
    }

    function JK(KK) {
      return RK.push(KK), () => {
        RK = RK.filter((wK => wK !== KK))
      }
    }

    function MK(KK) {
      CK() && (cK.push(KK), cK.length > VK && cK.shift());
      for (const pK of PK) pK.draws++, pK.costMs += KK, pK.maxMs = Math.max(pK.maxMs, KK);
      if (0 === RK.length) return;
      const wK = RK;
      RK = [];
      for (const pK of wK) try {
        pK()
      } catch (iK) {
        console.warn("[bloxd-previews] an after-draw callback threw", iK)
      }
    }
  },
  44780: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => AK
    });
    var pK = iK(44782),
      aK = iK(44778);
    const AK = new class {
      constructor(KK) {
        this.pack = KK, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, KK.onWanted((() => {
          this.release()
        }))
      }
      setGame(KK) {
        if (void 0 === KK && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const wK = this.inGame();
        if (this.game = KK, this.update(), this.inGame() !== wK)
          for (const iK of this.gameListeners) iK()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(KK) {
        return this.gameListeners.add(KK), () => {
          this.gameListeners.delete(KK)
        }
      }
      unwantedLeave(KK) {
        KK && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(KK) {
        null !== KK && KK === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const KK = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, KK && this.setGame(void 0)
      }
      setSettled(KK) {
        this.settle = KK, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, pK.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(aK.g)
  },
  44772: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44752: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44756: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44746: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44765: KK => {
    KK.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);