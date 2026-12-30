export const id = 161;
export const ids = [161, 162];
export const modules = {
  8734: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => nm,
      h: () => Om
    });
    var am = Qm(1485),
      Xm = Qm(1994);
    async function Om(mm, xm) {
      try {
        return await Xm.b.getGame(mm, xm, !0)
      } catch (Qm) {
        if ((0, Xm.c)(Qm)) throw Qm;
        return console.error("Failed to get game, asking again", Qm), await Xm.b.getGame(mm, xm, !0)
      }
    }
    async function nm(mm) {
      const xm = await fetch(`${am.clientSideServerUrls.s3Url}/${mm}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === xm.status || 403 === xm.status) return null;
      if (!xm.ok) throw new Error(`Failed to download the texture pack (${xm.status})`);
      return await xm.json()
    }
  },
  13742: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => em,
      f: () => Ym,
      g: () => cm,
      k: () => ym,
      l: () => Fm
    });
    var am = Qm(433),
      Xm = Qm(1497),
      Om = Qm(2466);
    const nm = 5e3;

    function gm(mm) {
      return mm.code !== am.k.REQUEST_TO_MATCHMAKING || !0 === mm.debugResult.bQ ? null : void 0 !== mm.debugResult.error ? (0, Om.f)(mm.debugResult.error) ? "unreachable" : null : mm.message === am.m || mm.message === am.j ? "noServer" : null
    }

    function Ym(mm, xm) {
      return Xm.b.errorWithCode(mm, am.k.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== xm && Number.isFinite(xm) ? {
          retryAfterMs: xm
        } : {}
      })
    }

    function cm(mm) {
      return Xm.b.errorWithCode(String(mm), am.k.REQUEST_TO_MATCHMAKING, {
        error: mm,
        severity: "medium"
      })
    }
    const Km = new WeakSet;

    function ym(mm) {
      Km.add(mm)
    }
    class em {
      constructor(mm, xm) {
        this.joinSignal = mm, this.onWaiting = xm, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, Km.has(mm) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const Qm = function(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const am = Math.min(Math.max(mm * 2 ** xm, 2e3), 15e3);
            return Math.round(am * (.75 + .5 * Qm()))
          }(mm, null === xm ? this.restartWaits : this.transientWaits),
          am = performance.now();
        let Xm;
        return null === xm ? (this.deadline ??= am + 18e4, Xm = this.deadline) : (this.transientDeadline ??= xm + 6e4, Xm = this.transientDeadline), am + Qm > Xm ? "over" : (null === xm ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(mm, xm) {
            if (xm.aborted) return Promise.resolve(!1);
            return new Promise((Qm => {
              const am = () => {
                  clearTimeout(Xm), Qm(!1)
                },
                Xm = setTimeout((() => {
                  xm.removeEventListener("abort", am), Qm(!0)
                }), mm);
              xm.addEventListener("abort", am, {
                once: !0
              })
            }))
          }(Qm, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function Fm(mm, xm, Qm) {
      let am = mm,
        Om = !1;
      for (;;) {
        var Ym;
        if (!am.result.isError()) return Qm.placed(), am;
        const mm = am.result.asError(),
          {
            retryAfterMs: cm,
            ...Km
          } = mm.debugResult,
          ym = void 0 === cm ? gm(mm) : null;
        if (void 0 === cm && null === ym) return am;
        const em = await Qm.waitToAskAgain(null !== cm && void 0 !== cm ? cm : nm, null === ym ? null : null !== (Ym = am.askedAt) && void 0 !== Ym ? Ym : am.at);
        if ("left" === em) return null;
        if ("over" === em) {
          if (null !== ym && !Om) return am;
          return {
            result: Xm.b.errorWithCode(mm.message, mm.code, {
              ...Km,
              serverWaitEnded: !0
            }),
            at: am.at,
            askedAt: am.askedAt
          }
        }
        Om ||= null !== ym, am = await xm("unreachable" === ym)
      }
    }
  },
  44803: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      gamePackSource: () => Xm
    });
    var am = Qm(8734);

    function Xm(mm) {
      return {
        packKey: async xm => (await (0, am.h)(mm, xm)).customTexturePackKey,
        fetchPack: am.e
      }
    }
  },
  55899: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      fetchGuestContext: () => bm,
      guestJoinTarget: () => Am,
      guestJoinWithPack: () => Dm,
      guestPackForGame: () => Vm,
      invalidateGuestTrafficCode: () => Jm
    });
    var am = Qm(1497),
      Xm = Qm(1485),
      Om = Qm(1994),
      nm = Qm(89),
      gm = Qm(42589),
      Ym = Qm(13742),
      cm = Qm(1397),
      Km = Qm(42237),
      ym = Qm(44803),
      em = Qm(44530);

    function Fm() {
      if (nm.featureFlags.useTurnstile) throw new Km.TurnstilePageError
    }

    function bm() {
      return (0, cm.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((mm => (console.warn("the guest context didn't load", mm), null)))
    }
    async function Vm(mm, xm, Qm, am) {
      try {
        const Xm = await Qm;
        if (null === Xm) return void console.warn(`the texture pack step for ${mm} has no guest context: the pack in play stays`);
        await xm.packForGame(mm, (0, ym.gamePackSource)(Xm), am)
      } catch (Xm) {
        console.warn(`the texture pack step for ${mm} failed: the pack in play stays`, Xm)
      }
    }
    async function Dm(mm, xm, Qm, am) {
      Fm();
      const Xm = bm();
      return await Qm(((xm, Qm) => Vm(mm, xm, Xm, Qm))), Am(mm, xm, am(), await Xm)
    }
    let um = null,
      Pm = null;
    async function tm() {
      if ((null === um || um.hasExpired()) && (Pm ??= (0, cm.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((mm => {
          um = mm
        })).finally((() => {
          Pm = null
        })), await Pm), null === um) throw new Error("no guest context to post as");
      return um.getMetricsCookies()
    }
    async function Jm() {
      var mm;
      await (null === (mm = um) || void 0 === mm ? void 0 : mm.invalidateTrafficCode())
    }
    async function Am(mm, xm, Qm) {
      let nm = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      Fm();
      const Km = null !== nm && void 0 !== nm ? nm : await (0, cm.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (um = Km, Km.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const ym = await async function(mm, xm, Qm) {
        const Xm = async Xm => {
          const nm = performance.now();
          let cm;
          try {
            const nm = await Om.b.matchmakePlayer(mm, xm, Qm, (0, gm.c)(), Xm);
            cm = "gameServerHost" in nm ? am.b.value(nm) : (0, Ym.f)(nm.failReason)
          } catch (ym) {
            cm = (0, Ym.g)(ym)
          }
          return {
            result: cm,
            at: performance.now(),
            askedAt: nm
          }
        }, nm = new Ym.d((new AbortController).signal, (() => {})), cm = await (0, Ym.l)(await Xm(!1), Xm, nm);
        if (!cm.result.isError()) return cm.result.getValue();
        const Km = cm.result.asError(),
          {
            error: ym
          } = Km.debugResult;
        if (ym instanceof Error) throw ym;
        if (void 0 !== ym) throw new Error(Km.message);
        throw new Error(`matchmaking refused: ${Km.message}`)
      }(Km, xm, mm), bm = performance.now(), Vm = Xm.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(ym.gameServerHost);
      if (Vm.isError()) throw new Error(`no socket URL for ${ym.gameServerHost}: ${Vm.asError().message}`);
      const Dm = {
        endpoint: Vm.getValue(),
        gameNameWithVariation: ym.gameNameWithVariation,
        lobbyName: ym.lobbyName
      };
      return {
        target: {
          ...await (0, em.c)(Km, Dm, Qm, !1),
          postCookies: tm
        },
        matchedAt: bm,
        freshMs: em.b
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);