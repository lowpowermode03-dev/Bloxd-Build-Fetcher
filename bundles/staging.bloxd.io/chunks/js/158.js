export const id = 158;
export const ids = [158, 163, 201];
export const modules = {
  7936: (II, LI, eI) => {
    eI.d(LI, {
      e: () => uI,
      h: () => GI
    });
    var AI = eI(73),
      XI = eI(1853),
      aI = eI(1438),
      KI = eI(121),
      SI = eI(5923),
      fI = eI(1336);

    function GI() {
      return !(0, KI.isMobile)()
    }

    function uI(II) {
      let {
        disabled: LI,
        openFolderPicker: eI,
        onFiles: KI
      } = II;
      const {
        t: uI
      } = (0, aI.C)(), yI = (0, AI.useRef)(null);
      return (0, fI.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, fI.jsx)("input", {
          ref: yI,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(II) {
            const LI = Array.from(II.target.files);
            II.target.value = "", KI(LI)
          }
        }), GI() && (0, fI.jsx)(XI.f, {
          disabled: LI,
          onClick: eI,
          children: uI("general:chooseFolder")
        }), (0, fI.jsx)(XI.f, {
          disabled: LI,
          onClick: () => {
            (0, SI.c)(yI.current)
          },
          children: uI("general:chooseZip")
        })]
      })
    }
  },
  10086: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      e: () => fI
    });
    var AI = eI(1771),
      XI = eI(7917),
      aI = eI(1336);
    const KI = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function SI(II) {
      let {
        diagnostics: LI,
        more: eI = 0,
        t: AI
      } = II;
      return (0, aI.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [LI.map(((II, LI) => {
          const eI = (0, XI.e)(II),
            SI = function(II, LI) {
              const eI = (0, XI.d)(null !== II && void 0 !== II ? II : []);
              if (0 === eI.length) return null;
              return eI.map((II => II.map((II => LI(KI[II]))).join(", "))).join("; ")
            }(II.variants, AI);
          return (0, aI.jsxs)("li", {
            children: [eI && (0, aI.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: eI
            }), II.message, SI && (0, aI.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: AI("shaderPack:onlyIn", {
                variants: SI
              })
            })]
          }, LI)
        })), eI > 0 && (0, aI.jsx)("li", {
          children: AI("shaderPack:moreErrors", {
            count: String(eI)
          })
        })]
      })
    }

    function fI(II) {
      let {
        className: LI,
        label: eI,
        diagnostics: XI,
        t: KI
      } = II;
      return 0 === XI.length ? null : (0, aI.jsxs)(aI.Fragment, {
        children: [(0, aI.jsxs)("div", {
          className: LI,
          children: [(0, aI.jsx)(AI.d, {
            name: "triangle-exclamation"
          }), " ", KI(eI)]
        }), (0, aI.jsx)(SI, {
          diagnostics: XI,
          t: KI
        })]
      })
    }
  },
  10090: (II, LI, eI) => {
    eI.d(LI, {
      c: () => cI,
      d: () => JI
    });
    var AI = eI(73),
      XI = eI(1309),
      aI = eI.n(XI),
      KI = eI(7862),
      SI = eI(1864),
      fI = eI(1771),
      GI = eI(1438),
      uI = eI(10098),
      yI = eI(5993),
      TI = eI(7917),
      HI = eI(7936),
      vI = eI(1336);

    function cI(II) {
      let {
        busy: LI,
        disabled: eI,
        onFiles: AI,
        footer: XI
      } = II;
      const {
        t: uI
      } = (0, GI.C)(), {
        getRootProps: yI,
        getInputProps: TI,
        isDragActive: cI,
        open: JI
      } = (0, KI.e)({
        onDrop: AI,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: eI
      });
      return (0, vI.jsxs)("div", {
        ...yI({
          className: aI()("ShaderPackDropZone", {
            ActiveDrag: cI,
            Disabled: eI
          })
        }),
        children: [(0, vI.jsx)("input", {
          ...TI({
            webkitdirectory: "true"
          })
        }), (0, vI.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [LI && (0, vI.jsx)(SI.e, {}), !LI && (0, vI.jsxs)(vI.Fragment, {
            children: [(0, vI.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, vI.jsx)(fI.d, {
                name: "up-from-bracket"
              })
            }), (0, vI.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: uI((0, HI.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, vI.jsx)(HI.e, {
              disabled: eI,
              openFolderPicker: JI,
              onFiles: AI
            })]
          })]
        }), XI && (0, vI.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: II => {
            II.preventDefault()
          },
          children: XI
        })]
      })
    }

    function JI(II) {
      const {
        t: LI
      } = (0, GI.C)(), [eI, XI] = (0, AI.useState)(!1), [aI, KI] = (0, AI.useState)(null), SI = (0, AI.useRef)(!1);
      return {
        loading: eI,
        error: aI,
        setError: KI,
        onFiles: async function(eI) {
          if (!SI.current) {
            SI.current = !0, XI(!0), KI(null);
            try {
              await II(await (0, uI.d)(eI))
            } catch (AI) {
              AI instanceof yI.d ? KI((0, TI.h)(LI, AI.translationKey, AI.params)) : (console.error("Failed to load the shader pack", AI), KI(LI("shaderPack:unexpectedError")))
            } finally {
              SI.current = !1, XI(!1)
            }
          }
        }
      }
    }
  },
  7917: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      e: () => KI,
      h: () => aI
    });
    var AI = eI(7926);
    const XI = [II => II.strict ? "strict" : "nonStrict", II => II.program];

    function aI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const AI = {};
      for (const XI in eI) AI[XI] = `\0${XI}\0`;
      return II(LI, AI).replace(/\0(\w+)\0/g, ((II, LI) => eI[LI]))
    }

    function KI(II) {
      return null === II.file ? null : II.line > 0 ? `${II.file}:${II.line}` : II.file
    }

    function SI(II) {
      const LI = new Map(II.map((II => [fI(II).join("."), II])));
      if (0 === LI.size) return [];
      const eI = uI([...LI.values()]);
      return 0 === eI[0].length ? [] : eI
    }

    function fI(II) {
      return XI.map((LI => LI(II)))
    }
    const GI = XI.map((II => new Set(AI.f.map(II)).size));

    function uI(II) {
      const LI = XI.map((LI => new Set(II.map(LI)))),
        eI = LI.reduce(((II, LI) => II * LI.size), 1),
        AI = LI.every(((II, LI) => 1 === II.size || II.size === GI[LI]));
      if (eI === II.length && AI) return [XI.filter(((II, eI) => 1 === LI[eI].size)).map((LI => LI(II[0])))];
      let aI = null;
      for (let KI = 0; KI < XI.length; KI++) {
        if (1 === LI[KI].size) continue;
        const eI = yI(II, XI[KI]).flatMap(uI);
        (null === aI || eI.length < aI.length) && (aI = eI)
      }
      return aI
    }

    function yI(II, LI) {
      const eI = new Map;
      for (const XI of II) {
        var AI;
        const II = LI(XI);
        eI.set(II, [...null !== (AI = eI.get(II)) && void 0 !== AI ? AI : [], XI])
      }
      return [...eI.values()]
    }
  },
  10158: (II, LI, eI) => {
    eI.d(LI, {
      b: () => TI
    });
    var AI = eI(73),
      XI = eI(7750),
      aI = eI(1438),
      KI = eI(7748),
      SI = eI(1336);
    const fI = "\ue000",
      GI = "\ue001",
      uI = new RegExp(`([${fI}${GI}])`);

    function yI(II) {
      let {
        href: LI,
        text: eI
      } = II;
      return (0, SI.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: LI,
        target: "_blank",
        rel: "noopener noreferrer",
        children: eI
      })
    }

    function TI(II) {
      let {
        className: LI
      } = II;
      const {
        t: eI
      } = (0, aI.C)(), TI = eI("shaderPackListing:bloxdhubHelp", {
        site: fI,
        docs: GI
      }).split(uI);
      return (0, SI.jsx)("p", {
        className: LI,
        children: TI.map(((II, LI) => II === fI ? (0, SI.jsx)(yI, {
          href: XI.g,
          text: XI.d
        }, LI) : II === GI ? (0, SI.jsx)(yI, {
          href: KI.e,
          text: eI("shaderPackListing:docsLinkText")
        }, LI) : (0, SI.jsx)(AI.Fragment, {
          children: II
        }, LI)))
      })
    }
  },
  10083: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      ShaderPackPublishForm: () => zI
    });
    var AI = eI(73),
      XI = eI(7750),
      aI = eI(410),
      KI = eI(7931),
      SI = eI(1771),
      fI = eI(1853),
      GI = eI(2203),
      uI = eI(1367),
      yI = eI(10086),
      TI = eI(10090),
      HI = eI(1905),
      vI = eI(1438),
      cI = eI(10102),
      JI = eI(10136),
      BI = eI(7748),
      hI = eI(10158),
      pI = eI(1336);

    function zI(II) {
      var LI, eI, yI;
      let {
        existing: zI,
        onPublished: CI
      } = II;
      const {
        t: wI
      } = (0, vI.C)(), {
        userContext: mI,
        isUserContextUpdating: UI
      } = (0, uI.d)(), [sI, WI] = (0, AI.useState)(null), [FI, lI] = (0, AI.useState)(0), [nI, DI] = (0, AI.useState)(null !== (LI = null === zI || void 0 === zI ? void 0 : zI.name) && void 0 !== LI ? LI : ""), OI = (0, AI.useRef)(nI), MI = (0, AI.useRef)(""), NI = II => {
        OI.current = II, DI(II)
      }, [ZI, jI] = (0, AI.useState)(null !== (eI = null === zI || void 0 === zI ? void 0 : zI.description) && void 0 !== eI ? eI : ""), QI = (0, AI.useRef)(ZI), iI = (0, AI.useRef)(""), VI = II => {
        QI.current = II, jI(II)
      }, [EI, xI] = (0, AI.useState)(!1), {
        loading: YI,
        error: rI,
        setError: RI,
        onFiles: qI
      } = (0, TI.d)((async II => {
        const LI = await (0, cI.loadPageShaderPackCompiler)();
        if (!LI) return void RI(wI("shaderPack:compilerUnavailable"));
        const eI = await (0, JI.i)(LI, II.files);
        if (WI({
            pack: II,
            validation: eI,
            sourceBytes: (0, KI.r)(II.files)
          }), !zI) {
          var AI;
          if ("" !== OI.current.trim() && OI.current !== MI.current || (MI.current = (0, XI.V)(II.manifest.name.trim(), XI.H), NI(MI.current)), "" === QI.current.trim() || QI.current === iI.current) iI.current = (0, XI.V)((null !== (AI = II.manifest.description) && void 0 !== AI ? AI : "").trim(), XI.v), VI(iI.current);
          lI((II => II + 1))
        }
      })), tI = !UI && !mI.isLoggedIn() && !aI.c.offlineMode, gI = nI.trim(), PI = gI.length < XI.I, bI = null !== sI && !1 !== (null === (yI = sI.validation) || void 0 === yI ? void 0 : yI.ok) && !YI && !PI && !tI && !UI;
      return (0, pI.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, pI.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: zI ? wI("shaderPackListing:uploadIntro", {
            minutes: String(XI.O / 6e4)
          }) : wI("shaderPackListing:publishIntro")
        }), (0, pI.jsx)(hI.b, {
          className: "ShaderPackPublishIntro"
        }), tI && (0, pI.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: wI("shaderPackListing:publishNeedsLogin")
        }), (0, pI.jsx)(TI.c, {
          busy: YI,
          disabled: YI || EI,
          onFiles: II => {
            WI(null), qI(II)
          }
        }), sI && (0, pI.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, pI.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: sI.pack.manifest.name
          }), (0, pI.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [wI("shaderPackListing:sizeValue", {
              kilobytes: String((0, BI.P)(sI.sourceBytes))
            }), " \xb7", " ", wI("shaderPackListing:filesValue", {
              files: String(sI.pack.files.length)
            })]
          }), (0, pI.jsx)(dI, {
            picked: sI
          })]
        }), !zI && (0, pI.jsxs)(pI.Fragment, {
          children: [(0, pI.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, pI.jsx)("span", {
              children: wI("general:name")
            }), (0, pI.jsx)(GI.c, {
              className: "ShaderPackPublishInput",
              defaultValue: nI,
              maxLength: XI.H,
              onValueChange: NI
            }, FI), sI && PI && (0, pI.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: wI("shaderPackListing:nameTooShort", {
                min: String(XI.I)
              })
            })]
          }), (0, pI.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, pI.jsx)("span", {
              children: wI("general:description")
            }), (0, pI.jsx)(GI.c, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: ZI,
              maxLength: XI.v,
              onValueChange: VI,
              useTextarea: !0
            }, FI)]
          })]
        }), rI && (0, pI.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: rI
        }), (0, pI.jsxs)(fI.k, {
          className: "ShaderPackPublishButton",
          disabled: !bI,
          loading: EI,
          onClick: () => {
            !async function() {
              var II;
              if (!sI) return;
              const {
                name: LI,
                description: eI
              } = null !== zI && void 0 !== zI ? zI : {
                name: gI,
                description: ZI.trim()
              }, AI = {
                packId: null !== (II = null === zI || void 0 === zI ? void 0 : zI.packId) && void 0 !== II ? II : null,
                name: LI,
                description: eI,
                apiVersion: sI.pack.manifest.apiVersion,
                files: (0, KI.p)(sI.pack.files),
                keepCircleShadows: !0 === sI.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(AI)).byteLength > 1024 * XI.S) RI(wI("shaderPackListing:publishTooBig", {
                kilobytes: String(XI.S)
              }));
              else {
                xI(!0), RI(null);
                try {
                  CI(await HI.b.publishShaderPack(mI, AI))
                } catch (aI) {
                  console.error("Failed to publish the shader pack", aI), RI((0, BI.x)(aI, wI, "shaderPackListing:publishFailed"))
                } finally {
                  xI(!1)
                }
              }
            }()
          },
          children: [(0, pI.jsx)(SI.d, {
            name: "upload"
          }), " ", wI(zI ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function dI(II) {
      var LI;
      let {
        picked: eI
      } = II;
      const {
        t: AI
      } = (0, vI.C)(), {
        validation: XI
      } = eI;
      if (null === XI) return (0, pI.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: AI("shaderPackListing:publishUnchecked")
      });
      if (!XI.ok) {
        const {
          forWarnings: II,
          errors: LI,
          warnings: eI
        } = (0, JI.d)(XI);
        return (0, pI.jsxs)(pI.Fragment, {
          children: [(0, pI.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, pI.jsx)(SI.d, {
              name: "triangle-exclamation"
            }), " ", AI(II ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, pI.jsx)(yI.d, {
            diagnostics: LI,
            more: XI.moreErrors,
            t: AI
          }), (0, pI.jsx)(yI.e, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: eI,
            t: AI
          })]
        })
      }
      return (0, pI.jsxs)(pI.Fragment, {
        children: [(0, pI.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, pI.jsx)(SI.d, {
            name: "circle-check"
          }), " ", AI("shaderPackListing:publishReady")]
        }), (0, pI.jsx)(yI.e, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: XI.offInStrict,
          t: AI
        }), (0, pI.jsx)(yI.e, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (LI = XI.warnings) && void 0 !== LI ? LI : [],
          t: AI
        })]
      })
    }
  },
  7926: (II, LI, eI) => {
    eI.d(LI, {
      b: () => AI.g,
      f: () => XI,
      i: () => AI.k
    });
    var AI = eI(7931);
    const XI = [!1, !0].flatMap((II => ["terrain", "liquid", "model", "sky"].map((LI => ({
      strict: II,
      program: LI
    })))))
  },
  10120: (II, LI, eI) => {
    eI.d(LI, {
      d: () => KI,
      shaderPackTextures: () => SI
    });
    var AI = eI(7931);
    let XI = null,
      aI = null;

    function KI() {
      return aI ??= Promise.all([eI.e(100), eI.e(175)]).then((() => eI(43825))).then((II => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: LI,
          textureNameToIndex: eI,
          textureAnimationData: aI
        } = II;
        return XI ??= (0, AI.h)(eI, aI, LI), XI
      })), aI
    }

    function SI() {
      if (null === XI) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return XI
    }
  },
  10136: (II, LI, eI) => {
    eI.d(LI, {
      d: () => uI,
      e: () => HI,
      i: () => yI
    });
    var AI = eI(5717),
      XI = eI(10140),
      aI = eI(10144),
      KI = eI(10120),
      SI = eI(769);
    const fI = 100,
      GI = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function uI(II) {
      var LI;
      const eI = null !== (LI = II.warnings) && void 0 !== LI ? LI : [],
        AI = II.errors.length > 0 && 0 === II.moreErrors && II.errors.every((II => null !== II.file && GI.some((LI => II.message.includes(LI))) && eI.some((LI => LI.file === II.file && LI.line === II.line))));
      return AI ? {
        forWarnings: AI,
        errors: eI,
        warnings: []
      } : {
        forWarnings: AI,
        errors: II.errors,
        warnings: eI
      }
    }

    function yI(II, LI, eI) {
      let AI = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, SI.u)();
      return TI(II, II.Bx(LI, (0, KI.shaderPackTextures)()), eI, AI)
    }
    async function TI(II, LI, eI, XI) {
      if (LI.errors.length > 0) return vI(II, LI.errors, LI);
      const aI = await
      function(II) {
        return (0, SI.b)(II, "validate the shader pack")
      }(XI);
      if (!aI) return null;
      if (void 0 !== eI && (0, AI.z)(eI)) return vI(II, [], LI);
      const KI = await async function(II) {
        try {
          return await II.requestDevice()
        } catch (LI) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", LI), null
        }
      }(aI);
      if (!KI) return null;
      let fI = !1;
      KI.lost.then((() => {
        fI = !0
      }));
      try {
        const eI = await Promise.all(LI.validationModules.map((LI => async function(II, LI, eI) {
          LI.pushErrorScope("validation");
          const AI = LI.createShaderModule({
              code: eI.code
            }),
            XI = LI.popErrorScope(),
            {
              messages: aI
            } = await AI.getCompilationInfo(),
            KI = aI.filter((II => "error" === II.type)).map((LI => II.mapValidationMessage(eI, LI))),
            SI = await XI;
          SI && 0 === KI.length && KI.push({
            file: null,
            line: 0,
            message: SI.message,
            variants: [eI.key]
          });
          return KI
        }(II, KI, LI))));
        return fI ? null : vI(II, II.Cx(eI.flat()), LI)
      } catch (GI) {
        return console.error("Couldn't validate the shader pack on WebGPU.", GI), null
      } finally {
        KI.destroy()
      }
    }
    async function HI(II, LI) {
      var eI, AI;
      let fI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => LI.Bx((0, aI.storedShaderPackFiles)(II), (0, KI.shaderPackTextures)());
      if (!(0, aI.shaderPackNeedsCheck)(II, LI) || (0, aI.isOtherApiVersion)(II) || null !== (eI = II.validation) && void 0 !== eI && eI.failedInGame) return II;
      const GI = await TI(LI, fI(), (0, XI.shippedPresetOf)(II), (0, SI.u)());
      if (!GI) return II;
      const uI = !1 === (null === (AI = II.validation) || void 0 === AI ? void 0 : AI.ok) && !II.validation.fromRecheck,
        yI = {
          ...II,
          validation: uI ? GI : {
            ...GI,
            fromRecheck: !0
          }
        };
      return await (0, aI.replaceShaderPack)(II, yI, LI) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), yI
    }

    function vI(II, LI, eI) {
      return {
        headerVersion: (0, aI.pageShaderPackValidationVersion)(II),
        ok: 0 === LI.length,
        errors: LI.slice(0, fI),
        moreErrors: Math.max(0, LI.length - fI),
        offInStrict: eI.offInStrict,
        warnings: eI.warnings
      }
    }
  },
  7931: (II, LI, eI) => {
    eI.d(LI, {
      d: () => SI,
      f: () => KI,
      g: () => AI,
      h: () => cI,
      i: () => yI,
      k: () => XI,
      l: () => aI,
      m: () => GI,
      p: () => uI,
      r: () => TI
    });
    const AI = 5;

    function XI(II) {
      return II === AI
    }

    function aI(II) {
      return [...II.features]
    }
    const KI = 262144,
      SI = 256,
      fI = 256;

    function GI(II) {
      if ("object" !== typeof II || null === II || Array.isArray(II)) return "The pack has no files.";
      const LI = [];
      for (const [eI, AI] of Object.entries(II)) {
        if ("string" !== typeof AI) return `${eI} isn't text.`;
        LI.push({
          path: eI,
          source: AI
        })
      }
      return LI.sort(((II, LI) => yI(II.path, LI.path))),
        function(II) {
          if (0 === II.length) return "The pack has no .wgsl files.";
          if (II.length > SI) return `The pack has more than ${SI} .wgsl files.`;
          const LI = new Set;
          for (const {
              path: eI
            }
            of II) {
            const II = HI(eI);
            if (null !== II) return II;
            if (LI.has(eI)) return `The pack has two files at ${eI}.`;
            LI.add(eI)
          }
          return TI(II) > KI ? `The pack's .wgsl files are over ${KI/1024} KB in total.` : null
        }(LI) ?? LI
    }

    function uI(II) {
      const LI = {};
      for (const eI of II) LI[eI.path] = eI.source;
      return LI
    }

    function yI(II, LI) {
      return II < LI ? -1 : II > LI ? 1 : 0
    }

    function TI(II) {
      const LI = new TextEncoder;
      let eI = 0;
      for (const {
          source: AI
        }
        of II) eI += LI.encode(AI).byteLength;
      return eI
    }

    function HI(II) {
      if (!II.toLowerCase().endsWith(".wgsl")) return `${II} isn't a .wgsl file.`;
      if (II.length > fI) return `A file path is over ${fI} characters.`;
      if (II.includes("\\") || /[\u0000-\u001f]/.test(II)) return `${II} isn't a valid file path.`;
      return II.split("/").some((II => "" === II || "." === II || ".." === II)) ? `${II} isn't a valid file path.` : null
    }
    const vI = /^(.*)\[rot\[([1-4])$/;

    function cI(II, LI) {
      let eI = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const AI = new Map;
      LI.forEach(((II, LI) => {
        let {
          numAnimStates: eI,
          animStartIdx: XI
        } = II;
        for (let aI = 1; aI < eI; aI++) AI.set(XI + aI - 1, LI)
      }));
      const XI = Object.entries(II),
        aI = new Map;
      for (const [cI, JI] of XI) {
        const II = vI.exec(cI);
        "1" === II?.[2] && aI.set(II[1], JI + 1)
      }
      const KI = II => {
          const LI = vI.exec(II);
          return LI && aI.has(LI[1]) ? {
            root: LI[1],
            rotation: Number(LI[2]) - 1
          } : null
        },
        SI = new Set(XI.map((II => {
          let [LI] = II;
          return KI(LI)?.root ?? LI
        }))),
        fI = (II, eI) => {
          const AI = II.replace(/_?0$/, "");
          return (LI[eI]?.numAnimStates ?? 0) > 1 && !SI.has(AI) ? AI : II
        },
        GI = new Map;
      for (const [vI, cI] of XI) GI.set(cI, fI(KI(vI)?.root ?? vI, cI));
      const uI = XI.reduce(((II, LI) => {
          let [, eI] = LI;
          return Math.max(II, eI + 1)
        }), 0),
        yI = Array.from({
          length: uI
        }, ((II, LI) => ({
          id: LI + 1,
          rotation: 0
        }))),
        TI = new Map,
        HI = new Map;
      for (const [vI, cI] of XI) {
        const II = KI(vI),
          LI = AI.get(cI);
        if (void 0 !== LI) {
          const eI = GI.get(LI);
          HI.set(vI, {
            name: vI,
            texture: eI,
            kind: "frame"
          }), II && !HI.has(II.root) && HI.set(II.root, {
            name: II.root,
            texture: eI,
            kind: "frame"
          });
          continue
        }
        const eI = GI.get(cI),
          XI = II?.root ?? vI;
        if (eI !== XI && HI.set(XI, {
            name: XI,
            texture: eI,
            kind: "frame"
          }), II) {
          const LI = aI.get(II.root);
          yI[cI] = {
            id: LI,
            rotation: II.rotation
          }, TI.set(eI, LI), HI.set(vI, {
            name: vI,
            texture: eI,
            kind: "rotation"
          })
        } else TI.set(eI, cI + 1)
      }
      for (const vI of TI.keys()) HI.delete(vI);
      for (const [vI, cI] of eI) {
        const II = TI.get(cI);
        void 0 === II || TI.has(vI) || (TI.set(vI, II), HI.delete(vI))
      }
      return {
        named: [...TI].sort(((II, LI) => {
          let [eI] = II, [AI] = LI;
          return eI < AI ? -1 : eI > AI ? 1 : 0
        })).map((II => {
          let [LI, eI] = II;
          return {
            name: LI,
            id: eI
          }
        })),
        aliases: [...HI.values()],
        layers: yI
      }
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);