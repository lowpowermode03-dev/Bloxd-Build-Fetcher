export const id = 300;
export const ids = [300];
export const modules = {
  40017: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Vh,
      h: () => kh
    });
    var xh = Bh(6768);

    function Vh() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const hh = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const bh = new BroadcastChannel(xh.n);
        bh.postMessage({
          stored: hh
        }), bh.close()
      } catch {
        return null
      }
      return hh
    }

    function kh(hh) {
      const bh = "object" === typeof hh && null !== hh ? hh.stored : null;
      return "string" === typeof bh ? bh : null
    }
  },
  40010: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Oh,
      e: () => Vh,
      g: () => kh
    });
    var xh = Bh(6768);
    async function Vh(hh, bh, Bh) {
      let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const kh = Oh(await hh.getItem(xh.h, bh));
      if (null === kh || Vh()) return null;
      const vh = await hh.getItem(xh.l, bh);
      return Vh() ? null : (await async function(hh) {
        await Promise.all([hh.removeItem(xh.h), hh.removeItem(xh.l)])
      }(hh).catch(Bh), {
        pack: kh,
        source: "string" === typeof vh ? vh : null
      })
    }

    function kh(hh) {
      return (0, xh.w)() ? Promise.resolve(null) : Vh(hh, !1, (hh => {
        console.error("Error removing temporary texture pack: ", hh)
      }), xh.w)
    }

    function Oh(hh) {
      if ("object" !== typeof hh || null === hh) return null;
      const bh = hh.metaData;
      return "object" !== typeof bh || null === bh || "string" !== typeof bh.id ? null : hh
    }
  },
  56081: (hh, bh, Bh) => {
    function xh(hh) {
      return null === hh.gameSource ? "player" : "customGame"
    }
    Bh.d(bh, {
      b: () => kh,
      d: () => th,
      f: () => Hh,
      i: () => xh
    });
    const Vh = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function kh(hh) {
      return "" === hh || "string" === typeof hh && Vh.test(hh)
    }

    function Oh(hh) {
      return "object" === typeof hh && null !== hh && ("earth" === hh.type || Object.entries(hh).every((hh => {
        let [bh, Bh] = hh;
        return "type" === bh || kh(Bh)
      })))
    }
    const vh = /(?:src|image|image-set|cross-fade)\(/i,
      Zh = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Rh = /url\(/gi,
      nh = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      oh = new Set([...nh.map((hh => new URL(hh).origin)), "https://fonts.gstatic.com"]),
      Wh = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Th(hh) {
      var bh, Bh;
      if (hh.includes("\\") || vh.test(hh)) return !0;
      const xh = [...hh.matchAll(Zh)];
      return xh.length !== (null !== (bh = null === (Bh = hh.match(Rh)) || void 0 === Bh ? void 0 : Bh.length) && void 0 !== bh ? bh : 0) || !xh.every((hh => {
        var bh, Bh, xh;
        let {
          groups: Vh
        } = hh;
        return function(hh) {
          try {
            return nh.every((bh => {
              const Bh = new URL(hh, bh);
              return "data:" === Bh.protocol || oh.has(Bh.origin) || Wh.has(Bh.href)
            }))
          } catch {
            return !1
          }
        }(null !== (bh = null !== (Bh = null !== (xh = null === Vh || void 0 === Vh ? void 0 : Vh.doubleQuoted) && void 0 !== xh ? xh : null === Vh || void 0 === Vh ? void 0 : Vh.singleQuoted) && void 0 !== Bh ? Bh : null === Vh || void 0 === Vh ? void 0 : Vh.unquoted) && void 0 !== bh ? bh : "")
      }))
    }

    function Hh(hh) {
      var bh, Bh, xh, Vh, vh, Zh, Rh;
      const nh = [...Object.values(null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {}), ...Object.values(null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {})],
        oh = [...Object.values(null !== (xh = null === (Vh = hh.customCss) || void 0 === Vh ? void 0 : Vh.fontFaces) && void 0 !== xh ? xh : {}), ...Object.values(null !== (vh = null === (Zh = hh.customCss) || void 0 === Zh ? void 0 : Zh.classStyles) && void 0 !== vh ? vh : {})].flatMap((hh => Object.values(null !== hh && void 0 !== hh ? hh : {})));
      return !nh.every(kh) || !Object.values(null !== (Rh = hh.skyBoxes) && void 0 !== Rh ? Rh : {}).every(Oh) || oh.some((hh => "string" === typeof hh && Th(hh)))
    }

    function th(hh, bh) {
      if (null === hh || "player" === bh || !Hh(hh)) return hh;
      const Bh = {
        ...hh
      };
      return hh.textureOverrides && (Bh.textureOverrides = Xh(hh.textureOverrides, kh, "texture")), hh.modelOverrides && (Bh.modelOverrides = Xh(hh.modelOverrides, kh, "model")), hh.skyBoxes && (Bh.skyBoxes = Xh(hh.skyBoxes, Oh, "sky")), hh.customCss && (Bh.customCss = function(hh) {
        const bh = hh => Xh(hh, (hh => "string" === typeof hh && !Th(hh)), "CSS"),
          {
            fontFaces: Bh,
            classStyles: xh
          } = fh(hh) ? hh : {},
          Vh = {};
        for (const [kh, Oh] of Object.entries(fh(xh) ? xh : {})) Vh[kh] = bh(Oh);
        return {
          fontFaces: (Array.isArray(Bh) ? Bh : []).map(bh),
          classStyles: Vh
        }
      }(hh.customCss)), Bh
    }

    function fh(hh) {
      return "object" === typeof hh && null !== hh && !Array.isArray(hh)
    }

    function Xh(hh, bh, Bh) {
      const xh = Object.entries(fh(hh) ? hh : {}),
        Vh = xh.filter((hh => {
          let [, Bh] = hh;
          return !bh(Bh)
        }));
      if (Vh.length > 0) {
        const hh = Vh.map((hh => {
          let [bh] = hh;
          return bh
        }));
        console.warn(`Ignoring a custom game texture pack's ${Bh} files that name another site: ${hh.join(", ")}`)
      }
      return Object.fromEntries(xh.filter((hh => {
        let [, Bh] = hh;
        return bh(Bh)
      })))
    }
  },
  56090: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Hh,
      d: () => mh,
      e: () => Kh
    });
    var xh = Bh(128),
      Vh = Bh(3065),
      kh = Bh(6757),
      Oh = Bh(6768),
      vh = Bh(40017),
      Zh = Bh(40010),
      Rh = Bh(56081),
      nh = Bh(44781),
      oh = Bh(44750),
      Wh = Bh(8634);
    const Th = {
      pack: null,
      gameSource: null
    };
    class Hh {
      constructor(hh) {
        this.host = hh, this.ready = void 0, this.state = Th, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.UH = !1, (0, Oh.o)(), this.ready = this.readStored()
      }
      readyWithin(hh) {
        return Promise.race([this.ready, new Promise((bh => {
          setTimeout(bh, hh)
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
      onPlayerPackChange(hh) {
        return this.ownListeners.add(hh), () => {
          this.ownListeners.delete(hh)
        }
      }
      isUsingCustomGameTexturePack(hh) {
        return (0, oh.h)(this.state, hh)
      }
      setGamePackConfirm(hh) {
        this.confirmGamePack = hh
      }
      subscribe(hh) {
        return this.listeners.set(hh, null), this.ready.then((() => {
          this.deliver(hh)
        })), () => {
          this.listeners.delete(hh)
        }
      }
      async setPlayerPack(hh) {
        const bh = fh(hh) ? null : hh;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(bh), this.change({
          pack: bh,
          gameSource: null
        }, !1);
        const Bh = await this.storePlayerPack(bh);
        return Bh && this.announce(), Bh
      }
      async packForGame(hh, bh, Bh) {
        let Vh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Bh && void 0 !== Bh ? Bh : performance.now() + nh.b) - performance.now()));
        const kh = ++this.picks,
          Oh = () => this.UH || this.picks !== kh || !Vh(),
          vh = () => {
            this.UH || this.picks !== kh || Vh() || this.usePlayerPack()
          },
          Zh = (0, xh.i)(hh) ? (0, xh.s)(hh) : null;
        if (null === Zh) return void this.usePlayerPack();
        let oh = null,
          Th = null;
        const Hh = function(hh) {
          let bh;
          const Bh = new Promise(((Bh, xh) => {
            bh = setTimeout((() => {
              xh(new Error(`no answer in ${hh} ms`))
            }), hh)
          }));
          return Bh.catch((() => {})), {
            passed: Bh,
            clear: () => {
              clearTimeout(bh)
            }
          }
        }(2e4);
        try {
          const hh = await Promise.race([bh.packKey(Zh), Hh.passed]);
          if (null !== hh && this.onGamePack && this.state.gameSource === hh) return void vh();
          if (null !== hh && hh === this.skippedKey) return void(this.UH || this.picks !== kh || this.usePlayerPack());
          oh = null === hh ? null : await Promise.race([th(Zh, hh, bh), Hh.passed])
        } catch (Kh) {
          const hh = !this.UH && this.picks === kh && this.holdsOtherGamePack(Zh);
          this.host.warn(`the texture pack of ${Zh} didn't load: ${hh?"the player's own shows":"the pack in play stays"}`, Kh), hh && this.usePlayerPack(), vh(), Th = {
            error: Kh
          }
        } finally {
          Hh.clear()
        }
        if (null !== Th) return void(Oh() || this.isUsingCustomGameTexturePack(Zh) || !await this.retryAfterFailure(Zh, Th.error) || Oh() || await this.packForGame(hh, bh, void 0, Vh));
        if (Oh()) return void vh();
        null !== oh && (0, Rh.f)(oh.pack) && (this.host.warn(`the texture pack of ${Zh} names files on other sites: the player's own shows`, null), oh = null);
        const fh = null !== oh && null !== this.playerPack && (0, Wh.c)(oh.pack, this.playerPack),
          Xh = null === oh || fh || await this.confirmed(oh.pack, Zh) ? null : oh.key;
        Oh() ? vh() : (null !== Xh && (this.skippedKey = Xh, oh = null), null === oh ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: oh.pack,
          gameSource: oh.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(hh) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(hh)
      }
      async confirmed(hh, bh) {
        const Bh = this.confirmGamePack;
        if (null === Bh) return !0;
        try {
          return await Bh(hh, bh)
        } catch (xh) {
          return this.host.warn(`the texture pack prompt of ${bh} failed: the pack is skipped`, xh), !1
        }
      }
      async retryAfterFailure(hh, bh) {
        var Bh;
        const xh = null === (Bh = this.confirmGamePack) || void 0 === Bh ? void 0 : Bh.failed;
        if (void 0 === xh) return !1;
        try {
          return await xh(hh, bh)
        } catch (bh) {
          return this.host.warn(`the texture pack failure prompt of ${hh} failed: the pack is skipped`, bh), !1
        }
      }
      async readPlayerPack() {
        let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== hh && this.ownAnnouncements.delete(hh)) return;
        await this.ready;
        const bh = this.ownChanges;
        let Bh;
        try {
          Bh = await this.host.store.getItem(Oh.d, !0)
        } catch (Vh) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Vh)
        }
        if (this.UH || this.ownChanges !== bh) return;
        const xh = Xh(Bh);
        (0, Wh.g)(xh, this.playerPack) || (this.ownChanges++, this.setOwn(xh), this.onGamePack || this.change({
          pack: xh,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.UH = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: hh,
          warn: bh
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Zh.e)(hh, !0, (hh => {
          bh("the custom game's texture pack wasn't removed from storage", hh)
        })).then((hh => {
          this.takeOneShot(hh)
        }), (hh => {
          bh("the custom game's texture pack didn't read: the player's own shows", hh)
        })), hh.getItem(Oh.d, !0).then((hh => {
          this.takeStoredOwn(hh)
        }), (hh => {
          bh("the stored texture pack didn't read: the default pack shows", hh), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(hh) {
        var bh;
        null === hh || this.UH || this.changes > 0 || this.picks > 0 || ((0, Rh.f)(hh.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: hh.pack,
          gameSource: null !== (bh = hh.source) && void 0 !== bh ? bh : ""
        }))
      }
      takeStoredOwn(hh) {
        if (this.playerPicked || this.UH) return;
        if (this.ownChanges++, this.setOwn(Xh(hh)), this.onGamePack) return;
        const bh = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = bh : this.change(bh, !1)
      }
      async update() {
        const hh = this.playerPack,
          bh = null === hh || void 0 === hh ? void 0 : hh.metaData.id;
        if (!hh || !bh || !this.host.fetchLatest || bh === Vh.e || bh === Vh.n.CUSTOM) return;
        const Bh = Vh.o[bh];
        if (void 0 === Bh || hh.metaData.version >= Bh) return;
        let xh;
        try {
          xh = Xh(await this.host.fetchLatest(bh))
        } catch (kh) {
          return void this.host.warn(`texture pack ${bh} didn't update to version ${Bh}`, kh)
        }
        null === xh || this.UH || this.playerPack !== hh || (this.ownChanges++, this.setOwn(xh), this.onGamePack || this.change({
          pack: xh,
          gameSource: null
        }, !1), await this.storePlayerPack(xh) && this.announce())
      }
      announce() {
        const hh = (0, vh.e)();
        null !== hh && this.ownAnnouncements.add(hh)
      }
      setOwn(hh) {
        this.playerPack = hh;
        for (const Bh of [...this.ownListeners]) try {
          Bh()
        } catch (bh) {
          this.host.warn("a texture pack listener threw", bh)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(hh) {
        try {
          return null === hh ? (await this.host.store.removeItem(Oh.d), !0) : await this.host.store.setItem(Oh.d, hh)
        } catch (bh) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", bh), !1
        }
      }
      change(hh, bh) {
        if (!this.UH) {
          this.changes++, this.onGamePack = bh, this.state = hh;
          for (const hh of [...this.listeners.keys()]) this.deliver(hh)
        }
      }
      deliver(hh) {
        if (!this.UH && this.listeners.has(hh) && this.listeners.get(hh) !== this.state) {
          this.listeners.set(hh, this.state);
          try {
            hh(this.state)
          } catch (bh) {
            this.host.warn("a texture pack listener threw", bh)
          }
        }
      }
    }
    async function th(hh, bh, Bh) {
      const xh = (0, Zh.c)(await Bh.fetchPack(bh));
      if (null !== xh) return {
        pack: xh,
        key: bh
      };
      const Vh = await Bh.packKey(hh);
      if (null === Vh) return null;
      const kh = (0, Zh.c)(await Bh.fetchPack(Vh));
      if (null === kh) throw new Error(`no texture pack at ${Vh}`);
      return {
        pack: kh,
        key: Vh
      }
    }

    function fh(hh) {
      return null === hh || hh.metaData.id === Vh.e
    }

    function Xh(hh) {
      const bh = (0, Zh.c)(hh);
      return fh(bh) ? null : bh
    }
    async function Kh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : kh.b;
      if (null === hh.pack) return null;
      const {
        packAssets: xh
      } = await Bh.e(63).then((() => Bh(67069)));
      return xh(hh, bh)
    }

    function mh(hh) {
      const bh = (0, Oh.z)();
      return null === bh ? () => {} : (bh.onmessage = bh => {
        hh.readPlayerPack((0, vh.h)(bh.data))
      }, () => {
        bh.close()
      })
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);