export const id = 314;
export const ids = [314];
export const modules = {
  45049: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC
    });
    var IC = zC(1707),
      wC = zC(1324);
    const cC = "canvas gave no texture",
      gC = 8,
      yC = 5,
      kC = "canvasTextureLines",
      GC = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;

    function vC(CC) {
      try {
        var FC;
        const zC = Number(null !== (FC = sessionStorage.getItem(kC)) && void 0 !== FC ? FC : 0);
        return zC < ("preview" === CC ? yC : gC) && (sessionStorage.setItem(kC, String(zC + 1)), !0)
      } catch {
        return !1
      }
    }

    function pC(CC) {
      var FC;
      let zC = null === CC || void 0 === CC || null === (FC = CC.kY) || void 0 === FC ? void 0 : FC.call(CC);
      for (; void 0 !== zC;) {
        var gC, yC;
        const [, FC, kC, pC, nC, MC] = null !== (gC = GC.exec(zC)) && void 0 !== gC ? gC : [];
        void 0 !== FC && vC(FC) && (0, IC.logClientLineFromEveryPage)(cC, {
          ...(0, wC.c)(),
          canvas: FC,
          what: kC,
          why: pC,
          frames: nC,
          ms: MC
        }), zC = null === CC || void 0 === CC || null === (yC = CC.kY) || void 0 === yC ? void 0 : yC.call(CC)
      }
    }
  },
  45036: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC,
      f: () => cC
    });
    var IC = zC(3244),
      wC = zC(162);

    function cC(CC, FC) {
      return null !== CC.gameSource && (0, IC.k)(FC, CC.gameSource)
    }

    function gC(CC, FC) {
      if (null === CC.gameSource || "" === CC.gameSource || null === FC) return !0;
      const zC = (0, wC.k)(FC) ? (0, wC.u)(FC) : null;
      return null !== zC && cC(CC, zC)
    }
  },
  44962: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => pC
    });
    var IC = zC(460);

    function wC(CC, FC) {
      const {
        width: zC,
        height: IC
      } = CC, wC = 32 - Math.clz32(Math.max(zC, IC)), gC = Array.from({
        length: wC
      }, ((CC, FC) => [Math.max(zC >> FC, 1), Math.max(IC >> FC, 1)])), yC = new Uint8Array(gC.reduce(((CC, FC) => {
        let [zC, IC] = FC;
        return CC + zC * IC * 4
      }), 0));
      let kC = CC.pixels,
        GC = gC[0],
        vC = 0;
      for (const [pC, nC] of gC.entries()) {
        const CC = yC.subarray(vC, vC + nC[0] * nC[1] * 4);
        0 !== pC || FC ? cC(kC, GC, CC, nC, FC) : CC.set(kC), kC = CC, GC = nC, vC += CC.length
      }
      return {
        width: zC,
        height: IC,
        texels: yC
      }
    }

    function cC(CC, FC, zC, IC, wC) {
      let [cC, gC] = FC, [yC, kC] = IC;
      const GC = new Float64Array(7),
        vC = (FC, zC, IC, wC) => {
          GC.fill(0);
          for (let gC = zC; gC < wC; gC++)
            for (let zC = FC; zC < IC; zC++) {
              const FC = 4 * (gC * cC + zC),
                IC = CC[FC + 3];
              GC[3] += IC;
              for (let zC = 0; zC < 3; zC++) GC[zC] += CC[FC + zC] * IC, GC[4 + zC] += CC[FC + zC]
            }
        },
        pC = (CC, FC, zC) => Math.floor(Math.max(CC, 0) * zC / FC),
        nC = (CC, FC, zC) => Math.min(Math.ceil((Math.min(CC, FC - 1) + 1) * zC / FC), zC);
      for (let MC = 0, NC = 0; MC < kC; MC++) {
        const [CC, FC] = [pC(MC, kC, gC), nC(MC, kC, gC)];
        for (let IC = 0; IC < yC; IC++, NC += 4) {
          const [iC, tC] = [pC(IC, yC, cC), nC(IC, yC, cC)], JC = (tC - iC) * (FC - CC);
          vC(iC, CC, tC, FC);
          let [fC, UC] = [GC[3], 0];
          if (zC[NC + 3] = Math.round(fC / JC), 0 === fC) {
            const [CC, FC, zC] = GC.subarray(4);
            wC && (vC(pC(IC - 2, yC, cC), pC(MC - 2, kC, gC), nC(IC + 2, yC, cC), nC(MC + 2, kC, gC)), fC = GC[3]), 0 === fC && (GC.set([CC, FC, zC], 4), [fC, UC] = [JC, 4])
          }
          for (let CC = 0; CC < 3; CC++) zC[NC + CC] = Math.round(GC[UC + CC] / fC)
        }
      }
    }
    var gC = zC(42747),
      yC = zC(44970);

    function kC(CC, FC) {
      const zC = new Uint8ClampedArray(CC.length);
      for (let IC = 0; IC < CC.length; IC += 4) zC[IC] = Math.round(CC[IC] * FC[0] / 255), zC[IC + 1] = Math.round(CC[IC + 1] * FC[1] / 255), zC[IC + 2] = Math.round(CC[IC + 2] * FC[2] / 255), zC[IC + 3] = CC[IC + 3];
      return zC
    }

    function GC(CC) {
      return [CC >>> 16 & 255, CC >>> 8 & 255, 255 & CC]
    }
    async function vC(CC) {
      return (0, gC.e)((() => (0, yC.l)({
        Helmet: zC(44999),
        Chestplate: zC(45006),
        Gauntlets: zC(45008),
        Leggings: zC(45010),
        Boots: zC(45013)
      } [IC.c[CC]])))
    }
    const pC = new class {
      constructor() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : vC,
          FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : yC.v,
          zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : yC.s;
        this.decode = CC, this.register = FC, this.registerWithLevels = zC, this.decoded = new Map
      }
      warm() {
        for (let CC = 0; CC < IC.c.length; CC++) this.part(CC).catch((FC => {
          console.warn(`The grayscale armour ${IC.c[CC]} image didn't decode ahead of use`, FC)
        }))
      }
      async load(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const {
          width: cC,
          height: gC,
          pixels: vC
        } = await this.part(CC), pC = kC(vC, GC(FC)), nC = null === zC ? null : this.registerWithLevels((() => wC({
          width: cC,
          height: gC,
          pixels: new Uint8Array(pC.buffer)
        }, zC.bleed)));
        if (null !== nC) return nC;
        const MC = `grayscale armour ${IC.c[CC]}`,
          NC = () => createImageBitmap(new ImageData(pC, cC, gC), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          });
        let iC;
        try {
          iC = await NC()
        } catch (tC) {
          throw new yC.g("decode", MC, {
            cause: tC
          })
        }
        return {
          id: this.register(iC, new Uint8Array(pC.buffer), NC, MC),
          width: cC,
          height: gC
        }
      }
      part(CC) {
        const FC = this.decoded.get(CC);
        if (void 0 !== FC) return FC;
        const zC = this.decode(CC).catch((FC => {
          throw this.decoded.delete(CC), FC instanceof yC.g ? FC : new yC.g("decode", `grayscale armour ${IC.c[CC]}`, {
            cause: FC
          })
        }));
        return this.decoded.set(CC, zC), zC
      }
    }
  },
  44873: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC,
      e: () => vC
    });
    var IC = zC(7725),
      wC = zC(1088),
      cC = zC(53),
      gC = zC(1080),
      yC = zC(6709),
      kC = zC(42471);
    const GC = "webGpuHiddenKills";

    function vC(CC, FC, zC) {
      return zC || 0 !== (null === CC || void 0 === CC ? void 0 : CC.terrainCompiling) ? "waiting" : CC.terrainOpaque + CC.terrainTransparent > 0 ? "ground" : 0 === FC ? "empty" : "waiting"
    }

    function pC(CC, FC) {
      const zC = CC;
      return {
        lastKillAt: "number" === typeof(null === zC || void 0 === zC ? void 0 : zC.lastKillAt) && Number.isFinite(zC.lastKillAt) && zC.lastKillAt <= FC ? zC.lastKillAt : null,
        restoresAt: Array.isArray(null === zC || void 0 === zC ? void 0 : zC.restoresAt) ? zC.restoresAt.filter((CC => "number" === typeof CC && CC > FC - 864e5 && CC <= FC)) : []
      }
    }
    const nC = new class {
      constructor(CC) {
        this.deps = CC, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.drawFrameAt = null, this.frameHidden = !1, this.log = null, this.awaited = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(CC, FC) {
        let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          IC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          wC = null;
        "game" === zC && (wC = this.watch(FC, IC), IC && (this.drawFrameAt = FC)), this.frameAt = FC;
        const cC = this.mark(FC, zC),
          {
            FY: gC
          } = CC;
        return null === gC || void 0 === gC || gC(cC), wC
      }
      mark(CC, FC) {
        if (this.heldBack = null, this.frameHidden = !1, !this.deps.inArm() || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(CC) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !0 !== this.deps.on() || !this.frameHidden || "game" !== FC || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const zC = this.deps.wallNow(),
          IC = this.readLog(zC);
        return this.restoredCount >= 3 ? this.heldBack = "max" : IC.restoresAt.length >= 3 ? this.heldBack = "day" : null !== IC.lastKillAt && zC - IC.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(CC) {
        return (null === this.log || Math.abs(CC - this.log.readAt) >= 1e3) && (this.log = {
          log: pC(this.deps.readLog(), CC),
          readAt: CC
        }), this.log.log
      }
      noteKill(CC) {
        const FC = this.deps.wallNow(),
          {
            restoresAt: zC
          } = pC(this.deps.readLog(), FC),
          IC = {
            lastKillAt: FC,
            restoresAt: CC ? [...zC, FC] : zC
          };
        this.log = {
          log: IC,
          readAt: FC
        }, this.deps.writeLog(IC)
      }
      watch(CC, FC) {
        const zC = this.awaited;
        null !== zC && null === this.due && FC && !this.deps.pageHidden() && null !== this.drawFrameAt && (zC.shownMs += Math.min(Math.max(0, CC - this.drawFrameAt), 1e3), null === zC.firstFrameMs && zC.shownMs >= 1e4 && (this.due = "unshown"));
        const IC = this.due;
        return null === IC || null !== this.fellBack ? null : (this.fellBack = IC, this.awaited = null, IC)
      }
      lost(CC, FC) {
        var zC, wC;
        this.lossCount++;
        const cC = !0 === this.deps.on() && !0 === (null === CC || void 0 === CC || null === (zC = (wC = CC).fY) || void 0 === zC ? void 0 : zC.call(wC));
        var gC;
        (this.frameHidden && this.noteKill(cC), cC) ? (this.restoredCount++, this.awaited = {
          since: null !== (gC = this.frameAt) && void 0 !== gC ? gC : 0,
          shownMs: 0,
          firstFrameMs: null,
          emptyFromMs: null
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== FC && (0, IC.p)(FC) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return cC
      }
      gameDrew(CC, FC) {
        var zC, IC;
        const wC = this.awaited;
        if (null === wC || null !== this.due || CC <= wC.since) return null;
        const {
          shownMs: cC
        } = wC;
        wC.firstFrameMs ??= cC, wC.emptyFromMs = "empty" === FC ? null !== (zC = wC.emptyFromMs) && void 0 !== zC ? zC : cC : null;
        const gC = cC >= 15e3,
          yC = cC - (null !== (IC = wC.emptyFromMs) && void 0 !== IC ? IC : cC) >= 1e3;
        return "waiting" !== FC && ("empty" !== FC || gC && yC) ? (this.awaited = null, {
          firstFrameMs: wC.firstFrameMs,
          endMs: cC,
          view: FC
        }) : (this.due = gC ? "no_ground" : null, null)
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
        var CC;
        return null !== this.fellBack || null === this.awaited ? null !== (CC = this.fellBack) && void 0 !== CC ? CC : this.heldBack : null === this.awaited.firstFrameMs ? "unshown" : "no_ground"
      }
    }({
      inArm: yC.c,
      on: yC.f,
      hidden: CC => "hidden" === (0, gC.n)((0, wC.i)(), CC),
      restoresSkipped: () => (0, kC.X)(),
      adapterRestoreLost: () => (0, kC.U)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, wC.f)(),
      wallNow: () => Date.now(),
      readLog: () => cC.k.getItem(GC),
      writeLog: CC => {
        cC.k.setItem(GC, CC)
      }
    })
  },
  44957: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => vC,
      g: () => SC,
      k: () => tC,
      l: () => JC,
      o: () => UC
    });
    var IC = zC(4229),
      wC = zC(1858),
      cC = zC(42662),
      gC = zC(42720),
      yC = zC(42715),
      kC = zC(44962),
      GC = zC(44970);
    const vC = 396,
      pC = 1,
      nC = 2,
      MC = 3,
      NC = 1,
      iC = 2,
      tC = {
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
      JC = {
        File: 0,
        Item: 1
      },
      fC = [15e3, 6e4];

    function UC(CC) {
      (0, gC.l)().catch((() => {}));
      let FC = null;
      return {
        glbUrl: CC,
        lifeformAtlasUrl: async CC => (await (0, gC.l)()).lifeformAtlasUrl(CC),
        armourAtlasUrl: async () => (await zC.e(9).then((() => zC(40297)))).armourAtlasUrl,
        capeUrl: async CC => (await (0, gC.l)()).capeUrl(CC),
        attachmentImageUrl: async CC => (await (0, gC.l)()).attachmentImageUrl(CC),
        blockImageUrl: async CC => (await (0, gC.l)()).blockImageUrl(CC),
        groupAtlasUrl: async CC => (await (0, gC.l)()).groupAtlasUrl(CC),
        particleTextureUrl: async CC => (await (0, gC.l)()).particleTextureUrl(CC),
        particleItemUrl: async CC => (FC ??= zC.e(53).then((() => zC(56201))).catch((CC => {
          throw FC = null, CC
        })), (await FC).particleItemUrl(CC))
      }
    }
    class SC {
      constructor(CC, FC) {
        var zC, IC, wC, cC, vC;
        let pC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = CC, this.onFailure = FC, this.loading = new Map, this.late = new Map, this.failed = new Set, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.zi = !1;
        const nC = null !== (zC = pC.pace) && void 0 !== zC ? zC : yC.i,
          MC = null !== (IC = pC.load) && void 0 !== IC ? IC : (CC, FC, zC, IC) => (0, GC.o)(this, CC, pC.fetchImage, FC, zC, IC);
        this.load = (CC, FC, zC, IC) => nC((() => MC(CC, FC, zC, IC))), this.release = null !== (wC = pC.release) && void 0 !== wC ? wC : CC => {
          (0, GC.y)(this, CC)
        }, this.fetchFile = null !== (cC = pC.fetchFile) && void 0 !== cC ? cC : CC => (0, gC.h)(CC), this.greyscaleArmour = null !== (vC = pC.greyscaleArmour) && void 0 !== vC ? vC : kC.d, this.onLateAnswer = pC.onLateAnswer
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
      glbWritten(CC, FC) {
        this.glbWrittenImages.set(CC, EC(FC))
      }
      glbTaken(CC, FC) {
        const zC = this.glbWrittenImages.get(CC);
        this.glbWrittenImages.delete(CC), FC && this.setGlbImages(CC, void 0 !== zC && zC.length > 0 ? zC : void 0)
      }
      setGlbImages(CC, FC) {
        var zC;
        this.glbTakenCount.set(CC, (null !== (zC = this.glbTakenCount.get(CC)) && void 0 !== zC ? zC : 0) + 1), void 0 === FC ? this.glbImages.delete(CC) : this.glbImages.set(CC, FC);
        const IC = new Map;
        for (const wC of [this.loading, this.late])
          for (const [FC, {
              key: zC
            }] of wC) zC.kind === tC.Glb && zC.word === CC && IC.set(FC, zC);
        for (let wC = this.ready.length - 1; wC >= 0; wC--) {
          const {
            key: FC,
            id: zC
          } = this.ready[wC];
          FC.kind === tC.Glb && FC.word === CC && (this.ready.splice(wC, 1), null !== zC && (this.answered.delete(zC), this.release(zC)), IC.set(PC(FC), FC))
        }
        this.loadAgain(IC.values())
      }
      onEvent(CC) {
        if (this.zi) return;
        const FC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
        for (let zC = 0; zC + 8 <= CC.byteLength; zC += 8) {
          const CC = FC.getUint8(zC),
            IC = FC.getUint32(zC + 4, !0);
          if (CC === MC) {
            this.onReleased(IC);
            continue
          }
          const wC = FC.getUint8(zC + 3),
            cC = 0 === (wC & NC) ? void 0 : {
              bleed: 0 !== (wC & iC)
            },
            gC = {
              kind: FC.getUint8(zC + 1),
              index: FC.getUint8(zC + 2),
              word: IC,
              mips: cC
            };
          CC === pC ? this.want(gC) : CC === nC && (this.loading.delete(PC(gC)), this.forgetFailure(PC(gC)))
        }
      }
      onReleased(CC) {
        const FC = this.answered.get(CC);
        if (this.answered.delete(CC), this.release(CC), void 0 !== FC) {
          for (const CC of this.answered.values())
            if (PC(CC) === PC(FC)) return;
          this.forgetFailure(PC(FC))
        }
      }
      reload(CC, FC) {
        const zC = zC => CC.includes(zC.kind) && (void 0 === FC || FC(zC)),
          IC = new Map;
        for (const wC of this.answered.values()) zC(wC) && IC.set(PC(wC), wC);
        for (const wC of [this.loading, this.late])
          for (const [CC, {
              key: FC
            }] of wC) zC(FC) && IC.set(CC, FC);
        this.loadAgain(IC.values())
      }
      loadAgain(CC) {
        for (const FC of CC) this.loading.delete(PC(FC)), this.want(FC)
      }
      drain(CC) {
        if (null !== CC)
          for (; this.ready.length > 0;) {
            if (!CC(vC, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.zi = !0, this.loading.clear();
        for (const CC of this.late.keys()) this.forgetFailure(CC);
        this.failed.clear(), this.ready.length = 0;
        for (const CC of this.answered.keys()) this.release(CC);
        this.answered.clear()
      }
      want(CC) {
        const FC = PC(CC);
        if (this.loading.has(FC)) return;
        this.forgetFailure(FC);
        const zC = {
          key: CC
        };
        this.loading.set(FC, zC), this.loadKey(CC).then((IC => {
          this.zi || this.loading.get(FC) !== zC ? this.release(IC.id) : (this.loading.delete(FC), this.answerLoaded(CC, IC))
        }), (IC => {
          if (this.zi || this.loading.get(FC) !== zC) return;
          this.loading.delete(FC), this.onFailure({
            key: CC,
            error: IC
          });
          const wC = aC(IC);
          this.ready.push({
            record: OC(CC, wC, null),
            key: CC,
            id: null
          }), CC.kind !== tC.Particle && this.failed.add(FC), this.tryLater(CC, wC, 0)
        }))
      }
      answerLoaded(CC, FC) {
        this.failed.delete(PC(CC)), this.answered.set(FC.id, CC), this.ready.push({
          record: OC(CC, cC.d.Loaded, FC),
          key: CC,
          id: FC.id
        })
      }
      tryLater(CC, FC, zC) {
        const IC = PC(CC);
        if (RC.includes(FC) && this.failed.delete(IC), zC >= fC.length || HC.includes(FC) || CC.kind === tC.Particle) return;
        const wC = setTimeout((() => {
            this.loadKey(CC).then((FC => {
              var zC;
              this.late.get(IC) === cC ? (this.late.delete(IC), this.answerLoaded(CC, FC), null === (zC = this.onLateAnswer) || void 0 === zC || zC.call(this)) : this.release(FC.id)
            }), (FC => {
              this.late.get(IC) === cC && (this.late.delete(IC), this.tryLater(CC, aC(FC), zC + 1))
            }))
          }), fC[zC]),
          cC = {
            key: CC,
            timer: wC
          };
        this.late.set(IC, cC)
      }
      forgetFailure(CC) {
        var FC;
        this.failed.delete(CC), clearTimeout(null === (FC = this.late.get(CC)) || void 0 === FC ? void 0 : FC.timer), this.late.delete(CC)
      }
      async loadKey(CC) {
        var FC, zC = this;
        const IC = function(FC, IC) {
          var wC;
          let cC = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return zC.load(FC, IC, cC, null !== (wC = CC.mips) && void 0 !== wC ? wC : null)
        };
        switch (CC.kind) {
          case tC.Glb:
            return IC(await this.glbImage(CC), "none");
          case tC.LifeformAtlas:
            return IC(WC(await this.sources.lifeformAtlasUrl(CC.word), CC), "none", !0);
          case tC.ArmourAtlas:
            return IC(WC(await this.sources.armourAtlasUrl(), CC), "none");
          case tC.Cape:
            return IC(WC(await this.sources.capeUrl(CC.word), CC), "none");
          case tC.AttachmentImage:
            return IC(WC(await this.sources.attachmentImageUrl(CC.word), CC), "none");
          case tC.GroupAtlas:
            return IC(WC(await this.sources.groupAtlasUrl(CC.word), CC), "none");
          case tC.BlockImage:
            return IC(WC(await this.sources.blockImageUrl(CC.word), CC), "none");
          case tC.Particle:
            return IC(WC(await (CC.index === JC.Item ? this.sources.particleItemUrl(CC.word) : this.sources.particleTextureUrl(CC.word)), CC), "flipY");
          case tC.GreyscaleArmour:
            return this.greyscaleArmour.load(CC.index, CC.word, null !== (FC = CC.mips) && void 0 !== FC ? FC : null);
          default:
            throw new VC(cC.d.NoUrl, `image kind ${CC.kind}`)
        }
      }
      async glbImage(CC) {
        var FC;
        let zC = this.glbImages.get(CC.word);
        if (void 0 === zC) {
          const FC = this.glbTakenCount.get(CC.word),
            IC = WC(await this.sources.glbUrl(CC.word), CC);
          try {
            zC = EC(await this.fetchFile(IC))
          } catch (wC) {
            throw new GC.g("fetch", IC, {
              cause: wC
            })
          }
          this.glbTakenCount.get(CC.word) === FC && this.glbImages.set(CC.word, zC)
        }
        const IC = null === (FC = zC) || void 0 === FC ? void 0 : FC[CC.index];
        if (!IC) throw new VC(cC.d.NoImage, `image ${CC.index} of file ${2147483647&CC.word}`);
        return IC
      }
    }

    function PC(CC) {
      let {
        kind: FC,
        index: zC,
        word: IC
      } = CC;
      return `${FC}:${zC}:${IC}`
    }

    function WC(CC, FC) {
      if (null === CC) throw new VC(cC.d.NoUrl, `no URL for image ${PC(FC)}`);
      return CC
    }
    class VC extends Error {
      constructor(CC, FC) {
        super(`${FC} is missing`), this.status = CC, this.name = "MissingImageError"
      }
    }

    function aC(CC) {
      if (CC instanceof VC) return CC.status;
      const FC = !(CC instanceof GC.g);
      if (FC && !(0, wC.f)(CC)) return cC.d.Other;
      if (!FC && "decode" === CC.stage) return cC.d.Decode;
      const zC = FC ? null : CC.cause;
      return zC instanceof IC.e ? zC.retryable ? cC.d.HttpServer : cC.d.HttpRefused : "onLine" in navigator && !navigator.onLine ? cC.d.Offline : FC ? cC.d.gn : zC instanceof IC.g ? cC.d.Stalled : cC.d.Fetch
    }
    const HC = [cC.d.HttpRefused, cC.d.NoUrl, cC.d.NoImage, cC.d.Other],
      RC = [cC.d.NoUrl, cC.d.NoImage];

    function OC(CC, FC, zC) {
      var IC, wC, cC;
      const gC = new Uint8Array(16),
        yC = new DataView(gC.buffer);
      return yC.setUint8(0, CC.kind), yC.setUint8(1, CC.index), yC.setUint8(2, FC), yC.setUint32(4, CC.word, !0), yC.setUint32(8, null !== (IC = null === zC || void 0 === zC ? void 0 : zC.id) && void 0 !== IC ? IC : 0, !0), yC.setUint16(12, Math.min(null !== (wC = null === zC || void 0 === zC ? void 0 : zC.width) && void 0 !== wC ? wC : 0, 65535), !0), yC.setUint16(14, Math.min(null !== (cC = null === zC || void 0 === zC ? void 0 : zC.height) && void 0 !== cC ? cC : 0, 65535), !0), gC
    }
    const bC = 1179937895,
      xC = 1313821514,
      ZC = 5130562;

    function EC(CC) {
      var FC;
      const zC = new DataView(CC.buffer, CC.byteOffset, CC.byteLength);
      if (CC.byteLength < 20 || zC.getUint32(0, !0) !== bC || zC.getUint32(16, !0) !== xC) return [];
      let IC, wC = 20 + zC.getUint32(12, !0);
      try {
        IC = JSON.parse((new TextDecoder).decode(CC.subarray(20, wC)))
      } catch {
        return []
      }
      for (; wC + 8 <= CC.byteLength && zC.getUint32(wC + 4, !0) !== ZC;) wC += 8 + zC.getUint32(wC, !0);
      const cC = null !== (FC = IC.images) && void 0 !== FC ? FC : [];
      if (0 === cC.length || wC + 8 > CC.byteLength) return cC.map((() => null));
      const gC = CC.subarray(wC + 8, Math.min(CC.byteLength, wC + 8 + zC.getUint32(wC, !0)));
      return cC.map((CC => {
        var FC, zC, wC;
        const cC = void 0 === CC.bufferView || null === (FC = IC.bufferViews) || void 0 === FC ? void 0 : FC[CC.bufferView];
        if (!cC || 0 !== (null !== (zC = cC.buffer) && void 0 !== zC ? zC : 0) || void 0 === cC.byteLength) return null;
        const yC = null !== (wC = cC.byteOffset) && void 0 !== wC ? wC : 0,
          kC = yC + cC.byteLength;
        return kC <= gC.byteLength ? gC.slice(yC, kC) : null
      }))
    }
  },
  44880: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC
    });
    var IC = zC(1350),
      wC = zC(1088),
      cC = zC(1080),
      gC = zC(42776);
    const yC = new class {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.report = CC, this.now = FC, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
      }
      setGameInView(CC) {
        this.gameInView = CC
      }
      watch(CC, FC) {
        this.watched.has(CC) || (this.watched.add(CC), CC.addEventListener("webglcontextlost", (() => {
          this.watched.has(CC) && this.lost(FC())
        })), CC.addEventListener("webglcontextrestored", (() => {
          this.watched.has(CC) && this.restored()
        })))
      }
      drop(CC) {
        this.watched.delete(CC)
      }
      lost(CC, FC, zC) {
        var yC;
        if (this.gameInView()) return void(this.pending = null);
        const kC = CC === gC.e.webgpu;
        if (kC && (null === (yC = this.pending) || void 0 === yC ? void 0 : yC.backend) === CC && void 0 === FC) return;
        const GC = (0, IC.t)() ? "loading" : "home";
        this.pending = {
          atMs: this.now(),
          place: GC,
          backend: CC
        }, this.report({
          what: "lost",
          place: GC,
          backend: CC,
          page: (0, cC.n)(kC ? (0, wC.i)() : null),
          browserMessage: FC,
          reason: zC
        })
      }
      drew() {
        null !== this.pending && this.pending.backend === gC.e.webgpu && this.restored()
      }
      restored() {
        const {
          pending: CC
        } = this;
        null !== CC && (this.pending = null, this.report({
          what: "restored",
          place: CC.place,
          backend: CC.backend,
          afterMs: this.now() - CC.atMs
        }))
      }
    }((CC => {
      Promise.resolve().then((() => zC(42568))).then((FC => {
        let {
          sendOffGameLoss: zC
        } = FC;
        zC(CC)
      }), (CC => {
        console.warn("A graphics loss outside a game couldn't be counted", CC)
      }))
    }))
  },
  45021: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => vC,
      h: () => cC,
      k: () => pC,
      n: () => gC
    });
    var IC = zC(44957),
      wC = zC(42720);
    const cC = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(CC) {
        this.change((() => {
          this.page = CC
        }))
      }
      setSessionFiles(CC) {
        const FC = void 0 !== this.session && void 0 === CC;
        if (this.change((() => {
            this.session = CC
          })), FC)
          for (const zC of [...this.pageListeners]) zC()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(CC) {
        return this.pageListeners.add(CC), () => {
          this.pageListeners.delete(CC)
        }
      }
      setFollower(CC) {
        this.follower = CC, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const CC of [...this.wantedListeners]) CC();
        this.startFollower()
      }
      onWanted(CC) {
        return this.wantedListeners.add(CC), () => {
          this.wantedListeners.delete(CC)
        }
      }
      onChange(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
      startFollower() {
        const CC = this.follower;
        this.isWanted && null !== CC && (this.follower = null, CC((() => {
          this.follower = CC
        })))
      }
      change(CC) {
        const FC = this.current;
        if (CC(), this.current !== FC)
          for (const zC of this.listeners) zC()
      }
    };

    function gC(CC, FC) {
      return {
        ...CC,
        armourAtlasUrl: () => {
          var zC, IC;
          return null !== (zC = null === (IC = FC()) || void 0 === IC ? void 0 : IC.armourAtlasUrl()) && void 0 !== zC ? zC : CC.armourAtlasUrl()
        },
        lifeformAtlasUrl: zC => kC(FC(), (CC => CC.LIFEFORM_ATLAS_PATHS[zC]), (() => CC.lifeformAtlasUrl(zC))),
        groupAtlasUrl: zC => kC(FC(), (CC => CC.GROUP_ATLAS_PATHS[zC]), (() => CC.groupAtlasUrl(zC))),
        particleItemUrl: IC => GC(FC(), (async () => {
          const CC = await zC.e(53).then((() => zC(56201))).catch((() => null));
          return (null === CC || void 0 === CC ? void 0 : CC.particleItemSprite(IC)) || null
        }), (() => CC.particleItemUrl(IC))),
        blockImageUrl: zC => GC(FC(), (async () => {
          var CC, FC;
          return null !== (CC = null === (FC = await yC()) || void 0 === FC ? void 0 : FC.blockImageName(zC)) && void 0 !== CC ? CC : null
        }), (() => CC.blockImageUrl(zC)))
      }
    }

    function yC() {
      return (0, wC.l)().catch((() => null))
    }

    function kC(CC, FC, zC) {
      return GC(CC, (async () => {
        var CC;
        const zC = await yC(),
          IC = null === zC ? null : FC(zC),
          wC = null !== (CC = null === IC || void 0 === IC ? void 0 : IC.slice(IC.lastIndexOf("/") + 1)) && void 0 !== CC ? CC : null;
        return "Player_Atlas" === wC ? null : wC
      }), zC)
    }
    async function GC(CC, FC, zC) {
      if (null !== CC) {
        const zC = await FC(),
          IC = null === zC ? null : CC.textureUrl(zC);
        if (null !== IC) return IC
      }
      return zC()
    }
    const vC = 0;

    function pC(CC) {
      const FC = [IC.k.ArmourAtlas, IC.k.LifeformAtlas, IC.k.GroupAtlas, IC.k.BlockImage, IC.k.Particle];
      CC.reload(FC, (CC => {
        switch (CC.kind) {
          case IC.k.Particle:
            return CC.index === IC.l.Item;
          case IC.k.LifeformAtlas:
            return CC.word !== vC;
          default:
            return !0
        }
      }))
    }
  },
  44860: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => IC,
      i: () => yC,
      l: () => wC,
      p: () => cC
    });
    const IC = 1e3;

    function wC() {
      kC((() => {
        window.location.reload()
      }))
    }

    function cC() {
      return new Promise((() => {}))
    }

    function gC(CC) {
      kC((() => {
        window.location.replace(CC(window.location.href))
      }))
    }

    function yC(CC) {
      Promise.resolve().then((() => zC(125))).then((FC => {
        let {
          currentUrl: zC
        } = FC;
        gC((() => zC.mergeSearchParamsInto(CC)))
      }), (() => {
        gC((() => CC))
      }))
    }

    function kC(CC) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => zC(2470))).then((FC => {
        let {
          prepareForUnloadWithoutConfirmation: zC
        } = FC;
        try {
          zC()
        } catch (IC) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", IC), window.onbeforeunload = null
        }
        CC()
      }), (() => {
        window.onbeforeunload = null, CC()
      })) : CC()
    }
  },
  42308: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => OC,
      E: () => WC,
      F: () => aC,
      e: () => QC,
      i: () => UC,
      k: () => EC,
      l: () => HC,
      o: () => PC,
      q: () => VC,
      r: () => SC,
      u: () => DC,
      x: () => RC
    });
    var IC = zC(7978);
    const wC = 30,
      cC = 4,
      gC = 10,
      yC = 5,
      kC = 3;
    let GC = 0,
      vC = [],
      pC = !1,
      nC = !1,
      MC = null,
      NC = !1,
      iC = Number.NEGATIVE_INFINITY,
      tC = [],
      JC = [],
      fC = [];

    function UC() {
      0 === GC && (pC = !1, nC = !1, MC = null, NC = !1), GC++;
      let CC = !1;
      return () => {
        CC || (CC = !0, GC--)
      }
    }

    function SC() {
      var CC;
      let FC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : wC,
        zC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      GC + vC.length === 0 && (pC = !1);
      const IC = {
        fps: FC,
        costAware: null !== (CC = zC.costAware) && void 0 !== CC && CC
      };
      return IC.costAware && !vC.some(xC) && (JC = []), vC.push(IC), () => {
        const CC = vC.indexOf(IC);
        CC >= 0 && vC.splice(CC, 1)
      }
    }

    function PC(CC) {
      CC && !nC && (nC = !0, MC = performance.now())
    }

    function WC() {
      return MC
    }

    function VC(CC) {
      NC = CC
    }

    function aC() {
      return NC
    }

    function HC(CC) {
      pC = CC
    }

    function RC() {
      return GC > 0
    }

    function OC(CC) {
      if ((0, IC.d)(CC), GC + vC.length > 0) {
        const FC = ZC() ? JC.length < kC ? 0 : Math.min(...JC) : 0;
        if (pC || CC - iC < bC(Math.min(GC > 0 ? wC : 1 / 0, ...vC.map((CC => CC.fps))), FC) - cC) return !1
      }
      return iC = CC, !0
    }

    function bC(CC, FC) {
      return Math.max(1e3 / CC, gC * FC)
    }

    function xC(CC) {
      return CC.costAware
    }

    function ZC() {
      return 0 === GC && vC.length > 0 && vC.every(xC)
    }

    function EC() {
      const CC = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return fC.push(CC), () => (fC = fC.filter((FC => FC !== CC)), CC)
    }

    function QC(CC) {
      return tC.push(CC), () => {
        tC = tC.filter((FC => FC !== CC))
      }
    }

    function DC(CC) {
      ZC() && (JC.push(CC), JC.length > yC && JC.shift());
      for (const IC of fC) IC.draws++, IC.costMs += CC, IC.maxMs = Math.max(IC.maxMs, CC);
      if (0 === tC.length) return;
      const FC = tC;
      tC = [];
      for (const IC of FC) try {
        IC()
      } catch (zC) {
        console.warn("[bloxd-previews] an after-draw callback threw", zC)
      }
    }
  },
  45028: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => cC
    });
    var IC = zC(45036),
      wC = zC(45021);
    const cC = new class {
      constructor(CC) {
        this.pack = CC, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, CC.onWanted((() => {
          this.release()
        }))
      }
      setGame(CC) {
        if (void 0 === CC && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const FC = this.inGame();
        if (this.game = CC, this.update(), this.inGame() !== FC)
          for (const zC of this.gameListeners) zC()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(CC) {
        return this.gameListeners.add(CC), () => {
          this.gameListeners.delete(CC)
        }
      }
      unwantedLeave(CC) {
        CC && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(CC) {
        null !== CC && CC === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const CC = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, CC && this.setGame(void 0)
      }
      setSettled(CC) {
        this.settle = CC, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, IC.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(wC.h)
  },
  45013: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  45006: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  45008: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44999: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  45010: CC => {
    CC.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);