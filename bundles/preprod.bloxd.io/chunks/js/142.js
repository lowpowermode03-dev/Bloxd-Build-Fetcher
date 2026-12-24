export const id = 142;
export const ids = [142, 204];
export const modules = {
  44547: (ii, ui, Ui) => {
    Ui.r(ui), Ui.d(ui, {
      ShaderPackCategory: () => Pu
    });
    var ei = Ui(80),
      Ri = Ui(1939),
      Wi = Ui(1470),
      mi = Ui(121),
      li = Ui(10607),
      Gi = Ui(1017),
      Ii = Ui(6157),
      vi = Ui(10652),
      Si = Ui(10641),
      Pi = Ui(10660),
      Di = Ui(10646),
      Zi = Ui(6131),
      Xi = Ui(6167),
      Qi = Ui(8208),
      zi = Ui(10669),
      Yi = Ui(10690),
      di = Ui(5328),
      si = Ui(8369),
      Oi = Ui(6149),
      ti = Ui(6174);
    const Ti = ["none", ...Di.SHADER_PACK_PRESETS, "custom"];

    function qi(ii, ui) {
      return null === ii && ui ? "low" : function(ii) {
        return null === ii ? "none" : (0, Di.isShaderPackPreset)(ii.preset) ? ii.preset : "custom"
      }(ii)
    }

    function gi(ii, ui, Ui) {
      return "low" === ii && ti.f && (Ui || null !== ui && (0, ti.k)(ui))
    }

    function ri(ii, ui) {
      return ii ? "checking" : !1 === ui ? "noWebGpu" : "unchecked"
    }

    function ki(ii, ui) {
      const Ui = (0, vi.storedPackOutcome)(ii, ui);
      return "none" !== Ui.kind || "noCompiler" === Ui.reason || "presetOff" === Ui.reason && null !== ii && null !== ui && (0, vi.shaderPackNeedsCheck)(ii, ui)
    }
    var ji = Ui(1366);
    const ni = {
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

    function Vi(ii) {
      let {
        value: ui,
        onChange: Ui,
        busy: ei,
        presetsDisabled: Ri,
        lowOffered: Wi = !1,
        onlyNone: mi,
        ownPackName: li,
        t: Gi
      } = ii;
      const Ii = Ti.map((ii => {
        const ui = ni[ii];
        return {
          value: ii,
          label: (0, ji.jsxs)(ji.Fragment, {
            children: [(0, ji.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Gi(ui.title)
            }), (0, ji.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === ii && null !== li ? (0, si.i)(Gi, "shaderPack:customSubtitlePack", {
                name: li
              }) : Gi(ui.subtitle)
            })]
          }),
          disabled: ei || mi && "none" !== ii || (0, Di.isShaderPackPreset)(ii) && Ri && !("low" === ii && Wi)
        }
      }));
      return (0, ji.jsx)(di.e, {
        className: "ShaderPackChoices",
        options: Ii,
        value: ui,
        onChange: Ui,
        ariaLabel: Gi("settingsMenu:shaderPack")
      })
    }
    var Hi = Ui(10598),
      Ei = Ui(2020),
      fi = Ui(2013),
      Ni = Ui(22),
      yi = Ui(2616),
      Ki = Ui(2190),
      ci = Ui(1329),
      oi = Ui(1347),
      Fi = Ui(135),
      xi = Ui(10469);

    function ai() {
      const {
        gameState: ii
      } = (0, Ni.j)(["gameState"]);
      return "landingPage" === ii || "studio" === ii ? "inPlace" : mi.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function Ai() {
      const {
        pathname: ii,
        search: ui
      } = (0, Ei.x)();
      return function() {
        let {
          returnPath: Ui = `${ii}${ui}`,
          leavesGame: ei = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, Qi.H)(Ui, !ei && (0, oi.m)(ci.h.stack())), (0, Ki.e)()
      }
    }

    function Mi(ii) {
      const ui = Ai(),
        Ui = (0, fi.useNavigatePreserveSearch)(),
        Ri = (0, ei.useRef)(!1);
      return ei => {
        if ("newTab" !== ii) return "inPlace" === ii ? (ui(), void Ui(ei)) : void(Ri.current || (Ri.current = !0, async function() {
          const ii = "shaderPackListing:leaveGameToBrowse";
          return yi.gameBridge.latest("connectedGame").replay ? (0, xi.c)(ii) : (0, xi.g)(ii)
        }().then((ii => {
          ii && (ui({
            returnPath: "/",
            leavesGame: !0
          }), Ui(ei))
        })).finally((() => {
          Ri.current = !1
        }))));
        window.open(Fi.currentUrl.mergeSearchParamsInto(ei), "_blank", "noopener")
      }
    }

    function bi(ii) {
      let {
        to: ui,
        className: Ui,
        children: ei
      } = ii;
      const Ri = ai(),
        Wi = Ai(),
        mi = Mi(Ri);
      return "leaveGame" === Ri ? (0, ji.jsx)("a", {
        className: Ui,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          mi(ui)
        },
        onKeyDown: ii => {
          "Enter" === ii.key && ii.target === ii.currentTarget && (ii.preventDefault(), mi(ui))
        },
        children: ei
      }) : (0, ji.jsx)(fi.LinkPreserveSearch, {
        to: ui,
        className: Ui,
        target: "newTab" === Ri ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === Ri && Wi()
        },
        children: ei
      })
    }
    var Ji = Ui(1320),
      wi = Ui.n(Ji),
      Bi = Ui(8378),
      Li = Ui(1845),
      Ci = Ui(10590);
    const iu = {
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
      uu = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function Uu(ii, ui, Ui) {
      const ei = void 0 !== ui.preset ? uu[ii] : void 0;
      return void 0 !== ei ? ei : "failed" === ii && Ui ? "shaderPack:notThisBrowser" : "failedRecheck" === ii && ui.listing ? "shaderPack:statusFailedRecheckListed" : iu[ii]
    }

    function eu(ii) {
      var ui, Ui;
      let {
        stored: ei,
        checking: Ri,
        webGpuUsable: Wi,
        changePending: mi,
        compiler: li,
        t: Gi
      } = ii;
      const Ii = function(ii, ui, Ui, ei, Ri) {
          const Wi = (0, vi.storedPackOutcome)(ii, Ri);
          return "none" === Wi.kind ? "noCompiler" === Wi.reason ? ui ? "checking" : "noCompiler" : "presetOff" === Wi.reason ? (0, vi.shaderPackNeedsCheck)(ii, Ri) ? ri(ui, Ui) : "failedRecheck" : "otherApiVersion" === Wi.reason ? "wrongApiVersion" : "failed" : (0, Oi.x)() ? "harnessBuild" : "blocked" === Wi.kind ? (0, vi.shaderPackNeedsCheck)(ii, Ri) ? ri(ui, Ui) : "failedRecheck" : !1 !== Ui || ti.f && (0, ti.k)(ii) ? ei ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(ei, Ri, Wi, mi, li),
        Pi = "failed" === Ii || "failedRecheck" === Ii,
        Di = Pi || "wrongApiVersion" === Ii || "noCompiler" === Ii,
        Zi = "ready" === Ii || "readyAfterReload" === Ii,
        Xi = Zi ? ei.validation.offInStrict : [],
        Qi = Pi ? (0, Si.c)(ei.validation) : null,
        zi = null !== (ui = null === Qi || void 0 === Qi ? void 0 : Qi.warnings) && void 0 !== ui ? ui : Zi && null !== (Ui = ei.validation.warnings) && void 0 !== Ui ? Ui : [];
      return (0, ji.jsxs)(ji.Fragment, {
        children: [(0, ji.jsxs)("div", {
          className: wi()("ShaderPackStatus", {
            Ready: "ready" === Ii,
            Failed: Di
          }),
          children: ["ready" === Ii && (0, ji.jsx)(Li.e, {
            name: "circle-check"
          }), Di && (0, ji.jsx)(Li.e, {
            name: "triangle-exclamation"
          }), "harnessBuild" === Ii ? (0, Oi.g)() : Gi(Uu(Ii, ei, !0 === (null === Qi || void 0 === Qi ? void 0 : Qi.forWarnings)), {
            packVersion: String(ei.manifest.apiVersion),
            version: String(Bi.c)
          })]
        }), Qi && (0, ji.jsx)(Ci.e, {
          diagnostics: Qi.errors,
          more: ei.validation.moreErrors,
          t: Gi
        }), (0, ji.jsx)(Ci.i, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Xi,
          t: Gi
        }), (0, ji.jsx)(Ci.i, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: zi,
          t: Gi
        })]
      })
    }

    function Ru(ii) {
      let {
        webGpuUsable: ui,
        changePending: Ui,
        t: ei
      } = ii;
      const Ri = function(ii) {
        let ui = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== ii || ti.f ? ui ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(ui, Ui);
      return (0, ji.jsxs)("div", {
        className: wi()("ShaderPackStatus", {
          Ready: "ready" === Ri
        }),
        children: ["ready" === Ri && (0, ji.jsx)(Li.e, {
          name: "circle-check"
        }), ei(iu[Ri])]
      })
    }
    var Wu = Ui(1970),
      mu = Ui(1082);

    function lu(ii) {
      let {
        pack: ui,
        keptAside: Ui,
        removeDisabled: ei,
        kN: Wi,
        paused: mi,
        t: li,
        ...Gi
      } = ii;
      const {
        name: Ii,
        author: vi,
        description: Si
      } = ui.manifest;
      return (0, ji.jsxs)("div", {
        className: wi()("SettingBox ShaderPackSummary", {
          KeptAside: Ui
        }),
        children: [(0, ji.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, ji.jsxs)("div", {
            children: [(0, ji.jsx)("div", {
              className: "ShaderPackName",
              children: Ii
            }), vi && (0, ji.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, si.i)(li, "shaderPack:byAuthor", {
                author: vi
              })
            }), Si && (0, ji.jsx)("div", {
              className: "ShaderPackDescription",
              children: Si
            }), ui.listing && (0, ji.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, ji.jsx)(bi, {
                to: (0, Qi.cb)(ui.listing.packId),
                className: "ShaderPackListingLink",
                children: li("shaderPackListing:openPackPage")
              })
            })]
          }), (0, ji.jsx)(Ri.P, {
            disabled: ei,
            onClick: Wi,
            children: li("shaderPack:removePack")
          })]
        }), !Ui && !mi && (0, ji.jsx)(eu, {
          stored: ui,
          t: li,
          ...Gi
        })]
      })
    }
    var Gu = Ui(39229);
    const Iu = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function vu(ii) {
      const [ui, Ui] = (0, ei.useState)(ii);
      return (0, ei.useEffect)((() => {
        function ui() {
          Ui(ii())
        }
        return ui(), (0, Xi.subscribeShaderPackPresetV2)(ui)
      }), [ii]), ui
    }

    function Su(ii) {
      return null !== ii && void 0 === ii.preset ? ii : null
    }

    function Pu(ii) {
      var ui;
      let {
        setApplySettingsCallback: Ui
      } = ii;
      const {
        t: di
      } = (0, Wi.H)(), si = Mi(ai()), [Oi, ti] = (0, ei.useState)(null), Ti = vu(Xi.shaderPackPresetV2ShowsLow) && null === Oi, ri = vu(Xi.shaderPackPresetV2OffersLow), ni = (0, ei.useRef)(!1);
      (0, ei.useEffect)((() => {
        Ti && (ni.current = !0)
      }), [Ti]);
      const [Ei, fi] = (0, ei.useState)(null), [Ni, yi] = (0, ei.useState)(null), [Ki, ci] = (0, ei.useState)(null), [oi] = (0, ei.useState)(Gi.k), [Fi, xi] = (0, ei.useState)(!1), [Ai, Ji] = (0, ei.useState)(!0), [wi, Bi] = (0, ei.useState)(!1), Li = (0, mu.e)(), [Ci, iu] = (0, ei.useState)(null), {
        loading: uu,
        error: Uu,
        setError: Pu,
        onFiles: Du
      } = (0, Hi.i)((async ii => {
        const ui = await (0, li.loadPageShaderPackCompiler)();
        if (!ui) return void Pu(di("shaderPack:compilerUnavailable"));
        yi(ui);
        const Ui = (0, vi.toStoredShaderPack)(ii, await (0, Si.i)(ui, ii.files));
        await (0, vi.saveShaderPack)(Ui, ui) ? (fi(null), ti(Ui), Zu(Oi, Ui, ui)) : Pu(di("shaderPack:saveFailed"))
      }));

      function Zu(ii, ui, ei) {
        (0, Xi.noteShaderPackPresetV2Changed)(),
        function(ii, ui, Ui, ei) {
          return Ui || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || ki(ii, ei) || ki(ui, ei)
        }(ii, ui, (0, Ii.d)(), ei, ni.current) && ((0, Ii.f)(), Ui(Yi.j))
      }
      async function Xu(ii, ui) {
        Ji(!0), iu(ii), Pu(null);
        try {
          await ui()
        } catch (Ui) {
          console.error("Failed to change the shader pack", Ui), Pu(di("shaderPack:unexpectedError"))
        } finally {
          Ji(!1), iu(null)
        }
      }(0, ei.useEffect)((() => {
        let ii = !1;
        return async function() {
          const ui = (0, mi.hasUsableWebGpuAdapter)(),
            [Ui, ei] = await Promise.all([(0, Pi.g)(), (0, vi.loadOwnShaderPack)()]);
          if (ii) return;
          ti(Ui), fi(ei), Bi(!0), Ji(!1);
          const Ri = null !== Ui ? (0, li.loadPageShaderPackCompiler)() : null,
            Wi = await ui;
          if (ii) return;
          ci(Wi), Wi || (0, Gu.f)().then((ui => {
            ii || xi(ui)
          }));
          const Gi = await Ri;
          if (ii) return;
          if (yi(Gi), null === Ui || null === Gi) return;
          const Ii = await (0, Di.withCurrentPreset)(Ui, Gi),
            Zi = Wi && !(0, mu.e)() && (0, vi.shaderPackNeedsCheck)(Ii, Gi) ? await (0, Si.g)(Ii, Gi) : Ii;
          ii || Zi === Ui || ti((ii => ii === Ui ? Zi : ii))
        }().catch((ui => {
          console.error("Failed to load the stored shader pack", ui), ii || Pu(di("shaderPack:unexpectedError"))
        })).finally((() => {
          ii || (Ji(!1), Bi(!1))
        })), () => {
          ii = !0
        }
      }), []);
      const Qu = null !== Ci && void 0 !== Ci ? Ci : Ai ? null : qi(Oi, Ti),
        zu = Su(Oi),
        Yu = null !== zu && void 0 !== zu ? zu : Ei,
        du = {
          checking: wi,
          webGpuUsable: Ki,
          changePending: (0, Ii.d)(),
          compiler: Ni,
          t: di
        };
      return (0, ji.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, ji.jsx)("div", {
          className: "ShaderPackIntro",
          children: di("shaderPack:intro")
        }), (0, ji.jsx)(Vi, {
          value: Qu,
          onChange: function(ii) {
            const ui = qi(Oi, Ti);
            ii !== ui && ("custom" === ii && null === Ei || (0, Wu.reportAnalyticsClick)({
              id: Iu[ii],
              value: ui
            }), "custom" !== ii ? function(ii) {
              if ("low" === ii && ri) return Xu("low", (async () => {
                if (!await (0, vi.switchShaderPack)(null, Ni)) return void Pu(di("shaderPack:saveFailed"));
                (0, Xi.noteShaderPackPresetV2BackToArm)();
                const ii = Su(Oi);
                null !== ii && fi(ii), ti(null), (0, Ii.f)(), Ui(Yi.j)
              }));
              Xu(ii, (async () => {
                let ui = Ni,
                  Ui = null;
                if ("none" !== ii) {
                  if (ui = await (0, li.loadPageShaderPackCompiler)(), !ui) return void Pu(di("shaderPack:compilerUnavailable"));
                  yi(ui);
                  const ei = await (0, Di.loadShaderPackPreset)(ii);
                  Ui = (0, Di.toStoredPreset)(ei, await (0, Si.i)(ui, ei.files, ii), ii)
                }
                if (!await (0, vi.switchShaderPack)(Ui, ui)) return void Pu(di("shaderPack:saveFailed"));
                "low" === ii && (0, Zi.noteLowPresetChosen)();
                const ei = Su(Oi);
                null !== ei && fi(ei), ti(Ui), Zu(Li ? null : Oi, Ui, ui)
              }))
            }(ii) : null !== Ei ? Xu("custom", (async () => {
              const ii = null !== Ni && void 0 !== Ni ? Ni : await (0, li.loadPageShaderPackCompiler)();
              yi(ii);
              const ui = await (0, vi.restoreOwnShaderPack)(ii);
              if (null !== ui) {
                if (fi(null), ti(ui), Zu(Oi, ui, ii), Ki && null !== ii && (0, vi.shaderPackNeedsCheck)(ui, ii)) {
                  Bi(!0);
                  try {
                    const Ui = await (0, Si.g)(ui, ii);
                    ti((ii => ii === ui ? Ui : ii))
                  } finally {
                    Bi(!1)
                  }
                }
              } else Pu(di("shaderPack:saveFailed"))
            })) : si(Qi.Z))
          },
          busy: Ai || uu,
          presetsDisabled: wi || !0 !== Ki,
          lowOffered: ri,
          onlyNone: Li,
          ownPackName: null !== (ui = null === Yu || void 0 === Yu ? void 0 : Yu.manifest.name) && void 0 !== ui ? ui : null,
          t: di
        }), Li ? (0, ji.jsx)("div", {
          className: "SettingsBoxWarning",
          children: di(null !== Oi ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Ki && !gi(Qu, Oi, ri) && (0, ji.jsx)("div", {
          className: "SettingsBoxWarning",
          children: di(oi ? "shaderPack:needsWebGpuDisabledUntilRestart" : Fi ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== Uu && (0, ji.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [di("general:error"), ": ", Uu]
        }), (0, Di.isShaderPackPreset)(Qu) && !Li && (0, ji.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Oi || void 0 === Oi ? void 0 : Oi.preset) === Qu && null === Ci ? (0, ji.jsx)(eu, {
            stored: Oi,
            ...du
          }) : Ti && null === Ci ? (0, ji.jsx)(Ru, {
            webGpuUsable: Ki,
            changePending: (0, Ii.d)(),
            t: di
          }) : (0, ji.jsx)("div", {
            className: "ShaderPackStatus",
            children: di("shaderPack:statusChecking")
          })
        }), (0, ji.jsx)(bi, {
          to: Qi.Z,
          className: "ShaderPackBrowseLink",
          children: (0, ji.jsx)(Ri.j, {
            className: "ShaderPackBrowseButton",
            children: di("shaderPackListing:browse")
          })
        }), Yu && (0, ji.jsx)(lu, {
          pack: Yu,
          keptAside: null === zu,
          removeDisabled: Ai || uu,
          kN: function() {
            return Xu(null, (async () => {
              if (null === Su(Oi)) return await (0, vi.forgetOwnShaderPack)(), void fi(null);
              await (0, vi.removeShaderPack)(), ti(null), Zu(Li ? null : Oi, null, Ni)
            }))
          },
          paused: Li,
          ...du
        }), (0, ji.jsx)(Hi.e, {
          busy: Ai || uu || wi,
          disabled: Ai || uu || wi || !0 !== Ki || Li,
          onFiles: Du,
          footer: mi.featureFlags.isOwnTopLevelSite && (0, ji.jsx)(zi.d, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  10590: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => li,
      i: () => Gi
    });
    var ei = Ui(1845),
      Ri = Ui(8369),
      Wi = Ui(1366);
    const mi = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function li(ii) {
      let {
        diagnostics: ui,
        more: Ui = 0,
        t: ei
      } = ii;
      return (0, Wi.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [ui.map(((ii, ui) => {
          const Ui = (0, Ri.g)(ii),
            li = function(ii, ui) {
              const Ui = (0, Ri.e)(null !== ii && void 0 !== ii ? ii : []);
              if (0 === Ui.length) return null;
              return Ui.map((ii => ii.map((ii => ui(mi[ii]))).join(", "))).join("; ")
            }(ii.variants, ei);
          return (0, Wi.jsxs)("li", {
            children: [Ui && (0, Wi.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Ui
            }), ii.message, li && (0, Wi.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: ei("shaderPack:onlyIn", {
                variants: li
              })
            })]
          }, ui)
        })), Ui > 0 && (0, Wi.jsx)("li", {
          children: ei("shaderPack:moreErrors", {
            count: String(Ui)
          })
        })]
      })
    }

    function Gi(ii) {
      let {
        className: ui,
        label: Ui,
        diagnostics: Ri,
        t: mi
      } = ii;
      return 0 === Ri.length ? null : (0, Wi.jsxs)(Wi.Fragment, {
        children: [(0, Wi.jsxs)("div", {
          className: ui,
          children: [(0, Wi.jsx)(ei.e, {
            name: "triangle-exclamation"
          }), " ", mi(Ui)]
        }), (0, Wi.jsx)(li, {
          diagnostics: Ri,
          t: mi
        })]
      })
    }
  },
  10598: (ii, ui, Ui) => {
    Ui.d(ui, {
      e: () => Xi,
      i: () => Qi
    });
    var ei = Ui(80),
      Ri = Ui(1320),
      Wi = Ui.n(Ri),
      mi = Ui(8324),
      li = Ui(1956),
      Gi = Ui(1845),
      Ii = Ui(1470),
      vi = Ui(10603),
      Si = Ui(6469),
      Pi = Ui(8369),
      Di = Ui(8386),
      Zi = Ui(1366);

    function Xi(ii) {
      let {
        busy: ui,
        disabled: Ui,
        onFiles: ei,
        footer: Ri
      } = ii;
      const {
        t: vi
      } = (0, Ii.H)(), {
        getRootProps: Si,
        getInputProps: Pi,
        isDragActive: Xi,
        open: Qi
      } = (0, mi.b)({
        onDrop: ei,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Ui
      });
      return (0, Zi.jsxs)("div", {
        ...Si({
          className: Wi()("ShaderPackDropZone", {
            ActiveDrag: Xi,
            Disabled: Ui
          })
        }),
        children: [(0, Zi.jsx)("input", {
          ...Pi({
            webkitdirectory: "true"
          })
        }), (0, Zi.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [ui && (0, Zi.jsx)(li.e, {}), !ui && (0, Zi.jsxs)(Zi.Fragment, {
            children: [(0, Zi.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, Zi.jsx)(Gi.e, {
                name: "up-from-bracket"
              })
            }), (0, Zi.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: vi((0, Di.h)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, Zi.jsx)(Di.e, {
              disabled: Ui,
              openFolderPicker: Qi,
              onFiles: ei
            })]
          })]
        }), Ri && (0, Zi.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: ii => {
            ii.preventDefault()
          },
          children: Ri
        })]
      })
    }

    function Qi(ii) {
      const {
        t: ui
      } = (0, Ii.H)(), [Ui, Ri] = (0, ei.useState)(!1), [Wi, mi] = (0, ei.useState)(null), li = (0, ei.useRef)(!1);
      return {
        loading: Ui,
        error: Wi,
        setError: mi,
        onFiles: async function(Ui) {
          if (!li.current) {
            li.current = !0, Ri(!0), mi(null);
            try {
              await ii(await (0, vi.c)(Ui))
            } catch (ei) {
              ei instanceof Si.e ? mi((0, Pi.i)(ui, ei.translationKey, ei.params)) : (console.error("Failed to load the shader pack", ei), mi(ui("shaderPack:unexpectedError")))
            } finally {
              li.current = !1, Ri(!1)
            }
          }
        }
      }
    }
  },
  10669: (ii, ui, Ui) => {
    Ui.d(ui, {
      d: () => Pi
    });
    var ei = Ui(80),
      Ri = Ui(8217),
      Wi = Ui(1470),
      mi = Ui(8208),
      li = Ui(1366);
    const Gi = "\ue000",
      Ii = "\ue001",
      vi = new RegExp(`([${Gi}${Ii}])`);

    function Si(ii) {
      let {
        href: ui,
        text: Ui
      } = ii;
      return (0, li.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: ui,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Ui
      })
    }

    function Pi(ii) {
      let {
        className: ui
      } = ii;
      const {
        t: Ui
      } = (0, Wi.H)(), Pi = Ui("shaderPackListing:bloxdhubHelp", {
        site: Gi,
        docs: Ii
      }).split(vi);
      return (0, li.jsx)("p", {
        className: ui,
        children: Pi.map(((ii, ui) => ii === Gi ? (0, li.jsx)(Si, {
          href: Ri.k,
          text: Ri.c
        }, ui) : ii === Ii ? (0, li.jsx)(Si, {
          href: mi.b,
          text: Ui("shaderPackListing:docsLinkText")
        }, ui) : (0, li.jsx)(ei.Fragment, {
          children: ii
        }, ui)))
      })
    }
  },
  8208: (ii, ui, Ui) => {
    Ui.d(ui, {
      D: () => Yi,
      E: () => ji,
      H: () => Si,
      L: () => Vi,
      N: () => Qi,
      R: () => oi,
      V: () => Ki,
      Z: () => mi,
      _: () => ci,
      b: () => Gi,
      cb: () => Ii,
      e: () => di,
      eb: () => li,
      fb: () => Ni,
      g: () => ri,
      i: () => zi,
      jb: () => yi,
      l: () => Di,
      m: () => Pi,
      nb: () => si,
      p: () => Hi,
      qb: () => ni,
      r: () => Zi,
      u: () => Ei,
      y: () => Fi,
      z: () => Xi
    });
    var ei = Ui(8217),
      Ri = Ui(433),
      Wi = Ui(7320);
    const mi = "/shader-packs",
      li = `${mi}/publish`,
      Gi = "/docs/shaders";

    function Ii(ii) {
      return `${mi}/${encodeURIComponent(ii)}`
    }
    let vi = null;

    function Si(ii) {
      vi = {
        path: ii,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function Pi() {
      return vi
    }

    function Di() {
      vi = null
    }

    function Zi(ii) {
      return ii.playerHasRank("developer") || ii.playerHasRank("admin")
    }
    const Xi = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Qi = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function zi(ii, ui) {
      return ii.withFeatures.includes(ui) ? "with" : ii.withoutFeatures.includes(ui) ? "without" : null
    }

    function Yi(ii) {
      return null === ii ? "with" : "with" === ii ? "without" : null
    }

    function di(ii) {
      return "with" === ii ? "only" : null === ii ? "include" : void 0
    }

    function si(ii, ui) {
      const Ui = zi(ii, ui),
        ei = ii => ii.filter((ii => ii !== ui));
      return {
        withFeatures: null === Ui ? [...ii.withFeatures, ui] : ei(ii.withFeatures),
        withoutFeatures: "with" === Ui ? [...ii.withoutFeatures, ui] : ei(ii.withoutFeatures)
      }
    }
    const Oi = "section",
      ti = "sort",
      Ti = "filters",
      qi = "q",
      gi = "banned",
      ri = "popular",
      ki = "strict";

    function ji(ii) {
      var ui, Ui, Ri;
      const mi = ii.get(Oi),
        li = (null !== (ui = ii.get(Ti)) && void 0 !== ui ? ui : ki).split(","),
        Gi = ii.get(gi);
      return {
        section: "favourites" === mi || "mine" === mi ? mi : "explore",
        sort: null !== (Ui = ei.K.find((ui => ui === ii.get(ti)))) && void 0 !== Ui ? Ui : ri,
        withFeatures: Xi.filter((ii => li.includes(ii) && !li.includes(`-${ii}`))),
        withoutFeatures: Xi.filter((ii => li.includes(`-${ii}`))),
        searchQuery: (null === (Ri = ii.get(qi)) || void 0 === Ri ? void 0 : Ri.slice(0, ei.U)) || null,
        pageNumber: (0, Wi.e)(ii.get(Wi.d)),
        banned: "only" === Gi ? "with" : "include" === Gi ? null : "without"
      }
    }

    function ni(ii, ui) {
      var Ui;
      const ei = fi(ui);
      (0, Wi.f)(ii, Oi, "explore" === ui.section ? null : ui.section), (0, Wi.f)(ii, ti, ui.sort === ri ? null : ui.sort), (0, Wi.f)(ii, Ti, ei === ki ? null : ei), (0, Wi.f)(ii, qi, ui.searchQuery), (0, Wi.f)(ii, gi, null !== (Ui = di(ui.banned)) && void 0 !== Ui ? Ui : null), (0, Wi.i)(ii, ui.pageNumber)
    }

    function Vi(ii) {
      const ui = new URLSearchParams;
      return ni(ui, {
        section: "explore",
        sort: ri,
        withFeatures: "strict" === ii ? [ii] : [ii, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${mi}?${ui.toString()}`
    }

    function Hi(ii) {
      return fi(ii) === ki
    }

    function Ei(ii) {
      return null !== ii.searchQuery || "with" === ii.banned || fi(ii) !== ki
    }

    function fi(ii) {
      return Xi.flatMap((ui => {
        const Ui = zi(ii, ui);
        return "with" === Ui ? [ui] : "without" === Ui ? [`-${ui}`] : []
      })).join(",")
    }
    const Ni = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      yi = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ki(ii) {
      return Math.round(100 * Math.max(0, 1 - 1 / ii))
    }

    function ci(ii, ui, Ui, Ri) {
      const Wi = [];
      ii.isBanned && Wi.push({
        tone: "warning",
        text: Ri("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: mi
      } = ii;
      if (null === ii.brokenError || mi && !mi.error || Wi.push({
          tone: "warning",
          text: Ri("shaderPackListing:ownerBroken"),
          detail: ii.brokenError
        }), null !== mi && void 0 !== mi && mi.error) Wi.push({
        tone: "warning",
        text: Ri(ui ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, ei.p)(mi.error) ? null : mi.error
      });
      else if (mi) {
        const ii = null === mi.renderNotBefore ? 0 : mi.renderNotBefore - Ui,
          ei = String(Math.ceil(ii / 6e4)),
          li = Ri(ui ? ii > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ii > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: ei
          });
        Wi.push({
          tone: "info",
          text: li,
          detail: null
        })
      }
      return ii.listed || Wi.push({
        tone: "info",
        text: Ri("shaderPackListing:ownerUnlisted"),
        detail: null
      }), Wi
    }

    function oi(ii) {
      return Math.max(1, Math.round(ii / 1024))
    }

    function Fi(ii, ui, Ui) {
      return ii instanceof Ri.d && ii.errorMessageForUser ? ii.errorMessageForUser : ui(Ui)
    }
  },
  10630: (ii, ui, Ui) => {
    Ui.d(ui, {
      b: () => mi,
      shaderPackTextures: () => li
    });
    var ei = Ui(8383);
    let Ri = null,
      Wi = null;

    function mi() {
      return Wi ??= Promise.all([Ui.e(101), Ui.e(178)]).then((() => Ui(43852))).then((ii => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: ui,
          textureNameToIndex: Ui,
          textureAnimationData: Wi
        } = ii;
        return Ri ??= (0, ei.j)(Ui, Wi, ui), Ri
      })), Wi
    }

    function li() {
      if (null === Ri) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Ri
    }
  },
  10641: (ii, ui, Ui) => {
    Ui.d(ui, {
      c: () => vi,
      g: () => Di,
      i: () => Si
    });
    var ei = Ui(6174),
      Ri = Ui(10646),
      Wi = Ui(10652),
      mi = Ui(10630),
      li = Ui(792);
    const Gi = 100,
      Ii = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function vi(ii) {
      var ui;
      const Ui = null !== (ui = ii.warnings) && void 0 !== ui ? ui : [],
        ei = ii.errors.length > 0 && 0 === ii.moreErrors && ii.errors.every((ii => null !== ii.file && Ii.some((ui => ii.message.includes(ui))) && Ui.some((ui => ui.file === ii.file && ui.line === ii.line))));
      return ei ? {
        forWarnings: ei,
        errors: Ui,
        warnings: []
      } : {
        forWarnings: ei,
        errors: ii.errors,
        warnings: Ui
      }
    }

    function Si(ii, ui, Ui) {
      let ei = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, li.z)();
      return Pi(ii, ii.JF(ui, (0, mi.shaderPackTextures)()), Ui, ei)
    }
    async function Pi(ii, ui, Ui, Ri) {
      if (ui.errors.length > 0) return Zi(ii, ui.errors, ui);
      const Wi = await
      function(ii) {
        return (0, li.d)(ii, "validate the shader pack")
      }(Ri);
      if (!Wi) return null;
      if (void 0 !== Ui && (0, ei.y)(Ui)) return Zi(ii, [], ui);
      const mi = await async function(ii) {
        try {
          return await ii.requestDevice()
        } catch (ui) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", ui), null
        }
      }(Wi);
      if (!mi) return null;
      let Gi = !1;
      mi.lost.then((() => {
        Gi = !0
      }));
      try {
        const Ui = await Promise.all(ui.validationModules.map((ui => async function(ii, ui, Ui) {
          ui.pushErrorScope("validation");
          const ei = ui.createShaderModule({
              code: Ui.code
            }),
            Ri = ui.popErrorScope(),
            {
              messages: Wi
            } = await ei.getCompilationInfo(),
            mi = Wi.filter((ii => "error" === ii.type)).map((ui => ii.mapValidationMessage(Ui, ui))),
            li = await Ri;
          li && 0 === mi.length && mi.push({
            file: null,
            line: 0,
            message: li.message,
            variants: [Ui.key]
          });
          return mi
        }(ii, mi, ui))));
        return Gi ? null : Zi(ii, ii.Rx(Ui.flat()), ui)
      } catch (Ii) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Ii), null
      } finally {
        mi.destroy()
      }
    }
    async function Di(ii, ui) {
      var Ui, ei;
      let Gi = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => ui.JF((0, Wi.storedShaderPackFiles)(ii), (0, mi.shaderPackTextures)());
      if (!(0, Wi.shaderPackNeedsCheck)(ii, ui) || (0, Wi.isOtherApiVersion)(ii) || null !== (Ui = ii.validation) && void 0 !== Ui && Ui.failedInGame) return ii;
      const Ii = await Pi(ui, Gi(), (0, Ri.shippedPresetOf)(ii), (0, li.z)());
      if (!Ii) return ii;
      const vi = !1 === (null === (ei = ii.validation) || void 0 === ei ? void 0 : ei.ok) && !ii.validation.fromRecheck,
        Si = {
          ...ii,
          validation: vi ? Ii : {
            ...Ii,
            fromRecheck: !0
          }
        };
      return await (0, Wi.replaceShaderPack)(ii, Si, ui) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Si
    }

    function Zi(ii, ui, Ui) {
      return {
        headerVersion: (0, Wi.pageShaderPackValidationVersion)(ii),
        ok: 0 === ui.length,
        errors: ui.slice(0, Gi),
        moreErrors: Math.max(0, ui.length - Gi),
        offInStrict: Ui.offInStrict,
        warnings: Ui.warnings
      }
    }
  },
  8217: (ii, ui, Ui) => {
    Ui.d(ui, {
      C: () => Ri,
      G: () => ti,
      K: () => Wi,
      L: () => li,
      N: () => mi,
      Q: () => ei,
      S: () => Pi,
      U: () => vi,
      Y: () => Oi,
      Z: () => Si,
      _: () => Ii,
      c: () => Xi,
      g: () => zi,
      k: () => Qi,
      o: () => Di,
      p: () => si,
      s: () => Zi,
      v: () => Ti,
      z: () => Gi
    });
    const ei = ["forest", "desert", "water", "night", "cave"];
    const Ri = {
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
      Wi = ["popular", "updated", "newest"],
      mi = 3,
      li = 32,
      Gi = 300;

    function Ii(ii, ui) {
      return ii.slice(0, ui).replace(/[\uD800-\uDBFF]$/, "")
    }
    const vi = 64,
      Si = 512,
      Pi = 18e5;

    function Di(ii) {
      const ui = ii,
        Ui = null === ui || void 0 === ui ? void 0 : ui.files;
      return "number" === typeof(null === ui || void 0 === ui ? void 0 : ui.apiVersion) && "string" === typeof ui.name && (null === ui.author || "string" === typeof ui.author) && (void 0 === ui.keepCircleShadows || "boolean" === typeof ui.keepCircleShadows) && "object" === typeof Ui && null !== Ui && Object.values(Ui).every((ii => "string" === typeof ii))
    }

    function Zi(ii, ui) {
      return {
        apiVersion: ui.apiVersion,
        name: ii.name,
        author: ii.ownerName,
        description: ii.description || null,
        keepCircleShadows: !0 === ui.keepCircleShadows
      }
    }
    const Xi = "Bloxdhub",
      Qi = "https://bloxdhub.com/shaders";

    function zi(ii) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ii)}`
    }
    const Yi = "Screenshot generation failed.",
      di = "Its screenshots couldn't be generated:";

    function si(ii) {
      var ui;
      return ii === Yi || null !== (ui = null === ii || void 0 === ii ? void 0 : ii.startsWith(di)) && void 0 !== ui && ui
    }

    function Oi(ii, ui) {
      return `shaderPacks/${ii}/${ui}.json`
    }

    function ti(ii, ui, Ui, ei) {
      return null === ui.renderId ? Ti(ii, ui.baselineVersion, Ui, ei) : `${ii}/${function(ii,ui,Ui,ei){return`shaderPacks/${ii}/${ui}/${Ui}-${ei}.webp`}(ui.packId,ui.renderId,Ui,ei)}`
    }

    function Ti(ii, ui, Ui, ei) {
      return `${ii}/${function(ii,ui,Ui){return`shaderPacks/baseline/${ii}/${ui}-${Ui}.webp`}(ui,Ui,ei)}`
    }
  }
};
Object.freeze(modules);
for (const ii in modules) Object.freeze(modules[ii]);