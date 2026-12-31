export const id = 314;
export const ids = [314];
export const modules = {
  45294: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU
    });
    var EU = aU(1718),
      cU = aU(1297);
    const XU = "canvas gave no texture",
      dU = 8,
      HU = 5,
      sU = "canvasTextureLines",
      hU = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;

    function DU(UU) {
      try {
        var pU;
        const aU = Number(null !== (pU = sessionStorage.getItem(sU)) && void 0 !== pU ? pU : 0);
        return aU < ("preview" === UU ? HU : dU) && (sessionStorage.setItem(sU, String(aU + 1)), !0)
      } catch {
        return !1
      }
    }

    function vU(UU) {
      var pU;
      let aU = null === UU || void 0 === UU || null === (pU = UU.dJ) || void 0 === pU ? void 0 : pU.call(UU);
      for (; void 0 !== aU;) {
        var dU, HU;
        const [, pU, sU, vU, AU, nU] = null !== (dU = hU.exec(aU)) && void 0 !== dU ? dU : [];
        void 0 !== pU && DU(pU) && (0, EU.logClientLineFromEveryPage)(XU, {
          ...(0, cU.c)(),
          canvas: pU,
          what: sU,
          why: vU,
          frames: AU,
          ms: nU
        }), aU = null === UU || void 0 === UU || null === (HU = UU.dJ) || void 0 === HU ? void 0 : HU.call(UU)
      }
    }
  },
  45279: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU,
      c: () => XU
    });
    var EU = aU(3255),
      cU = aU(144);

    function XU(UU, pU) {
      return null !== UU.gameSource && (0, EU.q)(pU, UU.gameSource)
    }

    function dU(UU, pU) {
      if (null === UU.gameSource || "" === UU.gameSource || null === pU) return !0;
      const aU = (0, cU.i)(pU) ? (0, cU.s)(pU) : null;
      return null !== aU && XU(UU, aU)
    }
  },
  45199: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => vU
    });
    var EU = aU(438);

    function cU(UU, pU) {
      const {
        width: aU,
        height: EU
      } = UU, cU = 32 - Math.clz32(Math.max(aU, EU)), dU = Array.from({
        length: cU
      }, ((UU, pU) => [Math.max(aU >> pU, 1), Math.max(EU >> pU, 1)])), HU = new Uint8Array(dU.reduce(((UU, pU) => {
        let [aU, EU] = pU;
        return UU + aU * EU * 4
      }), 0));
      let sU = UU.pixels,
        hU = dU[0],
        DU = 0;
      for (const [vU, AU] of dU.entries()) {
        const UU = HU.subarray(DU, DU + AU[0] * AU[1] * 4);
        0 !== vU || pU ? XU(sU, hU, UU, AU, pU) : UU.set(sU), sU = UU, hU = AU, DU += UU.length
      }
      return {
        width: aU,
        height: EU,
        texels: HU
      }
    }

    function XU(UU, pU, aU, EU, cU) {
      let [XU, dU] = pU, [HU, sU] = EU;
      const hU = new Float64Array(7),
        DU = (pU, aU, EU, cU) => {
          hU.fill(0);
          for (let dU = aU; dU < cU; dU++)
            for (let aU = pU; aU < EU; aU++) {
              const pU = 4 * (dU * XU + aU),
                EU = UU[pU + 3];
              hU[3] += EU;
              for (let aU = 0; aU < 3; aU++) hU[aU] += UU[pU + aU] * EU, hU[4 + aU] += UU[pU + aU]
            }
        },
        vU = (UU, pU, aU) => Math.floor(Math.max(UU, 0) * aU / pU),
        AU = (UU, pU, aU) => Math.min(Math.ceil((Math.min(UU, pU - 1) + 1) * aU / pU), aU);
      for (let nU = 0, MU = 0; nU < sU; nU++) {
        const [UU, pU] = [vU(nU, sU, dU), AU(nU, sU, dU)];
        for (let EU = 0; EU < HU; EU++, MU += 4) {
          const [KU, VU] = [vU(EU, HU, XU), AU(EU, HU, XU)], bU = (VU - KU) * (pU - UU);
          DU(KU, UU, VU, pU);
          let [CU, rU] = [hU[3], 0];
          if (aU[MU + 3] = Math.round(CU / bU), 0 === CU) {
            const [UU, pU, aU] = hU.subarray(4);
            cU && (DU(vU(EU - 2, HU, XU), vU(nU - 2, sU, dU), AU(EU + 2, HU, XU), AU(nU + 2, sU, dU)), CU = hU[3]), 0 === CU && (hU.set([UU, pU, aU], 4), [CU, rU] = [bU, 4])
          }
          for (let UU = 0; UU < 3; UU++) aU[MU + UU] = Math.round(hU[rU + UU] / CU)
        }
      }
    }
    var dU = aU(43009),
      HU = aU(45206);

    function sU(UU, pU) {
      const aU = new Uint8ClampedArray(UU.length);
      for (let EU = 0; EU < UU.length; EU += 4) aU[EU] = Math.round(UU[EU] * pU[0] / 255), aU[EU + 1] = Math.round(UU[EU + 1] * pU[1] / 255), aU[EU + 2] = Math.round(UU[EU + 2] * pU[2] / 255), aU[EU + 3] = UU[EU + 3];
      return aU
    }

    function hU(UU) {
      return [UU >>> 16 & 255, UU >>> 8 & 255, 255 & UU]
    }
    async function DU(UU) {
      return (0, dU.c)((() => (0, HU.n)({
        Helmet: aU(45249),
        Chestplate: aU(45252),
        Gauntlets: aU(45255),
        Leggings: aU(45257),
        Boots: aU(45261)
      } [EU.b[UU]])))
    }
    const vU = new class {
      constructor() {
        let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : DU,
          pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : HU.x,
          aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : HU.t;
        this.decode = UU, this.register = pU, this.registerWithLevels = aU, this.decoded = new Map
      }
      warm() {
        for (let UU = 0; UU < EU.b.length; UU++) this.part(UU).catch((pU => {
          console.warn(`The grayscale armour ${EU.b[UU]} image didn't decode ahead of use`, pU)
        }))
      }
      async load(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const {
          width: XU,
          height: dU,
          pixels: DU
        } = await this.part(UU), vU = sU(DU, hU(pU)), AU = null === aU ? null : this.registerWithLevels((() => cU({
          width: XU,
          height: dU,
          pixels: new Uint8Array(vU.buffer)
        }, aU.bleed)));
        if (null !== AU) return AU;
        const nU = `grayscale armour ${EU.b[UU]}`,
          MU = () => createImageBitmap(new ImageData(vU, XU, dU), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          });
        let KU;
        try {
          KU = await MU()
        } catch (VU) {
          throw new HU.h("decode", nU, {
            cause: VU
          })
        }
        return {
          id: this.register(KU, new Uint8Array(vU.buffer), MU, nU),
          width: XU,
          height: dU
        }
      }
      part(UU) {
        const pU = this.decoded.get(UU);
        if (void 0 !== pU) return pU;
        const aU = this.decode(UU).catch((pU => {
          throw this.decoded.delete(UU), pU instanceof HU.h ? pU : new HU.h("decode", `grayscale armour ${EU.b[UU]}`, {
            cause: pU
          })
        }));
        return this.decoded.set(UU, aU), aU
      }
    }
  },
  45125: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU,
      d: () => DU
    });
    var EU = aU(7674),
      cU = aU(1045),
      XU = aU(43),
      dU = aU(1041),
      HU = aU(6707),
      sU = aU(42715);
    const hU = "webGpuHiddenKills";

    function DU(UU, pU, aU) {
      return aU || 0 !== (null === UU || void 0 === UU ? void 0 : UU.terrainCompiling) ? "waiting" : UU.terrainOpaque + UU.terrainTransparent > 0 ? "ground" : 0 === pU ? "empty" : "waiting"
    }

    function vU(UU, pU) {
      const aU = UU;
      return {
        lastKillAt: "number" === typeof(null === aU || void 0 === aU ? void 0 : aU.lastKillAt) && Number.isFinite(aU.lastKillAt) && aU.lastKillAt <= pU ? aU.lastKillAt : null,
        restoresAt: Array.isArray(null === aU || void 0 === aU ? void 0 : aU.restoresAt) ? aU.restoresAt.filter((UU => "number" === typeof UU && UU > pU - 864e5 && UU <= pU)) : []
      }
    }
    const AU = new class {
      constructor(UU) {
        this.deps = UU, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.drawFrameAt = null, this.frameHidden = !1, this.log = null, this.awaited = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(UU, pU) {
        let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          cU = null;
        "game" === aU && (cU = this.watch(pU, EU), EU && (this.drawFrameAt = pU)), this.frameAt = pU;
        const XU = this.mark(pU, aU),
          {
            FQ: dU
          } = UU;
        return null === dU || void 0 === dU || dU(XU), cU
      }
      mark(UU, pU) {
        if (this.heldBack = null, this.frameHidden = !1, !this.deps.inArm() || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(UU) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !0 !== this.deps.on() || !this.frameHidden || "game" !== pU || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const aU = this.deps.wallNow(),
          EU = this.readLog(aU);
        return this.restoredCount >= 3 ? this.heldBack = "max" : EU.restoresAt.length >= 3 ? this.heldBack = "day" : null !== EU.lastKillAt && aU - EU.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(UU) {
        return (null === this.log || Math.abs(UU - this.log.readAt) >= 1e3) && (this.log = {
          log: vU(this.deps.readLog(), UU),
          readAt: UU
        }), this.log.log
      }
      noteKill(UU) {
        const pU = this.deps.wallNow(),
          {
            restoresAt: aU
          } = vU(this.deps.readLog(), pU),
          EU = {
            lastKillAt: pU,
            restoresAt: UU ? [...aU, pU] : aU
          };
        this.log = {
          log: EU,
          readAt: pU
        }, this.deps.writeLog(EU)
      }
      watch(UU, pU) {
        const aU = this.awaited;
        null !== aU && null === this.due && pU && !this.deps.pageHidden() && null !== this.drawFrameAt && (aU.shownMs += Math.min(Math.max(0, UU - this.drawFrameAt), 1e3), null === aU.firstFrameMs && aU.shownMs >= 1e4 && (this.due = "unshown"));
        const EU = this.due;
        return null === EU || null !== this.fellBack ? null : (this.fellBack = EU, this.awaited = null, EU)
      }
      lost(UU, pU) {
        var aU, cU;
        this.lossCount++;
        const XU = !0 === this.deps.on() && !0 === (null === UU || void 0 === UU || null === (aU = (cU = UU).KJ) || void 0 === aU ? void 0 : aU.call(cU));
        var dU;
        (this.frameHidden && this.noteKill(XU), XU) ? (this.restoredCount++, this.awaited = {
          since: null !== (dU = this.frameAt) && void 0 !== dU ? dU : 0,
          shownMs: 0,
          firstFrameMs: null,
          emptyFromMs: null
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== pU && (0, EU.n)(pU) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return XU
      }
      gameDrew(UU, pU) {
        var aU, EU;
        const cU = this.awaited;
        if (null === cU || null !== this.due || UU <= cU.since) return null;
        const {
          shownMs: XU
        } = cU;
        cU.firstFrameMs ??= XU, cU.emptyFromMs = "empty" === pU ? null !== (aU = cU.emptyFromMs) && void 0 !== aU ? aU : XU : null;
        const dU = XU >= 15e3,
          HU = XU - (null !== (EU = cU.emptyFromMs) && void 0 !== EU ? EU : XU) >= 1e3;
        return "waiting" !== pU && ("empty" !== pU || dU && HU) ? (this.awaited = null, {
          firstFrameMs: cU.firstFrameMs,
          endMs: XU,
          view: pU
        }) : (this.due = dU ? "no_ground" : null, null)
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
        var UU;
        return null !== this.fellBack || null === this.awaited ? null !== (UU = this.fellBack) && void 0 !== UU ? UU : this.heldBack : null === this.awaited.firstFrameMs ? "unshown" : "no_ground"
      }
    }({
      inArm: HU.e,
      on: HU.k,
      hidden: UU => "hidden" === (0, dU.k)((0, cU.i)(), UU),
      restoresSkipped: () => (0, sU.X)(),
      adapterRestoreLost: () => (0, sU.U)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, cU.f)(),
      wallNow: () => Date.now(),
      readLog: () => XU.g.getItem(hU),
      writeLog: UU => {
        XU.g.setItem(hU, UU)
      }
    })
  },
  45193: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      h: () => TU,
      k: () => VU,
      l: () => bU,
      n: () => rU
    });
    var EU = aU(4233),
      cU = aU(1882),
      XU = aU(42935),
      dU = aU(42990),
      HU = aU(42982),
      sU = aU(45199),
      hU = aU(45206);
    const DU = 396,
      vU = 1,
      AU = 2,
      nU = 3,
      MU = 1,
      KU = 2,
      VU = {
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
      bU = {
        File: 0,
        Item: 1
      },
      CU = [15e3, 6e4];

    function rU(UU) {
      (0, dU.r)().catch((() => {}));
      let pU = null;
      return {
        glbUrl: UU,
        lifeformAtlasUrl: async UU => (await (0, dU.r)()).lifeformAtlasUrl(UU),
        armourAtlasUrl: async () => (await aU.e(9).then((() => aU(40599)))).armourAtlasUrl,
        capeUrl: async UU => (await (0, dU.r)()).capeUrl(UU),
        attachmentImageUrl: async UU => (await (0, dU.r)()).attachmentImageUrl(UU),
        blockImageUrl: async UU => (await (0, dU.r)()).blockImageUrl(UU),
        groupAtlasUrl: async UU => (await (0, dU.r)()).groupAtlasUrl(UU),
        particleTextureUrl: async UU => (await (0, dU.r)()).particleTextureUrl(UU),
        particleItemUrl: async UU => (pU ??= aU.e(53).then((() => aU(56661))).catch((UU => {
          throw pU = null, UU
        })), (await pU).particleItemUrl(UU))
      }
    }
    class TU {
      constructor(UU, pU) {
        var aU, EU, cU, XU, DU;
        let vU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = UU, this.onFailure = pU, this.loading = new Map, this.late = new Map, this.failed = new Set, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.gM = !1;
        const AU = null !== (aU = vU.pace) && void 0 !== aU ? aU : HU.f,
          nU = null !== (EU = vU.load) && void 0 !== EU ? EU : (UU, pU, aU, EU) => (0, hU.p)(this, UU, vU.fetchImage, pU, aU, EU);
        this.load = (UU, pU, aU, EU) => AU((() => nU(UU, pU, aU, EU))), this.release = null !== (cU = vU.release) && void 0 !== cU ? cU : UU => {
          (0, hU.B)(this, UU)
        }, this.fetchFile = null !== (XU = vU.fetchFile) && void 0 !== XU ? XU : UU => (0, dU.k)(UU), this.greyscaleArmour = null !== (DU = vU.greyscaleArmour) && void 0 !== DU ? DU : sU.e, this.onLateAnswer = vU.onLateAnswer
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
      glbWritten(UU, pU) {
        this.glbWrittenImages.set(UU, zU(pU))
      }
      glbTaken(UU, pU) {
        const aU = this.glbWrittenImages.get(UU);
        this.glbWrittenImages.delete(UU), pU && this.setGlbImages(UU, void 0 !== aU && aU.length > 0 ? aU : void 0)
      }
      setGlbImages(UU, pU) {
        var aU;
        this.glbTakenCount.set(UU, (null !== (aU = this.glbTakenCount.get(UU)) && void 0 !== aU ? aU : 0) + 1), void 0 === pU ? this.glbImages.delete(UU) : this.glbImages.set(UU, pU);
        const EU = new Map;
        for (const cU of [this.loading, this.late])
          for (const [pU, {
              key: aU
            }] of cU) aU.kind === VU.Glb && aU.word === UU && EU.set(pU, aU);
        for (let cU = this.ready.length - 1; cU >= 0; cU--) {
          const {
            key: pU,
            id: aU
          } = this.ready[cU];
          pU.kind === VU.Glb && pU.word === UU && (this.ready.splice(cU, 1), null !== aU && (this.answered.delete(aU), this.release(aU)), EU.set(fU(pU), pU))
        }
        this.loadAgain(EU.values())
      }
      onEvent(UU) {
        if (this.gM) return;
        const pU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
        for (let aU = 0; aU + 8 <= UU.byteLength; aU += 8) {
          const UU = pU.getUint8(aU),
            EU = pU.getUint32(aU + 4, !0);
          if (UU === nU) {
            this.onReleased(EU);
            continue
          }
          const cU = pU.getUint8(aU + 3),
            XU = 0 === (cU & MU) ? void 0 : {
              bleed: 0 !== (cU & KU)
            },
            dU = {
              kind: pU.getUint8(aU + 1),
              index: pU.getUint8(aU + 2),
              word: EU,
              mips: XU
            };
          UU === vU ? this.want(dU) : UU === AU && (this.loading.delete(fU(dU)), this.forgetFailure(fU(dU)))
        }
      }
      onReleased(UU) {
        const pU = this.answered.get(UU);
        if (this.answered.delete(UU), this.release(UU), void 0 !== pU) {
          for (const UU of this.answered.values())
            if (fU(UU) === fU(pU)) return;
          this.forgetFailure(fU(pU))
        }
      }
      reload(UU, pU) {
        const aU = aU => UU.includes(aU.kind) && (void 0 === pU || pU(aU)),
          EU = new Map;
        for (const cU of this.answered.values()) aU(cU) && EU.set(fU(cU), cU);
        for (const cU of [this.loading, this.late])
          for (const [UU, {
              key: pU
            }] of cU) aU(pU) && EU.set(UU, pU);
        this.loadAgain(EU.values())
      }
      loadAgain(UU) {
        for (const pU of UU) this.loading.delete(fU(pU)), this.want(pU)
      }
      drain(UU) {
        if (null !== UU)
          for (; this.ready.length > 0;) {
            if (!UU(DU, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.gM = !0, this.loading.clear();
        for (const UU of this.late.keys()) this.forgetFailure(UU);
        this.failed.clear(), this.ready.length = 0;
        for (const UU of this.answered.keys()) this.release(UU);
        this.answered.clear()
      }
      want(UU) {
        const pU = fU(UU);
        if (this.loading.has(pU)) return;
        this.forgetFailure(pU);
        const aU = {
          key: UU
        };
        this.loading.set(pU, aU), this.loadKey(UU).then((EU => {
          this.gM || this.loading.get(pU) !== aU ? this.release(EU.id) : (this.loading.delete(pU), this.answerLoaded(UU, EU))
        }), (EU => {
          if (this.gM || this.loading.get(pU) !== aU) return;
          this.loading.delete(pU), this.onFailure({
            key: UU,
            error: EU
          });
          const cU = lU(EU);
          this.ready.push({
            record: PU(UU, cU, null),
            key: UU,
            id: null
          }), UU.kind !== VU.Particle && this.failed.add(pU), this.tryLater(UU, cU, 0)
        }))
      }
      answerLoaded(UU, pU) {
        this.failed.delete(fU(UU)), this.answered.set(pU.id, UU), this.ready.push({
          record: PU(UU, XU.c.Loaded, pU),
          key: UU,
          id: pU.id
        })
      }
      tryLater(UU, pU, aU) {
        const EU = fU(UU);
        if (FU.includes(pU) && this.failed.delete(EU), aU >= CU.length || RU.includes(pU) || UU.kind === VU.Particle) return;
        const cU = setTimeout((() => {
            this.loadKey(UU).then((pU => {
              var aU;
              this.late.get(EU) === XU ? (this.late.delete(EU), this.answerLoaded(UU, pU), null === (aU = this.onLateAnswer) || void 0 === aU || aU.call(this)) : this.release(pU.id)
            }), (pU => {
              this.late.get(EU) === XU && (this.late.delete(EU), this.tryLater(UU, lU(pU), aU + 1))
            }))
          }), CU[aU]),
          XU = {
            key: UU,
            timer: cU
          };
        this.late.set(EU, XU)
      }
      forgetFailure(UU) {
        var pU;
        this.failed.delete(UU), clearTimeout(null === (pU = this.late.get(UU)) || void 0 === pU ? void 0 : pU.timer), this.late.delete(UU)
      }
      async loadKey(UU) {
        var pU, aU = this;
        const EU = function(pU, EU) {
          var cU;
          let XU = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return aU.load(pU, EU, XU, null !== (cU = UU.mips) && void 0 !== cU ? cU : null)
        };
        switch (UU.kind) {
          case VU.Glb:
            return EU(await this.glbImage(UU), "none");
          case VU.LifeformAtlas:
            return EU(WU(await this.sources.lifeformAtlasUrl(UU.word), UU), "none", !0);
          case VU.ArmourAtlas:
            return EU(WU(await this.sources.armourAtlasUrl(), UU), "none");
          case VU.Cape:
            return EU(WU(await this.sources.capeUrl(UU.word), UU), "none");
          case VU.AttachmentImage:
            return EU(WU(await this.sources.attachmentImageUrl(UU.word), UU), "none");
          case VU.GroupAtlas:
            return EU(WU(await this.sources.groupAtlasUrl(UU.word), UU), "none");
          case VU.BlockImage:
            return EU(WU(await this.sources.blockImageUrl(UU.word), UU), "none");
          case VU.Particle:
            return EU(WU(await (UU.index === bU.Item ? this.sources.particleItemUrl(UU.word) : this.sources.particleTextureUrl(UU.word)), UU), "flipY");
          case VU.GreyscaleArmour:
            return this.greyscaleArmour.load(UU.index, UU.word, null !== (pU = UU.mips) && void 0 !== pU ? pU : null);
          default:
            throw new qU(XU.c.NoUrl, `image kind ${UU.kind}`)
        }
      }
      async glbImage(UU) {
        var pU;
        let aU = this.glbImages.get(UU.word);
        if (void 0 === aU) {
          const pU = this.glbTakenCount.get(UU.word),
            EU = WU(await this.sources.glbUrl(UU.word), UU);
          try {
            aU = zU(await this.fetchFile(EU))
          } catch (cU) {
            throw new hU.h("fetch", EU, {
              cause: cU
            })
          }
          this.glbTakenCount.get(UU.word) === pU && this.glbImages.set(UU.word, aU)
        }
        const EU = null === (pU = aU) || void 0 === pU ? void 0 : pU[UU.index];
        if (!EU) throw new qU(XU.c.NoImage, `image ${UU.index} of file ${2147483647&UU.word}`);
        return EU
      }
    }

    function fU(UU) {
      let {
        kind: pU,
        index: aU,
        word: EU
      } = UU;
      return `${pU}:${aU}:${EU}`
    }

    function WU(UU, pU) {
      if (null === UU) throw new qU(XU.c.NoUrl, `no URL for image ${fU(pU)}`);
      return UU
    }
    class qU extends Error {
      constructor(UU, pU) {
        super(`${pU} is missing`), this.status = UU, this.name = "MissingImageError"
      }
    }

    function lU(UU) {
      if (UU instanceof qU) return UU.status;
      const pU = !(UU instanceof hU.h);
      if (pU && !(0, cU.d)(UU)) return XU.c.Other;
      if (!pU && "decode" === UU.stage) return XU.c.Decode;
      const aU = pU ? null : UU.cause;
      return aU instanceof EU.i ? aU.retryable ? XU.c.HttpServer : XU.c.HttpRefused : "onLine" in navigator && !navigator.onLine ? XU.c.Offline : pU ? XU.c.DA : aU instanceof EU.q ? XU.c.Stalled : XU.c.Fetch
    }
    const RU = [XU.c.HttpRefused, XU.c.NoUrl, XU.c.NoImage, XU.c.Other],
      FU = [XU.c.NoUrl, XU.c.NoImage];

    function PU(UU, pU, aU) {
      var EU, cU, XU;
      const dU = new Uint8Array(16),
        HU = new DataView(dU.buffer);
      return HU.setUint8(0, UU.kind), HU.setUint8(1, UU.index), HU.setUint8(2, pU), HU.setUint32(4, UU.word, !0), HU.setUint32(8, null !== (EU = null === aU || void 0 === aU ? void 0 : aU.id) && void 0 !== EU ? EU : 0, !0), HU.setUint16(12, Math.min(null !== (cU = null === aU || void 0 === aU ? void 0 : aU.width) && void 0 !== cU ? cU : 0, 65535), !0), HU.setUint16(14, Math.min(null !== (XU = null === aU || void 0 === aU ? void 0 : aU.height) && void 0 !== XU ? XU : 0, 65535), !0), dU
    }
    const IU = 1179937895,
      ZU = 1313821514,
      xU = 5130562;

    function zU(UU) {
      var pU;
      const aU = new DataView(UU.buffer, UU.byteOffset, UU.byteLength);
      if (UU.byteLength < 20 || aU.getUint32(0, !0) !== IU || aU.getUint32(16, !0) !== ZU) return [];
      let EU, cU = 20 + aU.getUint32(12, !0);
      try {
        EU = JSON.parse((new TextDecoder).decode(UU.subarray(20, cU)))
      } catch {
        return []
      }
      for (; cU + 8 <= UU.byteLength && aU.getUint32(cU + 4, !0) !== xU;) cU += 8 + aU.getUint32(cU, !0);
      const XU = null !== (pU = EU.images) && void 0 !== pU ? pU : [];
      if (0 === XU.length || cU + 8 > UU.byteLength) return XU.map((() => null));
      const dU = UU.subarray(cU + 8, Math.min(UU.byteLength, cU + 8 + aU.getUint32(cU, !0)));
      return XU.map((UU => {
        var pU, aU, cU;
        const XU = void 0 === UU.bufferView || null === (pU = EU.bufferViews) || void 0 === pU ? void 0 : pU[UU.bufferView];
        if (!XU || 0 !== (null !== (aU = XU.buffer) && void 0 !== aU ? aU : 0) || void 0 === XU.byteLength) return null;
        const HU = null !== (cU = XU.byteOffset) && void 0 !== cU ? cU : 0,
          sU = HU + XU.byteLength;
        return sU <= dU.byteLength ? dU.slice(HU, sU) : null
      }))
    }
  },
  45127: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU
    });
    var EU = aU(1322),
      cU = aU(1045),
      XU = aU(1041),
      dU = aU(43036);
    const HU = new class {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.report = UU, this.now = pU, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
      }
      setGameInView(UU) {
        this.gameInView = UU
      }
      watch(UU, pU) {
        this.watched.has(UU) || (this.watched.add(UU), UU.addEventListener("webglcontextlost", (() => {
          this.watched.has(UU) && this.lost(pU())
        })), UU.addEventListener("webglcontextrestored", (() => {
          this.watched.has(UU) && this.restored()
        })))
      }
      drop(UU) {
        this.watched.delete(UU)
      }
      lost(UU, pU, aU) {
        var HU;
        if (this.gameInView()) return void(this.pending = null);
        const sU = UU === dU.d.webgpu;
        if (sU && (null === (HU = this.pending) || void 0 === HU ? void 0 : HU.backend) === UU && void 0 === pU) return;
        const hU = (0, EU.r)() ? "loading" : "home";
        this.pending = {
          atMs: this.now(),
          place: hU,
          backend: UU
        }, this.report({
          what: "lost",
          place: hU,
          backend: UU,
          page: (0, XU.k)(sU ? (0, cU.i)() : null),
          browserMessage: pU,
          reason: aU
        })
      }
      drew() {
        null !== this.pending && this.pending.backend === dU.d.webgpu && this.restored()
      }
      restored() {
        const {
          pending: UU
        } = this;
        null !== UU && (this.pending = null, this.report({
          what: "restored",
          place: UU.place,
          backend: UU.backend,
          afterMs: this.now() - UU.atMs
        }))
      }
    }((UU => {
      Promise.resolve().then((() => aU(42826))).then((pU => {
        let {
          sendOffGameLoss: aU
        } = pU;
        aU(UU)
      }), (UU => {
        console.warn("A graphics loss outside a game couldn't be counted", UU)
      }))
    }))
  },
  45270: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      g: () => XU,
      h: () => vU,
      l: () => dU
    });
    var EU = aU(45193),
      cU = aU(42990);
    const XU = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(UU) {
        this.change((() => {
          this.page = UU
        }))
      }
      setSessionFiles(UU) {
        const pU = void 0 !== this.session && void 0 === UU;
        if (this.change((() => {
            this.session = UU
          })), pU)
          for (const aU of [...this.pageListeners]) aU()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(UU) {
        return this.pageListeners.add(UU), () => {
          this.pageListeners.delete(UU)
        }
      }
      setFollower(UU) {
        this.follower = UU, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const UU of [...this.wantedListeners]) UU();
        this.startFollower()
      }
      onWanted(UU) {
        return this.wantedListeners.add(UU), () => {
          this.wantedListeners.delete(UU)
        }
      }
      onChange(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
      startFollower() {
        const UU = this.follower;
        this.isWanted && null !== UU && (this.follower = null, UU((() => {
          this.follower = UU
        })))
      }
      change(UU) {
        const pU = this.current;
        if (UU(), this.current !== pU)
          for (const aU of this.listeners) aU()
      }
    };

    function dU(UU, pU) {
      return {
        ...UU,
        armourAtlasUrl: () => {
          var aU, EU;
          return null !== (aU = null === (EU = pU()) || void 0 === EU ? void 0 : EU.armourAtlasUrl()) && void 0 !== aU ? aU : UU.armourAtlasUrl()
        },
        lifeformAtlasUrl: aU => sU(pU(), (UU => UU.LIFEFORM_ATLAS_PATHS[aU]), (() => UU.lifeformAtlasUrl(aU))),
        groupAtlasUrl: aU => sU(pU(), (UU => UU.GROUP_ATLAS_PATHS[aU]), (() => UU.groupAtlasUrl(aU))),
        particleItemUrl: EU => hU(pU(), (async () => {
          const UU = await aU.e(53).then((() => aU(56661))).catch((() => null));
          return (null === UU || void 0 === UU ? void 0 : UU.particleItemSprite(EU)) || null
        }), (() => UU.particleItemUrl(EU))),
        blockImageUrl: aU => hU(pU(), (async () => {
          var UU, pU;
          return null !== (UU = null === (pU = await HU()) || void 0 === pU ? void 0 : pU.blockImageName(aU)) && void 0 !== UU ? UU : null
        }), (() => UU.blockImageUrl(aU)))
      }
    }

    function HU() {
      return (0, cU.r)().catch((() => null))
    }

    function sU(UU, pU, aU) {
      return hU(UU, (async () => {
        var UU;
        const aU = await HU(),
          EU = null === aU ? null : pU(aU),
          cU = null !== (UU = null === EU || void 0 === EU ? void 0 : EU.slice(EU.lastIndexOf("/") + 1)) && void 0 !== UU ? UU : null;
        return "Player_Atlas" === cU ? null : cU
      }), aU)
    }
    async function hU(UU, pU, aU) {
      if (null !== UU) {
        const aU = await pU(),
          EU = null === aU ? null : UU.textureUrl(aU);
        if (null !== EU) return EU
      }
      return aU()
    }
    const DU = 0;

    function vU(UU) {
      const pU = [EU.k.ArmourAtlas, EU.k.LifeformAtlas, EU.k.GroupAtlas, EU.k.BlockImage, EU.k.Particle];
      UU.reload(pU, (UU => {
        switch (UU.kind) {
          case EU.k.Particle:
            return UU.index === EU.l.Item;
          case EU.k.LifeformAtlas:
            return UU.word !== DU;
          default:
            return !0
        }
      }))
    }
  },
  45108: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU,
      f: () => HU,
      j: () => cU,
      k: () => XU
    });
    const EU = 1e3;

    function cU() {
      sU((() => {
        window.location.reload()
      }))
    }

    function XU() {
      return new Promise((() => {}))
    }

    function dU(UU) {
      sU((() => {
        window.location.replace(UU(window.location.href))
      }))
    }

    function HU(UU) {
      Promise.resolve().then((() => aU(116))).then((pU => {
        let {
          currentUrl: aU
        } = pU;
        dU((() => aU.mergeSearchParamsInto(UU)))
      }), (() => {
        dU((() => UU))
      }))
    }

    function sU(UU) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => aU(2485))).then((pU => {
        let {
          prepareForUnloadWithoutConfirmation: aU
        } = pU;
        try {
          aU()
        } catch (EU) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", EU), window.onbeforeunload = null
        }
        UU()
      }), (() => {
        window.onbeforeunload = null, UU()
      })) : UU()
    }
  },
  42555: (UU, pU, aU) => {
    aU.d(pU, {
      D: () => PU,
      E: () => WU,
      F: () => lU,
      c: () => BU,
      e: () => rU,
      g: () => zU,
      k: () => RU,
      n: () => fU,
      r: () => qU,
      u: () => TU,
      y: () => uU,
      z: () => FU
    });
    var EU = aU(7974);
    const cU = 30,
      XU = 4,
      dU = 10,
      HU = 5,
      sU = 3;
    let hU = 0,
      DU = [],
      vU = !1,
      AU = !1,
      nU = null,
      MU = !1,
      KU = Number.NEGATIVE_INFINITY,
      VU = [],
      bU = [],
      CU = [];

    function rU() {
      0 === hU && (vU = !1, AU = !1, nU = null, MU = !1), hU++;
      let UU = !1;
      return () => {
        UU || (UU = !0, hU--)
      }
    }

    function TU() {
      var UU;
      let pU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : cU,
        aU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      hU + DU.length === 0 && (vU = !1);
      const EU = {
        fps: pU,
        costAware: null !== (UU = aU.costAware) && void 0 !== UU && UU
      };
      return EU.costAware && !DU.some(ZU) && (bU = []), DU.push(EU), () => {
        const UU = DU.indexOf(EU);
        UU >= 0 && DU.splice(UU, 1)
      }
    }

    function fU(UU) {
      UU && !AU && (AU = !0, nU = performance.now())
    }

    function WU() {
      return nU
    }

    function qU(UU) {
      MU = UU
    }

    function lU() {
      return MU
    }

    function RU(UU) {
      vU = UU
    }

    function FU() {
      return hU > 0
    }

    function PU(UU) {
      if ((0, EU.b)(UU), hU + DU.length > 0) {
        const pU = xU() ? bU.length < sU ? 0 : Math.min(...bU) : 0;
        if (vU || UU - KU < IU(Math.min(hU > 0 ? cU : 1 / 0, ...DU.map((UU => UU.fps))), pU) - XU) return !1
      }
      return KU = UU, !0
    }

    function IU(UU, pU) {
      return Math.max(1e3 / UU, dU * pU)
    }

    function ZU(UU) {
      return UU.costAware
    }

    function xU() {
      return 0 === hU && DU.length > 0 && DU.every(ZU)
    }

    function zU() {
      const UU = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return CU.push(UU), () => (CU = CU.filter((pU => pU !== UU)), UU)
    }

    function BU(UU) {
      return VU.push(UU), () => {
        VU = VU.filter((pU => pU !== UU))
      }
    }

    function uU(UU) {
      xU() && (bU.push(UU), bU.length > HU && bU.shift());
      for (const EU of CU) EU.draws++, EU.costMs += UU, EU.maxMs = Math.max(EU.maxMs, UU);
      if (0 === VU.length) return;
      const pU = VU;
      VU = [];
      for (const EU of pU) try {
        EU()
      } catch (aU) {
        console.warn("[bloxd-previews] an after-draw callback threw", aU)
      }
    }
  },
  45274: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => XU
    });
    var EU = aU(45279),
      cU = aU(45270);
    const XU = new class {
      constructor(UU) {
        this.pack = UU, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, UU.onWanted((() => {
          this.release()
        }))
      }
      setGame(UU) {
        if (void 0 === UU && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const pU = this.inGame();
        if (this.game = UU, this.update(), this.inGame() !== pU)
          for (const aU of this.gameListeners) aU()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(UU) {
        return this.gameListeners.add(UU), () => {
          this.gameListeners.delete(UU)
        }
      }
      unwantedLeave(UU) {
        UU && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(UU) {
        null !== UU && UU === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const UU = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, UU && this.setGame(void 0)
      }
      setSettled(UU) {
        this.settle = UU, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, EU.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(cU.g)
  },
  45261: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  45252: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  45255: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  45249: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  45257: UU => {
    UU.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);