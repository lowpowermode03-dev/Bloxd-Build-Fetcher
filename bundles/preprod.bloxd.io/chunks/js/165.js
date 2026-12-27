export const id = 165;
export const ids = [165, 166, 205];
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
  42725: (ZZ, fZ, QZ) => {
    QZ.r(fZ), QZ.d(fZ, {
      ShaderPackPage: () => KZ,
      harnessShaderPackMode: () => zZ,
      setHarnessUrlShaderPack: () => qZ,
      shaderPackPage: () => uZ
    });
    var aZ = QZ(116),
      sZ = (QZ(6246), QZ(6268)),
      GZ = QZ(6251),
      pZ = (QZ(8598), QZ(6240)),
      yZ = QZ(1093),
      rZ = QZ(10897),
      NZ = QZ(6233),
      gZ = QZ(6261);
    QZ(10859);
    const IZ = {
        status: "active",
        pack: {
          name: "Low Preset",
          builtIn: "low",
          preset: "low",
          fromTestArm: !0
        }
      },
      CZ = {
        status: "none"
      };
    class KZ {
      constructor() {
        this.stored = null, this.compiling = null, this.pagePack = null, this.resolved = null, this.taken = !1
      }
      preload() {
        if (null === this.stored) {
          if ((0, pZ.g)(aZ.featureFlags.settings.canUseShaderPacks) && !(0, gZ.shaderPackPresetV2StartsHere)()) return this.stored = Promise.resolve(null), vZ().then((ZZ => {
            ZZ && (0, yZ.h)(null)
          })), this.stored;
          this.prefetchHint() && !(0, yZ.f)() && this.compiler().catch((() => {})), this.stored = this.readStored()
        }
        return this.stored
      }
      prefetchHint() {
        return (0, pZ.f)(aZ.featureFlags.settings.canUseShaderPacks)
      }
      async loadActivePreset() {
        const ZZ = await this.load();
        return "active" === ZZ.status ? ZZ.pack : null
      }
      loadAhead() {
        return this.loadOnce()
      }
      load() {
        return !this.taken && (0, GZ.e)() && (this.stored = null, this.pagePack = null, this.resolved = null), this.taken = !0, this.loadOnce().then((ZZ => "active" === ZZ.status && (0, NZ.shaderPackPresetTestDroppedHere)(ZZ.pack) ? CZ : ZZ))
      }
      hasNone() {
        var ZZ;
        return "none" === (null === (ZZ = this.resolved) || void 0 === ZZ ? void 0 : ZZ.status)
      }
      presetLabel(ZZ) {
        var fZ, QZ;
        return ZZ && "active" === (null === (fZ = this.resolved) || void 0 === fZ ? void 0 : fZ.status) ? null !== (QZ = this.resolved.pack.preset) && void 0 !== QZ ? QZ : "custom" : "none"
      }
      block(ZZ) {
        this.resolved = {
          status: "blocked",
          messageKey: ZZ,
          variants: null
        }, this.pagePack = Promise.resolve(this.resolved)
      }
      loadOnce() {
        if (null === this.pagePack) {
          const ZZ = this.read().catch((ZZ => (console.error("Failed to load the shader pack", ZZ), CZ))).then((fZ => (this.pagePack === ZZ && (this.resolved = fZ), fZ)));
          this.pagePack = ZZ
        }
        return this.pagePack
      }
      compiler() {
        return this.compiling ??= Promise.all([QZ.e(105), QZ.e(201), QZ.e(202), QZ.e(208)]).then((() => QZ(55026))).then((ZZ => (ZZ.prefetchCompiler(), ZZ))), this.compiling
      }
      async readStored() {
        const ZZ = await vZ();
        if (!ZZ) return ZZ;
        const fZ = null !== (0, sZ.k)(ZZ);
        void 0 === ZZ.preset || fZ || QZ.e(338).then((() => QZ(44394))).catch((() => {}));
        return (fZ ? QZ.e(209).then((() => QZ(10893))).then((ZZ => {
          let {
            reconcileStoredShaderPackHint: fZ
          } = ZZ;
          return () => fZ(null)
        })) : this.compiler().then((ZZ => ZZ.reconcileHint))).then((async ZZ => (await this.pagePack, ZZ()))).catch((ZZ => {
          console.error("Failed to correct the shader pack hint", ZZ)
        })), ZZ
      }
      async read() {
        const ZZ = await this.preload();
        if (!ZZ) return (0, gZ.shaderPackPresetV2LowHere)() ? IZ : null !== null ? null : CZ;
        const fZ = (0, sZ.k)(ZZ);
        if (null === fZ) return (await this.compiler()).compilePagePack(ZZ);
        if (!await (0, sZ.m)(ZZ)) return CZ;
        const {
          name: QZ
        } = ZZ.manifest;
        return {
          status: "active",
          pack: {
            name: QZ,
            builtIn: fZ,
            ...ZZ.preset && {
              preset: ZZ.preset,
              presetCopy: ZZ
            }
          }
        }
      }
    }
    async function vZ() {
      if (!(0, pZ.i)(aZ.featureFlags.settings.canUseShaderPacks)) return null;
      try {
        const ZZ = await (0, rZ.c)(!0);
        return ZZ || (0, yZ.h)("none"), await (0, gZ.startShaderPackPresetV2)(ZZ), ZZ
      } catch (ZZ) {
        return console.error("Failed to read the stored shader pack", ZZ), (0, yZ.h)(null), null
      }
    }
    const uZ = new KZ;

    function qZ(ZZ, fZ) {}

    function zZ() {
      return null
    }
  },
  10897: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => sZ,
      c: () => GZ
    });
    var aZ = QZ(34);
    const sZ = "shaderPack";
    async function GZ() {
      var ZZ;
      let fZ = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ZZ = await aZ.g.getItem(sZ, fZ)) && void 0 !== ZZ ? ZZ : null
    }
  },
  10859: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => pZ,
      shaderPackTextures: () => yZ
    });
    var aZ = QZ(8604);
    let sZ = null,
      GZ = null;

    function pZ() {
      return GZ ??= Promise.all([QZ.e(101), QZ.e(177)]).then((() => QZ(44392))).then((ZZ => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: fZ,
          textureNameToIndex: QZ,
          textureAnimationData: GZ
        } = ZZ;
        return sZ ??= (0, aZ.l)(QZ, GZ, fZ), sZ
      })), GZ
    }

    function yZ() {
      if (null === sZ) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return sZ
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