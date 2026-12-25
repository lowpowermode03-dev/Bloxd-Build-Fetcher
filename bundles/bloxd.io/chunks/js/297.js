export const id = 297;
export const ids = [297];
export const modules = {
  39597: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => St,
      d: () => Nt
    });
    var kt = Bt(6415);

    function St() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const tt = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const rt = new BroadcastChannel(kt.n);
        rt.postMessage({
          stored: tt
        }), rt.close()
      } catch {
        return null
      }
      return tt
    }

    function Nt(tt) {
      const rt = "object" === typeof tt && null !== tt ? tt.stored : null;
      return "string" === typeof rt ? rt : null
    }
  },
  39592: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => gt,
      f: () => St,
      j: () => Nt
    });
    var kt = Bt(6415);
    async function St(tt, rt, Bt) {
      let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Nt = gt(await tt.getItem(kt.h, rt));
      if (null === Nt || St()) return null;
      const Lt = await tt.getItem(kt.l, rt);
      return St() ? null : (await async function(tt) {
        await Promise.all([tt.removeItem(kt.h), tt.removeItem(kt.l)])
      }(tt).catch(Bt), {
        pack: Nt,
        source: "string" === typeof Lt ? Lt : null
      })
    }

    function Nt(tt) {
      return (0, kt.s)() ? Promise.resolve(null) : St(tt, !1, (tt => {
        console.error("Error removing temporary texture pack: ", tt)
      }), kt.s)
    }

    function gt(tt) {
      if ("object" !== typeof tt || null === tt) return null;
      const rt = tt.metaData;
      return "object" !== typeof rt || null === rt || "string" !== typeof rt.id ? null : tt
    }
  },
  55430: (tt, rt, Bt) => {
    function kt(tt) {
      return null === tt.gameSource ? "player" : "customGame"
    }
    Bt.d(rt, {
      e: () => Nt,
      f: () => it,
      i: () => Mt,
      k: () => kt
    });
    const St = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Nt(tt) {
      return "" === tt || "string" === typeof tt && St.test(tt)
    }

    function gt(tt) {
      return "object" === typeof tt && null !== tt && ("earth" === tt.type || Object.entries(tt).every((tt => {
        let [rt, Bt] = tt;
        return "type" === rt || Nt(Bt)
      })))
    }
    const Lt = /(?:src|image|image-set|cross-fade)\(/i,
      Yt = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Dt = /url\(/gi,
      dt = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      xt = new Set([...dt.map((tt => new URL(tt).origin)), "https://fonts.gstatic.com"]),
      nt = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Ut(tt) {
      var rt, Bt;
      if (tt.includes("\\") || Lt.test(tt)) return !0;
      const kt = [...tt.matchAll(Yt)];
      return kt.length !== (null !== (rt = null === (Bt = tt.match(Dt)) || void 0 === Bt ? void 0 : Bt.length) && void 0 !== rt ? rt : 0) || !kt.every((tt => {
        var rt, Bt, kt;
        let {
          groups: St
        } = tt;
        return function(tt) {
          try {
            return dt.every((rt => {
              const Bt = new URL(tt, rt);
              return "data:" === Bt.protocol || xt.has(Bt.origin) || nt.has(Bt.href)
            }))
          } catch {
            return !1
          }
        }(null !== (rt = null !== (Bt = null !== (kt = null === St || void 0 === St ? void 0 : St.doubleQuoted) && void 0 !== kt ? kt : null === St || void 0 === St ? void 0 : St.singleQuoted) && void 0 !== Bt ? Bt : null === St || void 0 === St ? void 0 : St.unquoted) && void 0 !== rt ? rt : "")
      }))
    }

    function Mt(tt) {
      var rt, Bt, kt, St, Lt, Yt, Dt;
      const dt = [...Object.values(null !== (rt = tt.textureOverrides) && void 0 !== rt ? rt : {}), ...Object.values(null !== (Bt = tt.modelOverrides) && void 0 !== Bt ? Bt : {})],
        xt = [...Object.values(null !== (kt = null === (St = tt.customCss) || void 0 === St ? void 0 : St.fontFaces) && void 0 !== kt ? kt : {}), ...Object.values(null !== (Lt = null === (Yt = tt.customCss) || void 0 === Yt ? void 0 : Yt.classStyles) && void 0 !== Lt ? Lt : {})].flatMap((tt => Object.values(null !== tt && void 0 !== tt ? tt : {})));
      return !dt.every(Nt) || !Object.values(null !== (Dt = tt.skyBoxes) && void 0 !== Dt ? Dt : {}).every(gt) || xt.some((tt => "string" === typeof tt && Ut(tt)))
    }

    function it(tt, rt) {
      if (null === tt || "player" === rt || !Mt(tt)) return tt;
      const Bt = {
        ...tt
      };
      return tt.textureOverrides && (Bt.textureOverrides = ft(tt.textureOverrides, Nt, "texture")), tt.modelOverrides && (Bt.modelOverrides = ft(tt.modelOverrides, Nt, "model")), tt.skyBoxes && (Bt.skyBoxes = ft(tt.skyBoxes, gt, "sky")), tt.customCss && (Bt.customCss = function(tt) {
        const rt = tt => ft(tt, (tt => "string" === typeof tt && !Ut(tt)), "CSS"),
          {
            fontFaces: Bt,
            classStyles: kt
          } = Wt(tt) ? tt : {},
          St = {};
        for (const [Nt, gt] of Object.entries(Wt(kt) ? kt : {})) St[Nt] = rt(gt);
        return {
          fontFaces: (Array.isArray(Bt) ? Bt : []).map(rt),
          classStyles: St
        }
      }(tt.customCss)), Bt
    }

    function Wt(tt) {
      return "object" === typeof tt && null !== tt && !Array.isArray(tt)
    }

    function ft(tt, rt, Bt) {
      const kt = Object.entries(Wt(tt) ? tt : {}),
        St = kt.filter((tt => {
          let [, Bt] = tt;
          return !rt(Bt)
        }));
      if (St.length > 0) {
        const tt = St.map((tt => {
          let [rt] = tt;
          return rt
        }));
        console.warn(`Ignoring a custom game texture pack's ${Bt} files that name another site: ${tt.join(", ")}`)
      }
      return Object.fromEntries(kt.filter((tt => {
        let [, Bt] = tt;
        return rt(Bt)
      })))
    }
  },
  55433: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Mt,
      f: () => Zt,
      g: () => Kt
    });
    var kt = Bt(153),
      St = Bt(3013),
      Nt = Bt(6406),
      gt = Bt(6415),
      Lt = Bt(39597),
      Yt = Bt(39592),
      Dt = Bt(55430),
      dt = Bt(44337),
      xt = Bt(44316),
      nt = Bt(8344);
    const Ut = {
      pack: null,
      gameSource: null
    };
    class Mt {
      constructor(tt) {
        this.host = tt, this.ready = void 0, this.state = Ut, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.nM = !1, (0, gt.q)(), this.ready = this.readStored()
      }
      readyWithin(tt) {
        return Promise.race([this.ready, new Promise((rt => {
          setTimeout(rt, tt)
        }))])
      }
      current() {
        return this.state
      }
      playerState() {
        return {
          pack: this.playerPack,
          gameSource: null
        }
      }
      onPlayerPackChange(tt) {
        return this.ownListeners.add(tt), () => {
          this.ownListeners.delete(tt)
        }
      }
      isUsingCustomGameTexturePack(tt) {
        return (0, xt.g)(this.state, tt)
      }
      setGamePackConfirm(tt) {
        this.confirmGamePack = tt
      }
      subscribe(tt) {
        return this.listeners.set(tt, null), this.ready.then((() => {
          this.deliver(tt)
        })), () => {
          this.listeners.delete(tt)
        }
      }
      async setPlayerPack(tt) {
        const rt = Wt(tt) ? null : tt;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(rt), this.change({
          pack: rt,
          gameSource: null
        }, !1);
        const Bt = await this.storePlayerPack(rt);
        return Bt && this.announce(), Bt
      }
      async packForGame(tt, rt, Bt) {
        let St = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Bt && void 0 !== Bt ? Bt : performance.now() + dt.d) - performance.now()));
        const Nt = ++this.picks,
          gt = () => this.nM || this.picks !== Nt || !St(),
          Lt = () => {
            this.nM || this.picks !== Nt || St() || this.usePlayerPack()
          },
          Yt = (0, kt.j)(tt) ? (0, kt.u)(tt) : null;
        if (null === Yt) return void this.usePlayerPack();
        let xt = null,
          Ut = null;
        const Mt = function(tt) {
          let rt;
          const Bt = new Promise(((Bt, kt) => {
            rt = setTimeout((() => {
              kt(new Error(`no answer in ${tt} ms`))
            }), tt)
          }));
          return Bt.catch((() => {})), {
            passed: Bt,
            clear: () => {
              clearTimeout(rt)
            }
          }
        }(2e4);
        try {
          const tt = await Promise.race([rt.packKey(Yt), Mt.passed]);
          if (null !== tt && this.onGamePack && this.state.gameSource === tt) return void Lt();
          if (null !== tt && tt === this.skippedKey) return void(this.nM || this.picks !== Nt || this.usePlayerPack());
          xt = null === tt ? null : await Promise.race([it(Yt, tt, rt), Mt.passed])
        } catch (Kt) {
          const tt = !this.nM && this.picks === Nt && this.holdsOtherGamePack(Yt);
          this.host.warn(`the texture pack of ${Yt} didn't load: ${tt?"the player's own shows":"the pack in play stays"}`, Kt), tt && this.usePlayerPack(), Lt(), Ut = {
            error: Kt
          }
        } finally {
          Mt.clear()
        }
        if (null !== Ut) return void(gt() || this.isUsingCustomGameTexturePack(Yt) || !await this.retryAfterFailure(Yt, Ut.error) || gt() || await this.packForGame(tt, rt, void 0, St));
        if (gt()) return void Lt();
        null !== xt && (0, Dt.i)(xt.pack) && (this.host.warn(`the texture pack of ${Yt} names files on other sites: the player's own shows`, null), xt = null);
        const Wt = null !== xt && null !== this.playerPack && (0, nt.b)(xt.pack, this.playerPack),
          ft = null === xt || Wt || await this.confirmed(xt.pack, Yt) ? null : xt.key;
        gt() ? Lt() : (null !== ft && (this.skippedKey = ft, xt = null), null === xt ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: xt.pack,
          gameSource: xt.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(tt) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(tt)
      }
      async confirmed(tt, rt) {
        const Bt = this.confirmGamePack;
        if (null === Bt) return !0;
        try {
          return await Bt(tt, rt)
        } catch (kt) {
          return this.host.warn(`the texture pack prompt of ${rt} failed: the pack is skipped`, kt), !1
        }
      }
      async retryAfterFailure(tt, rt) {
        var Bt;
        const kt = null === (Bt = this.confirmGamePack) || void 0 === Bt ? void 0 : Bt.failed;
        if (void 0 === kt) return !1;
        try {
          return await kt(tt, rt)
        } catch (rt) {
          return this.host.warn(`the texture pack failure prompt of ${tt} failed: the pack is skipped`, rt), !1
        }
      }
      async readPlayerPack() {
        let tt = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== tt && this.ownAnnouncements.delete(tt)) return;
        await this.ready;
        const rt = this.ownChanges;
        let Bt;
        try {
          Bt = await this.host.store.getItem(gt.d, !0)
        } catch (St) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", St)
        }
        if (this.nM || this.ownChanges !== rt) return;
        const kt = ft(Bt);
        (0, nt.f)(kt, this.playerPack) || (this.ownChanges++, this.setOwn(kt), this.onGamePack || this.change({
          pack: kt,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.nM = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: tt,
          warn: rt
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Yt.f)(tt, !0, (tt => {
          rt("the custom game's texture pack wasn't removed from storage", tt)
        })).then((tt => {
          this.takeOneShot(tt)
        }), (tt => {
          rt("the custom game's texture pack didn't read: the player's own shows", tt)
        })), tt.getItem(gt.d, !0).then((tt => {
          this.takeStoredOwn(tt)
        }), (tt => {
          rt("the stored texture pack didn't read: the default pack shows", tt), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(tt) {
        var rt;
        null === tt || this.nM || this.changes > 0 || this.picks > 0 || ((0, Dt.i)(tt.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: tt.pack,
          gameSource: null !== (rt = tt.source) && void 0 !== rt ? rt : ""
        }))
      }
      takeStoredOwn(tt) {
        if (this.playerPicked || this.nM) return;
        if (this.ownChanges++, this.setOwn(ft(tt)), this.onGamePack) return;
        const rt = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = rt : this.change(rt, !1)
      }
      async update() {
        const tt = this.playerPack,
          rt = null === tt || void 0 === tt ? void 0 : tt.metaData.id;
        if (!tt || !rt || !this.host.fetchLatest || rt === St.d || rt === St.t.CUSTOM) return;
        const Bt = St.u[rt];
        if (void 0 === Bt || tt.metaData.version >= Bt) return;
        let kt;
        try {
          kt = ft(await this.host.fetchLatest(rt))
        } catch (Nt) {
          return void this.host.warn(`texture pack ${rt} didn't update to version ${Bt}`, Nt)
        }
        null === kt || this.nM || this.playerPack !== tt || (this.ownChanges++, this.setOwn(kt), this.onGamePack || this.change({
          pack: kt,
          gameSource: null
        }, !1), await this.storePlayerPack(kt) && this.announce())
      }
      announce() {
        const tt = (0, Lt.b)();
        null !== tt && this.ownAnnouncements.add(tt)
      }
      setOwn(tt) {
        this.playerPack = tt;
        for (const Bt of [...this.ownListeners]) try {
          Bt()
        } catch (rt) {
          this.host.warn("a texture pack listener threw", rt)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(tt) {
        try {
          return null === tt ? (await this.host.store.removeItem(gt.d), !0) : await this.host.store.setItem(gt.d, tt)
        } catch (rt) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", rt), !1
        }
      }
      change(tt, rt) {
        if (!this.nM) {
          this.changes++, this.onGamePack = rt, this.state = tt;
          for (const tt of [...this.listeners.keys()]) this.deliver(tt)
        }
      }
      deliver(tt) {
        if (!this.nM && this.listeners.has(tt) && this.listeners.get(tt) !== this.state) {
          this.listeners.set(tt, this.state);
          try {
            tt(this.state)
          } catch (rt) {
            this.host.warn("a texture pack listener threw", rt)
          }
        }
      }
    }
    async function it(tt, rt, Bt) {
      const kt = (0, Yt.d)(await Bt.fetchPack(rt));
      if (null !== kt) return {
        pack: kt,
        key: rt
      };
      const St = await Bt.packKey(tt);
      if (null === St) return null;
      const Nt = (0, Yt.d)(await Bt.fetchPack(St));
      if (null === Nt) throw new Error(`no texture pack at ${St}`);
      return {
        pack: Nt,
        key: St
      }
    }

    function Wt(tt) {
      return null === tt || tt.metaData.id === St.d
    }

    function ft(tt) {
      const rt = (0, Yt.d)(tt);
      return Wt(rt) ? null : rt
    }
    async function Kt(tt) {
      let rt = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Nt.e;
      if (null === tt.pack) return null;
      const {
        packAssets: kt
      } = await Bt.e(62).then((() => Bt(66206)));
      return kt(tt, rt)
    }

    function Zt(tt) {
      const rt = (0, gt.w)();
      return null === rt ? () => {} : (rt.onmessage = rt => {
        tt.readPlayerPack((0, Lt.d)(rt.data))
      }, () => {
        rt.close()
      })
    }
  }
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);