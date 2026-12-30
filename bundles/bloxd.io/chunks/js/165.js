export const id = 165;
export const ids = [165, 168, 207];
export const modules = {
  8816: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD.j,
      e: () => mD,
      i: () => cD.t
    });
    var cD = aD(8818);
    const mD = [!1, !0].flatMap((DD => ["terrain", "liquid", "model", "sky"].map((ED => ({
      strict: DD,
      program: ED
    })))))
  },
  44683: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => SD,
      installListedShaderPack: () => yD
    });
    var cD = aD(11027),
      mD = aD(8818),
      kD = aD(1530),
      TD = aD(11084),
      vD = aD(8816),
      nD = aD(6490),
      sD = aD(6503),
      ID = aD(11122),
      uD = aD(11109);
    async function yD(DD) {
      const ED = await (0, TD.loadPageShaderPackCompiler)();
      if (null === ED) return {
        kind: "failed",
        reason: "compiler"
      };
      const aD = await SD(DD, ED);
      return "failed" === aD.kind ? aD : await (0, ID.saveShaderPack)(aD.stored, ED) ? ((0, nD.f)(), (0, sD.noteShaderPackPresetV2Changed)(), aD) : {
        kind: "failed",
        reason: "save"
      }
    }
    async function SD(DD, ED) {
      const aD = await async function(DD) {
        let {
          packId: ED,
          sourceHash: aD
        } = DD;
        try {
          const DD = await fetch(`${kD.clientSideServerUrls.s3Url}/${(0,cD.K)(ED,aD)}`, {
            headers: {
              Accept: "application/json"
            }
          });
          if (!DD.ok) return console.error(`Failed to download shader pack ${ED} (${DD.status})`), null;
          const mD = await DD.json();
          return "object" !== typeof mD || null === mD ? (console.error(`Shader pack ${ED}'s source isn't an object`), null) : mD
        } catch (mD) {
          return console.error(`Failed to download shader pack ${ED}`, mD), null
        }
      }(DD);
      if (null === aD) return {
        kind: "failed",
        reason: "download"
      };
      const {
        apiVersion: TD,
        keepCircleShadows: nD
      } = aD;
      if (!(0, vD.i)(TD)) return {
        kind: "failed",
        reason: "apiVersion"
      };
      const sD = (0, mD.y)(aD.files);
      if ("string" === typeof sD) return console.error(`A listed shader pack breaks the pack rules: ${sD}`), {
        kind: "failed",
        reason: "invalid"
      };
      const yD = await (0, uD.g)(ED, sD);
      if (!1 === (null === yD || void 0 === yD ? void 0 : yD.ok)) return {
        kind: "failed",
        reason: "errors"
      };
      const SD = {
        manifest: (0, cD.m)(DD, {
          apiVersion: TD,
          keepCircleShadows: nD
        }),
        files: sD
      };
      return {
        kind: "loaded",
        stored: (0, ID.toStoredShaderPack)(SD, yD, {
          packId: DD.packId,
          sourceHash: DD.sourceHash
        })
      }
    }
  },
  11104: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      shaderPackTextures: () => vD
    });
    var cD = aD(8818);
    let mD = null,
      kD = null;

    function TD() {
      return kD ??= Promise.all([aD.e(103), aD.e(102), aD.e(179)]).then((() => aD(44672))).then((DD => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ED,
          textureNameToIndex: aD,
          textureAnimationData: kD
        } = DD;
        return mD ??= (0, cD.n)(aD, kD, ED), mD
      })), kD
    }

    function vD() {
      if (null === mD) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return mD
    }
  },
  11109: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      e: () => SD,
      g: () => uD
    });
    var cD = aD(6507),
      mD = aD(11115),
      kD = aD(11122),
      TD = aD(11104),
      vD = aD(765);
    const nD = 100,
      sD = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function ID(DD) {
      var ED;
      const aD = null !== (ED = DD.warnings) && void 0 !== ED ? ED : [],
        cD = DD.errors.length > 0 && 0 === DD.moreErrors && DD.errors.every((DD => null !== DD.file && sD.some((ED => DD.message.includes(ED))) && aD.some((ED => ED.file === DD.file && ED.line === DD.line))));
      return cD ? {
        forWarnings: cD,
        errors: aD,
        warnings: []
      } : {
        forWarnings: cD,
        errors: DD.errors,
        warnings: aD
      }
    }

    function uD(DD, ED, aD) {
      let cD = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vD.t)();
      return yD(DD, DD.gR(ED, (0, TD.shaderPackTextures)()), aD, cD)
    }
    async function yD(DD, ED, aD, mD) {
      if (ED.errors.length > 0) return CD(DD, ED.errors, ED);
      const kD = await
      function(DD) {
        return (0, vD.e)(DD, "validate the shader pack")
      }(mD);
      if (!kD) return null;
      if (void 0 !== aD && (0, cD.x)(aD)) return CD(DD, [], ED);
      const TD = await async function(DD) {
        try {
          return await DD.requestDevice()
        } catch (ED) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ED), null
        }
      }(kD);
      if (!TD) return null;
      let nD = !1;
      TD.lost.then((() => {
        nD = !0
      }));
      try {
        const aD = await Promise.all(ED.validationModules.map((ED => async function(DD, ED, aD) {
          ED.pushErrorScope("validation");
          const cD = ED.createShaderModule({
              code: aD.code
            }),
            mD = ED.popErrorScope(),
            {
              messages: kD
            } = await cD.getCompilationInfo(),
            TD = kD.filter((DD => "error" === DD.type)).map((ED => DD.mapValidationMessage(aD, ED))),
            vD = await mD;
          vD && 0 === TD.length && TD.push({
            file: null,
            line: 0,
            message: vD.message,
            variants: [aD.key]
          });
          return TD
        }(DD, TD, ED))));
        return nD ? null : CD(DD, DD.BX(aD.flat()), ED)
      } catch (sD) {
        return console.error("Couldn't validate the shader pack on WebGPU.", sD), null
      } finally {
        TD.destroy()
      }
    }
    async function SD(DD, ED) {
      var aD, cD;
      let nD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ED.gR((0, kD.storedShaderPackFiles)(DD), (0, TD.shaderPackTextures)());
      if (!(0, kD.shaderPackNeedsCheck)(DD, ED) || (0, kD.isOtherApiVersion)(DD) || null !== (aD = DD.validation) && void 0 !== aD && aD.failedInGame) return DD;
      const sD = await yD(ED, nD(), (0, mD.shippedPresetOf)(DD), (0, vD.t)());
      if (!sD) return DD;
      const ID = !1 === (null === (cD = DD.validation) || void 0 === cD ? void 0 : cD.ok) && !DD.validation.fromRecheck,
        uD = {
          ...DD,
          validation: ID ? sD : {
            ...sD,
            fromRecheck: !0
          }
        };
      return await (0, kD.replaceShaderPack)(DD, uD, ED) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), uD
    }

    function CD(DD, ED, aD) {
      return {
        headerVersion: (0, kD.pageShaderPackValidationVersion)(DD),
        ok: 0 === ED.length,
        errors: ED.slice(0, nD),
        moreErrors: Math.max(0, ED.length - nD),
        offInStrict: aD.offInStrict,
        warnings: aD.warnings
      }
    }
  },
  8818: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => ID,
      D: () => yD,
      d: () => vD,
      f: () => TD,
      j: () => cD,
      n: () => FD,
      p: () => uD,
      t: () => mD,
      w: () => kD,
      y: () => sD
    });
    const cD = 5;

    function mD(DD) {
      return DD === cD
    }

    function kD(DD) {
      return [...DD.features]
    }
    const TD = 262144,
      vD = 256,
      nD = 256;

    function sD(DD) {
      if ("object" !== typeof DD || null === DD || Array.isArray(DD)) return "The pack has no files.";
      const ED = [];
      for (const [aD, cD] of Object.entries(DD)) {
        if ("string" !== typeof cD) return `${aD} isn't text.`;
        ED.push({
          path: aD,
          source: cD
        })
      }
      return ED.sort(((DD, ED) => uD(DD.path, ED.path))),
        function(DD) {
          if (0 === DD.length) return "The pack has no .wgsl files.";
          if (DD.length > vD) return `The pack has more than ${vD} .wgsl files.`;
          const ED = new Set;
          for (const {
              path: aD
            }
            of DD) {
            const DD = SD(aD);
            if (null !== DD) return DD;
            if (ED.has(aD)) return `The pack has two files at ${aD}.`;
            ED.add(aD)
          }
          return yD(DD) > TD ? `The pack's .wgsl files are over ${TD/1024} KB in total.` : null
        }(ED) ?? ED
    }

    function ID(DD) {
      const ED = {};
      for (const aD of DD) ED[aD.path] = aD.source;
      return ED
    }

    function uD(DD, ED) {
      return DD < ED ? -1 : DD > ED ? 1 : 0
    }

    function yD(DD) {
      const ED = new TextEncoder;
      let aD = 0;
      for (const {
          source: cD
        }
        of DD) aD += ED.encode(cD).byteLength;
      return aD
    }

    function SD(DD) {
      if (!DD.toLowerCase().endsWith(".wgsl")) return `${DD} isn't a .wgsl file.`;
      if (DD.length > nD) return `A file path is over ${nD} characters.`;
      if (DD.includes("\\") || /[\u0000-\u001f]/.test(DD)) return `${DD} isn't a valid file path.`;
      return DD.split("/").some((DD => "" === DD || "." === DD || ".." === DD)) ? `${DD} isn't a valid file path.` : null
    }
    const CD = /^(.*)\[rot\[([1-4])$/;

    function FD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const cD = new Map;
      ED.forEach(((DD, ED) => {
        let {
          numAnimStates: aD,
          animStartIdx: mD
        } = DD;
        for (let kD = 1; kD < aD; kD++) cD.set(mD + kD - 1, ED)
      }));
      const mD = Object.entries(DD),
        kD = new Map;
      for (const [FD, jD] of mD) {
        const DD = CD.exec(FD);
        "1" === DD?.[2] && kD.set(DD[1], jD + 1)
      }
      const TD = DD => {
          const ED = CD.exec(DD);
          return ED && kD.has(ED[1]) ? {
            root: ED[1],
            rotation: Number(ED[2]) - 1
          } : null
        },
        vD = new Set(mD.map((DD => {
          let [ED] = DD;
          return TD(ED)?.root ?? ED
        }))),
        nD = (DD, aD) => {
          const cD = DD.replace(/_?0$/, "");
          return (ED[aD]?.numAnimStates ?? 0) > 1 && !vD.has(cD) ? cD : DD
        },
        sD = new Map;
      for (const [CD, FD] of mD) sD.set(FD, nD(TD(CD)?.root ?? CD, FD));
      const ID = mD.reduce(((DD, ED) => {
          let [, aD] = ED;
          return Math.max(DD, aD + 1)
        }), 0),
        uD = Array.from({
          length: ID
        }, ((DD, ED) => ({
          id: ED + 1,
          rotation: 0
        }))),
        yD = new Map,
        SD = new Map;
      for (const [CD, FD] of mD) {
        const DD = TD(CD),
          ED = cD.get(FD);
        if (void 0 !== ED) {
          const aD = sD.get(ED);
          SD.set(CD, {
            name: CD,
            texture: aD,
            kind: "frame"
          }), DD && !SD.has(DD.root) && SD.set(DD.root, {
            name: DD.root,
            texture: aD,
            kind: "frame"
          });
          continue
        }
        const aD = sD.get(FD),
          mD = DD?.root ?? CD;
        if (aD !== mD && SD.set(mD, {
            name: mD,
            texture: aD,
            kind: "frame"
          }), DD) {
          const ED = kD.get(DD.root);
          uD[FD] = {
            id: ED,
            rotation: DD.rotation
          }, yD.set(aD, ED), SD.set(CD, {
            name: CD,
            texture: aD,
            kind: "rotation"
          })
        } else yD.set(aD, FD + 1)
      }
      for (const CD of yD.keys()) SD.delete(CD);
      for (const [CD, FD] of aD) {
        const DD = yD.get(FD);
        void 0 === DD || yD.has(CD) || (yD.set(CD, DD), SD.delete(CD))
      }
      return {
        named: [...yD].sort(((DD, ED) => {
          let [aD] = DD, [cD] = ED;
          return aD < cD ? -1 : aD > cD ? 1 : 0
        })).map((DD => {
          let [ED, aD] = DD;
          return {
            name: ED,
            id: aD
          }
        })),
        aliases: [...SD.values()],
        layers: uD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);