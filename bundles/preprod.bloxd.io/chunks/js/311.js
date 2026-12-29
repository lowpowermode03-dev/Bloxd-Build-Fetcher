export const id = 311;
export const ids = [311];
export const modules = {
  44761: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => oh
    });
    var xh = Bh(1600),
      Vh = Bh(1204);
    const kh = "canvas gave no texture",
      Oh = 8,
      vh = 5,
      Zh = "canvasTextureLines",
      Rh = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;

    function nh(hh) {
      try {
        var bh;
        const Bh = Number(null !== (bh = sessionStorage.getItem(Zh)) && void 0 !== bh ? bh : 0);
        return Bh < ("preview" === hh ? vh : Oh) && (sessionStorage.setItem(Zh, String(Bh + 1)), !0)
      } catch {
        return !1
      }
    }

    function oh(hh) {
      var bh;
      let Bh = null === hh || void 0 === hh || null === (bh = hh.o5) || void 0 === bh ? void 0 : bh.call(hh);
      for (; void 0 !== Bh;) {
        var Oh, vh;
        const [, bh, Zh, oh, Wh, Th] = null !== (Oh = Rh.exec(Bh)) && void 0 !== Oh ? Oh : [];
        void 0 !== bh && nh(bh) && (0, xh.logClientLineFromEveryPage)(kh, {
          ...(0, Vh.d)(),
          canvas: bh,
          what: Zh,
          why: oh,
          frames: Wh,
          ms: Th
        }), Bh = null === hh || void 0 === hh || null === (vh = hh.o5) || void 0 === vh ? void 0 : vh.call(hh)
      }
    }
  },
  44750: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Oh,
      h: () => kh
    });
    var xh = Bh(3065),
      Vh = Bh(128);

    function kh(hh, bh) {
      return null !== hh.gameSource && (0, xh.l)(bh, hh.gameSource)
    }

    function Oh(hh, bh) {
      if (null === hh.gameSource || "" === hh.gameSource || null === bh) return !0;
      const Bh = (0, Vh.i)(bh) ? (0, Vh.s)(bh) : null;
      return null !== Bh && kh(hh, Bh)
    }
  },
  44679: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Rh
    });
    var xh = Bh(402);

    function Vh(hh, bh) {
      const {
        width: Bh,
        height: xh
      } = hh, Vh = 32 - Math.clz32(Math.max(Bh, xh)), Oh = Array.from({
        length: Vh
      }, ((hh, bh) => [Math.max(Bh >> bh, 1), Math.max(xh >> bh, 1)])), vh = new Uint8Array(Oh.reduce(((hh, bh) => {
        let [Bh, xh] = bh;
        return hh + Bh * xh * 4
      }), 0));
      let Zh = hh.pixels,
        Rh = Oh[0],
        nh = 0;
      for (const [oh, Wh] of Oh.entries()) {
        const hh = vh.subarray(nh, nh + Wh[0] * Wh[1] * 4);
        0 !== oh || bh ? kh(Zh, Rh, hh, Wh, bh) : hh.set(Zh), Zh = hh, Rh = Wh, nh += hh.length
      }
      return {
        width: Bh,
        height: xh,
        texels: vh
      }
    }

    function kh(hh, bh, Bh, xh, Vh) {
      let [kh, Oh] = bh, [vh, Zh] = xh;
      const Rh = new Float64Array(7),
        nh = (bh, Bh, xh, Vh) => {
          Rh.fill(0);
          for (let Oh = Bh; Oh < Vh; Oh++)
            for (let Bh = bh; Bh < xh; Bh++) {
              const bh = 4 * (Oh * kh + Bh),
                xh = hh[bh + 3];
              Rh[3] += xh;
              for (let Bh = 0; Bh < 3; Bh++) Rh[Bh] += hh[bh + Bh] * xh, Rh[4 + Bh] += hh[bh + Bh]
            }
        },
        oh = (hh, bh, Bh) => Math.floor(Math.max(hh, 0) * Bh / bh),
        Wh = (hh, bh, Bh) => Math.min(Math.ceil((Math.min(hh, bh - 1) + 1) * Bh / bh), Bh);
      for (let Th = 0, Hh = 0; Th < Zh; Th++) {
        const [hh, bh] = [oh(Th, Zh, Oh), Wh(Th, Zh, Oh)];
        for (let xh = 0; xh < vh; xh++, Hh += 4) {
          const [th, fh] = [oh(xh, vh, kh), Wh(xh, vh, kh)], Xh = (fh - th) * (bh - hh);
          nh(th, hh, fh, bh);
          let [Kh, mh] = [Rh[3], 0];
          if (Bh[Hh + 3] = Math.round(Kh / Xh), 0 === Kh) {
            const [hh, bh, Bh] = Rh.subarray(4);
            Vh && (nh(oh(xh - 2, vh, kh), oh(Th - 2, Zh, Oh), Wh(xh + 2, vh, kh), Wh(Th + 2, Zh, Oh)), Kh = Rh[3]), 0 === Kh && (Rh.set([hh, bh, Bh], 4), [Kh, mh] = [Xh, 4])
          }
          for (let hh = 0; hh < 3; hh++) Bh[Hh + hh] = Math.round(Rh[mh + hh] / Kh)
        }
      }
    }
    var Oh = Bh(44682),
      vh = Bh(42454);
    async function Zh(hh) {
      const bh = await (0, Oh.l)({
        Helmet: Bh(44719),
        Chestplate: Bh(44727),
        Gauntlets: Bh(44729),
        Leggings: Bh(44731),
        Boots: Bh(44733)
      } [xh.d[hh]]);
      try {
        return (0, vh.u)(bh)
      } finally {
        bh.close()
      }
    }
    const Rh = new class {
      constructor() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Zh,
          bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Oh.v,
          Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Oh.s;
        this.decode = hh, this.register = bh, this.registerWithLevels = Bh, this.decoded = new Map
      }
      warm() {
        for (let hh = 0; hh < xh.d.length; hh++) this.part(hh).catch((bh => {
          console.warn(`The grayscale armour ${xh.d[hh]} image didn't decode ahead of use`, bh)
        }))
      }
      async load(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const {
          width: kh,
          height: vh,
          pixels: Zh
        } = await this.part(hh), Rh = function(hh, bh) {
          const Bh = new Uint8ClampedArray(hh.length);
          for (let xh = 0; xh < hh.length; xh += 4) Bh[xh] = Math.round(hh[xh] * bh[0] / 255), Bh[xh + 1] = Math.round(hh[xh + 1] * bh[1] / 255), Bh[xh + 2] = Math.round(hh[xh + 2] * bh[2] / 255), Bh[xh + 3] = hh[xh + 3];
          return Bh
        }(Zh, function(hh) {
          return [hh >>> 16 & 255, hh >>> 8 & 255, 255 & hh]
        }(bh)), nh = null === Bh ? null : this.registerWithLevels((() => Vh({
          width: kh,
          height: vh,
          pixels: new Uint8Array(Rh.buffer)
        }, Bh.bleed)));
        if (null !== nh) return nh;
        const oh = `grayscale armour ${xh.d[hh]}`,
          Wh = () => createImageBitmap(new ImageData(Rh, kh, vh), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          });
        let Th;
        try {
          Th = await Wh()
        } catch (Hh) {
          throw new Oh.e("decode", oh, {
            cause: Hh
          })
        }
        return {
          id: this.register(Th, new Uint8Array(Rh.buffer), Wh, oh),
          width: kh,
          height: vh
        }
      }
      part(hh) {
        const bh = this.decoded.get(hh);
        if (void 0 !== bh) return bh;
        const Bh = this.decode(hh).catch((bh => {
          throw this.decoded.delete(hh), bh instanceof Oh.e ? bh : new Oh.e("decode", `grayscale armour ${xh.d[hh]}`, {
            cause: bh
          })
        }));
        return this.decoded.set(hh, Bh), Bh
      }
    }
  },
  44593: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => oh
    });
    var xh = Bh(7361),
      Vh = Bh(981),
      kh = Bh(34),
      Oh = Bh(979),
      vh = Bh(6381),
      Zh = Bh(42200);
    const Rh = "webGpuHiddenKills";

    function nh(hh, bh) {
      const Bh = hh;
      return {
        lastKillAt: "number" === typeof(null === Bh || void 0 === Bh ? void 0 : Bh.lastKillAt) && Number.isFinite(Bh.lastKillAt) && Bh.lastKillAt <= bh ? Bh.lastKillAt : null,
        restoresAt: Array.isArray(null === Bh || void 0 === Bh ? void 0 : Bh.restoresAt) ? Bh.restoresAt.filter((hh => "number" === typeof hh && hh > bh - 864e5 && hh <= bh)) : []
      }
    }
    const oh = new class {
      constructor(hh) {
        this.deps = hh, this.enabled = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(hh, bh) {
        let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          xh = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.enabled ??= this.deps.on();
        let Vh = null;
        "game" === Bh && (Vh = this.watch(bh, xh), this.gameFrameAt = bh), this.frameAt = bh;
        const kh = this.mark(bh, Bh),
          {
            N7: Oh
          } = hh;
        return null === Oh || void 0 === Oh || Oh(kh), Vh
      }
      mark(hh, bh) {
        if (this.heldBack = null, this.frameHidden = !1, !this.enabled || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(hh) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== bh || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const Bh = this.deps.wallNow(),
          xh = this.readLog(Bh);
        return this.restoredCount >= 3 ? this.heldBack = "max" : xh.restoresAt.length >= 3 ? this.heldBack = "day" : null !== xh.lastKillAt && Bh - xh.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(hh) {
        return (null === this.log || Math.abs(hh - this.log.readAt) >= 1e3) && (this.log = {
          log: nh(this.deps.readLog(), hh),
          readAt: hh
        }), this.log.log
      }
      noteKill(hh) {
        const bh = this.deps.wallNow(),
          {
            restoresAt: Bh
          } = nh(this.deps.readLog(), bh),
          xh = {
            lastKillAt: bh,
            restoresAt: hh ? [...Bh, bh] : Bh
          };
        this.log = {
          log: xh,
          readAt: bh
        }, this.deps.writeLog(xh)
      }
      watch(hh, bh) {
        const {
          unshown: Bh
        } = this;
        if (null !== Bh && null === this.due) {
          const xh = this.deps.drewAt();
          null !== xh && xh > Bh.since ? this.unshown = null : bh && !this.deps.pageHidden() && null !== this.gameFrameAt && (Bh.shownMs += Math.min(Math.max(0, hh - this.gameFrameAt), 1e3), Bh.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const xh = this.due;
        return null === xh || null !== this.fellBack ? null : (this.fellBack = xh, this.unshown = null, xh)
      }
      lost(hh, bh) {
        var Bh, Vh;
        this.lossCount++;
        const kh = !0 === this.enabled && !0 === (null === hh || void 0 === hh || null === (Bh = (Vh = hh).I3) || void 0 === Bh ? void 0 : Bh.call(Vh));
        var Oh;
        (this.frameHidden && this.noteKill(kh), kh) ? (this.restoredCount++, this.unshown = {
          since: null !== (Oh = this.frameAt) && void 0 !== Oh ? Oh : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== bh && (0, xh.t)(bh) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return kh
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var hh;
        return null !== (hh = this.fellBack) && void 0 !== hh ? hh : this.heldBack
      }
    }({
      on: vh.h,
      hidden: hh => "hidden" === (0, Oh.n)((0, Vh.e)(), hh),
      restoresSkipped: () => (0, Zh.Y)(),
      adapterRestoreLost: () => (0, Zh.V)(),
      drewAt: () => (0, Vh.e)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, Vh.d)(),
      wallNow: () => Date.now(),
      readLog: () => kh.e.getItem(Rh),
      writeLog: hh => {
        kh.e.setItem(Rh, hh)
      }
    })
  },
  44672: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => nh,
      f: () => wh,
      j: () => fh,
      m: () => Xh,
      n: () => mh
    });
    var xh = Bh(4039),
      Vh = Bh(1787),
      kh = Bh(42394),
      Oh = Bh(42446),
      vh = Bh(42437),
      Zh = Bh(44679),
      Rh = Bh(44682);
    const nh = 396,
      oh = 1,
      Wh = 2,
      Th = 3,
      Hh = 1,
      th = 2,
      fh = {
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
      Xh = {
        File: 0,
        Item: 1
      },
      Kh = [15e3, 6e4];

    function mh(hh) {
      (0, Oh.o)().catch((() => {}));
      let bh = null;
      return {
        glbUrl: hh,
        lifeformAtlasUrl: async hh => (await (0, Oh.o)()).lifeformAtlasUrl(hh),
        armourAtlasUrl: async () => (await Bh.e(9).then((() => Bh(40021)))).armourAtlasUrl,
        capeUrl: async hh => (await (0, Oh.o)()).capeUrl(hh),
        attachmentImageUrl: async hh => (await (0, Oh.o)()).attachmentImageUrl(hh),
        blockImageUrl: async hh => (await (0, Oh.o)()).blockImageUrl(hh),
        groupAtlasUrl: async hh => (await (0, Oh.o)()).groupAtlasUrl(hh),
        particleTextureUrl: async hh => (await (0, Oh.o)()).particleTextureUrl(hh),
        particleItemUrl: async hh => (bh ??= Bh.e(53).then((() => Bh(56124))).catch((hh => {
          throw bh = null, hh
        })), (await bh).particleItemUrl(hh))
      }
    }
    class wh {
      constructor(hh, bh) {
        var Bh, xh, Vh, kh, nh;
        let oh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = hh, this.onFailure = bh, this.loading = new Map, this.late = new Map, this.failed = new Set, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.UH = !1;
        const Wh = null !== (Bh = oh.pace) && void 0 !== Bh ? Bh : vh.e,
          Th = null !== (xh = oh.load) && void 0 !== xh ? xh : (hh, bh, Bh, xh) => (0, Rh.m)(this, hh, oh.fetchImage, bh, Bh, xh);
        this.load = (hh, bh, Bh, xh) => Wh((() => Th(hh, bh, Bh, xh))), this.release = null !== (Vh = oh.release) && void 0 !== Vh ? Vh : hh => {
          (0, Rh.B)(this, hh)
        }, this.fetchFile = null !== (kh = oh.fetchFile) && void 0 !== kh ? kh : hh => (0, Oh.h)(hh), this.greyscaleArmour = null !== (nh = oh.greyscaleArmour) && void 0 !== nh ? nh : Zh.d, this.onLateAnswer = oh.onLateAnswer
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
      glbWritten(hh, bh) {
        this.glbWrittenImages.set(hh, Sh(bh))
      }
      glbTaken(hh, bh) {
        const Bh = this.glbWrittenImages.get(hh);
        this.glbWrittenImages.delete(hh), bh && this.setGlbImages(hh, void 0 !== Bh && Bh.length > 0 ? Bh : void 0)
      }
      setGlbImages(hh, bh) {
        var Bh;
        this.glbTakenCount.set(hh, (null !== (Bh = this.glbTakenCount.get(hh)) && void 0 !== Bh ? Bh : 0) + 1), void 0 === bh ? this.glbImages.delete(hh) : this.glbImages.set(hh, bh);
        const xh = new Map;
        for (const Vh of [this.loading, this.late])
          for (const [bh, {
              key: Bh
            }] of Vh) Bh.kind === fh.Glb && Bh.word === hh && xh.set(bh, Bh);
        for (let Vh = this.ready.length - 1; Vh >= 0; Vh--) {
          const {
            key: bh,
            id: Bh
          } = this.ready[Vh];
          bh.kind === fh.Glb && bh.word === hh && (this.ready.splice(Vh, 1), null !== Bh && (this.answered.delete(Bh), this.release(Bh)), xh.set(lh(bh), bh))
        }
        this.loadAgain(xh.values())
      }
      onEvent(hh) {
        if (this.UH) return;
        const bh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength);
        for (let Bh = 0; Bh + 8 <= hh.byteLength; Bh += 8) {
          const hh = bh.getUint8(Bh),
            xh = bh.getUint32(Bh + 4, !0);
          if (hh === Th) {
            this.onReleased(xh);
            continue
          }
          const Vh = bh.getUint8(Bh + 3),
            kh = 0 === (Vh & Hh) ? void 0 : {
              bleed: 0 !== (Vh & th)
            },
            Oh = {
              kind: bh.getUint8(Bh + 1),
              index: bh.getUint8(Bh + 2),
              word: xh,
              mips: kh
            };
          hh === oh ? this.want(Oh) : hh === Wh && (this.loading.delete(lh(Oh)), this.forgetFailure(lh(Oh)))
        }
      }
      onReleased(hh) {
        const bh = this.answered.get(hh);
        if (this.answered.delete(hh), this.release(hh), void 0 !== bh) {
          for (const hh of this.answered.values())
            if (lh(hh) === lh(bh)) return;
          this.forgetFailure(lh(bh))
        }
      }
      reload(hh, bh) {
        const Bh = Bh => hh.includes(Bh.kind) && (void 0 === bh || bh(Bh)),
          xh = new Map;
        for (const Vh of this.answered.values()) Bh(Vh) && xh.set(lh(Vh), Vh);
        for (const Vh of [this.loading, this.late])
          for (const [hh, {
              key: bh
            }] of Vh) Bh(bh) && xh.set(hh, bh);
        this.loadAgain(xh.values())
      }
      loadAgain(hh) {
        for (const bh of hh) this.loading.delete(lh(bh)), this.want(bh)
      }
      drain(hh) {
        if (null !== hh)
          for (; this.ready.length > 0;) {
            if (!hh(nh, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.UH = !0, this.loading.clear();
        for (const hh of this.late.keys()) this.forgetFailure(hh);
        this.failed.clear(), this.ready.length = 0;
        for (const hh of this.answered.keys()) this.release(hh);
        this.answered.clear()
      }
      want(hh) {
        const bh = lh(hh);
        if (this.loading.has(bh)) return;
        this.forgetFailure(bh);
        const Bh = {
          key: hh
        };
        this.loading.set(bh, Bh), this.loadKey(hh).then((xh => {
          this.UH || this.loading.get(bh) !== Bh ? this.release(xh.id) : (this.loading.delete(bh), this.answerLoaded(hh, xh))
        }), (xh => {
          if (this.UH || this.loading.get(bh) !== Bh) return;
          this.loading.delete(bh), this.onFailure({
            key: hh,
            error: xh
          });
          const Vh = Yh(xh);
          this.ready.push({
            record: ph(hh, Vh, null),
            key: hh,
            id: null
          }), hh.kind !== fh.Particle && this.failed.add(bh), this.tryLater(hh, Vh, 0)
        }))
      }
      answerLoaded(hh, bh) {
        this.failed.delete(lh(hh)), this.answered.set(bh.id, hh), this.ready.push({
          record: ph(hh, kh.e.Loaded, bh),
          key: hh,
          id: bh.id
        })
      }
      tryLater(hh, bh, Bh) {
        const xh = lh(hh);
        if (Lh.includes(bh) && this.failed.delete(xh), Bh >= Kh.length || Qh.includes(bh) || hh.kind === fh.Particle) return;
        const Vh = setTimeout((() => {
            this.loadKey(hh).then((bh => {
              var Bh;
              this.late.get(xh) === kh ? (this.late.delete(xh), this.answerLoaded(hh, bh), null === (Bh = this.onLateAnswer) || void 0 === Bh || Bh.call(this)) : this.release(bh.id)
            }), (bh => {
              this.late.get(xh) === kh && (this.late.delete(xh), this.tryLater(hh, Yh(bh), Bh + 1))
            }))
          }), Kh[Bh]),
          kh = {
            key: hh,
            timer: Vh
          };
        this.late.set(xh, kh)
      }
      forgetFailure(hh) {
        var bh;
        this.failed.delete(hh), clearTimeout(null === (bh = this.late.get(hh)) || void 0 === bh ? void 0 : bh.timer), this.late.delete(hh)
      }
      async loadKey(hh) {
        var bh, Bh = this;
        const xh = function(bh, xh) {
          var Vh;
          let kh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return Bh.load(bh, xh, kh, null !== (Vh = hh.mips) && void 0 !== Vh ? Vh : null)
        };
        switch (hh.kind) {
          case fh.Glb:
            return xh(await this.glbImage(hh), "none");
          case fh.LifeformAtlas:
            return xh(Ch(await this.sources.lifeformAtlasUrl(hh.word), hh), "none", !0);
          case fh.ArmourAtlas:
            return xh(Ch(await this.sources.armourAtlasUrl(), hh), "none");
          case fh.Cape:
            return xh(Ch(await this.sources.capeUrl(hh.word), hh), "none");
          case fh.AttachmentImage:
            return xh(Ch(await this.sources.attachmentImageUrl(hh.word), hh), "none");
          case fh.GroupAtlas:
            return xh(Ch(await this.sources.groupAtlasUrl(hh.word), hh), "none");
          case fh.BlockImage:
            return xh(Ch(await this.sources.blockImageUrl(hh.word), hh), "none");
          case fh.Particle:
            return xh(Ch(await (hh.index === Xh.Item ? this.sources.particleItemUrl(hh.word) : this.sources.particleTextureUrl(hh.word)), hh), "flipY");
          case fh.GreyscaleArmour:
            return this.greyscaleArmour.load(hh.index, hh.word, null !== (bh = hh.mips) && void 0 !== bh ? bh : null);
          default:
            throw new ih(kh.e.NoUrl, `image kind ${hh.kind}`)
        }
      }
      async glbImage(hh) {
        var bh;
        let Bh = this.glbImages.get(hh.word);
        if (void 0 === Bh) {
          const bh = this.glbTakenCount.get(hh.word),
            xh = Ch(await this.sources.glbUrl(hh.word), hh);
          try {
            Bh = Sh(await this.fetchFile(xh))
          } catch (Vh) {
            throw new Rh.e("fetch", xh, {
              cause: Vh
            })
          }
          this.glbTakenCount.get(hh.word) === bh && this.glbImages.set(hh.word, Bh)
        }
        const xh = null === (bh = Bh) || void 0 === bh ? void 0 : bh[hh.index];
        if (!xh) throw new ih(kh.e.NoImage, `image ${hh.index} of file ${2147483647&hh.word}`);
        return xh
      }
    }

    function lh(hh) {
      let {
        kind: bh,
        index: Bh,
        word: xh
      } = hh;
      return `${bh}:${Bh}:${xh}`
    }

    function Ch(hh, bh) {
      if (null === hh) throw new ih(kh.e.NoUrl, `no URL for image ${lh(bh)}`);
      return hh
    }
    class ih extends Error {
      constructor(hh, bh) {
        super(`${bh} is missing`), this.status = hh, this.name = "MissingImageError"
      }
    }

    function Yh(hh) {
      if (hh instanceof ih) return hh.status;
      const bh = !(hh instanceof Rh.e);
      if (bh && !(0, Vh.d)(hh)) return kh.e.Other;
      if (!bh && "decode" === hh.stage) return kh.e.Decode;
      const Bh = bh ? null : hh.cause;
      return Bh instanceof xh.d ? Bh.retryable ? kh.e.HttpServer : kh.e.HttpRefused : "onLine" in navigator && !navigator.onLine ? kh.e.Offline : bh ? kh.e.XW : Bh instanceof xh.i ? kh.e.Stalled : kh.e.Fetch
    }
    const Qh = [kh.e.HttpRefused, kh.e.NoUrl, kh.e.NoImage, kh.e.Other],
      Lh = [kh.e.NoUrl, kh.e.NoImage];

    function ph(hh, bh, Bh) {
      var xh, Vh, kh;
      const Oh = new Uint8Array(16),
        vh = new DataView(Oh.buffer);
      return vh.setUint8(0, hh.kind), vh.setUint8(1, hh.index), vh.setUint8(2, bh), vh.setUint32(4, hh.word, !0), vh.setUint32(8, null !== (xh = null === Bh || void 0 === Bh ? void 0 : Bh.id) && void 0 !== xh ? xh : 0, !0), vh.setUint16(12, Math.min(null !== (Vh = null === Bh || void 0 === Bh ? void 0 : Bh.width) && void 0 !== Vh ? Vh : 0, 65535), !0), vh.setUint16(14, Math.min(null !== (kh = null === Bh || void 0 === Bh ? void 0 : Bh.height) && void 0 !== kh ? kh : 0, 65535), !0), Oh
    }
    const dh = 1179937895,
      Ih = 1313821514,
      Jh = 5130562;

    function Sh(hh) {
      var bh;
      const Bh = new DataView(hh.buffer, hh.byteOffset, hh.byteLength);
      if (hh.byteLength < 20 || Bh.getUint32(0, !0) !== dh || Bh.getUint32(16, !0) !== Ih) return [];
      let xh, Vh = 20 + Bh.getUint32(12, !0);
      try {
        xh = JSON.parse((new TextDecoder).decode(hh.subarray(20, Vh)))
      } catch {
        return []
      }
      for (; Vh + 8 <= hh.byteLength && Bh.getUint32(Vh + 4, !0) !== Jh;) Vh += 8 + Bh.getUint32(Vh, !0);
      const kh = null !== (bh = xh.images) && void 0 !== bh ? bh : [];
      if (0 === kh.length || Vh + 8 > hh.byteLength) return kh.map((() => null));
      const Oh = hh.subarray(Vh + 8, Math.min(hh.byteLength, Vh + 8 + Bh.getUint32(Vh, !0)));
      return kh.map((hh => {
        var bh, Bh, Vh;
        const kh = void 0 === hh.bufferView || null === (bh = xh.bufferViews) || void 0 === bh ? void 0 : bh[hh.bufferView];
        if (!kh || 0 !== (null !== (Bh = kh.buffer) && void 0 !== Bh ? Bh : 0) || void 0 === kh.byteLength) return null;
        const vh = null !== (Vh = kh.byteOffset) && void 0 !== Vh ? Vh : 0,
          Zh = vh + kh.byteLength;
        return Zh <= Oh.byteLength ? Oh.slice(vh, Zh) : null
      }))
    }
  },
  44597: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh
    });
    var xh = Bh(1238),
      Vh = Bh(981),
      kh = Bh(979),
      Oh = Bh(42500);
    const vh = new class {
      constructor(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.report = hh, this.now = bh, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
      }
      setGameInView(hh) {
        this.gameInView = hh
      }
      watch(hh, bh) {
        this.watched.has(hh) || (this.watched.add(hh), hh.addEventListener("webglcontextlost", (() => {
          this.watched.has(hh) && this.lost(bh())
        })), hh.addEventListener("webglcontextrestored", (() => {
          this.watched.has(hh) && this.restored()
        })))
      }
      drop(hh) {
        this.watched.delete(hh)
      }
      lost(hh, bh, Bh) {
        var vh;
        if (this.gameInView()) return void(this.pending = null);
        const Zh = hh === Oh.e.webgpu;
        if (Zh && (null === (vh = this.pending) || void 0 === vh ? void 0 : vh.backend) === hh && void 0 === bh) return;
        const Rh = (0, xh.l)() ? "loading" : "home";
        this.pending = {
          atMs: this.now(),
          place: Rh,
          backend: hh
        }, this.report({
          what: "lost",
          place: Rh,
          backend: hh,
          page: (0, kh.n)(Zh ? (0, Vh.e)() : null),
          browserMessage: bh,
          reason: Bh
        })
      }
      drew() {
        null !== this.pending && this.pending.backend === Oh.e.webgpu && this.restored()
      }
      restored() {
        const {
          pending: hh
        } = this;
        null !== hh && (this.pending = null, this.report({
          what: "restored",
          place: hh.place,
          backend: hh.backend,
          afterMs: this.now() - hh.atMs
        }))
      }
    }((hh => {
      Promise.resolve().then((() => Bh(42302))).then((bh => {
        let {
          sendOffGameLoss: Bh
        } = bh;
        Bh(hh)
      }), (hh => {
        console.warn("A graphics loss outside a game couldn't be counted", hh)
      }))
    }))
  },
  44737: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => nh,
      i: () => kh,
      m: () => oh,
      n: () => Oh
    });
    var xh = Bh(44672),
      Vh = Bh(42446);
    const kh = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(hh) {
        this.change((() => {
          this.page = hh
        }))
      }
      setSessionFiles(hh) {
        const bh = void 0 !== this.session && void 0 === hh;
        if (this.change((() => {
            this.session = hh
          })), bh)
          for (const Bh of [...this.pageListeners]) Bh()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(hh) {
        return this.pageListeners.add(hh), () => {
          this.pageListeners.delete(hh)
        }
      }
      setFollower(hh) {
        this.follower = hh, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const hh of [...this.wantedListeners]) hh();
        this.startFollower()
      }
      onWanted(hh) {
        return this.wantedListeners.add(hh), () => {
          this.wantedListeners.delete(hh)
        }
      }
      onChange(hh) {
        return this.listeners.add(hh), () => {
          this.listeners.delete(hh)
        }
      }
      startFollower() {
        const hh = this.follower;
        this.isWanted && null !== hh && (this.follower = null, hh((() => {
          this.follower = hh
        })))
      }
      change(hh) {
        const bh = this.current;
        if (hh(), this.current !== bh)
          for (const Bh of this.listeners) Bh()
      }
    };

    function Oh(hh, bh) {
      return {
        ...hh,
        armourAtlasUrl: () => {
          var Bh, xh;
          return null !== (Bh = null === (xh = bh()) || void 0 === xh ? void 0 : xh.armourAtlasUrl()) && void 0 !== Bh ? Bh : hh.armourAtlasUrl()
        },
        lifeformAtlasUrl: Bh => Zh(bh(), (hh => hh.LIFEFORM_ATLAS_PATHS[Bh]), (() => hh.lifeformAtlasUrl(Bh))),
        groupAtlasUrl: Bh => Zh(bh(), (hh => hh.GROUP_ATLAS_PATHS[Bh]), (() => hh.groupAtlasUrl(Bh))),
        particleItemUrl: xh => Rh(bh(), (async () => {
          const hh = await Bh.e(53).then((() => Bh(56124))).catch((() => null));
          return (null === hh || void 0 === hh ? void 0 : hh.particleItemSprite(xh)) || null
        }), (() => hh.particleItemUrl(xh))),
        blockImageUrl: Bh => Rh(bh(), (async () => {
          var hh, bh;
          return null !== (hh = null === (bh = await vh()) || void 0 === bh ? void 0 : bh.blockImageName(Bh)) && void 0 !== hh ? hh : null
        }), (() => hh.blockImageUrl(Bh)))
      }
    }

    function vh() {
      return (0, Vh.o)().catch((() => null))
    }

    function Zh(hh, bh, Bh) {
      return Rh(hh, (async () => {
        var hh;
        const Bh = await vh(),
          xh = null === Bh ? null : bh(Bh),
          Vh = null !== (hh = null === xh || void 0 === xh ? void 0 : xh.slice(xh.lastIndexOf("/") + 1)) && void 0 !== hh ? hh : null;
        return "Player_Atlas" === Vh ? null : Vh
      }), Bh)
    }
    async function Rh(hh, bh, Bh) {
      if (null !== hh) {
        const Bh = await bh(),
          xh = null === Bh ? null : hh.textureUrl(Bh);
        if (null !== xh) return xh
      }
      return Bh()
    }
    const nh = 0;

    function oh(hh) {
      const bh = [xh.j.ArmourAtlas, xh.j.LifeformAtlas, xh.j.GroupAtlas, xh.j.BlockImage, xh.j.Particle];
      hh.reload(bh, (hh => {
        switch (hh.kind) {
          case xh.j.Particle:
            return hh.index === xh.m.Item;
          case xh.j.LifeformAtlas:
            return hh.word !== nh;
          default:
            return !0
        }
      }))
    }
  },
  44574: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => xh,
      c: () => vh,
      f: () => Vh,
      g: () => kh
    });
    const xh = 1e3;

    function Vh() {
      Zh((() => {
        window.location.reload()
      }))
    }

    function kh() {
      return new Promise((() => {}))
    }

    function Oh(hh) {
      Zh((() => {
        window.location.replace(hh(window.location.href))
      }))
    }

    function vh(hh) {
      Promise.resolve().then((() => Bh(93))).then((bh => {
        let {
          currentUrl: Bh
        } = bh;
        Oh((() => Bh.mergeSearchParamsInto(hh)))
      }), (() => {
        Oh((() => hh))
      }))
    }

    function Zh(hh) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Bh(2374))).then((bh => {
        let {
          prepareForUnloadWithoutConfirmation: Bh
        } = bh;
        try {
          Bh()
        } catch (xh) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", xh), window.onbeforeunload = null
        }
        hh()
      }), (() => {
        window.onbeforeunload = null, hh()
      })) : hh()
    }
  },
  42027: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => ph,
      B: () => Ch,
      F: () => Yh,
      c: () => Sh,
      g: () => mh,
      j: () => Jh,
      l: () => Qh,
      n: () => lh,
      q: () => ih,
      s: () => wh,
      t: () => ah,
      w: () => Lh
    });
    var xh = Bh(7639);
    const Vh = 30,
      kh = 4,
      Oh = 10,
      vh = 5,
      Zh = 3;
    let Rh = 0,
      nh = [],
      oh = !1,
      Wh = !1,
      Th = null,
      Hh = !1,
      th = Number.NEGATIVE_INFINITY,
      fh = [],
      Xh = [],
      Kh = [];

    function mh() {
      0 === Rh && (oh = !1, Wh = !1, Th = null, Hh = !1), Rh++;
      let hh = !1;
      return () => {
        hh || (hh = !0, Rh--)
      }
    }

    function wh() {
      var hh;
      let bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Vh,
        Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Rh + nh.length === 0 && (oh = !1);
      const xh = {
        fps: bh,
        costAware: null !== (hh = Bh.costAware) && void 0 !== hh && hh
      };
      return xh.costAware && !nh.some(dh) && (Xh = []), nh.push(xh), () => {
        const hh = nh.indexOf(xh);
        hh >= 0 && nh.splice(hh, 1)
      }
    }

    function lh(hh) {
      hh && !Wh && (Wh = !0, Th = performance.now())
    }

    function Ch() {
      return Th
    }

    function ih(hh) {
      Hh = hh
    }

    function Yh() {
      return Hh
    }

    function Qh(hh) {
      oh = hh
    }

    function Lh() {
      return Rh > 0
    }

    function ph(hh) {
      if ((0, xh.c)(hh), Rh + nh.length > 0) {
        const bh = Ih() ? Xh.length < Zh ? 0 : Math.min(...Xh) : 0;
        if (oh || hh - th < function(hh, bh) {
            return Math.max(1e3 / hh, Oh * bh)
          }(Math.min(Rh > 0 ? Vh : 1 / 0, ...nh.map((hh => hh.fps))), bh) - kh) return !1
      }
      return th = hh, !0
    }

    function dh(hh) {
      return hh.costAware
    }

    function Ih() {
      return 0 === Rh && nh.length > 0 && nh.every(dh)
    }

    function Jh() {
      const hh = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return Kh.push(hh), () => (Kh = Kh.filter((bh => bh !== hh)), hh)
    }

    function Sh(hh) {
      return fh.push(hh), () => {
        fh = fh.filter((bh => bh !== hh))
      }
    }

    function ah(hh) {
      Ih() && (Xh.push(hh), Xh.length > vh && Xh.shift());
      for (const xh of Kh) xh.draws++, xh.costMs += hh, xh.maxMs = Math.max(xh.maxMs, hh);
      if (0 === fh.length) return;
      const bh = fh;
      fh = [];
      for (const xh of bh) try {
        xh()
      } catch (Bh) {
        console.warn("[bloxd-previews] an after-draw callback threw", Bh)
      }
    }
  },
  44743: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh
    });
    var xh = Bh(44750),
      Vh = Bh(44737);
    const kh = new class {
      constructor(hh) {
        this.pack = hh, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, hh.onWanted((() => {
          this.release()
        }))
      }
      setGame(hh) {
        if (void 0 === hh && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const bh = this.inGame();
        if (this.game = hh, this.update(), this.inGame() !== bh)
          for (const Bh of this.gameListeners) Bh()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(hh) {
        return this.gameListeners.add(hh), () => {
          this.gameListeners.delete(hh)
        }
      }
      unwantedLeave(hh) {
        hh && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(hh) {
        null !== hh && hh === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const hh = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, hh && this.setGame(void 0)
      }
      setSettled(hh) {
        this.settle = hh, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, xh.e)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Vh.i)
  },
  44733: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44727: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44729: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44719: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44731: hh => {
    hh.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);