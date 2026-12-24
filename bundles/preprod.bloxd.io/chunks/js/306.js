export const id = 306;
export const ids = [306];
export const modules = {
  44244: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      d: () => Wi
    });
    var ei = Ui(3057),
      Ri = Ui(162);

    function Wi(ii, ui) {
      return null !== ii.gameSource && (0, ei.k)(ui, ii.gameSource)
    }

    function mi(ii, ui) {
      if (null === ii.gameSource || "" === ii.gameSource || null === ui) return !0;
      const Ui = (0, Ri.j)(ui) ? (0, Ri.t)(ui) : null;
      return null !== Ui && Wi(ii, Ui)
    }
  },
  44182: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Ii
    });
    var ei = Ui(442);

    function Ri(ii, ui) {
      const {
        width: Ui,
        height: ei
      } = ii, Ri = 32 - Math.clz32(Math.max(Ui, ei)), mi = Array.from({
        length: Ri
      }, ((ii, ui) => [Math.max(Ui >> ui, 1), Math.max(ei >> ui, 1)])), li = new Uint8Array(mi.reduce(((ii, ui) => {
        let [Ui, ei] = ui;
        return ii + Ui * ei * 4
      }), 0));
      let Gi = ii.pixels,
        Ii = mi[0],
        vi = 0;
      for (const [Si, Pi] of mi.entries()) {
        const ii = li.subarray(vi, vi + Pi[0] * Pi[1] * 4);
        0 !== Si || ui ? Wi(Gi, Ii, ii, Pi, ui) : ii.set(Gi), Gi = ii, Ii = Pi, vi += ii.length
      }
      return {
        width: Ui,
        height: ei,
        texels: li
      }
    }

    function Wi(ii, ui, Ui, ei, Ri) {
      let [Wi, mi] = ui, [li, Gi] = ei;
      const Ii = new Float64Array(7),
        vi = (ui, Ui, ei, Ri) => {
          Ii.fill(0);
          for (let mi = Ui; mi < Ri; mi++)
            for (let Ui = ui; Ui < ei; Ui++) {
              const ui = 4 * (mi * Wi + Ui),
                ei = ii[ui + 3];
              Ii[3] += ei;
              for (let Ui = 0; Ui < 3; Ui++) Ii[Ui] += ii[ui + Ui] * ei, Ii[4 + Ui] += ii[ui + Ui]
            }
        },
        Si = (ii, ui, Ui) => Math.floor(Math.max(ii, 0) * Ui / ui),
        Pi = (ii, ui, Ui) => Math.min(Math.ceil((Math.min(ii, ui - 1) + 1) * Ui / ui), Ui);
      for (let Di = 0, Zi = 0; Di < Gi; Di++) {
        const [ii, ui] = [Si(Di, Gi, mi), Pi(Di, Gi, mi)];
        for (let ei = 0; ei < li; ei++, Zi += 4) {
          const [Xi, Qi] = [Si(ei, li, Wi), Pi(ei, li, Wi)], zi = (Qi - Xi) * (ui - ii);
          vi(Xi, ii, Qi, ui);
          let [Yi, di] = [Ii[3], 0];
          if (Ui[Zi + 3] = Math.round(Yi / zi), 0 === Yi) {
            const [ii, ui, Ui] = Ii.subarray(4);
            Ri && (vi(Si(ei - 2, li, Wi), Si(Di - 2, Gi, mi), Pi(ei + 2, li, Wi), Pi(Di + 2, Gi, mi)), Yi = Ii[3]), 0 === Yi && (Ii.set([ii, ui, Ui], 4), [Yi, di] = [zi, 4])
          }
          for (let ii = 0; ii < 3; ii++) Ui[Zi + ii] = Math.round(Ii[di + ii] / Yi)
        }
      }
    }
    var mi = Ui(44184),
      li = Ui(41984);
    async function Gi(ii) {
      const ui = await (0, mi.l)({
        Helmet: Ui(44216),
        Chestplate: Ui(44223),
        Gauntlets: Ui(44225),
        Leggings: Ui(44228),
        Boots: Ui(44236)
      } [ei.b[ii]]);
      try {
        return (0, li.p)(ui)
      } finally {
        ui.close()
      }
    }
    const Ii = new class {
      constructor() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Gi,
          ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : mi.x,
          Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mi.v;
        this.decode = ii, this.register = ui, this.registerWithLevels = Ui, this.decoded = new Map
      }
      warm() {
        for (let ii = 0; ii < ei.b.length; ii++) this.part(ii).catch((ui => {
          console.warn(`The grayscale armour ${ei.b[ii]} image didn't decode ahead of use`, ui)
        }))
      }
      async load(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const {
          width: Wi,
          height: li,
          pixels: Gi
        } = await this.part(ii), Ii = function(ii, ui) {
          const Ui = new Uint8ClampedArray(ii.length);
          for (let ei = 0; ei < ii.length; ei += 4) Ui[ei] = Math.round(ii[ei] * ui[0] / 255), Ui[ei + 1] = Math.round(ii[ei + 1] * ui[1] / 255), Ui[ei + 2] = Math.round(ii[ei + 2] * ui[2] / 255), Ui[ei + 3] = ii[ei + 3];
          return Ui
        }(Gi, function(ii) {
          return [ii >>> 16 & 255, ii >>> 8 & 255, 255 & ii]
        }(ui)), vi = null === Ui ? null : this.registerWithLevels((() => Ri({
          width: Wi,
          height: li,
          pixels: new Uint8Array(Ii.buffer)
        }, Ui.bleed)));
        if (null !== vi) return vi;
        const Si = `grayscale armour ${ei.b[ii]}`,
          Pi = () => createImageBitmap(new ImageData(Ii, Wi, li), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          });
        let Di;
        try {
          Di = await Pi()
        } catch (Zi) {
          throw new mi.g("decode", Si, {
            cause: Zi
          })
        }
        return {
          id: this.register(Di, new Uint8Array(Ii.buffer), Pi, Si),
          width: Wi,
          height: li
        }
      }
      part(ii) {
        const ui = this.decoded.get(ii);
        if (void 0 !== ui) return ui;
        const Ui = this.decode(ii).catch((ui => {
          throw this.decoded.delete(ii), ui instanceof mi.g ? ui : new mi.g("decode", `grayscale armour ${ei.b[ii]}`, {
            cause: ui
          })
        }));
        return this.decoded.set(ii, Ui), Ui
      }
    }
  },
  44104: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Si
    });
    var ei = Ui(7164),
      Ri = Ui(1019),
      Wi = Ui(45),
      mi = Ui(1017),
      li = Ui(6242),
      Gi = Ui(41756);
    const Ii = "webGpuHiddenKills";

    function vi(ii, ui) {
      const Ui = ii;
      return {
        lastKillAt: "number" === typeof(null === Ui || void 0 === Ui ? void 0 : Ui.lastKillAt) && Number.isFinite(Ui.lastKillAt) && Ui.lastKillAt <= ui ? Ui.lastKillAt : null,
        restoresAt: Array.isArray(null === Ui || void 0 === Ui ? void 0 : Ui.restoresAt) ? Ui.restoresAt.filter((ii => "number" === typeof ii && ii > ui - 864e5 && ii <= ui)) : []
      }
    }
    const Si = new class {
      constructor(ii) {
        this.deps = ii, this.enabled = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(ii, ui) {
        let Ui = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          ei = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.enabled ??= this.deps.on();
        let Ri = null;
        "game" === Ui && (Ri = this.watch(ui, ei), this.gameFrameAt = ui), this.frameAt = ui;
        const Wi = this.mark(ui, Ui),
          {
            Iw: mi
          } = ii;
        return null === mi || void 0 === mi || mi(Wi), Ri
      }
      mark(ii, ui) {
        if (this.heldBack = null, this.frameHidden = !1, !this.enabled || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(ii) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== ui || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const Ui = this.deps.wallNow(),
          ei = this.readLog(Ui);
        return this.restoredCount >= 3 ? this.heldBack = "max" : ei.restoresAt.length >= 3 ? this.heldBack = "day" : null !== ei.lastKillAt && Ui - ei.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(ii) {
        return (null === this.log || Math.abs(ii - this.log.readAt) >= 1e3) && (this.log = {
          log: vi(this.deps.readLog(), ii),
          readAt: ii
        }), this.log.log
      }
      noteKill(ii) {
        const ui = this.deps.wallNow(),
          {
            restoresAt: Ui
          } = vi(this.deps.readLog(), ui),
          ei = {
            lastKillAt: ui,
            restoresAt: ii ? [...Ui, ui] : Ui
          };
        this.log = {
          log: ei,
          readAt: ui
        }, this.deps.writeLog(ei)
      }
      watch(ii, ui) {
        const {
          unshown: Ui
        } = this;
        if (null !== Ui && null === this.due) {
          const ei = this.deps.drewAt();
          null !== ei && ei > Ui.since ? this.unshown = null : ui && !this.deps.pageHidden() && null !== this.gameFrameAt && (Ui.shownMs += Math.min(Math.max(0, ii - this.gameFrameAt), 1e3), Ui.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const ei = this.due;
        return null === ei || null !== this.fellBack ? null : (this.fellBack = ei, this.unshown = null, ei)
      }
      lost(ii, ui) {
        var Ui, Ri;
        this.lossCount++;
        const Wi = !0 === this.enabled && !0 === (null === ii || void 0 === ii || null === (Ui = (Ri = ii).Jw) || void 0 === Ui ? void 0 : Ui.call(Ri));
        var mi;
        (this.frameHidden && this.noteKill(Wi), Wi) ? (this.restoredCount++, this.unshown = {
          since: null !== (mi = this.frameAt) && void 0 !== mi ? mi : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== ui && (0, ei.n)(ui) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return Wi
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var ii;
        return null !== (ii = this.fellBack) && void 0 !== ii ? ii : this.heldBack
      }
    }({
      on: li.d,
      hidden: ii => "hidden" === (0, mi.m)((0, Ri.i)(), ii),
      restoresSkipped: () => (0, Gi.P)(),
      adapterRestoreLost: () => (0, Gi.N)(),
      drewAt: () => (0, Ri.i)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, Ri.e)(),
      wallNow: () => Date.now(),
      readLog: () => Wi.i.getItem(Ii),
      writeLog: ii => {
        Wi.i.setItem(Ii, ii)
      }
    })
  },
  44176: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => vi,
      e: () => si,
      g: () => Qi,
      i: () => zi,
      m: () => di
    });
    var ei = Ui(3395),
      Ri = Ui(4815),
      Wi = Ui(41918),
      mi = Ui(41975),
      li = Ui(41968),
      Gi = Ui(44182),
      Ii = Ui(44184);
    const vi = 396,
      Si = 1,
      Pi = 2,
      Di = 3,
      Zi = 1,
      Xi = 2,
      Qi = {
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
      zi = {
        File: 0,
        Item: 1
      },
      Yi = [15e3, 6e4];

    function di(ii) {
      (0, mi.j)().catch((() => {}));
      let ui = null;
      return {
        glbUrl: ii,
        lifeformAtlasUrl: async ii => (await (0, mi.j)()).lifeformAtlasUrl(ii),
        armourAtlasUrl: async () => (await Ui.e(9).then((() => Ui(39557)))).armourAtlasUrl,
        capeUrl: async ii => (await (0, mi.j)()).capeUrl(ii),
        attachmentImageUrl: async ii => (await (0, mi.j)()).attachmentImageUrl(ii),
        blockImageUrl: async ii => (await (0, mi.j)()).blockImageUrl(ii),
        groupAtlasUrl: async ii => (await (0, mi.j)()).groupAtlasUrl(ii),
        particleTextureUrl: async ii => (await (0, mi.j)()).particleTextureUrl(ii),
        particleItemUrl: async ii => (ui ??= Ui.e(52).then((() => Ui(55592))).catch((ii => {
          throw ui = null, ii
        })), (await ui).particleItemUrl(ii))
      }
    }
    class si {
      constructor(ii, ui) {
        var Ui, ei, Ri, Wi, vi;
        let Si = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ii, this.onFailure = ui, this.loading = new Map, this.late = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.JD = !1;
        const Pi = null !== (Ui = Si.pace) && void 0 !== Ui ? Ui : li.i,
          Di = null !== (ei = Si.load) && void 0 !== ei ? ei : (ii, ui, Ui, ei) => (0, Ii.p)(this, ii, Si.fetchImage, ui, Ui, ei);
        this.load = (ii, ui, Ui, ei) => Pi((() => Di(ii, ui, Ui, ei))), this.release = null !== (Ri = Si.release) && void 0 !== Ri ? Ri : ii => {
          (0, Ii.D)(this, ii)
        }, this.fetchFile = null !== (Wi = Si.fetchFile) && void 0 !== Wi ? Wi : ii => (0, mi.h)(ii), this.greyscaleArmour = null !== (vi = Si.greyscaleArmour) && void 0 !== vi ? vi : Gi.e, this.onLateAnswer = Si.onLateAnswer
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(ii, ui) {
        this.glbWrittenImages.set(ii, Vi(ui))
      }
      glbTaken(ii, ui) {
        const Ui = this.glbWrittenImages.get(ii);
        this.glbWrittenImages.delete(ii), ui && this.setGlbImages(ii, void 0 !== Ui && Ui.length > 0 ? Ui : void 0)
      }
      setGlbImages(ii, ui) {
        var Ui;
        this.glbTakenCount.set(ii, (null !== (Ui = this.glbTakenCount.get(ii)) && void 0 !== Ui ? Ui : 0) + 1), void 0 === ui ? this.glbImages.delete(ii) : this.glbImages.set(ii, ui);
        const ei = new Map;
        for (const Ri of [this.loading, this.late])
          for (const [ui, {
              key: Ui
            }] of Ri) Ui.kind === Qi.Glb && Ui.word === ii && ei.set(ui, Ui);
        for (let Ri = this.ready.length - 1; Ri >= 0; Ri--) {
          const {
            key: ui,
            id: Ui
          } = this.ready[Ri];
          ui.kind === Qi.Glb && ui.word === ii && (this.ready.splice(Ri, 1), null !== Ui && (this.answered.delete(Ui), this.release(Ui)), ei.set(Oi(ui), ui))
        }
        this.loadAgain(ei.values())
      }
      onEvent(ii) {
        if (this.JD) return;
        const ui = new DataView(ii.buffer, ii.byteOffset, ii.byteLength);
        for (let Ui = 0; Ui + 8 <= ii.byteLength; Ui += 8) {
          const ii = ui.getUint8(Ui),
            ei = ui.getUint32(Ui + 4, !0);
          if (ii === Di) {
            this.onReleased(ei);
            continue
          }
          const Ri = ui.getUint8(Ui + 3),
            Wi = 0 === (Ri & Zi) ? void 0 : {
              bleed: 0 !== (Ri & Xi)
            },
            mi = {
              kind: ui.getUint8(Ui + 1),
              index: ui.getUint8(Ui + 2),
              word: ei,
              mips: Wi
            };
          ii === Si ? this.want(mi) : ii === Pi && (this.loading.delete(Oi(mi)), this.endLate(Oi(mi)))
        }
      }
      onReleased(ii) {
        const ui = this.answered.get(ii);
        if (this.answered.delete(ii), this.release(ii), void 0 !== ui) {
          for (const ii of this.answered.values())
            if (Oi(ii) === Oi(ui)) return;
          this.endLate(Oi(ui))
        }
      }
      reload(ii, ui) {
        const Ui = Ui => ii.includes(Ui.kind) && (void 0 === ui || ui(Ui)),
          ei = new Map;
        for (const Ri of this.answered.values()) Ui(Ri) && ei.set(Oi(Ri), Ri);
        for (const Ri of [this.loading, this.late])
          for (const [ii, {
              key: ui
            }] of Ri) Ui(ui) && ei.set(ii, ui);
        this.loadAgain(ei.values())
      }
      loadAgain(ii) {
        for (const ui of ii) this.loading.delete(Oi(ui)), this.want(ui)
      }
      drain(ii) {
        if (null !== ii)
          for (; this.ready.length > 0;) {
            if (!ii(vi, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.JD = !0, this.loading.clear();
        for (const ii of this.late.keys()) this.endLate(ii);
        this.ready.length = 0;
        for (const ii of this.answered.keys()) this.release(ii);
        this.answered.clear()
      }
      want(ii) {
        const ui = Oi(ii);
        if (this.loading.has(ui)) return;
        this.endLate(ui);
        const Ui = {
          key: ii
        };
        this.loading.set(ui, Ui), this.loadKey(ii).then((ei => {
          this.JD || this.loading.get(ui) !== Ui ? this.release(ei.id) : (this.loading.delete(ui), this.answerLoaded(ii, ei))
        }), (ei => {
          if (this.JD || this.loading.get(ui) !== Ui) return;
          this.loading.delete(ui), this.onFailure({
            key: ii,
            error: ei
          });
          const Ri = qi(ei);
          this.ready.push({
            record: ri(ii, Ri, null),
            key: ii,
            id: null
          }), this.tryLater(ii, Ri, 0)
        }))
      }
      answerLoaded(ii, ui) {
        this.answered.set(ui.id, ii), this.ready.push({
          record: ri(ii, Wi.d.Loaded, ui),
          key: ii,
          id: ui.id
        })
      }
      tryLater(ii, ui, Ui) {
        if (Ui >= Yi.length || gi.includes(ui) || ii.kind === Qi.Particle) return;
        const ei = Oi(ii),
          Ri = setTimeout((() => {
            this.loadKey(ii).then((ui => {
              var Ui;
              this.late.get(ei) === Wi ? (this.late.delete(ei), this.answerLoaded(ii, ui), null === (Ui = this.onLateAnswer) || void 0 === Ui || Ui.call(this)) : this.release(ui.id)
            }), (ui => {
              this.late.get(ei) === Wi && (this.late.delete(ei), this.tryLater(ii, qi(ui), Ui + 1))
            }))
          }), Yi[Ui]),
          Wi = {
            key: ii,
            timer: Ri
          };
        this.late.set(ei, Wi)
      }
      endLate(ii) {
        var ui;
        clearTimeout(null === (ui = this.late.get(ii)) || void 0 === ui ? void 0 : ui.timer), this.late.delete(ii)
      }
      async loadKey(ii) {
        var ui, Ui = this;
        const ei = function(ui, ei) {
          var Ri;
          let Wi = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return Ui.load(ui, ei, Wi, null !== (Ri = ii.mips) && void 0 !== Ri ? Ri : null)
        };
        switch (ii.kind) {
          case Qi.Glb:
            return ei(await this.glbImage(ii), "none");
          case Qi.LifeformAtlas:
            return ei(ti(await this.sources.lifeformAtlasUrl(ii.word), ii), "none", !0);
          case Qi.ArmourAtlas:
            return ei(ti(await this.sources.armourAtlasUrl(), ii), "none");
          case Qi.Cape:
            return ei(ti(await this.sources.capeUrl(ii.word), ii), "none");
          case Qi.AttachmentImage:
            return ei(ti(await this.sources.attachmentImageUrl(ii.word), ii), "none");
          case Qi.GroupAtlas:
            return ei(ti(await this.sources.groupAtlasUrl(ii.word), ii), "none");
          case Qi.BlockImage:
            return ei(ti(await this.sources.blockImageUrl(ii.word), ii), "none");
          case Qi.Particle:
            return ei(ti(await (ii.index === zi.Item ? this.sources.particleItemUrl(ii.word) : this.sources.particleTextureUrl(ii.word)), ii), "flipY");
          case Qi.GreyscaleArmour:
            return this.greyscaleArmour.load(ii.index, ii.word, null !== (ui = ii.mips) && void 0 !== ui ? ui : null);
          default:
            throw new Ti(Wi.d.NoUrl, `image kind ${ii.kind}`)
        }
      }
      async glbImage(ii) {
        var ui;
        let Ui = this.glbImages.get(ii.word);
        if (void 0 === Ui) {
          const ui = this.glbTakenCount.get(ii.word),
            ei = ti(await this.sources.glbUrl(ii.word), ii);
          try {
            Ui = Vi(await this.fetchFile(ei))
          } catch (Ri) {
            throw new Ii.g("fetch", ei, {
              cause: Ri
            })
          }
          this.glbTakenCount.get(ii.word) === ui && this.glbImages.set(ii.word, Ui)
        }
        const ei = null === (ui = Ui) || void 0 === ui ? void 0 : ui[ii.index];
        if (!ei) throw new Ti(Wi.d.NoImage, `image ${ii.index} of file ${2147483647&ii.word}`);
        return ei
      }
    }

    function Oi(ii) {
      let {
        kind: ui,
        index: Ui,
        word: ei
      } = ii;
      return `${ui}:${Ui}:${ei}`
    }

    function ti(ii, ui) {
      if (null === ii) throw new Ti(Wi.d.NoUrl, `no URL for image ${Oi(ui)}`);
      return ii
    }
    class Ti extends Error {
      constructor(ii, ui) {
        super(`${ui} is missing`), this.status = ii, this.name = "MissingImageError"
      }
    }

    function qi(ii) {
      if (ii instanceof Ti) return ii.status;
      const ui = !(ii instanceof Ii.g);
      if (ui && !(0, Ri.g)(ii)) return Wi.d.Other;
      if (!ui && "decode" === ii.stage) return Wi.d.Decode;
      const Ui = ui ? null : ii.cause;
      return Ui instanceof ei.f ? Ui.retryable ? Wi.d.HttpServer : Wi.d.HttpRefused : "onLine" in navigator && !navigator.onLine ? Wi.d.Offline : ui ? Wi.d.VS : Ui instanceof ei.k ? Wi.d.Stalled : Wi.d.Fetch
    }
    const gi = [Wi.d.HttpRefused, Wi.d.NoUrl, Wi.d.NoImage, Wi.d.Other];

    function ri(ii, ui, Ui) {
      var ei, Ri, Wi;
      const mi = new Uint8Array(16),
        li = new DataView(mi.buffer);
      return li.setUint8(0, ii.kind), li.setUint8(1, ii.index), li.setUint8(2, ui), li.setUint32(4, ii.word, !0), li.setUint32(8, null !== (ei = null === Ui || void 0 === Ui ? void 0 : Ui.id) && void 0 !== ei ? ei : 0, !0), li.setUint16(12, Math.min(null !== (Ri = null === Ui || void 0 === Ui ? void 0 : Ui.width) && void 0 !== Ri ? Ri : 0, 65535), !0), li.setUint16(14, Math.min(null !== (Wi = null === Ui || void 0 === Ui ? void 0 : Ui.height) && void 0 !== Wi ? Wi : 0, 65535), !0), mi
    }
    const ki = 1179937895,
      ji = 1313821514,
      ni = 5130562;

    function Vi(ii) {
      var ui;
      const Ui = new DataView(ii.buffer, ii.byteOffset, ii.byteLength);
      if (ii.byteLength < 20 || Ui.getUint32(0, !0) !== ki || Ui.getUint32(16, !0) !== ji) return [];
      let ei, Ri = 20 + Ui.getUint32(12, !0);
      try {
        ei = JSON.parse((new TextDecoder).decode(ii.subarray(20, Ri)))
      } catch {
        return []
      }
      for (; Ri + 8 <= ii.byteLength && Ui.getUint32(Ri + 4, !0) !== ni;) Ri += 8 + Ui.getUint32(Ri, !0);
      const Wi = null !== (ui = ei.images) && void 0 !== ui ? ui : [];
      if (0 === Wi.length || Ri + 8 > ii.byteLength) return Wi.map((() => null));
      const mi = ii.subarray(Ri + 8, Math.min(ii.byteLength, Ri + 8 + Ui.getUint32(Ri, !0)));
      return Wi.map((ii => {
        var ui, Ui, Ri;
        const Wi = void 0 === ii.bufferView || null === (ui = ei.bufferViews) || void 0 === ui ? void 0 : ui[ii.bufferView];
        if (!Wi || 0 !== (null !== (Ui = Wi.buffer) && void 0 !== Ui ? Ui : 0) || void 0 === Wi.byteLength) return null;
        const li = null !== (Ri = Wi.byteOffset) && void 0 !== Ri ? Ri : 0,
          Gi = li + Wi.byteLength;
        return Gi <= mi.byteLength ? mi.slice(li, Gi) : null
      }))
    }
  },
  44238: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => vi,
      e: () => Wi,
      h: () => Si,
      k: () => mi
    });
    var ei = Ui(44176),
      Ri = Ui(41975);
    const Wi = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(ii) {
        this.change((() => {
          this.page = ii
        }))
      }
      setSessionFiles(ii) {
        const ui = void 0 !== this.session && void 0 === ii;
        if (this.change((() => {
            this.session = ii
          })), ui)
          for (const Ui of [...this.pageListeners]) Ui()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(ii) {
        return this.pageListeners.add(ii), () => {
          this.pageListeners.delete(ii)
        }
      }
      setFollower(ii) {
        this.follower = ii, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const ii of [...this.wantedListeners]) ii();
        this.startFollower()
      }
      onWanted(ii) {
        return this.wantedListeners.add(ii), () => {
          this.wantedListeners.delete(ii)
        }
      }
      onChange(ii) {
        return this.listeners.add(ii), () => {
          this.listeners.delete(ii)
        }
      }
      startFollower() {
        const ii = this.follower;
        this.isWanted && null !== ii && (this.follower = null, ii((() => {
          this.follower = ii
        })))
      }
      change(ii) {
        const ui = this.current;
        if (ii(), this.current !== ui)
          for (const Ui of this.listeners) Ui()
      }
    };

    function mi(ii, ui) {
      return {
        ...ii,
        armourAtlasUrl: () => {
          var Ui, ei;
          return null !== (Ui = null === (ei = ui()) || void 0 === ei ? void 0 : ei.armourAtlasUrl()) && void 0 !== Ui ? Ui : ii.armourAtlasUrl()
        },
        lifeformAtlasUrl: Ui => Gi(ui(), (ii => ii.LIFEFORM_ATLAS_PATHS[Ui]), (() => ii.lifeformAtlasUrl(Ui))),
        groupAtlasUrl: Ui => Gi(ui(), (ii => ii.GROUP_ATLAS_PATHS[Ui]), (() => ii.groupAtlasUrl(Ui))),
        particleItemUrl: ei => Ii(ui(), (async () => {
          const ii = await Ui.e(52).then((() => Ui(55592))).catch((() => null));
          return (null === ii || void 0 === ii ? void 0 : ii.particleItemSprite(ei)) || null
        }), (() => ii.particleItemUrl(ei))),
        blockImageUrl: Ui => Ii(ui(), (async () => {
          var ii, ui;
          return null !== (ii = null === (ui = await li()) || void 0 === ui ? void 0 : ui.blockImageName(Ui)) && void 0 !== ii ? ii : null
        }), (() => ii.blockImageUrl(Ui)))
      }
    }

    function li() {
      return (0, Ri.j)().catch((() => null))
    }

    function Gi(ii, ui, Ui) {
      return Ii(ii, (async () => {
        var ii;
        const Ui = await li(),
          ei = null === Ui ? null : ui(Ui),
          Ri = null !== (ii = null === ei || void 0 === ei ? void 0 : ei.slice(ei.lastIndexOf("/") + 1)) && void 0 !== ii ? ii : null;
        return "Player_Atlas" === Ri ? null : Ri
      }), Ui)
    }
    async function Ii(ii, ui, Ui) {
      if (null !== ii) {
        const Ui = await ui(),
          ei = null === Ui ? null : ii.textureUrl(Ui);
        if (null !== ei) return ei
      }
      return Ui()
    }
    const vi = 0;

    function Si(ii) {
      const ui = [ei.g.ArmourAtlas, ei.g.LifeformAtlas, ei.g.GroupAtlas, ei.g.BlockImage, ei.g.Particle];
      ii.reload(ui, (ii => {
        switch (ii.kind) {
          case ei.g.Particle:
            return ii.index === ei.i.Item;
          case ei.g.LifeformAtlas:
            return ii.word !== vi;
          default:
            return !0
        }
      }))
    }
  },
  44091: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => ei,
      e: () => li,
      f: () => Ri,
      h: () => Wi
    });
    const ei = 1e3;

    function Ri() {
      Gi((() => {
        window.location.reload()
      }))
    }

    function Wi() {
      return new Promise((() => {}))
    }

    function mi(ii) {
      Gi((() => {
        window.location.replace(ii(window.location.href))
      }))
    }

    function li(ii) {
      Promise.resolve().then((() => Ui(135))).then((ui => {
        let {
          currentUrl: Ui
        } = ui;
        mi((() => Ui.mergeSearchParamsInto(ii)))
      }), (() => {
        mi((() => ii))
      }))
    }

    function Gi(ii) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Ui(2365))).then((ui => {
        let {
          prepareForUnloadWithoutConfirmation: Ui
        } = ui;
        try {
          Ui()
        } catch (ei) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", ei), window.onbeforeunload = null
        }
        ii()
      }), (() => {
        window.onbeforeunload = null, ii()
      })) : ii()
    }
  },
  41589: (ii, ui, Ui) => {
    Ui.d(ui, {
      A: () => ti,
      E: () => qi,
      e: () => Hi,
      g: () => di,
      i: () => Vi,
      m: () => gi,
      n: () => Oi,
      q: () => Ti,
      r: () => si,
      s: () => Ei,
      t: () => ri,
      x: () => ki
    });
    var ei = Ui(7442);
    const Ri = 30,
      Wi = 4,
      mi = 10,
      li = 5,
      Gi = 3;
    let Ii = 0,
      vi = [],
      Si = !1,
      Pi = !1,
      Di = null,
      Zi = !1,
      Xi = Number.NEGATIVE_INFINITY,
      Qi = [],
      zi = [],
      Yi = [];

    function di() {
      0 === Ii && (Si = !1, Pi = !1, Di = null, Zi = !1), Ii++;
      let ii = !1;
      return () => {
        ii || (ii = !0, Ii--)
      }
    }

    function si() {
      var ii;
      let ui = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ri,
        Ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Ii + vi.length === 0 && (Si = !1);
      const ei = {
        fps: ui,
        costAware: null !== (ii = Ui.costAware) && void 0 !== ii && ii
      };
      return ei.costAware && !vi.some(ji) && (zi = []), vi.push(ei), () => {
        const ii = vi.indexOf(ei);
        ii >= 0 && vi.splice(ii, 1)
      }
    }

    function Oi(ii) {
      ii && !Pi && (Pi = !0, Di = performance.now())
    }

    function ti() {
      return Di
    }

    function Ti(ii) {
      Zi = ii
    }

    function qi() {
      return Zi
    }

    function gi(ii) {
      Si = ii
    }

    function ri() {
      return Ii > 0
    }

    function ki(ii) {
      if ((0, ei.b)(ii), Ii + vi.length > 0) {
        const ui = ni() ? zi.length < Gi ? 0 : Math.min(...zi) : 0;
        if (Si || ii - Xi < function(ii, ui) {
            return Math.max(1e3 / ii, mi * ui)
          }(Math.min(Ii > 0 ? Ri : 1 / 0, ...vi.map((ii => ii.fps))), ui) - Wi) return !1
      }
      return Xi = ii, !0
    }

    function ji(ii) {
      return ii.costAware
    }

    function ni() {
      return 0 === Ii && vi.length > 0 && vi.every(ji)
    }

    function Vi() {
      const ii = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Yi.push(ii), () => (Yi = Yi.filter((ui => ui !== ii)), ii)
    }

    function Hi(ii) {
      return Qi.push(ii), () => {
        Qi = Qi.filter((ui => ui !== ii))
      }
    }

    function Ei(ii) {
      ni() && (zi.push(ii), zi.length > li && zi.shift());
      for (const ei of Yi) ei.draws++, ei.costMs += ii, ei.maxMs = Math.max(ei.maxMs, ii);
      if (0 === Qi.length) return;
      const ui = Qi;
      Qi = [];
      for (const ei of ui) try {
        ei()
      } catch (Ui) {
        console.warn("[bloxd-previews] an after-draw callback threw", Ui)
      }
    }
  },
  44240: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => Wi
    });
    var ei = Ui(44244),
      Ri = Ui(44238);
    const Wi = new class {
      constructor(ii) {
        this.pack = ii, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ii.onWanted((() => {
          this.release()
        }))
      }
      setGame(ii) {
        if (void 0 === ii && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const ui = this.inGame();
        if (this.game = ii, this.update(), this.inGame() !== ui)
          for (const Ui of this.gameListeners) Ui()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(ii) {
        return this.gameListeners.add(ii), () => {
          this.gameListeners.delete(ii)
        }
      }
      unwantedLeave(ii) {
        ii && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(ii) {
        null !== ii && ii === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const ii = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, ii && this.setGame(void 0)
      }
      setSettled(ii) {
        this.settle = ii, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, ei.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Ri.e)
  },
  44236: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44223: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44225: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44216: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44228: ii => {
    ii.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);