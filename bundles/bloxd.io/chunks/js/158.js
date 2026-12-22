export const id = 158;
export const ids = [158, 163, 201];
export const modules = {
  8028: (FF, LF, yF) => {
    yF.d(LF, {
      b: () => NF,
      c: () => HF
    });
    var EF = yF(70),
      VF = yF(1936),
      UF = yF(1469),
      ZF = yF(104),
      pF = yF(6084),
      uF = yF(1343);

    function HF() {
      return !(0, ZF.isMobile)()
    }

    function NF(FF) {
      let {
        disabled: LF,
        openFolderPicker: yF,
        onFiles: ZF
      } = FF;
      const {
        t: NF
      } = (0, UF.H)(), rF = (0, EF.useRef)(null);
      return (0, uF.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, uF.jsx)("input", {
          ref: rF,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(FF) {
            const LF = Array.from(FF.target.files);
            FF.target.value = "", ZF(LF)
          }
        }), HF() && (0, uF.jsx)(VF.d, {
          disabled: LF,
          onClick: yF,
          children: NF("general:chooseFolder")
        }), (0, uF.jsx)(VF.d, {
          disabled: LF,
          onClick: () => {
            (0, pF.h)(rF.current)
          },
          children: NF("general:chooseZip")
        })]
      })
    }
  },
  10276: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      g: () => uF
    });
    var EF = yF(1824),
      VF = yF(8006),
      UF = yF(1343);
    const ZF = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function pF(FF) {
      let {
        diagnostics: LF,
        more: yF = 0,
        t: EF
      } = FF;
      return (0, UF.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [LF.map(((FF, LF) => {
          const yF = (0, VF.g)(FF),
            pF = function(FF, LF) {
              const yF = (0, VF.c)(null !== FF && void 0 !== FF ? FF : []);
              if (0 === yF.length) return null;
              return yF.map((FF => FF.map((FF => LF(ZF[FF]))).join(", "))).join("; ")
            }(FF.variants, EF);
          return (0, UF.jsxs)("li", {
            children: [yF && (0, UF.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: yF
            }), FF.message, pF && (0, UF.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: EF("shaderPack:onlyIn", {
                variants: pF
              })
            })]
          }, LF)
        })), yF > 0 && (0, UF.jsx)("li", {
          children: EF("shaderPack:moreErrors", {
            count: String(yF)
          })
        })]
      })
    }

    function uF(FF) {
      let {
        className: LF,
        label: yF,
        diagnostics: VF,
        t: ZF
      } = FF;
      return 0 === VF.length ? null : (0, UF.jsxs)(UF.Fragment, {
        children: [(0, UF.jsxs)("div", {
          className: LF,
          children: [(0, UF.jsx)(EF.b, {
            name: "triangle-exclamation"
          }), " ", ZF(yF)]
        }), (0, UF.jsx)(pF, {
          diagnostics: VF,
          t: ZF
        })]
      })
    }
  },
  10285: (FF, LF, yF) => {
    yF.d(LF, {
      d: () => GF,
      f: () => eF
    });
    var EF = yF(70),
      VF = yF(1302),
      UF = yF.n(VF),
      ZF = yF(7965),
      pF = yF(1945),
      uF = yF(1824),
      HF = yF(1469),
      NF = yF(10293),
      rF = yF(6156),
      AF = yF(8006),
      CF = yF(8028),
      JF = yF(1343);

    function GF(FF) {
      let {
        busy: LF,
        disabled: yF,
        onFiles: EF,
        footer: VF
      } = FF;
      const {
        t: NF
      } = (0, HF.H)(), {
        getRootProps: rF,
        getInputProps: AF,
        isDragActive: GF,
        open: eF
      } = (0, ZF.d)({
        onDrop: EF,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: yF
      });
      return (0, JF.jsxs)("div", {
        ...rF({
          className: UF()("ShaderPackDropZone", {
            ActiveDrag: GF,
            Disabled: yF
          })
        }),
        children: [(0, JF.jsx)("input", {
          ...AF({
            webkitdirectory: "true"
          })
        }), (0, JF.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [LF && (0, JF.jsx)(pF.c, {}), !LF && (0, JF.jsxs)(JF.Fragment, {
            children: [(0, JF.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, JF.jsx)(uF.b, {
                name: "up-from-bracket"
              })
            }), (0, JF.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: NF((0, CF.c)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, JF.jsx)(CF.b, {
              disabled: yF,
              openFolderPicker: eF,
              onFiles: EF
            })]
          })]
        }), VF && (0, JF.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: FF => {
            FF.preventDefault()
          },
          children: VF
        })]
      })
    }

    function eF(FF) {
      const {
        t: LF
      } = (0, HF.H)(), [yF, VF] = (0, EF.useState)(!1), [UF, ZF] = (0, EF.useState)(null), pF = (0, EF.useRef)(!1);
      return {
        loading: yF,
        error: UF,
        setError: ZF,
        onFiles: async function(yF) {
          if (!pF.current) {
            pF.current = !0, VF(!0), ZF(null);
            try {
              await FF(await (0, NF.e)(yF))
            } catch (EF) {
              EF instanceof rF.c ? ZF((0, AF.j)(LF, EF.translationKey, EF.params)) : (console.error("Failed to load the shader pack", EF), ZF(LF("shaderPack:unexpectedError")))
            } finally {
              pF.current = !1, VF(!1)
            }
          }
        }
      }
    }
  },
  8006: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => pF,
      g: () => ZF,
      j: () => UF
    });
    var EF = yF(8013);
    const VF = [FF => FF.strict ? "strict" : "nonStrict", FF => FF.program];

    function UF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const EF = {};
      for (const VF in yF) EF[VF] = `\0${VF}\0`;
      return FF(LF, EF).replace(/\0(\w+)\0/g, ((FF, LF) => yF[LF]))
    }

    function ZF(FF) {
      return null === FF.file ? null : FF.line > 0 ? `${FF.file}:${FF.line}` : FF.file
    }

    function pF(FF) {
      const LF = new Map(FF.map((FF => [uF(FF).join("."), FF])));
      if (0 === LF.size) return [];
      const yF = NF([...LF.values()]);
      return 0 === yF[0].length ? [] : yF
    }

    function uF(FF) {
      return VF.map((LF => LF(FF)))
    }
    const HF = VF.map((FF => new Set(EF.i.map(FF)).size));

    function NF(FF) {
      const LF = VF.map((LF => new Set(FF.map(LF)))),
        yF = LF.reduce(((FF, LF) => FF * LF.size), 1),
        EF = LF.every(((FF, LF) => 1 === FF.size || FF.size === HF[LF]));
      if (yF === FF.length && EF) return [VF.filter(((FF, yF) => 1 === LF[yF].size)).map((LF => LF(FF[0])))];
      let UF = null;
      for (let ZF = 0; ZF < VF.length; ZF++) {
        if (1 === LF[ZF].size) continue;
        const yF = rF(FF, VF[ZF]).flatMap(NF);
        (null === UF || yF.length < UF.length) && (UF = yF)
      }
      return UF
    }

    function rF(FF, LF) {
      const yF = new Map;
      for (const VF of FF) {
        var EF;
        const FF = LF(VF);
        yF.set(FF, [...null !== (EF = yF.get(FF)) && void 0 !== EF ? EF : [], VF])
      }
      return [...yF.values()]
    }
  },
  10341: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => AF
    });
    var EF = yF(70),
      VF = yF(7857),
      UF = yF(1469),
      ZF = yF(7848),
      pF = yF(1343);
    const uF = "\ue000",
      HF = "\ue001",
      NF = new RegExp(`([${uF}${HF}])`);

    function rF(FF) {
      let {
        href: LF,
        text: yF
      } = FF;
      return (0, pF.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: LF,
        target: "_blank",
        rel: "noopener noreferrer",
        children: yF
      })
    }

    function AF(FF) {
      let {
        className: LF
      } = FF;
      const {
        t: yF
      } = (0, UF.H)(), AF = yF("shaderPackListing:bloxdhubHelp", {
        site: uF,
        docs: HF
      }).split(NF);
      return (0, pF.jsx)("p", {
        className: LF,
        children: AF.map(((FF, LF) => FF === uF ? (0, pF.jsx)(rF, {
          href: VF.h,
          text: VF.e
        }, LF) : FF === HF ? (0, pF.jsx)(rF, {
          href: ZF.c,
          text: yF("shaderPackListing:docsLinkText")
        }, LF) : (0, pF.jsx)(EF.Fragment, {
          children: FF
        }, LF)))
      })
    }
  },
  10268: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      ShaderPackPublishForm: () => MF
    });
    var EF = yF(70),
      VF = yF(7857),
      UF = yF(406),
      ZF = yF(8022),
      pF = yF(1824),
      uF = yF(1936),
      HF = yF(2289),
      NF = yF(1374),
      rF = yF(10276),
      AF = yF(10285),
      CF = yF(1984),
      JF = yF(1469),
      GF = yF(10297),
      eF = yF(10322),
      bF = yF(7848),
      vF = yF(10341),
      QF = yF(1343);

    function MF(FF) {
      var LF, yF, rF;
      let {
        existing: MF,
        onPublished: aF
      } = FF;
      const {
        t: RF
      } = (0, JF.H)(), {
        userContext: qF,
        isUserContextUpdating: gF
      } = (0, NF.e)(), [fF, tF] = (0, EF.useState)(null), [XF, kF] = (0, EF.useState)(0), [PF, nF] = (0, EF.useState)(null !== (LF = null === MF || void 0 === MF ? void 0 : MF.name) && void 0 !== LF ? LF : ""), IF = (0, EF.useRef)(PF), DF = (0, EF.useRef)(""), WF = FF => {
        IF.current = FF, nF(FF)
      }, [KF, cF] = (0, EF.useState)(null !== (yF = null === MF || void 0 === MF ? void 0 : MF.description) && void 0 !== yF ? yF : ""), mF = (0, EF.useRef)(KF), hF = (0, EF.useRef)(""), zF = FF => {
        mF.current = FF, cF(FF)
      }, [BF, oF] = (0, EF.useState)(!1), {
        loading: sF,
        error: SF,
        setError: lF,
        onFiles: OF
      } = (0, AF.f)((async FF => {
        const LF = await (0, GF.loadPageShaderPackCompiler)();
        if (!LF) return void lF(RF("shaderPack:compilerUnavailable"));
        const yF = await (0, eF.h)(LF, FF.files);
        if (tF({
            pack: FF,
            validation: yF,
            sourceBytes: (0, ZF.B)(FF.files)
          }), !MF) {
          var EF;
          if ("" !== IF.current.trim() && IF.current !== DF.current || (DF.current = (0, VF.X)(FF.manifest.name.trim(), VF.I), WF(DF.current)), "" === mF.current.trim() || mF.current === hF.current) hF.current = (0, VF.X)((null !== (EF = FF.manifest.description) && void 0 !== EF ? EF : "").trim(), VF.v), zF(hF.current);
          kF((FF => FF + 1))
        }
      })), jF = !gF && !qF.isLoggedIn() && !UF.e.offlineMode, YF = PF.trim(), xF = YF.length < VF.K, TF = null !== fF && !1 !== (null === (rF = fF.validation) || void 0 === rF ? void 0 : rF.ok) && !sF && !xF && !jF && !gF;
      return (0, QF.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, QF.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: MF ? RF("shaderPackListing:uploadIntro", {
            minutes: String(VF.P / 6e4)
          }) : RF("shaderPackListing:publishIntro")
        }), (0, QF.jsx)(vF.e, {
          className: "ShaderPackPublishIntro"
        }), jF && (0, QF.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: RF("shaderPackListing:publishNeedsLogin")
        }), (0, QF.jsx)(AF.d, {
          busy: sF,
          disabled: sF || BF,
          onFiles: FF => {
            tF(null), OF(FF)
          }
        }), fF && (0, QF.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, QF.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: fF.pack.manifest.name
          }), (0, QF.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [RF("shaderPackListing:sizeValue", {
              kilobytes: String((0, bF.U)(fF.sourceBytes))
            }), " \xb7", " ", RF("shaderPackListing:filesValue", {
              files: String(fF.pack.files.length)
            })]
          }), (0, QF.jsx)(wF, {
            picked: fF
          })]
        }), !MF && (0, QF.jsxs)(QF.Fragment, {
          children: [(0, QF.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, QF.jsx)("span", {
              children: RF("general:name")
            }), (0, QF.jsx)(HF.e, {
              className: "ShaderPackPublishInput",
              defaultValue: PF,
              maxLength: VF.I,
              onValueChange: WF
            }, XF), fF && xF && (0, QF.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: RF("shaderPackListing:nameTooShort", {
                min: String(VF.K)
              })
            })]
          }), (0, QF.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, QF.jsx)("span", {
              children: RF("general:description")
            }), (0, QF.jsx)(HF.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: KF,
              maxLength: VF.v,
              onValueChange: zF,
              useTextarea: !0
            }, XF)]
          })]
        }), SF && (0, QF.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: SF
        }), (0, QF.jsxs)(uF.i, {
          className: "ShaderPackPublishButton",
          disabled: !TF,
          loading: BF,
          onClick: () => {
            !async function() {
              var FF;
              if (!fF) return;
              const {
                name: LF,
                description: yF
              } = null !== MF && void 0 !== MF ? MF : {
                name: YF,
                description: KF.trim()
              }, EF = {
                packId: null !== (FF = null === MF || void 0 === MF ? void 0 : MF.packId) && void 0 !== FF ? FF : null,
                name: LF,
                description: yF,
                apiVersion: fF.pack.manifest.apiVersion,
                files: (0, ZF.x)(fF.pack.files),
                keepCircleShadows: !0 === fF.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(EF)).byteLength > 1024 * VF.V) lF(RF("shaderPackListing:publishTooBig", {
                kilobytes: String(VF.V)
              }));
              else {
                oF(!0), lF(null);
                try {
                  aF(await CF.b.publishShaderPack(qF, EF))
                } catch (UF) {
                  console.error("Failed to publish the shader pack", UF), lF((0, bF.B)(UF, RF, "shaderPackListing:publishFailed"))
                } finally {
                  oF(!1)
                }
              }
            }()
          },
          children: [(0, QF.jsx)(pF.b, {
            name: "upload"
          }), " ", RF(MF ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function wF(FF) {
      var LF;
      let {
        picked: yF
      } = FF;
      const {
        t: EF
      } = (0, JF.H)(), {
        validation: VF
      } = yF;
      if (null === VF) return (0, QF.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: EF("shaderPackListing:publishUnchecked")
      });
      if (!VF.ok) {
        const {
          forWarnings: FF,
          errors: LF,
          warnings: yF
        } = (0, eF.e)(VF);
        return (0, QF.jsxs)(QF.Fragment, {
          children: [(0, QF.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, QF.jsx)(pF.b, {
              name: "triangle-exclamation"
            }), " ", EF(FF ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, QF.jsx)(rF.c, {
            diagnostics: LF,
            more: VF.moreErrors,
            t: EF
          }), (0, QF.jsx)(rF.g, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: yF,
            t: EF
          })]
        })
      }
      return (0, QF.jsxs)(QF.Fragment, {
        children: [(0, QF.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, QF.jsx)(pF.b, {
            name: "circle-check"
          }), " ", EF("shaderPackListing:publishReady")]
        }), (0, QF.jsx)(rF.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: VF.offInStrict,
          t: EF
        }), (0, QF.jsx)(rF.g, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (LF = VF.warnings) && void 0 !== LF ? LF : [],
          t: EF
        })]
      })
    }
  },
  8013: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => EF.j,
      i: () => VF,
      m: () => EF.r
    });
    var EF = yF(8022);
    const VF = [!1, !0].flatMap((FF => ["terrain", "liquid", "model", "sky"].map((LF => ({
      strict: FF,
      program: LF
    })))))
  },
  10313: (FF, LF, yF) => {
    yF.d(LF, {
      c: () => ZF,
      shaderPackTextures: () => pF
    });
    var EF = yF(8022);
    let VF = null,
      UF = null;

    function ZF() {
      return UF ??= Promise.all([yF.e(100), yF.e(175)]).then((() => yF(43989))).then((FF => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: LF,
          textureNameToIndex: yF,
          textureAnimationData: UF
        } = FF;
        return VF ??= (0, EF.m)(yF, UF, LF), VF
      })), UF
    }

    function pF() {
      if (null === VF) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return VF
    }
  },
  10322: (FF, LF, yF) => {
    yF.d(LF, {
      e: () => NF,
      f: () => CF,
      h: () => rF
    });
    var EF = yF(5856),
      VF = yF(10326),
      UF = yF(10329),
      ZF = yF(10313),
      pF = yF(740);
    const uF = 100,
      HF = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function NF(FF) {
      var LF;
      const yF = null !== (LF = FF.warnings) && void 0 !== LF ? LF : [],
        EF = FF.errors.length > 0 && 0 === FF.moreErrors && FF.errors.every((FF => null !== FF.file && HF.some((LF => FF.message.includes(LF))) && yF.some((LF => LF.file === FF.file && LF.line === FF.line))));
      return EF ? {
        forWarnings: EF,
        errors: yF,
        warnings: []
      } : {
        forWarnings: EF,
        errors: FF.errors,
        warnings: yF
      }
    }

    function rF(FF, LF, yF) {
      let EF = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, pF.y)();
      return AF(FF, FF.mY(LF, (0, ZF.shaderPackTextures)()), yF, EF)
    }
    async function AF(FF, LF, yF, VF) {
      if (LF.errors.length > 0) return JF(FF, LF.errors, LF);
      const UF = await
      function(FF) {
        return (0, pF.d)(FF, "validate the shader pack")
      }(VF);
      if (!UF) return null;
      if (void 0 !== yF && (0, EF.s)(yF)) return JF(FF, [], LF);
      const ZF = await async function(FF) {
        try {
          return await FF.requestDevice()
        } catch (LF) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", LF), null
        }
      }(UF);
      if (!ZF) return null;
      let uF = !1;
      ZF.lost.then((() => {
        uF = !0
      }));
      try {
        const yF = await Promise.all(LF.validationModules.map((LF => async function(FF, LF, yF) {
          LF.pushErrorScope("validation");
          const EF = LF.createShaderModule({
              code: yF.code
            }),
            VF = LF.popErrorScope(),
            {
              messages: UF
            } = await EF.getCompilationInfo(),
            ZF = UF.filter((FF => "error" === FF.type)).map((LF => FF.mapValidationMessage(yF, LF))),
            pF = await VF;
          pF && 0 === ZF.length && ZF.push({
            file: null,
            line: 0,
            message: pF.message,
            variants: [yF.key]
          });
          return ZF
        }(FF, ZF, LF))));
        return uF ? null : JF(FF, FF.TY(yF.flat()), LF)
      } catch (HF) {
        return console.error("Couldn't validate the shader pack on WebGPU.", HF), null
      } finally {
        ZF.destroy()
      }
    }
    async function CF(FF, LF) {
      var yF, EF;
      let uF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => LF.mY((0, UF.storedShaderPackFiles)(FF), (0, ZF.shaderPackTextures)());
      if (!(0, UF.shaderPackNeedsCheck)(FF, LF) || (0, UF.isOtherApiVersion)(FF) || null !== (yF = FF.validation) && void 0 !== yF && yF.failedInGame) return FF;
      const HF = await AF(LF, uF(), (0, VF.shippedPresetOf)(FF), (0, pF.y)());
      if (!HF) return FF;
      const NF = !1 === (null === (EF = FF.validation) || void 0 === EF ? void 0 : EF.ok) && !FF.validation.fromRecheck,
        rF = {
          ...FF,
          validation: NF ? HF : {
            ...HF,
            fromRecheck: !0
          }
        };
      return await (0, UF.replaceShaderPack)(FF, rF, LF) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), rF
    }

    function JF(FF, LF, yF) {
      return {
        headerVersion: (0, UF.pageShaderPackValidationVersion)(FF),
        ok: 0 === LF.length,
        errors: LF.slice(0, uF),
        moreErrors: Math.max(0, LF.length - uF),
        offInStrict: yF.offInStrict,
        warnings: yF.warnings
      }
    }
  },
  8022: (FF, LF, yF) => {
    yF.d(LF, {
      B: () => AF,
      e: () => pF,
      f: () => ZF,
      j: () => EF,
      m: () => GF,
      o: () => rF,
      r: () => VF,
      u: () => UF,
      v: () => HF,
      x: () => NF
    });
    const EF = 5;

    function VF(FF) {
      return FF === EF
    }

    function UF(FF) {
      return [...FF.features]
    }
    const ZF = 262144,
      pF = 256,
      uF = 256;

    function HF(FF) {
      if ("object" !== typeof FF || null === FF || Array.isArray(FF)) return "The pack has no files.";
      const LF = [];
      for (const [yF, EF] of Object.entries(FF)) {
        if ("string" !== typeof EF) return `${yF} isn't text.`;
        LF.push({
          path: yF,
          source: EF
        })
      }
      return LF.sort(((FF, LF) => rF(FF.path, LF.path))),
        function(FF) {
          if (0 === FF.length) return "The pack has no .wgsl files.";
          if (FF.length > pF) return `The pack has more than ${pF} .wgsl files.`;
          const LF = new Set;
          for (const {
              path: yF
            }
            of FF) {
            const FF = CF(yF);
            if (null !== FF) return FF;
            if (LF.has(yF)) return `The pack has two files at ${yF}.`;
            LF.add(yF)
          }
          return AF(FF) > ZF ? `The pack's .wgsl files are over ${ZF/1024} KB in total.` : null
        }(LF) ?? LF
    }

    function NF(FF) {
      const LF = {};
      for (const yF of FF) LF[yF.path] = yF.source;
      return LF
    }

    function rF(FF, LF) {
      return FF < LF ? -1 : FF > LF ? 1 : 0
    }

    function AF(FF) {
      const LF = new TextEncoder;
      let yF = 0;
      for (const {
          source: EF
        }
        of FF) yF += LF.encode(EF).byteLength;
      return yF
    }

    function CF(FF) {
      if (!FF.toLowerCase().endsWith(".wgsl")) return `${FF} isn't a .wgsl file.`;
      if (FF.length > uF) return `A file path is over ${uF} characters.`;
      if (FF.includes("\\") || /[\u0000-\u001f]/.test(FF)) return `${FF} isn't a valid file path.`;
      return FF.split("/").some((FF => "" === FF || "." === FF || ".." === FF)) ? `${FF} isn't a valid file path.` : null
    }
    const JF = /^(.*)\[rot\[([1-4])$/;

    function GF(FF, LF) {
      let yF = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const EF = new Map;
      LF.forEach(((FF, LF) => {
        let {
          numAnimStates: yF,
          animStartIdx: VF
        } = FF;
        for (let UF = 1; UF < yF; UF++) EF.set(VF + UF - 1, LF)
      }));
      const VF = Object.entries(FF),
        UF = new Map;
      for (const [GF, eF] of VF) {
        const FF = JF.exec(GF);
        "1" === FF?.[2] && UF.set(FF[1], eF + 1)
      }
      const ZF = FF => {
          const LF = JF.exec(FF);
          return LF && UF.has(LF[1]) ? {
            root: LF[1],
            rotation: Number(LF[2]) - 1
          } : null
        },
        pF = new Set(VF.map((FF => {
          let [LF] = FF;
          return ZF(LF)?.root ?? LF
        }))),
        uF = (FF, yF) => {
          const EF = FF.replace(/_?0$/, "");
          return (LF[yF]?.numAnimStates ?? 0) > 1 && !pF.has(EF) ? EF : FF
        },
        HF = new Map;
      for (const [JF, GF] of VF) HF.set(GF, uF(ZF(JF)?.root ?? JF, GF));
      const NF = VF.reduce(((FF, LF) => {
          let [, yF] = LF;
          return Math.max(FF, yF + 1)
        }), 0),
        rF = Array.from({
          length: NF
        }, ((FF, LF) => ({
          id: LF + 1,
          rotation: 0
        }))),
        AF = new Map,
        CF = new Map;
      for (const [JF, GF] of VF) {
        const FF = ZF(JF),
          LF = EF.get(GF);
        if (void 0 !== LF) {
          const yF = HF.get(LF);
          CF.set(JF, {
            name: JF,
            texture: yF,
            kind: "frame"
          }), FF && !CF.has(FF.root) && CF.set(FF.root, {
            name: FF.root,
            texture: yF,
            kind: "frame"
          });
          continue
        }
        const yF = HF.get(GF),
          VF = FF?.root ?? JF;
        if (yF !== VF && CF.set(VF, {
            name: VF,
            texture: yF,
            kind: "frame"
          }), FF) {
          const LF = UF.get(FF.root);
          rF[GF] = {
            id: LF,
            rotation: FF.rotation
          }, AF.set(yF, LF), CF.set(JF, {
            name: JF,
            texture: yF,
            kind: "rotation"
          })
        } else AF.set(yF, GF + 1)
      }
      for (const JF of AF.keys()) CF.delete(JF);
      for (const [JF, GF] of yF) {
        const FF = AF.get(GF);
        void 0 === FF || AF.has(JF) || (AF.set(JF, FF), CF.delete(JF))
      }
      return {
        named: [...AF].sort(((FF, LF) => {
          let [yF] = FF, [EF] = LF;
          return yF < EF ? -1 : yF > EF ? 1 : 0
        })).map((FF => {
          let [LF, yF] = FF;
          return {
            name: LF,
            id: yF
          }
        })),
        aliases: [...CF.values()],
        layers: rF
      }
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);