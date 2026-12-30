export const id = 163;
export const ids = [163, 168, 207];
export const modules = {
  8825: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      h: () => sD
    });
    var cD = aD(70),
      mD = aD(2012),
      kD = aD(1522),
      TD = aD(104),
      vD = aD(6761),
      nD = aD(1435);

    function sD() {
      return !(0, TD.isMobile)()
    }

    function ID(DD) {
      let {
        disabled: ED,
        openFolderPicker: aD,
        onFiles: TD
      } = DD;
      const {
        t: ID
      } = (0, kD.H)(), uD = (0, cD.useRef)(null);
      return (0, nD.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, nD.jsx)("input", {
          ref: uD,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(DD) {
            const ED = Array.from(DD.target.files);
            DD.target.value = "", TD(ED)
          }
        }), sD() && (0, nD.jsx)(mD.h, {
          disabled: ED,
          onClick: aD,
          children: ID("general:chooseFolder")
        }), (0, nD.jsx)(mD.h, {
          disabled: ED,
          onClick: () => {
            (0, vD.f)(uD.current)
          },
          children: ID("general:chooseZip")
        })]
      })
    }
  },
  11074: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      d: () => nD
    });
    var cD = aD(1911),
      mD = aD(8808),
      kD = aD(1435);
    const TD = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function vD(DD) {
      let {
        diagnostics: ED,
        more: aD = 0,
        t: cD
      } = DD;
      return (0, kD.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [ED.map(((DD, ED) => {
          const aD = (0, mD.f)(DD),
            vD = function(DD, ED) {
              const aD = (0, mD.e)(null !== DD && void 0 !== DD ? DD : []);
              if (0 === aD.length) return null;
              return aD.map((DD => DD.map((DD => ED(TD[DD]))).join(", "))).join("; ")
            }(DD.variants, cD);
          return (0, kD.jsxs)("li", {
            children: [aD && (0, kD.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: aD
            }), DD.message, vD && (0, kD.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: cD("shaderPack:onlyIn", {
                variants: vD
              })
            })]
          }, ED)
        })), aD > 0 && (0, kD.jsx)("li", {
          children: cD("shaderPack:moreErrors", {
            count: String(aD)
          })
        })]
      })
    }

    function nD(DD) {
      let {
        className: ED,
        label: aD,
        diagnostics: mD,
        t: TD
      } = DD;
      return 0 === mD.length ? null : (0, kD.jsxs)(kD.Fragment, {
        children: [(0, kD.jsxs)("div", {
          className: ED,
          children: [(0, kD.jsx)(cD.e, {
            name: "triangle-exclamation"
          }), " ", TD(aD)]
        }), (0, kD.jsx)(vD, {
          diagnostics: mD,
          t: TD
        })]
      })
    }
  },
  11077: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD,
      f: () => jD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(8762),
      vD = aD(2025),
      nD = aD(1911),
      sD = aD(1522),
      ID = aD(11080),
      uD = aD(6827),
      yD = aD(8808),
      SD = aD(8825),
      CD = aD(1435);

    function FD(DD) {
      let {
        busy: ED,
        disabled: aD,
        onFiles: cD,
        footer: mD
      } = DD;
      const {
        t: ID
      } = (0, sD.H)(), {
        getRootProps: uD,
        getInputProps: yD,
        isDragActive: FD,
        open: jD
      } = (0, TD.b)({
        onDrop: cD,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: aD
      });
      return (0, CD.jsxs)("div", {
        ...uD({
          className: kD()("ShaderPackDropZone", {
            ActiveDrag: FD,
            Disabled: aD
          })
        }),
        children: [(0, CD.jsx)("input", {
          ...yD({
            webkitdirectory: "true"
          })
        }), (0, CD.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [ED && (0, CD.jsx)(vD.c, {}), !ED && (0, CD.jsxs)(CD.Fragment, {
            children: [(0, CD.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, CD.jsx)(nD.e, {
                name: "up-from-bracket"
              })
            }), (0, CD.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: ID((0, SD.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, CD.jsx)(SD.e, {
              disabled: aD,
              openFolderPicker: jD,
              onFiles: cD
            })]
          })]
        }), mD && (0, CD.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: DD => {
            DD.preventDefault()
          },
          children: mD
        })]
      })
    }

    function jD(DD) {
      const {
        t: ED
      } = (0, sD.H)(), [aD, mD] = (0, cD.useState)(!1), [kD, TD] = (0, cD.useState)(null), vD = (0, cD.useRef)(!1);
      return {
        loading: aD,
        error: kD,
        setError: TD,
        onFiles: async function(aD) {
          if (!vD.current) {
            vD.current = !0, mD(!0), TD(null);
            try {
              await DD(await (0, ID.d)(aD))
            } catch (cD) {
              cD instanceof uD.d ? TD((0, yD.h)(ED, cD.translationKey, cD.params)) : (console.error("Failed to load the shader pack", cD), TD(ED("shaderPack:unexpectedError")))
            } finally {
              vD.current = !1, mD(!1)
            }
          }
        }
      }
    }
  },
  8808: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      f: () => TD,
      h: () => kD
    });
    var cD = aD(8816);
    const mD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];

    function kD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const cD = {};
      for (const mD in aD) cD[mD] = `\0${mD}\0`;
      return DD(ED, cD).replace(/\0(\w+)\0/g, ((DD, ED) => aD[ED]))
    }

    function TD(DD) {
      return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
    }

    function vD(DD) {
      const ED = new Map(DD.map((DD => [nD(DD).join("."), DD])));
      if (0 === ED.size) return [];
      const aD = ID([...ED.values()]);
      return 0 === aD[0].length ? [] : aD
    }

    function nD(DD) {
      return mD.map((ED => ED(DD)))
    }
    const sD = mD.map((DD => new Set(cD.e.map(DD)).size));

    function ID(DD) {
      const ED = mD.map((ED => new Set(DD.map(ED)))),
        aD = ED.reduce(((DD, ED) => DD * ED.size), 1),
        cD = ED.every(((DD, ED) => 1 === DD.size || DD.size === sD[ED]));
      if (aD === DD.length && cD) return [mD.filter(((DD, aD) => 1 === ED[aD].size)).map((ED => ED(DD[0])))];
      let kD = null;
      for (let TD = 0; TD < mD.length; TD++) {
        if (1 === ED[TD].size) continue;
        const aD = uD(DD, mD[TD]).flatMap(ID);
        (null === kD || aD.length < kD.length) && (kD = aD)
      }
      return kD
    }

    function uD(DD, ED) {
      const aD = new Map;
      for (const mD of DD) {
        var cD;
        const DD = ED(mD);
        aD.set(DD, [...null !== (cD = aD.get(DD)) && void 0 !== cD ? cD : [], mD])
      }
      return [...aD.values()]
    }
  },
  11135: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD
    });
    var cD = aD(70),
      mD = aD(11027),
      kD = aD(1522),
      TD = aD(11018),
      vD = aD(1435);
    const nD = "\ue000",
      sD = "\ue001",
      ID = new RegExp(`([${nD}${sD}])`);

    function uD(DD) {
      let {
        href: ED,
        text: aD
      } = DD;
      return (0, vD.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: ED,
        target: "_blank",
        rel: "noopener noreferrer",
        children: aD
      })
    }

    function yD(DD) {
      let {
        className: ED
      } = DD;
      const {
        t: aD
      } = (0, kD.H)(), yD = aD("shaderPackListing:bloxdhubHelp", {
        site: nD,
        docs: sD
      }).split(ID);
      return (0, vD.jsx)("p", {
        className: ED,
        children: yD.map(((DD, ED) => DD === nD ? (0, vD.jsx)(uD, {
          href: mD.f,
          text: mD.c
        }, ED) : DD === sD ? (0, vD.jsx)(uD, {
          href: TD.d,
          text: aD("shaderPackListing:docsLinkText")
        }, ED) : (0, vD.jsx)(cD.Fragment, {
          children: DD
        }, ED)))
      })
    }
  },
  11066: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      ShaderPackPublishForm: () => WD
    });
    var cD = aD(70),
      mD = aD(11027),
      kD = aD(707),
      TD = aD(8818),
      vD = aD(1911),
      nD = aD(2012),
      sD = aD(2361),
      ID = aD(1454),
      uD = aD(11074),
      yD = aD(11077),
      SD = aD(2062),
      CD = aD(1522),
      FD = aD(11084),
      jD = aD(11109),
      VD = aD(11018),
      eD = aD(11135),
      bD = aD(1435);

    function WD(DD) {
      var ED, aD, uD;
      let {
        existing: WD,
        onPublished: MD
      } = DD;
      const {
        t: AD
      } = (0, CD.H)(), {
        userContext: PD,
        isUserContextUpdating: ND
      } = (0, ID.d)(), [GD, tD] = (0, cD.useState)(null), [KD, HD] = (0, cD.useState)(0), [QD, rD] = (0, cD.useState)(null !== (ED = null === WD || void 0 === WD ? void 0 : WD.name) && void 0 !== ED ? ED : ""), qD = (0, cD.useRef)(QD), BD = (0, cD.useRef)(""), JD = DD => {
        qD.current = DD, rD(DD)
      }, [RD, XD] = (0, cD.useState)(null !== (aD = null === WD || void 0 === WD ? void 0 : WD.description) && void 0 !== aD ? aD : ""), oD = (0, cD.useRef)(RD), LD = (0, cD.useRef)(""), xD = DD => {
        oD.current = DD, XD(DD)
      }, [iD, zD] = (0, cD.useState)(!1), {
        loading: fD,
        error: lD,
        setError: hD,
        onFiles: YD
      } = (0, yD.f)((async DD => {
        const ED = await (0, FD.loadPageShaderPackCompiler)();
        if (!ED) return void hD(AD("shaderPack:compilerUnavailable"));
        const aD = await (0, jD.g)(ED, DD.files);
        if (tD({
            pack: DD,
            validation: aD,
            sourceBytes: (0, TD.D)(DD.files)
          }), !WD) {
          var cD;
          if ("" !== qD.current.trim() && qD.current !== BD.current || (BD.current = (0, mD.P)(DD.manifest.name.trim(), mD.w), JD(BD.current)), "" === oD.current.trim() || oD.current === LD.current) LD.current = (0, mD.P)((null !== (cD = DD.manifest.description) && void 0 !== cD ? cD : "").trim(), mD.p), xD(LD.current);
          HD((DD => DD + 1))
        }
      })), UD = !ND && !PD.isLoggedIn() && !kD.d.offlineMode, pD = QD.trim(), gD = pD.length < mD.A, ZD = null !== GD && !1 !== (null === (uD = GD.validation) || void 0 === uD ? void 0 : uD.ok) && !fD && !gD && !UD && !ND;
      return (0, bD.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, bD.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: WD ? AD("shaderPackListing:uploadIntro", {
            minutes: String(mD.F / 6e4)
          }) : AD("shaderPackListing:publishIntro")
        }), (0, bD.jsx)(eD.c, {
          className: "ShaderPackPublishIntro"
        }), UD && (0, bD.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: AD("shaderPackListing:publishNeedsLogin")
        }), (0, bD.jsx)(yD.d, {
          busy: fD,
          disabled: fD || iD,
          onFiles: DD => {
            tD(null), YD(DD)
          }
        }), GD && (0, bD.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, bD.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: GD.pack.manifest.name
          }), (0, bD.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [AD("shaderPackListing:sizeValue", {
              kilobytes: String((0, VD.K)(GD.sourceBytes))
            }), " \xb7", " ", AD("shaderPackListing:filesValue", {
              files: String(GD.pack.files.length)
            })]
          }), (0, bD.jsx)(wD, {
            picked: GD
          })]
        }), !WD && (0, bD.jsxs)(bD.Fragment, {
          children: [(0, bD.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, bD.jsx)("span", {
              children: AD("general:name")
            }), (0, bD.jsx)(sD.c, {
              className: "ShaderPackPublishInput",
              defaultValue: QD,
              maxLength: mD.w,
              onValueChange: JD
            }, KD), GD && gD && (0, bD.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: AD("shaderPackListing:nameTooShort", {
                min: String(mD.A)
              })
            })]
          }), (0, bD.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, bD.jsx)("span", {
              children: AD("general:description")
            }), (0, bD.jsx)(sD.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: RD,
              maxLength: mD.p,
              onValueChange: xD,
              useTextarea: !0
            }, KD)]
          })]
        }), lD && (0, bD.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: lD
        }), (0, bD.jsxs)(nD.m, {
          className: "ShaderPackPublishButton",
          disabled: !ZD,
          loading: iD,
          onClick: () => {
            !async function() {
              var DD;
              if (!GD) return;
              const {
                name: ED,
                description: aD
              } = null !== WD && void 0 !== WD ? WD : {
                name: pD,
                description: RD.trim()
              }, cD = {
                packId: null !== (DD = null === WD || void 0 === WD ? void 0 : WD.packId) && void 0 !== DD ? DD : null,
                name: ED,
                description: aD,
                apiVersion: GD.pack.manifest.apiVersion,
                files: (0, TD.B)(GD.pack.files),
                keepCircleShadows: !0 === GD.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(cD)).byteLength > 1024 * mD.L) hD(AD("shaderPackListing:publishTooBig", {
                kilobytes: String(mD.L)
              }));
              else {
                zD(!0), hD(null);
                try {
                  MD(await SD.b.publishShaderPack(PD, cD))
                } catch (kD) {
                  console.error("Failed to publish the shader pack", kD), hD((0, VD.v)(kD, AD, "shaderPackListing:publishFailed"))
                } finally {
                  zD(!1)
                }
              }
            }()
          },
          children: [(0, bD.jsx)(vD.e, {
            name: "upload"
          }), " ", AD(WD ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function wD(DD) {
      var ED;
      let {
        picked: aD
      } = DD;
      const {
        t: cD
      } = (0, CD.H)(), {
        validation: mD
      } = aD;
      if (null === mD) return (0, bD.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: cD("shaderPackListing:publishUnchecked")
      });
      if (!mD.ok) {
        const {
          forWarnings: DD,
          errors: ED,
          warnings: aD
        } = (0, jD.c)(mD);
        return (0, bD.jsxs)(bD.Fragment, {
          children: [(0, bD.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, bD.jsx)(vD.e, {
              name: "triangle-exclamation"
            }), " ", cD(DD ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, bD.jsx)(uD.b, {
            diagnostics: ED,
            more: mD.moreErrors,
            t: cD
          }), (0, bD.jsx)(uD.d, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: aD,
            t: cD
          })]
        })
      }
      return (0, bD.jsxs)(bD.Fragment, {
        children: [(0, bD.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, bD.jsx)(vD.e, {
            name: "circle-check"
          }), " ", cD("shaderPackListing:publishReady")]
        }), (0, bD.jsx)(uD.d, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: mD.offInStrict,
          t: cD
        }), (0, bD.jsx)(uD.d, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (ED = mD.warnings) && void 0 !== ED ? ED : [],
          t: cD
        })]
      })
    }
  },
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