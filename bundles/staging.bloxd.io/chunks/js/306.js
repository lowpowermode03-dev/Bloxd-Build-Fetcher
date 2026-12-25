export const id = 306;
export const ids = [306];
export const modules = {
  44316: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      g: () => Nt
    });
    var kt = Bt(3013),
      St = Bt(153);

    function Nt(tt, rt) {
      return null !== tt.gameSource && (0, kt.r)(rt, tt.gameSource)
    }

    function gt(tt, rt) {
      if (null === tt.gameSource || "" === tt.gameSource || null === rt) return !0;
      const Bt = (0, St.j)(rt) ? (0, St.u)(rt) : null;
      return null !== Bt && Nt(tt, Bt)
    }
  },
  44252: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt
    });
    var kt = Bt(461);

    function St(tt, rt) {
      const {
        width: Bt,
        height: kt
      } = tt, St = 32 - Math.clz32(Math.max(Bt, kt)), gt = Array.from({
        length: St
      }, ((tt, rt) => [Math.max(Bt >> rt, 1), Math.max(kt >> rt, 1)])), Lt = new Uint8Array(gt.reduce(((tt, rt) => {
        let [Bt, kt] = rt;
        return tt + Bt * kt * 4
      }), 0));
      let Yt = tt.pixels,
        Dt = gt[0],
        dt = 0;
      for (const [xt, nt] of gt.entries()) {
        const tt = Lt.subarray(dt, dt + nt[0] * nt[1] * 4);
        0 !== xt || rt ? Nt(Yt, Dt, tt, nt, rt) : tt.set(Yt), Yt = tt, Dt = nt, dt += tt.length
      }
      return {
        width: Bt,
        height: kt,
        texels: Lt
      }
    }

    function Nt(tt, rt, Bt, kt, St) {
      let [Nt, gt] = rt, [Lt, Yt] = kt;
      const Dt = new Float64Array(7),
        dt = (rt, Bt, kt, St) => {
          Dt.fill(0);
          for (let gt = Bt; gt < St; gt++)
            for (let Bt = rt; Bt < kt; Bt++) {
              const rt = 4 * (gt * Nt + Bt),
                kt = tt[rt + 3];
              Dt[3] += kt;
              for (let Bt = 0; Bt < 3; Bt++) Dt[Bt] += tt[rt + Bt] * kt, Dt[4 + Bt] += tt[rt + Bt]
            }
        },
        xt = (tt, rt, Bt) => Math.floor(Math.max(tt, 0) * Bt / rt),
        nt = (tt, rt, Bt) => Math.min(Math.ceil((Math.min(tt, rt - 1) + 1) * Bt / rt), Bt);
      for (let Ut = 0, Mt = 0; Ut < Yt; Ut++) {
        const [tt, rt] = [xt(Ut, Yt, gt), nt(Ut, Yt, gt)];
        for (let kt = 0; kt < Lt; kt++, Mt += 4) {
          const [it, Wt] = [xt(kt, Lt, Nt), nt(kt, Lt, Nt)], ft = (Wt - it) * (rt - tt);
          dt(it, tt, Wt, rt);
          let [Kt, Zt] = [Dt[3], 0];
          if (Bt[Mt + 3] = Math.round(Kt / ft), 0 === Kt) {
            const [tt, rt, Bt] = Dt.subarray(4);
            St && (dt(xt(kt - 2, Lt, Nt), xt(Ut - 2, Yt, gt), nt(kt + 2, Lt, Nt), nt(Ut + 2, Yt, gt)), Kt = Dt[3]), 0 === Kt && (Dt.set([tt, rt, Bt], 4), [Kt, Zt] = [ft, 4])
          }
          for (let tt = 0; tt < 3; tt++) Bt[Mt + tt] = Math.round(Dt[Zt + tt] / Kt)
        }
      }
    }
    var gt = Bt(44257),
      Lt = Bt(42048);
    async function Yt(tt) {
      const rt = await (0, gt.m)({
        Helmet: Bt(44282),
        Chestplate: Bt(44288),
        Gauntlets: Bt(44291),
        Leggings: Bt(44300),
        Boots: Bt(44305)
      } [kt.c[tt]]);
      try {
        return (0, Lt.r)(rt)
      } finally {
        rt.close()
      }
    }
    const Dt = new class {
      constructor() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Yt,
          rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : gt.x,
          Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : gt.u;
        this.decode = tt, this.register = rt, this.registerWithLevels = Bt, this.decoded = new Map
      }
      warm() {
        for (let tt = 0; tt < kt.c.length; tt++) this.part(tt).catch((rt => {
          console.warn(`The grayscale armour ${kt.c[tt]} image didn't decode ahead of use`, rt)
        }))
      }
      async load(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const {
          width: Nt,
          height: Lt,
          pixels: Yt
        } = await this.part(tt), Dt = function(tt, rt) {
          const Bt = new Uint8ClampedArray(tt.length);
          for (let kt = 0; kt < tt.length; kt += 4) Bt[kt] = Math.round(tt[kt] * rt[0] / 255), Bt[kt + 1] = Math.round(tt[kt + 1] * rt[1] / 255), Bt[kt + 2] = Math.round(tt[kt + 2] * rt[2] / 255), Bt[kt + 3] = tt[kt + 3];
          return Bt
        }(Yt, function(tt) {
          return [tt >>> 16 & 255, tt >>> 8 & 255, 255 & tt]
        }(rt)), dt = null === Bt ? null : this.registerWithLevels((() => St({
          width: Nt,
          height: Lt,
          pixels: new Uint8Array(Dt.buffer)
        }, Bt.bleed)));
        if (null !== dt) return dt;
        const xt = `grayscale armour ${kt.c[tt]}`,
          nt = () => createImageBitmap(new ImageData(Dt, Nt, Lt), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          });
        let Ut;
        try {
          Ut = await nt()
        } catch (Mt) {
          throw new gt.f("decode", xt, {
            cause: Mt
          })
        }
        return {
          id: this.register(Ut, new Uint8Array(Dt.buffer), nt, xt),
          width: Nt,
          height: Lt
        }
      }
      part(tt) {
        const rt = this.decoded.get(tt);
        if (void 0 !== rt) return rt;
        const Bt = this.decode(tt).catch((rt => {
          throw this.decoded.delete(tt), rt instanceof gt.f ? rt : new gt.f("decode", `grayscale armour ${kt.c[tt]}`, {
            cause: rt
          })
        }));
        return this.decoded.set(tt, Bt), Bt
      }
    }
  },
  44175: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => xt
    });
    var kt = Bt(6983),
      St = Bt(1005),
      Nt = Bt(31),
      gt = Bt(1003),
      Lt = Bt(6101),
      Yt = Bt(41806);
    const Dt = "webGpuHiddenKills";

    function dt(tt, rt) {
      const Bt = tt;
      return {
        lastKillAt: "number" === typeof(null === Bt || void 0 === Bt ? void 0 : Bt.lastKillAt) && Number.isFinite(Bt.lastKillAt) && Bt.lastKillAt <= rt ? Bt.lastKillAt : null,
        restoresAt: Array.isArray(null === Bt || void 0 === Bt ? void 0 : Bt.restoresAt) ? Bt.restoresAt.filter((tt => "number" === typeof tt && tt > rt - 864e5 && tt <= rt)) : []
      }
    }
    const xt = new class {
      constructor(tt) {
        this.deps = tt, this.enabled = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(tt, rt) {
        let Bt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          kt = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.enabled ??= this.deps.on();
        let St = null;
        "game" === Bt && (St = this.watch(rt, kt), this.gameFrameAt = rt), this.frameAt = rt;
        const Nt = this.mark(rt, Bt),
          {
            pG: gt
          } = tt;
        return null === gt || void 0 === gt || gt(Nt), St
      }
      mark(tt, rt) {
        if (this.heldBack = null, this.frameHidden = !1, !this.enabled || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(tt) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== rt || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const Bt = this.deps.wallNow(),
          kt = this.readLog(Bt);
        return this.restoredCount >= 3 ? this.heldBack = "max" : kt.restoresAt.length >= 3 ? this.heldBack = "day" : null !== kt.lastKillAt && Bt - kt.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(tt) {
        return (null === this.log || Math.abs(tt - this.log.readAt) >= 1e3) && (this.log = {
          log: dt(this.deps.readLog(), tt),
          readAt: tt
        }), this.log.log
      }
      noteKill(tt) {
        const rt = this.deps.wallNow(),
          {
            restoresAt: Bt
          } = dt(this.deps.readLog(), rt),
          kt = {
            lastKillAt: rt,
            restoresAt: tt ? [...Bt, rt] : Bt
          };
        this.log = {
          log: kt,
          readAt: rt
        }, this.deps.writeLog(kt)
      }
      watch(tt, rt) {
        const {
          unshown: Bt
        } = this;
        if (null !== Bt && null === this.due) {
          const kt = this.deps.drewAt();
          null !== kt && kt > Bt.since ? this.unshown = null : rt && !this.deps.pageHidden() && null !== this.gameFrameAt && (Bt.shownMs += Math.min(Math.max(0, tt - this.gameFrameAt), 1e3), Bt.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const kt = this.due;
        return null === kt || null !== this.fellBack ? null : (this.fellBack = kt, this.unshown = null, kt)
      }
      lost(tt, rt) {
        var Bt, St;
        this.lossCount++;
        const Nt = !0 === this.enabled && !0 === (null === tt || void 0 === tt || null === (Bt = (St = tt).JG) || void 0 === Bt ? void 0 : Bt.call(St));
        var gt;
        (this.frameHidden && this.noteKill(Nt), Nt) ? (this.restoredCount++, this.unshown = {
          since: null !== (gt = this.frameAt) && void 0 !== gt ? gt : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== rt && (0, kt.t)(rt) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return Nt
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var tt;
        return null !== (tt = this.fellBack) && void 0 !== tt ? tt : this.heldBack
      }
    }({
      on: Lt.f,
      hidden: tt => "hidden" === (0, gt.n)((0, St.f)(), tt),
      restoresSkipped: () => (0, Yt.$)(),
      adapterRestoreLost: () => (0, Yt.X)(),
      drewAt: () => (0, St.f)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, St.e)(),
      wallNow: () => Date.now(),
      readLog: () => Nt.i.getItem(Dt),
      writeLog: tt => {
        Nt.i.setItem(Dt, tt)
      }
    })
  },
  44247: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => dt,
      g: () => Xt,
      i: () => Wt,
      k: () => ft,
      m: () => Zt
    });
    var kt = Bt(3304),
      St = Bt(4694),
      Nt = Bt(41976),
      gt = Bt(42033),
      Lt = Bt(42030),
      Yt = Bt(44252),
      Dt = Bt(44257);
    const dt = 396,
      xt = 1,
      nt = 2,
      Ut = 3,
      Mt = 1,
      it = 2,
      Wt = {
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
      ft = {
        File: 0,
        Item: 1
      },
      Kt = [15e3, 6e4];

    function Zt(tt) {
      (0, gt.l)().catch((() => {}));
      let rt = null;
      return {
        glbUrl: tt,
        lifeformAtlasUrl: async tt => (await (0, gt.l)()).lifeformAtlasUrl(tt),
        armourAtlasUrl: async () => (await Bt.e(9).then((() => Bt(39609)))).armourAtlasUrl,
        capeUrl: async tt => (await (0, gt.l)()).capeUrl(tt),
        attachmentImageUrl: async tt => (await (0, gt.l)()).attachmentImageUrl(tt),
        blockImageUrl: async tt => (await (0, gt.l)()).blockImageUrl(tt),
        groupAtlasUrl: async tt => (await (0, gt.l)()).groupAtlasUrl(tt),
        particleTextureUrl: async tt => (await (0, gt.l)()).particleTextureUrl(tt),
        particleItemUrl: async tt => (rt ??= Bt.e(52).then((() => Bt(55473))).catch((tt => {
          throw rt = null, tt
        })), (await rt).particleItemUrl(tt))
      }
    }
    class Xt {
      constructor(tt, rt) {
        var Bt, kt, St, Nt, dt;
        let xt = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = tt, this.onFailure = rt, this.loading = new Map, this.late = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.nM = !1;
        const nt = null !== (Bt = xt.pace) && void 0 !== Bt ? Bt : Lt.f,
          Ut = null !== (kt = xt.load) && void 0 !== kt ? kt : (tt, rt, Bt, kt) => (0, Dt.q)(this, tt, xt.fetchImage, rt, Bt, kt);
        this.load = (tt, rt, Bt, kt) => nt((() => Ut(tt, rt, Bt, kt))), this.release = null !== (St = xt.release) && void 0 !== St ? St : tt => {
          (0, Dt.C)(this, tt)
        }, this.fetchFile = null !== (Nt = xt.fetchFile) && void 0 !== Nt ? Nt : tt => (0, gt.f)(tt), this.greyscaleArmour = null !== (dt = xt.greyscaleArmour) && void 0 !== dt ? dt : Yt.e, this.onLateAnswer = xt.onLateAnswer
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(tt, rt) {
        this.glbWrittenImages.set(tt, yt(rt))
      }
      glbTaken(tt, rt) {
        const Bt = this.glbWrittenImages.get(tt);
        this.glbWrittenImages.delete(tt), rt && this.setGlbImages(tt, void 0 !== Bt && Bt.length > 0 ? Bt : void 0)
      }
      setGlbImages(tt, rt) {
        var Bt;
        this.glbTakenCount.set(tt, (null !== (Bt = this.glbTakenCount.get(tt)) && void 0 !== Bt ? Bt : 0) + 1), void 0 === rt ? this.glbImages.delete(tt) : this.glbImages.set(tt, rt);
        const kt = new Map;
        for (const St of [this.loading, this.late])
          for (const [rt, {
              key: Bt
            }] of St) Bt.kind === Wt.Glb && Bt.word === tt && kt.set(rt, Bt);
        for (let St = this.ready.length - 1; St >= 0; St--) {
          const {
            key: rt,
            id: Bt
          } = this.ready[St];
          rt.kind === Wt.Glb && rt.word === tt && (this.ready.splice(St, 1), null !== Bt && (this.answered.delete(Bt), this.release(Bt)), kt.set(Qt(rt), rt))
        }
        this.loadAgain(kt.values())
      }
      onEvent(tt) {
        if (this.nM) return;
        const rt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
        for (let Bt = 0; Bt + 8 <= tt.byteLength; Bt += 8) {
          const tt = rt.getUint8(Bt),
            kt = rt.getUint32(Bt + 4, !0);
          if (tt === Ut) {
            this.onReleased(kt);
            continue
          }
          const St = rt.getUint8(Bt + 3),
            Nt = 0 === (St & Mt) ? void 0 : {
              bleed: 0 !== (St & it)
            },
            gt = {
              kind: rt.getUint8(Bt + 1),
              index: rt.getUint8(Bt + 2),
              word: kt,
              mips: Nt
            };
          tt === xt ? this.want(gt) : tt === nt && (this.loading.delete(Qt(gt)), this.endLate(Qt(gt)))
        }
      }
      onReleased(tt) {
        const rt = this.answered.get(tt);
        if (this.answered.delete(tt), this.release(tt), void 0 !== rt) {
          for (const tt of this.answered.values())
            if (Qt(tt) === Qt(rt)) return;
          this.endLate(Qt(rt))
        }
      }
      reload(tt, rt) {
        const Bt = Bt => tt.includes(Bt.kind) && (void 0 === rt || rt(Bt)),
          kt = new Map;
        for (const St of this.answered.values()) Bt(St) && kt.set(Qt(St), St);
        for (const St of [this.loading, this.late])
          for (const [tt, {
              key: rt
            }] of St) Bt(rt) && kt.set(tt, rt);
        this.loadAgain(kt.values())
      }
      loadAgain(tt) {
        for (const rt of tt) this.loading.delete(Qt(rt)), this.want(rt)
      }
      drain(tt) {
        if (null !== tt)
          for (; this.ready.length > 0;) {
            if (!tt(dt, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.nM = !0, this.loading.clear();
        for (const tt of this.late.keys()) this.endLate(tt);
        this.ready.length = 0;
        for (const tt of this.answered.keys()) this.release(tt);
        this.answered.clear()
      }
      want(tt) {
        const rt = Qt(tt);
        if (this.loading.has(rt)) return;
        this.endLate(rt);
        const Bt = {
          key: tt
        };
        this.loading.set(rt, Bt), this.loadKey(tt).then((kt => {
          this.nM || this.loading.get(rt) !== Bt ? this.release(kt.id) : (this.loading.delete(rt), this.answerLoaded(tt, kt))
        }), (kt => {
          if (this.nM || this.loading.get(rt) !== Bt) return;
          this.loading.delete(rt), this.onFailure({
            key: tt,
            error: kt
          });
          const St = Ot(kt);
          this.ready.push({
            record: Pt(tt, St, null),
            key: tt,
            id: null
          }), this.tryLater(tt, St, 0)
        }))
      }
      answerLoaded(tt, rt) {
        this.answered.set(rt.id, tt), this.ready.push({
          record: Pt(tt, Nt.b.Loaded, rt),
          key: tt,
          id: rt.id
        })
      }
      tryLater(tt, rt, Bt) {
        if (Bt >= Kt.length || jt.includes(rt) || tt.kind === Wt.Particle) return;
        const kt = Qt(tt),
          St = setTimeout((() => {
            this.loadKey(tt).then((rt => {
              var Bt;
              this.late.get(kt) === Nt ? (this.late.delete(kt), this.answerLoaded(tt, rt), null === (Bt = this.onLateAnswer) || void 0 === Bt || Bt.call(this)) : this.release(rt.id)
            }), (rt => {
              this.late.get(kt) === Nt && (this.late.delete(kt), this.tryLater(tt, Ot(rt), Bt + 1))
            }))
          }), Kt[Bt]),
          Nt = {
            key: tt,
            timer: St
          };
        this.late.set(kt, Nt)
      }
      endLate(tt) {
        var rt;
        clearTimeout(null === (rt = this.late.get(tt)) || void 0 === rt ? void 0 : rt.timer), this.late.delete(tt)
      }
      async loadKey(tt) {
        var rt, Bt = this;
        const kt = function(rt, kt) {
          var St;
          let Nt = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return Bt.load(rt, kt, Nt, null !== (St = tt.mips) && void 0 !== St ? St : null)
        };
        switch (tt.kind) {
          case Wt.Glb:
            return kt(await this.glbImage(tt), "none");
          case Wt.LifeformAtlas:
            return kt(wt(await this.sources.lifeformAtlasUrl(tt.word), tt), "none", !0);
          case Wt.ArmourAtlas:
            return kt(wt(await this.sources.armourAtlasUrl(), tt), "none");
          case Wt.Cape:
            return kt(wt(await this.sources.capeUrl(tt.word), tt), "none");
          case Wt.AttachmentImage:
            return kt(wt(await this.sources.attachmentImageUrl(tt.word), tt), "none");
          case Wt.GroupAtlas:
            return kt(wt(await this.sources.groupAtlasUrl(tt.word), tt), "none");
          case Wt.BlockImage:
            return kt(wt(await this.sources.blockImageUrl(tt.word), tt), "none");
          case Wt.Particle:
            return kt(wt(await (tt.index === ft.Item ? this.sources.particleItemUrl(tt.word) : this.sources.particleTextureUrl(tt.word)), tt), "flipY");
          case Wt.GreyscaleArmour:
            return this.greyscaleArmour.load(tt.index, tt.word, null !== (rt = tt.mips) && void 0 !== rt ? rt : null);
          default:
            throw new ht(Nt.b.NoUrl, `image kind ${tt.kind}`)
        }
      }
      async glbImage(tt) {
        var rt;
        let Bt = this.glbImages.get(tt.word);
        if (void 0 === Bt) {
          const rt = this.glbTakenCount.get(tt.word),
            kt = wt(await this.sources.glbUrl(tt.word), tt);
          try {
            Bt = yt(await this.fetchFile(kt))
          } catch (St) {
            throw new Dt.f("fetch", kt, {
              cause: St
            })
          }
          this.glbTakenCount.get(tt.word) === rt && this.glbImages.set(tt.word, Bt)
        }
        const kt = null === (rt = Bt) || void 0 === rt ? void 0 : rt[tt.index];
        if (!kt) throw new ht(Nt.b.NoImage, `image ${tt.index} of file ${2147483647&tt.word}`);
        return kt
      }
    }

    function Qt(tt) {
      let {
        kind: rt,
        index: Bt,
        word: kt
      } = tt;
      return `${rt}:${Bt}:${kt}`
    }

    function wt(tt, rt) {
      if (null === tt) throw new ht(Nt.b.NoUrl, `no URL for image ${Qt(rt)}`);
      return tt
    }
    class ht extends Error {
      constructor(tt, rt) {
        super(`${rt} is missing`), this.status = tt, this.name = "MissingImageError"
      }
    }

    function Ot(tt) {
      if (tt instanceof ht) return tt.status;
      const rt = !(tt instanceof Dt.f);
      if (rt && !(0, St.d)(tt)) return Nt.b.Other;
      if (!rt && "decode" === tt.stage) return Nt.b.Decode;
      const Bt = rt ? null : tt.cause;
      return Bt instanceof kt.f ? Bt.retryable ? Nt.b.HttpServer : Nt.b.HttpRefused : "onLine" in navigator && !navigator.onLine ? Nt.b.Offline : rt ? Nt.b.Hx : Bt instanceof kt.l ? Nt.b.Stalled : Nt.b.Fetch
    }
    const jt = [Nt.b.HttpRefused, Nt.b.NoUrl, Nt.b.NoImage, Nt.b.Other];

    function Pt(tt, rt, Bt) {
      var kt, St, Nt;
      const gt = new Uint8Array(16),
        Lt = new DataView(gt.buffer);
      return Lt.setUint8(0, tt.kind), Lt.setUint8(1, tt.index), Lt.setUint8(2, rt), Lt.setUint32(4, tt.word, !0), Lt.setUint32(8, null !== (kt = null === Bt || void 0 === Bt ? void 0 : Bt.id) && void 0 !== kt ? kt : 0, !0), Lt.setUint16(12, Math.min(null !== (St = null === Bt || void 0 === Bt ? void 0 : Bt.width) && void 0 !== St ? St : 0, 65535), !0), Lt.setUint16(14, Math.min(null !== (Nt = null === Bt || void 0 === Bt ? void 0 : Bt.height) && void 0 !== Nt ? Nt : 0, 65535), !0), gt
    }
    const ct = 1179937895,
      bt = 1313821514,
      mt = 5130562;

    function yt(tt) {
      var rt;
      const Bt = new DataView(tt.buffer, tt.byteOffset, tt.byteLength);
      if (tt.byteLength < 20 || Bt.getUint32(0, !0) !== ct || Bt.getUint32(16, !0) !== bt) return [];
      let kt, St = 20 + Bt.getUint32(12, !0);
      try {
        kt = JSON.parse((new TextDecoder).decode(tt.subarray(20, St)))
      } catch {
        return []
      }
      for (; St + 8 <= tt.byteLength && Bt.getUint32(St + 4, !0) !== mt;) St += 8 + Bt.getUint32(St, !0);
      const Nt = null !== (rt = kt.images) && void 0 !== rt ? rt : [];
      if (0 === Nt.length || St + 8 > tt.byteLength) return Nt.map((() => null));
      const gt = tt.subarray(St + 8, Math.min(tt.byteLength, St + 8 + Bt.getUint32(St, !0)));
      return Nt.map((tt => {
        var rt, Bt, St;
        const Nt = void 0 === tt.bufferView || null === (rt = kt.bufferViews) || void 0 === rt ? void 0 : rt[tt.bufferView];
        if (!Nt || 0 !== (null !== (Bt = Nt.buffer) && void 0 !== Bt ? Bt : 0) || void 0 === Nt.byteLength) return null;
        const Lt = null !== (St = Nt.byteOffset) && void 0 !== St ? St : 0,
          Yt = Lt + Nt.byteLength;
        return Yt <= gt.byteLength ? gt.slice(Lt, Yt) : null
      }))
    }
  },
  44308: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => dt,
      e: () => Nt,
      f: () => xt,
      h: () => gt
    });
    var kt = Bt(44247),
      St = Bt(42033);
    const Nt = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(tt) {
        this.change((() => {
          this.page = tt
        }))
      }
      setSessionFiles(tt) {
        const rt = void 0 !== this.session && void 0 === tt;
        if (this.change((() => {
            this.session = tt
          })), rt)
          for (const Bt of [...this.pageListeners]) Bt()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(tt) {
        return this.pageListeners.add(tt), () => {
          this.pageListeners.delete(tt)
        }
      }
      setFollower(tt) {
        this.follower = tt, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const tt of [...this.wantedListeners]) tt();
        this.startFollower()
      }
      onWanted(tt) {
        return this.wantedListeners.add(tt), () => {
          this.wantedListeners.delete(tt)
        }
      }
      onChange(tt) {
        return this.listeners.add(tt), () => {
          this.listeners.delete(tt)
        }
      }
      startFollower() {
        const tt = this.follower;
        this.isWanted && null !== tt && (this.follower = null, tt((() => {
          this.follower = tt
        })))
      }
      change(tt) {
        const rt = this.current;
        if (tt(), this.current !== rt)
          for (const Bt of this.listeners) Bt()
      }
    };

    function gt(tt, rt) {
      return {
        ...tt,
        armourAtlasUrl: () => {
          var Bt, kt;
          return null !== (Bt = null === (kt = rt()) || void 0 === kt ? void 0 : kt.armourAtlasUrl()) && void 0 !== Bt ? Bt : tt.armourAtlasUrl()
        },
        lifeformAtlasUrl: Bt => Yt(rt(), (tt => tt.LIFEFORM_ATLAS_PATHS[Bt]), (() => tt.lifeformAtlasUrl(Bt))),
        groupAtlasUrl: Bt => Yt(rt(), (tt => tt.GROUP_ATLAS_PATHS[Bt]), (() => tt.groupAtlasUrl(Bt))),
        particleItemUrl: kt => Dt(rt(), (async () => {
          const tt = await Bt.e(52).then((() => Bt(55473))).catch((() => null));
          return (null === tt || void 0 === tt ? void 0 : tt.particleItemSprite(kt)) || null
        }), (() => tt.particleItemUrl(kt))),
        blockImageUrl: Bt => Dt(rt(), (async () => {
          var tt, rt;
          return null !== (tt = null === (rt = await Lt()) || void 0 === rt ? void 0 : rt.blockImageName(Bt)) && void 0 !== tt ? tt : null
        }), (() => tt.blockImageUrl(Bt)))
      }
    }

    function Lt() {
      return (0, St.l)().catch((() => null))
    }

    function Yt(tt, rt, Bt) {
      return Dt(tt, (async () => {
        var tt;
        const Bt = await Lt(),
          kt = null === Bt ? null : rt(Bt),
          St = null !== (tt = null === kt || void 0 === kt ? void 0 : kt.slice(kt.lastIndexOf("/") + 1)) && void 0 !== tt ? tt : null;
        return "Player_Atlas" === St ? null : St
      }), Bt)
    }
    async function Dt(tt, rt, Bt) {
      if (null !== tt) {
        const Bt = await rt(),
          kt = null === Bt ? null : tt.textureUrl(Bt);
        if (null !== kt) return kt
      }
      return Bt()
    }
    const dt = 0;

    function xt(tt) {
      const rt = [kt.i.ArmourAtlas, kt.i.LifeformAtlas, kt.i.GroupAtlas, kt.i.BlockImage, kt.i.Particle];
      tt.reload(rt, (tt => {
        switch (tt.kind) {
          case kt.i.Particle:
            return tt.index === kt.k.Item;
          case kt.i.LifeformAtlas:
            return tt.word !== dt;
          default:
            return !0
        }
      }))
    }
  },
  44156: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => kt,
      e: () => Lt,
      h: () => St,
      i: () => Nt
    });
    const kt = 1e3;

    function St() {
      Yt((() => {
        window.location.reload()
      }))
    }

    function Nt() {
      return new Promise((() => {}))
    }

    function gt(tt) {
      Yt((() => {
        window.location.replace(tt(window.location.href))
      }))
    }

    function Lt(tt) {
      Promise.resolve().then((() => Bt(122))).then((rt => {
        let {
          currentUrl: Bt
        } = rt;
        gt((() => Bt.mergeSearchParamsInto(tt)))
      }), (() => {
        gt((() => tt))
      }))
    }

    function Yt(tt) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Bt(2320))).then((rt => {
        let {
          prepareForUnloadWithoutConfirmation: Bt
        } = rt;
        try {
          Bt()
        } catch (kt) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", kt), window.onbeforeunload = null
        }
        tt()
      }), (() => {
        window.onbeforeunload = null, tt()
      })) : tt()
    }
  },
  41648: (tt, rt, Bt) => {
    Bt.d(rt, {
      A: () => Pt,
      D: () => ct,
      E: () => wt,
      I: () => Ot,
      c: () => Ft,
      e: () => Zt,
      f: () => yt,
      j: () => jt,
      m: () => Qt,
      o: () => ht,
      s: () => Xt,
      w: () => pt
    });
    var kt = Bt(7323);
    const St = 30,
      Nt = 4,
      gt = 10,
      Lt = 5,
      Yt = 3;
    let Dt = 0,
      dt = [],
      xt = !1,
      nt = !1,
      Ut = null,
      Mt = !1,
      it = Number.NEGATIVE_INFINITY,
      Wt = [],
      ft = [],
      Kt = [];

    function Zt() {
      0 === Dt && (xt = !1, nt = !1, Ut = null, Mt = !1), Dt++;
      let tt = !1;
      return () => {
        tt || (tt = !0, Dt--)
      }
    }

    function Xt() {
      var tt;
      let rt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : St,
        Bt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Dt + dt.length === 0 && (xt = !1);
      const kt = {
        fps: rt,
        costAware: null !== (tt = Bt.costAware) && void 0 !== tt && tt
      };
      return kt.costAware && !dt.some(bt) && (ft = []), dt.push(kt), () => {
        const tt = dt.indexOf(kt);
        tt >= 0 && dt.splice(tt, 1)
      }
    }

    function Qt(tt) {
      tt && !nt && (nt = !0, Ut = performance.now())
    }

    function wt() {
      return Ut
    }

    function ht(tt) {
      Mt = tt
    }

    function Ot() {
      return Mt
    }

    function jt(tt) {
      xt = tt
    }

    function Pt() {
      return Dt > 0
    }

    function ct(tt) {
      if ((0, kt.d)(tt), Dt + dt.length > 0) {
        const rt = mt() ? ft.length < Yt ? 0 : Math.min(...ft) : 0;
        if (xt || tt - it < function(tt, rt) {
            return Math.max(1e3 / tt, gt * rt)
          }(Math.min(Dt > 0 ? St : 1 / 0, ...dt.map((tt => tt.fps))), rt) - Nt) return !1
      }
      return it = tt, !0
    }

    function bt(tt) {
      return tt.costAware
    }

    function mt() {
      return 0 === Dt && dt.length > 0 && dt.every(bt)
    }

    function yt() {
      const tt = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Kt.push(tt), () => (Kt = Kt.filter((rt => rt !== tt)), tt)
    }

    function Ft(tt) {
      return Wt.push(tt), () => {
        Wt = Wt.filter((rt => rt !== tt))
      }
    }

    function pt(tt) {
      mt() && (ft.push(tt), ft.length > Lt && ft.shift());
      for (const kt of Kt) kt.draws++, kt.costMs += tt, kt.maxMs = Math.max(kt.maxMs, tt);
      if (0 === Wt.length) return;
      const rt = Wt;
      Wt = [];
      for (const kt of rt) try {
        kt()
      } catch (Bt) {
        console.warn("[bloxd-previews] an after-draw callback threw", Bt)
      }
    }
  },
  44312: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Nt
    });
    var kt = Bt(44316),
      St = Bt(44308);
    const Nt = new class {
      constructor(tt) {
        this.pack = tt, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, tt.onWanted((() => {
          this.release()
        }))
      }
      setGame(tt) {
        if (void 0 === tt && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const rt = this.inGame();
        if (this.game = tt, this.update(), this.inGame() !== rt)
          for (const Bt of this.gameListeners) Bt()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(tt) {
        return this.gameListeners.add(tt), () => {
          this.gameListeners.delete(tt)
        }
      }
      unwantedLeave(tt) {
        tt && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(tt) {
        null !== tt && tt === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const tt = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, tt && this.setGame(void 0)
      }
      setSettled(tt) {
        this.settle = tt, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, kt.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(St.e)
  },
  44305: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44288: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44291: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44282: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44300: tt => {
    tt.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);