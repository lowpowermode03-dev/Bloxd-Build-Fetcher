export const id = 163;
export const ids = [163, 296];
export const modules = {
  39986: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw
    });
    var sw = xw(66);
    const Kw = 2e3,
      ow = 10;

    function vw(ww) {
      let {
        waiting: dw,
        store: xw,
        data: vw,
        arrived: Ow,
        onArrived: Ww,
        onGaveUp: Sw
      } = ww;
      const Cw = (0, sw.useRef)({
        arrived: Ow,
        onArrived: Ww,
        onGaveUp: Sw
      });
      Cw.current = {
        arrived: Ow,
        onArrived: Ww,
        onGaveUp: Sw
      }, (0, sw.useEffect)((() => {
        dw && Cw.current.arrived(vw) && Cw.current.onArrived()
      }), [dw, vw]), (0, sw.useEffect)((() => {
        if (!dw) return;
        let ww, sw = !1,
          vw = 0;
        const Ow = () => {
            ww = setTimeout((() => {
              Ww()
            }), Kw)
          },
          Ww = async () => {
            vw++, await xw.refresh(), sw || Cw.current.arrived(xw.getState().data) || (vw >= ow ? Cw.current.onGaveUp() : Ow())
          };
        return Ow(), () => {
          sw = !0, clearTimeout(ww)
        }
      }), [dw, xw])
    }
  },
  39651: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      EverythingMenu: () => Vt
    });
    var sw = xw(66),
      Kw = xw(77),
      ow = xw(1473),
      vw = xw(1230),
      Ow = xw(4993),
      Ww = xw(106),
      Sw = xw(1567),
      Cw = xw(2826),
      Hw = xw(7565),
      bw = xw(1980),
      mw = xw(14),
      Dw = xw(1417),
      Yw = xw(1428),
      tw = xw(2038),
      Mw = xw(486),
      nw = xw(476),
      Vw = xw(879),
      Iw = xw(39656),
      Nw = xw(2792),
      Pw = xw(5854),
      yw = xw(1963),
      Ew = xw(30),
      fw = xw(7425);
    const Jw = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function pw(ww) {
      return Jw.has(ww) ? Cw.gameBridge.lookup("oN", null) : null
    }

    function Tw(ww) {
      if (!(0, nw.J)(mw.c.get("clientEscMenuOptions")[ww])) return mw.c.get("clientEscMenuOptions")[ww];
      const dw = pw(ww);
      return null !== dw ? dw[Jw.get(ww)] : Ew.k.getItem(ww)
    }

    function Uw(ww, dw, xw) {
      return null !== xw && ww >= dw && xw > ww
    }

    function iw(ww) {
      let dw, xw = null;
      const sw = {
        own(sw) {
          const Kw = function(ww, dw) {
            if ((0, nw.J)(Ew.k.getItem(ww))) return null;
            const xw = "vertical" === Jw.get(ww) ? 1 : 0;
            return (0, Nw.e)((0, Hw.e)()[xw], dw[xw], (0, Iw.c)(dw)[xw])
          }(ww, sw);
          return void 0 !== dw && Kw === dw || (xw = Kw), xw
        },
        toSave(ww, xw, Kw) {
          const ow = sw.own(Kw);
          return dw = Uw(ww, xw, ow) ? ow : ww, dw
        }
      };
      return sw
    }

    function aw(ww, dw, xw) {
      return sw => {
        const Kw = dw.own(xw);
        return Uw(sw, ww, Kw) ? `\u2066${`${Kw}\xa0\u2192\xa0${sw}`}\u2069` : String(sw)
      }
    }

    function Aw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : dw;
      if ("useTouchControls" === ww) return void(0, fw.d)(dw);
      ww in mw.c.get("clientEscMenuOptions") && mw.c.setClientEscMenuOptions({
        [ww]: dw
      });
      const sw = pw(ww);
      null !== sw && Cw.gameBridge.send("setChunkAddDistance", {
        ...sw,
        [Jw.get(ww)]: dw
      }), Ew.k.setItem(ww, xw)
    }
    var jw = xw(946),
      hw = xw(2073);
    const qw = /party\s*voice/i;
    let uw = !1;

    function rw(ww) {
      return Object.keys(ww).some((ww => ww.startsWith("__reactFiber$")))
    }
    const lw = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function kw(ww) {
      var dw;
      return (null !== (dw = ww.textContent) && void 0 !== dw ? dw : "").replace(/\s+/g, " ").trim()
    }

    function Qw(ww) {
      for (const dw of function(ww) {
          const dw = new Set;
          for (const xw of ww.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) dw.add(xw);
          for (const xw of [ww, ...ww.querySelectorAll(lw)])
            for (const ww of xw.children) dw.add(ww);
          return [...dw]
        }(ww))
        if (!rw(dw) || !dw.matches(lw) && qw.test(kw(dw))) return dw;
      return null
    }

    function Rw(ww) {
      return ww.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const zw = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function ew(ww) {
      const dw = document.createTreeWalker(ww, NodeFilter.SHOW_TEXT, {
        acceptNode: ww => {
          var dw, xw;
          return zw.has(null !== (dw = null === (xw = ww.parentElement) || void 0 === xw ? void 0 : xw.tagName.toUpperCase()) && void 0 !== dw ? dw : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let ow = dw.nextNode(); null !== ow; ow = dw.nextNode()) {
        var xw;
        const ww = (null !== (xw = ow.textContent) && void 0 !== xw ? xw : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== ww) {
          var sw, Kw;
          return (null !== (sw = null === (Kw = ww.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Kw ? void 0 : Kw[0]) && void 0 !== sw ? sw : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function Gw(ww, dw) {
      const xw = Rw(dw).slice(0, 40) || "blank";
      return `${(Rw(ww.toLowerCase())||"none").slice(0,Math.max(23,jw.Kb-1-xw.length))}:${xw}`.slice(0, jw.Kb)
    }
    var Fw = xw(7236),
      Zw = xw(39662),
      Xw = xw(39671),
      Bw = xw(2053),
      Lw = xw(1943),
      gw = xw(7883),
      wd = xw(2456),
      dd = xw(2059),
      xd = xw(11044),
      sd = xw(39709),
      Kd = xw(5211),
      od = xw(1446);

    function vd(ww) {
      let {
        setApplySettingsCallback: dw
      } = ww;
      const {
        clientEscMenuOptions: xw
      } = (0, mw.o)(["clientEscMenuOptions"]), [Kw, ow] = (0, sw.useState)(!1), [vw, Ow] = (0, sw.useState)(!1), [Ww, Sw] = (0, sw.useState)(6400), [Cw, Hw] = (0, sw.useState)(3600), [bw, Dw] = (0, sw.useState)(!1), [Yw, tw] = (0, sw.useState)(!1);

      function Mw(ww) {
        const dw = "screenshot" === ww ? Ow : ow;
        dw(!0);
        const xw = bw ? "normals" : Yw ? "depth" : null;
        sd.devTools.downloadScene(ww, {
          width: Ww,
          height: Cw,
          colouring: xw
        }).catch((ww => {
          console.error("Couldn't download the scene", ww)
        })).finally((() => {
          dw(!1)
        }))
      }
      return (0, od.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, od.jsxs)("div", {
          className: "SettingBox",
          children: [(0, od.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, od.jsx)(Bw.f, {
            onClick: Kd.d,
            children: "Open Console"
          })]
        }), (0, od.jsx)(xd.d, {
          label: "Disable Ambient Occlusion",
          checked: xw.disableAmbientOcclusion,
          onClick: ww => {
            mw.c.setClientEscMenuOptions({
              disableAmbientOcclusion: ww
            }), dw(xd.n)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), sd.devTools.supports("ambientLight") && (0, od.jsx)(xd.j, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: xw.ambientLightIntensity,
          onChange: ww => {
            sd.devTools.setAmbientLightIntensity(ww).then((() => {
              mw.c.setClientEscMenuOptions({
                ambientLightIntensity: ww
              })
            })).catch((ww => {
              console.error("Couldn't set the ambient light", ww)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), sd.devTools.supports("weaponRaycasts") && (0, od.jsx)(xd.d, {
          label: "Show Weapon Raycasts",
          checked: xw.showWeaponRaycasts,
          onClick: ww => {
            mw.c.setClientEscMenuOptions({
              showWeaponRaycasts: ww
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, od.jsx)(xd.d, {
          label: "Hide Nametags",
          checked: xw.hideNametags,
          onClick: ww => {
            mw.c.setClientEscMenuOptions({
              hideNametags: ww
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), sd.devTools.supports("sceneDownload") && (0, od.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, od.jsx)(xd.d, {
            label: "Apply normal-based coloring",
            checked: bw,
            onClick: ww => {
              Dw(ww), ww && tw(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, od.jsx)(xd.d, {
            label: "Apply depth-based coloring",
            checked: Yw,
            onClick: ww => {
              tw(ww), ww && Dw(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, od.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, od.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, od.jsx)(wd.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (ww, dw) => {
                const xw = parseInt(ww) || 6400;
                Sw(xw)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: Ww.toString()
            }), (0, od.jsx)("span", {
              children: "X"
            }), (0, od.jsx)(wd.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (ww, dw) => {
                const xw = parseInt(ww) || 3600;
                Hw(xw)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: Cw.toString()
            }), (0, od.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, od.jsxs)(Bw.f, {
                onClick: () => {
                  Mw("screenshot")
                },
                disabled: vw,
                children: [vw && (0, od.jsx)(dd.b, {}), "Download Screenshot"]
              }), (0, od.jsxs)(Bw.f, {
                onClick: () => {
                  Mw("glb")
                },
                disabled: Kw,
                children: [Kw && (0, od.jsx)(dd.b, {}), "Download GLB"]
              })]
            })]
          }), (0, od.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Od = xw(4781),
      Wd = xw(6313),
      Sd = xw(1481),
      Cd = xw(39588),
      Hd = xw(5639),
      bd = xw(5655),
      md = xw(1635),
      Dd = xw(816),
      Yd = xw(2125),
      td = xw(5241);

    function cd() {
      const {
        t: ww
      } = (0, Sw.I)(), {
        userContext: dw
      } = (0, ow.b)(), xw = (0, Yd.useNavigatePreserveSearch)();
      return (0, od.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, od.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, md.d)(dw.getPlayerName(), !Ww.featureFlags.canSeeRealPlayerNames)
        }), (0, od.jsxs)(Bw.Y, {
          className: "AccountSettingsEditName",
          title: ww("playerProfile:changeName"),
          onClick: () => {
            (0, td.l)(), xw((0, Dd.i)({
              name: dw.getPlayerName()
            }), {
              state: td.d
            })
          },
          children: [(0, od.jsx)(Lw.b, {
            name: "pen"
          }), " ", ww("general:edit")]
        })]
      })
    }
    var Md = xw(5222),
      nd = xw(456),
      Vd = xw(3042),
      Id = xw(3166),
      Nd = xw(39575),
      Pd = xw(7172),
      yd = xw(2100),
      Ed = xw(161),
      fd = xw(435),
      Jd = xw(4896),
      pd = xw(2964),
      Td = xw(7380),
      Ud = xw(1603),
      Ad = xw(5457),
      jd = xw(1897),
      hd = xw(5410),
      qd = xw(5939),
      ud = xw(5843);

    function rd(ww) {
      let {
        preview: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), sw = (0, qd.b)().retiredRankRefundTextKey, Kw = (0, ud.d)(dw, sw), ow = dw.premiumCurrency.toLocaleString();
      return (0, od.jsx)(od.Fragment, {
        children: xw(sw, {
          time: Kw,
          amount: ow,
          superFriendLimit: (0, Ud.b)([fd.w.rank]),
          friendLimit: (0, Ud.b)([])
        })
      })
    }

    function ld(ww, dw) {
      jd.NotificationProvider.showAlertPopup({
        title: ww,
        textOpts: dw,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function kd(ww, dw, xw) {
      const sw = dw instanceof nd.d ? dw.errorMessageForUser : null;
      null === sw && console.error(`Retired rank refund: ${ww} failed:`, dw), ld(null !== sw && void 0 !== sw ? sw : xw)
    }

    function Qd(ww) {
      let {
        className: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), [Kw, ow] = (0, sw.useState)(!1);
      return (0, od.jsx)(Bw.h, {
        className: dw,
        loading: Kw,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          ow(!0), async function() {
            let ww;
            try {
              ww = await (0, Ad.g)()
            } catch (dw) {
              return void kd("loading the preview", dw, "store:rankCheckFailed")
            }
            if (!0 === await jd.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, od.jsx)(rd, {
                  preview: ww
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const ww = await (0, Ad.n)();
              (await Sd.userContextManager.getCurrentUserContext()).setRanks(ww.ranks), hd.premiumCurrencyWalletStore.refresh(), ld("store:retiredRankRefunded", {
                title: {
                  amount: ww.premiumCurrency.toLocaleString()
                }
              })
            } catch (dw) {
              kd("refunding", dw, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            ow(!1)
          }))
        },
        children: xw("store:retiredRankRefund")
      })
    }
    var Rd = xw(1829),
      zd = xw(5485),
      ed = xw(7376),
      Gd = xw(7378);
    var Fd = xw(7249),
      Zd = xw(5644),
      Xd = xw(5547),
      Bd = xw(2945),
      Ld = xw(10668);
    var gd = xw(5833);

    function wx(ww) {
      var dw;
      let {
        className: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)(), Kw = function() {
        const {
          userContext: ww
        } = (0, ow.b)(), {
          superRankInfo: dw
        } = ww, xw = (0, Ed.ic)(dw) ? dw.tier : null, sw = null === xw ? null : (0, fd.n)(xw), Kw = null === sw ? null : {
          entitlementId: sw,
          placementId: (0, Jd.l)(fd.g.id).placementId,
          renewalPlacementIdOf: ww => (0, Xd.b)({
            productId: ww
          }) ? Bd.p : null
        }, vw = (0, Ld.i)(Kw, null !== xw || ww.ranksMayChange);
        return {
          ...vw,
          tierId: null === vw.subscription ? null : xw
        }
      }(), vw = null === Kw.tierId ? "" : sw((0, Jd.l)(Kw.tierId).nameKey), Ow = null === (dw = Kw.subscription) || void 0 === dw ? void 0 : dw.info, Ww = void 0 !== Ow && (0, Xd.b)({
        productId: (0, Ld.e)(Ow)
      });
      return (0, od.jsx)(gd.f, {
        management: Kw,
        name: vw,
        weeklyName: Ww ? sw("store:weeklyPlan", {
          rank: vw
        }) : null,
        className: xw
      })
    }
    var dx = xw(5818),
      xx = xw(4065),
      sx = xw(5433),
      Kx = xw(2911),
      ox = xw(5518),
      vx = xw(3426),
      Ox = xw(2314),
      Wx = xw(5567),
      Sx = xw(5824),
      Cx = xw(5807);

    function Hx(ww) {
      const {
        t: dw,
        selectedLanguage: xw
      } = (0, Sw.I)(), {
        userContext: Kw
      } = (0, ow.b)(), {
        superRankInfo: vw
      } = Kw, Ow = (0, Kx.usePurchasesAllowed)(), Ww = ww && ((0, Ed.ic)(vw) || Kw.ranksMayChange) && Ow, {
        accountId: Cw,
        data: Hw
      } = (0, vx.h)(Wx.d, Ww);
      if ((0, sw.useEffect)((() => {
          if (Ww) return Wx.d.watchAccount(), Wx.d.refreshOnPush(Ox.c, "billing")
        }), [Ww]), !Ww || !(0, Ed.ic)(vw) || null === Hw || Cw !== Kw.whamm) return null;
      const bw = (0, fd.n)(vw.tier),
        mw = null === bw ? null : (0, Cx.c)(Hw, bw, Date.now());
      if (null === mw) return null;
      const Dw = mw.renews ? "store:renewsOn" : "store:endsOn",
        Yw = (0, Sw.h)(xw.code, Dw, mw.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        tw = (0, Kx.getBillingStore)(),
        Mw = null !== tw && (0, ox.i)(tw) ? (0, Sx.n)(Hw, tw) : null;
      return {
        text: dw(Dw, {
          date: Yw
        }),
        manageUrl: Mw
      }
    }
    var bx = xw(5930),
      mx = xw(6027),
      Dx = xw(1412),
      Yx = xw.n(Dx);

    function tx(ww) {
      let {
        subscribable: dw,
        days: xw,
        price: Kw,
        buying: ow,
        onBuyDays: vw
      } = ww;
      const {
        t: Ow
      } = (0, Sw.I)(), [Ww, Cw] = (0, sw.useState)(Kx.subscriptionsSold), Hw = (0, bx.i)(dw && Ww), bw = dw && Ww && !Hw;
      return (0, od.jsxs)(od.Fragment, {
        children: [dw && (0, od.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, od.jsx)(mx.b, {
            onOfferedChange: Cw,
            source: "accountSettings"
          })
        }), bw && (0, od.jsx)(bx.e, {
          days: xw,
          price: Kw,
          disabled: ow,
          onClick: vw
        }), !bw && (0, od.jsxs)(Bw.m, {
          className: Yx()("AccountSettingsHyperRankProlong", {
            GemSalientB: Hw
          }),
          loading: ow,
          onClick: vw,
          children: [(0, od.jsx)(Jd.h, {}), Ow("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: xw,
            price: Kw
          })]
        })]
      })
    }
    var cx = xw(1649),
      Mx = xw(39594),
      nx = xw(6243),
      Vx = xw(4934);

    function Ix() {
      const {
        t: ww
      } = (0, Sw.I)(), {
        data: dw,
        failed: xw
      } = (0, vx.h)(nx.d, !0);
      return 0 === (null === dw || void 0 === dw ? void 0 : dw.length) || null === dw && !xw ? null : (0, od.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, od.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ww("paymentHistory:title")
        }), null === dw && xw && (0, od.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: ww("paymentHistory:loadFailed")
        }), null !== dw && (0, od.jsx)("ul", {
          className: "PaymentHistoryList",
          children: dw.map((dw => (0, od.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, od.jsx)(Vx.c, {
              entry: dw
            }), (0, od.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, od.jsx)("div", {
                children: (0, Vx.g)(ww, dw)
              }), (0, od.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(dw.at).toLocaleDateString(), "number" === typeof dw.orderId && ` \xb7 ${ww("paymentHistory:order",{orderId:dw.orderId})}`]
              })]
            })]
          }, (0, nx.b)(dw))))
        })]
      })
    }
    var Nx = xw(2937),
      Px = xw(5795),
      yx = xw(10636),
      Ex = xw(10642),
      fx = xw(10660),
      Jx = xw(10686),
      px = xw(3366),
      Tx = xw(10670),
      Ux = xw(4943),
      ix = xw(10684);

    function ax() {
      return Nx.i ? (0, od.jsx)(Ax, {}) : null
    }

    function Ax() {
      var ww, dw;
      const {
        t: xw
      } = (0, Sw.I)(), {
        data: sw,
        failed: Kw
      } = (0, yx.h)(), ow = (0, Ld.i)(Ex.n, !0), vw = null !== (ww = null === sw || void 0 === sw ? void 0 : sw.active) && void 0 !== ww ? ww : [], Ow = (0, fx.h)(ow), Ww = (0, Ex.m)(ow.subscription, null !== (dw = null === Ow || void 0 === Ow ? void 0 : Ow.movingTo) && void 0 !== dw ? dw : null, vw), Cw = null !== sw && (sw.ownedCores > 0 || vw.length > 0) || null !== ow.subscription && (null !== sw || Kw), Hw = null !== sw && ow.loaded && !Cw, bw = (0, ix.e)(Hw);
      return Cw || null !== bw ? (0, od.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, od.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, od.jsx)(Ux.g, {}), xw("memberCores:planName"), null !== sw && sw.ownedCores > 0 && (0, od.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", xw("memberCores:freeCount", {
              free: String(sw.freeCores),
              owned: String(sw.ownedCores)
            }), ")"]
          })]
        }), null !== bw && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)("div", {
            className: "SettingNote",
            children: xw("memberCores:getNote")
          }), (0, od.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, od.jsxs)(Bw.m, {
              className: "AccountSettingsMemberCoresAction",
              to: px.g,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: Dw.d,
              children: [(0, od.jsx)(Ux.g, {}), xw("memberCores:fromPrice", {
                price: (0, Px.h)(xw, bw.smallestPlan, "long")
              })]
            })
          })]
        }), Cw && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)(Tx.c, {
            management: ow,
            backsMemberships: null === sw || vw.length > 0
          }), null === sw && (0, od.jsx)("div", {
            className: "SettingNote",
            children: xw("memberCores:loadFailed")
          }), vw.length > 0 && (0, od.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, yx.f)(sw, ow) && (0, od.jsx)("div", {
              className: "SettingNote",
              children: xw("memberCores:coresEnded")
            }), vw.map((ww => {
              var dw;
              return (0, od.jsx)(Jx.c, {
                delegation: ww,
                endsAt: null !== (dw = Ww.get(ww.delegationId)) && void 0 !== dw ? dw : null,
                compact: !0
              }, ww.delegationId)
            }))]
          }), (0, od.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, od.jsx)(Bw.h, {
              className: "AccountSettingsMemberCoresAction",
              to: px.g,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: Dw.d,
              children: xw("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var jx = xw(3179),
      hx = xw(39720),
      qx = xw(39723);

    function ux() {
      jd.NotificationProvider.showCustomPopup({
        body: ww => (0, od.jsx)(qx.d, {
          initialCode: null,
          onSpend: () => {
            ww(), (0, xx.t)({
              mode: "self",
              source: "giftCardRedeem"
            })
          }
        }),
        middleScreenPopupClassName: "GiftCardRedeemPopup",
        ignoreBackgroundPress: !0,
        unlockPointerKey: "GiftCardRedeemPopup"
      })
    }

    function rx() {
      const {
        t: ww
      } = (0, Sw.I)();
      return (0, hx.f)() ? (0, od.jsxs)("div", {
        className: "SettingBox",
        children: [(0, od.jsx)("div", {
          className: "AccountSettingsLabel",
          children: ww("giftCardRedeem:settingsLabel")
        }), (0, od.jsx)(jx.b, {
          onClick: ux,
          children: ww("giftCardRedeem:link")
        })]
      }) : null
    }
    var lx = xw(6040),
      kx = xw(1612),
      Qx = xw(7842),
      Rx = xw(1173),
      zx = xw(1584),
      ex = xw(1838),
      Gx = xw(3215),
      Fx = xw(5149);
    const Zx = {
      appStore: {
        name: Sx.s.appStore,
        ...Mw.Kc.appStore
      },
      googlePlay: {
        name: Sx.s.googlePlay,
        ...Mw.Kc.googlePlay
      },
      discord: {
        name: Sx.s.discord,
        ...Mw.Kc.discord
      }
    };

    function Xx(ww) {
      let {
        warnings: dw,
        subscriptions: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return (0, od.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [dw.map((ww => (0, od.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: sw(ww)
        }, ww))), null === xw && (0, od.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: sw("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== xw && xw.length > 0 && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: sw("auth:deleteAccountStoreSubscriptions")
          }), (0, od.jsx)(Fx.e, {
            className: "DeleteAccountSubtitleLinks",
            links: xw.map((ww => {
              let {
                store: dw,
                managementUrl: xw
              } = ww;
              return {
                ...Zx[dw],
                url: xw
              }
            }))
          })]
        })]
      })
    }

    function Bx(ww) {
      let {
        deletion: dw
      } = ww;
      const {
        t: xw,
        selectedLanguage: sw
      } = (0, Sw.I)(), Kw = ww => null === ww ? "" : (0, Sw.h)(sw.code, dw.message, ww, {
        dateStyle: "medium"
      });
      return (0, od.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [xw(dw.message, {
          date: Kw(dw.erasesAt),
          until: Kw(dw.keptUntil),
          reviewDate: Kw(dw.reviewAt)
        }), (0, od.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: xw("auth:accountDeletionFooter")
        })]
      })
    }
    var Lx = xw(7888);

    function gx() {
      const {
        userContext: ww,
        isUserContextUpdating: dw
      } = (0, ow.b)(), {
        t: xw
      } = (0, Sw.I)(), [Kw, vw] = (0, sw.useState)(!1), [Ow, Cw] = (0, sw.useState)(null), [Hw, bw] = (0, sw.useState)(null), Dw = (0, Gx.e)(), Yw = dw || Kw, tw = Kw || dw && (null === Hw || void 0 === Hw ? void 0 : Hw.account) === ww.whamm;
      return (0, od.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, od.jsxs)(jx.b, {
          onClick: async function() {
            if (!Kw) {
              vw(!0);
              try {
                const dw = await async function() {
                  const [dw, sw] = await Promise.all([(0, Sx.e)(), ds(ww)]);
                  if (!Dw.current) return kx.b.ok();
                  const Kw = (0, md.d)(ww.getPlayerName(), !Ww.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await jd.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Kw
                        }
                      },
                      subtitle: (0, od.jsx)(Xx, {
                        warnings: ws(ww.hasLogin(), sw),
                        subscriptions: dw
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: sw ? xw("auth:deleteAccountTypedConfirm", {
                        playerName: Kw
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return kx.b.ok();
                  const ow = await (0, Sd.postJsonWithMetricsCookiesAndJsonResponse)(`${zx.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: mw.c.get("gameState")
                  }, {
                    retries: 3
                  }, ww.getMetricsCookies());
                  if (ow.error) return kx.b.error(ow.error);
                  const {
                    deletion: vw
                  } = ow;
                  return await jd.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, od.jsx)(Bx, {
                      deletion: vw
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, Vw.isDiscordClient)() && (0, ex.u)("User deleted their account"), Lx.c.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), bw({
                    account: ww.whamm
                  }), (0, Qx.i)(ww.whamm, {
                    keepStoredGuest: !0
                  }), kx.b.ok()
                }(), sw = dw.isError() ? dw.asError().message : null;
                Cw(sw)
              } catch (dw) {
                console.error("Failed to delete account:", dw), Cw(xw("auth:genericDeleteAccountError"))
              }
              vw(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: Yw,
          children: [xw("auth:deleteAccount"), tw ? (0, od.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, od.jsx)(dd.b, {})
          }) : (0, od.jsx)(Lw.b, {
            name: "arrow-up-right-from-square"
          })]
        }), Ow && (0, od.jsx)("div", {
          className: "DeleteAccountError",
          children: Ow
        })]
      })
    }

    function ws(ww, dw) {
      const xw = ww ? ["auth:deleteAccountPromptWarning"] : [dw ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, Vw.isDiscordClient)() ? [...xw, "auth:discordActivityKickWarning"] : xw
    }
    async function ds(ww) {
      try {
        const {
          accountCreatedAt: dw
        } = await (0, Rx.m)(yd.d.getPlayerProfile(ww, {
          lowerCaseName: ww.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== dw && Date.now() - dw >= 7 * Ed.h
      } catch (dw) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", dw), !0
      }
    }
    var xs = xw(3417),
      ss = xw(3866),
      Ks = xw(3859);

    function os() {
      const {
        t: ww
      } = (0, Sw.I)(), {
        blockNonFriends: dw
      } = (0, mw.o)(["blockNonFriends"]), {
        userContext: xw
      } = (0, ow.b)(), [Kw, vw] = (0, sw.useState)(!1), [Ow, Ww] = (0, sw.useState)(!1);
      return (0, od.jsx)(xd.d, {
        label: ww("settingsMenu:blockNonFriends"),
        circleInfoText: ww("settingsMenu:blockNonFriendsInfo"),
        note: Ow ? ww("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: dw,
        disabled: Kw,
        onClick: ww => {
          (0, hw.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: ww ? "on" : "off"
          }), vw(!0), Ww(!1), yd.d.setBlockNonFriends(xw, ww).then((() => {
            mw.c.set({
              blockNonFriends: ww
            })
          })).catch((ww => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", ww), Ww(!0)
          })).finally((() => {
            vw(!1)
          }))
        }
      })
    }

    function vs() {
      const {
        t: ww
      } = (0, Sw.I)(), {
        data: dw,
        failed: xw
      } = (0, vx.h)(xs.c, !0), sw = null === dw ? null : (0, xs.f)(dw);
      return (0, od.jsxs)(od.Fragment, {
        children: [(0, od.jsx)(os, {}), (0, od.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, od.jsx)("div", {
            className: "AccountSettingsLabel",
            children: ww("settingsMenu:blockedAndIgnoredPlayers")
          }), null === sw && !xw && (0, od.jsx)(dd.b, {}), null === sw && xw && (0, od.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [ww("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, od.jsx)(Bw.f, {
              className: "SmallTextLight",
              onClick: () => {
                xs.c.refresh()
              },
              children: ww("general:tryAgain")
            })]
          }), 0 === (null === sw || void 0 === sw ? void 0 : sw.length) && (0, od.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: ww("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== sw && sw.length > 0 && (0, od.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: sw.map((dw => {
              let {
                name: xw,
                exclusion: sw
              } = dw;
              const Kw = Ks.g[sw];
              return (0, od.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, od.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: xw
                }), (0, od.jsx)(Bw.h, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, ss.e)(Kw, xw, {
                      chatMessage: null
                    })
                  },
                  children: ww(Ks.h[Kw].text)
                })]
              }, xw)
            }))
          })]
        })]
      })
    }
    const Os = (0, sw.memo)((function(ww) {
      var dw;
      let {
        inGame: xw
      } = ww;
      const {
        t: Kw,
        selectedLanguage: vw
      } = (0, Sw.I)(), {
        hideSocialLocationFrom: Ow,
        directMessagesOff: Cw,
        accountTooNewToDirectMessage: Hw
      } = (0, mw.o)(["hideSocialLocationFrom", "directMessagesOff", "accountTooNewToDirectMessage"]), bw = (0, Pd.h)(), Dw = (0, Kx.usePurchasesAllowed)(), Yw = (0, lx.k)();
      (0, Zd.i)();
      const tw = (0, Od.e)(),
        {
          userContext: Mw,
          isUserContextUpdating: nw
        } = (0, ow.b)();
      (0, Md.m)();
      const Vw = (0, Ed.Ub)((0, Sw.t)(vw.code, "general:timeLeft"), Mw.superRankInfo),
        Iw = null === (dw = Hx(!0)) || void 0 === dw ? void 0 : dw.text,
        Nw = Date.now(),
        Pw = (0, pd.j)(Nw),
        yw = (0, Jd.t)(Nw),
        Ew = (0, pd.g)(Nw),
        fw = (0, Jd.l)(Pw.id),
        {
          purchasing: Jw,
          error: pw,
          purchase: Tw
        } = (0, Hd.c)(bd.b),
        Uw = Ew && (0, od.jsxs)(Bw.m, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, sx.d)({
              productId: yw.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, od.jsx)(Jd.h, {}), Kw(fw.giftKey)]
        }),
        iw = (0, Jd.k)(Mw.getPlayerRanks(), Nw),
        aw = (0, Jd.n)(Mw.superRankInfo, Nw),
        Aw = function() {
          var ww;
          return (0, zd.e)(Rd.yb, (null !== (ww = (0, Gd.h)()) && void 0 !== ww ? ww : ed.k).settingsLine)
        }(),
        jw = (0, Fd.b)(null !== aw && void 0 !== aw ? aw : Nw, "superRankEnds:settingsLine"),
        qw = Pw.id !== fd.w.id || (0, Ed.ic)(Mw.superRankInfo),
        uw = qw && !iw && (0, Ed.ic)(Mw.superRankInfo) ? Mw.superRankInfo : null,
        rw = Vw ? Kw("general:timeLeft", {
          time: Vw
        }) : !(qw && Dw) && Iw,
        [lw, kw] = (0, sw.useState)(!1),
        [Qw, Rw] = (0, sw.useState)(!1),
        zw = (0, sw.useRef)(null);
      (0, Wd.d)(zw, xw);
      const ew = (0, Vd.i)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        Gw = Mw !== Sd.NULL_USER_CONTEXT && !Mw.isLoggedIn() && 0 !== (null === ew || void 0 === ew ? void 0 : ew.length),
        [Fw, Zw] = (0, sw.useState)([]),
        [Xw, gw] = (0, sw.useState)(!1),
        wd = Mw.playerHasRank("youtuber"),
        sd = (0, sw.useCallback)((() => yd.d.getPlayerProfile(Mw, {
          lowerCaseName: Mw.getPlayerName().toLowerCase()
        }).then((ww => {
          Zw(ww.socialLinks)
        })).catch((ww => {
          console.error("Failed to refresh social links", ww)
        }))), [Mw]);
      (0, sw.useEffect)((() => {
        const ww = setInterval(tw, 1e3);
        return () => {
          clearInterval(ww)
        }
      }), [tw]), (0, sw.useEffect)((() => {
        if (!wd || nw) return;
        let ww = !1;
        return gw(!0), Zw([]), yd.d.getPlayerProfile(Mw, {
          lowerCaseName: Mw.getPlayerName().toLowerCase()
        }).then((dw => {
          ww || Zw(dw.socialLinks)
        })).catch((ww => {
          console.error("Failed to load social links", ww)
        })).finally((() => {
          ww || gw(!1)
        })), () => {
          ww = !0
        }
      }), [wd, nw, Mw]);
      const Kd = (0, od.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [Kw("homePage:discordNamePopupTitle"), (0, od.jsxs)(Yd.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, Dd.i)({
            name: Mw.getPlayerName()
          }),
          showPress: !0,
          ...(0, Md.g)(Mw, {
            closeMenus: !xw,
            plainClicksOnly: !0
          }),
          children: [(0, od.jsx)(Lw.b, {
            name: "arrow-up-right-from-square"
          }), " ", Kw(xw ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, od.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [xw && (0, od.jsx)(cx.e, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: Kw("settingsMenu:accountSettingsInGameWarning")
        }), xw && (0, od.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [Kd, (0, od.jsx)(cd, {})]
        }), (0, od.jsxs)("div", {
          ref: zw,
          className: Yx()("AccountSettingsLockable", {
            AccountSettingsLocked: xw
          }),
          "data-pad-ignore": xw || void 0,
          children: [!xw && (0, od.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [Kd, (0, od.jsx)(Nd.b, {})]
          }), (0, od.jsx)(xd.d, {
            label: (() => {
              if ((0, Ud.o)(Ow)) {
                const ww = (0, Sw.t)(vw.code, "general:timeLeft"),
                  dw = (0, Ed.X)(ww, Date.now(), Ow + Ud.m);
                return `${Kw("settingsMenu:hideSocialLocation")} (${Kw("general:timeLeft",{time:dw})})`
              }
              return Kw("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const ww = !(0, Ud.o)(Ow);
              (0, hw.reportAnalyticsClick)({
                id: "social.hide_location",
                value: ww ? "on" : "off"
              }), kw(!0), yd.d.setHideSocialLocation(Mw, ww).then((() => {
                mw.c.set({
                  hideSocialLocationFrom: ww ? Date.now() : null
                })
              })).finally((() => {
                kw(!1)
              }))
            },
            checked: (0, Ud.o)(Ow),
            disabled: lw
          }), nd.A && null === bw && !Hw && (0, od.jsx)(xd.d, {
            label: Kw("directMessage:allowSetting"),
            onClick: ww => {
              (0, hw.reportAnalyticsClick)({
                id: "social.allow_direct_messages",
                value: ww ? "on" : "off"
              }), Rw(!0), yd.d.setDirectMessagesOff(Mw, !ww).then((() => {
                mw.c.set({
                  directMessagesOff: !ww
                })
              })).catch((ww => {
                console.error("Failed to change whether friends can message the player", ww)
              })).finally((() => {
                Rw(!1)
              }))
            },
            checked: !Cw,
            disabled: Qw
          }), wd && (0, od.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, od.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Kw("settingsMenu:socialLinks")
            }), Xw && (0, od.jsx)(dd.b, {}), !Xw && (0, od.jsx)(Mx.b, {
              socialLinks: Fw,
              editable: !0,
              userContext: Mw,
              onLinksUpdated: sd
            })]
          }), !xw && (0, od.jsxs)("div", {
            className: "SettingBox",
            children: [(0, od.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Kw(Gw ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, od.jsx)(Id.c, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, Cd.h)(Mw) && (0, od.jsxs)(od.Fragment, {
              children: [(0, od.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, od.jsx)(Cd.e, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, od.jsx)(gx, {})]
          }), xw && (0, od.jsx)(gx, {}), null !== uw && (0, od.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, od.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, od.jsx)(Jd.f, {
                tierId: uw.tier
              })
            }), (0, od.jsx)(wx, {})]
          }), !iw && Dw && (0, od.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, od.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, od.jsx)(Jd.f, {
                tierId: Pw.id
              })
            }), null !== aw && (0, od.jsx)(Td.e, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: aw,
              timeLeft: Aw ? jw : void 0
            }), (0, od.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, od.jsxs)(Bw.m, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, xx.t)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, od.jsx)(Jd.h, {}), Kw(null !== aw ? "store:upgradeToHyperRank" : fw.getKey)]
              }), null !== aw && (0, od.jsx)(Qd, {
                className: "AccountSettingsHyperRankProlong"
              }), Uw]
            }), (0, od.jsx)(lx.c, {
              ...Yw
            })]
          }), iw && (0, od.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, od.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, od.jsx)(Jd.f, {
                tierId: Pw.id
              }), rw && (0, od.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", rw, ")"]
              })]
            }), qw && (0, od.jsx)(wx, {}), Dw && Ew && (0, od.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, Ed.ic)(Mw.superRankInfo) && (0, od.jsx)(tx, {
                subscribable: Pw.id === fd.g.id,
                days: yw.product.days,
                price: yw.price,
                buying: Jw,
                onBuyDays: () => {
                  Tw(yw.id, "accountSettings")
                }
              }), Uw]
            }), pw && (0, od.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: Kw(pw)
            }), (0, od.jsx)(lx.c, {
              ...Yw
            })]
          }), (0, od.jsx)(dx.e, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, od.jsx)(ax, {}), (0, od.jsx)(rx, {}), (0, od.jsx)(Ix, {}), Ww.featureFlags.useSocialFeatures && (0, od.jsx)(vs, {})]
        })]
      })
    }));
    var Ws = xw(39744),
      Ss = xw(5981),
      Cs = xw(1619),
      Hs = xw(2024),
      bs = xw(2877),
      ms = xw(13689),
      Ds = xw(39751);

    function Ys() {
      const {
        t: ww
      } = (0, Sw.I)();
      return (0, bs.k)("localPlayerAlive") ? (0, od.jsx)(ms.d, {
        icon: "camera-alt",
        title: ww("screenshotMode:title"),
        sub: ww("screenshotMode:entrySub"),
        onClick: Ds.h
      }) : null
    }
    var ts = xw(39763),
      cs = xw(39769);
    const Ms = [.8, .9, 1, 1.1, 1.25];

    function ns(ww, dw) {
      if (null !== ww && "site" !== ww) return dw("disableChat" === ww ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const Vs = (0, sw.memo)((function(ww) {
      let {
        inGame: dw
      } = ww;
      const {
        t: xw,
        selectedLanguage: sw
      } = (0, Sw.I)(), {
        clientEscMenuOptions: Kw,
        showDebugOverlay: ow,
        isTouchScreen: vw
      } = (0, mw.o)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), Cw = (0, Ow.l)("hideCoordinates"), Hw = (0, Pd.h)(), bw = (0, cs.e)(Kw, vw);
      let Dw = "settingsMenu:showCoordinates",
        Yw = "settingsMenu:showChunkCoordinates";

      function tw(ww) {
        const dw = new Intl.DisplayNames([ww], {
          type: "language"
        }).of(ww);
        return dw.charAt(0).toUpperCase() + dw.slice(1)
      }
      return Cw && (Dw = "settingsMenu:showCoordinatesHidden", Yw = "settingsMenu:showChunkCoordinatesHidden"), (0, od.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [dw && Ww.featureFlags.canUseInviteLinks && (0, od.jsxs)("div", {
          className: "SettingBox",
          children: [(0, od.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: xw("settingsMenu:inviteLink")
          }), (0, od.jsx)(Ws.i, {})]
        }), (0, od.jsxs)("div", {
          className: "SettingBox",
          children: [(0, od.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: xw("settingsMenu:language")
          }), (0, od.jsx)(Ss.c, {
            options: Object.entries(Sw.m).map((ww => {
              let [dw, xw] = ww;
              return {
                label: (0, od.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, od.jsx)("img", {
                    src: xw.flagImg,
                    alt: "flag"
                  }), (0, od.jsxs)("span", {
                    children: [tw(dw), " ", (0, od.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", dw, ")"]
                    })]
                  })]
                }),
                value: dw
              }
            })),
            value: sw.code,
            onChange: ww => {
              Cs.f.get().setCurrentLanguage(ww.value)
            }
          })]
        }), (0, od.jsx)(xd.g, {
          label: xw("settingsMenu:uiSize"),
          options: Ms.map((ww => ({
            value: String(ww),
            label: `${Math.round(100*ww)}%`
          }))),
          value: String(Kw.uiSize),
          onChange: ww => {
            mw.c.setClientEscMenuOptions({
              uiSize: Number(ww)
            })
          },
          circleInfoText: xw("settingsMenu:uiSizeInfo")
        }), dw && vw && (0, ts.c)() && (0, od.jsx)(Ys, {}), !(0, Ww.isMobileApp)() && (0, Hs.j)() && Ww.featureFlags.useForceRotateForceFullscreenOverlay && (0, od.jsx)(xd.d, {
          label: xw("settingsMenu:disableFullscreenMode"),
          checked: Kw.disableFullscreen,
          onClick: ww => {
            mw.c.setClientEscMenuOptions({
              disableFullscreen: ww
            })
          }
        }), (0, od.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, od.jsx)(xd.d, {
            label: xw(Dw),
            checked: Kw.showCoordinates,
            onClick: ww => {
              mw.c.setClientEscMenuOptions({
                showCoordinates: ww
              })
            },
            disabled: Cw
          }), (0, od.jsx)(xd.d, {
            label: xw(Yw),
            checked: Kw.showChunkCoordinates,
            onClick: ww => {
              mw.c.setClientEscMenuOptions({
                showChunkCoordinates: ww
              })
            },
            disabled: Cw
          }), (0, od.jsx)(xd.d, {
            label: xw("settingsMenu:showFps"),
            checked: Kw.showFPS,
            onClick: ww => {
              mw.c.setClientEscMenuOptions({
                showFPS: ww
              })
            }
          }), Kw.experimentalNewHud && (0, od.jsx)(xd.g, {
            label: xw("hudInfo:position"),
            options: Mw.Yb.filter((ww => (0, cs.c)(ww, vw))).map((ww => ({
              value: ww,
              label: xw(`hudInfo:${ww}`)
            }))),
            value: bw,
            onChange: ww => {
              !async function(ww) {
                if ("topRight" === ww) {
                  const ww = jd.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await ww.getResult()) return
                }
                mw.c.setClientEscMenuOptions({
                  hudInfoPosition: ww
                })
              }(ww)
            },
            circleInfoText: xw("hudInfo:positionInfo"),
            note: "topRight" === bw ? xw("hudInfo:topRightNote") : void 0
          }), "site" !== Hw && (0, od.jsx)(xd.d, {
            label: xw("settingsMenu:showChat"),
            checked: null === Hw && Kw.showChat,
            onClick: ww => {
              mw.c.setClientEscMenuOptions({
                showChat: ww
              })
            },
            disabled: null !== Hw,
            note: ns(Hw, xw)
          }), (0, od.jsx)(xd.d, {
            label: xw("settingsMenu:showDebugOverlay"),
            checked: ow,
            onClick: ww => {
              mw.c.set({
                showDebugOverlay: ww
              })
            }
          }), (0, od.jsx)(xd.d, {
            label: xw("settingsMenu:showNewItemIndicator"),
            checked: Kw.showNewItemIndicator,
            onClick: ww => {
              mw.c.setClientEscMenuOptions({
                showNewItemIndicator: ww
              })
            }
          }), (0, od.jsx)(xd.d, {
            label: xw("settingsMenu:showTeamSymbols"),
            checked: Kw.showTeamSymbols,
            onClick: ww => {
              mw.c.setClientEscMenuOptions({
                showTeamSymbols: ww
              })
            },
            circleInfoText: xw("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, od.jsx)(xd.d, {
          label: xw("settingsMenu:legacyNavigationBar"),
          checked: Kw.legacyNavigationBar,
          onClick: ww => {
            mw.c.setClientEscMenuOptions({
              legacyNavigationBar: ww
            })
          },
          circleInfoText: xw("settingsMenu:legacyNavigationBarInfo")
        }), (0, od.jsx)(xd.d, {
          label: xw("newHud:setting"),
          checked: Kw.experimentalNewHud,
          onClick: ww => {
            mw.c.setClientEscMenuOptions({
              experimentalNewHud: ww
            }), (0, hw.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: ww ? "on" : "off"
            })
          },
          circleInfoText: xw("newHud:settingInfo")
        })]
      })
    }));

    function Is(ww) {
      return `${Math.round(100*ww)}%`
    }
    const Ns = (0, sw.memo)((function() {
      const {
        t: ww
      } = (0, Sw.I)(), {
        soundVolume: dw,
        musicVolume: xw,
        clientEscMenuOptions: sw
      } = (0, mw.o)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, od.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, od.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, od.jsx)(xd.j, {
            name: ww("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: xw,
            onChange: ww => {
              mw.c.set({
                musicVolume: Math.round(100 * ww) / 100
              })
            },
            format: Is
          }), (0, od.jsx)(xd.j, {
            name: ww("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: dw,
            onChange: ww => {
              mw.c.set({
                soundVolume: Math.round(100 * ww) / 100
              })
            },
            format: Is
          })]
        }), (0, od.jsx)(xd.d, {
          label: ww("settingsMenu:showSoundDirections"),
          checked: sw.showSoundDirections,
          onClick: ww => {
            mw.c.setClientEscMenuOptions({
              showSoundDirections: ww
            })
          },
          circleInfoText: ww("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var Ps = xw(1149),
      ys = xw(3386),
      Es = xw(3369);
    const fs = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function ps() {
      const {
        t: ww
      } = (0, Sw.I)(), dw = (0, Gx.e)(), {
        mobilePushNotificationsCanAsk: xw
      } = (0, mw.o)(["mobilePushNotificationsCanAsk"]), [Kw, ow] = (0, sw.useState)(null), [vw, Ow] = (0, sw.useState)(!1), [Ww, Cw] = (0, sw.useState)(null), [Hw, bw] = (0, sw.useState)(!1), Dw = (0, sw.useCallback)((() => {
        (0, ys.d)().then((ww => {
          dw.current && (ow(ww), Ow(!1))
        })).catch((ww => {
          console.error("Failed to load push notification targets:", ww), dw.current && Ow(!0)
        }))
      }), [dw]), Yw = (0, sw.useCallback)((() => {
        (0, Es.h)().then((ww => {
          dw.current && Cw((() => ww))
        }))
      }), [dw]);
      (0, sw.useEffect)((() => {
        Dw()
      }), [Dw]), (0, sw.useEffect)((() => {
        Yw()
      }), [Yw, xw]), (0, tw.h)(ys.g, Dw);
      const Mw = null === Kw ? [] : Object.keys(fs).filter((ww => Kw[ww] > 0));
      return (0, od.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, od.jsx)("div", {
          className: "SliderText",
          children: ww("notificationSettings:pushNotifications")
        }), null === Kw && vw && (0, od.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ww("notificationSettings:pushTargetsLoadFailed")
        }), null !== Kw && 0 === Mw.length && (0, od.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: ww("notificationSettings:pushTargetsNone")
        }), Mw.length > 0 && (0, od.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: Mw.map((dw => {
            var xw;
            return (0, od.jsx)("li", {
              children: ww(fs[dw], {
                count: null !== (xw = null === Kw || void 0 === Kw ? void 0 : Kw[dw]) && void 0 !== xw ? xw : 0
              })
            }, dw)
          }))
        }), null !== Ww && (0, od.jsx)(Bw.f, {
          className: "PushNotificationSettingsButton",
          loading: Hw,
          onClick: () => {
            bw(!0), Ww().catch((ww => {
              console.error("Failed to turn on push notifications:", ww)
            })).finally((() => {
              dw.current && (bw(!1), Yw())
            }))
          },
          children: ww("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Ts = xw(5264),
      Us = xw(3351),
      as = xw(2337);
    async function As() {
      return "dailyDropReminderAsked_" + (await Sd.userContextManager.getCurrentUserContext()).whamm
    }

    function hs(ww) {
      return async function(ww) {
        if (ww.remindersOn || (0, mw.e)(mw.c.get("gameState"))) return null;
        const dw = await As();
        if (null !== Ew.k.getItem(dw)) return null;
        const [xw, sw] = await Promise.all([(0, Es.h)().catch((ww => (console.error("Couldn't tell whether this device can take push notifications:", ww), null))), qs()]);
        if (null === xw && !sw) return null;
        if (null !== xw && ((0, Us.e)() || (0, Es.i)())) return null;
        return {
          askedKey: dw,
          requester: xw
        }
      }(ww).catch((ww => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", ww), null)))
    }

    function qs() {
      return (0, ys.d)().then((ww => ww.app + ww.browser + ww.msnPlay > 0), (ww => (console.error("Couldn't tell where push notifications reach this account:", ww), !0)))
    }
    async function us(ww) {
      const dw = (0, Ts.w)({
          remindersOn: !0
        }),
        xw = null === ww ? Promise.resolve() : ww(),
        [sw, Kw] = await Promise.allSettled([dw, xw]);
      "rejected" === sw.status && console.error("Failed to turn on Lucky Skin Block reminders:", sw.reason), "rejected" === Kw.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Kw.reason), "rejected" !== sw.status && "rejected" !== Kw.status || as.f.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const rs = {
        toastAndTray: {
          label: "notificationSettings:friendRequestsAll",
          info: "notificationSettings:friendRequestsAllInfo"
        },
        trayOnly: {
          label: "notificationSettings:friendRequestsQuiet",
          info: "notificationSettings:friendRequestsQuietInfo"
        },
        off: {
          label: "notificationSettings:friendRequestsOff",
          info: "notificationSettings:friendRequestsOffInfo"
        }
      },
      ls = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function ks(ww) {
      let {
        setting: dw,
        value: xw
      } = ww;
      const {
        t: Kw
      } = (0, Sw.I)(), ow = (0, Gx.e)(), [vw, Ow] = (0, sw.useState)(null), [Ww, Cw] = (0, sw.useState)(!1), [Hw, bw] = (0, sw.useState)(null);
      return (0, sw.useEffect)((() => {
        "remindersOn" === dw && (0, Es.h)().then((ww => {
          ow.current && bw((() => ww))
        }), (ww => {
          console.error("Couldn't tell whether this device can take push notifications:", ww)
        }))
      }), [dw, ow]), (0, od.jsx)(xd.d, {
        className: Yx()({
          DailyDropSettingFailed: Ww
        }),
        label: Kw(ls[dw].label),
        checked: null !== vw && void 0 !== vw ? vw : xw,
        note: Ww ? Kw("dailyDrop:settingFailed") : void 0,
        onClick: ww => {
          null === vw && (Ow(ww), Cw(!1), ww && null !== Hw && Hw().catch((ww => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", ww)
          })), (0, Ts.s)("daily_drop.setting", `${ls[dw].reportAs}_${ww?"on":"off"}`), "remindersOn" === dw && As().then((ww => {
            Ew.k.setItem(ww, !0)
          }), (ww => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", ww)
          })), (0, Ts.w)("hidden" === dw ? {
            hidden: ww
          } : {
            remindersOn: ww
          }).catch((ww => {
            console.error(`Failed to save the Lucky Skin Block's ${dw} setting:`, ww), ow.current && Cw(!0)
          })).finally((() => {
            ow.current && Ow(null)
          })))
        }
      })
    }
    const Qs = (0, sw.memo)((function() {
      const {
        t: ww
      } = (0, Sw.I)(), {
        clientEscMenuOptions: dw
      } = (0, mw.o)(["clientEscMenuOptions"]), {
        userContext: xw
      } = (0, ow.b)(), sw = xw.dailyDrop;
      return (0, od.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Ww.featureFlags.useSocialFeatures && (0, od.jsx)(xd.g, {
          label: ww("notificationSettings:friendRequests"),
          options: Ps.d.map((dw => ({
            value: dw,
            label: ww(rs[dw].label)
          }))),
          value: dw.friendRequestNotifications,
          onChange: ww => {
            mw.c.setClientEscMenuOptions({
              friendRequestNotifications: ww
            })
          },
          circleInfoText: (0, od.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: Ps.d.map((dw => (0, od.jsxs)("div", {
              children: [(0, od.jsx)("b", {
                children: ww(rs[dw].label)
              }), ": ", ww(rs[dw].info)]
            }, dw)))
          })
        }), Ww.featureFlags.useSocialFeatures && (0, od.jsx)(xd.d, {
          label: ww("settingsMenu:showFriendOnlineToasts"),
          checked: dw.showFriendOnlineToasts,
          onClick: ww => {
            mw.c.setClientEscMenuOptions({
              showFriendOnlineToasts: ww
            })
          }
        }), null !== sw && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)(ks, {
            setting: "remindersOn",
            value: sw.remindersOn
          }), (0, od.jsx)(ks, {
            setting: "hidden",
            value: sw.hidden
          })]
        }), (0, od.jsx)(ps, {})]
      })
    }));
    var Rs = xw(952),
      zs = xw(1061),
      es = xw(1118),
      Gs = xw(11024),
      Fs = xw(6396),
      Zs = xw(17),
      Xs = xw(1183),
      Bs = xw(1208),
      Ls = xw(1189);

    function gs() {
      const {
        t: ww
      } = (0, Sw.I)(), {
        clientEscMenuOptions: dw
      } = (0, mw.o)(["clientEscMenuOptions"]), xw = (0, Ls.j)(Xs.p), Kw = (0, sw.useRef)({
        landscape: !1,
        portrait: !1
      });
      Kw.current.landscape ||= (0, Bs.d)(), Kw.current.portrait ||= (0, Bs.h)();
      const ow = function(ww, dw, xw) {
        return ww ? dw ? ["portrait", "landscape"] : ["portrait"] : xw ? ["landscape", "portrait"] : ["landscape"]
      }(xw, Kw.current.landscape, Kw.current.portrait);
      return (0, od.jsx)(od.Fragment, {
        children: ow.map((xw => {
          const sw = function(ww) {
              return "portrait" === ww ? "cameraFOVPortrait" : "cameraFOV"
            }(xw),
            Kw = "portrait" === xw || ow.length > 1,
            vw = ww("portrait" === xw ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, od.jsx)(xd.j, {
            name: Kw ? `${ww("settingsMenu:fieldOfView")} (${vw})` : ww("settingsMenu:fieldOfView"),
            min: Xs.k,
            max: Xs.g,
            step: 1,
            initValue: dw[sw],
            onChange: ww => {
              mw.c.setClientEscMenuOptions("cameraFOVPortrait" === sw ? {
                cameraFOVPortrait: ww
              } : {
                cameraFOV: ww
              })
            }
          }, xw)
        }))
      })
    }
    var wK = xw(6842),
      dK = xw(39771);

    function xK() {
      var ww;
      const {
        t: dw
      } = (0, Sw.I)(), {
        clientEscMenuOptions: xw
      } = (0, mw.o)(["clientEscMenuOptions"]), [Kw, ow] = (0, sw.useState)(!1), [vw, Ow] = (0, sw.useState)(!1), Ww = () => {
        ow((0, dK.A)()), Ow((0, wK.e)("pixelScale"))
      };
      (0, sw.useEffect)((() => (Ww(), (0, dK.H)(Ww))), []), (0, tw.h)("appManagerUpdated|clientEscMenuOptions", Ww);
      const Cw = xw.pixelSmoothing && (vw || Kw) ? (0, od.jsx)(sK, {
        on: !vw
      }) : null;
      return (0, od.jsx)(xd.j, {
        name: dw("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (ww = xw.pixelScale) && void 0 !== ww ? ww : 1,
        onChange: ww => {
          const dw = ww !== mw.c.get("clientEscMenuOptions").pixelScale || (0, dK.x)();
          dw && (0, wK.h)("pixelScale"), mw.c.setClientEscMenuOptions({
            pixelScale: ww
          }), dw && (0, dK.d)()
        },
        circleInfoText: dw("settingsMenu:pixelScaleInfo"),
        note: Kw ? dw("settingsMenu:pixelScaleLowered") : void 0,
        format: ww => `${ww}x`,
        labelAction: Cw
      })
    }

    function sK(ww) {
      let {
        on: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)();
      return (0, od.jsx)(Bw.Y, {
        ariaLabel: xw("settingsMenu:pixelScaleAutoLabel"),
        active: dw,
        pressed: dw,
        onClick: () => {
          dw ? (0, wK.h)("pixelScale") : ((0, wK.c)("pixelScale"), mw.c.setClientEscMenuOptions({
            pixelScale: (0, Ww.getDeviceDefaultPixelScale)()
          })), (0, dK.d)()
        },
        children: xw("settingsMenu:pixelScaleAuto")
      })
    }
    var KK = xw(39792),
      oK = xw(39794),
      vK = xw(39799);

    function OK(ww) {
      var dw, Kw, ow;
      let {
        minChunkAddDist: vw,
        getValue: Cw,
        onChange: Hw,
        setApplySettingsCallback: bw
      } = ww;
      const {
        t: Dw
      } = (0, Sw.I)(), {
        clientEscMenuOptions: Yw
      } = (0, mw.o)(["clientEscMenuOptions", "showDistantNametags"]), [, Vw] = (0, sw.useReducer)((ww => ww + 1), 0);
      (0, tw.h)("updatedChunkLoadDist", Vw);
      const Nw = (0, sw.useRef)(Yw.antiAliasing),
        Pw = (0, sw.useRef)(Yw.useWebGpu),
        [yw, fw] = (0, sw.useState)(null),
        [Jw, pw] = (0, sw.useState)(!1),
        [Tw, Uw] = (0, sw.useState)((() => (0, Fs.e)(Ww.featureFlags.settings.canUseShaderPacks))),
        [Aw] = (0, sw.useState)((() => mw.c.isWebGpuDefaultOff())),
        [jw] = (0, sw.useState)(zs.i),
        [hw] = (0, sw.useState)(es.e),
        [qw] = (0, sw.useState)((() => !0 === Ew.k.getItem(Mw.gd)));
      (0, sw.useEffect)((() => {
        let ww = !1;
        return (0, Ww.hasUsableWebGpuAdapter)().then((async dw => {
          const xw = !dw && await (0, vK.g)();
          ww || (fw(dw || xw), pw(xw))
        })), (0, Fs.j)(Ww.featureFlags.settings.canUseShaderPacks) && (0, Gs.e)().then((async dw => {
          const sw = null !== dw && await async function(ww) {
            const [{
              isShaderPackActive: dw
            }, {
              loadPageShaderPackCompiler: sw
            }] = await Promise.all([xw.e(207).then((() => xw(11021))), Promise.all([xw.e(106), xw.e(203), xw.e(206)]).then((() => xw(10986)))]);
            return dw(ww, await sw())
          }(dw);
          ww || Uw(sw)
        })), () => {
          ww = !0
        }
      }), []);
      const uw = (!(Tw && !qw) || !Jw) && yw,
        rw = function(ww, dw, xw, sw, Kw, ow) {
          return ow ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(ww, dw) {
            return ww && !dw
          }(xw, sw) && !0 === dw ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== dw ? "settingsMenu:newWebGpu" : Kw ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: ww && !1 !== dw,
            disabled: !0 !== dw
          }
        }(Yw.useWebGpu, uw, Tw, Aw, jw, hw),
        lw = (0, Ow.l)("lightingOverride"),
        kw = !(0, nw.J)(lw);
      let Qw = "settingsMenu:enableLighting";
      kw && (Qw = lw ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const Rw = ww => {
          var dw, xw;
          const sw = null !== (dw = ww.antiAliasing) && void 0 !== dw ? dw : Yw.antiAliasing,
            Kw = null !== (xw = ww.useWebGpu) && void 0 !== xw ? xw : Yw.useWebGpu,
            ow = sw !== Nw.current || Kw !== Pw.current;
          bw(ow ? xd.n : null)
        },
        zw = (0, Ow.l)("fogChunkDistanceOverride"),
        ew = (0, Ow.l)("fogBlockDistanceOverride"),
        Gw = !(0, nw.J)(zw) || !(0, nw.J)(ew),
        Fw = Gw ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [Zw, Xw] = (0, Iw.c)(vw),
        [Bw, Lw] = (0, oK.c)(vw),
        gw = Dw("settingsMenu:chunkLoadDistanceDeviceLimit"),
        wd = Math.min(null !== (dw = Cw("chunkHorizAddDist")) && void 0 !== dw ? dw : vw[0], Bw),
        [dd] = (0, sw.useState)((() => iw("chunkHorizAddDist"))),
        [Kd] = (0, sw.useState)((() => iw("chunkVertAddDist"))),
        vd = !Gw && function(ww, dw) {
          return !0 === ww.showFog && ww.fogChunkDistance > dw
        }(Yw, wd);
      return (0, od.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, od.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, od.jsx)(xd.j, {
            name: Dw("settingsMenu:horizontalChunkLoadDistance"),
            min: vw[0],
            max: Zw,
            selectableMax: Bw,
            cappedNote: gw,
            cappedNoteOnPush: !0,
            formatLabel: aw(Bw, dd, vw),
            step: 1,
            initValue: wd,
            onChange: ww => {
              !0 === Cw("showFog") && ww < Cw("fogChunkDistance") && Hw("fogChunkDistance", ww), Hw("chunkHorizAddDist", ww, dd.toSave(ww, Bw, vw)), Zs.m.Mb("updatedChunkLoadDist")
            },
            circleInfoText: Dw("settingsMenu:chunkLoadDistanceInfo")
          }), (0, od.jsx)(xd.j, {
            name: Dw("settingsMenu:verticalChunkLoadDistance"),
            min: vw[1],
            max: Xw,
            selectableMax: Lw,
            cappedNote: gw,
            cappedNoteOnPush: !0,
            formatLabel: aw(Lw, Kd, vw),
            step: 1,
            initValue: Math.min(null !== (Kw = Cw("chunkVertAddDist")) && void 0 !== Kw ? Kw : vw[1], Lw),
            onChange: ww => {
              Hw("chunkVertAddDist", ww, Kd.toSave(ww, Lw, vw)), Zs.m.Mb("updatedChunkLoadDist")
            },
            circleInfoText: Dw("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, od.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, od.jsx)(xd.d, {
            label: Dw(Fw),
            checked: Yw.showFog,
            onClick: ww => {
              mw.c.setClientEscMenuOptions({
                showFog: ww
              })
            },
            disabled: Gw,
            className: Yx()({
              SettingBoxWarning: vd
            })
          }), (0, od.jsx)(xd.j, {
            name: Dw("settingsMenu:fogChunkDistance"),
            min: vw[0],
            max: Rs.f.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (ow = Yw.fogChunkDistance) && void 0 !== ow ? ow : vw[0],
            onChange: ww => {
              mw.c.setClientEscMenuOptions({
                fogChunkDistance: ww
              }), Zs.m.Mb("fogChunkDistanceChanged", ww)
            },
            circleInfoText: Dw("settingsMenu:fogChunkDistanceInfo"),
            disabled: Gw || !1 === Cw("showFog"),
            className: Yx()({
              SettingBoxWarning: vd
            })
          }), vd && (0, od.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Dw("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, od.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, od.jsx)(gs, {}), (0, od.jsx)(xK, {})]
        }), (0, od.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, od.jsx)(xd.d, {
            label: Dw("settingsMenu:chunkFadeIn"),
            checked: Yw.chunkFadeIn,
            onClick: ww => {
              mw.c.setClientEscMenuOptions({
                chunkFadeIn: ww
              })
            },
            circleInfoText: Dw("settingsMenu:chunkFadeInInfo")
          }), sd.devTools.supports("chunkBorders") && (0, od.jsx)(xd.d, {
            label: Dw("settingsMenu:showChunkBorders"),
            checked: Yw.showChunkBorders,
            onClick: ww => {
              mw.c.setClientEscMenuOptions({
                showChunkBorders: ww
              })
            },
            circleInfoText: Dw("settingsMenu:showChunkBordersInfo")
          }), (0, od.jsx)(xd.d, {
            label: Dw(Qw),
            checked: Yw.enableLighting,
            onClick: ww => {
              mw.c.setClientEscMenuOptions({
                enableLighting: ww
              })
            },
            disabled: kw
          }), (0, od.jsx)(xd.d, {
            label: Dw("settingsMenu:disableViewBobbing"),
            checked: Yw.disableBobbing,
            onClick: ww => {
              mw.c.setClientEscMenuOptions({
                disableBobbing: ww
              })
            },
            circleInfoText: Dw("settingsMenu:disableViewBobbingInfo")
          }), (0, od.jsx)(xd.d, {
            label: Dw("settingsMenu:antiAliasing"),
            checked: Yw.antiAliasing,
            onClick: ww => {
              Rw({
                antiAliasing: ww
              }), (0, wK.h)("antiAliasing"), mw.c.setClientEscMenuOptions({
                antiAliasing: ww
              })
            },
            circleInfoText: Dw("settingsMenu:antiAliasingInfo")
          }), (0, od.jsx)(xd.d, {
            label: Dw("settingsMenu:pixelSmoothing"),
            checked: Yw.pixelSmoothing,
            onClick: ww => {
              mw.c.setClientEscMenuOptions({
                pixelSmoothing: ww
              })
            },
            circleInfoText: Dw("settingsMenu:pixelSmoothingInfo")
          }), (0, od.jsx)(xd.d, {
            label: Dw("settingsMenu:distantNametags"),
            checked: (0, KK.c)(),
            onClick: ww => {
              mw.c.set({
                showDistantNametags: ww
              })
            },
            circleInfoText: Dw("settingsMenu:distantNametagsInfo")
          }), (0, od.jsx)(xd.d, {
            label: Dw(rw.translationKey),
            checked: rw.checked,
            onClick: ww => {
              Rw({
                useWebGpu: ww
              }), mw.c.setWebGpuSettingByToggle(ww)
            },
            circleInfoText: Dw("settingsMenu:newWebGpuInfo"),
            disabled: rw.disabled
          })]
        })]
      })
    }
    var WK = xw(13660),
      SK = xw(39806),
      CK = xw(13675),
      HK = xw(13695),
      bK = xw(39808);
    const mK = {
        color: 16777215,
        name: "white"
      },
      DK = {
        color: 0,
        name: "black"
      },
      YK = [mK, {
        color: 5046092,
        name: "green"
      }, {
        color: 16776960,
        name: "yellow"
      }, {
        color: 65535,
        name: "cyan"
      }, {
        color: 16731391,
        name: "pink"
      }, {
        color: 16726843,
        name: "red"
      }, DK],
      tK = [DK, mK];

    function cK(ww) {
      return `${ww} px`
    }

    function MK(ww) {
      return `${ww}%`
    }

    function nK(ww) {
      let {
        settings: dw,
        onChange: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)(), Kw = (ww, sw) => {
        xw((0, bK.u)(dw, ww, sw))
      }, ow = function(ww, xw) {
        let sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : cK;
        const {
          min: ow,
          max: vw,
          step: Ow
        } = bK.b[ww];
        return (0, od.jsx)(xd.j, {
          name: xw,
          min: ow,
          max: vw,
          step: Ow,
          initValue: dw[ww],
          format: sw,
          onChange: dw => {
            Kw(ww, dw)
          }
        }, ww)
      }, vw = (ww, xw, ow) => (0, od.jsx)(HK.e, {
        label: ww,
        value: (0, bK.i)(dw[xw]),
        swatches: ow.map((ww => {
          let {
            color: dw,
            name: xw
          } = ww;
          return {
            colour: (0, bK.i)(dw),
            label: sw(`crosshairSettings:color_${xw}`)
          }
        })),
        customLabel: sw("crosshairSettings:customColor"),
        onChange: ww => {
          const dw = (0, bK.n)(ww);
          null !== dw && Kw(xw, dw)
        }
      }), Ow = ["lines", "dot", "circle"].filter((ww => dw[ww])), Ww = (ww, xw, sw) => (0, od.jsx)(xd.d, {
        label: xw,
        checked: dw[ww],
        disabled: 1 === Ow.length && Ow[0] === ww,
        circleInfoText: sw,
        onClick: dw => {
          Kw(ww, dw)
        }
      }, ww), Cw = "shapes" === dw.style;
      return (0, od.jsxs)(od.Fragment, {
        children: [(0, od.jsx)(xd.g, {
          label: sw("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: sw("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: sw("crosshairSettings:styleShapes")
          }],
          value: dw.style,
          onChange: ww => {
            Kw("style", ww)
          }
        }), vw(sw("crosshairSettings:color"), "color", YK), ow("opacity", sw("crosshairSettings:opacity"), MK), !Cw && ow("size", sw("crosshairSettings:size"), MK), Cw && (0, od.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ww("lines", sw("crosshairSettings:lines")), dw.lines && ow("lineLength", sw("crosshairSettings:lineLength")), dw.lines && ow("lineThickness", sw("crosshairSettings:lineThickness")), dw.lines && ow("gap", sw("crosshairSettings:gap")), dw.lines && Ww("tStyle", sw("crosshairSettings:tStyle"))]
        }), Cw && (0, od.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ww("dot", sw("crosshairSettings:dot")), dw.dot && ow("dotSize", sw("crosshairSettings:dotSize"))]
        }), Cw && (0, od.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Ww("circle", sw("crosshairSettings:circle")), dw.circle && ow("circleRadius", sw("crosshairSettings:circleRadius")), dw.circle && ow("circleThickness", sw("crosshairSettings:circleThickness"))]
        }), (0, od.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [ow("outline", sw("crosshairSettings:outline"), (ww => ww > 0 ? cK(ww) : sw("crosshairSettings:off"))), dw.outline > 0 && vw(sw("crosshairSettings:outlineColor"), "outlineColor", tK)]
        }), Ww("growOnClick", sw("crosshairSettings:growOnClick")), Cw && Ww("forGuns", sw("crosshairSettings:forGuns"), sw("crosshairSettings:forGunsInfo"))]
      })
    }
    var VK = xw(1664),
      IK = xw(8003),
      NK = xw(8118),
      PK = xw(8166),
      yK = xw(8176);
    const EK = ["sky", "grass", "stone", "sand", "snow", "night"],
      fK = "4rem";

    function JK(ww) {
      return {
        backgroundImage: `url(${ww})`,
        backgroundSize: `${fK} ${fK}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function pK(ww) {
      return {
        ...(() => {
          switch (ww) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return JK(IK);
            case "stone":
              return JK(NK);
            case "sand":
              return JK(PK);
            case "snow":
              return JK(yK);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function TK(ww) {
      return Object.freeze({
        ...bK.e,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...ww
      })
    }
    const UK = [{
        id: "default",
        settings: bK.e
      }, {
        id: "cross",
        settings: TK({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: TK({
          color: 65535,
          lines: !0,
          lineLength: 6,
          lineThickness: 2,
          gap: 4,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "dot",
        settings: TK({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: TK({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: TK({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: TK({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: TK({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      iK = ["growOnClick", "forGuns"];
    var aK = xw(39810);

    function AK(ww) {
      let {
        label: dw,
        selected: xw,
        onClick: sw,
        className: Kw,
        style: ow,
        children: vw
      } = ww;
      return (0, od.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": xw,
        title: dw,
        "aria-label": dw,
        "data-pad-focusable": !0,
        className: Yx()("CrosshairBackdropSwatch", Kw, {
          Selected: xw
        }),
        style: ow,
        onClick: sw,
        children: vw
      })
    }

    function jK(ww) {
      let {
        backdrop: dw,
        onChange: xw,
        game: sw
      } = ww;
      const {
        t: Kw
      } = (0, Sw.I)();
      return (0, od.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Kw("crosshairSettings:background"),
        children: [sw && (0, od.jsx)(AK, {
          label: Kw("crosshairSettings:bg_game"),
          selected: sw.selected,
          onClick: sw.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, od.jsx)(Lw.b, {
            name: "cube"
          })
        }), EK.map((ww => (0, od.jsx)(AK, {
          label: Kw(`crosshairSettings:bg_${ww}`),
          selected: !(null !== sw && void 0 !== sw && sw.selected) && ww === dw,
          style: pK(ww),
          onClick: () => {
            xw(ww)
          }
        }, ww)))]
      })
    }

    function hK(ww) {
      let {
        settings: dw,
        touch: xw,
        backdrop: sw,
        onChange: Kw
      } = ww;
      const {
        t: ow
      } = (0, Sw.I)(), vw = function(ww) {
        var dw;
        return null !== (dw = UK.find((dw => (0, bK.r)(dw.settings, ww, iK)))) && void 0 !== dw ? dw : null
      }(dw);
      return (0, od.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": ow("crosshairSettings:presets"),
        children: UK.map((ww => {
          const Ow = (null === vw || void 0 === vw ? void 0 : vw.id) === ww.id;
          return (0, od.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": Ow,
            "data-pad-focusable": !0,
            className: Yx()("CrosshairPreset", {
              Selected: Ow
            }),
            onClick: () => {
              Kw(function(ww, dw) {
                return {
                  ...dw.settings,
                  growOnClick: ww.growOnClick,
                  forGuns: ww.forGuns
                }
              }(dw, ww))
            },
            children: [(0, od.jsx)("div", {
              className: "CrosshairPresetStage",
              style: pK(sw),
              children: (0, od.jsx)(aK.d, {
                settings: ww.settings,
                touch: xw,
                inPreview: !0
              })
            }), (0, od.jsx)("div", {
              className: "CrosshairPresetName",
              children: ow(`crosshairSettings:preset_${ww.id}`)
            })]
          }, ww.id)
        }))
      })
    }
    var qK = xw(2436);

    function uK(ww, dw) {
      const [xw, Kw] = (0, sw.useState)(!1), ow = () => {
        Kw(!1)
      }, [vw, Ow] = (0, sw.useState)(!1), Ww = (0, sw.useRef)({
        growOnClick: ww.growOnClick,
        forGuns: ww.forGuns
      });
      (0, sw.useEffect)((() => {
        const dw = Ww.current;
        Ww.current = {
          growOnClick: ww.growOnClick,
          forGuns: ww.forGuns
        }, (ww.growOnClick && !dw.growOnClick || ww.forGuns && !dw.forGuns) && Ow(!0)
      }), [ww.growOnClick, ww.forGuns]), (0, sw.useEffect)((() => {
        if (!vw) return;
        const ww = setTimeout((() => {
          Ow(!1)
        }), 600);
        return () => {
          clearTimeout(ww)
        }
      }), [vw]);
      const Sw = xw || vw;
      return {
        view: {
          pressed: Sw,
          spread: Sw && ww.forGuns && !ww.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: ww => {
            !ww.target.closest(dw) && (0, qK.e)(ww.currentTarget, ww.pointerId) && Kw(!0)
          },
          onPointerUp: ow,
          onPointerCancel: ow,
          onLostPointerCapture: ow
        }
      }
    }

    function rK(ww) {
      let {
        settings: dw,
        touch: xw,
        backdrop: sw,
        className: Kw,
        children: ow,
        label: vw
      } = ww;
      const Ow = uK(dw, ".CrosshairStageControls");
      return (0, od.jsxs)(cx.e, {
        level: 2,
        className: Yx()("CrosshairStage", Kw),
        style: pK(sw),
        ...Ow.handlers,
        children: [(0, od.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": vw,
          children: (0, od.jsx)(aK.d, {
            settings: dw,
            touch: xw,
            inPreview: !0,
            ...Ow.view
          })
        }), ow]
      })
    }
    var lK = xw(2044);
    const kK = "crosshairFullScreen";

    function QK(ww) {
      let {
        settings: dw,
        touch: xw,
        backdrop: ow,
        onBackdrop: vw,
        inGame: Ow,
        onChange: Ww,
        onClose: Cw
      } = ww;
      const {
        t: Hw
      } = (0, Sw.I)(), bw = (0, sw.useRef)(null);
      (0, VK.s)("popup", bw, Cw),
      function(ww) {
        const dw = (0, sw.useRef)(ww);
        dw.current = ww, (0, sw.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [kK]: !0
          }, "");
          let ww = !1;
          const xw = () => {
            ww = !0, dw.current()
          };
          return window.addEventListener("popstate", xw), () => {
            var dw;
            window.removeEventListener("popstate", xw), !ww && null !== (dw = window.history.state) && void 0 !== dw && dw[kK] && window.history.back()
          }
        }), [])
      }(Cw);
      const Dw = (0, sw.useRef)(Cw);
      Dw.current = Cw, (0, sw.useEffect)((() => {
        function ww(ww) {
          "Escape" === ww.key && (ww.stopPropagation(), Dw.current())
        }
        return window.addEventListener("keydown", ww, !0), () => {
          window.removeEventListener("keydown", ww, !0)
        }
      }), []);
      const Yw = uK(dw, ".CrosshairFullScreenPanel"),
        [tw, Mw] = (0, sw.useState)(!0),
        nw = tw && Ow;
      (0, sw.useEffect)((() => {
        if (nw) return mw.c.set({
          crosshairGameView: !0
        }), () => {
          mw.c.set({
            crosshairGameView: !1
          })
        }
      }), [nw]);
      const [Vw, Iw] = (0, sw.useState)(!0);
      return (0, Kw.createPortal)((0, od.jsxs)("div", {
        ref: bw,
        className: "CrosshairFullScreen",
        style: nw ? void 0 : pK(ow),
        ...Yw.handlers,
        children: [(0, od.jsx)(aK.d, {
          settings: dw,
          touch: xw,
          inEditor: !0,
          ...Yw.view
        }), (0, od.jsxs)(cx.e, {
          level: 2,
          className: Yx()("CrosshairFullScreenPanel", {
            Collapsed: !Vw
          }),
          children: [(0, od.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, od.jsx)(jK, {
              backdrop: ow,
              onChange: ww => {
                Mw(!1), vw(ww)
              },
              game: Ow ? {
                selected: nw,
                onSelect: () => {
                  Mw(!0)
                }
              } : void 0
            }), (0, od.jsx)(Bw.Y, {
              className: "CrosshairPanelToggle",
              ariaLabel: Hw(Vw ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                Iw(!Vw)
              },
              children: (0, od.jsx)(Lw.b, {
                name: Vw ? "caret-up" : "pen"
              })
            }), (0, od.jsx)(Bw.f, {
              className: "CrosshairFullScreenDone",
              onClick: Cw,
              padDefaultFocus: !0,
              children: Hw("crosshairSettings:done")
            })]
          }), Vw && (0, od.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, od.jsx)(hK, {
              settings: dw,
              touch: xw,
              backdrop: ow,
              onChange: Ww
            }), (0, od.jsx)(nK, {
              settings: dw,
              onChange: Ww
            })]
          })]
        })]
      }), (0, lK.d)())
    }
    var RK = xw(6129),
      zK = xw(39828);

    function eK(ww) {
      let {
        settings: dw,
        onChange: xw
      } = ww;
      const {
        t: Kw
      } = (0, Sw.I)(), ow = (0, zK.g)(dw), [vw, Ow] = (0, RK.k)(), [Ww, Cw] = (0, sw.useState)(!1), Hw = (0, sw.useRef)(null), [bw, mw] = (0, RK.k)(), [Dw, Yw] = (0, sw.useState)(!1);
      return (0, od.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, od.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, od.jsxs)(Bw.Y, {
            className: Yx()("CrosshairCopy", {
              ActiveSecondaryButton: vw
            }),
            onClick: () => {
              (0, RK.j)(ow, {
                useShareSheet: !1,
                onOutcome: ww => {
                  Cw("failed" === ww), "copied" === ww && Ow()
                }
              })
            },
            children: [(0, od.jsx)(Lw.b, {
              name: vw ? "check" : "copy"
            }), " ", Kw(vw ? "general:copied" : "crosshairSettings:copy")]
          }), (0, od.jsx)(wd.b, {
            className: "CrosshairPaste",
            domRef: Hw,
            ariaLabel: Kw("crosshairSettings:paste"),
            placeholderText: Kw("crosshairSettings:paste"),
            onValueChange: ww => {
              const dw = (0, zK.d)(ww);
              Yw(!dw && ww.trim().length >= zK.c), dw && (xw(dw), Hw.current.value = "", mw())
            }
          })]
        }), Ww && (0, od.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: ow,
          "aria-label": Kw("crosshairSettings:copy"),
          onFocus: ww => {
            ww.currentTarget.select()
          }
        }), (0, od.jsxs)("div", {
          "aria-live": "polite",
          children: [Dw && (0, od.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Kw("crosshairSettings:pasteInvalid")
          }), bw && !Dw && (0, od.jsx)("div", {
            className: "CrosshairShareNote",
            children: Kw("crosshairSettings:applied")
          })]
        })]
      })
    }
    var GK = xw(39837);
    let FK = "sky";

    function ZK() {
      const {
        t: ww
      } = (0, Sw.I)(), {
        isTouchScreen: dw,
        gameState: xw,
        clientEscMenuOptions: Kw
      } = (0, mw.o)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), ow = (0, GK.j)(), [vw, Ow] = (0, sw.useState)(FK), Ww = ww => {
        FK = ww, Ow(ww)
      }, [Cw, Hw] = (0, sw.useState)(!1);
      return (0, od.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, od.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, od.jsx)(rK, {
            className: "CrosshairPreviewStage",
            settings: ow,
            touch: dw,
            backdrop: vw,
            label: ww("crosshairSettings:preview"),
            children: (0, od.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, od.jsx)(jK, {
                backdrop: vw,
                onChange: Ww
              }), (0, od.jsxs)(Bw.Y, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  Hw(!0)
                },
                children: [(0, od.jsx)(Lw.b, {
                  name: "expand"
                }), " ", ww("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, od.jsx)("div", {
          className: "SettingBox",
          children: (0, od.jsx)(hK, {
            settings: ow,
            touch: dw,
            backdrop: vw,
            onChange: GK.e
          })
        }), (0, od.jsx)(eK, {
          settings: ow,
          onChange: GK.e
        }), dw && (0, od.jsx)(CK.c, {
          note: (0, SK.g)(dw, Kw.touchActionButtons) ? ww("crosshairSettings:touchNote") : void 0
        }), (0, od.jsx)(nK, {
          settings: ow,
          onChange: GK.e
        }), Cw && (0, od.jsx)(QK, {
          settings: ow,
          touch: dw,
          backdrop: vw,
          onBackdrop: Ww,
          inGame: "inGame" === xw,
          onChange: GK.e,
          onClose: () => {
            Hw(!1)
          }
        })]
      })
    }
    var XK = xw(13666),
      BK = xw(8729),
      LK = xw(39843),
      gK = xw(7196),
      wo = xw(2802),
      xo = xw(39845),
      so = xw(10795),
      Ko = xw(1155);
    const oo = (0, sw.memo)((function() {
      const {
        clientEscMenuOptions: ww
      } = (0, mw.o)(["clientEscMenuOptions"]), {
        recording: dw,
        clipping: xw,
        hasClipBuffer: Kw
      } = (0, bs.k)("replayRecorder"), ow = (0, bs.j)("connectedGame", (ww => ww.replay)), vw = (0, gK.k)(), Ww = !1 === (0, Ow.l)("canRecordReplays"), Sw = !(0, xo.k)();
      (0, sw.useEffect)((() => {
        Cw.gameBridge.send("setRecorderPrefs", {
          clipping: ww.enableClipping,
          clipSeconds: ww.clipDurationSeconds
        })
      }), [ww.enableClipping, ww.clipDurationSeconds]);
      const Hw = vw || ow,
        bw = !Hw && !Ww && !Sw,
        Yw = dw || bw,
        tw = bw,
        Mw = tw && xw && !dw;

      function nw() {
        Yw && Cw.gameBridge.send("toggleRecording", null)
      }
      return (0, od.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, od.jsxs)("div", {
          className: "SettingBox",
          children: [(0, od.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: dw ? (0, od.jsxs)(od.Fragment, {
              children: [(0, od.jsxs)(Bw.P, {
                className: "ReplayViewerCategoryButton",
                onClick: nw,
                disabled: !Yw,
                children: [(0, od.jsx)("span", {
                  children: "Stop Recording"
                }), (0, od.jsx)(wo.e, {
                  noaAction: "recordGame"
                })]
              }), (0, od.jsx)(LK.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, od.jsxs)(Bw.f, {
              className: "ReplayViewerCategoryButton",
              onClick: nw,
              disabled: !Yw,
              children: [(0, od.jsx)("span", {
                children: "Start Recording"
              }), (0, od.jsx)(wo.e, {
                noaAction: "recordGame"
              })]
            })
          }), Sw && (0, od.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: so.c.appCantSave.text
          }), Ww && !Sw && (0, od.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), Hw && !dw && !Sw && (0, od.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, od.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, od.jsx)(xd.d, {
            label: "Enable clipping",
            checked: ww.enableClipping,
            disabled: !tw,
            onClick: function(ww) {
              tw && mw.c.setClientEscMenuOptions({
                enableClipping: ww
              })
            },
            className: Yx()({
              SettingBoxDisabled: !tw
            })
          }), (0, od.jsx)(xd.j, {
            name: "Clip duration (seconds)",
            min: Ko.n,
            max: Ko.k,
            step: Ko.e,
            initValue: ww.clipDurationSeconds,
            onChange: function(ww) {
              mw.c.setClientEscMenuOptions({
                clipDurationSeconds: ww
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !tw || !ww.enableClipping
          })]
        }), (0, od.jsxs)("div", {
          className: "SettingBox",
          children: [(0, od.jsxs)(Bw.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Mw && Cw.gameBridge.send("saveClip", null)
            },
            disabled: !Mw,
            children: [(0, od.jsx)("span", {
              children: "Record clip"
            }), (0, od.jsx)(wo.e, {
              noaAction: "recordClip"
            })]
          }), ww.enableClipping && !Kw && tw && !dw && (0, od.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), dw && (0, od.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, od.jsxs)("div", {
          className: "SettingBox",
          children: [(0, od.jsxs)(Bw.f, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, gK.i)(!0), Dw.f.close()
            },
            disabled: vw,
            children: [(0, od.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, od.jsx)(wo.e, {
              noaAction: "replayViewerOpen"
            })]
          }), vw && (0, od.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, od.jsxs)("div", {
          className: "SettingBox",
          children: [(0, od.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, od.jsx)("iframe", {
            className: "ReplayViewerCategoryTutorial",
            src: "https://www.youtube.com/embed/-FsT0rNSuYA?playsinline=1&rel=0",
            title: "How to use Replay Mode",
            allow: "accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share",
            allowFullScreen: !0,
            loading: "lazy"
          })]
        })]
      })
    }));

    function vo(ww, dw) {
      const xw = 10 ** dw;
      return Math.round(ww * xw) / xw
    }

    function Oo(ww, dw) {
      return `${vo(ww,1)}x${vo(dw,1)}`
    }

    function Wo(ww, dw, xw, sw) {
      return `${Oo(ww,dw)}+${vo(xw,1)}+${vo(sw,1)}`
    }

    function So() {
      var ww, dw;
      const xw = [`inner ${Oo(window.innerWidth,window.innerHeight)}`, `screen ${Oo(window.screen.width,window.screen.height)}`],
        sw = window.visualViewport;
      sw && xw.push(`visual ${Wo(sw.width,sw.height,sw.offsetLeft,sw.offsetTop)}@${vo(sw.scale,2)}`), xw.push(`dpr ${vo(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Hs.t)() ? "yes" : "no"));
      const Kw = null === (ww = window.screen.orientation) || void 0 === ww ? void 0 : ww.type;
      Kw && xw.push(`orientation ${Kw}`);
      const ow = null !== (dw = document.getElementById("wasm-game-canvas")) && void 0 !== dw ? dw : document.getElementById("noa-canvas");
      if (ow) {
        const ww = ow.getBoundingClientRect(),
          dw = "hidden" === getComputedStyle(ow).visibility ? " hidden" : "";
        xw.push(`canvas ${Wo(ww.width,ww.height,ww.left,ww.top)}${dw}`)
      } else xw.push("canvas none");
      return xw.join(" ")
    }
    let Co = null;
    const Ho = ["bug", "feedback"],
      bo = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      mo = ["idea", "balance", "like", "dislike", "other"],
      Do = {
        bug: bo,
        feedback: mo
      },
      Yo = ["minor", "moderate", "urgent"];
    const to = ["image/png", "image/jpeg", "image/webp"],
      co = [...to, "video/mp4", "video/webm"];
    const Mo = {
        stringLength: 200,
        userAgentLength: 500,
        routeLength: 300,
        breakStateLength: 500,
        deviceLines: 12,
        deviceLineLength: 200,
        recentErrors: 20,
        recentErrorMessageLength: 300,
        recentErrorFieldLength: 100
      },
      no = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Vo = xw(39849),
      Io = xw(1600);
    const No = 1024 * Number.parseInt("32KB", 10),
      Po = ["recentErrors", "deviceLines"];

    function yo(ww) {
      var dw;
      return (new TextEncoder).encode(null !== (dw = JSON.stringify(ww)) && void 0 !== dw ? dw : "").length
    }

    function Eo(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var ww, dw;
          const xw = null !== (ww = null === (dw = Sd.userContextManager.peekCurrentUserContext()) || void 0 === dw ? void 0 : dw.getMetricsCookies()) && void 0 !== ww ? ww : null;
          return No - (null === xw ? 4096 : yo(xw) + 512)
        }(),
        xw = ww;
      for (const sw of Po) {
        if (yo(xw) <= dw) break;
        const ww = {
          ...xw.context
        };
        delete ww[sw], xw = {
          ...xw,
          context: ww
        }
      }
      return xw
    }
    var fo = xw(483),
      Jo = xw(801),
      po = xw(2081),
      To = xw(2488),
      Uo = xw(7922),
      io = xw(2675),
      ao = xw(1847),
      Ao = xw(1279);
    async function jo(ww, dw) {
      let xw;
      const sw = new Promise((ww => {
        xw = setTimeout((() => {
          ww(!1)
        }), dw)
      }));
      try {
        return await Promise.race([ww.then((() => !0)), sw])
      } finally {
        clearTimeout(xw)
      }
    }
    var ho = xw(1263),
      qo = xw(10389),
      uo = xw(1688),
      ro = xw(8527),
      ko = xw(4964),
      Qo = xw(1851);
    const Ro = [
      [ko.v.Keyboard, "typing"],
      [ko.v.KeysDisabled, "keys off"],
      [ko.v.LookFrozen, "look frozen"],
      [ko.v.ClicksSuppressed, "clicks swallowed"],
      [ko.v.Qte, "qte"],
      [ko.v.TouchControls, "touch controls"],
      [ko.v.Menu, "menu"],
      [ko.v.InventoryOpen, "inventory"],
      [ko.v.ScreenshotMode, "screenshot mode"]
    ];

    function zo(ww) {
      return `${Math.max(0,Math.round(ww/1e3))}s`
    }

    function eo(ww) {
      try {
        return (0, qo.j)(ww).slice(0, 60)
      } catch {
        return `block ${ww}`
      }
    }

    function Go(ww, dw) {
      switch (ww[dw + ro.r.Rule]) {
        case ro.X.Default:
          return "game default";
        case ro.X.Cell:
          return "block rule";
        case ro.X.Type:
          return "block type rule";
        case ro.X.Area: {
          const xw = dw + ro.r.Area,
            [sw, Kw, ow] = [ww[xw], ww[xw + 1], ww[xw + 2]];
          return Kw >= 1e4 ? `area rule ${sw}x${ow} full height` : `area rule ${sw}x${Kw}x${ow}`
        }
        default:
          return `rule ${ww[dw+ro.r.Rule]}`
      }
    }

    function Fo(ww) {
      const dw = ww[ro.r.Block];
      return 0 === dw ? "target none" : `target ${eo(dw)}, ${1===ww[ro.r.CanChange]?"can":"can't"} change it (${Go(ww,0)})`
    }

    function Zo() {
      let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
      const {
        words: dw,
        JD: xw,
        refusedAtMs: sw
      } = (0, Qo.s)();
      if (null === dw || dw.length < ro.r.Words) return;
      const Kw = [Fo(dw)];
      if (null === xw) Kw.push("pointer never locked");
      else {
        const dw = zo(ww - xw.atMs),
          sw = null === xw.mI ? "" : ` after ${zo(xw.mI)} on`;
        Kw.push(xw.locked ? `pointer lock on ${dw}` : `pointer lock off ${dw}${sw}`)
      }
      Kw.push(null === sw ? "no refusal" : `last refusal ${zo(ww-sw)} ago${function(ww){const dw=ww[ro.r.Refused+ro.r.Block],xw=1===ww[ro.r.Refused+ro.r.CanChange]?", can change it now":"";return 0===dw?"":` on ${eo(dw)} (${Go(ww,ro.r.Refused)}${xw})`}(dw)}`);
      const ow = dw[ro.r.Undos];
      Kw.push(0 === ow ? "no server undo" : `server undos ${ow} in a minute, last ${zo(dw[ro.r.UndoAgeMs])} ago`), 1 === dw[ro.r.AltHeld] && Kw.push("alt held"), 1 === dw[ro.r.BreakHeld] && Kw.push("break held");
      const vw = dw[ro.r.Capture],
        Ow = Ro.filter((ww => {
          let [dw] = ww;
          return 0 !== (vw & dw)
        })).map((ww => {
          let [, dw] = ww;
          return dw
        }));
      Kw.push(`capture ${0===Ow.length?"none":Ow.join("+")}`);
      const Ww = (0, uo.y)();
      return Kw.push(`open menus ${0===Ww.length?"none":Ww.join("+")}`), Kw.join("; ").slice(0, Mo.breakStateLength)
    }
    var Xo = xw(2629);
    async function Bo(ww) {
      const dw = Mo,
        sw = (0, Ao.g)(),
        Kw = {
          build: "" === sw ? String(fo.e) : `${fo.e}+${sw}`,
          client: io.p.client,
          site: Vw.siteUsed,
          userAgent: navigator.userAgent.slice(0, dw.userAgentLength),
          language: Cs.f.get().getCurrentLanguageCode()
        },
        ow = (0, ho.v)();
      null !== ow && (Kw.visitSessionId = ow);
      const vw = (0, po.d)().route.slice(0, dw.routeLength);
      "" !== vw && (Kw.route = vw), Kw.viewport = function() {
        var ww;
        return null !== (ww = Co) && void 0 !== ww ? ww : So()
      }().slice(0, dw.stringLength);
      const Ow = (0, Uo.g)();
      null !== Ow && (Kw.replayRecordingId = Ow);
      const Ww = To.appBridge.appHello;
      if (Ww) {
        Kw.app = {
          platform: Ww.platform
        };
        const ww = [Ww.appVersion, "" === Ww.build ? "" : `(${Ww.build})`].filter(Boolean).join(" ");
        "" !== ww && (Kw.app.version = ww.slice(0, dw.stringLength))
      }
      const Sw = (0, Qo.t)();
      null !== Sw.renderBackend && (Kw.renderBackend = Sw.renderBackend.slice(0, dw.stringLength));
      const Cw = (0, ao.e)();
      if (null !== Cw.gameNameWithVariation) {
        Kw.game = Cw.gameNameWithVariation, null !== Cw.lobbyName && (Kw.lobby = (0, Jo.D)(Cw.lobbyName) ? String(Cw.lobbyName) : "private");
        const ww = function(ww) {
          if (null !== ww) try {
            return new URL(ww).host || void 0
          } catch {
            return
          }
        }(Cw.websocketUrl);
        void 0 !== ww && (Kw.serverId = ww.slice(0, dw.stringLength)), null !== Sw.fps && (Kw.fps = Math.round(10 * Sw.fps) / 10), null !== Sw.pingMs && (Kw.pingMs = Math.round(Sw.pingMs));
        const xw = Zo();
        void 0 !== xw && (Kw.breakState = xw)
      } else void 0 !== ww && "" !== ww && (Kw.game = ww.slice(0, dw.stringLength));
      const Hw = function() {
        const ww = Mo.recentErrorFieldLength;
        return (0, Xo.m)().slice(-Mo.recentErrors).map((dw => {
          let {
            atMs: xw,
            kind: sw,
            code: Kw,
            message: ow,
            fingerprint: vw
          } = dw;
          const Ow = {
            atMs: Math.round(xw),
            kind: sw.slice(0, ww),
            code: Kw.slice(0, ww),
            message: ow
          };
          return null !== vw && (Ow.fingerprint = vw), Ow
        }))
      }();
      Hw.length > 0 && (Kw.recentErrors = Hw);
      const bw = await async function() {
        let ww;
        return await jo((async () => {
          const dw = await xw.e(38).then((() => xw(14146)));
          await jo(dw.clientHintsRead, 300), ww = dw.debugDeviceLines().slice(0, Mo.deviceLines).map((ww => ww.slice(0, Mo.deviceLineLength)))
        })().catch((ww => {
          console.warn("The player report's device lines didn't load", ww)
        })), 1500), ww
      }();
      return void 0 !== bw && (Kw.deviceLines = bw), Kw
    }
    var Lo = xw(7239);

    function go(ww) {
      const {
        maxAttachments: dw,
        contentTypes: xw
      } = function(ww) {
        return ww ? {
          maxAttachments: 2,
          contentTypes: to
        } : {
          maxAttachments: 5,
          contentTypes: co
        }
      }(ww);
      return {
        maxFiles: dw,
        contentTypes: xw,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function wv() {
      return go(function() {
        var ww;
        const dw = null === (ww = Sd.userContextManager.peekCurrentUserContext()) || void 0 === ww ? void 0 : ww.signedInAccountId();
        return void 0 === dw || null === dw
      }())
    }

    function dv(ww, dw) {
      let {
        kind: xw,
        category: sw,
        severity: Kw,
        text: ow,
        files: vw
      } = ww;
      if (!(xw in Do)) return "invalid";
      if (!Do[xw].includes(sw)) return "badCategory";
      if (! function(ww, dw) {
          return void 0 === dw || null === dw ? "bug" !== ww : Yo.includes(dw)
        }(xw, Kw)) return "badSeverity";
      if (ow.length < dw.minTextLength) return "textTooShort";
      if (ow.length > dw.maxTextLength) return "textTooLong";
      if (vw.length > dw.maxFiles) return "tooManyAttachments";
      for (const Ow of vw) {
        if (!dw.contentTypes.includes(Ow.type)) return "attachmentTypeNotAllowed";
        if (Ow.size < 1) return "invalid";
        if (Ow.size > dw.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function xv(ww, dw) {
      const xw = new Set,
        sw = new Set;
      return await Promise.all(ww.map((async ww => {
        const Kw = dw[ww.index];
        void 0 === Kw || sw.has(ww.index) || (sw.add(ww.index), await async function(ww, dw) {
          try {
            const xw = await fetch(ww.uploadUrl, {
                method: "PUT",
                headers: ww.headers,
                body: dw,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, Io.q)(Vo.p + (0, Vo.r)(dw.size))
              }),
              sw = xw.ok || 412 === xw.status;
            return sw || console.warn(`A player report attachment's upload was answered ${xw.status}`), sw
          } catch (xw) {
            return console.warn("A player report attachment didn't upload", xw instanceof Error ? xw.name : ""), !1
          }
        }(ww, Kw) && xw.add(ww.index))
      }))), dw.flatMap(((ww, dw) => xw.has(dw) ? [] : [dw]))
    }

    function sv(ww) {
      if (!(ww instanceof nd.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === ww.httpCode) {
        const dw = ww.responseBody,
          xw = function(ww) {
            return "string" === typeof ww && no.includes(ww)
          }(null === dw || void 0 === dw ? void 0 : dw.reason) ? dw.reason : "invalid";
        return "disabled" === xw ? ((0, Lo.c)(), {
          ok: !1,
          reason: xw
        }) : "rateLimited" === xw ? {
          ok: !1,
          reason: xw
        } : {
          ok: !1,
          reason: "refused",
          refusal: xw
        }
      }
      return 429 === ww.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === ww.httpCode || 400 === ww.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function Kv(ww) {
      return (0, Sd.postJsonWithMetricsCookiesAndJsonResponse)(`${zx.clientSideServerUrls.indexUrl}/index/player-report/submit`, ww, {
        retries: 0
      })
    }
    async function ov(ww) {
      try {
        if ((0, Lo.k)()) return {
          ok: !1,
          reason: "disabled"
        };
        const xw = {
            ...ww,
            text: ww.text.trim(),
            files: [...ww.files]
          },
          sw = dv(xw, wv());
        if (null !== sw) return {
          ok: !1,
          reason: "refused",
          refusal: sw
        };
        const Kw = xw.files.map((ww => ({
            contentType: ww.type,
            byteLength: ww.size
          }))),
          ow = await Bo(xw.game).catch((ww => (console.warn("A player report's context couldn't be read", ww), {}))),
          vw = {
            kind: xw.kind,
            category: xw.category,
            text: xw.text,
            attachments: Kw,
            context: ow
          };
        let Ow;
        void 0 !== xw.severity && (vw.severity = xw.severity);
        try {
          Ow = await async function(ww) {
            const dw = Eo(ww);
            try {
              return await Kv(dw)
            } catch (xw) {
              const sw = Eo(ww, 0);
              if (!(xw instanceof nd.d) || 413 !== xw.httpCode || JSON.stringify(sw) === JSON.stringify(dw)) throw xw;
              return await Kv(sw)
            }
          }(vw)
        } catch (dw) {
          return sv(dw)
        }
        const Ww = !0 === Ow.attachmentsRefused,
          Sw = Ww ? [] : await xv(Array.isArray(Ow.uploads) ? Ow.uploads : [], xw.files);
        return {
          ok: !0,
          reportId: String(Ow.reportId),
          attachmentsFailed: Sw.length,
          attachmentsRefused: Ww
        }
      } catch (xw) {
        return console.warn("A player report couldn't be sent", xw instanceof Error ? xw.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var vv = xw(5756),
      Ov = xw(7243);
    const Wv = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      Sv = {
        performance: "feedback:bugPerformance",
        connection: "feedback:bugConnection",
        gameplay: "feedback:bugGameplay",
        controls: "feedback:bugControls",
        graphics: "feedback:bugGraphics",
        ui: "feedback:bugUi",
        audio: "feedback:bugAudio",
        account: "feedback:bugAccount",
        shop: "feedback:bugShop",
        worlds: "feedback:bugWorlds",
        social: "feedback:bugSocial",
        other: "feedback:other"
      },
      Cv = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      Hv = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      bv = {
        bug: {
          minor: "feedback:severityMinor",
          moderate: "feedback:severityModerate",
          urgent: "feedback:severityUrgent"
        },
        feedback: {
          minor: "feedback:importanceLow",
          moderate: "feedback:importanceMedium",
          urgent: "feedback:importanceHigh"
        }
      },
      mv = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      Dv = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      Yv = 1048576;

    function tv(ww) {
      return ww.contentTypes.some((ww => ww.startsWith("video/")))
    }

    function cv(ww) {
      return {
        min: String(ww.minTextLength),
        max: String(ww.maxFiles),
        size: String(Math.floor(ww.maxFileBytes / Yv))
      }
    }
    const Mv = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function nv(ww, dw) {
      return "attachmentTypeNotAllowed" !== ww || tv(dw) ? Mv[ww] : "feedback:fileTypeImages"
    }
    var Vv = xw(6629);
    const Iv = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function Nv(ww) {
      var dw;
      const xw = null === (dw = /\.([a-z0-9]+)$/i.exec(ww.name)) || void 0 === dw ? void 0 : dw[1].toLowerCase(),
        sw = "" === ww.type && void 0 !== xw ? Iv[xw] : void 0;
      return void 0 === sw ? ww : new File([ww], ww.name, {
        type: sw,
        lastModified: ww.lastModified
      })
    }

    function Pv(ww, dw) {
      return ww.contentTypes.some((ww => ww === dw))
    }

    function yv(ww) {
      let {
        files: dw,
        onChange: xw,
        limits: Kw,
        disabled: ow
      } = ww;
      const {
        t: vw
      } = (0, Sw.I)(), Ow = (0, sw.useRef)(null), [Ww, Cw] = (0, sw.useState)(null), Hw = cv(Kw);
      return (0, od.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, od.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, od.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [tv(Kw) && vw("feedback:attachHintClips", Hw), !tv(Kw) && vw("feedback:attachHintImages", Hw)]
          }), (0, od.jsx)("input", {
            ref: Ow,
            type: "file",
            accept: Kw.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: ww => {
              var sw;
              const ow = Array.from(null !== (sw = ww.target.files) && void 0 !== sw ? sw : []);
              ww.target.value = "";
              const vw = function(ww, dw, xw) {
                const sw = [...ww];
                let Kw = null;
                for (const ow of dw.map(Nv)) {
                  let ww = null;
                  Pv(xw, ow.type) ? 0 === ow.size ? ww = "invalid" : ow.size > xw.maxFileBytes ? ww = "attachmentTooLarge" : sw.length >= xw.maxFiles && (ww = "tooManyAttachments") : ww = "attachmentTypeNotAllowed", null === ww ? sw.push(ow) : Kw ??= ww
                }
                return {
                  files: sw,
                  refusal: Kw
                }
              }(dw, ow, Kw);
              Cw(vw.refusal), xw(vw.files)
            }
          }), (0, od.jsx)(Bw.f, {
            className: "PlayerFeedbackAttachButton",
            disabled: ow || dw.length >= Kw.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, Vv.g)(Ow.current)
            },
            children: vw("feedback:attach")
          })]
        }), dw.length > 0 && (0, od.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: dw.map(((ww, sw) => {
            return (0, od.jsxs)(cx.e, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, od.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: ww.name
              }), (0, od.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Kw = ww.size, Kw >= Yv ? `${(Kw/Yv).toFixed(1)} MB` : `${Math.max(1,Math.round(Kw/1024))} KB`)
              }), (0, od.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": vw("feedback:removeFile", {
                  name: ww.name
                }),
                onClick: () => {
                  Cw(null), xw(dw.filter(((ww, dw) => dw !== sw)))
                },
                children: (0, od.jsx)(Lw.b, {
                  name: "xmark"
                })
              })]
            }, `${sw}:${ww.name}`);
            var Kw
          }))
        }), null !== Ww && (0, od.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: vw(nv(Ww, Kw), Hw)
        })]
      })
    }

    function Ev(ww, dw, xw) {
      return ww.attachmentsRefused && dw > 0 ? "feedback:sentWithoutAttachments" : ww.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : Dv[xw]
    }

    function fv(ww) {
      let {
        onSent: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), {
        gameState: Kw
      } = (0, mw.o)(["gameState"]), ow = wv(), [vw] = (0, sw.useState)(Ov.k), {
        opened: Ow
      } = vw, [Cw, Hw] = (0, sw.useState)(Ow.kind), [bw, Yw] = (0, sw.useState)(Ow.categories), [tw, nw] = (0, sw.useState)(Ow.severities), [Vw, Iw] = (0, sw.useState)(Ow.text), [Nw, Pw] = (0, sw.useState)(Ow.game), [yw, Ew] = (0, sw.useState)([]), [fw, Jw] = (0, sw.useState)(!1), [pw, Tw] = (0, sw.useState)(null), [Uw, iw] = (0, sw.useState)(0), aw = (0, sw.useRef)(!0), Aw = (0, sw.useRef)(!1), jw = (0, sw.useRef)(Ow);
      jw.current = {
        kind: Cw,
        categories: bw,
        severities: tw,
        text: Vw,
        game: Nw
      }, (0, sw.useEffect)((() => () => {
        aw.current = !1, Aw.current || (0, Ov.o)(jw.current, vw)
      }), [vw]);
      const hw = "bug" === Cw,
        qw = bw[Cw],
        uw = tw[Cw],
        rw = Vw.trim(),
        lw = rw.length >= ow.minTextLength,
        kw = null !== qw && lw && !fw,
        Qw = "inGame" !== Kw,
        Rw = !(0, Ww.isMobileApp)(),
        zw = cv(ow),
        ew = async () => {
          if (null === qw || !kw) return;
          Jw(!0), Tw(null);
          const ww = Nw.trim(),
            xw = {
              kind: Cw,
              category: qw,
              ...null === uw ? {} : {
                severity: uw
              },
              text: rw,
              files: yw,
              ...Qw && "" !== ww ? {
                game: ww
              } : {}
            },
            sw = jw.current;
          let Kw;
          Aw.current = !0, (0, Ov.q)(sw, vw.owner);
          try {
            Kw = await ov(xw)
          } catch (Ww) {
            console.warn("The feedback form's report threw", Ww), Kw = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Kw.ok) return (0, Ov.e)(sw), as.f.showMessage({
            translationKey: Ev(Kw, yw.length, Cw)
          }), void dw();
          if (!aw.current) {
            const ww = "disabled" === Kw.reason ? "feedback:disabled" : (0, Ov.i)(sw) ? "feedback:failedKept" : "feedback:failed";
            return void as.f.showMessage({
              translationKey: ww
            })
          }
          const Ow = function(ww, dw) {
            switch (ww.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return nv(ww.refusal, dw);
              default:
                return "feedback:failed"
            }
          }(Kw, ow);
          Aw.current = !1, Jw(!1), Tw(Ow)
        }, Gw = hw ? bo.map((ww => ({
          value: ww,
          label: xw(Sv[ww])
        }))) : mo.map((ww => ({
          value: ww,
          label: xw(Cv[ww])
        })));
      return (0, od.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, od.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: fw,
          children: (0, od.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, od.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, od.jsx)(vv.b, {
                className: "PlayerFeedbackKind",
                ariaLabel: xw("feedback:title"),
                options: Ho.map((ww => ({
                  value: ww,
                  label: xw(Wv[ww])
                }))),
                value: Cw,
                onChange: Hw
              })
            }), (0, od.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, od.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: xw("feedback:type")
              }), (0, od.jsx)(Ss.c, {
                options: Gw,
                value: null !== qw && void 0 !== qw ? qw : "",
                placeholder: xw("feedback:chooseType"),
                disabled: fw,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: ww => {
                  if (hw && "social" === ww.value) return iw(Uw + 1), void
                  function(ww) {
                    "inGame" === ww ? (Dw.f.openPage(Mw.r.LOBBY_LEADERBOARD), as.f.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : Ww.featureFlags.useSocialFeatures ? (Dw.f.openPage(Mw.r.SOCIAL), as.f.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : as.f.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(Kw);
                  Yw(hw ? {
                    ...bw,
                    bug: ww.value
                  } : {
                    ...bw,
                    feedback: ww.value
                  })
                }
              }, `${Cw}-${Uw}`)]
            }), (0, od.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, od.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: xw(Hv[Cw])
              }), (0, od.jsx)(vv.b, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: xw(Hv[Cw]),
                options: Yo.map((ww => ({
                  value: ww,
                  label: xw(bv[Cw][ww])
                }))),
                value: uw,
                onChange: ww => {
                  nw({
                    ...tw,
                    [Cw]: ww
                  })
                }
              })]
            }), Qw && (0, od.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, od.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: xw("general:game")
              }), (0, od.jsx)(wd.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: Ow.game,
                placeholderText: xw("feedback:gamePlaceholder"),
                ariaLabel: xw("feedback:gamePlaceholder"),
                onValueChange: Pw
              })]
            }), (0, od.jsx)(wd.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: ow.maxTextLength,
              defaultValue: Ow.text,
              placeholderText: xw(mv[Cw]),
              ariaLabel: xw(mv[Cw]),
              onValueChange: Iw
            }), (0, od.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, od.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!lw && xw("feedback:tooShort", zw), lw && null === qw && xw("feedback:chooseTypeToSend")]
              }), (0, od.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${Vw.length} / ${ow.maxTextLength}`
              })]
            }), Rw && (0, od.jsx)(yv, {
              files: yw,
              onChange: Ew,
              limits: ow,
              disabled: fw
            }), hw && (0, od.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: xw("feedback:playerReportNote")
            })]
          })
        }), null !== pw && (0, od.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: xw(pw, zw)
        }), (0, od.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, od.jsx)(Bw.f, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              ew()
            },
            disabled: !kw,
            loading: fw,
            children: xw("feedback:send")
          })
        })]
      })
    }

    function Jv() {
      const [ww, dw] = (0, sw.useState)(0);
      return (0, sw.useEffect)((() => {
        ! function() {
          try {
            Co = So()
          } catch (ww) {
            Co = null, console.warn("The player report's viewport wasn't read", ww)
          }
        }()
      }), []), (0, od.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, od.jsx)(fv, {
          onSent: () => {
            dw((ww => ww + 1))
          }
        }, ww)
      })
    }
    var pv = xw(4889),
      Tv = xw(4882);

    function Uv() {
      Dw.f.close()
    }

    function iv() {
      const [ww, dw] = (0, sw.useState)([]);
      return (0, sw.useEffect)((() => {
        let ww = !1;
        return (0, pv.d)().then((xw => {
          ww || dw(xw)
        })).catch((ww => {
          console.warn("Failed to load the update logs", ww)
        })), () => {
          ww = !0
        }
      }), []), (0, od.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, od.jsx)("div", {
          className: "UpdateLogsContainer",
          children: ww.map(((ww, dw) => (0, od.jsx)(Tv.e, {
            updateLog: ww,
            index: dw,
            close: Uv
          }, dw)))
        })
      })
    }

    function av() {
      return Promise.all([xw.e(106), xw.e(202), xw.e(203), xw.e(199)]).then((() => xw(45111))).then((ww => ({
        default: ww.ShaderPackCategory
      })), (ww => (console.error("Failed to load the shader pack settings", ww), {
        default: Av
      })))
    }

    function Av() {
      const {
        t: ww
      } = (0, Sw.I)();
      return (0, od.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: ww("shaderPack:tabLoadFailed")
      })
    }
    const jv = (0, sw.lazy)((() => xw.e(354).then((() => xw(45103))).then((ww => ({
        default: ww.BloxdInformation
      }))))),
      hv = (0, sw.lazy)(av);

    function qv() {
      const ww = new Date,
        dw = 6 * (ww.getMonth() + ww.getDate()) % Mw.L.length;
      return [...Mw.L, ...Mw.L].slice(dw, dw + 6)
    }

    function uv() {
      const {
        t: ww
      } = (0, Sw.I)(), [dw] = (0, sw.useState)(qv);
      return (0, od.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, od.jsxs)("div", {
          className: "SettingBox",
          children: [(0, od.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: ww("settingsMenu:unblockedDomainsDescription")
          }), (0, od.jsx)("div", {
            className: "AlternativeDomainsList",
            children: dw.map((ww => (0, od.jsxs)(Bw.f, {
              onClick: () => {
                window.open(`https://${ww}`)
              },
              children: [(0, od.jsx)(Lw.b, {
                name: "arrow-up-right-from-square"
              }), " ", ww]
            }, ww)))
          })]
        })
      })
    }
    const rv = (0, sw.memo)((function(ww) {
      let {
        tab: dw,
        inGame: xw,
        minChunkAddDist: Kw,
        setApplySettingsCallback: ow
      } = ww;
      switch (dw) {
        case "account":
          return (0, od.jsx)(Os, {
            inGame: xw
          });
        case "general":
          return (0, od.jsx)(Vs, {
            inGame: xw
          });
        case "audio":
          return (0, od.jsx)(Ns, {});
        case "notifications":
          return (0, od.jsx)(Qs, {});
        case "graphics":
          return (0, od.jsx)(OK, {
            minChunkAddDist: Kw,
            getValue: Tw,
            onChange: Aw,
            setApplySettingsCallback: ow
          });
        case "texturePack":
          return (0, od.jsx)(BK.e, {});
        case "KD":
          return (0, od.jsx)(sw.Suspense, {
            fallback: (0, od.jsx)(gw.c, {}),
            children: (0, od.jsx)(hv, {
              setApplySettingsCallback: ow
            })
          });
        case "controls":
          return (0, od.jsx)(WK.g, {});
        case "crosshair":
          return (0, od.jsx)(ZK, {});
        case "controller":
          return (0, od.jsx)(XK.c, {});
        case "updateLog":
          return (0, od.jsx)(iv, {});
        case "information":
          return (0, od.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, od.jsx)("div", {
              className: "SettingBox",
              children: (0, od.jsx)(sw.Suspense, {
                fallback: (0, od.jsx)(gw.c, {}),
                children: (0, od.jsx)(jv, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, od.jsx)(uv, {});
        case "replayViewer":
          return (0, od.jsx)(oo, {});
        case "developerTools":
          return (0, od.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, od.jsx)(vd, {
              setApplySettingsCallback: ow
            })
          });
        case "feedback":
          return (0, od.jsx)(Jv, {})
      }
    }));

    function lv(ww) {
      return ww ? "general" : "account"
    }
    const kv = new Map,
      Qv = [2, 2],
      Rv = (0, sw.memo)((function(ww) {
        let {
          show: dw
        } = ww;
        const {
          gameState: xw,
          openSettingsCategory: Kw
        } = (0, mw.o)(["gameState", "openSettingsCategory"]), {
          userContext: Ew
        } = (0, ow.b)(), {
          t: fw
        } = (0, Sw.I)(), Jw = (0, Fw.d)(), pw = (0, sw.useContext)(Zw.k).tabs, [Uw, iw] = (0, sw.useState)(null), aw = (0, sw.useRef)(null), jw = (0, Ow.l)("minChunkAddDist"), qw = "inGame" === xw, [rw, lw] = (0, sw.useState)({
          tab: lv(qw),
          seq: 0
        }), kw = (0, sw.useRef)(0), [Rw, zw] = (0, sw.useState)(null), Lw = (0, sw.useRef)(Rw);
        Lw.current = Rw;
        const [gw, wd] = (0, sw.useState)(!1), dd = (0, sw.useRef)(null), xd = (0, tw.j)(bw.i, (0, bw.e)()), sd = (ww, dw, xw) => {
          switch (ww) {
            case "replayViewer":
              return qw;
            case "developerTools":
              return (0, vw.d)(Ew);
            case "texturePack":
              return Ww.featureFlags.settings.canChangeTexturePack;
            case "KD":
              return Ww.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Ww.featureFlags.useSocialFeatures || null !== Ew.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== Vw.siteUsed;
            case "controller":
              return Ww.featureFlags.useControllerSupport && (xd || "controller" === dw);
            case "feedback":
              return xw;
            default:
              return !0
          }
        }, Kd = rw.tab, vd = Object.keys(Pw.e).filter((ww => sd(ww, Kd, Jw || gw))), Od = vd.includes(Kd) ? Kd : lv(qw), [Wd, Sd] = (0, sw.useState)(!1), Cd = (0, sw.useRef)(null);
        if (Wd !== dw)
          if (Sd(dw), kw.current++, dw) {
            var Hd;
            const ww = mw.c.get("openSettingsCategory");
            dd.current = ww, wd(Jw);
            const dw = (0, yw.i)() ? kv.get(qw) : void 0,
              xw = Cd.current,
              sw = xw && Dw.f.stack().includes(xw.screen) ? xw.tab : null,
              Kw = null !== (Hd = null !== ww && void 0 !== ww ? ww : sw) && void 0 !== Hd ? Hd : dw;
            Cd.current = null, lw({
              tab: void 0 !== Kw && sd(Kw, Kw, Jw) ? Kw : lv(qw),
              seq: rw.seq + 1
            }), zw(null)
          } else {
            const ww = Dw.f.stack().find((ww => "page" === ww.kind && ww.page === Mw.r.SETTINGS));
            Cd.current = ww ? {
              tab: Od,
              screen: ww
            } : null
          }(0, tw.h)("toggleFullCoordinateOverlay", (() => {
            const ww = Tw("showCoordinates") && Tw("showChunkCoordinates") && Tw("showFPS");
            Aw("showCoordinates", !ww), Aw("showChunkCoordinates", !ww), Aw("showFPS", !ww)
          }));
        const bd = null !== Uw && void 0 !== Uw ? Uw : pw;
        (0, sw.useEffect)((() => {
          if (dw && null !== bd) return function(ww) {
            if (uw) return () => {};
            let dw = null,
              xw = null;
            const sw = () => {
                var ww;
                null !== xw && (clearTimeout(xw), xw = null), null === (ww = dw) || void 0 === ww || ww.disconnect(), dw = null
              },
              Kw = () => {
                const dw = Qw(ww);
                null !== dw && (uw = !0, sw(), (0, hw.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: Gw(window.location.hostname, ew(dw))
                }))
              };
            return xw = setTimeout((() => {
              xw = null, Kw(), uw || (dw = new MutationObserver(Kw), dw.observe(ww, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), sw
          }(bd)
        }), [dw, bd]), (0, sw.useLayoutEffect)((() => {
          null !== aw.current && (aw.current.scrollTop = 0)
        }), [rw.seq]), (0, sw.useEffect)((() => {
          if ((0, nw.J)(jw)) return;
          const [ww, dw] = (0, Hw.e)(), [xw, sw] = (0, Iw.c)(jw), Kw = (0, Nw.e)(jw[0], ww, xw), ow = (0, Nw.e)(jw[1], dw, sw);
          Cw.gameBridge.send("setChunkAddDistance", {
            horizontal: Kw,
            vertical: ow
          })
        }), [jw]);
        const md = (0, sw.useCallback)((ww => {
            zw((() => ww))
          }), []),
          Dd = (0, sw.useRef)(!1),
          Yd = (0, sw.useRef)(null),
          td = (0, sw.useCallback)((async () => {
            const ww = Lw.current;
            if (null !== ww) {
              Lw.current = null, zw(null), Dd.current = !0;
              try {
                await ww()
              } finally {
                Dd.current = !1;
                const ww = Yd.current;
                Yd.current = null, ww && (0, Yw.G)(Dw.f.stack()) === Mw.r.SETTINGS && ww()
              }
            }
          }), []),
          cd = (0, sw.useCallback)((async ww => {
            kv.set(qw, ww);
            const dw = ++kw.current;
            ww !== Od && await td(), dw === kw.current && lw((dw => ({
              tab: ww,
              seq: dw.seq + 1
            })))
          }), [qw, Od, td]);
        return (0, sw.useEffect)((() => {
          if (null !== Kw) {
            if (mw.c.set({
                openSettingsCategory: null
              }), dd.current === Kw) return dd.current = null, void kv.set(qw, Kw);
            cd(Kw)
          }
        }), [Kw, qw, cd]), (0, sw.useEffect)((() => {
          if (!dw) return;
          const ww = Dw.f.registerHold((ww => Dd.current ? (Yd.current = ww, !0) : null !== Lw.current && (Yd.current = ww, td(), !0)));
          return () => {
            ww(), Yd.current = null, td()
          }
        }), [dw, td]), dw ? (0, od.jsx)(Xw.d, {
          tabs: vd.map((ww => ({
            value: ww,
            icon: Pw.e[ww].icon,
            label: fw(Pw.e[ww].displayName)
          }))),
          value: Od,
          ariaLabel: fw("general:settings"),
          swipeable: !0,
          tabsRef: iw,
          tallTabs: !0,
          onChange: ww => {
            cd(ww)
          },
          children: (0, od.jsx)("div", {
            ref: aw,
            className: "SettingsMenu",
            children: (0, od.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, od.jsx)(rv, {
                tab: Od,
                inGame: qw,
                minChunkAddDist: null !== jw && void 0 !== jw ? jw : Qv,
                setApplySettingsCallback: md
              }, Od), null !== Rw && (0, od.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, od.jsx)(Bw.f, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    td()
                  },
                  children: fw("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var zv = xw(3796);

    function ev() {
      const {
        userContext: ww
      } = (0, ow.b)();
      return (0, od.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, od.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, od.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, od.jsx)(zv.e, {
            outfit: ww.getPlayerCosmetics()
          })
        })]
      })
    }
    var Gv = xw(3827),
      Fv = xw(4119),
      Zv = xw(39858),
      Xv = xw(5275);
    const Bv = (0, sw.lazy)((() => (0, Gv.b)((ww => ww.loadCharacterCustomisationUI()), (ww => ww.CharacterCustomisationUI)))),
      Lv = "openCustomisationTab";

    function gv(ww) {
      var dw, xw, Kw;
      let {
        show: vw
      } = ww;
      const {
        t: Ow
      } = (0, Sw.I)(), {
        userContext: Ww
      } = (0, ow.b)(), Cw = (0, Kx.usePurchasesAllowed)(), Hw = (0, sw.useRef)(null);
      var bw, mw;
      Ww !== Sd.NULL_USER_CONTEXT && (null === (dw = Hw.current) || void 0 === dw ? void 0 : dw.whamm) !== Ww.whamm && (Hw.current = {
        whamm: Ww.whamm,
        mountKey: (null !== (bw = null === (mw = Hw.current) || void 0 === mw ? void 0 : mw.mountKey) && void 0 !== bw ? bw : -1) + 1
      });
      const [Dw, Yw] = (0, sw.useState)("characters"), [nw, Vw] = (0, sw.useState)({
        tab: "characters",
        seq: 0
      }), Iw = ww => {
        Vw((dw => ({
          tab: ww,
          seq: dw.seq + 1
        })))
      };
      (0, tw.h)(Lv, Iw);
      const Nw = null !== (0, Xv.n)(),
        Pw = Ww.getOwnedCosmeticPacks(),
        yw = Mw.Dc.filter((ww => "pet" === ww || "aura" === ww || "hands" === ww || "walk" === ww ? Nw || (0, Fv.p)(ww).some((dw => dw !== `${ww}_none` && (0, Fv.E)(ww, dw, Pw))) : "cape" !== ww && "nameColour" !== ww || ((0, fd.e)(Ww.getPlayerRanks()) || Cw || "cape" === ww && (0, Fv.p)(ww).some((dw => !(0, Fv.t)(ww, dw) && (0, Fv.E)(ww, dw, Pw)))))).join(),
        Ew = (0, sw.useMemo)((() => yw.split(",")), [yw]);
      return vw ? (0, od.jsx)(Xw.d, {
        tabs: Ew.map((ww => ({
          value: ww,
          icon: Mw.Z[ww],
          label: Ow(Mw.ab[ww])
        }))),
        value: Dw,
        ariaLabel: Ow("general:customize"),
        reselectable: !0,
        onChange: Iw,
        children: (0, od.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, od.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, od.jsx)(sw.Suspense, {
              fallback: (0, od.jsx)(ev, {}),
              children: (0, od.jsx)(Bv, {
                sections: Ew,
                jump: nw,
                onSectionShown: Yw
              }, null !== (xw = null === (Kw = Hw.current) || void 0 === Kw ? void 0 : Kw.mountKey) && void 0 !== xw ? xw : 0)
            })
          })
        })
      }) : null
    }
    var wO = xw(39867),
      dO = xw(7621),
      xO = xw(7004),
      sO = xw(13534),
      KO = xw(39871),
      oO = xw(39879),
      vO = xw(10369),
      OO = xw(2991),
      WO = xw(8621);

    function SO(ww) {
      let {
        item: dw,
        size: xw
      } = ww;
      const {
        image: sw,
        schematicId: Kw,
        imageColour: ow
      } = dw;
      if (Kw) return (0, od.jsx)("div", {
        className: "ShopSchematic",
        style: xw && {
          width: `${xw.width}rem`,
          height: `${xw.height}rem`
        },
        children: (0, od.jsx)(WO.c, {
          game: {
            schematicId: Kw
          }
        })
      });
      if ((0, vO.k)(sw)) {
        const ww = xw && `${xw.height}rem`;
        return (0, od.jsx)("img", {
          src: Ux.p[sw],
          style: xw && {
            width: ww,
            height: ww
          },
          alt: sw,
          draggable: !1
        })
      }
      var vw, Ow, Ww;
      if ((0, OO.g)(sw)) return xw ? (0, od.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${xw.width}rem`,
          height: "0",
          minHeight: `${xw.height}rem`
        },
        children: (0, od.jsx)(OO.e, {
          itemName: sw,
          amount: null !== (vw = dw.amount) && void 0 !== vw ? vw : 0,
          amountFontSize: xw.height / 4 + "rem",
          enchantmentTier: null === (Ow = dw.enchant) || void 0 === Ow ? void 0 : Ow.tier
        })
      }) : (0, od.jsx)(OO.e, {
        itemName: sw,
        amount: 0,
        enchantmentTier: null === (Ww = dw.enchant) || void 0 === Ww ? void 0 : Ww.tier
      });
      const Sw = sw.slice(-4);
      return ".jpg" === Sw || ".png" === Sw ? (0, od.jsx)(CO, {
        image: sw,
        width: null === xw || void 0 === xw ? void 0 : xw.width
      }) : (0, od.jsx)(Lw.b, {
        name: sw,
        className: "SelectedItemImage",
        style: {
          color: ow
        }
      })
    }

    function CO(ww) {
      let {
        image: dw,
        width: xw
      } = ww;
      const {
        gameNameWithVariation: sw
      } = (0, bs.k)("connectedGame"), Kw = dw.endsWith(".jpg");
      return (0, od.jsx)("img", {
        className: Yx()({
          ShopPixelImage: !Kw
        }),
        style: void 0 === xw ? void 0 : {
          width: `${Kw?1.6*xw:xw}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Ed.Ib)(sw)}/${dw}`,
        alt: dw,
        draggable: !1
      })
    }
    var HO = xw(3081),
      bO = xw(39701),
      mO = xw(2797),
      DO = xw(39892),
      YO = xw(1631),
      tO = xw(2428),
      cO = xw(13647),
      MO = xw(5007),
      nO = xw(5014),
      VO = xw(39898);
    const IO = [{
      threshold: 1e12,
      suffix: "T"
    }, {
      threshold: 1e9,
      suffix: "B"
    }, {
      threshold: 1e6,
      suffix: "M"
    }, {
      threshold: 1e3,
      suffix: "K"
    }];

    function NO(ww) {
      for (const {
          threshold: dw,
          suffix: xw
        }
        of IO)
        if (ww >= dw) {
          const sw = ww / dw;
          return sw >= 100 ? `${Math.floor(sw)}${xw}` : sw >= 10 ? `${sw.toFixed(1).replace(/\.0$/,"")}${xw}` : `${sw.toFixed(2).replace(/\.?0+$/,"")}${xw}`
        } return String(ww)
    }
    var PO = xw(2443);
    const yO = {
        normal: "0.8em",
        big: "1em"
      },
      EO = (0, sw.memo)((function(ww) {
        let {
          item: dw,
          amount: xw = 0,
          size: sw = "normal",
          tier: Kw = null
        } = ww;
        return (0, od.jsx)("div", {
          className: Yx()("SmpSlot", `SmpSlot-${sw}`),
          children: dw && (0, od.jsx)(OO.e, {
            itemName: dw,
            amount: xw > 1 ? xw : 0,
            amountFontSize: yO[sw],
            enchantmentTier: Kw
          })
        })
      }));

    function fO(ww) {
      let {
        enchant: dw
      } = ww;
      const xw = dw ? (0, KO.k)(dw.enchantments) : [];
      return 0 === xw.length ? null : (0, od.jsx)("small", {
        className: "SmpEnchantments",
        children: xw.map((ww => {
          let [xw, sw] = ww;
          return (0, od.jsxs)("span", {
            children: [(0, od.jsx)(mO.c, {
              text: [{
                icon: (0, KO.e)(xw, null === dw || void 0 === dw ? void 0 : dw.enchantmentData)
              }]
            }), (0, KO.g)(xw, sw)]
          }, xw)
        }))
      })
    }

    function JO(ww) {
      let {
        amount: dw,
        exact: xw = !1,
        className: sw
      } = ww;
      return (0, od.jsxs)("span", {
        className: Yx()("SmpGold", sw),
        children: [(0, od.jsx)("span", {
          className: "SmpCoin",
          children: (0, od.jsx)(OO.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), xw ? dw.toLocaleString("en-US") : NO(dw)]
      })
    }

    function pO(ww) {
      let {
        className: dw,
        children: xw
      } = ww;
      return (0, od.jsx)(cx.e, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: dw,
        children: xw
      })
    }

    function TO(ww) {
      let {
        className: dw,
        children: xw,
        ...sw
      } = ww;
      return (0, od.jsx)(cx.e, {
        ...sw,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: dw,
        children: xw
      })
    }

    function UO(ww) {
      let {
        count: dw = 5,
        grid: xw = !1
      } = ww;
      return (0, od.jsx)("div", {
        className: xw ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: dw
        }, ((ww, dw) => (0, od.jsxs)(pO, {
          className: Yx()(xw ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, od.jsx)("div", {
            className: Yx()("SmpSlot", xw ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, od.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, od.jsx)("b", {}), (0, od.jsx)("small", {})]
          }), (0, od.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, dw)))
      })
    }

    function iO(ww) {
      let {
        title: dw,
        children: xw
      } = ww;
      return (0, od.jsxs)(cx.e, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, od.jsx)("b", {
          children: dw
        }), xw && (0, od.jsx)("small", {
          children: xw
        })]
      })
    }

    function aO(ww) {
      let {
        entry: dw
      } = ww;
      return (0, od.jsx)(iO, {
        title: (0, od.jsx)(mO.c, {
          text: dw.item.customTitle
        }),
        children: (0, od.jsx)(mO.c, {
          text: dw.item.description
        })
      })
    }

    function AO(ww) {
      return 0 === ww.options.length ? null : (0, od.jsx)(vv.b, {
        ...ww,
        className: Yx()("SmpChoice", ww.className),
        reselectable: !0
      })
    }

    function jO() {
      return (0, od.jsx)("span", {
        className: "SmpLoader",
        children: (0, od.jsx)(dd.b, {})
      })
    }

    function hO(ww) {
      let {
        value: dw,
        onChange: xw,
        min: Kw = 1,
        max: ow,
        step: vw = 1,
        label: Ow
      } = ww;
      const Ww = (0, sw.useRef)(null),
        Sw = (0, sw.useRef)(dw);
      Sw.current = dw;
      const [Cw, Hw] = (0, sw.useState)(null), bw = ww => Math.max(Kw, Math.min(ow, Math.floor(ww))), mw = ww => {
        const dw = Sw.current,
          sw = "function" === typeof vw ? vw(dw, ww) : vw,
          Kw = bw(dw + sw * ww);
        Sw.current = Kw, xw(Kw)
      };
      (0, sw.useEffect)((() => {
        if (null === Cw) return;
        let ww;
        const dw = () => {
            Hw(null)
          },
          xw = setTimeout((() => {
            ww = setInterval((() => {
              mw(Cw);
              const ww = Sw.current;
              (Cw > 0 ? ww >= ow : ww <= Kw) && dw()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", dw), window.addEventListener("pointercancel", dw), window.addEventListener("blur", dw), () => {
          clearTimeout(xw), clearInterval(ww), window.removeEventListener("pointerup", dw), window.removeEventListener("pointercancel", dw), window.removeEventListener("blur", dw)
        }
      }), [Cw]), (0, sw.useEffect)((() => {
        const ww = Ww.current;
        ww && document.activeElement !== ww && ww.value !== String(dw) && (ww.value = String(dw))
      }), [dw]), (0, sw.useEffect)((() => {
        const ww = Ww.current;
        if (!ww) return;
        const dw = () => {
          ww.value = String(Sw.current)
        };
        return ww.addEventListener("blur", dw), () => {
          ww.removeEventListener("blur", dw)
        }
      }), []);
      const Dw = ww => (0, od.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${ww>0?"More":"Less"} ${Ow}`,
        disabled: ww > 0 ? dw >= ow : dw <= Kw,
        onPointerDown: dw => {
          0 === dw.button && ((0, PO.t)(), mw(ww), Hw(ww))
        },
        onKeyDown: dw => {
          "Enter" !== dw.key && " " !== dw.key || mw(ww)
        },
        onContextMenu: ww => {
          ww.preventDefault()
        },
        children: ww > 0 ? "+" : "\u2212"
      });
      return (0, od.jsxs)("div", {
        className: "SmpStepper",
        children: [Dw(-1), (0, od.jsx)(wd.b, {
          className: "SmpStepperInput",
          domRef: Ww,
          defaultValue: String(dw),
          ariaLabel: Ow,
          type: "text",
          blurOnEnter: !0,
          onValueChange: ww => {
            const dw = ww.replace(/[^\d]/g, "");
            Ww.current && dw !== ww && (Ww.current.value = dw), "" !== dw && xw(bw(Number(dw)))
          }
        }), Dw(1)]
      })
    }

    function qO(ww) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, ww))) - 1))
    }
    var uO = xw(39904),
      rO = xw(821);
    const lO = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    rO.A, Ed.oc.length;
    new Map;
    var kO = xw(6864);

    function QO(ww, dw) {
      var xw;
      return dw && (null === (xw = ww[dw]) || void 0 === xw ? void 0 : xw.smp) || null
    }

    function RO(ww, dw) {
      const xw = [];
      for (const Kw of (0, VO.m)(ww)) {
        var sw;
        const ow = ww[Kw];
        (null === (sw = ow.smp) || void 0 === sw ? void 0 : sw.kind) === dw && xw.push({
          key: Kw,
          item: ow,
          meta: ow.smp
        })
      }
      return xw
    }

    function zO(ww, dw) {
      var xw;
      return null !== (xw = RO(ww, dw)[0]) && void 0 !== xw ? xw : null
    }
    const eO = "50% 0% 50% 0%",
      GO = [{
        divisor: 864e5,
        suffix: "d"
      }, {
        divisor: 36e5,
        suffix: "h"
      }, {
        divisor: 6e4,
        suffix: "m"
      }, {
        divisor: 1e3,
        suffix: "s"
      }];

    function FO(ww) {
      const dw = ww - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: xw,
          suffix: sw
        }
        of GO)
        if (dw >= xw) return `${Math.floor(dw/xw)}${sw}`;
      return "<1s"
    }

    function ZO(ww) {
      const dw = ww.map(sO.f),
        xw = [];
      return dw.forEach(((ww, sw) => {
        const Kw = function(ww) {
            const dw = ww.match(/\d+/);
            return dw ? Number(dw[0]) : 0
          }(ww),
          ow = sw === dw.length - 1;
        (ow || 1 === Kw || 10 === Kw || 100 === Kw) && xw.push({
          label: ww,
          quantity: Kw,
          isAll: ow
        })
      })), xw
    }
    let XO = null;

    function BO(ww, dw) {
      const xw = dw.trim().toLowerCase();
      if (!xw) return [];
      const sw = ww => {
          if (ww === xw) return 0;
          if (ww.startsWith(xw)) return 1;
          const dw = ww.indexOf(xw);
          return -1 === dw ? -1 : 2 + dw
        },
        Kw = [];
      for (const Ow of ww) {
        const ww = [sw(Ow.lowerLabel), sw(Ow.lowerName)].filter((ww => -1 !== ww));
        ww.length && Kw.push({
          item: Ow,
          rank: Math.min(...ww)
        })
      }
      if (Kw.length > 0) return Kw.sort(((ww, dw) => ww.rank - dw.rank)).map((ww => ww.item));
      const ow = [...xw],
        vw = ww => {
          let dw = 0;
          for (const xw of ow) {
            if (dw = ww.indexOf(xw, dw), -1 === dw) return !1;
            dw++
          }
          return !0
        };
      return ww.filter((ww => vw(ww.lowerLabel) || vw(ww.lowerName)))
    }

    function LO(ww, dw) {
      var xw;
      return null !== (xw = null === ww || void 0 === ww ? void 0 : ww[dw]) && void 0 !== xw ? xw : dw
    }

    function gO(ww, dw) {
      const xw = ww.userInput;
      return void 0 !== dw && "dropdown" === (null === xw || void 0 === xw ? void 0 : xw.type) && xw.dropdownOptions.map(sO.f).includes(dw) ? dw : function(ww) {
        const dw = ww.userInput;
        if ("dropdown" !== (null === dw || void 0 === dw ? void 0 : dw.type) || 0 === dw.dropdownOptions.length) return null;
        const xw = dw.dropdownOptions.map(sO.f);
        return dw.initialValue && xw.includes(dw.initialValue) ? dw.initialValue : xw[xw.length - 1]
      }(ww)
    }

    function wW(ww) {
      return void 0 === ww ? "" : JSON.stringify(ww)
    }
    const dW = (0, sw.createContext)(null);

    function xW() {
      return (0, sw.useContext)(dW)
    }
    var sW = xw(4006);
    const KW = (0, sw.memo)((function(ww) {
        let {
          name: dw,
          label: xw,
          onPick: sw
        } = ww;
        return (0, od.jsxs)(TO, {
          className: "SmpCatalogueTile",
          title: xw,
          onClick: () => {
            sw(dw)
          },
          children: [(0, od.jsx)(EO, {
            item: dw,
            size: "big"
          }), (0, od.jsx)("span", {
            children: xw
          })]
        })
      })),
      oW = (0, sw.memo)((function(ww) {
        let {
          items: dw,
          query: xw,
          onPick: Kw
        } = ww;
        const {
          t: ow
        } = (0, Sw.I)(), [vw, Ow] = (0, sw.useState)(new Set), Ww = (0, sw.useMemo)((() => function(ww) {
          const dw = new Map;
          for (const xw of ww) {
            let ww = dw.get(xw.category);
            ww || (ww = [], dw.set(xw.category, ww)), ww.push(xw)
          }
          return [...lO, "other"].filter((ww => dw.has(ww))).map((ww => ({
            category: ww,
            items: dw.get(ww)
          })))
        }(dw)), [dw]), Cw = (0, sw.useMemo)((() => BO(dw, xw).slice(0, 60)), [dw, xw]);
        return xw.trim() ? 0 === Cw.length ? (0, od.jsx)(iO, {
          title: ow("smpShop:noItemsFound", {
            query: xw.trim()
          }),
          children: ow("smpShop:tryShorterName")
        }) : (0, od.jsx)(sW.d, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: eO,
          observerUpdateDeps: [xw],
          children: Cw.map((ww => (0, od.jsx)(KW, {
            name: ww.name,
            label: ww.label,
            onPick: Kw
          }, ww.name)))
        }) : (0, od.jsx)(od.Fragment, {
          children: Ww.map((ww => {
            let {
              category: dw,
              items: xw
            } = ww;
            const sw = vw.has(dw) || xw.length <= 48,
              Ww = sw ? xw : xw.slice(0, 48);
            return (0, od.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, od.jsxs)("h4", {
                children: [ow("other" === dw ? "smpShop:otherItems" : `creativeInventory:${dw}`), !sw && (0, od.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    Ow(new Set([...vw, dw]))
                  },
                  children: ow("smpShop:showAll", {
                    count: xw.length
                  })
                })]
              }), (0, od.jsx)(sW.d, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: eO,
                observerUpdateDeps: [sw],
                children: Ww.map((ww => (0, od.jsx)(KW, {
                  name: ww.name,
                  label: ww.label,
                  onPick: Kw
                }, ww.name)))
              })]
            }, dw)
          }))
        })
      }));

    function vW(ww, dw) {
      const {
        searched: xw,
        shown: Kw,
        searchFor: ow,
        loading: vw
      } = function(ww, dw) {
        var xw;
        const Kw = xW(),
          [ow, vw] = (0, sw.useState)(void 0),
          Ow = (0, sw.useRef)(void 0),
          Ww = (0, sw.useRef)(0),
          Sw = (0, sw.useRef)(void 0),
          Cw = null !== (xw = null === ww || void 0 === ww ? void 0 : ww.meta.item) && void 0 !== xw ? xw : null,
          Hw = !!ww && Kw.isPending(ww.key);
        (0, sw.useEffect)((() => {
          if (!ww || Hw || !dw || void 0 === ow || ow === Cw) return;
          const xw = ow === Ow.current && Kw.gaveUpAt(ww.key) > Ww.current && Sw.current !== ow;
          (ow !== Ow.current || xw) && Kw.act(ww.key, null !== ow && void 0 !== ow ? ow : "*", xw) && (xw && (Sw.current = ow), Ow.current = ow, Ww.current = Date.now())
        }), [ww, Hw, dw, ow, Cw, Kw]);
        const bw = (0, sw.useCallback)((ww => {
            Ow.current = void 0, Sw.current = void 0, vw(ww)
          }), []),
          mw = void 0 !== ow && ow !== Cw && (Hw || Ow.current !== ow);
        return {
          searched: Cw,
          shown: mw ? ow : Cw,
          searchFor: bw,
          loading: mw || Hw || null !== Cw && !dw
        }
      }(ww, dw), Ow = (0, sw.useMemo)((() => function() {
        var ww;
        let dw = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          sw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Kw = `${(0,kO.f)()}\x1f${dw.join("\x1e")}\x1f${xw.join("\x1e")}\x1f${JSON.stringify(sw)}`;
        if ((null === (ww = XO) || void 0 === ww ? void 0 : ww.key) === Kw) return XO.items;
        const ow = new Set(xw),
          vw = new Set,
          Ow = [],
          Ww = (ww, dw) => {
            var xw;
            if (!ww || vw.has(ww) || ow.has(ww)) return;
            vw.add(ww);
            const Kw = null !== (xw = sw[ww]) && void 0 !== xw ? xw : ww;
            Ow.push({
              name: ww,
              label: Kw,
              lowerLabel: Kw.toLowerCase(),
              lowerName: ww.toLowerCase(),
              category: dw
            })
          };
        for (const Cw of (0, uO.creativeItemIds)()) {
          var Sw;
          (0, uO.itemIsDisabled)(Cw, !0, !0, !1) || (0, uO.showOnlyInCreativeSearch)(Cw) || Ww((0, kO.e)(Cw), null !== (Sw = (0, uO.creativeCategoryOf)(Cw)) && void 0 !== Sw ? Sw : "other")
        }
        for (const Cw of dw) Ww(Cw, "other");
        return XO = {
          key: Kw,
          items: Ow
        }, Ow
      }(null === ww || void 0 === ww ? void 0 : ww.meta.extra, null === ww || void 0 === ww ? void 0 : ww.meta.excluded, null === ww || void 0 === ww ? void 0 : ww.meta.names)), [null === ww || void 0 === ww ? void 0 : ww.meta.extra, null === ww || void 0 === ww ? void 0 : ww.meta.excluded, null === ww || void 0 === ww ? void 0 : ww.meta.names]), [Ww, Sw] = (0, sw.useState)(""), [Cw, Hw] = (0, sw.useState)(0), [bw, mw] = (0, sw.useState)("recent"), Dw = (0, sw.useCallback)((ww => {
        Sw(""), Hw((ww => ww + 1)), ow(ww)
      }), [ow]), Yw = "browse" === bw || "" !== Ww.trim();
      return {
        searched: xw,
        shown: Kw,
        searchFor: ow,
        loading: vw,
        catalogue: Ow,
        names: null === ww || void 0 === ww ? void 0 : ww.meta.names,
        query: Ww,
        setQuery: Sw,
        searchBoxKey: Cw,
        pickItem: Dw,
        setView: mw,
        browsing: Yw
      }
    }

    function OW(ww) {
      let {
        browser: dw,
        children: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)(), Kw = xW();
      return (0, od.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, od.jsx)("div", {
          className: "SmpSearch",
          children: (0, od.jsx)(wd.b, {
            className: "SmpSearchInput",
            placeholderText: sw("smpShop:searchPlaceholder"),
            defaultValue: dw.query,
            onValueChange: ww => {
              dw.setQuery(ww), dw.searched && ww.trim() && dw.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const ww = BO(dw.catalogue, dw.query)[0];
              ww ? dw.pickItem(ww.name) : dw.query.trim() && Kw.notify(sw("smpShop:noItemsFound", {
                query: dw.query.trim()
              }))
            }
          }, dw.searchBoxKey)
        }), xw]
      })
    }

    function WW(ww) {
      let {
        browser: dw,
        recentLabel: xw,
        children: sw
      } = ww;
      const {
        t: Kw
      } = (0, Sw.I)();
      return (0, od.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, od.jsx)(AO, {
          options: [{
            value: "recent",
            label: xw
          }, {
            value: "browse",
            label: Kw("smpShop:browseItems")
          }],
          value: dw.browsing ? "browse" : "recent",
          onChange: dw.setView,
          ariaLabel: Kw("smpShop:show")
        }), !dw.browsing && sw]
      })
    }

    function SW(ww) {
      let {
        item: dw,
        names: xw,
        summary: sw,
        onBack: Kw,
        children: ow
      } = ww;
      const {
        t: vw
      } = (0, Sw.I)();
      return (0, od.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, od.jsx)(Bw.c, {
          className: "SmpBackButton",
          onClick: Kw,
          children: vw("general:back")
        }), (0, od.jsx)(EO, {
          item: dw,
          size: "big"
        }), (0, od.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, od.jsx)("b", {
            children: LO(xw, dw)
          }), sw && (0, od.jsx)("small", {
            children: sw
          })]
        }), ow]
      })
    }

    function CW(ww) {
      let {
        browser: dw,
        className: xw,
        action: sw,
        above: Kw,
        list: ow,
        summary: vw,
        recentLabel: Ow,
        listControls: Ww,
        onBack: Sw
      } = ww;
      return (0, od.jsxs)("div", {
        className: Yx()("SmpScreen", xw),
        children: [(0, od.jsx)(OW, {
          browser: dw,
          children: sw
        }), dw.shown && (0, od.jsx)(SW, {
          item: dw.shown,
          names: dw.names,
          summary: !dw.loading && vw,
          onBack: () => {
            null === Sw || void 0 === Sw || Sw(), dw.searchFor(null)
          },
          children: Ww
        }), Kw, dw.shown ? ow : (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)(WW, {
            browser: dw,
            recentLabel: Ow,
            children: Ww
          }), dw.browsing ? (0, od.jsx)(oW, {
            items: dw.catalogue,
            query: dw.query,
            onPick: dw.pickItem
          }) : ow]
        })]
      })
    }

    function HW(ww, dw) {
      const xw = ww.map((ww => {
        let {
          meta: dw
        } = ww;
        return dw.pricePerItem
      }));
      return "min" === dw ? Math.min(...xw) : Math.max(...xw)
    }
    var bW = xw(10946);
    const mW = (0, sw.memo)((function(ww) {
      var dw, xw, sw;
      const {
        t: Kw
      } = (0, Sw.I)(), ow = null === ww.seller, vw = ww.quantity * ww.pricePerItem;
      return (0, od.jsxs)(pO, {
        className: ww.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, od.jsx)(EO, {
          item: ww.item,
          amount: ww.quantity,
          size: ww.grid ? "big" : "normal",
          tier: null !== (dw = null === (xw = ww.enchant) || void 0 === xw ? void 0 : xw.tier) && void 0 !== dw ? dw : null
        }), (0, od.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, od.jsx)("b", {
            children: (0, od.jsx)(mO.c, {
              text: null !== (sw = ww.title) && void 0 !== sw ? sw : `${ww.quantity}x ${ww.item}`
            })
          }), (0, od.jsx)(fO, {
            enchant: ww.enchant
          }), (0, od.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, od.jsx)("span", {
              children: ow ? Kw("smpShop:you") : (0, od.jsx)(mO.c, {
                text: [{
                  entityName: ww.seller
                }]
              })
            }), (0, od.jsx)("span", {
              children: Kw("smpShop:timeLeft", {
                time: FO(ww.expiresAt)
              })
            })]
          })]
        }), (0, od.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, od.jsx)(JO, {
            amount: ww.pricePerItem
          }), (0, od.jsx)("small", {
            children: Kw("smpShop:each")
          })]
        }), (0, od.jsx)(Bw.f, {
          className: "SmpBuyButton",
          disabled: ow || !ww.canAfford && !ww.busy,
          loading: ww.busy,
          onClick: () => {
            ww.onBuy(ww.itemKey)
          },
          children: ow ? Kw("smpShop:yours") : (0, od.jsx)(JO, {
            amount: vw
          })
        })]
      })
    }));

    function DW(ww) {
      let {
        view: dw,
        onChange: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return (0, od.jsx)(vv.b, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: sw("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, od.jsx)(Lw.b, {
            name: "list"
          }),
          ariaLabel: sw("smpShop:listView")
        }, {
          value: "grid",
          label: (0, od.jsx)(Lw.b, {
            name: "grid-2"
          }),
          ariaLabel: sw("smpShop:gridView")
        }],
        value: dw,
        onChange: xw
      })
    }

    function YW(ww) {
      let {
        entries: dw,
        view: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)(), Kw = xW(), ow = "grid" === xw;
      return (0, od.jsxs)(od.Fragment, {
        children: [!ow && (0, od.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, od.jsx)("span", {}), (0, od.jsx)("span", {
            children: sw("smpShop:columnItem")
          }), (0, od.jsx)("span", {
            children: sw("smpShop:columnPriceEach")
          }), (0, od.jsx)("span", {
            children: sw("smpShop:columnTotal")
          })]
        }), (0, od.jsx)(sW.d, {
          lazyLoadedClassName: ow ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: eO,
          observerUpdateDeps: [dw.length],
          children: dw.map((ww => {
            let {
              key: dw,
              item: xw,
              meta: sw
            } = ww;
            const vw = sw.quantity * sw.pricePerItem;
            return (0, od.jsx)(mW, {
              itemKey: dw,
              item: sw.item,
              title: xw.customTitle,
              quantity: sw.quantity,
              pricePerItem: sw.pricePerItem,
              seller: sw.seller,
              expiresAt: sw.expiresAt,
              enchant: xw.enchant,
              busy: Kw.isPending(dw) || null !== sw.seller && !1 === xw.canBuy,
              canAfford: Kw.canAfford(xw, vw),
              grid: ow,
              onBuy: Kw.act
            }, dw)
          }))
        }, xw)]
      })
    }
    const tW = [1, 10, 100],
      cW = [1, 10, 100, 999];

    function MW(ww) {
      var dw, xw, Kw, ow, vw, Ow, Ww, Cw, Hw, bw;
      const {
        t: mw
      } = (0, Sw.I)(), Dw = xW(), {
        creator: Yw,
        mode: tw
      } = ww, [Mw, nw] = (0, sw.useState)(null !== (dw = null === Yw || void 0 === Yw ? void 0 : Yw.meta.item) && void 0 !== dw ? dw : null), [Vw, Iw] = (0, sw.useState)(1), [Nw, Pw] = (0, sw.useState)(0), [yw, Ew] = (0, sw.useState)(""), [fw, Jw] = (0, sw.useState)(0), pw = (0, sw.useRef)(Mw), Tw = (0, sw.useRef)(!1), [Uw, iw] = (0, sw.useState)(!1), aw = null !== (xw = null === Yw || void 0 === Yw ? void 0 : Yw.meta.item) && void 0 !== xw ? xw : null, Aw = null !== (Kw = null === Yw || void 0 === Yw ? void 0 : Yw.meta.owned) && void 0 !== Kw ? Kw : 0;
      (0, sw.useEffect)((() => {
        ww.searching || null === aw || aw === pw.current || (pw.current = aw, Tw.current = !1, nw(aw), Pw(0), Iw("list" === tw ? Math.max(1, Aw) : 1))
      }), [aw, ww.searching]);
      const jw = !!Yw && !!Mw && Yw.meta.item === Mw,
        hw = jw ? Yw.meta.owned : null !== (ow = null === (vw = ww.inventory) || void 0 === vw || null === (Ow = vw.find((ww => ww.item === Mw))) || void 0 === Ow ? void 0 : Ow.quantity) && void 0 !== ow ? ow : 0,
        qw = "list" === tw ? Math.max(1, hw) : 45954,
        uw = null !== (Ww = ww.prices[0]) && void 0 !== Ww ? Ww : null,
        rw = ww.prices.length ? Math.round(ww.prices.reduce(((ww, dw) => ww + dw), 0) / ww.prices.length) : null,
        lw = null === (Cw = ww.inventory) || void 0 === Cw || null === (Hw = Cw.find((ww => ww.item === Mw))) || void 0 === Hw ? void 0 : Hw.sellPrice;
      (0, sw.useEffect)((() => {
        var ww;
        jw && (Iw((ww => "list" === tw ? Math.min(Math.max(1, ww), Math.max(1, hw)) : ww)), Tw.current || Pw(null !== (ww = null !== uw && void 0 !== uw ? uw : rw) && void 0 !== ww ? ww : Math.max(1, null !== lw && void 0 !== lw ? lw : 1)))
      }), [jw, hw, Mw, uw, rw]);
      const kw = ww => {
          Tw.current = !0, Pw(ww)
        },
        Qw = dw => {
          var xw, sw, Kw;
          pw.current = dw, Tw.current = !1, iw(!1), Ew(""), Jw((ww => ww + 1)), nw(dw), Pw(0), Iw("list" === tw && null !== (xw = null === (sw = ww.inventory) || void 0 === sw || null === (Kw = sw.find((ww => ww.item === dw))) || void 0 === Kw ? void 0 : Kw.quantity) && void 0 !== xw ? xw : 1), (null === Yw || void 0 === Yw ? void 0 : Yw.meta.item) !== dw && ww.onPickItem(dw)
        },
        Rw = Vw * Nw,
        zw = "list" === tw && null !== Yw && void 0 !== Yw && Yw.meta.fee ? function(ww, dw) {
          const xw = Math.max(0, dw - ww.taxFreeAllowance);
          return Math.ceil(Math.round(xw * ww.rate * 1e6) / 1e6)
        }(Yw.meta.fee, Rw) : 0,
        ew = !!Yw && Dw.isPending(Yw.key),
        Gw = jw && !ww.searching && Vw >= 1 && Nw >= 1 && ("order" === tw || hw >= Vw) && !ew,
        Fw = !!Mw && !jw && !ww.searching && Vw >= 1 && Nw >= 1,
        Zw = () => {
          Gw ? Dw.act(Yw.key, `${Vw}|${Nw}`) : Fw && (ww.onPickItem(Mw), iw(!0))
        };
      (0, sw.useEffect)((() => {
        Uw && jw && !ww.searching && (iw(!1), Zw())
      }), [Uw, jw, ww.searching]);
      const Xw = !!Mw && !jw && (ww.searching || Uw),
        gw = Mw ? LO(ww.names, Mw) : "",
        dd = (0, sw.useMemo)((() => BO(ww.catalogue, yw).slice(0, 8)), [ww.catalogue, yw]),
        xd = ("list" === tw ? tW.filter((ww => ww < hw)) : cW).map((ww => ({
          value: ww,
          label: String(ww)
        })));
      "list" === tw && hw > 0 && xd.push({
        value: hw,
        label: mw("smpShop:all", {
          count: hw
        })
      });
      const sd = [];
      return null !== uw && (uw > 1 && sd.push({
        value: uw - 1,
        label: mw("smpShop:undercut", {
          price: NO(uw - 1)
        })
      }), sd.push({
        value: uw,
        label: mw("smpShop:lowest", {
          price: NO(uw)
        })
      })), null !== rw && rw !== uw && sd.push({
        value: rw,
        label: mw("smpShop:average", {
          price: NO(rw)
        })
      }), (0, od.jsxs)(cx.e, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, od.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, od.jsx)("b", {
            children: mw("list" === tw ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, od.jsx)(TO, {
            className: "SmpIconButton",
            "aria-label": mw("smpShop:close"),
            onClick: ww.onClose,
            children: (0, od.jsx)(Lw.b, {
              name: "xmark"
            })
          })]
        }), "list" === tw && (0, od.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (bw = ww.inventory) && void 0 !== bw && bw.length ? ww.inventory.map((ww => {
            let {
              item: dw,
              quantity: xw
            } = ww;
            return (0, od.jsx)(TO, {
              title: dw,
              className: Yx()("SmpPickerSlot", {
                SmpPickerSlotOn: dw === Mw
              }),
              onClick: () => {
                Qw(dw)
              },
              children: (0, od.jsx)(EO, {
                item: dw,
                amount: xw
              })
            }, dw)
          })) : (0, od.jsx)("span", {
            className: "SmpMuted",
            children: mw("smpShop:nothingToList")
          })
        }), ("list" === tw || !Mw) && (0, od.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, od.jsx)(wd.b, {
            className: "SmpSearchInput",
            placeholderText: mw("list" === tw ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: yw,
            onValueChange: Ew,
            blurOnEnter: !0,
            onEnter: () => {
              dd[0] && Qw(dd[0].name)
            }
          }, fw), dd.length > 0 && (0, od.jsx)("div", {
            className: "SmpPicker",
            children: dd.map((ww => {
              let {
                name: dw
              } = ww;
              return (0, od.jsx)(TO, {
                title: dw,
                className: Yx()("SmpPickerSlot", {
                  SmpPickerSlotOn: dw === Mw
                }),
                onClick: () => {
                  Qw(dw)
                },
                children: (0, od.jsx)(EO, {
                  item: dw
                })
              }, dw)
            }))
          })]
        }), Mw && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsxs)("div", {
            className: "SmpPickedName",
            children: [gw, Xw && (0, od.jsx)(jO, {})]
          }), (0, od.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, od.jsxs)("div", {
              className: "SmpField",
              children: [(0, od.jsxs)("span", {
                children: [mw("smpShop:quantity"), "list" === tw && jw && (0, od.jsx)("small", {
                  children: mw("smpShop:youHave", {
                    count: hw
                  })
                })]
              }), (0, od.jsx)(hO, {
                value: Vw,
                onChange: Iw,
                max: qw,
                label: mw("smpShop:quantity")
              }), (0, od.jsx)(AO, {
                options: xd,
                value: Vw,
                onChange: Iw,
                ariaLabel: mw("smpShop:quantity")
              })]
            }), (0, od.jsxs)("div", {
              className: "SmpField",
              children: [(0, od.jsx)("span", {
                children: mw("smpShop:pricePerItem")
              }), (0, od.jsx)(hO, {
                value: Math.max(1, Nw),
                onChange: kw,
                max: 9999999,
                step: qO,
                label: mw("smpShop:pricePerItem")
              }), (0, od.jsx)(AO, {
                options: sd,
                value: Nw,
                onChange: kw,
                ariaLabel: mw("smpShop:pricePerItem")
              })]
            })]
          }), "list" === tw && (0, od.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, od.jsxs)("span", {
              children: [mw("smpShop:youGet"), " ", (0, od.jsx)(JO, {
                amount: Math.max(0, Rw - zw),
                exact: !0
              })]
            }), (0, od.jsx)("small", {
              children: zw > 0 ? mw("smpShop:listingFee", {
                fee: zw.toLocaleString("en-US")
              }) : mw("smpShop:listingRules")
            })]
          }), (0, od.jsx)(Bw.r, {
            className: "SmpSubmit",
            disabled: !Gw && !Fw && !ew,
            loading: ew || Xw || jw && ww.searching,
            onClick: Zw,
            children: "list" === tw ? mw("smpShop:listButton", {
              count: Vw,
              item: gw
            }) : (0, od.jsxs)(od.Fragment, {
              children: [mw("smpShop:orderButton", {
                count: Vw,
                item: gw
              }), " ", Nw >= 1 && (0, od.jsx)(JO, {
                amount: Rw
              })]
            })
          })]
        })]
      })
    }

    function nW() {
      var ww;
      const {
        t: dw
      } = (0, Sw.I)(), xw = xW(), Kw = null === (ww = xw.shopInfo[xw.categoryKey]) || void 0 === ww ? void 0 : ww.items, ow = zO(Kw, "search"), vw = zO(Kw, "creator"), Ow = RO(Kw, "enchantedCreator"), Ww = RO(Kw, "listing"), Cw = zO(Kw, "empty"), Hw = vW(ow, Ww.length > 0 || null !== Cw), {
        searched: bw,
        shown: mw,
        loading: Dw
      } = Hw, [Yw, tw] = (0, sw.useState)(!1), [Mw, nw] = function() {
        const [ww, dw] = (0, bW.c)("smpMarketView", "list");
        return ["grid" === ww ? "grid" : "list", dw]
      }(), Vw = "grid" === Mw, Iw = (0, sw.useMemo)((() => Ww.filter((ww => {
        let {
          meta: dw
        } = ww;
        return null !== dw.seller && dw.item === bw
      })).map((ww => {
        let {
          meta: dw
        } = ww;
        return dw.pricePerItem
      })).sort(((ww, dw) => ww - dw))), [Ww, bw]), Nw = (0, sw.useMemo)((() => {
        const ww = new Set(Hw.catalogue.map((ww => {
          let {
            name: dw
          } = ww;
          return dw
        })));
        return function(ww) {
          for (const dw in ww)
            if ("sell" === ww[dw].smp) return RO(ww[dw].items, "sell").filter((ww => {
              let {
                item: dw
              } = ww;
              return !dw.enchant
            })).map((ww => {
              let {
                meta: dw
              } = ww;
              return {
                item: dw.item,
                quantity: dw.quantity,
                sellPrice: dw.pricePerItem
              }
            }));
          return []
        }(xw.shopInfo).filter((dw => {
          let {
            item: xw
          } = dw;
          return ww.has(xw)
        }))
      }), [xw.shopInfo, Hw.catalogue]);
      return (0, od.jsx)(CW, {
        browser: Hw,
        className: "SmpMarketTab",
        recentLabel: dw("smpShop:recentlyListed"),
        action: (0, od.jsx)(Bw.r, {
          className: "SmpSellButton",
          onClick: () => {
            tw((ww => !ww))
          },
          children: dw("smpShop:sell")
        }),
        above: Yw && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)(MW, {
            mode: "list",
            creator: vw,
            inventory: Nw,
            catalogue: Hw.catalogue,
            names: Hw.names,
            searching: Dw,
            prices: Iw,
            onPickItem: Hw.searchFor,
            onClose: () => {
              tw(!1)
            }
          }), Ow.length > 0 && (0, od.jsx)(VW, {
            entries: Ow
          })]
        }),
        listControls: (0, od.jsx)(DW, {
          view: Mw,
          onChange: nw
        }),
        summary: mw && (Ww.length > 0 ? dw(1 === Ww.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Ww.length,
          price: NO(HW(Ww, "min"))
        }) : dw("smpShop:noOneSelling", {
          item: LO(Hw.names, mw)
        })),
        list: Dw ? (0, od.jsx)(UO, {
          grid: Vw
        }) : Ww.length > 0 ? (0, od.jsx)(YW, {
          entries: Ww,
          view: Mw
        }) : Cw ? (0, od.jsx)(aO, {
          entry: Cw
        }) : (0, od.jsx)(UO, {
          count: 3,
          grid: Vw
        })
      })
    }

    function VW(ww) {
      let {
        entries: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), Kw = xW(), [ow, vw] = (0, sw.useState)({});
      return (0, od.jsx)("div", {
        className: "SmpList",
        children: dw.map((ww => {
          var dw, sw, Ow;
          let {
            key: Ww,
            item: Sw,
            meta: Cw
          } = ww;
          const Hw = null !== (dw = ow[Ww]) && void 0 !== dw ? dw : 1;
          return (0, od.jsxs)(pO, {
            className: "SmpRow",
            children: [(0, od.jsx)(EO, {
              item: Cw.item,
              amount: Cw.quantity,
              tier: null !== (sw = null === (Ow = Sw.enchant) || void 0 === Ow ? void 0 : Ow.tier) && void 0 !== sw ? sw : null
            }), (0, od.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, od.jsx)("b", {
                children: (0, od.jsx)(mO.c, {
                  text: Sw.customTitle
                })
              }), (0, od.jsx)(fO, {
                enchant: Sw.enchant
              })]
            }), (0, od.jsx)(hO, {
              value: Hw,
              onChange: ww => {
                vw({
                  ...ow,
                  [Ww]: ww
                })
              },
              max: 9999999,
              step: qO,
              label: xw("smpShop:pricePerItem")
            }), (0, od.jsxs)(Bw.r, {
              loading: Kw.isPending(Ww),
              onClick: () => {
                Kw.act(Ww, String(Hw))
              },
              children: [xw("smpShop:list"), " ", (0, od.jsx)(JO, {
                amount: Hw
              })]
            })]
          }, Ww)
        }))
      })
    }
    const IW = (0, sw.memo)((function(ww) {
      let {
        itemKey: dw,
        item: xw,
        quantity: sw,
        pricePerItem: Kw,
        tier: ow,
        selected: vw,
        onSelect: Ow
      } = ww;
      return (0, od.jsxs)(TO, {
        className: Yx()("SmpInventorySlot", {
          SmpInventorySlotOn: vw
        }),
        title: xw,
        onClick: () => {
          Ow(dw)
        },
        children: [(0, od.jsx)(EO, {
          item: xw,
          amount: sw,
          tier: ow
        }), (0, od.jsx)(JO, {
          amount: Kw
        })]
      })
    }));

    function NW() {
      var ww;
      const {
        t: dw
      } = (0, Sw.I)(), xw = xW(), Kw = null === (ww = xw.shopInfo[xw.categoryKey]) || void 0 === ww ? void 0 : ww.items, ow = RO(Kw, "sell"), vw = zO(Kw, "empty"), [Ow, Ww] = (0, sw.useState)(null), [Cw, Hw] = (0, sw.useState)({}), bw = ow.find((ww => {
        let {
          key: dw
        } = ww;
        return dw === Ow
      }));
      return 0 === ow.length ? (0, od.jsx)("div", {
        className: "SmpScreen",
        children: (0, od.jsx)(iO, {
          title: vw ? (0, od.jsx)(mO.c, {
            text: vw.item.customTitle
          }) : dw("smpShop:nothingToSell"),
          children: vw && (0, od.jsx)(mO.c, {
            text: vw.item.description
          })
        })
      }) : (0, od.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, od.jsx)("div", {
          className: "SmpInventoryGrid",
          children: ow.map((ww => {
            var dw, xw;
            let {
              key: sw,
              item: Kw,
              meta: ow
            } = ww;
            return (0, od.jsx)(IW, {
              itemKey: sw,
              item: ow.item,
              quantity: ow.quantity,
              pricePerItem: ow.pricePerItem,
              tier: null !== (dw = null === (xw = Kw.enchant) || void 0 === xw ? void 0 : xw.tier) && void 0 !== dw ? dw : null,
              selected: sw === Ow,
              onSelect: Ww
            }, sw)
          }))
        }), (0, od.jsx)(cx.e, {
          level: 3,
          surface: "panel",
          className: Yx()("SmpSellBar", {
            SmpSellBarIdle: !bw
          }),
          children: bw ? (0, od.jsx)(PW, {
            entry: bw,
            choice: gO(bw.item, Cw[bw.key]),
            onChoose: ww => {
              Hw({
                ...Cw,
                [bw.key]: ww
              })
            }
          }) : (0, od.jsx)("span", {
            className: "SmpMuted",
            children: dw("smpShop:tapToSell")
          })
        })]
      })
    }

    function PW(ww) {
      var dw, xw, sw, Kw;
      let {
        entry: ow,
        choice: vw,
        onChoose: Ow
      } = ww;
      const {
        t: Ww
      } = (0, Sw.I)(), Cw = xW(), {
        key: Hw,
        item: bw,
        meta: mw
      } = ow, Dw = ZO("dropdown" === (null === (dw = bw.userInput) || void 0 === dw ? void 0 : dw.type) ? bw.userInput.dropdownOptions : []), Yw = null === vw ? 0 : -(0, sO.d)(bw, vw);
      return (0, od.jsxs)(od.Fragment, {
        children: [(0, od.jsx)(EO, {
          item: mw.item,
          amount: mw.quantity,
          tier: null !== (xw = null === (sw = bw.enchant) || void 0 === sw ? void 0 : sw.tier) && void 0 !== xw ? xw : null
        }), (0, od.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, od.jsx)("b", {
            children: (0, od.jsx)(mO.c, {
              text: null !== (Kw = bw.customTitle) && void 0 !== Kw ? Kw : mw.item
            })
          }), (0, od.jsx)(fO, {
            enchant: bw.enchant
          }), (0, od.jsx)("small", {
            children: Ww("smpShop:sellEach", {
              count: mw.quantity
            })
          })]
        }), (0, od.jsx)(AO, {
          options: Dw.map((ww => {
            let {
              label: dw,
              quantity: xw,
              isAll: sw
            } = ww;
            return {
              value: dw,
              label: sw ? Ww("smpShop:all", {
                count: xw
              }) : String(xw)
            }
          })),
          value: vw,
          onChange: Ow,
          ariaLabel: Ww("smpShop:quantity")
        }), (0, od.jsxs)(Bw.r, {
          loading: Cw.isPending(Hw),
          disabled: null === vw,
          onClick: () => {
            Cw.act(Hw, vw)
          },
          children: [Ww("smpShop:sellButton"), " ", (0, od.jsx)(JO, {
            amount: Yw
          })]
        })]
      })
    }
    var yW = xw(4805),
      EW = xw(3016),
      fW = xw(2905),
      JW = xw(4803);

    function pW(ww) {
      let {
        count: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), sw = (0, ow.b)().userContext.getPlayerRanks().includes(fd.g.rank), Kw = (0, fW.h)(), vw = sw ? yW.i : yW.c;
      return (0, od.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [xw(dw > vw ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: dw,
          limit: vw
        }), !sw && Kw && (0, od.jsxs)(TO, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, JW.o)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, od.jsx)(EW.e, {}), " ", xw("smpShop:hyperRankUpTo", {
            count: yW.i
          })]
        })]
      })
    }

    function TW() {
      var ww;
      const {
        t: dw
      } = (0, Sw.I)(), xw = xW(), sw = null === (ww = xw.shopInfo[xw.categoryKey]) || void 0 === ww ? void 0 : ww.items, Kw = RO(sw, "collect"), ow = RO(sw, "myListing"), vw = (ww, dw) => xw.isPending(ww) || !1 === dw.canBuy;
      return (0, od.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, od.jsx)("h3", {
          className: "SmpSectionTitle",
          children: dw("smpShop:readyToCollect")
        }), Kw.length > 0 ? (0, od.jsx)("div", {
          className: "SmpList",
          children: Kw.map((ww => {
            var sw, Kw;
            let {
              key: ow,
              item: Ow,
              meta: Ww
            } = ww;
            return (0, od.jsxs)(pO, {
              className: "SmpRow",
              children: [(0, od.jsx)(EO, {
                item: "sold" === Ww.type ? "Gold Coin" : Ww.item,
                amount: "sold" === Ww.type ? 0 : Ww.quantity,
                tier: null !== (sw = null === (Kw = Ow.enchant) || void 0 === Kw ? void 0 : Kw.tier) && void 0 !== sw ? sw : null
              }), (0, od.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, od.jsx)("b", {
                  children: (0, od.jsx)(mO.c, {
                    text: Ow.customTitle
                  })
                }), (0, od.jsx)(fO, {
                  enchant: Ow.enchant
                }), (0, od.jsx)("small", {
                  children: (0, od.jsx)(mO.c, {
                    text: Ow.description
                  })
                })]
              }), (0, od.jsx)(Bw.m, {
                loading: vw(ow, Ow),
                onClick: () => {
                  xw.act(ow)
                },
                children: dw("smpShop:collect")
              })]
            }, ow)
          }))
        }) : (0, od.jsx)(iO, {
          title: dw("smpShop:nothingToCollect"),
          children: dw("smpShop:nothingToCollectHint")
        }), (0, od.jsx)(pW, {
          count: ow.length
        }), ow.length > 0 ? (0, od.jsx)("div", {
          className: "SmpList",
          children: ow.map((ww => {
            var sw, Kw;
            let {
              key: ow,
              item: Ow,
              meta: Ww
            } = ww;
            return (0, od.jsxs)(pO, {
              className: "SmpRow",
              children: [(0, od.jsx)(EO, {
                item: Ww.item,
                amount: Ww.quantity,
                tier: null !== (sw = null === (Kw = Ow.enchant) || void 0 === Kw ? void 0 : Kw.tier) && void 0 !== sw ? sw : null
              }), (0, od.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, od.jsx)("b", {
                  children: (0, od.jsx)(mO.c, {
                    text: Ow.customTitle
                  })
                }), (0, od.jsx)(fO, {
                  enchant: Ow.enchant
                }), (0, od.jsx)("small", {
                  children: dw("smpShop:timeLeft", {
                    time: FO(Ww.expiresAt)
                  })
                })]
              }), (0, od.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, od.jsx)(JO, {
                  amount: Ww.pricePerItem
                }), (0, od.jsx)("small", {
                  children: dw("smpShop:each")
                })]
              }), (0, od.jsx)(Bw.P, {
                loading: vw(ow, Ow),
                onClick: () => {
                  xw.act(ow)
                },
                children: dw("smpShop:cancel")
              })]
            }, ow)
          }))
        }) : (0, od.jsx)(iO, {
          title: dw("smpShop:noActiveListings"),
          children: dw("smpShop:noActiveListingsHint")
        })]
      })
    }

    function UW(ww) {
      let {
        done: dw,
        of: xw
      } = ww;
      return (0, od.jsx)("span", {
        className: "SmpProgress",
        children: (0, od.jsx)("i", {
          style: {
            width: `${Math.min(100,dw/Math.max(1,xw)*100)}%`
          }
        })
      })
    }

    function iW(ww) {
      var dw, xw, sw;
      let {
        entry: Kw,
        choice: ow,
        onChoose: vw
      } = ww;
      const {
        t: Ow
      } = (0, Sw.I)(), Ww = xW(), {
        key: Cw,
        item: Hw,
        meta: bw
      } = Kw, mw = "dropdown" === (null === (dw = Hw.userInput) || void 0 === dw ? void 0 : dw.type) ? Hw.userInput.dropdownOptions : [], Dw = !0 === bw.processing, Yw = null !== bw.creator && (bw.owned > 0 || Dw), tw = Yw && bw.owned > 0 ? ZO(mw) : [], Mw = null === ow ? 0 : null !== (xw = null === (sw = tw.find((ww => ww.label === ow))) || void 0 === sw ? void 0 : sw.quantity) && void 0 !== xw ? xw : 0;
      return (0, od.jsxs)(pO, {
        className: "SmpRow SmpOrderRow",
        children: [(0, od.jsx)(EO, {
          item: bw.item
        }), (0, od.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, od.jsx)("b", {
            children: (0, od.jsx)(mO.c, {
              text: Hw.customTitle
            })
          }), (0, od.jsxs)("small", {
            children: [(0, od.jsx)(JO, {
              amount: bw.pricePerItem
            }), " ", Ow("smpShop:each"), " \xb7", " ", null === bw.creator ? Ow("smpShop:you") : (0, od.jsx)(mO.c, {
              text: [{
                entityName: bw.creator
              }]
            })]
          }), (0, od.jsx)(UW, {
            done: bw.delivered,
            of: bw.wanted
          })]
        }), Yw ? (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)(AO, {
            options: tw.map((ww => {
              let {
                label: dw,
                quantity: xw,
                isAll: sw
              } = ww;
              return {
                value: dw,
                label: sw ? Ow("smpShop:max", {
                  count: xw
                }) : String(xw)
              }
            })),
            value: ow,
            onChange: vw,
            ariaLabel: Ow("smpShop:quantity")
          }), (0, od.jsxs)(Bw.r, {
            loading: Ww.isPending(Cw) || Dw,
            disabled: null === ow,
            onClick: () => {
              Ww.act(Cw, ow)
            },
            children: [Ow("smpShop:deliver"), " ", (0, od.jsx)(JO, {
              amount: Mw * bw.pricePerItem
            })]
          })]
        }) : (0, od.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === bw.creator ? Ow("smpShop:yourOrder") : Ow("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function aW() {
      var ww;
      const {
        t: dw
      } = (0, Sw.I)(), xw = xW(), Kw = null === (ww = xw.shopInfo[xw.categoryKey]) || void 0 === ww ? void 0 : ww.items, ow = zO(Kw, "search"), vw = zO(Kw, "creator"), Ow = RO(Kw, "order"), Ww = zO(Kw, "empty"), Cw = vW(ow, Ow.length > 0 || null !== Ww), [Hw, bw] = (0, sw.useState)(!1), [mw, Dw] = (0, sw.useState)({});
      return (0, od.jsx)(CW, {
        browser: Cw,
        recentLabel: dw("smpShop:recentOrders"),
        action: (0, od.jsx)(Bw.r, {
          onClick: () => {
            bw((ww => !ww))
          },
          children: dw("smpShop:createOrder")
        }),
        above: Hw && (0, od.jsx)(MW, {
          mode: "order",
          creator: vw,
          catalogue: Cw.catalogue,
          names: Cw.names,
          searching: Cw.loading,
          prices: [],
          onPickItem: Cw.searchFor,
          onClose: () => {
            bw(!1)
          }
        }),
        onBack: () => {
          bw(!1)
        },
        summary: Ow.length > 0 && dw(1 === Ow.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: Ow.length,
          price: NO(HW(Ow, "max"))
        }),
        list: Cw.loading ? (0, od.jsx)(UO, {}) : Ow.length > 0 ? (0, od.jsx)(sW.d, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: eO,
          observerUpdateDeps: [Ow.length],
          children: Ow.map((ww => (0, od.jsx)(iW, {
            entry: ww,
            choice: gO(ww.item, mw[ww.key]),
            onChoose: dw => {
              Dw({
                ...mw,
                [ww.key]: dw
              })
            }
          }, ww.key)))
        }) : Ww ? (0, od.jsx)(aO, {
          entry: Ww
        }) : (0, od.jsx)(UO, {
          count: 3
        })
      })
    }

    function AW() {
      var ww;
      const {
        t: dw
      } = (0, Sw.I)(), xw = xW(), sw = RO(null === (ww = xw.shopInfo[xw.categoryKey]) || void 0 === ww ? void 0 : ww.items, "myOrder");
      return 0 === sw.length ? (0, od.jsx)("div", {
        className: "SmpScreen",
        children: (0, od.jsx)(iO, {
          title: dw("smpShop:noOrders"),
          children: dw("smpShop:noOrdersHint")
        })
      }) : (0, od.jsx)("div", {
        className: "SmpScreen",
        children: (0, od.jsx)("div", {
          className: "SmpList",
          children: sw.map((ww => {
            let {
              key: sw,
              item: Kw,
              meta: ow
            } = ww;
            const vw = xw.isPending(sw) || !1 === Kw.canBuy;
            return (0, od.jsxs)(pO, {
              className: "SmpRow",
              children: [(0, od.jsx)(EO, {
                item: ow.item,
                amount: ow.collectable
              }), (0, od.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, od.jsx)("b", {
                  children: (0, od.jsx)(mO.c, {
                    text: Kw.customTitle
                  })
                }), (0, od.jsxs)("small", {
                  children: [(0, od.jsx)(JO, {
                    amount: ow.pricePerItem
                  }), " ", dw("smpShop:each"), ow.collectable > 0 && ` \xb7 ${dw("smpShop:readyCount",{count:ow.collectable})}`]
                }), (0, od.jsx)(UW, {
                  done: ow.delivered,
                  of: ow.wanted
                })]
              }), ow.collectable > 0 ? (0, od.jsx)(Bw.m, {
                loading: vw,
                onClick: () => {
                  xw.act(sw)
                },
                children: dw("smpShop:collectCount", {
                  count: ow.collectable
                })
              }) : (0, od.jsx)(Bw.P, {
                loading: vw,
                onClick: () => {
                  xw.act(sw)
                },
                children: dw("smpShop:cancel")
              })]
            }, sw)
          }))
        })
      })
    }
    const jW = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      hW = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function qW(ww, dw) {
      let xw = !1;
      const sw = {};
      for (const Kw in ww) dw(Kw, ww[Kw]) ? sw[Kw] = ww[Kw] : xw = !0;
      return xw ? sw : ww
    }

    function uW(ww) {
      var dw, xw, Kw, ow;
      const {
        show: vw,
        shopInfo: Ow,
        selectedCategoryKey: Ww
      } = ww, {
        t: Cw
      } = (0, Sw.I)(), Hw = null !== Ww && void 0 !== Ww ? Ww : "", bw = QO(Ow, Hw), mw = null === (dw = Ow[Hw]) || void 0 === dw ? void 0 : dw.items, Dw = null !== bw, [Yw, tw] = (0, sw.useState)({}), [Mw, nw] = (0, sw.useState)([]), [Vw, Iw] = (0, sw.useState)(!1), [Nw, Pw] = (0, sw.useState)(null), [, yw] = (0, sw.useState)(0), Ew = (0, sw.useRef)(0), fw = (0, sw.useRef)({}), Jw = (0, sw.useRef)({
        items: mw,
        pending: Yw,
        shopInfo: Ow,
        active: Dw,
        show: vw,
        canAfford: ww.canAfford,
        buy: ww.buy
      });
      Jw.current = {
        items: mw,
        pending: Yw,
        shopInfo: Ow,
        active: Dw,
        show: vw,
        canAfford: ww.canAfford,
        buy: ww.buy
      };
      const pw = (0, sw.useCallback)((ww => {
        Ew.current++;
        const dw = Ew.current;
        nw((xw => [{
          id: dw,
          text: ww
        }, ...xw].slice(0, 8))), Pw(dw)
      }), []);
      (0, sw.useEffect)((() => {
        if (null === Nw) return;
        const ww = setTimeout((() => {
          Pw(null)
        }), VO.d);
        return () => {
          clearTimeout(ww)
        }
      }), [Nw]), (0, sw.useEffect)((() => {
        const dw = ww.message;
        if (!dw) return;
        const {
          shopInfo: xw,
          active: sw,
          items: Kw
        } = Jw.current, ow = null !== dw.categoryKey ? null !== QO(xw, dw.categoryKey) : sw;
        (ow || sw) && pw(dw.text), ow && tw((ww => qW(ww, (ww => {
          var dw, xw;
          return !jW.has(null === Kw || void 0 === Kw || null === (dw = Kw[ww]) || void 0 === dw || null === (xw = dw.smp) || void 0 === xw ? void 0 : xw.kind)
        }))))
      }), [ww.message, pw]), (0, sw.useEffect)((() => {
        tw((ww => qW(ww, ((ww, dw) => wW(null === mw || void 0 === mw ? void 0 : mw[ww]) === dw.snapshot))))
      }), [Ow, mw]);
      const Tw = Object.keys(Yw).length > 0;
      (0, sw.useEffect)((() => {
        if (!Tw) return;
        const ww = setInterval((() => {
          const {
            pending: ww,
            items: dw,
            show: xw
          } = Jw.current;
          if (!xw) return;
          yw((ww => ww + 1));
          const sw = Date.now(),
            Kw = Object.keys(ww).filter((xw => sw - ww[xw].at >= 12e3 && wW(null === dw || void 0 === dw ? void 0 : dw[xw]) === ww[xw].snapshot));
          if (0 === Kw.length) return;
          const ow = Kw.some((xw => {
            var sw, Kw;
            return "search" !== (null === dw || void 0 === dw || null === (sw = dw[xw]) || void 0 === sw || null === (Kw = sw.smp) || void 0 === Kw ? void 0 : Kw.kind) || ww[xw].resend
          }));
          for (const vw of Kw) fw.current[vw] = sw;
          tw((ww => qW(ww, (ww => !Kw.includes(ww))))), ow && pw(Cw("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(ww)
        }
      }), [Tw]), (0, sw.useEffect)((() => {
        tw({})
      }), [Hw]), (0, sw.useEffect)((() => {
        vw || Iw(!1)
      }), [vw]);
      const Uw = (0, sw.useCallback)((function(ww, dw) {
          let xw = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: sw,
            pending: Kw,
            canAfford: ow,
            buy: vw
          } = Jw.current, Ow = null === sw || void 0 === sw ? void 0 : sw[ww];
          if (!Ow || ww in Kw || !1 === Ow.canBuy) return !1;
          if (!ow(Ow, (0, sO.d)(Ow, dw))) return !1;
          vw(ww, Ow, dw);
          const Ww = {
            snapshot: wW(Ow),
            at: Date.now(),
            resend: xw
          };
          return Jw.current.pending = {
            ...Jw.current.pending,
            [ww]: Ww
          }, tw((dw => ({
            ...dw,
            [ww]: Ww
          }))), !0
        }), []),
        iw = (0, sw.useMemo)((() => ({
          shopInfo: Ow,
          categoryKey: Hw,
          canAfford: ww.canAfford,
          isPending: ww => ww in Yw,
          gaveUpAt: ww => {
            var dw;
            return null !== (dw = fw.current[ww]) && void 0 !== dw ? dw : 0
          },
          act: Uw,
          notify: pw
        })), [Ow, Hw, ww.canAfford, Yw, Uw, pw]),
        aw = Math.min(...Object.values(Yw).map((ww => ww.at))),
        Aw = Tw && Date.now() - aw > 1500,
        jw = Mw.length > 1,
        hw = null !== (xw = null === (Kw = Ow[Hw]) || void 0 === Kw ? void 0 : Kw.customTitle) && void 0 !== xw ? xw : Hw,
        qw = null === (ow = Ow[Hw]) || void 0 === ow ? void 0 : ow.description;
      let uw = null;
      return "market" === bw ? uw = (0, od.jsx)(nW, {}) : "sell" === bw ? uw = (0, od.jsx)(NW, {}) : "collect" === bw ? uw = (0, od.jsx)(TW, {}) : "orders" === bw ? uw = (0, od.jsx)(aW, {}) : "myOrders" === bw && (uw = (0, od.jsx)(AW, {})), (0, od.jsx)(dW.Provider, {
        value: iw,
        children: (0, od.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Dw,
          children: (0, od.jsxs)("div", {
            className: "SmpShop",
            children: [(0, od.jsx)("header", {
              className: "SmpHeader",
              children: (0, od.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, od.jsxs)("h2", {
                  children: [bw && (0, od.jsx)(Lw.b, {
                    name: hW[bw]
                  }), Cw(hw)]
                }), qw && (0, od.jsx)("p", {
                  children: (0, od.jsx)(mO.c, {
                    text: qw
                  })
                })]
              })
            }), (0, od.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: vw && uw
            }), (0, od.jsxs)("button", {
              type: "button",
              className: Yx()("SmpStatus", {
                SmpStatusWaiting: Tw,
                SmpStatusFresh: !Tw && null !== Nw,
                SmpStatusHasHistory: jw
              }),
              "aria-live": "polite",
              "aria-expanded": jw ? Vw : void 0,
              onClick: () => {
                jw && Iw((ww => !ww))
              },
              children: [Tw ? (0, od.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, od.jsx)(jO, {}), Cw(Aw ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : Mw[0] ? (0, od.jsx)("span", {
                className: "SmpStatusText",
                children: (0, od.jsx)(mO.c, {
                  text: Mw[0].text
                })
              }, Mw[0].id) : (0, od.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: Cw("smpShop:ready")
              }), jw && (0, od.jsx)("small", {
                children: Cw("smpShop:recentMessages", {
                  count: Mw.length
                })
              })]
            }), Vw && jw && (0, od.jsx)(cx.e, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: Mw.map((ww => (0, od.jsx)("div", {
                children: (0, od.jsx)(mO.c, {
                  text: ww.text
                })
              }, ww.id)))
            })]
          })
        })
      })
    }
    var rW = xw(2849),
      lW = xw(10513);
    const kW = "\x1floadout";

    function QW(ww) {
      const dw = [];
      for (const xw in ww) {
        const sw = ww[xw].loadout;
        sw && dw.push({
          categoryKey: xw,
          config: sw
        })
      }
      return dw.sort(((ww, dw) => RW(ww.config) - RW(dw.config)))
    }

    function RW(ww) {
      return "gun" === ww.slot ? 0 : ww.tier
    }

    function zW(ww) {
      const dw = [];
      for (const xw of (0, VO.m)(ww)) ww[xw].loadout ? dw.includes(kW) || dw.push(kW) : dw.push(xw);
      return dw
    }

    function eW(ww, dw) {
      const xw = [];
      for (const sw in ww) {
        const Kw = ww[sw].loadout;
        (null === Kw || void 0 === Kw ? void 0 : Kw.kind) === dw && xw.push({
          key: sw,
          item: ww[sw],
          meta: Kw
        })
      }
      return xw.sort(((ww, dw) => {
        const xw = FW(ww.meta) - FW(dw.meta);
        return 0 !== xw ? xw : ww.meta.free !== dw.meta.free ? ww.meta.free ? -1 : 1 : ww.key.localeCompare(dw.key)
      }))
    }
    const GW = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function FW(ww) {
      return "gun" === ww.kind ? GW.indexOf(ww.gunClass) : 0
    }
    const ZW = ["damage", "fireRate", "accuracy"];

    function XW(ww, dw) {
      var xw, sw, Kw;
      const ow = lW.c[ww];
      if (!ow) return null;
      const vw = {
        ...ow,
        ...dw
      };
      return {
        damage: vw.damage * (null !== (xw = vw.shotPelletCount) && void 0 !== xw ? xw : 1),
        fireRate: BW(vw.fireRate, null !== (sw = vw.burstCount) && void 0 !== sw ? sw : 1, null !== (Kw = vw.burstDelay) && void 0 !== Kw ? Kw : 0),
        accuracy: -(vw.altInaccuracyStanding + vw.altInaccuracyFromShot),
        clipSize: vw.clipSize
      }
    }

    function BW(ww, dw, xw) {
      return 6e4 * dw / (6e4 / ww + (dw - 1) * xw)
    }

    function LW(ww, dw, xw, sw) {
      if ("accuracy" !== ww) return xw <= 0 ? 1 : dw / xw;
      const Kw = Math.sqrt(-sw) - Math.sqrt(-xw);
      return Kw <= 0 ? 1 : 1 - (Math.sqrt(-dw) - Math.sqrt(-xw)) / Kw * .94
    }

    function gW(ww) {
      let {
        iconName: dw
      } = ww;
      return Cw.gameBridge.lookup("isItemName", dw) ? (0, od.jsx)(OO.e, {
        itemName: dw,
        amount: 1
      }) : (0, od.jsx)(Lw.b, {
        name: dw,
        className: "2x"
      })
    }

    function wS(ww) {
      let {
        currency: dw,
        className: xw,
        iconRef: sw
      } = ww;
      return (0, od.jsx)("span", {
        ref: sw,
        className: xw,
        style: {
          color: dw.iconColour
        },
        children: (0, od.jsx)(gW, {
          iconName: dw.icon
        })
      })
    }
    const dS = {
      assaultRifle: "loadoutShop:classAssaultRifle",
      battleRifle: "loadoutShop:classBattleRifle",
      smg: "loadoutShop:classSmg",
      shotgun: "loadoutShop:classShotgun",
      marksman: "loadoutShop:classMarksman",
      sniper: "loadoutShop:classSniper",
      machineGun: "loadoutShop:classMachineGun",
      pistol: "loadoutShop:classPistol",
      machinePistol: "loadoutShop:classMachinePistol"
    };

    function xS(ww) {
      let {
        entry: dw,
        stats: xw,
        bars: sw,
        compared: Kw,
        buy: ow,
        canAfford: vw,
        currency: Ow
      } = ww;
      const {
        t: Ww
      } = (0, Sw.I)(), {
        meta: Cw
      } = dw;
      return (0, od.jsxs)("div", {
        className: Yx()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: Cw.equipped,
          LoadoutCardLocked: !Cw.unlocked
        }),
        children: [!Cw.unlocked && (0, od.jsx)(Lw.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, od.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, od.jsx)(OO.e, {
            itemName: Cw.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, od.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, od.jsx)("b", {
            children: dw.key
          }), (0, od.jsxs)("small", {
            children: [Ww(dS[Cw.gunClass]), xw && (0, od.jsxs)(od.Fragment, {
              children: [" \xb7 ", Ww("loadoutShop:rounds", {
                count: xw.clipSize
              })]
            })]
          })]
        }), xw && sw && (0, od.jsx)("div", {
          className: "LoadoutStats",
          children: ZW.map((ww => {
            const dw = Kw ? function(ww, dw) {
              const xw = Math.max(Math.abs(ww), Math.abs(dw), 1);
              return Math.abs(ww - dw) / xw < .05 ? null : ww > dw ? "better" : "worse"
            }(xw[ww], Kw[ww]) : null;
            return (0, od.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, od.jsx)("span", {
                children: Ww(`loadoutShop:${ww}`)
              }), (0, od.jsx)("div", {
                className: "LoadoutBar",
                children: (0, od.jsx)("i", {
                  className: Yx()({
                    LoadoutBarBetter: "better" === dw,
                    LoadoutBarWorse: "worse" === dw
                  }),
                  style: {
                    width: 100 * sw[ww] + "%"
                  }
                })
              })]
            }, ww)
          }))
        }), (0, od.jsx)(KS, {
          entry: dw,
          buy: ow,
          canAfford: vw,
          currency: Ow
        })]
      })
    }

    function sS(ww) {
      let {
        entry: dw,
        buy: xw,
        canAfford: sw,
        currency: Kw
      } = ww;
      const {
        meta: ow
      } = dw;
      return (0, od.jsxs)("div", {
        className: Yx()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: ow.equipped,
          LoadoutCardLocked: !ow.unlocked
        }),
        children: [!ow.unlocked && (0, od.jsx)(Lw.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, od.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, od.jsx)(Lw.b, {
            name: ow.icon
          })
        }), (0, od.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, od.jsx)("b", {
            children: dw.key
          }), (0, od.jsx)("small", {
            children: ow.description
          })]
        }), (0, od.jsx)(KS, {
          entry: dw,
          buy: xw,
          canAfford: sw,
          currency: Kw
        })]
      })
    }

    function KS(ww) {
      let {
        entry: dw,
        buy: xw,
        canAfford: sw,
        currency: Kw
      } = ww;
      const {
        t: ow
      } = (0, Sw.I)(), {
        meta: vw,
        item: Ow
      } = dw, Ww = () => {
        xw(dw.key, Ow)
      };
      return (0, od.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [vw.equipped && (0, od.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, od.jsx)(Lw.b, {
            name: "check"
          }), ow("loadoutShop:equipped")]
        }), vw.unlocked && !vw.equipped && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)("span", {
            className: "LoadoutCardState",
            children: vw.free ? ow("loadoutShop:free") : ow("loadoutShop:owned")
          }), (0, od.jsx)(Bw.f, {
            className: "LoadoutCardButton",
            disabled: !sw,
            onClick: Ww,
            children: ow("loadoutShop:equip")
          })]
        }), !vw.unlocked && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsxs)("span", {
            className: Yx()("LoadoutPrice", {
              LoadoutPriceShort: !sw
            }),
            children: [Kw && (0, od.jsx)(wS, {
              currency: Kw,
              className: "LoadoutPriceIcon"
            }), Ow.cost]
          }), (0, od.jsx)(Bw.m, {
            className: "LoadoutCardButton",
            disabled: !sw,
            onClick: Ww,
            children: ow("loadoutShop:unlock")
          })]
        })]
      })
    }

    function oS(ww) {
      let {
        shopInfo: dw,
        selectedCategoryKey: xw,
        selectCategory: Kw,
        buy: ow,
        canAfford: vw,
        currencyAmounts: Ow
      } = ww;
      const {
        t: Ww
      } = (0, Sw.I)(), Cw = QW(dw), {
        loadout: Hw,
        items: bw
      } = dw[xw], mw = ww => vw(ww, (0, sO.d)(ww, null)), Dw = {
        buy: (ww, dw) => {
          mw(dw) && ow(ww, dw)
        },
        affordable: mw,
        currencyAmounts: Ow
      };
      return (0, od.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, od.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, od.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, od.jsx)("h2", {
              children: Ww("loadoutShop:title")
            }), (0, od.jsx)("p", {
              children: Ww("loadoutShop:subtitle")
            })]
          }), (0, od.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: Cw.map((ww => {
              var ow, vw;
              const {
                config: Ww
              } = ww;
              return (0, od.jsxs)(sw.Fragment, {
                children: ["perk" === Ww.slot && (0, od.jsx)(OS, {
                  points: Ww.points,
                  reached: (null !== (ow = null === Ow || void 0 === Ow || null === (vw = Ow[Ww.pointsCurrency]) || void 0 === vw ? void 0 : vw.amount) && void 0 !== ow ? ow : 0) >= Ww.points
                }), (0, od.jsx)(WS, {
                  slot: ww,
                  items: dw[ww.categoryKey].items,
                  selected: ww.categoryKey === xw,
                  onClick: () => {
                    Kw(ww.categoryKey)
                  }
                })]
              }, ww.categoryKey)
            }))
          }), (0, od.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === Hw || void 0 === Hw ? void 0 : Hw.slot) && (0, od.jsx)(CS, {
              items: bw,
              ...Dw
            }), "perk" === (null === Hw || void 0 === Hw ? void 0 : Hw.slot) && (0, od.jsxs)(od.Fragment, {
              children: [(0, od.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Ww("loadoutShop:tierPicker", {
                  tier: Hw.tier,
                  points: Hw.points
                })
              }), (0, od.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: eW(bw, "perk").map((ww => (0, od.jsx)(sS, {
                  entry: ww,
                  buy: Dw.buy,
                  canAfford: mw(ww.item),
                  currency: vS(Ow, ww.item)
                }, ww.key)))
              })]
            })]
          })]
        })
      })
    }

    function vS(ww, dw) {
      return dw.currency ? null === ww || void 0 === ww ? void 0 : ww[dw.currency] : void 0
    }

    function OS(ww) {
      let {
        points: dw,
        reached: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return (0, od.jsxs)("div", {
        className: Yx()("LoadoutStep", {
          LoadoutStepReached: xw
        }),
        title: sw("loadoutShop:pointsTooltip", {
          points: dw
        }),
        children: [(0, od.jsx)(Lw.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, od.jsxs)("span", {
          children: [xw && (0, od.jsx)(Lw.b, {
            name: "check"
          }), sw("loadoutShop:points", {
            points: dw
          })]
        })]
      })
    }

    function WS(ww) {
      let {
        slot: dw,
        items: xw,
        selected: sw,
        onClick: Kw
      } = ww;
      const {
        t: ow
      } = (0, Sw.I)(), {
        config: vw
      } = dw, Ow = "gun" === vw.slot ? SS(eW(xw, "gun")) : SS(eW(xw, "perk")), Ww = "gun" === vw.slot ? ow("loadoutShop:gun") : ow("loadoutShop:tier", {
        tier: vw.tier
      });
      return (0, od.jsxs)("button", {
        type: "button",
        className: Yx()("LoadoutSlot", {
          LoadoutSlotSelected: sw,
          LoadoutSlotEmpty: !Ow
        }),
        "data-pad-tab": !0,
        "data-pad-selected": sw ? "true" : void 0,
        "aria-pressed": sw,
        onClick: Kw,
        children: [(0, od.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === Ow || void 0 === Ow ? void 0 : Ow.meta.kind) && (0, od.jsx)(OO.e, {
            itemName: Ow.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === Ow || void 0 === Ow ? void 0 : Ow.meta.kind) && (0, od.jsx)(Lw.b, {
            name: Ow.meta.icon
          }), !Ow && (0, od.jsx)(Lw.b, {
            name: "plus"
          })]
        }), (0, od.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, od.jsx)("small", {
            children: Ww
          }), (0, od.jsx)("b", {
            children: Ow ? Ow.key : ow("gun" === vw.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function SS(ww) {
      var dw;
      return null !== (dw = ww.find((ww => ww.meta.equipped))) && void 0 !== dw ? dw : null
    }

    function CS(ww) {
      let {
        items: dw,
        buy: xw,
        affordable: sw,
        currencyAmounts: Kw
      } = ww;
      const {
        t: ow
      } = (0, Sw.I)(), vw = eW(dw, "gun"), Ow = SS(vw), Ww = {};
      for (const {
          meta: Sw
        }
        of vw) {
        const ww = rW.c.get(`${Sw.gun}GunStats`),
          dw = XW(Sw.gun, ww);
        dw && (Ww[Sw.gun] = dw)
      }
      const Cw = function(ww) {
          const dw = {},
            xw = {};
          for (const Kw of ZW) {
            dw[Kw] = -1 / 0, xw[Kw] = 1 / 0;
            for (const sw in ww) dw[Kw] = Math.max(dw[Kw], ww[sw][Kw]), xw[Kw] = Math.min(xw[Kw], ww[sw][Kw])
          }
          const sw = {};
          for (const Kw in ww) {
            sw[Kw] = {};
            for (const ow of ZW) sw[Kw][ow] = Math.max(.06, LW(ow, ww[Kw][ow], dw[ow], xw[ow]))
          }
          return sw
        }(Ww),
        Hw = Ow ? Ww[Ow.meta.gun] : void 0,
        [bw, mw] = ow("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, od.jsxs)(od.Fragment, {
        children: [Ow && (0, od.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [bw, (0, od.jsx)("b", {
            className: "LoadoutGold",
            children: Ow.key
          }), mw]
        }), (0, od.jsx)("div", {
          className: "LoadoutGunGrid",
          children: vw.map((ww => (0, od.jsx)(xS, {
            entry: ww,
            stats: Ww[ww.meta.gun],
            bars: Cw[ww.meta.gun],
            compared: ww.meta.equipped ? void 0 : Hw,
            buy: xw,
            canAfford: sw(ww.item),
            currency: vS(Kw, ww.item)
          }, ww.key)))
        })]
      })
    }
    var HS = xw(2579),
      bS = xw(2447);
    const mS = (0, sw.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var DS = xw(6675),
      YS = xw(39910);

    function tS(ww, dw, xw) {
      const sw = ww.filter((ww => ww !== dw));
      return sw.splice(xw, 0, dw), sw
    }

    function cS(ww, dw) {
      return ww.length === dw.length && ww.every(((ww, xw) => ww === dw[xw]))
    }
    var MS = xw(39927);

    function nS(ww) {
      let {
        count: dw,
        max: xw,
        canReset: Kw,
        onReset: ow,
        onDone: vw
      } = ww;
      const {
        t: Ow
      } = (0, Sw.I)(), [Ww, Cw] = (0, sw.useState)(!1);
      return (0, sw.useEffect)((() => {
        if (!Ww) return;
        const ww = window.setTimeout((() => {
          Cw(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(ww)
        }
      }), [Ww]), (0, od.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, od.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: Ow("bedwarsShop:editing")
        }), (0, od.jsxs)(cx.e, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: Yx()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: dw >= xw
          }),
          title: Ow("bedwarsShop:pinnedCount", {
            pinned: dw,
            max: xw
          }),
          children: [(0, od.jsx)(Lw.b, {
            name: "thumbs-up"
          }), dw, "/", xw]
        }), (0, od.jsxs)(cx.e, {
          level: 3,
          surface: "raised",
          interactive: Kw,
          as: "button",
          type: "button",
          className: Yx()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Ww
          }),
          disabled: !Kw,
          "aria-label": Ow("bedwarsShop:resetQuickBuy"),
          title: Ow("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Ww ? (Cw(!1), ow()) : Cw(!0)
          },
          children: [(0, od.jsx)(Lw.b, {
            name: "rotate-left"
          }), Ww && Ow("bedwarsShop:resetConfirm")]
        }), (0, od.jsxs)(cx.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: vw,
          children: [(0, od.jsx)(Lw.b, {
            name: "check"
          }), Ow("bedwarsShop:done")]
        })]
      })
    }
    var VS = xw(39935),
      IS = xw(2071);

    function NS(ww) {
      let {
        item: dw,
        state: xw,
        currency: sw
      } = ww;
      const {
        t: Kw
      } = (0, Sw.I)();
      if ((0, YS.u)(xw)) {
        var ow;
        const ww = null === (ow = dw.bedwars) || void 0 === ow ? void 0 : ow.tiers,
          sw = void 0 !== ww && ww.owned >= ww.total;
        return (0, od.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, od.jsx)(Lw.b, {
            name: "done" === xw ? "check" : "xmark"
          }), sw && Kw("bedwarsShop:max"), !sw && dw.buyButtonText && (0, od.jsx)(mO.c, {
            text: dw.buyButtonText
          })]
        })
      }
      return (0, od.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [sw && (0, od.jsx)(wS, {
          currency: sw,
          className: "BedwarsTilePriceIcon"
        }), (0, od.jsx)("b", {
          children: (0, sO.d)(dw, null)
        }), "short" === xw && (0, od.jsx)(Lw.b, {
          name: "lock"
        })]
      })
    }

    function PS(ww) {
      let {
        paid: dw,
        price: xw
      } = ww;
      return (0, od.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, od.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * dw / xw + "%"
          }
        }), (0, od.jsxs)("b", {
          children: [dw, "/", xw]
        })]
      })
    }

    function yS(ww) {
      var dw;
      let {
        item: xw
      } = ww;
      return (0, od.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, od.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [xw.image && (0, od.jsx)(SO, {
            item: xw
          }), (null !== (dw = xw.amount) && void 0 !== dw ? dw : 0) > 1 && (0, od.jsx)("b", {
            className: "BedwarsTileAmount",
            children: xw.amount
          })]
        })
      })
    }

    function ES(ww) {
      var dw, xw, Kw, ow, vw, Ow;
      let {
        itemKey: Ww,
        keyCode: Cw,
        touch: Hw,
        item: bw,
        state: mw,
        currency: Dw,
        waiting: Yw,
        actions: tw
      } = ww;
      const {
        t: Mw
      } = (0, Sw.I)(), nw = (0, sw.useRef)(null), Vw = (0, sw.useRef)({
        itemKey: Ww,
        state: mw,
        actions: tw
      });
      Vw.current = {
        itemKey: Ww,
        state: mw,
        actions: tw
      };
      const Iw = (0, sw.useRef)(null),
        Nw = (0, sw.useRef)(0),
        Pw = (0, sw.useRef)(0),
        yw = (0, sw.useRef)(null),
        Ew = (0, sw.useRef)(!1),
        fw = !0 === (null === (dw = bw.bedwars) || void 0 === dw ? void 0 : dw.stackable),
        Jw = null === (xw = bw.bedwars) || void 0 === xw ? void 0 : xw.board,
        pw = () => {
          var ww, dw;
          window.clearTimeout(Nw.current), window.clearInterval(Pw.current), null === (ww = yw.current) || void 0 === ww || ww.abort(), yw.current = null, Iw.current = null, null === (dw = nw.current) || void 0 === dw || dw.classList.remove("BedwarsTileHolding")
        };
      (0, sw.useEffect)((() => pw), []);
      const Tw = (0, YS.u)(mw);
      return (0, od.jsxs)(cx.e, {
        as: "button",
        level: 3,
        interactive: !Tw,
        ref: nw,
        type: "button",
        className: Yx()("BedwarsTile", `BedwarsTile-${mw}`),
        "data-key-code": null !== Cw && void 0 !== Cw ? Cw : void 0,
        "aria-disabled": Tw || void 0,
        "data-pad-repeat": null !== (Kw = (0, cO.d)(bw)) && void 0 !== Kw ? Kw : void 0,
        "data-pad-repeat-wait": Yw || void 0,
        onPointerDown: ww => {
          if (ww.button > 0 || (0, tO.s)(ww.nativeEvent)) return;
          pw(), Ew.current = !1, Iw.current = {
            x: ww.clientX,
            y: ww.clientY
          };
          const dw = "mouse" !== ww.pointerType;
          Nw.current = window.setTimeout((() => {
            (ww => {
              const dw = nw.current;
              if (!Iw.current || !dw) return;
              const xw = fw && "buy" === Vw.current.state;
              if ((xw || ww) && (Ew.current = !0, (0, PO.x)(), ww && Vw.current.actions.showTip(Vw.current.itemKey, dw), xw && Vw.current.actions.attempt(Vw.current.itemKey, dw, !1))) {
                dw.classList.add("BedwarsTileHolding");
                const ww = new AbortController;
                window.addEventListener("pointerdown", pw, {
                  capture: !0,
                  signal: ww.signal
                }), window.addEventListener("blur", pw, {
                  signal: ww.signal
                }), document.addEventListener("visibilitychange", pw, {
                  signal: ww.signal
                }), yw.current = ww;
                let xw = 0;
                Pw.current = window.setInterval((() => {
                  (++xw > 16 || !Vw.current.actions.attempt(Vw.current.itemKey, dw, !0)) && pw()
                }), 250)
              }
            })(dw)
          }), 380)
        },
        onPointerMove: ww => {
          const dw = Iw.current;
          !dw || Ew.current || (0, IS.c)(dw, ww) || window.clearTimeout(Nw.current)
        },
        onPointerUp: pw,
        onPointerCancel: pw,
        onPointerLeave: ww => {
          pw(), "mouse" === ww.pointerType && tw.showTip(null, null)
        },
        onPointerEnter: ww => {
          "mouse" === ww.pointerType && nw.current && tw.showTip(Ww, nw.current)
        },
        onContextMenu: ww => {
          ww.preventDefault()
        },
        onClick: ww => {
          const dw = Ew.current && ww.detail > 0;
          ww.detail > 0 && (Ew.current = !1), dw || nw.current && tw.attempt(Ww, nw.current, !1)
        },
        children: [(Cw || Hw || bw.badge) && (0, od.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [Cw && (0, od.jsx)(wo.e, {
            keyCode: Cw,
            padHidesKey: !0
          }), Hw && (0, od.jsx)(cx.e, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "data-click-sound": "off",
            "aria-hidden": "true",
            onPointerDown: ww => {
              ww.stopPropagation()
            },
            onClick: ww => {
              ww.stopPropagation(), tw.showTip(Ww, nw.current)
            },
            children: (0, od.jsx)(Lw.b, {
              name: "circle-info"
            })
          }), bw.badge && (0, od.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, od.jsx)(mO.c, {
              text: bw.badge.text
            })
          })]
        }), (null === (ow = bw.bedwars) || void 0 === ow ? void 0 : ow.tiers) && (0, od.jsx)(VS.b, {
          owned: bw.bedwars.tiers.owned,
          total: bw.bedwars.tiers.total
        }), (0, od.jsx)(yS, {
          item: bw
        }), (0, od.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Jw && Mw(`bedwarsShop:${Jw}`), !Jw && (0, od.jsx)(mO.c, {
            text: null !== (vw = bw.customTitle) && void 0 !== vw ? vw : Ww
          })]
        }), Jw && (0, od.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, od.jsx)(mO.c, {
            text: bw.description
          })
        }), (null === (Ow = bw.bedwars) || void 0 === Ow ? void 0 : Ow.chipIn) && (0, od.jsx)(PS, {
          paid: bw.bedwars.chipIn.paid,
          price: bw.bedwars.chipIn.price
        }), (0, od.jsx)(NS, {
          item: bw,
          state: mw,
          currency: Dw
        })]
      })
    }

    function fS(ww) {
      ww.animate([{
        translate: "0"
      }, {
        translate: "-6px"
      }, {
        translate: "5px"
      }, {
        translate: "-4px"
      }, {
        translate: "3px"
      }, {
        translate: "0"
      }], {
        duration: 420
      })
    }

    function JS(ww) {
      var dw, xw;
      let {
        itemKey: sw,
        item: Kw,
        className: ow,
        corner: vw,
        extra: Ow,
        bar: Ww,
        ...Sw
      } = ww;
      return (0, od.jsxs)(cx.e, {
        as: "button",
        level: 3,
        type: "button",
        className: Yx()("BedwarsTile", "BedwarsEditTile", ow),
        onContextMenu: ww => {
          ww.preventDefault()
        },
        ...Sw,
        children: [(0, od.jsx)("span", {
          className: "BedwarsTileCorner",
          children: vw
        }), Ow, (null === (dw = Kw.bedwars) || void 0 === dw ? void 0 : dw.tiers) && (0, od.jsx)(VS.b, {
          owned: Kw.bedwars.tiers.owned,
          total: Kw.bedwars.tiers.total
        }), (0, od.jsx)(yS, {
          item: Kw
        }), (0, od.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, od.jsx)(mO.c, {
            text: null !== (xw = Kw.customTitle) && void 0 !== xw ? xw : sw
          })
        }), Ww]
      })
    }

    function pS(ww) {
      let {
        shopInfo: dw,
        categoryKey: xw,
        editable: Kw,
        draft: ow,
        setDraft: vw,
        touch: Ow,
        tileStateOf: Ww,
        currencyOf: Cw,
        keyCodes: Hw
      } = ww;
      const {
        t: bw
      } = (0, Sw.I)(), mw = Kw.maxPins, [Dw, Yw] = (0, sw.useState)(null), tw = null !== Dw && ow.includes(Dw) ? Dw : null, Mw = function(ww) {
        const [dw, xw] = (0, sw.useState)(null), Kw = (0, sw.useRef)(null), ow = (0, sw.useRef)(null), vw = (0, sw.useRef)(!1), Ow = (0, sw.useRef)(ww);
        return Ow.current = ww, (0, sw.useEffect)((() => () => {
          var ww;
          null === (ww = ow.current) || void 0 === ww || ww.abort()
        }), []), {
          dragging: dw,
          ghostRef: Kw,
          onPointerDown: (ww, dw) => {
            var sw;
            if (vw.current = !1, dw.button > 0 || (0, tO.s)(dw.nativeEvent)) return;
            null === (sw = ow.current) || void 0 === sw || sw.abort();
            const Ww = new AbortController;
            ow.current = Ww;
            const Sw = {
                x: dw.clientX,
                y: dw.clientY
              },
              Cw = dw.pointerId;
            let Hw = !1;
            window.addEventListener("pointermove", (dw => {
              if (dw.pointerId !== Cw || !Hw && (0, IS.c)(Sw, dw)) return;
              Hw || (Hw = !0, (0, PO.x)(), xw({
                pin: ww,
                x: dw.clientX,
                y: dw.clientY
              }));
              const sw = Kw.current;
              sw && (sw.style.left = `${dw.clientX}px`, sw.style.top = `${dw.clientY}px`), Ow.current(ww, dw.clientX, dw.clientY)
            }), {
              signal: Ww.signal
            });
            const bw = ww => {
              ww.pointerId === Cw && (Ww.abort(), Hw && (vw.current = !0, xw(null)))
            };
            window.addEventListener("pointerup", bw, {
              signal: Ww.signal
            }), window.addEventListener("pointercancel", bw, {
              signal: Ww.signal
            })
          },
          endsDrag: () => {
            const ww = vw.current;
            return vw.current = !1, ww
          }
        }
      }(((ww, dw, xw) => {
        var sw;
        const Kw = null === (sw = document.elementFromPoint(dw, xw)) || void 0 === sw ? void 0 : sw.closest("[data-qb-slot]"),
          Ow = Kw ? Math.min(Number(Kw.dataset.qbSlot), ow.length - 1) : -1; - 1 !== Ow && ow[Ow] !== ww && vw(tS(ow, ww, Ow))
      })), nw = dw[xw].items;
      if (xw !== Kw.categoryKey) return (0, od.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, YS.D)(nw).map((ww => {
          var dw;
          const xw = nw[ww],
            sw = null === (dw = xw.bedwars) || void 0 === dw ? void 0 : dw.pin,
            Kw = void 0 !== sw && ow.includes(sw);
          return (0, od.jsx)(JS, {
            itemKey: ww,
            item: xw,
            className: Yx()({
              BedwarsEditTilePinned: Kw,
              BedwarsEditTileOff: void 0 === sw || !Kw && ow.length >= mw
            }),
            "aria-disabled": void 0 === sw || void 0,
            "aria-pressed": Kw,
            corner: null,
            bar: (0, od.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, od.jsx)(Lw.b, {
                name: Kw ? "check" : "plus"
              }), bw(Kw ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: ww => {
              const dw = void 0 === sw ? null : function(ww, dw, xw) {
                return ww.includes(dw) ? ww.filter((ww => ww !== dw)) : ww.length < xw ? [...ww, dw] : null
              }(ow, sw, mw);
              dw ? vw(dw) : fS(ww.currentTarget)
            }
          }, ww)
        }))
      });
      const Vw = function(ww) {
          const dw = new Map;
          for (const {
              categoryKey: sw,
              tab: Kw
            }
            of(0, YS.h)(ww)) {
            if (null === Kw || "quickBuy" === Kw) continue;
            const ow = ww[sw].items;
            for (const ww in ow) {
              var xw;
              const Kw = null === (xw = ow[ww].bedwars) || void 0 === xw ? void 0 : xw.pin;
              void 0 === Kw || dw.has(Kw) || dw.set(Kw, {
                categoryKey: sw,
                itemKey: ww
              })
            }
          }
          return dw
        }(dw),
        Iw = ow.flatMap((ww => {
          const xw = Vw.get(ww);
          return xw ? [{
            pin: ww,
            ...xw,
            item: dw[xw.categoryKey].items[xw.itemKey]
          }] : []
        })),
        Nw = function(ww) {
          return (0, YS.D)(ww).filter((dw => {
            var xw;
            return void 0 === (null === (xw = ww[dw].bedwars) || void 0 === xw ? void 0 : xw.pin)
          }))
        }(nw),
        Pw = Math.max(0, mw - Iw.length),
        yw = Mw.dragging && Vw.get(Mw.dragging.pin),
        Ew = ww => {
          null !== tw && vw(tS(ow, tw, Math.min(ww, ow.length - 1))), Yw(null)
        };
      return (0, od.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [Iw.map(((ww, dw) => {
          var xw, sw;
          let {
            pin: Kw,
            itemKey: Sw,
            item: mw
          } = ww;
          const Dw = Ow ? null : null !== (xw = Hw[dw]) && void 0 !== xw ? xw : null;
          return (0, od.jsx)(JS, {
            itemKey: Sw,
            item: mw,
            className: Yx()("BedwarsEditTileMovable", `BedwarsTile-${Ww(mw)}`, {
              BedwarsEditTileSelected: tw === Kw,
              BedwarsEditTileDragging: (null === (sw = Mw.dragging) || void 0 === sw ? void 0 : sw.pin) === Kw
            }),
            "data-qb-slot": dw,
            "data-pad-key": `quickBuy-${Kw}`,
            "aria-pressed": tw === Kw,
            corner: (0, od.jsxs)(od.Fragment, {
              children: [Dw && (0, od.jsx)(wo.e, {
                keyCode: Dw,
                padHidesKey: !0
              }), Ow && (0, od.jsx)(Lw.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, od.jsx)(cx.e, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "data-click-sound": "on",
              "aria-label": bw("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: ww => {
                ww.stopPropagation()
              },
              onClick: ww => {
                ww.stopPropagation(), Yw(null), vw(ow.filter((ww => ww !== Kw)))
              },
              children: (0, od.jsx)(Lw.b, {
                name: "xmark"
              })
            }),
            bar: (0, od.jsx)(NS, {
              item: mw,
              state: Ww(mw),
              currency: Cw(mw)
            }),
            onPointerDown: ww => {
              Mw.onPointerDown(Kw, ww)
            },
            onClick: () => {
              Mw.endsDrag() || (null === tw || tw === Kw ? Yw(tw === Kw ? null : Kw) : Ew(dw))
            }
          }, Kw)
        })), Nw.map(((ww, dw) => {
          var xw;
          const sw = nw[ww],
            Kw = Ow ? null : null !== (xw = Hw[Iw.length + dw]) && void 0 !== xw ? xw : null;
          return (0, od.jsx)(JS, {
            itemKey: ww,
            item: sw,
            className: Yx()("BedwarsEditTileLocked", `BedwarsTile-${Ww(sw)}`),
            "data-qb-slot": Iw.length + dw,
            title: bw("bedwarsShop:luckyLocked"),
            corner: (0, od.jsxs)(od.Fragment, {
              children: [Kw && (0, od.jsx)(wo.e, {
                keyCode: Kw,
                padHidesKey: !0
              }), sw.badge && (0, od.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, od.jsx)(mO.c, {
                  text: sw.badge.text
                })
              })]
            }),
            extra: (0, od.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, od.jsx)(Lw.b, {
                name: "lock"
              })
            }),
            bar: (0, od.jsx)(NS, {
              item: sw,
              state: Ww(sw),
              currency: Cw(sw)
            }),
            onClick: ww => {
              null === tw ? fS(ww.currentTarget) : Ew(ow.length - 1)
            }
          }, ww)
        })), Array.from({
          length: Pw
        }, ((ww, dw) => (0, od.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": Iw.length + Nw.length + dw,
          children: (0, od.jsx)(Lw.b, {
            name: "plus"
          })
        }, dw))), Mw.dragging && yw && (0, od.jsx)("span", {
          ref: Mw.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: Mw.dragging.x,
            top: Mw.dragging.y
          },
          children: (0, od.jsx)(SO, {
            item: dw[yw.categoryKey].items[yw.itemKey]
          })
        })]
      })
    }
    var TS = xw(2858);
    const US = {
        quickBuy: "thumbs-up",
        blocks: "cubes",
        combat: "sword",
        utility: "gear",
        upgrades: "arrow-up",
        lucky: "clover",
        luckyUpgrades: "angles-up",
        luckyBlocks: "cube",
        recycle: "recycle"
      },
      iS = new Map([
        [TS.g, "shield-halved"],
        [TS.i, "gavel"],
        [TS.k, "hammer"]
      ]);

    function aS(ww) {
      let {
        tabs: dw,
        labels: xw,
        named: sw,
        selectedCategoryKey: Kw,
        selectCategory: ow,
        traderDot: vw,
        disabled: Ow,
        editKey: Ww,
        manageLobby: Cw
      } = ww;
      const {
        t: Hw
      } = (0, Sw.I)();
      return (0, od.jsxs)("nav", {
        className: Yx()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: sw
        }),
        "data-pad-tabs": "2",
        children: [dw.map(((ww, dw) => {
          var Ww;
          const {
            categoryKey: Sw,
            tab: Cw
          } = ww, Hw = Sw === Kw, bw = xw[dw], mw = Ow(ww);
          return (0, od.jsxs)(cx.e, {
            level: 3,
            surface: "raised",
            interactive: !mw,
            as: "button",
            type: "button",
            className: Yx()("BedwarsShopTab", {
              BedwarsShopTabSelected: Hw
            }),
            "aria-label": sw ? void 0 : bw,
            title: sw ? void 0 : bw,
            "aria-pressed": Hw,
            disabled: mw,
            "data-pad-tab": !0,
            "data-pad-selected": Hw ? "true" : void 0,
            "data-pad-default-focus": Hw && (0, cO.f)(Sw) || void 0,
            onClick: () => {
              ow(Sw)
            },
            children: [(0, od.jsx)(Lw.b, {
              name: null === Cw ? null !== (Ww = iS.get(Sw)) && void 0 !== Ww ? Ww : "list" : US[Cw]
            }), sw && (0, od.jsx)("span", {
              className: "BedwarsShopTabName",
              children: bw
            }), (0, YS.v)(Cw) && !Hw && vw && (0, od.jsx)(HO.d, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, Sw)
        })), Ww && (0, od.jsx)(cx.e, {
          level: 3,
          surface: "raised",
          interactive: !Ww.disabled,
          as: "button",
          type: "button",
          className: Yx()("BedwarsShopTab", {
            "BedwarsShopTabSelected BedwarsShopTabDone": Ww.editing
          }),
          "aria-label": Hw(Ww.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: Hw(Ww.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Ww.editing,
          disabled: Ww.disabled,
          onClick: Ww.toggle,
          children: (0, od.jsx)(Lw.b, {
            name: Ww.editing ? "check" : "pen"
          })
        }), Cw && (0, od.jsx)(cx.e, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": Hw("lobbyManageEntry:manageLobby"),
          title: Hw("lobbyManageEntry:manageLobby"),
          onClick: Cw,
          "data-pad-destructive": !0,
          children: (0, od.jsx)(Lw.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function AS(ww) {
      var dw;
      const xw = function(ww) {
          var dw;
          const xw = (0, YS.h)(ww).find((ww => {
              let {
                tab: dw
              } = ww;
              return "quickBuy" === dw
            })),
            sw = xw && (null === (dw = ww[xw.categoryKey].bedwars) || void 0 === dw ? void 0 : dw.quickBuy);
          return xw && sw ? {
            categoryKey: xw.categoryKey,
            ...sw
          } : null
        }(ww),
        [Kw, ow] = (0, sw.useState)(null),
        vw = (0, sw.useRef)(Kw);
      vw.current = Kw;
      const Ow = null === xw || void 0 === xw ? void 0 : xw.pins,
        Ww = (0, sw.useRef)(Ow);
      Ww.current = Ow;
      const [Sw, Hw] = (0, sw.useState)(null), bw = () => {
        var ww;
        const dw = vw.current;
        if (!dw) return null;
        const xw = null !== (ww = Ww.current) && void 0 !== ww ? ww : dw.from;
        return cS(dw.pins, dw.from) || cS(dw.pins, xw) ? null : (Cw.gameBridge.send("saveBedwarsQuickBuy", {
          pins: dw.pins
        }), xw)
      }, mw = () => {
        const ww = bw();
        ww && Hw(ww), ow(null)
      }, Dw = null !== xw;
      (0, sw.useEffect)((() => {
        !Dw && vw.current && mw()
      }), [Dw]), (0, sw.useEffect)((() => () => {
        bw()
      }), []);
      const Yw = null !== Sw && void 0 !== Ow && cS(Ow, Sw);
      return Sw && !Yw && Hw(null), {
        editable: xw,
        saving: Yw,
        draft: null !== (dw = null === Kw || void 0 === Kw ? void 0 : Kw.pins) && void 0 !== dw ? dw : null,
        setDraft: ww => {
          ow((dw => dw && {
            from: dw.from,
            pins: ww
          }))
        },
        start: () => {
          xw && ow({
            from: xw.pins,
            pins: [...xw.pins]
          })
        },
        finish: mw
      }
    }

    function jS(ww) {
      let {
        scrollerRef: dw
      } = ww;
      const xw = (0, sw.useRef)(null),
        Kw = (0, sw.useRef)(null);
      (0, sw.useEffect)((() => {
        const ww = dw.current,
          sw = xw.current,
          ow = Kw.current;
        if (!ww || !sw || !ow) return;
        const vw = () => {
          const dw = ww.clientHeight / Math.max(1, ww.scrollHeight);
          sw.classList.toggle("BedwarsShopScrollbarIdle", ww.scrollHeight - ww.clientHeight <= 1);
          const xw = Math.max(28, Math.round(sw.clientHeight * Math.min(1, dw))),
            Kw = Math.max(1, ww.scrollHeight - ww.clientHeight);
          ow.style.height = `${xw}px`, ow.style.transform = `translateY(${Math.round((sw.clientHeight-xw)*ww.scrollTop/Kw)}px)`
        };
        vw(), ww.addEventListener("scroll", vw, {
          passive: !0
        });
        const Ow = new ResizeObserver(vw);
        return Ow.observe(ww), ww.firstElementChild && Ow.observe(ww.firstElementChild), () => {
          ww.removeEventListener("scroll", vw), Ow.disconnect()
        }
      }), [dw]);
      return (0, od.jsx)("div", {
        ref: xw,
        className: "BedwarsShopScrollbar",
        onPointerDown: ww => {
          const xw = dw.current,
            sw = Kw.current;
          if (!xw || !sw || ww.target !== ww.currentTarget) return;
          const ow = ww.clientY < sw.getBoundingClientRect().top;
          xw.scrollBy({
            top: (ow ? -1 : 1) * xw.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, od.jsx)(cx.e, {
          level: 2,
          surface: "control",
          ref: Kw,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: ww => {
            const sw = dw.current,
              ow = xw.current,
              vw = Kw.current;
            if (!sw || !ow || !vw) return;
            ww.preventDefault(), ww.stopPropagation(), vw.setPointerCapture(ww.pointerId);
            const Ow = ww.clientY,
              Ww = sw.scrollTop,
              Sw = (sw.scrollHeight - sw.clientHeight) / Math.max(1, ow.clientHeight - vw.offsetHeight),
              Cw = ww => {
                sw.scrollTop = Ww + (ww.clientY - Ow) * Sw
              },
              Hw = () => {
                vw.removeEventListener("pointermove", Cw), vw.removeEventListener("pointerup", Hw), vw.removeEventListener("pointercancel", Hw)
              };
            vw.addEventListener("pointermove", Cw), vw.addEventListener("pointerup", Hw), vw.addEventListener("pointercancel", Hw)
          }
        })
      })
    }
    var hS = xw(10608),
      qS = xw(5412),
      uS = xw(39939);

    function rS(ww) {
      let {
        currencyAmounts: dw,
        fx: xw,
        onFxEnd: sw
      } = ww;
      return (0, od.jsx)("div", {
        className: "BedwarsShopWallet",
        children: dw && lS(Object.keys(dw)).map((ww => {
          const Kw = dw[ww];
          return Kw.hidden ? null : (0, od.jsx)(kS, {
            currency: ww,
            info: Kw,
            fx: xw.filter((dw => dw.currency === ww)),
            onFxEnd: sw
          }, ww)
        }))
      })
    }

    function lS(ww) {
      const dw = ww => {
        const dw = uS.c.indexOf(ww);
        return -1 === dw ? uS.c.length : dw
      };
      return [...ww].sort(((ww, xw) => dw(ww) - dw(xw)))
    }

    function kS(ww) {
      var dw;
      let {
        currency: xw,
        info: Kw,
        fx: ow,
        onFxEnd: vw
      } = ww;
      const Ow = (0, sw.useRef)(null),
        Ww = (0, sw.useRef)(null);
      (0, qS.k)(xw, Ww);
      const Sw = (0, qS.o)(xw, Kw.amount),
        Cw = null === (dw = ow.findLast((ww => null === ww.amount))) || void 0 === dw ? void 0 : dw.id;
      return (0, sw.useEffect)((() => {
        var ww;
        void 0 !== Cw && (null === (ww = Ow.current) || void 0 === ww || ww.animate([{
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }, {
          scale: "1.12"
        }, {
          scale: "1"
        }], {
          duration: 700
        }))
      }), [Cw]), (0, od.jsxs)(cx.e, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: Ow,
        className: Yx()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Sw
        }),
        title: xw,
        children: [(0, od.jsx)(wS, {
          currency: Kw,
          className: "BedwarsShopChipIcon",
          iconRef: Ww
        }), (0, od.jsx)("b", {
          children: (0, hS.b)(Sw, 4)
        }), ow.map((ww => (0, od.jsx)("i", {
          className: null === ww.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            vw(ww.id)
          },
          children: null !== ww.amount && `-${ww.amount}`
        }, ww.id)))]
      })
    }
    const QS = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const RS = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let zS = !1;

    function eS() {
      return !zS
    }
    const GS = ["upgrades", "luckyUpgrades"],
      FS = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function ZS(ww) {
      var dw, xw, Kw;
      const {
        shopInfo: ow,
        selectedCategoryKey: vw,
        selectCategory: Ow,
        canAfford: Ww,
        currencyAmounts: Cw,
        awaitingPurchase: Hw,
        message: bw,
        renderCategoryRows: Dw,
        manageLobby: Yw
      } = ww, {
        t: tw
      } = (0, Sw.I)(), {
        isTouchScreen: Mw
      } = (0, mw.o)(["isTouchScreen"]), nw = !0 === (null === (dw = (0, MS.d)()) || void 0 === dw ? void 0 : dw.goldDot), Vw = (0, sw.useContext)(mS), Iw = (0, Ls.j)(YS.f), Nw = (0, YS.c)(ow, Iw), Pw = (0, YS.x)(ow, Nw), yw = (0, YS.L)(ow, Nw, Iw), Ew = (0, sw.useRef)(null), fw = (0, sw.useRef)(null), Jw = (0, sw.useRef)(null), pw = (0, sw.useRef)(0), [Tw, Uw] = (0, sw.useState)(null), [iw, aw] = (0, sw.useState)([]), [Aw, jw] = (0, sw.useState)([]), hw = AS(ow), qw = hw.draft, uw = (0, YS.h)(ow), rw = (0, sw.useRef)(null), lw = uw.map((ww => {
        var dw;
        let {
          categoryKey: xw,
          tab: sw
        } = ww;
        return tw(null === sw ? null !== (dw = ow[xw].customTitle) && void 0 !== dw ? dw : xw : `bedwarsShop:${sw}`)
      })), kw = [...lw, Yw && "manageLobby", hw.editable && "editQuickBuy", qw && "editing"].join(), Qw = function(ww, dw) {
        const [xw, Kw] = (0, sw.useState)(""), [ow, vw] = (0, sw.useState)("measureIcons"), Ow = (0, sw.useRef)(0), [Ww, Sw] = (0, sw.useState)(""), Cw = `${xw}|${dw}`, Hw = (0, sw.useRef)(null);
        return (0, sw.useLayoutEffect)((() => {
          const dw = ww.current;
          if (!dw) return;
          const xw = new ResizeObserver((() => {
            var ww, xw;
            const sw = dw.querySelector(QS);
            Kw(`${dw.offsetWidth}:${null!==(ww=null===sw||void 0===sw?void 0:sw.offsetWidth)&&void 0!==ww?ww:0}x${null!==(xw=null===sw||void 0===sw?void 0:sw.offsetHeight)&&void 0!==xw?xw:0}`)
          }));
          return xw.observe(dw), Hw.current = xw, () => {
            xw.disconnect(), Hw.current = null
          }
        }), [ww]), (0, sw.useLayoutEffect)((() => {
          var dw;
          const xw = Hw.current,
            sw = null === (dw = ww.current) || void 0 === dw ? void 0 : dw.querySelector(QS);
          if (xw && sw) return xw.observe(sw), () => {
            xw.unobserve(sw)
          }
        }), [ww, dw]), (0, sw.useLayoutEffect)((() => {
          vw("measureIcons")
        }), [xw, dw]), (0, sw.useLayoutEffect)((() => {
          const dw = ww.current;
          if (dw && 0 !== dw.offsetWidth)
            if ("measureIcons" === ow) Ow.current = dw.offsetHeight, vw("measureNames");
            else if ("measureNames" === ow) {
            Sw(Cw);
            const ww = dw.querySelector(".BedwarsShopTabs"),
              xw = dw.getBoundingClientRect().right - parseFloat(getComputedStyle(dw).paddingRight),
              sw = dw.scrollWidth > dw.clientWidth + 1 || null !== ww && ww.getBoundingClientRect().right > xw + 1;
            vw(dw.offsetHeight > Ow.current || sw ? "icons" : "names")
          }
        }), [ow, xw, ww, Cw]), {
          named: "names" === ow || "measureNames" === ow,
          settled: ("names" === ow || "icons" === ow) && Ww === Cw
        }
      }(rw, kw), Rw = function(ww, dw, xw, Kw, ow) {
        const [vw, Ow] = (0, sw.useState)(""), [Ww, Sw] = (0, sw.useState)(!1);
        return (0, sw.useLayoutEffect)((() => {
          const dw = ww.current;
          if (!dw) return;
          const xw = new ResizeObserver((() => {
            Ow(`${dw.offsetWidth}x${dw.offsetHeight}`)
          }));
          return xw.observe(dw), () => {
            xw.disconnect()
          }
        }), [ww]), (0, sw.useLayoutEffect)((() => {
          Sw(!1)
        }), [vw, Kw]), (0, sw.useLayoutEffect)((() => {
          const ww = dw.current,
            sw = xw.current;
          !Ww && ow && ww && sw && ww.offsetHeight > 0 && sw.offsetHeight > ww.offsetHeight + 1 && Sw(!0)
        }), [dw, xw, Ww, ow, vw, Kw]), Ww
      }(Ew, fw, Jw, `${yw}|${kw}`, Qw.settled), zw = null === (xw = uw.find((ww => ww.categoryKey === vw))) || void 0 === xw ? void 0 : xw.tab, ew = (0, YS.q)(null !== zw && void 0 !== zw ? zw : null), Gw = ow[vw].items, Fw = (0, YS.l)(Gw), Zw = (0, YS.D)(Gw), Xw = (0, YS.I)(ow, vw, Iw), Bw = ww => Ww(ww, (0, sO.d)(ww, null)), Lw = ww => ww.currency ? null === Cw || void 0 === Cw ? void 0 : Cw[ww.currency] : void 0, gw = (0, sw.useRef)({
        props: ww,
        items: Gw,
        selectedTab: zw
      });
      gw.current = {
        props: ww,
        items: Gw,
        selectedTab: zw
      }, (0, sw.useEffect)((() => {
        var ww;
        null === (ww = fw.current) || void 0 === ww || ww.scrollTo({
          top: 0
        }), Uw(null)
      }), [vw]), (0, DS.b)((ww => !Mw && FS.includes(ww.code) && !ww.ctrlKey && !ww.altKey && !ww.metaKey && !(0, HS.isTypingInInput)()), (ww => {
        if (ww.stopPropagation(), !ww.repeat) {
          var dw;
          const xw = null === (dw = fw.current) || void 0 === dw ? void 0 : dw.querySelector(`.BedwarsTile[data-key-code="${ww.code}"]`);
          (0, bS.i)((() => {
            null === xw || void 0 === xw || xw.click()
          }))
        }
      }));
      const wd = ww => {
          aw((dw => [...dw, ww]))
        },
        dd = {
          attempt: (ww, dw, xw) => {
            const {
              props: sw,
              items: Kw,
              selectedTab: ow
            } = gw.current, vw = Kw[ww];
            if (!vw) return !1;
            if (xw && sw.awaitingPurchase) return !0;
            const Ow = (0, sO.d)(vw, null),
              Ww = (0, YS.F)(vw, sw.canAfford(vw, Ow));
            if ("buy" !== Ww) return dw.animate([{
              translate: "0"
            }, {
              translate: "-6px"
            }, {
              translate: "5px"
            }, {
              translate: "-4px"
            }, {
              translate: "3px"
            }, {
              translate: "0"
            }], {
              duration: 420
            }), "short" === Ww && vw.currency && wd({
              id: pw.current++,
              currency: vw.currency,
              amount: null
            }), !1;
            sw.buy(ww, vw), dw.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), vw.currency && Ow > 0 && wd({
              id: pw.current++,
              currency: vw.currency,
              amount: Ow
            });
            const Sw = dw.querySelector(".BedwarsTileArtBox");
            if (Sw && ow && !GS.includes(ow)) {
              const ww = Sw.getBoundingClientRect(),
                dw = {
                  id: pw.current++,
                  item: vw,
                  left: ww.left,
                  top: ww.top,
                  size: ww.width,
                  drop: window.innerHeight - ww.top
                };
              jw((ww => [...ww, dw]))
            }
            return !0
          },
          showTip: (ww, dw) => {
            if (null === ww || null === dw) return void Uw(null);
            const xw = dw.getBoundingClientRect();
            Uw({
              itemKey: ww,
              left: xw.left + xw.width / 2,
              top: xw.top,
              bottom: xw.bottom
            })
          }
        },
        xd = (ww, dw, xw) => {
          var sw;
          const Kw = Gw[dw];
          return (0, od.jsx)(ES, {
            itemKey: dw,
            keyCode: null !== (sw = FS[xw]) && void 0 !== sw ? sw : null,
            touch: Mw,
            item: Kw,
            state: (0, YS.F)(Kw, Bw(Kw)),
            currency: Lw(Kw),
            waiting: Hw,
            actions: dd
          }, ww)
        },
        sd = hw.editable,
        Kd = sd && {
          editing: null !== qw,
          disabled: hw.saving,
          toggle: () => {
            null === qw ? hw.start() : hw.finish(), Ow(sd.categoryKey)
          }
        },
        vd = Tw ? Gw[Tw.itemKey] : void 0;
      ! function(ww, dw) {
        const xw = (0, sw.useRef)(ww);
        xw.current = ww, (0, sw.useEffect)((() => {
          const ww = () => {
            zS = xw.current, dw(null)
          };
          return window.addEventListener("pointerdown", ww, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", ww, {
              capture: !0
            }), zS = !1
          }
        }), [dw])
      }(void 0 !== vd, Uw);
      const Od = {
        "--bwRows": Pw,
        "--bwCols": Nw.columns,
        "--bwTileMinW": `${Nw.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, od.jsxs)("div", {
        ref: Ew,
        className: Yx()("BedwarsShopHost", {
          BedwarsShopTouch: Mw,
          BedwarsShopScrolls: Rw,
          BedwarsShopFullTiles: Nw.fullTiles
        }),
        style: Od,
        children: [(0, od.jsxs)(cx.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Yx()("BedwarsShop", {
            BedwarsShopEditing: qw
          }),
          children: [(0, od.jsxs)("header", {
            ref: rw,
            className: "BedwarsShopHead",
            children: [(0, od.jsx)(aS, {
              tabs: uw,
              labels: lw,
              named: Qw.named,
              selectedCategoryKey: vw,
              selectCategory: Ow,
              traderDot: nw,
              disabled: ww => {
                let {
                  categoryKey: dw,
                  tab: xw
                } = ww;
                return null !== qw && ! function(ww, dw) {
                  return "quickBuy" === ww || Object.values(dw).some((ww => {
                    var dw;
                    return void 0 !== (null === (dw = ww.bedwars) || void 0 === dw ? void 0 : dw.pin)
                  }))
                }(xw, ow[dw].items)
              },
              editKey: Kd,
              manageLobby: Yw
            }), qw && sd && Kd && (0, od.jsx)(nS, {
              count: qw.length,
              max: sd.maxPins,
              canReset: !cS(qw, sd.defaults),
              onReset: () => {
                hw.setDraft([...sd.defaults])
              },
              onDone: Kd.toggle
            }), !qw && (0, od.jsx)(rS, {
              currencyAmounts: Cw,
              fx: iw,
              onFxEnd: ww => {
                aw((dw => dw.filter((dw => dw.id !== ww))))
              }
            }), (0, od.jsx)("div", {
              ref: Vw,
              className: "BedwarsShopClose"
            })]
          }), (0, od.jsxs)(cx.e, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": yw
            },
            children: [(0, od.jsx)("div", {
              ref: Jw,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, od.jsx)("div", {
              ref: fw,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                Uw(null)
              },
              children: (0, od.jsxs)("div", {
                className: Yx()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, YS.n)(Gw)
                }),
                children: [ew && (0, od.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Dw()
                }), Fw.length > 0 && (0, od.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": Fw.length
                  },
                  children: Fw.map(((ww, dw) => {
                    let {
                      stat: xw,
                      itemKey: sw
                    } = ww;
                    return xd(xw, sw, dw)
                  }))
                }), qw && sd && !ew && (0, od.jsx)(pS, {
                  shopInfo: ow,
                  categoryKey: vw,
                  editable: sd,
                  draft: qw,
                  setDraft: hw.setDraft,
                  touch: Mw,
                  tileStateOf: ww => (0, YS.F)(ww, Bw(ww)),
                  currencyOf: Lw,
                  keyCodes: FS
                }, vw), !qw && !ew && (0, od.jsx)("div", {
                  className: Yx()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== Xw
                  }),
                  style: null === Xw ? void 0 : {
                    "--bwGridRows": Xw
                  },
                  children: Zw.map(((ww, dw) => xd(ww, ww, Fw.length + dw)))
                })]
              })
            }), (0, od.jsx)(jS, {
              scrollerRef: fw
            })]
          }), bw]
        }), Tw && vd && (0, od.jsxs)(cx.e, {
          level: 3,
          surface: "page",
          className: Yx()("BedwarsShopTip", {
            BedwarsShopTipBelow: Tw.top < 120
          }),
          style: {
            "--bwTipX": `${Tw.left}px`,
            top: Tw.top < 120 ? Tw.bottom : Tw.top
          },
          children: [(0, od.jsx)("b", {
            children: (0, od.jsx)(mO.c, {
              text: null !== (Kw = vd.customTitle) && void 0 !== Kw ? Kw : Tw.itemKey
            })
          }), (0, od.jsx)(mO.c, {
            text: vd.description
          })]
        }), Aw.map((ww => (0, od.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: ww.left,
            top: ww.top,
            width: ww.size,
            height: ww.size,
            "--bwDrop": `${ww.drop}px`
          },
          onAnimationEnd: () => {
            jw((dw => dw.filter((dw => dw.id !== ww.id))))
          },
          children: ww.item.image && (0, od.jsx)(SO, {
            item: ww.item
          })
        }, ww.id)))]
      })
    }

    function XS(ww) {
      let {
        currency: dw,
        info: xw,
        smaller: Kw,
        show: ow
      } = ww;
      const vw = (0, sw.useRef)(null);
      (0, qS.k)(dw, vw, ow);
      const Ow = (0, qS.o)(dw, xw.amount);
      return (0, od.jsxs)("div", {
        className: Yx()("ShopCurrencyDiv", {
          SmallText: Kw
        }),
        children: [(0, od.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, od.jsx)("div", {
            ref: vw,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: xw.iconColour
            },
            children: (0, od.jsx)(gW, {
              iconName: xw.icon
            })
          }), "\xa0", (0, hS.b)(Ow, 6)]
        }), void 0 !== xw.subtext && xw.subtext.length > 0 && (0, od.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, od.jsx)(mO.c, {
            text: xw.subtext
          })
        })]
      })
    }
    class BS {
      constructor(ww) {
        this.info = ww
      }
      static fromShopInfo(ww) {
        const dw = {};
        for (const xw in ww) {
          const sw = !0 === ww[xw].redDot && !0 !== ww[xw].forceRemoveRedDot;
          dw[xw] = {
            redDot: sw,
            items: {}
          };
          for (const Kw in ww[xw].items) {
            const sw = ww[xw].items[Kw],
              ow = !0 === sw.redDot && !0 !== sw.forceRemoveRedDot;
            dw[xw].items[Kw] = {
              redDot: ow
            }
          }
        }
        return new BS(dw)
      }
      anyCategoryHasRedDots() {
        for (const ww in this.info)
          if (this.categoryHasRedDot(ww)) return !0;
        return !1
      }
      doesCategoryExist(ww) {
        return !(0, nw.J)(this.info[ww])
      }
      categoryHasRedDot(ww) {
        return !0 === this.info[ww].redDot
      }
      updateCategoryRedDot(ww, dw) {
        this.info[ww].redDot = dw
      }
      doesItemExist(ww, dw) {
        return this.doesCategoryExist(ww) && !(0, nw.J)(this.info[ww].items[dw])
      }
      itemHasRedDot(ww, dw) {
        return !0 === this.info[ww].items[dw].redDot
      }
      updateItemRedDot(ww, dw, xw) {
        this.info[ww].items[dw].redDot = xw
      }
      shallowCopy() {
        return new BS(this.info)
      }
    }

    function LS(ww, dw) {
      return `${ww}\x1f${dw}`
    }

    function gS(ww, dw, xw) {
      const sw = BS.fromShopInfo(ww);
      for (const Ow in ww) {
        var Kw;
        if (xw.doesCategoryExist(Ow)) {
          (null === (Kw = dw[Ow]) || void 0 === Kw ? void 0 : Kw.redDot) === ww[Ow].redDot && sw.updateCategoryRedDot(Ow, xw.categoryHasRedDot(Ow));
          for (const Kw in ww[Ow].items) {
            var ow, vw;
            xw.doesItemExist(Ow, Kw) && ((null === (ow = dw[Ow]) || void 0 === ow || null === (vw = ow.items[Kw]) || void 0 === vw ? void 0 : vw.redDot) === ww[Ow].items[Kw].redDot && sw.updateItemRedDot(Ow, Kw, xw.itemHasRedDot(Ow, Kw)))
          }
        }
      }
      return sw
    }

    function wC(ww, dw, xw, sw, Kw) {
      if (null !== dw && !sw) return dw;
      if (null === xw || !ww[xw] || Kw && !sw) {
        const dw = (0, YS.m)(ww);
        return dw.length > 0 ? dw[0] : null
      }
      return xw
    }

    function dC(ww, dw, xw) {
      if ((0, nw.J)(ww) || 0 === Object.keys(ww).length) return {
        shopInfo: {},
        redDotInfo: BS.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: sw,
        autoSelectCategory: Kw
      } = function(ww) {
        const dw = Vw.siteUsedData[Vw.siteUsed].adConfig.showRewardedAds,
          xw = {};
        let sw = null;
        for (const Kw in ww) {
          const ow = ww[Kw],
            vw = {};
          let Ow = !1;
          for (const ww in ow.items) {
            const xw = ow.items[ww];
            (0, sO.k)(xw, dw) && (vw[ww] = xw, Ow = !0)
          }
          Ow && (xw[Kw] = {
            ...ow,
            items: vw
          }, !0 === ow.autoSelectCategory && (sw = Kw))
        }
        return {
          shopInfo: xw,
          autoSelectCategory: sw
        }
      }(ww);
      return {
        shopInfo: sw,
        redDotInfo: gS(sw, dw.shopInfo, dw.redDotInfo),
        selectedCategoryKey: wC(sw, Kw, dw.selectedCategoryKey, xw, (0, YS.p)(sw) && !(0, YS.p)(dw.shopInfo))
      }
    }

    function xC(ww, dw, xw, sw, Kw) {
      const ow = {},
        vw = (ww, dw, vw, Ow) => {
          var Ww, Sw;
          const Cw = LS(ww, dw),
            Hw = null !== (Ww = xw[Cw]) && void 0 !== Ww ? Ww : xw[dw];
          if (null !== (Sw = Ow.userInput) && void 0 !== Sw && Sw.type) switch (Ow.userInput.type) {
            case "dropdown": {
              var bw;
              const ww = !Hw || !Ow.userInput.dropdownOptions.some((ww => (0, sO.f)(ww) === Hw)),
                dw = Ow.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === vw || void 0 === vw || null === (bw = vw.userInput) || void 0 === bw ? void 0 : bw.type) || JSON.stringify(vw.userInput.dropdownOptions) !== JSON.stringify(Ow.userInput.dropdownOptions)),
                xw = Ow.userInput,
                sw = !(0, nw.J)(xw.initialValue) && xw.dropdownOptions.some((ww => (0, sO.f)(ww) === xw.initialValue));
              var mw;
              if (ww || dw)
                if (sw) ow[Cw] = null !== (mw = Ow.userInput.initialValue) && void 0 !== mw ? mw : null;
                else Ow.userInput.dropdownOptions.length > 0 ? ow[Cw] = (0, sO.f)(Ow.userInput.dropdownOptions[0]) : ow[Cw] = null;
              else ow[Cw] = Hw;
              return
            }
            case "text":
            case "number":
              var Dw, Yw, tw;
              if ((null === vw || void 0 === vw ? void 0 : vw.userInput) !== Ow.userInput) ow[Cw] = null !== (Dw = null !== (Yw = Ow.userInput.initialValue) && void 0 !== Yw ? Yw : Hw) && void 0 !== Dw ? Dw : "";
              else ow[Cw] = null !== (tw = null !== Hw && void 0 !== Hw ? Hw : Ow.userInput.initialValue) && void 0 !== tw ? tw : "";
              return;
            case "color":
              var Mw, Vw, Iw;
              if ((null === vw || void 0 === vw ? void 0 : vw.userInput) !== Ow.userInput) ow[Cw] = null !== (Mw = null !== (Vw = Ow.userInput.initialValue) && void 0 !== Vw ? Vw : Hw) && void 0 !== Mw ? Mw : "#000000";
              else ow[Cw] = null !== (Iw = null !== Hw && void 0 !== Hw ? Hw : Ow.userInput.initialValue) && void 0 !== Iw ? Iw : "#000000";
              return;
            case "player": {
              const ww = (0, sO.i)(sw, Kw, Ow.userInput);
              return void(Hw && ww.includes(Hw) ? ow[Cw] = Hw : ow[Cw] = ww.length > 0 ? ww[0] : null)
            }
          }
        };
      for (const Ww in ww)
        for (const xw in ww[Ww].items) {
          var Ow;
          const sw = ww[Ww].items[xw];
          vw(Ww, xw, null === (Ow = dw[Ww]) || void 0 === Ow ? void 0 : Ow.items[xw], sw)
        }
      return ow
    }
    var sC = xw(986);
    const KC = (0, sw.memo)((function(ww) {
      let {
        show: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), Kw = (0, bs.j)("players", WC), ow = (0, bs.j)("players", SC), vw = (0, MO.b)(), [Ww, Hw] = (0, sw.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: BS.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), bw = (0, sw.useRef)(""), mw = (0, sw.useRef)(null), Yw = (0, sw.useRef)(0), nw = (0, sw.useRef)(void 0), Vw = (0, sw.useRef)(null), Iw = (0, sw.useRef)(Ww), Nw = (0, sw.useRef)(null), Pw = (0, sw.useRef)(!1), yw = Ww.redDotInfo.anyCategoryHasRedDots(), [Ew, fw] = (0, sw.useState)(null), Jw = (0, sw.useRef)(!1);
      let pw = !1,
        Tw = 0,
        Uw = 0;
      if (Ww.currencyAmounts) {
        for (const ww in Ww.currencyAmounts) {
          var iw;
          const dw = Ww.currencyAmounts[ww];
          dw.hidden || (Tw++, (null === (iw = dw.subtext) || void 0 === iw ? void 0 : iw.length) > 0 && Uw++)
        }
        pw = Tw + Uw > 4
      }(0, sw.useEffect)((() => {
        Zs.m.Mb("showShopIconRedDot", yw, !0)
      }), [yw]), (0, sw.useEffect)((() => {
        Cw.gameBridge.send("setShopOpen", dw), dw || (clearTimeout(nw.current), Hw((ww => ww.awaitingPurchase ? {
          ...ww,
          awaitingPurchase: !1
        } : ww)))
      }), [dw]), (0, sw.useEffect)((() => () => {
        Cw.gameBridge.send("setShopOpen", !1), clearTimeout(nw.current)
      }), []), (0, sw.useEffect)((() => {
        var ww;
        Iw.current = Ww, (0, MS.c)((null !== (ww = Nw.current) && void 0 !== ww ? ww : Ww).shopInfo, Ww.currencyAmounts)
      }), [Ww]), (0, sw.useEffect)((() => {
        if (null === Ew) return;
        return (0, tO.b)("pointerdown", (ww => {
          const dw = ww.target;
          null !== dw && void 0 !== dw && dw.closest(".ShopItem") || fw(null)
        }))
      }), [Ew]);
      const aw = ww => {
          Hw((dw => ({
            ...dw,
            ...ww
          })))
        },
        Aw = ww => {
          var dw;
          clearTimeout(null === (dw = Ww.onBoughtInfo) || void 0 === dw ? void 0 : dw.timeout);
          const xw = setTimeout((() => {
            aw({
              onBoughtInfo: null
            })
          }), VO.d);
          bw.current = ww, aw({
            onBoughtInfo: {
              text: ww,
              timeout: xw,
              categoryKey: mw.current
            }
          })
        },
        jw = ww => {
          const dw = dC(ww, Ww, !0);
          return (0 === Object.keys(dw.shopInfo).length || Pw.current && !(0, YS.p)(dw.shopInfo)) && Dw.f.closePage(Mw.r.SHOP), {
            ...dw,
            userInputsPerItem: xC(dw.shopInfo, Ww.shopInfo, Ww.userInputsPerItem, Kw, ow)
          }
        },
        hw = () => {
          var ww;
          return null !== (ww = Nw.current) && void 0 !== ww ? ww : Ww
        },
        qw = ww => {
          const dw = hw(),
            xw = dC(ww, dw, !1);
          Nw.current = xw, rw(), (0, MS.c)(xw.shopInfo, Iw.current.currencyAmounts);
          const sw = xw.redDotInfo.anyCategoryHasRedDots();
          sw !== dw.redDotInfo.anyCategoryHasRedDots() && Zs.m.Mb("showShopIconRedDot", sw, !0)
        },
        uw = () => {
          const ww = Nw.current;
          null !== ww && (Nw.current = null, Hw((dw => {
            const xw = xC(ww.shopInfo, dw.shopInfo, dw.userInputsPerItem, Kw, ow);
            return {
              ...dw,
              ...ww,
              userInputsPerItem: xw
            }
          })))
        },
        {
          schedulePremount: rw,
          itemsToDraw: lw
        } = function(ww, dw) {
          const xw = (0, sw.useRef)(null),
            Kw = (0, sw.useRef)(null),
            ow = (0, bs.j)("connectedGame", (ww => ww.gameNameWithVariation)),
            vw = (0, sw.useRef)(ow),
            Ow = (0, sw.useRef)(0),
            [Ww, Sw] = (0, sw.useState)(null),
            Cw = (0, sw.useRef)(null);
          var Hw;
          vw.current !== ow && (vw.current = ow, Ow.current++, xw.current = null, null === (Hw = Cw.current) || void 0 === Hw || Hw.call(Cw), Cw.current = null);
          const bw = Ww === Ow.current;
          return (0, sw.useEffect)((() => () => {
            var ww;
            null === (ww = Cw.current) || void 0 === ww || ww.call(Cw)
          }), []), (0, sw.useEffect)((() => {
            const dw = Kw.current;
            if (ww || null === dw) return;
            (0, Ss.d)(dw), document.activeElement instanceof HTMLElement && dw.contains(document.activeElement) && document.activeElement.blur();
            const xw = dw.closest(".ShopItemsWrapper");
            null !== xw && (xw.scrollTop = 0)
          }), [ww]), (0, sw.useLayoutEffect)((() => {
            bw && dw()
          }), [bw]), {
            schedulePremount: () => {
              if (bw || null !== Cw.current || !(0, sC.b)()) return;
              const ww = Ow.current;
              Cw.current = (0, sC.e)((() => {
                Sw(ww)
              }))
            },
            itemsToDraw: (dw, ow) => {
              if (null !== xw.current && (!dw || !ww)) return xw.current;
              if (!ww && (!dw || !bw)) return null;
              const vw = (0, sw.cloneElement)(ow(), {
                ref: Kw
              });
              return xw.current = vw, vw
            }
          }
        }(dw, uw),
        kw = (ww, dw, xw) => {
          const sw = Ww.selectedCategoryKey,
            Kw = LS(sw, ww),
            ow = null !== xw && void 0 !== xw ? xw : Ww.userInputsPerItem[Kw],
            vw = {
              categoryKey: sw,
              itemKey: ww,
              userInput: ow
            };
          if (mw.current = sw, dw.isRewardedAd) {
            if (Date.now() - Yw.current < 5e3) return;
            (0, ex.lb)((() => {
              var xw, sw, ow;
              console.log("bought rewarded ad");
              const Ow = Nw.current,
                Ww = (null !== Ow && void 0 !== Ow ? Ow : Iw.current).shopInfo,
                Sw = vw.categoryKey ? null === (xw = Ww[vw.categoryKey]) || void 0 === xw ? void 0 : xw.items[ww] : null;
              if (!Sw || !Sw.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (sw = dw.userInput) || void 0 === sw ? void 0 : sw.type) === (null === Sw || void 0 === Sw || null === (ow = Sw.userInput) || void 0 === ow ? void 0 : ow.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: Hw,
                userInputsPerItem: bw
              } = Iw.current, mw = zw.current;
              vw.userInput = (null === Ow ? bw : xC(Ow.shopInfo, Hw, bw, mw.playerIds, mw.localPlayerId))[Kw], Cw.gameBridge.send("buyShopItem", vw), dw.onBoughtMessage && Aw(dw.onBoughtMessage)
            })), Yw.current = Date.now()
          } else {
            Cw.gameBridge.send("buyShopItem", vw), aw({
              awaitingPurchase: !0
            }), clearTimeout(nw.current), nw.current = setTimeout((() => {
              Vw.current = null, aw({
                awaitingPurchase: !1
              })
            }), 1e3);
            const ww = (0, sO.d)(dw, ow);
            if (Vw.current = null, !isNaN(ww) && (0, VO.h)(Ww.currencyAmounts, dw.currency)) {
              0 !== ww && (Vw.current = {
                currency: dw.currency,
                amountBefore: Ww.currencyAmounts[dw.currency].amount
              });
              const xw = {
                ...Ww.currencyAmounts
              };
              xw[dw.currency].amount -= ww, aw({
                currencyAmounts: xw
              })
            }
            dw.onBoughtMessage && Aw(dw.onBoughtMessage)
          }
        },
        Qw = (ww, dw) => {
          if (null === dw || !ww.shopInfo[dw]) return ww;
          let xw = ww.redDotInfo;
          return xw.categoryHasRedDot(dw) && (xw.updateCategoryRedDot(dw, !1), xw = xw.shallowCopy()), {
            ...ww,
            selectedCategoryKey: dw,
            redDotInfo: xw
          }
        },
        Rw = ww => {
          uw(), Hw((dw => Qw(dw, ww)))
        };
      (0, tw.h)(cO.n, (() => {
        uw(), Hw((ww => {
          const dw = (0, cO.o)((0, YS.m)(ww.shopInfo), ww.selectedCategoryKey, (dw => (0, cO.j)(ww.shopInfo[dw].items)));
          return dw === ww.selectedCategoryKey ? ww : Qw(ww, dw)
        }))
      })), (0, tw.h)("showShopFromServer", (ww => {
        let {
          toggle: xw,
          bw: sw
        } = ww;
        const Kw = 0 !== Object.keys(hw().shopInfo).length;
        sw && Rw(sw), !Kw || xw && dw ? Dw.f.closePage(Mw.r.SHOP) : Dw.f.openPage(Mw.r.SHOP)
      })), (0, tw.h)(VO.l, (ww => {
        Rw(ww), Dw.f.openPage(Mw.r.SHOP)
      })), (0, tw.h)("closeShopOnDamaged", (() => {
        dw && Dw.f.close()
      })), (0, tw.h)("overShopInfo", (ww => {
        Aw(ww)
      })), (0, Ow.j)("currencyAmounts", (ww => {
        var dw;
        const xw = Vw.current;
        xw && (null === ww || void 0 === ww || null === (dw = ww[xw.currency]) || void 0 === dw ? void 0 : dw.amount) === xw.amountBefore ? aw({
          currencyAmounts: ww
        }) : (Vw.current = null, aw({
          currencyAmounts: ww,
          awaitingPurchase: !1
        }))
      })), (0, Ow.j)("shopInfo", (ww => {
        dw ? aw({
          ...jw(ww),
          awaitingPurchase: !1
        }) : qw(ww)
      })), (0, sw.useLayoutEffect)((() => {
        dw && (Pw.current = (0, YS.p)(hw().shopInfo), uw())
      }), [dw]);
      const zw = (0, sw.useRef)({
        playerIds: Kw,
        localPlayerId: ow
      });
      (0, sw.useEffect)((() => {
        zw.current.playerIds === Kw && zw.current.localPlayerId === ow || (zw.current = {
          playerIds: Kw,
          localPlayerId: ow
        }, dw ? Hw((ww => {
          const dw = jw(ww.shopInfo);
          return {
            ...ww,
            ...dw
          }
        })) : qw(hw().shopInfo))
      }), [Kw, ow]);
      const ew = Ww.selectedCategoryKey,
        Gw = (0, fW.h)(),
        Fw = (ww, dw) => (0, VO.f)(Ww.currencyAmounts, ww, dw),
        Zw = (ww, dw) => {
          var xw, sw, Kw;
          const ow = LS(ew, ww),
            vw = Ww.shopInfo[ew].items[ww],
            Ow = Gw ? vw : function(ww) {
              var dw, xw, sw, Kw, ow;
              const vw = ww.ifHyperRankUnsold;
              if (!vw) return ww;
              return {
                ...ww,
                canBuy: null !== (dw = vw.canBuy) && void 0 !== dw ? dw : ww.canBuy,
                buyButtonText: null !== (xw = vw.buyButtonText) && void 0 !== xw ? xw : ww.buyButtonText,
                customTitle: null !== (sw = vw.customTitle) && void 0 !== sw ? sw : ww.customTitle,
                description: null !== (Kw = vw.description) && void 0 !== Kw ? Kw : ww.description,
                hidden: null !== (ow = vw.hidden) && void 0 !== ow ? ow : ww.hidden
              }
            }(vw);
          if (Ow.hidden) return null;
          const Sw = Ww.userInputsPerItem[ow],
            Cw = (0, sO.d)(Ow, Sw),
            Hw = Fw(Ow, Cw),
            bw = Ow.enchant,
            mw = bw ? (0, Ed.ob)(null !== (xw = Ow.customTitle) && void 0 !== xw ? xw : ww, {
              colour: Ed.fb[bw.tier]
            }) : null !== (sw = Ow.customTitle) && void 0 !== sw ? sw : ww,
            Dw = dw => {
              const xw = null !== dw && void 0 !== dw ? dw : Sw,
                sw = void 0 !== dw ? (0, sO.d)(Ow, dw) : Cw;
              Fw(Ow, sw) && null !== xw && kw(ww, Ow, dw);
              let Kw = Ww.redDotInfo;
              Kw.itemHasRedDot(ew, ww) && (Kw.updateItemRedDot(ew, ww, !1), Kw = Kw.shallowCopy()), aw({
                redDotInfo: Kw
              })
            };
          return Ow.hyperRankOffer && !Ow.userInput ? (0, od.jsx)(DO.d, {
            title: mw,
            buttonText: Ow.buyButtonText,
            onClick: () => {
              Dw()
            }
          }, ow) : (0, od.jsxs)(cx.e, {
            level: 3,
            size: "medium",
            interactive: !Ow.userInput && Hw,
            className: Yx()("ShopItem", {
              ShopItemNoInput: !Ow.userInput,
              ShopItemNoInputCanBuy: !Ow.userInput && Hw,
              ShopItemNoInputSelected: Ow.isSelected,
              ShopItemEnchant: !!bw
            }),
            "data-pad-focusable": !Ow.userInput || void 0,
            "data-pad-unavailable": !Ow.userInput && !Hw || void 0,
            "data-pad-repeat": null !== (Kw = (0, cO.d)(Ow)) && void 0 !== Kw ? Kw : void 0,
            "data-pad-repeat-wait": Ww.awaitingPurchase || void 0,
            onClick: () => {
              if (bw && Jw.current) {
                if (Ew !== ow) return void fw(ow);
                fw(null)
              }
              Ow.userInput || Dw()
            },
            onPointerDown: ww => {
              bw && (Jw.current = (0, oO.u)(ww))
            },
            onPointerEnter: ww => {
              bw && !(0, oO.u)(ww) && fw(ow)
            },
            onPointerLeave: ww => {
              bw && !(0, oO.u)(ww) && fw((ww => ww === ow ? null : ww))
            },
            style: {
              zIndex: Object.keys(Ww.shopInfo[ew].items).length - dw
            },
            children: [Ww.redDotInfo.itemHasRedDot(ew, ww) && (0, od.jsx)(HO.d, {
              top: "-6px",
              right: "-6px"
            }), Ow.badge && (0, od.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, od.jsx)("div", {
                className: Yx()("ShopBadgeMain", Ow.badge.type),
                children: (0, od.jsx)(mO.c, {
                  text: Ow.badge.text
                })
              })
            }), (0, od.jsx)("div", {
              className: "ShopItemLeft",
              children: Ow.image && (0, od.jsx)(SO, {
                item: Ow,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, od.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, od.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, od.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, od.jsx)(mO.c, {
                    text: mw
                  })
                }), (0, od.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, od.jsx)(mO.c, {
                    text: Ow.description
                  })
                })]
              }), Ow.userInput && (0, od.jsxs)("div", {
                className: "ShopItemInputsContainer",
                "data-click-sound": "off",
                onClick: ww => {
                  ww.stopPropagation()
                },
                children: [(0, od.jsx)(vC, {
                  item: Ow,
                  currInput: Sw,
                  updateInput: dw => {
                    ((ww, dw, xw) => {
                      const sw = LS(ww, dw),
                        Kw = {
                          ...Ww.userInputsPerItem
                        };
                      Kw[sw] = xw, aw({
                        userInputsPerItem: Kw
                      })
                    })(ew, ww, dw)
                  },
                  onSubmit: ww => {
                    Dw(ww)
                  }
                }), ("dropdown" !== Ow.userInput.type || !Ow.userInput.autoSubmit) && (0, od.jsx)(Bw.f, {
                  className: "ItemCostButton",
                  disabled: !Hw && null !== Sw,
                  onClick: () => {
                    Dw()
                  },
                  children: (0, od.jsx)(oC, {
                    item: Ow,
                    cost: Cw,
                    currencyAmounts: Ww.currencyAmounts
                  })
                })]
              })]
            }), !Ow.userInput && (0, od.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, od.jsx)(oC, {
                item: Ow,
                cost: Cw,
                currencyAmounts: Ww.currencyAmounts
              })
            }), bw && Ew === ow && (0, od.jsxs)(cx.e, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, od.jsx)(mO.c, {
                text: mw
              }), (0, od.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, od.jsx)(mO.c, {
                  text: (0, KO.d)("", bw.enchantments, bw.enchantmentData)
                })
              })]
            })]
          }, ow)
        },
        Xw = function(ww) {
          for (const dw in ww)
            if (ww[dw].smp) return !0;
          return !1
        }(Ww.shopInfo),
        Lw = QO(Ww.shopInfo, ew),
        gw = function(ww, dw) {
          var xw;
          return !!dw && !(null === (xw = ww[dw]) || void 0 === xw || !xw.loadout)
        }(Ww.shopInfo, ew),
        wd = () => {
          (0, nO.g)({
            page: (0, nO.d)(),
            source: "shop"
          })
        },
        dd = (0, YS.p)(Ww.shopInfo),
        xd = dd && dw,
        sd = () => {
          var ww;
          return (0, od.jsxs)(od.Fragment, {
            children: [(null === (ww = Ww.shopInfo[ew]) || void 0 === ww ? void 0 : ww.description) && (0, od.jsx)(cx.e, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, od.jsx)(mO.c, {
                text: Ww.shopInfo[ew].description
              })
            }), lw(null === Nw.current, (() => {
              var ww;
              return (0, od.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, VO.m)(null === (ww = Ww.shopInfo[ew]) || void 0 === ww ? void 0 : ww.items).map(((ww, dw) => Zw(ww, dw)))
              })
            }))]
          })
        },
        Kd = (0, od.jsx)("div", {
          className: Yx()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Ww.onBoughtInfo
          }),
          children: (0, od.jsx)(mO.c, {
            text: bw.current
          })
        });
      return (0, od.jsxs)(xO.d, {
        className: Yx()("Menu ShopBody", {
          ShopBodyBedwars: xd
        }),
        show: dw,
        children: [xd && Ww.shopInfo[ew] && (0, od.jsx)(ZS, {
          shopInfo: Ww.shopInfo,
          selectedCategoryKey: ew,
          selectCategory: Rw,
          buy: kw,
          canAfford: Fw,
          currencyAmounts: Ww.currencyAmounts,
          awaitingPurchase: Ww.awaitingPurchase,
          message: Kd,
          renderCategoryRows: sd,
          manageLobby: vw ? wd : null
        }), 0 !== Object.keys(Ww.shopInfo).length && !dd && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, od.jsx)(bO.d, {
              items: zW(Ww.shopInfo).map((ww => {
                var dw;
                return ww === kW ? {
                  id: ww,
                  title: xw("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: ww,
                  title: xw(null !== (dw = Ww.shopInfo[ww].customTitle) && void 0 !== dw ? dw : ww),
                  redDot: Ww.redDotInfo.categoryHasRedDot(ww)
                }
              })),
              link: vw ? {
                faIcon: "users-gear",
                title: xw("lobbyManageEntry:manageLobby"),
                onClick: wd
              } : void 0,
              selectedItemId: gw ? kW : ew,
              onClick: ww => {
                ww !== kW ? Rw(ww) : gw || Rw(QW(Ww.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, cO.f)(ew)
            }), (0, od.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Ww.currencyAmounts && Object.keys(Ww.currencyAmounts).map((ww => {
                const xw = Ww.currencyAmounts[ww];
                return xw.hidden ? null : (0, od.jsx)(XS, {
                  currency: ww,
                  info: xw,
                  smaller: pw,
                  show: dw
                }, ww)
              }))
            })]
          }), (0, od.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [Xw && (0, od.jsx)(uW, {
              show: dw,
              shopInfo: Ww.shopInfo,
              selectedCategoryKey: ew,
              buy: (ww, dw, xw) => {
                kw(ww, dw, xw)
              },
              canAfford: Fw,
              message: Ww.onBoughtInfo
            }), gw && dw && (0, od.jsxs)(od.Fragment, {
              children: [Kd, (0, od.jsx)(oS, {
                shopInfo: Ww.shopInfo,
                selectedCategoryKey: ew,
                selectCategory: Rw,
                buy: kw,
                canAfford: Fw,
                currencyAmounts: Ww.currencyAmounts
              })]
            }), null === Lw && !gw && (0, od.jsxs)(od.Fragment, {
              children: [Kd, (0, od.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, od.jsx)("div", {
                  className: "ShopItemsInner",
                  children: sd()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function oC(ww) {
      let {
        item: dw,
        cost: xw,
        currencyAmounts: sw
      } = ww;
      const Kw = !isNaN(xw) && 0 !== xw && (0, VO.h)(sw, dw.currency);
      let ow = null;
      return dw.buyButtonText ? ow = dw.buyButtonText : Kw ? (ow = xw, dw.sell && (ow = -1 * xw), ow = ow.toString()) : 0 === xw ? ow = "Free" : dw.isRewardedAd && (ow = "Watch ad"), (0, nw.J)(ow) || " " === ow ? null : (0, od.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Kw && (0, od.jsx)("div", {
          style: {
            color: sw[dw.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, od.jsx)(gW, {
            iconName: sw[dw.currency].icon
          })
        }), (0, od.jsx)("div", {
          className: "BuyItemCost",
          children: (0, od.jsx)(mO.c, {
            text: ow
          })
        })]
      })
    }

    function vC(ww) {
      let {
        item: dw,
        currInput: xw,
        updateInput: Kw,
        onSubmit: ow
      } = ww;
      const {
        t: vw
      } = (0, Sw.I)(), Ow = (0, sw.useRef)(null);
      if ((0, sw.useEffect)((() => {
          const ww = Ow.current;
          ww && ww.value !== xw && document.activeElement !== ww && (ww.value = null !== xw && void 0 !== xw ? xw : "")
        }), [xw]), !dw.userInput) return null;
      let Cw = dw.userInput;
      if (Ww.featureFlags.sanitizeShopInput && "text" === dw.userInput.type && (Cw = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === Cw.type || "number" === Cw.type) {
        var Hw, bw;
        console.assert(void 0 !== xw, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(dw)}`);
        const ww = "text" === Cw.type && Cw.wordCharsOnly;
        return (0, od.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, od.jsx)(wd.b, {
            className: "ShopItemUserInputText",
            placeholderText: vw(Cw.placeholderText),
            defaultValue: xw,
            domRef: Ow,
            onValueChange: (dw, xw) => {
              !0 === ww && (dw = (0, Jo.$)(dw)), Ow.current.value = dw, Kw(dw)
            },
            onEnter: ow,
            type: Cw.type
          }, (null !== (Hw = Cw.initialValue) && void 0 !== Hw ? Hw : "") + (null !== (bw = Cw.placeholderText) && void 0 !== bw ? bw : ""))
        })
      }
      if ("dropdown" === Cw.type) {
        console.assert(void 0 !== xw, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(dw)}`);
        const ww = Cw.autoSubmit;
        return (0, od.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, od.jsx)(Ss.c, {
            revealOnOpen: !0,
            options: Cw.dropdownOptions.map((ww => (0, sO.f)(ww))),
            value: xw,
            onChange: dw => {
              let {
                value: xw
              } = dw;
              Kw(xw), ww && ow(xw)
            }
          })
        })
      }
      return "player" === Cw.type ? (0, od.jsx)(OC, {
        userInput: Cw,
        currInput: xw,
        updateInput: Kw
      }) : "color" === Cw.type ? (0, od.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, od.jsx)("input", {
          type: "color",
          value: xw,
          onChange: ww => {
            Kw(ww.target.value)
          }
        })
      }) : null
    }

    function OC(ww) {
      let {
        userInput: dw,
        currInput: xw,
        updateInput: sw
      } = ww;
      const Kw = (0, bs.k)("players"),
        ow = (0, bs.k)("hiddenPlayerNames"),
        vw = (0, sO.i)(Kw.ids, Kw.localId, dw);
      return (0, od.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, od.jsx)(Ss.c, {
          revealOnOpen: !0,
          options: vw.map((ww => {
            const {
              name: dw
            } = Kw.byId[ww];
            return {
              value: ww,
              label: null === dw ? "" : (0, YO.g)(dw, ow)
            }
          })),
          value: xw,
          onChange: ww => {
            let {
              value: dw
            } = ww;
            sw(dw)
          }
        })
      })
    }

    function WC(ww) {
      let {
        ids: dw
      } = ww;
      return dw
    }

    function SC(ww) {
      let {
        localId: dw
      } = ww;
      return dw
    }
    var CC = xw(39945),
      HC = xw(39674);
    const bC = (0, sw.lazy)((() => Promise.resolve().then((() => xw(7850))).then((ww => ww.inGameUiLoaded().then((() => ({
        default: ww.Lobbyleaderboard
      }))))))),
      mC = (0, sw.lazy)((() => xw.e(153).then((() => xw(45116))).then((ww => ({
        default: ww.LobbyManageView
      })))));

    function DC(ww) {
      let {
        show: dw
      } = ww;
      return dw ? (0, od.jsx)(YC, {}) : null
    }

    function YC() {
      const {
        t: ww
      } = (0, Sw.I)(), dw = (0, MO.b)(), xw = (0, Ow.l)("lobbyTeamColumns"), [Kw, ow] = (0, sw.useState)(xw ? "teams" : "lobby"), vw = [{
        value: "lobby",
        icon: "trophy",
        label: ww(xw ? "lobbyManage:allStats" : "general:lobby")
      }];
      return xw && vw.unshift({
        value: "teams",
        icon: "user-group",
        label: ww("lobbyManage:teams")
      }), (0, od.jsxs)(sw.Suspense, {
        fallback: (0, od.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, od.jsx)(dd.b, {})
        }),
        children: [dw && (0, od.jsx)(mC, {
          leaderboard: (0, od.jsx)(bC, {})
        }), !dw && (0, od.jsxs)(Xw.c, {
          bleed: !0,
          children: [(0, od.jsx)(HC.d, {
            tabs: vw,
            value: Kw,
            ariaLabel: ww("general:lobby"),
            onChange: ow
          }), (0, od.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, od.jsx)(CC.e, {}), (0, od.jsx)(bC, {
              fillsPage: !0,
              teamColumns: "teams" === Kw ? xw : null
            })]
          })]
        })]
      })
    }
    var tC = xw(5192);
    const cC = (0, tC.d)() ? {
      Count: (0, sw.lazy)((() => Promise.all([xw.e(319), xw.e(314), xw.e(317), xw.e(321), xw.e(352), xw.e(353)]).then((() => xw(45090))).then((ww => ({
        default: ww.AchievementsTabCount
      }))))),
      Shown: (0, sw.lazy)((() => Promise.all([xw.e(319), xw.e(314), xw.e(317), xw.e(321), xw.e(352), xw.e(353)]).then((() => xw(45090))).then((ww => ({
        default: ww.AchievementsTabShown
      })))))
    } : null;
    const MC = cC && {
      Label: function(ww) {
        let {
          nameClassName: dw,
          short: xw = !1
        } = ww;
        const {
          t: Kw
        } = (0, Sw.I)(), {
          Count: ow
        } = cC;
        return (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)("span", {
            className: dw,
            children: (0, od.jsx)("span", {
              children: Kw(xw ? "achievementsTab:short" : "achievementsTab:name")
            })
          }), (0, od.jsx)(sw.Suspense, {
            fallback: null,
            children: (0, od.jsx)(ow, {})
          })]
        })
      },
      Shown: function(ww) {
        let {
          children: dw
        } = ww;
        const {
          Shown: xw
        } = cC;
        return (0, od.jsx)(sw.Suspense, {
          fallback: dw,
          children: (0, od.jsx)(xw, {
            children: dw
          })
        })
      }
    };
    var nC = xw(6659),
      VC = xw(39698),
      IC = xw(448),
      NC = xw(3808),
      PC = xw(3793),
      yC = xw(3765),
      EC = xw(7812),
      fC = xw(1201),
      JC = xw(39951);
    const pC = {
      radius: 50,
      min: 36,
      max: 70
    };

    function TC() {
      const {
        userContext: ww
      } = (0, ow.b)(), dw = (0, sw.useRef)(null), xw = (0, fC.d)("(max-aspect-ratio: 2/3)"), [Kw, vw] = (0, sw.useState)(!1), Ow = (0, EC.b)(), Ww = (0, sw.useMemo)((() => {
        var dw;
        return {
          name: ww === Sd.NULL_USER_CONTEXT ? "" : ww.getPlayerName(),
          ranks: ww.getPlayerRanks(),
          nameColour: null !== (dw = ww.getPlayerCosmetics().nameColour) && void 0 !== dw ? dw : IC.b
        }
      }), [ww]), Sw = ww.getPlayerCosmetics(), Cw = JSON.stringify(Sw);
      (0, sw.useEffect)((() => {
        var ww;
        null !== (ww = dw.current) && void 0 !== ww && ww.isReady() && dw.current.setAllCosmetics(Sw)
      }), [Cw]);
      const Hw = (0, od.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, od.jsx)(yC.e, {
          cosmetics: Sw
        })
      });
      if (Kw) return (0, od.jsx)("div", {
        className: "PauseMenuCharacter",
        children: Hw
      });
      const bw = xw ? void 0 : pC;
      return Ow ? (0, od.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, od.jsx)(PC.e, {
          ref: dw,
          owner: "pauseMenu",
          nametag: Ww,
          zoom: bw,
          loadingOutfit: Sw,
          still: !(0, JC.z)(Sw),
          onReady: () => {
            dw.current.setAllCosmetics(Sw)
          },
          onSetupFailed: () => {
            vw(!0)
          }
        })
      }) : (0, od.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, od.jsx)(zv.e, {
          zoom: bw,
          outfit: (0, NC.v)(Sw, void 0)
        })
      })
    }
    var UC = xw(1439),
      iC = xw(3450),
      aC = xw(1461),
      AC = xw(8215);

    function jC(ww, dw, xw) {
      var Kw, ow;
      let vw = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const Ow = (0, sw.useRef)(null);
      return Ow.current = null !== (Kw = null !== (ow = null !== dw && void 0 !== dw ? dw : Ow.current) && void 0 !== ow ? ow : hC(ww)) && void 0 !== Kw ? Kw : xw, (0, sw.useEffect)((() => {
        null === dw || vw || hC(ww) === dw || Ew.k.setItem(ww, dw)
      }), [ww, dw, vw]), Ow.current
    }

    function hC(ww) {
      const dw = Ew.k.getItem(ww);
      return "boolean" === typeof dw ? dw : null
    }

    function qC(ww, dw) {
      const xw = (0, sw.useRef)(dw);
      return ww || (xw.current = dw), xw.current
    }

    function uC() {
      const {
        t: ww
      } = (0, Sw.I)();
      return (0, Vw.isDiscordClient)() ? (0, od.jsx)(Bw.P, {
        onClick: () => {
          (0, ex.u)()
        },
        children: (0, od.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, od.jsx)(Lw.b, {
            name: "right-from-bracket"
          }), ww("settingsMenu:exitGame")]
        })
      }) : null
    }

    function rC(ww) {
      let {
        shown: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), sw = function() {
        const {
          userContext: ww
        } = (0, ow.b)(), dw = ww !== Sd.NULL_USER_CONTEXT, xw = dw && !ww.isLoggedIn(), sw = (0, Vd.k)({
          enabled: xw
        });
        return !(dw && !xw) && sw && sw.length > 0
      }();
      return qC(dw, jC("hubOffersLogin", sw, (0, Vd.e)())) ? (0, od.jsx)(Bw.f, {
        disabled: !1 === sw,
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          Dw.f.openAccountSettings()
        },
        children: (0, od.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, od.jsx)(Lw.b, {
            name: "triangle-exclamation"
          }), xw("auth:login")]
        })
      }) : null
    }

    function lC(ww) {
      var dw;
      let {
        onPressEarly: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)(), {
        userContext: Kw,
        isUserContextUpdating: vw
      } = (0, ow.b)();
      (0, Md.m)();
      const Ow = vw ? null : (0, Md.g)(Kw, {
        holdsPress: !1
      });
      return (0, od.jsx)(Bw.f, {
        padKey: "pauseMenu-profile",
        onPointerDown: null === Ow || void 0 === Ow ? void 0 : Ow.onPointerDownCapture,
        touchPressOn: "pointerup",
        onClick: null !== (dw = null === Ow || void 0 === Ow ? void 0 : Ow.onClick) && void 0 !== dw ? dw : xw,
        children: (0, od.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, od.jsx)(Lw.b, {
            name: "user"
          }), (0, od.jsx)("span", {
            className: "PauseMenuIconName",
            children: sw("general:profile")
          })]
        })
      })
    }

    function kC(ww) {
      let {
        onBack: dw
      } = ww;
      const {
        userContext: xw,
        isUserContextUpdating: Kw
      } = (0, ow.b)();
      return (0, sw.useEffect)((() => {
        Kw || (0, Md.d)(xw)
      }), [xw, Kw]), (0, od.jsx)("div", {
        className: "PauseMenuHubProfileOpening",
        children: (0, od.jsx)(AC.d, {
          onBack: dw
        })
      })
    }

    function QC() {
      const {
        userContext: ww
      } = (0, ow.b)(), dw = ww.getPlayerCosmetics().profileEffect, xw = dw ? iC.e[dw] : void 0;
      return (0, od.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [xw && (0, od.jsx)(xw, {
          simple: !0
        }), (0, aC.e)().motion && (0, od.jsx)(UC.b, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var RC = xw(5041),
      zC = xw(39956);

    function eC(ww) {
      let {
        canInvite: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), {
        shownLobbyName: sw
      } = (0, bs.k)("connectedGame"), Kw = (0, zC.d)();
      return (0, od.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, od.jsx)(GC, {
          gameTitle: Kw,
          lobbyName: sw
        }), dw && (0, od.jsxs)(Bw.Y, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: RC.f,
          children: [(0, od.jsx)(Lw.b, {
            name: "user-plus"
          }), xw("general:invite")]
        })]
      })
    }

    function GC(ww) {
      let {
        gameTitle: dw,
        lobbyName: xw
      } = ww;
      const Kw = (0, sw.useRef)(null),
        [ow, vw] = (0, sw.useState)("closed"),
        [Ow, Ww] = (0, sw.useState)(!1);
      (0, sw.useLayoutEffect)((() => {
        const ww = Kw.current,
          dw = new ResizeObserver((() => {
            const dw = Array.from(ww.children).some((ww => ww.scrollWidth > ww.clientWidth));
            Ww(dw), dw || vw("closed")
          }));
        return dw.observe(ww), () => {
          dw.disconnect()
        }
      }), [dw, xw]);
      const Sw = "closed" !== ow && Ow;
      return (0, od.jsxs)("div", {
        className: Yx()("PauseMenuGameNames", {
          Expandable: Ow
        }),
        ...Ow ? (0, Bw.hb)() : {},
        "aria-expanded": Ow ? "open" === ow : void 0,
        onClick: Ow ? () => {
          vw("open" === ow ? "closing" : "open")
        } : void 0,
        children: [(0, od.jsxs)("div", {
          ref: Kw,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === ow || void 0,
          children: [(0, od.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === dw && (0, od.jsx)(dd.b, {}), dw]
          }), xw && (0, od.jsxs)(od.Fragment, {
            children: [(0, od.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, od.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: xw
            })]
          })]
        }), Sw && (0, od.jsxs)("div", {
          className: Yx()("PauseMenuGameNamesFull", {
            Closing: "closing" === ow
          }),
          onAnimationEnd: () => {
            "closing" === ow && vw("closed")
          },
          children: [(0, od.jsxs)("div", {
            children: [null === dw && (0, od.jsx)(dd.b, {}), dw]
          }), xw && (0, od.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: xw
          })]
        })]
      })
    }

    function FC(ww) {
      const dw = (0, Kx.usePurchasesAnswer)(),
        {
          userContext: xw
        } = (0, ow.b)(),
        {
          storeAnswerOverdue: Kw
        } = (0, mw.o)(["storeAnswerOverdue"]),
        vw = !0 === dw || null !== ww,
        Ow = !vw && !Kw && (null === dw || xw === Sd.NULL_USER_CONTEXT);
      return (0, sw.useEffect)((() => {
        if (!Ow) return;
        const ww = setTimeout((() => {
          mw.c.set({
            storeAnswerOverdue: !0
          })
        }), 1e4);
        return () => {
          clearTimeout(ww)
        }
      }), [Ow]), Ow ? null : vw
    }

    function ZC() {
      return (0, od.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function XC() {
      const ww = (0, xx.J)(),
        {
          view: dw
        } = (0, Ts.A)(),
        {
          storeAnswerOverdue: xw
        } = (0, mw.o)(["storeAnswerOverdue"]),
        sw = FC(dw);
      return {
        shown: jC("menuStoreShown", sw, !(0, Kx.isBillingStoreKnown)() || null !== (0, Kx.getBillingStore)(), xw && !1 === sw),
        badge: null !== ww && void 0 !== ww ? ww : "ready" === (null === dw || void 0 === dw ? void 0 : dw.kind) ? "dot" : null
      }
    }

    function BC(ww) {
      let {
        badge: dw
      } = ww;
      return (0, od.jsxs)(od.Fragment, {
        children: ["new" === dw && (0, od.jsx)(ZC, {}), "dot" === dw && (0, od.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var LC = xw(4978),
      gC = xw(5054),
      wH = xw(3823),
      dH = xw(8284);

    function xH(ww) {
      let {
        icon: dw,
        name: xw,
        shortName: sw = xw,
        padKey: Kw,
        className: ow,
        analyticsClick: vw,
        onClick: Ow,
        badges: Ww,
        children: Sw
      } = ww;
      return (0, od.jsx)(Bw.Y, {
        className: Yx()("PauseMenuIconButton", ow),
        title: xw,
        analyticsClick: vw,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: Kw,
        onClick: Ow,
        children: (0, od.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, od.jsx)(Lw.b, {
            name: dw
          }), sw && (0, od.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, od.jsx)("span", {
              children: sw
            })
          }), Sw, Ww && (0, od.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: Ww
          })]
        })
      })
    }

    function sH(ww) {
      let {
        labelled: dw,
        open: xw,
        children: Kw
      } = ww;
      const ow = (0, sw.useRef)(null);
      return (0, sw.useLayoutEffect)((() => {
        if (dw || !xw) return;
        const ww = ow.current;
        let sw = 1;
        const Kw = new ResizeObserver((() => {
            const dw = ww.querySelectorAll(".PauseMenuIconButton");
            if (0 === dw.length || 0 === ww.clientWidth) return;
            const xw = getComputedStyle(dw[0]),
              Kw = parseFloat(xw.fontSize),
              ow = parseFloat(xw.paddingLeft) + parseFloat(xw.paddingRight),
              vw = parseFloat(getComputedStyle(dw[0].querySelector(".PauseMenuIconFace")).columnGap),
              Ow = [];
            for (const ww of dw) {
              const dw = ww.querySelector(".PauseMenuIconName"),
                xw = ww.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              Ow.push({
                box: dw,
                width: dw.firstElementChild.getBoundingClientRect().width / sw,
                room: ww.clientWidth - ow - xw - vw - 1
              })
            }
            let Ww = Math.max(Math.min(1, dH.c.minText / Kw), Math.min(1, ...Ow.map((ww => ww.room / ww.width))));
            const Sw = (0, wH.b)() ? 1 : 4 / 3,
              Cw = Ow.every((ww => ww.room / ww.width * Sw >= Ww));
            ww.dataset.iconWords = Cw ? "shown" : "none", Cw || (Ww = 1), Math.abs(Ww - sw) > .001 && (sw = Ww, ww.style.setProperty("--pauseMenuIconWordScale", String(sw)));
            for (const ww of Ow) {
              const dw = ww.width * sw - ww.room,
                xw = Cw && dw > .5;
              ww.box.toggleAttribute("data-scrolls", xw), xw && ww.box.style.setProperty("--pauseMenuIconWordShift", `${dw}px`)
            }
          })),
          vw = () => {
            Kw.disconnect(), Kw.observe(ww);
            for (const dw of ww.querySelectorAll(".PauseMenuIconFace > :first-child")) Kw.observe(dw)
          };
        vw();
        const Ow = new MutationObserver(vw);
        return Ow.observe(ww, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", vw), () => {
          Kw.disconnect(), Ow.disconnect(), document.fonts.removeEventListener("loadingdone", vw), delete ww.dataset.iconWords, ww.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [dw, xw]), (0, od.jsx)("div", {
        ref: ow,
        className: Yx()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: dw
        }),
        children: Kw
      })
    }

    function KH(ww) {
      let {
        action: dw
      } = ww;
      const {
        isTouchScreen: xw
      } = (0, mw.o)(["isTouchScreen"]), sw = (0, yw.w)();
      return xw && !sw ? null : (0, od.jsx)(wo.e, {
        className: "PauseMenuKey",
        noaAction: dw,
        padHidesKey: !0
      })
    }

    function oH(ww) {
      let {
        page: dw,
        icon: xw,
        Button: sw = Bw.f,
        className: Kw,
        title: ow,
        analyticsClick: vw,
        padDefaultFocus: Ow,
        disabled: Ww,
        children: Sw
      } = ww;
      return (0, od.jsx)(sw, {
        className: Kw,
        title: ow,
        analyticsClick: vw,
        padDefaultFocus: Ow,
        disabled: Ww,
        padKey: `pauseMenu-${dw}`,
        touchPressOn: "pointerup",
        onClick: () => {
          Dw.f.openPage(dw)
        },
        children: (0, od.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, od.jsx)(Lw.b, {
            name: xw
          }), Sw]
        })
      })
    }

    function vH(ww) {
      let {
        page: dw,
        labelled: xw = !1,
        ...sw
      } = ww;
      return xw ? (0, od.jsxs)(oH, {
        page: dw,
        icon: sw.icon,
        className: sw.className,
        title: sw.name,
        analyticsClick: sw.analyticsClick,
        children: [sw.name && (0, od.jsx)("span", {
          className: "PauseMenuIconName",
          children: sw.name
        }), sw.children, sw.badges]
      }) : (0, od.jsx)(xH, {
        ...sw,
        padKey: `pauseMenu-${dw}`,
        onClick: () => {
          Dw.f.openPage(dw)
        }
      })
    }

    function OH(ww) {
      let {
        shown: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), sw = XC();
      return qC(dw, sw.shown) ? (0, od.jsxs)(oH, {
        page: Mw.r.COSMETIC_SHOP,
        icon: "store",
        className: "PauseMenuBadgedButton",
        Button: Bw.G,
        disabled: !sw.shown,
        children: [xw("store:title"), (0, od.jsx)(BC, {
          badge: sw.badge
        })]
      }) : null
    }

    function WH(ww) {
      let {
        inGame: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)();
      return (0, Xv.n)() ? (0, od.jsx)(vH, {
        page: Mw.r.SEASON_PASS,
        icon: "ticket-perforated",
        name: xw("seasonPass:title"),
        shortName: xw("seasonPass:titleShort"),
        className: Yx()({
          PauseMenuChristmasButton: !dw && (0, aC.e)().theme
        }),
        labelled: !dw
      }) : null
    }

    function SH() {
      const ww = (0, LC.p)().length > 0;
      return (0, od.jsx)(eC, {
        canInvite: ww
      })
    }

    function CH(ww) {
      let {
        inGame: dw,
        keyBadge: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)(), Kw = !!(0, Ow.l)("canCustomiseChar");
      return dw && !Kw ? null : (0, od.jsxs)(oH, {
        page: Mw.r.CUSTOMISATION,
        icon: "shirt",
        children: [sw("general:customize"), xw && (0, od.jsx)(KH, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function HH() {
      const {
        t: ww
      } = (0, Sw.I)();
      return (0, gC.c)() ? (0, od.jsx)(xH, {
        icon: LC.h.icon,
        name: ww("general:lobby"),
        padKey: `pauseMenu-${Mw.r.LOBBY_LEADERBOARD}`,
        onClick: LC.h.open
      }) : null
    }

    function bH() {
      const {
        t: ww
      } = (0, Sw.I)(), dw = (0, LC.r)();
      return null === dw ? null : (0, od.jsx)(xH, {
        icon: LC.k.icon,
        name: ww("general:tasksAndLeaderboards"),
        shortName: ww("tasks" === dw ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: LC.k.open
      })
    }

    function mH() {
      const {
        t: ww
      } = (0, Sw.I)(), dw = (0, LC.l)();
      return dw ? (0, od.jsx)(xH, {
        icon: dw.icon,
        name: ww("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: dw.open
      }) : null
    }
    var DH = xw(5243),
      YH = xw(39958);

    function tH(ww) {
      let {
        show: dw,
        open: xw
      } = ww;
      const {
        t: Kw
      } = (0, Sw.I)(), {
        gameState: ow
      } = (0, mw.o)(["gameState"]), vw = "inGame" === ow, [Ow, Cw] = (0, sw.useState)(!1);
      (0, sw.useEffect)((() => {
        dw || Cw(!1)
      }), [dw]);
      const Hw = dw && !vw && Ow,
        bw = dw && !Hw,
        Yw = MC && (0, od.jsx)(vH, {
          page: Mw.J,
          icon: "trophy",
          className: Yx()({
            PauseMenuBadgedButton: !vw
          }),
          labelled: !vw,
          children: (0, od.jsx)(MC.Label, {
            nameClassName: "PauseMenuIconName",
            short: vw
          })
        }),
        tw = xw && Yw && MC && (0, od.jsx)(MC.Shown, {
          children: Yw
        }),
        nw = (0, od.jsxs)("div", {
          className: Yx()("PauseMenuScroll", {
            PauseMenuHub: !vw
          }),
          style: bw ? void 0 : {
            display: "none"
          },
          children: [!vw && (0, od.jsx)(QC, {}), (0, od.jsxs)("div", {
            className: "PauseMenu",
            children: [(0, od.jsxs)("div", {
              className: "PauseMenuMain",
              children: [(0, od.jsxs)("div", {
                className: "PauseMenuHeader",
                children: [(0, od.jsxs)("div", {
                  className: "PauseMenuHeaderLogo",
                  children: [(0, od.jsx)(dd.b, {
                    showFace: !0,
                    loading: !1
                  }), "bloxd.io"]
                }), vw && xw && (0, od.jsx)(SH, {})]
              }), vw && (0, od.jsx)(Bw.m, {
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Dw.f.close(), (0, uo.z)(uo.e), Zs.m.Mb(nC.f)
                },
                children: (0, od.jsxs)("span", {
                  className: "PauseMenuButtonLabel",
                  children: [(0, od.jsx)(Lw.b, {
                    name: "play"
                  }), Kw("general:resume")]
                })
              }), xw && (0, od.jsx)(OH, {
                shown: dw
              }), (0, od.jsxs)(oH, {
                page: Mw.r.SETTINGS,
                icon: "gear",
                className: "PauseMenuSettings",
                padDefaultFocus: !vw,
                children: [Kw("general:settings"), xw && (0, od.jsx)(KH, {
                  action: "OpenSettingsPage"
                })]
              }), vw && (0, od.jsx)(VC.c, {
                className: "PauseMenuLeave",
                labelClassName: "PauseMenuButtonLabel"
              }), !vw && (0, od.jsx)(rC, {
                shown: dw
              }), !vw && (0, od.jsx)(uC, {}), (0, od.jsxs)(sH, {
                labelled: !vw,
                open: xw,
                children: [!vw && tw, vw && Ww.featureFlags.useSocialFeatures && (0, od.jsx)(vH, {
                  page: Mw.r.SOCIAL,
                  icon: "user-group",
                  name: Kw("socialBar:social"),
                  analyticsClick: {
                    id: "social.open_menu",
                    value: "menu_tab"
                  },
                  badges: xw && (0, od.jsx)(DH.c, {})
                }), xw && (0, od.jsx)(WH, {
                  inGame: vw
                }), vw && tw, !vw && (0, od.jsx)(lC, {
                  onPressEarly: () => {
                    Cw(!0)
                  }
                }), (0, od.jsx)(HH, {}), vw && (0, od.jsx)(bH, {}), vw && (0, od.jsx)(mH, {})]
              })]
            }), (0, od.jsxs)("div", {
              className: "PauseMenuPlayer",
              children: [bw && (0, od.jsx)(TC, {}), (0, od.jsx)(CH, {
                inGame: vw,
                keyBadge: xw
              })]
            })]
          })]
        });
      return (0, od.jsxs)(od.Fragment, {
        children: [nw, Hw && (0, od.jsx)(kC, {
          onBack: () => {
            Cw(!1)
          }
        })]
      })
    }
    const cH = (0, sw.memo)((function(ww) {
      let {
        open: dw,
        show: xw
      } = ww;
      return (0, YH.c)(dw, {
        idleOnly: !0
      }) ? (0, od.jsx)(tH, {
        show: xw,
        open: dw
      }) : null
    }));
    xw(5436);
    var MH = xw(5716),
      nH = xw(2179),
      VH = xw(4898),
      IH = xw(5461),
      NH = xw(5449),
      PH = xw(2055),
      yH = xw(5631),
      EH = xw(5468),
      fH = xw(5765),
      JH = xw(4129),
      pH = xw(6009),
      TH = xw(4126),
      UH = xw(3322),
      iH = xw(7858),
      aH = xw(5499);
    const AH = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function jH(ww, dw) {
      const [Kw] = (0, sw.useState)(UH.j), [ow, vw] = (0, sw.useState)(!1);
      Kw && dw && !ow && vw(!0),
        function(ww) {
          const dw = (0, yw.w)(),
            Kw = ww && !dw;
          (0, sw.useEffect)((() => {
            if (!Kw) return;
            let ww = null,
              dw = null,
              sw = null;
            const ow = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, aH.getBillingClient)().purchaseUnderWay,
              vw = () => {
                var xw;
                null === (xw = sw) || void 0 === xw || xw(), sw = null, null !== ww && (clearTimeout(ww), ww = null), null !== dw && (clearTimeout(dw), dw = null)
              },
              Ow = () => {
                (0, iH.n)(!1), (0, iH.m)(!1), vw(), ww = setTimeout((() => {
                  ww = null, sw = (0, sC.e)((() => {
                    sw = null, ow() ? Ow() : ((0, iH.n)(!0), dw = setTimeout((() => {
                      dw = null, sw = (0, sC.e)((() => {
                        sw = null, ow() ? Ow() : (0, iH.m)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => xw(7850))).then((ww => {
                      ww.startBackgroundGameSetup()
                    }), (ww => {
                      console.warn("Background game setup: its chunk failed to load", ww)
                    })))
                  }))
                }), 2e3)
              };
            for (const xw of AH) window.addEventListener(xw, Ow, {
              capture: !0,
              passive: !0
            });
            return Ow(), () => {
              for (const ww of AH) window.removeEventListener(ww, Ow, {
                capture: !0
              });
              vw(), (0, iH.n)(!1), (0, iH.m)(!1)
            }
          }), [Kw])
        }(Kw && ow && ww)
    }
    var hH = xw(4069),
      qH = xw(5948),
      uH = xw(5972),
      rH = xw(5997),
      lH = xw(6e3);

    function kH(ww) {
      let {
        giftRecipient: dw,
        selfName: xw,
        inputRef: sw,
        pickerRef: Kw
      } = ww;
      const {
        t: ow
      } = (0, Sw.I)(), vw = (0, lH.g)(), {
        suggestions: Ow,
        loaded: Ww
      } = (0, lH.i)({
        selfName: xw,
        max: vw ? void 0 : 0
      }), {
        query: Cw,
        via: Hw,
        recipient: bw,
        recipientCosmetics: mw
      } = dw, Dw = Cw.trim().toLowerCase(), Yw = "search" !== Hw && Dw ? Ow.find((ww => ww.name.toLowerCase() === Dw)) : void 0, tw = "" !== Dw && !Yw, {
        showPicker: Mw,
        showChooseFriendLink: nw,
        typeNameInstead: Vw,
        chooseFriendInstead: Iw
      } = (0, lH.d)({
        pickerOn: vw,
        suggestions: Ow,
        loaded: Ww,
        typedName: tw,
        friendChosen: void 0 !== Yw,
        inputRef: sw
      }), Nw = (0, od.jsx)(uH.b, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: ow("socialBar:enterPlayerName"),
        giftRecipient: dw,
        inputRef: sw,
        text: Cw
      });
      return vw ? Mw ? (0, od.jsx)(rH.e, {
        className: "CosmeticShopGiftPicker",
        handleRef: Kw,
        suggestions: Ow,
        loaded: Ww,
        chosenName: null !== (Pw = null === Yw || void 0 === Yw ? void 0 : Yw.name) && void 0 !== Pw ? Pw : null,
        chosenCosmetics: Yw ? mw : null,
        pending: void 0 !== Yw && "pending" === bw.status,
        onChoose: ww => {
          "gift" !== (0, JH.n)(Cw) && (0, hw.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), dw.choose(ww.name, ww.kind)
        },
        onTypeNameInstead: Vw
      }) : (0, od.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [Nw, nw && (0, od.jsx)(rH.d, {
          onClick: () => {
            Iw(), tw && dw.clear()
          }
        })]
      }) : Nw;
      var Pw
    }
    var QH = xw(5914),
      RH = xw(5718),
      zH = xw(2194),
      eH = xw(7170),
      GH = xw(6605),
      FH = xw(6252);

    function ZH(ww) {
      let {
        wearer: dw
      } = ww;
      return (0, od.jsx)(FH.c, {
        className: "HyperRankShowcase",
        wearer: dw,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var XH = xw(5888),
      BH = xw(3735);
    const LH = xw.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function gH() {
      (0, BH.h)(LH, {
        lowPriority: !1
      })
    }

    function wb() {
      const {
        t: ww
      } = (0, Sw.I)(), [dw, xw] = (0, sw.useState)("starting"), Kw = (0, sw.useRef)(null), ow = (0, Gx.e)(), vw = (0, sw.useRef)(null), Ow = (0, sw.useCallback)((() => {
        const ww = Kw.current;
        null !== ww.error && ww.load();
        const dw = ww.play();
        vw.current = dw, dw.catch((ww => {
          (0, eH.e)("Failed to play Super Rank video", ww), ow.current && vw.current === dw && xw("failed")
        }))
      }), [ow]);
      return (0, sw.useEffect)((() => {
        const ww = Kw.current;
        let dw;

        function xw() {
          clearTimeout(dw), dw = setTimeout(Ow, 3e3)
        }
        return Ow(), ww.addEventListener("ended", xw), () => {
          clearTimeout(dw), ww.removeEventListener("ended", xw)
        }
      }), [Ow]), (0, od.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, od.jsx)("video", {
          ref: Kw,
          src: `${zx.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: LH,
          muted: !0,
          playsInline: !0,
          controls: "playing" === dw,
          onPlaying: () => {
            xw("playing")
          },
          onError: () => {
            xw("failed")
          }
        }), ("failed" === dw || "loading" === dw) && (0, od.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, od.jsx)(Bw.f, {
            ariaLabel: ww("general:play"),
            loading: "loading" === dw,
            onClick: () => {
              xw("loading"), Ow()
            },
            touchPressOn: "pointerup",
            children: (0, od.jsx)(Lw.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function db(ww) {
      let {
        tierId: dw,
        wearer: xw,
        onBack: sw,
        cta: Kw,
        recipient: ow,
        afterCta: vw
      } = ww;
      const {
        t: Ow
      } = (0, Sw.I)(), Ww = "hyper" === (0, Jd.l)(dw).look;
      return (0, od.jsxs)("div", {
        className: Yx()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Ww
        }),
        children: [(0, od.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, od.jsx)(Bw.c, {
            className: "StoreDetailBackButton",
            onClick: sw,
            padBack: !0,
            showPress: !0,
            children: Ow("general:back")
          }), (0, od.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, od.jsx)(Jd.f, {
              tierId: dw
            })
          }), ow]
        }), (0, od.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Ww && (0, od.jsx)(ZH, {
            wearer: xw
          }), !Ww && (0, od.jsx)(wb, {}), (0, od.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Ww && (0, od.jsx)(XH.d, {}), !Ww && (0, od.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, od.jsx)(GH.c, {
                tierId: dw
              })
            }), (0, od.jsxs)("div", {
              className: "StoreTileActions",
              children: [Kw, vw]
            })]
          })]
        })]
      })
    }
    var xb = xw(6045),
      sb = xw(5729);

    function Kb() {
      const {
        t: ww
      } = (0, Sw.I)();
      return (0, od.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, od.jsxs)("li", {
          children: [(0, od.jsx)(Lw.b, {
            name: "check"
          }), (0, od.jsx)(QH.g, {
            text: ww("store:colourfulNames")
          })]
        }), (0, od.jsxs)("li", {
          children: [(0, od.jsx)(Lw.b, {
            name: "check"
          }), ww("store:perkCapes")]
        }), (0, od.jsxs)("li", {
          children: [(0, od.jsx)(Lw.b, {
            name: "check"
          }), ww((0, qd.b)().key)]
        }), (0, od.jsxs)("li", {
          children: [(0, od.jsx)(Lw.b, {
            name: "check"
          }), ww("store:perkFriends", {
            count: (0, Ud.b)(["super"])
          })]
        })]
      })
    }

    function ob(ww, dw) {
      return 1 === dw ? ww("store:oneDayLeft") : ww("store:daysLeft", {
        days: dw
      })
    }

    function vb(ww) {
      let {
        daysLeft: dw,
        totalDays: xw,
        urgent: sw
      } = ww;
      const {
        t: Kw
      } = (0, Sw.I)(), ow = xw > 0 ? Math.min(1, Math.max(.03, dw / xw)) : 1;
      return (0, od.jsxs)("div", {
        className: Yx()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: sw
        }),
        children: [(0, od.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: ob(Kw, dw)
        }), (0, od.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, od.jsx)("i", {
            style: {
              width: 100 * ow + "%"
            }
          })
        })]
      })
    }

    function Ob(ww) {
      var dw;
      let {
        state: xw,
        urgent: Kw,
        daysLeft: ow,
        totalDays: vw,
        recipientHasSuperRank: Ow,
        busy: Ww,
        highlight: Cw,
        onOpen: Hw,
        onAct: bw,
        onNeedRecipient: mw,
        wearer: Dw,
        live: Yw,
        portrait: tw,
        half: Mw = !1
      } = ww;
      const {
        t: nw
      } = (0, Sw.I)(), Vw = Date.now(), Iw = (0, Jd.p)(Vw), Nw = "hyper" === Iw.look, Pw = (0, Xv.f)(), yw = Nw ? void 0 : gH, Ew = (0, QH.o)(xw), fw = (0, Jd.t)(Vw), {
        days: Jw
      } = fw.product, pw = nw("store:recipientHasSuperRank", {
        giftDays: Jw
      }), Tw = null === (dw = Hx("subscribed" === xw)) || void 0 === dw ? void 0 : dw.text, Uw = Nw && !Ew && "subscribed" !== xw && "pending" !== xw && (0, Kx.subscriptionsSold)(), [iw, aw] = (0, sw.useState)(!0), [Aw, jw] = (0, sw.useState)(!1), hw = (0, sw.useContext)(xb.c), qw = (0, sw.useRef)(null);
      return (0, sb.d)(qw), (0, od.jsx)(cx.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: Yx()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Ew,
          BoxLiftByOffset: Ew,
          StoreSuperRankTileUrgent: Kw,
          StoreSuperRankTileWithChip: Ow,
          StoreSuperRankTileGiftReady: "gift" === xw,
          StoreHyperRankTile: Nw,
          StoreHyperRankTileHalf: Mw,
          StoreHyperRankTileButtonsAside: Mw || null === Pw,
          StoreHyperRankTileInGameAds: Mw && (0, qd.f)(),
          StoreHyperRankTileWeekly: Uw && Aw
        }),
        ...(0, QH.m)(nw(Iw.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: yw,
        onFocus: yw,
        onClick: Hw,
        children: (0, od.jsxs)("div", {
          className: "StoreTileClip",
          children: [Nw && (0, od.jsx)(FH.c, {
            className: "StoreHyperRankTileStage",
            wearer: Dw,
            active: Yw && !hw,
            turnable: !0
          }), !Nw && (0, od.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${Iw.artUrl})`
            }
          }), Ew && (0, od.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, od.jsxs)("div", {
            className: "StoreTileContent",
            children: [Ow && (0, od.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: pw,
              children: pw
            }), (0, od.jsx)("div", {
              ref: qw,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, od.jsx)(Jd.f, {
                tierId: (0, pd.j)(Vw).id
              })
            }), Ew && (0, od.jsx)("div", {
              className: "StoreTilePitch",
              children: nw("store:giftPitch", {
                days: Jw
              })
            }), "recharge" === xw && (0, od.jsx)(vb, {
              daysLeft: ow,
              totalDays: vw,
              urgent: Kw
            }), Tw && (0, od.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, od.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: Tw
              })
            }), Nw && (0, od.jsx)(XH.g, {
              portrait: tw,
              summary: Mw
            }), !Nw && (0, od.jsx)(Kb, {}), (0, od.jsxs)("div", {
              className: "StoreTileActions",
              children: [Uw && (0, od.jsx)(mx.b, {
                onOfferedChange: aw,
                onWeeklyShownChange: jw,
                advertisesPass: !0
              }), (0, zH.g)(fw.product.tierId, Vw) && (0, od.jsx)(QH.j, {
                state: xw,
                item: "superRank",
                price: fw.price,
                busy: Ww,
                highlight: Cw,
                quiet: Uw && iw,
                onAct: bw,
                onNeedRecipient: mw
              }), "needsRecipient" === xw && (0, od.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: nw("store:pickRecipientFirst")
              }), Kw && (0, od.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === ow ? nw((0, qd.b)().endsInOneDayKey) : nw((0, qd.b)().endsInDaysKey, {
                  days: ow
                })
              })]
            })]
          })]
        })
      })
    }
    var Wb = xw(2174),
      Sb = xw(1425),
      Cb = xw(5863),
      Hb = xw(2063),
      bb = xw(2185),
      mb = xw(39971);

    function Db(ww) {
      let {
        character: dw,
        drawn: xw,
        onDrawn: Kw
      } = ww;
      const ow = (0, sw.useRef)(null);
      if ((0, sw.useContext)(xb.c)) return null;
      const vw = (0, mb.d)(dw);
      return (0, od.jsx)("div", {
        className: Yx()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: xw
        }),
        children: (0, od.jsx)(PC.e, {
          ref: ow,
          framing: "store",
          turntableFromYaw: xw ? vw.yaw : null,
          loadingCover: xw,
          onReady: () => {
            var ww, xw;
            null === (ww = ow.current) || void 0 === ww || ww.setOrbit(vw), null === (xw = ow.current) || void 0 === xw || xw.setAllCosmetics(bb.b[dw].cosmetics)
          },
          onDrawn: Kw
        })
      })
    }
    var Yb = xw(5681),
      tb = xw(5687);
    const cb = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      Mb = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function nb(ww) {
      var dw;
      let {
        tile: xw,
        seasonPass: Kw,
        canGoLive: ow,
        live: vw,
        busy: Ow,
        highlight: Ww,
        onLiveStart: Cw,
        onLiveEnd: Hw,
        onOpen: bw,
        onAct: mw,
        onNeedRecipient: Dw
      } = ww;
      const {
        t: Yw
      } = (0, Sw.I)(), {
        pack: tw,
        state: Mw
      } = xw, nw = nH.b[tw], Vw = (0, nH.e)(tw), Iw = (0, hH.k)(tw), Nw = yH.i[Iw], Pw = Mb.has(Iw), {
        tier: yw
      } = nw, Ew = (0, tb.g)(tw), fw = "legendary" === yw || "mythic" === yw || "ultra" === yw, Jw = (0, sw.useRef)(null);
      (0, Hb.e)(Jw, "epic" === yw || fw || Pw);
      const [pw, Tw] = (0, sw.useState)(!1);
      return !vw && pw && Tw(!1), (0, od.jsx)(cx.e, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: Jw,
        className: Yx()("StoreCharacterCard", cb[yw], {
          StoreCharacterCardOwned: "owned" === Mw || "recipientOwns" === Mw,
          StoreCharacterCardGift: (0, QH.o)(Mw),
          BoxLiftByOffset: (0, QH.o)(Mw),
          StoreCharacterCardItem: void 0 === Vw
        }),
        onPointerMove: ww => {
          "mouse" !== ww.pointerType || 0 === ww.movementX && 0 === ww.movementY || !ow || vw || void 0 === Vw || Cw()
        },
        onPointerLeave: Hw,
        children: (0, od.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, od.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: Nw && (0, od.jsx)(Nw, {
              simple: !0
            })
          }), fw && (0, od.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, od.jsxs)(Yd.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, Wb.h)({
              kind: "pack",
              pack: tw
            }, Date.now()),
            "data-store-item": tw,
            onClick: ww => {
              (0, Sb.d)(ww) && (ww.preventDefault(), bw())
            },
            children: [(0, od.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, od.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, od.jsx)("div", {
                className: Yx()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: pw
                }),
                style: {
                  backgroundImage: `url(${(0,hH.w)(tw)})`
                }
              }), vw && void 0 !== Vw && (0, od.jsx)(Db, {
                character: Vw,
                drawn: pw,
                onDrawn: () => {
                  Tw(!0)
                }
              })]
            }), (0, od.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (dw = nw.displayName) && void 0 !== dw ? dw : tw
            }), (0, od.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, od.jsx)(Yb.d, {
                tier: yw
              }), Ew.length > 0 && (0, od.jsx)("span", {
                className: Yx()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: Ew.length > 1
                }),
                children: Ew.map((ww => {
                  let {
                    icon: dw,
                    label: xw
                  } = ww;
                  return (0, od.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, od.jsx)(Lw.b, {
                      name: dw,
                      className: "StoreCharacterAnimatedIcon"
                    }), xw]
                  }, dw)
                }))
              }), null !== Kw && (0, Cb.K)(Kw, tw) && (0, od.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: Yw("store:inBlockPass", {
                  emoji: Kw.emoji
                })
              })]
            })]
          }), (0, od.jsx)("div", {
            className: "StoreCharacterScrim"
          }), Pw && (0, od.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, od.jsx)(ZC, {})
          }), (0, od.jsx)(tb.d, {
            labels: Ew,
            iconOnly: !0,
            className: Yx()({
              PackAnimationBadgesBelowOwned: "owned" === Mw
            })
          }), "owned" === Mw && (0, od.jsx)("span", {
            className: "StoreCharacterOwned",
            title: Yw("general:owned"),
            "aria-label": Yw("general:owned"),
            children: (0, od.jsx)(Lw.b, {
              name: "check"
            })
          }), (0, od.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, od.jsx)(QH.j, {
              state: Mw,
              item: tw,
              price: (0, VH.g)(tw),
              busy: Ow,
              highlight: Ww,
              onAct: mw,
              onNeedRecipient: Dw
            })
          })]
        })
      })
    }

    function Vb(ww) {
      let {
        tiles: dw,
        busy: xw,
        highlightItem: Kw,
        onOpen: ow,
        onAct: vw,
        onNeedRecipient: Ow,
        livePack: Ww,
        setLivePack: Sw
      } = ww;
      const [Cw] = (0, sw.useState)(UH.j), Hw = (0, Xv.f)();
      return (0, od.jsx)("div", {
        className: "StoreCharacterGrid",
        children: dw.map((ww => (0, od.jsx)(nb, {
          tile: ww,
          seasonPass: Hw,
          canGoLive: !Cw,
          live: Ww === ww.pack,
          busy: xw,
          highlight: Kw === ww.pack,
          onLiveStart: () => {
            Sw(ww.pack)
          },
          onLiveEnd: () => {
            Sw((dw => dw === ww.pack ? null : dw))
          },
          onOpen: () => {
            ow(ww.pack)
          },
          onAct: () => {
            vw(ww.pack)
          },
          onNeedRecipient: Ow
        }, ww.pack)))
      })
    }
    const Ib = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      Nb = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var Pb = xw(858);
    const yb = new URLSearchParams(window.location.search).has("storeFeatured"),
      Eb = yb || "featured" === Pb.c.store_featured_v1;
    var fb = xw(39986),
      Jb = xw(10701),
      pb = xw(10715),
      Tb = xw(10696),
      Ub = xw(4949);
    const ib = [
      [1],
      [2],
      [1, 2],
      [1, 2, 1],
      [2, 3],
      [1, 2, 3],
      [3, 4],
      [3, 2, 3],
      [2, 3, 4],
      [1, 2, 3, 4]
    ];

    function ab(ww) {
      let {
        count: dw,
        lit: xw = dw
      } = ww;
      const sw = ib[Math.min(dw, 10) - 1];
      let Kw = 0;
      return (0, od.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": sw.length,
          "--clusterWidest": Math.max(...sw)
        },
        "aria-hidden": !0,
        children: sw.map(((ww, dw) => (0, od.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: ww
          }, (() => {
            const ww = Kw++;
            return (0, od.jsx)("img", {
              className: Yx()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: ww >= xw
              }),
              style: {
                "--coreIndex": ww
              },
              src: Ub.b,
              alt: "",
              draggable: !1
            }, ww)
          }))
        }, dw)))
      })
    }

    function Ab() {
      return (0, od.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((ww, dw) => (0, od.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * dw + 22.5 + "deg"
          }
        }, dw)))
      })
    }
    var jb = xw(10675);

    function hb(ww) {
      let {
        cluster: dw,
        burstFrom: xw = null,
        children: sw
      } = ww;
      return (0, od.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, od.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, od.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== xw && performance.now() - xw < 1200 && (0, od.jsx)(Ab, {}, xw), (0, od.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((ww, dw) => (0, od.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, dw)))
          }), dw]
        }), (0, od.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: sw
        })]
      })
    }

    function qb(ww, dw) {
      return xw => {
        let {
          game: sw,
          fewestCores: Kw
        } = xw;
        return Kw <= ww && !dw.some((ww => {
          let {
            schematicId: dw
          } = ww;
          return dw === sw.schematicId
        }))
      }
    }

    function ub(ww) {
      let {
        games: dw,
        joinable: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return 0 === dw.length ? null : (0, od.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, od.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: sw("memberCores:storeGames")
        }), (0, od.jsx)(jb.b, {
          games: dw,
          layout: "card",
          joinable: xw,
          analyticsValue: "game",
          onClick: Dw.d
        })]
      })
    }

    function rb(ww) {
      var dw, xw;
      let {
        offer: {
          games: Kw,
          levels: ow
        },
        active: vw,
        waiting: Ow,
        onSubscribed: Ww,
        onNoneSold: Cw
      } = ww;
      const {
        t: Hw
      } = (0, Sw.I)(), {
        plans: bw,
        loadFailed: mw,
        retry: Dw,
        purchaseUnderWay: Yw,
        subscribeHeld: tw,
        notice: Mw,
        subscribePlan: nw
      } = (0, fx.e)(bd.b), [Vw, Iw] = (0, sw.useState)(null), Nw = 0 === (null === bw || void 0 === bw ? void 0 : bw.length) && null === Mw;
      (0, sw.useEffect)((() => {
        Nw && Cw()
      }), [Nw, Cw]);
      const Pw = null !== (dw = null === (xw = (0, Jb.g)(bw, Vw)) || void 0 === xw ? void 0 : xw.cores) && void 0 !== dw ? dw : ow[0];
      return (0, od.jsxs)(od.Fragment, {
        children: [(0, od.jsx)(hb, {
          cluster: (0, od.jsx)(ab, {
            count: Pw
          }, Pw),
          children: (0, Bd.E)(Pw)
        }), (0, od.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [mw && (0, od.jsx)(Jb.d, {
            retry: Dw
          }), !mw && (0, od.jsx)(Jb.c, {
            plans: Ow ? null : bw,
            loadingLevels: ow,
            QD: {
              cores: Vw,
              set: Iw
            },
            actionLabel: ww => Hw("payments:subscribe", {
              price: ww
            }),
            busy: Yw,
            paymentPending: tw,
            notice: Mw,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: ww => {
              nw(ww, "memberCores").then((ww => {
                "completed" === (null === ww || void 0 === ww ? void 0 : ww.kind) && Ww()
              }))
            }
          })]
        }), (0, od.jsx)(ub, {
          games: Kw,
          joinable: qb(Pw, vw)
        })]
      })
    }

    function lb(ww) {
      var dw, xw, Kw;
      let {
        games: ow,
        mine: vw,
        subscription: Ow,
        awaitingCores: Ww,
        arrivedAt: Cw,
        canJoin: Hw
      } = ww;
      const {
        t: bw
      } = (0, Sw.I)(), mw = (0, fx.l)(Ow), [Yw, tw] = (0, sw.useState)(null), Mw = null !== (dw = null === vw || void 0 === vw ? void 0 : vw.ownedCores) && void 0 !== dw ? dw : 0, nw = null !== (xw = null === vw || void 0 === vw ? void 0 : vw.freeCores) && void 0 !== xw ? xw : 0, Vw = Mw > 0 && null !== Yw && Yw > Mw && null !== mw && void 0 !== mw && mw.levels.includes(Yw) ? Yw : null, Iw = null === Vw ? 0 : Vw - Mw, Nw = null !== (Kw = null === vw || void 0 === vw ? void 0 : vw.active) && void 0 !== Kw ? Kw : [], Pw = (0, od.jsx)(ub, {
        games: ow,
        joinable: qb(nw + Iw, Nw)
      }, "games");
      return (0, od.jsxs)(od.Fragment, {
        children: [(0, od.jsxs)(hb, {
          burstFrom: Cw,
          cluster: (0, od.jsx)(ab, {
            count: null !== Vw && void 0 !== Vw ? Vw : Math.max(Mw, 1),
            lit: nw + Iw
          }, `${Mw}/${nw}/${Vw}`),
          children: [null !== Vw && (0, Bd.E)(Vw), null === Vw && null !== vw && Mw > 0 && (0, od.jsx)(Tb.b, {
            mine: vw,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === Mw && Ww && bw("creatorPurchase:awaitingCores")]
        }), Hw && Pw, (0, od.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== mw && (0, od.jsx)(pb.e, {
            upgrading: mw,
            quiet: Hw,
            QD: {
              cores: Yw,
              set: tw
            }
          }), (0, od.jsx)(Bw.h, {
            className: "StoreMemberCoresMine",
            to: px.g,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: Dw.d,
            children: bw("memberCores:title")
          })]
        }), !Hw && Pw]
      })
    }
    const kb = (0, sw.memo)((function(ww) {
      var dw, xw, Kw, vw;
      let {
        offer: Ow,
        onNoneSold: Ww
      } = ww;
      const {
        t: Cw
      } = (0, Sw.I)(), Hw = (0, sw.useRef)(null);
      (0, Hb.e)(Hw);
      const {
        data: bw,
        failed: mw
      } = (0, yx.h)(), Dw = function(ww) {
        const [dw, xw] = (0, sw.useState)(null), Kw = (0, sw.useRef)(null);
        return (0, sw.useEffect)((() => {
          null === ww ? xw(null) : null !== Kw.current && ww > Kw.current && xw(performance.now()), Kw.current = ww
        }), [ww]), dw
      }(null === bw ? null : bw.ownedCores), Yw = (0, Ld.i)(Ex.n, !0), {
        userContext: tw
      } = (0, ow.b)(), Mw = (0, sw.useRef)(tw.whamm);
      Mw.current = tw.whamm;
      const [nw, Vw] = (0, sw.useState)(void 0), Iw = nw === tw.whamm;
      (0, fb.e)({
        waiting: Iw,
        store: yx.d,
        data: bw,
        arrived: ww => {
          var dw;
          return (null !== (dw = null === ww || void 0 === ww ? void 0 : ww.ownedCores) && void 0 !== dw ? dw : 0) > 0
        },
        onArrived: () => {
          Vw(void 0)
        },
        onGaveUp: () => {
          Vw(void 0)
        }
      });
      const Nw = (null !== (dw = null === bw || void 0 === bw ? void 0 : bw.ownedCores) && void 0 !== dw ? dw : 0) > 0 || null !== Yw.subscription || Iw,
        Pw = Ow.games.some(qb(null !== (xw = null === bw || void 0 === bw ? void 0 : bw.freeCores) && void 0 !== xw ? xw : 0, null !== (Kw = null === bw || void 0 === bw ? void 0 : bw.active) && void 0 !== Kw ? Kw : []));
      return (0, od.jsxs)(cx.e, {
        ref: Hw,
        level: 3,
        size: "medium",
        surface: "content",
        className: Yx()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: Pw
        }),
        "data-store-item": "memberCores",
        children: [(0, od.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, od.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, od.jsx)(Lw.b, {
              name: "gamepad"
            }), Cw("memberCores:stepJoin")]
          }), (0, od.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, od.jsx)(Lw.b, {
              name: "star"
            }), Cw("memberCores:stepPerks")]
          })]
        }), !Nw && (0, od.jsx)(rb, {
          offer: Ow,
          active: null !== (vw = null === bw || void 0 === bw ? void 0 : bw.active) && void 0 !== vw ? vw : [],
          waiting: !Yw.loaded && !Yw.loadFailed || null === bw && !mw,
          onSubscribed: () => {
            Vw(Mw.current), Yw.reload()
          },
          onNoneSold: Ww
        }), Nw && (0, od.jsx)(lb, {
          games: Ow.games,
          mine: bw,
          subscription: Yw,
          awaitingCores: Iw,
          arrivedAt: Dw,
          canJoin: Pw
        })]
      })
    }));
    var Qb = xw(39995),
      Rb = xw(4923),
      zb = xw(39998),
      eb = xw(4913),
      Gb = xw(4918);

    function Fb() {
      (0, Gb.j)(), ux()
    }

    function Zb() {
      const {
        t: ww
      } = (0, Sw.I)();
      return (0, od.jsxs)(cx.e, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, od.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, od.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: zb.d,
            alt: "",
            draggable: !1
          }), (0, od.jsx)(Lw.b, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, od.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: ww("giftCard:subline")
        }), (0, od.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, od.jsxs)(Bw.m, {
            className: "GiftCardStoreTileBuy",
            onClick: eb.b,
            ariaLabel: ww("giftCard:storeTileBuyLabel"),
            children: [ww("general:buy"), " ", (0, od.jsx)(Lw.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, od.jsx)(Bw.Y, {
            className: "GiftCardStoreTileRedeem",
            onClick: Fb,
            children: ww("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var Xb = xw(4077);

    function Bb() {
      const {
        t: ww
      } = (0, Sw.I)(), dw = (0, ix.e)(), [xw, Kw] = (0, sw.useState)(!1), ow = (0, sw.useCallback)((() => {
        Kw(!0)
      }), []);
      return null === dw || xw ? null : (0, od.jsxs)(od.Fragment, {
        children: [(0, od.jsx)(Qb.d, {
          title: ww("memberCores:planName")
        }), (0, od.jsx)(kb, {
          offer: dw,
          onNoneSold: ow
        })]
      })
    }

    function Lb(ww) {
      let {
        mountAtOnce: dw,
        children: xw
      } = ww;
      const Kw = (0, sw.useRef)(null),
        [ow, vw] = (0, sw.useState)(dw),
        Ow = (0, EC.b)();
      return (0, sw.useLayoutEffect)((() => {
        const ww = Kw.current;
        ww && ww.getBoundingClientRect().top < ww.parentElement.getBoundingClientRect().bottom && vw(!0)
      }), []), ow || Ow ? (0, od.jsx)(od.Fragment, {
        children: xw
      }) : (0, od.jsx)("div", {
        ref: Kw
      })
    }

    function gb(ww) {
      const [dw, xw] = (0, sw.useState)(null), [Kw, ow] = (0, sw.useState)(ww.hidden);
      Kw !== ww.hidden && (ow(ww.hidden), ww.hidden || xw(null));
      const vw = (0, EC.b)(),
        Ow = (0, sw.useRef)(!1);
      return (vw || ww.mountAtOnce || ww.hidden) && (Ow.current = !0), Ow.current ? (0, od.jsx)(xb.c.Provider, {
        value: ww.hidden,
        children: (0, od.jsx)(sm, {
          ...ww,
          livePack: dw,
          setLivePack: xw
        })
      }) : (0, od.jsx)(dm, {
        layout: ww.layout,
        portrait: ww.portrait,
        bundlesShown: null === ww.bundleGift || !(0, Ww.isMobileApp)(),
        dailyDrop: !!ww.dailyDropTile,
        dealBanner: ww.dealBanner ? ww.dealPackCount : 0
      })
    }

    function wm(ww) {
      let {
        count: dw,
        className: xw
      } = ww;
      return (0, od.jsx)(od.Fragment, {
        children: Array.from({
          length: dw
        }, ((ww, dw) => (0, od.jsx)("div", {
          className: Yx()("StoreSkeletonBlock", xw)
        }, dw)))
      })
    }

    function dm(ww) {
      let {
        layout: dw,
        portrait: xw,
        bundlesShown: sw,
        dailyDrop: Kw,
        dealBanner: ow
      } = ww;
      const {
        t: vw
      } = (0, Sw.I)(), {
        packTiles: Ow,
        featuredTiles: Ww,
        otherCharacterTiles: Cw,
        featuredBand: Hw,
        rankHalf: bw
      } = xm(dw, xw), mw = sw ? (0, Xb.b)().length : 0, Dw = null !== dw.superRank && (0, od.jsx)("div", {
        className: Yx()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, Jd.p)(Date.now()).look,
          StoreSkeletonRankHalf: bw,
          StoreSkeletonRankEnding: !bw && dw.superRank.urgent && (0, Kx.subscriptionsSold)()
        })
      }), Yw = (0, od.jsx)(wm, {
        count: ow > 0 ? 1 : 0,
        className: Yx()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: ow > 1
        })
      }), tw = (0, od.jsx)(wm, {
        count: mw,
        className: "StoreSkeletonBundle"
      });
      return (0, od.jsxs)(od.Fragment, {
        children: [(mw > 0 || Kw || ow > 0) && (0, od.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!Kw && Yw, (mw > 0 || Kw) && (0, od.jsxs)("div", {
            className: Yx()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === mw
            }),
            children: [Kw && (0, od.jsx)(wm, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), Kw && ow > 0 && (0, od.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: Yw
            }), mw > 0 && (0, od.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: tw
            })]
          })]
        }), Dw && !bw && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)(Qb.d, {
            title: vw("store:rank")
          }), Dw]
        }), Hw && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)(Qb.d, {
            title: vw("store:featured")
          }), (0, od.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, od.jsxs)("div", {
              className: Yx()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: bw
              }),
              style: {
                "--featuredCount": Ww.length
              },
              children: [bw && Dw, (0, od.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, od.jsx)(wm, {
                  count: Ww.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), Ow.length > 0 && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)(Qb.d, {
            title: vw("store:bundles")
          }), (0, od.jsx)("div", {
            className: "StorePackGrid",
            children: (0, od.jsx)(wm, {
              count: Ow.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, od.jsx)(Qb.d, {
          title: vw("store:characters")
        }), (0, od.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, od.jsx)(wm, {
            count: Cw.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function xm(ww, dw) {
      const xw = ww.packs.filter((ww => void 0 === (0, nH.e)(ww.pack) && !(0, nH.m)(ww.pack))),
        sw = ww.packs.filter((ww => void 0 !== (0, nH.e)(ww.pack))),
        Kw = ww.packs.filter((ww => (0, nH.m)(ww.pack))),
        {
          featured: ow,
          rest: vw
        } = Eb ? function(ww, dw) {
          const xw = new Map(ww.map((ww => [ww.pack, ww]))),
            sw = ww => ww.flatMap((ww => {
              const dw = xw.get(ww);
              return dw ? [dw] : []
            })),
            Kw = sw(Ib),
            ow = dw ? Kw.slice(0, Kw.length - Kw.length % 2) : Kw,
            vw = new Set([...Ib, ...Nb]),
            Ow = ww.filter((ww => !vw.has(ww.pack)));
          return {
            featured: ow,
            rest: [...Kw.slice(ow.length), ...sw(Nb), ...Ow]
          }
        }(sw, dw) : {
          featured: [],
          rest: sw
        },
        Ow = ow.length > 0;
      return {
        packTiles: xw,
        itemTiles: Kw,
        featuredTiles: ow,
        otherCharacterTiles: vw,
        featuredBand: Ow,
        rankHalf: Ow && null !== ww.superRank && "hyper" === (0, Jd.p)(Date.now()).look
      }
    }
    const sm = (0, sw.memo)(Km, ((ww, dw) => dw.hidden));

    function Km(ww) {
      let {
        layout: dw,
        livePack: xw,
        setLivePack: Kw,
        mountAtOnce: ow,
        bundleGift: vw,
        superRankTotalDays: Ow,
        busy: Ww,
        highlightItem: Cw,
        onOpen: Hw,
        onAct: bw,
        onNeedRecipient: mw,
        dailyDropTile: Dw,
        dealBanner: Yw,
        rankWearer: tw,
        portrait: Mw,
        memberCoresShown: nw
      } = ww;
      const {
        t: Vw
      } = (0, Sw.I)(), Iw = (0, Rb.n)(), {
        packTiles: Nw,
        itemTiles: Pw,
        featuredTiles: yw,
        otherCharacterTiles: Ew,
        featuredBand: fw,
        rankHalf: Jw
      } = xm(dw, Mw);
      (0, sw.useEffect)((() => {
        !yb && (0, Pb.i)("store_featured_v1") && (0, Pb.k)("store_featured_v1")
      }), []);
      const pw = null === xw,
        Tw = null !== dw.superRank && (0, od.jsx)(Ob, {
          state: dw.superRank.state,
          urgent: dw.superRank.urgent,
          daysLeft: dw.superRankDaysLeft,
          totalDays: Ow,
          recipientHasSuperRank: dw.recipientHasSuperRank,
          wearer: tw,
          live: pw,
          portrait: Mw,
          half: Jw,
          busy: Ww,
          highlight: "superRank" === Cw,
          onOpen: () => {
            Hw("superRank")
          },
          onAct: () => {
            bw("superRank")
          },
          onNeedRecipient: mw
        });
      return (0, od.jsxs)(od.Fragment, {
        children: [(0, od.jsx)(RH.d, {
          className: "StoreSuperGems",
          gift: vw,
          highlightSku: Cw,
          leadingTile: Dw,
          afterLeadingTile: Yw
        }), Tw && !Jw && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)(Qb.d, {
            title: Vw("store:rank")
          }), Tw]
        }), fw && (0, od.jsxs)(od.Fragment, {
          children: [(0, od.jsx)(Qb.d, {
            title: Vw("store:featured")
          }), (0, od.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, od.jsxs)("div", {
              className: Yx()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: Jw
              }),
              style: {
                "--featuredCount": yw.length
              },
              children: [Jw && Tw, (0, od.jsx)(Vb, {
                tiles: yw,
                busy: Ww,
                highlightItem: Cw,
                onOpen: Hw,
                onAct: bw,
                onNeedRecipient: mw,
                livePack: xw,
                setLivePack: Kw
              })]
            })
          })]
        }), (0, od.jsxs)(Lb, {
          mountAtOnce: ow,
          children: [Nw.length > 0 && (0, od.jsxs)(od.Fragment, {
            children: [(0, od.jsx)(Qb.d, {
              title: Vw("store:bundles")
            }), (0, od.jsx)("div", {
              className: "StorePackGrid",
              children: Nw.map((ww => (0, od.jsx)(QH.d, {
                pack: ww.pack,
                state: ww.state,
                busy: Ww,
                onOpen: () => {
                  Hw(ww.pack)
                },
                onAct: () => {
                  bw(ww.pack)
                },
                onNeedRecipient: mw
              }, ww.pack)))
            })]
          }), (0, od.jsxs)(Lb, {
            mountAtOnce: ow,
            children: [(0, od.jsx)(Qb.d, {
              title: Vw("store:characters")
            }), (0, od.jsx)(Vb, {
              tiles: Ew,
              busy: Ww,
              highlightItem: Cw,
              onOpen: Hw,
              onAct: bw,
              onNeedRecipient: mw,
              livePack: xw,
              setLivePack: Kw
            }), Pw.length > 0 && (0, od.jsxs)(od.Fragment, {
              children: [(0, od.jsx)(Qb.d, {
                title: Vw("store:premiumItems")
              }), (0, od.jsx)(Vb, {
                tiles: Pw,
                busy: Ww,
                highlightItem: Cw,
                onOpen: Hw,
                onAct: bw,
                onNeedRecipient: mw,
                livePack: xw,
                setLivePack: Kw
              })]
            }), Iw && (0, od.jsxs)(od.Fragment, {
              children: [(0, od.jsx)(Qb.d, {
                title: Vw("giftCard:storeTileTitle")
              }), (0, od.jsx)(Zb, {})]
            }), nw && (0, od.jsx)(Bb, {})]
          })]
        })]
      })
    }
    var om = xw(39548),
      Om = xw(4916);

    function Wm(ww) {
      let {
        giftName: dw,
        onChooseRecipient: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return dw ? (0, od.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: sw("store:giftFor", {
          name: dw
        }),
        children: [JH.e, " ", sw("store:giftFor", {
          name: dw
        })]
      }) : (0, od.jsxs)("div", {
        ...(0, Bw.hb)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: xw,
        children: [JH.e, " ", sw("store:chooseRecipient")]
      })
    }

    function Sm(ww) {
      return (0, pd.c)(Date.now()) ? (0, od.jsx)(Hm, {
        ...ww
      }) : (0, od.jsx)(Cm, {
        ...ww
      })
    }

    function Cm(ww) {
      let {
        state: dw,
        wearer: xw,
        mode: sw,
        giftName: Kw,
        busy: ow,
        highlight: vw,
        purchaseError: Ow,
        onBack: Ww,
        onChooseRecipient: Cw,
        onAct: Hw
      } = ww;
      const {
        t: bw
      } = (0, Sw.I)(), mw = Hx("gift" !== sw);
      return (0, od.jsx)(db, {
        tierId: fd.w.id,
        wearer: xw,
        onBack: Ww,
        recipient: "gift" === sw && (0, od.jsx)(Wm, {
          giftName: Kw,
          onChooseRecipient: Cw
        }),
        cta: (0, od.jsx)(QH.j, {
          state: dw,
          item: "superRank",
          price: (0, Jd.t)(Date.now()).price,
          busy: ow,
          highlight: vw,
          onAct: Hw,
          onNeedRecipient: Cw
        }),
        afterCta: (0, od.jsxs)(od.Fragment, {
          children: [mw && (0, od.jsx)("span", {
            className: "StoreTileNote",
            children: mw.text
          }), (null === mw || void 0 === mw ? void 0 : mw.manageUrl) && (0, od.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: mw.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: ww => {
              (0, Om.f)(ww, mw.manageUrl)
            },
            children: bw("payments:manageSubscription")
          }), Ow && (0, od.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: bw(Ow)
          })]
        })
      })
    }

    function Hm(ww) {
      let {
        state: dw,
        daysLeft: xw,
        wearer: Kw,
        mode: ow,
        giftName: vw,
        busy: Ow,
        highlight: Ww,
        purchaseError: Cw,
        onBack: Hw,
        onChooseRecipient: bw,
        onAct: mw
      } = ww;
      const {
        t: Dw
      } = (0, Sw.I)(), Yw = Date.now(), tw = "gift" !== ow, Mw = tw && "subscribed" === dw, nw = tw && !Mw && "pending" !== dw && (0, Kx.subscriptionsSold)(), [Vw, Iw] = (0, sw.useState)(!0);
      return (0, od.jsx)(db, {
        tierId: fd.g.id,
        wearer: Kw,
        onBack: Hw,
        recipient: !tw && (0, od.jsx)(Wm, {
          giftName: vw,
          onChooseRecipient: bw
        }),
        cta: (0, od.jsxs)(od.Fragment, {
          children: ["recharge" === dw && xw > 0 && (0, od.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: ob(Dw, xw)
          }), nw && (0, od.jsx)(mx.b, {
            onOfferedChange: Iw,
            prefetch: !0,
            advertisesPass: !0
          }), tw && (0, od.jsx)(wx, {}), !Mw && (0, zH.g)(fd.g.id, Yw) && (0, od.jsx)(QH.j, {
            state: dw,
            item: "superRank",
            price: (0, Jd.t)(Yw).price,
            busy: Ow,
            highlight: Ww,
            quiet: nw && Vw,
            onAct: mw,
            onNeedRecipient: bw
          })]
        }),
        afterCta: Cw && (0, od.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Dw(Cw)
        })
      })
    }
    var bm = xw(5649);
    var mm = xw(5370);

    function Dm(ww) {
      let {
        state: dw,
        view: xw,
        claiming: Kw,
        onOpen: ow
      } = ww;
      const {
        t: vw
      } = (0, Sw.I)(), Ow = (0, sw.useRef)(null), Ww = "ready" === xw.kind;
      return (0, Hb.e)(Ow, Ww), (0, od.jsxs)(cx.e, {
        level: 3,
        ref: Ow,
        className: Yx()("DailyDropTile", {
          DailyDropTileReady: Ww
        }),
        children: [Ww && (0, od.jsx)(HO.d, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, od.jsx)("div", {
          className: "DailyDropTileTitle",
          children: vw("dailyDrop:name")
        }), (0, od.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, od.jsx)(mm.d, {
            className: "DailyDropTileBlock"
          }), (0, od.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, od.jsx)("span", {
              children: vw("dailyDrop:basicItems")
            }), " ", (0, od.jsx)("span", {
              children: vw("dailyDrop:collected", {
                count: dw.collected.length,
                total: dw.total
              })
            })]
          })]
        }), "ready" === xw.kind && (0, od.jsx)(Bw.m, {
          className: "DailyDropTileOpen",
          onClick: ow,
          loading: Kw,
          children: vw("dailyDrop:open")
        }), "waiting" === xw.kind && (0, od.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: vw("dailyDrop:nextIn", {
            count: xw.hours
          })
        })]
      })
    }
    var Ym = xw(3770);
    const tm = Math.PI / 180;

    function cm(ww) {
      return ww / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function Mm(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const sw = (ww / (2 * Math.PI / xw) % xw + xw) % xw;
      let Kw = null,
        ow = 1 / 0;
      for (let vw = 0; vw < xw; vw++) {
        if (!dw[vw]) continue;
        const ww = Math.abs(vw - sw),
          Ow = Math.min(ww, xw - ww);
        Ow < ow && (Kw = vw, ow = Ow)
      }
      return Kw
    }

    function nm(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const sw = Mm(ww, dw, xw);
      if (null === sw) return ww;
      const Kw = cm(sw, xw) - ww;
      return ww + Kw - 2 * Math.PI * Math.round(Kw / (2 * Math.PI))
    }
    const Vm = 32;

    function Im(ww) {
      if (0 === ww.width || 0 === ww.height) return !0;
      const dw = document.createElement("canvas");
      dw.width = Vm, dw.height = Vm;
      const xw = dw.getContext("2d", {
        willReadFrequently: !0
      });
      if (!xw) return !0;
      xw.drawImage(ww, 0, 0, Vm, Vm);
      const {
        data: sw
      } = xw.getImageData(0, 0, Vm, Vm);
      for (let Kw = 3; Kw < sw.length; Kw += 4)
        if (sw[Kw] > 0) return !1;
      return !0
    }

    function Nm(ww) {
      ww.width = 0, ww.height = 0
    }

    function Pm() {
      return "hidden" === document.visibilityState
    }
    async function ym(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (Pm() ? new Promise((ww => {
          const dw = () => {
            Pm() || (document.removeEventListener("visibilitychange", dw), ww())
          };
          document.addEventListener("visibilitychange", dw)
        })) : Promise.resolve());
        const xw = Math.min(dw(), 1e3);
        if (xw <= 0) return null;
        const sw = await ww.captureFrame(xw);
        if (null !== sw || !Pm()) return null !== sw && Im(sw) ? (Nm(sw), null) : sw
      }
    }
    async function Em(ww, dw) {
      const xw = performance.now();
      let sw = 0,
        Kw = Pm() ? xw : null;
      const ow = () => {
          Pm() ? Kw ??= performance.now() : null !== Kw && (sw += performance.now() - Kw, Kw = null)
        },
        vw = () => {
          const ww = performance.now();
          return 3e3 - (ww - xw - sw - (null === Kw ? 0 : ww - Kw))
        };
      document.addEventListener("visibilitychange", ow);
      try {
        let xw = await ym(ww);
        for (; null === xw && dw() && vw() > 0;) xw = await ym(ww, vw);
        return xw
      } finally {
        document.removeEventListener("visibilitychange", ow)
      }
    }

    function fm(ww) {
      let {
        cosmetics: dw
      } = ww;
      return (0, od.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, od.jsx)(yC.e, {
          cosmetics: dw
        })
      })
    }

    function Jm(ww) {
      let {
        worn: dw,
        nK: xw,
        VK: Kw,
        prompting: ow,
        className: vw
      } = ww;
      const {
        t: Ow
      } = (0, Sw.I)(), Ww = (0, sw.useRef)(null), [Cw, Hw] = (0, sw.useState)(null), [bw, mw] = (0, sw.useState)(!1), Dw = (0, sw.useMemo)((() => ({
        ...dw,
        [xw]: Kw
      })), [dw, xw, Kw]), Yw = (0, sw.useRef)([]), tw = (0, sw.useRef)(null), Mw = (0, sw.useRef)(0), nw = (0, sw.useRef)(null), Vw = (0, sw.useRef)(!0), Iw = (0, sw.useCallback)((() => {
        const ww = tw.current,
          dw = Yw.current,
          xw = Mm(Mw.current, dw),
          sw = null === xw ? null : dw[xw],
          Kw = null === ww || void 0 === ww ? void 0 : ww.getContext("2d");
        ww && sw && Kw && (ww.width === sw.width && ww.height === sw.height || (ww.width = sw.width, ww.height = sw.height), Kw.clearRect(0, 0, ww.width, ww.height), Kw.drawImage(sw, 0, 0))
      }), []);
      async function Nw(ww, dw) {
        const xw = performance.now(),
          sw = () => Ww.current === ww;
        let Kw = 0;
        for (const ow of function() {
            let ww = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const dw = [],
              xw = new Set;
            for (let sw = ww / 2; sw >= 1 && Number.isInteger(sw); sw /= 2)
              for (let Kw = 0; Kw < ww; Kw += sw) xw.has(Kw) || (xw.add(Kw), dw.push(Kw));
            for (let sw = 0; sw < ww; sw++) xw.has(sw) || dw.push(sw);
            return dw
          }()) {
          if (!sw()) break;
          ww.turnCamera(cm(ow));
          const xw = 0 === ow ? await Em(dw, sw) : await ym(dw);
          if (!sw()) {
            null !== xw && Nm(xw);
            break
          }
          if (null !== xw) Yw.current[ow] = xw, Kw++, 0 === ow && Hw("stills");
          else if (0 === ow) break
        }
        Kw > 0 && console.info(`Lucky Skin Block's Before: ${Kw} stills in ${Math.round(performance.now()-xw)} ms`)
      }

      function Pw(ww) {
        var dw, xw;
        (null === (dw = nw.current) || void 0 === dw ? void 0 : dw.pointerId) === ww.pointerId && (nw.current = null, Vw.current || (Mw.current = nm(Mw.current, Yw.current), Iw(), null === (xw = Ww.current) || void 0 === xw || xw.turnCamera(Mw.current)))
      }(0, sw.useEffect)((() => {
        "stills" === Cw && Iw()
      }), [Cw, Iw]), (0, sw.useEffect)((() => () => {
        for (const ww of Yw.current) ww && Nm(ww);
        Yw.current = []
      }), []);
      const yw = ow,
        Ew = yw ? {
          onPointerDown: ww => {
            null === nw.current && (ww.currentTarget.setPointerCapture(ww.pointerId), nw.current = {
              pointerId: ww.pointerId,
              startX: ww.clientX,
              startTurn: Mw.current
            })
          },
          onPointerMove: ww => {
            const dw = nw.current;
            var xw;
            null !== dw && dw.pointerId === ww.pointerId && (Mw.current = dw.startTurn - (ww.clientX - dw.startX) * tm, Iw(), Vw.current || null === (xw = Ww.current) || void 0 === xw || xw.turnCamera(Mw.current))
          },
          onPointerUp: Pw,
          onPointerCancel: Pw
        } : {};
      return (0, od.jsxs)("div", {
        className: Yx()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: yw
        }, vw),
        children: [(0, od.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, od.jsxs)(cx.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...Ew,
            children: ["stills" === Cw && (0, od.jsx)("canvas", {
              ref: tw,
              className: "DailyDropRevealBeforeStill"
            }), "head" === Cw && (0, od.jsx)(fm, {
              cosmetics: dw
            }), null === Cw && (0, od.jsx)(zv.h, {
              outfit: dw
            })]
          }), (0, od.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Ow("dailyDrop:before")
          })]
        }), (0, od.jsx)(Lw.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, od.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, od.jsxs)(cx.e, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, od.jsx)("div", {
              className: Yx()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: bw
              }),
              children: (0, od.jsx)(PC.e, {
                ref: Ww,
                loadingCover: !1,
                onReady: () => {
                  var ww, xw;
                  null === (ww = Ww.current) || void 0 === ww || ww.resetCamera(), null === (xw = Ww.current) || void 0 === xw || xw.setAllCosmetics(dw)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const ww = Ww.current;
                      if (!ww) return;
                      const dw = ww.getDevTools();
                      try {
                        dw && await Nw(ww, dw)
                      } catch (ow) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", ow)
                      } finally {
                        Vw.current = !1
                      }
                      if (Ww.current !== ww) return;
                      Yw.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Ts.s)("daily_drop.before_head", "no_front_still"), Hw("head")), null === nw.current && (Mw.current = nm(Mw.current, Yw.current)), ww.turnCamera(Mw.current), Iw(), ww.updateCosmetic(xw, Kw);
                      const sw = new Promise((ww => {
                        setTimeout(ww, 1e4)
                      }));
                      await Promise.race([ww.ensureReadyForCapture(xw), sw]).catch((ww => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", ww)
                      })), Ww.current === ww && mw(!0)
                    }()
                  }))
                }
              })
            }), !bw && (0, od.jsx)(zv.h, {
              outfit: Dw
            }), (0, od.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Ew
            })]
          }), (0, od.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: Ow("dailyDrop:after")
          })]
        })]
      })
    }
    const pm = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      Tm = {
        opening: 900,
        shrinking: 700
      };

    function Um(ww) {
      let {
        drop: dw,
        onClose: xw
      } = ww;
      const {
        t: Kw
      } = (0, Sw.I)(), {
        userContext: vw
      } = (0, ow.b)(), {
        state: Ow,
        view: Ww
      } = (0, Ts.A)(), [Cw, Hw] = (0, sw.useState)("closed"), [bw] = (0, sw.useState)((() => ({
        ...vw.getPlayerCosmetics()
      }))), [Yw] = (0, sw.useState)((() => (0, Ts.k)(dw, bw))), [tw, nw] = (0, sw.useState)(!1), [Vw, Iw] = (0, sw.useState)(!1), [Nw] = (0, sw.useState)((() => null === Ow ? Promise.resolve(null) : hs(Ow))), [Pw, yw] = (0, sw.useState)(null), fw = (0, Gx.e)(), {
        gameState: Jw
      } = (0, mw.o)(["gameState"]);
      async function pw() {
        const ww = await Nw;
        fw.current && (null === ww ? (xw(), async function(ww) {
          let dw = null;
          try {
            const xw = await As();
            null === ww || ww.remindersOn || null !== Ew.k.getItem(xw) || (dw = xw)
          } catch (sw) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", sw)
          }
          if (null === dw) return void await (0, Us.m)("dailyDrop");
          const xw = dw;
          await (0, Us.m)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              Ew.k.setItem(xw, !0), us(null)
            }
          })
        }(Ow)) : ((0, Us.i)(), yw(ww), Hw("remind")))
      }

      function Tw(ww) {
        null !== Pw && function(ww, dw) {
          Ew.k.setItem(ww.askedKey, !0), (0, Es.k)(), (0, Ts.s)("daily_drop.remind", dw ? "yes" : "no"), dw && us(ww.requester)
        }(Pw, ww), xw()
      }(0, sw.useEffect)((() => {
        (0, Ts.s)("daily_drop.reveal_step", Cw)
      }), [Cw]), (0, sw.useEffect)((() => {
        const ww = Tm[Cw];
        if (void 0 === ww) return;
        const dw = setTimeout((() => {
          Hw(pm[Cw])
        }), ww);
        return () => {
          clearTimeout(dw)
        }
      }), [Cw]);
      const Uw = Kw(`dailyDrop:kind_${Yw.nK}`),
        iw = Ow && Kw("dailyDrop:collected", {
          count: Ow.collected.length,
          total: Ow.total
        }),
        aw = "revealed" === Cw || "shrinking" === Cw,
        Aw = "equip" !== Cw && "remind" !== Cw;
      return (0, od.jsx)(dO.d, {
        className: "DailyDropRevealScreen",
        close: "remind" === Cw ? () => {
          Tw(!1)
        } : xw,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, od.jsxs)(cx.e, {
          level: 3,
          size: "large",
          surface: "panel",
          className: Yx()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === Cw,
            DailyDropRevealShrinking: "shrinking" === Cw,
            DailyDropRevealFiguresShown: "shrinking" === Cw || "equip" === Cw || "remind" === Cw
          }),
          children: [(0, od.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, od.jsx)(Jm, {
              className: "DailyDropRevealStageFigures",
              worn: bw,
              nK: Yw.nK,
              VK: Yw.VK,
              prompting: !Aw
            }), ("closed" === Cw || "opening" === Cw) && (0, od.jsx)(mm.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === Cw
            }), aw && (0, od.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, od.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,Ym.j)(Yw.nK,Yw.VK).previewTex}.png`,
                alt: Uw,
                draggable: !1
              })
            })]
          }), Aw && (0, od.jsxs)(od.Fragment, {
            children: [(0, od.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, od.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: aw ? Uw : Kw("dailyDrop:name")
              }), "closed" === Cw && (0, od.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Kw("dailyDrop:tapToOpen")
              }), "revealed" === Cw && (0, od.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Kw("dailyDrop:tapToContinue")
              })]
            }), (0, od.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-click-sound": "off",
              "data-pad-default-focus": !0,
              "aria-label": Kw("closed" === Cw ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                Hw(pm[Cw])
              }
            })]
          }), "equip" === Cw && (0, od.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, od.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Uw
            }), (0, od.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Kw("dailyDrop:equipQuestion")
            }), (0, od.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, od.jsx)(Bw.f, {
                className: "DailyDropRevealButton",
                disabled: tw,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Ts.s)("daily_drop.not_now", dw), pw()
                },
                children: Kw("dailyDrop:notNow")
              }), (0, od.jsx)(Bw.f, {
                className: "DailyDropRevealButton",
                loading: tw,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Ts.s)("daily_drop.equip", dw), nw(!0), Iw(!1);
                    try {
                      await (0, Ts.g)(vw, Yw.nK, Yw.VK)
                    } catch (ww) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", ww), nw(!1), void Iw(!0)
                    }
                    await pw()
                  }()
                },
                children: Kw("dailyDrop:equip")
              })]
            }), Vw && (0, od.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Kw("dailyDrop:equipFailed")
            }), !(0, mw.e)(Jw) && (0, od.jsxs)(jx.b, {
              disabled: tw,
              onClick: () => {
                var ww;
                (0, Ts.s)("daily_drop.customise", dw), ww = Yw.nK, (0, Zv.e)(), Zs.m.Mb(Lv, ww), Dw.f.openPage(Mw.r.CUSTOMISATION), xw()
              },
              children: [Kw("dailyDrop:customise"), " ", (0, od.jsx)(Lw.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), iw && (0, od.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [iw, "waiting" === (null === Ww || void 0 === Ww ? void 0 : Ww.kind) && ` \xb7 ${Kw("dailyDrop:nextInInline",{count:Ww.hours})}`]
            })]
          }), "remind" === Cw && (0, od.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, od.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Kw("dailyDrop:remindTitle")
            }), (0, od.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Kw("dailyDrop:remindSubtitle")
            }), (0, od.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, od.jsx)(Bw.f, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Tw(!1)
                },
                children: Kw("dailyDrop:remindNo")
              }), (0, od.jsx)(Bw.m, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  Tw(!0)
                },
                children: Kw("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var im = xw(6067);

    function am(ww, dw) {
      const {
        t: xw
      } = (0, Sw.I)(), Kw = FC((0, Ts.A)().view), ow = function(ww, dw, xw) {
        const {
          state: Kw,
          view: ow
        } = (0, Ts.A)(), [vw, Ow] = (0, sw.useState)(!1), [Ww, Sw] = (0, sw.useState)(!1), [Cw, Hw] = (0, sw.useState)(null), bw = (0, sw.useRef)(null), mw = (0, sw.useRef)(!1), Yw = dw && "ready" === (null === ow || void 0 === ow ? void 0 : ow.kind);
        (0, sw.useEffect)((() => {
          ww ? Yw && !mw.current && (mw.current = !0, (0, Ts.s)("daily_drop.shown", "tile")) : mw.current = !1
        }), [ww, Yw]), (0, sw.useEffect)((() => {
          ww || (Nw(), Sw(!1))
        }), [ww]);
        const tw = (0, sw.useRef)(!1),
          nw = null !== Cw;
        (0, sw.useEffect)((() => {
          ww && !1 === xw ? tw.current ? Dw.f.closePage(Mw.r.COSMETIC_SHOP) : nw || Dw.f.openPage(Mw.r.CUSTOMISATION) : tw.current = ww && null === xw
        }), [ww, xw, nw]);
        const Vw = (0, sw.useRef)(!1),
          Iw = (0, sw.useRef)(ww);

        function Nw() {
          null !== bw.current && (bw.current = null, Hw(null))
        }
        return Iw.current = ww, {
          state: Kw,
          view: ow,
          claiming: vw,
          claimFailed: Ww,
          reveal: Cw,
          open: async function() {
            if (!Vw.current) {
              Vw.current = !0, Ow(!0), Sw(!1);
              try {
                const {
                  state: ww,
                  drop: dw
                } = await (0, Ts.c)();
                if (null === ww || null === dw) return;
                if (!Iw.current) return;
                (0, Ts.s)("daily_drop.open", dw), bw.current = {
                  state: ww,
                  drop: dw
                }, Hw(bw.current)
              } catch (ww) {
                console.error("Failed to claim the Lucky Skin Block", ww), Iw.current && Sw(!0)
              } finally {
                Vw.current = !1, Ow(!1)
              }
            }
          },
          closeReveal: Nw
        }
      }(ww, dw, Kw), vw = null !== ow.view || null !== ow.reveal;
      return {
        shown: vw || null !== Kw ? vw : null,
        tile: ow.state && ow.view && (0, od.jsx)(Dm, {
          state: ow.state,
          view: ow.view,
          claiming: ow.claiming,
          onOpen: ow.open
        }),
        claimFailed: ow.claimFailed && (0, od.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: xw("dailyDrop:claimFailed")
        }),
        reveal: ow.reveal && (0, od.jsx)(Um, {
          drop: ow.reveal.drop,
          onClose: ow.closeReveal
        })
      }
    }

    function Am(ww) {
      let {
        show: dw
      } = ww;
      const xw = am(dw, dw);
      return (0, xx.D)(dw && !0 === xw.shown, (0, xx.G)(), (ww => {
        (0, Ts.s)("daily_drop.store_only_open", ww)
      })), dw && !1 !== xw.shown ? null === xw.shown ? (0, od.jsx)(gw.c, {}) : (0, od.jsx)(Xw.c, {
        className: "Store",
        children: (0, od.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [xw.claimFailed, xw.tile && (0, od.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [xw.tile, (0, od.jsx)(im.b, {})]
          }), xw.reveal]
        })
      }) : null
    }
    var jm = xw(2244),
      hm = xw(6127),
      qm = xw(7419),
      um = xw(1685);

    function rm(ww) {
      let {
        close: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), [Kw, ow] = (0, sw.useState)(!1), vw = (Ow = window.location.origin, Ww = xw("giftCard:heading"), {
        link: `${Ow}${jm.e}`,
        text: Ww
      });
      var Ow, Ww;
      return (0, od.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, od.jsx)(um.d, {
          children: xw("giftCardExitPrompt:title")
        }), (0, od.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: xw("giftCardExitPrompt:text")
        }), (0, od.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, od.jsxs)(Bw.m, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, eb.b)(), dw()
            },
            children: [xw("giftCardExitPrompt:view"), " ", (0, od.jsx)(Lw.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, od.jsx)(hm.b, {
            getLink: () => vw.link,
            shareText: vw.text,
            label: ww => ww ? (0, od.jsxs)(od.Fragment, {
              children: [(0, od.jsx)(Lw.b, {
                name: "up-from-bracket"
              }), " ", xw("giftCardExitPrompt:share")]
            }) : (0, od.jsxs)(od.Fragment, {
              children: [(0, od.jsx)(Lw.b, {
                name: "copy"
              }), " ", xw("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, od.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, od.jsx)(qm.e, {
            checked: Kw,
            onChange: ww => {
              var dw;
              dw = ww.target.checked, ow(dw), (0, Gb.n)(dw)
            }
          }), xw("giftCardExitPrompt:neverAgain")]
        }), (0, od.jsx)(Bw.P, {
          className: "GiftCardExitPromptCancel",
          onClick: dw,
          children: xw("general:cancel")
        })]
      })
    }

    function lm(ww) {
      const dw = (0, Rb.n)(),
        xw = (0, sw.useRef)(null);
      (0, sw.useEffect)((() => {
        if (ww) return void(xw.current = (0, Gb.h)());
        const sw = xw.current;
        if (null === sw) return;
        xw.current = null;
        const Kw = () => {
            var ww, dw;
            return "pause" === (null !== (ww = null === (dw = (0, Yw.V)(mw.c.get("menuStack"))) || void 0 === dw ? void 0 : dw.kind) && void 0 !== ww ? ww : "pause")
          },
          ow = () => (0, mw.e)(mw.c.get("gameState")),
          vw = (0, Gb.s)(Date.now());
        (0, Gb.e)({
          giftCardsInStore: dw,
          menuClosed: Kw(),
          inGame: ow(),
          idleVisit: (0, Gb.w)(sw) && "giftCardRedeem" !== (0, xx.i)(),
          ...(0, Gb.k)(),
          today: vw
        }) && function(ww) {
          if (!(0, Wb.j)(window.location.pathname)) return void ww();
          let dw = 0;
          const xw = () => {
            dw++, (0, Wb.j)(window.location.pathname) && dw < 60 ? requestAnimationFrame(xw) : ((0, Wb.j)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(ww))
          };
          requestAnimationFrame(xw)
        }((() => {
          Kw() && !ow() && (0, Gb.k)().lastShownDay !== vw && ((0, Gb.q)(vw), jd.NotificationProvider.showCustomPopup({
            body: ww => (0, od.jsx)(rm, {
              close: ww
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [ww])
    }
    var km = xw(5376),
      Qm = xw(5743),
      Rm = xw(40035),
      zm = xw(40042);

    function em(ww) {
      let {
        view: dw,
        highlight: xw,
        scrollSignal: Kw,
        onScrolledIntoView: ow
      } = ww;
      const {
        t: vw
      } = (0, Sw.I)(), {
        purchaseUnderWay: Ow,
        notice: Ww,
        needsLogin: Cw,
        buyPack: Hw
      } = (0, zm.i)("banner");
      (0, km.R)(dw.arm, "banner");
      const bw = (0, sw.useRef)(null);
      return (0, sw.useEffect)((() => {
        var ww;
        Kw > 0 && (null === (ww = bw.current) || void 0 === ww || ww.scrollIntoView({
          block: "nearest"
        }), ow())
      }), [Kw]), (0, od.jsxs)(cx.e, {
        level: 3,
        size: "medium",
        ref: bw,
        className: "NewPlayerDealBanner",
        children: [(0, od.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, od.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: vw("newPlayerDeal:title")
          }), (0, od.jsx)(Rm.e, {
            endsAt: dw.endsAt
          })]
        }), (0, od.jsx)(Rm.f, {
          view: dw,
          needsLogin: Cw,
          busy: Ow,
          highlight: xw,
          onBuy: ww => {
            Hw(dw, ww)
          }
        }), (0, od.jsx)(Qm.b, {
          notice: Ww,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    xw(40037);
    var Gm = xw(5383);

    function Fm(ww) {
      let {
        wallet: dw,
        close: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return (0, od.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, od.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, od.jsx)("span", {
            children: sw("newPlayerDeal:giftable")
          }), (0, od.jsx)(Ux.i, {
            amount: (0, hd.getGiftableBalance)(dw)
          }), (0, od.jsx)("span", {
            children: sw("newPlayerDeal:ungiftable")
          }), (0, od.jsx)(Ux.i, {
            amount: dw.ungiftable
          })]
        }), (0, od.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: sw("newPlayerDeal:ungiftableWhy")
        }), (0, od.jsx)(Bw.m, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: xw,
          children: sw("general:ok")
        })]
      })
    }

    function Zm(ww) {
      jd.NotificationProvider.showCustomPopup({
        body: dw => (0, od.jsx)(Fm, {
          wallet: ww,
          close: dw
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const Xm = {
        kind: "board"
      },
      Bm = {
        display: "none"
      };
    let Lm = !1;

    function gm(ww) {
      let {
        show: dw,
        onHomepage: xw,
        onPackPage: Kw
      } = ww;
      const {
        userContext: vw
      } = (0, ow.b)(), Ow = (0, Dw.j)();
      jH(dw && Ow && xw, Kw), (0, sw.useEffect)((() => {
        Ow && (0, om.prefetchStoreOffers)(xw)
      }), [Ow, xw]), (0, sw.useEffect)((() => {
        Ow && !dw && xw && (0, hH.z)()
      }), [Ow, dw, xw]);
      const Ww = Date.now(),
        Sw = (0, JH.p)({
          superRankDaysLeft: (0, JH.r)(vw.superRankInfo, (0, Jd.t)(Ww).product.tierId, Ww),
          openedThisSession: Lm || dw,
          seenNewItems: (0, xx.j)()
        });
      return (0, sw.useEffect)((() => {
        (0, xx.A)(Sw)
      }), [Sw]), null
    }(0, xx.y)(om.prefetchStoreOffers);
    const wD = (0, sw.memo)((function(ww) {
      var dw, xw;
      let {
        show: Kw
      } = ww;
      const {
        t: vw
      } = (0, Sw.I)(), {
        userContext: Ow
      } = (0, ow.b)(), Ww = (0, Kx.usePurchasesAllowed)(), Cw = Ow !== Sd.NULL_USER_CONTEXT, Hw = (0, pH.g)(Ow, Kw), [bw, Dw] = (0, MH.d)(), {
        pageTabs: Yw
      } = (0, sw.useContext)(Zw.k), {
        page: tw,
        urlMode: Mw,
        goTo: nw
      } = (0, TH.f)(), Vw = function(ww) {
        return "superRank" === ww.kind ? "superRank" : "pack" === ww.kind ? ww.pack : null
      }(tw), {
        gameState: Iw
      } = (0, mw.o)(["gameState"]), Nw = "landingPage" === Iw;
      (0, Zd.i)(Kw), lm(Kw);
      const Pw = (0, Rb.n)(),
        [yw, Ew] = (0, sw.useState)(0),
        fw = (0, sw.useRef)(0),
        [Jw, pw] = (0, sw.useState)(null),
        [Tw, Uw] = (0, sw.useState)(null),
        [iw, aw] = (0, sw.useState)(null),
        [Aw, jw] = (0, sw.useState)(null),
        [qw, uw] = (0, sw.useState)(0),
        rw = (0, sw.useRef)(null),
        lw = (0, sw.useRef)(null),
        [kw, Qw] = (0, sw.useState)(!1),
        Rw = (0, sw.useRef)(null),
        zw = (0, sw.useRef)(null),
        ew = (0, sw.useRef)(null),
        Gw = (0, sw.useRef)(null),
        Fw = (0, sw.useRef)(!1),
        Bw = (0, sw.useRef)(0);
      (0, sw.useEffect)((() => () => {
        Bw.current++
      }), [Kw, tw.kind]);
      const Lw = (0, xx.G)(),
        gw = (0, sw.useRef)(0);

      function wd() {
        Ew((ww => ww + 1))
      }(0, sw.useEffect)((() => {
        if (Kw) {
          if (Lm = !0, (0, xx.q)(), Lw && Lw.seq !== gw.current) {
            var ww;
            gw.current = Lw.seq, "loginResume" !== Lw.source && (0, xx.C)();
            const dw = (0, xx.d)(Lw);
            Mw || nw(dw), jw(null !== (ww = Lw.highlight) && void 0 !== ww ? ww : null);
            const xw = "newPlayerDeal" === Lw.source || "loginResume" === Lw.source && void 0 !== Lw.highlight && (0, km.d)(Ow).includes(Lw.highlight);
            uw((ww => xw ? ww + 1 : 0)), Uw(null), "gift" === Lw.mode && Lw.giftRecipientName ? Hw.choose(Lw.giftRecipientName, "prefilled") : Hw.clear(), "gift" !== Lw.mode || Lw.giftRecipientName || wd()
          }
        } else uw(0)
      }), [Kw, Lw]), (0, xx.D)(Kw, Lw, (ww => {
        (0, hw.reportAnalyticsClick)({
          id: "store.open",
          value: ww
        })
      }));
      const dd = (0, km.Q)(),
        xd = null !== Aw && null === dd && null === (0, km.f)((0, km.c)(Ow)) && (0, km.d)(Ow).includes(Aw);
      (0, sw.useEffect)((() => {
        if (!Aw) return;
        const ww = setTimeout((() => {
          jw(null)
        }), xd ? 15e3 : 4e3);
        return () => {
          clearTimeout(ww)
        }
      }), [Aw, xd]), (0, sw.useLayoutEffect)((() => {
        if (!Kw) return ew.current = null, void(Gw.current = null);
        var ww, dw;
        if (Vw) return ew.current = Vw, void(null === (ww = lw.current) || void 0 === ww || null === (dw = ww.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === dw || dw.focus());
        const xw = rw.current;
        if (xw && ew.current) {
          const ww = Gw.current;
          null !== ww && (xw.scrollTop = ww);
          const dw = xw.querySelector(`[data-store-item="${ew.current}"]`);
          if (dw) {
            const sw = dw.getBoundingClientRect(),
              Kw = xw.getBoundingClientRect();
            dw.focus({
              preventScroll: null !== ww && sw.bottom > Kw.top && sw.top < Kw.bottom
            })
          }
          ew.current = null
        }
      }), [Vw, Kw]), (0, sw.useEffect)((() => {
        Uw(null)
      }), [Hw.query, Vw]), (0, sw.useEffect)((() => {
        if (!iw) return;
        const ww = setTimeout((() => {
          aw(null)
        }), 8e3);
        return () => {
          clearTimeout(ww)
        }
      }), [iw]);
      const sd = Ow.superRankInfo,
        Kd = Ow.getOwnedCosmeticPacks(),
        vd = (0, JH.n)(Hw.query),
        Od = (0, JH.f)({
          mode: vd,
          playerKnown: Cw,
          superRankInfo: sd,
          soldTierId: (0, Jd.t)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: Kd,
          packs: nH.q,
          recipient: Hw.recipient
        }),
        Wd = Ow.isLoggedIn();
      (0, sw.useEffect)((() => {
        if (!Wd || !Kw) return;
        const ww = (0, km.d)(Ow),
          dw = (0, xx.C)((dw => !0 !== dw.newPlayerDeal && !ww.includes(dw.item))),
          xw = dw && (0, JH.m)(dw, nH.q);
        dw && xw && ((0, hw.reportAnalyticsClick)({
          id: "store.login_resume",
          value: dw.item
        }), (0, xx.t)(xw))
      }), [Wd, Kw]);
      const Cd = Kw && "gift" === vd,
        Hd = (0, sw.useRef)(Cd);
      Hd.current = Cd;
      const md = "none" !== Hw.recipient.status,
        Dd = (0, sw.useRef)(!1);
      (0, sw.useEffect)((() => {
        Cd ? md && !Dd.current && (Dd.current = !0, async function(ww) {
          var dw;
          if ("gift" === (null === (dw = (0, Gm.g)()) || void 0 === dw ? void 0 : dw.show)) return void Zm(Gm.b);
          const xw = await (0, hd.getPremiumCurrencyWallet)();
          null !== xw && xw.ungiftable > 0 && ww() && Zm(xw)
        }((() => Hd.current))) : Dd.current = !1
      }), [Cd, md]);
      const Yd = "self" === vd,
        td = am(Kw, Kw && Yd && "board" === tw.kind),
        cd = (0, od.jsx)(gm, {
          show: Kw,
          onHomepage: Nw,
          onPackPage: "pack" === tw.kind
        });
      if (!Kw || !Ww) return kw && Qw(!1), (0, od.jsx)(od.Fragment, {
        children: cd
      });
      const Md = Dw > bw,
        nd = Md && bw <= 700,
        Vd = !nd && Dw <= 420,
        Id = "gift" === vd ? (0, JH.k)(Hw.recipient) : null,
        Nd = null !== Jw,
        Pd = "gift" === vd ? {
          name: Id,
          cosmetics: Hw.recipientCosmetics,
          gift: !0
        } : {
          name: Cw && Ow.getPlayerName() || null,
          cosmetics: Ow.getPlayerCosmetics(),
          gift: !1
        };

      function yd(ww, dw) {
        (0, hw.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${dw?"gift":"self"}:${ww}`
        }), dw && (Hw.recordGift(dw.name, ww), Ed(dw))
      }

      function Ed(ww) {
        (0, pH.f)({
          name: ww.name,
          cosmetics: ww.cosmetics
        }), nw(Xm), aw((dw => {
          var xw;
          return {
            name: ww.name,
            seq: (null !== (xw = null === dw || void 0 === dw ? void 0 : dw.seq) && void 0 !== xw ? xw : 0) + 1
          }
        }))
      }
      async function fd(ww) {
        var dw, xw;
        if (Fw.current) return;
        Uw(null), jw(null);
        const sw = "gift" === vd ? {
          name: (0, JH.k)(Hw.recipient),
          cosmetics: Hw.recipientCosmetics
        } : null;
        if (sw && !sw.name) return void wd();
        const Kw = "superRank" === ww ? (0, Jd.t)(Date.now()).id : (0, VH.c)(ww),
          ow = (0, xx.i)();
        Fw.current = !0;
        const vw = "superRank" !== ww || (0, NH.b)();
        if (!0 !== vw) {
          pw(ww);
          const dw = Bw.current,
            xw = await vw;
          if (pw(null), !xw || Bw.current !== dw) return void(Fw.current = !1)
        }
        const Ow = await (0, EH.j)(Kw, null !== (dw = null === sw || void 0 === sw ? void 0 : sw.name) && void 0 !== dw ? dw : null, bd.c, ow);
        if (Fw.current = !1, !Ow) return;
        pw(ww);
        const Ww = await hd.premiumCurrencyWalletStore.purchase(Kw, null !== (xw = null === sw || void 0 === sw ? void 0 : sw.name) && void 0 !== xw ? xw : null, Ow, ow);
        if (pw(null), Ww) return Ww === IH.d.rankTierNotSold && (0, Zd.c)(Kw), void Uw(Ww);
        yd(ww, sw), sw ? (0, fH.i)(Ow) : (0, bm.e)(Kw)
      }
      const pd = Yx()("Store", {
        StoreGift: "gift" === vd,
        StorePortrait: nd,
        StoreCompact: Vd
      });
      let Td = null;
      if ("pack" === tw.kind) {
        const ww = tw.pack,
          dw = Od.packs.find((dw => dw.pack === ww)),
          xw = "error" === Hw.recipient.status ? Hw.recipient.error : null,
          sw = null !== Tw && void 0 !== Tw ? Tw : xw;
        Td = (0, od.jsx)(Xw.c, {
          ref: lw,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, od.jsx)(yH.d, {
            pack: ww,
            onBack: () => {
              nw(Xm)
            },
            onPurchased: () => {
              yd(ww, null)
            },
            giftCta: dw && (0, od.jsx)(QH.j, {
              state: "gift" === vd ? dw.state : "needsRecipient",
              item: ww,
              price: (Ud = ww, "superRank" === Ud ? (0, Jd.t)(Date.now()).price : (0, VH.g)(Ud)),
              busy: Nd,
              onAct: () => {
                fd(ww)
              },
              onNeedRecipient: () => {
                Rw.current ? Rw.current.focus() : zw.current ? zw.current.open() : (nw(Xm), wd())
              },
              highlight: Aw === ww
            }),
            giftNote: sw && vw(sw),
            recipientInput: (0, od.jsx)(kH, {
              giftRecipient: Hw,
              selfName: Cw ? Ow.getPlayerName() : "",
              inputRef: Rw,
              pickerRef: zw
            }),
            onBuyForYourself: Hw.clear,
            ownedPacks: Kd,
            startAsGift: "gift" === vd,
            highlightCta: Aw === ww
          }, ww)
        })
      }
      var Ud;
      "superRank" === tw.kind && null !== Od.superRank && (Td = (0, od.jsx)(Xw.c, {
        ref: lw,
        className: Yx()(pd, "StoreDetailView"),
        clearFoot: !0,
        children: (0, od.jsx)(Sm, {
          state: Od.superRank.state,
          daysLeft: Od.superRankDaysLeft,
          wearer: Pd,
          mode: vd,
          giftName: Id,
          busy: Nd,
          highlight: "superRank" === Aw,
          purchaseError: Tw,
          onBack: () => {
            nw(Xm)
          },
          onChooseRecipient: () => {
            nw(Xm), wd()
          },
          onAct: () => {
            fd("superRank")
          }
        })
      }));
      const Ad = null === Td;
      if (Ad && !kw && Qw(!0), !Ad && !kw) return (0, od.jsxs)(od.Fragment, {
        children: [cd, Td]
      });
      const jd = (0, od.jsx)(qH.e, {
        selfName: Cw ? Ow.getPlayerName() : "",
        giftRecipient: Hw,
        suggestionsVersion: null !== (dw = null === iw || void 0 === iw ? void 0 : iw.seq) && void 0 !== dw ? dw : 0,
        pulseSignal: Ad ? yw : 0,
        focusedSignalRef: fw,
        disabled: Nd || !Cw,
        self: Pw ? "menu" : "radio",
        onAskForName: wd
      });
      return (0, od.jsxs)(od.Fragment, {
        children: [cd, Td, (0, od.jsx)(Xw.c, {
          className: pd,
          style: Ad ? void 0 : Bm,
          children: (0, od.jsxs)("div", {
            ref: rw,
            className: "StoreScroller",
            onScroll: ww => {
              Ad && (Gw.current = ww.currentTarget.scrollTop)
            },
            children: [(Md || Yw) && jd, !Md && !Yw && Ad && (0, od.jsx)(Zw.h, {
              children: (0, od.jsx)("div", {
                className: Yx()("StoreBarControls", {
                  StoreCompact: Vd
                }),
                children: jd
              })
            }), iw && (0, od.jsxs)(cx.e, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              "data-click-sound": "on",
              onClick: () => {
                aw(null)
              },
              children: [(0, od.jsx)(PH.b, {
                showSignal: iw.seq
              }), JH.e, " ", vw("store:giftSent", {
                name: iw.name
              })]
            }, iw.seq), !iw && Tw && (0, od.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: vw(Tw)
            }), Yd && td.claimFailed, (0, od.jsx)(gb, {
              layout: Od,
              hidden: !Ad,
              mountAtOnce: null !== ew.current,
              bundleGift: "gift" === vd ? {
                recipientName: Id,
                lookingUp: "pending" === Hw.recipient.status,
                busy: Nd,
                onNeedRecipient: wd,
                onSent: ww => {
                  (0, hw.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), Ed({
                    name: ww,
                    cosmetics: Hw.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, JH.u)(sd),
              busy: Nd,
              highlightItem: Aw,
              onOpen: function(ww) {
                (0, hw.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: ww
                }), nw((0, xx.h)(ww))
              },
              onAct: fd,
              onNeedRecipient: wd,
              dailyDropTile: Yd && td.tile,
              rankWearer: Pd,
              portrait: nd,
              memberCoresShown: "self" === vd && Nw,
              dealPackCount: null !== (xw = null === dd || void 0 === dd ? void 0 : dd.packs.length) && void 0 !== xw ? xw : 0,
              dealBanner: "self" === vd && null !== dd && (0, od.jsx)(em, {
                view: dd,
                highlight: Aw,
                scrollSignal: qw,
                onScrolledIntoView: () => {
                  uw(0)
                }
              })
            }), td.reveal]
          })
        })]
      })
    }));
    var dD = xw(13417),
      xD = xw(6302),
      sD = xw(7071),
      KD = xw(6488);
    var oD = xw(3307),
      vD = xw(3854),
      OD = xw(1912),
      WD = xw(6089),
      SD = xw(4031),
      CD = xw(4019);

    function HD(ww) {
      let {
        children: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)();
      return (0, od.jsxs)(SD.b, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, od.jsx)(CD.d, {
          label: (0, od.jsxs)(od.Fragment, {
            children: [(0, od.jsx)(Lw.b, {
              name: "user-group"
            }), " ", xw("socialBar:party")]
          })
        }), (0, od.jsx)(WD.d, {}), dw]
      })
    }
    var bD = xw(6205),
      mD = xw(4008),
      DD = xw(6218),
      YD = xw(4025),
      tD = xw(3994),
      cD = xw(3430),
      MD = xw(4931),
      nD = xw(3269),
      VD = xw(3344),
      ID = xw(2882),
      ND = xw(6194),
      PD = xw(6187),
      yD = xw(4053),
      ED = xw(1323),
      fD = xw(3985),
      JD = xw(4044),
      pD = xw(3977);

    function TD() {
      var ww;
      const {
        t: dw
      } = (0, Sw.I)(), xw = (0, Pd.h)(), {
        conversations: sw = [],
        canStart: Kw = !1
      } = null !== (ww = (0, fD.h)()) && void 0 !== ww ? ww : {};
      if (0 === sw.length && !Kw || null !== xw) return null;
      const ow = sw.filter((ww => {
        let {
          isUnread: dw
        } = ww;
        return dw
      })).length;
      return (0, od.jsxs)(SD.b, {
        className: "SocialMenuBox SocialMenuMessages",
        children: [(0, od.jsx)(CD.d, {
          label: (0, od.jsxs)(od.Fragment, {
            children: [(0, od.jsx)(Lw.b, {
              name: "comment-dots"
            }), " ", dw("conversation:messages")]
          }),
          meta: ow > 0 ? (0, od.jsx)(CD.c, {
            count: ow
          }) : void 0
        }), sw.slice(0, 3).map((ww => (0, od.jsx)(JD.d, {
          conversation: ww,
          analyticsValue: "social_menu",
          onClick: () => {
            (0, pD.c)({
              kind: "conversation",
              id: ww.id
            })
          }
        }, ww.id))), (0, od.jsx)(Bw.Y, {
          className: "SmallTextLight",
          onClick: () => {
            (0, pD.c)({
              kind: "list"
            })
          },
          children: dw("conversation:openMessages")
        })]
      })
    }

    function UD(ww) {
      Ox.c.removeFriendFromState(ww)
    }

    function iD(ww) {
      let {
        friends: dw,
        loading: xw,
        followsLeader: sw,
        showHiddenLocationWarning: Kw
      } = ww;
      const {
        t: vw
      } = (0, Sw.I)(), {
        userContext: Ow
      } = (0, ow.b)();
      return (0, od.jsxs)(SD.b, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, od.jsx)(CD.d, {
          label: (0, od.jsxs)(od.Fragment, {
            children: [(0, od.jsx)(Lw.b, {
              name: ID.e
            }), " ", vw("socialBar:friends")]
          }),
          meta: (0, od.jsxs)(od.Fragment, {
            children: [(0, od.jsx)(CD.c, {
              count: dw.length
            }), dw.length >= (0, Ud.b)(Ow.getPlayerRanks()) && (0, od.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: vw("socialBar:limitReached")
            })]
          })
        }), Kw && (0, od.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, od.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, od.jsx)(Lw.b, {
              name: "info-circle"
            })
          }), (0, od.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: vw("socialBar:locationIsHidden")
          })]
        }), xw && (0, od.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, od.jsx)(dd.b, {})
        }), !xw && 0 === dw.length && (0, od.jsx)(YD.d, {
          icon: "user-plus",
          children: vw("socialBar:noFriends")
        }), !xw && dw.length > 0 && (0, od.jsx)("div", {
          className: "PlayerRows",
          children: (0, od.jsx)(sW.d, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [dw],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: dw.map(((ww, xw) => (0, od.jsx)(mD.h, {
              playerSocialPreview: ww,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: UD,
              zIndex: dw.length - xw,
              children: (0, od.jsx)(mD.e, {
                friend: ww,
                followsLeader: sw,
                analyticsSurface: "social_menu"
              })
            }, `${ww.name}_${ww.isError}`)))
          })
        })]
      })
    }
    var aD = xw(6171);

    function AD(ww) {
      let {
        show: dw
      } = ww;
      return dw ? (0, od.jsx)(jD, {}) : null
    }

    function jD() {
      const {
        t: ww
      } = (0, Sw.I)(), {
        followsLeader: dw,
        partyInformation: xw
      } = (0, oD.m)(), {
        loading: Kw,
        friends: ow,
        requests: vw,
        invites: Ow,
        sameNetwork: Ww
      } = (0, Ox.i)(), {
        hideSocialLocationFrom: Cw
      } = (0, mw.o)(["hideSocialLocationFrom"]), Hw = ED.o && (0, Ud.o)(Cw), [bw, Dw] = (0, sw.useState)(yD.k);
      (0, sw.useEffect)((() => {
        (0, yD.d)()
      }), []);
      const Yw = (0, vD.d)(),
        tw = vw.map((ww => ww.name)),
        {
          state: Mw,
          recentRequesters: nw
        } = (0, cD.j)(),
        Vw = new Map([...("loaded" === Mw.status ? Mw.recentPlayers : []).map((ww => [ww.preview.name, ww])), ...nw.map((ww => [ww.name, ww]))]);
      return (0, od.jsx)(Xw.c, {
        children: (0, od.jsx)("div", {
          className: "SocialMenu",
          ref: Yw,
          children: (0, od.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, od.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, od.jsx)(HD, {
                children: !(0, aD.b)() && (0, od.jsx)(bD.e, {
                  title: ww("socialBar:inviteFriendsToParty"),
                  players: (0, bD.k)(ow, xw),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, od.jsxs)(SD.b, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, od.jsx)(CD.d, {
                  label: (0, od.jsxs)(od.Fragment, {
                    children: [(0, od.jsx)(Lw.b, {
                      name: "user-plus"
                    }), " ", ww("socialBar:addFriend")]
                  })
                }), (0, od.jsx)(PD.b, {
                  analyticsValue: "social_menu"
                }), (0, od.jsx)(ND.d, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), (0, od.jsx)(TD, {}), Ow.length > 0 && (0, od.jsxs)(SD.b, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, od.jsx)(CD.d, {
                  label: (0, od.jsxs)(od.Fragment, {
                    children: [(0, od.jsx)(Lw.b, {
                      name: "bell"
                    }), " ", ww("socialBar:invites")]
                  }),
                  meta: (0, od.jsx)(CD.c, {
                    count: Ow.length
                  })
                }), Ow.map((dw => (0, od.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, od.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, od.jsx)(MD.e, {
                      invite: dw
                    })
                  }), (0, od.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, od.jsx)(MD.g, {
                      invite: dw
                    })
                  }), (0, od.jsx)(Bw.m, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, nD.i)(dw)
                    },
                    analyticsClick: (0, nD.l)(dw, !0, "social_menu"),
                    children: "playRequest" === dw.destination.kind ? ww("general:accept") : ww("general:join")
                  }), (0, od.jsx)(OD.g, {
                    tooltipInner: (0, od.jsx)(od.Fragment, {
                      children: ww("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, od.jsx)(Bw.h, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === bw || void 0 === bw ? void 0 : bw.kind) && bw.inviteId === dw.id,
                      onClick: () => {
                        Ox.c.declineInvite(dw.id)
                      },
                      analyticsClick: (0, nD.l)(dw, !1, "social_menu"),
                      children: (0, od.jsx)(Lw.b, {
                        name: "xmark"
                      })
                    })
                  })]
                }, dw.id)))]
              }), (0, od.jsxs)(SD.b, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, od.jsx)(CD.d, {
                  label: (0, od.jsxs)(od.Fragment, {
                    children: [(0, od.jsx)(Lw.b, {
                      name: ID.h
                    }), " ", ww("socialBar:requests")]
                  }),
                  meta: (0, od.jsxs)(od.Fragment, {
                    children: [(0, od.jsx)(CD.c, {
                      count: vw.length
                    }), vw.length === Ud.u && (0, od.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: ww("socialBar:limitReached")
                    })]
                  })
                }), Kw && (0, od.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, od.jsx)(dd.b, {})
                }), !Kw && 0 === vw.length && (0, od.jsx)(YD.d, {
                  icon: "user-check",
                  children: ww("socialBar:noFriendRequests")
                }), !Kw && vw.length > 0 && (0, od.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, od.jsx)(sW.d, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [vw],
                    children: vw.map(((dw, xw) => {
                      const sw = Vw.get(dw.name);
                      return (0, od.jsxs)(mD.h, {
                        playerSocialPreview: dw,
                        zIndex: vw.length - xw,
                        padDefaultFocus: (0, yD.h)(bw, dw.name, xw),
                        status: sw && (0, od.jsx)(tD.c, {
                          gameNameWithVariation: sw.gameNameWithVariation,
                          isPrivateLobby: sw.isPrivateLobby
                        }),
                        children: [(0, od.jsx)(OD.g, {
                          tooltipInner: (0, od.jsx)(od.Fragment, {
                            children: ww("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, od.jsx)(Bw.f, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              Dw((0, yD.e)(tw, xw)), (0, VD.h)(dw.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, od.jsx)(Lw.b, {
                              name: "check"
                            })
                          })
                        }), (0, od.jsx)(OD.g, {
                          tooltipInner: (0, od.jsx)(od.Fragment, {
                            children: ww("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, od.jsx)(Bw.h, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              Dw((0, yD.e)(tw, xw)), (0, VD.h)(dw.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, od.jsx)(Lw.b, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${dw.name}_${dw.isError}`)
                    }))
                  })
                })]
              }), (0, od.jsx)(tD.h, {}), ED.o && !Kw && Ww.length > 0 && (0, od.jsxs)(SD.b, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, od.jsx)(CD.d, {
                  label: (0, od.jsxs)(od.Fragment, {
                    children: [(0, od.jsx)(Lw.b, {
                      name: "wifi"
                    }), " ", ww("socialBar:sameNetwork")]
                  }),
                  meta: (0, od.jsx)(CD.c, {
                    count: Ww.length
                  })
                }), (0, od.jsx)(DD.e, {
                  players: Ww,
                  friends: ow,
                  followsLeader: dw
                })]
              })]
            }), (0, od.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, od.jsx)(iD, {
                friends: ow,
                loading: Kw,
                followsLeader: dw,
                showHiddenLocationWarning: Hw
              })
            })]
          })
        })
      })
    }
    var hD = xw(5312),
      qD = xw(4061),
      uD = xw(5282),
      rD = xw(2202),
      lD = xw(5266);
    let kD = null,
      QD = 0;
    var RD = xw(40047),
      zD = xw(1232),
      eD = xw(5865);

    function GD(ww) {
      let {
        count: dw,
        claiming: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return 0 === dw ? null : (0, od.jsx)(Bw.m, {
        className: "SeasonPassClaimAllButton",
        loading: xw,
        onClick: () => {
          Xv.d.claimAll().catch((ww => {
            console.error("Failed to claim all season pass rewards", ww)
          }))
        },
        children: sw("seasonPass:claimAll", {
          count: dw
        })
      })
    }

    function FD(ww) {
      let {
        view: dw,
        claiming: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)(), {
        userContext: Kw
      } = (0, ow.b)(), {
        config: vw,
        state: Ow,
        tier: Ww,
        xpIntoTier: Cw,
        xpForNextTier: Hw,
        placeholder: bw
      } = dw, mw = Date.now(), Dw = (0, uD.s)(dw, mw), Yw = Ww >= vw.tierCount, tw = !bw && Dw && !Yw && Hw > 0, Mw = Hw > 0 && !Yw ? Math.min(100, Cw / Hw * 100) : 100, nw = (0, uD.l)(dw, mw);
      return (0, od.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, od.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, od.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, od.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: sw("seasonPass:titleSeason", {
                season: (0, Cb.H)(sw, Ow.seasonId)
              })
            }), (0, od.jsx)(OD.e, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, od.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, od.jsx)("li", {
                  children: sw("seasonPass:infoEarnXp", {
                    xp: RD.c
                  })
                }), (0, od.jsx)("li", {
                  children: sw("seasonPass:infoTiers", {
                    xp: vw.xpPerTier,
                    tiers: vw.tierCount
                  })
                }), (0, od.jsx)("li", {
                  children: sw("seasonPass:infoTracks")
                }), (0, od.jsx)("li", {
                  children: sw("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, od.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, od.jsx)(Lw.b, {
              name: "hourglass"
            }), " ", Dw ? sw("seasonPass:endsIn", {
              time: (0, eD.c)((dw.endsAtMs - mw) / 6e4)
            }) : (0, Cb.d)(dw.claimEndsAtMs, sw, mw)]
          })]
        }), (0, od.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, od.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, od.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: sw("seasonPass:tier"),
              "aria-label": bw ? void 0 : `${sw("seasonPass:tier")} ${Ww}`,
              children: !bw && Ww
            }), (0, od.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": bw ? void 0 : Math.round(Mw),
              "aria-busy": bw,
              children: [(0, od.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Mw}%`
                }
              }), (0, od.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!bw && Yw && sw("seasonPass:passComplete"), tw && sw("seasonPass:xpProgress", {
                  xp: Cw,
                  xpForNextTier: Hw
                })]
              })]
            }), tw && (0, od.jsxs)(od.Fragment, {
              children: [(0, od.jsx)(Lw.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, od.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Ww + 1
              })]
            })]
          }), (0, od.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [Dw && !Yw && nw && (0, od.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, od.jsx)(Lw.b, {
                name: "angles-up"
              }), " ", sw("seasonPass:xpBoostActive", {
                multiplier: nw.multiplier,
                time: (0, eD.c)(Math.ceil((nw.endsAtMs - mw) / 6e4))
              })]
            }), Dw && !Yw && !nw && (0, od.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: sw("seasonPass:playToEarn")
            }), Kw.type === zD.d.ANONYMOUS && (0, od.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: sw("seasonPass:logInToKeep")
            })]
          })]
        }), (0, od.jsx)(GD, {
          count: dw.claimable.length,
          claiming: xw
        })]
      })
    }
    var ZD = xw(5894),
      XD = xw(5735),
      BD = xw(40050),
      LD = xw(40062),
      gD = xw(40059);

    function wY(ww) {
      let {
        view: dw
      } = ww;
      const {
        t: xw,
        selectedLanguage: Kw
      } = (0, Sw.I)(), {
        config: ow,
        state: vw
      } = dw, Ow = ow.tierCount, Ww = (0, uD.s)(dw) ? (0, hD.j)(ow, vw.xp, Ow) : null, [Cw, Hw] = (0, sw.useState)(null), bw = (0, sw.useRef)(!0);
      if ((0, sw.useEffect)((() => (bw.current = !0, () => {
          bw.current = !1
        })), []), null === Ww && null === Cw) return null;
      return (0, od.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, od.jsx)(OD.g, {
          tooltipInner: (0, od.jsx)("div", {
            className: "CircleInfoTooltip",
            children: xw(vw.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, od.jsx)(Bw.m, {
            loading: null !== Cw,
            onClick: () => {
              null !== Ww && null === Cw && (async ww => {
                const dw = (0, hD.h)(ow, {
                  tier: Ow,
                  track: vw.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, gD.e)(xw, Kw.code, dw, Ow, ww)) return;
                Hw(ww);
                const sw = await (0, gD.i)(Ow, ww);
                bw.current && Hw(null), null !== sw && as.f.showMessage({
                  translationKey: sw
                })
              })(Ww)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${Ow}:${Ww}`
            },
            children: (0, od.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [xw("seasonPass:unlockAll"), (0, od.jsx)("span", {
                children: "\xb7"
              }), (0, od.jsx)(Ux.i, {
                amount: null !== Ww && void 0 !== Ww ? Ww : Cw
              })]
            })
          })
        })
      })
    }
    var dY = xw(40069),
      xY = xw(5953),
      sY = xw(39689),
      KY = xw(7779);
    const oY = {
      display: "none"
    };

    function vY(ww) {
      const [dw, xw] = (0, sw.useState)({
        show: ww,
        key: 0,
        hiddenKeys: []
      });
      dw.show !== ww && xw(ww ? {
        ...dw,
        show: ww
      } : {
        show: ww,
        key: dw.key + 1,
        hiddenKeys: [...dw.hiddenKeys, dw.key]
      });
      const Kw = dw.hiddenKeys.length > 0;
      return (0, sw.useEffect)((() => {
        if (Kw) return (0, sC.e)((() => {
          xw((ww => ({
            ...ww,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [Kw]), ww ? {
        keys: [...dw.hiddenKeys, dw.key],
        shownKey: dw.key
      } : {
        keys: dw.hiddenKeys,
        shownKey: null
      }
    }
    const OY = {
        left: 1,
        right: 1
      },
      WY = {
        left: 0,
        right: 0
      };

    function SY(ww) {
      var dw, xw;
      let {
        view: Kw,
        claimingKeys: vw,
        hyperWaitingCount: Ow,
        onClaim: Ww,
        hidden: Cw = !1
      } = ww;
      const {
        t: Hw
      } = (0, Sw.I)(), bw = (0, sw.useRef)(null), mw = (0, sw.useRef)(null);
      (0, Hb.e)(mw);
      const {
        config: Dw,
        tier: Yw,
        xpIntoTier: tw,
        xpForNextTier: Mw,
        state: nw
      } = Kw, Vw = (0, ow.b)().userContext.getOwnedCosmeticPacks(), Iw = (0, uD.s)(Kw), Nw = (0, LD.k)(nw.hasHyperRank, Iw), Pw = (0, sw.useRef)(!1);
      (0, sw.useLayoutEffect)((() => {
        Kw.placeholder || (Pw.current = !1)
      }), [Kw.placeholder]);
      const yw = null !== (dw = null === (xw = Kw.claimable[0]) || void 0 === xw ? void 0 : xw.tier) && void 0 !== dw ? dw : Math.min(Yw + 1, Dw.tierCount),
        {
          drawn: Ew,
          allDrawn: fw,
          show: Jw,
          showAll: pw
        } = (0, KY.j)(Dw.tierCount, CY, Cw),
        Tw = (0, sw.useRef)(null);
      (0, sw.useLayoutEffect)((() => {
        const ww = bw.current;
        if (!Pw.current) {
          const dw = ww.querySelector(`[data-tier="${yw}"]`).getBoundingClientRect(),
            xw = ww.getBoundingClientRect();
          ww.scrollLeft += dw.left - xw.left - .3 * ww.clientWidth, ww.scrollTop += dw.top - xw.top - .3 * ww.clientHeight, Tw.current = {
            left: ww.scrollLeft,
            top: ww.scrollTop
          }
        }
        fw || Jw((0, KY.c)(ww, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [yw, Kw.placeholder]), (0, sw.useLayoutEffect)((() => {
        if (fw) return;
        const ww = bw.current;
        return (0, KY.g)(ww, (() => {
          Jw((0, KY.c)(ww, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [fw, Jw]), (0, sY.c)(bw, {
        onWheel: () => {
          Pw.current = !0
        }
      });
      const Uw = (0, xY.e)(),
        iw = Mw > 0 ? tw / Mw : 1;
      return (0, od.jsxs)("div", {
        className: Yx()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !nw.hasHyperRank
        }),
        style: Cw ? oY : void 0,
        children: [(0, od.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, od.jsxs)("div", {
            className: Yx()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !nw.hasHyperRank || Nw
            }),
            ref: mw,
            children: [(0, od.jsx)(XD.b, {
              track: "hyper",
              name: Hw("seasonPass:hyperTrack"),
              locked: !nw.hasHyperRank
            }), (0, od.jsx)(LD.e, {
              waitingCount: Ow,
              hasHyperRank: nw.hasHyperRank,
              accruing: Iw
            })]
          }), (0, od.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, od.jsx)(XD.b, {
              track: "free",
              name: Hw("seasonPass:freeTrack")
            })
          })]
        }), (0, od.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: bw,
          ...Uw,
          onPointerDown: ww => {
            Pw.current = !0, Uw.onPointerDown(ww)
          },
          onScroll: ww => {
            const dw = Tw.current,
              {
                scrollLeft: xw,
                scrollTop: sw
              } = ww.currentTarget;
            fw || (null === dw || void 0 === dw ? void 0 : dw.left) === xw && dw.top === sw || pw()
          },
          children: (0, od.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Dw.tiers.map((ww => {
              const dw = ww.tier,
                xw = function(ww, dw, xw) {
                  if (ww <= dw) return "reached";
                  return xw && ww === dw + 1 ? "earning" : "locked"
                }(dw, Yw, Iw),
                sw = "earning" === xw,
                ow = dw === Dw.tierCount,
                Ow = function(ww, dw, xw, sw, Kw) {
                  const ow = Math.max(0, Math.min(1, Kw));
                  if (ww < dw) return OY;
                  const vw = sw && dw < xw;
                  return ww === dw ? vw ? {
                    left: 1,
                    right: Math.min(1, 2 * ow)
                  } : OY : vw && ww === dw + 1 ? {
                    left: 0 === dw ? ow : Math.max(0, 2 * ow - 1),
                    right: 0
                  } : WY
                }(dw, Yw, Dw.tierCount, Iw, iw);
              return (0, od.jsx)(HY, {
                tierRewards: ww,
                final: ow,
                drawTiles: ow || dw >= Ew.from && dw <= Ew.to,
                nodeState: xw,
                roadFillLeft: Ow.left,
                roadFillRight: Ow.right,
                progress: sw ? iw : 0,
                freeState: Kw.tileState({
                  tier: dw,
                  track: "free"
                }),
                hyperState: Kw.tileState({
                  tier: dw,
                  track: "hyper"
                }),
                freeClaiming: vw.has((0, uD.v)({
                  tier: dw,
                  track: "free"
                })),
                hyperClaiming: vw.has((0, uD.v)({
                  tier: dw,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, Cb.i)(Dw, {
                  tier: dw,
                  track: "free"
                }, Vw),
                hyperOwnedSuperGems: (0, Cb.i)(Dw, {
                  tier: dw,
                  track: "hyper"
                }, Vw),
                hasHyperRank: nw.hasHyperRank,
                onClaim: Ww
              }, dw)
            })), !Kw.placeholder && (0, od.jsx)(wY, {
              view: Kw
            })]
          })
        })]
      })
    }
    const CY = 2;
    const HY = (0, sw.memo)((function(ww) {
      let {
        tierRewards: dw,
        final: xw,
        drawTiles: sw,
        nodeState: Kw,
        roadFillLeft: ow,
        roadFillRight: vw,
        progress: Ow,
        freeState: Ww,
        hyperState: Sw,
        freeClaiming: Cw,
        hyperClaiming: Hw,
        freeOwnedSuperGems: bw,
        hyperOwnedSuperGems: mw,
        hasHyperRank: Dw,
        onClaim: Yw
      } = ww;
      const {
        tier: tw
      } = dw;
      return (0, od.jsxs)("div", {
        className: Yx()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: xw
        }),
        "data-tier": tw,
        children: [(0, od.jsx)(DY, {
          tier: tw,
          track: "hyper",
          reward: sw ? dw.hyper : null,
          tileState: Sw,
          claiming: Hw,
          ownedSuperGems: mw,
          hyperMark: mY(Dw, Sw),
          final: xw,
          onClaim: Yw
        }), (0, od.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, od.jsx)(bY, {
            side: "left",
            fill: ow
          }), (0, od.jsx)(bY, {
            side: "right",
            fill: vw
          }), (0, od.jsx)(dY.c, {
            tier: tw,
            state: Kw,
            progress: Ow
          })]
        }), (0, od.jsx)(DY, {
          tier: tw,
          track: "free",
          reward: sw ? dw.free : null,
          tileState: Ww,
          claiming: Cw,
          ownedSuperGems: bw,
          hyperMark: null,
          final: xw,
          onClaim: Yw
        })]
      })
    }));

    function bY(ww) {
      let {
        side: dw,
        fill: xw
      } = ww;
      return (0, od.jsx)("span", {
        className: Yx()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === dw,
          SeasonPassTrackRoadRight: "right" === dw,
          SeasonPassTrackRoadFilled: xw >= 1
        }),
        children: xw > 0 && xw < 1 && (0, od.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": xw
          }
        })
      })
    }

    function mY(ww, dw) {
      return ww ? null : "claimed" === dw ? "bolt" : "padlock"
    }

    function DY(ww) {
      let {
        tier: dw,
        track: xw,
        reward: sw,
        tileState: Kw,
        claiming: ow,
        ownedSuperGems: vw,
        hyperMark: Ow,
        final: Ww,
        onClaim: Cw
      } = ww;
      const {
        t: Hw
      } = (0, Sw.I)();
      return sw ? (0, od.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${xw}`,
        children: (0, od.jsx)(ZD.i, {
          reward: sw,
          tileState: Kw,
          track: xw,
          size: "large",
          onClaim: () => {
            Cw({
              tier: dw,
              track: xw
            })
          },
          claiming: ow,
          hyperMark: Ow,
          ownedSuperGems: vw,
          onPreview: () => {
            (0, BD.l)(sw, {
              tier: dw,
              track: xw
            })
          },
          children: Ww && (0, od.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: Hw("seasonPass:finalReward")
          })
        })
      }) : (0, od.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${xw}`
      })
    }
    var YY = xw(5318),
      tY = (xw(40077), xw(7751)),
      cY = xw(5703);

    function MY(ww, dw) {
      return null === ww ? {
        name: dw("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : nY(ww)
    }

    function nY(ww) {
      var dw;
      return {
        name: null !== (dw = nH.b[ww].displayName) && void 0 !== dw ? dw : ww,
        previewUrl: (0, cY.e)(ww)
      }
    }

    function VY(ww) {
      let {
        className: dw,
        onBeforeOpen: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return (0, Kx.usePurchasesAllowed)() ? (0, od.jsxs)(Bw.m, {
        className: dw,
        onClick: () => {
          null === xw || void 0 === xw || xw(), (0, xx.t)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, od.jsx)(Lw.b, {
          name: "gift"
        }), " ", sw("store:sendGift")]
      }) : null
    }

    function IY(ww, dw, xw) {
      let sw = null;
      return null !== xw && (sw = xw.unlocked[dw] ? 0 : ww.superGems - xw.superGems), {
        pack: ww.pack,
        earnedBy: (0, od.jsx)(Ux.i, {
          amount: ww.superGems
        }),
        toGo: sw
      }
    }

    function NY(ww, dw) {
      (0, BD.h)((0, od.jsx)(PY, {
        prize: ww,
        accruing: dw
      }))
    }

    function PY(ww) {
      let {
        prize: {
          pack: dw,
          earnedBy: xw,
          toGo: Kw,
          topPlaces: ow
        },
        accruing: vw
      } = ww;
      const {
        t: Ow
      } = (0, Sw.I)(), Ww = null !== (0, Xv.f)() && vw, Cw = MY(dw, Ow), Hw = (0, sw.useMemo)((() => null === dw ? null : (0, Cb.l)(dw)), [dw]), bw = function(ww, dw, xw) {
        if (null === dw) return null;
        if (0 === dw) return ww("seasonPass:giftingUnlocked");
        return xw ? ww("seasonPass:giftingPreviewLocked", {
          superGems: dw.toLocaleString()
        }) : ww("seasonPass:seasonOver")
      }(Ow, Kw, Ww);
      return (0, od.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, od.jsx)(um.d, {
          children: Cw.name
        }), (0, od.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, od.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: xw
          }), (0, od.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, od.jsx)(Lw.b, {
              name: "gift"
            }), Ow("seasonPass:giftingTab")]
          })]
        }), (0, od.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== Hw && (0, od.jsx)(BD.c, {
            outfit: Hw
          }), null === Hw && (0, od.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, od.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== Cw.previewUrl && (0, od.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: Cw.previewUrl,
                alt: "",
                draggable: !1
              }), null === Cw.previewUrl && (0, od.jsx)(Lw.b, {
                name: "crown"
              })]
            })
          })]
        }), null === dw && (0, od.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: Ow(Ww ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
        }), null !== dw && void 0 !== ow && (0, od.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, od.jsx)(Yb.d, {
            tier: nH.b[dw].tier
          }), Ow(Ww ? "seasonPass:giftingTopPrizeText" : "seasonPass:giftingTopPrizeOverText", {
            places: ow
          })]
        }), null !== bw && (0, od.jsxs)("div", {
          className: Yx()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Kw
          }),
          children: [(0, od.jsx)(Lw.b, {
            name: 0 === Kw ? "check" : "lock"
          }), bw]
        }), 0 !== Kw && Ww && (0, od.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, od.jsx)(VY, {
            onBeforeOpen: BD.e
          })
        })]
      })
    }
    var yY = xw(6051);

    function EY(ww) {
      let {
        config: dw,
        own: xw,
        accruing: sw,
        endsAtMs: Kw
      } = ww;
      const {
        t: ow,
        selectedLanguage: vw
      } = (0, Sw.I)(), Ow = (0, Kx.usePurchasesAllowed)(), Ww = (0, yY.i)(sw && Ow), Cw = Kw + 1743e5;
      let Hw = ow("seasonPass:giftingExplainerText");
      if (!sw && (0, lD.D)() < Cw + 21e5) {
        const ww = (0, Sw.h)(vw.code, "seasonPass:giftingOverResultsText", Cw, {
          day: "numeric",
          month: "short"
        });
        Hw = ow("seasonPass:giftingOverResultsText", {
          date: ww
        })
      } else sw || (Hw = ow("seasonPass:giftingOverText"));
      return (0, od.jsxs)(cx.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, od.jsxs)("div", {
          children: [(0, od.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, od.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: ow("seasonPass:giftingExplainerTitle")
            }), (0, od.jsx)(OD.e, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, od.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, od.jsx)("li", {
                  children: ow(sw ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
                }), (0, od.jsx)("li", {
                  children: ow("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, od.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: Hw
          })]
        }), (0, od.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [dw.tiers.map(((ww, dw) => (0, od.jsx)(fY, {
            prize: IY(ww, dw, xw),
            accruing: sw
          }, ww.pack))), (0, od.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), dw.topPacks.map(((ww, dw) => {
            let {
              pack: Kw,
              places: vw
            } = ww;
            return (0, od.jsx)(fY, {
              prize: {
                pack: Kw,
                earnedBy: ow("seasonPass:giftingTopPlaces", {
                  places: vw
                }),
                toGo: null !== xw && void 0 !== xw && xw.topPacksOwned[dw] ? 0 : null,
                topPlaces: vw
              },
              accruing: sw
            }, Kw)
          })), (0, od.jsx)(fY, {
            prize: {
              pack: null,
              earnedBy: ow("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: sw
          })]
        }), sw && (0, od.jsx)(VY, {
          className: "SeasonGiftingExplainerCta"
        }), Ww && (0, od.jsx)(yY.e, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function fY(ww) {
      let {
        prize: dw,
        accruing: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)(), Kw = MY(dw.pack, sw);
      return (0, od.jsxs)("button", {
        type: "button",
        className: Yx()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === dw.pack
        }),
        onClick: () => {
          NY(dw, xw)
        },
        children: [(0, od.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== Kw.previewUrl && (0, od.jsx)("img", {
            src: Kw.previewUrl,
            alt: "",
            draggable: !1
          }), null === Kw.previewUrl && (0, od.jsx)(Lw.b, {
            name: "crown"
          })]
        }), (0, od.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: Kw.name
        }), (0, od.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: dw.earnedBy
        })]
      })
    }
    xw(40084);
    var JY = xw(4957),
      pY = xw(5310),
      TY = xw(3440);

    function UY(ww) {
      var dw, xw;
      let {
        leaderboard: sw,
        config: Kw,
        accruing: vw
      } = ww;
      const {
        t: Ow
      } = (0, Sw.I)(), Ww = (0, tY.f)(sw), Cw = (0, cY.e)((0, JY.d)(Kw).pack), {
        userContext: Hw
      } = (0, ow.b)(), bw = (0, JY.k)(Kw.tiers, sw.own.superGems, Hw.playerHasRank("developer"), !0 === sw.totalsForAll) ? sw.own.superGems : null, mw = Kw.tiers.length, Dw = void 0 !== sw.around && sw.around.length > 0 ? sw.around : null, Yw = null !== Dw && Dw[0].rank > (null !== (dw = null === (xw = sw.entries.at(-1)) || void 0 === xw ? void 0 : xw.rank) && void 0 !== dw ? dw : 0) + 1;
      return (0, od.jsxs)(cx.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, od.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: Ow("seasonPass:giftingLeaderboard")
        }), 0 === sw.entries.length && (0, od.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: Ow(vw ? "seasonPass:giftingEmpty" : "seasonPass:seasonOver")
        }), sw.entries.length > 0 && (0, od.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: sw.entries.map((ww => (0, od.jsx)(iY, {
            entry: ww,
            totalsForAll: !0 === sw.totalsForAll,
            config: Kw,
            accruing: vw,
            topPackUrl: Cw,
            lastTier: mw
          }, ww.player.name)))
        }), null !== Dw && (0, od.jsxs)("div", {
          className: Yx()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === sw.totalsForAll
          }),
          children: [Yw && (0, od.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, od.jsx)(Lw.b, {
              name: "ellipsis"
            })
          }), (0, od.jsx)("ol", {
            className: Yx()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !Yw
            }),
            role: "list",
            children: Dw.map((ww => (0, od.jsx)(iY, {
              entry: ww,
              totalsForAll: !0 === sw.totalsForAll,
              config: Kw,
              accruing: vw,
              topPackUrl: Cw,
              lastTier: mw
            }, ww.player.name)))
          })]
        }), null === Dw && null !== Ww && (0, od.jsxs)("div", {
          className: Yx()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === sw.totalsForAll
          }),
          children: ["number" === typeof Ww && (0, od.jsxs)(od.Fragment, {
            children: [(0, od.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Ww.toLocaleString()
            }), (0, od.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: Ow("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Ww && (0, od.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Ow("seasonPass:giftingYou")
          }), "unranked" === Ww && (0, od.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: Ow("seasonPass:giftingNotRanked", {
              places: pY.h.toLocaleString()
            })
          }), (0, od.jsx)(jY, {
            superGems: bw,
            lastTier: mw
          })]
        })]
      })
    }

    function iY(ww) {
      let {
        entry: dw,
        totalsForAll: xw,
        config: sw,
        accruing: Kw,
        topPackUrl: ow,
        lastTier: vw
      } = ww;
      const {
        t: Ow
      } = (0, Sw.I)();
      return (0, od.jsxs)("li", {
        className: Yx()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: dw.isOwn,
          SeasonGiftingRowTop: null !== dw.topPlace
        }),
        children: [(0, od.jsx)("span", {
          className: "SeasonGiftingRank",
          children: dw.rank.toLocaleString()
        }), (0, od.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, od.jsx)(TY.d, {
            playerSocialPreview: {
              ...dw.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), xw && (0, od.jsx)(AY, {
          topPlace: dw.topPlace,
          config: sw,
          accruing: Kw
        }), !xw && (0, od.jsxs)(od.Fragment, {
          children: [1 === dw.topPlace && (0, od.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: Ow("seasonPass:giftingWinsCharacter"),
            "aria-label": Ow("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, od.jsx)(Lw.b, {
              name: "crown"
            })
          }), null !== dw.topPlace && null !== ow && (0, od.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: ow,
            alt: Ow("seasonPass:giftingWinsCape"),
            title: Ow("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, od.jsx)(jY, {
          superGems: dw.superGems,
          lastTier: vw
        })]
      })
    }
    const aY = {
      seasonGifting1GiftBot: "robot"
    };

    function AY(ww) {
      let {
        topPlace: dw,
        config: xw,
        accruing: sw
      } = ww;
      const {
        t: Kw
      } = (0, Sw.I)(), vw = (0, ow.b)().userContext.getOwnedCosmeticPacks();
      if (null === dw) return null;
      const Ow = [];
      1 === dw && Ow.push({
        key: "ultra",
        name: Kw("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: Kw("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const Ww = [...xw.topPacks].sort(((ww, dw) => ww.places - dw.places));
      for (const {
          pack: ow,
          places: Sw
        }
        of Ww)
        if (dw <= Sw) {
          var Cw;
          const ww = nY(ow);
          Ow.push({
            key: ow,
            name: ww.name,
            previewUrl: ww.previewUrl,
            icon: null !== (Cw = aY[ow]) && void 0 !== Cw ? Cw : null,
            prize: {
              pack: ow,
              earnedBy: Kw("seasonPass:giftingTopPlaces", {
                places: Sw
              }),
              toGo: vw.includes(ow) ? 0 : null,
              topPlaces: Sw
            }
          })
        } return (0, od.jsx)(od.Fragment, {
        children: Ow.map((ww => {
          let {
            key: dw,
            name: xw,
            previewUrl: Kw,
            icon: ow,
            prize: vw
          } = ww;
          return (0, od.jsxs)("button", {
            type: "button",
            className: Yx()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === ow
            }),
            title: xw,
            "aria-label": xw,
            onClick: () => {
              NY(vw, sw)
            },
            children: [null !== ow && (0, od.jsx)(Lw.b, {
              name: ow
            }), null === ow && null !== Kw && (0, od.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Kw,
              alt: "",
              draggable: !1
            })]
          }, dw)
        }))
      })
    }

    function jY(ww) {
      let {
        superGems: dw,
        lastTier: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return null === dw ? (0, od.jsx)(OD.e, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: sw("seasonPass:giftingTotalsHidden", {
          tier: xw
        })
      }) : (0, od.jsx)(Ux.i, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: dw
      })
    }

    function hY(ww) {
      var dw, xw;
      let {
        config: Kw,
        own: ow,
        accruing: vw
      } = ww;
      const {
        t: Ow
      } = (0, Sw.I)(), Ww = null !== (dw = null === ow || void 0 === ow ? void 0 : ow.superGems) && void 0 !== dw ? dw : 0, Cw = null !== (xw = null === ow || void 0 === ow ? void 0 : ow.unlocked) && void 0 !== xw ? xw : [], Hw = Kw.tiers[Kw.tiers.length - 1], bw = null !== ow && Cw.every(Boolean), mw = Math.min((0, JY.c)(Kw.tiers, Ww), Kw.tiers.length - 1);
      return (0, od.jsxs)(cx.e, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, od.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, od.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: Ow("seasonPass:giftingYourGifts")
          }), bw && vw && (0, od.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Ow("seasonPass:giftingAllUnlocked")
          }), !vw && (0, od.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: Ow("seasonPass:seasonOver")
          })]
        }), null !== ow && (0, od.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": Ow("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": Hw.superGems,
          "aria-valuenow": Math.min(Ww, Hw.superGems),
          "aria-valuetext": Ow("seasonPass:giftingTotalA11y", {
            superGems: Ww.toLocaleString()
          })
        }), (0, od.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: Kw.tiers.map(((ww, dw) => {
            const xw = nY(ww.pack),
              Sw = (0, tY.d)(Kw.tiers, dw, Ww);
            return (0, od.jsxs)(sw.Fragment, {
              children: [(0, od.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, od.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * Sw + "%"
                  }
                }), null !== ow && dw === mw && (0, od.jsx)(cx.e, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": Sw
                  },
                  children: (0, od.jsx)(Ux.i, {
                    amount: Ww
                  })
                })]
              }), (0, od.jsxs)("button", {
                type: "button",
                className: Yx()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: Cw[dw]
                }),
                onClick: () => {
                  NY(IY(ww, dw, ow), vw)
                },
                children: [(0, od.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, od.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: Ow("seasonPass:previewTier", {
                      tier: dw + 1
                    })
                  }), null !== xw.previewUrl && (0, od.jsx)("img", {
                    src: xw.previewUrl,
                    alt: "",
                    draggable: !1
                  }), Cw[dw] && (0, od.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: Ow("seasonPass:giftingUnlocked"),
                    children: (0, od.jsx)(Lw.b, {
                      name: "check"
                    })
                  })]
                }), (0, od.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: xw.name
                }), (0, od.jsx)(Ux.i, {
                  className: "SeasonGiftingRoadAmount",
                  amount: ww.superGems
                })]
              })]
            }, ww.pack)
          }))
        })]
      })
    }

    function qY(ww) {
      let {
        message: dw,
        onRetry: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return (0, od.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, od.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: dw
        }), (0, od.jsx)(Bw.f, {
          className: "SeasonPassScreenRetry",
          onClick: xw,
          children: sw("seasonPass:retry")
        })]
      })
    }
    var uY = xw(7759);

    function rY(ww) {
      let {
        seasonId: dw,
        config: xw,
        accruing: sw,
        endsAtMs: Kw
      } = ww;
      const {
        t: vw
      } = (0, Sw.I)(), {
        state: Ow,
        retry: Ww
      } = (0, uY.d)(dw, !0), Cw = (0, ow.b)().userContext.getOwnedCosmeticPacks(), Hw = "loaded" === Ow.status ? {
        superGems: Ow.leaderboard.own.superGems,
        unlocked: (0, tY.i)(xw.tiers, Ow.leaderboard.own.superGems, Cw),
        topPacksOwned: xw.topPacks.map((ww => {
          let {
            pack: dw
          } = ww;
          return Cw.includes(dw)
        }))
      } : null;
      return (0, od.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, od.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === Ow.status && (0, od.jsxs)(od.Fragment, {
            children: [(0, od.jsx)(hY, {
              config: xw,
              own: null,
              accruing: sw
            }), (0, od.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, od.jsx)(dd.b, {})
            })]
          }), "error" === Ow.status && (0, od.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, od.jsx)(qY, {
              message: vw("seasonPass:errorLoadGifting"),
              onRetry: Ww
            })
          }), "loaded" === Ow.status && null !== Hw && (0, od.jsxs)(od.Fragment, {
            children: [(0, od.jsx)(hY, {
              config: xw,
              own: Hw,
              accruing: sw
            }), (0, od.jsx)(UY, {
              leaderboard: Ow.leaderboard,
              config: xw,
              accruing: sw
            })]
          })]
        }), (0, od.jsx)(EY, {
          config: xw,
          own: Hw,
          accruing: sw,
          endsAtMs: Kw
        })]
      })
    }
    var lY = xw(11070);

    function kY(ww) {
      let {
        show: dw
      } = ww;
      const {
        keys: xw,
        shownKey: sw
      } = vY(dw);
      return (0, od.jsx)(od.Fragment, {
        children: xw.map((ww => (0, od.jsx)(QY, {
          show: ww === sw
        }, ww)))
      })
    }

    function QY(ww) {
      let {
        show: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), Kw = (0, Xv.m)();
      (0, sw.useEffect)((() => dw ? BD.e : void 0), [dw]);
      const [vw, Ow] = (0, qD.f)(dw, (ww => {
        (0, hw.reportAnalyticsClick)({
          id: "season_pass.open",
          value: ww
        })
      })), {
        userContext: Ww
      } = (0, ow.b)(), Cw = "loaded" === Kw.status ? Kw.view : "noSeason" === Kw.status ? null : function(ww) {
        var dw;
        let xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const sw = (0, lD.D)(xw),
          Kw = (0, rD.m)(sw);
        if (null === Kw) return null;
        if ((null === (dw = kD) || void 0 === dw ? void 0 : dw.config) !== Kw || kD.state.hasHyperRank !== ww || QD !== (0, lD.e)()) {
          QD = (0, lD.e)();
          const dw = {
            seasonId: Kw.seasonId,
            seasonNumber: Kw.seasonNumber,
            xp: 0,
            endsInMs: Kw.endsAtMs - sw,
            claimEndsInMs: Kw.endsAtMs + Kw.claimGraceMs - sw,
            hasHyperRank: ww,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          kD = {
            ...(0, uD.h)(Kw, dw, xw),
            claimable: [],
            placeholder: !0
          }
        }
        return kD
      }(Ww.getPlayerRanks().includes("hyper"));
      return (0, od.jsxs)(Xw.c, {
        className: "SeasonPassScreen",
        style: dw ? void 0 : oY,
        bleed: !0,
        children: [null === Cw && "loading" === Kw.status && (0, od.jsx)(dd.b, {}), null === Cw && "error" === Kw.status && (0, od.jsx)(RY, {}), "noSeason" === Kw.status && (0, od.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, od.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, Cb.h)(xw)
          })
        }), null !== Cw && (0, od.jsx)(eY, {
          show: dw,
          view: Cw,
          claimingKeys: "loaded" === Kw.status ? Kw.claimingKeys : zY,
          loadFailed: "error" === Kw.status,
          tab: vw,
          onTabChange: Ow
        })]
      })
    }

    function RY() {
      const {
        t: ww
      } = (0, Sw.I)();
      return (0, od.jsx)(qY, {
        message: ww("seasonPass:errorLoad"),
        onRetry: () => {
          Xv.d.retry()
        }
      })
    }
    const zY = new Set;

    function eY(ww) {
      let {
        show: dw,
        view: xw,
        claimingKeys: Kw,
        loadFailed: ow,
        tab: vw,
        onTabChange: Ow
      } = ww;
      const {
        t: Ww
      } = (0, Sw.I)(), Cw = xw.config.gifting, Hw = null !== Cw && "gifting" === vw, bw = (0, uD.i)(xw), mw = Kw.size > 0, Dw = (0, YY.F)(), Yw = (0, sw.useRef)({
        view: xw,
        itemsEnabled: Dw
      });
      Yw.current = {
        view: xw,
        itemsEnabled: Dw
      };
      const tw = (0, sw.useCallback)((ww => {
          const {
            view: dw,
            itemsEnabled: xw
          } = Yw.current, sw = (0, hD.h)(dw.config, ww);
          null !== sw && (0, uD.u)(sw, dw, xw) ? (0, BD.l)(sw, ww) : function(ww) {
            Xv.d.claim(ww).catch((ww => {
              console.error("Failed to claim season pass reward", ww)
            }))
          }(ww)
        }), []),
        {
          body: Mw,
          pageTabs: nw
        } = (0, sw.useContext)(Zw.k);
      (0, lY.f)(Mw, dw && null !== Cw && nw, (ww => {
        Ow(1 === ww ? "gifting" : "pass")
      }));
      const {
        keys: Vw,
        shownKey: Iw
      } = vY(!Hw && !ow);
      return (0, od.jsxs)("div", {
        className: Yx()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: Hw,
          SeasonPassScreenPlaceholder: xw.placeholder
        }),
        children: [(0, od.jsx)(FD, {
          view: xw,
          claiming: mw
        }), dw && null !== Cw && !nw && (0, od.jsx)(HC.d, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: Ww("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: Ww("seasonPass:giftingTab")
          }],
          value: vw,
          ariaLabel: Ww("seasonPass:title"),
          onChange: Ow,
          swipeable: !0
        }), Hw && (0, od.jsx)(rY, {
          seasonId: xw.state.seasonId,
          config: Cw,
          accruing: (0, uD.s)(xw),
          endsAtMs: xw.config.endsAtMs
        }, xw.state.seasonId), !Hw && ow && (0, od.jsx)(RY, {}), Vw.map((ww => {
          const ow = !dw || ww !== Iw;
          return (0, od.jsxs)(sw.Fragment, {
            children: [(0, od.jsx)(SY, {
              view: xw,
              claimingKeys: Kw,
              hyperWaitingCount: bw,
              onClaim: tw,
              hidden: ow
            }), (0, od.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: ow ? oY : void 0,
              children: [(0, od.jsx)(GD, {
                count: xw.claimable.length,
                claiming: mw
              }), (0, od.jsx)(LD.e, {
                waitingCount: bw,
                hasHyperRank: xw.state.hasHyperRank,
                accruing: (0, uD.s)(xw)
              })]
            })]
          }, ww)
        }))]
      })
    }
    var GY = xw(5402);

    function FY() {
      return (0, od.jsx)(GY.h, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var ZY = xw(1658);

    function XY(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return xw => (0, od.jsxs)(od.Fragment, {
        children: [(0, od.jsx)("span", {
          className: xw,
          children: ww
        }), dw]
      })
    }

    function BY(ww) {
      return (0, Yw.x)((0, Yw.K)(ww))
    }

    function LY() {
      const {
        t: ww
      } = (0, Sw.I)(), {
        gameState: dw
      } = (0, mw.o)(["gameState"]), xw = (0, Xv.n)(), sw = XC(), Kw = !!(0, Ow.l)("canCustomiseChar"), ow = (0, gC.c)(), vw = "inGame" === dw, Cw = ww => () => {
        Dw.f.openPage(ww)
      }, Hw = [{
        key: BY(Mw.r.SETTINGS),
        page: Mw.r.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: ww("general:settings"),
        name: XY(ww("general:settings")),
        open: Cw(Mw.r.SETTINGS),
        Shown: null
      }];
      if (vw && !Kw || Hw.push({
          key: BY(Mw.r.CUSTOMISATION),
          page: Mw.r.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: ww("general:customize"),
          name: XY(ww("general:customize")),
          open: Cw(Mw.r.CUSTOMISATION),
          Shown: null
        }), Ww.featureFlags.useSocialFeatures && Hw.push({
          key: BY(Mw.r.SOCIAL),
          page: Mw.r.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: ww("socialBar:social"),
          name: XY(ww("socialBar:social"), (0, od.jsx)(DH.c, {})),
          open: () => {
            (0, hw.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), Dw.f.openPage(Mw.r.SOCIAL)
          },
          Shown: null
        }), xw) {
        const dw = null !== xw.gifting;
        Hw.push({
          key: BY(Mw.r.SEASON_PASS),
          page: Mw.r.SEASON_PASS,
          seasonPassTab: dw ? "pass" : null,
          icon: "ticket-perforated",
          title: ww("seasonPass:title"),
          name: XY(ww("seasonPass:title")),
          open: () => {
            (0, qD.e)("menuTab")
          },
          Shown: null
        }), dw && Hw.push({
          key: `${BY(Mw.r.SEASON_PASS)}_gifting`,
          page: Mw.r.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: ww("seasonPass:giftingTab"),
          name: XY(ww("seasonPass:giftingTab")),
          open: () => {
            (0, qD.e)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (MC) {
        const {
          Label: ww,
          Shown: dw
        } = MC;
        Hw.push({
          key: BY(Mw.J),
          page: Mw.J,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: dw => (0, od.jsx)(ww, {
            nameClassName: dw
          }),
          open: Cw(Mw.J),
          Shown: dw
        })
      }
      return sw.shown && Hw.push({
        key: BY(Mw.r.COSMETIC_SHOP),
        page: Mw.r.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: ww("store:title"),
        name: XY(ww("store:title"), (0, od.jsx)(BC, {
          badge: sw.badge
        })),
        open: Cw(Mw.r.COSMETIC_SHOP),
        Shown: null
      }), ow && Hw.push({
        key: BY(Mw.r.LOBBY_LEADERBOARD),
        page: Mw.r.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: LC.h.icon,
        title: ww("general:lobby"),
        name: XY(ww("general:lobby")),
        open: LC.h.open,
        Shown: null
      }), Hw
    }

    function gY(ww) {
      let {
        entry: dw,
        children: xw
      } = ww;
      const {
        Shown: sw
      } = dw;
      return null === sw ? (0, od.jsx)(od.Fragment, {
        children: xw
      }) : (0, od.jsx)(sw, {
        children: xw
      })
    }

    function wt(ww, dw, xw) {
      return ww.page === dw && (null === ww.seasonPassTab || ww.seasonPassTab === xw)
    }
    var dt = xw(1470);
    const xt = ["full", "named", "compact", "icons"];

    function st(ww) {
      var dw;
      let {
        entry: xw,
        open: sw,
        joined: Kw,
        inGame: ow
      } = ww;
      const vw = {
          ...ow ? {
            role: "button"
          } : (0, Bw.hb)({
            focusOnClick: !1
          }),
          ...ZY.e
        },
        Ow = (0, IS.f)((ww => {
          (0, Bw.bb)(ww.currentTarget), sw || xw.open()
        }), "pointerup");
      return (0, od.jsxs)("div", {
        ...vw,
        ...(0, hw.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: xw.key
        }, sw),
        onPointerDown: ww => {
          vw.onPointerDown(ww), Ow.onPointerDown(ww)
        },
        onPointerUp: ww => {
          vw.onPointerUp(ww), Ow.onPointerUp(ww)
        },
        onClick: Ow.onClick,
        title: null !== (dw = xw.title) && void 0 !== dw ? dw : void 0,
        "aria-current": sw ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": sw ? "true" : void 0,
        className: Yx()("MenuPageTab", {
          MenuPageTabOpen: sw,
          MenuPageTabJoined: Kw
        }),
        children: [(0, od.jsx)(Lw.b, {
          name: xw.icon,
          fixedWidth: !0
        }), xw.name("MenuPageTabName")]
      })
    }

    function Kt(ww) {
      let {
        page: dw
      } = ww;
      const {
        t: xw
      } = (0, Sw.I)(), {
        gameState: Kw
      } = (0, mw.o)(["gameState"]), ow = LY(), vw = (0, qD.g)(), [Ow, Ww] = (0, sw.useState)(null), [Cw, Hw] = (0, sw.useState)(null);
      ! function(ww, dw) {
        (0, sw.useLayoutEffect)((() => {
          if (!ww || !dw) return;
          const xw = ww.parentElement,
            sw = () => dw.offsetWidth <= ww.clientWidth + 1,
            Kw = new ResizeObserver((() => {
              var ww;
              if ((0, dt.l)(window.innerWidth, window.innerHeight)) return void(xw.dataset.pageTabs = "dropdown");
              let dw = xt.indexOf(null !== (ww = xw.dataset.pageTabs) && void 0 !== ww ? ww : "");
              if (-1 === dw && (dw = void 0 === xw.dataset.pageTabs ? 0 : xt.length - 1, xw.dataset.pageTabs = xt[dw]), sw()) {
                for (; dw > 0; dw--)
                  if (xw.dataset.pageTabs = xt[dw - 1], !sw()) return void(xw.dataset.pageTabs = xt[dw])
              } else {
                for (dw++; dw < xt.length; dw++)
                  if (xw.dataset.pageTabs = xt[dw], sw()) return;
                xw.dataset.pageTabs = "dropdown"
              }
            }));
          Kw.observe(xw), Kw.observe(ww), Kw.observe(dw);
          for (const dw of xw.children)
            if (dw !== ww) {
              Kw.observe(dw);
              for (const ww of dw.children) Kw.observe(ww)
            } return () => {
            Kw.disconnect(), delete xw.dataset.pageTabs
          }
        }), [ww, dw])
      }(Ow, Cw);
      const bw = "inGame" === Kw;
      return (0, od.jsx)("div", {
        ref: Ww,
        className: "MenuPageTabs",
        children: (0, od.jsx)("div", {
          ref: Hw,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": xw("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: ow.map(((ww, xw) => (0, od.jsx)(gY, {
            entry: ww,
            children: (0, od.jsx)(st, {
              entry: ww,
              open: wt(ww, dw, vw),
              joined: xw > 0 && ow[xw - 1].page === ww.page,
              inGame: bw
            })
          }, ww.key)))
        })
      })
    }
    var ot = xw(2303);

    function vt(ww) {
      let {
        entryKey: dw,
        onCount: xw
      } = ww;
      return (0, sw.useEffect)((() => (xw(dw, 1), () => {
        xw(dw, -1)
      })), [dw, xw]), null
    }

    function Ot(ww) {
      let {
        entry: dw,
        onTouchPick: xw
      } = ww;
      const sw = (0, IS.f)((() => {
        xw(dw)
      }), "pointerup");
      return (0, od.jsxs)("div", {
        ...ZY.e,
        onPointerDown: ww => {
          ZY.e.onPointerDown(ww), sw.onPointerDown(ww)
        },
        onPointerUp: ww => {
          ZY.e.onPointerUp(ww), sw.onPointerUp(ww)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, od.jsx)(Lw.b, {
          name: dw.icon,
          fixedWidth: !0
        }), dw.name("MenuPageTabsDropdownRowName")]
      })
    }

    function Wt(ww) {
      var dw, xw;
      let {
        page: Kw
      } = ww;
      const {
        t: ow
      } = (0, Sw.I)(), {
        gameState: vw
      } = (0, mw.o)(["gameState"]), Ow = LY(), Ww = (0, qD.g)(), Cw = (0, sw.useRef)(null), [Hw, bw] = (0, sw.useState)((() => new Map)), Dw = (0, sw.useCallback)(((ww, dw) => {
        bw((xw => {
          var sw;
          return new Map(xw).set(ww, (null !== (sw = xw.get(ww)) && void 0 !== sw ? sw : 0) + dw)
        }))
      }), []);
      (0, sw.useEffect)((() => {
        const ww = Cw.current;
        return (0, ot.d)((() => (0, ot.s)() && (0, Ss.d)(ww)))
      }), []), (0, sw.useEffect)((() => {
        const ww = Cw.current,
          dw = new ResizeObserver((dw => {
            let [xw] = dw;
            0 === xw.contentRect.height && (0, Ss.d)(ww)
          }));
        return dw.observe(ww), () => {
          dw.disconnect()
        }
      }), []);
      const Yw = Ow.filter((ww => null !== ww.Shown)),
        tw = Ow.filter((ww => {
          var dw;
          return null === ww.Shown || (null !== (dw = Hw.get(ww.key)) && void 0 !== dw ? dw : 0) > 0
        })),
        Mw = Ow.find((ww => wt(ww, Kw, Ww))),
        nw = ww => {
          ww !== Mw && ((0, hw.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: ww.key
          }), ww.open())
        },
        Vw = ww => {
          (0, Ss.d)(Cw.current), nw(ww)
        };
      return (0, od.jsxs)("div", {
        ref: Cw,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: ww => {
          (0, Bw.bb)(ww.currentTarget)
        },
        children: [Yw.map((ww => (0, od.jsx)(gY, {
          entry: ww,
          children: (0, od.jsx)(vt, {
            entryKey: ww.key,
            onCount: Dw
          })
        }, ww.key))), (0, od.jsx)(Ss.c, {
          options: tw.map((ww => ({
            value: ww.key,
            label: (0, od.jsx)(Ot, {
              entry: ww,
              onTouchPick: Vw
            })
          }))),
          value: null !== (dw = null === Mw || void 0 === Mw ? void 0 : Mw.key) && void 0 !== dw ? dw : "",
          label: (0, od.jsxs)(od.Fragment, {
            children: [(0, od.jsx)(Lw.b, {
              name: null !== (xw = null === Mw || void 0 === Mw ? void 0 : Mw.icon) && void 0 !== xw ? xw : "layer-group",
              fixedWidth: !0
            }), (0, od.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === Mw || void 0 === Mw ? void 0 : Mw.name("MenuPageTabsDropdownName"), void 0 === Mw && (0, od.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: ow("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== vw,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: ww => {
            const dw = tw.find((dw => dw.key === ww.value));
            nw(dw)
          }
        })]
      })
    }
    var St = xw(40087),
      Ct = xw(4864),
      Ht = xw(40093),
      bt = xw(40096),
      mt = xw(40100),
      Dt = xw(1431);
    const Yt = (0, sw.lazy)((() => Promise.all([xw.e(148), xw.e(269), xw.e(270), xw.e(150)]).then((() => xw(42988))).then((ww => ({
      default: ww.CodeEditor
    })))));

    function tt() {
      Dw.f.openPage(Mw.r.WORLD_CODE)
    }

    function ct() {
      null === Dw.f.topDialog() ? Dw.f.close() : Dw.f.closePage(Mw.r.WORLD_CODE)
    }
    const Mt = (0, sw.memo)((function(ww) {
        let {
          show: dw
        } = ww;
        const {
          gameState: xw
        } = (0, mw.o)(["gameState"]);
        return "inGame" === xw && (0, od.jsx)(sw.Suspense, {
          fallback: null,
          children: (0, od.jsx)(Yt, {
            show: dw,
            onOpen: tt,
            onClose: ct,
            isLobbyCode: !0
          })
        })
      })),
      nt = (0, tC.d)() ? (0, sw.lazy)((() => Promise.all([xw.e(319), xw.e(314), xw.e(317), xw.e(321), xw.e(352), xw.e(353)]).then((() => xw(45090))))) : null,
      Vt = (0, sw.memo)((function() {
        const {
          t: ww
        } = (0, Sw.I)(), {
          gameState: dw,
          crosshairGameView: xw,
          everythingMenuOverLoadingScreen: vw,
          worldPanelHud: Ow
        } = (0, mw.o)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), Cw = (0, St.b)("legacyNavigationBar"), Hw = (0, Dw.o)(), bw = (0, Dt.e)(Hw), tw = (0, Yw.G)(bw), nw = (0, Yw.u)(bw), Iw = (0, Yw.s)(Hw), Nw = (0, Yw.j)(Hw), Pw = "inGame" === dw, yw = (0, Kx.usePurchasesAllowed)(), [Ew, fw] = (0, sw.useState)(null), Jw = (0, sw.useRef)(null), pw = (0, Yw.r)(Hw, Mw.r.CUSTOMISATION);
        (0, sw.useEffect)((() => {
          pw && (0, hw.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, Ct.h)()
          })
        }), [pw]), (0, sw.useEffect)((() => {
          !Nw && mw.c.get("everythingMenuOverLoadingScreen") && mw.c.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [Nw]);
        const Tw = tw === Mw.r.SHOP,
          Uw = (0, sw.useRef)(null),
          iw = (0, sw.useCallback)((() => null !== Uw.current && (0, dD.f)(Uw.current)), []);
        (0, sw.useEffect)((() => Dw.f.registerStepBack(iw)), [iw]);
        const aw = Nw && !xw && null === (0, Yw.U)(Hw),
          Aw = function(ww) {
            const {
              userContext: dw
            } = (0, ow.b)(), xw = jC("menuAdForRanks", dw !== Sd.NULL_USER_CONTEXT ? (0, sD.c)(dw.getPlayerRanks()) : null, !0), sw = !(0, Ww.isMobileApp)() && (0, KD.l)() && xw;
            return {
              shown: qC(ww, sw) && ww,
              mountsAd: sw
            }
          }(aw && tw !== Mw.r.COSMETIC_SHOP && tw !== Mw.r.WORLD_CODE),
          jw = !Pw,
          qw = aw && jw;
        let uw = jw || tw === Mw.J ? "1" : "0.85";
        null !== Ow && (uw = "0"), (0, sw.useLayoutEffect)((() => {
          if (qw) return mw.c.set({
            menuCoversPage: !0
          }), () => {
            mw.c.set({
              menuCoversPage: !1
            })
          }
        }), [qw]), (0, bt.c)("EverythingMenuShown", aw), (0, bt.c)("EverythingMenuCoversPage", qw);
        const rw = (0, sw.useRef)(null),
          lw = aw && Pw;
        (0, Ht.h)(rw, lw && nw, ".PauseMenuLeave", "leave"), (0, Ht.h)(rw, lw, ".EverythingMenuBody", "menu");
        const kw = null !== tw && !Tw,
          Qw = kw && tw !== Mw.r.WORLD_CODE && Cw,
          [Rw, zw] = (0, sw.useState)(null),
          [ew, Gw] = (0, sw.useState)(null),
          Fw = (0, sw.useMemo)((() => ({
            page: Rw,
            tabs: ew,
            body: Uw,
            pageTabs: Qw
          })), [Rw, ew, Qw]),
          [Xw, Lw] = (0, sw.useState)(0),
          wd = Xw > 0;
        (0, Ht.h)(rw, lw && kw, wd ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const dd = (0, od.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: Gw
          }),
          xd = (0, od.jsx)("div", {
            className: Yx()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== Ew,
              EverythingMenuCloseButtonInBar: kw
            }),
            "data-click-sound": "on",
            onClick: () => {
              Dw.f.closeTop()
            },
            children: (0, od.jsx)(Bw.i, {
              className: "EverythingMenuCloseButton",
              padBack: null === Ew
            })
          });
        return (0, od.jsx)(wO.c, {
          showing: Nw,
          globallyUniqueKey: uo.e,
          alwaysMountChildren: !0,
          keepsMovement: Tw,
          doGameplayStartStopOnShow: Pw && tw !== Mw.r.WORLD_CODE,
          children: (0, od.jsx)(xO.d, {
            className: Yx()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: vw,
              EverythingMenuWorldTouchControl: "touchControls" === Ow
            }),
            show: aw,
            children: (0, od.jsx)(dO.d, {
              close: () => {
                Dw.f.back()
              },
              escDoesExit: tw !== Mw.r.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== Ew ? RS : void 0,
              closeOnPressBackground: eS,
              children: (0, od.jsxs)("div", {
                className: Yx()("EverythingMenu", {
                  EverythingMenuWithBar: kw && !wd,
                  EverythingMenuWithAd: Aw.shown
                }),
                ref: rw,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": uw
                },
                children: [(null !== tw && !kw || nw && !Pw) && null === Ew && xd, null !== tw && null !== Ew && (0, Kw.createPortal)(xd, Ew), (0, od.jsx)("div", {
                  ref: Uw,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, od.jsx)(Zw.k.Provider, {
                    value: Fw,
                    children: (0, od.jsxs)(Zw.e.Provider, {
                      value: Lw,
                      children: [(Iw || Pw) && (0, od.jsx)(cH, {
                        open: Iw,
                        show: nw
                      }), (0, od.jsx)(Rv, {
                        show: tw === Mw.r.SETTINGS
                      }), (0, od.jsx)(gv, {
                        show: tw === Mw.r.CUSTOMISATION
                      }), (0, od.jsx)(mS.Provider, {
                        value: fw,
                        children: (0, od.jsx)(sw.Suspense, {
                          fallback: null,
                          children: (0, od.jsx)(KC, {
                            show: Tw
                          })
                        })
                      }), (0, od.jsx)(DC, {
                        show: tw === Mw.r.LOBBY_LEADERBOARD
                      }), yw && (0, od.jsx)(wD, {
                        show: tw === Mw.r.COSMETIC_SHOP
                      }), !yw && (0, od.jsx)(Am, {
                        show: tw === Mw.r.COSMETIC_SHOP
                      }), (0, od.jsx)(AD, {
                        show: tw === Mw.r.SOCIAL
                      }), (0, od.jsx)(kY, {
                        show: tw === Mw.r.SEASON_PASS
                      }), (0, od.jsx)(Mt, {
                        show: tw === Mw.r.WORLD_CODE
                      }), nt && tw === Mw.J && (0, od.jsx)(sw.Suspense, {
                        fallback: (0, od.jsx)(gw.c, {}),
                        children: (0, od.jsx)(nt, {})
                      })]
                    })
                  })
                }), kw && (0, od.jsxs)("div", {
                  className: Yx()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: wd,
                    EverythingMenuBarWithPageTabs: Qw
                  }),
                  "data-taps-while-playing": "touchControls" === Ow ? "" : void 0,
                  children: [(0, od.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!wd && (0, od.jsx)(VC.d, {
                      place: "bar"
                    }), Qw && (0, od.jsx)(Wt, {
                      page: tw
                    }), Qw && dd, (0, od.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: zw
                    })]
                  }), !Qw && dd, Qw && (0, od.jsx)(Kt, {
                    page: tw
                  }), (0, od.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!Pw && (0, Vw.isDiscordClient)() && (0, od.jsx)(Bw.P, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, ex.u)()
                      },
                      children: ww("settingsMenu:exitGame")
                    }), yw && (0, od.jsx)(FY, {}), null === Ew && xd]
                  })]
                }), (0, od.jsx)(sw.Suspense, {
                  fallback: null,
                  children: (0, od.jsx)(mt.d, {})
                }), (Aw.mountsAd || Aw.shown) && (0, od.jsx)(xO.d, {
                  ref: Jw,
                  className: Yx()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: Tw
                  }),
                  show: Aw.shown,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: Aw.mountsAd && (0, od.jsx)(xD.b, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Jw
                    },
                    showing: Aw.shown,
                    verticalAlign: "center",
                    noFillShowBloxdAdProbability: 1
                  })
                })]
              })
            })
          })
        })
      }))
  },
  39998: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Sw,
      d: () => Cw
    });
    const sw = xw.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Kw = xw.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      ow = xw.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      vw = xw.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      Ow = xw.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Ww = new Map([
        [2100, sw],
        [5250, ow],
        [11e3, vw],
        [22e3, Ow]
      ]);

    function Sw(ww) {
      return Ww.get(ww)
    }
    const Cw = Kw
  },
  40035: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Yw,
      f: () => Mw
    });
    xw(40037);
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(1649),
      Ww = xw(2053),
      Sw = xw(5395),
      Cw = xw(1943),
      Hw = xw(4943),
      bw = xw(5718),
      mw = xw(4069),
      Dw = xw(1446);

    function Yw(ww) {
      let {
        endsAt: dw,
        className: xw,
        children: sw
      } = ww;
      return (0, Dw.jsxs)(Ow.e, {
        level: 2,
        as: "span",
        className: ow()("NewPlayerDealClock", xw),
        children: [(0, Dw.jsx)(Cw.b, {
          name: "hourglass"
        }), (0, Dw.jsx)(Sw.g, {
          toTime: dw
        }), sw]
      })
    }

    function tw(ww) {
      let {
        offered: dw,
        needsLogin: xw,
        busy: sw,
        highlight: Kw,
        lit: Sw,
        onBuy: Cw
      } = ww;
      const {
        t: Yw
      } = (0, vw.I)(), {
        pack: tw
      } = dw, Mw = (0, bw.e)(dw.package), nw = Yw("newPlayerDeal:split", {
        usual: tw.usualGems.toLocaleString(),
        bonus: (tw.gems - tw.usualGems).toLocaleString()
      });
      return (0, Dw.jsxs)(Ow.e, {
        level: 2,
        className: ow()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Kw
        }),
        children: [(0, Dw.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Sw && (0, Dw.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Dw.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Dw.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Dw.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Dw.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Dw.jsx)("img", {
            src: mw.b[dw.tier],
            alt: "",
            draggable: !1
          }), (0, Dw.jsx)(Ow.e, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: Yw("newPlayerDeal:tag")
          })]
        }), (0, Dw.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Dw.jsx)(Hw.i, {
            className: "NewPlayerDealPackAmount",
            amount: tw.gems
          }), Sw && (0, Dw.jsx)(Ow.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: nw
          }), !Sw && (0, Dw.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: nw
          })]
        }), (0, Dw.jsx)(Ww.m, {
          className: "NewPlayerDealBuy",
          loading: sw,
          onClick: Cw,
          ariaLabel: Yw("newPlayerDeal:buyLabel", {
            amount: tw.gems.toLocaleString(),
            price: Mw
          }),
          children: Yw(xw ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Mw
          })
        })]
      })
    }

    function Mw(ww) {
      let {
        view: dw,
        needsLogin: xw,
        busy: Kw,
        highlight: Ww,
        lit: Sw = !1,
        limitBelow: Cw = !0,
        onBuy: Hw
      } = ww;
      const {
        t: bw
      } = (0, vw.I)();
      return (0, Dw.jsxs)("div", {
        className: ow()("NewPlayerDealPacks", dw.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [dw.packs.map(((ww, dw) => (0, Dw.jsxs)(sw.Fragment, {
          children: [dw > 0 && (0, Dw.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Dw.jsx)("i", {})
          }), (0, Dw.jsx)(tw, {
            offered: ww,
            needsLogin: xw,
            busy: Kw,
            highlight: Ww === ww.pack.packageId,
            lit: Sw,
            onBuy: () => {
              Hw(ww)
            }
          })]
        }, ww.pack.packageId))), Cw && (0, Dw.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Dw.jsx)(Ow.e, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: bw("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  40042: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => pw,
      i: () => Uw,
      j: () => Jw
    });
    xw(40037);
    var sw = xw(5461),
      Kw = xw(2073),
      ow = xw(5454),
      vw = xw(5528),
      Ow = xw(5599),
      Ww = xw(5584),
      Sw = xw(5499),
      Cw = xw(1567),
      Hw = xw(1897),
      bw = xw(1473),
      mw = xw(2053),
      Dw = xw(1943),
      Yw = xw(4943),
      tw = xw(5410),
      Mw = xw(5536),
      nw = xw(5376),
      Vw = xw(5383),
      Iw = xw(5388),
      Nw = xw(1446);
    const Pw = new Ow.e(Sw.getBillingClient, Sw.addPurchaseRecordListener);

    function yw(ww, dw) {
      return (null === ww || !(0, nw.o)(ww)) && ((0, Kw.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${dw.pack.packageId}`
      }), null !== ww && (0, nw.t)(ww), (0, Mw.v)() || pw(dw.pack.gems), !0)
    }
    const Ew = "newPlayerDeal";

    function fw(ww, dw) {
      const xw = ww.packs[dw];
      return void 0 === xw ? null : {
        pkg: xw.package,
        hostInput: (0, Ww.b)(Ew, null)
      }
    }

    function Jw(ww, dw) {
      const xw = null === (0, Vw.g)() && !dw;
      (0, Ww.l)(xw ? fw(ww, 0) : null), (0, Ww.l)(xw ? fw(ww, 1) : null)
    }

    function pw(ww) {
      Hw.NotificationProvider.showCustomPopup({
        body: dw => (0, Nw.jsx)(Tw, {
          gems: ww,
          close: dw
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function Tw(ww) {
      let {
        gems: dw,
        close: xw
      } = ww;
      const {
        t: sw
      } = (0, Cw.I)();
      return (0, Nw.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, Nw.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, Nw.jsx)(Dw.b, {
            name: "circle-check"
          }), (0, Nw.jsx)(Yw.i, {
            amount: dw
          }), (0, Nw.jsx)("span", {
            children: sw("newPlayerDeal:added")
          })]
        }), (0, Nw.jsx)(mw.m, {
          className: "NewPlayerDealAddedOk",
          onClick: xw,
          children: sw("general:ok")
        })]
      })
    }

    function Uw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: xw
      } = (0, bw.b)(), Kw = (ww, xw) => {
        dw(), (0, ow.c)(ww, xw, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: Ow,
        notice: Ww,
        buy: Cw
      } = (0, vw.b)(Kw), Hw = (0, Sw.usePageBillingEligible)(xw), mw = (0, Vw.g)(), Dw = null === mw ? !Hw : mw.guest && !xw.isLoggedIn();
      return {
        purchaseUnderWay: Ow,
        notice: Ww,
        needsLogin: Dw,
        buyPack: function(dw, ow) {
          (0, nw.B)("new_player_deal.buy", (0, Iw.b)(dw.arm, ww, ow.pack.packageId)), null === mw ? Cw(function(ww) {
            return {
              sku: ww.pack.packageId,
              tier: ww.tier,
              amount: ww.pack.gems,
              bonusPercent: 0,
              package: ww.package
            }
          }(ow), null, Ew, {
            followPending: !1
          }).then((ww => {
            ! function(ww, dw, xw) {
              const Kw = (0, nw.c)(dw);
              switch (ww.kind) {
                case "completed":
                  yw(Kw, xw);
                  break;
                case "pending":
                case "blocked":
                  Pw.followForPage(ww.intentId, (() => {
                    tw.premiumCurrencyWalletStore.refresh(), yw(Kw, xw)
                  }));
                  break;
                case "unknownPackage":
                  (0, nw.L)(dw, null);
                  break;
                case "failed":
                  ww.errorKey === sw.d.newPlayerDealUnavailable && (0, nw.L)(dw, null)
              }
            }(ww, xw, ow)
          })) : Dw ? Kw(ow.pack.packageId, null) : yw((0, nw.c)(xw), ow) && (0, Mw.v)() && (0, Mw.D)({
            amount: ow.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: ow.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  40100: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Pw,
      g: () => Ew,
      k: () => yw
    });
    var sw = xw(66),
      Kw = xw(486),
      ow = xw(4993),
      vw = xw(1649),
      Ow = xw(2053),
      Ww = xw(1943),
      Sw = xw(1567),
      Cw = xw(14),
      Hw = xw(1428),
      bw = xw(40106),
      mw = xw(10788),
      Dw = xw(40114);
    const Yw = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function tw(ww, dw) {
      const xw = 0 === ww.kills ? null : dw(1 === ww.kills && ww.finalKill ? "postMatch:potgFinalKill" : Yw[Math.min(ww.kills, Yw.length - 1)]);
      if (0 === ww.beds) return null !== xw && void 0 !== xw ? xw : "";
      if (null === xw) return 1 === ww.beds ? dw("postMatch:potgBedBreak") : dw("postMatch:potgBedBreaks", {
        count: String(ww.beds)
      });
      const sw = 1 === ww.beds ? dw("postMatch:potgBedBreakJoined") : dw("postMatch:potgBedBreaks", {
        count: String(ww.beds)
      });
      return dw("postMatch:potgKillsAndBeds", {
        kills: xw,
        beds: sw
      })
    }
    var Mw = xw(40122),
      nw = xw(1446);
    let Vw = null;
    const Iw = new Set;

    function Nw() {
      const ww = yw(),
        dw = function() {
          const [ww, dw] = (0, sw.useState)(Vw);
          return (0, sw.useEffect)((() => {
            const ww = () => {
              dw(Vw)
            };
            return Iw.add(ww), ww(), () => {
              Iw.delete(ww)
            }
          }), []), ww
        }(),
        xw = (0, Mw.h)(),
        Kw = (0, bw.e)(),
        {
          isUiHidden: ow
        } = (0, Cw.o)(["isUiHidden"]);
      return null === ww || dw === ww.key || xw || Kw || ow ? null : ww
    }

    function Pw() {
      const ww = Nw(),
        dw = function() {
          const {
            isTouchScreen: ww,
            menuStack: dw
          } = (0, Cw.o)(["isTouchScreen", "menuStack"]);
          return !ww && (0, Hw.j)(dw) && !(0, Hw.r)(dw, Kw.r.SHOP) && !(0, Hw.r)(dw, Kw.r.WORLD_CODE)
        }(),
        {
          crosshairGameView: xw
        } = (0, Cw.o)(["crosshairGameView"]);
      return null === ww || !dw || xw ? null : (0, nw.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, nw.jsx)(Ew, {
          offer: ww,
          close: () => {
            ! function(ww) {
              Vw = ww;
              for (const dw of Iw) dw()
            }(ww.key)
          }
        })
      })
    }

    function yw() {
      const ww = (0, ow.l)("matchReplay");
      return null !== ww && (0, mw.f)(ww.key) ? null : ww
    }

    function Ew(ww) {
      let {
        offer: dw,
        close: xw
      } = ww;
      const {
        t: sw
      } = (0, Sw.I)();
      return (0, nw.jsxs)(vw.e, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== dw.play && (0, nw.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, nw.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: sw("postMatch:playOfTheGame", {
              name: dw.play.name
            })
          }), (0, nw.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: tw(dw.play, sw)
          })]
        }), (0, nw.jsxs)(Ow.h, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var ww, xw;
            (0, mw.m)(dw.key, null !== (ww = null === (xw = dw.play) || void 0 === xw ? void 0 : xw.playerEntityId) && void 0 !== ww ? ww : null).catch(Dw.h)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, nw.jsx)(Ww.b, {
            name: "play"
          }), " ", null !== dw.play ? sw("postMatch:watch") : sw("postMatch:watchMatch")]
        }), void 0 !== xw && (0, nw.jsx)(Ow.i, {
          className: "MatchReplayCardClose",
          onClick: xw,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39575: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => mw
    });
    var sw = xw(66),
      Kw = xw(1635),
      ow = xw(1567),
      vw = xw(106),
      Ow = xw(39584),
      Ww = xw(1473),
      Sw = xw(2053),
      Cw = xw(2456),
      Hw = xw(1943),
      bw = xw(1446);

    function mw(ww) {
      var dw;
      let {
        onRenamed: xw,
        passEscape: mw = !1,
        autoFocus: Dw = !1
      } = ww;
      const {
        t: Yw
      } = (0, ow.I)(), {
        userContext: tw
      } = (0, Ww.b)(), [Mw, nw] = (0, sw.useState)(null !== (dw = tw.getPlayerName()) && void 0 !== dw ? dw : ""), [Vw, Iw] = (0, sw.useState)(null), [Nw, Pw] = (0, sw.useState)(!1), yw = (0, sw.useRef)(null), Ew = (0, sw.useRef)(xw);
      Ew.current = xw;
      const fw = (0, sw.useRef)(!0);

      function Jw(ww) {
        ww !== Mw && ((0, Kw.m)(ww) ? (ww = (0, Kw.o)(ww), Iw(Yw("homePage:nameCharacters"))) : Iw(null), yw.current && (yw.current.value = ww), nw(ww))
      }
      return (0, sw.useEffect)((() => (fw.current = !0, () => {
        fw.current = !1
      })), []), (0, sw.useEffect)((() => {
        var ww;
        nw(null !== (ww = tw.getPlayerName()) && void 0 !== ww ? ww : "")
      }), [tw]), (0, sw.useEffect)((() => {
        const ww = yw.current;
        Dw && ww && (ww.focus(), ww.setSelectionRange(ww.value.length, ww.value.length))
      }), []), (0, bw.jsxs)(bw.Fragment, {
        children: [(0, bw.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, bw.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [vw.featureFlags.canChangeName && (0, bw.jsx)(Cw.b, {
              className: "EnterName",
              placeholderText: Yw("homePage:enterName"),
              maxLength: Kw.j,
              defaultValue: Mw,
              onValueChange: ww => {
                Jw(ww)
              },
              forcedText: Nw || !vw.featureFlags.canChangeName ? Mw : null,
              blurOnEnter: !0,
              passEscape: mw,
              domRef: yw
            }), (0, bw.jsx)(Sw.f, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                Jw((0, Kw.g)())
              },
              children: (0, bw.jsx)(Hw.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !vw.featureFlags.canChangeName && (0, bw.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Kw.d)(Mw, !vw.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, bw.jsx)(Sw.f, {
            className: "ChooseNameButton",
            disabled: Nw || Mw === tw.getPlayerName(),
            onClick: () => {
              Mw.length < Kw.l ? Iw(Yw("homePage:changeNameMinLengthError", {
                length: Kw.l
              })) : Mw.length > Kw.j ? Iw(Yw("homePage:changeNameMaxLengthError", {
                length: Kw.j
              })) : (Pw(!0), Iw(null), (0, Ow.h)(tw, Mw).then((ww => {
                var dw;
                "changed" === ww.outcome && (null === (dw = Ew.current) || void 0 === dw || dw.call(Ew, ww.name));
                fw.current && (Pw(!1), "taken" === ww.outcome ? Iw(Yw("homePage:nameTaken")) : "refused" === ww.outcome ? Iw(ww.message) : "failed" === ww.outcome && Iw(Yw((0, Ow.f)(ww.failure))))
              })))
            },
            children: Yw("general:choose")
          })]
        }), Vw && (0, bw.jsx)("div", {
          className: "ChooseAccNameError",
          children: Vw
        })]
      })
    }
  },
  39892: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw
    });
    var sw = xw(1649),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(2073),
      Ow = xw(2071),
      Ww = xw(3016),
      Sw = xw(2797),
      Cw = xw(1446);

    function Hw(ww) {
      return Array.isArray(ww) ? ww.map((ww => "object" === typeof ww && "style" in ww && ww.style ? {
        ...ww,
        style: {
          ...ww.style,
          colour: void 0,
          color: void 0
        }
      } : ww)) : ww
    }

    function bw(ww) {
      var dw, xw;
      let {
        title: Kw,
        buttonText: bw,
        onClick: mw,
        analyticsClick: Dw,
        touchPressOn: Yw,
        compact: tw = !1
      } = ww;
      return (0, Cw.jsxs)(sw.e, {
        level: 2,
        className: ow()("ShopHyperOffer", {
          Compact: tw
        }),
        "data-pad-focusable": !0,
        ...(0, vw.getAnalyticsClickAttributes)(Dw),
        ...Yw ? (0, Ow.f)(mw, Yw) : {
          onClick: mw
        },
        children: [(0, Cw.jsx)(Ww.e, {
          className: "ShopHyperOfferLogo"
        }), (0, Cw.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, Cw.jsx)(Sw.c, {
            text: null !== (dw = Hw(Kw)) && void 0 !== dw ? dw : ""
          })
        }), !tw && void 0 !== bw && (0, Cw.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, Cw.jsx)(Sw.c, {
            text: null !== (xw = Hw(bw)) && void 0 !== xw ? xw : ""
          })
        })]
      })
    }
  },
  39588: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw,
      h: () => Cw
    });
    var sw = xw(1567),
      Kw = xw(106),
      ow = xw(7842),
      vw = xw(1473),
      Ow = xw(2053),
      Ww = xw(1943),
      Sw = xw(1446);

    function Cw(ww) {
      return Kw.featureFlags.useLogin && (null !== ww.loggedInInfo || ww.isLoggedIn())
    }

    function Hw(ww) {
      let {
        className: dw
      } = ww;
      const {
        t: xw
      } = (0, sw.I)(), {
        userContext: Kw
      } = (0, vw.b)();
      return Cw(Kw) ? (0, Sw.jsxs)(Ow.P, {
        onClick: () => {
          (0, ow.i)(Kw.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Kw.type
        },
        className: dw,
        children: [(0, Sw.jsx)(Ww.b, {
          name: "right-from-bracket"
        }), xw("auth:signOut")]
      }) : null
    }
  },
  39594: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Mw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(7714),
      vw = xw(1567),
      Ow = xw(1943),
      Ww = xw(2053),
      Sw = xw(2100),
      Cw = xw(1897),
      Hw = xw(5156),
      bw = xw(1649),
      mw = xw(1446);
    const Dw = {
      youtube: {
        icon: "youtube",
        color: "#FF0033",
        name: "YouTube"
      },
      tiktok: {
        icon: "tiktok",
        color: "#0F0F0F",
        name: "TikTok"
      },
      instagram: {
        icon: "instagram",
        color: "#E1306C",
        name: "Instagram"
      },
      twitter: {
        icon: "x-twitter",
        color: "#0F0F0F",
        name: "X"
      },
      twitch: {
        icon: "twitch",
        color: "#9146FF",
        name: "Twitch"
      }
    };

    function Yw(ww) {
      let {
        platform: dw
      } = ww;
      const xw = "youtube" === dw;
      return (0, mw.jsxs)("span", {
        className: Kw()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: xw
        }),
        children: [xw && (0, mw.jsx)(Hw.b, {
          variant: "white"
        }), !xw && (0, mw.jsx)(Ow.b, {
          name: Dw[dw].icon,
          kit: "brands"
        })]
      })
    }

    function tw(ww) {
      let {
        platform: dw,
        link: xw,
        editable: sw,
        userContext: Kw,
        onLinksUpdated: Hw
      } = ww;
      const {
        t: tw
      } = (0, vw.I)(), Mw = Dw[dw];
      if (!xw && !sw) return null;

      function nw() {
        var ww;
        if (!Kw || !Hw) return;
        Cw.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Mw.name
            }
          },
          prefixText: ow.o[dw],
          placeholderText: "playBloxd",
          initialValue: null !== (ww = null === xw || void 0 === xw ? void 0 : xw.handle) && void 0 !== ww ? ww : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: xw ? "general:remove" : void 0
        }).getResult().then((async ww => {
          if ("notificationTornDown" !== ww && null !== ww) try {
            "submit" === ww.type ? await Sw.d.setSocialLink(Kw, dw, ww.value) : await Sw.d.clearSocialLink(Kw, dw), Hw()
          } catch (xw) {
            console.error("Failed to update social link", xw), Cw.NotificationProvider.showAlertPopup({
              title: xw.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (xw) {
        const ww = `@${xw.handle}`;
        return (0, mw.jsxs)(bw.e, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": Mw.color
          },
          href: xw.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, mw.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, mw.jsx)(Yw, {
              platform: dw
            }), (0, mw.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, mw.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: ww
              })
            })]
          }), sw && (0, mw.jsx)(bw.e, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Ww.hb)({
              stopPropagation: !0
            }),
            onClick: ww => {
              ww.stopPropagation(), ww.preventDefault(), nw()
            },
            children: (0, mw.jsx)(Ow.b, {
              name: "pen-to-square"
            })
          }), !sw && (0, mw.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, mw.jsx)(Ow.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, mw.jsxs)(bw.e, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": Mw.color
        },
        ...(0, Ww.hb)(),
        onClick: () => {
          nw()
        },
        children: [(0, mw.jsx)(Yw, {
          platform: dw
        }), (0, mw.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, mw.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Mw.name
          }), (0, mw.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: tw("homePage:profileSocialLinkAdd")
          })]
        }), (0, mw.jsx)(bw.e, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, mw.jsx)(Ow.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Mw(ww) {
      let {
        socialLinks: dw,
        editable: xw = !1,
        userContext: sw,
        onLinksUpdated: Kw
      } = ww;
      if (!xw && 0 === dw.length) return null;
      const vw = new Map(dw.map((ww => [ww.platform, ww]))),
        Ow = xw ? ow.m : dw.map((ww => ww.platform));
      return (0, mw.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, mw.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: Ow.map((ww => (0, mw.jsx)(tw, {
            platform: ww,
            link: vw.get(ww),
            editable: xw,
            userContext: sw,
            onLinksUpdated: Kw
          }, ww)))
        })
      })
    }
  },
  39995: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Kw
    });
    var sw = xw(1446);

    function Kw(ww) {
      let {
        title: dw
      } = ww;
      return (0, sw.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, sw.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: dw
        })
      })
    }
  },
  39548: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      prefetchStoreOffers: () => Ow
    });
    var sw = xw(14),
      Kw = xw(5493),
      ow = xw(2584),
      vw = xw(10684);

    function Ow(ww) {
      let dw = !1;
      (0, ow.e)((() => {
        (0, Kw.h)();
        (dw || void 0 === ww ? "landingPage" === sw.c.get("gameState") : ww) && (0, vw.b)()
      })), dw = !0
    }
  },
  39935: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => vw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1446);

    function vw(ww) {
      let {
        owned: dw,
        total: xw
      } = ww;
      return xw <= 1 ? null : (0, ow.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: xw
        }, ((ww, xw) => (0, ow.jsx)("span", {
          className: Kw()("TierPip", {
            Filled: xw < dw
          })
        }, xw)))
      })
    }
  },
  39858: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Hw,
      g: () => Yw,
      i: () => tw
    });
    var sw = xw(66),
      Kw = xw(486),
      ow = xw(14),
      vw = xw(1428),
      Ow = xw(5330),
      Ww = xw(5338),
      Sw = xw(17);
    let Cw = null;

    function Hw() {
      Cw = null
    }

    function bw(ww) {
      const dw = ww.getOwnedCosmeticPacks(),
        xw = (0, Ww.d)(ww.dailyDrop, dw);
      return (ww, sw) => (0, Ow.z)(ww, sw, dw) || (0, Ww.f)(xw, ww, sw)
    }

    function mw(ww, dw) {
      const xw = {};
      for (const sw of Object.keys(ww)) {
        const Kw = ww[sw];
        void 0 !== Kw && dw(sw, Kw) && (xw[sw] = Kw)
      }
      return xw
    }

    function Dw(ww, dw) {
      return null === Cw || (0, vw.G)(ww) !== Kw.r.CUSTOMISATION || Cw.account !== dw ? null : Cw
    }

    function Yw(ww) {
      (0, sw.useEffect)((() => {
        Hw()
      }), []);
      const [dw] = (0, sw.useState)((() => {
        const dw = Dw(ow.c.get("menuStack"), ww.whamm);
        if (null === dw) return null;
        const xw = function(ww, dw, xw, sw, Kw) {
          const ow = {},
            vw = {};
          let Ow = !1,
            Ww = !1;
          for (const Cw of Object.keys(ww)) {
            const Sw = ww[Cw];
            if (void 0 === Sw || xw[Cw] !== sw[Cw]) continue;
            const Hw = Kw(Cw, Sw);
            dw[Cw] !== Sw || Hw ? (ow[Cw] = Sw, vw[Cw] = Hw, Ow ||= Hw) : Ww = !0
          }
          if (!Ow) return {};
          if (!Ww) return ow;
          const Sw = {};
          for (const Cw of Object.keys(ow)) vw[Cw] && (Sw[Cw] = ow[Cw]);
          return Sw
        }(dw.triedOn, dw.lockedThen, dw.worn, ww.getPlayerCosmetics(), bw(ww));
        return {
          ...dw,
          triedOn: xw
        }
      }));
      return dw
    }

    function tw(ww, dw, xw) {
      const Ow = (0, sw.useRef)({
        userContext: ww,
        state: dw,
        scrollTop: xw
      });
      Ow.current = {
        userContext: ww,
        state: dw,
        scrollTop: xw
      }, (0, sw.useEffect)((() => () => {
        const ww = Ow.current;
        ! function(ww, dw) {
          const xw = (0, vw.r)(ww, Kw.r.CUSTOMISATION) && (0, vw.G)(ww) !== Kw.r.CUSTOMISATION;
          Cw = xw ? dw : null
        }(ow.c.get("menuStack"), function(ww, dw, xw, sw) {
          return {
            ...dw,
            account: ww.whamm,
            scrollTop: xw,
            worn: {
              ...ww.getPlayerCosmetics()
            },
            lockedThen: mw(dw.triedOn, sw)
          }
        }(ww.userContext, ww.state, ww.scrollTop(), bw(ww.userContext)))
      }), [])
    }
    Sw.m.subscribe("appManagerUpdated|menuStack", (ww => {
      ! function(ww) {
        null === Cw || (0, vw.r)(ww, Kw.r.CUSTOMISATION) || (Cw = null)
      }(ww)
    }))
  },
  39954: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Sw,
      h: () => Ww,
      i: () => Ow
    });
    var sw = xw(149);
    const Kw = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let ow = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      vw = Kw;
    new Map, new Map, new Map;

    function Ow(ww) {
      var dw;
      return null !== (dw = (0, sw.e)(ow, ww)) && void 0 !== dw ? dw : null
    }

    function Ww(ww) {
      var dw;
      return null !== (dw = (0, sw.e)(vw, ww)) && void 0 !== dw ? dw : null
    }

    function Sw(ww, dw) {
      const xw = ww[dw];
      return void 0 === xw || null === ("pet" === dw ? Ow(xw) : Ww(xw)) ? null : xw
    }
  },
  39845: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => ow,
      h: () => vw,
      k: () => Ww,
      m: () => Sw,
      p: () => Ow
    });
    var sw = xw(106),
      Kw = xw(2582);
    const ow = ".bloxdreplay",
      vw = "application/octet-stream";

    function Ow() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${ow}`
    }

    function Ww() {
      return !(0, sw.isMobileApp)()
    }

    function Sw(ww) {
      let dw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ow();
      return (0, Kw.e)(new Blob([ww], {
        type: vw
      }), dw), dw
    }
  },
  10813: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      g: () => ow
    });
    var sw = xw(10795);
    let Kw = {
      open: async () => {
        throw new Error(sw.c.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function ow(ww) {
      Kw = ww
    }

    function vw() {
      return Kw
    }
  },
  10795: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => vw,
      d: () => Sw,
      e: () => Cw,
      g: () => Ww
    });
    var sw = xw(17);
    const Kw = 1500,
      ow = 1e3,
      vw = {
        recordingStarted: {
          text: "Started recording",
          type: "Success"
        },
        recordingStopped: {
          text: "Stopped recording",
          type: "Success"
        },
        recordingSaved: {
          text: "Recording saved",
          type: "Success"
        },
        clipSaved: {
          text: "Clip saved",
          type: "Success"
        },
        limitReached: {
          text: "Your recording reached its size limit, so it was saved.",
          type: "Warning"
        },
        recordingDiscarded: {
          text: "Your recording stopped and couldn't be saved.",
          type: "Error"
        },
        recordingTurnedOff: {
          text: "This game turned off recording, so your recording was discarded",
          type: "Error",
          timeoutMs: 3e3
        },
        recordingFailed: {
          text: "Your recording couldn't be saved, so try again.",
          type: "Error"
        },
        clipFailed: {
          text: "Your clip couldn't be saved, so try again.",
          type: "Error"
        },
        clipEmpty: {
          text: "Clip buffer is empty",
          type: "Error"
        },
        clippingNotOn: {
          text: "Clipping is not enabled",
          type: "Error"
        },
        disallowed: {
          text: "Recording is turned off in this game",
          type: "Error"
        },
        closeViewerFirst: {
          text: "Close Replay Mode to start recording",
          type: "Error"
        },
        appCantSave: {
          text: "Saving replays and videos isn't in the app yet, so use bloxd.io in a browser.",
          type: "Error",
          timeoutMs: 3e3
        },
        saveBusy: {
          text: "Wait for the last save to finish, then try again.",
          type: "Error"
        },
        saveClosed: {
          text: "The replay closed or changed before it was saved, so save it again.",
          type: "Error"
        },
        cantOpen: {
          text: "This replay can't be opened, so try a different file.",
          type: "Error"
        },
        replayTooOld: {
          text: "This replay was made with an older version of Bloxd and can't be opened.",
          type: "Error"
        },
        replayNotKept: {
          text: "Bloxd updated as your replay opened, so open it again.",
          type: "Error"
        },
        matchDownloading: {
          text: "Loading the match's replay",
          type: "Success",
          timeoutMs: 12e4
        },
        matchNotKept: {
          text: "This match's replay is no longer kept.",
          type: "Error"
        },
        matchDownloadFailed: {
          text: "The match's replay didn't load, so try again shortly.",
          type: "Error"
        },
        cropFailed: {
          text: "The crop didn't work, so try again.",
          type: "Error"
        },
        cropBusy: {
          text: "Wait for the crop to finish, then try again.",
          type: "Error"
        },
        viewerLoadFailed: {
          text: "The replay viewer didn't load, so try again.",
          type: "Error"
        },
        coreStopped: {
          text: "Reload the page to watch another replay.",
          type: "Error"
        }
      },
      Ow = new Set(Object.values(vw).filter((ww => "Error" === ww.type)).map((ww => ww.text)));

    function Ww(ww) {
      return ww instanceof Error && Ow.has(ww.message) ? ww.message : void 0
    }

    function Sw(ww) {
      sw.m.Mb("hideBottomMessage", ww.text)
    }

    function Cw(ww) {
      var dw;
      const xw = null !== (dw = ww.timeoutMs) && void 0 !== dw ? dw : "Error" === ww.type ? Kw : ow;
      sw.m.Mb("showBottomMessage", {
        message: ww.text,
        timeoutLength: xw,
        type: ww.type
      })
    }
  },
  39806: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => ow,
      g: () => Kw
    });
    var sw = xw(14);

    function Kw(ww, dw) {
      return ww && !dw
    }

    function ow() {
      return Kw(sw.c.get("isTouchScreen"), sw.c.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  39945: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw
    });
    const sw = (0, xw(1985).k)((ww => ww.PadLobbyShortcuts))
  },
  39939: (ww, dw, xw) => {
    xw.d(dw, {
      C: () => Ww,
      E: () => Cw,
      G: () => nw,
      c: () => ow,
      d: () => Kw,
      f: () => Ow,
      i: () => Hw,
      j: () => Sw,
      l: () => vw,
      p: () => Yw,
      r: () => tw,
      s: () => Vw,
      v: () => mw,
      y: () => bw
    });
    var sw = xw(161);
    const Kw = "bedwarsHud:",
      ow = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function vw(ww) {
      if ("" !== ww) return {
        "--team": (0, sw.N)(ww),
        "--teamText": (0, sw.R)(ww)
      }
    }

    function Ow(ww) {
      return `${(0,sw.L)(ww)} Bed`
    }

    function Ww(ww) {
      const dw = /^_?(\w+) Bed$/.exec(ww);
      return dw ? (0, sw.B)(dw[1]) : null
    }

    function Sw(ww, dw) {
      return ww(`${Kw}team_${dw}`)
    }

    function Cw(ww, dw) {
      return [...ww.filter((ww => {
        let [xw] = ww;
        return xw === dw
      })), ...ww.filter((ww => {
        let [xw] = ww;
        return xw !== dw
      }))]
    }

    function Hw(ww, dw) {
      return ww(`${Kw}phase_${dw}`)
    }

    function bw(ww) {
      switch (ww) {
        case "moonstone2":
        case "moonstone3":
          return "Moonstone";
        case "diamond2":
        case "diamond3":
          return "Diamond";
        case "centreGensRare":
          return "Rare Lucky Block";
        case "outerGensSuper":
          return "Super Lucky Block";
        case "bedsGone":
          return "Red Bed";
        case "unfortifyBeds":
        case "slowerRespawns":
          return null
      }
    }

    function mw(ww) {
      return "slowerRespawns" === ww ? "hourglass" : "shield-halved"
    }
    const Dw = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function Yw(ww, dw, xw) {
      return Dw.has(dw) ? ww(`${Kw}upgrade_${dw}`, {
        level: (0, sw.D)(xw)
      }) : ww("alarm" === dw && xw >= 2 ? `${Kw}upgrade_recallAlarm` : `${Kw}upgrade_${dw}`)
    }

    function tw(ww) {
      return ww.chest ? null : ow.map((dw => {
        let xw = 0;
        for (const Kw of ww.player) {
          var sw;
          if ((null === Kw || void 0 === Kw ? void 0 : Kw.name) === dw) xw += null !== (sw = Kw.amount) && void 0 !== sw ? sw : 1
        }
        return xw
      })).join(",")
    }

    function Mw(ww) {
      return ww.split(",").map(Number)
    }

    function nw(ww, dw) {
      const xw = null === dw ? void 0 : Mw(dw);
      return Object.fromEntries(ow.map(((dw, sw) => {
        var Kw;
        const ow = ww[dw],
          vw = null !== (Kw = null === ow || void 0 === ow ? void 0 : ow.amount) && void 0 !== Kw ? Kw : 0,
          Ow = null === ow || void 0 === ow ? void 0 : ow.inventoryAmount;
        return [dw, xw && void 0 !== Ow ? Math.max(0, vw + xw[sw] - Ow) : vw]
      })))
    }

    function Vw(ww, dw) {
      const xw = Mw(dw);
      return ow.every(((dw, sw) => {
        var Kw;
        return (null === (Kw = ww[dw]) || void 0 === Kw ? void 0 : Kw.inventoryAmount) === xw[sw]
      }))
    }
  },
  8742: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw.h,
      i: () => Kw,
      l: () => sw.o
    });
    var sw = xw(8748);
    const Kw = [!1, !0].flatMap((ww => ["terrain", "liquid", "model", "sky"].map((dw => ({
      strict: ww,
      program: dw
    })))))
  },
  11024: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      e: () => ow
    });
    var sw = xw(30);
    const Kw = "shaderPack";
    async function ow() {
      var ww;
      let dw = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (ww = await sw.h.getItem(Kw, dw)) && void 0 !== ww ? ww : null
    }
  },
  39584: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => nw,
      f: () => Sw,
      h: () => Yw,
      k: () => Dw
    });
    var sw = xw(456),
      Kw = xw(1635),
      ow = xw(1584),
      vw = xw(1481),
      Ow = xw(2572);
    const Ww = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Sw(ww) {
      return Ww[ww]
    }

    function Cw(ww) {
      return (0, Ow.b)(ww) ? "outdated" : ww instanceof sw.d ? 429 === ww.httpCode ? "busy" : "server" : "offline"
    }

    function Hw(ww, dw, xw) {
      return (0, vw.postJsonWithMetricsCookiesAndJsonResponse)(`${ow.clientSideServerUrls.indexUrl}${dw}`, xw, {
        retries: 3
      }, ww.getMetricsCookies()).catch((ww => (console.error("Bad response from the server when trying to change name:", dw, ww), {
        outcome: "failed",
        failure: Cw(ww)
      })))
    }

    function bw(ww) {
      return "outcome" in ww && "failed" === ww.outcome
    }

    function mw(ww) {
      return console.error("Error when trying to get with new name from DB", ww), {
        outcome: "refused",
        message: ww
      }
    }
    async function Dw(ww) {
      const dw = await Hw(ww, "/index/name/random", {});
      return bw(dw) ? dw : "err" in dw ? mw(dw.err) : (ww.setPlayerName(dw.name), {
        outcome: "changed",
        name: dw.name
      })
    }
    async function Yw(ww, dw) {
      const xw = await Hw(ww, "/index/name/update", {
        name: dw
      });
      return bw(xw) ? xw : "err" in xw ? mw(xw.err) : xw.nameExists ? {
        outcome: "taken"
      } : (ww.setPlayerName(dw), {
        outcome: "changed",
        name: dw
      })
    }

    function tw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const sw = 1 === dw ? 1 : 10 ** (dw - 1),
        ow = String(sw + Math.floor(xw() * (10 ** dw - sw)));
      return `${ww.slice(0,Kw.j-dw)}${ow}`
    }
    const Mw = [1, 2, 3, 4];
    async function nw(ww, dw) {
      const xw = await Yw(ww, dw);
      if ("taken" !== xw.outcome) return xw;
      for (const sw of Mw) {
        const xw = tw(dw, sw),
          Kw = await Yw(ww, xw);
        if ("taken" !== Kw.outcome) return Kw
      }
      return {
        outcome: "taken"
      }
    }
  },
  39794: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      f: () => ow,
      g: () => vw
    });
    var sw = xw(39656);
    let Kw = null;

    function ow(ww) {
      Kw = null === ww ? null : {
        ...ww
      }
    }

    function vw(ww) {
      return null === Kw ? ww : {
        horizontal: Math.min(ww.horizontal, Kw.horizontal),
        vertical: Math.min(ww.vertical, Kw.vertical)
      }
    }

    function Ow(ww) {
      const [dw, xw] = (0, sw.c)(ww);
      return null === Kw ? [dw, xw] : [Math.max(ww[0], Math.min(dw, Kw.horizontal)), Math.max(ww[1], Math.min(xw, Kw.vertical))]
    }
  },
  39792: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Ow,
      e: () => Ww
    });
    var sw = xw(14);
    const Kw = 24,
      ow = "farNametags",
      vw = 1e5;

    function Ow() {
      var ww;
      return null === (ww = sw.c.get("showDistantNametags")) || void 0 === ww || ww
    }

    function Ww() {
      var ww;
      return null !== (ww = function() {
        const ww = new URLSearchParams(window.location.search).get(ow),
          dw = null === ww || "" === ww ? NaN : Number(ww);
        return Number.isFinite(dw) && dw >= 0 ? Math.min(dw, vw) : null
      }()) && void 0 !== ww ? ww : Ow() ? 0 : Kw
    }
  },
  10384: (ww, dw, xw) => {
    function sw(ww) {
      let dw = ow[ww];
      const xw = ww.split(" ");
      if (xw.splice(xw.length - 2, 2), xw.length > 0) {
        const ww = xw.join(" "),
          sw = Kw[ww];
        sw && (dw = sw)
      }
      return dw
    }
    xw.d(dw, {
      e: () => ow,
      h: () => sw
    });
    const Kw = {
        Black: [29, 29, 33],
        Red: [176, 46, 38],
        Green: [94, 124, 22],
        Brown: [131, 84, 50],
        Blue: [60, 68, 170],
        Purple: [137, 50, 184],
        Cyan: [22, 156, 156],
        "Light Gray": [157, 157, 151],
        Gray: [71, 79, 82],
        Pink: [243, 139, 170],
        Lime: [128, 199, 31],
        Yellow: [254, 216, 61],
        "Light Blue": [58, 179, 218],
        Magenta: [199, 78, 189],
        Orange: [249, 128, 29],
        White: [249, 255, 254]
      },
      ow = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10532: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = {
      "skyblock:forged:astral-astral-astral": {
        name: "Heart of the Cosmos",
        lore: "Three shards of the night sky, forged as one. The stars answer whoever holds it.",
        damageMultiplier: 1.8,
        cooldownMultiplier: .8,
        ability: "starfall"
      },
      "skyblock:forged:astral-moonstone-sanguine": {
        name: "Eclipse Edge",
        lore: "Moonlight over starlight over blood: the sky goes dark wherever it is drawn.",
        damageMultiplier: 1.7,
        cooldownMultiplier: .81,
        ability: "eclipseField"
      },
      "skyblock:forged:astral-diamond-moonstone": {
        name: "Starcutter",
        lore: "A blade so sharp the Forge Mother swears it once cut a falling star in two.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:astral-sanguine-magmasteel": {
        name: "Triune Flame",
        lore: "Each of Lord Vulcan's three faces, bound into one burning edge.",
        damageMultiplier: 1.65,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-magmasteel-magmasteel": {
        name: "Vulcan's Bane",
        lore: "Forged in the heat of his own rift. It remembers the way down.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "magmaWave"
      },
      "skyblock:forged:magmasteel-astral-sanguine": {
        name: "Comet's Wake",
        lore: "It leaves a trail of fire through the air, like something falling from very far up.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "starfall"
      },
      "skyblock:forged:magmasteel-sanguine-astral": {
        name: "Vulcan's Ruin",
        lore: "The Forge Mother made only one, then sat down for a long while.",
        damageMultiplier: 1.6,
        cooldownMultiplier: .83,
        ability: "warcry"
      },
      "skyblock:forged:magmasteel-iron-stone": {
        name: "Forgehand",
        lore: "A smith's sword: plain to look at, and it hits like a hammer.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .9,
        ability: "quake"
      },
      "skyblock:forged:sanguine-sanguine-sanguine": {
        name: "Crimson Covenant",
        lore: "It drinks, and so do you.",
        damageMultiplier: 1.53,
        cooldownMultiplier: .83,
        ability: "bloodPact"
      },
      "skyblock:forged:sanguine-astral-moonstone": {
        name: "Nightbloom",
        lore: "A red flower that only opens after dark.",
        damageMultiplier: 1.56,
        cooldownMultiplier: .83,
        ability: "eclipseField"
      },
      "skyblock:forged:sanguine-iron-wood": {
        name: "Butcher's Oath",
        lore: "Heavy, honest and always hungry.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .95,
        ability: "bloodPact"
      },
      "skyblock:forged:moonstone-moonstone-moonstone": {
        name: "Lunar Requiem",
        lore: "Swung, it leaves a pale arc that lingers like a second moon.",
        damageMultiplier: 1.35,
        cooldownMultiplier: .85,
        ability: "moonDash"
      },
      "skyblock:forged:moonstone-astral-moonstone": {
        name: "Silver Tide",
        lore: "Pulled by the same moon that pulls the sea.",
        damageMultiplier: 1.4,
        cooldownMultiplier: .84,
        ability: "moonDash"
      },
      "skyblock:forged:diamond-diamond-diamond": {
        name: "Prism Fang",
        lore: "Every facet catches a different light, and every strike finds a different weakness.",
        damageMultiplier: 1.29,
        cooldownMultiplier: .88,
        ability: "gildedEdge",
        traits: {
          crit: 1.8
        }
      },
      "skyblock:forged:diamond-moonstone-gold": {
        name: "Jeweller's Pride",
        lore: "Too pretty to fight with. Fight with it anyway.",
        damageMultiplier: 1.24,
        cooldownMultiplier: .91,
        ability: "gildedEdge"
      },
      "skyblock:forged:gold-gold-gold": {
        name: "King's Ransom",
        lore: "Worth more than the treasure it guards.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .91,
        ability: "gildedEdge",
        traits: {
          coins: 2.5
        }
      },
      "skyblock:forged:gold-moonstone-gold": {
        name: "Midas Moon",
        lore: "Mobs it fells seem to rattle with coins.",
        damageMultiplier: 1.18,
        cooldownMultiplier: .92,
        ability: "gildedEdge",
        traits: {
          coins: 2,
          bossBane: .6
        }
      },
      "skyblock:forged:iron-iron-iron": {
        name: "Old Faithful",
        lore: "It has never let anyone down. It never will.",
        damageMultiplier: 1.15,
        cooldownMultiplier: .94,
        ability: "warcry"
      },
      "skyblock:forged:iron-wood-wood": {
        name: "Militia Blade",
        lore: "Handed out at the outpost gate when the rift first opened.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "warcry"
      },
      "skyblock:forged:stone-stone-stone": {
        name: "Quarryman's Cleaver",
        lore: "Chipped from one block of stone, handle and all.",
        damageMultiplier: 1.09,
        cooldownMultiplier: .97,
        ability: "quake"
      },
      "skyblock:forged:wood-wood-wood": {
        name: "Lorenzo's Lesson",
        lore: "Courage matters more than the blade. This one is mostly courage.",
        damageMultiplier: 1.06,
        cooldownMultiplier: .97,
        ability: "warcry"
      }
    }
  },
  10608: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Kw,
      c: () => vw
    });
    const sw = [{
      threshold: 10n ** 180n,
      suffix: "NoQig"
    }, {
      threshold: 10n ** 177n,
      suffix: "OcQig"
    }, {
      threshold: 10n ** 174n,
      suffix: "SpQig"
    }, {
      threshold: 10n ** 171n,
      suffix: "SQig"
    }, {
      threshold: 10n ** 168n,
      suffix: "QiQig"
    }, {
      threshold: 10n ** 165n,
      suffix: "QaQig"
    }, {
      threshold: 10n ** 162n,
      suffix: "TQig"
    }, {
      threshold: 10n ** 159n,
      suffix: "DQig"
    }, {
      threshold: 10n ** 156n,
      suffix: "UQig"
    }, {
      threshold: 10n ** 153n,
      suffix: "Qig"
    }, {
      threshold: 10n ** 150n,
      suffix: "NoQag"
    }, {
      threshold: 10n ** 147n,
      suffix: "OcQag"
    }, {
      threshold: 10n ** 144n,
      suffix: "SpQag"
    }, {
      threshold: 10n ** 141n,
      suffix: "SQag"
    }, {
      threshold: 10n ** 138n,
      suffix: "QiQag"
    }, {
      threshold: 10n ** 135n,
      suffix: "QaQag"
    }, {
      threshold: 10n ** 132n,
      suffix: "TQag"
    }, {
      threshold: 10n ** 129n,
      suffix: "DQag"
    }, {
      threshold: 10n ** 126n,
      suffix: "UQag"
    }, {
      threshold: 10n ** 123n,
      suffix: "Qag"
    }, {
      threshold: 10n ** 120n,
      suffix: "NoTg"
    }, {
      threshold: 10n ** 117n,
      suffix: "OcTg"
    }, {
      threshold: 10n ** 114n,
      suffix: "SpTg"
    }, {
      threshold: 10n ** 111n,
      suffix: "STg"
    }, {
      threshold: 10n ** 108n,
      suffix: "QiTg"
    }, {
      threshold: 10n ** 105n,
      suffix: "QaTg"
    }, {
      threshold: 10n ** 102n,
      suffix: "TTg"
    }, {
      threshold: 10n ** 99n,
      suffix: "DTg"
    }, {
      threshold: 10n ** 96n,
      suffix: "UTg"
    }, {
      threshold: 10n ** 93n,
      suffix: "Tg"
    }, {
      threshold: 10n ** 90n,
      suffix: "NoVg"
    }, {
      threshold: 10n ** 87n,
      suffix: "OcVg"
    }, {
      threshold: 10n ** 84n,
      suffix: "SpVg"
    }, {
      threshold: 10n ** 81n,
      suffix: "SVg"
    }, {
      threshold: 10n ** 78n,
      suffix: "QiVg"
    }, {
      threshold: 10n ** 75n,
      suffix: "QaVg"
    }, {
      threshold: 10n ** 72n,
      suffix: "TVg"
    }, {
      threshold: 10n ** 69n,
      suffix: "DVg"
    }, {
      threshold: 10n ** 66n,
      suffix: "UVg"
    }, {
      threshold: 10n ** 63n,
      suffix: "Vg"
    }, {
      threshold: 10n ** 60n,
      suffix: "NoD"
    }, {
      threshold: 10n ** 57n,
      suffix: "OcD"
    }, {
      threshold: 10n ** 54n,
      suffix: "SpD"
    }, {
      threshold: 10n ** 51n,
      suffix: "SD"
    }, {
      threshold: 10n ** 48n,
      suffix: "QiD"
    }, {
      threshold: 10n ** 45n,
      suffix: "QaD"
    }, {
      threshold: 10n ** 42n,
      suffix: "TD"
    }, {
      threshold: 10n ** 39n,
      suffix: "DD"
    }, {
      threshold: 10n ** 36n,
      suffix: "UD"
    }, {
      threshold: 10n ** 33n,
      suffix: "D"
    }, {
      threshold: 10n ** 30n,
      suffix: "No"
    }, {
      threshold: 10n ** 27n,
      suffix: "Oc"
    }, {
      threshold: 10n ** 24n,
      suffix: "Sep"
    }, {
      threshold: 10n ** 21n,
      suffix: "S"
    }, {
      threshold: 10n ** 18n,
      suffix: "Qi"
    }, {
      threshold: 10n ** 15n,
      suffix: "Qa"
    }, {
      threshold: 10n ** 12n,
      suffix: "T"
    }, {
      threshold: 10n ** 9n,
      suffix: "B"
    }, {
      threshold: 10n ** 6n,
      suffix: "M"
    }, {
      threshold: 1000n,
      suffix: "K"
    }];

    function Kw(ww) {
      let dw, xw = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof ww) {
        if (!Number.isFinite(ww)) return "0";
        if (Math.abs(ww) < 100) {
          const dw = ww < 0 ? "-" : "",
            xw = Math.abs(ww);
          return xw >= 10 ? `${dw}${xw.toFixed(1).replace(/\.0$/,"")}` : `${dw}${xw.toFixed(2).replace(/\.?0+$/,"")}`
        }
        dw = BigInt(Math.floor(ww))
      } else dw = ww;
      const Kw = dw < 0n ? -dw : dw,
        ow = dw < 0n ? "-" : "",
        vw = Kw.toString();
      if (vw.length <= xw) return `${ow}${vw}`;
      const Ow = 3 * Math.floor((vw.length - 1) / 3);
      if (Ow < 3) return `${ow}${vw}`;
      if (Ow > 3 * sw.length) {
        const ww = vw[0],
          dw = vw.slice(1, 3).replace(/0+$/, "");
        return `${ow}${dw?`${ww}.${dw}`:ww}e${vw.length-1}`
      }
      const {
        threshold: Ww,
        suffix: Sw
      } = sw[sw.length - Ow / 3], Cw = Kw / Ww, Hw = Number(1000n * (Kw % Ww) / Ww), bw = Number(Cw) + Hw / 1e3;
      let mw;
      return mw = bw >= 100 ? Math.floor(bw).toString() : bw >= 10 ? bw.toFixed(1).replace(/\.0$/, "") : bw.toFixed(2).replace(/\.?0+$/, ""), `${ow}${mw}${Sw}`
    }
    const ow = sw.map((ww => {
      let {
        threshold: dw,
        suffix: xw
      } = ww;
      return {
        threshold: Number(dw),
        suffix: xw
      }
    })).filter((ww => {
      let {
        threshold: dw
      } = ww;
      return Number.isFinite(dw)
    }));

    function vw(ww) {
      const dw = Math.abs(ww),
        xw = ww < 0 ? "-" : "";
      for (const {
          threshold: sw,
          suffix: Kw
        }
        of ow)
        if (dw >= sw) {
          const ww = dw / sw;
          if (ww >= 1e3) return `${xw}${dw.toExponential(2).replace("e+","e")}`;
          let ow;
          return ow = ww >= 100 ? Math.floor(ww).toString() : ww >= 10 ? ww.toFixed(1).replace(/\.0$/, "") : ww.toFixed(2).replace(/\.?0+$/, ""), `${xw}${ow}${Kw}`
        } return `${xw}${dw}`
    }
  },
  39656: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw
    });
    var sw = xw(952);

    function Kw(ww) {
      return [Math.max(sw.f.maxChunkHorizAddDistance, ww[0]), Math.max(sw.f.maxChunkVertAddDistance, ww[1])]
    }
  },
  10369: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw,
      i: () => Mw,
      k: () => Dw,
      o: () => Hw,
      p: () => bw
    });
    var sw = xw(10376),
      Kw = xw(10386),
      ow = xw(10384),
      vw = xw(149);
    const Ow = new Set(["Air", "Unloaded", "temp"]),
      Ww = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Sw = new Set(sw.d);

    function Cw(ww) {
      var dw;
      return !Ow.has(ww) && !Ww.test(ww) && (null === (dw = (0, vw.e)(Kw.g, ww)) || void 0 === dw ? void 0 : dw.name) === ww
    }

    function Hw(ww) {
      return Sw.has(ww)
    }

    function bw(ww) {
      return Cw(ww) || Hw(ww)
    }
    const mw = ["SuperGem", "MemberCore"];

    function Dw(ww) {
      return mw.includes(ww)
    }
    let Yw = null;

    function tw() {
      return null === Yw && (Kw.d.finish(), Yw = Object.keys(Kw.g).filter(Cw).sort(((ww, dw) => Number(void 0 === Kw.g[ww].type) - Number(void 0 === Kw.g[dw].type)))), Yw
    }

    function Mw(ww) {
      var dw, xw;
      return ("GrayscaleArmour" === (null === (dw = (0, vw.e)(Kw.g, ww)) || void 0 === dw ? void 0 : dw.type) || Object.hasOwn(ow.e, ww)) && null !== (xw = (0, ow.h)(ww)) && void 0 !== xw ? xw : null
    }
  },
  10376: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => sw,
      d: () => Kw
    });
    const sw = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Kw = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10508: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => Kw,
      f: () => ow
    });
    var sw = xw(10431);
    const Kw = "Air",
      ow = new sw.g(Kw, 0, "", (0, sw.q)(""))
  },
  40047: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => sw
    });
    const sw = 10
  },
  39856: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw,
      g: () => Kw,
      h: () => Ow,
      j: () => ow,
      l: () => vw
    });
    const sw = 4194304,
      Kw = 16777216,
      ow = 25,
      vw = 4096,
      Ow = 8192
  },
  39849: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => ow,
      f: () => Ww,
      g: () => Kw,
      h: () => Ow,
      i: () => vw,
      l: () => Cw,
      p: () => Sw,
      r: () => Hw
    });
    var sw = xw(39856);
    const Kw = "/v1/part",
      ow = "/v1/finish",
      vw = "/v1/release",
      Ow = "/v1/relay",
      Ww = sw.e,
      Sw = 6e4,
      Cw = 15e3;

    function Hw(ww) {
      return Math.ceil(ww / 16384 * 1e3)
    }
  },
  40037: () => {},
  8748: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => bw,
      b: () => Ow,
      f: () => vw,
      h: () => sw,
      l: () => Yw,
      m: () => Hw,
      o: () => Kw,
      s: () => ow,
      u: () => Sw,
      w: () => Cw
    });
    const sw = 5;

    function Kw(ww) {
      return ww === sw
    }

    function ow(ww) {
      return [...ww.features]
    }
    const vw = 262144,
      Ow = 256,
      Ww = 256;

    function Sw(ww) {
      if ("object" !== typeof ww || null === ww || Array.isArray(ww)) return "The pack has no files.";
      const dw = [];
      for (const [xw, sw] of Object.entries(ww)) {
        if ("string" !== typeof sw) return `${xw} isn't text.`;
        dw.push({
          path: xw,
          source: sw
        })
      }
      return dw.sort(((ww, dw) => Hw(ww.path, dw.path))),
        function(ww) {
          if (0 === ww.length) return "The pack has no .wgsl files.";
          if (ww.length > Ow) return `The pack has more than ${Ow} .wgsl files.`;
          const dw = new Set;
          for (const {
              path: xw
            }
            of ww) {
            const ww = mw(xw);
            if (null !== ww) return ww;
            if (dw.has(xw)) return `The pack has two files at ${xw}.`;
            dw.add(xw)
          }
          return bw(ww) > vw ? `The pack's .wgsl files are over ${vw/1024} KB in total.` : null
        }(dw) ?? dw
    }

    function Cw(ww) {
      const dw = {};
      for (const xw of ww) dw[xw.path] = xw.source;
      return dw
    }

    function Hw(ww, dw) {
      return ww < dw ? -1 : ww > dw ? 1 : 0
    }

    function bw(ww) {
      const dw = new TextEncoder;
      let xw = 0;
      for (const {
          source: sw
        }
        of ww) xw += dw.encode(sw).byteLength;
      return xw
    }

    function mw(ww) {
      if (!ww.toLowerCase().endsWith(".wgsl")) return `${ww} isn't a .wgsl file.`;
      if (ww.length > Ww) return `A file path is over ${Ww} characters.`;
      if (ww.includes("\\") || /[\u0000-\u001f]/.test(ww)) return `${ww} isn't a valid file path.`;
      return ww.split("/").some((ww => "" === ww || "." === ww || ".." === ww)) ? `${ww} isn't a valid file path.` : null
    }
    const Dw = /^(.*)\[rot\[([1-4])$/;

    function Yw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const sw = new Map;
      dw.forEach(((ww, dw) => {
        let {
          numAnimStates: xw,
          animStartIdx: Kw
        } = ww;
        for (let ow = 1; ow < xw; ow++) sw.set(Kw + ow - 1, dw)
      }));
      const Kw = Object.entries(ww),
        ow = new Map;
      for (const [Yw, tw] of Kw) {
        const ww = Dw.exec(Yw);
        "1" === ww?.[2] && ow.set(ww[1], tw + 1)
      }
      const vw = ww => {
          const dw = Dw.exec(ww);
          return dw && ow.has(dw[1]) ? {
            root: dw[1],
            rotation: Number(dw[2]) - 1
          } : null
        },
        Ow = new Set(Kw.map((ww => {
          let [dw] = ww;
          return vw(dw)?.root ?? dw
        }))),
        Ww = (ww, xw) => {
          const sw = ww.replace(/_?0$/, "");
          return (dw[xw]?.numAnimStates ?? 0) > 1 && !Ow.has(sw) ? sw : ww
        },
        Sw = new Map;
      for (const [Dw, Yw] of Kw) Sw.set(Yw, Ww(vw(Dw)?.root ?? Dw, Yw));
      const Cw = Kw.reduce(((ww, dw) => {
          let [, xw] = dw;
          return Math.max(ww, xw + 1)
        }), 0),
        Hw = Array.from({
          length: Cw
        }, ((ww, dw) => ({
          id: dw + 1,
          rotation: 0
        }))),
        bw = new Map,
        mw = new Map;
      for (const [Dw, Yw] of Kw) {
        const ww = vw(Dw),
          dw = sw.get(Yw);
        if (void 0 !== dw) {
          const xw = Sw.get(dw);
          mw.set(Dw, {
            name: Dw,
            texture: xw,
            kind: "frame"
          }), ww && !mw.has(ww.root) && mw.set(ww.root, {
            name: ww.root,
            texture: xw,
            kind: "frame"
          });
          continue
        }
        const xw = Sw.get(Yw),
          Kw = ww?.root ?? Dw;
        if (xw !== Kw && mw.set(Kw, {
            name: Kw,
            texture: xw,
            kind: "frame"
          }), ww) {
          const dw = ow.get(ww.root);
          Hw[Yw] = {
            id: dw,
            rotation: ww.rotation
          }, bw.set(xw, dw), mw.set(Dw, {
            name: Dw,
            texture: xw,
            kind: "rotation"
          })
        } else bw.set(xw, Yw + 1)
      }
      for (const Dw of bw.keys()) mw.delete(Dw);
      for (const [Dw, Yw] of xw) {
        const ww = bw.get(Yw);
        void 0 === ww || bw.has(Dw) || (bw.set(Dw, ww), mw.delete(Dw))
      }
      return {
        named: [...bw].sort(((ww, dw) => {
          let [xw] = ww, [sw] = dw;
          return xw < sw ? -1 : xw > sw ? 1 : 0
        })).map((ww => {
          let [dw, xw] = ww;
          return {
            name: dw,
            id: xw
          }
        })),
        aliases: [...mw.values()],
        layers: Hw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);