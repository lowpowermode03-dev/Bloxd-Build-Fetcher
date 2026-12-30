export const id = 300;
export const ids = [300];
export const modules = {
  40148: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => ow
    });
    var sw = xw(6828);

    function Kw() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ww = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const dw = new BroadcastChannel(sw.j);
        dw.postMessage({
          stored: ww
        }), dw.close()
      } catch {
        return null
      }
      return ww
    }

    function ow(ww) {
      const dw = "object" === typeof ww && null !== ww ? ww.stored : null;
      return "string" === typeof dw ? dw : null
    }
  },
  40144: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      e: () => Kw,
      f: () => ow
    });
    var sw = xw(6828);
    async function Kw(ww, dw, xw) {
      let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const ow = vw(await ww.getItem(sw.e, dw));
      if (null === ow || Kw()) return null;
      const Ow = await ww.getItem(sw.i, dw);
      return Kw() ? null : (await async function(ww) {
        await Promise.all([ww.removeItem(sw.e), ww.removeItem(sw.i)])
      }(ww).catch(xw), {
        pack: ow,
        source: "string" === typeof Ow ? Ow : null
      })
    }

    function ow(ww) {
      return (0, sw.p)() ? Promise.resolve(null) : Kw(ww, !1, (ww => {
        console.error("Error removing temporary texture pack: ", ww)
      }), sw.p)
    }

    function vw(ww) {
      if ("object" !== typeof ww || null === ww) return null;
      const dw = ww.metaData;
      return "object" !== typeof dw || null === dw || "string" !== typeof dw.id ? null : ww
    }
  },
  55959: (ww, dw, xw) => {
    function sw(ww) {
      return null === ww.gameSource ? "player" : "customGame"
    }
    xw.d(dw, {
      b: () => ow,
      d: () => Yw,
      f: () => Dw,
      g: () => sw
    });
    const Kw = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function ow(ww) {
      return "" === ww || "string" === typeof ww && Kw.test(ww)
    }

    function vw(ww) {
      return "object" === typeof ww && null !== ww && ("earth" === ww.type || Object.entries(ww).every((ww => {
        let [dw, xw] = ww;
        return "type" === dw || ow(xw)
      })))
    }
    const Ow = /(?:src|image|image-set|cross-fade)\(/i,
      Ww = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Sw = /url\(/gi,
      Cw = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Hw = new Set([...Cw.map((ww => new URL(ww).origin)), "https://fonts.gstatic.com"]),
      bw = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function mw(ww) {
      var dw, xw;
      if (ww.includes("\\") || Ow.test(ww)) return !0;
      const sw = [...ww.matchAll(Ww)];
      return sw.length !== (null !== (dw = null === (xw = ww.match(Sw)) || void 0 === xw ? void 0 : xw.length) && void 0 !== dw ? dw : 0) || !sw.every((ww => {
        var dw, xw, sw;
        let {
          groups: Kw
        } = ww;
        return function(ww) {
          try {
            return Cw.every((dw => {
              const xw = new URL(ww, dw);
              return "data:" === xw.protocol || Hw.has(xw.origin) || bw.has(xw.href)
            }))
          } catch {
            return !1
          }
        }(null !== (dw = null !== (xw = null !== (sw = null === Kw || void 0 === Kw ? void 0 : Kw.doubleQuoted) && void 0 !== sw ? sw : null === Kw || void 0 === Kw ? void 0 : Kw.singleQuoted) && void 0 !== xw ? xw : null === Kw || void 0 === Kw ? void 0 : Kw.unquoted) && void 0 !== dw ? dw : "")
      }))
    }

    function Dw(ww) {
      var dw, xw, sw, Kw, Ow, Ww, Sw;
      const Cw = [...Object.values(null !== (dw = ww.textureOverrides) && void 0 !== dw ? dw : {}), ...Object.values(null !== (xw = ww.modelOverrides) && void 0 !== xw ? xw : {})],
        Hw = [...Object.values(null !== (sw = null === (Kw = ww.customCss) || void 0 === Kw ? void 0 : Kw.fontFaces) && void 0 !== sw ? sw : {}), ...Object.values(null !== (Ow = null === (Ww = ww.customCss) || void 0 === Ww ? void 0 : Ww.classStyles) && void 0 !== Ow ? Ow : {})].flatMap((ww => Object.values(null !== ww && void 0 !== ww ? ww : {})));
      return !Cw.every(ow) || !Object.values(null !== (Sw = ww.skyBoxes) && void 0 !== Sw ? Sw : {}).every(vw) || Hw.some((ww => "string" === typeof ww && mw(ww)))
    }

    function Yw(ww, dw) {
      if (null === ww || "player" === dw || !Dw(ww)) return ww;
      const xw = {
        ...ww
      };
      return ww.textureOverrides && (xw.textureOverrides = Mw(ww.textureOverrides, ow, "texture")), ww.modelOverrides && (xw.modelOverrides = Mw(ww.modelOverrides, ow, "model")), ww.skyBoxes && (xw.skyBoxes = Mw(ww.skyBoxes, vw, "sky")), ww.customCss && (xw.customCss = function(ww) {
        const dw = ww => Mw(ww, (ww => "string" === typeof ww && !mw(ww)), "CSS"),
          {
            fontFaces: xw,
            classStyles: sw
          } = tw(ww) ? ww : {},
          Kw = {};
        for (const [ow, vw] of Object.entries(tw(sw) ? sw : {})) Kw[ow] = dw(vw);
        return {
          fontFaces: (Array.isArray(xw) ? xw : []).map(dw),
          classStyles: Kw
        }
      }(ww.customCss)), xw
    }

    function tw(ww) {
      return "object" === typeof ww && null !== ww && !Array.isArray(ww)
    }

    function Mw(ww, dw, xw) {
      const sw = Object.entries(tw(ww) ? ww : {}),
        Kw = sw.filter((ww => {
          let [, xw] = ww;
          return !dw(xw)
        }));
      if (Kw.length > 0) {
        const ww = Kw.map((ww => {
          let [dw] = ww;
          return dw
        }));
        console.warn(`Ignoring a custom game texture pack's ${xw} files that name another site: ${ww.join(", ")}`)
      }
      return Object.fromEntries(sw.filter((ww => {
        let [, xw] = ww;
        return dw(xw)
      })))
    }
  },
  55964: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Dw,
      g: () => Vw,
      h: () => nw
    });
    var sw = xw(156),
      Kw = xw(3246),
      ow = xw(6820),
      vw = xw(6828),
      Ow = xw(40148),
      Ww = xw(40144),
      Sw = xw(55959),
      Cw = xw(44833),
      Hw = xw(44799),
      bw = xw(8763);
    const mw = {
      pack: null,
      gameSource: null
    };
    class Dw {
      constructor(ww) {
        this.host = ww, this.ready = void 0, this.state = mw, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.kD = !1, (0, vw.m)(), this.ready = this.readStored()
      }
      readyWithin(ww) {
        return Promise.race([this.ready, new Promise((dw => {
          setTimeout(dw, ww)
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
      onPlayerPackChange(ww) {
        return this.ownListeners.add(ww), () => {
          this.ownListeners.delete(ww)
        }
      }
      isUsingCustomGameTexturePack(ww) {
        return (0, Hw.d)(this.state, ww)
      }
      setGamePackConfirm(ww) {
        this.confirmGamePack = ww
      }
      subscribe(ww) {
        return this.listeners.set(ww, null), this.ready.then((() => {
          this.deliver(ww)
        })), () => {
          this.listeners.delete(ww)
        }
      }
      async setPlayerPack(ww) {
        const dw = tw(ww) ? null : ww;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(dw), this.change({
          pack: dw,
          gameSource: null
        }, !1);
        const xw = await this.storePlayerPack(dw);
        return xw && this.announce(), xw
      }
      async packForGame(ww, dw, xw) {
        let Kw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== xw && void 0 !== xw ? xw : performance.now() + Cw.b) - performance.now()));
        const ow = ++this.picks,
          vw = () => this.kD || this.picks !== ow || !Kw(),
          Ow = () => {
            this.kD || this.picks !== ow || Kw() || this.usePlayerPack()
          },
          Ww = (0, sw.m)(ww) ? (0, sw.v)(ww) : null;
        if (null === Ww) return void this.usePlayerPack();
        let Hw = null,
          mw = null;
        const Dw = function(ww) {
          let dw;
          const xw = new Promise(((xw, sw) => {
            dw = setTimeout((() => {
              sw(new Error(`no answer in ${ww} ms`))
            }), ww)
          }));
          return xw.catch((() => {})), {
            passed: xw,
            clear: () => {
              clearTimeout(dw)
            }
          }
        }(2e4);
        try {
          const ww = await Promise.race([dw.packKey(Ww), Dw.passed]);
          if (null !== ww && this.onGamePack && this.state.gameSource === ww) return void Ow();
          if (null !== ww && ww === this.skippedKey) return void(this.kD || this.picks !== ow || this.usePlayerPack());
          Hw = null === ww ? null : await Promise.race([Yw(Ww, ww, dw), Dw.passed])
        } catch (nw) {
          const ww = !this.kD && this.picks === ow && this.holdsOtherGamePack(Ww);
          this.host.warn(`the texture pack of ${Ww} didn't load: ${ww?"the player's own shows":"the pack in play stays"}`, nw), ww && this.usePlayerPack(), Ow(), mw = {
            error: nw
          }
        } finally {
          Dw.clear()
        }
        if (null !== mw) return void(vw() || this.isUsingCustomGameTexturePack(Ww) || !await this.retryAfterFailure(Ww, mw.error) || vw() || await this.packForGame(ww, dw, void 0, Kw));
        if (vw()) return void Ow();
        null !== Hw && (0, Sw.f)(Hw.pack) && (this.host.warn(`the texture pack of ${Ww} names files on other sites: the player's own shows`, null), Hw = null);
        const tw = null !== Hw && null !== this.playerPack && (0, bw.d)(Hw.pack, this.playerPack),
          Mw = null === Hw || tw || await this.confirmed(Hw.pack, Ww) ? null : Hw.key;
        vw() ? Ow() : (null !== Mw && (this.skippedKey = Mw, Hw = null), null === Hw ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: Hw.pack,
          gameSource: Hw.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(ww) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ww)
      }
      async confirmed(ww, dw) {
        const xw = this.confirmGamePack;
        if (null === xw) return !0;
        try {
          return await xw(ww, dw)
        } catch (sw) {
          return this.host.warn(`the texture pack prompt of ${dw} failed: the pack is skipped`, sw), !1
        }
      }
      async retryAfterFailure(ww, dw) {
        var xw;
        const sw = null === (xw = this.confirmGamePack) || void 0 === xw ? void 0 : xw.failed;
        if (void 0 === sw) return !1;
        try {
          return await sw(ww, dw)
        } catch (dw) {
          return this.host.warn(`the texture pack failure prompt of ${ww} failed: the pack is skipped`, dw), !1
        }
      }
      async readPlayerPack() {
        let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ww && this.ownAnnouncements.delete(ww)) return;
        await this.ready;
        const dw = this.ownChanges;
        let xw;
        try {
          xw = await this.host.store.getItem(vw.d, !0)
        } catch (Kw) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Kw)
        }
        if (this.kD || this.ownChanges !== dw) return;
        const sw = Mw(xw);
        (0, bw.e)(sw, this.playerPack) || (this.ownChanges++, this.setOwn(sw), this.onGamePack || this.change({
          pack: sw,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.kD = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ww,
          warn: dw
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Ww.e)(ww, !0, (ww => {
          dw("the custom game's texture pack wasn't removed from storage", ww)
        })).then((ww => {
          this.takeOneShot(ww)
        }), (ww => {
          dw("the custom game's texture pack didn't read: the player's own shows", ww)
        })), ww.getItem(vw.d, !0).then((ww => {
          this.takeStoredOwn(ww)
        }), (ww => {
          dw("the stored texture pack didn't read: the default pack shows", ww), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ww) {
        var dw;
        null === ww || this.kD || this.changes > 0 || this.picks > 0 || ((0, Sw.f)(ww.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ww.pack,
          gameSource: null !== (dw = ww.source) && void 0 !== dw ? dw : ""
        }))
      }
      takeStoredOwn(ww) {
        if (this.playerPicked || this.kD) return;
        if (this.ownChanges++, this.setOwn(Mw(ww)), this.onGamePack) return;
        const dw = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = dw : this.change(dw, !1)
      }
      async update() {
        const ww = this.playerPack,
          dw = null === ww || void 0 === ww ? void 0 : ww.metaData.id;
        if (!ww || !dw || !this.host.fetchLatest || dw === Kw.c || dw === Kw.r.CUSTOM) return;
        const xw = Kw.v[dw];
        if (void 0 === xw || ww.metaData.version >= xw) return;
        let sw;
        try {
          sw = Mw(await this.host.fetchLatest(dw))
        } catch (ow) {
          return void this.host.warn(`texture pack ${dw} didn't update to version ${xw}`, ow)
        }
        null === sw || this.kD || this.playerPack !== ww || (this.ownChanges++, this.setOwn(sw), this.onGamePack || this.change({
          pack: sw,
          gameSource: null
        }, !1), await this.storePlayerPack(sw) && this.announce())
      }
      announce() {
        const ww = (0, Ow.c)();
        null !== ww && this.ownAnnouncements.add(ww)
      }
      setOwn(ww) {
        this.playerPack = ww;
        for (const xw of [...this.ownListeners]) try {
          xw()
        } catch (dw) {
          this.host.warn("a texture pack listener threw", dw)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(ww) {
        try {
          return null === ww ? (await this.host.store.removeItem(vw.d), !0) : await this.host.store.setItem(vw.d, ww)
        } catch (dw) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", dw), !1
        }
      }
      change(ww, dw) {
        if (!this.kD) {
          this.changes++, this.onGamePack = dw, this.state = ww;
          for (const ww of [...this.listeners.keys()]) this.deliver(ww)
        }
      }
      deliver(ww) {
        if (!this.kD && this.listeners.has(ww) && this.listeners.get(ww) !== this.state) {
          this.listeners.set(ww, this.state);
          try {
            ww(this.state)
          } catch (dw) {
            this.host.warn("a texture pack listener threw", dw)
          }
        }
      }
    }
    async function Yw(ww, dw, xw) {
      const sw = (0, Ww.c)(await xw.fetchPack(dw));
      if (null !== sw) return {
        pack: sw,
        key: dw
      };
      const Kw = await xw.packKey(ww);
      if (null === Kw) return null;
      const ow = (0, Ww.c)(await xw.fetchPack(Kw));
      if (null === ow) throw new Error(`no texture pack at ${Kw}`);
      return {
        pack: ow,
        key: Kw
      }
    }

    function tw(ww) {
      return null === ww || ww.metaData.id === Kw.c
    }

    function Mw(ww) {
      const dw = (0, Ww.c)(ww);
      return tw(dw) ? null : dw
    }
    async function nw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ow.c;
      if (null === ww.pack) return null;
      const {
        packAssets: sw
      } = await xw.e(63).then((() => xw(66668)));
      return sw(ww, dw)
    }

    function Vw(ww) {
      const dw = (0, vw.t)();
      return null === dw ? () => {} : (dw.onmessage = dw => {
        ww.readPlayerPack((0, Ow.e)(dw.data))
      }, () => {
        dw.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);