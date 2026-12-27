export const id = 159;
export const ids = [159, 160];
export const modules = {
  8580: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => GZ
    });
    var aZ = QZ(1514),
      sZ = QZ(1957);
    async function GZ(ZZ, fZ) {
      try {
        return await sZ.c.getGame(ZZ, fZ, !0)
      } catch (QZ) {
        if ((0, sZ.e)(QZ)) throw QZ;
        return console.error("Failed to get game, asking again", QZ), await sZ.c.getGame(ZZ, fZ, !0)
      }
    }
    async function pZ(ZZ) {
      const fZ = await fetch(`${aZ.clientSideServerUrls.s3Url}/${ZZ}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === fZ.status || 403 === fZ.status) return null;
      if (!fZ.ok) throw new Error(`Failed to download the texture pack (${fZ.status})`);
      return await fZ.json()
    }
  },
  13607: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => CZ,
      g: () => rZ,
      i: () => NZ,
      l: () => IZ,
      p: () => KZ
    });
    var aZ = QZ(459),
      sZ = QZ(1552),
      GZ = QZ(2374);
    const pZ = 5e3;

    function yZ(ZZ) {
      return ZZ.code !== aZ.n.REQUEST_TO_MATCHMAKING || !0 === ZZ.debugResult.GZ ? null : void 0 !== ZZ.debugResult.error ? (0, GZ.b)(ZZ.debugResult.error) ? "unreachable" : null : ZZ.message === aZ.o || ZZ.message === aZ.k ? "noServer" : null
    }

    function rZ(ZZ, fZ) {
      return sZ.d.errorWithCode(ZZ, aZ.n.REQUEST_TO_MATCHMAKING, {
        severity: "low",
        ...void 0 !== fZ && Number.isFinite(fZ) ? {
          retryAfterMs: fZ
        } : {}
      })
    }

    function NZ(ZZ) {
      return sZ.d.errorWithCode(String(ZZ), aZ.n.REQUEST_TO_MATCHMAKING, {
        error: ZZ,
        severity: "medium"
      })
    }
    const gZ = new WeakSet;

    function IZ(ZZ) {
      gZ.add(ZZ)
    }
    class CZ {
      constructor(ZZ, fZ) {
        this.joinSignal = ZZ, this.onWaiting = fZ, this.deadline = null, this.transientDeadline = null, this.restartWaits = 0, this.transientWaits = 0, this.shownWaiting = !1, gZ.has(ZZ) && (this.deadline = performance.now(), this.transientDeadline = this.deadline)
      }
      async waitToAskAgain(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        if (this.joinSignal.aborted) return "left";
        const QZ = function(ZZ, fZ) {
            let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
            const aZ = Math.min(Math.max(ZZ * 2 ** fZ, 2e3), 15e3);
            return Math.round(aZ * (.75 + .5 * QZ()))
          }(ZZ, null === fZ ? this.restartWaits : this.transientWaits),
          aZ = performance.now();
        let sZ;
        return null === fZ ? (this.deadline ??= aZ + 18e4, sZ = this.deadline) : (this.transientDeadline ??= fZ + 6e4, sZ = this.transientDeadline), aZ + QZ > sZ ? "over" : (null === fZ ? (this.restartWaits++, this.shownWaiting = !0, this.onWaiting(!0)) : this.transientWaits++, await
          function(ZZ, fZ) {
            if (fZ.aborted) return Promise.resolve(!1);
            return new Promise((QZ => {
              const aZ = () => {
                  clearTimeout(sZ), QZ(!1)
                },
                sZ = setTimeout((() => {
                  fZ.removeEventListener("abort", aZ), QZ(!0)
                }), ZZ);
              fZ.addEventListener("abort", aZ, {
                once: !0
              })
            }))
          }(QZ, this.joinSignal) ? "again" : "left")
      }
      placed() {
        this.shownWaiting && this.onWaiting(!1)
      }
    }
    async function KZ(ZZ, fZ, QZ) {
      let aZ = ZZ,
        GZ = !1;
      for (;;) {
        var rZ;
        if (!aZ.result.isError()) return QZ.placed(), aZ;
        const ZZ = aZ.result.asError(),
          {
            retryAfterMs: NZ,
            ...gZ
          } = ZZ.debugResult,
          IZ = void 0 === NZ ? yZ(ZZ) : null;
        if (void 0 === NZ && null === IZ) return aZ;
        const CZ = await QZ.waitToAskAgain(null !== NZ && void 0 !== NZ ? NZ : pZ, null === IZ ? null : null !== (rZ = aZ.askedAt) && void 0 !== rZ ? rZ : aZ.at);
        if ("left" === CZ) return null;
        if ("over" === CZ) {
          if (null !== IZ && !GZ) return aZ;
          return {
            result: sZ.d.errorWithCode(ZZ.message, ZZ.code, {
              ...gZ,
              serverWaitEnded: !0
            }),
            at: aZ.at,
            askedAt: aZ.askedAt
          }
        }
        GZ ||= null !== IZ, aZ = await fZ("unreachable" === IZ)
      }
    }
  },
  44920: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      gamePackSource: () => sZ
    });
    var aZ = QZ(8580);

    function sZ(ZZ) {
      return {
        packKey: async fZ => (await (0, aZ.f)(ZZ, fZ)).customTexturePackKey,
        fetchPack: aZ.d
      }
    }
  },
  55906: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      fetchGuestContext: () => vZ,
      guestJoinTarget: () => JZ,
      guestJoinWithPack: () => qZ,
      guestPackForGame: () => uZ,
      invalidateGuestTrafficCode: () => nZ
    });
    var aZ = QZ(1552),
      sZ = QZ(1514),
      GZ = QZ(1957),
      pZ = QZ(116),
      yZ = QZ(42734),
      rZ = QZ(13607),
      NZ = QZ(1428),
      gZ = QZ(42360),
      IZ = QZ(44920),
      CZ = QZ(44627);

    function KZ() {
      if (pZ.featureFlags.useTurnstile) throw new gZ.TurnstilePageError
    }

    function vZ() {
      return (0, NZ.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      }).catch((ZZ => (console.warn("the guest context didn't load", ZZ), null)))
    }
    async function uZ(ZZ, fZ, QZ, aZ) {
      try {
        const sZ = await QZ;
        if (null === sZ) return void console.warn(`the texture pack step for ${ZZ} has no guest context: the pack in play stays`);
        await fZ.packForGame(ZZ, (0, IZ.gamePackSource)(sZ), aZ)
      } catch (sZ) {
        console.warn(`the texture pack step for ${ZZ} failed: the pack in play stays`, sZ)
      }
    }
    async function qZ(ZZ, fZ, QZ, aZ) {
      KZ();
      const sZ = vZ();
      return await QZ(((fZ, QZ) => uZ(ZZ, fZ, sZ, QZ))), JZ(ZZ, fZ, aZ(), await sZ)
    }
    let zZ = null,
      hZ = null;
    async function oZ() {
      if ((null === zZ || zZ.hasExpired()) && (hZ ??= (0, NZ.fetchAnonymousUserContext)(!0, {
          canPrompt: !1
        }).then((ZZ => {
          zZ = ZZ
        })).finally((() => {
          hZ = null
        })), await hZ), null === zZ) throw new Error("no guest context to post as");
      return zZ.getMetricsCookies()
    }
    async function nZ() {
      var ZZ;
      await (null === (ZZ = zZ) || void 0 === ZZ ? void 0 : ZZ.invalidateTrafficCode())
    }
    async function JZ(ZZ, fZ, QZ) {
      let pZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : null;
      KZ();
      const gZ = null !== pZ && void 0 !== pZ ? pZ : await (0, NZ.fetchAnonymousUserContext)(!0, {
        canPrompt: !1
      });
      if (zZ = gZ, gZ.isLoggedIn()) throw new Error("the shell's page joins as a guest only");
      const IZ = await async function(ZZ, fZ, QZ) {
        const sZ = async sZ => {
          const pZ = performance.now();
          let NZ;
          try {
            const pZ = await GZ.c.matchmakePlayer(ZZ, fZ, QZ, (0, yZ.d)(), sZ);
            NZ = "gameServerHost" in pZ ? aZ.d.value(pZ) : (0, rZ.g)(pZ.failReason)
          } catch (IZ) {
            NZ = (0, rZ.i)(IZ)
          }
          return {
            result: NZ,
            at: performance.now(),
            askedAt: pZ
          }
        }, pZ = new rZ.d((new AbortController).signal, (() => {})), NZ = await (0, rZ.p)(await sZ(!1), sZ, pZ);
        if (!NZ.result.isError()) return NZ.result.getValue();
        const gZ = NZ.result.asError(),
          {
            error: IZ
          } = gZ.debugResult;
        if (IZ instanceof Error) throw IZ;
        if (void 0 !== IZ) throw new Error(gZ.message);
        throw new Error(`matchmaking refused: ${gZ.message}`)
      }(gZ, fZ, ZZ), vZ = performance.now(), uZ = sZ.clientSideServerUrls.getServerWebSocketUrlFromServerUrl(IZ.gameServerHost);
      if (uZ.isError()) throw new Error(`no socket URL for ${IZ.gameServerHost}: ${uZ.asError().message}`);
      const qZ = {
        endpoint: uZ.getValue(),
        gameNameWithVariation: IZ.gameNameWithVariation,
        lobbyName: IZ.lobbyName
      };
      return {
        target: {
          ...await (0, CZ.g)(gZ, qZ, QZ, !1),
          postCookies: oZ
        },
        matchedAt: vZ,
        freshMs: CZ.e
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);