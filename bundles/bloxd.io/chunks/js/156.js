export const id = 156;
export const ids = [156, 157];
export const modules = {
  7992: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => ZF,
      f: () => UF
    });
    var EF = yF(1484),
      VF = yF(1984);
    async function UF(FF, LF) {
      try {
        return await VF.b.getGame(FF, LF, !0)
      } catch (yF) {
        if ((0, VF.c)(yF)) throw yF;
        return console.error("Failed to get game, asking again", yF), await VF.b.getGame(FF, LF, !0)
      }
    }
    async function ZF(FF) {
      const LF = await fetch(`${EF.clientSideServerUrls.s3Url}/${FF}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === LF.status || 403 === LF.status) return null;
      if (!LF.ok) throw new Error(`Failed to download the texture pack (${LF.status})`);
      return await LF.json()
    }
  },
  13116: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => AF,
      g: () => uF,
      j: () => HF,
      n: () => rF,
      q: () => CF
    });
    var EF = yF(683),
      VF = yF(1512),
      UF = yF(2419);
    const ZF = 5e3;

    function pF(FF) {
      return FF.code !== EF.q.REQUEST_TO_MATCHMAKING || !0 === FF.debugResult.hL ? null : void 0 !== FF.debugResult.error ? (0, UF.e)(FF.debugResult.error) ? "unreachable" : null : FF.message === EF.s || FF.message === EF.m ? "noServer" : null
    }

    function uF(FF, LF) {
      return VF.d.errorWithCode(FF, EF.q.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== LF && Number.isFinite(LF) ? {
          retryAfterMs: LF
        } : {}
      })
    }

    function HF(FF) {
      return VF.d.errorWithCode(String(FF), EF.q.REQUEST_TO_MATCHMAKING, {
        error: FF,
        severity: "medium"
      })
    }
    const NF = new WeakSet;

    function rF(FF) {
      NF.add(FF)
    }
    class AF {
      constructor(FF, LF) {
        this.joinSignal = FF, this.onWaiting = LF, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, NF.has(FF) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const yF = function(FF, LF) {
            let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const EF = Math.min(Math.max(FF * 2 ** LF, 2e3), 15e3);
            return Math.round(EF * (.75 + .5 * yF()))
          }(FF, null === LF ? this.restartWaits : this.transientWaits),
          EF = performance.now();
        let VF;
        return null === LF ? (this.deadline ??= EF + 18e4, VF = this.deadline) : (this.transientDeadline ??= LF + 6e4, VF = this.transientDeadline), EF + yF > VF ? "over" : (null === LF ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(FF, LF) {
            if (LF.aborted) return Promise.resolve(!1);
            return new Promise((yF => {
              const EF = () => {
                  clearTimeout(VF), yF(!1)
                },
                VF = setTimeout((() => {
                  LF.removeEventListener("abort", EF), yF(!0)
                }), FF);
              LF.addEventListener("abort", EF, {
                once: !0
              })
            }))
          }(yF, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function CF(FF, LF, yF) {
      let EF = FF,
        UF = !1;
      for (;;) {
        var uF;
        if (!EF.result.isError()) return yF.placed(), EF;
        const FF = EF.result.asError(),
          {
            retryAfterMs: HF,
            ...NF
          } = FF.debugResult,
          rF = void 0 === HF ? pF(FF) : null;
        if (void 0 === HF && null === rF) return EF;
        const AF = await yF.waitToAskAgain(null !== HF && void 0 !== HF ? HF : ZF, null === rF ? null : null !== (uF = EF.askedAt) && void 0 !== uF ? uF : EF.at);
        if ("left" === AF) return null;
        if ("over" === AF) {
          if (null !== rF && !UF) return EF;
          return {
            result: VF.d.errorWithCode(FF.message, FF.code, {
              ...NF,
              serverWaitEnded: !0
            }),
            at: EF.at,
            askedAt: EF.askedAt
          }
        }
        UF ||= null !== rF, EF = await LF("unreachable" === rF)
      }
    }
  },
  44473: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      gamePackSource: () => VF
    });
    var EF = yF(7992);

    function VF(FF) {
      return {
        packKey: async LF => (await (0, EF.f)(FF, LF)).customTexturePackKey,
        fetchPack: EF.e
      }
    }
  },
  55360: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      fetchGuestContext: () => JF,
      guestJoinTarget: () => wF,
      guestJoinWithPack: () => eF,
      guestPackForGame: () => GF,
      invalidateGuestTrafficCode: () => MF
    });
    var EF = yF(1512),
      VF = yF(1484),
      UF = yF(1984),
      ZF = yF(104),
      pF = yF(42206),
      uF = yF(13116),
      HF = yF(1379),
      NF = yF(41842),
      rF = yF(44473),
      AF = yF(44210);

    function CF() {
      if (ZF.featureFlags.useTurnstile) throw new NF.TurnstilePageError
    }

    function JF() {
      return (0, HF.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((FF => (console.warn("the guest context didn't load", FF), null)))
    }
    async function GF(FF, LF, yF, EF) {
      try {
        const VF = await yF;
        if (null === VF) return void console.warn(`the texture pack step for ${FF} has no guest context: the pack in play stays`);
        await LF.packForGame(FF, (0, rF.gamePackSource)(VF), EF)
      } catch (VF) {
        console.warn(`the texture pack step for ${FF} failed: the pack in play stays`, VF)
      }
    }
    async function eF(FF, LF, yF, EF) {
      CF();
      const VF = JF();
      return await yF(((LF, yF) => GF(FF, LF, VF, yF))), wF(FF, LF, EF(), await VF)
    }
    let bF = null,
      vF = null;
    async function QF() {
      if ((null === bF || bF.hasExpired()) && (vF ??= (0, HF.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((FF => {
          bF = FF
        })).finally((() => {
          vF = null
        })), await vF), null === bF) throw new Error("no guest context to post as");
      return bF.getMetricsCookies()
    }
    async function MF() {
      var FF;
      await (null === (FF = bF) || void 0 === FF ? void 0 : FF.invalidateTrafficCode())
    }
    async function wF(FF, LF, yF) {
      let ZF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      CF();
      const NF = null !== ZF && void 0 !== ZF ? ZF : await (0, HF.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (bF = NF, NF.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const rF = await async function(FF, LF, yF) {
        const VF = async VF => {
          const ZF = performance.now();
          let HF;
          try {
            const ZF = await UF.b.matchmakePlayer(FF, LF, yF, (0, pF.c)(), VF);
            HF = "gameServerHost" in ZF ? EF.d.value(ZF) : (0, uF.g)(ZF.failReason)
          } catch (rF) {
            HF = (0, uF.j)(rF)
          }
          return {
            result: HF,
            at: performance.now(),
            askedAt: ZF
          }
        }, ZF = new uF.d((new AbortController).signal, (() => {})), HF = await (0, uF.q)(await VF(!1), VF, ZF);
        if (!HF.result.isError()) return HF.result.getValue();
        const NF = HF.result.asError(),
          {
            error: rF
          } = NF.debugResult;
        if (rF instanceof Error) throw rF;
        if (void 0 !== rF) throw new Error(NF.message);
        throw new Error(`matchmaking refused: ${NF.message}`)
      }(NF, LF, FF), JF = performance.now(), GF = VF.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(rF.gameServerHost);
      if (GF.isError()) throw new Error(`no socket URL for ${rF.gameServerHost}: ${GF.asError().message}`);
      const eF = {
        endpoint: GF.getValue(),
        gameNameWithVariation: rF.gameNameWithVariation,
        lobbyName: rF.lobbyName
      };
      return {
        target: {
          ...await (0, AF.h)(NF, eF, yF, !1),
          postCookies: QF
        },
        matchedAt: JF,
        freshMs: AF.e
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);