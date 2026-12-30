export const id = 311;
export const ids = [311];
export const modules = {
  44812: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Hw
    });
    var sw = xw(1696),
      Kw = xw(1279);
    const ow = "canvas gave no texture",
      vw = 8,
      Ow = 5,
      Ww = "canvasTextureLines",
      Sw = /^(game|preview) (missing|back|long) (none|threw|stuck) (\d+) (\d+)$/;

    function Cw(ww) {
      try {
        var dw;
        const xw = Number(null !== (dw = sessionStorage.getItem(Ww)) && void 0 !== dw ? dw : 0);
        return xw < ("preview" === ww ? Ow : vw) && (sessionStorage.setItem(Ww, String(xw + 1)), !0)
      } catch {
        return !1
      }
    }

    function Hw(ww) {
      var dw;
      let xw = null === ww || void 0 === ww || null === (dw = ww.uB) || void 0 === dw ? void 0 : dw.call(ww);
      for (; void 0 !== xw;) {
        var vw, Ow;
        const [, dw, Ww, Hw, bw, mw] = null !== (vw = Sw.exec(xw)) && void 0 !== vw ? vw : [];
        void 0 !== dw && Cw(dw) && (0, sw.logClientLineFromEveryPage)(ow, {
          ...(0, Kw.d)(),
          canvas: dw,
          what: Ww,
          why: Hw,
          frames: bw,
          ms: mw
        }), xw = null === ww || void 0 === ww || null === (Ow = ww.uB) || void 0 === Ow ? void 0 : Ow.call(ww)
      }
    }
  },
  44799: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw,
      d: () => ow
    });
    var sw = xw(3246),
      Kw = xw(156);

    function ow(ww, dw) {
      return null !== ww.gameSource && (0, sw.q)(dw, ww.gameSource)
    }

    function vw(ww, dw) {
      if (null === ww.gameSource || "" === ww.gameSource || null === dw) return !0;
      const xw = (0, Kw.m)(dw) ? (0, Kw.v)(dw) : null;
      return null !== xw && ow(ww, xw)
    }
  },
  44715: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Sw
    });
    var sw = xw(460);

    function Kw(ww, dw) {
      const {
        width: xw,
        height: sw
      } = ww, Kw = 32 - Math.clz32(Math.max(xw, sw)), vw = Array.from({
        length: Kw
      }, ((ww, dw) => [Math.max(xw >> dw, 1), Math.max(sw >> dw, 1)])), Ow = new Uint8Array(vw.reduce(((ww, dw) => {
        let [xw, sw] = dw;
        return ww + xw * sw * 4
      }), 0));
      let Ww = ww.pixels,
        Sw = vw[0],
        Cw = 0;
      for (const [Hw, bw] of vw.entries()) {
        const ww = Ow.subarray(Cw, Cw + bw[0] * bw[1] * 4);
        0 !== Hw || dw ? ow(Ww, Sw, ww, bw, dw) : ww.set(Ww), Ww = ww, Sw = bw, Cw += ww.length
      }
      return {
        width: xw,
        height: sw,
        texels: Ow
      }
    }

    function ow(ww, dw, xw, sw, Kw) {
      let [ow, vw] = dw, [Ow, Ww] = sw;
      const Sw = new Float64Array(7),
        Cw = (dw, xw, sw, Kw) => {
          Sw.fill(0);
          for (let vw = xw; vw < Kw; vw++)
            for (let xw = dw; xw < sw; xw++) {
              const dw = 4 * (vw * ow + xw),
                sw = ww[dw + 3];
              Sw[3] += sw;
              for (let xw = 0; xw < 3; xw++) Sw[xw] += ww[dw + xw] * sw, Sw[4 + xw] += ww[dw + xw]
            }
        },
        Hw = (ww, dw, xw) => Math.floor(Math.max(ww, 0) * xw / dw),
        bw = (ww, dw, xw) => Math.min(Math.ceil((Math.min(ww, dw - 1) + 1) * xw / dw), xw);
      for (let mw = 0, Dw = 0; mw < Ww; mw++) {
        const [ww, dw] = [Hw(mw, Ww, vw), bw(mw, Ww, vw)];
        for (let sw = 0; sw < Ow; sw++, Dw += 4) {
          const [Yw, tw] = [Hw(sw, Ow, ow), bw(sw, Ow, ow)], Mw = (tw - Yw) * (dw - ww);
          Cw(Yw, ww, tw, dw);
          let [nw, Vw] = [Sw[3], 0];
          if (xw[Dw + 3] = Math.round(nw / Mw), 0 === nw) {
            const [ww, dw, xw] = Sw.subarray(4);
            Kw && (Cw(Hw(sw - 2, Ow, ow), Hw(mw - 2, Ww, vw), bw(sw + 2, Ow, ow), bw(mw + 2, Ww, vw)), nw = Sw[3]), 0 === nw && (Sw.set([ww, dw, xw], 4), [nw, Vw] = [Mw, 4])
          }
          for (let ww = 0; ww < 3; ww++) xw[Dw + ww] = Math.round(Sw[Vw + ww] / nw)
        }
      }
    }
    var vw = xw(44721),
      Ow = xw(42541);
    async function Ww(ww) {
      const dw = await (0, vw.m)({
        Helmet: xw(44763),
        Chestplate: xw(44772),
        Gauntlets: xw(44778),
        Leggings: xw(44783),
        Boots: xw(44787)
      } [sw.d[ww]]);
      try {
        return (0, Ow.q)(dw)
      } finally {
        dw.close()
      }
    }
    const Sw = new class {
      constructor() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ww,
          dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vw.v,
          xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : vw.r;
        this.decode = ww, this.register = dw, this.registerWithLevels = xw, this.decoded = new Map
      }
      warm() {
        for (let ww = 0; ww < sw.d.length; ww++) this.part(ww).catch((dw => {
          console.warn(`The grayscale armour ${sw.d[ww]} image didn't decode ahead of use`, dw)
        }))
      }
      async load(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null;
        const {
          width: ow,
          height: Ow,
          pixels: Ww
        } = await this.part(ww), Sw = function(ww, dw) {
          const xw = new Uint8ClampedArray(ww.length);
          for (let sw = 0; sw < ww.length; sw += 4) xw[sw] = Math.round(ww[sw] * dw[0] / 255), xw[sw + 1] = Math.round(ww[sw + 1] * dw[1] / 255), xw[sw + 2] = Math.round(ww[sw + 2] * dw[2] / 255), xw[sw + 3] = ww[sw + 3];
          return xw
        }(Ww, function(ww) {
          return [ww >>> 16 & 255, ww >>> 8 & 255, 255 & ww]
        }(dw)), Cw = null === xw ? null : this.registerWithLevels((() => Kw({
          width: ow,
          height: Ow,
          pixels: new Uint8Array(Sw.buffer)
        }, xw.bleed)));
        if (null !== Cw) return Cw;
        const Hw = `grayscale armour ${sw.d[ww]}`,
          bw = () => createImageBitmap(new ImageData(Sw, ow, Ow), {
            premultiplyAlpha: "none",
            colorSpaceConversion: "none"
          });
        let mw;
        try {
          mw = await bw()
        } catch (Dw) {
          throw new vw.g("decode", Hw, {
            cause: Dw
          })
        }
        return {
          id: this.register(mw, new Uint8Array(Sw.buffer), bw, Hw),
          width: ow,
          height: Ow
        }
      }
      part(ww) {
        const dw = this.decoded.get(ww);
        if (void 0 !== dw) return dw;
        const xw = this.decode(ww).catch((dw => {
          throw this.decoded.delete(ww), dw instanceof vw.g ? dw : new vw.g("decode", `grayscale armour ${sw.d[ww]}`, {
            cause: dw
          })
        }));
        return this.decoded.set(ww, xw), xw
      }
    }
  },
  44646: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Hw
    });
    var sw = xw(7494),
      Kw = xw(1065),
      ow = xw(30),
      vw = xw(1061),
      Ow = xw(6482),
      Ww = xw(42291);
    const Sw = "webGpuHiddenKills";

    function Cw(ww, dw) {
      const xw = ww;
      return {
        lastKillAt: "number" === typeof(null === xw || void 0 === xw ? void 0 : xw.lastKillAt) && Number.isFinite(xw.lastKillAt) && xw.lastKillAt <= dw ? xw.lastKillAt : null,
        restoresAt: Array.isArray(null === xw || void 0 === xw ? void 0 : xw.restoresAt) ? xw.restoresAt.filter((ww => "number" === typeof ww && ww > dw - 864e5 && ww <= dw)) : []
      }
    }
    const Hw = new class {
      constructor(ww) {
        this.deps = ww, this.enabled = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(ww, dw) {
        let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          sw = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.enabled ??= this.deps.on();
        let Kw = null;
        "game" === xw && (Kw = this.watch(dw, sw), this.gameFrameAt = dw), this.frameAt = dw;
        const ow = this.mark(dw, xw),
          {
            qB: vw
          } = ww;
        return null === vw || void 0 === vw || vw(ow), Kw
      }
      mark(ww, dw) {
        if (this.heldBack = null, this.frameHidden = !1, !this.enabled || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(ww) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== dw || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const xw = this.deps.wallNow(),
          sw = this.readLog(xw);
        return this.restoredCount >= 3 ? this.heldBack = "max" : sw.restoresAt.length >= 3 ? this.heldBack = "day" : null !== sw.lastKillAt && xw - sw.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(ww) {
        return (null === this.log || Math.abs(ww - this.log.readAt) >= 1e3) && (this.log = {
          log: Cw(this.deps.readLog(), ww),
          readAt: ww
        }), this.log.log
      }
      noteKill(ww) {
        const dw = this.deps.wallNow(),
          {
            restoresAt: xw
          } = Cw(this.deps.readLog(), dw),
          sw = {
            lastKillAt: dw,
            restoresAt: ww ? [...xw, dw] : xw
          };
        this.log = {
          log: sw,
          readAt: dw
        }, this.deps.writeLog(sw)
      }
      watch(ww, dw) {
        const {
          unshown: xw
        } = this;
        if (null !== xw && null === this.due) {
          const sw = this.deps.drewAt();
          null !== sw && sw > xw.since ? this.unshown = null : dw && !this.deps.pageHidden() && null !== this.gameFrameAt && (xw.shownMs += Math.min(Math.max(0, ww - this.gameFrameAt), 1e3), xw.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const sw = this.due;
        return null === sw || null !== this.fellBack ? null : (this.fellBack = sw, this.unshown = null, sw)
      }
      lost(ww, dw) {
        var xw, Kw;
        this.lossCount++;
        const ow = !0 === this.enabled && !0 === (null === ww || void 0 === ww || null === (xw = (Kw = ww).cL) || void 0 === xw ? void 0 : xw.call(Kw));
        var vw;
        (this.frameHidden && this.noteKill(ow), ow) ? (this.restoredCount++, this.unshown = {
          since: null !== (vw = this.frameAt) && void 0 !== vw ? vw : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== dw && (0, sw.r)(dw) || (this.due ??= "not_process")) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return ow
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var ww;
        return null !== (ww = this.fellBack) && void 0 !== ww ? ww : this.heldBack
      }
    }({
      on: Ow.h,
      hidden: ww => "hidden" === (0, vw.j)((0, Kw.h)(), ww),
      restoresSkipped: () => (0, Ww.bb)(),
      adapterRestoreLost: () => (0, Ww._)(),
      drewAt: () => (0, Kw.h)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, Kw.f)(),
      wallNow: () => Date.now(),
      readLog: () => ow.k.getItem(Sw),
      writeLog: ww => {
        ow.k.setItem(Sw, ww)
      }
    })
  },
  44711: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      c: () => Iw,
      d: () => tw,
      g: () => Mw,
      j: () => Vw
    });
    var sw = xw(4181),
      Kw = xw(1878),
      ow = xw(42476),
      vw = xw(42528),
      Ow = xw(42522),
      Ww = xw(44715),
      Sw = xw(44721);
    const Cw = 396,
      Hw = 1,
      bw = 2,
      mw = 3,
      Dw = 1,
      Yw = 2,
      tw = {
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
      Mw = {
        File: 0,
        Item: 1
      },
      nw = [15e3, 6e4];

    function Vw(ww) {
      (0, vw.o)().catch((() => {}));
      let dw = null;
      return {
        glbUrl: ww,
        lifeformAtlasUrl: async ww => (await (0, vw.o)()).lifeformAtlasUrl(ww),
        armourAtlasUrl: async () => (await xw.e(9).then((() => xw(40154)))).armourAtlasUrl,
        capeUrl: async ww => (await (0, vw.o)()).capeUrl(ww),
        attachmentImageUrl: async ww => (await (0, vw.o)()).attachmentImageUrl(ww),
        blockImageUrl: async ww => (await (0, vw.o)()).blockImageUrl(ww),
        groupAtlasUrl: async ww => (await (0, vw.o)()).groupAtlasUrl(ww),
        particleTextureUrl: async ww => (await (0, vw.o)()).particleTextureUrl(ww),
        particleItemUrl: async ww => (dw ??= xw.e(53).then((() => xw(55997))).catch((ww => {
          throw dw = null, ww
        })), (await dw).particleItemUrl(ww))
      }
    }
    class Iw {
      constructor(ww, dw) {
        var xw, sw, Kw, ow, Cw;
        let Hw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = ww, this.onFailure = dw, this.loading = new Map, this.late = new Map, this.failed = new Set, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.onLateAnswer = void 0, this.kD = !1;
        const bw = null !== (xw = Hw.pace) && void 0 !== xw ? xw : Ow.e,
          mw = null !== (sw = Hw.load) && void 0 !== sw ? sw : (ww, dw, xw, sw) => (0, Sw.p)(this, ww, Hw.fetchImage, dw, xw, sw);
        this.load = (ww, dw, xw, sw) => bw((() => mw(ww, dw, xw, sw))), this.release = null !== (Kw = Hw.release) && void 0 !== Kw ? Kw : ww => {
          (0, Sw.z)(this, ww)
        }, this.fetchFile = null !== (ow = Hw.fetchFile) && void 0 !== ow ? ow : ww => (0, vw.j)(ww), this.greyscaleArmour = null !== (Cw = Hw.greyscaleArmour) && void 0 !== Cw ? Cw : Ww.e, this.onLateAnswer = Hw.onLateAnswer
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
      glbWritten(ww, dw) {
        this.glbWrittenImages.set(ww, aw(dw))
      }
      glbTaken(ww, dw) {
        const xw = this.glbWrittenImages.get(ww);
        this.glbWrittenImages.delete(ww), dw && this.setGlbImages(ww, void 0 !== xw && xw.length > 0 ? xw : void 0)
      }
      setGlbImages(ww, dw) {
        var xw;
        this.glbTakenCount.set(ww, (null !== (xw = this.glbTakenCount.get(ww)) && void 0 !== xw ? xw : 0) + 1), void 0 === dw ? this.glbImages.delete(ww) : this.glbImages.set(ww, dw);
        const sw = new Map;
        for (const Kw of [this.loading, this.late])
          for (const [dw, {
              key: xw
            }] of Kw) xw.kind === tw.Glb && xw.word === ww && sw.set(dw, xw);
        for (let Kw = this.ready.length - 1; Kw >= 0; Kw--) {
          const {
            key: dw,
            id: xw
          } = this.ready[Kw];
          dw.kind === tw.Glb && dw.word === ww && (this.ready.splice(Kw, 1), null !== xw && (this.answered.delete(xw), this.release(xw)), sw.set(Nw(dw), dw))
        }
        this.loadAgain(sw.values())
      }
      onEvent(ww) {
        if (this.kD) return;
        const dw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
        for (let xw = 0; xw + 8 <= ww.byteLength; xw += 8) {
          const ww = dw.getUint8(xw),
            sw = dw.getUint32(xw + 4, !0);
          if (ww === mw) {
            this.onReleased(sw);
            continue
          }
          const Kw = dw.getUint8(xw + 3),
            ow = 0 === (Kw & Dw) ? void 0 : {
              bleed: 0 !== (Kw & Yw)
            },
            vw = {
              kind: dw.getUint8(xw + 1),
              index: dw.getUint8(xw + 2),
              word: sw,
              mips: ow
            };
          ww === Hw ? this.want(vw) : ww === bw && (this.loading.delete(Nw(vw)), this.forgetFailure(Nw(vw)))
        }
      }
      onReleased(ww) {
        const dw = this.answered.get(ww);
        if (this.answered.delete(ww), this.release(ww), void 0 !== dw) {
          for (const ww of this.answered.values())
            if (Nw(ww) === Nw(dw)) return;
          this.forgetFailure(Nw(dw))
        }
      }
      reload(ww, dw) {
        const xw = xw => ww.includes(xw.kind) && (void 0 === dw || dw(xw)),
          sw = new Map;
        for (const Kw of this.answered.values()) xw(Kw) && sw.set(Nw(Kw), Kw);
        for (const Kw of [this.loading, this.late])
          for (const [ww, {
              key: dw
            }] of Kw) xw(dw) && sw.set(ww, dw);
        this.loadAgain(sw.values())
      }
      loadAgain(ww) {
        for (const dw of ww) this.loading.delete(Nw(dw)), this.want(dw)
      }
      drain(ww) {
        if (null !== ww)
          for (; this.ready.length > 0;) {
            if (!ww(Cw, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.kD = !0, this.loading.clear();
        for (const ww of this.late.keys()) this.forgetFailure(ww);
        this.failed.clear(), this.ready.length = 0;
        for (const ww of this.answered.keys()) this.release(ww);
        this.answered.clear()
      }
      want(ww) {
        const dw = Nw(ww);
        if (this.loading.has(dw)) return;
        this.forgetFailure(dw);
        const xw = {
          key: ww
        };
        this.loading.set(dw, xw), this.loadKey(ww).then((sw => {
          this.kD || this.loading.get(dw) !== xw ? this.release(sw.id) : (this.loading.delete(dw), this.answerLoaded(ww, sw))
        }), (sw => {
          if (this.kD || this.loading.get(dw) !== xw) return;
          this.loading.delete(dw), this.onFailure({
            key: ww,
            error: sw
          });
          const Kw = Ew(sw);
          this.ready.push({
            record: pw(ww, Kw, null),
            key: ww,
            id: null
          }), ww.kind !== tw.Particle && this.failed.add(dw), this.tryLater(ww, Kw, 0)
        }))
      }
      answerLoaded(ww, dw) {
        this.failed.delete(Nw(ww)), this.answered.set(dw.id, ww), this.ready.push({
          record: pw(ww, ow.b.Loaded, dw),
          key: ww,
          id: dw.id
        })
      }
      tryLater(ww, dw, xw) {
        const sw = Nw(ww);
        if (Jw.includes(dw) && this.failed.delete(sw), xw >= nw.length || fw.includes(dw) || ww.kind === tw.Particle) return;
        const Kw = setTimeout((() => {
            this.loadKey(ww).then((dw => {
              var xw;
              this.late.get(sw) === ow ? (this.late.delete(sw), this.answerLoaded(ww, dw), null === (xw = this.onLateAnswer) || void 0 === xw || xw.call(this)) : this.release(dw.id)
            }), (dw => {
              this.late.get(sw) === ow && (this.late.delete(sw), this.tryLater(ww, Ew(dw), xw + 1))
            }))
          }), nw[xw]),
          ow = {
            key: ww,
            timer: Kw
          };
        this.late.set(sw, ow)
      }
      forgetFailure(ww) {
        var dw;
        this.failed.delete(ww), clearTimeout(null === (dw = this.late.get(ww)) || void 0 === dw ? void 0 : dw.timer), this.late.delete(ww)
      }
      async loadKey(ww) {
        var dw, xw = this;
        const sw = function(dw, sw) {
          var Kw;
          let ow = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          return xw.load(dw, sw, ow, null !== (Kw = ww.mips) && void 0 !== Kw ? Kw : null)
        };
        switch (ww.kind) {
          case tw.Glb:
            return sw(await this.glbImage(ww), "none");
          case tw.LifeformAtlas:
            return sw(Pw(await this.sources.lifeformAtlasUrl(ww.word), ww), "none", !0);
          case tw.ArmourAtlas:
            return sw(Pw(await this.sources.armourAtlasUrl(), ww), "none");
          case tw.Cape:
            return sw(Pw(await this.sources.capeUrl(ww.word), ww), "none");
          case tw.AttachmentImage:
            return sw(Pw(await this.sources.attachmentImageUrl(ww.word), ww), "none");
          case tw.GroupAtlas:
            return sw(Pw(await this.sources.groupAtlasUrl(ww.word), ww), "none");
          case tw.BlockImage:
            return sw(Pw(await this.sources.blockImageUrl(ww.word), ww), "none");
          case tw.Particle:
            return sw(Pw(await (ww.index === Mw.Item ? this.sources.particleItemUrl(ww.word) : this.sources.particleTextureUrl(ww.word)), ww), "flipY");
          case tw.GreyscaleArmour:
            return this.greyscaleArmour.load(ww.index, ww.word, null !== (dw = ww.mips) && void 0 !== dw ? dw : null);
          default:
            throw new yw(ow.b.NoUrl, `image kind ${ww.kind}`)
        }
      }
      async glbImage(ww) {
        var dw;
        let xw = this.glbImages.get(ww.word);
        if (void 0 === xw) {
          const dw = this.glbTakenCount.get(ww.word),
            sw = Pw(await this.sources.glbUrl(ww.word), ww);
          try {
            xw = aw(await this.fetchFile(sw))
          } catch (Kw) {
            throw new Sw.g("fetch", sw, {
              cause: Kw
            })
          }
          this.glbTakenCount.get(ww.word) === dw && this.glbImages.set(ww.word, xw)
        }
        const sw = null === (dw = xw) || void 0 === dw ? void 0 : dw[ww.index];
        if (!sw) throw new yw(ow.b.NoImage, `image ${ww.index} of file ${2147483647&ww.word}`);
        return sw
      }
    }

    function Nw(ww) {
      let {
        kind: dw,
        index: xw,
        word: sw
      } = ww;
      return `${dw}:${xw}:${sw}`
    }

    function Pw(ww, dw) {
      if (null === ww) throw new yw(ow.b.NoUrl, `no URL for image ${Nw(dw)}`);
      return ww
    }
    class yw extends Error {
      constructor(ww, dw) {
        super(`${dw} is missing`), this.status = ww, this.name = "MissingImageError"
      }
    }

    function Ew(ww) {
      if (ww instanceof yw) return ww.status;
      const dw = !(ww instanceof Sw.g);
      if (dw && !(0, Kw.f)(ww)) return ow.b.Other;
      if (!dw && "decode" === ww.stage) return ow.b.Decode;
      const xw = dw ? null : ww.cause;
      return xw instanceof sw.h ? xw.retryable ? ow.b.HttpServer : ow.b.HttpRefused : "onLine" in navigator && !navigator.onLine ? ow.b.Offline : dw ? ow.b.Tb : xw instanceof sw.n ? ow.b.Stalled : ow.b.Fetch
    }
    const fw = [ow.b.HttpRefused, ow.b.NoUrl, ow.b.NoImage, ow.b.Other],
      Jw = [ow.b.NoUrl, ow.b.NoImage];

    function pw(ww, dw, xw) {
      var sw, Kw, ow;
      const vw = new Uint8Array(16),
        Ow = new DataView(vw.buffer);
      return Ow.setUint8(0, ww.kind), Ow.setUint8(1, ww.index), Ow.setUint8(2, dw), Ow.setUint32(4, ww.word, !0), Ow.setUint32(8, null !== (sw = null === xw || void 0 === xw ? void 0 : xw.id) && void 0 !== sw ? sw : 0, !0), Ow.setUint16(12, Math.min(null !== (Kw = null === xw || void 0 === xw ? void 0 : xw.width) && void 0 !== Kw ? Kw : 0, 65535), !0), Ow.setUint16(14, Math.min(null !== (ow = null === xw || void 0 === xw ? void 0 : xw.height) && void 0 !== ow ? ow : 0, 65535), !0), vw
    }
    const Tw = 1179937895,
      Uw = 1313821514,
      iw = 5130562;

    function aw(ww) {
      var dw;
      const xw = new DataView(ww.buffer, ww.byteOffset, ww.byteLength);
      if (ww.byteLength < 20 || xw.getUint32(0, !0) !== Tw || xw.getUint32(16, !0) !== Uw) return [];
      let sw, Kw = 20 + xw.getUint32(12, !0);
      try {
        sw = JSON.parse((new TextDecoder).decode(ww.subarray(20, Kw)))
      } catch {
        return []
      }
      for (; Kw + 8 <= ww.byteLength && xw.getUint32(Kw + 4, !0) !== iw;) Kw += 8 + xw.getUint32(Kw, !0);
      const ow = null !== (dw = sw.images) && void 0 !== dw ? dw : [];
      if (0 === ow.length || Kw + 8 > ww.byteLength) return ow.map((() => null));
      const vw = ww.subarray(Kw + 8, Math.min(ww.byteLength, Kw + 8 + xw.getUint32(Kw, !0)));
      return ow.map((ww => {
        var dw, xw, Kw;
        const ow = void 0 === ww.bufferView || null === (dw = sw.bufferViews) || void 0 === dw ? void 0 : dw[ww.bufferView];
        if (!ow || 0 !== (null !== (xw = ow.buffer) && void 0 !== xw ? xw : 0) || void 0 === ow.byteLength) return null;
        const Ow = null !== (Kw = ow.byteOffset) && void 0 !== Kw ? Kw : 0,
          Ww = Ow + ow.byteLength;
        return Ww <= vw.byteLength ? vw.slice(Ow, Ww) : null
      }))
    }
  },
  44648: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow
    });
    var sw = xw(1315),
      Kw = xw(1065),
      ow = xw(1061),
      vw = xw(42569);
    const Ow = new class {
      constructor(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
        this.report = ww, this.now = dw, this.pending = null, this.watched = new WeakSet, this.gameInView = () => !1
      }
      setGameInView(ww) {
        this.gameInView = ww
      }
      watch(ww, dw) {
        this.watched.has(ww) || (this.watched.add(ww), ww.addEventListener("webglcontextlost", (() => {
          this.watched.has(ww) && this.lost(dw())
        })), ww.addEventListener("webglcontextrestored", (() => {
          this.watched.has(ww) && this.restored()
        })))
      }
      drop(ww) {
        this.watched.delete(ww)
      }
      lost(ww, dw, xw) {
        var Ow;
        if (this.gameInView()) return void(this.pending = null);
        const Ww = ww === vw.c.webgpu;
        if (Ww && (null === (Ow = this.pending) || void 0 === Ow ? void 0 : Ow.backend) === ww && void 0 === dw) return;
        const Sw = (0, sw.t)() ? "loading" : "home";
        this.pending = {
          atMs: this.now(),
          place: Sw,
          backend: ww
        }, this.report({
          what: "lost",
          place: Sw,
          backend: ww,
          page: (0, ow.j)(Ww ? (0, Kw.h)() : null),
          browserMessage: dw,
          reason: xw
        })
      }
      drew() {
        null !== this.pending && this.pending.backend === vw.c.webgpu && this.restored()
      }
      restored() {
        const {
          pending: ww
        } = this;
        null !== ww && (this.pending = null, this.report({
          what: "restored",
          place: ww.place,
          backend: ww.backend,
          afterMs: this.now() - ww.atMs
        }))
      }
    }((ww => {
      Promise.resolve().then((() => xw(42380))).then((dw => {
        let {
          sendOffGameLoss: xw
        } = dw;
        xw(ww)
      }), (ww => {
        console.warn("A graphics loss outside a game couldn't be counted", ww)
      }))
    }))
  },
  44794: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      c: () => ow,
      g: () => Hw,
      k: () => vw
    });
    var sw = xw(44711),
      Kw = xw(42528);
    const ow = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(ww) {
        this.change((() => {
          this.page = ww
        }))
      }
      setSessionFiles(ww) {
        const dw = void 0 !== this.session && void 0 === ww;
        if (this.change((() => {
            this.session = ww
          })), dw)
          for (const xw of [...this.pageListeners]) xw()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(ww) {
        return this.pageListeners.add(ww), () => {
          this.pageListeners.delete(ww)
        }
      }
      setFollower(ww) {
        this.follower = ww, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const ww of [...this.wantedListeners]) ww();
        this.startFollower()
      }
      onWanted(ww) {
        return this.wantedListeners.add(ww), () => {
          this.wantedListeners.delete(ww)
        }
      }
      onChange(ww) {
        return this.listeners.add(ww), () => {
          this.listeners.delete(ww)
        }
      }
      startFollower() {
        const ww = this.follower;
        this.isWanted && null !== ww && (this.follower = null, ww((() => {
          this.follower = ww
        })))
      }
      change(ww) {
        const dw = this.current;
        if (ww(), this.current !== dw)
          for (const xw of this.listeners) xw()
      }
    };

    function vw(ww, dw) {
      return {
        ...ww,
        armourAtlasUrl: () => {
          var xw, sw;
          return null !== (xw = null === (sw = dw()) || void 0 === sw ? void 0 : sw.armourAtlasUrl()) && void 0 !== xw ? xw : ww.armourAtlasUrl()
        },
        lifeformAtlasUrl: xw => Ww(dw(), (ww => ww.LIFEFORM_ATLAS_PATHS[xw]), (() => ww.lifeformAtlasUrl(xw))),
        groupAtlasUrl: xw => Ww(dw(), (ww => ww.GROUP_ATLAS_PATHS[xw]), (() => ww.groupAtlasUrl(xw))),
        particleItemUrl: sw => Sw(dw(), (async () => {
          const ww = await xw.e(53).then((() => xw(55997))).catch((() => null));
          return (null === ww || void 0 === ww ? void 0 : ww.particleItemSprite(sw)) || null
        }), (() => ww.particleItemUrl(sw))),
        blockImageUrl: xw => Sw(dw(), (async () => {
          var ww, dw;
          return null !== (ww = null === (dw = await Ow()) || void 0 === dw ? void 0 : dw.blockImageName(xw)) && void 0 !== ww ? ww : null
        }), (() => ww.blockImageUrl(xw)))
      }
    }

    function Ow() {
      return (0, Kw.o)().catch((() => null))
    }

    function Ww(ww, dw, xw) {
      return Sw(ww, (async () => {
        var ww;
        const xw = await Ow(),
          sw = null === xw ? null : dw(xw),
          Kw = null !== (ww = null === sw || void 0 === sw ? void 0 : sw.slice(sw.lastIndexOf("/") + 1)) && void 0 !== ww ? ww : null;
        return "Player_Atlas" === Kw ? null : Kw
      }), xw)
    }
    async function Sw(ww, dw, xw) {
      if (null !== ww) {
        const xw = await dw(),
          sw = null === xw ? null : ww.textureUrl(xw);
        if (null !== sw) return sw
      }
      return xw()
    }
    const Cw = 0;

    function Hw(ww) {
      const dw = [sw.d.ArmourAtlas, sw.d.LifeformAtlas, sw.d.GroupAtlas, sw.d.BlockImage, sw.d.Particle];
      ww.reload(dw, (ww => {
        switch (ww.kind) {
          case sw.d.Particle:
            return ww.index === sw.g.Item;
          case sw.d.LifeformAtlas:
            return ww.word !== Cw;
          default:
            return !0
        }
      }))
    }
  },
  44632: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      f: () => Ow,
      j: () => Kw,
      k: () => ow
    });
    const sw = 1e3;

    function Kw() {
      Ww((() => {
        window.location.reload()
      }))
    }

    function ow() {
      return new Promise((() => {}))
    }

    function vw(ww) {
      Ww((() => {
        window.location.replace(ww(window.location.href))
      }))
    }

    function Ow(ww) {
      Promise.resolve().then((() => xw(113))).then((dw => {
        let {
          currentUrl: xw
        } = dw;
        vw((() => xw.mergeSearchParamsInto(ww)))
      }), (() => {
        vw((() => ww))
      }))
    }

    function Ww(ww) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => xw(2579))).then((dw => {
        let {
          prepareForUnloadWithoutConfirmation: xw
        } = dw;
        try {
          xw()
        } catch (sw) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", sw), window.onbeforeunload = null
        }
        ww()
      }), (() => {
        window.onbeforeunload = null, ww()
      })) : ww()
    }
  },
  42121: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => Pw,
      E: () => Ew,
      d: () => aw,
      f: () => Vw,
      h: () => iw,
      i: () => fw,
      j: () => Nw,
      l: () => yw,
      n: () => Iw,
      q: () => Aw,
      t: () => Jw,
      x: () => pw
    });
    var sw = xw(7783);
    const Kw = 30,
      ow = 4,
      vw = 10,
      Ow = 5,
      Ww = 3;
    let Sw = 0,
      Cw = [],
      Hw = !1,
      bw = !1,
      mw = null,
      Dw = !1,
      Yw = Number.NEGATIVE_INFINITY,
      tw = [],
      Mw = [],
      nw = [];

    function Vw() {
      0 === Sw && (Hw = !1, bw = !1, mw = null, Dw = !1), Sw++;
      let ww = !1;
      return () => {
        ww || (ww = !0, Sw--)
      }
    }

    function Iw() {
      var ww;
      let dw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Kw,
        xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      Sw + Cw.length === 0 && (Hw = !1);
      const sw = {
        fps: dw,
        costAware: null !== (ww = xw.costAware) && void 0 !== ww && ww
      };
      return sw.costAware && !Cw.some(Tw) && (Mw = []), Cw.push(sw), () => {
        const ww = Cw.indexOf(sw);
        ww >= 0 && Cw.splice(ww, 1)
      }
    }

    function Nw(ww) {
      ww && !bw && (bw = !0, mw = performance.now())
    }

    function Pw() {
      return mw
    }

    function yw(ww) {
      Dw = ww
    }

    function Ew() {
      return Dw
    }

    function fw(ww) {
      Hw = ww
    }

    function Jw() {
      return Sw > 0
    }

    function pw(ww) {
      if ((0, sw.d)(ww), Sw + Cw.length > 0) {
        const dw = Uw() ? Mw.length < Ww ? 0 : Math.min(...Mw) : 0;
        if (Hw || ww - Yw < function(ww, dw) {
            return Math.max(1e3 / ww, vw * dw)
          }(Math.min(Sw > 0 ? Kw : 1 / 0, ...Cw.map((ww => ww.fps))), dw) - ow) return !1
      }
      return Yw = ww, !0
    }

    function Tw(ww) {
      return ww.costAware
    }

    function Uw() {
      return 0 === Sw && Cw.length > 0 && Cw.every(Tw)
    }

    function iw() {
      const ww = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return nw.push(ww), () => (nw = nw.filter((dw => dw !== ww)), ww)
    }

    function aw(ww) {
      return tw.push(ww), () => {
        tw = tw.filter((dw => dw !== ww))
      }
    }

    function Aw(ww) {
      Uw() && (Mw.push(ww), Mw.length > Ow && Mw.shift());
      for (const sw of nw) sw.draws++, sw.costMs += ww, sw.maxMs = Math.max(sw.maxMs, ww);
      if (0 === tw.length) return;
      const dw = tw;
      tw = [];
      for (const sw of dw) try {
        sw()
      } catch (xw) {
        console.warn("[bloxd-previews] an after-draw callback threw", xw)
      }
    }
  },
  44796: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow
    });
    var sw = xw(44799),
      Kw = xw(44794);
    const ow = new class {
      constructor(ww) {
        this.pack = ww, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, ww.onWanted((() => {
          this.release()
        }))
      }
      setGame(ww) {
        if (void 0 === ww && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const dw = this.inGame();
        if (this.game = ww, this.update(), this.inGame() !== dw)
          for (const xw of this.gameListeners) xw()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(ww) {
        return this.gameListeners.add(ww), () => {
          this.gameListeners.delete(ww)
        }
      }
      unwantedLeave(ww) {
        ww && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(ww) {
        null !== ww && ww === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const ww = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, ww && this.setGame(void 0)
      }
      setSettled(ww) {
        this.settle = ww, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, sw.b)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(Kw.c)
  },
  44787: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44772: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44778: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44763: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44783: ww => {
    ww.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);