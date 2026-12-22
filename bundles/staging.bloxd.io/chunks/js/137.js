export const id = 137;
export const ids = [137, 201];
export const modules = {
  44510: (II, LI, eI) => {
    eI.r(LI), eI.d(LI, {
      ShaderPackCategory: () => uL
    });
    var AI = eI(73),
      XI = eI(1853),
      aI = eI(1438),
      KI = eI(121),
      SI = eI(10102),
      fI = eI(986),
      GI = eI(5704),
      uI = eI(10144),
      yI = eI(10136),
      TI = eI(10150),
      HI = eI(10140),
      vI = eI(5681),
      cI = eI(5715),
      JI = eI(7748),
      BI = eI(10158),
      hI = eI(10176),
      pI = eI(4953),
      zI = eI(7917),
      dI = eI(5700),
      CI = eI(5717);
    const wI = ["none", ...HI.SHADER_PACK_PRESETS, "custom"];

    function mI(II, LI) {
      return null === II && LI ? "low" : function(II) {
        return null === II ? "none" : (0, HI.isShaderPackPreset)(II.preset) ? II.preset : "custom"
      }(II)
    }

    function UI(II, LI, eI) {
      return "low" === II && CI.h && (eI || null !== LI && (0, CI.m)(LI))
    }

    function sI(II, LI) {
      return II ? "checking" : !1 === LI ? "noWebGpu" : "unchecked"
    }

    function WI(II, LI) {
      const eI = (0, uI.storedPackOutcome)(II, LI);
      return "none" !== eI.kind || "noCompiler" === eI.reason || "presetOff" === eI.reason && null !== II && null !== LI && (0, uI.shaderPackNeedsCheck)(II, LI)
    }
    var FI = eI(1336);
    const lI = {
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

    function nI(II) {
      let {
        value: LI,
        onChange: eI,
        busy: AI,
        presetsDisabled: XI,
        lowOffered: aI = !1,
        onlyNone: KI,
        ownPackName: SI,
        t: fI
      } = II;
      const GI = wI.map((II => {
        const LI = lI[II];
        return {
          value: II,
          label: (0, FI.jsxs)(FI.Fragment, {
            children: [(0, FI.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: fI(LI.title)
            }), (0, FI.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === II && null !== SI ? (0, zI.h)(fI, "shaderPack:customSubtitlePack", {
                name: SI
              }) : fI(LI.subtitle)
            })]
          }),
          disabled: AI || KI && "none" !== II || (0, HI.isShaderPackPreset)(II) && XI && !("low" === II && aI)
        }
      }));
      return (0, FI.jsx)(pI.b, {
        className: "ShaderPackChoices",
        options: GI,
        value: LI,
        onChange: eI,
        ariaLabel: fI("settingsMenu:shaderPack")
      })
    }
    var DI = eI(10090),
      OI = eI(1929),
      MI = eI(1921),
      NI = eI(26),
      ZI = eI(2532),
      jI = eI(2089),
      QI = eI(1315),
      iI = eI(1326),
      VI = eI(131),
      EI = eI(9968);

    function xI() {
      const {
        gameState: II
      } = (0, NI.n)(["gameState"]);
      return "landingPage" === II || "studio" === II ? "inPlace" : KI.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function YI() {
      const {
        pathname: II,
        search: LI
      } = (0, OI.r)();
      return function() {
        let {
          returnPath: eI = `${II}${LI}`,
          leavesGame: AI = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, JI.G)(eI, !AI && (0, iI.k)(QI.h.stack())), (0, jI.l)()
      }
    }

    function rI(II) {
      const LI = YI(),
        eI = (0, MI.useNavigatePreserveSearch)(),
        XI = (0, AI.useRef)(!1);
      return AI => {
        if ("newTab" !== II) return "inPlace" === II ? (LI(), void eI(AI)) : void(XI.current || (XI.current = !0, async function() {
          const II = "shaderPackListing:leaveGameToBrowse";
          return ZI.gameBridge.latest("connectedGame").replay ? (0, EI.d)(II) : (0, EI.g)(II)
        }().then((II => {
          II && (LI({
            returnPath: "/",
            leavesGame: !0
          }), eI(AI))
        })).finally((() => {
          XI.current = !1
        }))));
        window.open(VI.currentUrl.mergeSearchParamsInto(AI), "_blank", "noopener")
      }
    }

    function RI(II) {
      let {
        to: LI,
        className: eI,
        children: AI
      } = II;
      const XI = xI(),
        aI = YI(),
        KI = rI(XI);
      return "leaveGame" === XI ? (0, FI.jsx)("a", {
        className: eI,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          KI(LI)
        },
        onKeyDown: II => {
          "Enter" === II.key && II.target === II.currentTarget && (II.preventDefault(), KI(LI))
        },
        children: AI
      }) : (0, FI.jsx)(MI.LinkPreserveSearch, {
        to: LI,
        className: eI,
        target: "newTab" === XI ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === XI && aI()
        },
        children: AI
      })
    }
    var qI = eI(1309),
      tI = eI.n(qI),
      gI = eI(7926),
      PI = eI(1771),
      bI = eI(10086);
    const kI = {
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
      oI = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function IL(II, LI, eI) {
      const AI = void 0 !== LI.preset ? oI[II] : void 0;
      return void 0 !== AI ? AI : "failed" === II && eI ? "shaderPack:notThisBrowser" : "failedRecheck" === II && LI.listing ? "shaderPack:statusFailedRecheckListed" : kI[II]
    }

    function LL(II) {
      var LI, eI;
      let {
        stored: AI,
        checking: XI,
        webGpuUsable: aI,
        changePending: KI,
        compiler: SI,
        t: fI
      } = II;
      const GI = function(II, LI, eI, AI, XI) {
          const aI = (0, uI.storedPackOutcome)(II, XI);
          return "none" === aI.kind ? "noCompiler" === aI.reason ? LI ? "checking" : "noCompiler" : "presetOff" === aI.reason ? (0, uI.shaderPackNeedsCheck)(II, XI) ? sI(LI, eI) : "failedRecheck" : "otherApiVersion" === aI.reason ? "wrongApiVersion" : "failed" : (0, dI.o)() ? "harnessBuild" : "blocked" === aI.kind ? (0, uI.shaderPackNeedsCheck)(II, XI) ? sI(LI, eI) : "failedRecheck" : !1 !== eI || CI.h && (0, CI.m)(II) ? AI ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(AI, XI, aI, KI, SI),
        TI = "failed" === GI || "failedRecheck" === GI,
        HI = TI || "wrongApiVersion" === GI || "noCompiler" === GI,
        vI = "ready" === GI || "readyAfterReload" === GI,
        cI = vI ? AI.validation.offInStrict : [],
        JI = TI ? (0, yI.d)(AI.validation) : null,
        BI = null !== (LI = null === JI || void 0 === JI ? void 0 : JI.warnings) && void 0 !== LI ? LI : vI && null !== (eI = AI.validation.warnings) && void 0 !== eI ? eI : [];
      return (0, FI.jsxs)(FI.Fragment, {
        children: [(0, FI.jsxs)("div", {
          className: tI()("ShaderPackStatus", {
            Ready: "ready" === GI,
            Failed: HI
          }),
          children: ["ready" === GI && (0, FI.jsx)(PI.d, {
            name: "circle-check"
          }), HI && (0, FI.jsx)(PI.d, {
            name: "triangle-exclamation"
          }), "harnessBuild" === GI ? (0, dI.c)() : fI(IL(GI, AI, !0 === (null === JI || void 0 === JI ? void 0 : JI.forWarnings)), {
            packVersion: String(AI.manifest.apiVersion),
            version: String(gI.b)
          })]
        }), JI && (0, FI.jsx)(bI.d, {
          diagnostics: JI.errors,
          more: AI.validation.moreErrors,
          t: fI
        }), (0, FI.jsx)(bI.e, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: cI,
          t: fI
        }), (0, FI.jsx)(bI.e, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: BI,
          t: fI
        })]
      })
    }

    function eL(II) {
      let {
        webGpuUsable: LI,
        changePending: eI,
        t: AI
      } = II;
      const XI = function(II) {
        let LI = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== II || CI.h ? LI ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(LI, eI);
      return (0, FI.jsxs)("div", {
        className: tI()("ShaderPackStatus", {
          Ready: "ready" === XI
        }),
        children: ["ready" === XI && (0, FI.jsx)(PI.d, {
          name: "circle-check"
        }), AI(kI[XI])]
      })
    }
    var AL = eI(1887),
      XL = eI(1052);

    function aL(II) {
      let {
        pack: LI,
        keptAside: eI,
        removeDisabled: AI,
        bD: aI,
        paused: KI,
        t: SI,
        ...fI
      } = II;
      const {
        name: GI,
        author: uI,
        description: yI
      } = LI.manifest;
      return (0, FI.jsxs)("div", {
        className: tI()("SettingBox ShaderPackSummary", {
          KeptAside: eI
        }),
        children: [(0, FI.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, FI.jsxs)("div", {
            children: [(0, FI.jsx)("div", {
              className: "ShaderPackName",
              children: GI
            }), uI && (0, FI.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, zI.h)(SI, "shaderPack:byAuthor", {
                author: uI
              })
            }), yI && (0, FI.jsx)("div", {
              className: "ShaderPackDescription",
              children: yI
            }), LI.listing && (0, FI.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, FI.jsx)(RI, {
                to: (0, JI._)(LI.listing.packId),
                className: "ShaderPackListingLink",
                children: SI("shaderPackListing:openPackPage")
              })
            })]
          }), (0, FI.jsx)(XI.P, {
            disabled: AI,
            onClick: aI,
            children: SI("shaderPack:removePack")
          })]
        }), !eI && !KI && (0, FI.jsx)(LL, {
          stored: LI,
          t: SI,
          ...fI
        })]
      })
    }
    var KL = eI(39129);
    const SL = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function fL(II) {
      const [LI, eI] = (0, AI.useState)(II);
      return (0, AI.useEffect)((() => {
        function LI() {
          eI(II())
        }
        return LI(), (0, cI.subscribeShaderPackPresetV2)(LI)
      }), [II]), LI
    }

    function GL(II) {
      return null !== II && void 0 === II.preset ? II : null
    }

    function uL(II) {
      var LI;
      let {
        setApplySettingsCallback: eI
      } = II;
      const {
        t: pI
      } = (0, aI.C)(), zI = rI(xI()), [dI, CI] = (0, AI.useState)(null), wI = fL(cI.shaderPackPresetV2ShowsLow) && null === dI, sI = fL(cI.shaderPackPresetV2OffersLow), lI = (0, AI.useRef)(!1);
      (0, AI.useEffect)((() => {
        wI && (lI.current = !0)
      }), [wI]);
      const [OI, MI] = (0, AI.useState)(null), [NI, ZI] = (0, AI.useState)(null), [jI, QI] = (0, AI.useState)(null), [iI] = (0, AI.useState)(fI.i), [VI, EI] = (0, AI.useState)(!1), [YI, qI] = (0, AI.useState)(!0), [tI, gI] = (0, AI.useState)(!1), PI = (0, XL.b)(), [bI, kI] = (0, AI.useState)(null), {
        loading: oI,
        error: IL,
        setError: uL,
        onFiles: yL
      } = (0, DI.d)((async II => {
        const LI = await (0, SI.loadPageShaderPackCompiler)();
        if (!LI) return void uL(pI("shaderPack:compilerUnavailable"));
        ZI(LI);
        const eI = (0, uI.toStoredShaderPack)(II, await (0, yI.i)(LI, II.files));
        await (0, uI.saveShaderPack)(eI, LI) ? (MI(null), CI(eI), TL(dI, eI, LI)) : uL(pI("shaderPack:saveFailed"))
      }));

      function TL(II, LI, AI) {
        (0, cI.noteShaderPackPresetV2Changed)(),
        function(II, LI, eI, AI) {
          return eI || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || WI(II, AI) || WI(LI, AI)
        }(II, LI, (0, GI.b)(), AI, lI.current) && ((0, GI.d)(), eI(hI.j))
      }
      async function HL(II, LI) {
        qI(!0), kI(II), uL(null);
        try {
          await LI()
        } catch (eI) {
          console.error("Failed to change the shader pack", eI), uL(pI("shaderPack:unexpectedError"))
        } finally {
          qI(!1), kI(null)
        }
      }(0, AI.useEffect)((() => {
        let II = !1;
        return async function() {
          const LI = (0, KI.hasUsableWebGpuAdapter)(),
            [eI, AI] = await Promise.all([(0, TI.g)(), (0, uI.loadOwnShaderPack)()]);
          if (II) return;
          CI(eI), MI(AI), gI(!0), qI(!1);
          const XI = null !== eI ? (0, SI.loadPageShaderPackCompiler)() : null,
            aI = await LI;
          if (II) return;
          QI(aI), aI || (0, KL.f)().then((LI => {
            II || EI(LI)
          }));
          const fI = await XI;
          if (II) return;
          if (ZI(fI), null === eI || null === fI) return;
          const GI = await (0, HI.withCurrentPreset)(eI, fI),
            vI = aI && !(0, XL.b)() && (0, uI.shaderPackNeedsCheck)(GI, fI) ? await (0, yI.e)(GI, fI) : GI;
          II || vI === eI || CI((II => II === eI ? vI : II))
        }().catch((LI => {
          console.error("Failed to load the stored shader pack", LI), II || uL(pI("shaderPack:unexpectedError"))
        })).finally((() => {
          II || (qI(!1), gI(!1))
        })), () => {
          II = !0
        }
      }), []);
      const vL = null !== bI && void 0 !== bI ? bI : YI ? null : mI(dI, wI),
        cL = GL(dI),
        JL = null !== cL && void 0 !== cL ? cL : OI,
        BL = {
          checking: tI,
          webGpuUsable: jI,
          changePending: (0, GI.b)(),
          compiler: NI,
          t: pI
        };
      return (0, FI.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, FI.jsx)("div", {
          className: "ShaderPackIntro",
          children: pI("shaderPack:intro")
        }), (0, FI.jsx)(nI, {
          value: vL,
          onChange: function(II) {
            const LI = mI(dI, wI);
            II !== LI && ("custom" === II && null === OI || (0, AL.reportAnalyticsClick)({
              id: SL[II],
              value: LI
            }), "custom" !== II ? function(II) {
              if ("low" === II && sI) return HL("low", (async () => {
                if (!await (0, uI.switchShaderPack)(null, NI)) return void uL(pI("shaderPack:saveFailed"));
                (0, cI.noteShaderPackPresetV2BackToArm)();
                const II = GL(dI);
                null !== II && MI(II), CI(null), (0, GI.d)(), eI(hI.j)
              }));
              HL(II, (async () => {
                let LI = NI,
                  eI = null;
                if ("none" !== II) {
                  if (LI = await (0, SI.loadPageShaderPackCompiler)(), !LI) return void uL(pI("shaderPack:compilerUnavailable"));
                  ZI(LI);
                  const AI = await (0, HI.loadShaderPackPreset)(II);
                  eI = (0, HI.toStoredPreset)(AI, await (0, yI.i)(LI, AI.files, II), II)
                }
                if (!await (0, uI.switchShaderPack)(eI, LI)) return void uL(pI("shaderPack:saveFailed"));
                "low" === II && (0, vI.noteLowPresetChosen)();
                const AI = GL(dI);
                null !== AI && MI(AI), CI(eI), TL(PI ? null : dI, eI, LI)
              }))
            }(II) : null !== OI ? HL("custom", (async () => {
              const II = null !== NI && void 0 !== NI ? NI : await (0, SI.loadPageShaderPackCompiler)();
              ZI(II);
              const LI = await (0, uI.restoreOwnShaderPack)(II);
              if (null !== LI) {
                if (MI(null), CI(LI), TL(dI, LI, II), jI && null !== II && (0, uI.shaderPackNeedsCheck)(LI, II)) {
                  gI(!0);
                  try {
                    const eI = await (0, yI.e)(LI, II);
                    CI((II => II === LI ? eI : II))
                  } finally {
                    gI(!1)
                  }
                }
              } else uL(pI("shaderPack:saveFailed"))
            })) : zI(JI.V))
          },
          busy: YI || oI,
          presetsDisabled: tI || !0 !== jI,
          lowOffered: sI,
          onlyNone: PI,
          ownPackName: null !== (LI = null === JL || void 0 === JL ? void 0 : JL.manifest.name) && void 0 !== LI ? LI : null,
          t: pI
        }), PI ? (0, FI.jsx)("div", {
          className: "SettingsBoxWarning",
          children: pI(null !== dI ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === jI && !UI(vL, dI, sI) && (0, FI.jsx)("div", {
          className: "SettingsBoxWarning",
          children: pI(iI ? "shaderPack:needsWebGpuDisabledUntilRestart" : VI ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== IL && (0, FI.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [pI("general:error"), ": ", IL]
        }), (0, HI.isShaderPackPreset)(vL) && !PI && (0, FI.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === dI || void 0 === dI ? void 0 : dI.preset) === vL && null === bI ? (0, FI.jsx)(LL, {
            stored: dI,
            ...BL
          }) : wI && null === bI ? (0, FI.jsx)(eL, {
            webGpuUsable: jI,
            changePending: (0, GI.b)(),
            t: pI
          }) : (0, FI.jsx)("div", {
            className: "ShaderPackStatus",
            children: pI("shaderPack:statusChecking")
          })
        }), (0, FI.jsx)(RI, {
          to: JI.V,
          className: "ShaderPackBrowseLink",
          children: (0, FI.jsx)(XI.k, {
            className: "ShaderPackBrowseButton",
            children: pI("shaderPackListing:browse")
          })
        }), JL && (0, FI.jsx)(aL, {
          pack: JL,
          keptAside: null === cL,
          removeDisabled: YI || oI,
          bD: function() {
            return HL(null, (async () => {
              if (null === GL(dI)) return await (0, uI.forgetOwnShaderPack)(), void MI(null);
              await (0, uI.removeShaderPack)(), CI(null), TL(PI ? null : dI, null, NI)
            }))
          },
          paused: PI,
          ...BL
        }), (0, FI.jsx)(DI.c, {
          busy: YI || oI || tI,
          disabled: YI || oI || tI || !0 !== jI || PI,
          onFiles: yL,
          footer: KI.featureFlags.isOwnTopLevelSite && (0, FI.jsx)(BI.b, {
            className: "ShaderPackCategoryHelp"
          })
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
  7748: (II, LI, eI) => {
    eI.d(LI, {
      $: () => SI,
      B: () => hI,
      E: () => FI,
      G: () => yI,
      K: () => nI,
      N: () => JI,
      P: () => iI,
      T: () => jI,
      V: () => KI,
      Z: () => QI,
      _: () => GI,
      cb: () => NI,
      e: () => fI,
      f: () => pI,
      fb: () => ZI,
      h: () => sI,
      ib: () => zI,
      j: () => BI,
      kb: () => lI,
      l: () => HI,
      n: () => TI,
      r: () => DI,
      s: () => vI,
      t: () => OI,
      x: () => VI,
      y: () => cI
    });
    var AI = eI(7750),
      XI = eI(707),
      aI = eI(6863);
    const KI = "/shader-packs",
      SI = `${KI}/publish`,
      fI = "/docs/shaders";

    function GI(II) {
      return `${KI}/${encodeURIComponent(II)}`
    }
    let uI = null;

    function yI(II) {
      uI = {
        path: II,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function TI() {
      return uI
    }

    function HI() {
      uI = null
    }

    function vI(II) {
      return II.playerHasRank("developer") || II.playerHasRank("admin")
    }
    const cI = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      JI = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function BI(II, LI) {
      return II.withFeatures.includes(LI) ? "with" : II.withoutFeatures.includes(LI) ? "without" : null
    }

    function hI(II) {
      return null === II ? "with" : "with" === II ? "without" : null
    }

    function pI(II) {
      return "with" === II ? "only" : null === II ? "include" : void 0
    }

    function zI(II, LI) {
      const eI = BI(II, LI),
        AI = II => II.filter((II => II !== LI));
      return {
        withFeatures: null === eI ? [...II.withFeatures, LI] : AI(II.withFeatures),
        withoutFeatures: "with" === eI ? [...II.withoutFeatures, LI] : AI(II.withoutFeatures)
      }
    }
    const dI = "section",
      CI = "sort",
      wI = "filters",
      mI = "q",
      UI = "banned",
      sI = "popular",
      WI = "strict";

    function FI(II) {
      var LI, eI, XI;
      const KI = II.get(dI),
        SI = (null !== (LI = II.get(wI)) && void 0 !== LI ? LI : WI).split(","),
        fI = II.get(UI);
      return {
        section: "favourites" === KI || "mine" === KI ? KI : "explore",
        sort: null !== (eI = AI.F.find((LI => LI === II.get(CI)))) && void 0 !== eI ? eI : sI,
        withFeatures: cI.filter((II => SI.includes(II) && !SI.includes(`-${II}`))),
        withoutFeatures: cI.filter((II => SI.includes(`-${II}`))),
        searchQuery: (null === (XI = II.get(mI)) || void 0 === XI ? void 0 : XI.slice(0, AI.P)) || null,
        pageNumber: (0, aI.i)(II.get(aI.e)),
        banned: "only" === fI ? "with" : "include" === fI ? null : "without"
      }
    }

    function lI(II, LI) {
      var eI;
      const AI = MI(LI);
      (0, aI.j)(II, dI, "explore" === LI.section ? null : LI.section), (0, aI.j)(II, CI, LI.sort === sI ? null : LI.sort), (0, aI.j)(II, wI, AI === WI ? null : AI), (0, aI.j)(II, mI, LI.searchQuery), (0, aI.j)(II, UI, null !== (eI = pI(LI.banned)) && void 0 !== eI ? eI : null), (0, aI.n)(II, LI.pageNumber)
    }

    function nI(II) {
      const LI = new URLSearchParams;
      return lI(LI, {
        section: "explore",
        sort: sI,
        withFeatures: "strict" === II ? [II] : [II, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${KI}?${LI.toString()}`
    }

    function DI(II) {
      return MI(II) === WI
    }

    function OI(II) {
      return null !== II.searchQuery || "with" === II.banned || MI(II) !== WI
    }

    function MI(II) {
      return cI.flatMap((LI => {
        const eI = BI(II, LI);
        return "with" === eI ? [LI] : "without" === eI ? [`-${LI}`] : []
      })).join(",")
    }
    const NI = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      ZI = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function jI(II) {
      return Math.round(100 * Math.max(0, 1 - 1 / II))
    }

    function QI(II, LI, eI, XI) {
      const aI = [];
      II.isBanned && aI.push({
        tone: "warning",
        text: XI("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: KI
      } = II;
      if (null === II.brokenError || KI && !KI.error || aI.push({
          tone: "warning",
          text: XI("shaderPackListing:ownerBroken"),
          detail: II.brokenError
        }), null !== KI && void 0 !== KI && KI.error) aI.push({
        tone: "warning",
        text: XI(LI ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, AI.l)(KI.error) ? null : KI.error
      });
      else if (KI) {
        const II = null === KI.renderNotBefore ? 0 : KI.renderNotBefore - eI,
          AI = String(Math.ceil(II / 6e4)),
          SI = XI(LI ? II > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : II > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: AI
          });
        aI.push({
          tone: "info",
          text: SI,
          detail: null
        })
      }
      return II.listed || aI.push({
        tone: "info",
        text: XI("shaderPackListing:ownerUnlisted"),
        detail: null
      }), aI
    }

    function iI(II) {
      return Math.max(1, Math.round(II / 1024))
    }

    function VI(II, LI, eI) {
      return II instanceof XI.d && II.errorMessageForUser ? II.errorMessageForUser : LI(eI)
    }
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
  7750: (II, LI, eI) => {
    eI.d(LI, {
      D: () => CI,
      F: () => aI,
      H: () => SI,
      I: () => KI,
      M: () => AI,
      O: () => TI,
      P: () => uI,
      R: () => dI,
      S: () => yI,
      V: () => GI,
      d: () => cI,
      f: () => BI,
      g: () => JI,
      i: () => HI,
      l: () => zI,
      p: () => vI,
      s: () => wI,
      v: () => fI,
      z: () => XI
    });
    const AI = ["forest", "desert", "water", "night", "cave"];
    const XI = {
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
      aI = ["popular", "updated", "newest"],
      KI = 3,
      SI = 32,
      fI = 300;

    function GI(II, LI) {
      return II.slice(0, LI).replace(/[\uD800-\uDBFF]$/, "")
    }
    const uI = 64,
      yI = 512,
      TI = 18e5;

    function HI(II) {
      const LI = II,
        eI = null === LI || void 0 === LI ? void 0 : LI.files;
      return "number" === typeof(null === LI || void 0 === LI ? void 0 : LI.apiVersion) && "string" === typeof LI.name && (null === LI.author || "string" === typeof LI.author) && (void 0 === LI.keepCircleShadows || "boolean" === typeof LI.keepCircleShadows) && "object" === typeof eI && null !== eI && Object.values(eI).every((II => "string" === typeof II))
    }

    function vI(II, LI) {
      return {
        apiVersion: LI.apiVersion,
        name: II.name,
        author: II.ownerName,
        description: II.description || null,
        keepCircleShadows: !0 === LI.keepCircleShadows
      }
    }
    const cI = "Bloxdhub",
      JI = "https://bloxdhub.com/shaders";

    function BI(II) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(II)}`
    }
    const hI = "Screenshot generation failed.",
      pI = "Its screenshots couldn't be generated:";

    function zI(II) {
      var LI;
      return II === hI || null !== (LI = null === II || void 0 === II ? void 0 : II.startsWith(pI)) && void 0 !== LI && LI
    }

    function dI(II, LI) {
      return `shaderPacks/${II}/${LI}.json`
    }

    function CI(II, LI, eI, AI) {
      return null === LI.renderId ? wI(II, LI.baselineVersion, eI, AI) : `${II}/${function(II,LI,eI,AI){return`shaderPacks/${II}/${LI}/${eI}-${AI}.webp`}(LI.packId,LI.renderId,eI,AI)}`
    }

    function wI(II, LI, eI, AI) {
      return `${II}/${function(II,LI,eI){return`shaderPacks/baseline/${II}/${LI}-${eI}.webp`}(LI,eI,AI)}`
    }
  }
};
Object.freeze(modules);
for (const II in modules) Object.freeze(modules[II]);