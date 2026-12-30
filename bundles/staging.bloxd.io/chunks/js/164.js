export const id = 164;
export const ids = [164, 167, 206];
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
  44351: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => sK,
      installListedShaderPack: () => vK
    });
    var pK = iK(11163),
      aK = iK(8877),
      AK = iK(1505),
      XK = iK(11204),
      VK = iK(8871),
      rK = iK(6465),
      QK = iK(6471),
      WK = iK(11236),
      UK = iK(11225);
    async function vK(KK) {
      const wK = await (0, XK.loadPageShaderPackCompiler)();
      if (null === wK) return {
        kind: "failed",
        reason: "compiler"
      };
      const iK = await sK(KK, wK);
      return "failed" === iK.kind ? iK : await (0, WK.saveShaderPack)(iK.stored, wK) ? ((0, rK.h)(), (0, QK.noteShaderPackPresetV2Changed)(), iK) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function sK(KK, wK) {
      const iK = await async function(KK) {
        let {
          packId: wK,
          sourceHash: iK
        } = KK;
        try {
          const KK = await fetch(`${AK.clientSideServerUrls.s3Url}/${(0,pK.N)(wK,iK)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!KK.ok) return console.error(`Failed to download shader pack ${wK} (${KK.status})`), null;
          const aK = await KK.json();
          return "object" !== typeof aK || null === aK ? (console.error(`Shader pack ${wK}'s source isn't an object`), null) : aK
        } catch (aK) {
          return console.error(`Failed to download shader pack ${wK}`, aK), null
        }
      }(KK);
      if (null === iK) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: XK,
        keepCircleShadows: rK
      } = iK;
      if (!(0, VK.h)(XK)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const QK = (0, aK.t)(iK.files);
      if ("string" === typeof QK) return console.error(`A listed shader pack breaks the pack rules: ${QK}`), {
        kind: "failed",
        reason: "invalid"
      };
      const vK = await (0, UK.h)(wK, QK);
      if (!1 === (null === vK || void 0 === vK ? void 0 : vK.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const sK = {
        manifest: (0, pK.p)(KK, {
          apiVersion: XK,
          keepCircleShadows: rK
        }),
        files: QK
      };
      return {
        kind: "loaded",
        stored: (0, WK.toStoredShaderPack)(sK, vK, {
          packId: KK.packId,
          sourceHash: KK.sourceHash
        })
      }
    }
  },
  11216: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => XK,
      shaderPackTextures: () => VK
    });
    var pK = iK(8877);
    let aK = null,
      AK = null;

    function XK() {
      return AK ??= Promise.all([iK.e(102), iK.e(178)]).then((() => iK(44337))).then((KK => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: wK,
          textureNameToIndex: iK,
          textureAnimationData: AK
        } = KK;
        return aK ??= (0, pK.h)(iK, AK, wK), aK
      })), AK
    }

    function VK() {
      if (null === aK) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return aK
    }
  },
  11225: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => WK,
      f: () => sK,
      h: () => UK
    });
    var pK = iK(6479),
      aK = iK(11228),
      AK = iK(11236),
      XK = iK(11216),
      VK = iK(739);
    const rK = 100,
      QK = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function WK(KK) {
      var wK;
      const iK = null !== (wK = KK.warnings) && void 0 !== wK ? wK : [],
        pK = KK.errors.length > 0 && 0 === KK.moreErrors && KK.errors.every((KK => null !== KK.file && QK.some((wK => KK.message.includes(wK))) && iK.some((wK => wK.file === KK.file && wK.line === KK.line))));
      return pK ? {
        forWarnings: pK,
        errors: iK,
        warnings: []
      } : {
        forWarnings: pK,
        errors: KK.errors,
        warnings: iK
      }
    }

    function UK(KK, wK, iK) {
      let pK = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, VK.y)();
      return vK(KK, KK.Tm(wK, (0, XK.shaderPackTextures)()), iK, pK)
    }
    async function vK(KK, wK, iK, aK) {
      if (wK.errors.length > 0) return jK(KK, wK.errors, wK);
      const AK = await
      function(KK) {
        return (0, VK.b)(KK, "validate the shader pack")
      }(aK);
      if (!AK) return null;
      if (void 0 !== iK && (0, pK.s)(iK)) return jK(KK, [], wK);
      const XK = await async function(KK) {
        try {
          return await KK.requestDevice()
        } catch (wK) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", wK), null
        }
      }(AK);
      if (!XK) return null;
      let rK = !1;
      XK.lost.then((() => {
        rK = !0
      }));
      try {
        const iK = await Promise.all(wK.validationModules.map((wK => async function(KK, wK, iK) {
          wK.pushErrorScope("validation");
          const pK = wK.createShaderModule({
              code: iK.code
            }),
            aK = wK.popErrorScope(),
            {
              messages: AK
            } = await pK.getCompilationInfo(),
            XK = AK.filter((KK => "error" === KK.type)).map((wK => KK.mapValidationMessage(iK, wK))),
            VK = await aK;
          VK && 0 === XK.length && XK.push({
            file: null,
            line: 0,
            message: VK.message,
            variants: [iK.key]
          });
          return XK
        }(KK, XK, wK))));
        return rK ? null : jK(KK, KK.XT(iK.flat()), wK)
      } catch (QK) {
        return console.error("Couldn't validate the shader pack on WebGPU.", QK), null
      } finally {
        XK.destroy()
      }
    }
    async function sK(KK, wK) {
      var iK, pK;
      let rK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => wK.Tm((0, AK.storedShaderPackFiles)(KK), (0, XK.shaderPackTextures)());
      if (!(0, AK.shaderPackNeedsCheck)(KK, wK) || (0, AK.isOtherApiVersion)(KK) || null !== (iK = KK.validation) && void 0 !== iK && iK.failedInGame) return KK;
      const QK = await vK(wK, rK(), (0, aK.shippedPresetOf)(KK), (0, VK.y)());
      if (!QK) return KK;
      const WK = !1 === (null === (pK = KK.validation) || void 0 === pK ? void 0 : pK.ok) && !KK.validation.fromRecheck,
        UK = {
          ...KK,
          validation: WK ? QK : {
            ...QK,
            fromRecheck: !0
          }
        };
      return await (0, AK.replaceShaderPack)(KK, UK, wK) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), UK
    }

    function jK(KK, wK, iK) {
      return {
        headerVersion: (0, AK.pageShaderPackValidationVersion)(KK),
        ok: 0 === wK.length,
        errors: wK.slice(0, rK),
        moreErrors: Math.max(0, wK.length - rK),
        offInStrict: iK.offInStrict,
        warnings: iK.warnings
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