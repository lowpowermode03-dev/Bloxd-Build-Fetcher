export const id = 297;
export const ids = [297];
export const modules = {
  39375: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => hk,
      e: () => ck
    });
    var Qk = Gk(6264);

    function hk() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const kk = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const mk = new BroadcastChannel(Qk.m);
        mk.postMessage({
          stored: kk
        }), mk.close()
      } catch {
        return null
      }
      return kk
    }

    function ck(kk) {
      const mk = "object" === typeof kk && null !== kk ? kk.stored : null;
      return "string" === typeof mk ? mk : null
    }
  },
  39367: (kk, mk, Gk) => {
    Gk.d(mk, {
      d: () => xk,
      h: () => hk,
      i: () => ck
    });
    var Qk = Gk(6264);
    async function hk(kk, mk, Gk) {
      let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const ck = xk(await kk.getItem(Qk.g, mk));
      if (null === ck || hk()) return null;
      const Hk = await kk.getItem(Qk.k, mk);
      return hk() ? null : (await async function(kk) {
        await Promise.all([kk.removeItem(Qk.g), kk.removeItem(Qk.k)])
      }(kk).catch(Gk), {
        pack: ck,
        source: "string" === typeof Hk ? Hk : null
      })
    }

    function ck(kk) {
      return (0, Qk.s)() ? Promise.resolve(null) : hk(kk, !1, (kk => {
        console.error("Error removing temporary texture pack: ", kk)
      }), Qk.s)
    }

    function xk(kk) {
      if ("object" !== typeof kk || null === kk) return null;
      const mk = kk.metaData;
      return "object" !== typeof mk || null === mk || "string" !== typeof mk.id ? null : kk
    }
  },
  55380: (kk, mk, Gk) => {
    function Qk(kk) {
      return null === kk.gameSource ? "player" : "customGame"
    }
    Gk.d(mk, {
      b: () => ck,
      d: () => Xk,
      g: () => ek,
      i: () => Qk
    });
    const hk = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function ck(kk) {
      return "" === kk || "string" === typeof kk && hk.test(kk)
    }

    function xk(kk) {
      return "object" === typeof kk && null !== kk && ("earth" === kk.type || Object.entries(kk).every((kk => {
        let [mk, Gk] = kk;
        return "type" === mk || ck(Gk)
      })))
    }
    const Hk = /(?:src|image|image-set|cross-fade)\(/i,
      Jk = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      dk = /url\(/gi,
      Zk = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      jk = new Set([...Zk.map((kk => new URL(kk).origin)), "https://fonts.gstatic.com"]),
      Mk = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function nk(kk) {
      var mk, Gk;
      if (kk.includes("\\") || Hk.test(kk)) return !0;
      const Qk = [...kk.matchAll(Jk)];
      return Qk.length !== (null !== (mk = null === (Gk = kk.match(dk)) || void 0 === Gk ? void 0 : Gk.length) && void 0 !== mk ? mk : 0) || !Qk.every((kk => {
        var mk, Gk, Qk;
        let {
          groups: hk
        } = kk;
        return function(kk) {
          try {
            return Zk.every((mk => {
              const Gk = new URL(kk, mk);
              return "data:" === Gk.protocol || jk.has(Gk.origin) || Mk.has(Gk.href)
            }))
          } catch {
            return !1
          }
        }(null !== (mk = null !== (Gk = null !== (Qk = null === hk || void 0 === hk ? void 0 : hk.doubleQuoted) && void 0 !== Qk ? Qk : null === hk || void 0 === hk ? void 0 : hk.singleQuoted) && void 0 !== Gk ? Gk : null === hk || void 0 === hk ? void 0 : hk.unquoted) && void 0 !== mk ? mk : "")
      }))
    }

    function ek(kk) {
      var mk, Gk, Qk, hk, Hk, Jk, dk;
      const Zk = [...Object.values(null !== (mk = kk.textureOverrides) && void 0 !== mk ? mk : {}), ...Object.values(null !== (Gk = kk.modelOverrides) && void 0 !== Gk ? Gk : {})],
        jk = [...Object.values(null !== (Qk = null === (hk = kk.customCss) || void 0 === hk ? void 0 : hk.fontFaces) && void 0 !== Qk ? Qk : {}), ...Object.values(null !== (Hk = null === (Jk = kk.customCss) || void 0 === Jk ? void 0 : Jk.classStyles) && void 0 !== Hk ? Hk : {})].flatMap((kk => Object.values(null !== kk && void 0 !== kk ? kk : {})));
      return !Zk.every(ck) || !Object.values(null !== (dk = kk.skyBoxes) && void 0 !== dk ? dk : {}).every(xk) || jk.some((kk => "string" === typeof kk && nk(kk)))
    }

    function Xk(kk, mk) {
      if (null === kk || "player" === mk || !ek(kk)) return kk;
      const Gk = {
        ...kk
      };
      return kk.textureOverrides && (Gk.textureOverrides = gk(kk.textureOverrides, ck, "texture")), kk.modelOverrides && (Gk.modelOverrides = gk(kk.modelOverrides, ck, "model")), kk.skyBoxes && (Gk.skyBoxes = gk(kk.skyBoxes, xk, "sky")), kk.customCss && (Gk.customCss = function(kk) {
        const mk = kk => gk(kk, (kk => "string" === typeof kk && !nk(kk)), "CSS"),
          {
            fontFaces: Gk,
            classStyles: Qk
          } = Uk(kk) ? kk : {},
          hk = {};
        for (const [ck, xk] of Object.entries(Uk(Qk) ? Qk : {})) hk[ck] = mk(xk);
        return {
          fontFaces: (Array.isArray(Gk) ? Gk : []).map(mk),
          classStyles: hk
        }
      }(kk.customCss)), Gk
    }

    function Uk(kk) {
      return "object" === typeof kk && null !== kk && !Array.isArray(kk)
    }

    function gk(kk, mk, Gk) {
      const Qk = Object.entries(Uk(kk) ? kk : {}),
        hk = Qk.filter((kk => {
          let [, Gk] = kk;
          return !mk(Gk)
        }));
      if (hk.length > 0) {
        const kk = hk.map((kk => {
          let [mk] = kk;
          return mk
        }));
        console.warn(`Ignoring a custom game texture pack's ${Gk} files that name another site: ${kk.join(", ")}`)
      }
      return Object.fromEntries(Qk.filter((kk => {
        let [, Gk] = kk;
        return mk(Gk)
      })))
    }
  },
  55384: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => ek,
      g: () => pk,
      k: () => lk
    });
    var Qk = Gk(757),
      hk = Gk(3021),
      ck = Gk(6252),
      xk = Gk(6264),
      Hk = Gk(39375),
      Jk = Gk(39367),
      dk = Gk(55380),
      Zk = Gk(44298),
      jk = Gk(44283),
      Mk = Gk(8079);
    const nk = {
      pack: null,
      gameSource: null
    };
    class ek {
      constructor(kk) {
        this.host = kk, this.ready = void 0, this.state = nk, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Xe = !1, (0, xk.o)(), this.ready = this.readStored()
      }
      readyWithin(kk) {
        return Promise.race([this.ready, new Promise((mk => {
          setTimeout(mk, kk)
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
      onPlayerPackChange(kk) {
        return this.ownListeners.add(kk), () => {
          this.ownListeners.delete(kk)
        }
      }
      isUsingCustomGameTexturePack(kk) {
        return (0, jk.e)(this.state, kk)
      }
      setGamePackConfirm(kk) {
        this.confirmGamePack = kk
      }
      subscribe(kk) {
        return this.listeners.set(kk, null), this.ready.then((() => {
          this.deliver(kk)
        })), () => {
          this.listeners.delete(kk)
        }
      }
      async setPlayerPack(kk) {
        const mk = Uk(kk) ? null : kk;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(mk), this.change({
          pack: mk,
          gameSource: null
        }, !1);
        const Gk = await this.storePlayerPack(mk);
        return Gk && this.announce(), Gk
      }
      async packForGame(kk, mk, Gk) {
        let hk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Gk && void 0 !== Gk ? Gk : performance.now() + Zk.b) - performance.now()));
        const ck = ++this.picks,
          xk = () => this.Xe || this.picks !== ck || !hk(),
          Hk = () => {
            this.Xe || this.picks !== ck || hk() || this.usePlayerPack()
          },
          Jk = (0, Qk.j)(kk) ? (0, Qk.t)(kk) : null;
        if (null === Jk) return void this.usePlayerPack();
        let jk = null,
          nk = null;
        const ek = function(kk) {
          let mk;
          const Gk = new Promise(((Gk, Qk) => {
            mk = setTimeout((() => {
              Qk(new Error(`no answer in ${kk} ms`))
            }), kk)
          }));
          return Gk.catch((() => {})), {
            passed: Gk,
            clear: () => {
              clearTimeout(mk)
            }
          }
        }(2e4);
        try {
          const kk = await Promise.race([mk.packKey(Jk), ek.passed]);
          if (null !== kk && this.onGamePack && this.state.gameSource === kk) return void Hk();
          if (null !== kk && kk === this.skippedKey) return void(this.Xe || this.picks !== ck || this.usePlayerPack());
          jk = null === kk ? null : await Promise.race([Xk(Jk, kk, mk), ek.passed])
        } catch (lk) {
          const kk = !this.Xe && this.picks === ck && this.holdsOtherGamePack(Jk);
          this.host.warn(`the texture pack of ${Jk} didn't load: ${kk?"the player's own shows":"the pack in play stays"}`, lk), kk && this.usePlayerPack(), Hk(), nk = {
            error: lk
          }
        } finally {
          ek.clear()
        }
        if (null !== nk) return void(xk() || this.isUsingCustomGameTexturePack(Jk) || !await this.retryAfterFailure(Jk, nk.error) || xk() || await this.packForGame(kk, mk, void 0, hk));
        if (xk()) return void Hk();
        null !== jk && (0, dk.g)(jk.pack) && (this.host.warn(`the texture pack of ${Jk} names files on other sites: the player's own shows`, null), jk = null);
        const Uk = null !== jk && null !== this.playerPack && (0, Mk.e)(jk.pack, this.playerPack),
          gk = null === jk || Uk || await this.confirmed(jk.pack, Jk) ? null : jk.key;
        xk() ? Hk() : (null !== gk && (this.skippedKey = gk, jk = null), null === jk ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: jk.pack,
          gameSource: jk.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(kk) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(kk)
      }
      async confirmed(kk, mk) {
        const Gk = this.confirmGamePack;
        if (null === Gk) return !0;
        try {
          return await Gk(kk, mk)
        } catch (Qk) {
          return this.host.warn(`the texture pack prompt of ${mk} failed: the pack is skipped`, Qk), !1
        }
      }
      async retryAfterFailure(kk, mk) {
        var Gk;
        const Qk = null === (Gk = this.confirmGamePack) || void 0 === Gk ? void 0 : Gk.failed;
        if (void 0 === Qk) return !1;
        try {
          return await Qk(kk, mk)
        } catch (mk) {
          return this.host.warn(`the texture pack failure prompt of ${kk} failed: the pack is skipped`, mk), !1
        }
      }
      async readPlayerPack() {
        let kk = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== kk && this.ownAnnouncements.delete(kk)) return;
        await this.ready;
        const mk = this.ownChanges;
        let Gk;
        try {
          Gk = await this.host.store.getItem(xk.e, !0)
        } catch (hk) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", hk)
        }
        if (this.Xe || this.ownChanges !== mk) return;
        const Qk = gk(Gk);
        (0, Mk.f)(Qk, this.playerPack) || (this.ownChanges++, this.setOwn(Qk), this.onGamePack || this.change({
          pack: Qk,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Xe = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: kk,
          warn: mk
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Jk.h)(kk, !0, (kk => {
          mk("the custom game's texture pack wasn't removed from storage", kk)
        })).then((kk => {
          this.takeOneShot(kk)
        }), (kk => {
          mk("the custom game's texture pack didn't read: the player's own shows", kk)
        })), kk.getItem(xk.e, !0).then((kk => {
          this.takeStoredOwn(kk)
        }), (kk => {
          mk("the stored texture pack didn't read: the default pack shows", kk), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(kk) {
        var mk;
        null === kk || this.Xe || this.changes > 0 || this.picks > 0 || ((0, dk.g)(kk.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: kk.pack,
          gameSource: null !== (mk = kk.source) && void 0 !== mk ? mk : ""
        }))
      }
      takeStoredOwn(kk) {
        if (this.playerPicked || this.Xe) return;
        if (this.ownChanges++, this.setOwn(gk(kk)), this.onGamePack) return;
        const mk = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = mk : this.change(mk, !1)
      }
      async update() {
        const kk = this.playerPack,
          mk = null === kk || void 0 === kk ? void 0 : kk.metaData.id;
        if (!kk || !mk || !this.host.fetchLatest || mk === hk.c || mk === hk.o.CUSTOM) return;
        const Gk = hk.s[mk];
        if (void 0 === Gk || kk.metaData.version >= Gk) return;
        let Qk;
        try {
          Qk = gk(await this.host.fetchLatest(mk))
        } catch (ck) {
          return void this.host.warn(`texture pack ${mk} didn't update to version ${Gk}`, ck)
        }
        null === Qk || this.Xe || this.playerPack !== kk || (this.ownChanges++, this.setOwn(Qk), this.onGamePack || this.change({
          pack: Qk,
          gameSource: null
        }, !1), await this.storePlayerPack(Qk) && this.announce())
      }
      announce() {
        const kk = (0, Hk.c)();
        null !== kk && this.ownAnnouncements.add(kk)
      }
      setOwn(kk) {
        this.playerPack = kk;
        for (const Gk of [...this.ownListeners]) try {
          Gk()
        } catch (mk) {
          this.host.warn("a texture pack listener threw", mk)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(kk) {
        try {
          return null === kk ? (await this.host.store.removeItem(xk.e), !0) : await this.host.store.setItem(xk.e, kk)
        } catch (mk) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", mk), !1
        }
      }
      change(kk, mk) {
        if (!this.Xe) {
          this.changes++, this.onGamePack = mk, this.state = kk;
          for (const kk of [...this.listeners.keys()]) this.deliver(kk)
        }
      }
      deliver(kk) {
        if (!this.Xe && this.listeners.has(kk) && this.listeners.get(kk) !== this.state) {
          this.listeners.set(kk, this.state);
          try {
            kk(this.state)
          } catch (mk) {
            this.host.warn("a texture pack listener threw", mk)
          }
        }
      }
    }
    async function Xk(kk, mk, Gk) {
      const Qk = (0, Jk.d)(await Gk.fetchPack(mk));
      if (null !== Qk) return {
        pack: Qk,
        key: mk
      };
      const hk = await Gk.packKey(kk);
      if (null === hk) return null;
      const ck = (0, Jk.d)(await Gk.fetchPack(hk));
      if (null === ck) throw new Error(`no texture pack at ${hk}`);
      return {
        pack: ck,
        key: hk
      }
    }

    function Uk(kk) {
      return null === kk || kk.metaData.id === hk.c
    }

    function gk(kk) {
      const mk = (0, Jk.d)(kk);
      return Uk(mk) ? null : mk
    }
    async function lk(kk) {
      let mk = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ck.c;
      if (null === kk.pack) return null;
      const {
        packAssets: Qk
      } = await Gk.e(61).then((() => Gk(66352)));
      return Qk(kk, mk)
    }

    function pk(kk) {
      const mk = (0, xk.t)();
      return null === mk ? () => {} : (mk.onmessage = mk => {
        kk.readPlayerPack((0, Hk.e)(mk.data))
      }, () => {
        mk.close()
      })
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);