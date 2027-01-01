export const id = 163;
export const ids = [163, 167, 208];
export const modules = {
  8958: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      d: () => GC
    });
    var IC = zC(81),
      wC = zC(1992),
      cC = zC(1598),
      gC = zC(119),
      yC = zC(6899),
      kC = zC(1449);

    function GC() {
      return !(0, gC.isMobile)()
    }

    function vC(CC) {
      let {
        disabled: FC,
        openFolderPicker: zC,
        onFiles: gC
      } = CC;
      const {
        t: vC
      } = (0, cC.D)(), pC = (0, IC.useRef)(null);
      return (0, kC.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, kC.jsx)("input", {
          ref: pC,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(CC) {
            const FC = Array.from(CC.target.files);
            CC.target.value = "", gC(FC)
          }
        }), GC() && (0, kC.jsx)(wC.h, {
          disabled: FC,
          onClick: zC,
          children: vC("general:chooseFolder")
        }), (0, kC.jsx)(wC.h, {
          disabled: FC,
          onClick: () => {
            (0, yC.f)(pC.current)
          },
          children: vC("general:chooseZip")
        })]
      })
    }
  },
  11322: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => yC,
      i: () => kC
    });
    var IC = zC(1918),
      wC = zC(8940),
      cC = zC(1449);
    const gC = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function yC(CC) {
      let {
        diagnostics: FC,
        more: zC = 0,
        t: IC
      } = CC;
      return (0, cC.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [FC.map(((CC, FC) => {
          const zC = (0, wC.e)(CC),
            gC = GC(CC.variants, IC);
          return (0, cC.jsxs)("li", {
            children: [zC && (0, cC.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: zC
            }), CC.message, gC && (0, cC.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: IC("shaderPack:onlyIn", {
                variants: gC
              })
            })]
          }, FC)
        })), zC > 0 && (0, cC.jsx)("li", {
          children: IC("shaderPack:moreErrors", {
            count: String(zC)
          })
        })]
      })
    }

    function kC(CC) {
      let {
        className: FC,
        label: zC,
        diagnostics: wC,
        t: gC
      } = CC;
      return 0 === wC.length ? null : (0, cC.jsxs)(cC.Fragment, {
        children: [(0, cC.jsxs)("div", {
          className: FC,
          children: [(0, cC.jsx)(IC.d, {
            name: "triangle-exclamation"
          }), " ", gC(zC)]
        }), (0, cC.jsx)(yC, {
          diagnostics: wC,
          t: gC
        })]
      })
    }

    function GC(CC, FC) {
      const zC = (0, wC.c)(null !== CC && void 0 !== CC ? CC : []);
      return 0 === zC.length ? null : zC.map((CC => CC.map((CC => FC(gC[CC]))).join(", "))).join("; ")
    }
  },
  11331: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => iC,
      f: () => tC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(8895),
      yC = zC(2009),
      kC = zC(1918),
      GC = zC(1598),
      vC = zC(11338),
      pC = zC(6969),
      nC = zC(8940),
      MC = zC(8958),
      NC = zC(1449);

    function iC(CC) {
      let {
        busy: FC,
        disabled: zC,
        onFiles: IC,
        footer: wC
      } = CC;
      const {
        t: vC
      } = (0, GC.D)(), {
        getRootProps: pC,
        getInputProps: nC,
        isDragActive: iC,
        open: tC
      } = (0, gC.e)({
        onDrop: IC,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: zC
      });
      return (0, NC.jsxs)("div", {
        ...pC({
          className: cC()("ShaderPackDropZone", {
            ActiveDrag: iC,
            Disabled: zC
          })
        }),
        children: [(0, NC.jsx)("input", {
          ...nC({
            webkitdirectory: "true"
          })
        }), (0, NC.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [FC && (0, NC.jsx)(yC.b, {}), !FC && (0, NC.jsxs)(NC.Fragment, {
            children: [(0, NC.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, NC.jsx)(kC.d, {
                name: "up-from-bracket"
              })
            }), (0, NC.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: vC((0, MC.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, NC.jsx)(MC.b, {
              disabled: zC,
              openFolderPicker: tC,
              onFiles: IC
            })]
          })]
        }), wC && (0, NC.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: CC => {
            CC.preventDefault()
          },
          children: wC
        })]
      })
    }

    function tC(CC) {
      const {
        t: FC
      } = (0, GC.D)(), [zC, wC] = (0, IC.useState)(!1), [cC, gC] = (0, IC.useState)(null), yC = (0, IC.useRef)(!1);
      return {
        loading: zC,
        error: cC,
        setError: gC,
        onFiles: async function(zC) {
          if (!yC.current) {
            yC.current = !0, wC(!0), gC(null);
            try {
              await CC(await (0, vC.d)(zC))
            } catch (IC) {
              IC instanceof pC.b ? gC((0, nC.g)(FC, IC.translationKey, IC.params)) : (console.error("Failed to load the shader pack", IC), gC(FC("shaderPack:unexpectedError")))
            } finally {
              yC.current = !1, wC(!1)
            }
          }
        }
      }
    }
  },
  8940: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      e: () => gC,
      g: () => cC
    });
    var IC = zC(8946);
    const wC = [CC => CC.strict ? "strict" : "nonStrict", CC => CC.program];

    function cC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const IC = {};
      for (const wC in zC) IC[wC] = `\0${wC}\0`;
      return CC(FC, IC).replace(/\0(\w+)\0/g, ((CC, FC) => zC[FC]))
    }

    function gC(CC) {
      return null === CC.file ? null : CC.line > 0 ? `${CC.file}:${CC.line}` : CC.file
    }

    function yC(CC) {
      const FC = new Map(CC.map((CC => [kC(CC).join("."), CC])));
      if (0 === FC.size) return [];
      const zC = vC([...FC.values()]);
      return 0 === zC[0].length ? [] : zC
    }

    function kC(CC) {
      return wC.map((FC => FC(CC)))
    }
    const GC = wC.map((CC => new Set(IC.h.map(CC)).size));

    function vC(CC) {
      const FC = wC.map((FC => new Set(CC.map(FC)))),
        zC = FC.reduce(((CC, FC) => CC * FC.size), 1),
        IC = FC.every(((CC, FC) => 1 === CC.size || CC.size === GC[FC]));
      if (zC === CC.length && IC) return [wC.filter(((CC, zC) => 1 === FC[zC].size)).map((FC => FC(CC[0])))];
      let cC = null;
      for (let gC = 0; gC < wC.length; gC++) {
        if (1 === FC[gC].size) continue;
        const zC = pC(CC, wC[gC]).flatMap(vC);
        (null === cC || zC.length < cC.length) && (cC = zC)
      }
      return cC
    }

    function pC(CC, FC) {
      const zC = new Map;
      for (const wC of CC) {
        var IC;
        const CC = FC(wC);
        zC.set(CC, [...null !== (IC = zC.get(CC)) && void 0 !== IC ? IC : [], wC])
      }
      return [...zC.values()]
    }
  },
  11403: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => nC
    });
    var IC = zC(81),
      wC = zC(11280),
      cC = zC(1598),
      gC = zC(11277),
      yC = zC(1449);
    const kC = "\ue000",
      GC = "\ue001",
      vC = new RegExp(`([${kC}${GC}])`);

    function pC(CC) {
      let {
        href: FC,
        text: zC
      } = CC;
      return (0, yC.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: FC,
        target: "_blank",
        rel: "noopener noreferrer",
        children: zC
      })
    }

    function nC(CC) {
      let {
        className: FC
      } = CC;
      const {
        t: zC
      } = (0, cC.D)(), nC = zC("shaderPackListing:bloxdhubHelp", {
        site: kC,
        docs: GC
      }).split(vC);
      return (0, yC.jsx)("p", {
        className: FC,
        children: nC.map(((CC, FC) => CC === kC ? (0, yC.jsx)(pC, {
          href: wC.h,
          text: wC.d
        }, FC) : CC === GC ? (0, yC.jsx)(pC, {
          href: gC.c,
          text: zC("shaderPackListing:docsLinkText")
        }, FC) : (0, yC.jsx)(IC.Fragment, {
          children: CC
        }, FC)))
      })
    }
  },
  11314: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      ShaderPackPublishForm: () => SC
    });
    var IC = zC(81),
      wC = zC(11280),
      cC = zC(788),
      gC = zC(8952),
      yC = zC(1918),
      kC = zC(1992),
      GC = zC(2346),
      vC = zC(1473),
      pC = zC(11322),
      nC = zC(11331),
      MC = zC(2052),
      NC = zC(1598),
      iC = zC(11343),
      tC = zC(11376),
      JC = zC(11277),
      fC = zC(11403),
      UC = zC(1449);

    function SC(CC) {
      var FC, zC, pC;
      let {
        existing: SC,
        onPublished: WC
      } = CC;
      const {
        t: VC
      } = (0, NC.D)(), {
        userContext: aC,
        isUserContextUpdating: HC
      } = (0, vC.d)(), [RC, OC] = (0, IC.useState)(null), [bC, xC] = (0, IC.useState)(0), [ZC, EC] = (0, IC.useState)(null !== (FC = null === SC || void 0 === SC ? void 0 : SC.name) && void 0 !== FC ? FC : ""), QC = (0, IC.useRef)(ZC), DC = (0, IC.useRef)(""), uC = CC => {
        QC.current = CC, EC(CC)
      }, [qC, dC] = (0, IC.useState)(null !== (zC = null === SC || void 0 === SC ? void 0 : SC.description) && void 0 !== zC ? zC : ""), hC = (0, IC.useRef)(qC), TC = (0, IC.useRef)(""), BC = CC => {
        hC.current = CC, dC(CC)
      }, [XC, mC] = (0, IC.useState)(!1), {
        loading: LC,
        error: lC,
        setError: eC,
        onFiles: sC
      } = (0, nC.f)((async CC => {
        const FC = await (0, iC.loadPageShaderPackCompiler)();
        if (!FC) return void eC(VC("shaderPack:compilerUnavailable"));
        const zC = await (0, tC.h)(FC, CC.files);
        if (OC({
            pack: CC,
            validation: zC,
            sourceBytes: (0, gC.y)(CC.files)
          }), !SC) {
          var IC;
          if ("" !== QC.current.trim() && QC.current !== DC.current || (DC.current = (0, wC.T)(CC.manifest.name.trim(), wC.C), uC(DC.current)), "" === hC.current.trim() || hC.current === TC.current) TC.current = (0, wC.T)((null !== (IC = CC.manifest.description) && void 0 !== IC ? IC : "").trim(), wC.w), BC(TC.current);
          xC((CC => CC + 1))
        }
      })), jC = !HC && !aC.isLoggedIn() && !cC.b.offlineMode, KC = ZC.trim(), YC = KC.length < wC.F, rC = null !== RC && !1 !== (null === (pC = RC.validation) || void 0 === pC ? void 0 : pC.ok) && !LC && !YC && !jC && !HC;
      async function AC() {
        var CC;
        if (!RC) return;
        const {
          name: FC,
          description: zC
        } = null !== SC && void 0 !== SC ? SC : {
          name: KC,
          description: qC.trim()
        }, IC = {
          packId: null !== (CC = null === SC || void 0 === SC ? void 0 : SC.packId) && void 0 !== CC ? CC : null,
          name: FC,
          description: zC,
          apiVersion: RC.pack.manifest.apiVersion,
          files: (0, gC.w)(RC.pack.files),
          keepCircleShadows: !0 === RC.pack.manifest.keepCircleShadows
        };
        if ((new TextEncoder).encode(JSON.stringify(IC)).byteLength > 1024 * wC.S) eC(VC("shaderPackListing:publishTooBig", {
          kilobytes: String(wC.S)
        }));
        else {
          mC(!0), eC(null);
          try {
            WC(await MC.d.publishShaderPack(aC, IC))
          } catch (cC) {
            console.error("Failed to publish the shader pack", cC), eC((0, JC.p)(cC, VC, "shaderPackListing:publishFailed"))
          } finally {
            mC(!1)
          }
        }
      }
      return (0, UC.jsxs)("div", {
        className: "ShaderPackPublishForm",
        children: [(0, UC.jsx)("p", {
          className: "ShaderPackPublishIntro",
          children: SC ? VC("shaderPackListing:uploadIntro", {
            minutes: String(wC.M / 6e4)
          }) : VC("shaderPackListing:publishIntro")
        }), (0, UC.jsx)(fC.b, {
          className: "ShaderPackPublishIntro"
        }), jC && (0, UC.jsx)("div", {
          className: "ShaderPackPublishNote Warning",
          children: VC("shaderPackListing:publishNeedsLogin")
        }), (0, UC.jsx)(nC.b, {
          busy: LC,
          disabled: LC || XC,
          onFiles: CC => {
            OC(null), sC(CC)
          }
        }), RC && (0, UC.jsxs)("div", {
          className: "ShaderPackPublishSummary",
          children: [(0, UC.jsx)("div", {
            className: "ShaderPackPublishPackName",
            children: RC.pack.manifest.name
          }), (0, UC.jsxs)("div", {
            className: "ShaderPackPublishPackSize",
            children: [VC("shaderPackListing:sizeValue", {
              kilobytes: String((0, JC.C)(RC.sourceBytes))
            }), " \xb7", " ", VC("shaderPackListing:filesValue", {
              files: String(RC.pack.files.length)
            })]
          }), (0, UC.jsx)(PC, {
            picked: RC
          })]
        }), !SC && (0, UC.jsxs)(UC.Fragment, {
          children: [(0, UC.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, UC.jsx)("span", {
              children: VC("general:name")
            }), (0, UC.jsx)(GC.e, {
              className: "ShaderPackPublishInput",
              defaultValue: ZC,
              maxLength: wC.C,
              onValueChange: uC
            }, bC), RC && YC && (0, UC.jsx)("span", {
              className: "ShaderPackPublishHint",
              children: VC("shaderPackListing:nameTooShort", {
                min: String(wC.F)
              })
            })]
          }), (0, UC.jsxs)("label", {
            className: "ShaderPackPublishField",
            children: [(0, UC.jsx)("span", {
              children: VC("general:description")
            }), (0, UC.jsx)(GC.e, {
              className: "ShaderPackPublishInput ShaderPackPublishDescription",
              defaultValue: qC,
              maxLength: wC.w,
              onValueChange: BC,
              useTextarea: !0
            }, bC)]
          })]
        }), lC && (0, UC.jsx)("div", {
          className: "ShaderPackPublishNote Error",
          children: lC
        }), (0, UC.jsxs)(kC.q, {
          className: "ShaderPackPublishButton",
          disabled: !rC,
          loading: XC,
          onClick: () => {
            AC()
          },
          children: [(0, UC.jsx)(yC.d, {
            name: "upload"
          }), " ", VC(SC ? "shaderPackListing:uploadButton" : "shaderPackListing:publishButton")]
        })]
      })
    }

    function PC(CC) {
      var FC;
      let {
        picked: zC
      } = CC;
      const {
        t: IC
      } = (0, NC.D)(), {
        validation: wC
      } = zC;
      if (null === wC) return (0, UC.jsx)("div", {
        className: "ShaderPackPublishNote",
        children: IC("shaderPackListing:publishUnchecked")
      });
      if (!wC.ok) {
        const {
          forWarnings: CC,
          errors: FC,
          warnings: zC
        } = (0, tC.c)(wC);
        return (0, UC.jsxs)(UC.Fragment, {
          children: [(0, UC.jsxs)("div", {
            className: "ShaderPackPublishNote Error",
            children: [(0, UC.jsx)(yC.d, {
              name: "triangle-exclamation"
            }), " ", IC(CC ? "shaderPack:notThisBrowser" : "shaderPackListing:publishHasErrors")]
          }), (0, UC.jsx)(pC.e, {
            diagnostics: FC,
            more: wC.moreErrors,
            t: IC
          }), (0, UC.jsx)(pC.i, {
            className: "ShaderPackPublishNote Warning",
            label: "shaderPack:notEveryBrowser",
            diagnostics: zC,
            t: IC
          })]
        })
      }
      return (0, UC.jsxs)(UC.Fragment, {
        children: [(0, UC.jsxs)("div", {
          className: "ShaderPackPublishNote Ready",
          children: [(0, UC.jsx)(yC.d, {
            name: "circle-check"
          }), " ", IC("shaderPackListing:publishReady")]
        }), (0, UC.jsx)(pC.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:offInStrict",
          diagnostics: wC.offInStrict,
          t: IC
        }), (0, UC.jsx)(pC.i, {
          className: "ShaderPackPublishNote Warning",
          label: "shaderPack:notEveryBrowser",
          diagnostics: null !== (FC = wC.warnings) && void 0 !== FC ? FC : [],
          t: IC
        })]
      })
    }
  },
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