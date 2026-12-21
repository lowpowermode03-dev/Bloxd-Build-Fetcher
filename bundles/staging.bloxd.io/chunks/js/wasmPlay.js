export const id = 89;
export const ids = [89];
export const modules = {
  43592: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE,
      g: () => OE
    });
    const uE = "The world isn't loaded, so no blocks can be seen.",
      OE = "The world isn't loaded, so nothing in it can be seen."
  },
  38685: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => IE,
      f: () => cE,
      h: () => CE,
      k: () => ME
    });
    var uE = XE(86),
      OE = XE(5584),
      pE = XE(25),
      lE = XE(2630),
      UE = XE(1806),
      DE = XE(1844),
      qE = XE(1979);

    function CE() {
      const [EE, mE] = (0, uE.useState)(UE.B);
      return (0, uE.useEffect)((() => {
        const EE = () => {
          mE((0, UE.B)())
        };
        return EE(), (0, DE.f)(EE)
      }), []), EE
    }

    function IE() {
      return null === (0, UE.B)() && pE.e.get("clientEscMenuOptions").showChat
    }

    function cE() {
      return (0, pE.m)(["clientEscMenuOptions"]), CE(), IE()
    }

    function LE(EE) {
      lE.gameBridge.send("setServerCookie", {
        key: OE.b,
        value: String(EE)
      })
    }

    function ME() {
      const EE = !cE();
      (0, uE.useEffect)((() => {
        LE(EE)
      }), [EE]), (0, qE.c)("gameConnectionResumed", (() => {
        LE(EE)
      }))
    }
  },
  7615: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => CE
    });
    var uE = XE(25),
      OE = XE(33),
      pE = XE(1649),
      lE = XE(1726);
    const UE = 3e4,
      DE = 1e3;

    function qE() {
      return "visible" === document.visibilityState && "inGame" === uE.e.get("gameState") && (0, pE.u)()
    }

    function CE(EE, mE) {
      (0, lE.m)() || function(EE, mE, XE) {
        let uE = 0;
        const OE = setInterval((() => {
          mE() && (uE += DE, uE >= EE && (clearInterval(OE), XE()))
        }), DE)
      }(UE, qE, (() => {
        mE().then((() => {
          EE(`saved for the player after ${UE/1e3} s of play`), (0, lE.D)(), OE.n.DI("chat", {
            content: [{
              str: "Saved a debug file to your downloads: please send it to us with a screenshot of the game.",
              style: {
                color: "#ffd84a"
              }
            }]
          })
        }))
      }))
    }
  },
  12701: (EE, mE, XE) => {
    function uE(EE, mE) {
      return 0 === EE.length ? 0 : EE[Math.min(EE.length - 1, Math.floor(mE * EE.length))]
    }

    function OE(EE) {
      return EE.toFixed(1)
    }
    XE.d(mE, {
      b: () => OE,
      e: () => uE
    })
  },
  38627: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => uE
    });
    const uE = new Set(["chunkBorders"])
  },
  42052: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE,
      c: () => uE
    });
    const uE = 3,
      OE = {
        recording: !1,
        clipping: !1,
        hasClipBuffer: !1,
        seconds: 0
      }
  },
  38919: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => pE,
      e: () => qE
    });
    var uE = XE(2093),
      OE = XE(4493);

    function pE(EE) {
      var mE;
      return {
        ...OE.c.store,
        yaw: OE.c.store.yaw + (null !== (mE = uE.d[EE].previewYaw) && void 0 !== mE ? mE : 0)
      }
    }

    function lE(EE, mE) {
      EE instanceof Promise ? EE.then(mE).catch((EE => {
        console.error("Couldn't open the preview", EE)
      })) : mE(EE)
    }
    class UE {
      constructor(EE) {
        this.opened = null, this.view = null, this.size = null, this.closed = !1, lE(EE, (EE => {
          this.closed ? EE.close() : (this.opened = EE, null !== this.size && EE.resize(this.size.width, this.size.height), null !== this.view && EE.show(this.view))
        }))
      }
      show(EE) {
        var mE;
        this.view = EE, null === (mE = this.opened) || void 0 === mE || mE.show(EE)
      }
      resize(EE, mE) {
        var XE;
        this.size = {
          width: EE,
          height: mE
        }, null === (XE = this.opened) || void 0 === XE || XE.resize(EE, mE)
      }
      close() {
        var EE;
        this.closed = !0, null === (EE = this.opened) || void 0 === EE || EE.close(), this.opened = null
      }
    }
    class DE {
      constructor(EE) {
        this.ready = void 0, this.opened = null, this.size = null, this.cosmetics = new Map, this.armour = null, this.parked = !1, this.still = !1, this.sceneShown = !1, this.closed = !1, this.ready = Promise.resolve(EE).then((EE => EE.ready)), lE(EE, (EE => {
          if (this.closed) EE.close();
          else {
            this.opened = EE, null !== this.size && EE.resize(...this.size);
            for (const [mE, XE] of this.cosmetics) EE.setCosmetic(mE, XE);
            null !== this.armour && EE.setArmour(this.armour), this.still && EE.setStill(!0), this.sceneShown && EE.showScene(!0), this.parked && EE.setParked(!0)
          }
        }))
      }
      get dev() {
        return this.opened.dev
      }
      isReady() {
        var EE, mE;
        return null !== (EE = null === (mE = this.opened) || void 0 === mE ? void 0 : mE.isReady()) && void 0 !== EE && EE
      }
      setCosmetic(EE, mE) {
        var XE;
        this.cosmetics.set(EE, mE), null === (XE = this.opened) || void 0 === XE || XE.setCosmetic(EE, mE)
      }
      setNametag(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.setNametag(EE)
      }
      playEmote(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.playEmote(EE)
      }
      setArmour(EE) {
        var mE;
        this.armour = EE, null === (mE = this.opened) || void 0 === mE || mE.setArmour(EE)
      }
      showScene(EE) {
        var mE;
        this.sceneShown = EE, null === (mE = this.opened) || void 0 === mE || mE.showScene(EE)
      }
      setParked(EE) {
        var mE;
        this.parked = EE, null === (mE = this.opened) || void 0 === mE || mE.setParked(EE)
      }
      setStill(EE) {
        var mE;
        this.still = EE, null === (mE = this.opened) || void 0 === mE || mE.setStill(EE)
      }
      setOrbit(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.setOrbit(EE)
      }
      resetCamera() {
        var EE;
        null === (EE = this.opened) || void 0 === EE || EE.resetCamera()
      }
      setZoom(EE) {
        var mE;
        null === (mE = this.opened) || void 0 === mE || mE.setZoom(EE)
      }
      async untilDrawn(EE) {
        var mE;
        await this.ready, await (null === (mE = this.opened) || void 0 === mE ? void 0 : mE.untilDrawn(EE))
      }
      async untilShown() {
        var EE, mE;
        await this.ready, await (null === (EE = this.opened) || void 0 === EE || null === (mE = EE.untilShown) || void 0 === mE ? void 0 : mE.call(EE))
      }
      drawWaitState() {
        var EE, mE, XE;
        return null === this.opened ? {
          opened: "false"
        } : null !== (EE = null === (mE = (XE = this.opened).drawWaitState) || void 0 === mE ? void 0 : mE.call(XE)) && void 0 !== EE ? EE : {}
      }
      cantDraw() {
        var EE, mE, XE;
        return null !== (EE = null === (mE = this.opened) || void 0 === mE || null === (XE = mE.cantDraw) || void 0 === XE ? void 0 : XE.call(mE)) && void 0 !== EE && EE
      }
      resize() {
        for (var EE, mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        this.size = XE, null === (EE = this.opened) || void 0 === EE || EE.resize(...XE)
      }
      close() {
        var EE;
        this.closed = !0, null === (EE = this.opened) || void 0 === EE || EE.close(), this.opened = null
      }
    }
    const qE = new class {
      constructor() {
        this.host = null, this.makeDefault = null
      }
      setHost(EE) {
        this.host = EE
      }
      setDefaultHost(EE) {
        this.makeDefault = EE
      }
      hostNow() {
        return this.current()
      }
      current() {
        if (null === this.host) {
          if (null === this.makeDefault) throw new Error("no preview host");
          this.host = this.makeDefault()
        }
        return this.host
      }
      openMob(EE) {
        return new UE(this.current().openMob(EE))
      }
      openPet(EE) {
        return new UE(this.current().openPet(EE))
      }
      openMobLineup(EE) {
        return new UE(this.current().openMobLineup(EE))
      }
      client() {
        return this.current().client
      }
      openCharacter(EE, mE) {
        return new DE(this.current().openCharacter(EE, mE))
      }
    }
  },
  43686: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      reportLowDroppedToClassic: () => LE,
      reportShaderPackCouldntRun: () => IE,
      reportShaderPackFailedInGame: () => cE,
      reportShaderPackSession: () => ME
    });
    var uE = XE(739),
      OE = XE(937),
      pE = XE(2027),
      lE = XE(2433),
      UE = XE(2032),
      DE = XE(41697),
      qE = XE(1246),
      CE = XE(5726);

    function IE(EE) {
      (0, lE.reportClientError)("matchmake_failed", EE, uE.o[uE.o.SHADER_PACK])
    }

    function cE() {
      IE("shaderPack:failedToCompile"), CE.shaderPackPage.loadActivePreset().then((async EE => {
        if (null !== EE && void 0 !== EE && EE.presetCopy) {
          const {
            turnOffFailedPreset: mE
          } = await XE.e(185).then((() => XE(10120)));
          await mE(EE.presetCopy)
        } else if (null !== EE && void 0 !== EE && EE.fromTestArm) {
          const {
            noteShaderPackPresetV2LowFailed: EE
          } = await Promise.resolve().then((() => XE(5801)));
          EE()
        }
      })).catch((EE => {
        console.error("Failed to turn off the shader pack preset", EE)
      }))
    }

    function LE() {
      IE("shaderPack:lowDroppedToClassic"), CE.shaderPackPage.loadActivePreset().then((async EE => {
        if (null !== EE && void 0 !== EE && EE.presetCopy) {
          const {
            turnOffFailedPreset: mE
          } = await XE.e(185).then((() => XE(10120)));
          await mE(EE.presetCopy)
        } else if (null !== EE && void 0 !== EE && EE.fromTestArm) {
          const {
            noteShaderPackPresetV2LowDroppedOnGl: EE
          } = await Promise.resolve().then((() => XE(5801)));
          EE()
        }
      })).catch((EE => {
        console.error("Failed to turn off the Low WebGL2 dropped", EE)
      }))
    }
    async function ME(EE, mE) {
      var XE;
      const uE = null === (XE = await CE.shaderPackPage.preload()) || void 0 === XE ? void 0 : XE.listing,
        lE = (0, DE.c)();
      uE && null !== lE && await UE.b.reportShaderPackSession(EE, {
        packId: uE.packId,
        sourceHash: uE.sourceHash,
        game: (0, pE.e)(mE, OE.C, "other"),
        playSessionId: lE,
        visitSessionId: (0, qE.getVisitSessionId)()
      })
    }
  },
  12917: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => DE,
      f: () => lE,
      j: () => UE,
      k: () => pE
    });
    let uE = Promise.resolve(),
      OE = !1;

    function pE(EE) {
      uE = EE, OE = !1;
      const mE = () => {
        uE === EE && (OE = !1)
      };
      EE.then(mE, mE)
    }

    function lE() {
      return uE
    }

    function UE() {
      OE = !0
    }

    function DE() {
      return OE
    }
  },
  41705: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => UE,
      d: () => lE,
      g: () => DE
    });
    var uE = XE(41708);
    let OE = 0;
    const pE = new Set;

    function lE(EE) {
      OE++;
      const mE = (0, uE.c)(),
        XE = () => {
          if (mE(), OE--, 0 === OE)
            for (const EE of [...pE]) EE()
        };
      return EE.then(XE, XE), EE
    }

    function UE() {
      return OE > 0
    }

    function DE(EE) {
      return new Promise((mE => {
        let XE = !1;
        const uE = () => {
            XE || (XE = !0, clearTimeout(lE), pE.delete(uE), setTimeout(mE, 0))
          },
          lE = setTimeout(uE, EE);
        0 !== OE ? pE.add(uE) : uE()
      }))
    }
  },
  41680: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => lE,
      d: () => pE
    });
    const uE = 2;

    function OE(EE) {
      var mE;
      return !0 !== (null === EE || void 0 === EE ? void 0 : EE.saveData) && !/2g$/.test(null !== (mE = null === EE || void 0 === EE ? void 0 : EE.effectiveType) && void 0 !== mE ? mE : "")
    }

    function pE() {
      return OE(navigator.connection)
    }

    function lE(EE) {
      return function(EE, mE, XE) {
        return void 0 !== EE && OE(EE) && "cellular" !== EE.type && (XE || void 0 !== mE && mE > 0 && mE <= uE)
      }(navigator.connection, navigator.hardwareConcurrency, EE)
    }
  },
  10281: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => pE,
      i: () => OE
    });
    let uE = null;

    function OE(EE) {
      uE = EE
    }

    function pE(EE) {
      return null !== uE && uE(EE)
    }
  },
  43689: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE,
      g: () => CE
    });
    var uE = XE(939),
      OE = XE(2530),
      pE = XE(1562),
      lE = XE(12858);
    const UE = [250, 500, 1e3, 2e3, 1250],
      DE = 406;

    function qE(EE) {
      if ("object" !== typeof EE || null === EE) return !1;
      const {
        code: mE,
        message: XE
      } = EE, OE = uE.e.duplicateLobbyNameError;
      return (mE === OE.code || mE === DE) && (XE === OE.text || XE === OE.text + uE.k)
    }
    async function CE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : OE.b;
      for (let OE = 0;; OE++) {
        let lE;
        (0, pE.x)(mE);
        try {
          return await EE()
        } catch (uE) {
          if (lE = UE[OE], void 0 === lE || !qE(uE)) throw uE
        }
        await XE(lE, mE)
      }
    }
    const IE = new Set([uE.e.duplicateLobbyNameError.code, uE.e.lobbyCantBeCreated.code, uE.e.roomDisposedEarlyError.code, uE.e.roomDisposedLateError.code, uE.e.serverRoomLimitReached.code]);

    function cE(EE) {
      if (qE(EE)) return !0;
      const mE = (0, lE.h)(EE);
      return "number" === typeof mE && IE.has(mE)
    }
  },
  43748: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => lE
    });
    var uE = XE(981),
      OE = XE(129);
    const pE = new Set(["mali_midgard", "powervr_rogue", "adreno_3_5"]);

    function lE() {
      return "undefined" !== typeof window && (EE = (0, OE.isMobile)(), mE = (0, uE.b)(), EE && null !== mE && pE.has(mE));
      var EE, mE
    }
  },
  12852: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => qE,
      i: () => DE
    });
    var uE = XE(460);

    function OE(EE) {
      if (!EE.startsWith("{")) return EE;
      let mE;
      try {
        mE = JSON.parse(EE)
      } catch {
        return EE
      }
      return function(EE) {
        if (null === (0, uE.qd)(EE)) return !1;
        const {
          params: mE
        } = EE;
        return void 0 === mE || "object" === typeof mE && null !== mE && Object.values(mE).every((EE => "string" === typeof EE))
      }(mE) ? mE : EE
    }
    var pE = XE(1530),
      lE = XE(1580);

    function UE(EE) {
      return (0, pE.A)(lE.c.get().getCurrentLanguageCode(), EE.translationKey, EE.params)
    }

    function DE(EE) {
      const mE = OE(EE);
      return "string" === typeof mE ? mE : UE(mE)
    }

    function qE(EE) {
      const mE = OE(EE);
      return "string" === typeof mE ? mE : UE({
        translationKey: "moderation:kicked",
        params: {
          reason: UE(mE)
        }
      })
    }
  },
  41689: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => zE,
      e: () => QE
    });
    var uE = XE(769),
      OE = XE(170),
      pE = XE(1056),
      lE = XE(5584),
      UE = XE(765),
      DE = XE(3906),
      qE = XE(460),
      CE = XE(775),
      IE = XE(2501),
      cE = XE(1669),
      LE = XE(6991),
      ME = XE(129),
      eE = XE(848),
      AE = XE(2391),
      PE = XE(799),
      oE = XE(41697),
      JE = XE(51),
      TE = XE(1246),
      yE = XE(2217),
      bE = XE(1063),
      HE = XE(41325),
      hE = XE(1817),
      jE = XE(38685);

    function zE() {
      var EE, mE;
      return [...null !== (EE = navigator.languages) && void 0 !== EE ? EE : [null !== (mE = navigator.language) && void 0 !== mE ? mE : "none"], "En-Gb"]
    }

    function QE(EE, mE, XE, QE, SE) {
      const iE = (0, uE.k)(mE) ? (0, uE.u)(mE) : null,
        sE = EE.isLoggedIn() && void 0 !== (0, OE.e)(pE.q, eE.siteUsed) ? (0, bE.g)() : null,
        {
          review: RE
        } = (0, hE.d)(),
        BE = {
          cookies: (0, AE.getAllCookiesForGameNameWithVariation)(mE),
          isMobile: (0, ME.isMobile)(),
          isUsingCustomGameTexturePack: null !== iE && SE(iE),
          generalCookies: {
            joinDiscord: !!JE.f.getItem("DiscordPressed"),
            newGo: LE.b,
            ...(0, yE.h)(EE.getMetricsCookies()),
            trafficCode: QE,
            compliance: ME.compliance,
            [lE.b]: String(!(0, jE.e)())
          },
          browserInfo: {
            ua: window.navigator.userAgent,
            name: (0, ME.getBrowserName)(),
            version: (0, ME.getBrowserVersion)(),
            platform: navigator.platform,
            platformType: (0, ME.getPlatformType)(),
            deviceType: (0, PE.d)()
          },
          isLoggedIn: EE.isLoggedIn(),
          lobbyName: XE,
          languages: zE(),
          version: UE.d,
          siteUsed: eE.siteUsed,
          subsiteUsed: eE.subsiteUsed,
          playSessionId: (0, oE.j)(mE),
          visitSessionId: (0, TE.getVisitSessionId)(),
          clientReason: IE.m.reason,
          budgetBasis: (0, HE.j)(),
          utcOffsetMinutes: (0, DE.e)(),
          ...null !== cE.p && {
            diagClaim: cE.p.claimId
          },
          ...null !== sE && {
            webGpuLoss: sE
          },
          ...null !== RE && {
            review: RE
          }
        };
      return null !== iE && (0, qE.mc)(iE) ? (BE.lobbyName = (0, uE.g)(iE, (0, uE.s)(mE), XE), {
        roomName: `classic_${CE.i}`,
        joinOptions: BE
      }) : {
        roomName: mE,
        joinOptions: BE
      }
    }
  },
  12698: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => pE,
      g: () => OE
    });
    let uE = null;

    function OE() {
      uE = performance.now()
    }

    function pE() {
      return uE
    }
  },
  38752: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      f: () => pE,
      j: () => lE
    });
    var uE = XE(38573);
    let OE = null;

    function pE(EE) {
      OE = null === EE ? null : {
        ...EE
      }
    }

    function lE(EE) {
      return null === OE ? EE : {
        horizontal: Math.min(EE.horizontal, OE.horizontal),
        vertical: Math.min(EE.vertical, OE.vertical)
      }
    }

    function UE(EE) {
      const [mE, XE] = (0, uE.d)(EE);
      return null === OE ? [mE, XE] : [Math.max(EE[0], Math.min(mE, OE.horizontal)), Math.max(EE[1], Math.min(XE, OE.vertical))]
    }
  },
  7832: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => QE,
      C: () => SE,
      D: () => oE,
      G: () => lE,
      H: () => UE,
      K: () => jE,
      d: () => hE,
      g: () => TE,
      h: () => sE,
      k: () => iE,
      n: () => PE,
      r: () => bE,
      s: () => JE,
      v: () => yE,
      x: () => zE
    });
    var uE = XE(7839);
    const OE = {
      lockPointer: () => !1,
      unlockPointer: () => {},
      leaveGame: () => {}
    };
    let pE = OE;

    function lE(EE) {
      pE = null !== EE && void 0 !== EE ? EE : OE
    }

    function UE() {
      return pE
    }
    const DE = new Set,
      qE = new Set;
    let CE = -1;
    const IE = new Set,
      cE = new Set;
    let LE = 0,
      ME = 0;
    const eE = new Set,
      AE = new Set;

    function PE(EE) {
      return DE.add(EE), () => {
        DE.delete(EE)
      }
    }

    function oE(EE, mE) {
      for (const uE of DE) try {
        uE(EE)
      } catch (XE) {
        mE(XE)
      }
    }

    function JE(EE) {
      return qE.add(EE), () => {
        qE.delete(EE)
      }
    }

    function TE(EE, mE) {
      const XE = CE < 0 ? 0 : EE - CE;
      CE = EE;
      for (const OE of qE) try {
        OE(XE)
      } catch (uE) {
        mE(uE)
      }
    }

    function yE(EE) {
      return IE.add(EE), () => {
        IE.delete(EE)
      }
    }

    function bE(EE) {
      return cE.add(EE), () => {
        cE.delete(EE)
      }
    }
    let HE = 0;

    function hE(EE) {
      HE += EE
    }

    function jE() {
      const EE = HE;
      return HE = 0, EE
    }

    function zE(EE) {
      return eE.add(EE), () => {
        eE.delete(EE)
      }
    }

    function QE(EE) {
      return AE.add(EE), () => {
        AE.delete(EE)
      }
    }

    function SE() {
      LE = 0, ME = 0, CE = -1
    }

    function iE(EE, mE) {
      if ("paced" === EE) return ME += mE, null;
      if ("drawn" !== EE && "skipped" !== EE) return null;
      const XE = mE + ME;
      return ME = 0, XE
    }

    function sE(EE, mE, XE, OE) {
      const pE = (0, uE.i)(mE),
        lE = EE > 0 ? performance.now() : 0;
      for (let uE = 0; uE < EE; uE++)
        for (const EE of eE) try {
          EE()
        } catch (UE) {
          OE(UE)
        }
      if (EE > 0 && hE(performance.now() - lE), null !== XE) {
        for (const EE of IE) try {
          EE(XE)
        } catch (UE) {
          OE(UE)
        }
        LE += XE
      }
      if ("drawn" === mE) {
        const EE = LE;
        LE = 0;
        for (const mE of cE) try {
          mE(EE)
        } catch (UE) {
          OE(UE)
        }
      }
      for (const uE of AE) try {
        uE(EE, pE)
      } catch (UE) {
        OE(UE)
      }
    }
  },
  43589: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => DE
    });
    var uE = XE(43592),
      OE = XE(42052);

    function pE(EE) {
      return {
        current: () => EE,
        watch: () => () => {}
      }
    }

    function lE() {}
    const UE = Object.freeze([0, 0, 0]),
      DE = {
        states: {
          health: pE({
            health: null,
            maxHealth: null,
            shield: null,
            maxShield: null
          }),
          inventory: pE({
            player: [],
            chestOrCreative: [],
            chest: null,
            creative: !1,
            selectedSlot: 0,
            freeSlots: 0
          }),
          hotbar: pE({
            items: [],
            ammo: 0,
            selectedSlot: null
          }),
          stationItems: pE({
            enchantable: {},
            salvageable: {}
          }),
          itemInfo: pE({}),
          creativeVisibility: pE({
            publicLobby: !1,
            shownInGame: {}
          }),
          aura: pE(null),
          heldItemAim: pE({
            gun: !1,
            aimable: !1,
            chargeName: null,
            dashName: null
          }),
          crouching: pE(!1),
          gliderBoostFuel: pE(0),
          flight: pE({
            canFly: !1,
            flying: !1
          }),
          crafting: pE({
            focus: null,
            recipes: [],
            detail: null
          }),
          players: pE({
            ids: [],
            byId: {},
            localId: null
          }),
          lobbyLeaderboardRows: pE({}),
          fullInventory: pE(!1),
          crosshairTarget: pE({
            interactPrompt: null,
            blockText: null,
            neededTool: null
          }),
          localPlayerAlive: pE(!0),
          freeCamera: pE({
            allowed: !1,
            movesFly: !1
          }),
          replay: pE(null),
          replayEdits: pE(null),
          replayRecorder: pE(OE.b),
          replayVideoExporting: pE(!1)
        },
        events: {
          hotbarSlotRequested: {
            watch: () => () => {}
          },
          hotbarScrolled: {
            watch: () => () => {}
          },
          hotbarDropRequested: {
            watch: () => () => {}
          },
          inventoryDropRequested: {
            watch: () => () => {}
          },
          numberKeyPressed: {
            watch: () => () => {}
          },
          chestToggled: {
            watch: () => () => {}
          },
          chestRefreshed: {
            watch: () => () => {}
          },
          inventorySynced: {
            watch: () => () => {}
          },
          enchantingTableOpened: {
            watch: () => () => {}
          },
          cosmeticsUpdated: {
            watch: () => () => {}
          },
          shotDamageToShow: {
            watch: () => () => {}
          },
          boardEditRequested: {
            watch: () => () => {}
          },
          kill: {
            watch: () => () => {}
          },
          chatReceived: {
            watch: () => () => {}
          },
          chatRemoved: {
            watch: () => () => {}
          },
          ironChestOpenRequested: {
            watch: () => () => {}
          },
          localEffectUpdated: {
            watch: () => () => {}
          },
          localPlayerAliveSet: {
            watch: () => () => {}
          },
          replayUiActionRequested: {
            watch: () => () => {}
          },
          replayViewerRequested: {
            watch: () => () => {}
          }
        },
        commands: {
          selectHotbarSlot: lE,
          removeInventoryItem: () => !1,
          swapInventorySlots: () => !1,
          moveInventoryItem: () => !1,
          quickMoveInventoryItem: () => null,
          closeChest: lE,
          setInventoryOpen: lE,
          changeIronChestPasskey: lE,
          dragReplayCamera: lE,
          applyTemporaryThirdPerson: lE,
          holdEmoteWheel: lE,
          recordFlyingMiddleText: lE,
          focusCrafting: lE,
          craftRecipe: () => ({
            VC: 0,
            yC: null,
            amountAddedToSlot: 0
          }),
          salvageItem: () => !1,
          enchantItem: lE,
          setShopOpen: lE,
          buyShopItem: lE,
          saveBedwarsQuickBuy: lE,
          setLobbyPromoShown: lE,
          lobbyManage: lE,
          sendChatMessage: () => !1,
          ignorePlayer: lE,
          reportPlayer: lE,
          reportWorldCodeChat: lE,
          requestDiscordReportKey: lE,
          reportLobbyOrGame: lE,
          playEmote: lE,
          updateMyCosmetic: lE,
          writeOnBoard: lE,
          writeBook: lE,
          writeNameTag: lE,
          setCustomLobbyBlock: lE,
          openIronChest: lE,
          sendCodeCollab: lE,
          clickCodeBlock: lE,
          bindCustomButtonKeys: lE,
          pressCustomButton: lE,
          moveReplayFreecam: lE,
          holdReplayFreecamVertical: lE,
          respawn: lE,
          wakeUp: lE,
          requestLeaderboard: lE,
          completeTask: lE,
          setServerCookie: lE,
          achievementRequest: lE,
          answerUiRequest: lE,
          chooseRewardedAd: lE,
          answerCreatorPurchase: lE,
          setCameraZoom: lE,
          setFreeCameraMovesFly: lE,
          setBlockHighlight: lE,
          setCrosshairInteractPrompt: lE,
          setLookSensitivity: lE,
          replayAction: lE,
          setReplayPlaying: lE,
          seekReplay: lE,
          setReplayCameraMode: lE,
          syncReplayCameraMode: lE,
          setReplayCameraKeyframe: lE,
          moveReplayCameraKeyframe: lE,
          deleteReplayCameraKeyframes: lE,
          setReplayPlaybackMark: lE,
          cropReplay: () => !1,
          holdReplayForShaderPackFailure: lE,
          exportReplayVideo: lE,
          toggleRecording: lE,
          saveClip: lE,
          setRecorderPrefs: lE,
          setReplayViewerOpen: lE
        },
        queries: {
          enchantingOffer: () => ({
            perks: [],
            options: []
          }),
          worldCodeAiChunk: () => uE.c,
          worldCodeAiGameState: () => uE.g
        },
        lookups: {
          localPos: () => UE,
          targetedBlockPos: () => null,
          blockAtViewPoint: () => null,
          momentumFrac: () => 0,
          screenPos: () => ({
            x: 0,
            y: 0
          }),
          cameraZoom: () => 0,
          freeCameraPos: () => null,
          blocksStandingOn: () => [],
          dropAhead: () => !1,
          replayCamera: () => null,
          leaveGameReloadsPage: () => !1,
          codeBlockClickable: () => !1
        }
      }
  },
  7861: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE,
      h: () => pE,
      i: () => lE,
      k: () => uE,
      m: () => UE
    });
    const uE = {
        Mouse1: 1,
        Mouse2: 2,
        Mouse3: 3,
        "Alt+Left Click": 4,
        F2: 5,
        F4: 6,
        F5: 7,
        F8: 8,
        F9: 9,
        Digit0: 10,
        Digit1: 11,
        Digit2: 12,
        Digit3: 13,
        Digit4: 14,
        Digit5: 15,
        Digit6: 16,
        Digit7: 17,
        Digit8: 18,
        Digit9: 19,
        KeyQ: 20,
        KeyW: 21,
        KeyE: 22,
        KeyR: 23,
        KeyT: 24,
        KeyY: 25,
        KeyU: 26,
        KeyI: 27,
        KeyO: 28,
        KeyP: 29,
        KeyA: 30,
        KeyS: 31,
        KeyD: 32,
        KeyF: 33,
        KeyG: 34,
        KeyH: 35,
        KeyJ: 36,
        KeyK: 37,
        KeyL: 38,
        KeyZ: 39,
        KeyX: 40,
        KeyC: 41,
        KeyV: 42,
        KeyB: 43,
        KeyN: 44,
        KeyM: 45,
        ArrowUp: 46,
        ArrowLeft: 47,
        ArrowRight: 48,
        ArrowDown: 49,
        ShiftLeft: 50,
        ShiftRight: 51,
        ControlLeft: 52,
        ControlRight: 53,
        Minus: 54,
        Equal: 55,
        BracketLeft: 56,
        BracketRight: 57,
        Tab: 58,
        Space: 59,
        CapsLock: 60,
        Backslash: 61,
        IntlBackslash: 62,
        PageUp: 63,
        PageDown: 64,
        Backquote: 65,
        Comma: 66,
        IntlRo: 67,
        IntlYen: 68,
        Period: 69,
        Quote: 70,
        Semicolon: 71,
        Slash: 72,
        AltLeft: 73,
        AltRight: 74,
        Backspace: 75,
        ContextMenu: 76,
        Enter: 77,
        MetaLeft: 78,
        MetaRight: 79,
        Convert: 80,
        KanaMode: 81,
        Lang1: 82,
        Lang2: 83,
        Lang3: 84,
        Lang4: 85,
        Lang5: 86,
        NonConvert: 87,
        Delete: 88,
        End: 89,
        Help: 90,
        Home: 91,
        Insert: 92,
        NumLock: 93,
        Numpad0: 94,
        Numpad1: 95,
        Numpad2: 96,
        Numpad3: 97,
        Numpad4: 98,
        Numpad5: 99,
        Numpad6: 100,
        Numpad7: 101,
        Numpad8: 102,
        Numpad9: 103,
        NumpadAdd: 104,
        NumpadBackspace: 105,
        NumpadClear: 106,
        NumpadClearEntry: 107,
        NumpadComma: 108,
        NumpadDecimal: 109,
        NumpadDivide: 110,
        NumpadEnter: 111,
        NumpadEqual: 112,
        NumpadHash: 113,
        NumpadMemoryAdd: 114,
        NumpadMemoryClear: 115,
        NumpadMemoryRecall: 116,
        NumpadMemoryStore: 117,
        NumpadMemorySubtract: 118,
        NumpadMultiply: 119,
        NumpadParenLeft: 120,
        NumpadParenRight: 121,
        NumpadStar: 122,
        NumpadSubtract: 123,
        Escape: 124,
        F1: 125,
        F3: 126,
        F6: 127,
        F7: 128,
        F10: 129,
        F11: 130,
        F12: 131,
        F13: 132,
        F14: 133,
        F15: 134,
        F16: 135,
        F17: 136,
        F18: 137,
        F19: 138,
        F20: 139,
        F21: 140,
        F22: 141,
        F23: 142,
        F24: 143,
        Fn: 144,
        FnLock: 145,
        PrintScreen: 146,
        ScrollLock: 147,
        Pause: 148,
        BrowserBack: 149,
        BrowserFavorites: 150,
        BrowserForward: 151,
        BrowserHome: 152,
        BrowserRefresh: 153,
        BrowserSearch: 154,
        BrowserStop: 155,
        Eject: 156,
        LaunchApp1: 157,
        LaunchApp2: 158,
        LaunchMail: 159,
        MediaPlayPause: 160,
        MediaSelect: 161,
        MediaStop: 162,
        MediaTrackNext: 163,
        MediaTrackPrevious: 164,
        Power: 165,
        Sleep: 166,
        AudioVolumeDown: 167,
        AudioVolumeMute: 168,
        AudioVolumeUp: 169,
        WakeUp: 170,
        Hyper: 171,
        Super: 172,
        Turbo: 173,
        Abort: 174,
        Resume: 175,
        Suspend: 176,
        Again: 177,
        Copy: 178,
        Cut: 179,
        Find: 180,
        Open: 181,
        Paste: 182,
        Props: 183,
        Select: 184,
        Undo: 185,
        Hiragana: 186,
        Katakana: 187,
        TouchJump: 188,
        TouchCrouch: 189,
        TouchPov: 190,
        TouchZoom: 191,
        TouchAction1: 192,
        TouchAction2: 193,
        TouchAction3: 194,
        TouchAttack: 195,
        TouchUse: 196
      },
      OE = ["forward", "backward", "left", "right", "sprint", "jump", "crouch", "primary-fire", "alt-fire", "SpecialAction1", "SpecialAction2", "ReloadGun", "DropItem", "mid-fire", "Zoom", "SwapCameraZoom", "OpenInventory", "OpenLobbyLeaderboard", "OpenShop", "OpenCharacterCustomization", "OpenSettings", "OpenSettingsPage", "OpenInviteLink", "OpenTasksAndLeaderboard", "OpenCodeEditor", "OpenEmoteWheel", "HideUi", "ShowDebugOverlay", "HotBarSlot1", "HotBarSlot2", "HotBarSlot3", "HotBarSlot4", "HotBarSlot5", "HotBarSlot6", "HotBarSlot7", "HotBarSlot8", "HotBarSlot9", "HotBarSlot10", "toggleFreeCam", "freeCamForward", "freeCamBackward", "freeCamLeft", "freeCamRight", "freeCamUp", "freeCamDown", "recordGame", "recordClip", "replayViewerOpen", "replayPlayPause", "replaySkipBack", "replaySkipForward", "replayChangeCameraMode", "replayLoad", "replaySave", "replaySaveAs", "replayExit", "replaySpeedUp", "replaySpeedDown", "replayTimelineZoomIn", "replayTimelineZoomOut", "replayRecordKeyframe", "replayExportVideo", "AltHeld", "CtrlCrouch", "KeyYPressed", "KeyXPressed", "ToggleFullCoordinateOverlay", "TouchAction1", "TouchAction2", "TouchAction3", "TouchDig", "TouchHold", "TouchTap", "TouchInteract", "TouchBoost", "Custom0", "Custom1", "Custom2", "Custom3", "Custom4", "Custom5", "Custom6", "Custom7", "Custom8", "Custom9", "Custom10", "Custom11", "Custom12", "Custom13", "Custom14", "Custom15"],
      pE = {
        forward: [21, 46],
        backward: [31, 49],
        left: [30, 47],
        right: [32, 48],
        sprint: [50, 51],
        jump: [59],
        crouch: [52, 41, 60, 61, 62, 53],
        "primary-fire": [1],
        "alt-fire": [3, 22],
        SpecialAction1: [23],
        SpecialAction2: [33],
        ReloadGun: [23],
        DropItem: [20],
        "mid-fire": [2, 4],
        Zoom: [42],
        SwapCameraZoom: [29, 7],
        OpenInventory: [58],
        OpenLobbyLeaderboard: [34],
        OpenShop: [43],
        OpenCharacterCustomization: [44],
        OpenSettings: [28],
        OpenSettingsPage: [],
        OpenInviteLink: [27],
        OpenTasksAndLeaderboard: [45],
        OpenCodeEditor: [8],
        OpenEmoteWheel: [39, 2],
        HideUi: [6],
        ShowDebugOverlay: [5],
        HotBarSlot1: [11],
        HotBarSlot2: [12],
        HotBarSlot3: [13],
        HotBarSlot4: [14],
        HotBarSlot5: [15],
        HotBarSlot6: [16],
        HotBarSlot7: [17],
        HotBarSlot8: [18],
        HotBarSlot9: [19],
        HotBarSlot10: [10],
        toggleFreeCam: [9],
        freeCamForward: [46],
        freeCamBackward: [49],
        freeCamLeft: [47],
        freeCamRight: [48],
        freeCamUp: [63],
        freeCamDown: [64],
        recordGame: [56],
        recordClip: [35],
        replayViewerOpen: [26],
        replayPlayPause: [42, 58],
        replaySkipBack: [20],
        replaySkipForward: [22],
        replayChangeCameraMode: [23],
        replayLoad: [38],
        replaySave: [37],
        replaySaveAs: [36],
        replayExit: [29],
        replaySpeedUp: [55],
        replaySpeedDown: [54],
        replayTimelineZoomIn: [10],
        replayTimelineZoomOut: [19],
        replayRecordKeyframe: [24],
        replayExportVideo: [40]
      },
      lE = {
        jump: [188],
        crouch: [189],
        SwapCameraZoom: [190],
        Zoom: [191],
        "primary-fire": [195],
        "alt-fire": [196]
      },
      UE = [16]
  },
  43601: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      g: () => pE,
      i: () => OE
    });
    let uE = null;

    function OE(EE) {
      uE = EE
    }

    function pE(EE) {
      uE === EE && (uE = null)
    }

    function lE() {
      var EE;
      null === (EE = uE) || void 0 === EE || EE()
    }
  },
  43452: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => lE
    });
    var uE = XE(4218),
      OE = XE(4221);

    function pE() {
      document.pointerLockElement && document.exitPointerLock()
    }

    function lE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : pE;
      (0, OE.n)(uE.i.PointerLock, uE.l.Releasing, 0, 0, 0), EE()
    }
  },
  41912: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => LE,
      f: () => cE,
      g: () => eE,
      h: () => TE,
      k: () => IE
    });
    var uE = XE(25),
      OE = XE(4218),
      pE = XE(4221),
      lE = XE(4223),
      UE = XE(4396),
      DE = XE(33);
    let qE = !1;
    const CE = [0, 0];

    function IE(EE, mE) {
      if (qE = 0 !== EE || 0 !== mE, (0, lE.c)() && qE) return !1;
      const XE = (0, pE.n)(OE.i.Joystick, 0, EE, mE, 0);
      return XE && (CE[0] = EE, CE[1] = mE), XE
    }

    function cE() {
      return qE
    }
    const LE = {
      Action1: 1,
      Action2: 2,
      Action3: 3,
      Attack: 4,
      Use: 5,
      Interact: 6,
      Boost: 7
    };

    function ME(EE) {
      return EE.classList.contains("TouchKeyHit") && AE() ? null : EE.firstElementChild
    }

    function eE(EE) {
      return EE.classList.contains("TouchKeyHit") && !EE.classList.contains("CanvasZone") ? {
        whole: !AE(),
        keyBox: null
      } : {
        whole: !1,
        keyBox: PE(ME(EE))
      }
    }

    function AE() {
      return document.documentElement.classList.contains(UE.m)
    }

    function PE(EE) {
      return !(EE instanceof HTMLElement) || EE.offsetWidth <= 0 || EE.offsetHeight <= 0 ? null : {
        width: EE.offsetWidth,
        height: EE.offsetHeight
      }
    }

    function oE(EE, mE) {
      const XE = EE => Math.min(65535, Math.round(4 * EE));
      return (XE(EE) | XE(mE) << 16) >>> 0
    }

    function JE(EE) {
      return {
        x: EE.left + EE.width / 2,
        y: EE.top + EE.height / 2,
        radius: Math.min(EE.width, EE.height) / 2
      }
    }
    const TE = new class {
      constructor(EE) {
        this.write = EE, this.elements = new Map, this.canvasLeft = 0, this.canvasTop = 0
      }
      set(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        mE ? this.elements.set(EE, {
          element: mE,
          hidden: XE
        }) : this.elements.delete(EE), this.measureOne(EE)
      }
      measure() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {
          left: this.canvasLeft,
          top: this.canvasTop
        };
        this.canvasLeft = EE.left, this.canvasTop = EE.top;
        for (const mE of this.elements.keys()) this.measureOne(mE)
      }
      hitZone(EE, mE) {
        let XE = null,
          uE = 1;
        for (const OE of this.elements.keys()) {
          const pE = this.shown(OE);
          if (!pE) continue;
          const {
            rect: lE,
            element: UE
          } = pE, DE = JE(lE), qE = Math.max(0, lE.width / 2 - DE.radius), CE = Math.max(0, lE.height / 2 - DE.radius), IE = Math.max(0, Math.abs(EE - DE.x) - qE), cE = Math.max(0, Math.abs(mE - DE.y) - CE), LE = UE.firstElementChild;
          let eE = Math.hypot(IE, cE) / DE.radius;
          const AE = PE(ME(UE));
          AE && (eE = Math.min(eE, Math.max(2 * Math.abs(EE - DE.x) / AE.width, 2 * Math.abs(mE - DE.y) / AE.height))), eE < uE && (XE = {
            code: OE,
            element: UE,
            key: LE,
            ...DE
          }, uE = eE)
        }
        return XE
      }
      measureOne(EE) {
        const mE = this.shown(EE);
        if (!mE) return void this.write(OE.i.TouchZone, EE, 0, 0, 0);
        const {
          rect: XE,
          element: uE
        } = mE, pE = JE(XE);
        this.write(OE.i.TouchZone, EE, pE.x - this.canvasLeft, pE.y - this.canvasTop, oE(XE.width, XE.height));
        const lE = PE(ME(uE));
        this.write(OE.i.TouchZone, 256 | EE, 0, 0, lE ? oE(lE.width, lE.height) : 0)
      }
      shown(EE) {
        const mE = this.elements.get(EE),
          XE = uE.e.get("worldPanelHud");
        if (!mE || mE.hidden || "none" === XE) return null;
        const OE = mE.element.getBoundingClientRect();
        return OE.width <= 0 || OE.height <= 0 ? null : {
          rect: OE,
          element: mE.element
        }
      }
    }(pE.n);
    (0, DE.q)(UE.d, (() => {
      TE.measure()
    }))
  },
  7710: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      f: () => lE,
      j: () => qE
    });
    var uE = XE(4218),
      OE = XE(4221);
    const pE = new Set(["button", "checkbox", "color", "file", "image", "radio", "range", "reset", "submit"]);

    function lE(EE) {
      return EE instanceof HTMLElement && (!!(EE.isContentEditable || EE instanceof HTMLTextAreaElement || EE instanceof HTMLSelectElement) || EE instanceof HTMLInputElement && !pE.has(EE.type))
    }

    function UE(EE) {
      let mE = null;
      const XE = XE => {
          const OE = lE(XE);
          OE !== mE && (mE = OE, EE(uE.i.UiCapture, uE.A.Keyboard, 0, 0, OE ? uE.A.Keyboard : 0))
        },
        OE = EE => {
          XE(EE.target)
        },
        pE = EE => {
          XE(EE.relatedTarget)
        },
        UE = () => {
          XE(document.activeElement)
        },
        DE = {
          capture: !0,
          passive: !0
        };
      return document.addEventListener("focusin", OE, DE), document.addEventListener("focusout", pE, DE), document.addEventListener("keydown", UE, DE), XE(document.activeElement), () => {
        document.removeEventListener("focusin", OE, DE), document.removeEventListener("focusout", pE, DE), document.removeEventListener("keydown", UE, DE)
      }
    }
    const DE = new Map;

    function qE(EE, mE) {
      var XE;
      let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : "ui";
      DE.set(uE, (null !== (XE = DE.get(uE)) && void 0 !== XE ? XE : 0) & ~EE | mE & EE);
      let pE = 0;
      for (const OE of DE.values()) pE |= OE;
      return (0, OE.r)(EE, pE & EE)
    }
  },
  43692: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => PE,
      d: () => oE
    });
    var uE = XE(43694),
      OE = XE(2356),
      pE = XE(939),
      lE = XE(2322),
      UE = XE(2492),
      DE = XE(1547),
      qE = XE(848),
      CE = XE(1448);
    async function IE(EE, mE) {
      const {
        "3PSIDMCPP": XE
      } = await (0, CE.postJsonWithMetricsCookiesAndJsonResponse)(`${DE.clientSideServerUrls.indexUrl}/index/app-attestation`, mE, {
        retries: 0
      }, EE.getMetricsCookies());
      EE.setAppAttestedAuthJwt(XE)
    }
    async function cE(EE) {
      if ("mobileAndroid" === qE.siteUsed && await async function(EE) {
          try {
            return await IE(EE, {
              trafficCode: await EE.getTrafficCode()
            }), !0
          } catch (mE) {
            return console.log("The traffic code didn't attest the app; asking it for a token:", mE), !1
          }
        }(EE)) return !0;
      try {
        const {
          token: mE
        } = await (0, UE.b)();
        return await IE(EE, {
          appCheckToken: mE
        }), !0
      } catch (mE) {
        return mE instanceof OE.d && "failed" === mE.code ? (console.warn("The app couldn't get an App Check token:", mE), EE.markAppAttestationTried()) : console.error("Failed to attest the app:", mE), !1
      }
    }
    async function LE(EE, mE) {
      return function(EE) {
        return "object" === typeof EE && null !== EE && EE.code === pE.e.VpnIp.code
      }(mE) && function(EE) {
        return lE.appBridge.supports("appCheck") && EE.isLoggedIn() && !EE.hasTriedAppAttestation()
      }(EE) && await cE(EE)
    }
    var ME = XE(41689),
      eE = XE(41261),
      AE = XE(41430);
    const PE = uE.e.timeForPlayerToConnect - 1e4;
    async function oE(EE, mE, XE, uE) {
      let OE;
      try {
        OE = await EE.getTrafficCode()
      } catch (CE) {
        throw console.error("[bloxd-wasm-client] could not get a traffic code", CE), new AE.v(CE)
      }
      const {
        gameNameWithVariation: pE,
        lobbyName: lE
      } = mE, UE = () => {
        const mE = (0, ME.e)(EE, pE, lE, OE, (EE => {
          var mE;
          return null !== (mE = null === XE || void 0 === XE ? void 0 : XE.isUsingCustomGameTexturePack(EE)) && void 0 !== mE && mE
        }));
        mE.joinOptions.wasmClient = !0;
        const UE = (0, eE.M)();
        return null !== UE && (mE.joinOptions.renderBackend = UE), mE.joinOptions.joinAdHold = uE, mE
      }, {
        roomName: DE,
        joinOptions: qE
      } = UE();
      return {
        endpoint: mE.endpoint,
        roomName: DE,
        joinOptions: qE,
        session: {
          gameNameWithVariation: pE,
          lobbyName: lE,
          playerDbId: EE.whamm
        },
        optionsAfterRefusal: async mE => await LE(EE, mE) ? UE().joinOptions : null
      }
    }
  },
  43851: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => ME,
      f: () => cE,
      h: () => IE,
      k: () => LE
    });
    var uE = XE(6030),
      OE = XE(38752),
      pE = XE(6005),
      lE = XE(43741),
      UE = XE(41467);
    let DE = null,
      qE = null,
      CE = null;

    function IE(EE) {
      DE = EE, qE = null
    }

    function cE() {
      var EE, mE;
      return null !== (EE = null === (mE = DE) || void 0 === mE ? void 0 : mE.footprint()) && void 0 !== EE ? EE : null
    }

    function LE() {
      var EE;
      DE = null, qE = null, null === (EE = CE) || void 0 === EE || EE.sessionStopped()
    }

    function ME() {
      return CE ??= new UE.b((0, pE.k)(), {
        gc: () => {
          const EE = (0, uE.d)();
          return null === EE ? null : {
            full30s: EE.fullGcs30s(),
            high: null !== EE.highEpisode()
          }
        },
        resetBaseline: () => {
          qE = null
        },
        markBaseline: () => {
          qE ??= cE()
        },
        headroomBytes: () => {
          const EE = cE();
          return null === EE || null === qE ? null : qE + (0, pE.h)() - EE
        },
        sheds: () => {
          var EE, mE;
          return null !== (EE = null === (mE = DE) || void 0 === mE ? void 0 : mE.sheds()) && void 0 !== EE ? EE : 0
        },
        reachable: OE.j
      }, {
        now: () => performance.now(),
        after: (EE, mE) => {
          const XE = setTimeout(mE, EE);
          return () => {
            clearTimeout(XE)
          }
        }
      }, (() => {
        const EE = (0, lE.e)();
        null !== EE && (0, lE.l)(EE)
      }), (EE => {
        console.info(`[bloxd-wasm-client] first-play ramp: ${EE}`)
      })), CE
    }
  },
  8105: (EE, mE, XE) => {
    function uE(EE, mE) {
      return lE(EE, mE)
    }

    function OE(EE, mE) {
      return lE(pE(EE), pE(mE))
    }

    function pE(EE) {
      var mE, XE, uE, OE, pE;
      return {
        textureOverrides: null !== (mE = EE.textureOverrides) && void 0 !== mE ? mE : {},
        modelOverrides: null !== (XE = EE.modelOverrides) && void 0 !== XE ? XE : {},
        skyBoxes: null !== (uE = EE.skyBoxes) && void 0 !== uE ? uE : {},
        customCss: null !== (OE = EE.customCss) && void 0 !== OE ? OE : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (pE = EE.animations) && void 0 !== pE ? pE : {}
      }
    }

    function lE(EE, mE) {
      if (EE === mE) return !0;
      if ("object" !== typeof EE || "object" !== typeof mE || null === EE || null === mE || Array.isArray(EE) !== Array.isArray(mE)) return !1;
      const XE = EE,
        uE = mE,
        OE = Object.keys(XE);
      return OE.length === Object.keys(uE).length && OE.every((EE => Object.prototype.hasOwnProperty.call(uE, EE) && lE(XE[EE], uE[EE])))
    }
    XE.d(mE, {
      c: () => OE,
      g: () => uE
    })
  },
  43738: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => bE,
      g: () => TE,
      j: () => eE,
      n: () => ME
    });
    var uE = XE(2530),
      OE = XE(1562),
      pE = XE(43689),
      lE = XE(9602),
      UE = XE(41436),
      DE = XE(41430);
    const qE = {
        "X-Requested-With": "XMLHtttpRequest"
      },
      CE = 3,
      IE = [500, 1500];

    function cE(EE) {
      const mE = new URL(EE);
      return {
        secure: "https:" === mE.protocol || "wss:" === mE.protocol,
        host: mE.host,
        pathname: mE.pathname.replace(/\/+$/, ""),
        search: mE.searchParams.toString()
      }
    }

    function LE(EE, mE, XE) {
      const {
        secure: uE,
        host: OE,
        pathname: pE,
        search: lE
      } = cE(EE);
      return `${uE?"https":"http"}://${OE}${pE}/matchmake/${mE}/${encodeURIComponent(XE)}${lE?`?${lE}`:""}`
    }

    function ME(EE, mE) {
      var XE;
      const uE = null !== (XE = mE.protocol) && void 0 !== XE ? XE : "ws";
      if ("ws" !== uE) throw new Error(`seat reservation asks for the ${uE} transport`);
      const {
        secure: OE,
        host: pE,
        pathname: lE,
        search: UE
      } = cE(EE), DE = new URLSearchParams(UE);
      DE.append("sessionId", mE.sessionId), mE.reconnectionToken && DE.append("reconnectionToken", mE.reconnectionToken);
      return `${OE?"wss":"ws"}://${mE.room.publicAddress||`${pE}${lE}`}/${mE.room.processId}/${mE.room.roomId}?${DE.toString()}`
    }
    async function eE(EE, mE, XE) {
      var UE;
      let qE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const cE = null !== (UE = qE.sleep) && void 0 !== UE ? UE : uE.b,
        ME = new OE.e(qE.signal),
        eE = new lE.b((() => {
          (0, OE.n)(ME.controller, new lE.d("seat"))
        })),
        {
          signal: JE
        } = ME;
      try {
        const uE = await (0, pE.g)((() => async function(EE, mE, XE, uE) {
          var pE;
          const {
            signal: lE,
            sleep: UE
          } = uE, qE = LE(EE, "joinOrCreate", mE), cE = JSON.stringify(XE);
          let ME = null;
          for (let LE = 0; LE < CE; LE++) {
            var eE;
            if (LE > 0) await UE(null !== (eE = IE[LE - 1]) && void 0 !== eE ? eE : 1500, lE);
            let EE;
            (0, OE.x)(lE);
            try {
              EE = await PE(qE, cE, uE)
            } catch (JE) {
              (0, OE.x)(lE), ME = AE(JE);
              continue
            }
            const {
              response: mE,
              answer: XE,
              refusal: pE,
              lost: CE
            } = EE;
            if (null === CE) {
              if (null !== pE) throw oE(pE, XE);
              if (mE.ok && null !== XE && HE(XE)) return XE;
              ME = new DE.u(`seat request answered HTTP ${mE.status}${null===XE?" without JSON":" without a seat"}`, !1, void 0, mE.status)
            } else ME = AE(CE.error)
          }
          throw null !== (pE = ME) && void 0 !== pE ? pE : new DE.u("seat request made no attempt", !1)
        }(EE, mE, XE, {
          ...qE,
          signal: JE,
          sleep: cE
        })), JE, cE);
        return eE.answered(), uE
      } finally {
        eE.stop(), ME.unfollow()
      }
    }

    function AE(EE) {
      return new DE.u(EE instanceof Error ? EE.message : String(EE), !0, EE)
    }
    async function PE(EE, mE, XE) {
      var uE;
      const {
        signal: pE
      } = XE, lE = null !== (uE = XE.fetch) && void 0 !== uE ? uE : fetch, UE = await lE(EE, {
        method: "POST",
        headers: {
          ...qE,
          Accept: "application/json",
          "Content-Type": "application/json"
        },
        body: mE,
        credentials: "include",
        signal: pE
      }), {
        answer: DE,
        lost: CE
      } = await async function(EE) {
        try {
          const mE = await EE.json();
          return {
            answer: "object" === typeof mE && null !== mE ? mE : null,
            lost: null
          }
        } catch (mE) {
          return {
            answer: null,
            lost: mE instanceof SyntaxError ? null : {
              error: mE
            }
          }
        }
      }(UE), IE = null !== DE && "string" === typeof DE.error ? DE.error : null;
      var cE;
      null !== IE && (null === (cE = XE.onRefusal) || void 0 === cE || cE.call(XE));
      return (0, OE.x)(pE), {
        response: UE,
        answer: DE,
        refusal: IE,
        lost: CE
      }
    }

    function oE(EE, mE) {
      return new DE.n(EE, "number" === typeof(null === mE || void 0 === mE ? void 0 : mE.code) ? mE.code : 0, (0, UE.i)(EE).text)
    }
    class JE extends Error {
      constructor(EE, mE) {
        super(EE), this.code = mE, this.name = "SeatHttpError"
      }
    }
    async function TE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        response: OE,
        answer: pE,
        refusal: lE,
        lost: UE
      } = await PE(LE(EE, "reconnect", mE), JSON.stringify({
        reconnectionToken: XE
      }), uE);
      if (null !== UE) throw UE.error;
      if (!OE.ok) {
        const EE = null !== pE && "number" === typeof pE.code && 0 !== pE.code ? pE.code : OE.status;
        throw new JE(`the seat's reconnect was refused: ${null!==lE&&void 0!==lE?lE:`HTTP ${OE.status}`}`, EE)
      }
      if (null !== lE) throw oE(lE, pE);
      if (null === pE || !HE(pE)) throw new Error("the seat's reconnect answered " + (null === pE ? "without JSON" : "without a seat"));
      return {
        ...pE,
        reconnectionToken: XE
      }
    }
    const yE = 10;

    function bE(EE) {
      if (EE.byteLength < 2 || EE[0] !== yE) return null;
      const mE = 2 + EE[1];
      return mE > EE.byteLength ? null : (new TextDecoder).decode(EE.subarray(2, mE))
    }

    function HE(EE) {
      const mE = EE.room;
      return "string" === typeof EE.sessionId && "object" === typeof mE && null !== mE && "string" === typeof mE.roomId && "string" === typeof mE.processId && "string" === typeof mE.name
    }
  },
  8100: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => UE
    });
    var uE = XE(3007),
      OE = XE(8105);
    let pE = null;

    function lE(EE) {
      pE = {
        pack: EE.metaData.id === uE.e ? null : EE
      }
    }

    function UE(EE) {
      return !(null === pE || !(0, OE.g)(pE.pack, EE)) && (pE = null, !0)
    }
  },
  41148: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE
    });
    const uE = {
      Nametag: 1,
      MultilineText: 2,
      Board: 3,
      Leaderboard: 4
    }
  },
  38538: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => OE,
      e: () => uE
    });
    const uE = "bloxd-wasm-joined",
      OE = "bloxd-wasm-first-view"
  },
  43679: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      followPageUiPack: () => se,
      loadGameAheadOfCode: () => lL,
      packForGame: () => ie,
      playWasmGame: () => ne,
      prefetchWasmPreviews: () => Zc,
      setGamePackConfirm: () => oM,
      startWasmPlay: () => ge,
      startWasmPreviews: () => rc
    });
    var uE = XE(939),
      OE = XE(1575),
      pE = XE(739),
      lE = XE(43682),
      UE = XE(2630),
      DE = XE(33),
      qE = XE(6986),
      CE = XE(7336),
      IE = XE(1806),
      cE = XE(2361),
      LE = XE(1817),
      ME = XE(39070),
      eE = XE(1661),
      AE = XE(12917),
      PE = XE(937),
      oE = XE(1663),
      JE = XE(5856),
      TE = XE(2521),
      yE = XE(5889);
    let bE = null,
      HE = null,
      hE = null,
      jE = !1,
      zE = "previews",
      QE = null,
      SE = !1,
      iE = 0,
      sE = null,
      RE = 0;

    function BE(EE) {
      zE = EE
    }

    function fE(EE) {
      var mE;
      const XE = EE instanceof Error ? EE.name : null;
      return null !== (mE = PE.f.find((EE => EE === XE))) && void 0 !== mE ? mE : "other"
    }

    function KE() {
      bE ??= performance.now()
    }

    function gE() {
      WE(null === QE || "ok" === QE ? "stopped" : QE)
    }

    function WE(EE) {
      var mE;
      const XE = sE;
      if (null === XE) return;
      sE = null;
      const uE = performance.now();
      (0, oE.logClientMeasurement)("wasm_core_reboot", {
        loadMs: Math.round(Math.max(0, (null !== (mE = HE) && void 0 !== mE ? mE : XE) - XE)),
        bootMs: Math.round(uE - XE),
        recycles: iE
      }, {
        outcome: EE,
        deviceMemory: (0, JE.m)()
      })
    }

    function xE(EE) {
      HE ??= performance.now(), QE = EE, RE > 0 && NE()
    }

    function NE() {
      null !== HE && null !== QE && (0, eE.P)("wasm_loaded", HE, `${QE}:${(0,JE.m)()}`)
    }
    const FE = {
      ready: () => {
        TE.c.markAdmissionAwaited()
      },
      adEnded: () => {
        TE.c.markJoinAdEnded()
      },
      admitted: () => {
        TE.c.markAdmitted()
      }
    };
    var wE = XE(43686),
      GE = XE(452),
      vE = XE(848),
      nE = XE(51);
    var VE = XE(41697),
      YE = XE(2032),
      kE = XE(43689),
      rE = XE(12858),
      ZE = XE(9602),
      dE = XE(42423),
      aE = XE(2656),
      tE = XE(7832),
      Em = XE(41428),
      mm = XE(43589),
      Xm = XE(43536);
    const um = {
      states: {
        health: !0,
        aura: !0,
        hotbar: !0,
        heldItemAim: !0,
        crouching: !0,
        flight: !0,
        gliderBoostFuel: !0,
        crosshairTarget: !0,
        inventory: !0,
        crafting: !0,
        stationItems: !0,
        itemInfo: !0,
        creativeVisibility: !0,
        fullInventory: !0,
        replay: !0,
        replayEdits: !0,
        replayRecorder: !0,
        replayVideoExporting: !0,
        players: !0,
        lobbyLeaderboardRows: !0,
        freeCamera: !0
      },
      events: {
        hotbarSlotRequested: !0,
        hotbarScrolled: !0,
        numberKeyPressed: !0,
        shotDamageToShow: !0,
        chatReceived: !0,
        chatRemoved: !0,
        chestToggled: !0,
        chestRefreshed: !0,
        inventorySynced: !0,
        inventoryDropRequested: !0,
        enchantingTableOpened: !0,
        localEffectUpdated: !0,
        kill: !0,
        replayUiActionRequested: !0,
        replayViewerRequested: !0,
        cosmeticsUpdated: !0,
        boardEditRequested: !0,
        ironChestOpenRequested: !0
      },
      commands: {
        clickCodeBlock: !0,
        selectHotbarSlot: !0,
        setCrosshairInteractPrompt: !0,
        sendChatMessage: !0,
        removeInventoryItem: !0,
        swapInventorySlots: !0,
        moveInventoryItem: !0,
        quickMoveInventoryItem: !0,
        setInventoryOpen: !0,
        closeChest: !0,
        focusCrafting: !0,
        craftRecipe: !0,
        salvageItem: !0,
        enchantItem: !0,
        changeIronChestPasskey: !0,
        openIronChest: !0,
        completeTask: !0,
        setServerCookie: !0,
        achievementRequest: !0,
        answerUiRequest: !0,
        requestLeaderboard: !0,
        chooseRewardedAd: !0,
        answerCreatorPurchase: !0,
        ignorePlayer: !0,
        reportPlayer: !0,
        reportWorldCodeChat: !0,
        requestDiscordReportKey: !0,
        reportLobbyOrGame: !0,
        updateMyCosmetic: !0,
        holdEmoteWheel: !0,
        writeOnBoard: !0,
        writeBook: !0,
        writeNameTag: !0,
        setCustomLobbyBlock: !0,
        sendCodeCollab: !0,
        replayAction: !0,
        setReplayPlaying: !0,
        seekReplay: !0,
        setReplayCameraMode: !0,
        syncReplayCameraMode: !0,
        setReplayCameraKeyframe: !0,
        moveReplayCameraKeyframe: !0,
        deleteReplayCameraKeyframes: !0,
        setReplayPlaybackMark: !0,
        cropReplay: !0,
        holdReplayForShaderPackFailure: !0,
        exportReplayVideo: !0,
        toggleRecording: !0,
        saveClip: !0,
        setRecorderPrefs: !0,
        setReplayViewerOpen: !0,
        recordFlyingMiddleText: !0,
        dragReplayCamera: !0,
        moveReplayFreecam: !0,
        holdReplayFreecamVertical: !0,
        setShopOpen: !0,
        buyShopItem: !0,
        saveBedwarsQuickBuy: !0,
        setLobbyPromoShown: !0,
        setFreeCameraMovesFly: !0,
        setBlockHighlight: !0,
        lobbyManage: !0
      },
      queries: {
        enchantingOffer: !0,
        worldCodeAiChunk: !0,
        worldCodeAiGameState: !0
      },
      lookups: {
        momentumFrac: !0,
        localPos: !0,
        targetedBlockPos: !0,
        blockAtViewPoint: !0,
        screenPos: !0,
        codeBlockClickable: !0,
        blocksStandingOn: !0,
        dropAhead: !0,
        replayCamera: !0,
        leaveGameReloadsPage: !0,
        freeCameraPos: !0
      }
    };

    function Om(EE) {
      const mE = {
        ...mm.e[EE]
      };
      for (const XE of Object.keys(um[EE])) delete mE[XE];
      return mE
    }

    function pm() {
      var EE, mE;
      return null === (EE = null === (mE = (0, Em.f)()) || void 0 === mE ? void 0 : mE.localPlayerAlive()) || void 0 === EE || EE
    }

    function lm() {
      var EE, mE;
      return null !== (EE = null === (mE = (0, Em.f)()) || void 0 === mE ? void 0 : mE.localDeaths()) && void 0 !== EE ? EE : null
    }
    const Um = {
        current: pm,
        watch: EE => {
          let mE = pm(),
            XE = lm();
          return (0, tE.x)((() => {
            const uE = pm(),
              OE = lm(),
              pE = null !== OE && null !== XE && OE !== XE;
            XE = OE, pE ? (mE || EE(!0), EE(!1), uE && EE(!0), mE = uE) : uE !== mE && (mE = uE, EE(uE))
          }))
        }
      },
      Dm = {
        states: {
          ...Om("states"),
          localPlayerAlive: Um
        },
        events: {
          ...Om("events"),
          localPlayerAliveSet: {
            watch: Um.watch
          }
        },
        commands: {
          ...Om("commands"),
          respawn: () => {
            var EE;
            null === (EE = (0, Em.f)()) || void 0 === EE || EE.respawn()
          },
          playEmote: EE => {
            var mE;
            null === (mE = (0, Em.f)()) || void 0 === mE || mE.send(Xm.d.PlayEmote, (0, Xm.R)({
              WC: EE
            }))
          },
          applyTemporaryThirdPerson: EE => {
            var mE;
            let {
              durationMs: XE
            } = EE;
            null === (mE = (0, Em.f)()) || void 0 === mE || mE.thirdPersonFor(XE)
          },
          bindCustomButtonKeys: EE => {
            var mE;
            null === (mE = (0, Em.f)()) || void 0 === mE || mE.bindCustomButtonKeys(EE)
          },
          pressCustomButton: EE => {
            let {
              id: mE,
              down: XE
            } = EE;
            const uE = (0, Em.f)();
            !0 === (null === uE || void 0 === uE ? void 0 : uE.pressCustomButton(mE, XE)) && XE && uE.predictSpectatorSwitch(mE, aE.d.get("_spectatorSwitch"))
          },
          setLookSensitivity: () => {},
          wakeUp: EE => {
            const mE = (0, Xm.$)({
                YC: EE
              }),
              XE = () => {
                const EE = (0, Em.f)();
                return !(null !== EE && void 0 !== EE && EE.isSessionLive) || EE.send(Xm.d.StopSleeping, mE)
              };
            if (!XE()) {
              const EE = (0, tE.x)((() => {
                XE() && EE()
              }))
            }
          },
          setCameraZoom: EE => {
            var mE;
            null === (mE = (0, Em.f)()) || void 0 === mE || mE.setCameraZoom(EE)
          }
        },
        queries: Om("queries"),
        lookups: {
          ...Om("lookups"),
          cameraZoom: () => {
            var EE, mE;
            return null !== (EE = null === (mE = (0, Em.f)()) || void 0 === mE ? void 0 : mE.cameraZoom()) && void 0 !== EE ? EE : 0
          }
        }
      };
    var qm = XE(41436),
      Cm = XE(7278),
      Im = XE(41430),
      cm = XE(41432),
      Lm = XE(43692),
      Mm = XE(1588),
      em = XE(140),
      Am = XE(6991),
      Pm = XE(3404),
      om = XE(1489);
    const Jm = {
      yq: () => (0, Mm.g)(),
      inbuiltOverwritten: () => Am.c,
      reflectApplyHit: () => om.b,
      definerHit: () => em.currentUrl.c,
      emitReplaced: () => (0, DE.d)(),
      confirmMesh: () => (0, Pm.c)(),
      confirmMeshHitStack: () => (0, Pm.f)()
    };
    var Tm = XE(41439),
      ym = XE(43700);
    var bm = XE(25),
      Hm = XE(2633),
      hm = XE(2605),
      jm = XE(2686),
      zm = XE(1530),
      Qm = XE(1580),
      Sm = XE(41229);

    function im() {
      return Qm.c.get().getCurrentLanguageCode()
    }

    function sm(EE) {
      const mE = () => {
        EE({
          translate: (EE, mE) => (0, zm.w)(im(), EE, mE),
          keyBindingText: EE => {
            const mE = (0, hm.r)(EE, bm.e.get("isTouchScreen"));
            return null !== mE ? (0, zm.A)(im(), mE.translationKey, mE.params) : (0, hm.l)((0, hm.n)(EE))
          },
          socialBadge: jm.m,
          hiddenNames: Hm.b.shown,
          loadsFontRest: (0, Sm.b)(im())
        })
      };
      let XE = !1;
      const uE = () => {
        const EE = im();
        (0, zm.o)(EE).then((() => {
          XE || EE !== im() || mE()
        }))
      };
      let OE = (0, jm.p)();
      mE(), uE();
      const pE = [(0, Qm.f)((() => {
        mE(), uE()
      })), (0, DE.q)("customBindingsChanged", mE), (0, DE.q)("appManagerUpdated|isTouchScreen", mE), (0, jm.e)((() => {
        const EE = (0, jm.p)();
        EE !== OE && (OE = EE, mE())
      })), Hm.b.subscribe(mE)];
      return () => {
        XE = !0;
        for (const EE of pE) EE()
      }
    }
    var Rm = XE(1539),
      Bm = XE(43452),
      fm = XE(41500);
    const Km = {
      general: {
        ok: "OK",
        tryAgain: "Try Again",
        back: "Back",
        reload: "Reload",
        reconnect: "Rejoin"
      },
      wasmUnsupported: {
        title: "This browser can\u2019t run Bloxd",
        help: "Update your browser, or try another browser or device.",
        noWebAssemblyHelp: "Turn off your browser\u2019s strict security mode, update it, or try another browser.",
        titleApp: "This device can\u2019t run Bloxd",
        helpApp: "Update your device or try another one to play.",
        memoryTitle: "Bloxd ran out of memory",
        memoryHelp: "Close other tabs or apps, then try again.",
        memoryHelpApp: "Close other apps, then try again.",
        noContextTitle: "3D graphics are turned off",
        noContextHelp: "Turn on hardware acceleration in your browser\u2019s settings, or try another browser.",
        noContextHelpApp: "Restart the app, then try again.",
        graphicsLostTitle: "3D graphics stopped working",
        graphicsLostHelp: "Press your browser\u2019s reload button, or restart your browser.",
        graphicsLostHelpApp: "Restart the app, then try again.",
        noContextStillHelp: "Still off. Turn on hardware acceleration in your browser\u2019s settings, then restart your browser.",
        graphicsLostStillHelp: "Still blocked. Press your browser\u2019s reload button, or restart your browser.",
        stillBlockedHelpApp: "Still blocked. Close the app fully, then open it again."
      },
      wasmScreens: Rm.wasmScreens
    };
    let gm = null;

    function Wm(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return null === gm ? function(EE) {
        var mE, XE;
        let uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        const [OE, pE] = EE.split(":"), lE = null !== (mE = null === (XE = Km[OE]) || void 0 === XE ? void 0 : XE[pE]) && void 0 !== mE ? mE : EE;
        return lE.replace(/\{\{(\w+)\}\}/g, ((EE, mE) => {
          var XE;
          return null !== (XE = uE[mE]) && void 0 !== XE ? XE : EE
        }))
      }(EE, mE) : gm(EE, mE)
    }

    function xm(EE, mE) {
      (0, Bm.d)();
      const XE = document.createElement("div");
      XE.setAttribute("role", "alertdialog"), XE.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;z-index:100;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.7);font:16px sans-serif;color:#fff";
      const uE = document.createElement("div");
      uE.style.cssText = "max-width:28rem;padding:1.5rem;background:#1c2333;text-align:center";
      const OE = document.createElement("h2");
      OE.textContent = Wm(EE.title);
      const pE = document.createElement("p");
      if (pE.textContent = Wm(EE.help, EE.helpValues), pE.style.whiteSpace = "pre-line", uE.append(OE, pE), EE.discordLink) {
        const EE = document.createElement("a");
        EE.href = fm.d, EE.target = "_blank", EE.rel = "noreferrer", EE.style.color = "#8ab4ff", EE.textContent = Wm("wasmScreens:reportOnDiscord"), uE.append(EE)
      }
      const lE = document.createElement("div");
      return lE.style.cssText = "display:flex;gap:1rem;justify-content:center;margin-top:1.5rem", uE.append(lE), XE.append(uE), document.body.append(XE), new Promise((uE => {
        const OE = EE => {
            null === mE || void 0 === mE || mE.removeEventListener("abort", pE), XE.remove(), uE(EE)
          },
          pE = () => {
            OE(!1)
          };
        null === mE || void 0 === mE || mE.addEventListener("abort", pE, {
          once: !0
        });
        const UE = (EE, mE) => {
          const XE = document.createElement("button");
          XE.textContent = Wm(EE), XE.style.cssText = "padding:0.5rem 1.25rem;font:inherit", XE.addEventListener("click", (() => {
            OE(mE)
          })), lE.append(XE)
        };
        null !== EE.cancel && UE(EE.cancel, !1), UE(EE.confirm, !0)
      }))
    }
    var Nm = XE(12852),
      Fm = XE(765),
      wm = XE(769),
      Gm = XE(2663),
      nm = XE(3369),
      Vm = XE(43671),
      Ym = XE(3375);
    const km = ["none", "idle", "now"];

    function rm() {
      const EE = () => (0, nm.C)();
      return {
        memoryBytes: () => (0, nm.r)().buffer.byteLength,
        reserveUpFront: mE => EE().Pc(mE),
        reserveAhead: mE => EE().Ac(mE),
        setCeiling: mE => {
          EE().oc(mE)
        },
        lowWater: () => km[EE().ec()] ?? "none",
        stats: () => function(EE) {
          const mE = new Uint32Array((0, nm.r)().buffer, EE, 17),
            XE = EE => mE[EE] ?? 0,
            uE = EE => ({
              upFront: XE(EE),
              ahead: XE(EE + 1),
              onDemandInFrame: XE(EE + 2),
              onDemand: XE(EE + 3)
            });
          return {
            memoryBytes: XE(0),
            initialBytes: XE(1),
            liveBytes: XE(2),
            peakLiveBytes: XE(3),
            headroomBytes: XE(4),
            unusedBytes: XE(5),
            ceilingBytes: XE(6),
            reservesRefused: XE(7),
            grows: uE(8),
            grownBytes: uE(12),
            allocationsRefused: XE(16)
          }
        }(EE().Jc()),
        takeBallast: () => EE().Tc(),
        takePressure: () => EE().yc()
      }
    }
    var Zm = XE(7630),
      dm = XE(6069);
    var am = XE(43613),
      tm = XE(1669),
      EX = XE(2501),
      mX = XE(1676),
      XX = XE(5906),
      uX = XE(3406),
      OX = XE(41705),
      pX = XE(41708),
      lX = XE(831);
    var UX = XE(6328);
    let DX = null;
    var qX = XE(1547),
      CX = XE(1562),
      IX = XE(2530),
      cX = XE(6873),
      LX = XE(6967),
      MX = XE(6487),
      eX = XE(77),
      AX = XE(1052),
      PX = XE(2503),
      oX = XE(1048),
      JX = XE(12698),
      TX = XE(1040),
      yX = XE(43704),
      bX = XE(7839),
      HX = XE(42074),
      hX = XE(6894),
      jX = XE(5938);
    const zX = "webGpuHiddenKillRetry",
      QX = 144e5;
    var SX = XE(43709);

    function iX(EE) {
      let {
        surface: mE,
        backend: XE
      } = EE;
      const uE = (OE = mE.width, pE = mE.height, Math.max(0, OE) * Math.max(0, pE) * 8);
      var OE, pE;
      if ("webgl" !== XE && "webgl1" !== XE) return uE;
      try {
        var lE;
        const EE = mE,
          uE = "webgl" === XE ? EE.getContext("webgl2") : EE.getContext("webgl");
        null === uE || void 0 === uE || null === (lE = uE.getExtension("WEBGL_lose_context")) || void 0 === lE || lE.loseContext()
      } catch {}
      return uE
    }
    var sX = XE(6903);

    function RX(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => document.createElement("canvas");
      try {
        var XE;
        const uE = mE(),
          OE = EE ? uE.getContext("webgl") : uE.getContext("webgl2");
        return null !== OE && (null === (XE = OE.getExtension("WEBGL_lose_context")) || void 0 === XE || XE.loseContext(), !0)
      } catch {
        return !1
      }
    }
    var BX = XE(43652),
      fX = XE(41680);
    const KX = (gX = function(EE) {
      const mE = new URLSearchParams(EE).get("wasmFill");
      return "any" === mE || "cores" === mE ? mE : null
    }("undefined" === typeof window ? "" : window.location.search), WX = lX.b.wasm_fill_any_cores_v1, null !== gX ? "any" === gX : "any_cores" === WX);
    var gX, WX;
    const xX = "[bloxd-wasm-client]",
      NX = [6e4, 12e4];
    let FX, wX = null;

    function GX(EE, mE) {
      clearTimeout(FX), wX = EE;
      const XE = (EE, uE, OE) => {
        FX = setTimeout((() => {
          const {
            due: OE,
            filledBefore: pE
          } = (0, BX.e)(), lE = function(EE, mE, XE) {
            if (!(0, fX.c)(KX)) return "gate";
            const uE = EE.joined();
            return null === uE ? "no-game" : uE !== wX ? "other-game" : EE.halted() ? "halted" : mE > 0 ? null : XE > 0 ? "filled-before" : "none-listed"
          }(mE, OE, pE);
          if ((0, oE.logClientMeasurement)("wasm_cache_fill", {
              due: OE,
              filledBefore: pE,
              atS: uE / 1e3
            }, {
              result: null !== lE && void 0 !== lE ? lE : "filling"
            }), null === lE) {
            console.info(`${xX} wasm cache fill: downloading ${OE} module(s) for the HTTP cache, ${uE/1e3} s after playable`);
            const EE = performance.now();
            return void(0, BX.f)().then((mE => {
              let {
                downloaded: XE,
                failed: uE
              } = mE;
              const OE = (0, BX.e)().due,
                pE = Math.round(performance.now() - EE),
                lE = uE > 0 ? "failed" : OE > 0 ? "left" : "filled";
              (0, oE.logClientMeasurement)("wasm_cache_fill_done", {
                downloaded: XE,
                failed: uE,
                left: OE,
                ms: pE
              }, {
                result: lE
              }), console.info(`${xX} wasm cache fill ${lE}: ${XE} downloaded, ${uE} failed, ${OE} still due, ${pE} ms`)
            }))
          }
          const UE = "gate" === lE ? void 0 : NX[EE + 1],
            DE = `${xX} wasm cache fill skipped: ${lE}, ${uE/1e3} s after playable, ${`${OE} module(s) due, ${pE} filled before`}${void 0===UE?"":"; checking again later"}`;
          "none-listed" === lE || "filled-before" === lE ? console.info(DE) : "gate" !== lE && console.warn(DE), void 0 !== UE && XE(EE + 1, UE, UE - uE)
        }), OE)
      };
      XE(0, NX[0], NX[0])
    }
    var vX = XE(41371),
      nX = XE(1168);
    const VX = {
      noaReady: null,
      beforeServerListeners: null,
      wasmNetReady: null,
      wasmSessionReady: null,
      serverSilenceExcused: null
    };
    var YX = XE(43713);
    class kX {
      constructor(EE, mE, XE) {
        this.showView = EE, this.holdForAd = mE, this.render = XE
      }
      pointerUnlockRequestsChanged() {
        (0, yX.B)()
      }
      pointerLockDebugEntries() {
        return [{
          label: "Locked to the canvas",
          value: String((0, yX.t)())
        }]
      }
      setGameViewShown(EE) {
        this.showView(EE)
      }
      setGameView(EE) {
        (0, YX.k)(EE)
      }
      videoAdHold(EE, mE) {
        this.holdForAd(EE, mE)
      }
      gameRender() {
        return this.render()
      }
    }
    class rX {
      leave(EE) {
        ! function(EE) {
          if (null !== (0, LE.d)().websocketUrl) try {
            (0, tE.H)().leaveGame(EE)
          } finally {
            (0, LE.s)({
              websocketUrl: null
            })
          }
        }(EE)
      }
      isReplay() {
        return !1
      }
    }
    class ZX {
      constructor(EE) {
        this.workMs = EE
      }
      watchFrameStarts(EE) {
        return (0, tE.s)(EE)
      }
      watchFrames(EE) {
        return (0, tE.r)(EE)
      }
      watchTicks(EE) {
        return (0, tE.x)(EE)
      }
      frameWorkMs() {
        return this.workMs()
      }
    }
    var dX = XE(41515),
      aX = XE(1824),
      tX = XE(43720);

    function Eu(EE) {
      return EE >= 0 ? Math.min(1, EE) : 0
    }

    function mu(EE, mE) {
      const {
        fade: XE
      } = EE;
      return null === XE || mE - XE.at >= XE.ms ? EE.volume : XE.from + (EE.volume - XE.from) * Math.max(0, (mE - XE.at) / XE.ms)
    }

    function Xu(EE) {
      const mE = Object.entries(EE),
        XE = new Uint32Array(mE.length);
      let uE = 0;
      for (const [lE, [, UE]] of mE.entries()) XE[lE] = UE.length, uE += UE.length;
      const OE = new Float64Array(3 * uE);
      let pE = 0;
      for (const [, lE] of mE)
        for (const EE of lE) OE.set(EE, pE), pE += 3;
      return {
        blocks: mE.map((EE => {
          let [mE] = EE;
          return mE
        })).join("\0"),
        counts: XE,
        values: OE
      }
    }
    class uu {
      constructor(EE, mE) {
        this.core = EE, this.warn = mE, this.latest = 0
      }
      async feed() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : Ou;
        const mE = ++this.latest;
        let XE;
        try {
          XE = await EE()
        } catch (uE) {
          return void(this.core.isStopped || mE !== this.latest || this.warn("the block colours didn't load, so block particles draw grey", uE))
        }
        mE === this.latest && (this.core.setBlockColours(XE) || this.core.isStopped || this.warn("the core refused the block colours: block particles draw grey"))
      }
    }
    async function Ou() {
      return Xu((await XE.e(9).then((() => XE(39106)))).averageColors)
    }
    var pu = XE(7843),
      lu = XE(7849),
      Uu = XE(41392),
      Du = XE(6304),
      qu = XE(41509),
      Cu = XE(41351),
      Iu = XE(751),
      cu = XE(9822),
      Lu = XE(743),
      Mu = XE(460),
      eu = XE(41281);
    const Au = [3e4, 12e4, 3e5];
    class Pu extends Error {}
    const ou = {
      mobTypes: Iu.i,
      vehicleTypes: cu.b,
      mobAiStates: Iu.h,
      playerPoses: Lu.j
    };
    var Ju = XE(41268),
      Tu = XE(41288),
      yu = XE(41308);

    function bu(EE) {
      return String(Math.max(0, Math.round(EE)))
    }
    var Hu = XE(41383),
      hu = XE(5851),
      ju = XE(1289),
      zu = XE(10281),
      Qu = XE(43723),
      Su = XE(43730),
      iu = XE(3431),
      su = XE(1649);
    const Ru = "Reconnecting";
    class Bu {
      constructor(EE) {
        this.hooks = EE, this.graceMs = 0, this.sessionBased = !1, this.controller = void 0, this.frozen = !1, this.stopped = !1, this.listening = !1, this.ended = !1, this.retryNow = () => {
          "visible" === document.visibilityState && this.controller.retryNow()
        }, this.onPageHide = EE => {
          EE.persisted || this.leave()
        }, this.controller = new iu.e((mE => EE.reconnect(mE)), {
          isSessionLive: () => !this.ended && EE.isLive(),
          onPhaseChanged: EE => {
            this.onPhaseChanged(EE)
          },
          onReconnected: mE => {
            EE.onReconnected(mE)
          },
          onGaveUp: mE => {
            !this.ended && EE.isLive() && EE.onGaveUp(this.sessionBased, mE)
          }
        })
      }
      onInitialInfo(EE, mE) {
        this.graceMs = EE, this.sessionBased = mE
      }
      canHoldSeat() {
        return this.graceMs > 0 && !this.ended
      }
      isResuming() {
        return "connected" !== this.controller.phase
      }
      onConnectionLost(EE) {
        this.ended || this.controller.onConnectionLost(EE, this.graceMs)
      }
      onResuming() {
        this.ended || this.controller.onResuming()
      }
      onResumed() {
        this.controller.stop()
      }
      leave() {
        const EE = this.isResuming() && !this.controller.awaitingResumeOnRoom,
          mE = this.controller.heldToken;
        this.end(), EE && "" !== mE && this.hooks.releaseSeat(mE)
      }
      end() {
        this.ended = !0, this.controller.stop()
      }
      onPhaseChanged(EE) {
        const mE = (0, iu.C)(EE);
        mE !== this.stopped && (this.stopped = mE, this.hooks.freeze(mE));
        const XE = "frozen" === EE || "resuming" === EE && this.frozen;
        XE && !this.frozen ? (0, su.t)(Ru, {
          overridesPause: !0
        }) : !XE && this.frozen && (0, su.p)(Ru), this.frozen = XE, this.setListening("connected" !== EE), DE.n.DI(iu.A, XE ? "frozen" : EE)
      }
      setListening(EE) {
        EE !== this.listening && (this.listening = EE, EE ? (window.addEventListener("online", this.retryNow), document.addEventListener("visibilitychange", this.retryNow), window.addEventListener("pagehide", this.onPageHide)) : (window.removeEventListener("online", this.retryNow), document.removeEventListener("visibilitychange", this.retryNow), window.removeEventListener("pagehide", this.onPageHide)))
      }
    }
    var fu = XE(7710),
      Ku = XE(4218);
    const gu = Ku.A.KeysDisabled | Ku.A.LookFrozen | Ku.A.ClicksSuppressed,
      Wu = iu.h;
    var xu = (0, Su.c)("resumingConn");
    class Nu {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.shell = EE, this.now = mE, this.session = void 0, this.attempt = null, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, Object.defineProperty(this, xu, {
          writable: !0,
          value: 0
        }), this.drops = 0, this.session = new Bu({
          reconnect: EE => this.reconnect(EE),
          isLive: () => EE.isLive(),
          onReconnected: mE => {
            this.landed = mE, EE.onReconnected(mE), this.landIfResumed()
          },
          onGaveUp: (mE, XE) => {
            this.abortAttempt(), EE.onGaveUp(mE, XE)
          },
          freeze: mE => {
            EE.kF(mE), (0, fu.j)(gu, mE ? gu : 0, "reconnectFreeze")
          },
          releaseSeat: EE => {
            this.releaseSeat(EE)
          }
        })
      }
      isResuming() {
        return this.session.isResuming()
      }
      get resumingConn() {
        return (0, Qu.d)(this, xu)[xu]
      }
      canHoldSeat() {
        return this.session.canHoldSeat()
      }
      onInitialInfo(EE) {
        let {
          conn: mE,
          graceMs: XE,
          sessionBased: uE,
          replayOffer: OE
        } = EE;
        this.session.onInitialInfo(XE, uE), this.isResuming() && (this.initialInfoConn = mE, this.initialInfoOffer = OE, this.landIfResumed())
      }
      onResumeComplete(EE) {
        0 !== EE && (EE === (0, Qu.d)(this, xu)[xu] ? ((0, Qu.d)(this, xu)[xu] = 0, this.session.onResumed()) : this.isResuming() && (this.completedEarlyConn = EE))
      }
      onDropped(EE) {
        this.drops++, this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, (0, Qu.d)(this, xu)[xu] = 0, this.session.onConnectionLost(EE)
      }
      leave() {
        this.session.leave(), this.dispose()
      }
      dispose() {
        this.abortAttempt(), this.landed = null, this.completedEarlyConn = 0, (0, Qu.d)(this, xu)[xu] = 0, this.session.end()
      }
      reconnect(EE) {
        const mE = this.attempt;
        if (null !== mE && this.awaitingJoinRoom(mE)) return mE.result;
        this.abortAttempt();
        const XE = new AbortController,
          uE = this.drops,
          OE = {
            attachedAt: null
          },
          pE = this.shell.reconnect(EE, XE.signal, (() => {
            OE.attachedAt = this.now()
          })).then((EE => {
            if (this.clearAttempt(lE), this.drops !== uE) throw new Error("the resumed room dropped before its attempt settled");
            return EE
          }), (EE => {
            throw this.clearAttempt(lE), EE
          })),
          lE = {
            abort: XE,
            socket: OE,
            result: pE
          };
        return this.attempt = lE, pE
      }
      clearAttempt(EE) {
        this.attempt === EE && (this.attempt = null)
      }
      abortAttempt() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : new DOMException("the reconnect attempt was given up", "AbortError");
        const mE = this.attempt;
        this.attempt = null, null === mE || void 0 === mE || mE.abort.abort(EE)
      }
      awaitingJoinRoom(EE) {
        const mE = EE.socket.attachedAt;
        return null !== mE && this.now() - mE < Wu
      }
      releaseSeat(EE) {
        const mE = this.attempt,
          XE = null !== mE && this.awaitingJoinRoom(mE);
        this.abortAttempt(new Im.s), XE || this.shell.releaseSeat(EE)
      }
      landIfResumed() {
        const EE = this.landed;
        if (null !== EE && EE.conn === this.initialInfoConn) {
          const mE = this.initialInfoOffer && this.completedEarlyConn !== EE.conn;
          if (this.landed = null, this.initialInfoConn = 0, this.initialInfoOffer = !1, this.completedEarlyConn = 0, this.abortAttempt(), !mE) return void this.session.onResumed();
          (0, Qu.d)(this, xu)[xu] = EE.conn, this.session.onResuming()
        }
      }
    }
    class Fu {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now;
        this.onSilent = EE, this.now = mE, this.lastHeardAt = void 0, this.resumedAt = void 0, this.lastCheckAt = void 0, this.wasVisible = "visible" === document.visibilityState, this.interval = void 0, this.check = () => {
          var EE;
          const mE = this.now(),
            XE = mE - this.lastCheckAt <= 2e3;
          this.lastCheckAt = mE;
          const uE = "visible" === document.visibilityState;
          !uE || XE && this.wasVisible || (this.resumedAt = mE), this.wasVisible = uE, uE && null !== (EE = VX.serverSilenceExcused) && void 0 !== EE && EE.call(VX) ? this.lastHeardAt = mE : uE && mE - this.lastHeardAt > 12e3 && mE - this.resumedAt > 2e3 && this.onSilent()
        }, this.lastHeardAt = mE(), this.resumedAt = this.lastHeardAt, this.lastCheckAt = this.lastHeardAt, this.interval = setInterval(this.check, 1e3), document.addEventListener("visibilitychange", this.check), window.addEventListener("online", this.check)
      }
      heard() {
        this.lastHeardAt = this.now()
      }
      dispose() {
        clearInterval(this.interval), document.removeEventListener("visibilitychange", this.check), window.removeEventListener("online", this.check)
      }
    }
    var wu = XE(43738);
    var Gu = XE(41332),
      vu = XE(41325),
      nu = XE(3007),
      Vu = XE(2595),
      Yu = XE(6720),
      ku = XE(41354),
      ru = XE(8100);

    function Zu(EE) {
      let {
        pack: mE,
        gameSource: XE
      } = EE;
      if (null !== XE && "" !== XE) return `game:${XE}`;
      if (null === mE) return "default";
      const {
        id: uE,
        version: OE
      } = mE.metaData;
      if (uE !== nu.q.CUSTOM) return `${uE}@${OE}`;
      const pE = [];
      for (const lE of [mE.textureOverrides, mE.modelOverrides, mE.animations])
        for (const [EE, mE] of Object.entries(null !== lE && void 0 !== lE ? lE : {})) pE.push(`${EE}:${mE.length}`);
      return `${uE}:${(0,Vu.o)(pE.join())}`
    }
    var du = XE(6951),
      au = XE(6316),
      tu = XE(43741),
      EO = XE(1244),
      mO = XE(6321),
      XO = XE(129),
      uO = XE(6030),
      OO = XE(5960),
      pO = XE(6017),
      lO = XE(5981),
      UO = XE(5726),
      DO = XE(6989),
      qO = XE(43748);
    const CO = Object.values(pu.n).reduce(((EE, mE) => EE | mE), 0);

    function IO(EE) {
      let {
        flagOn: mE,
        forced: XE,
        gpuOff: uE,
        mobile: OE,
        preset: pE,
        debug: lE = !1,
        tier: UE = null,
        armB: DE = !1
      } = EE;
      if (!(null !== XE && void 0 !== XE ? XE : mE && !uE)) return 0;
      let qE;
      if (null === UE) {
        if (qE = function(EE, mE) {
            return EE || "low" === mE ? pu.r.Low : "high" === mE || "ultra" === mE ? pu.r.High : pu.r.Default
          }(OE, pE), qE === pu.r.Low && !lE) return 0
      } else qE = cO[UE];
      const CE = (lE ? pu.g : 0) | (DE ? pu.d : 0);
      return (CO | qE << pu.j | CE) >>> 0
    }
    const cO = {
      low: pu.r.Low,
      default: pu.r.Default,
      high: pu.r.High
    };
    var LO = XE(38752),
      MO = XE(6728),
      eO = XE(41416),
      AO = XE(41411),
      PO = XE(41424);
    const oO = lu.fb.ChunkRequested | lu.fb.ChunkStored | lu.fb.MeshLanded | lu.fb.PlayerChunk | lu.fb.WorldgenQueued | lu.fb.WorldgenGenerated;
    var JO = XE(6478),
      TO = XE(42293),
      yO = XE(4221),
      bO = XE(2200),
      HO = XE(2288),
      hO = XE(1943),
      jO = XE(5388),
      zO = XE(799),
      QO = XE(890);
    const SO = 5,
      iO = 1e4,
      sO = 150,
      RO = sO + 10;
    let BO, fO = [],
      KO = 0,
      gO = !1;

    function WO(EE, mE) {
      gO || (gO = !0, document.addEventListener("pointerlockchange", (() => {
        KO++
      })));
      const XE = KO,
        uE = performance.now();
      clearTimeout(BO), BO = setTimeout((() => {
        const OE = performance.now();
        OE - uE > 2 * sO || !EE() || ! function(EE) {
          return "visible" === document.visibilityState && !document.hasFocus() && Boolean(document.pointerLockElement) && KO === EE && !(0, cE.d)()
        }(XE) || (fO = fO.filter((EE => OE - EE < iO)), fO.length >= SO || (fO.push(OE), window.focus(), mE()))
      }), sO)
    }
    var xO = XE(2394);

    function NO(EE) {
      const mE = EE instanceof Element && EE !== document.body && EE !== document.documentElement && !(0, HO.n)(EE) && !EE.closest("#root");
      return {
        editable: (0, xO.f)(EE),
        outsideView: mE
      }
    }
    var FO = XE(1255),
      wO = XE(4223),
      GO = XE(7861),
      vO = XE(6485);
    const nO = ["button:not(:disabled)", "a[href]", "input:not(:disabled)", "select:not(:disabled)", "textarea:not(:disabled)", "label", "summary", "[contenteditable='']", "[contenteditable='true']", ...["button", "link", "checkbox", "radio", "switch", "tab", "menuitem", "option", "slider"].map((EE => `[role='${EE}']:not([aria-disabled='true'])`))].join(", ");
    class VO {
      constructor(EE) {
        this.ask = EE, this.askTimer = void 0, this.askFrame = 0, this.onPointer = EE => {
          (0, yX.q)() && "mouse" === EE.pointerType && ("pointercancel" === EE.type ? this.end(!1) : "pointerup" !== EE.type && 0 !== EE.buttons || this.end(!0))
        }
      }
      press(EE) {
        this.end(!1);
        const mE = function(EE) {
          return EE instanceof Element && (null !== EE.closest(nO) || "pointer" === getComputedStyle(EE).cursor)
        }(EE);
        return mE && (0, yX.K)(!0), mE
      }
      end(EE) {
        clearTimeout(this.askTimer), cancelAnimationFrame(this.askFrame), this.askFrame = 0, (0, yX.q)() && ((0, yX.K)(!1), EE && ((0, vO.g)() ? this.askTimer = setTimeout(this.ask, 0) : this.askFrame = requestAnimationFrame((() => {
          this.askFrame = requestAnimationFrame((() => {
            this.askFrame = 0, this.ask()
          }))
        }))))
      }
    }
    var YO = XE(1726),
      kO = XE(43756),
      rO = XE(7197);
    const ZO = 1e3 / 72;
    class dO {
      constructor() {
        this.lastMs = null, this.playMs = 0, this.sinceEnteredMs = 0, this.started = !1, this.windowMs = 0, this.intervals = [], this.late = 0, this.undrawn = 0, this.hitches = 0, this.badInRow = 0, this.fell = null
      }
      get fallenBack() {
        return this.fell
      }
      frame(EE, mE, XE) {
        if (null !== this.fell) return null;
        if (!XE) return this.leftPlay(), null;
        const uE = this.lastMs;
        if (this.lastMs = EE, null === uE) return null;
        const OE = EE - uE;
        if (!(OE > 0) || OE > 5e3) return this.leftPlay(), this.lastMs = EE, null;
        this.started = !0, this.playMs += OE, this.sinceEnteredMs += OE, this.windowMs += OE, this.intervals.push(OE);
        const pE = OE > rO.e,
          lE = "drawn" !== mE;
        return this.late += pE ? 1 : 0, this.undrawn += lE ? 1 : 0, this.hitches += pE || lE ? 1 : 0, this.windowMs < 1e4 ? null : this.judge()
      }
      judge() {
        const EE = this.intervals.length,
          mE = aO(this.intervals),
          XE = this.late / EE,
          uE = this.undrawn / EE,
          OE = mE <= 20 && this.hitches / EE >= .2,
          pE = this.sinceEnteredMs - this.windowMs >= 6e4;
        return this.newWindow(), pE ? (this.badInRow = OE ? this.badInRow + 1 : 0, this.badInRow < 3 ? null : (this.fell = {
          playMs: this.playMs,
          medianMs: mE,
          lateShare: XE,
          undrawnShare: uE
        }, this.fell)) : null
      }
      newWindow() {
        this.windowMs = 0, this.intervals.length = 0, this.late = 0, this.undrawn = 0, this.hitches = 0
      }
      leftPlay() {
        this.lastMs = null, this.started && (this.started = !1, this.sinceEnteredMs = 0, this.badInRow = 0, this.newWindow())
      }
    }

    function aO(EE) {
      var mE;
      const XE = [...EE].sort(((EE, mE) => EE - mE));
      return null !== (mE = XE[XE.length >> 1]) && void 0 !== mE ? mE : Number.NaN
    }
    const tO = 1e3,
      Ep = {
        look: 1 / 0,
        press: 1 / 0
      };
    let mp = null,
      Xp = !1;

    function Op(EE, mE) {
      if (!Xp) return;
      null !== mp && mp[mE ? "lookStamps" : "pressStamps"]++;
      const XE = mE ? "look" : "press";
      EE < Ep[XE] && (Ep[XE] = EE)
    }

    function pp(EE, mE, XE, uE) {
      if ("mid_frames" !== mE) return EE;
      const {
        parts: OE,
        overridden: pE
      } = (0, lO.j)();
      if (!OE.has("transfer")) return console.info(`[mid frames] parts ${[...OE].join(",")||"none"}: no transfer`), EE;
      pE && console.info(`[mid frames] parts ${[...OE].join(",")}`);
      const lE = XE ? uE ? function() {
        var EE;
        if ("undefined" === typeof OffscreenCanvas || !("transferControlToOffscreen" in HTMLCanvasElement.prototype)) return !1;
        const mE = new OffscreenCanvas(1, 1).getContext("webgl2");
        return null === mE || void 0 === mE || null === (EE = mE.getExtension("WEBGL_lose_context")) || void 0 === EE || EE.loseContext(), null !== mE
      }() ? null : "OffscreenCanvas has no WebGL2 here" : "the page's renderer is open already" : "the renderer isn't WebGL2";
      return null !== lE ? (console.info(`[mid frames] none this session: ${lE}`), EE) : EE.transferControlToOffscreen()
    }
    class lp {
      constructor() {
        this.element = null
      }
      set(EE) {
        if (EE === (null !== this.element)) return;
        var mE;
        if (!EE) return null === (mE = this.element) || void 0 === mE || mE.remove(), void(this.element = null);
        const XE = document.createElement("div");
        XE.style.cssText = "position:fixed;left:0;bottom:0;width:1px;height:1px;background:rgba(0,0,0,.01);pointer-events:none;z-index:1", document.body.append(XE), XE.animate([{
          transform: "translateX(0)"
        }, {
          transform: "translateX(1px)"
        }], {
          duration: 1e3,
          iterations: 1 / 0
        }), this.element = XE
      }
    }
    class Up {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
        this.samples = EE, this.sumMs = 0, this.count = 0
      }
      add(EE) {
        this.sumMs += EE, this.count++, null !== this.samples && this.samples.length < 5e3 && this.samples.push(Math.round(10 * EE) / 10)
      }
      meanMs() {
        return 0 === this.count ? 0 : Math.round(this.sumMs / this.count * 10) / 10
      }
    }
    class Dp {
      constructor(EE, mE, XE) {
        var uE, OE;
        this.arm = EE, this.offscreen = mE, this.host = XE, this.intervals = [], this.lastRafMs = null, this.midCostMs = 0, this.timer = null, this.hold = new lp, this.since = void 0, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagSamples = (0, YO.k)("midframes") ? {
          raf: [],
          mid: []
        } : null, this.lagRaf = new Up(null === (uE = this.lagSamples) || void 0 === uE ? void 0 : uE.raf), this.lagMid = new Up(null === (OE = this.lagSamples) || void 0 === OE ? void 0 : OE.mid), this.parts = void 0, this.partsOverridden = void 0, this.fallBackWatch = new dO, this.drewMid = !1;
        const {
          parts: pE,
          overridden: lE
        } = (0, lO.j)();
        this.parts = pE, this.partsOverridden = lE, this.since = performance.now(), Xp = !0, Ep.look = 1 / 0, Ep.press = 1 / 0, null !== this.lagSamples && (mp = {
          raf: 0,
          armed: 0,
          mid: 0,
          midPaced: 0,
          lookStamps: 0,
          pressStamps: 0
        }, function(EE, mE, XE, uE) {
          window.__bloxdMidFrameLag = () => ({
            arm: EE,
            offscreen: mE,
            raf: qp(XE.raf),
            mid: qp(XE.mid),
            counts: {
              ...uE
            }
          })
        }(this.arm, this.offscreen, this.lagSamples, mp))
      }
      get fellBack() {
        return null !== this.fallBackWatch.fallenBack
      }
      get tags() {
        return {
          arm: this.arm,
          surface: this.offscreen ? "offscreen" : "element"
        }
      }
      clearTimer() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null)
      }
      get drawsMids() {
        return "mid_frames" === this.arm && this.offscreen && this.parts.has("timer") && !this.fellBack
      }
      holds(EE, mE) {
        return (this.partsOverridden ? "mid_frames" === this.arm && !this.fellBack : this.drawsMids) && this.parts.has("hold") && EE && !(0, kO.i)(tO, mE)
      }
      animationFrame(EE) {
        null !== this.timer && (this.clearTimer(), this.skip("late")), null !== this.lastRafMs && (this.intervals.push(EE - this.lastRafMs), this.intervals.length > 15 && this.intervals.shift()), this.lastRafMs = EE
      }
      afterAnimationFrame(EE, mE, XE) {
        const uE = performance.now();
        "drawn" === mE && (this.rafDrawn++, this.count("raf"), this.drew(this.lagRaf, uE, !0));
        const OE = this.host.inGame(),
          pE = this.fallBackWatch.frame(EE, mE, OE && !document.hidden);
        if (null !== pE && this.fallBack(pE), this.hold.set(this.holds(OE, uE)), uE - this.since >= 6e4 && this.AI(uE), !this.drawsMids) return;
        const lE = this.intervalMs(),
          UE = this.skipWhy(OE, lE, mE, uE - XE, uE);
        null === UE ? (this.count("armed"), this.timer = setTimeout((() => {
          this.timer = null, this.runMid()
        }), Math.max(0, EE + lE / 2 - uE))) : this.skip(UE)
      }
      fallBack(EE) {
        this.clearTimer(),
          function(EE, mE, XE) {
            (0, oE.logClientMeasurement)("mid_frames_fallback", {
              play_s: Math.round(EE.playMs / 1e3),
              median_ms: Math.round(10 * EE.medianMs) / 10,
              late_pct: Math.round(100 * EE.lateShare),
              undrawn_pct: Math.round(100 * EE.undrawnShare)
            }, {
              ...XE,
              drew: mE ? "yes" : "no"
            }), (0, eE.B)({
              value: mE ? "midfb_drew" : "midfb_shadow",
              playMs: EE.playMs
            })
          }(EE, this.drewMid, this.tags)
      }
      stop() {
        this.clearTimer(), this.hold.set(!1), Xp = !1, this.AI(performance.now())
      }
      skipWhy(EE, mE, XE, uE, OE) {
        return EE ? document.hidden ? "hidden" : (0, kO.i)(tO, OE) ? "projected" : mE >= ZO && mE <= 20 ? "paced" === XE ? "gpu_paced" : Math.max(uE, this.midCostMs) > mE / 2 ? (this.midCostMs = 0, "frame_cost") : null : "raf_rate" : "not_in_game"
      }
      runMid() {
        if (document.hidden) return void this.skip("hidden");
        if ((0, kO.i)(tO, performance.now())) return void this.skip("projected");
        if (!this.parts.has("draw")) return void this.skip("refused");
        const EE = performance.now(),
          mE = this.host.runMid(EE);
        switch (this.midCostMs = performance.now() - EE, mE) {
          case pu.$b.Drawn:
            this.midDrawn++, this.drewMid = !0, this.count("mid"), this.drew(this.lagMid, performance.now(), !1);
            break;
          case pu.$b.Paced:
            this.midPaced++, this.count("midPaced");
            break;
          case pu.$b.NotDrawn:
            this.skip("not_drawn");
            break;
          case pu.$b.Refused:
            this.skip("refused"), this.countRefusal(EE)
        }
      }
      intervalMs() {
        return aO(this.intervals)
      }
      skip(EE) {
        var mE;
        this.skips.set(EE, (null !== (mE = this.skips.get(EE)) && void 0 !== mE ? mE : 0) + 1), null !== this.lagSamples && this.count(`skip_${EE}`)
      }
      countRefusal(EE) {
        if (null === this.lagSamples || void 0 === this.host.midRefusal || !this.parts.has("reasons")) return;
        const mE = this.host.midRefusal(EE);
        0 === mE && this.count("refused_unexplained");
        for (let XE = 0; XE < 32; XE++) mE & 1 << XE && this.count(`refused_bit_${XE}`)
      }
      count(EE) {
        var mE;
        null !== this.lagSamples && null !== mp && (mp[EE] = (null !== (mE = mp[EE]) && void 0 !== mE ? mE : 0) + 1)
      }
      drew(EE, mE, XE) {
        const uE = XE ? Math.min(Ep.look, Ep.press) : Ep.look;
        uE !== 1 / 0 && EE.add(mE - uE), Ep.look = 1 / 0, XE && (Ep.press = 1 / 0)
      }
      AI(EE) {
        var mE, XE;
        const uE = (EE - this.since) / 1e3;
        if (0 === this.rafDrawn || uE <= 0) return void(this.since = EE);
        const OE = this.intervalMs(),
          pE = {
            seconds: Math.round(uE),
            drawn_per_s: Math.round((this.rafDrawn + this.midDrawn) / uE * 10) / 10,
            raf_drawn: this.rafDrawn,
            mid_drawn: this.midDrawn,
            mid_paced: this.midPaced,
            raf_ms: Number.isFinite(OE) ? Math.round(10 * OE) / 10 : 0,
            input_to_draw_raf_ms: this.lagRaf.meanMs(),
            input_to_draw_raf_n: this.lagRaf.count,
            input_to_draw_mid_ms: this.lagMid.meanMs(),
            input_to_draw_mid_n: this.lagMid.count,
            fell_back: this.fellBack ? 1 : 0
          };
        for (const [lE, UE] of this.skips) pE[`skip_${lE}`] = UE;
        (0, oE.logClientMeasurement)("mid_frames", pE, this.tags), this.since = EE, this.rafDrawn = 0, this.midDrawn = 0, this.midPaced = 0, this.skips = new Map, this.lagRaf = new Up(null === (mE = this.lagSamples) || void 0 === mE ? void 0 : mE.raf), this.lagMid = new Up(null === (XE = this.lagSamples) || void 0 === XE ? void 0 : XE.mid)
      }
    }

    function qp(EE) {
      const mE = [...EE].sort(((EE, mE) => EE - mE)),
        XE = EE => {
          var XE;
          return 0 === mE.length ? null : null !== (XE = mE[Math.min(mE.length - 1, Math.ceil(EE * mE.length) - 1)]) && void 0 !== XE ? XE : null
        };
      return {
        n: mE.length,
        p50: XE(.5),
        p90: XE(.9),
        p99: XE(.99)
      }
    }
    const Cp = new Set([pu.Cb.KeyDown, pu.Cb.MouseMove, pu.Cb.MouseDown, pu.Cb.Wheel, pu.Cb.TouchStart, pu.Cb.TouchMove]);

    function Ip(EE) {
      return (EE.shiftKey ? pu.bc.Shift : 0) | (EE.ctrlKey ? pu.bc.Ctrl : 0) | (EE.altKey ? pu.bc.Alt : 0) | (EE.metaKey ? pu.bc.Meta : 0) | ("repeat" in EE && EE.repeat ? pu.bc.Repeat : 0) | (EE.isTrusted ? 0 : pu.bc.Untrusted | function(EE) {
        try {
          const {
            editable: mE,
            outsideView: XE
          } = NO(EE.target);
          return (mE ? pu.bc.UntrustedEditable : 0) | (XE ? pu.bc.UntrustedOutsideView : 0)
        } catch {
          return 0
        }
      }(EE))
    }

    function cp(EE) {
      return "touchOnly" !== (0, zO.d)() && "function" === typeof EE.requestPointerLock && !(0, hO.h)(navigator.userAgent)
    }

    function Lp(EE) {
      return 0 === EE.button ? EE.altKey ? GO.k["Alt+Left Click"] : GO.k.Mouse1 : 1 === EE.button ? GO.k.Mouse2 : GO.k.Mouse3
    }

    function Mp(EE) {
      return 1 === EE ? 4 : 2 === EE ? 2 : 1 << EE
    }
    const ep = new Set(["AltLeft", "AltRight", "ArrowUp", "ArrowDown"]),
      Ap = new Map([
        ["AltLeft", "altKey"],
        ["AltRight", "altKey"],
        ["ControlLeft", "ctrlKey"],
        ["ControlRight", "ctrlKey"],
        ["ShiftLeft", "shiftKey"],
        ["ShiftRight", "shiftKey"],
        ["MetaLeft", "metaKey"],
        ["MetaRight", "metaKey"]
      ]),
      Pp = 32768,
      op = 1,
      Jp = 10;

    function Tp(EE) {
      return Math.min(Math.max(Math.round(EE), 0), 65535)
    }

    function yp(EE, mE, XE) {
      const uE = [],
        OE = (EE, mE, XE, OE) => {
          const pE = EE => {
            (0, HO.t)(EE) || XE(EE)
          };
          EE.addEventListener(mE, pE, OE), uE.push((() => {
            EE.removeEventListener(mE, pE, OE)
          }))
        },
        pE = (EE, mE) => {
          uE.push((0, FO.b)(EE, (EE => {
            (0, HO.t)(EE) || mE(EE)
          })))
        },
        lE = {
          capture: !0,
          passive: !0
        },
        UE = (EE, XE, uE, OE, pE) => (!(0, wO.c)() || !Cp.has(EE)) && (mE(EE, XE, uE, OE, pE), !0),
        DE = () => document.pointerLockElement === EE,
        qE = (0, QO.i)(),
        CE = EE => {
          EE.ctrlKey && XE.ctrlCombosAreGames() && !(0, fu.f)(EE.target) && !(0, jO.c)(EE) && EE.preventDefault()
        },
        IE = (EE, uE, OE) => {
          XE.inspect(EE, uE, !1), mE(pu.Cb.KeyUp, uE, 0, 0, (0, yO.j)(OE, EE.timeStamp)), XE.keyReleased(uE)
        },
        cE = new Map,
        LE = (EE, mE, XE) => EE[XE] || ("AltRight" === mE || "ControlLeft" === mE) && EE.getModifierState("AltGraph"),
        ME = new Map,
        eE = () => {
          cE.clear(), ME.clear()
        },
        AE = EE => {
          if (EE.isTrusted && document.hasFocus())
            for (const [mE, XE] of ME) ME.delete(mE), LE(EE, mE, XE) || (cE.delete(mE), IE(EE, GO.k[mE], Ip(EE)))
        };
      EE.tabIndex = -1;
      let PE = 0,
        oE = 0;
      const JE = () => {
          const mE = EE.getBoundingClientRect();
          PE = mE.left, oE = mE.top
        },
        TE = !XE.canLock(),
        yE = TE && (0, hO.h)(navigator.userAgent);
      let bE = "mouse";
      const HE = () => !DE() && ("mouse" === bE || !XE.touchUiShown()),
        hE = (EE, mE, XE) => {
          const uE = (Tp(EE.clientX - PE) | Tp(EE.clientY - oE) << 16) >>> 0;
          UE(pu.Cb.MouseMove, pu.dc.Point, mE, XE, uE)
        },
        jE = () => {
          XE.viewShown() && (0, yX.S)()
        };
      let zE = !1,
        QE = 0;
      const SE = () => {
        zE && (zE = !1, XE.viewShown() && (0, yX.R)())
      };
      uE.push((() => {
        clearTimeout(QE)
      })), OE(window, "keydown", (EE => {
        "Escape" === EE.key ? (0, yX.F)(!0) : EE.repeat || (0, fu.f)(EE.target) || (zE = !0, clearTimeout(QE), QE = window.setTimeout(SE, 0))
      }), lE), OE(window, "keydown", (EE => {
        SE(), CE(EE), AE(EE);
        const mE = GO.k[EE.code];
        if ("number" !== typeof mE || !XE.viewShown()) return;
        const uE = (0, fu.f)(EE.target);
        uE || !XE.prevents(mE) && !ep.has(EE.code) || EE.preventDefault(), EE.repeat || XE.inspect(EE, mE, !0), UE(pu.Cb.KeyDown, mE, 0, 0, (0, yO.j)(Ip(EE), EE.timeStamp)) && cE.set(EE.code, mE), uE || XE.keyPressed(mE)
      }), {
        capture: !1,
        passive: !1
      }), OE(window, "keyup", (EE => {
        "Escape" === EE.key && (0, yX.F)(!1), CE(EE), cE.delete(EE.code), ME.delete(EE.code), AE(EE);
        const mE = GO.k[EE.code];
        "number" === typeof mE && IE(EE, mE, Ip(EE))
      }), {
        capture: !0,
        passive: !1
      });
      const iE = EE => {
        "mouse" === bE && HE() ? hE(EE, EE.movementX, EE.movementY) : DE() ? (Op(EE.timeStamp, !0), UE(pu.Cb.MouseMove, pu.dc.Stamped, EE.movementX, EE.movementY, (0, yO.j)(0, EE.timeStamp))) : UE(pu.Cb.MouseMove, 0, EE.movementX, EE.movementY, 0)
      };
      let sE, RE = !1,
        BE = null,
        fE = 0,
        KE = null;
      const gE = EE => {
          const mE = KE;
          return !RE || !EE.isTrusted || (null === mE || void 0 === mE ? void 0 : mE.type) !== EE.type || ("mousemove" !== EE.type && mE.button !== EE.button || (KE = null, !1))
        },
        WE = EE => {
          const mE = sE;
          return sE = EE.buttons, mE
        },
        xE = (EE, mE) => {
          KE = {
            type: EE,
            button: mE.button
          }
        },
        NE = EE => RE && EE.isTrusted && "mouse" === EE.pointerType;
      pE("mousemove", (EE => {
        if (!gE(EE)) return;
        iE(EE);
        const mE = BE;
        BE = null, null !== mE && EE.isTrusted && (mE.plain && mE.x === EE.movementX && mE.y === EE.movementY ? mE.locked && DE() && (0 !== EE.movementX || 0 !== EE.movementY) && ++fE >= Jp && (RE = !0) : fE = 0)
      }));
      let FE = 0,
        wE = 0;
      const GE = [];
      let vE = 0,
        nE = !1;
      const VE = (EE, uE) => {
          var OE;
          const pE = uE <= 2 ? null !== (OE = GE[uE]) && void 0 !== OE ? OE : Lp(EE) : void 0;
          void 0 !== pE && XE.inspect(EE, pE, !1), mE(pu.Cb.MouseUp, uE, EE.clientX, EE.clientY, (0, yO.j)(Ip(EE), EE.timeStamp)), void 0 !== pE && XE.keyReleased(pE)
        },
        YE = (EE, mE, XE) => {
          const uE = EE.isTrusted && "number" === typeof EE.buttons;
          if (XE && (vE = uE && 0 !== (EE.buttons & Mp(mE)) ? vE | 1 << mE : vE & ~(1 << mE)), !uE) return; - 1 === mE && 0 !== EE.buttons && (nE = !0);
          const OE = (wE | FE) & vE;
          if (0 !== OE && (-1 !== mE || nE))
            for (let pE = 0; OE >> pE !== 0; pE++) {
              const XE = 1 << pE;
              pE !== mE && 0 !== (OE & XE) && 0 === (EE.buttons & Mp(pE)) && (vE &= ~XE, FE &= ~XE, 0 !== (wE & XE) && (wE &= ~XE, VE(EE, pE)))
            }
        };
      let kE = !1,
        rE = !1;
      const ZE = EE => {
          if ((0, wO.c)()) return;
          AE(EE), YE(EE, EE.button, !0);
          const uE = 1 << EE.button;
          if (!DE() && (0, yX.O)() && (0, yX.g)() && (rE = !0, !kE)) return void(FE |= uE);
          FE &= ~uE;
          const OE = EE.button <= 2 ? Lp(EE) : void 0;
          void 0 !== OE && (GE[EE.button] = OE, XE.inspect(EE, OE, !0)), HE() && hE(EE, 0, 0), mE(pu.Cb.MouseDown, EE.button, EE.clientX, EE.clientY, (0, yO.j)(Ip(EE), EE.timeStamp)), wE |= uE, void 0 !== OE && XE.keyPressed(OE)
        },
        dE = EE => {
          AE(EE), YE(EE, EE.button, !1);
          const mE = 1 << EE.button,
            XE = 0 !== (FE & ~wE & mE);
          FE &= ~mE, wE &= ~mE, XE || VE(EE, EE.button)
        };
      OE(EE, "mousedown", (EE => {
        gE(EE) && ZE(EE)
      }), lE), OE(window, "mouseup", (EE => {
        gE(EE) && dE(EE)
      }), lE), OE(EE, "contextmenu", (EE => {
        EE.preventDefault()
      }), {
        passive: !1
      });
      const aE = EE => {
        (DE() || (0, yX.o)() && (0, su.u)()) && (EE.ctrlKey || qE && !document.fullscreenElement) && EE.preventDefault()
      };
      OE(EE, "wheel", (EE => {
        aE(EE), AE(EE), YE(EE, -1, !1), UE(pu.Cb.Wheel, EE.deltaMode, EE.deltaX, EE.deltaY, 0)
      }), {
        capture: !0,
        passive: !1
      });
      const tE = {
          capture: !0,
          passive: !1
        },
        Em = EE => {
          EE ? window.addEventListener("wheel", aE, tE) : window.removeEventListener("wheel", aE, tE)
        };
      Em((0, yX.o)()), uE.push((0, yX.y)(Em)), uE.push((() => {
        Em(!1)
      }));
      const mm = new Map,
        Xm = new Set,
        um = EE => {
          const mE = "stylus" === EE.touchType;
          for (const XE of mm.values())
            if (!XE.touched && (mE || Math.abs(EE.clientX - XE.x) <= op && Math.abs(EE.clientY - XE.y) <= op)) return XE.touched = !0, !0;
          return !1
        },
        Om = EE => 32767 & EE,
        pm = new Set,
        lm = EE => XE => {
          Op(XE.timeStamp, EE === pu.Cb.TouchMove);
          const uE = (0, yO.j)(Ip(XE), XE.timeStamp);
          EE !== pu.Cb.TouchStart && EE !== pu.Cb.TouchMove || ((EE, XE) => {
            const uE = EE.touches;
            if (uE)
              for (const OE of pm) {
                let EE = !1;
                for (let mE = 0; mE < uE.length && !EE; mE++) EE = Om(uE[mE].identifier) === OE;
                EE || (pm.delete(OE), mE(pu.Cb.TouchCancel, OE, 0, 0, XE))
              }
          })(XE, uE);
          const OE = XE.changedTouches;
          for (let mE = 0; mE < OE.length; mE++) {
            const XE = OE[mE];
            if (EE === pu.Cb.TouchStart && um(XE) && Xm.add(XE.identifier), Xm.has(XE.identifier)) {
              EE !== pu.Cb.TouchEnd && EE !== pu.Cb.TouchCancel || Xm.delete(XE.identifier);
              continue
            }
            const pE = Om(XE.identifier),
              lE = UE(EE, pE, XE.clientX - PE, XE.clientY - oE, uE);
            EE === pu.Cb.TouchStart ? lE && pm.add(pE) : EE !== pu.Cb.TouchMove && pm.delete(pE)
          }
        },
        Um = lm(pu.Cb.TouchStart);
      OE(EE, "touchstart", (EE => {
        EE.preventDefault(), (0, wO.c)() || (XE.touchStarting(), Um(EE))
      }), {
        passive: !1
      }), OE(EE, "touchmove", lm(pu.Cb.TouchMove), lE), OE(EE, "touchend", lm(pu.Cb.TouchEnd), lE), OE(EE, "touchcancel", lm(pu.Cb.TouchCancel), lE);
      const Dm = EE => Pp | 32767 & EE,
        qm = (EE, mE) => {
          UE(EE, Dm(mE.pointerId), mE.clientX - PE, mE.clientY - oE, (0, yO.j)(Ip(mE), mE.timeStamp))
        },
        Cm = new VO(jE);
      OE(window, "pointerdown", (mE => {
        mE.isTrusted && (KE = null), bE = mE.pointerType, "mouse" === mE.pointerType && (WE(mE), mE.target === EE ? Cm.end(!1) : Cm.press(mE.target) || jE())
      }), lE), uE.push((() => {
        Cm.end(!1)
      })), OE(EE, "pointerdown", (EE => {
        "pen" === EE.pointerType && 0 === EE.button && (0, yX.o)() && (0, su.u)() ? (EE.preventDefault(), (0, wO.c)() || (mm.set(EE.pointerId, {
          x: EE.clientX,
          y: EE.clientY,
          touched: !1
        }), XE.touchStarting(), qm(pu.Cb.TouchStart, EE))) : NE(EE) && (xE("mousedown", EE), ZE(EE))
      }), {
        passive: !1
      }), pE("pointermove", (mE => {
        if (mE.isTrusted && (KE = null), Cm.onPointer(mE), bE = (EE => yE && "touch" === EE.pointerType && 0 === EE.buttons)(mE) ? "mouse" : mE.pointerType, mm.has(mE.pointerId) && qm(pu.Cb.TouchMove, mE), "mouse" !== bE && HE() && hE(mE, 0, 0), "mouse" !== mE.pointerType) return;
        const XE = WE(mE);
        if (mE.button >= 0 && void 0 !== XE && XE !== mE.buttons) {
          if (!NE(mE)) return;
          0 === (mE.buttons & Mp(mE.button)) ? (xE("mouseup", mE), dE(mE)) : mE.target === EE && (xE("mousedown", mE), ZE(mE))
        } else(EE => {
          EE.isTrusted && (RE ? (xE("mousemove", EE), iE(EE)) : TE || (BE = {
            x: EE.movementX,
            y: EE.movementY,
            locked: DE(),
            plain: -1 === EE.button
          }))
        })(mE)
      })), OE(window, "pointerup", (EE => {
        EE.isTrusted && (KE = null), Cm.onPointer(EE), "mouse" === EE.pointerType && WE(EE), mm.delete(EE.pointerId) ? qm(pu.Cb.TouchEnd, EE) : NE(EE) && (xE("mouseup", EE), dE(EE))
      }), lE), OE(window, "pointercancel", (EE => {
        Cm.onPointer(EE), mm.delete(EE.pointerId) && qm(pu.Cb.TouchCancel, EE)
      }), lE);
      let Im = 0,
        cm = !1;
      const Lm = () => {
          Im = 0, cm && XE.coverHeld() || (JE(), XE.resized())
        },
        Mm = () => {
          if (cm && XE.coverHeld()) return;
          const EE = XE.sizeCanvas();
          null !== EE && (cm = !0, mE(pu.Cb.Resize, 0, EE.cssWidth, EE.cssHeight, (0, yO.g)(EE.renderScale))), JE(), XE.resized(), 0 === Im && (Im = requestAnimationFrame(Lm))
        };
      OE(window, "resize", Mm, lE), uE.push(XE.watchRenderScale(Mm)), uE.push((() => {
        cancelAnimationFrame(Im)
      })), OE(window, "focus", (EE => {
        EE.isTrusted && (mE(pu.Cb.Focus, 0, 0, 0, 0), XE.viewShown() && (0, yX.S)())
      }), {
        passive: !0
      });
      const em = () => {
          (0, yX.F)(!1), Cm.end(!1), FE = 0
        },
        Am = () => {
          pm.clear(), mm.clear(), Xm.clear()
        };
      let Pm = 0,
        om = 0;
      OE(window, "blur", (uE => {
        em(), (0, yX.l)();
        for (const EE of cE.keys()) {
          const mE = Ap.get(EE);
          void 0 !== mE && ME.set(EE, mE)
        }
        uE.isTrusted && ((EE => {
          for (const [XE, uE] of mm) mE(pu.Cb.TouchCancel, Dm(XE), uE.x, uE.y, (0, yO.j)(0, EE));
          mm.clear()
        })(uE.timeStamp), mE(pu.Cb.Blur, pu.A.KeepTouches, 0, 0, 0)), qE && uE.isTrusted && (WO((() => (0, su.u)() && XE.viewShown()), (() => {
          EE.focus({
            preventScroll: !0
          })
        })), clearTimeout(om), om = window.setTimeout((() => {
          if (!document.hasFocus()) {
            for (const EE of cE.values()) IE(uE, EE, 0);
            eE()
          }
        }), RO)), clearTimeout(Pm), Pm = window.setTimeout((() => {
          document.activeElement instanceof HTMLIFrameElement && (0, su.u)() && XE.viewShown() && EE.focus({
            preventScroll: !0
          })
        }), 0)
      }), {
        passive: !0
      }), uE.push((() => {
        clearTimeout(Pm), clearTimeout(om), clearTimeout(BO)
      })), qE && OE(window, "mousedown", (mE => {
        mE.isTrusted && !document.hasFocus() && (0, su.u)() && XE.viewShown() && (window.focus(), EE.focus({
          preventScroll: !0
        }))
      }), lE), OE(document, "visibilitychange", (() => {
        document.hidden ? (mE(pu.Cb.Blur, 0, 0, 0, 0), Am()) : document.hasFocus() && mE(pu.Cb.Focus, 0, 0, 0, 0)
      }), {
        passive: !0
      }), uE.push((0, wO.j)((() => {
        em(), mE(pu.Cb.Blur, pu.A.Release, 0, 0, 0), XE.keysReleased(), eE(), wE = 0, Am(), mE(pu.Cb.Joystick, 0, 0, 0, 0), document.hasFocus() && mE(pu.Cb.Focus, 0, 0, 0, 0)
      })));
      const Jm = () => TE && !(0, yX.o)() ? pu.yc.Lockless : pu.yc.Released,
        Tm = EE => {
          DE() && (kE = !1, rE = !1), mE(pu.Cb.PointerLock, DE() ? pu.yc.Locked : Jm(), 0, 0, 0), (0, yX.N)(DE(), null === EE || void 0 === EE ? void 0 : EE.timeStamp)
        };
      return OE(document, "pointerlockchange", Tm, {
        passive: !0
      }), OE(document, "pointerlockerror", (() => {
        kE ||= rE, rE = !1, (0, yX.x)()
      }), {
        passive: !0
      }), TE && uE.push((0, yX.y)((() => {
        mE(pu.Cb.PointerLock, Jm(), 0, 0, 0)
      }))), Mm(), mE(document.hasFocus() ? pu.Cb.Focus : pu.Cb.Blur, 0, 0, 0, 0), Tm(), () => {
        for (const EE of uE.splice(0)) EE()
      }
    }
    var bp = XE(6136),
      Hp = XE(6932),
      hp = XE(38731),
      jp = XE(69);
    const zp = new Map(GO.d.map(((EE, mE) => [EE, mE]))),
      Qp = ["jump", "primary-fire", "alt-fire"],
      Sp = ["primary-fire", "alt-fire"];

    function ip(EE) {
      return `${jp.d}${EE}`
    }
    const sp = ["forward", "backward", "left", "right", "sprint", "jump"];

    function Rp(EE) {
      const mE = [];
      for (const XE of EE) {
        const EE = "string" === typeof XE ? GO.k[XE] : void 0;
        "number" === typeof EE && mE.push(EE)
      }
      return mE
    }
    class Bp {
      constructor() {
        this.keys = new Map, this.preventKeys = new Set, this.movementKeys = new Set, this.checkedDown = new Set, this.checkedUp = new Set;
        for (const [EE, mE] of Object.entries(GO.h)) this.keys.set(EE, mE);
        this.updateKeySets()
      }
      prevents(EE) {
        return this.preventKeys.has(EE)
      }
      moves(EE) {
        return this.movementKeys.has(EE)
      }
      checks(EE, mE) {
        return (mE ? this.checkedDown : this.checkedUp).has(EE)
      }
      sync(EE, mE) {
        for (const [XE, uE] of this.keys) {
          const OE = EE(ip(XE)),
            pE = Array.isArray(OE) ? Rp(OE) : GO.h[XE];
          (pE.length !== uE.length || pE.some(((EE, mE) => EE !== uE[mE]))) && this.bind(XE, pE, mE)
        }
      }
      bind(EE, mE, XE) {
        const uE = zp.get(EE);
        if (void 0 !== uE) {
          XE(pu.Cb.Binding, 0, 0, 0, uE | pu.x.Clear << 8);
          for (const pE of [...mE, ...null !== (OE = GO.i[EE]) && void 0 !== OE ? OE : []]) {
            var OE;
            XE(pu.Cb.Binding, pE, 0, 0, uE | pu.x.Add << 8)
          }
          this.keys.set(EE, mE), this.updateKeySets()
        }
      }
      updateKeySets() {
        this.preventKeys.clear();
        for (const uE of GO.m)
          for (const mE of null !== (EE = this.keys.get(GO.d[uE])) && void 0 !== EE ? EE : []) {
            var EE;
            this.preventKeys.add(mE)
          }
        this.movementKeys.clear();
        for (const uE of sp)
          for (const EE of null !== (mE = this.keys.get(uE)) && void 0 !== mE ? mE : []) {
            var mE;
            this.movementKeys.add(EE)
          }
        for (const [uE, OE] of [
            [this.checkedDown, Qp],
            [this.checkedUp, Sp]
          ]) {
          uE.clear();
          for (const EE of OE)
            for (const mE of null !== (XE = this.keys.get(EE)) && void 0 !== XE ? XE : []) {
              var XE;
              uE.add(mE)
            }
        }
      }
    }
    var fp = XE(7858),
      Kp = XE(41912);
    const gp = "[bloxd-wasm-client]";
    let Wp = null;

    function xp(EE, mE) {
      Wp && mE.writePendingInput() && Wp.push(function(EE, mE) {
        let XE = "";
        for (const uE of mE) XE += uE.toString(16).padStart(2, "0");
        return XE ? `${EE} ${XE}` : String(EE)
      }(EE, mE.rings.input.written()))
    }
    const Np = [];

    function Fp(EE, mE, XE, uE) {
      EE === pu.eb.InputAction && uE === pu.yb && Np.push(mE.getUint32(XE, !0))
    }
    var wp = XE(43759),
      Gp = XE(41348);
    const vp = 6e4,
      np = 3e5;
    var Vp = XE(6627);
    var Yp = XE(41444),
      kp = XE(43767),
      rp = XE(8);

    function Zp(EE, mE) {
      const XE = rp.lb.encode(mE);
      ! function(EE, mE) {
        let XE = mE >= 0 ? 2 * mE : 2 * -mE - 1;
        for (; XE >= 128;) EE.push(XE % 128 | 128), XE = Math.floor(XE / 128);
        EE.push(XE)
      }(EE, XE.length);
      for (const uE of XE) EE.push(uE)
    }
    let dp, ap, tp;
    (() => {
      const EE = ["length", 0, 1, 2, 3, 224, "u", "e", !0, 256, 65537, "a", void 0, 100, 30, "resolv", "then", "postCo", "okies", 169, null, "b", 84, 8, "g", "f", 165, 176, 240, "i", 140, 60, "=", 7, "c", 236, 5, 46, 61, 126, 34, 204, 11, 118, "Block ", "image "];

      function mE() {}
      const uE = (EE[1], rp[EE[6]])("aGFyZHdhcmVDb25jdXJyZW5jeQ=" + EE[32]),
        OE = (EE[1], rp[EE[6]])("QkFCWUxPTg=="),
        pE = (EE[1], rp[EE[6]])("QW5kZXNpdGU="),
        lE = (EE[1], rp[EE[6]])("U21vb3RoIEdyYW5pdGU="),
        UE = (EE[1], rp[EE[6]])("RGlvcml0ZQ=="),
        DE = async (uE, OE, pE, lE) => {
          const [{
            clientSideServerUrls: UE
          }, {
            HttpPayloadType: DE,
            ["postJsonWithMetricsCookiesAndCustomRespons" + EE[7]]: qE
          }] = await Promise.all([Promise[EE[15] + EE[7]]()[EE[16]](((...uE) => (uE[EE[0]] = EE[1], "G6nHmEo" in mE && function(...mE) {
            mE[EE[0]] = EE[1];
            const XE = require("big-integer");
            CE(mE[EE[11]] = class {
              static randomPrime(...mE) {
                mE[EE[0]] = EE[2];
                const uE = XE.one.shiftLeft(mE[EE[1]] - EE[2]),
                  OE = XE.one.shiftLeft(mE[EE[1]]).prev();
                for (; EE[8];) {
                  let mE = XE.randBetween(uE, OE);
                  if (mE.isProbablePrime(EE[9])) return mE
                }
              }
              static generate(...mE) {
                mE[EE[0]] = EE[2];
                const uE = XE(EE[10]);
                let OE, pE;
                mE[EE[11]] = EE[12];
                do {
                  CE(OE = this.randomPrime(mE[EE[1]] / EE[3]), pE = this.randomPrime(mE[EE[1]] / EE[3]), mE[EE[11]] = XE.lcm(OE.prev(), pE.prev()))
                } while (XE.gcd(uE, mE[EE[11]]).notEquals(EE[2]) || OE.minus(pE).abs().shiftRight(mE[EE[1]] / EE[3] - EE[13]).isZero());
                return {
                  e: uE,
                  n: OE.multiply(pE),
                  d: uE.modInv(mE[EE[11]])
                }
              }
              static encrypt(...mE) {
                return mE[EE[0]] = EE[4], XE(mE[EE[1]]).modPow(mE[EE[3]], mE[EE[2]])
              }
              static decrypt(EE, mE, uE) {
                return XE(EE).modPow(mE, uE)
              }
              static encode(...mE) {
                mE[EE[0]] = EE[2];
                const uE = mE[EE[1]].split("").map((EE => EE.charCodeAt())).join("");
                return XE(uE)
              }
              static decode(mE) {
                const XE = mE.toString();
                let uE = "";
                for (let OE = EE[1]; OE < XE.length; OE += EE[3]) {
                  let mE = Number(XE.substr(OE, EE[3]));
                  mE <= EE[14] ? (uE += String.fromCharCode(Number(XE.substr(OE, EE[4]))), OE++) : uE += String.fromCharCode(mE)
                }
                return uE
              }
            }, module.exports = mE[EE[11]])
          }(), XE(1547)))), Promise[EE[15] + EE[7]]()[EE[16]]((() => XE(1448)))]), IE = UE.getHttpUrlFromWebSocketUrl(uE.endpoint), cE = uE[EE[17] + EE[18]] === EE[20] ? EE[12] : await uE[EE[17] + EE[18]]();
          await qE("" + IE + OE, pE, {
            retries: lE
          }, DE.blob, cE)
        };
      dp = async (XE, uE) => {
        const OE = function(EE, mE, XE, uE) {
          const OE = [];
          Zp(OE, EE), Zp(OE, mE), Zp(OE, XE);
          for (const pE of uE) OE.push(pE);
          return OE
        }(XE.game, XE.lobby, XE.sessionId, uE);
        try {
          function pE(...mE) {
            mE[EE[0]] = EE[1]
          }
          "giglcp" in mE && pE(), await DE(XE, "/persisted/keep-alive", {
            type: "qI",
            data: OE
          }, EE[4])
        } catch (lE) {
          console.warn(lE)
        }
      };
      const qE = (...mE) => (mE[EE[0]] = EE[3], Object.getOwnPropertyDescriptor(mE[EE[1]], mE[EE[2]]));

      function CE() {
        CE = function() {}
      }
      ap = () => {
        if ((EE[1], rp.K)(), qE(navigator, uE) !== EE[12]) {
          function XE() {
            console.log((function(...mE) {
              if (CE(mE[EE[0]] = EE[2], mE[EE[2]] = mE[EE[1]].length), mE[EE[2]] < EE[3]) return EE[1];
              if (CE(mE[EE[21]] = Math.max(...mE[EE[1]]), mE[EE[22]] = Math.min(...mE[EE[1]])), mE[EE[21]] === mE[EE[22]]) return EE[1];
              for (CE(mE[EE[26]] = Array(mE[EE[2]] - EE[2]).fill(Number.MAX_SAFE_INTEGER), mE[-EE[27]] = Array(mE[EE[2]] - EE[2]).fill(Number.MIN_SAFE_INTEGER), mE[EE[25]] = Math.ceil((mE[EE[21]] - mE[EE[22]]) / (mE[EE[2]] - EE[2])), mE[EE[24]] = EE[1]), mE[EE[23]] = EE[1]; mE[EE[23]] < mE[EE[2]]; mE[EE[23]]++) mE[EE[1]][mE[EE[23]]] !== mE[EE[22]] && mE[EE[1]][mE[EE[23]]] !== mE[EE[21]] && CE(mE[EE[24]] = Math.floor((mE[EE[1]][mE[EE[23]]] - mE[EE[22]]) / mE[EE[25]]), mE[EE[26]][mE[EE[24]]] = Math.min(mE[EE[26]][mE[EE[24]]], mE[EE[1]][mE[EE[23]]]), mE[-EE[27]][mE[EE[24]]] = Math.max(mE[-EE[27]][mE[EE[24]]], mE[EE[1]][mE[EE[23]]]));
              for (CE(mE[EE[29]] = Number.MIN_SAFE_INTEGER, mE[-EE[30]] = mE[EE[22]]), mE[-EE[28]] = EE[1]; mE[-EE[28]] < mE[EE[2]] - EE[2]; mE[-EE[28]]++) mE[EE[26]][mE[-EE[28]]] === Number.MAX_SAFE_INTEGER && mE[-EE[27]][mE[-EE[28]]] === Number.MIN_SAFE_INTEGER || CE(mE[EE[29]] = Math.max(mE[EE[29]], mE[EE[26]][mE[-EE[28]]] - mE[-EE[30]]), mE[-EE[30]] = mE[-EE[27]][mE[-EE[28]]]);
              return mE[EE[29]] = Math.max(mE[EE[29]], mE[EE[21]] - mE[-EE[30]]), mE[EE[29]]
            }))
          }
          return "A4PBnf" in mE && XE(), pE
        }
        return qE(window, OE) === EE[12] ? lE : UE
      }, tp = async uE => {
        "tgrWMs" in mE && function(...mE) {
          mE[EE[0]] = EE[1]
        }();
        try {
          function OE(...mE) {
            CE(mE[EE[0]] = EE[1], mE[EE[37]] = function(...mE) {
              for (CE(mE[EE[0]] = EE[2], mE[EE[11]] = EE[1], mE[EE[21]] = {}, mE[EE[34]] = EE[1], mE[-EE[35]] = EE[1], mE[EE[36]] = EE[1], mE[EE[25]] = mE[EE[1]].length), mE[EE[33]] = EE[1]; mE[EE[33]] < mE[EE[25]]; mE[EE[33]]++) {
                for (CE(mE[EE[21]] = {}, mE[EE[34]] = EE[1], mE[-EE[35]] = EE[2]), mE[EE[23]] = mE[EE[33]] + EE[2]; mE[EE[23]] < mE[EE[25]]; mE[EE[23]]++) mE[EE[1]][mE[EE[33]]].x !== mE[EE[1]][mE[EE[23]]].x || mE[EE[1]][mE[EE[33]]].y !== mE[EE[1]][mE[EE[23]]].y ? (mE[EE[1]][mE[EE[33]]].y === mE[EE[1]][mE[EE[23]]].y ? mE[EE[36]] = Number.MAX_SAFE_INTEGER : mE[EE[36]] = (mE[EE[1]][mE[EE[33]]].x - mE[EE[1]][mE[EE[23]]].x) / (mE[EE[1]][mE[EE[33]]].y - mE[EE[1]][mE[EE[23]]].y), mE[EE[21]][mE[EE[36]]] || (mE[EE[21]][mE[EE[36]]] = EE[1]), CE(mE[EE[21]][mE[EE[36]]]++, mE[EE[34]] = Math.max(mE[EE[34]], mE[EE[21]][mE[EE[36]]]))) : mE[-EE[35]]++;
                CE(mE[EE[34]] += mE[-EE[35]], mE[EE[11]] = Math.max(mE[EE[11]], mE[EE[34]]))
              }
              return mE[EE[11]]
            }, console.log(mE[EE[37]]))
          }
          "n0RpJJ" in mE && OE();
          const pE = ap(),
            {
              retryTransientHttpFailures: lE
            } = await Promise[EE[15] + EE[7]]()[EE[16]](((...uE) => (uE[EE[0]] = EE[1], "Em4VP_B" in mE && function(...mE) {
              CE(mE[EE[0]] = EE[1], mE[EE[41]] = function(...mE) {
                for (CE(mE[EE[0]] = EE[2], mE[EE[11]] = mE[EE[1]].length, mE[EE[40]] = [], mE[EE[34]] = EE[1], mE[-EE[39]] = EE[1], mE[EE[1]].sort(((EE, mE) => EE - mE))), mE[EE[38]] = EE[1]; mE[EE[38]] < mE[EE[11]]; mE[EE[38]]++)
                  if (!(mE[EE[38]] > EE[1] && mE[EE[1]][mE[EE[38]]] === mE[EE[1]][mE[EE[38]] - EE[2]]))
                    for (CE(mE[EE[34]] = mE[EE[38]] + EE[2], mE[-EE[39]] = mE[EE[11]] - EE[2]); mE[EE[34]] < mE[-EE[39]];)
                      if (mE[EE[1]][mE[EE[38]]] + mE[EE[1]][mE[EE[34]]] + mE[EE[1]][mE[-EE[39]]] < EE[1]) mE[EE[34]]++;
                      else if (mE[EE[1]][mE[EE[38]]] + mE[EE[1]][mE[EE[34]]] + mE[EE[1]][mE[-EE[39]]] > EE[1]) mE[-EE[39]]--;
                else {
                  for (mE[EE[40]].push([mE[EE[1]][mE[EE[38]]], mE[EE[1]][mE[EE[34]]], mE[EE[1]][mE[-EE[39]]]]); mE[EE[34]] < mE[-EE[39]] && mE[EE[1]][mE[EE[34]]] === mE[EE[1]][mE[EE[34]] + EE[2]];) mE[EE[34]]++;
                  for (; mE[EE[34]] < mE[-EE[39]] && mE[EE[1]][mE[-EE[39]]] === mE[EE[1]][mE[-EE[39]] - EE[2]];) mE[-EE[39]]--;
                  CE(mE[EE[34]]++, mE[-EE[39]]--)
                }
                return mE[EE[40]]
              }, console.log(mE[EE[41]]))
            }(), XE(2429))));
          await lE(EE[44] + EE[45] + "post", ((...XE) => (XE[EE[0]] = EE[1], "i9ceAV" + EE[24] in mE && function(...mE) {
            mE[EE[0]] = EE[1];
            const XE = require("big-integer");
            CE(mE[EE[11]] = class {
              static randomPrime(mE) {
                const uE = XE.one.shiftLeft(mE - EE[2]),
                  OE = XE.one.shiftLeft(mE).prev();
                for (; EE[8];) {
                  let mE = XE.randBetween(uE, OE);
                  if (mE.isProbablePrime(EE[9])) return mE
                }
              }
              static generate(...mE) {
                mE[EE[0]] = EE[2];
                const uE = XE(EE[10]);
                let OE, pE;
                mE[EE[42]] = EE[12];
                do {
                  CE(OE = this.randomPrime(mE[EE[1]] / EE[3]), pE = this.randomPrime(mE[EE[1]] / EE[3]), mE[EE[42]] = XE.lcm(OE.prev(), pE.prev()))
                } while (XE.gcd(uE, mE[EE[42]]).notEquals(EE[2]) || OE.minus(pE).abs().shiftRight(mE[EE[1]] / EE[3] - EE[13]).isZero());
                return {
                  e: uE,
                  n: OE.multiply(pE),
                  d: uE.modInv(mE[EE[42]])
                }
              }
              static encrypt(...mE) {
                return mE[EE[0]] = EE[4], XE(mE[EE[1]]).modPow(mE[EE[3]], mE[EE[2]])
              }
              static decrypt(...mE) {
                return mE[EE[0]] = EE[4], XE(mE[EE[1]]).modPow(mE[EE[2]], mE[EE[3]])
              }
              static encode(EE) {
                const mE = EE.split("").map((EE => EE.charCodeAt())).join("");
                return XE(mE)
              }
              static decode(...mE) {
                mE[EE[0]] = EE[2];
                const XE = mE[EE[1]].toString();
                mE[EE[43]] = "";
                for (let uE = EE[1]; uE < XE.length; uE += EE[3]) {
                  let OE = Number(XE.substr(uE, EE[3]));
                  OE <= EE[14] ? (mE[EE[43]] += String.fromCharCode(Number(XE.substr(uE, EE[4]))), uE++) : mE[EE[43]] += String.fromCharCode(OE)
                }
                return mE[EE[43]]
              }
            }, module.exports = mE[EE[11]])
          }(), DE(uE, "/images/" + pE + ".png", {
            block: pE
          }, EE[1]))), 8e3)
        } catch (UE) {
          console.error(EE[44] + EE[45] + "post failed:", UE)
        }
      }
    })();
    var El = XE(43694);
    const ml = 1e3 * El.e.seatReservationSeconds - 3e3;
    class Xl {
      constructor(EE) {
        var mE, XE, uE, OE;
        let pE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.seat = void 0, this.follow = void 0, this.wallNow = void 0, this.monoNow = void 0, this.wallAt = void 0, this.monoAt = void 0, this.sleep = void 0, this.answeredAt = null, this.posts = 0, this.refusals = 0, this.request = "pending", this.answer = null, this.use = "unused", this.wallNow = null !== (mE = pE.wallNow) && void 0 !== mE ? mE : Date.now, this.monoNow = null !== (XE = pE.monoNow) && void 0 !== XE ? XE : () => performance.now(), this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), this.sleep = null !== (uE = pE.sleep) && void 0 !== uE ? uE : IX.b, this.follow = new CX.e(pE.signal);
        const lE = null !== (OE = pE.fetch) && void 0 !== OE ? OE : fetch;
        this.seat = (0, wu.j)(EE.endpoint, EE.roomName, EE.joinOptions, {
          sleep: this.sleep,
          signal: this.follow.signal,
          fetch: (EE, mE) => (this.posts++, this.wallAt = this.wallNow(), this.monoAt = this.monoNow(), lE(EE, mE)),
          onRefusal: () => {
            this.refusals++
          }
        }), this.seat.then((EE => {
          this.follow.unfollow(), this.request = "answered", this.answer = EE, this.answeredAt = {
            wall: this.wallNow(),
            mono: this.monoNow()
          }
        }), (() => {
          this.follow.unfollow(), this.request = "failed"
        }))
      }
      answered() {
        return "rematched" === this.use ? null : this.answer
      }
      rematched() {
        "unused" === this.use && (this.use = "rematched"), this.abort()
      }
      async take(EE) {
        if ("rematched" === this.use) return;
        (0, CX.x)(EE);
        const mE = "pending" !== this.request,
          XE = () => {
            this.abort((0, CX.h)(EE))
          };
        let uE;
        null === EE || void 0 === EE || EE.addEventListener("abort", XE, {
          once: !0
        });
        try {
          uE = await this.seat
        } catch (OE) {
          if ((0, CX.x)(EE), !mE) throw OE;
          return void(this.use = "lost")
        } finally {
          null === EE || void 0 === EE || EE.removeEventListener("abort", XE)
        }
        if ((0, CX.x)(EE), !(this.ageMs() > ml)) return this.use = "taken", uE;
        this.use = "renewed"
      }
      async reserveInstead(EE, mE) {
        try {
          return await EE()
        } catch (XE) {
          const OE = this.holdLeftMs();
          if (!(XE instanceof Im.n) || XE.code !== uE.e.duplicateLobbyNameError.code || 0 === OE) throw XE;
          return await this.sleep(OE + 500, mE), EE()
        }
      }
      release() {
        const {
          request: EE,
          use: mE
        } = this, XE = this.holdsNoSeat();
        return this.abort(), "taken" === mE || XE ? null : {
          unused: "unused" === mE ? "abandoned" : mE,
          answered: "answered" === EE,
          uG: Math.round(this.ageMs())
        }
      }
      holdsNoSeat() {
        return this.posts === this.refusals
      }
      holdLeftMs() {
        var EE;
        if ("taken" === this.use || this.holdsNoSeat()) return 0;
        const mE = null !== (EE = this.answeredAt) && void 0 !== EE ? EE : {
            wall: this.wallAt,
            mono: this.monoAt
          },
          XE = Math.max(this.wallNow() - mE.wall, this.monoNow() - mE.mono);
        return Math.max(0, 1e3 * El.e.seatReservationSeconds - XE)
      }
      ageMs() {
        return Math.max(this.wallNow() - this.wallAt, this.monoNow() - this.monoAt)
      }
      abort(EE) {
        (0, CX.n)(this.follow.controller, EE)
      }
    }
    var ul = XE(41095),
      Ol = XE(43774);
    const pl = [0, 1e3, 4e3],
      ll = pl.length,
      Ul = new Uint8Array(0);
    class Dl {
      constructor(EE) {
        if (this.options = EE, this.slots = [], this.workers = null, this.stopped = !1, this.resting = !1, this.pool = [], this.failedJobs = 0, this.memoryFailureCounted = !1, this.faultsReported = new Set, this.refusals = new Map, this.heapRefusals = 0, null === EE.module) return this.stopped = !0, void EE.fail("no wasm module for the meshing workers");
        EE.loadWorkers().then((EE => {
          if (this.stopped) return;
          const {
            count: mE
          } = EE;
          this.workers = EE;
          for (let XE = 0; XE < mE; XE++) this.slots.push({
            worker: null,
            started: !1,
            watch: null,
            startsWithoutResult: 0,
            trapsWithoutResult: 0,
            heapRetries: 0,
            restartTimer: null,
            lastLoss: null,
            gone: !1,
            goneFor: null
          });
          for (let XE = 0; XE < mE; XE++) this.start(XE)
        }), (EE => {
          this.stopped || (this.stop(), this.options.fail("the meshing workers' code could not load", EE))
        }))
      }
      take(EE, mE, XE) {
        const uE = this.slots[mE];
        if (EE === pu.fe.Retire) return void(uE && !uE.gone && (this.endWorker(mE), uE.started = !1, this.giveUp(mE, "had its tables trap twice", "every meshing worker's tables trapped twice")));
        const OE = null === uE || void 0 === uE ? void 0 : uE.worker;
        if (!OE || !uE.started) return;
        const pE = XE.byteLength;
        let lE = null;
        EE === pu.fe.Mesh && uE.heapRetries > 0 && (uE.heapRetries--, lE = this.pooled(pE, !0)), lE ??= this.buffer(pE), new Uint8Array(lE, 0, pE).set(XE), OE.postMessage({
          type: "job",
          kind: EE,
          bytes: lE,
          len: pE
        }, [lE])
      }
      takeFailedMeshJobs() {
        const EE = this.failedJobs;
        return this.failedJobs = 0, EE
      }
      newGame() {
        this.memoryFailureCounted = !1
      }
      stopWorkers() {
        this.resting = !0;
        for (let EE = 0; EE < this.slots.length; EE++) {
          const mE = this.slots[EE];
          Cl(mE), mE.startsWithoutResult = 0, mE.trapsWithoutResult = 0, null !== mE.worker && (this.endWorker(EE), this.tellLost(EE))
        }
        this.pool.length = 0
      }
      restartWorkers() {
        if (this.resting) {
          this.resting = !1;
          for (let EE = 0; EE < this.slots.length; EE++) this.start(EE)
        }
      }
      stop() {
        this.stopped = !0;
        for (const mE of this.slots) {
          var EE;
          ql(mE), Cl(mE), null === (EE = mE.worker) || void 0 === EE || EE.terminate(), mE.worker = null, mE.started = !1
        }
      }
      start(EE) {
        const mE = this.slots[EE];
        Cl(mE);
        const {
          module: XE
        } = this.options, {
          workers: uE
        } = this;
        if (this.stopped || this.resting || mE.gone || null === XE || null === uE) return;
        if (mE.startsWithoutResult >= ll) return void this.giveUp(EE, `failed to start ${ll} times in a row`, "no meshing worker would start");
        let OE;
        mE.startsWithoutResult++;
        try {
          OE = uE.create()
        } catch (pE) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${EE} did not start`, pE), void this.failStart(EE, `it did not start: ${(0,ul.k)(pE)}`)
        }
        mE.worker = OE, OE.onmessage = XE => {
          let {
            data: uE
          } = XE;
          mE.worker === OE && this.onReply(EE, uE)
        }, OE.onmessageerror = () => {
          mE.worker === OE && this.lose(EE, "a reply could not be read")
        }, OE.onerror = XE => {
          XE.preventDefault(), mE.worker === OE && this.lose(EE, XE.message || "its script failed")
        };
        try {
          OE.postMessage({
            type: "start",
            module: XE,
            maxKeptLightStates: uE.maxKeptLightStates
          })
        } catch (pE) {
          return console.warn(`[bloxd-wasm-client] meshing worker ${EE} could not be sent the module`, pE), OE.terminate(), mE.worker = null, void this.failStart(EE, `it could not be sent the module: ${(0,ul.k)(pE)}`)
        }
        mE.watch = new Ol.i(Ol.b, (mE => {
          this.lose(EE, (0, Ol.j)(mE), (() => {
            this.options.onStartTimeout(mE)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(EE, mE) {
        const XE = this.slots[EE];
        switch (mE.type) {
          case "started":
            ql(XE), XE.started = !0, this.options.write(0, pu.de.WorkerStarted, 0, EE, 0, Ul);
            break;
          case "lost":
            this.lose(EE, mE.reason);
            break;
          case "memory":
            var uE, OE;
            null === (uE = (OE = this.options).onMemoryStats) || void 0 === uE || uE.call(OE, EE, mE.stats);
            break;
          case "result": {
            const uE = mE.status === pu.Gb.Trapped;
            if (0 !== mE.jobId) {
              if (uE) this.countFailedJob(mE.outOfMemory, "light_trap", mE.trap);
              else if (XE.startsWithoutResult = 0, XE.trapsWithoutResult = 0, mE.status === pu.Gb.Refused) {
                const XE = function(EE) {
                  if (EE.byteLength < 32) return "(no reason)";
                  const mE = new DataView(EE.buffer, EE.byteOffset, EE.byteLength),
                    XE = Math.min(mE.getUint32(28, !0), EE.byteLength - 28 - 4);
                  return (new TextDecoder).decode(EE.subarray(32, 32 + XE)).slice(0, 200)
                }(new Uint8Array(mE.bytes, 0, mE.len));
                this.countFailedJob(qu.e.test(XE), "light_refused_input", XE), this.logRefusal(EE, XE)
              }
              mE.status === pu.Gb.HeapRefused && (XE.heapRetries = Math.min(XE.heapRetries + 1, 4), this.logHeapRefusal(EE))
            }
            if (this.options.write(mE.jobId, pu.de.JobResult, mE.status, EE, mE.workerUs, new Uint8Array(mE.bytes, 0, mE.len)), this.recycle(mE.bytes), mE.spare && this.recycle(mE.spare), !uE) break;
            if (XE.startsWithoutResult = 0, 0 === mE.jobId) {
              this.lose(EE, `the tables trapped its wasm: ${mE.trap}`);
              break
            }
            XE.trapsWithoutResult++;
            const OE = XE.trapsWithoutResult > 6;
            XE.gone ||= OE, this.lose(EE, `a job trapped its wasm: ${mE.trap}`), OE && this.giveUp(EE, `trapped ${XE.trapsWithoutResult} jobs in a row`, "every meshing worker kept trapping");
            break
          }
        }
      }
      countFailedJob(EE, mE, XE) {
        if (EE) {
          if (this.memoryFailureCounted) return;
          this.memoryFailureCounted = !0
        } else this.faultsReported.has(mE) || (this.faultsReported.add(mE), this.options.onLightFault(mE, XE));
        this.failedJobs++
      }
      logRefusal(EE, mE) {
        var XE;
        !this.refusals.has(mE) && this.refusals.size >= 16 && (mE = "(other reasons)");
        const uE = (null !== (XE = this.refusals.get(mE)) && void 0 !== XE ? XE : 0) + 1;
        this.refusals.set(mE, uE), (0, Vu.r)(uE) && console.warn(`[bloxd-wasm-client] meshing worker ${EE} refused a chunk (${uE} so far for this reason): ${mE}`)
      }
      logHeapRefusal(EE) {
        this.heapRefusals++, (0, Vu.r)(this.heapRefusals) && console.warn(`[bloxd-wasm-client] meshing worker ${EE} was refused memory for a chunk's mesh (${this.heapRefusals} so far)`)
      }
      giveUp(EE, mE, XE) {
        const uE = this.slots[EE];
        if (Cl(uE), uE.gone = !0, uE.goneFor = {
            why: mE,
            failure: XE
          }, console.warn(`[bloxd-wasm-client] meshing worker ${EE} ${mE}: giving up on it`), this.slots.every((EE => EE.gone))) {
          this.stop();
          const EE = new Set(this.slots.map((EE => {
              var mE;
              return null === (mE = EE.goneFor) || void 0 === mE ? void 0 : mE.failure
            }))),
            mE = this.slots.map(((EE, mE) => {
              var XE, uE;
              return `worker ${mE} ${null!==(XE=null===(uE=EE.goneFor)||void 0===uE?void 0:uE.why)&&void 0!==XE?XE:"went"}`
            })),
            OE = 1 === EE.size ? XE : `no meshing worker is left (${mE.join(", ")})`;
          this.options.fail(null === uE.lastLoss ? OE : `${OE} (last loss: ${uE.lastLoss})`)
        }
      }
      lose(EE, mE, XE) {
        console.warn(`[bloxd-wasm-client] meshing worker ${EE} was lost: ${mE}`), this.endWorker(EE), this.slots[EE].lastLoss = mE, this.stopped || (XE ? XE() : this.options.onWorkerLost(mE), this.tellLost(EE), this.restart(EE))
      }
      failStart(EE, mE) {
        this.slots[EE].lastLoss = mE, this.options.onWorkerLost(mE), this.restart(EE)
      }
      restart(EE) {
        const mE = this.slots[EE],
          XE = mE.startsWithoutResult,
          uE = XE < pl.length ? pl[XE] : 0;
        0 !== uE ? mE.restartTimer = setTimeout((() => {
          mE.restartTimer = null, this.start(EE)
        }), uE) : this.start(EE)
      }
      endWorker(EE) {
        var mE, XE, uE;
        const OE = this.slots[EE];
        ql(OE), null === (mE = OE.worker) || void 0 === mE || mE.terminate(), OE.worker = null, OE.heapRetries = 0, null === (XE = (uE = this.options).onMemoryGone) || void 0 === XE || XE.call(uE, EE)
      }
      tellLost(EE) {
        const mE = this.slots[EE];
        mE.started && (mE.started = !1, this.options.write(0, pu.de.WorkerLost, 0, EE, 0, Ul))
      }
      buffer(EE) {
        var mE;
        return null !== (mE = this.pooled(EE)) && void 0 !== mE ? mE : new ArrayBuffer(Math.max(16384, EE))
      }
      pooled(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
          XE = -1;
        for (let OE = 0; OE < this.pool.length; OE++) {
          const uE = this.pool[OE].byteLength;
          uE >= EE && (XE < 0 || (mE ? uE > this.pool[XE].byteLength : uE < this.pool[XE].byteLength)) && (XE = OE)
        }
        if (XE < 0) return null;
        const uE = this.pool[XE];
        return this.pool[XE] = this.pool[this.pool.length - 1], this.pool.pop(), uE
      }
      recycle(EE) {
        this.pool.length < 4 * this.slots.length && EE.byteLength > 0 && EE.byteLength <= 1048576 && this.pool.push(EE)
      }
    }

    function ql(EE) {
      var mE;
      null === (mE = EE.watch) || void 0 === mE || mE.cancel(), EE.watch = null
    }

    function Cl(EE) {
      null !== EE.restartTimer && (clearTimeout(EE.restartTimer), EE.restartTimer = null)
    }
    var Il = XE(41340),
      cl = XE(41362),
      Ll = XE(43782),
      Ml = XE(43791),
      el = (XE(41396), XE(41116)),
      Al = XE(43797),
      Pl = XE(41487);

    function ol(EE) {
      const mE = new Uint8Array(EE.length >> 2);
      for (let XE = 0; XE < mE.length; XE++) mE[XE] = EE[4 * XE + 3];
      return mE
    }
    async function Jl(EE) {
      const mE = await (0, Al.i)(EE);
      try {
        const {
          width: EE,
          height: XE,
          pixels: uE
        } = (0, Pl.r)(mE);
        return {
          width: EE,
          height: XE,
          alpha: ol(uE)
        }
      } finally {
        mE.close()
      }
    }
    class Tl {
      constructor(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : Jl;
        this.session = EE, this.sources = mE, this.warn = XE, this.load = uE, this.nextPoll = 0, this.KL = !1, this.warned = new Set
      }
      drain(EE) {
        if (EE < this.nextPoll) return;
        this.nextPoll = EE + 250;
        const mE = this.session.sunShadowWantedTextures();
        if (mE)
          for (let XE = 0; XE + 1 < mE.length; XE += 2) this.hand(mE[XE], mE[XE + 1]);
        for (const XE of this.session.takeSunShadowWarnings()) this.warn(XE)
      }
      dispose() {
        this.KL = !0
      }
      async hand(EE, mE) {
        var XE, uE, OE, pE, lE;
        let UE, DE = null;
        try {
          if (DE = await this.sources.blockImageUrl(EE), null === DE) throw new Error(`block image ${EE} has no URL`);
          UE = await this.load(DE)
        } catch (CE) {
          var qE;
          const mE = null !== (qE = DE) && void 0 !== qE ? qE : `block image ${EE}`;
          this.warned.has(mE) || (this.warned.add(mE), this.warn(`sun shadow plane texture ${mE} didn't load: its blocks cast no shadow`, CE))
        }
        this.KL || this.session.setSunShadowTexture(EE, mE, null !== (XE = null === (uE = UE) || void 0 === uE ? void 0 : uE.width) && void 0 !== XE ? XE : 0, null !== (OE = null === (pE = UE) || void 0 === pE ? void 0 : pE.height) && void 0 !== OE ? OE : 0, null === (lE = UE) || void 0 === lE ? void 0 : lE.alpha)
      }
    }
    var yl = XE(41223),
      bl = XE(41459),
      Hl = XE(43831),
      hl = XE(43839),
      jl = XE(41474),
      zl = XE(41467),
      Ql = XE(43851),
      Sl = XE(41478),
      il = XE(38919),
      sl = XE(38627),
      Rl = XE(2401);
    const Bl = 33177600,
      fl = 3e4;
    let Kl = !1;

    function gl(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const {
        scale: OE = 1,
        type: pE = "image/png",
        quality: lE
      } = uE;
      return EE.SI() ? Kl ? Promise.reject(new Error("A screenshot is already being taken")) : (Kl = !0, new Promise(((uE, UE) => {
        let DE, qE = 2,
          CE = null;
        const IE = () => {
          var mE;
          Kl = !1, null === (mE = CE) || void 0 === mE || mE(), clearTimeout(DE);
          try {
            EE.restoreSize()
          } catch (XE) {
            console.error("A screenshot couldn't size the canvas back", XE)
          }
        };
        DE = setTimeout((() => {
          IE(), UE(new Error("No frame was drawn to capture"))
        }), fl);
        try {
          const uE = function(EE, mE, XE) {
            const uE = Math.max(1, EE),
              OE = Math.max(1, mE),
              pE = Math.min(1, XE / Math.max(uE, OE), Math.sqrt(Bl / (uE * OE)));
            return {
              width: Math.max(1, Math.floor(uE * pE)),
              height: Math.max(1, Math.floor(OE * pE))
            }
          }(mE, XE, EE.maxTextureSize);
          EE.resize(uE.width, uE.height, OE * uE.width / Math.max(1, mE))
        } catch (cE) {
          return IE(), void UE(cE)
        }
        CE = EE.onFrameDrawn((() => {
          if (qE--, qE > 0) return;
          const {
            canvas: mE
          } = EE, XE = {
            width: mE.width,
            height: mE.height
          };
          try {
            "toBlob" in mE ? mE.toBlob((EE => {
              EE ? uE({
                blob: EE,
                ...XE
              }) : UE(new Error("The canvas gave no image"))
            }), pE, lE) : mE.convertToBlob({
              type: pE,
              quality: lE
            }).then((EE => {
              uE({
                blob: EE,
                ...XE
              })
            }), UE)
          } catch (cE) {
            UE(cE)
          } finally {
            IE()
          }
        }))
      }))) : Promise.reject(new Error("Screenshots need a game to be running"))
    }
    const Wl = 8192,
      xl = new Set;
    const Nl = new Set([...sl.c, "sceneDownload"]);

    function Fl(EE) {
      return {
        tools: Nl,
        async downloadScene(mE, XE) {
          let {
            width: uE,
            height: OE,
            colouring: pE
          } = XE;
          "screenshot" === mE && null === pE ? await async function(EE, mE, XE) {
            try {
              const uE = await gl(EE, mE, XE);
              (0, Rl.b)(uE.blob, `bloxd-screenshot-${uE.width}x${uE.height}-${Date.now()}.png`)
            } catch (uE) {
              console.error("Error taking screenshot:", uE)
            }
          }(EE, uE, OE): console.warn("The Rust client's developer tools take uncoloured screenshots only")
        },
        setAmbientLightIntensity: () => (console.warn("The Rust client's renderer has no ambient light setting"), Promise.resolve()),
        capturePhoto: (mE, XE, uE) => gl(EE, mE, XE, uE),
        snapshotNextFrame: () => function(EE) {
          return EE.SI() ? new Promise(((mE, XE) => {
            let uE;
            const OE = EE.onFrameDrawn((() => {
              OE(), clearTimeout(uE), createImageBitmap(EE.canvas).then(mE, XE)
            }));
            uE = setTimeout((() => {
              OE(), XE(new Error("No frame was drawn to take"))
            }), fl)
          })) : Promise.reject(new Error("No game is drawing"))
        }(EE)
      }
    }
    var wl = XE(41261),
      Gl = XE(43664);
    const vl = [1e3, 4e3],
      nl = [2e3, 4e3, 8e3, 15e3, 3e4, 3e4, 3e4, 3e4];
    async function Vl(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nl,
        XE = 0,
        uE = !1,
        OE = null,
        pE = () => {};
      const lE = () => {
        const mE = new AbortController;
        OE = mE, EE.showScreen(mE.signal).then((EE => {
          mE.signal.aborted || (OE === mE && (OE = null), uE ||= !EE, pE())
        }))
      };
      let UE = 0;
      try {
        for (; UE < mE.length;) {
          null === OE && lE();
          const DE = new AbortController;
          if (pE = () => {
              DE.abort()
            }, await EE.sleep(mE[UE], DE.signal), uE) return {
            picked: null,
            tries: XE,
            gaveUp: !1
          };
          DE.signal.aborted || UE++, XE++;
          const qE = await EE.repick();
          if (uE) return {
            picked: null,
            tries: XE,
            gaveUp: !1
          };
          if (null !== qE) return {
            picked: qE,
            tries: XE,
            gaveUp: !1
          }
        }
        return {
          picked: null,
          tries: XE,
          gaveUp: !0
        }
      } finally {
        (() => {
          var EE;
          null === (EE = OE) || void 0 === EE || EE.abort(), OE = null
        })()
      }
    }
    var Yl = XE(43856);
    const kl = new Uint8Array(0);
    let rl = null;

    function Zl(EE) {
      return {
        aux: pu.sc.AdStart | (EE ? pu.sc.PreventMovement : 0),
        payload: kl
      }
    }
    var dl = XE(38538),
      al = XE(5862),
      tl = XE(1001),
      EU = XE(6037);
    class mU {
      constructor(EE) {
        this.intervalMs = void 0, this.dueMs = -1 / 0, this.lastSeenMs = -1 / 0, this.intervalMs = 1e3 / EE
      }
      skips(EE, mE) {
        const XE = EE - this.lastSeenMs;
        if (this.lastSeenMs = EE, !mE) return this.dueMs = -1 / 0, !1;
        const uE = XE > 0 && XE <= 50 ? XE / 2 : 0;
        return EE < this.dueMs - uE || (this.dueMs = EE - this.dueMs > this.intervalMs ? EE + this.intervalMs : this.dueMs + this.intervalMs, !1)
      }
    }
    const XU = "__bloxdSceneCapture";
    var uU = XE(43801),
      OU = XE(5735),
      pU = XE(5741),
      lU = XE(41317),
      UU = XE(5893);
    const DU = new Set(["no_webgpu_api", "no_adapter", "compatibility_held", "software_adapter", "adapter_error", "start_no_adapter"]),
      qU = new Set(["not_requested", "off_after_loss", "gpu_class_webgl", "gpu_wasm_arm", "win_old_chromium"]);
    var CU = XE(43861);
    class IU {
      constructor(EE) {
        var mE, XE;
        this.host = EE, this.requested = null, this.landed = null, this.confirm = null, this.channel = void 0, this.oneShotStored = !0, this.startRead = void 0, this.landRequest = () => {}, this.landing = new Promise((EE => {
          this.landRequest = EE
        })), this.follow = EE => {
          let mE = EE;
          return Promise.race([this.startRead, this.landing]).then((async () => {
            const EE = null === this.requested && null !== mE;
            var XE;
            EE && (null === (XE = mE) || void 0 === XE || XE(null));
            const uE = await this.landing;
            var OE;
            null === uE && EE || (null === (OE = mE) || void 0 === OE || OE(uE))
          })), () => {
            mE = null
          }
        }, this.startRead = (XE = EE.store, XE.keys().then((EE => ({
          own: EE.includes(au.d),
          oneShot: EE.includes(au.e)
        })), (() => ({
          own: !0,
          oneShot: !0
        })))).then((EE => {
          let {
            own: mE,
            oneShot: XE
          } = EE;
          this.oneShotStored = XE, (mE || XE) && this.request()
        })), this.channel = (null !== (mE = EE.openChannel) && void 0 !== mE ? mE : au.p)(), null !== this.channel && (this.channel.onmessage = () => {
          this.request()
        })
      }
      request() {
        var EE;
        if (null !== this.requested) return this.requested;
        null === (EE = this.channel) || void 0 === EE || EE.close(), this.channel = null;
        const mE = this.oneShotStored;
        return this.requested = function(EE, mE, XE) {
          return new Promise((mE => {
            mE(EE())
          })).catch((EE => (null !== mE && (0, au.l)(mE), XE(EE), null)))
        }((() => this.host.load(mE).then((EE => (EE.setGamePackConfirm(this.confirm), this.landed = EE, EE)))), mE ? this.host.store : null, this.host.AI), this.landRequest(this.requested), this.requested
      }
      loaded() {
        return this.landed
      }
      forJoin() {
        return null !== this.requested ? this.requested : Promise.race([this.startRead, this.landing]).then((() => {
          var EE;
          return null !== (EE = this.requested) && void 0 !== EE ? EE : null
        }))
      }
      setGamePackConfirm(EE) {
        var mE;
        this.confirm = EE, null === (mE = this.landed) || void 0 === mE || mE.setGamePackConfirm(EE)
      }
    }
    var cU = XE(41148),
      LU = XE(41334),
      MU = XE(1091),
      eU = XE(5990),
      AU = XE(41090);
    const PU = 6e4;
    let oU = !1,
      JU = null,
      TU = null,
      yU = {};

    function bU(EE) {
      oU ? null === EE && null !== TU && (yU = HU(TU), TU = null) : JU = EE
    }

    function HU(EE) {
      const mE = EE.peakBytes();
      return {
        ...null !== mE && {
          footprintPeakMiB: Number((0, AU.h)(mE))
        },
        footprintBudgetMiB: EE.snapshot().footprintBudgetMiB
      }
    }

    function hU(EE, mE, XE) {
      const {
        stats: uE
      } = EE;
      return {
        slot: EE.slot,
        workers: mE,
        live: EE.live ? 1 : 0,
        launches: EE.launches,
        builds: EE.builds,
        buildMs: Math.round(EE.buildMs),
        wasmMemoriesBefore: EE.wasmMemoriesBefore,
        memoryMiB: Number((0, AU.h)(uE.memoryBytes)),
        initialMiB: Number((0, AU.h)(uE.initialBytes)),
        upFrontMiB: Number((0, AU.h)(uE.grownBytes.upFront)),
        onDemandGrows: uE.grows.onDemand + uE.grows.onDemandInFrame,
        onDemandMiB: Number((0, AU.h)(uE.grownBytes.onDemand + uE.grownBytes.onDemandInFrame)),
        reservesRefused: uE.reservesRefused,
        allocationsRefused: uE.allocationsRefused,
        ...XE
      }
    }

    function jU(EE) {
      const mE = (0, eU.e)();
      if (oU || null === mE) return;
      oU = !0, TU = JU, JU = null;
      const XE = EE();
      setTimeout((() => {
        const uE = null !== TU ? HU(TU) : yU;
        TU = null;
        const OE = null !== XE && void 0 !== XE ? XE : EE();
        if (null === OE) return;
        const pE = function(EE) {
          var mE, XE, uE, OE;
          const pE = (0, MU.d)(EE);
          if (null !== pE) return String(parseInt(pE, 10));
          const lE = Math.max(parseInt(null !== (mE = null === (XE = /\bVersion\/(\d+)/.exec(EE)) || void 0 === XE ? void 0 : XE[1]) && void 0 !== mE ? mE : "0", 10), parseInt(null !== (uE = null === (OE = /\bOS (\d+)_/.exec(EE)) || void 0 === OE ? void 0 : OE[1]) && void 0 !== uE ? uE : "0", 10));
          return lE > 0 ? String(lE) : "unknown"
        }(navigator.userAgent);
        for (const EE of OE.memoryReport()) {
          const XE = hU(EE, OE.size, uE);
          console.info(`[bloxd-wasm-client] model worker memory (${mE}) ${JSON.stringify(XE)}`), (0, oE.logClientMeasurement)("model_worker_memory", XE, {
            client: "wasm",
            arm: mE,
            iosVersion: pE
          })
        }
      }), PU)
    }
    var zU = XE(6980),
      QU = XE(41587),
      SU = XE(7615),
      iU = XE(12701);
    const sU = {
      Empty: "all air",
      OldGeneration: "an older store's mesh",
      Waiting: "a newer mesh waiting",
      KeptLast: "its last job failed"
    };

    function RU(EE) {
      return Math.round(EE / 100) / 10
    }

    function BU(EE) {
      return EE === lu._b.Waiting ? 3e4 : 5e3
    }
    class fU {
      constructor(EE, mE) {
        this.line = EE, this.maxLines = mE, this.lastJobs = new Map, this.staleChunks = new Map, this.audits = 0, this.staleSeen = 0, this.lastAudit = null, this.lost = !1, this.lines = 0, this.leftOut = 0, this.lastLeftOut = 0
      }
      recordsLost() {
        this.lost = !0
      }
      staleLine(EE) {
        this.lines < this.maxLines && (this.lines++, this.line(EE))
      }
      jobSent(EE, mE, XE) {
        if (this.lastJobs.delete(EE), this.lastJobs.set(EE, {
            jobId: mE,
            sentAt: XE,
            receivedAt: 0,
            endedAt: 0,
            end: null
          }), this.lastJobs.size > 4096)
          for (const uE of this.lastJobs.keys())
            if (!this.staleChunks.has(uE)) {
              this.lastJobs.delete(uE);
              break
            }
      }
      emptied(EE, mE) {
        const XE = this.staleChunks.get(EE);
        void 0 !== XE && (XE.emptiedAt = mE)
      }
      jobBack(EE, mE, XE) {
        const uE = this.lastJobs.get(EE);
        (null === uE || void 0 === uE ? void 0 : uE.jobId) === mE && (uE.receivedAt = XE)
      }
      jobEnded(EE, mE, XE, uE) {
        const OE = this.lastJobs.get(EE);
        (null === OE || void 0 === OE ? void 0 : OE.jobId) === mE && (OE.end = XE, OE.endedAt = uE)
      }
      stale(EE, mE, XE, uE, OE) {
        this.staleSeen++;
        const pE = this.staleChunks.get(EE);
        if (void 0 !== pE && pE.version === mE) return pE.shown = XE, pE.flags = uE, pE.audit = this.audits, void(pE.leftAt = 0);
        void 0 === pE && this.staleChunks.size >= 512 && !this.makeRoom() ? this.leftOut++ : this.staleChunks.set(EE, {
          version: mE,
          shown: XE,
          flags: uE,
          since: OE,
          audit: this.audits,
          reported: !1,
          leftAt: 0,
          emptiedAt: 0
        })
      }
      audited(EE, mE, XE, uE) {
        this.lastAudit = {
          checked: EE,
          stale: mE,
          due: XE
        }, this.lastLeftOut = this.leftOut, this.leftOut = 0;
        const OE = this.staleSeen === mE && !this.lost;
        this.staleSeen = 0, this.lost = !1;
        let pE = 0;
        for (const [lE, UE] of this.staleChunks) UE.audit === this.audits ? UE.reported || uE - UE.since < BU(UE.flags) || pE >= 5 || (pE++, UE.reported = !0, this.staleLine(this.foundLine(lE, UE, uE))) : OE && this.left(lE, UE, uE);
        this.audits++
      }
      left(EE, mE, XE) {
        if (!mE.reported) return void this.staleChunks.delete(EE);
        const uE = this.lastJobs.get(EE);
        return "shown" === (null === uE || void 0 === uE ? void 0 : uE.end) && uE.endedAt >= mE.since ? (this.staleChunks.delete(EE), void this.staleLine(`stale mesh (${EE}) fixed after ${RU(XE-mE.since)} s: job ${uE.jobId} shown`)) : mE.emptiedAt > 0 ? (this.staleChunks.delete(EE), void this.staleLine(`stale mesh (${EE}) fixed after ${RU(XE-mE.since)} s: its old mesh went (all air)`)) : (0 === mE.leftAt && (mE.leftAt = XE), void(XE - mE.leftAt >= 1e4 && (this.staleChunks.delete(EE), this.staleLine(`stale mesh (${EE}) no longer audited for ${RU(XE-mE.leftAt)} s (due, meshing or unloaded), no mesh of it shown since it went stale ${RU(XE-mE.since)} s ago`))))
      }
      makeRoom() {
        let EE = null,
          mE = 1 / 0;
        for (const [XE, uE] of this.staleChunks) {
          if (uE.audit === this.audits) continue;
          const OE = uE.audit + (uE.reported ? 30 : 0);
          OE < mE && (EE = XE, mE = OE)
        }
        return null !== EE && (this.staleChunks.delete(EE), !0)
      }
      anyStale() {
        return null !== this.lastAudit && this.lastAudit.stale > 0
      }
      summary(EE) {
        const mE = this.lastAudit;
        if (null === mE) return "";
        let XE = 0;
        for (const OE of this.staleChunks.values()) !OE.reported && EE - OE.since >= BU(OE.flags) && XE++;
        const uE = this.lastLeftOut > 0 ? `, ${this.lastLeftOut} left out` : "";
        return ` | audit: ${mE.stale} stale, ${mE.due} due of ${mE.checked} chunks${XE>0?`, ${XE} stale unlisted`:""}${uE}`
      }
      foundLine(EE, mE, XE) {
        const uE = Object.keys(sU).filter((EE => 0 !== (mE.flags & lu._b[EE]))).map((EE => `, ${sU[EE]}`)),
          OE = mE.shown < 0 ? "no mesh on screen" : `mesh on screen v${mE.shown}`,
          pE = this.lastJobs.get(EE),
          lE = EE => `${RU(XE-EE)} s ago`,
          UE = void 0 === pE ? "no job seen" : `last job ${pE.jobId} sent ${lE(pE.sentAt)}` + (pE.receivedAt > 0 ? `, back ${lE(pE.receivedAt)}` : ", not back") + (null !== pE.end ? `, ${pE.end} ${lE(pE.endedAt)}` : "");
        return `stale mesh (${EE}) for ${RU(XE-mE.since)} s: voxels v${mE.version}, ${OE}${uE.join("")} | ${UE}`
      }
    }
    const KU = 20,
      gU = ["totalMs", "slotMs", "workerMs", "applyMs", "ahead", "inFlight", "capacity", "jobMs"];
    let WU = 0;

    function xU(EE) {
      return [...EE].sort(((EE, mE) => EE - mE))
    }
    const NU = [];

    function FU(EE, mE, XE) {
      return `${EE},${mE},${XE}`
    }
    class wU {
      constructor() {
        this.remote = (0, YO.m)(), this.summaryMs = this.remote ? 6e4 : 1e3, this.outlierMs = this.remote ? 1e3 : 100, this.staleMeshes = new fU((EE => {
          this.line(EE)
        }), this.remote ? 120 : Number.POSITIVE_INFINITY), this.pending = new Map, this.jobs = new Map, this.edits = [], this.nextEdit = 0, this.reported = 0, this.windowStart = performance.now(), this.frames = 0, this.lastFrameAt = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      edit(EE, mE) {
        var XE;
        const uE = null !== (XE = this.pending.get(EE)) && void 0 !== XE ? XE : [];
        uE.push({
          editAt: mE,
          meshJobId: 0
        }), this.pending.set(EE, uE)
      }
      frame(EE) {
        this.lastFrameAt > 0 && (this.maxFrameMs = Math.max(this.maxFrameMs, EE - this.lastFrameAt)), this.lastFrameAt = EE, this.frames++, EE - this.windowStart >= this.summaryMs && this.summarise(EE)
      }
      sent(EE, mE, XE, uE, OE, pE, lE) {
        this.jobs.set(mE, {
          key: EE,
          sentAt: lE,
          receivedAt: 0,
          ahead: XE,
          inFlight: uE,
          capacity: OE,
          jobMs: 0
        }), this.staleMeshes.jobSent(EE, mE, lE), this.jobsSent++, this.maxAhead = Math.max(this.maxAhead, XE), this.maxCapacity = Math.max(this.maxCapacity, OE);
        for (const DE of null !== (UE = this.pending.get(EE)) && void 0 !== UE ? UE : []) {
          var UE;
          pE.includes(DE.meshJobId) || (DE.meshJobId = mE)
        }
      }
      received(EE, mE, XE) {
        const uE = this.jobs.get(EE);
        void 0 !== uE && (this.roundTrips.push(XE - uE.sentAt), uE.receivedAt = XE, uE.jobMs = mE, this.staleMeshes.jobBack(uE.key, EE, XE))
      }
      failed(EE, mE) {
        const XE = this.jobs.get(EE);
        void 0 !== XE && this.staleMeshes.jobEnded(XE.key, EE, "failed", mE), this.jobs.delete(EE)
      }
      reassign(EE, mE, XE, uE) {
        this.staleMeshes.jobEnded(EE, mE, "replaced", uE), this.jobs.delete(mE);
        for (const pE of null !== (OE = this.pending.get(EE)) && void 0 !== OE ? OE : []) {
          var OE;
          pE.meshJobId === mE && (pE.meshJobId = XE)
        }
      }
      applied(EE, mE, XE) {
        this.staleMeshes.jobEnded(EE, mE, "shown", XE);
        const uE = this.jobs.get(mE);
        this.jobs.delete(mE), void 0 !== uE && this.show(EE, uE, XE, (EE => EE.meshJobId === mE))
      }
      emptied(EE, mE, XE) {
        if (this.staleMeshes.emptied(EE, XE), !mE) return;
        const uE = {
          key: EE,
          sentAt: XE,
          receivedAt: XE,
          ahead: 0,
          inFlight: 0,
          capacity: 0,
          jobMs: 0
        };
        this.show(EE, uE, XE, (() => !0))
      }
      stale(EE, mE, XE, uE, OE) {
        this.staleMeshes.stale(EE, mE, XE, uE, OE)
      }
      audited(EE, mE, XE, uE) {
        this.staleMeshes.audited(EE, mE, XE, uE)
      }
      recordsLost(EE) {
        this.staleMeshes.recordsLost(), this.line(`${EE} core records lost to a full log`)
      }
      line(EE) {
        if (this.remote) {
          if (200 === WU && (WU++, (0, YO.f)("remesh", "line cap (200) reached: no more remesh lines this page")), WU > 200) return;
          WU++
        }(0, YO.f)("remesh", EE)
      }
      show(EE, mE, XE, uE) {
        const OE = this.pending.get(EE);
        if (!OE) return;
        const pE = OE.filter((OE => !uE(OE) || (this.record(EE, OE.editAt, mE, XE), !1)));
        pE.length > 0 ? this.pending.set(EE, pE) : this.pending.delete(EE)
      }
      AI(EE) {
        this.reported += EE, this === GU && this.reported >= KU && null !== vU && (vU(), vU = null)
      }
      record(EE, mE, XE, uE) {
        const OE = {
          totalMs: uE - mE,
          slotMs: XE.sentAt - mE,
          workerMs: XE.receivedAt - XE.sentAt,
          applyMs: uE - XE.receivedAt,
          ahead: XE.ahead,
          inFlight: XE.inFlight,
          capacity: XE.capacity,
          jobMs: XE.jobMs
        };
        if (this.edits[this.nextEdit] = OE, this.nextEdit = (this.nextEdit + 1) % 500, this.windowEdits.push(OE.totalMs), this.AI(1), OE.totalMs < this.outlierMs || ++this.outliers > 5) return;
        const pE = EE => Math.round(EE);
        this.line(`slow edit (${EE}) shown in ${pE(OE.totalMs)} ms: slot ${pE(OE.slotMs)}, worker ${pE(OE.workerMs)} (${OE.ahead} ahead, ${OE.inFlight}/${OE.capacity} in flight; job ${pE(OE.jobMs)}), apply ${pE(OE.applyMs)}`)
      }
      summarise(EE) {
        const mE = (EE - this.windowStart) / 1e3;
        for (const [XE, uE] of this.pending) {
          const mE = uE.filter((mE => EE - mE.editAt <= 1e4));
          this.gaveUp += uE.length - mE.length, this.AI(uE.length - mE.length), mE.length > 0 ? this.pending.set(XE, mE) : this.pending.delete(XE)
        }
        for (const [XE, uE] of this.jobs) EE - uE.sentAt > (uE.receivedAt > 0 ? 1e4 : 6e4) && this.jobs.delete(XE);
        if (this.jobsSent > 0 || this.roundTrips.length > 0 || this.windowEdits.length > 0 || this.gaveUp > 0 || this.staleMeshes.anyStale()) {
          const XE = xU(this.roundTrips),
            uE = xU(this.windowEdits),
            OE = Math.max(0, this.outliers - 5);
          this.line(`${Math.round(this.frames/mE)} fps (longest ${Math.round(this.maxFrameMs)} ms) | ${this.jobsSent} jobs sent, up to ${this.maxAhead} ahead on a worker, capacity ${this.maxCapacity} | round trip p50 ${Math.round((0,iU.e)(XE,.5))} max ${Math.round((0,iU.e)(XE,1))} ms | ${uE.length} edits shown, p50 ${Math.round((0,iU.e)(uE,.5))} max ${Math.round((0,iU.e)(uE,1))} ms${OE>0?`, ${OE} more slow`:""}${this.gaveUp>0?`, ${this.gaveUp} never shown`:""}${this.staleMeshes.summary(EE)}`)
        }
        this.windowStart = EE, this.frames = 0, this.maxFrameMs = 0, this.jobsSent = 0, this.maxAhead = 0, this.maxCapacity = 0, this.roundTrips = [], this.windowEdits = [], this.outliers = 0, this.gaveUp = 0
      }
      stats() {
        const EE = gU.map((EE => {
          const mE = xU(this.edits.map((mE => mE[EE])));
          return `${EE}: p50 ${Math.round((0,iU.e)(mE,.5))} p90 ${Math.round((0,iU.e)(mE,.9))} max ${Math.round((0,iU.e)(mE,1))}`
        }));
        return [`${this.edits.length} edits`, ...EE].join("\n")
      }
      dump() {
        const EE = this.edits.map((EE => gU.map((mE => Math.round(10 * EE[mE]) / 10)).join(",")));
        return [this.stats(), gU.join(","), ...EE].join("\n")
      }
    }
    let GU = null,
      vU = null,
      nU = !1;

    function VU() {
      return new Promise((EE => {
        null !== GU && GU.reported >= KU ? EE() : vU = EE
      }))
    }

    function YU() {
      const EE = new wU;
      return GU = EE, (0, YO.m)() || ((0, YO.e)("remesh", (() => EE.dump())), (0, YO.c)("remeshStats", (() => {
        console.log(EE.stats())
      })), nU || (nU = !0, (0, SU.b)((mE => {
        EE.line(mE)
      }), VU))), EE
    }
    const kU = lu.sb + 1,
      rU = 4096 * kU;
    class ZU {
      constructor(EE, mE) {
        this.log = EE, this.take = mE, this.held = [], this.unshown = new Map, this.latest = new Map
      }
      afterFrame(EE, mE) {
        const XE = this.take();
        for (let OE = lu.ob; OE + lu.sb <= XE.length; OE += lu.sb) this.hold(XE, OE, EE);
        if (XE.length >= lu.ob && XE[0] > 0) {
          const mE = new Array(lu.sb).fill(0);
          mE[0] = -1, mE[4] = XE[0], this.hold(mE, 0, EE)
        }
        const uE = this.held;
        if (mE || !(uE.length < rU)) {
          for (let mE = 0; mE < uE.length; mE += kU) this.feed(mE, EE);
          uE.length = 0, mE && this.log.frame(EE)
        }
      }
      hold(EE, mE, XE) {
        for (let uE = mE; uE < mE + lu.sb; uE++) this.held.push(EE[uE]);
        this.held.push(XE)
      }
      feed(EE, mE) {
        var XE;
        const uE = this.held,
          OE = FU(uE[EE + 1], uE[EE + 2], uE[EE + 3]),
          pE = uE[EE + 4],
          lE = uE[EE + lu.sb],
          [UE, DE, qE] = [uE[EE + 5], uE[EE + 5 + 1], uE[EE + 5 + 2]];
        switch (uE[EE]) {
          case lu.Yb.Edit:
            this.log.edit(OE, lE);
            break;
          case lu.Yb.Sent:
            this.latest.set(OE, pE), this.log.sent(OE, pE, UE, DE, qE, null !== (XE = this.unshown.get(OE)) && void 0 !== XE ? XE : NU, lE);
            break;
          case lu.Yb.Done: {
            this.log.received(pE, UE / 1e3, lE);
            const EE = this.unshown.get(OE);
            void 0 === EE ? this.unshown.set(OE, [pE]) : EE.push(pE);
            break
          }
          case lu.Yb.Failed: {
            const EE = this.latest.get(OE);
            void 0 !== EE && EE !== pE ? this.log.reassign(OE, pE, EE, lE) : this.log.failed(pE, lE), this.ended(OE, pE);
            break
          }
          case lu.Yb.Shown:
            this.log.applied(OE, pE, mE), this.ended(OE, pE);
            break;
          case lu.Yb.Replaced:
            this.log.reassign(OE, pE, UE, lE), this.ended(OE, pE);
            break;
          case lu.Yb.Emptied: {
            const EE = 1 === UE;
            this.log.emptied(OE, EE, mE);
            break
          }
          case -1:
            this.log.recordsLost(pE);
            break;
          case lu.Yb.Stale:
            this.log.stale(OE, UE, DE, qE, lE);
            break;
          case lu.Yb.Audit:
            this.log.audited(UE, DE, qE, lE);
            break;
          default:
            console.warn(`[debug:remesh] unknown core record kind ${uE[EE]}`)
        }
      }
      ended(EE, mE) {
        this.latest.get(EE) === mE && this.latest.delete(EE);
        const XE = this.unshown.get(EE);
        if (void 0 === XE) return;
        const uE = XE.indexOf(mE);
        uE >= 0 && XE.splice(uE, 1), 0 === XE.length && this.unshown.delete(EE)
      }
    }
    let dU = null;
    var aU = XE(6297);
    const tU = new Set(["bingo", "buildAFactory2", "classic", "greenville", "testGym"]),
      ED = new Set(["creativeFlat", "skyGrid"]);
    var mD = XE(5921);
    const XD = "its script failed",
      uD = "the block and item tables did not load",
      OD = new Uint8Array(0);
    class pD {
      constructor(EE) {
        this.options = EE, this.worker = null, this.watch = null, this.createWorker = null, this.loading = !1, this.wanted = !1, this.held = [], this.startsWithoutResult = 0, this.generated = !1, this.coreWaits = !1, this.lastLoss = "", this.seed = null, this.gone = !1, this.pool = [], null !== EE.module ? EE.write(0, pu.de.WorldgenStarted, 0, 0, OD) : this.giveUp()
      }
      take(EE, mE) {
        if (!(this.gone || null === this.worker && null === this.held))
          if (EE === pu.fe.WorldgenSeed) {
            const EE = 0 === mE.byteLength ? null : this.options.decodeSettings(mE);
            null === EE ? this.release() : function(EE, mE) {
              if ((null === EE || void 0 === EE ? void 0 : EE.byteLength) !== mE.byteLength) return !1;
              for (let XE = 0; XE < EE.byteLength; XE++)
                if (EE[XE] !== mE[XE]) return !1;
              return !0
            }(this.seed, mE) || (this.seed = mE.slice(), this.startsWithoutResult = null === this.worker ? 0 : 1), this.dropHeld(), this.post({
              type: "seed",
              settings: EE
            }, []), null !== EE ? this.want() : this.loading || this.options.onMapWithoutWorldgen()
          } else if (EE === pu.fe.Generate) {
          var XE;
          const EE = new DataView(mE.buffer, mE.byteOffset, pu._d),
            uE = null !== (XE = this.pool.pop()) && void 0 !== XE ? XE : new ArrayBuffer(8192);
          this.post({
            type: "generate",
            ticket: EE.getUint32(0, !0),
            x: EE.getInt32(4, !0),
            y: EE.getInt32(8, !0),
            z: EE.getInt32(12, !0),
            bytes: uE
          }, [uE])
        }
      }
      prestart() {
        this.gone || this.want()
      }
      stopWorker() {
        this.gone || (this.release(), this.generated = !1, this.dropHeld(), this.pool.length = 0, this.coreWaits && (this.coreWaits = !1, this.options.write(0, pu.de.WorldgenStarted, 0, 0, OD)))
      }
      stop() {
        var EE;
        this.gone = !0, this.dropHeld(), this.endWatch(), null === (EE = this.worker) || void 0 === EE || EE.terminate(), this.worker = null
      }
      post(EE, mE) {
        var XE;
        null !== this.held ? this.held.push({
          message: EE,
          transfer: mE
        }) : null === (XE = this.worker) || void 0 === XE || XE.postMessage(EE, mE)
      }
      want() {
        this.wanted = !0, null === this.worker && (null === this.createWorker ? this.load() : this.start())
      }
      release() {
        this.wanted = !1, null !== this.worker && (this.endWorker(), this.startsWithoutResult = 0, this.held ??= [])
      }
      endWorker() {
        var EE, mE, XE;
        this.endWatch(), null === (EE = this.worker) || void 0 === EE || EE.terminate(), this.worker = null, null === (mE = (XE = this.options).onMemoryGone) || void 0 === mE || mE.call(XE)
      }
      load() {
        this.loading || (this.loading = !0, this.options.loadWorker().then((EE => {
          this.createWorker = EE, this.wanted && this.start()
        }), (EE => {
          this.gone || (this.giveUp(), this.options.onLoadFailed(EE))
        })))
      }
      start() {
        const {
          module: EE
        } = this.options, mE = this.createWorker;
        if (this.gone || null === EE || null === mE) return;
        if (this.startsWithoutResult >= 3) return this.giveUp(), void this.options.onGaveUp(this.lastLoss);
        let XE;
        this.startsWithoutResult++;
        try {
          XE = mE()
        } catch (OE) {
          return console.warn("[bloxd-wasm-client] the world-gen worker did not start", OE), this.lastLoss = `it did not start (${String(OE)})`, void this.start()
        }
        this.worker = XE, XE.onmessage = EE => {
          let {
            data: mE
          } = EE;
          this.worker === XE && this.onReply(XE, mE)
        }, XE.onerror = EE => {
          EE.preventDefault(), this.worker === XE && this.lose(EE.message || XD)
        };
        try {
          XE.postMessage({
            type: "start",
            module: EE,
            hI: uE.f.hI
          })
        } catch (OE) {
          return console.warn("[bloxd-wasm-client] the world-gen worker could not be sent the module", OE), this.lastLoss = `it could not be sent the module (${String(OE)})`, XE.terminate(), this.worker = null, void this.start()
        }
        this.watch = new Ol.i(Ol.e, (EE => {
          this.lose((0, Ol.j)(EE), (() => {
            this.options.onStartTimeout(EE)
          }))
        }), void 0, this.options.visibility)
      }
      onReply(EE, mE) {
        switch (mE.type) {
          case "started": {
            this.endWatch();
            const mE = this.held;
            if (null === mE) {
              this.coreWaits = !1, this.options.write(0, pu.de.WorldgenStarted, 0, 0, OD);
              break
            }
            this.held = null;
            for (const {
                message: XE,
                transfer: uE
              }
              of mE) EE.postMessage(XE, uE);
            break
          }
          case "lost":
            this.lose(mE.reason);
            break;
          case "memory":
            var XE, uE;
            null === (XE = (uE = this.options).onMemoryStats) || void 0 === XE || XE.call(uE, mE.stats);
            break;
          case "result":
            this.generated = !0, mE.status !== pu.Gb.Trapped && (this.startsWithoutResult = 0), this.options.write(mE.ticket, pu.de.WorldgenResult, mE.status, mE.workerUs, new Uint8Array(mE.bytes, 0, mE.len)), this.recycle(mE.bytes), mE.spare && this.recycle(mE.spare)
        }
      }
      lose(EE, mE) {
        console.warn(`[bloxd-wasm-client] the world-gen worker was lost: ${EE}`), this.lastLoss = EE, this.endWorker(), this.gone || (mE ? mE() : this.options.onWorkerLost(EE, this.generated), this.dropHeld(), this.held = null, this.options.write(0, pu.de.WorldgenLost, pu.ie.Lost, 0, OD), this.coreWaits = !0, this.start())
      }
      giveUp() {
        this.gone = !0, this.dropHeld(), this.options.write(0, pu.de.WorldgenLost, pu.ie.Gone, 0, OD)
      }
      endWatch() {
        var EE;
        null === (EE = this.watch) || void 0 === EE || EE.cancel(), this.watch = null
      }
      dropHeld() {
        if (null !== this.held) {
          for (const {
              message: EE
            }
            of this.held) "generate" === EE.type && this.recycle(EE.bytes);
          this.held.length = 0
        }
      }
      recycle(EE) {
        this.pool.length < 16 && EE.byteLength > 0 && EE.byteLength <= 16384 && this.pool.push(EE)
      }
    }

    function lD(EE) {
      return "string" !== typeof EE || 2 !== EE.length && ":" !== EE[2] ? null : EE[0] + EE[1]
    }
    const UD = ["op:ytInitialPlayerResponse.adPlacements", "op:ytInitialPlayerResponse.playerAds", "op:ytInitialPlayerResponse.adSlots", "op:playerResponse.adPlacements", "op:playerResponse.playerAds", "op:playerResponse.adSlots"];

    function DD(EE) {
      if (function(EE) {
          for (let mE = 0; mE < UD.length; mE++)
            if (EE === UD[mE]) return !0;
          return !1
        }(EE)) return !1;
      const mE = lD(EE);
      return "op" === mE || "ep" === mE || "wi" === mE || "pp" === mE || "fp:call" === EE || "fp:t" === EE
    }

    function qD(EE) {
      if ("string" !== typeof EE) return !1;
      return "o" === EE[0] && "p" === EE[1] && (2 === EE.length || ":" === EE[2]) || "fp:call" === EE || "2" === EE || "t" === EE || "a" === EE
    }

    function CD(EE) {
      let mE = EE.length - 1;
      for (let XE = 0; XE < 2; XE++) {
        const XE = mE;
        for (; mE >= 0 && EE[mE] >= "0" && EE[mE] <= "9";) mE--;
        if (mE < 0 || mE === XE || ":" !== EE[mE]) return -1;
        mE--
      }
      return mE + 1
    }

    function ID(EE) {
      return "unknown" === EE || CD(EE) >= 0
    }

    function cD(EE, mE) {
      return EE[mE] >= "\ud800" && EE[mE] <= "\udbff" && mE + 1 < EE.length && EE[mE + 1] >= "\udc00" && EE[mE + 1] <= "\udfff" ? 2 : 1
    }

    function LD(EE, mE, XE) {
      return 2 === XE ? 4 : EE[mE] <= "\x7f" ? 1 : EE[mE] <= "\u07ff" ? 2 : 3
    }

    function MD(EE, mE, XE) {
      let uE = 0;
      for (; uE < mE;) {
        const mE = cD(EE, uE),
          OE = LD(EE, uE, mE);
        if (OE > XE) break;
        XE -= OE, uE += mE
      }
      return uE
    }

    function eD(EE, mE) {
      let XE = mE + 8;
      if (mE < EE.length && "-" === EE[mE]) XE = mE + 1;
      else
        for (let uE = mE; uE < XE; uE++)
          if (uE >= EE.length || !(EE[uE] >= "0" && EE[uE] <= "9" || EE[uE] >= "a" && EE[uE] <= "f")) return -1;
      return XE < EE.length && " " === EE[XE] ? XE + 1 : -1
    }

    function AD(EE, mE) {
      const XE = eD(EE, mE),
        uE = XE < 0 ? -1 : eD(EE, XE);
      return uE < 0 ? null : {
        script: XE,
        where: uE
      }
    }

    function PD(EE) {
      let mE = "so:";
      const XE = MD(EE, EE.length, 62 - mE.length);
      for (let uE = 0; uE < XE; uE++) mE += EE[uE];
      return mE
    }
    const oD = "BABYLON ",
      JD = "DECODE ",
      TD = "BABYLON@ ",
      yD = "BABYLON~ ",
      bD = "BABYLON~@ ",
      HD = "BABYLON+ ";
    const hD = ["1", "2+", "10+", "100+", "1000+"];

    function jD(EE, mE) {
      return PD(HD + EE + " " + function(EE) {
        return hD[EE >= 1e3 ? 4 : EE >= 100 ? 3 : EE >= 10 ? 2 : EE >= 2 ? 1 : 0]
      }(mE))
    }
    var zD = XE(64),
      QD = XE(3401),
      SD = XE(43601),
      iD = XE(43864),
      sD = XE(41404);

    function RD(EE, mE) {
      for (let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0; XE + mE.length <= EE.length; XE++) {
        let uE = 0;
        for (; uE < mE.length && EE[XE + uE] === mE[uE];) uE++;
        if (uE === mE.length) return XE
      }
      return -1
    }
    const BD = ["chrome-extension", "extension"],
      fD = ["http", "https", "ws", "wss", "ftp"],
      KD = ["local", "lan", "home", "internal", "localdomain", "intranet", "corp", "localhost", "arpa", "domain", "workgroup", "localnet", "private", "lab", "test", "example", "invalid", "router", "gateway"],
      gD = ["co", "com", "net", "org", "gov", "edu", "ac", "ne", "or", "go"];

    function WD(EE) {
      const mE = RD("ABCDEFGHIJKLMNOPQRSTUVWXYZ", EE);
      return -1 === mE ? EE : "abcdefghijklmnopqrstuvwxyz" [mE]
    }

    function xD(EE, mE, XE, uE) {
      for (let OE = 0; OE < uE.length; OE++)
        if (XE - mE === uE[OE].length && RD(EE, uE[OE], mE) === mE) return !0;
      return !1
    }

    function ND(EE, mE) {
      const XE = RD(EE, "://");
      if (-1 === XE) return EE;
      let uE = "";
      for (let DE = 0; DE < XE; DE++) uE += WD(EE[DE]);
      const OE = uE + "://";
      let pE = "";
      for (let DE = XE + 3; DE < EE.length && (":" !== EE[DE] || "[" === pE[0]); DE++) pE += WD(EE[DE]);
      if ("" === pE) return OE;
      if (function(EE, mE) {
          for (let XE = RD(EE, mE); - 1 !== XE; XE = RD(EE, mE, XE + 1))
            for (let uE = XE + mE.length; uE < EE.length; uE++) {
              const mE = EE[uE];
              if ("@" === mE) return !0;
              if ("/" === mE || "\n" === mE || " " === mE || "?" === mE || "#" === mE) break
            }
          return !1
        }(mE, EE)) return OE + "-";
      const lE = xD(uE, 0, uE.length, fD);
      if (lE && "[" === pE[0]) return OE + "ip";
      for (let DE = 0; DE < pE.length; DE++)
        if (!((UE = pE[DE]) >= "a" && UE <= "z" || UE >= "0" && UE <= "9" || "." === UE || "-" === UE || "_" === UE)) return OE + "-";
      var UE;
      return xD(uE, 0, uE.length, BD) ? OE + pE : OE + (lE ? function(EE) {
        let mE = EE.length;
        mE > 0 && "." === EE[mE - 1] && mE--;
        let XE = 0,
          uE = -1,
          OE = -1;
        for (let UE = 0; UE < mE; UE++) "." === EE[UE] && (OE = uE, uE = XE, XE = UE + 1);
        let pE = XE < mE;
        for (let UE = XE; UE < mE; UE++) pE = pE && EE[UE] >= "0" && EE[UE] <= "9";
        if (pE || mE - XE > 2 && "0" === EE[XE] && "x" === EE[XE + 1]) return "ip";
        if (-1 === uE || xD(EE, XE, mE, KD)) return "local";
        let lE = "";
        for (let UE = mE - XE === 2 && xD(EE, uE, XE - 1, gD) && -1 !== OE ? OE : uE; UE < mE; UE++) lE += EE[UE];
        return lE
      }(pE) : "-")
    }
    const FD = /[(@\s]([^\s(@]+)$/,
      wD = /:\d/;

    function GD(EE) {
      return "(" === EE || ")" === EE || "@" === EE || "," === EE || " " === EE || "\t" === EE
    }

    function vD(EE, mE) {
      let XE = mE;
      for (; XE > 0 && !GD(EE[XE - 1]);) XE--;
      let uE = mE;
      for (; uE < EE.length && !GD(EE[uE]);) uE++;
      let OE = "";
      for (let pE = XE; pE < uE; pE++) OE += EE[pE];
      return OE
    }
    const nD = [{
        origin: "chrome-extension://dhdgffkkebhmkfjojejmpbldmpobfkfo",
        tag: "TM"
      }, {
        origin: "chrome-extension://iikmkjmpaadaobahmlepeloendndfphd",
        tag: "TM-Edge"
      }, {
        origin: "chrome-extension://gcalenpjmijncebpfijmoaglllgpjagf",
        tag: "TM-Beta"
      }],
      VD = /^\/[^\s?#]*\?(?:[^\s&#]*&)*?name=([^\s&#]*?)(?::\d+)*(?:[\s&#]|\)(?:[,\s]|$)|$)/,
      YD = ".user.js";
    const kD = /^(\/[^\s?#)]*?)(?::\d+)*(?:[\s?#)]|$)/;

    function rD(EE, mE) {
      let XE = "";
      for (let uE = mE.index + mE[0].length; uE < EE.length; uE++) XE += EE[uE];
      return XE
    }

    function ZD(EE, mE) {
      return 0 === RD(mE[0], zD.d) ? function(EE, mE) {
        if (function(EE, mE) {
            const XE = "blob:",
              uE = mE.index - 5;
            let OE = 0;
            for (; uE >= 0 && OE < 5 && EE[uE + OE] === XE[OE];) OE++;
            return 5 === OE
          }(EE, mE)) return "blob:" + zD.d;
        const XE = (0, rp.n)(rp.Y, kD, [rD(EE, mE)]);
        return zD.d + (null === XE ? "" : XE[1])
      }(EE, mE) : ND(mE[0], EE)
    }

    function dD(EE, mE) {
      let XE = 0;
      for (; XE < nD.length && nD[XE].origin !== mE[0];) XE++;
      if (XE === nD.length) return ZD(EE, mE);
      const uE = (0, rp.n)(rp.Y, VD, [rD(EE, mE)]),
        OE = null === uE ? "" : function(EE) {
          let mE = EE.length,
            XE = 0;
          for (; XE < 8 && mE > 8 && EE[mE - 8 + XE] === YD[XE];) XE++;
          8 === XE && (mE -= 8);
          let uE = "",
            OE = !1;
          for (let pE = 0; pE < mE; pE++) {
            let mE = EE[pE];
            "+" === mE ? mE = " " : "%" === mE && (mE = "2" === EE[pE + 1] && "0" === EE[pE + 2] ? " " : "_", pE += 2), -1 !== RD("ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789 .-", mE) ? (uE += mE, OE = !1) : OE || (uE += "_", OE = !0)
          }
          return uE
        }(uE[1]);
      return "" === OE ? mE[0] : nD[XE].tag + " " + OE
    }

    function aD(EE, mE, XE) {
      const uE = (0, zD.f)(EE);
      let OE = 0;
      for (; OE < XE && -1 === RD(uE, mE[OE]);) OE++;
      return pE = tD(uE, OE < XE ? mE[OE] : null), PD(JD + pE);
      var pE
    }

    function tD(EE, mE) {
      var XE;
      const uE = /[^\n]+/g,
        OE = /\b(?!wasm:)[a-z][\w+.-]*:\/\/[\w.:%~+[\]-]*/i,
        pE = /^([^?#)]*?)(?::\d+)*(?:[?#)]|$)/;
      let lE = null,
        UE = null,
        DE = (0, rp.n)(rp.Y, uE, [EE]);
      for (; null !== DE;) {
        const XE = (0, rp.n)(rp.Y, OE, [DE[0]]),
          qE = null === mE ? -1 : RD(DE[0], mE);
        if (-1 !== qE) {
          if (null !== XE) return dD(DE[0], XE);
          const EE = vD(DE[0], qE),
            mE = (0, rp.n)(rp.Y, FD, [DE[0]]),
            uE = null !== (0, rp.n)(rp.Y, wD, [EE]) ? EE : null === mE ? null : mE[1],
            OE = null === uE ? null : (0, rp.n)(rp.Y, pE, [uE]);
          if (null !== OE && "" !== OE[1]) return OE[1]
        }
        null !== XE && (null === lE ? lE = XE[0] : null === UE && XE[0] !== lE && (UE = ZD(DE[0], XE))), DE = (0, rp.n)(rp.Y, uE, [EE])
      }
      return null !== (XE = UE) && void 0 !== XE ? XE : null === lE ? "none" : "own"
    }
    const Eq = /:(\d+):(\d+)\)?$/;

    function mq(EE, mE) {
      const XE = (0, rp.n)(rp.Y, Eq, [mE]);
      return null === XE ? EE : EE + ":" + XE[1] + ":" + XE[2]
    }

    function Xq(EE) {
      const mE = /[^\n]+/g,
        XE = /\b(?!wasm:)((?:blob:)?)(([a-z][\w+.-]*):\/\/[\w.:%~+[\]-]*)((?:[^\s()@?#]*\/)?)([^\s()@?#:]*)/i;
      let uE = null,
        OE = "",
        pE = !1,
        lE = (0, rp.n)(rp.Y, mE, [EE]);
      for (; null !== lE;) {
        const UE = (0, rp.n)(rp.Y, XE, [lE[0]]),
          DE = null === UE ? (0, rp.n)(rp.Y, FD, [lE[0]]) : null,
          qE = null !== DE && null !== (0, rp.n)(rp.Y, wD, [DE[1]]) && 0 !== RD(DE[1], "wasm:") ? DE[1] : null;
        if (null === uE) null !== UE ? (uE = UE[2], OE = UE[4]) : null !== qE && (uE = "");
        else if (null !== UE) {
          if (pE = !0, "" !== UE[1]) return {
            reader: "inline",
            frame: mq("blob", lE[0])
          };
          if (UE[2] !== uE) {
            const EE = "moz-extension" === UE[3] || "safari-web-extension" === UE[3];
            let mE = "";
            for (let XE = 0; XE < UE[5].length && XE < 20; XE++) mE += UE[5][XE];
            return {
              reader: EE ? UE[3] : UE[2],
              frame: mq("" === mE ? "-" : mE, lE[0])
            }
          }
          if (UE[4] !== OE) return {
            reader: "inline",
            frame: mq("inline", lE[0])
          }
        } else if (null !== qE) {
          const EE = -1 !== RD(lE[0], "userscript") || -1 !== RD(lE[0], ".user.js");
          return {
            reader: EE ? "userscript" : "inline",
            frame: mq(EE ? "userscript" : "eval", lE[0])
          }
        }
        lE = (0, rp.n)(rp.Y, mE, [EE])
      }
      const UE = pE ? "own" : "unknown";
      return {
        reader: UE,
        frame: UE
      }
    }

    function uq(EE) {
      return mE = ND(Xq(EE).reader, EE), PD(oD + mE);
      var mE
    }

    function Oq(EE, mE) {
      return XE = qq(mE), uE = Xq(EE).frame, PD(TD + XE + " " + uE);
      var XE, uE
    }
    const pq = /@moz-extension:\/\/[0-9a-f-]+\/js\/js\.js:\d+:\d+$/;

    function lq(EE) {
      let mE = "",
        XE = 0,
        uE = 0;
      for (let OE = 0; OE <= EE.length; OE++)
        if (OE === EE.length || "\n" === EE[OE]) {
          let pE = "";
          for (let mE = uE; mE < OE; mE++) pE += EE[mE];
          if (1 === XE && null !== (0, rp.n)(rp.Y, pq, [pE])) {
            uE = OE + 1;
            continue
          }
          1 === XE ? XE = 2 : 0 === XE && -1 !== RD(pE, "://") && (XE = 1), mE += pE + "\n", uE = OE + 1
        } return mE
    }

    function Uq(EE) {
      const mE = lq(EE);
      return XE = ND(Xq(mE).reader, mE), PD(yD + XE);
      var XE
    }

    function Dq(EE, mE) {
      return XE = qq(mE), uE = Xq(lq(EE)).frame, PD(bD + XE + " " + uE);
      var XE, uE
    }

    function qq(EE) {
      if ("string" !== typeof EE || 0 === EE.length) return "-";
      let mE = 2166136261;
      const XE = EE.length < 4096 ? EE.length : 4096;
      for (let OE = 0; OE <= XE; OE++) mE ^= OE === XE ? EE.length : (0, rp.n)(rp.gb, EE, [OE]), mE = mE + (mE << 1) + (mE << 4) + (mE << 7) + (mE << 8) + (mE << 24) >>> 0;
      let uE = "";
      for (let OE = 28; OE >= 0; OE -= 4) uE += "0123456789abcdef" [mE >>> OE & 15];
      return uE
    }
    const Cq = (EE, mE) => EE.includes(mE),
      Iq = EE => {
        try {
          return EE()
        } catch {
          return !1
        }
      },
      cq = -1,
      Lq = EE => {
        try {
          return EE()
        } catch {
          return cq
        }
      };

    function Mq(EE, mE) {
      return {
        probe: (XE, uE, OE) => {
          try {
            return ((XE, uE, OE) => {
              switch (XE) {
                case pu.Bc.StackCheck:
                  return mE.stackCheck() ? 1 : 0;
                case pu.Bc.ConfirmMesh:
                  return mE.confirmMesh();
                case pu.Bc.IndexPassReplaced:
                  return mE.indexPassReplaced() ? 1 : 0;
                case pu.Bc.ProductSubChanged:
                  return mE.productSubChanged() ? 1 : 0;
                case pu.Bc.RenderStatus:
                  return mE.zq();
                case pu.Bc.Held:
                  return mE.held();
                case pu.Bc.PlayerKilledSubs:
                  return mE.playerKilledSubs();
                case pu.qb: {
                  const XE = mE.getComplete();
                  return null === XE ? 0 : (0, rp.n)(rp.z, rp.lb, [XE, new rp.c((0, rp.J)(EE()), uE, OE)]).written
                }
                default:
                  return 0
              }
            })(XE, uE, OE)
          } catch {
            return pu.wc
          }
        }
      }
    }
    class eq {
      constructor(EE) {
        this.write = EE, this.flagsWritten = 0, this.written = (0, rp.r)(null)
      }
      KI(EE) {
        let {
          flags: mE,
          values: XE
        } = EE;
        for (let uE = 0; uE < XE.length; uE++) this.value(XE[uE][0], XE[uE][1]);
        this.setFlags(mE | pu.m.Ready)
      }
      value(EE, mE) {
        this.written[EE] !== mE && this.write(EE, mE, 0) && (this.written[EE] = mE)
      }
      setFlags(EE) {
        const mE = EE & ~this.flagsWritten;
        0 !== mE && this.write(pu.s.Flags, mE, mE) && (this.flagsWritten |= mE)
      }
      originStackHit() {
        return this.write(pu.s.Flags, pu.m.OriginStackHit, pu.m.OriginStackHit)
      }
    }
    const Aq = {
        InputListeners: 0,
        InputWriter: 1,
        CoreFrame: 2,
        GlueFrame: 3,
        SocketSend: 4,
        AddEventListener: 5,
        DispatchEvent: 6,
        RequestAnimationFrame: 7,
        PerformanceNow: 8,
        DateNow: 9
      },
      Pq = 1e3;
    let oq;
    const Jq = ["length", 0, 1, !1, 2, void 0, null, 3, "u", "c3RhY2", "cw==", !0, 4, 5, 6, 77, 1e5, 33554432, 67108864, "a", 43, "f", "__GLOB", "AL__HE", "LPERS_", "_", "string", 46, "e", 82, "h", "stack", "name", 60, "s=", 45, 9, "b", "c", 63, 152, 129, 246, 39, "i", 10, 190, 153, 74, 210, "d", 33, 70, 248, 50, 7, 21, "r", "g", 136, 128, 107, 120, 8, 204, 14, 181, 144, 162, 234, "U", 16, "eNr8X4", 512, "012345", 206, 115, 15, "/", 13, 151, 235, 62, 1023, 12, 125, 255, 122, 245, 24, 32, 93, 18, 19, 64, 65535, 191, 29, 148, 154, 123, "functi", "on", "n", "protot", "ype", "decode", "I=", "eTR5bm", "v", "q", "t", "G", "Pd", "s", "m", "chEven", "dispat", "now", "confir", "mMesh", "produc", "player", "Killed", "number", "toString", "get", "k", "p", "kb", "None", 11, 90, 141, "En", "tOverw", "ritten", "plete"];

    function Tq() {}

    function yq() {
      yq = function() {}
    }
    oq = function(EE) {
      let mE = arguments[Jq[0]] > Jq[2] && arguments[Jq[2]] !== Jq[5] ? arguments[Jq[2]] : () => Jq[6],
        XE = arguments[Jq[0]] > Jq[4] && arguments[Jq[4]] !== Jq[5] ? arguments[Jq[4]] : Jq[6],
        uE = arguments[Jq[0]] > Jq[7] && arguments[Jq[7]] !== Jq[5] ? arguments[Jq[7]] : "";
      const OE = window,
        pE = (Jq[1], rp[Jq[8]])("RXJyb3" + Jq[107]),
        lE = (Jq[1], rp[Jq[8]])(Jq[9] + Jq[34]),
        UE = rp[Jq[110]],
        qE = (Jq[1], rp[Jq[8]])(Jq[9] + "tUcmFjZUxpbWl0"),
        CE = (Jq[1], rp[Jq[8]])("bmF0aXZl"),
        IE = [(Jq[1], rp[Jq[8]])("bWFpbi5qcw=="), (Jq[1], rp[Jq[8]])("aW5kZXguanM="), (Jq[1], rp[Jq[8]])("dXNlcnNjcmlwdA=="), (Jq[1], rp[Jq[8]])("Y29udGVudC5q" + Jq[10]), (Jq[1], rp[Jq[8]])("b3B0aW9ucy5q" + Jq[10]), (Jq[1], rp[Jq[8]])("cG9wdXAuanM="), (Jq[1], rp[Jq[8]])("LnVzZXIuanM="), (Jq[1], rp[Jq[8]])("Y2hyb21lLWV4dGVuc2lvbg==")],
        cE = function(EE) {
          let mE = arguments[Jq[0]] > Jq[2] && arguments[Jq[2]] !== Jq[5] ? arguments[Jq[2]] : Jq[3];
          const XE = OE[pE],
            uE = XE;
          try {
            if (uE[qE] < Jq[16]) {
              function eE(...EE) {
                yq(EE[Jq[0]] = Jq[1], EE[-Jq[15]] = function(mE, XE) {
                  return EE[Jq[2]]({}, mE, XE)
                }, EE[Jq[2]] = function(...mE) {
                  if (yq(mE[Jq[0]] = Jq[7], mE[Jq[7]] = {}), mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] !== Jq[5]) return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]];
                  if (mE[Jq[2]] === mE[Jq[4]]) return Jq[11];
                  for (mE[Jq[12]] = Jq[1]; mE[Jq[12]] < mE[Jq[2]].length; mE[Jq[12]]++) mE[Jq[7]][mE[Jq[2]][mE[Jq[12]]]] === Jq[5] && (mE[Jq[7]][mE[Jq[2]][mE[Jq[12]]]] = Jq[1]), mE[Jq[7]][mE[Jq[4]][mE[Jq[12]]]] === Jq[5] && (mE[Jq[7]][mE[Jq[4]][mE[Jq[12]]]] = Jq[1]), yq(mE[Jq[7]][mE[Jq[2]][mE[Jq[12]]]]++, mE[Jq[7]][mE[Jq[4]][mE[Jq[12]]]]--);
                  for (mE[Jq[13]] in mE[Jq[7]])
                    if (mE[Jq[7]][mE[Jq[13]]] !== Jq[1]) return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] = Jq[3], Jq[3];
                  for (mE[Jq[14]] = Jq[2]; mE[Jq[14]] < mE[Jq[2]].length; mE[Jq[14]]++)
                    if (EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(Jq[1], mE[Jq[14]]), mE[Jq[4]].substr(Jq[1], mE[Jq[14]])) && EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(mE[Jq[14]]), mE[Jq[4]].substr(mE[Jq[14]])) || EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(Jq[1], mE[Jq[14]]), mE[Jq[4]].substr(mE[Jq[4]].length - mE[Jq[14]])) && EE[Jq[2]](mE[Jq[1]], mE[Jq[2]].substr(mE[Jq[14]]), mE[Jq[4]].substr(Jq[1], mE[Jq[4]].length - mE[Jq[14]]))) return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] = Jq[11], Jq[11];
                  return mE[Jq[1]][mE[Jq[2]] + mE[Jq[4]]] = Jq[3], Jq[3]
                }, console.log(EE[-Jq[15]]))
              }
              "dvWmLs" in Tq && eE(), uE[qE] = Jq[16]
            }
          } catch {
            function AE(...EE) {
              function mE(EE) {
                return EE[Jq[2]] * Jq[18] + (EE[Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]] : EE[Jq[1]])
              }

              function XE(...EE) {
                switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
                  case Jq[1]:
                    return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
                  case Jq[2]:
                    return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
                  case Jq[4]:
                    return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
                  case Jq[7]:
                    return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
                }
              }
              EE[Jq[0]] = Jq[1], yq(EE[Jq[19]] = mE([Jq[4], Jq[12]]), EE[Jq[2]] = mE([Jq[2], Jq[4]]), EE[Jq[4]] = EE[Jq[19]] + EE[Jq[2]], EE[Jq[7]] = EE[Jq[4]] - EE[Jq[2]], EE[Jq[20]] = EE[Jq[7]] * Jq[4], EE[Jq[21]] = EE[Jq[20]] / Jq[4], console.log(XE(EE[Jq[4]])), console.log(XE(EE[Jq[7]])), console.log(XE(EE[Jq[20]])), console.log(XE(EE[Jq[21]])))
            }
            return "E5SToO" + Jq[58] in Tq && AE(), Jq[6]
          }
          const DE = !mE && (Jq[1], rp.N)(XE);
          let CE, cE = "string" === typeof(LE = (new XE)[lE]) ? LE : `${LE}`;
          var LE;
          if (!DE) {
            const PE = {},
              oE = uE[UE];
            if (typeof oE === Jq[101] + Jq[102]) {
              function JE(...EE) {
                function mE(EE) {
                  if (!EE) return -Jq[2];
                  const XE = mE(EE.left),
                    uE = mE(EE.right),
                    OE = Math.abs(XE - uE);
                  if (XE === 1 / 0 || uE === 1 / 0 || OE > Jq[2]) return 1 / 0;
                  return Math.max(XE, uE) + Jq[2]
                }
                EE[Jq[0]] = Jq[1], window[Jq[22] + Jq[23] + Jq[24] + Jq[25]] = {
                  buildCharacterMap: function(...EE) {
                    EE[Jq[0]] = Jq[2];
                    const mE = {};
                    for (let XE of EE[Jq[1]].replace(/[^w]/g, "").toLowerCase()) mE[XE] = mE[XE] + Jq[2] || Jq[2];
                    return mE
                  },
                  isAnagrams: function(...EE) {
                    EE[Jq[0]] = Jq[4];
                    const mE = buildCharMap(EE[Jq[1]]),
                      XE = buildCharMap(EE[Jq[2]]);
                    for (let uE in mE)
                      if (mE[uE] !== XE[uE]) return Jq[3];
                    return Object.keys(mE).length !== Object.keys(XE).length ? Jq[3] : Jq[11]
                  },
                  isBalanced: function(...EE) {
                    return EE[Jq[0]] = Jq[2], mE(EE[Jq[1]]) !== 1 / 0
                  },
                  getHeightBalanced: mE
                }
              }
              "L8QmdY" in Tq && JE(), (Jq[1], rp[Jq[103]])(oE, XE, [PE])
            }
            CE = PE[lE]
          }
          mE && (cE = (Jq[1], zD[Jq[21]])(cE), typeof CE === Jq[26] && (CE = (Jq[1], zD[Jq[21]])(CE)));
          const ME = EE ? IE[Jq[0]] : IE[Jq[0]] - Jq[2];
          for (let TE = Jq[1]; TE < ME; TE++) {
            if (Cq(cE, IE[TE])) return {
              [Jq[31]]: cE,
              [Jq[32]]: IE[TE]
            };
            if (typeof CE === Jq[26] && Cq(CE, IE[TE])) {
              function yE(...EE) {
                function mE(EE) {
                  return EE[Jq[2]] * Jq[18] + (EE[Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]] : EE[Jq[1]])
                }

                function XE(...EE) {
                  switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
                    case Jq[1]:
                      return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
                    case Jq[2]:
                      return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
                    case Jq[4]:
                      return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
                    case Jq[7]:
                      return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
                  }
                }
                EE[Jq[0]] = Jq[1], yq(EE[Jq[27]] = mE([Jq[4], Jq[12]]), EE[Jq[2]] = mE([Jq[2], Jq[4]]), EE[Jq[28]] = EE[Jq[27]] + EE[Jq[2]], EE[Jq[21]] = EE[Jq[28]] - EE[Jq[2]], EE[Jq[29]] = EE[Jq[21]] * Jq[4], EE[Jq[30]] = EE[Jq[29]] / Jq[4], console.log(XE(EE[Jq[28]])), console.log(XE(EE[Jq[21]])), console.log(XE(EE[Jq[29]])), console.log(XE(EE[Jq[30]])))
              }
              return "ykw2pm" in Tq && yE(), {
                [Jq[31]]: CE,
                [Jq[32]]: IE[TE]
              }
            }
          }
          return Jq[6]
        },
        LE = function(EE) {
          "vd5lZ2z" in Tq && function(...EE) {
            EE[Jq[0]] = Jq[1]
          }();
          let mE = arguments[Jq[0]] > Jq[2] && arguments[Jq[2]] !== Jq[5] ? arguments[Jq[2]] : Jq[3];
          return cE(EE, mE) !== Jq[6]
        };
      let ME = Jq[6],
        eE = Jq[6],
        AE = Jq[6],
        PE = Jq[6],
        oE = Jq[6],
        JE = Jq[6];
      const TE = (...EE) => {
        EE[Jq[0]] = Jq[2], "yGDMbD" in Tq && function(...EE) {
          EE[Jq[0]] = Jq[1]
        }();
        try {
          function mE(...EE) {
            yq(EE[Jq[0]] = Jq[1], EE[-Jq[46]] = function(...EE) {
              if (yq(EE[Jq[0]] = Jq[2], EE[Jq[36]] = EE[Jq[1]].length), EE[Jq[36]] < Jq[4]) return Jq[1];
              if (yq(EE[Jq[37]] = Math.max(...EE[Jq[1]]), EE[Jq[38]] = Math.min(...EE[Jq[1]])), EE[Jq[37]] === EE[Jq[38]]) return Jq[1];
              for (yq(EE[Jq[41]] = Array(EE[Jq[36]] - Jq[2]).fill(Number.MAX_SAFE_INTEGER), EE[-Jq[42]] = Array(EE[Jq[36]] - Jq[2]).fill(Number.MIN_SAFE_INTEGER), EE[Jq[21]] = Math.ceil((EE[Jq[37]] - EE[Jq[38]]) / (EE[Jq[36]] - Jq[2])), EE[-Jq[40]] = Jq[1]), EE[Jq[39]] = Jq[1]; EE[Jq[39]] < EE[Jq[36]]; EE[Jq[39]]++) EE[Jq[1]][EE[Jq[39]]] !== EE[Jq[38]] && EE[Jq[1]][EE[Jq[39]]] !== EE[Jq[37]] && yq(EE[-Jq[40]] = Math.floor((EE[Jq[1]][EE[Jq[39]]] - EE[Jq[38]]) / EE[Jq[21]]), EE[Jq[41]][EE[-Jq[40]]] = Math.min(EE[Jq[41]][EE[-Jq[40]]], EE[Jq[1]][EE[Jq[39]]]), EE[-Jq[42]][EE[-Jq[40]]] = Math.max(EE[-Jq[42]][EE[-Jq[40]]], EE[Jq[1]][EE[Jq[39]]]));
              for (yq(EE[Jq[44]] = Number.MIN_SAFE_INTEGER, EE[Jq[45]] = EE[Jq[38]]), EE[Jq[43]] = Jq[1]; EE[Jq[43]] < EE[Jq[36]] - Jq[2]; EE[Jq[43]]++) EE[Jq[41]][EE[Jq[43]]] === Number.MAX_SAFE_INTEGER && EE[-Jq[42]][EE[Jq[43]]] === Number.MIN_SAFE_INTEGER || yq(EE[Jq[44]] = Math.max(EE[Jq[44]], EE[Jq[41]][EE[Jq[43]]] - EE[Jq[45]]), EE[Jq[45]] = EE[-Jq[42]][EE[Jq[43]]]);
              return EE[Jq[44]] = Math.max(EE[Jq[44]], EE[Jq[37]] - EE[Jq[45]]), EE[Jq[44]]
            }, console.log(EE[-Jq[46]]))
          }
          return "gv1djv" in Tq && mE(), EE[Jq[1]]()
        } catch {
          function XE(...EE) {
            function mE() {}
            EE[Jq[0]] = Jq[1], yq(EE[Jq[49]] = function(...EE) {
              for (yq(EE[Jq[0]] = Jq[4], EE[Jq[4]] = Jq[1], EE[Jq[37]] = Jq[1], EE[Jq[47]] = new mE(Jq[1]), EE[Jq[13]] = EE[Jq[47]], EE[Jq[28]] = EE[Jq[1]], EE[Jq[48]] = EE[Jq[2]]); EE[Jq[28]] !== Jq[6] || EE[Jq[48]] !== Jq[6];) yq(EE[Jq[37]] = (EE[Jq[28]] ? EE[Jq[28]].val : Jq[1]) + (EE[Jq[48]] ? EE[Jq[48]].val : Jq[1]) + EE[Jq[4]], EE[Jq[4]] = Math.floor(EE[Jq[37]] / Jq[45]), EE[Jq[13]].next = new mE(EE[Jq[37]] % Jq[45]), EE[Jq[13]] = EE[Jq[13]].next, EE[Jq[28]] = EE[Jq[28]] ? EE[Jq[28]].next : Jq[6], EE[Jq[48]] = EE[Jq[48]] ? EE[Jq[48]].next : Jq[6]);
              return EE[Jq[4]] && (EE[Jq[13]].next = new mE(EE[Jq[4]])), EE[Jq[47]].next
            }, console.log(EE[Jq[49]]))
          }
          return "llu4Wh" in Tq && XE(), Jq[11]
        }
      };
      let yE = Jq[3];
      const bE = () => {
          !yE && (Jq[1], rp[Jq[109]])() && (yE = Jq[11])
        },
        HE = (...EE) => {
          EE[Jq[0]] = Jq[2];
          try {
            function mE(...EE) {
              yq(EE[Jq[0]] = Jq[1], EE[Jq[37]] = function(...EE) {
                for (yq(EE[Jq[0]] = Jq[2], EE[-Jq[51]] = EE[Jq[1]].length, EE[Jq[37]] = [], EE[Jq[53]] = Jq[1]), EE[Jq[50]] = Jq[1]; EE[Jq[50]] < EE[-Jq[51]]; EE[Jq[50]]++) EE[Jq[37]].push(EE[Jq[50]] !== Jq[1] && EE[Jq[1]][EE[Jq[50]]] > EE[Jq[1]][EE[Jq[50]] - Jq[2]] ? EE[Jq[37]][EE[Jq[50]] - Jq[2]] + Jq[2] : Jq[2]);
                for (EE[-Jq[52]] = EE[-Jq[51]] - Jq[2]; EE[-Jq[52]] >= Jq[1]; EE[-Jq[52]]--) EE[-Jq[52]] !== EE[-Jq[51]] - Jq[2] && EE[Jq[1]][EE[-Jq[52]]] > EE[Jq[1]][EE[-Jq[52]] + Jq[2]] && (EE[Jq[37]][EE[-Jq[52]]] = Math.max(EE[Jq[37]][EE[-Jq[52]]], EE[Jq[37]][EE[-Jq[52]] + Jq[2]] + Jq[2])), EE[Jq[53]] += EE[Jq[37]][EE[-Jq[52]]];
                return EE[Jq[53]]
              }, console.log(EE[Jq[37]]))
            }
            return "GSe6xF1" in Tq && mE(), EE[Jq[1]]()
          } catch {
            return Jq[5]
          }
        },
        hE = EE => {
          Jq[19];
          try {
            return EE(), Jq[11]
          } catch {
            function mE(...EE) {
              yq(EE[Jq[0]] = Jq[1], EE[-Jq[56]] = function(...mE) {
                return yq(mE[Jq[0]] = Jq[4], mE[Jq[19]] = [], mE[Jq[54]] = mE[Jq[1]].length, mE[Jq[1]].sort(((EE, mE) => EE - mE)), EE[Jq[37]](mE[Jq[19]], [], Jq[1], mE[Jq[54]], mE[Jq[1]], mE[Jq[2]])), mE[Jq[19]]
              }, EE[Jq[37]] = function(...mE) {
                if (yq(mE[Jq[0]] = Jq[14], mE[Jq[19]] = Jq[6]), !(mE[Jq[13]] < Jq[1])) {
                  if (mE[Jq[13]] === Jq[1]) return mE[Jq[1]].push(mE[Jq[2]]);
                  for (mE[Jq[55]] = mE[Jq[4]]; mE[Jq[55]] < mE[Jq[7]] && !(mE[Jq[12]][mE[Jq[55]]] > mE[Jq[13]]); mE[Jq[55]]++) mE[Jq[55]] > mE[Jq[4]] && mE[Jq[12]][mE[Jq[55]]] === mE[Jq[12]][mE[Jq[55]] - Jq[2]] || yq(mE[Jq[19]] = Array.from(mE[Jq[2]]), mE[Jq[19]].push(mE[Jq[12]][mE[Jq[55]]]), EE[Jq[37]](mE[Jq[1]], mE[Jq[19]], mE[Jq[55]] + Jq[2], mE[Jq[7]], mE[Jq[12]], mE[Jq[13]] - mE[Jq[12]][mE[Jq[55]]]))
                }
              }, console.log(EE[-Jq[56]]))
            }
            return "ItnRrV" in Tq && mE(), Jq[3]
          }
        },
        jE = (Jq[1], rp[Jq[8]])("a29qbzYzb25i"),
        zE = (Jq[1], rp[Jq[57]])(Jq[6]);
      let QE = Jq[6],
        SE = Jq[3],
        iE = Jq[3];
      const sE = (Jq[1], rp[Jq[57]])(Jq[6]);
      let RE = Jq[1];
      const BE = (Jq[1], rp[Jq[57]])(Jq[6]);
      let fE = Jq[1];
      const KE = (Jq[1], rp[Jq[57]])(Jq[6]);
      let gE = Jq[3],
        WE = Jq[3];
      const xE = (...mE) => {
          if (mE[Jq[0]] = Jq[4], mE[Jq[1]] === EE) {
            function pE(...EE) {
              yq(EE[Jq[0]] = Jq[1], EE[-Jq[62]] = function(...EE) {
                for (yq(EE[Jq[0]] = Jq[2], EE[Jq[61]] = Jq[1], EE[-Jq[59]] = {}, EE[Jq[38]] = Jq[1], EE[Jq[50]] = Jq[1], EE[Jq[60]] = Jq[1], EE[Jq[14]] = EE[Jq[1]].length), EE[Jq[58]] = Jq[1]; EE[Jq[58]] < EE[Jq[14]]; EE[Jq[58]]++) {
                  for (yq(EE[-Jq[59]] = {}, EE[Jq[38]] = Jq[1], EE[Jq[50]] = Jq[2]), EE[Jq[30]] = EE[Jq[58]] + Jq[2]; EE[Jq[30]] < EE[Jq[14]]; EE[Jq[30]]++) EE[Jq[1]][EE[Jq[58]]].x !== EE[Jq[1]][EE[Jq[30]]].x || EE[Jq[1]][EE[Jq[58]]].y !== EE[Jq[1]][EE[Jq[30]]].y ? (EE[Jq[1]][EE[Jq[58]]].y === EE[Jq[1]][EE[Jq[30]]].y ? EE[Jq[60]] = Number.MAX_SAFE_INTEGER : EE[Jq[60]] = (EE[Jq[1]][EE[Jq[58]]].x - EE[Jq[1]][EE[Jq[30]]].x) / (EE[Jq[1]][EE[Jq[58]]].y - EE[Jq[1]][EE[Jq[30]]].y), EE[-Jq[59]][EE[Jq[60]]] || (EE[-Jq[59]][EE[Jq[60]]] = Jq[1]), yq(EE[-Jq[59]][EE[Jq[60]]]++, EE[Jq[38]] = Math.max(EE[Jq[38]], EE[-Jq[59]][EE[Jq[60]]]))) : EE[Jq[50]]++;
                  yq(EE[Jq[38]] += EE[Jq[50]], EE[Jq[61]] = Math.max(EE[Jq[61]], EE[Jq[38]]))
                }
                return EE[Jq[61]]
              }, console.log(EE[-Jq[62]]))
            }
            if ("IOlkOP" in Tq && pE(), QE === Jq[6]) {
              function lE() {
                console.log((function(...EE) {
                  if (yq(EE[Jq[0]] = Jq[2], EE[Jq[2]] = EE[Jq[1]].length), EE[Jq[2]] < Jq[4]) return Jq[1];
                  if (yq(EE[Jq[4]] = Math.max(...EE[Jq[1]]), EE[Jq[38]] = Math.min(...EE[Jq[1]])), EE[Jq[4]] === EE[Jq[38]]) return Jq[1];
                  for (yq(EE[Jq[12]] = Array(EE[Jq[2]] - Jq[2]).fill(Number.MAX_SAFE_INTEGER), EE[Jq[28]] = Array(EE[Jq[2]] - Jq[2]).fill(Number.MIN_SAFE_INTEGER), EE[Jq[65]] = Math.ceil((EE[Jq[4]] - EE[Jq[38]]) / (EE[Jq[2]] - Jq[2])), EE[Jq[64]] = Jq[1]), EE[Jq[63]] = Jq[1]; EE[Jq[63]] < EE[Jq[2]]; EE[Jq[63]]++) EE[Jq[1]][EE[Jq[63]]] !== EE[Jq[38]] && EE[Jq[1]][EE[Jq[63]]] !== EE[Jq[4]] && yq(EE[Jq[64]] = Math.floor((EE[Jq[1]][EE[Jq[63]]] - EE[Jq[38]]) / EE[Jq[65]]), EE[Jq[12]][EE[Jq[64]]] = Math.min(EE[Jq[12]][EE[Jq[64]]], EE[Jq[1]][EE[Jq[63]]]), EE[Jq[28]][EE[Jq[64]]] = Math.max(EE[Jq[28]][EE[Jq[64]]], EE[Jq[1]][EE[Jq[63]]]));
                  for (yq(EE[Jq[36]] = Number.MIN_SAFE_INTEGER, EE[Jq[45]] = EE[Jq[38]]), EE[-Jq[66]] = Jq[1]; EE[-Jq[66]] < EE[Jq[2]] - Jq[2]; EE[-Jq[66]]++) EE[Jq[12]][EE[-Jq[66]]] === Number.MAX_SAFE_INTEGER && EE[Jq[28]][EE[-Jq[66]]] === Number.MIN_SAFE_INTEGER || yq(EE[Jq[36]] = Math.max(EE[Jq[36]], EE[Jq[12]][EE[-Jq[66]]] - EE[Jq[45]]), EE[Jq[45]] = EE[Jq[28]][EE[-Jq[66]]]);
                  return EE[Jq[36]] = Math.max(EE[Jq[36]], EE[Jq[4]] - EE[Jq[45]]), EE[Jq[36]]
                }))
              }
              "RGBnhoQ" in Tq && lE(), QE = typeof mE[Jq[2]] === Jq[124] ? mE[Jq[2]] : -Jq[2]
            } else {
              function UE(...EE) {
                function mE() {}
                EE[Jq[0]] = Jq[1], yq(EE[Jq[68]] = function(...EE) {
                  for (yq(EE[Jq[0]] = Jq[4], EE[Jq[4]] = Jq[1], EE[-Jq[51]] = Jq[1], EE[Jq[38]] = new mE(Jq[1]), EE[-Jq[67]] = EE[Jq[38]], EE[Jq[28]] = EE[Jq[1]], EE[Jq[21]] = EE[Jq[2]]); EE[Jq[28]] !== Jq[6] || EE[Jq[21]] !== Jq[6];) yq(EE[-Jq[51]] = (EE[Jq[28]] ? EE[Jq[28]].val : Jq[1]) + (EE[Jq[21]] ? EE[Jq[21]].val : Jq[1]) + EE[Jq[4]], EE[Jq[4]] = Math.floor(EE[-Jq[51]] / Jq[45]), EE[-Jq[67]].next = new mE(EE[-Jq[51]] % Jq[45]), EE[-Jq[67]] = EE[-Jq[67]].next, EE[Jq[28]] = EE[Jq[28]] ? EE[Jq[28]].next : Jq[6], EE[Jq[21]] = EE[Jq[21]] ? EE[Jq[21]].next : Jq[6]);
                  return EE[Jq[4]] && (EE[-Jq[67]].next = new mE(EE[Jq[4]])), EE[Jq[38]].next
                }, console.log(EE[Jq[68]]))
              }
              "O6pRDWL" in Tq && UE(), SE = Jq[11]
            }
            return
          }
          const XE = zE[mE[Jq[1]]];
          if (!mE[Jq[2]]) return void(XE && (iE = Jq[11]));
          if (mE[Jq[1]] !== jE) return void(zE[mE[Jq[1]]] = mE[Jq[2]]);
          zE[mE[Jq[1]]] = Jq[11];
          const uE = typeof mE[Jq[2]] === Jq[26] ? mE[Jq[2]] : "" + mE[Jq[2]];
          var OE;
          if (!KE[uE])
            if ("fp" !== lD(OE = uE) || DD(OE))
              if (DD(uE)) {
                function DE(...EE) {
                  function mE(...EE) {
                    return EE[Jq[0]] = Jq[2], EE[Jq[1]][Jq[2]] * Jq[18] + (EE[Jq[1]][Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]][Jq[1]] : EE[Jq[1]][Jq[1]])
                  }

                  function XE(...EE) {
                    switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
                      case Jq[1]:
                        return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
                      case Jq[2]:
                        return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
                      case Jq[4]:
                        return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
                      case Jq[7]:
                        return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
                    }
                  }
                  EE[Jq[0]] = Jq[1], yq(EE[Jq[69]] = mE([Jq[4], Jq[12]]), EE[Jq[28]] = mE([Jq[2], Jq[4]]), EE[Jq[21]] = EE[Jq[69]] + EE[Jq[28]], EE[Jq[58]] = EE[Jq[21]] - EE[Jq[28]], EE[Jq[12]] = EE[Jq[58]] * Jq[4], EE[Jq[44]] = EE[Jq[12]] / Jq[4], console.log(XE(EE[Jq[21]])), console.log(XE(EE[Jq[58]])), console.log(XE(EE[Jq[12]])), console.log(XE(EE[Jq[44]])))
                }
                if ("LPo9wn" + Jq[21] in Tq && DE(), RE < 8) yq(KE[uE] = Jq[11], sE[RE++] = uE, gE ||= qD(uE));
                else {
                  function qE(...EE) {
                    yq(EE[Jq[0]] = Jq[1], EE[Jq[97]] = function() {
                      var EE, mE, XE = Jq[1];

                      function uE(...mE) {
                        return mE[Jq[0]] = Jq[4],
                          function(...mE) {
                            mE[Jq[0]] = Jq[2];
                            for (yq(mE[Jq[2]] = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+" + Jq[78], mE[Jq[37]] = "", mE[Jq[38]] = mE[Jq[1]].length), mE[-Jq[79]] = Jq[1]; mE[-Jq[79]] < mE[Jq[38]]; mE[-Jq[79]] += Jq[7])
                              for (mE[Jq[81]] = mE[Jq[1]].charCodeAt(mE[-Jq[79]]) << Jq[71] | (mE[-Jq[79]] + Jq[2] < mE[Jq[38]] ? mE[Jq[1]].charCodeAt(mE[-Jq[79]] + Jq[2]) << Jq[63] : Jq[1]) | (mE[-Jq[79]] + Jq[4] < mE[Jq[38]] ? mE[Jq[1]].charCodeAt(mE[-Jq[79]] + Jq[4]) : Jq[1]), mE[Jq[80]] = Jq[1]; mE[Jq[80]] < Jq[12]; mE[Jq[80]]++) mE[-Jq[79]] * Jq[63] + mE[Jq[80]] * Jq[14] > mE[Jq[1]].length * Jq[63] ? mE[Jq[37]] += EE : mE[Jq[37]] += mE[Jq[2]].charAt(mE[Jq[81]] >>> Jq[14] * (Jq[7] - mE[Jq[80]]) & Jq[39]);
                            return mE[Jq[37]]
                          }(pE(UE(mE[Jq[1]]), UE(mE[Jq[2]])))
                      }

                      function OE(...EE) {
                        return EE[Jq[0]] = Jq[7],
                          function(...EE) {
                            var mE, XE, uE, OE;
                            for (yq(EE[Jq[0]] = Jq[4], EE[Jq[19]] = EE[Jq[2]].length, EE[Jq[7]] = Array()), EE[Jq[12]] = Array(Math.ceil(EE[Jq[1]].length / Jq[4])), mE = Jq[1]; mE < EE[Jq[12]].length; mE++) EE[Jq[12]][mE] = EE[Jq[1]].charCodeAt(mE * Jq[4]) << Jq[63] | EE[Jq[1]].charCodeAt(mE * Jq[4] + Jq[2]);
                            for (; EE[Jq[12]].length > Jq[1];) {
                              for (yq(OE = Array(), uE = Jq[1]), mE = Jq[1]; mE < EE[Jq[12]].length; mE++) yq(uE = (uE << Jq[71]) + EE[Jq[12]][mE], XE = Math.floor(uE / EE[Jq[19]]), uE -= XE * EE[Jq[19]]), (OE.length > Jq[1] || XE > Jq[1]) && (OE[OE.length] = XE);
                              yq(EE[Jq[7]][EE[Jq[7]].length] = uE, EE[Jq[12]] = OE)
                            }
                            for (EE[Jq[82]] = "", mE = EE[Jq[7]].length - Jq[2]; mE >= Jq[1]; mE--) EE[Jq[82]] += EE[Jq[2]].charAt(EE[Jq[7]][mE]);
                            for (EE[-Jq[2]] = Math.ceil(EE[Jq[1]].length * Jq[63] / (Math.log(EE[Jq[2]].length) / Math.log(Jq[4]))), mE = EE[Jq[82]].length; mE < EE[-Jq[2]]; mE++) EE[Jq[82]] = EE[Jq[2]][Jq[1]] + EE[Jq[82]];
                            return EE[Jq[82]]
                          }(pE(UE(EE[Jq[1]]), UE(EE[Jq[2]])), EE[Jq[4]])
                      }

                      function pE(EE, mE) {
                        var XE, uE, OE = DE(EE);
                        OE.length > Jq[71] && (OE = oE(OE, EE.length * Jq[63]));
                        var pE = Array(Jq[71]),
                          lE = Array(Jq[71]);
                        for (XE = Jq[1]; XE < Jq[71]; XE++) yq(pE[XE] = 909522486 ^ OE[XE], lE[XE] = 1549556828 ^ OE[XE]);
                        return uE = oE(pE.concat(DE(mE)), Jq[73] + mE.length * Jq[63]), qE(oE(lE.concat(uE), function(EE, mE, XE) {
                          if (EE === Jq[72] + Jq[70]) return mE + XE
                        }(Jq[72] + Jq[70], Jq[73], 256)))
                      }

                      function lE(...EE) {
                        for (EE[Jq[0]] = Jq[2], yq(EE[-Jq[76]] = XE ? Jq[74] + "6789ABCDEF" : Jq[74] + "6789abcdef", EE[-Jq[46]] = "", EE[Jq[75]] = Jq[5]), EE[Jq[12]] = Jq[1]; EE[Jq[12]] < EE[Jq[1]].length; EE[Jq[12]]++) yq(EE[Jq[75]] = EE[Jq[1]].charCodeAt(EE[Jq[12]]), EE[-Jq[46]] += EE[-Jq[76]].charAt(EE[Jq[75]] >>> Jq[12] & Jq[77]) + EE[-Jq[76]].charAt(EE[Jq[75]] & Jq[77]));
                        return EE[-Jq[46]]
                      }

                      function UE(...EE) {
                        var mE, XE;
                        for (yq(EE[Jq[0]] = Jq[2], EE[Jq[2]] = "", EE[Jq[4]] = -Jq[2]); ++EE[Jq[4]] < EE[Jq[1]].length;) yq(mE = EE[Jq[1]].charCodeAt(EE[Jq[4]]), XE = EE[Jq[4]] + Jq[2] < EE[Jq[1]].length ? EE[Jq[1]].charCodeAt(EE[Jq[4]] + Jq[2]) : Jq[1]), 55296 <= mE && mE <= 56319 && 56320 <= XE && XE <= 57343 && yq(mE = 65536 + ((mE & Jq[83]) << Jq[45]) + (XE & Jq[83]), EE[Jq[4]]++), mE <= 127 ? EE[Jq[2]] += String.fromCharCode(mE) : mE <= 2047 ? EE[Jq[2]] += String.fromCharCode(192 | mE >>> Jq[14] & 31, Jq[60] | mE & Jq[39]) : mE <= Jq[95] ? EE[Jq[2]] += String.fromCharCode(224 | mE >>> Jq[84] & Jq[77], Jq[60] | mE >>> Jq[14] & Jq[39], Jq[60] | mE & Jq[39]) : mE <= 2097151 && (EE[Jq[2]] += String.fromCharCode(240 | mE >>> Jq[92] & Jq[55], Jq[60] | mE >>> Jq[84] & Jq[39], Jq[60] | mE >>> Jq[14] & Jq[39], Jq[60] | mE & Jq[39]));
                        return EE[Jq[2]]
                      }

                      function DE(...EE) {
                        for (yq(EE[Jq[0]] = Jq[2], EE[Jq[2]] = Array(EE[Jq[1]].length >> Jq[4])), EE[-Jq[65]] = Jq[1]; EE[-Jq[65]] < EE[Jq[2]].length; EE[-Jq[65]]++) EE[Jq[2]][EE[-Jq[65]]] = Jq[1];
                        for (EE[-Jq[65]] = Jq[1]; EE[-Jq[65]] < EE[Jq[1]].length * Jq[63]; EE[-Jq[65]] += Jq[63]) EE[Jq[2]][EE[-Jq[65]] >> Jq[13]] |= (EE[Jq[1]].charCodeAt(EE[-Jq[65]] / Jq[63]) & Jq[86]) << Jq[89] - EE[-Jq[65]] % Jq[90];
                        return EE[Jq[2]]
                      }

                      function qE(...EE) {
                        for (yq(EE[Jq[0]] = Jq[2], EE[-Jq[91]] = ""), EE[Jq[4]] = Jq[1]; EE[Jq[4]] < EE[Jq[1]].length * Jq[90]; EE[Jq[4]] += Jq[63]) EE[-Jq[91]] += String.fromCharCode(EE[Jq[1]][EE[Jq[4]] >> Jq[13]] >>> Jq[89] - EE[Jq[4]] % Jq[90] & Jq[86]);
                        return EE[-Jq[91]]
                      }

                      function CE(...EE) {
                        return EE[Jq[0]] = Jq[4], EE[Jq[1]] >>> EE[Jq[2]] | EE[Jq[1]] << Jq[90] - EE[Jq[2]]
                      }

                      function IE(...EE) {
                        return EE[Jq[0]] = Jq[4], EE[Jq[1]] >>> EE[Jq[2]]
                      }

                      function cE(...EE) {
                        return EE[Jq[0]] = Jq[7], EE[Jq[1]] & EE[Jq[2]] ^ ~EE[Jq[1]] & EE[Jq[4]]
                      }

                      function LE(...EE) {
                        return EE[Jq[0]] = Jq[7], EE[Jq[1]] & EE[Jq[2]] ^ EE[Jq[1]] & EE[Jq[4]] ^ EE[Jq[2]] & EE[Jq[4]]
                      }

                      function ME(EE) {
                        return CE(EE, Jq[4]) ^ CE(EE, Jq[79]) ^ CE(EE, 22)
                      }

                      function eE(...EE) {
                        return EE[Jq[0]] = Jq[2], CE(EE[Jq[1]], Jq[14]) ^ CE(EE[Jq[1]], Jq[131]) ^ CE(EE[Jq[1]], 25)
                      }

                      function AE(...EE) {
                        return EE[Jq[0]] = Jq[2], CE(EE[Jq[1]], Jq[55]) ^ CE(EE[Jq[1]], Jq[92]) ^ IE(EE[Jq[1]], Jq[7])
                      }

                      function PE(...EE) {
                        return EE[Jq[0]] = Jq[2], CE(EE[Jq[1]], 17) ^ CE(EE[Jq[1]], Jq[93]) ^ IE(EE[Jq[1]], Jq[45])
                      }

                      function oE(EE, XE) {
                        var uE, OE, pE, lE, UE, DE, qE, CE, IE, oE, TE, yE, bE, HE = new Array(1779033703, -1150833019, 1013904242, -1521486534, 1359893119, -1694144372, 528734635, 1541459225);
                        for (uE = new Array(Jq[94]), yq(EE[XE >> Jq[13]] |= Jq[60] << Jq[89] - XE % Jq[90], EE[(XE + Jq[94] >> Jq[36] << Jq[12]) + Jq[77]] = XE), oE = Jq[1]; oE < EE.length; oE += Jq[71]) {
                          for (yq(OE = HE[Jq[1]], pE = HE[Jq[2]], lE = HE[Jq[4]], UE = HE[Jq[7]], DE = HE[Jq[12]], qE = HE[Jq[13]], CE = HE[Jq[14]], IE = HE[Jq[55]]), TE = Jq[1]; TE < Jq[94]; TE++) yq(TE < Jq[71] ? uE[TE] = EE[TE + oE] : uE[TE] = JE(JE(JE(PE(uE[TE - Jq[4]]), uE[TE - Jq[55]]), AE(uE[TE - Jq[77]])), uE[TE - Jq[71]]), yE = JE(JE(JE(JE(IE, eE(DE)), cE(DE, qE, CE)), mE[TE]), uE[TE]), bE = JE(ME(OE), LE(OE, pE, lE)), IE = CE, CE = qE, qE = DE, DE = JE(UE, yE), UE = lE, lE = pE, pE = OE, OE = JE(yE, bE));
                          yq(HE[Jq[1]] = JE(OE, HE[Jq[1]]), HE[Jq[2]] = JE(pE, HE[Jq[2]]), HE[Jq[4]] = JE(lE, HE[Jq[4]]), HE[Jq[7]] = JE(UE, HE[Jq[7]]), HE[Jq[12]] = JE(DE, HE[Jq[12]]), HE[Jq[13]] = JE(qE, HE[Jq[13]]), HE[Jq[14]] = JE(CE, HE[Jq[14]]), HE[Jq[55]] = JE(IE, HE[Jq[55]]))
                        }
                        return HE
                      }

                      function JE(...EE) {
                        return yq(EE[Jq[0]] = Jq[4], EE[Jq[96]] = (EE[Jq[1]] & Jq[95]) + (EE[Jq[2]] & Jq[95]), EE[Jq[37]] = (EE[Jq[1]] >> Jq[71]) + (EE[Jq[2]] >> Jq[71]) + (EE[Jq[96]] >> Jq[71])), EE[Jq[37]] << Jq[71] | EE[Jq[96]] & Jq[95]
                      }
                      return EE = "", mE = new Array(1116352408, 1899447441, -1245643825, -373957723, 961987163, 1508970993, -1841331548, -1424204075, -670586216, 310598401, 607225278, 1426881987, 1925078388, -2132889090, -1680079193, -1046744716, -459576895, -272742522, 264347078, 604807628, 770255983, 1249150122, 1555081692, 1996064986, -1740746414, -1473132947, -1341970488, -1084653625, -958395405, -710438585, 113926993, 338241895, 666307205, 773529912, 1294757372, 1396182291, 1695183700, 1986661051, -2117940946, -1838011259, -1564481375, -1474664885, -1035236496, -949202525, -778901479, -694614492, -200395387, 275423344, 430227734, 506948616, 659060556, 883997877, 958139571, 1322822218, 1537002063, 1747873779, 1955562222, 2024104815, -2067236844, -1933114872, -1866530822, -1538233109, -1090935817, -965641998), {
                        hex: function(EE) {
                          return lE(function(...EE) {
                            return EE[Jq[0]] = Jq[2], qE(oE(DE(EE[Jq[1]]), EE[Jq[1]].length * Jq[63]))
                          }(UE(EE)))
                        },
                        b64: uE,
                        any: OE,
                        hex_hmac: function(...EE) {
                          return EE[Jq[0]] = Jq[4], lE(pE(UE(EE[Jq[1]]), UE(EE[Jq[2]])))
                        },
                        b64_hmac: uE,
                        any_hmac: OE
                      }
                    }(), console.log(EE[Jq[97]]))
                  }
                  if ("xK0cE2" + Jq[70] in Tq && qE(), !gE && qD(uE)) {
                    function CE() {
                      yq("q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?", "return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)", "(c=ak(<~F$VU'9f)~><&85dBPL-module/from".match("q:function(){var ad=ad=>b(ad-29);if(!T.r[(typeof ab==ad(123)?return U[c[c[d(-199)]-b(205)]]||V[ae(b(166))];case T.o[c[c[c[d(-199)]+d(-174)]-(c[b(119)]-(c[d(-199)]-163))]+ae(b(146))](0)==b(167)?d(-130):-d(-144)"))
                    }
                    "y32elM" in Tq && CE(), yq(KE[uE] = Jq[11], sE[8 - Jq[2]] = uE, gE = Jq[11])
                  }
                }
              } else {
                function IE(...EE) {
                  EE[Jq[0]] = Jq[1];
                  const mE = require("path"),
                    {
                      version: XE
                    } = require("../../package"),
                    {
                      version: uE
                    } = require("@redacted/enterprise-plugin/package"),
                    {
                      version: OE
                    } = require("@redacted/components/package"),
                    {
                      sdkVersion: pE
                    } = require("@redacted/enterprise-plugin");
                  require("../utils/isStandaloneExecutable"), require("./resolve-local-redacted-path"), mE.resolve(__dirname, "../redacted.js")
                }
                "sRtVViK" in Tq && IE(), fE < 4 && yq(KE[uE] = Jq[11], BE[fE++] = uE)
              }
          else WE = Jq[11]
        },
        NE = (Jq[1], QD[Jq[30]])(EE),
        FE = NE ? NE.replaced : (() => {
          try {
            function mE(...EE) {
              function mE(...EE) {
                return EE[Jq[0]] = Jq[2], EE[Jq[1]][Jq[2]] * Jq[18] + (EE[Jq[1]][Jq[1]] < Jq[1] ? Jq[17] | EE[Jq[1]][Jq[1]] : EE[Jq[1]][Jq[1]])
              }

              function XE(...EE) {
                switch (EE[Jq[0]] = Jq[2], ((EE[Jq[1]] & Jq[17]) !== Jq[1]) * Jq[2] + (EE[Jq[1]] < Jq[1]) * Jq[4]) {
                  case Jq[1]:
                    return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])];
                  case Jq[2]:
                    return [EE[Jq[1]] % Jq[17] - Jq[17], Math.trunc(EE[Jq[1]] / Jq[18]) + Jq[2]];
                  case Jq[4]:
                    return [((EE[Jq[1]] + Jq[17]) % Jq[17] + Jq[17]) % Jq[17], Math.round(EE[Jq[1]] / Jq[18])];
                  case Jq[7]:
                    return [EE[Jq[1]] % Jq[17], Math.trunc(EE[Jq[1]] / Jq[18])]
                }
              }
              EE[Jq[0]] = Jq[1], yq(EE[Jq[98]] = mE([Jq[4], Jq[12]]), EE[-Jq[99]] = mE([Jq[2], Jq[4]]), EE[Jq[100]] = EE[Jq[98]] + EE[-Jq[99]], EE[Jq[7]] = EE[Jq[100]] - EE[-Jq[99]], EE[Jq[12]] = EE[Jq[7]] * Jq[4], EE[Jq[13]] = EE[Jq[12]] / Jq[4], console.log(XE(EE[Jq[100]])), console.log(XE(EE[Jq[7]])), console.log(XE(EE[Jq[12]])), console.log(XE(EE[Jq[13]])))
            }
            return "uBTC_s" + Jq[127] in Tq && mE(), OE[EE]
          } catch {
            return Jq[5]
          }
        })();
      if (hE((() => {
          OE[EE] = xE
        })), typeof FE === Jq[101] + Jq[102]) {
        const EE = FE;
        hE((() => {
          EE(xE)
        }))
      }
      if (NE) {
        const mE = NE.reports;
        hE((() => {
          for (const XE in mE)(Jq[1], rp[Jq[103]])(rp[Jq[112]], mE, [XE]) && XE !== EE && xE(XE, mE[XE])
        }))
      }
      const wE = NE ? Jq[4] : Jq[2];
      let GE = Jq[3];
      const vE = (...mE) => (mE[Jq[0]] = Jq[1], SE ? Jq[11] : (yq(mE[Jq[38]] = Jq[3], GE = !hE((() => {
          mE[Jq[38]] = OE[EE] !== xE
        }))), mE[Jq[38]])),
        nE = TE(((...mE) => {
          mE[Jq[0]] = Jq[1];
          const XE = (Jq[1], rp.P)(OE, EE);
          return (XE === Jq[6] || XE === void Jq[1] ? void Jq[1] : XE.configurable) !== Jq[3] || typeof XE[Jq[126]] !== Jq[101] + Jq[102] || QE !== wE
        })),
        VE = {},
        YE = () => {
          try {
            return navigator[Jq[121] + "tSub"]
          } catch {
            return VE
          }
        },
        kE = YE(),
        rE = XE,
        ZE = rE === Jq[6] ? (() => {
          const EE = Jq[33];
          let mE = Jq[3],
            XE = EE - Jq[2];
          const uE = TextDecoder[Jq[104] + Jq[105]][Jq[106]],
            OE = function() {
              XE++, XE === EE && (Iq((() => LE(Jq[3], Jq[11]))) && (mE = Jq[11]), XE = Jq[1]);
              for (var OE = arguments[Jq[0]], pE = new Array(OE), lE = Jq[1]; lE < OE; lE++) pE[lE] = arguments[lE];
              return (Jq[1], rp[Jq[103]])(uE, this, pE)
            };
          return hE((() => {
            TextDecoder[Jq[104] + Jq[105]][Jq[106]] = OE
          })), () => mE ? Jq[4] : Lq((() => TextDecoder[Jq[104] + Jq[105]][Jq[106]] !== OE ? Jq[14] : Jq[1]))
        })() : () => Lq((() => rE[Jq[119] + Jq[120]]())),
        dE = (Jq[1], MX[Jq[115]])(),
        aE = (Jq[1], rp[Jq[57]])(Jq[6]),
        tE = (Jq[1], rp[Jq[57]])(Jq[6]);
      let Em = Jq[1],
        mm = Jq[1],
        Xm = Jq[1];
      const um = (Jq[1], rp[Jq[57]])(Jq[6]),
        Om = (Jq[1], rp[Jq[57]])(Jq[6]);
      let pm = Jq[6],
        lm = (Jq[1], rp[Jq[57]])(Jq[6]);
      const Um = (...EE) => {
          yq(EE[Jq[0]] = Jq[4], aE[Em] = EE[Jq[1]], tE[Em] = EE[Jq[2]], Em++)
        },
        Dm = EE => {
          var mE;
          return (mE = (tE[EE] ? Om : um)[aE[EE]]) !== Jq[6] && mE !== void Jq[1] ? mE : -Jq[2]
        },
        qm = (Jq[1], rp[Jq[8]])("d2lvNjQz"),
        Cm = (Jq[1], rp[Jq[8]])("amtsa2plZndu"),
        Im = [
          [(Jq[1], rp[Jq[8]])("aW9qZndlODNq"), "2"],
          [(Jq[1], rp[Jq[8]])("a3Bq"), "4"],
          [(Jq[1], rp[Jq[8]])("dXJocmZm"), "5"]
        ],
        cm = [
          [(Jq[1], rp[Jq[8]])(Jq[108] + Jq[107]), Jq[128]],
          [(Jq[1], rp[Jq[8]])(Jq[108] + "w="), "o"]
        ],
        Lm = (Jq[1], rp[Jq[8]])("eTR5bnM="),
        Mm = (Jq[1], rp[Jq[8]])("aHRleWpldA=="),
        em = (Jq[1], rp[Jq[8]])("c2RmbGpneGxmY2pr"),
        Am = [
          [(Jq[1], rp[Jq[8]])("a3NhZmR1"), Jq[57]],
          [(Jq[1], rp[Jq[8]])("ZGZnYWFzZGFz"), Jq[114]],
          [em, Jq[111]],
          [(Jq[1], rp[Jq[8]])("bGFzZWRraGFz"), Jq[8]],
          [(Jq[1], rp[Jq[8]])("cW16ZjhrM24="), Jq[19]]
        ],
        Pm = [
          [Lm, Jq[109]],
          [Mm, Jq[110]],
          [(Jq[1], rp[Jq[8]])("bmI3ZnEy"), Jq[37]]
        ],
        om = (Jq[1], rp[Jq[8]])("bGtxM20="),
        Jm = (Jq[1], rp[Jq[8]])("bWtxN3" + Jq[107]),
        Tm = ["mk:tw", "mk:jf"],
        ym = ((...EE) => {
          EE[Jq[0]] = Jq[1];
          try {
            return EE[Jq[37]] = Jq[5], (EE[Jq[37]] = OE[(Jq[1], rp[Jq[8]])("V2ViU29ja2V0")]) === Jq[6] || EE[Jq[37]] === void Jq[1] ? void Jq[1] : EE[Jq[37]][Jq[104] + Jq[105]]
          } catch {
            return Jq[5]
          }
        })(),
        bm = ["send", "close", "addEventListener", "removeEventListener", Jq[117] + Jq[116] + Jq[111]],
        Hm = ["onmessage", "onopen", "onclos" + Jq[28], "onerro" + Jq[57]];
      let hm = Jq[3];
      const jm = (...EE) => {
          EE[Jq[0]] = Jq[1];
          const XE = mE();
          XE === Jq[6] || hm || (hm = TE((() => {
            if (ym !== Jq[5] && (Jq[1], rp.R)(XE) !== ym) return Jq[11];
            for (let EE = Jq[1]; EE < bm[Jq[0]]; EE++)
              if ((Jq[1], rp[Jq[103]])(rp[Jq[112]], XE, [bm[EE]])) return Jq[11];
            for (let EE = Jq[1]; EE < Hm[Jq[0]]; EE++)
              if (XE[Hm[EE]] !== Jq[6] && XE[Hm[EE]] !== Jq[5]) return Jq[11];
            return Jq[3]
          })))
        },
        zm = (Jq[1], rp[Jq[8]])("RXZlbnQ=");
      let Qm = pu[Jq[113]][Jq[130]],
        Sm = Jq[1];
      const im = () => Sm++ === Jq[13] ? (Sm = Jq[1], LE(Jq[3]) ? pu[Jq[115]].CheckFuncHit : Jq[1]) : Jq[1],
        sm = (Jq[1], rp[Jq[57]])(Jq[6]),
        Rm = uE[Jq[0]];
      for (let DE = Jq[1]; DE < Rm; DE++) {
        const EE = (Jq[1], rp[Jq[103]])(rp.gb, uE, [DE]);
        sm[DE] = EE >= 99 && EE <= Jq[87] ? EE : Jq[1]
      }
      const Bm = (...EE) => {
          return EE[Jq[0]] = Jq[4], typeof EE[Jq[1]] === Jq[101] + Jq[102] && (Jq[1], rp[Jq[103]])(rp.Y, EE[Jq[2]], [(mE = EE[Jq[1]], (0, rp.n)(rp.C, mE, []))]) !== Jq[6];
          var mE
        },
        fm = new RegExp("^function dispatchEvent\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        Km = new RegExp("^function now\\(\\) \\{\\s*\\[native code\\]\\s*\\}$", ""),
        gm = [
          [Aq["Dispat" + Jq[116] + Jq[111]], () => !Bm(EventTarget[Jq[104] + Jq[105]][Jq[117] + Jq[116] + Jq[111]], fm)],
          [Aq.PerformanceNow, () => !Bm(performance[Jq[118]], Km)],
          [Aq.DateNow, () => !Bm(Date[Jq[118]], Km)]
        ],
        Wm = (Jq[1], rp[Jq[57]])(Jq[6]);
      let xm = Jq[1];
      const Nm = (Jq[1], rp[Jq[57]])(Jq[6]),
        Fm = {
          stackCheck: (...EE) => {
            yq(EE[Jq[0]] = Jq[1], EE[Jq[19]] = Jq[6]);
            const mE = Iq((() => (EE[Jq[19]] = cE(Jq[11]), EE[Jq[19]] !== Jq[6])));
            var XE, uE;
            return EE[Jq[19]] !== Jq[6] && ME === Jq[6] && (XE = EE[Jq[19]][Jq[31]], uE = EE[Jq[19]][Jq[32]], ME = PD(tD(XE, uE))), mE
          },
          [Jq[119] + Jq[120]]: (...EE) => {
            EE[Jq[0]] = Jq[1];
            const mE = ZE();
            if (mE === Jq[4]) return Jq[4];
            if (zE[qm]) return Jq[7];
            const XE = Lq((() => OE[Cm] ? Jq[12] : Jq[1]));
            return XE !== Jq[1] ? XE === Jq[12] ? Jq[12] : Jq[1] : mE === cq ? Jq[1] : mE === Jq[14] ? Jq[14] : (bE(), uE = Function[Jq[104] + Jq[105]], pE = Jq[125], lE = (...EE) => (EE[Jq[0]] = Jq[2], EE[Jq[1]].writable !== Jq[11]), Iq((() => {
              const EE = Object.getOwnPropertyDescriptor(uE, pE);
              return void 0 !== EE && lE(EE)
            })) ? Jq[55] : Jq[1]);
            var uE, pE, lE
          },
          indexPassReplaced: vE,
          [Jq[121] + "tSubChanged"]: (...EE) => {
            if (EE[Jq[0]] = Jq[1], kE === VE || GE) return Jq[3];
            const mE = YE();
            return mE !== VE && mE !== kE
          },
          held: (...EE) => {
            yq(EE[Jq[0]] = Jq[1], EE[Jq[19]] = Rm);
            for (let mE = Jq[1]; mE < gm[Jq[0]] + xm; mE++) {
              const XE = mE < gm[Jq[0]] ? gm[mE] : Wm[mE - gm[Jq[0]]];
              XE[Jq[1]] < EE[Jq[19]] && TE(XE[Jq[2]]) && (EE[Jq[19]] = XE[Jq[1]])
            }
            return EE[Jq[19]] < Rm ? sm[EE[Jq[19]]] : Jq[1]
          },
          zq: () => dE ? MX[Jq[8]] : Jq[63],
          [Jq[122] + Jq[123] + "Subs"]: () => {
            const EE = DE[Jq[103]].XM[Jq[122] + Jq[123]];
            return typeof EE === Jq[124] && EE > Jq[1] ? EE > Jq[95] ? Jq[95] : EE : Jq[1]
          },
          ["getCom" + Jq[137]]: () => {
            var EE;
            Em = Jq[1];
            for (let XE = Jq[1]; XE < RE; XE++) Um(sE[XE], Jq[11]);
            for (let XE = Jq[1]; XE < Im[Jq[0]]; XE++) zE[Im[XE][Jq[1]]] && Um(Im[XE][Jq[2]], Jq[11]);
            const mE = Lq((() => Cq(atob[Jq[125]](), CE) ? Jq[1] : Jq[2]));
            mE === Jq[2] && Um(Jq[58], Jq[11]), bE();
            const uE = mE === cq ? cq : Lq(((...EE) => {
              EE[Jq[0]] = Jq[1];
              const mE = Object.getOwnPropertyDescriptor(window, "atob");
              return mE === Jq[5] ? cq : mE[Jq[126]] !== Jq[5] ? Jq[2] : Jq[1]
            }));
            uE === Jq[2] && Um(Jq[21], Jq[11]);
            const OE = uE === cq;
            for (let XE = Jq[1]; XE < cm[Jq[0]] && !OE; XE++) zE[cm[XE][Jq[1]]] && Um(cm[XE][Jq[2]], Jq[11]);
            const pE = Em > RE;
            let lE = Jq[6];
            RE === Jq[1] && (fE > Jq[1] ? lE = BE[Jq[1]] : WE ? lE = "fp" : pE || (lE = zE[Lm] ? Jq[109] : zE[Mm] ? Jq[110] : Jq[6]));
            for (let XE = Jq[1]; XE < Am[Jq[0]] && !OE; XE++) zE[Am[XE][Jq[1]]] && Um(Am[XE][Jq[2]], Jq[11]);
            const UE = Em,
              DE = (Jq[1], sD[Jq[38]])(),
              qE = DE !== Jq[6] && (Jq[1], Zm[Jq[21]])(DE);
            qE && !OE && Um(DE, Jq[3]), nE && Um("ix", Jq[3]), iE && Um("il", Jq[3]);
            for (let XE = Jq[1]; XE < fE; XE++) Um(BE[XE], Jq[11]);
            for (let XE = Jq[1]; XE < Pm[Jq[0]]; XE++) zE[Pm[XE][Jq[1]]] && Um(Pm[XE][Jq[2]], Jq[11]);
            zE[om] && Um("mk:lk", Jq[11]);
            const cE = ((...EE) => {
              EE[Jq[0]] = Jq[2];
              for (let mE = Jq[1]; mE < Tm[Jq[0]]; mE++)
                if (EE[Jq[1]] === Tm[mE]) return Tm[mE];
              return Jq[6]
            })(zE[Jm]);
            if (cE !== Jq[6] && Um(cE, Jq[11]), XE !== Jq[6] && HE(XE.emitReplaced) === Jq[11] && Um("mk:em", Jq[11]), hm && Um("3s", Jq[3]), rp[Jq[25]] && Um("3b", Jq[3]), bE(), yE && Um("3d", Jq[3]), OE && Um("3g", Jq[3]), DE === Jq[6] || qE || Um(DE, Jq[3]), ME !== Jq[6] && Um(ME, Jq[3]), JE === Jq[6] && XE !== Jq[6]) {
              const EE = HE(XE[Jq[119] + "mMeshHitStac" + Jq[127]]);
              typeof EE === Jq[26] && (JE = aD(EE, IE, IE[Jq[0]] - Jq[2]))
            }
            JE !== Jq[6] && Um(JE, Jq[3]), eE === Jq[6] && MX[Jq[28]] !== Jq[6] && yq(eE = uq(MX[Jq[28]]), AE = Oq(MX[Jq[28]], HE((() => MX[Jq[50]] === Jq[6] ? Jq[6] : (Jq[1], rp[Jq[129]])(MX[Jq[50]]))))), eE !== Jq[6] && Um(eE, Jq[3]), AE !== Jq[6] && Um(AE, Jq[3]), PE === Jq[6] && typeof MX[Jq[57]] === Jq[26] && yq(PE = Uq(MX[Jq[57]]), oE = Dq(MX[Jq[57]], HE((() => MX[Jq[128]] === Jq[6] ? Jq[6] : (Jq[1], rp[Jq[129]])(MX[Jq[128]]))))), PE !== Jq[6] && Um(PE, Jq[3]), oE !== Jq[6] && Um(oE, Jq[3]);
            const LE = function(EE, mE) {
              if (null === EE) return null;
              let XE = "";
              for (let uE = RD(EE, "://") + 3; uE < EE.length && "/" !== EE[uE]; uE++) XE += EE[uE];
              return jD(XE, mE)
            }(MX[Jq[30]], MX.l);
            if (LE !== Jq[6] && Um(LE, Jq[3]), Em === Jq[1]) return Jq[6];
            if (lE === Jq[6] && tE[Jq[1]] && !qD(aE[Jq[1]]))
              for (let XE = Jq[2]; XE < UE; XE++)
                if (tE[XE] && qD(aE[XE])) {
                  const EE = aE[XE];
                  for (let mE = XE; mE > Jq[1]; mE--) yq(aE[mE] = aE[mE - Jq[2]], tE[mE] = tE[mE - Jq[2]]);
                  yq(aE[Jq[1]] = EE, tE[Jq[1]] = Jq[11]);
                  break
                } let TE = Jq[1],
              hE = lE === Jq[6] ? Jq[1] : UE;
            if (hE > Jq[1] && DE !== Jq[6] && qE && !OE) {
              for (let EE = hE; EE > Jq[1]; EE--) yq(aE[EE] = aE[EE - Jq[2]], tE[EE] = tE[EE - Jq[2]]);
              yq(aE[Jq[1]] = DE, tE[Jq[1]] = Jq[3], TE = Jq[2], hE++)
            }
            let jE = Jq[1];
            if (mm++ % Jq[4] === Jq[2])
              for (let XE = Jq[2]; XE < Em; XE++) Dm(XE) < Dm(jE) && (jE = XE);
            const QE = aE[jE];
            (tE[jE] ? Om : um)[QE] = Xm++;
            const SE = jE >= TE && jE < hE;
            if (!tE[jE] || QE === lE || jE === Jq[1] && !SE) return QE === Jq[111] ? function(EE) {
              let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1 / 0;
              if ("string" !== typeof EE) return "t";
              const XE = AD(EE, 0);
              if (null === XE || EE.length - XE.where > 200) return "t";
              let uE = "";
              for (let qE = XE.where; qE < EE.length; qE++) uE += EE[qE];
              if (!ID(uE)) return "t";
              let OE = 2;
              for (let qE = 0; qE < EE.length;) {
                const mE = cD(EE, qE);
                OE += LD(EE, qE, mE), qE += mE
              }
              if (OE <= mE) return `t ${EE}`;
              const pE = CD(EE),
                lE = mE - 2 - (EE.length - pE);
              if (lE < XE.where) return "t";
              const UE = MD(EE, pE, lE);
              let DE = "t ";
              for (let qE = 0; qE < UE; qE++) DE += EE[qE];
              for (let qE = pE; qE < EE.length; qE++) DE += EE[qE];
              return DE
            }(zE[em], 62) : QE;
            const KE = (EE = lE) !== Jq[6] && EE !== void Jq[1] ? EE : aE[Jq[1]];
            return KE !== pm && yq(pm = KE, lm = (Jq[1], rp[Jq[57]])(Jq[6])), lm[QE] ??= (gE = QE, `~${function(EE){return EE.length<2?EE:":"===EE[1]?EE[0]:EE[0]+EE[1]}(KE)}~${gE}`);
            var gE
          }
        };
      let wm = pu[Jq[113]][Jq[130]];
      const Gm = () => Qm !== pu[Jq[113]][Jq[130]] ? Qm : wm;
      let nm = Jq[1],
        Vm = Jq[4],
        Ym = Jq[1],
        km = Jq[1];
      return {
        checks: Fm,
        checkEvent: (...EE) => {
          EE[Jq[0]] = Jq[2];
          try {
            const mE = OE[zm];
            if (typeof mE === Jq[101] + Jq[102] && !(EE[Jq[1]] instanceof mE) && !(Jq[1], rp.H)(EE[Jq[1]])) return Qm = pu[Jq[113]].NotEvent, Jq[1];
            if (EE[Jq[1]].isTrusted === Jq[3]) return Jq[1];
            let XE = Jq[1];
            for (const uE in EE[Jq[1]]) XE++;
            return XE < Jq[45] ? (Qm = pu[Jq[113]]["FewPropertie" + Jq[114]], Jq[1]) : im()
          } catch {}
          return Jq[1]
        },
        checkPadCall: () => {
          try {
            return im()
          } catch {
            return Jq[1]
          }
        },
        usedProp: Gm,
        watchHeld: (...EE) => {
          yq(EE[Jq[0]] = Jq[4], EE[Jq[19]] = Jq[5]);
          const mE = hE((() => {
              EE[Jq[19]] = EE[Jq[2]]()
            })),
            XE = EE[Jq[1]] in Nm ? Nm[EE[Jq[1]]] : Nm[EE[Jq[1]]] = xm++;
          Wm[XE] = [EE[Jq[1]], () => !mE || EE[Jq[2]]() !== EE[Jq[19]]]
        },
        KI: (...EE) => {
          EE[Jq[0]] = Jq[1];
          const mE = vE();
          return ((...EE) => {
            if (yq(EE[Jq[0]] = Jq[2], EE[Jq[132]] = Jq[5], EE[-Jq[133]] = Jq[5]), XE !== Jq[6]) {
              const mE = HE(XE.yq),
                uE = "v3" === mE ? Jq[7] : "v5" === mE ? Jq[13] : "v6" === mE ? Jq[14] : Jq[4];
              uE !== Jq[4] && (Vm = uE);
              const OE = HE(XE["inbuil" + Jq[135] + Jq[136]]);
              typeof OE === Jq[124] && OE >= Jq[1] && OE <= Jq[131] && (OE | Jq[1]) === OE && (Ym = OE), yq(EE[Jq[132]] = HE(XE.reflectApplyHit), EE[-Jq[133]] = HE(XE.definerHit))
            }
            const mE = EE[Jq[1]] ? Jq[77] : "11" === EE[-Jq[133]] ? Jq[131] : "13" === EE[-Jq[133]] ? Jq[79] : EE[Jq[132]] !== Jq[5] && EE[Jq[132]] !== Jq[6] ? Jq[4] : "10" === EE[-Jq[133]] ? Jq[45] : "12" === EE[-Jq[133]] ? Jq[84] : Jq[1];
            mE !== Jq[1] && (km = mE)
          })(mE), nm++ % 10 === Jq[1] && (jm(), Iq((() => !Cq(OE[pE][Jq[125]][Jq[125]](), CE))) && (wm = wm === pu[Jq[113]][Jq[134]] ? pu[Jq[113]][Jq[134]] : pu[Jq[113]].Fr), Iq((() => !Cq(OE[pE][Jq[125]](), CE))) && (wm = pu[Jq[113]][Jq[134]])), {
            flags: mE ? pu[Jq[115]].Butto : Jq[1],
            values: [
              [pu[Jq[114]].PhysicsVersion, Vm],
              [pu[Jq[114]]["Inbuil" + Jq[135] + Jq[136]], Ym],
              [pu[Jq[114]]["AltCom" + Jq[137]], km],
              [pu[Jq[114]]["ProbeUsedPro" + Jq[128]], Gm()]
            ]
          }
        }
      }
    };
    const bq = "[bloxd-wasm-client]";
    (0, aX.s)(wl.M);
    const Hq = "bloxdWasmDownloadFailed",
      hq = Ju.c,
      jq = "boot",
      zq = "playSources",
      Qq = "wasmBuild",
      Sq = "bloxd-wasm-playable-legacy",
      iq = 1048576,
      sq = 8 * iq,
      Rq = 1006,
      Bq = 1e3,
      fq = "You lost connection to the server.",
      Kq = "general:lostConnection",
      gq = 1048576,
      Wq = 5e3,
      xq = 100,
      Nq = [2e3, 1e4, 3e4],
      Fq = 3e4,
      wq = 1500;
    let Gq = null,
      vq = null,
      nq = !1,
      Vq = !1,
      Yq = !1,
      kq = null,
      rq = null,
      Zq = null,
      dq = null,
      aq = null,
      tq = null,
      EC = null;
    const mC = new class {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now();
        this.master = EE, this.soundOn = mE, this.now = XE, this.player = null, this.local = [], this.stopped = !1
      }
      get loaded() {
        return null !== this.player
      }
      get queued() {
        return this.local.length
      }
      preload(EE) {
        var mE;
        this.stopped || (null === (mE = this.player) || void 0 === mE || mE.preload(EE))
      }
      endSession() {
        var EE, mE;
        null === (EE = this.player) || void 0 === EE || EE.liftMuffle(), null === (mE = this.player) || void 0 === mE || mE.cancelPreload(), this.freeSounds()
      }
      freeSounds() {
        var EE;
        null === (EE = this.player) || void 0 === EE || EE.freeSoundsAfterGame()
      }
      load(EE) {
        if (null !== this.player || this.stopped) return;
        this.player = EE, EE.setMaster(this.master, this.soundOn);
        const mE = this.now(),
          XE = this.local;
        this.local = [];
        for (const OE of XE)
          if (!(OE.stopped || !OE.loop && mE - OE.at >= 300)) try {
            this.start(OE, EE, mE)
          } catch (uE) {
            console.error("[bloxd-wasm-client] a queued sound wouldn't start", uE)
          }
      }
      start(EE, mE, XE) {
        const {
          name: uE,
          pos: OE,
          ear: pE,
          maxHearDist: lE,
          refDistance: UE,
          loop: DE,
          fade: qE
        } = EE, CE = mE.playGame(uE, mu(EE, XE), OE, pE, lE, UE, DE);
        if (EE.sound = CE, 1 !== EE.rate && CE.rate(EE.rate), null !== EE.panner && CE.setPannerAttr(EE.panner), null !== EE.moved && CE.setPosition(EE.moved), null !== EE.muffle && CE.setMuffle(EE.muffle), null !== qE && XE - qE.at < qE.ms) {
          const mE = Eu(this.master);
          mE > 0 ? CE.fade(0, EE.volume * mE, qE.at + qE.ms - XE) : CE.setRelativeVolume(EE.volume)
        }
      }
      onAudioEvent(EE, mE, XE, uE) {
        var OE, pE;
        return null === (OE = null === (pE = this.player) || void 0 === pE ? void 0 : pE.onAudioEvent(EE, mE, XE, uE)) || void 0 === OE || OE
      }
      applyListener(EE) {
        var mE;
        null === (mE = this.player) || void 0 === mE || mE.applyListener(EE)
      }
      playGame(EE, mE, XE, uE, OE, pE, lE) {
        if (this.stopped) return tX.c;
        if (this.player) return this.player.playGame(EE, mE, XE, uE, OE, pE, lE);
        const UE = this.now();
        this.local = this.local.filter((EE => !EE.stopped && (EE.loop || UE - EE.at < 300)));
        const DE = {
          name: EE,
          volume: Eu(mE),
          fade: null,
          pos: XE && [XE[0], XE[1], XE[2]],
          ear: uE && [uE[0], uE[1], uE[2]],
          maxHearDist: OE,
          refDistance: pE,
          loop: lE,
          rate: 1,
          panner: null,
          moved: null,
          muffle: null,
          at: UE,
          stopped: !1,
          sound: null
        };
        this.local.push(DE);
        const qE = {
          stop: () => {
            var EE;
            return DE.stopped = !0, null === (EE = DE.sound) || void 0 === EE || EE.stop(), qE
          },
          fade: (EE, mE, XE) => {
            if (DE.sound) return DE.sound.fade(EE, mE, XE), qE;
            const uE = Eu(this.master),
              OE = Eu(uE > 0 ? mE / uE : mE > 0 ? DE.volume : 0),
              pE = this.now(),
              lE = mu(DE, pE);
            return DE.volume = OE, DE.fade = XE > 0 && lE !== OE ? {
              from: lE,
              at: pE,
              ms: XE
            } : null, qE
          },
          rate: EE => (DE.sound ? DE.sound.rate(EE) : DE.rate = EE, qE),
          getVolume: () => DE.sound ? DE.sound.getVolume() : DE.volume * Eu(this.master),
          getRelativeVolume: () => DE.sound ? DE.sound.getRelativeVolume() : DE.volume,
          setRelativeVolume: EE => (DE.sound ? DE.sound.setRelativeVolume(EE) : (DE.volume = Eu(EE), DE.fade = null), qE),
          setPannerAttr: EE => (DE.sound ? DE.sound.setPannerAttr(EE) : DE.panner = {
            ...EE
          }, qE),
          setPosition: EE => (DE.sound ? DE.sound.setPosition(EE) : DE.moved = [EE[0], EE[1], EE[2]], qE),
          setMuffle: EE => (DE.sound ? DE.sound.setMuffle(EE) : DE.muffle = EE, qE)
        };
        return qE
      }
      setMaster(EE, mE) {
        var XE;
        this.master = EE, this.soundOn = mE, null === (XE = this.player) || void 0 === XE || XE.setMaster(EE, mE)
      }
      stop() {
        var EE;
        this.stopped = !0, null === (EE = this.player) || void 0 === EE || EE.stopAll();
        for (const mE of this.local) mE.stopped = !0;
        this.local = []
      }
      resume() {
        this.stopped = !1
      }
    }((0, eX.d)(), !0);
    let XC = {
        wasm: "unknown",
        client: String(Fm.d)
      },
      uC = null,
      OC = !1,
      pC = () => {};

    function lC() {
      return new Promise((EE => {
        pC = mE => {
          OC = !0, EE(mE)
        }
      }))
    }
    let UC = lC(),
      DC = () => {};
    const qC = new Promise((EE => {
      DC = EE
    }));
    let CC, IC = null,
      cC = null,
      LC = null,
      MC = null;
    const eC = function(EE) {
      let {
        load: mE,
        coreReady: XE,
        prestartWorldgen: uE,
        markLoaded: OE
      } = EE;
      const pE = new Set,
        lE = function(EE, XE) {
          let uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          return mE(EE).then((() => {
            uE() && OE({
              atMs: performance.now(),
              by: XE
            })
          }))
        };
      return {
        ahead: (EE, mE) => {
          const OE = lE(EE, "ahead", mE);
          pE.add(OE), OE.catch((() => {})).finally((() => {
            pE.delete(OE)
          })), XE().then((XE => {
            null !== XE && mE() && uE(EE)
          }))
        },
        forJoin: EE => {
          const mE = lE(EE, "join");
          return 0 === pE.size ? mE : mE.catch((() => lE(EE, "join")))
        }
      }
    }({
      load: EE => (0, Em.m)(mC, EE),
      coreReady: () => UC,
      prestartWorldgen: AC,
      markLoaded: eE.r
    });

    function AC(EE) {
      var mE;
      (function(EE) {
        const mE = (0, Mu.Ab)(EE);
        return "greenville" === mE ? !(0, Mu.ub)(EE) : "classic" !== mE ? tU.has(mE) : !(0, wm.k)(EE) && !ED.has((0, Mu.ub)(EE))
      })(EE) && (null === (mE = LC) || void 0 === mE || mE.prestart())
    }
    let PC = null,
      oC = null,
      JC = null,
      TC = null,
      yC = null,
      bC = null,
      HC = null,
      hC = null,
      jC = null,
      zC = null,
      QC = null,
      SC = null,
      iC = null,
      sC = null,
      RC = null,
      BC = !1,
      fC = null,
      KC = null;
    async function gC() {
      const EE = KC;
      if (null !== EE) try {
        var mE, XE;
        await EE.ensure(null !== (mE = null === (XE = fC) || void 0 === XE ? void 0 : XE.joinedGlLook()) && void 0 !== mE ? mE : "classic")
      } catch (uE) {
        throw new Em.b(uE)
      }
    }
    const WC = new Set,
      xC = new Set;

    function NC(EE) {
      if (!WC.has(EE)) {
        WC.add(EE);
        for (const XE of xC) try {
          XE(EE)
        } catch (mE) {
          console.error(`${bq} a startup listener threw`, mE)
        }
      }
    }

    function FC(EE) {
      BC = !0, EE.isStopped || NC("texturesIn")
    }
    let wC = 1,
      GC = -1 / 0;
    const vC = 1 << 25;
    let nC = -1 / 0,
      VC = -1 / 0,
      YC = -1 / 0,
      kC = -1 / 0,
      rC = null,
      ZC = !1,
      dC = null,
      aC = !1,
      tC = !1,
      EI = 0,
      mI = 0,
      XI = null,
      uI = !1;
    const OI = {
      dropped: -1 / 0,
      pause: -1 / 0,
      backlog: -1 / 0
    };
    let pI = 0,
      lI = 0,
      UI = null,
      DI = null,
      qI = null,
      CI = null;
    const II = new WeakMap;
    let cI = null,
      LI = null,
      MI = !1,
      eI = null,
      AI = null,
      PI = null,
      oI = null,
      JI = null,
      TI = null,
      yI = 0;
    const bI = new Set;
    let HI = 0,
      hI = 0,
      jI = 0,
      zI = null,
      QI = null,
      SI = null,
      iI = null,
      sI = -1 / 0,
      RI = -1 / 0,
      BI = null;
    const fI = new Set;
    let KI = !1,
      gI = null;
    const WI = new Map,
      xI = new Set;
    let NI = !1,
      FI = null;
    const wI = {
      adapter: null,
      boundAtMs: null,
      indirectHangs: null,
      restoresSkipped: null
    };
    let GI = null,
      vI = null,
      nI = !1,
      VI = EE => (EE[0] !== cU.e.Board && EE[0] !== cU.e.Leaderboard || (nI = !0), [0, 0]),
      YI = () => {},
      kI = () => {},
      rI = null,
      ZI = null;
    const dI = new class {
      constructor(EE) {
        this.reached = EE, this.next = 1
      }
      observe(EE) {
        if (!(EE < this.next)) {
          for (; this.next <= EE;) this.next *= 2;
          this.reached(EE)
        }
      }
    }((EE => {
      console.warn(`${bq} chunk cancels from the server this session: ${EE}`)
    }));
    let aI = 1,
      tI = null,
      Ec = null,
      mc = null,
      Xc = null,
      uc = null,
      Oc = null,
      pc = null,
      lc = null,
      Uc = null,
      Dc = !1,
      qc = !1,
      Cc = 0;
    const Ic = new class {
      constructor() {
        this.join = null, this.marked = 0
      }
      take(EE, mE) {
        let {
          activated: XE,
          joining: uE,
          joined: OE
        } = mE;
        if (null !== XE && XE !== this.join && (this.join = XE, this.marked = 0), null === this.join || (null === uE ? !OE : uE !== this.join)) return 0;
        const pE = EE & oO & ~this.marked;
        return this.marked |= pE, pE
      }
    };
    let cc = null,
      Lc = !1,
      Mc = null,
      ec = null;
    const Ac = new AO.c(new hu.e),
      Pc = new PO.b(new hu.e, {
        request: EE => requestAnimationFrame(EE),
        cancel: EE => {
          cancelAnimationFrame(EE)
        }
      }, (() => {
        Jc && (document.removeEventListener("visibilitychange", vM), window.removeEventListener("pagehide", nM))
      }));
    let oc = !1,
      Jc = !1,
      Tc = "",
      yc = null;
    const bc = new class {
      constructor(EE) {
        this.game = null, this.firstSeen = void 0, this.firstSeen = !EE
      }
      get watching() {
        return null !== this.game
      }
      joined(EE) {
        this.firstSeen ? EE !== this.game && (this.game = null) : null !== EE && (this.firstSeen = !0, this.game = EE)
      }
      frame(EE, mE) {
        const XE = this.game;
        return null === XE ? null : EE === XE ? (this.game = null, null) : function(EE) {
          const mE = lu.eb.PlayerBound | lu.fb.PlayerChunk;
          return (EE & mE) === mE
        }(mE) ? (this.game = null, XE) : null
      }
    }(JO.i);
    let Hc = null,
      hc = !1,
      jc = !1;
    const zc = new class {
        constructor(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nX.g;
          this.DI = EE, this.hidden = mE, this.countdown = null, this.stuckJoins = 0, this.NO = null, this.restoringShown = !1, this.published = null
        }
        join(EE) {
          this.end(), this.countdown = new nX.b(15e3, (() => {
            this.countdown = null, this.stuckJoins++, this.show(this.stuckJoins > 2 ? "reload" : "retry")
          }), (() => this.hidden() || !EE()))
        }
        shown() {
          this.stuckJoins = 0, this.end()
        }
        end() {
          var EE;
          null === (EE = this.countdown) || void 0 === EE || EE.stop(), this.countdown = null, this.show(null)
        }
        restoring(EE) {
          this.restoringShown = EE, this.show(this.NO)
        }
        show(EE) {
          this.NO = EE;
          const mE = this.restoringShown ? null : EE;
          mE !== this.published && (this.published = mE, this.DI(mE))
        }
      }((EE => {
        DE.n.DI(eE.g, EE)
      })),
      Qc = new class {
        constructor(EE) {
          this.DI = EE, this.lossPending = !1, this.undrawnSinceMs = null, this.lastFrameMs = 0, this.shown = !1, this.held = !1, this.watched = new WeakSet
        }
        isShown() {
          return this.shown
        }
        deviceLost() {
          this.lossPending = !0
        }
        watch(EE, mE) {
          this.watched.has(EE) || (this.watched.add(EE), EE.addEventListener("webglcontextlost", (() => {
            mE() && this.deviceLost()
          })), EE.addEventListener("webglcontextrestored", (() => {
            mE() && (this.lossPending = !1)
          })))
        }
        frame(EE, mE, XE) {
          (0, bX.d)(EE) && (this.lossPending = !1);
          const uE = XE - this.lastFrameMs;
          this.lastFrameMs = XE, this.lossPending && mE && (0, bX.i)(EE) ? (null === this.undrawnSinceMs || uE > 1e3) && (this.undrawnSinceMs = XE) : this.undrawnSinceMs = null, this.show(this.held || null !== this.undrawnSinceMs && XE - this.undrawnSinceMs >= 2e3)
        }
        hold(EE) {
          this.held = EE, this.show(EE || this.shown)
        }
        stop() {
          this.held = !1, this.lossPending = !1, this.undrawnSinceMs = null, this.show(!1)
        }
        show(EE) {
          EE !== this.shown && (this.shown = EE, this.DI(EE))
        }
      }((EE => {
        DE.n.DI(eE.p, EE), zc.restoring(EE)
      })),
      Sc = new class {
        constructor(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => performance.now();
          this.AI = EE, this.now = mE, this.lostAtMs = null, this.asked = !1, this.lastRestore = null, this.watched = new WeakSet
        }
        watch(EE, mE) {
          this.watched.has(EE) || (this.watched.add(EE), EE.addEventListener("webglcontextlost", (() => {
            mE() && this.contextLost()
          })), EE.addEventListener("webglcontextrestored", (() => {
            mE() ? this.contextRestored() : (this.take(), this.lastRestore = null)
          })))
        }
        frame(EE, mE) {
          (0, bX.i)(EE) && mE && null !== this.lostAtMs && this.now() - this.lostAtMs >= 1e3 && (this.asked = !0)
        }
        contextLost() {
          null === this.lostAtMs && (this.lostAtMs = this.now(), this.asked = !1)
        }
        unheldRestore(EE) {
          const mE = this.lastRestore;
          return null !== mE && EE - mE.atMs < 3e4 ? mE : null
        }
        contextRestored() {
          const EE = this.take();
          if (null === EE) this.lastRestore = null;
          else {
            var mE, XE;
            const uE = this.unheldRestore(EE.lostAtMs);
            this.lastRestore = {
              atMs: this.now(),
              firstLostAtMs: null !== (mE = null === uE || void 0 === uE ? void 0 : uE.firstLostAtMs) && void 0 !== mE ? mE : EE.lostAtMs,
              asked: null !== (XE = null === uE || void 0 === uE ? void 0 : uE.asked) && void 0 !== XE && XE || EE.asked
            };
            const OE = EE.asked ? "restore_context" : "natural";
            this.AI(`webgl_restored_${OE}_${EE.delay}`, `WebGL2 context restored (${OE}, wasm${(0,jX.h)()})`)
          }
        }
        gaveUp() {
          const EE = this.take();
          if (null !== EE) {
            var mE;
            const XE = this.unheldRestore(EE.lostAtMs),
              uE = null === XE ? EE.delay : (0, hX.l)(this.now() - XE.firstLostAtMs),
              OE = EE.asked || null !== (mE = null === XE || void 0 === XE ? void 0 : XE.asked) && void 0 !== mE && mE ? "restore_tried" : "restore_untried";
            this.AI(`webgl_rejoin_${OE}_${uE}`, `WebGL2 context not restored: rejoining (wasm${(0,jX.h)()})`)
          }
          this.lastRestore = null
        }
        take() {
          const EE = this.lostAtMs;
          return null === EE ? null : (this.lostAtMs = null, {
            lostAtMs: EE,
            delay: (0, hX.l)(this.now() - EE),
            asked: this.asked
          })
        }
      }(ku.reportRenderRecovery),
      ic = new class {
        constructor(EE) {
          var mE, XE, uE, OE;
          this.deps = EE, this.firstLostAtMs = null, this.lastLostAtMs = 0, this.heldReload = null, this.generation = 0, this.watched = new WeakSet, this.pageHideWatched = !1, this.storage = void 0, this.now = void 0, this.wallNow = void 0, this.setTimer = void 0, this.storage = null !== (mE = EE.storage) && void 0 !== mE ? mE : nE.j, this.now = null !== (XE = EE.now) && void 0 !== XE ? XE : performance.now.bind(performance), this.wallNow = null !== (uE = EE.wallNow) && void 0 !== uE ? uE : Date.now, this.setTimer = null !== (OE = EE.setTimer) && void 0 !== OE ? OE : (EE, mE) => {
            setTimeout(EE, mE)
          }
        }
        watch(EE, mE) {
          this.watched.has(EE) || (this.watched.add(EE), EE.addEventListener("webglcontextlost", (() => {
            mE() && this.lost()
          })), EE.addEventListener("webglcontextrestored", (() => {
            this.restored()
          })), this.pageHideWatched || (this.pageHideWatched = !0, window.addEventListener("pagehide", (() => {
            this.pageHide()
          })), document.addEventListener("visibilitychange", (() => {
            this.pageHide(!document.hidden)
          }))))
        }
        lost() {
          const EE = this.now();
          null === this.firstLostAtMs && (this.firstLostAtMs = EE, this.writeMarker({
            lostAt: this.wallNow()
          })), this.lastLostAtMs = EE, null === this.heldReload && this.generation++
        }
        restored() {
          if (null === this.firstLostAtMs || null !== this.heldReload) return;
          const EE = this.now(),
            mE = ++this.generation;
          this.setTimer((() => {
            mE === this.generation && this.end("restored", EE)
          }), 3e4)
        }
        reload(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
          if (null !== this.heldReload) return;
          if (null === this.firstLostAtMs && (mE ? this.lastLostAtMs = this.now() : this.lost()), this.deps.probe()) return this.end("cleared_reload"), void EE();
          this.heldReload = EE, this.deps.hold(!0);
          const XE = ++this.generation,
            uE = () => this.lastLostAtMs + oX.b + 5e3,
            OE = () => {
              this.setTimer(pE, Math.max(0, Math.min(5e3, uE() - this.now())))
            },
            pE = () => {
              XE === this.generation && (this.deps.probe() ? this.release("cleared_reload", EE) : this.now() >= uE() ? this.release("gave_up", EE) : OE())
            };
          OE()
        }
        releaseNow() {
          null !== this.heldReload && this.release("gave_up", this.heldReload)
        }
        forget() {
          null !== this.firstLostAtMs && this.clear()
        }
        pageHide() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
          if (null === this.firstLostAtMs) return;
          const mE = (0, sX.h)(this.storage);
          null !== mE && this.writeMarker(EE ? {
            lostAt: mE.lostAt
          } : {
            ...mE,
            leftAt: this.wallNow()
          })
        }
        release(EE, mE) {
          this.end(EE), mE()
        }
        end(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.now();
          const XE = this.firstLostAtMs;
          if (this.clear(), null !== XE) {
            const {
              code: uE,
              message: OE
            } = (0, sX.j)(EE, mE - XE);
            this.deps.AI(uE, OE)
          }
        }
        clear() {
          this.firstLostAtMs = null, this.generation++, null !== this.heldReload && (this.heldReload = null, this.deps.hold(!1)), this.storage.removeItem(sX.e)
        }
        writeMarker(EE) {
          this.storage.setItem(sX.e, EE)
        }
      }({
        AI: ku.reportRenderRecovery,
        probe: () => RX("rust_webgl1" === (0, wl.M)()),
        hold: EE => {
          Qc.hold(EE)
        }
      });
    let sc = !1,
      Rc = !0,
      Bc = null,
      fc = null,
      Kc = 0,
      gc = !1,
      Wc = !1,
      xc = null,
      Nc = null,
      Fc = null,
      wc = !1,
      Gc = null,
      vc = 0;

    function nc() {
      if (null === tI) return null;
      const {
        canvas: EE,
        element: mE,
        backend: XE
      } = tI, uE = {
        canvas: mE,
        renderer: dX.e[XE]
      };
      return EE === mE ? uE : {
        ...uE,
        contextEvents: EE,
        noVideo: "the game canvas was transferred to an OffscreenCanvas (iOS mid frames)",
        backing: EE
      }
    }

    function Vc() {
      return Zq ??= Promise.all([XE.e(208), XE.e(104), XE.e(119), XE.e(296), XE.e(281), XE.e(189), XE.e(280), XE.e(110), XE.e(279), XE.e(58), XE.e(188), XE.e(340), XE.e(339), XE.e(83)]).then((() => XE(53950))).then((EE => (rq = EE, Object.assign(globalThis, {
        bloxdPreviewPage: EE.pagePreviews()
      }), EE)), (EE => {
        throw Zq = null, EE
      })), Zq
    }

    function Yc() {
      return kq ??= XE.e(81).then((() => XE(54766))).catch((EE => {
        throw kq = null, new Em.b(EE)
      })), kq
    }
    class kc {
      constructor() {
        this.client = "wasm", this.host = null
      }
      open(EE) {
        return null !== this.host ? EE(this.host) : Vc().then((mE => (this.host ??= new mE.WasmPreviewHost(mE.pagePreviews()), EE(this.host))))
      }
      openMob(EE) {
        return this.open((mE => mE.openMob(EE)))
      }
      openPet(EE) {
        return this.open((mE => mE.openPet(EE)))
      }
      openMobLineup(EE) {
        return this.open((mE => mE.openMobLineup(EE)))
      }
      openCharacter(EE, mE) {
        return this.open((XE => XE.openCharacter(EE, mE)))
      }
    }

    function rc() {
      Yq || (Yq = !0, il.e.setHost(new kc), (0, au.i)(), Hl.g.setFollower(IM), Object.assign(globalThis, {
        bloxdPreviews: il.e
      }))
    }

    function Zc() {
      Vc().then((EE => {
        EE.pagePreviews().prefetch()
      }), (() => {}))
    }

    function dc() {
      let EE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      if (Vq) return;
      Vq = !0, sc = "play" === (arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : "shell"), Rc = !sc, console.info(`${bq} starting`), sc && !(0, ju.d)(window.location.pathname) || wM(), nq || (nq = !0, (0, eE.lb)(new kX(HL, RL, nc)), (0, LE.q)(new rX), (0, eE.ib)(new ZX((() => performance.now() - GC))), (0, eE.bb)()), sc && DE.n.subscribe("appManagerUpdated|gameState", bL), rc(), (0, ku.setCrashScreen)(Ue), (0, cl.g)(), (0, MX.m)();
      let mE = null;
      try {
        mE = oq("cblch87d3f6", (() => {
          var EE, mE;
          return null !== (EE = null === (mE = IC) || void 0 === mE ? void 0 : mE.ws) && void 0 !== EE ? EE : null
        }), EE, "gchlkzoyps")
      } catch (uE) {
        console.error(`${bq} probes`, uE)
      }
      const XE = function() {
        const EE = (0, Vp.n)(),
          mE = (0, Vp.i)();
        let XE = !1;
        return uE => {
          EE && !XE && (XE = !0, (0, ku.reportStaleBuildReload)(EE, mE, uE))
        }
      }();
      LM(), sc || function() {
        const EE = function(EE) {
          var mE;
          const XE = new URLSearchParams(EE),
            uE = XE.get("game");
          return uE ? {
            game: uE,
            lobby: null !== (mE = XE.get("lobby")) && void 0 !== mE ? mE : null
          } : null
        }(window.location.search);
        if (EE) return (0, wm.k)(EE.game) && LM().request(), void mL(EE.game, EE.lobby);
        const mE = new URLSearchParams(window.location.search).get("ws");
        if (!mE) return;
        UC.then((EE => {
          EE && async function(EE, mE) {
            try {
              await (0, Em.h)(EE), eI = WL(new WebSocket(mE)), null !== eI && hl.e.setGame(null), tc()
            } catch (uE) {
              console.error(`${bq} ?ws=${mE} did not attach`, uE)
            }
          }(EE, mE)
        }))
      }(), xc = mE, ac(mE, XE)
    }

    function ac(EE, mE) {
      (async function(EE) {
        var mE, uE, OE, pE, lE, UE;
        vc > 0 && (iE = vc, sE = performance.now(), HE = null, hE = null, zE = "previews", QE = null, SE = !1, (0, ku.setCrashCoreRecycles)(vc));
        if ("undefined" === typeof WebAssembly) return tL("noWebAssembly", "unsupported", "This browser has no WebAssembly"), null;
        const qE = (0, wl.db)();
        let CE = await (0, wl.Z)();
        if (mM(CE) && (0, mX.g)(XM, Date.now(), mX.d)) {
          const EE = uM(CE, qE),
            mE = await async function(EE) {
              let {
                decline: mE,
                detail: XE,
                details: uE
              } = EE;
              console.warn(`${bq} ${XE}: waiting for a WebGL context`);
              const OE = performance.now(),
                pE = await Vl({
                  sleep: (EE, mE) => (0, IX.b)(EE, mE).catch((() => {})),
                  repick: async () => {
                    const EE = await (0, wl.fb)();
                    return mM(EE) ? null : {
                      gL: EE
                    }
                  },
                  showScreen: EE => {
                    const XE = (0, fm.m)("blockedAfterLoss" === mE ? "graphicsLost" : "noContext");
                    return xm({
                      ...XE,
                      cancel: sc ? XE.cancel : null
                    }, EE)
                  }
                }),
                lE = String(Math.round(performance.now() - OE));
              if (null === pE.picked) {
                const EE = pE.gaveUp ? "waited" : "left";
                return (0, ku.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "gaveUp",
                  tries: pE.tries,
                  detail: `${XE}; ${EE}`,
                  details: {
                    ...uE,
                    waitedMs: lE
                  }
                }), pE.gaveUp ? {
                  gaveUp: !0
                } : ((0, ym.h)("/"), null)
              }
              const {
                gL: UE
              } = pE.picked;
              if (!(0, Ju.x)(UE)) {
                var DE;
                const EE = null !== (DE = null === UE || void 0 === UE ? void 0 : UE.backend) && void 0 !== DE ? DE : "none";
                (0, ku.reportLoadRecovery)({
                  step: "noContext",
                  outcome: "recovered",
                  tries: pE.tries,
                  detail: XE,
                  details: {
                    ...uE,
                    backend: EE,
                    waitedMs: lE
                  }
                }), null !== UE && (0, wl.bb)(UE.backend)
              }
              return pE.picked
            }(EE);
          if (null === mE) return null;
          if ("gaveUp" in mE) return (0, ku.setCrashBackend)("unsupported"), tL("browser", EE.decline, EE.detail, {
            ...EE.details,
            afterWait: "true"
          }), null;
          CE = mE.gL
        }
        const IE = await async function(EE, mE) {
          const XE = (0, Ju.x)(EE) ? uM(EE, mE) : null;
          if (null === XE || void 0 === XE || !XE.retries) return EE;
          console.warn(`${bq} ${XE.detail}: picking again in ${EM} ms`), await new Promise((EE => {
            setTimeout(EE, EM)
          }));
          const uE = await (0, wl.fb)();
          if (!(0, Ju.x)(uE)) {
            var OE;
            (0, ku.reportNoBackendRetry)("reprobed", XE.decline, XE.detail, {
              ...XE.details,
              backend: null !== (OE = null === uE || void 0 === uE ? void 0 : uE.backend) && void 0 !== OE ? OE : "none"
            }), null !== uE && (0, wl.bb)(uE.backend)
          }
          return uE
        }(CE, qE);
        if ((0, ku.setCrashBackend)((0, Ju.x)(IE) ? "unsupported" : null !== (mE = null === IE || void 0 === IE ? void 0 : IE.backend) && void 0 !== mE ? mE : "none"), (0, Ju.x)(IE)) return function(EE) {
          let {
            decline: mE,
            detail: XE,
            details: uE,
            retries: OE
          } = EE;
          if (OE && (0, EX.k)()) return (0, ku.reportNoBackendRetry)("reload", mE, XE, uE), void lM(`${XE}, again after ${EM} ms`);
          tL("browser", mE, XE, OE ? {
            ...uE,
            afterReload: String(EX.r)
          } : uE)
        }(uM(IE, qE)), null;
        if ((0, YO.k)("render")) try {
          const {
            startRenderDebug: EE
          } = await Promise.all([XE.e(104), XE.e(65)]).then((() => XE(7608)));
          EE(IE)
        } catch (wm) {
          console.warn("The render debug topic didn't load", wm)
        }
        if ((0, YO.k)("renderlite")) try {
          const {
            startRenderLite: EE
          } = await Promise.all([XE.e(337), XE.e(66)]).then((() => XE(54777)));
          Xc = EE(IE)
        } catch (wm) {
          console.warn("The renderlite debug topic didn't load", wm)
        }
        if ((0, YO.k)("stall")) try {
          const {
            startStallDebug: EE
          } = await XE.e(75).then((() => XE(54780)));
          uc = EE()
        } catch (wm) {
          console.warn("The stall debug topic didn't load", wm)
        }
        if ((0, YO.k)("spawn")) try {
          const {
            SpawnDebug: EE
          } = await XE.e(74).then((() => XE(54786)));
          Oc = new EE({
            position: EE => {
              const mE = (0, Em.f)();
              return !(null === mE || void 0 === mE || !mE.isCoreRunning) && mE.api.readPosition(mE.api.localId, EE)
            },
            chunkLoaded: (EE, mE, XE) => {
              var uE, OE;
              return null !== (uE = null === (OE = (0, Em.f)()) || void 0 === OE ? void 0 : OE.chunks.isLoaded(EE, mE, XE)) && void 0 !== uE && uE
            }
          })
        } catch (wm) {
          console.warn("The spawn debug topic didn't load", wm)
        }
        if ((0, YO.k)("playercount")) try {
          const {
            startPlayerCountDebug: EE
          } = await Promise.all([XE.e(338), XE.e(64)]).then((() => XE(54795)));
          EE()
        } catch (wm) {
          console.warn("The playercount debug topic didn't load", wm)
        }
        if ((0, YO.k)("renderprobe")) try {
          const {
            startRenderProbe: EE
          } = await XE.e(67).then((() => XE(54804)));
          EE(IE)
        } catch (wm) {
          console.warn("The renderprobe debug topic didn't load", wm)
        }
        if ("webgl" === (null === IE || void 0 === IE ? void 0 : IE.backend) && sc && "address" !== EX.m.reason) {
          const EE = (0, Gp.c)(IE);
          null !== EE && (0, XX.h)(EE)
        }
        const cE = null !== (uE = null === IE || void 0 === IE ? void 0 : IE.backend) && void 0 !== uE ? uE : null;
        wI.adapter = null !== (OE = null === IE || void 0 === IE ? void 0 : IE.adapter) && void 0 !== OE ? OE : null, wI.boundAtMs = null, rC = null, wI.indirectHangs = null, wI.restoresSkipped = null;
        const LE = !(0, Ju.Pb)();
        GI = EE => {
          hM(EE, pu.kd.WEBGPU, SX.d.losses, pu.kd.LOST, LE, cE)
        }, null === IE || (0, Ju.O)(IE.reason) || console.info(`${bq} drawing with ${IE.backend}: ${IE.reason}`);
        const ME = (0, wl.J)();
        BE("previews"), DC(!0), (0, Em.r)((EE => {
          try {
            null !== cE && (rI = EE.startSkyFeed, qM(), function(EE) {
              var mE, XE;
              VI = EE.rasterText, PI = EE.setTextLocalPlayer, EE.setTextLocalPlayer(null !== (mE = null === (XE = AI) || void 0 === XE ? void 0 : XE.info.playerDbId) && void 0 !== mE ? mE : null), YI = EE.drainTextRerasters, kI = EE.loadTextIcons, EE.warmText((() => Dc)), EE.textChanged(nI), Dc && setTimeout(kI, 0)
            }(EE), ZI = EE.startShellAnalytics, JM())
          } finally {
            Wc || (pc = EE.followMenuPrefs({
              setSoundPrefs: fL,
              setEnvPrefs: KL,
              setUiPrefs: BL,
              setLookPrefs: gL
            }), lc = EE.watchTouchWalkKeys(Em.f))
          }
        })), (0, Em.l)(mC).catch((EE => {
          console.warn(`${bq} the game code did not load: a join asks again`, EE)
        }));
        const AE = (0, wl.r)(IE);
        AE.catch((() => {}));
        const PE = "webgl" === cE ? (0, lU.d)() : null;
        null !== PE && (0, lU.b)(PE).catch((EE => {
          console.warn(`${bq} WebGL2's ${PE} look did not download: a join asks again`, EE)
        }));
        let oE, JE;
        const TE = (0, lO.d)();
        "loading" === (0, nm.y)() && (KE(), BE("load"));
        try {
          const EE = null === cE ? null : await (await Vc()).pagePreviews().beginSession();
          oE = function(EE) {
              const mE = null !== EE && void 0 !== EE ? EE : document.createElement("canvas");
              mE.id = "wasm-game-canvas", (0, tl.r)();
              const XE = (0, YX.f)(),
                uE = (0, YX.h)(XE);
              mE.style.cssText = "position:absolute;top:0;left:0;display:block;touch-action:none;outline:none;background:#000", (0, al.h)(mE, uE), (0, YX.e)(mE, XE), mE.width = uE.bufferWidth, mE.height = uE.bufferHeight;
              const OE = document.createElement("div");
              return OE.style.cssText = "position:fixed;top:0;right:0;bottom:0;left:0;overflow:hidden", OE.append(mE), hL(OE, Rc), Bc = OE, document.body.append(OE), mE
            }(EE), JE = pp(oE, TE, "webgl" === cE, null === EE && null === (0, wl.Q)()), fc = {
              surface: JE,
              backend: cE
            }, Sc.watch(JE, me), ic.watch(JE, me),
            function(EE) {
              if (ce.has(EE)) return;
              ce.add(EE), EE.addEventListener("webglcontextlost", (() => {
                var mE;
                if (!Ie(EE)) return;
                const XE = null !== CI && ZM(),
                  uE = null === (mE = window.bloxdRenderDebug) || void 0 === mE ? void 0 : mE.vaos;
                setTimeout((() => {
                  var EE, mE, OE, pE, lE;
                  null === (EE = Xc) || void 0 === EE || EE.glContextLost(XE, uE, null !== (mE = null !== (OE = !1 === (null === (pE = dq) || void 0 === pE ? void 0 : pE.isStopped) ? dq.addDistanceInUse() : null) && void 0 !== OE ? OE : null === (lE = Ce()) || void 0 === lE ? void 0 : lE.horizontal) && void 0 !== mE ? mE : null)
                }), 0)
              }))
            }(JE);
          const mE = JE;
          Qc.watch(JE, (() => Ie(mE)))
        } catch (Gm) {
          return xE("fetch"), await Qe({
            site: Qq,
            error: Gm
          }, (() => {
            (0, ku.showUnsupported)((0, fm.p)("fetch"), aU.c.fetch, `the previews did not load: ${String(Gm)}`)
          })), null
        }
        let yE;
        KE(), BE("loading" === (0, nm.y)() ? "load" : "build");
        try {
          yE = await AE
        } catch (Gm) {
          return xE("fetch"), await Qe({
            site: Qq,
            error: Gm
          }, (() => {
            (0, ku.showUnsupported)((0, fm.p)("fetch"), aU.c.fetch, `the ${null!==cE&&void 0!==cE?cE:"client"} build did not load: ${String(Gm)}`)
          })), null
        }
        const bE = (0, wl.k)(),
          jE = !bE && !0 !== nE.j.getItem(Hq),
          RE = !bE && "loading" === (0, nm.y)();
        BE("load"), await (0, Gl.b)(yE, {
          reloadFailedDownload: jE
        }), RE && !(0, nm.M)() && await (0, Gl.b)(yE, {
          reloadFailedDownload: jE
        });
        let gE = !1,
          WE = !1;
        const NE = (0, nm.q)();
        if (!(0, nm.M)() && ("compile" === NE || "instantiate" === NE) && (0, nm.I)()) {
          const EE = (0, nm.f)();
          console.warn(`${bq} the wasm client did not ${NE} here (${EE}): loading it again`);
          const mE = await async function(EE) {
            let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vl,
              XE = !1,
              uE = 0;
            for (const OE of mE) {
              if (!EE.retryable()) break;
              if (EE.outOfMemory() && (XE = !0, "spent" === EE.stepDownMemory())) return {
                recovered: !1,
                tries: uE,
                outOfMemory: XE,
                spent: !0
              };
              if (await EE.sleep(OE), uE++, await EE.retry()) return {
                recovered: !0,
                tries: uE,
                outOfMemory: XE,
                spent: !1
              }
            }
            return XE ||= EE.outOfMemory(), {
              recovered: !1,
              tries: uE,
              outOfMemory: XE,
              spent: !1
            }
          }({
            sleep: EE => (0, IX.b)(EE),
            outOfMemory: () => (0, Du.e)((0, nm.m)()),
            retryable: nm.I,
            stepDownMemory: () => "instantiate" !== (0, nm.q)() || !UM() || (0, vu.s)() ? "none" : "halve" === (0, vu.p)() ? "halved" : "spent",
            retry: Gl.f
          });
          gE = mE.outOfMemory, WE = mE.spent;
          const {
            tries: XE,
            recovered: uE
          } = mE, OE = uE ? EE : (0, nm.f)();
          (0, ku.reportLoadRecovery)({
            step: "load",
            stage: NE,
            oom: gE,
            outcome: uE ? "recovered" : "gaveUp",
            tries: XE,
            detail: OE
          })
        }
        HE ??= performance.now();
        const FE = XC;
        if (!(0, nm.M)()) {
          (0, nm.K)() && "compile" !== NE && "instantiate" !== NE && nE.j.setItem(Hq, !0);
          const EE = (0, nm.q)();
          if (xE("instantiate" === EE || null === EE ? `instantiate_${fE((0,nm.m)())}` : EE), "call" === EE) le({
            site: Hu.q,
            error: (0, nm.m)(),
            header: null
          }, FE);
          else {
            const mE = null !== EE && void 0 !== EE ? EE : "instantiate",
              XE = () => {
                (0, ku.showUnsupported)((0, fm.p)(mE), aU.c[mE], (0, nm.f)())
              },
              uE = "compile" === NE || "instantiate" === NE ? NE : EE;
            if ("compile" === uE || "instantiate" === uE) {
              const EE = gE || (0, Du.e)((0, nm.m)());
              if (sc && (EE && UM() ? !WE && "spent" !== (0, vu.p)(Date.now(), !0) : (0, EX.k)())) {
                const mE = (0, nm.f)();
                return (0, ku.reportLoadReload)((0, fm.p)(uE), aU.c[uE], mE), lM(`the wasm client ${EE?"ran out of memory to":"did not"} ${uE} here (${mE})`), null
              }(0, ku.showUnsupported)(EE ? "memory" : (0, fm.p)(uE), aU.c[uE], (0, nm.f)())
            } else if ("fetch" === mE) {
              const EE = [yE.url().href, am.h.url().href];
              await Qe({
                site: Qq,
                error: (0, nm.f)(),
                urls: EE
              }, (() => {
                XE()
              }))
            } else XE()
          }
          return null
        }
        0 === vc && (0, Ym.P)(yE.url()) && (0, ku.reportUnstreamedCoreLoad)();
        const wE = (0, nm.C)();
        let vE, VE = FE;
        BE("core");
        try {
          VE = {
            ...FE,
            wasm: wE.Hc()
          };
          const {
            lL: EE
          } = yE.bindings, mE = EE.eZ();
          if (mE !== pu.L) return xE("core_other"), le({
            site: Hu.b,
            error: `core ABI ${mE}, page ABI ${pu.L}`,
            header: null
          }, VE), null;
          const [XE, uE] = (0, pu.Be)();
          vE = new EE(XE, uE), Nc = vE
        } catch (Gm) {
          return xE(`core_${fE(Gm)}`), le({
            site: Hu.b,
            error: Gm,
            header: null
          }, VE), null
        }
        xE("ok"), XC = VE, uC = yE.bindings;
        const YE = new Hu.f(vE, nm.r, {
          onCrash: EE => {
            var mE;
            null === (mE = Xc) || void 0 === mE || mE.crashed(EE),
              function(EE, mE, XE, uE) {
                if ("webgpu" !== mE || (0, wl.g)()) return !1;
                const OE = function(EE) {
                  if (EE.site === Hu.d && (0, Ju.D)(EE.error)) return "frames_refused";
                  return EE.site === hq && (0, Ju.E)(EE.error) ? "start_failed" : null
                }(EE);
                if (null === OE) return !1;
                if (null !== (0, Ju.Fb)(OE, uE, (0, yu.e)(EE.error))) return (0, ku.countRenderLost)(OE, EE.error, wI), !1;
                return oX.L.reloaded(null, !1), (0, ku.reportRenderReload)("webgpu", "start_failed" === OE ? 0 : 1, XE, {
                  cause: OE,
                  error: EE.error,
                  context: wI,
                  session: Le(null),
                  hiddenRestores: SX.d.restored
                }), QM(), !0
              }(EE, cE, VE, LE) || le(EE, VE)
          },
          onNetEvent: HM,
          onReconnectGrace: ZL,
          onJoinPreloadEnded: rL,
          onCoreErrors: (EE, mE) => {
            var XE, uE;
            let OE, pE, lE = 0;
            if (void 0 !== EE.find((EE => {
                let {
                  code: mE
                } = EE;
                return mE === pu.W.RenderDeviceLost
              })) && ((0, wl.D)(), (0, JX.g)(), (0, dm.n)((0, oX.k)((0, AX.j)())), Qc.deviceLost(), "webgpu" === cE)) {
              const EE = (0, yu.i)(vI);
              pE = function(EE) {
                const {
                  lost: mE,
                  nowMs: XE,
                  drewAtMs: uE,
                  visibilityChangedAtMs: OE,
                  hidden: pE,
                  animationFrameAtMs: lE
                } = EE;
                let UE;
                return UE = pE ? "hidden" : null === uE ? "none" : null !== OE && OE > uE ? "shown" : bu(XE - uE), {
                  lossCause: void 0 === mE ? "none" : (0, hX.q)(!1, mE.message, "destroyed" === mE.reason),
                  lossStall: UE,
                  lossRaf: null === lE ? "none" : bu(XE - lE)
                }
              }({
                lost: EE,
                nowMs: performance.now(),
                drewAtMs: rC,
                visibilityChangedAtMs: (0, AX.i)(),
                hidden: document.hidden,
                animationFrameAtMs: Number.isFinite(kC) ? kC : null
              }), oX.L.lost(), lE = SX.d.lost(uC, null === EE || void 0 === EE ? void 0 : EE.message) ? SX.d.restored : 0, OE = lE > 0 ? `hiddenRestore${lE}` : void 0
            }
            null === (XE = Xc) || void 0 === XE || XE.coreErrors(EE);
            const UE = () => {
              (0, ku.reportCoreErrors)(EE, mE, VE, ((EE, mE) => {
                var XE, uE, OE;
                return EE === pu.W.EnvUnknownSky ? (0, ku.unknownSkyWords)(aE.d.get("skyBox")) : EE === pu.W.RenderDeviceLost ? (0, ku.deviceLossWords)(mE, wI.boundAtMs, performance.now(), lE, (0, dm.j)()) : (0, vX.H)(null === (XE = vI) || void 0 === XE ? void 0 : XE.bZ(EE, mE), null !== (uE = null === (OE = fC) || void 0 === OE ? void 0 : OE.implInJoinedGame()) && void 0 !== uE ? uE : null)
              }), OE, pE)
            };
            EE.some((EE => {
              let {
                code: mE
              } = EE;
              return mE === pu.W.EnvUnknownSky
            })) ? queueMicrotask(UE) : UE(), null === (uE = fC) || void 0 === uE || uE.coreErrors(EE)
          },
          onRenderReload: (EE, mE, XE) => {
            hM(YE, EE, mE, XE, LE, cE)
          },
          onEnvEvent: EE => {
            var mE;
            EE.kind === pu.eb.SkyImages ? null === (mE = SC) || void 0 === mE || mE.onEvent(EE.payload) : EE.kind === pu.eb.EnvLighting && (iC = 1 === EE.payload[0])
          },
          onImages: EE => {
            var mE;
            null === (mE = sC) || void 0 === mE || mE.onEvent(EE)
          },
          onModelRequest: EE => {
            var mE;
            null === (mE = jC) || void 0 === mE || mE.request(EE)
          },
          onModelTaken: (EE, mE) => {
            var XE;
            null === (XE = jC) || void 0 === XE || XE.taken(EE, mE)
          },
          onTerrainTexturesWanted: () => {
            queueMicrotask((() => {
              ! function(EE, mE) {
                const XE = EC;
                if (null === XE || EE.isStopped) return;
                XE.restore((EE => {
                  (0, ku.reportTerrainTextureFailure)(EE, mE)
                })).then((mE => {
                  !1 !== mE || EE.isStopped ? !0 === mE && console.info(`${bq} terrain textures handed over again after the renderer lost them`) : console.warn(`${bq} the terrain textures couldn't be handed over again: the terrain draws blank`)
                }))
              }(YE, VE)
            }))
          },
          onKeepAlive: EE => {
            const mE = null === CI ? void 0 : II.get(CI);
            void 0 !== mE && dp(mE, EE)
          },
          onSends: () => {
            ! function(EE) {
              const mE = performance.now();
              if (EE.forEachNetOut(tM), rM(EE), (0, Hu.J)(EE, {
                  worldgen: LC,
                  mesh: PC
                }), null !== Ec) try {
                Ec.sendsWent(EE, mE, performance.now())
              } catch (Gm) {
                bM(Gm)
              }
            }(YE)
          }
        }, "webgpu" === cE);
        if (dq = YE, null === (pE = VX.wasmNetReady) || void 0 === pE || pE.call(VX, (() => YE.isStopped ? 0 : YE.netKeptFrames)), null !== EE) {
          YE.setAntiCheatProbes(Mq(nm.r, EE.checks)), EE.watchHeld(Aq.CoreFrame, (() => YE.frame)), EE.watchHeld(Aq.GlueFrame, (() => vE.frame));
          const mE = function(EE, mE) {
            const XE = new eq(mE);
            let uE = !1;
            XE.KI(EE.KI());
            const OE = (0, rp.bb)((() => {
              XE.KI(EE.KI())
            }), Pq);
            let pE = 6 * (0, rp.S)() | 0;
            const lE = () => {
              ++pE < 6 || (pE = 0, EE.checks.stackCheck() && (uE = !0))
            };
            (0, iD.g)(lE);
            const UE = () => {
              const mE = EE.checkPadCall();
              0 !== mE && XE.setFlags(mE)
            };
            return (0, SD.i)(UE), {
              onSend: lE,
              beforeFrame: () => {
                uE && XE.originStackHit() && (uE = !1)
              },
              onEvent: mE => {
                const uE = EE.checkEvent(mE);
                XE.value(pu.s.ProbeUsedProp, EE.usedProp()), 0 !== uE && XE.setFlags(uE)
              },
              stop: () => {
                (0, rp.eb)(OE), (0, iD.d)(lE), (0, SD.g)(UE)
              }
            }
          }(EE, ((EE, mE, XE) => {
            let uE = !1;
            return Je(YE, (() => {
              uE = YE.rings.input.writeRecord(pu.Cb.AntiCheat, EE, mE, XE, 0)
            })), uE
          }));
          YE.isStopped ? mE.stop() : HC = mE
        }
        Gq = (EE, mE, XE) => YE.rings.cmd.writeCmd(EE, mE, XE), vq = EE => YE.rings.cmd.growForCmd(EE), uI = !1, qM(), (0, Em.u)(YE, {
          core: vE,
          memory: nm.r,
          staleOr: (EE, mE, XE, uE) => Qe({
            site: EE,
            error: mE
          }, XE, uE),
          reportReplayFault: (EE, mE) => {
            (0, ku.reportReplayFault)(EE, mE, XC)
          },
          reportCameraFault: EE => {
            (0, ku.reportCameraDirectorFault)(EE, XC)
          },
          audio: mC,
          options: aE.d,
          onNetEvent: HM,
          sessionInfo: EE => {
            var mE;
            return (null === (mE = AI) || void 0 === mE ? void 0 : mE.conn) === EE ? AI.info : null
          },
          onEventOverflow: TL,
          replayShaderPack: EE => {
            var mE;
            null === (mE = fC) || void 0 === mE || mE.replay(EE)
          },
          hasPackModel: EE => {
            var mE, XE;
            return null !== (null !== (mE = null === (XE = CM()) || void 0 === XE ? void 0 : XE.modelUrl(EE)) && void 0 !== mE ? mE : null)
          },
          connectionSuspended: () => {
            var EE, mE;
            return null !== (EE = null === (mE = JI) || void 0 === mE ? void 0 : mE.resume.isResuming()) && void 0 !== EE && EE
          },
          beforeWrite: () => (!aC && YE.rings.net.cursor > 0 && sM(YE, !1, "all"), !YE.isStopped),
          beforeOp: () => (!aC && YE.netWrittenSinceFrame > 0 && sM(YE, !1, "budget"), !YE.isStopped)
        }), (0, tE.G)({
          lockPointer: () => {
            if (!cp(oE)) return !1;
            try {
              Promise.resolve(oE.requestPointerLock()).catch((() => {}))
            } catch {
              return !1
            }
            return !0
          },
          unlockPointer: () => {
            (0, Bm.d)()
          },
          leaveGame: () => {
            JL()
          },
          canvas: () => oE
        }), hC = (0, tE.x)((() => {
          var EE;
          const mE = (0, Em.f)();
          null === (EE = (0, Em.q)()) || void 0 === EE || EE.followCursorAim(!0 === (null === mE || void 0 === mE ? void 0 : mE.isSessionLive) ? mE : null)
        })), UI && YE.setUiPrefs(UI);
        DI && YE.setEnvPrefs(DI);
        qI && YE.setLookPrefs(qI);
        const kE = rl ? Zl(rl.preventMovement) : null;
        kE && sL(kE);
        const rE = (0, vu.l)(),
          ZE = (0, vu.f)(YE, rE);
        yC = rE.basis, (0, LO.f)((0, tu.d)(null === ZE ? null : (0, Gu.r)(ZE), (0, tu.g)())), TC = ZE;
        const dE = rm();
        let mm = 1 / 0,
          Xm = !0,
          um = rE.shedFootprintBytes;
        const Om = new Il.c(dE, (() => vE.WL()), (EE => {
          YE.crash(Hu.k, EE)
        }));
        oC = Om, JC = Om, (0, mO.n)(Ae), null !== ZE && Om.setCeiling(Math.min((0, Il.j)(ZE), mm, (0, vu.o)()));
        if (Xm) {
          Om.setShed((EE => {
            const mE = YE.shedMemory("joinReserve" !== EE && "gcPressure" !== EE);
            return null !== mE && (null === TC || mE < TC) && (TC = mE, (0, LO.f)((0, tu.d)((0, Gu.r)(mE), (0, tu.g)()))), mE
          }), ((EE, mE, XE) => {
            1 === mE ? (0, ku.reportMemoryShed)(EE, XE, XC) : console.warn(`${bq} wasm memory: shed again (${EE}): shed ${mE}`, XE.wasmMemoryShed)
          }), (() => YE.addDistanceInUse())), Om.setShedUntilBallast();
          const EE = (0, Ju.lb)(wE),
            mE = new LU.e(um, {
              storedChunks: () => vE.sZ(),
              gpuBytes: () => {
                var mE;
                return null !== (mE = null === EE || void 0 === EE ? void 0 : EE.wZ()) && void 0 !== mE ? mE : 0
              },
              jsHeapBytes: LU.p,
              jsHeapFloorBytes: (0, LU.l)((0, OO.d)())
            });
          Om.setFootprint(mE), bU(mE), (0, Ql.h)({
            footprint: () => {
              var EE, XE;
              return null !== (EE = null === (XE = mE.last()) || void 0 === XE ? void 0 : XE.totalBytes) && void 0 !== EE ? EE : null
            },
            sheds: () => Om.shedCount
          }), (0, pO.k)("wasm", Om, Oe)
        }
        window.addEventListener("pagehide", oe), document.addEventListener("visibilitychange", gM), window.addEventListener("pagehide", WM), window.addEventListener("pagehide", SM), window.addEventListener("pagehide", iM), !1;
        const [pm, lm] = (0, du.g)(), Um = (0, Ql.c)();
        Uc = (0, tu.h)((EE => {
          const mE = (0, tu.p)(EE, (0, tu.g)());
          Um.setTarget(mE);
          const XE = (0, zl.e)(mE, Um.distanceCeiling());
          return YE.setChunkAddDistance(XE.horizontal, XE.vertical)
        }), {
          horizontal: pm,
          vertical: lm
        }), YE.setAmbientOcclusion(!0 !== nE.f.getItem("disableAmbientOcclusion")), YE.setPoseLod(!0 !== nE.f.getItem(GE.cb)), YE.setReleaseHiddenDayNight(function(EE, mE, XE) {
          return null !== XE && void 0 !== XE ? XE : "ios" === EE || "rust_webgl1" === mE
        }((0, XO.pageOperatingSystem)(), (0, wl.M)(), (0, mD.d)())), YE.setDebugLog(pu.$.Look, !0), YE.setDebugLog(pu.$.CameraSet, !0), (0, QU.startLookDebug)("wasm", {
          look: () => YE.takeDebugLog(pu.$.Look),
          cameraSets: () => YE.takeDebugLog(pu.$.CameraSet)
        }), (0, YO.k)("remesh") && (YE.setDebugLog(pu.$.Remesh, !0), Dm = () => YE.takeDebugLog(pu.$.Remesh), dU = new ZU(YU(), Dm));
        var Dm;
        const qm = function(EE, mE, XE, uE) {
          const OE = new Bp,
            pE = EE => nE.f.getItem(EE);
          OE.sync(pE, mE), (0, yX.W)();
          const lE = (0, DE.q)("customBindingsChanged", (() => {
            OE.sync(pE, mE)
          }));
          (0, yO.h)(mE);
          const UE = new Set,
            qE = (0, tE.x)((() => {
              var EE;
              UE.size > 0 && (0, bO.r)() && !0 === (null === (EE = (0, Em.f)()) || void 0 === EE ? void 0 : EE.localPlayerAlive()) && DE.n.DI("usedKeyboard")
            })),
            CE = Hp.c.heldSizer((() => (0, YX.o)(EE))),
            IE = yp(EE, mE, {
              prevents: EE => OE.prevents(EE) && !(0, bO.K)(),
              keyPressed: EE => {
                OE.moves(EE) && (UE.add(EE), (0, bO.r)() ? DE.n.DI("usedKeyboard") : JO.i && (0, bm.k)(bm.e.get("gameState")) && !(0, bO.y)() && DE.n.DI(eE.R))
              },
              keyReleased: EE => {
                UE.delete(EE)
              },
              keysReleased: () => {
                UE.clear()
              },
              resized: () => {
                Kp.h.measure(EE.getBoundingClientRect()), (0, hp.p)()
              },
              sizeCanvas: CE,
              watchRenderScale: mE => {
                const XE = (0, YX.s)(EE, mE),
                  uE = Hp.c.onRelease(mE),
                  OE = bp.b.onRelease(mE);
                return () => {
                  XE(), uE(), OE()
                }
              },
              coverHeld: () => bp.b.isHeld(),
              touchStarting: () => {
                Kp.h.measure(EE.getBoundingClientRect())
              },
              viewShown: XE,
              touchUiShown: () => bm.e.get("isTouchScreen"),
              ctrlCombosAreGames: bO.r,
              inspect: (EE, mE, XE) => {
                OE.checks(mE, XE) && uE(EE)
              },
              canLock: () => cp(EE)
            }),
            cE = (0, fu.c)(mE);
          return () => {
            lE(), qE(), (0, yO.h)(null), cE(), IE()
          }
        }(oE, ((EE, mE, XE, uE, OE) => {
          Je(YE, (() => {
            YE.rings.input.writeRecord(EE, mE, XE, uE, OE)
          })), !tC && (0, wp.d)(EE, OE) && (0, wp.c)((() => {
            dq !== YE || Wc || YE.isStopped || !dM() || sM(YE, !1, "budget", !1)
          }))
        }), (() => Rc), (EE => {
          var mE;
          null === (mE = HC) || void 0 === mE || mE.onEvent(EE)
        }));
        if (YE.isStopped) return qm(), null;
        cC = qm;
        const Cm = () => !YE.isStopped && !gc;
        if (YE.isStopped) return null;
        Fc = (0, nm.Q)((() => {
          "call" === (0, nm.q)() && YE.crash(Hu.q, (0, nm.m)())
        }));
        const Im = (0, Hu.N)(YE.rings.worker, (() => {
          sM(YE, !1, document.hidden ? "all" : "budget")
        }));
        LC = function(EE, mE, XE) {
          return Te().then((EE => {
            let {
              prefetchWorldgenWorker: mE
            } = EE;
            mE()
          }), (() => {})), new pD({
            module: (0, nm.u)(),
            decodeSettings: EE => {
              const mE = (0, Em.q)();
              if (null === mE) throw new Error("no game code to decode the world-gen seed with");
              return mE.decodeMapSettings(EE)
            },
            loadWorker: ye,
            onMapWithoutWorldgen: () => {
              be((EE => {
                let {
                  stopWorldgenWorkerPrefetch: mE
                } = EE;
                mE()
              }))
            },
            onLoadFailed: EE => {
              (0, ku.reportWorldgenLoadFailure)(EE, XC)
            },
            onWorkerLost: (EE, mE) => {
              !async function(EE, mE, XE) {
                const uE = EE === XD || EE.startsWith(uD);
                if (!uE || mE) return void XE.AI(uE);
                const OE = () => {
                  XE.AI(!0)
                };
                let pE;
                try {
                  pE = await XE.scriptUrl()
                } catch {
                  return void OE()
                }
                await XE.staleOr({
                  site: Hu.z,
                  error: new Error(`a world-gen worker's load failed (${EE}): ${pE}`),
                  urls: [pE]
                }, OE)
              }(EE, mE, {
                scriptUrl: async () => {
                  const {
                    worldgenWorkerScriptUrl: EE
                  } = await Te();
                  return EE()
                },
                staleOr: (EE, mE) => Qe(EE, mE, {
                  stillWanted: XE
                }),
                AI: mE => {
                  (0, ku.reportWorldgenWorkerLost)(EE, mE, XC, {
                    build: (0, Vp.i)(),
                    ageMs: (0, EO.H)()
                  })
                }
              })
            },
            onStartTimeout: EE => {
              (0, ku.reportWorkerStartTimeout)(Hu.z, EE, XC)
            },
            onGaveUp: EE => {
              (0, ku.reportWorldgenGaveUp)(EE, XC)
            },
            onMemoryStats: EE => {
              var mE;
              null === (mE = oC) || void 0 === mE || mE.noteWorldgen(EE)
            },
            onMemoryGone: () => {
              var EE;
              null === (EE = oC) || void 0 === EE || EE.worldgenGone()
            },
            write: (XE, uE, OE, pE, lE) => {
              Je(EE, (() => {
                EE.rings.worker.writeWorkerRecord(XE, uE, OE, 0, pE, lE) || EE.crash(Hu.z, `a world-gen record of kind ${uE} did not fit the worker-in ring`)
              })), mE()
            }
          })
        }(YE, Im, Cm), PC = function(EE, mE) {
          return new Dl({
            module: (0, nm.u)(),
            loadWorkers: async () => {
              const [{
                createMeshWorker: EE
              }, mE] = await Promise.all([XE.e(57).then((() => XE(54855))), Promise.resolve().then((() => XE(129))).then((EE => {
                let {
                  isMobile: mE
                } = EE;
                return mE()
              }), (() => !1))]);
              return {
                create: EE,
                count: (0, LX.b)(mE),
                maxKeptLightStates: mE || (0, cX.l)() ? 1 : void 0
              }
            },
            write: (XE, uE, OE, pE, lE, UE) => {
              (0, hp.m)(), Je(EE, (() => {
                EE.rings.worker.writeWorkerRecord(XE, uE, OE, pE, lE, UE) || EE.crash(Hu.n, `a meshing record of kind ${uE} did not fit the worker-in ring`)
              })), mE()
            },
            onWorkerLost: EE => {
              (0, ku.reportWorkerLost)(Hu.n, EE, XC)
            },
            onLightFault: (EE, mE) => {
              (0, ku.reportLightFault)(EE, mE, XC)
            },
            onStartTimeout: EE => {
              (0, ku.reportWorkerStartTimeout)(Hu.n, EE, XC)
            },
            onMemoryStats: (EE, mE) => {
              var XE;
              null === (XE = oC) || void 0 === XE || XE.noteMeshWorker(EE, mE)
            },
            onMemoryGone: EE => {
              var mE;
              null === (mE = oC) || void 0 === mE || mE.meshWorkerGone(EE)
            },
            fail: (mE, XE) => {
              const uE = () => {
                EE.crash(Hu.n, void 0 === XE ? mE : new Error(mE, {
                  cause: XE
                }))
              };
              void 0 !== XE ? Qe({
                site: Hu.n,
                error: XE
              }, uE) : uE()
            }
          })
        }(YE, Im), bL();
        const cm = (0, jl.o)(qX.clientSideServerUrls.staticUrl, {
            onTableFailed: EE => {
              Qe({
                site: ku.MODEL_FEED_SITE,
                error: EE
              }, (() => {}), {
                stillWanted: Cm
              })
            },
            packUrl: EE => {
              var mE, XE;
              return null !== (mE = null === (XE = CM()) || void 0 === XE ? void 0 : XE.modelUrl(EE)) && void 0 !== mE ? mE : null
            }
          }),
          Lm = function(EE, mE, XE) {
            const uE = XE => {
              var uE, OE;
              return null !== (uE = null === (OE = mE()) || void 0 === OE ? void 0 : OE.drawnUrl(XE)) && void 0 !== uE ? uE : EE.url(XE)
            };
            return (0, Hl.m)((0, Ll.l)(uE), XE)
          }(cm, (() => jC), CM),
          Mm = Um.sessionPace(),
          em = new Ll.h(Lm, (EE => {
            console.warn(`${bq} image ${EE.key.kind}:${EE.key.index}:${EE.key.word} failed`, EE.error)
          }), {
            pace: Mm
          });
        sC = em, RC = new Tl(YE, Lm, ((EE, mE) => {
          void 0 === mE ? console.warn(`${bq} ${EE}`) : cM(EE, mE)
        }));
        const Am = new bl.g(cm, function(EE, mE) {
          let uE = !1,
            OE = null,
            pE = null;
          const lE = {
              onUnavailable: (XE, uE) => {
                pE ??= Qe({
                  site: ku.MODEL_POOL_SITE,
                  error: XE,
                  urls: uE
                }, (() => {
                  (0, ku.reportModelPoolFailure)(XE, EE)
                }), {
                  stillWanted: mE
                })
              },
              onWorkerLost: mE => {
                (0, ku.reportWorkerLost)(ku.MODEL_POOL_SITE, mE, EE)
              },
              onModuleRetry: (mE, XE) => {
                (0, ku.reportModelsModuleRetry)(mE, XE, EE)
              }
            },
            UE = XE.e(59).then((() => XE(54857))).then((EE => {
              let {
                pageModelPool: mE
              } = EE;
              if (uE) return null;
              const XE = mE(lE);
              return OE = XE.unlisten, zC = XE.pool, bL(), XE.pool
            }), (EE => (uE || lE.onUnavailable(EE, void 0), null)));
          return QC = () => {
            var EE;
            uE = !0, null === (EE = OE) || void 0 === EE || EE(), zC = null
          }, (EE, mE) => UE.then((XE => {
            var uE;
            return null !== (uE = null === XE || void 0 === XE ? void 0 : XE.build(EE, mE)) && void 0 !== uE ? uE : (0, Sl.u)(EE, "the model workers did not load")
          })).then((EE => null !== pE && (0, Sl.l)(EE) ? pE.then((() => EE)) : EE))
        }(VE, Cm), (EE => {
          EE.startup ? (Xe(), Qe({
            site: ku.MODEL_FEED_SITE,
            error: EE.error,
            urls: "" === EE.url ? void 0 : [EE.url]
          }, (() => {
            (0, ku.reportModelFailure)(EE, VE)
          }))) : (0, ku.reportModelFailure)(EE, VE)
        }), {
          pace: Mm,
          onWritten: (EE, mE) => {
            em.glbWritten(EE, mE)
          },
          onTaken: (EE, mE) => {
            em.glbTaken(EE, mE)
          },
          onPackFileFailed: (EE, mE) => {
            console.warn(`${bq} the texture pack's model file ${EE} failed: the shipped one loads`, mE)
          }
        });
        jC = Am;
        const Pm = new Pl.h(YE);
        EC = Pm, Pm.swap((EE => {
          const mE = () => {
            (0, ku.reportTerrainTextureFailure)(EE, VE)
          };
          if (Dc) return void mE();
          const XE = () => !Dc,
            uE = null === EE.url ? void 0 : [EE.url];
          Qe({
            site: Hu.w,
            error: EE.error,
            urls: uE
          }, mE, {
            stillWanted: XE
          })
        })).then((EE => {
          null !== EE && (EE || YE.isStopped || console.warn(`${bq} the core refused the terrain textures: terrain draws untextured`), FC(YE))
        }));
        const om = new uu(YE, ((EE, mE) => {
          console.warn(`${bq} ${EE}`, ...void 0 === mE ? [] : [mE])
        }));
        om.feed(), null !== cE && function(EE, mE, uE, OE, pE, lE) {
          let UE = null,
            qE = null,
            CE = !1;
          const IE = {
            textures: null,
            stop: () => {
              var EE, mE;
              CE = !0, null === (EE = qE) || void 0 === EE || EE(), null === (mE = UE) || void 0 === mE || mE(), hl.e.setSettled(null), null !== uC && EL.clear(uC)
            }
          };
          tq = IE, qE = LM().follow((qE => {
            null !== qE && Promise.all([XE.e(291), XE.e(62)]).then((() => XE(54811))).then((XE => {
              let {
                PackTextures: cE
              } = XE;
              if (CE || EE.isStopped) return;
              const LE = new cE({
                feed: qE,
                terrain: mE,
                backend: uE,
                stopped: () => EE.isStopped,
                landed: () => {
                  FC(EE)
                },
                packSwapped: () => {
                  (0, Hl.i)(OE), lE.feed((() => async function(EE) {
                    const mE = null === EE ? null : await EE.averageColours;
                    return null === mE ? Ou() : Xu(mE)
                  }(LE.assets))), (0, yl.i)(LE.files()), pE.refresh().then((EE => {
                    null !== EE && console.info(`${bq} texture pack models: ${EE.resent} of ${EE.delivered} files written again, ${EE.refetched} refetched`)
                  }))
                },
                settled: (EE, mE, XE) => {
                  var uE;
                  (hl.e.setSettled({
                    state: EE,
                    files: mE
                  }), function(EE, mE, XE) {
                    const uE = null === EE.gameSource && (0, ru.h)(EE.pack);
                    if (null === mE) return;
                    const OE = (0, Yu.f)(mE.error),
                      pE = uE ? "settings" : mE.source;
                    DE.n.DI(Yu.b, {
                      failure: OE,
                      source: pE,
                      pack: Zu(EE)
                    }), (0, ku.reportTexturePackKeptOut)(pE, OE, mE.error, XE)
                  }(EE, XE, XC), null === XE) && function(EE) {
                    const mE = uC;
                    null !== mE && EL.apply(mE, EE).then((mE => {
                      mE && EE && console.info(`${bq} the texture pack's animations are in (${Object.keys(EE).length} files)`)
                    }))
                  }(null === (uE = EE.pack) || void 0 === uE ? void 0 : uE.animations)
                },
                settling: () => {
                  hl.e.setSettled(null)
                },
                warn: cM,
                maxTextureSize: () => Promise.resolve((0, Ju.Yb)(document.createElement("canvas")))
              });
              IE.textures = LE, UE = LE.start()
            }), (EE => {
              console.warn(`${bq} the texture pack's terrain didn't load: the built atlas stays`, EE)
            }))
          }))
        }(YE, Pm, cE, em, Am, om);
        const Jm = () => {
            YE.setTextureLayers("")
          },
          Hm = EE => {
            (DX ??= XE.e(76).then((() => XE(54863))).then((EE => {
              let {
                TEXTURE_NAMES: mE
              } = EE;
              return mE
            }), (EE => {
              throw DX = null, EE
            })), DX).then((EE => {
              YE.setTextureLayers(EE) || YE.isStopped || (console.warn(`${bq} the core refused the texture names: textured Boxes draw textureNotFound`), Jm())
            }), (mE => {
              if (YE.isStopped) return;
              const [XE, ...uE] = EE;
              void 0 === XE ? Qe({
                site: ku.TEXTURE_NAMES_SITE,
                error: mE
              }, (() => {
                console.warn(`${bq} the texture names didn't load, so textured Boxes draw textureNotFound`, mE), Jm()
              }), {
                stillWanted: Cm
              }) : setTimeout((() => {
                Hm(uE)
              }), XE)
            }))
          };
        if (Hm(Nq), null !== cE && !await async function(EE, mE, XE, uE, OE, pE) {
            var lE;
            const UE = (0, Ju.lb)(XE);
            if (null === UE) return EE.crash(hq, new Error(`this ${uE} build has no openRenderer`)), !1;
            let DE;
            vI = UE, (0, HX.e)(UE);
            try {
              var qE, CE, IE, cE;
              const lE = null !== (qE = null === (CE = rq) || void 0 === CE ? void 0 : CE.pagePreviews()) && void 0 !== qE ? qE : null,
                LE = null !== (IE = null === (cE = rq) || void 0 === cE ? void 0 : cE.previewModule(XE)) && void 0 !== IE ? IE : null;
              if (null === lE || null === LE) {
                null === lE || void 0 === lE || lE.endSession(!1), DE = (0, YX.f)().sampleCount, await (0, Ju.j)(mE, UE, pE, DM, DE, await OE), PX.d.noteOpened();
                const EE = (0, Ju.v)(XE);
                null === EE && console.warn(`${bq} this ${uE} build has no image registry: sky and model images won't show`), (0, Al.g)(EE)
              } else {
                (0, wl.g)() && await (0, ym.j)();
                const XE = (0, wl.N)();
                if (null !== XE) {
                  const mE = (0, yu.n)(UE),
                    uE = `${XE.why}${void 0===mE?"":` (${mE.message})`}`;
                  return EE.crash(ku.RENDER_RELOAD_SITE, XE.webgpu ? new Error(uE) : new ku.GraphicsLostError(uE)), !1
                }
                DE = await lE.bindSession(LE, mE, (async EE => (0, Ju.H)(UE, hq, pE, EE, DM, await OE)))
              }
            } catch (Gm) {
              return function(EE) {
                if (!sc || !(0, Tu.k)(EE) || (0, wl.g)()) return !1;
                if (!(0, EX.k)()) return EX.o && (EE.message += OM), !1;
                return (0, EX.u)(), (0, ku.reportGlOpenReload)(EE.message), pM(), lM(`the renderer couldn't open (${EE.message})`), !0
              }(Gm) || EE.crash(hq, Gm), !1
            }(function(EE, mE) {
              const XE = EE,
                {
                  requestCapture: uE,
                  takeCapture: OE
                } = XE;
              if ("function" !== typeof uE || "function" !== typeof OE) return;
              const pE = {
                request() {
                  uE.call(XE, mE)
                },
                take() {
                  var EE;
                  return null !== (EE = OE.call(XE)) && void 0 !== EE ? EE : null
                }
              };
              window[XU] = pE
            })(mE, DE), aI = DE, NI = !0;
            const LE = performance.now();
            return wI.boundAtMs = null !== (lE = (0, wl.Q)()) && void 0 !== lE ? lE : LE, rC = LE, wI.indirectHangs = (0, wl.H)(), wI.restoresSkipped = (0, wl.X)(), console.info(`${bq} ${uE} renderer bound at ${Math.round(LE)} ms`), !EE.isStopped
          }(YE, vE, wE, cE, ME, JE)) return null;
        KC = "webgl" === cE ? (0, lU.c)(wE) : null;
        const hm = KC;
        null !== hm && (0, UU.k)((() => hm.rT()));
        null !== KC && null !== PE && KC.ensure(PE).catch((EE => {
          console.warn(`${bq} WebGL2's ${PE} look did not load: a join asks again`, EE)
        }));
        null !== cE && null !== TE && (mc = new Dp(TE, JE !== oE, {
          runMid: EE => Wc || tC ? pu.$b.Refused : YE.renderMid(EE),
          midRefusal: EE => Wc || tC ? vC : YE.midRefusal(EE),
          inGame: () => Rc && ZM() && yM()
        }));
        if (null !== cE) {
          var jm, zm, Qm;
          (0, Zm.u)(cE);
          const EE = function(EE, mE, XE) {
            return {
              canvas: mE,
              maxTextureSize: Wl,
              SI: XE,
              resize: (EE, mE, XE) => {
                (0, yO.n)(pu.Cb.Resize, 0, EE / XE, mE / XE, (0, yO.g)(XE))
              },
              restoreSize: () => {
                const mE = (0, YX.o)(EE);
                null !== mE && (0, yO.n)(pu.Cb.Resize, 0, mE.cssWidth, mE.cssHeight, (0, yO.g)(mE.renderScale))
              },
              onFrameDrawn: EE => (xl.add(EE), () => {
                xl.delete(EE)
              })
            }
          }(oE, JE, (() => !YE.isStopped && ZM()));
          FI = EE, XE.e(275).then((() => XE(38621))).then((mE => {
            let {
              devTools: XE
            } = mE;
            YE.isStopped || XE.setHost(Fl(EE))
          }), (EE => {
            console.warn(`${bq} the developer tools didn't load: no captures this session`, EE)
          }));
          const mE = "webgpu" === cE && null !== (jm = null === IE || void 0 === IE || null === (zm = IE.adapter) || void 0 === zm ? void 0 : zm.vendor) && void 0 !== jm ? jm : null;
          tI = {
            backend: cE,
            canvas: JE,
            element: oE,
            fallbackReason: null !== (Qm = null === IE || void 0 === IE ? void 0 : IE.reason) && void 0 !== Qm ? Qm : null,
            adapterVendor: mE
          }, JM();
          try {
            (0, hp.x)(cE, JE, mE)
          } catch (Gm) {
            (0, hp.A)(), console.error(`${bq} the quality steps didn't start`, Gm)
          }
        }
        const {
          storagePullBreaks: Sm,
          splitPassBreaks: im
        } = await ME;
        im && console.warn(`${bq} split_pass_breaks on: Windows Adreno 7xx (N-103) or ?sceneDepth=off`);
        const sm = function(EE, mE, XE) {
          var uE;
          const OE = null !== (uE = null === EE || void 0 === EE ? void 0 : EE.reason) && void 0 !== uE ? uE : "none";
          return DU.has(OE) ? {
            messageKey: mE ? "shaderPack:failedWebGpuDisabledUntilRestart" : "shaderPack:failedNoWebGpu",
            noAdapter: !0
          } : "not_requested" === OE && "override" === (null === EE || void 0 === EE ? void 0 : EE.source) ? {
            messageKey: "shaderPack:failedRendererOverride",
            noAdapter: !1
          } : {
            messageKey: qU.has(OE) && !XE ? "shaderPack:failedWebGpuOff" : "shaderPack:failedNoWebGpu",
            noAdapter: !1
          }
        }(IE, (0, oX.j)(), (0, TX.d)());
        if ((0, YO.k)("webgpuloss")) {
          var Rm, Km;
          const EE = {
            backend: cE,
            reason: null !== (Rm = null === IE || void 0 === IE ? void 0 : IE.reason) && void 0 !== Rm ? Rm : null,
            source: null !== (Km = null === IE || void 0 === IE ? void 0 : IE.source) && void 0 !== Km ? Km : null,
            storagePullBreaks: Sm,
            noWebGpu: sm.messageKey
          };
          (0, zU.d)((mE => {
            mE.noteWasmPick(EE)
          }))
        }
        const gm = "webgpu" === cE || "webgl" === cE && (pU.e || (0, OU.q)());
        if (fC = (0, Tm.d)(gm ? YE : null, gm && null !== (lE = null === (UE = rq) || void 0 === UE ? void 0 : UE.pagePreviews().rc) && void 0 !== lE ? lE : null, sm, cM, IE, gm ? KC : null), Wc) return null;
        if (Om.reserveAtJoin((0, Il.h)(null !== ZE && void 0 !== ZE ? ZE : Gu.i)), YE.isStopped) return null;
        const Wm = function() {
            const EE = (0, EU.h)();
            return null === EE ? null : new mU(EE)
          }(),
          Nm = EE => {
            var mE, XE;
            if (dq === YE) {
              if (YC = VC, VC = performance.now(), ZC = !1, null !== Wm && void 0 !== Wm && Wm.skips(EE, yM())) return EI++, void requestAnimationFrame(Nm);
              if (null === (mE = mc) || void 0 === mE || mE.animationFrame(EE), null !== Ec) try {
                Ec.animationFrame(EE)
              } catch (Gm) {
                bM(Gm)
              }
              if (function(EE, mE) {
                  return mE && !Wc && !tC && dM() && ZM() && EE.framePaces(performance.now())
                }(YE, Rc)) {
                var uE;
                if (EI++, Ac.animationFrame(VC, "paced", Rc), YE.writePendingInput(), (0, tE.g)(EE, RM), TM(!1, EE), null !== Ec) try {
                  Ec.framePaced()
                } catch (Gm) {
                  bM(Gm)
                }
                return null === (uE = mc) || void 0 === uE || uE.afterAnimationFrame(EE, "paced", VC), void requestAnimationFrame(Nm)
              }
              sM(YE, Rc, "budget", !0, "animationFrame") && (Ac.animationFrame(VC, YE.lastFrameKind, Rc), (0, bX.i)(YE.lastFrameKind) && ZM() && (0, tE.g)(EE, RM), TM(Rc && hc, EE), Qc.frame(YE.lastFrameKind, Rc && ZM(), EE), Sc.frame(YE.lastFrameKind, Rc && ZM()), (0, bX.d)(YE.lastFrameKind) && oX.L.drew(), qe(YE), Om.afterFrame(), null === (XE = mc) || void 0 === XE || XE.afterAnimationFrame(EE, YE.lastFrameKind, VC), requestAnimationFrame(Nm))
            }
          },
          Fm = () => {
            requestAnimationFrame(Nm), YE.warmBeforeJoin((0, Yp.d)(null), Hu.j.Home)
          };
        ! function(EE, mE) {
          return function(EE, mE, XE) {
            return "after_answer" === XE && EE && "webgpu" !== mE
          }(EE, mE, lX.b.wasm_boot_after_matchmake_v1)
        }(sc, cE) ? Fm(): (0, OX.g)(wq).then((() => {
          Wc || YE.isStopped || Fm()
        }));
        0 === vc && function(EE) {
          if (EE.has("inputLog") && (0, fp.i)((EE => {
              let {
                action: mE,
                down: XE,
                press: uE
              } = EE;
              console.info(`${gp} input ${mE} ${XE?"down":"up"} press ${uE} at ${performance.now().toFixed(1)}`)
            })), EE.has("inputDump")) {
            const EE = [];
            Wp = EE, Object.assign(window, {
              bloxdInputDump: () => EE.join("\n")
            })
          }
        }(new URLSearchParams(window.location.search));
        return bC = function(EE) {
          let mE = null;
          const XE = () => {
              null !== mE && (clearInterval(mE), mE = null)
            },
            uE = () => {
              document.hidden ? mE ??= setInterval((() => {
                je(EE) || XE()
              }), xq) : XE()
            };
          return document.addEventListener("visibilitychange", uE), uE(), () => {
            XE(), document.removeEventListener("visibilitychange", uE)
          }
        }(YE), YE
      })(EE).then((EE => {
        var XE;
        (mE(XC), DC(null !== EE), null !== EE ? (hE = performance.now(), WE("ok"), Pc.reach("core_ready", performance.now())) : (gE(), Pc.done()), pC(EE), null === EE) ? null === (XE = rq) || void 0 === XE || XE.pagePreviews().endSession(null === (0, nm.q)()): NC("booted")
      }), (EE => {
        mE(XC), DC(!1), gE(), Pc.done(), pC(null), le({
          site: jq,
          error: EE,
          header: null
        }, XC)
      }))
    }

    function tc() {
      const EE = uC;
      null !== EE && Vc().then((mE => {
        let {
          pageBuiltInAnimationPack: XE
        } = mE;
        XE().provide(EE)
      }), (EE => {
        console.warn(`${bq} the built-in animation pack's chunk did not load: lifeforms stay in their rest pose`, EE)
      }))
    }
    const EL = new class {
      constructor(EE) {
        this.deps = EE, this.latest = 0, this.held = null
      }
      forgetInstance() {
        this.latest++, this.held = null
      }
      apply(EE, mE) {
        return this.load(EE, mE, 0)
      }
      async load(EE, mE, XE) {
        var uE;
        const OE = ++this.latest,
          pE = this.deps.compiler;
        if (void 0 === mE || null === mE || "object" !== typeof mE || 0 === Object.keys(mE).length || null === pE) return this.drop(EE), !1;
        if ((null === (uE = this.held) || void 0 === uE ? void 0 : uE.module) === EE && (0, Mu.ad)(this.held.files, mE)) return !1;
        try {
          const [XE, uE] = await Promise.all([pE(), this.deps.builtIns()]);
          if (OE !== this.latest) return !1;
          const lE = await XE(mE, ou, {
            builtIns: uE
          });
          if (OE !== this.latest) return !1;
          const UE = this.call(EE, lE);
          if (void 0 === UE) throw new Pu("the compiled animations didn't read against the built-in pack");
          return this.held = {
              module: EE,
              files: mE
            },
            function(EE) {
              for (let mE = 0; mE + 2 < EE.length; mE += 3) {
                ("error" === EE[mE] ? console.error : console.warn)(`Animation for the texture pack: ${EE[mE+1]}: ${EE[mE+2]}`)
              }
            }(UE), !0
        } catch (UE) {
          var lE;
          if (OE !== this.latest) return !1;
          this.drop(EE), 0 === XE && this.deps.warn("the texture pack's animations didn't load: lifeforms play the built-in ones", UE);
          const uE = (null !== (lE = this.deps.retryAfterMs) && void 0 !== lE ? lE : Au)[XE];
          return void 0 === uE || UE instanceof Pu || (0, eu.j)(EE) || setTimeout((() => {
            OE === this.latest && this.load(EE, mE, XE + 1)
          }), uE), !1
        }
      }
      call(EE, mE) {
        try {
          return EE.Lk(mE)
        } catch (XE) {
          throw (0, eu.l)(EE, XE), XE
        }
      }
      clear(EE) {
        this.latest++, this.drop(EE)
      }
      drop(EE) {
        const mE = this.held;
        if (this.held = null, (null === mE || void 0 === mE ? void 0 : mE.module) === EE && !(0, eu.j)(EE)) try {
          this.call(EE, null)
        } catch {}
      }
    }({
      compiler: Cu.c,
      builtIns: async () => {
        const {
          pageBuiltInAnimationPack: EE
        } = await Vc();
        return EE().whenSet()
      },
      warn: cM
    });
    async function mL(EE, mE) {
      let uE = !1;
      await XL({
        matchmake: async () => {
          const {
            guestJoinTarget: OE,
            guestJoinWithPack: pE
          } = await XE.e(155).then((() => XE(54771)));
          return uE ? OE(EE, mE, eM()) : (uE = !0, pE(EE, mE, (mE => AM(EE, mE)), eM))
        },
        onFailure: EE => {
          (0, ku.showJoinFailure)(EE, XC)
        },
        rejoin: jL,
        invalidateTrafficCode: zL
      })
    }
    async function XL(EE) {
      var mE;
      let {
        matchmake: XE,
        onFailure: OE,
        rejoin: pE,
        invalidateTrafficCode: lE,
        pageReady: UE,
        signal: DE
      } = EE;
      const qE = () => !0 === (null === DE || void 0 === DE ? void 0 : DE.aborted);
      let CE;
      null === (mE = Gc) || void 0 === mE || mE.cancel();
      const IE = hl.e.rejoinHold();
      LI = null, wM(), (0, uO.h)();
      const cE = (0, EO.jb)("wasm", ee);
      let LE = !1,
        ME = performance.now();
      try {
        if (!await qC) return {
          kind: "stopped"
        };
        if (qE()) return {
          kind: "zu"
        };
        Yc().catch((() => {}));
        let EE = await XE();
        var AE, PE;
        if (ME = performance.now(), !qE()) Me(null !== (AE = null === (PE = EE.target.session) || void 0 === PE ? void 0 : PE.gameNameWithVariation) && void 0 !== AE ? AE : null);
        const mE = () => performance.now() - EE.matchedAt <= EE.freshMs,
          uE = pL(EE.target).catch((() => {}));
        if (mE() && !qE() && (CE = new Xl(EE.target, {
            signal: DE
          })), qE()) {
          if (wc) return {
            kind: "zu"
          }
        } else pe();
        const OE = performance.now();
        let lE = () => {};
        qE() || (lE = function(EE, mE) {
          NE(), EE || SE || null !== QE && "ok" !== QE || (SE = !0, (0, eE.P)("wasm_boot_wait", performance.now(), `${zE}:${mE()}:${(0,JE.m)()}`)), RE++;
          let XE = !1;
          return () => {
            XE || (XE = !0, RE--)
          }
        }(OC, Vm.h), null === DE || void 0 === DE || DE.addEventListener("abort", lE, {
          once: !0
        }));
        const IE = await UC;
        if (lE(), null === DE || void 0 === DE || DE.removeEventListener("abort", lE), null === IE) return {
          kind: "stopped"
        };
        var oE;
        if (function(EE) {
            var mE, XE;
            if (TE.c.markGameEngineConstructed(), jE) return;
            jE = !0;
            const uE = Math.max(EE, null !== (mE = bE) && void 0 !== mE ? mE : EE);
            (0, yE.m)("ready", Math.max(0, (null !== (XE = HE) && void 0 !== XE ? XE : uE) - uE) / 1e3)
          }(OE), qE() || (null !== HE && null !== hE ? (0, eE.P)("wasm_core_ready", hE) : console.warn("[bloxd-wasm-client] a join found the core before boot marked its steps"), EE.target.session && AC(EE.target.session.gameNameWithVariation)), await uE, !mE() && !qE()) null === (oE = CE) || void 0 === oE || oE.rematched(), EE = await XE(), ME = performance.now();
        if (qE()) return {
          kind: "zu"
        };
        const cE = await async function(EE) {
          var mE, XE, uE;
          let {
            signal: OE,
            rejoin: pE = null,
            early: lE,
            pageReady: UE
          } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
          if (null !== OE && void 0 !== OE && OE.aborted) throw new DOMException("the join was left", "AbortError");
          const DE = (qE = QI, CE = performance.now(), null !== qE && CE - qE < vp);
          var qE, CE;
          QI = null;
          const IE = new AbortController,
            cE = null !== (mE = null === (XE = EE.session) || void 0 === XE ? void 0 : XE.gameNameWithVariation) && void 0 !== mE ? mE : null;
          Me(cE), qL({
            controller: IE,
            game: cE
          }), SI = null, null === (uE = BI) || void 0 === uE || uE.abort(), BI = null, KI = !1, gI = null, WI.clear();
          const LE = () => {
            (0, CX.n)(IE, (0, CX.h)(OE))
          };
          null === OE || void 0 === OE || OE.addEventListener("abort", LE, {
            once: !0
          }), pe();
          try {
            var ME, AE, PE, oE, JE, TE, yE, bE, HE;
            const mE = await UC;
            if (null === mE || mE.isStopped || Wc) throw new Error("no core is running to join a game with");
            const XE = (0, Yp.d)(null !== (ME = null === (AE = EE.session) || void 0 === AE ? void 0 : AE.gameNameWithVariation) && void 0 !== ME ? ME : null);
            let uE = uL(null !== (PE = null === lE || void 0 === lE ? void 0 : lE.answered()) && void 0 !== PE ? PE : null);
            if (mE.warmBeforeJoin(XE, Hu.j.Play, uE), EE.session && null !== fC) {
              const mE = await UL(fC.join(EE.session.gameNameWithVariation), IE.signal);
              if ((0, YO.k)("webgpuloss")) {
                const XE = EE.session.gameNameWithVariation,
                  uE = fC.couldntRunInJoinedGame();
                (0, zU.d)((EE => EE.noteWasmJoin(XE, mE, uE)))
              }
              if (null !== mE) throw new Tm.b(mE)
            } else null !== fC && await UL(fC.joinWithoutGame(), IE.signal);
            mE.setAmbient((jE = UO.shaderPackPage.presetLabel(!0 === (null === (oE = fC) || void 0 === oE ? void 0 : oE.runsInJoinedGame())), IO({
              flagOn: (0, DO.f)(),
              forced: (0, DO.h)(),
              gpuOff: (0, qO.b)(),
              mobile: "undefined" !== typeof window && (0, XO.isMobile)(),
              preset: jE,
              debug: (0, DO.e)(),
              tier: (0, DO.j)(),
              armB: (0, DO.b)()
            })));
            const [, , , {
              joinRoom: OE
            }] = await UL((0, pX.b)(Promise.all([(0, Em.h)(mE), pL(EE), null === UE || void 0 === UE ? void 0 : UE(), Yc(), gC()]), IE.signal), IE.signal), qE = EE.session, CE = qE ? {
              ...iL,
              attachSocket: mE => {
                const XE = WL(mE, EE.endpoint);
                var uE;
                null !== XE && (AI = {
                  conn: XE,
                  info: qE
                }, null === (uE = PI) || void 0 === uE || uE(qE.playerDbId));
                return XE
              }
            } : iL, cE = (0, pX.c)(IE.signal), LE = {
              ...CE,
              attachSocket: EE => (cE(), CE.attachSocket(EE)),
              seatTaken: EE => {
                const OE = uL(EE);
                cI === IE && OE !== uE && (uE = OE, mE.warmBeforeJoin(XE, Hu.j.Play, OE))
              }
            }, hE = await OE(LE, EE, {
              signal: IE.signal,
              early: lE
            }).finally(cE).catch((EE => {
              throw function(EE) {
                if (!(EE instanceof Im.e)) return EE;
                if ("roomError" === EE.stage && null !== gI) return OL(new Im.e(EE.message, EE.stage, EE.code, gI), EE);
                const mE = "closed" === EE.stage && null !== iI ? WI.get(iI.conn) : void 0;
                return void 0 === mE ? EE : OL(new Im.e(EE.message, EE.stage, mE.code, null, EE.socketOpened), EE)
              }(EE)
            }));
            if (cI !== IE) throw hE.leave(), new DOMException("the join was left", "AbortError");
            AL(hE), (0, Ql.c)().join(), null === (JE = PC) || void 0 === JE || JE.newGame();
            const zE = function(EE, mE) {
              var XE, uE;
              const {
                session: OE
              } = EE, pE = void 0 === OE ? EE.joinOptions.lobbyName : OE.lobbyName;
              return {
                endpoint: EE.endpoint,
                game: null !== (XE = null === OE || void 0 === OE ? void 0 : OE.gameNameWithVariation) && void 0 !== XE ? XE : EE.roomName,
                lobby: String(null !== pE && void 0 !== pE ? pE : null),
                sessionId: mE,
                postCookies: null !== (uE = EE.postCookies) && void 0 !== uE ? uE : null
              }
            }(EE, hE.seat.sessionId);
            II.set(hE, zE), tp(zE);
            const QE = performance.now(),
              SE = {
                conn: hE.conn,
                rejoin: pE,
                game: null !== (TE = null === (yE = EE.session) || void 0 === yE ? void 0 : yE.gameNameWithVariation) && void 0 !== TE ? TE : "",
                joinedAt: QE,
                rejoinedAt: DE ? QE : null,
                overflow: null
              };
            oI = SE,
              function(EE, mE) {
                VL();
                const XE = {
                  endpoint: mE,
                  roomId: EE.seat.room.roomId,
                  heldConn: 0,
                  dropCode: 0,
                  pendingHold: null,
                  resume: new Nu({
                    reconnect: (EE, mE, uE) => async function(EE, mE, XE, uE) {
                      const {
                        roomId: OE,
                        roomToken: pE
                      } = kL(EE, mE), lE = dq;
                      if (null === lE || lE.isStopped || Wc) throw new Error("no core is running to resume the game on");
                      const {
                        resumeRoom: UE
                      } = await UL(Yc(), XE), DE = {
                        ...iL,
                        attachSocket: mE => JI !== EE || 0 === EE.heldConn ? (mE.close(), null) : WL(mE, EE.endpoint, !0)
                      };
                      return UE(DE, EE.endpoint, OE, pE, {
                        signal: XE,
                        onAttached: uE
                      })
                    }(XE, EE, mE, uE),
                    releaseSeat: EE => {
                      !async function(EE, mE) {
                        const {
                          roomId: XE,
                          roomToken: uE
                        } = kL(EE, mE);
                        try {
                          const {
                            leaveHeldSeat: mE
                          } = await Yc();
                          await mE(EE.endpoint, XE, uE)
                        } catch (OE) {
                          console.warn(`${bq} the held seat of a game left while it reconnected couldn't be released`, OE)
                        }
                      }(XE, EE)
                    },
                    isLive: () => JI === XE && null !== oI && !Wc,
                    kF: EE => {
                      zI = EE, nL()
                    },
                    onReconnected: EE => {
                      ! function(EE) {
                        const mE = CI;
                        if (null !== mE && mE !== EE) {
                          const XE = II.get(mE);
                          void 0 !== XE && II.set(EE, XE), yc === mE && (yc = EE),
                            function(EE, mE) {
                              wX === EE && (wX = mE)
                            }(mE, EE), mE.detach()
                        }
                        AL(EE)
                      }(EE)
                    },
                    onGaveUp: (EE, mE) => {
                      ! function(EE, mE, XE) {
                        var uE, OE;
                        console.warn(`${bq} gave up reconnecting (${XE.reason}, ${XE.attempts} attempts)`, XE.lastError), (0, ku.reportReconnectGaveUp)(XE, XC);
                        const pE = null !== (uE = null === (OE = oI) || void 0 === OE ? void 0 : OE.rejoin) && void 0 !== uE ? uE : null;
                        YL(EE, "gaveUp"), oL();
                        const lE = {
                          code: EE.dropCode,
                          name: null,
                          reason: fq,
                          canReconnect: !mE,
                          automaticallyReconnect: !1,
                          requiresRefresh: !1
                        };
                        SL(lE, mE ? null : pE, !1, {
                          reasonKey: Kq,
                          canPlayAgain: mE
                        })
                      }(XE, EE, mE)
                    }
                  })
                };
                JI = XE, null !== TI && TI.conn === EE.conn && XE.resume.onInitialInfo(TI)
              }(hE, EE.endpoint), performance.mark(dl.e), null === (bE = uc) || void 0 === bE || bE.joined(), null === (HE = Oc) || void 0 === HE || HE.joined(), (0, eE.P)("wasm_joined", QE), Pc.reach("joined", QE), mE.warmBeforeJoin(new Uint32Array, Hu.j.Joined), setTimeout((() => {
                CI === hE && (0, eE.t)()
              }), 0), tc(), console.info(`${bq} joined ${EE.roomName} as ${hE.seat.sessionId} at ${Math.round(performance.now())} ms`);
            const iE = SI;
            SI = null, null !== iE && yL(SE, iE.mask, iE.frames);
            const sE = WI.get(hE.conn);
            return WI.clear(), void 0 !== sE && (AL(null), QL(hE.conn, sE.code, sE.reason)), hE
          } finally {
            var hE;
            null === OE || void 0 === OE || OE.removeEventListener("abort", LE), cI === IE && eL(CI, null), (null === (hE = iI) || void 0 === hE ? void 0 : hE.join) === IE && (iI = null)
          }
          var jE
        }(EE.target, {
          signal: DE,
          rejoin: pE(EE.target),
          early: CE,
          pageReady: UE
        });
        return LE = !0, {
          kind: "joined",
          game: cE
        }
      } catch (sE) {
        if (sE instanceof DOMException && "AbortError" === sE.name || qE()) return {
          kind: "zu"
        };
        if (Wc) return {
          kind: "stopped"
        };
        if (KI && (KI = !1, await lE().catch((EE => {
            console.warn(`${bq} the cached traffic code could not be dropped`, EE)
          }))), !wc && null === await UC) return {
          kind: "stopped"
        };
        if (sE instanceof Tm.b) return OE(sE, performance.now() - ME), {
          kind: "failed",
          error: sE,
          reloading: !1
        };
        const EE = sE instanceof Im.e && sE.code === uE.e.outdatedVersion.code,
          mE = () => null === CI,
          XE = await Qe({
            site: ku.JOIN_SITE,
            error: sE,
            outdated: EE
          }, (() => {
            OE(sE, performance.now() - ME)
          }), {
            stillWanted: mE
          });
        return {
          kind: "failed",
          error: sE,
          reloading: XE
        }
      } finally {
        var iE;
        LE || cE.end(), hl.e.releaseHold(IE);
        const EE = null === (iE = CE) || void 0 === iE ? void 0 : iE.release();
        EE && (0, ku.reportUnusedSeat)(EE, XC)
      }
    }

    function uL(EE) {
      return EE ? function(EE, mE) {
        const XE = EE.room.metadata;
        if ("object" !== typeof XE || null === XE || !("lightingOverride" in XE)) return;
        const uE = XE.lightingOverride;
        return "boolean" === typeof uE ? uE : null === uE ? mE : void 0
      }(EE, bm.e.get("clientEscMenuOptions").enableLighting) : void 0
    }

    function OL(EE, mE) {
      return EE.stack = mE.stack, EE
    }

    function pL(EE) {
      return EE.session ? eC.forJoin(EE.session.gameNameWithVariation) : Promise.resolve()
    }

    function lL(EE, mE) {
      eC.ahead(EE, mE)
    }

    function UL(EE, mE) {
      return (0, CX.x)(mE), new Promise(((XE, uE) => {
        const OE = () => {
          uE((0, CX.h)(mE))
        };
        mE.addEventListener("abort", OE, {
          once: !0
        }), EE.then((EE => {
          mE.removeEventListener("abort", OE), XE(EE)
        }), (EE => {
          mE.removeEventListener("abort", OE), uE(EE)
        }))
      }))
    }

    function DL() {
      qL(null, arguments.length > 0 && void 0 !== arguments[0] && arguments[0])
    }

    function qL(EE) {
      var mE, XE, uE;
      let OE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      var pE;
      (null !== CI && ML(), KM(null === EE ? "left" : "replaced"), null === EE && Pc.done(), null === (mE = Oc) || void 0 === mE || mE.left(), function() {
        const EE = JI;
        null !== EE && YL(EE, "left")
      }(), null === IC || IC.left) || (IC.left = !0, null === (pE = (0, Em.f)()) || void 0 === pE || pE.socketLeft(), (0, LE.s)({
        websocketUrl: null
      }));
      cI && (0, CX.n)(cI, new DOMException("the join was left", "AbortError")), oL(null !== EE), null === (XE = fC) || void 0 === XE || XE.leave();
      const lE = CI;
      null !== EE && hl.e.setGame(EE.game), eL(null, null !== (uE = null === EE || void 0 === EE ? void 0 : EE.controller) && void 0 !== uE ? uE : null), (0, Ql.c)().leave(OE), null === lE || void 0 === lE || lE.leave(), null === EE && (cL = !0, LL()), PL(0), (0, uX.g)()
    }

    function CL() {
      return null !== dq && 0 !== (dq.headerWord(lu.W.LoadSteps) & lu.eb.PlayerBound) && dM() && !Qc.isShown()
    }

    function IL() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
      const mE = performance.now();
      return (0, iu.l)(EE, mE - sI, mE - RI)
    }
    let cL = !1;

    function LL() {
      const EE = dq;
      !cL || tC || Rc || (cL = !1, Wc || null === EE || EE.isStopped || EE.releaseLeftGame())
    }

    function ML() {
      if (null !== Ec) try {
        Ec.joinedGameChanging()
      } catch (EE) {
        bM(EE)
      }
    }

    function eL(EE, mE) {
      null !== mE && mE !== cI && (jc = document.hidden), null === EE ? zc.end() : null === CI && zc.join(CL), EE !== CI && ML(), CI = EE, cI = mE, bc.joined(EE), null === CI && null === cI || (cL = !1), null === CI && null === cI && hl.e.setGame(void 0)
    }

    function AL(EE) {
      eL(EE, cI)
    }

    function PL(EE) {
      const mE = dq;
      return null !== Gq && !Wc && null !== mE && !mE.isStopped && (!!Gq(Im.h, 0, (0, Im.z)(EE)) && (uI = !0, 0 === EE || tC || sM(mE, !1, "all"), !0))
    }

    function oL() {
      var EE, mE;
      arguments.length > 0 && void 0 !== arguments[0] && arguments[0] || (0, EO.k)();
      const XE = null !== (EE = null === (mE = oI) || void 0 === mE ? void 0 : mE.overflow) && void 0 !== EE ? EE : null;
      oI = null, null !== XE && (0, ku.reportEventOverflow)(XE, XC)
    }

    function JL() {
      null !== CI || null !== cI ? DL(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) : xL()
    }

    function TL(EE, mE) {
      console.warn(`${bq} the event buffer refused records in ${mE} frames (categories ${EE})`), Wc || (null !== oI ? yL(oI, EE, mE) : null !== cI && function(EE, mE, XE) {
        var uE;
        const OE = function(EE, mE) {
          return null === EE ? "drop" : EE.activated ? "keep" : 0 !== (mE & lu.J.NetSession) ? "fail" : "drop"
        }((null === (uE = iI) || void 0 === uE ? void 0 : uE.join) === EE ? iI : null, mE);
        "keep" === OE ? SI = {
          mask: mE,
          frames: XE
        } : "fail" === OE && (0, CX.n)(EE, new Error("the join's net session was lost to an event overflow"))
      }(cI, EE, mE))
    }

    function yL(EE, mE, XE) {
      const uE = EE.overflow ??= {
        frames: 0,
        acks: 0,
        mask: 0,
        outcome: null
      };
      uE.frames += XE, uE.acks++, uE.mask |= mE;
      const OE = function(EE, mE, XE) {
        if (0 === (EE & lu.J.NetSession)) return "none";
        const uE = null !== mE.rejoinedAt && XE - mE.rejoinedAt < np;
        return null === mE.rejoin || uE ? "fail" : "rejoin"
      }(mE, EE, performance.now());
      "none" !== OE && queueMicrotask((() => {
        if (oI !== EE) return;
        const mE = "rejoin" === OE && IL();
        uE.outcome = mE ? "rejoined" : "failed", SL(function(EE, mE) {
          return {
            code: 0,
            name: "eventOverflow",
            reason: "Your game fell behind the server.",
            canReconnect: EE,
            automaticallyReconnect: mE,
            requiresRefresh: !1
          }
        }(null !== EE.rejoin, mE), EE.rejoin, mE), DL(), mE && (QI = performance.now())
      }))
    }

    function bL() {
      sc && function(EE, mE) {
        let {
          mesh: XE,
          worldgen: uE,
          modelPool: OE
        } = EE;
        "landingPage" === mE ? (null === XE || void 0 === XE || XE.stopWorkers(), null === uE || void 0 === uE || uE.stopWorker(), null === OE || void 0 === OE || OE.stopWorkers()) : ((0, bm.k)(mE) || "inGame" === mE) && (null === XE || void 0 === XE || XE.restartWorkers(), null === OE || void 0 === OE || OE.startWorkers())
      }({
        mesh: PC,
        worldgen: LC,
        modelPool: zC
      }, bm.e.get("gameState"))
    }

    function HL(EE) {
      Rc = EE, Bc && hL(Bc, EE), LL()
    }

    function hL(EE, mE) {
      EE.style.visibility = mE ? "visible" : "hidden"
    }

    function jL(EE) {
      var mE;
      const XE = EE.roomName,
        uE = null !== (mE = EE.joinOptions.lobbyName) && void 0 !== mE ? mE : null;
      return () => {
        mL(XE, uE)
      }
    }

    function zL() {
      return XE.e(155).then((() => XE(54771))).then((EE => {
        let {
          invalidateGuestTrafficCode: mE
        } = EE;
        return mE()
      })).catch((EE => {
        console.warn(`${bq} the cached traffic code could not be dropped`, EE)
      }))
    }

    function QL(EE, mE, XE) {
      var OE, pE, lE;
      let UE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      if (Wc) return;
      if ((null === (OE = oI) || void 0 === OE ? void 0 : OE.conn) !== EE) return void(null !== cI && WI.set(EE, {
        code: mE,
        reason: XE
      }));
      KM("lost");
      const DE = (null === (pE = yc) || void 0 === pE ? void 0 : pE.conn) !== EE,
        {
          rejoin: qE,
          game: CE,
          joinedAt: IE
        } = oI;
      oL(), VL();
      const cE = (0, qm.d)(mE, (0, kp.e)(EE));
      if (console.info(`${bq} the game's connection closed with code ${mE} (${null!==(lE=cE.name)&&void 0!==lE?lE:"unrecognised"})`), mE === uE.e.gameOrPluginKick.code || UE || (0, ku.reportDisconnect)(cE, XC, {
          closeReason: XE,
          sinceJoinedMs: performance.now() - IE,
          game: CE
        }), cE.requiresRefresh) {
        const EE = "outdatedVersion" === cE.name,
          XE = new Error(`the game's connection closed with code ${mE}`),
          uE = () => null === oI && null === cI;
        return void Qe({
          site: ku.JOIN_SITE,
          error: XE,
          outdated: EE
        }, (() => {
          uE() && SL(cE, null, !1)
        }), {
          stillWanted: uE
        })
      }
      const LE = cE.canReconnect ? qE : null,
        ME = null !== LE && (cE.automaticallyReconnect || DE && jc && "inactivity" === cE.name) && IL(mE);
      SL(cE, LE, ME)
    }

    function SL(EE, mE, XE) {
      var OE;
      let pE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {
        reasonKey: null,
        canPlayAgain: !1
      };
      if (gc) return;
      hl.e.unwantedLeave(XE && null !== mE && 0 === fI.size), null === (OE = BI) || void 0 === OE || OE.abort();
      const lE = new AbortController;
      BI = lE;
      const UE = null === mE ? null : () => {
        lE.signal.aborted || (lE.abort(), mE())
      };
      if (XE && null !== UE) {
        const mE = EE.code === uE.e.roomOutOfMemory.code;
        sI = performance.now(), mE && (RI = sI);
        const XE = new nX.b(iu.b, (() => {
          sI = performance.now(), mE && (RI = sI), UE()
        }));
        lE.signal.addEventListener("abort", (() => {
          XE.stop()
        }))
      }
      const DE = {
        code: EE.code,
        name: EE.name,
        reason: EE.reason,
        reasonKey: pE.reasonKey,
        reconnect: UE,
        reconnecting: XE,
        requiresRefresh: EE.requiresRefresh,
        canPlayAgain: pE.canPlayAgain
      };
      if (fI.size > 0)
        for (const uE of [...fI]) try {
          uE(DE)
        } catch (qE) {
          console.error(`${bq} an unwanted-leave listener threw`, qE)
        } else xm((0, fm.j)(EE, null !== UE, XE), lE.signal).then((mE => {
          mE && (null !== UE ? UE() : EE.requiresRefresh && (0, ym.i)())
        }))
    }
    const iL = {
      attachSocket: EE => WL(EE),
      onConnection: EE => (xI.add(EE), () => {
        xI.delete(EE)
      }),
      sendRaw: (EE, mE) => {
        const XE = IC;
        return null !== XE && XE.conn === EE && Ee(XE, mE)
      },
      leaveRoom: PL,
      closeSocket: EE => {
        var mE;
        (null === (mE = IC) || void 0 === mE ? void 0 : mE.conn) === EE && xL()
      },
      flushNet: NL
    };

    function sL(EE) {
      var mE;
      let {
        aux: XE,
        payload: uE
      } = EE;
      null === (mE = dq) || void 0 === mE || mE.queueOptions(XE, uE)
    }

    function RL(EE, mE) {
      sL(function(EE, mE) {
        return rl = EE ? {
          preventMovement: mE
        } : null, EE ? Zl(mE) : {
          aux: pu.sc.AdEnd,
          payload: kl
        }
      }(EE, mE))
    }

    function BL(EE) {
      var mE;
      UI = EE, null === (mE = dq) || void 0 === mE || mE.setUiPrefs(EE)
    }

    function fL(EE, mE) {
      mC.setMaster(EE, mE)
    }

    function KL(EE) {
      var mE;
      DI = EE, null === (mE = dq) || void 0 === mE || mE.setEnvPrefs(EE)
    }

    function gL(EE) {
      var mE;
      qI = EE, null === (mE = dq) || void 0 === mE || mE.setLookPrefs(EE)
    }

    function WL(EE) {
      var mE;
      let XE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : new URL(EE.url).origin,
        uE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
      if (EE.readyState === WebSocket.CLOSING || EE.readyState === WebSocket.CLOSED) return console.warn(`${bq} a closing or closed socket can't be attached`), null;
      const OE = dq;
      if (!OE || OE.isStopped) return console.warn(`${bq} no core is running to attach a socket to`), EE.close(), null;
      if (null === (0, Em.f)()) return console.warn(`${bq} the game has not started to attach a socket to`), EE.close(), null;
      if (wC > pu.I) return console.warn(`${bq} this core has attached all the sockets it can; reload to play on`), EE.close(), null;
      if (uI && !tC && (sM(OE, !1, "all"), OE.isStopped || Wc)) return EE.close(), null;
      xL();
      const pE = wC++;
      if (!aL(OE, "open", pE, uE ? pu.oc.Resume : 0)) return EE.close(), null;
      uE || aE.d.reset(), iI = null === cI ? null : {
        join: cI,
        conn: pE,
        activated: !1
      }, EE.binaryType = "arraybuffer";
      const lE = new Fu((() => {
          ! function(EE, mE) {
            if (IC !== mE || EE.isStopped || null === GL(mE, Rq)) return;
            mE.detach(), IC = null, wL(EE, mE, Rq, "", !0), mE.ws.close()
          }(OE, UE)
        })),
        UE = {
          ws: EE,
          conn: pE,
          pending: [],
          pendingBytes: 0,
          left: !1,
          resume: uE,
          token: null,
          detach: () => {
            lE.dispose(), EE.removeEventListener("message", DE), EE.removeEventListener("open", qE), EE.removeEventListener("close", CE)
          }
        },
        DE = EE => {
          if (EE.data instanceof ArrayBuffer) {
            var mE;
            const XE = new Uint8Array(EE.data);
            lE.heard(), UE.token = null !== (mE = (0, wu.e)(XE)) && void 0 !== mE ? mE : UE.token,
              function(EE, mE, XE) {
                Je(EE, (() => {
                  EE.rings.net.writeFrame(mE, XE) || EE.crash(Hu.p, `a socket frame of ${XE.byteLength} bytes did not fit the net-in ring`)
                }));
                const uE = EE.rings.net.cursor >= sq;
                !he() && (uE || EE.netWrittenSinceFrame >= iq) && sM(EE, !1, document.hidden ? "all" : "budget", !0, "socket");
                ze(EE)
              }(OE, pE, XE)
          }
        },
        qE = () => {
          uE || (0, eE.P)("wasm_socket_open", performance.now());
          for (const mE of UE.pending.splice(0)) EE.send(mE);
          UE.pendingBytes = 0
        },
        CE = EE => {
          if (IC === UE && OE.rings.net.cursor > 0 && sM(OE, !1, "all"), IC === UE) {
            if (UE.detach(), IC = null, wL(OE, UE, EE.code, EE.reason) || FL(OE, UE)) return;
            aL(OE, "close", pE), vL(pE, UE.left), QL(pE, EE.code, EE.reason)
          }
        };
      return EE.addEventListener("message", DE), EE.addEventListener("open", qE), EE.addEventListener("close", CE), IC = UE, null === (mE = (0, Em.f)()) || void 0 === mE || mE.socketAttached(pE), (0, LE.s)({
        websocketUrl: XE
      }), pE
    }

    function xL() {
      const EE = IC;
      if (!EE) return;
      const mE = dq,
        XE = EE.resume;
      XE && (NL(), IC !== EE) || (IC = null, EE.detach(), EE.ws.close(), null !== mE && (FL(mE, EE) || XE && wL(mE, EE, Bq)) || (null !== mE && aL(mE, "close", EE.conn), vL(EE.conn, EE.left)))
    }

    function NL() {
      const EE = dq;
      null !== EE && !EE.isStopped && !Wc && !tC && EE.rings.net.cursor > 0 && sM(EE, !1, "all")
    }

    function FL(EE, mE) {
      var XE;
      if (!mE.resume) return !1;
      const uE = JI;
      return null !== uE && null !== mE.token && "" !== mE.token && (uE.pendingHold = {
        conn: mE.conn,
        token: `${uE.roomId}:${mE.token}`
      }), aL(EE, "close", mE.conn), null === (XE = (0, Em.f)()) || void 0 === XE || XE.socketDetached(mE.conn), !0
    }

    function wL(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "",
        OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
      const pE = GL(mE, XE);
      if (null === pE) return !1;
      const {
        held: lE,
        token: UE,
        game: DE,
        joinedAt: qE
      } = pE;
      if (!aL(EE, "close", mE.conn, pu.P.Held)) return !0;
      console.warn(`${bq} the game's connection ${OE?"went silent":`dropped with code ${XE}`}, holding it`);
      const CE = {
        closeReason: uE,
        sinceJoinedMs: performance.now() - qE,
        game: DE
      };
      return (0, ku.reportDisconnect)((0, qm.d)(XE), XC, CE, OE ? "silent" : void 0), lE.heldConn = mE.conn, lE.dropCode = XE, lE.pendingHold = {
        conn: mE.conn,
        token: `${lE.roomId}:${UE}`
      }, tC || sM(EE, !1, "all"), !0
    }

    function GL(EE, mE) {
      const XE = JI,
        OE = oI,
        pE = EE.token;
      return null === XE || null === OE || Wc || EE.left || OE.conn !== EE.conn || null === pE || "" === pE ? null : (0, uE.i)(mE) && XE.resume.canHoldSeat() ? {
        held: XE,
        token: pE,
        game: OE.game,
        joinedAt: OE.joinedAt
      } : null
    }

    function vL(EE, mE) {
      var XE;
      null === (XE = (0, Em.f)()) || void 0 === XE || XE.closeGame(EE), (0, Yl.c)().close(EE), mE || (0, LE.s)({
        websocketUrl: null
      })
    }

    function nL() {
      const EE = zI;
      if (null === EE) return;
      const mE = (0, Em.f)();
      Wc || null === mE || mE.kF(EE) ? zI = null : performance.now() - OI.pause >= Wq && (OI.pause = performance.now(), console.warn(`${bq} the cmd ring had no room for SetPaused(${EE}): written before the next frame`))
    }

    function VL() {
      const EE = JI;
      JI = null, null === EE || void 0 === EE || EE.resume.dispose()
    }

    function YL(EE, mE) {
      var XE, uE;
      const {
        heldConn: OE
      } = EE, pE = EE.resume.resumingConn;
      EE.heldConn = 0, EE.pendingHold = null, JI === EE && (JI = null), "left" === mE ? EE.resume.leave() : EE.resume.dispose(), 0 === jI || (null === (XE = IC) || void 0 === XE ? void 0 : XE.conn) !== jI || "left" === mE && (null === (uE = CI) || void 0 === uE ? void 0 : uE.conn) === jI || dL(jI), "gaveUp" === mE && 0 !== pE && dL(pE), 0 !== OE && "refused" !== mE && (console.info(`${bq} the game held through its drop ${"left"===mE?"was left":"is given up"}`), null === dq || dq.isStopped || aL(dq, "close", OE), vL(OE, !1))
    }

    function kL(EE, mE) {
      const XE = mE.indexOf(":");
      return {
        roomId: XE < 0 ? EE.roomId : mE.slice(0, XE),
        roomToken: mE.slice(XE + 1)
      }
    }

    function rL(EE) {
      (0, oE.logClientMeasurement)("join_preload", EE, {
        client: "wasm"
      })
    }

    function ZL(EE) {
      var mE;
      TI = EE;
      const XE = EE.replayOffer && hI !== EE.conn;
      HI = XE ? EE.conn : 0, yI = XE || bI.has(EE.conn) ? 0 : EE.conn, FE.admitted(), EE.conn === jI && (jI = 0);
      const uE = JI;
      null !== uE && (null === (mE = oI) || void 0 === mE ? void 0 : mE.conn) === EE.conn && uE.resume.onInitialInfo(EE)
    }

    function dL(EE) {
      var mE;
      const XE = IC;
      (null === XE || void 0 === XE ? void 0 : XE.conn) === EE && (XE.left = !0, null === (mE = (0, Em.f)()) || void 0 === mE || mE.socketLeft(), (0, LE.s)({
        websocketUrl: null
      }), PL(EE) ? setTimeout((() => {
        IC === XE && xL()
      }), Im.g) : xL())
    }

    function aL(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        OE = !1;
      return Je(EE, (() => {
        const {
          net: pE
        } = EE.rings;
        OE = "open" === mE ? pE.writeOpen(XE, uE) : pE.writeClose(XE, uE), OE || EE.crash(Hu.p, `a socket ${mE} did not fit the net-in ring`)
      })), OE
    }

    function tL(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {};
      const OE = "noContext" === mE ? "noContext" : "blockedAfterLoss" === mE ? "graphicsLost" : EE;
      (0, ku.showUnsupported)(OE, "unsupported", XE, {
        ...uE,
        decline: mE
      })
    }
    const EM = 1500;

    function mM(EE) {
      return (0, Ju.x)(EE) && (0, Ju.z)(EE)
    }
    const XM = "wasmNoContextWaited";

    function uM(EE, mE) {
      const XE = (0, Ju.z)(EE),
        uE = XE ? (0, Ju.Vb)() : "",
        OE = mE || (0, Ju.Cb)(uE) ? "blockedAfterLoss" : XE ? "noContext" : "unsupported",
        pE = `No WebGPU or WebGL2, and WebGL1 lacks ${EE.missing.join(", ")}`;
      return {
        decline: OE,
        detail: "" === uE ? pE : `${pE}; ${uE}`,
        details: {
          missing: EE.missing.join(",")
        },
        retries: "unsupported" !== OE && sc
      }
    }
    const OM = "; again after a reload";

    function pM() {
      try {
        Xe()
      } catch (EE) {
        console.warn(`${bq} stopping before the reload threw`, EE)
      }
    }

    function lM(EE) {
      console.warn(`${bq} ${EE}: reloading once more onto the wasm client`), (0, wl.w)(), (0, ku.flushCrashReports)(ym.d).then(ym.i, ym.i)
    }

    function UM() {
      return sc && "address" !== EX.m.reason
    }

    function DM(EE, mE, XE, uE) {
      return VI(EE, mE, XE, uE)
    }

    function qM() {
      null === rI || null === dq || dq.isStopped || Wc || null !== SC || null === Gq || (SC = rI(Gq, cM, LM().follow))
    }

    function CM() {
      var EE, mE, XE;
      return null !== (EE = null === (mE = tq) || void 0 === mE || null === (XE = mE.textures) || void 0 === XE ? void 0 : XE.files()) && void 0 !== EE ? EE : null
    }

    function IM(EE) {
      LM().follow((mE => {
        null !== mE && Promise.all([Promise.all([XE.e(291), XE.e(62)]).then((() => XE(54826))), (0, wl.Z)()]).then((EE => {
          let [{
            followPagePackFiles: XE
          }, uE] = EE;
          const OE = null === uE || (0, Ju.x)(uE) ? "webgl" : uE.backend;
          XE(mE, Hl.g, OE, (EE => {
            Hl.g.setPageFiles(EE)
          }), cM)
        }), (mE => {
          console.warn(`${bq} the texture pack's files didn't load: the previews draw the shipped ones until the next opens`, mE), EE()
        }))
      }))
    }

    function cM(EE, mE) {
      console.warn(`${bq} ${EE}`, mE)
    }

    function LM() {
      return aq ??= new IU({
        load: EE => Promise.all([XE.e(291), XE.e(77)]).then((() => XE(54835))).then((mE => {
          let {
            startPageTexturePackFeed: XE
          } = mE;
          return XE(cM, EE)
        })),
        store: nE.e,
        AI: EE => {
          UC.then((() => {
            (0, ku.reportTexturePackFeedLoadFailure)(EE, XC)
          }))
        }
      }), aq
    }
    const MM = EE => LM().follow(EE);

    function eM() {
      return LM().loaded()
    }
    const AM = function(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : () => performance.now(),
          OE = 0;
        return async function(pE, lE) {
          let UE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => !0;
          const DE = ++OE,
            qE = uE() + mE,
            CE = await
          function(EE, mE) {
            let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => {};
            return new Promise((uE => {
              const OE = setTimeout((() => {
                uE(null), EE.then((EE => {
                  null !== EE && (EE.joinedWithout(), XE(EE))
                }))
              }), mE);
              EE.then((EE => {
                clearTimeout(OE), uE(EE)
              }))
            }))
          }(EE(pE), mE, (EE => {
            DE === OE && UE() && lE(EE, uE() + mE).catch((EE => {
              XE("the texture pack step after the join failed", EE)
            }))
          }));
          return null === CE ? null : lE(CE, qE)
        }
      }((EE => (0, wm.k)(EE) ? LM().request() : LM().forJoin()), CU.b, cM),
      PM = function(EE, mE) {
        let XE = !1;
        return {
          setGamePackConfirm: EE => {
            XE = null !== EE, mE(EE)
          },
          packStep: (mE, uE, OE) => EE(mE, uE, (() => XE && OE()))
        }
      }(AM, (EE => {
        LM().setGamePackConfirm(EE)
      }));

    function oM(EE) {
      PM.setGamePackConfirm(EE)
    }

    function JM() {
      if (Wc || null !== Ec || null === ZI || null === tI) return;
      const {
        backend: EE,
        canvas: mE,
        fallbackReason: XE,
        adapterVendor: uE
      } = tI, OE = ZI;
      ZI = null;
      try {
        Ec = OE({
          backend: EE,
          canvas: mE,
          fallbackReason: XE,
          adapterVendor: uE,
          joinedGame: () => Wc ? null : CI,
          canSend: () => !Wc && null !== CI && CI.conn === yI,
          inGame: yM,
          shaderPackReach: () => {
            var EE, mE;
            return null !== (EE = null === (mE = fC) || void 0 === mE ? void 0 : mE.reachInJoinedGame()) && void 0 !== EE ? EE : null
          },
          shaderPackImpl: () => {
            var EE, mE;
            return null !== (EE = null === (mE = fC) || void 0 === mE ? void 0 : mE.implInJoinedGame()) && void 0 !== EE ? EE : null
          },
          shaderPackSpotFrames: () => {
            var EE, mE;
            return null !== (EE = null === (mE = dq) || void 0 === mE ? void 0 : mE.shaderPackSpotFrames()) && void 0 !== EE ? EE : null
          },
          Kx: () => iC,
          msaa: () => aI > 1,
          writeCmd: (EE, mE, XE) => null !== Gq && Gq(EE, mE, XE),
          sendWrittenCmds: SM,
          takeFailedMeshJobs: () => {
            var EE, mE;
            return null !== (EE = null === (mE = PC) || void 0 === mE ? void 0 : mE.takeFailedMeshJobs()) && void 0 !== EE ? EE : 0
          },
          readLoadCounts: EE => {
            var mE, XE;
            return null !== (mE = null === (XE = dq) || void 0 === XE ? void 0 : XE.readLoadCounts(EE)) && void 0 !== mE && mE
          },
          readWorldgenCounts: EE => {
            var mE, XE;
            return null !== (mE = null === (XE = dq) || void 0 === XE ? void 0 : XE.readWorldgenCounts(EE)) && void 0 !== mE && mE
          },
          mainStalled: (EE, mE, XE, uE) => {
            (0, ku.reportMainStall)(EE, mE, XE, uE, XC)
          },
          kN: EE => {
            var mE, XE, uE;
            return null !== (mE = null === (XE = vI) || void 0 === XE || null === (uE = XE.kN) || void 0 === uE ? void 0 : uE.call(XE, EE)) && void 0 !== mE ? mE : -1
          }
        })
      } catch (pE) {
        console.error(`${bq} the frame telemetry didn't start`, pE)
      }
    }

    function TM(EE, mE) {
      try {
        var XE, uE, OE;
        const pE = NI && null !== (XE = null === (uE = dq) || void 0 === uE || null === (OE = uE.lastHeader) || void 0 === OE ? void 0 : OE.renderPending) && void 0 !== XE ? XE : 0;
        (0, hp.k)(mE, EE, yM() && !(null !== rl), pE)
      } catch (pE) {
        (0, hp.A)(), console.error(`${bq} the quality steps stopped`, pE)
      }
    }

    function yM() {
      return null !== CI && yc === CI && !Wc
    }

    function bM(EE) {
      const mE = Ec;
      Ec = null;
      try {
        null === mE || void 0 === mE || mE.stop()
      } catch {}
      console.error(`${bq} the frame telemetry threw: it stops`, EE)
    }

    function HM(EE) {
      var mE, XE, uE, OE;
      if ((0, Yl.c)().fire(EE), "message" === EE.type) {
        if (mI++, EE.iD === pu.Vc.ERROR && null !== cI) {
          var pE;
          const {
            text: mE,
            dropsCache: XE
          } = (0, qm.i)((new TextDecoder).decode(EE.payload));
          KI ||= XE, (null === (pE = iI) || void 0 === pE ? void 0 : pE.conn) === EE.conn && (gI = mE)
        } else if (EE.iD === lu.Fc.ResumeComplete) {
          var lE;
          hI = EE.conn, EE.conn === HI && (HI = 0, yI = bI.has(EE.conn) ? 0 : EE.conn), null === (lE = JI) || void 0 === lE || lE.resume.onResumeComplete(EE.conn)
        }
        return
      }
      EE.phase === pu.R.Left ? XI = EE.conn : EE.phase === pu.R.Activated && (null === (mE = iI) || void 0 === mE ? void 0 : mE.conn) === EE.conn ? iI.activated = !0 : EE.phase === pu.R.Resumed ? function(EE) {
        var mE, XE;
        jI = EE;
        const uE = JI;
        if (null === uE || 0 === uE.heldConn || (null === (mE = IC) || void 0 === mE ? void 0 : mE.conn) !== EE || !IC.resume || null === oI) return;
        console.info(`${bq} the game resumed on conn ${EE}, waiting for its InitialInfo`);
        const OE = uE.heldConn;
        uE.heldConn = 0, IC.resume = !1, oI.conn = EE, (null === (XE = AI) || void 0 === XE ? void 0 : XE.conn) === OE && (AI = {
          conn: EE,
          info: AI.info
        }), aE.d.apply({
          shopInfo: null,
          _shopVersion: Gm.c
        })
      }(EE.conn) : EE.phase === pu.R.Held ? function(EE) {
        var mE;
        const XE = JI,
          uE = null !== (mE = null === XE || void 0 === XE ? void 0 : XE.pendingHold) && void 0 !== mE ? mE : null;
        if (null !== XE && null !== uE && uE.conn === EE) return XE.pendingHold = null, XE.heldConn = EE, jI = 0, console.warn(`${bq} the core holds the game, reconnecting`), void XE.resume.onDropped(uE.token);
        if (EE === jI) {
          jI = 0;
          const mE = dq;
          null === mE || mE.isStopped || (console.info(`${bq} the core held again a resumed game the shell ended before its InitialInfo: closing it again`), aL(mE, "close", EE))
        }
      }(EE.conn) : EE.phase === pu.R.Closed && (null === (XE = JI) || void 0 === XE || null === (uE = XE.pendingHold) || void 0 === uE ? void 0 : uE.conn) === EE.conn && (JI.heldConn === EE.conn ? function(EE) {
        const mE = EE.heldConn,
          XE = EE.dropCode;
        YL(EE, "refused"), console.info(`${bq} the core didn't hold the game through its drop: it hadn't started`), queueMicrotask((() => {
          vL(mE, !1), QL(mE, XE, "", !0)
        }))
      }(JI) : JI.pendingHold = null), EE.phase !== pu.R.Held && EE.phase !== pu.R.Left && EE.phase !== pu.R.Closed || (bI.add(EE.conn), EE.conn === yI && (yI = 0));
      const UE = Object.keys(pu.R).find((mE => pu.R[mE] === EE.phase)),
        DE = 0 === EE.code ? "" : ` (code ${EE.code})`;
      console.info(`${bq} conn ${EE.conn}: ${null!==UE&&void 0!==UE?UE:EE.phase}${DE}, ${mI} raw messages so far`), (null === (OE = CI) || void 0 === OE ? void 0 : OE.conn) !== EE.conn || EE.phase !== pu.R.Left && EE.phase !== pu.R.Closed || AL(null), eI !== EE.conn || EE.phase !== pu.R.Left && EE.phase !== pu.R.Closed || (eI = null, null === CI && null === cI && hl.e.setGame(void 0));
      for (const CE of [...xI]) try {
        CE(EE.conn, EE.phase, EE.code)
      } catch (qE) {
        (0, Uu.l)(qE, `${bq} a connection listener threw`)
      }
    }

    function hM(EE, mE, XE, uE, OE, pE) {
      var lE;
      if ((0, wl.g)()) return;
      const UE = mE === pu.kd.WEBGPU,
        DE = uE === pu.kd.PIPELINE_FAILED ? "pipeline_failed" : "lost",
        qE = uE === pu.kd.RESTORE_LOST,
        CE = (0, yu.n)(vI),
        IE = UE && "lost" === DE && function(EE) {
          let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : (0, oX.k)((0, AX.j)()),
            XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Date.now();
          return !("hidden" !== mE || void 0 === EE || !(0, hX.s)(EE)) && (0, mX.g)(zX, XE, QX)
        }(null === CE || void 0 === CE ? void 0 : CE.message),
        LE = UE && (0, oX.o)(wI.adapter, XE, "lost" === DE, qE && !IE);
      null === (lE = Xc) || void 0 === lE || lE.reload(UE, XE, DE, null === CE || void 0 === CE ? void 0 : CE.message);
      const ME = UE && !IE ? (0, Ju.Fb)(DE, OE, CE) : null;
      if (null !== ME) {
        (0, ku.countRenderLost)(DE, CE, wI);
        const mE = void 0 === CE ? "" : ` (${CE.message})`;
        return void EE.crash(ku.RENDER_RELOAD_SITE, new Error(`${(0,ku.renderReloadMessage)("webgpu",DE,XE)} and ${ME}${mE}`))
      }
      const eE = UE ? "webgpu" : "webgl1" === pE ? "webgl1" : "webgl";
      if ("lost" === DE && (0, wl.D)(), !UE) {
        if (Sc.gaveUp(), !(0, EX.k)()) {
          (0, ku.countRenderLost)(DE, CE, wI);
          const mE = void 0 === CE ? "" : ` (${CE.message})`;
          return void EE.crash(ku.RENDER_RELOAD_SITE, new ku.GraphicsLostError(`${(0,ku.renderReloadMessage)(eE,DE,XE)} and ${EX.h}${mE}`))
        }
        console.warn(`${bq} the GL render device's recovery gave up: the tab reloads once more onto the wasm client`)
      }(0, ku.reportRenderReload)(eE, XE, XC, {
        from: "game",
        cause: DE,
        restoreLost: qE,
        adapterRemembered: LE,
        error: CE,
        context: wI,
        session: Le(EE.sunShadowsHeld()),
        hiddenRestores: SX.d.restored,
        hiddenKillRetry: IE,
        hiddenRestoreFallback: uE === pu.kd.LOST ? SX.d.fallback : null
      }), (0, wl.w)();
      const AE = (0, cE.d)();
      let PE = !1;
      const oE = () => {
        PE || (PE = !0, UE && "lost" !== DE ? QM() : ic.reload(QM, UE))
      };
      let JE = null;
      const TE = (0, cE.t)((() => {
        null !== JE && clearTimeout(JE), AE ? setTimeout(oE, zM) : oE()
      }));
      !PE && AE && (JE = setTimeout((() => {
        TE(), oE()
      }), jM))
    }
    const jM = 9e4,
      zM = 1e3;

    function QM() {
      (0, wl.w)(), ic.forget(), null === CI && null === cI || (0, MO.f)(), queueMicrotask((() => {
        pM(), (0, ku.flushCrashReports)(ym.d).then(ym.i, ym.i)
      }))
    }

    function SM() {
      const EE = dq;
      null === EE || EE.isStopped || null === IC || tC || !EE.hasPendingCommands() || sM(EE, !1, "budget")
    }

    function iM(EE) {
      var mE;
      const XE = CI;
      EE.persisted || null === XE || (null === (mE = IC) || void 0 === mE ? void 0 : mE.conn) !== XE.conn || IC.left || XE.leave()
    }

    function sM(EE, mE, uE) {
      let OE = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3],
        pE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : "other";
      const lE = tC;
      tC = !0;
      try {
        const UE = EE.rings.net.cursor >= sq;
        UE && "all" !== uE && !document.hidden && De("backlog", `a shown tab's net-in is ${EE.rings.net.cursor} bytes behind: one frame reads it all`);
        return function(EE, mE, uE, OE, pE, lE) {
          var UE, DE, qE, CE, IE;
          if (Wc) return !1;
          const cE = "animationFrame" === pE && !lE,
            LE = performance.now();
          if (Je(EE, BM), Wc || EE.isStopped) return !1;
          aM() && NC("modelsIn");
          nL(), GC = performance.now();
          const ME = GC;
          XI = null, uI = !1, (0, tE.K)(), null === (UE = HC) || void 0 === UE || UE.beforeFrame(), xp(GC, EE), (0, tE.D)(GC, fM), aC = !0;
          const AE = mE && dM();
          var oE;
          null !== uC && null !== SX.d.beforeFrame(uC, GC, "game", AE) && (null === (oE = GI) || void 0 === oE || oE(EE));
          let JE;
          const TE = kC;
          kC = cE ? YC : VC;
          try {
            JE = EE.frame(GC, AE, uE)
          } finally {
            aC = !1, kC = TE
          }
          if (!JE) return !1;
          const yE = EE.lastFrameKind;
          null === (DE = Xc) || void 0 === DE || DE.frame(EE, yE, {
            enteredMs: LE,
            coreStartMs: ME,
            caller: pE,
            netAll: uE,
            nested: lE,
            skippedAnimationFrames: EI
          }), lE || (EI = 0);
          dI.observe(null !== (qE = null === (CE = EE.lastHeader) || void 0 === CE ? void 0 : CE.chunksCancelled) && void 0 !== qE ? qE : 0);
          const bE = (0, bX.d)(yE);
          (function(EE) {
            null !== dU && dU.afterFrame(performance.now(), EE)
          })(bE), null === (IE = uc) || void 0 === IE || IE.frame(EE, GC), mE && (hc = bE);
          bE && ((0, dm.e)(), (0, AX.e)(GC), rC = GC, Ac.frame(GC), zc.end());
          if (null !== Ec) try {
            Ec.frameRan(EE, GC, performance.now(), yE)
          } catch (hE) {
            bM(hE)
          }
          "drawn" === yE && ZM() && function() {
            for (const EE of [...xl]) EE()
          }();
          EE.forEachNetOut(tM);
          const HE = IC;
          null !== XI && (null === HE || void 0 === HE ? void 0 : HE.conn) === XI && Ee(HE, Im.l);
          rM(EE), bc.watching && function(EE) {
            const mE = bc.frame(yc, EE.headerWord(lu.W.LoadSteps));
            if (null === mE) return;
            setTimeout((() => {
              CI === mE && yc !== mE && (0, eE.x)()
            }), 0)
          }(EE);
          (function(EE) {
            const mE = 0 !== (EE.headerWord(lu.W.LoadSteps) & lu.eb.JoinPreload);
            mE !== MI && (MI = mE, (0, ku.setCrashAdPreload)(mE), (0, EO.W)())
          })(EE), mE && (! function(EE) {
            var mE, uE, OE, pE, lE;
            if (null === CI || !dM()) return;
            const UE = EE.headerWord(lu.W.LoadSteps);
            null === ec || yc === CI && !ec.frame(GC, 0 !== (UE & lu.fb.TerrainDrawn)) || (ec = null);
            if (0 === (UE & lu.eb.PlayerBound)) return;
            const DE = EE.lastHeader,
              qE = !NI || 0 === (null === DE || void 0 === DE ? void 0 : DE.renderPending);
            !qc && qE && (qc = !0, performance.mark(Sq));
            if (yc === CI) return;
            const CE = null !== (mE = null === DE || void 0 === DE ? void 0 : DE.firstView) && void 0 !== mE ? mE : pu.ib.NotYet;
            if (NI && CE === pu.ib.NotYet) return void(0, TO.p)();
            if (Dc && (!0 !== (null === (uE = (0, Em.f)()) || void 0 === uE ? void 0 : uE.isSessionLive) || !qE)) return;
            var IE;
            yc = CI, zc.shown(), (0, Ql.c)().view(), NI && null !== oI && (0, Yp.f)(oI.game, null !== (IE = EE.firstViewTerrainCodes()) && void 0 !== IE ? IE : []);
            const cE = CI;
            if (setTimeout((() => {
                if (CI === cE) {
                  const EE = performance.now();
                  (0, TO.m)((() => {
                    CI === cE && (0, eE.w)(EE)
                  }))
                }
              }), 0), null === (OE = fC) || void 0 === OE || OE.playable(), function() {
                clearTimeout(CC), CC = setTimeout((() => {
                  yM() && be((EE => {
                    let {
                      prefetchWorldgenWorker: mE
                    } = EE;
                    mE()
                  }))
                }), Fq)
              }(), GX(cE, He), Dc) return;
            Dc = !0, Pc.done(), Ac.shown(), performance.mark(dl.c), null === (pE = uc) || void 0 === pE || pE.view(), jU((() => zC)), (0, YO.k)("render") && Promise.all([XE.e(104), XE.e(65)]).then((() => XE(7608))).then((EE => {
              let {
                renderDebugPlayable: mE
              } = EE;
              mE()
            }), (EE => {
              console.warn("The render debug topic didn't load", EE)
            }));
            const LE = Math.round(performance.now()),
              ME = EE.readViewQueuedPrograms();
            null !== ME && (0, eE.P)("wasm_view_links", LE, (0, PE.dc)(ME));
            const AE = null === Mc || null === cc ? 0 : Math.max(0, cc - Mc),
              oE = null === Mc ? null : Math.max(0, LE - Mc),
              JE = NI ? EE.readFirstViewWait(AE, null !== oE && void 0 !== oE ? oE : 0) : null;
            null !== JE && (0, eE.M)(JE);
            let TE = null;
            if (NI && CE !== pu.ib.Drawn) {
              const mE = CE === pu.ib.HeldBackstop ? "held_draws" : "long",
                {
                  cause: XE
                } = VM(EE);
              if (console.warn(`${bq} playable at ${LE} ms on the first view's ${mE} backstop, ${XE}: it wasn't drawn whole in time`), TE = {
                  backstop: mE,
                  cause: XE
                }, (0, eE.P)("wasm_view_backstop", LE, `${mE}:${XE}`), "long" === mE) {
                var yE, bE;
                const mE = null !== (yE = null === (bE = oI) || void 0 === bE ? void 0 : bE.game) && void 0 !== yE ? yE : "";
                ec = new eO.c((() => {
                  const {
                    cause: XE,
                    census: uE
                  } = VM(EE);
                  (0, ku.reportFirstViewNoTerrain)(mE, XE, uE, XC), (0, tm.v)("noTerrain")
                }))
              }
            } else console.info(`${bq} playable at ${LE} ms${NI?"":" (no renderer)"}`);
            null === (lE = Xc) || void 0 === lE || lE.playable({
              at: LE,
              sinceBoundMs: oE,
              rendererBound: NI,
              shownBy: TE
            }), setTimeout(kI, 0), (0, UX.d)().catch((EE => {
              console.error(`${bq} item sprites didn't load, so item particles show the missing texture`, EE)
            })), Ml.e.warm()
          }(EE), bE && null !== CI && 0 !== (EE.headerWord(lu.W.LoadSteps) & lu.fb.MeshLanded) && (Hc = CI), (0, el.l)(null !== CI && Hc === CI && yc !== CI), (0, el.n)(null !== CI), (0, el.p)(null !== CI && yc === CI));
          (0, Hu.J)(EE, {
            worldgen: LC,
            mesh: PC
          }),
          function(EE) {
            EE.forEachEvent(Fp);
            for (const mE of Np) try {
              (0, fp.c)(mE)
            } catch (hE) {
              if ((0, Uu.h)(hE)) {
                EE.crashOn(Hu.i, hE);
                break
              }
              console.error(`${gp} an input action listener threw`, hE)
            }
            Np.length = 0
          }(EE), OE && (0, yX.d)();
          return !EE.isStopped
        }(EE, mE, "all" === uE || UE, OE, pE, lE)
      } finally {
        tC = lE, lE || (nC = performance.now(), LL())
      }
    }

    function RM(EE) {
      console.error(`${bq} a frame-start listener threw`, EE)
    }

    function BM() {
      var EE, mE, XE, uE;
      null === (EE = jC) || void 0 === EE || EE.drain(Gq, vq), null === (mE = sC) || void 0 === mE || mE.drain(Gq), null === (XE = RC) || void 0 === XE || XE.drain(performance.now()), YI(Gq), null === (uE = SC) || void 0 === uE || uE.drain()
    }

    function fM(EE) {
      console.error(`${bq} a before-frame listener threw`, EE)
    }

    function KM(EE) {
      var mE, XE;
      const uE = dq;
      if (null === uE) return;
      if (NM()) return void Ac.shown();
      const OE = Ac.end(EE, performance.now());
      if (null === OE) return;
      const {
        cause: pE,
        census: lE,
        loadSteps: UE
      } = VM(uE), DE = {
        cause: pE,
        bound: 0 !== (UE & lu.eb.PlayerBound),
        preload: 0 !== (UE & lu.eb.JoinPreload),
        startupLoaded: dM(),
        renderPending: null !== (mE = null === (XE = uE.lastHeader) || void 0 === XE ? void 0 : XE.renderPending) && void 0 !== mE ? mE : 0,
        wait: uE.readFirstViewWait(0, 0),
        canvasEmpty: null !== tI && (0, AO.d)(tI.element, tI.canvas)
      };
      DE.bound && null === DE.wait && console.warn(`${bq} the first view's wait couldn't be read as the load ended: its report says lacked none`), (0, ku.reportFirstViewUnshown)(Tc, OE, DE, lE, XC), "hidden" !== EE && "pagehide" !== EE || (0, ku.flushCrashReports)(ym.d)
    }

    function gM() {
      document.hidden ? (jc = !0, KM(xM())) : Ac.pageShown(performance.now())
    }

    function WM() {
      KM(document.hidden ? xM() : "pagehide")
    }

    function xM() {
      return (0, zu.e)(performance.now()) ? "ad" : "hidden"
    }

    function NM() {
      var EE;
      return !0 === (null === (EE = dq) || void 0 === EE ? void 0 : EE.isStopped) || Wc || (0, wl.g)()
    }

    function FM() {
      var EE, mE, XE;
      return null !== (EE = null !== (mE = null === (XE = oI) || void 0 === XE ? void 0 : XE.game) && void 0 !== mE ? mE : LI) && void 0 !== EE ? EE : ""
    }

    function wM() {
      oc || (oc = !0, Pc.start(performance.now(), document.hidden, OC && null !== dq ? "core_ready" : "boot") && (Jc = !0, document.addEventListener("visibilitychange", vM), window.addEventListener("pagehide", nM), sc && (DE.n.subscribe("leftPlayPage", (() => {
        GM("left")
      })), DE.n.subscribe("joinFailed", (() => {
        Pc.done()
      }))), (0, ku.warmCrashCounts)()))
    }

    function GM(EE) {
      var mE, XE;
      if (NM() || "left" !== EE && sc && !(0, ju.d)(window.location.pathname)) return void Pc.done();
      const uE = performance.now(),
        OE = Pc.end(EE, uE);
      if (null === OE) return;
      const pE = null !== (mE = null === (XE = (0, cE.c)()) || void 0 === XE ? void 0 : XE.endedAt) && void 0 !== mE ? mE : null,
        lE = (0, cE.d)() ? "showing" : null !== pE && pE >= uE - OE.waitedMs ? "shown" : "none";
      (0, ku.reportBootUnshown)(FM(), OE, {
        matchmaking: (0, OX.b)(),
        pack: (0, AE.b)(),
        videoAd: lE
      }, XC), "hidden" !== EE && "pagehide" !== EE || (0, ku.flushCrashReports)(ym.d)
    }

    function vM() {
      document.hidden ? GM("hidden") : Pc.pageShown(performance.now())
    }

    function nM() {
      GM(document.hidden ? "hidden" : "pagehide")
    }

    function VM(EE) {
      const mE = (0, Em.f)(),
        XE = (0, Em.q)(),
        uE = null === mE || null === XE ? null : XE.readDrawCensus(mE.api),
        OE = EE.headerWord(lu.W.LoadSteps);
      return {
        cause: (0, eO.m)(OE, uE),
        census: uE,
        loadSteps: OE
      }
    }
    const YM = {
      WorldgenQueued: "wasm_worldgen_queued",
      WorldgenGenerated: "wasm_worldgen_generated",
      ChunkRequested: "wasm_chunk_requested",
      ChunkStored: "wasm_chunk_stored",
      MeshLanded: "wasm_mesh_landed",
      PlayerChunk: "wasm_player_chunk",
      TerrainDrawn: "wasm_terrain_drawn"
    };

    function kM(EE) {
      return Object.entries(YM).filter((mE => {
        let [XE] = mE;
        return 0 !== (EE & lu.fb[XE])
      })).map((EE => {
        let [, mE] = EE;
        return mE
      }))
    }

    function rM(EE) {
      var mE;
      if (Dc) return void
      function(EE) {
        var mE;
        const XE = !0 === (null === (mE = iI) || void 0 === mE ? void 0 : mE.activated) ? iI.join : null,
          uE = Ic.take(EE.headerWord(lu.W.LoadSteps), {
            activated: XE,
            joining: cI,
            joined: null !== CI
          });
        if (0 === uE) return;
        const OE = performance.now();
        for (const pE of kM(uE))(0, eE.z)(pE, OE)
      }(EE);
      if (null === cc && dM() && (cc = performance.now()), null === CI || 0 === (EE.headerWord(lu.W.LoadSteps) & lu.eb.PlayerBound) ? Mc = null : Mc ??= performance.now(), null === cI && null === CI) return;
      null === cc || Lc || (Lc = !0, (0, eE.P)("wasm_startup_loaded", cc));
      let XE = 0;
      null !== CI ? XE = -1 : !0 === (null === (mE = iI) || void 0 === mE ? void 0 : mE.activated) && (XE = ~lu.fb.TerrainDrawn);
      const uE = EE.headerWord(lu.W.LoadSteps) & XE & ~Cc;
      if (0 === uE) return;
      Cc |= uE;
      const OE = performance.now();
      0 !== (uE & lu.fb.PlayerChunk) && (Pc.done(), Ac.playerChunk(OE, document.hidden), Tc = FM(), (0, ku.warmCrashCounts)());
      for (const pE of kM(uE))(0, eE.P)(pE, OE)
    }

    function ZM() {
      return NI && dM()
    }

    function dM() {
      return BC && aM()
    }

    function aM() {
      return null === jC || jC.startupDone
    }

    function tM(EE, mE) {
      const XE = IC;
      (null === XE || void 0 === XE ? void 0 : XE.conn) === EE ? Ee(XE, mE) : lI++
    }

    function Ee(EE, mE) {
      const {
        ws: XE
      } = EE;
      return XE.readyState === WebSocket.OPEN ? (XE.send(mE), !0) : XE.readyState === WebSocket.CONNECTING && EE.pendingBytes + mE.byteLength <= gq ? (EE.pending.push(mE.slice()), EE.pendingBytes += mE.byteLength, !0) : (lI++, !1)
    }

    function me() {
      return null !== CI && ZM()
    }

    function Xe() {
      var EE, mE, XE, uE, OE, pE, lE, UE, DE, qE, CE, IE, cE, LE, ME, eE, AE, PE, oE;
      Wc = !0, Qc.stop(), zc.end(), (0, QU.endLookDebugTake)(), dU = null, VL(), (0, tE.H)().unlockPointer(), (0, tE.G)(null), null === (EE = hC) || void 0 === EE || EE(), hC = null, null === (mE = (0, Em.q)()) || void 0 === mE || mE.followCursorAim(null), (0, yX.C)(), (0, Em.d)(), mC.stop(), null === (XE = pc) || void 0 === XE || XE(), pc = null, null === (uE = lc) || void 0 === uE || uE(), lc = null, null === (OE = Uc) || void 0 === OE || OE(), Uc = null, (0, Ql.k)(), bU(null), null === (pE = Ec) || void 0 === pE || pE.stop(), Ec = null, null === (lE = mc) || void 0 === lE || lE.stop(), mc = null, (0, yO.h)(null), null === (UE = cC) || void 0 === UE || UE(), cC = null, null === (DE = LC) || void 0 === DE || DE.stop(), LC = null, null === (qE = PC) || void 0 === qE || qE.stop(), PC = null, null !== (CE = tq) && void 0 !== CE && null !== (IE = CE.textures) && void 0 !== IE && IE.assets && (0, yl.i)(null), null === (cE = tq) || void 0 === cE || cE.stop(), tq = null, EC = null;
      const JE = oC;
      oC = null, JE && (JE.stop(), Pe(JE)), null === (LE = sC) || void 0 === LE || LE.dispose(), sC = null, null === (ME = RC) || void 0 === ME || ME.dispose(), RC = null, jC = null, null === (eE = QC) || void 0 === eE || eE(), QC = null, null === (AE = bC) || void 0 === AE || AE(), bC = null, null !== dC && (clearTimeout(dC), dC = null), null === (PE = HC) || void 0 === PE || PE.stop(), HC = null, DL(), hl.e.release(), xL();
      const TE = SC;
      SC = null;
      try {
        null === TE || void 0 === TE || TE.dispose()
      } catch (yE) {
        console.warn(`${bq} the sky's images didn't release`, yE)
      }(0, Al.g)(null), null === (oE = rq) || void 0 === oE || oE.pagePreviews().endSession(null === (0, nm.q)())
    }

    function ue(EE) {
      if (!(0, qE.e)() || null !== Gc) return;
      let mE = null,
        XE = null,
        uE = !1,
        OE = !1;
      const pE = {
        cancel: () => {
          var EE;
          uE = !0, OE || (0, Ql.c)().releaseHeld(), null !== mE && (clearTimeout(mE), mE = null), null === (EE = XE) || void 0 === EE || EE(), XE = null, Gc === pE && (Gc = null)
        }
      };
      Gc = pE;
      let lE = performance.now();
      const UE = () => {
          mE = setTimeout(DE, 500)
        },
        DE = () => {
          var DE, CE;
          if (mE = null, uE) return;
          const IE = (cE = function(EE) {
            var mE, XE;
            const uE = dq;
            return {
              on: (0, qE.e)(),
              playPage: sc,
              sessionLive: OC && null !== uE && !uE.isStopped && !Wc && !wc,
              inGame: null !== CI || null !== cI || null !== iI,
              replay: EE,
              leaveShown: null !== BI || null !== JI,
              socketOpen: null !== IC && !IC.left,
              leaveUnwalked: uI || tC || aC,
              previewsOpen: null !== rq && !rq.pagePreviews().canDropInstance(),
              previewsStopped: null !== (mE = null === (XE = rq) || void 0 === XE ? void 0 : XE.pagePreviews().isStopped) && void 0 !== mE && mE,
              loaderCan: (0, Vm.d)()
            }
          }(EE())).on ? cE.playPage ? cE.sessionLive ? cE.inGame ? {
            reason: "inGame",
            wait: "never"
          } : cE.replay ? {
            reason: "replay",
            wait: "never"
          } : cE.leaveShown ? {
            reason: "leaveShown",
            wait: "never"
          } : cE.loaderCan ? cE.previewsStopped ? {
            reason: "previewsStopped",
            wait: "never"
          } : cE.socketOpen ? {
            reason: "socketOpen",
            wait: "poll"
          } : cE.leaveUnwalked ? {
            reason: "leaveUnwalked",
            wait: "poll"
          } : cE.previewsOpen ? {
            reason: "previewsOpen",
            wait: "previews"
          } : null : {
            reason: "loaderCannot",
            wait: "never"
          } : {
            reason: "noSession",
            wait: "never"
          } : {
            reason: "notPlayPage",
            wait: "never"
          } : {
            reason: "off",
            wait: "never"
          };
          var cE;
          if (null === IE) return OE = !0, pE.cancel(), void
          function() {
            var EE, mE, XE, uE, OE, pE, lE, UE;
            const DE = dq;
            if (null === DE) return;
            const qE = performance.now();
            let CE = null;
            try {
              CE = (0, nm.r)()
            } catch {
              CE = null
            }
            const IE = null === CE ? 0 : CE.buffer.byteLength / 1048576;
            DE.retire(), Xe(), null === (EE = Fc) || void 0 === EE || EE(), Fc = null;
            const cE = null === (mE = null === (XE = rq) || void 0 === XE ? void 0 : XE.pagePreviews().dropInstance()) || void 0 === mE || mE;
            null === (uE = Nc) || void 0 === uE || null === (OE = uE.__destroy_into_raw) || void 0 === OE || OE.call(uE), Nc = null, dq = null, uC = null, Gq = null, vq = null, NI = !1, vI = null, (0, HX.e)(null), FI = null, tI = null, fC = null, BC = !1, EL.forgetInstance(), null === (pE = rq) || void 0 === pE || pE.pageBuiltInAnimationPack().forgetInstance(), null === (lE = VX.wasmNetReady) || void 0 === lE || lE.call(VX, (() => 0)), delete window[XU], JC = null;
            const LE = fc;
            if (fc = null, Kc = null === LE ? 0 : iX(LE), null === (UE = Bc) || void 0 === UE || UE.remove(), Bc = null, !cE) return void lM("the previews kept the page's renderer as the core recycled");
            try {
              var ME;
              null === (ME = CE) || void 0 === ME || ME.grow(0)
            } catch (eE) {
              console.warn(`${bq} the old core's memory would not detach its views`, eE)
            }
            if ((0, UU.j)(), !(0, Vm.p)()) return void lM("the loader kept the core's instance as it recycled");
            CE = null, OC = !1, UC = lC(), Wc = !1, wc = !0, vc++, mC.resume(), (0, wl.e)(), globalThis.__bloxdCoreRecycles = vc, console.info(`${bq} core recycled: ${IE.toFixed(1)} MiB wasm memory dropped in ${Math.round(performance.now()-qE)} ms`)
          }();
          const LE = null !== (DE = null === (CE = rq) || void 0 === CE ? void 0 : CE.pagePreviews()) && void 0 !== DE ? DE : null;
          if ("previews" !== IE.wait || null === LE) return "poll" !== IE.wait || performance.now() - lE >= 15e3 ? (pE.cancel(), void console.info(`${bq} core kept: ${IE.reason}`)) : void UE();
          XE = LE.onIdle((() => {
            XE = null, uE || (lE = performance.now(), UE())
          }))
        };
      (0, qE.d)().then((EE => {
        if (!uE) {
          if (null !== EE) return pE.cancel(), void console.info(`${bq} core kept: ${EE}`);
          lE = performance.now(), UE()
        }
      }))
    }

    function Oe() {
      mC.freeSounds()
    }

    function pe() {
      var EE;
      if (null === (EE = Gc) || void 0 === EE || EE.cancel(), !wc) return;
      wc = !1;
      const mE = performance.now();
      ac(xc, (() => {})), UC.then((EE => {
        console.info(`${bq} core rebooted after recycle ${vc}: ${null===EE?"failed":"running"} in ${Math.round(performance.now()-mE)} ms`)
      }))
    }

    function le(EE, mE) {
      var XE, uE;
      const OE = null !== (XE = null === (uE = oC) || void 0 === uE ? void 0 : uE.details()) && void 0 !== XE ? XE : {},
        pE = EE.site === hq || EE.site === jq || EE.site === ku.RENDER_RELOAD_SITE || EE.site === zq ? EE.error instanceof WebAssembly.RuntimeError || EE.error instanceof eu.c : !(0, Ju.D)(EE.error) && (0, Hu.C)(EE);
      pE && EE.error instanceof Error && (0, nm.P)(EE.error);
      const lE = pE || EE.site === Hu.q ? (0, ku.readTrap)(EE.error) : null,
        UE = null !== lE && (0, qu.h)(lE.kind, lE.refusedBytes) ? lE.refusedBytes : 0,
        DE = (0, vu.o)(),
        qE = null === JC ? (0, Il.k)(function() {
          try {
            return (0, nm.r)().buffer.byteLength
          } catch {
            return 0
          }
        }(), UE, DE) : JC.ceilingMayRefuse(UE, DE),
        CE = UE > 0 && !qE && UM() && !(0, wl.g)() ? (0, vu.p)() : void 0;
      var IE;
      if (Xe(), (0, wl.g)()) return ic.releaseNow(), console.warn(`${bq} the session stopped at ${EE.site} as the page reloads`, EE.error), void((0, Ju.D)(EE.error) || (null === (IE = EE.header) || void 0 === IE ? void 0 : IE.lastError) === pu.W.CoreBusy || (0, ku.reportStoppedCore)(EE, mE, lE, {
        memoryDetails: OE,
        memoryStep: CE
      }));
      (0, ku.showCrash)(EE, mE, lE, {
        memoryDetails: OE,
        memoryStep: CE
      })
    }

    function Ue(EE) {
      var mE, XE;
      let {
        text: uE,
        reload: OE,
        stillBlocked: pE
      } = EE;
      if (gc) return;
      gc = !0, Pc.done(), (0, EO.kb)(), null === (mE = BI) || void 0 === mE || mE.abort(), BI = null, hl.e.release();
      const lE = sc ? null !== (XE = uE.cancel) && void 0 !== XE ? XE : "general:back" : null;
      !async function(EE, mE, XE) {
        let uE = EE;
        for (; await xm(uE) && mE;) {
          if (null === XE || RX(!1) || RX(!0)) return void(0, ym.i)();
          uE = XE
        }
        sc && (0, ym.h)("/")
      }({
        ...uE,
        cancel: lE
      }, OE, null === pE ? null : {
        ...pE,
        cancel: lE
      })
    }

    function De(EE, mE) {
      const XE = performance.now();
      return !(XE - OI[EE] < Wq) && (OI[EE] = XE, console.warn(`${bq} ${mE}`), !0)
    }

    function qe(EE) {
      const {
        input: mE,
        net: XE,
        worker: uE
      } = EE.rings, OE = EE.optionsDropped, pE = mE.dropped + OE + XE.dropped + uE.dropped + lI;
      pE !== pI && De("dropped", `${pE} records dropped so far (input ${mE.dropped}, options ${OE}, net ${XE.dropped}, worker ${uE.dropped}, net-out ${lI})`) && (pI = pE)
    }

    function Ce() {
      var EE, mE;
      const XE = (0, tu.e)();
      if (null === XE) return null;
      const uE = (0, zl.e)((0, LO.j)(XE), (0, Ql.c)().distanceCeiling());
      return {
        ...uE,
        horizontal: Math.min(uE.horizontal, null !== (EE = null === (mE = oC) || void 0 === mE ? void 0 : mE.shedDistanceInUse()) && void 0 !== EE ? EE : 1 / 0)
      }
    }

    function Ie(EE) {
      var mE;
      return (null === (mE = fc) || void 0 === mE ? void 0 : mE.surface) === EE
    }
    const ce = new WeakSet;

    function Le(EE) {
      var mE, XE;
      return {
        samples: NI ? aI : null,
        sunShadows: EE,
        renderDistance: null !== (mE = null === (XE = Ce()) || void 0 === XE ? void 0 : XE.horizontal) && void 0 !== mE ? mE : null
      }
    }

    function Me(EE) {
      LI = EE, (0, EO.W)()
    }

    function ee() {
      var EE, mE, XE;
      const uE = Ce();
      return {
        ...null === (EE = oC) || void 0 === EE ? void 0 : EE.pageKillSnapshot(),
        renderDistance: null !== (mE = null === uE || void 0 === uE ? void 0 : uE.horizontal) && void 0 !== mE ? mE : null,
        renderDistanceVertical: null !== (XE = null === uE || void 0 === uE ? void 0 : uE.vertical) && void 0 !== XE ? XE : null,
        chunkCap: TC,
        budgetBasis: yC,
        renderBackend: (0, wl.M)(),
        adPreload: MI,
        ...(0, Ql.c)().snapshot(),
        ...vc > 0 && {
          coreRecycles: vc
        },
        ...(0, dE.e)(),
        ...(0, uU.c)(),
        ...(0, mO.d)(LI)
      }
    }

    function Ae() {
      var EE, mE, XE, uE;
      if (null === oC) return wc ? function() {
        const EE = new LU.e(null, {
            storedChunks: () => 0,
            gpuBytes: () => Kc,
            jsHeapBytes: LU.p,
            jsHeapFloorBytes: (0, LU.l)((0, OO.d)())
          }),
          mE = (0, nm.M)() ? (0, nm.r)().buffer.byteLength : 0;
        return EE.read(mE), {
          wasmMainMiB: Math.round(mE / 1048576 * 10) / 10,
          wasmWorkersMiB: 0,
          coreRecycles: vc,
          ...EE.snapshot(),
          renderBackend: (0, wl.M)(),
          dpr: window.devicePixelRatio
        }
      }() : {};
      const OE = null !== (EE = null === (mE = tI) || void 0 === mE ? void 0 : mE.canvas) && void 0 !== EE ? EE : null;
      return {
        ...oC.pageKillSnapshot(),
        renderBackend: (0, wl.M)(),
        canvasW: null !== (XE = null === OE || void 0 === OE ? void 0 : OE.width) && void 0 !== XE ? XE : null,
        canvasH: null !== (uE = null === OE || void 0 === OE ? void 0 : OE.height) && void 0 !== uE ? uE : null,
        canvasMP: null === OE ? null : Math.round(OE.width * OE.height / 1e5) / 10,
        dpr: window.devicePixelRatio,
        msaa: null === OE ? null : aI,
        ...vc > 0 && {
          coreRecycles: vc
        }
      }
    }

    function Pe(EE) {
      var mE;
      console.info(`${bq} wasm memory at the session's end`, EE.details());
      const {
        wasmMainMiB: XE,
        wasmWorkersMiB: uE,
        peakStoredChunks: OE
      } = EE.pageKillSnapshot(), pE = navigator.deviceMemory;
      (0, oE.logClientMeasurement)("wasm_memory_end", {
        wasmMainMiB: XE,
        wasmWorkersMiB: uE,
        peakStoredChunks: OE
      }, {
        client: "wasm",
        renderBackend: null !== (mE = (0, wl.M)()) && void 0 !== mE ? mE : "none",
        os: (0, XO.getOperatingSystem)(),
        deviceMemory: String(null !== pE && void 0 !== pE ? pE : "unreported")
      })
    }

    function oe() {
      null !== oC && (oC.refreshStats(), Pe(oC))
    }

    function Je(EE, mE) {
      if (!EE.isStopped) try {
        mE()
      } catch (XE) {
        EE.crash(Hu.r, XE)
      }
    }

    function Te() {
      return MC ??= XE.e(97).then((() => XE(54843))).catch((EE => {
        throw MC = null, EE
      })), MC
    }
    async function ye() {
      const {
        createWorldgenWorker: EE,
        worldgenWorkerReady: mE
      } = await Te();
      return await mE(), EE
    }

    function be(EE) {
      var mE;
      null === (mE = MC) || void 0 === mE || mE.then(EE, (() => {}))
    }
    const He = {
      joined: () => CI,
      halted: () => Wc
    };

    function he() {
      return performance.now() - Math.max(nC, VC) >= xq
    }

    function je(EE) {
      const mE = document.hidden || ZC ? "all" : "budget";
      ZC = !0;
      const XE = sM(EE, !1, mE, !0, "starved");
      var uE;
      XE && (qe(EE), null === (uE = oC) || void 0 === uE || uE.afterFrame());
      return XE
    }

    function ze(EE) {
      EE.isStopped || 0 === EE.rings.net.cursor || he() && !je(EE) || EE.rings.net.cursor > 0 && performance.now() - VC >= xq / 2 && function(EE) {
        dC ??= setTimeout((() => {
          dC = null, ze(EE)
        }), xq)
      }(EE)
    }

    function Qe(EE, mE) {
      return async function(EE, mE, XE) {
        let {
          stop: uE,
          stillWanted: OE,
          beforeReload: pE
        } = XE;
        const lE = await (0, Vp.m)(EE, {
          stillWanted: OE,
          beforeReload: async () => {
            uE(), await Promise.all([(0, ku.flushCrashReports)(ym.d), null === pE || void 0 === pE ? void 0 : pE()])
          },
          reload: ym.i
        });
        return lE || mE(), lE
      }(EE, mE, {
        ...arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {},
        stop: Xe
      })
    }
    let Se = !1;

    function ie() {
      return Se = !0, async function(EE, mE, uE) {
        const {
          gamePackSource: OE
        } = await XE.e(156).then((() => XE(43936)));
        await PM.packStep(EE, ((XE, pE) => XE.packForGame(EE, OE(mE), pE, uE)), uE)
      }(...arguments)
    }

    function se(EE) {
      ! function(EE, mE) {
        EE((EE => {
          null === EE || void 0 === EE || EE.subscribe((EE => {
            let {
              pack: XE,
              gameSource: uE
            } = EE;
            mE(null === uE || null === XE ? null : {
              pack: XE,
              source: "" === uE ? null : uE
            })
          }))
        }))
      }(MM, EE)
    }
    let Re = !1,
      Be = null,
      fe = !1,
      Ke = !1;

    function ge() {
      var EE;
      Re || (Re = !0, gm = (EE, mE) => (0, zm.A)(Qm.c.get().getCurrentLanguageCode(), EE, mE), dc("play", Jm), (0, LE.q)(new Ze), UE.gameBridge.attach(Dm), Ge().catch((() => {})), (0, Em.r)((EE => {
        sm(EE.setTextHost)
      })), EE = Ne, fI.add(EE), function(EE) {
        for (const mE of WC) EE(mE);
        xC.add(EE)
      }((EE => {
        xe(We[EE])
      })))
    }
    const We = {
      booted: pE.o.INITIALISE_NOA,
      texturesIn: pE.o.REGISTRATION,
      modelsIn: pE.o.SETUP_LIFEFORMS
    };

    function xe(EE) {
      DE.n.DI("matchmakeAndPlayStepCompleted", {
        step: EE,
        totalSubSteps: 1
      })
    }

    function Ne(EE) {
      if (!fe) return;
      const {
        gameNameWithVariation: mE,
        lobbyName: XE
      } = (0, LE.d)();
      if (EE.code === uE.e.serverUpdating.code && !(0, LE.i)()) return (new Ze).leaveLive(), void we(mE, XE);
      YE.b.leftGame(mE, EE.code), DE.n.DI("unwantedLeftGame", {
        reason: Fe(EE),
        requiresRefresh: EE.requiresRefresh,
        canReconnect: null !== EE.reconnect,
        automaticallyReconnect: EE.reconnecting,
        canPlayAgain: EE.canPlayAgain,
        gameNameWithVariation: mE,
        lobbyName: XE,
        leaveCode: EE.code
      }), (new Ze).leaveLive()
    }

    function Fe(EE) {
      return null !== EE.reasonKey ? {
        translationKey: EE.reasonKey
      } : "gameOrPluginKick" === EE.name ? (0, Nm.e)(EE.reason) : `You have disconnected from the server.\n${EE.reason}`
    }

    function we(EE, mE) {
      var uE;
      uE = (0, CE.z)(EE, mE), Promise.resolve().then((() => XE(2050))).then((EE => {
        let {
          navigatePreserveSearch: mE
        } = EE;
        mE(uE)
      })).catch((EE => {
        console.warn("[bloxd-wasm-client] the page's router didn't navigate: loading the page instead", EE), (0, ym.h)(uE)
      }))
    }

    function Ge() {
      return Be ??= Promise.all([XE.e(100), XE.e(102), XE.e(101), XE.e(103), XE.e(99), XE.e(119), XE.e(337), XE.e(338), XE.e(109), XE.e(325), XE.e(304), XE.e(295), XE.e(122), XE.e(63)]).then((() => XE(43872))).then((EE => {
        try {
          EE.attachPlayGameSources()
        } catch (mE) {
          throw console.error("[bloxd-wasm-client] the play sources did not attach", mE),
            function(EE) {
              UC.then((mE => {
                null === mE || mE.isStopped || Wc ? console.warn(`${bq} the play sources threw as they attached, after the client stopped`, EE) : le({
                  site: zq,
                  error: EE,
                  header: null
                }, XC)
              }))
            }(mE), mE
        }
      }), (EE => {
        throw Be = null, new Em.b(EE)
      })), Be
    }

    function ve() {
      const EE = (0, Cm.h)().catch((EE => {
        throw new Em.b(EE)
      }));
      return Promise.all([Ge(), EE]).then((() => {}))
    }
    async function ne(EE, mE) {
      ge(), Se = !0, fe = !0;
      let XE = {
          place: EE.place,
          matchedAt: EE.matchedAt
        },
        lE = EE.place.gameNameWithVariation;
      const UE = (0, cE.d)();
      let DE = null;
      const qE = await XL({
        matchmake: async () => {
          let mE = XE;
          if (XE = null, null === mE) {
            const XE = await EE.rematch();
            if (XE.isError()) throw DE = XE.asError().forward(), new Error(XE.asError().message);
            mE = {
              place: XE.getValue(),
              matchedAt: performance.now()
            }
          }
          lE = mE.place.gameNameWithVariation, await (0, AE.f)();
          return {
            target: await (0, Lm.d)(EE.userContext, mE.place, eM(), UE),
            matchedAt: mE.matchedAt,
            freshMs: Lm.b
          }
        },
        pageReady: ve,
        onFailure: (EE, mE) => {
          null === DE && function(EE, mE) {
            Pc.done(), (0, ku.reportPageJoinFailure)(EE, XC, mE)
          }(EE, {
            sinceJoinStartMs: mE,
            game: lE
          })
        },
        rejoin: () => () => {},
        invalidateTrafficCode: () => EE.userContext.invalidateTrafficCode(),
        signal: mE
      });
      switch (qE.kind) {
        case "joined":
          if (UE) {
            setTimeout((() => {
              FE.ready()
            }), 0);
            const {
              game: EE
            } = qE;
            (0, cE.t)((() => {
              EE.endJoinAd() && ((0, eE.y)(), FE.adEnded())
            }))
          }
          return Ke || (Ke = !0, nE.f.setItem(GE.mc, nE.f.getItem(GE.mc) + 1), (0, vE.is99NightsCrazyGamesBundle)() && nE.f.setItem(GE.ic, nE.f.getItem(GE.ic) + 1)), fe ? (xe(pE.o.CONNECT_TO_GAME_SERVER), xe(pE.o.SHADER_PACK), function() {
            var EE, mE;
            return null !== (EE = null === (mE = fC) || void 0 === mE ? void 0 : mE.runsInJoinedGame()) && void 0 !== EE && EE
          }() && (0, wE.reportShaderPackSession)(EE.userContext, lE).catch((EE => {
            console.error("Failed to report the shader pack session", EE)
          })), function() {
            const EE = function() {
              var EE, mE;
              return null !== (EE = null === (mE = fC) || void 0 === mE ? void 0 : mE.couldntRunInJoinedGame()) && void 0 !== EE ? EE : null
            }();
            null !== EE && (0, wE.reportShaderPackCouldntRun)(EE)
          }(), OE.d.value(void 0)) : re("The server ended the game as it joined");
        case "failed":
          if (!qE.reloading) {
            if (null !== DE) return DE;
            if ((qE.error instanceof Im.n || qE.error instanceof Im.e) && qE.error.code === uE.e.serverUpdating.code) {
              if (mE.aborted) return re("Left the game while it loaded");
              const {
                gameNameWithVariation: EE,
                lobbyName: XE
              } = (0, LE.d)();
              return we(EE, XE), re("The server is updating")
            }
            return qE.error instanceof Tm.b ? OE.d.errorWithCode(qE.error.messageKey, pE.o.SHADER_PACK, {
              severity: "medium"
            }) : OE.d.errorWithCode(function(EE) {
              if (EE instanceof Im.v || EE instanceof ZE.d) return EE.message;
              if (Ve(EE)) return (0, qm.h)(EE.code, EE.serverText);
              return qm.b
            }(qE.error), pE.o.CONNECT_TO_GAME_SERVER, {
              error: Ye(qE.error) ? qE.error : void 0,
              severity: ke(qE.error),
              gameServerUnreachable: (0, cm.d)(qE.error),
              joinFailure: (0, cm.j)(qE.error),
              rematch: (0, kE.c)(qE.error),
              gameRefused: (0, rE.b)(qE.error)
            })
          }
          return re("Reloading into the new build");
        case "stopped":
          return re("The game client stopped, and shows why");
        case "zu":
          return re("Left the game while it loaded")
      }
    }

    function Ve(EE) {
      return EE instanceof Im.n || EE instanceof Im.e && "attach" !== EE.stage
    }

    function Ye(EE) {
      return !(EE instanceof Im.v) && !Ve(EE) && void 0 === (0, cm.d)(EE)
    }

    function ke(EE) {
      return Ve(EE) ? EE instanceof Im.e && (0, qm.d)(EE.code).requiresRefresh ? "medium" : "low" : Ye(EE) || EE instanceof Im.v ? "medium" : "low"
    }

    function re(EE) {
      return OE.d.errorWithCode(EE, pE.o.CONNECT_TO_GAME_SERVER, {
        severity: "low",
        zu: !0
      })
    }
    class Ze {
      leave(EE) {
        if ((0, dE.b)()) {
          var mE, XE;
          if ((0, lE.b)()) return;
          (0, ME.c)(!0 === (null === (mE = (0, dE.m)()) || void 0 === mE || null === (XE = mE.currentViewer) || void 0 === XE ? void 0 : XE.unsavedChanges), EE)
        } else this.leaveLive()
      }
      leaveLive() {
        var EE;
        Se && (null === (EE = eM()) || void 0 === EE || EE.endGamePack());
        if (!fe) return;
        fe = !1, (0, VE.g)();
        try {
          var mE;
          null === (mE = (0, Em.q)()) || void 0 === mE || mE.clearWasmCameraScreen()
        } catch (uE) {
          console.error("[bloxd-wasm-client] the camera screen didn't clear", uE)
        }
        const {
          gameNameWithVariation: XE
        } = (0, LE.d)();
        try {
          JL((0, qE.e)())
        } finally {
          (0, LE.s)({
            websocketUrl: null
          }), DE.n.DI("leaveGame", {
            gameNameWithVariation: XE
          }), (0, IE.Y)(), ue(dE.b)
        }
      }
      isReplay() {
        return (0, dE.b)()
      }
    }
  },
  43774: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => OE,
      e: () => uE,
      i: () => UE,
      j: () => lE
    });
    const uE = 12e4,
      OE = 3e4,
      pE = {
        hidden: () => "undefined" !== typeof document && document.hidden,
        listen: EE => "undefined" === typeof document ? () => {} : (document.addEventListener("visibilitychange", EE), () => {
          document.removeEventListener("visibilitychange", EE)
        })
      };

    function lE(EE) {
      return `it sent no start within ${Math.round(EE)} ms`
    }
    class UE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => performance.now(),
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : pE;
        this.timeoutMs = EE, this.onTimeout = mE, this.now = XE, this.visibility = uE, this.timer = null, this.counted = 0, this.step = null, this.unlisten = void 0, this.unlisten = uE.listen((() => {
          this.onVisibility()
        })), uE.hidden() || this.next()
      }
      cancel() {
        this.pause(), this.unlisten()
      }
      onVisibility() {
        this.visibility.hidden() ? (this.counted += this.credit(), this.pause()) : null === this.timer && this.next()
      }
      credit() {
        const EE = this.step;
        return null === EE ? 0 : Math.min(this.now() - EE.at, EE.ms)
      }
      pause() {
        null !== this.timer && (clearTimeout(this.timer), this.timer = null), this.step = null
      }
      next() {
        const EE = this.timeoutMs - this.counted;
        if (EE <= 0) return void this.arm(1e3, (() => {
          this.cancel(), this.onTimeout(this.counted)
        }));
        const mE = Math.min(EE, 5e3);
        this.step = {
          at: this.now(),
          ms: mE
        }, this.arm(mE, (() => {
          this.counted += this.credit(), this.step = null, this.next()
        }))
      }
      arm(EE, mE) {
        this.timer = setTimeout((() => {
          this.timer = null, mE()
        }), EE)
      }
    }
  },
  38573: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => OE
    });
    var uE = XE(939);

    function OE(EE) {
      return [Math.max(uE.f.maxChunkHorizAddDistance, EE[0]), Math.max(uE.f.maxChunkVertAddDistance, EE[1])]
    }
  },
  43694: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => uE
    });
    const uE = {
      roomsPerServerMax: 30,
      timeForPlayerToConnect: 3e4,
      seatReservationSeconds: 15,
      healthWindowMs: 3e5,
      minAttemptsForRoomHealthWindow: 6,
      minAttemptsForServerHealthWindow: 20,
      minAttemptsForEmptyServerHealthWindow: 6,
      playerTimeoutThreshold: .8,
      gameServerMatchmakingHeartbeatInterval: 2e3,
      gameServerMatchmakingAnalyticsHeartbeatInterval: 1e4,
      SetRoomsHeartbeatBackoffMultiplier: 1.5,
      SetRoomsHeartbeatMaxInterval: 1e4,
      AnalyticsHeartbeatBackoffMultiplier: 1.2,
      AnalyticsHeartbeatMaxInterval: 3e4,
      defaultSubtractionFromMaxPlayersForSoftCap: 2,
      saveExpectedPlayersEvery: 1e4,
      unregisterFrozenGameServersIntervalMs: 1e3,
      gameServerFrozenThresholdMs: 3e4,
      matchmakingSkipsDrainingLobbies: !0,
      minNotDrainingShareToSkipDrainingLobbies: .5,
      drainingSessionLobbyFillMs: 3e5
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);