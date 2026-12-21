export const id = 134;
export const ids = [134];
export const modules = {
  44109: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      ShaderPackCategory: () => Cm
    });
    var uE = XE(86),
      OE = XE(1991),
      pE = XE(1530),
      lE = XE(129),
      UE = XE(10098),
      DE = XE(1048),
      qE = XE(5758),
      CE = XE(10127),
      IE = XE(10115),
      cE = XE(5777),
      LE = XE(10120),
      ME = XE(5782),
      eE = XE(5801),
      AE = XE(7930),
      PE = XE(10135),
      oE = XE(10156),
      JE = XE(5044),
      TE = XE(8089),
      yE = XE(5735),
      bE = XE(5741);
    const HE = ["none", ...LE.SHADER_PACK_PRESETS, "custom"];

    function hE(EE, mE) {
      return null === EE && mE ? "low" : function(EE) {
        return null === EE ? "none" : (0, LE.isShaderPackPreset)(EE.preset) ? EE.preset : "custom"
      }(EE)
    }

    function jE(EE, mE, XE) {
      return "low" === EE && bE.e && (XE || null !== mE && (0, bE.h)(mE))
    }

    function zE(EE, mE) {
      return EE ? "checking" : !1 === mE ? "noWebGpu" : "unchecked"
    }

    function QE(EE, mE) {
      const XE = (0, CE.storedPackOutcome)(EE, mE);
      return "none" !== XE.kind || "noCompiler" === XE.reason || "presetOff" === XE.reason && null !== EE && null !== mE && (0, CE.shaderPackNeedsCheck)(EE, mE)
    }
    var SE = XE(1412);
    const iE = {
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

    function sE(EE) {
      let {
        value: mE,
        onChange: XE,
        busy: uE,
        presetsDisabled: OE,
        lowOffered: pE = !1,
        onlyNone: lE,
        ownPackName: UE,
        t: DE
      } = EE;
      const qE = HE.map((EE => {
        const mE = iE[EE];
        return {
          value: EE,
          label: (0, SE.jsxs)(SE.Fragment, {
            children: [(0, SE.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: DE(mE.title)
            }), (0, SE.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === EE && null !== UE ? (0, TE.h)(DE, "shaderPack:customSubtitlePack", {
                name: UE
              }) : DE(mE.subtitle)
            })]
          }),
          disabled: uE || lE && "none" !== EE || (0, LE.isShaderPackPreset)(EE) && OE && !("low" === EE && pE)
        }
      }));
      return (0, SE.jsx)(JE.c, {
        className: "ShaderPackChoices",
        options: qE,
        value: mE,
        onChange: XE,
        ariaLabel: DE("settingsMenu:shaderPack")
      })
    }
    var RE = XE(10083),
      BE = XE(2059),
      fE = XE(2050),
      KE = XE(25),
      gE = XE(2630),
      WE = XE(2200),
      xE = XE(1394),
      NE = XE(1401),
      FE = XE(140),
      wE = XE(39062);

    function GE() {
      const {
        gameState: EE
      } = (0, KE.m)(["gameState"]);
      return "landingPage" === EE || "studio" === EE ? "inPlace" : lE.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function vE() {
      const {
        pathname: EE,
        search: mE
      } = (0, BE.w)();
      return function() {
        let {
          returnPath: XE = `${EE}${mE}`,
          leavesGame: uE = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, AE.M)(XE, !uE && (0, NE.o)(xE.f.stack())), (0, WE.k)()
      }
    }

    function nE(EE) {
      const mE = vE(),
        XE = (0, fE.useNavigatePreserveSearch)(),
        OE = (0, uE.useRef)(!1);
      return uE => {
        if ("newTab" !== EE) return "inPlace" === EE ? (mE(), void XE(uE)) : void(OE.current || (OE.current = !0, async function() {
          const EE = "shaderPackListing:leaveGameToBrowse";
          return gE.gameBridge.latest("connectedGame").replay ? (0, wE.c)(EE) : (0, wE.d)(EE)
        }().then((EE => {
          EE && (mE({
            returnPath: "/",
            leavesGame: !0
          }), XE(uE))
        })).finally((() => {
          OE.current = !1
        }))));
        window.open(FE.currentUrl.mergeSearchParamsInto(uE), "_blank", "noopener")
      }
    }

    function VE(EE) {
      let {
        to: mE,
        className: XE,
        children: uE
      } = EE;
      const OE = GE(),
        pE = vE(),
        lE = nE(OE);
      return "leaveGame" === OE ? (0, SE.jsx)("a", {
        className: XE,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          lE(mE)
        },
        onKeyDown: EE => {
          "Enter" === EE.key && EE.target === EE.currentTarget && (EE.preventDefault(), lE(mE))
        },
        children: uE
      }) : (0, SE.jsx)(fE.LinkPreserveSearch, {
        to: mE,
        className: XE,
        target: "newTab" === OE ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === OE && pE()
        },
        children: uE
      })
    }
    var YE = XE(1392),
      kE = XE.n(YE),
      rE = XE(5766),
      ZE = XE(1897),
      dE = XE(10079);
    const aE = {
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
      tE = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function Em(EE, mE, XE) {
      const uE = void 0 !== mE.preset ? tE[EE] : void 0;
      return void 0 !== uE ? uE : "failed" === EE && XE ? "shaderPack:notThisBrowser" : "failedRecheck" === EE && mE.listing ? "shaderPack:statusFailedRecheckListed" : aE[EE]
    }

    function mm(EE) {
      var mE, XE;
      let {
        stored: uE,
        checking: OE,
        webGpuUsable: pE,
        changePending: lE,
        compiler: UE,
        t: DE
      } = EE;
      const qE = function(EE, mE, XE, uE, OE) {
          const pE = (0, CE.storedPackOutcome)(EE, OE);
          return "none" === pE.kind ? "noCompiler" === pE.reason ? mE ? "checking" : "noCompiler" : "presetOff" === pE.reason ? (0, CE.shaderPackNeedsCheck)(EE, OE) ? zE(mE, XE) : "failedRecheck" : "otherApiVersion" === pE.reason ? "wrongApiVersion" : "failed" : (0, yE.t)() ? "harnessBuild" : "blocked" === pE.kind ? (0, CE.shaderPackNeedsCheck)(EE, OE) ? zE(mE, XE) : "failedRecheck" : !1 !== XE || bE.e && (0, bE.h)(EE) ? uE ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(uE, OE, pE, lE, UE),
        cE = "failed" === qE || "failedRecheck" === qE,
        LE = cE || "wrongApiVersion" === qE || "noCompiler" === qE,
        ME = "ready" === qE || "readyAfterReload" === qE,
        eE = ME ? uE.validation.offInStrict : [],
        AE = cE ? (0, IE.e)(uE.validation) : null,
        PE = null !== (mE = null === AE || void 0 === AE ? void 0 : AE.warnings) && void 0 !== mE ? mE : ME && null !== (XE = uE.validation.warnings) && void 0 !== XE ? XE : [];
      return (0, SE.jsxs)(SE.Fragment, {
        children: [(0, SE.jsxs)("div", {
          className: kE()("ShaderPackStatus", {
            Ready: "ready" === qE,
            Failed: LE
          }),
          children: ["ready" === qE && (0, SE.jsx)(ZE.d, {
            name: "circle-check"
          }), LE && (0, SE.jsx)(ZE.d, {
            name: "triangle-exclamation"
          }), "harnessBuild" === qE ? (0, yE.f)() : DE(Em(qE, uE, !0 === (null === AE || void 0 === AE ? void 0 : AE.forWarnings)), {
            packVersion: String(uE.manifest.apiVersion),
            version: String(rE.d)
          })]
        }), AE && (0, SE.jsx)(dE.c, {
          diagnostics: AE.errors,
          more: uE.validation.moreErrors,
          t: DE
        }), (0, SE.jsx)(dE.f, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: eE,
          t: DE
        }), (0, SE.jsx)(dE.f, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: PE,
          t: DE
        })]
      })
    }

    function Xm(EE) {
      let {
        webGpuUsable: mE,
        changePending: XE,
        t: uE
      } = EE;
      const OE = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== EE || bE.e ? mE ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(mE, XE);
      return (0, SE.jsxs)("div", {
        className: kE()("ShaderPackStatus", {
          Ready: "ready" === OE
        }),
        children: ["ready" === OE && (0, SE.jsx)(ZE.d, {
          name: "circle-check"
        }), uE(aE[OE])]
      })
    }
    var um = XE(2018),
      Om = XE(1118);

    function pm(EE) {
      let {
        pack: mE,
        keptAside: XE,
        removeDisabled: uE,
        dF: pE,
        paused: lE,
        t: UE,
        ...DE
      } = EE;
      const {
        name: qE,
        author: CE,
        description: IE
      } = mE.manifest;
      return (0, SE.jsxs)("div", {
        className: kE()("SettingBox ShaderPackSummary", {
          KeptAside: XE
        }),
        children: [(0, SE.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, SE.jsxs)("div", {
            children: [(0, SE.jsx)("div", {
              className: "ShaderPackName",
              children: qE
            }), CE && (0, SE.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, TE.h)(UE, "shaderPack:byAuthor", {
                author: CE
              })
            }), IE && (0, SE.jsx)("div", {
              className: "ShaderPackDescription",
              children: IE
            }), mE.listing && (0, SE.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, SE.jsx)(VE, {
                to: (0, AE.ab)(mE.listing.packId),
                className: "ShaderPackListingLink",
                children: UE("shaderPackListing:openPackPage")
              })
            })]
          }), (0, SE.jsx)(OE.Q, {
            disabled: uE,
            onClick: pE,
            children: UE("shaderPack:removePack")
          })]
        }), !XE && !lE && (0, SE.jsx)(mm, {
          stored: mE,
          t: UE,
          ...DE
        })]
      })
    }
    var lm = XE(38755);
    const Um = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function Dm(EE) {
      const [mE, XE] = (0, uE.useState)(EE);
      return (0, uE.useEffect)((() => {
        function mE() {
          XE(EE())
        }
        return mE(), (0, eE.subscribeShaderPackPresetV2)(mE)
      }), [EE]), mE
    }

    function qm(EE) {
      return null !== EE && void 0 === EE.preset ? EE : null
    }

    function Cm(EE) {
      var mE;
      let {
        setApplySettingsCallback: XE
      } = EE;
      const {
        t: JE
      } = (0, pE.F)(), TE = nE(GE()), [yE, bE] = (0, uE.useState)(null), HE = Dm(eE.shaderPackPresetV2ShowsLow) && null === yE, zE = Dm(eE.shaderPackPresetV2OffersLow), iE = (0, uE.useRef)(!1);
      (0, uE.useEffect)((() => {
        HE && (iE.current = !0)
      }), [HE]);
      const [BE, fE] = (0, uE.useState)(null), [KE, gE] = (0, uE.useState)(null), [WE, xE] = (0, uE.useState)(null), [NE] = (0, uE.useState)(DE.j), [FE, wE] = (0, uE.useState)(!1), [vE, YE] = (0, uE.useState)(!0), [kE, rE] = (0, uE.useState)(!1), ZE = (0, Om.d)(), [dE, aE] = (0, uE.useState)(null), {
        loading: tE,
        error: Em,
        setError: Cm,
        onFiles: Im
      } = (0, RE.h)((async EE => {
        const mE = await (0, UE.loadPageShaderPackCompiler)();
        if (!mE) return void Cm(JE("shaderPack:compilerUnavailable"));
        gE(mE);
        const XE = (0, CE.toStoredShaderPack)(EE, await (0, IE.m)(mE, EE.files));
        await (0, CE.saveShaderPack)(XE, mE) ? (fE(null), bE(XE), cm(yE, XE, mE)) : Cm(JE("shaderPack:saveFailed"))
      }));

      function cm(EE, mE, uE) {
        (0, eE.noteShaderPackPresetV2Changed)(),
        function(EE, mE, XE, uE) {
          return XE || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || QE(EE, uE) || QE(mE, uE)
        }(EE, mE, (0, qE.e)(), uE, iE.current) && ((0, qE.i)(), XE(oE.m))
      }
      async function Lm(EE, mE) {
        YE(!0), aE(EE), Cm(null);
        try {
          await mE()
        } catch (XE) {
          console.error("Failed to change the shader pack", XE), Cm(JE("shaderPack:unexpectedError"))
        } finally {
          YE(!1), aE(null)
        }
      }(0, uE.useEffect)((() => {
        let EE = !1;
        return async function() {
          const mE = (0, lE.hasUsableWebGpuAdapter)(),
            [XE, uE] = await Promise.all([(0, cE.e)(), (0, CE.loadOwnShaderPack)()]);
          if (EE) return;
          bE(XE), fE(uE), rE(!0), YE(!1);
          const OE = null !== XE ? (0, UE.loadPageShaderPackCompiler)() : null,
            pE = await mE;
          if (EE) return;
          xE(pE), pE || (0, lm.i)().then((mE => {
            EE || wE(mE)
          }));
          const DE = await OE;
          if (EE) return;
          if (gE(DE), null === XE || null === DE) return;
          const qE = await (0, LE.withCurrentPreset)(XE, DE),
            ME = pE && !(0, Om.d)() && (0, CE.shaderPackNeedsCheck)(qE, DE) ? await (0, IE.i)(qE, DE) : qE;
          EE || ME === XE || bE((EE => EE === XE ? ME : EE))
        }().catch((mE => {
          console.error("Failed to load the stored shader pack", mE), EE || Cm(JE("shaderPack:unexpectedError"))
        })).finally((() => {
          EE || (YE(!1), rE(!1))
        })), () => {
          EE = !0
        }
      }), []);
      const Mm = null !== dE && void 0 !== dE ? dE : vE ? null : hE(yE, HE),
        em = qm(yE),
        Am = null !== em && void 0 !== em ? em : BE,
        Pm = {
          checking: kE,
          webGpuUsable: WE,
          changePending: (0, qE.e)(),
          compiler: KE,
          t: JE
        };
      return (0, SE.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, SE.jsx)("div", {
          className: "ShaderPackIntro",
          children: JE("shaderPack:intro")
        }), (0, SE.jsx)(sE, {
          value: Mm,
          onChange: function(EE) {
            const mE = hE(yE, HE);
            EE !== mE && ("custom" === EE && null === BE || (0, um.reportAnalyticsClick)({
              id: Um[EE],
              value: mE
            }), "custom" !== EE ? function(EE) {
              if ("low" === EE && zE) return Lm("low", (async () => {
                if (!await (0, CE.switchShaderPack)(null, KE)) return void Cm(JE("shaderPack:saveFailed"));
                (0, eE.noteShaderPackPresetV2BackToArm)();
                const EE = qm(yE);
                null !== EE && fE(EE), bE(null), (0, qE.i)(), XE(oE.m)
              }));
              Lm(EE, (async () => {
                let mE = KE,
                  XE = null;
                if ("none" !== EE) {
                  if (mE = await (0, UE.loadPageShaderPackCompiler)(), !mE) return void Cm(JE("shaderPack:compilerUnavailable"));
                  gE(mE);
                  const uE = await (0, LE.loadShaderPackPreset)(EE);
                  XE = (0, LE.toStoredPreset)(uE, await (0, IE.m)(mE, uE.files, EE), EE)
                }
                if (!await (0, CE.switchShaderPack)(XE, mE)) return void Cm(JE("shaderPack:saveFailed"));
                "low" === EE && (0, ME.noteLowPresetChosen)();
                const uE = qm(yE);
                null !== uE && fE(uE), bE(XE), cm(ZE ? null : yE, XE, mE)
              }))
            }(EE) : null !== BE ? Lm("custom", (async () => {
              const EE = null !== KE && void 0 !== KE ? KE : await (0, UE.loadPageShaderPackCompiler)();
              gE(EE);
              const mE = await (0, CE.restoreOwnShaderPack)(EE);
              if (null !== mE) {
                if (fE(null), bE(mE), cm(yE, mE, EE), WE && null !== EE && (0, CE.shaderPackNeedsCheck)(mE, EE)) {
                  rE(!0);
                  try {
                    const XE = await (0, IE.i)(mE, EE);
                    bE((EE => EE === mE ? XE : EE))
                  } finally {
                    rE(!1)
                  }
                }
              } else Cm(JE("shaderPack:saveFailed"))
            })) : TE(AE.X))
          },
          busy: vE || tE,
          presetsDisabled: kE || !0 !== WE,
          lowOffered: zE,
          onlyNone: ZE,
          ownPackName: null !== (mE = null === Am || void 0 === Am ? void 0 : Am.manifest.name) && void 0 !== mE ? mE : null,
          t: JE
        }), ZE ? (0, SE.jsx)("div", {
          className: "SettingsBoxWarning",
          children: JE(null !== yE ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === WE && !jE(Mm, yE, zE) && (0, SE.jsx)("div", {
          className: "SettingsBoxWarning",
          children: JE(NE ? "shaderPack:needsWebGpuDisabledUntilRestart" : FE ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== Em && (0, SE.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [JE("general:error"), ": ", Em]
        }), (0, LE.isShaderPackPreset)(Mm) && !ZE && (0, SE.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === yE || void 0 === yE ? void 0 : yE.preset) === Mm && null === dE ? (0, SE.jsx)(mm, {
            stored: yE,
            ...Pm
          }) : HE && null === dE ? (0, SE.jsx)(Xm, {
            webGpuUsable: WE,
            changePending: (0, qE.e)(),
            t: JE
          }) : (0, SE.jsx)("div", {
            className: "ShaderPackStatus",
            children: JE("shaderPack:statusChecking")
          })
        }), (0, SE.jsx)(VE, {
          to: AE.X,
          className: "ShaderPackBrowseLink",
          children: (0, SE.jsx)(OE.o, {
            className: "ShaderPackBrowseButton",
            children: JE("shaderPackListing:browse")
          })
        }), Am && (0, SE.jsx)(pm, {
          pack: Am,
          keptAside: null === em,
          removeDisabled: vE || tE,
          dF: function() {
            return Lm(null, (async () => {
              if (null === qm(yE)) return await (0, CE.forgetOwnShaderPack)(), void fE(null);
              await (0, CE.removeShaderPack)(), bE(null), cm(ZE ? null : yE, null, KE)
            }))
          },
          paused: ZE,
          ...Pm
        }), (0, SE.jsx)(RE.d, {
          busy: vE || tE || kE,
          disabled: vE || tE || kE || !0 !== WE || ZE,
          onFiles: Im,
          footer: lE.featureFlags.isOwnTopLevelSite && (0, SE.jsx)(PE.e, {
            className: "ShaderPackCategoryHelp"
          })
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
  7930: (EE, mE, XE) => {
    XE.d(mE, {
      $: () => xE,
      B: () => FE,
      F: () => eE,
      G: () => oE,
      K: () => SE,
      M: () => IE,
      Q: () => sE,
      T: () => AE,
      V: () => NE,
      W: () => WE,
      X: () => lE,
      ab: () => qE,
      cb: () => UE,
      db: () => KE,
      e: () => DE,
      eb: () => gE,
      fb: () => TE,
      g: () => JE,
      gb: () => iE,
      j: () => zE,
      l: () => PE,
      p: () => LE,
      r: () => cE,
      s: () => RE,
      v: () => ME,
      x: () => BE
    });
    var uE = XE(7934),
      OE = XE(739),
      pE = XE(7054);
    const lE = "/shader-packs",
      UE = `${lE}/publish`,
      DE = "/docs/shaders";

    function qE(EE) {
      return `${lE}/${encodeURIComponent(EE)}`
    }
    let CE = null;

    function IE(EE) {
      CE = {
        path: EE,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function cE() {
      return CE
    }

    function LE() {
      CE = null
    }

    function ME(EE) {
      return EE.playerHasRank("developer") || EE.playerHasRank("admin")
    }
    const eE = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      AE = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function PE(EE, mE) {
      return EE.withFeatures.includes(mE) ? "with" : EE.withoutFeatures.includes(mE) ? "without" : null
    }

    function oE(EE) {
      return null === EE ? "with" : "with" === EE ? "without" : null
    }

    function JE(EE) {
      return "with" === EE ? "only" : null === EE ? "include" : void 0
    }

    function TE(EE, mE) {
      const XE = PE(EE, mE),
        uE = EE => EE.filter((EE => EE !== mE));
      return {
        withFeatures: null === XE ? [...EE.withFeatures, mE] : uE(EE.withFeatures),
        withoutFeatures: "with" === XE ? [...EE.withoutFeatures, mE] : uE(EE.withoutFeatures)
      }
    }
    const yE = "section",
      bE = "sort",
      HE = "filters",
      hE = "q",
      jE = "banned",
      zE = "popular",
      QE = "strict";

    function SE(EE) {
      var mE, XE, OE;
      const lE = EE.get(yE),
        UE = (null !== (mE = EE.get(HE)) && void 0 !== mE ? mE : QE).split(","),
        DE = EE.get(jE);
      return {
        section: "favourites" === lE || "mine" === lE ? lE : "explore",
        sort: null !== (XE = uE.w.find((mE => mE === EE.get(bE)))) && void 0 !== XE ? XE : zE,
        withFeatures: eE.filter((EE => UE.includes(EE) && !UE.includes(`-${EE}`))),
        withoutFeatures: eE.filter((EE => UE.includes(`-${EE}`))),
        searchQuery: (null === (OE = EE.get(hE)) || void 0 === OE ? void 0 : OE.slice(0, uE.J)) || null,
        pageNumber: (0, pE.e)(EE.get(pE.b)),
        banned: "only" === DE ? "with" : "include" === DE ? null : "without"
      }
    }

    function iE(EE, mE) {
      var XE;
      const uE = fE(mE);
      (0, pE.f)(EE, yE, "explore" === mE.section ? null : mE.section), (0, pE.f)(EE, bE, mE.sort === zE ? null : mE.sort), (0, pE.f)(EE, HE, uE === QE ? null : uE), (0, pE.f)(EE, hE, mE.searchQuery), (0, pE.f)(EE, jE, null !== (XE = JE(mE.banned)) && void 0 !== XE ? XE : null), (0, pE.i)(EE, mE.pageNumber)
    }

    function sE(EE) {
      const mE = new URLSearchParams;
      return iE(mE, {
        section: "explore",
        sort: zE,
        withFeatures: "strict" === EE ? [EE] : [EE, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${lE}?${mE.toString()}`
    }

    function RE(EE) {
      return fE(EE) === QE
    }

    function BE(EE) {
      return null !== EE.searchQuery || "with" === EE.banned || fE(EE) !== QE
    }

    function fE(EE) {
      return eE.flatMap((mE => {
        const XE = PE(EE, mE);
        return "with" === XE ? [mE] : "without" === XE ? [`-${mE}`] : []
      })).join(",")
    }
    const KE = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      gE = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function WE(EE) {
      return Math.round(100 * Math.max(0, 1 - 1 / EE))
    }

    function xE(EE, mE, XE, OE) {
      const pE = [];
      EE.isBanned && pE.push({
        tone: "warning",
        text: OE("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: lE
      } = EE;
      if (null === EE.brokenError || lE && !lE.error || pE.push({
          tone: "warning",
          text: OE("shaderPackListing:ownerBroken"),
          detail: EE.brokenError
        }), null !== lE && void 0 !== lE && lE.error) pE.push({
        tone: "warning",
        text: OE(mE ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, uE.i)(lE.error) ? null : lE.error
      });
      else if (lE) {
        const EE = null === lE.renderNotBefore ? 0 : lE.renderNotBefore - XE,
          uE = String(Math.ceil(EE / 6e4)),
          UE = OE(mE ? EE > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : EE > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: uE
          });
        pE.push({
          tone: "info",
          text: UE,
          detail: null
        })
      }
      return EE.listed || pE.push({
        tone: "info",
        text: OE("shaderPackListing:ownerUnlisted"),
        detail: null
      }), pE
    }

    function NE(EE) {
      return Math.max(1, Math.round(EE / 1024))
    }

    function FE(EE, mE, XE) {
      return EE instanceof OE.d && EE.errorMessageForUser ? EE.errorMessageForUser : mE(XE)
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
  },
  7934: (EE, mE, XE) => {
    XE.d(mE, {
      B: () => lE,
      E: () => uE,
      H: () => cE,
      J: () => CE,
      N: () => yE,
      Q: () => IE,
      R: () => qE,
      c: () => eE,
      e: () => PE,
      f: () => AE,
      h: () => LE,
      i: () => TE,
      j: () => ME,
      l: () => HE,
      n: () => DE,
      r: () => OE,
      u: () => bE,
      w: () => pE,
      z: () => UE
    });
    const uE = ["forest", "desert", "water", "night", "cave"];
    const OE = {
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
      pE = ["popular", "updated", "newest"],
      lE = 3,
      UE = 32,
      DE = 300;

    function qE(EE, mE) {
      return EE.slice(0, mE).replace(/[\uD800-\uDBFF]$/, "")
    }
    const CE = 64,
      IE = 512,
      cE = 18e5;

    function LE(EE) {
      const mE = EE,
        XE = null === mE || void 0 === mE ? void 0 : mE.files;
      return "number" === typeof(null === mE || void 0 === mE ? void 0 : mE.apiVersion) && "string" === typeof mE.name && (null === mE.author || "string" === typeof mE.author) && (void 0 === mE.keepCircleShadows || "boolean" === typeof mE.keepCircleShadows) && "object" === typeof XE && null !== XE && Object.values(XE).every((EE => "string" === typeof EE))
    }

    function ME(EE, mE) {
      return {
        apiVersion: mE.apiVersion,
        name: EE.name,
        author: EE.ownerName,
        description: EE.description || null,
        keepCircleShadows: !0 === mE.keepCircleShadows
      }
    }
    const eE = "Bloxdhub",
      AE = "https://bloxdhub.com/shaders";

    function PE(EE) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(EE)}`
    }
    const oE = "Screenshot generation failed.",
      JE = "Its screenshots couldn't be generated:";

    function TE(EE) {
      var mE;
      return EE === oE || null !== (mE = null === EE || void 0 === EE ? void 0 : EE.startsWith(JE)) && void 0 !== mE && mE
    }

    function yE(EE, mE) {
      return `shaderPacks/${EE}/${mE}.json`
    }

    function bE(EE, mE, XE, uE) {
      return null === mE.renderId ? HE(EE, mE.baselineVersion, XE, uE) : `${EE}/${function(EE,mE,XE,uE){return`shaderPacks/${EE}/${mE}/${XE}-${uE}.webp`}(mE.packId,mE.renderId,XE,uE)}`
    }

    function HE(EE, mE, XE, uE) {
      return `${EE}/${function(EE,mE,XE){return`shaderPacks/baseline/${EE}/${mE}-${XE}.webp`}(mE,XE,uE)}`
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);