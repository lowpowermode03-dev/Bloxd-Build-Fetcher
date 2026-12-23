export const id = 138;
export const ids = [138, 202];
export const modules = {
  44575: (VV, GV, FV) => {
    FV.r(GV), FV.d(GV, {
      ShaderPackCategory: () => dG
    });
    var kV = FV(76),
      iV = FV(1979),
      lV = FV(1565),
      fV = FV(116),
      KV = FV(10375),
      yV = FV(1035),
      IV = FV(5846),
      dV = FV(10411),
      XV = FV(10405),
      MV = FV(10419),
      LV = FV(10409),
      jV = FV(5822),
      RV = FV(5860),
      eV = FV(7957),
      gV = FV(10423),
      YV = FV(10440),
      wV = FV(5086),
      oV = FV(8115),
      OV = FV(5841),
      tV = FV(5868);
    const qV = ["none", ...LV.SHADER_PACK_PRESETS, "custom"];

    function AV(VV, GV) {
      return null === VV && GV ? "low" : function(VV) {
        return null === VV ? "none" : (0, LV.isShaderPackPreset)(VV.preset) ? VV.preset : "custom"
      }(VV)
    }

    function TV(VV, GV, FV) {
      return "low" === VV && tV.h && (FV || null !== GV && (0, tV.p)(GV))
    }

    function cV(VV, GV) {
      return VV ? "checking" : !1 === GV ? "noWebGpu" : "unchecked"
    }

    function pV(VV, GV) {
      const FV = (0, dV.storedPackOutcome)(VV, GV);
      return "none" !== FV.kind || "noCompiler" === FV.reason || "presetOff" === FV.reason && null !== VV && null !== GV && (0, dV.shaderPackNeedsCheck)(VV, GV)
    }
    var aV = FV(1444);
    const BV = {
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

    function mV(VV) {
      let {
        value: GV,
        onChange: FV,
        busy: kV,
        presetsDisabled: iV,
        lowOffered: lV = !1,
        onlyNone: fV,
        ownPackName: KV,
        t: yV
      } = VV;
      const IV = qV.map((VV => {
        const GV = BV[VV];
        return {
          value: VV,
          label: (0, aV.jsxs)(aV.Fragment, {
            children: [(0, aV.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: yV(GV.title)
            }), (0, aV.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === VV && null !== KV ? (0, oV.f)(yV, "shaderPack:customSubtitlePack", {
                name: KV
              }) : yV(GV.subtitle)
            })]
          }),
          disabled: kV || fV && "none" !== VV || (0, LV.isShaderPackPreset)(VV) && iV && !("low" === VV && lV)
        }
      }));
      return (0, aV.jsx)(wV.c, {
        className: "ShaderPackChoices",
        options: IV,
        value: GV,
        onChange: FV,
        ariaLabel: yV("settingsMenu:shaderPack")
      })
    }
    var DV = FV(10369),
      CV = FV(2054),
      UV = FV(2043),
      JV = FV(21),
      EV = FV(2645),
      uV = FV(2208),
      rV = FV(1422),
      ZV = FV(1428),
      WV = FV(130),
      vV = FV(10231);

    function SV() {
      const {
        gameState: VV
      } = (0, JV.l)(["gameState"]);
      return "landingPage" === VV || "studio" === VV ? "inPlace" : fV.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function PV() {
      const {
        pathname: VV,
        search: GV
      } = (0, CV.o)();
      return function() {
        let {
          returnPath: FV = `${VV}${GV}`,
          leavesGame: kV = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, eV.D)(FV, !kV && (0, ZV.n)(rV.f.stack())), (0, uV.g)()
      }
    }

    function HV(VV) {
      const GV = PV(),
        FV = (0, UV.useNavigatePreserveSearch)(),
        iV = (0, kV.useRef)(!1);
      return kV => {
        if ("newTab" !== VV) return "inPlace" === VV ? (GV(), void FV(kV)) : void(iV.current || (iV.current = !0, async function() {
          const VV = "shaderPackListing:leaveGameToBrowse";
          return EV.gameBridge.latest("connectedGame").replay ? (0, vV.e)(VV) : (0, vV.i)(VV)
        }().then((VV => {
          VV && (GV({
            returnPath: "/",
            leavesGame: !0
          }), FV(kV))
        })).finally((() => {
          iV.current = !1
        }))));
        window.open(WV.currentUrl.mergeSearchParamsInto(kV), "_blank", "noopener")
      }
    }

    function nV(VV) {
      let {
        to: GV,
        className: FV,
        children: kV
      } = VV;
      const iV = SV(),
        lV = PV(),
        fV = HV(iV);
      return "leaveGame" === iV ? (0, aV.jsx)("a", {
        className: FV,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          fV(GV)
        },
        onKeyDown: VV => {
          "Enter" === VV.key && VV.target === VV.currentTarget && (VV.preventDefault(), fV(GV))
        },
        children: kV
      }) : (0, aV.jsx)(UV.LinkPreserveSearch, {
        to: GV,
        className: FV,
        target: "newTab" === iV ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === iV && lV()
        },
        children: kV
      })
    }
    var xV = FV(1414),
      sV = FV.n(xV),
      NV = FV(8120),
      zV = FV(1897),
      bV = FV(10360);
    const hV = {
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
      QV = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function VG(VV, GV, FV) {
      const kV = void 0 !== GV.preset ? QV[VV] : void 0;
      return void 0 !== kV ? kV : "failed" === VV && FV ? "shaderPack:notThisBrowser" : "failedRecheck" === VV && GV.listing ? "shaderPack:statusFailedRecheckListed" : hV[VV]
    }

    function GG(VV) {
      var GV, FV;
      let {
        stored: kV,
        checking: iV,
        webGpuUsable: lV,
        changePending: fV,
        compiler: KV,
        t: yV
      } = VV;
      const IV = function(VV, GV, FV, kV, iV) {
          const lV = (0, dV.storedPackOutcome)(VV, iV);
          return "none" === lV.kind ? "noCompiler" === lV.reason ? GV ? "checking" : "noCompiler" : "presetOff" === lV.reason ? (0, dV.shaderPackNeedsCheck)(VV, iV) ? cV(GV, FV) : "failedRecheck" : "otherApiVersion" === lV.reason ? "wrongApiVersion" : "failed" : (0, OV.t)() ? "harnessBuild" : "blocked" === lV.kind ? (0, dV.shaderPackNeedsCheck)(VV, iV) ? cV(GV, FV) : "failedRecheck" : !1 !== FV || tV.h && (0, tV.p)(VV) ? kV ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(kV, iV, lV, fV, KV),
        MV = "failed" === IV || "failedRecheck" === IV,
        LV = MV || "wrongApiVersion" === IV || "noCompiler" === IV,
        jV = "ready" === IV || "readyAfterReload" === IV,
        RV = jV ? kV.validation.offInStrict : [],
        eV = MV ? (0, XV.b)(kV.validation) : null,
        gV = null !== (GV = null === eV || void 0 === eV ? void 0 : eV.warnings) && void 0 !== GV ? GV : jV && null !== (FV = kV.validation.warnings) && void 0 !== FV ? FV : [];
      return (0, aV.jsxs)(aV.Fragment, {
        children: [(0, aV.jsxs)("div", {
          className: sV()("ShaderPackStatus", {
            Ready: "ready" === IV,
            Failed: LV
          }),
          children: ["ready" === IV && (0, aV.jsx)(zV.e, {
            name: "circle-check"
          }), LV && (0, aV.jsx)(zV.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === IV ? (0, OV.e)() : yV(VG(IV, kV, !0 === (null === eV || void 0 === eV ? void 0 : eV.forWarnings)), {
            packVersion: String(kV.manifest.apiVersion),
            version: String(NV.b)
          })]
        }), eV && (0, aV.jsx)(bV.d, {
          diagnostics: eV.errors,
          more: kV.validation.moreErrors,
          t: yV
        }), (0, aV.jsx)(bV.f, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: RV,
          t: yV
        }), (0, aV.jsx)(bV.f, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: gV,
          t: yV
        })]
      })
    }

    function FG(VV) {
      let {
        webGpuUsable: GV,
        changePending: FV,
        t: kV
      } = VV;
      const iV = function(VV) {
        let GV = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== VV || tV.h ? GV ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(GV, FV);
      return (0, aV.jsxs)("div", {
        className: sV()("ShaderPackStatus", {
          Ready: "ready" === iV
        }),
        children: ["ready" === iV && (0, aV.jsx)(zV.e, {
          name: "circle-check"
        }), kV(hV[iV])]
      })
    }
    var kG = FV(1996),
      iG = FV(1110);

    function lG(VV) {
      let {
        pack: GV,
        keptAside: FV,
        removeDisabled: kV,
        IU: lV,
        paused: fV,
        t: KV,
        ...yV
      } = VV;
      const {
        name: IV,
        author: dV,
        description: XV
      } = GV.manifest;
      return (0, aV.jsxs)("div", {
        className: sV()("SettingBox ShaderPackSummary", {
          KeptAside: FV
        }),
        children: [(0, aV.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, aV.jsxs)("div", {
            children: [(0, aV.jsx)("div", {
              className: "ShaderPackName",
              children: IV
            }), dV && (0, aV.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, oV.f)(KV, "shaderPack:byAuthor", {
                author: dV
              })
            }), XV && (0, aV.jsx)("div", {
              className: "ShaderPackDescription",
              children: XV
            }), GV.listing && (0, aV.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, aV.jsx)(nV, {
                to: (0, eV.T)(GV.listing.packId),
                className: "ShaderPackListingLink",
                children: KV("shaderPackListing:openPackPage")
              })
            })]
          }), (0, aV.jsx)(iV.P, {
            disabled: kV,
            onClick: lV,
            children: KV("shaderPack:removePack")
          })]
        }), !FV && !fV && (0, aV.jsx)(GG, {
          stored: GV,
          t: KV,
          ...yV
        })]
      })
    }
    var fG = FV(39189);
    const KG = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function yG(VV) {
      const [GV, FV] = (0, kV.useState)(VV);
      return (0, kV.useEffect)((() => {
        function GV() {
          FV(VV())
        }
        return GV(), (0, RV.subscribeShaderPackPresetV2)(GV)
      }), [VV]), GV
    }

    function IG(VV) {
      return null !== VV && void 0 === VV.preset ? VV : null
    }

    function dG(VV) {
      var GV;
      let {
        setApplySettingsCallback: FV
      } = VV;
      const {
        t: wV
      } = (0, lV.D)(), oV = HV(SV()), [OV, tV] = (0, kV.useState)(null), qV = yG(RV.shaderPackPresetV2ShowsLow) && null === OV, cV = yG(RV.shaderPackPresetV2OffersLow), BV = (0, kV.useRef)(!1);
      (0, kV.useEffect)((() => {
        qV && (BV.current = !0)
      }), [qV]);
      const [CV, UV] = (0, kV.useState)(null), [JV, EV] = (0, kV.useState)(null), [uV, rV] = (0, kV.useState)(null), [ZV] = (0, kV.useState)(yV.l), [WV, vV] = (0, kV.useState)(!1), [PV, xV] = (0, kV.useState)(!0), [sV, NV] = (0, kV.useState)(!1), zV = (0, iG.b)(), [bV, hV] = (0, kV.useState)(null), {
        loading: QV,
        error: VG,
        setError: dG,
        onFiles: XG
      } = (0, DV.e)((async VV => {
        const GV = await (0, KV.loadPageShaderPackCompiler)();
        if (!GV) return void dG(wV("shaderPack:compilerUnavailable"));
        EV(GV);
        const FV = (0, dV.toStoredShaderPack)(VV, await (0, XV.h)(GV, VV.files));
        await (0, dV.saveShaderPack)(FV, GV) ? (UV(null), tV(FV), MG(OV, FV, GV)) : dG(wV("shaderPack:saveFailed"))
      }));

      function MG(VV, GV, kV) {
        (0, RV.noteShaderPackPresetV2Changed)(),
        function(VV, GV, FV, kV) {
          return FV || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || pV(VV, kV) || pV(GV, kV)
        }(VV, GV, (0, IV.d)(), kV, BV.current) && ((0, IV.f)(), FV(YV.h))
      }
      async function LG(VV, GV) {
        xV(!0), hV(VV), dG(null);
        try {
          await GV()
        } catch (FV) {
          console.error("Failed to change the shader pack", FV), dG(wV("shaderPack:unexpectedError"))
        } finally {
          xV(!1), hV(null)
        }
      }(0, kV.useEffect)((() => {
        let VV = !1;
        return async function() {
          const GV = (0, fV.hasUsableWebGpuAdapter)(),
            [FV, kV] = await Promise.all([(0, MV.i)(), (0, dV.loadOwnShaderPack)()]);
          if (VV) return;
          tV(FV), UV(kV), NV(!0), xV(!1);
          const iV = null !== FV ? (0, KV.loadPageShaderPackCompiler)() : null,
            lV = await GV;
          if (VV) return;
          rV(lV), lV || (0, fG.e)().then((GV => {
            VV || vV(GV)
          }));
          const yV = await iV;
          if (VV) return;
          if (EV(yV), null === FV || null === yV) return;
          const IV = await (0, LV.withCurrentPreset)(FV, yV),
            jV = lV && !(0, iG.b)() && (0, dV.shaderPackNeedsCheck)(IV, yV) ? await (0, XV.e)(IV, yV) : IV;
          VV || jV === FV || tV((VV => VV === FV ? jV : VV))
        }().catch((GV => {
          console.error("Failed to load the stored shader pack", GV), VV || dG(wV("shaderPack:unexpectedError"))
        })).finally((() => {
          VV || (xV(!1), NV(!1))
        })), () => {
          VV = !0
        }
      }), []);
      const jG = null !== bV && void 0 !== bV ? bV : PV ? null : AV(OV, qV),
        RG = IG(OV),
        eG = null !== RG && void 0 !== RG ? RG : CV,
        gG = {
          checking: sV,
          webGpuUsable: uV,
          changePending: (0, IV.d)(),
          compiler: JV,
          t: wV
        };
      return (0, aV.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, aV.jsx)("div", {
          className: "ShaderPackIntro",
          children: wV("shaderPack:intro")
        }), (0, aV.jsx)(mV, {
          value: jG,
          onChange: function(VV) {
            const GV = AV(OV, qV);
            VV !== GV && ("custom" === VV && null === CV || (0, kG.reportAnalyticsClick)({
              id: KG[VV],
              value: GV
            }), "custom" !== VV ? function(VV) {
              if ("low" === VV && cV) return LG("low", (async () => {
                if (!await (0, dV.switchShaderPack)(null, JV)) return void dG(wV("shaderPack:saveFailed"));
                (0, RV.noteShaderPackPresetV2BackToArm)();
                const VV = IG(OV);
                null !== VV && UV(VV), tV(null), (0, IV.f)(), FV(YV.h)
              }));
              LG(VV, (async () => {
                let GV = JV,
                  FV = null;
                if ("none" !== VV) {
                  if (GV = await (0, KV.loadPageShaderPackCompiler)(), !GV) return void dG(wV("shaderPack:compilerUnavailable"));
                  EV(GV);
                  const kV = await (0, LV.loadShaderPackPreset)(VV);
                  FV = (0, LV.toStoredPreset)(kV, await (0, XV.h)(GV, kV.files, VV), VV)
                }
                if (!await (0, dV.switchShaderPack)(FV, GV)) return void dG(wV("shaderPack:saveFailed"));
                "low" === VV && (0, jV.noteLowPresetChosen)();
                const kV = IG(OV);
                null !== kV && UV(kV), tV(FV), MG(zV ? null : OV, FV, GV)
              }))
            }(VV) : null !== CV ? LG("custom", (async () => {
              const VV = null !== JV && void 0 !== JV ? JV : await (0, KV.loadPageShaderPackCompiler)();
              EV(VV);
              const GV = await (0, dV.restoreOwnShaderPack)(VV);
              if (null !== GV) {
                if (UV(null), tV(GV), MG(OV, GV, VV), uV && null !== VV && (0, dV.shaderPackNeedsCheck)(GV, VV)) {
                  NV(!0);
                  try {
                    const FV = await (0, XV.e)(GV, VV);
                    tV((VV => VV === GV ? FV : VV))
                  } finally {
                    NV(!1)
                  }
                }
              } else dG(wV("shaderPack:saveFailed"))
            })) : oV(eV.N))
          },
          busy: PV || QV,
          presetsDisabled: sV || !0 !== uV,
          lowOffered: cV,
          onlyNone: zV,
          ownPackName: null !== (GV = null === eG || void 0 === eG ? void 0 : eG.manifest.name) && void 0 !== GV ? GV : null,
          t: wV
        }), zV ? (0, aV.jsx)("div", {
          className: "SettingsBoxWarning",
          children: wV(null !== OV ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === uV && !TV(jG, OV, cV) && (0, aV.jsx)("div", {
          className: "SettingsBoxWarning",
          children: wV(ZV ? "shaderPack:needsWebGpuDisabledUntilRestart" : WV ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== VG && (0, aV.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [wV("general:error"), ": ", VG]
        }), (0, LV.isShaderPackPreset)(jG) && !zV && (0, aV.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === OV || void 0 === OV ? void 0 : OV.preset) === jG && null === bV ? (0, aV.jsx)(GG, {
            stored: OV,
            ...gG
          }) : qV && null === bV ? (0, aV.jsx)(FG, {
            webGpuUsable: uV,
            changePending: (0, IV.d)(),
            t: wV
          }) : (0, aV.jsx)("div", {
            className: "ShaderPackStatus",
            children: wV("shaderPack:statusChecking")
          })
        }), (0, aV.jsx)(nV, {
          to: eV.N,
          className: "ShaderPackBrowseLink",
          children: (0, aV.jsx)(iV.h, {
            className: "ShaderPackBrowseButton",
            children: wV("shaderPackListing:browse")
          })
        }), eG && (0, aV.jsx)(lG, {
          pack: eG,
          keptAside: null === RG,
          removeDisabled: PV || QV,
          IU: function() {
            return LG(null, (async () => {
              if (null === IG(OV)) return await (0, dV.forgetOwnShaderPack)(), void UV(null);
              await (0, dV.removeShaderPack)(), tV(null), MG(zV ? null : OV, null, JV)
            }))
          },
          paused: zV,
          ...gG
        }), (0, aV.jsx)(DV.b, {
          busy: PV || QV || sV,
          disabled: PV || QV || sV || !0 !== uV || zV,
          onFiles: XG,
          footer: fV.featureFlags.isOwnTopLevelSite && (0, aV.jsx)(gV.d, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  10360: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => KV,
      f: () => yV
    });
    var kV = FV(1897),
      iV = FV(8115),
      lV = FV(1444);
    const fV = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function KV(VV) {
      let {
        diagnostics: GV,
        more: FV = 0,
        t: kV
      } = VV;
      return (0, lV.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [GV.map(((VV, GV) => {
          const FV = (0, iV.d)(VV),
            KV = function(VV, GV) {
              const FV = (0, iV.c)(null !== VV && void 0 !== VV ? VV : []);
              if (0 === FV.length) return null;
              return FV.map((VV => VV.map((VV => GV(fV[VV]))).join(", "))).join("; ")
            }(VV.variants, kV);
          return (0, lV.jsxs)("li", {
            children: [FV && (0, lV.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: FV
            }), VV.message, KV && (0, lV.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: kV("shaderPack:onlyIn", {
                variants: KV
              })
            })]
          }, GV)
        })), FV > 0 && (0, lV.jsx)("li", {
          children: kV("shaderPack:moreErrors", {
            count: String(FV)
          })
        })]
      })
    }

    function yV(VV) {
      let {
        className: GV,
        label: FV,
        diagnostics: iV,
        t: fV
      } = VV;
      return 0 === iV.length ? null : (0, lV.jsxs)(lV.Fragment, {
        children: [(0, lV.jsxs)("div", {
          className: GV,
          children: [(0, lV.jsx)(kV.e, {
            name: "triangle-exclamation"
          }), " ", fV(FV)]
        }), (0, lV.jsx)(KV, {
          diagnostics: iV,
          t: fV
        })]
      })
    }
  },
  10369: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => RV,
      e: () => eV
    });
    var kV = FV(76),
      iV = FV(1414),
      lV = FV.n(iV),
      fV = FV(8070),
      KV = FV(1988),
      yV = FV(1897),
      IV = FV(1565),
      dV = FV(10372),
      XV = FV(6159),
      MV = FV(8115),
      LV = FV(8133),
      jV = FV(1444);

    function RV(VV) {
      let {
        busy: GV,
        disabled: FV,
        onFiles: kV,
        footer: iV
      } = VV;
      const {
        t: dV
      } = (0, IV.D)(), {
        getRootProps: XV,
        getInputProps: MV,
        isDragActive: RV,
        open: eV
      } = (0, fV.c)({
        onDrop: kV,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: FV
      });
      return (0, jV.jsxs)("div", {
        ...XV({
          className: lV()("ShaderPackDropZone", {
            ActiveDrag: RV,
            Disabled: FV
          })
        }),
        children: [(0, jV.jsx)("input", {
          ...MV({
            webkitdirectory: "true"
          })
        }), (0, jV.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [GV && (0, jV.jsx)(KV.c, {}), !GV && (0, jV.jsxs)(jV.Fragment, {
            children: [(0, jV.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, jV.jsx)(yV.e, {
                name: "up-from-bracket"
              })
            }), (0, jV.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: dV((0, LV.c)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, jV.jsx)(LV.b, {
              disabled: FV,
              openFolderPicker: eV,
              onFiles: kV
            })]
          })]
        }), iV && (0, jV.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: VV => {
            VV.preventDefault()
          },
          children: iV
        })]
      })
    }

    function eV(VV) {
      const {
        t: GV
      } = (0, IV.D)(), [FV, iV] = (0, kV.useState)(!1), [lV, fV] = (0, kV.useState)(null), KV = (0, kV.useRef)(!1);
      return {
        loading: FV,
        error: lV,
        setError: fV,
        onFiles: async function(FV) {
          if (!KV.current) {
            KV.current = !0, iV(!0), fV(null);
            try {
              await VV(await (0, dV.b)(FV))
            } catch (kV) {
              kV instanceof XV.b ? fV((0, MV.f)(GV, kV.translationKey, kV.params)) : (console.error("Failed to load the shader pack", kV), fV(GV("shaderPack:unexpectedError")))
            } finally {
              KV.current = !1, iV(!1)
            }
          }
        }
      }
    }
  },
  10423: (VV, GV, FV) => {
    FV.d(GV, {
      d: () => MV
    });
    var kV = FV(76),
      iV = FV(7961),
      lV = FV(1565),
      fV = FV(7957),
      KV = FV(1444);
    const yV = "\ue000",
      IV = "\ue001",
      dV = new RegExp(`([${yV}${IV}])`);

    function XV(VV) {
      let {
        href: GV,
        text: FV
      } = VV;
      return (0, KV.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: GV,
        target: "_blank",
        rel: "noopener noreferrer",
        children: FV
      })
    }

    function MV(VV) {
      let {
        className: GV
      } = VV;
      const {
        t: FV
      } = (0, lV.D)(), MV = FV("shaderPackListing:bloxdhubHelp", {
        site: yV,
        docs: IV
      }).split(dV);
      return (0, KV.jsx)("p", {
        className: GV,
        children: MV.map(((VV, GV) => VV === yV ? (0, KV.jsx)(XV, {
          href: iV.l,
          text: iV.e
        }, GV) : VV === IV ? (0, KV.jsx)(XV, {
          href: fV.d,
          text: FV("shaderPackListing:docsLinkText")
        }, GV) : (0, KV.jsx)(kV.Fragment, {
          children: VV
        }, GV)))
      })
    }
  },
  7957: (VV, GV, FV) => {
    FV.d(GV, {
      $: () => BV,
      D: () => XV,
      E: () => mV,
      H: () => eV,
      I: () => ZV,
      K: () => uV,
      N: () => fV,
      Q: () => rV,
      T: () => IV,
      U: () => KV,
      V: () => JV,
      W: () => EV,
      Z: () => oV,
      d: () => yV,
      e: () => wV,
      f: () => cV,
      j: () => gV,
      k: () => LV,
      n: () => MV,
      o: () => DV,
      p: () => jV,
      q: () => CV,
      t: () => WV,
      v: () => RV,
      y: () => YV,
      z: () => aV
    });
    var kV = FV(7961),
      iV = FV(453),
      lV = FV(7061);
    const fV = "/shader-packs",
      KV = `${fV}/publish`,
      yV = "/docs/shaders";

    function IV(VV) {
      return `${fV}/${encodeURIComponent(VV)}`
    }
    let dV = null;

    function XV(VV) {
      dV = {
        path: VV,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function MV() {
      return dV
    }

    function LV() {
      dV = null
    }

    function jV(VV) {
      return VV.playerHasRank("developer") || VV.playerHasRank("admin")
    }
    const RV = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      eV = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function gV(VV, GV) {
      return VV.withFeatures.includes(GV) ? "with" : VV.withoutFeatures.includes(GV) ? "without" : null
    }

    function YV(VV) {
      return null === VV ? "with" : "with" === VV ? "without" : null
    }

    function wV(VV) {
      return "with" === VV ? "only" : null === VV ? "include" : void 0
    }

    function oV(VV, GV) {
      const FV = gV(VV, GV),
        kV = VV => VV.filter((VV => VV !== GV));
      return {
        withFeatures: null === FV ? [...VV.withFeatures, GV] : kV(VV.withFeatures),
        withoutFeatures: "with" === FV ? [...VV.withoutFeatures, GV] : kV(VV.withoutFeatures)
      }
    }
    const OV = "section",
      tV = "sort",
      qV = "filters",
      AV = "q",
      TV = "banned",
      cV = "popular",
      pV = "strict";

    function aV(VV) {
      var GV, FV, iV;
      const fV = VV.get(OV),
        KV = (null !== (GV = VV.get(qV)) && void 0 !== GV ? GV : pV).split(","),
        yV = VV.get(TV);
      return {
        section: "favourites" === fV || "mine" === fV ? fV : "explore",
        sort: null !== (FV = kV.H.find((GV => GV === VV.get(tV)))) && void 0 !== FV ? FV : cV,
        withFeatures: RV.filter((VV => KV.includes(VV) && !KV.includes(`-${VV}`))),
        withoutFeatures: RV.filter((VV => KV.includes(`-${VV}`))),
        searchQuery: (null === (iV = VV.get(AV)) || void 0 === iV ? void 0 : iV.slice(0, kV.T)) || null,
        pageNumber: (0, lV.e)(VV.get(lV.d)),
        banned: "only" === yV ? "with" : "include" === yV ? null : "without"
      }
    }

    function BV(VV, GV) {
      var FV;
      const kV = UV(GV);
      (0, lV.h)(VV, OV, "explore" === GV.section ? null : GV.section), (0, lV.h)(VV, tV, GV.sort === cV ? null : GV.sort), (0, lV.h)(VV, qV, kV === pV ? null : kV), (0, lV.h)(VV, AV, GV.searchQuery), (0, lV.h)(VV, TV, null !== (FV = wV(GV.banned)) && void 0 !== FV ? FV : null), (0, lV.k)(VV, GV.pageNumber)
    }

    function mV(VV) {
      const GV = new URLSearchParams;
      return BV(GV, {
        section: "explore",
        sort: cV,
        withFeatures: "strict" === VV ? [VV] : [VV, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${fV}?${GV.toString()}`
    }

    function DV(VV) {
      return UV(VV) === pV
    }

    function CV(VV) {
      return null !== VV.searchQuery || "with" === VV.banned || UV(VV) !== pV
    }

    function UV(VV) {
      return RV.flatMap((GV => {
        const FV = gV(VV, GV);
        return "with" === FV ? [GV] : "without" === FV ? [`-${GV}`] : []
      })).join(",")
    }
    const JV = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      EV = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function uV(VV) {
      return Math.round(100 * Math.max(0, 1 - 1 / VV))
    }

    function rV(VV, GV, FV, iV) {
      const lV = [];
      VV.isBanned && lV.push({
        tone: "warning",
        text: iV("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: fV
      } = VV;
      if (null === VV.brokenError || fV && !fV.error || lV.push({
          tone: "warning",
          text: iV("shaderPackListing:ownerBroken"),
          detail: VV.brokenError
        }), null !== fV && void 0 !== fV && fV.error) lV.push({
        tone: "warning",
        text: iV(GV ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, kV.q)(fV.error) ? null : fV.error
      });
      else if (fV) {
        const VV = null === fV.renderNotBefore ? 0 : fV.renderNotBefore - FV,
          kV = String(Math.ceil(VV / 6e4)),
          KV = iV(GV ? VV > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : VV > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: kV
          });
        lV.push({
          tone: "info",
          text: KV,
          detail: null
        })
      }
      return VV.listed || lV.push({
        tone: "info",
        text: iV("shaderPackListing:ownerUnlisted"),
        detail: null
      }), lV
    }

    function ZV(VV) {
      return Math.max(1, Math.round(VV / 1024))
    }

    function WV(VV, GV, FV) {
      return VV instanceof iV.e && VV.errorMessageForUser ? VV.errorMessageForUser : GV(FV)
    }
  },
  10393: (VV, GV, FV) => {
    FV.d(GV, {
      e: () => fV,
      shaderPackTextures: () => KV
    });
    var kV = FV(8124);
    let iV = null,
      lV = null;

    function fV() {
      return lV ??= Promise.all([FV.e(100), FV.e(176)]).then((() => FV(43867))).then((VV => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: GV,
          textureNameToIndex: FV,
          textureAnimationData: lV
        } = VV;
        return iV ??= (0, kV.o)(FV, lV, GV), iV
      })), lV
    }

    function KV() {
      if (null === iV) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return iV
    }
  },
  10405: (VV, GV, FV) => {
    FV.d(GV, {
      b: () => dV,
      e: () => LV,
      h: () => XV
    });
    var kV = FV(5868),
      iV = FV(10409),
      lV = FV(10411),
      fV = FV(10393),
      KV = FV(817);
    const yV = 100,
      IV = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function dV(VV) {
      var GV;
      const FV = null !== (GV = VV.warnings) && void 0 !== GV ? GV : [],
        kV = VV.errors.length > 0 && 0 === VV.moreErrors && VV.errors.every((VV => null !== VV.file && IV.some((GV => VV.message.includes(GV))) && FV.some((GV => GV.file === VV.file && GV.line === VV.line))));
      return kV ? {
        forWarnings: kV,
        errors: FV,
        warnings: []
      } : {
        forWarnings: kV,
        errors: VV.errors,
        warnings: FV
      }
    }

    function XV(VV, GV, FV) {
      let kV = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, KV.F)();
      return MV(VV, VV.eW(GV, (0, fV.shaderPackTextures)()), FV, kV)
    }
    async function MV(VV, GV, FV, iV) {
      if (GV.errors.length > 0) return jV(VV, GV.errors, GV);
      const lV = await
      function(VV) {
        return (0, KV.b)(VV, "validate the shader pack")
      }(iV);
      if (!lV) return null;
      if (void 0 !== FV && (0, kV.w)(FV)) return jV(VV, [], GV);
      const fV = await async function(VV) {
        try {
          return await VV.requestDevice()
        } catch (GV) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", GV), null
        }
      }(lV);
      if (!fV) return null;
      let yV = !1;
      fV.lost.then((() => {
        yV = !0
      }));
      try {
        const FV = await Promise.all(GV.validationModules.map((GV => async function(VV, GV, FV) {
          GV.pushErrorScope("validation");
          const kV = GV.createShaderModule({
              code: FV.code
            }),
            iV = GV.popErrorScope(),
            {
              messages: lV
            } = await kV.getCompilationInfo(),
            fV = lV.filter((VV => "error" === VV.type)).map((GV => VV.mapValidationMessage(FV, GV))),
            KV = await iV;
          KV && 0 === fV.length && fV.push({
            file: null,
            line: 0,
            message: KV.message,
            variants: [FV.key]
          });
          return fV
        }(VV, fV, GV))));
        return yV ? null : jV(VV, VV.wW(FV.flat()), GV)
      } catch (IV) {
        return console.error("Couldn't validate the shader pack on WebGPU.", IV), null
      } finally {
        fV.destroy()
      }
    }
    async function LV(VV, GV) {
      var FV, kV;
      let yV = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => GV.eW((0, lV.storedShaderPackFiles)(VV), (0, fV.shaderPackTextures)());
      if (!(0, lV.shaderPackNeedsCheck)(VV, GV) || (0, lV.isOtherApiVersion)(VV) || null !== (FV = VV.validation) && void 0 !== FV && FV.failedInGame) return VV;
      const IV = await MV(GV, yV(), (0, iV.shippedPresetOf)(VV), (0, KV.F)());
      if (!IV) return VV;
      const dV = !1 === (null === (kV = VV.validation) || void 0 === kV ? void 0 : kV.ok) && !VV.validation.fromRecheck,
        XV = {
          ...VV,
          validation: dV ? IV : {
            ...IV,
            fromRecheck: !0
          }
        };
      return await (0, lV.replaceShaderPack)(VV, XV, GV) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), XV
    }

    function jV(VV, GV, FV) {
      return {
        headerVersion: (0, lV.pageShaderPackValidationVersion)(VV),
        ok: 0 === GV.length,
        errors: GV.slice(0, yV),
        moreErrors: Math.max(0, GV.length - yV),
        offInStrict: FV.offInStrict,
        warnings: FV.warnings
      }
    }
  },
  7961: (VV, GV, FV) => {
    FV.d(GV, {
      A: () => iV,
      E: () => tV,
      H: () => lV,
      J: () => KV,
      K: () => fV,
      O: () => kV,
      S: () => MV,
      T: () => dV,
      U: () => OV,
      V: () => XV,
      Y: () => IV,
      e: () => RV,
      i: () => gV,
      l: () => eV,
      n: () => LV,
      q: () => oV,
      r: () => jV,
      v: () => qV,
      y: () => yV
    });
    const kV = ["forest", "desert", "water", "night", "cave"];
    const iV = {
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
      lV = ["popular", "updated", "newest"],
      fV = 3,
      KV = 32,
      yV = 300;

    function IV(VV, GV) {
      return VV.slice(0, GV).replace(/[\uD800-\uDBFF]$/, "")
    }
    const dV = 64,
      XV = 512,
      MV = 18e5;

    function LV(VV) {
      const GV = VV,
        FV = null === GV || void 0 === GV ? void 0 : GV.files;
      return "number" === typeof(null === GV || void 0 === GV ? void 0 : GV.apiVersion) && "string" === typeof GV.name && (null === GV.author || "string" === typeof GV.author) && (void 0 === GV.keepCircleShadows || "boolean" === typeof GV.keepCircleShadows) && "object" === typeof FV && null !== FV && Object.values(FV).every((VV => "string" === typeof VV))
    }

    function jV(VV, GV) {
      return {
        apiVersion: GV.apiVersion,
        name: VV.name,
        author: VV.ownerName,
        description: VV.description || null,
        keepCircleShadows: !0 === GV.keepCircleShadows
      }
    }
    const RV = "Bloxdhub",
      eV = "https://bloxdhub.com/shaders";

    function gV(VV) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(VV)}`
    }
    const YV = "Screenshot generation failed.",
      wV = "Its screenshots couldn't be generated:";

    function oV(VV) {
      var GV;
      return VV === YV || null !== (GV = null === VV || void 0 === VV ? void 0 : VV.startsWith(wV)) && void 0 !== GV && GV
    }

    function OV(VV, GV) {
      return `shaderPacks/${VV}/${GV}.json`
    }

    function tV(VV, GV, FV, kV) {
      return null === GV.renderId ? qV(VV, GV.baselineVersion, FV, kV) : `${VV}/${function(VV,GV,FV,kV){return`shaderPacks/${VV}/${GV}/${FV}-${kV}.webp`}(GV.packId,GV.renderId,FV,kV)}`
    }

    function qV(VV, GV, FV, kV) {
      return `${VV}/${function(VV,GV,FV){return`shaderPacks/baseline/${VV}/${GV}-${FV}.webp`}(GV,FV,kV)}`
    }
  }
};
Object.freeze(modules);
for (const VV in modules) Object.freeze(modules[VV]);