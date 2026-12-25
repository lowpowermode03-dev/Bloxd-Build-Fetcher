export const id = 152;
export const ids = [152];
export const modules = {
  8228: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => nt,
      g: () => xt,
      j: () => Ut
    });
    var kt = Bt(1540),
      St = (Bt(8237), Bt(1452)),
      Nt = Bt(1313),
      gt = Bt.n(Nt),
      Lt = Bt(1787),
      Yt = (Bt(69), Bt(6920)),
      Dt = Bt(1815),
      dt = Bt(1338);

    function xt(tt) {
      let {
        children: rt,
        label: Bt,
        className: Nt,
        circleInfoText: Yt,
        disabled: xt,
        onLabelClick: nt
      } = tt;
      const {
        t: Ut
      } = (0, St.B)(), Mt = (0, dt.jsxs)(kt.d, {
        level: 2,
        surface: "panel",
        className: gt()("Label", {
          ClickableLabel: void 0 !== nt
        }),
        onClick: nt,
        children: [Ut(Bt), Yt && (0, dt.jsx)(Dt.b, {
          name: "circle-info"
        })]
      });
      return (0, dt.jsxs)("div", {
        className: gt()("LabeledInput", {
          [Nt]: Nt,
          DisabledLabelInput: xt
        }),
        children: [Yt && (0, dt.jsx)(Lt.h, {
          tooltipInner: (0, dt.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Ut(Yt)
          }),
          children: Mt
        }), !Yt && Mt, rt]
      })
    }

    function nt(tt) {
      let {
        checked: rt,
        setChecked: Bt,
        disabled: St = !1,
        ariaLabel: Nt
      } = tt;
      return (0, dt.jsx)(kt.d, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": St || void 0,
        onClick: tt => {
          St || Bt(!rt)
        },
        children: (0, dt.jsx)(Yt.e, {
          checked: rt,
          onChange: tt => {
            Bt(tt.target.checked)
          },
          disabled: St,
          ariaLabel: Nt
        })
      })
    }

    function Ut(tt) {
      let {
        checked: rt,
        setChecked: Bt,
        disabled: kt
      } = tt;
      return (0, dt.jsx)("div", {
        className: gt()("SwitchContainer", {
          SwitchContainerDisabled: kt
        }),
        onClick: () => {
          kt || Bt(!rt)
        },
        children: (0, dt.jsx)(Yt.e, {
          checked: rt,
          onChange: tt => {
            Bt(tt.target.checked)
          },
          disabled: !!kt
        })
      })
    }
  },
  8241: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => dt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(7251),
      gt = Bt(1452),
      Lt = Bt(1540),
      Yt = Bt(1338);
    const Dt = [...Nt.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function dt(tt) {
      const {
        disabled: rt,
        hideWrapper: Bt
      } = tt, {
        t: kt
      } = (0, gt.B)(), St = (tt.advancedMode ? Dt.map((rt => [rt, tt.callbacks[rt]])) : Nt.l.map((rt => [rt, tt.callbacks[rt]]))).map((tt => {
        let [Bt, kt] = tt;
        return (0, Yt.jsx)(xt, {
          plugin: Bt,
          callbacks: kt,
          disabled: rt
        }, Bt)
      }));
      return Bt ? (0, Yt.jsx)("div", {
        className: "PluginsGrid",
        children: St
      }) : (0, Yt.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Yt.jsx)("div", {
          className: "SectionTitle",
          children: kt("worldBuilder:pluginsSection")
        }), (0, Yt.jsx)(Lt.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: St
        })]
      })
    }

    function xt(tt) {
      let {
        plugin: rt,
        callbacks: {
          isEnabled: Bt,
          Wy: kt
        },
        disabled: Nt
      } = tt;
      const {
        t: Dt
      } = (0, gt.B)(), dt = Bt();
      return (0, Yt.jsxs)(Lt.d, {
        level: 2,
        className: St()("PluginCard", {
          PluginCardEnabled: dt,
          PluginCardDisabledForm: Nt
        }),
        "data-pad-focusable": !0,
        "aria-disabled": Nt || void 0,
        onClick: () => {
          Nt || kt(!dt)
        },
        children: [(0, Yt.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Yt.jsx)("img", {
            src: `/textures/games/classic/customGames/${rt}.png`,
            alt: rt
          })
        }), (0, Yt.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Yt.jsx)("div", {
            className: "PluginCardTitle",
            children: Dt(nt[rt])
          }), (0, Yt.jsx)("div", {
            className: "PluginCardDescription",
            children: Dt(Ut[rt])
          })]
        }), (0, Yt.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Dt(dt ? "general:on" : "general:off")
        })]
      })
    }
    const nt = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Ut = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8259: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Dt
    });
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(1452),
      gt = Bt(1815),
      Lt = Bt(1338);

    function Yt(tt) {
      let {
        textKey: rt,
        allowed: Bt
      } = tt;
      const {
        t: kt
      } = (0, Nt.B)();
      return (0, Lt.jsxs)("li", {
        className: St()("PolicyListItem", Bt ? "Allowed" : "NotAllowed"),
        children: [(0, Lt.jsx)(gt.b, {
          name: Bt ? "check" : "x"
        }), (0, Lt.jsx)("span", {
          children: kt(rt)
        })]
      })
    }

    function Dt(tt) {
      let {
        allowed: rt,
        notAllowed: Bt
      } = tt;
      return (0, Lt.jsxs)("ul", {
        className: "PolicyList",
        children: [rt.map((tt => (0, Lt.jsx)(Yt, {
          textKey: tt,
          allowed: !0
        }, tt))), Bt.map((tt => (0, Lt.jsx)(Yt, {
          textKey: tt,
          allowed: !1
        }, tt)))]
      })
    }
  },
  8253: (tt, rt, Bt) => {
    Bt.d(rt, {
      b: () => Wt,
      c: () => ft
    });
    var kt = Bt(69),
      St = Bt(3856),
      Nt = Bt(1452),
      gt = Bt(8228),
      Lt = Bt(1815),
      Yt = Bt(1784),
      Dt = Bt(1902),
      dt = Bt(8256),
      xt = Bt(8259),
      nt = Bt(1338);
    const Ut = St.G.map((tt => `worldBuilder:publishingPolicy_${tt}`)),
      Mt = Object.keys(St.I).map((tt => `worldBuilder:publishingPolicy_${tt}`));

    function it(tt) {
      let {
        onScrolledToEnd: rt
      } = tt;
      return (0, nt.jsx)(dt.c, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: rt,
        children: (0, nt.jsx)(xt.e, {
          allowed: Ut,
          notAllowed: Mt
        })
      })
    }

    function Wt(tt) {
      let {
        onAnswer: rt
      } = tt;
      const [Bt, St] = (0, kt.useState)(!1), [Nt, Lt] = (0, kt.useState)(!1), Dt = (0, kt.useCallback)((() => {
        Lt(!0)
      }), []);
      return (0, nt.jsxs)(Yt.g, {
        close: () => {
          rt(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !Bt,
          onClick: () => {
            rt(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            rt(!1)
          }
        },
        children: [(0, nt.jsx)(it, {
          onScrolledToEnd: Dt
        }), (0, nt.jsx)(gt.g, {
          className: "PublishingPolicyAgree",
          label: Nt ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !Nt,
          onLabelClick: () => {
            St(!Bt)
          },
          children: (0, nt.jsx)(gt.c, {
            checked: Bt,
            setChecked: St,
            disabled: !Nt
          })
        })]
      })
    }

    function ft() {
      const {
        t: tt
      } = (0, Nt.B)(), [rt, Bt] = (0, kt.useState)(!1);
      return (0, nt.jsxs)(nt.Fragment, {
        children: [(0, nt.jsxs)(Dt.X, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Bt(!0)
          },
          children: [(0, nt.jsx)(Lt.b, {
            name: "shield-halved"
          }), " ", tt("worldBuilder:publishingPolicy")]
        }), rt && (0, nt.jsx)(Yt.g, {
          close: () => {
            Bt(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, nt.jsx)(it, {})
        })]
      })
    }
  },
  8223: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => it,
      g: () => Wt,
      h: () => Kt
    });
    Bt(69);
    var kt = Bt(1313),
      St = Bt.n(kt),
      Nt = Bt(471),
      gt = Bt(7251),
      Lt = Bt(799),
      Yt = Bt(8228),
      Dt = Bt(5453),
      dt = Bt(1815),
      xt = Bt(1452),
      nt = Bt(8241),
      Ut = Bt(1540),
      Mt = Bt(1338);

    function it(tt) {
      let {
        icon: rt,
        title: Bt,
        disabled: kt,
        children: Nt
      } = tt;
      return (0, Mt.jsxs)(Ut.d, {
        level: 3,
        surface: "control",
        className: St()("ManageCard", {
          ManageCardDisabled: kt
        }),
        children: [(0, Mt.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, Mt.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, Mt.jsx)(dt.b, {
              name: rt
            })
          }), (0, Mt.jsx)("div", {
            children: (0, Mt.jsx)("h2", {
              className: "ManageCardTitle",
              children: Bt
            })
          })]
        }), (0, Mt.jsxs)("div", {
          className: "ManageCardBody",
          children: [Nt, kt && (0, Mt.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function Wt(tt) {
      let {
        label: rt,
        caption: Bt,
        problem: kt,
        children: St
      } = tt;
      return (0, Mt.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== rt && (0, Mt.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: rt
        }), St, kt && (0, Mt.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: kt
        }), !kt && Bt && (0, Mt.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Bt
        })]
      })
    }

    function ft(tt) {
      let {
        label: rt,
        caption: Bt,
        disabled: kt,
        children: Nt
      } = tt;
      return (0, Mt.jsxs)("div", {
        className: St()("ManageField", {
          ManageFieldDisabled: kt
        }),
        children: [(0, Mt.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, Mt.jsx)("div", {
            className: "ManageFieldLabel",
            children: rt
          }), (0, Mt.jsx)("div", {
            className: "ManageFieldCaption",
            children: Bt
          })]
        }), (0, Mt.jsx)("div", {
          className: "ManageFieldControl",
          children: Nt
        })]
      })
    }

    function Kt(tt) {
      var rt, Bt;
      let {
        schematicData: kt,
        updateSchematicData: St,
        publishFormEnabled: dt,
        formEnabled: Ut
      } = tt;
      const {
        t: Wt
      } = (0, xt.B)(), Kt = !dt, Zt = {
        tpRequests: {
          isEnabled: () => !kt.disableTpRequests,
          Wy: tt => St("disableTpRequests", !tt)
        },
        spawnProtection: {
          isEnabled: () => !kt.disableSpawnProtection,
          Wy: tt => St("disableSpawnProtection", !tt)
        },
        spawnReset: {
          isEnabled: () => !!kt.enableSpawnReset,
          Wy: tt => St("enableSpawnReset", tt)
        },
        smpMarketplace: {
          isEnabled: () => !!kt.enableSmpMarketplace,
          Wy: tt => St("enableSmpMarketplace", tt)
        },
        survivalGuns: {
          isEnabled: () => !!kt.enableSurvivalGuns,
          Wy: tt => St("enableSurvivalGuns", tt)
        },
        fallDamage: {
          isEnabled: () => !kt.disableFallDamage,
          Wy: tt => St("disableFallDamage", !tt)
        },
        dayNight: {
          isEnabled: () => !!kt.enableDayNight,
          Wy: tt => St("enableDayNight", tt)
        }
      };
      return (0, Mt.jsxs)(Mt.Fragment, {
        children: [!1 === kt.schematicContainsSpawnBlock && (0, Mt.jsx)("div", {
          className: "ManageWarningBanner",
          children: Wt("worldBuilder:mustContainSpawnBlock")
        }), (0, Mt.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, Mt.jsxs)(it, {
            icon: "globe",
            title: Wt("worldBuilder:worldRulesSection"),
            disabled: !Ut,
            children: [(0, Mt.jsx)(ft, {
              label: Wt("classic:defaultGamemode"),
              caption: Wt("classic:defaultGamemodeDescription"),
              disabled: Kt,
              children: (0, Mt.jsx)(Dt.e, {
                controlClassName: "ManageDropdown",
                options: gt.x.map((tt => ({
                  value: tt,
                  label: Nt.v[tt]
                }))),
                value: kt.defaultGamemode,
                onChange: tt => St("defaultGamemode", tt.value)
              })
            }), (0, Mt.jsx)(ft, {
              label: Wt("classic:voidDeathHeight"),
              caption: Wt("classic:voidDeathHeightDescription"),
              disabled: Kt,
              children: (0, Mt.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Mt.jsx)("input", {
                  type: "number",
                  max: Lt.F,
                  value: null !== (rt = kt.voidDeathHeight) && void 0 !== rt ? rt : "",
                  onChange: tt => {
                    const rt = parseInt(tt.target.value);
                    St("voidDeathHeight", rt)
                  }
                }), (0, Mt.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Wt("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Mt.jsx)(ft, {
              label: Wt("classic:worldBorder"),
              caption: Wt("classic:worldBorderDescription"),
              disabled: Kt,
              children: (0, Mt.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Mt.jsx)("input", {
                  type: "number",
                  min: Lt.R,
                  max: Lt.J,
                  placeholder: Wt("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Bt = kt.worldBorder) && void 0 !== Bt ? Bt : "",
                  onChange: tt => {
                    const rt = parseInt(tt.target.value);
                    St("worldBorder", isNaN(rt) ? null : rt)
                  }
                }), (0, Mt.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: Wt("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Mt.jsx)(ft, {
              label: Wt("classic:disableMobs"),
              caption: Wt("classic:disableMobsDescription"),
              disabled: Kt,
              children: (0, Mt.jsx)(Yt.j, {
                checked: kt.disableMobs,
                setChecked: tt => St("disableMobs", tt),
                disabled: Kt
              })
            })]
          }), (0, Mt.jsxs)(it, {
            icon: "user-group",
            title: Wt("worldBuilder:playerAndLobbySection"),
            disabled: !Ut,
            children: [(0, Mt.jsx)(ft, {
              label: Wt("classic:disableKeepInventory"),
              caption: Wt("classic:disableKeepInventoryDescription"),
              disabled: Kt,
              children: (0, Mt.jsx)(Yt.j, {
                checked: kt.disableKeepInventory,
                setChecked: tt => St("disableKeepInventory", tt),
                disabled: Kt
              })
            }), (0, Mt.jsx)(ft, {
              label: Wt("classic:persistInventory"),
              caption: Wt("classic:persistInventoryDescription"),
              disabled: Kt,
              children: (0, Mt.jsx)(Dt.e, {
                controlClassName: "ManageDropdown",
                options: gt.n.map((tt => ({
                  value: tt,
                  label: Nt.f[tt]
                }))),
                value: kt.persistInventory,
                onChange: tt => St("persistInventory", tt.value)
              })
            }), (0, Mt.jsx)(ft, {
              label: Wt("classic:persistWorld"),
              caption: Wt("classic:persistWorldDescription"),
              disabled: Kt,
              children: (0, Mt.jsx)(Yt.j, {
                checked: kt.persistWorld,
                setChecked: tt => St("persistWorld", tt),
                disabled: Kt
              })
            }), (0, Mt.jsx)(ft, {
              label: Wt("classic:disableLobbySpawn"),
              caption: Wt("classic:disableLobbySpawnDescription"),
              disabled: Kt,
              children: (0, Mt.jsx)(Yt.j, {
                checked: kt.disableLobbySpawn,
                setChecked: tt => St("disableLobbySpawn", tt),
                disabled: Kt
              })
            }), (0, Mt.jsx)(ft, {
              label: Wt("classic:hideLobbyCode"),
              caption: Wt("classic:hideLobbyCodeDescription"),
              disabled: Kt,
              children: (0, Mt.jsx)(Yt.j, {
                checked: kt.hideLobbyCode,
                setChecked: tt => St("hideLobbyCode", tt),
                disabled: Kt
              })
            })]
          })]
        }), (0, Mt.jsx)(it, {
          icon: "layer-group",
          title: Wt("worldBuilder:pluginsSection"),
          disabled: !Ut,
          children: (0, Mt.jsx)(nt.b, {
            callbacks: Zt,
            disabled: Kt,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8220: (tt, rt, Bt) => {
    Bt.d(rt, {
      j: () => fr,
      c: () => Wr,
      g: () => ir,
      l: () => Kr
    });
    var kt = Bt(69),
      St = Bt(1781),
      Nt = Bt(1902),
      gt = Bt(2241),
      Lt = Bt(1452),
      Yt = Bt(1912),
      Dt = Bt(1787),
      dt = Bt(1815),
      xt = Bt(778),
      nt = Bt(8223),
      Ut = Bt(8247),
      Mt = Bt(1313),
      it = Bt.n(Mt),
      Wt = Bt(2036),
      ft = Bt(1960),
      Kt = Bt(2976),
      Zt = Bt(1366),
      Xt = Bt(8199),
      Qt = Bt(8263),
      wt = Bt(6920),
      ht = Bt(1908),
      Ot = Bt(8261),
      jt = Bt(8259),
      Pt = Bt(1577),
      ct = Bt(2362),
      bt = Bt(459),
      mt = Bt(2194);
    const yt = 2048,
      Ft = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      pt = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class st extends Error {}
    class Ct extends Error {}
    class Vt extends Error {}
    var Tt = Bt(1338);
    const ut = 50,
      Jt = .3;

    function At(tt, rt) {
      const Bt = document.createElement("canvas"),
        {
          width: kt,
          height: St
        } = function(tt, rt) {
          const Bt = Math.min(1, yt / Math.max(tt, rt));
          return {
            width: Math.max(1, Math.round(tt * Bt)),
            height: Math.max(1, Math.round(rt * Bt))
          }
        }(tt.naturalWidth, tt.naturalHeight);
      Bt.width = kt, Bt.height = St;
      const Nt = Bt.getContext("2d");
      if (!Nt) throw new Error(`No 2d context for a ${kt}x${St} canvas`);
      Nt.imageSmoothingQuality = "high", Nt.drawImage(tt, 0, 0, kt, St);
      let gt = .92,
        Lt = Bt.toDataURL("image/jpeg", gt);
      for (; .75 * Lt.length > rt && gt > .05;) gt -= .05, Lt = Bt.toDataURL("image/jpeg", gt);
      if (!Lt.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${kt}x${St} canvas`);
      return {
        dataUrl: Lt,
        finalQuality: gt
      }
    }
    async function qt(tt) {
      const rt = await
      function(tt) {
        return new Promise(((rt, Bt) => {
          const kt = new FileReader;
          kt.onload = () => rt(kt.result), kt.onerror = () => {
            var tt;
            return Bt(null !== (tt = kt.error) && void 0 !== tt ? tt : new Error("Couldn't read the file"))
          }, kt.readAsDataURL(tt)
        }))
      }(tt), Bt = await
      function(tt) {
        return new Promise(((rt, Bt) => {
          const kt = new Image;
          kt.onload = () => rt(kt), kt.onerror = () => Bt(new Vt("Failed to load image")), kt.src = tt
        }))
      }(rt);
      if (0 === Bt.naturalWidth || 0 === Bt.naturalHeight) throw new Vt(`Image has no size (${Bt.naturalWidth}x${Bt.naturalHeight})`);
      if (Bt.naturalHeight > Bt.naturalWidth) throw new st;
      const kt = 1024 * ut,
        {
          dataUrl: St,
          finalQuality: Nt
        } = At(Bt, kt);
      if (Math.ceil(.75 * St.length) > kt) throw new Ct;
      return {
        base64Jpg: St,
        heavilyCompressed: Nt < Jt
      }
    }

    function zt(tt) {
      var rt;
      let {
        schematicId: Bt,
        hasReadUploadPolicy: St,
        onPolicyValidationError: Yt,
        onThumbnailReady: Dt
      } = tt;
      const {
        t: nt
      } = (0, Lt.B)(), [Ut, Mt] = (0, kt.useState)(null), [Wt, ft] = (0, kt.useState)(""), [Kt, Zt] = (0, kt.useState)(""), [Xt, ht] = (0, kt.useState)(!0), [Ot, jt] = (0, kt.useState)(!1), Pt = (0, kt.useRef)(!1), [yt, ut] = (0, kt.useState)(null), [Jt, At] = (0, kt.useState)(!1), [zt, lt] = (0, kt.useState)(!1), ot = (0, kt.useRef)(0), et = tt => (ut(null), At(!1), Mt(null), ft(tt), ++ot.current), {
        getRootProps: Ht,
        getInputProps: vt,
        isDragActive: It
      } = (0, Qt.b)({
        accept: {
          "image/*": Ft
        },
        multiple: !1,
        onDropRejected: tt => {
          tt.some((tt => tt.errors.some((tt => "file-invalid-type" === tt.code)))) && (et(""), ut(nt("feedback:fileTypeImages")))
        },
        onDrop: async tt => {
          if (0 === tt.length) return;
          const rt = tt[0],
            Bt = et(rt.name);
          try {
            const tt = await qt(rt);
            if (Bt !== ot.current) return;
            Mt(tt), At(tt.heavilyCompressed)
          } catch (kt) {
            if (Bt !== ot.current) return;
            const tt = function(tt, rt) {
              if (tt instanceof st) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (tt instanceof Ct) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (tt instanceof Vt) {
                const tt = rt.name.toLowerCase();
                return pt.has(rt.type) || Ft.some((rt => tt.endsWith(rt))) ? {
                  key: "thumbnail:failedToUploadImage",
                  reportCode: "thumbnail_decode"
                } : {
                  key: "feedback:fileTypeImages",
                  reportCode: "thumbnail_decode_type"
                }
              }
              return {
                key: "thumbnail:failedToUploadImage",
                reportCode: "thumbnail_process"
              }
            }(kt, rt);
            null !== tt.reportCode && (0, ct.reportClientError)("uncaught", kt, tt.reportCode), ut(nt(tt.key, tt.params))
          }
        },
        useFsAccessApi: !1
      }), Gt = Wt.length <= 30 ? Wt : `${Wt.slice(0,27)}...`, Rt = null !== (rt = null === Ut || void 0 === Ut ? void 0 : Ut.base64Jpg) && void 0 !== rt ? rt : null, Et = Kt.trim(), tr = Et.length >= xt.h && Et.length <= xt.d, rr = zt && !Ut && !yt, Br = zt && !tr;
      return (0, Tt.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, Tt.jsxs)("div", {
          ...Ht({
            className: it()("ThumbnailUploadDropzone", {
              ActiveDrag: It,
              ValidationError: rr
            })
          }),
          children: [(0, Tt.jsx)("input", {
            ...vt()
          }), !It && Rt ? (0, Tt.jsxs)(Tt.Fragment, {
            children: [(0, Tt.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, Tt.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Tt.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, Tt.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, Tt.jsx)("img", {
                    src: Rt,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, Tt.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, Tt.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, Tt.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, Tt.jsx)("img", {
                    src: Rt,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, Tt.jsxs)("div", {
              children: [(0, Tt.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Gt
              }), (0, Tt.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: nt("thumbnail:preview")
              })]
            })]
          }) : (0, Tt.jsxs)(Tt.Fragment, {
            children: [(0, Tt.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, Tt.jsx)(dt.b, {
                name: "image"
              })
            }), (0, Tt.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: nt("thumbnail:dragImageHere")
            })]
          })]
        }), rr && (0, Tt.jsx)("div", {
          className: "ThumbnailUploadError",
          children: nt("thumbnail:imageRequired")
        }), (0, Tt.jsx)(gt.e, {
          className: it()("ThumbnailUploadNameInput", {
            ValidationError: Br
          }),
          placeholderText: nt("thumbnail:thumbnailName"),
          defaultValue: Kt,
          onValueChange: tt => {
            Zt(tt)
          },
          maxLength: xt.d
        }), Br && (0, Tt.jsx)("div", {
          className: "ThumbnailUploadError",
          children: nt("thumbnail:nameRequired", {
            min: xt.h,
            max: xt.d
          })
        }), (0, Tt.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, Tt.jsx)(wt.e, {
            checked: Xt,
            onChange: tt => {
              ht(tt.target.checked)
            }
          }), nt("thumbnail:setAsThumbnailOnceApproved")]
        }), Jt && (0, Tt.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: nt("thumbnail:heavyCompressionWarning")
        }), yt && (0, Tt.jsx)("div", {
          className: "ThumbnailUploadError",
          children: yt
        }), (0, Tt.jsx)(Nt.l, {
          disabled: Ot,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (lt(!0), !Pt.current && Ut && tr && St) {
              Pt.current = !0, jt(!0), ut(null);
              try {
                await Dt(Ut.base64Jpg, Et, Xt ? Bt : null)
              } catch (tt) {
                const rt = function(tt) {
                  var rt;
                  if (tt instanceof bt.c && tt.errorMessageForUser) return {
                    key: tt.errorMessageForUser,
                    params: null !== (rt = tt.errorMessageTranslationParams) && void 0 !== rt ? rt : void 0,
                    reportCode: null
                  };
                  const Bt = `thumbnail_upload_${(0,mt.g)(tt)}`;
                  return tt instanceof bt.c && 429 === tt.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: Bt
                  } : (0, mt.d)(tt) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: Bt
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: Bt
                  }
                }(tt);
                null !== rt.reportCode && (0, ct.reportClientError)("uncaught", tt, rt.reportCode), ut(nt(rt.key, rt.params))
              } finally {
                Pt.current = !1, jt(!1)
              }
            } else St || Yt()
          },
          children: nt(Ot ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const lt = 2e3;

    function ot(tt) {
      let {
        schematicId: rt,
        ownedThumbnailCount: Bt,
        onClose: St,
        onThumbnailReady: Nt
      } = tt;
      const {
        t: gt
      } = (0, Lt.B)(), {
        userContext: Dt
      } = (0, Zt.e)(), [nt, Ut] = (0, kt.useState)(!1), [Mt, Wt] = (0, kt.useState)(!1), [ft, Kt] = (0, kt.useState)(!1), Xt = (0, kt.useRef)(), {
        loading: Qt,
        eligibility: ct
      } = (0, Ot.d)(), bt = (0, Ot.g)();
      (0, kt.useEffect)((() => () => {
        clearTimeout(Xt.current)
      }), []);
      const mt = [];
      Dt.isLoggedIn() || mt.push(gt("thumbnail:mustBeLoggedInToUpload")), Bt >= xt.S && mt.push(gt("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: xt.S
      }));
      const yt = null === ct || void 0 === ct ? void 0 : ct.thumbnailUploadWait;
      if (yt && mt.push(bt("accountAge" === yt.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", yt.until)), !nt && mt.length > 0) return (0, Tt.jsxs)(Tt.Fragment, {
        children: [(0, Tt.jsx)(Pt.e, {
          role: "heading",
          "aria-level": 1,
          children: gt("thumbnail:cannotUploadThumbnail")
        }), (0, Tt.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: mt.map((tt => (0, Tt.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, Tt.jsx)(dt.b, {
              name: "triangle-exclamation"
            }), (0, Tt.jsx)("span", {
              children: tt
            })]
          }, tt)))
        })]
      });
      if (Qt) return (0, Tt.jsxs)(Tt.Fragment, {
        children: [(0, Tt.jsx)(Pt.e, {
          role: "heading",
          "aria-level": 1,
          children: gt("thumbnail:uploadThumbnail")
        }), (0, Tt.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, Tt.jsx)(Yt.c, {})
        })]
      });
      return (0, Tt.jsxs)(Tt.Fragment, {
        children: [(0, Tt.jsx)(Pt.e, {
          role: "heading",
          "aria-level": 1,
          children: gt("thumbnail:uploadThumbnail")
        }), (0, Tt.jsxs)("div", {
          className: it()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: nt
          }),
          children: [nt && (0, Tt.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, Tt.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, Tt.jsx)(dt.b, {
                name: "check"
              }), (0, Tt.jsx)(ht.e, {})]
            }), (0, Tt.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: gt("thumbnail:thumbnailUploaded")
            })]
          }), (0, Tt.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, Tt.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, Tt.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: gt("thumbnail:chooseImage", {
                  maxSizeKb: ut
                })
              }), (0, Tt.jsx)(zt, {
                schematicId: rt,
                hasReadUploadPolicy: Mt,
                onPolicyValidationError: () => {
                  Kt(!0)
                },
                onThumbnailReady: async (tt, rt, Bt) => {
                  await Nt(tt, rt, Bt), Ut(!0), Xt.current = setTimeout(St, lt)
                }
              })]
            }), (0, Tt.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, Tt.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: gt("thumbnail:uploadPolicy")
              }), (0, Tt.jsx)(jt.e, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, Tt.jsxs)("label", {
                className: it()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: ft && !Mt
                }),
                children: [(0, Tt.jsx)(wt.e, {
                  checked: Mt,
                  onChange: tt => {
                    Wt(tt.target.checked)
                  }
                }), gt("thumbnail:agreeToUploadPolicy")]
              }), ft && !Mt && (0, Tt.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: gt("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var et = Bt(1540);

    function Ht(tt) {
      let {
        imageUrl: rt,
        thumbnailName: Bt,
        onClose: kt
      } = tt;
      const {
        t: St
      } = (0, Lt.B)();
      return (0, Tt.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, Tt.jsx)(Pt.e, {
          children: St("thumbnail:deleteThumbnail")
        }), (0, Tt.jsxs)(et.d, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== rt && (0, Tt.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: rt,
            alt: Bt
          }), (0, Tt.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Bt
          })]
        }), (0, Tt.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: St("thumbnail:deleteThumbnailConfirmation")
        }), (0, Tt.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, Tt.jsxs)(Nt.R, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => kt(!0),
            children: [(0, Tt.jsx)(dt.b, {
              name: "trash-can"
            }), " ", St("general:delete")]
          }), (0, Tt.jsx)(Nt.j, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => kt(!1),
            children: St("general:cancel")
          })]
        })]
      })
    }
    var vt = Bt(147);
    const It = ["thumbnail:policyFollowGuidelines"],
      Gt = {
        "custom-game-bad-thumbnail": {
          policyRows: ["thumbnail:rejectionBreaksUploadPolicy"],
          example: null,
          fix: "thumbnail:rejectionBadThumbnailFix"
        },
        "thumbnail-random-irrelevant-content": {
          policyRows: ["thumbnail:policyMustReflectGame"],
          example: "thumbnail:rejectionIrrelevantExample",
          fix: "thumbnail:rejectionIrrelevantFix"
        },
        "thumbnail-copyright-content": {
          policyRows: ["thumbnail:policyCopyrightContent"],
          example: "thumbnail:rejectionCopyrightExample",
          fix: "thumbnail:rejectionCopyrightFix"
        },
        "thumbnail-unauthorized-bloxd-branding": {
          policyRows: ["thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags"],
          example: "thumbnail:rejectionUnauthorisedBrandingExample",
          fix: "thumbnail:rejectionUnauthorisedBrandingFix"
        },
        "thumbnail-sexual-content": {
          policyRows: It,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: It,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: It,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Rt(tt) {
      let {
        rejectedThumbnails: rt,
        isAcknowledging: Bt,
        onAcknowledge: kt
      } = tt;
      const {
        t: St
      } = (0, Lt.B)();
      return (0, Tt.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, Tt.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: St("thumbnail:rejectedByModerators")
        }), rt.map((tt => (0, Tt.jsx)(Et, {
          rejected: tt
        }, tt.thumbnail.id))), (0, Tt.jsx)(Nt.l, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: kt,
          disabled: Bt,
          children: Bt ? (0, Tt.jsx)(Yt.c, {}) : St("thumbnail:gotIt")
        })]
      })
    }

    function Et(tt) {
      var rt;
      let {
        rejected: {
          thumbnail: Bt,
          rejection: kt
        }
      } = tt;
      const {
        t: St
      } = (0, Lt.B)(), Nt = null !== (rt = (0, vt.c)(Gt, kt.policyId)) && void 0 !== rt ? rt : Gt["custom-game-bad-thumbnail"], gt = new Date(kt.at).toLocaleDateString();
      return (0, Tt.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, Tt.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Bt.preview && (0, Tt.jsx)("img", {
            src: Bt.preview,
            alt: Bt.name
          }), null === Bt.preview && (0, Tt.jsx)(dt.b, {
            name: "image-slash"
          })]
        }), (0, Tt.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, Tt.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Bt.name
          }), (0, Tt.jsx)("div", {
            children: null !== kt.gameName ? St("thumbnail:rejectedGameAndDate", {
              game: kt.gameName,
              date: gt
            }) : gt
          }), null !== kt.reason && (0, Tt.jsx)("div", {
            children: St("creatorModeration:moderatorNote", {
              reason: kt.reason
            })
          }), Nt.policyRows.length > 0 && (0, Tt.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: Nt.policyRows.map((tt => (0, Tt.jsxs)("li", {
              children: [(0, Tt.jsx)(dt.b, {
                name: "x"
              }), (0, Tt.jsx)("span", {
                children: St(tt)
              })]
            }, tt)))
          }), (0, Tt.jsxs)("div", {
            children: [null !== Nt.example && null === kt.reason && `${St(Nt.example)} `, St(Nt.fix)]
          })]
        })]
      })
    }
    var tr = Bt(1465);

    function rr(tt) {
      return null !== tt.preview ? tt.preview : tt.approved ? `${tr.clientSideServerUrls.s3Url}/${(0,Wt.h)(tt.id)}` : null
    }

    function Br(tt) {
      return null !== tt.pendingKey ? {
        pendingKey: tt.pendingKey
      } : {
        thumbnailId: tt.id
      }
    }

    function kr(tt) {
      var rt, Bt;
      let {
        schematicData: gt,
        updateSchematicData: Dt,
        publishFormEnabled: xt,
        onClose: nt
      } = tt;
      const {
        t: Ut
      } = (0, Lt.B)(), {
        userContext: Mt,
        isUserContextUpdating: Wt
      } = (0, Zt.e)(), Qt = (0, Kt.d)(), [wt, ht] = (0, kt.useState)([]), [Ot, jt] = (0, kt.useState)([]), [Pt, ct] = (0, kt.useState)(!0), [bt, mt] = (0, kt.useState)(!1), [yt, Ft] = (0, kt.useState)(null !== (rt = gt.customThumbnailId) && void 0 !== rt ? rt : null), [pt, st] = (0, kt.useState)(null), Ct = (0, kt.useRef)(null !== (Bt = gt.customThumbnailId) && void 0 !== Bt ? Bt : null), Vt = (0, kt.useRef)(0), ut = (0, kt.useRef)(null), Jt = (0, kt.useRef)(null), At = (0, kt.useRef)(null), qt = (0, kt.useRef)(!1);

      function zt(tt, rt) {
        At.current && (clearTimeout(At.current), At.current = null), st(tt), null !== tt && rt && (At.current = setTimeout((() => {
          st(null), At.current = null
        }), 5e3))
      }(0, kt.useEffect)((() => () => {
        clearTimeout(Jt.current), clearTimeout(At.current)
      }), []);
      const lt = (0, kt.useCallback)((() => {
        ct(!0), ft.e.getOwnedThumbnails(Mt).then((tt => {
          const rt = [],
            Bt = [];
          for (const kt of tt.thumbnails) kt.rejection ? rt.push({
            thumbnail: kt,
            rejection: kt.rejection
          }) : Bt.push(kt);
          rt.sort(((tt, rt) => rt.rejection.at - tt.rejection.at)), Bt.sort(((tt, rt) => {
            const Bt = tt.approved ? 1 : 0,
              kt = (rt.approved ? 1 : 0) - Bt;
            return 0 !== kt ? kt : rt.lastUpdatedAt - tt.lastUpdatedAt
          })), jt(rt), ht(Bt)
        })).catch((tt => {
          console.error("Failed to fetch thumbnails:", tt)
        })).finally((() => {
          ct(!1)
        }))
      }), [Mt]);
      async function vt(tt, rt, Bt) {
        return ft.e.uploadSchematicThumbnail(Mt, tt, rt, Bt).then((() => {
          zt({
            text: Ut("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), lt()
        }))
      }

      function It() {
        Vt.current = Date.now(), Jt.current = null;
        const tt = ut.current;
        ut.current = null, zt({
          text: Ut("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), ft.e.setSchematicThumbnail(Mt, gt.schematicId, tt).then((() => {
          Qt.current && (zt({
            text: Ut("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), Ct.current = tt, Dt("customThumbnailId", tt), Dt("customThumbnailBlurhash", void 0), Dt("customThumbnailVariants", void 0))
        })).catch((tt => {
          Qt.current && (zt({
            text: tt.errorMessageForUser ? Ut(tt.errorMessageForUser, tt.errorMessageTranslationParams) : Ut("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), Ft(Ct.current))
        }))
      }

      function Gt(tt) {
        Ft(tt), ut.current = tt;
        const rt = Date.now() - Vt.current;
        rt >= 1e3 ? It() : (zt({
          text: Ut("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Jt.current || (Jt.current = setTimeout((() => {
          It()
        }), 1e3 - rt)))
      }
      return (0, kt.useEffect)((() => {
        !1 === Wt && lt()
      }), [Wt, lt]), (0, Tt.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, Tt.jsxs)("div", {
          className: "SectionTitle",
          children: [Ut("thumbnail:gameThumbnail"), pt && (0, Tt.jsx)("span", {
            className: it()("ThumbnailActionMsg", `ThumbnailActionMsg--${pt.type}`),
            children: pt.text
          })]
        }), (0, Tt.jsxs)(et.d, {
          level: 2,
          className: "SectionBody",
          children: [Ot.length > 0 && (0, Tt.jsx)(Rt, {
            rejectedThumbnails: Ot,
            isAcknowledging: bt,
            onAcknowledge: async function() {
              mt(!0);
              const tt = await Promise.allSettled(Ot.map((tt => {
                let {
                  thumbnail: rt
                } = tt;
                return ft.e.deleteSchematicThumbnail(Mt, Br(rt))
              })));
              if (!Qt.current) return;
              mt(!1);
              const rt = tt.filter((tt => "rejected" === tt.status));
              rt.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", rt), zt({
                text: Ut("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), lt()
            }
          }), (0, Tt.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, Tt.jsxs)(et.d, {
              level: 3,
              surface: "raised",
              className: it()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === yt
              }),
              onClick: () => Gt(null),
              children: [(0, Tt.jsx)(Xt.d, {
                game: {
                  schematicId: gt.schematicId,
                  imageBlurhash: gt.imageBlurhash
                }
              }), (0, Tt.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Ut("general:default")
              })]
            }), Pt && (0, Tt.jsx)(Yt.c, {}), wt.map((tt => {
              var rt;
              const Bt = rr(tt);
              return (0, Tt.jsxs)(et.d, {
                level: 3,
                surface: "raised",
                className: it()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: tt.approved && yt === tt.id,
                  ThumbnailGridItemPending: !tt.approved
                }),
                onClick: () => {
                  tt.approved && Gt(tt.id)
                },
                children: [null !== Bt && (0, Tt.jsx)("img", {
                  src: Bt,
                  alt: tt.name
                }), (0, Tt.jsx)(Nt.R, {
                  className: "ThumbnailDeleteButton",
                  onClick: rt => async function(tt, rt) {
                    tt.stopPropagation();
                    const Bt = await St.NotificationProvider.showCustomPopup({
                        body: tt => (0, Tt.jsx)(Ht, {
                          imageUrl: rr(rt),
                          thumbnailName: rt.name,
                          onClose: rt => {
                            rt && (qt.current = !0), tt()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: nt
                      }).getResult(),
                      kt = qt.current;
                    qt.current = !1, kt && !0 === Bt && (Qt.current && zt({
                      text: Ut("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), ft.e.deleteSchematicThumbnail(Mt, Br(rt)).then((() => {
                      Qt.current && (zt({
                        text: Ut("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== rt.id && Ct.current === rt.id && Gt(null), lt())
                    })).catch((tt => {
                      Qt.current && zt({
                        text: tt.errorMessageForUser ? Ut(tt.errorMessageForUser, tt.errorMessageTranslationParams) : Ut("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(rt, tt),
                  children: (0, Tt.jsx)(dt.b, {
                    name: "trash-can"
                  })
                }), tt.approved && (0, Tt.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: tt.name
                }), !tt.approved && (0, Tt.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, Tt.jsx)(dt.b, {
                    name: "hourglass-clock"
                  })
                }), !tt.approved && (0, Tt.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [tt.name, (0, Tt.jsx)("br", {}), Ut("thumbnail:pendingApproval")]
                })]
              }, null !== (rt = tt.id) && void 0 !== rt ? rt : tt.pendingKey)
            })), (0, Tt.jsxs)("div", {
              className: it()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !xt
              }),
              onClick: () => {
                xt && function(tt) {
                  let {
                    schematicId: rt,
                    ownedThumbnailCount: Bt,
                    onThumbnailReady: kt,
                    onClose: Nt
                  } = tt;
                  St.NotificationProvider.showCustomPopup({
                    body: tt => (0, Tt.jsx)(ot, {
                      schematicId: rt,
                      ownedThumbnailCount: Bt,
                      onClose: tt,
                      onThumbnailReady: kt
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: Nt,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: gt.schematicId,
                  ownedThumbnailCount: wt.length,
                  onThumbnailReady: vt,
                  onClose: nt
                })
              },
              children: [(0, Tt.jsx)(dt.b, {
                name: "plus"
              }), (0, Tt.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Ut("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var Sr = Bt(3013),
      Nr = Bt(8299),
      gr = Bt(8304),
      Lr = Bt(8312);

    function Yr(tt) {
      let {
        schematicData: rt,
        setTexturePack: Bt,
        initializeTexturePack: St,
        publishFormEnabled: Nt
      } = tt;
      const {
        t: gt
      } = (0, Lt.B)(), [Yt, Dt] = (0, kt.useState)(null), [dt, xt] = (0, kt.useState)(null), [nt, Ut] = (0, kt.useState)(!1), Mt = (0, Kt.d)(), Wt = Nt && !nt, ft = rt.customTexturePackKey;

      function Zt(tt) {
        var rt;
        Dt(tt.metaData.id), xt(null !== (rt = tt.metaData.fromFolderName) && void 0 !== rt ? rt : null), (tt.metaData.id !== Sr.t.CUSTOM || tt.metaData.fromFolderName) && Bt(tt)
      }
      return (0, kt.useEffect)((() => {
        ft && (Ut(!0), (0, Nr.c)(ft).then((tt => {
          var rt;
          Mt.current && (tt ? (Dt(tt.metaData.id), xt(null !== (rt = tt.metaData.fromFolderName) && void 0 !== rt ? rt : null), St(tt)) : console.error(`No texture pack at ${ft}`))
        })).catch((tt => {
          console.error("Error fetching texture pack: ", tt)
        })).finally((() => {
          Ut(!1)
        })))
      }), [ft, St, Mt]), (0, Tt.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, Tt.jsx)("div", {
          className: "SectionTitle",
          children: gt("customTexturePack:customTexturePack")
        }), (0, Tt.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, Tt.jsx)(et.d, {
            level: 3,
            className: it()("TexturePack", {
              Selected: null === Yt && !nt,
              Disabled: !Wt
            }),
            onClick: () => {
              Wt && (Dt(null), Bt(null), xt(null))
            },
            children: (0, Tt.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(Sr.t).map((tt => (0, Tt.jsx)(gr.f, {
            id: tt,
            isSelected: tt === Yt,
            setSelected: Zt,
            disabled: !Wt
          }, tt)))]
        }), Yt === Sr.t.CUSTOM && (0, Tt.jsx)(Lr.c, {
          folderName: dt,
          onTexturePackUpdated: Zt,
          disabled: !Wt,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Dr = Bt(8348),
      dr = Bt(471),
      xr = Bt(8228),
      nr = Bt(5453);

    function Ur(tt) {
      var rt;
      let {
        gameCategory: Bt,
        setGameCategory: kt,
        disabled: St
      } = tt;
      const gt = null !== (rt = (0, dr.zb)(Bt)) && void 0 !== rt ? rt : "other";
      return (0, Tt.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, Tt.jsx)(xr.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: St,
          children: (0, Tt.jsx)(nr.e, {
            options: dr.kb.map((tt => ({
              value: tt,
              label: dr.jb[tt]
            }))),
            value: gt,
            onChange: tt => {
              tt.value !== gt && kt(dr.cb[tt.value][0])
            }
          })
        }), (0, Tt.jsx)(xr.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: St,
          children: (0, Tt.jsx)(et.d, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: dr.cb[gt].map((tt => (0, Tt.jsx)(Nt.X, {
              active: tt === Bt,
              onClick: () => {
                kt(tt)
              },
              children: (0, dr.vb)(tt)
            }, tt)))
          })
        })]
      })
    }
    var Mr = Bt(8253);

    function ir(tt) {
      let {
        editor: rt,
        onClose: Bt
      } = tt;
      const {
        t: kt
      } = (0, Lt.B)(), {
        schematicData: St,
        updateSchematicData: Nt,
        publishFormEnabled: Yt,
        formEnabled: Dt
      } = rt;
      return (0, Tt.jsxs)(Tt.Fragment, {
        children: [(0, Tt.jsxs)(nt.e, {
          icon: "pen-to-square",
          title: kt("worldBuilder:basicsSection"),
          disabled: !Dt,
          children: [(0, Tt.jsx)(nt.g, {
            label: kt("general:name"),
            caption: kt("worldBuilder:schematicNameTagsHint"),
            children: (0, Tt.jsx)(gt.e, {
              className: "SchematicPageName",
              defaultValue: St.name,
              onValueChange: tt => Nt("name", tt),
              placeholderText: kt("worldBuilder:schematicNamePlaceholder"),
              maxLength: xt.jb
            })
          }), (0, Tt.jsx)(nt.g, {
            label: kt("general:description"),
            children: (0, Tt.jsx)(gt.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: St.description,
              onValueChange: tt => Nt("description", tt),
              placeholderText: kt("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: xt.hb
            })
          }), (0, Tt.jsx)(Ur, {
            gameCategory: St.gameCategory,
            setGameCategory: tt => Nt("gameCategory", tt),
            disabled: !Yt
          }), !0 === St.gamePublished && (0, Tt.jsx)(kr, {
            schematicData: St,
            updateSchematicData: Nt,
            publishFormEnabled: Yt,
            onClose: function() {
              null === Bt || void 0 === Bt || Bt()
            }
          }), (0, Tt.jsx)(Mr.c, {})]
        }), (0, Tt.jsx)(nt.h, {
          schematicData: St,
          updateSchematicData: Nt,
          publishFormEnabled: Yt,
          formEnabled: Dt
        }), !0 === St.gamePublished && (0, Tt.jsx)(nt.e, {
          icon: "palette",
          title: kt("worldBuilder:texturePackSection"),
          disabled: !Dt,
          children: (0, Tt.jsx)(Yr, {
            schematicData: St,
            setTexturePack: rt.setTexturePack,
            initializeTexturePack: rt.initializeTexturePack,
            publishFormEnabled: Yt
          })
        })]
      })
    }

    function Wr(tt) {
      let {
        editor: rt
      } = tt;
      const {
        t: Bt
      } = (0, Lt.B)(), {
        schematicData: kt,
        formEnabled: St,
        hasUnsavedChanges: gt,
        publishSuspendedUntil: xt
      } = rt, nt = (0, Ot.j)(), Ut = !0 === kt.gamePublished ? xt : null, Mt = St && gt && null === Ut;
      return (0, Tt.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Ut && (0, Tt.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: nt(Ut)
        }), St && gt && null === Ut && (0, Tt.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, Tt.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Bt("worldBuilder:unsavedChanges")]
        }), (0, Tt.jsx)(Dt.h, {
          tooltipInner: (0, Tt.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Bt(St && !gt ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, Tt.jsxs)(Nt.g, {
            className: "SaveChangesButton",
            onClick: () => rt.saveSchematic(kt.gamePublished),
            disabled: !Mt,
            children: [(0, Tt.jsxs)("span", {
              className: St ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, Tt.jsx)(dt.b, {
                name: "wrench"
              }), " ", Bt("worldBuilder:saveChanges")]
            }), !St && (0, Tt.jsx)(Yt.c, {})]
          })
        })]
      })
    }

    function fr(tt) {
      let {
        schematic: rt,
        onSchematicUpdate: Bt,
        onClose: St,
        inSourceWorld: gt,
        presetGameCategory: Yt
      } = tt;
      const {
        t: Dt
      } = (0, Lt.B)();

      function dt() {
        null === St || void 0 === St || St()
      }
      const xt = (0, Dr.e)(rt, {
        onNavigateAway: dt,
        inSourceWorld: gt,
        presetGameCategory: Yt
      });
      return (0, kt.useEffect)((() => {
        null === Bt || void 0 === Bt || Bt(xt.schematicData)
      }), [xt.schematicData, Bt]), (0, Tt.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, Tt.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, Tt.jsx)(Nt.e, {
            onClick: dt,
            children: Dt("worldBuilder:back")
          }), (0, Tt.jsx)(nt.e, {
            icon: "rocket-launch",
            title: Dt("worldBuilder:actionsSection"),
            disabled: !xt.formEnabled,
            children: (0, Tt.jsx)(Ut.d, {
              editor: xt
            })
          }), (0, Tt.jsx)(ir, {
            editor: xt,
            onClose: dt
          })]
        }), (0, Tt.jsx)(Wr, {
          editor: xt
        })]
      })
    }

    function Kr(tt) {
      let {
        schematic: rt,
        onSchematicUpdate: Bt,
        onClose: kt,
        inSourceWorld: Nt,
        presetGameCategory: gt
      } = tt;
      St.NotificationProvider.showCustomPopup({
        body: tt => (0, Tt.jsx)(fr, {
          schematic: rt,
          onSchematicUpdate: Bt,
          onClose: tt,
          inSourceWorld: Nt,
          presetGameCategory: gt
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: kt,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8247: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => it
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(1452),
      Lt = Bt(1815),
      Yt = Bt(1902),
      Dt = Bt(1787),
      dt = Bt(1912),
      xt = Bt(8253),
      nt = Bt(1784),
      Ut = Bt(8261),
      Mt = Bt(1338);

    function it(tt) {
      let {
        editor: rt,
        className: Bt,
        publishRefusal: St = null
      } = tt;
      const {
        t: it
      } = (0, gt.B)(), {
        schematicData: Wt,
        formEnabled: ft,
        publishFormEnabled: Kt,
        publishSuspendedUntil: Zt
      } = rt, Xt = !ft || !Kt, Qt = (0, Ut.j)(), [wt, ht] = (0, kt.useState)(!1), Ot = () => {
        ht(!1)
      };
      return (0, Mt.jsxs)("div", {
        className: Nt()("PublishButtonContainer", Bt),
        children: [rt.canEditSourceWorld && (0, Mt.jsxs)(Yt.g, {
          onClick: rt.editSourceWorld,
          disabled: !ft,
          children: [(0, Mt.jsx)(Lt.b, {
            name: "edit"
          }), " ", it("worldBuilder:editSourceWorld")]
        }), !Wt.gamePublished && (0, Mt.jsx)(Dt.h, {
          tooltipInner: (0, Mt.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== St && void 0 !== St ? St : it("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Mt.jsxs)(Yt.l, {
            onClick: () => {
              if (!0 !== Wt.isStarterAutoExport) return rt.saveSchematic(!0);
              ht(!0)
            },
            disabled: Xt || null !== St || null !== Zt,
            children: [(0, Mt.jsx)(Lt.b, {
              name: "rocket-launch"
            }), " ", it("worldBuilder:publishAsGame"), " ", (0, Mt.jsx)(Lt.b, {
              name: "info-circle"
            })]
          })
        }), !0 === Wt.gamePublished && (0, Mt.jsxs)(Mt.Fragment, {
          children: [(0, Mt.jsx)(Dt.h, {
            tooltipInner: (0, Mt.jsx)("div", {
              className: "PublishButtonTooltip",
              children: it("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Mt.jsxs)(Yt.R, {
              onClick: rt.unpublishSchematic,
              disabled: Xt,
              children: [(0, Mt.jsx)(Lt.b, {
                name: "rocket-launch"
              }), " ", it("worldBuilder:unpublishAsGame"), " ", (0, Mt.jsx)(Lt.b, {
                name: "info-circle"
              })]
            })
          }), (0, Mt.jsxs)(Yt.g, {
            onClick: rt.playGame,
            disabled: Xt,
            children: [(0, Mt.jsx)(Lt.b, {
              name: "joystick"
            }), " ", it("general:playGame")]
          })]
        }), !ft && (0, Mt.jsx)(dt.c, {
          loaderType: "Secondary"
        }), !Wt.gamePublished && null !== Zt && (0, Mt.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Qt(Zt)
        }), rt.askingPublishingPolicy && (0, Mt.jsx)(xt.b, {
          onAnswer: rt.answerPublishingPolicy
        }), wt && (0, Mt.jsx)(nt.g, {
          close: Ot,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: Ot
          }
        })]
      })
    }
  },
  8299: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => gt,
      e: () => Nt
    });
    var kt = Bt(1465),
      St = Bt(1960);
    async function Nt(tt, rt) {
      try {
        return await St.e.getGame(tt, rt, !0)
      } catch (Bt) {
        if ((0, St.i)(Bt)) throw Bt;
        return console.error("Failed to get game, asking again", Bt), await St.e.getGame(tt, rt, !0)
      }
    }
    async function gt(tt) {
      const rt = await fetch(`${kt.clientSideServerUrls.s3Url}/${tt}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === rt.status || 403 === rt.status) return null;
      if (!rt.ok) throw new Error(`Failed to download the texture pack (${rt.status})`);
      return await rt.json()
    }
  },
  8261: (tt, rt, Bt) => {
    Bt.d(rt, {
      d: () => Lt,
      g: () => Yt,
      j: () => Dt
    });
    var kt = Bt(69),
      St = Bt(1960),
      Nt = Bt(1452),
      gt = Bt(1366);

    function Lt() {
      let tt = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: rt
      } = (0, gt.e)(), [Bt, Nt] = (0, kt.useState)((() => ({
        loading: tt && rt.isLoggedIn(),
        eligibility: null
      })));
      if ((0, kt.useEffect)((() => {
          if (!tt || !rt.isLoggedIn()) return void Nt({
            loading: !1,
            eligibility: null
          });
          let Bt = !1;
          return St.e.getCreatorEligibility(rt).then((tt => {
            Bt || Nt({
              loading: !1,
              eligibility: tt
            })
          })).catch((tt => {
            console.warn("Failed to load creator eligibility", tt), Bt || Nt({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Bt = !0
          }
        }), [rt, tt]), null === Bt.eligibility) return Bt;
      const Lt = Date.now(),
        {
          thumbnailUploadWait: Yt,
          publishSuspendedUntil: Dt
        } = Bt.eligibility;
      return {
        loading: Bt.loading,
        eligibility: {
          thumbnailUploadWait: null !== Yt && Yt.until > Lt ? Yt : null,
          publishSuspendedUntil: null !== Dt && Dt > Lt ? Dt : null
        }
      }
    }

    function Yt() {
      const {
        t: tt,
        selectedLanguage: rt
      } = (0, Nt.B)();
      return (Bt, kt) => tt(Bt, {
        date: (0, Nt.e)(rt.code, Bt, kt, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Dt() {
      const {
        t: tt,
        selectedLanguage: rt
      } = (0, Nt.B)();
      return Bt => {
        const kt = "worldBuilder:publishSuspended";
        return tt(kt, {
          date: (0, Nt.e)(rt.code, kt, Bt, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8348: (tt, rt, Bt) => {
    Bt.d(rt, {
      e: () => Zt
    });
    var kt = Bt(69),
      St = Bt(131),
      Nt = Bt(153),
      gt = Bt(459),
      Lt = Bt(3856),
      Yt = Bt(2005),
      Dt = Bt(13),
      dt = Bt(2571),
      xt = Bt(1960),
      nt = Bt(3063),
      Ut = Bt(1781),
      Mt = Bt(2153),
      it = Bt(1366),
      Wt = Bt(1977),
      ft = Bt(8261);

    function Kt(tt, rt) {
      return {
        schematicId: tt.schematicId,
        name: tt.name,
        description: tt.description,
        gamePublished: rt,
        gameCategory: tt.gameCategory,
        defaultGamemode: tt.defaultGamemode,
        voidDeathHeight: tt.voidDeathHeight,
        disableKeepInventory: tt.disableKeepInventory,
        disableTpRequests: tt.disableTpRequests,
        disableLobbySpawn: tt.disableLobbySpawn,
        disableMobs: tt.disableMobs,
        disableSpawnProtection: tt.disableSpawnProtection,
        disableFallDamage: tt.disableFallDamage,
        worldBorder: tt.worldBorder,
        hideLobbyCode: tt.hideLobbyCode,
        enableSmpMarketplace: tt.enableSmpMarketplace,
        enableSurvivalGuns: tt.enableSurvivalGuns,
        enableSpawnReset: tt.enableSpawnReset,
        enableDayNight: tt.enableDayNight,
        persistWorld: tt.persistWorld,
        persistInventory: tt.persistInventory
      }
    }

    function Zt(tt) {
      var rt, Bt;
      let {
        onNavigateAway: Zt,
        inSourceWorld: Xt = !1,
        canManage: Qt = !0,
        presetGameCategory: wt = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: ht
      } = (0, it.e)(), Ot = (0, Wt.useNavigatePreserveSearch)(), [jt, Pt] = (0, kt.useState)({
        ...tt,
        gameCategory: null !== wt && void 0 !== wt ? wt : tt.gameCategory
      }), [ct, bt] = (0, kt.useState)("Enter"), [mt, yt] = (0, kt.useState)(void 0), [Ft, pt] = (0, kt.useState)(!1), st = (0, kt.useRef)(Kt(tt, tt.gamePublished)), Ct = (0, kt.useRef)(void 0), Vt = "Enter" === ct, Tt = null !== (rt = null === (Bt = (0, ft.d)(Qt).eligibility) || void 0 === Bt ? void 0 : Bt.publishSuspendedUntil) && void 0 !== rt ? rt : null, ut = ht.playerHasRank("developer") || ht.playerHasRank("admin") || "Enter" === ct && !1 !== jt.schematicContainsSpawnBlock, Jt = void 0 !== mt && mt !== Ct.current || JSON.stringify(Kt(jt, jt.gamePublished)) !== JSON.stringify(st.current);

      function At(tt, rt) {
        Pt((Bt => ({
          ...Bt,
          [tt]: rt
        })))
      }
      const qt = (0, kt.useCallback)((tt => {
        Ct.current = tt, yt(tt)
      }), []);

      function zt() {
        return (0, Yt.w)((0, Nt.z)(jt.schematicId), jt)
      }

      function lt(tt, rt) {
        bt("Loading");
        const Bt = Kt(jt, tt),
          kt = mt !== Ct.current ? mt : void 0;
        xt.e.updateSchematic(ht, Bt, kt, rt).then((rt => {
          let {
            customTexturePackKey: kt
          } = rt;
          bt("Success"), At("customTexturePackKey", kt), st.current = Bt, Ct.current = void 0, yt(void 0), !tt || jt.gamePublished || Zt || Mt.m.showGamePublished(jt.name, zt()), setTimeout((() => {
            At("gamePublished", tt), bt("Enter")
          }), 1e3)
        })).catch((tt => {
          if (tt instanceof gt.c && tt.errorMessageForUser === Lt.K && void 0 === rt) return bt("Enter"), void pt(!0);
          var Bt;
          (console.error("Failed to save schematic:", tt), bt("Error"), tt instanceof gt.c && tt.errorMessageForUser) && Ut.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: tt.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Bt = tt.errorMessageTranslationParams) && void 0 !== Bt ? Bt : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            bt("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: jt,
        updateSchematicData: At,
        setTexturePack: yt,
        initializeTexturePack: qt,
        updateState: ct,
        formEnabled: Vt,
        publishFormEnabled: ut,
        hasUnsavedChanges: Jt,
        publishSuspendedUntil: Tt,
        canEditSourceWorld: !Xt,
        saveSchematic: lt,
        unpublishSchematic: function() {
          Ut.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((tt => {
            !0 === tt && lt(!1)
          }))
        },
        askingPublishingPolicy: Ft,
        answerPublishingPolicy: function(tt) {
          pt(!1), tt && lt(!0, Lt.L)
        },
        editSourceWorld: function() {
          bt("Loading"), nt.d.getSourceWorld(jt.schematicId).then((tt => {
            dt.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Dt.i)("other"), Ot((0, St.c)("classic", tt)), null === Zt || void 0 === Zt || Zt()
          })).catch((tt => {
            console.error("Failed to get source world:", tt), bt("Error"), setTimeout((() => {
              bt("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          dt.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Ot(zt()), null === Zt || void 0 === Zt || Zt()
        }
      }
    }
  },
  8256: (tt, rt, Bt) => {
    Bt.d(rt, {
      c: () => Yt
    });
    var kt = Bt(69),
      St = Bt(1313),
      Nt = Bt.n(St),
      gt = Bt(7197),
      Lt = Bt(1338);

    function Yt(tt) {
      let {
        children: rt,
        className: Bt,
        padDefaultFocus: St = !1,
        onScrolledToEnd: Yt
      } = tt;
      const Dt = (0, kt.useRef)(null),
        {
          after: dt
        } = (0, gt.g)(Dt, "y");
      return (0, kt.useEffect)((() => {
        dt || null === Yt || void 0 === Yt || Yt()
      }), [dt, Yt]), (0, Lt.jsx)("div", {
        ref: Dt,
        className: Nt()("ScrollToEndText", Bt, {
          ScrollToEndTextMoreBelow: dt
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": St || void 0,
        children: rt
      })
    }
  },
  8237: () => {}
};
Object.freeze(modules);
for (const tt in modules) Object.freeze(modules[tt]);