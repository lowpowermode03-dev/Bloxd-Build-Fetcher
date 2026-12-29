export const id = 163;
export const ids = [163, 296];
export const modules = {
  39877: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh
    });
    var xh = Bh(52);
    const Vh = 2e3,
      kh = 10;

    function Oh(hh) {
      let {
        waiting: bh,
        store: Bh,
        data: Oh,
        arrived: vh,
        onArrived: Zh,
        onGaveUp: Rh
      } = hh;
      const nh = (0, xh.useRef)({
        arrived: vh,
        onArrived: Zh,
        onGaveUp: Rh
      });
      nh.current = {
        arrived: vh,
        onArrived: Zh,
        onGaveUp: Rh
      }, (0, xh.useEffect)((() => {
        bh && nh.current.arrived(Oh) && nh.current.onArrived()
      }), [bh, Oh]), (0, xh.useEffect)((() => {
        if (!bh) return;
        let hh, xh = !1,
          Oh = 0;
        const vh = () => {
            hh = setTimeout((() => {
              Zh()
            }), Vh)
          },
          Zh = async () => {
            Oh++, await Bh.refresh(), xh || nh.current.arrived(Bh.getState().data) || (Oh >= kh ? nh.current.onGaveUp() : vh())
          };
        return vh(), () => {
          xh = !0, clearTimeout(hh)
        }
      }), [bh, Bh])
    }
  },
  39543: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      EverythingMenu: () => Kf
    });
    var xh = Bh(52),
      Vh = Bh(66),
      kh = Bh(1388),
      Oh = Bh(1163),
      vh = Bh(4869),
      Zh = Bh(87),
      Rh = Bh(1467),
      nh = Bh(2639),
      oh = Bh(7446),
      Wh = Bh(1860),
      Th = Bh(19),
      Hh = Bh(1334),
      th = Bh(1342),
      fh = Bh(1910),
      Xh = Bh(429),
      Kh = Bh(419),
      mh = Bh(810),
      wh = Bh(39549),
      lh = Bh(2598),
      Ch = Bh(5754),
      ih = Bh(1851),
      Yh = Bh(34),
      Qh = Bh(7293);
    const Lh = new Map([
      ["chunkHorizAddDist", "horizontal"],
      ["chunkVertAddDist", "vertical"]
    ]);

    function ph(hh) {
      return Lh.has(hh) ? nh.gameBridge.lookup("eC", null) : null
    }

    function dh(hh) {
      if (!(0, Kh.K)(Th.d.get("clientEscMenuOptions")[hh])) return Th.d.get("clientEscMenuOptions")[hh];
      const bh = ph(hh);
      return null !== bh ? bh[Lh.get(hh)] : Yh.e.getItem(hh)
    }

    function Ih(hh, bh, Bh) {
      return null !== Bh && hh >= bh && Bh > hh
    }

    function Jh(hh) {
      let bh, Bh = null;
      const xh = {
        own(xh) {
          const Vh = function(hh, bh) {
            if ((0, Kh.K)(Yh.e.getItem(hh))) return null;
            const Bh = "vertical" === Lh.get(hh) ? 1 : 0;
            return (0, lh.b)((0, oh.f)()[Bh], bh[Bh], (0, wh.d)(bh)[Bh])
          }(hh, xh);
          return void 0 !== bh && Vh === bh || (Bh = Vh), Bh
        },
        toSave(hh, Bh, Vh) {
          const kh = xh.own(Vh);
          return bh = Ih(hh, Bh, kh) ? kh : hh, bh
        }
      };
      return xh
    }

    function Sh(hh, bh, Bh) {
      return xh => {
        const Vh = bh.own(Bh);
        return Ih(xh, hh, Vh) ? `\u2066${`${Vh}\xa0\u2192\xa0${xh}`}\u2069` : String(xh)
      }
    }

    function ah(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : bh;
      if ("useTouchControls" === hh) return void(0, Qh.b)(bh);
      hh in Th.d.get("clientEscMenuOptions") && Th.d.setClientEscMenuOptions({
        [hh]: bh
      });
      const xh = ph(hh);
      null !== xh && nh.gameBridge.send("setChunkAddDistance", {
        ...xh,
        [Lh.get(hh)]: bh
      }), Yh.e.setItem(hh, Bh)
    }
    var Nh = Bh(886),
      gh = Bh(1950);
    const Fh = /party\s*voice/i;
    let sh = !1;

    function qh(hh) {
      return Object.keys(hh).some((hh => hh.startsWith("__reactFiber$")))
    }
    const zh = ".MenuBarTabs, .MenuBarTabsDropdown, .SegmentedToggle, .MenuSideBarBody, .MenuSideBarTabs";

    function ch(hh) {
      var bh;
      return (null !== (bh = hh.textContent) && void 0 !== bh ? bh : "").replace(/\s+/g, " ").trim()
    }

    function Dh(hh) {
      for (const bh of function(hh) {
          const bh = new Set;
          for (const Bh of hh.querySelectorAll(".SegmentedToggleOption, [data-pad-tab]")) bh.add(Bh);
          for (const Bh of [hh, ...hh.querySelectorAll(zh)])
            for (const hh of Bh.children) bh.add(hh);
          return [...bh]
        }(hh))
        if (!qh(bh) || !bh.matches(zh) && Fh.test(ch(bh))) return bh;
      return null
    }

    function jh(hh) {
      return hh.replace(/[^A-Za-z0-9_.-]+/g, "_").replace(/^_+|_+$/g, "")
    }
    const eh = new Set(["STYLE", "SCRIPT", "TITLE"]);

    function Gh(hh) {
      const bh = document.createTreeWalker(hh, NodeFilter.SHOW_TEXT, {
        acceptNode: hh => {
          var bh, Bh;
          return eh.has(null !== (bh = null === (Bh = hh.parentElement) || void 0 === Bh ? void 0 : Bh.tagName.toUpperCase()) && void 0 !== bh ? bh : "") ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT
        }
      });
      for (let kh = bh.nextNode(); null !== kh; kh = bh.nextNode()) {
        var Bh;
        const hh = (null !== (Bh = kh.textContent) && void 0 !== Bh ? Bh : "").normalize("NFC").replace(/^[^\p{L}]+/u, "");
        if ("" !== hh) {
          var xh, Vh;
          return (null !== (xh = null === (Vh = hh.match(/^[\p{L}\p{M}\s]*/u)) || void 0 === Vh ? void 0 : Vh[0]) && void 0 !== xh ? xh : "").split(/\s+/).filter(Boolean).slice(0, 2).join(" ")
        }
      }
      return ""
    }

    function yh(hh, bh) {
      const Bh = jh(bh).slice(0, 40) || "blank";
      return `${(jh(hh.toLowerCase())||"none").slice(0,Math.max(23,Nh.Ib-1-Bh.length))}:${Bh}`.slice(0, Nh.Ib)
    }
    var Ph = Bh(7113),
      rh = Bh(39551),
      Uh = Bh(39554),
      Ah = Bh(1924),
      Mh = Bh(1835),
      Eh = Bh(7724),
      uh = Bh(2240),
      hb = Bh(1937),
      bb = Bh(10949),
      Bb = Bh(39579),
      xb = Bh(5093),
      Vb = Bh(1364);

    function kb(hh) {
      let {
        setApplySettingsCallback: bh
      } = hh;
      const {
        clientEscMenuOptions: Bh
      } = (0, Th.m)(["clientEscMenuOptions"]), [Vh, kh] = (0, xh.useState)(!1), [Oh, vh] = (0, xh.useState)(!1), [Zh, Rh] = (0, xh.useState)(6400), [nh, oh] = (0, xh.useState)(3600), [Wh, Hh] = (0, xh.useState)(!1), [th, fh] = (0, xh.useState)(!1);

      function Xh(hh) {
        const bh = "screenshot" === hh ? vh : kh;
        bh(!0);
        const Bh = Wh ? "normals" : th ? "depth" : null;
        Bb.devTools.downloadScene(hh, {
          width: Zh,
          height: nh,
          colouring: Bh
        }).catch((hh => {
          console.error("Couldn't download the scene", hh)
        })).finally((() => {
          bh(!1)
        }))
      }
      return (0, Vb.jsxs)("div", {
        className: "DeveloperToolsCategory",
        children: [(0, Vb.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vb.jsx)("div", {
            className: "SettingLabel",
            children: "Console logs"
          }), (0, Vb.jsx)(Ah.c, {
            onClick: xb.c,
            children: "Open Console"
          })]
        }), (0, Vb.jsx)(bb.b, {
          label: "Disable Ambient Occlusion",
          checked: Bh.disableAmbientOcclusion,
          onClick: hh => {
            Th.d.setClientEscMenuOptions({
              disableAmbientOcclusion: hh
            }), bh(bb.m)
          },
          circleInfoText: "Disables ambient occlusion which is the shadow effect that makes corners and crevices darker."
        }), Bb.devTools.supports("ambientLight") && (0, Vb.jsx)(bb.i, {
          name: "Ambient Lighting Intensity",
          min: 0,
          max: 1,
          step: .01,
          initValue: Bh.ambientLightIntensity,
          onChange: hh => {
            Bb.devTools.setAmbientLightIntensity(hh).then((() => {
              Th.d.setClientEscMenuOptions({
                ambientLightIntensity: hh
              })
            })).catch((hh => {
              console.error("Couldn't set the ambient light", hh)
            }))
          },
          circleInfoText: "Sets the intensity of the white ambient light in the scene. The default is 0.5."
        }), Bb.devTools.supports("weaponRaycasts") && (0, Vb.jsx)(bb.b, {
          label: "Show Weapon Raycasts",
          checked: Bh.showWeaponRaycasts,
          onClick: hh => {
            Th.d.setClientEscMenuOptions({
              showWeaponRaycasts: hh
            })
          },
          circleInfoText: "Draws debug lines for the raw raycasts used by locally fired weapons."
        }), (0, Vb.jsx)(bb.b, {
          label: "Hide Nametags",
          checked: Bh.hideNametags,
          onClick: hh => {
            Th.d.setClientEscMenuOptions({
              hideNametags: hh
            })
          },
          circleInfoText: "Hides nametags and the text boxes over entities, as the Hide UI key does with Hide UI Toggle on, whatever the replay viewer's Nametags box says. Stays on, across reloads, until unticked."
        }), Bb.devTools.supports("sceneDownload") && (0, Vb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Vb.jsx)(bb.b, {
            label: "Apply normal-based coloring",
            checked: Wh,
            onClick: hh => {
              Hh(hh), hh && fh(!1)
            },
            circleInfoText: "Colors faces based on their normal direction (red=X, green=Y, blue=Z)."
          }), (0, Vb.jsx)(bb.b, {
            label: "Apply depth-based coloring",
            checked: th,
            onClick: hh => {
              fh(hh), hh && Hh(!1)
            },
            circleInfoText: "Colors from white (near) to black (far) based on distance from camera. Only works for screenshot export."
          }), (0, Vb.jsxs)("div", {
            className: "SettingBox DeveloperToolsCategoryScreenshotSettings",
            children: [(0, Vb.jsx)("div", {
              className: "SettingLabel",
              children: "Screenshot size in pixels (width x height)"
            }), (0, Vb.jsx)(uh.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (hh, bh) => {
                const Bh = parseInt(hh) || 6400;
                Rh(Bh)
              },
              placeholderText: "width",
              maxLength: 10,
              defaultValue: Zh.toString()
            }), (0, Vb.jsx)("span", {
              children: "X"
            }), (0, Vb.jsx)(uh.b, {
              className: "SettingsTextInput SmallTextLight",
              onValueChange: (hh, bh) => {
                const Bh = parseInt(hh) || 3600;
                oh(Bh)
              },
              placeholderText: "height",
              maxLength: 10,
              defaultValue: nh.toString()
            }), (0, Vb.jsxs)("div", {
              className: "DeveloperToolsCategoryExportButtons",
              children: [(0, Vb.jsxs)(Ah.c, {
                onClick: () => {
                  Xh("screenshot")
                },
                disabled: Oh,
                children: [Oh && (0, Vb.jsx)(hb.c, {}), "Download Screenshot"]
              }), (0, Vb.jsxs)(Ah.c, {
                onClick: () => {
                  Xh("glb")
                },
                disabled: Vh,
                children: [Vh && (0, Vb.jsx)(hb.c, {}), "Download GLB"]
              })]
            })]
          }), (0, Vb.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: 'To download GLB of scene with textures you need to "Disable Block Texture Atlas" in graphic settings first (you will need to reload the page to apply the setting).'
          })]
        })]
      })
    }
    var Ob = Bh(4627),
      vb = Bh(6202),
      Zb = Bh(1391),
      Rb = Bh(39468),
      nb = Bh(5535),
      ob = Bh(5548),
      Wb = Bh(1535),
      Tb = Bh(745),
      Hb = Bh(1974),
      tb = Bh(5125);

    function fb() {
      const {
        t: hh
      } = (0, Rh.D)(), {
        userContext: bh
      } = (0, kh.e)(), Bh = (0, Hb.useNavigatePreserveSearch)();
      return (0, Vb.jsxs)("div", {
        className: "AccountSettingsInGameNameRow",
        children: [(0, Vb.jsx)("div", {
          className: "AccountSettingsInGameName",
          children: (0, Wb.c)(bh.getPlayerName(), !Zh.featureFlags.canSeeRealPlayerNames)
        }), (0, Vb.jsxs)(Ah._, {
          className: "AccountSettingsEditName",
          title: hh("playerProfile:changeName"),
          onClick: () => {
            (0, tb.i)(), Bh((0, Tb.e)({
              name: bh.getPlayerName()
            }), {
              state: tb.d
            })
          },
          children: [(0, Vb.jsx)(Mh.b, {
            name: "pen"
          }), " ", hh("general:edit")]
        })]
      })
    }
    var Xb = Bh(5107),
      Kb = Bh(395),
      mb = Bh(2861),
      wb = Bh(2981),
      lb = Bh(39449),
      Cb = Bh(7055),
      ib = Bh(1965),
      Yb = Bh(133),
      Qb = Bh(379),
      Lb = Bh(4763),
      pb = Bh(2786),
      db = Bh(7258),
      Ib = Bh(1500),
      Jb = Bh(5358),
      Sb = Bh(1804),
      ab = Bh(5300),
      Nb = Bh(5821),
      gb = Bh(5740);

    function Fb(hh) {
      let {
        preview: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), xh = (0, Nb.c)().retiredRankRefundTextKey, Vh = (0, gb.g)(bh, xh), kh = bh.premiumCurrency.toLocaleString();
      return (0, Vb.jsx)(Vb.Fragment, {
        children: Bh(xh, {
          time: Vh,
          amount: kh,
          superFriendLimit: (0, Ib.c)([Qb.t.rank]),
          friendLimit: (0, Ib.c)([])
        })
      })
    }

    function sb(hh, bh) {
      Sb.NotificationProvider.showAlertPopup({
        title: hh,
        textOpts: bh,
        confirmText: "general:ok",
        unlockPointerKey: "retiredRankRefund"
      })
    }

    function qb(hh, bh, Bh) {
      const xh = bh instanceof Kb.d ? bh.errorMessageForUser : null;
      null === xh && console.error(`Retired rank refund: ${hh} failed:`, bh), sb(null !== xh && void 0 !== xh ? xh : Bh)
    }

    function zb(hh) {
      let {
        className: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), [Vh, kh] = (0, xh.useState)(!1);
      return (0, Vb.jsx)(Ah.f, {
        className: bh,
        loading: Vh,
        analyticsClick: {
          id: "store.retired_rank_refund"
        },
        onClick: () => {
          kh(!0), async function() {
            let hh;
            try {
              hh = await (0, Jb.l)()
            } catch (bh) {
              return void qb("loading the preview", bh, "store:rankCheckFailed")
            }
            if (!0 === await Sb.NotificationProvider.showPromptPopup({
                title: "store:retiredRankRefundTitle",
                subtitle: (0, Vb.jsx)(Fb, {
                  preview: hh
                }),
                confirmText: "store:retiredRankRefundConfirm",
                cancelText: "general:cancel",
                unlockPointerKey: "retiredRankRefundConfirm"
              }).getResult()) try {
              const hh = await (0, Jb.q)();
              (await Zb.userContextManager.getCurrentUserContext()).setRanks(hh.ranks), ab.premiumCurrencyWalletStore.refresh(), sb("store:retiredRankRefunded", {
                title: {
                  amount: hh.premiumCurrency.toLocaleString()
                }
              })
            } catch (bh) {
              qb("refunding", bh, "store:retiredRankRefundFailed")
            }
          }().finally((() => {
            kh(!1)
          }))
        },
        children: Bh("store:retiredRankRefund")
      })
    }
    var cb = Bh(1736),
      Db = Bh(5377),
      jb = Bh(7253),
      eb = Bh(7255);
    var Gb = Bh(7131),
      yb = Bh(5537),
      Pb = Bh(5446),
      rb = Bh(2773),
      Ub = Bh(10555);
    var Ab = Bh(5730);

    function Mb(hh) {
      var bh;
      let {
        className: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)(), Vh = function() {
        const {
          userContext: hh
        } = (0, kh.e)(), {
          superRankInfo: bh
        } = hh, Bh = (0, Yb.bc)(bh) ? bh.tier : null, xh = null === Bh ? null : (0, Qb.k)(Bh), Vh = null === xh ? null : {
          entitlementId: xh,
          placementId: (0, Lb.o)(Qb.g.id).placementId,
          renewalPlacementIdOf: hh => (0, Pb.d)({
            productId: hh
          }) ? rb.t : null
        }, Oh = (0, Ub.f)(Vh, null !== Bh || hh.ranksMayChange);
        return {
          ...Oh,
          tierId: null === Oh.subscription ? null : Bh
        }
      }(), Oh = null === Vh.tierId ? "" : xh((0, Lb.o)(Vh.tierId).nameKey), vh = null === (bh = Vh.subscription) || void 0 === bh ? void 0 : bh.info, Zh = void 0 !== vh && (0, Pb.d)({
        productId: (0, Ub.b)(vh)
      });
      return (0, Vb.jsx)(Ab.d, {
        management: Vh,
        name: Oh,
        weeklyName: Zh ? xh("store:weeklyPlan", {
          rank: Oh
        }) : null,
        className: Bh
      })
    }
    var Eb = Bh(5710),
      ub = Bh(3920),
      hB = Bh(5334),
      bB = Bh(2748),
      BB = Bh(5407),
      xB = Bh(3286),
      VB = Bh(2139),
      kB = Bh(5458),
      OB = Bh(5714),
      vB = Bh(5700);

    function ZB(hh) {
      const {
        t: bh,
        selectedLanguage: Bh
      } = (0, Rh.D)(), {
        userContext: Vh
      } = (0, kh.e)(), {
        superRankInfo: Oh
      } = Vh, vh = (0, bB.usePurchasesAllowed)(), Zh = hh && ((0, Yb.bc)(Oh) || Vh.ranksMayChange) && vh, {
        accountId: nh,
        data: oh
      } = (0, xB.f)(kB.e, Zh);
      if ((0, xh.useEffect)((() => {
          if (Zh) return kB.e.watchAccount(), kB.e.refreshOnPush(VB.d, "billing")
        }), [Zh]), !Zh || !(0, Yb.bc)(Oh) || null === oh || nh !== Vh.whamm) return null;
      const Wh = (0, Qb.k)(Oh.tier),
        Th = null === Wh ? null : (0, vB.d)(oh, Wh, Date.now());
      if (null === Th) return null;
      const Hh = Th.renews ? "store:renewsOn" : "store:endsOn",
        th = (0, Rh.g)(Bh.code, Hh, Th.at, {
          year: "numeric",
          month: "short",
          day: "numeric"
        }),
        fh = (0, bB.getBillingStore)(),
        Xh = null !== fh && (0, BB.h)(fh) ? (0, OB.m)(oh, fh) : null;
      return {
        text: bh(Hh, {
          date: th
        }),
        manageUrl: Xh
      }
    }
    var RB = Bh(5811),
      nB = Bh(5904),
      oB = Bh(1326),
      WB = Bh.n(oB);

    function TB(hh) {
      let {
        subscribable: bh,
        days: Bh,
        price: Vh,
        buying: kh,
        onBuyDays: Oh
      } = hh;
      const {
        t: vh
      } = (0, Rh.D)(), [Zh, nh] = (0, xh.useState)(bB.subscriptionsSold), oh = (0, RB.h)(bh && Zh), Wh = bh && Zh && !oh;
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: [bh && (0, Vb.jsx)("div", {
          className: "AccountSettingsHyperRankSubscribe",
          children: (0, Vb.jsx)(nB.b, {
            onOfferedChange: nh,
            source: "accountSettings"
          })
        }), Wh && (0, Vb.jsx)(RB.e, {
          days: Bh,
          price: Vh,
          disabled: kh,
          onClick: Oh
        }), !Wh && (0, Vb.jsxs)(Ah.l, {
          className: WB()("AccountSettingsHyperRankProlong", {
            GemSalientB: oh
          }),
          loading: kh,
          onClick: Oh,
          children: [(0, Vb.jsx)(Lb.j, {}), vh("settingsMenu:getSuperRankAdditionalDaysPremiumCurrency", {
            days: Bh,
            price: Vh
          })]
        })]
      })
    }
    var HB = Bh(1546),
      tB = Bh(39477),
      fB = Bh(6136),
      XB = Bh(4800);

    function KB() {
      const {
        t: hh
      } = (0, Rh.D)(), {
        data: bh,
        failed: Bh
      } = (0, xB.f)(fB.g, !0);
      return 0 === (null === bh || void 0 === bh ? void 0 : bh.length) || null === bh && !Bh ? null : (0, Vb.jsxs)("div", {
        className: "SettingBox AccountSettingsPaymentHistory",
        children: [(0, Vb.jsx)("div", {
          className: "AccountSettingsLabel",
          children: hh("paymentHistory:title")
        }), null === bh && Bh && (0, Vb.jsx)("div", {
          className: "AccountSettingsPaymentHistoryError",
          children: hh("paymentHistory:loadFailed")
        }), null !== bh && (0, Vb.jsx)("ul", {
          className: "PaymentHistoryList",
          children: bh.map((bh => (0, Vb.jsxs)("li", {
            className: "PaymentHistoryEntry",
            children: [(0, Vb.jsx)(XB.d, {
              entry: bh
            }), (0, Vb.jsxs)("div", {
              className: "PaymentHistoryEntryText",
              children: [(0, Vb.jsx)("div", {
                children: (0, XB.j)(hh, bh)
              }), (0, Vb.jsxs)("div", {
                className: "PaymentHistoryEntryDate",
                children: [new Date(bh.at).toLocaleDateString(), "number" === typeof bh.orderId && ` \xb7 ${hh("paymentHistory:order",{orderId:bh.orderId})}`]
              })]
            })]
          }, (0, fB.c)(bh))))
        })]
      })
    }
    var mB = Bh(2770),
      wB = Bh(5695),
      lB = Bh(10534),
      CB = Bh(10539),
      iB = Bh(10550),
      YB = Bh(10583),
      QB = Bh(3224),
      LB = Bh(10559),
      pB = Bh(4803),
      dB = Bh(10576);

    function IB() {
      return mB.j ? (0, Vb.jsx)(JB, {}) : null
    }

    function JB() {
      var hh, bh;
      const {
        t: Bh
      } = (0, Rh.D)(), {
        data: xh,
        failed: Vh
      } = (0, lB.i)(), kh = (0, Ub.f)(CB.m, !0), Oh = null !== (hh = null === xh || void 0 === xh ? void 0 : xh.active) && void 0 !== hh ? hh : [], vh = (0, iB.e)(kh), Zh = (0, CB.j)(kh.subscription, null !== (bh = null === vh || void 0 === vh ? void 0 : vh.movingTo) && void 0 !== bh ? bh : null, Oh), nh = null !== xh && (xh.ownedCores > 0 || Oh.length > 0) || null !== kh.subscription && (null !== xh || Vh), oh = null !== xh && kh.loaded && !nh, Wh = (0, dB.e)(oh);
      return nh || null !== Wh ? (0, Vb.jsxs)("div", {
        className: "SettingBox AccountSettingsMemberCores",
        children: [(0, Vb.jsxs)("div", {
          className: "AccountSettingsLabel AccountSettingsLabelMemberCores",
          children: [(0, Vb.jsx)(pB.f, {}), Bh("memberCores:planName"), null !== xh && xh.ownedCores > 0 && (0, Vb.jsxs)("div", {
            className: "AccountSettingsMemberCoresFree",
            children: ["(", Bh("memberCores:freeCount", {
              free: String(xh.freeCores),
              owned: String(xh.ownedCores)
            }), ")"]
          })]
        }), null !== Wh && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)("div", {
            className: "SettingNote",
            children: Bh("memberCores:getNote")
          }), (0, Vb.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, Vb.jsxs)(Ah.l, {
              className: "AccountSettingsMemberCoresAction",
              to: QB.g,
              analyticsClick: {
                id: "settings.member_cores",
                value: "get"
              },
              onClick: Hh.d,
              children: [(0, Vb.jsx)(pB.f, {}), Bh("memberCores:fromPrice", {
                price: (0, wB.f)(Bh, Wh.smallestPlan, "long")
              })]
            })
          })]
        }), nh && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)(LB.b, {
            management: kh,
            backsMemberships: null === xh || Oh.length > 0
          }), null === xh && (0, Vb.jsx)("div", {
            className: "SettingNote",
            children: Bh("memberCores:loadFailed")
          }), Oh.length > 0 && (0, Vb.jsxs)("div", {
            className: "AccountSettingsMemberCoresList",
            children: [(0, lB.g)(xh, kh) && (0, Vb.jsx)("div", {
              className: "SettingNote",
              children: Bh("memberCores:coresEnded")
            }), Oh.map((hh => {
              var bh;
              return (0, Vb.jsx)(YB.b, {
                delegation: hh,
                endsAt: null !== (bh = Zh.get(hh.delegationId)) && void 0 !== bh ? bh : null,
                compact: !0
              }, hh.delegationId)
            }))]
          }), (0, Vb.jsx)("div", {
            className: "AccountSettingsMemberCoresActions",
            children: (0, Vb.jsx)(Ah.f, {
              className: "AccountSettingsMemberCoresAction",
              to: QB.g,
              analyticsClick: {
                id: "settings.member_cores",
                value: "mine"
              },
              onClick: Hh.d,
              children: Bh("memberCores:title")
            })
          })]
        })]
      }) : null
    }
    var SB = Bh(2989),
      aB = Bh(39587),
      NB = Bh(39595);

    function gB() {
      Sb.NotificationProvider.showCustomPopup({
        body: hh => (0, Vb.jsx)(NB.c, {
          initialCode: null,
          onSpend: () => {
            hh(), (0, ub.s)({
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

    function FB() {
      const {
        t: hh
      } = (0, Rh.D)();
      return (0, aB.h)() ? (0, Vb.jsxs)("div", {
        className: "SettingBox",
        children: [(0, Vb.jsx)("div", {
          className: "AccountSettingsLabel",
          children: hh("giftCardRedeem:settingsLabel")
        }), (0, Vb.jsx)(SB.b, {
          onClick: gB,
          children: hh("giftCardRedeem:link")
        })]
      }) : null
    }
    var sB = Bh(5914),
      qB = Bh(1508),
      zB = Bh(7686),
      cB = Bh(1093),
      DB = Bh(1473),
      jB = Bh(1738),
      eB = Bh(3026),
      GB = Bh(5015);
    const yB = {
      appStore: {
        name: OB.p.appStore,
        ...Xh.Bc.appStore
      },
      googlePlay: {
        name: OB.p.googlePlay,
        ...Xh.Bc.googlePlay
      },
      discord: {
        name: OB.p.discord,
        ...Xh.Bc.discord
      }
    };

    function PB(hh) {
      let {
        warnings: bh,
        subscriptions: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return (0, Vb.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [bh.map((hh => (0, Vb.jsx)("div", {
          className: "DeleteAccountSubtitleWarning",
          children: xh(hh)
        }, hh))), null === Bh && (0, Vb.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: xh("auth:deleteAccountSubscriptionsLoadFailed")
        }), null !== Bh && Bh.length > 0 && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)("div", {
            className: "DeleteAccountSubtitleNote",
            children: xh("auth:deleteAccountStoreSubscriptions")
          }), (0, Vb.jsx)(GB.c, {
            className: "DeleteAccountSubtitleLinks",
            links: Bh.map((hh => {
              let {
                store: bh,
                managementUrl: Bh
              } = hh;
              return {
                ...yB[bh],
                url: Bh
              }
            }))
          })]
        })]
      })
    }

    function rB(hh) {
      let {
        deletion: bh
      } = hh;
      const {
        t: Bh,
        selectedLanguage: xh
      } = (0, Rh.D)(), Vh = hh => null === hh ? "" : (0, Rh.g)(xh.code, bh.message, hh, {
        dateStyle: "medium"
      });
      return (0, Vb.jsxs)("div", {
        className: "DeleteAccountSubtitle",
        children: [Bh(bh.message, {
          date: Vh(bh.erasesAt),
          until: Vh(bh.keptUntil),
          reviewDate: Vh(bh.reviewAt)
        }), (0, Vb.jsx)("div", {
          className: "DeleteAccountSubtitleNote",
          children: Bh("auth:accountDeletionFooter")
        })]
      })
    }
    var UB = Bh(7734);

    function AB() {
      const {
        userContext: hh,
        isUserContextUpdating: bh
      } = (0, kh.e)(), {
        t: Bh
      } = (0, Rh.D)(), [Vh, Oh] = (0, xh.useState)(!1), [vh, nh] = (0, xh.useState)(null), [oh, Wh] = (0, xh.useState)(null), Hh = (0, eB.b)(), th = bh || Vh, fh = Vh || bh && (null === oh || void 0 === oh ? void 0 : oh.account) === hh.whamm;
      return (0, Vb.jsxs)("div", {
        className: "AccountSettingsDeleteAccount",
        children: [(0, Vb.jsxs)(SB.b, {
          onClick: async function() {
            if (!Vh) {
              Oh(!0);
              try {
                const bh = await async function() {
                  const [bh, xh] = await Promise.all([(0, OB.b)(), EB(hh)]);
                  if (!Hh.current) return qB.c.ok();
                  const Vh = (0, Wb.c)(hh.getPlayerName(), !Zh.featureFlags.canSeeRealPlayerNames);
                  if (!0 !== await Sb.NotificationProvider.showPromptPopup({
                      title: "auth:deleteAccountPopupTitleNamed",
                      textOpts: {
                        title: {
                          playerName: Vh
                        }
                      },
                      subtitle: (0, Vb.jsx)(PB, {
                        warnings: MB(hh.hasLogin(), xh),
                        subscriptions: bh
                      }),
                      confirmText: "auth:deleteAccount",
                      tone: "destructive",
                      typedConfirm: xh ? Bh("auth:deleteAccountTypedConfirm", {
                        playerName: Vh
                      }) : void 0,
                      confirmTooltip: "auth:deleteAccountPopupConfirmTooltip",
                      cancelText: "general:cancel",
                      cancelTooltip: "auth:deleteAccountPopupCancelTooltip"
                    }).getResult()) return qB.c.ok();
                  const kh = await (0, Zb.postJsonWithMetricsCookiesAndJsonResponse)(`${DB.clientSideServerUrls.indexUrl}/index/metrics/revoke-cookies`, {
                    gameState: Th.d.get("gameState")
                  }, {
                    retries: 3
                  }, hh.getMetricsCookies());
                  if (kh.error) return qB.c.error(kh.error);
                  const {
                    deletion: Oh
                  } = kh;
                  return await Sb.NotificationProvider.showAlertPopup({
                    title: "auth:accountDeletionTitle",
                    subtitle: (0, Vb.jsx)(rB, {
                      deletion: Oh
                    }),
                    confirmText: "general:ok"
                  }).getResult(), (0, mh.isDiscordClient)() && (0, jB.p)("User deleted their account"), UB.b.stopRecordingHere("the player deleted their account", {
                    forget: !0
                  }), Wh({
                    account: hh.whamm
                  }), (0, zB.g)(hh.whamm, {
                    keepStoredGuest: !0
                  }), qB.c.ok()
                }(), xh = bh.isError() ? bh.asError().message : null;
                nh(xh)
              } catch (bh) {
                console.error("Failed to delete account:", bh), nh(Bh("auth:genericDeleteAccountError"))
              }
              Oh(!1)
            }
          },
          className: "AccountSettingsDeleteAccountLink",
          disabled: th,
          children: [Bh("auth:deleteAccount"), fh ? (0, Vb.jsx)("span", {
            className: "DeletingAccountLoader",
            children: (0, Vb.jsx)(hb.c, {})
          }) : (0, Vb.jsx)(Mh.b, {
            name: "arrow-up-right-from-square"
          })]
        }), vh && (0, Vb.jsx)("div", {
          className: "DeleteAccountError",
          children: vh
        })]
      })
    }

    function MB(hh, bh) {
      const Bh = hh ? ["auth:deleteAccountPromptWarning"] : [bh ? "auth:deleteGuestAccountLossWarning" : "auth:deleteGuestAccountWarning"];
      return (0, mh.isDiscordClient)() ? [...Bh, "auth:discordActivityKickWarning"] : Bh
    }
    async function EB(hh) {
      try {
        const {
          accountCreatedAt: bh
        } = await (0, cB.k)(ib.c.getPlayerProfile(hh, {
          lowerCaseName: hh.getPlayerName().toLowerCase()
        }), 5e3, "The player's profile got no answer in 5 s");
        return null !== bh && Date.now() - bh >= 7 * Yb.g
      } catch (bh) {
        return console.error("Delete Account: loading the account's age failed, so the prompt asks for its name:", bh), !0
      }
    }
    var uB = Bh(3277),
      hx = Bh(3735),
      bx = Bh(3726);

    function Bx() {
      const {
        t: hh
      } = (0, Rh.D)(), {
        blockNonFriends: bh
      } = (0, Th.m)(["blockNonFriends"]), {
        userContext: Bh
      } = (0, kh.e)(), [Vh, Oh] = (0, xh.useState)(!1), [vh, Zh] = (0, xh.useState)(!1);
      return (0, Vb.jsx)(bb.b, {
        label: hh("settingsMenu:blockNonFriends"),
        circleInfoText: hh("settingsMenu:blockNonFriendsInfo"),
        note: vh ? hh("settingsMenu:blockNonFriendsFailed") : void 0,
        checked: bh,
        disabled: Vh,
        onClick: hh => {
          (0, gh.reportAnalyticsClick)({
            id: "social.block_non_friends",
            value: hh ? "on" : "off"
          }), Oh(!0), Zh(!1), ib.c.setBlockNonFriends(Bh, hh).then((() => {
            Th.d.set({
              blockNonFriends: hh
            })
          })).catch((hh => {
            console.error("[BlockNonFriendsCheckbox] Failed to change blocking non-friends", hh), Zh(!0)
          })).finally((() => {
            Oh(!1)
          }))
        }
      })
    }

    function xx() {
      const {
        t: hh
      } = (0, Rh.D)(), {
        data: bh,
        failed: Bh
      } = (0, xB.f)(uB.d, !0), xh = null === bh ? null : (0, uB.f)(bh);
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: [(0, Vb.jsx)(Bx, {}), (0, Vb.jsxs)("div", {
          className: "SettingBox BlockedAndIgnoredPlayers",
          children: [(0, Vb.jsx)("div", {
            className: "AccountSettingsLabel",
            children: hh("settingsMenu:blockedAndIgnoredPlayers")
          }), null === xh && !Bh && (0, Vb.jsx)(hb.c, {}), null === xh && Bh && (0, Vb.jsxs)("div", {
            className: "BlockedAndIgnoredPlayersError",
            children: [hh("settingsMenu:blockedAndIgnoredPlayersLoadFailed"), (0, Vb.jsx)(Ah.c, {
              className: "SmallTextLight",
              onClick: () => {
                uB.d.refresh()
              },
              children: hh("general:tryAgain")
            })]
          }), 0 === (null === xh || void 0 === xh ? void 0 : xh.length) && (0, Vb.jsx)("div", {
            className: "BlockedAndIgnoredPlayersEmpty",
            children: hh("settingsMenu:noBlockedOrIgnoredPlayers")
          }), null !== xh && xh.length > 0 && (0, Vb.jsx)("ul", {
            className: "BlockedAndIgnoredPlayersList",
            children: xh.map((bh => {
              let {
                name: Bh,
                exclusion: xh
              } = bh;
              const Vh = bx.h[xh];
              return (0, Vb.jsxs)("li", {
                className: "BlockedAndIgnoredPlayer",
                children: [(0, Vb.jsx)("div", {
                  className: "BlockedAndIgnoredPlayerName",
                  children: Bh
                }), (0, Vb.jsx)(Ah.f, {
                  className: "SmallTextLight",
                  onClick: () => {
                    (0, hx.f)(Vh, Bh, {
                      chatMessage: null
                    })
                  },
                  children: hh(bx.k[Vh].text)
                })]
              }, Bh)
            }))
          })]
        })]
      })
    }
    const Vx = (0, xh.memo)((function(hh) {
      var bh;
      let {
        inGame: Bh
      } = hh;
      const {
        t: Vh,
        selectedLanguage: Oh
      } = (0, Rh.D)(), {
        hideSocialLocationFrom: vh,
        directMessagesOff: nh,
        accountTooNewToDirectMessage: oh
      } = (0, Th.m)(["hideSocialLocationFrom", "directMessagesOff", "accountTooNewToDirectMessage"]), Wh = (0, Cb.g)(), Hh = (0, bB.usePurchasesAllowed)(), th = (0, sB.h)();
      (0, yb.h)();
      const fh = (0, Ob.c)(),
        {
          userContext: Xh,
          isUserContextUpdating: Kh
        } = (0, kh.e)();
      (0, Xb.q)();
      const mh = (0, Yb.Ob)((0, Rh.p)(Oh.code, "general:timeLeft"), Xh.superRankInfo),
        wh = null === (bh = ZB(!0)) || void 0 === bh ? void 0 : bh.text,
        lh = Date.now(),
        Ch = (0, pb.i)(lh),
        ih = (0, Lb.u)(lh),
        Yh = (0, pb.f)(lh),
        Qh = (0, Lb.o)(Ch.id),
        {
          purchasing: Lh,
          error: ph,
          purchase: dh
        } = (0, nb.e)(ob.c),
        Ih = Yh && (0, Vb.jsxs)(Ah.l, {
          className: "AccountSettingsHyperRankProlong",
          onClick: () => {
            (0, hB.b)({
              productId: ih.id,
              start: "ask",
              source: "accountSettings"
            })
          },
          children: [(0, Vb.jsx)(Lb.j, {}), Vh(Qh.giftKey)]
        }),
        Jh = (0, Lb.k)(Xh.getPlayerRanks(), lh),
        Sh = (0, Lb.p)(Xh.superRankInfo, lh),
        ah = function() {
          var hh;
          return (0, Db.c)(cb.zb, (null !== (hh = (0, eb.g)()) && void 0 !== hh ? hh : jb.n).settingsLine)
        }(),
        Nh = (0, Gb.b)(null !== Sh && void 0 !== Sh ? Sh : lh, "superRankEnds:settingsLine"),
        Fh = Ch.id !== Qb.t.id || (0, Yb.bc)(Xh.superRankInfo),
        sh = Fh && !Jh && (0, Yb.bc)(Xh.superRankInfo) ? Xh.superRankInfo : null,
        qh = mh ? Vh("general:timeLeft", {
          time: mh
        }) : !(Fh && Hh) && wh,
        [zh, ch] = (0, xh.useState)(!1),
        [Dh, jh] = (0, xh.useState)(!1),
        eh = (0, xh.useRef)(null);
      (0, vb.b)(eh, Bh);
      const Gh = (0, mb.h)({
          showProgressUpdateMessage: !0,
          enabled: !0
        }),
        yh = Xh !== Zb.NULL_USER_CONTEXT && !Xh.isLoggedIn() && 0 !== (null === Gh || void 0 === Gh ? void 0 : Gh.length),
        [Ph, rh] = (0, xh.useState)([]),
        [Uh, Eh] = (0, xh.useState)(!1),
        uh = Xh.playerHasRank("youtuber"),
        Bb = (0, xh.useCallback)((() => ib.c.getPlayerProfile(Xh, {
          lowerCaseName: Xh.getPlayerName().toLowerCase()
        }).then((hh => {
          rh(hh.socialLinks)
        })).catch((hh => {
          console.error("Failed to refresh social links", hh)
        }))), [Xh]);
      (0, xh.useEffect)((() => {
        const hh = setInterval(fh, 1e3);
        return () => {
          clearInterval(hh)
        }
      }), [fh]), (0, xh.useEffect)((() => {
        if (!uh || Kh) return;
        let hh = !1;
        return Eh(!0), rh([]), ib.c.getPlayerProfile(Xh, {
          lowerCaseName: Xh.getPlayerName().toLowerCase()
        }).then((bh => {
          hh || rh(bh.socialLinks)
        })).catch((hh => {
          console.error("Failed to load social links", hh)
        })).finally((() => {
          hh || Eh(!1)
        })), () => {
          hh = !0
        }
      }), [uh, Kh, Xh]);
      const xb = (0, Vb.jsxs)("div", {
        className: "AccountSettingsLabel AccountSettingsNameLabel",
        children: [Vh("homePage:discordNamePopupTitle"), (0, Vb.jsxs)(Hb.LinkPreserveSearch, {
          className: "AccountSettingsViewProfile",
          to: (0, Tb.e)({
            name: Xh.getPlayerName()
          }),
          showPress: !0,
          ...(0, Xb.k)(Xh, {
            closeMenus: !Bh,
            plainClicksOnly: !0
          }),
          children: [(0, Vb.jsx)(Mh.b, {
            name: "arrow-up-right-from-square"
          }), " ", Vh(Bh ? "profileCard:viewProfileLeavesGame" : "profileCard:viewProfile")]
        })]
      });
      return (0, Vb.jsxs)("div", {
        className: "SettingsMenuRightInner AccountSettings",
        children: [Bh && (0, Vb.jsx)(HB.c, {
          level: 3,
          className: "AccountSettingsInGameWarning",
          children: Vh("settingsMenu:accountSettingsInGameWarning")
        }), Bh && (0, Vb.jsxs)("div", {
          className: "SettingBox AccountSettingsInGameProfile SmallTextLight",
          children: [xb, (0, Vb.jsx)(fb, {})]
        }), (0, Vb.jsxs)("div", {
          ref: eh,
          className: WB()("AccountSettingsLockable", {
            AccountSettingsLocked: Bh
          }),
          "data-pad-ignore": Bh || void 0,
          children: [!Bh && (0, Vb.jsxs)("div", {
            className: "SettingBox SetAccountNameDiv SmallTextLight",
            children: [xb, (0, Vb.jsx)(lb.c, {})]
          }), (0, Vb.jsx)(bb.b, {
            label: (() => {
              if ((0, Ib.i)(vh)) {
                const hh = (0, Rh.p)(Oh.code, "general:timeLeft"),
                  bh = (0, Yb.R)(hh, Date.now(), vh + Ib.h);
                return `${Vh("settingsMenu:hideSocialLocation")} (${Vh("general:timeLeft",{time:bh})})`
              }
              return Vh("settingsMenu:hideSocialLocation")
            })(),
            onClick: () => {
              const hh = !(0, Ib.i)(vh);
              (0, gh.reportAnalyticsClick)({
                id: "social.hide_location",
                value: hh ? "on" : "off"
              }), ch(!0), ib.c.setHideSocialLocation(Xh, hh).then((() => {
                Th.d.set({
                  hideSocialLocationFrom: hh ? Date.now() : null
                })
              })).finally((() => {
                ch(!1)
              }))
            },
            checked: (0, Ib.i)(vh),
            disabled: zh
          }), Kb.x && null === Wh && !oh && (0, Vb.jsx)(bb.b, {
            label: Vh("directMessage:allowSetting"),
            onClick: hh => {
              (0, gh.reportAnalyticsClick)({
                id: "social.allow_direct_messages",
                value: hh ? "on" : "off"
              }), jh(!0), ib.c.setDirectMessagesOff(Xh, !hh).then((() => {
                Th.d.set({
                  directMessagesOff: !hh
                })
              })).catch((hh => {
                console.error("Failed to change whether friends can message the player", hh)
              })).finally((() => {
                jh(!1)
              }))
            },
            checked: !nh,
            disabled: Dh
          }), uh && (0, Vb.jsxs)("div", {
            className: "SettingBox AccountSettingsSocialLinks",
            children: [(0, Vb.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Vh("settingsMenu:socialLinks")
            }), Uh && (0, Vb.jsx)(hb.c, {}), !Uh && (0, Vb.jsx)(tB.c, {
              socialLinks: Ph,
              editable: !0,
              userContext: Xh,
              onLinksUpdated: Bb
            })]
          }), !Bh && (0, Vb.jsxs)("div", {
            className: "SettingBox",
            children: [(0, Vb.jsx)("div", {
              className: "AccountSettingsLabel",
              children: Vh(yh ? "auth:loginOrSwitchAccount" : "auth:login")
            }), (0, Vb.jsx)(wb.e, {
              showProgressUpdateMessage: !0,
              withLostAccountLink: !0
            }), (0, Rb.f)(Xh) && (0, Vb.jsxs)(Vb.Fragment, {
              children: [(0, Vb.jsx)("div", {
                className: "AccountSettingsLoginDivider"
              }), (0, Vb.jsx)(Rb.d, {
                className: "AccountSettingsSignedInButton"
              })]
            }), (0, Vb.jsx)(AB, {})]
          }), Bh && (0, Vb.jsx)(AB, {}), null !== sh && (0, Vb.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Vb.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, Vb.jsx)(Lb.f, {
                tierId: sh.tier
              })
            }), (0, Vb.jsx)(Mb, {})]
          }), !Jh && Hh && (0, Vb.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Vb.jsx)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: (0, Vb.jsx)(Lb.f, {
                tierId: Ch.id
              })
            }), null !== Sh && (0, Vb.jsx)(db.c, {
              className: "AccountSettingsHyperRankRetired SmallTextBold",
              until: Sh,
              timeLeft: ah ? Nh : void 0
            }), (0, Vb.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [(0, Vb.jsxs)(Ah.l, {
                className: "AccountSettingsHyperRankProlong",
                onClick: () => {
                  (0, ub.s)({
                    mode: "self",
                    source: "accountSettings",
                    openItem: "superRank"
                  })
                },
                children: [(0, Vb.jsx)(Lb.j, {}), Vh(null !== Sh ? "store:upgradeToHyperRank" : Qh.getKey)]
              }), null !== Sh && (0, Vb.jsx)(zb, {
                className: "AccountSettingsHyperRankProlong"
              }), Ih]
            }), (0, Vb.jsx)(sB.b, {
              ...th
            })]
          }), Jh && (0, Vb.jsxs)("div", {
            className: "SettingBox AccountSettingsHyperRank",
            children: [(0, Vb.jsxs)("div", {
              className: "AccountSettingsLabel AccountSettingsLabelHyperRank",
              children: [(0, Vb.jsx)(Lb.f, {
                tierId: Ch.id
              }), qh && (0, Vb.jsxs)("div", {
                className: "AccountSettingsHyperRankTimeLeft",
                children: ["(", qh, ")"]
              })]
            }), Fh && (0, Vb.jsx)(Mb, {}), Hh && Yh && (0, Vb.jsxs)("div", {
              className: "AccountSettingsHyperRankProlongContainer",
              children: [!(0, Yb.bc)(Xh.superRankInfo) && (0, Vb.jsx)(TB, {
                subscribable: Ch.id === Qb.g.id,
                days: ih.product.days,
                price: ih.price,
                buying: Lh,
                onBuyDays: () => {
                  dh(ih.id, "accountSettings")
                }
              }), Ih]
            }), ph && (0, Vb.jsx)("div", {
              className: "AccountSettingsHyperRankProlongError SmallTextBold",
              children: Vh(ph)
            }), (0, Vb.jsx)(sB.b, {
              ...th
            })]
          }), (0, Vb.jsx)(Eb.c, {
            className: "SettingBox",
            labelClassName: "AccountSettingsLabel"
          }), (0, Vb.jsx)(IB, {}), (0, Vb.jsx)(FB, {}), (0, Vb.jsx)(KB, {}), Zh.featureFlags.useSocialFeatures && (0, Vb.jsx)(xx, {})]
        })]
      })
    }));
    var kx = Bh(39615),
      Ox = Bh(5858),
      vx = Bh(1514),
      Zx = Bh(1901),
      Rx = Bh(2706),
      nx = Bh(13669),
      ox = Bh(39626);

    function Wx() {
      const {
        t: hh
      } = (0, Rh.D)();
      return (0, Rx.m)("localPlayerAlive") ? (0, Vb.jsx)(nx.b, {
        icon: "camera-alt",
        title: hh("screenshotMode:title"),
        sub: hh("screenshotMode:entrySub"),
        onClick: ox.c
      }) : null
    }
    var Tx = Bh(39632),
      Hx = Bh(39634);
    const tx = [.8, .9, 1, 1.1, 1.25];

    function fx(hh, bh) {
      if (null !== hh && "site" !== hh) return bh("disableChat" === hh ? "settingsMenu:chatOffOnCrazyGames" : "settingsMenu:chatUnavailable")
    }
    const Xx = (0, xh.memo)((function(hh) {
      let {
        inGame: bh
      } = hh;
      const {
        t: Bh,
        selectedLanguage: xh
      } = (0, Rh.D)(), {
        clientEscMenuOptions: Vh,
        showDebugOverlay: kh,
        isTouchScreen: Oh
      } = (0, Th.m)(["clientEscMenuOptions", "showDebugOverlay", "isTouchScreen"]), nh = (0, vh.h)("hideCoordinates"), oh = (0, Cb.g)(), Wh = (0, Hx.i)(Vh, Oh);
      let Hh = "settingsMenu:showCoordinates",
        th = "settingsMenu:showChunkCoordinates";

      function fh(hh) {
        const bh = new Intl.DisplayNames([hh], {
          type: "language"
        }).of(hh);
        return bh.charAt(0).toUpperCase() + bh.slice(1)
      }
      return nh && (Hh = "settingsMenu:showCoordinatesHidden", th = "settingsMenu:showChunkCoordinatesHidden"), (0, Vb.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [bh && Zh.featureFlags.canUseInviteLinks && (0, Vb.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vb.jsx)("div", {
            className: "SettingsMenuInviteHeader",
            children: Bh("settingsMenu:inviteLink")
          }), (0, Vb.jsx)(kx.g, {})]
        }), (0, Vb.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vb.jsx)("div", {
            className: "SliderText SettingsMenuLanguageLabel",
            children: Bh("settingsMenu:language")
          }), (0, Vb.jsx)(Ox.e, {
            options: Object.entries(Rh.k).map((hh => {
              let [bh, Bh] = hh;
              return {
                label: (0, Vb.jsxs)("div", {
                  className: "SettingsMenuLanguageOption",
                  children: [(0, Vb.jsx)("img", {
                    src: Bh.flagImg,
                    alt: "flag"
                  }), (0, Vb.jsxs)("span", {
                    children: [fh(bh), " ", (0, Vb.jsxs)("span", {
                      className: "SettingsMenuLanguageOptionCode",
                      children: ["(", bh, ")"]
                    })]
                  })]
                }),
                value: bh
              }
            })),
            value: xh.code,
            onChange: hh => {
              vx.f.get().setCurrentLanguage(hh.value)
            }
          })]
        }), (0, Vb.jsx)(bb.f, {
          label: Bh("settingsMenu:uiSize"),
          options: tx.map((hh => ({
            value: String(hh),
            label: `${Math.round(100*hh)}%`
          }))),
          value: String(Vh.uiSize),
          onChange: hh => {
            Th.d.setClientEscMenuOptions({
              uiSize: Number(hh)
            })
          },
          circleInfoText: Bh("settingsMenu:uiSizeInfo")
        }), bh && Oh && (0, Tx.b)() && (0, Vb.jsx)(Wx, {}), !(0, Zh.isMobileApp)() && (0, Zx.f)() && Zh.featureFlags.useForceRotateForceFullscreenOverlay && (0, Vb.jsx)(bb.b, {
          label: Bh("settingsMenu:disableFullscreenMode"),
          checked: Vh.disableFullscreen,
          onClick: hh => {
            Th.d.setClientEscMenuOptions({
              disableFullscreen: hh
            })
          }
        }), (0, Vb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Vb.jsx)(bb.b, {
            label: Bh(Hh),
            checked: Vh.showCoordinates,
            onClick: hh => {
              Th.d.setClientEscMenuOptions({
                showCoordinates: hh
              })
            },
            disabled: nh
          }), (0, Vb.jsx)(bb.b, {
            label: Bh(th),
            checked: Vh.showChunkCoordinates,
            onClick: hh => {
              Th.d.setClientEscMenuOptions({
                showChunkCoordinates: hh
              })
            },
            disabled: nh
          }), (0, Vb.jsx)(bb.b, {
            label: Bh("settingsMenu:showFps"),
            checked: Vh.showFPS,
            onClick: hh => {
              Th.d.setClientEscMenuOptions({
                showFPS: hh
              })
            }
          }), Vh.experimentalNewHud && (0, Vb.jsx)(bb.f, {
            label: Bh("hudInfo:position"),
            options: Xh.Sb.filter((hh => (0, Hx.e)(hh, Oh))).map((hh => ({
              value: hh,
              label: Bh(`hudInfo:${hh}`)
            }))),
            value: Wh,
            onChange: hh => {
              !async function(hh) {
                if ("topRight" === hh) {
                  const hh = Sb.NotificationProvider.showPromptPopup({
                    title: "hudInfo:topRightPopupTitle",
                    subtitle: "hudInfo:topRightNote",
                    confirmText: "hudInfo:topRightPopupConfirm",
                    confirmTooltip: "",
                    cancelText: "general:cancel",
                    cancelTooltip: "",
                    unlockPointerKey: "hudInfoTopRightPopup"
                  });
                  if (!0 !== await hh.getResult()) return
                }
                Th.d.setClientEscMenuOptions({
                  hudInfoPosition: hh
                })
              }(hh)
            },
            circleInfoText: Bh("hudInfo:positionInfo"),
            note: "topRight" === Wh ? Bh("hudInfo:topRightNote") : void 0
          }), "site" !== oh && (0, Vb.jsx)(bb.b, {
            label: Bh("settingsMenu:showChat"),
            checked: null === oh && Vh.showChat,
            onClick: hh => {
              Th.d.setClientEscMenuOptions({
                showChat: hh
              })
            },
            disabled: null !== oh,
            note: fx(oh, Bh)
          }), (0, Vb.jsx)(bb.b, {
            label: Bh("settingsMenu:showDebugOverlay"),
            checked: kh,
            onClick: hh => {
              Th.d.set({
                showDebugOverlay: hh
              })
            }
          }), (0, Vb.jsx)(bb.b, {
            label: Bh("settingsMenu:showNewItemIndicator"),
            checked: Vh.showNewItemIndicator,
            onClick: hh => {
              Th.d.setClientEscMenuOptions({
                showNewItemIndicator: hh
              })
            }
          }), (0, Vb.jsx)(bb.b, {
            label: Bh("settingsMenu:showTeamSymbols"),
            checked: Vh.showTeamSymbols,
            onClick: hh => {
              Th.d.setClientEscMenuOptions({
                showTeamSymbols: hh
              })
            },
            circleInfoText: Bh("settingsMenu:showTeamSymbolsInfo")
          })]
        }), (0, Vb.jsx)(bb.b, {
          label: Bh("settingsMenu:legacyNavigationBar"),
          checked: Vh.legacyNavigationBar,
          onClick: hh => {
            Th.d.setClientEscMenuOptions({
              legacyNavigationBar: hh
            })
          },
          circleInfoText: Bh("settingsMenu:legacyNavigationBarInfo")
        }), (0, Vb.jsx)(bb.b, {
          label: Bh("newHud:setting"),
          checked: Vh.experimentalNewHud,
          onClick: hh => {
            Th.d.setClientEscMenuOptions({
              experimentalNewHud: hh
            }), (0, gh.reportAnalyticsClick)({
              id: "settings.new_hud",
              value: hh ? "on" : "off"
            })
          },
          circleInfoText: Bh("newHud:settingInfo")
        })]
      })
    }));

    function Kx(hh) {
      return `${Math.round(100*hh)}%`
    }
    const mx = (0, xh.memo)((function() {
      const {
        t: hh
      } = (0, Rh.D)(), {
        soundVolume: bh,
        musicVolume: Bh,
        clientEscMenuOptions: xh
      } = (0, Th.m)(["soundVolume", "musicVolume", "clientEscMenuOptions"]);
      return (0, Vb.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Vb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Vb.jsx)(bb.i, {
            name: hh("settingsMenu:musicVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: Bh,
            onChange: hh => {
              Th.d.set({
                musicVolume: Math.round(100 * hh) / 100
              })
            },
            format: Kx
          }), (0, Vb.jsx)(bb.i, {
            name: hh("settingsMenu:soundEffectsVolume"),
            min: 0,
            max: 1,
            step: .01,
            initValue: bh,
            onChange: hh => {
              Th.d.set({
                soundVolume: Math.round(100 * hh) / 100
              })
            },
            format: Kx
          })]
        }), (0, Vb.jsx)(bb.b, {
          label: hh("settingsMenu:showSoundDirections"),
          checked: xh.showSoundDirections,
          onClick: hh => {
            Th.d.setClientEscMenuOptions({
              showSoundDirections: hh
            })
          },
          circleInfoText: hh("settingsMenu:showSoundDirectionsInfo")
        })]
      })
    }));
    var wx = Bh(1070),
      lx = Bh(3238),
      Cx = Bh(3232);
    const ix = {
      app: "notificationSettings:pushTargetsApp",
      browser: "notificationSettings:pushTargetsBrowser",
      msnPlay: "notificationSettings:pushTargetsMsnPlay"
    };

    function Yx() {
      const {
        t: hh
      } = (0, Rh.D)(), bh = (0, eB.b)(), {
        mobilePushNotificationsCanAsk: Bh
      } = (0, Th.m)(["mobilePushNotificationsCanAsk"]), [Vh, kh] = (0, xh.useState)(null), [Oh, vh] = (0, xh.useState)(!1), [Zh, nh] = (0, xh.useState)(null), [oh, Wh] = (0, xh.useState)(!1), Hh = (0, xh.useCallback)((() => {
        (0, lx.c)().then((hh => {
          bh.current && (kh(hh), vh(!1))
        })).catch((hh => {
          console.error("Failed to load push notification targets:", hh), bh.current && vh(!0)
        }))
      }), [bh]), th = (0, xh.useCallback)((() => {
        (0, Cx.f)().then((hh => {
          bh.current && nh((() => hh))
        }))
      }), [bh]);
      (0, xh.useEffect)((() => {
        Hh()
      }), [Hh]), (0, xh.useEffect)((() => {
        th()
      }), [th, Bh]), (0, fh.h)(lx.h, Hh);
      const Xh = null === Vh ? [] : Object.keys(ix).filter((hh => Vh[hh] > 0));
      return (0, Vb.jsxs)("div", {
        className: "SettingBox PushNotificationSettings",
        children: [(0, Vb.jsx)("div", {
          className: "SliderText",
          children: hh("notificationSettings:pushNotifications")
        }), null === Vh && Oh && (0, Vb.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: hh("notificationSettings:pushTargetsLoadFailed")
        }), null !== Vh && 0 === Xh.length && (0, Vb.jsx)("div", {
          className: "PushNotificationSettingsText",
          children: hh("notificationSettings:pushTargetsNone")
        }), Xh.length > 0 && (0, Vb.jsx)("ul", {
          className: "PushNotificationSettingsTargets",
          children: Xh.map((bh => {
            var Bh;
            return (0, Vb.jsx)("li", {
              children: hh(ix[bh], {
                count: null !== (Bh = null === Vh || void 0 === Vh ? void 0 : Vh[bh]) && void 0 !== Bh ? Bh : 0
              })
            }, bh)
          }))
        }), null !== Zh && (0, Vb.jsx)(Ah.c, {
          className: "PushNotificationSettingsButton",
          loading: oh,
          onClick: () => {
            Wh(!0), Zh().catch((hh => {
              console.error("Failed to turn on push notifications:", hh)
            })).finally((() => {
              bh.current && (Wh(!1), th())
            }))
          },
          children: hh("notificationSettings:pushTurnOn")
        })]
      })
    }
    var Qx = Bh(5154),
      Lx = Bh(3210),
      px = Bh(2150);
    async function dx() {
      return "dailyDropReminderAsked_" + (await Zb.userContextManager.getCurrentUserContext()).whamm
    }

    function Ix(hh) {
      return async function(hh) {
        if (hh.remindersOn || (0, Th.f)(Th.d.get("gameState"))) return null;
        const bh = await dx();
        if (null !== Yh.e.getItem(bh)) return null;
        const [Bh, xh] = await Promise.all([(0, Cx.f)().catch((hh => (console.error("Couldn't tell whether this device can take push notifications:", hh), null))), Jx()]);
        if (null === Bh && !xh) return null;
        if (null !== Bh && ((0, Lx.c)() || (0, Cx.g)())) return null;
        return {
          askedKey: bh,
          requester: Bh
        }
      }(hh).catch((hh => (console.error("Failed to tell whether to ask about Lucky Skin Block reminders:", hh), null)))
    }

    function Jx() {
      return (0, lx.c)().then((hh => hh.app + hh.browser + hh.msnPlay > 0), (hh => (console.error("Couldn't tell where push notifications reach this account:", hh), !0)))
    }
    async function Sx(hh) {
      const bh = (0, Qx.w)({
          remindersOn: !0
        }),
        Bh = null === hh ? Promise.resolve() : hh(),
        [xh, Vh] = await Promise.allSettled([bh, Bh]);
      "rejected" === xh.status && console.error("Failed to turn on Lucky Skin Block reminders:", xh.reason), "rejected" === Vh.status && console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", Vh.reason), "rejected" !== xh.status && "rejected" !== Vh.status || px.f.showMessage({
        translationKey: "dailyDrop:remindFailed"
      })
    }
    const ax = {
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
      Nx = {
        remindersOn: {
          label: "dailyDrop:settingReminders",
          reportAs: "reminders"
        },
        hidden: {
          label: "dailyDrop:settingHide",
          reportAs: "hidden"
        }
      };

    function gx(hh) {
      let {
        setting: bh,
        value: Bh
      } = hh;
      const {
        t: Vh
      } = (0, Rh.D)(), kh = (0, eB.b)(), [Oh, vh] = (0, xh.useState)(null), [Zh, nh] = (0, xh.useState)(!1), [oh, Wh] = (0, xh.useState)(null);
      return (0, xh.useEffect)((() => {
        "remindersOn" === bh && (0, Cx.f)().then((hh => {
          kh.current && Wh((() => hh))
        }), (hh => {
          console.error("Couldn't tell whether this device can take push notifications:", hh)
        }))
      }), [bh, kh]), (0, Vb.jsx)(bb.b, {
        className: WB()({
          DailyDropSettingFailed: Zh
        }),
        label: Vh(Nx[bh].label),
        checked: null !== Oh && void 0 !== Oh ? Oh : Bh,
        note: Zh ? Vh("dailyDrop:settingFailed") : void 0,
        onClick: hh => {
          null === Oh && (vh(hh), nh(!1), hh && null !== oh && oh().catch((hh => {
            console.error("Failed to ask for push notifications for Lucky Skin Block reminders:", hh)
          })), (0, Qx.v)("daily_drop.setting", `${Nx[bh].reportAs}_${hh?"on":"off"}`), "remindersOn" === bh && dx().then((hh => {
            Yh.e.setItem(hh, !0)
          }), (hh => {
            console.error("Failed to keep the Lucky Skin Block reminders choice:", hh)
          })), (0, Qx.w)("hidden" === bh ? {
            hidden: hh
          } : {
            remindersOn: hh
          }).catch((hh => {
            console.error(`Failed to save the Lucky Skin Block's ${bh} setting:`, hh), kh.current && nh(!0)
          })).finally((() => {
            kh.current && vh(null)
          })))
        }
      })
    }
    const Fx = (0, xh.memo)((function() {
      const {
        t: hh
      } = (0, Rh.D)(), {
        clientEscMenuOptions: bh
      } = (0, Th.m)(["clientEscMenuOptions"]), {
        userContext: Bh
      } = (0, kh.e)(), xh = Bh.dailyDrop;
      return (0, Vb.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [Zh.featureFlags.useSocialFeatures && (0, Vb.jsx)(bb.f, {
          label: hh("notificationSettings:friendRequests"),
          options: wx.d.map((bh => ({
            value: bh,
            label: hh(ax[bh].label)
          }))),
          value: bh.friendRequestNotifications,
          onChange: hh => {
            Th.d.setClientEscMenuOptions({
              friendRequestNotifications: hh
            })
          },
          circleInfoText: (0, Vb.jsx)("div", {
            className: "NotificationSettingLevelsInfo",
            children: wx.d.map((bh => (0, Vb.jsxs)("div", {
              children: [(0, Vb.jsx)("b", {
                children: hh(ax[bh].label)
              }), ": ", hh(ax[bh].info)]
            }, bh)))
          })
        }), Zh.featureFlags.useSocialFeatures && (0, Vb.jsx)(bb.b, {
          label: hh("settingsMenu:showFriendOnlineToasts"),
          checked: bh.showFriendOnlineToasts,
          onClick: hh => {
            Th.d.setClientEscMenuOptions({
              showFriendOnlineToasts: hh
            })
          }
        }), null !== xh && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)(gx, {
            setting: "remindersOn",
            value: xh.remindersOn
          }), (0, Vb.jsx)(gx, {
            setting: "hidden",
            value: xh.hidden
          })]
        }), (0, Vb.jsx)(Yx, {})]
      })
    }));
    var sx = Bh(889),
      qx = Bh(979),
      zx = Bh(1036),
      cx = Bh(10922),
      Dx = Bh(6288),
      jx = Bh(23),
      ex = Bh(1109),
      Gx = Bh(1139),
      yx = Bh(1114);

    function Px() {
      const {
        t: hh
      } = (0, Rh.D)(), {
        clientEscMenuOptions: bh
      } = (0, Th.m)(["clientEscMenuOptions"]), Bh = (0, yx.k)(ex.p), Vh = (0, xh.useRef)({
        landscape: !1,
        portrait: !1
      });
      Vh.current.landscape ||= (0, Gx.d)(), Vh.current.portrait ||= (0, Gx.f)();
      const kh = function(hh, bh, Bh) {
        return hh ? bh ? ["portrait", "landscape"] : ["portrait"] : Bh ? ["landscape", "portrait"] : ["landscape"]
      }(Bh, Vh.current.landscape, Vh.current.portrait);
      return (0, Vb.jsx)(Vb.Fragment, {
        children: kh.map((Bh => {
          const xh = function(hh) {
              return "portrait" === hh ? "cameraFOVPortrait" : "cameraFOV"
            }(Bh),
            Vh = "portrait" === Bh || kh.length > 1,
            Oh = hh("portrait" === Bh ? "fovSettings:portrait" : "fovSettings:landscape");
          return (0, Vb.jsx)(bb.i, {
            name: Vh ? `${hh("settingsMenu:fieldOfView")} (${Oh})` : hh("settingsMenu:fieldOfView"),
            min: ex.k,
            max: ex.h,
            step: 1,
            initValue: bh[xh],
            onChange: hh => {
              Th.d.setClientEscMenuOptions("cameraFOVPortrait" === xh ? {
                cameraFOVPortrait: hh
              } : {
                cameraFOV: hh
              })
            }
          }, Bh)
        }))
      })
    }
    var rx = Bh(6787),
      Ux = Bh(39642);

    function Ax() {
      var hh;
      const {
        t: bh
      } = (0, Rh.D)(), {
        clientEscMenuOptions: Bh
      } = (0, Th.m)(["clientEscMenuOptions"]), [Vh, kh] = (0, xh.useState)(!1), [Oh, vh] = (0, xh.useState)(!1), Zh = () => {
        kh((0, Ux.G)()), vh((0, rx.d)("pixelScale"))
      };
      (0, xh.useEffect)((() => (Zh(), (0, Ux.M)(Zh))), []), (0, fh.h)("appManagerUpdated|clientEscMenuOptions", Zh);
      const nh = Bh.pixelSmoothing && (Oh || Vh) ? (0, Vb.jsx)(Mx, {
        on: !Oh
      }) : null;
      return (0, Vb.jsx)(bb.i, {
        name: bh("settingsMenu:pixelScale"),
        min: 1,
        max: 8,
        step: 1,
        initValue: null !== (hh = Bh.pixelScale) && void 0 !== hh ? hh : 1,
        onChange: hh => {
          const bh = hh !== Th.d.get("clientEscMenuOptions").pixelScale || (0, Ux.D)();
          bh && (0, rx.g)("pixelScale"), Th.d.setClientEscMenuOptions({
            pixelScale: hh
          }), bh && (0, Ux.g)()
        },
        circleInfoText: bh("settingsMenu:pixelScaleInfo"),
        note: Vh ? bh("settingsMenu:pixelScaleLowered") : void 0,
        format: hh => `${hh}x`,
        labelAction: nh
      })
    }

    function Mx(hh) {
      let {
        on: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)();
      return (0, Vb.jsx)(Ah._, {
        ariaLabel: Bh("settingsMenu:pixelScaleAutoLabel"),
        active: bh,
        pressed: bh,
        onClick: () => {
          bh ? (0, rx.g)("pixelScale") : ((0, rx.b)("pixelScale"), Th.d.setClientEscMenuOptions({
            pixelScale: (0, Zh.getDeviceDefaultPixelScale)()
          })), (0, Ux.g)()
        },
        children: Bh("settingsMenu:pixelScaleAuto")
      })
    }
    var Ex = Bh(39663),
      ux = Bh(39667),
      hV = Bh(39674);

    function bV(hh) {
      var bh, Vh, kh;
      let {
        minChunkAddDist: Oh,
        getValue: nh,
        onChange: oh,
        setApplySettingsCallback: Wh
      } = hh;
      const {
        t: Hh
      } = (0, Rh.D)(), {
        clientEscMenuOptions: th
      } = (0, Th.m)(["clientEscMenuOptions", "showDistantNametags"]), [, mh] = (0, xh.useReducer)((hh => hh + 1), 0);
      (0, fh.h)("updatedChunkLoadDist", mh);
      const lh = (0, xh.useRef)(th.antiAliasing),
        Ch = (0, xh.useRef)(th.useWebGpu),
        [ih, Qh] = (0, xh.useState)(null),
        [Lh, ph] = (0, xh.useState)(!1),
        [dh, Ih] = (0, xh.useState)((() => (0, Dx.i)(Zh.featureFlags.settings.canUseShaderPacks))),
        [ah] = (0, xh.useState)((() => Th.d.isWebGpuDefaultOff())),
        [Nh] = (0, xh.useState)(qx.m),
        [gh] = (0, xh.useState)(zx.g),
        [Fh] = (0, xh.useState)((() => !0 === Yh.e.getItem(Xh.Nc)));
      (0, xh.useEffect)((() => {
        let hh = !1;
        return (0, Zh.hasUsableWebGpuAdapter)().then((async bh => {
          const Bh = !bh && await (0, hV.h)();
          hh || (Qh(bh || Bh), ph(Bh))
        })), (0, Dx.n)(Zh.featureFlags.settings.canUseShaderPacks) && (0, cx.e)().then((async bh => {
          const xh = null !== bh && await async function(hh) {
            const [{
              isShaderPackActive: bh
            }, {
              loadPageShaderPackCompiler: xh
            }] = await Promise.all([Bh.e(207).then((() => Bh(10913))), Promise.all([Bh.e(106), Bh.e(203), Bh.e(206)]).then((() => Bh(10883)))]);
            return bh(hh, await xh())
          }(bh);
          hh || Ih(xh)
        })), () => {
          hh = !0
        }
      }), []);
      const sh = (!(dh && !Fh) || !Lh) && ih,
        qh = function(hh, bh, Bh, xh, Vh, kh) {
          return kh ? {
            translationKey: "ios27WebGpuPause:graphicsLabel",
            checked: !1,
            disabled: !0
          } : function(hh, bh) {
            return hh && !bh
          }(Bh, xh) && !0 === bh ? {
            translationKey: "settingsMenu:newWebGpuForcedOnByShaderPack",
            checked: !0,
            disabled: !0
          } : {
            translationKey: !1 !== bh ? "settingsMenu:newWebGpu" : Vh ? "settingsMenu:newWebGpuDisabledUntilRestart" : "settingsMenu:newWebGpuUnsupported",
            checked: hh && !1 !== bh,
            disabled: !0 !== bh
          }
        }(th.useWebGpu, sh, dh, ah, Nh, gh),
        zh = (0, vh.h)("lightingOverride"),
        ch = !(0, Kh.K)(zh);
      let Dh = "settingsMenu:enableLighting";
      ch && (Dh = zh ? "settingsMenu:enableLightingForcedOn" : "settingsMenu:enableLightingForcedOff");
      const jh = hh => {
          var bh, Bh;
          const xh = null !== (bh = hh.antiAliasing) && void 0 !== bh ? bh : th.antiAliasing,
            Vh = null !== (Bh = hh.useWebGpu) && void 0 !== Bh ? Bh : th.useWebGpu,
            kh = xh !== lh.current || Vh !== Ch.current;
          Wh(kh ? bb.m : null)
        },
        eh = (0, vh.h)("fogChunkDistanceOverride"),
        Gh = (0, vh.h)("fogBlockDistanceOverride"),
        yh = !(0, Kh.K)(eh) || !(0, Kh.K)(Gh),
        Ph = yh ? "settingsMenu:showFogForcedOn" : "settingsMenu:showFog",
        [rh, Uh] = (0, wh.d)(Oh),
        [Ah, Mh] = (0, ux.e)(Oh),
        Eh = Hh("settingsMenu:chunkLoadDistanceDeviceLimit"),
        uh = Math.min(null !== (bh = nh("chunkHorizAddDist")) && void 0 !== bh ? bh : Oh[0], Ah),
        [hb] = (0, xh.useState)((() => Jh("chunkHorizAddDist"))),
        [xb] = (0, xh.useState)((() => Jh("chunkVertAddDist"))),
        kb = !yh && function(hh, bh) {
          return !0 === hh.showFog && hh.fogChunkDistance > bh
        }(th, uh);
      return (0, Vb.jsxs)("div", {
        className: "SettingsMenuRightInner",
        children: [(0, Vb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Vb.jsx)(bb.i, {
            name: Hh("settingsMenu:horizontalChunkLoadDistance"),
            min: Oh[0],
            max: rh,
            selectableMax: Ah,
            cappedNote: Eh,
            cappedNoteOnPush: !0,
            formatLabel: Sh(Ah, hb, Oh),
            step: 1,
            initValue: uh,
            onChange: hh => {
              !0 === nh("showFog") && hh < nh("fogChunkDistance") && oh("fogChunkDistance", hh), oh("chunkHorizAddDist", hh, hb.toSave(hh, Ah, Oh)), jx.i.OW("updatedChunkLoadDist")
            },
            circleInfoText: Hh("settingsMenu:chunkLoadDistanceInfo")
          }), (0, Vb.jsx)(bb.i, {
            name: Hh("settingsMenu:verticalChunkLoadDistance"),
            min: Oh[1],
            max: Uh,
            selectableMax: Mh,
            cappedNote: Eh,
            cappedNoteOnPush: !0,
            formatLabel: Sh(Mh, xb, Oh),
            step: 1,
            initValue: Math.min(null !== (Vh = nh("chunkVertAddDist")) && void 0 !== Vh ? Vh : Oh[1], Mh),
            onChange: hh => {
              oh("chunkVertAddDist", hh, xb.toSave(hh, Mh, Oh)), jx.i.OW("updatedChunkLoadDist")
            },
            circleInfoText: Hh("settingsMenu:chunkLoadDistanceInfo")
          })]
        }), (0, Vb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Vb.jsx)(bb.b, {
            label: Hh(Ph),
            checked: th.showFog,
            onClick: hh => {
              Th.d.setClientEscMenuOptions({
                showFog: hh
              })
            },
            disabled: yh,
            className: WB()({
              SettingBoxWarning: kb
            })
          }), (0, Vb.jsx)(bb.i, {
            name: Hh("settingsMenu:fogChunkDistance"),
            min: Oh[0],
            max: sx.l.maxChunkHorizAddDistance,
            step: 1,
            initValue: null !== (kh = th.fogChunkDistance) && void 0 !== kh ? kh : Oh[0],
            onChange: hh => {
              Th.d.setClientEscMenuOptions({
                fogChunkDistance: hh
              }), jx.i.OW("fogChunkDistanceChanged", hh)
            },
            circleInfoText: Hh("settingsMenu:fogChunkDistanceInfo"),
            disabled: yh || !1 === nh("showFog"),
            className: WB()({
              SettingBoxWarning: kb
            })
          }), kb && (0, Vb.jsx)("div", {
            className: "SettingBox SettingsBoxWarning",
            children: Hh("settingsMenu:fogChunkDistanceInfo")
          })]
        }), (0, Vb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Vb.jsx)(Px, {}), (0, Vb.jsx)(Ax, {})]
        }), (0, Vb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Vb.jsx)(bb.b, {
            label: Hh("settingsMenu:chunkFadeIn"),
            checked: th.chunkFadeIn,
            onClick: hh => {
              Th.d.setClientEscMenuOptions({
                chunkFadeIn: hh
              })
            },
            circleInfoText: Hh("settingsMenu:chunkFadeInInfo")
          }), Bb.devTools.supports("chunkBorders") && (0, Vb.jsx)(bb.b, {
            label: Hh("settingsMenu:showChunkBorders"),
            checked: th.showChunkBorders,
            onClick: hh => {
              Th.d.setClientEscMenuOptions({
                showChunkBorders: hh
              })
            },
            circleInfoText: Hh("settingsMenu:showChunkBordersInfo")
          }), (0, Vb.jsx)(bb.b, {
            label: Hh(Dh),
            checked: th.enableLighting,
            onClick: hh => {
              Th.d.setClientEscMenuOptions({
                enableLighting: hh
              })
            },
            disabled: ch
          }), (0, Vb.jsx)(bb.b, {
            label: Hh("settingsMenu:disableViewBobbing"),
            checked: th.disableBobbing,
            onClick: hh => {
              Th.d.setClientEscMenuOptions({
                disableBobbing: hh
              })
            },
            circleInfoText: Hh("settingsMenu:disableViewBobbingInfo")
          }), (0, Vb.jsx)(bb.b, {
            label: Hh("settingsMenu:antiAliasing"),
            checked: th.antiAliasing,
            onClick: hh => {
              jh({
                antiAliasing: hh
              }), (0, rx.g)("antiAliasing"), Th.d.setClientEscMenuOptions({
                antiAliasing: hh
              })
            },
            circleInfoText: Hh("settingsMenu:antiAliasingInfo")
          }), (0, Vb.jsx)(bb.b, {
            label: Hh("settingsMenu:pixelSmoothing"),
            checked: th.pixelSmoothing,
            onClick: hh => {
              Th.d.setClientEscMenuOptions({
                pixelSmoothing: hh
              })
            },
            circleInfoText: Hh("settingsMenu:pixelSmoothingInfo")
          }), (0, Vb.jsx)(bb.b, {
            label: Hh("settingsMenu:distantNametags"),
            checked: (0, Ex.c)(),
            onClick: hh => {
              Th.d.set({
                showDistantNametags: hh
              })
            },
            circleInfoText: Hh("settingsMenu:distantNametagsInfo")
          }), (0, Vb.jsx)(bb.b, {
            label: Hh(qh.translationKey),
            checked: qh.checked,
            onClick: hh => {
              jh({
                useWebGpu: hh
              }), Th.d.setWebGpuSettingByToggle(hh)
            },
            circleInfoText: Hh("settingsMenu:newWebGpuInfo"),
            disabled: qh.disabled
          })]
        })]
      })
    }
    var BV = Bh(13644),
      xV = Bh(39681),
      VV = Bh(13656),
      kV = Bh(13675),
      OV = Bh(39688);
    const vV = {
        color: 16777215,
        name: "white"
      },
      ZV = {
        color: 0,
        name: "black"
      },
      RV = [vV, {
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
      }, ZV],
      nV = [ZV, vV];

    function oV(hh) {
      return `${hh} px`
    }

    function WV(hh) {
      return `${hh}%`
    }

    function TV(hh) {
      let {
        settings: bh,
        onChange: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)(), Vh = (hh, xh) => {
        Bh((0, OV.q)(bh, hh, xh))
      }, kh = function(hh, Bh) {
        let xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : oV;
        const {
          min: kh,
          max: Oh,
          step: vh
        } = OV.b[hh];
        return (0, Vb.jsx)(bb.i, {
          name: Bh,
          min: kh,
          max: Oh,
          step: vh,
          initValue: bh[hh],
          format: xh,
          onChange: bh => {
            Vh(hh, bh)
          }
        }, hh)
      }, Oh = (hh, Bh, kh) => (0, Vb.jsx)(kV.e, {
        label: hh,
        value: (0, OV.g)(bh[Bh]),
        swatches: kh.map((hh => {
          let {
            color: bh,
            name: Bh
          } = hh;
          return {
            colour: (0, OV.g)(bh),
            label: xh(`crosshairSettings:color_${Bh}`)
          }
        })),
        customLabel: xh("crosshairSettings:customColor"),
        onChange: hh => {
          const bh = (0, OV.m)(hh);
          null !== bh && Vh(Bh, bh)
        }
      }), vh = ["lines", "dot", "circle"].filter((hh => bh[hh])), Zh = (hh, Bh, xh) => (0, Vb.jsx)(bb.b, {
        label: Bh,
        checked: bh[hh],
        disabled: 1 === vh.length && vh[0] === hh,
        circleInfoText: xh,
        onClick: bh => {
          Vh(hh, bh)
        }
      }, hh), nh = "shapes" === bh.style;
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: [(0, Vb.jsx)(bb.f, {
          label: xh("crosshairSettings:style"),
          options: [{
            value: "classic",
            label: xh("crosshairSettings:styleClassic")
          }, {
            value: "shapes",
            label: xh("crosshairSettings:styleShapes")
          }],
          value: bh.style,
          onChange: hh => {
            Vh("style", hh)
          }
        }), Oh(xh("crosshairSettings:color"), "color", RV), kh("opacity", xh("crosshairSettings:opacity"), WV), !nh && kh("size", xh("crosshairSettings:size"), WV), nh && (0, Vb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Zh("lines", xh("crosshairSettings:lines")), bh.lines && kh("lineLength", xh("crosshairSettings:lineLength")), bh.lines && kh("lineThickness", xh("crosshairSettings:lineThickness")), bh.lines && kh("gap", xh("crosshairSettings:gap")), bh.lines && Zh("tStyle", xh("crosshairSettings:tStyle"))]
        }), nh && (0, Vb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Zh("dot", xh("crosshairSettings:dot")), bh.dot && kh("dotSize", xh("crosshairSettings:dotSize"))]
        }), nh && (0, Vb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [Zh("circle", xh("crosshairSettings:circle")), bh.circle && kh("circleRadius", xh("crosshairSettings:circleRadius")), bh.circle && kh("circleThickness", xh("crosshairSettings:circleThickness"))]
        }), (0, Vb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [kh("outline", xh("crosshairSettings:outline"), (hh => hh > 0 ? oV(hh) : xh("crosshairSettings:off"))), bh.outline > 0 && Oh(xh("crosshairSettings:outlineColor"), "outlineColor", nV)]
        }), Zh("growOnClick", xh("crosshairSettings:growOnClick")), nh && Zh("forGuns", xh("crosshairSettings:forGuns"), xh("crosshairSettings:forGunsInfo"))]
      })
    }
    var HV = Bh(1559),
      tV = Bh(7865),
      fV = Bh(7991),
      XV = Bh(8032),
      KV = Bh(8040);
    const mV = ["sky", "grass", "stone", "sand", "snow", "night"],
      wV = "4rem";

    function lV(hh) {
      return {
        backgroundImage: `url(${hh})`,
        backgroundSize: `${wV} ${wV}`,
        backgroundRepeat: "repeat",
        imageRendering: "pixelated"
      }
    }

    function CV(hh) {
      return {
        ...(() => {
          switch (hh) {
            case "sky":
              return {
                backgroundImage: "linear-gradient(#3d8fe0 0%, #8cc8f5 45%, #d6eefc 58%, #6fae4a 58.01%, #4f8a33 100%)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              };
            case "grass":
              return lV(tV);
            case "stone":
              return lV(fV);
            case "sand":
              return lV(XV);
            case "snow":
              return lV(KV);
            case "night":
              return {
                backgroundImage: "radial-gradient(circle at 50% 50%, #1e2a4a 0%, #070b16 100vmax)", backgroundSize: "100vw 100vh", backgroundRepeat: "no-repeat"
              }
          }
        })(),
        backgroundPosition: "center"
      }
    }

    function iV(hh) {
      return Object.freeze({
        ...OV.c,
        style: "shapes",
        outline: 1,
        lines: !1,
        ...hh
      })
    }
    const YV = [{
        id: "default",
        settings: OV.c
      }, {
        id: "cross",
        settings: iV({
          color: 5046092,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3
        })
      }, {
        id: "crossDot",
        settings: iV({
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
        settings: iV({
          dot: !0,
          dotSize: 4
        })
      }, {
        id: "circle",
        settings: iV({
          circle: !0,
          circleRadius: 12,
          circleThickness: 1.5,
          dot: !0,
          dotSize: 2
        })
      }, {
        id: "tShape",
        settings: iV({
          color: 16731391,
          lines: !0,
          lineLength: 7,
          lineThickness: 2,
          gap: 3,
          tStyle: !0
        })
      }, {
        id: "tiny",
        settings: iV({
          color: 16776960,
          lines: !0,
          lineLength: 3,
          lineThickness: 1,
          gap: 2
        })
      }, {
        id: "bold",
        settings: iV({
          lines: !0,
          lineLength: 10,
          lineThickness: 3,
          gap: 0,
          outline: 1.5
        })
      }],
      QV = ["growOnClick", "forGuns"];
    var LV = Bh(39697);

    function pV(hh) {
      let {
        label: bh,
        selected: Bh,
        onClick: xh,
        className: Vh,
        style: kh,
        children: Oh
      } = hh;
      return (0, Vb.jsx)("button", {
        type: "button",
        role: "radio",
        "aria-checked": Bh,
        title: bh,
        "aria-label": bh,
        "data-pad-focusable": !0,
        className: WB()("CrosshairBackdropSwatch", Vh, {
          Selected: Bh
        }),
        style: kh,
        onClick: xh,
        children: Oh
      })
    }

    function dV(hh) {
      let {
        backdrop: bh,
        onChange: Bh,
        game: xh
      } = hh;
      const {
        t: Vh
      } = (0, Rh.D)();
      return (0, Vb.jsxs)("div", {
        className: "CrosshairBackdrops",
        role: "radiogroup",
        "aria-label": Vh("crosshairSettings:background"),
        children: [xh && (0, Vb.jsx)(pV, {
          label: Vh("crosshairSettings:bg_game"),
          selected: xh.selected,
          onClick: xh.onSelect,
          className: "CrosshairGameSwatch",
          children: (0, Vb.jsx)(Mh.b, {
            name: "cube"
          })
        }), mV.map((hh => (0, Vb.jsx)(pV, {
          label: Vh(`crosshairSettings:bg_${hh}`),
          selected: !(null !== xh && void 0 !== xh && xh.selected) && hh === bh,
          style: CV(hh),
          onClick: () => {
            Bh(hh)
          }
        }, hh)))]
      })
    }

    function IV(hh) {
      let {
        settings: bh,
        touch: Bh,
        backdrop: xh,
        onChange: Vh
      } = hh;
      const {
        t: kh
      } = (0, Rh.D)(), Oh = function(hh) {
        var bh;
        return null !== (bh = YV.find((bh => (0, OV.o)(bh.settings, hh, QV)))) && void 0 !== bh ? bh : null
      }(bh);
      return (0, Vb.jsx)("div", {
        className: "CrosshairPresets",
        role: "radiogroup",
        "aria-label": kh("crosshairSettings:presets"),
        children: YV.map((hh => {
          const vh = (null === Oh || void 0 === Oh ? void 0 : Oh.id) === hh.id;
          return (0, Vb.jsxs)("button", {
            type: "button",
            role: "radio",
            "aria-checked": vh,
            "data-pad-focusable": !0,
            className: WB()("CrosshairPreset", {
              Selected: vh
            }),
            onClick: () => {
              Vh(function(hh, bh) {
                return {
                  ...bh.settings,
                  growOnClick: hh.growOnClick,
                  forGuns: hh.forGuns
                }
              }(bh, hh))
            },
            children: [(0, Vb.jsx)("div", {
              className: "CrosshairPresetStage",
              style: CV(xh),
              children: (0, Vb.jsx)(LV.c, {
                settings: hh.settings,
                touch: Bh,
                inPreview: !0
              })
            }), (0, Vb.jsx)("div", {
              className: "CrosshairPresetName",
              children: kh(`crosshairSettings:preset_${hh.id}`)
            })]
          }, hh.id)
        }))
      })
    }
    var JV = Bh(2229);

    function SV(hh, bh) {
      const [Bh, Vh] = (0, xh.useState)(!1), kh = () => {
        Vh(!1)
      }, [Oh, vh] = (0, xh.useState)(!1), Zh = (0, xh.useRef)({
        growOnClick: hh.growOnClick,
        forGuns: hh.forGuns
      });
      (0, xh.useEffect)((() => {
        const bh = Zh.current;
        Zh.current = {
          growOnClick: hh.growOnClick,
          forGuns: hh.forGuns
        }, (hh.growOnClick && !bh.growOnClick || hh.forGuns && !bh.forGuns) && vh(!0)
      }), [hh.growOnClick, hh.forGuns]), (0, xh.useEffect)((() => {
        if (!Oh) return;
        const hh = setTimeout((() => {
          vh(!1)
        }), 600);
        return () => {
          clearTimeout(hh)
        }
      }), [Oh]);
      const Rh = Bh || Oh;
      return {
        view: {
          pressed: Rh,
          spread: Rh && hh.forGuns && !hh.growOnClick ? 6 : 0
        },
        handlers: {
          onPointerDown: hh => {
            !hh.target.closest(bh) && (0, JV.c)(hh.currentTarget, hh.pointerId) && Vh(!0)
          },
          onPointerUp: kh,
          onPointerCancel: kh,
          onLostPointerCapture: kh
        }
      }
    }

    function aV(hh) {
      let {
        settings: bh,
        touch: Bh,
        backdrop: xh,
        className: Vh,
        children: kh,
        label: Oh
      } = hh;
      const vh = SV(bh, ".CrosshairStageControls");
      return (0, Vb.jsxs)(HB.c, {
        level: 2,
        className: WB()("CrosshairStage", Vh),
        style: CV(xh),
        ...vh.handlers,
        children: [(0, Vb.jsx)("div", {
          className: "CrosshairStageHold",
          role: "img",
          "aria-label": Oh,
          children: (0, Vb.jsx)(LV.c, {
            settings: bh,
            touch: Bh,
            inPreview: !0,
            ...vh.view
          })
        }), kh]
      })
    }
    var NV = Bh(1916);
    const gV = "crosshairFullScreen";

    function FV(hh) {
      let {
        settings: bh,
        touch: Bh,
        backdrop: kh,
        onBackdrop: Oh,
        inGame: vh,
        onChange: Zh,
        onClose: nh
      } = hh;
      const {
        t: oh
      } = (0, Rh.D)(), Wh = (0, xh.useRef)(null);
      (0, HV.t)("popup", Wh, nh),
      function(hh) {
        const bh = (0, xh.useRef)(hh);
        bh.current = hh, (0, xh.useEffect)((() => {
          window.history.pushState({
            ...window.history.state,
            [gV]: !0
          }, "");
          let hh = !1;
          const Bh = () => {
            hh = !0, bh.current()
          };
          return window.addEventListener("popstate", Bh), () => {
            var bh;
            window.removeEventListener("popstate", Bh), !hh && null !== (bh = window.history.state) && void 0 !== bh && bh[gV] && window.history.back()
          }
        }), [])
      }(nh);
      const Hh = (0, xh.useRef)(nh);
      Hh.current = nh, (0, xh.useEffect)((() => {
        function hh(hh) {
          "Escape" === hh.key && (hh.stopPropagation(), Hh.current())
        }
        return window.addEventListener("keydown", hh, !0), () => {
          window.removeEventListener("keydown", hh, !0)
        }
      }), []);
      const th = SV(bh, ".CrosshairFullScreenPanel"),
        [fh, Xh] = (0, xh.useState)(!0),
        Kh = fh && vh;
      (0, xh.useEffect)((() => {
        if (Kh) return Th.d.set({
          crosshairGameView: !0
        }), () => {
          Th.d.set({
            crosshairGameView: !1
          })
        }
      }), [Kh]);
      const [mh, wh] = (0, xh.useState)(!0);
      return (0, Vh.createPortal)((0, Vb.jsxs)("div", {
        ref: Wh,
        className: "CrosshairFullScreen",
        style: Kh ? void 0 : CV(kh),
        ...th.handlers,
        children: [(0, Vb.jsx)(LV.c, {
          settings: bh,
          touch: Bh,
          inEditor: !0,
          ...th.view
        }), (0, Vb.jsxs)(HB.c, {
          level: 2,
          className: WB()("CrosshairFullScreenPanel", {
            Collapsed: !mh
          }),
          children: [(0, Vb.jsxs)("div", {
            className: "CrosshairFullScreenBar",
            children: [(0, Vb.jsx)(dV, {
              backdrop: kh,
              onChange: hh => {
                Xh(!1), Oh(hh)
              },
              game: vh ? {
                selected: Kh,
                onSelect: () => {
                  Xh(!0)
                }
              } : void 0
            }), (0, Vb.jsx)(Ah._, {
              className: "CrosshairPanelToggle",
              ariaLabel: oh(mh ? "crosshairSettings:hideEditor" : "crosshairSettings:showEditor"),
              onClick: () => {
                wh(!mh)
              },
              children: (0, Vb.jsx)(Mh.b, {
                name: mh ? "caret-up" : "pen"
              })
            }), (0, Vb.jsx)(Ah.c, {
              className: "CrosshairFullScreenDone",
              onClick: nh,
              padDefaultFocus: !0,
              children: oh("crosshairSettings:done")
            })]
          }), mh && (0, Vb.jsxs)("div", {
            className: "CrosshairFullScreenFields",
            children: [(0, Vb.jsx)(IV, {
              settings: bh,
              touch: Bh,
              backdrop: kh,
              onChange: Zh
            }), (0, Vb.jsx)(TV, {
              settings: bh,
              onChange: Zh
            })]
          })]
        })]
      }), (0, NV.e)())
    }
    var sV = Bh(6017),
      qV = Bh(39710);

    function zV(hh) {
      let {
        settings: bh,
        onChange: Bh
      } = hh;
      const {
        t: Vh
      } = (0, Rh.D)(), kh = (0, qV.g)(bh), [Oh, vh] = (0, sV.k)(), [Zh, nh] = (0, xh.useState)(!1), oh = (0, xh.useRef)(null), [Wh, Th] = (0, sV.k)(), [Hh, th] = (0, xh.useState)(!1);
      return (0, Vb.jsxs)("div", {
        className: "SettingBox CrosshairShare",
        children: [(0, Vb.jsxs)("div", {
          className: "CrosshairShareRow",
          children: [(0, Vb.jsxs)(Ah._, {
            className: WB()("CrosshairCopy", {
              ActiveSecondaryButton: Oh
            }),
            onClick: () => {
              (0, sV.g)(kh, {
                useShareSheet: !1,
                onOutcome: hh => {
                  nh("failed" === hh), "copied" === hh && vh()
                }
              })
            },
            children: [(0, Vb.jsx)(Mh.b, {
              name: Oh ? "check" : "copy"
            }), " ", Vh(Oh ? "general:copied" : "crosshairSettings:copy")]
          }), (0, Vb.jsx)(uh.b, {
            className: "CrosshairPaste",
            domRef: oh,
            ariaLabel: Vh("crosshairSettings:paste"),
            placeholderText: Vh("crosshairSettings:paste"),
            onValueChange: hh => {
              const bh = (0, qV.d)(hh);
              th(!bh && hh.trim().length >= qV.c), bh && (Bh(bh), oh.current.value = "", Th())
            }
          })]
        }), Zh && (0, Vb.jsx)("input", {
          className: "CrosshairCode",
          readOnly: !0,
          value: kh,
          "aria-label": Vh("crosshairSettings:copy"),
          onFocus: hh => {
            hh.currentTarget.select()
          }
        }), (0, Vb.jsxs)("div", {
          "aria-live": "polite",
          children: [Hh && (0, Vb.jsx)("div", {
            className: "CrosshairShareNote Error",
            children: Vh("crosshairSettings:pasteInvalid")
          }), Wh && !Hh && (0, Vb.jsx)("div", {
            className: "CrosshairShareNote",
            children: Vh("crosshairSettings:applied")
          })]
        })]
      })
    }
    var cV = Bh(39715);
    let DV = "sky";

    function jV() {
      const {
        t: hh
      } = (0, Rh.D)(), {
        isTouchScreen: bh,
        gameState: Bh,
        clientEscMenuOptions: Vh
      } = (0, Th.m)(["isTouchScreen", "gameState", "clientEscMenuOptions"]), kh = (0, cV.l)(), [Oh, vh] = (0, xh.useState)(DV), Zh = hh => {
        DV = hh, vh(hh)
      }, [nh, oh] = (0, xh.useState)(!1);
      return (0, Vb.jsxs)("div", {
        className: "SettingsMenuRightInner CrosshairCategory",
        children: [(0, Vb.jsx)("div", {
          className: "CrosshairPreviewSticky",
          children: (0, Vb.jsx)(aV, {
            className: "CrosshairPreviewStage",
            settings: kh,
            touch: bh,
            backdrop: Oh,
            label: hh("crosshairSettings:preview"),
            children: (0, Vb.jsxs)("div", {
              className: "CrosshairPreviewBar CrosshairStageControls",
              children: [(0, Vb.jsx)(dV, {
                backdrop: Oh,
                onChange: Zh
              }), (0, Vb.jsxs)(Ah._, {
                className: "CrosshairFullScreenButton",
                onClick: () => {
                  oh(!0)
                },
                children: [(0, Vb.jsx)(Mh.b, {
                  name: "expand"
                }), " ", hh("crosshairSettings:fullScreen")]
              })]
            })
          })
        }), (0, Vb.jsx)("div", {
          className: "SettingBox",
          children: (0, Vb.jsx)(IV, {
            settings: kh,
            touch: bh,
            backdrop: Oh,
            onChange: cV.h
          })
        }), (0, Vb.jsx)(zV, {
          settings: kh,
          onChange: cV.h
        }), bh && (0, Vb.jsx)(VV.e, {
          note: (0, xV.g)(bh, Vh.touchActionButtons) ? hh("crosshairSettings:touchNote") : void 0
        }), (0, Vb.jsx)(TV, {
          settings: kh,
          onChange: cV.h
        }), nh && (0, Vb.jsx)(FV, {
          settings: kh,
          touch: bh,
          backdrop: Oh,
          onBackdrop: Zh,
          inGame: "inGame" === Bh,
          onChange: cV.h,
          onClose: () => {
            oh(!1)
          }
        })]
      })
    }
    var eV = Bh(13648),
      GV = Bh(8594),
      yV = Bh(39723),
      PV = Bh(7089),
      rV = Bh(2607),
      UV = Bh(39730),
      AV = Bh(10688),
      MV = Bh(1077);
    const EV = (0, xh.memo)((function() {
      const {
        clientEscMenuOptions: hh
      } = (0, Th.m)(["clientEscMenuOptions"]), {
        recording: bh,
        clipping: Bh,
        hasClipBuffer: Vh
      } = (0, Rx.m)("replayRecorder"), kh = (0, Rx.j)("connectedGame", (hh => hh.replay)), Oh = (0, PV.i)(), Zh = !1 === (0, vh.h)("canRecordReplays"), Rh = !(0, UV.f)();
      (0, xh.useEffect)((() => {
        nh.gameBridge.send("setRecorderPrefs", {
          clipping: hh.enableClipping,
          clipSeconds: hh.clipDurationSeconds
        })
      }), [hh.enableClipping, hh.clipDurationSeconds]);
      const oh = Oh || kh,
        Wh = !oh && !Zh && !Rh,
        th = bh || Wh,
        fh = Wh,
        Xh = fh && Bh && !bh;

      function Kh() {
        th && nh.gameBridge.send("toggleRecording", null)
      }
      return (0, Vb.jsxs)("div", {
        className: "SettingsMenuRightInner ReplayViewerCategory",
        children: [(0, Vb.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vb.jsx)("div", {
            className: "ReplayViewerCategoryRecordingRow",
            children: bh ? (0, Vb.jsxs)(Vb.Fragment, {
              children: [(0, Vb.jsxs)(Ah.R, {
                className: "ReplayViewerCategoryButton",
                onClick: Kh,
                disabled: !th,
                children: [(0, Vb.jsx)("span", {
                  children: "Stop Recording"
                }), (0, Vb.jsx)(rV.e, {
                  noaAction: "recordGame"
                })]
              }), (0, Vb.jsx)(yV.b, {
                className: "ReplayViewerCategoryRecordingIndicator"
              })]
            }) : (0, Vb.jsxs)(Ah.c, {
              className: "ReplayViewerCategoryButton",
              onClick: Kh,
              disabled: !th,
              children: [(0, Vb.jsx)("span", {
                children: "Start Recording"
              }), (0, Vb.jsx)(rV.e, {
                noaAction: "recordGame"
              })]
            })
          }), Rh && (0, Vb.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: AV.d.appCantSave.text
          }), Zh && !Rh && (0, Vb.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Recording is turned off in this game."
          }), oh && !bh && !Rh && (0, Vb.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Close Replay Mode to start recording."
          })]
        }), (0, Vb.jsxs)("div", {
          className: "SettingBoxGroup",
          children: [(0, Vb.jsx)(bb.b, {
            label: "Enable clipping",
            checked: hh.enableClipping,
            disabled: !fh,
            onClick: function(hh) {
              fh && Th.d.setClientEscMenuOptions({
                enableClipping: hh
              })
            },
            className: WB()({
              SettingBoxDisabled: !fh
            })
          }), (0, Vb.jsx)(bb.i, {
            name: "Clip duration (seconds)",
            min: MV.i,
            max: MV.h,
            step: MV.b,
            initValue: hh.clipDurationSeconds,
            onChange: function(hh) {
              Th.d.setClientEscMenuOptions({
                clipDurationSeconds: hh
              })
            },
            circleInfoText: "Longer clip durations use more memory and may affect performance.",
            disabled: !fh || !hh.enableClipping
          })]
        }), (0, Vb.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vb.jsxs)(Ah.c, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              Xh && nh.gameBridge.send("saveClip", null)
            },
            disabled: !Xh,
            children: [(0, Vb.jsx)("span", {
              children: "Record clip"
            }), (0, Vb.jsx)(rV.e, {
              noaAction: "recordClip"
            })]
          }), hh.enableClipping && !Vh && fh && !bh && (0, Vb.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clip buffer is filling \u2014 play for a moment, then save."
          }), bh && (0, Vb.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Clipping pauses while a full recording is active."
          })]
        }), (0, Vb.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vb.jsxs)(Ah.c, {
            className: "ReplayViewerCategoryButton",
            onClick: function() {
              (0, PV.g)(!0), Hh.f.close()
            },
            disabled: Oh,
            children: [(0, Vb.jsx)("span", {
              children: "Open Replay Mode"
            }), (0, Vb.jsx)(rV.e, {
              noaAction: "replayViewerOpen"
            })]
          }), Oh && (0, Vb.jsx)("div", {
            className: "ReplayViewerCategoryHint",
            children: "Replay Mode is already open."
          })]
        }), (0, Vb.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vb.jsx)("div", {
            className: "ReplayViewerCategoryTutorialTitle",
            children: "How to use Replay Mode"
          }), (0, Vb.jsx)("iframe", {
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

    function uV(hh, bh) {
      const Bh = 10 ** bh;
      return Math.round(hh * Bh) / Bh
    }

    function hk(hh, bh) {
      return `${uV(hh,1)}x${uV(bh,1)}`
    }

    function bk(hh, bh, Bh, xh) {
      return `${hk(hh,bh)}+${uV(Bh,1)}+${uV(xh,1)}`
    }

    function Bk() {
      var hh, bh;
      const Bh = [`inner ${hk(window.innerWidth,window.innerHeight)}`, `screen ${hk(window.screen.width,window.screen.height)}`],
        xh = window.visualViewport;
      xh && Bh.push(`visual ${bk(xh.width,xh.height,xh.offsetLeft,xh.offsetTop)}@${uV(xh.scale,2)}`), Bh.push(`dpr ${uV(window.devicePixelRatio,2)}`, "fullscreen " + ((0, Zx.m)() ? "yes" : "no"));
      const Vh = null === (hh = window.screen.orientation) || void 0 === hh ? void 0 : hh.type;
      Vh && Bh.push(`orientation ${Vh}`);
      const kh = null !== (bh = document.getElementById("wasm-game-canvas")) && void 0 !== bh ? bh : document.getElementById("noa-canvas");
      if (kh) {
        const hh = kh.getBoundingClientRect(),
          bh = "hidden" === getComputedStyle(kh).visibility ? " hidden" : "";
        Bh.push(`canvas ${bk(hh.width,hh.height,hh.left,hh.top)}${bh}`)
      } else Bh.push("canvas none");
      return Bh.join(" ")
    }
    let xk = null;
    const Vk = ["bug", "feedback"],
      kk = ["performance", "connection", "gameplay", "controls", "graphics", "ui", "audio", "account", "shop", "worlds", "social", "other"],
      Ok = ["idea", "balance", "like", "dislike", "other"],
      vk = {
        bug: kk,
        feedback: Ok
      },
      Zk = ["minor", "moderate", "urgent"];
    const Rk = ["image/png", "image/jpeg", "image/webp"],
      nk = [...Rk, "video/mp4", "video/webm"];
    const Wk = {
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
      Tk = ["disabled", "rateLimited", "textTooShort", "textTooLong", "badCategory", "badSeverity", "tooManyAttachments", "attachmentTooLarge", "attachmentTypeNotAllowed", "invalid"];
    var Hk = Bh(39739),
      tk = Bh(1493);
    const fk = 1024 * Number.parseInt("32KB", 10),
      Xk = ["recentErrors", "deviceLines"];

    function Kk(hh) {
      var bh;
      return (new TextEncoder).encode(null !== (bh = JSON.stringify(hh)) && void 0 !== bh ? bh : "").length
    }

    function mk(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : function() {
          var hh, bh;
          const Bh = null !== (hh = null === (bh = Zb.userContextManager.peekCurrentUserContext()) || void 0 === bh ? void 0 : bh.getMetricsCookies()) && void 0 !== hh ? hh : null;
          return fk - (null === Bh ? 4096 : Kk(Bh) + 512)
        }(),
        Bh = hh;
      for (const xh of Xk) {
        if (Kk(Bh) <= bh) break;
        const hh = {
          ...Bh.context
        };
        delete hh[xh], Bh = {
          ...Bh,
          context: hh
        }
      }
      return Bh
    }
    var wk = Bh(423),
      lk = Bh(734),
      Ck = Bh(1952),
      ik = Bh(2280),
      Yk = Bh(7773),
      Qk = Bh(2510),
      Lk = Bh(1748),
      pk = Bh(1204);
    async function dk(hh, bh) {
      let Bh;
      const xh = new Promise((hh => {
        Bh = setTimeout((() => {
          hh(!1)
        }), bh)
      }));
      try {
        return await Promise.race([hh.then((() => !0)), xh])
      } finally {
        clearTimeout(Bh)
      }
    }
    var Ik = Bh(1189),
      Jk = Bh(10287),
      Sk = Bh(1578),
      ak = Bh(8393),
      Nk = Bh(4835),
      gk = Bh(1757);
    const Fk = [
      [Nk.z.Keyboard, "typing"],
      [Nk.z.KeysDisabled, "keys off"],
      [Nk.z.LookFrozen, "look frozen"],
      [Nk.z.ClicksSuppressed, "clicks swallowed"],
      [Nk.z.Qte, "qte"],
      [Nk.z.TouchControls, "touch controls"],
      [Nk.z.Menu, "menu"],
      [Nk.z.InventoryOpen, "inventory"],
      [Nk.z.ScreenshotMode, "screenshot mode"]
    ];

    function sk(hh) {
      return `${Math.max(0,Math.round(hh/1e3))}s`
    }

    function qk(hh) {
      try {
        return (0, Jk.i)(hh).slice(0, 60)
      } catch {
        return `block ${hh}`
      }
    }

    function zk(hh, bh) {
      switch (hh[bh + ak.q.Rule]) {
        case ak.N.Default:
          return "game default";
        case ak.N.Cell:
          return "block rule";
        case ak.N.Type:
          return "block type rule";
        case ak.N.Area: {
          const Bh = bh + ak.q.Area,
            [xh, Vh, kh] = [hh[Bh], hh[Bh + 1], hh[Bh + 2]];
          return Vh >= 1e4 ? `area rule ${xh}x${kh} full height` : `area rule ${xh}x${Vh}x${kh}`
        }
        default:
          return `rule ${hh[bh+ak.q.Rule]}`
      }
    }

    function ck(hh) {
      const bh = hh[ak.q.Block];
      return 0 === bh ? "target none" : `target ${qk(bh)}, ${1===hh[ak.q.CanChange]?"can":"can't"} change it (${zk(hh,0)})`
    }

    function Dk() {
      let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : performance.now();
      const {
        words: bh,
        gH: Bh,
        refusedAtMs: xh
      } = (0, gk.v)();
      if (null === bh || bh.length < ak.q.Words) return;
      const Vh = [ck(bh)];
      if (null === Bh) Vh.push("pointer never locked");
      else {
        const bh = sk(hh - Bh.atMs),
          xh = null === Bh.fC ? "" : ` after ${sk(Bh.fC)} on`;
        Vh.push(Bh.locked ? `pointer lock on ${bh}` : `pointer lock off ${bh}${xh}`)
      }
      Vh.push(null === xh ? "no refusal" : `last refusal ${sk(hh-xh)} ago${function(hh){const bh=hh[ak.q.Refused+ak.q.Block],Bh=1===hh[ak.q.Refused+ak.q.CanChange]?", can change it now":"";return 0===bh?"":` on ${qk(bh)} (${zk(hh,ak.q.Refused)}${Bh})`}(bh)}`);
      const kh = bh[ak.q.Undos];
      Vh.push(0 === kh ? "no server undo" : `server undos ${kh} in a minute, last ${sk(bh[ak.q.UndoAgeMs])} ago`), 1 === bh[ak.q.AltHeld] && Vh.push("alt held"), 1 === bh[ak.q.BreakHeld] && Vh.push("break held");
      const Oh = bh[ak.q.Capture],
        vh = Fk.filter((hh => {
          let [bh] = hh;
          return 0 !== (Oh & bh)
        })).map((hh => {
          let [, bh] = hh;
          return bh
        }));
      Vh.push(`capture ${0===vh.length?"none":vh.join("+")}`);
      const Zh = (0, Sk.u)();
      return Vh.push(`open menus ${0===Zh.length?"none":Zh.join("+")}`), Vh.join("; ").slice(0, Wk.breakStateLength)
    }
    var jk = Bh(2450);
    async function ek(hh) {
      const bh = Wk,
        xh = (0, pk.e)(),
        Vh = {
          build: "" === xh ? String(wk.c) : `${wk.c}+${xh}`,
          client: Qk.m.client,
          site: mh.siteUsed,
          userAgent: navigator.userAgent.slice(0, bh.userAgentLength),
          language: vx.f.get().getCurrentLanguageCode()
        },
        kh = (0, Ik.B)();
      null !== kh && (Vh.visitSessionId = kh);
      const Oh = (0, Ck.c)().route.slice(0, bh.routeLength);
      "" !== Oh && (Vh.route = Oh), Vh.viewport = function() {
        var hh;
        return null !== (hh = xk) && void 0 !== hh ? hh : Bk()
      }().slice(0, bh.stringLength);
      const vh = (0, Yk.j)();
      null !== vh && (Vh.replayRecordingId = vh);
      const Zh = ik.appBridge.appHello;
      if (Zh) {
        Vh.app = {
          platform: Zh.platform
        };
        const hh = [Zh.appVersion, "" === Zh.build ? "" : `(${Zh.build})`].filter(Boolean).join(" ");
        "" !== hh && (Vh.app.version = hh.slice(0, bh.stringLength))
      }
      const Rh = (0, gk.y)();
      null !== Rh.renderBackend && (Vh.renderBackend = Rh.renderBackend.slice(0, bh.stringLength));
      const nh = (0, Lk.c)();
      if (null !== nh.gameNameWithVariation) {
        Vh.game = nh.gameNameWithVariation, null !== nh.lobbyName && (Vh.lobby = (0, lk.t)(nh.lobbyName) ? String(nh.lobbyName) : "private");
        const hh = function(hh) {
          if (null !== hh) try {
            return new URL(hh).host || void 0
          } catch {
            return
          }
        }(nh.websocketUrl);
        void 0 !== hh && (Vh.serverId = hh.slice(0, bh.stringLength)), null !== Rh.fps && (Vh.fps = Math.round(10 * Rh.fps) / 10), null !== Rh.pingMs && (Vh.pingMs = Math.round(Rh.pingMs));
        const Bh = Dk();
        void 0 !== Bh && (Vh.breakState = Bh)
      } else void 0 !== hh && "" !== hh && (Vh.game = hh.slice(0, bh.stringLength));
      const oh = function() {
        const hh = Wk.recentErrorFieldLength;
        return (0, jk.l)().slice(-Wk.recentErrors).map((bh => {
          let {
            atMs: Bh,
            kind: xh,
            code: Vh,
            message: kh,
            fingerprint: Oh
          } = bh;
          const vh = {
            atMs: Math.round(Bh),
            kind: xh.slice(0, hh),
            code: Vh.slice(0, hh),
            message: kh
          };
          return null !== Oh && (vh.fingerprint = Oh), vh
        }))
      }();
      oh.length > 0 && (Vh.recentErrors = oh);
      const Wh = await async function() {
        let hh;
        return await dk((async () => {
          const bh = await Bh.e(38).then((() => Bh(14175)));
          await dk(bh.clientHintsRead, 300), hh = bh.debugDeviceLines().slice(0, Wk.deviceLines).map((hh => hh.slice(0, Wk.deviceLineLength)))
        })().catch((hh => {
          console.warn("The player report's device lines didn't load", hh)
        })), 1500), hh
      }();
      return void 0 !== Wh && (Vh.deviceLines = Wh), Vh
    }
    var Gk = Bh(7116);

    function yk(hh) {
      const {
        maxAttachments: bh,
        contentTypes: Bh
      } = function(hh) {
        return hh ? {
          maxAttachments: 2,
          contentTypes: Rk
        } : {
          maxAttachments: 5,
          contentTypes: nk
        }
      }(hh);
      return {
        maxFiles: bh,
        contentTypes: Bh,
        maxFileBytes: 10485760,
        minTextLength: 10,
        maxTextLength: 1e3
      }
    }

    function Pk() {
      return yk(function() {
        var hh;
        const bh = null === (hh = Zb.userContextManager.peekCurrentUserContext()) || void 0 === hh ? void 0 : hh.signedInAccountId();
        return void 0 === bh || null === bh
      }())
    }

    function rk(hh, bh) {
      let {
        kind: Bh,
        category: xh,
        severity: Vh,
        text: kh,
        files: Oh
      } = hh;
      if (!(Bh in vk)) return "invalid";
      if (!vk[Bh].includes(xh)) return "badCategory";
      if (! function(hh, bh) {
          return void 0 === bh || null === bh ? "bug" !== hh : Zk.includes(bh)
        }(Bh, Vh)) return "badSeverity";
      if (kh.length < bh.minTextLength) return "textTooShort";
      if (kh.length > bh.maxTextLength) return "textTooLong";
      if (Oh.length > bh.maxFiles) return "tooManyAttachments";
      for (const vh of Oh) {
        if (!bh.contentTypes.includes(vh.type)) return "attachmentTypeNotAllowed";
        if (vh.size < 1) return "invalid";
        if (vh.size > bh.maxFileBytes) return "attachmentTooLarge"
      }
      return null
    }
    async function Uk(hh, bh) {
      const Bh = new Set,
        xh = new Set;
      return await Promise.all(hh.map((async hh => {
        const Vh = bh[hh.index];
        void 0 === Vh || xh.has(hh.index) || (xh.add(hh.index), await async function(hh, bh) {
          try {
            const Bh = await fetch(hh.uploadUrl, {
                method: "PUT",
                headers: hh.headers,
                body: bh,
                credentials: "omit",
                referrerPolicy: "no-referrer",
                signal: (0, tk.z)(Hk.r + (0, Hk.s)(bh.size))
              }),
              xh = Bh.ok || 412 === Bh.status;
            return xh || console.warn(`A player report attachment's upload was answered ${Bh.status}`), xh
          } catch (Bh) {
            return console.warn("A player report attachment didn't upload", Bh instanceof Error ? Bh.name : ""), !1
          }
        }(hh, Vh) && Bh.add(hh.index))
      }))), bh.flatMap(((hh, bh) => Bh.has(bh) ? [] : [bh]))
    }

    function Ak(hh) {
      if (!(hh instanceof Kb.d)) return {
        ok: !1,
        reason: "failed"
      };
      if (435 === hh.httpCode) {
        const bh = hh.responseBody,
          Bh = function(hh) {
            return "string" === typeof hh && Tk.includes(hh)
          }(null === bh || void 0 === bh ? void 0 : bh.reason) ? bh.reason : "invalid";
        return "disabled" === Bh ? ((0, Gk.d)(), {
          ok: !1,
          reason: Bh
        }) : "rateLimited" === Bh ? {
          ok: !1,
          reason: Bh
        } : {
          ok: !1,
          reason: "refused",
          refusal: Bh
        }
      }
      return 429 === hh.httpCode ? {
        ok: !1,
        reason: "rateLimited"
      } : 413 === hh.httpCode || 400 === hh.httpCode ? {
        ok: !1,
        reason: "refused",
        refusal: "invalid"
      } : {
        ok: !1,
        reason: "failed"
      }
    }

    function Mk(hh) {
      return (0, Zb.postJsonWithMetricsCookiesAndJsonResponse)(`${DB.clientSideServerUrls.indexUrl}/index/player-report/submit`, hh, {
        retries: 0
      })
    }
    async function Ek(hh) {
      try {
        if ((0, Gk.j)()) return {
          ok: !1,
          reason: "disabled"
        };
        const Bh = {
            ...hh,
            text: hh.text.trim(),
            files: [...hh.files]
          },
          xh = rk(Bh, Pk());
        if (null !== xh) return {
          ok: !1,
          reason: "refused",
          refusal: xh
        };
        const Vh = Bh.files.map((hh => ({
            contentType: hh.type,
            byteLength: hh.size
          }))),
          kh = await ek(Bh.game).catch((hh => (console.warn("A player report's context couldn't be read", hh), {}))),
          Oh = {
            kind: Bh.kind,
            category: Bh.category,
            text: Bh.text,
            attachments: Vh,
            context: kh
          };
        let vh;
        void 0 !== Bh.severity && (Oh.severity = Bh.severity);
        try {
          vh = await async function(hh) {
            const bh = mk(hh);
            try {
              return await Mk(bh)
            } catch (Bh) {
              const xh = mk(hh, 0);
              if (!(Bh instanceof Kb.d) || 413 !== Bh.httpCode || JSON.stringify(xh) === JSON.stringify(bh)) throw Bh;
              return await Mk(xh)
            }
          }(Oh)
        } catch (bh) {
          return Ak(bh)
        }
        const Zh = !0 === vh.attachmentsRefused,
          Rh = Zh ? [] : await Uk(Array.isArray(vh.uploads) ? vh.uploads : [], Bh.files);
        return {
          ok: !0,
          reportId: String(vh.reportId),
          attachmentsFailed: Rh.length,
          attachmentsRefused: Zh
        }
      } catch (Bh) {
        return console.warn("A player report couldn't be sent", Bh instanceof Error ? Bh.name : ""), {
          ok: !1,
          reason: "failed"
        }
      }
    }
    var uk = Bh(5662),
      hO = Bh(7119);
    const bO = {
        bug: "feedback:kindBug",
        feedback: "feedback:kindFeedback"
      },
      BO = {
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
      xO = {
        idea: "feedback:feedbackIdea",
        balance: "feedback:feedbackBalance",
        like: "feedback:feedbackLike",
        dislike: "feedback:feedbackDislike",
        other: "feedback:other"
      },
      VO = {
        bug: "feedback:howBad",
        feedback: "feedback:howImportant"
      },
      kO = {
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
      OO = {
        bug: "feedback:describeBug",
        feedback: "feedback:describeFeedback"
      },
      vO = {
        bug: "feedback:sent",
        feedback: "feedback:sentFeedback"
      },
      ZO = 1048576;

    function RO(hh) {
      return hh.contentTypes.some((hh => hh.startsWith("video/")))
    }

    function nO(hh) {
      return {
        min: String(hh.minTextLength),
        max: String(hh.maxFiles),
        size: String(Math.floor(hh.maxFileBytes / ZO))
      }
    }
    const oO = {
      textTooShort: "feedback:tooShort",
      textTooLong: "feedback:invalid",
      badCategory: "feedback:invalid",
      badSeverity: "feedback:invalid",
      tooManyAttachments: "feedback:tooManyFiles",
      attachmentTooLarge: "feedback:fileTooBig",
      attachmentTypeNotAllowed: "feedback:fileTypeClips",
      invalid: "feedback:invalid"
    };

    function WO(hh, bh) {
      return "attachmentTypeNotAllowed" !== hh || RO(bh) ? oO[hh] : "feedback:fileTypeImages"
    }
    var TO = Bh(6586);
    const HO = {
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      webp: "image/webp",
      mp4: "video/mp4",
      webm: "video/webm"
    };

    function tO(hh) {
      var bh;
      const Bh = null === (bh = /\.([a-z0-9]+)$/i.exec(hh.name)) || void 0 === bh ? void 0 : bh[1].toLowerCase(),
        xh = "" === hh.type && void 0 !== Bh ? HO[Bh] : void 0;
      return void 0 === xh ? hh : new File([hh], hh.name, {
        type: xh,
        lastModified: hh.lastModified
      })
    }

    function fO(hh, bh) {
      return hh.contentTypes.some((hh => hh === bh))
    }

    function XO(hh) {
      let {
        files: bh,
        onChange: Bh,
        limits: Vh,
        disabled: kh
      } = hh;
      const {
        t: Oh
      } = (0, Rh.D)(), vh = (0, xh.useRef)(null), [Zh, nh] = (0, xh.useState)(null), oh = nO(Vh);
      return (0, Vb.jsxs)("div", {
        className: "PlayerFeedbackAttachments",
        children: [(0, Vb.jsxs)("div", {
          className: "PlayerFeedbackAttachRow",
          children: [(0, Vb.jsxs)("div", {
            className: "PlayerFeedbackHint",
            children: [RO(Vh) && Oh("feedback:attachHintClips", oh), !RO(Vh) && Oh("feedback:attachHintImages", oh)]
          }), (0, Vb.jsx)("input", {
            ref: vh,
            type: "file",
            accept: Vh.contentTypes.join(","),
            multiple: !0,
            hidden: !0,
            onChange: hh => {
              var xh;
              const kh = Array.from(null !== (xh = hh.target.files) && void 0 !== xh ? xh : []);
              hh.target.value = "";
              const Oh = function(hh, bh, Bh) {
                const xh = [...hh];
                let Vh = null;
                for (const kh of bh.map(tO)) {
                  let hh = null;
                  fO(Bh, kh.type) ? 0 === kh.size ? hh = "invalid" : kh.size > Bh.maxFileBytes ? hh = "attachmentTooLarge" : xh.length >= Bh.maxFiles && (hh = "tooManyAttachments") : hh = "attachmentTypeNotAllowed", null === hh ? xh.push(kh) : Vh ??= hh
                }
                return {
                  files: xh,
                  refusal: Vh
                }
              }(bh, kh, Vh);
              nh(Oh.refusal), Bh(Oh.files)
            }
          }), (0, Vb.jsx)(Ah.c, {
            className: "PlayerFeedbackAttachButton",
            disabled: kh || bh.length >= Vh.maxFiles,
            padMouseOnly: !0,
            onClick: () => {
              (0, TO.g)(vh.current)
            },
            children: Oh("feedback:attach")
          })]
        }), bh.length > 0 && (0, Vb.jsx)("ul", {
          className: "PlayerFeedbackFiles",
          "data-replay-redact": !0,
          children: bh.map(((hh, xh) => {
            return (0, Vb.jsxs)(HB.c, {
              level: 2,
              surface: "card",
              as: "li",
              className: "PlayerFeedbackFile",
              children: [(0, Vb.jsx)("span", {
                className: "PlayerFeedbackFileName",
                children: hh.name
              }), (0, Vb.jsx)("span", {
                className: "PlayerFeedbackFileSize",
                children: (Vh = hh.size, Vh >= ZO ? `${(Vh/ZO).toFixed(1)} MB` : `${Math.max(1,Math.round(Vh/1024))} KB`)
              }), (0, Vb.jsx)("button", {
                type: "button",
                className: "PlayerFeedbackFileRemove",
                "aria-label": Oh("feedback:removeFile", {
                  name: hh.name
                }),
                onClick: () => {
                  nh(null), Bh(bh.filter(((hh, bh) => bh !== xh)))
                },
                children: (0, Vb.jsx)(Mh.b, {
                  name: "xmark"
                })
              })]
            }, `${xh}:${hh.name}`);
            var Vh
          }))
        }), null !== Zh && (0, Vb.jsx)("div", {
          className: "PlayerFeedbackFileRefusal",
          role: "alert",
          children: Oh(WO(Zh, Vh), oh)
        })]
      })
    }

    function KO(hh, bh, Bh) {
      return hh.attachmentsRefused && bh > 0 ? "feedback:sentWithoutAttachments" : hh.attachmentsFailed > 0 ? "feedback:sentAttachmentFailed" : vO[Bh]
    }

    function mO(hh) {
      let {
        onSent: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), {
        gameState: Vh
      } = (0, Th.m)(["gameState"]), kh = Pk(), [Oh] = (0, xh.useState)(hO.m), {
        opened: vh
      } = Oh, [nh, oh] = (0, xh.useState)(vh.kind), [Wh, th] = (0, xh.useState)(vh.categories), [fh, Kh] = (0, xh.useState)(vh.severities), [mh, wh] = (0, xh.useState)(vh.text), [lh, Ch] = (0, xh.useState)(vh.game), [ih, Yh] = (0, xh.useState)([]), [Qh, Lh] = (0, xh.useState)(!1), [ph, dh] = (0, xh.useState)(null), [Ih, Jh] = (0, xh.useState)(0), Sh = (0, xh.useRef)(!0), ah = (0, xh.useRef)(!1), Nh = (0, xh.useRef)(vh);
      Nh.current = {
        kind: nh,
        categories: Wh,
        severities: fh,
        text: mh,
        game: lh
      }, (0, xh.useEffect)((() => () => {
        Sh.current = !1, ah.current || (0, hO.n)(Nh.current, Oh)
      }), [Oh]);
      const gh = "bug" === nh,
        Fh = Wh[nh],
        sh = fh[nh],
        qh = mh.trim(),
        zh = qh.length >= kh.minTextLength,
        ch = null !== Fh && zh && !Qh,
        Dh = "inGame" !== Vh,
        jh = !(0, Zh.isMobileApp)(),
        eh = nO(kh),
        Gh = async () => {
          if (null === Fh || !ch) return;
          Lh(!0), dh(null);
          const hh = lh.trim(),
            Bh = {
              kind: nh,
              category: Fh,
              ...null === sh ? {} : {
                severity: sh
              },
              text: qh,
              files: ih,
              ...Dh && "" !== hh ? {
                game: hh
              } : {}
            },
            xh = Nh.current;
          let Vh;
          ah.current = !0, (0, hO.q)(xh, Oh.owner);
          try {
            Vh = await Ek(Bh)
          } catch (Zh) {
            console.warn("The feedback form's report threw", Zh), Vh = {
              ok: !1,
              reason: "failed"
            }
          }
          if (!0 === Vh.ok) return (0, hO.e)(xh), px.f.showMessage({
            translationKey: KO(Vh, ih.length, nh)
          }), void bh();
          if (!Sh.current) {
            const hh = "disabled" === Vh.reason ? "feedback:disabled" : (0, hO.i)(xh) ? "feedback:failedKept" : "feedback:failed";
            return void px.f.showMessage({
              translationKey: hh
            })
          }
          const vh = function(hh, bh) {
            switch (hh.reason) {
              case "rateLimited":
                return "feedback:rateLimited";
              case "disabled":
                return "feedback:disabled";
              case "refused":
                return WO(hh.refusal, bh);
              default:
                return "feedback:failed"
            }
          }(Vh, kh);
          ah.current = !1, Lh(!1), dh(vh)
        }, yh = gh ? kk.map((hh => ({
          value: hh,
          label: Bh(BO[hh])
        }))) : Ok.map((hh => ({
          value: hh,
          label: Bh(xO[hh])
        })));
      return (0, Vb.jsxs)("div", {
        className: "PlayerFeedbackForm",
        children: [(0, Vb.jsx)("fieldset", {
          className: "PlayerFeedbackFieldset",
          disabled: Qh,
          children: (0, Vb.jsxs)("div", {
            className: "PlayerFeedbackFields",
            children: [(0, Vb.jsx)("div", {
              className: "PlayerFeedbackRow",
              children: (0, Vb.jsx)(uk.d, {
                className: "PlayerFeedbackKind",
                ariaLabel: Bh("feedback:title"),
                options: Vk.map((hh => ({
                  value: hh,
                  label: Bh(bO[hh])
                }))),
                value: nh,
                onChange: oh
              })
            }), (0, Vb.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Vb.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Bh("feedback:type")
              }), (0, Vb.jsx)(Ox.e, {
                options: yh,
                value: null !== Fh && void 0 !== Fh ? Fh : "",
                placeholder: Bh("feedback:chooseType"),
                disabled: Qh,
                revealOnOpen: !0,
                keyboard: !0,
                onChange: hh => {
                  if (gh && "social" === hh.value) return Jh(Ih + 1), void
                  function(hh) {
                    "inGame" === hh ? (Hh.f.openPage(Xh.o.LOBBY_LEADERBOARD), px.f.showMessage({
                      translationKey: "feedback:reportPlayerInGame"
                    })) : Zh.featureFlags.useSocialFeatures ? (Hh.f.openPage(Xh.o.SOCIAL), px.f.showMessage({
                      translationKey: "feedback:reportPlayerOutOfGame"
                    })) : px.f.showMessage({
                      translationKey: "general:reportFromGame"
                    })
                  }(Vh);
                  th(gh ? {
                    ...Wh,
                    bug: hh.value
                  } : {
                    ...Wh,
                    feedback: hh.value
                  })
                }
              }, `${nh}-${Ih}`)]
            }), (0, Vb.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Vb.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Bh(VO[nh])
              }), (0, Vb.jsx)(uk.d, {
                className: "PlayerFeedbackSeverity",
                ariaLabel: Bh(VO[nh]),
                options: Zk.map((hh => ({
                  value: hh,
                  label: Bh(kO[nh][hh])
                }))),
                value: sh,
                onChange: hh => {
                  Kh({
                    ...fh,
                    [nh]: hh
                  })
                }
              })]
            }), Dh && (0, Vb.jsxs)("div", {
              className: "PlayerFeedbackRow",
              children: [(0, Vb.jsx)("div", {
                className: "PlayerFeedbackLabel",
                children: Bh("general:game")
              }), (0, Vb.jsx)(uh.b, {
                className: "PlayerFeedbackGame",
                maxLength: 40,
                defaultValue: vh.game,
                placeholderText: Bh("feedback:gamePlaceholder"),
                ariaLabel: Bh("feedback:gamePlaceholder"),
                onValueChange: Ch
              })]
            }), (0, Vb.jsx)(uh.b, {
              className: "PlayerFeedbackText",
              useTextarea: !0,
              maxLength: kh.maxTextLength,
              defaultValue: vh.text,
              placeholderText: Bh(OO[nh]),
              ariaLabel: Bh(OO[nh]),
              onValueChange: wh
            }), (0, Vb.jsxs)("div", {
              className: "PlayerFeedbackUnderText",
              children: [(0, Vb.jsxs)("div", {
                className: "PlayerFeedbackHint",
                children: [!zh && Bh("feedback:tooShort", eh), zh && null === Fh && Bh("feedback:chooseTypeToSend")]
              }), (0, Vb.jsx)("div", {
                className: "PlayerFeedbackCount",
                children: `${mh.length} / ${kh.maxTextLength}`
              })]
            }), jh && (0, Vb.jsx)(XO, {
              files: ih,
              onChange: Yh,
              limits: kh,
              disabled: Qh
            }), gh && (0, Vb.jsx)("div", {
              className: "PlayerFeedbackHint",
              children: Bh("feedback:playerReportNote")
            })]
          })
        }), null !== ph && (0, Vb.jsx)("div", {
          className: "PlayerFeedbackError",
          role: "alert",
          children: Bh(ph, eh)
        }), (0, Vb.jsx)("div", {
          className: "PlayerFeedbackActions",
          children: (0, Vb.jsx)(Ah.c, {
            className: "PlayerFeedbackSend",
            onClick: () => {
              Gh()
            },
            disabled: !ch,
            loading: Qh,
            children: Bh("feedback:send")
          })
        })]
      })
    }

    function wO() {
      const [hh, bh] = (0, xh.useState)(0);
      return (0, xh.useEffect)((() => {
        ! function() {
          try {
            xk = Bk()
          } catch (hh) {
            xk = null, console.warn("The player report's viewport wasn't read", hh)
          }
        }()
      }), []), (0, Vb.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Vb.jsx)(mO, {
          onSent: () => {
            bh((hh => hh + 1))
          }
        }, hh)
      })
    }
    var lO = Bh(4754),
      CO = Bh(4748);

    function iO() {
      Hh.f.close()
    }

    function YO() {
      const [hh, bh] = (0, xh.useState)([]);
      return (0, xh.useEffect)((() => {
        let hh = !1;
        return (0, lO.d)().then((Bh => {
          hh || bh(Bh)
        })).catch((hh => {
          console.warn("Failed to load the update logs", hh)
        })), () => {
          hh = !0
        }
      }), []), (0, Vb.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Vb.jsx)("div", {
          className: "UpdateLogsContainer",
          children: hh.map(((hh, bh) => (0, Vb.jsx)(CO.g, {
            updateLog: hh,
            index: bh,
            close: iO
          }, bh)))
        })
      })
    }

    function QO() {
      return Promise.all([Bh.e(106), Bh.e(202), Bh.e(203), Bh.e(199)]).then((() => Bh(45039))).then((hh => ({
        default: hh.ShaderPackCategory
      })), (hh => (console.error("Failed to load the shader pack settings", hh), {
        default: LO
      })))
    }

    function LO() {
      const {
        t: hh
      } = (0, Rh.D)();
      return (0, Vb.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: hh("shaderPack:tabLoadFailed")
      })
    }
    const pO = (0, xh.lazy)((() => Bh.e(354).then((() => Bh(45031))).then((hh => ({
        default: hh.BloxdInformation
      }))))),
      dO = (0, xh.lazy)(QO);

    function IO() {
      const hh = new Date,
        bh = 6 * (hh.getMonth() + hh.getDate()) % Xh.K.length;
      return [...Xh.K, ...Xh.K].slice(bh, bh + 6)
    }

    function JO() {
      const {
        t: hh
      } = (0, Rh.D)(), [bh] = (0, xh.useState)(IO);
      return (0, Vb.jsx)("div", {
        className: "SettingsMenuRightInner",
        children: (0, Vb.jsxs)("div", {
          className: "SettingBox",
          children: [(0, Vb.jsx)("div", {
            className: "AlternativeDomainsTitle",
            children: hh("settingsMenu:unblockedDomainsDescription")
          }), (0, Vb.jsx)("div", {
            className: "AlternativeDomainsList",
            children: bh.map((hh => (0, Vb.jsxs)(Ah.c, {
              onClick: () => {
                window.open(`https://${hh}`)
              },
              children: [(0, Vb.jsx)(Mh.b, {
                name: "arrow-up-right-from-square"
              }), " ", hh]
            }, hh)))
          })]
        })
      })
    }
    const SO = (0, xh.memo)((function(hh) {
      let {
        tab: bh,
        inGame: Bh,
        minChunkAddDist: Vh,
        setApplySettingsCallback: kh
      } = hh;
      switch (bh) {
        case "account":
          return (0, Vb.jsx)(Vx, {
            inGame: Bh
          });
        case "general":
          return (0, Vb.jsx)(Xx, {
            inGame: Bh
          });
        case "audio":
          return (0, Vb.jsx)(mx, {});
        case "notifications":
          return (0, Vb.jsx)(Fx, {});
        case "graphics":
          return (0, Vb.jsx)(bV, {
            minChunkAddDist: Vh,
            getValue: dh,
            onChange: ah,
            setApplySettingsCallback: kh
          });
        case "texturePack":
          return (0, Vb.jsx)(GV.c, {});
        case "oH":
          return (0, Vb.jsx)(xh.Suspense, {
            fallback: (0, Vb.jsx)(Eh.c, {}),
            children: (0, Vb.jsx)(dO, {
              setApplySettingsCallback: kh
            })
          });
        case "controls":
          return (0, Vb.jsx)(BV.e, {});
        case "crosshair":
          return (0, Vb.jsx)(jV, {});
        case "controller":
          return (0, Vb.jsx)(eV.c, {});
        case "updateLog":
          return (0, Vb.jsx)(YO, {});
        case "information":
          return (0, Vb.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, Vb.jsx)("div", {
              className: "SettingBox",
              children: (0, Vb.jsx)(xh.Suspense, {
                fallback: (0, Vb.jsx)(Eh.c, {}),
                children: (0, Vb.jsx)(pO, {})
              })
            })
          });
        case "alternativeDomains":
          return (0, Vb.jsx)(JO, {});
        case "replayViewer":
          return (0, Vb.jsx)(EV, {});
        case "developerTools":
          return (0, Vb.jsx)("div", {
            className: "SettingsMenuRightInner",
            children: (0, Vb.jsx)(kb, {
              setApplySettingsCallback: kh
            })
          });
        case "feedback":
          return (0, Vb.jsx)(wO, {})
      }
    }));

    function aO(hh) {
      return hh ? "general" : "account"
    }
    const NO = new Map,
      gO = [2, 2],
      FO = (0, xh.memo)((function(hh) {
        let {
          show: bh
        } = hh;
        const {
          gameState: Bh,
          openSettingsCategory: Vh
        } = (0, Th.m)(["gameState", "openSettingsCategory"]), {
          userContext: Yh
        } = (0, kh.e)(), {
          t: Qh
        } = (0, Rh.D)(), Lh = (0, Ph.c)(), ph = (0, xh.useContext)(rh.f).tabs, [Ih, Jh] = (0, xh.useState)(null), Sh = (0, xh.useRef)(null), Nh = (0, vh.h)("minChunkAddDist"), Fh = "inGame" === Bh, [qh, zh] = (0, xh.useState)({
          tab: aO(Fh),
          seq: 0
        }), ch = (0, xh.useRef)(0), [jh, eh] = (0, xh.useState)(null), Mh = (0, xh.useRef)(jh);
        Mh.current = jh;
        const [Eh, uh] = (0, xh.useState)(!1), hb = (0, xh.useRef)(null), bb = (0, fh.i)(Wh.f, (0, Wh.b)()), Bb = (hh, bh, Bh) => {
          switch (hh) {
            case "replayViewer":
              return Fh;
            case "developerTools":
              return (0, Oh.e)(Yh);
            case "texturePack":
              return Zh.featureFlags.settings.canChangeTexturePack;
            case "oH":
              return Zh.featureFlags.settings.canUseShaderPacks;
            case "notifications":
              return Zh.featureFlags.useSocialFeatures || null !== Yh.dailyDrop;
            case "alternativeDomains":
              return "crazygames" !== mh.siteUsed;
            case "controller":
              return Zh.featureFlags.useControllerSupport && (bb || "controller" === bh);
            case "feedback":
              return Bh;
            default:
              return !0
          }
        }, xb = qh.tab, kb = Object.keys(Ch.b).filter((hh => Bb(hh, xb, Lh || Eh))), Ob = kb.includes(xb) ? xb : aO(Fh), [vb, Zb] = (0, xh.useState)(!1), Rb = (0, xh.useRef)(null);
        if (vb !== bh)
          if (Zb(bh), ch.current++, bh) {
            var nb;
            const hh = Th.d.get("openSettingsCategory");
            hb.current = hh, uh(Lh);
            const bh = (0, ih.i)() ? NO.get(Fh) : void 0,
              Bh = Rb.current,
              xh = Bh && Hh.f.stack().includes(Bh.screen) ? Bh.tab : null,
              Vh = null !== (nb = null !== hh && void 0 !== hh ? hh : xh) && void 0 !== nb ? nb : bh;
            Rb.current = null, zh({
              tab: void 0 !== Vh && Bb(Vh, Vh, Lh) ? Vh : aO(Fh),
              seq: qh.seq + 1
            }), eh(null)
          } else {
            const hh = Hh.f.stack().find((hh => "page" === hh.kind && hh.page === Xh.o.SETTINGS));
            Rb.current = hh ? {
              tab: Ob,
              screen: hh
            } : null
          }(0, fh.h)("toggleFullCoordinateOverlay", (() => {
            const hh = dh("showCoordinates") && dh("showChunkCoordinates") && dh("showFPS");
            ah("showCoordinates", !hh), ah("showChunkCoordinates", !hh), ah("showFPS", !hh)
          }));
        const ob = null !== Ih && void 0 !== Ih ? Ih : ph;
        (0, xh.useEffect)((() => {
          if (bh && null !== ob) return function(hh) {
            if (sh) return () => {};
            let bh = null,
              Bh = null;
            const xh = () => {
                var hh;
                null !== Bh && (clearTimeout(Bh), Bh = null), null === (hh = bh) || void 0 === hh || hh.disconnect(), bh = null
              },
              Vh = () => {
                const bh = Dh(hh);
                null !== bh && (sh = !0, xh(), (0, gh.reportAnalyticsClick)({
                  id: "settings.unknown_tab_seen",
                  value: yh(window.location.hostname, Gh(bh))
                }))
              };
            return Bh = setTimeout((() => {
              Bh = null, Vh(), sh || (bh = new MutationObserver(Vh), bh.observe(hh, {
                childList: !0,
                subtree: !0
              }))
            }), 2e3), xh
          }(ob)
        }), [bh, ob]), (0, xh.useLayoutEffect)((() => {
          null !== Sh.current && (Sh.current.scrollTop = 0)
        }), [qh.seq]), (0, xh.useEffect)((() => {
          if ((0, Kh.K)(Nh)) return;
          const [hh, bh] = (0, oh.f)(), [Bh, xh] = (0, wh.d)(Nh), Vh = (0, lh.b)(Nh[0], hh, Bh), kh = (0, lh.b)(Nh[1], bh, xh);
          nh.gameBridge.send("setChunkAddDistance", {
            horizontal: Vh,
            vertical: kh
          })
        }), [Nh]);
        const Wb = (0, xh.useCallback)((hh => {
            eh((() => hh))
          }), []),
          Tb = (0, xh.useRef)(!1),
          Hb = (0, xh.useRef)(null),
          tb = (0, xh.useCallback)((async () => {
            const hh = Mh.current;
            if (null !== hh) {
              Mh.current = null, eh(null), Tb.current = !0;
              try {
                await hh()
              } finally {
                Tb.current = !1;
                const hh = Hb.current;
                Hb.current = null, hh && (0, th.y)(Hh.f.stack()) === Xh.o.SETTINGS && hh()
              }
            }
          }), []),
          fb = (0, xh.useCallback)((async hh => {
            NO.set(Fh, hh);
            const bh = ++ch.current;
            hh !== Ob && await tb(), bh === ch.current && zh((bh => ({
              tab: hh,
              seq: bh.seq + 1
            })))
          }), [Fh, Ob, tb]);
        return (0, xh.useEffect)((() => {
          if (null !== Vh) {
            if (Th.d.set({
                openSettingsCategory: null
              }), hb.current === Vh) return hb.current = null, void NO.set(Fh, Vh);
            fb(Vh)
          }
        }), [Vh, Fh, fb]), (0, xh.useEffect)((() => {
          if (!bh) return;
          const hh = Hh.f.registerHold((hh => Tb.current ? (Hb.current = hh, !0) : null !== Mh.current && (Hb.current = hh, tb(), !0)));
          return () => {
            hh(), Hb.current = null, tb()
          }
        }), [bh, tb]), bh ? (0, Vb.jsx)(Uh.h, {
          tabs: kb.map((hh => ({
            value: hh,
            icon: Ch.b[hh].icon,
            label: Qh(Ch.b[hh].displayName)
          }))),
          value: Ob,
          ariaLabel: Qh("general:settings"),
          swipeable: !0,
          tabsRef: Jh,
          tallTabs: !0,
          onChange: hh => {
            fb(hh)
          },
          children: (0, Vb.jsx)("div", {
            ref: Sh,
            className: "SettingsMenu",
            children: (0, Vb.jsxs)("div", {
              className: "SettingsMenuRight",
              children: [(0, Vb.jsx)(SO, {
                tab: Ob,
                inGame: Fh,
                minChunkAddDist: null !== Nh && void 0 !== Nh ? Nh : gO,
                setApplySettingsCallback: Wb
              }, Ob), null !== jh && (0, Vb.jsx)("div", {
                className: "SettingsMenuRightFooter",
                children: (0, Vb.jsx)(Ah.c, {
                  className: "SettingsMenuRightFooterButton",
                  onClick: () => {
                    tb()
                  },
                  children: Qh("general:apply")
                })
              })]
            })
          })
        }) : null
      }));
    var sO = Bh(3669);

    function qO() {
      const {
        userContext: hh
      } = (0, kh.e)();
      return (0, Vb.jsxs)("div", {
        className: "CharacterCustomisationLoading",
        children: [(0, Vb.jsx)("div", {
          className: "CharacterCustomisationLoadingItems"
        }), (0, Vb.jsx)("div", {
          className: "CharacterCustomisationLoadingFigure",
          children: (0, Vb.jsx)(sO.e, {
            outfit: hh.getPlayerCosmetics()
          })
        })]
      })
    }
    var zO = Bh(3698),
      cO = Bh(3977),
      DO = Bh(39747),
      jO = Bh(5160);
    const eO = (0, xh.lazy)((() => (0, zO.e)((hh => hh.loadCharacterCustomisationUI()), (hh => hh.CharacterCustomisationUI)))),
      GO = "openCustomisationTab";

    function yO(hh) {
      var bh, Bh, Vh;
      let {
        show: Oh
      } = hh;
      const {
        t: vh
      } = (0, Rh.D)(), {
        userContext: Zh
      } = (0, kh.e)(), nh = (0, bB.usePurchasesAllowed)(), oh = (0, xh.useRef)(null);
      var Wh, Th;
      Zh !== Zb.NULL_USER_CONTEXT && (null === (bh = oh.current) || void 0 === bh ? void 0 : bh.whamm) !== Zh.whamm && (oh.current = {
        whamm: Zh.whamm,
        mountKey: (null !== (Wh = null === (Th = oh.current) || void 0 === Th ? void 0 : Th.mountKey) && void 0 !== Wh ? Wh : -1) + 1
      });
      const [Hh, th] = (0, xh.useState)("characters"), [Kh, mh] = (0, xh.useState)({
        tab: "characters",
        seq: 0
      }), wh = hh => {
        mh((bh => ({
          tab: hh,
          seq: bh.seq + 1
        })))
      };
      (0, fh.h)(GO, wh);
      const lh = null !== (0, jO.o)(),
        Ch = Zh.getOwnedCosmeticPacks(),
        ih = Xh.xc.filter((hh => "pet" === hh || "aura" === hh || "hands" === hh || "walk" === hh ? lh || (0, cO.q)(hh).some((bh => bh !== `${hh}_none` && (0, cO.I)(hh, bh, Ch))) : "cape" !== hh && "nameColour" !== hh || ((0, Qb.e)(Zh.getPlayerRanks()) || nh || "cape" === hh && (0, cO.q)(hh).some((bh => !(0, cO.v)(hh, bh) && (0, cO.I)(hh, bh, Ch)))))).join(),
        Yh = (0, xh.useMemo)((() => ih.split(",")), [ih]);
      return Oh ? (0, Vb.jsx)(Uh.h, {
        tabs: Yh.map((hh => ({
          value: hh,
          icon: Xh.V[hh],
          label: vh(Xh.Z[hh])
        }))),
        value: Hh,
        ariaLabel: vh("general:customize"),
        reselectable: !0,
        onChange: wh,
        children: (0, Vb.jsx)("div", {
          className: "Menu CharCustomisation",
          children: (0, Vb.jsx)("div", {
            className: "CharCustomisationMain",
            children: (0, Vb.jsx)(xh.Suspense, {
              fallback: (0, Vb.jsx)(qO, {}),
              children: (0, Vb.jsx)(eO, {
                sections: Yh,
                jump: Kh,
                onSectionShown: th
              }, null !== (Bh = null === (Vh = oh.current) || void 0 === Vh ? void 0 : Vh.mountKey) && void 0 !== Bh ? Bh : 0)
            })
          })
        })
      }) : null
    }
    var PO = Bh(39752),
      rO = Bh(7498),
      UO = Bh(6926),
      AO = Bh(13504),
      MO = Bh(39760),
      EO = Bh(39773),
      uO = Bh(10266),
      hv = Bh(2802),
      bv = Bh(8484);

    function Bv(hh) {
      let {
        item: bh,
        size: Bh
      } = hh;
      const {
        image: xh,
        schematicId: Vh,
        imageColour: kh
      } = bh;
      if (Vh) return (0, Vb.jsx)("div", {
        className: "ShopSchematic",
        style: Bh && {
          width: `${Bh.width}rem`,
          height: `${Bh.height}rem`
        },
        children: (0, Vb.jsx)(bv.c, {
          game: {
            schematicId: Vh
          }
        })
      });
      if ((0, uO.i)(xh)) {
        const hh = Bh && `${Bh.height}rem`;
        return (0, Vb.jsx)("img", {
          src: pB.o[xh],
          style: Bh && {
            width: hh,
            height: hh
          },
          alt: xh,
          draggable: !1
        })
      }
      var Oh, vh, Zh;
      if ((0, hv.g)(xh)) return Bh ? (0, Vb.jsx)("div", {
        className: "ShopBlock",
        style: {
          minWidth: `${Bh.width}rem`,
          height: "0",
          minHeight: `${Bh.height}rem`
        },
        children: (0, Vb.jsx)(hv.e, {
          itemName: xh,
          amount: null !== (Oh = bh.amount) && void 0 !== Oh ? Oh : 0,
          amountFontSize: Bh.height / 4 + "rem",
          enchantmentTier: null === (vh = bh.enchant) || void 0 === vh ? void 0 : vh.tier
        })
      }) : (0, Vb.jsx)(hv.e, {
        itemName: xh,
        amount: 0,
        enchantmentTier: null === (Zh = bh.enchant) || void 0 === Zh ? void 0 : Zh.tier
      });
      const Rh = xh.slice(-4);
      return ".jpg" === Rh || ".png" === Rh ? (0, Vb.jsx)(xv, {
        image: xh,
        width: null === Bh || void 0 === Bh ? void 0 : Bh.width
      }) : (0, Vb.jsx)(Mh.b, {
        name: xh,
        className: "SelectedItemImage",
        style: {
          color: kh
        }
      })
    }

    function xv(hh) {
      let {
        image: bh,
        width: Bh
      } = hh;
      const {
        gameNameWithVariation: xh
      } = (0, Rx.m)("connectedGame"), Vh = bh.endsWith(".jpg");
      return (0, Vb.jsx)("img", {
        className: WB()({
          ShopPixelImage: !Vh
        }),
        style: void 0 === Bh ? void 0 : {
          width: `${Vh?1.6*Bh:Bh}rem`,
          height: "auto",
          fontSize: "1.25rem"
        },
        src: `/textures/games/${(0,Yb.wb)(xh)}/${bh}`,
        alt: bh,
        draggable: !1
      })
    }
    var Vv = Bh(2905),
      kv = Bh(39573),
      Ov = Bh(2601),
      vv = Bh(39781),
      Zv = Bh(1526),
      Rv = Bh(2226),
      nv = Bh(13621),
      ov = Bh(4886),
      Wv = Bh(4893),
      Tv = Bh(39786);
    const Hv = [{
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

    function tv(hh) {
      for (const {
          threshold: bh,
          suffix: Bh
        }
        of Hv)
        if (hh >= bh) {
          const xh = hh / bh;
          return xh >= 100 ? `${Math.floor(xh)}${Bh}` : xh >= 10 ? `${xh.toFixed(1).replace(/\.0$/,"")}${Bh}` : `${xh.toFixed(2).replace(/\.?0+$/,"")}${Bh}`
        } return String(hh)
    }
    var fv = Bh(2234);
    const Xv = {
        normal: "0.8em",
        big: "1em"
      },
      Kv = (0, xh.memo)((function(hh) {
        let {
          item: bh,
          amount: Bh = 0,
          size: xh = "normal",
          tier: Vh = null
        } = hh;
        return (0, Vb.jsx)("div", {
          className: WB()("SmpSlot", `SmpSlot-${xh}`),
          children: bh && (0, Vb.jsx)(hv.e, {
            itemName: bh,
            amount: Bh > 1 ? Bh : 0,
            amountFontSize: Xv[xh],
            enchantmentTier: Vh
          })
        })
      }));

    function mv(hh) {
      let {
        enchant: bh
      } = hh;
      const Bh = bh ? (0, MO.l)(bh.enchantments) : [];
      return 0 === Bh.length ? null : (0, Vb.jsx)("small", {
        className: "SmpEnchantments",
        children: Bh.map((hh => {
          let [Bh, xh] = hh;
          return (0, Vb.jsxs)("span", {
            children: [(0, Vb.jsx)(Ov.c, {
              text: [{
                icon: (0, MO.e)(Bh, null === bh || void 0 === bh ? void 0 : bh.enchantmentData)
              }]
            }), (0, MO.h)(Bh, xh)]
          }, Bh)
        }))
      })
    }

    function wv(hh) {
      let {
        amount: bh,
        exact: Bh = !1,
        className: xh
      } = hh;
      return (0, Vb.jsxs)("span", {
        className: WB()("SmpGold", xh),
        children: [(0, Vb.jsx)("span", {
          className: "SmpCoin",
          children: (0, Vb.jsx)(hv.e, {
            itemName: "Gold Coin",
            amount: 0
          })
        }), Bh ? bh.toLocaleString("en-US") : tv(bh)]
      })
    }

    function lv(hh) {
      let {
        className: bh,
        children: Bh
      } = hh;
      return (0, Vb.jsx)(HB.c, {
        level: 3,
        size: "medium",
        surface: "raised",
        className: bh,
        children: Bh
      })
    }

    function Cv(hh) {
      let {
        className: bh,
        children: Bh,
        ...xh
      } = hh;
      return (0, Vb.jsx)(HB.c, {
        ...xh,
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: bh,
        children: Bh
      })
    }

    function iv(hh) {
      let {
        count: bh = 5,
        grid: Bh = !1
      } = hh;
      return (0, Vb.jsx)("div", {
        className: Bh ? "SmpCardGrid" : "SmpList",
        "aria-hidden": "true",
        children: Array.from({
          length: bh
        }, ((hh, bh) => (0, Vb.jsxs)(lv, {
          className: WB()(Bh ? "SmpListingCard" : "SmpRow", "SmpSkeleton"),
          children: [(0, Vb.jsx)("div", {
            className: WB()("SmpSlot", Bh ? "SmpSlot-big" : "SmpSlot-normal")
          }), (0, Vb.jsxs)("div", {
            className: "SmpRowText",
            children: [(0, Vb.jsx)("b", {}), (0, Vb.jsx)("small", {})]
          }), (0, Vb.jsx)("div", {
            className: "SmpSkeletonButton"
          })]
        }, bh)))
      })
    }

    function Yv(hh) {
      let {
        title: bh,
        children: Bh
      } = hh;
      return (0, Vb.jsxs)(HB.c, {
        level: 2,
        surface: "raised",
        className: "SmpEmpty",
        children: [(0, Vb.jsx)("b", {
          children: bh
        }), Bh && (0, Vb.jsx)("small", {
          children: Bh
        })]
      })
    }

    function Qv(hh) {
      let {
        entry: bh
      } = hh;
      return (0, Vb.jsx)(Yv, {
        title: (0, Vb.jsx)(Ov.c, {
          text: bh.item.customTitle
        }),
        children: (0, Vb.jsx)(Ov.c, {
          text: bh.item.description
        })
      })
    }

    function Lv(hh) {
      return 0 === hh.options.length ? null : (0, Vb.jsx)(uk.d, {
        ...hh,
        className: WB()("SmpChoice", hh.className),
        reselectable: !0
      })
    }

    function pv() {
      return (0, Vb.jsx)("span", {
        className: "SmpLoader",
        children: (0, Vb.jsx)(hb.c, {})
      })
    }

    function dv(hh) {
      let {
        value: bh,
        onChange: Bh,
        min: Vh = 1,
        max: kh,
        step: Oh = 1,
        label: vh
      } = hh;
      const Zh = (0, xh.useRef)(null),
        Rh = (0, xh.useRef)(bh);
      Rh.current = bh;
      const [nh, oh] = (0, xh.useState)(null), Wh = hh => Math.max(Vh, Math.min(kh, Math.floor(hh))), Th = hh => {
        const bh = Rh.current,
          xh = "function" === typeof Oh ? Oh(bh, hh) : Oh,
          Vh = Wh(bh + xh * hh);
        Rh.current = Vh, Bh(Vh)
      };
      (0, xh.useEffect)((() => {
        if (null === nh) return;
        let hh;
        const bh = () => {
            oh(null)
          },
          Bh = setTimeout((() => {
            hh = setInterval((() => {
              Th(nh);
              const hh = Rh.current;
              (nh > 0 ? hh >= kh : hh <= Vh) && bh()
            }), 70)
          }), 380);
        return window.addEventListener("pointerup", bh), window.addEventListener("pointercancel", bh), window.addEventListener("blur", bh), () => {
          clearTimeout(Bh), clearInterval(hh), window.removeEventListener("pointerup", bh), window.removeEventListener("pointercancel", bh), window.removeEventListener("blur", bh)
        }
      }), [nh]), (0, xh.useEffect)((() => {
        const hh = Zh.current;
        hh && document.activeElement !== hh && hh.value !== String(bh) && (hh.value = String(bh))
      }), [bh]), (0, xh.useEffect)((() => {
        const hh = Zh.current;
        if (!hh) return;
        const bh = () => {
          hh.value = String(Rh.current)
        };
        return hh.addEventListener("blur", bh), () => {
          hh.removeEventListener("blur", bh)
        }
      }), []);
      const Hh = hh => (0, Vb.jsx)("button", {
        type: "button",
        className: "SmpStepButton",
        "aria-label": `${hh>0?"More":"Less"} ${vh}`,
        disabled: hh > 0 ? bh >= kh : bh <= Vh,
        onPointerDown: bh => {
          0 === bh.button && ((0, fv.i)(), Th(hh), oh(hh))
        },
        onKeyDown: bh => {
          "Enter" !== bh.key && " " !== bh.key || Th(hh)
        },
        onContextMenu: hh => {
          hh.preventDefault()
        },
        children: hh > 0 ? "+" : "\u2212"
      });
      return (0, Vb.jsxs)("div", {
        className: "SmpStepper",
        children: [Hh(-1), (0, Vb.jsx)(uh.b, {
          className: "SmpStepperInput",
          domRef: Zh,
          defaultValue: String(bh),
          ariaLabel: vh,
          type: "text",
          blurOnEnter: !0,
          onValueChange: hh => {
            const bh = hh.replace(/[^\d]/g, "");
            Zh.current && bh !== hh && (Zh.current.value = bh), "" !== bh && Bh(Wh(Number(bh)))
          }
        }), Hh(1)]
      })
    }

    function Iv(hh) {
      return Math.max(1, 10 ** Math.max(0, Math.floor(Math.log10(Math.max(1, hh))) - 1))
    }
    var Jv = Bh(39790),
      Sv = Bh(747);
    const av = ["building", "colours", "nature", "decoration", "utility", "tools", "combat", "food", "mobs", "materials", "worldTools"];
    Sv.z, Yb.gc.length;
    new Map;
    var Nv = Bh(6797);

    function gv(hh, bh) {
      var Bh;
      return bh && (null === (Bh = hh[bh]) || void 0 === Bh ? void 0 : Bh.smp) || null
    }

    function Fv(hh, bh) {
      const Bh = [];
      for (const Vh of (0, Tv.l)(hh)) {
        var xh;
        const kh = hh[Vh];
        (null === (xh = kh.smp) || void 0 === xh ? void 0 : xh.kind) === bh && Bh.push({
          key: Vh,
          item: kh,
          meta: kh.smp
        })
      }
      return Bh
    }

    function sv(hh, bh) {
      var Bh;
      return null !== (Bh = Fv(hh, bh)[0]) && void 0 !== Bh ? Bh : null
    }
    const qv = "50% 0% 50% 0%",
      zv = [{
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

    function cv(hh) {
      const bh = hh - (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now());
      for (const {
          divisor: Bh,
          suffix: xh
        }
        of zv)
        if (bh >= Bh) return `${Math.floor(bh/Bh)}${xh}`;
      return "<1s"
    }

    function Dv(hh) {
      const bh = hh.map(AO.f),
        Bh = [];
      return bh.forEach(((hh, xh) => {
        const Vh = function(hh) {
            const bh = hh.match(/\d+/);
            return bh ? Number(bh[0]) : 0
          }(hh),
          kh = xh === bh.length - 1;
        (kh || 1 === Vh || 10 === Vh || 100 === Vh) && Bh.push({
          label: hh,
          quantity: Vh,
          isAll: kh
        })
      })), Bh
    }
    let jv = null;

    function ev(hh, bh) {
      const Bh = bh.trim().toLowerCase();
      if (!Bh) return [];
      const xh = hh => {
          if (hh === Bh) return 0;
          if (hh.startsWith(Bh)) return 1;
          const bh = hh.indexOf(Bh);
          return -1 === bh ? -1 : 2 + bh
        },
        Vh = [];
      for (const vh of hh) {
        const hh = [xh(vh.lowerLabel), xh(vh.lowerName)].filter((hh => -1 !== hh));
        hh.length && Vh.push({
          item: vh,
          rank: Math.min(...hh)
        })
      }
      if (Vh.length > 0) return Vh.sort(((hh, bh) => hh.rank - bh.rank)).map((hh => hh.item));
      const kh = [...Bh],
        Oh = hh => {
          let bh = 0;
          for (const Bh of kh) {
            if (bh = hh.indexOf(Bh, bh), -1 === bh) return !1;
            bh++
          }
          return !0
        };
      return hh.filter((hh => Oh(hh.lowerLabel) || Oh(hh.lowerName)))
    }

    function Gv(hh, bh) {
      var Bh;
      return null !== (Bh = null === hh || void 0 === hh ? void 0 : hh[bh]) && void 0 !== Bh ? Bh : bh
    }

    function yv(hh, bh) {
      const Bh = hh.userInput;
      return void 0 !== bh && "dropdown" === (null === Bh || void 0 === Bh ? void 0 : Bh.type) && Bh.dropdownOptions.map(AO.f).includes(bh) ? bh : function(hh) {
        const bh = hh.userInput;
        if ("dropdown" !== (null === bh || void 0 === bh ? void 0 : bh.type) || 0 === bh.dropdownOptions.length) return null;
        const Bh = bh.dropdownOptions.map(AO.f);
        return bh.initialValue && Bh.includes(bh.initialValue) ? bh.initialValue : Bh[Bh.length - 1]
      }(hh)
    }

    function Pv(hh) {
      return void 0 === hh ? "" : JSON.stringify(hh)
    }
    const rv = (0, xh.createContext)(null);

    function Uv() {
      return (0, xh.useContext)(rv)
    }
    var Av = Bh(3853);
    const Mv = (0, xh.memo)((function(hh) {
        let {
          name: bh,
          label: Bh,
          onPick: xh
        } = hh;
        return (0, Vb.jsxs)(Cv, {
          className: "SmpCatalogueTile",
          title: Bh,
          onClick: () => {
            xh(bh)
          },
          children: [(0, Vb.jsx)(Kv, {
            item: bh,
            size: "big"
          }), (0, Vb.jsx)("span", {
            children: Bh
          })]
        })
      })),
      Ev = (0, xh.memo)((function(hh) {
        let {
          items: bh,
          query: Bh,
          onPick: Vh
        } = hh;
        const {
          t: kh
        } = (0, Rh.D)(), [Oh, vh] = (0, xh.useState)(new Set), Zh = (0, xh.useMemo)((() => function(hh) {
          const bh = new Map;
          for (const Bh of hh) {
            let hh = bh.get(Bh.category);
            hh || (hh = [], bh.set(Bh.category, hh)), hh.push(Bh)
          }
          return [...av, "other"].filter((hh => bh.has(hh))).map((hh => ({
            category: hh,
            items: bh.get(hh)
          })))
        }(bh)), [bh]), nh = (0, xh.useMemo)((() => ev(bh, Bh).slice(0, 60)), [bh, Bh]);
        return Bh.trim() ? 0 === nh.length ? (0, Vb.jsx)(Yv, {
          title: kh("smpShop:noItemsFound", {
            query: Bh.trim()
          }),
          children: kh("smpShop:tryShorterName")
        }) : (0, Vb.jsx)(Av.e, {
          lazyLoadedClassName: "SmpCatalogueGrid",
          observerRoot: "SmpBody",
          rootMargin: qv,
          observerUpdateDeps: [Bh],
          children: nh.map((hh => (0, Vb.jsx)(Mv, {
            name: hh.name,
            label: hh.label,
            onPick: Vh
          }, hh.name)))
        }) : (0, Vb.jsx)(Vb.Fragment, {
          children: Zh.map((hh => {
            let {
              category: bh,
              items: Bh
            } = hh;
            const xh = Oh.has(bh) || Bh.length <= 48,
              Zh = xh ? Bh : Bh.slice(0, 48);
            return (0, Vb.jsxs)("section", {
              className: "SmpCatalogueSection",
              children: [(0, Vb.jsxs)("h4", {
                children: [kh("other" === bh ? "smpShop:otherItems" : `creativeInventory:${bh}`), !xh && (0, Vb.jsx)("button", {
                  type: "button",
                  className: "SmpLink",
                  onClick: () => {
                    vh(new Set([...Oh, bh]))
                  },
                  children: kh("smpShop:showAll", {
                    count: Bh.length
                  })
                })]
              }), (0, Vb.jsx)(Av.e, {
                lazyLoadedClassName: "SmpCatalogueGrid",
                observerRoot: "SmpBody",
                rootMargin: qv,
                observerUpdateDeps: [xh],
                children: Zh.map((hh => (0, Vb.jsx)(Mv, {
                  name: hh.name,
                  label: hh.label,
                  onPick: Vh
                }, hh.name)))
              })]
            }, bh)
          }))
        })
      }));

    function uv(hh, bh) {
      const {
        searched: Bh,
        shown: Vh,
        searchFor: kh,
        loading: Oh
      } = function(hh, bh) {
        var Bh;
        const Vh = Uv(),
          [kh, Oh] = (0, xh.useState)(void 0),
          vh = (0, xh.useRef)(void 0),
          Zh = (0, xh.useRef)(0),
          Rh = (0, xh.useRef)(void 0),
          nh = null !== (Bh = null === hh || void 0 === hh ? void 0 : hh.meta.item) && void 0 !== Bh ? Bh : null,
          oh = !!hh && Vh.isPending(hh.key);
        (0, xh.useEffect)((() => {
          if (!hh || oh || !bh || void 0 === kh || kh === nh) return;
          const Bh = kh === vh.current && Vh.gaveUpAt(hh.key) > Zh.current && Rh.current !== kh;
          (kh !== vh.current || Bh) && Vh.act(hh.key, null !== kh && void 0 !== kh ? kh : "*", Bh) && (Bh && (Rh.current = kh), vh.current = kh, Zh.current = Date.now())
        }), [hh, oh, bh, kh, nh, Vh]);
        const Wh = (0, xh.useCallback)((hh => {
            vh.current = void 0, Rh.current = void 0, Oh(hh)
          }), []),
          Th = void 0 !== kh && kh !== nh && (oh || vh.current !== kh);
        return {
          searched: nh,
          shown: Th ? kh : nh,
          searchFor: Wh,
          loading: Th || oh || null !== nh && !bh
        }
      }(hh, bh), vh = (0, xh.useMemo)((() => function() {
        var hh;
        let bh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : [],
          Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          xh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
        const Vh = `${(0,Nv.e)()}\x1f${bh.join("\x1e")}\x1f${Bh.join("\x1e")}\x1f${JSON.stringify(xh)}`;
        if ((null === (hh = jv) || void 0 === hh ? void 0 : hh.key) === Vh) return jv.items;
        const kh = new Set(Bh),
          Oh = new Set,
          vh = [],
          Zh = (hh, bh) => {
            var Bh;
            if (!hh || Oh.has(hh) || kh.has(hh)) return;
            Oh.add(hh);
            const Vh = null !== (Bh = xh[hh]) && void 0 !== Bh ? Bh : hh;
            vh.push({
              name: hh,
              label: Vh,
              lowerLabel: Vh.toLowerCase(),
              lowerName: hh.toLowerCase(),
              category: bh
            })
          };
        for (const nh of (0, Jv.creativeItemIds)()) {
          var Rh;
          (0, Jv.itemIsDisabled)(nh, !0, !0, !1) || (0, Jv.showOnlyInCreativeSearch)(nh) || Zh((0, Nv.d)(nh), null !== (Rh = (0, Jv.creativeCategoryOf)(nh)) && void 0 !== Rh ? Rh : "other")
        }
        for (const nh of bh) Zh(nh, "other");
        return jv = {
          key: Vh,
          items: vh
        }, vh
      }(null === hh || void 0 === hh ? void 0 : hh.meta.extra, null === hh || void 0 === hh ? void 0 : hh.meta.excluded, null === hh || void 0 === hh ? void 0 : hh.meta.names)), [null === hh || void 0 === hh ? void 0 : hh.meta.extra, null === hh || void 0 === hh ? void 0 : hh.meta.excluded, null === hh || void 0 === hh ? void 0 : hh.meta.names]), [Zh, Rh] = (0, xh.useState)(""), [nh, oh] = (0, xh.useState)(0), [Wh, Th] = (0, xh.useState)("recent"), Hh = (0, xh.useCallback)((hh => {
        Rh(""), oh((hh => hh + 1)), kh(hh)
      }), [kh]), th = "browse" === Wh || "" !== Zh.trim();
      return {
        searched: Bh,
        shown: Vh,
        searchFor: kh,
        loading: Oh,
        catalogue: vh,
        names: null === hh || void 0 === hh ? void 0 : hh.meta.names,
        query: Zh,
        setQuery: Rh,
        searchBoxKey: nh,
        pickItem: Hh,
        setView: Th,
        browsing: th
      }
    }

    function hZ(hh) {
      let {
        browser: bh,
        children: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)(), Vh = Uv();
      return (0, Vb.jsxs)("div", {
        className: "SmpTopBar",
        children: [(0, Vb.jsx)("div", {
          className: "SmpSearch",
          children: (0, Vb.jsx)(uh.b, {
            className: "SmpSearchInput",
            placeholderText: xh("smpShop:searchPlaceholder"),
            defaultValue: bh.query,
            onValueChange: hh => {
              bh.setQuery(hh), bh.searched && hh.trim() && bh.searchFor(null)
            },
            blurOnEnter: !0,
            onEnter: () => {
              const hh = ev(bh.catalogue, bh.query)[0];
              hh ? bh.pickItem(hh.name) : bh.query.trim() && Vh.notify(xh("smpShop:noItemsFound", {
                query: bh.query.trim()
              }))
            }
          }, bh.searchBoxKey)
        }), Bh]
      })
    }

    function bZ(hh) {
      let {
        browser: bh,
        recentLabel: Bh,
        children: xh
      } = hh;
      const {
        t: Vh
      } = (0, Rh.D)();
      return (0, Vb.jsxs)("div", {
        className: "SmpViewBar",
        children: [(0, Vb.jsx)(Lv, {
          options: [{
            value: "recent",
            label: Bh
          }, {
            value: "browse",
            label: Vh("smpShop:browseItems")
          }],
          value: bh.browsing ? "browse" : "recent",
          onChange: bh.setView,
          ariaLabel: Vh("smpShop:show")
        }), !bh.browsing && xh]
      })
    }

    function BZ(hh) {
      let {
        item: bh,
        names: Bh,
        summary: xh,
        onBack: Vh,
        children: kh
      } = hh;
      const {
        t: Oh
      } = (0, Rh.D)();
      return (0, Vb.jsxs)("div", {
        className: "SmpItemHeader",
        children: [(0, Vb.jsx)(Ah.b, {
          className: "SmpBackButton",
          onClick: Vh,
          children: Oh("general:back")
        }), (0, Vb.jsx)(Kv, {
          item: bh,
          size: "big"
        }), (0, Vb.jsxs)("div", {
          className: "SmpItemHeaderText",
          children: [(0, Vb.jsx)("b", {
            children: Gv(Bh, bh)
          }), xh && (0, Vb.jsx)("small", {
            children: xh
          })]
        }), kh]
      })
    }

    function xZ(hh) {
      let {
        browser: bh,
        className: Bh,
        action: xh,
        above: Vh,
        list: kh,
        summary: Oh,
        recentLabel: vh,
        listControls: Zh,
        onBack: Rh
      } = hh;
      return (0, Vb.jsxs)("div", {
        className: WB()("SmpScreen", Bh),
        children: [(0, Vb.jsx)(hZ, {
          browser: bh,
          children: xh
        }), bh.shown && (0, Vb.jsx)(BZ, {
          item: bh.shown,
          names: bh.names,
          summary: !bh.loading && Oh,
          onBack: () => {
            null === Rh || void 0 === Rh || Rh(), bh.searchFor(null)
          },
          children: Zh
        }), Vh, bh.shown ? kh : (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)(bZ, {
            browser: bh,
            recentLabel: vh,
            children: Zh
          }), bh.browsing ? (0, Vb.jsx)(Ev, {
            items: bh.catalogue,
            query: bh.query,
            onPick: bh.pickItem
          }) : kh]
        })]
      })
    }

    function VZ(hh, bh) {
      const Bh = hh.map((hh => {
        let {
          meta: bh
        } = hh;
        return bh.pricePerItem
      }));
      return "min" === bh ? Math.min(...Bh) : Math.max(...Bh)
    }
    var kZ = Bh(10838);
    const OZ = (0, xh.memo)((function(hh) {
      var bh, Bh, xh;
      const {
        t: Vh
      } = (0, Rh.D)(), kh = null === hh.seller, Oh = hh.quantity * hh.pricePerItem;
      return (0, Vb.jsxs)(lv, {
        className: hh.grid ? "SmpListingCard" : "SmpRow SmpListingRow",
        children: [(0, Vb.jsx)(Kv, {
          item: hh.item,
          amount: hh.quantity,
          size: hh.grid ? "big" : "normal",
          tier: null !== (bh = null === (Bh = hh.enchant) || void 0 === Bh ? void 0 : Bh.tier) && void 0 !== bh ? bh : null
        }), (0, Vb.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Vb.jsx)("b", {
            children: (0, Vb.jsx)(Ov.c, {
              text: null !== (xh = hh.title) && void 0 !== xh ? xh : `${hh.quantity}x ${hh.item}`
            })
          }), (0, Vb.jsx)(mv, {
            enchant: hh.enchant
          }), (0, Vb.jsxs)("small", {
            className: "SmpListingFacts",
            children: [(0, Vb.jsx)("span", {
              children: kh ? Vh("smpShop:you") : (0, Vb.jsx)(Ov.c, {
                text: [{
                  entityName: hh.seller
                }]
              })
            }), (0, Vb.jsx)("span", {
              children: Vh("smpShop:timeLeft", {
                time: cv(hh.expiresAt)
              })
            })]
          })]
        }), (0, Vb.jsxs)("div", {
          className: "SmpRowPrice",
          children: [(0, Vb.jsx)(wv, {
            amount: hh.pricePerItem
          }), (0, Vb.jsx)("small", {
            children: Vh("smpShop:each")
          })]
        }), (0, Vb.jsx)(Ah.c, {
          className: "SmpBuyButton",
          disabled: kh || !hh.canAfford && !hh.busy,
          loading: hh.busy,
          onClick: () => {
            hh.onBuy(hh.itemKey)
          },
          children: kh ? Vh("smpShop:yours") : (0, Vb.jsx)(wv, {
            amount: Oh
          })
        })]
      })
    }));

    function vZ(hh) {
      let {
        view: bh,
        onChange: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return (0, Vb.jsx)(uk.d, {
        className: "SmpChoice SmpViewToggle",
        ariaLabel: xh("smpShop:layout"),
        options: [{
          value: "list",
          label: (0, Vb.jsx)(Mh.b, {
            name: "list"
          }),
          ariaLabel: xh("smpShop:listView")
        }, {
          value: "grid",
          label: (0, Vb.jsx)(Mh.b, {
            name: "grid-2"
          }),
          ariaLabel: xh("smpShop:gridView")
        }],
        value: bh,
        onChange: Bh
      })
    }

    function ZZ(hh) {
      let {
        entries: bh,
        view: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)(), Vh = Uv(), kh = "grid" === Bh;
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: [!kh && (0, Vb.jsxs)("div", {
          className: "SmpColumns",
          "aria-hidden": "true",
          children: [(0, Vb.jsx)("span", {}), (0, Vb.jsx)("span", {
            children: xh("smpShop:columnItem")
          }), (0, Vb.jsx)("span", {
            children: xh("smpShop:columnPriceEach")
          }), (0, Vb.jsx)("span", {
            children: xh("smpShop:columnTotal")
          })]
        }), (0, Vb.jsx)(Av.e, {
          lazyLoadedClassName: kh ? "SmpCardGrid" : "SmpList",
          observerRoot: "SmpBody",
          rootMargin: qv,
          observerUpdateDeps: [bh.length],
          children: bh.map((hh => {
            let {
              key: bh,
              item: Bh,
              meta: xh
            } = hh;
            const Oh = xh.quantity * xh.pricePerItem;
            return (0, Vb.jsx)(OZ, {
              itemKey: bh,
              item: xh.item,
              title: Bh.customTitle,
              quantity: xh.quantity,
              pricePerItem: xh.pricePerItem,
              seller: xh.seller,
              expiresAt: xh.expiresAt,
              enchant: Bh.enchant,
              busy: Vh.isPending(bh) || null !== xh.seller && !1 === Bh.canBuy,
              canAfford: Vh.canAfford(Bh, Oh),
              grid: kh,
              onBuy: Vh.act
            }, bh)
          }))
        }, Bh)]
      })
    }
    const RZ = [1, 10, 100],
      nZ = [1, 10, 100, 999];

    function oZ(hh) {
      var bh, Bh, Vh, kh, Oh, vh, Zh, nh, oh, Wh;
      const {
        t: Th
      } = (0, Rh.D)(), Hh = Uv(), {
        creator: th,
        mode: fh
      } = hh, [Xh, Kh] = (0, xh.useState)(null !== (bh = null === th || void 0 === th ? void 0 : th.meta.item) && void 0 !== bh ? bh : null), [mh, wh] = (0, xh.useState)(1), [lh, Ch] = (0, xh.useState)(0), [ih, Yh] = (0, xh.useState)(""), [Qh, Lh] = (0, xh.useState)(0), ph = (0, xh.useRef)(Xh), dh = (0, xh.useRef)(!1), [Ih, Jh] = (0, xh.useState)(!1), Sh = null !== (Bh = null === th || void 0 === th ? void 0 : th.meta.item) && void 0 !== Bh ? Bh : null, ah = null !== (Vh = null === th || void 0 === th ? void 0 : th.meta.owned) && void 0 !== Vh ? Vh : 0;
      (0, xh.useEffect)((() => {
        hh.searching || null === Sh || Sh === ph.current || (ph.current = Sh, dh.current = !1, Kh(Sh), Ch(0), wh("list" === fh ? Math.max(1, ah) : 1))
      }), [Sh, hh.searching]);
      const Nh = !!th && !!Xh && th.meta.item === Xh,
        gh = Nh ? th.meta.owned : null !== (kh = null === (Oh = hh.inventory) || void 0 === Oh || null === (vh = Oh.find((hh => hh.item === Xh))) || void 0 === vh ? void 0 : vh.quantity) && void 0 !== kh ? kh : 0,
        Fh = "list" === fh ? Math.max(1, gh) : 45954,
        sh = null !== (Zh = hh.prices[0]) && void 0 !== Zh ? Zh : null,
        qh = hh.prices.length ? Math.round(hh.prices.reduce(((hh, bh) => hh + bh), 0) / hh.prices.length) : null,
        zh = null === (nh = hh.inventory) || void 0 === nh || null === (oh = nh.find((hh => hh.item === Xh))) || void 0 === oh ? void 0 : oh.sellPrice;
      (0, xh.useEffect)((() => {
        var hh;
        Nh && (wh((hh => "list" === fh ? Math.min(Math.max(1, hh), Math.max(1, gh)) : hh)), dh.current || Ch(null !== (hh = null !== sh && void 0 !== sh ? sh : qh) && void 0 !== hh ? hh : Math.max(1, null !== zh && void 0 !== zh ? zh : 1)))
      }), [Nh, gh, Xh, sh, qh]);
      const ch = hh => {
          dh.current = !0, Ch(hh)
        },
        Dh = bh => {
          var Bh, xh, Vh;
          ph.current = bh, dh.current = !1, Jh(!1), Yh(""), Lh((hh => hh + 1)), Kh(bh), Ch(0), wh("list" === fh && null !== (Bh = null === (xh = hh.inventory) || void 0 === xh || null === (Vh = xh.find((hh => hh.item === bh))) || void 0 === Vh ? void 0 : Vh.quantity) && void 0 !== Bh ? Bh : 1), (null === th || void 0 === th ? void 0 : th.meta.item) !== bh && hh.onPickItem(bh)
        },
        jh = mh * lh,
        eh = "list" === fh && null !== th && void 0 !== th && th.meta.fee ? function(hh, bh) {
          const Bh = Math.max(0, bh - hh.taxFreeAllowance);
          return Math.ceil(Math.round(Bh * hh.rate * 1e6) / 1e6)
        }(th.meta.fee, jh) : 0,
        Gh = !!th && Hh.isPending(th.key),
        yh = Nh && !hh.searching && mh >= 1 && lh >= 1 && ("order" === fh || gh >= mh) && !Gh,
        Ph = !!Xh && !Nh && !hh.searching && mh >= 1 && lh >= 1,
        rh = () => {
          yh ? Hh.act(th.key, `${mh}|${lh}`) : Ph && (hh.onPickItem(Xh), Jh(!0))
        };
      (0, xh.useEffect)((() => {
        Ih && Nh && !hh.searching && (Jh(!1), rh())
      }), [Ih, Nh, hh.searching]);
      const Uh = !!Xh && !Nh && (hh.searching || Ih),
        Eh = Xh ? Gv(hh.names, Xh) : "",
        hb = (0, xh.useMemo)((() => ev(hh.catalogue, ih).slice(0, 8)), [hh.catalogue, ih]),
        bb = ("list" === fh ? RZ.filter((hh => hh < gh)) : nZ).map((hh => ({
          value: hh,
          label: String(hh)
        })));
      "list" === fh && gh > 0 && bb.push({
        value: gh,
        label: Th("smpShop:all", {
          count: gh
        })
      });
      const Bb = [];
      return null !== sh && (sh > 1 && Bb.push({
        value: sh - 1,
        label: Th("smpShop:undercut", {
          price: tv(sh - 1)
        })
      }), Bb.push({
        value: sh,
        label: Th("smpShop:lowest", {
          price: tv(sh)
        })
      })), null !== qh && qh !== sh && Bb.push({
        value: qh,
        label: Th("smpShop:average", {
          price: tv(qh)
        })
      }), (0, Vb.jsxs)(HB.c, {
        level: 3,
        surface: "panel",
        className: "SmpTradeForm",
        children: [(0, Vb.jsxs)("div", {
          className: "SmpTradeFormHead",
          children: [(0, Vb.jsx)("b", {
            children: Th("list" === fh ? "smpShop:sellOnMarket" : "smpShop:createOrder")
          }), (0, Vb.jsx)(Cv, {
            className: "SmpIconButton",
            "aria-label": Th("smpShop:close"),
            onClick: hh.onClose,
            children: (0, Vb.jsx)(Mh.b, {
              name: "xmark"
            })
          })]
        }), "list" === fh && (0, Vb.jsx)("div", {
          className: "SmpPicker",
          role: "listbox",
          children: null !== (Wh = hh.inventory) && void 0 !== Wh && Wh.length ? hh.inventory.map((hh => {
            let {
              item: bh,
              quantity: Bh
            } = hh;
            return (0, Vb.jsx)(Cv, {
              title: bh,
              className: WB()("SmpPickerSlot", {
                SmpPickerSlotOn: bh === Xh
              }),
              onClick: () => {
                Dh(bh)
              },
              children: (0, Vb.jsx)(Kv, {
                item: bh,
                amount: Bh
              })
            }, bh)
          })) : (0, Vb.jsx)("span", {
            className: "SmpMuted",
            children: Th("smpShop:nothingToList")
          })
        }), ("list" === fh || !Xh) && (0, Vb.jsxs)("div", {
          className: "SmpItemSearch",
          children: [(0, Vb.jsx)(uh.b, {
            className: "SmpSearchInput",
            placeholderText: Th("list" === fh ? "smpShop:listSearchPlaceholder" : "smpShop:orderSearchPlaceholder"),
            defaultValue: ih,
            onValueChange: Yh,
            blurOnEnter: !0,
            onEnter: () => {
              hb[0] && Dh(hb[0].name)
            }
          }, Qh), hb.length > 0 && (0, Vb.jsx)("div", {
            className: "SmpPicker",
            children: hb.map((hh => {
              let {
                name: bh
              } = hh;
              return (0, Vb.jsx)(Cv, {
                title: bh,
                className: WB()("SmpPickerSlot", {
                  SmpPickerSlotOn: bh === Xh
                }),
                onClick: () => {
                  Dh(bh)
                },
                children: (0, Vb.jsx)(Kv, {
                  item: bh
                })
              }, bh)
            }))
          })]
        }), Xh && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsxs)("div", {
            className: "SmpPickedName",
            children: [Eh, Uh && (0, Vb.jsx)(pv, {})]
          }), (0, Vb.jsxs)("div", {
            className: "SmpFormGrid",
            children: [(0, Vb.jsxs)("div", {
              className: "SmpField",
              children: [(0, Vb.jsxs)("span", {
                children: [Th("smpShop:quantity"), "list" === fh && Nh && (0, Vb.jsx)("small", {
                  children: Th("smpShop:youHave", {
                    count: gh
                  })
                })]
              }), (0, Vb.jsx)(dv, {
                value: mh,
                onChange: wh,
                max: Fh,
                label: Th("smpShop:quantity")
              }), (0, Vb.jsx)(Lv, {
                options: bb,
                value: mh,
                onChange: wh,
                ariaLabel: Th("smpShop:quantity")
              })]
            }), (0, Vb.jsxs)("div", {
              className: "SmpField",
              children: [(0, Vb.jsx)("span", {
                children: Th("smpShop:pricePerItem")
              }), (0, Vb.jsx)(dv, {
                value: Math.max(1, lh),
                onChange: ch,
                max: 9999999,
                step: Iv,
                label: Th("smpShop:pricePerItem")
              }), (0, Vb.jsx)(Lv, {
                options: Bb,
                value: lh,
                onChange: ch,
                ariaLabel: Th("smpShop:pricePerItem")
              })]
            })]
          }), "list" === fh && (0, Vb.jsxs)("div", {
            className: "SmpTradeSummary",
            children: [(0, Vb.jsxs)("span", {
              children: [Th("smpShop:youGet"), " ", (0, Vb.jsx)(wv, {
                amount: Math.max(0, jh - eh),
                exact: !0
              })]
            }), (0, Vb.jsx)("small", {
              children: eh > 0 ? Th("smpShop:listingFee", {
                fee: eh.toLocaleString("en-US")
              }) : Th("smpShop:listingRules")
            })]
          }), (0, Vb.jsx)(Ah.r, {
            className: "SmpSubmit",
            disabled: !yh && !Ph && !Gh,
            loading: Gh || Uh || Nh && hh.searching,
            onClick: rh,
            children: "list" === fh ? Th("smpShop:listButton", {
              count: mh,
              item: Eh
            }) : (0, Vb.jsxs)(Vb.Fragment, {
              children: [Th("smpShop:orderButton", {
                count: mh,
                item: Eh
              }), " ", lh >= 1 && (0, Vb.jsx)(wv, {
                amount: jh
              })]
            })
          })]
        })]
      })
    }

    function WZ() {
      var hh;
      const {
        t: bh
      } = (0, Rh.D)(), Bh = Uv(), Vh = null === (hh = Bh.shopInfo[Bh.categoryKey]) || void 0 === hh ? void 0 : hh.items, kh = sv(Vh, "search"), Oh = sv(Vh, "creator"), vh = Fv(Vh, "enchantedCreator"), Zh = Fv(Vh, "listing"), nh = sv(Vh, "empty"), oh = uv(kh, Zh.length > 0 || null !== nh), {
        searched: Wh,
        shown: Th,
        loading: Hh
      } = oh, [th, fh] = (0, xh.useState)(!1), [Xh, Kh] = function() {
        const [hh, bh] = (0, kZ.e)("smpMarketView", "list");
        return ["grid" === hh ? "grid" : "list", bh]
      }(), mh = "grid" === Xh, wh = (0, xh.useMemo)((() => Zh.filter((hh => {
        let {
          meta: bh
        } = hh;
        return null !== bh.seller && bh.item === Wh
      })).map((hh => {
        let {
          meta: bh
        } = hh;
        return bh.pricePerItem
      })).sort(((hh, bh) => hh - bh))), [Zh, Wh]), lh = (0, xh.useMemo)((() => {
        const hh = new Set(oh.catalogue.map((hh => {
          let {
            name: bh
          } = hh;
          return bh
        })));
        return function(hh) {
          for (const bh in hh)
            if ("sell" === hh[bh].smp) return Fv(hh[bh].items, "sell").filter((hh => {
              let {
                item: bh
              } = hh;
              return !bh.enchant
            })).map((hh => {
              let {
                meta: bh
              } = hh;
              return {
                item: bh.item,
                quantity: bh.quantity,
                sellPrice: bh.pricePerItem
              }
            }));
          return []
        }(Bh.shopInfo).filter((bh => {
          let {
            item: Bh
          } = bh;
          return hh.has(Bh)
        }))
      }), [Bh.shopInfo, oh.catalogue]);
      return (0, Vb.jsx)(xZ, {
        browser: oh,
        className: "SmpMarketTab",
        recentLabel: bh("smpShop:recentlyListed"),
        action: (0, Vb.jsx)(Ah.r, {
          className: "SmpSellButton",
          onClick: () => {
            fh((hh => !hh))
          },
          children: bh("smpShop:sell")
        }),
        above: th && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)(oZ, {
            mode: "list",
            creator: Oh,
            inventory: lh,
            catalogue: oh.catalogue,
            names: oh.names,
            searching: Hh,
            prices: wh,
            onPickItem: oh.searchFor,
            onClose: () => {
              fh(!1)
            }
          }), vh.length > 0 && (0, Vb.jsx)(TZ, {
            entries: vh
          })]
        }),
        listControls: (0, Vb.jsx)(vZ, {
          view: Xh,
          onChange: Kh
        }),
        summary: Th && (Zh.length > 0 ? bh(1 === Zh.length ? "smpShop:listingSummaryOne" : "smpShop:listingSummary", {
          count: Zh.length,
          price: tv(VZ(Zh, "min"))
        }) : bh("smpShop:noOneSelling", {
          item: Gv(oh.names, Th)
        })),
        list: Hh ? (0, Vb.jsx)(iv, {
          grid: mh
        }) : Zh.length > 0 ? (0, Vb.jsx)(ZZ, {
          entries: Zh,
          view: Xh
        }) : nh ? (0, Vb.jsx)(Qv, {
          entry: nh
        }) : (0, Vb.jsx)(iv, {
          count: 3,
          grid: mh
        })
      })
    }

    function TZ(hh) {
      let {
        entries: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), Vh = Uv(), [kh, Oh] = (0, xh.useState)({});
      return (0, Vb.jsx)("div", {
        className: "SmpList",
        children: bh.map((hh => {
          var bh, xh, vh;
          let {
            key: Zh,
            item: Rh,
            meta: nh
          } = hh;
          const oh = null !== (bh = kh[Zh]) && void 0 !== bh ? bh : 1;
          return (0, Vb.jsxs)(lv, {
            className: "SmpRow",
            children: [(0, Vb.jsx)(Kv, {
              item: nh.item,
              amount: nh.quantity,
              tier: null !== (xh = null === (vh = Rh.enchant) || void 0 === vh ? void 0 : vh.tier) && void 0 !== xh ? xh : null
            }), (0, Vb.jsxs)("div", {
              className: "SmpRowText",
              children: [(0, Vb.jsx)("b", {
                children: (0, Vb.jsx)(Ov.c, {
                  text: Rh.customTitle
                })
              }), (0, Vb.jsx)(mv, {
                enchant: Rh.enchant
              })]
            }), (0, Vb.jsx)(dv, {
              value: oh,
              onChange: hh => {
                Oh({
                  ...kh,
                  [Zh]: hh
                })
              },
              max: 9999999,
              step: Iv,
              label: Bh("smpShop:pricePerItem")
            }), (0, Vb.jsxs)(Ah.r, {
              loading: Vh.isPending(Zh),
              onClick: () => {
                Vh.act(Zh, String(oh))
              },
              children: [Bh("smpShop:list"), " ", (0, Vb.jsx)(wv, {
                amount: oh
              })]
            })]
          }, Zh)
        }))
      })
    }
    const HZ = (0, xh.memo)((function(hh) {
      let {
        itemKey: bh,
        item: Bh,
        quantity: xh,
        pricePerItem: Vh,
        tier: kh,
        selected: Oh,
        onSelect: vh
      } = hh;
      return (0, Vb.jsxs)(Cv, {
        className: WB()("SmpInventorySlot", {
          SmpInventorySlotOn: Oh
        }),
        title: Bh,
        onClick: () => {
          vh(bh)
        },
        children: [(0, Vb.jsx)(Kv, {
          item: Bh,
          amount: xh,
          tier: kh
        }), (0, Vb.jsx)(wv, {
          amount: Vh
        })]
      })
    }));

    function tZ() {
      var hh;
      const {
        t: bh
      } = (0, Rh.D)(), Bh = Uv(), Vh = null === (hh = Bh.shopInfo[Bh.categoryKey]) || void 0 === hh ? void 0 : hh.items, kh = Fv(Vh, "sell"), Oh = sv(Vh, "empty"), [vh, Zh] = (0, xh.useState)(null), [nh, oh] = (0, xh.useState)({}), Wh = kh.find((hh => {
        let {
          key: bh
        } = hh;
        return bh === vh
      }));
      return 0 === kh.length ? (0, Vb.jsx)("div", {
        className: "SmpScreen",
        children: (0, Vb.jsx)(Yv, {
          title: Oh ? (0, Vb.jsx)(Ov.c, {
            text: Oh.item.customTitle
          }) : bh("smpShop:nothingToSell"),
          children: Oh && (0, Vb.jsx)(Ov.c, {
            text: Oh.item.description
          })
        })
      }) : (0, Vb.jsxs)("div", {
        className: "SmpScreen SmpInstantSellTab",
        children: [(0, Vb.jsx)("div", {
          className: "SmpInventoryGrid",
          children: kh.map((hh => {
            var bh, Bh;
            let {
              key: xh,
              item: Vh,
              meta: kh
            } = hh;
            return (0, Vb.jsx)(HZ, {
              itemKey: xh,
              item: kh.item,
              quantity: kh.quantity,
              pricePerItem: kh.pricePerItem,
              tier: null !== (bh = null === (Bh = Vh.enchant) || void 0 === Bh ? void 0 : Bh.tier) && void 0 !== bh ? bh : null,
              selected: xh === vh,
              onSelect: Zh
            }, xh)
          }))
        }), (0, Vb.jsx)(HB.c, {
          level: 3,
          surface: "panel",
          className: WB()("SmpSellBar", {
            SmpSellBarIdle: !Wh
          }),
          children: Wh ? (0, Vb.jsx)(fZ, {
            entry: Wh,
            choice: yv(Wh.item, nh[Wh.key]),
            onChoose: hh => {
              oh({
                ...nh,
                [Wh.key]: hh
              })
            }
          }) : (0, Vb.jsx)("span", {
            className: "SmpMuted",
            children: bh("smpShop:tapToSell")
          })
        })]
      })
    }

    function fZ(hh) {
      var bh, Bh, xh, Vh;
      let {
        entry: kh,
        choice: Oh,
        onChoose: vh
      } = hh;
      const {
        t: Zh
      } = (0, Rh.D)(), nh = Uv(), {
        key: oh,
        item: Wh,
        meta: Th
      } = kh, Hh = Dv("dropdown" === (null === (bh = Wh.userInput) || void 0 === bh ? void 0 : bh.type) ? Wh.userInput.dropdownOptions : []), th = null === Oh ? 0 : -(0, AO.c)(Wh, Oh);
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: [(0, Vb.jsx)(Kv, {
          item: Th.item,
          amount: Th.quantity,
          tier: null !== (Bh = null === (xh = Wh.enchant) || void 0 === xh ? void 0 : xh.tier) && void 0 !== Bh ? Bh : null
        }), (0, Vb.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Vb.jsx)("b", {
            children: (0, Vb.jsx)(Ov.c, {
              text: null !== (Vh = Wh.customTitle) && void 0 !== Vh ? Vh : Th.item
            })
          }), (0, Vb.jsx)(mv, {
            enchant: Wh.enchant
          }), (0, Vb.jsx)("small", {
            children: Zh("smpShop:sellEach", {
              count: Th.quantity
            })
          })]
        }), (0, Vb.jsx)(Lv, {
          options: Hh.map((hh => {
            let {
              label: bh,
              quantity: Bh,
              isAll: xh
            } = hh;
            return {
              value: bh,
              label: xh ? Zh("smpShop:all", {
                count: Bh
              }) : String(Bh)
            }
          })),
          value: Oh,
          onChange: vh,
          ariaLabel: Zh("smpShop:quantity")
        }), (0, Vb.jsxs)(Ah.r, {
          loading: nh.isPending(oh),
          disabled: null === Oh,
          onClick: () => {
            nh.act(oh, Oh)
          },
          children: [Zh("smpShop:sellButton"), " ", (0, Vb.jsx)(wv, {
            amount: th
          })]
        })]
      })
    }
    var XZ = Bh(4665),
      KZ = Bh(2828),
      mZ = Bh(2742),
      wZ = Bh(4659);

    function lZ(hh) {
      let {
        count: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), xh = (0, kh.e)().userContext.getPlayerRanks().includes(Qb.g.rank), Vh = (0, mZ.f)(), Oh = xh ? XZ.m : XZ.f;
      return (0, Vb.jsxs)("h3", {
        className: "SmpSectionTitle SmpListingsTitle",
        children: [Bh(bh > Oh ? "smpShop:listingsOverLimit" : "smpShop:activeListingsOfLimit", {
          count: bh,
          limit: Oh
        }), !xh && Vh && (0, Vb.jsxs)(Cv, {
          className: "SmpHyperLimit",
          onClick: () => {
            (0, wZ.r)("smpListings", "hyperLimit:smpListings")
          },
          children: [(0, Vb.jsx)(KZ.e, {}), " ", Bh("smpShop:hyperRankUpTo", {
            count: XZ.m
          })]
        })]
      })
    }

    function CZ() {
      var hh;
      const {
        t: bh
      } = (0, Rh.D)(), Bh = Uv(), xh = null === (hh = Bh.shopInfo[Bh.categoryKey]) || void 0 === hh ? void 0 : hh.items, Vh = Fv(xh, "collect"), kh = Fv(xh, "myListing"), Oh = (hh, bh) => Bh.isPending(hh) || !1 === bh.canBuy;
      return (0, Vb.jsxs)("div", {
        className: "SmpScreen",
        children: [(0, Vb.jsx)("h3", {
          className: "SmpSectionTitle",
          children: bh("smpShop:readyToCollect")
        }), Vh.length > 0 ? (0, Vb.jsx)("div", {
          className: "SmpList",
          children: Vh.map((hh => {
            var xh, Vh;
            let {
              key: kh,
              item: vh,
              meta: Zh
            } = hh;
            return (0, Vb.jsxs)(lv, {
              className: "SmpRow",
              children: [(0, Vb.jsx)(Kv, {
                item: "sold" === Zh.type ? "Gold Coin" : Zh.item,
                amount: "sold" === Zh.type ? 0 : Zh.quantity,
                tier: null !== (xh = null === (Vh = vh.enchant) || void 0 === Vh ? void 0 : Vh.tier) && void 0 !== xh ? xh : null
              }), (0, Vb.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Vb.jsx)("b", {
                  children: (0, Vb.jsx)(Ov.c, {
                    text: vh.customTitle
                  })
                }), (0, Vb.jsx)(mv, {
                  enchant: vh.enchant
                }), (0, Vb.jsx)("small", {
                  children: (0, Vb.jsx)(Ov.c, {
                    text: vh.description
                  })
                })]
              }), (0, Vb.jsx)(Ah.l, {
                loading: Oh(kh, vh),
                onClick: () => {
                  Bh.act(kh)
                },
                children: bh("smpShop:collect")
              })]
            }, kh)
          }))
        }) : (0, Vb.jsx)(Yv, {
          title: bh("smpShop:nothingToCollect"),
          children: bh("smpShop:nothingToCollectHint")
        }), (0, Vb.jsx)(lZ, {
          count: kh.length
        }), kh.length > 0 ? (0, Vb.jsx)("div", {
          className: "SmpList",
          children: kh.map((hh => {
            var xh, Vh;
            let {
              key: kh,
              item: vh,
              meta: Zh
            } = hh;
            return (0, Vb.jsxs)(lv, {
              className: "SmpRow",
              children: [(0, Vb.jsx)(Kv, {
                item: Zh.item,
                amount: Zh.quantity,
                tier: null !== (xh = null === (Vh = vh.enchant) || void 0 === Vh ? void 0 : Vh.tier) && void 0 !== xh ? xh : null
              }), (0, Vb.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Vb.jsx)("b", {
                  children: (0, Vb.jsx)(Ov.c, {
                    text: vh.customTitle
                  })
                }), (0, Vb.jsx)(mv, {
                  enchant: vh.enchant
                }), (0, Vb.jsx)("small", {
                  children: bh("smpShop:timeLeft", {
                    time: cv(Zh.expiresAt)
                  })
                })]
              }), (0, Vb.jsxs)("div", {
                className: "SmpRowPrice",
                children: [(0, Vb.jsx)(wv, {
                  amount: Zh.pricePerItem
                }), (0, Vb.jsx)("small", {
                  children: bh("smpShop:each")
                })]
              }), (0, Vb.jsx)(Ah.R, {
                loading: Oh(kh, vh),
                onClick: () => {
                  Bh.act(kh)
                },
                children: bh("smpShop:cancel")
              })]
            }, kh)
          }))
        }) : (0, Vb.jsx)(Yv, {
          title: bh("smpShop:noActiveListings"),
          children: bh("smpShop:noActiveListingsHint")
        })]
      })
    }

    function iZ(hh) {
      let {
        done: bh,
        of: Bh
      } = hh;
      return (0, Vb.jsx)("span", {
        className: "SmpProgress",
        children: (0, Vb.jsx)("i", {
          style: {
            width: `${Math.min(100,bh/Math.max(1,Bh)*100)}%`
          }
        })
      })
    }

    function YZ(hh) {
      var bh, Bh, xh;
      let {
        entry: Vh,
        choice: kh,
        onChoose: Oh
      } = hh;
      const {
        t: vh
      } = (0, Rh.D)(), Zh = Uv(), {
        key: nh,
        item: oh,
        meta: Wh
      } = Vh, Th = "dropdown" === (null === (bh = oh.userInput) || void 0 === bh ? void 0 : bh.type) ? oh.userInput.dropdownOptions : [], Hh = !0 === Wh.processing, th = null !== Wh.creator && (Wh.owned > 0 || Hh), fh = th && Wh.owned > 0 ? Dv(Th) : [], Xh = null === kh ? 0 : null !== (Bh = null === (xh = fh.find((hh => hh.label === kh))) || void 0 === xh ? void 0 : xh.quantity) && void 0 !== Bh ? Bh : 0;
      return (0, Vb.jsxs)(lv, {
        className: "SmpRow SmpOrderRow",
        children: [(0, Vb.jsx)(Kv, {
          item: Wh.item
        }), (0, Vb.jsxs)("div", {
          className: "SmpRowText",
          children: [(0, Vb.jsx)("b", {
            children: (0, Vb.jsx)(Ov.c, {
              text: oh.customTitle
            })
          }), (0, Vb.jsxs)("small", {
            children: [(0, Vb.jsx)(wv, {
              amount: Wh.pricePerItem
            }), " ", vh("smpShop:each"), " \xb7", " ", null === Wh.creator ? vh("smpShop:you") : (0, Vb.jsx)(Ov.c, {
              text: [{
                entityName: Wh.creator
              }]
            })]
          }), (0, Vb.jsx)(iZ, {
            done: Wh.delivered,
            of: Wh.wanted
          })]
        }), th ? (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)(Lv, {
            options: fh.map((hh => {
              let {
                label: bh,
                quantity: Bh,
                isAll: xh
              } = hh;
              return {
                value: bh,
                label: xh ? vh("smpShop:max", {
                  count: Bh
                }) : String(Bh)
              }
            })),
            value: kh,
            onChange: Oh,
            ariaLabel: vh("smpShop:quantity")
          }), (0, Vb.jsxs)(Ah.r, {
            loading: Zh.isPending(nh) || Hh,
            disabled: null === kh,
            onClick: () => {
              Zh.act(nh, kh)
            },
            children: [vh("smpShop:deliver"), " ", (0, Vb.jsx)(wv, {
              amount: Xh * Wh.pricePerItem
            })]
          })]
        }) : (0, Vb.jsx)("span", {
          className: "SmpMuted SmpRowNote",
          children: null === Wh.creator ? vh("smpShop:yourOrder") : vh("smpShop:youHave", {
            count: 0
          })
        })]
      })
    }

    function QZ() {
      var hh;
      const {
        t: bh
      } = (0, Rh.D)(), Bh = Uv(), Vh = null === (hh = Bh.shopInfo[Bh.categoryKey]) || void 0 === hh ? void 0 : hh.items, kh = sv(Vh, "search"), Oh = sv(Vh, "creator"), vh = Fv(Vh, "order"), Zh = sv(Vh, "empty"), nh = uv(kh, vh.length > 0 || null !== Zh), [oh, Wh] = (0, xh.useState)(!1), [Th, Hh] = (0, xh.useState)({});
      return (0, Vb.jsx)(xZ, {
        browser: nh,
        recentLabel: bh("smpShop:recentOrders"),
        action: (0, Vb.jsx)(Ah.r, {
          onClick: () => {
            Wh((hh => !hh))
          },
          children: bh("smpShop:createOrder")
        }),
        above: oh && (0, Vb.jsx)(oZ, {
          mode: "order",
          creator: Oh,
          catalogue: nh.catalogue,
          names: nh.names,
          searching: nh.loading,
          prices: [],
          onPickItem: nh.searchFor,
          onClose: () => {
            Wh(!1)
          }
        }),
        onBack: () => {
          Wh(!1)
        },
        summary: vh.length > 0 && bh(1 === vh.length ? "smpShop:orderSummaryOne" : "smpShop:orderSummary", {
          count: vh.length,
          price: tv(VZ(vh, "max"))
        }),
        list: nh.loading ? (0, Vb.jsx)(iv, {}) : vh.length > 0 ? (0, Vb.jsx)(Av.e, {
          lazyLoadedClassName: "SmpList",
          observerRoot: "SmpBody",
          rootMargin: qv,
          observerUpdateDeps: [vh.length],
          children: vh.map((hh => (0, Vb.jsx)(YZ, {
            entry: hh,
            choice: yv(hh.item, Th[hh.key]),
            onChoose: bh => {
              Hh({
                ...Th,
                [hh.key]: bh
              })
            }
          }, hh.key)))
        }) : Zh ? (0, Vb.jsx)(Qv, {
          entry: Zh
        }) : (0, Vb.jsx)(iv, {
          count: 3
        })
      })
    }

    function LZ() {
      var hh;
      const {
        t: bh
      } = (0, Rh.D)(), Bh = Uv(), xh = Fv(null === (hh = Bh.shopInfo[Bh.categoryKey]) || void 0 === hh ? void 0 : hh.items, "myOrder");
      return 0 === xh.length ? (0, Vb.jsx)("div", {
        className: "SmpScreen",
        children: (0, Vb.jsx)(Yv, {
          title: bh("smpShop:noOrders"),
          children: bh("smpShop:noOrdersHint")
        })
      }) : (0, Vb.jsx)("div", {
        className: "SmpScreen",
        children: (0, Vb.jsx)("div", {
          className: "SmpList",
          children: xh.map((hh => {
            let {
              key: xh,
              item: Vh,
              meta: kh
            } = hh;
            const Oh = Bh.isPending(xh) || !1 === Vh.canBuy;
            return (0, Vb.jsxs)(lv, {
              className: "SmpRow",
              children: [(0, Vb.jsx)(Kv, {
                item: kh.item,
                amount: kh.collectable
              }), (0, Vb.jsxs)("div", {
                className: "SmpRowText",
                children: [(0, Vb.jsx)("b", {
                  children: (0, Vb.jsx)(Ov.c, {
                    text: Vh.customTitle
                  })
                }), (0, Vb.jsxs)("small", {
                  children: [(0, Vb.jsx)(wv, {
                    amount: kh.pricePerItem
                  }), " ", bh("smpShop:each"), kh.collectable > 0 && ` \xb7 ${bh("smpShop:readyCount",{count:kh.collectable})}`]
                }), (0, Vb.jsx)(iZ, {
                  done: kh.delivered,
                  of: kh.wanted
                })]
              }), kh.collectable > 0 ? (0, Vb.jsx)(Ah.l, {
                loading: Oh,
                onClick: () => {
                  Bh.act(xh)
                },
                children: bh("smpShop:collectCount", {
                  count: kh.collectable
                })
              }) : (0, Vb.jsx)(Ah.R, {
                loading: Oh,
                onClick: () => {
                  Bh.act(xh)
                },
                children: bh("smpShop:cancel")
              })]
            }, xh)
          }))
        })
      })
    }
    const pZ = new Set(["search", "creator", "enchantedCreator", "collect", "myOrder", "order"]),
      dZ = {
        sell: "coins",
        market: "store",
        collect: "backpack",
        orders: "file-clipboard",
        myOrders: "location-check"
      };

    function IZ(hh, bh) {
      let Bh = !1;
      const xh = {};
      for (const Vh in hh) bh(Vh, hh[Vh]) ? xh[Vh] = hh[Vh] : Bh = !0;
      return Bh ? xh : hh
    }

    function JZ(hh) {
      var bh, Bh, Vh, kh;
      const {
        show: Oh,
        shopInfo: vh,
        selectedCategoryKey: Zh
      } = hh, {
        t: nh
      } = (0, Rh.D)(), oh = null !== Zh && void 0 !== Zh ? Zh : "", Wh = gv(vh, oh), Th = null === (bh = vh[oh]) || void 0 === bh ? void 0 : bh.items, Hh = null !== Wh, [th, fh] = (0, xh.useState)({}), [Xh, Kh] = (0, xh.useState)([]), [mh, wh] = (0, xh.useState)(!1), [lh, Ch] = (0, xh.useState)(null), [, ih] = (0, xh.useState)(0), Yh = (0, xh.useRef)(0), Qh = (0, xh.useRef)({}), Lh = (0, xh.useRef)({
        items: Th,
        pending: th,
        shopInfo: vh,
        active: Hh,
        show: Oh,
        canAfford: hh.canAfford,
        buy: hh.buy
      });
      Lh.current = {
        items: Th,
        pending: th,
        shopInfo: vh,
        active: Hh,
        show: Oh,
        canAfford: hh.canAfford,
        buy: hh.buy
      };
      const ph = (0, xh.useCallback)((hh => {
        Yh.current++;
        const bh = Yh.current;
        Kh((Bh => [{
          id: bh,
          text: hh
        }, ...Bh].slice(0, 8))), Ch(bh)
      }), []);
      (0, xh.useEffect)((() => {
        if (null === lh) return;
        const hh = setTimeout((() => {
          Ch(null)
        }), Tv.b);
        return () => {
          clearTimeout(hh)
        }
      }), [lh]), (0, xh.useEffect)((() => {
        const bh = hh.message;
        if (!bh) return;
        const {
          shopInfo: Bh,
          active: xh,
          items: Vh
        } = Lh.current, kh = null !== bh.categoryKey ? null !== gv(Bh, bh.categoryKey) : xh;
        (kh || xh) && ph(bh.text), kh && fh((hh => IZ(hh, (hh => {
          var bh, Bh;
          return !pZ.has(null === Vh || void 0 === Vh || null === (bh = Vh[hh]) || void 0 === bh || null === (Bh = bh.smp) || void 0 === Bh ? void 0 : Bh.kind)
        }))))
      }), [hh.message, ph]), (0, xh.useEffect)((() => {
        fh((hh => IZ(hh, ((hh, bh) => Pv(null === Th || void 0 === Th ? void 0 : Th[hh]) === bh.snapshot))))
      }), [vh, Th]);
      const dh = Object.keys(th).length > 0;
      (0, xh.useEffect)((() => {
        if (!dh) return;
        const hh = setInterval((() => {
          const {
            pending: hh,
            items: bh,
            show: Bh
          } = Lh.current;
          if (!Bh) return;
          ih((hh => hh + 1));
          const xh = Date.now(),
            Vh = Object.keys(hh).filter((Bh => xh - hh[Bh].at >= 12e3 && Pv(null === bh || void 0 === bh ? void 0 : bh[Bh]) === hh[Bh].snapshot));
          if (0 === Vh.length) return;
          const kh = Vh.some((Bh => {
            var xh, Vh;
            return "search" !== (null === bh || void 0 === bh || null === (xh = bh[Bh]) || void 0 === xh || null === (Vh = xh.smp) || void 0 === Vh ? void 0 : Vh.kind) || hh[Bh].resend
          }));
          for (const Oh of Vh) Qh.current[Oh] = xh;
          fh((hh => IZ(hh, (hh => !Vh.includes(hh))))), kh && ph(nh("smpShop:noAnswer"))
        }), 500);
        return () => {
          clearInterval(hh)
        }
      }), [dh]), (0, xh.useEffect)((() => {
        fh({})
      }), [oh]), (0, xh.useEffect)((() => {
        Oh || wh(!1)
      }), [Oh]);
      const Ih = (0, xh.useCallback)((function(hh, bh) {
          let Bh = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
          const {
            items: xh,
            pending: Vh,
            canAfford: kh,
            buy: Oh
          } = Lh.current, vh = null === xh || void 0 === xh ? void 0 : xh[hh];
          if (!vh || hh in Vh || !1 === vh.canBuy) return !1;
          if (!kh(vh, (0, AO.c)(vh, bh))) return !1;
          Oh(hh, vh, bh);
          const Zh = {
            snapshot: Pv(vh),
            at: Date.now(),
            resend: Bh
          };
          return Lh.current.pending = {
            ...Lh.current.pending,
            [hh]: Zh
          }, fh((bh => ({
            ...bh,
            [hh]: Zh
          }))), !0
        }), []),
        Jh = (0, xh.useMemo)((() => ({
          shopInfo: vh,
          categoryKey: oh,
          canAfford: hh.canAfford,
          isPending: hh => hh in th,
          gaveUpAt: hh => {
            var bh;
            return null !== (bh = Qh.current[hh]) && void 0 !== bh ? bh : 0
          },
          act: Ih,
          notify: ph
        })), [vh, oh, hh.canAfford, th, Ih, ph]),
        Sh = Math.min(...Object.values(th).map((hh => hh.at))),
        ah = dh && Date.now() - Sh > 1500,
        Nh = Xh.length > 1,
        gh = null !== (Bh = null === (Vh = vh[oh]) || void 0 === Vh ? void 0 : Vh.customTitle) && void 0 !== Bh ? Bh : oh,
        Fh = null === (kh = vh[oh]) || void 0 === kh ? void 0 : kh.description;
      let sh = null;
      return "market" === Wh ? sh = (0, Vb.jsx)(WZ, {}) : "sell" === Wh ? sh = (0, Vb.jsx)(tZ, {}) : "collect" === Wh ? sh = (0, Vb.jsx)(CZ, {}) : "orders" === Wh ? sh = (0, Vb.jsx)(QZ, {}) : "myOrders" === Wh && (sh = (0, Vb.jsx)(LZ, {})), (0, Vb.jsx)(rv.Provider, {
        value: Jh,
        children: (0, Vb.jsx)("div", {
          className: "SmpShopHost",
          hidden: !Hh,
          children: (0, Vb.jsxs)("div", {
            className: "SmpShop",
            children: [(0, Vb.jsx)("header", {
              className: "SmpHeader",
              children: (0, Vb.jsxs)("div", {
                className: "SmpHeaderTitle",
                children: [(0, Vb.jsxs)("h2", {
                  children: [Wh && (0, Vb.jsx)(Mh.b, {
                    name: dZ[Wh]
                  }), nh(gh)]
                }), Fh && (0, Vb.jsx)("p", {
                  children: (0, Vb.jsx)(Ov.c, {
                    text: Fh
                  })
                })]
              })
            }), (0, Vb.jsx)("main", {
              className: "SmpBody",
              "data-pad-initial-area": !0,
              children: Oh && sh
            }), (0, Vb.jsxs)("button", {
              type: "button",
              className: WB()("SmpStatus", {
                SmpStatusWaiting: dh,
                SmpStatusFresh: !dh && null !== lh,
                SmpStatusHasHistory: Nh
              }),
              "aria-live": "polite",
              "aria-expanded": Nh ? mh : void 0,
              onClick: () => {
                Nh && wh((hh => !hh))
              },
              children: [dh ? (0, Vb.jsxs)("span", {
                className: "SmpStatusText",
                children: [(0, Vb.jsx)(pv, {}), nh(ah ? "smpShop:slowConnection" : "smpShop:waiting")]
              }) : Xh[0] ? (0, Vb.jsx)("span", {
                className: "SmpStatusText",
                children: (0, Vb.jsx)(Ov.c, {
                  text: Xh[0].text
                })
              }, Xh[0].id) : (0, Vb.jsx)("span", {
                className: "SmpStatusText SmpMuted",
                children: nh("smpShop:ready")
              }), Nh && (0, Vb.jsx)("small", {
                children: nh("smpShop:recentMessages", {
                  count: Xh.length
                })
              })]
            }), mh && Nh && (0, Vb.jsx)(HB.c, {
              level: 3,
              surface: "panel",
              className: "SmpStatusHistory",
              children: Xh.map((hh => (0, Vb.jsx)("div", {
                children: (0, Vb.jsx)(Ov.c, {
                  text: hh.text
                })
              }, hh.id)))
            })]
          })
        })
      })
    }
    var SZ = Bh(2678),
      aZ = Bh(10424);
    const NZ = "\x1floadout";

    function gZ(hh) {
      const bh = [];
      for (const Bh in hh) {
        const xh = hh[Bh].loadout;
        xh && bh.push({
          categoryKey: Bh,
          config: xh
        })
      }
      return bh.sort(((hh, bh) => FZ(hh.config) - FZ(bh.config)))
    }

    function FZ(hh) {
      return "gun" === hh.slot ? 0 : hh.tier
    }

    function sZ(hh) {
      const bh = [];
      for (const Bh of (0, Tv.l)(hh)) hh[Bh].loadout ? bh.includes(NZ) || bh.push(NZ) : bh.push(Bh);
      return bh
    }

    function qZ(hh, bh) {
      const Bh = [];
      for (const xh in hh) {
        const Vh = hh[xh].loadout;
        (null === Vh || void 0 === Vh ? void 0 : Vh.kind) === bh && Bh.push({
          key: xh,
          item: hh[xh],
          meta: Vh
        })
      }
      return Bh.sort(((hh, bh) => {
        const Bh = cZ(hh.meta) - cZ(bh.meta);
        return 0 !== Bh ? Bh : hh.meta.free !== bh.meta.free ? hh.meta.free ? -1 : 1 : hh.key.localeCompare(bh.key)
      }))
    }
    const zZ = ["assaultRifle", "battleRifle", "smg", "shotgun", "marksman", "sniper", "machineGun", "pistol", "machinePistol"];

    function cZ(hh) {
      return "gun" === hh.kind ? zZ.indexOf(hh.gunClass) : 0
    }
    const DZ = ["damage", "fireRate", "accuracy"];

    function jZ(hh, bh) {
      var Bh, xh, Vh;
      const kh = aZ.e[hh];
      if (!kh) return null;
      const Oh = {
        ...kh,
        ...bh
      };
      return {
        damage: Oh.damage * (null !== (Bh = Oh.shotPelletCount) && void 0 !== Bh ? Bh : 1),
        fireRate: eZ(Oh.fireRate, null !== (xh = Oh.burstCount) && void 0 !== xh ? xh : 1, null !== (Vh = Oh.burstDelay) && void 0 !== Vh ? Vh : 0),
        accuracy: -(Oh.altInaccuracyStanding + Oh.altInaccuracyFromShot),
        clipSize: Oh.clipSize
      }
    }

    function eZ(hh, bh, Bh) {
      return 6e4 * bh / (6e4 / hh + (bh - 1) * Bh)
    }

    function GZ(hh, bh, Bh, xh) {
      if ("accuracy" !== hh) return Bh <= 0 ? 1 : bh / Bh;
      const Vh = Math.sqrt(-xh) - Math.sqrt(-Bh);
      return Vh <= 0 ? 1 : 1 - (Math.sqrt(-bh) - Math.sqrt(-Bh)) / Vh * .94
    }

    function yZ(hh) {
      let {
        iconName: bh
      } = hh;
      return nh.gameBridge.lookup("isItemName", bh) ? (0, Vb.jsx)(hv.e, {
        itemName: bh,
        amount: 1
      }) : (0, Vb.jsx)(Mh.b, {
        name: bh,
        className: "2x"
      })
    }

    function PZ(hh) {
      let {
        currency: bh,
        className: Bh,
        iconRef: xh
      } = hh;
      return (0, Vb.jsx)("span", {
        ref: xh,
        className: Bh,
        style: {
          color: bh.iconColour
        },
        children: (0, Vb.jsx)(yZ, {
          iconName: bh.icon
        })
      })
    }
    const rZ = {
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

    function UZ(hh) {
      let {
        entry: bh,
        stats: Bh,
        bars: xh,
        compared: Vh,
        buy: kh,
        canAfford: Oh,
        currency: vh
      } = hh;
      const {
        t: Zh
      } = (0, Rh.D)(), {
        meta: nh
      } = bh;
      return (0, Vb.jsxs)("div", {
        className: WB()("LoadoutCard", "LoadoutGunCard", {
          LoadoutCardEquipped: nh.equipped,
          LoadoutCardLocked: !nh.unlocked
        }),
        children: [!nh.unlocked && (0, Vb.jsx)(Mh.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Vb.jsx)("div", {
          className: "LoadoutGunArt",
          children: (0, Vb.jsx)(hv.e, {
            itemName: nh.gun,
            amount: 0,
            gunTransform: "none"
          })
        }), (0, Vb.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Vb.jsx)("b", {
            children: bh.key
          }), (0, Vb.jsxs)("small", {
            children: [Zh(rZ[nh.gunClass]), Bh && (0, Vb.jsxs)(Vb.Fragment, {
              children: [" \xb7 ", Zh("loadoutShop:rounds", {
                count: Bh.clipSize
              })]
            })]
          })]
        }), Bh && xh && (0, Vb.jsx)("div", {
          className: "LoadoutStats",
          children: DZ.map((hh => {
            const bh = Vh ? function(hh, bh) {
              const Bh = Math.max(Math.abs(hh), Math.abs(bh), 1);
              return Math.abs(hh - bh) / Bh < .05 ? null : hh > bh ? "better" : "worse"
            }(Bh[hh], Vh[hh]) : null;
            return (0, Vb.jsxs)("div", {
              className: "LoadoutStat",
              children: [(0, Vb.jsx)("span", {
                children: Zh(`loadoutShop:${hh}`)
              }), (0, Vb.jsx)("div", {
                className: "LoadoutBar",
                children: (0, Vb.jsx)("i", {
                  className: WB()({
                    LoadoutBarBetter: "better" === bh,
                    LoadoutBarWorse: "worse" === bh
                  }),
                  style: {
                    width: 100 * xh[hh] + "%"
                  }
                })
              })]
            }, hh)
          }))
        }), (0, Vb.jsx)(MZ, {
          entry: bh,
          buy: kh,
          canAfford: Oh,
          currency: vh
        })]
      })
    }

    function AZ(hh) {
      let {
        entry: bh,
        buy: Bh,
        canAfford: xh,
        currency: Vh
      } = hh;
      const {
        meta: kh
      } = bh;
      return (0, Vb.jsxs)("div", {
        className: WB()("LoadoutCard", "LoadoutPerkCard", {
          LoadoutCardEquipped: kh.equipped,
          LoadoutCardLocked: !kh.unlocked
        }),
        children: [!kh.unlocked && (0, Vb.jsx)(Mh.b, {
          name: "lock",
          className: "LoadoutCardLock"
        }), (0, Vb.jsx)("div", {
          className: "LoadoutPerkIcon",
          children: (0, Vb.jsx)(Mh.b, {
            name: kh.icon
          })
        }), (0, Vb.jsxs)("div", {
          className: "LoadoutCardTitle",
          children: [(0, Vb.jsx)("b", {
            children: bh.key
          }), (0, Vb.jsx)("small", {
            children: kh.description
          })]
        }), (0, Vb.jsx)(MZ, {
          entry: bh,
          buy: Bh,
          canAfford: xh,
          currency: Vh
        })]
      })
    }

    function MZ(hh) {
      let {
        entry: bh,
        buy: Bh,
        canAfford: xh,
        currency: Vh
      } = hh;
      const {
        t: kh
      } = (0, Rh.D)(), {
        meta: Oh,
        item: vh
      } = bh, Zh = () => {
        Bh(bh.key, vh)
      };
      return (0, Vb.jsxs)("div", {
        className: "LoadoutCardFoot",
        children: [Oh.equipped && (0, Vb.jsxs)("span", {
          className: "LoadoutCardState LoadoutCardStateEquipped",
          children: [(0, Vb.jsx)(Mh.b, {
            name: "check"
          }), kh("loadoutShop:equipped")]
        }), Oh.unlocked && !Oh.equipped && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)("span", {
            className: "LoadoutCardState",
            children: Oh.free ? kh("loadoutShop:free") : kh("loadoutShop:owned")
          }), (0, Vb.jsx)(Ah.c, {
            className: "LoadoutCardButton",
            disabled: !xh,
            onClick: Zh,
            children: kh("loadoutShop:equip")
          })]
        }), !Oh.unlocked && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsxs)("span", {
            className: WB()("LoadoutPrice", {
              LoadoutPriceShort: !xh
            }),
            children: [Vh && (0, Vb.jsx)(PZ, {
              currency: Vh,
              className: "LoadoutPriceIcon"
            }), vh.cost]
          }), (0, Vb.jsx)(Ah.l, {
            className: "LoadoutCardButton",
            disabled: !xh,
            onClick: Zh,
            children: kh("loadoutShop:unlock")
          })]
        })]
      })
    }

    function EZ(hh) {
      let {
        shopInfo: bh,
        selectedCategoryKey: Bh,
        selectCategory: Vh,
        buy: kh,
        canAfford: Oh,
        currencyAmounts: vh
      } = hh;
      const {
        t: Zh
      } = (0, Rh.D)(), nh = gZ(bh), {
        loadout: oh,
        items: Wh
      } = bh[Bh], Th = hh => Oh(hh, (0, AO.c)(hh, null)), Hh = {
        buy: (hh, bh) => {
          Th(bh) && kh(hh, bh)
        },
        affordable: Th,
        currencyAmounts: vh
      };
      return (0, Vb.jsx)("div", {
        className: "LoadoutShopHost",
        children: (0, Vb.jsxs)("div", {
          className: "LoadoutShop",
          children: [(0, Vb.jsxs)("header", {
            className: "LoadoutHeader",
            children: [(0, Vb.jsx)("h2", {
              children: Zh("loadoutShop:title")
            }), (0, Vb.jsx)("p", {
              children: Zh("loadoutShop:subtitle")
            })]
          }), (0, Vb.jsx)("nav", {
            className: "LoadoutSlots",
            "data-pad-tabs": "3",
            children: nh.map((hh => {
              var kh, Oh;
              const {
                config: Zh
              } = hh;
              return (0, Vb.jsxs)(xh.Fragment, {
                children: ["perk" === Zh.slot && (0, Vb.jsx)(hR, {
                  points: Zh.points,
                  reached: (null !== (kh = null === vh || void 0 === vh || null === (Oh = vh[Zh.pointsCurrency]) || void 0 === Oh ? void 0 : Oh.amount) && void 0 !== kh ? kh : 0) >= Zh.points
                }), (0, Vb.jsx)(bR, {
                  slot: hh,
                  items: bh[hh.categoryKey].items,
                  selected: hh.categoryKey === Bh,
                  onClick: () => {
                    Vh(hh.categoryKey)
                  }
                })]
              }, hh.categoryKey)
            }))
          }), (0, Vb.jsxs)("main", {
            className: "LoadoutPicker",
            "data-pad-initial-area": !0,
            "data-pad-tab-panel": !0,
            children: ["gun" === (null === oh || void 0 === oh ? void 0 : oh.slot) && (0, Vb.jsx)(xR, {
              items: Wh,
              ...Hh
            }), "perk" === (null === oh || void 0 === oh ? void 0 : oh.slot) && (0, Vb.jsxs)(Vb.Fragment, {
              children: [(0, Vb.jsx)("p", {
                className: "LoadoutPickerNote",
                children: Zh("loadoutShop:tierPicker", {
                  tier: oh.tier,
                  points: oh.points
                })
              }), (0, Vb.jsx)("div", {
                className: "LoadoutPerkGrid",
                children: qZ(Wh, "perk").map((hh => (0, Vb.jsx)(AZ, {
                  entry: hh,
                  buy: Hh.buy,
                  canAfford: Th(hh.item),
                  currency: uZ(vh, hh.item)
                }, hh.key)))
              })]
            })]
          })]
        })
      })
    }

    function uZ(hh, bh) {
      return bh.currency ? null === hh || void 0 === hh ? void 0 : hh[bh.currency] : void 0
    }

    function hR(hh) {
      let {
        points: bh,
        reached: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return (0, Vb.jsxs)("div", {
        className: WB()("LoadoutStep", {
          LoadoutStepReached: Bh
        }),
        title: xh("loadoutShop:pointsTooltip", {
          points: bh
        }),
        children: [(0, Vb.jsx)(Mh.b, {
          name: "arrow-right",
          className: "LoadoutStepArrow"
        }), (0, Vb.jsxs)("span", {
          children: [Bh && (0, Vb.jsx)(Mh.b, {
            name: "check"
          }), xh("loadoutShop:points", {
            points: bh
          })]
        })]
      })
    }

    function bR(hh) {
      let {
        slot: bh,
        items: Bh,
        selected: xh,
        onClick: Vh
      } = hh;
      const {
        t: kh
      } = (0, Rh.D)(), {
        config: Oh
      } = bh, vh = "gun" === Oh.slot ? BR(qZ(Bh, "gun")) : BR(qZ(Bh, "perk")), Zh = "gun" === Oh.slot ? kh("loadoutShop:gun") : kh("loadoutShop:tier", {
        tier: Oh.tier
      });
      return (0, Vb.jsxs)("button", {
        type: "button",
        className: WB()("LoadoutSlot", {
          LoadoutSlotSelected: xh,
          LoadoutSlotEmpty: !vh
        }),
        "data-pad-tab": !0,
        "data-pad-selected": xh ? "true" : void 0,
        "aria-pressed": xh,
        onClick: Vh,
        children: [(0, Vb.jsxs)("span", {
          className: "LoadoutSlotArt",
          children: ["gun" === (null === vh || void 0 === vh ? void 0 : vh.meta.kind) && (0, Vb.jsx)(hv.e, {
            itemName: vh.meta.gun,
            amount: 0,
            gunTransform: "none"
          }), "perk" === (null === vh || void 0 === vh ? void 0 : vh.meta.kind) && (0, Vb.jsx)(Mh.b, {
            name: vh.meta.icon
          }), !vh && (0, Vb.jsx)(Mh.b, {
            name: "plus"
          })]
        }), (0, Vb.jsxs)("span", {
          className: "LoadoutSlotText",
          children: [(0, Vb.jsx)("small", {
            children: Zh
          }), (0, Vb.jsx)("b", {
            children: vh ? vh.key : kh("gun" === Oh.slot ? "loadoutShop:noGun" : "loadoutShop:noPerk")
          })]
        })]
      })
    }

    function BR(hh) {
      var bh;
      return null !== (bh = hh.find((hh => hh.meta.equipped))) && void 0 !== bh ? bh : null
    }

    function xR(hh) {
      let {
        items: bh,
        buy: Bh,
        affordable: xh,
        currencyAmounts: Vh
      } = hh;
      const {
        t: kh
      } = (0, Rh.D)(), Oh = qZ(bh, "gun"), vh = BR(Oh), Zh = {};
      for (const {
          meta: Rh
        }
        of Oh) {
        const hh = SZ.c.get(`${Rh.gun}GunStats`),
          bh = jZ(Rh.gun, hh);
        bh && (Zh[Rh.gun] = bh)
      }
      const nh = function(hh) {
          const bh = {},
            Bh = {};
          for (const Vh of DZ) {
            bh[Vh] = -1 / 0, Bh[Vh] = 1 / 0;
            for (const xh in hh) bh[Vh] = Math.max(bh[Vh], hh[xh][Vh]), Bh[Vh] = Math.min(Bh[Vh], hh[xh][Vh])
          }
          const xh = {};
          for (const Vh in hh) {
            xh[Vh] = {};
            for (const kh of DZ) xh[Vh][kh] = Math.max(.06, GZ(kh, hh[Vh][kh], bh[kh], Bh[kh]))
          }
          return xh
        }(Zh),
        oh = vh ? Zh[vh.meta.gun] : void 0,
        [Wh, Th] = kh("loadoutShop:comparing", {
          gun: "\x01"
        }).split("\x01");
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: [vh && (0, Vb.jsxs)("p", {
          className: "LoadoutPickerNote",
          children: [Wh, (0, Vb.jsx)("b", {
            className: "LoadoutGold",
            children: vh.key
          }), Th]
        }), (0, Vb.jsx)("div", {
          className: "LoadoutGunGrid",
          children: Oh.map((hh => (0, Vb.jsx)(UZ, {
            entry: hh,
            stats: Zh[hh.meta.gun],
            bars: nh[hh.meta.gun],
            compared: hh.meta.equipped ? void 0 : oh,
            buy: Bh,
            canAfford: xh(hh.item),
            currency: uZ(Vh, hh.item)
          }, hh.key)))
        })]
      })
    }
    var VR = Bh(2374),
      kR = Bh(2236);
    const OR = (0, xh.createContext)((() => {
      console.warn("MenuCloseSlotContext used outside EverythingMenu")
    }));
    var vR = Bh(6630),
      ZR = Bh(39796);

    function RR(hh, bh, Bh) {
      const xh = hh.filter((hh => hh !== bh));
      return xh.splice(Bh, 0, bh), xh
    }

    function nR(hh, bh) {
      return hh.length === bh.length && hh.every(((hh, Bh) => hh === bh[Bh]))
    }
    var oR = Bh(39811);

    function WR(hh) {
      let {
        count: bh,
        max: Bh,
        canReset: Vh,
        onReset: kh,
        onDone: Oh
      } = hh;
      const {
        t: vh
      } = (0, Rh.D)(), [Zh, nh] = (0, xh.useState)(!1);
      return (0, xh.useEffect)((() => {
        if (!Zh) return;
        const hh = window.setTimeout((() => {
          nh(!1)
        }), 3e3);
        return () => {
          window.clearTimeout(hh)
        }
      }), [Zh]), (0, Vb.jsxs)("div", {
        className: "BedwarsQuickBuyEditBar",
        children: [(0, Vb.jsx)("span", {
          className: "BedwarsQuickBuyEditLabel",
          children: vh("bedwarsShop:editing")
        }), (0, Vb.jsxs)(HB.c, {
          level: 2,
          surface: "sunken",
          as: "span",
          className: WB()("BedwarsQuickBuyEditCount", {
            BedwarsQuickBuyEditCountFull: bh >= Bh
          }),
          title: vh("bedwarsShop:pinnedCount", {
            pinned: bh,
            max: Bh
          }),
          children: [(0, Vb.jsx)(Mh.b, {
            name: "thumbs-up"
          }), bh, "/", Bh]
        }), (0, Vb.jsxs)(HB.c, {
          level: 3,
          surface: "raised",
          interactive: Vh,
          as: "button",
          type: "button",
          className: WB()("BedwarsQuickBuyEditButton", {
            BedwarsQuickBuyEditResetArmed: Zh
          }),
          disabled: !Vh,
          "aria-label": vh("bedwarsShop:resetQuickBuy"),
          title: vh("bedwarsShop:resetQuickBuy"),
          onClick: () => {
            Zh ? (nh(!1), kh()) : nh(!0)
          },
          children: [(0, Vb.jsx)(Mh.b, {
            name: "rotate-left"
          }), Zh && vh("bedwarsShop:resetConfirm")]
        }), (0, Vb.jsxs)(HB.c, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsQuickBuyEditButton BedwarsQuickBuyEditDone",
          onClick: Oh,
          children: [(0, Vb.jsx)(Mh.b, {
            name: "check"
          }), vh("bedwarsShop:done")]
        })]
      })
    }
    var TR = Bh(39816),
      HR = Bh(1943);

    function tR(hh) {
      let {
        item: bh,
        state: Bh,
        currency: xh
      } = hh;
      const {
        t: Vh
      } = (0, Rh.D)();
      if ((0, ZR.w)(Bh)) {
        var kh;
        const hh = null === (kh = bh.bedwars) || void 0 === kh ? void 0 : kh.tiers,
          xh = void 0 !== hh && hh.owned >= hh.total;
        return (0, Vb.jsxs)("span", {
          className: "BedwarsTilePrice",
          children: [(0, Vb.jsx)(Mh.b, {
            name: "done" === Bh ? "check" : "xmark"
          }), xh && Vh("bedwarsShop:max"), !xh && bh.buyButtonText && (0, Vb.jsx)(Ov.c, {
            text: bh.buyButtonText
          })]
        })
      }
      return (0, Vb.jsxs)("span", {
        className: "BedwarsTilePrice",
        children: [xh && (0, Vb.jsx)(PZ, {
          currency: xh,
          className: "BedwarsTilePriceIcon"
        }), (0, Vb.jsx)("b", {
          children: (0, AO.c)(bh, null)
        }), "short" === Bh && (0, Vb.jsx)(Mh.b, {
          name: "lock"
        })]
      })
    }

    function fR(hh) {
      let {
        paid: bh,
        price: Bh
      } = hh;
      return (0, Vb.jsxs)("span", {
        className: "BedwarsTileChipIn",
        children: [(0, Vb.jsx)("span", {
          className: "BedwarsTileChipInFill",
          style: {
            width: 100 * bh / Bh + "%"
          }
        }), (0, Vb.jsxs)("b", {
          children: [bh, "/", Bh]
        })]
      })
    }

    function XR(hh) {
      var bh;
      let {
        item: Bh
      } = hh;
      return (0, Vb.jsx)("span", {
        className: "BedwarsTileArt",
        children: (0, Vb.jsxs)("span", {
          className: "BedwarsTileArtBox",
          children: [Bh.image && (0, Vb.jsx)(Bv, {
            item: Bh
          }), (null !== (bh = Bh.amount) && void 0 !== bh ? bh : 0) > 1 && (0, Vb.jsx)("b", {
            className: "BedwarsTileAmount",
            children: Bh.amount
          })]
        })
      })
    }

    function KR(hh) {
      var bh, Bh, Vh, kh, Oh, vh;
      let {
        itemKey: Zh,
        keyCode: nh,
        touch: oh,
        item: Wh,
        state: Th,
        currency: Hh,
        waiting: th,
        actions: fh
      } = hh;
      const {
        t: Xh
      } = (0, Rh.D)(), Kh = (0, xh.useRef)(null), mh = (0, xh.useRef)({
        itemKey: Zh,
        state: Th,
        actions: fh
      });
      mh.current = {
        itemKey: Zh,
        state: Th,
        actions: fh
      };
      const wh = (0, xh.useRef)(null),
        lh = (0, xh.useRef)(0),
        Ch = (0, xh.useRef)(0),
        ih = (0, xh.useRef)(null),
        Yh = (0, xh.useRef)(!1),
        Qh = !0 === (null === (bh = Wh.bedwars) || void 0 === bh ? void 0 : bh.stackable),
        Lh = null === (Bh = Wh.bedwars) || void 0 === Bh ? void 0 : Bh.board,
        ph = () => {
          var hh, bh;
          window.clearTimeout(lh.current), window.clearInterval(Ch.current), null === (hh = ih.current) || void 0 === hh || hh.abort(), ih.current = null, wh.current = null, null === (bh = Kh.current) || void 0 === bh || bh.classList.remove("BedwarsTileHolding")
        };
      (0, xh.useEffect)((() => ph), []);
      const dh = (0, ZR.w)(Th);
      return (0, Vb.jsxs)(HB.c, {
        as: "button",
        level: 3,
        interactive: !dh,
        ref: Kh,
        type: "button",
        className: WB()("BedwarsTile", `BedwarsTile-${Th}`),
        "data-key-code": null !== nh && void 0 !== nh ? nh : void 0,
        "aria-disabled": dh || void 0,
        "data-pad-repeat": null !== (Vh = (0, nv.e)(Wh)) && void 0 !== Vh ? Vh : void 0,
        "data-pad-repeat-wait": th || void 0,
        onPointerDown: hh => {
          if (hh.button > 0 || (0, Rv.o)(hh.nativeEvent)) return;
          ph(), Yh.current = !1, wh.current = {
            x: hh.clientX,
            y: hh.clientY
          };
          const bh = "mouse" !== hh.pointerType;
          lh.current = window.setTimeout((() => {
            (hh => {
              const bh = Kh.current;
              if (!wh.current || !bh) return;
              const Bh = Qh && "buy" === mh.current.state;
              if ((Bh || hh) && (Yh.current = !0, (0, fv.m)(), hh && mh.current.actions.showTip(mh.current.itemKey, bh), Bh && mh.current.actions.attempt(mh.current.itemKey, bh, !1))) {
                bh.classList.add("BedwarsTileHolding");
                const hh = new AbortController;
                window.addEventListener("pointerdown", ph, {
                  capture: !0,
                  signal: hh.signal
                }), window.addEventListener("blur", ph, {
                  signal: hh.signal
                }), document.addEventListener("visibilitychange", ph, {
                  signal: hh.signal
                }), ih.current = hh;
                let Bh = 0;
                Ch.current = window.setInterval((() => {
                  (++Bh > 16 || !mh.current.actions.attempt(mh.current.itemKey, bh, !0)) && ph()
                }), 250)
              }
            })(bh)
          }), 380)
        },
        onPointerMove: hh => {
          const bh = wh.current;
          !bh || Yh.current || (0, HR.c)(bh, hh) || window.clearTimeout(lh.current)
        },
        onPointerUp: ph,
        onPointerCancel: ph,
        onPointerLeave: hh => {
          ph(), "mouse" === hh.pointerType && fh.showTip(null, null)
        },
        onPointerEnter: hh => {
          "mouse" === hh.pointerType && Kh.current && fh.showTip(Zh, Kh.current)
        },
        onContextMenu: hh => {
          hh.preventDefault()
        },
        onClick: hh => {
          const bh = Yh.current && hh.detail > 0;
          hh.detail > 0 && (Yh.current = !1), bh || Kh.current && fh.attempt(Zh, Kh.current, !1)
        },
        children: [(nh || oh || Wh.badge) && (0, Vb.jsxs)("span", {
          className: "BedwarsTileCorner",
          children: [nh && (0, Vb.jsx)(rV.e, {
            keyCode: nh,
            padHidesKey: !0
          }), oh && (0, Vb.jsx)(HB.c, {
            level: 2,
            surface: "raised",
            as: "span",
            className: "BedwarsTileInfo",
            "data-click-sound": "off",
            "aria-hidden": "true",
            onPointerDown: hh => {
              hh.stopPropagation()
            },
            onClick: hh => {
              hh.stopPropagation(), fh.showTip(Zh, Kh.current)
            },
            children: (0, Vb.jsx)(Mh.b, {
              name: "circle-info"
            })
          }), Wh.badge && (0, Vb.jsx)("span", {
            className: "BedwarsTileBadge",
            children: (0, Vb.jsx)(Ov.c, {
              text: Wh.badge.text
            })
          })]
        }), (null === (kh = Wh.bedwars) || void 0 === kh ? void 0 : kh.tiers) && (0, Vb.jsx)(TR.b, {
          owned: Wh.bedwars.tiers.owned,
          total: Wh.bedwars.tiers.total
        }), (0, Vb.jsx)(XR, {
          item: Wh
        }), (0, Vb.jsxs)("span", {
          className: "BedwarsTileName",
          children: [Lh && Xh(`bedwarsShop:${Lh}`), !Lh && (0, Vb.jsx)(Ov.c, {
            text: null !== (Oh = Wh.customTitle) && void 0 !== Oh ? Oh : Zh
          })]
        }), Lh && (0, Vb.jsx)("span", {
          className: "BedwarsTileText",
          children: (0, Vb.jsx)(Ov.c, {
            text: Wh.description
          })
        }), (null === (vh = Wh.bedwars) || void 0 === vh ? void 0 : vh.chipIn) && (0, Vb.jsx)(fR, {
          paid: Wh.bedwars.chipIn.paid,
          price: Wh.bedwars.chipIn.price
        }), (0, Vb.jsx)(tR, {
          item: Wh,
          state: Th,
          currency: Hh
        })]
      })
    }

    function mR(hh) {
      hh.animate([{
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

    function wR(hh) {
      var bh, Bh;
      let {
        itemKey: xh,
        item: Vh,
        className: kh,
        corner: Oh,
        extra: vh,
        bar: Zh,
        ...Rh
      } = hh;
      return (0, Vb.jsxs)(HB.c, {
        as: "button",
        level: 3,
        type: "button",
        className: WB()("BedwarsTile", "BedwarsEditTile", kh),
        onContextMenu: hh => {
          hh.preventDefault()
        },
        ...Rh,
        children: [(0, Vb.jsx)("span", {
          className: "BedwarsTileCorner",
          children: Oh
        }), vh, (null === (bh = Vh.bedwars) || void 0 === bh ? void 0 : bh.tiers) && (0, Vb.jsx)(TR.b, {
          owned: Vh.bedwars.tiers.owned,
          total: Vh.bedwars.tiers.total
        }), (0, Vb.jsx)(XR, {
          item: Vh
        }), (0, Vb.jsx)("span", {
          className: "BedwarsTileName",
          children: (0, Vb.jsx)(Ov.c, {
            text: null !== (Bh = Vh.customTitle) && void 0 !== Bh ? Bh : xh
          })
        }), Zh]
      })
    }

    function lR(hh) {
      let {
        shopInfo: bh,
        categoryKey: Bh,
        editable: Vh,
        draft: kh,
        setDraft: Oh,
        touch: vh,
        tileStateOf: Zh,
        currencyOf: nh,
        keyCodes: oh
      } = hh;
      const {
        t: Wh
      } = (0, Rh.D)(), Th = Vh.maxPins, [Hh, th] = (0, xh.useState)(null), fh = null !== Hh && kh.includes(Hh) ? Hh : null, Xh = function(hh) {
        const [bh, Bh] = (0, xh.useState)(null), Vh = (0, xh.useRef)(null), kh = (0, xh.useRef)(null), Oh = (0, xh.useRef)(!1), vh = (0, xh.useRef)(hh);
        return vh.current = hh, (0, xh.useEffect)((() => () => {
          var hh;
          null === (hh = kh.current) || void 0 === hh || hh.abort()
        }), []), {
          dragging: bh,
          ghostRef: Vh,
          onPointerDown: (hh, bh) => {
            var xh;
            if (Oh.current = !1, bh.button > 0 || (0, Rv.o)(bh.nativeEvent)) return;
            null === (xh = kh.current) || void 0 === xh || xh.abort();
            const Zh = new AbortController;
            kh.current = Zh;
            const Rh = {
                x: bh.clientX,
                y: bh.clientY
              },
              nh = bh.pointerId;
            let oh = !1;
            window.addEventListener("pointermove", (bh => {
              if (bh.pointerId !== nh || !oh && (0, HR.c)(Rh, bh)) return;
              oh || (oh = !0, (0, fv.m)(), Bh({
                pin: hh,
                x: bh.clientX,
                y: bh.clientY
              }));
              const xh = Vh.current;
              xh && (xh.style.left = `${bh.clientX}px`, xh.style.top = `${bh.clientY}px`), vh.current(hh, bh.clientX, bh.clientY)
            }), {
              signal: Zh.signal
            });
            const Wh = hh => {
              hh.pointerId === nh && (Zh.abort(), oh && (Oh.current = !0, Bh(null)))
            };
            window.addEventListener("pointerup", Wh, {
              signal: Zh.signal
            }), window.addEventListener("pointercancel", Wh, {
              signal: Zh.signal
            })
          },
          endsDrag: () => {
            const hh = Oh.current;
            return Oh.current = !1, hh
          }
        }
      }(((hh, bh, Bh) => {
        var xh;
        const Vh = null === (xh = document.elementFromPoint(bh, Bh)) || void 0 === xh ? void 0 : xh.closest("[data-qb-slot]"),
          vh = Vh ? Math.min(Number(Vh.dataset.qbSlot), kh.length - 1) : -1; - 1 !== vh && kh[vh] !== hh && Oh(RR(kh, hh, vh))
      })), Kh = bh[Bh].items;
      if (Bh !== Vh.categoryKey) return (0, Vb.jsx)("div", {
        className: "BedwarsShopGrid",
        children: (0, ZR.K)(Kh).map((hh => {
          var bh;
          const Bh = Kh[hh],
            xh = null === (bh = Bh.bedwars) || void 0 === bh ? void 0 : bh.pin,
            Vh = void 0 !== xh && kh.includes(xh);
          return (0, Vb.jsx)(wR, {
            itemKey: hh,
            item: Bh,
            className: WB()({
              BedwarsEditTilePinned: Vh,
              BedwarsEditTileOff: void 0 === xh || !Vh && kh.length >= Th
            }),
            "aria-disabled": void 0 === xh || void 0,
            "aria-pressed": Vh,
            corner: null,
            bar: (0, Vb.jsxs)("span", {
              className: "BedwarsTilePrice",
              children: [(0, Vb.jsx)(Mh.b, {
                name: Vh ? "check" : "plus"
              }), Wh(Vh ? "bedwarsShop:pinned" : "bedwarsShop:pin")]
            }),
            onClick: hh => {
              const bh = void 0 === xh ? null : function(hh, bh, Bh) {
                return hh.includes(bh) ? hh.filter((hh => hh !== bh)) : hh.length < Bh ? [...hh, bh] : null
              }(kh, xh, Th);
              bh ? Oh(bh) : mR(hh.currentTarget)
            }
          }, hh)
        }))
      });
      const mh = function(hh) {
          const bh = new Map;
          for (const {
              categoryKey: xh,
              tab: Vh
            }
            of(0, ZR.i)(hh)) {
            if (null === Vh || "quickBuy" === Vh) continue;
            const kh = hh[xh].items;
            for (const hh in kh) {
              var Bh;
              const Vh = null === (Bh = kh[hh].bedwars) || void 0 === Bh ? void 0 : Bh.pin;
              void 0 === Vh || bh.has(Vh) || bh.set(Vh, {
                categoryKey: xh,
                itemKey: hh
              })
            }
          }
          return bh
        }(bh),
        wh = kh.flatMap((hh => {
          const Bh = mh.get(hh);
          return Bh ? [{
            pin: hh,
            ...Bh,
            item: bh[Bh.categoryKey].items[Bh.itemKey]
          }] : []
        })),
        lh = function(hh) {
          return (0, ZR.K)(hh).filter((bh => {
            var Bh;
            return void 0 === (null === (Bh = hh[bh].bedwars) || void 0 === Bh ? void 0 : Bh.pin)
          }))
        }(Kh),
        Ch = Math.max(0, Th - wh.length),
        ih = Xh.dragging && mh.get(Xh.dragging.pin),
        Yh = hh => {
          null !== fh && Oh(RR(kh, fh, Math.min(hh, kh.length - 1))), th(null)
        };
      return (0, Vb.jsxs)("div", {
        className: "BedwarsShopGrid BedwarsQuickBuyEditGrid",
        children: [wh.map(((hh, bh) => {
          var Bh, xh;
          let {
            pin: Vh,
            itemKey: Rh,
            item: Th
          } = hh;
          const Hh = vh ? null : null !== (Bh = oh[bh]) && void 0 !== Bh ? Bh : null;
          return (0, Vb.jsx)(wR, {
            itemKey: Rh,
            item: Th,
            className: WB()("BedwarsEditTileMovable", `BedwarsTile-${Zh(Th)}`, {
              BedwarsEditTileSelected: fh === Vh,
              BedwarsEditTileDragging: (null === (xh = Xh.dragging) || void 0 === xh ? void 0 : xh.pin) === Vh
            }),
            "data-qb-slot": bh,
            "data-pad-key": `quickBuy-${Vh}`,
            "aria-pressed": fh === Vh,
            corner: (0, Vb.jsxs)(Vb.Fragment, {
              children: [Hh && (0, Vb.jsx)(rV.e, {
                keyCode: Hh,
                padHidesKey: !0
              }), vh && (0, Vb.jsx)(Mh.b, {
                name: "grip-dots-vertical"
              })]
            }),
            extra: (0, Vb.jsx)(HB.c, {
              level: 2,
              as: "span",
              className: "BedwarsEditRemove",
              "data-click-sound": "on",
              "aria-label": Wh("bedwarsShop:removePin"),
              "data-pad-secondary": "bedwarsShop:removePin",
              onPointerDown: hh => {
                hh.stopPropagation()
              },
              onClick: hh => {
                hh.stopPropagation(), th(null), Oh(kh.filter((hh => hh !== Vh)))
              },
              children: (0, Vb.jsx)(Mh.b, {
                name: "xmark"
              })
            }),
            bar: (0, Vb.jsx)(tR, {
              item: Th,
              state: Zh(Th),
              currency: nh(Th)
            }),
            onPointerDown: hh => {
              Xh.onPointerDown(Vh, hh)
            },
            onClick: () => {
              Xh.endsDrag() || (null === fh || fh === Vh ? th(fh === Vh ? null : Vh) : Yh(bh))
            }
          }, Vh)
        })), lh.map(((hh, bh) => {
          var Bh;
          const xh = Kh[hh],
            Vh = vh ? null : null !== (Bh = oh[wh.length + bh]) && void 0 !== Bh ? Bh : null;
          return (0, Vb.jsx)(wR, {
            itemKey: hh,
            item: xh,
            className: WB()("BedwarsEditTileLocked", `BedwarsTile-${Zh(xh)}`),
            "data-qb-slot": wh.length + bh,
            title: Wh("bedwarsShop:luckyLocked"),
            corner: (0, Vb.jsxs)(Vb.Fragment, {
              children: [Vh && (0, Vb.jsx)(rV.e, {
                keyCode: Vh,
                padHidesKey: !0
              }), xh.badge && (0, Vb.jsx)("span", {
                className: "BedwarsTileBadge",
                children: (0, Vb.jsx)(Ov.c, {
                  text: xh.badge.text
                })
              })]
            }),
            extra: (0, Vb.jsx)("span", {
              className: "BedwarsEditLock",
              children: (0, Vb.jsx)(Mh.b, {
                name: "lock"
              })
            }),
            bar: (0, Vb.jsx)(tR, {
              item: xh,
              state: Zh(xh),
              currency: nh(xh)
            }),
            onClick: hh => {
              null === fh ? mR(hh.currentTarget) : Yh(kh.length - 1)
            }
          }, hh)
        })), Array.from({
          length: Ch
        }, ((hh, bh) => (0, Vb.jsx)("span", {
          className: "BedwarsEditFree",
          "data-qb-slot": wh.length + lh.length + bh,
          children: (0, Vb.jsx)(Mh.b, {
            name: "plus"
          })
        }, bh))), Xh.dragging && ih && (0, Vb.jsx)("span", {
          ref: Xh.ghostRef,
          className: "BedwarsEditGhost",
          style: {
            left: Xh.dragging.x,
            top: Xh.dragging.y
          },
          children: (0, Vb.jsx)(Bv, {
            item: bh[ih.categoryKey].items[ih.itemKey]
          })
        })]
      })
    }
    var CR = Bh(2687);
    const iR = {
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
      YR = new Map([
        [CR.j, "shield-halved"],
        [CR.k, "gavel"],
        [CR.l, "hammer"]
      ]);

    function QR(hh) {
      let {
        tabs: bh,
        labels: Bh,
        named: xh,
        selectedCategoryKey: Vh,
        selectCategory: kh,
        traderDot: Oh,
        disabled: vh,
        editKey: Zh,
        manageLobby: nh
      } = hh;
      const {
        t: oh
      } = (0, Rh.D)();
      return (0, Vb.jsxs)("nav", {
        className: WB()("BedwarsShopTabs", {
          BedwarsShopTabsNamed: xh
        }),
        "data-pad-tabs": "2",
        children: [bh.map(((hh, bh) => {
          var Zh;
          const {
            categoryKey: Rh,
            tab: nh
          } = hh, oh = Rh === Vh, Wh = Bh[bh], Th = vh(hh);
          return (0, Vb.jsxs)(HB.c, {
            level: 3,
            surface: "raised",
            interactive: !Th,
            as: "button",
            type: "button",
            className: WB()("BedwarsShopTab", {
              BedwarsShopTabSelected: oh
            }),
            "aria-label": xh ? void 0 : Wh,
            title: xh ? void 0 : Wh,
            "aria-pressed": oh,
            disabled: Th,
            "data-pad-tab": !0,
            "data-pad-selected": oh ? "true" : void 0,
            "data-pad-default-focus": oh && (0, nv.h)(Rh) || void 0,
            onClick: () => {
              kh(Rh)
            },
            children: [(0, Vb.jsx)(Mh.b, {
              name: null === nh ? null !== (Zh = YR.get(Rh)) && void 0 !== Zh ? Zh : "list" : iR[nh]
            }), xh && (0, Vb.jsx)("span", {
              className: "BedwarsShopTabName",
              children: Wh
            }), (0, ZR.A)(nh) && !oh && Oh && (0, Vb.jsx)(Vv.c, {
              gold: !0,
              top: "3px",
              right: "3px"
            })]
          }, Rh)
        })), Zh && (0, Vb.jsx)(HB.c, {
          level: 3,
          surface: "raised",
          interactive: !Zh.disabled,
          as: "button",
          type: "button",
          className: WB()("BedwarsShopTab", {
            "BedwarsShopTabSelected BedwarsShopTabDone": Zh.editing
          }),
          "aria-label": oh(Zh.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          title: oh(Zh.editing ? "bedwarsShop:done" : "bedwarsShop:editQuickBuy"),
          "aria-pressed": Zh.editing,
          disabled: Zh.disabled,
          onClick: Zh.toggle,
          children: (0, Vb.jsx)(Mh.b, {
            name: Zh.editing ? "check" : "pen"
          })
        }), nh && (0, Vb.jsx)(HB.c, {
          level: 3,
          surface: "raised",
          interactive: !0,
          as: "button",
          type: "button",
          className: "BedwarsShopTab",
          "aria-label": oh("lobbyManageEntry:manageLobby"),
          title: oh("lobbyManageEntry:manageLobby"),
          onClick: nh,
          "data-pad-destructive": !0,
          children: (0, Vb.jsx)(Mh.b, {
            name: "users-gear"
          })
        })]
      })
    }

    function LR(hh) {
      var bh;
      const Bh = function(hh) {
          var bh;
          const Bh = (0, ZR.i)(hh).find((hh => {
              let {
                tab: bh
              } = hh;
              return "quickBuy" === bh
            })),
            xh = Bh && (null === (bh = hh[Bh.categoryKey].bedwars) || void 0 === bh ? void 0 : bh.quickBuy);
          return Bh && xh ? {
            categoryKey: Bh.categoryKey,
            ...xh
          } : null
        }(hh),
        [Vh, kh] = (0, xh.useState)(null),
        Oh = (0, xh.useRef)(Vh);
      Oh.current = Vh;
      const vh = null === Bh || void 0 === Bh ? void 0 : Bh.pins,
        Zh = (0, xh.useRef)(vh);
      Zh.current = vh;
      const [Rh, oh] = (0, xh.useState)(null), Wh = () => {
        var hh;
        const bh = Oh.current;
        if (!bh) return null;
        const Bh = null !== (hh = Zh.current) && void 0 !== hh ? hh : bh.from;
        return nR(bh.pins, bh.from) || nR(bh.pins, Bh) ? null : (nh.gameBridge.send("saveBedwarsQuickBuy", {
          pins: bh.pins
        }), Bh)
      }, Th = () => {
        const hh = Wh();
        hh && oh(hh), kh(null)
      }, Hh = null !== Bh;
      (0, xh.useEffect)((() => {
        !Hh && Oh.current && Th()
      }), [Hh]), (0, xh.useEffect)((() => () => {
        Wh()
      }), []);
      const th = null !== Rh && void 0 !== vh && nR(vh, Rh);
      return Rh && !th && oh(null), {
        editable: Bh,
        saving: th,
        draft: null !== (bh = null === Vh || void 0 === Vh ? void 0 : Vh.pins) && void 0 !== bh ? bh : null,
        setDraft: hh => {
          kh((bh => bh && {
            from: bh.from,
            pins: hh
          }))
        },
        start: () => {
          Bh && kh({
            from: Bh.pins,
            pins: [...Bh.pins]
          })
        },
        finish: Th
      }
    }

    function pR(hh) {
      let {
        scrollerRef: bh
      } = hh;
      const Bh = (0, xh.useRef)(null),
        Vh = (0, xh.useRef)(null);
      (0, xh.useEffect)((() => {
        const hh = bh.current,
          xh = Bh.current,
          kh = Vh.current;
        if (!hh || !xh || !kh) return;
        const Oh = () => {
          const bh = hh.clientHeight / Math.max(1, hh.scrollHeight);
          xh.classList.toggle("BedwarsShopScrollbarIdle", hh.scrollHeight - hh.clientHeight <= 1);
          const Bh = Math.max(28, Math.round(xh.clientHeight * Math.min(1, bh))),
            Vh = Math.max(1, hh.scrollHeight - hh.clientHeight);
          kh.style.height = `${Bh}px`, kh.style.transform = `translateY(${Math.round((xh.clientHeight-Bh)*hh.scrollTop/Vh)}px)`
        };
        Oh(), hh.addEventListener("scroll", Oh, {
          passive: !0
        });
        const vh = new ResizeObserver(Oh);
        return vh.observe(hh), hh.firstElementChild && vh.observe(hh.firstElementChild), () => {
          hh.removeEventListener("scroll", Oh), vh.disconnect()
        }
      }), [bh]);
      return (0, Vb.jsx)("div", {
        ref: Bh,
        className: "BedwarsShopScrollbar",
        onPointerDown: hh => {
          const Bh = bh.current,
            xh = Vh.current;
          if (!Bh || !xh || hh.target !== hh.currentTarget) return;
          const kh = hh.clientY < xh.getBoundingClientRect().top;
          Bh.scrollBy({
            top: (kh ? -1 : 1) * Bh.clientHeight * .8,
            behavior: "smooth"
          })
        },
        "aria-hidden": !0,
        children: (0, Vb.jsx)(HB.c, {
          level: 2,
          surface: "control",
          ref: Vh,
          className: "BedwarsShopScrollbarThumb",
          onPointerDown: hh => {
            const xh = bh.current,
              kh = Bh.current,
              Oh = Vh.current;
            if (!xh || !kh || !Oh) return;
            hh.preventDefault(), hh.stopPropagation(), Oh.setPointerCapture(hh.pointerId);
            const vh = hh.clientY,
              Zh = xh.scrollTop,
              Rh = (xh.scrollHeight - xh.clientHeight) / Math.max(1, kh.clientHeight - Oh.offsetHeight),
              nh = hh => {
                xh.scrollTop = Zh + (hh.clientY - vh) * Rh
              },
              oh = () => {
                Oh.removeEventListener("pointermove", nh), Oh.removeEventListener("pointerup", oh), Oh.removeEventListener("pointercancel", oh)
              };
            Oh.addEventListener("pointermove", nh), Oh.addEventListener("pointerup", oh), Oh.addEventListener("pointercancel", oh)
          }
        })
      })
    }
    var dR = Bh(10503),
      IR = Bh(5308),
      JR = Bh(39822);

    function SR(hh) {
      let {
        currencyAmounts: bh,
        fx: Bh,
        onFxEnd: xh
      } = hh;
      return (0, Vb.jsx)("div", {
        className: "BedwarsShopWallet",
        children: bh && aR(Object.keys(bh)).map((hh => {
          const Vh = bh[hh];
          return Vh.hidden ? null : (0, Vb.jsx)(NR, {
            currency: hh,
            info: Vh,
            fx: Bh.filter((bh => bh.currency === hh)),
            onFxEnd: xh
          }, hh)
        }))
      })
    }

    function aR(hh) {
      const bh = hh => {
        const bh = JR.e.indexOf(hh);
        return -1 === bh ? JR.e.length : bh
      };
      return [...hh].sort(((hh, Bh) => bh(hh) - bh(Bh)))
    }

    function NR(hh) {
      var bh;
      let {
        currency: Bh,
        info: Vh,
        fx: kh,
        onFxEnd: Oh
      } = hh;
      const vh = (0, xh.useRef)(null),
        Zh = (0, xh.useRef)(null);
      (0, IR.l)(Bh, Zh);
      const Rh = (0, IR.o)(Bh, Vh.amount),
        nh = null === (bh = kh.findLast((hh => null === hh.amount))) || void 0 === bh ? void 0 : bh.id;
      return (0, xh.useEffect)((() => {
        var hh;
        void 0 !== nh && (null === (hh = vh.current) || void 0 === hh || hh.animate([{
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
      }), [nh]), (0, Vb.jsxs)(HB.c, {
        level: 2,
        surface: "sunken",
        as: "span",
        ref: vh,
        className: WB()("BedwarsShopChip", {
          BedwarsShopChipEmpty: 0 === Rh
        }),
        title: Bh,
        children: [(0, Vb.jsx)(PZ, {
          currency: Vh,
          className: "BedwarsShopChipIcon",
          iconRef: Zh
        }), (0, Vb.jsx)("b", {
          children: (0, dR.d)(Rh, 4)
        }), kh.map((hh => (0, Vb.jsx)("i", {
          className: null === hh.amount ? "BedwarsShopChipPulse" : "BedwarsShopSpend",
          onAnimationEnd: () => {
            Oh(hh.id)
          },
          children: null !== hh.amount && `-${hh.amount}`
        }, hh.id)))]
      })
    }
    const gR = ".BedwarsShopWallet, .BedwarsQuickBuyEditBar";
    const FR = ["BedwarsShopHost", "ShopBodyBedwars", "EverythingMenuBannerDiv", "EverythingMenuBody"];
    let sR = !1;

    function qR() {
      return !sR
    }
    const zR = ["upgrades", "luckyUpgrades"],
      cR = ["Digit1", "Digit2", "Digit3", "Digit4", "Digit5", "Digit6", "Digit7", "Digit8", "Digit9"];

    function DR(hh) {
      var bh, Bh, Vh;
      const {
        shopInfo: kh,
        selectedCategoryKey: Oh,
        selectCategory: vh,
        canAfford: Zh,
        currencyAmounts: nh,
        awaitingPurchase: oh,
        message: Wh,
        renderCategoryRows: Hh,
        manageLobby: th
      } = hh, {
        t: fh
      } = (0, Rh.D)(), {
        isTouchScreen: Xh
      } = (0, Th.m)(["isTouchScreen"]), Kh = !0 === (null === (bh = (0, oR.e)()) || void 0 === bh ? void 0 : bh.goldDot), mh = (0, xh.useContext)(OR), wh = (0, yx.k)(ZR.e), lh = (0, ZR.b)(kh, wh), Ch = (0, ZR.E)(kh, lh), ih = (0, ZR.S)(kh, lh, wh), Yh = (0, xh.useRef)(null), Qh = (0, xh.useRef)(null), Lh = (0, xh.useRef)(null), ph = (0, xh.useRef)(0), [dh, Ih] = (0, xh.useState)(null), [Jh, Sh] = (0, xh.useState)([]), [ah, Nh] = (0, xh.useState)([]), gh = LR(kh), Fh = gh.draft, sh = (0, ZR.i)(kh), qh = (0, xh.useRef)(null), zh = sh.map((hh => {
        var bh;
        let {
          categoryKey: Bh,
          tab: xh
        } = hh;
        return fh(null === xh ? null !== (bh = kh[Bh].customTitle) && void 0 !== bh ? bh : Bh : `bedwarsShop:${xh}`)
      })), ch = [...zh, th && "manageLobby", gh.editable && "editQuickBuy", Fh && "editing"].join(), Dh = function(hh, bh) {
        const [Bh, Vh] = (0, xh.useState)(""), [kh, Oh] = (0, xh.useState)("measureIcons"), vh = (0, xh.useRef)(0), [Zh, Rh] = (0, xh.useState)(""), nh = `${Bh}|${bh}`, oh = (0, xh.useRef)(null);
        return (0, xh.useLayoutEffect)((() => {
          const bh = hh.current;
          if (!bh) return;
          const Bh = new ResizeObserver((() => {
            var hh, Bh;
            const xh = bh.querySelector(gR);
            Vh(`${bh.offsetWidth}:${null!==(hh=null===xh||void 0===xh?void 0:xh.offsetWidth)&&void 0!==hh?hh:0}x${null!==(Bh=null===xh||void 0===xh?void 0:xh.offsetHeight)&&void 0!==Bh?Bh:0}`)
          }));
          return Bh.observe(bh), oh.current = Bh, () => {
            Bh.disconnect(), oh.current = null
          }
        }), [hh]), (0, xh.useLayoutEffect)((() => {
          var bh;
          const Bh = oh.current,
            xh = null === (bh = hh.current) || void 0 === bh ? void 0 : bh.querySelector(gR);
          if (Bh && xh) return Bh.observe(xh), () => {
            Bh.unobserve(xh)
          }
        }), [hh, bh]), (0, xh.useLayoutEffect)((() => {
          Oh("measureIcons")
        }), [Bh, bh]), (0, xh.useLayoutEffect)((() => {
          const bh = hh.current;
          if (bh && 0 !== bh.offsetWidth)
            if ("measureIcons" === kh) vh.current = bh.offsetHeight, Oh("measureNames");
            else if ("measureNames" === kh) {
            Rh(nh);
            const hh = bh.querySelector(".BedwarsShopTabs"),
              Bh = bh.getBoundingClientRect().right - parseFloat(getComputedStyle(bh).paddingRight),
              xh = bh.scrollWidth > bh.clientWidth + 1 || null !== hh && hh.getBoundingClientRect().right > Bh + 1;
            Oh(bh.offsetHeight > vh.current || xh ? "icons" : "names")
          }
        }), [kh, Bh, hh, nh]), {
          named: "names" === kh || "measureNames" === kh,
          settled: ("names" === kh || "icons" === kh) && Zh === nh
        }
      }(qh, ch), jh = function(hh, bh, Bh, Vh, kh) {
        const [Oh, vh] = (0, xh.useState)(""), [Zh, Rh] = (0, xh.useState)(!1);
        return (0, xh.useLayoutEffect)((() => {
          const bh = hh.current;
          if (!bh) return;
          const Bh = new ResizeObserver((() => {
            vh(`${bh.offsetWidth}x${bh.offsetHeight}`)
          }));
          return Bh.observe(bh), () => {
            Bh.disconnect()
          }
        }), [hh]), (0, xh.useLayoutEffect)((() => {
          Rh(!1)
        }), [Oh, Vh]), (0, xh.useLayoutEffect)((() => {
          const hh = bh.current,
            xh = Bh.current;
          !Zh && kh && hh && xh && hh.offsetHeight > 0 && xh.offsetHeight > hh.offsetHeight + 1 && Rh(!0)
        }), [bh, Bh, Zh, kh, Oh, Vh]), Zh
      }(Yh, Qh, Lh, `${ih}|${ch}`, Dh.settled), eh = null === (Bh = sh.find((hh => hh.categoryKey === Oh))) || void 0 === Bh ? void 0 : Bh.tab, Gh = (0, ZR.v)(null !== eh && void 0 !== eh ? eh : null), yh = kh[Oh].items, Ph = (0, ZR.l)(yh), rh = (0, ZR.K)(yh), Uh = (0, ZR.R)(kh, Oh, wh), Ah = hh => Zh(hh, (0, AO.c)(hh, null)), Mh = hh => hh.currency ? null === nh || void 0 === nh ? void 0 : nh[hh.currency] : void 0, Eh = (0, xh.useRef)({
        props: hh,
        items: yh,
        selectedTab: eh
      });
      Eh.current = {
        props: hh,
        items: yh,
        selectedTab: eh
      }, (0, xh.useEffect)((() => {
        var hh;
        null === (hh = Qh.current) || void 0 === hh || hh.scrollTo({
          top: 0
        }), Ih(null)
      }), [Oh]), (0, vR.e)((hh => !Xh && cR.includes(hh.code) && !hh.ctrlKey && !hh.altKey && !hh.metaKey && !(0, VR.isTypingInInput)()), (hh => {
        if (hh.stopPropagation(), !hh.repeat) {
          var bh;
          const Bh = null === (bh = Qh.current) || void 0 === bh ? void 0 : bh.querySelector(`.BedwarsTile[data-key-code="${hh.code}"]`);
          (0, kR.f)((() => {
            null === Bh || void 0 === Bh || Bh.click()
          }))
        }
      }));
      const uh = hh => {
          Sh((bh => [...bh, hh]))
        },
        hb = {
          attempt: (hh, bh, Bh) => {
            const {
              props: xh,
              items: Vh,
              selectedTab: kh
            } = Eh.current, Oh = Vh[hh];
            if (!Oh) return !1;
            if (Bh && xh.awaitingPurchase) return !0;
            const vh = (0, AO.c)(Oh, null),
              Zh = (0, ZR.N)(Oh, xh.canAfford(Oh, vh));
            if ("buy" !== Zh) return bh.animate([{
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
            }), "short" === Zh && Oh.currency && uh({
              id: ph.current++,
              currency: Oh.currency,
              amount: null
            }), !1;
            xh.buy(hh, Oh), bh.animate([{
              filter: "brightness(1.7)"
            }, {
              filter: "brightness(1)"
            }], {
              duration: 450
            }), Oh.currency && vh > 0 && uh({
              id: ph.current++,
              currency: Oh.currency,
              amount: vh
            });
            const Rh = bh.querySelector(".BedwarsTileArtBox");
            if (Rh && kh && !zR.includes(kh)) {
              const hh = Rh.getBoundingClientRect(),
                bh = {
                  id: ph.current++,
                  item: Oh,
                  left: hh.left,
                  top: hh.top,
                  size: hh.width,
                  drop: window.innerHeight - hh.top
                };
              Nh((hh => [...hh, bh]))
            }
            return !0
          },
          showTip: (hh, bh) => {
            if (null === hh || null === bh) return void Ih(null);
            const Bh = bh.getBoundingClientRect();
            Ih({
              itemKey: hh,
              left: Bh.left + Bh.width / 2,
              top: Bh.top,
              bottom: Bh.bottom
            })
          }
        },
        bb = (hh, bh, Bh) => {
          var xh;
          const Vh = yh[bh];
          return (0, Vb.jsx)(KR, {
            itemKey: bh,
            keyCode: null !== (xh = cR[Bh]) && void 0 !== xh ? xh : null,
            touch: Xh,
            item: Vh,
            state: (0, ZR.N)(Vh, Ah(Vh)),
            currency: Mh(Vh),
            waiting: oh,
            actions: hb
          }, hh)
        },
        Bb = gh.editable,
        xb = Bb && {
          editing: null !== Fh,
          disabled: gh.saving,
          toggle: () => {
            null === Fh ? gh.start() : gh.finish(), vh(Bb.categoryKey)
          }
        },
        kb = dh ? yh[dh.itemKey] : void 0;
      ! function(hh, bh) {
        const Bh = (0, xh.useRef)(hh);
        Bh.current = hh, (0, xh.useEffect)((() => {
          const hh = () => {
            sR = Bh.current, bh(null)
          };
          return window.addEventListener("pointerdown", hh, {
            capture: !0
          }), () => {
            window.removeEventListener("pointerdown", hh, {
              capture: !0
            }), sR = !1
          }
        }), [bh])
      }(void 0 !== kb, Ih);
      const Ob = {
        "--bwRows": Ch,
        "--bwCols": lh.columns,
        "--bwTileMinW": `${lh.minTileWidth}px`,
        "--bwRepeat": "250ms"
      };
      return (0, Vb.jsxs)("div", {
        ref: Yh,
        className: WB()("BedwarsShopHost", {
          BedwarsShopTouch: Xh,
          BedwarsShopScrolls: jh,
          BedwarsShopFullTiles: lh.fullTiles
        }),
        style: Ob,
        children: [(0, Vb.jsxs)(HB.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: WB()("BedwarsShop", {
            BedwarsShopEditing: Fh
          }),
          children: [(0, Vb.jsxs)("header", {
            ref: qh,
            className: "BedwarsShopHead",
            children: [(0, Vb.jsx)(QR, {
              tabs: sh,
              labels: zh,
              named: Dh.named,
              selectedCategoryKey: Oh,
              selectCategory: vh,
              traderDot: Kh,
              disabled: hh => {
                let {
                  categoryKey: bh,
                  tab: Bh
                } = hh;
                return null !== Fh && ! function(hh, bh) {
                  return "quickBuy" === hh || Object.values(bh).some((hh => {
                    var bh;
                    return void 0 !== (null === (bh = hh.bedwars) || void 0 === bh ? void 0 : bh.pin)
                  }))
                }(Bh, kh[bh].items)
              },
              editKey: xb,
              manageLobby: th
            }), Fh && Bb && xb && (0, Vb.jsx)(WR, {
              count: Fh.length,
              max: Bb.maxPins,
              canReset: !nR(Fh, Bb.defaults),
              onReset: () => {
                gh.setDraft([...Bb.defaults])
              },
              onDone: xb.toggle
            }), !Fh && (0, Vb.jsx)(SR, {
              currencyAmounts: nh,
              fx: Jh,
              onFxEnd: hh => {
                Sh((bh => bh.filter((bh => bh.id !== hh))))
              }
            }), (0, Vb.jsx)("div", {
              ref: mh,
              className: "BedwarsShopClose"
            })]
          }), (0, Vb.jsxs)(HB.c, {
            level: 2,
            surface: "sunken",
            className: "BedwarsShopMain",
            style: {
              "--bwWellH": ih
            },
            children: [(0, Vb.jsx)("div", {
              ref: Lh,
              className: "BedwarsShopRuler",
              "aria-hidden": !0
            }), (0, Vb.jsx)("div", {
              ref: Qh,
              className: "BedwarsShopWell",
              "data-pad-initial-area": !0,
              "data-pad-tab-panel": !0,
              onScroll: () => {
                Ih(null)
              },
              children: (0, Vb.jsxs)("div", {
                className: WB()("BedwarsShopWellInner", {
                  BedwarsShopWellChipIn: (0, ZR.q)(yh)
                }),
                children: [Gh && (0, Vb.jsx)("div", {
                  className: "BedwarsShopRows",
                  children: Hh()
                }), Ph.length > 0 && (0, Vb.jsx)("div", {
                  className: "BedwarsShopBoard",
                  style: {
                    "--bwStats": Ph.length
                  },
                  children: Ph.map(((hh, bh) => {
                    let {
                      stat: Bh,
                      itemKey: xh
                    } = hh;
                    return bb(Bh, xh, bh)
                  }))
                }), Fh && Bb && !Gh && (0, Vb.jsx)(lR, {
                  shopInfo: kh,
                  categoryKey: Oh,
                  editable: Bb,
                  draft: Fh,
                  setDraft: gh.setDraft,
                  touch: Xh,
                  tileStateOf: hh => (0, ZR.N)(hh, Ah(hh)),
                  currencyOf: Mh,
                  keyCodes: cR
                }, Oh), !Fh && !Gh && (0, Vb.jsx)("div", {
                  className: WB()("BedwarsShopGrid", {
                    BedwarsShopGridTransposed: null !== Uh
                  }),
                  style: null === Uh ? void 0 : {
                    "--bwGridRows": Uh
                  },
                  children: rh.map(((hh, bh) => bb(hh, hh, Ph.length + bh)))
                })]
              })
            }), (0, Vb.jsx)(pR, {
              scrollerRef: Qh
            })]
          }), Wh]
        }), dh && kb && (0, Vb.jsxs)(HB.c, {
          level: 3,
          surface: "page",
          className: WB()("BedwarsShopTip", {
            BedwarsShopTipBelow: dh.top < 120
          }),
          style: {
            "--bwTipX": `${dh.left}px`,
            top: dh.top < 120 ? dh.bottom : dh.top
          },
          children: [(0, Vb.jsx)("b", {
            children: (0, Vb.jsx)(Ov.c, {
              text: null !== (Vh = kb.customTitle) && void 0 !== Vh ? Vh : dh.itemKey
            })
          }), (0, Vb.jsx)(Ov.c, {
            text: kb.description
          })]
        }), ah.map((hh => (0, Vb.jsx)("span", {
          className: "BedwarsShopFlyer",
          style: {
            left: hh.left,
            top: hh.top,
            width: hh.size,
            height: hh.size,
            "--bwDrop": `${hh.drop}px`
          },
          onAnimationEnd: () => {
            Nh((bh => bh.filter((bh => bh.id !== hh.id))))
          },
          children: hh.item.image && (0, Vb.jsx)(Bv, {
            item: hh.item
          })
        }, hh.id)))]
      })
    }

    function jR(hh) {
      let {
        currency: bh,
        info: Bh,
        smaller: Vh,
        show: kh
      } = hh;
      const Oh = (0, xh.useRef)(null);
      (0, IR.l)(bh, Oh, kh);
      const vh = (0, IR.o)(bh, Bh.amount);
      return (0, Vb.jsxs)("div", {
        className: WB()("ShopCurrencyDiv", {
          SmallText: Vh
        }),
        children: [(0, Vb.jsxs)("div", {
          className: "ShopCurrencyDetails",
          children: [(0, Vb.jsx)("div", {
            ref: Oh,
            className: "ShopCurrencyAmtIcon",
            style: {
              color: Bh.iconColour
            },
            children: (0, Vb.jsx)(yZ, {
              iconName: Bh.icon
            })
          }), "\xa0", (0, dR.d)(vh, 6)]
        }), void 0 !== Bh.subtext && Bh.subtext.length > 0 && (0, Vb.jsx)("div", {
          className: "ShopCurrencySubtext",
          children: (0, Vb.jsx)(Ov.c, {
            text: Bh.subtext
          })
        })]
      })
    }
    class eR {
      constructor(hh) {
        this.info = hh
      }
      static fromShopInfo(hh) {
        const bh = {};
        for (const Bh in hh) {
          const xh = !0 === hh[Bh].redDot && !0 !== hh[Bh].forceRemoveRedDot;
          bh[Bh] = {
            redDot: xh,
            items: {}
          };
          for (const Vh in hh[Bh].items) {
            const xh = hh[Bh].items[Vh],
              kh = !0 === xh.redDot && !0 !== xh.forceRemoveRedDot;
            bh[Bh].items[Vh] = {
              redDot: kh
            }
          }
        }
        return new eR(bh)
      }
      anyCategoryHasRedDots() {
        for (const hh in this.info)
          if (this.categoryHasRedDot(hh)) return !0;
        return !1
      }
      doesCategoryExist(hh) {
        return !(0, Kh.K)(this.info[hh])
      }
      categoryHasRedDot(hh) {
        return !0 === this.info[hh].redDot
      }
      updateCategoryRedDot(hh, bh) {
        this.info[hh].redDot = bh
      }
      doesItemExist(hh, bh) {
        return this.doesCategoryExist(hh) && !(0, Kh.K)(this.info[hh].items[bh])
      }
      itemHasRedDot(hh, bh) {
        return !0 === this.info[hh].items[bh].redDot
      }
      updateItemRedDot(hh, bh, Bh) {
        this.info[hh].items[bh].redDot = Bh
      }
      shallowCopy() {
        return new eR(this.info)
      }
    }

    function GR(hh, bh) {
      return `${hh}\x1f${bh}`
    }

    function yR(hh, bh, Bh) {
      const xh = eR.fromShopInfo(hh);
      for (const vh in hh) {
        var Vh;
        if (Bh.doesCategoryExist(vh)) {
          (null === (Vh = bh[vh]) || void 0 === Vh ? void 0 : Vh.redDot) === hh[vh].redDot && xh.updateCategoryRedDot(vh, Bh.categoryHasRedDot(vh));
          for (const Vh in hh[vh].items) {
            var kh, Oh;
            Bh.doesItemExist(vh, Vh) && ((null === (kh = bh[vh]) || void 0 === kh || null === (Oh = kh.items[Vh]) || void 0 === Oh ? void 0 : Oh.redDot) === hh[vh].items[Vh].redDot && xh.updateItemRedDot(vh, Vh, Bh.itemHasRedDot(vh, Vh)))
          }
        }
      }
      return xh
    }

    function PR(hh, bh, Bh, xh, Vh) {
      if (null !== bh && !xh) return bh;
      if (null === Bh || !hh[Bh] || Vh && !xh) {
        const bh = (0, ZR.n)(hh);
        return bh.length > 0 ? bh[0] : null
      }
      return Bh
    }

    function rR(hh, bh, Bh) {
      if ((0, Kh.K)(hh) || 0 === Object.keys(hh).length) return {
        shopInfo: {},
        redDotInfo: eR.fromShopInfo({}),
        selectedCategoryKey: null
      };
      const {
        shopInfo: xh,
        autoSelectCategory: Vh
      } = function(hh) {
        const bh = mh.siteUsedData[mh.siteUsed].adConfig.showRewardedAds,
          Bh = {};
        let xh = null;
        for (const Vh in hh) {
          const kh = hh[Vh],
            Oh = {};
          let vh = !1;
          for (const hh in kh.items) {
            const Bh = kh.items[hh];
            (0, AO.i)(Bh, bh) && (Oh[hh] = Bh, vh = !0)
          }
          vh && (Bh[Vh] = {
            ...kh,
            items: Oh
          }, !0 === kh.autoSelectCategory && (xh = Vh))
        }
        return {
          shopInfo: Bh,
          autoSelectCategory: xh
        }
      }(hh);
      return {
        shopInfo: xh,
        redDotInfo: yR(xh, bh.shopInfo, bh.redDotInfo),
        selectedCategoryKey: PR(xh, Vh, bh.selectedCategoryKey, Bh, (0, ZR.r)(xh) && !(0, ZR.r)(bh.shopInfo))
      }
    }

    function UR(hh, bh, Bh, xh, Vh) {
      const kh = {},
        Oh = (hh, bh, Oh, vh) => {
          var Zh, Rh;
          const nh = GR(hh, bh),
            oh = null !== (Zh = Bh[nh]) && void 0 !== Zh ? Zh : Bh[bh];
          if (null !== (Rh = vh.userInput) && void 0 !== Rh && Rh.type) switch (vh.userInput.type) {
            case "dropdown": {
              var Wh;
              const hh = !oh || !vh.userInput.dropdownOptions.some((hh => (0, AO.f)(hh) === oh)),
                bh = vh.userInput.shouldResetSelectionOnOptionsChange && ("dropdown" !== (null === Oh || void 0 === Oh || null === (Wh = Oh.userInput) || void 0 === Wh ? void 0 : Wh.type) || JSON.stringify(Oh.userInput.dropdownOptions) !== JSON.stringify(vh.userInput.dropdownOptions)),
                Bh = vh.userInput,
                xh = !(0, Kh.K)(Bh.initialValue) && Bh.dropdownOptions.some((hh => (0, AO.f)(hh) === Bh.initialValue));
              var Th;
              if (hh || bh)
                if (xh) kh[nh] = null !== (Th = vh.userInput.initialValue) && void 0 !== Th ? Th : null;
                else vh.userInput.dropdownOptions.length > 0 ? kh[nh] = (0, AO.f)(vh.userInput.dropdownOptions[0]) : kh[nh] = null;
              else kh[nh] = oh;
              return
            }
            case "text":
            case "number":
              var Hh, th, fh;
              if ((null === Oh || void 0 === Oh ? void 0 : Oh.userInput) !== vh.userInput) kh[nh] = null !== (Hh = null !== (th = vh.userInput.initialValue) && void 0 !== th ? th : oh) && void 0 !== Hh ? Hh : "";
              else kh[nh] = null !== (fh = null !== oh && void 0 !== oh ? oh : vh.userInput.initialValue) && void 0 !== fh ? fh : "";
              return;
            case "color":
              var Xh, mh, wh;
              if ((null === Oh || void 0 === Oh ? void 0 : Oh.userInput) !== vh.userInput) kh[nh] = null !== (Xh = null !== (mh = vh.userInput.initialValue) && void 0 !== mh ? mh : oh) && void 0 !== Xh ? Xh : "#000000";
              else kh[nh] = null !== (wh = null !== oh && void 0 !== oh ? oh : vh.userInput.initialValue) && void 0 !== wh ? wh : "#000000";
              return;
            case "player": {
              const hh = (0, AO.h)(xh, Vh, vh.userInput);
              return void(oh && hh.includes(oh) ? kh[nh] = oh : kh[nh] = hh.length > 0 ? hh[0] : null)
            }
          }
        };
      for (const Zh in hh)
        for (const Bh in hh[Zh].items) {
          var vh;
          const xh = hh[Zh].items[Bh];
          Oh(Zh, Bh, null === (vh = bh[Zh]) || void 0 === vh ? void 0 : vh.items[Bh], xh)
        }
      return kh
    }
    var AR = Bh(913);
    const MR = (0, xh.memo)((function(hh) {
      let {
        show: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), Vh = (0, Rx.j)("players", bn), kh = (0, Rx.j)("players", Bn), Oh = (0, ov.d)(), [Zh, oh] = (0, xh.useState)({
        shopInfo: {},
        userInputsPerItem: {},
        redDotInfo: eR.fromShopInfo({}),
        currencyAmounts: {},
        selectedCategoryKey: null,
        onBoughtInfo: null,
        awaitingPurchase: !1
      }), Wh = (0, xh.useRef)(""), Th = (0, xh.useRef)(null), th = (0, xh.useRef)(0), Kh = (0, xh.useRef)(void 0), mh = (0, xh.useRef)(null), wh = (0, xh.useRef)(Zh), lh = (0, xh.useRef)(null), Ch = (0, xh.useRef)(!1), ih = Zh.redDotInfo.anyCategoryHasRedDots(), [Yh, Qh] = (0, xh.useState)(null), Lh = (0, xh.useRef)(!1);
      let ph = !1,
        dh = 0,
        Ih = 0;
      if (Zh.currencyAmounts) {
        for (const hh in Zh.currencyAmounts) {
          var Jh;
          const bh = Zh.currencyAmounts[hh];
          bh.hidden || (dh++, (null === (Jh = bh.subtext) || void 0 === Jh ? void 0 : Jh.length) > 0 && Ih++)
        }
        ph = dh + Ih > 4
      }(0, xh.useEffect)((() => {
        jx.i.OW("showShopIconRedDot", ih, !0)
      }), [ih]), (0, xh.useEffect)((() => {
        nh.gameBridge.send("setShopOpen", bh), bh || (clearTimeout(Kh.current), oh((hh => hh.awaitingPurchase ? {
          ...hh,
          awaitingPurchase: !1
        } : hh)))
      }), [bh]), (0, xh.useEffect)((() => () => {
        nh.gameBridge.send("setShopOpen", !1), clearTimeout(Kh.current)
      }), []), (0, xh.useEffect)((() => {
        var hh;
        wh.current = Zh, (0, oR.c)((null !== (hh = lh.current) && void 0 !== hh ? hh : Zh).shopInfo, Zh.currencyAmounts)
      }), [Zh]), (0, xh.useEffect)((() => {
        if (null === Yh) return;
        return (0, Rv.e)("pointerdown", (hh => {
          const bh = hh.target;
          null !== bh && void 0 !== bh && bh.closest(".ShopItem") || Qh(null)
        }))
      }), [Yh]);
      const Sh = hh => {
          oh((bh => ({
            ...bh,
            ...hh
          })))
        },
        ah = hh => {
          var bh;
          clearTimeout(null === (bh = Zh.onBoughtInfo) || void 0 === bh ? void 0 : bh.timeout);
          const Bh = setTimeout((() => {
            Sh({
              onBoughtInfo: null
            })
          }), Tv.b);
          Wh.current = hh, Sh({
            onBoughtInfo: {
              text: hh,
              timeout: Bh,
              categoryKey: Th.current
            }
          })
        },
        Nh = hh => {
          const bh = rR(hh, Zh, !0);
          return (0 === Object.keys(bh.shopInfo).length || Ch.current && !(0, ZR.r)(bh.shopInfo)) && Hh.f.closePage(Xh.o.SHOP), {
            ...bh,
            userInputsPerItem: UR(bh.shopInfo, Zh.shopInfo, Zh.userInputsPerItem, Vh, kh)
          }
        },
        gh = () => {
          var hh;
          return null !== (hh = lh.current) && void 0 !== hh ? hh : Zh
        },
        Fh = hh => {
          const bh = gh(),
            Bh = rR(hh, bh, !1);
          lh.current = Bh, qh(), (0, oR.c)(Bh.shopInfo, wh.current.currencyAmounts);
          const xh = Bh.redDotInfo.anyCategoryHasRedDots();
          xh !== bh.redDotInfo.anyCategoryHasRedDots() && jx.i.OW("showShopIconRedDot", xh, !0)
        },
        sh = () => {
          const hh = lh.current;
          null !== hh && (lh.current = null, oh((bh => {
            const Bh = UR(hh.shopInfo, bh.shopInfo, bh.userInputsPerItem, Vh, kh);
            return {
              ...bh,
              ...hh,
              userInputsPerItem: Bh
            }
          })))
        },
        {
          schedulePremount: qh,
          itemsToDraw: zh
        } = function(hh, bh) {
          const Bh = (0, xh.useRef)(null),
            Vh = (0, xh.useRef)(null),
            kh = (0, Rx.j)("connectedGame", (hh => hh.gameNameWithVariation)),
            Oh = (0, xh.useRef)(kh),
            vh = (0, xh.useRef)(0),
            [Zh, Rh] = (0, xh.useState)(null),
            nh = (0, xh.useRef)(null);
          var oh;
          Oh.current !== kh && (Oh.current = kh, vh.current++, Bh.current = null, null === (oh = nh.current) || void 0 === oh || oh.call(nh), nh.current = null);
          const Wh = Zh === vh.current;
          return (0, xh.useEffect)((() => () => {
            var hh;
            null === (hh = nh.current) || void 0 === hh || hh.call(nh)
          }), []), (0, xh.useEffect)((() => {
            const bh = Vh.current;
            if (hh || null === bh) return;
            (0, Ox.h)(bh), document.activeElement instanceof HTMLElement && bh.contains(document.activeElement) && document.activeElement.blur();
            const Bh = bh.closest(".ShopItemsWrapper");
            null !== Bh && (Bh.scrollTop = 0)
          }), [hh]), (0, xh.useLayoutEffect)((() => {
            Wh && bh()
          }), [Wh]), {
            schedulePremount: () => {
              if (Wh || null !== nh.current || !(0, AR.e)()) return;
              const hh = vh.current;
              nh.current = (0, AR.h)((() => {
                Rh(hh)
              }))
            },
            itemsToDraw: (bh, kh) => {
              if (null !== Bh.current && (!bh || !hh)) return Bh.current;
              if (!hh && (!bh || !Wh)) return null;
              const Oh = (0, xh.cloneElement)(kh(), {
                ref: Vh
              });
              return Bh.current = Oh, Oh
            }
          }
        }(bh, sh),
        ch = (hh, bh, Bh) => {
          const xh = Zh.selectedCategoryKey,
            Vh = GR(xh, hh),
            kh = null !== Bh && void 0 !== Bh ? Bh : Zh.userInputsPerItem[Vh],
            Oh = {
              categoryKey: xh,
              itemKey: hh,
              userInput: kh
            };
          if (Th.current = xh, bh.isRewardedAd) {
            if (Date.now() - th.current < 5e3) return;
            (0, jB.$)((() => {
              var Bh, xh, kh;
              console.log("bought rewarded ad");
              const vh = lh.current,
                Zh = (null !== vh && void 0 !== vh ? vh : wh.current).shopInfo,
                Rh = Oh.categoryKey ? null === (Bh = Zh[Oh.categoryKey]) || void 0 === Bh ? void 0 : Bh.items[hh] : null;
              if (!Rh || !Rh.isRewardedAd) return void console.warn("Shop item no longer valid or a rewarded ad, early out");
              if (!((null === (xh = bh.userInput) || void 0 === xh ? void 0 : xh.type) === (null === Rh || void 0 === Rh || null === (kh = Rh.userInput) || void 0 === kh ? void 0 : kh.type))) return void console.warn("Shop item input type changed, early out");
              const {
                shopInfo: oh,
                userInputsPerItem: Wh
              } = wh.current, Th = eh.current;
              Oh.userInput = (null === vh ? Wh : UR(vh.shopInfo, oh, Wh, Th.playerIds, Th.localPlayerId))[Vh], nh.gameBridge.send("buyShopItem", Oh), bh.onBoughtMessage && ah(bh.onBoughtMessage)
            })), th.current = Date.now()
          } else {
            nh.gameBridge.send("buyShopItem", Oh), Sh({
              awaitingPurchase: !0
            }), clearTimeout(Kh.current), Kh.current = setTimeout((() => {
              mh.current = null, Sh({
                awaitingPurchase: !1
              })
            }), 1e3);
            const hh = (0, AO.c)(bh, kh);
            if (mh.current = null, !isNaN(hh) && (0, Tv.h)(Zh.currencyAmounts, bh.currency)) {
              0 !== hh && (mh.current = {
                currency: bh.currency,
                amountBefore: Zh.currencyAmounts[bh.currency].amount
              });
              const Bh = {
                ...Zh.currencyAmounts
              };
              Bh[bh.currency].amount -= hh, Sh({
                currencyAmounts: Bh
              })
            }
            bh.onBoughtMessage && ah(bh.onBoughtMessage)
          }
        },
        Dh = (hh, bh) => {
          if (null === bh || !hh.shopInfo[bh]) return hh;
          let Bh = hh.redDotInfo;
          return Bh.categoryHasRedDot(bh) && (Bh.updateCategoryRedDot(bh, !1), Bh = Bh.shallowCopy()), {
            ...hh,
            selectedCategoryKey: bh,
            redDotInfo: Bh
          }
        },
        jh = hh => {
          sh(), oh((bh => Dh(bh, hh)))
        };
      (0, fh.h)(nv.l, (() => {
        sh(), oh((hh => {
          const bh = (0, nv.p)((0, ZR.n)(hh.shopInfo), hh.selectedCategoryKey, (bh => (0, nv.i)(hh.shopInfo[bh].items)));
          return bh === hh.selectedCategoryKey ? hh : Dh(hh, bh)
        }))
      })), (0, fh.h)("showShopFromServer", (hh => {
        let {
          toggle: Bh,
          Wh: xh
        } = hh;
        const Vh = 0 !== Object.keys(gh().shopInfo).length;
        xh && jh(xh), !Vh || Bh && bh ? Hh.f.closePage(Xh.o.SHOP) : Hh.f.openPage(Xh.o.SHOP)
      })), (0, fh.h)(Tv.j, (hh => {
        jh(hh), Hh.f.openPage(Xh.o.SHOP)
      })), (0, fh.h)("closeShopOnDamaged", (() => {
        bh && Hh.f.close()
      })), (0, fh.h)("overShopInfo", (hh => {
        ah(hh)
      })), (0, vh.g)("currencyAmounts", (hh => {
        var bh;
        const Bh = mh.current;
        Bh && (null === hh || void 0 === hh || null === (bh = hh[Bh.currency]) || void 0 === bh ? void 0 : bh.amount) === Bh.amountBefore ? Sh({
          currencyAmounts: hh
        }) : (mh.current = null, Sh({
          currencyAmounts: hh,
          awaitingPurchase: !1
        }))
      })), (0, vh.g)("shopInfo", (hh => {
        bh ? Sh({
          ...Nh(hh),
          awaitingPurchase: !1
        }) : Fh(hh)
      })), (0, xh.useLayoutEffect)((() => {
        bh && (Ch.current = (0, ZR.r)(gh().shopInfo), sh())
      }), [bh]);
      const eh = (0, xh.useRef)({
        playerIds: Vh,
        localPlayerId: kh
      });
      (0, xh.useEffect)((() => {
        eh.current.playerIds === Vh && eh.current.localPlayerId === kh || (eh.current = {
          playerIds: Vh,
          localPlayerId: kh
        }, bh ? oh((hh => {
          const bh = Nh(hh.shopInfo);
          return {
            ...hh,
            ...bh
          }
        })) : Fh(gh().shopInfo))
      }), [Vh, kh]);
      const Gh = Zh.selectedCategoryKey,
        yh = (0, mZ.f)(),
        Ph = (hh, bh) => (0, Tv.f)(Zh.currencyAmounts, hh, bh),
        rh = (hh, bh) => {
          var Bh, xh, Vh;
          const kh = GR(Gh, hh),
            Oh = Zh.shopInfo[Gh].items[hh],
            vh = yh ? Oh : function(hh) {
              var bh, Bh, xh, Vh, kh;
              const Oh = hh.ifHyperRankUnsold;
              if (!Oh) return hh;
              return {
                ...hh,
                canBuy: null !== (bh = Oh.canBuy) && void 0 !== bh ? bh : hh.canBuy,
                buyButtonText: null !== (Bh = Oh.buyButtonText) && void 0 !== Bh ? Bh : hh.buyButtonText,
                customTitle: null !== (xh = Oh.customTitle) && void 0 !== xh ? xh : hh.customTitle,
                description: null !== (Vh = Oh.description) && void 0 !== Vh ? Vh : hh.description,
                hidden: null !== (kh = Oh.hidden) && void 0 !== kh ? kh : hh.hidden
              }
            }(Oh);
          if (vh.hidden) return null;
          const Rh = Zh.userInputsPerItem[kh],
            nh = (0, AO.c)(vh, Rh),
            oh = Ph(vh, nh),
            Wh = vh.enchant,
            Th = Wh ? (0, Yb.gb)(null !== (Bh = vh.customTitle) && void 0 !== Bh ? Bh : hh, {
              colour: Yb.bb[Wh.tier]
            }) : null !== (xh = vh.customTitle) && void 0 !== xh ? xh : hh,
            Hh = bh => {
              const Bh = null !== bh && void 0 !== bh ? bh : Rh,
                xh = void 0 !== bh ? (0, AO.c)(vh, bh) : nh;
              Ph(vh, xh) && null !== Bh && ch(hh, vh, bh);
              let Vh = Zh.redDotInfo;
              Vh.itemHasRedDot(Gh, hh) && (Vh.updateItemRedDot(Gh, hh, !1), Vh = Vh.shallowCopy()), Sh({
                redDotInfo: Vh
              })
            };
          return vh.hyperRankOffer && !vh.userInput ? (0, Vb.jsx)(vv.b, {
            title: Th,
            buttonText: vh.buyButtonText,
            onClick: () => {
              Hh()
            }
          }, kh) : (0, Vb.jsxs)(HB.c, {
            level: 3,
            size: "medium",
            interactive: !vh.userInput && oh,
            className: WB()("ShopItem", {
              ShopItemNoInput: !vh.userInput,
              ShopItemNoInputCanBuy: !vh.userInput && oh,
              ShopItemNoInputSelected: vh.isSelected,
              ShopItemEnchant: !!Wh
            }),
            "data-pad-focusable": !vh.userInput || void 0,
            "data-pad-unavailable": !vh.userInput && !oh || void 0,
            "data-pad-repeat": null !== (Vh = (0, nv.e)(vh)) && void 0 !== Vh ? Vh : void 0,
            "data-pad-repeat-wait": Zh.awaitingPurchase || void 0,
            onClick: () => {
              if (Wh && Lh.current) {
                if (Yh !== kh) return void Qh(kh);
                Qh(null)
              }
              vh.userInput || Hh()
            },
            onPointerDown: hh => {
              Wh && (Lh.current = (0, EO.p)(hh))
            },
            onPointerEnter: hh => {
              Wh && !(0, EO.p)(hh) && Qh(kh)
            },
            onPointerLeave: hh => {
              Wh && !(0, EO.p)(hh) && Qh((hh => hh === kh ? null : hh))
            },
            style: {
              zIndex: Object.keys(Zh.shopInfo[Gh].items).length - bh
            },
            children: [Zh.redDotInfo.itemHasRedDot(Gh, hh) && (0, Vb.jsx)(Vv.c, {
              top: "-6px",
              right: "-6px"
            }), vh.badge && (0, Vb.jsx)("div", {
              className: "ShopBadgeContainer",
              children: (0, Vb.jsx)("div", {
                className: WB()("ShopBadgeMain", vh.badge.type),
                children: (0, Vb.jsx)(Ov.c, {
                  text: vh.badge.text
                })
              })
            }), (0, Vb.jsx)("div", {
              className: "ShopItemLeft",
              children: vh.image && (0, Vb.jsx)(Bv, {
                item: vh,
                size: {
                  width: 5,
                  height: 4.8
                }
              })
            }), (0, Vb.jsxs)("div", {
              className: "ShopItemRight",
              children: [(0, Vb.jsxs)("div", {
                className: "ShopItemHeader",
                children: [(0, Vb.jsx)("div", {
                  className: "ShopItemHeaderTitle",
                  children: (0, Vb.jsx)(Ov.c, {
                    text: Th
                  })
                }), (0, Vb.jsx)("div", {
                  className: "ShopItemHeaderDescription",
                  children: (0, Vb.jsx)(Ov.c, {
                    text: vh.description
                  })
                })]
              }), vh.userInput && (0, Vb.jsxs)("div", {
                className: "ShopItemInputsContainer",
                "data-click-sound": "off",
                onClick: hh => {
                  hh.stopPropagation()
                },
                children: [(0, Vb.jsx)(uR, {
                  item: vh,
                  currInput: Rh,
                  updateInput: bh => {
                    ((hh, bh, Bh) => {
                      const xh = GR(hh, bh),
                        Vh = {
                          ...Zh.userInputsPerItem
                        };
                      Vh[xh] = Bh, Sh({
                        userInputsPerItem: Vh
                      })
                    })(Gh, hh, bh)
                  },
                  onSubmit: hh => {
                    Hh(hh)
                  }
                }), ("dropdown" !== vh.userInput.type || !vh.userInput.autoSubmit) && (0, Vb.jsx)(Ah.c, {
                  className: "ItemCostButton",
                  disabled: !oh && null !== Rh,
                  onClick: () => {
                    Hh()
                  },
                  children: (0, Vb.jsx)(ER, {
                    item: vh,
                    cost: nh,
                    currencyAmounts: Zh.currencyAmounts
                  })
                })]
              })]
            }), !vh.userInput && (0, Vb.jsx)("div", {
              className: "ShopItemNoInputCost",
              children: (0, Vb.jsx)(ER, {
                item: vh,
                cost: nh,
                currencyAmounts: Zh.currencyAmounts
              })
            }), Wh && Yh === kh && (0, Vb.jsxs)(HB.c, {
              level: 2,
              surface: "page",
              className: "ShopItemEnchantInfo SmallTextBold",
              children: [(0, Vb.jsx)(Ov.c, {
                text: Th
              }), (0, Vb.jsx)("div", {
                className: "ShopItemEnchantInfoDescription",
                children: (0, Vb.jsx)(Ov.c, {
                  text: (0, MO.d)("", Wh.enchantments, Wh.enchantmentData)
                })
              })]
            })]
          }, kh)
        },
        Uh = function(hh) {
          for (const bh in hh)
            if (hh[bh].smp) return !0;
          return !1
        }(Zh.shopInfo),
        Mh = gv(Zh.shopInfo, Gh),
        Eh = function(hh, bh) {
          var Bh;
          return !!bh && !(null === (Bh = hh[bh]) || void 0 === Bh || !Bh.loadout)
        }(Zh.shopInfo, Gh),
        uh = () => {
          (0, Wv.g)({
            page: (0, Wv.c)(),
            source: "shop"
          })
        },
        hb = (0, ZR.r)(Zh.shopInfo),
        bb = hb && bh,
        Bb = () => {
          var hh;
          return (0, Vb.jsxs)(Vb.Fragment, {
            children: [(null === (hh = Zh.shopInfo[Gh]) || void 0 === hh ? void 0 : hh.description) && (0, Vb.jsx)(HB.c, {
              level: 2,
              surface: "raised",
              className: "ShopCategoryDescription",
              children: (0, Vb.jsx)(Ov.c, {
                text: Zh.shopInfo[Gh].description
              })
            }), zh(null === lh.current, (() => {
              var hh;
              return (0, Vb.jsx)("div", {
                className: "ShopItems",
                "data-pad-initial-area": !0,
                children: (0, Tv.l)(null === (hh = Zh.shopInfo[Gh]) || void 0 === hh ? void 0 : hh.items).map(((hh, bh) => rh(hh, bh)))
              })
            }))]
          })
        },
        xb = (0, Vb.jsx)("div", {
          className: WB()("ShopOnBoughtInfo", {
            ShopOnBoughtInfoShow: null !== Zh.onBoughtInfo
          }),
          children: (0, Vb.jsx)(Ov.c, {
            text: Wh.current
          })
        });
      return (0, Vb.jsxs)(UO.d, {
        className: WB()("Menu ShopBody", {
          ShopBodyBedwars: bb
        }),
        show: bh,
        children: [bb && Zh.shopInfo[Gh] && (0, Vb.jsx)(DR, {
          shopInfo: Zh.shopInfo,
          selectedCategoryKey: Gh,
          selectCategory: jh,
          buy: ch,
          canAfford: Ph,
          currencyAmounts: Zh.currencyAmounts,
          awaitingPurchase: Zh.awaitingPurchase,
          message: xb,
          renderCategoryRows: Bb,
          manageLobby: Oh ? uh : null
        }), 0 !== Object.keys(Zh.shopInfo).length && !hb && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsxs)("div", {
            className: "MenuSideBar",
            children: [(0, Vb.jsx)(kv.d, {
              items: sZ(Zh.shopInfo).map((hh => {
                var bh;
                return hh === NZ ? {
                  id: hh,
                  title: Bh("loadoutShop:title"),
                  redDot: !1
                } : {
                  id: hh,
                  title: Bh(null !== (bh = Zh.shopInfo[hh].customTitle) && void 0 !== bh ? bh : hh),
                  redDot: Zh.redDotInfo.categoryHasRedDot(hh)
                }
              })),
              link: Oh ? {
                faIcon: "users-gear",
                title: Bh("lobbyManageEntry:manageLobby"),
                onClick: uh
              } : void 0,
              selectedItemId: Eh ? NZ : Gh,
              onClick: hh => {
                hh !== NZ ? jh(hh) : Eh || jh(gZ(Zh.shopInfo)[0].categoryKey)
              },
              padStartsOnTab: (0, nv.h)(Gh)
            }), (0, Vb.jsx)("div", {
              className: "MenuSideBarFooter",
              children: Zh.currencyAmounts && Object.keys(Zh.currencyAmounts).map((hh => {
                const Bh = Zh.currencyAmounts[hh];
                return Bh.hidden ? null : (0, Vb.jsx)(jR, {
                  currency: hh,
                  info: Bh,
                  smaller: ph,
                  show: bh
                }, hh)
              }))
            })]
          }), (0, Vb.jsxs)("div", {
            className: "MenuBody ShopMenuBody",
            "data-pad-tab-panel": !0,
            children: [Uh && (0, Vb.jsx)(JZ, {
              show: bh,
              shopInfo: Zh.shopInfo,
              selectedCategoryKey: Gh,
              buy: (hh, bh, Bh) => {
                ch(hh, bh, Bh)
              },
              canAfford: Ph,
              message: Zh.onBoughtInfo
            }), Eh && bh && (0, Vb.jsxs)(Vb.Fragment, {
              children: [xb, (0, Vb.jsx)(EZ, {
                shopInfo: Zh.shopInfo,
                selectedCategoryKey: Gh,
                selectCategory: jh,
                buy: ch,
                canAfford: Ph,
                currencyAmounts: Zh.currencyAmounts
              })]
            }), null === Mh && !Eh && (0, Vb.jsxs)(Vb.Fragment, {
              children: [xb, (0, Vb.jsx)("div", {
                className: "ShopItemsWrapper",
                children: (0, Vb.jsx)("div", {
                  className: "ShopItemsInner",
                  children: Bb()
                })
              })]
            })]
          })]
        })]
      })
    }));

    function ER(hh) {
      let {
        item: bh,
        cost: Bh,
        currencyAmounts: xh
      } = hh;
      const Vh = !isNaN(Bh) && 0 !== Bh && (0, Tv.h)(xh, bh.currency);
      let kh = null;
      return bh.buyButtonText ? kh = bh.buyButtonText : Vh ? (kh = Bh, bh.sell && (kh = -1 * Bh), kh = kh.toString()) : 0 === Bh ? kh = "Free" : bh.isRewardedAd && (kh = "Watch ad"), (0, Kh.K)(kh) || " " === kh ? null : (0, Vb.jsxs)("div", {
        className: "BuyItemCostAndIcon",
        children: [Vh && (0, Vb.jsx)("div", {
          style: {
            color: xh[bh.currency].iconColour
          },
          className: "BuyItemIcon",
          children: (0, Vb.jsx)(yZ, {
            iconName: xh[bh.currency].icon
          })
        }), (0, Vb.jsx)("div", {
          className: "BuyItemCost",
          children: (0, Vb.jsx)(Ov.c, {
            text: kh
          })
        })]
      })
    }

    function uR(hh) {
      let {
        item: bh,
        currInput: Bh,
        updateInput: Vh,
        onSubmit: kh
      } = hh;
      const {
        t: Oh
      } = (0, Rh.D)(), vh = (0, xh.useRef)(null);
      if ((0, xh.useEffect)((() => {
          const hh = vh.current;
          hh && hh.value !== Bh && document.activeElement !== hh && (hh.value = null !== Bh && void 0 !== Bh ? Bh : "")
        }), [Bh]), !bh.userInput) return null;
      let nh = bh.userInput;
      if (Zh.featureFlags.sanitizeShopInput && "text" === bh.userInput.type && (nh = {
          type: "number",
          placeholderText: "Numbers Only"
        }), "text" === nh.type || "number" === nh.type) {
        var oh, Wh;
        console.assert(void 0 !== Bh, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(bh)}`);
        const hh = "text" === nh.type && nh.wordCharsOnly;
        return (0, Vb.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputTextWrapper",
          children: (0, Vb.jsx)(uh.b, {
            className: "ShopItemUserInputText",
            placeholderText: Oh(nh.placeholderText),
            defaultValue: Bh,
            domRef: vh,
            onValueChange: (bh, Bh) => {
              !0 === hh && (bh = (0, lk.U)(bh)), vh.current.value = bh, Vh(bh)
            },
            onEnter: kh,
            type: nh.type
          }, (null !== (oh = nh.initialValue) && void 0 !== oh ? oh : "") + (null !== (Wh = nh.placeholderText) && void 0 !== Wh ? Wh : ""))
        })
      }
      if ("dropdown" === nh.type) {
        console.assert(void 0 !== Bh, `Rendered ItemUserInput but currInput is undefined. Item: ${JSON.stringify(bh)}`);
        const hh = nh.autoSubmit;
        return (0, Vb.jsx)("div", {
          className: "ShopItemUserInput ShopItemUserInputDropdown",
          children: (0, Vb.jsx)(Ox.e, {
            revealOnOpen: !0,
            options: nh.dropdownOptions.map((hh => (0, AO.f)(hh))),
            value: Bh,
            onChange: bh => {
              let {
                value: Bh
              } = bh;
              Vh(Bh), hh && kh(Bh)
            }
          })
        })
      }
      return "player" === nh.type ? (0, Vb.jsx)(hn, {
        userInput: nh,
        currInput: Bh,
        updateInput: Vh
      }) : "color" === nh.type ? (0, Vb.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputColor",
        children: (0, Vb.jsx)("input", {
          type: "color",
          value: Bh,
          onChange: hh => {
            Vh(hh.target.value)
          }
        })
      }) : null
    }

    function hn(hh) {
      let {
        userInput: bh,
        currInput: Bh,
        updateInput: xh
      } = hh;
      const Vh = (0, Rx.m)("players"),
        kh = (0, Rx.m)("hiddenPlayerNames"),
        Oh = (0, AO.h)(Vh.ids, Vh.localId, bh);
      return (0, Vb.jsx)("div", {
        className: "ShopItemUserInput ShopItemUserInputDropdown",
        children: (0, Vb.jsx)(Ox.e, {
          revealOnOpen: !0,
          options: Oh.map((hh => {
            const {
              name: bh
            } = Vh.byId[hh];
            return {
              value: hh,
              label: null === bh ? "" : (0, Zv.f)(bh, kh)
            }
          })),
          value: Bh,
          onChange: hh => {
            let {
              value: bh
            } = hh;
            xh(bh)
          }
        })
      })
    }

    function bn(hh) {
      let {
        ids: bh
      } = hh;
      return bh
    }

    function Bn(hh) {
      let {
        localId: bh
      } = hh;
      return bh
    }
    var xn = Bh(39827),
      Vn = Bh(39557);
    const kn = (0, xh.lazy)((() => Promise.resolve().then((() => Bh(7688))).then((hh => hh.inGameUiLoaded().then((() => ({
        default: hh.Lobbyleaderboard
      }))))))),
      On = (0, xh.lazy)((() => Bh.e(153).then((() => Bh(45044))).then((hh => ({
        default: hh.LobbyManageView
      })))));

    function vn(hh) {
      let {
        show: bh
      } = hh;
      return bh ? (0, Vb.jsx)(Zn, {}) : null
    }

    function Zn() {
      const {
        t: hh
      } = (0, Rh.D)(), bh = (0, ov.d)(), Bh = (0, vh.h)("lobbyTeamColumns"), [Vh, kh] = (0, xh.useState)(Bh ? "teams" : "lobby"), Oh = [{
        value: "lobby",
        icon: "trophy",
        label: hh(Bh ? "lobbyManage:allStats" : "general:lobby")
      }];
      return Bh && Oh.unshift({
        value: "teams",
        icon: "user-group",
        label: hh("lobbyManage:teams")
      }), (0, Vb.jsxs)(xh.Suspense, {
        fallback: (0, Vb.jsx)("div", {
          className: "LobbyLeaderboardLoading",
          children: (0, Vb.jsx)(hb.c, {})
        }),
        children: [bh && (0, Vb.jsx)(On, {
          leaderboard: (0, Vb.jsx)(kn, {})
        }), !bh && (0, Vb.jsxs)(Uh.d, {
          bleed: !0,
          children: [(0, Vb.jsx)(Vn.d, {
            tabs: Oh,
            value: Vh,
            ariaLabel: hh("general:lobby"),
            onChange: kh
          }), (0, Vb.jsxs)("div", {
            className: "LobbyLeaderboardPage",
            "data-pad-tab-panel": !0,
            children: [(0, Vb.jsx)(xn.d, {}), (0, Vb.jsx)(kn, {
              fillsPage: !0,
              teamColumns: "teams" === Vh ? Bh : null
            })]
          })]
        })]
      })
    }
    var Rn = Bh(5060);
    const nn = (0, Rn.c)() ? {
      Count: (0, xh.lazy)((() => Promise.all([Bh.e(319), Bh.e(314), Bh.e(317), Bh.e(321), Bh.e(352), Bh.e(353)]).then((() => Bh(45020))).then((hh => ({
        default: hh.AchievementsTabCount
      }))))),
      Shown: (0, xh.lazy)((() => Promise.all([Bh.e(319), Bh.e(314), Bh.e(317), Bh.e(321), Bh.e(352), Bh.e(353)]).then((() => Bh(45020))).then((hh => ({
        default: hh.AchievementsTabShown
      })))))
    } : null;
    const Wn = nn && {
      Label: function(hh) {
        let {
          nameClassName: bh,
          short: Bh = !1
        } = hh;
        const {
          t: Vh
        } = (0, Rh.D)(), {
          Count: kh
        } = nn;
        return (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)("span", {
            className: bh,
            children: (0, Vb.jsx)("span", {
              children: Vh(Bh ? "achievementsTab:short" : "achievementsTab:name")
            })
          }), (0, Vb.jsx)(xh.Suspense, {
            fallback: null,
            children: (0, Vb.jsx)(kh, {})
          })]
        })
      },
      Shown: function(hh) {
        let {
          children: bh
        } = hh;
        const {
          Shown: Bh
        } = nn;
        return (0, Vb.jsx)(xh.Suspense, {
          fallback: bh,
          children: (0, Vb.jsx)(Bh, {
            children: bh
          })
        })
      }
    };
    var Tn = Bh(6614),
      Hn = Bh(39569),
      tn = Bh(391),
      fn = Bh(3680),
      Xn = Bh(3662),
      Kn = Bh(3636),
      mn = Bh(7666),
      wn = Bh(1132),
      Cn = Bh(39829);
    const Yn = {
      radius: 50,
      min: 36,
      max: 70
    };

    function Qn() {
      const {
        userContext: hh
      } = (0, kh.e)(), bh = (0, xh.useRef)(null), Bh = (0, wn.f)("(max-aspect-ratio: 2/3)"), [Vh, Oh] = (0, xh.useState)(!1), vh = (0, mn.b)(), Zh = (0, xh.useMemo)((() => {
        var bh;
        return {
          name: hh === Zb.NULL_USER_CONTEXT ? "" : hh.getPlayerName(),
          ranks: hh.getPlayerRanks(),
          nameColour: null !== (bh = hh.getPlayerCosmetics().nameColour) && void 0 !== bh ? bh : tn.b
        }
      }), [hh]), Rh = hh.getPlayerCosmetics(), nh = JSON.stringify(Rh);
      (0, xh.useEffect)((() => {
        var hh;
        null !== (hh = bh.current) && void 0 !== hh && hh.isReady() && bh.current.setAllCosmetics(Rh)
      }), [nh]);
      const oh = (0, Vb.jsx)("div", {
        className: "PauseMenuCharacterFallback",
        children: (0, Vb.jsx)(Kn.e, {
          cosmetics: Rh
        })
      });
      if (Vh) return (0, Vb.jsx)("div", {
        className: "PauseMenuCharacter",
        children: oh
      });
      const Wh = Bh ? void 0 : Yn;
      return vh ? (0, Vb.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, Vb.jsx)(Xn.d, {
          ref: bh,
          owner: "pauseMenu",
          nametag: Zh,
          zoom: Wh,
          loadingOutfit: Rh,
          still: !(0, Cn.t)(Rh),
          onReady: () => {
            bh.current.setAllCosmetics(Rh)
          },
          onSetupFailed: () => {
            Oh(!0)
          }
        })
      }) : (0, Vb.jsx)("div", {
        className: "PauseMenuCharacter",
        children: (0, Vb.jsx)(sO.e, {
          zoom: Wh,
          outfit: (0, fn.s)(Rh, void 0)
        })
      })
    }
    var Ln = Bh(1358),
      pn = Bh(3319),
      dn = Bh(1375),
      In = Bh(8082);

    function Jn(hh, bh, Bh) {
      var Vh, kh;
      let Oh = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
      const vh = (0, xh.useRef)(null);
      return vh.current = null !== (Vh = null !== (kh = null !== bh && void 0 !== bh ? bh : vh.current) && void 0 !== kh ? kh : Sn(hh)) && void 0 !== Vh ? Vh : Bh, (0, xh.useEffect)((() => {
        null === bh || Oh || Sn(hh) === bh || Yh.e.setItem(hh, bh)
      }), [hh, bh, Oh]), vh.current
    }

    function Sn(hh) {
      const bh = Yh.e.getItem(hh);
      return "boolean" === typeof bh ? bh : null
    }

    function an(hh, bh) {
      const Bh = (0, xh.useRef)(bh);
      return hh || (Bh.current = bh), Bh.current
    }

    function Nn() {
      const {
        t: hh
      } = (0, Rh.D)();
      return (0, mh.isDiscordClient)() ? (0, Vb.jsx)(Ah.R, {
        onClick: () => {
          (0, jB.p)()
        },
        children: (0, Vb.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Vb.jsx)(Mh.b, {
            name: "right-from-bracket"
          }), hh("settingsMenu:exitGame")]
        })
      }) : null
    }

    function gn(hh) {
      let {
        shown: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), xh = function() {
        const {
          userContext: hh
        } = (0, kh.e)(), bh = hh !== Zb.NULL_USER_CONTEXT, Bh = bh && !hh.isLoggedIn(), xh = (0, mb.j)({
          enabled: Bh
        });
        return !(bh && !Bh) && xh && xh.length > 0
      }();
      return an(bh, Jn("hubOffersLogin", xh, (0, mb.e)())) ? (0, Vb.jsx)(Ah.c, {
        disabled: !1 === xh,
        padKey: "pauseMenu-login",
        touchPressOn: "pointerup",
        onClick: () => {
          Hh.f.openAccountSettings()
        },
        children: (0, Vb.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Vb.jsx)(Mh.b, {
            name: "triangle-exclamation"
          }), Bh("auth:login")]
        })
      }) : null
    }

    function Fn(hh) {
      var bh;
      let {
        onPressEarly: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)(), {
        userContext: Vh,
        isUserContextUpdating: Oh
      } = (0, kh.e)();
      (0, Xb.q)();
      const vh = Oh ? null : (0, Xb.k)(Vh, {
        holdsPress: !1
      });
      return (0, Vb.jsx)(Ah.c, {
        padKey: "pauseMenu-profile",
        onPointerDown: null === vh || void 0 === vh ? void 0 : vh.onPointerDownCapture,
        touchPressOn: "pointerup",
        onClick: null !== (bh = null === vh || void 0 === vh ? void 0 : vh.onClick) && void 0 !== bh ? bh : Bh,
        children: (0, Vb.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Vb.jsx)(Mh.b, {
            name: "user"
          }), (0, Vb.jsx)("span", {
            className: "PauseMenuIconName",
            children: xh("general:profile")
          })]
        })
      })
    }

    function sn(hh) {
      let {
        onBack: bh
      } = hh;
      const {
        userContext: Bh,
        isUserContextUpdating: Vh
      } = (0, kh.e)();
      return (0, xh.useEffect)((() => {
        Vh || (0, Xb.d)(Bh)
      }), [Bh, Vh]), (0, Vb.jsx)("div", {
        className: "PauseMenuHubProfileOpening",
        children: (0, Vb.jsx)(In.g, {
          onBack: bh
        })
      })
    }

    function qn() {
      const {
        userContext: hh
      } = (0, kh.e)(), bh = hh.getPlayerCosmetics().profileEffect, Bh = bh ? pn.d[bh] : void 0;
      return (0, Vb.jsxs)("div", {
        className: "PauseMenuHubBackdrop",
        "aria-hidden": "true",
        children: [Bh && (0, Vb.jsx)(Bh, {
          simple: !0
        }), (0, dn.b)().motion && (0, Vb.jsx)(Ln.e, {
          className: "PauseMenuHubSnowfall"
        })]
      })
    }
    var zn = Bh(4909),
      cn = Bh(39844);

    function Dn(hh) {
      let {
        canInvite: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), {
        shownLobbyName: xh
      } = (0, Rx.m)("connectedGame"), Vh = (0, cn.c)();
      return (0, Vb.jsxs)("div", {
        className: "PauseMenuHeaderRow",
        children: [(0, Vb.jsx)(jn, {
          gameTitle: Vh,
          lobbyName: xh
        }), bh && (0, Vb.jsxs)(Ah._, {
          className: "PauseMenuHeaderInvite",
          showPress: !0,
          touchPressOn: "pointerup",
          padKey: "pauseMenu-invite",
          onClick: zn.i,
          children: [(0, Vb.jsx)(Mh.b, {
            name: "user-plus"
          }), Bh("general:invite")]
        })]
      })
    }

    function jn(hh) {
      let {
        gameTitle: bh,
        lobbyName: Bh
      } = hh;
      const Vh = (0, xh.useRef)(null),
        [kh, Oh] = (0, xh.useState)("closed"),
        [vh, Zh] = (0, xh.useState)(!1);
      (0, xh.useLayoutEffect)((() => {
        const hh = Vh.current,
          bh = new ResizeObserver((() => {
            const bh = Array.from(hh.children).some((hh => hh.scrollWidth > hh.clientWidth));
            Zh(bh), bh || Oh("closed")
          }));
        return bh.observe(hh), () => {
          bh.disconnect()
        }
      }), [bh, Bh]);
      const Rh = "closed" !== kh && vh;
      return (0, Vb.jsxs)("div", {
        className: WB()("PauseMenuGameNames", {
          Expandable: vh
        }),
        ...vh ? (0, Ah.ib)() : {},
        "aria-expanded": vh ? "open" === kh : void 0,
        onClick: vh ? () => {
          Oh("open" === kh ? "closing" : "open")
        } : void 0,
        children: [(0, Vb.jsxs)("div", {
          ref: Vh,
          className: "PauseMenuHeaderSubtitle",
          "aria-hidden": "open" === kh || void 0,
          children: [(0, Vb.jsxs)("div", {
            className: "PauseMenuHeaderGame",
            children: [null === bh && (0, Vb.jsx)(hb.c, {}), bh]
          }), Bh && (0, Vb.jsxs)(Vb.Fragment, {
            children: [(0, Vb.jsx)("div", {
              className: "PauseMenuHeaderSpacer"
            }), (0, Vb.jsx)("div", {
              className: "PauseMenuHeaderLobby",
              children: Bh
            })]
          })]
        }), Rh && (0, Vb.jsxs)("div", {
          className: WB()("PauseMenuGameNamesFull", {
            Closing: "closing" === kh
          }),
          onAnimationEnd: () => {
            "closing" === kh && Oh("closed")
          },
          children: [(0, Vb.jsxs)("div", {
            children: [null === bh && (0, Vb.jsx)(hb.c, {}), bh]
          }), Bh && (0, Vb.jsx)("div", {
            className: "PauseMenuGameNamesFullLobby",
            children: Bh
          })]
        })]
      })
    }

    function en(hh) {
      const bh = (0, bB.usePurchasesAnswer)(),
        {
          userContext: Bh
        } = (0, kh.e)(),
        {
          storeAnswerOverdue: Vh
        } = (0, Th.m)(["storeAnswerOverdue"]),
        Oh = !0 === bh || null !== hh,
        vh = !Oh && !Vh && (null === bh || Bh === Zb.NULL_USER_CONTEXT);
      return (0, xh.useEffect)((() => {
        if (!vh) return;
        const hh = setTimeout((() => {
          Th.d.set({
            storeAnswerOverdue: !0
          })
        }), 1e4);
        return () => {
          clearTimeout(hh)
        }
      }), [vh]), vh ? null : Oh
    }

    function Gn() {
      return (0, Vb.jsx)("span", {
        className: "NewBadge",
        children: "NEW"
      })
    }

    function yn() {
      const hh = (0, ub.O)(),
        {
          view: bh
        } = (0, Qx.y)(),
        {
          storeAnswerOverdue: Bh
        } = (0, Th.m)(["storeAnswerOverdue"]),
        xh = en(bh);
      return {
        shown: Jn("menuStoreShown", xh, !(0, bB.isBillingStoreKnown)() || null !== (0, bB.getBillingStore)(), Bh && !1 === xh),
        badge: null !== hh && void 0 !== hh ? hh : "ready" === (null === bh || void 0 === bh ? void 0 : bh.kind) ? "dot" : null
      }
    }

    function Pn(hh) {
      let {
        badge: bh
      } = hh;
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: ["new" === bh && (0, Vb.jsx)(Gn, {}), "dot" === bh && (0, Vb.jsx)("span", {
          className: "StoreMenuDot"
        })]
      })
    }
    var rn = Bh(4853),
      Un = Bh(4914),
      An = Bh(3689),
      Mn = Bh(8162);

    function En(hh) {
      let {
        icon: bh,
        name: Bh,
        shortName: xh = Bh,
        padKey: Vh,
        className: kh,
        analyticsClick: Oh,
        onClick: vh,
        badges: Zh,
        children: Rh
      } = hh;
      return (0, Vb.jsx)(Ah._, {
        className: WB()("PauseMenuIconButton", kh),
        title: Bh,
        analyticsClick: Oh,
        showPress: !0,
        touchPressOn: "pointerup",
        padKey: Vh,
        onClick: vh,
        children: (0, Vb.jsxs)("span", {
          className: "PauseMenuIconFace",
          children: [(0, Vb.jsx)(Mh.b, {
            name: bh
          }), xh && (0, Vb.jsx)("span", {
            className: "PauseMenuIconName",
            children: (0, Vb.jsx)("span", {
              children: xh
            })
          }), Rh, Zh && (0, Vb.jsx)("span", {
            className: "PauseMenuIconBadges",
            children: Zh
          })]
        })
      })
    }

    function un(hh) {
      let {
        labelled: bh,
        open: Bh,
        children: Vh
      } = hh;
      const kh = (0, xh.useRef)(null);
      return (0, xh.useLayoutEffect)((() => {
        if (bh || !Bh) return;
        const hh = kh.current;
        let xh = 1;
        const Vh = new ResizeObserver((() => {
            const bh = hh.querySelectorAll(".PauseMenuIconButton");
            if (0 === bh.length || 0 === hh.clientWidth) return;
            const Bh = getComputedStyle(bh[0]),
              Vh = parseFloat(Bh.fontSize),
              kh = parseFloat(Bh.paddingLeft) + parseFloat(Bh.paddingRight),
              Oh = parseFloat(getComputedStyle(bh[0].querySelector(".PauseMenuIconFace")).columnGap),
              vh = [];
            for (const hh of bh) {
              const bh = hh.querySelector(".PauseMenuIconName"),
                Bh = hh.querySelector(".PauseMenuIconFace").firstElementChild.getBoundingClientRect().width;
              vh.push({
                box: bh,
                width: bh.firstElementChild.getBoundingClientRect().width / xh,
                room: hh.clientWidth - kh - Bh - Oh - 1
              })
            }
            let Zh = Math.max(Math.min(1, Mn.d.minText / Vh), Math.min(1, ...vh.map((hh => hh.room / hh.width))));
            const Rh = (0, An.d)() ? 1 : 4 / 3,
              nh = vh.every((hh => hh.room / hh.width * Rh >= Zh));
            hh.dataset.iconWords = nh ? "shown" : "none", nh || (Zh = 1), Math.abs(Zh - xh) > .001 && (xh = Zh, hh.style.setProperty("--pauseMenuIconWordScale", String(xh)));
            for (const hh of vh) {
              const bh = hh.width * xh - hh.room,
                Bh = nh && bh > .5;
              hh.box.toggleAttribute("data-scrolls", Bh), Bh && hh.box.style.setProperty("--pauseMenuIconWordShift", `${bh}px`)
            }
          })),
          Oh = () => {
            Vh.disconnect(), Vh.observe(hh);
            for (const bh of hh.querySelectorAll(".PauseMenuIconFace > :first-child")) Vh.observe(bh)
          };
        Oh();
        const vh = new MutationObserver(Oh);
        return vh.observe(hh, {
          childList: !0,
          characterData: !0,
          subtree: !0
        }), document.fonts.addEventListener("loadingdone", Oh), () => {
          Vh.disconnect(), vh.disconnect(), document.fonts.removeEventListener("loadingdone", Oh), delete hh.dataset.iconWords, hh.style.removeProperty("--pauseMenuIconWordScale")
        }
      }), [bh, Bh]), (0, Vb.jsx)("div", {
        ref: kh,
        className: WB()("PauseMenuIconRow", {
          PauseMenuIconRowLabelled: bh
        }),
        children: Vh
      })
    }

    function ho(hh) {
      let {
        action: bh
      } = hh;
      const {
        isTouchScreen: Bh
      } = (0, Th.m)(["isTouchScreen"]), xh = (0, ih.w)();
      return Bh && !xh ? null : (0, Vb.jsx)(rV.e, {
        className: "PauseMenuKey",
        noaAction: bh,
        padHidesKey: !0
      })
    }

    function bo(hh) {
      let {
        page: bh,
        icon: Bh,
        Button: xh = Ah.c,
        className: Vh,
        title: kh,
        analyticsClick: Oh,
        padDefaultFocus: vh,
        disabled: Zh,
        children: Rh
      } = hh;
      return (0, Vb.jsx)(xh, {
        className: Vh,
        title: kh,
        analyticsClick: Oh,
        padDefaultFocus: vh,
        disabled: Zh,
        padKey: `pauseMenu-${bh}`,
        touchPressOn: "pointerup",
        onClick: () => {
          Hh.f.openPage(bh)
        },
        children: (0, Vb.jsxs)("span", {
          className: "PauseMenuButtonLabel",
          children: [(0, Vb.jsx)(Mh.b, {
            name: Bh
          }), Rh]
        })
      })
    }

    function Bo(hh) {
      let {
        page: bh,
        labelled: Bh = !1,
        ...xh
      } = hh;
      return Bh ? (0, Vb.jsxs)(bo, {
        page: bh,
        icon: xh.icon,
        className: xh.className,
        title: xh.name,
        analyticsClick: xh.analyticsClick,
        children: [xh.name && (0, Vb.jsx)("span", {
          className: "PauseMenuIconName",
          children: xh.name
        }), xh.children, xh.badges]
      }) : (0, Vb.jsx)(En, {
        ...xh,
        padKey: `pauseMenu-${bh}`,
        onClick: () => {
          Hh.f.openPage(bh)
        }
      })
    }

    function xo(hh) {
      let {
        shown: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), xh = yn();
      return an(bh, xh.shown) ? (0, Vb.jsxs)(bo, {
        page: Xh.o.COSMETIC_SHOP,
        icon: "store",
        className: "PauseMenuBadgedButton",
        Button: Ah.I,
        disabled: !xh.shown,
        children: [Bh("store:title"), (0, Vb.jsx)(Pn, {
          badge: xh.badge
        })]
      }) : null
    }

    function Vo(hh) {
      let {
        inGame: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)();
      return (0, jO.o)() ? (0, Vb.jsx)(Bo, {
        page: Xh.o.SEASON_PASS,
        icon: "ticket-perforated",
        name: Bh("seasonPass:title"),
        shortName: Bh("seasonPass:titleShort"),
        className: WB()({
          PauseMenuChristmasButton: !bh && (0, dn.b)().theme
        }),
        labelled: !bh
      }) : null
    }

    function ko() {
      const hh = (0, rn.q)().length > 0;
      return (0, Vb.jsx)(Dn, {
        canInvite: hh
      })
    }

    function Oo(hh) {
      let {
        inGame: bh,
        keyBadge: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)(), Vh = !!(0, vh.h)("canCustomiseChar");
      return bh && !Vh ? null : (0, Vb.jsxs)(bo, {
        page: Xh.o.CUSTOMISATION,
        icon: "shirt",
        children: [xh("general:customize"), Bh && (0, Vb.jsx)(ho, {
          action: "OpenCharacterCustomization"
        })]
      })
    }

    function vo() {
      const {
        t: hh
      } = (0, Rh.D)();
      return (0, Un.b)() ? (0, Vb.jsx)(En, {
        icon: rn.h.icon,
        name: hh("general:lobby"),
        padKey: `pauseMenu-${Xh.o.LOBBY_LEADERBOARD}`,
        onClick: rn.h.open
      }) : null
    }

    function Zo() {
      const {
        t: hh
      } = (0, Rh.D)(), bh = (0, rn.r)();
      return null === bh ? null : (0, Vb.jsx)(En, {
        icon: rn.l.icon,
        name: hh("general:tasksAndLeaderboards"),
        shortName: hh("tasks" === bh ? "general:tasks" : "general:leaderboardShort"),
        padKey: "pauseMenu-tasks",
        onClick: rn.l.open
      })
    }

    function Ro() {
      const {
        t: hh
      } = (0, Rh.D)(), bh = (0, rn.n)();
      return bh ? (0, Vb.jsx)(En, {
        icon: bh.icon,
        name: hh("general:codeEditor"),
        padKey: "pauseMenu-codeEditor",
        onClick: bh.open
      }) : null
    }
    var no = Bh(5134),
      oo = Bh(39851);

    function Wo(hh) {
      let {
        show: bh,
        open: Bh
      } = hh;
      const {
        t: Vh
      } = (0, Rh.D)(), {
        gameState: kh
      } = (0, Th.m)(["gameState"]), Oh = "inGame" === kh, [vh, nh] = (0, xh.useState)(!1);
      (0, xh.useEffect)((() => {
        bh || nh(!1)
      }), [bh]);
      const oh = bh && !Oh && vh,
        Wh = bh && !oh,
        th = Wn && (0, Vb.jsx)(Bo, {
          page: Xh.H,
          icon: "trophy",
          className: WB()({
            PauseMenuBadgedButton: !Oh
          }),
          labelled: !Oh,
          children: (0, Vb.jsx)(Wn.Label, {
            nameClassName: "PauseMenuIconName",
            short: Oh
          })
        }),
        fh = Bh && th && Wn && (0, Vb.jsx)(Wn.Shown, {
          children: th
        }),
        Kh = (0, Vb.jsxs)("div", {
          className: WB()("PauseMenuScroll", {
            PauseMenuHub: !Oh
          }),
          style: Wh ? void 0 : {
            display: "none"
          },
          children: [!Oh && (0, Vb.jsx)(qn, {}), (0, Vb.jsxs)("div", {
            className: "PauseMenu",
            children: [(0, Vb.jsxs)("div", {
              className: "PauseMenuMain",
              children: [(0, Vb.jsxs)("div", {
                className: "PauseMenuHeader",
                children: [(0, Vb.jsxs)("div", {
                  className: "PauseMenuHeaderLogo",
                  children: [(0, Vb.jsx)(hb.c, {
                    showFace: !0,
                    loading: !1
                  }), "bloxd.io"]
                }), Oh && Bh && (0, Vb.jsx)(ko, {})]
              }), Oh && (0, Vb.jsx)(Ah.l, {
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  Hh.f.close(), (0, Sk.y)(Sk.e), jx.i.OW(Tn.g)
                },
                children: (0, Vb.jsxs)("span", {
                  className: "PauseMenuButtonLabel",
                  children: [(0, Vb.jsx)(Mh.b, {
                    name: "play"
                  }), Vh("general:resume")]
                })
              }), Bh && (0, Vb.jsx)(xo, {
                shown: bh
              }), (0, Vb.jsxs)(bo, {
                page: Xh.o.SETTINGS,
                icon: "gear",
                className: "PauseMenuSettings",
                padDefaultFocus: !Oh,
                children: [Vh("general:settings"), Bh && (0, Vb.jsx)(ho, {
                  action: "OpenSettingsPage"
                })]
              }), Oh && (0, Vb.jsx)(Hn.d, {
                className: "PauseMenuLeave",
                labelClassName: "PauseMenuButtonLabel"
              }), !Oh && (0, Vb.jsx)(gn, {
                shown: bh
              }), !Oh && (0, Vb.jsx)(Nn, {}), (0, Vb.jsxs)(un, {
                labelled: !Oh,
                open: Bh,
                children: [!Oh && fh, Oh && Zh.featureFlags.useSocialFeatures && (0, Vb.jsx)(Bo, {
                  page: Xh.o.SOCIAL,
                  icon: "user-group",
                  name: Vh("socialBar:social"),
                  analyticsClick: {
                    id: "social.open_menu",
                    value: "menu_tab"
                  },
                  badges: Bh && (0, Vb.jsx)(no.e, {})
                }), Bh && (0, Vb.jsx)(Vo, {
                  inGame: Oh
                }), Oh && fh, !Oh && (0, Vb.jsx)(Fn, {
                  onPressEarly: () => {
                    nh(!0)
                  }
                }), (0, Vb.jsx)(vo, {}), Oh && (0, Vb.jsx)(Zo, {}), Oh && (0, Vb.jsx)(Ro, {})]
              })]
            }), (0, Vb.jsxs)("div", {
              className: "PauseMenuPlayer",
              children: [Wh && (0, Vb.jsx)(Qn, {}), (0, Vb.jsx)(Oo, {
                inGame: Oh,
                keyBadge: Bh
              })]
            })]
          })]
        });
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: [Kh, oh && (0, Vb.jsx)(sn, {
          onBack: () => {
            nh(!1)
          }
        })]
      })
    }
    const To = (0, xh.memo)((function(hh) {
      let {
        open: bh,
        show: Bh
      } = hh;
      return (0, oo.e)(bh, {
        idleOnly: !0
      }) ? (0, Vb.jsx)(Wo, {
        show: Bh,
        open: bh
      }) : null
    }));
    Bh(5338);
    var Ho = Bh(5606),
      to = Bh(2017),
      fo = Bh(4767),
      Xo = Bh(5363),
      Ko = Bh(5349),
      mo = Bh(1931),
      wo = Bh(5532),
      Co = Bh(5366),
      io = Bh(5667),
      Yo = Bh(3991),
      Qo = Bh(5885),
      Lo = Bh(3986),
      po = Bh(3166),
      Io = Bh(7701),
      Jo = Bh(5390);
    const So = ["pointerdown", "pointermove", "keydown", "wheel", "touchstart", "scroll", "blur", "focus"];

    function ao(hh, bh) {
      const [Vh] = (0, xh.useState)(po.i), [kh, Oh] = (0, xh.useState)(!1);
      Vh && bh && !kh && Oh(!0),
        function(hh) {
          const bh = (0, ih.w)(),
            Vh = hh && !bh;
          (0, xh.useEffect)((() => {
            if (!Vh) return;
            let hh = null,
              bh = null,
              xh = null;
            const kh = () => !document.hasFocus() || document.activeElement instanceof HTMLIFrameElement || (0, Jo.getBillingClient)().purchaseUnderWay,
              Oh = () => {
                var Bh;
                null === (Bh = xh) || void 0 === Bh || Bh(), xh = null, null !== hh && (clearTimeout(hh), hh = null), null !== bh && (clearTimeout(bh), bh = null)
              },
              vh = () => {
                (0, Io.m)(!1), (0, Io.j)(!1), Oh(), hh = setTimeout((() => {
                  hh = null, xh = (0, AR.h)((() => {
                    xh = null, kh() ? vh() : ((0, Io.m)(!0), bh = setTimeout((() => {
                      bh = null, xh = (0, AR.h)((() => {
                        xh = null, kh() ? vh() : (0, Io.j)(!0)
                      }))
                    }), 3e3), Promise.resolve().then((() => Bh(7688))).then((hh => {
                      hh.startBackgroundGameSetup()
                    }), (hh => {
                      console.warn("Background game setup: its chunk failed to load", hh)
                    })))
                  }))
                }), 2e3)
              };
            for (const Bh of So) window.addEventListener(Bh, vh, {
              capture: !0,
              passive: !0
            });
            return vh(), () => {
              for (const hh of So) window.removeEventListener(hh, vh, {
                capture: !0
              });
              Oh(), (0, Io.m)(!1), (0, Io.j)(!1)
            }
          }), [Vh])
        }(Vh && kh && hh)
    }
    var No = Bh(3928),
      go = Bh(5826),
      Fo = Bh(5853),
      so = Bh(5878),
      qo = Bh(5882);

    function zo(hh) {
      let {
        giftRecipient: bh,
        selfName: Bh,
        inputRef: xh,
        pickerRef: Vh
      } = hh;
      const {
        t: kh
      } = (0, Rh.D)(), Oh = (0, qo.k)(), {
        suggestions: vh,
        loaded: Zh
      } = (0, qo.m)({
        selfName: Bh,
        max: Oh ? void 0 : 0
      }), {
        query: nh,
        via: oh,
        recipient: Wh,
        recipientCosmetics: Th
      } = bh, Hh = nh.trim().toLowerCase(), th = "search" !== oh && Hh ? vh.find((hh => hh.name.toLowerCase() === Hh)) : void 0, fh = "" !== Hh && !th, {
        showPicker: Xh,
        showChooseFriendLink: Kh,
        typeNameInstead: mh,
        chooseFriendInstead: wh
      } = (0, qo.h)({
        pickerOn: Oh,
        suggestions: vh,
        loaded: Zh,
        typedName: fh,
        friendChosen: void 0 !== th,
        inputRef: xh
      }), lh = (0, Vb.jsx)(Fo.c, {
        className: "CosmeticShopGiftRecipientInput",
        placeholderText: kh("socialBar:enterPlayerName"),
        giftRecipient: bh,
        inputRef: xh,
        text: nh
      });
      return Oh ? Xh ? (0, Vb.jsx)(so.f, {
        className: "CosmeticShopGiftPicker",
        handleRef: Vh,
        suggestions: vh,
        loaded: Zh,
        chosenName: null !== (Ch = null === th || void 0 === th ? void 0 : th.name) && void 0 !== Ch ? Ch : null,
        chosenCosmetics: th ? Th : null,
        pending: void 0 !== th && "pending" === Wh.status,
        onChoose: hh => {
          "gift" !== (0, Yo.r)(nh) && (0, gh.reportAnalyticsClick)({
            id: "store.mode",
            value: "gift"
          }), bh.choose(hh.name, hh.kind)
        },
        onTypeNameInstead: mh
      }) : (0, Vb.jsxs)("div", {
        className: "CosmeticShopGiftNameColumn",
        children: [lh, Kh && (0, Vb.jsx)(so.b, {
          onClick: () => {
            wh(), fh && bh.clear()
          }
        })]
      }) : lh;
      var Ch
    }
    var co = Bh(5799),
      Do = Bh(5615),
      jo = Bh(2030),
      eo = Bh(7050),
      Go = Bh(6556),
      yo = Bh(6143);

    function Po(hh) {
      let {
        wearer: bh
      } = hh;
      return (0, Vb.jsx)(yo.d, {
        className: "HyperRankShowcase",
        wearer: bh,
        active: !0,
        glow: !1,
        turnable: !0
      })
    }
    var ro = Bh(5772),
      Uo = Bh(3607);
    const Ao = Bh.p + "static/media/superRankPreviewPoster.e64783181b692cc31e08.webp";

    function Mo() {
      (0, Uo.f)(Ao, {
        lowPriority: !1
      })
    }

    function Eo() {
      const {
        t: hh
      } = (0, Rh.D)(), [bh, Bh] = (0, xh.useState)("starting"), Vh = (0, xh.useRef)(null), kh = (0, eB.b)(), Oh = (0, xh.useRef)(null), vh = (0, xh.useCallback)((() => {
        const hh = Vh.current;
        null !== hh.error && hh.load();
        const bh = hh.play();
        Oh.current = bh, bh.catch((hh => {
          (0, eo.b)("Failed to play Super Rank video", hh), kh.current && Oh.current === bh && Bh("failed")
        }))
      }), [kh]);
      return (0, xh.useEffect)((() => {
        const hh = Vh.current;
        let bh;

        function Bh() {
          clearTimeout(bh), bh = setTimeout(vh, 3e3)
        }
        return vh(), hh.addEventListener("ended", Bh), () => {
          clearTimeout(bh), hh.removeEventListener("ended", Bh)
        }
      }), [vh]), (0, Vb.jsxs)("div", {
        className: "StoreSuperRankVideo",
        children: [(0, Vb.jsx)("video", {
          ref: Vh,
          src: `${DB.clientSideServerUrls.staticUrl}/videos/SuperRankPreview.mp4`,
          poster: Ao,
          muted: !0,
          playsInline: !0,
          controls: "playing" === bh,
          onPlaying: () => {
            Bh("playing")
          },
          onError: () => {
            Bh("failed")
          }
        }), ("failed" === bh || "loading" === bh) && (0, Vb.jsx)("div", {
          className: "StoreSuperRankPlay",
          children: (0, Vb.jsx)(Ah.c, {
            ariaLabel: hh("general:play"),
            loading: "loading" === bh,
            onClick: () => {
              Bh("loading"), vh()
            },
            touchPressOn: "pointerup",
            children: (0, Vb.jsx)(Mh.b, {
              name: "play"
            })
          })
        })]
      })
    }

    function uo(hh) {
      let {
        tierId: bh,
        wearer: Bh,
        onBack: xh,
        cta: Vh,
        recipient: kh,
        afterCta: Oh
      } = hh;
      const {
        t: vh
      } = (0, Rh.D)(), Zh = "hyper" === (0, Lb.o)(bh).look;
      return (0, Vb.jsxs)("div", {
        className: WB()("StoreSuperRankDetail", {
          StoreHyperRankDetail: Zh
        }),
        children: [(0, Vb.jsxs)("div", {
          className: "StoreDetailHeader",
          children: [(0, Vb.jsx)(Ah.b, {
            className: "StoreDetailBackButton",
            onClick: xh,
            padBack: !0,
            showPress: !0,
            children: vh("general:back")
          }), (0, Vb.jsx)("div", {
            className: "StoreTileTitle StoreSuperRankTitle",
            children: (0, Vb.jsx)(Lb.f, {
              tierId: bh
            })
          }), kh]
        }), (0, Vb.jsxs)("div", {
          className: "StoreSuperRankDetailBody",
          children: [Zh && (0, Vb.jsx)(Po, {
            wearer: Bh
          }), !Zh && (0, Vb.jsx)(Eo, {}), (0, Vb.jsxs)("div", {
            className: "StoreSuperRankDetailSide",
            children: [Zh && (0, Vb.jsx)(ro.c, {}), !Zh && (0, Vb.jsx)("div", {
              className: "StoreSuperRankDetailTable",
              children: (0, Vb.jsx)(Go.b, {
                tierId: bh
              })
            }), (0, Vb.jsxs)("div", {
              className: "StoreTileActions",
              children: [Vh, Oh]
            })]
          })]
        })]
      })
    }
    var hW = Bh(5928),
      bW = Bh(5630);

    function BW() {
      const {
        t: hh
      } = (0, Rh.D)();
      return (0, Vb.jsxs)("ul", {
        className: "StorePerks",
        children: [(0, Vb.jsxs)("li", {
          children: [(0, Vb.jsx)(Mh.b, {
            name: "check"
          }), (0, Vb.jsx)(co.i, {
            text: hh("store:colourfulNames")
          })]
        }), (0, Vb.jsxs)("li", {
          children: [(0, Vb.jsx)(Mh.b, {
            name: "check"
          }), hh("store:perkCapes")]
        }), (0, Vb.jsxs)("li", {
          children: [(0, Vb.jsx)(Mh.b, {
            name: "check"
          }), hh((0, Nb.c)().key)]
        }), (0, Vb.jsxs)("li", {
          children: [(0, Vb.jsx)(Mh.b, {
            name: "check"
          }), hh("store:perkFriends", {
            count: (0, Ib.c)(["super"])
          })]
        })]
      })
    }

    function xW(hh, bh) {
      return 1 === bh ? hh("store:oneDayLeft") : hh("store:daysLeft", {
        days: bh
      })
    }

    function VW(hh) {
      let {
        daysLeft: bh,
        totalDays: Bh,
        urgent: xh
      } = hh;
      const {
        t: Vh
      } = (0, Rh.D)(), kh = Bh > 0 ? Math.min(1, Math.max(.03, bh / Bh)) : 1;
      return (0, Vb.jsxs)("div", {
        className: WB()("StoreSuperRankMeterArea", {
          StoreSuperRankMeterUrgent: xh
        }),
        children: [(0, Vb.jsx)("span", {
          className: "StoreSuperRankDaysLeft",
          children: xW(Vh, bh)
        }), (0, Vb.jsx)("div", {
          className: "StoreSuperRankMeter",
          children: (0, Vb.jsx)("i", {
            style: {
              width: 100 * kh + "%"
            }
          })
        })]
      })
    }

    function kW(hh) {
      var bh;
      let {
        state: Bh,
        urgent: Vh,
        daysLeft: kh,
        totalDays: Oh,
        recipientHasSuperRank: vh,
        busy: Zh,
        highlight: nh,
        onOpen: oh,
        onAct: Wh,
        onNeedRecipient: Th,
        wearer: Hh,
        live: th,
        portrait: fh,
        half: Xh = !1
      } = hh;
      const {
        t: Kh
      } = (0, Rh.D)(), mh = Date.now(), wh = (0, Lb.r)(mh), lh = "hyper" === wh.look, Ch = (0, jO.e)(), ih = lh ? void 0 : Mo, Yh = (0, co.r)(Bh), Qh = (0, Lb.u)(mh), {
        days: Lh
      } = Qh.product, ph = Kh("store:recipientHasSuperRank", {
        giftDays: Lh
      }), dh = null === (bh = ZB("subscribed" === Bh)) || void 0 === bh ? void 0 : bh.text, Ih = lh && !Yh && "subscribed" !== Bh && "pending" !== Bh && (0, bB.subscriptionsSold)(), [Jh, Sh] = (0, xh.useState)(!0), [ah, Nh] = (0, xh.useState)(!1), gh = (0, xh.useContext)(hW.c), Fh = (0, xh.useRef)(null);
      return (0, bW.e)(Fh), (0, Vb.jsx)(HB.c, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        className: WB()("StoreTile StoreSuperRankTile", {
          StoreTileGift: Yh,
          BoxLiftByOffset: Yh,
          StoreSuperRankTileUrgent: Vh,
          StoreSuperRankTileWithChip: vh,
          StoreSuperRankTileGiftReady: "gift" === Bh,
          StoreHyperRankTile: lh,
          StoreHyperRankTileHalf: Xh,
          StoreHyperRankTileButtonsAside: Xh || null === Ch,
          StoreHyperRankTileInGameAds: Xh && (0, Nb.d)(),
          StoreHyperRankTileWeekly: Ih && ah
        }),
        ...(0, co.n)(Kh(wh.nameKey)),
        "data-store-item": "superRank",
        onPointerEnter: ih,
        onFocus: ih,
        onClick: oh,
        children: (0, Vb.jsxs)("div", {
          className: "StoreTileClip",
          children: [lh && (0, Vb.jsx)(yo.d, {
            className: "StoreHyperRankTileStage",
            wearer: Hh,
            active: th && !gh,
            turnable: !0
          }), !lh && (0, Vb.jsx)("div", {
            className: "StoreSuperRankArt",
            style: {
              backgroundImage: `url(${wh.artUrl})`
            }
          }), Yh && (0, Vb.jsx)("div", {
            className: "StoreGiftRibbon"
          }), (0, Vb.jsxs)("div", {
            className: "StoreTileContent",
            children: [vh && (0, Vb.jsx)("span", {
              className: "StoreChip StoreChipGift",
              title: ph,
              children: ph
            }), (0, Vb.jsx)("div", {
              ref: Fh,
              className: "StoreTileTitle StoreSuperRankTitle",
              children: (0, Vb.jsx)(Lb.f, {
                tierId: (0, pb.i)(mh).id
              })
            }), Yh && (0, Vb.jsx)("div", {
              className: "StoreTilePitch",
              children: Kh("store:giftPitch", {
                days: Lh
              })
            }), "recharge" === Bh && (0, Vb.jsx)(VW, {
              daysLeft: kh,
              totalDays: Oh,
              urgent: Vh
            }), dh && (0, Vb.jsx)("div", {
              className: "StoreSuperRankMeterArea",
              children: (0, Vb.jsx)("span", {
                className: "StoreSuperRankDaysLeft",
                children: dh
              })
            }), lh && (0, Vb.jsx)(ro.d, {
              portrait: fh,
              summary: Xh
            }), !lh && (0, Vb.jsx)(BW, {}), (0, Vb.jsxs)("div", {
              className: "StoreTileActions",
              children: [Ih && (0, Vb.jsx)(nB.b, {
                onOfferedChange: Sh,
                onWeeklyShownChange: Nh,
                advertisesPass: !0
              }), (0, jo.g)(Qh.product.tierId, mh) && (0, Vb.jsx)(co.j, {
                state: Bh,
                item: "superRank",
                price: Qh.price,
                busy: Zh,
                highlight: nh,
                quiet: Ih && Jh,
                onAct: Wh,
                onNeedRecipient: Th
              }), "needsRecipient" === Bh && (0, Vb.jsx)("span", {
                className: "StoreTileNote StoreTileNoteGift",
                children: Kh("store:pickRecipientFirst")
              }), Vh && (0, Vb.jsx)("span", {
                className: "StoreTileNote StoreSuperRankEnding",
                children: 1 === kh ? Kh((0, Nb.c)().endsInOneDayKey) : Kh((0, Nb.c)().endsInDaysKey, {
                  days: kh
                })
              })]
            })]
          })]
        })
      })
    }
    var OW = Bh(2015),
      vW = Bh(1339),
      ZW = Bh(5760),
      RW = Bh(1941),
      nW = Bh(2022),
      oW = Bh(39863);

    function WW(hh) {
      let {
        character: bh,
        drawn: Bh,
        onDrawn: Vh
      } = hh;
      const kh = (0, xh.useRef)(null);
      if ((0, xh.useContext)(hW.c)) return null;
      const Oh = (0, oW.c)(bh);
      return (0, Vb.jsx)("div", {
        className: WB()("StoreCharacterLive", {
          StoreCharacterLiveDrawn: Bh
        }),
        children: (0, Vb.jsx)(Xn.d, {
          ref: kh,
          framing: "store",
          turntableFromYaw: Bh ? Oh.yaw : null,
          loadingCover: Bh,
          onReady: () => {
            var hh, Bh;
            null === (hh = kh.current) || void 0 === hh || hh.setOrbit(Oh), null === (Bh = kh.current) || void 0 === Bh || Bh.setAllCosmetics(nW.d[bh].cosmetics)
          },
          onDrawn: Vh
        })
      })
    }
    var TW = Bh(5575),
      HW = Bh(5582);
    const tW = {
        common: "StoreCharacterCardCommon",
        uncommon: "StoreCharacterCardUncommon",
        rare: "StoreCharacterCardRare",
        epic: "StoreCharacterCardEpic",
        legendary: "StoreCharacterCardLegendary",
        mythic: "StoreCharacterCardMythic",
        ultra: "StoreCharacterCardUltra"
      },
      fW = new Set(["infernal", "bubbles", "yeti", "snorkleson", "edgar", "sable", "camilla", "ron", "robin", "seasonPass1SnowmanSet", "seasonPass1JollySweater"]);

    function XW(hh) {
      var bh;
      let {
        tile: Bh,
        seasonPass: Vh,
        canGoLive: kh,
        live: Oh,
        busy: vh,
        highlight: Zh,
        onLiveStart: nh,
        onLiveEnd: oh,
        onOpen: Wh,
        onAct: Th,
        onNeedRecipient: Hh
      } = hh;
      const {
        t: th
      } = (0, Rh.D)(), {
        pack: fh,
        state: Xh
      } = Bh, Kh = to.c[fh], mh = (0, to.f)(fh), wh = (0, No.o)(fh), lh = wo.g[wh], Ch = fW.has(wh), {
        tier: ih
      } = Kh, Yh = (0, HW.g)(fh), Qh = "legendary" === ih || "mythic" === ih || "ultra" === ih, Lh = (0, xh.useRef)(null);
      (0, RW.b)(Lh, "epic" === ih || Qh || Ch);
      const [ph, dh] = (0, xh.useState)(!1);
      return !Oh && ph && dh(!1), (0, Vb.jsx)(HB.c, {
        level: 3,
        size: "medium",
        interactive: !0,
        surface: "content",
        ref: Lh,
        className: WB()("StoreCharacterCard", tW[ih], {
          StoreCharacterCardOwned: "owned" === Xh || "recipientOwns" === Xh,
          StoreCharacterCardGift: (0, co.r)(Xh),
          BoxLiftByOffset: (0, co.r)(Xh),
          StoreCharacterCardItem: void 0 === mh
        }),
        onPointerMove: hh => {
          "mouse" !== hh.pointerType || 0 === hh.movementX && 0 === hh.movementY || !kh || Oh || void 0 === mh || nh()
        },
        onPointerLeave: oh,
        children: (0, Vb.jsxs)("div", {
          className: "StoreCharacterCardClip",
          children: [(0, Vb.jsx)("div", {
            className: "StoreCharacterBackdrop",
            children: lh && (0, Vb.jsx)(lh, {
              simple: !0
            })
          }), Qh && (0, Vb.jsx)("div", {
            className: "StoreCharacterRays"
          }), (0, Vb.jsxs)(Hb.LinkPreserveSearch, {
            className: "StoreCharacterLink",
            to: (0, OW.g)({
              kind: "pack",
              pack: fh
            }, Date.now()),
            "data-store-item": fh,
            onClick: hh => {
              (0, vW.e)(hh) && (hh.preventDefault(), Wh())
            },
            children: [(0, Vb.jsxs)("div", {
              className: "StoreCharacterStage",
              children: [(0, Vb.jsx)("div", {
                className: "StoreCharacterHalo"
              }), (0, Vb.jsx)("div", {
                className: WB()("StoreCharacterFigure", {
                  StoreCharacterFigureCovered: ph
                }),
                style: {
                  backgroundImage: `url(${(0,No.v)(fh)})`
                }
              }), Oh && void 0 !== mh && (0, Vb.jsx)(WW, {
                character: mh,
                drawn: ph,
                onDrawn: () => {
                  dh(!0)
                }
              })]
            }), (0, Vb.jsx)("div", {
              className: "StoreCharacterName",
              children: null !== (bh = Kh.displayName) && void 0 !== bh ? bh : fh
            }), (0, Vb.jsxs)("div", {
              className: "StoreCharacterTierLine",
              children: [(0, Vb.jsx)(TW.b, {
                tier: ih
              }), Yh.length > 0 && (0, Vb.jsx)("span", {
                className: WB()("StoreCharacterAnimatedWords", {
                  StoreCharacterAnimatedWordsOwnLine: Yh.length > 1
                }),
                children: Yh.map((hh => {
                  let {
                    icon: bh,
                    label: Bh
                  } = hh;
                  return (0, Vb.jsxs)("span", {
                    className: "StoreTierLabel StoreCharacterAnimated",
                    children: [(0, Vb.jsx)(Mh.b, {
                      name: bh,
                      className: "StoreCharacterAnimatedIcon"
                    }), Bh]
                  }, bh)
                }))
              }), null !== Vh && (0, ZW.M)(Vh, fh) && (0, Vb.jsx)("span", {
                className: "StoreTierLabel StoreCharacterInSeasonPass",
                children: th("store:inBlockPass", {
                  emoji: Vh.emoji
                })
              })]
            })]
          }), (0, Vb.jsx)("div", {
            className: "StoreCharacterScrim"
          }), Ch && (0, Vb.jsx)("span", {
            className: "StoreCharacterNew",
            children: (0, Vb.jsx)(Gn, {})
          }), (0, Vb.jsx)(HW.e, {
            labels: Yh,
            iconOnly: !0,
            className: WB()({
              PackAnimationBadgesBelowOwned: "owned" === Xh
            })
          }), "owned" === Xh && (0, Vb.jsx)("span", {
            className: "StoreCharacterOwned",
            title: th("general:owned"),
            "aria-label": th("general:owned"),
            children: (0, Vb.jsx)(Mh.b, {
              name: "check"
            })
          }), (0, Vb.jsx)("div", {
            className: "StoreCharacterPlate",
            children: (0, Vb.jsx)(co.j, {
              state: Xh,
              item: fh,
              price: (0, fo.e)(fh),
              busy: vh,
              highlight: Zh,
              onAct: Th,
              onNeedRecipient: Hh
            })
          })]
        })
      })
    }

    function KW(hh) {
      let {
        tiles: bh,
        busy: Bh,
        highlightItem: Vh,
        onOpen: kh,
        onAct: Oh,
        onNeedRecipient: vh,
        livePack: Zh,
        setLivePack: Rh
      } = hh;
      const [nh] = (0, xh.useState)(po.i), oh = (0, jO.e)();
      return (0, Vb.jsx)("div", {
        className: "StoreCharacterGrid",
        children: bh.map((hh => (0, Vb.jsx)(XW, {
          tile: hh,
          seasonPass: oh,
          canGoLive: !nh,
          live: Zh === hh.pack,
          busy: Bh,
          highlight: Vh === hh.pack,
          onLiveStart: () => {
            Rh(hh.pack)
          },
          onLiveEnd: () => {
            Rh((bh => bh === hh.pack ? null : bh))
          },
          onOpen: () => {
            kh(hh.pack)
          },
          onAct: () => {
            Oh(hh.pack)
          },
          onNeedRecipient: vh
        }, hh.pack)))
      })
    }
    const mW = ["infernalCharacter", "wildSpiritsShark", "wildSpiritsWolfKnight"],
      wW = [
        ["edgarCharacter", "bubblesCharacter", "yetiCharacter", "camillaCharacter"],
        ["astroVex", "astroNova", "astroRex", "astroZara"],
        ["wildSpiritsKitsune", "wildSpiritsBear"],
        ["winter2026Snowman", "winter2026Jolly"],
        ["y2kRoy", "y2kTilly", "y2kEla", "y2kAlice"],
        ["springDaisy", "springHarry", "springGnome", "springPoppy"],
        ["snorklesonCharacter", "robinCharacter", "sableCharacter", "ronCharacter"]
      ].flat();
    var lW = Bh(790);
    const CW = new URLSearchParams(window.location.search).has("storeFeatured"),
      iW = CW || "featured" === lW.d.store_featured_v1;
    var YW = Bh(39877),
      QW = Bh(10602),
      LW = Bh(10610),
      pW = Bh(10597),
      dW = Bh(4810);
    const IW = [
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

    function JW(hh) {
      let {
        count: bh,
        lit: Bh = bh
      } = hh;
      const xh = IW[Math.min(bh, 10) - 1];
      let Vh = 0;
      return (0, Vb.jsx)("div", {
        className: "MemberCoreCluster",
        style: {
          "--clusterRows": xh.length,
          "--clusterWidest": Math.max(...xh)
        },
        "aria-hidden": !0,
        children: xh.map(((hh, bh) => (0, Vb.jsx)("div", {
          className: "MemberCoreClusterRow",
          children: Array.from({
            length: hh
          }, (() => {
            const hh = Vh++;
            return (0, Vb.jsx)("img", {
              className: WB()("MemberCoreClusterCore", {
                MemberCoreClusterCoreDim: hh >= Bh
              }),
              style: {
                "--coreIndex": hh
              },
              src: dW.e,
              alt: "",
              draggable: !1
            }, hh)
          }))
        }, bh)))
      })
    }

    function SW() {
      return (0, Vb.jsx)("div", {
        className: "StoreMemberCoresBurst",
        style: {
          "--burstDuration": "1200ms"
        },
        "aria-hidden": !0,
        children: Array.from({
          length: 8
        }, ((hh, bh) => (0, Vb.jsx)("span", {
          className: "StoreMemberCoresShard",
          style: {
            "--shardAngle": 45 * bh + 22.5 + "deg"
          }
        }, bh)))
      })
    }
    var aW = Bh(10567);

    function NW(hh) {
      let {
        cluster: bh,
        burstFrom: Bh = null,
        children: xh
      } = hh;
      return (0, Vb.jsxs)("div", {
        className: "StoreMemberCoresArt",
        children: [(0, Vb.jsxs)("div", {
          className: "StoreMemberCoresStage",
          children: [(0, Vb.jsx)("div", {
            className: "StoreMemberCoresRays"
          }), null !== Bh && performance.now() - Bh < 1200 && (0, Vb.jsx)(SW, {}, Bh), (0, Vb.jsx)("div", {
            className: "StoreMemberCoresSparks",
            "aria-hidden": !0,
            children: Array.from({
              length: 8
            }, ((hh, bh) => (0, Vb.jsx)("span", {
              className: "StoreMemberCoresSpark"
            }, bh)))
          }), bh]
        }), (0, Vb.jsx)("div", {
          className: "StoreMemberCoresCaption",
          children: xh
        })]
      })
    }

    function gW(hh, bh) {
      return Bh => {
        let {
          game: xh,
          fewestCores: Vh
        } = Bh;
        return Vh <= hh && !bh.some((hh => {
          let {
            schematicId: bh
          } = hh;
          return bh === xh.schematicId
        }))
      }
    }

    function FW(hh) {
      let {
        games: bh,
        joinable: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return 0 === bh.length ? null : (0, Vb.jsxs)("div", {
        className: "StoreMemberCoresGames",
        children: [(0, Vb.jsx)("div", {
          className: "StoreMemberCoresGamesTitle",
          children: xh("memberCores:storeGames")
        }), (0, Vb.jsx)(aW.d, {
          games: bh,
          layout: "card",
          joinable: Bh,
          analyticsValue: "game",
          onClick: Hh.d
        })]
      })
    }

    function sW(hh) {
      var bh, Bh;
      let {
        offer: {
          games: Vh,
          levels: kh
        },
        active: Oh,
        waiting: vh,
        onSubscribed: Zh,
        onNoneSold: nh
      } = hh;
      const {
        t: oh
      } = (0, Rh.D)(), {
        plans: Wh,
        loadFailed: Th,
        retry: Hh,
        purchaseUnderWay: th,
        subscribeHeld: fh,
        notice: Xh,
        subscribePlan: Kh
      } = (0, iB.c)(ob.c), [mh, wh] = (0, xh.useState)(null), lh = 0 === (null === Wh || void 0 === Wh ? void 0 : Wh.length) && null === Xh;
      (0, xh.useEffect)((() => {
        lh && nh()
      }), [lh, nh]);
      const Ch = null !== (bh = null === (Bh = (0, QW.i)(Wh, mh)) || void 0 === Bh ? void 0 : Bh.cores) && void 0 !== bh ? bh : kh[0];
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: [(0, Vb.jsx)(NW, {
          cluster: (0, Vb.jsx)(JW, {
            count: Ch
          }, Ch),
          children: (0, rb.H)(Ch)
        }), (0, Vb.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [Th && (0, Vb.jsx)(QW.g, {
            retry: Hh
          }), !Th && (0, Vb.jsx)(QW.e, {
            plans: vh ? null : Wh,
            loadingLevels: kh,
            AH: {
              cores: mh,
              set: wh
            },
            actionLabel: hh => oh("payments:subscribe", {
              price: hh
            }),
            busy: th,
            paymentPending: fh,
            notice: Xh,
            analyticsClick: {
              id: "store.buy",
              value: "memberCores_card"
            },
            onChoose: hh => {
              Kh(hh, "memberCores").then((hh => {
                "completed" === (null === hh || void 0 === hh ? void 0 : hh.kind) && Zh()
              }))
            }
          })]
        }), (0, Vb.jsx)(FW, {
          games: Vh,
          joinable: gW(Ch, Oh)
        })]
      })
    }

    function qW(hh) {
      var bh, Bh, Vh;
      let {
        games: kh,
        mine: Oh,
        subscription: vh,
        awaitingCores: Zh,
        arrivedAt: nh,
        canJoin: oh
      } = hh;
      const {
        t: Wh
      } = (0, Rh.D)(), Th = (0, iB.i)(vh), [th, fh] = (0, xh.useState)(null), Xh = null !== (bh = null === Oh || void 0 === Oh ? void 0 : Oh.ownedCores) && void 0 !== bh ? bh : 0, Kh = null !== (Bh = null === Oh || void 0 === Oh ? void 0 : Oh.freeCores) && void 0 !== Bh ? Bh : 0, mh = Xh > 0 && null !== th && th > Xh && null !== Th && void 0 !== Th && Th.levels.includes(th) ? th : null, wh = null === mh ? 0 : mh - Xh, lh = null !== (Vh = null === Oh || void 0 === Oh ? void 0 : Oh.active) && void 0 !== Vh ? Vh : [], Ch = (0, Vb.jsx)(FW, {
        games: kh,
        joinable: gW(Kh + wh, lh)
      }, "games");
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: [(0, Vb.jsxs)(NW, {
          burstFrom: nh,
          cluster: (0, Vb.jsx)(JW, {
            count: null !== mh && void 0 !== mh ? mh : Math.max(Xh, 1),
            lit: Kh + wh
          }, `${Xh}/${Kh}/${mh}`),
          children: [null !== mh && (0, rb.H)(mh), null === mh && null !== Oh && Xh > 0 && (0, Vb.jsx)(pW.c, {
            mine: Oh,
            amountClassName: "StoreMemberCoresFree"
          }), 0 === Xh && Zh && Wh("creatorPurchase:awaitingCores")]
        }), oh && Ch, (0, Vb.jsxs)("div", {
          className: "StoreMemberCoresPlans",
          children: [null !== Th && (0, Vb.jsx)(LW.e, {
            upgrading: Th,
            quiet: oh,
            AH: {
              cores: th,
              set: fh
            }
          }), (0, Vb.jsx)(Ah.f, {
            className: "StoreMemberCoresMine",
            to: QB.g,
            analyticsClick: {
              id: "store.member_cores",
              value: "mine"
            },
            onClick: Hh.d,
            children: Wh("memberCores:title")
          })]
        }), !oh && Ch]
      })
    }
    const zW = (0, xh.memo)((function(hh) {
      var bh, Bh, Vh, Oh;
      let {
        offer: vh,
        onNoneSold: Zh
      } = hh;
      const {
        t: nh
      } = (0, Rh.D)(), oh = (0, xh.useRef)(null);
      (0, RW.b)(oh);
      const {
        data: Wh,
        failed: Th
      } = (0, lB.i)(), Hh = function(hh) {
        const [bh, Bh] = (0, xh.useState)(null), Vh = (0, xh.useRef)(null);
        return (0, xh.useEffect)((() => {
          null === hh ? Bh(null) : null !== Vh.current && hh > Vh.current && Bh(performance.now()), Vh.current = hh
        }), [hh]), bh
      }(null === Wh ? null : Wh.ownedCores), th = (0, Ub.f)(CB.m, !0), {
        userContext: fh
      } = (0, kh.e)(), Xh = (0, xh.useRef)(fh.whamm);
      Xh.current = fh.whamm;
      const [Kh, mh] = (0, xh.useState)(void 0), wh = Kh === fh.whamm;
      (0, YW.d)({
        waiting: wh,
        store: lB.c,
        data: Wh,
        arrived: hh => {
          var bh;
          return (null !== (bh = null === hh || void 0 === hh ? void 0 : hh.ownedCores) && void 0 !== bh ? bh : 0) > 0
        },
        onArrived: () => {
          mh(void 0)
        },
        onGaveUp: () => {
          mh(void 0)
        }
      });
      const lh = (null !== (bh = null === Wh || void 0 === Wh ? void 0 : Wh.ownedCores) && void 0 !== bh ? bh : 0) > 0 || null !== th.subscription || wh,
        Ch = vh.games.some(gW(null !== (Bh = null === Wh || void 0 === Wh ? void 0 : Wh.freeCores) && void 0 !== Bh ? Bh : 0, null !== (Vh = null === Wh || void 0 === Wh ? void 0 : Wh.active) && void 0 !== Vh ? Vh : []));
      return (0, Vb.jsxs)(HB.c, {
        ref: oh,
        level: 3,
        size: "medium",
        surface: "content",
        className: WB()("StoreTile StoreMemberCoresTile", {
          StoreMemberCoresJoinFirst: Ch
        }),
        "data-store-item": "memberCores",
        children: [(0, Vb.jsxs)("ol", {
          className: "StoreMemberCoresSteps",
          children: [(0, Vb.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, Vb.jsx)(Mh.b, {
              name: "gamepad"
            }), nh("memberCores:stepJoin")]
          }), (0, Vb.jsxs)("li", {
            className: "StoreMemberCoresStep",
            children: [(0, Vb.jsx)(Mh.b, {
              name: "star"
            }), nh("memberCores:stepPerks")]
          })]
        }), !lh && (0, Vb.jsx)(sW, {
          offer: vh,
          active: null !== (Oh = null === Wh || void 0 === Wh ? void 0 : Wh.active) && void 0 !== Oh ? Oh : [],
          waiting: !th.loaded && !th.loadFailed || null === Wh && !Th,
          onSubscribed: () => {
            mh(Xh.current), th.reload()
          },
          onNoneSold: Zh
        }), lh && (0, Vb.jsx)(qW, {
          games: vh.games,
          mine: Wh,
          subscription: th,
          awaitingCores: wh,
          arrivedAt: Hh,
          canJoin: Ch
        })]
      })
    }));
    var cW = Bh(39879),
      DW = Bh(4793),
      jW = Bh(39884),
      eW = Bh(4774),
      GW = Bh(4783);

    function yW() {
      (0, GW.f)(), gB()
    }

    function PW() {
      const {
        t: hh
      } = (0, Rh.D)();
      return (0, Vb.jsxs)(HB.c, {
        level: 3,
        className: "GiftCardStoreTile",
        children: [(0, Vb.jsxs)("div", {
          className: "GiftCardStoreTileCard",
          "aria-hidden": !0,
          children: [(0, Vb.jsx)("img", {
            className: "GiftCardStoreTileCardArt",
            src: jW.e,
            alt: "",
            draggable: !1
          }), (0, Vb.jsx)(Mh.b, {
            name: "gift",
            className: "GiftCardStoreTileBow"
          })]
        }), (0, Vb.jsx)("div", {
          className: "GiftCardStoreTileText",
          children: hh("giftCard:subline")
        }), (0, Vb.jsxs)("div", {
          className: "GiftCardStoreTileButtons",
          children: [(0, Vb.jsxs)(Ah.l, {
            className: "GiftCardStoreTileBuy",
            onClick: eW.c,
            ariaLabel: hh("giftCard:storeTileBuyLabel"),
            children: [hh("general:buy"), " ", (0, Vb.jsx)(Mh.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, Vb.jsx)(Ah._, {
            className: "GiftCardStoreTileRedeem",
            onClick: yW,
            children: hh("giftCardRedeem:redeem")
          })]
        })]
      })
    }
    var rW = Bh(3934);

    function UW() {
      const {
        t: hh
      } = (0, Rh.D)(), bh = (0, dB.e)(), [Bh, Vh] = (0, xh.useState)(!1), kh = (0, xh.useCallback)((() => {
        Vh(!0)
      }), []);
      return null === bh || Bh ? null : (0, Vb.jsxs)(Vb.Fragment, {
        children: [(0, Vb.jsx)(cW.c, {
          title: hh("memberCores:planName")
        }), (0, Vb.jsx)(zW, {
          offer: bh,
          onNoneSold: kh
        })]
      })
    }

    function AW(hh) {
      let {
        mountAtOnce: bh,
        children: Bh
      } = hh;
      const Vh = (0, xh.useRef)(null),
        [kh, Oh] = (0, xh.useState)(bh),
        vh = (0, mn.b)();
      return (0, xh.useLayoutEffect)((() => {
        const hh = Vh.current;
        hh && hh.getBoundingClientRect().top < hh.parentElement.getBoundingClientRect().bottom && Oh(!0)
      }), []), kh || vh ? (0, Vb.jsx)(Vb.Fragment, {
        children: Bh
      }) : (0, Vb.jsx)("div", {
        ref: Vh
      })
    }

    function MW(hh) {
      const [bh, Bh] = (0, xh.useState)(null), [Vh, kh] = (0, xh.useState)(hh.hidden);
      Vh !== hh.hidden && (kh(hh.hidden), hh.hidden || Bh(null));
      const Oh = (0, mn.b)(),
        vh = (0, xh.useRef)(!1);
      return (Oh || hh.mountAtOnce || hh.hidden) && (vh.current = !0), vh.current ? (0, Vb.jsx)(hW.c.Provider, {
        value: hh.hidden,
        children: (0, Vb.jsx)(bT, {
          ...hh,
          livePack: bh,
          setLivePack: Bh
        })
      }) : (0, Vb.jsx)(uW, {
        layout: hh.layout,
        portrait: hh.portrait,
        bundlesShown: null === hh.bundleGift || !(0, Zh.isMobileApp)(),
        dailyDrop: !!hh.dailyDropTile,
        dealBanner: hh.dealBanner ? hh.dealPackCount : 0
      })
    }

    function EW(hh) {
      let {
        count: bh,
        className: Bh
      } = hh;
      return (0, Vb.jsx)(Vb.Fragment, {
        children: Array.from({
          length: bh
        }, ((hh, bh) => (0, Vb.jsx)("div", {
          className: WB()("StoreSkeletonBlock", Bh)
        }, bh)))
      })
    }

    function uW(hh) {
      let {
        layout: bh,
        portrait: Bh,
        bundlesShown: xh,
        dailyDrop: Vh,
        dealBanner: kh
      } = hh;
      const {
        t: Oh
      } = (0, Rh.D)(), {
        packTiles: vh,
        featuredTiles: Zh,
        otherCharacterTiles: nh,
        featuredBand: oh,
        rankHalf: Wh
      } = hT(bh, Bh), Th = xh ? (0, rW.d)().length : 0, Hh = null !== bh.superRank && (0, Vb.jsx)("div", {
        className: WB()("StoreSkeletonBlock StoreSkeletonRank", {
          StoreSkeletonHyperRank: "hyper" === (0, Lb.r)(Date.now()).look,
          StoreSkeletonRankHalf: Wh,
          StoreSkeletonRankEnding: !Wh && bh.superRank.urgent && (0, bB.subscriptionsSold)()
        })
      }), th = (0, Vb.jsx)(EW, {
        count: kh > 0 ? 1 : 0,
        className: WB()("StoreSkeletonDeal", {
          StoreSkeletonDealTwo: kh > 1
        })
      }), fh = (0, Vb.jsx)(EW, {
        count: Th,
        className: "StoreSkeletonBundle"
      });
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: [(Th > 0 || Vh || kh > 0) && (0, Vb.jsxs)("div", {
          className: "PremiumCurrencyBundles StoreSuperGems",
          "aria-busy": "true",
          children: [!Vh && th, (Th > 0 || Vh) && (0, Vb.jsxs)("div", {
            className: WB()("PremiumCurrencyBundleGrid", {
              PremiumCurrencyBundleGridTileOnly: 0 === Th
            }),
            children: [Vh && (0, Vb.jsx)(EW, {
              count: 1,
              className: "StoreSkeletonBundle"
            }), Vh && kh > 0 && (0, Vb.jsx)("div", {
              className: "PremiumCurrencyBundleGridAfterTile",
              children: th
            }), Th > 0 && (0, Vb.jsx)("div", {
              className: "PremiumCurrencyBundleGridBundles",
              children: fh
            })]
          })]
        }), Hh && !Wh && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)(cW.c, {
            title: Oh("store:rank")
          }), Hh]
        }), oh && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)(cW.c, {
            title: Oh("store:featured")
          }), (0, Vb.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, Vb.jsxs)("div", {
              className: WB()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: Wh
              }),
              style: {
                "--featuredCount": Zh.length
              },
              children: [Wh && Hh, (0, Vb.jsx)("div", {
                className: "StoreCharacterGrid",
                children: (0, Vb.jsx)(EW, {
                  count: Zh.length,
                  className: "StoreSkeletonCard"
                })
              })]
            })
          })]
        }), vh.length > 0 && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)(cW.c, {
            title: Oh("store:bundles")
          }), (0, Vb.jsx)("div", {
            className: "StorePackGrid",
            children: (0, Vb.jsx)(EW, {
              count: vh.length,
              className: "StoreSkeletonCard"
            })
          })]
        }), (0, Vb.jsx)(cW.c, {
          title: Oh("store:characters")
        }), (0, Vb.jsx)("div", {
          className: "StoreCharacterGrid",
          children: (0, Vb.jsx)(EW, {
            count: nh.length,
            className: "StoreSkeletonCard"
          })
        })]
      })
    }

    function hT(hh, bh) {
      const Bh = hh.packs.filter((hh => void 0 === (0, to.f)(hh.pack) && !(0, to.l)(hh.pack))),
        xh = hh.packs.filter((hh => void 0 !== (0, to.f)(hh.pack))),
        Vh = hh.packs.filter((hh => (0, to.l)(hh.pack))),
        {
          featured: kh,
          rest: Oh
        } = iW ? function(hh, bh) {
          const Bh = new Map(hh.map((hh => [hh.pack, hh]))),
            xh = hh => hh.flatMap((hh => {
              const bh = Bh.get(hh);
              return bh ? [bh] : []
            })),
            Vh = xh(mW),
            kh = bh ? Vh.slice(0, Vh.length - Vh.length % 2) : Vh,
            Oh = new Set([...mW, ...wW]),
            vh = hh.filter((hh => !Oh.has(hh.pack)));
          return {
            featured: kh,
            rest: [...Vh.slice(kh.length), ...xh(wW), ...vh]
          }
        }(xh, bh) : {
          featured: [],
          rest: xh
        },
        vh = kh.length > 0;
      return {
        packTiles: Bh,
        itemTiles: Vh,
        featuredTiles: kh,
        otherCharacterTiles: Oh,
        featuredBand: vh,
        rankHalf: vh && null !== hh.superRank && "hyper" === (0, Lb.r)(Date.now()).look
      }
    }
    const bT = (0, xh.memo)(BT, ((hh, bh) => bh.hidden));

    function BT(hh) {
      let {
        layout: bh,
        livePack: Bh,
        setLivePack: Vh,
        mountAtOnce: kh,
        bundleGift: Oh,
        superRankTotalDays: vh,
        busy: Zh,
        highlightItem: nh,
        onOpen: oh,
        onAct: Wh,
        onNeedRecipient: Th,
        dailyDropTile: Hh,
        dealBanner: th,
        rankWearer: fh,
        portrait: Xh,
        memberCoresShown: Kh
      } = hh;
      const {
        t: mh
      } = (0, Rh.D)(), wh = (0, DW.m)(), {
        packTiles: lh,
        itemTiles: Ch,
        featuredTiles: ih,
        otherCharacterTiles: Yh,
        featuredBand: Qh,
        rankHalf: Lh
      } = hT(bh, Xh);
      (0, xh.useEffect)((() => {
        !CW && (0, lW.g)("store_featured_v1") && (0, lW.h)("store_featured_v1")
      }), []);
      const ph = null === Bh,
        dh = null !== bh.superRank && (0, Vb.jsx)(kW, {
          state: bh.superRank.state,
          urgent: bh.superRank.urgent,
          daysLeft: bh.superRankDaysLeft,
          totalDays: vh,
          recipientHasSuperRank: bh.recipientHasSuperRank,
          wearer: fh,
          live: ph,
          portrait: Xh,
          half: Lh,
          busy: Zh,
          highlight: "superRank" === nh,
          onOpen: () => {
            oh("superRank")
          },
          onAct: () => {
            Wh("superRank")
          },
          onNeedRecipient: Th
        });
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: [(0, Vb.jsx)(Do.e, {
          className: "StoreSuperGems",
          gift: Oh,
          highlightSku: nh,
          leadingTile: Hh,
          afterLeadingTile: th
        }), dh && !Lh && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)(cW.c, {
            title: mh("store:rank")
          }), dh]
        }), Qh && (0, Vb.jsxs)(Vb.Fragment, {
          children: [(0, Vb.jsx)(cW.c, {
            title: mh("store:featured")
          }), (0, Vb.jsx)("div", {
            className: "StoreFeaturedBand",
            children: (0, Vb.jsxs)("div", {
              className: WB()("StoreFeaturedBandGrid", {
                StoreFeaturedBandWithRank: Lh
              }),
              style: {
                "--featuredCount": ih.length
              },
              children: [Lh && dh, (0, Vb.jsx)(KW, {
                tiles: ih,
                busy: Zh,
                highlightItem: nh,
                onOpen: oh,
                onAct: Wh,
                onNeedRecipient: Th,
                livePack: Bh,
                setLivePack: Vh
              })]
            })
          })]
        }), (0, Vb.jsxs)(AW, {
          mountAtOnce: kh,
          children: [lh.length > 0 && (0, Vb.jsxs)(Vb.Fragment, {
            children: [(0, Vb.jsx)(cW.c, {
              title: mh("store:bundles")
            }), (0, Vb.jsx)("div", {
              className: "StorePackGrid",
              children: lh.map((hh => (0, Vb.jsx)(co.e, {
                pack: hh.pack,
                state: hh.state,
                busy: Zh,
                onOpen: () => {
                  oh(hh.pack)
                },
                onAct: () => {
                  Wh(hh.pack)
                },
                onNeedRecipient: Th
              }, hh.pack)))
            })]
          }), (0, Vb.jsxs)(AW, {
            mountAtOnce: kh,
            children: [(0, Vb.jsx)(cW.c, {
              title: mh("store:characters")
            }), (0, Vb.jsx)(KW, {
              tiles: Yh,
              busy: Zh,
              highlightItem: nh,
              onOpen: oh,
              onAct: Wh,
              onNeedRecipient: Th,
              livePack: Bh,
              setLivePack: Vh
            }), Ch.length > 0 && (0, Vb.jsxs)(Vb.Fragment, {
              children: [(0, Vb.jsx)(cW.c, {
                title: mh("store:premiumItems")
              }), (0, Vb.jsx)(KW, {
                tiles: Ch,
                busy: Zh,
                highlightItem: nh,
                onOpen: oh,
                onAct: Wh,
                onNeedRecipient: Th,
                livePack: Bh,
                setLivePack: Vh
              })]
            }), wh && (0, Vb.jsxs)(Vb.Fragment, {
              children: [(0, Vb.jsx)(cW.c, {
                title: mh("giftCard:storeTileTitle")
              }), (0, Vb.jsx)(PW, {})]
            }), Kh && (0, Vb.jsx)(UW, {})]
          })]
        })]
      })
    }
    var xT = Bh(39430),
      VT = Bh(4776);

    function kT(hh) {
      let {
        giftName: bh,
        onChooseRecipient: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return bh ? (0, Vb.jsxs)("span", {
        className: "StoreDetailRecipient",
        title: xh("store:giftFor", {
          name: bh
        }),
        children: [Yo.e, " ", xh("store:giftFor", {
          name: bh
        })]
      }) : (0, Vb.jsxs)("div", {
        ...(0, Ah.ib)(),
        className: "StoreDetailRecipient StoreDetailRecipientChoose",
        onClick: Bh,
        children: [Yo.e, " ", xh("store:chooseRecipient")]
      })
    }

    function OT(hh) {
      return (0, pb.d)(Date.now()) ? (0, Vb.jsx)(ZT, {
        ...hh
      }) : (0, Vb.jsx)(vT, {
        ...hh
      })
    }

    function vT(hh) {
      let {
        state: bh,
        wearer: Bh,
        mode: xh,
        giftName: Vh,
        busy: kh,
        highlight: Oh,
        purchaseError: vh,
        onBack: Zh,
        onChooseRecipient: nh,
        onAct: oh
      } = hh;
      const {
        t: Wh
      } = (0, Rh.D)(), Th = ZB("gift" !== xh);
      return (0, Vb.jsx)(uo, {
        tierId: Qb.t.id,
        wearer: Bh,
        onBack: Zh,
        recipient: "gift" === xh && (0, Vb.jsx)(kT, {
          giftName: Vh,
          onChooseRecipient: nh
        }),
        cta: (0, Vb.jsx)(co.j, {
          state: bh,
          item: "superRank",
          price: (0, Lb.u)(Date.now()).price,
          busy: kh,
          highlight: Oh,
          onAct: oh,
          onNeedRecipient: nh
        }),
        afterCta: (0, Vb.jsxs)(Vb.Fragment, {
          children: [Th && (0, Vb.jsx)("span", {
            className: "StoreTileNote",
            children: Th.text
          }), (null === Th || void 0 === Th ? void 0 : Th.manageUrl) && (0, Vb.jsx)("a", {
            className: "StoreTileNote StoreManageSubscription",
            href: Th.manageUrl,
            target: "_blank",
            rel: "noreferrer",
            onClick: hh => {
              (0, VT.f)(hh, Th.manageUrl)
            },
            children: Wh("payments:manageSubscription")
          }), vh && (0, Vb.jsx)("span", {
            className: "StoreTileNote StoreTileNoteError",
            children: Wh(vh)
          })]
        })
      })
    }

    function ZT(hh) {
      let {
        state: bh,
        daysLeft: Bh,
        wearer: Vh,
        mode: kh,
        giftName: Oh,
        busy: vh,
        highlight: Zh,
        purchaseError: nh,
        onBack: oh,
        onChooseRecipient: Wh,
        onAct: Th
      } = hh;
      const {
        t: Hh
      } = (0, Rh.D)(), th = Date.now(), fh = "gift" !== kh, Xh = fh && "subscribed" === bh, Kh = fh && !Xh && "pending" !== bh && (0, bB.subscriptionsSold)(), [mh, wh] = (0, xh.useState)(!0);
      return (0, Vb.jsx)(uo, {
        tierId: Qb.g.id,
        wearer: Vh,
        onBack: oh,
        recipient: !fh && (0, Vb.jsx)(kT, {
          giftName: Oh,
          onChooseRecipient: Wh
        }),
        cta: (0, Vb.jsxs)(Vb.Fragment, {
          children: ["recharge" === bh && Bh > 0 && (0, Vb.jsx)("span", {
            className: "StoreTileNote StoreDetailNote",
            children: xW(Hh, Bh)
          }), Kh && (0, Vb.jsx)(nB.b, {
            onOfferedChange: wh,
            prefetch: !0,
            advertisesPass: !0
          }), fh && (0, Vb.jsx)(Mb, {}), !Xh && (0, jo.g)(Qb.g.id, th) && (0, Vb.jsx)(co.j, {
            state: bh,
            item: "superRank",
            price: (0, Lb.u)(th).price,
            busy: vh,
            highlight: Zh,
            quiet: Kh && mh,
            onAct: Th,
            onNeedRecipient: Wh
          })]
        }),
        afterCta: nh && (0, Vb.jsx)("span", {
          className: "StoreTileNote StoreDetailNote StoreTileNoteError",
          children: Hh(nh)
        })
      })
    }
    var RT = Bh(5541);
    var nT = Bh(5251);

    function oT(hh) {
      let {
        state: bh,
        view: Bh,
        claiming: Vh,
        onOpen: kh
      } = hh;
      const {
        t: Oh
      } = (0, Rh.D)(), vh = (0, xh.useRef)(null), Zh = "ready" === Bh.kind;
      return (0, RW.b)(vh, Zh), (0, Vb.jsxs)(HB.c, {
        level: 3,
        ref: vh,
        className: WB()("DailyDropTile", {
          DailyDropTileReady: Zh
        }),
        children: [Zh && (0, Vb.jsx)(Vv.c, {
          top: "0.25rem",
          right: "0.25rem"
        }), (0, Vb.jsx)("div", {
          className: "DailyDropTileTitle",
          children: Oh("dailyDrop:name")
        }), (0, Vb.jsxs)("div", {
          className: "DailyDropTileArt",
          children: [(0, Vb.jsx)(nT.d, {
            className: "DailyDropTileBlock"
          }), (0, Vb.jsxs)("div", {
            className: "DailyDropTileInfo SmallTextLight",
            children: [(0, Vb.jsx)("span", {
              children: Oh("dailyDrop:basicItems")
            }), " ", (0, Vb.jsx)("span", {
              children: Oh("dailyDrop:collected", {
                count: bh.collected.length,
                total: bh.total
              })
            })]
          })]
        }), "ready" === Bh.kind && (0, Vb.jsx)(Ah.l, {
          className: "DailyDropTileOpen",
          onClick: kh,
          loading: Vh,
          children: Oh("dailyDrop:open")
        }), "waiting" === Bh.kind && (0, Vb.jsx)("div", {
          className: "DailyDropTileWait SmallTextBold",
          children: Oh("dailyDrop:nextIn", {
            count: Bh.hours
          })
        })]
      })
    }
    var WT = Bh(3643);
    const TT = Math.PI / 180;

    function HT(hh) {
      return hh / (arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 24) * 2 * Math.PI
    }

    function tT(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const xh = (hh / (2 * Math.PI / Bh) % Bh + Bh) % Bh;
      let Vh = null,
        kh = 1 / 0;
      for (let Oh = 0; Oh < Bh; Oh++) {
        if (!bh[Oh]) continue;
        const hh = Math.abs(Oh - xh),
          vh = Math.min(hh, Bh - hh);
        vh < kh && (Vh = Oh, kh = vh)
      }
      return Vh
    }

    function fT(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 24;
      const xh = tT(hh, bh, Bh);
      if (null === xh) return hh;
      const Vh = HT(xh, Bh) - hh;
      return hh + Vh - 2 * Math.PI * Math.round(Vh / (2 * Math.PI))
    }
    const XT = 32;

    function KT(hh) {
      if (0 === hh.width || 0 === hh.height) return !0;
      const bh = document.createElement("canvas");
      bh.width = XT, bh.height = XT;
      const Bh = bh.getContext("2d", {
        willReadFrequently: !0
      });
      if (!Bh) return !0;
      Bh.drawImage(hh, 0, 0, XT, XT);
      const {
        data: xh
      } = Bh.getImageData(0, 0, XT, XT);
      for (let Vh = 3; Vh < xh.length; Vh += 4)
        if (xh[Vh] > 0) return !1;
      return !0
    }

    function mT(hh) {
      hh.width = 0, hh.height = 0
    }

    function wT() {
      return "hidden" === document.visibilityState
    }
    async function lT(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => 1e3;
      for (;;) {
        await (wT() ? new Promise((hh => {
          const bh = () => {
            wT() || (document.removeEventListener("visibilitychange", bh), hh())
          };
          document.addEventListener("visibilitychange", bh)
        })) : Promise.resolve());
        const Bh = Math.min(bh(), 1e3);
        if (Bh <= 0) return null;
        const xh = await hh.captureFrame(Bh);
        if (null !== xh || !wT()) return null !== xh && KT(xh) ? (mT(xh), null) : xh
      }
    }
    async function CT(hh, bh) {
      const Bh = performance.now();
      let xh = 0,
        Vh = wT() ? Bh : null;
      const kh = () => {
          wT() ? Vh ??= performance.now() : null !== Vh && (xh += performance.now() - Vh, Vh = null)
        },
        Oh = () => {
          const hh = performance.now();
          return 3e3 - (hh - Bh - xh - (null === Vh ? 0 : hh - Vh))
        };
      document.addEventListener("visibilitychange", kh);
      try {
        let Bh = await lT(hh);
        for (; null === Bh && bh() && Oh() > 0;) Bh = await lT(hh, Oh);
        return Bh
      } finally {
        document.removeEventListener("visibilitychange", kh)
      }
    }

    function iT(hh) {
      let {
        cosmetics: bh
      } = hh;
      return (0, Vb.jsx)("div", {
        className: "DailyDropRevealHead",
        children: (0, Vb.jsx)(Kn.e, {
          cosmetics: bh
        })
      })
    }

    function YT(hh) {
      let {
        worn: bh,
        RV: Bh,
        nV: Vh,
        prompting: kh,
        className: Oh
      } = hh;
      const {
        t: vh
      } = (0, Rh.D)(), Zh = (0, xh.useRef)(null), [nh, oh] = (0, xh.useState)(null), [Wh, Th] = (0, xh.useState)(!1), Hh = (0, xh.useMemo)((() => ({
        ...bh,
        [Bh]: Vh
      })), [bh, Bh, Vh]), th = (0, xh.useRef)([]), fh = (0, xh.useRef)(null), Xh = (0, xh.useRef)(0), Kh = (0, xh.useRef)(null), mh = (0, xh.useRef)(!0), wh = (0, xh.useCallback)((() => {
        const hh = fh.current,
          bh = th.current,
          Bh = tT(Xh.current, bh),
          xh = null === Bh ? null : bh[Bh],
          Vh = null === hh || void 0 === hh ? void 0 : hh.getContext("2d");
        hh && xh && Vh && (hh.width === xh.width && hh.height === xh.height || (hh.width = xh.width, hh.height = xh.height), Vh.clearRect(0, 0, hh.width, hh.height), Vh.drawImage(xh, 0, 0))
      }), []);
      async function lh(hh, bh) {
        const Bh = performance.now(),
          xh = () => Zh.current === hh;
        let Vh = 0;
        for (const kh of function() {
            let hh = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 24;
            const bh = [],
              Bh = new Set;
            for (let xh = hh / 2; xh >= 1 && Number.isInteger(xh); xh /= 2)
              for (let Vh = 0; Vh < hh; Vh += xh) Bh.has(Vh) || (Bh.add(Vh), bh.push(Vh));
            for (let xh = 0; xh < hh; xh++) Bh.has(xh) || bh.push(xh);
            return bh
          }()) {
          if (!xh()) break;
          hh.turnCamera(HT(kh));
          const Bh = 0 === kh ? await CT(bh, xh) : await lT(bh);
          if (!xh()) {
            null !== Bh && mT(Bh);
            break
          }
          if (null !== Bh) th.current[kh] = Bh, Vh++, 0 === kh && oh("stills");
          else if (0 === kh) break
        }
        Vh > 0 && console.info(`Lucky Skin Block's Before: ${Vh} stills in ${Math.round(performance.now()-Bh)} ms`)
      }

      function Ch(hh) {
        var bh, Bh;
        (null === (bh = Kh.current) || void 0 === bh ? void 0 : bh.pointerId) === hh.pointerId && (Kh.current = null, mh.current || (Xh.current = fT(Xh.current, th.current), wh(), null === (Bh = Zh.current) || void 0 === Bh || Bh.turnCamera(Xh.current)))
      }(0, xh.useEffect)((() => {
        "stills" === nh && wh()
      }), [nh, wh]), (0, xh.useEffect)((() => () => {
        for (const hh of th.current) hh && mT(hh);
        th.current = []
      }), []);
      const ih = kh,
        Yh = ih ? {
          onPointerDown: hh => {
            null === Kh.current && (hh.currentTarget.setPointerCapture(hh.pointerId), Kh.current = {
              pointerId: hh.pointerId,
              startX: hh.clientX,
              startTurn: Xh.current
            })
          },
          onPointerMove: hh => {
            const bh = Kh.current;
            var Bh;
            null !== bh && bh.pointerId === hh.pointerId && (Xh.current = bh.startTurn - (hh.clientX - bh.startX) * TT, wh(), mh.current || null === (Bh = Zh.current) || void 0 === Bh || Bh.turnCamera(Xh.current))
          },
          onPointerUp: Ch,
          onPointerCancel: Ch
        } : {};
      return (0, Vb.jsxs)("div", {
        className: WB()("DailyDropRevealFigures", {
          DailyDropRevealFiguresTurnable: ih
        }, Oh),
        children: [(0, Vb.jsxs)("div", {
          className: "DailyDropRevealFigure",
          children: [(0, Vb.jsxs)(HB.c, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            ...Yh,
            children: ["stills" === nh && (0, Vb.jsx)("canvas", {
              ref: fh,
              className: "DailyDropRevealBeforeStill"
            }), "head" === nh && (0, Vb.jsx)(iT, {
              cosmetics: bh
            }), null === nh && (0, Vb.jsx)(sO.h, {
              outfit: bh
            })]
          }), (0, Vb.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: vh("dailyDrop:before")
          })]
        }), (0, Vb.jsx)(Mh.b, {
          name: "arrow-right",
          className: "DailyDropRevealArrow"
        }), (0, Vb.jsxs)("div", {
          className: "DailyDropRevealFigure DailyDropRevealAfter",
          children: [(0, Vb.jsxs)(HB.c, {
            level: 2,
            surface: "card",
            className: "DailyDropRevealFigureArt",
            children: [(0, Vb.jsx)("div", {
              className: WB()("DailyDropRevealLive", {
                DailyDropRevealLiveDrawn: Wh
              }),
              children: (0, Vb.jsx)(Xn.d, {
                ref: Zh,
                loadingCover: !1,
                onReady: () => {
                  var hh, Bh;
                  null === (hh = Zh.current) || void 0 === hh || hh.resetCamera(), null === (Bh = Zh.current) || void 0 === Bh || Bh.setAllCosmetics(bh)
                },
                onDrawn: () => {
                  requestAnimationFrame((() => {
                    !async function() {
                      const hh = Zh.current;
                      if (!hh) return;
                      const bh = hh.getDevTools();
                      try {
                        bh && await lh(hh, bh)
                      } catch (kh) {
                        console.warn("Couldn't read the character preview for the Lucky Skin Block's Before", kh)
                      } finally {
                        mh.current = !1
                      }
                      if (Zh.current !== hh) return;
                      th.current[0] || (console.warn("The character preview gave no front still: the Lucky Skin Block's Before shows the head"), (0, Qx.v)("daily_drop.before_head", "no_front_still"), oh("head")), null === Kh.current && (Xh.current = fT(Xh.current, th.current)), hh.turnCamera(Xh.current), wh(), hh.updateCosmetic(Bh, Vh);
                      const xh = new Promise((hh => {
                        setTimeout(hh, 1e4)
                      }));
                      await Promise.race([hh.ensureReadyForCapture(Bh), xh]).catch((hh => {
                        console.error("Failed to draw the Lucky Skin Block's piece on the character preview", hh)
                      })), Zh.current === hh && Th(!0)
                    }()
                  }))
                }
              })
            }), !Wh && (0, Vb.jsx)(sO.h, {
              outfit: Hh
            }), (0, Vb.jsx)("div", {
              className: "DailyDropRevealTurn",
              ...Yh
            })]
          }), (0, Vb.jsx)("span", {
            className: "DailyDropRevealFigureLabel SmallTextBold",
            children: vh("dailyDrop:after")
          })]
        })]
      })
    }
    const QT = {
        closed: "opening",
        opening: "revealed",
        revealed: "shrinking",
        shrinking: "equip",
        equip: "equip",
        remind: "remind"
      },
      LT = {
        opening: 900,
        shrinking: 700
      };

    function pT(hh) {
      let {
        drop: bh,
        onClose: Bh
      } = hh;
      const {
        t: Vh
      } = (0, Rh.D)(), {
        userContext: Oh
      } = (0, kh.e)(), {
        state: vh,
        view: Zh
      } = (0, Qx.y)(), [nh, oh] = (0, xh.useState)("closed"), [Wh] = (0, xh.useState)((() => ({
        ...Oh.getPlayerCosmetics()
      }))), [th] = (0, xh.useState)((() => (0, Qx.k)(bh, Wh))), [fh, Kh] = (0, xh.useState)(!1), [mh, wh] = (0, xh.useState)(!1), [lh] = (0, xh.useState)((() => null === vh ? Promise.resolve(null) : Ix(vh))), [Ch, ih] = (0, xh.useState)(null), Qh = (0, eB.b)(), {
        gameState: Lh
      } = (0, Th.m)(["gameState"]);
      async function ph() {
        const hh = await lh;
        Qh.current && (null === hh ? (Bh(), async function(hh) {
          let bh = null;
          try {
            const Bh = await dx();
            null === hh || hh.remindersOn || null !== Yh.e.getItem(Bh) || (bh = Bh)
          } catch (xh) {
            console.error("Failed to tell whether Lucky Skin Block reminders were ever chosen:", xh)
          }
          if (null === bh) return void await (0, Lx.h)("dailyDrop");
          const Bh = bh;
          await (0, Lx.h)("dailyDrop", {
            copy: {
              title: "mobilePushNotifications:optInTitle",
              subtitle: "mobilePushNotifications:offerSubtitleDailyDrop"
            },
            onAllow: () => {
              Yh.e.setItem(Bh, !0), Sx(null)
            }
          })
        }(vh)) : ((0, Lx.d)(), ih(hh), oh("remind")))
      }

      function dh(hh) {
        null !== Ch && function(hh, bh) {
          Yh.e.setItem(hh.askedKey, !0), (0, Cx.k)(), (0, Qx.v)("daily_drop.remind", bh ? "yes" : "no"), bh && Sx(hh.requester)
        }(Ch, hh), Bh()
      }(0, xh.useEffect)((() => {
        (0, Qx.v)("daily_drop.reveal_step", nh)
      }), [nh]), (0, xh.useEffect)((() => {
        const hh = LT[nh];
        if (void 0 === hh) return;
        const bh = setTimeout((() => {
          oh(QT[nh])
        }), hh);
        return () => {
          clearTimeout(bh)
        }
      }), [nh]);
      const Ih = Vh(`dailyDrop:kind_${th.RV}`),
        Jh = vh && Vh("dailyDrop:collected", {
          count: vh.collected.length,
          total: vh.total
        }),
        Sh = "revealed" === nh || "shrinking" === nh,
        ah = "equip" !== nh && "remind" !== nh;
      return (0, Vb.jsx)(rO.c, {
        className: "DailyDropRevealScreen",
        close: "remind" === nh ? () => {
          dh(!1)
        } : Bh,
        togglePointerLock: !1,
        closeOnPressBackground: !1,
        children: (0, Vb.jsxs)(HB.c, {
          level: 3,
          size: "large",
          surface: "panel",
          className: WB()("DailyDropReveal", {
            DailyDropRevealOpening: "opening" === nh,
            DailyDropRevealShrinking: "shrinking" === nh,
            DailyDropRevealFiguresShown: "shrinking" === nh || "equip" === nh || "remind" === nh
          }),
          children: [(0, Vb.jsxs)("div", {
            className: "DailyDropRevealStage",
            children: [(0, Vb.jsx)(YT, {
              className: "DailyDropRevealStageFigures",
              worn: Wh,
              RV: th.RV,
              nV: th.nV,
              prompting: !ah
            }), ("closed" === nh || "opening" === nh) && (0, Vb.jsx)(nT.d, {
              className: "DailyDropRevealBlock",
              open: "opening" === nh
            }), Sh && (0, Vb.jsx)("div", {
              className: "DailyDropRevealPiece",
              children: (0, Vb.jsx)("img", {
                src: `/textures/charSkins/previews/${(0,WT.j)(th.RV,th.nV).previewTex}.png`,
                alt: Ih,
                draggable: !1
              })
            })]
          }), ah && (0, Vb.jsxs)(Vb.Fragment, {
            children: [(0, Vb.jsxs)("div", {
              className: "DailyDropRevealCaption",
              children: [(0, Vb.jsx)("div", {
                className: "DailyDropRevealTitle SmallTextBold",
                children: Sh ? Ih : Vh("dailyDrop:name")
              }), "closed" === nh && (0, Vb.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Vh("dailyDrop:tapToOpen")
              }), "revealed" === nh && (0, Vb.jsx)("div", {
                className: "DailyDropRevealHint SmallTextLight",
                children: Vh("dailyDrop:tapToContinue")
              })]
            }), (0, Vb.jsx)("button", {
              type: "button",
              className: "DailyDropRevealTap",
              "data-click-sound": "off",
              "data-pad-default-focus": !0,
              "aria-label": Vh("closed" === nh ? "dailyDrop:tapToOpen" : "dailyDrop:tapToContinue"),
              onClick: () => {
                oh(QT[nh])
              }
            })]
          }), "equip" === nh && (0, Vb.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Vb.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Ih
            }), (0, Vb.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Vh("dailyDrop:equipQuestion")
            }), (0, Vb.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Vb.jsx)(Ah.c, {
                className: "DailyDropRevealButton",
                disabled: fh,
                touchPressOn: "pointerup",
                onClick: () => {
                  (0, Qx.v)("daily_drop.not_now", bh), ph()
                },
                children: Vh("dailyDrop:notNow")
              }), (0, Vb.jsx)(Ah.c, {
                className: "DailyDropRevealButton",
                loading: fh,
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  !async function() {
                    (0, Qx.v)("daily_drop.equip", bh), Kh(!0), wh(!1);
                    try {
                      await (0, Qx.g)(Oh, th.RV, th.nV)
                    } catch (hh) {
                      return console.error("Failed to equip the Lucky Skin Block's piece", hh), Kh(!1), void wh(!0)
                    }
                    await ph()
                  }()
                },
                children: Vh("dailyDrop:equip")
              })]
            }), mh && (0, Vb.jsx)("div", {
              className: "DailyDropRevealError SmallTextBold",
              children: Vh("dailyDrop:equipFailed")
            }), !(0, Th.f)(Lh) && (0, Vb.jsxs)(SB.b, {
              disabled: fh,
              onClick: () => {
                var hh;
                (0, Qx.v)("daily_drop.customise", bh), hh = th.RV, (0, DO.c)(), jx.i.OW(GO, hh), Hh.f.openPage(Xh.o.CUSTOMISATION), Bh()
              },
              children: [Vh("dailyDrop:customise"), " ", (0, Vb.jsx)(Mh.b, {
                name: "arrow-right",
                className: "DailyDropRevealCustomiseArrow"
              })]
            }), Jh && (0, Vb.jsxs)("div", {
              className: "DailyDropRevealProgress SmallTextLight",
              children: [Jh, "waiting" === (null === Zh || void 0 === Zh ? void 0 : Zh.kind) && ` \xb7 ${Vh("dailyDrop:nextInInline",{count:Zh.hours})}`]
            })]
          }), "remind" === nh && (0, Vb.jsxs)("div", {
            className: "DailyDropRevealEquip",
            children: [(0, Vb.jsx)("div", {
              className: "DailyDropRevealQuestion SmallTextBold",
              children: Vh("dailyDrop:remindTitle")
            }), (0, Vb.jsx)("div", {
              className: "DailyDropRevealKind SmallTextLight",
              children: Vh("dailyDrop:remindSubtitle")
            }), (0, Vb.jsxs)("div", {
              className: "DailyDropRevealButtons",
              children: [(0, Vb.jsx)(Ah.c, {
                className: "DailyDropRevealButton",
                padDefaultFocus: !0,
                touchPressOn: "pointerup",
                onClick: () => {
                  dh(!1)
                },
                children: Vh("dailyDrop:remindNo")
              }), (0, Vb.jsx)(Ah.l, {
                className: "DailyDropRevealButton",
                touchPressOn: "pointerup",
                onClick: () => {
                  dh(!0)
                },
                children: Vh("dailyDrop:remindYes")
              })]
            })]
          })]
        })
      })
    }
    var dT = Bh(5962);

    function IT(hh, bh) {
      const {
        t: Bh
      } = (0, Rh.D)(), Vh = en((0, Qx.y)().view), kh = function(hh, bh, Bh) {
        const {
          state: Vh,
          view: kh
        } = (0, Qx.y)(), [Oh, vh] = (0, xh.useState)(!1), [Zh, Rh] = (0, xh.useState)(!1), [nh, oh] = (0, xh.useState)(null), Wh = (0, xh.useRef)(null), Th = (0, xh.useRef)(!1), th = bh && "ready" === (null === kh || void 0 === kh ? void 0 : kh.kind);
        (0, xh.useEffect)((() => {
          hh ? th && !Th.current && (Th.current = !0, (0, Qx.v)("daily_drop.shown", "tile")) : Th.current = !1
        }), [hh, th]), (0, xh.useEffect)((() => {
          hh || (lh(), Rh(!1))
        }), [hh]);
        const fh = (0, xh.useRef)(!1),
          Kh = null !== nh;
        (0, xh.useEffect)((() => {
          hh && !1 === Bh ? fh.current ? Hh.f.closePage(Xh.o.COSMETIC_SHOP) : Kh || Hh.f.openPage(Xh.o.CUSTOMISATION) : fh.current = hh && null === Bh
        }), [hh, Bh, Kh]);
        const mh = (0, xh.useRef)(!1),
          wh = (0, xh.useRef)(hh);

        function lh() {
          null !== Wh.current && (Wh.current = null, oh(null))
        }
        return wh.current = hh, {
          state: Vh,
          view: kh,
          claiming: Oh,
          claimFailed: Zh,
          reveal: nh,
          open: async function() {
            if (!mh.current) {
              mh.current = !0, vh(!0), Rh(!1);
              try {
                const {
                  state: hh,
                  drop: bh
                } = await (0, Qx.d)();
                if (null === hh || null === bh) return;
                if (!wh.current) return;
                (0, Qx.v)("daily_drop.open", bh), Wh.current = {
                  state: hh,
                  drop: bh
                }, oh(Wh.current)
              } catch (hh) {
                console.error("Failed to claim the Lucky Skin Block", hh), wh.current && Rh(!0)
              } finally {
                mh.current = !1, vh(!1)
              }
            }
          },
          closeReveal: lh
        }
      }(hh, bh, Vh), Oh = null !== kh.view || null !== kh.reveal;
      return {
        shown: Oh || null !== Vh ? Oh : null,
        tile: kh.state && kh.view && (0, Vb.jsx)(oT, {
          state: kh.state,
          view: kh.view,
          claiming: kh.claiming,
          onOpen: kh.open
        }),
        claimFailed: kh.claimFailed && (0, Vb.jsx)("div", {
          className: "StoreNotice StoreNoticeError",
          children: Bh("dailyDrop:claimFailed")
        }),
        reveal: kh.reveal && (0, Vb.jsx)(pT, {
          drop: kh.reveal.drop,
          onClose: kh.closeReveal
        })
      }
    }

    function JT(hh) {
      let {
        show: bh
      } = hh;
      const Bh = IT(bh, bh);
      return (0, ub.J)(bh && !0 === Bh.shown, (0, ub.L)(), (hh => {
        (0, Qx.v)("daily_drop.store_only_open", hh)
      })), bh && !1 !== Bh.shown ? null === Bh.shown ? (0, Vb.jsx)(Eh.c, {}) : (0, Vb.jsx)(Uh.d, {
        className: "Store",
        children: (0, Vb.jsxs)("div", {
          className: "StoreScroller StoreDailyDropOnly",
          children: [Bh.claimFailed, Bh.tile && (0, Vb.jsxs)("div", {
            className: "StoreDailyDropOnlyTile",
            children: [Bh.tile, (0, Vb.jsx)(dT.e, {})]
          }), Bh.reveal]
        })
      }) : null
    }
    var ST = Bh(2076),
      aT = Bh(6015),
      NT = Bh(7290),
      gT = Bh(1569);

    function FT(hh) {
      let {
        close: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), [Vh, kh] = (0, xh.useState)(!1), Oh = (vh = window.location.origin, Zh = Bh("giftCard:heading"), {
        link: `${vh}${ST.h}`,
        text: Zh
      });
      var vh, Zh;
      return (0, Vb.jsxs)("div", {
        className: "GiftCardExitPrompt",
        children: [(0, Vb.jsx)(gT.e, {
          children: Bh("giftCardExitPrompt:title")
        }), (0, Vb.jsx)("div", {
          className: "GiftCardExitPromptText",
          children: Bh("giftCardExitPrompt:text")
        }), (0, Vb.jsxs)("div", {
          className: "GiftCardExitPromptActions",
          children: [(0, Vb.jsxs)(Ah.l, {
            className: "GiftCardExitPromptView",
            padDefaultFocus: !0,
            onClick: () => {
              (0, eW.c)(), bh()
            },
            children: [Bh("giftCardExitPrompt:view"), " ", (0, Vb.jsx)(Mh.b, {
              name: "arrow-up-right-from-square"
            })]
          }), (0, Vb.jsx)(aT.b, {
            getLink: () => Oh.link,
            shareText: Oh.text,
            label: hh => hh ? (0, Vb.jsxs)(Vb.Fragment, {
              children: [(0, Vb.jsx)(Mh.b, {
                name: "up-from-bracket"
              }), " ", Bh("giftCardExitPrompt:share")]
            }) : (0, Vb.jsxs)(Vb.Fragment, {
              children: [(0, Vb.jsx)(Mh.b, {
                name: "copy"
              }), " ", Bh("giftCardExitPrompt:copyLink")]
            })
          })]
        }), (0, Vb.jsxs)("label", {
          className: "GiftCardExitPromptNever SmallTextLight",
          children: [(0, Vb.jsx)(NT.c, {
            checked: Vh,
            onChange: hh => {
              var bh;
              bh = hh.target.checked, kh(bh), (0, GW.h)(bh)
            }
          }), Bh("giftCardExitPrompt:neverAgain")]
        }), (0, Vb.jsx)(Ah.R, {
          className: "GiftCardExitPromptCancel",
          onClick: bh,
          children: Bh("general:cancel")
        })]
      })
    }

    function sT(hh) {
      const bh = (0, DW.m)(),
        Bh = (0, xh.useRef)(null);
      (0, xh.useEffect)((() => {
        if (hh) return void(Bh.current = (0, GW.d)());
        const xh = Bh.current;
        if (null === xh) return;
        Bh.current = null;
        const Vh = () => {
            var hh, bh;
            return "pause" === (null !== (hh = null === (bh = (0, th.I)(Th.d.get("menuStack"))) || void 0 === bh ? void 0 : bh.kind) && void 0 !== hh ? hh : "pause")
          },
          kh = () => (0, Th.f)(Th.d.get("gameState")),
          Oh = (0, GW.l)(Date.now());
        (0, GW.c)({
          giftCardsInStore: bh,
          menuClosed: Vh(),
          inGame: kh(),
          idleVisit: (0, GW.o)(xh) && "giftCardRedeem" !== (0, ub.j)(),
          ...(0, GW.g)(),
          today: Oh
        }) && function(hh) {
          if (!(0, OW.k)(window.location.pathname)) return void hh();
          let bh = 0;
          const Bh = () => {
            bh++, (0, OW.k)(window.location.pathname) && bh < 60 ? requestAnimationFrame(Bh) : ((0, OW.k)(window.location.pathname) && console.warn("Store: its URL stayed after it closed"), requestAnimationFrame(hh))
          };
          requestAnimationFrame(Bh)
        }((() => {
          Vh() && !kh() && (0, GW.g)().lastShownDay !== Oh && ((0, GW.i)(Oh), Sb.NotificationProvider.showCustomPopup({
            body: hh => (0, Vb.jsx)(FT, {
              close: hh
            }),
            disableExitButton: !0,
            unlockPointerKey: "GiftCardExitPrompt"
          }))
        }))
      }), [hh])
    }
    var qT = Bh(5263),
      zT = Bh(5643),
      cT = Bh(39917),
      DT = Bh(39930);

    function jT(hh) {
      let {
        view: bh,
        highlight: Bh,
        scrollSignal: Vh,
        onScrolledIntoView: kh
      } = hh;
      const {
        t: Oh
      } = (0, Rh.D)(), {
        purchaseUnderWay: vh,
        notice: Zh,
        needsLogin: nh,
        buyPack: oh
      } = (0, DT.e)("banner");
      (0, qT.V)(bh.arm, "banner");
      const Wh = (0, xh.useRef)(null);
      return (0, xh.useEffect)((() => {
        var hh;
        Vh > 0 && (null === (hh = Wh.current) || void 0 === hh || hh.scrollIntoView({
          block: "nearest"
        }), kh())
      }), [Vh]), (0, Vb.jsxs)(HB.c, {
        level: 3,
        size: "medium",
        ref: Wh,
        className: "NewPlayerDealBanner",
        children: [(0, Vb.jsxs)("div", {
          className: "NewPlayerDealBannerHead",
          children: [(0, Vb.jsx)("div", {
            className: "NewPlayerDealBannerTitle",
            children: Oh("newPlayerDeal:title")
          }), (0, Vb.jsx)(cT.b, {
            endsAt: bh.endsAt
          })]
        }), (0, Vb.jsx)(cT.d, {
          view: bh,
          needsLogin: nh,
          busy: vh,
          highlight: Bh,
          onBuy: hh => {
            oh(bh, hh)
          }
        }), (0, Vb.jsx)(zT.e, {
          notice: Zh,
          className: "SmallTextBold NewPlayerDealNotice",
          boxed: !0
        })]
      })
    }
    Bh(39926);
    var eT = Bh(5269);

    function GT(hh) {
      let {
        wallet: bh,
        close: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return (0, Vb.jsxs)("div", {
        className: "NewPlayerDealGiftNotice",
        children: [(0, Vb.jsxs)("div", {
          className: "NewPlayerDealGiftNoticeRows",
          children: [(0, Vb.jsx)("span", {
            children: xh("newPlayerDeal:giftable")
          }), (0, Vb.jsx)(pB.j, {
            amount: (0, ab.getGiftableBalance)(bh)
          }), (0, Vb.jsx)("span", {
            children: xh("newPlayerDeal:ungiftable")
          }), (0, Vb.jsx)(pB.j, {
            amount: bh.ungiftable
          })]
        }), (0, Vb.jsx)("div", {
          className: "NewPlayerDealGiftNoticeWhy",
          children: xh("newPlayerDeal:ungiftableWhy")
        }), (0, Vb.jsx)(Ah.l, {
          className: "NewPlayerDealGiftNoticeOk",
          onClick: Bh,
          children: xh("general:ok")
        })]
      })
    }

    function yT(hh) {
      Sb.NotificationProvider.showCustomPopup({
        body: bh => (0, Vb.jsx)(GT, {
          wallet: hh,
          close: bh
        }),
        middleScreenPopupClassName: "NewPlayerDealGiftNoticePopup",
        disableExitButton: !0
      })
    }
    const PT = {
        kind: "board"
      },
      rT = {
        display: "none"
      };
    let UT = !1;

    function AT(hh) {
      let {
        show: bh,
        onHomepage: Bh,
        onPackPage: Vh
      } = hh;
      const {
        userContext: Oh
      } = (0, kh.e)(), vh = (0, Hh.i)();
      ao(bh && vh && Bh, Vh), (0, xh.useEffect)((() => {
        vh && (0, xT.prefetchStoreOffers)(Bh)
      }), [vh, Bh]), (0, xh.useEffect)((() => {
        vh && !bh && Bh && (0, No.z)()
      }), [vh, bh, Bh]);
      const Zh = Date.now(),
        Rh = (0, Yo.u)({
          superRankDaysLeft: (0, Yo.w)(Oh.superRankInfo, (0, Lb.u)(Zh).product.tierId, Zh),
          openedThisSession: UT || bh,
          seenNewItems: (0, ub.l)()
        });
      return (0, xh.useEffect)((() => {
        (0, ub.D)(Rh)
      }), [Rh]), null
    }(0, ub.B)(xT.prefetchStoreOffers);
    const MT = (0, xh.memo)((function(hh) {
      var bh, Bh;
      let {
        show: Vh
      } = hh;
      const {
        t: Oh
      } = (0, Rh.D)(), {
        userContext: vh
      } = (0, kh.e)(), Zh = (0, bB.usePurchasesAllowed)(), nh = vh !== Zb.NULL_USER_CONTEXT, oh = (0, Qo.l)(vh, Vh), [Wh, Hh] = (0, Ho.b)(), {
        pageTabs: th
      } = (0, xh.useContext)(rh.f), {
        page: fh,
        urlMode: Xh,
        goTo: Kh
      } = (0, Lo.h)(), mh = function(hh) {
        return "superRank" === hh.kind ? "superRank" : "pack" === hh.kind ? hh.pack : null
      }(fh), {
        gameState: wh
      } = (0, Th.m)(["gameState"]), lh = "landingPage" === wh;
      (0, yb.h)(Vh), sT(Vh);
      const Ch = (0, DW.m)(),
        [ih, Yh] = (0, xh.useState)(0),
        Qh = (0, xh.useRef)(0),
        [Lh, ph] = (0, xh.useState)(null),
        [dh, Ih] = (0, xh.useState)(null),
        [Jh, Sh] = (0, xh.useState)(null),
        [ah, Nh] = (0, xh.useState)(null),
        [Fh, sh] = (0, xh.useState)(0),
        qh = (0, xh.useRef)(null),
        zh = (0, xh.useRef)(null),
        [ch, Dh] = (0, xh.useState)(!1),
        jh = (0, xh.useRef)(null),
        eh = (0, xh.useRef)(null),
        Gh = (0, xh.useRef)(null),
        yh = (0, xh.useRef)(null),
        Ph = (0, xh.useRef)(!1),
        Ah = (0, xh.useRef)(0);
      (0, xh.useEffect)((() => () => {
        Ah.current++
      }), [Vh, fh.kind]);
      const Mh = (0, ub.L)(),
        Eh = (0, xh.useRef)(0);

      function uh() {
        Yh((hh => hh + 1))
      }(0, xh.useEffect)((() => {
        if (Vh) {
          if (UT = !0, (0, ub.o)(), Mh && Mh.seq !== Eh.current) {
            var hh;
            Eh.current = Mh.seq, "loginResume" !== Mh.source && (0, ub.G)();
            const bh = (0, ub.e)(Mh);
            Xh || Kh(bh), Nh(null !== (hh = Mh.highlight) && void 0 !== hh ? hh : null);
            const Bh = "newPlayerDeal" === Mh.source || "loginResume" === Mh.source && void 0 !== Mh.highlight && (0, qT.d)(vh).includes(Mh.highlight);
            sh((hh => Bh ? hh + 1 : 0)), Ih(null), "gift" === Mh.mode && Mh.giftRecipientName ? oh.choose(Mh.giftRecipientName, "prefilled") : oh.clear(), "gift" !== Mh.mode || Mh.giftRecipientName || uh()
          }
        } else sh(0)
      }), [Vh, Mh]), (0, ub.J)(Vh, Mh, (hh => {
        (0, gh.reportAnalyticsClick)({
          id: "store.open",
          value: hh
        })
      }));
      const hb = (0, qT.T)(),
        bb = null !== ah && null === hb && null === (0, qT.h)((0, qT.c)(vh)) && (0, qT.d)(vh).includes(ah);
      (0, xh.useEffect)((() => {
        if (!ah) return;
        const hh = setTimeout((() => {
          Nh(null)
        }), bb ? 15e3 : 4e3);
        return () => {
          clearTimeout(hh)
        }
      }), [ah, bb]), (0, xh.useLayoutEffect)((() => {
        if (!Vh) return Gh.current = null, void(yh.current = null);
        var hh, bh;
        if (mh) return Gh.current = mh, void(null === (hh = zh.current) || void 0 === hh || null === (bh = hh.querySelector(".StoreDetailBackButton, .CosmeticShopDetailBackButton")) || void 0 === bh || bh.focus());
        const Bh = qh.current;
        if (Bh && Gh.current) {
          const hh = yh.current;
          null !== hh && (Bh.scrollTop = hh);
          const bh = Bh.querySelector(`[data-store-item="${Gh.current}"]`);
          if (bh) {
            const xh = bh.getBoundingClientRect(),
              Vh = Bh.getBoundingClientRect();
            bh.focus({
              preventScroll: null !== hh && xh.bottom > Vh.top && xh.top < Vh.bottom
            })
          }
          Gh.current = null
        }
      }), [mh, Vh]), (0, xh.useEffect)((() => {
        Ih(null)
      }), [oh.query, mh]), (0, xh.useEffect)((() => {
        if (!Jh) return;
        const hh = setTimeout((() => {
          Sh(null)
        }), 8e3);
        return () => {
          clearTimeout(hh)
        }
      }), [Jh]);
      const Bb = vh.superRankInfo,
        xb = vh.getOwnedCosmeticPacks(),
        kb = (0, Yo.r)(oh.query),
        Ob = (0, Yo.g)({
          mode: kb,
          playerKnown: nh,
          superRankInfo: Bb,
          soldTierId: (0, Lb.u)(Date.now()).product.tierId,
          now: Date.now(),
          ownedPacks: xb,
          packs: to.s,
          recipient: oh.recipient
        }),
        vb = vh.isLoggedIn();
      (0, xh.useEffect)((() => {
        if (!vb || !Vh) return;
        const hh = (0, qT.d)(vh),
          bh = (0, ub.G)((bh => !0 !== bh.newPlayerDeal && !hh.includes(bh.item))),
          Bh = bh && (0, Yo.n)(bh, to.s);
        bh && Bh && ((0, gh.reportAnalyticsClick)({
          id: "store.login_resume",
          value: bh.item
        }), (0, ub.s)(Bh))
      }), [vb, Vh]);
      const Rb = Vh && "gift" === kb,
        nb = (0, xh.useRef)(Rb);
      nb.current = Rb;
      const Wb = "none" !== oh.recipient.status,
        Tb = (0, xh.useRef)(!1);
      (0, xh.useEffect)((() => {
        Rb ? Wb && !Tb.current && (Tb.current = !0, async function(hh) {
          var bh;
          if ("gift" === (null === (bh = (0, eT.i)()) || void 0 === bh ? void 0 : bh.show)) return void yT(eT.b);
          const Bh = await (0, ab.getPremiumCurrencyWallet)();
          null !== Bh && Bh.ungiftable > 0 && hh() && yT(Bh)
        }((() => nb.current))) : Tb.current = !1
      }), [Rb, Wb]);
      const Hb = "self" === kb,
        tb = IT(Vh, Vh && Hb && "board" === fh.kind),
        fb = (0, Vb.jsx)(AT, {
          show: Vh,
          onHomepage: lh,
          onPackPage: "pack" === fh.kind
        });
      if (!Vh || !Zh) return ch && Dh(!1), (0, Vb.jsx)(Vb.Fragment, {
        children: fb
      });
      const Xb = Hh > Wh,
        Kb = Xb && Wh <= 700,
        mb = !Kb && Hh <= 420,
        wb = "gift" === kb ? (0, Yo.j)(oh.recipient) : null,
        lb = null !== Lh,
        Cb = "gift" === kb ? {
          name: wb,
          cosmetics: oh.recipientCosmetics,
          gift: !0
        } : {
          name: nh && vh.getPlayerName() || null,
          cosmetics: vh.getPlayerCosmetics(),
          gift: !1
        };

      function ib(hh, bh) {
        (0, gh.reportAnalyticsClick)({
          id: "store.purchase_done",
          value: `${bh?"gift":"self"}:${hh}`
        }), bh && (oh.recordGift(bh.name, hh), Yb(bh))
      }

      function Yb(hh) {
        (0, Qo.i)({
          name: hh.name,
          cosmetics: hh.cosmetics
        }), Kh(PT), Sh((bh => {
          var Bh;
          return {
            name: hh.name,
            seq: (null !== (Bh = null === bh || void 0 === bh ? void 0 : bh.seq) && void 0 !== Bh ? Bh : 0) + 1
          }
        }))
      }
      async function Qb(hh) {
        var bh, Bh;
        if (Ph.current) return;
        Ih(null), Nh(null);
        const xh = "gift" === kb ? {
          name: (0, Yo.j)(oh.recipient),
          cosmetics: oh.recipientCosmetics
        } : null;
        if (xh && !xh.name) return void uh();
        const Vh = "superRank" === hh ? (0, Lb.u)(Date.now()).id : (0, fo.b)(hh),
          kh = (0, ub.j)();
        Ph.current = !0;
        const Oh = "superRank" !== hh || (0, Ko.b)();
        if (!0 !== Oh) {
          ph(hh);
          const bh = Ah.current,
            Bh = await Oh;
          if (ph(null), !Bh || Ah.current !== bh) return void(Ph.current = !1)
        }
        const vh = await (0, Co.i)(Vh, null !== (bh = null === xh || void 0 === xh ? void 0 : xh.name) && void 0 !== bh ? bh : null, ob.d, kh);
        if (Ph.current = !1, !vh) return;
        ph(hh);
        const Zh = await ab.premiumCurrencyWalletStore.purchase(Vh, null !== (Bh = null === xh || void 0 === xh ? void 0 : xh.name) && void 0 !== Bh ? Bh : null, vh, kh);
        if (ph(null), Zh) return Zh === Xo.f.rankTierNotSold && (0, yb.d)(Vh), void Ih(Zh);
        ib(hh, xh), xh ? (0, io.j)(vh) : (0, RT.c)(Vh)
      }
      const pb = WB()("Store", {
        StoreGift: "gift" === kb,
        StorePortrait: Kb,
        StoreCompact: mb
      });
      let db = null;
      if ("pack" === fh.kind) {
        const hh = fh.pack,
          bh = Ob.packs.find((bh => bh.pack === hh)),
          Bh = "error" === oh.recipient.status ? oh.recipient.error : null,
          xh = null !== dh && void 0 !== dh ? dh : Bh;
        db = (0, Vb.jsx)(Uh.d, {
          ref: zh,
          className: "CosmeticShopContainer",
          clearFoot: !0,
          children: (0, Vb.jsx)(wo.b, {
            pack: hh,
            onBack: () => {
              Kh(PT)
            },
            onPurchased: () => {
              ib(hh, null)
            },
            giftCta: bh && (0, Vb.jsx)(co.j, {
              state: "gift" === kb ? bh.state : "needsRecipient",
              item: hh,
              price: (Ib = hh, "superRank" === Ib ? (0, Lb.u)(Date.now()).price : (0, fo.e)(Ib)),
              busy: lb,
              onAct: () => {
                Qb(hh)
              },
              onNeedRecipient: () => {
                jh.current ? jh.current.focus() : eh.current ? eh.current.open() : (Kh(PT), uh())
              },
              highlight: ah === hh
            }),
            giftNote: xh && Oh(xh),
            recipientInput: (0, Vb.jsx)(zo, {
              giftRecipient: oh,
              selfName: nh ? vh.getPlayerName() : "",
              inputRef: jh,
              pickerRef: eh
            }),
            onBuyForYourself: oh.clear,
            ownedPacks: xb,
            startAsGift: "gift" === kb,
            highlightCta: ah === hh
          }, hh)
        })
      }
      var Ib;
      "superRank" === fh.kind && null !== Ob.superRank && (db = (0, Vb.jsx)(Uh.d, {
        ref: zh,
        className: WB()(pb, "StoreDetailView"),
        clearFoot: !0,
        children: (0, Vb.jsx)(OT, {
          state: Ob.superRank.state,
          daysLeft: Ob.superRankDaysLeft,
          wearer: Cb,
          mode: kb,
          giftName: wb,
          busy: lb,
          highlight: "superRank" === ah,
          purchaseError: dh,
          onBack: () => {
            Kh(PT)
          },
          onChooseRecipient: () => {
            Kh(PT), uh()
          },
          onAct: () => {
            Qb("superRank")
          }
        })
      }));
      const Jb = null === db;
      if (Jb && !ch && Dh(!0), !Jb && !ch) return (0, Vb.jsxs)(Vb.Fragment, {
        children: [fb, db]
      });
      const Sb = (0, Vb.jsx)(go.e, {
        selfName: nh ? vh.getPlayerName() : "",
        giftRecipient: oh,
        suggestionsVersion: null !== (bh = null === Jh || void 0 === Jh ? void 0 : Jh.seq) && void 0 !== bh ? bh : 0,
        pulseSignal: Jb ? ih : 0,
        focusedSignalRef: Qh,
        disabled: lb || !nh,
        self: Ch ? "menu" : "radio",
        onAskForName: uh
      });
      return (0, Vb.jsxs)(Vb.Fragment, {
        children: [fb, db, (0, Vb.jsx)(Uh.d, {
          className: pb,
          style: Jb ? void 0 : rT,
          children: (0, Vb.jsxs)("div", {
            ref: qh,
            className: "StoreScroller",
            onScroll: hh => {
              Jb && (yh.current = hh.currentTarget.scrollTop)
            },
            children: [(Xb || th) && Sb, !Xb && !th && Jb && (0, Vb.jsx)(rh.e, {
              children: (0, Vb.jsx)("div", {
                className: WB()("StoreBarControls", {
                  StoreCompact: mb
                }),
                children: Sb
              })
            }), Jh && (0, Vb.jsxs)(HB.c, {
              level: 3,
              className: "StoreNotice StoreNoticeGiftSent",
              "data-click-sound": "on",
              onClick: () => {
                Sh(null)
              },
              children: [(0, Vb.jsx)(mo.d, {
                showSignal: Jh.seq
              }), Yo.e, " ", Oh("store:giftSent", {
                name: Jh.name
              })]
            }, Jh.seq), !Jh && dh && (0, Vb.jsx)("div", {
              className: "StoreNotice StoreNoticeError",
              children: Oh(dh)
            }), Hb && tb.claimFailed, (0, Vb.jsx)(MW, {
              layout: Ob,
              hidden: !Jb,
              mountAtOnce: null !== Gh.current,
              bundleGift: "gift" === kb ? {
                recipientName: wb,
                lookingUp: "pending" === oh.recipient.status,
                busy: lb,
                onNeedRecipient: uh,
                onSent: hh => {
                  (0, gh.reportAnalyticsClick)({
                    id: "store.purchase_done",
                    value: "gift:superGems"
                  }), Yb({
                    name: hh,
                    cosmetics: oh.recipientCosmetics
                  })
                }
              } : null,
              superRankTotalDays: (0, Yo.A)(Bb),
              busy: lb,
              highlightItem: ah,
              onOpen: function(hh) {
                (0, gh.reportAnalyticsClick)({
                  id: "store.item_open",
                  value: hh
                }), Kh((0, ub.h)(hh))
              },
              onAct: Qb,
              onNeedRecipient: uh,
              dailyDropTile: Hb && tb.tile,
              rankWearer: Cb,
              portrait: Kb,
              memberCoresShown: "self" === kb && lh,
              dealPackCount: null !== (Bh = null === hb || void 0 === hb ? void 0 : hb.packs.length) && void 0 !== Bh ? Bh : 0,
              dealBanner: "self" === kb && null !== hb && (0, Vb.jsx)(jT, {
                view: hb,
                highlight: ah,
                scrollSignal: Fh,
                onScrolledIntoView: () => {
                  sh(0)
                }
              })
            }), tb.reveal]
          })
        })]
      })
    }));
    var ET = Bh(13400),
      uT = Bh(6190),
      hH = Bh(6967),
      bH = Bh(6388);
    var BH = Bh(3140),
      xH = Bh(3724),
      VH = Bh(1815),
      kH = Bh(5986),
      OH = Bh(3880),
      vH = Bh(3867);

    function ZH(hh) {
      let {
        children: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)();
      return (0, Vb.jsxs)(OH.e, {
        className: "SocialMenuBox SocialMenuParty",
        children: [(0, Vb.jsx)(vH.e, {
          label: (0, Vb.jsxs)(Vb.Fragment, {
            children: [(0, Vb.jsx)(Mh.b, {
              name: "user-group"
            }), " ", Bh("socialBar:party")]
          })
        }), (0, Vb.jsx)(kH.e, {}), bh]
      })
    }
    var RH = Bh(6100),
      nH = Bh(3860),
      oH = Bh(6111),
      WH = Bh(3876),
      TH = Bh(3839),
      HH = Bh(3293),
      tH = Bh(4797),
      fH = Bh(3096),
      XH = Bh(3196),
      KH = Bh(2721),
      mH = Bh(6088),
      wH = Bh(6080),
      lH = Bh(3901),
      CH = Bh(1241),
      iH = Bh(3836),
      YH = Bh(3891),
      QH = Bh(3832);

    function LH() {
      var hh;
      const {
        t: bh
      } = (0, Rh.D)(), Bh = (0, Cb.g)(), {
        conversations: xh = [],
        canStart: Vh = !1
      } = null !== (hh = (0, iH.l)()) && void 0 !== hh ? hh : {};
      if (0 === xh.length && !Vh || null !== Bh) return null;
      const kh = xh.filter((hh => {
        let {
          isUnread: bh
        } = hh;
        return bh
      })).length;
      return (0, Vb.jsxs)(OH.e, {
        className: "SocialMenuBox SocialMenuMessages",
        children: [(0, Vb.jsx)(vH.e, {
          label: (0, Vb.jsxs)(Vb.Fragment, {
            children: [(0, Vb.jsx)(Mh.b, {
              name: "comment-dots"
            }), " ", bh("conversation:messages")]
          }),
          meta: kh > 0 ? (0, Vb.jsx)(vH.d, {
            count: kh
          }) : void 0
        }), xh.slice(0, 3).map((hh => (0, Vb.jsx)(YH.d, {
          conversation: hh,
          analyticsValue: "social_menu",
          onClick: () => {
            (0, QH.d)({
              kind: "conversation",
              id: hh.id
            })
          }
        }, hh.id))), (0, Vb.jsx)(Ah._, {
          className: "SmallTextLight",
          onClick: () => {
            (0, QH.d)({
              kind: "list"
            })
          },
          children: bh("conversation:openMessages")
        })]
      })
    }

    function pH(hh) {
      VB.d.removeFriendFromState(hh)
    }

    function dH(hh) {
      let {
        friends: bh,
        loading: Bh,
        followsLeader: xh,
        showHiddenLocationWarning: Vh
      } = hh;
      const {
        t: Oh
      } = (0, Rh.D)(), {
        userContext: vh
      } = (0, kh.e)();
      return (0, Vb.jsxs)(OH.e, {
        className: "SocialMenuBox SocialMenuFriends",
        children: [(0, Vb.jsx)(vH.e, {
          label: (0, Vb.jsxs)(Vb.Fragment, {
            children: [(0, Vb.jsx)(Mh.b, {
              name: KH.e
            }), " ", Oh("socialBar:friends")]
          }),
          meta: (0, Vb.jsxs)(Vb.Fragment, {
            children: [(0, Vb.jsx)(vH.d, {
              count: bh.length
            }), bh.length >= (0, Ib.c)(vh.getPlayerRanks()) && (0, Vb.jsx)("span", {
              className: "SocialSectionTitleLimit",
              children: Oh("socialBar:limitReached")
            })]
          })
        }), Vh && (0, Vb.jsxs)("div", {
          className: "SocialMenuHiddenLocationWarning",
          children: [(0, Vb.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningIcon",
            children: (0, Vb.jsx)(Mh.b, {
              name: "info-circle"
            })
          }), (0, Vb.jsx)("div", {
            className: "SocialMenuHiddenLocationWarningText",
            children: Oh("socialBar:locationIsHidden")
          })]
        }), Bh && (0, Vb.jsx)("div", {
          className: "SocialMenuLoading",
          children: (0, Vb.jsx)(hb.c, {})
        }), !Bh && 0 === bh.length && (0, Vb.jsx)(WH.e, {
          icon: "user-plus",
          children: Oh("socialBar:noFriends")
        }), !Bh && bh.length > 0 && (0, Vb.jsx)("div", {
          className: "PlayerRows",
          children: (0, Vb.jsx)(Av.e, {
            lazyLoadedClassName: "SocialMenuFriendsLazy",
            observerUpdateDeps: [bh],
            observerRoot: "SocialMenu",
            rootMargin: "300% 0px 300% 0px",
            settleScrolls: !0,
            widenAfterPaint: !0,
            children: bh.map(((hh, Bh) => (0, Vb.jsx)(nH.g, {
              playerSocialPreview: hh,
              isFriend: !0,
              hideFriendBadge: !0,
              onFriendRemoved: pH,
              zIndex: bh.length - Bh,
              children: (0, Vb.jsx)(nH.c, {
                friend: hh,
                followsLeader: xh,
                analyticsSurface: "social_menu"
              })
            }, `${hh.name}_${hh.isError}`)))
          })
        })]
      })
    }
    var IH = Bh(6058);

    function JH(hh) {
      let {
        show: bh
      } = hh;
      return bh ? (0, Vb.jsx)(SH, {}) : null
    }

    function SH() {
      const {
        t: hh
      } = (0, Rh.D)(), {
        followsLeader: bh,
        partyInformation: Bh
      } = (0, BH.k)(), {
        loading: Vh,
        friends: kh,
        requests: Oh,
        invites: vh,
        sameNetwork: Zh
      } = (0, VB.n)(), {
        hideSocialLocationFrom: nh
      } = (0, Th.m)(["hideSocialLocationFrom"]), oh = CH.i && (0, Ib.i)(nh), [Wh, Hh] = (0, xh.useState)(lH.i);
      (0, xh.useEffect)((() => {
        (0, lH.d)()
      }), []);
      const th = (0, xH.h)(),
        fh = Oh.map((hh => hh.name)),
        {
          state: Xh,
          recentRequesters: Kh
        } = (0, HH.k)(),
        mh = new Map([...("loaded" === Xh.status ? Xh.recentPlayers : []).map((hh => [hh.preview.name, hh])), ...Kh.map((hh => [hh.name, hh]))]);
      return (0, Vb.jsx)(Uh.d, {
        children: (0, Vb.jsx)("div", {
          className: "SocialMenu",
          ref: th,
          children: (0, Vb.jsxs)("div", {
            className: "SocialMenuColumns",
            children: [(0, Vb.jsxs)("div", {
              className: "SocialMenuSide",
              children: [(0, Vb.jsx)(ZH, {
                children: !(0, IH.b)() && (0, Vb.jsx)(RH.d, {
                  title: hh("socialBar:inviteFriendsToParty"),
                  players: (0, RH.i)(kh, Bh),
                  areFriends: !0,
                  surface: "party_box",
                  shownBeforeMore: 3
                })
              }), (0, Vb.jsxs)(OH.e, {
                className: "SocialMenuBox SocialMenuAddFriend",
                children: [(0, Vb.jsx)(vH.e, {
                  label: (0, Vb.jsxs)(Vb.Fragment, {
                    children: [(0, Vb.jsx)(Mh.b, {
                      name: "user-plus"
                    }), " ", hh("socialBar:addFriend")]
                  })
                }), (0, Vb.jsx)(wH.d, {
                  analyticsValue: "social_menu"
                }), (0, Vb.jsx)(mH.b, {
                  surface: "social_menu",
                  prefetchOnMount: !0
                })]
              }), (0, Vb.jsx)(LH, {}), vh.length > 0 && (0, Vb.jsxs)(OH.e, {
                className: "SocialMenuBox SocialMenuInvites",
                children: [(0, Vb.jsx)(vH.e, {
                  label: (0, Vb.jsxs)(Vb.Fragment, {
                    children: [(0, Vb.jsx)(Mh.b, {
                      name: "bell"
                    }), " ", hh("socialBar:invites")]
                  }),
                  meta: (0, Vb.jsx)(vH.d, {
                    count: vh.length
                  })
                }), vh.map((bh => (0, Vb.jsxs)("div", {
                  className: "SocialMenuInvite",
                  children: [(0, Vb.jsx)("div", {
                    className: "SocialMenuInviteIcon",
                    children: (0, Vb.jsx)(tH.c, {
                      invite: bh
                    })
                  }), (0, Vb.jsx)("div", {
                    className: "SocialMenuInviteText",
                    children: (0, Vb.jsx)(tH.g, {
                      invite: bh
                    })
                  }), (0, Vb.jsx)(Ah.l, {
                    className: "SocialMenuInviteJoin SmallTextLight",
                    onClick: () => {
                      (0, fH.g)(bh)
                    },
                    analyticsClick: (0, fH.k)(bh, !0, "social_menu"),
                    children: "playRequest" === bh.destination.kind ? hh("general:accept") : hh("general:join")
                  }), (0, Vb.jsx)(VH.f, {
                    tooltipInner: (0, Vb.jsx)(Vb.Fragment, {
                      children: hh("general:decline")
                    }),
                    delayShow: 0,
                    children: (0, Vb.jsx)(Ah.f, {
                      className: "SocialMenuInviteDecline",
                      padDefaultFocus: "invite" === (null === Wh || void 0 === Wh ? void 0 : Wh.kind) && Wh.inviteId === bh.id,
                      onClick: () => {
                        VB.d.declineInvite(bh.id)
                      },
                      analyticsClick: (0, fH.k)(bh, !1, "social_menu"),
                      children: (0, Vb.jsx)(Mh.b, {
                        name: "xmark"
                      })
                    })
                  })]
                }, bh.id)))]
              }), (0, Vb.jsxs)(OH.e, {
                className: "SocialMenuBox SocialMenuRequests",
                children: [(0, Vb.jsx)(vH.e, {
                  label: (0, Vb.jsxs)(Vb.Fragment, {
                    children: [(0, Vb.jsx)(Mh.b, {
                      name: KH.f
                    }), " ", hh("socialBar:requests")]
                  }),
                  meta: (0, Vb.jsxs)(Vb.Fragment, {
                    children: [(0, Vb.jsx)(vH.d, {
                      count: Oh.length
                    }), Oh.length === Ib.p && (0, Vb.jsx)("span", {
                      className: "SocialSectionTitleLimit",
                      children: hh("socialBar:limitReached")
                    })]
                  })
                }), Vh && (0, Vb.jsx)("div", {
                  className: "SocialMenuLoading",
                  children: (0, Vb.jsx)(hb.c, {})
                }), !Vh && 0 === Oh.length && (0, Vb.jsx)(WH.e, {
                  icon: "user-check",
                  children: hh("socialBar:noFriendRequests")
                }), !Vh && Oh.length > 0 && (0, Vb.jsx)("div", {
                  className: "PlayerRows",
                  children: (0, Vb.jsx)(Av.e, {
                    lazyLoadedClassName: "SocialMenuRequestsLazy",
                    observerRoot: "PlayerRows",
                    observerUpdateDeps: [Oh],
                    children: Oh.map(((bh, Bh) => {
                      const xh = mh.get(bh.name);
                      return (0, Vb.jsxs)(nH.g, {
                        playerSocialPreview: bh,
                        zIndex: Oh.length - Bh,
                        padDefaultFocus: (0, lH.g)(Wh, bh.name, Bh),
                        status: xh && (0, Vb.jsx)(TH.b, {
                          gameNameWithVariation: xh.gameNameWithVariation,
                          isPrivateLobby: xh.isPrivateLobby
                        }),
                        children: [(0, Vb.jsx)(VH.f, {
                          tooltipInner: (0, Vb.jsx)(Vb.Fragment, {
                            children: hh("general:accept")
                          }),
                          delayShow: 0,
                          children: (0, Vb.jsx)(Ah.c, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              Hh((0, lH.e)(fh, Bh)), (0, XH.c)(bh.name, !0, {
                                source: "social_menu",
                                announceFriend: !1
                              })
                            },
                            analyticsClick: {
                              id: "social.accept_friend_request",
                              value: "social_menu"
                            },
                            children: (0, Vb.jsx)(Mh.b, {
                              name: "check"
                            })
                          })
                        }), (0, Vb.jsx)(VH.f, {
                          tooltipInner: (0, Vb.jsx)(Vb.Fragment, {
                            children: hh("general:decline")
                          }),
                          delayShow: 0,
                          children: (0, Vb.jsx)(Ah.f, {
                            className: "FriendRequestButton",
                            onClick: () => {
                              Hh((0, lH.e)(fh, Bh)), (0, XH.c)(bh.name, !1, {
                                source: "social_menu"
                              })
                            },
                            analyticsClick: {
                              id: "social.decline_friend_request",
                              value: "social_menu"
                            },
                            children: (0, Vb.jsx)(Mh.b, {
                              name: "xmark"
                            })
                          })
                        })]
                      }, `${bh.name}_${bh.isError}`)
                    }))
                  })
                })]
              }), (0, Vb.jsx)(TH.h, {}), CH.i && !Vh && Zh.length > 0 && (0, Vb.jsxs)(OH.e, {
                className: "SocialMenuBox SocialMenuSameNetwork",
                children: [(0, Vb.jsx)(vH.e, {
                  label: (0, Vb.jsxs)(Vb.Fragment, {
                    children: [(0, Vb.jsx)(Mh.b, {
                      name: "wifi"
                    }), " ", hh("socialBar:sameNetwork")]
                  }),
                  meta: (0, Vb.jsx)(vH.d, {
                    count: Zh.length
                  })
                }), (0, Vb.jsx)(oH.c, {
                  players: Zh,
                  friends: kh,
                  followsLeader: bh
                })]
              })]
            }), (0, Vb.jsx)("div", {
              className: "SocialMenuSide",
              children: (0, Vb.jsx)(dH, {
                friends: kh,
                loading: Vh,
                followsLeader: bh,
                showHiddenLocationWarning: oh
              })
            })]
          })
        })
      })
    }
    var aH = Bh(5205),
      NH = Bh(3910),
      gH = Bh(5167),
      FH = Bh(2038),
      sH = Bh(5157);
    let qH = null,
      zH = 0;
    var cH = Bh(39936),
      DH = Bh(1167),
      jH = Bh(5764);

    function eH(hh) {
      let {
        count: bh,
        claiming: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return 0 === bh ? null : (0, Vb.jsx)(Ah.l, {
        className: "SeasonPassClaimAllButton",
        loading: Bh,
        onClick: () => {
          jO.c.claimAll().catch((hh => {
            console.error("Failed to claim all season pass rewards", hh)
          }))
        },
        children: xh("seasonPass:claimAll", {
          count: bh
        })
      })
    }

    function GH(hh) {
      let {
        view: bh,
        claiming: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)(), {
        userContext: Vh
      } = (0, kh.e)(), {
        config: Oh,
        state: vh,
        tier: Zh,
        xpIntoTier: nh,
        xpForNextTier: oh,
        placeholder: Wh
      } = bh, Th = Date.now(), Hh = (0, gH.s)(bh, Th), th = Zh >= Oh.tierCount, fh = !Wh && Hh && !th && oh > 0, Xh = oh > 0 && !th ? Math.min(100, nh / oh * 100) : 100, Kh = (0, gH.k)(bh, Th);
      return (0, Vb.jsxs)("header", {
        className: "SeasonPassHeader",
        children: [(0, Vb.jsxs)("div", {
          className: "SeasonPassHeaderTitleBlock",
          children: [(0, Vb.jsxs)("div", {
            className: "SeasonPassHeaderTitleRow",
            children: [(0, Vb.jsx)("h1", {
              className: "SeasonPassHeaderTitle",
              children: xh("seasonPass:titleSeason", {
                season: (0, ZW.I)(xh, vh.seasonId)
              })
            }), (0, Vb.jsx)(VH.b, {
              className: "SeasonPassHeaderInfo",
              icon: "circle-question",
              hoverInfo: (0, Vb.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Vb.jsx)("li", {
                  children: xh("seasonPass:infoEarnXp", {
                    xp: cH.c
                  })
                }), (0, Vb.jsx)("li", {
                  children: xh("seasonPass:infoTiers", {
                    xp: Oh.xpPerTier,
                    tiers: Oh.tierCount
                  })
                }), (0, Vb.jsx)("li", {
                  children: xh("seasonPass:infoTracks")
                }), (0, Vb.jsx)("li", {
                  children: xh("seasonPass:infoHyperLater")
                })]
              })
            })]
          }), (0, Vb.jsxs)("span", {
            className: "SeasonPassHeaderTimeLeft",
            children: [(0, Vb.jsx)(Mh.b, {
              name: "hourglass"
            }), " ", Hh ? xh("seasonPass:endsIn", {
              time: (0, jH.e)((bh.endsAtMs - Th) / 6e4)
            }) : (0, ZW.b)(bh.claimEndsAtMs, xh, Th)]
          })]
        }), (0, Vb.jsxs)("div", {
          className: "SeasonPassHeaderProgress",
          children: [(0, Vb.jsxs)("div", {
            className: "SeasonPassHeaderProgressRow",
            children: [(0, Vb.jsx)("span", {
              className: "SeasonPassHeaderTierBadge",
              title: xh("seasonPass:tier"),
              "aria-label": Wh ? void 0 : `${xh("seasonPass:tier")} ${Zh}`,
              children: !Wh && Zh
            }), (0, Vb.jsxs)("div", {
              className: "SeasonPassHeaderBar",
              role: "progressbar",
              "aria-valuemin": 0,
              "aria-valuemax": 100,
              "aria-valuenow": Wh ? void 0 : Math.round(Xh),
              "aria-busy": Wh,
              children: [(0, Vb.jsx)("div", {
                className: "SeasonPassHeaderBarFill",
                style: {
                  width: `${Xh}%`
                }
              }), (0, Vb.jsxs)("span", {
                className: "SeasonPassHeaderBarText SmallTextBold",
                children: [!Wh && th && xh("seasonPass:passComplete"), fh && xh("seasonPass:xpProgress", {
                  xp: nh,
                  xpForNextTier: oh
                })]
              })]
            }), fh && (0, Vb.jsxs)(Vb.Fragment, {
              children: [(0, Vb.jsx)(Mh.b, {
                className: "SeasonPassHeaderNextArrow",
                name: "caret-right"
              }), (0, Vb.jsx)("span", {
                className: "SeasonPassHeaderNextTier",
                children: Zh + 1
              })]
            })]
          }), (0, Vb.jsxs)("div", {
            className: "SeasonPassHeaderFootnotes",
            children: [Hh && !th && Kh && (0, Vb.jsxs)("span", {
              className: "SeasonPassHeaderBoost",
              children: [(0, Vb.jsx)(Mh.b, {
                name: "angles-up"
              }), " ", xh("seasonPass:xpBoostActive", {
                multiplier: Kh.multiplier,
                time: (0, jH.e)(Math.ceil((Kh.endsAtMs - Th) / 6e4))
              })]
            }), Hh && !th && !Kh && (0, Vb.jsx)("span", {
              className: "SeasonPassHeaderHint",
              children: xh("seasonPass:playToEarn")
            }), Vh.type === DH.c.ANONYMOUS && (0, Vb.jsx)("span", {
              className: "SeasonPassHeaderGuest",
              children: xh("seasonPass:logInToKeep")
            })]
          })]
        }), (0, Vb.jsx)(eH, {
          count: bh.claimable.length,
          claiming: Bh
        })]
      })
    }
    var yH = Bh(5781),
      PH = Bh(5641),
      rH = Bh(39940),
      UH = Bh(39954),
      AH = Bh(39947);

    function MH(hh) {
      let {
        view: bh
      } = hh;
      const {
        t: Bh,
        selectedLanguage: Vh
      } = (0, Rh.D)(), {
        config: kh,
        state: Oh
      } = bh, vh = kh.tierCount, Zh = (0, gH.s)(bh) ? (0, aH.f)(kh, Oh.xp, vh) : null, [nh, oh] = (0, xh.useState)(null), Wh = (0, xh.useRef)(!0);
      if ((0, xh.useEffect)((() => (Wh.current = !0, () => {
          Wh.current = !1
        })), []), null === Zh && null === nh) return null;
      return (0, Vb.jsx)("div", {
        className: "SeasonPassTrackUnlockAll",
        children: (0, Vb.jsx)(VH.f, {
          tooltipInner: (0, Vb.jsx)("div", {
            className: "CircleInfoTooltip",
            children: Bh(Oh.hasHyperRank ? "seasonPass:unlockAllTooltipHyper" : "seasonPass:unlockAllTooltip")
          }),
          placement: "top",
          children: (0, Vb.jsx)(Ah.l, {
            loading: null !== nh,
            onClick: () => {
              null !== Zh && null === nh && (async hh => {
                const bh = (0, aH.e)(kh, {
                  tier: vh,
                  track: Oh.hasHyperRank ? "hyper" : "free"
                });
                if (!await (0, AH.d)(Bh, Vh.code, bh, vh, hh)) return;
                oh(hh);
                const xh = await (0, AH.e)(vh, hh);
                Wh.current && oh(null), null !== xh && px.f.showMessage({
                  translationKey: xh
                })
              })(Zh)
            },
            analyticsClick: {
              id: "season_pass.skip",
              value: `${vh}:${Zh}`
            },
            children: (0, Vb.jsxs)("span", {
              className: "SeasonPassTrackUnlockAllLabel",
              children: [Bh("seasonPass:unlockAll"), (0, Vb.jsx)("span", {
                children: "\xb7"
              }), (0, Vb.jsx)(pB.j, {
                amount: null !== Zh && void 0 !== Zh ? Zh : nh
              })]
            })
          })
        })
      })
    }
    var EH = Bh(39960),
      uH = Bh(5833),
      ht = Bh(39563),
      bt = Bh(7630);
    const Bt = {
      display: "none"
    };

    function xt(hh) {
      const [bh, Bh] = (0, xh.useState)({
        show: hh,
        key: 0,
        hiddenKeys: []
      });
      bh.show !== hh && Bh(hh ? {
        ...bh,
        show: hh
      } : {
        show: hh,
        key: bh.key + 1,
        hiddenKeys: [...bh.hiddenKeys, bh.key]
      });
      const Vh = bh.hiddenKeys.length > 0;
      return (0, xh.useEffect)((() => {
        if (Vh) return (0, AR.h)((() => {
          Bh((hh => ({
            ...hh,
            hiddenKeys: []
          })))
        }), {
          timeoutMs: 2e3
        })
      }), [Vh]), hh ? {
        keys: [...bh.hiddenKeys, bh.key],
        shownKey: bh.key
      } : {
        keys: bh.hiddenKeys,
        shownKey: null
      }
    }
    const Vt = {
        left: 1,
        right: 1
      },
      kt = {
        left: 0,
        right: 0
      };

    function Ot(hh) {
      var bh, Bh;
      let {
        view: Vh,
        claimingKeys: Oh,
        hyperWaitingCount: vh,
        onClaim: Zh,
        hidden: nh = !1
      } = hh;
      const {
        t: oh
      } = (0, Rh.D)(), Wh = (0, xh.useRef)(null), Th = (0, xh.useRef)(null);
      (0, RW.b)(Th);
      const {
        config: Hh,
        tier: th,
        xpIntoTier: fh,
        xpForNextTier: Xh,
        state: Kh
      } = Vh, mh = (0, kh.e)().userContext.getOwnedCosmeticPacks(), wh = (0, gH.s)(Vh), lh = (0, UH.h)(Kh.hasHyperRank, wh), Ch = (0, xh.useRef)(!1);
      (0, xh.useLayoutEffect)((() => {
        Vh.placeholder || (Ch.current = !1)
      }), [Vh.placeholder]);
      const ih = null !== (bh = null === (Bh = Vh.claimable[0]) || void 0 === Bh ? void 0 : Bh.tier) && void 0 !== bh ? bh : Math.min(th + 1, Hh.tierCount),
        {
          drawn: Yh,
          allDrawn: Qh,
          show: Lh,
          showAll: ph
        } = (0, bt.g)(Hh.tierCount, vt, nh),
        dh = (0, xh.useRef)(null);
      (0, xh.useLayoutEffect)((() => {
        const hh = Wh.current;
        if (!Ch.current) {
          const bh = hh.querySelector(`[data-tier="${ih}"]`).getBoundingClientRect(),
            Bh = hh.getBoundingClientRect();
          hh.scrollLeft += bh.left - Bh.left - .3 * hh.clientWidth, hh.scrollTop += bh.top - Bh.top - .3 * hh.clientHeight, dh.current = {
            left: hh.scrollLeft,
            top: hh.scrollTop
          }
        }
        Qh || Lh((0, bt.c)(hh, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
      }), [ih, Vh.placeholder]), (0, xh.useLayoutEffect)((() => {
        if (Qh) return;
        const hh = Wh.current;
        return (0, bt.d)(hh, (() => {
          Lh((0, bt.c)(hh, ".SeasonPassTrackColumn:not(.SeasonPassTrackColumnFinal)"))
        }))
      }), [Qh, Lh]), (0, ht.e)(Wh, {
        onWheel: () => {
          Ch.current = !0
        }
      });
      const Ih = (0, uH.d)(),
        Jh = Xh > 0 ? fh / Xh : 1;
      return (0, Vb.jsxs)("div", {
        className: WB()("SeasonPassTrack", {
          SeasonPassTrackHyperLocked: !Kh.hasHyperRank
        }),
        style: nh ? Bt : void 0,
        children: [(0, Vb.jsxs)("div", {
          className: "SeasonPassTrackLabels",
          children: [(0, Vb.jsxs)("div", {
            className: WB()("SeasonPassTrackLabel SeasonPassTrackLabelHyper", {
              SeasonPassTrackLabelWithUpsell: !Kh.hasHyperRank || lh
            }),
            ref: Th,
            children: [(0, Vb.jsx)(PH.e, {
              track: "hyper",
              name: oh("seasonPass:hyperTrack"),
              locked: !Kh.hasHyperRank
            }), (0, Vb.jsx)(UH.c, {
              waitingCount: vh,
              hasHyperRank: Kh.hasHyperRank,
              accruing: wh
            })]
          }), (0, Vb.jsx)("div", {
            className: "SeasonPassTrackLabel SeasonPassTrackLabelFree",
            children: (0, Vb.jsx)(PH.e, {
              track: "free",
              name: oh("seasonPass:freeTrack")
            })
          })]
        }), (0, Vb.jsx)("div", {
          className: "SeasonPassTrackScroller",
          ref: Wh,
          ...Ih,
          onPointerDown: hh => {
            Ch.current = !0, Ih.onPointerDown(hh)
          },
          onScroll: hh => {
            const bh = dh.current,
              {
                scrollLeft: Bh,
                scrollTop: xh
              } = hh.currentTarget;
            Qh || (null === bh || void 0 === bh ? void 0 : bh.left) === Bh && bh.top === xh || ph()
          },
          children: (0, Vb.jsxs)("div", {
            className: "SeasonPassTrackRow",
            children: [Hh.tiers.map((hh => {
              const bh = hh.tier,
                Bh = function(hh, bh, Bh) {
                  if (hh <= bh) return "reached";
                  return Bh && hh === bh + 1 ? "earning" : "locked"
                }(bh, th, wh),
                xh = "earning" === Bh,
                kh = bh === Hh.tierCount,
                vh = function(hh, bh, Bh, xh, Vh) {
                  const kh = Math.max(0, Math.min(1, Vh));
                  if (hh < bh) return Vt;
                  const Oh = xh && bh < Bh;
                  return hh === bh ? Oh ? {
                    left: 1,
                    right: Math.min(1, 2 * kh)
                  } : Vt : Oh && hh === bh + 1 ? {
                    left: 0 === bh ? kh : Math.max(0, 2 * kh - 1),
                    right: 0
                  } : kt
                }(bh, th, Hh.tierCount, wh, Jh);
              return (0, Vb.jsx)(Zt, {
                tierRewards: hh,
                final: kh,
                drawTiles: kh || bh >= Yh.from && bh <= Yh.to,
                nodeState: Bh,
                roadFillLeft: vh.left,
                roadFillRight: vh.right,
                progress: xh ? Jh : 0,
                freeState: Vh.tileState({
                  tier: bh,
                  track: "free"
                }),
                hyperState: Vh.tileState({
                  tier: bh,
                  track: "hyper"
                }),
                freeClaiming: Oh.has((0, gH.v)({
                  tier: bh,
                  track: "free"
                })),
                hyperClaiming: Oh.has((0, gH.v)({
                  tier: bh,
                  track: "hyper"
                })),
                freeOwnedSuperGems: (0, ZW.h)(Hh, {
                  tier: bh,
                  track: "free"
                }, mh),
                hyperOwnedSuperGems: (0, ZW.h)(Hh, {
                  tier: bh,
                  track: "hyper"
                }, mh),
                hasHyperRank: Kh.hasHyperRank,
                onClaim: Zh
              }, bh)
            })), !Vh.placeholder && (0, Vb.jsx)(MH, {
              view: Vh
            })]
          })
        })]
      })
    }
    const vt = 2;
    const Zt = (0, xh.memo)((function(hh) {
      let {
        tierRewards: bh,
        final: Bh,
        drawTiles: xh,
        nodeState: Vh,
        roadFillLeft: kh,
        roadFillRight: Oh,
        progress: vh,
        freeState: Zh,
        hyperState: Rh,
        freeClaiming: nh,
        hyperClaiming: oh,
        freeOwnedSuperGems: Wh,
        hyperOwnedSuperGems: Th,
        hasHyperRank: Hh,
        onClaim: th
      } = hh;
      const {
        tier: fh
      } = bh;
      return (0, Vb.jsxs)("div", {
        className: WB()("SeasonPassTrackColumn", {
          SeasonPassTrackColumnFinal: Bh
        }),
        "data-tier": fh,
        children: [(0, Vb.jsx)(ot, {
          tier: fh,
          track: "hyper",
          reward: xh ? bh.hyper : null,
          tileState: Rh,
          claiming: oh,
          ownedSuperGems: Th,
          hyperMark: nt(Hh, Rh),
          final: Bh,
          onClaim: th
        }), (0, Vb.jsxs)("div", {
          className: "SeasonPassTrackRoad",
          children: [(0, Vb.jsx)(Rt, {
            side: "left",
            fill: kh
          }), (0, Vb.jsx)(Rt, {
            side: "right",
            fill: Oh
          }), (0, Vb.jsx)(EH.b, {
            tier: fh,
            state: Vh,
            progress: vh
          })]
        }), (0, Vb.jsx)(ot, {
          tier: fh,
          track: "free",
          reward: xh ? bh.free : null,
          tileState: Zh,
          claiming: nh,
          ownedSuperGems: Wh,
          hyperMark: null,
          final: Bh,
          onClaim: th
        })]
      })
    }));

    function Rt(hh) {
      let {
        side: bh,
        fill: Bh
      } = hh;
      return (0, Vb.jsx)("span", {
        className: WB()("SeasonPassTrackRoadHalf", {
          SeasonPassTrackRoadLeft: "left" === bh,
          SeasonPassTrackRoadRight: "right" === bh,
          SeasonPassTrackRoadFilled: Bh >= 1
        }),
        children: Bh > 0 && Bh < 1 && (0, Vb.jsx)("span", {
          className: "SeasonPassTrackRoadProgress",
          style: {
            "--seasonPassRoadFill": Bh
          }
        })
      })
    }

    function nt(hh, bh) {
      return hh ? null : "claimed" === bh ? "bolt" : "padlock"
    }

    function ot(hh) {
      let {
        tier: bh,
        track: Bh,
        reward: xh,
        tileState: Vh,
        claiming: kh,
        ownedSuperGems: Oh,
        hyperMark: vh,
        final: Zh,
        onClaim: nh
      } = hh;
      const {
        t: oh
      } = (0, Rh.D)();
      return xh ? (0, Vb.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Bh}`,
        children: (0, Vb.jsx)(yH.d, {
          reward: xh,
          tileState: Vh,
          track: Bh,
          size: "large",
          onClaim: () => {
            nh({
              tier: bh,
              track: Bh
            })
          },
          claiming: kh,
          hyperMark: vh,
          ownedSuperGems: Oh,
          onPreview: () => {
            (0, rH.l)(xh, {
              tier: bh,
              track: Bh
            })
          },
          children: Zh && (0, Vb.jsx)("span", {
            className: "SeasonPassTrackFinalRibbon",
            children: oh("seasonPass:finalReward")
          })
        })
      }) : (0, Vb.jsx)("div", {
        className: `SeasonPassTrackSlot SeasonPassTrackSlot-${Bh}`
      })
    }
    var Wt = Bh(5208),
      Tt = (Bh(39968), Bh(7615)),
      Ht = Bh(5596);

    function tt(hh, bh) {
      return null === hh ? {
        name: bh("seasonPass:giftingUltraCharacter"),
        previewUrl: null
      } : ft(hh)
    }

    function ft(hh) {
      var bh;
      return {
        name: null !== (bh = to.c[hh].displayName) && void 0 !== bh ? bh : hh,
        previewUrl: (0, Ht.c)(hh)
      }
    }

    function Xt(hh) {
      let {
        className: bh,
        onBeforeOpen: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return (0, bB.usePurchasesAllowed)() ? (0, Vb.jsxs)(Ah.l, {
        className: bh,
        onClick: () => {
          null === Bh || void 0 === Bh || Bh(), (0, ub.s)({
            mode: "gift",
            source: "seasonPass"
          })
        },
        children: [(0, Vb.jsx)(Mh.b, {
          name: "gift"
        }), " ", xh("store:sendGift")]
      }) : null
    }

    function Kt(hh, bh, Bh) {
      let xh = null;
      return null !== Bh && (xh = Bh.unlocked[bh] ? 0 : hh.superGems - Bh.superGems), {
        pack: hh.pack,
        earnedBy: (0, Vb.jsx)(pB.j, {
          amount: hh.superGems
        }),
        toGo: xh
      }
    }

    function mt(hh, bh) {
      (0, rH.i)((0, Vb.jsx)(wt, {
        prize: hh,
        accruing: bh
      }))
    }

    function wt(hh) {
      let {
        prize: {
          pack: bh,
          earnedBy: Bh,
          toGo: Vh,
          topPlaces: kh
        },
        accruing: Oh
      } = hh;
      const {
        t: vh
      } = (0, Rh.D)(), Zh = null !== (0, jO.e)() && Oh, nh = tt(bh, vh), oh = (0, xh.useMemo)((() => null === bh ? null : (0, ZW.i)(bh)), [bh]), Wh = function(hh, bh, Bh) {
        if (null === bh) return null;
        if (0 === bh) return hh("seasonPass:giftingUnlocked");
        return Bh ? hh("seasonPass:giftingPreviewLocked", {
          superGems: bh.toLocaleString()
        }) : hh("seasonPass:seasonOver")
      }(vh, Vh, Zh);
      return (0, Vb.jsxs)("div", {
        className: "PromptGenericPopup SeasonPassRewardPreview",
        children: [(0, Vb.jsx)(gT.e, {
          children: nh.name
        }), (0, Vb.jsxs)("div", {
          className: "SeasonPassRewardPreviewHeader",
          children: [(0, Vb.jsx)("span", {
            className: "SeasonPassRewardPreviewTier SmallTextBold",
            children: Bh
          }), (0, Vb.jsxs)("span", {
            className: "SeasonPassRewardPreviewTrack SmallTextBold",
            children: [(0, Vb.jsx)(Mh.b, {
              name: "gift"
            }), vh("seasonPass:giftingTab")]
          })]
        }), (0, Vb.jsxs)("div", {
          className: "SeasonPassRewardPreviewStage",
          children: [null !== oh && (0, Vb.jsx)(rH.b, {
            outfit: oh
          }), null === oh && (0, Vb.jsx)("div", {
            className: "SeasonPassRewardPreviewIcon",
            children: (0, Vb.jsxs)("span", {
              className: "SeasonPassRewardIcon",
              children: [null !== nh.previewUrl && (0, Vb.jsx)("img", {
                className: "SeasonPassRewardIconPreview",
                src: nh.previewUrl,
                alt: "",
                draggable: !1
              }), null === nh.previewUrl && (0, Vb.jsx)(Mh.b, {
                name: "crown"
              })]
            })
          })]
        }), null === bh && (0, Vb.jsx)("p", {
          className: "SeasonPassRewardPreviewDescription",
          children: vh(Zh ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
        }), null !== bh && void 0 !== kh && (0, Vb.jsxs)("p", {
          className: "SeasonPassRewardPreviewDescription SeasonGiftingPrizeTopPlaces",
          children: [(0, Vb.jsx)(TW.b, {
            tier: to.c[bh].tier
          }), vh(Zh ? "seasonPass:giftingTopPrizeText" : "seasonPass:giftingTopPrizeOverText", {
            places: kh
          })]
        }), null !== Wh && (0, Vb.jsxs)("div", {
          className: WB()("SeasonPassRewardPreviewState SmallTextBold", {
            "SeasonPassRewardPreviewState-claimed": 0 === Vh
          }),
          children: [(0, Vb.jsx)(Mh.b, {
            name: 0 === Vh ? "check" : "lock"
          }), Wh]
        }), 0 !== Vh && Zh && (0, Vb.jsx)("div", {
          className: "SeasonPassRewardPreviewActions",
          children: (0, Vb.jsx)(Xt, {
            onBeforeOpen: rH.f
          })
        })]
      })
    }
    var lt = Bh(5944);

    function Ct(hh) {
      let {
        config: bh,
        own: Bh,
        accruing: xh,
        endsAtMs: Vh
      } = hh;
      const {
        t: kh,
        selectedLanguage: Oh
      } = (0, Rh.D)(), vh = (0, bB.usePurchasesAllowed)(), Zh = (0, lt.h)(xh && vh), nh = Vh + 1743e5;
      let oh = kh("seasonPass:giftingExplainerText");
      if (!xh && (0, sH.C)() < nh + 21e5) {
        const hh = (0, Rh.g)(Oh.code, "seasonPass:giftingOverResultsText", nh, {
          day: "numeric",
          month: "short"
        });
        oh = kh("seasonPass:giftingOverResultsText", {
          date: hh
        })
      } else xh || (oh = kh("seasonPass:giftingOverText"));
      return (0, Vb.jsxs)(HB.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "aside",
        className: "SeasonGiftingCard SeasonGiftingExplainer",
        children: [(0, Vb.jsxs)("div", {
          children: [(0, Vb.jsxs)("div", {
            className: "SeasonGiftingExplainerTitleRow",
            children: [(0, Vb.jsx)("h2", {
              className: "SeasonGiftingCardTitle",
              children: kh("seasonPass:giftingExplainerTitle")
            }), (0, Vb.jsx)(VH.b, {
              className: "SeasonGiftingExplainerInfo",
              icon: "circle-question",
              hoverInfo: (0, Vb.jsxs)("ul", {
                className: "SeasonPassInfoTooltip",
                children: [(0, Vb.jsx)("li", {
                  children: kh(xh ? "seasonPass:giftingUltraCharacterText" : "seasonPass:giftingUltraCharacterOverText")
                }), (0, Vb.jsx)("li", {
                  children: kh("seasonPass:giftingFootnote")
                })]
              })
            })]
          }), (0, Vb.jsx)("p", {
            className: "SeasonGiftingExplainerText",
            children: oh
          })]
        }), (0, Vb.jsxs)("div", {
          className: "SeasonGiftingExplainerPrizes",
          children: [bh.tiers.map(((hh, bh) => (0, Vb.jsx)(it, {
            prize: Kt(hh, bh, Bh),
            accruing: xh
          }, hh.pack))), (0, Vb.jsx)("hr", {
            className: "SeasonGiftingExplainerDivider"
          }), bh.topPacks.map(((hh, bh) => {
            let {
              pack: Vh,
              places: Oh
            } = hh;
            return (0, Vb.jsx)(it, {
              prize: {
                pack: Vh,
                earnedBy: kh("seasonPass:giftingTopPlaces", {
                  places: Oh
                }),
                toGo: null !== Bh && void 0 !== Bh && Bh.topPacksOwned[bh] ? 0 : null,
                topPlaces: Oh
              },
              accruing: xh
            }, Vh)
          })), (0, Vb.jsx)(it, {
            prize: {
              pack: null,
              earnedBy: kh("seasonPass:giftingFirstPlace"),
              toGo: null
            },
            accruing: xh
          })]
        }), xh && (0, Vb.jsx)(Xt, {
          className: "SeasonGiftingExplainerCta"
        }), Zh && (0, Vb.jsx)(lt.d, {
          className: "SeasonGiftingExplainerCta SeasonGiftingExplainerTierGift",
          source: "seasonGiftingTierGift"
        })]
      })
    }

    function it(hh) {
      let {
        prize: bh,
        accruing: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)(), Vh = tt(bh.pack, xh);
      return (0, Vb.jsxs)("button", {
        type: "button",
        className: WB()("SeasonGiftingExplainerPrize", {
          SeasonGiftingExplainerPrizeUltra: null === bh.pack
        }),
        onClick: () => {
          mt(bh, Bh)
        },
        children: [(0, Vb.jsxs)("span", {
          className: "SeasonGiftingExplainerThumb",
          children: [null !== Vh.previewUrl && (0, Vb.jsx)("img", {
            src: Vh.previewUrl,
            alt: "",
            draggable: !1
          }), null === Vh.previewUrl && (0, Vb.jsx)(Mh.b, {
            name: "crown"
          })]
        }), (0, Vb.jsx)("span", {
          className: "SeasonGiftingExplainerPrizeName",
          children: Vh.name
        }), (0, Vb.jsx)("span", {
          className: "SeasonGiftingExplainerEarnedBy",
          children: bh.earnedBy
        })]
      })
    }
    Bh(39971);
    var Yt = Bh(4825),
      Qt = Bh(5198),
      Lt = Bh(3306);

    function pt(hh) {
      var bh, Bh;
      let {
        leaderboard: xh,
        config: Vh,
        accruing: Oh
      } = hh;
      const {
        t: vh
      } = (0, Rh.D)(), Zh = (0, Tt.e)(xh), nh = (0, Ht.c)((0, Yt.f)(Vh).pack), {
        userContext: oh
      } = (0, kh.e)(), Wh = (0, Yt.m)(Vh.tiers, xh.own.superGems, oh.playerHasRank("developer"), !0 === xh.totalsForAll) ? xh.own.superGems : null, Th = Vh.tiers.length, Hh = void 0 !== xh.around && xh.around.length > 0 ? xh.around : null, th = null !== Hh && Hh[0].rank > (null !== (bh = null === (Bh = xh.entries.at(-1)) || void 0 === Bh ? void 0 : Bh.rank) && void 0 !== bh ? bh : 0) + 1;
      return (0, Vb.jsxs)(HB.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingLeaderboard",
        children: [(0, Vb.jsx)("h2", {
          className: "SeasonGiftingCardTitle",
          children: vh("seasonPass:giftingLeaderboard")
        }), 0 === xh.entries.length && (0, Vb.jsx)("p", {
          className: "SeasonGiftingLeaderboardEmpty",
          children: vh(Oh ? "seasonPass:giftingEmpty" : "seasonPass:seasonOver")
        }), xh.entries.length > 0 && (0, Vb.jsx)("ol", {
          className: "SeasonGiftingRows",
          children: xh.entries.map((hh => (0, Vb.jsx)(dt, {
            entry: hh,
            totalsForAll: !0 === xh.totalsForAll,
            config: Vh,
            accruing: Oh,
            topPackUrl: nh,
            lastTier: Th
          }, hh.player.name)))
        }), null !== Hh && (0, Vb.jsxs)("div", {
          className: WB()("SeasonGiftingAround", {
            SeasonGiftingAroundPinned: !0 === xh.totalsForAll
          }),
          children: [th && (0, Vb.jsx)("span", {
            className: "SeasonGiftingAroundGap",
            "aria-hidden": "true",
            children: (0, Vb.jsx)(Mh.b, {
              name: "ellipsis"
            })
          }), (0, Vb.jsx)("ol", {
            className: WB()("SeasonGiftingAroundRows", {
              SeasonGiftingAroundRowsFirst: !th
            }),
            role: "list",
            children: Hh.map((hh => (0, Vb.jsx)(dt, {
              entry: hh,
              totalsForAll: !0 === xh.totalsForAll,
              config: Vh,
              accruing: Oh,
              topPackUrl: nh,
              lastTier: Th
            }, hh.player.name)))
          })]
        }), null === Hh && null !== Zh && (0, Vb.jsxs)("div", {
          className: WB()("SeasonGiftingRow SeasonGiftingRowOwn SeasonGiftingOwnRow", {
            SeasonGiftingOwnRowPinned: !0 === xh.totalsForAll
          }),
          children: ["number" === typeof Zh && (0, Vb.jsxs)(Vb.Fragment, {
            children: [(0, Vb.jsx)("span", {
              className: "SeasonGiftingRank",
              children: Zh.toLocaleString()
            }), (0, Vb.jsx)("span", {
              className: "SeasonGiftingPlayer",
              children: vh("seasonPass:giftingYou")
            })]
          }), "unnumbered" === Zh && (0, Vb.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: vh("seasonPass:giftingYou")
          }), "unranked" === Zh && (0, Vb.jsx)("span", {
            className: "SeasonGiftingPlayer",
            children: vh("seasonPass:giftingNotRanked", {
              places: Qt.g.toLocaleString()
            })
          }), (0, Vb.jsx)(St, {
            superGems: Wh,
            lastTier: Th
          })]
        })]
      })
    }

    function dt(hh) {
      let {
        entry: bh,
        totalsForAll: Bh,
        config: xh,
        accruing: Vh,
        topPackUrl: kh,
        lastTier: Oh
      } = hh;
      const {
        t: vh
      } = (0, Rh.D)();
      return (0, Vb.jsxs)("li", {
        className: WB()("SeasonGiftingRow", {
          SeasonGiftingRowOwn: bh.isOwn,
          SeasonGiftingRowTop: null !== bh.topPlace
        }),
        children: [(0, Vb.jsx)("span", {
          className: "SeasonGiftingRank",
          children: bh.rank.toLocaleString()
        }), (0, Vb.jsx)("div", {
          className: "SeasonGiftingPlayer",
          children: (0, Vb.jsx)(Lt.f, {
            playerSocialPreview: {
              ...bh.player,
              location: {
                status: "offline"
              }
            },
            showLocation: !1
          })
        }), Bh && (0, Vb.jsx)(Jt, {
          topPlace: bh.topPlace,
          config: xh,
          accruing: Vh
        }), !Bh && (0, Vb.jsxs)(Vb.Fragment, {
          children: [1 === bh.topPlace && (0, Vb.jsx)("span", {
            className: "SeasonGiftingRowCrown",
            title: vh("seasonPass:giftingWinsCharacter"),
            "aria-label": vh("seasonPass:giftingWinsCharacter"),
            role: "img",
            children: (0, Vb.jsx)(Mh.b, {
              name: "crown"
            })
          }), null !== bh.topPlace && null !== kh && (0, Vb.jsx)("img", {
            className: "SeasonGiftingRowCape",
            src: kh,
            alt: vh("seasonPass:giftingWinsCape"),
            title: vh("seasonPass:giftingWinsCape"),
            draggable: !1
          })]
        }), (0, Vb.jsx)(St, {
          superGems: bh.superGems,
          lastTier: Oh
        })]
      })
    }
    const It = {
      seasonGifting1GiftBot: "robot"
    };

    function Jt(hh) {
      let {
        topPlace: bh,
        config: Bh,
        accruing: xh
      } = hh;
      const {
        t: Vh
      } = (0, Rh.D)(), Oh = (0, kh.e)().userContext.getOwnedCosmeticPacks();
      if (null === bh) return null;
      const vh = [];
      1 === bh && vh.push({
        key: "ultra",
        name: Vh("seasonPass:giftingUltraCharacter"),
        previewUrl: null,
        icon: "crown",
        prize: {
          pack: null,
          earnedBy: Vh("seasonPass:giftingFirstPlace"),
          toGo: null
        }
      });
      const Zh = [...Bh.topPacks].sort(((hh, bh) => hh.places - bh.places));
      for (const {
          pack: kh,
          places: Rh
        }
        of Zh)
        if (bh <= Rh) {
          var nh;
          const hh = ft(kh);
          vh.push({
            key: kh,
            name: hh.name,
            previewUrl: hh.previewUrl,
            icon: null !== (nh = It[kh]) && void 0 !== nh ? nh : null,
            prize: {
              pack: kh,
              earnedBy: Vh("seasonPass:giftingTopPlaces", {
                places: Rh
              }),
              toGo: Oh.includes(kh) ? 0 : null,
              topPlaces: Rh
            }
          })
        } return (0, Vb.jsx)(Vb.Fragment, {
        children: vh.map((hh => {
          let {
            key: bh,
            name: Bh,
            previewUrl: Vh,
            icon: kh,
            prize: Oh
          } = hh;
          return (0, Vb.jsxs)("button", {
            type: "button",
            className: WB()("SeasonGiftingRowPrize", {
              SeasonGiftingRowCrown: "crown" === kh
            }),
            title: Bh,
            "aria-label": Bh,
            onClick: () => {
              mt(Oh, xh)
            },
            children: [null !== kh && (0, Vb.jsx)(Mh.b, {
              name: kh
            }), null === kh && null !== Vh && (0, Vb.jsx)("img", {
              className: "SeasonGiftingRowCape",
              src: Vh,
              alt: "",
              draggable: !1
            })]
          }, bh)
        }))
      })
    }

    function St(hh) {
      let {
        superGems: bh,
        lastTier: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return null === bh ? (0, Vb.jsx)(VH.b, {
        className: "SeasonGiftingRowGemsHidden",
        icon: "circle-question",
        hoverInfo: xh("seasonPass:giftingTotalsHidden", {
          tier: Bh
        })
      }) : (0, Vb.jsx)(pB.j, {
        className: "SeasonGiftingRowGems SmallTextBold",
        amount: bh
      })
    }

    function Nt(hh) {
      var bh, Bh;
      let {
        config: Vh,
        own: kh,
        accruing: Oh
      } = hh;
      const {
        t: vh
      } = (0, Rh.D)(), Zh = null !== (bh = null === kh || void 0 === kh ? void 0 : kh.superGems) && void 0 !== bh ? bh : 0, nh = null !== (Bh = null === kh || void 0 === kh ? void 0 : kh.unlocked) && void 0 !== Bh ? Bh : [], oh = Vh.tiers[Vh.tiers.length - 1], Wh = null !== kh && nh.every(Boolean), Th = Math.min((0, Yt.d)(Vh.tiers, Zh), Vh.tiers.length - 1);
      return (0, Vb.jsxs)(HB.c, {
        level: 3,
        size: "medium",
        surface: "panel",
        as: "section",
        className: "SeasonGiftingCard SeasonGiftingRoad",
        children: [(0, Vb.jsxs)("div", {
          className: "SeasonGiftingRoadHeader",
          children: [(0, Vb.jsx)("h2", {
            className: "SeasonGiftingCardTitle",
            children: vh("seasonPass:giftingYourGifts")
          }), Wh && Oh && (0, Vb.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: vh("seasonPass:giftingAllUnlocked")
          }), !Oh && (0, Vb.jsx)("span", {
            className: "SeasonGiftingRoadStatus",
            children: vh("seasonPass:seasonOver")
          })]
        }), null !== kh && (0, Vb.jsx)("div", {
          className: "VisuallyHidden",
          role: "progressbar",
          "aria-label": vh("seasonPass:giftingYourGifts"),
          "aria-valuemin": 0,
          "aria-valuemax": oh.superGems,
          "aria-valuenow": Math.min(Zh, oh.superGems),
          "aria-valuetext": vh("seasonPass:giftingTotalA11y", {
            superGems: Zh.toLocaleString()
          })
        }), (0, Vb.jsx)("div", {
          className: "SeasonGiftingRoadStops",
          children: Vh.tiers.map(((hh, bh) => {
            const Bh = ft(hh.pack),
              Rh = (0, Tt.d)(Vh.tiers, bh, Zh);
            return (0, Vb.jsxs)(xh.Fragment, {
              children: [(0, Vb.jsxs)("div", {
                className: "SeasonGiftingRoadSegment",
                children: [(0, Vb.jsx)("div", {
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadFill",
                  style: {
                    width: 100 * Rh + "%"
                  }
                }), null !== kh && bh === Th && (0, Vb.jsx)(HB.c, {
                  level: 3,
                  surface: "raised",
                  as: "span",
                  "aria-hidden": !0,
                  className: "SeasonGiftingRoadTotal SmallTextBold",
                  style: {
                    "--gifting-fill": Rh
                  },
                  children: (0, Vb.jsx)(pB.j, {
                    amount: Zh
                  })
                })]
              }), (0, Vb.jsxs)("button", {
                type: "button",
                className: WB()("SeasonGiftingRoadPrize", {
                  SeasonGiftingRoadPrizeUnlocked: nh[bh]
                }),
                onClick: () => {
                  mt(Kt(hh, bh, kh), Oh)
                },
                children: [(0, Vb.jsxs)("span", {
                  className: "SeasonGiftingRoadCard",
                  children: [(0, Vb.jsx)("span", {
                    className: "SeasonGiftingRoadTier SmallTextBold",
                    children: vh("seasonPass:previewTier", {
                      tier: bh + 1
                    })
                  }), null !== Bh.previewUrl && (0, Vb.jsx)("img", {
                    src: Bh.previewUrl,
                    alt: "",
                    draggable: !1
                  }), nh[bh] && (0, Vb.jsx)("span", {
                    className: "SeasonGiftingRoadCheck",
                    title: vh("seasonPass:giftingUnlocked"),
                    children: (0, Vb.jsx)(Mh.b, {
                      name: "check"
                    })
                  })]
                }), (0, Vb.jsx)("span", {
                  className: "SeasonGiftingRoadName SmallTextBold",
                  children: Bh.name
                }), (0, Vb.jsx)(pB.j, {
                  className: "SeasonGiftingRoadAmount",
                  amount: hh.superGems
                })]
              })]
            }, hh.pack)
          }))
        })]
      })
    }

    function gt(hh) {
      let {
        message: bh,
        onRetry: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return (0, Vb.jsxs)("div", {
        className: "SeasonPassScreenNotice",
        children: [(0, Vb.jsx)("p", {
          className: "SeasonPassScreenMessage",
          children: bh
        }), (0, Vb.jsx)(Ah.c, {
          className: "SeasonPassScreenRetry",
          onClick: Bh,
          children: xh("seasonPass:retry")
        })]
      })
    }
    var Ft = Bh(7617);

    function st(hh) {
      let {
        seasonId: bh,
        config: Bh,
        accruing: xh,
        endsAtMs: Vh
      } = hh;
      const {
        t: Oh
      } = (0, Rh.D)(), {
        state: vh,
        retry: Zh
      } = (0, Ft.b)(bh, !0), nh = (0, kh.e)().userContext.getOwnedCosmeticPacks(), oh = "loaded" === vh.status ? {
        superGems: vh.leaderboard.own.superGems,
        unlocked: (0, Tt.g)(Bh.tiers, vh.leaderboard.own.superGems, nh),
        topPacksOwned: Bh.topPacks.map((hh => {
          let {
            pack: bh
          } = hh;
          return nh.includes(bh)
        }))
      } : null;
      return (0, Vb.jsxs)("div", {
        className: "SeasonGifting",
        children: [(0, Vb.jsxs)("div", {
          className: "SeasonGiftingMain",
          children: ["loading" === vh.status && (0, Vb.jsxs)(Vb.Fragment, {
            children: [(0, Vb.jsx)(Nt, {
              config: Bh,
              own: null,
              accruing: xh
            }), (0, Vb.jsx)("div", {
              className: "SeasonGiftingStatus",
              children: (0, Vb.jsx)(hb.c, {})
            })]
          }), "error" === vh.status && (0, Vb.jsx)("div", {
            className: "SeasonGiftingStatus",
            children: (0, Vb.jsx)(gt, {
              message: Oh("seasonPass:errorLoadGifting"),
              onRetry: Zh
            })
          }), "loaded" === vh.status && null !== oh && (0, Vb.jsxs)(Vb.Fragment, {
            children: [(0, Vb.jsx)(Nt, {
              config: Bh,
              own: oh,
              accruing: xh
            }), (0, Vb.jsx)(pt, {
              leaderboard: vh.leaderboard,
              config: Bh,
              accruing: xh
            })]
          })]
        }), (0, Vb.jsx)(Ct, {
          config: Bh,
          own: oh,
          accruing: xh,
          endsAtMs: Vh
        })]
      })
    }
    var qt = Bh(10981);

    function zt(hh) {
      let {
        show: bh
      } = hh;
      const {
        keys: Bh,
        shownKey: xh
      } = xt(bh);
      return (0, Vb.jsx)(Vb.Fragment, {
        children: Bh.map((hh => (0, Vb.jsx)(ct, {
          show: hh === xh
        }, hh)))
      })
    }

    function ct(hh) {
      let {
        show: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), Vh = (0, jO.m)();
      (0, xh.useEffect)((() => bh ? rH.f : void 0), [bh]);
      const [Oh, vh] = (0, NH.e)(bh, (hh => {
        (0, gh.reportAnalyticsClick)({
          id: "season_pass.open",
          value: hh
        })
      })), {
        userContext: Zh
      } = (0, kh.e)(), nh = "loaded" === Vh.status ? Vh.view : "noSeason" === Vh.status ? null : function(hh) {
        var bh;
        let Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Date.now();
        const xh = (0, sH.C)(Bh),
          Vh = (0, FH.f)(xh);
        if (null === Vh) return null;
        if ((null === (bh = qH) || void 0 === bh ? void 0 : bh.config) !== Vh || qH.state.hasHyperRank !== hh || zH !== (0, sH.f)()) {
          zH = (0, sH.f)();
          const bh = {
            seasonId: Vh.seasonId,
            seasonNumber: Vh.seasonNumber,
            xp: 0,
            endsInMs: Vh.endsAtMs - xh,
            claimEndsInMs: Vh.endsAtMs + Vh.claimGraceMs - xh,
            hasHyperRank: hh,
            claimedFree: [],
            claimedHyper: [],
            xpBoost: null
          };
          qH = {
            ...(0, gH.g)(Vh, bh, Bh),
            claimable: [],
            placeholder: !0
          }
        }
        return qH
      }(Zh.getPlayerRanks().includes("hyper"));
      return (0, Vb.jsxs)(Uh.d, {
        className: "SeasonPassScreen",
        style: bh ? void 0 : Bt,
        bleed: !0,
        children: [null === nh && "loading" === Vh.status && (0, Vb.jsx)(hb.c, {}), null === nh && "error" === Vh.status && (0, Vb.jsx)(Dt, {}), "noSeason" === Vh.status && (0, Vb.jsx)("div", {
          className: "SeasonPassScreenNotice",
          children: (0, Vb.jsx)("p", {
            className: "SeasonPassScreenMessage",
            children: (0, ZW.d)(Bh)
          })
        }), null !== nh && (0, Vb.jsx)(et, {
          show: bh,
          view: nh,
          claimingKeys: "loaded" === Vh.status ? Vh.claimingKeys : jt,
          loadFailed: "error" === Vh.status,
          tab: Oh,
          onTabChange: vh
        })]
      })
    }

    function Dt() {
      const {
        t: hh
      } = (0, Rh.D)();
      return (0, Vb.jsx)(gt, {
        message: hh("seasonPass:errorLoad"),
        onRetry: () => {
          jO.c.retry()
        }
      })
    }
    const jt = new Set;

    function et(hh) {
      let {
        show: bh,
        view: Bh,
        claimingKeys: Vh,
        loadFailed: kh,
        tab: Oh,
        onTabChange: vh
      } = hh;
      const {
        t: Zh
      } = (0, Rh.D)(), nh = Bh.config.gifting, oh = null !== nh && "gifting" === Oh, Wh = (0, gH.i)(Bh), Th = Vh.size > 0, Hh = (0, Wt.r)(), th = (0, xh.useRef)({
        view: Bh,
        itemsEnabled: Hh
      });
      th.current = {
        view: Bh,
        itemsEnabled: Hh
      };
      const fh = (0, xh.useCallback)((hh => {
          const {
            view: bh,
            itemsEnabled: Bh
          } = th.current, xh = (0, aH.e)(bh.config, hh);
          null !== xh && (0, gH.t)(xh, bh, Bh) ? (0, rH.l)(xh, hh) : function(hh) {
            jO.c.claim(hh).catch((hh => {
              console.error("Failed to claim season pass reward", hh)
            }))
          }(hh)
        }), []),
        {
          body: Xh,
          pageTabs: Kh
        } = (0, xh.useContext)(rh.f);
      (0, qt.f)(Xh, bh && null !== nh && Kh, (hh => {
        vh(1 === hh ? "gifting" : "pass")
      }));
      const {
        keys: mh,
        shownKey: wh
      } = xt(!oh && !kh);
      return (0, Vb.jsxs)("div", {
        className: WB()("SeasonPassScreenLoaded", {
          SeasonPassScreenLoadedGifting: oh,
          SeasonPassScreenPlaceholder: Bh.placeholder
        }),
        children: [(0, Vb.jsx)(GH, {
          view: Bh,
          claiming: Th
        }), bh && null !== nh && !Kh && (0, Vb.jsx)(Vn.d, {
          tabs: [{
            value: "pass",
            icon: "ticket-perforated",
            label: Zh("seasonPass:passTab")
          }, {
            value: "gifting",
            icon: "gift",
            label: Zh("seasonPass:giftingTab")
          }],
          value: Oh,
          ariaLabel: Zh("seasonPass:title"),
          onChange: vh,
          swipeable: !0
        }), oh && (0, Vb.jsx)(st, {
          seasonId: Bh.state.seasonId,
          config: nh,
          accruing: (0, gH.s)(Bh),
          endsAtMs: Bh.config.endsAtMs
        }, Bh.state.seasonId), !oh && kh && (0, Vb.jsx)(Dt, {}), mh.map((hh => {
          const kh = !bh || hh !== wh;
          return (0, Vb.jsxs)(xh.Fragment, {
            children: [(0, Vb.jsx)(Ot, {
              view: Bh,
              claimingKeys: Vh,
              hyperWaitingCount: Wh,
              onClaim: fh,
              hidden: kh
            }), (0, Vb.jsxs)("div", {
              className: "SeasonPassScreenActions",
              style: kh ? Bt : void 0,
              children: [(0, Vb.jsx)(eH, {
                count: Bh.claimable.length,
                claiming: Th
              }), (0, Vb.jsx)(UH.c, {
                waitingCount: Wh,
                hasHyperRank: Bh.state.hasHyperRank,
                accruing: (0, gH.s)(Bh)
              })]
            })]
          }, hh)
        }))]
      })
    }
    var Gt = Bh(5294);

    function yt() {
      return (0, Vb.jsx)(Gt.g, {
        source: "menuWallet",
        className: "MenuBarWallet"
      })
    }
    var Pt = Bh(1552);

    function rt(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
      return Bh => (0, Vb.jsxs)(Vb.Fragment, {
        children: [(0, Vb.jsx)("span", {
          className: Bh,
          children: hh
        }), bh]
      })
    }

    function Ut(hh) {
      return (0, th.q)((0, th.B)(hh))
    }

    function At() {
      const {
        t: hh
      } = (0, Rh.D)(), {
        gameState: bh
      } = (0, Th.m)(["gameState"]), Bh = (0, jO.o)(), xh = yn(), Vh = !!(0, vh.h)("canCustomiseChar"), kh = (0, Un.b)(), Oh = "inGame" === bh, nh = hh => () => {
        Hh.f.openPage(hh)
      }, oh = [{
        key: Ut(Xh.o.SETTINGS),
        page: Xh.o.SETTINGS,
        seasonPassTab: null,
        icon: "gear",
        title: hh("general:settings"),
        name: rt(hh("general:settings")),
        open: nh(Xh.o.SETTINGS),
        Shown: null
      }];
      if (Oh && !Vh || oh.push({
          key: Ut(Xh.o.CUSTOMISATION),
          page: Xh.o.CUSTOMISATION,
          seasonPassTab: null,
          icon: "shirt",
          title: hh("general:customize"),
          name: rt(hh("general:customize")),
          open: nh(Xh.o.CUSTOMISATION),
          Shown: null
        }), Zh.featureFlags.useSocialFeatures && oh.push({
          key: Ut(Xh.o.SOCIAL),
          page: Xh.o.SOCIAL,
          seasonPassTab: null,
          icon: "user-group",
          title: hh("socialBar:social"),
          name: rt(hh("socialBar:social"), (0, Vb.jsx)(no.e, {})),
          open: () => {
            (0, gh.reportAnalyticsClick)({
              id: "social.open_menu",
              value: "menu_tab"
            }), Hh.f.openPage(Xh.o.SOCIAL)
          },
          Shown: null
        }), Bh) {
        const bh = null !== Bh.gifting;
        oh.push({
          key: Ut(Xh.o.SEASON_PASS),
          page: Xh.o.SEASON_PASS,
          seasonPassTab: bh ? "pass" : null,
          icon: "ticket-perforated",
          title: hh("seasonPass:title"),
          name: rt(hh("seasonPass:title")),
          open: () => {
            (0, NH.d)("menuTab")
          },
          Shown: null
        }), bh && oh.push({
          key: `${Ut(Xh.o.SEASON_PASS)}_gifting`,
          page: Xh.o.SEASON_PASS,
          seasonPassTab: "gifting",
          icon: "gift",
          title: hh("seasonPass:giftingTab"),
          name: rt(hh("seasonPass:giftingTab")),
          open: () => {
            (0, NH.d)("menuTab", "gifting")
          },
          Shown: null
        })
      }
      if (Wn) {
        const {
          Label: hh,
          Shown: bh
        } = Wn;
        oh.push({
          key: Ut(Xh.H),
          page: Xh.H,
          seasonPassTab: null,
          icon: "trophy",
          title: null,
          name: bh => (0, Vb.jsx)(hh, {
            nameClassName: bh
          }),
          open: nh(Xh.H),
          Shown: bh
        })
      }
      return xh.shown && oh.push({
        key: Ut(Xh.o.COSMETIC_SHOP),
        page: Xh.o.COSMETIC_SHOP,
        seasonPassTab: null,
        icon: "store",
        title: hh("store:title"),
        name: rt(hh("store:title"), (0, Vb.jsx)(Pn, {
          badge: xh.badge
        })),
        open: nh(Xh.o.COSMETIC_SHOP),
        Shown: null
      }), kh && oh.push({
        key: Ut(Xh.o.LOBBY_LEADERBOARD),
        page: Xh.o.LOBBY_LEADERBOARD,
        seasonPassTab: null,
        icon: rn.h.icon,
        title: hh("general:lobby"),
        name: rt(hh("general:lobby")),
        open: rn.h.open,
        Shown: null
      }), oh
    }

    function Mt(hh) {
      let {
        entry: bh,
        children: Bh
      } = hh;
      const {
        Shown: xh
      } = bh;
      return null === xh ? (0, Vb.jsx)(Vb.Fragment, {
        children: Bh
      }) : (0, Vb.jsx)(xh, {
        children: Bh
      })
    }

    function Et(hh, bh, Bh) {
      return hh.page === bh && (null === hh.seasonPassTab || hh.seasonPassTab === Bh)
    }
    var ut = Bh(1384);
    const hf = ["full", "named", "compact", "icons"];

    function bf(hh) {
      var bh;
      let {
        entry: Bh,
        open: xh,
        joined: Vh,
        inGame: kh
      } = hh;
      const Oh = {
          ...kh ? {
            role: "button"
          } : (0, Ah.ib)({
            focusOnClick: !1
          }),
          ...Pt.e
        },
        vh = (0, HR.f)((hh => {
          (0, Ah.ab)(hh.currentTarget), xh || Bh.open()
        }), "pointerup");
      return (0, Vb.jsxs)("div", {
        ...Oh,
        ...(0, gh.getAnalyticsClickAttributes)({
          id: "menu.page_tab",
          value: Bh.key
        }, xh),
        onPointerDown: hh => {
          Oh.onPointerDown(hh), vh.onPointerDown(hh)
        },
        onPointerUp: hh => {
          Oh.onPointerUp(hh), vh.onPointerUp(hh)
        },
        onClick: vh.onClick,
        title: null !== (bh = Bh.title) && void 0 !== bh ? bh : void 0,
        "aria-current": xh ? "page" : void 0,
        "data-pad-tab": !0,
        "data-pad-selected": xh ? "true" : void 0,
        className: WB()("MenuPageTab", {
          MenuPageTabOpen: xh,
          MenuPageTabJoined: Vh
        }),
        children: [(0, Vb.jsx)(Mh.b, {
          name: Bh.icon,
          fixedWidth: !0
        }), Bh.name("MenuPageTabName")]
      })
    }

    function Bf(hh) {
      let {
        page: bh
      } = hh;
      const {
        t: Bh
      } = (0, Rh.D)(), {
        gameState: Vh
      } = (0, Th.m)(["gameState"]), kh = At(), Oh = (0, NH.i)(), [vh, Zh] = (0, xh.useState)(null), [nh, oh] = (0, xh.useState)(null);
      ! function(hh, bh) {
        (0, xh.useLayoutEffect)((() => {
          if (!hh || !bh) return;
          const Bh = hh.parentElement,
            xh = () => bh.offsetWidth <= hh.clientWidth + 1,
            Vh = new ResizeObserver((() => {
              var hh;
              if ((0, ut.s)(window.innerWidth, window.innerHeight)) return void(Bh.dataset.pageTabs = "dropdown");
              let bh = hf.indexOf(null !== (hh = Bh.dataset.pageTabs) && void 0 !== hh ? hh : "");
              if (-1 === bh && (bh = void 0 === Bh.dataset.pageTabs ? 0 : hf.length - 1, Bh.dataset.pageTabs = hf[bh]), xh()) {
                for (; bh > 0; bh--)
                  if (Bh.dataset.pageTabs = hf[bh - 1], !xh()) return void(Bh.dataset.pageTabs = hf[bh])
              } else {
                for (bh++; bh < hf.length; bh++)
                  if (Bh.dataset.pageTabs = hf[bh], xh()) return;
                Bh.dataset.pageTabs = "dropdown"
              }
            }));
          Vh.observe(Bh), Vh.observe(hh), Vh.observe(bh);
          for (const bh of Bh.children)
            if (bh !== hh) {
              Vh.observe(bh);
              for (const hh of bh.children) Vh.observe(hh)
            } return () => {
            Vh.disconnect(), delete Bh.dataset.pageTabs
          }
        }), [hh, bh])
      }(vh, nh);
      const Wh = "inGame" === Vh;
      return (0, Vb.jsx)("div", {
        ref: Zh,
        className: "MenuPageTabs",
        children: (0, Vb.jsx)("div", {
          ref: oh,
          className: "MenuPageTabsRow",
          role: "group",
          "aria-label": Bh("settingsMenu:menuPages"),
          "data-pad-tabs": "1",
          children: kh.map(((hh, Bh) => (0, Vb.jsx)(Mt, {
            entry: hh,
            children: (0, Vb.jsx)(bf, {
              entry: hh,
              open: Et(hh, bh, Oh),
              joined: Bh > 0 && kh[Bh - 1].page === hh.page,
              inGame: Wh
            })
          }, hh.key)))
        })
      })
    }
    var xf = Bh(2129);

    function Vf(hh) {
      let {
        entryKey: bh,
        onCount: Bh
      } = hh;
      return (0, xh.useEffect)((() => (Bh(bh, 1), () => {
        Bh(bh, -1)
      })), [bh, Bh]), null
    }

    function kf(hh) {
      let {
        entry: bh,
        onTouchPick: Bh
      } = hh;
      const xh = (0, HR.f)((() => {
        Bh(bh)
      }), "pointerup");
      return (0, Vb.jsxs)("div", {
        ...Pt.e,
        onPointerDown: hh => {
          Pt.e.onPointerDown(hh), xh.onPointerDown(hh)
        },
        onPointerUp: hh => {
          Pt.e.onPointerUp(hh), xh.onPointerUp(hh)
        },
        className: "MenuPageTabsDropdownRow",
        children: [(0, Vb.jsx)(Mh.b, {
          name: bh.icon,
          fixedWidth: !0
        }), bh.name("MenuPageTabsDropdownRowName")]
      })
    }

    function Of(hh) {
      var bh, Bh;
      let {
        page: Vh
      } = hh;
      const {
        t: kh
      } = (0, Rh.D)(), {
        gameState: Oh
      } = (0, Th.m)(["gameState"]), vh = At(), Zh = (0, NH.i)(), nh = (0, xh.useRef)(null), [oh, Wh] = (0, xh.useState)((() => new Map)), Hh = (0, xh.useCallback)(((hh, bh) => {
        Wh((Bh => {
          var xh;
          return new Map(Bh).set(hh, (null !== (xh = Bh.get(hh)) && void 0 !== xh ? xh : 0) + bh)
        }))
      }), []);
      (0, xh.useEffect)((() => {
        const hh = nh.current;
        return (0, xf.d)((() => (0, xf.u)() && (0, Ox.h)(hh)))
      }), []), (0, xh.useEffect)((() => {
        const hh = nh.current,
          bh = new ResizeObserver((bh => {
            let [Bh] = bh;
            0 === Bh.contentRect.height && (0, Ox.h)(hh)
          }));
        return bh.observe(hh), () => {
          bh.disconnect()
        }
      }), []);
      const th = vh.filter((hh => null !== hh.Shown)),
        fh = vh.filter((hh => {
          var bh;
          return null === hh.Shown || (null !== (bh = oh.get(hh.key)) && void 0 !== bh ? bh : 0) > 0
        })),
        Xh = vh.find((hh => Et(hh, Vh, Zh))),
        Kh = hh => {
          hh !== Xh && ((0, gh.reportAnalyticsClick)({
            id: "menu.page_tab",
            value: hh.key
          }), hh.open())
        },
        mh = hh => {
          (0, Ox.h)(nh.current), Kh(hh)
        };
      return (0, Vb.jsxs)("div", {
        ref: nh,
        className: "MenuPageTabsDropdown",
        onPointerDownCapture: hh => {
          (0, Ah.ab)(hh.currentTarget)
        },
        children: [th.map((hh => (0, Vb.jsx)(Mt, {
          entry: hh,
          children: (0, Vb.jsx)(Vf, {
            entryKey: hh.key,
            onCount: Hh
          })
        }, hh.key))), (0, Vb.jsx)(Ox.e, {
          options: fh.map((hh => ({
            value: hh.key,
            label: (0, Vb.jsx)(kf, {
              entry: hh,
              onTouchPick: mh
            })
          }))),
          value: null !== (bh = null === Xh || void 0 === Xh ? void 0 : Xh.key) && void 0 !== bh ? bh : "",
          label: (0, Vb.jsxs)(Vb.Fragment, {
            children: [(0, Vb.jsx)(Mh.b, {
              name: null !== (Bh = null === Xh || void 0 === Xh ? void 0 : Xh.icon) && void 0 !== Bh ? Bh : "layer-group",
              fixedWidth: !0
            }), (0, Vb.jsxs)("span", {
              className: "MenuPageTabsDropdownCurrent",
              children: [null === Xh || void 0 === Xh ? void 0 : Xh.name("MenuPageTabsDropdownName"), void 0 === Xh && (0, Vb.jsx)("span", {
                className: "MenuPageTabsDropdownName",
                children: kh("settingsMenu:menuPages")
              })]
            })]
          }),
          keyboard: "inGame" !== Oh,
          controlClassName: "MenuPageTabsDropdownControl",
          menuClassName: "MenuPageTabsDropdownMenu",
          onChange: hh => {
            const bh = fh.find((bh => bh.key === hh.value));
            Kh(bh)
          }
        })]
      })
    }
    var vf = Bh(39974),
      Zf = Bh(4732),
      Rf = Bh(39976),
      nf = Bh(39978),
      of = Bh(39982),
      Wf = Bh(1349);
    const Tf = (0, xh.lazy)((() => Promise.all([Bh.e(148), Bh.e(269), Bh.e(270), Bh.e(150)]).then((() => Bh(42942))).then((hh => ({
      default: hh.CodeEditor
    })))));

    function Hf() {
      Hh.f.openPage(Xh.o.WORLD_CODE)
    }

    function tf() {
      null === Hh.f.topDialog() ? Hh.f.close() : Hh.f.closePage(Xh.o.WORLD_CODE)
    }
    const ff = (0, xh.memo)((function(hh) {
        let {
          show: bh
        } = hh;
        const {
          gameState: Bh
        } = (0, Th.m)(["gameState"]);
        return "inGame" === Bh && (0, Vb.jsx)(xh.Suspense, {
          fallback: null,
          children: (0, Vb.jsx)(Tf, {
            show: bh,
            onOpen: Hf,
            onClose: tf,
            isLobbyCode: !0
          })
        })
      })),
      Xf = (0, Rn.c)() ? (0, xh.lazy)((() => Promise.all([Bh.e(319), Bh.e(314), Bh.e(317), Bh.e(321), Bh.e(352), Bh.e(353)]).then((() => Bh(45020))))) : null,
      Kf = (0, xh.memo)((function() {
        const {
          t: hh
        } = (0, Rh.D)(), {
          gameState: bh,
          crosshairGameView: Bh,
          everythingMenuOverLoadingScreen: Oh,
          worldPanelHud: vh
        } = (0, Th.m)(["gameState", "crosshairGameView", "everythingMenuOverLoadingScreen", "worldPanelHud"]), nh = (0, vf.e)("legacyNavigationBar"), oh = (0, Hh.n)(), Wh = (0, Wf.d)(oh), fh = (0, th.y)(Wh), Kh = (0, th.o)(Wh), wh = (0, th.n)(oh), lh = (0, th.i)(oh), Ch = "inGame" === bh, ih = (0, bB.usePurchasesAllowed)(), [Yh, Qh] = (0, xh.useState)(null), Lh = (0, xh.useRef)(null), ph = (0, th.l)(oh, Xh.o.CUSTOMISATION);
        (0, xh.useEffect)((() => {
          ph && (0, gh.reportAnalyticsClick)({
            id: "customise.open",
            value: (0, Zf.e)()
          })
        }), [ph]), (0, xh.useEffect)((() => {
          !lh && Th.d.get("everythingMenuOverLoadingScreen") && Th.d.set({
            everythingMenuOverLoadingScreen: !1
          })
        }), [lh]);
        const dh = fh === Xh.o.SHOP,
          Ih = (0, xh.useRef)(null),
          Jh = (0, xh.useCallback)((() => null !== Ih.current && (0, ET.f)(Ih.current)), []);
        (0, xh.useEffect)((() => Hh.f.registerStepBack(Jh)), [Jh]);
        const Sh = lh && !Bh && null === (0, th.G)(oh),
          ah = function(hh) {
            const {
              userContext: bh
            } = (0, kh.e)(), Bh = Jn("menuAdForRanks", bh !== Zb.NULL_USER_CONTEXT ? (0, hH.e)(bh.getPlayerRanks()) : null, !0), xh = !(0, Zh.isMobileApp)() && (0, bH.k)() && Bh;
            return {
              shown: an(hh, xh) && hh,
              mountsAd: xh
            }
          }(Sh && fh !== Xh.o.COSMETIC_SHOP && fh !== Xh.o.WORLD_CODE),
          Nh = !Ch,
          Fh = Sh && Nh;
        let sh = Nh || fh === Xh.H ? "1" : "0.85";
        null !== vh && (sh = "0"), (0, xh.useLayoutEffect)((() => {
          if (Fh) return Th.d.set({
            menuCoversPage: !0
          }), () => {
            Th.d.set({
              menuCoversPage: !1
            })
          }
        }), [Fh]), (0, nf.b)("EverythingMenuShown", Sh), (0, nf.b)("EverythingMenuCoversPage", Fh);
        const qh = (0, xh.useRef)(null),
          zh = Sh && Ch;
        (0, Rf.i)(qh, zh && Kh, ".PauseMenuLeave", "leave"), (0, Rf.i)(qh, zh, ".EverythingMenuBody", "menu");
        const ch = null !== fh && !dh,
          Dh = ch && fh !== Xh.o.WORLD_CODE && nh,
          [jh, eh] = (0, xh.useState)(null),
          [Gh, yh] = (0, xh.useState)(null),
          Ph = (0, xh.useMemo)((() => ({
            page: jh,
            tabs: Gh,
            body: Ih,
            pageTabs: Dh
          })), [jh, Gh, Dh]),
          [Uh, Mh] = (0, xh.useState)(0),
          uh = Uh > 0;
        (0, Rf.i)(qh, zh && ch, uh ? ".MenuPageLeaveOnTabs" : ".MenuPageLeaveInBar", "pageLeave");
        const hb = (0, Vb.jsx)("div", {
            className: "EverythingMenuBarTabs",
            ref: yh
          }),
          bb = (0, Vb.jsx)("div", {
            className: WB()("EverythingMenuCloseButtonClickZone", {
              EverythingMenuCloseButtonInSlot: null !== Yh,
              EverythingMenuCloseButtonInBar: ch
            }),
            "data-click-sound": "on",
            onClick: () => {
              Hh.f.closeTop()
            },
            children: (0, Vb.jsx)(Ah.j, {
              className: "EverythingMenuCloseButton",
              padBack: null === Yh
            })
          });
        return (0, Vb.jsx)(PO.b, {
          showing: lh,
          globallyUniqueKey: Sk.e,
          alwaysMountChildren: !0,
          keepsMovement: dh,
          doGameplayStartStopOnShow: Ch && fh !== Xh.o.WORLD_CODE,
          children: (0, Vb.jsx)(UO.d, {
            className: WB()("EverythingMenuContainer", {
              EverythingMenuOverLoadingScreen: Oh,
              EverythingMenuWorldTouchControl: "touchControls" === vh
            }),
            show: Sh,
            children: (0, Vb.jsx)(rO.c, {
              close: () => {
                Hh.f.back()
              },
              escDoesExit: fh !== Xh.o.WORLD_CODE,
              togglePointerLock: !1,
              closeClassnameList: null !== Yh ? FR : void 0,
              closeOnPressBackground: qR,
              children: (0, Vb.jsxs)("div", {
                className: WB()("EverythingMenu", {
                  EverythingMenuWithBar: ch && !uh,
                  EverythingMenuWithAd: ah.shown
                }),
                ref: qh,
                style: {
                  "--everythingMenuBodyBackgroundOpacity": sh
                },
                children: [(null !== fh && !ch || Kh && !Ch) && null === Yh && bb, null !== fh && null !== Yh && (0, Vh.createPortal)(bb, Yh), (0, Vb.jsx)("div", {
                  ref: Ih,
                  className: "EverythingMenuBody",
                  "data-pad-initial-area": !0,
                  "data-pad-tab-panel": !0,
                  children: (0, Vb.jsx)(rh.f.Provider, {
                    value: Ph,
                    children: (0, Vb.jsxs)(rh.d.Provider, {
                      value: Mh,
                      children: [(wh || Ch) && (0, Vb.jsx)(To, {
                        open: wh,
                        show: Kh
                      }), (0, Vb.jsx)(FO, {
                        show: fh === Xh.o.SETTINGS
                      }), (0, Vb.jsx)(yO, {
                        show: fh === Xh.o.CUSTOMISATION
                      }), (0, Vb.jsx)(OR.Provider, {
                        value: Qh,
                        children: (0, Vb.jsx)(xh.Suspense, {
                          fallback: null,
                          children: (0, Vb.jsx)(MR, {
                            show: dh
                          })
                        })
                      }), (0, Vb.jsx)(vn, {
                        show: fh === Xh.o.LOBBY_LEADERBOARD
                      }), ih && (0, Vb.jsx)(MT, {
                        show: fh === Xh.o.COSMETIC_SHOP
                      }), !ih && (0, Vb.jsx)(JT, {
                        show: fh === Xh.o.COSMETIC_SHOP
                      }), (0, Vb.jsx)(JH, {
                        show: fh === Xh.o.SOCIAL
                      }), (0, Vb.jsx)(zt, {
                        show: fh === Xh.o.SEASON_PASS
                      }), (0, Vb.jsx)(ff, {
                        show: fh === Xh.o.WORLD_CODE
                      }), Xf && fh === Xh.H && (0, Vb.jsx)(xh.Suspense, {
                        fallback: (0, Vb.jsx)(Eh.c, {}),
                        children: (0, Vb.jsx)(Xf, {})
                      })]
                    })
                  })
                }), ch && (0, Vb.jsxs)("div", {
                  className: WB()("EverythingMenuBar", {
                    EverythingMenuBarCornerOnly: uh,
                    EverythingMenuBarWithPageTabs: Dh
                  }),
                  "data-taps-while-playing": "touchControls" === vh ? "" : void 0,
                  children: [(0, Vb.jsxs)("div", {
                    className: "EverythingMenuBarStart",
                    children: [!uh && (0, Vb.jsx)(Hn.f, {
                      place: "bar"
                    }), Dh && (0, Vb.jsx)(Of, {
                      page: fh
                    }), Dh && hb, (0, Vb.jsx)("div", {
                      className: "EverythingMenuBarPage",
                      ref: eh
                    })]
                  }), !Dh && hb, Dh && (0, Vb.jsx)(Bf, {
                    page: fh
                  }), (0, Vb.jsxs)("div", {
                    className: "EverythingMenuBarControls",
                    children: [!Ch && (0, mh.isDiscordClient)() && (0, Vb.jsx)(Ah.R, {
                      className: "EverythingMenuDiscordExit",
                      onClick: () => {
                        (0, jB.p)()
                      },
                      children: hh("settingsMenu:exitGame")
                    }), ih && (0, Vb.jsx)(yt, {}), null === Yh && bb]
                  })]
                }), (0, Vb.jsx)(xh.Suspense, {
                  fallback: null,
                  children: (0, Vb.jsx)(of.e, {})
                }), (ah.mountsAd || ah.shown) && (0, Vb.jsx)(UO.d, {
                  ref: Lh,
                  className: WB()("EverythingMenuBannerDiv", {
                    EverythingMenuBannerDivShop: dh
                  }),
                  show: ah.shown,
                  "data-pad-hint-bar-avoid": !0,
                  "data-pad-no-step-in": !0,
                  children: ah.mountsAd && (0, Vb.jsx)(uT.b, {
                    info: {
                      adId: 2,
                      adType: "leaderboard",
                      adAlias: "banner_shop"
                    },
                    sizeInfo: {
                      parentRef: Lh
                    },
                    showing: ah.shown,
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
  39884: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Rh,
      e: () => nh
    });
    const xh = Bh.p + "static/media/giftCard2100.1e9900c2f585fe0ff91c.webp",
      Vh = Bh.p + "static/media/giftCard2100_small.163477753d762e232e88.webp",
      kh = Bh.p + "static/media/giftCard5250.2ed4e9ee30146af0e587.webp",
      Oh = Bh.p + "static/media/giftCard11000.3e5f7d5784d8e615234e.webp",
      vh = Bh.p + "static/media/giftCard22000.df0ce854936817fd62f1.webp",
      Zh = new Map([
        [2100, xh],
        [5250, kh],
        [11e3, Oh],
        [22e3, vh]
      ]);

    function Rh(hh) {
      return Zh.get(hh)
    }
    const nh = Vh
  },
  39917: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => th,
      d: () => Xh
    });
    Bh(39926);
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(1546),
      Zh = Bh(1924),
      Rh = Bh(5287),
      nh = Bh(1835),
      oh = Bh(4803),
      Wh = Bh(5615),
      Th = Bh(3928),
      Hh = Bh(1364);

    function th(hh) {
      let {
        endsAt: bh,
        className: Bh,
        children: xh
      } = hh;
      return (0, Hh.jsxs)(vh.c, {
        level: 2,
        as: "span",
        className: kh()("NewPlayerDealClock", Bh),
        children: [(0, Hh.jsx)(nh.b, {
          name: "hourglass"
        }), (0, Hh.jsx)(Rh.c, {
          toTime: bh
        }), xh]
      })
    }

    function fh(hh) {
      let {
        offered: bh,
        needsLogin: Bh,
        busy: xh,
        highlight: Vh,
        lit: Rh,
        onBuy: nh
      } = hh;
      const {
        t: th
      } = (0, Oh.D)(), {
        pack: fh
      } = bh, Xh = (0, Wh.h)(bh.package), Kh = th("newPlayerDeal:split", {
        usual: fh.usualGems.toLocaleString(),
        bonus: (fh.gems - fh.usualGems).toLocaleString()
      });
      return (0, Hh.jsxs)(vh.c, {
        level: 2,
        className: kh()("NewPlayerDealPack", {
          NewPlayerDealPackHighlight: Vh
        }),
        children: [(0, Hh.jsxs)("div", {
          className: "NewPlayerDealPackArt",
          children: [Rh && (0, Hh.jsxs)("span", {
            className: "NewPlayerDealPackLight",
            "aria-hidden": !0,
            children: [(0, Hh.jsx)("span", {
              className: "NewPlayerDealPackRays"
            }), (0, Hh.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Hh.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            }), (0, Hh.jsx)("i", {
              className: "NewPlayerDealPackSparkle"
            })]
          }), (0, Hh.jsx)("img", {
            src: Th.c[bh.tier],
            alt: "",
            draggable: !1
          }), (0, Hh.jsx)(vh.c, {
            level: 3,
            as: "span",
            className: "NewPlayerDealTag",
            children: th("newPlayerDeal:tag")
          })]
        }), (0, Hh.jsxs)("div", {
          className: "NewPlayerDealPackText",
          children: [(0, Hh.jsx)(oh.j, {
            className: "NewPlayerDealPackAmount",
            amount: fh.gems
          }), Rh && (0, Hh.jsx)(vh.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealSplit",
            children: Kh
          }), !Rh && (0, Hh.jsx)("span", {
            className: "NewPlayerDealSplit",
            children: Kh
          })]
        }), (0, Hh.jsx)(Zh.l, {
          className: "NewPlayerDealBuy",
          loading: xh,
          onClick: nh,
          ariaLabel: th("newPlayerDeal:buyLabel", {
            amount: fh.gems.toLocaleString(),
            price: Xh
          }),
          children: th(Bh ? "newPlayerDeal:logInToBuy" : "newPlayerDeal:buy", {
            price: Xh
          })
        })]
      })
    }

    function Xh(hh) {
      let {
        view: bh,
        needsLogin: Bh,
        busy: Vh,
        highlight: Zh,
        lit: Rh = !1,
        limitBelow: nh = !0,
        onBuy: oh
      } = hh;
      const {
        t: Wh
      } = (0, Oh.D)();
      return (0, Hh.jsxs)("div", {
        className: kh()("NewPlayerDealPacks", bh.packs.length > 1 ? "NewPlayerDealPacksTwo" : "NewPlayerDealPacksOne"),
        children: [bh.packs.map(((hh, bh) => (0, Hh.jsxs)(xh.Fragment, {
          children: [bh > 0 && (0, Hh.jsx)("div", {
            className: "NewPlayerDealDivider",
            "aria-hidden": !0,
            children: (0, Hh.jsx)("i", {})
          }), (0, Hh.jsx)(fh, {
            offered: hh,
            needsLogin: Bh,
            busy: Vh,
            highlight: Zh === hh.pack.packageId,
            lit: Rh,
            onBuy: () => {
              oh(hh)
            }
          })]
        }, hh.pack.packageId))), nh && (0, Hh.jsx)("div", {
          className: "NewPlayerDealUnder",
          children: (0, Hh.jsx)(vh.c, {
            level: 2,
            as: "span",
            className: "NewPlayerDealLimit",
            children: Wh("newPlayerDeal:limit")
          })
        })]
      })
    }
  },
  39930: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => ph,
      e: () => Ih,
      f: () => Lh
    });
    Bh(39926);
    var xh = Bh(5363),
      Vh = Bh(1950),
      kh = Bh(5355),
      Oh = Bh(5424),
      vh = Bh(5489),
      Zh = Bh(5473),
      Rh = Bh(5390),
      nh = Bh(1467),
      oh = Bh(1804),
      Wh = Bh(1388),
      Th = Bh(1924),
      Hh = Bh(1835),
      th = Bh(4803),
      fh = Bh(5300),
      Xh = Bh(5433),
      Kh = Bh(5263),
      mh = Bh(5269),
      wh = Bh(5273),
      lh = Bh(1364);
    const Ch = new vh.d(Rh.getBillingClient, Rh.addPurchaseRecordListener);

    function ih(hh, bh) {
      return (null === hh || !(0, Kh.q)(hh)) && ((0, Vh.reportAnalyticsClick)({
        id: "store.purchase_done",
        value: `self:${bh.pack.packageId}`
      }), null !== hh && (0, Kh.u)(hh), (0, Xh.t)() || ph(bh.pack.gems), !0)
    }
    const Yh = "newPlayerDeal";

    function Qh(hh, bh) {
      const Bh = hh.packs[bh];
      return void 0 === Bh ? null : {
        pkg: Bh.package,
        hostInput: (0, Zh.b)(Yh, null)
      }
    }

    function Lh(hh, bh) {
      const Bh = null === (0, mh.i)() && !bh;
      (0, Zh.l)(Bh ? Qh(hh, 0) : null), (0, Zh.l)(Bh ? Qh(hh, 1) : null)
    }

    function ph(hh) {
      oh.NotificationProvider.showCustomPopup({
        body: bh => (0, lh.jsx)(dh, {
          gems: hh,
          close: bh
        }),
        middleScreenPopupClassName: "NewPlayerDealAddedPopup",
        disableExitButton: !0
      })
    }

    function dh(hh) {
      let {
        gems: bh,
        close: Bh
      } = hh;
      const {
        t: xh
      } = (0, nh.D)();
      return (0, lh.jsxs)("div", {
        className: "NewPlayerDealAdded",
        children: [(0, lh.jsxs)("div", {
          className: "NewPlayerDealAddedHead",
          children: [(0, lh.jsx)(Hh.b, {
            name: "circle-check"
          }), (0, lh.jsx)(th.j, {
            amount: bh
          }), (0, lh.jsx)("span", {
            children: xh("newPlayerDeal:added")
          })]
        }), (0, lh.jsx)(Th.l, {
          className: "NewPlayerDealAddedOk",
          onClick: Bh,
          children: xh("general:ok")
        })]
      })
    }

    function Ih(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : () => {};
      const {
        userContext: Bh
      } = (0, Wh.e)(), Vh = (hh, Bh) => {
        bh(), (0, kh.b)(hh, Bh, {
          newPlayerDeal: !0
        })
      }, {
        purchaseUnderWay: vh,
        notice: Zh,
        buy: nh
      } = (0, Oh.e)(Vh), oh = (0, Rh.usePageBillingEligible)(Bh), Th = (0, mh.i)(), Hh = null === Th ? !oh : Th.guest && !Bh.isLoggedIn();
      return {
        purchaseUnderWay: vh,
        notice: Zh,
        needsLogin: Hh,
        buyPack: function(bh, kh) {
          (0, Kh.F)("new_player_deal.buy", (0, wh.e)(bh.arm, hh, kh.pack.packageId)), null === Th ? nh(function(hh) {
            return {
              sku: hh.pack.packageId,
              tier: hh.tier,
              amount: hh.pack.gems,
              bonusPercent: 0,
              package: hh.package
            }
          }(kh), null, Yh, {
            followPending: !1
          }).then((hh => {
            ! function(hh, bh, Bh) {
              const Vh = (0, Kh.c)(bh);
              switch (hh.kind) {
                case "completed":
                  ih(Vh, Bh);
                  break;
                case "pending":
                case "blocked":
                  Ch.followForPage(hh.intentId, (() => {
                    fh.premiumCurrencyWalletStore.refresh(), ih(Vh, Bh)
                  }));
                  break;
                case "unknownPackage":
                  (0, Kh.M)(bh, null);
                  break;
                case "failed":
                  hh.errorKey === xh.f.newPlayerDealUnavailable && (0, Kh.M)(bh, null)
              }
            }(hh, Bh, kh)
          })) : Hh ? Vh(kh.pack.packageId, null) : ih((0, Kh.c)(Bh), kh) && (0, Xh.t)() && (0, Xh.C)({
            amount: kh.pack.gems,
            bonus: 0,
            bonusTrack: null,
            tier: kh.tier,
            key: null,
            heldInWallet: 0
          })
        }
      }
    }
  },
  39982: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Ch,
      i: () => Yh,
      m: () => ih
    });
    var xh = Bh(52),
      Vh = Bh(429),
      kh = Bh(4869),
      Oh = Bh(1546),
      vh = Bh(1924),
      Zh = Bh(1835),
      Rh = Bh(1467),
      nh = Bh(19),
      oh = Bh(1342),
      Wh = Bh(39988),
      Th = Bh(10680),
      Hh = Bh(39993);
    const th = ["", "postMatch:potgKill", "postMatch:potgDoubleKill", "postMatch:potgTripleKill", "postMatch:potgQuadKill"];

    function fh(hh, bh) {
      const Bh = 0 === hh.kills ? null : bh(1 === hh.kills && hh.finalKill ? "postMatch:potgFinalKill" : th[Math.min(hh.kills, th.length - 1)]);
      if (0 === hh.beds) return null !== Bh && void 0 !== Bh ? Bh : "";
      if (null === Bh) return 1 === hh.beds ? bh("postMatch:potgBedBreak") : bh("postMatch:potgBedBreaks", {
        count: String(hh.beds)
      });
      const xh = 1 === hh.beds ? bh("postMatch:potgBedBreakJoined") : bh("postMatch:potgBedBreaks", {
        count: String(hh.beds)
      });
      return bh("postMatch:potgKillsAndBeds", {
        kills: Bh,
        beds: xh
      })
    }
    var Xh = Bh(39995),
      Kh = Bh(1364);
    let mh = null;
    const wh = new Set;

    function lh() {
      const hh = ih(),
        bh = function() {
          const [hh, bh] = (0, xh.useState)(mh);
          return (0, xh.useEffect)((() => {
            const hh = () => {
              bh(mh)
            };
            return wh.add(hh), hh(), () => {
              wh.delete(hh)
            }
          }), []), hh
        }(),
        Bh = (0, Xh.h)(),
        Vh = (0, Wh.c)(),
        {
          isUiHidden: kh
        } = (0, nh.m)(["isUiHidden"]);
      return null === hh || bh === hh.key || Bh || Vh || kh ? null : hh
    }

    function Ch() {
      const hh = lh(),
        bh = function() {
          const {
            isTouchScreen: hh,
            menuStack: bh
          } = (0, nh.m)(["isTouchScreen", "menuStack"]);
          return !hh && (0, oh.i)(bh) && !(0, oh.l)(bh, Vh.o.SHOP) && !(0, oh.l)(bh, Vh.o.WORLD_CODE)
        }(),
        {
          crosshairGameView: Bh
        } = (0, nh.m)(["crosshairGameView"]);
      return null === hh || !bh || Bh ? null : (0, Kh.jsx)("div", {
        className: "MatchReplayMenuRow",
        children: (0, Kh.jsx)(Yh, {
          offer: hh,
          close: () => {
            ! function(hh) {
              mh = hh;
              for (const bh of wh) bh()
            }(hh.key)
          }
        })
      })
    }

    function ih() {
      const hh = (0, kh.h)("matchReplay");
      return null !== hh && (0, Th.e)(hh.key) ? null : hh
    }

    function Yh(hh) {
      let {
        offer: bh,
        close: Bh
      } = hh;
      const {
        t: xh
      } = (0, Rh.D)();
      return (0, Kh.jsxs)(Oh.c, {
        level: 2,
        surface: "hud",
        className: "MatchReplayCard",
        children: [null !== bh.play && (0, Kh.jsxs)("div", {
          className: "MatchReplayCardText",
          children: [(0, Kh.jsx)("div", {
            className: "MatchReplayCardTitle SmallTextBold",
            children: xh("postMatch:playOfTheGame", {
              name: bh.play.name
            })
          }), (0, Kh.jsx)("div", {
            className: "MatchReplayCardPlay SmallTextLight",
            children: fh(bh.play, xh)
          })]
        }), (0, Kh.jsxs)(vh.f, {
          className: "MatchReplayCardWatch",
          onClick: () => {
            var hh, Bh;
            (0, Th.j)(bh.key, null !== (hh = null === (Bh = bh.play) || void 0 === Bh ? void 0 : Bh.playerEntityId) && void 0 !== hh ? hh : null).catch(Hh.e)
          },
          analyticsClick: {
            id: "post_match.watch_replay"
          },
          touchPressOn: "pointerup",
          children: [(0, Kh.jsx)(Zh.b, {
            name: "play"
          }), " ", null !== bh.play ? xh("postMatch:watch") : xh("postMatch:watchMatch")]
        }), void 0 !== Bh && (0, Kh.jsx)(vh.j, {
          className: "MatchReplayCardClose",
          onClick: Bh,
          touchPressOn: "pointerup"
        })]
      })
    }
  },
  39449: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Th
    });
    var xh = Bh(52),
      Vh = Bh(1535),
      kh = Bh(1467),
      Oh = Bh(87),
      vh = Bh(39456),
      Zh = Bh(1388),
      Rh = Bh(1924),
      nh = Bh(2240),
      oh = Bh(1835),
      Wh = Bh(1364);

    function Th(hh) {
      var bh;
      let {
        onRenamed: Bh,
        passEscape: Th = !1,
        autoFocus: Hh = !1
      } = hh;
      const {
        t: th
      } = (0, kh.D)(), {
        userContext: fh
      } = (0, Zh.e)(), [Xh, Kh] = (0, xh.useState)(null !== (bh = fh.getPlayerName()) && void 0 !== bh ? bh : ""), [mh, wh] = (0, xh.useState)(null), [lh, Ch] = (0, xh.useState)(!1), ih = (0, xh.useRef)(null), Yh = (0, xh.useRef)(Bh);
      Yh.current = Bh;
      const Qh = (0, xh.useRef)(!0);

      function Lh(hh) {
        hh !== Xh && ((0, Vh.p)(hh) ? (hh = (0, Vh.t)(hh), wh(th("homePage:nameCharacters"))) : wh(null), ih.current && (ih.current.value = hh), Kh(hh))
      }
      return (0, xh.useEffect)((() => (Qh.current = !0, () => {
        Qh.current = !1
      })), []), (0, xh.useEffect)((() => {
        var hh;
        Kh(null !== (hh = fh.getPlayerName()) && void 0 !== hh ? hh : "")
      }), [fh]), (0, xh.useEffect)((() => {
        const hh = ih.current;
        Hh && hh && (hh.focus(), hh.setSelectionRange(hh.value.length, hh.value.length))
      }), []), (0, Wh.jsxs)(Wh.Fragment, {
        children: [(0, Wh.jsxs)("div", {
          className: "EnterAccNameDivWrapper",
          "data-pad-initial-area": !0,
          children: [(0, Wh.jsxs)("div", {
            className: "EnterAccNameInputRow",
            children: [Oh.featureFlags.canChangeName && (0, Wh.jsx)(nh.b, {
              className: "EnterName",
              placeholderText: th("homePage:enterName"),
              maxLength: Vh.h,
              defaultValue: Xh,
              onValueChange: hh => {
                Lh(hh)
              },
              forcedText: lh || !Oh.featureFlags.canChangeName ? Xh : null,
              blurOnEnter: !0,
              passEscape: Th,
              domRef: ih
            }), (0, Wh.jsx)(Rh.c, {
              className: "ChooseRandomNameButton",
              onClick: () => {
                Lh((0, Vh.e)())
              },
              children: (0, Wh.jsx)(oh.b, {
                name: "dice",
                className: "ChooseRandomNameIcon"
              })
            }), !Oh.featureFlags.canChangeName && (0, Wh.jsx)("div", {
              className: "EnterName NoInput",
              children: (0, Vh.c)(Xh, !Oh.featureFlags.canSeeRealPlayerNames)
            })]
          }), (0, Wh.jsx)(Rh.c, {
            className: "ChooseNameButton",
            disabled: lh || Xh === fh.getPlayerName(),
            onClick: () => {
              Xh.length < Vh.l ? wh(th("homePage:changeNameMinLengthError", {
                length: Vh.l
              })) : Xh.length > Vh.h ? wh(th("homePage:changeNameMaxLengthError", {
                length: Vh.h
              })) : (Ch(!0), wh(null), (0, vh.e)(fh, Xh).then((hh => {
                var bh;
                "changed" === hh.outcome && (null === (bh = Yh.current) || void 0 === bh || bh.call(Yh, hh.name));
                Qh.current && (Ch(!1), "taken" === hh.outcome ? wh(th("homePage:nameTaken")) : "refused" === hh.outcome ? wh(hh.message) : "failed" === hh.outcome && wh(th((0, vh.d)(hh.failure))))
              })))
            },
            children: th("general:choose")
          })]
        }), mh && (0, Wh.jsx)("div", {
          className: "ChooseAccNameError",
          children: mh
        })]
      })
    }
  },
  39781: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Wh
    });
    var xh = Bh(1546),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1950),
      vh = Bh(1943),
      Zh = Bh(2828),
      Rh = Bh(2601),
      nh = Bh(1364);

    function oh(hh) {
      return Array.isArray(hh) ? hh.map((hh => "object" === typeof hh && "style" in hh && hh.style ? {
        ...hh,
        style: {
          ...hh.style,
          colour: void 0,
          color: void 0
        }
      } : hh)) : hh
    }

    function Wh(hh) {
      var bh, Bh;
      let {
        title: Vh,
        buttonText: Wh,
        onClick: Th,
        analyticsClick: Hh,
        touchPressOn: th,
        compact: fh = !1
      } = hh;
      return (0, nh.jsxs)(xh.c, {
        level: 2,
        className: kh()("ShopHyperOffer", {
          Compact: fh
        }),
        "data-pad-focusable": !0,
        ...(0, Oh.getAnalyticsClickAttributes)(Hh),
        ...th ? (0, vh.f)(Th, th) : {
          onClick: Th
        },
        children: [(0, nh.jsx)(Zh.e, {
          className: "ShopHyperOfferLogo"
        }), (0, nh.jsx)("div", {
          className: "ShopHyperOfferTitle",
          children: (0, nh.jsx)(Rh.c, {
            text: null !== (bh = oh(Vh)) && void 0 !== bh ? bh : ""
          })
        }), !fh && void 0 !== Wh && (0, nh.jsx)("div", {
          className: "ShopHyperOfferButton",
          children: (0, nh.jsx)(Rh.c, {
            text: null !== (Bh = oh(Wh)) && void 0 !== Bh ? Bh : ""
          })
        })]
      })
    }
  },
  39468: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => oh,
      f: () => nh
    });
    var xh = Bh(1467),
      Vh = Bh(87),
      kh = Bh(7686),
      Oh = Bh(1388),
      vh = Bh(1924),
      Zh = Bh(1835),
      Rh = Bh(1364);

    function nh(hh) {
      return Vh.featureFlags.useLogin && (null !== hh.loggedInInfo || hh.isLoggedIn())
    }

    function oh(hh) {
      let {
        className: bh
      } = hh;
      const {
        t: Bh
      } = (0, xh.D)(), {
        userContext: Vh
      } = (0, Oh.e)();
      return nh(Vh) ? (0, Rh.jsxs)(vh.R, {
        onClick: () => {
          (0, kh.g)(Vh.whamm)
        },
        analyticsClick: {
          id: "auth.sign_out",
          value: Vh.type
        },
        className: bh,
        children: [(0, Rh.jsx)(Zh.b, {
          name: "right-from-bracket"
        }), Bh("auth:signOut")]
      }) : null
    }
  },
  39477: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Xh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(7587),
      Oh = Bh(1467),
      vh = Bh(1835),
      Zh = Bh(1924),
      Rh = Bh(1965),
      nh = Bh(1804),
      oh = Bh(5022),
      Wh = Bh(1546),
      Th = Bh(1364);
    const Hh = {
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

    function th(hh) {
      let {
        platform: bh
      } = hh;
      const Bh = "youtube" === bh;
      return (0, Th.jsxs)("span", {
        className: Vh()("PlayerProfileSocialLinkIcon", {
          PlayerProfileSocialLinkIconYoutube: Bh
        }),
        children: [Bh && (0, Th.jsx)(oh.c, {
          variant: "white"
        }), !Bh && (0, Th.jsx)(vh.b, {
          name: Hh[bh].icon,
          kit: "brands"
        })]
      })
    }

    function fh(hh) {
      let {
        platform: bh,
        link: Bh,
        editable: xh,
        userContext: Vh,
        onLinksUpdated: oh
      } = hh;
      const {
        t: fh
      } = (0, Oh.D)(), Xh = Hh[bh];
      if (!Bh && !xh) return null;

      function Kh() {
        var hh;
        if (!Vh || !oh) return;
        nh.NotificationProvider.showInputPopup({
          title: "homePage:profileSocialLinkEditTitle",
          textOpts: {
            title: {
              platform: Xh.name
            }
          },
          prefixText: kh.s[bh],
          placeholderText: "playBloxd",
          initialValue: null !== (hh = null === Bh || void 0 === Bh ? void 0 : Bh.handle) && void 0 !== hh ? hh : "",
          maxLength: 30,
          submitText: "general:save",
          secondaryButtonText: Bh ? "general:remove" : void 0
        }).getResult().then((async hh => {
          if ("notificationTornDown" !== hh && null !== hh) try {
            "submit" === hh.type ? await Rh.c.setSocialLink(Vh, bh, hh.value) : await Rh.c.clearSocialLink(Vh, bh), oh()
          } catch (Bh) {
            console.error("Failed to update social link", Bh), nh.NotificationProvider.showAlertPopup({
              title: Bh.errorMessageForUser,
              confirmText: "general:ok"
            })
          }
        }))
      }
      if (Bh) {
        const hh = `@${Bh.handle}`;
        return (0, Th.jsxs)(Wh.c, {
          as: "a",
          level: 3,
          interactive: !0,
          className: "PlayerProfileSocialLink",
          style: {
            "--boxBackground": Xh.color
          },
          href: Bh.profileUrl,
          target: "_blank",
          rel: "noopener noreferrer",
          children: [(0, Th.jsxs)("div", {
            className: "PlayerProfileSocialLinkMain",
            children: [(0, Th.jsx)(th, {
              platform: bh
            }), (0, Th.jsx)("span", {
              className: "PlayerProfileSocialLinkText",
              children: (0, Th.jsx)("span", {
                className: "PlayerProfileSocialLinkName SmallTextBold",
                children: hh
              })
            })]
          }), xh && (0, Th.jsx)(Wh.c, {
            as: "button",
            level: 3,
            type: "button",
            className: "PlayerProfileSocialLinkEditButton",
            ...(0, Zh.ib)({
              stopPropagation: !0
            }),
            onClick: hh => {
              hh.stopPropagation(), hh.preventDefault(), Kh()
            },
            children: (0, Th.jsx)(vh.b, {
              name: "pen-to-square"
            })
          }), !xh && (0, Th.jsx)("span", {
            className: "PlayerProfileSocialLinkArrow",
            children: (0, Th.jsx)(vh.b, {
              name: "arrow-up-right-from-square"
            })
          })]
        })
      }
      return (0, Th.jsxs)(Wh.c, {
        as: "button",
        level: 3,
        interactive: !0,
        type: "button",
        className: "PlayerProfileSocialLink PlayerProfileSocialLinkUnlinked",
        style: {
          "--boxBackground": Xh.color
        },
        ...(0, Zh.ib)(),
        onClick: () => {
          Kh()
        },
        children: [(0, Th.jsx)(th, {
          platform: bh
        }), (0, Th.jsxs)("span", {
          className: "PlayerProfileSocialLinkText",
          children: [(0, Th.jsx)("span", {
            className: "PlayerProfileSocialLinkName SmallTextBold",
            children: Xh.name
          }), (0, Th.jsx)("span", {
            className: "PlayerProfileSocialLinkCount SmallTextLight",
            children: fh("homePage:profileSocialLinkAdd")
          })]
        }), (0, Th.jsx)(Wh.c, {
          as: "span",
          level: 3,
          className: "PlayerProfileSocialLinkEditButton",
          children: (0, Th.jsx)(vh.b, {
            name: "pen-to-square"
          })
        })]
      })
    }

    function Xh(hh) {
      let {
        socialLinks: bh,
        editable: Bh = !1,
        userContext: xh,
        onLinksUpdated: Vh
      } = hh;
      if (!Bh && 0 === bh.length) return null;
      const Oh = new Map(bh.map((hh => [hh.platform, hh]))),
        vh = Bh ? kh.r : bh.map((hh => hh.platform));
      return (0, Th.jsx)("div", {
        className: "PlayerProfileSocialLinks",
        children: (0, Th.jsx)("div", {
          className: "PlayerProfileSocialLinksList",
          children: vh.map((hh => (0, Th.jsx)(fh, {
            platform: hh,
            link: Oh.get(hh),
            editable: Bh,
            userContext: xh,
            onLinksUpdated: Vh
          }, hh)))
        })
      })
    }
  },
  39879: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Vh
    });
    var xh = Bh(1364);

    function Vh(hh) {
      let {
        title: bh
      } = hh;
      return (0, xh.jsx)("h2", {
        className: "StoreSectionDivider",
        children: (0, xh.jsx)("span", {
          className: "StoreSectionDividerTitle",
          children: bh
        })
      })
    }
  },
  39430: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      prefetchStoreOffers: () => vh
    });
    var xh = Bh(19),
      Vh = Bh(5382),
      kh = Bh(2389),
      Oh = Bh(10576);

    function vh(hh) {
      let bh = !1;
      (0, kh.f)((() => {
        (0, Vh.k)();
        (bh || void 0 === hh ? "landingPage" === xh.d.get("gameState") : hh) && (0, Oh.c)()
      })), bh = !0
    }
  },
  39816: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1364);

    function Oh(hh) {
      let {
        owned: bh,
        total: Bh
      } = hh;
      return Bh <= 1 ? null : (0, kh.jsx)("span", {
        className: "TierPips",
        children: Array.from({
          length: Bh
        }, ((hh, Bh) => (0, kh.jsx)("span", {
          className: Vh()("TierPip", {
            Filled: Bh < bh
          })
        }, Bh)))
      })
    }
  },
  39747: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => oh,
      d: () => th,
      e: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(429),
      kh = Bh(19),
      Oh = Bh(1342),
      vh = Bh(5219),
      Zh = Bh(5227),
      Rh = Bh(23);
    let nh = null;

    function oh() {
      nh = null
    }

    function Wh(hh) {
      const bh = hh.getOwnedCosmeticPacks(),
        Bh = (0, Zh.e)(hh.dailyDrop, bh);
      return (hh, xh) => (0, vh.z)(hh, xh, bh) || (0, Zh.h)(Bh, hh, xh)
    }

    function Th(hh, bh) {
      const Bh = {};
      for (const xh of Object.keys(hh)) {
        const Vh = hh[xh];
        void 0 !== Vh && bh(xh, Vh) && (Bh[xh] = Vh)
      }
      return Bh
    }

    function Hh(hh, bh) {
      return null === nh || (0, Oh.y)(hh) !== Vh.o.CUSTOMISATION || nh.account !== bh ? null : nh
    }

    function th(hh) {
      (0, xh.useEffect)((() => {
        oh()
      }), []);
      const [bh] = (0, xh.useState)((() => {
        const bh = Hh(kh.d.get("menuStack"), hh.whamm);
        if (null === bh) return null;
        const Bh = function(hh, bh, Bh, xh, Vh) {
          const kh = {},
            Oh = {};
          let vh = !1,
            Zh = !1;
          for (const nh of Object.keys(hh)) {
            const Rh = hh[nh];
            if (void 0 === Rh || Bh[nh] !== xh[nh]) continue;
            const oh = Vh(nh, Rh);
            bh[nh] !== Rh || oh ? (kh[nh] = Rh, Oh[nh] = oh, vh ||= oh) : Zh = !0
          }
          if (!vh) return {};
          if (!Zh) return kh;
          const Rh = {};
          for (const nh of Object.keys(kh)) Oh[nh] && (Rh[nh] = kh[nh]);
          return Rh
        }(bh.triedOn, bh.lockedThen, bh.worn, hh.getPlayerCosmetics(), Wh(hh));
        return {
          ...bh,
          triedOn: Bh
        }
      }));
      return bh
    }

    function fh(hh, bh, Bh) {
      const vh = (0, xh.useRef)({
        userContext: hh,
        state: bh,
        scrollTop: Bh
      });
      vh.current = {
        userContext: hh,
        state: bh,
        scrollTop: Bh
      }, (0, xh.useEffect)((() => () => {
        const hh = vh.current;
        ! function(hh, bh) {
          const Bh = (0, Oh.l)(hh, Vh.o.CUSTOMISATION) && (0, Oh.y)(hh) !== Vh.o.CUSTOMISATION;
          nh = Bh ? bh : null
        }(kh.d.get("menuStack"), function(hh, bh, Bh, xh) {
          return {
            ...bh,
            account: hh.whamm,
            scrollTop: Bh,
            worn: {
              ...hh.getPlayerCosmetics()
            },
            lockedThen: Th(bh.triedOn, xh)
          }
        }(hh.userContext, hh.state, hh.scrollTop(), Wh(hh.userContext)))
      }), [])
    }
    Rh.i.subscribe("appManagerUpdated|menuStack", (hh => {
      ! function(hh) {
        null === nh || (0, Oh.l)(hh, Vh.o.CUSTOMISATION) || (nh = null)
      }(hh)
    }))
  },
  39837: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Rh,
      g: () => Zh,
      h: () => vh
    });
    var xh = Bh(119);
    const Vh = JSON.parse('{"aura_rising_embers":{"offset":[0,-0.51,0],"ownInFirstPerson":false,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[254,11,11,1],"timeFraction":0},{"minColor":[254,192,57,0],"timeFraction":1}],"depth":0.5,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,1,0.2],"emitRate":12,"gravity":[0,1.5,0],"height":0.5,"maxEmitPower":0.35,"maxLifeTime":2.5,"maxSize":0.08,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"square_particle","width":2}},"aura_snowfall":{"offset":[0,2.6,0],"ownInFirstPerson":true,"particles":{"blendMode":1,"capacity":64,"colorGradients":[{"minColor":[255,255,255,0.9],"timeFraction":0},{"minColor":[255,255,255,0],"timeFraction":1}],"depth":3,"dir1":[-0.2,-1,-0.2],"dir2":[0.2,-1,0.2],"emitRate":12,"gravity":[0,-1.5,0],"height":0.2,"maxEmitPower":0.6,"maxLifeTime":2.5,"maxSize":0.15,"minEmitPower":0.3,"minLifeTime":1.5,"minSize":0.08,"texture":"snowflake","width":3}}}');
    let kh = JSON.parse('{"pet_brown_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_brown_reindeer_fly","land":"animation.cosmetic.pet_brown_reindeer_fly","perch":"animation.cosmetic.pet_brown_reindeer_sit","takeOff":"animation.cosmetic.pet_brown_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_brown_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0},"pet_reindeer":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly","trick":"animation.cosmetic.pet_reindeer_trick"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"trail":{"offset":[0,0.2,-0.2],"particles":{"blendMode":0,"capacity":48,"colorGradients":[{"maxColor":[235,205,255,1],"minColor":[190,245,255,1],"timeFraction":0},{"maxColor":[150,110,220,1],"minColor":[90,170,235,1],"timeFraction":0.5},{"minColor":[0,0,0,1],"timeFraction":1}],"depth":0.15,"dir1":[-0.3,0.2,-0.3],"dir2":[0.3,0.6,0.3],"emitRate":24,"gravity":[0,0.25,0],"height":0.15,"maxEmitPower":0.15,"maxLifeTime":0.9,"maxSize":0.14,"minEmitPower":0,"minLifeTime":0.5,"minSize":0.06,"texture":"glint","width":0.15}},"trick":{"lengthS":0.9,"maxGapS":12,"minGapS":6},"yawOffset":0},"pet_reindeer2":{"bobAmplitude":0.08,"bobHz":0.8,"clips":{"fly":"animation.cosmetic.pet_reindeer_fly","land":"animation.cosmetic.pet_reindeer_fly","perch":"animation.cosmetic.pet_reindeer_sit","takeOff":"animation.cosmetic.pet_reindeer_fly"},"followOffset":[0.9,1.7,-0.2],"followStiffness":8,"model":"pet_reindeer","nametagRaise":0.6,"perchOffset":[0,0.02,0],"scale":0.45,"yawOffset":0}}'),
      Oh = Vh;
    new Map, new Map, new Map;

    function vh(hh) {
      var bh;
      return null !== (bh = (0, xh.c)(kh, hh)) && void 0 !== bh ? bh : null
    }

    function Zh(hh) {
      var bh;
      return null !== (bh = (0, xh.c)(Oh, hh)) && void 0 !== bh ? bh : null
    }

    function Rh(hh, bh) {
      const Bh = hh[bh];
      return void 0 === Bh || null === ("pet" === bh ? vh(Bh) : Zh(Bh)) ? null : Bh
    }
  },
  39730: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      e: () => Oh,
      f: () => Zh,
      g: () => Rh,
      i: () => vh
    });
    var xh = Bh(87),
      Vh = Bh(2382);
    const kh = ".bloxdreplay",
      Oh = "application/octet-stream";

    function vh() {
      return `game-recording-${(arguments.length>0&&void 0!==arguments[0]?arguments[0]:new Date).toISOString()}${kh}`
    }

    function Zh() {
      return !(0, xh.isMobileApp)()
    }

    function Rh(hh) {
      let bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : vh();
      return (0, Vh.e)(new Blob([hh], {
        type: Oh
      }), bh), bh
    }
  },
  10701: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => kh
    });
    var xh = Bh(10688);
    let Vh = {
      open: async () => {
        throw new Error(xh.d.viewerLoadFailed.text)
      },
      replayKey: () => (console.warn("No game client has loaded to save a replay from"), null),
      encode: async () => null,
      fileHandle: () => null,
      markSaved: () => {}
    };

    function kh(hh) {
      Vh = hh
    }

    function Oh() {
      return Vh
    }
  },
  10688: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => Rh,
      j: () => nh,
      l: () => Zh
    });
    var xh = Bh(23);
    const Vh = 1500,
      kh = 1e3,
      Oh = {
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
      vh = new Set(Object.values(Oh).filter((hh => "Error" === hh.type)).map((hh => hh.text)));

    function Zh(hh) {
      return hh instanceof Error && vh.has(hh.message) ? hh.message : void 0
    }

    function Rh(hh) {
      xh.i.OW("hideBottomMessage", hh.text)
    }

    function nh(hh) {
      var bh;
      const Bh = null !== (bh = hh.timeoutMs) && void 0 !== bh ? bh : "Error" === hh.type ? Vh : kh;
      xh.i.OW("showBottomMessage", {
        message: hh.text,
        timeoutLength: Bh,
        type: hh.type
      })
    }
  },
  39681: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => kh,
      g: () => Vh
    });
    var xh = Bh(19);

    function Vh(hh, bh) {
      return hh && !bh
    }

    function kh() {
      return Vh(xh.d.get("isTouchScreen"), xh.d.get("clientEscMenuOptions").touchActionButtons)
    }
  },
  39827: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => xh
    });
    const xh = (0, Bh(1867).j)((hh => hh.PadLobbyShortcuts))
  },
  39822: (hh, bh, Bh) => {
    Bh.d(bh, {
      A: () => Wh,
      B: () => Zh,
      E: () => nh,
      H: () => Kh,
      e: () => kh,
      h: () => Vh,
      j: () => vh,
      l: () => oh,
      o: () => Rh,
      p: () => Oh,
      r: () => th,
      v: () => fh,
      w: () => mh,
      x: () => Th
    });
    var xh = Bh(133);
    const Vh = "bedwarsHud:",
      kh = ["Coal", "Iron Bar", "Diamond", "Moonstone"];

    function Oh(hh) {
      if ("" !== hh) return {
        "--team": (0, xh.F)(hh),
        "--teamText": (0, xh.J)(hh)
      }
    }

    function vh(hh) {
      return `${(0,xh.E)(hh)} Bed`
    }

    function Zh(hh) {
      const bh = /^_?(\w+) Bed$/.exec(hh);
      return bh ? (0, xh.w)(bh[1]) : null
    }

    function Rh(hh, bh) {
      return hh(`${Vh}team_${bh}`)
    }

    function nh(hh, bh) {
      return [...hh.filter((hh => {
        let [Bh] = hh;
        return Bh === bh
      })), ...hh.filter((hh => {
        let [Bh] = hh;
        return Bh !== bh
      }))]
    }

    function oh(hh, bh) {
      return hh(`${Vh}phase_${bh}`)
    }

    function Wh(hh) {
      switch (hh) {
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

    function Th(hh) {
      return "slowerRespawns" === hh ? "hourglass" : "shield-halved"
    }
    const Hh = new Set(["armour", "damage", "generator", "fortune", "bedTrap"]);

    function th(hh, bh, Bh) {
      return Hh.has(bh) ? hh(`${Vh}upgrade_${bh}`, {
        level: (0, xh.A)(Bh)
      }) : hh("alarm" === bh && Bh >= 2 ? `${Vh}upgrade_recallAlarm` : `${Vh}upgrade_${bh}`)
    }

    function fh(hh) {
      return hh.chest ? null : kh.map((bh => {
        let Bh = 0;
        for (const Vh of hh.player) {
          var xh;
          if ((null === Vh || void 0 === Vh ? void 0 : Vh.name) === bh) Bh += null !== (xh = Vh.amount) && void 0 !== xh ? xh : 1
        }
        return Bh
      })).join(",")
    }

    function Xh(hh) {
      return hh.split(",").map(Number)
    }

    function Kh(hh, bh) {
      const Bh = null === bh ? void 0 : Xh(bh);
      return Object.fromEntries(kh.map(((bh, xh) => {
        var Vh;
        const kh = hh[bh],
          Oh = null !== (Vh = null === kh || void 0 === kh ? void 0 : kh.amount) && void 0 !== Vh ? Vh : 0,
          vh = null === kh || void 0 === kh ? void 0 : kh.inventoryAmount;
        return [bh, Bh && void 0 !== vh ? Math.max(0, Oh + Bh[xh] - vh) : Oh]
      })))
    }

    function mh(hh, bh) {
      const Bh = Xh(bh);
      return kh.every(((bh, xh) => {
        var Vh;
        return (null === (Vh = hh[bh]) || void 0 === Vh ? void 0 : Vh.inventoryAmount) === Bh[xh]
      }))
    }
  },
  8612: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh.g,
      i: () => Vh,
      k: () => xh.n
    });
    var xh = Bh(8616);
    const Vh = [!1, !0].flatMap((hh => ["terrain", "liquid", "model", "sky"].map((bh => ({
      strict: hh,
      program: bh
    })))))
  },
  10922: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      e: () => kh
    });
    var xh = Bh(34);
    const Vh = "shaderPack";
    async function kh() {
      var hh;
      let bh = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
      return null !== (hh = await xh.c.getItem(Vh, bh)) && void 0 !== hh ? hh : null
    }
  },
  39456: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Kh,
      d: () => Rh,
      e: () => th,
      h: () => Hh
    });
    var xh = Bh(395),
      Vh = Bh(1535),
      kh = Bh(1473),
      Oh = Bh(1391),
      vh = Bh(2372);
    const Zh = {
      offline: "homePage:onboardingNameNoAccount",
      outdated: "general:updatedReloading",
      busy: "homePage:changeNameTooFast",
      server: "homePage:changeNameFailed"
    };

    function Rh(hh) {
      return Zh[hh]
    }

    function nh(hh) {
      return (0, vh.b)(hh) ? "outdated" : hh instanceof xh.d ? 429 === hh.httpCode ? "busy" : "server" : "offline"
    }

    function oh(hh, bh, Bh) {
      return (0, Oh.postJsonWithMetricsCookiesAndJsonResponse)(`${kh.clientSideServerUrls.indexUrl}${bh}`, Bh, {
        retries: 3
      }, hh.getMetricsCookies()).catch((hh => (console.error("Bad response from the server when trying to change name:", bh, hh), {
        outcome: "failed",
        failure: nh(hh)
      })))
    }

    function Wh(hh) {
      return "outcome" in hh && "failed" === hh.outcome
    }

    function Th(hh) {
      return console.error("Error when trying to get with new name from DB", hh), {
        outcome: "refused",
        message: hh
      }
    }
    async function Hh(hh) {
      const bh = await oh(hh, "/index/name/random", {});
      return Wh(bh) ? bh : "err" in bh ? Th(bh.err) : (hh.setPlayerName(bh.name), {
        outcome: "changed",
        name: bh.name
      })
    }
    async function th(hh, bh) {
      const Bh = await oh(hh, "/index/name/update", {
        name: bh
      });
      return Wh(Bh) ? Bh : "err" in Bh ? Th(Bh.err) : Bh.nameExists ? {
        outcome: "taken"
      } : (hh.setPlayerName(bh), {
        outcome: "changed",
        name: bh
      })
    }

    function fh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : Math.random;
      const xh = 1 === bh ? 1 : 10 ** (bh - 1),
        kh = String(xh + Math.floor(Bh() * (10 ** bh - xh)));
      return `${hh.slice(0,Vh.h-bh)}${kh}`
    }
    const Xh = [1, 2, 3, 4];
    async function Kh(hh, bh) {
      const Bh = await th(hh, bh);
      if ("taken" !== Bh.outcome) return Bh;
      for (const xh of Xh) {
        const Bh = fh(bh, xh),
          Vh = await th(hh, Bh);
        if ("taken" !== Vh.outcome) return Vh
      }
      return {
        outcome: "taken"
      }
    }
  },
  39667: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => vh,
      g: () => kh,
      k: () => Oh
    });
    var xh = Bh(39549);
    let Vh = null;

    function kh(hh) {
      Vh = null === hh ? null : {
        ...hh
      }
    }

    function Oh(hh) {
      return null === Vh ? hh : {
        horizontal: Math.min(hh.horizontal, Vh.horizontal),
        vertical: Math.min(hh.vertical, Vh.vertical)
      }
    }

    function vh(hh) {
      const [bh, Bh] = (0, xh.d)(hh);
      return null === Vh ? [bh, Bh] : [Math.max(hh[0], Math.min(bh, Vh.horizontal)), Math.max(hh[1], Math.min(Bh, Vh.vertical))]
    }
  },
  39663: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      g: () => Zh
    });
    var xh = Bh(19);
    const Vh = 24,
      kh = "farNametags",
      Oh = 1e5;

    function vh() {
      var hh;
      return null === (hh = xh.d.get("showDistantNametags")) || void 0 === hh || hh
    }

    function Zh() {
      var hh;
      return null !== (hh = function() {
        const hh = new URLSearchParams(window.location.search).get(kh),
          bh = null === hh || "" === hh ? NaN : Number(hh);
        return Number.isFinite(bh) && bh >= 0 ? Math.min(bh, Oh) : null
      }()) && void 0 !== hh ? hh : vh() ? 0 : Vh
    }
  },
  10281: (hh, bh, Bh) => {
    function xh(hh) {
      let bh = kh[hh];
      const Bh = hh.split(" ");
      if (Bh.splice(Bh.length - 2, 2), Bh.length > 0) {
        const hh = Bh.join(" "),
          xh = Vh[hh];
        xh && (bh = xh)
      }
      return bh
    }
    Bh.d(bh, {
      e: () => kh,
      g: () => xh
    });
    const Vh = {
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
      kh = {
        "Wood Helmet": [163, 120, 69],
        "Wood Chestplate": [163, 120, 69],
        "Wood Leggings": [163, 120, 69],
        "Wood Boots": [163, 120, 69],
        "Wood Gauntlets": [163, 120, 69]
      }
  },
  10438: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = {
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
  10503: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      h: () => Oh
    });
    const xh = [{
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

    function Vh(hh) {
      let bh, Bh = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 3;
      if ("number" === typeof hh) {
        if (!Number.isFinite(hh)) return "0";
        if (Math.abs(hh) < 100) {
          const bh = hh < 0 ? "-" : "",
            Bh = Math.abs(hh);
          return Bh >= 10 ? `${bh}${Bh.toFixed(1).replace(/\.0$/,"")}` : `${bh}${Bh.toFixed(2).replace(/\.?0+$/,"")}`
        }
        bh = BigInt(Math.floor(hh))
      } else bh = hh;
      const Vh = bh < 0n ? -bh : bh,
        kh = bh < 0n ? "-" : "",
        Oh = Vh.toString();
      if (Oh.length <= Bh) return `${kh}${Oh}`;
      const vh = 3 * Math.floor((Oh.length - 1) / 3);
      if (vh < 3) return `${kh}${Oh}`;
      if (vh > 3 * xh.length) {
        const hh = Oh[0],
          bh = Oh.slice(1, 3).replace(/0+$/, "");
        return `${kh}${bh?`${hh}.${bh}`:hh}e${Oh.length-1}`
      }
      const {
        threshold: Zh,
        suffix: Rh
      } = xh[xh.length - vh / 3], nh = Vh / Zh, oh = Number(1000n * (Vh % Zh) / Zh), Wh = Number(nh) + oh / 1e3;
      let Th;
      return Th = Wh >= 100 ? Math.floor(Wh).toString() : Wh >= 10 ? Wh.toFixed(1).replace(/\.0$/, "") : Wh.toFixed(2).replace(/\.?0+$/, ""), `${kh}${Th}${Rh}`
    }
    const kh = xh.map((hh => {
      let {
        threshold: bh,
        suffix: Bh
      } = hh;
      return {
        threshold: Number(bh),
        suffix: Bh
      }
    })).filter((hh => {
      let {
        threshold: bh
      } = hh;
      return Number.isFinite(bh)
    }));

    function Oh(hh) {
      const bh = Math.abs(hh),
        Bh = hh < 0 ? "-" : "";
      for (const {
          threshold: xh,
          suffix: Vh
        }
        of kh)
        if (bh >= xh) {
          const hh = bh / xh;
          if (hh >= 1e3) return `${Bh}${bh.toExponential(2).replace("e+","e")}`;
          let kh;
          return kh = hh >= 100 ? Math.floor(hh).toString() : hh >= 10 ? hh.toFixed(1).replace(/\.0$/, "") : hh.toFixed(2).replace(/\.?0+$/, ""), `${Bh}${kh}${Vh}`
        } return `${Bh}${bh}`
    }
  },
  39549: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh
    });
    var xh = Bh(889);

    function Vh(hh) {
      return [Math.max(xh.l.maxChunkHorizAddDistance, hh[0]), Math.max(xh.l.maxChunkVertAddDistance, hh[1])]
    }
  },
  10266: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => fh,
      g: () => Xh,
      i: () => Hh,
      j: () => oh,
      n: () => Wh
    });
    var xh = Bh(10274),
      Vh = Bh(10283),
      kh = Bh(10281),
      Oh = Bh(119);
    const vh = new Set(["Air", "Unloaded", "temp"]),
      Zh = /[|_]|^Caught Mob |^Reserved|^UNUSED |Projectile$|placeholder/i,
      Rh = new Set(xh.g);

    function nh(hh) {
      var bh;
      return !vh.has(hh) && !Zh.test(hh) && (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.name) === hh
    }

    function oh(hh) {
      return Rh.has(hh)
    }

    function Wh(hh) {
      return nh(hh) || oh(hh)
    }
    const Th = ["SuperGem", "MemberCore"];

    function Hh(hh) {
      return Th.includes(hh)
    }
    let th = null;

    function fh() {
      return null === th && (Vh.e.finish(), th = Object.keys(Vh.f).filter(nh).sort(((hh, bh) => Number(void 0 === Vh.f[hh].type) - Number(void 0 === Vh.f[bh].type)))), th
    }

    function Xh(hh) {
      var bh, Bh;
      return ("GrayscaleArmour" === (null === (bh = (0, Oh.c)(Vh.f, hh)) || void 0 === bh ? void 0 : bh.type) || Object.hasOwn(kh.e, hh)) && null !== (Bh = (0, kh.g)(hh)) && void 0 !== Bh ? Bh : null
    }
  },
  10274: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      g: () => Vh
    });
    const xh = ["add", "alarm-clock", "angle-double-up", "angle-down", "angle-up", "angles-up", "apple", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows", "arrows-h", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "chrome", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "cog", "coins", "comment-dots", "comment-smile", "commenting", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "cut", "deer", "desktop", "dice", "discord", "dizzy", "door-closed", "door-open", "download", "edit", "ellipsis", "ellipsis-h", "exclamation", "exclamation-triangle", "expand", "external-link", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-alt", "feather-pointed", "file-alt", "file-clipboard", "file-lines", "file-text", "film", "fire", "fist-raised", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "google-play", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "heart-music-camera-bolt", "history", "horse-saddle", "hourglass", "hourglass-clock", "hourglass-empty", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "info-circle", "instagram", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "list-squares", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "male", "map-marker-check", "map-marker-times", "map-marker-xmark", "masks-theater", "message-lines", "minus", "minus-square", "mitten", "mobile-screen-button", "moon", "mouse", "mug-hot", "music", "music-slash", "navicon", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "planet-ringed", "play", "plus", "plus-circle", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "reddit-alien", "redo-alt", "refresh", "right-from-bracket", "robot", "rocket-launch", "rotate-forward", "rotate-left", "rotate-right", "scarf", "scissors", "search", "shield", "shield-alt", "shield-blank", "shield-halved", "shirt", "shoe", "shopping-cart", "sign-out-alt", "skull", "smile", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "subtract", "sun-bright", "sword", "swords", "sync", "t-shirt", "tachometer-alt", "tachometer-alt-fast", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "tiktok", "trash-alt", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "tshirt", "twitch", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-friends", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-crown", "users-gear", "video", "video-camera", "volume", "volume-down", "volume-low", "volume-medium", "volume-slash", "wand-magic-sparkles", "warning", "wifi", "wifi-3", "wifi-strong", "windows", "wrench", "x", "x-twitter", "xmark", "youtube", "zap"],
      Vh = ["alarm-clock", "angle-down", "angle-up", "angles-up", "archway", "arrow-down-to-line", "arrow-left", "arrow-right", "arrow-up", "arrow-up-from-line", "arrow-up-right-from-square", "arrows-left-right", "arrows-rotate", "arrows-up-down-left-right", "award", "backpack", "ban", "bars", "bed", "bee", "bell", "bells", "block-brick", "block-question", "bolt", "bookmark", "boot", "bug", "calendar", "camera-alt", "candy-cane", "caret-down", "caret-left", "caret-right", "caret-up", "cart-shopping", "check", "chess-knight", "chess-rook", "child-reaching", "circle", "circle-check", "circle-info", "circle-plus", "circle-question", "circle-xmark", "clock-rotate-left", "cloud-bolt", "cloud-fog", "cloud-rain", "cloud-snow", "clover", "code", "coins", "comment-dots", "comment-smile", "compress", "computer-mouse", "cookie", "copy", "crosshairs", "crown", "cube", "cubes", "deer", "desktop", "dice", "door-closed", "door-open", "download", "ellipsis", "exclamation", "expand", "eye", "eye-slash", "eyes", "face-diagonal-mouth", "face-dizzy", "face-raised-eyebrow", "face-smile", "face-worried", "feather-pointed", "file-lines", "film", "fire", "flag", "folder", "folder-image", "folder-open", "gamepad", "gamepad-modern", "gauge-high", "gavel", "gear", "gem", "gift", "gingerbread-man", "globe", "grid-2", "grip-dots-vertical", "hammer", "hand-back-point-up", "hand-fist", "hand-holding-box", "hand-holding-medical", "hand-point-left", "hand-wave", "hands-clapping", "hat-santa", "hat-winter", "hat-witch", "hat-wizard", "heart", "heart-crack", "horse-saddle", "hourglass", "hourglass-clock", "house", "ice-skate", "icicles", "icons", "image", "image-slash", "joystick", "lamp-street", "layer-group", "left-from-bracket", "lightbulb", "link", "list", "location-check", "location-xmark", "lock", "lock-open", "magnifying-glass", "magnifying-glass-plus", "masks-theater", "message-lines", "minus", "mitten", "mobile-screen-button", "moon", "mug-hot", "music", "music-slash", "palette", "pants", "party-horn", "paste", "pause", "paw", "pen", "pen-field", "pen-to-square", "person", "person-arrow-down-to-line", "person-arrow-up-from-line", "person-falling-burst", "person-military-pointing", "person-running", "person-skiing", "person-walking", "play", "plus", "power-off", "qrcode", "rainbow", "ranking-star", "recycle", "right-from-bracket", "robot", "rocket-launch", "rotate-left", "rotate-right", "scarf", "scissors", "shield", "shield-halved", "shirt", "shoe", "skull", "snooze", "snowflake", "snowman", "sparkle", "square-dashed", "square-minus", "star", "star-christmas", "stopwatch", "store", "sun-bright", "sword", "swords", "teddy-bear", "terminal", "thumbs-up", "ticket-perforated", "trash-can", "tree-christmas", "triangle-exclamation", "trophy", "truck", "up-from-bracket", "upload", "user", "user-astronaut", "user-check", "user-clock", "user-group", "user-group-crown", "user-magnifying-glass", "user-minus", "user-plus", "user-secret", "user-slash", "user-unlock", "users-gear", "video", "volume", "volume-low", "volume-slash", "wand-magic-sparkles", "wifi", "wrench", "x", "xmark"]
  },
  10422: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Vh,
      g: () => kh
    });
    var xh = Bh(10324);
    const Vh = "Air",
      kh = new xh.d(Vh, 0, "", (0, xh.m)(""))
  },
  39936: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh
    });
    const xh = 10
  },
  39741: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => xh,
      f: () => Vh,
      h: () => vh,
      k: () => kh,
      l: () => Oh
    });
    const xh = 4194304,
      Vh = 16777216,
      kh = 25,
      Oh = 4096,
      vh = 8192
  },
  39739: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => kh,
      f: () => Zh,
      i: () => Vh,
      m: () => vh,
      o: () => Oh,
      p: () => nh,
      r: () => Rh,
      s: () => oh
    });
    var xh = Bh(39741);
    const Vh = "/v1/part",
      kh = "/v1/finish",
      Oh = "/v1/release",
      vh = "/v1/relay",
      Zh = xh.c,
      Rh = 6e4,
      nh = 15e3;

    function oh(hh) {
      return Math.ceil(hh / 16384 * 1e3)
    }
  },
  39926: () => {},
  8616: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Oh,
      g: () => xh,
      h: () => th,
      k: () => oh,
      n: () => Vh,
      o: () => kh,
      s: () => Rh,
      t: () => nh,
      x: () => Wh
    });
    const xh = 5;

    function Vh(hh) {
      return hh === xh
    }

    function kh(hh) {
      return [...hh.features]
    }
    const Oh = 262144,
      vh = 256,
      Zh = 256;

    function Rh(hh) {
      if ("object" !== typeof hh || null === hh || Array.isArray(hh)) return "The pack has no files.";
      const bh = [];
      for (const [Bh, xh] of Object.entries(hh)) {
        if ("string" !== typeof xh) return `${Bh} isn't text.`;
        bh.push({
          path: Bh,
          source: xh
        })
      }
      return bh.sort(((hh, bh) => oh(hh.path, bh.path))),
        function(hh) {
          if (0 === hh.length) return "The pack has no .wgsl files.";
          if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
          const bh = new Set;
          for (const {
              path: Bh
            }
            of hh) {
            const hh = Th(Bh);
            if (null !== hh) return hh;
            if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
            bh.add(Bh)
          }
          return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
        }(bh) ?? bh
    }

    function nh(hh) {
      const bh = {};
      for (const Bh of hh) bh[Bh.path] = Bh.source;
      return bh
    }

    function oh(hh, bh) {
      return hh < bh ? -1 : hh > bh ? 1 : 0
    }

    function Wh(hh) {
      const bh = new TextEncoder;
      let Bh = 0;
      for (const {
          source: xh
        }
        of hh) Bh += bh.encode(xh).byteLength;
      return Bh
    }

    function Th(hh) {
      if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
      if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
      if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
      return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
    }
    const Hh = /^(.*)\[rot\[([1-4])$/;

    function th(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const xh = new Map;
      bh.forEach(((hh, bh) => {
        let {
          numAnimStates: Bh,
          animStartIdx: Vh
        } = hh;
        for (let kh = 1; kh < Bh; kh++) xh.set(Vh + kh - 1, bh)
      }));
      const Vh = Object.entries(hh),
        kh = new Map;
      for (const [th, fh] of Vh) {
        const hh = Hh.exec(th);
        "1" === hh?.[2] && kh.set(hh[1], fh + 1)
      }
      const Oh = hh => {
          const bh = Hh.exec(hh);
          return bh && kh.has(bh[1]) ? {
            root: bh[1],
            rotation: Number(bh[2]) - 1
          } : null
        },
        vh = new Set(Vh.map((hh => {
          let [bh] = hh;
          return Oh(bh)?.root ?? bh
        }))),
        Zh = (hh, Bh) => {
          const xh = hh.replace(/_?0$/, "");
          return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
        },
        Rh = new Map;
      for (const [Hh, th] of Vh) Rh.set(th, Zh(Oh(Hh)?.root ?? Hh, th));
      const nh = Vh.reduce(((hh, bh) => {
          let [, Bh] = bh;
          return Math.max(hh, Bh + 1)
        }), 0),
        oh = Array.from({
          length: nh
        }, ((hh, bh) => ({
          id: bh + 1,
          rotation: 0
        }))),
        Wh = new Map,
        Th = new Map;
      for (const [Hh, th] of Vh) {
        const hh = Oh(Hh),
          bh = xh.get(th);
        if (void 0 !== bh) {
          const Bh = Rh.get(bh);
          Th.set(Hh, {
            name: Hh,
            texture: Bh,
            kind: "frame"
          }), hh && !Th.has(hh.root) && Th.set(hh.root, {
            name: hh.root,
            texture: Bh,
            kind: "frame"
          });
          continue
        }
        const Bh = Rh.get(th),
          Vh = hh?.root ?? Hh;
        if (Bh !== Vh && Th.set(Vh, {
            name: Vh,
            texture: Bh,
            kind: "frame"
          }), hh) {
          const bh = kh.get(hh.root);
          oh[th] = {
            id: bh,
            rotation: hh.rotation
          }, Wh.set(Bh, bh), Th.set(Hh, {
            name: Hh,
            texture: Bh,
            kind: "rotation"
          })
        } else Wh.set(Bh, th + 1)
      }
      for (const Hh of Wh.keys()) Th.delete(Hh);
      for (const [Hh, th] of Bh) {
        const hh = Wh.get(th);
        void 0 === hh || Wh.has(Hh) || (Wh.set(Hh, hh), Th.delete(Hh))
      }
      return {
        named: [...Wh].sort(((hh, bh) => {
          let [Bh] = hh, [xh] = bh;
          return Bh < xh ? -1 : Bh > xh ? 1 : 0
        })).map((hh => {
          let [bh, Bh] = hh;
          return {
            name: bh,
            id: Bh
          }
        })),
        aliases: [...Th.values()],
        layers: oh
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);