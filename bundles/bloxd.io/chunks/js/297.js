export const id = 297;
export const ids = [297];
export const modules = {
  39417: (II, LI, eI) => {
    eI.d(LI, {
      c: () => XI,
      d: () => aI
    });
    var AI = eI(6093);

    function XI() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const II = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const LI = new BroadcastChannel(AI.k);
        LI.postMessage({
          stored: II
        }), LI.close()
      } catch {
        return null
      }
      return II
    }

    function aI(II) {
      const LI = "object" === typeof II && null !== II ? II.stored : null;
      return "string" === typeof LI ? LI : null
    }
  },
  39408: (II, LI, eI) => {
    eI.d(LI, {
      b: () => KI,
      d: () => XI,
      h: () => aI
    });
    var AI = eI(6093);
    async function XI(II, LI, eI) {
      let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const aI = KI(await II.getItem(AI.e, LI));
      if (null === aI || XI()) return null;
      const SI = await II.getItem(AI.g, LI);
      return XI() ? null : (await async function(II) {
        await Promise.all([II.removeItem(AI.e), II.removeItem(AI.g)])
      }(II).catch(eI), {
        pack: aI,
        source: "string" === typeof SI ? SI : null
      })
    }

    function aI(II) {
      return (0, AI.r)() ? Promise.resolve(null) : XI(II, !1, (II => {
        console.error("Error removing temporary texture pack: ", II)
      }), AI.r)
    }

    function KI(II) {
      if ("object" !== typeof II || null === II) return null;
      const LI = II.metaData;
      return "object" !== typeof LI || null === LI || "string" !== typeof LI.id ? null : II
    }
  },
  55509: (II, LI, eI) => {
    function AI(II) {
      return null === II.gameSource ? "player" : "customGame"
    }
    eI.d(LI, {
      e: () => aI,
      f: () => cI,
      j: () => vI,
      n: () => AI
    });
    const XI = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function aI(II) {
      return "" === II || "string" === typeof II && XI.test(II)
    }

    function KI(II) {
      return "object" === typeof II && null !== II && ("earth" === II.type || Object.entries(II).every((II => {
        let [LI, eI] = II;
        return "type" === LI || aI(eI)
      })))
    }
    const SI = /(?:src|image|image-set|cross-fade)\(/i,
      fI = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      GI = /url\(/gi,
      uI = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      yI = new Set([...uI.map((II => new URL(II).origin)), "https://fonts.gstatic.com"]),
      TI = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function HI(II) {
      var LI, eI;
      if (II.includes("\\") || SI.test(II)) return !0;
      const AI = [...II.matchAll(fI)];
      return AI.length !== (null !== (LI = null === (eI = II.match(GI)) || void 0 === eI ? void 0 : eI.length) && void 0 !== LI ? LI : 0) || !AI.every((II => {
        var LI, eI, AI;
        let {
          groups: XI
        } = II;
        return function(II) {
          try {
            return uI.every((LI => {
              const eI = new URL(II, LI);
              return "data:" === eI.protocol || yI.has(eI.origin) || TI.has(eI.href)
            }))
          } catch {
            return !1
          }
        }(null !== (LI = null !== (eI = null !== (AI = null === XI || void 0 === XI ? void 0 : XI.doubleQuoted) && void 0 !== AI ? AI : null === XI || void 0 === XI ? void 0 : XI.singleQuoted) && void 0 !== eI ? eI : null === XI || void 0 === XI ? void 0 : XI.unquoted) && void 0 !== LI ? LI : "")
      }))
    }

    function vI(II) {
      var LI, eI, AI, XI, SI, fI, GI;
      const uI = [...Object.values(null !== (LI = II.textureOverrides) && void 0 !== LI ? LI : {}), ...Object.values(null !== (eI = II.modelOverrides) && void 0 !== eI ? eI : {})],
        yI = [...Object.values(null !== (AI = null === (XI = II.customCss) || void 0 === XI ? void 0 : XI.fontFaces) && void 0 !== AI ? AI : {}), ...Object.values(null !== (SI = null === (fI = II.customCss) || void 0 === fI ? void 0 : fI.classStyles) && void 0 !== SI ? SI : {})].flatMap((II => Object.values(null !== II && void 0 !== II ? II : {})));
      return !uI.every(aI) || !Object.values(null !== (GI = II.skyBoxes) && void 0 !== GI ? GI : {}).every(KI) || yI.some((II => "string" === typeof II && HI(II)))
    }

    function cI(II, LI) {
      if (null === II || "player" === LI || !vI(II)) return II;
      const eI = {
        ...II
      };
      return II.textureOverrides && (eI.textureOverrides = BI(II.textureOverrides, aI, "texture")), II.modelOverrides && (eI.modelOverrides = BI(II.modelOverrides, aI, "model")), II.skyBoxes && (eI.skyBoxes = BI(II.skyBoxes, KI, "sky")), II.customCss && (eI.customCss = function(II) {
        const LI = II => BI(II, (II => "string" === typeof II && !HI(II)), "CSS"),
          {
            fontFaces: eI,
            classStyles: AI
          } = JI(II) ? II : {},
          XI = {};
        for (const [aI, KI] of Object.entries(JI(AI) ? AI : {})) XI[aI] = LI(KI);
        return {
          fontFaces: (Array.isArray(eI) ? eI : []).map(LI),
          classStyles: XI
        }
      }(II.customCss)), eI
    }

    function JI(II) {
      return "object" === typeof II && null !== II && !Array.isArray(II)
    }

    function BI(II, LI, eI) {
      const AI = Object.entries(JI(II) ? II : {}),
        XI = AI.filter((II => {
          let [, eI] = II;
          return !LI(eI)
        }));
      if (XI.length > 0) {
        const II = XI.map((II => {
          let [LI] = II;
          return LI
        }));
        console.warn(`Ignoring a custom game texture pack's ${eI} files that name another site: ${II.join(", ")}`)
      }
      return Object.fromEntries(AI.filter((II => {
        let [, eI] = II;
        return LI(eI)
      })))
    }
  },
  55518: (II, LI, eI) => {
    eI.d(LI, {
      e: () => vI,
      f: () => pI,
      j: () => hI
    });
    var AI = eI(733),
      XI = eI(2973),
      aI = eI(6086),
      KI = eI(6093),
      SI = eI(39417),
      fI = eI(39408),
      GI = eI(55509),
      uI = eI(44256),
      yI = eI(44225),
      TI = eI(7944);
    const HI = {
      pack: null,
      gameSource: null
    };
    class vI {
      constructor(II) {
        this.host = II, this.ready = void 0, this.state = HI, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKey = null, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.Av = !1, (0, KI.l)(), this.ready = this.readStored()
      }
      readyWithin(II) {
        return Promise.race([this.ready, new Promise((LI => {
          setTimeout(LI, II)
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
      onPlayerPackChange(II) {
        return this.ownListeners.add(II), () => {
          this.ownListeners.delete(II)
        }
      }
      isUsingCustomGameTexturePack(II) {
        return (0, yI.g)(this.state, II)
      }
      setGamePackConfirm(II) {
        this.confirmGamePack = II
      }
      subscribe(II) {
        return this.listeners.set(II, null), this.ready.then((() => {
          this.deliver(II)
        })), () => {
          this.listeners.delete(II)
        }
      }
      async setPlayerPack(II) {
        const LI = JI(II) ? null : II;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(LI), this.change({
          pack: LI,
          gameSource: null
        }, !1);
        const eI = await this.storePlayerPack(LI);
        return eI && this.announce(), eI
      }
      async packForGame(II, LI, eI) {
        let XI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0;
        await this.readyWithin(Math.max(0, (null !== eI && void 0 !== eI ? eI : performance.now() + uI.d) - performance.now()));
        const aI = ++this.picks,
          KI = () => this.Av || this.picks !== aI || !XI(),
          SI = () => {
            this.Av || this.picks !== aI || XI() || this.usePlayerPack()
          },
          fI = (0, AI.l)(II) ? (0, AI.y)(II) : null;
        if (null === fI) return void this.usePlayerPack();
        let yI = null,
          HI = null;
        const vI = function(II) {
          let LI;
          const eI = new Promise(((eI, AI) => {
            LI = setTimeout((() => {
              AI(new Error(`no answer in ${II} ms`))
            }), II)
          }));
          return eI.catch((() => {})), {
            passed: eI,
            clear: () => {
              clearTimeout(LI)
            }
          }
        }(2e4);
        try {
          const II = await Promise.race([LI.packKey(fI), vI.passed]);
          if (null !== II && this.onGamePack && this.state.gameSource === II) return void SI();
          if (null !== II && II === this.skippedKey) return void(this.Av || this.picks !== aI || this.usePlayerPack());
          yI = null === II ? null : await Promise.race([cI(fI, II, LI), vI.passed])
        } catch (hI) {
          const II = !this.Av && this.picks === aI && this.holdsOtherGamePack(fI);
          this.host.warn(`the texture pack of ${fI} didn't load: ${II?"the player's own shows":"the pack in play stays"}`, hI), II && this.usePlayerPack(), SI(), HI = {
            error: hI
          }
        } finally {
          vI.clear()
        }
        if (null !== HI) return void(KI() || this.isUsingCustomGameTexturePack(fI) || !await this.retryAfterFailure(fI, HI.error) || KI() || await this.packForGame(II, LI, void 0, XI));
        if (KI()) return void SI();
        null !== yI && (0, GI.j)(yI.pack) && (this.host.warn(`the texture pack of ${fI} names files on other sites: the player's own shows`, null), yI = null);
        const JI = null !== yI && null !== this.playerPack && (0, TI.c)(yI.pack, this.playerPack),
          BI = null === yI || JI || await this.confirmed(yI.pack, fI) ? null : yI.key;
        KI() ? SI() : (null !== BI && (this.skippedKey = BI, yI = null), null === yI ? this.usePlayerPack() : (this.onGamePack = !0, this.change({
          pack: yI.pack,
          gameSource: yI.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(II) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(II)
      }
      async confirmed(II, LI) {
        const eI = this.confirmGamePack;
        if (null === eI) return !0;
        try {
          return await eI(II, LI)
        } catch (AI) {
          return this.host.warn(`the texture pack prompt of ${LI} failed: the pack is skipped`, AI), !1
        }
      }
      async retryAfterFailure(II, LI) {
        var eI;
        const AI = null === (eI = this.confirmGamePack) || void 0 === eI ? void 0 : eI.failed;
        if (void 0 === AI) return !1;
        try {
          return await AI(II, LI)
        } catch (LI) {
          return this.host.warn(`the texture pack failure prompt of ${II} failed: the pack is skipped`, LI), !1
        }
      }
      async readPlayerPack() {
        let II = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== II && this.ownAnnouncements.delete(II)) return;
        await this.ready;
        const LI = this.ownChanges;
        let eI;
        try {
          eI = await this.host.store.getItem(KI.b, !0)
        } catch (XI) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", XI)
        }
        if (this.Av || this.ownChanges !== LI) return;
        const AI = BI(eI);
        (0, TI.f)(AI, this.playerPack) || (this.ownChanges++, this.setOwn(AI), this.onGamePack || this.change({
          pack: AI,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.Av = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: II,
          warn: LI
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, fI.d)(II, !0, (II => {
          LI("the custom game's texture pack wasn't removed from storage", II)
        })).then((II => {
          this.takeOneShot(II)
        }), (II => {
          LI("the custom game's texture pack didn't read: the player's own shows", II)
        })), II.getItem(KI.b, !0).then((II => {
          this.takeStoredOwn(II)
        }), (II => {
          LI("the stored texture pack didn't read: the default pack shows", II), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(II) {
        var LI;
        null === II || this.Av || this.changes > 0 || this.picks > 0 || ((0, GI.j)(II.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: II.pack,
          gameSource: null !== (LI = II.source) && void 0 !== LI ? LI : ""
        }))
      }
      takeStoredOwn(II) {
        if (this.playerPicked || this.Av) return;
        if (this.ownChanges++, this.setOwn(BI(II)), this.onGamePack) return;
        const LI = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = LI : this.change(LI, !1)
      }
      async update() {
        const II = this.playerPack,
          LI = null === II || void 0 === II ? void 0 : II.metaData.id;
        if (!II || !LI || !this.host.fetchLatest || LI === XI.d || LI === XI.n.CUSTOM) return;
        const eI = XI.q[LI];
        if (void 0 === eI || II.metaData.version >= eI) return;
        let AI;
        try {
          AI = BI(await this.host.fetchLatest(LI))
        } catch (aI) {
          return void this.host.warn(`texture pack ${LI} didn't update to version ${eI}`, aI)
        }
        null === AI || this.Av || this.playerPack !== II || (this.ownChanges++, this.setOwn(AI), this.onGamePack || this.change({
          pack: AI,
          gameSource: null
        }, !1), await this.storePlayerPack(AI) && this.announce())
      }
      announce() {
        const II = (0, SI.c)();
        null !== II && this.ownAnnouncements.add(II)
      }
      setOwn(II) {
        this.playerPack = II;
        for (const eI of [...this.ownListeners]) try {
          eI()
        } catch (LI) {
          this.host.warn("a texture pack listener threw", LI)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(II) {
        try {
          return null === II ? (await this.host.store.removeItem(KI.b), !0) : await this.host.store.setItem(KI.b, II)
        } catch (LI) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", LI), !1
        }
      }
      change(II, LI) {
        if (!this.Av) {
          this.changes++, this.onGamePack = LI, this.state = II;
          for (const II of [...this.listeners.keys()]) this.deliver(II)
        }
      }
      deliver(II) {
        if (!this.Av && this.listeners.has(II) && this.listeners.get(II) !== this.state) {
          this.listeners.set(II, this.state);
          try {
            II(this.state)
          } catch (LI) {
            this.host.warn("a texture pack listener threw", LI)
          }
        }
      }
    }
    async function cI(II, LI, eI) {
      const AI = (0, fI.b)(await eI.fetchPack(LI));
      if (null !== AI) return {
        pack: AI,
        key: LI
      };
      const XI = await eI.packKey(II);
      if (null === XI) return null;
      const aI = (0, fI.b)(await eI.fetchPack(XI));
      if (null === aI) throw new Error(`no texture pack at ${XI}`);
      return {
        pack: aI,
        key: XI
      }
    }

    function JI(II) {
      return null === II || II.metaData.id === XI.d
    }

    function BI(II) {
      const LI = (0, fI.b)(II);
      return JI(LI) ? null : LI
    }
    async function hI(II) {
      let LI = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : aI.d;
      if (null === II.pack) return null;
      const {
        packAssets: AI
      } = await eI.e(61).then((() => eI(66441)));
      return AI(II, LI)
    }

    function pI(II) {
      const LI = (0, KI.u)();
      return null === LI ? () => {} : (LI.onmessage = LI => {
        II.readPlayerPack((0, SI.d)(LI.data))
      }, () => {
        LI.close()
      })
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);