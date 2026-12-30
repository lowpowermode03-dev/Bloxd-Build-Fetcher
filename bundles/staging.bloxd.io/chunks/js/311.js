export const id = 311;
export const ids = [311];
export const modules = {
  45100: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => hm
    });
    var dm = Um(1607),
      xm = Um(1207);
    const Am = "canvas gave no texture",
      Dm = 8,
      Bm = 5,
      Pm = "canvasTextureLines",
      Lm = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;

    function Fm(mm) {
      try {
        var Hm;
        const Um = Number(null !== (Hm = sessionStorage.getItem(Pm)) && void 0 !== Hm ? Hm : 0);
        return Um < ("preview" === mm ? Bm : Dm) && (sessionStorage.setItem(Pm, String(Um + 1)), !0)
      } catch {
        return !1
      }
    }

    function hm(mm) {
      var Hm;
      let Um = null === mm || void 0 === mm || null === (Hm = mm.Iw) || void 0 === Hm ? void 0 : Hm.call(mm);
      for (; void 0 !== Um;) {
        var Dm, Bm;
        const [, Hm, Pm, hm, bm, am] = null !== (Dm = Lm.exec(Um)) && void 0 !== Dm ? Dm : [];
        void 0 !== Hm && Fm(Hm) && (0, dm.logClientLineFromEveryPage)(Am, {
          ...(0, xm.d)(),
          canvas: Hm,
          what: Pm,
          why: hm,
          frames: bm,
          ms: am
        }), Um = null === mm || void 0 === mm || null === (Bm = mm.Iw) || void 0 === Bm ? void 0 : Bm.call(mm)
      }
    }
  },
  45089: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Dm,
      d: () => Am
    });
    var dm = Um(3181),
      xm = Um(144);

    function Am(mm, Hm) {
      return null !== mm.gameSource && (0, dm.k)(Hm, mm.gameSource)
    }

    function Dm(mm, Hm) {
      if (null === mm.gameSource || "" === mm.gameSource || null === Hm) return !0;
      const Um = (0, xm.i)(Hm) ? (0, xm.r)(Hm) : null;
      return null !== Um && Am(mm, Um)
    }
  },
  45010: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Lm
    });
    var dm = Um(456);

    function xm(mm, Hm) {
      const {
        width: Um,
        height: dm
      } = mm, xm = 32 - Math.clz32(Math.max(Um, dm)), Dm = Array.from({
        length: xm
      }, ((mm, Hm) => [Math.max(Um >> Hm, 1), Math.max(dm >> Hm, 1)])), Bm = new Uint8Array(Dm.reduce(((mm, Hm) => {
        let [Um, dm] = Hm;
        return mm + Um * dm * 4
      }), 0));
      let Pm = mm.pixels,
        Lm = Dm[0],
        Fm = 0;
      for (const [hm, bm] of Dm.entries()) {
        const mm = Bm.subarray(Fm, Fm + bm[0] * bm[1] * 4);
        0 !== hm || Hm ? Am(Pm, Lm, mm, bm, Hm) : mm.set(Pm), Pm = mm, Lm = bm, Fm += mm.length
      }
      return {
        width: Um,
        height: dm,
        texels: Bm
      }
    }

    function Am(mm, Hm, Um, dm, xm) {
      let [Am, Dm] = Hm, [Bm, Pm] = dm;
      const Lm = new Float64Array(7),
        Fm = (Hm, Um, dm, xm) => {
          Lm.fill(0);
          for (let Dm = Um; Dm < xm; Dm++)
            for (let Um = Hm; Um < dm; Um++) {
              const Hm = 4 * (Dm * Am + Um),
                dm = mm[Hm + 3];
              Lm[3] += dm;
              for (let Um = 0; Um < 3; Um++) Lm[Um] += mm[Hm + Um] * dm, Lm[4 + Um] += mm[Hm + Um]
            }
        },
        hm = (mm, Hm, Um) => Math.floor(Math.max(mm, 0) * Um / Hm),
        bm = (mm, Hm, Um) => Math.min(Math.ceil((Math.min(mm, Hm - 1) + 1) * Um / Hm), Um);
      for (let am = 0, km = 0; am < Pm; am++) {
        const [mm, Hm] = [hm(am, Pm, Dm), bm(am, Pm, Dm)];
        for (let dm = 0; dm < Bm; dm++, km += 4) {
          const [Rm, lm] = [hm(dm, Bm, Am), bm(dm, Bm, Am)], Im = (lm - Rm) * (Hm - mm);
          Fm(Rm, mm, lm, Hm);
          let [Nm, sm] = [Lm[3], 0];
          if (Um[km + 3] = Math.round(Nm / Im), 0 === Nm) {
            const [mm, Hm, Um] = Lm.subarray(4);
            xm && (Fm(hm(dm - 2, Bm, Am), hm(am - 2, Pm, Dm), bm(dm + 2, Bm, Am), bm(am + 2, Pm, Dm)), Nm = Lm[3]), 0 === Nm && (Lm.set([mm, Hm, Um], 4), [Nm, sm] = [Im, 4])
          }
          for (let mm = 0; mm < 3; mm++) Um[km + mm] = Math.round(Lm[sm + mm] / Nm)
        }
      }
    }
    var Dm = Um(45013),
      Bm = Um(42796);
    async function Pm(mm) {
      const Hm = await (0, Dm.l)({
        Helmet: Um(45050),
        Chestplate: Um(45059),
        Gauntlets: Um(45067),
        Leggings: Um(45070),
        Boots: Um(45075)
      } [dm.c[mm]]);
      try {
        return (0, Bm.n)(Hm)
      } finally {
        Hm.close()
      }
    }
    const Lm = new class {
      constructor() {
        let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Pm,
          Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Dm.u,
          Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Dm.q;
        this.decode = mm, this.register = Hm, this.registerWithLevels = Um, this.decoded = new Map
      }
      warm() {
        for (let mm = 0; mm < dm.c.length; mm++) this.part(mm).catch((Hm => {
          console.warn(`The grayscale armour ${dm.c[mm]} image didn't decode ahead of use`, Hm)
        }))
      }
      async load(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const {
          width: Am,
          height: Bm,
          pixels: Pm
        } = await this.part(mm), Lm = function(mm, Hm) {
          const Um = new Uint8ClampedArray(mm.length);
          for (let dm = 0; dm < mm.length; dm += 4) Um[dm] = Math.round(mm[dm] * Hm[0] / 255), Um[dm + 1] = Math.round(mm[dm + 1] * Hm[1] / 255), Um[dm + 2] = Math.round(mm[dm + 2] * Hm[2] / 255), Um[dm + 3] = mm[dm + 3];
          return Um
        }(Pm, function(mm) {
          return [mm >>> 16 & 255, mm >>> 8 & 255, 255 & mm]
        }(Hm)), Fm = null === Um ? null : this.registerWithLevels((() => xm({
          width: Am,
          height: Bm,
          pixels: new Uint8Array(Lm.buffer)
        }, Um.bleed)));
        if (null !== Fm) return Fm;
        const hm = `grayscale armour ${dm.c[mm]}`,
          bm = () => createImageBitmap(new ImageData(Lm, Am, Bm), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          });
        let am;
        try {
          am = await bm()
        } catch (km) {
          throw new Dm.e("decode", hm, {
            cause: km
          })
        }
        return {
          id: this.register(am, new Uint8Array(Lm.buffer), bm, hm),
          width: Am,
          height: Bm
        }
      }
      part(mm) {
        const Hm = this.decoded.get(mm);
        if (void 0 !== Hm) return Hm;
        const Um = this.decode(mm).catch((Hm => {
          throw this.decoded.delete(mm), Hm instanceof Dm.e ? Hm : new Dm.e("decode", `grayscale armour ${dm.c[mm]}`, {
            cause: Hm
          })
        }));
        return this.decoded.set(mm, Um), Um
      }
    }
  },
  44921: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => hm
    });
    var dm = Um(7503),
      xm = Um(986),
      Am = Um(25),
      Dm = Um(977),
      Bm = Um(6504),
      Pm = Um(42521);
    const Lm = "webGpuHiddenKills";

    function Fm(mm, Hm) {
      const Um = mm;
      return {
        lastKillAt: "number" === typeof(null === Um || void 0 === Um ? void 0 : Um.lastKillAt) && Number.isFinite(Um.lastKillAt) && Um.lastKillAt <= Hm ? Um.lastKillAt : null,
        restoresAt: Array.isArray(null === Um || void 0 === Um ? void 0 : Um.restoresAt) ? Um.restoresAt.filter((mm => "number" === typeof mm && mm > Hm - 864e5 && mm <= Hm)) : []
      }
    }
    const hm = new class {
      constructor(mm) {
        this.deps = mm, this.enabled = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(mm, Hm) {
        let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          dm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.enabled ??= this.deps.on();
        let xm = null;
        "game" === Um && (xm = this.watch(Hm, dm), this.gameFrameAt = Hm), this.frameAt = Hm;
        const Am = this.mark(Hm, Um),
          {
            mw: Dm
          } = mm;
        return null === Dm || void 0 === Dm || Dm(Am), xm
      }
      mark(mm, Hm) {
        if (this.heldBack = null, this.frameHidden = !1, !this.enabled || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(mm) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== Hm || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const Um = this.deps.wallNow(),
          dm = this.readLog(Um);
        return this.restoredCount >= 3 ? this.heldBack = "max" : dm.restoresAt.length >= 3 ? this.heldBack = "day" : null !== dm.lastKillAt && Um - dm.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(mm) {
        return (null === this.log || Math.abs(mm - this.log.readAt) >= 1e3) && (this.log = {
          log: Fm(this.deps.readLog(), mm),
          readAt: mm
        }), this.log.log
      }
      noteKill(mm) {
        const Hm = this.deps.wallNow(),
          {
            restoresAt: Um
          } = Fm(this.deps.readLog(), Hm),
          dm = {
            lastKillAt: Hm,
            restoresAt: mm ? [...Um, Hm] : Um
          };
        this.log = {
          log: dm,
          readAt: Hm
        }, this.deps.writeLog(dm)
      }
      watch(mm, Hm) {
        const {
          unshown: Um
        } = this;
        if (null !== Um && null === this.due) {
          const dm = this.deps.drewAt();
          null !== dm && dm > Um.since ? this.unshown = null : Hm && !this.deps.pageHidden() && null !== this.gameFrameAt && (Um.shownMs += Math.min(Math.max(0, mm - this.gameFrameAt), 1e3), Um.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const dm = this.due;
        return null === dm || null !== this.fellBack ? null : (this.fellBack = dm, this.unshown = null, dm)
      }
      lost(mm, Hm) {
        var Um, xm;
        this.lossCount++;
        const Am = !0 === this.enabled && !0 === (null === mm || void 0 === mm || null === (Um = (xm = mm).FY) || void 0 === Um ? void 0 : Um.call(xm));
        var Dm;
        (this.frameHidden && this.noteKill(Am), Am) ? (this.restoredCount++, this.unshown = {
          since: null !== (Dm = this.frameAt) && void 0 !== Dm ? Dm : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== Hm && (0, dm.t)(Hm) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return Am
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var mm;
        return null !== (mm = this.fellBack) && void 0 !== mm ? mm : this.heldBack
      }
    }({
      on: Bm.f,
      hidden: mm => "hidden" === (0, Dm.j)((0, xm.i)(), mm),
      restoresSkipped: () => (0, Pm.db)(),
      adapterRestoreLost: () => (0, Pm.bb)(),
      drewAt: () => (0, xm.i)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, xm.f)(),
      wallNow: () => Date.now(),
      readLog: () => Am.f.getItem(Lm),
      writeLog: mm => {
        Am.f.setItem(Lm, mm)
      }
    })
  },
  45007: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Fm,
      h: () => pm,
      k: () => lm,
      m: () => Im,
      p: () => sm
    });
    var dm = Um(4164),
      xm = Um(1801),
      Am = Um(42727),
      Dm = Um(42783),
      Bm = Um(42777),
      Pm = Um(45010),
      Lm = Um(45013);
    const Fm = 396,
      hm = 1,
      bm = 2,
      am = 3,
      km = 1,
      Rm = 2,
      lm = {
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
      Im = {
        File: 0,
        Item: 1
      },
      Nm = [15e3, 6e4];

    function sm(mm) {
      (0, Dm.o)().catch((() => {}));
      let Hm = null;
      return {
        glbUrl: mm,
        lifeformAtlasUrl: async mm => (await (0, Dm.o)()).lifeformAtlasUrl(mm),
        armourAtlasUrl: async () => (await Um.e(9).then((() => Um(40298)))).armourAtlasUrl,
        capeUrl: async mm => (await (0, Dm.o)()).capeUrl(mm),
        attachmentImageUrl: async mm => (await (0, Dm.o)()).attachmentImageUrl(mm),
        blockImageUrl: async mm => (await (0, Dm.o)()).blockImageUrl(mm),
        groupAtlasUrl: async mm => (await (0, Dm.o)()).groupAtlasUrl(mm),
        particleTextureUrl: async mm => (await (0, Dm.o)()).particleTextureUrl(mm),
        particleItemUrl: async mm => (Hm ??= Um.e(53).then((() => Um(56226))).catch((mm => {
          throw Hm = null, mm
        })), (await Hm).particleItemUrl(mm))
      }
    }
    class pm {
      constructor(mm, Hm) {
        var Um, dm, xm, Am, Fm;
        let hm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = mm, this.onFailure = Hm, this.loading = new Map, this.late = new Map, this.failed = new Set, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.pk = !1;
        const bm = null !== (Um = hm.pace) && void 0 !== Um ? Um : Bm.f,
          am = null !== (dm = hm.load) && void 0 !== dm ? dm : (mm, Hm, Um, dm) => (0, Lm.o)(this, mm, hm.fetchImage, Hm, Um, dm);
        this.load = (mm, Hm, Um, dm) => bm((() => am(mm, Hm, Um, dm))), this.release = null !== (xm = hm.release) && void 0 !== xm ? xm : mm => {
          (0, Lm.z)(this, mm)
        }, this.fetchFile = null !== (Am = hm.fetchFile) && void 0 !== Am ? Am : mm => (0, Dm.j)(mm), this.greyscaleArmour = null !== (Fm = hm.greyscaleArmour) && void 0 !== Fm ? Fm : Pm.c, this.onLateAnswer = hm.onLateAnswer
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
      glbWritten(mm, Hm) {
        this.glbWrittenImages.set(mm, nm(Hm))
      }
      glbTaken(mm, Hm) {
        const Um = this.glbWrittenImages.get(mm);
        this.glbWrittenImages.delete(mm), Hm && this.setGlbImages(mm, void 0 !== Um && Um.length > 0 ? Um : void 0)
      }
      setGlbImages(mm, Hm) {
        var Um;
        this.glbTakenCount.set(mm, (null !== (Um = this.glbTakenCount.get(mm)) && void 0 !== Um ? Um : 0) + 1), void 0 === Hm ? this.glbImages.delete(mm) : this.glbImages.set(mm, Hm);
        const dm = new Map;
        for (const xm of [this.loading, this.late])
          for (const [Hm, {
              key: Um
            }] of xm) Um.kind === lm.Glb && Um.word === mm && dm.set(Hm, Um);
        for (let xm = this.ready.length - 1; xm >= 0; xm--) {
          const {
            key: Hm,
            id: Um
          } = this.ready[xm];
          Hm.kind === lm.Glb && Hm.word === mm && (this.ready.splice(xm, 1), null !== Um && (this.answered.delete(Um), this.release(Um)), dm.set(Mm(Hm), Hm))
        }
        this.loadAgain(dm.values())
      }
      onEvent(mm) {
        if (this.pk) return;
        const Hm = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
        for (let Um = 0; Um + 8 <= mm.byteLength; Um += 8) {
          const mm = Hm.getUint8(Um),
            dm = Hm.getUint32(Um + 4, !0);
          if (mm === am) {
            this.onReleased(dm);
            continue
          }
          const xm = Hm.getUint8(Um + 3),
            Am = 0 === (xm & km) ? void 0 : {
              bleed: 0 !== (xm & Rm)
            },
            Dm = {
              kind: Hm.getUint8(Um + 1),
              index: Hm.getUint8(Um + 2),
              word: dm,
              mips: Am
            };
          mm === hm ? this.want(Dm) : mm === bm && (this.loading.delete(Mm(Dm)), this.forgetFailure(Mm(Dm)))
        }
      }
      onReleased(mm) {
        const Hm = this.answered.get(mm);
        if (this.answered.delete(mm), this.release(mm), void 0 !== Hm) {
          for (const mm of this.answered.values())
            if (Mm(mm) === Mm(Hm)) return;
          this.forgetFailure(Mm(Hm))
        }
      }
      reload(mm, Hm) {
        const Um = Um => mm.includes(Um.kind) && (void 0 === Hm || Hm(Um)),
          dm = new Map;
        for (const xm of this.answered.values()) Um(xm) && dm.set(Mm(xm), xm);
        for (const xm of [this.loading, this.late])
          for (const [mm, {
              key: Hm
            }] of xm) Um(Hm) && dm.set(mm, Hm);
        this.loadAgain(dm.values())
      }
      loadAgain(mm) {
        for (const Hm of mm) this.loading.delete(Mm(Hm)), this.want(Hm)
      }
      drain(mm) {
        if (null !== mm)
          for (; this.ready.length > 0;) {
            if (!mm(Fm, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.pk = !0, this.loading.clear();
        for (const mm of this.late.keys()) this.forgetFailure(mm);
        this.failed.clear(), this.ready.length = 0;
        for (const mm of this.answered.keys()) this.release(mm);
        this.answered.clear()
      }
      want(mm) {
        const Hm = Mm(mm);
        if (this.loading.has(Hm)) return;
        this.forgetFailure(Hm);
        const Um = {
          key: mm
        };
        this.loading.set(Hm, Um), this.loadKey(mm).then((dm => {
          this.pk || this.loading.get(Hm) !== Um ? this.release(dm.id) : (this.loading.delete(Hm), this.answerLoaded(mm, dm))
        }), (dm => {
          if (this.pk || this.loading.get(Hm) !== Um) return;
          this.loading.delete(Hm), this.onFailure({
            key: mm,
            error: dm
          });
          const xm = qm(dm);
          this.ready.push({
            record: tm(mm, xm, null),
            key: mm,
            id: null
          }), mm.kind !== lm.Particle && this.failed.add(Hm), this.tryLater(mm, xm, 0)
        }))
      }
      answerLoaded(mm, Hm) {
        this.failed.delete(Mm(mm)), this.answered.set(Hm.id, mm), this.ready.push({
          record: tm(mm, Am.e.Loaded, Hm),
          key: mm,
          id: Hm.id
        })
      }
      tryLater(mm, Hm, Um) {
        const dm = Mm(mm);
        if (Xm.includes(Hm) && this.failed.delete(dm), Um >= Nm.length || cm.includes(Hm) || mm.kind === lm.Particle) return;
        const xm = setTimeout((() => {
            this.loadKey(mm).then((Hm => {
              var Um;
              this.late.get(dm) === Am ? (this.late.delete(dm), this.answerLoaded(mm, Hm), null === (Um = this.onLateAnswer) || void 0 === Um || Um.call(this)) : this.release(Hm.id)
            }), (Hm => {
              this.late.get(dm) === Am && (this.late.delete(dm), this.tryLater(mm, qm(Hm), Um + 1))
            }))
          }), Nm[Um]),
          Am = {
            key: mm,
            timer: xm
          };
        this.late.set(dm, Am)
      }
      forgetFailure(mm) {
        var Hm;
        this.failed.delete(mm), clearTimeout(null === (Hm = this.late.get(mm)) || void 0 === Hm ? void 0 : Hm.timer), this.late.delete(mm)
      }
      async loadKey(mm) {
        var Hm, Um = this;
        const dm = function(Hm, dm) {
          var xm;
          let Am = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return Um.load(Hm, dm, Am, null !== (xm = mm.mips) && void 0 !== xm ? xm : null)
        };
        switch (mm.kind) {
          case lm.Glb:
            return dm(await this.glbImage(mm), "none");
          case lm.LifeformAtlas:
            return dm(Km(await this.sources.lifeformAtlasUrl(mm.word), mm), "none", !0);
          case lm.ArmourAtlas:
            return dm(Km(await this.sources.armourAtlasUrl(), mm), "none");
          case lm.Cape:
            return dm(Km(await this.sources.capeUrl(mm.word), mm), "none");
          case lm.AttachmentImage:
            return dm(Km(await this.sources.attachmentImageUrl(mm.word), mm), "none");
          case lm.GroupAtlas:
            return dm(Km(await this.sources.groupAtlasUrl(mm.word), mm), "none");
          case lm.BlockImage:
            return dm(Km(await this.sources.blockImageUrl(mm.word), mm), "none");
          case lm.Particle:
            return dm(Km(await (mm.index === Im.Item ? this.sources.particleItemUrl(mm.word) : this.sources.particleTextureUrl(mm.word)), mm), "flipY");
          case lm.GreyscaleArmour:
            return this.greyscaleArmour.load(mm.index, mm.word, null !== (Hm = mm.mips) && void 0 !== Hm ? Hm : null);
          default:
            throw new Qm(Am.e.NoUrl, `image kind ${mm.kind}`)
        }
      }
      async glbImage(mm) {
        var Hm;
        let Um = this.glbImages.get(mm.word);
        if (void 0 === Um) {
          const Hm = this.glbTakenCount.get(mm.word),
            dm = Km(await this.sources.glbUrl(mm.word), mm);
          try {
            Um = nm(await this.fetchFile(dm))
          } catch (xm) {
            throw new Lm.e("fetch", dm, {
              cause: xm
            })
          }
          this.glbTakenCount.get(mm.word) === Hm && this.glbImages.set(mm.word, Um)
        }
        const dm = null === (Hm = Um) || void 0 === Hm ? void 0 : Hm[mm.index];
        if (!dm) throw new Qm(Am.e.NoImage, `image ${mm.index} of file ${2147483647&mm.word}`);
        return dm
      }
    }

    function Mm(mm) {
      let {
        kind: Hm,
        index: Um,
        word: dm
      } = mm;
      return `${Hm}:${Um}:${dm}`
    }

    function Km(mm, Hm) {
      if (null === mm) throw new Qm(Am.e.NoUrl, `no URL for image ${Mm(Hm)}`);
      return mm
    }
    class Qm extends Error {
      constructor(mm, Hm) {
        super(`${Hm} is missing`), this.status = mm, this.name = "MissingImageError"
      }
    }

    function qm(mm) {
      if (mm instanceof Qm) return mm.status;
      const Hm = !(mm instanceof Lm.e);
      if (Hm && !(0, xm.g)(mm)) return Am.e.Other;
      if (!Hm && "decode" === mm.stage) return Am.e.Decode;
      const Um = Hm ? null : mm.cause;
      return Um instanceof dm.i ? Um.retryable ? Am.e.HttpServer : Am.e.HttpRefused : "onLine" in navigator && !navigator.onLine ? Am.e.Offline : Hm ? Am.e.Db : Um instanceof dm.m ? Am.e.Stalled : Am.e.Fetch
    }
    const cm = [Am.e.HttpRefused, Am.e.NoUrl, Am.e.NoImage, Am.e.Other],
      Xm = [Am.e.NoUrl, Am.e.NoImage];

    function tm(mm, Hm, Um) {
      var dm, xm, Am;
      const Dm = new Uint8Array(16),
        Bm = new DataView(Dm.buffer);
      return Bm.setUint8(0, mm.kind), Bm.setUint8(1, mm.index), Bm.setUint8(2, Hm), Bm.setUint32(4, mm.word, !0), Bm.setUint32(8, null !== (dm = null === Um || void 0 === Um ? void 0 : Um.id) && void 0 !== dm ? dm : 0, !0), Bm.setUint16(12, Math.min(null !== (xm = null === Um || void 0 === Um ? void 0 : Um.width) && void 0 !== xm ? xm : 0, 65535), !0), Bm.setUint16(14, Math.min(null !== (Am = null === Um || void 0 === Um ? void 0 : Um.height) && void 0 !== Am ? Am : 0, 65535), !0), Dm
    }
    const jm = 1179937895,
      Zm = 1313821514,
      Cm = 5130562;

    function nm(mm) {
      var Hm;
      const Um = new DataView(mm.buffer, mm.byteOffset, mm.byteLength);
      if (mm.byteLength < 20 || Um.getUint32(0, !0) !== jm || Um.getUint32(16, !0) !== Zm) return [];
      let dm, xm = 20 + Um.getUint32(12, !0);
      try {
        dm = JSON.parse((new TextDecoder).decode(mm.subarray(20, xm)))
      } catch {
        return []
      }
      for (; xm + 8 <= mm.byteLength && Um.getUint32(xm + 4, !0) !== Cm;) xm += 8 + Um.getUint32(xm, !0);
      const Am = null !== (Hm = dm.images) && void 0 !== Hm ? Hm : [];
      if (0 === Am.length || xm + 8 > mm.byteLength) return Am.map((() => null));
      const Dm = mm.subarray(xm + 8, Math.min(mm.byteLength, xm + 8 + Um.getUint32(xm, !0)));
      return Am.map((mm => {
        var Hm, Um, xm;
        const Am = void 0 === mm.bufferView || null === (Hm = dm.bufferViews) || void 0 === Hm ? void 0 : Hm[mm.bufferView];
        if (!Am || 0 !== (null !== (Um = Am.buffer) && void 0 !== Um ? Um : 0) || void 0 === Am.byteLength) return null;
        const Bm = null !== (xm = Am.byteOffset) && void 0 !== xm ? xm : 0,
          Pm = Bm + Am.byteLength;
        return Pm <= Dm.byteLength ? Dm.slice(Bm, Pm) : null
      }))
    }
  },
  44928: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm
    });
    var dm = Um(1231),
      xm = Um(986),
      Am = Um(977),
      Dm = Um(42829);
    const Bm = new class {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.report = mm, this.now = Hm, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
      }
      setGameInView(mm) {
        this.gameInView = mm
      }
      watch(mm, Hm) {
        this.watched.has(mm) || (this.watched.add(mm), mm.addEventListener("webglcontextlost", (() => {
          this.watched.has(mm) && this.lost(Hm())
        })), mm.addEventListener("webglcontextrestored", (() => {
          this.watched.has(mm) && this.restored()
        })))
      }
      drop(mm) {
        this.watched.delete(mm)
      }
      lost(mm, Hm, Um) {
        var Bm;
        if (this.gameInView()) return void(this.pending = null);
        const Pm = mm === Dm.c.webgpu;
        if (Pm && (null === (Bm = this.pending) || void 0 === Bm ? void 0 : Bm.backend) === mm && void 0 === Hm) return;
        const Lm = (0, dm.o)() ? "loading" : "home";
        this.pending = {
          atMs: this.now(),
          place: Lm,
          backend: mm
        }, this.report({
          what: "lost",
          place: Lm,
          backend: mm,
          page: (0, Am.j)(Pm ? (0, xm.i)() : null),
          browserMessage: Hm,
          reason: Um
        })
      }
      drew() {
        null !== this.pending && this.pending.backend === Dm.c.webgpu && this.restored()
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
      Promise.resolve().then((() => Um(42636))).then((Hm => {
        let {
          sendOffGameLoss: Um
        } = Hm;
        Um(mm)
      }), (mm => {
        console.warn("A graphics loss outside a game couldn't be counted", mm)
      }))
    }))
  },
  45078: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      h: () => Am,
      i: () => hm,
      m: () => Dm
    });
    var dm = Um(45007),
      xm = Um(42783);
    const Am = new class {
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
        const Hm = void 0 !== this.session && void 0 === mm;
        if (this.change((() => {
            this.session = mm
          })), Hm)
          for (const Um of [...this.pageListeners]) Um()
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
        const Hm = this.current;
        if (mm(), this.current !== Hm)
          for (const Um of this.listeners) Um()
      }
    };

    function Dm(mm, Hm) {
      return {
        ...mm,
        armourAtlasUrl: () => {
          var Um, dm;
          return null !== (Um = null === (dm = Hm()) || void 0 === dm ? void 0 : dm.armourAtlasUrl()) && void 0 !== Um ? Um : mm.armourAtlasUrl()
        },
        lifeformAtlasUrl: Um => Pm(Hm(), (mm => mm.LIFEFORM_ATLAS_PATHS[Um]), (() => mm.lifeformAtlasUrl(Um))),
        groupAtlasUrl: Um => Pm(Hm(), (mm => mm.GROUP_ATLAS_PATHS[Um]), (() => mm.groupAtlasUrl(Um))),
        particleItemUrl: dm => Lm(Hm(), (async () => {
          const mm = await Um.e(53).then((() => Um(56226))).catch((() => null));
          return (null === mm || void 0 === mm ? void 0 : mm.particleItemSprite(dm)) || null
        }), (() => mm.particleItemUrl(dm))),
        blockImageUrl: Um => Lm(Hm(), (async () => {
          var mm, Hm;
          return null !== (mm = null === (Hm = await Bm()) || void 0 === Hm ? void 0 : Hm.blockImageName(Um)) && void 0 !== mm ? mm : null
        }), (() => mm.blockImageUrl(Um)))
      }
    }

    function Bm() {
      return (0, xm.o)().catch((() => null))
    }

    function Pm(mm, Hm, Um) {
      return Lm(mm, (async () => {
        var mm;
        const Um = await Bm(),
          dm = null === Um ? null : Hm(Um),
          xm = null !== (mm = null === dm || void 0 === dm ? void 0 : dm.slice(dm.lastIndexOf("/") + 1)) && void 0 !== mm ? mm : null;
        return "Player_Atlas" === xm ? null : xm
      }), Um)
    }
    async function Lm(mm, Hm, Um) {
      if (null !== mm) {
        const Um = await Hm(),
          dm = null === Um ? null : mm.textureUrl(Um);
        if (null !== dm) return dm
      }
      return Um()
    }
    const Fm = 0;

    function hm(mm) {
      const Hm = [dm.k.ArmourAtlas, dm.k.LifeformAtlas, dm.k.GroupAtlas, dm.k.BlockImage, dm.k.Particle];
      mm.reload(Hm, (mm => {
        switch (mm.kind) {
          case dm.k.Particle:
            return mm.index === dm.m.Item;
          case dm.k.LifeformAtlas:
            return mm.word !== Fm;
          default:
            return !0
        }
      }))
    }
  },
  44901: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => dm,
      h: () => Bm,
      j: () => xm,
      m: () => Am
    });
    const dm = 1e3;

    function xm() {
      Pm((() => {
        window.location.reload()
      }))
    }

    function Am() {
      return new Promise((() => {}))
    }

    function Dm(mm) {
      Pm((() => {
        window.location.replace(mm(window.location.href))
      }))
    }

    function Bm(mm) {
      Promise.resolve().then((() => Um(106))).then((Hm => {
        let {
          currentUrl: Um
        } = Hm;
        Dm((() => Um.mergeSearchParamsInto(mm)))
      }), (() => {
        Dm((() => mm))
      }))
    }

    function Pm(mm) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Um(2438))).then((Hm => {
        let {
          prepareForUnloadWithoutConfirmation: Um
        } = Hm;
        try {
          Um()
        } catch (dm) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", dm), window.onbeforeunload = null
        }
        mm()
      }), (() => {
        window.onbeforeunload = null, mm()
      })) : mm()
    }
  },
  42356: (mm, Hm, Um) => {
    Um.d(Hm, {
      C: () => om,
      D: () => Xm,
      H: () => tm,
      L: () => Km,
      M: () => qm,
      e: () => nm,
      h: () => sm,
      j: () => Cm,
      n: () => cm,
      q: () => Mm,
      u: () => Qm,
      y: () => pm
    });
    var dm = Um(7810);
    const xm = 30,
      Am = 4,
      Dm = 10,
      Bm = 5,
      Pm = 3;
    let Lm = 0,
      Fm = [],
      hm = !1,
      bm = !1,
      am = null,
      km = !1,
      Rm = Number.NEGATIVE_INFINITY,
      lm = [],
      Im = [],
      Nm = [];

    function sm() {
      0 === Lm && (hm = !1, bm = !1, am = null, km = !1), Lm++;
      let mm = !1;
      return () => {
        mm || (mm = !0, Lm--)
      }
    }

    function pm() {
      var mm;
      let Hm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xm,
        Um = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Lm + Fm.length === 0 && (hm = !1);
      const dm = {
        fps: Hm,
        costAware: null !== (mm = Um.costAware) && void 0 !== mm && mm
      };
      return dm.costAware && !Fm.some(jm) && (Im = []), Fm.push(dm), () => {
        const mm = Fm.indexOf(dm);
        mm >= 0 && Fm.splice(mm, 1)
      }
    }

    function Mm(mm) {
      mm && !bm && (bm = !0, am = performance.now())
    }

    function Km() {
      return am
    }

    function Qm(mm) {
      km = mm
    }

    function qm() {
      return km
    }

    function cm(mm) {
      hm = mm
    }

    function Xm() {
      return Lm > 0
    }

    function tm(mm) {
      if ((0, dm.c)(mm), Lm + Fm.length > 0) {
        const Hm = Zm() ? Im.length < Pm ? 0 : Math.min(...Im) : 0;
        if (hm || mm - Rm < function(mm, Hm) {
            return Math.max(1e3 / mm, Dm * Hm)
          }(Math.min(Lm > 0 ? xm : 1 / 0, ...Fm.map((mm => mm.fps))), Hm) - Am) return !1
      }
      return Rm = mm, !0
    }

    function jm(mm) {
      return mm.costAware
    }

    function Zm() {
      return 0 === Lm && Fm.length > 0 && Fm.every(jm)
    }

    function Cm() {
      const mm = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Nm.push(mm), () => (Nm = Nm.filter((Hm => Hm !== mm)), mm)
    }

    function nm(mm) {
      return lm.push(mm), () => {
        lm = lm.filter((Hm => Hm !== mm))
      }
    }

    function om(mm) {
      Zm() && (Im.push(mm), Im.length > Bm && Im.shift());
      for (const dm of Nm) dm.draws++, dm.costMs += mm, dm.maxMs = Math.max(dm.maxMs, mm);
      if (0 === lm.length) return;
      const Hm = lm;
      lm = [];
      for (const dm of Hm) try {
        dm()
      } catch (Um) {
        console.warn("[bloxd-previews] an after-draw callback threw", Um)
      }
    }
  },
  45085: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Am
    });
    var dm = Um(45089),
      xm = Um(45078);
    const Am = new class {
      constructor(mm) {
        this.pack = mm, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, mm.onWanted((() => {
          this.release()
        }))
      }
      setGame(mm) {
        if (void 0 === mm && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const Hm = this.inGame();
        if (this.game = mm, this.update(), this.inGame() !== Hm)
          for (const Um of this.gameListeners) Um()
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
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, dm.c)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(xm.h)
  },
  45075: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  45059: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  45067: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  45050: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  45070: mm => {
    mm.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);