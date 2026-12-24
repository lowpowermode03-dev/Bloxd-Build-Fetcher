export const id = 297;
export const ids = [297];
export const modules = {
  39546: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Ri,
      g: () => Wi
    });
    var ei = Ui(6574);

    function Ri() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const ii = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const ui = new BroadcastChannel(ei.h);
        ui.postMessage({
          stored: ii
        }), ui.close()
      } catch {
        return null
      }
      return ii
    }

    function Wi(ii) {
      const ui = "object" === typeof ii && null !== ii ? ii.stored : null;
      return "string" === typeof ui ? ui : null
    }
  },
  39539: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => mi,
      f: () => Ri,
      g: () => Wi
    });
    var ei = Ui(6574);
    async function Ri(ii, ui, Ui) {
      let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const Wi = mi(await ii.getItem(ei.c, ui));
      if (null === Wi || Ri()) return null;
      const li = await ii.getItem(ei.f, ui);
      return Ri() ? null : (await async function(ii) {
        await Promise.all([ii.removeItem(ei.c), ii.removeItem(ei.f)])
      }(ii).catch(Ui), {
        pack: Wi,
        source: "string" === typeof li ? li : null
      })
    }

    function Wi(ii) {
      return (0, ei.l)() ? Promise.resolve(null) : Ri(ii, !1, (ii => {
        console.error("Error removing temporary texture pack: ", ii)
      }), ei.l)
    }

    function mi(ii) {
      if ("object" !== typeof ii || null === ii) return null;
      const ui = ii.metaData;
      return "object" !== typeof ui || null === ui || "string" !== typeof ui.id ? null : ii
    }
  },
  55555: (ii, ui, Ui) => {
    function ei(ii) {
      return null === ii.gameSource ? "player" : "customGame"
    }
    Ui.d(ui, {
      b: () => Wi,
      d: () => Xi,
      f: () => Zi,
      h: () => ei
    });
    const Ri = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function Wi(ii) {
      return "" === ii || "string" === typeof ii && Ri.test(ii)
    }

    function mi(ii) {
      return "object" === typeof ii && null !== ii && ("earth" === ii.type || Object.entries(ii).every((ii => {
        let [ui, Ui] = ii;
        return "type" === ui || Wi(Ui)
      })))
    }
    const li = /(?:src|image|image-set|cross-fade)\(/i,
      Gi = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      Ii = /url\(/gi,
      vi = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      Si = new Set([...vi.map((ii => new URL(ii).origin)), "https://fonts.gstatic.com"]),
      Pi = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function Di(ii) {
      var ui, Ui;
      if (ii.includes("\\") || li.test(ii)) return !0;
      const ei = [...ii.matchAll(Gi)];
      return ei.length !== (null !== (ui = null === (Ui = ii.match(Ii)) || void 0 === Ui ? void 0 : Ui.length) && void 0 !== ui ? ui : 0) || !ei.every((ii => {
        var ui, Ui, ei;
        let {
          groups: Ri
        } = ii;
        return function(ii) {
          try {
            return vi.every((ui => {
              const Ui = new URL(ii, ui);
              return "data:" === Ui.protocol || Si.has(Ui.origin) || Pi.has(Ui.href)
            }))
          } catch {
            return !1
          }
        }(null !== (ui = null !== (Ui = null !== (ei = null === Ri || void 0 === Ri ? void 0 : Ri.doubleQuoted) && void 0 !== ei ? ei : null === Ri || void 0 === Ri ? void 0 : Ri.singleQuoted) && void 0 !== Ui ? Ui : null === Ri || void 0 === Ri ? void 0 : Ri.unquoted) && void 0 !== ui ? ui : "")
      }))
    }

    function Zi(ii) {
      var ui, Ui, ei, Ri, li, Gi, Ii;
      const vi = [...Object.values(null !== (ui = ii.textureOverrides) && void 0 !== ui ? ui : {}), ...Object.values(null !== (Ui = ii.modelOverrides) && void 0 !== Ui ? Ui : {})],
        Si = [...Object.values(null !== (ei = null === (Ri = ii.customCss) || void 0 === Ri ? void 0 : Ri.fontFaces) && void 0 !== ei ? ei : {}), ...Object.values(null !== (li = null === (Gi = ii.customCss) || void 0 === Gi ? void 0 : Gi.classStyles) && void 0 !== li ? li : {})].flatMap((ii => Object.values(null !== ii && void 0 !== ii ? ii : {})));
      return !vi.every(Wi) || !Object.values(null !== (Ii = ii.skyBoxes) && void 0 !== Ii ? Ii : {}).every(mi) || Si.some((ii => "string" === typeof ii && Di(ii)))
    }

    function Xi(ii, ui) {
      if (null === ii || "player" === ui || !Zi(ii)) return ii;
      const Ui = {
        ...ii
      };
      return ii.textureOverrides && (Ui.textureOverrides = zi(ii.textureOverrides, Wi, "texture")), ii.modelOverrides && (Ui.modelOverrides = zi(ii.modelOverrides, Wi, "model")), ii.skyBoxes && (Ui.skyBoxes = zi(ii.skyBoxes, mi, "sky")), ii.customCss && (Ui.customCss = function(ii) {
        const ui = ii => zi(ii, (ii => "string" === typeof ii && !Di(ii)), "CSS"),
          {
            fontFaces: Ui,
            classStyles: ei
          } = Qi(ii) ? ii : {},
          Ri = {};
        for (const [Wi, mi] of Object.entries(Qi(ei) ? ei : {})) Ri[Wi] = ui(mi);
        return {
          fontFaces: (Array.isArray(Ui) ? Ui : []).map(ui),
          classStyles: Ri
        }
      }(ii.customCss)), Ui
    }

    function Qi(ii) {
      return "object" === typeof ii && null !== ii && !Array.isArray(ii)
    }

    function zi(ii, ui, Ui) {
      const ei = Object.entries(Qi(ii) ? ii : {}),
        Ri = ei.filter((ii => {
          let [, Ui] = ii;
          return !ui(Ui)
        }));
      if (Ri.length > 0) {
        const ii = Ri.map((ii => {
          let [ui] = ii;
          return ui
        }));
        console.warn(`Ignoring a custom game texture pack's ${Ui} files that name another site: ${ii.join(", ")}`)
      }
      return Object.fromEntries(ei.filter((ii => {
        let [, Ui] = ii;
        return ui(Ui)
      })))
    }
  },
  55557: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Zi,
      i: () => di,
      l: () => Yi
    });
    var ei = Ui(162),
      Ri = Ui(3057),
      Wi = Ui(6561),
      mi = Ui(6574),
      li = Ui(39546),
      Gi = Ui(39539),
      Ii = Ui(55555),
      vi = Ui(44262),
      Si = Ui(44244),
      Pi = Ui(8393);
    const Di = {
      pack: null,
      gameSource: null
    };
    class Zi {
      constructor(ii) {
        this.host = ii, this.ready = void 0, this.state = Di, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.JD = !1, (0, mi.i)(), this.ready = this.readStored()
      }
      readyWithin(ii) {
        return Promise.race([this.ready, new Promise((ui => {
          setTimeout(ui, ii)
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
      onPlayerPackChange(ii) {
        return this.ownListeners.add(ii), () => {
          this.ownListeners.delete(ii)
        }
      }
      isUsingCustomGameTexturePack(ii) {
        return (0, Si.d)(this.state, ii)
      }
      setGamePackConfirm(ii) {
        this.confirmGamePack = ii
      }
      subscribe(ii) {
        return this.listeners.set(ii, null), this.ready.then((() => {
          this.deliver(ii)
        })), () => {
          this.listeners.delete(ii)
        }
      }
      async setPlayerPack(ii) {
        const ui = Qi(ii) ? null : ii;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(ui), this.change({
          pack: ui,
          gameSource: null
        }, !1);
        const Ui = await this.storePlayerPack(ui);
        return Ui && this.announce(), Ui
      }
      async packForGame(ii, ui, Ui) {
        let Ri = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== Ui && void 0 !== Ui ? Ui : performance.now() + vi.e) - performance.now()));
        const Wi = ++this.picks,
          mi = () => this.JD || this.picks !== Wi || !Ri(),
          li = () => {
            this.JD || this.picks !== Wi || Ri() || this.usePlayerPack()
          },
          Gi = (0, ei.j)(ii) ? (0, ei.t)(ii) : null;
        if (null === Gi) return void this.usePlayerPack();
        let Si = null,
          Di = null;
        const Zi = function(ii) {
          let ui;
          const Ui = new Promise(((Ui, ei) => {
            ui = setTimeout((() => {
              ei(new Error(`no answer in ${ii} ms`))
            }), ii)
          }));
          return Ui.catch((() => {})), {
            passed: Ui,
            clear: () => {
              clearTimeout(ui)
            }
          }
        }(2e4);
        try {
          const ii = await Promise.race([ui.packKey(Gi), Zi.passed]);
          if (null !== ii && this.onGamePack && this.state.gameSource === ii) return void li();
          if (null !== ii && ii === this.skippedKey) return void(this.JD || this.picks !== Wi || this.usePlayerPack());
          Si = null === ii ? null : await Promise.race([Xi(Gi, ii, ui), Zi.passed])
        } catch (Yi) {
          const ii = !this.JD && this.picks === Wi && this.holdsOtherGamePack(Gi);
          this.host.warn(`the texture pack of ${Gi} didn't load: ${ii?"the player's own shows":"the pack in play stays"}`, Yi), ii && this.usePlayerPack(), li(), Di = {
            error: Yi
          }
        } finally {
          Zi.clear()
        }
        if (null !== Di) return void(mi() || this.isUsingCustomGameTexturePack(Gi) || !await this.retryAfterFailure(Gi, Di.error) || mi() || await this.packForGame(ii, ui, void 0, Ri));
        if (mi()) return void li();
        null !== Si && (0, Ii.f)(Si.pack) && (this.host.warn(`the texture pack of ${Gi} names files on other sites: the player's own shows`, null), Si = null);
        const Qi = null !== Si && null !== this.playerPack && (0, Pi.d)(Si.pack, this.playerPack),
          zi = null === Si || Qi || await this.confirmed(Si.pack, Gi) ? null : Si.key;
        mi() ? li() : (null !== zi && (this.skippedKey = zi, Si = null), null === Si ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: Si.pack,
          gameSource: Si.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(ii) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(ii)
      }
      async confirmed(ii, ui) {
        const Ui = this.confirmGamePack;
        if (null === Ui) return !0;
        try {
          return await Ui(ii, ui)
        } catch (ei) {
          return this.host.warn(`the texture pack prompt of ${ui} failed: the pack is skipped`, ei), !1
        }
      }
      async retryAfterFailure(ii, ui) {
        var Ui;
        const ei = null === (Ui = this.confirmGamePack) || void 0 === Ui ? void 0 : Ui.failed;
        if (void 0 === ei) return !1;
        try {
          return await ei(ii, ui)
        } catch (ui) {
          return this.host.warn(`the texture pack failure prompt of ${ii} failed: the pack is skipped`, ui), !1
        }
      }
      async readPlayerPack() {
        let ii = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== ii && this.ownAnnouncements.delete(ii)) return;
        await this.ready;
        const ui = this.ownChanges;
        let Ui;
        try {
          Ui = await this.host.store.getItem(mi.b, !0)
        } catch (Ri) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", Ri)
        }
        if (this.JD || this.ownChanges !== ui) return;
        const ei = zi(Ui);
        (0, Pi.g)(ei, this.playerPack) || (this.ownChanges++, this.setOwn(ei), this.onGamePack || this.change({
          pack: ei,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.JD = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: ii,
          warn: ui
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, Gi.f)(ii, !0, (ii => {
          ui("the custom game's texture pack wasn't removed from storage", ii)
        })).then((ii => {
          this.takeOneShot(ii)
        }), (ii => {
          ui("the custom game's texture pack didn't read: the player's own shows", ii)
        })), ii.getItem(mi.b, !0).then((ii => {
          this.takeStoredOwn(ii)
        }), (ii => {
          ui("the stored texture pack didn't read: the default pack shows", ii), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(ii) {
        var ui;
        null === ii || this.JD || this.changes > 0 || this.picks > 0 || ((0, Ii.f)(ii.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: ii.pack,
          gameSource: null !== (ui = ii.source) && void 0 !== ui ? ui : ""
        }))
      }
      takeStoredOwn(ii) {
        if (this.playerPicked || this.JD) return;
        if (this.ownChanges++, this.setOwn(zi(ii)), this.onGamePack) return;
        const ui = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = ui : this.change(ui, !1)
      }
      async update() {
        const ii = this.playerPack,
          ui = null === ii || void 0 === ii ? void 0 : ii.metaData.id;
        if (!ii || !ui || !this.host.fetchLatest || ui === Ri.c || ui === Ri.m.CUSTOM) return;
        const Ui = Ri.o[ui];
        if (void 0 === Ui || ii.metaData.version >= Ui) return;
        let ei;
        try {
          ei = zi(await this.host.fetchLatest(ui))
        } catch (Wi) {
          return void this.host.warn(`texture pack ${ui} didn't update to version ${Ui}`, Wi)
        }
        null === ei || this.JD || this.playerPack !== ii || (this.ownChanges++, this.setOwn(ei), this.onGamePack || this.change({
          pack: ei,
          gameSource: null
        }, !1), await this.storePlayerPack(ei) && this.announce())
      }
      announce() {
        const ii = (0, li.d)();
        null !== ii && this.ownAnnouncements.add(ii)
      }
      setOwn(ii) {
        this.playerPack = ii;
        for (const Ui of [...this.ownListeners]) try {
          Ui()
        } catch (ui) {
          this.host.warn("a texture pack listener threw", ui)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(ii) {
        try {
          return null === ii ? (await this.host.store.removeItem(mi.b), !0) : await this.host.store.setItem(mi.b, ii)
        } catch (ui) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", ui), !1
        }
      }
      change(ii, ui) {
        if (!this.JD) {
          this.changes++, this.onGamePack = ui, this.state = ii;
          for (const ii of [...this.listeners.keys()]) this.deliver(ii)
        }
      }
      deliver(ii) {
        if (!this.JD && this.listeners.has(ii) && this.listeners.get(ii) !== this.state) {
          this.listeners.set(ii, this.state);
          try {
            ii(this.state)
          } catch (ui) {
            this.host.warn("a texture pack listener threw", ui)
          }
        }
      }
    }
    async function Xi(ii, ui, Ui) {
      const ei = (0, Gi.e)(await Ui.fetchPack(ui));
      if (null !== ei) return {
        pack: ei,
        key: ui
      };
      const Ri = await Ui.packKey(ii);
      if (null === Ri) return null;
      const Wi = (0, Gi.e)(await Ui.fetchPack(Ri));
      if (null === Wi) throw new Error(`no texture pack at ${Ri}`);
      return {
        pack: Wi,
        key: Ri
      }
    }

    function Qi(ii) {
      return null === ii || ii.metaData.id === Ri.c
    }

    function zi(ii) {
      const ui = (0, Gi.e)(ii);
      return Qi(ui) ? null : ui
    }
    async function Yi(ii) {
      let ui = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Wi.e;
      if (null === ii.pack) return null;
      const {
        packAssets: ei
      } = await Ui.e(62).then((() => Ui(66351)));
      return ei(ii, ui)
    }

    function di(ii) {
      const ui = (0, mi.o)();
      return null === ui ? () => {} : (ui.onmessage = ui => {
        ii.readPlayerPack((0, li.g)(ui.data))
      }, () => {
        ui.close()
      })
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);