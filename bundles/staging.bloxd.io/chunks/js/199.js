export const id = 199;
export const ids = [199, 206];
export const modules = {
  45053: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      ShaderPackCategory: () => Uw
    });
    var pK = iK(59),
      aK = iK(1974),
      AK = iK(1496),
      XK = iK(96),
      VK = iK(11204),
      rK = iK(970),
      QK = iK(6465),
      WK = iK(11236),
      UK = iK(11225),
      vK = iK(11239),
      sK = iK(11228),
      jK = iK(6438),
      tK = iK(6471),
      RK = iK(8014),
      cK = iK(11245),
      PK = iK(11264),
      uK = iK(5819),
      YK = iK(8867),
      qK = iK(6456),
      gK = iK(6479);
    const IK = ["none", ...sK.SHADER_PACK_PRESETS, "custom"];

    function LK(KK, wK) {
      return null === KK && wK ? "low" : function(KK) {
        return null === KK ? "none" : (0, sK.isShaderPackPreset)(KK.preset) ? KK.preset : "custom"
      }(KK)
    }

    function HK(KK, wK, iK) {
      return "low" === KK && gK.c && (iK || null !== wK && (0, gK.i)(wK))
    }

    function hK(KK, wK) {
      return KK ? "checking" : !1 === wK ? "noWebGpu" : "unchecked"
    }

    function NK(KK, wK) {
      const iK = (0, WK.storedPackOutcome)(KK, wK);
      return "none" !== iK.kind || "noCompiler" === iK.reason || "presetOff" === iK.reason && null !== KK && null !== wK && (0, WK.shaderPackNeedsCheck)(KK, wK)
    }
    var bK = iK(1368);
    const CK = {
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

    function DK(KK) {
      let {
        value: wK,
        onChange: iK,
        busy: pK,
        presetsDisabled: aK,
        lowOffered: AK = !1,
        onlyNone: XK,
        ownPackName: VK,
        t: rK
      } = KK;
      const QK = IK.map((KK => {
        const wK = CK[KK];
        return {
          value: KK,
          label: (0, bK.jsxs)(bK.Fragment, {
            children: [(0, bK.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: rK(wK.title)
            }), (0, bK.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === KK && null !== VK ? (0, YK.f)(rK, "shaderPack:customSubtitlePack", {
                name: VK
              }) : rK(wK.subtitle)
            })]
          }),
          disabled: pK || XK && "none" !== KK || (0, sK.isShaderPackPreset)(KK) && aK && !("low" === KK && AK)
        }
      }));
      return (0, bK.jsx)(uK.e, {
        className: "ShaderPackChoices",
        options: QK,
        value: wK,
        onChange: iK,
        ariaLabel: rK("settingsMenu:shaderPack")
      })
    }
    var JK = iK(11197),
      MK = iK(2037),
      OK = iK(2029),
      dK = iK(26),
      fK = iK(2742),
      eK = iK(2190),
      oK = iK(1342),
      FK = iK(1353),
      ZK = iK(102),
      xK = iK(11036);

    function yK() {
      const {
        gameState: KK
      } = (0, dK.t)(["gameState"]);
      return "landingPage" === KK || "studio" === KK ? "inPlace" : XK.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function zK() {
      const {
        pathname: KK,
        search: wK
      } = (0, MK.r)();
      return function() {
        let {
          returnPath: iK = `${KK}${wK}`,
          leavesGame: pK = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, RK.e)(iK, !pK && (0, FK.l)(oK.h.stack())), (0, eK.g)()
      }
    }

    function SK(KK) {
      const wK = zK(),
        iK = (0, OK.useNavigatePreserveSearch)(),
        aK = (0, pK.useRef)(!1);
      return pK => {
        if ("newTab" !== KK) return "inPlace" === KK ? (wK(), void iK(pK)) : void(aK.current || (aK.current = !0, async function() {
          const KK = "shaderPackListing:leaveGameToBrowse";
          return fK.gameBridge.latest("connectedGame").replay ? (0, xK.b)(KK) : (0, xK.e)(KK)
        }().then((KK => {
          KK && (wK({
            returnPath: "/",
            leavesGame: !0
          }), iK(pK))
        })).finally((() => {
          aK.current = !1
        }))));
        window.open(ZK.currentUrl.mergeSearchParamsInto(pK), "_blank", "noopener")
      }
    }

    function mK(KK) {
      let {
        to: wK,
        className: iK,
        children: pK
      } = KK;
      const aK = yK(),
        AK = zK(),
        XK = SK(aK);
      return "leaveGame" === aK ? (0, bK.jsx)("a", {
        className: iK,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          XK(wK)
        },
        onKeyDown: KK => {
          "Enter" === KK.key && KK.target === KK.currentTarget && (KK.preventDefault(), XK(wK))
        },
        children: pK
      }) : (0, bK.jsx)(OK.LinkPreserveSearch, {
        to: wK,
        className: iK,
        target: "newTab" === aK ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === aK && AK()
        },
        children: pK
      })
    }
    var TK = iK(1340),
      GK = iK.n(TK),
      EK = iK(8871),
      kK = iK(1884),
      lK = iK(11192);
    const nK = {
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
      BK = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function Kw(KK, wK, iK) {
      const pK = void 0 !== wK.preset ? BK[KK] : void 0;
      return void 0 !== pK ? pK : "failed" === KK && iK ? "shaderPack:notThisBrowser" : "failedRecheck" === KK && wK.listing ? "shaderPack:statusFailedRecheckListed" : nK[KK]
    }

    function ww(KK) {
      var wK, iK;
      let {
        stored: pK,
        checking: aK,
        webGpuUsable: AK,
        changePending: XK,
        compiler: VK,
        t: rK
      } = KK;
      const QK = function(KK, wK, iK, pK, aK) {
          const AK = (0, WK.storedPackOutcome)(KK, aK);
          return "none" === AK.kind ? "noCompiler" === AK.reason ? wK ? "checking" : "noCompiler" : "presetOff" === AK.reason ? (0, WK.shaderPackNeedsCheck)(KK, aK) ? hK(wK, iK) : "failedRecheck" : "otherApiVersion" === AK.reason ? "wrongApiVersion" : "failed" : (0, qK.v)() ? "harnessBuild" : "blocked" === AK.kind ? (0, WK.shaderPackNeedsCheck)(KK, aK) ? hK(wK, iK) : "failedRecheck" : !1 !== iK || gK.c && (0, gK.i)(KK) ? pK ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(pK, aK, AK, XK, VK),
        vK = "failed" === QK || "failedRecheck" === QK,
        sK = vK || "wrongApiVersion" === QK || "noCompiler" === QK,
        jK = "ready" === QK || "readyAfterReload" === QK,
        tK = jK ? pK.validation.offInStrict : [],
        RK = vK ? (0, UK.e)(pK.validation) : null,
        cK = null !== (wK = null === RK || void 0 === RK ? void 0 : RK.warnings) && void 0 !== wK ? wK : jK && null !== (iK = pK.validation.warnings) && void 0 !== iK ? iK : [];
      return (0, bK.jsxs)(bK.Fragment, {
        children: [(0, bK.jsxs)("div", {
          className: GK()("ShaderPackStatus", {
            Ready: "ready" === QK,
            Failed: sK
          }),
          children: ["ready" === QK && (0, bK.jsx)(kK.b, {
            name: "circle-check"
          }), sK && (0, bK.jsx)(kK.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === QK ? (0, qK.e)() : rK(Kw(QK, pK, !0 === (null === RK || void 0 === RK ? void 0 : RK.forWarnings)), {
            packVersion: String(pK.manifest.apiVersion),
            version: String(EK.d)
          })]
        }), RK && (0, bK.jsx)(lK.c, {
          diagnostics: RK.errors,
          more: pK.validation.moreErrors,
          t: rK
        }), (0, bK.jsx)(lK.d, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: tK,
          t: rK
        }), (0, bK.jsx)(lK.d, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: cK,
          t: rK
        })]
      })
    }

    function iw(KK) {
      let {
        webGpuUsable: wK,
        changePending: iK,
        t: pK
      } = KK;
      const aK = function(KK) {
        let wK = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== KK || gK.c ? wK ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(wK, iK);
      return (0, bK.jsxs)("div", {
        className: GK()("ShaderPackStatus", {
          Ready: "ready" === aK
        }),
        children: ["ready" === aK && (0, bK.jsx)(kK.b, {
          name: "circle-check"
        }), pK(nK[aK])]
      })
    }
    var pw = iK(2004),
      aw = iK(1051),
      Aw = iK(11154);

    function Xw(KK) {
      let {
        pack: wK,
        keptAside: iK,
        removeDisabled: pK,
        QJ: AK,
        paused: XK,
        t: VK,
        ...rK
      } = KK;
      const {
        name: QK,
        author: WK,
        description: UK
      } = wK.manifest;
      return (0, bK.jsxs)("div", {
        className: GK()("SettingBox ShaderPackSummary", {
          KeptAside: iK
        }),
        children: [(0, bK.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, bK.jsxs)("div", {
            children: [(0, bK.jsx)("div", {
              className: "ShaderPackName",
              children: QK
            }), WK && (0, bK.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, YK.f)(VK, "shaderPack:byAuthor", {
                author: WK
              })
            }), UK && (0, bK.jsx)("div", {
              className: "ShaderPackDescription",
              children: UK
            }), wK.listing && (0, bK.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, bK.jsx)(mK, {
                to: (0, Aw.W)(wK.listing.packId),
                className: "ShaderPackListingLink",
                children: VK("shaderPackListing:openPackPage")
              })
            })]
          }), (0, bK.jsx)(aK.V, {
            disabled: pK,
            onClick: AK,
            children: VK("shaderPack:removePack")
          })]
        }), !iK && !XK && (0, bK.jsx)(ww, {
          stored: wK,
          t: VK,
          ...rK
        })]
      })
    }
    var Vw = iK(39710);
    const rw = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function Qw(KK) {
      const [wK, iK] = (0, pK.useState)(KK);
      return (0, pK.useEffect)((() => {
        function wK() {
          iK(KK())
        }
        return wK(), (0, tK.subscribeShaderPackPresetV2)(wK)
      }), [KK]), wK
    }

    function Ww(KK) {
      return null !== KK && void 0 === KK.preset ? KK : null
    }

    function Uw(KK) {
      var wK;
      let {
        setApplySettingsCallback: iK
      } = KK;
      const {
        t: uK
      } = (0, AK.C)(), YK = SK(yK()), [qK, gK] = (0, pK.useState)(null), IK = Qw(tK.shaderPackPresetV2ShowsLow) && null === qK, hK = Qw(tK.shaderPackPresetV2OffersLow), CK = (0, pK.useRef)(!1);
      (0, pK.useEffect)((() => {
        IK && (CK.current = !0)
      }), [IK]);
      const [MK, OK] = (0, pK.useState)(null), [dK, fK] = (0, pK.useState)(null), [eK, oK] = (0, pK.useState)(null), [FK] = (0, pK.useState)(rK.h), [ZK, xK] = (0, pK.useState)(!1), [zK, TK] = (0, pK.useState)(!0), [GK, EK] = (0, pK.useState)(!1), kK = (0, aw.c)(), [lK, nK] = (0, pK.useState)(null), {
        loading: BK,
        error: Kw,
        setError: Aw,
        onFiles: Uw
      } = (0, JK.g)((async KK => {
        const wK = await (0, VK.loadPageShaderPackCompiler)();
        if (!wK) return void Aw(uK("shaderPack:compilerUnavailable"));
        fK(wK);
        const iK = (0, WK.toStoredShaderPack)(KK, await (0, UK.h)(wK, KK.files));
        await (0, WK.saveShaderPack)(iK, wK) ? (OK(null), gK(iK), vw(qK, iK, wK)) : Aw(uK("shaderPack:saveFailed"))
      }));

      function vw(KK, wK, pK) {
        (0, tK.noteShaderPackPresetV2Changed)(),
        function(KK, wK, iK, pK) {
          return iK || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || NK(KK, pK) || NK(wK, pK)
        }(KK, wK, (0, QK.e)(), pK, CK.current) && ((0, QK.h)(), iK(PK.e))
      }
      async function sw(KK, wK) {
        TK(!0), nK(KK), Aw(null);
        try {
          await wK()
        } catch (iK) {
          console.error("Failed to change the shader pack", iK), Aw(uK("shaderPack:unexpectedError"))
        } finally {
          TK(!1), nK(null)
        }
      }(0, pK.useEffect)((() => {
        let KK = !1;
        return async function() {
          const wK = (0, XK.hasUsableWebGpuAdapter)(),
            [iK, pK] = await Promise.all([(0, vK.g)(), (0, WK.loadOwnShaderPack)()]);
          if (KK) return;
          gK(iK), OK(pK), EK(!0), TK(!1);
          const aK = null !== iK ? (0, VK.loadPageShaderPackCompiler)() : null,
            AK = await wK;
          if (KK) return;
          oK(AK), AK || (0, Vw.g)().then((wK => {
            KK || xK(wK)
          }));
          const rK = await aK;
          if (KK) return;
          if (fK(rK), null === iK || null === rK) return;
          const QK = await (0, sK.withCurrentPreset)(iK, rK),
            jK = AK && !(0, aw.c)() && (0, WK.shaderPackNeedsCheck)(QK, rK) ? await (0, UK.f)(QK, rK) : QK;
          KK || jK === iK || gK((KK => KK === iK ? jK : KK))
        }().catch((wK => {
          console.error("Failed to load the stored shader pack", wK), KK || Aw(uK("shaderPack:unexpectedError"))
        })).finally((() => {
          KK || (TK(!1), EK(!1))
        })), () => {
          KK = !0
        }
      }), []);
      const jw = null !== lK && void 0 !== lK ? lK : zK ? null : LK(qK, IK),
        tw = Ww(qK),
        Rw = null !== tw && void 0 !== tw ? tw : MK,
        Pw = {
          checking: GK,
          webGpuUsable: eK,
          changePending: (0, QK.e)(),
          compiler: dK,
          t: uK
        };
      return (0, bK.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, bK.jsx)("div", {
          className: "ShaderPackIntro",
          children: uK("shaderPack:intro")
        }), (0, bK.jsx)(DK, {
          value: jw,
          onChange: function(KK) {
            const wK = LK(qK, IK);
            KK !== wK && ("custom" === KK && null === MK || (0, pw.reportAnalyticsClick)({
              id: rw[KK],
              value: wK
            }), "custom" !== KK ? function(KK) {
              if ("low" === KK && hK) return sw("low", (async () => {
                if (!await (0, WK.switchShaderPack)(null, dK)) return void Aw(uK("shaderPack:saveFailed"));
                (0, tK.noteShaderPackPresetV2BackToArm)();
                const KK = Ww(qK);
                null !== KK && OK(KK), gK(null), (0, QK.h)(), iK(PK.e)
              }));
              sw(KK, (async () => {
                let wK = dK,
                  iK = null;
                if ("none" !== KK) {
                  if (wK = await (0, VK.loadPageShaderPackCompiler)(), !wK) return void Aw(uK("shaderPack:compilerUnavailable"));
                  fK(wK);
                  const pK = await (0, sK.loadShaderPackPreset)(KK);
                  iK = (0, sK.toStoredPreset)(pK, await (0, UK.h)(wK, pK.files, KK), KK)
                }
                if (!await (0, WK.switchShaderPack)(iK, wK)) return void Aw(uK("shaderPack:saveFailed"));
                "low" === KK && (0, jK.noteLowPresetChosen)();
                const pK = Ww(qK);
                null !== pK && OK(pK), gK(iK), vw(kK ? null : qK, iK, wK)
              }))
            }(KK) : null !== MK ? sw("custom", (async () => {
              const KK = null !== dK && void 0 !== dK ? dK : await (0, VK.loadPageShaderPackCompiler)();
              fK(KK);
              const wK = await (0, WK.restoreOwnShaderPack)(KK);
              if (null !== wK) {
                if (OK(null), gK(wK), vw(qK, wK, KK), eK && null !== KK && (0, WK.shaderPackNeedsCheck)(wK, KK)) {
                  EK(!0);
                  try {
                    const iK = await (0, UK.f)(wK, KK);
                    gK((KK => KK === wK ? iK : KK))
                  } finally {
                    EK(!1)
                  }
                }
              } else Aw(uK("shaderPack:saveFailed"))
            })) : YK(RK.f))
          },
          busy: zK || BK,
          presetsDisabled: GK || !0 !== eK,
          lowOffered: hK,
          onlyNone: kK,
          ownPackName: null !== (wK = null === Rw || void 0 === Rw ? void 0 : Rw.manifest.name) && void 0 !== wK ? wK : null,
          t: uK
        }), kK ? (0, bK.jsx)("div", {
          className: "SettingsBoxWarning",
          children: uK(null !== qK ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === eK && !HK(jw, qK, hK) && (0, bK.jsx)("div", {
          className: "SettingsBoxWarning",
          children: uK(FK ? "shaderPack:needsWebGpuDisabledUntilRestart" : ZK ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== Kw && (0, bK.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [uK("general:error"), ": ", Kw]
        }), (0, sK.isShaderPackPreset)(jw) && !kK && (0, bK.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === qK || void 0 === qK ? void 0 : qK.preset) === jw && null === lK ? (0, bK.jsx)(ww, {
            stored: qK,
            ...Pw
          }) : IK && null === lK ? (0, bK.jsx)(iw, {
            webGpuUsable: eK,
            changePending: (0, QK.e)(),
            t: uK
          }) : (0, bK.jsx)("div", {
            className: "ShaderPackStatus",
            children: uK("shaderPack:statusChecking")
          })
        }), (0, bK.jsx)(mK, {
          to: RK.f,
          className: "ShaderPackBrowseLink",
          children: (0, bK.jsx)(aK.k, {
            className: "ShaderPackBrowseButton",
            children: uK("shaderPackListing:browse")
          })
        }), Rw && (0, bK.jsx)(Xw, {
          pack: Rw,
          keptAside: null === tw,
          removeDisabled: zK || BK,
          QJ: function() {
            return sw(null, (async () => {
              if (null === Ww(qK)) return await (0, WK.forgetOwnShaderPack)(), void OK(null);
              await (0, WK.removeShaderPack)(), gK(null), vw(kK ? null : qK, null, dK)
            }))
          },
          paused: kK,
          ...Pw
        }), (0, bK.jsx)(JK.c, {
          busy: zK || BK || GK,
          disabled: zK || BK || GK || !0 !== eK || kK,
          onFiles: Uw,
          footer: XK.featureFlags.isOwnTopLevelSite && (0, bK.jsx)(cK.c, {
            className: "ShaderPackCategoryHelp"
          })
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
  11154: (KK, wK, iK) => {
    iK.d(wK, {
      B: () => jK,
      F: () => LK,
      J: () => hK,
      M: () => vK,
      P: () => dK,
      Q: () => MK,
      U: () => OK,
      W: () => QK,
      Z: () => VK,
      _: () => DK,
      cb: () => JK,
      d: () => rK,
      eb: () => RK,
      f: () => tK,
      hb: () => HK,
      i: () => gK,
      k: () => sK,
      l: () => NK,
      o: () => WK,
      s: () => bK,
      w: () => fK,
      y: () => UK
    });
    var pK = iK(11163),
      aK = iK(414),
      AK = iK(7734),
      XK = iK(8014);
    const VK = `${XK.f}/publish`,
      rK = "/docs/shaders";

    function QK(KK) {
      return `${XK.f}/${encodeURIComponent(KK)}`
    }

    function WK(KK) {
      return KK.playerHasRank("developer") || KK.playerHasRank("admin")
    }
    const UK = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      vK = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function sK(KK, wK) {
      return KK.withFeatures.includes(wK) ? "with" : KK.withoutFeatures.includes(wK) ? "without" : null
    }

    function jK(KK) {
      return null === KK ? "with" : "with" === KK ? "without" : null
    }

    function tK(KK) {
      return "with" === KK ? "only" : null === KK ? "include" : void 0
    }

    function RK(KK, wK) {
      const iK = sK(KK, wK),
        pK = KK => KK.filter((KK => KK !== wK));
      return {
        withFeatures: null === iK ? [...KK.withFeatures, wK] : pK(KK.withFeatures),
        withoutFeatures: "with" === iK ? [...KK.withoutFeatures, wK] : pK(KK.withoutFeatures)
      }
    }
    const cK = "section",
      PK = "sort",
      uK = "filters",
      YK = "q",
      qK = "banned",
      gK = "popular",
      IK = "strict";

    function LK(KK) {
      var wK, iK, aK;
      const XK = KK.get(cK),
        VK = (null !== (wK = KK.get(uK)) && void 0 !== wK ? wK : IK).split(","),
        rK = KK.get(qK);
      return {
        section: "favourites" === XK || "mine" === XK ? XK : "explore",
        sort: null !== (iK = pK.y.find((wK => wK === KK.get(PK)))) && void 0 !== iK ? iK : gK,
        withFeatures: UK.filter((KK => VK.includes(KK) && !VK.includes(`-${KK}`))),
        withoutFeatures: UK.filter((KK => VK.includes(`-${KK}`))),
        searchQuery: (null === (aK = KK.get(YK)) || void 0 === aK ? void 0 : aK.slice(0, pK.M)) || null,
        pageNumber: (0, AK.g)(KK.get(AK.c)),
        banned: "only" === rK ? "with" : "include" === rK ? null : "without"
      }
    }

    function HK(KK, wK) {
      var iK;
      const pK = CK(wK);
      (0, AK.k)(KK, cK, "explore" === wK.section ? null : wK.section), (0, AK.k)(KK, PK, wK.sort === gK ? null : wK.sort), (0, AK.k)(KK, uK, pK === IK ? null : pK), (0, AK.k)(KK, YK, wK.searchQuery), (0, AK.k)(KK, qK, null !== (iK = tK(wK.banned)) && void 0 !== iK ? iK : null), (0, AK.l)(KK, wK.pageNumber)
    }

    function hK(KK) {
      const wK = new URLSearchParams;
      return HK(wK, {
        section: "explore",
        sort: gK,
        withFeatures: "strict" === KK ? [KK] : [KK, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${XK.f}?${wK.toString()}`
    }

    function NK(KK) {
      return CK(KK) === IK
    }

    function bK(KK) {
      return null !== KK.searchQuery || "with" === KK.banned || CK(KK) !== IK
    }

    function CK(KK) {
      return UK.flatMap((wK => {
        const iK = sK(KK, wK);
        return "with" === iK ? [wK] : "without" === iK ? [`-${wK}`] : []
      })).join(",")
    }
    const DK = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      JK = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function MK(KK) {
      return Math.round(100 * Math.max(0, 1 - 1 / KK))
    }

    function OK(KK, wK, iK, aK) {
      const AK = [];
      KK.isBanned && AK.push({
        tone: "warning",
        text: aK("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: XK
      } = KK;
      if (null === KK.brokenError || XK && !XK.error || AK.push({
          tone: "warning",
          text: aK("shaderPackListing:ownerBroken"),
          detail: KK.brokenError
        }), null !== XK && void 0 !== XK && XK.error) AK.push({
        tone: "warning",
        text: aK(wK ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, pK.n)(XK.error) ? null : XK.error
      });
      else if (XK) {
        const KK = null === XK.renderNotBefore ? 0 : XK.renderNotBefore - iK,
          pK = String(Math.ceil(KK / 6e4)),
          VK = aK(wK ? KK > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : KK > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: pK
          });
        AK.push({
          tone: "info",
          text: VK,
          detail: null
        })
      }
      return KK.listed || AK.push({
        tone: "info",
        text: aK("shaderPackListing:ownerUnlisted"),
        detail: null
      }), AK
    }

    function dK(KK) {
      return Math.max(1, Math.round(KK / 1024))
    }

    function fK(KK, wK, iK) {
      return KK instanceof aK.b && KK.errorMessageForUser ? KK.errorMessageForUser : wK(iK)
    }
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
  11163: (KK, wK, iK) => {
    iK.d(wK, {
      C: () => VK,
      D: () => XK,
      G: () => pK,
      I: () => vK,
      M: () => WK,
      N: () => qK,
      Q: () => UK,
      S: () => QK,
      c: () => tK,
      g: () => cK,
      j: () => RK,
      k: () => sK,
      n: () => YK,
      p: () => jK,
      q: () => IK,
      r: () => rK,
      t: () => aK,
      u: () => gK,
      y: () => AK
    });
    const pK = ["forest", "desert", "water", "night", "cave"];
    const aK = {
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
      AK = ["popular", "updated", "newest"],
      XK = 3,
      VK = 32,
      rK = 300;

    function QK(KK, wK) {
      return KK.slice(0, wK).replace(/[\uD800-\uDBFF]$/, "")
    }
    const WK = 64,
      UK = 512,
      vK = 18e5;

    function sK(KK) {
      const wK = KK,
        iK = null === wK || void 0 === wK ? void 0 : wK.files;
      return "number" === typeof(null === wK || void 0 === wK ? void 0 : wK.apiVersion) && "string" === typeof wK.name && (null === wK.author || "string" === typeof wK.author) && (void 0 === wK.keepCircleShadows || "boolean" === typeof wK.keepCircleShadows) && "object" === typeof iK && null !== iK && Object.values(iK).every((KK => "string" === typeof KK))
    }

    function jK(KK, wK) {
      return {
        apiVersion: wK.apiVersion,
        name: KK.name,
        author: KK.ownerName,
        description: KK.description || null,
        keepCircleShadows: !0 === wK.keepCircleShadows
      }
    }
    const tK = "Bloxdhub",
      RK = "https://bloxdhub.com/shaders";

    function cK(KK) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(KK)}`
    }
    const PK = "Screenshot generation failed.",
      uK = "Its screenshots couldn't be generated:";

    function YK(KK) {
      var wK;
      return KK === PK || null !== (wK = null === KK || void 0 === KK ? void 0 : KK.startsWith(uK)) && void 0 !== wK && wK
    }

    function qK(KK, wK) {
      return `shaderPacks/${KK}/${wK}.json`
    }

    function gK(KK, wK, iK, pK) {
      return null === wK.renderId ? IK(KK, wK.baselineVersion, iK, pK) : `${KK}/${function(KK,wK,iK,pK){return`shaderPacks/${KK}/${wK}/${iK}-${pK}.webp`}(wK.packId,wK.renderId,iK,pK)}`
    }

    function IK(KK, wK, iK, pK) {
      return `${KK}/${function(KK,wK,iK){return`shaderPacks/baseline/${KK}/${wK}-${iK}.webp`}(wK,iK,pK)}`
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);