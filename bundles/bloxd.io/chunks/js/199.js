export const id = 199;
export const ids = [199, 206];
export const modules = {
  45039: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      ShaderPackCategory: () => ob
    });
    var xh = Bh(52),
      Vh = Bh(1924),
      kh = Bh(1467),
      Oh = Bh(87),
      vh = Bh(10883),
      Zh = Bh(979),
      Rh = Bh(6292),
      nh = Bh(10913),
      oh = Bh(10905),
      Wh = Bh(10922),
      Th = Bh(10911),
      Hh = Bh(6275),
      th = Bh(6304),
      fh = Bh(7786),
      Xh = Bh(10928),
      Kh = Bh(10949),
      mh = Bh(5662),
      wh = Bh(8606),
      lh = Bh(6290),
      Ch = Bh(6306);
    const ih = ["none", ...Th.SHADER_PACK_PRESETS, "custom"];

    function Yh(hh, bh) {
      return null === hh && bh ? "low" : function(hh) {
        return null === hh ? "none" : (0, Th.isShaderPackPreset)(hh.preset) ? hh.preset : "custom"
      }(hh)
    }

    function Qh(hh, bh, Bh) {
      return "low" === hh && Ch.g && (Bh || null !== bh && (0, Ch.k)(bh))
    }

    function Lh(hh, bh) {
      return hh ? "checking" : !1 === bh ? "noWebGpu" : "unchecked"
    }

    function ph(hh, bh) {
      const Bh = (0, nh.storedPackOutcome)(hh, bh);
      return "none" !== Bh.kind || "noCompiler" === Bh.reason || "presetOff" === Bh.reason && null !== hh && null !== bh && (0, nh.shaderPackNeedsCheck)(hh, bh)
    }
    var dh = Bh(1364);
    const Ih = {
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

    function Jh(hh) {
      let {
        value: bh,
        onChange: Bh,
        busy: xh,
        presetsDisabled: Vh,
        lowOffered: kh = !1,
        onlyNone: Oh,
        ownPackName: vh,
        t: Zh
      } = hh;
      const Rh = ih.map((hh => {
        const bh = Ih[hh];
        return {
          value: hh,
          label: (0, dh.jsxs)(dh.Fragment, {
            children: [(0, dh.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Zh(bh.title)
            }), (0, dh.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === hh && null !== vh ? (0, wh.e)(Zh, "shaderPack:customSubtitlePack", {
                name: vh
              }) : Zh(bh.subtitle)
            })]
          }),
          disabled: xh || Oh && "none" !== hh || (0, Th.isShaderPackPreset)(hh) && Vh && !("low" === hh && kh)
        }
      }));
      return (0, dh.jsx)(mh.d, {
        className: "ShaderPackChoices",
        options: Rh,
        value: bh,
        onChange: Bh,
        ariaLabel: Zh("settingsMenu:shaderPack")
      })
    }
    var Sh = Bh(10871),
      ah = Bh(1986),
      Nh = Bh(1974),
      gh = Bh(19),
      Fh = Bh(2639),
      sh = Bh(2129),
      qh = Bh(1334),
      zh = Bh(1342),
      ch = Bh(93),
      Dh = Bh(10722);

    function jh() {
      const {
        gameState: hh
      } = (0, gh.m)(["gameState"]);
      return "landingPage" === hh || "studio" === hh ? "inPlace" : Oh.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function eh() {
      const {
        pathname: hh,
        search: bh
      } = (0, ah.q)();
      return function() {
        let {
          returnPath: Bh = `${hh}${bh}`,
          leavesGame: xh = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, fh.c)(Bh, !xh && (0, zh.n)(qh.f.stack())), (0, sh.k)()
      }
    }

    function Gh(hh) {
      const bh = eh(),
        Bh = (0, Nh.useNavigatePreserveSearch)(),
        Vh = (0, xh.useRef)(!1);
      return xh => {
        if ("newTab" !== hh) return "inPlace" === hh ? (bh(), void Bh(xh)) : void(Vh.current || (Vh.current = !0, async function() {
          const hh = "shaderPackListing:leaveGameToBrowse";
          return Fh.gameBridge.latest("connectedGame").replay ? (0, Dh.b)(hh) : (0, Dh.d)(hh)
        }().then((hh => {
          hh && (bh({
            returnPath: "/",
            leavesGame: !0
          }), Bh(xh))
        })).finally((() => {
          Vh.current = !1
        }))));
        window.open(ch.currentUrl.mergeSearchParamsInto(xh), "_blank", "noopener")
      }
    }

    function yh(hh) {
      let {
        to: bh,
        className: Bh,
        children: xh
      } = hh;
      const Vh = jh(),
        kh = eh(),
        Oh = Gh(Vh);
      return "leaveGame" === Vh ? (0, dh.jsx)("a", {
        className: Bh,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          Oh(bh)
        },
        onKeyDown: hh => {
          "Enter" === hh.key && hh.target === hh.currentTarget && (hh.preventDefault(), Oh(bh))
        },
        children: xh
      }) : (0, dh.jsx)(Nh.LinkPreserveSearch, {
        to: bh,
        className: Bh,
        target: "newTab" === Vh ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === Vh && kh()
        },
        children: xh
      })
    }
    var Ph = Bh(1326),
      rh = Bh.n(Ph),
      Uh = Bh(8612),
      Ah = Bh(1835),
      Mh = Bh(10869);
    const Eh = {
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
      uh = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function hb(hh, bh, Bh) {
      const xh = void 0 !== bh.preset ? uh[hh] : void 0;
      return void 0 !== xh ? xh : "failed" === hh && Bh ? "shaderPack:notThisBrowser" : "failedRecheck" === hh && bh.listing ? "shaderPack:statusFailedRecheckListed" : Eh[hh]
    }

    function bb(hh) {
      var bh, Bh;
      let {
        stored: xh,
        checking: Vh,
        webGpuUsable: kh,
        changePending: Oh,
        compiler: vh,
        t: Zh
      } = hh;
      const Rh = function(hh, bh, Bh, xh, Vh) {
          const kh = (0, nh.storedPackOutcome)(hh, Vh);
          return "none" === kh.kind ? "noCompiler" === kh.reason ? bh ? "checking" : "noCompiler" : "presetOff" === kh.reason ? (0, nh.shaderPackNeedsCheck)(hh, Vh) ? Lh(bh, Bh) : "failedRecheck" : "otherApiVersion" === kh.reason ? "wrongApiVersion" : "failed" : (0, lh.t)() ? "harnessBuild" : "blocked" === kh.kind ? (0, nh.shaderPackNeedsCheck)(hh, Vh) ? Lh(bh, Bh) : "failedRecheck" : !1 !== Bh || Ch.g && (0, Ch.k)(hh) ? xh ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(xh, Vh, kh, Oh, vh),
        Wh = "failed" === Rh || "failedRecheck" === Rh,
        Th = Wh || "wrongApiVersion" === Rh || "noCompiler" === Rh,
        Hh = "ready" === Rh || "readyAfterReload" === Rh,
        th = Hh ? xh.validation.offInStrict : [],
        fh = Wh ? (0, oh.d)(xh.validation) : null,
        Xh = null !== (bh = null === fh || void 0 === fh ? void 0 : fh.warnings) && void 0 !== bh ? bh : Hh && null !== (Bh = xh.validation.warnings) && void 0 !== Bh ? Bh : [];
      return (0, dh.jsxs)(dh.Fragment, {
        children: [(0, dh.jsxs)("div", {
          className: rh()("ShaderPackStatus", {
            Ready: "ready" === Rh,
            Failed: Th
          }),
          children: ["ready" === Rh && (0, dh.jsx)(Ah.b, {
            name: "circle-check"
          }), Th && (0, dh.jsx)(Ah.b, {
            name: "triangle-exclamation"
          }), "harnessBuild" === Rh ? (0, lh.f)() : Zh(hb(Rh, xh, !0 === (null === fh || void 0 === fh ? void 0 : fh.forWarnings)), {
            packVersion: String(xh.manifest.apiVersion),
            version: String(Uh.e)
          })]
        }), fh && (0, dh.jsx)(Mh.c, {
          diagnostics: fh.errors,
          more: xh.validation.moreErrors,
          t: Zh
        }), (0, dh.jsx)(Mh.g, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: th,
          t: Zh
        }), (0, dh.jsx)(Mh.g, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: Xh,
          t: Zh
        })]
      })
    }

    function Bb(hh) {
      let {
        webGpuUsable: bh,
        changePending: Bh,
        t: xh
      } = hh;
      const Vh = function(hh) {
        let bh = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== hh || Ch.g ? bh ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(bh, Bh);
      return (0, dh.jsxs)("div", {
        className: rh()("ShaderPackStatus", {
          Ready: "ready" === Vh
        }),
        children: ["ready" === Vh && (0, dh.jsx)(Ah.b, {
          name: "circle-check"
        }), xh(Eh[Vh])]
      })
    }
    var xb = Bh(1950),
      Vb = Bh(1048),
      kb = Bh(10815);

    function Ob(hh) {
      let {
        pack: bh,
        keptAside: Bh,
        removeDisabled: xh,
        JN: kh,
        paused: Oh,
        t: vh,
        ...Zh
      } = hh;
      const {
        name: Rh,
        author: nh,
        description: oh
      } = bh.manifest;
      return (0, dh.jsxs)("div", {
        className: rh()("SettingBox ShaderPackSummary", {
          KeptAside: Bh
        }),
        children: [(0, dh.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, dh.jsxs)("div", {
            children: [(0, dh.jsx)("div", {
              className: "ShaderPackName",
              children: Rh
            }), nh && (0, dh.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, wh.e)(vh, "shaderPack:byAuthor", {
                author: nh
              })
            }), oh && (0, dh.jsx)("div", {
              className: "ShaderPackDescription",
              children: oh
            }), bh.listing && (0, dh.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, dh.jsx)(yh, {
                to: (0, kb.Z)(bh.listing.packId),
                className: "ShaderPackListingLink",
                children: vh("shaderPackListing:openPackPage")
              })
            })]
          }), (0, dh.jsx)(Vh.U, {
            disabled: xh,
            onClick: kh,
            children: vh("shaderPack:removePack")
          })]
        }), !Bh && !Oh && (0, dh.jsx)(bb, {
          stored: bh,
          t: vh,
          ...Zh
        })]
      })
    }
    var vb = Bh(39674);
    const Zb = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function Rb(hh) {
      const [bh, Bh] = (0, xh.useState)(hh);
      return (0, xh.useEffect)((() => {
        function bh() {
          Bh(hh())
        }
        return bh(), (0, th.subscribeShaderPackPresetV2)(bh)
      }), [hh]), bh
    }

    function nb(hh) {
      return null !== hh && void 0 === hh.preset ? hh : null
    }

    function ob(hh) {
      var bh;
      let {
        setApplySettingsCallback: Bh
      } = hh;
      const {
        t: mh
      } = (0, kh.D)(), wh = Gh(jh()), [lh, Ch] = (0, xh.useState)(null), ih = Rb(th.shaderPackPresetV2ShowsLow) && null === lh, Lh = Rb(th.shaderPackPresetV2OffersLow), Ih = (0, xh.useRef)(!1);
      (0, xh.useEffect)((() => {
        ih && (Ih.current = !0)
      }), [ih]);
      const [ah, Nh] = (0, xh.useState)(null), [gh, Fh] = (0, xh.useState)(null), [sh, qh] = (0, xh.useState)(null), [zh] = (0, xh.useState)(Zh.m), [ch, Dh] = (0, xh.useState)(!1), [eh, Ph] = (0, xh.useState)(!0), [rh, Uh] = (0, xh.useState)(!1), Ah = (0, Vb.e)(), [Mh, Eh] = (0, xh.useState)(null), {
        loading: uh,
        error: hb,
        setError: kb,
        onFiles: ob
      } = (0, Sh.d)((async hh => {
        const bh = await (0, vh.loadPageShaderPackCompiler)();
        if (!bh) return void kb(mh("shaderPack:compilerUnavailable"));
        Fh(bh);
        const Bh = (0, nh.toStoredShaderPack)(hh, await (0, oh.i)(bh, hh.files));
        await (0, nh.saveShaderPack)(Bh, bh) ? (Nh(null), Ch(Bh), Wb(lh, Bh, bh)) : kb(mh("shaderPack:saveFailed"))
      }));

      function Wb(hh, bh, xh) {
        (0, th.noteShaderPackPresetV2Changed)(),
        function(hh, bh, Bh, xh) {
          return Bh || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || ph(hh, xh) || ph(bh, xh)
        }(hh, bh, (0, Rh.c)(), xh, Ih.current) && ((0, Rh.g)(), Bh(Kh.m))
      }
      async function Tb(hh, bh) {
        Ph(!0), Eh(hh), kb(null);
        try {
          await bh()
        } catch (Bh) {
          console.error("Failed to change the shader pack", Bh), kb(mh("shaderPack:unexpectedError"))
        } finally {
          Ph(!1), Eh(null)
        }
      }(0, xh.useEffect)((() => {
        let hh = !1;
        return async function() {
          const bh = (0, Oh.hasUsableWebGpuAdapter)(),
            [Bh, xh] = await Promise.all([(0, Wh.e)(), (0, nh.loadOwnShaderPack)()]);
          if (hh) return;
          Ch(Bh), Nh(xh), Uh(!0), Ph(!1);
          const Vh = null !== Bh ? (0, vh.loadPageShaderPackCompiler)() : null,
            kh = await bh;
          if (hh) return;
          qh(kh), kh || (0, vb.h)().then((bh => {
            hh || Dh(bh)
          }));
          const Zh = await Vh;
          if (hh) return;
          if (Fh(Zh), null === Bh || null === Zh) return;
          const Rh = await (0, Th.withCurrentPreset)(Bh, Zh),
            Hh = kh && !(0, Vb.e)() && (0, nh.shaderPackNeedsCheck)(Rh, Zh) ? await (0, oh.h)(Rh, Zh) : Rh;
          hh || Hh === Bh || Ch((hh => hh === Bh ? Hh : hh))
        }().catch((bh => {
          console.error("Failed to load the stored shader pack", bh), hh || kb(mh("shaderPack:unexpectedError"))
        })).finally((() => {
          hh || (Ph(!1), Uh(!1))
        })), () => {
          hh = !0
        }
      }), []);
      const Hb = null !== Mh && void 0 !== Mh ? Mh : eh ? null : Yh(lh, ih),
        tb = nb(lh),
        fb = null !== tb && void 0 !== tb ? tb : ah,
        Xb = {
          checking: rh,
          webGpuUsable: sh,
          changePending: (0, Rh.c)(),
          compiler: gh,
          t: mh
        };
      return (0, dh.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, dh.jsx)("div", {
          className: "ShaderPackIntro",
          children: mh("shaderPack:intro")
        }), (0, dh.jsx)(Jh, {
          value: Hb,
          onChange: function(hh) {
            const bh = Yh(lh, ih);
            hh !== bh && ("custom" === hh && null === ah || (0, xb.reportAnalyticsClick)({
              id: Zb[hh],
              value: bh
            }), "custom" !== hh ? function(hh) {
              if ("low" === hh && Lh) return Tb("low", (async () => {
                if (!await (0, nh.switchShaderPack)(null, gh)) return void kb(mh("shaderPack:saveFailed"));
                (0, th.noteShaderPackPresetV2BackToArm)();
                const hh = nb(lh);
                null !== hh && Nh(hh), Ch(null), (0, Rh.g)(), Bh(Kh.m)
              }));
              Tb(hh, (async () => {
                let bh = gh,
                  Bh = null;
                if ("none" !== hh) {
                  if (bh = await (0, vh.loadPageShaderPackCompiler)(), !bh) return void kb(mh("shaderPack:compilerUnavailable"));
                  Fh(bh);
                  const xh = await (0, Th.loadShaderPackPreset)(hh);
                  Bh = (0, Th.toStoredPreset)(xh, await (0, oh.i)(bh, xh.files, hh), hh)
                }
                if (!await (0, nh.switchShaderPack)(Bh, bh)) return void kb(mh("shaderPack:saveFailed"));
                "low" === hh && (0, Hh.noteLowPresetChosen)();
                const xh = nb(lh);
                null !== xh && Nh(xh), Ch(Bh), Wb(Ah ? null : lh, Bh, bh)
              }))
            }(hh) : null !== ah ? Tb("custom", (async () => {
              const hh = null !== gh && void 0 !== gh ? gh : await (0, vh.loadPageShaderPackCompiler)();
              Fh(hh);
              const bh = await (0, nh.restoreOwnShaderPack)(hh);
              if (null !== bh) {
                if (Nh(null), Ch(bh), Wb(lh, bh, hh), sh && null !== hh && (0, nh.shaderPackNeedsCheck)(bh, hh)) {
                  Uh(!0);
                  try {
                    const Bh = await (0, oh.h)(bh, hh);
                    Ch((hh => hh === bh ? Bh : hh))
                  } finally {
                    Uh(!1)
                  }
                }
              } else kb(mh("shaderPack:saveFailed"))
            })) : wh(fh.g))
          },
          busy: eh || uh,
          presetsDisabled: rh || !0 !== sh,
          lowOffered: Lh,
          onlyNone: Ah,
          ownPackName: null !== (bh = null === fb || void 0 === fb ? void 0 : fb.manifest.name) && void 0 !== bh ? bh : null,
          t: mh
        }), Ah ? (0, dh.jsx)("div", {
          className: "SettingsBoxWarning",
          children: mh(null !== lh ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === sh && !Qh(Hb, lh, Lh) && (0, dh.jsx)("div", {
          className: "SettingsBoxWarning",
          children: mh(zh ? "shaderPack:needsWebGpuDisabledUntilRestart" : ch ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== hb && (0, dh.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [mh("general:error"), ": ", hb]
        }), (0, Th.isShaderPackPreset)(Hb) && !Ah && (0, dh.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === lh || void 0 === lh ? void 0 : lh.preset) === Hb && null === Mh ? (0, dh.jsx)(bb, {
            stored: lh,
            ...Xb
          }) : ih && null === Mh ? (0, dh.jsx)(Bb, {
            webGpuUsable: sh,
            changePending: (0, Rh.c)(),
            t: mh
          }) : (0, dh.jsx)("div", {
            className: "ShaderPackStatus",
            children: mh("shaderPack:statusChecking")
          })
        }), (0, dh.jsx)(yh, {
          to: fh.g,
          className: "ShaderPackBrowseLink",
          children: (0, dh.jsx)(Vh.l, {
            className: "ShaderPackBrowseButton",
            children: mh("shaderPackListing:browse")
          })
        }), fb && (0, dh.jsx)(Ob, {
          pack: fb,
          keptAside: null === tb,
          removeDisabled: eh || uh,
          JN: function() {
            return Tb(null, (async () => {
              if (null === nb(lh)) return await (0, nh.forgetOwnShaderPack)(), void Nh(null);
              await (0, nh.removeShaderPack)(), Ch(null), Wb(Ah ? null : lh, null, gh)
            }))
          },
          paused: Ah,
          ...Xb
        }), (0, dh.jsx)(Sh.b, {
          busy: eh || uh || rh,
          disabled: eh || uh || rh || !0 !== sh || Ah,
          onFiles: ob,
          footer: Oh.featureFlags.isOwnTopLevelSite && (0, dh.jsx)(Xh.e, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  10869: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      g: () => Zh
    });
    var xh = Bh(1835),
      Vh = Bh(8606),
      kh = Bh(1364);
    const Oh = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function vh(hh) {
      let {
        diagnostics: bh,
        more: Bh = 0,
        t: xh
      } = hh;
      return (0, kh.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [bh.map(((hh, bh) => {
          const Bh = (0, Vh.c)(hh),
            vh = function(hh, bh) {
              const Bh = (0, Vh.b)(null !== hh && void 0 !== hh ? hh : []);
              if (0 === Bh.length) return null;
              return Bh.map((hh => hh.map((hh => bh(Oh[hh]))).join(", "))).join("; ")
            }(hh.variants, xh);
          return (0, kh.jsxs)("li", {
            children: [Bh && (0, kh.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Bh
            }), hh.message, vh && (0, kh.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: xh("shaderPack:onlyIn", {
                variants: vh
              })
            })]
          }, bh)
        })), Bh > 0 && (0, kh.jsx)("li", {
          children: xh("shaderPack:moreErrors", {
            count: String(Bh)
          })
        })]
      })
    }

    function Zh(hh) {
      let {
        className: bh,
        label: Bh,
        diagnostics: Vh,
        t: Oh
      } = hh;
      return 0 === Vh.length ? null : (0, kh.jsxs)(kh.Fragment, {
        children: [(0, kh.jsxs)("div", {
          className: bh,
          children: [(0, kh.jsx)(xh.b, {
            name: "triangle-exclamation"
          }), " ", Oh(Bh)]
        }), (0, kh.jsx)(vh, {
          diagnostics: Vh,
          t: Oh
        })]
      })
    }
  },
  10871: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => th,
      d: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(8563),
      vh = Bh(1937),
      Zh = Bh(1835),
      Rh = Bh(1467),
      nh = Bh(10877),
      oh = Bh(6666),
      Wh = Bh(8606),
      Th = Bh(8624),
      Hh = Bh(1364);

    function th(hh) {
      let {
        busy: bh,
        disabled: Bh,
        onFiles: xh,
        footer: Vh
      } = hh;
      const {
        t: nh
      } = (0, Rh.D)(), {
        getRootProps: oh,
        getInputProps: Wh,
        isDragActive: th,
        open: fh
      } = (0, Oh.b)({
        onDrop: xh,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Bh
      });
      return (0, Hh.jsxs)("div", {
        ...oh({
          className: kh()("ShaderPackDropZone", {
            ActiveDrag: th,
            Disabled: Bh
          })
        }),
        children: [(0, Hh.jsx)("input", {
          ...Wh({
            webkitdirectory: "true"
          })
        }), (0, Hh.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [bh && (0, Hh.jsx)(vh.c, {}), !bh && (0, Hh.jsxs)(Hh.Fragment, {
            children: [(0, Hh.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, Hh.jsx)(Zh.b, {
                name: "up-from-bracket"
              })
            }), (0, Hh.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: nh((0, Th.f)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, Hh.jsx)(Th.d, {
              disabled: Bh,
              openFolderPicker: fh,
              onFiles: xh
            })]
          })]
        }), Vh && (0, Hh.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: hh => {
            hh.preventDefault()
          },
          children: Vh
        })]
      })
    }

    function fh(hh) {
      const {
        t: bh
      } = (0, Rh.D)(), [Bh, Vh] = (0, xh.useState)(!1), [kh, Oh] = (0, xh.useState)(null), vh = (0, xh.useRef)(!1);
      return {
        loading: Bh,
        error: kh,
        setError: Oh,
        onFiles: async function(Bh) {
          if (!vh.current) {
            vh.current = !0, Vh(!0), Oh(null);
            try {
              await hh(await (0, nh.b)(Bh))
            } catch (xh) {
              xh instanceof oh.e ? Oh((0, Wh.e)(bh, xh.translationKey, xh.params)) : (console.error("Failed to load the shader pack", xh), Oh(bh("shaderPack:unexpectedError")))
            } finally {
              vh.current = !1, Vh(!1)
            }
          }
        }
      }
    }
  },
  10928: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Wh
    });
    var xh = Bh(52),
      Vh = Bh(10820),
      kh = Bh(1467),
      Oh = Bh(10815),
      vh = Bh(1364);
    const Zh = "\ue000",
      Rh = "\ue001",
      nh = new RegExp(`([${Zh}${Rh}])`);

    function oh(hh) {
      let {
        href: bh,
        text: Bh
      } = hh;
      return (0, vh.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: bh,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Bh
      })
    }

    function Wh(hh) {
      let {
        className: bh
      } = hh;
      const {
        t: Bh
      } = (0, kh.D)(), Wh = Bh("shaderPackListing:bloxdhubHelp", {
        site: Zh,
        docs: Rh
      }).split(nh);
      return (0, vh.jsx)("p", {
        className: bh,
        children: Wh.map(((hh, bh) => hh === Zh ? (0, vh.jsx)(oh, {
          href: Vh.f,
          text: Vh.d
        }, bh) : hh === Rh ? (0, vh.jsx)(oh, {
          href: Oh.c,
          text: Bh("shaderPackListing:docsLinkText")
        }, bh) : (0, vh.jsx)(xh.Fragment, {
          children: hh
        }, bh)))
      })
    }
  },
  10815: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => oh,
      E: () => Hh,
      H: () => Yh,
      I: () => Lh,
      K: () => Wh,
      O: () => gh,
      R: () => ah,
      V: () => Nh,
      Z: () => Rh,
      _: () => vh,
      bb: () => Jh,
      c: () => Zh,
      cb: () => Sh,
      g: () => th,
      gb: () => fh,
      j: () => Ch,
      kb: () => Qh,
      n: () => Th,
      p: () => ph,
      s: () => nh,
      v: () => dh,
      w: () => Fh
    });
    var xh = Bh(10820),
      Vh = Bh(395),
      kh = Bh(7534),
      Oh = Bh(7786);
    const vh = `${Oh.g}/publish`,
      Zh = "/docs/shaders";

    function Rh(hh) {
      return `${Oh.g}/${encodeURIComponent(hh)}`
    }

    function nh(hh) {
      return hh.playerHasRank("developer") || hh.playerHasRank("admin")
    }
    const oh = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Wh = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function Th(hh, bh) {
      return hh.withFeatures.includes(bh) ? "with" : hh.withoutFeatures.includes(bh) ? "without" : null
    }

    function Hh(hh) {
      return null === hh ? "with" : "with" === hh ? "without" : null
    }

    function th(hh) {
      return "with" === hh ? "only" : null === hh ? "include" : void 0
    }

    function fh(hh, bh) {
      const Bh = Th(hh, bh),
        xh = hh => hh.filter((hh => hh !== bh));
      return {
        withFeatures: null === Bh ? [...hh.withFeatures, bh] : xh(hh.withFeatures),
        withoutFeatures: "with" === Bh ? [...hh.withoutFeatures, bh] : xh(hh.withoutFeatures)
      }
    }
    const Xh = "section",
      Kh = "sort",
      mh = "filters",
      wh = "q",
      lh = "banned",
      Ch = "popular",
      ih = "strict";

    function Yh(hh) {
      var bh, Bh, Vh;
      const Oh = hh.get(Xh),
        vh = (null !== (bh = hh.get(mh)) && void 0 !== bh ? bh : ih).split(","),
        Zh = hh.get(lh);
      return {
        section: "favourites" === Oh || "mine" === Oh ? Oh : "explore",
        sort: null !== (Bh = xh.t.find((bh => bh === hh.get(Kh)))) && void 0 !== Bh ? Bh : Ch,
        withFeatures: oh.filter((hh => vh.includes(hh) && !vh.includes(`-${hh}`))),
        withoutFeatures: oh.filter((hh => vh.includes(`-${hh}`))),
        searchQuery: (null === (Vh = hh.get(wh)) || void 0 === Vh ? void 0 : Vh.slice(0, xh.F)) || null,
        pageNumber: (0, kh.f)(hh.get(kh.d)),
        banned: "only" === Zh ? "with" : "include" === Zh ? null : "without"
      }
    }

    function Qh(hh, bh) {
      var Bh;
      const xh = Ih(bh);
      (0, kh.j)(hh, Xh, "explore" === bh.section ? null : bh.section), (0, kh.j)(hh, Kh, bh.sort === Ch ? null : bh.sort), (0, kh.j)(hh, mh, xh === ih ? null : xh), (0, kh.j)(hh, wh, bh.searchQuery), (0, kh.j)(hh, lh, null !== (Bh = th(bh.banned)) && void 0 !== Bh ? Bh : null), (0, kh.k)(hh, bh.pageNumber)
    }

    function Lh(hh) {
      const bh = new URLSearchParams;
      return Qh(bh, {
        section: "explore",
        sort: Ch,
        withFeatures: "strict" === hh ? [hh] : [hh, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${Oh.g}?${bh.toString()}`
    }

    function ph(hh) {
      return Ih(hh) === ih
    }

    function dh(hh) {
      return null !== hh.searchQuery || "with" === hh.banned || Ih(hh) !== ih
    }

    function Ih(hh) {
      return oh.flatMap((bh => {
        const Bh = Th(hh, bh);
        return "with" === Bh ? [bh] : "without" === Bh ? [`-${bh}`] : []
      })).join(",")
    }
    const Jh = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Sh = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function ah(hh) {
      return Math.round(100 * Math.max(0, 1 - 1 / hh))
    }

    function Nh(hh, bh, Bh, Vh) {
      const kh = [];
      hh.isBanned && kh.push({
        tone: "warning",
        text: Vh("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: Oh
      } = hh;
      if (null === hh.brokenError || Oh && !Oh.error || kh.push({
          tone: "warning",
          text: Vh("shaderPackListing:ownerBroken"),
          detail: hh.brokenError
        }), null !== Oh && void 0 !== Oh && Oh.error) kh.push({
        tone: "warning",
        text: Vh(bh ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, xh.j)(Oh.error) ? null : Oh.error
      });
      else if (Oh) {
        const hh = null === Oh.renderNotBefore ? 0 : Oh.renderNotBefore - Bh,
          xh = String(Math.ceil(hh / 6e4)),
          vh = Vh(bh ? hh > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : hh > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: xh
          });
        kh.push({
          tone: "info",
          text: vh,
          detail: null
        })
      }
      return hh.listed || kh.push({
        tone: "info",
        text: Vh("shaderPackListing:ownerUnlisted"),
        detail: null
      }), kh
    }

    function gh(hh) {
      return Math.max(1, Math.round(hh / 1024))
    }

    function Fh(hh, bh, Bh) {
      return hh instanceof Vh.d && hh.errorMessageForUser ? hh.errorMessageForUser : bh(Bh)
    }
  },
  10894: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      shaderPackTextures: () => vh
    });
    var xh = Bh(8616);
    let Vh = null,
      kh = null;

    function Oh() {
      return kh ??= Promise.all([Bh.e(102), Bh.e(178)]).then((() => Bh(44317))).then((hh => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: bh,
          textureNameToIndex: Bh,
          textureAnimationData: kh
        } = hh;
        return Vh ??= (0, xh.h)(Bh, kh, bh), Vh
      })), kh
    }

    function vh() {
      if (null === Vh) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return Vh
    }
  },
  10905: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      h: () => Th,
      i: () => oh
    });
    var xh = Bh(6306),
      Vh = Bh(10911),
      kh = Bh(10913),
      Oh = Bh(10894),
      vh = Bh(765);
    const Zh = 100,
      Rh = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function nh(hh) {
      var bh;
      const Bh = null !== (bh = hh.warnings) && void 0 !== bh ? bh : [],
        xh = hh.errors.length > 0 && 0 === hh.moreErrors && hh.errors.every((hh => null !== hh.file && Rh.some((bh => hh.message.includes(bh))) && Bh.some((bh => bh.file === hh.file && bh.line === hh.line))));
      return xh ? {
        forWarnings: xh,
        errors: Bh,
        warnings: []
      } : {
        forWarnings: xh,
        errors: hh.errors,
        warnings: Bh
      }
    }

    function oh(hh, bh, Bh) {
      let xh = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, vh.E)();
      return Wh(hh, hh.rG(bh, (0, Oh.shaderPackTextures)()), Bh, xh)
    }
    async function Wh(hh, bh, Bh, Vh) {
      if (bh.errors.length > 0) return Hh(hh, bh.errors, bh);
      const kh = await
      function(hh) {
        return (0, vh.e)(hh, "validate the shader pack")
      }(Vh);
      if (!kh) return null;
      if (void 0 !== Bh && (0, xh.u)(Bh)) return Hh(hh, [], bh);
      const Oh = await async function(hh) {
        try {
          return await hh.requestDevice()
        } catch (bh) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", bh), null
        }
      }(kh);
      if (!Oh) return null;
      let Zh = !1;
      Oh.lost.then((() => {
        Zh = !0
      }));
      try {
        const Bh = await Promise.all(bh.validationModules.map((bh => async function(hh, bh, Bh) {
          bh.pushErrorScope("validation");
          const xh = bh.createShaderModule({
              code: Bh.code
            }),
            Vh = bh.popErrorScope(),
            {
              messages: kh
            } = await xh.getCompilationInfo(),
            Oh = kh.filter((hh => "error" === hh.type)).map((bh => hh.mapValidationMessage(Bh, bh))),
            vh = await Vh;
          vh && 0 === Oh.length && Oh.push({
            file: null,
            line: 0,
            message: vh.message,
            variants: [Bh.key]
          });
          return Oh
        }(hh, Oh, bh))));
        return Zh ? null : Hh(hh, hh.uG(Bh.flat()), bh)
      } catch (Rh) {
        return console.error("Couldn't validate the shader pack on WebGPU.", Rh), null
      } finally {
        Oh.destroy()
      }
    }
    async function Th(hh, bh) {
      var Bh, xh;
      let Zh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => bh.rG((0, kh.storedShaderPackFiles)(hh), (0, Oh.shaderPackTextures)());
      if (!(0, kh.shaderPackNeedsCheck)(hh, bh) || (0, kh.isOtherApiVersion)(hh) || null !== (Bh = hh.validation) && void 0 !== Bh && Bh.failedInGame) return hh;
      const Rh = await Wh(bh, Zh(), (0, Vh.shippedPresetOf)(hh), (0, vh.E)());
      if (!Rh) return hh;
      const nh = !1 === (null === (xh = hh.validation) || void 0 === xh ? void 0 : xh.ok) && !hh.validation.fromRecheck,
        oh = {
          ...hh,
          validation: nh ? Rh : {
            ...Rh,
            fromRecheck: !0
          }
        };
      return await (0, kh.replaceShaderPack)(hh, oh, bh) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), oh
    }

    function Hh(hh, bh, Bh) {
      return {
        headerVersion: (0, kh.pageShaderPackValidationVersion)(hh),
        ok: 0 === bh.length,
        errors: bh.slice(0, Zh),
        moreErrors: Math.max(0, bh.length - Zh),
        offInStrict: Bh.offInStrict,
        warnings: Bh.warnings
      }
    }
  },
  10820: (hh, bh, Bh) => {
    Bh.d(bh, {
      C: () => Wh,
      F: () => nh,
      G: () => lh,
      I: () => oh,
      L: () => Rh,
      d: () => th,
      e: () => Xh,
      f: () => fh,
      g: () => Th,
      j: () => wh,
      l: () => Hh,
      m: () => ih,
      n: () => Zh,
      o: () => Vh,
      r: () => Ch,
      t: () => kh,
      v: () => vh,
      x: () => Oh,
      z: () => xh
    });
    const xh = ["forest", "desert", "water", "night", "cave"];
    const Vh = {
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
      kh = ["popular", "updated", "newest"],
      Oh = 3,
      vh = 32,
      Zh = 300;

    function Rh(hh, bh) {
      return hh.slice(0, bh).replace(/[\uD800-\uDBFF]$/, "")
    }
    const nh = 64,
      oh = 512,
      Wh = 18e5;

    function Th(hh) {
      const bh = hh,
        Bh = null === bh || void 0 === bh ? void 0 : bh.files;
      return "number" === typeof(null === bh || void 0 === bh ? void 0 : bh.apiVersion) && "string" === typeof bh.name && (null === bh.author || "string" === typeof bh.author) && (void 0 === bh.keepCircleShadows || "boolean" === typeof bh.keepCircleShadows) && "object" === typeof Bh && null !== Bh && Object.values(Bh).every((hh => "string" === typeof hh))
    }

    function Hh(hh, bh) {
      return {
        apiVersion: bh.apiVersion,
        name: hh.name,
        author: hh.ownerName,
        description: hh.description || null,
        keepCircleShadows: !0 === bh.keepCircleShadows
      }
    }
    const th = "Bloxdhub",
      fh = "https://bloxdhub.com/shaders";

    function Xh(hh) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(hh)}`
    }
    const Kh = "Screenshot generation failed.",
      mh = "Its screenshots couldn't be generated:";

    function wh(hh) {
      var bh;
      return hh === Kh || null !== (bh = null === hh || void 0 === hh ? void 0 : hh.startsWith(mh)) && void 0 !== bh && bh
    }

    function lh(hh, bh) {
      return `shaderPacks/${hh}/${bh}.json`
    }

    function Ch(hh, bh, Bh, xh) {
      return null === bh.renderId ? ih(hh, bh.baselineVersion, Bh, xh) : `${hh}/${function(hh,bh,Bh,xh){return`shaderPacks/${hh}/${bh}/${Bh}-${xh}.webp`}(bh.packId,bh.renderId,Bh,xh)}`
    }

    function ih(hh, bh, Bh, xh) {
      return `${hh}/${function(hh,bh,Bh){return`shaderPacks/baseline/${hh}/${bh}-${Bh}.webp`}(bh,Bh,xh)}`
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);