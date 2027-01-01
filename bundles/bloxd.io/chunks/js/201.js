export const id = 201;
export const ids = [201, 208];
export const modules = {
  45328: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      ShaderPackCategory: () => tF
    });
    var IC = zC(81),
      wC = zC(1992),
      cC = zC(29),
      gC = zC(1598),
      yC = zC(119),
      kC = zC(11343),
      GC = zC(1080),
      vC = zC(6608),
      pC = zC(11392),
      nC = zC(11376),
      MC = zC(11401),
      NC = zC(11384),
      iC = zC(6584),
      tC = zC(6619),
      JC = zC(8124),
      fC = zC(11403),
      UC = zC(11421),
      SC = zC(5950),
      PC = zC(8940),
      WC = zC(6603),
      VC = zC(6623);
    const aC = ["none", ...NC.SHADER_PACK_PRESETS, "custom"];

    function HC(CC) {
      return null === CC ? "none" : (0, NC.isShaderPackPreset)(CC.preset) ? CC.preset : "custom"
    }

    function RC(CC, FC) {
      return null === CC && FC ? "low" : HC(CC)
    }

    function OC(CC) {
      let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
      return !1 !== CC || VC.f ? FC ? "readyAfterReload" : "ready" : "offNoWebGpu"
    }

    function bC(CC, FC, zC) {
      return "low" === CC && VC.f && (zC || null !== FC && (0, VC.k)(FC))
    }

    function xC(CC, FC, zC, IC, wC) {
      const cC = (0, pC.storedPackOutcome)(CC, wC);
      return "none" === cC.kind ? "noCompiler" === cC.reason ? FC ? "checking" : "noCompiler" : "presetOff" === cC.reason ? (0, pC.shaderPackNeedsCheck)(CC, wC) ? ZC(FC, zC) : "failedRecheck" : "otherApiVersion" === cC.reason ? "wrongApiVersion" : "failed" : (0, WC.u)() ? "harnessBuild" : "blocked" === cC.kind ? (0, pC.shaderPackNeedsCheck)(CC, wC) ? ZC(FC, zC) : "failedRecheck" : !1 !== zC || VC.f && (0, VC.k)(CC) ? IC ? "readyAfterReload" : "ready" : "offNoWebGpu"
    }

    function ZC(CC, FC) {
      return CC ? "checking" : !1 === FC ? "noWebGpu" : "unchecked"
    }

    function EC(CC, FC, zC, IC) {
      return zC || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || QC(CC, IC) || QC(FC, IC)
    }

    function QC(CC, FC) {
      const zC = (0, pC.storedPackOutcome)(CC, FC);
      return "none" !== zC.kind || "noCompiler" === zC.reason || "presetOff" === zC.reason && null !== CC && null !== FC && (0, pC.shaderPackNeedsCheck)(CC, FC)
    }
    var DC = zC(1449);
    const uC = {
      none: {
        title: "shaderPack:choiceNone",
        subtitle: "shaderPack:noneSubtitle"
      },
      low: {
        title: "shaderPack:choiceLow",
        subtitle: "shaderPack:lowSubtitle"
      },
      high: {
        title: "shaderPack:choiceHigh",
        subtitle: "shaderPack:highSubtitle"
      },
      ultra: {
        title: "shaderPack:choiceUltra",
        subtitle: "shaderPack:ultraSubtitle"
      },
      custom: {
        title: "shaderPack:choiceCustom",
        subtitle: "shaderPack:customSubtitle"
      }
    };

    function qC(CC) {
      let {
        value: FC,
        onChange: zC,
        busy: IC,
        presetsDisabled: wC,
        lowOffered: cC = !1,
        onlyNone: gC,
        ownPackName: yC,
        t: kC
      } = CC;
      const GC = aC.map((CC => {
        const FC = uC[CC];
        return {
          value: CC,
          label: (0, DC.jsxs)(DC.Fragment, {
            children: [(0, DC.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: kC(FC.title)
            }), (0, DC.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === CC && null !== yC ? (0, PC.g)(kC, "shaderPack:customSubtitlePack", {
                name: yC
              }) : kC(FC.subtitle)
            })]
          }),
          disabled: IC || gC && "none" !== CC || (0, NC.isShaderPackPreset)(CC) && wC && !("low" === CC && cC)
        }
      }));
      return (0, DC.jsx)(SC.d, {
        className: "ShaderPackChoices",
        options: GC,
        value: FC,
        onChange: zC,
        ariaLabel: kC("settingsMenu:shaderPack")
      })
    }
    var dC = zC(11331),
      hC = zC(2081),
      TC = zC(2068),
      BC = zC(2744),
      XC = zC(2229),
      mC = zC(1426),
      LC = zC(1435),
      lC = zC(125),
      eC = zC(11166);

    function sC() {
      const {
        gameState: CC
      } = (0, cC.q)(["gameState"]);
      return "landingPage" === CC || "studio" === CC ? "inPlace" : yC.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function jC() {
      const {
        pathname: CC,
        search: FC
      } = (0, hC.t)();
      return function() {
        let {
          returnPath: zC = `${CC}${FC}`,
          leavesGame: IC = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, JC.d)(zC, !IC && (0, LC.l)(mC.f.stack())), (0, XC.i)()
      }
    }
    async function KC() {
      const CC = "shaderPackListing:leaveGameToBrowse";
      return BC.gameBridge.latest("connectedGame").replay ? (0, eC.b)(CC) : (0, eC.f)(CC)
    }

    function YC(CC) {
      const FC = jC(),
        zC = (0, TC.useNavigatePreserveSearch)(),
        wC = (0, IC.useRef)(!1);
      return IC => {
        if ("newTab" !== CC) return "inPlace" === CC ? (FC(), void zC(IC)) : void(wC.current || (wC.current = !0, KC().then((CC => {
          CC && (FC({
            returnPath: "/",
            leavesGame: !0
          }), zC(IC))
        })).finally((() => {
          wC.current = !1
        }))));
        window.open(lC.currentUrl.mergeSearchParamsInto(IC), "_blank", "noopener")
      }
    }

    function rC(CC) {
      let {
        to: FC,
        className: zC,
        children: IC
      } = CC;
      const wC = sC(),
        cC = jC(),
        gC = YC(wC);
      return "leaveGame" === wC ? (0, DC.jsx)("a", {
        className: zC,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          gC(FC)
        },
        onKeyDown: CC => {
          "Enter" === CC.key && CC.target === CC.currentTarget && (CC.preventDefault(), gC(FC))
        },
        children: IC
      }) : (0, DC.jsx)(TC.LinkPreserveSearch, {
        to: FC,
        className: zC,
        target: "newTab" === wC ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === wC && cC()
        },
        children: IC
      })
    }
    var AC = zC(1420),
      oC = zC.n(AC),
      CF = zC(8946),
      FF = zC(1918),
      zF = zC(11322);
    const IF = {
        ready: "shaderPack:statusReady",
        readyAfterReload: "shaderPack:statusReadyAfterReload",
        noWebGpu: "shaderPack:statusNoWebGpu",
        offNoWebGpu: "shaderPack:statusOffNoWebGpu",
        failed: "shaderPack:statusFailed",
        failedRecheck: "shaderPack:statusFailedRecheck",
        wrongApiVersion: "shaderPack:statusWrongApiVersion",
        checking: "shaderPack:statusChecking",
        unchecked: "shaderPack:statusUnchecked",
        noCompiler: "shaderPack:statusNoCompiler"
      },
      wF = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function cF(CC, FC, zC) {
      const IC = void 0 !== FC.preset ? wF[CC] : void 0;
      return void 0 !== IC ? IC : "failed" === CC && zC ? "shaderPack:notThisBrowser" : "failedRecheck" === CC && FC.listing ? "shaderPack:statusFailedRecheckListed" : IF[CC]
    }

    function gF(CC) {
      var FC, zC;
      let {
        stored: IC,
        checking: wC,
        webGpuUsable: cC,
        changePending: gC,
        compiler: yC,
        t: kC
      } = CC;
      const GC = xC(IC, wC, cC, gC, yC),
        vC = "failed" === GC || "failedRecheck" === GC,
        pC = vC || "wrongApiVersion" === GC || "noCompiler" === GC,
        MC = "ready" === GC || "readyAfterReload" === GC,
        NC = MC ? IC.validation.offInStrict : [],
        iC = vC ? (0, nC.c)(IC.validation) : null,
        tC = null !== (FC = null === iC || void 0 === iC ? void 0 : iC.warnings) && void 0 !== FC ? FC : MC && null !== (zC = IC.validation.warnings) && void 0 !== zC ? zC : [];
      return (0, DC.jsxs)(DC.Fragment, {
        children: [(0, DC.jsxs)("div", {
          className: oC()("ShaderPackStatus", {
            Ready: "ready" === GC,
            Failed: pC
          }),
          children: ["ready" === GC && (0, DC.jsx)(FF.d, {
            name: "circle-check"
          }), pC && (0, DC.jsx)(FF.d, {
            name: "triangle-exclamation"
          }), "harnessBuild" === GC ? (0, WC.e)() : kC(cF(GC, IC, !0 === (null === iC || void 0 === iC ? void 0 : iC.forWarnings)), {
            packVersion: String(IC.manifest.apiVersion),
            version: String(CF.d)
          })]
        }), iC && (0, DC.jsx)(zF.e, {
          diagnostics: iC.errors,
          more: IC.validation.moreErrors,
          t: kC
        }), (0, DC.jsx)(zF.i, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: NC,
          t: kC
        }), (0, DC.jsx)(zF.i, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: tC,
          t: kC
        })]
      })
    }

    function yF(CC) {
      let {
        webGpuUsable: FC,
        changePending: zC,
        t: IC
      } = CC;
      const wC = OC(FC, zC);
      return (0, DC.jsxs)("div", {
        className: oC()("ShaderPackStatus", {
          Ready: "ready" === wC
        }),
        children: ["ready" === wC && (0, DC.jsx)(FF.d, {
          name: "circle-check"
        }), IC(IF[wC])]
      })
    }
    var kF = zC(2028),
      GF = zC(1164),
      vF = zC(11277);

    function pF(CC) {
      let {
        pack: FC,
        keptAside: zC,
        removeDisabled: IC,
        kE: cC,
        paused: gC,
        t: yC,
        ...kC
      } = CC;
      const {
        name: GC,
        author: vC,
        description: pC
      } = FC.manifest;
      return (0, DC.jsxs)("div", {
        className: oC()("SettingBox ShaderPackSummary", {
          KeptAside: zC
        }),
        children: [(0, DC.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, DC.jsxs)("div", {
            children: [(0, DC.jsx)("div", {
              className: "ShaderPackName",
              children: GC
            }), vC && (0, DC.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, PC.g)(yC, "shaderPack:byAuthor", {
                author: vC
              })
            }), pC && (0, DC.jsx)("div", {
              className: "ShaderPackDescription",
              children: pC
            }), FC.listing && (0, DC.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, DC.jsx)(rC, {
                to: (0, vF.L)(FC.listing.packId),
                className: "ShaderPackListingLink",
                children: yC("shaderPackListing:openPackPage")
              })
            })]
          }), (0, DC.jsx)(wC.W, {
            disabled: IC,
            onClick: cC,
            children: yC("shaderPack:removePack")
          })]
        }), !zC && !gC && (0, DC.jsx)(gF, {
          stored: FC,
          t: yC,
          ...kC
        })]
      })
    }
    var nF = zC(39951);
    const MF = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function NF(CC, FC) {
      const [zC, wC] = (0, IC.useState)((() => CC(FC)));
      return (0, IC.useEffect)((() => {
        function zC() {
          wC(CC(FC))
        }
        return zC(), (0, tC.subscribeShaderPackPresetV2)(zC)
      }), [CC, FC]), zC
    }

    function iF(CC) {
      return null !== CC && void 0 === CC.preset ? CC : null
    }

    function tF(CC) {
      var FC;
      let {
        setApplySettingsCallback: zC
      } = CC;
      const {
        t: SC
      } = (0, gC.D)(), PC = YC(sC()), [WC, VC] = (0, IC.useState)(null), {
        useWebGpu: aC
      } = (0, cC.q)(["clientEscMenuOptions"]).clientEscMenuOptions, HC = NF(tC.shaderPackPresetV2ShowsLow, aC) && null === WC, OC = NF(tC.shaderPackPresetV2OffersLow, aC), xC = (0, IC.useRef)(!1);
      (0, IC.useEffect)((() => {
        HC && (xC.current = !0)
      }), [HC]);
      const [ZC, QC] = (0, IC.useState)(null), [uC, hC] = (0, IC.useState)(null), [TC, BC] = (0, IC.useState)(null), [XC] = (0, IC.useState)(GC.k), [mC, LC] = (0, IC.useState)(!1), [lC, eC] = (0, IC.useState)(!0), [jC, KC] = (0, IC.useState)(!1), AC = (0, GF.f)(), [oC, CF] = (0, IC.useState)(null), {
        loading: FF,
        error: zF,
        setError: IF,
        onFiles: wF
      } = (0, dC.f)((async CC => {
        const FC = await (0, kC.loadPageShaderPackCompiler)();
        if (!FC) return void IF(SC("shaderPack:compilerUnavailable"));
        hC(FC);
        const zC = (0, pC.toStoredShaderPack)(CC, await (0, nC.h)(FC, CC.files));
        await (0, pC.saveShaderPack)(zC, FC) ? (QC(null), VC(zC), cF(WC, zC, FC)) : IF(SC("shaderPack:saveFailed"))
      }));

      function cF(CC, FC, IC) {
        (0, tC.noteShaderPackPresetV2Changed)(), EC(CC, FC, (0, vC.b)(), IC, xC.current) && ((0, vC.e)(), zC(UC.k))
      }
      async function vF(CC, FC) {
        eC(!0), CF(CC), IF(null);
        try {
          await FC()
        } catch (zC) {
          console.error("Failed to change the shader pack", zC), IF(SC("shaderPack:unexpectedError"))
        } finally {
          eC(!1), CF(null)
        }
      }

      function tF(CC) {
        return "low" === CC && OC ? vF("low", (async () => {
          if (!await (0, pC.switchShaderPack)(null, uC)) return void IF(SC("shaderPack:saveFailed"));
          (0, tC.noteShaderPackPresetV2BackToArm)();
          const CC = iF(WC);
          null !== CC && QC(CC), VC(null), (0, vC.e)(), zC(UC.k)
        })) : vF(CC, (async () => {
          let FC = uC,
            zC = null;
          if ("none" !== CC) {
            if (FC = await (0, kC.loadPageShaderPackCompiler)(), !FC) return void IF(SC("shaderPack:compilerUnavailable"));
            hC(FC);
            const IC = await (0, NC.loadShaderPackPreset)(CC);
            zC = (0, NC.toStoredPreset)(IC, await (0, nC.h)(FC, IC.files, CC), CC)
          }
          if (!await (0, pC.switchShaderPack)(zC, FC)) return void IF(SC("shaderPack:saveFailed"));
          "low" === CC && (0, iC.noteLowPresetChosen)();
          const IC = iF(WC);
          null !== IC && QC(IC), VC(zC), cF(AC ? null : WC, zC, FC)
        }))
      }(0, IC.useEffect)((() => {
        let CC = !1;
        return async function() {
          const FC = (0, yC.hasUsableWebGpuAdapter)(),
            [zC, IC] = await Promise.all([(0, MC.e)(), (0, pC.loadOwnShaderPack)()]);
          if (CC) return;
          VC(zC), QC(IC), KC(!0), eC(!1);
          const wC = null !== zC ? (0, kC.loadPageShaderPackCompiler)() : null,
            cC = await FC;
          if (CC) return;
          BC(cC), cC || (0, nF.e)().then((FC => {
            CC || LC(FC)
          }));
          const gC = await wC;
          if (CC) return;
          if (hC(gC), null === zC || null === gC) return;
          const GC = await (0, NC.withCurrentPreset)(zC, gC),
            vC = cC && !(0, GF.f)() && (0, pC.shaderPackNeedsCheck)(GC, gC) ? await (0, nC.g)(GC, gC) : GC;
          CC || vC === zC || VC((CC => CC === zC ? vC : CC))
        }().catch((FC => {
          console.error("Failed to load the stored shader pack", FC), CC || IF(SC("shaderPack:unexpectedError"))
        })).finally((() => {
          CC || (eC(!1), KC(!1))
        })), () => {
          CC = !0
        }
      }), []);
      const JF = null !== oC && void 0 !== oC ? oC : lC ? null : RC(WC, HC),
        fF = iF(WC),
        UF = null !== fF && void 0 !== fF ? fF : ZC,
        SF = {
          checking: jC,
          webGpuUsable: TC,
          changePending: (0, vC.b)(),
          compiler: uC,
          t: SC
        };
      return (0, DC.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, DC.jsx)("div", {
          className: "ShaderPackIntro",
          children: SC("shaderPack:intro")
        }), (0, DC.jsx)(qC, {
          value: JF,
          onChange: function(CC) {
            const FC = RC(WC, HC);
            CC !== FC && ("custom" === CC && null === ZC || (0, kF.reportAnalyticsClick)({
              id: MF[CC],
              value: FC
            }), "custom" !== CC ? tF(CC) : null !== ZC ? vF("custom", (async () => {
              const CC = null !== uC && void 0 !== uC ? uC : await (0, kC.loadPageShaderPackCompiler)();
              hC(CC);
              const FC = await (0, pC.restoreOwnShaderPack)(CC);
              if (null !== FC) {
                if (QC(null), VC(FC), cF(WC, FC, CC), TC && null !== CC && (0, pC.shaderPackNeedsCheck)(FC, CC)) {
                  KC(!0);
                  try {
                    const zC = await (0, nC.g)(FC, CC);
                    VC((CC => CC === FC ? zC : CC))
                  } finally {
                    KC(!1)
                  }
                }
              } else IF(SC("shaderPack:saveFailed"))
            })) : PC(JC.h))
          },
          busy: lC || FF,
          presetsDisabled: jC || !0 !== TC,
          lowOffered: OC,
          onlyNone: AC,
          ownPackName: null !== (FC = null === UF || void 0 === UF ? void 0 : UF.manifest.name) && void 0 !== FC ? FC : null,
          t: SC
        }), AC ? (0, DC.jsx)("div", {
          className: "SettingsBoxWarning",
          children: SC(null !== WC ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === TC && !bC(JF, WC, OC) && (0, DC.jsx)("div", {
          className: "SettingsBoxWarning",
          children: SC(XC ? "shaderPack:needsWebGpuDisabledUntilRestart" : mC ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== zF && (0, DC.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [SC("general:error"), ": ", zF]
        }), (0, NC.isShaderPackPreset)(JF) && !AC && (0, DC.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === WC || void 0 === WC ? void 0 : WC.preset) === JF && null === oC ? (0, DC.jsx)(gF, {
            stored: WC,
            ...SF
          }) : HC && null === oC ? (0, DC.jsx)(yF, {
            webGpuUsable: TC,
            changePending: (0, vC.b)(),
            t: SC
          }) : (0, DC.jsx)("div", {
            className: "ShaderPackStatus",
            children: SC("shaderPack:statusChecking")
          })
        }), (0, DC.jsx)(rC, {
          to: JC.h,
          className: "ShaderPackBrowseLink",
          children: (0, DC.jsx)(wC.q, {
            className: "ShaderPackBrowseButton",
            children: SC("shaderPackListing:browse")
          })
        }), UF && (0, DC.jsx)(pF, {
          pack: UF,
          keptAside: null === fF,
          removeDisabled: lC || FF,
          kE: function() {
            return vF(null, (async () => {
              if (null === iF(WC)) return await (0, pC.forgetOwnShaderPack)(), void QC(null);
              await (0, pC.removeShaderPack)(), VC(null), cF(AC ? null : WC, null, uC)
            }))
          },
          paused: AC,
          ...SF
        }), (0, DC.jsx)(dC.b, {
          busy: lC || FF || jC,
          disabled: lC || FF || jC || !0 !== TC || AC,
          onFiles: wF,
          footer: yC.featureFlags.isOwnTopLevelSite && (0, DC.jsx)(fC.b, {
            className: "ShaderPackCategoryHelp"
          })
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
  11277: (CC, FC, zC) => {
    zC.d(FC, {
      C: () => uC,
      E: () => QC,
      H: () => DC,
      L: () => GC,
      M: () => yC,
      O: () => ZC,
      S: () => EC,
      T: () => tC,
      X: () => HC,
      c: () => kC,
      d: () => iC,
      e: () => WC,
      f: () => MC,
      i: () => OC,
      j: () => vC,
      l: () => bC,
      p: () => qC,
      q: () => pC,
      s: () => NC,
      v: () => aC,
      w: () => RC,
      z: () => nC
    });
    var IC = zC(11280),
      wC = zC(453),
      cC = zC(7874),
      gC = zC(8124);
    const yC = `${gC.h}/publish`,
      kC = "/docs/shaders";

    function GC(CC) {
      return `${gC.h}/${encodeURIComponent(CC)}`
    }

    function vC(CC) {
      return CC.playerHasRank("developer") || CC.playerHasRank("admin")
    }
    const pC = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      nC = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function MC(CC, FC) {
      return CC.withFeatures.includes(FC) ? "with" : CC.withoutFeatures.includes(FC) ? "without" : null
    }

    function NC(CC) {
      return null === CC ? "with" : "with" === CC ? "without" : null
    }

    function iC(CC) {
      return "with" === CC ? "only" : null === CC ? "include" : void 0
    }

    function tC(CC, FC) {
      const zC = MC(CC, FC),
        IC = CC => CC.filter((CC => CC !== FC));
      return {
        withFeatures: null === zC ? [...CC.withFeatures, FC] : IC(CC.withFeatures),
        withoutFeatures: "with" === zC ? [...CC.withoutFeatures, FC] : IC(CC.withoutFeatures)
      }
    }
    const JC = "section",
      fC = "sort",
      UC = "filters",
      SC = "q",
      PC = "banned",
      WC = "popular",
      VC = "strict";

    function aC(CC) {
      var FC, zC, wC;
      const gC = CC.get(JC),
        yC = (null !== (FC = CC.get(UC)) && void 0 !== FC ? FC : VC).split(","),
        kC = CC.get(PC);
      return {
        section: "favourites" === gC || "mine" === gC ? gC : "explore",
        sort: null !== (zC = IC.B.find((FC => FC === CC.get(fC)))) && void 0 !== zC ? zC : WC,
        withFeatures: pC.filter((CC => yC.includes(CC) && !yC.includes(`-${CC}`))),
        withoutFeatures: pC.filter((CC => yC.includes(`-${CC}`))),
        searchQuery: (null === (wC = CC.get(SC)) || void 0 === wC ? void 0 : wC.slice(0, IC.O)) || null,
        pageNumber: (0, cC.c)(CC.get(cC.b)),
        banned: "only" === kC ? "with" : "include" === kC ? null : "without"
      }
    }

    function HC(CC, FC) {
      var zC;
      const IC = xC(FC);
      (0, cC.f)(CC, JC, "explore" === FC.section ? null : FC.section), (0, cC.f)(CC, fC, FC.sort === WC ? null : FC.sort), (0, cC.f)(CC, UC, IC === VC ? null : IC), (0, cC.f)(CC, SC, FC.searchQuery), (0, cC.f)(CC, PC, null !== (zC = iC(FC.banned)) && void 0 !== zC ? zC : null), (0, cC.i)(CC, FC.pageNumber)
    }

    function RC(CC) {
      const FC = new URLSearchParams;
      return HC(FC, {
        section: "explore",
        sort: WC,
        withFeatures: "strict" === CC ? [CC] : [CC, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${gC.h}?${FC.toString()}`
    }

    function OC(CC) {
      return xC(CC) === VC
    }

    function bC(CC) {
      return null !== CC.searchQuery || "with" === CC.banned || xC(CC) !== VC
    }

    function xC(CC) {
      return pC.flatMap((FC => {
        const zC = MC(CC, FC);
        return "with" === zC ? [FC] : "without" === zC ? [`-${FC}`] : []
      })).join(",")
    }
    const ZC = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      EC = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function QC(CC) {
      return Math.round(100 * Math.max(0, 1 - 1 / CC))
    }

    function DC(CC, FC, zC, wC) {
      const cC = [];
      CC.isBanned && cC.push({
        tone: "warning",
        text: wC("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: gC
      } = CC;
      if (null === CC.brokenError || gC && !gC.error || cC.push({
          tone: "warning",
          text: wC("shaderPackListing:ownerBroken"),
          detail: CC.brokenError
        }), null !== gC && void 0 !== gC && gC.error) cC.push({
        tone: "warning",
        text: wC(FC ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, IC.n)(gC.error) ? null : gC.error
      });
      else if (gC) {
        const CC = null === gC.renderNotBefore ? 0 : gC.renderNotBefore - zC,
          IC = String(Math.ceil(CC / 6e4)),
          yC = wC(FC ? CC > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : CC > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: IC
          });
        cC.push({
          tone: "info",
          text: yC,
          detail: null
        })
      }
      return CC.listed || cC.push({
        tone: "info",
        text: wC("shaderPackListing:ownerUnlisted"),
        detail: null
      }), cC
    }

    function uC(CC) {
      return Math.max(1, Math.round(CC / 1024))
    }

    function qC(CC, FC, zC) {
      return CC instanceof wC.b && CC.errorMessageForUser ? CC.errorMessageForUser : FC(zC)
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
  11280: (CC, FC, zC) => {
    zC.d(FC, {
      A: () => aC,
      B: () => cC,
      C: () => yC,
      F: () => gC,
      I: () => IC,
      M: () => nC,
      O: () => vC,
      Q: () => PC,
      S: () => pC,
      T: () => GC,
      d: () => iC,
      g: () => JC,
      h: () => tC,
      j: () => MC,
      n: () => SC,
      p: () => NC,
      s: () => HC,
      w: () => kC,
      y: () => wC
    });
    const IC = ["forest", "desert", "water", "night", "cave"];
    const wC = {
        full: {
          width: 3840,
          height: 2160
        },
        large: {
          width: 1920,
          height: 1080
        },
        thumb: {
          width: 640,
          height: 360
        }
      },
      cC = ["popular", "updated", "newest"],
      gC = 3,
      yC = 32,
      kC = 300;

    function GC(CC, FC) {
      return CC.slice(0, FC).replace(/[\uD800-\uDBFF]$/, "")
    }
    const vC = 64,
      pC = 512,
      nC = 18e5;

    function MC(CC) {
      const FC = CC,
        zC = null === FC || void 0 === FC ? void 0 : FC.files;
      return "number" === typeof(null === FC || void 0 === FC ? void 0 : FC.apiVersion) && "string" === typeof FC.name && (null === FC.author || "string" === typeof FC.author) && (void 0 === FC.keepCircleShadows || "boolean" === typeof FC.keepCircleShadows) && "object" === typeof zC && null !== zC && Object.values(zC).every((CC => "string" === typeof CC))
    }

    function NC(CC, FC) {
      return {
        apiVersion: FC.apiVersion,
        name: CC.name,
        author: CC.ownerName,
        description: CC.description || null,
        keepCircleShadows: !0 === FC.keepCircleShadows
      }
    }
    const iC = "Bloxdhub",
      tC = "https://bloxdhub.com/shaders";

    function JC(CC) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(CC)}`
    }
    const fC = "Screenshot generation failed.",
      UC = "Its screenshots couldn't be generated:";

    function SC(CC) {
      var FC;
      return CC === fC || null !== (FC = null === CC || void 0 === CC ? void 0 : CC.startsWith(UC)) && void 0 !== FC && FC
    }

    function PC(CC, FC) {
      return `shaderPacks/${CC}/${FC}.json`
    }

    function WC(CC, FC, zC, IC) {
      return `shaderPacks/${CC}/${FC}/${zC}-${IC}.webp`
    }

    function VC(CC, FC, zC) {
      return `shaderPacks/baseline/${CC}/${FC}-${zC}.webp`
    }

    function aC(CC, FC, zC, IC) {
      return null === FC.renderId ? HC(CC, FC.baselineVersion, zC, IC) : `${CC}/${WC(FC.packId,FC.renderId,zC,IC)}`
    }

    function HC(CC, FC, zC, IC) {
      return `${CC}/${VC(FC,zC,IC)}`
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);