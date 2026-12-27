export const id = 307;
export const ids = [307];
export const modules = {
  44816: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => IZ
    });
    var aZ = QZ(1621),
      sZ = QZ(1247);
    const GZ = "canvas gave no texture",
      pZ = 8,
      yZ = 5,
      rZ = "canvasTextureLines",
      NZ = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;

    function gZ(ZZ) {
      try {
        var fZ;
        const QZ = Number(null !== (fZ = sessionStorage.getItem(rZ)) && void 0 !== fZ ? fZ : 0);
        return QZ < ("preview" === ZZ ? yZ : pZ) && (sessionStorage.setItem(rZ, String(QZ + 1)), !0)
      } catch {
        return !1
      }
    }

    function IZ(ZZ) {
      var fZ;
      let QZ = null === ZZ || void 0 === ZZ || null === (fZ = ZZ.oR) || void 0 === fZ ? void 0 : fZ.call(ZZ);
      for (; void 0 !== QZ;) {
        var pZ, yZ;
        const [, fZ, rZ, IZ, CZ, KZ] = null !== (pZ = NZ.exec(QZ)) && void 0 !== pZ ? pZ : [];
        void 0 !== fZ && gZ(fZ) && (0, aZ.logClientLineFromEveryPage)(GZ, {
          ...(0, sZ.d)(),
          canvas: fZ,
          what: rZ,
          why: IZ,
          frames: CZ,
          ms: KZ
        }), QZ = null === ZZ || void 0 === ZZ || null === (yZ = ZZ.oR) || void 0 === yZ ? void 0 : yZ.call(ZZ)
      }
    }
  },
  44805: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      e: () => GZ
    });
    var aZ = QZ(3085),
      sZ = QZ(164);

    function GZ(ZZ, fZ) {
      return null !== ZZ.gameSource && (0, aZ.o)(fZ, ZZ.gameSource)
    }

    function pZ(ZZ, fZ) {
      if (null === ZZ.gameSource || "" === ZZ.gameSource || null === fZ) return !0;
      const QZ = (0, sZ.l)(fZ) ? (0, sZ.v)(fZ) : null;
      return null !== QZ && GZ(ZZ, QZ)
    }
  },
  44735: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => NZ
    });
    var aZ = QZ(461);

    function sZ(ZZ, fZ) {
      const {
        width: QZ,
        height: aZ
      } = ZZ, sZ = 32 - Math.clz32(Math.max(QZ, aZ)), pZ = Array.from({
        length: sZ
      }, ((ZZ, fZ) => [Math.max(QZ >> fZ, 1), Math.max(aZ >> fZ, 1)])), yZ = new Uint8Array(pZ.reduce(((ZZ, fZ) => {
        let [QZ, aZ] = fZ;
        return ZZ + QZ * aZ * 4
      }), 0));
      let rZ = ZZ.pixels,
        NZ = pZ[0],
        gZ = 0;
      for (const [IZ, CZ] of pZ.entries()) {
        const ZZ = yZ.subarray(gZ, gZ + CZ[0] * CZ[1] * 4);
        0 !== IZ || fZ ? GZ(rZ, NZ, ZZ, CZ, fZ) : ZZ.set(rZ), rZ = ZZ, NZ = CZ, gZ += ZZ.length
      }
      return {
        width: QZ,
        height: aZ,
        texels: yZ
      }
    }

    function GZ(ZZ, fZ, QZ, aZ, sZ) {
      let [GZ, pZ] = fZ, [yZ, rZ] = aZ;
      const NZ = new Float64Array(7),
        gZ = (fZ, QZ, aZ, sZ) => {
          NZ.fill(0);
          for (let pZ = QZ; pZ < sZ; pZ++)
            for (let QZ = fZ; QZ < aZ; QZ++) {
              const fZ = 4 * (pZ * GZ + QZ),
                aZ = ZZ[fZ + 3];
              NZ[3] += aZ;
              for (let QZ = 0; QZ < 3; QZ++) NZ[QZ] += ZZ[fZ + QZ] * aZ, NZ[4 + QZ] += ZZ[fZ + QZ]
            }
        },
        IZ = (ZZ, fZ, QZ) => Math.floor(Math.max(ZZ, 0) * QZ / fZ),
        CZ = (ZZ, fZ, QZ) => Math.min(Math.ceil((Math.min(ZZ, fZ - 1) + 1) * QZ / fZ), QZ);
      for (let KZ = 0, vZ = 0; KZ < rZ; KZ++) {
        const [ZZ, fZ] = [IZ(KZ, rZ, pZ), CZ(KZ, rZ, pZ)];
        for (let aZ = 0; aZ < yZ; aZ++, vZ += 4) {
          const [uZ, qZ] = [IZ(aZ, yZ, GZ), CZ(aZ, yZ, GZ)], zZ = (qZ - uZ) * (fZ - ZZ);
          gZ(uZ, ZZ, qZ, fZ);
          let [hZ, oZ] = [NZ[3], 0];
          if (QZ[vZ + 3] = Math.round(hZ / zZ), 0 === hZ) {
            const [ZZ, fZ, QZ] = NZ.subarray(4);
            sZ && (gZ(IZ(aZ - 2, yZ, GZ), IZ(KZ - 2, rZ, pZ), CZ(aZ + 2, yZ, GZ), CZ(KZ + 2, rZ, pZ)), hZ = NZ[3]), 0 === hZ && (NZ.set([ZZ, fZ, QZ], 4), [hZ, oZ] = [zZ, 4])
          }
          for (let ZZ = 0; ZZ < 3; ZZ++) QZ[vZ + ZZ] = Math.round(NZ[oZ + ZZ] / hZ)
        }
      }
    }
    var pZ = QZ(44739),
      yZ = QZ(42517);
    async function rZ(ZZ) {
      const fZ = await (0, pZ.k)({
        Helmet: QZ(44769),
        Chestplate: QZ(44772),
        Gauntlets: QZ(44779),
        Leggings: QZ(44784),
        Boots: QZ(44789)
      } [aZ.b[ZZ]]);
      try {
        return (0, yZ.n)(fZ)
      } finally {
        fZ.close()
      }
    }
    const NZ = new class {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : rZ,
          fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : pZ.x,
          QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : pZ.t;
        this.decode = ZZ, this.register = fZ, this.registerWithLevels = QZ, this.decoded = new Map
      }
      warm() {
        for (let ZZ = 0; ZZ < aZ.b.length; ZZ++) this.part(ZZ).catch((fZ => {
          console.warn(`The grayscale armour ${aZ.b[ZZ]} image didn't decode ahead of use`, fZ)
        }))
      }
      async load(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const {
          width: GZ,
          height: yZ,
          pixels: rZ
        } = await this.part(ZZ), NZ = function(ZZ, fZ) {
          const QZ = new Uint8ClampedArray(ZZ.length);
          for (let aZ = 0; aZ < ZZ.length; aZ += 4) QZ[aZ] = Math.round(ZZ[aZ] * fZ[0] / 255), QZ[aZ + 1] = Math.round(ZZ[aZ + 1] * fZ[1] / 255), QZ[aZ + 2] = Math.round(ZZ[aZ + 2] * fZ[2] / 255), QZ[aZ + 3] = ZZ[aZ + 3];
          return QZ
        }(rZ, function(ZZ) {
          return [ZZ >>> 16 & 255, ZZ >>> 8 & 255, 255 & ZZ]
        }(fZ)), gZ = null === QZ ? null : this.registerWithLevels((() => sZ({
          width: GZ,
          height: yZ,
          pixels: new Uint8Array(NZ.buffer)
        }, QZ.bleed)));
        if (null !== gZ) return gZ;
        const IZ = `grayscale armour ${aZ.b[ZZ]}`,
          CZ = () => createImageBitmap(new ImageData(NZ, GZ, yZ), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          });
        let KZ;
        try {
          KZ = await CZ()
        } catch (vZ) {
          throw new pZ.c("decode", IZ, {
            cause: vZ
          })
        }
        return {
          id: this.register(KZ, new Uint8Array(NZ.buffer), CZ, IZ),
          width: GZ,
          height: yZ
        }
      }
      part(ZZ) {
        const fZ = this.decoded.get(ZZ);
        if (void 0 !== fZ) return fZ;
        const QZ = this.decode(ZZ).catch((fZ => {
          throw this.decoded.delete(ZZ), fZ instanceof pZ.c ? fZ : new pZ.c("decode", `grayscale armour ${aZ.b[ZZ]}`, {
            cause: fZ
          })
        }));
        return this.decoded.set(ZZ, QZ), QZ
      }
    }
  },
  44653: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => IZ
    });
    var aZ = QZ(7320),
      sZ = QZ(1024),
      GZ = QZ(34),
      pZ = QZ(1018),
      yZ = QZ(6331),
      rZ = QZ(42249);
    const NZ = "webGpuHiddenKills";

    function gZ(ZZ, fZ) {
      const QZ = ZZ;
      return {
        lastKillAt: "number" === typeof(null === QZ || void 0 === QZ ? void 0 : QZ.lastKillAt) && Number.isFinite(QZ.lastKillAt) && QZ.lastKillAt <= fZ ? QZ.lastKillAt : null,
        restoresAt: Array.isArray(null === QZ || void 0 === QZ ? void 0 : QZ.restoresAt) ? QZ.restoresAt.filter((ZZ => "number" === typeof ZZ && ZZ > fZ - 864e5 && ZZ <= fZ)) : []
      }
    }
    const IZ = new class {
      constructor(ZZ) {
        this.deps = ZZ, this.enabled = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          aZ = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.enabled ??= this.deps.on();
        let sZ = null;
        "game" === QZ && (sZ = this.watch(fZ, aZ), this.gameFrameAt = fZ), this.frameAt = fZ;
        const GZ = this.mark(fZ, QZ),
          {
            gR: pZ
          } = ZZ;
        return null === pZ || void 0 === pZ || pZ(GZ), sZ
      }
      mark(ZZ, fZ) {
        if (this.heldBack = null, this.frameHidden = !1, !this.enabled || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(ZZ) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== fZ || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const QZ = this.deps.wallNow(),
          aZ = this.readLog(QZ);
        return this.restoredCount >= 3 ? this.heldBack = "max" : aZ.restoresAt.length >= 3 ? this.heldBack = "day" : null !== aZ.lastKillAt && QZ - aZ.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(ZZ) {
        return (null === this.log || Math.abs(ZZ - this.log.readAt) >= 1e3) && (this.log = {
          log: gZ(this.deps.readLog(), ZZ),
          readAt: ZZ
        }), this.log.log
      }
      noteKill(ZZ) {
        const fZ = this.deps.wallNow(),
          {
            restoresAt: QZ
          } = gZ(this.deps.readLog(), fZ),
          aZ = {
            lastKillAt: fZ,
            restoresAt: ZZ ? [...QZ, fZ] : QZ
          };
        this.log = {
          log: aZ,
          readAt: fZ
        }, this.deps.writeLog(aZ)
      }
      watch(ZZ, fZ) {
        const {
          unshown: QZ
        } = this;
        if (null !== QZ && null === this.due) {
          const aZ = this.deps.drewAt();
          null !== aZ && aZ > QZ.since ? this.unshown = null : fZ && !this.deps.pageHidden() && null !== this.gameFrameAt && (QZ.shownMs += Math.min(Math.max(0, ZZ - this.gameFrameAt), 1e3), QZ.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const aZ = this.due;
        return null === aZ || null !== this.fellBack ? null : (this.fellBack = aZ, this.unshown = null, aZ)
      }
      lost(ZZ, fZ) {
        var QZ, sZ;
        this.lossCount++;
        const GZ = !0 === this.enabled && !0 === (null === ZZ || void 0 === ZZ || null === (QZ = (sZ = ZZ).kR) || void 0 === QZ ? void 0 : QZ.call(sZ));
        var pZ;
        (this.frameHidden && this.noteKill(GZ), GZ) ? (this.restoredCount++, this.unshown = {
          since: null !== (pZ = this.frameAt) && void 0 !== pZ ? pZ : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== fZ && (0, aZ.q)(fZ) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return GZ
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var ZZ;
        return null !== (ZZ = this.fellBack) && void 0 !== ZZ ? ZZ : this.heldBack
      }
    }({
      on: yZ.g,
      hidden: ZZ => "hidden" === (0, pZ.l)((0, sZ.j)(), ZZ),
      restoresSkipped: () => (0, rZ.L)(),
      adapterRestoreLost: () => (0, rZ.I)(),
      drewAt: () => (0, sZ.j)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, sZ.i)(),
      wallNow: () => Date.now(),
      readLog: () => GZ.j.getItem(NZ),
      writeLog: ZZ => {
        GZ.j.setItem(NZ, ZZ)
      }
    })
  },
  44733: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      d: () => nZ,
      e: () => qZ,
      h: () => zZ,
      j: () => oZ
    });
    var aZ = QZ(3420),
      sZ = QZ(1770),
      GZ = QZ(42451),
      pZ = QZ(42505),
      yZ = QZ(42499),
      rZ = QZ(44735),
      NZ = QZ(44739);
    const gZ = 396,
      IZ = 1,
      CZ = 2,
      KZ = 3,
      vZ = 1,
      uZ = 2,
      qZ = {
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
      zZ = {
        File: 0,
        Item: 1
      },
      hZ = [15e3, 6e4];

    function oZ(ZZ) {
      (0, pZ.h)().catch((() => {}));
      let fZ = null;
      return {
        glbUrl: ZZ,
        lifeformAtlasUrl: async ZZ => (await (0, pZ.h)()).lifeformAtlasUrl(ZZ),
        armourAtlasUrl: async () => (await QZ.e(9).then((() => QZ(40079)))).armourAtlasUrl,
        capeUrl: async ZZ => (await (0, pZ.h)()).capeUrl(ZZ),
        attachmentImageUrl: async ZZ => (await (0, pZ.h)()).attachmentImageUrl(ZZ),
        blockImageUrl: async ZZ => (await (0, pZ.h)()).blockImageUrl(ZZ),
        groupAtlasUrl: async ZZ => (await (0, pZ.h)()).groupAtlasUrl(ZZ),
        particleTextureUrl: async ZZ => (await (0, pZ.h)()).particleTextureUrl(ZZ),
        particleItemUrl: async ZZ => (fZ ??= QZ.e(52).then((() => QZ(55994))).catch((ZZ => {
          throw fZ = null, ZZ
        })), (await fZ).particleItemUrl(ZZ))
      }
    }
    class nZ {
      constructor(ZZ, fZ) {
        var QZ, aZ, sZ, GZ, gZ;
        let IZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ZZ, this.onFailure = fZ, this.loading = new Map, this.late = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.Jv = !1;
        const CZ = null !== (QZ = IZ.pace) && void 0 !== QZ ? QZ : yZ.d,
          KZ = null !== (aZ = IZ.load) && void 0 !== aZ ? aZ : (ZZ, fZ, QZ, aZ) => (0, NZ.n)(this, ZZ, IZ.fetchImage, fZ, QZ, aZ);
        this.load = (ZZ, fZ, QZ, aZ) => CZ((() => KZ(ZZ, fZ, QZ, aZ))), this.release = null !== (sZ = IZ.release) && void 0 !== sZ ? sZ : ZZ => {
          (0, NZ.E)(this, ZZ)
        }, this.fetchFile = null !== (GZ = IZ.fetchFile) && void 0 !== GZ ? GZ : ZZ => (0, pZ.f)(ZZ), this.greyscaleArmour = null !== (gZ = IZ.greyscaleArmour) && void 0 !== gZ ? gZ : rZ.c, this.onLateAnswer = IZ.onLateAnswer
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(ZZ, fZ) {
        this.glbWrittenImages.set(ZZ, XZ(fZ))
      }
      glbTaken(ZZ, fZ) {
        const QZ = this.glbWrittenImages.get(ZZ);
        this.glbWrittenImages.delete(ZZ), fZ && this.setGlbImages(ZZ, void 0 !== QZ && QZ.length > 0 ? QZ : void 0)
      }
      setGlbImages(ZZ, fZ) {
        var QZ;
        this.glbTakenCount.set(ZZ, (null !== (QZ = this.glbTakenCount.get(ZZ)) && void 0 !== QZ ? QZ : 0) + 1), void 0 === fZ ? this.glbImages.delete(ZZ) : this.glbImages.set(ZZ, fZ);
        const aZ = new Map;
        for (const sZ of [this.loading, this.late])
          for (const [fZ, {
              key: QZ
            }] of sZ) QZ.kind === qZ.Glb && QZ.word === ZZ && aZ.set(fZ, QZ);
        for (let sZ = this.ready.length - 1; sZ >= 0; sZ--) {
          const {
            key: fZ,
            id: QZ
          } = this.ready[sZ];
          fZ.kind === qZ.Glb && fZ.word === ZZ && (this.ready.splice(sZ, 1), null !== QZ && (this.answered.delete(QZ), this.release(QZ)), aZ.set(JZ(fZ), fZ))
        }
        this.loadAgain(aZ.values())
      }
      onEvent(ZZ) {
        if (this.Jv) return;
        const fZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
        for (let QZ = 0; QZ + 8 <= ZZ.byteLength; QZ += 8) {
          const ZZ = fZ.getUint8(QZ),
            aZ = fZ.getUint32(QZ + 4, !0);
          if (ZZ === KZ) {
            this.onReleased(aZ);
            continue
          }
          const sZ = fZ.getUint8(QZ + 3),
            GZ = 0 === (sZ & vZ) ? void 0 : {
              bleed: 0 !== (sZ & uZ)
            },
            pZ = {
              kind: fZ.getUint8(QZ + 1),
              index: fZ.getUint8(QZ + 2),
              word: aZ,
              mips: GZ
            };
          ZZ === IZ ? this.want(pZ) : ZZ === CZ && (this.loading.delete(JZ(pZ)), this.endLate(JZ(pZ)))
        }
      }
      onReleased(ZZ) {
        const fZ = this.answered.get(ZZ);
        if (this.answered.delete(ZZ), this.release(ZZ), void 0 !== fZ) {
          for (const ZZ of this.answered.values())
            if (JZ(ZZ) === JZ(fZ)) return;
          this.endLate(JZ(fZ))
        }
      }
      reload(ZZ, fZ) {
        const QZ = QZ => ZZ.includes(QZ.kind) && (void 0 === fZ || fZ(QZ)),
          aZ = new Map;
        for (const sZ of this.answered.values()) QZ(sZ) && aZ.set(JZ(sZ), sZ);
        for (const sZ of [this.loading, this.late])
          for (const [ZZ, {
              key: fZ
            }] of sZ) QZ(fZ) && aZ.set(ZZ, fZ);
        this.loadAgain(aZ.values())
      }
      loadAgain(ZZ) {
        for (const fZ of ZZ) this.loading.delete(JZ(fZ)), this.want(fZ)
      }
      drain(ZZ) {
        if (null !== ZZ)
          for (; this.ready.length > 0;) {
            if (!ZZ(gZ, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Jv = !0, this.loading.clear();
        for (const ZZ of this.late.keys()) this.endLate(ZZ);
        this.ready.length = 0;
        for (const ZZ of this.answered.keys()) this.release(ZZ);
        this.answered.clear()
      }
      want(ZZ) {
        const fZ = JZ(ZZ);
        if (this.loading.has(fZ)) return;
        this.endLate(fZ);
        const QZ = {
          key: ZZ
        };
        this.loading.set(fZ, QZ), this.loadKey(ZZ).then((aZ => {
          this.Jv || this.loading.get(fZ) !== QZ ? this.release(aZ.id) : (this.loading.delete(fZ), this.answerLoaded(ZZ, aZ))
        }), (aZ => {
          if (this.Jv || this.loading.get(fZ) !== QZ) return;
          this.loading.delete(fZ), this.onFailure({
            key: ZZ,
            error: aZ
          });
          const sZ = AZ(aZ);
          this.ready.push({
            record: SZ(ZZ, sZ, null),
            key: ZZ,
            id: null
          }), this.tryLater(ZZ, sZ, 0)
        }))
      }
      answerLoaded(ZZ, fZ) {
        this.answered.set(fZ.id, ZZ), this.ready.push({
          record: SZ(ZZ, GZ.d.Loaded, fZ),
          key: ZZ,
          id: fZ.id
        })
      }
      tryLater(ZZ, fZ, QZ) {
        if (QZ >= hZ.length || WZ.includes(fZ) || ZZ.kind === qZ.Particle) return;
        const aZ = JZ(ZZ),
          sZ = setTimeout((() => {
            this.loadKey(ZZ).then((fZ => {
              var QZ;
              this.late.get(aZ) === GZ ? (this.late.delete(aZ), this.answerLoaded(ZZ, fZ), null === (QZ = this.onLateAnswer) || void 0 === QZ || QZ.call(this)) : this.release(fZ.id)
            }), (fZ => {
              this.late.get(aZ) === GZ && (this.late.delete(aZ), this.tryLater(ZZ, AZ(fZ), QZ + 1))
            }))
          }), hZ[QZ]),
          GZ = {
            key: ZZ,
            timer: sZ
          };
        this.late.set(aZ, GZ)
      }
      endLate(ZZ) {
        var fZ;
        clearTimeout(null === (fZ = this.late.get(ZZ)) || void 0 === fZ ? void 0 : fZ.timer), this.late.delete(ZZ)
      }
      async loadKey(ZZ) {
        var fZ, QZ = this;
        const aZ = function(fZ, aZ) {
          var sZ;
          let GZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return QZ.load(fZ, aZ, GZ, null !== (sZ = ZZ.mips) && void 0 !== sZ ? sZ : null)
        };
        switch (ZZ.kind) {
          case qZ.Glb:
            return aZ(await this.glbImage(ZZ), "none");
          case qZ.LifeformAtlas:
            return aZ(cZ(await this.sources.lifeformAtlasUrl(ZZ.word), ZZ), "none", !0);
          case qZ.ArmourAtlas:
            return aZ(cZ(await this.sources.armourAtlasUrl(), ZZ), "none");
          case qZ.Cape:
            return aZ(cZ(await this.sources.capeUrl(ZZ.word), ZZ), "none");
          case qZ.AttachmentImage:
            return aZ(cZ(await this.sources.attachmentImageUrl(ZZ.word), ZZ), "none");
          case qZ.GroupAtlas:
            return aZ(cZ(await this.sources.groupAtlasUrl(ZZ.word), ZZ), "none");
          case qZ.BlockImage:
            return aZ(cZ(await this.sources.blockImageUrl(ZZ.word), ZZ), "none");
          case qZ.Particle:
            return aZ(cZ(await (ZZ.index === zZ.Item ? this.sources.particleItemUrl(ZZ.word) : this.sources.particleTextureUrl(ZZ.word)), ZZ), "flipY");
          case qZ.GreyscaleArmour:
            return this.greyscaleArmour.load(ZZ.index, ZZ.word, null !== (fZ = ZZ.mips) && void 0 !== fZ ? fZ : null);
          default:
            throw new bZ(GZ.d.NoUrl, `image kind ${ZZ.kind}`)
        }
      }
      async glbImage(ZZ) {
        var fZ;
        let QZ = this.glbImages.get(ZZ.word);
        if (void 0 === QZ) {
          const fZ = this.glbTakenCount.get(ZZ.word),
            aZ = cZ(await this.sources.glbUrl(ZZ.word), ZZ);
          try {
            QZ = XZ(await this.fetchFile(aZ))
          } catch (sZ) {
            throw new NZ.c("fetch", aZ, {
              cause: sZ
            })
          }
          this.glbTakenCount.get(ZZ.word) === fZ && this.glbImages.set(ZZ.word, QZ)
        }
        const aZ = null === (fZ = QZ) || void 0 === fZ ? void 0 : fZ[ZZ.index];
        if (!aZ) throw new bZ(GZ.d.NoImage, `image ${ZZ.index} of file ${2147483647&ZZ.word}`);
        return aZ
      }
    }

    function JZ(ZZ) {
      let {
        kind: fZ,
        index: QZ,
        word: aZ
      } = ZZ;
      return `${fZ}:${QZ}:${aZ}`
    }

    function cZ(ZZ, fZ) {
      if (null === ZZ) throw new bZ(GZ.d.NoUrl, `no URL for image ${JZ(fZ)}`);
      return ZZ
    }
    class bZ extends Error {
      constructor(ZZ, fZ) {
        super(`${fZ} is missing`), this.status = ZZ, this.name = "MissingImageError"
      }
    }

    function AZ(ZZ) {
      if (ZZ instanceof bZ) return ZZ.status;
      const fZ = !(ZZ instanceof NZ.c);
      if (fZ && !(0, sZ.i)(ZZ)) return GZ.d.Other;
      if (!fZ && "decode" === ZZ.stage) return GZ.d.Decode;
      const QZ = fZ ? null : ZZ.cause;
      return QZ instanceof aZ.e ? QZ.retryable ? GZ.d.HttpServer : GZ.d.HttpRefused : "onLine" in navigator && !navigator.onLine ? GZ.d.Offline : fZ ? GZ.d.gC : QZ instanceof aZ.j ? GZ.d.Stalled : GZ.d.Fetch
    }
    const WZ = [GZ.d.HttpRefused, GZ.d.NoUrl, GZ.d.NoImage, GZ.d.Other];

    function SZ(ZZ, fZ, QZ) {
      var aZ, sZ, GZ;
      const pZ = new Uint8Array(16),
        yZ = new DataView(pZ.buffer);
      return yZ.setUint8(0, ZZ.kind), yZ.setUint8(1, ZZ.index), yZ.setUint8(2, fZ), yZ.setUint32(4, ZZ.word, !0), yZ.setUint32(8, null !== (aZ = null === QZ || void 0 === QZ ? void 0 : QZ.id) && void 0 !== aZ ? aZ : 0, !0), yZ.setUint16(12, Math.min(null !== (sZ = null === QZ || void 0 === QZ ? void 0 : QZ.width) && void 0 !== sZ ? sZ : 0, 65535), !0), yZ.setUint16(14, Math.min(null !== (GZ = null === QZ || void 0 === QZ ? void 0 : QZ.height) && void 0 !== GZ ? GZ : 0, 65535), !0), pZ
    }
    const LZ = 1179937895,
      eZ = 1313821514,
      MZ = 5130562;

    function XZ(ZZ) {
      var fZ;
      const QZ = new DataView(ZZ.buffer, ZZ.byteOffset, ZZ.byteLength);
      if (ZZ.byteLength < 20 || QZ.getUint32(0, !0) !== LZ || QZ.getUint32(16, !0) !== eZ) return [];
      let aZ, sZ = 20 + QZ.getUint32(12, !0);
      try {
        aZ = JSON.parse((new TextDecoder).decode(ZZ.subarray(20, sZ)))
      } catch {
        return []
      }
      for (; sZ + 8 <= ZZ.byteLength && QZ.getUint32(sZ + 4, !0) !== MZ;) sZ += 8 + QZ.getUint32(sZ, !0);
      const GZ = null !== (fZ = aZ.images) && void 0 !== fZ ? fZ : [];
      if (0 === GZ.length || sZ + 8 > ZZ.byteLength) return GZ.map((() => null));
      const pZ = ZZ.subarray(sZ + 8, Math.min(ZZ.byteLength, sZ + 8 + QZ.getUint32(sZ, !0)));
      return GZ.map((ZZ => {
        var fZ, QZ, sZ;
        const GZ = void 0 === ZZ.bufferView || null === (fZ = aZ.bufferViews) || void 0 === fZ ? void 0 : fZ[ZZ.bufferView];
        if (!GZ || 0 !== (null !== (QZ = GZ.buffer) && void 0 !== QZ ? QZ : 0) || void 0 === GZ.byteLength) return null;
        const yZ = null !== (sZ = GZ.byteOffset) && void 0 !== sZ ? sZ : 0,
          rZ = yZ + GZ.byteLength;
        return rZ <= pZ.byteLength ? pZ.slice(yZ, rZ) : null
      }))
    }
  },
  44660: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ
    });
    var aZ = QZ(1267),
      sZ = QZ(1024),
      GZ = QZ(1018),
      pZ = QZ(42544);
    const yZ = new class {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.report = ZZ, this.now = fZ, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
      }
      setGameInView(ZZ) {
        this.gameInView = ZZ
      }
      watch(ZZ, fZ) {
        this.watched.has(ZZ) || (this.watched.add(ZZ), ZZ.addEventListener("webglcontextlost", (() => {
          this.watched.has(ZZ) && this.lost(fZ())
        })), ZZ.addEventListener("webglcontextrestored", (() => {
          this.watched.has(ZZ) && this.restored()
        })))
      }
      drop(ZZ) {
        this.watched.delete(ZZ)
      }
      lost(ZZ, fZ, QZ) {
        var yZ;
        if (this.gameInView()) return void(this.pending = null);
        const rZ = ZZ === pZ.d.webgpu;
        if (rZ && (null === (yZ = this.pending) || void 0 === yZ ? void 0 : yZ.backend) === ZZ && void 0 === fZ) return;
        const NZ = (0, aZ.n)() ? "loading" : "home";
        this.pending = {
          atMs: this.now(),
          place: NZ,
          backend: ZZ
        }, this.report({
          what: "lost",
          place: NZ,
          backend: ZZ,
          page: (0, GZ.l)(rZ ? (0, sZ.j)() : null),
          browserMessage: fZ,
          reason: QZ
        })
      }
      drew() {
        null !== this.pending && this.pending.backend === pZ.d.webgpu && this.restored()
      }
      restored() {
        const {
          pending: ZZ
        } = this;
        null !== ZZ && (this.pending = null, this.report({
          what: "restored",
          place: ZZ.place,
          backend: ZZ.backend,
          afterMs: this.now() - ZZ.atMs
        }))
      }
    }((ZZ => {
      Promise.resolve().then((() => QZ(42360))).then((fZ => {
        let {
          sendOffGameLoss: QZ
        } = fZ;
        QZ(ZZ)
      }), (ZZ => {
        console.warn("A graphics loss outside a game couldn't be counted", ZZ)
      }))
    }))
  },
  44795: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => gZ,
      e: () => GZ,
      g: () => IZ,
      i: () => pZ
    });
    var aZ = QZ(44733),
      sZ = QZ(42505);
    const GZ = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(ZZ) {
        this.change((() => {
          this.page = ZZ
        }))
      }
      setSessionFiles(ZZ) {
        const fZ = void 0 !== this.session && void 0 === ZZ;
        if (this.change((() => {
            this.session = ZZ
          })), fZ)
          for (const QZ of [...this.pageListeners]) QZ()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(ZZ) {
        return this.pageListeners.add(ZZ), () => {
          this.pageListeners.delete(ZZ)
        }
      }
      setFollower(ZZ) {
        this.follower = ZZ, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const ZZ of [...this.wantedListeners]) ZZ();
        this.startFollower()
      }
      onWanted(ZZ) {
        return this.wantedListeners.add(ZZ), () => {
          this.wantedListeners.delete(ZZ)
        }
      }
      onChange(ZZ) {
        return this.listeners.add(ZZ), () => {
          this.listeners.delete(ZZ)
        }
      }
      startFollower() {
        const ZZ = this.follower;
        this.isWanted && null !== ZZ && (this.follower = null, ZZ((() => {
          this.follower = ZZ
        })))
      }
      change(ZZ) {
        const fZ = this.current;
        if (ZZ(), this.current !== fZ)
          for (const QZ of this.listeners) QZ()
      }
    };

    function pZ(ZZ, fZ) {
      return {
        ...ZZ,
        armourAtlasUrl: () => {
          var QZ, aZ;
          return null !== (QZ = null === (aZ = fZ()) || void 0 === aZ ? void 0 : aZ.armourAtlasUrl()) && void 0 !== QZ ? QZ : ZZ.armourAtlasUrl()
        },
        lifeformAtlasUrl: QZ => rZ(fZ(), (ZZ => ZZ.LIFEFORM_ATLAS_PATHS[QZ]), (() => ZZ.lifeformAtlasUrl(QZ))),
        groupAtlasUrl: QZ => rZ(fZ(), (ZZ => ZZ.GROUP_ATLAS_PATHS[QZ]), (() => ZZ.groupAtlasUrl(QZ))),
        particleItemUrl: aZ => NZ(fZ(), (async () => {
          const ZZ = await QZ.e(52).then((() => QZ(55994))).catch((() => null));
          return (null === ZZ || void 0 === ZZ ? void 0 : ZZ.particleItemSprite(aZ)) || null
        }), (() => ZZ.particleItemUrl(aZ))),
        blockImageUrl: QZ => NZ(fZ(), (async () => {
          var ZZ, fZ;
          return null !== (ZZ = null === (fZ = await yZ()) || void 0 === fZ ? void 0 : fZ.blockImageName(QZ)) && void 0 !== ZZ ? ZZ : null
        }), (() => ZZ.blockImageUrl(QZ)))
      }
    }

    function yZ() {
      return (0, sZ.h)().catch((() => null))
    }

    function rZ(ZZ, fZ, QZ) {
      return NZ(ZZ, (async () => {
        var ZZ;
        const QZ = await yZ(),
          aZ = null === QZ ? null : fZ(QZ),
          sZ = null !== (ZZ = null === aZ || void 0 === aZ ? void 0 : aZ.slice(aZ.lastIndexOf("/") + 1)) && void 0 !== ZZ ? ZZ : null;
        return "Player_Atlas" === sZ ? null : sZ
      }), QZ)
    }
    async function NZ(ZZ, fZ, QZ) {
      if (null !== ZZ) {
        const QZ = await fZ(),
          aZ = null === QZ ? null : ZZ.textureUrl(QZ);
        if (null !== aZ) return aZ
      }
      return QZ()
    }
    const gZ = 0;

    function IZ(ZZ) {
      const fZ = [aZ.e.ArmourAtlas, aZ.e.LifeformAtlas, aZ.e.GroupAtlas, aZ.e.BlockImage, aZ.e.Particle];
      ZZ.reload(fZ, (ZZ => {
        switch (ZZ.kind) {
          case aZ.e.Particle:
            return ZZ.index === aZ.h.Item;
          case aZ.e.LifeformAtlas:
            return ZZ.word !== gZ;
          default:
            return !0
        }
      }))
    }
  },
  44631: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => aZ,
      c: () => yZ,
      d: () => sZ,
      f: () => GZ
    });
    const aZ = 1e3;

    function sZ() {
      rZ((() => {
        window.location.reload()
      }))
    }

    function GZ() {
      return new Promise((() => {}))
    }

    function pZ(ZZ) {
      rZ((() => {
        window.location.replace(ZZ(window.location.href))
      }))
    }

    function yZ(ZZ) {
      Promise.resolve().then((() => QZ(128))).then((fZ => {
        let {
          currentUrl: QZ
        } = fZ;
        pZ((() => QZ.mergeSearchParamsInto(ZZ)))
      }), (() => {
        pZ((() => ZZ))
      }))
    }

    function rZ(ZZ) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => QZ(2333))).then((fZ => {
        let {
          prepareForUnloadWithoutConfirmation: QZ
        } = fZ;
        try {
          QZ()
        } catch (aZ) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", aZ), window.onbeforeunload = null
        }
        ZZ()
      }), (() => {
        window.onbeforeunload = null, ZZ()
      })) : ZZ()
    }
  },
  42087: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => LZ,
      B: () => cZ,
      F: () => AZ,
      d: () => dZ,
      h: () => oZ,
      i: () => XZ,
      j: () => WZ,
      m: () => JZ,
      q: () => bZ,
      r: () => nZ,
      u: () => EZ,
      y: () => SZ
    });
    var aZ = QZ(7599);
    const sZ = 30,
      GZ = 4,
      pZ = 10,
      yZ = 5,
      rZ = 3;
    let NZ = 0,
      gZ = [],
      IZ = !1,
      CZ = !1,
      KZ = null,
      vZ = !1,
      uZ = Number.NEGATIVE_INFINITY,
      qZ = [],
      zZ = [],
      hZ = [];

    function oZ() {
      0 === NZ && (IZ = !1, CZ = !1, KZ = null, vZ = !1), NZ++;
      let ZZ = !1;
      return () => {
        ZZ || (ZZ = !0, NZ--)
      }
    }

    function nZ() {
      var ZZ;
      let fZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : sZ,
        QZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      NZ + gZ.length === 0 && (IZ = !1);
      const aZ = {
        fps: fZ,
        costAware: null !== (ZZ = QZ.costAware) && void 0 !== ZZ && ZZ
      };
      return aZ.costAware && !gZ.some(eZ) && (zZ = []), gZ.push(aZ), () => {
        const ZZ = gZ.indexOf(aZ);
        ZZ >= 0 && gZ.splice(ZZ, 1)
      }
    }

    function JZ(ZZ) {
      ZZ && !CZ && (CZ = !0, KZ = performance.now())
    }

    function cZ() {
      return KZ
    }

    function bZ(ZZ) {
      vZ = ZZ
    }

    function AZ() {
      return vZ
    }

    function WZ(ZZ) {
      IZ = ZZ
    }

    function SZ() {
      return NZ > 0
    }

    function LZ(ZZ) {
      if ((0, aZ.c)(ZZ), NZ + gZ.length > 0) {
        const fZ = MZ() ? zZ.length < rZ ? 0 : Math.min(...zZ) : 0;
        if (IZ || ZZ - uZ < function(ZZ, fZ) {
            return Math.max(1e3 / ZZ, pZ * fZ)
          }(Math.min(NZ > 0 ? sZ : 1 / 0, ...gZ.map((ZZ => ZZ.fps))), fZ) - GZ) return !1
      }
      return uZ = ZZ, !0
    }

    function eZ(ZZ) {
      return ZZ.costAware
    }

    function MZ() {
      return 0 === NZ && gZ.length > 0 && gZ.every(eZ)
    }

    function XZ() {
      const ZZ = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return hZ.push(ZZ), () => (hZ = hZ.filter((fZ => fZ !== ZZ)), ZZ)
    }

    function dZ(ZZ) {
      return qZ.push(ZZ), () => {
        qZ = qZ.filter((fZ => fZ !== ZZ))
      }
    }

    function EZ(ZZ) {
      MZ() && (zZ.push(ZZ), zZ.length > yZ && zZ.shift());
      for (const aZ of hZ) aZ.draws++, aZ.costMs += ZZ, aZ.maxMs = Math.max(aZ.maxMs, ZZ);
      if (0 === qZ.length) return;
      const fZ = qZ;
      qZ = [];
      for (const aZ of fZ) try {
        aZ()
      } catch (QZ) {
        console.warn("[bloxd-previews] an after-draw callback threw", QZ)
      }
    }
  },
  44799: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => GZ
    });
    var aZ = QZ(44805),
      sZ = QZ(44795);
    const GZ = new class {
      constructor(ZZ) {
        this.pack = ZZ, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ZZ.onWanted((() => {
          this.release()
        }))
      }
      setGame(ZZ) {
        if (void 0 === ZZ && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const fZ = this.inGame();
        if (this.game = ZZ, this.update(), this.inGame() !== fZ)
          for (const QZ of this.gameListeners) QZ()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(ZZ) {
        return this.gameListeners.add(ZZ), () => {
          this.gameListeners.delete(ZZ)
        }
      }
      unwantedLeave(ZZ) {
        ZZ && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(ZZ) {
        null !== ZZ && ZZ === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const ZZ = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, ZZ && this.setGame(void 0)
      }
      setSettled(ZZ) {
        this.settle = ZZ, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, aZ.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(sZ.e)
  },
  44789: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44772: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44779: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44769: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44784: ZZ => {
    ZZ.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);