export const id = 350;
export const ids = [350];
export const modules = {
  44826: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => vK,
      f: () => rK,
      j: () => WK
    });
    var pK = iK(2745),
      aK = iK(1612),
      AK = iK(44434),
      XK = iK(44436),
      VK = iK(44453);
    const rK = new class {
      constructor() {
        this.members = new Map
      }
      apply(KK) {
        const wK = {
          added: [],
          removed: [],
          settingChanges: []
        };
        for (const pK of KK.aX) {
          let KK = this.members.get(pK.AX);
          if (KK || (KK = {
              name: null,
              settings: {}
            }, this.members.set(pK.AX, KK), wK.added.push(pK.AX)), null !== pK.XX && (KK.name = pK.XX), null !== pK.VX || pK.rX.length > 0) {
            const iK = null === pK.VX ? {} : JSON.parse(pK.VX);
            Object.assign(KK.settings, iK);
            for (const wK of pK.rX) delete KK.settings[wK], iK[wK] = void 0;
            wK.settingChanges.push({
              playerId: pK.AX,
              settings: iK
            })
          }
        }
        for (const pK of KK.QX) {
          const KK = this.members.get(pK);
          var iK;
          if (KK) this.members.delete(pK), wK.removed.push({
            playerId: pK,
            name: null !== (iK = KK.name) && void 0 !== iK ? iK : void 0
          })
        }
        return wK
      }
      has(KK) {
        return this.members.has(KK)
      }
      ids() {
        return [...this.members.keys()]
      }
      getName(KK) {
        var wK, iK;
        return null !== (wK = null === (iK = this.members.get(KK)) || void 0 === iK ? void 0 : iK.name) && void 0 !== wK ? wK : void 0
      }
      getSettings(KK) {
        var wK;
        return null === (wK = this.members.get(KK)) || void 0 === wK ? void 0 : wK.settings
      }
      getSetting(KK, wK) {
        var iK;
        return null === (iK = this.members.get(KK)) || void 0 === iK ? void 0 : iK.settings[wK]
      }
      clear() {
        this.members.clear()
      }
    };
    let QK = {};

    function WK(KK) {
      return QK[KK]
    }
    const UK = new aK.b;

    function vK(KK) {
      return UK.add(KK)
    }

    function sK(KK) {
      UK.callEach(KK, "a roster listener")
    }(0, VK.g)(AK.fb, (KK => {
      const wK = (0, XK.g)(AK.fb, KK);
      if (void 0 === wK) return;
      const iK = wK.aX.some((KK => {
          let {
            AX: wK,
            XX: iK
          } = KK;
          return null !== iK && rK.has(wK) && rK.getName(wK) !== iK
        })),
        {
          added: aK,
          removed: VK,
          settingChanges: QK
        } = rK.apply(wK),
        WK = new Set;
      for (const pK of QK)
        for (const KK in pK.settings) WK.add(KK);
      const UK = iK || aK.length > 0 || VK.length > 0;
      (UK || WK.has("hideNameSeed")) && function() {
        const KK = new Map;
        for (const wK of rK.ids()) {
          const iK = rK.getName(wK),
            pK = rK.getSetting(wK, "hideNameSeed");
          void 0 !== iK && void 0 !== pK && null !== pK && KK.set(iK, pK)
        }
        pK.b.replaceAll(KK)
      }(), sK({
        kind: "roster",
        members: UK,
        settings: WK
      })
    })), (0, VK.g)(AK.S, (KK => {
      const wK = (0, XK.g)(AK.S, KK);
      if (void 0 !== wK) {
        for (const {
            Ka: KK,
            wa: iK,
            ia: pK
          }
          of wK) QK[KK] = {
          ...QK[KK],
          [iK]: pK
        };
        sK({
          kind: "cosmetics",
          updates: wK
        })
      }
    })), (0, VK.c)((() => {
      rK.clear(), QK = {}, pK.b.clear(), sK({
        kind: "reset",
        resume: !1
      })
    })), (0, VK.f)((() => {
      rK.clear(), sK({
        kind: "reset",
        resume: !0
      })
    }))
  },
  56121: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      packetTapSource: () => vK
    });
    var pK = iK(2765),
      aK = iK(44404),
      AK = iK(8627),
      XK = iK(44826),
      VK = iK(42387),
      rK = iK(26),
      QK = (iK(1787), iK(42807), iK(8638));

    function WK(KK) {
      const wK = KK.host(),
        iK = [],
        pK = [NaN, NaN, NaN];
      let AK = Number.MAX_SAFE_INTEGER,
        XK = !1;
      if (null !== wK && void 0 !== wK && wK.isCoreRunning)
        if (wK.api.readPosition(wK.api.localId, pK)) {
          XK = wK.chunks.isLoaded(pK[0], pK[1], pK[2]);
          const KK = wK.api.apiView;
          AK = Math.max(Math.abs(aK.r.localVel(KK, 0, 0)), Math.abs(aK.r.localVel(KK, 0, 1)), Math.abs(aK.r.localVel(KK, 0, 2))), XK || iK.push("the player's chunk isn't stored")
        } else iK.push("the local player hasn't spawned");
      else iK.push("no game session");
      const VK = KK.header();
      let WK = !0;
      if (KK.rendererBound()) {
        var UK, vK;
        const KK = null !== (UK = null === VK || void 0 === VK ? void 0 : VK.firstView) && void 0 !== UK ? UK : QK.jb.NotYet,
          wK = null !== (vK = null === VK || void 0 === VK ? void 0 : VK.renderPending) && void 0 !== vK ? vK : 0;
        KK === QK.jb.NotYet && (WK = !1, iK.push("the first view hasn't drawn")), 0 !== wK && (WK = !1, iK.push(`${wK} renderer jobs pending`))
      }
      const sK = XK ? 0 : 1;
      return {
        gameState: rK.e.get("gameState"),
        playerChunkReady: XK,
        pendingChunks: sK,
        pendingByQueue: {
          playerChunk: sK
        },
        sceneReady: WK,
        notReady: iK,
        playerPosition: pK,
        playerSpeed: AK
      }
    }
    const UK = [
      [0, 0, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 1, 0],
      [0, -1, 0],
      [0, 0, 1],
      [0, 0, -1]
    ];

    function vK(KK) {
      const wK = () => {
          const KK = (0, VK.j)();
          return null !== KK && void 0 !== KK && KK.isCoreRunning ? KK : null
        },
        iK = [0, 0, 0];
      return {
        loadState: () => {
          const iK = WK({
              host: VK.j,
              ...KK
            }),
            pK = wK(),
            [AK, XK, rK] = iK.playerPosition;
          let QK = 0;
          if (pK && Number.isFinite(AK) && Number.isFinite(XK) && Number.isFinite(rK))
            for (const [KK, wK, VK] of UK) pK.chunks.isLoaded(AK + KK * aK.B, XK + wK * aK.B, rK + VK * aK.B) || QK++;
          else QK = 1;
          return {
            ...iK,
            pendingChunks: QK,
            pendingByQueue: {
              ...iK.pendingByQueue,
              toRequest: QK,
              pending: 0
            }
          }
        },
        ticksRun: () => {
          var wK, iK;
          return null !== (wK = null === (iK = KK.header()) || void 0 === iK ? void 0 : iK.tickIndex) && void 0 !== wK ? wK : null
        },
        pose: () => {
          const KK = wK();
          if (null === KK || void 0 === KK || !KK.api.readPosition(KK.api.localId, iK)) return null;
          const pK = KK.api.apiView;
          return {
            p: [iK[0], iK[1], iK[2]],
            h: aK.r.heading(pK, 0),
            pi: aK.r.pitch(pK, 0)
          }
        },
        eye: () => {
          const KK = wK();
          if (!KK) return null;
          const iK = KK.api.apiView;
          return [aK.r.WwK(iK, 0, 0), aK.r.WwK(iK, 0, 1), aK.r.WwK(iK, 0, 2)]
        },
        look: KK => {
          const iK = wK();
          return !!iK && (iK.clientApi.turnCamera([KK[0], KK[1], KK[2]], 0), !0)
        },
        move: KK => {
          var iK;
          const pK = wK();
          return null !== (iK = null === pK || void 0 === pK ? void 0 : pK.padMove(KK.x, KK.y, KK.speed, KK.headingOffset, KK.padBits, 0)) && void 0 !== iK && iK
        },
        blockAt: (KK, iK, pK) => {
          const aK = wK();
          return aK ? aK.chunks.jr(KK, iK, pK) : null
        },
        roomPlayers: () => XK.f.ids().length,
        otherPlayerNames: () => {
          var KK;
          const iK = null === (KK = wK()) || void 0 === KK ? void 0 : KK.api.localId;
          return XK.f.ids().filter((KK => +KK !== iK)).map((KK => XK.f.getName(KK))).filter((KK => !!KK))
        },
        clientOption: KK => pK.e.values[KK],
        onTicks: KK => (0, AK.u)((wK => {
          wK > 0 && KK()
        }))
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);