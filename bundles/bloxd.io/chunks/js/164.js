export const id = 164;
export const ids = [164, 167, 208];
export const modules = {
  8946: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC.k,
      h: () => wC,
      k: () => IC.p
    });
    var IC = zC(8952);
    const wC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model", "sky"].map((FC => ({
      strict: CC,
      program: FC
    })))))
  },
  44635: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => MC,
      installListedShaderPack: () => nC
    });
    var IC = zC(11280),
      wC = zC(8952),
      cC = zC(1558),
      gC = zC(11343),
      yC = zC(8946),
      kC = zC(6608),
      GC = zC(6619),
      vC = zC(11392),
      pC = zC(11376);
    async function nC(CC) {
      const FC = await (0, gC.loadPageShaderPackCompiler)();
      if (null === FC) return {
        kind: "failed",
        reason: "compiler"
      };
      const zC = await MC(CC, FC);
      return "failed" === zC.kind ? zC : await (0, vC.saveShaderPack)(zC.stored, FC) ? ((0, kC.e)(), (0, GC.noteShaderPackPresetV2Changed)(), zC) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function MC(CC, FC) {
      const zC = await NC(CC);
      if (null === zC) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: cC,
        keepCircleShadows: gC
      } = zC;
      if (!(0, yC.k)(cC)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const kC = (0, wC.s)(zC.files);
      if ("string" === typeof kC) return console.error(`A listed shader pack breaks the pack rules: ${kC}`), {
        kind: "failed",
        reason: "invalid"
      };
      const GC = await (0, pC.h)(FC, kC);
      if (!1 === (null === GC || void 0 === GC ? void 0 : GC.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const nC = {
        manifest: (0, IC.p)(CC, {
          apiVersion: cC,
          keepCircleShadows: gC
        }),
        files: kC
      };
      return {
        kind: "loaded",
        stored: (0, vC.toStoredShaderPack)(nC, GC, {
          packId: CC.packId,
          sourceHash: CC.sourceHash
        })
      }
    }
    async function NC(CC) {
      let {
        packId: FC,
        sourceHash: zC
      } = CC;
      try {
        const CC = await fetch(`${cC.clientSideServerUrls.s3Url}/${(0,IC.Q)(FC,zC)}`, {
          headers: {
            Accept: "application/json"
          }
        });
        if (!CC.ok) return console.error(`Failed to download shader pack ${FC} (${CC.status})`), null;
        const wC = await CC.json();
        return "object" !== typeof wC || null === wC ? (console.error(`Shader pack ${FC}'s source isn't an object`), null) : wC
      } catch (wC) {
        return console.error(`Failed to download shader pack ${FC}`, wC), null
      }
    }
  },
  11363: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC,
      shaderPackTextures: () => yC
    });
    var IC = zC(8952);
    let wC = null,
      cC = null;

    function gC() {
      return cC ??= Promise.all([zC.e(103), zC.e(102), zC.e(179)]).then((() => zC(44631))).then((CC => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: FC,
          textureNameToIndex: zC,
          textureAnimationData: cC
        } = CC;
        return wC ??= (0, IC.l)(zC, cC, FC), wC
      })), cC
    }

    function yC() {
      if (null === wC) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return wC
    }
  },
  11376: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => vC,
      g: () => MC,
      h: () => pC
    });
    var IC = zC(6623),
      wC = zC(11384),
      cC = zC(11392),
      gC = zC(11363),
      yC = zC(871);
    const kC = 100,
      GC = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function vC(CC) {
      var FC;
      const zC = null !== (FC = CC.warnings) && void 0 !== FC ? FC : [],
        IC = CC.errors.length > 0 && 0 === CC.moreErrors && CC.errors.every((CC => null !== CC.file && GC.some((FC => CC.message.includes(FC))) && zC.some((FC => FC.file === CC.file && FC.line === CC.line))));
      return IC ? {
        forWarnings: IC,
        errors: zC,
        warnings: []
      } : {
        forWarnings: IC,
        errors: CC.errors,
        warnings: zC
      }
    }

    function pC(CC, FC, zC) {
      let IC = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, yC.O)();
      return nC(CC, CC.qB(FC, (0, gC.shaderPackTextures)()), zC, IC)
    }
    async function nC(CC, FC, zC, wC) {
      if (FC.errors.length > 0) return NC(CC, FC.errors, FC);
      const cC = await iC(wC);
      if (!cC) return null;
      if (void 0 !== zC && (0, IC.v)(zC)) return NC(CC, [], FC);
      const gC = await tC(cC);
      if (!gC) return null;
      let yC = !1;
      gC.lost.then((() => {
        yC = !0
      }));
      try {
        const zC = await Promise.all(FC.validationModules.map((FC => JC(CC, gC, FC))));
        return yC ? null : NC(CC, CC.jB(zC.flat()), FC)
      } catch (kC) {
        return console.error("Couldn't validate the shader pack on WebGPU.", kC), null
      } finally {
        gC.destroy()
      }
    }
    async function MC(CC, FC) {
      var zC, IC;
      let kC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => FC.qB((0, cC.storedShaderPackFiles)(CC), (0, gC.shaderPackTextures)());
      if (!(0, cC.shaderPackNeedsCheck)(CC, FC) || (0, cC.isOtherApiVersion)(CC) || null !== (zC = CC.validation) && void 0 !== zC && zC.failedInGame) return CC;
      const GC = await nC(FC, kC(), (0, wC.shippedPresetOf)(CC), (0, yC.O)());
      if (!GC) return CC;
      const vC = !1 === (null === (IC = CC.validation) || void 0 === IC ? void 0 : IC.ok) && !CC.validation.fromRecheck,
        pC = {
          ...CC,
          validation: vC ? GC : {
            ...GC,
            fromRecheck: !0
          }
        };
      return await (0, cC.replaceShaderPack)(CC, pC, FC) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), pC
    }

    function NC(CC, FC, zC) {
      return {
        headerVersion: (0, cC.pageShaderPackValidationVersion)(CC),
        ok: 0 === FC.length,
        errors: FC.slice(0, kC),
        moreErrors: Math.max(0, FC.length - kC),
        offInStrict: zC.offInStrict,
        warnings: zC.warnings
      }
    }

    function iC(CC) {
      return (0, yC.e)(CC, "validate the shader pack")
    }
    async function tC(CC) {
      try {
        return await CC.requestDevice()
      } catch (FC) {
        return console.error("Couldn't get a WebGPU device to validate the shader pack.", FC), null
      }
    }
    async function JC(CC, FC, zC) {
      FC.pushErrorScope("validation");
      const IC = FC.createShaderModule({
          code: zC.code
        }),
        wC = FC.popErrorScope(),
        {
          messages: cC
        } = await IC.getCompilationInfo(),
        gC = cC.filter((CC => "error" === CC.type)).map((FC => CC.mapValidationMessage(zC, FC))),
        yC = await wC;
      return yC && 0 === gC.length && gC.push({
        file: null,
        line: 0,
        message: yC.message,
        variants: [zC.key]
      }), gC
    }
  },
  8952: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => gC,
      k: () => IC,
      l: () => tC,
      n: () => nC,
      p: () => wC,
      q: () => cC,
      s: () => vC,
      w: () => pC,
      y: () => MC
    });
    const IC = 5;

    function wC(CC) {
      return CC === IC
    }

    function cC(CC) {
      return [...CC.features]
    }
    const gC = 262144,
      yC = 256,
      kC = 256;

    function GC(CC) {
      if (0 === CC.length) return "The pack has no .wgsl files.";
      if (CC.length > yC) return `The pack has more than ${yC} .wgsl files.`;
      const FC = new Set;
      for (const {
          path: zC
        }
        of CC) {
        const CC = NC(zC);
        if (null !== CC) return CC;
        if (FC.has(zC)) return `The pack has two files at ${zC}.`;
        FC.add(zC)
      }
      return MC(CC) > gC ? `The pack's .wgsl files are over ${gC/1024} KB in total.` : null
    }

    function vC(CC) {
      if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
      const FC = [];
      for (const [zC, IC] of Object.entries(CC)) {
        if ("string" !== typeof IC) return `${zC} isn't text.`;
        FC.push({
          path: zC,
          source: IC
        })
      }
      return FC.sort(((CC, FC) => nC(CC.path, FC.path))), GC(FC) ?? FC
    }

    function pC(CC) {
      const FC = {};
      for (const zC of CC) FC[zC.path] = zC.source;
      return FC
    }

    function nC(CC, FC) {
      return CC < FC ? -1 : CC > FC ? 1 : 0
    }

    function MC(CC) {
      const FC = new TextEncoder;
      let zC = 0;
      for (const {
          source: IC
        }
        of CC) zC += FC.encode(IC).byteLength;
      return zC
    }

    function NC(CC) {
      if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
      if (CC.length > kC) return `A file path is over ${kC} characters.`;
      if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
      return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
    }
    const iC = /^(.*)\[rot\[([1-4])$/;

    function tC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const IC = new Map;
      FC.forEach(((CC, FC) => {
        let {
          numAnimStates: zC,
          animStartIdx: wC
        } = CC;
        for (let cC = 1; cC < zC; cC++) IC.set(wC + cC - 1, FC)
      }));
      const wC = Object.entries(CC),
        cC = new Map;
      for (const [NC, tC] of wC) {
        const CC = iC.exec(NC);
        "1" === CC?.[2] && cC.set(CC[1], tC + 1)
      }
      const gC = CC => {
          const FC = iC.exec(CC);
          return FC && cC.has(FC[1]) ? {
            root: FC[1],
            rotation: Number(FC[2]) - 1
          } : null
        },
        yC = new Set(wC.map((CC => {
          let [FC] = CC;
          return gC(FC)?.root ?? FC
        }))),
        kC = (CC, zC) => {
          const IC = CC.replace(/_?0$/, "");
          return (FC[zC]?.numAnimStates ?? 0) > 1 && !yC.has(IC) ? IC : CC
        },
        GC = new Map;
      for (const [NC, iC] of wC) GC.set(iC, kC(gC(NC)?.root ?? NC, iC));
      const vC = wC.reduce(((CC, FC) => {
          let [, zC] = FC;
          return Math.max(CC, zC + 1)
        }), 0),
        pC = Array.from({
          length: vC
        }, ((CC, FC) => ({
          id: FC + 1,
          rotation: 0
        }))),
        nC = new Map,
        MC = new Map;
      for (const [NC, iC] of wC) {
        const CC = gC(NC),
          FC = IC.get(iC);
        if (void 0 !== FC) {
          const zC = GC.get(FC);
          MC.set(NC, {
            name: NC,
            texture: zC,
            kind: "frame"
          }), CC && !MC.has(CC.root) && MC.set(CC.root, {
            name: CC.root,
            texture: zC,
            kind: "frame"
          });
          continue
        }
        const zC = GC.get(iC),
          wC = CC?.root ?? NC;
        if (zC !== wC && MC.set(wC, {
            name: wC,
            texture: zC,
            kind: "frame"
          }), CC) {
          const FC = cC.get(CC.root);
          pC[iC] = {
            id: FC,
            rotation: CC.rotation
          }, nC.set(zC, FC), MC.set(NC, {
            name: NC,
            texture: zC,
            kind: "rotation"
          })
        } else nC.set(zC, iC + 1)
      }
      for (const NC of nC.keys()) MC.delete(NC);
      for (const [NC, iC] of zC) {
        const CC = nC.get(iC);
        void 0 === CC || nC.has(NC) || (nC.set(NC, CC), MC.delete(NC))
      }
      return {
        named: [...nC].sort(((CC, FC) => {
          let [zC] = CC, [IC] = FC;
          return zC < IC ? -1 : zC > IC ? 1 : 0
        })).map((CC => {
          let [FC, zC] = CC;
          return {
            name: FC,
            id: zC
          }
        })),
        aliases: [...MC.values()],
        layers: pC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);