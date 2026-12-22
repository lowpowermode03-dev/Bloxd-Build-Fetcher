export const id = 137;
export const ids = [137, 201];
export const modules = {
  44565: (kk, mk, Gk) => {
    Gk.r(mk), Gk.d(mk, {
      ShaderPackCategory: () => jm
    });
    var Qk = Gk(68),
      hk = Gk(1913),
      ck = Gk(1424),
      xk = Gk(110),
      Hk = Gk(10349),
      Jk = Gk(990),
      dk = Gk(5865),
      Zk = Gk(10383),
      jk = Gk(10378),
      Mk = Gk(10389),
      nk = Gk(10381),
      ek = Gk(5844),
      Xk = Gk(5869),
      Uk = Gk(7863),
      gk = Gk(10393),
      lk = Gk(10414),
      pk = Gk(5066),
      qk = Gk(8048),
      Ck = Gk(5861),
      Rk = Gk(5878);
    const Pk = ["none", ...nk.SHADER_PACK_PRESETS, "custom"];

    function Lk(kk, mk) {
      return null === kk && mk ? "low" : function(kk) {
        return null === kk ? "none" : (0, nk.isShaderPackPreset)(kk.preset) ? kk.preset : "custom"
      }(kk)
    }

    function ik(kk, mk, Gk) {
      return "low" === kk && Rk.e && (Gk || null !== mk && (0, Rk.i)(mk))
    }

    function Ik(kk, mk) {
      return kk ? "checking" : !1 === mk ? "noWebGpu" : "unchecked"
    }

    function Tk(kk, mk) {
      const Gk = (0, Zk.storedPackOutcome)(kk, mk);
      return "none" !== Gk.kind || "noCompiler" === Gk.reason || "presetOff" === Gk.reason && null !== kk && null !== mk && (0, Zk.shaderPackNeedsCheck)(kk, mk)
    }
    var vk = Gk(1322);
    const Sk = {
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

    function uk(kk) {
      let {
        value: mk,
        onChange: Gk,
        busy: Qk,
        presetsDisabled: hk,
        lowOffered: ck = !1,
        onlyNone: xk,
        ownPackName: Hk,
        t: Jk
      } = kk;
      const dk = Pk.map((kk => {
        const mk = Sk[kk];
        return {
          value: kk,
          label: (0, vk.jsxs)(vk.Fragment, {
            children: [(0, vk.jsx)("span", {
              className: "ShaderPackChoiceTitle",
              children: Jk(mk.title)
            }), (0, vk.jsx)("span", {
              className: "ShaderPackChoiceSubtitle",
              children: "custom" === kk && null !== Hk ? (0, qk.i)(Jk, "shaderPack:customSubtitlePack", {
                name: Hk
              }) : Jk(mk.subtitle)
            })]
          }),
          disabled: Qk || xk && "none" !== kk || (0, nk.isShaderPackPreset)(kk) && hk && !("low" === kk && ck)
        }
      }));
      return (0, vk.jsx)(pk.d, {
        className: "ShaderPackChoices",
        options: dk,
        value: mk,
        onChange: Gk,
        ariaLabel: Jk("settingsMenu:shaderPack")
      })
    }
    var Dk = Gk(10337),
      ak = Gk(1991),
      wk = Gk(1976),
      Ek = Gk(19),
      Yk = Gk(2579),
      Ok = Gk(2113),
      Kk = Gk(1298),
      bk = Gk(1307),
      tk = Gk(119),
      Bk = Gk(10197);

    function Nk() {
      const {
        gameState: kk
      } = (0, Ek.o)(["gameState"]);
      return "landingPage" === kk || "studio" === kk ? "inPlace" : xk.featureFlags.isOwnTopLevelSite ? "newTab" : "leaveGame"
    }

    function Wk() {
      const {
        pathname: kk,
        search: mk
      } = (0, ak.n)();
      return function() {
        let {
          returnPath: Gk = `${kk}${mk}`,
          leavesGame: Qk = !1
        } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        (0, Uk.G)(Gk, !Qk && (0, bk.h)(Kk.f.stack())), (0, Ok.h)()
      }
    }

    function Vk(kk) {
      const mk = Wk(),
        Gk = (0, wk.useNavigatePreserveSearch)(),
        hk = (0, Qk.useRef)(!1);
      return Qk => {
        if ("newTab" !== kk) return "inPlace" === kk ? (mk(), void Gk(Qk)) : void(hk.current || (hk.current = !0, async function() {
          const kk = "shaderPackListing:leaveGameToBrowse";
          return Yk.gameBridge.latest("connectedGame").replay ? (0, Bk.b)(kk) : (0, Bk.f)(kk)
        }().then((kk => {
          kk && (mk({
            returnPath: "/",
            leavesGame: !0
          }), Gk(Qk))
        })).finally((() => {
          hk.current = !1
        }))));
        window.open(tk.currentUrl.mergeSearchParamsInto(Qk), "_blank", "noopener")
      }
    }

    function zk(kk) {
      let {
        to: mk,
        className: Gk,
        children: Qk
      } = kk;
      const hk = Nk(),
        ck = Wk(),
        xk = Vk(hk);
      return "leaveGame" === hk ? (0, vk.jsx)("a", {
        className: Gk,
        role: "link",
        tabIndex: 0,
        "data-pad-focusable": !0,
        onClick: () => {
          xk(mk)
        },
        onKeyDown: kk => {
          "Enter" === kk.key && kk.target === kk.currentTarget && (kk.preventDefault(), xk(mk))
        },
        children: Qk
      }) : (0, vk.jsx)(wk.LinkPreserveSearch, {
        to: mk,
        className: Gk,
        target: "newTab" === hk ? "_blank" : void 0,
        onClick: () => {
          "inPlace" === hk && ck()
        },
        children: Qk
      })
    }
    var Ak = Gk(1291),
      yk = Gk.n(Ak),
      Fk = Gk(8050),
      fk = Gk(1807),
      rk = Gk(10334);
    const sk = {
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
      km = {
        failed: "shaderPack:statusFailedPreset",
        failedRecheck: "shaderPack:statusFailedRecheckPreset",
        unchecked: "shaderPack:statusUncheckedPreset",
        noWebGpu: "shaderPack:statusOffNoWebGpu"
      };

    function mm(kk, mk, Gk) {
      const Qk = void 0 !== mk.preset ? km[kk] : void 0;
      return void 0 !== Qk ? Qk : "failed" === kk && Gk ? "shaderPack:notThisBrowser" : "failedRecheck" === kk && mk.listing ? "shaderPack:statusFailedRecheckListed" : sk[kk]
    }

    function Gm(kk) {
      var mk, Gk;
      let {
        stored: Qk,
        checking: hk,
        webGpuUsable: ck,
        changePending: xk,
        compiler: Hk,
        t: Jk
      } = kk;
      const dk = function(kk, mk, Gk, Qk, hk) {
          const ck = (0, Zk.storedPackOutcome)(kk, hk);
          return "none" === ck.kind ? "noCompiler" === ck.reason ? mk ? "checking" : "noCompiler" : "presetOff" === ck.reason ? (0, Zk.shaderPackNeedsCheck)(kk, hk) ? Ik(mk, Gk) : "failedRecheck" : "otherApiVersion" === ck.reason ? "wrongApiVersion" : "failed" : (0, Ck.z)() ? "harnessBuild" : "blocked" === ck.kind ? (0, Zk.shaderPackNeedsCheck)(kk, hk) ? Ik(mk, Gk) : "failedRecheck" : !1 !== Gk || Rk.e && (0, Rk.i)(kk) ? Qk ? "readyAfterReload" : "ready" : "offNoWebGpu"
        }(Qk, hk, ck, xk, Hk),
        Mk = "failed" === dk || "failedRecheck" === dk,
        nk = Mk || "wrongApiVersion" === dk || "noCompiler" === dk,
        ek = "ready" === dk || "readyAfterReload" === dk,
        Xk = ek ? Qk.validation.offInStrict : [],
        Uk = Mk ? (0, jk.c)(Qk.validation) : null,
        gk = null !== (mk = null === Uk || void 0 === Uk ? void 0 : Uk.warnings) && void 0 !== mk ? mk : ek && null !== (Gk = Qk.validation.warnings) && void 0 !== Gk ? Gk : [];
      return (0, vk.jsxs)(vk.Fragment, {
        children: [(0, vk.jsxs)("div", {
          className: yk()("ShaderPackStatus", {
            Ready: "ready" === dk,
            Failed: nk
          }),
          children: ["ready" === dk && (0, vk.jsx)(fk.c, {
            name: "circle-check"
          }), nk && (0, vk.jsx)(fk.c, {
            name: "triangle-exclamation"
          }), "harnessBuild" === dk ? (0, Ck.f)() : Jk(mm(dk, Qk, !0 === (null === Uk || void 0 === Uk ? void 0 : Uk.forWarnings)), {
            packVersion: String(Qk.manifest.apiVersion),
            version: String(Fk.c)
          })]
        }), Uk && (0, vk.jsx)(rk.b, {
          diagnostics: Uk.errors,
          more: Qk.validation.moreErrors,
          t: Jk
        }), (0, vk.jsx)(rk.c, {
          className: "ShaderPackStatus OffInStrict",
          label: "shaderPack:offInStrict",
          diagnostics: Xk,
          t: Jk
        }), (0, vk.jsx)(rk.c, {
          className: "ShaderPackStatus NotEveryBrowser",
          label: "shaderPack:notEveryBrowser",
          diagnostics: gk,
          t: Jk
        })]
      })
    }

    function Qm(kk) {
      let {
        webGpuUsable: mk,
        changePending: Gk,
        t: Qk
      } = kk;
      const hk = function(kk) {
        let mk = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return !1 !== kk || Rk.e ? mk ? "readyAfterReload" : "ready" : "offNoWebGpu"
      }(mk, Gk);
      return (0, vk.jsxs)("div", {
        className: yk()("ShaderPackStatus", {
          Ready: "ready" === hk
        }),
        children: ["ready" === hk && (0, vk.jsx)(fk.c, {
          name: "circle-check"
        }), Qk(sk[hk])]
      })
    }
    var hm = Gk(1935),
      cm = Gk(1059);

    function xm(kk) {
      let {
        pack: mk,
        keptAside: Gk,
        removeDisabled: Qk,
        qE: ck,
        paused: xk,
        t: Hk,
        ...Jk
      } = kk;
      const {
        name: dk,
        author: Zk,
        description: jk
      } = mk.manifest;
      return (0, vk.jsxs)("div", {
        className: yk()("SettingBox ShaderPackSummary", {
          KeptAside: Gk
        }),
        children: [(0, vk.jsxs)("div", {
          className: "ShaderPackSummaryHeader",
          children: [(0, vk.jsxs)("div", {
            children: [(0, vk.jsx)("div", {
              className: "ShaderPackName",
              children: dk
            }), Zk && (0, vk.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, qk.i)(Hk, "shaderPack:byAuthor", {
                author: Zk
              })
            }), jk && (0, vk.jsx)("div", {
              className: "ShaderPackDescription",
              children: jk
            }), mk.listing && (0, vk.jsx)("div", {
              className: "ShaderPackAuthor",
              children: (0, vk.jsx)(zk, {
                to: (0, Uk.$)(mk.listing.packId),
                className: "ShaderPackListingLink",
                children: Hk("shaderPackListing:openPackPage")
              })
            })]
          }), (0, vk.jsx)(hk.V, {
            disabled: Qk,
            onClick: ck,
            children: Hk("shaderPack:removePack")
          })]
        }), !Gk && !xk && (0, vk.jsx)(Gm, {
          stored: mk,
          t: Hk,
          ...Jk
        })]
      })
    }
    var Hm = Gk(39051);
    const Jm = {
      none: "settings.shader_pack_preset.none",
      low: "settings.shader_pack_preset.low",
      high: "settings.shader_pack_preset.high",
      ultra: "settings.shader_pack_preset.ultra",
      custom: "settings.shader_pack_preset.custom"
    };

    function dm(kk) {
      const [mk, Gk] = (0, Qk.useState)(kk);
      return (0, Qk.useEffect)((() => {
        function mk() {
          Gk(kk())
        }
        return mk(), (0, Xk.subscribeShaderPackPresetV2)(mk)
      }), [kk]), mk
    }

    function Zm(kk) {
      return null !== kk && void 0 === kk.preset ? kk : null
    }

    function jm(kk) {
      var mk;
      let {
        setApplySettingsCallback: Gk
      } = kk;
      const {
        t: pk
      } = (0, ck.F)(), qk = Vk(Nk()), [Ck, Rk] = (0, Qk.useState)(null), Pk = dm(Xk.shaderPackPresetV2ShowsLow) && null === Ck, Ik = dm(Xk.shaderPackPresetV2OffersLow), Sk = (0, Qk.useRef)(!1);
      (0, Qk.useEffect)((() => {
        Pk && (Sk.current = !0)
      }), [Pk]);
      const [ak, wk] = (0, Qk.useState)(null), [Ek, Yk] = (0, Qk.useState)(null), [Ok, Kk] = (0, Qk.useState)(null), [bk] = (0, Qk.useState)(Jk.m), [tk, Bk] = (0, Qk.useState)(!1), [Wk, Ak] = (0, Qk.useState)(!0), [yk, Fk] = (0, Qk.useState)(!1), fk = (0, cm.d)(), [rk, sk] = (0, Qk.useState)(null), {
        loading: km,
        error: mm,
        setError: jm,
        onFiles: Mm
      } = (0, Dk.c)((async kk => {
        const mk = await (0, Hk.loadPageShaderPackCompiler)();
        if (!mk) return void jm(pk("shaderPack:compilerUnavailable"));
        Yk(mk);
        const Gk = (0, Zk.toStoredShaderPack)(kk, await (0, jk.i)(mk, kk.files));
        await (0, Zk.saveShaderPack)(Gk, mk) ? (wk(null), Rk(Gk), nm(Ck, Gk, mk)) : jm(pk("shaderPack:saveFailed"))
      }));

      function nm(kk, mk, Qk) {
        (0, Xk.noteShaderPackPresetV2Changed)(),
        function(kk, mk, Gk, Qk) {
          return Gk || arguments.length > 4 && void 0 !== arguments[4] && arguments[4] || Tk(kk, Qk) || Tk(mk, Qk)
        }(kk, mk, (0, dk.b)(), Qk, Sk.current) && ((0, dk.d)(), Gk(lk.i))
      }
      async function em(kk, mk) {
        Ak(!0), sk(kk), jm(null);
        try {
          await mk()
        } catch (Gk) {
          console.error("Failed to change the shader pack", Gk), jm(pk("shaderPack:unexpectedError"))
        } finally {
          Ak(!1), sk(null)
        }
      }(0, Qk.useEffect)((() => {
        let kk = !1;
        return async function() {
          const mk = (0, xk.hasUsableWebGpuAdapter)(),
            [Gk, Qk] = await Promise.all([(0, Mk.g)(), (0, Zk.loadOwnShaderPack)()]);
          if (kk) return;
          Rk(Gk), wk(Qk), Fk(!0), Ak(!1);
          const hk = null !== Gk ? (0, Hk.loadPageShaderPackCompiler)() : null,
            ck = await mk;
          if (kk) return;
          Kk(ck), ck || (0, Hm.e)().then((mk => {
            kk || Bk(mk)
          }));
          const Jk = await hk;
          if (kk) return;
          if (Yk(Jk), null === Gk || null === Jk) return;
          const dk = await (0, nk.withCurrentPreset)(Gk, Jk),
            ek = ck && !(0, cm.d)() && (0, Zk.shaderPackNeedsCheck)(dk, Jk) ? await (0, jk.g)(dk, Jk) : dk;
          kk || ek === Gk || Rk((kk => kk === Gk ? ek : kk))
        }().catch((mk => {
          console.error("Failed to load the stored shader pack", mk), kk || jm(pk("shaderPack:unexpectedError"))
        })).finally((() => {
          kk || (Ak(!1), Fk(!1))
        })), () => {
          kk = !0
        }
      }), []);
      const Xm = null !== rk && void 0 !== rk ? rk : Wk ? null : Lk(Ck, Pk),
        Um = Zm(Ck),
        gm = null !== Um && void 0 !== Um ? Um : ak,
        lm = {
          checking: yk,
          webGpuUsable: Ok,
          changePending: (0, dk.b)(),
          compiler: Ek,
          t: pk
        };
      return (0, vk.jsxs)("div", {
        className: "ShaderPackCategory SettingsMenuRightInner",
        children: [(0, vk.jsx)("div", {
          className: "ShaderPackIntro",
          children: pk("shaderPack:intro")
        }), (0, vk.jsx)(uk, {
          value: Xm,
          onChange: function(kk) {
            const mk = Lk(Ck, Pk);
            kk !== mk && ("custom" === kk && null === ak || (0, hm.reportAnalyticsClick)({
              id: Jm[kk],
              value: mk
            }), "custom" !== kk ? function(kk) {
              if ("low" === kk && Ik) return em("low", (async () => {
                if (!await (0, Zk.switchShaderPack)(null, Ek)) return void jm(pk("shaderPack:saveFailed"));
                (0, Xk.noteShaderPackPresetV2BackToArm)();
                const kk = Zm(Ck);
                null !== kk && wk(kk), Rk(null), (0, dk.d)(), Gk(lk.i)
              }));
              em(kk, (async () => {
                let mk = Ek,
                  Gk = null;
                if ("none" !== kk) {
                  if (mk = await (0, Hk.loadPageShaderPackCompiler)(), !mk) return void jm(pk("shaderPack:compilerUnavailable"));
                  Yk(mk);
                  const Qk = await (0, nk.loadShaderPackPreset)(kk);
                  Gk = (0, nk.toStoredPreset)(Qk, await (0, jk.i)(mk, Qk.files, kk), kk)
                }
                if (!await (0, Zk.switchShaderPack)(Gk, mk)) return void jm(pk("shaderPack:saveFailed"));
                "low" === kk && (0, ek.noteLowPresetChosen)();
                const Qk = Zm(Ck);
                null !== Qk && wk(Qk), Rk(Gk), nm(fk ? null : Ck, Gk, mk)
              }))
            }(kk) : null !== ak ? em("custom", (async () => {
              const kk = null !== Ek && void 0 !== Ek ? Ek : await (0, Hk.loadPageShaderPackCompiler)();
              Yk(kk);
              const mk = await (0, Zk.restoreOwnShaderPack)(kk);
              if (null !== mk) {
                if (wk(null), Rk(mk), nm(Ck, mk, kk), Ok && null !== kk && (0, Zk.shaderPackNeedsCheck)(mk, kk)) {
                  Fk(!0);
                  try {
                    const Gk = await (0, jk.g)(mk, kk);
                    Rk((kk => kk === mk ? Gk : kk))
                  } finally {
                    Fk(!1)
                  }
                }
              } else jm(pk("shaderPack:saveFailed"))
            })) : qk(Uk.W))
          },
          busy: Wk || km,
          presetsDisabled: yk || !0 !== Ok,
          lowOffered: Ik,
          onlyNone: fk,
          ownPackName: null !== (mk = null === gm || void 0 === gm ? void 0 : gm.manifest.name) && void 0 !== mk ? mk : null,
          t: pk
        }), fk ? (0, vk.jsx)("div", {
          className: "SettingsBoxWarning",
          children: pk(null !== Ck ? "shaderPack:pausedOnIosKept" : "shaderPack:pausedOnIos")
        }) : !1 === Ok && !ik(Xm, Ck, Ik) && (0, vk.jsx)("div", {
          className: "SettingsBoxWarning",
          children: pk(bk ? "shaderPack:needsWebGpuDisabledUntilRestart" : tk ? "shaderPack:needsFullWebGpu" : "shaderPack:needsWebGpu")
        }), null !== mm && (0, vk.jsxs)("div", {
          className: "ShaderPackCategoryError",
          children: [pk("general:error"), ": ", mm]
        }), (0, nk.isShaderPackPreset)(Xm) && !fk && (0, vk.jsx)("div", {
          className: "SettingBox ShaderPackSummary",
          children: (null === Ck || void 0 === Ck ? void 0 : Ck.preset) === Xm && null === rk ? (0, vk.jsx)(Gm, {
            stored: Ck,
            ...lm
          }) : Pk && null === rk ? (0, vk.jsx)(Qm, {
            webGpuUsable: Ok,
            changePending: (0, dk.b)(),
            t: pk
          }) : (0, vk.jsx)("div", {
            className: "ShaderPackStatus",
            children: pk("shaderPack:statusChecking")
          })
        }), (0, vk.jsx)(zk, {
          to: Uk.W,
          className: "ShaderPackBrowseLink",
          children: (0, vk.jsx)(hk.k, {
            className: "ShaderPackBrowseButton",
            children: pk("shaderPackListing:browse")
          })
        }), gm && (0, vk.jsx)(xm, {
          pack: gm,
          keptAside: null === Um,
          removeDisabled: Wk || km,
          qE: function() {
            return em(null, (async () => {
              if (null === Zm(Ck)) return await (0, Zk.forgetOwnShaderPack)(), void wk(null);
              await (0, Zk.removeShaderPack)(), Rk(null), nm(fk ? null : Ck, null, Ek)
            }))
          },
          paused: fk,
          ...lm
        }), (0, vk.jsx)(Dk.b, {
          busy: Wk || km || yk,
          disabled: Wk || km || yk || !0 !== Ok || fk,
          onFiles: Mm,
          footer: xk.featureFlags.isOwnTopLevelSite && (0, vk.jsx)(gk.c, {
            className: "ShaderPackCategoryHelp"
          })
        })]
      })
    }
  },
  10334: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Hk,
      c: () => Jk
    });
    var Qk = Gk(1807),
      hk = Gk(8048),
      ck = Gk(1322);
    const xk = {
      strict: "shaderPack:variantStrict",
      nonStrict: "shaderPack:variantNonStrict",
      terrain: "shaderPack:variantTerrain",
      liquid: "shaderPack:variantLiquid",
      model: "shaderPack:variantModel",
      sky: "shaderPack:variantSky"
    };

    function Hk(kk) {
      let {
        diagnostics: mk,
        more: Gk = 0,
        t: Qk
      } = kk;
      return (0, ck.jsxs)("ul", {
        className: "ShaderPackDiagnostics",
        children: [mk.map(((kk, mk) => {
          const Gk = (0, hk.e)(kk),
            Hk = function(kk, mk) {
              const Gk = (0, hk.c)(null !== kk && void 0 !== kk ? kk : []);
              if (0 === Gk.length) return null;
              return Gk.map((kk => kk.map((kk => mk(xk[kk]))).join(", "))).join("; ")
            }(kk.variants, Qk);
          return (0, ck.jsxs)("li", {
            children: [Gk && (0, ck.jsx)("span", {
              className: "ShaderPackDiagnosticLocation",
              children: Gk
            }), kk.message, Hk && (0, ck.jsx)("span", {
              className: "ShaderPackDiagnosticVariants",
              children: Qk("shaderPack:onlyIn", {
                variants: Hk
              })
            })]
          }, mk)
        })), Gk > 0 && (0, ck.jsx)("li", {
          children: Qk("shaderPack:moreErrors", {
            count: String(Gk)
          })
        })]
      })
    }

    function Jk(kk) {
      let {
        className: mk,
        label: Gk,
        diagnostics: hk,
        t: xk
      } = kk;
      return 0 === hk.length ? null : (0, ck.jsxs)(ck.Fragment, {
        children: [(0, ck.jsxs)("div", {
          className: mk,
          children: [(0, ck.jsx)(Qk.c, {
            name: "triangle-exclamation"
          }), " ", xk(Gk)]
        }), (0, ck.jsx)(Hk, {
          diagnostics: hk,
          t: xk
        })]
      })
    }
  },
  10337: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => Xk,
      c: () => Uk
    });
    var Qk = Gk(68),
      hk = Gk(1291),
      ck = Gk.n(hk),
      xk = Gk(7991),
      Hk = Gk(1922),
      Jk = Gk(1807),
      dk = Gk(1424),
      Zk = Gk(10343),
      jk = Gk(6154),
      Mk = Gk(8048),
      nk = Gk(8064),
      ek = Gk(1322);

    function Xk(kk) {
      let {
        busy: mk,
        disabled: Gk,
        onFiles: Qk,
        footer: hk
      } = kk;
      const {
        t: Zk
      } = (0, dk.F)(), {
        getRootProps: jk,
        getInputProps: Mk,
        isDragActive: Xk,
        open: Uk
      } = (0, xk.d)({
        onDrop: Qk,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Gk
      });
      return (0, ek.jsxs)("div", {
        ...jk({
          className: ck()("ShaderPackDropZone", {
            ActiveDrag: Xk,
            Disabled: Gk
          })
        }),
        children: [(0, ek.jsx)("input", {
          ...Mk({
            webkitdirectory: "true"
          })
        }), (0, ek.jsxs)("div", {
          className: "ShaderPackDropZoneBody",
          children: [mk && (0, ek.jsx)(Hk.b, {}), !mk && (0, ek.jsxs)(ek.Fragment, {
            children: [(0, ek.jsx)("div", {
              className: "ShaderPackDropZoneIcon",
              children: (0, ek.jsx)(Jk.c, {
                name: "up-from-bracket"
              })
            }), (0, ek.jsx)("div", {
              className: "ShaderPackDropZoneInstructions",
              children: Zk((0, nk.d)() ? "shaderPack:dropHere" : "shaderPack:chooseZipInstructions")
            }), (0, ek.jsx)(nk.b, {
              disabled: Gk,
              openFolderPicker: Uk,
              onFiles: Qk
            })]
          })]
        }), hk && (0, ek.jsx)("div", {
          className: "ShaderPackDropZoneFooter",
          onDrop: kk => {
            kk.preventDefault()
          },
          children: hk
        })]
      })
    }

    function Uk(kk) {
      const {
        t: mk
      } = (0, dk.F)(), [Gk, hk] = (0, Qk.useState)(!1), [ck, xk] = (0, Qk.useState)(null), Hk = (0, Qk.useRef)(!1);
      return {
        loading: Gk,
        error: ck,
        setError: xk,
        onFiles: async function(Gk) {
          if (!Hk.current) {
            Hk.current = !0, hk(!0), xk(null);
            try {
              await kk(await (0, Zk.e)(Gk))
            } catch (Qk) {
              Qk instanceof jk.d ? xk((0, Mk.i)(mk, Qk.translationKey, Qk.params)) : (console.error("Failed to load the shader pack", Qk), xk(mk("shaderPack:unexpectedError")))
            } finally {
              Hk.current = !1, hk(!1)
            }
          }
        }
      }
    }
  },
  10393: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Mk
    });
    var Qk = Gk(68),
      hk = Gk(7872),
      ck = Gk(1424),
      xk = Gk(7863),
      Hk = Gk(1322);
    const Jk = "\ue000",
      dk = "\ue001",
      Zk = new RegExp(`([${Jk}${dk}])`);

    function jk(kk) {
      let {
        href: mk,
        text: Gk
      } = kk;
      return (0, Hk.jsx)("a", {
        className: "ShaderPackHelpLink",
        href: mk,
        target: "_blank",
        rel: "noopener noreferrer",
        children: Gk
      })
    }

    function Mk(kk) {
      let {
        className: mk
      } = kk;
      const {
        t: Gk
      } = (0, ck.F)(), Mk = Gk("shaderPackListing:bloxdhubHelp", {
        site: Jk,
        docs: dk
      }).split(Zk);
      return (0, Hk.jsx)("p", {
        className: mk,
        children: Mk.map(((kk, mk) => kk === Jk ? (0, Hk.jsx)(jk, {
          href: hk.h,
          text: hk.e
        }, mk) : kk === dk ? (0, Hk.jsx)(jk, {
          href: xk.d,
          text: Gk("shaderPackListing:docsLinkText")
        }, mk) : (0, Hk.jsx)(Qk.Fragment, {
          children: kk
        }, mk)))
      })
    }
  },
  7863: (kk, mk, Gk) => {
    Gk.d(mk, {
      $: () => dk,
      B: () => Xk,
      D: () => lk,
      E: () => vk,
      G: () => jk,
      K: () => uk,
      O: () => Uk,
      S: () => bk,
      V: () => Ok,
      W: () => xk,
      _: () => Kk,
      d: () => Jk,
      db: () => Hk,
      eb: () => Ek,
      f: () => pk,
      h: () => Ik,
      hb: () => Yk,
      i: () => gk,
      ib: () => qk,
      jb: () => Sk,
      l: () => nk,
      p: () => Mk,
      t: () => Dk,
      u: () => ek,
      w: () => ak,
      x: () => tk
    });
    var Qk = Gk(7872),
      hk = Gk(730),
      ck = Gk(6992);
    const xk = "/shader-packs",
      Hk = `${xk}/publish`,
      Jk = "/docs/shaders";

    function dk(kk) {
      return `${xk}/${encodeURIComponent(kk)}`
    }
    let Zk = null;

    function jk(kk) {
      Zk = {
        path: kk,
        onPauseMenu: arguments.length > 1 && void 0 !== arguments[1] && arguments[1]
      }
    }

    function Mk() {
      return Zk
    }

    function nk() {
      Zk = null
    }

    function ek(kk) {
      return kk.playerHasRank("developer") || kk.playerHasRank("admin")
    }
    const Xk = ["terrain", "water", "models", "sky", "sunShadows", "strict"],
      Uk = {
        terrain: "shaderPackListing:filterTerrain",
        water: "shaderPackListing:filterWater",
        models: "shaderPackListing:filterModels",
        sky: "shaderPackListing:filterSky",
        sunShadows: "shaderPackListing:filterShadows",
        strict: "shaderPackListing:filterAllGames"
      };

    function gk(kk, mk) {
      return kk.withFeatures.includes(mk) ? "with" : kk.withoutFeatures.includes(mk) ? "without" : null
    }

    function lk(kk) {
      return null === kk ? "with" : "with" === kk ? "without" : null
    }

    function pk(kk) {
      return "with" === kk ? "only" : null === kk ? "include" : void 0
    }

    function qk(kk, mk) {
      const Gk = gk(kk, mk),
        Qk = kk => kk.filter((kk => kk !== mk));
      return {
        withFeatures: null === Gk ? [...kk.withFeatures, mk] : Qk(kk.withFeatures),
        withoutFeatures: "with" === Gk ? [...kk.withoutFeatures, mk] : Qk(kk.withoutFeatures)
      }
    }
    const Ck = "section",
      Rk = "sort",
      Pk = "filters",
      Lk = "q",
      ik = "banned",
      Ik = "popular",
      Tk = "strict";

    function vk(kk) {
      var mk, Gk, hk;
      const xk = kk.get(Ck),
        Hk = (null !== (mk = kk.get(Pk)) && void 0 !== mk ? mk : Tk).split(","),
        Jk = kk.get(ik);
      return {
        section: "favourites" === xk || "mine" === xk ? xk : "explore",
        sort: null !== (Gk = Qk.H.find((mk => mk === kk.get(Rk)))) && void 0 !== Gk ? Gk : Ik,
        withFeatures: Xk.filter((kk => Hk.includes(kk) && !Hk.includes(`-${kk}`))),
        withoutFeatures: Xk.filter((kk => Hk.includes(`-${kk}`))),
        searchQuery: (null === (hk = kk.get(Lk)) || void 0 === hk ? void 0 : hk.slice(0, Qk.T)) || null,
        pageNumber: (0, ck.c)(kk.get(ck.b)),
        banned: "only" === Jk ? "with" : "include" === Jk ? null : "without"
      }
    }

    function Sk(kk, mk) {
      var Gk;
      const Qk = wk(mk);
      (0, ck.f)(kk, Ck, "explore" === mk.section ? null : mk.section), (0, ck.f)(kk, Rk, mk.sort === Ik ? null : mk.sort), (0, ck.f)(kk, Pk, Qk === Tk ? null : Qk), (0, ck.f)(kk, Lk, mk.searchQuery), (0, ck.f)(kk, ik, null !== (Gk = pk(mk.banned)) && void 0 !== Gk ? Gk : null), (0, ck.j)(kk, mk.pageNumber)
    }

    function uk(kk) {
      const mk = new URLSearchParams;
      return Sk(mk, {
        section: "explore",
        sort: Ik,
        withFeatures: "strict" === kk ? [kk] : [kk, "strict"],
        withoutFeatures: [],
        searchQuery: null,
        pageNumber: 1,
        banned: "without"
      }), `${xk}?${mk.toString()}`
    }

    function Dk(kk) {
      return wk(kk) === Tk
    }

    function ak(kk) {
      return null !== kk.searchQuery || "with" === kk.banned || wk(kk) !== Tk
    }

    function wk(kk) {
      return Xk.flatMap((mk => {
        const Gk = gk(kk, mk);
        return "with" === Gk ? [mk] : "without" === Gk ? [`-${mk}`] : []
      })).join(",")
    }
    const Ek = {
        popular: "shaderPackListing:sortPopular",
        updated: "shaderPackListing:sortUpdated",
        newest: "shaderPackListing:sortNewest"
      },
      Yk = {
        forest: "shaderPackListing:viewForest",
        desert: "shaderPackListing:viewDesert",
        water: "shaderPackListing:viewWater",
        night: "shaderPackListing:viewNight",
        cave: "shaderPackListing:viewCave"
      };

    function Ok(kk) {
      return Math.round(100 * Math.max(0, 1 - 1 / kk))
    }

    function Kk(kk, mk, Gk, hk) {
      const ck = [];
      kk.isBanned && ck.push({
        tone: "warning",
        text: hk("shaderPackListing:ownerBanned"),
        detail: null
      });
      const {
        pending: xk
      } = kk;
      if (null === kk.brokenError || xk && !xk.error || ck.push({
          tone: "warning",
          text: hk("shaderPackListing:ownerBroken"),
          detail: kk.brokenError
        }), null !== xk && void 0 !== xk && xk.error) ck.push({
        tone: "warning",
        text: hk(mk ? "shaderPackListing:ownerUpdateFailed" : "shaderPackListing:ownerFirstFailed"),
        detail: (0, Qk.o)(xk.error) ? null : xk.error
      });
      else if (xk) {
        const kk = null === xk.renderNotBefore ? 0 : xk.renderNotBefore - Gk,
          Qk = String(Math.ceil(kk / 6e4)),
          Hk = hk(mk ? kk > 0 ? "shaderPackListing:ownerUpdateWaiting" : "shaderPackListing:ownerUpdateSoon" : kk > 0 ? "shaderPackListing:ownerFirstWaiting" : "shaderPackListing:ownerFirstSoon", {
            minutes: Qk
          });
        ck.push({
          tone: "info",
          text: Hk,
          detail: null
        })
      }
      return kk.listed || ck.push({
        tone: "info",
        text: hk("shaderPackListing:ownerUnlisted"),
        detail: null
      }), ck
    }

    function bk(kk) {
      return Math.max(1, Math.round(kk / 1024))
    }

    function tk(kk, mk, Gk) {
      return kk instanceof hk.b && kk.errorMessageForUser ? kk.errorMessageForUser : mk(Gk)
    }
  },
  10371: (kk, mk, Gk) => {
    Gk.d(mk, {
      b: () => xk,
      shaderPackTextures: () => Hk
    });
    var Qk = Gk(8058);
    let hk = null,
      ck = null;

    function xk() {
      return ck ??= Promise.all([Gk.e(100), Gk.e(175)]).then((() => Gk(43909))).then((kk => {
        let {
          FORMER_BLOCK_IMAGE_NAMES: mk,
          textureNameToIndex: Gk,
          textureAnimationData: ck
        } = kk;
        return hk ??= (0, Qk.i)(Gk, ck, mk), hk
      })), ck
    }

    function Hk() {
      if (null === hk) throw new Error("Shader pack textures read before loadShaderPackTextures");
      return hk
    }
  },
  10378: (kk, mk, Gk) => {
    Gk.d(mk, {
      c: () => Zk,
      g: () => nk,
      i: () => jk
    });
    var Qk = Gk(5878),
      hk = Gk(10381),
      ck = Gk(10383),
      xk = Gk(10371),
      Hk = Gk(787);
    const Jk = 100,
      dk = ["Not implemented as constant expression", "invalid `switch` case selector value"];

    function Zk(kk) {
      var mk;
      const Gk = null !== (mk = kk.warnings) && void 0 !== mk ? mk : [],
        Qk = kk.errors.length > 0 && 0 === kk.moreErrors && kk.errors.every((kk => null !== kk.file && dk.some((mk => kk.message.includes(mk))) && Gk.some((mk => mk.file === kk.file && mk.line === kk.line))));
      return Qk ? {
        forWarnings: Qk,
        errors: Gk,
        warnings: []
      } : {
        forWarnings: Qk,
        errors: kk.errors,
        warnings: Gk
      }
    }

    function jk(kk, mk, Gk) {
      let Qk = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : (0, Hk.v)();
      return Mk(kk, kk.JN(mk, (0, xk.shaderPackTextures)()), Gk, Qk)
    }
    async function Mk(kk, mk, Gk, hk) {
      if (mk.errors.length > 0) return ek(kk, mk.errors, mk);
      const ck = await
      function(kk) {
        return (0, Hk.c)(kk, "validate the shader pack")
      }(hk);
      if (!ck) return null;
      if (void 0 !== Gk && (0, Qk.o)(Gk)) return ek(kk, [], mk);
      const xk = await async function(kk) {
        try {
          return await kk.requestDevice()
        } catch (mk) {
          return console.error("Couldn't get a WebGPU device to validate the shader pack.", mk), null
        }
      }(ck);
      if (!xk) return null;
      let Jk = !1;
      xk.lost.then((() => {
        Jk = !0
      }));
      try {
        const Gk = await Promise.all(mk.validationModules.map((mk => async function(kk, mk, Gk) {
          mk.pushErrorScope("validation");
          const Qk = mk.createShaderModule({
              code: Gk.code
            }),
            hk = mk.popErrorScope(),
            {
              messages: ck
            } = await Qk.getCompilationInfo(),
            xk = ck.filter((kk => "error" === kk.type)).map((mk => kk.mapValidationMessage(Gk, mk))),
            Hk = await hk;
          Hk && 0 === xk.length && xk.push({
            file: null,
            line: 0,
            message: Hk.message,
            variants: [Gk.key]
          });
          return xk
        }(kk, xk, mk))));
        return Jk ? null : ek(kk, kk.lN(Gk.flat()), mk)
      } catch (dk) {
        return console.error("Couldn't validate the shader pack on WebGPU.", dk), null
      } finally {
        xk.destroy()
      }
    }
    async function nk(kk, mk) {
      var Gk, Qk;
      let Jk = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : () => mk.JN((0, ck.storedShaderPackFiles)(kk), (0, xk.shaderPackTextures)());
      if (!(0, ck.shaderPackNeedsCheck)(kk, mk) || (0, ck.isOtherApiVersion)(kk) || null !== (Gk = kk.validation) && void 0 !== Gk && Gk.failedInGame) return kk;
      const dk = await Mk(mk, Jk(), (0, hk.shippedPresetOf)(kk), (0, Hk.v)());
      if (!dk) return kk;
      const Zk = !1 === (null === (Qk = kk.validation) || void 0 === Qk ? void 0 : Qk.ok) && !kk.validation.fromRecheck,
        jk = {
          ...kk,
          validation: Zk ? dk : {
            ...dk,
            fromRecheck: !0
          }
        };
      return await (0, ck.replaceShaderPack)(kk, jk, mk) || console.warn("Didn't save the shader pack's validation result: the stored pack changed or couldn't be written"), jk
    }

    function ek(kk, mk, Gk) {
      return {
        headerVersion: (0, ck.pageShaderPackValidationVersion)(kk),
        ok: 0 === mk.length,
        errors: mk.slice(0, Jk),
        moreErrors: Math.max(0, mk.length - Jk),
        offInStrict: Gk.offInStrict,
        warnings: Gk.warnings
      }
    }
  },
  7872: (kk, mk, Gk) => {
    Gk.d(mk, {
      A: () => hk,
      E: () => Rk,
      H: () => ck,
      K: () => Hk,
      O: () => xk,
      Q: () => Qk,
      S: () => Mk,
      T: () => Zk,
      X: () => Ck,
      Y: () => jk,
      _: () => dk,
      e: () => Xk,
      f: () => gk,
      h: () => Uk,
      l: () => nk,
      o: () => qk,
      r: () => ek,
      s: () => Pk,
      w: () => Jk
    });
    const Qk = ["forest", "desert", "water", "night", "cave"];
    const hk = {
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
      ck = ["popular", "updated", "newest"],
      xk = 3,
      Hk = 32,
      Jk = 300;

    function dk(kk, mk) {
      return kk.slice(0, mk).replace(/[\uD800-\uDBFF]$/, "")
    }
    const Zk = 64,
      jk = 512,
      Mk = 18e5;

    function nk(kk) {
      const mk = kk,
        Gk = null === mk || void 0 === mk ? void 0 : mk.files;
      return "number" === typeof(null === mk || void 0 === mk ? void 0 : mk.apiVersion) && "string" === typeof mk.name && (null === mk.author || "string" === typeof mk.author) && (void 0 === mk.keepCircleShadows || "boolean" === typeof mk.keepCircleShadows) && "object" === typeof Gk && null !== Gk && Object.values(Gk).every((kk => "string" === typeof kk))
    }

    function ek(kk, mk) {
      return {
        apiVersion: mk.apiVersion,
        name: kk.name,
        author: kk.ownerName,
        description: kk.description || null,
        keepCircleShadows: !0 === mk.keepCircleShadows
      }
    }
    const Xk = "Bloxdhub",
      Uk = "https://bloxdhub.com/shaders";

    function gk(kk) {
      return `https://bloxdhub.com/workshop/${encodeURIComponent(kk)}`
    }
    const lk = "Screenshot generation failed.",
      pk = "Its screenshots couldn't be generated:";

    function qk(kk) {
      var mk;
      return kk === lk || null !== (mk = null === kk || void 0 === kk ? void 0 : kk.startsWith(pk)) && void 0 !== mk && mk
    }

    function Ck(kk, mk) {
      return `shaderPacks/${kk}/${mk}.json`
    }

    function Rk(kk, mk, Gk, Qk) {
      return null === mk.renderId ? Pk(kk, mk.baselineVersion, Gk, Qk) : `${kk}/${function(kk,mk,Gk,Qk){return`shaderPacks/${kk}/${mk}/${Gk}-${Qk}.webp`}(mk.packId,mk.renderId,Gk,Qk)}`
    }

    function Pk(kk, mk, Gk, Qk) {
      return `${kk}/${function(kk,mk,Gk){return`shaderPacks/baseline/${kk}/${mk}-${Gk}.webp`}(mk,Gk,Qk)}`
    }
  }
};
Object.freeze(modules);
for (const kk in modules) Object.freeze(modules[kk]);