export const id = 157;
export const ids = [157];
export const modules = {
  8091: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => CE,
      h: () => qE
    });
    var uE = XE(86),
      OE = XE(1991),
      pE = XE(1530),
      lE = XE(129),
      UE = XE(6125),
      DE = XE(1412);

    function qE() {
      return !(0, lE.isMobile)()
    }

    function CE(EE) {
      let {
        disabled: mE,
        openFolderPicker: XE,
        onFiles: lE
      } = EE;
      const {
        t: CE
      } = (0, pE.F)(), IE = (0, uE.useRef)(null);
      return (0, DE.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, DE.jsx)("input", {
          ref: IE,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(EE) {
            const mE = Array.from(EE.target.files);
            EE.target.value = "", lE(mE)
          }
        }), qE() && (0, DE.jsx)(OE.f, {
          disabled: mE,
          onClick: XE,
          children: CE("general:chooseFolder")
        }), (0, DE.jsx)(OE.f, {
          disabled: mE,
          onClick: () => {
            (0, UE.h)(IE.current)
          },
          children: CE("general:chooseZip")
        })]
      })
    }
  },
  10079: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE,
      f: () => DE
    });
    var uE = XE(1897),
      OE = XE(8089),
      pE = XE(1412);
    const lE = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function UE(EE) {
      let {
        diagnostics: mE,
        more: XE = 0,
        t: uE
      } = EE;
      return (0, pE.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [mE.map(((EE, mE) => {
          const XE = (0, OE.f)(EE),
            UE = function(EE, mE) {
              const XE = (0, OE.d)(null !== EE && void 0 !== EE ? EE : []);
              if (0 === XE.length) return null;
              return XE.map((EE => EE.map((EE => mE(lE[EE]))).join(", "))).join("; ")
            }(EE.variants, uE);
          return (0, pE.jsxs)("li", {
            children: [XE && (0, pE.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: XE
            }), EE.message, UE && (0, pE.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: uE("shaderPack:onlyIn", {
                variants: UE
              })
            })]
          }, mE)
        })), XE > 0 && (0, pE.jsx)("li", {
          children: uE("shaderPack:moreErrors", {
            count: String(XE)
          })
        })]
      })
    }

    function DE(EE) {
      let {
        className: mE,
        label: XE,
        diagnostics: OE,
        t: lE
      } = EE;
      return 0 === OE.length ? null : (0, pE.jsxs)(pE.Fragment, {
        children: [(0, pE.jsxs)("div", {
          className: mE,
          children: [(0, pE.jsx)(uE.d, {
            name: "triangle-exclamation"
          }), " ", lE(XE)]
        }), (0, pE.jsx)(UE, {
          diagnostics: OE,
          t: lE
        })]
      })
    }
  },
  10083: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => eE,
      h: () => AE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(8038),
      UE = XE(2001),
      DE = XE(1897),
      qE = XE(1530),
      CE = XE(10089),
      IE = XE(6197),
      cE = XE(8089),
      LE = XE(8091),
      ME = XE(1412);

    function eE(EE) {
      let {
        busy: mE,
        disabled: XE,
        onFiles: uE,
        footer: OE
      } = EE;
      const {
        t: CE
      } = (0, qE.F)(), {
        getRootProps: IE,
        getInputProps: cE,
        isDragActive: eE,
        open: AE
      } = (0, lE.d)({
        onDrop: uE,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: XE
      });
      return (0, ME.jsxs)("div", {
        ...IE({
          className: pE()("ShaderPackDropZone", {
            ActiveDrag: eE,
            Disabled: XE
          })
        }),
        children: [(0, ME.jsx)("input", {
          ...cE({
            webkitdirectory: "true"
          })
        }), (0, ME.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [mE && (0, ME.jsx)(UE.b, {}), !mE && (0, ME.jsxs)(ME.Fragment, {
            children: [(0, ME.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, ME.jsx)(DE.d, {
                name: "up-from-bracket"
              })
            }), (0, ME.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: CE((0, LE.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, ME.jsx)(LE.d, {
              disabled: XE,
              openFolderPicker: AE,
              onFiles: uE
            })]
          })]
        }), OE && (0, ME.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: EE => {
            EE.preventDefault()
          },
          children: OE
        })]
      })
    }

    function AE(EE) {
      const {
        t: mE
      } = (0, qE.F)(), [XE, OE] = (0, uE.useState)(!1), [pE, lE] = (0, uE.useState)(null), UE = (0, uE.useRef)(!1);
      return {
        loading: XE,
        error: pE,
        setError: lE,
        onFiles: async function(XE) {
          if (!UE.current) {
            UE.current = !0, OE(!0), lE(null);
            try {
              await EE(await (0, CE.b)(XE))
            } catch (uE) {
              uE instanceof IE.e ? lE((0, cE.h)(mE, uE.translationKey, uE.params)) : (console.error("Failed to load the shader pack", uE), lE(mE("shaderPack:unexpectedError")))
            } finally {
              UE.current = !1, OE(!1)
            }
          }
        }
      }
    }
  },
  8089: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      f: () => lE,
      h: () => pE
    });
    var uE = XE(5766);
    const OE = [EE => EE.strict ? "strict" : "nonStrict", EE => EE.program];

    function pE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const uE = {};
      for (const OE in XE) uE[OE] = `\0${OE}\0`;
      return EE(mE, uE).replace(/\0(\w+)\0/g, ((EE, mE) => XE[mE]))
    }

    function lE(EE) {
      return null === EE.file ? null : EE.line > 0 ? `${EE.file}:${EE.line}` : EE.file
    }

    function UE(EE) {
      const mE = new Map(EE.map((EE => [DE(EE).join("."), EE])));
      if (0 === mE.size) return [];
      const XE = CE([...mE.values()]);
      return 0 === XE[0].length ? [] : XE
    }

    function DE(EE) {
      return OE.map((mE => mE(EE)))
    }
    const qE = OE.map((EE => new Set(uE.e.map(EE)).size));

    function CE(EE) {
      const mE = OE.map((mE => new Set(EE.map(mE)))),
        XE = mE.reduce(((EE, mE) => EE * mE.size), 1),
        uE = mE.every(((EE, mE) => 1 === EE.size || EE.size === qE[mE]));
      if (XE === EE.length && uE) return [OE.filter(((EE, XE) => 1 === mE[XE].size)).map((mE => mE(EE[0])))];
      let pE = null;
      for (let lE = 0; lE < OE.length; lE++) {
        if (1 === mE[lE].size) continue;
        const XE = IE(EE, OE[lE]).flatMap(CE);
        (null === pE || XE.length < pE.length) && (pE = XE)
      }
      return pE
    }

    function IE(EE, mE) {
      const XE = new Map;
      for (const OE of EE) {
        var uE;
        const EE = mE(OE);
        XE.set(EE, [...null !== (uE = XE.get(EE)) && void 0 !== uE ? uE : [], OE])
      }
      return [...XE.values()]
    }
  },
  10135: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => cE
    });
    var uE = XE(86),
      OE = XE(7934),
      pE = XE(1530),
      lE = XE(7930),
      UE = XE(1412);
    const DE = "\ue000",
      qE = "\ue001",
      CE = new RegExp(`([${DE}${qE}])`);

    function IE(EE) {
      let {
        href: mE,
        text: XE
      } = EE;
      return (0, UE.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: mE,
        target: "_blank",
        rel: "noopener noreferrer",
        children: XE
      })
    }

    function cE(EE) {
      let {
        className: mE
      } = EE;
      const {
        t: XE
      } = (0, pE.F)(), cE = XE("shaderPackListing:bloxdhubHelp", {
        site: DE,
        docs: qE
      }).split(CE);
      return (0, UE.jsx)("p", {
        className: mE,
        children: cE.map(((EE, mE) => EE === DE ? (0, UE.jsx)(IE, {
          href: OE.f,
          text: OE.c
        }, mE) : EE === qE ? (0, UE.jsx)(IE, {
          href: lE.e,
          text: XE("shaderPackListing:docsLinkText")
        }, mE) : (0, UE.jsx)(uE.Fragment, {
          children: EE
        }, mE)))
      })
    }
  },
  10077: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      ShaderPackPublishForm: () => TE
    });
    var uE = XE(86),
      OE = XE(7934),
      pE = XE(426),
      lE = XE(5769),
      UE = XE(1897),
      DE = XE(1991),
      qE = XE(2306),
      CE = XE(1441),
      IE = XE(10079),
      cE = XE(10083),
      LE = XE(2032),
      ME = XE(1530),
      eE = XE(10098),
      AE = XE(10115),
      PE = XE(7930),
      oE = XE(10135),
      JE = XE(1412);

    function TE(EE) {
      var mE, XE, IE;
      let {
        existing: TE,
        onPublished: bE
      } = EE;
      const {
        t: HE
      } = (0, ME.F)(), {
        userContext: hE,
        isUserContextUpdating: jE
      } = (0, CE.d)(), [zE, QE] = (0, uE.useState)(null), [SE, iE] = (0, uE.useState)(0), [sE, RE] = (0, uE.useState)(null !== (mE = null === TE || void 0 === TE ? void 0 : TE.name) && void 0 !== mE ? mE : ""), BE = (0, uE.useRef)(sE), fE = (0, uE.useRef)(""), KE = EE => {
        BE.current = EE, RE(EE)
      }, [gE, WE] = (0, uE.useState)(null !== (XE = null === TE || void 0 === TE ? void 0 : TE.description) && void 0 !== XE ? XE : ""), xE = (0, uE.useRef)(gE), NE = (0, uE.useRef)(""), FE = EE => {
        xE.current = EE, WE(EE)
      }, [wE, GE] = (0, uE.useState)(!1), {
        loading: vE,
        error: nE,
        setError: VE,
        onFiles: YE
      } = (0, cE.h)((async EE => {
        const mE = await (0, eE.loadPageShaderPackCompiler)();
        if (!mE) return void VE(HE("shaderPack:compilerUnavailable"));
        const XE = await (0, AE.m)(mE, EE.files);
        if (QE({
            pack: EE,
            validation: XE,
            sourceBytes: (0, lE.x)(EE.files)
          }), !TE) {
          var uE;
          if ("" !== BE.current.trim() && BE.current !== fE.current || (fE.current = (0, OE.R)(EE.manifest.name.trim(), OE.z), KE(fE.current)), "" === xE.current.trim() || xE.current === NE.current) NE.current = (0, OE.R)((null !== (uE = EE.manifest.description) && void 0 !== uE ? uE : "").trim(), OE.n), FE(NE.current);
          iE((EE => EE + 1))
        }
      })), kE = !jE && !hE.isLoggedIn() && !pE.b.offlineMode, rE = sE.trim(), ZE = rE.length < OE.B, dE = null !== zE && !1 !== (null === (IE = zE.validation) || void 0 === IE ? void 0 : IE.ok) && !vE && !ZE && !kE && !jE;
      return (0, JE.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, JE.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: TE ? HE("shaderPackListing:uploadIntro", {
            minutes: String(OE.H / 6e4)
          }) : HE("shaderPackListing:publishIntro")
        }), (0, JE.jsx)(oE.e, {
          className: "ShaderPackPublishIntro"
        }), kE && (0, JE.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: HE("shaderPackListing:publishNeedsLogin")
        }), (0, JE.jsx)(cE.d, {
          busy: vE,
          disabled: vE || wE,
          onFiles: EE => {
            QE(null), YE(EE)
          }
        }), zE && (0, JE.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, JE.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: zE.pack.manifest.name
          }), (0, JE.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [HE("shaderPackListing:sizeValue", {
              kilobytes: String((0, PE.V)(zE.sourceBytes))
            }), " \xb7", " ", HE("shaderPackListing:filesValue", {
              files: String(zE.pack.files.length)
            })]
          }), (0, JE.jsx)(yE, {
            picked: zE
          })]
        }), !TE && (0, JE.jsxs)(JE.Fragment, {
          children: [(0, JE.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, JE.jsx)("span", {
              children: HE("general:name")
            }), (0, JE.jsx)(qE.e, {
              className: "ShaderPackPublishInput",
              defaultValue: sE,
              maxLength: OE.z,
              onValueChange: KE
            }, SE), zE && ZE && (0, JE.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: HE("shaderPackListing:nameTooShort", {
                min: String(OE.B)
              })
            })]
          }), (0, JE.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, JE.jsx)("span", {
              children: HE("general:description")
            }), (0, JE.jsx)(qE.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: gE,
              maxLength: OE.n,
              onValueChange: FE,
              useTextarea: !0
            }, SE)]
          })]
        }), nE && (0, JE.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: nE
        }), (0, JE.jsxs)(DE.o, {
          className: "ShaderPackPublishButton",
          disabled: !dE,
          loading: wE,
          onClick: () => {
            !async function() {
              var EE;
              if (!zE) return;
              const {
                name: mE,
                description: XE
              } = null !== TE && void 0 !== TE ? TE : {
                name: rE,
                description: gE.trim()
              }, uE = {
                packId: null !== (EE = null === TE || void 0 === TE ? void 0 : TE.packId) && void 0 !== EE ? EE : null,
                name: mE,
                description: XE,
                apiVersion: zE.pack.manifest.apiVersion,
                files: (0, lE.w)(zE.pack.files),
                keepCircleShadows: !0 === zE.pack.manifest.keepCircleShadows
              };
              if ((new TextEncoder).encode(JSON.stringify(uE)).byteLength > 1024 * OE.Q) VE(HE("shaderPackListing:publishTooBig", {
                kilobytes: String(OE.Q)
              }));
              else {
                GE(!0), VE(null);
                try {
                  bE(await LE.b.publishShaderPack(hE, uE))
                } catch (pE) {
                  console.error("Failed to publish the shader pack", pE), VE((0, PE.B)(pE, HE, "shaderPackListing:publishFailed"))
                } finally {
                  GE(!1)
                }
              }
            }()
          },
          children: [(0, JE.jsx)(UE.d, {
            name: "upload"
          }), " ", HE(TE ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function yE(EE) {
      var mE;
      let {
        picked: XE
      } = EE;
      const {
        t: uE
      } = (0, ME.F)(), {
        validation: OE
      } = XE;
      if (null === OE) return (0, JE.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: uE("shaderPackListing:publishUnchecked")
      });
      if (!OE.ok) {
        const {
          forWarnings: EE,
          errors: mE,
          warnings: XE
        } = (0, AE.e)(OE);
        return (0, JE.jsxs)(JE.Fragment, {
          children: [(0, JE.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, JE.jsx)(UE.d, {
              name: "triangle-exclamation"
            }), " ", uE(EE ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, JE.jsx)(IE.c, {
            diagnostics: mE,
            more: OE.moreErrors,
            t: uE
          }), (0, JE.jsx)(IE.f, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: XE,
            t: uE
          })]
        })
      }
      return (0, JE.jsxs)(JE.Fragment, {
        children: [(0, JE.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, JE.jsx)(UE.d, {
            name: "circle-check"
          }), " ", uE("shaderPackListing:publishReady")]
        }), (0, JE.jsx)(IE.f, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: OE.offInStrict,
          t: uE
        }), (0, JE.jsx)(IE.f, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (mE = OE.warnings) && void 0 !== mE ? mE : [],
          t: uE
        })]
      })
    }
  },
  10115: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => CE,
      i: () => LE,
      m: () => IE
    });
    var uE = XE(5741),
      OE = XE(10120),
      pE = XE(10127),
      lE = XE(5810),
      UE = XE(803);
    const DE = 100,
      qE = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function CE(EE) {
      var mE;
      const XE = null !== (mE = EE.warnings) && void 0 !== mE ? mE : [],
        uE = EE.errors.length > 0 && 0 === EE.moreErrors && EE.errors.every((EE => null !== EE.file && qE.some((mE => EE.message.includes(mE))) && XE.some((mE => mE.file === EE.file && mE.line === EE.line))));
      return uE ? {
        forWarnings: uE,
        errors: XE,
        warnings: []
      } : {
        forWarnings: uE,
        errors: EE.errors,
        warnings: XE
      }
    }

    function IE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, UE.w)();
      return cE(EE, EE.WG(mE, (0, lE.shaderPackTextures)()), XE, uE)
    }
    async function cE(EE, mE, XE, OE) {
      if (mE.errors.length > 0) return ME(EE, mE.errors, mE);
      const pE = await
      function(EE) {
        return (0, UE.e)(EE, "validate the shader pack")
      }(OE);
      if (!pE) return null;
      if (void 0 !== XE && (0, uE.t)(XE)) return ME(EE, [], mE);
      const lE = await async function(EE) {
        try {
          return await EE.requestDevice()
        } catch (mE) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", mE), null
        }
      }(pE);
      if (!lE) return null;
      let DE = !1;
      lE.lost.then((() => {
        DE = !0
      }));
      try {
        const XE = await Promise.all(mE.validationModules.map((mE => async function(EE, mE, XE) {
          mE.pushErrorScope("validation");
          const uE = mE.createShaderModule({
              code: XE.code
            }),
            OE = mE.popErrorScope(),
            {
              messages: pE
            } = await uE.getCompilationInfo(),
            lE = pE.filter((EE => "error" === EE.type)).map((mE => EE.mapValidationMessage(XE, mE))),
            UE = await OE;
          UE && 0 === lE.length && lE.push({
            file: null,
            line: 0,
            message: UE.message,
            variants: [XE.key]
          });
          return lE
        }(EE, lE, mE))));
        return DE ? null : ME(EE, EE.xG(XE.flat()), mE)
      } catch (qE) {
        return console.error("Couldn't validate the shader pack on WebGPU.", qE), null
      } finally {
        lE.destroy()
      }
    }
    async function LE(EE, mE) {
      var XE, uE;
      let DE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mE.WG((0, pE.storedShaderPackFiles)(EE), (0, lE.shaderPackTextures)());
      if (!(0, pE.shaderPackNeedsCheck)(EE, mE) || (0, pE.isOtherApiVersion)(EE) || null !== (XE = EE.validation) && void 0 !== XE && XE.failedInGame) return EE;
      const qE = await cE(mE, DE(), (0, OE.shippedPresetOf)(EE), (0, UE.w)());
      if (!qE) return EE;
      const CE = !1 === (null === (uE = EE.validation) || void 0 === uE ? void 0 : uE.ok) && !EE.validation.fromRecheck,
        IE = {
          ...EE,
          validation: CE ? qE : {
            ...qE,
            fromRecheck: !0
          }
        };
      return await (0, pE.replaceShaderPack)(EE, IE, mE) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), IE
    }

    function ME(EE, mE, XE) {
      return {
        headerVersion: (0, pE.pageShaderPackValidationVersion)(EE),
        ok: 0 === mE.length,
        errors: mE.slice(0, DE),
        moreErrors: Math.max(0, mE.length - DE),
        offInStrict: XE.offInStrict,
        warnings: XE.warnings
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);