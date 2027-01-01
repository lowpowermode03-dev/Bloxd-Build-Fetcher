export const id = 303;
export const ids = [303];
export const modules = {
  40279: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      d: () => cC
    });
    var IC = zC(7072);

    function wC() {
      if ("undefined" === typeof BroadcastChannel) return null;
      const CC = `${Date.now().toString(36)}-${Math.random().toString(36).slice(2)}`;
      try {
        const FC = new BroadcastChannel(IC.i);
        FC.postMessage({
          stored: CC
        }), FC.close()
      } catch {
        return null
      }
      return CC
    }

    function cC(CC) {
      const FC = "object" === typeof CC && null !== CC ? CC.stored : null;
      return "string" === typeof FC ? FC : null
    }
  },
  40276: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      e: () => wC,
      h: () => gC
    });
    var IC = zC(7072);
    async function wC(CC, FC, zC) {
      let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !1;
      const gC = yC(await CC.getItem(IC.g, FC));
      if (null === gC || wC()) return null;
      const kC = await CC.getItem(IC.h, FC);
      return wC() ? null : (await cC(CC).catch(zC), {
        pack: gC,
        source: "string" === typeof kC ? kC : null
      })
    }
    async function cC(CC) {
      await Promise.all([CC.removeItem(IC.g), CC.removeItem(IC.h)])
    }

    function gC(CC) {
      return (0, IC.n)() ? Promise.resolve(null) : wC(CC, !1, (CC => {
        console.error("Error removing temporary texture pack: ", CC)
      }), IC.n)
    }

    function yC(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const FC = CC.metaData;
      return "object" !== typeof FC || null === FC || "string" !== typeof FC.id ? null : CC
    }
  },
  56160: (CC, FC, zC) => {
    function IC(CC) {
      return null === CC.gameSource ? "player" : "customGame"
    }
    zC.d(FC, {
      b: () => cC,
      d: () => tC,
      e: () => iC,
      f: () => IC
    });
    const wC = /^data:[\w.+/-]*;base64,[A-Za-z0-9+/]*={0,2}$/;

    function cC(CC) {
      return "" === CC || "string" === typeof CC && wC.test(CC)
    }

    function gC(CC) {
      return "object" === typeof CC && null !== CC && ("earth" === CC.type || Object.entries(CC).every((CC => {
        let [FC, zC] = CC;
        return "type" === FC || cC(zC)
      })))
    }
    const yC = /(?:src|image|image-set|cross-fade)\(/i,
      kC = /url\(\s*(?:"(?<doubleQuoted>[^"]*)"|'(?<singleQuoted>[^']*)'|(?<unquoted>[^"'()\s]*))\s*\)/gi,
      GC = /url\(/gi,
      vC = ["https://bloxd.invalid/", "http://bloxd.invalid/"],
      pC = new Set([...vC.map((CC => new URL(CC).origin)), "https://fonts.gstatic.com"]),
      nC = new Set(["https://i.imgur.com/MEcjBFQ.png"]);

    function MC(CC) {
      try {
        return vC.every((FC => {
          const zC = new URL(CC, FC);
          return "data:" === zC.protocol || pC.has(zC.origin) || nC.has(zC.href)
        }))
      } catch {
        return !1
      }
    }

    function NC(CC) {
      var FC, zC;
      if (CC.includes("\\") || yC.test(CC)) return !0;
      const IC = [...CC.matchAll(kC)];
      return IC.length !== (null !== (FC = null === (zC = CC.match(GC)) || void 0 === zC ? void 0 : zC.length) && void 0 !== FC ? FC : 0) || !IC.every((CC => {
        var FC, zC, IC;
        let {
          groups: wC
        } = CC;
        return MC(null !== (FC = null !== (zC = null !== (IC = null === wC || void 0 === wC ? void 0 : wC.doubleQuoted) && void 0 !== IC ? IC : null === wC || void 0 === wC ? void 0 : wC.singleQuoted) && void 0 !== zC ? zC : null === wC || void 0 === wC ? void 0 : wC.unquoted) && void 0 !== FC ? FC : "")
      }))
    }

    function iC(CC) {
      var FC, zC, IC, wC, yC, kC, GC;
      const vC = [...Object.values(null !== (FC = CC.textureOverrides) && void 0 !== FC ? FC : {}), ...Object.values(null !== (zC = CC.modelOverrides) && void 0 !== zC ? zC : {})],
        pC = [...Object.values(null !== (IC = null === (wC = CC.customCss) || void 0 === wC ? void 0 : wC.fontFaces) && void 0 !== IC ? IC : {}), ...Object.values(null !== (yC = null === (kC = CC.customCss) || void 0 === kC ? void 0 : kC.classStyles) && void 0 !== yC ? yC : {})].flatMap((CC => Object.values(null !== CC && void 0 !== CC ? CC : {})));
      return !vC.every(cC) || !Object.values(null !== (GC = CC.skyBoxes) && void 0 !== GC ? GC : {}).every(gC) || pC.some((CC => "string" === typeof CC && NC(CC)))
    }

    function tC(CC, FC) {
      if (null === CC || "player" === FC || !iC(CC)) return CC;
      const zC = {
        ...CC
      };
      return CC.textureOverrides && (zC.textureOverrides = UC(CC.textureOverrides, cC, "texture")), CC.modelOverrides && (zC.modelOverrides = UC(CC.modelOverrides, cC, "model")), CC.skyBoxes && (zC.skyBoxes = UC(CC.skyBoxes, gC, "sky")), CC.customCss && (zC.customCss = JC(CC.customCss)), zC
    }

    function JC(CC) {
      const FC = CC => UC(CC, (CC => "string" === typeof CC && !NC(CC)), "CSS"),
        {
          fontFaces: zC,
          classStyles: IC
        } = fC(CC) ? CC : {},
        wC = {};
      for (const [cC, gC] of Object.entries(fC(IC) ? IC : {})) wC[cC] = FC(gC);
      return {
        fontFaces: (Array.isArray(zC) ? zC : []).map(FC),
        classStyles: wC
      }
    }

    function fC(CC) {
      return "object" === typeof CC && null !== CC && !Array.isArray(CC)
    }

    function UC(CC, FC, zC) {
      const IC = Object.entries(fC(CC) ? CC : {}),
        wC = IC.filter((CC => {
          let [, zC] = CC;
          return !FC(zC)
        }));
      if (wC.length > 0) {
        const CC = wC.map((CC => {
          let [FC] = CC;
          return FC
        }));
        console.warn(`Ignoring a custom game texture pack's ${zC} files that name another site: ${CC.join(", ")}`)
      }
      return Object.fromEntries(IC.filter((CC => {
        let [, zC] = CC;
        return FC(zC)
      })))
    }
  },
  56168: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => NC,
      h: () => SC,
      k: () => UC
    });
    var IC = zC(162),
      wC = zC(3244),
      cC = zC(7059),
      gC = zC(7072),
      yC = zC(40279),
      kC = zC(40276),
      GC = zC(56160),
      vC = zC(45062),
      pC = zC(45036),
      nC = zC(8963);
    const MC = {
      pack: null,
      gameSource: null
    };
    class NC {
      constructor(CC) {
        this.host = CC, this.ready = void 0, this.state = MC, this.playerPack = null, this.onGamePack = !1, this.confirmGamePack = null, this.skippedKeys = new Set, this.ownAnnouncements = new Set, this.listeners = new Map, this.ownListeners = new Set, this.changes = 0, this.picks = 0, this.playerPicked = !1, this.ownChanges = 0, this.zi = !1, (0, gC.k)(), this.ready = this.readStored()
      }
      readyWithin(CC) {
        return Promise.race([this.ready, new Promise((FC => {
          setTimeout(FC, CC)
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
      onPlayerPackChange(CC) {
        return this.ownListeners.add(CC), () => {
          this.ownListeners.delete(CC)
        }
      }
      isUsingCustomGameTexturePack(CC) {
        return (0, pC.f)(this.state, CC)
      }
      setGamePackConfirm(CC) {
        this.confirmGamePack = CC
      }
      subscribe(CC) {
        return this.listeners.set(CC, null), this.ready.then((() => {
          this.deliver(CC)
        })), () => {
          this.listeners.delete(CC)
        }
      }
      async setPlayerPack(CC) {
        const FC = JC(CC) ? null : CC;
        this.picks++, this.playerPicked = !0, this.ownChanges++, this.setOwn(FC), this.change({
          pack: FC,
          gameSource: null
        }, !1);
        const zC = await this.storePlayerPack(FC);
        return zC && this.announce(), zC
      }
      async packForGame(CC, FC, zC) {
        let wC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => !0,
          cC = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        await this.readyWithin(Math.max(0, (null !== zC && void 0 !== zC ? zC : performance.now() + vC.c) - performance.now()));
        const gC = ++this.picks,
          yC = () => this.zi || this.picks !== gC || !wC(),
          kC = () => {
            this.zi || this.picks !== gC || wC() || this.usePlayerPack()
          },
          pC = (0, IC.k)(CC) ? (0, IC.u)(CC) : null;
        if (null === pC) return void this.usePlayerPack();
        let MC = null,
          NC = null;
        const JC = iC(2e4);
        try {
          const CC = await Promise.race([FC.packKey(pC), JC.passed]);
          if (null !== CC && this.onGamePack && this.state.gameSource === CC) return void kC();
          if (null !== CC && this.skippedKeys.has(CC) && !cC) return void(this.zi || this.picks !== gC || this.usePlayerPack());
          MC = null === CC ? null : await Promise.race([tC(pC, CC, FC), JC.passed])
        } catch (SC) {
          const CC = !this.zi && this.picks === gC && this.holdsOtherGamePack(pC);
          this.host.warn(`the texture pack of ${pC} didn't load: ${CC?"the player's own shows":"the pack in play stays"}`, SC), CC && this.usePlayerPack(), kC(), NC = {
            error: SC
          }
        } finally {
          JC.clear()
        }
        if (null !== NC) return void(yC() || this.isUsingCustomGameTexturePack(pC) || !await this.retryAfterFailure(pC, NC.error) || yC() || await this.packForGame(CC, FC, void 0, wC, cC));
        if (yC()) return void kC();
        null !== MC && (0, GC.e)(MC.pack) && (this.host.warn(`the texture pack of ${pC} names files on other sites: the player's own shows`, null), MC = null);
        const fC = null !== MC && null !== this.playerPack && (0, nC.c)(MC.pack, this.playerPack),
          UC = null === MC || fC || await this.confirmed(MC.pack, pC) ? null : MC.key;
        yC() ? kC() : (null !== UC && (this.skippedKeys.add(UC), MC = null), null === MC ? this.usePlayerPack() : (this.skippedKeys.delete(MC.key), this.onGamePack = !0, this.change({
          pack: MC.pack,
          gameSource: MC.key
        }, !0)))
      }
      endGamePack() {
        this.picks++, this.usePlayerPack()
      }
      holdsOtherGamePack(CC) {
        return this.onGamePack && "" !== this.state.gameSource && !this.isUsingCustomGameTexturePack(CC)
      }
      async confirmed(CC, FC) {
        const zC = this.confirmGamePack;
        if (null === zC) return !0;
        try {
          return await zC(CC, FC)
        } catch (IC) {
          return this.host.warn(`the texture pack prompt of ${FC} failed: the pack is skipped`, IC), !1
        }
      }
      async retryAfterFailure(CC, FC) {
        var zC;
        const IC = null === (zC = this.confirmGamePack) || void 0 === zC ? void 0 : zC.failed;
        if (void 0 === IC) return !1;
        try {
          return await IC(CC, FC)
        } catch (FC) {
          return this.host.warn(`the texture pack failure prompt of ${CC} failed: the pack is skipped`, FC), !1
        }
      }
      async readPlayerPack() {
        let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        if (null !== CC && this.ownAnnouncements.delete(CC)) return;
        await this.ready;
        const FC = this.ownChanges;
        let zC;
        try {
          zC = await this.host.store.getItem(gC.c, !0)
        } catch (wC) {
          return void this.host.warn("the stored texture pack didn't read again: the pack in play stays", wC)
        }
        if (this.zi || this.ownChanges !== FC) return;
        const IC = fC(zC);
        (0, nC.e)(IC, this.playerPack) || (this.ownChanges++, this.setOwn(IC), this.onGamePack || this.change({
          pack: IC,
          gameSource: null
        }, !1))
      }
      joinedWithout() {
        this.picks++
      }
      dispose() {
        this.zi = !0, this.listeners.clear()
      }
      async readStored() {
        const {
          store: CC,
          warn: FC
        } = this.host;
        await Promise.all([!1 === this.host.oneShot ? void 0 : (0, kC.e)(CC, !0, (CC => {
          FC("the custom game's texture pack wasn't removed from storage", CC)
        })).then((CC => {
          this.takeOneShot(CC)
        }), (CC => {
          FC("the custom game's texture pack didn't read: the player's own shows", CC)
        })), CC.getItem(gC.c, !0).then((CC => {
          this.takeStoredOwn(CC)
        }), (CC => {
          FC("the stored texture pack didn't read: the default pack shows", CC), this.takeStoredOwn(null)
        }))]), this.update()
      }
      takeOneShot(CC) {
        var FC;
        null === CC || this.zi || this.changes > 0 || this.picks > 0 || ((0, GC.e)(CC.pack) ? this.host.warn("the custom game's texture pack names files on other sites: the player's own shows", null) : (this.onGamePack = !0, this.state = {
          pack: CC.pack,
          gameSource: null !== (FC = CC.source) && void 0 !== FC ? FC : ""
        }))
      }
      takeStoredOwn(CC) {
        if (this.playerPicked || this.zi) return;
        if (this.ownChanges++, this.setOwn(fC(CC)), this.onGamePack) return;
        const FC = {
          pack: this.playerPack,
          gameSource: null
        };
        0 === this.changes ? this.state = FC : this.change(FC, !1)
      }
      async update() {
        const CC = this.playerPack,
          FC = null === CC || void 0 === CC ? void 0 : CC.metaData.id;
        if (!CC || !FC || !this.host.fetchLatest || FC === wC.d || FC === wC.l.CUSTOM) return;
        const zC = wC.m[FC];
        if (void 0 === zC || CC.metaData.version >= zC) return;
        let IC;
        try {
          IC = fC(await this.host.fetchLatest(FC))
        } catch (cC) {
          return void this.host.warn(`texture pack ${FC} didn't update to version ${zC}`, cC)
        }
        null === IC || this.zi || this.playerPack !== CC || (this.ownChanges++, this.setOwn(IC), this.onGamePack || this.change({
          pack: IC,
          gameSource: null
        }, !1), await this.storePlayerPack(IC) && this.announce())
      }
      announce() {
        const CC = (0, yC.b)();
        null !== CC && this.ownAnnouncements.add(CC)
      }
      setOwn(CC) {
        this.playerPack = CC;
        for (const zC of [...this.ownListeners]) try {
          zC()
        } catch (FC) {
          this.host.warn("a texture pack listener threw", FC)
        }
      }
      usePlayerPack() {
        this.onGamePack && this.change({
          pack: this.playerPack,
          gameSource: null
        }, !1)
      }
      async storePlayerPack(CC) {
        try {
          return null === CC ? (await this.host.store.removeItem(gC.c), !0) : await this.host.store.setItem(gC.c, CC)
        } catch (FC) {
          return this.host.warn("the texture pack wasn't stored: it shows until the page reloads", FC), !1
        }
      }
      change(CC, FC) {
        if (!this.zi) {
          this.changes++, this.onGamePack = FC, this.state = CC;
          for (const CC of [...this.listeners.keys()]) this.deliver(CC)
        }
      }
      deliver(CC) {
        if (!this.zi && this.listeners.has(CC) && this.listeners.get(CC) !== this.state) {
          this.listeners.set(CC, this.state);
          try {
            CC(this.state)
          } catch (FC) {
            this.host.warn("a texture pack listener threw", FC)
          }
        }
      }
    }

    function iC(CC) {
      let FC;
      const zC = new Promise(((zC, IC) => {
        FC = setTimeout((() => {
          IC(new Error(`no answer in ${CC} ms`))
        }), CC)
      }));
      return zC.catch((() => {})), {
        passed: zC,
        clear: () => {
          clearTimeout(FC)
        }
      }
    }
    async function tC(CC, FC, zC) {
      const IC = (0, kC.c)(await zC.fetchPack(FC));
      if (null !== IC) return {
        pack: IC,
        key: FC
      };
      const wC = await zC.packKey(CC);
      if (null === wC) return null;
      const cC = (0, kC.c)(await zC.fetchPack(wC));
      if (null === cC) throw new Error(`no texture pack at ${wC}`);
      return {
        pack: cC,
        key: wC
      }
    }

    function JC(CC) {
      return null === CC || CC.metaData.id === wC.d
    }

    function fC(CC) {
      const FC = (0, kC.c)(CC);
      return JC(FC) ? null : FC
    }
    async function UC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : cC.c;
      if (null === CC.pack) return null;
      const {
        packAssets: IC
      } = await zC.e(63).then((() => zC(66971)));
      return IC(CC, FC)
    }

    function SC(CC) {
      const FC = (0, gC.r)();
      return null === FC ? () => {} : (FC.onmessage = FC => {
        CC.readPlayerPack((0, yC.d)(FC.data))
      }, () => {
        FC.close()
      })
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);