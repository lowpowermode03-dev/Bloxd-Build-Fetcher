export const id = 137;
export const ids = [137, 201];
export const modules = {
  44658: (FF, LF, yF) => {
    yF.r(LF), yF.d(LF, {
      ShaderPackCategory: () => NL
    });
    var EF = yF(70),
      VF = yF(1936),
      UF = yF(1469),
      ZF = yF(104),
      pF = yF(10297),
      uF = yF(965),
      HF = yF(5835),
      NF = yF(10329),
      rF = yF(10322),
      AF = yF(10338),
      CF = yF(10326),
      JF = yF(5813),
      GF = yF(5848),
      eF = yF(7848),
      bF = yF(10341),
      vF = yF(10365),
      QF = yF(5022),
      MF = yF(8006),
      wF = yF(5826),
      aF = yF(5856);
    const RF = ["none", ...CF.SHADER_PACK_PRESETS, "custom"];

    function qF(FF, LF) {
      return null === FF && LF ? "low" : function(FF) {
        return null === FF ? "none" : (0, CF.isShaderPackPreset)(FF.preset) ? FF.preset : "custom"
      }(FF)
    }

    function gF(FF, LF, yF) {
      return "low" === FF && aF.f && (yF || null !== LF && (0, aF.l)(LF))
    }

    function fF(FF, LF) {
      return FF ? "checking" : !1 === LF ? "noWebGpu" : "unchecked"
    }

    function tF(FF, LF) {
      const yF = (0, NF.storedPackOutcome)(FF, LF);
      return "none" !== yF.kind || "noCompiler" === yF.reason || "presetOff" === yF.reason && null !== FF && null !== LF && (0, NF.shaderPackNeedsCheck)(FF, LF)
    }
    var XF = yF(1343);
    const kF = {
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

    function PF(FF) {
      let {
        value: LF,
        onChange: yF,
        busy: EF,
        presetsDisabled: VF,
        lowOffered: UF = !1,
        onlyNone: ZF,
        ownPackName: pF,
        t: uF
      } = FF;
      const HF = RF.map((FF => {
        const LF = kF[FF];
        return {
          value: FF,
          label: (0, XF.jsxs)(XF.Fragment, {
            children: [(0, XF.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: uF(LF.title)
            }), (0, XF.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === FF && null !== pF ? (0, MF.j)(uF, "shaderPack:customSubtitlePack", {
                name: pF
              }) : uF(LF.subtitle)
            })]
          }),
          disabled: EF || ZF && "none" !== FF || (0, CF.isShaderPackPreset)(FF) && VF && !("low" === FF && UF)
        }
      }));
      return (0, XF.jsx)(QF.b, {
        className: "ShaderPackChoices",
        options: HF,
        value: LF,
        onChange: yF,
        ariaLabel: uF("settingsMenu:shaderPack")
      })
    }
    var nF = yF(10285),
      IF = yF(2014),
      DF = yF(2001),
      WF = yF(15),
      KF = yF(2639),
      cF = yF(2172),
      mF = yF(1309),
      hF = yF(1325),
      zF = yF(113),
      BF = yF(10154);

    function oF() {
      const {
        gameState: FF
      } = (0, WF.k)(["gameState"]);
      return "landingPage" === FF || "studio" === FF ? "inPlace" : ZF.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function sF() {
      const {
        pathname: FF,
        search: LF
      } = (0, IF.l)();
      return function() {
        let {
          returnPath: yF = `${FF}${LF}`,
          leavesGame: EF = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, eF.K)(yF, !EF && (0, hF.n)(mF.e.stack())), (0, cF.f)()
      }
    }

    function SF(FF) {
      const LF = sF(),
        yF = (0, DF.useNavigatePreserveSearch)(),
        VF = (0, EF.useRef)(!1);
      return EF => {
        if ("newTab" !== FF) return "inPlace" === FF ? (LF(), void yF(EF)) : void(VF.current || (VF.current = !0, async function() {
          const FF = "shaderPackListing:leaveGameToBrowse";
          return KF.gameBridge.latest("connectedGame").replay ? (0, BF.b)(FF) : (0, BF.c)(FF)
        }().then((FF => {
          FF && (LF({
            returnPath: "/",
            leavesGame: !0
          }), yF(EF))
        })).finally((() => {
          VF.current = !1
        }))));
        window.open(zF.currentUrl.mergeSearchParamsInto(EF), "_blank", "noopener")
      }
    }

    function lF(FF) {
      let {
        to: LF,
        className: yF,
        children: EF
      } = FF;
      const VF = oF(),
        UF = sF(),
        ZF = SF(VF);
      return "leaveGame" === VF ? (0, XF.jsx)("a", {
        className: yF,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          ZF(LF)
        },
        onKeyDown: FF => {
          "Enter" === FF.key && FF.target === FF.currentTarget && (FF.preventDefault(), ZF(LF))
        },
        children: EF
      }) : (0, XF.jsx)(DF.LinkPreserveSearch, {
        to: LF,
        className: yF,
        target: "newTab" === VF ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === VF && UF()
        },
        children: EF
      })
    }
    var OF = yF(1302),
      jF = yF.n(OF),
      YF = yF(8013),
      xF = yF(1824),
      TF = yF(10276);
    const iF = {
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
      dF = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function FL(FF, LF, yF) {
      const EF = void 0 !== LF.preset ? dF[FF] : void 0;
      return void 0 !== EF ? EF : "failed" === FF && yF ? "shaderPack:notThisBrowser" : "failedRecheck" === FF && LF.listing ? "shaderPack:statusFailedRecheckListed" : iF[FF]
    }

    function LL(FF) {
      var LF, yF;
      let {
        stored: EF,
        checking: VF,
        webGpuUsable: UF,
        changePending: ZF,
        compiler: pF,
        t: uF
      } = FF;
      const HF = function(FF, LF, yF, EF, VF) {
          const UF = (0, NF.storedPackOutcome)(FF, VF);
          return "none" === UF.kind ? "noCompiler" === UF.reason ? LF ? "checking" : "noCompiler" : "presetOff" === UF.reason ? (0, NF.shaderPackNeedsCheck)(FF, VF) ? fF(LF, yF) : "failedRecheck" : "otherApiVersion" === UF.reason ? "wrongApiVersion" : "failed" : (0, wF.z)() ? "harnessBuild" : "blocked" === UF.kind ? (0, NF.shaderPackNeedsCheck)(FF, VF) ? fF(LF, yF) : "failedRecheck" : !1 !== yF || aF.f && (0, aF.l)(FF) ? EF ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(EF, VF, UF, ZF, pF),
        AF = "failed" === HF || "failedRecheck" === HF,
        CF = AF || "wrongApiVersion" === HF || "noCompiler" === HF,
        JF = "ready" === HF || "readyAfterReload" === HF,
        GF = JF ? EF.validation.offInStrict : [],
        eF = AF ? (0, rF.e)(EF.validation) : null,
        bF = null !== (LF = null === eF || void 0 === eF ? void 0 : eF.warnings) && void 0 !== LF ? LF : JF && null !== (yF = EF.validation.warnings) && void 0 !== yF ? yF : [];
      return (0, XF.jsxs)(XF.Fragment, {
        children: [(0, XF.jsxs)("div", {
          className: jF()("ShaderPackStatus", {
            Ready: "ready" === HF,
            Failed: CF
          }),
          children: ["ready" === HF && (0, XF.jsx)(xF.b, {
            name: "circle-check"
          }), CF && (0, XF.jsx)(xF.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === HF ? (0, wF.h)() : uF(FL(HF, EF, !0 === (null === eF || void 0 === eF ? void 0 : eF.forWarnings)), {
            packVersion: String(EF.manifest.apiVersion),
            version: String(YF.e)
          })]
        }), eF && (0, XF.jsx)(TF.c, {
          diagnostics: eF.errors,
          more: EF.validation.moreErrors,
          t: uF
        }), (0, XF.jsx)(TF.g, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: GF,
          t: uF
        }), (0, XF.jsx)(TF.g, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: bF,
          t: uF
        })]
      })
    }

    function yL(FF) {
      let {
        webGpuUsable: LF,
        changePending: yF,
        t: EF
      } = FF;
      const VF = function(FF) {
        let LF = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== FF || aF.f ? LF ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(LF, yF);
      return (0, XF.jsxs)("div", {
        className: jF()("ShaderPackStatus", {
          Ready: "ready" === VF
        }),
        children: ["ready" === VF && (0, XF.jsx)(xF.b, {
          name: "circle-check"
        }), EF(iF[VF])]
      })
    }
    var EL = yF(1965),
      VL = yF(1008);

    function UL(FF) {
      let {
        pack: LF,
        keptAside: yF,
        removeDisabled: EF,
        cW: UF,
        paused: ZF,
        t: pF,
        ...uF
      } = FF;
      const {
        name: HF,
        author: NF,
        description: rF
      } = LF.manifest;
      return (0, XF.jsxs)("div", {
        className: jF()("SettingBox ShaderPackSummary", {
          KeptAside: yF
        }),
        children: [(0, XF.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, XF.jsxs)("div", {
            children: [(0, XF.jsx)("div", {
              className: "ShaderPackName",
              children: HF
            }), NF && (0, XF.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, MF.j)(pF, "shaderPack:byAuthor", {
                author: NF
              })
            }), rF && (0, XF.jsx)("div", {
              className: "ShaderPackDescription",
              children: rF
            }), LF.listing && (0, XF.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, XF.jsx)(lF, {
                to: (0, eF.db)(LF.listing.packId),
                className: "ShaderPackListingLink",
                children: pF("shaderPackListing:openPackPage")
              })
            })]
          }), (0, XF.jsx)(VF.M, {
            disabled: EF,
            onClick: UF,
            children: pF("shaderPack:removePack")
          })]
        }), !yF && !ZF && (0, XF.jsx)(LL, {
          stored: LF,
          t: pF,
          ...uF
        })]
      })
    }
    var ZL = yF(39215);
    const pL = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function uL(FF) {
      const [LF, yF] = (0, EF.useState)(FF);
      return (0, EF.useEffect)((() => {
        function LF() {
          yF(FF())
        }
        return LF(), (0, GF.subscribeShaderPackPresetV2)(LF)
      }), [FF]), LF
    }

    function HL(FF) {
      return null !== FF && void 0 === FF.preset ? FF : null
    }

    function NL(FF) {
      var LF;
      let {
        setApplySettingsCallback: yF
      } = FF;
      const {
        t: QF
      } = (0, UF.H)(), MF = SF(oF()), [wF, aF] = (0, EF.useState)(null), RF = uL(GF.shaderPackPresetV2ShowsLow) && null === wF, fF = uL(GF.shaderPackPresetV2OffersLow), kF = (0, EF.useRef)(!1);
      (0, EF.useEffect)((() => {
        RF && (kF.current = !0)
      }), [RF]);
      const [IF, DF] = (0, EF.useState)(null), [WF, KF] = (0, EF.useState)(null), [cF, mF] = (0, EF.useState)(null), [hF] = (0, EF.useState)(uF.i), [zF, BF] = (0, EF.useState)(!1), [sF, OF] = (0, EF.useState)(!0), [jF, YF] = (0, EF.useState)(!1), xF = (0, VL.e)(), [TF, iF] = (0, EF.useState)(null), {
        loading: dF,
        error: FL,
        setError: NL,
        onFiles: rL
      } = (0, nF.f)((async FF => {
        const LF = await (0, pF.loadPageShaderPackCompiler)();
        if (!LF) return void NL(QF("shaderPack:compilerUnavailable"));
        KF(LF);
        const yF = (0, NF.toStoredShaderPack)(FF, await (0, rF.h)(LF, FF.files));
        await (0, NF.saveShaderPack)(yF, LF) ? (DF(null), aF(yF), AL(wF, yF, LF)) : NL(QF("shaderPack:saveFailed"))
      }));

      function AL(FF, LF, EF) {
        (0, GF.noteShaderPackPresetV2Changed)(),
        function(FF, LF, yF, EF) {
          return yF || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || tF(FF, EF) || tF(LF, EF)
        }(FF, LF, (0, HF.d)(), EF, kF.current) && ((0, HF.h)(), yF(vF.l))
      }
      async function CL(FF, LF) {
        OF(!0), iF(FF), NL(null);
        try {
          await LF()
        } catch (yF) {
          console.error("Failed to change the shader pack", yF), NL(QF("shaderPack:unexpectedError"))
        } finally {
          OF(!1), iF(null)
        }
      }(0, EF.useEffect)((() => {
        let FF = !1;
        return async function() {
          const LF = (0, ZF.hasUsableWebGpuAdapter)(),
            [yF, EF] = await Promise.all([(0, AF.h)(), (0, NF.loadOwnShaderPack)()]);
          if (FF) return;
          aF(yF), DF(EF), YF(!0), OF(!1);
          const VF = null !== yF ? (0, pF.loadPageShaderPackCompiler)() : null,
            UF = await LF;
          if (FF) return;
          mF(UF), UF || (0, ZL.g)().then((LF => {
            FF || BF(LF)
          }));
          const uF = await VF;
          if (FF) return;
          if (KF(uF), null === yF || null === uF) return;
          const HF = await (0, CF.withCurrentPreset)(yF, uF),
            JF = UF && !(0, VL.e)() && (0, NF.shaderPackNeedsCheck)(HF, uF) ? await (0, rF.f)(HF, uF) : HF;
          FF || JF === yF || aF((FF => FF === yF ? JF : FF))
        }().catch((LF => {
          console.error("Failed to load the stored shader pack", LF), FF || NL(QF("shaderPack:unexpectedError"))
        })).finally((() => {
          FF || (OF(!1), YF(!1))
        })), () => {
          FF = !0
        }
      }), []);
      const JL = null !== TF && void 0 !== TF ? TF : sF ? null : qF(wF, RF),
        GL = HL(wF),
        eL = null !== GL && void 0 !== GL ? GL : IF,
        bL = {
          checking: jF,
          webGpuUsable: cF,
          changePending: (0, HF.d)(),
          compiler: WF,
          t: QF
        };
      return (0, XF.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, XF.jsx)("div", {
          className: "ShaderPackIntro",
          children: QF("shaderPack:intro")
        }), (0, XF.jsx)(PF, {
          value: JL,
          onChange: function(FF) {
            const LF = qF(wF, RF);
            FF !== LF && ("custom" === FF && null === IF || (0, EL.reportAnalyticsClick)({
              id: pL[FF],
              value: LF
            }), "custom" !== FF ? function(FF) {
              if ("low" === FF && fF) return CL("low", (async () => {
                if (!await (0, NF.switchShaderPack)(null, WF)) return void NL(QF("shaderPack:saveFailed"));
                (0, GF.noteShaderPackPresetV2BackToArm)();
                const FF = HL(wF);
                null !== FF && DF(FF), aF(null), (0, HF.h)(), yF(vF.l)
              }));
              CL(FF, (async () => {
                let LF = WF,
                  yF = null;
                if ("none" !== FF) {
                  if (LF = await (0, pF.loadPageShaderPackCompiler)(), !LF) return void NL(QF("shaderPack:compilerUnavailable"));
                  KF(LF);
                  const EF = await (0, CF.loadShaderPackPreset)(FF);
                  yF = (0, CF.toStoredPreset)(EF, await (0, rF.h)(LF, EF.files, FF), FF)
                }
                if (!await (0, NF.switchShaderPack)(yF, LF)) return void NL(QF("shaderPack:saveFailed"));
                "low" === FF && (0, JF.noteLowPresetChosen)();
                const EF = HL(wF);
                null !== EF && DF(EF), aF(yF), AL(xF ? null : wF, yF, LF)
              }))
            }(FF) : null !== IF ? CL("custom", (async () => {
              const FF = null !== WF && void 0 !== WF ? WF : await (0, pF.loadPageShaderPackCompiler)();
              KF(FF);
              const LF = await (0, NF.restoreOwnShaderPack)(FF);
              if (null !== LF) {
                if (DF(null), aF(LF), AL(wF, LF, FF), cF && null !== FF && (0, NF.shaderPackNeedsCheck)(LF, FF)) {
                  YF(!0);
                  try {
                    const yF = await (0, rF.f)(LF, FF);
                    aF((FF => FF === LF ? yF : FF))
                  } finally {
                    YF(!1)
                  }
                }
              } else NL(QF("shaderPack:saveFailed"))
            })) : MF(eF._))
          },
          busy: sF || dF,
          presetsDisabled: jF || !0 !== cF,
          lowOffered: fF,
          onlyNone: xF,
          ownPackName: null !== (LF = null === eL || void 0 === eL ? void 0 : eL.manifest.name) && void 0 !== LF ? LF : null,
          t: QF
        }), xF ? (0, XF.jsx)("div", {
          className: "SettingsBoxWarning",
          children: QF(null !== wF ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === cF && !gF(JL, wF, fF) && (0, XF.jsx)("div", {
          className: "SettingsBoxWarning",
          children: QF(hF ? "shaderPack:needsWebGpuDisabledUntilRestart" : zF ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== FL && (0, XF.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [QF("general:error"), ": ", FL]
        }), (0, CF.isShaderPackPreset)(JL) && !xF && (0, XF.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === wF || void 0 === wF ? void 0 : wF.preset) === JL && null === TF ? (0, XF.jsx)(LL, {
            stored: wF,
            ...bL
          }) : RF && null === TF ? (0, XF.jsx)(yL, {
            webGpuUsable: cF,
            changePending: (0, HF.d)(),
            t: QF
          }) : (0, XF.jsx)("div", {
            className: "ShaderPackStatus",
            children: QF("shaderPack:statusChecking")
          })
        }), (0, XF.jsx)(lF, {
          to: eF._,
          className: "ShaderPackBrowseLink",
          children: (0, XF.jsx)(VF.i, {
            className: "ShaderPackBrowseButton",
            children: QF("shaderPackListing:browse")
          })
        }), eL && (0, XF.jsx)(UL, {
          pack: eL,
          keptAside: null === GL,
          removeDisabled: sF || dF,
          cW: function() {
            return CL(null, (async () => {
              if (null === HL(wF)) return await (0, NF.forgetOwnShaderPack)(), void DF(null);
              await (0, NF.removeShaderPack)(), aF(null), AL(xF ? null : wF, null, WF)
            }))
          },
          paused: xF,
          ...bL
        }), (0, XF.jsx)(nF.d, {
          busy: sF || dF || jF,
          disabled: sF || dF || jF || !0 !== cF || xF,
          onFiles: rL,
          footer: ZF.featureFlags.isOwnTopLevelSite && (0, XF.jsx)(bF.e, {
            className: "ShaderPackCategoryHelp"
          })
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
  7848: (FF, LF, yF) => {
    yF.d(LF, {
      $: () => mF,
      B: () => zF,
      E: () => GF,
      I: () => vF,
      J: () => XF,
      K: () => rF,
      M: () => PF,
      Q: () => eF,
      U: () => hF,
      Y: () => cF,
      _: () => ZF,
      c: () => uF,
      db: () => HF,
      g: () => QF,
      gb: () => pF,
      h: () => fF,
      ib: () => WF,
      kb: () => KF,
      l: () => bF,
      lb: () => MF,
      o: () => CF,
      ob: () => kF,
      p: () => AF,
      s: () => nF,
      u: () => JF,
      x: () => IF
    });
    var EF = yF(7857),
      VF = yF(683),
      UF = yF(7029);
    const ZF = "/shader-packs",
      pF = `${ZF}/publish`,
      uF = "/docs/shaders";

    function HF(FF) {
      return `${ZF}/${encodeURIComponent(FF)}`
    }
    let NF = null;

    function rF(FF) {
      NF = {
        path: FF,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function AF() {
      return NF
    }

    function CF() {
      NF = null
    }

    function JF(FF) {
      return FF.playerHasRank("developer") || FF.playerHasRank("admin")
    }
    const GF = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      eF = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function bF(FF, LF) {
      return FF.withFeatures.includes(LF) ? "with" : FF.withoutFeatures.includes(LF) ? "without" : null
    }

    function vF(FF) {
      return null === FF ? "with" : "with" === FF ? "without" : null
    }

    function QF(FF) {
      return "with" === FF ? "only" : null === FF ? "include" : void 0
    }

    function MF(FF, LF) {
      const yF = bF(FF, LF),
        EF = FF => FF.filter((FF => FF !== LF));
      return {
        withFeatures: null === yF ? [...FF.withFeatures, LF] : EF(FF.withFeatures),
        withoutFeatures: "with" === yF ? [...FF.withoutFeatures, LF] : EF(FF.withoutFeatures)
      }
    }
    const wF = "section",
      aF = "sort",
      RF = "filters",
      qF = "q",
      gF = "banned",
      fF = "popular",
      tF = "strict";

    function XF(FF) {
      var LF, yF, VF;
      const ZF = FF.get(wF),
        pF = (null !== (LF = FF.get(RF)) && void 0 !== LF ? LF : tF).split(","),
        uF = FF.get(gF);
      return {
        section: "favourites" === ZF || "mine" === ZF ? ZF : "explore",
        sort: null !== (yF = EF.F.find((LF => LF === FF.get(aF)))) && void 0 !== yF ? yF : fF,
        withFeatures: GF.filter((FF => pF.includes(FF) && !pF.includes(`-${FF}`))),
        withoutFeatures: GF.filter((FF => pF.includes(`-${FF}`))),
        searchQuery: (null === (VF = FF.get(qF)) || void 0 === VF ? void 0 : VF.slice(0, EF.R)) || null,
        pageNumber: (0, UF.f)(FF.get(UF.c)),
        banned: "only" === uF ? "with" : "include" === uF ? null : "without"
      }
    }

    function kF(FF, LF) {
      var yF;
      const EF = DF(LF);
      (0, UF.g)(FF, wF, "explore" === LF.section ? null : LF.section), (0, UF.g)(FF, aF, LF.sort === fF ? null : LF.sort), (0, UF.g)(FF, RF, EF === tF ? null : EF), (0, UF.g)(FF, qF, LF.searchQuery), (0, UF.g)(FF, gF, null !== (yF = QF(LF.banned)) && void 0 !== yF ? yF : null), (0, UF.j)(FF, LF.pageNumber)
    }

    function PF(FF) {
      const LF = new URLSearchParams;
      return kF(LF, {
        section: "explore",
        sort: fF,
        withFeatures: "strict" === FF ? [FF] : [FF, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${ZF}?${LF.toString()}`
    }

    function nF(FF) {
      return DF(FF) === tF
    }

    function IF(FF) {
      return null !== FF.searchQuery || "with" === FF.banned || DF(FF) !== tF
    }

    function DF(FF) {
      return GF.flatMap((LF => {
        const yF = bF(FF, LF);
        return "with" === yF ? [LF] : "without" === yF ? [`-${LF}`] : []
      })).join(",")
    }
    const WF = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      KF = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function cF(FF) {
      return Math.round(100 * Math.max(0, 1 - 1 / FF))
    }

    function mF(FF, LF, yF, VF) {
      const UF = [];
      FF.isBanned && UF.push({
        tone: "warning",
        text: VF("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: ZF
      } = FF;
      if (null === FF.brokenError || ZF && !ZF.error || UF.push({
          tone: "warning",
          text: VF("shaderPackListing:ownerBroken"),
          detail: FF.brokenError
        }), null !== ZF && void 0 !== ZF && ZF.error) UF.push({
        tone: "warning",
        text: VF(LF ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, EF.m)(ZF.error) ? null : ZF.error
      });
      else if (ZF) {
        const FF = null === ZF.renderNotBefore ? 0 : ZF.renderNotBefore - yF,
          EF = String(Math.ceil(FF / 6e4)),
          pF = VF(LF ? FF > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : FF > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: EF
          });
        UF.push({
          tone: "info",
          text: pF,
          detail: null
        })
      }
      return FF.listed || UF.push({
        tone: "info",
        text: VF("shaderPackListing:ownerUnlisted"),
        detail: null
      }), UF
    }

    function hF(FF) {
      return Math.max(1, Math.round(FF / 1024))
    }

    function zF(FF, LF, yF) {
      return FF instanceof VF.d && FF.errorMessageForUser ? FF.errorMessageForUser : LF(yF)
    }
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
  7857: (FF, LF, yF) => {
    yF.d(LF, {
      D: () => aF,
      F: () => UF,
      I: () => pF,
      K: () => ZF,
      L: () => EF,
      P: () => AF,
      R: () => NF,
      T: () => wF,
      V: () => rF,
      X: () => HF,
      e: () => GF,
      f: () => bF,
      h: () => eF,
      l: () => CF,
      m: () => MF,
      q: () => JF,
      u: () => RF,
      v: () => uF,
      z: () => VF
    });
    const EF = ["forest", "desert", "water", "night", "cave"];
    const VF = {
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
      UF = ["popular", "updated", "newest"],
      ZF = 3,
      pF = 32,
      uF = 300;

    function HF(FF, LF) {
      return FF.slice(0, LF).replace(/[\uD800-\uDBFF]$/, "")
    }
    const NF = 64,
      rF = 512,
      AF = 18e5;

    function CF(FF) {
      const LF = FF,
        yF = null === LF || void 0 === LF ? void 0 : LF.files;
      return "number" === typeof(null === LF || void 0 === LF ? void 0 : LF.apiVersion) && "string" === typeof LF.name && (null === LF.author || "string" === typeof LF.author) && (void 0 === LF.keepCircleShadows || "boolean" === typeof LF.keepCircleShadows) && "object" === typeof yF && null !== yF && Object.values(yF).every((FF => "string" === typeof FF))
    }

    function JF(FF, LF) {
      return {
        apiVersion: LF.apiVersion,
        name: FF.name,
        author: FF.ownerName,
        description: FF.description || null,
        keepCircleShadows: !0 === LF.keepCircleShadows
      }
    }
    const GF = "Bloxdhub",
      eF = "https://bloxdhub.com/shaders";

    function bF(FF) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(FF)}`
    }
    const vF = "Screenshot generation failed.",
      QF = "Its screenshots couldn't be generated:";

    function MF(FF) {
      var LF;
      return FF === vF || null !== (LF = null === FF || void 0 === FF ? void 0 : FF.startsWith(QF)) && void 0 !== LF && LF
    }

    function wF(FF, LF) {
      return `shaderPacks/${FF}/${LF}.json`
    }

    function aF(FF, LF, yF, EF) {
      return null === LF.renderId ? RF(FF, LF.baselineVersion, yF, EF) : `${FF}/${function(FF,LF,yF,EF){return`shaderPacks/${FF}/${LF}/${yF}-${EF}.webp`}(LF.packId,LF.renderId,yF,EF)}`
    }

    function RF(FF, LF, yF, EF) {
      return `${FF}/${function(FF,LF,yF){return`shaderPacks/baseline/${FF}/${LF}-${yF}.webp`}(LF,yF,EF)}`
    }
  }
};
Object.freeze(modules);
for (const FF in modules) Object.freeze(modules[FF]);