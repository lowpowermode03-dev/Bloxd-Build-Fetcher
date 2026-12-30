export const id = 313;
export const ids = [313];
export const modules = {
  44721: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => ym
    });
    var am = Qm(1595),
      Xm = Qm(1210);
    const Om = "canvas gave no texture",
      nm = 8,
      gm = 5,
      Ym = "canvasTextureLines",
      cm = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;

    function Km(mm) {
      try {
        var xm;
        const Qm = Number(null !== (xm = sessionStorage.getItem(Ym)) && void 0 !== xm ? xm : 0);
        return Qm < ("preview" === mm ? gm : nm) && (sessionStorage.setItem(Ym, String(Qm + 1)), !0)
      } catch {
        return !1
      }
    }

    function ym(mm) {
      var xm;
      let Qm = null === mm || void 0 === mm || null === (xm = mm.Yq) || void 0 === xm ? void 0 : xm.call(mm);
      for (; void 0 !== Qm;) {
        var nm, gm;
        const [, xm, Ym, ym, em, Fm] = null !== (nm = cm.exec(Qm)) && void 0 !== nm ? nm : [];
        void 0 !== xm && Km(xm) && (0, am.logClientLineFromEveryPage)(Om, {
          ...(0, Xm.b)(),
          canvas: xm,
          what: Ym,
          why: ym,
          frames: em,
          ms: Fm
        }), Qm = null === mm || void 0 === mm || null === (gm = mm.Yq) || void 0 === gm ? void 0 : gm.call(mm)
      }
    }
  },
  44709: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => nm,
      d: () => Om
    });
    var am = Qm(3154),
      Xm = Qm(127);

    function Om(mm, xm) {
      return null !== mm.gameSource && (0, am.p)(xm, mm.gameSource)
    }

    function nm(mm, xm) {
      if (null === mm.gameSource || "" === mm.gameSource || null === xm) return !0;
      const Qm = (0, Xm.g)(xm) ? (0, Xm.p)(xm) : null;
      return null !== Qm && Om(mm, Qm)
    }
  },
  44632: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => cm
    });
    var am = Qm(436);

    function Xm(mm, xm) {
      const {
        width: Qm,
        height: am
      } = mm, Xm = 32 - Math.clz32(Math.max(Qm, am)), nm = Array.from({
        length: Xm
      }, ((mm, xm) => [Math.max(Qm >> xm, 1), Math.max(am >> xm, 1)])), gm = new Uint8Array(nm.reduce(((mm, xm) => {
        let [Qm, am] = xm;
        return mm + Qm * am * 4
      }), 0));
      let Ym = mm.pixels,
        cm = nm[0],
        Km = 0;
      for (const [ym, em] of nm.entries()) {
        const mm = gm.subarray(Km, Km + em[0] * em[1] * 4);
        0 !== ym || xm ? Om(Ym, cm, mm, em, xm) : mm.set(Ym), Ym = mm, cm = em, Km += mm.length
      }
      return {
        width: Qm,
        height: am,
        texels: gm
      }
    }

    function Om(mm, xm, Qm, am, Xm) {
      let [Om, nm] = xm, [gm, Ym] = am;
      const cm = new Float64Array(7),
        Km = (xm, Qm, am, Xm) => {
          cm.fill(0);
          for (let nm = Qm; nm < Xm; nm++)
            for (let Qm = xm; Qm < am; Qm++) {
              const xm = 4 * (nm * Om + Qm),
                am = mm[xm + 3];
              cm[3] += am;
              for (let Qm = 0; Qm < 3; Qm++) cm[Qm] += mm[xm + Qm] * am, cm[4 + Qm] += mm[xm + Qm]
            }
        },
        ym = (mm, xm, Qm) => Math.floor(Math.max(mm, 0) * Qm / xm),
        em = (mm, xm, Qm) => Math.min(Math.ceil((Math.min(mm, xm - 1) + 1) * Qm / xm), Qm);
      for (let Fm = 0, bm = 0; Fm < Ym; Fm++) {
        const [mm, xm] = [ym(Fm, Ym, nm), em(Fm, Ym, nm)];
        for (let am = 0; am < gm; am++, bm += 4) {
          const [Vm, Dm] = [ym(am, gm, Om), em(am, gm, Om)], um = (Dm - Vm) * (xm - mm);
          Km(Vm, mm, Dm, xm);
          let [Pm, tm] = [cm[3], 0];
          if (Qm[bm + 3] = Math.round(Pm / um), 0 === Pm) {
            const [mm, xm, Qm] = cm.subarray(4);
            Xm && (Km(ym(am - 2, gm, Om), ym(Fm - 2, Ym, nm), em(am + 2, gm, Om), em(Fm + 2, Ym, nm)), Pm = cm[3]), 0 === Pm && (cm.set([mm, xm, Qm], 4), [Pm, tm] = [um, 4])
          }
          for (let mm = 0; mm < 3; mm++) Qm[bm + mm] = Math.round(cm[tm + mm] / Pm)
        }
      }
    }
    var nm = Qm(44638),
      gm = Qm(42371);
    async function Ym(mm) {
      const xm = await (0, nm.i)({
        Helmet: Qm(44672),
        Chestplate: Qm(44676),
        Gauntlets: Qm(44685),
        Leggings: Qm(44689),
        Boots: Qm(44695)
      } [am.b[mm]]);
      try {
        return (0, gm.m)(xm)
      } finally {
        xm.close()
      }
    }
    const cm = new class {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ym,
          xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nm.t,
          Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : nm.q;
        this.decode = mm, this.register = xm, this.registerWithLevels = Qm, this.decoded = new Map
      }
      warm() {
        for (let mm = 0; mm < am.b.length; mm++) this.part(mm).catch((xm => {
          console.warn(`The grayscale armour ${am.b[mm]} image didn't decode ahead of use`, xm)
        }))
      }
      async load(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const {
          width: Om,
          height: gm,
          pixels: Ym
        } = await this.part(mm), cm = function(mm, xm) {
          const Qm = new Uint8ClampedArray(mm.length);
          for (let am = 0; am < mm.length; am += 4) Qm[am] = Math.round(mm[am] * xm[0] / 255), Qm[am + 1] = Math.round(mm[am + 1] * xm[1] / 255), Qm[am + 2] = Math.round(mm[am + 2] * xm[2] / 255), Qm[am + 3] = mm[am + 3];
          return Qm
        }(Ym, function(mm) {
          return [mm >>> 16 & 255, mm >>> 8 & 255, 255 & mm]
        }(xm)), Km = null === Qm ? null : this.registerWithLevels((() => Xm({
          width: Om,
          height: gm,
          pixels: new Uint8Array(cm.buffer)
        }, Qm.bleed)));
        if (null !== Km) return Km;
        const ym = `grayscale armour ${am.b[mm]}`,
          em = () => createImageBitmap(new ImageData(cm, Om, gm), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          });
        let Fm;
        try {
          Fm = await em()
        } catch (bm) {
          throw new nm.g("decode", ym, {
            cause: bm
          })
        }
        return {
          id: this.register(Fm, new Uint8Array(cm.buffer), em, ym),
          width: Om,
          height: gm
        }
      }
      part(mm) {
        const xm = this.decoded.get(mm);
        if (void 0 !== xm) return xm;
        const Qm = this.decode(mm).catch((xm => {
          throw this.decoded.delete(mm), xm instanceof nm.g ? xm : new nm.g("decode", `grayscale armour ${am.b[mm]}`, {
            cause: xm
          })
        }));
        return this.decoded.set(mm, Qm), Qm
      }
    }
  },
  44550: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => em,
      h: () => Km
    });
    var am = Qm(7530),
      Xm = Qm(998),
      Om = Qm(32),
      nm = Qm(989),
      gm = Qm(6594),
      Ym = Qm(42129);
    const cm = "webGpuHiddenKills";

    function Km(mm, xm, Qm) {
      return Qm || 0 !== (null === mm || void 0 === mm ? void 0 : mm.terrainCompiling) ? "waiting" : mm.terrainOpaque + mm.terrainTransparent > 0 ? "ground" : 0 === xm ? "empty" : "waiting"
    }

    function ym(mm, xm) {
      const Qm = mm;
      return {
        lastKillAt: "number" === typeof(null === Qm || void 0 === Qm ? void 0 : Qm.lastKillAt) && Number.isFinite(Qm.lastKillAt) && Qm.lastKillAt <= xm ? Qm.lastKillAt : null,
        restoresAt: Array.isArray(null === Qm || void 0 === Qm ? void 0 : Qm.restoresAt) ? Qm.restoresAt.filter((mm => "number" === typeof mm && mm > xm - 864e5 && mm <= xm)) : []
      }
    }
    const em = new class {
      constructor(mm) {
        this.deps = mm, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.drawFrameAt = null, this.frameHidden = !1, this.log = null, this.awaited = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(mm, xm) {
        let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
          Xm = null;
        "game" === Qm && (Xm = this.watch(xm, am), am && (this.drawFrameAt = xm)), this.frameAt = xm;
        const Om = this.mark(xm, Qm),
          {
            Qq: nm
          } = mm;
        return null === nm || void 0 === nm || nm(Om), Xm
      }
      mark(mm, xm) {
        if (this.heldBack = null, this.frameHidden = !1, !this.deps.inArm() || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(mm) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !0 !== this.deps.on() || !this.frameHidden || "game" !== xm || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const Qm = this.deps.wallNow(),
          am = this.readLog(Qm);
        return this.restoredCount >= 3 ? this.heldBack = "max" : am.restoresAt.length >= 3 ? this.heldBack = "day" : null !== am.lastKillAt && Qm - am.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(mm) {
        return (null === this.log || Math.abs(mm - this.log.readAt) >= 1e3) && (this.log = {
          log: ym(this.deps.readLog(), mm),
          readAt: mm
        }), this.log.log
      }
      noteKill(mm) {
        const xm = this.deps.wallNow(),
          {
            restoresAt: Qm
          } = ym(this.deps.readLog(), xm),
          am = {
            lastKillAt: xm,
            restoresAt: mm ? [...Qm, xm] : Qm
          };
        this.log = {
          log: am,
          readAt: xm
        }, this.deps.writeLog(am)
      }
      watch(mm, xm) {
        const Qm = this.awaited;
        null !== Qm && null === this.due && xm && !this.deps.pageHidden() && null !== this.drawFrameAt && (Qm.shownMs += Math.min(Math.max(0, mm - this.drawFrameAt), 1e3), null === Qm.firstFrameMs && Qm.shownMs >= 1e4 && (this.due = "unshown"));
        const am = this.due;
        return null === am || null !== this.fellBack ? null : (this.fellBack = am, this.awaited = null, am)
      }
      lost(mm, xm) {
        var Qm, Xm;
        this.lossCount++;
        const Om = !0 === this.deps.on() && !0 === (null === mm || void 0 === mm || null === (Qm = (Xm = mm).Zq) || void 0 === Qm ? void 0 : Qm.call(Xm));
        var nm;
        (this.frameHidden && this.noteKill(Om), Om) ? (this.restoredCount++, this.awaited = {
          since: null !== (nm = this.frameAt) && void 0 !== nm ? nm : 0,
          shownMs: 0,
          firstFrameMs: null,
          emptyFromMs: null
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== xm && (0, am.v)(xm) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return Om
      }
      gameDrew(mm, xm) {
        var Qm, am;
        const Xm = this.awaited;
        if (null === Xm || null !== this.due || mm <= Xm.since) return null;
        const {
          shownMs: Om
        } = Xm;
        Xm.firstFrameMs ??= Om, Xm.emptyFromMs = "empty" === xm ? null !== (Qm = Xm.emptyFromMs) && void 0 !== Qm ? Qm : Om : null;
        const nm = Om >= 15e3,
          gm = Om - (null !== (am = Xm.emptyFromMs) && void 0 !== am ? am : Om) >= 1e3;
        return "waiting" !== xm && ("empty" !== xm || nm && gm) ? (this.awaited = null, {
          firstFrameMs: Xm.firstFrameMs,
          endMs: Om,
          view: xm
        }) : (this.due = nm ? "no_ground" : null, null)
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
        var mm;
        return null !== this.fellBack || null === this.awaited ? null !== (mm = this.fellBack) && void 0 !== mm ? mm : this.heldBack : null === this.awaited.firstFrameMs ? "unshown" : "no_ground"
      }
    }({
      inArm: gm.d,
      on: gm.i,
      hidden: mm => "hidden" === (0, nm.l)((0, Xm.h)(), mm),
      restoresSkipped: () => (0, Ym.N)(),
      adapterRestoreLost: () => (0, Ym.M)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, Xm.g)(),
      wallNow: () => Date.now(),
      readLog: () => Om.f.getItem(cm),
      writeLog: mm => {
        Om.f.setItem(cm, mm)
      }
    })
  },
  44630: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      i: () => Jm,
      j: () => Dm,
      m: () => um,
      q: () => tm
    });
    var am = Qm(4176),
      Xm = Qm(1794),
      Om = Qm(42315),
      nm = Qm(42361),
      gm = Qm(42357),
      Ym = Qm(44632),
      cm = Qm(44638);
    const Km = 396,
      ym = 1,
      em = 2,
      Fm = 3,
      bm = 1,
      Vm = 2,
      Dm = {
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
      um = {
        File: 0,
        Item: 1
      },
      Pm = [15e3, 6e4];

    function tm(mm) {
      (0, nm.q)().catch((() => {}));
      let xm = null;
      return {
        glbUrl: mm,
        lifeformAtlasUrl: async mm => (await (0, nm.q)()).lifeformAtlasUrl(mm),
        armourAtlasUrl: async () => (await Qm.e(9).then((() => Qm(40004)))).armourAtlasUrl,
        capeUrl: async mm => (await (0, nm.q)()).capeUrl(mm),
        attachmentImageUrl: async mm => (await (0, nm.q)()).attachmentImageUrl(mm),
        blockImageUrl: async mm => (await (0, nm.q)()).blockImageUrl(mm),
        groupAtlasUrl: async mm => (await (0, nm.q)()).groupAtlasUrl(mm),
        particleTextureUrl: async mm => (await (0, nm.q)()).particleTextureUrl(mm),
        particleItemUrl: async mm => (xm ??= Qm.e(53).then((() => Qm(55987))).catch((mm => {
          throw xm = null, mm
        })), (await xm).particleItemUrl(mm))
      }
    }
    class Jm {
      constructor(mm, xm) {
        var Qm, am, Xm, Om, Km;
        let ym = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = mm, this.onFailure = xm, this.loading = new Map, this.late = new Map, this.failed = new Set, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.UF = !1;
        const em = null !== (Qm = ym.pace) && void 0 !== Qm ? Qm : gm.c,
          Fm = null !== (am = ym.load) && void 0 !== am ? am : (mm, xm, Qm, am) => (0, cm.k)(this, mm, ym.fetchImage, xm, Qm, am);
        this.load = (mm, xm, Qm, am) => em((() => Fm(mm, xm, Qm, am))), this.release = null !== (Xm = ym.release) && void 0 !== Xm ? Xm : mm => {
          (0, cm.z)(this, mm)
        }, this.fetchFile = null !== (Om = ym.fetchFile) && void 0 !== Om ? Om : mm => (0, nm.k)(mm), this.greyscaleArmour = null !== (Km = ym.greyscaleArmour) && void 0 !== Km ? Km : Ym.b, this.onLateAnswer = ym.onLateAnswer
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
      glbWritten(mm, xm) {
        this.glbWrittenImages.set(mm, fm(xm))
      }
      glbTaken(mm, xm) {
        const Qm = this.glbWrittenImages.get(mm);
        this.glbWrittenImages.delete(mm), xm && this.setGlbImages(mm, void 0 !== Qm && Qm.length > 0 ? Qm : void 0)
      }
      setGlbImages(mm, xm) {
        var Qm;
        this.glbTakenCount.set(mm, (null !== (Qm = this.glbTakenCount.get(mm)) && void 0 !== Qm ? Qm : 0) + 1), void 0 === xm ? this.glbImages.delete(mm) : this.glbImages.set(mm, xm);
        const am = new Map;
        for (const Xm of [this.loading, this.late])
          for (const [xm, {
              key: Qm
            }] of Xm) Qm.kind === Dm.Glb && Qm.word === mm && am.set(xm, Qm);
        for (let Xm = this.ready.length - 1; Xm >= 0; Xm--) {
          const {
            key: xm,
            id: Qm
          } = this.ready[Xm];
          xm.kind === Dm.Glb && xm.word === mm && (this.ready.splice(Xm, 1), null !== Qm && (this.answered.delete(Qm), this.release(Qm)), am.set(Am(xm), xm))
        }
        this.loadAgain(am.values())
      }
      onEvent(mm) {
        if (this.UF) return;
        const xm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
        for (let Qm = 0; Qm + 8 <= mm.byteLength; Qm += 8) {
          const mm = xm.getUint8(Qm),
            am = xm.getUint32(Qm + 4, !0);
          if (mm === Fm) {
            this.onReleased(am);
            continue
          }
          const Xm = xm.getUint8(Qm + 3),
            Om = 0 === (Xm & bm) ? void 0 : {
              bleed: 0 !== (Xm & Vm)
            },
            nm = {
              kind: xm.getUint8(Qm + 1),
              index: xm.getUint8(Qm + 2),
              word: am,
              mips: Om
            };
          mm === ym ? this.want(nm) : mm === em && (this.loading.delete(Am(nm)), this.forgetFailure(Am(nm)))
        }
      }
      onReleased(mm) {
        const xm = this.answered.get(mm);
        if (this.answered.delete(mm), this.release(mm), void 0 !== xm) {
          for (const mm of this.answered.values())
            if (Am(mm) === Am(xm)) return;
          this.forgetFailure(Am(xm))
        }
      }
      reload(mm, xm) {
        const Qm = Qm => mm.includes(Qm.kind) && (void 0 === xm || xm(Qm)),
          am = new Map;
        for (const Xm of this.answered.values()) Qm(Xm) && am.set(Am(Xm), Xm);
        for (const Xm of [this.loading, this.late])
          for (const [mm, {
              key: xm
            }] of Xm) Qm(xm) && am.set(mm, xm);
        this.loadAgain(am.values())
      }
      loadAgain(mm) {
        for (const xm of mm) this.loading.delete(Am(xm)), this.want(xm)
      }
      drain(mm) {
        if (null !== mm)
          for (; this.ready.length > 0;) {
            if (!mm(Km, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.UF = !0, this.loading.clear();
        for (const mm of this.late.keys()) this.forgetFailure(mm);
        this.failed.clear(), this.ready.length = 0;
        for (const mm of this.answered.keys()) this.release(mm);
        this.answered.clear()
      }
      want(mm) {
        const xm = Am(mm);
        if (this.loading.has(xm)) return;
        this.forgetFailure(xm);
        const Qm = {
          key: mm
        };
        this.loading.set(xm, Qm), this.loadKey(mm).then((am => {
          this.UF || this.loading.get(xm) !== Qm ? this.release(am.id) : (this.loading.delete(xm), this.answerLoaded(mm, am))
        }), (am => {
          if (this.UF || this.loading.get(xm) !== Qm) return;
          this.loading.delete(xm), this.onFailure({
            key: mm,
            error: am
          });
          const Xm = om(am);
          this.ready.push({
            record: rm(mm, Xm, null),
            key: mm,
            id: null
          }), mm.kind !== Dm.Particle && this.failed.add(xm), this.tryLater(mm, Xm, 0)
        }))
      }
      answerLoaded(mm, xm) {
        this.failed.delete(Am(mm)), this.answered.set(xm.id, mm), this.ready.push({
          record: rm(mm, Om.c.Loaded, xm),
          key: mm,
          id: xm.id
        })
      }
      tryLater(mm, xm, Qm) {
        const am = Am(mm);
        if (Tm.includes(xm) && this.failed.delete(am), Qm >= Pm.length || Sm.includes(xm) || mm.kind === Dm.Particle) return;
        const Xm = setTimeout((() => {
            this.loadKey(mm).then((xm => {
              var Qm;
              this.late.get(am) === Om ? (this.late.delete(am), this.answerLoaded(mm, xm), null === (Qm = this.onLateAnswer) || void 0 === Qm || Qm.call(this)) : this.release(xm.id)
            }), (xm => {
              this.late.get(am) === Om && (this.late.delete(am), this.tryLater(mm, om(xm), Qm + 1))
            }))
          }), Pm[Qm]),
          Om = {
            key: mm,
            timer: Xm
          };
        this.late.set(am, Om)
      }
      forgetFailure(mm) {
        var xm;
        this.failed.delete(mm), clearTimeout(null === (xm = this.late.get(mm)) || void 0 === xm ? void 0 : xm.timer), this.late.delete(mm)
      }
      async loadKey(mm) {
        var xm, Qm = this;
        const am = function(xm, am) {
          var Xm;
          let Om = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return Qm.load(xm, am, Om, null !== (Xm = mm.mips) && void 0 !== Xm ? Xm : null)
        };
        switch (mm.kind) {
          case Dm.Glb:
            return am(await this.glbImage(mm), "none");
          case Dm.LifeformAtlas:
            return am(Zm(await this.sources.lifeformAtlasUrl(mm.word), mm), "none", !0);
          case Dm.ArmourAtlas:
            return am(Zm(await this.sources.armourAtlasUrl(), mm), "none");
          case Dm.Cape:
            return am(Zm(await this.sources.capeUrl(mm.word), mm), "none");
          case Dm.AttachmentImage:
            return am(Zm(await this.sources.attachmentImageUrl(mm.word), mm), "none");
          case Dm.GroupAtlas:
            return am(Zm(await this.sources.groupAtlasUrl(mm.word), mm), "none");
          case Dm.BlockImage:
            return am(Zm(await this.sources.blockImageUrl(mm.word), mm), "none");
          case Dm.Particle:
            return am(Zm(await (mm.index === um.Item ? this.sources.particleItemUrl(mm.word) : this.sources.particleTextureUrl(mm.word)), mm), "flipY");
          case Dm.GreyscaleArmour:
            return this.greyscaleArmour.load(mm.index, mm.word, null !== (xm = mm.mips) && void 0 !== xm ? xm : null);
          default:
            throw new km(Om.c.NoUrl, `image kind ${mm.kind}`)
        }
      }
      async glbImage(mm) {
        var xm;
        let Qm = this.glbImages.get(mm.word);
        if (void 0 === Qm) {
          const xm = this.glbTakenCount.get(mm.word),
            am = Zm(await this.sources.glbUrl(mm.word), mm);
          try {
            Qm = fm(await this.fetchFile(am))
          } catch (Xm) {
            throw new cm.g("fetch", am, {
              cause: Xm
            })
          }
          this.glbTakenCount.get(mm.word) === xm && this.glbImages.set(mm.word, Qm)
        }
        const am = null === (xm = Qm) || void 0 === xm ? void 0 : xm[mm.index];
        if (!am) throw new km(Om.c.NoImage, `image ${mm.index} of file ${2147483647&mm.word}`);
        return am
      }
    }

    function Am(mm) {
      let {
        kind: xm,
        index: Qm,
        word: am
      } = mm;
      return `${xm}:${Qm}:${am}`
    }

    function Zm(mm, xm) {
      if (null === mm) throw new km(Om.c.NoUrl, `no URL for image ${Am(xm)}`);
      return mm
    }
    class km extends Error {
      constructor(mm, xm) {
        super(`${xm} is missing`), this.status = mm, this.name = "MissingImageError"
      }
    }

    function om(mm) {
      if (mm instanceof km) return mm.status;
      const xm = !(mm instanceof cm.g);
      if (xm && !(0, Xm.g)(mm)) return Om.c.Other;
      if (!xm && "decode" === mm.stage) return Om.c.Decode;
      const Qm = xm ? null : mm.cause;
      return Qm instanceof am.e ? Qm.retryable ? Om.c.HttpServer : Om.c.HttpRefused : "onLine" in navigator && !navigator.onLine ? Om.c.Offline : xm ? Om.c.Yy : Qm instanceof am.i ? Om.c.Stalled : Om.c.Fetch
    }
    const Sm = [Om.c.HttpRefused, Om.c.NoUrl, Om.c.NoImage, Om.c.Other],
      Tm = [Om.c.NoUrl, Om.c.NoImage];

    function rm(mm, xm, Qm) {
      var am, Xm, Om;
      const nm = new Uint8Array(16),
        gm = new DataView(nm.buffer);
      return gm.setUint8(0, mm.kind), gm.setUint8(1, mm.index), gm.setUint8(2, xm), gm.setUint32(4, mm.word, !0), gm.setUint32(8, null !== (am = null === Qm || void 0 === Qm ? void 0 : Qm.id) && void 0 !== am ? am : 0, !0), gm.setUint16(12, Math.min(null !== (Xm = null === Qm || void 0 === Qm ? void 0 : Qm.width) && void 0 !== Xm ? Xm : 0, 65535), !0), gm.setUint16(14, Math.min(null !== (Om = null === Qm || void 0 === Qm ? void 0 : Qm.height) && void 0 !== Om ? Om : 0, 65535), !0), nm
    }
    const dm = 1179937895,
      sm = 1313821514,
      Gm = 5130562;

    function fm(mm) {
      var xm;
      const Qm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
      if (mm.byteLength < 20 || Qm.getUint32(0, !0) !== dm || Qm.getUint32(16, !0) !== sm) return [];
      let am, Xm = 20 + Qm.getUint32(12, !0);
      try {
        am = JSON.parse((new TextDecoder).decode(mm.subarray(20, Xm)))
      } catch {
        return []
      }
      for (; Xm + 8 <= mm.byteLength && Qm.getUint32(Xm + 4, !0) !== Gm;) Xm += 8 + Qm.getUint32(Xm, !0);
      const Om = null !== (xm = am.images) && void 0 !== xm ? xm : [];
      if (0 === Om.length || Xm + 8 > mm.byteLength) return Om.map((() => null));
      const nm = mm.subarray(Xm + 8, Math.min(mm.byteLength, Xm + 8 + Qm.getUint32(Xm, !0)));
      return Om.map((mm => {
        var xm, Qm, Xm;
        const Om = void 0 === mm.bufferView || null === (xm = am.bufferViews) || void 0 === xm ? void 0 : xm[mm.bufferView];
        if (!Om || 0 !== (null !== (Qm = Om.buffer) && void 0 !== Qm ? Qm : 0) || void 0 === Om.byteLength) return null;
        const gm = null !== (Xm = Om.byteOffset) && void 0 !== Xm ? Xm : 0,
          Ym = gm + Om.byteLength;
        return Ym <= nm.byteLength ? nm.slice(gm, Ym) : null
      }))
    }
  },
  44558: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm
    });
    var am = Qm(1246),
      Xm = Qm(998),
      Om = Qm(989),
      nm = Qm(42395);
    const gm = new class {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.report = mm, this.now = xm, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
      }
      setGameInView(mm) {
        this.gameInView = mm
      }
      watch(mm, xm) {
        this.watched.has(mm) || (this.watched.add(mm), mm.addEventListener("webglcontextlost", (() => {
          this.watched.has(mm) && this.lost(xm())
        })), mm.addEventListener("webglcontextrestored", (() => {
          this.watched.has(mm) && this.restored()
        })))
      }
      drop(mm) {
        this.watched.delete(mm)
      }
      lost(mm, xm, Qm) {
        var gm;
        if (this.gameInView()) return void(this.pending = null);
        const Ym = mm === nm.c.webgpu;
        if (Ym && (null === (gm = this.pending) || void 0 === gm ? void 0 : gm.backend) === mm && void 0 === xm) return;
        const cm = (0, am.o)() ? "loading" : "home";
        this.pending = {
          atMs: this.now(),
          place: cm,
          backend: mm
        }, this.report({
          what: "lost",
          place: cm,
          backend: mm,
          page: (0, Om.l)(Ym ? (0, Xm.h)() : null),
          browserMessage: xm,
          reason: Qm
        })
      }
      drew() {
        null !== this.pending && this.pending.backend === nm.c.webgpu && this.restored()
      }
      restored() {
        const {
          pending: mm
        } = this;
        null !== mm && (this.pending = null, this.report({
          what: "restored",
          place: mm.place,
          backend: mm.backend,
          afterMs: this.now() - mm.atMs
        }))
      }
    }((mm => {
      Promise.resolve().then((() => Qm(42237))).then((xm => {
        let {
          sendOffGameLoss: Qm
        } = xm;
        Qm(mm)
      }), (mm => {
        console.warn("A graphics loss outside a game couldn't be counted", mm)
      }))
    }))
  },
  44700: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Km,
      e: () => Om,
      h: () => ym,
      j: () => nm
    });
    var am = Qm(44630),
      Xm = Qm(42361);
    const Om = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(mm) {
        this.change((() => {
          this.page = mm
        }))
      }
      setSessionFiles(mm) {
        const xm = void 0 !== this.session && void 0 === mm;
        if (this.change((() => {
            this.session = mm
          })), xm)
          for (const Qm of [...this.pageListeners]) Qm()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(mm) {
        return this.pageListeners.add(mm), () => {
          this.pageListeners.delete(mm)
        }
      }
      setFollower(mm) {
        this.follower = mm, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const mm of [...this.wantedListeners]) mm();
        this.startFollower()
      }
      onWanted(mm) {
        return this.wantedListeners.add(mm), () => {
          this.wantedListeners.delete(mm)
        }
      }
      onChange(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
      startFollower() {
        const mm = this.follower;
        this.isWanted && null !== mm && (this.follower = null, mm((() => {
          this.follower = mm
        })))
      }
      change(mm) {
        const xm = this.current;
        if (mm(), this.current !== xm)
          for (const Qm of this.listeners) Qm()
      }
    };

    function nm(mm, xm) {
      return {
        ...mm,
        armourAtlasUrl: () => {
          var Qm, am;
          return null !== (Qm = null === (am = xm()) || void 0 === am ? void 0 : am.armourAtlasUrl()) && void 0 !== Qm ? Qm : mm.armourAtlasUrl()
        },
        lifeformAtlasUrl: Qm => Ym(xm(), (mm => mm.LIFEFORM_ATLAS_PATHS[Qm]), (() => mm.lifeformAtlasUrl(Qm))),
        groupAtlasUrl: Qm => Ym(xm(), (mm => mm.GROUP_ATLAS_PATHS[Qm]), (() => mm.groupAtlasUrl(Qm))),
        particleItemUrl: am => cm(xm(), (async () => {
          const mm = await Qm.e(53).then((() => Qm(55987))).catch((() => null));
          return (null === mm || void 0 === mm ? void 0 : mm.particleItemSprite(am)) || null
        }), (() => mm.particleItemUrl(am))),
        blockImageUrl: Qm => cm(xm(), (async () => {
          var mm, xm;
          return null !== (mm = null === (xm = await gm()) || void 0 === xm ? void 0 : xm.blockImageName(Qm)) && void 0 !== mm ? mm : null
        }), (() => mm.blockImageUrl(Qm)))
      }
    }

    function gm() {
      return (0, Xm.q)().catch((() => null))
    }

    function Ym(mm, xm, Qm) {
      return cm(mm, (async () => {
        var mm;
        const Qm = await gm(),
          am = null === Qm ? null : xm(Qm),
          Xm = null !== (mm = null === am || void 0 === am ? void 0 : am.slice(am.lastIndexOf("/") + 1)) && void 0 !== mm ? mm : null;
        return "Player_Atlas" === Xm ? null : Xm
      }), Qm)
    }
    async function cm(mm, xm, Qm) {
      if (null !== mm) {
        const Qm = await xm(),
          am = null === Qm ? null : mm.textureUrl(Qm);
        if (null !== am) return am
      }
      return Qm()
    }
    const Km = 0;

    function ym(mm) {
      const xm = [am.j.ArmourAtlas, am.j.LifeformAtlas, am.j.GroupAtlas, am.j.BlockImage, am.j.Particle];
      mm.reload(xm, (mm => {
        switch (mm.kind) {
          case am.j.Particle:
            return mm.index === am.m.Item;
          case am.j.LifeformAtlas:
            return mm.word !== Km;
          default:
            return !0
        }
      }))
    }
  },
  44537: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      f: () => gm,
      g: () => Xm,
      j: () => Om
    });
    const am = 1e3;

    function Xm() {
      Ym((() => {
        window.location.reload()
      }))
    }

    function Om() {
      return new Promise((() => {}))
    }

    function nm(mm) {
      Ym((() => {
        window.location.replace(mm(window.location.href))
      }))
    }

    function gm(mm) {
      Promise.resolve().then((() => Qm(102))).then((xm => {
        let {
          currentUrl: Qm
        } = xm;
        nm((() => Qm.mergeSearchParamsInto(mm)))
      }), (() => {
        nm((() => mm))
      }))
    }

    function Ym(mm) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Qm(2403))).then((xm => {
        let {
          prepareForUnloadWithoutConfirmation: Qm
        } = xm;
        try {
          Qm()
        } catch (am) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", am), window.onbeforeunload = null
        }
        mm()
      }), (() => {
        window.onbeforeunload = null, mm()
      })) : mm()
    }
  },
  41957: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => rm,
      E: () => Zm,
      G: () => om,
      c: () => fm,
      g: () => tm,
      i: () => Gm,
      m: () => Sm,
      n: () => Am,
      o: () => km,
      s: () => Jm,
      w: () => hm,
      z: () => Tm
    });
    var am = Qm(7826);
    const Xm = 30,
      Om = 4,
      nm = 10,
      gm = 5,
      Ym = 3;
    let cm = 0,
      Km = [],
      ym = !1,
      em = !1,
      Fm = null,
      bm = !1,
      Vm = Number.NEGATIVE_INFINITY,
      Dm = [],
      um = [],
      Pm = [];

    function tm() {
      0 === cm && (ym = !1, em = !1, Fm = null, bm = !1), cm++;
      let mm = !1;
      return () => {
        mm || (mm = !0, cm--)
      }
    }

    function Jm() {
      var mm;
      let xm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Xm,
        Qm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      cm + Km.length === 0 && (ym = !1);
      const am = {
        fps: xm,
        costAware: null !== (mm = Qm.costAware) && void 0 !== mm && mm
      };
      return am.costAware && !Km.some(dm) && (um = []), Km.push(am), () => {
        const mm = Km.indexOf(am);
        mm >= 0 && Km.splice(mm, 1)
      }
    }

    function Am(mm) {
      mm && !em && (em = !0, Fm = performance.now())
    }

    function Zm() {
      return Fm
    }

    function km(mm) {
      bm = mm
    }

    function om() {
      return bm
    }

    function Sm(mm) {
      ym = mm
    }

    function Tm() {
      return cm > 0
    }

    function rm(mm) {
      if ((0, am.c)(mm), cm + Km.length > 0) {
        const xm = sm() ? um.length < Ym ? 0 : Math.min(...um) : 0;
        if (ym || mm - Vm < function(mm, xm) {
            return Math.max(1e3 / mm, nm * xm)
          }(Math.min(cm > 0 ? Xm : 1 / 0, ...Km.map((mm => mm.fps))), xm) - Om) return !1
      }
      return Vm = mm, !0
    }

    function dm(mm) {
      return mm.costAware
    }

    function sm() {
      return 0 === cm && Km.length > 0 && Km.every(dm)
    }

    function Gm() {
      const mm = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Pm.push(mm), () => (Pm = Pm.filter((xm => xm !== mm)), mm)
    }

    function fm(mm) {
      return Dm.push(mm), () => {
        Dm = Dm.filter((xm => xm !== mm))
      }
    }

    function hm(mm) {
      sm() && (um.push(mm), um.length > gm && um.shift());
      for (const am of Pm) am.draws++, am.costMs += mm, am.maxMs = Math.max(am.maxMs, mm);
      if (0 === Dm.length) return;
      const xm = Dm;
      Dm = [];
      for (const am of xm) try {
        am()
      } catch (Qm) {
        console.warn("[bloxd-previews] an after-draw callback threw", Qm)
      }
    }
  },
  44704: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Om
    });
    var am = Qm(44709),
      Xm = Qm(44700);
    const Om = new class {
      constructor(mm) {
        this.pack = mm, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, mm.onWanted((() => {
          this.release()
        }))
      }
      setGame(mm) {
        if (void 0 === mm && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const xm = this.inGame();
        if (this.game = mm, this.update(), this.inGame() !== xm)
          for (const Qm of this.gameListeners) Qm()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(mm) {
        return this.gameListeners.add(mm), () => {
          this.gameListeners.delete(mm)
        }
      }
      unwantedLeave(mm) {
        mm && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(mm) {
        null !== mm && mm === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const mm = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, mm && this.setGame(void 0)
      }
      setSettled(mm) {
        this.settle = mm, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, am.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Xm.e)
  },
  44695: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44676: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44685: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44672: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44689: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);