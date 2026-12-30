export const id = 199;
export const ids = [199, 206];
export const modules = {
  45111: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      ShaderPackCategory: () => bd
    });
    var sw = xw(66),
      Kw = xw(2053),
      ow = xw(1567),
      vw = xw(106),
      Ow = xw(10986),
      Ww = xw(1061),
      Sw = xw(6407),
      Cw = xw(11021),
      Hw = xw(11009),
      bw = xw(11024),
      mw = xw(11018),
      Dw = xw(6384),
      Yw = xw(6419),
      tw = xw(7937),
      Mw = xw(11026),
      nw = xw(11044),
      Vw = xw(5756),
      Iw = xw(8739),
      Nw = xw(6402),
      Pw = xw(6421);
    const yw = ["none", ...mw.SHADER_PACK_PRESETS, "custom"];

    function Ew(ww, dw) {
      return null === ww && dw ? "low" : function(ww) {
        return null === ww ? "none" : (0, mw.isShaderPackPreset)(ww.preset) ? ww.preset : "custom"
      }(ww)
    }

    function fw(ww, dw, xw) {
      return "low" === ww && Pw.d && (xw || null !== dw && (0, Pw.k)(dw))
    }

    function Jw(ww, dw) {
      return ww ? "checking" : !1 === dw ? "noWebGpu" : "unchecked"
    }

    function pw(ww, dw) {
      const xw = (0, Cw.storedPackOutcome)(ww, dw);
      return "none" !== xw.kind || "noCompiler" === xw.reason || "presetOff" === xw.reason && null !== ww && null !== dw && (0, Cw.shaderPackNeedsCheck)(ww, dw)
    }
    var Tw = xw(1446);
    const Uw = {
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

    function iw(ww) {
      let {
        value: dw,
        onChange: xw,
        busy: sw,
        presetsDisabled: Kw,
        lowOffered: ow = !1,
        onlyNone: vw,
        ownPackName: Ow,
        t: Ww
      } = ww;
      const Sw = yw.map((ww => {
        const dw = Uw[ww];
        return {
          value: ww,
          label: (0, Tw.jsxs)(Tw.Fragment, {
            children: [(0, Tw.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Ww(dw.title)
            }), (0, Tw.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === ww && null !== Ow ? (0, Iw.i)(Ww, "shaderPack:customSubtitlePack", {
                name: Ow
              }) : Ww(dw.subtitle)
            })]
          }),
          disabled: sw || vw && "none" !== ww || (0, mw.isShaderPackPreset)(ww) && Kw && !("low" === ww && ow)
        }
      }));
      return (0, Tw.jsx)(Vw.b, {
        className: "ShaderPackChoices",
        options: Sw,
        value: dw,
        onChange: xw,
        ariaLabel: Ww("settingsMenu:shaderPack")
      })
    }
    var aw = xw(10972),
      Aw = xw(2138),
      jw = xw(2125),
      hw = xw(14),
      qw = xw(2826),
      uw = xw(2303),
      rw = xw(1417),
      lw = xw(1428),
      kw = xw(113),
      Qw = xw(10837);

    function Rw() {
      const {
        gameState: ww
      } = (0, hw.o)(["gameState"]);
      return "landingPage" === ww || "studio" === ww ? "inPlace" : vw.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function zw() {
      const {
        pathname: ww,
        search: dw
      } = (0, Aw.s)();
      return function() {
        let {
          returnPath: xw = `${ww}${dw}`,
          leavesGame: sw = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, tw.d)(xw, !sw && (0, lw.s)(rw.f.stack())), (0, uw.i)()
      }
    }

    function ew(ww) {
      const dw = zw(),
        xw = (0, jw.useNavigatePreserveSearch)(),
        Kw = (0, sw.useRef)(!1);
      return sw => {
        if ("newTab" !== ww) return "inPlace" === ww ? (dw(), void xw(sw)) : void(Kw.current || (Kw.current = !0, async function() {
          const ww = "shaderPackListing:leaveGameToBrowse";
          return qw.gameBridge.latest("connectedGame").replay ? (0, Qw.d)(ww) : (0, Qw.e)(ww)
        }().then((ww => {
          ww && (dw({
            returnPath: "/",
            leavesGame: !0
          }), xw(sw))
        })).finally((() => {
          Kw.current = !1
        }))));
        window.open(kw.currentUrl.mergeSearchParamsInto(sw), "_blank", "noopener")
      }
    }

    function Gw(ww) {
      let {
        to: dw,
        className: xw,
        children: sw
      } = ww;
      const Kw = Rw(),
        ow = zw(),
        vw = ew(Kw);
      return "leaveGame" === Kw ? (0, Tw.jsx)("a", {
        className: xw,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          vw(dw)
        },
        onKeyDown: ww => {
          "Enter" === ww.key && ww.target === ww.currentTarget && (ww.preventDefault(), vw(dw))
        },
        children: sw
      }) : (0, Tw.jsx)(jw.LinkPreserveSearch, {
        to: dw,
        className: xw,
        target: "newTab" === Kw ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === Kw && ow()
        },
        children: sw
      })
    }
    var Fw = xw(1412),
      Zw = xw.n(Fw),
      Xw = xw(8742),
      Bw = xw(1943),
      Lw = xw(10964);
    const gw = {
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
      wd = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function dd(ww, dw, xw) {
      const sw = void 0 !== dw.preset ? wd[ww] : void 0;
      return void 0 !== sw ? sw : "failed" === ww && xw ? "shaderPack:notThisBrowser" : "failedRecheck" === ww && dw.listing ? "shaderPack:statusFailedRecheckListed" : gw[ww]
    }

    function xd(ww) {
      var dw, xw;
      let {
        stored: sw,
        checking: Kw,
        webGpuUsable: ow,
        changePending: vw,
        compiler: Ow,
        t: Ww
      } = ww;
      const Sw = function(ww, dw, xw, sw, Kw) {
          const ow = (0, Cw.storedPackOutcome)(ww, Kw);
          return "none" === ow.kind ? "noCompiler" === ow.reason ? dw ? "checking" : "noCompiler" : "presetOff" === ow.reason ? (0, Cw.shaderPackNeedsCheck)(ww, Kw) ? Jw(dw, xw) : "failedRecheck" : "otherApiVersion" === ow.reason ? "wrongApiVersion" : "failed" : (0, Nw.u)() ? "harnessBuild" : "blocked" === ow.kind ? (0, Cw.shaderPackNeedsCheck)(ww, Kw) ? Jw(dw, xw) : "failedRecheck" : !1 !== xw || Pw.d && (0, Pw.k)(ww) ? sw ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(sw, Kw, ow, vw, Ow),
        bw = "failed" === Sw || "failedRecheck" === Sw,
        mw = bw || "wrongApiVersion" === Sw || "noCompiler" === Sw,
        Dw = "ready" === Sw || "readyAfterReload" === Sw,
        Yw = Dw ? sw.validation.offInStrict : [],
        tw = bw ? (0, Hw.c)(sw.validation) : null,
        Mw = null !== (dw = null === tw || void 0 === tw ? void 0 : tw.warnings) && void 0 !== dw ? dw : Dw && null !== (xw = sw.validation.warnings) && void 0 !== xw ? xw : [];
      return (0, Tw.jsxs)(Tw.Fragment, {
        children: [(0, Tw.jsxs)("div", {
          className: Zw()("ShaderPackStatus", {
            Ready: "ready" === Sw,
            Failed: mw
          }),
          children: ["ready" === Sw && (0, Tw.jsx)(Bw.b, {
            name: "circle-check"
          }), mw && (0, Tw.jsx)(Bw.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === Sw ? (0, Nw.g)() : Ww(dd(Sw, sw, !0 === (null === tw || void 0 === tw ? void 0 : tw.forWarnings)), {
            packVersion: String(sw.manifest.apiVersion),
            version: String(Xw.e)
          })]
        }), tw && (0, Tw.jsx)(Lw.c, {
          diagnostics: tw.errors,
          more: sw.validation.moreErrors,
          t: Ww
        }), (0, Tw.jsx)(Lw.g, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Yw,
          t: Ww
        }), (0, Tw.jsx)(Lw.g, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: Mw,
          t: Ww
        })]
      })
    }

    function sd(ww) {
      let {
        webGpuUsable: dw,
        changePending: xw,
        t: sw
      } = ww;
      const Kw = function(ww) {
        let dw = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== ww || Pw.d ? dw ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(dw, xw);
      return (0, Tw.jsxs)("div", {
        className: Zw()("ShaderPackStatus", {
          Ready: "ready" === Kw
        }),
        children: ["ready" === Kw && (0, Tw.jsx)(Bw.b, {
          name: "circle-check"
        }), sw(gw[Kw])]
      })
    }
    var Kd = xw(2073),
      od = xw(1126),
      vd = xw(10930);

    function Od(ww) {
      let {
        pack: dw,
        keptAside: xw,
        removeDisabled: sw,
        eT: ow,
        paused: vw,
        t: Ow,
        ...Ww
      } = ww;
      const {
        name: Sw,
        author: Cw,
        description: Hw
      } = dw.manifest;
      return (0, Tw.jsxs)("div", {
        className: Zw()("SettingBox ShaderPackSummary", {
          KeptAside: xw
        }),
        children: [(0, Tw.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, Tw.jsxs)("div", {
            children: [(0, Tw.jsx)("div", {
              className: "ShaderPackName",
              children: Sw
            }), Cw && (0, Tw.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Iw.i)(Ow, "shaderPack:byAuthor", {
                author: Cw
              })
            }), Hw && (0, Tw.jsx)("div", {
              className: "ShaderPackDescription",
              children: Hw
            }), dw.listing && (0, Tw.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, Tw.jsx)(Gw, {
                to: (0, vd.S)(dw.listing.packId),
                className: "ShaderPackListingLink",
                children: Ow("shaderPackListing:openPackPage")
              })
            })]
          }), (0, Tw.jsx)(Kw.S, {
            disabled: sw,
            onClick: ow,
            children: Ow("shaderPack:removePack")
          })]
        }), !xw && !vw && (0, Tw.jsx)(xd, {
          stored: dw,
          t: Ow,
          ...Ww
        })]
      })
    }
    var Wd = xw(39799);
    const Sd = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function Cd(ww) {
      const [dw, xw] = (0, sw.useState)(ww);
      return (0, sw.useEffect)((() => {
        function dw() {
          xw(ww())
        }
        return dw(), (0, Yw.subscribeShaderPackPresetV2)(dw)
      }), [ww]), dw
    }

    function Hd(ww) {
      return null !== ww && void 0 === ww.preset ? ww : null
    }

    function bd(ww) {
      var dw;
      let {
        setApplySettingsCallback: xw
      } = ww;
      const {
        t: Vw
      } = (0, ow.I)(), Iw = ew(Rw()), [Nw, Pw] = (0, sw.useState)(null), yw = Cd(Yw.shaderPackPresetV2ShowsLow) && null === Nw, Jw = Cd(Yw.shaderPackPresetV2OffersLow), Uw = (0, sw.useRef)(!1);
      (0, sw.useEffect)((() => {
        yw && (Uw.current = !0)
      }), [yw]);
      const [Aw, jw] = (0, sw.useState)(null), [hw, qw] = (0, sw.useState)(null), [uw, rw] = (0, sw.useState)(null), [lw] = (0, sw.useState)(Ww.i), [kw, Qw] = (0, sw.useState)(!1), [zw, Fw] = (0, sw.useState)(!0), [Zw, Xw] = (0, sw.useState)(!1), Bw = (0, od.d)(), [Lw, gw] = (0, sw.useState)(null), {
        loading: wd,
        error: dd,
        setError: vd,
        onFiles: bd
      } = (0, aw.f)((async ww => {
        const dw = await (0, Ow.loadPageShaderPackCompiler)();
        if (!dw) return void vd(Vw("shaderPack:compilerUnavailable"));
        qw(dw);
        const xw = (0, Cw.toStoredShaderPack)(ww, await (0, Hw.j)(dw, ww.files));
        await (0, Cw.saveShaderPack)(xw, dw) ? (jw(null), Pw(xw), md(Nw, xw, dw)) : vd(Vw("shaderPack:saveFailed"))
      }));

      function md(ww, dw, sw) {
        (0, Yw.noteShaderPackPresetV2Changed)(),
        function(ww, dw, xw, sw) {
          return xw || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || pw(ww, sw) || pw(dw, sw)
        }(ww, dw, (0, Sw.b)(), sw, Uw.current) && ((0, Sw.c)(), xw(nw.n))
      }
      async function Dd(ww, dw) {
        Fw(!0), gw(ww), vd(null);
        try {
          await dw()
        } catch (xw) {
          console.error("Failed to change the shader pack", xw), vd(Vw("shaderPack:unexpectedError"))
        } finally {
          Fw(!1), gw(null)
        }
      }(0, sw.useEffect)((() => {
        let ww = !1;
        return async function() {
          const dw = (0, vw.hasUsableWebGpuAdapter)(),
            [xw, sw] = await Promise.all([(0, bw.e)(), (0, Cw.loadOwnShaderPack)()]);
          if (ww) return;
          Pw(xw), jw(sw), Xw(!0), Fw(!1);
          const Kw = null !== xw ? (0, Ow.loadPageShaderPackCompiler)() : null,
            ow = await dw;
          if (ww) return;
          rw(ow), ow || (0, Wd.g)().then((dw => {
            ww || Qw(dw)
          }));
          const Ww = await Kw;
          if (ww) return;
          if (qw(Ww), null === xw || null === Ww) return;
          const Sw = await (0, mw.withCurrentPreset)(xw, Ww),
            Dw = ow && !(0, od.d)() && (0, Cw.shaderPackNeedsCheck)(Sw, Ww) ? await (0, Hw.f)(Sw, Ww) : Sw;
          ww || Dw === xw || Pw((ww => ww === xw ? Dw : ww))
        }().catch((dw => {
          console.error("Failed to load the stored shader pack", dw), ww || vd(Vw("shaderPack:unexpectedError"))
        })).finally((() => {
          ww || (Fw(!1), Xw(!1))
        })), () => {
          ww = !0
        }
      }), []);
      const Yd = null !== Lw && void 0 !== Lw ? Lw : zw ? null : Ew(Nw, yw),
        td = Hd(Nw),
        cd = null !== td && void 0 !== td ? td : Aw,
        Md = {
          checking: Zw,
          webGpuUsable: uw,
          changePending: (0, Sw.b)(),
          compiler: hw,
          t: Vw
        };
      return (0, Tw.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, Tw.jsx)("div", {
          className: "ShaderPackIntro",
          children: Vw("shaderPack:intro")
        }), (0, Tw.jsx)(iw, {
          value: Yd,
          onChange: function(ww) {
            const dw = Ew(Nw, yw);
            ww !== dw && ("custom" === ww && null === Aw || (0, Kd.reportAnalyticsClick)({
              id: Sd[ww],
              value: dw
            }), "custom" !== ww ? function(ww) {
              if ("low" === ww && Jw) return Dd("low", (async () => {
                if (!await (0, Cw.switchShaderPack)(null, hw)) return void vd(Vw("shaderPack:saveFailed"));
                (0, Yw.noteShaderPackPresetV2BackToArm)();
                const ww = Hd(Nw);
                null !== ww && jw(ww), Pw(null), (0, Sw.c)(), xw(nw.n)
              }));
              Dd(ww, (async () => {
                let dw = hw,
                  xw = null;
                if ("none" !== ww) {
                  if (dw = await (0, Ow.loadPageShaderPackCompiler)(), !dw) return void vd(Vw("shaderPack:compilerUnavailable"));
                  qw(dw);
                  const sw = await (0, mw.loadShaderPackPreset)(ww);
                  xw = (0, mw.toStoredPreset)(sw, await (0, Hw.j)(dw, sw.files, ww), ww)
                }
                if (!await (0, Cw.switchShaderPack)(xw, dw)) return void vd(Vw("shaderPack:saveFailed"));
                "low" === ww && (0, Dw.noteLowPresetChosen)();
                const sw = Hd(Nw);
                null !== sw && jw(sw), Pw(xw), md(Bw ? null : Nw, xw, dw)
              }))
            }(ww) : null !== Aw ? Dd("custom", (async () => {
              const ww = null !== hw && void 0 !== hw ? hw : await (0, Ow.loadPageShaderPackCompiler)();
              qw(ww);
              const dw = await (0, Cw.restoreOwnShaderPack)(ww);
              if (null !== dw) {
                if (jw(null), Pw(dw), md(Nw, dw, ww), uw && null !== ww && (0, Cw.shaderPackNeedsCheck)(dw, ww)) {
                  Xw(!0);
                  try {
                    const xw = await (0, Hw.f)(dw, ww);
                    Pw((ww => ww === dw ? xw : ww))
                  } finally {
                    Xw(!1)
                  }
                }
              } else vd(Vw("shaderPack:saveFailed"))
            })) : Iw(tw.h))
          },
          busy: zw || wd,
          presetsDisabled: Zw || !0 !== uw,
          lowOffered: Jw,
          onlyNone: Bw,
          ownPackName: null !== (dw = null === cd || void 0 === cd ? void 0 : cd.manifest.name) && void 0 !== dw ? dw : null,
          t: Vw
        }), Bw ? (0, Tw.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Vw(null !== Nw ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === uw && !fw(Yd, Nw, Jw) && (0, Tw.jsx)("div", {
          className: "SettingsBoxWarning",
          children: Vw(lw ? "shaderPack:needsWebGpuDisabledUntilRestart" : kw ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== dd && (0, Tw.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [Vw("general:error"), ": ", dd]
        }), (0, mw.isShaderPackPreset)(Yd) && !Bw && (0, Tw.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Nw || void 0 === Nw ? void 0 : Nw.preset) === Yd && null === Lw ? (0, Tw.jsx)(xd, {
            stored: Nw,
            ...Md
          }) : yw && null === Lw ? (0, Tw.jsx)(sd, {
            webGpuUsable: uw,
            changePending: (0, Sw.b)(),
            t: Vw
          }) : (0, Tw.jsx)("div", {
            className: "ShaderPackStatus",
            children: Vw("shaderPack:statusChecking")
          })
        }), (0, Tw.jsx)(Gw, {
          to: tw.h,
          className: "ShaderPackBrowseLink",
          children: (0, Tw.jsx)(Kw.m, {
            className: "ShaderPackBrowseButton",
            children: Vw("shaderPackListing:browse")
          })
        }), cd && (0, Tw.jsx)(Od, {
          pack: cd,
          keptAside: null === td,
          removeDisabled: zw || wd,
          eT: function() {
            return Dd(null, (async () => {
              if (null === Hd(Nw)) return await (0, Cw.forgetOwnShaderPack)(), void jw(null);
              await (0, Cw.removeShaderPack)(), Pw(null), md(Bw ? null : Nw, null, hw)
            }))
          },
          paused: Bw,
          ...Md
        }), (0, Tw.jsx)(aw.b, {
          busy: zw || wd || Zw,
          disabled: zw || wd || Zw || !0 !== uw || Bw,
          onFiles: bd,
          footer: vw.featureFlags.isOwnTopLevelSite && (0, Tw.jsx)(Mw.e, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  10964: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      g: () => Ww
    });
    var sw = xw(1943),
      Kw = xw(8739),
      ow = xw(1446);
    const vw = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Ow(ww) {
      let {
        diagnostics: dw,
        more: xw = 0,
        t: sw
      } = ww;
      return (0, ow.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [dw.map(((ww, dw) => {
          const xw = (0, Kw.e)(ww),
            Ow = function(ww, dw) {
              const xw = (0, Kw.b)(null !== ww && void 0 !== ww ? ww : []);
              if (0 === xw.length) return null;
              return xw.map((ww => ww.map((ww => dw(vw[ww]))).join(", "))).join("; ")
            }(ww.variants, sw);
          return (0, ow.jsxs)("li", {
            children: [xw && (0, ow.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: xw
            }), ww.message, Ow && (0, ow.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: sw("shaderPack:onlyIn", {
                variants: Ow
              })
            })]
          }, dw)
        })), xw > 0 && (0, ow.jsx)("li", {
          children: sw("shaderPack:moreErrors", {
            count: String(xw)
          })
        })]
      })
    }

    function Ww(ww) {
      let {
        className: dw,
        label: xw,
        diagnostics: Kw,
        t: vw
      } = ww;
      return 0 === Kw.length ? null : (0, ow.jsxs)(ow.Fragment, {
        children: [(0, ow.jsxs)("div", {
          className: dw,
          children: [(0, ow.jsx)(sw.b, {
            name: "triangle-exclamation"
          }), " ", vw(xw)]
        }), (0, ow.jsx)(Ow, {
          diagnostics: Kw,
          t: vw
        })]
      })
    }
  },
  10972: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Yw,
      f: () => tw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(8704),
      Ow = xw(2059),
      Ww = xw(1943),
      Sw = xw(1567),
      Cw = xw(10977),
      Hw = xw(6713),
      bw = xw(8739),
      mw = xw(8755),
      Dw = xw(1446);

    function Yw(ww) {
      let {
        busy: dw,
        disabled: xw,
        onFiles: sw,
        footer: Kw
      } = ww;
      const {
        t: Cw
      } = (0, Sw.I)(), {
        getRootProps: Hw,
        getInputProps: bw,
        isDragActive: Yw,
        open: tw
      } = (0, vw.c)({
        onDrop: sw,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: xw
      });
      return (0, Dw.jsxs)("div", {
        ...Hw({
          className: ow()("ShaderPackDropZone", {
            ActiveDrag: Yw,
            Disabled: xw
          })
        }),
        children: [(0, Dw.jsx)("input", {
          ...bw({
            webkitdirectory: "true"
          })
        }), (0, Dw.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [dw && (0, Dw.jsx)(Ow.b, {}), !dw && (0, Dw.jsxs)(Dw.Fragment, {
            children: [(0, Dw.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, Dw.jsx)(Ww.b, {
                name: "up-from-bracket"
              })
            }), (0, Dw.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Cw((0, mw.g)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, Dw.jsx)(mw.d, {
              disabled: xw,
              openFolderPicker: tw,
              onFiles: sw
            })]
          })]
        }), Kw && (0, Dw.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: ww => {
            ww.preventDefault()
          },
          children: Kw
        })]
      })
    }

    function tw(ww) {
      const {
        t: dw
      } = (0, Sw.I)(), [xw, Kw] = (0, sw.useState)(!1), [ow, vw] = (0, sw.useState)(null), Ow = (0, sw.useRef)(!1);
      return {
        loading: xw,
        error: ow,
        setError: vw,
        onFiles: async function(xw) {
          if (!Ow.current) {
            Ow.current = !0, Kw(!0), vw(null);
            try {
              await ww(await (0, Cw.d)(xw))
            } catch (sw) {
              sw instanceof Hw.d ? vw((0, bw.i)(dw, sw.translationKey, sw.params)) : (console.error("Failed to load the shader pack", sw), vw(dw("shaderPack:unexpectedError")))
            } finally {
              Ow.current = !1, Kw(!1)
            }
          }
        }
      }
    }
  },
  11026: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => bw
    });
    var sw = xw(66),
      Kw = xw(10936),
      ow = xw(1567),
      vw = xw(10930),
      Ow = xw(1446);
    const Ww = "\ue000",
      Sw = "\ue001",
      Cw = new RegExp(`([${Ww}${Sw}])`);

    function Hw(ww) {
      let {
        href: dw,
        text: xw
      } = ww;
      return (0, Ow.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: dw,
        target: "_blank",
        rel: "noopener noreferrer",
        children: xw
      })
    }

    function bw(ww) {
      let {
        className: dw
      } = ww;
      const {
        t: xw
      } = (0, ow.I)(), bw = xw("shaderPackListing:bloxdhubHelp", {
        site: Ww,
        docs: Sw
      }).split(Cw);
      return (0, Ow.jsx)("p", {
        className: dw,
        children: bw.map(((ww, dw) => ww === Ww ? (0, Ow.jsx)(Hw, {
          href: Kw.h,
          text: Kw.d
        }, dw) : ww === Sw ? (0, Ow.jsx)(Hw, {
          href: vw.c,
          text: xw("shaderPackListing:docsLinkText")
        }, dw) : (0, Ow.jsx)(sw.Fragment, {
          children: ww
        }, dw)))
      })
    }
  },
  10930: (ww, dw, xw) => {
    xw.d(dw, {
      $: () => aw,
      A: () => Hw,
      B: () => Dw,
      D: () => Ew,
      G: () => Jw,
      J: () => bw,
      L: () => hw,
      O: () => Aw,
      R: () => jw,
      S: () => Sw,
      W: () => Ow,
      X: () => iw,
      bb: () => tw,
      c: () => Ww,
      eb: () => fw,
      g: () => Yw,
      h: () => Pw,
      k: () => mw,
      n: () => pw,
      q: () => Cw,
      u: () => Tw,
      x: () => qw
    });
    var sw = xw(10936),
      Kw = xw(456),
      ow = xw(7659),
      vw = xw(7937);
    const Ow = `${vw.h}/publish`,
      Ww = "/docs/shaders";

    function Sw(ww) {
      return `${vw.h}/${encodeURIComponent(ww)}`
    }

    function Cw(ww) {
      return ww.playerHasRank("developer") || ww.playerHasRank("admin")
    }
    const Hw = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      bw = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function mw(ww, dw) {
      return ww.withFeatures.includes(dw) ? "with" : ww.withoutFeatures.includes(dw) ? "without" : null
    }

    function Dw(ww) {
      return null === ww ? "with" : "with" === ww ? "without" : null
    }

    function Yw(ww) {
      return "with" === ww ? "only" : null === ww ? "include" : void 0
    }

    function tw(ww, dw) {
      const xw = mw(ww, dw),
        sw = ww => ww.filter((ww => ww !== dw));
      return {
        withFeatures: null === xw ? [...ww.withFeatures, dw] : sw(ww.withFeatures),
        withoutFeatures: "with" === xw ? [...ww.withoutFeatures, dw] : sw(ww.withoutFeatures)
      }
    }
    const Mw = "section",
      nw = "sort",
      Vw = "filters",
      Iw = "q",
      Nw = "banned",
      Pw = "popular",
      yw = "strict";

    function Ew(ww) {
      var dw, xw, Kw;
      const vw = ww.get(Mw),
        Ow = (null !== (dw = ww.get(Vw)) && void 0 !== dw ? dw : yw).split(","),
        Ww = ww.get(Nw);
      return {
        section: "favourites" === vw || "mine" === vw ? vw : "explore",
        sort: null !== (xw = sw.z.find((dw => dw === ww.get(nw)))) && void 0 !== xw ? xw : Pw,
        withFeatures: Hw.filter((ww => Ow.includes(ww) && !Ow.includes(`-${ww}`))),
        withoutFeatures: Hw.filter((ww => Ow.includes(`-${ww}`))),
        searchQuery: (null === (Kw = ww.get(Iw)) || void 0 === Kw ? void 0 : Kw.slice(0, sw.M)) || null,
        pageNumber: (0, ow.g)(ww.get(ow.d)),
        banned: "only" === Ww ? "with" : "include" === Ww ? null : "without"
      }
    }

    function fw(ww, dw) {
      var xw;
      const sw = Uw(dw);
      (0, ow.k)(ww, Mw, "explore" === dw.section ? null : dw.section), (0, ow.k)(ww, nw, dw.sort === Pw ? null : dw.sort), (0, ow.k)(ww, Vw, sw === yw ? null : sw), (0, ow.k)(ww, Iw, dw.searchQuery), (0, ow.k)(ww, Nw, null !== (xw = Yw(dw.banned)) && void 0 !== xw ? xw : null), (0, ow.l)(ww, dw.pageNumber)
    }

    function Jw(ww) {
      const dw = new URLSearchParams;
      return fw(dw, {
        section: "explore",
        sort: Pw,
        withFeatures: "strict" === ww ? [ww] : [ww, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${vw.h}?${dw.toString()}`
    }

    function pw(ww) {
      return Uw(ww) === yw
    }

    function Tw(ww) {
      return null !== ww.searchQuery || "with" === ww.banned || Uw(ww) !== yw
    }

    function Uw(ww) {
      return Hw.flatMap((dw => {
        const xw = mw(ww, dw);
        return "with" === xw ? [dw] : "without" === xw ? [`-${dw}`] : []
      })).join(",")
    }
    const iw = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      aw = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Aw(ww) {
      return Math.round(100 * Math.max(0, 1 - 1 / ww))
    }

    function jw(ww, dw, xw, Kw) {
      const ow = [];
      ww.isBanned && ow.push({
        tone: "warning",
        text: Kw("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: vw
      } = ww;
      if (null === ww.brokenError || vw && !vw.error || ow.push({
          tone: "warning",
          text: Kw("shaderPackListing:ownerBroken"),
          detail: ww.brokenError
        }), null !== vw && void 0 !== vw && vw.error) ow.push({
        tone: "warning",
        text: Kw(dw ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, sw.j)(vw.error) ? null : vw.error
      });
      else if (vw) {
        const ww = null === vw.renderNotBefore ? 0 : vw.renderNotBefore - xw,
          sw = String(Math.ceil(ww / 6e4)),
          Ow = Kw(dw ? ww > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : ww > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: sw
          });
        ow.push({
          tone: "info",
          text: Ow,
          detail: null
        })
      }
      return ww.listed || ow.push({
        tone: "info",
        text: Kw("shaderPackListing:ownerUnlisted"),
        detail: null
      }), ow
    }

    function hw(ww) {
      return Math.max(1, Math.round(ww / 1024))
    }

    function qw(ww, dw, xw) {
      return ww instanceof Kw.d && ww.errorMessageForUser ? ww.errorMessageForUser : dw(xw)
    }
  },
  11e3: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      shaderPackTextures: () => Ow
    });
    var sw = xw(8748);
    let Kw = null,
      ow = null;

    function vw() {
      return ow ??= Promise.all([xw.e(102), xw.e(178)]).then((() => xw(44371))).then((ww => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: dw,
          textureNameToIndex: xw,
          textureAnimationData: ow
        } = ww;
        return Kw ??= (0, sw.l)(xw, ow, dw), Kw
      })), ow
    }

    function Ow() {
      if (null === Kw) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Kw
    }
  },
  11009: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Cw,
      f: () => mw,
      j: () => Hw
    });
    var sw = xw(6421),
      Kw = xw(11018),
      ow = xw(11021),
      vw = xw(11e3),
      Ow = xw(842);
    const Ww = 100,
      Sw = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Cw(ww) {
      var dw;
      const xw = null !== (dw = ww.warnings) && void 0 !== dw ? dw : [],
        sw = ww.errors.length > 0 && 0 === ww.moreErrors && ww.errors.every((ww => null !== ww.file && Sw.some((dw => ww.message.includes(dw))) && xw.some((dw => dw.file === ww.file && dw.line === ww.line))));
      return sw ? {
        forWarnings: sw,
        errors: xw,
        warnings: []
      } : {
        forWarnings: sw,
        errors: ww.errors,
        warnings: xw
      }
    }

    function Hw(ww, dw, xw) {
      let sw = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Ow.t)();
      return bw(ww, ww.mG(dw, (0, vw.shaderPackTextures)()), xw, sw)
    }
    async function bw(ww, dw, xw, Kw) {
      if (dw.errors.length > 0) return Dw(ww, dw.errors, dw);
      const ow = await
      function(ww) {
        return (0, Ow.b)(ww, "validate the shader pack")
      }(Kw);
      if (!ow) return null;
      if (void 0 !== xw && (0, sw.v)(xw)) return Dw(ww, [], dw);
      const vw = await async function(ww) {
        try {
          return await ww.requestDevice()
        } catch (dw) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", dw), null
        }
      }(ow);
      if (!vw) return null;
      let Ww = !1;
      vw.lost.then((() => {
        Ww = !0
      }));
      try {
        const xw = await Promise.all(dw.validationModules.map((dw => async function(ww, dw, xw) {
          dw.pushErrorScope("validation");
          const sw = dw.createShaderModule({
              code: xw.code
            }),
            Kw = dw.popErrorScope(),
            {
              messages: ow
            } = await sw.getCompilationInfo(),
            vw = ow.filter((ww => "error" === ww.type)).map((dw => ww.mapValidationMessage(xw, dw))),
            Ow = await Kw;
          Ow && 0 === vw.length && vw.push({
            file: null,
            line: 0,
            message: Ow.message,
            variants: [xw.key]
          });
          return vw
        }(ww, vw, dw))));
        return Ww ? null : Dw(ww, ww.YG(xw.flat()), dw)
      } catch (Sw) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Sw), null
      } finally {
        vw.destroy()
      }
    }
    async function mw(ww, dw) {
      var xw, sw;
      let Ww = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => dw.mG((0, ow.storedShaderPackFiles)(ww), (0, vw.shaderPackTextures)());
      if (!(0, ow.shaderPackNeedsCheck)(ww, dw) || (0, ow.isOtherApiVersion)(ww) || null !== (xw = ww.validation) && void 0 !== xw && xw.failedInGame) return ww;
      const Sw = await bw(dw, Ww(), (0, Kw.shippedPresetOf)(ww), (0, Ow.t)());
      if (!Sw) return ww;
      const Cw = !1 === (null === (sw = ww.validation) || void 0 === sw ? void 0 : sw.ok) && !ww.validation.fromRecheck,
        Hw = {
          ...ww,
          validation: Cw ? Sw : {
            ...Sw,
            fromRecheck: !0
          }
        };
      return await (0, ow.replaceShaderPack)(ww, Hw, dw) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), Hw
    }

    function Dw(ww, dw, xw) {
      return {
        headerVersion: (0, ow.pageShaderPackValidationVersion)(ww),
        ok: 0 === dw.length,
        errors: dw.slice(0, Ww),
        moreErrors: Math.max(0, dw.length - Ww),
        offInStrict: xw.offInStrict,
        warnings: xw.warnings
      }
    }
  },
  10936: (ww, dw, xw) => {
    xw.d(dw, {
      D: () => Ow,
      F: () => vw,
      G: () => sw,
      I: () => bw,
      M: () => Cw,
      P: () => Nw,
      T: () => Hw,
      W: () => Sw,
      d: () => Yw,
      e: () => Mw,
      h: () => tw,
      i: () => mw,
      j: () => Iw,
      l: () => Dw,
      o: () => yw,
      s: () => Ww,
      v: () => Kw,
      y: () => Pw,
      z: () => ow
    });
    const sw = ["forest", "desert", "water", "night", "cave"];
    const Kw = {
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
      ow = ["popular", "updated", "newest"],
      vw = 3,
      Ow = 32,
      Ww = 300;

    function Sw(ww, dw) {
      return ww.slice(0, dw).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Cw = 64,
      Hw = 512,
      bw = 18e5;

    function mw(ww) {
      const dw = ww,
        xw = null === dw || void 0 === dw ? void 0 : dw.files;
      return "number" === typeof(null === dw || void 0 === dw ? void 0 : dw.apiVersion) && "string" === typeof dw.name && (null === dw.author || "string" === typeof dw.author) && (void 0 === dw.keepCircleShadows || "boolean" === typeof dw.keepCircleShadows) && "object" === typeof xw && null !== xw && Object.values(xw).every((ww => "string" === typeof ww))
    }

    function Dw(ww, dw) {
      return {
        apiVersion: dw.apiVersion,
        name: ww.name,
        author: ww.ownerName,
        description: ww.description || null,
        keepCircleShadows: !0 === dw.keepCircleShadows
      }
    }
    const Yw = "Bloxdhub",
      tw = "https://bloxdhub.com/shaders";

    function Mw(ww) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(ww)}`
    }
    const nw = "Screenshot generation failed.",
      Vw = "Its screenshots couldn't be generated:";

    function Iw(ww) {
      var dw;
      return ww === nw || null !== (dw = null === ww || void 0 === ww ? void 0 : ww.startsWith(Vw)) && void 0 !== dw && dw
    }

    function Nw(ww, dw) {
      return `shaderPacks/${ww}/${dw}.json`
    }

    function Pw(ww, dw, xw, sw) {
      return null === dw.renderId ? yw(ww, dw.baselineVersion, xw, sw) : `${ww}/${function(ww,dw,xw,sw){return`shaderPacks/${ww}/${dw}/${xw}-${sw}.webp`}(dw.packId,dw.renderId,xw,sw)}`
    }

    function yw(ww, dw, xw, sw) {
      return `${ww}/${function(ww,dw,xw){return`shaderPacks/baseline/${ww}/${dw}-${xw}.webp`}(dw,xw,sw)}`
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);