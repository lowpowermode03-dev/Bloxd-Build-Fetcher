export const id = 88;
export const ids = [88];
export const modules = {
  8871: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK.e,
      e: () => aK,
      h: () => pK.m
    });
    var pK = iK(8877);
    const aK = [!1, !0].flatMap((KK => ["terrain", "liquid", "model", "sky"].map((wK => ({
      strict: KK,
      program: wK
    })))))
  },
  42705: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      evaluateInGameUi: () => aK
    });
    const pK = [() => iK(42714)];
    async function aK(KK) {
      for (const iK of pK) await KK(), iK();
      await KK();
      const wK = iK(42717).e;
      return await KK(), {
        InGameUi: wK,
        LobbyLeaderboard: iK(43143).b,
        JoinWaitPrewarm: iK(43155).d
      }
    }
  },
  8877: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => vK,
      c: () => VK,
      d: () => XK,
      e: () => pK,
      h: () => tK,
      i: () => UK,
      m: () => aK,
      q: () => AK,
      t: () => QK,
      x: () => WK
    });
    const pK = 5;

    function aK(KK) {
      return KK === pK
    }

    function AK(KK) {
      return [...KK.features]
    }
    const XK = 262144,
      VK = 256,
      rK = 256;

    function QK(KK) {
      if ("object" !== typeof KK || null === KK || Array.isArray(KK)) return "The pack has no files.";
      const wK = [];
      for (const [iK, pK] of Object.entries(KK)) {
        if ("string" !== typeof pK) return `${iK} isn't text.`;
        wK.push({
          path: iK,
          source: pK
        })
      }
      return wK.sort(((KK, wK) => UK(KK.path, wK.path))),
        function(KK) {
          if (0 === KK.length) return "The pack has no .wgsl files.";
          if (KK.length > VK) return `The pack has more than ${VK} .wgsl files.`;
          const wK = new Set;
          for (const {
              path: iK
            }
            of KK) {
            const KK = sK(iK);
            if (null !== KK) return KK;
            if (wK.has(iK)) return `The pack has two files at ${iK}.`;
            wK.add(iK)
          }
          return vK(KK) > XK ? `The pack's .wgsl files are over ${XK/1024} KB in total.` : null
        }(wK) ?? wK
    }

    function WK(KK) {
      const wK = {};
      for (const iK of KK) wK[iK.path] = iK.source;
      return wK
    }

    function UK(KK, wK) {
      return KK < wK ? -1 : KK > wK ? 1 : 0
    }

    function vK(KK) {
      const wK = new TextEncoder;
      let iK = 0;
      for (const {
          source: pK
        }
        of KK) iK += wK.encode(pK).byteLength;
      return iK
    }

    function sK(KK) {
      if (!KK.toLowerCase().endsWith(".wgsl")) return `${KK} isn't a .wgsl file.`;
      if (KK.length > rK) return `A file path is over ${rK} characters.`;
      if (KK.includes("\\") || /[\u0000-\u001f]/.test(KK)) return `${KK} isn't a valid file path.`;
      return KK.split("/").some((KK => "" === KK || "." === KK || ".." === KK)) ? `${KK} isn't a valid file path.` : null
    }
    const jK = /^(.*)\[rot\[([1-4])$/;

    function tK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const pK = new Map;
      wK.forEach(((KK, wK) => {
        let {
          numAnimStates: iK,
          animStartIdx: aK
        } = KK;
        for (let AK = 1; AK < iK; AK++) pK.set(aK + AK - 1, wK)
      }));
      const aK = Object.entries(KK),
        AK = new Map;
      for (const [tK, RK] of aK) {
        const KK = jK.exec(tK);
        "1" === KK?.[2] && AK.set(KK[1], RK + 1)
      }
      const XK = KK => {
          const wK = jK.exec(KK);
          return wK && AK.has(wK[1]) ? {
            root: wK[1],
            rotation: Number(wK[2]) - 1
          } : null
        },
        VK = new Set(aK.map((KK => {
          let [wK] = KK;
          return XK(wK)?.root ?? wK
        }))),
        rK = (KK, iK) => {
          const pK = KK.replace(/_?0$/, "");
          return (wK[iK]?.numAnimStates ?? 0) > 1 && !VK.has(pK) ? pK : KK
        },
        QK = new Map;
      for (const [jK, tK] of aK) QK.set(tK, rK(XK(jK)?.root ?? jK, tK));
      const WK = aK.reduce(((KK, wK) => {
          let [, iK] = wK;
          return Math.max(KK, iK + 1)
        }), 0),
        UK = Array.from({
          length: WK
        }, ((KK, wK) => ({
          id: wK + 1,
          rotation: 0
        }))),
        vK = new Map,
        sK = new Map;
      for (const [jK, tK] of aK) {
        const KK = XK(jK),
          wK = pK.get(tK);
        if (void 0 !== wK) {
          const iK = QK.get(wK);
          sK.set(jK, {
            name: jK,
            texture: iK,
            kind: "frame"
          }), KK && !sK.has(KK.root) && sK.set(KK.root, {
            name: KK.root,
            texture: iK,
            kind: "frame"
          });
          continue
        }
        const iK = QK.get(tK),
          aK = KK?.root ?? jK;
        if (iK !== aK && sK.set(aK, {
            name: aK,
            texture: iK,
            kind: "frame"
          }), KK) {
          const wK = AK.get(KK.root);
          UK[tK] = {
            id: wK,
            rotation: KK.rotation
          }, vK.set(iK, wK), sK.set(jK, {
            name: jK,
            texture: iK,
            kind: "rotation"
          })
        } else vK.set(iK, tK + 1)
      }
      for (const jK of vK.keys()) sK.delete(jK);
      for (const [jK, tK] of iK) {
        const KK = vK.get(tK);
        void 0 === KK || vK.has(jK) || (vK.set(jK, KK), sK.delete(jK))
      }
      return {
        named: [...vK].sort(((KK, wK) => {
          let [iK] = KK, [pK] = wK;
          return iK < pK ? -1 : iK > pK ? 1 : 0
        })).map((KK => {
          let [wK, iK] = KK;
          return {
            name: wK,
            id: iK
          }
        })),
        aliases: [...sK.values()],
        layers: UK
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);