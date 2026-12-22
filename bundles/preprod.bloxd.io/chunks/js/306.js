export const id = 306;
export const ids = [306];
export const modules = {
  44283: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      e: () => ck
    });
    var Qk = Gk(3021),
      hk = Gk(757);

    function ck(kk, mk) {
      return null !== kk.gameSource && (0, Qk.k)(mk, kk.gameSource)
    }

    function xk(kk, mk) {
      if (null === kk.gameSource || "" === kk.gameSource || null === mk) return !0;
      const Gk = (0, hk.j)(mk) ? (0, hk.t)(mk) : null;
      return null !== Gk && ck(kk, Gk)
    }
  },
  44218: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Hk
    });
    var Qk = Gk(732),
      hk = Gk(44224),
      ck = Gk(41863);
    async function xk(kk) {
      const mk = await (0, hk.k)({
        Helmet: Gk(44234),
        Chestplate: Gk(44243),
        Gauntlets: Gk(44250),
        Leggings: Gk(44259),
        Boots: Gk(44263)
      } [Qk.e[kk]]);
      try {
        return (0, ck.p)(mk)
      } finally {
        mk.close()
      }
    }
    const Hk = new class {
      constructor() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : xk,
          mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hk.p;
        this.decode = kk, this.register = mk, this.decoded = new Map
      }
      warm() {
        for (let kk = 0; kk < Qk.e.length; kk++) this.part(kk).catch((mk => {
          console.warn(`The grayscale armour ${Qk.e[kk]} image didn't decode ahead of use`, mk)
        }))
      }
      async load(kk, mk) {
        const {
          width: Gk,
          height: ck,
          pixels: xk
        } = await this.part(kk), Hk = function(kk, mk) {
          const Gk = new Uint8ClampedArray(kk.length);
          for (let Qk = 0; Qk < kk.length; Qk += 4) Gk[Qk] = Math.round(kk[Qk] * mk[0] / 255), Gk[Qk + 1] = Math.round(kk[Qk + 1] * mk[1] / 255), Gk[Qk + 2] = Math.round(kk[Qk + 2] * mk[2] / 255), Gk[Qk + 3] = kk[Qk + 3];
          return Gk
        }(xk, function(kk) {
          return [kk >>> 16 & 255, kk >>> 8 & 255, 255 & kk]
        }(mk)), Jk = `grayscale armour ${Qk.e[kk]}`, dk = () => createImageBitmap(new ImageData(Hk, Gk, ck), {
          premultiplyAlpha: "none",
          colorSpaceConversion: "none"
        });
        let Zk;
        try {
          Zk = await dk()
        } catch (jk) {
          throw new hk.f("decode", Jk, {
            cause: jk
          })
        }
        return {
          id: this.register(Zk, new Uint8Array(Hk.buffer), dk, Jk),
          width: Gk,
          height: ck
        }
      }
      part(kk) {
        const mk = this.decoded.get(kk);
        if (void 0 !== mk) return mk;
        const Gk = this.decode(kk).catch((mk => {
          throw this.decoded.delete(kk), mk instanceof hk.f ? mk : new hk.f("decode", `grayscale armour ${Qk.e[kk]}`, {
            cause: mk
          })
        }));
        return this.decoded.set(kk, Gk), Gk
      }
    }
  },
  44153: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Mk
    });
    var Qk = Gk(6835),
      hk = Gk(994),
      ck = Gk(39),
      xk = Gk(990),
      Hk = Gk(5931),
      Jk = Gk(5944),
      dk = Gk(41623);
    const Zk = "webGpuHiddenKills";

    function jk(kk, mk) {
      const Gk = kk;
      return {
        lastKillAt: "number" === typeof(null === Gk || void 0 === Gk ? void 0 : Gk.lastKillAt) && Number.isFinite(Gk.lastKillAt) && Gk.lastKillAt <= mk ? Gk.lastKillAt : null,
        restoresAt: Array.isArray(null === Gk || void 0 === Gk ? void 0 : Gk.restoresAt) ? Gk.restoresAt.filter((kk => "number" === typeof kk && kk > mk - 864e5 && kk <= mk)) : []
      }
    }
    const Mk = new class {
      constructor(kk) {
        this.deps = kk, this.arm = void 0, this.restoredCount = 0, this.lossCount = 0, this.frameAt = null, this.gameFrameAt = null, this.frameHidden = !1, this.log = null, this.unshown = null, this.restoredInShow = void 0, this.heldBack = null, this.due = null, this.fellBack = null
      }
      beforeFrame(kk, mk) {
        let Gk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "game",
          Qk = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        void 0 === this.arm && (this.arm = this.deps.on());
        let hk = null;
        "game" === Gk && (hk = this.watch(mk, Qk), this.gameFrameAt = mk), this.frameAt = mk;
        const ck = this.mark(mk, Gk),
          {
            Gy: xk
          } = kk;
        return null === xk || void 0 === xk || xk(ck), hk
      }
      mark(kk, mk) {
        if (this.heldBack = null, this.frameHidden = !1, "ios26" === this.arm) return this.restoredCount < 3 && !1 === this.deps.restoresSkipped() && this.deps.hidden(kk);
        if ("android_dm4" !== this.arm || !0 !== this.deps.restoresSkipped()) return !1;
        if (this.frameHidden = this.deps.hidden(kk) && (void 0 === this.restoredInShow || this.deps.visibilityChangedAt() !== this.restoredInShow), !this.frameHidden || "game" !== mk || null !== this.fellBack || !1 !== this.deps.adapterRestoreLost()) return !1;
        const Gk = this.deps.wallNow(),
          Qk = this.readLog(Gk);
        return this.restoredCount >= 3 ? this.heldBack = "max" : Qk.restoresAt.length >= 3 ? this.heldBack = "day" : null !== Qk.lastKillAt && Gk - Qk.lastKillAt < 18e4 && (this.heldBack = "gap"), null === this.heldBack
      }
      readLog(kk) {
        return (null === this.log || Math.abs(kk - this.log.readAt) >= 1e3) && (this.log = {
          log: jk(this.deps.readLog(), kk),
          readAt: kk
        }), this.log.log
      }
      noteKill(kk) {
        const mk = this.deps.wallNow(),
          {
            restoresAt: Gk
          } = jk(this.deps.readLog(), mk),
          Qk = {
            lastKillAt: mk,
            restoresAt: kk ? [...Gk, mk] : Gk
          };
        this.log = {
          log: Qk,
          readAt: mk
        }, this.deps.writeLog(Qk)
      }
      watch(kk, mk) {
        const {
          unshown: Gk
        } = this;
        if (null !== Gk && null === this.due) {
          const Qk = this.deps.drewAt();
          null !== Qk && Qk > Gk.since ? this.unshown = null : mk && !this.deps.pageHidden() && null !== this.gameFrameAt && (Gk.shownMs += Math.min(Math.max(0, kk - this.gameFrameAt), 1e3), Gk.shownMs >= 2e4 && (this.due = "unshown"))
        }
        const Qk = this.due;
        return null === Qk || null !== this.fellBack ? null : (this.fellBack = Qk, this.unshown = null, Qk)
      }
      lost(kk, mk) {
        var Gk, hk;
        this.lossCount++;
        const ck = void 0 !== this.arm && null !== this.arm && !0 === (null === kk || void 0 === kk || null === (Gk = (hk = kk).Ry) || void 0 === Gk ? void 0 : Gk.call(hk));
        var xk;
        ("android_dm4" === this.arm && this.frameHidden && this.noteKill(ck), ck) ? (this.restoredCount++, "android_dm4" === this.arm && (this.unshown = {
          since: null !== (xk = this.frameAt) && void 0 !== xk ? xk : 0,
          shownMs: 0
        }, this.restoredInShow = this.deps.visibilityChangedAt(), void 0 !== mk && (0, Qk.v)(mk) || (this.due ??= "not_process"))) : null !== this.heldBack && null === this.fellBack && (this.fellBack = this.heldBack);
        return ck
      }
      get restored() {
        return this.restoredCount
      }
      get losses() {
        return this.lossCount
      }
      get fallback() {
        var kk;
        return null !== (kk = this.fellBack) && void 0 !== kk ? kk : this.heldBack
      }
    }({
      on: function() {
        return (0, Hk.e)() ? "ios26" : (0, Jk.g)() ? "android_dm4" : null
      },
      hidden: kk => "hidden" === (0, xk.n)((0, hk.i)(), kk),
      restoresSkipped: () => (0, dk.O)(),
      adapterRestoreLost: () => (0, dk.M)(),
      drewAt: () => (0, hk.i)(),
      pageHidden: () => document.hidden,
      visibilityChangedAt: () => (0, hk.f)(),
      wallNow: () => Date.now(),
      readLog: () => ck.j.getItem(Zk),
      writeLog: kk => {
        ck.j.setItem(Zk, kk)
      }
    })
  },
  44214: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      c: () => gk,
      f: () => jk,
      h: () => Mk,
      i: () => Uk
    });
    var Qk = Gk(41851),
      hk = Gk(41842),
      ck = Gk(44218),
      xk = Gk(44224);
    const Hk = 396,
      Jk = 1,
      dk = 2,
      Zk = 3,
      jk = {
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
      Mk = {
        File: 0,
        Item: 1
      },
      nk = 0,
      ek = 1,
      Xk = 2;

    function Uk(kk) {
      const mk = (0, Qk.p)();
      mk.catch((() => {}));
      let hk = null;
      return {
        glbUrl: kk,
        lifeformAtlasUrl: async kk => (await mk).lifeformAtlasUrl(kk),
        armourAtlasUrl: async () => (await Gk.e(9).then((() => Gk(39389)))).armourAtlasUrl,
        capeUrl: async kk => (await mk).capeUrl(kk),
        attachmentImageUrl: async kk => (await mk).attachmentImageUrl(kk),
        blockImageUrl: async kk => (await mk).blockImageUrl(kk),
        groupAtlasUrl: async kk => (await mk).groupAtlasUrl(kk),
        particleTextureUrl: async kk => (await mk).particleTextureUrl(kk),
        particleItemUrl: async kk => (hk ??= Gk.e(51).then((() => Gk(55429))).catch((kk => {
          throw hk = null, kk
        })), (await hk).particleItemUrl(kk))
      }
    }
    class gk {
      constructor(kk, mk) {
        var Gk, Hk, Jk, dk, Zk;
        let jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        this.sources = kk, this.onFailure = mk, this.loading = new Map, this.glbImages = new Map, this.glbWrittenImages = new Map, this.glbTakenCount = new Map, this.answered = new Map, this.ready = [], this.load = void 0, this.release = void 0, this.fetchFile = void 0, this.greyscaleArmour = void 0, this.Xe = !1;
        const Mk = null !== (Gk = jk.pace) && void 0 !== Gk ? Gk : hk.g,
          nk = null !== (Hk = jk.load) && void 0 !== Hk ? Hk : (kk, mk, Gk) => (0, xk.l)(this, kk, jk.fetchImage, mk, Gk);
        this.load = (kk, mk, Gk) => Mk((() => nk(kk, mk, Gk))), this.release = null !== (Jk = jk.release) && void 0 !== Jk ? Jk : kk => {
          (0, xk.u)(this, kk)
        }, this.fetchFile = null !== (dk = jk.fetchFile) && void 0 !== dk ? dk : kk => (0, Qk.h)(kk), this.greyscaleArmour = null !== (Zk = jk.greyscaleArmour) && void 0 !== Zk ? Zk : ck.c
      }
      get waiting() {
        return this.ready.length
      }
      get inFlight() {
        return this.loading.size
      }
      glbWritten(kk, mk) {
        this.glbWrittenImages.set(kk, Lk(mk))
      }
      glbTaken(kk, mk) {
        const Gk = this.glbWrittenImages.get(kk);
        this.glbWrittenImages.delete(kk), mk && this.setGlbImages(kk, void 0 !== Gk && Gk.length > 0 ? Gk : void 0)
      }
      setGlbImages(kk, mk) {
        var Gk;
        this.glbTakenCount.set(kk, (null !== (Gk = this.glbTakenCount.get(kk)) && void 0 !== Gk ? Gk : 0) + 1), void 0 === mk ? this.glbImages.delete(kk) : this.glbImages.set(kk, mk);
        const Qk = [];
        for (const {
            key: hk
          }
          of this.loading.values()) hk.kind === jk.Glb && hk.word === kk && Qk.push(hk);
        for (let hk = this.ready.length - 1; hk >= 0; hk--) {
          const {
            key: mk,
            id: Gk
          } = this.ready[hk];
          mk.kind === jk.Glb && mk.word === kk && (this.ready.splice(hk, 1), null !== Gk && (this.answered.delete(Gk), this.release(Gk)), Qk.push(mk))
        }
        this.loadAgain(Qk)
      }
      onEvent(kk) {
        if (this.Xe) return;
        const mk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
        for (let Gk = 0; Gk + 8 <= kk.byteLength; Gk += 8) {
          const kk = mk.getUint8(Gk),
            Qk = mk.getUint32(Gk + 4, !0);
          if (kk === Zk) {
            this.answered.delete(Qk), this.release(Qk);
            continue
          }
          const hk = {
            kind: mk.getUint8(Gk + 1),
            index: mk.getUint8(Gk + 2),
            word: Qk
          };
          kk === Jk ? this.want(hk) : kk === dk && this.loading.delete(lk(hk))
        }
      }
      reload(kk, mk) {
        const Gk = Gk => kk.includes(Gk.kind) && (void 0 === mk || mk(Gk)),
          Qk = new Map;
        for (const hk of this.answered.values()) Gk(hk) && Qk.set(lk(hk), hk);
        for (const [hk, {
            key: ck
          }] of this.loading) Gk(ck) && Qk.set(hk, ck);
        this.loadAgain(Qk.values())
      }
      loadAgain(kk) {
        for (const mk of kk) this.loading.delete(lk(mk)), this.want(mk)
      }
      drain(kk) {
        if (null !== kk)
          for (; this.ready.length > 0;) {
            if (!kk(Hk, 0, this.ready[0].record)) return;
            this.ready.shift()
          }
      }
      dispose() {
        this.Xe = !0, this.loading.clear(), this.ready.length = 0;
        for (const kk of this.answered.keys()) this.release(kk);
        this.answered.clear()
      }
      want(kk) {
        const mk = lk(kk);
        if (this.loading.has(mk)) return;
        const Gk = {
          key: kk
        };
        this.loading.set(mk, Gk), this.loadKey(kk).then((Qk => {
          this.Xe || this.loading.get(mk) !== Gk ? this.release(Qk.id) : (this.loading.delete(mk), this.answered.set(Qk.id, kk), this.ready.push({
            record: qk(kk, nk, Qk),
            key: kk,
            id: Qk.id
          }))
        }), (Qk => {
          if (this.Xe || this.loading.get(mk) !== Gk) return;
          this.loading.delete(mk), this.onFailure({
            key: kk,
            error: Qk
          });
          const hk = Qk instanceof xk.f && "decode" === Qk.stage ? ek : Xk;
          this.ready.push({
            record: qk(kk, hk, null),
            key: kk,
            id: null
          })
        }))
      }
      async loadKey(kk) {
        switch (kk.kind) {
          case jk.Glb:
            return this.load(await this.glbImage(kk), "none");
          case jk.LifeformAtlas:
            return this.load(pk(await this.sources.lifeformAtlasUrl(kk.word), kk), "none", !0);
          case jk.ArmourAtlas:
            return this.load(pk(await this.sources.armourAtlasUrl(), kk), "none");
          case jk.Cape:
            return this.load(pk(await this.sources.capeUrl(kk.word), kk), "none");
          case jk.AttachmentImage:
            return this.load(pk(await this.sources.attachmentImageUrl(kk.word), kk), "none");
          case jk.GroupAtlas:
            return this.load(pk(await this.sources.groupAtlasUrl(kk.word), kk), "none");
          case jk.BlockImage:
            return this.load(pk(await this.sources.blockImageUrl(kk.word), kk), "none");
          case jk.Particle: {
            const mk = await (kk.index === Mk.Item ? this.sources.particleItemUrl(kk.word) : this.sources.particleTextureUrl(kk.word));
            return this.load(pk(mk, kk), "flipY")
          }
          case jk.GreyscaleArmour:
            return this.greyscaleArmour.load(kk.index, kk.word);
          default:
            throw new xk.f("fetch", `image kind ${kk.kind}`, {
              cause: null
            })
        }
      }
      async glbImage(kk) {
        var mk;
        let Gk = this.glbImages.get(kk.word);
        if (void 0 === Gk) {
          const mk = this.glbTakenCount.get(kk.word),
            Qk = pk(await this.sources.glbUrl(kk.word), kk);
          try {
            Gk = Lk(await this.fetchFile(Qk))
          } catch (hk) {
            throw new xk.f("fetch", Qk, {
              cause: hk
            })
          }
          this.glbTakenCount.get(kk.word) === mk && this.glbImages.set(kk.word, Gk)
        }
        const Qk = null === (mk = Gk) || void 0 === mk ? void 0 : mk[kk.index];
        if (!Qk) throw new xk.f("decode", `image ${kk.index} of file ${2147483647&kk.word}`, {
          cause: null
        });
        return Qk
      }
    }

    function lk(kk) {
      let {
        kind: mk,
        index: Gk,
        word: Qk
      } = kk;
      return `${mk}:${Gk}:${Qk}`
    }

    function pk(kk, mk) {
      if (null === kk) throw new xk.f("fetch", `no URL for image ${lk(mk)}`, {
        cause: null
      });
      return kk
    }

    function qk(kk, mk, Gk) {
      var Qk, hk, ck;
      const xk = new Uint8Array(16),
        Hk = new DataView(xk.buffer);
      return Hk.setUint8(0, kk.kind), Hk.setUint8(1, kk.index), Hk.setUint8(2, mk), Hk.setUint32(4, kk.word, !0), Hk.setUint32(8, null !== (Qk = null === Gk || void 0 === Gk ? void 0 : Gk.id) && void 0 !== Qk ? Qk : 0, !0), Hk.setUint16(12, Math.min(null !== (hk = null === Gk || void 0 === Gk ? void 0 : Gk.width) && void 0 !== hk ? hk : 0, 65535), !0), Hk.setUint16(14, Math.min(null !== (ck = null === Gk || void 0 === Gk ? void 0 : Gk.height) && void 0 !== ck ? ck : 0, 65535), !0), xk
    }
    const Ck = 1179937895,
      Rk = 1313821514,
      Pk = 5130562;

    function Lk(kk) {
      var mk;
      const Gk = new DataView(kk.buffer, kk.byteOffset, kk.byteLength);
      if (kk.byteLength < 20 || Gk.getUint32(0, !0) !== Ck || Gk.getUint32(16, !0) !== Rk) return [];
      let Qk, hk = 20 + Gk.getUint32(12, !0);
      try {
        Qk = JSON.parse((new TextDecoder).decode(kk.subarray(20, hk)))
      } catch {
        return []
      }
      for (; hk + 8 <= kk.byteLength && Gk.getUint32(hk + 4, !0) !== Pk;) hk += 8 + Gk.getUint32(hk, !0);
      const ck = null !== (mk = Qk.images) && void 0 !== mk ? mk : [];
      if (0 === ck.length || hk + 8 > kk.byteLength) return ck.map((() => null));
      const xk = kk.subarray(hk + 8, Math.min(kk.byteLength, hk + 8 + Gk.getUint32(hk, !0)));
      return ck.map((kk => {
        var mk, Gk, hk;
        const ck = void 0 === kk.bufferView || null === (mk = Qk.bufferViews) || void 0 === mk ? void 0 : mk[kk.bufferView];
        if (!ck || 0 !== (null !== (Gk = ck.buffer) && void 0 !== Gk ? Gk : 0) || void 0 === ck.byteLength) return null;
        const Hk = null !== (hk = ck.byteOffset) && void 0 !== hk ? hk : 0,
          Jk = Hk + ck.byteLength;
        return Jk <= xk.byteLength ? xk.slice(Hk, Jk) : null
      }))
    }
  },
  44269: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => Zk,
      f: () => ck,
      h: () => jk,
      l: () => xk
    });
    var Qk = Gk(44214),
      hk = Gk(41851);
    const ck = new class {
      constructor() {
        this.page = null, this.session = void 0, this.follower = null, this.isWanted = !1, this.listeners = new Set, this.pageListeners = new Set, this.wantedListeners = new Set
      }
      get current() {
        return void 0 === this.session ? this.page : this.session
      }
      setPageFiles(kk) {
        this.change((() => {
          this.page = kk
        }))
      }
      setSessionFiles(kk) {
        const mk = void 0 !== this.session && void 0 === kk;
        if (this.change((() => {
            this.session = kk
          })), mk)
          for (const Gk of [...this.pageListeners]) Gk()
      }
      showsPage() {
        return void 0 === this.session
      }
      onPageShown(kk) {
        return this.pageListeners.add(kk), () => {
          this.pageListeners.delete(kk)
        }
      }
      setFollower(kk) {
        this.follower = kk, this.startFollower()
      }
      wanted() {
        this.isWanted = !0;
        for (const kk of [...this.wantedListeners]) kk();
        this.startFollower()
      }
      onWanted(kk) {
        return this.wantedListeners.add(kk), () => {
          this.wantedListeners.delete(kk)
        }
      }
      onChange(kk) {
        return this.listeners.add(kk), () => {
          this.listeners.delete(kk)
        }
      }
      startFollower() {
        const kk = this.follower;
        this.isWanted && null !== kk && (this.follower = null, kk((() => {
          this.follower = kk
        })))
      }
      change(kk) {
        const mk = this.current;
        if (kk(), this.current !== mk)
          for (const Gk of this.listeners) Gk()
      }
    };

    function xk(kk, mk) {
      return {
        ...kk,
        armourAtlasUrl: () => {
          var Gk, Qk;
          return null !== (Gk = null === (Qk = mk()) || void 0 === Qk ? void 0 : Qk.armourAtlasUrl()) && void 0 !== Gk ? Gk : kk.armourAtlasUrl()
        },
        lifeformAtlasUrl: Gk => Jk(mk(), (kk => kk.LIFEFORM_ATLAS_PATHS[Gk]), (() => kk.lifeformAtlasUrl(Gk))),
        groupAtlasUrl: Gk => Jk(mk(), (kk => kk.GROUP_ATLAS_PATHS[Gk]), (() => kk.groupAtlasUrl(Gk))),
        particleItemUrl: Qk => dk(mk(), (async () => {
          const kk = await Gk.e(51).then((() => Gk(55429))).catch((() => null));
          return (null === kk || void 0 === kk ? void 0 : kk.particleItemSprite(Qk)) || null
        }), (() => kk.particleItemUrl(Qk))),
        blockImageUrl: Gk => dk(mk(), (async () => {
          var kk, mk;
          return null !== (kk = null === (mk = await Hk()) || void 0 === mk ? void 0 : mk.blockImageName(Gk)) && void 0 !== kk ? kk : null
        }), (() => kk.blockImageUrl(Gk)))
      }
    }

    function Hk() {
      return (0, hk.p)().catch((() => null))
    }

    function Jk(kk, mk, Gk) {
      return dk(kk, (async () => {
        var kk;
        const Gk = await Hk(),
          Qk = null === Gk ? null : mk(Gk),
          hk = null !== (kk = null === Qk || void 0 === Qk ? void 0 : Qk.slice(Qk.lastIndexOf("/") + 1)) && void 0 !== kk ? kk : null;
        return "Player_Atlas" === hk ? null : hk
      }), Gk)
    }
    async function dk(kk, mk, Gk) {
      if (null !== kk) {
        const Gk = await mk(),
          Qk = null === Gk ? null : kk.textureUrl(Gk);
        if (null !== Qk) return Qk
      }
      return Gk()
    }
    const Zk = 0;

    function jk(kk) {
      const mk = [Qk.f.ArmourAtlas, Qk.f.LifeformAtlas, Qk.f.GroupAtlas, Qk.f.BlockImage, Qk.f.Particle];
      kk.reload(mk, (kk => {
        switch (kk.kind) {
          case Qk.f.Particle:
            return kk.index === Qk.h.Item;
          case Qk.f.LifeformAtlas:
            return kk.word !== Zk;
          default:
            return !0
        }
      }))
    }
  },
  44141: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Qk,
      e: () => Hk,
      f: () => hk,
      h: () => ck
    });
    const Qk = 1e3;

    function hk() {
      Jk((() => {
        window.location.reload()
      }))
    }

    function ck() {
      return new Promise((() => {}))
    }

    function xk(kk) {
      Jk((() => {
        window.location.replace(kk(window.location.href))
      }))
    }

    function Hk(kk) {
      Promise.resolve().then((() => Gk(119))).then((mk => {
        let {
          currentUrl: Gk
        } = mk;
        xk((() => Gk.mergeSearchParamsInto(kk)))
      }), (() => {
        xk((() => kk))
      }))
    }

    function Jk(kk) {
      null !== window.onbeforeunload ? Promise.resolve().then((() => Gk(2300))).then((mk => {
        let {
          prepareForUnloadWithoutConfirmation: Gk
        } = mk;
        try {
          Gk()
        } catch (Qk) {
          console.warn("[bloxd-wasm-client] prepareForUnloadWithoutConfirmation threw: leaving plainly", Qk), window.onbeforeunload = null
        }
        kk()
      }), (() => {
        window.onbeforeunload = null, kk()
      })) : kk()
    }
  },
  41450: (kk, mk, Gk) => {
    Gk.d(mk, {
      B: () => Ik,
      F: () => Tk,
      G: () => Rk,
      I: () => Lk,
      d: () => Dk,
      h: () => pk,
      k: () => uk,
      n: () => ik,
      q: () => Ck,
      t: () => Pk,
      v: () => qk,
      x: () => ak
    });
    var Qk = Gk(7163);
    const hk = 30,
      ck = 4,
      xk = 10,
      Hk = 5,
      Jk = 3;
    let dk = 0,
      Zk = [],
      jk = !1,
      Mk = !1,
      nk = null,
      ek = !1,
      Xk = Number.NEGATIVE_INFINITY,
      Uk = [],
      gk = [],
      lk = [];

    function pk() {
      0 === dk && (jk = !1, Mk = !1, nk = null, ek = !1), dk++;
      let kk = !1;
      return () => {
        kk || (kk = !0, dk--)
      }
    }

    function qk() {
      var kk;
      let mk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : hk,
        Gk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      dk + Zk.length === 0 && (jk = !1);
      const Qk = {
        fps: mk,
        costAware: null !== (kk = Gk.costAware) && void 0 !== kk && kk
      };
      return Qk.costAware && !Zk.some(vk) && (gk = []), Zk.push(Qk), () => {
        const kk = Zk.indexOf(Qk);
        kk >= 0 && Zk.splice(kk, 1)
      }
    }

    function Ck(kk) {
      kk && !Mk && (Mk = !0, nk = performance.now())
    }

    function Rk() {
      return nk
    }

    function Pk(kk) {
      ek = kk
    }

    function Lk() {
      return ek
    }

    function ik(kk) {
      jk = kk
    }

    function Ik() {
      return dk > 0
    }

    function Tk(kk) {
      if ((0, Qk.b)(kk), dk + Zk.length > 0) {
        const mk = Sk() ? gk.length < Jk ? 0 : Math.min(...gk) : 0;
        if (jk || kk - Xk < function(kk, mk) {
            return Math.max(1e3 / kk, xk * mk)
          }(Math.min(dk > 0 ? hk : 1 / 0, ...Zk.map((kk => kk.fps))), mk) - ck) return !1
      }
      return Xk = kk, !0
    }

    function vk(kk) {
      return kk.costAware
    }

    function Sk() {
      return 0 === dk && Zk.length > 0 && Zk.every(vk)
    }

    function uk() {
      const kk = {
        draws: 0,
        costMs: 0,
        maxMs: 0
      };
      return lk.push(kk), () => (lk = lk.filter((mk => mk !== kk)), kk)
    }

    function Dk(kk) {
      return Uk.push(kk), () => {
        Uk = Uk.filter((mk => mk !== kk))
      }
    }

    function ak(kk) {
      Sk() && (gk.push(kk), gk.length > Hk && gk.shift());
      for (const Qk of lk) Qk.draws++, Qk.costMs += kk, Qk.maxMs = Math.max(Qk.maxMs, kk);
      if (0 === Uk.length) return;
      const mk = Uk;
      Uk = [];
      for (const Qk of mk) try {
        Qk()
      } catch (Gk) {
        console.warn("[bloxd-previews] an after-draw callback threw", Gk)
      }
    }
  },
  44278: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ck
    });
    var Qk = Gk(44283),
      hk = Gk(44269);
    const ck = new class {
      constructor(kk) {
        this.pack = kk, this.game = void 0, this.settle = null, this.hold = null, this.endedWhileHeld = !1, this.gameListeners = new Set, kk.onWanted((() => {
          this.release()
        }))
      }
      setGame(kk) {
        if (void 0 === kk && null !== this.hold) return void(this.endedWhileHeld = !0);
        this.hold = null, this.endedWhileHeld = !1;
        const mk = this.inGame();
        if (this.game = kk, this.update(), this.inGame() !== mk)
          for (const Gk of this.gameListeners) Gk()
      }
      inGame() {
        return void 0 !== this.game
      }
      onGameChange(kk) {
        return this.gameListeners.add(kk), () => {
          this.gameListeners.delete(kk)
        }
      }
      unwantedLeave(kk) {
        kk && void 0 !== this.game ? this.hold = {
          game: this.game
        } : this.release()
      }
      rejoinHold() {
        return this.hold
      }
      releaseHold(kk) {
        null !== kk && kk === this.hold && this.release()
      }
      release() {
        if (null === this.hold) return;
        const kk = this.endedWhileHeld;
        this.hold = null, this.endedWhileHeld = !1, kk && this.setGame(void 0)
      }
      setSettled(kk) {
        this.settle = kk, this.update()
      }
      update() {
        void 0 === this.game ? this.pack.setSessionFiles(void 0) : null !== this.settle && (0, Qk.d)(this.settle.state, this.game) && this.pack.setSessionFiles(this.settle.files)
      }
    }(hk.f)
  },
  44263: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v+LFy8yvH//noGXl/ccuq8A/vQKd00yOdIAAAAASUVORK5CYII="
  },
  44243: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAALUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMnBzczN8/PjxHLLPAORwCnfkvOdNAAAAAElFTkSuQmCC"
  },
  44250: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  },
  44234: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAANUlEQVQYGWM8CwQMeAATHjmw1JBQAHLp/wMHDvy/ePHi/4CAgP937tz5Ly6u+5/P3uw/KAgAgjwWhHm22JoAAAAASUVORK5CYII="
  },
  44259: kk => {
    kk.exports = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAgAAAAICAYAAADED76LAAAAKUlEQVQYGWM8CwQMeAATHjmw1JBQwAh06v8DBw4wCAoKMvz58+ccuq8A8vQKd2AxC9MAAAAASUVORK5CYII="
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);