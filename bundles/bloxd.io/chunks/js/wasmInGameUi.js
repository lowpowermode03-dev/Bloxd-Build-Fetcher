export const id = 87;
export const ids = [87];
export const modules = {
  8598: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => aZ.h,
      h: () => sZ,
      k: () => aZ.q
    });
    var aZ = QZ(8604);
    const sZ = [!1, !0].flatMap((ZZ => ["terrain", "liquid", "model", "sky"].map((fZ => ({
      strict: ZZ,
      program: fZ
    })))))
  },
  42771: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      evaluateInGameUi: () => sZ
    });
    const aZ = [() => QZ(42780)];
    async function sZ(ZZ) {
      for (const QZ of aZ) await ZZ(), QZ();
      await ZZ();
      const fZ = QZ(42784).c;
      return await ZZ(), {
        InGameUi: fZ,
        LobbyLeaderboard: QZ(43242).d,
        JoinWaitPrewarm: QZ(43261).d
      }
    }
  },
  8604: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => pZ,
      h: () => aZ,
      l: () => uZ,
      m: () => IZ,
      q: () => sZ,
      s: () => GZ,
      v: () => NZ,
      y: () => gZ,
      z: () => CZ
    });
    const aZ = 5;

    function sZ(ZZ) {
      return ZZ === aZ
    }

    function GZ(ZZ) {
      return [...ZZ.features]
    }
    const pZ = 262144,
      yZ = 256,
      rZ = 256;

    function NZ(ZZ) {
      if ("object" !== typeof ZZ || null === ZZ || Array.isArray(ZZ)) return "The pack has no files.";
      const fZ = [];
      for (const [QZ, aZ] of Object.entries(ZZ)) {
        if ("string" !== typeof aZ) return `${QZ} isn't text.`;
        fZ.push({
          path: QZ,
          source: aZ
        })
      }
      return fZ.sort(((ZZ, fZ) => IZ(ZZ.path, fZ.path))),
        function(ZZ) {
          if (0 === ZZ.length) return "The pack has no .wgsl files.";
          if (ZZ.length > yZ) return `The pack has more than ${yZ} .wgsl files.`;
          const fZ = new Set;
          for (const {
              path: QZ
            }
            of ZZ) {
            const ZZ = KZ(QZ);
            if (null !== ZZ) return ZZ;
            if (fZ.has(QZ)) return `The pack has two files at ${QZ}.`;
            fZ.add(QZ)
          }
          return CZ(ZZ) > pZ ? `The pack's .wgsl files are over ${pZ/1024} KB in total.` : null
        }(fZ) ?? fZ
    }

    function gZ(ZZ) {
      const fZ = {};
      for (const QZ of ZZ) fZ[QZ.path] = QZ.source;
      return fZ
    }

    function IZ(ZZ, fZ) {
      return ZZ < fZ ? -1 : ZZ > fZ ? 1 : 0
    }

    function CZ(ZZ) {
      const fZ = new TextEncoder;
      let QZ = 0;
      for (const {
          source: aZ
        }
        of ZZ) QZ += fZ.encode(aZ).byteLength;
      return QZ
    }

    function KZ(ZZ) {
      if (!ZZ.toLowerCase().endsWith(".wgsl")) return `${ZZ} isn't a .wgsl file.`;
      if (ZZ.length > rZ) return `A file path is over ${rZ} characters.`;
      if (ZZ.includes("\\") || /[\u0000-\u001f]/.test(ZZ)) return `${ZZ} isn't a valid file path.`;
      return ZZ.split("/").some((ZZ => "" === ZZ || "." === ZZ || ".." === ZZ)) ? `${ZZ} isn't a valid file path.` : null
    }
    const vZ = /^(.*)\[rot\[([1-4])$/;

    function uZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const aZ = new Map;
      fZ.forEach(((ZZ, fZ) => {
        let {
          numAnimStates: QZ,
          animStartIdx: sZ
        } = ZZ;
        for (let GZ = 1; GZ < QZ; GZ++) aZ.set(sZ + GZ - 1, fZ)
      }));
      const sZ = Object.entries(ZZ),
        GZ = new Map;
      for (const [uZ, qZ] of sZ) {
        const ZZ = vZ.exec(uZ);
        "1" === ZZ?.[2] && GZ.set(ZZ[1], qZ + 1)
      }
      const pZ = ZZ => {
          const fZ = vZ.exec(ZZ);
          return fZ && GZ.has(fZ[1]) ? {
            root: fZ[1],
            rotation: Number(fZ[2]) - 1
          } : null
        },
        yZ = new Set(sZ.map((ZZ => {
          let [fZ] = ZZ;
          return pZ(fZ)?.root ?? fZ
        }))),
        rZ = (ZZ, QZ) => {
          const aZ = ZZ.replace(/_?0$/, "");
          return (fZ[QZ]?.numAnimStates ?? 0) > 1 && !yZ.has(aZ) ? aZ : ZZ
        },
        NZ = new Map;
      for (const [vZ, uZ] of sZ) NZ.set(uZ, rZ(pZ(vZ)?.root ?? vZ, uZ));
      const gZ = sZ.reduce(((ZZ, fZ) => {
          let [, QZ] = fZ;
          return Math.max(ZZ, QZ + 1)
        }), 0),
        IZ = Array.from({
          length: gZ
        }, ((ZZ, fZ) => ({
          id: fZ + 1,
          rotation: 0
        }))),
        CZ = new Map,
        KZ = new Map;
      for (const [vZ, uZ] of sZ) {
        const ZZ = pZ(vZ),
          fZ = aZ.get(uZ);
        if (void 0 !== fZ) {
          const QZ = NZ.get(fZ);
          KZ.set(vZ, {
            name: vZ,
            texture: QZ,
            kind: "frame"
          }), ZZ && !KZ.has(ZZ.root) && KZ.set(ZZ.root, {
            name: ZZ.root,
            texture: QZ,
            kind: "frame"
          });
          continue
        }
        const QZ = NZ.get(uZ),
          sZ = ZZ?.root ?? vZ;
        if (QZ !== sZ && KZ.set(sZ, {
            name: sZ,
            texture: QZ,
            kind: "frame"
          }), ZZ) {
          const fZ = GZ.get(ZZ.root);
          IZ[uZ] = {
            id: fZ,
            rotation: ZZ.rotation
          }, CZ.set(QZ, fZ), KZ.set(vZ, {
            name: vZ,
            texture: QZ,
            kind: "rotation"
          })
        } else CZ.set(QZ, uZ + 1)
      }
      for (const vZ of CZ.keys()) KZ.delete(vZ);
      for (const [vZ, uZ] of QZ) {
        const ZZ = CZ.get(uZ);
        void 0 === ZZ || CZ.has(vZ) || (CZ.set(vZ, ZZ), KZ.delete(vZ))
      }
      return {
        named: [...CZ].sort(((ZZ, fZ) => {
          let [QZ] = ZZ, [aZ] = fZ;
          return QZ < aZ ? -1 : QZ > aZ ? 1 : 0
        })).map((ZZ => {
          let [fZ, QZ] = ZZ;
          return {
            name: fZ,
            id: QZ
          }
        })),
        aliases: [...KZ.values()],
        layers: IZ
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);