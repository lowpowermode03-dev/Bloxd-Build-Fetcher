export const id = 162;
export const ids = [162, 167, 206];
export const modules = {
  8883: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      g: () => QK
    });
    var pK = iK(59),
      aK = iK(1974),
      AK = iK(1496),
      XK = iK(96),
      VK = iK(6709),
      rK = iK(1368);

    function QK() {
      return !(0, XK.isMobile)()
    }

    function WK(KK) {
      let {
        disabled: wK,
        openFolderPicker: iK,
        onFiles: XK
      } = KK;
      const {
        t: WK
      } = (0, AK.C)(), UK = (0, pK.useRef)(null);
      return (0, rK.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, rK.jsx)("input", {
          ref: UK,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(KK) {
            const wK = Array.from(KK.target.files);
            KK.target.value = "", XK(wK)
          }
        }), QK() && (0, rK.jsx)(aK.f, {
          disabled: wK,
          onClick: iK,
          children: WK("general:chooseFolder")
        }), (0, rK.jsx)(aK.f, {
          disabled: wK,
          onClick: () => {
            (0, VK.c)(UK.current)
          },
          children: WK("general:chooseZip")
        })]
      })
    }
  },
  11192: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => VK,
      d: () => rK
    });
    var pK = iK(1884),
      aK = iK(8867),
      AK = iK(1368);
    const XK = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function VK(KK) {
      let {
        diagnostics: wK,
        more: iK = 0,
        t: pK
      } = KK;
      return (0, AK.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [wK.map(((KK, wK) => {
          const iK = (0, aK.c)(KK),
            VK = function(KK, wK) {
              const iK = (0, aK.b)(null !== KK && void 0 !== KK ? KK : []);
              if (0 === iK.length) return null;
              return iK.map((KK => KK.map((KK => wK(XK[KK]))).join(", "))).join("; ")
            }(KK.variants, pK);
          return (0, AK.jsxs)("li", {
            children: [iK && (0, AK.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: iK
            }), KK.message, VK && (0, AK.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: pK("shaderPack:onlyIn", {
                variants: VK
              })
            })]
          }, wK)
        })), iK > 0 && (0, AK.jsx)("li", {
          children: pK("shaderPack:moreErrors", {
            count: String(iK)
          })
        })]
      })
    }

    function rK(KK) {
      let {
        className: wK,
        label: iK,
        diagnostics: aK,
        t: XK
      } = KK;
      return 0 === aK.length ? null : (0, AK.jsxs)(AK.Fragment, {
        children: [(0, AK.jsxs)("div", {
          className: wK,
          children: [(0, AK.jsx)(pK.b, {
            name: "triangle-exclamation"
          }), " ", XK(iK)]
        }), (0, AK.jsx)(VK, {
          diagnostics: aK,
          t: XK
        })]
      })
    }
  },
  11197: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => tK,
      g: () => RK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(8810),
      VK = iK(1988),
      rK = iK(1884),
      QK = iK(1496),
      WK = iK(11199),
      UK = iK(6786),
      vK = iK(8867),
      sK = iK(8883),
      jK = iK(1368);

    function tK(KK) {
      let {
        busy: wK,
        disabled: iK,
        onFiles: pK,
        footer: aK
      } = KK;
      const {
        t: WK
      } = (0, QK.C)(), {
        getRootProps: UK,
        getInputProps: vK,
        isDragActive: tK,
        open: RK
      } = (0, XK.d)({
        onDrop: pK,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: iK
      });
      return (0, jK.jsxs)("div", {
        ...UK({
          className: AK()("ShaderPackDropZone", {
            ActiveDrag: tK,
            Disabled: iK
          })
        }),
        children: [(0, jK.jsx)("input", {
          ...vK({
            webkitdirectory: "true"
          })
        }), (0, jK.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [wK && (0, jK.jsx)(VK.e, {}), !wK && (0, jK.jsxs)(jK.Fragment, {
            children: [(0, jK.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, jK.jsx)(rK.b, {
                name: "up-from-bracket"
              })
            }), (0, jK.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: WK((0, sK.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, jK.jsx)(sK.d, {
              disabled: iK,
              openFolderPicker: RK,
              onFiles: pK
            })]
          })]
        }), aK && (0, jK.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: KK => {
            KK.preventDefault()
          },
          children: aK
        })]
      })
    }

    function RK(KK) {
      const {
        t: wK
      } = (0, QK.C)(), [iK, aK] = (0, pK.useState)(!1), [AK, XK] = (0, pK.useState)(null), VK = (0, pK.useRef)(!1);
      return {
        loading: iK,
        error: AK,
        setError: XK,
        onFiles: async function(iK) {
          if (!VK.current) {
            VK.current = !0, aK(!0), XK(null);
            try {
              await KK(await (0, WK.c)(iK))
            } catch (pK) {
              pK instanceof UK.c ? XK((0, vK.f)(wK, pK.translationKey, pK.params)) : (console.error("Failed to load the shader pack", pK), XK(wK("shaderPack:unexpectedError")))
            } finally {
              VK.current = !1, aK(!1)
            }
          }
        }
      }
    }
  },
  8867: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      c: () => XK,
      f: () => AK
    });
    var pK = iK(8871);
    const aK = [KK => KK.strict ? "strict" : "nonStrict", KK => KK.program];

    function AK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pK = {};
      for (const aK in iK) pK[aK] = `\0${aK}\0`;
      return KK(wK, pK).replace(/\0(\w+)\0/g, ((KK, wK) => iK[wK]))
    }

    function XK(KK) {
      return null === KK.file ? null : KK.line > 0 ? `${KK.file}:${KK.line}` : KK.file
    }

    function VK(KK) {
      const wK = new Map(KK.map((KK => [rK(KK).join("."), KK])));
      if (0 === wK.size) return [];
      const iK = WK([...wK.values()]);
      return 0 === iK[0].length ? [] : iK
    }

    function rK(KK) {
      return aK.map((wK => wK(KK)))
    }
    const QK = aK.map((KK => new Set(pK.e.map(KK)).size));

    function WK(KK) {
      const wK = aK.map((wK => new Set(KK.map(wK)))),
        iK = wK.reduce(((KK, wK) => KK * wK.size), 1),
        pK = wK.every(((KK, wK) => 1 === KK.size || KK.size === QK[wK]));
      if (iK === KK.length && pK) return [aK.filter(((KK, iK) => 1 === wK[iK].size)).map((wK => wK(KK[0])))];
      let AK = null;
      for (let XK = 0; XK < aK.length; XK++) {
        if (1 === wK[XK].size) continue;
        const iK = UK(KK, aK[XK]).flatMap(WK);
        (null === AK || iK.length < AK.length) && (AK = iK)
      }
      return AK
    }

    function UK(KK, wK) {
      const iK = new Map;
      for (const aK of KK) {
        var pK;
        const KK = wK(aK);
        iK.set(KK, [...null !== (pK = iK.get(KK)) && void 0 !== pK ? pK : [], aK])
      }
      return [...iK.values()]
    }
  },
  11245: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => vK
    });
    var pK = iK(59),
      aK = iK(11163),
      AK = iK(1496),
      XK = iK(11154),
      VK = iK(1368);
    const rK = "\ue000",
      QK = "\ue001",
      WK = new RegExp(`([${rK}${QK}])`);

    function UK(KK) {
      let {
        href: wK,
        text: iK
      } = KK;
      return (0, VK.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: wK,
        target: "_blank",
        rel: "noopener noreferrer",
        children: iK
      })
    }

    function vK(KK) {
      let {
        className: wK
      } = KK;
      const {
        t: iK
      } = (0, AK.C)(), vK = iK("shaderPackListing:bloxdhubHelp", {
        site: rK,
        docs: QK
      }).split(WK);
      return (0, VK.jsx)("p", {
        className: wK,
        children: vK.map(((KK, wK) => KK === rK ? (0, VK.jsx)(UK, {
          href: aK.j,
          text: aK.c
        }, wK) : KK === QK ? (0, VK.jsx)(UK, {
          href: XK.d,
          text: iK("shaderPackListing:docsLinkText")
        }, wK) : (0, VK.jsx)(pK.Fragment, {
          children: KK
        }, wK)))
      })
    }
  },
  11189: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      ShaderPackPublishForm: () => YK
    });
    var pK = iK(59),
      aK = iK(11163),
      AK = iK(693),
      XK = iK(8877),
      VK = iK(1884),
      rK = iK(1974),
      QK = iK(2337),
      WK = iK(1397),
      UK = iK(11192),
      vK = iK(11197),
      sK = iK(2018),
      jK = iK(1496),
      tK = iK(11204),
      RK = iK(11225),
      cK = iK(11154),
      PK = iK(11245),
      uK = iK(1368);

    function YK(KK) {
      var wK, iK, UK;
      let {
        existing: YK,
        onPublished: gK
      } = KK;
      const {
        t: IK
      } = (0, jK.C)(), {
        userContext: LK,
        isUserContextUpdating: HK
      } = (0, WK.c)(), [hK, NK] = (0, pK.useState)(null), [bK, CK] = (0, pK.useState)(0), [DK, JK] = (0, pK.useState)(null !== (wK = null === YK || void 0 === YK ? void 0 : YK.name) && void 0 !== wK ? wK : ""), MK = (0, pK.useRef)(DK), OK = (0, pK.useRef)(""), dK = KK => {
        MK.current = KK, JK(KK)
      }, [fK, eK] = (0, pK.useState)(null !== (iK = null === YK || void 0 === YK ? void 0 : YK.description) && void 0 !== iK ? iK : ""), oK = (0, pK.useRef)(fK), FK = (0, pK.useRef)(""), ZK = KK => {
        oK.current = KK, eK(KK)
      }, [xK, yK] = (0, pK.useState)(!1), {
        loading: zK,
        error: SK,
        setError: mK,
        onFiles: TK
      } = (0, vK.g)((async KK => {
        const wK = await (0, tK.loadPageShaderPackCompiler)();
        if (!wK) return void mK(IK("shaderPack:compilerUnavailable"));
        const iK = await (0, RK.h)(wK, KK.files);
        if (NK({
            pack: KK,
            validation: iK,
            sourceBytes: (0, XK.A)(KK.files)
          }), !YK) {
          var pK;
          if ("" !== MK.current.trim() && MK.current !== OK.current || (OK.current = (0, aK.S)(KK.manifest.name.trim(), aK.C), dK(OK.current)), "" === oK.current.trim() || oK.current === FK.current) FK.current = (0, aK.S)((null !== (pK = KK.manifest.description) && void 0 !== pK ? pK : "").trim(), aK.r), ZK(FK.current);
          CK((KK => KK + 1))
        }
      })), GK = !HK && !LK.isLoggedIn() && !AK.e.offlineMode, EK = DK.trim(), kK = EK.length < aK.D, lK = null !== hK && !1 !== (null === (UK = hK.validation) || void 0 === UK ? void 0 : UK.ok) && !zK && !kK && !GK && !HK;
      return (0, uK.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, uK.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: YK ? IK("shaderPackListing:uploadIntro", {
            minutes: String(aK.I / 6e4)
          }) : IK("shaderPackListing:publishIntro")
        }), (0, uK.jsx)(PK.c, {
          className: "ShaderPackPublishIntro"
        }), GK && (0, uK.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: IK("shaderPackListing:publishNeedsLogin")
        }), (0, uK.jsx)(vK.c, {
          busy: zK,
          disabled: zK || xK,
          onFiles: KK => {
            NK(null), TK(KK)
          }
        }), hK && (0, uK.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, uK.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: hK.pack.manifest.name
          }), (0, uK.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [IK("shaderPackListing:sizeValue", {
              kilobytes: String((0, cK.P)(hK.sourceBytes))
            }), " \xb7", " ", IK("shaderPackListing:filesValue", {
              files: String(hK.pack.files.length)
            })]
          }), (0, uK.jsx)(qK, {
            picked: hK
          })]
        }), !YK && (0, uK.jsxs)(uK.Fragment, {
          children: [(0, uK.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, uK.jsx)("span", {
              children: IK("general:name")
            }), (0, uK.jsx)(QK.d, {
              className: "ShaderPackPublishInput",
              defaultValue: DK,
              maxLength: aK.C,
              onValueChange: dK
            }, bK), hK && kK && (0, uK.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: IK("shaderPackListing:nameTooShort", {
                min: String(aK.D)
              })
            })]
          }), (0, uK.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, uK.jsx)("span", {
              children: IK("general:description")
            }), (0, uK.jsx)(QK.d, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: fK,
              maxLength: aK.r,
              onValueChange: ZK,
              useTextarea: !0
            }, bK)]
          })]
        }), SK && (0, uK.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: SK
        }), (0, uK.jsxs)(rK.k, {
          className: "ShaderPackPublishButton",
          disabled: !lK,
          loading: xK,
          onClick: () => {
            !async function() {
              var KK;
              if (!hK) return;
              const {
                name: wK,
                description: iK
              } = null !== YK && void 0 !== YK ? YK : {
                name: EK,
                description: fK.trim()
              }, pK = {
                packId: null !== (KK = null === YK || void 0 === YK ? void 0 : YK.packId) && void 0 !== KK ? KK : null,
                name: wK,
                description: iK,
                apiVersion: hK.pack.manifest.apiVersion,
                files: (0, XK.x)(hK.pack.files),
                keepCircleShadows: !0 === hK.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(pK)).byteLength > 1024 * aK.Q) mK(IK("shaderPackListing:publishTooBig", {
                kilobytes: String(aK.Q)
              }));
              else {
                yK(!0), mK(null);
                try {
                  gK(await sK.e.publishShaderPack(LK, pK))
                } catch (AK) {
                  console.error("Failed to publish the shader pack", AK), mK((0, cK.w)(AK, IK, "shaderPackListing:publishFailed"))
                } finally {
                  yK(!1)
                }
              }
            }()
          },
          children: [(0, uK.jsx)(VK.b, {
            name: "upload"
          }), " ", IK(YK ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function qK(KK) {
      var wK;
      let {
        picked: iK
      } = KK;
      const {
        t: pK
      } = (0, jK.C)(), {
        validation: aK
      } = iK;
      if (null === aK) return (0, uK.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: pK("shaderPackListing:publishUnchecked")
      });
      if (!aK.ok) {
        const {
          forWarnings: KK,
          errors: wK,
          warnings: iK
        } = (0, RK.e)(aK);
        return (0, uK.jsxs)(uK.Fragment, {
          children: [(0, uK.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, uK.jsx)(VK.b, {
              name: "triangle-exclamation"
            }), " ", pK(KK ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, uK.jsx)(UK.c, {
            diagnostics: wK,
            more: aK.moreErrors,
            t: pK
          }), (0, uK.jsx)(UK.d, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: iK,
            t: pK
          })]
        })
      }
      return (0, uK.jsxs)(uK.Fragment, {
        children: [(0, uK.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, uK.jsx)(VK.b, {
            name: "circle-check"
          }), " ", pK("shaderPackListing:publishReady")]
        }), (0, uK.jsx)(UK.d, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: aK.offInStrict,
          t: pK
        }), (0, uK.jsx)(UK.d, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (wK = aK.warnings) && void 0 !== wK ? wK : [],
          t: pK
        })]
      })
    }
  },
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