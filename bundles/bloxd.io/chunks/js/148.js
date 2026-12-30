export const id = 148;
export const ids = [148];
export const modules = {
  8654: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => bw,
      e: () => Hw,
      f: () => mw
    });
    var sw = xw(1649),
      Kw = (xw(8660), xw(1567)),
      ow = xw(1412),
      vw = xw.n(ow),
      Ow = xw(1912),
      Ww = (xw(66), xw(7419)),
      Sw = xw(1943),
      Cw = xw(1446);

    function Hw(ww) {
      let {
        children: dw,
        label: xw,
        className: ow,
        circleInfoText: Ww,
        disabled: Hw,
        onLabelClick: bw
      } = ww;
      const {
        t: mw
      } = (0, Kw.I)(), Dw = (0, Cw.jsxs)(sw.e, {
        level: 2,
        surface: "panel",
        className: vw()("Label", {
          ClickableLabel: void 0 !== bw
        }),
        "data-click-sound": void 0 === bw || Hw ? void 0 : "on",
        onClick: bw,
        children: [mw(xw), Ww && (0, Cw.jsx)(Sw.b, {
          name: "circle-info"
        })]
      });
      return (0, Cw.jsxs)("div", {
        className: vw()("LabeledInput", {
          [ow]: ow,
          DisabledLabelInput: Hw
        }),
        children: [Ww && (0, Cw.jsx)(Ow.g, {
          tooltipInner: (0, Cw.jsx)("div", {
            className: "LabeledInputTooltip",
            children: mw(Ww)
          }),
          children: Dw
        }), !Ww && Dw, dw]
      })
    }

    function bw(ww) {
      let {
        checked: dw,
        setChecked: xw,
        disabled: Kw = !1,
        ariaLabel: ow
      } = ww;
      return (0, Cw.jsx)(sw.e, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Kw || void 0,
        onClick: ww => {
          Kw || xw(!dw)
        },
        children: (0, Cw.jsx)(Ww.e, {
          checked: dw,
          onChange: ww => {
            xw(ww.target.checked)
          },
          disabled: Kw,
          ariaLabel: ow
        })
      })
    }

    function mw(ww) {
      let {
        checked: dw,
        setChecked: xw,
        disabled: sw
      } = ww;
      return (0, Cw.jsx)("div", {
        className: vw()("SwitchContainer", {
          SwitchContainerDisabled: sw
        }),
        "data-click-sound": sw ? void 0 : "on",
        onClick: () => {
          sw || xw(!dw)
        },
        children: (0, Cw.jsx)(Ww.e, {
          checked: dw,
          onChange: ww => {
            xw(ww.target.checked)
          },
          disabled: !!sw
        })
      })
    }
  },
  8663: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(8669),
      vw = xw(1567),
      Ow = xw(1649),
      Ww = xw(1446);
    const Sw = [...ow.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function Cw(ww) {
      const {
        disabled: dw,
        hideWrapper: xw
      } = ww, {
        t: sw
      } = (0, vw.I)(), Kw = (ww.advancedMode ? Sw.map((dw => [dw, ww.callbacks[dw]])) : ow.l.map((dw => [dw, ww.callbacks[dw]]))).map((ww => {
        let [xw, sw] = ww;
        return (0, Ww.jsx)(Hw, {
          plugin: xw,
          callbacks: sw,
          disabled: dw
        }, xw)
      }));
      return xw ? (0, Ww.jsx)("div", {
        className: "PluginsGrid",
        children: Kw
      }) : (0, Ww.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Ww.jsx)("div", {
          className: "SectionTitle",
          children: sw("worldBuilder:pluginsSection")
        }), (0, Ww.jsx)(Ow.e, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Kw
        })]
      })
    }

    function Hw(ww) {
      let {
        plugin: dw,
        callbacks: {
          isEnabled: xw,
          yE: sw
        },
        disabled: ow
      } = ww;
      const {
        t: Sw
      } = (0, vw.I)(), Cw = xw();
      return (0, Ww.jsxs)(Ow.e, {
        level: 2,
        className: Kw()("PluginCard", {
          PluginCardEnabled: Cw,
          PluginCardDisabledForm: ow
        }),
        "data-pad-focusable": !0,
        "aria-disabled": ow || void 0,
        onClick: () => {
          ow || sw(!Cw)
        },
        children: [(0, Ww.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Ww.jsx)("img", {
            src: `/textures/games/classic/customGames/${dw}.png`,
            alt: dw
          })
        }), (0, Ww.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Ww.jsx)("div", {
            className: "PluginCardTitle",
            children: Sw(bw[dw])
          }), (0, Ww.jsx)("div", {
            className: "PluginCardDescription",
            children: Sw(mw[dw])
          })]
        }), (0, Ww.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Sw(Cw ? "general:on" : "general:off")
        })]
      })
    }
    const bw = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      mw = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8691: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Sw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1567),
      vw = xw(1943),
      Ow = xw(1446);

    function Ww(ww) {
      let {
        textKey: dw,
        allowed: xw
      } = ww;
      const {
        t: sw
      } = (0, ow.I)();
      return (0, Ow.jsxs)("li", {
        className: Kw()("PolicyListItem", xw ? "Allowed" : "NotAllowed"),
        children: [(0, Ow.jsx)(vw.b, {
          name: xw ? "check" : "x"
        }), (0, Ow.jsx)("span", {
          children: sw(dw)
        })]
      })
    }

    function Sw(ww) {
      let {
        allowed: dw,
        notAllowed: xw
      } = ww;
      return (0, Ow.jsxs)("ul", {
        className: "PolicyList",
        children: [dw.map((ww => (0, Ow.jsx)(Ww, {
          textKey: ww,
          allowed: !0
        }, ww))), xw.map((ww => (0, Ow.jsx)(Ww, {
          textKey: ww,
          allowed: !1
        }, ww)))]
      })
    }
  },
  8680: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw,
      h: () => Mw
    });
    var sw = xw(66),
      Kw = xw(3889),
      ow = xw(1567),
      vw = xw(8654),
      Ow = xw(1943),
      Ww = xw(1904),
      Sw = xw(2053),
      Cw = xw(8686),
      Hw = xw(8691),
      bw = xw(1446);
    const mw = Kw.E.map((ww => `worldBuilder:publishingPolicy_${ww}`)),
      Dw = Object.keys(Kw.H).map((ww => `worldBuilder:publishingPolicy_${ww}`));

    function Yw(ww) {
      let {
        onScrolledToEnd: dw
      } = ww;
      return (0, bw.jsx)(Cw.d, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: dw,
        children: (0, bw.jsx)(Hw.b, {
          allowed: mw,
          notAllowed: Dw
        })
      })
    }

    function tw(ww) {
      let {
        onAnswer: dw
      } = ww;
      const [xw, Kw] = (0, sw.useState)(!1), [ow, Ow] = (0, sw.useState)(!1), Sw = (0, sw.useCallback)((() => {
        Ow(!0)
      }), []);
      return (0, bw.jsxs)(Ww.f, {
        close: () => {
          dw(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !xw,
          onClick: () => {
            dw(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            dw(!1)
          }
        },
        children: [(0, bw.jsx)(Yw, {
          onScrolledToEnd: Sw
        }), (0, bw.jsx)(vw.e, {
          className: "PublishingPolicyAgree",
          label: ow ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !ow,
          onLabelClick: () => {
            Kw(!xw)
          },
          children: (0, bw.jsx)(vw.d, {
            checked: xw,
            setChecked: Kw,
            disabled: !ow
          })
        })]
      })
    }

    function Mw() {
      const {
        t: ww
      } = (0, ow.I)(), [dw, xw] = (0, sw.useState)(!1);
      return (0, bw.jsxs)(bw.Fragment, {
        children: [(0, bw.jsxs)(Sw.Y, {
          className: "PublishingPolicyLink",
          onClick: () => {
            xw(!0)
          },
          children: [(0, bw.jsx)(Ow.b, {
            name: "shield-halved"
          }), " ", ww("worldBuilder:publishingPolicy")]
        }), dw && (0, bw.jsx)(Ww.f, {
          close: () => {
            xw(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, bw.jsx)(Yw, {})
        })]
      })
    }
  },
  8645: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Yw,
      c: () => tw,
      f: () => nw
    });
    xw(66);
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(486),
      vw = xw(8669),
      Ow = xw(821),
      Ww = xw(8654),
      Sw = xw(5981),
      Cw = xw(1943),
      Hw = xw(1567),
      bw = xw(8663),
      mw = xw(1649),
      Dw = xw(1446);

    function Yw(ww) {
      let {
        icon: dw,
        title: xw,
        disabled: sw,
        children: ow
      } = ww;
      return (0, Dw.jsxs)(mw.e, {
        level: 3,
        surface: "control",
        className: Kw()("ManageCard", {
          ManageCardDisabled: sw
        }),
        children: [(0, Dw.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, Dw.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, Dw.jsx)(Cw.b, {
              name: dw
            })
          }), (0, Dw.jsx)("div", {
            children: (0, Dw.jsx)("h2", {
              className: "ManageCardTitle",
              children: xw
            })
          })]
        }), (0, Dw.jsxs)("div", {
          className: "ManageCardBody",
          children: [ow, sw && (0, Dw.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function tw(ww) {
      let {
        label: dw,
        caption: xw,
        problem: sw,
        children: Kw
      } = ww;
      return (0, Dw.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== dw && (0, Dw.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: dw
        }), Kw, sw && (0, Dw.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: sw
        }), !sw && xw && (0, Dw.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: xw
        })]
      })
    }

    function Mw(ww) {
      let {
        label: dw,
        caption: xw,
        disabled: sw,
        children: ow
      } = ww;
      return (0, Dw.jsxs)("div", {
        className: Kw()("ManageField", {
          ManageFieldDisabled: sw
        }),
        children: [(0, Dw.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, Dw.jsx)("div", {
            className: "ManageFieldLabel",
            children: dw
          }), (0, Dw.jsx)("div", {
            className: "ManageFieldCaption",
            children: xw
          })]
        }), (0, Dw.jsx)("div", {
          className: "ManageFieldControl",
          children: ow
        })]
      })
    }

    function nw(ww) {
      var dw, xw;
      let {
        schematicData: sw,
        updateSchematicData: Kw,
        publishFormEnabled: Cw,
        formEnabled: mw
      } = ww;
      const {
        t: tw
      } = (0, Hw.I)(), nw = !Cw, Vw = {
        tpRequests: {
          isEnabled: () => !sw.disableTpRequests,
          yE: ww => Kw("disableTpRequests", !ww)
        },
        spawnProtection: {
          isEnabled: () => !sw.disableSpawnProtection,
          yE: ww => Kw("disableSpawnProtection", !ww)
        },
        spawnReset: {
          isEnabled: () => !!sw.enableSpawnReset,
          yE: ww => Kw("enableSpawnReset", ww)
        },
        smpMarketplace: {
          isEnabled: () => !!sw.enableSmpMarketplace,
          yE: ww => Kw("enableSmpMarketplace", ww)
        },
        survivalGuns: {
          isEnabled: () => !!sw.enableSurvivalGuns,
          yE: ww => Kw("enableSurvivalGuns", ww)
        },
        fallDamage: {
          isEnabled: () => !sw.disableFallDamage,
          yE: ww => Kw("disableFallDamage", !ww)
        },
        dayNight: {
          isEnabled: () => !!sw.enableDayNight,
          yE: ww => Kw("enableDayNight", ww)
        }
      };
      return (0, Dw.jsxs)(Dw.Fragment, {
        children: [!1 === sw.schematicContainsSpawnBlock && (0, Dw.jsx)("div", {
          className: "ManageWarningBanner",
          children: tw("worldBuilder:mustContainSpawnBlock")
        }), (0, Dw.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, Dw.jsxs)(Yw, {
            icon: "globe",
            title: tw("worldBuilder:worldRulesSection"),
            disabled: !mw,
            children: [(0, Dw.jsx)(Mw, {
              label: tw("classic:defaultGamemode"),
              caption: tw("classic:defaultGamemodeDescription"),
              disabled: nw,
              children: (0, Dw.jsx)(Sw.c, {
                controlClassName: "ManageDropdown",
                options: vw.E.map((ww => ({
                  value: ww,
                  label: ow.C[ww]
                }))),
                value: sw.defaultGamemode,
                onChange: ww => Kw("defaultGamemode", ww.value)
              })
            }), (0, Dw.jsx)(Mw, {
              label: tw("classic:voidDeathHeight"),
              caption: tw("classic:voidDeathHeightDescription"),
              disabled: nw,
              children: (0, Dw.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Dw.jsx)("input", {
                  type: "number",
                  max: Ow.R,
                  value: null !== (dw = sw.voidDeathHeight) && void 0 !== dw ? dw : "",
                  onChange: ww => {
                    const dw = parseInt(ww.target.value);
                    Kw("voidDeathHeight", dw)
                  }
                }), (0, Dw.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: tw("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Dw.jsx)(Mw, {
              label: tw("classic:worldBorder"),
              caption: tw("classic:worldBorderDescription"),
              disabled: nw,
              children: (0, Dw.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Dw.jsx)("input", {
                  type: "number",
                  min: Ow.Z,
                  max: Ow.S,
                  placeholder: tw("worldBuilder:noWorldBorderLimit"),
                  value: null !== (xw = sw.worldBorder) && void 0 !== xw ? xw : "",
                  onChange: ww => {
                    const dw = parseInt(ww.target.value);
                    Kw("worldBorder", isNaN(dw) ? null : dw)
                  }
                }), (0, Dw.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: tw("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Dw.jsx)(Mw, {
              label: tw("classic:disableMobs"),
              caption: tw("classic:disableMobsDescription"),
              disabled: nw,
              children: (0, Dw.jsx)(Ww.f, {
                checked: sw.disableMobs,
                setChecked: ww => Kw("disableMobs", ww),
                disabled: nw
              })
            })]
          }), (0, Dw.jsxs)(Yw, {
            icon: "user-group",
            title: tw("worldBuilder:playerAndLobbySection"),
            disabled: !mw,
            children: [(0, Dw.jsx)(Mw, {
              label: tw("classic:disableKeepInventory"),
              caption: tw("classic:disableKeepInventoryDescription"),
              disabled: nw,
              children: (0, Dw.jsx)(Ww.f, {
                checked: sw.disableKeepInventory,
                setChecked: ww => Kw("disableKeepInventory", ww),
                disabled: nw
              })
            }), (0, Dw.jsx)(Mw, {
              label: tw("classic:persistInventory"),
              caption: tw("classic:persistInventoryDescription"),
              disabled: nw,
              children: (0, Dw.jsx)(Sw.c, {
                controlClassName: "ManageDropdown",
                options: vw.m.map((ww => ({
                  value: ww,
                  label: ow.m[ww]
                }))),
                value: sw.persistInventory,
                onChange: ww => Kw("persistInventory", ww.value)
              })
            }), (0, Dw.jsx)(Mw, {
              label: tw("classic:persistWorld"),
              caption: tw("classic:persistWorldDescription"),
              disabled: nw,
              children: (0, Dw.jsx)(Ww.f, {
                checked: sw.persistWorld,
                setChecked: ww => Kw("persistWorld", ww),
                disabled: nw
              })
            }), (0, Dw.jsx)(Mw, {
              label: tw("classic:disableLobbySpawn"),
              caption: tw("classic:disableLobbySpawnDescription"),
              disabled: nw,
              children: (0, Dw.jsx)(Ww.f, {
                checked: sw.disableLobbySpawn,
                setChecked: ww => Kw("disableLobbySpawn", ww),
                disabled: nw
              })
            }), (0, Dw.jsx)(Mw, {
              label: tw("classic:hideLobbyCode"),
              caption: tw("classic:hideLobbyCodeDescription"),
              disabled: nw,
              children: (0, Dw.jsx)(Ww.f, {
                checked: sw.hideLobbyCode,
                setChecked: ww => Kw("hideLobbyCode", ww),
                disabled: nw
              })
            })]
          })]
        }), (0, Dw.jsx)(Yw, {
          icon: "layer-group",
          title: tw("worldBuilder:pluginsSection"),
          disabled: !mw,
          children: (0, Dw.jsx)(bw.d, {
            callbacks: Vw,
            disabled: nw,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8643: (ww, dw, xw) => {
    xw.d(dw, {
      g: () => cd,
      b: () => td,
      f: () => Yd,
      h: () => Md
    });
    var sw = xw(66),
      Kw = xw(1897),
      ow = xw(2053),
      vw = xw(2456),
      Ow = xw(1567),
      Ww = xw(2059),
      Sw = xw(1912),
      Cw = xw(1943),
      Hw = xw(801),
      bw = xw(8645),
      mw = xw(8675),
      Dw = xw(1412),
      Yw = xw.n(Dw),
      tw = xw(2212),
      Mw = xw(2100),
      nw = xw(3215),
      Vw = xw(1473),
      Iw = xw(8621),
      Nw = xw(8704),
      Pw = xw(7419),
      yw = xw(2055),
      Ew = xw(8698),
      fw = xw(8691),
      Jw = xw(1685),
      pw = xw(2606),
      Tw = xw(456),
      Uw = xw(2388);
    const iw = 2048,
      aw = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      Aw = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class jw extends Error {}
    class hw extends Error {}
    class qw extends Error {}
    var uw = xw(1446);
    const rw = 50,
      lw = .3;

    function kw(ww, dw) {
      const xw = document.createElement("canvas"),
        {
          width: sw,
          height: Kw
        } = function(ww, dw) {
          const xw = Math.min(1, iw / Math.max(ww, dw));
          return {
            width: Math.max(1, Math.round(ww * xw)),
            height: Math.max(1, Math.round(dw * xw))
          }
        }(ww.naturalWidth, ww.naturalHeight);
      xw.width = sw, xw.height = Kw;
      const ow = xw.getContext("2d");
      if (!ow) throw new Error(`No 2d context for a ${sw}x${Kw} canvas`);
      ow.imageSmoothingQuality = "high", ow.drawImage(ww, 0, 0, sw, Kw);
      let vw = .92,
        Ow = xw.toDataURL("image/jpeg", vw);
      for (; .75 * Ow.length > dw && vw > .05;) vw -= .05, Ow = xw.toDataURL("image/jpeg", vw);
      if (!Ow.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${sw}x${Kw} canvas`);
      return {
        dataUrl: Ow,
        finalQuality: vw
      }
    }
    async function Qw(ww) {
      const dw = await
      function(ww) {
        return new Promise(((dw, xw) => {
          const sw = new FileReader;
          sw.onload = () => dw(sw.result), sw.onerror = () => {
            var ww;
            return xw(null !== (ww = sw.error) && void 0 !== ww ? ww : new Error("Couldn't read the file"))
          }, sw.readAsDataURL(ww)
        }))
      }(ww), xw = await
      function(ww) {
        return new Promise(((dw, xw) => {
          const sw = new Image;
          sw.onload = () => dw(sw), sw.onerror = () => xw(new qw("Failed to load image")), sw.src = ww
        }))
      }(dw);
      if (0 === xw.naturalWidth || 0 === xw.naturalHeight) throw new qw(`Image has no size (${xw.naturalWidth}x${xw.naturalHeight})`);
      if (xw.naturalHeight > xw.naturalWidth) throw new jw;
      const sw = 1024 * rw,
        {
          dataUrl: Kw,
          finalQuality: ow
        } = kw(xw, sw);
      if (Math.ceil(.75 * Kw.length) > sw) throw new hw;
      return {
        base64Jpg: Kw,
        heavilyCompressed: ow < lw
      }
    }

    function Rw(ww) {
      var dw;
      let {
        schematicId: xw,
        hasReadUploadPolicy: Kw,
        onPolicyValidationError: Ww,
        onThumbnailReady: Sw
      } = ww;
      const {
        t: bw
      } = (0, Ow.I)(), [mw, Dw] = (0, sw.useState)(null), [tw, Mw] = (0, sw.useState)(""), [nw, Vw] = (0, sw.useState)(""), [Iw, yw] = (0, sw.useState)(!0), [Ew, fw] = (0, sw.useState)(!1), Jw = (0, sw.useRef)(!1), [iw, rw] = (0, sw.useState)(null), [lw, kw] = (0, sw.useState)(!1), [Rw, zw] = (0, sw.useState)(!1), ew = (0, sw.useRef)(0), Gw = ww => (rw(null), kw(!1), Dw(null), Mw(ww), ++ew.current), {
        getRootProps: Fw,
        getInputProps: Zw,
        isDragActive: Xw
      } = (0, Nw.c)({
        accept: {
          "image/*": aw
        },
        multiple: !1,
        onDropRejected: ww => {
          ww.some((ww => ww.errors.some((ww => "file-invalid-type" === ww.code)))) && (Gw(""), rw(bw("feedback:fileTypeImages")))
        },
        onDrop: async ww => {
          if (0 === ww.length) return;
          const dw = ww[0],
            xw = Gw(dw.name);
          try {
            const ww = await Qw(dw);
            if (xw !== ew.current) return;
            Dw(ww), kw(ww.heavilyCompressed)
          } catch (sw) {
            if (xw !== ew.current) return;
            const ww = function(ww, dw) {
              if (ww instanceof jw) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (ww instanceof hw) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (ww instanceof qw) {
                const ww = dw.name.toLowerCase();
                return Aw.has(dw.type) || aw.some((dw => ww.endsWith(dw))) ? {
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
            }(sw, dw);
            null !== ww.reportCode && (0, pw.reportClientError)("uncaught", sw, ww.reportCode), rw(bw(ww.key, ww.params))
          }
        },
        useFsAccessApi: !1
      }), Bw = tw.length <= 30 ? tw : `${tw.slice(0,27)}...`, Lw = null !== (dw = null === mw || void 0 === mw ? void 0 : mw.base64Jpg) && void 0 !== dw ? dw : null, gw = nw.trim(), wd = gw.length >= Hw.i && gw.length <= Hw.e, dd = Rw && !mw && !iw, xd = Rw && !wd;
      return (0, uw.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, uw.jsxs)("div", {
          ...Fw({
            className: Yw()("ThumbnailUploadDropzone", {
              ActiveDrag: Xw,
              ValidationError: dd
            })
          }),
          children: [(0, uw.jsx)("input", {
            ...Zw()
          }), !Xw && Lw ? (0, uw.jsxs)(uw.Fragment, {
            children: [(0, uw.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, uw.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, uw.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, uw.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, uw.jsx)("img", {
                    src: Lw,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, uw.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, uw.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, uw.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, uw.jsx)("img", {
                    src: Lw,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, uw.jsxs)("div", {
              children: [(0, uw.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Bw
              }), (0, uw.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: bw("thumbnail:preview")
              })]
            })]
          }) : (0, uw.jsxs)(uw.Fragment, {
            children: [(0, uw.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, uw.jsx)(Cw.b, {
                name: "image"
              })
            }), (0, uw.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: bw("thumbnail:dragImageHere")
            })]
          })]
        }), dd && (0, uw.jsx)("div", {
          className: "ThumbnailUploadError",
          children: bw("thumbnail:imageRequired")
        }), (0, uw.jsx)(vw.b, {
          className: Yw()("ThumbnailUploadNameInput", {
            ValidationError: xd
          }),
          placeholderText: bw("thumbnail:thumbnailName"),
          defaultValue: nw,
          onValueChange: ww => {
            Vw(ww)
          },
          maxLength: Hw.e
        }), xd && (0, uw.jsx)("div", {
          className: "ThumbnailUploadError",
          children: bw("thumbnail:nameRequired", {
            min: Hw.i,
            max: Hw.e
          })
        }), (0, uw.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, uw.jsx)(Pw.e, {
            checked: Iw,
            onChange: ww => {
              yw(ww.target.checked)
            }
          }), bw("thumbnail:setAsThumbnailOnceApproved")]
        }), lw && (0, uw.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: bw("thumbnail:heavyCompressionWarning")
        }), iw && (0, uw.jsx)("div", {
          className: "ThumbnailUploadError",
          children: iw
        }), (0, uw.jsx)(ow.m, {
          disabled: Ew,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (zw(!0), !Jw.current && mw && wd && Kw) {
              Jw.current = !0, fw(!0), rw(null);
              try {
                await Sw(mw.base64Jpg, gw, Iw ? xw : null)
              } catch (ww) {
                const dw = function(ww) {
                  var dw;
                  if (ww instanceof Tw.d && ww.errorMessageForUser) return {
                    key: ww.errorMessageForUser,
                    params: null !== (dw = ww.errorMessageTranslationParams) && void 0 !== dw ? dw : void 0,
                    reportCode: null
                  };
                  const xw = `thumbnail_upload_${(0,Uw.h)(ww)}`;
                  return ww instanceof Tw.d && 429 === ww.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: xw
                  } : (0, Uw.e)(ww) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: xw
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: xw
                  }
                }(ww);
                null !== dw.reportCode && (0, pw.reportClientError)("uncaught", ww, dw.reportCode), rw(bw(dw.key, dw.params))
              } finally {
                Jw.current = !1, fw(!1)
              }
            } else Kw || Ww()
          },
          children: bw(Ew ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const zw = 2e3;

    function ew(ww) {
      let {
        schematicId: dw,
        ownedThumbnailCount: xw,
        onClose: Kw,
        onThumbnailReady: ow
      } = ww;
      const {
        t: vw
      } = (0, Ow.I)(), {
        userContext: Sw
      } = (0, Vw.b)(), [bw, mw] = (0, sw.useState)(!1), [Dw, tw] = (0, sw.useState)(!1), [Mw, nw] = (0, sw.useState)(!1), Iw = (0, sw.useRef)(), {
        loading: Nw,
        eligibility: pw
      } = (0, Ew.e)(), Tw = (0, Ew.f)();
      (0, sw.useEffect)((() => () => {
        clearTimeout(Iw.current)
      }), []);
      const Uw = [];
      Sw.isLoggedIn() || Uw.push(vw("thumbnail:mustBeLoggedInToUpload")), xw >= Hw.P && Uw.push(vw("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: Hw.P
      }));
      const iw = null === pw || void 0 === pw ? void 0 : pw.thumbnailUploadWait;
      if (iw && Uw.push(Tw("accountAge" === iw.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", iw.until)), !bw && Uw.length > 0) return (0, uw.jsxs)(uw.Fragment, {
        children: [(0, uw.jsx)(Jw.d, {
          role: "heading",
          "aria-level": 1,
          children: vw("thumbnail:cannotUploadThumbnail")
        }), (0, uw.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: Uw.map((ww => (0, uw.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, uw.jsx)(Cw.b, {
              name: "triangle-exclamation"
            }), (0, uw.jsx)("span", {
              children: ww
            })]
          }, ww)))
        })]
      });
      if (Nw) return (0, uw.jsxs)(uw.Fragment, {
        children: [(0, uw.jsx)(Jw.d, {
          role: "heading",
          "aria-level": 1,
          children: vw("thumbnail:uploadThumbnail")
        }), (0, uw.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, uw.jsx)(Ww.b, {})
        })]
      });
      return (0, uw.jsxs)(uw.Fragment, {
        children: [(0, uw.jsx)(Jw.d, {
          role: "heading",
          "aria-level": 1,
          children: vw("thumbnail:uploadThumbnail")
        }), (0, uw.jsxs)("div", {
          className: Yw()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: bw
          }),
          children: [bw && (0, uw.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, uw.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, uw.jsx)(Cw.b, {
                name: "check"
              }), (0, uw.jsx)(yw.b, {})]
            }), (0, uw.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: vw("thumbnail:thumbnailUploaded")
            })]
          }), (0, uw.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, uw.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, uw.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: vw("thumbnail:chooseImage", {
                  maxSizeKb: rw
                })
              }), (0, uw.jsx)(Rw, {
                schematicId: dw,
                hasReadUploadPolicy: Dw,
                onPolicyValidationError: () => {
                  nw(!0)
                },
                onThumbnailReady: async (ww, dw, xw) => {
                  await ow(ww, dw, xw), mw(!0), Iw.current = setTimeout(Kw, zw)
                }
              })]
            }), (0, uw.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, uw.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: vw("thumbnail:uploadPolicy")
              }), (0, uw.jsx)(fw.b, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, uw.jsxs)("label", {
                className: Yw()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: Mw && !Dw
                }),
                children: [(0, uw.jsx)(Pw.e, {
                  checked: Dw,
                  onChange: ww => {
                    tw(ww.target.checked)
                  }
                }), vw("thumbnail:agreeToUploadPolicy")]
              }), Mw && !Dw && (0, uw.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: vw("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var Gw = xw(1649);

    function Fw(ww) {
      let {
        imageUrl: dw,
        thumbnailName: xw,
        onClose: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ow.I)();
      return (0, uw.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, uw.jsx)(Jw.d, {
          children: Kw("thumbnail:deleteThumbnail")
        }), (0, uw.jsxs)(Gw.e, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== dw && (0, uw.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: dw,
            alt: xw
          }), (0, uw.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: xw
          })]
        }), (0, uw.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Kw("thumbnail:deleteThumbnailConfirmation")
        }), (0, uw.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, uw.jsxs)(ow.P, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => sw(!0),
            children: [(0, uw.jsx)(Cw.b, {
              name: "trash-can"
            }), " ", Kw("general:delete")]
          }), (0, uw.jsx)(ow.h, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => sw(!1),
            children: Kw("general:cancel")
          })]
        })]
      })
    }
    var Zw = xw(149);
    const Xw = ["thumbnail:policyFollowGuidelines"],
      Bw = {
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
          policyRows: Xw,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Xw,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Xw,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Lw(ww) {
      let {
        rejectedThumbnails: dw,
        isAcknowledging: xw,
        onAcknowledge: sw
      } = ww;
      const {
        t: Kw
      } = (0, Ow.I)();
      return (0, uw.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, uw.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Kw("thumbnail:rejectedByModerators")
        }), dw.map((ww => (0, uw.jsx)(gw, {
          rejected: ww
        }, ww.thumbnail.id))), (0, uw.jsx)(ow.m, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: sw,
          disabled: xw,
          children: xw ? (0, uw.jsx)(Ww.b, {}) : Kw("thumbnail:gotIt")
        })]
      })
    }

    function gw(ww) {
      var dw;
      let {
        rejected: {
          thumbnail: xw,
          rejection: sw
        }
      } = ww;
      const {
        t: Kw
      } = (0, Ow.I)(), ow = null !== (dw = (0, Zw.e)(Bw, sw.policyId)) && void 0 !== dw ? dw : Bw["custom-game-bad-thumbnail"], vw = new Date(sw.at).toLocaleDateString();
      return (0, uw.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, uw.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== xw.preview && (0, uw.jsx)("img", {
            src: xw.preview,
            alt: xw.name
          }), null === xw.preview && (0, uw.jsx)(Cw.b, {
            name: "image-slash"
          })]
        }), (0, uw.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, uw.jsx)("div", {
            className: "RejectedThumbnailName",
            children: xw.name
          }), (0, uw.jsx)("div", {
            children: null !== sw.gameName ? Kw("thumbnail:rejectedGameAndDate", {
              game: sw.gameName,
              date: vw
            }) : vw
          }), null !== sw.reason && (0, uw.jsx)("div", {
            children: Kw("creatorModeration:moderatorNote", {
              reason: sw.reason
            })
          }), ow.policyRows.length > 0 && (0, uw.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: ow.policyRows.map((ww => (0, uw.jsxs)("li", {
              children: [(0, uw.jsx)(Cw.b, {
                name: "x"
              }), (0, uw.jsx)("span", {
                children: Kw(ww)
              })]
            }, ww)))
          }), (0, uw.jsxs)("div", {
            children: [null !== ow.example && null === sw.reason && `${Kw(ow.example)} `, Kw(ow.fix)]
          })]
        })]
      })
    }
    var wd = xw(1584);

    function dd(ww) {
      return null !== ww.preview ? ww.preview : ww.approved ? `${wd.clientSideServerUrls.s3Url}/${(0,tw.e)(ww.id)}` : null
    }

    function xd(ww) {
      return null !== ww.pendingKey ? {
        pendingKey: ww.pendingKey
      } : {
        thumbnailId: ww.id
      }
    }

    function sd(ww) {
      var dw, xw;
      let {
        schematicData: vw,
        updateSchematicData: Sw,
        publishFormEnabled: Hw,
        onClose: bw
      } = ww;
      const {
        t: mw
      } = (0, Ow.I)(), {
        userContext: Dw,
        isUserContextUpdating: tw
      } = (0, Vw.b)(), Nw = (0, nw.e)(), [Pw, yw] = (0, sw.useState)([]), [Ew, fw] = (0, sw.useState)([]), [Jw, pw] = (0, sw.useState)(!0), [Tw, Uw] = (0, sw.useState)(!1), [iw, aw] = (0, sw.useState)(null !== (dw = vw.customThumbnailId) && void 0 !== dw ? dw : null), [Aw, jw] = (0, sw.useState)(null), hw = (0, sw.useRef)(null !== (xw = vw.customThumbnailId) && void 0 !== xw ? xw : null), qw = (0, sw.useRef)(0), rw = (0, sw.useRef)(null), lw = (0, sw.useRef)(null), kw = (0, sw.useRef)(null), Qw = (0, sw.useRef)(!1);

      function Rw(ww, dw) {
        kw.current && (clearTimeout(kw.current), kw.current = null), jw(ww), null !== ww && dw && (kw.current = setTimeout((() => {
          jw(null), kw.current = null
        }), 5e3))
      }(0, sw.useEffect)((() => () => {
        clearTimeout(lw.current), clearTimeout(kw.current)
      }), []);
      const zw = (0, sw.useCallback)((() => {
        pw(!0), Mw.d.getOwnedThumbnails(Dw).then((ww => {
          const dw = [],
            xw = [];
          for (const sw of ww.thumbnails) sw.rejection ? dw.push({
            thumbnail: sw,
            rejection: sw.rejection
          }) : xw.push(sw);
          dw.sort(((ww, dw) => dw.rejection.at - ww.rejection.at)), xw.sort(((ww, dw) => {
            const xw = ww.approved ? 1 : 0,
              sw = (dw.approved ? 1 : 0) - xw;
            return 0 !== sw ? sw : dw.lastUpdatedAt - ww.lastUpdatedAt
          })), fw(dw), yw(xw)
        })).catch((ww => {
          console.error("Failed to fetch thumbnails:", ww)
        })).finally((() => {
          pw(!1)
        }))
      }), [Dw]);
      async function Zw(ww, dw, xw) {
        return Mw.d.uploadSchematicThumbnail(Dw, ww, dw, xw).then((() => {
          Rw({
            text: mw("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), zw()
        }))
      }

      function Xw() {
        qw.current = Date.now(), lw.current = null;
        const ww = rw.current;
        rw.current = null, Rw({
          text: mw("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Mw.d.setSchematicThumbnail(Dw, vw.schematicId, ww).then((() => {
          Nw.current && (Rw({
            text: mw("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), hw.current = ww, Sw("customThumbnailId", ww), Sw("customThumbnailBlurhash", void 0), Sw("customThumbnailVariants", void 0))
        })).catch((ww => {
          Nw.current && (Rw({
            text: ww.errorMessageForUser ? mw(ww.errorMessageForUser, ww.errorMessageTranslationParams) : mw("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), aw(hw.current))
        }))
      }

      function Bw(ww) {
        aw(ww), rw.current = ww;
        const dw = Date.now() - qw.current;
        dw >= 1e3 ? Xw() : (Rw({
          text: mw("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), lw.current || (lw.current = setTimeout((() => {
          Xw()
        }), 1e3 - dw)))
      }
      return (0, sw.useEffect)((() => {
        !1 === tw && zw()
      }), [tw, zw]), (0, uw.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, uw.jsxs)("div", {
          className: "SectionTitle",
          children: [mw("thumbnail:gameThumbnail"), Aw && (0, uw.jsx)("span", {
            className: Yw()("ThumbnailActionMsg", `ThumbnailActionMsg--${Aw.type}`),
            children: Aw.text
          })]
        }), (0, uw.jsxs)(Gw.e, {
          level: 2,
          className: "SectionBody",
          children: [Ew.length > 0 && (0, uw.jsx)(Lw, {
            rejectedThumbnails: Ew,
            isAcknowledging: Tw,
            onAcknowledge: async function() {
              Uw(!0);
              const ww = await Promise.allSettled(Ew.map((ww => {
                let {
                  thumbnail: dw
                } = ww;
                return Mw.d.deleteSchematicThumbnail(Dw, xd(dw))
              })));
              if (!Nw.current) return;
              Uw(!1);
              const dw = ww.filter((ww => "rejected" === ww.status));
              dw.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", dw), Rw({
                text: mw("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), zw()
            }
          }), (0, uw.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, uw.jsxs)(Gw.e, {
              level: 3,
              surface: "raised",
              className: Yw()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === iw
              }),
              "data-click-sound": "on",
              onClick: () => Bw(null),
              children: [(0, uw.jsx)(Iw.c, {
                game: {
                  schematicId: vw.schematicId,
                  imageBlurhash: vw.imageBlurhash
                }
              }), (0, uw.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: mw("general:default")
              })]
            }), Jw && (0, uw.jsx)(Ww.b, {}), Pw.map((ww => {
              var dw;
              const xw = dd(ww);
              return (0, uw.jsxs)(Gw.e, {
                level: 3,
                surface: "raised",
                className: Yw()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ww.approved && iw === ww.id,
                  ThumbnailGridItemPending: !ww.approved
                }),
                "data-click-sound": ww.approved ? "on" : void 0,
                onClick: () => {
                  ww.approved && Bw(ww.id)
                },
                children: [null !== xw && (0, uw.jsx)("img", {
                  src: xw,
                  alt: ww.name
                }), (0, uw.jsx)(ow.P, {
                  className: "ThumbnailDeleteButton",
                  onClick: dw => async function(ww, dw) {
                    ww.stopPropagation();
                    const xw = await Kw.NotificationProvider.showCustomPopup({
                        body: ww => (0, uw.jsx)(Fw, {
                          imageUrl: dd(dw),
                          thumbnailName: dw.name,
                          onClose: dw => {
                            dw && (Qw.current = !0), ww()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: bw
                      }).getResult(),
                      sw = Qw.current;
                    Qw.current = !1, sw && !0 === xw && (Nw.current && Rw({
                      text: mw("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Mw.d.deleteSchematicThumbnail(Dw, xd(dw)).then((() => {
                      Nw.current && (Rw({
                        text: mw("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== dw.id && hw.current === dw.id && Bw(null), zw())
                    })).catch((ww => {
                      Nw.current && Rw({
                        text: ww.errorMessageForUser ? mw(ww.errorMessageForUser, ww.errorMessageTranslationParams) : mw("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(dw, ww),
                  children: (0, uw.jsx)(Cw.b, {
                    name: "trash-can"
                  })
                }), ww.approved && (0, uw.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ww.name
                }), !ww.approved && (0, uw.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, uw.jsx)(Cw.b, {
                    name: "hourglass-clock"
                  })
                }), !ww.approved && (0, uw.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ww.name, (0, uw.jsx)("br", {}), mw("thumbnail:pendingApproval")]
                })]
              }, null !== (dw = ww.id) && void 0 !== dw ? dw : ww.pendingKey)
            })), (0, uw.jsxs)("div", {
              className: Yw()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !Hw
              }),
              "data-click-sound": Hw ? "on" : void 0,
              onClick: () => {
                Hw && function(ww) {
                  let {
                    schematicId: dw,
                    ownedThumbnailCount: xw,
                    onThumbnailReady: sw,
                    onClose: ow
                  } = ww;
                  Kw.NotificationProvider.showCustomPopup({
                    body: ww => (0, uw.jsx)(ew, {
                      schematicId: dw,
                      ownedThumbnailCount: xw,
                      onClose: ww,
                      onThumbnailReady: sw
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: ow,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: vw.schematicId,
                  ownedThumbnailCount: Pw.length,
                  onThumbnailReady: Zw,
                  onClose: bw
                })
              },
              children: [(0, uw.jsx)(Cw.b, {
                name: "plus"
              }), (0, uw.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: mw("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var Kd = xw(3246),
      od = xw(8724),
      vd = xw(8729),
      Od = xw(8733);

    function Wd(ww) {
      let {
        schematicData: dw,
        setTexturePack: xw,
        initializeTexturePack: Kw,
        publishFormEnabled: ow
      } = ww;
      const {
        t: vw
      } = (0, Ow.I)(), [Ww, Sw] = (0, sw.useState)(null), [Cw, Hw] = (0, sw.useState)(null), [bw, mw] = (0, sw.useState)(!1), Dw = (0, nw.e)(), tw = ow && !bw, Mw = dw.customTexturePackKey;

      function Vw(ww) {
        var dw;
        Sw(ww.metaData.id), Hw(null !== (dw = ww.metaData.fromFolderName) && void 0 !== dw ? dw : null), (ww.metaData.id !== Kd.r.CUSTOM || ww.metaData.fromFolderName) && xw(ww)
      }
      return (0, sw.useEffect)((() => {
        Mw && (mw(!0), (0, od.e)(Mw).then((ww => {
          var dw;
          Dw.current && (ww ? (Sw(ww.metaData.id), Hw(null !== (dw = ww.metaData.fromFolderName) && void 0 !== dw ? dw : null), Kw(ww)) : console.error(`No texture pack at ${Mw}`))
        })).catch((ww => {
          console.error("Error fetching texture pack: ", ww)
        })).finally((() => {
          mw(!1)
        })))
      }), [Mw, Kw, Dw]), (0, uw.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, uw.jsx)("div", {
          className: "SectionTitle",
          children: vw("customTexturePack:customTexturePack")
        }), (0, uw.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, uw.jsx)(Gw.e, {
            level: 3,
            className: Yw()("TexturePack", {
              Selected: null === Ww && !bw,
              Disabled: !tw
            }),
            "data-click-sound": tw ? "on" : void 0,
            onClick: () => {
              tw && (Sw(null), xw(null), Hw(null))
            },
            children: (0, uw.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(Kd.r).map((ww => (0, uw.jsx)(vd.h, {
            id: ww,
            isSelected: ww === Ww,
            setSelected: Vw,
            disabled: !tw
          }, ww)))]
        }), Ww === Kd.r.CUSTOM && (0, uw.jsx)(Od.e, {
          folderName: Cw,
          onTexturePackUpdated: Vw,
          disabled: !tw,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Sd = xw(8765),
      Cd = xw(486),
      Hd = xw(8654),
      bd = xw(5981);

    function md(ww) {
      var dw;
      let {
        gameCategory: xw,
        setGameCategory: sw,
        disabled: Kw
      } = ww;
      const vw = null !== (dw = (0, Cd.Mb)(xw)) && void 0 !== dw ? dw : "other";
      return (0, uw.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, uw.jsx)(Hd.e, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Kw,
          children: (0, uw.jsx)(bd.c, {
            options: Cd.wb.map((ww => ({
              value: ww,
              label: Cd.tb[ww]
            }))),
            value: vw,
            onChange: ww => {
              ww.value !== vw && sw(Cd.nb[ww.value][0])
            }
          })
        }), (0, uw.jsx)(Hd.e, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Kw,
          children: (0, uw.jsx)(Gw.e, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: Cd.nb[vw].map((ww => (0, uw.jsx)(ow.Y, {
              active: ww === xw,
              onClick: () => {
                sw(ww)
              },
              children: (0, Cd.Jb)(ww)
            }, ww)))
          })
        })]
      })
    }
    var Dd = xw(8680);

    function Yd(ww) {
      let {
        editor: dw,
        onClose: xw
      } = ww;
      const {
        t: sw
      } = (0, Ow.I)(), {
        schematicData: Kw,
        updateSchematicData: ow,
        publishFormEnabled: Ww,
        formEnabled: Sw
      } = dw;
      return (0, uw.jsxs)(uw.Fragment, {
        children: [(0, uw.jsxs)(bw.b, {
          icon: "pen-to-square",
          title: sw("worldBuilder:basicsSection"),
          disabled: !Sw,
          children: [(0, uw.jsx)(bw.c, {
            label: sw("general:name"),
            caption: sw("worldBuilder:schematicNameTagsHint"),
            children: (0, uw.jsx)(vw.b, {
              className: "SchematicPageName",
              defaultValue: Kw.name,
              onValueChange: ww => ow("name", ww),
              placeholderText: sw("worldBuilder:schematicNamePlaceholder"),
              maxLength: Hw.fb
            })
          }), (0, uw.jsx)(bw.c, {
            label: sw("general:description"),
            children: (0, uw.jsx)(vw.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Kw.description,
              onValueChange: ww => ow("description", ww),
              placeholderText: sw("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: Hw.bb
            })
          }), (0, uw.jsx)(md, {
            gameCategory: Kw.gameCategory,
            setGameCategory: ww => ow("gameCategory", ww),
            disabled: !Ww
          }), !0 === Kw.gamePublished && (0, uw.jsx)(sd, {
            schematicData: Kw,
            updateSchematicData: ow,
            publishFormEnabled: Ww,
            onClose: function() {
              null === xw || void 0 === xw || xw()
            }
          }), (0, uw.jsx)(Dd.h, {})]
        }), (0, uw.jsx)(bw.f, {
          schematicData: Kw,
          updateSchematicData: ow,
          publishFormEnabled: Ww,
          formEnabled: Sw
        }), !0 === Kw.gamePublished && (0, uw.jsx)(bw.b, {
          icon: "palette",
          title: sw("worldBuilder:texturePackSection"),
          disabled: !Sw,
          children: (0, uw.jsx)(Wd, {
            schematicData: Kw,
            setTexturePack: dw.setTexturePack,
            initializeTexturePack: dw.initializeTexturePack,
            publishFormEnabled: Ww
          })
        })]
      })
    }

    function td(ww) {
      let {
        editor: dw
      } = ww;
      const {
        t: xw
      } = (0, Ow.I)(), {
        schematicData: sw,
        formEnabled: Kw,
        hasUnsavedChanges: vw,
        publishSuspendedUntil: Hw
      } = dw, bw = (0, Ew.g)(), mw = !0 === sw.gamePublished ? Hw : null, Dw = Kw && vw && null === mw;
      return (0, uw.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== mw && (0, uw.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: bw(mw)
        }), Kw && vw && null === mw && (0, uw.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, uw.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), xw("worldBuilder:unsavedChanges")]
        }), (0, uw.jsx)(Sw.g, {
          tooltipInner: (0, uw.jsx)("div", {
            className: "SaveButtonTooltip",
            children: xw(Kw && !vw ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, uw.jsxs)(ow.f, {
            className: "SaveChangesButton",
            onClick: () => dw.saveSchematic(sw.gamePublished),
            disabled: !Dw,
            children: [(0, uw.jsxs)("span", {
              className: Kw ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, uw.jsx)(Cw.b, {
                name: "wrench"
              }), " ", xw("worldBuilder:saveChanges")]
            }), !Kw && (0, uw.jsx)(Ww.b, {})]
          })
        })]
      })
    }

    function cd(ww) {
      let {
        schematic: dw,
        onSchematicUpdate: xw,
        onClose: Kw,
        inSourceWorld: vw,
        presetGameCategory: Ww
      } = ww;
      const {
        t: Sw
      } = (0, Ow.I)();

      function Cw() {
        null === Kw || void 0 === Kw || Kw()
      }
      const Hw = (0, Sd.e)(dw, {
        onNavigateAway: Cw,
        inSourceWorld: vw,
        presetGameCategory: Ww
      });
      return (0, sw.useEffect)((() => {
        null === xw || void 0 === xw || xw(Hw.schematicData)
      }), [Hw.schematicData, xw]), (0, uw.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, uw.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, uw.jsx)(ow.c, {
            onClick: Cw,
            children: Sw("worldBuilder:back")
          }), (0, uw.jsx)(bw.b, {
            icon: "rocket-launch",
            title: Sw("worldBuilder:actionsSection"),
            disabled: !Hw.formEnabled,
            children: (0, uw.jsx)(mw.b, {
              editor: Hw
            })
          }), (0, uw.jsx)(Yd, {
            editor: Hw,
            onClose: Cw
          })]
        }), (0, uw.jsx)(td, {
          editor: Hw
        })]
      })
    }

    function Md(ww) {
      let {
        schematic: dw,
        onSchematicUpdate: xw,
        onClose: sw,
        inSourceWorld: ow,
        presetGameCategory: vw
      } = ww;
      Kw.NotificationProvider.showCustomPopup({
        body: ww => (0, uw.jsx)(cd, {
          schematic: dw,
          onSchematicUpdate: xw,
          onClose: ww,
          inSourceWorld: ow,
          presetGameCategory: vw
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: sw,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8675: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Yw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(1567),
      Ow = xw(1943),
      Ww = xw(2053),
      Sw = xw(1912),
      Cw = xw(2059),
      Hw = xw(8680),
      bw = xw(1904),
      mw = xw(8698),
      Dw = xw(1446);

    function Yw(ww) {
      let {
        editor: dw,
        className: xw,
        publishRefusal: Kw = null
      } = ww;
      const {
        t: Yw
      } = (0, vw.I)(), {
        schematicData: tw,
        formEnabled: Mw,
        publishFormEnabled: nw,
        publishSuspendedUntil: Vw
      } = dw, Iw = !Mw || !nw, Nw = (0, mw.g)(), [Pw, yw] = (0, sw.useState)(!1), Ew = () => {
        yw(!1)
      };
      return (0, Dw.jsxs)("div", {
        className: ow()("PublishButtonContainer", xw),
        children: [dw.canEditSourceWorld && (0, Dw.jsxs)(Ww.f, {
          onClick: dw.editSourceWorld,
          disabled: !Mw,
          children: [(0, Dw.jsx)(Ow.b, {
            name: "edit"
          }), " ", Yw("worldBuilder:editSourceWorld")]
        }), !tw.gamePublished && (0, Dw.jsx)(Sw.g, {
          tooltipInner: (0, Dw.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Kw && void 0 !== Kw ? Kw : Yw("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Dw.jsxs)(Ww.m, {
            onClick: () => {
              if (!0 !== tw.isStarterAutoExport) return dw.saveSchematic(!0);
              yw(!0)
            },
            disabled: Iw || null !== Kw || null !== Vw,
            children: [(0, Dw.jsx)(Ow.b, {
              name: "rocket-launch"
            }), " ", Yw("worldBuilder:publishAsGame"), " ", (0, Dw.jsx)(Ow.b, {
              name: "info-circle"
            })]
          })
        }), !0 === tw.gamePublished && (0, Dw.jsxs)(Dw.Fragment, {
          children: [(0, Dw.jsx)(Sw.g, {
            tooltipInner: (0, Dw.jsx)("div", {
              className: "PublishButtonTooltip",
              children: Yw("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Dw.jsxs)(Ww.P, {
              onClick: dw.unpublishSchematic,
              disabled: Iw,
              children: [(0, Dw.jsx)(Ow.b, {
                name: "rocket-launch"
              }), " ", Yw("worldBuilder:unpublishAsGame"), " ", (0, Dw.jsx)(Ow.b, {
                name: "info-circle"
              })]
            })
          }), (0, Dw.jsxs)(Ww.f, {
            onClick: dw.playGame,
            disabled: Iw,
            children: [(0, Dw.jsx)(Ow.b, {
              name: "joystick"
            }), " ", Yw("general:playGame")]
          })]
        }), !Mw && (0, Dw.jsx)(Cw.b, {
          loaderType: "Secondary"
        }), !tw.gamePublished && null !== Vw && (0, Dw.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: Nw(Vw)
        }), dw.askingPublishingPolicy && (0, Dw.jsx)(Hw.e, {
          onAnswer: dw.answerPublishingPolicy
        }), Pw && (0, Dw.jsx)(bw.f, {
          close: Ew,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: Ew
          }
        })]
      })
    }
  },
  8724: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => vw,
      f: () => ow
    });
    var sw = xw(1584),
      Kw = xw(2100);
    async function ow(ww, dw) {
      try {
        return await Kw.d.getGame(ww, dw, !0)
      } catch (xw) {
        if ((0, Kw.g)(xw)) throw xw;
        return console.error("Failed to get game, asking again", xw), await Kw.d.getGame(ww, dw, !0)
      }
    }
    async function vw(ww) {
      const dw = await fetch(`${sw.clientSideServerUrls.s3Url}/${ww}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === dw.status || 403 === dw.status) return null;
      if (!dw.ok) throw new Error(`Failed to download the texture pack (${dw.status})`);
      return await dw.json()
    }
  },
  8698: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Ow,
      f: () => Ww,
      g: () => Sw
    });
    var sw = xw(66),
      Kw = xw(2100),
      ow = xw(1567),
      vw = xw(1473);

    function Ow() {
      let ww = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: dw
      } = (0, vw.b)(), [xw, ow] = (0, sw.useState)((() => ({
        loading: ww && dw.isLoggedIn(),
        eligibility: null
      })));
      if ((0, sw.useEffect)((() => {
          if (!ww || !dw.isLoggedIn()) return void ow({
            loading: !1,
            eligibility: null
          });
          let xw = !1;
          return Kw.d.getCreatorEligibility(dw).then((ww => {
            xw || ow({
              loading: !1,
              eligibility: ww
            })
          })).catch((ww => {
            console.warn("Failed to load creator eligibility", ww), xw || ow({
              loading: !1,
              eligibility: null
            })
          })), () => {
            xw = !0
          }
        }), [dw, ww]), null === xw.eligibility) return xw;
      const Ow = Date.now(),
        {
          thumbnailUploadWait: Ww,
          publishSuspendedUntil: Sw
        } = xw.eligibility;
      return {
        loading: xw.loading,
        eligibility: {
          thumbnailUploadWait: null !== Ww && Ww.until > Ow ? Ww : null,
          publishSuspendedUntil: null !== Sw && Sw > Ow ? Sw : null
        }
      }
    }

    function Ww() {
      const {
        t: ww,
        selectedLanguage: dw
      } = (0, ow.I)();
      return (xw, sw) => ww(xw, {
        date: (0, ow.h)(dw.code, xw, sw, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Sw() {
      const {
        t: ww,
        selectedLanguage: dw
      } = (0, ow.I)();
      return xw => {
        const sw = "worldBuilder:publishSuspended";
        return ww(sw, {
          date: (0, ow.h)(dw.code, sw, xw, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8765: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Vw
    });
    var sw = xw(66),
      Kw = xw(122),
      ow = xw(156),
      vw = xw(456),
      Ow = xw(3889),
      Ww = xw(2168),
      Sw = xw(14),
      Cw = xw(2826),
      Hw = xw(2100),
      bw = xw(3292),
      mw = xw(1897),
      Dw = xw(2337),
      Yw = xw(1473),
      tw = xw(2125),
      Mw = xw(8698);

    function nw(ww, dw) {
      return {
        schematicId: ww.schematicId,
        name: ww.name,
        description: ww.description,
        gamePublished: dw,
        gameCategory: ww.gameCategory,
        defaultGamemode: ww.defaultGamemode,
        voidDeathHeight: ww.voidDeathHeight,
        disableKeepInventory: ww.disableKeepInventory,
        disableTpRequests: ww.disableTpRequests,
        disableLobbySpawn: ww.disableLobbySpawn,
        disableMobs: ww.disableMobs,
        disableSpawnProtection: ww.disableSpawnProtection,
        disableFallDamage: ww.disableFallDamage,
        worldBorder: ww.worldBorder,
        hideLobbyCode: ww.hideLobbyCode,
        enableSmpMarketplace: ww.enableSmpMarketplace,
        enableSurvivalGuns: ww.enableSurvivalGuns,
        enableSpawnReset: ww.enableSpawnReset,
        enableDayNight: ww.enableDayNight,
        persistWorld: ww.persistWorld,
        persistInventory: ww.persistInventory
      }
    }

    function Vw(ww) {
      var dw, xw;
      let {
        onNavigateAway: Vw,
        inSourceWorld: Iw = !1,
        canManage: Nw = !0,
        presetGameCategory: Pw = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: yw
      } = (0, Yw.b)(), Ew = (0, tw.useNavigatePreserveSearch)(), [fw, Jw] = (0, sw.useState)({
        ...ww,
        gameCategory: null !== Pw && void 0 !== Pw ? Pw : ww.gameCategory
      }), [pw, Tw] = (0, sw.useState)("Enter"), [Uw, iw] = (0, sw.useState)(void 0), [aw, Aw] = (0, sw.useState)(!1), jw = (0, sw.useRef)(nw(ww, ww.gamePublished)), hw = (0, sw.useRef)(void 0), qw = "Enter" === pw, uw = null !== (dw = null === (xw = (0, Mw.e)(Nw).eligibility) || void 0 === xw ? void 0 : xw.publishSuspendedUntil) && void 0 !== dw ? dw : null, rw = yw.playerHasRank("developer") || yw.playerHasRank("admin") || "Enter" === pw && !1 !== fw.schematicContainsSpawnBlock, lw = void 0 !== Uw && Uw !== hw.current || JSON.stringify(nw(fw, fw.gamePublished)) !== JSON.stringify(jw.current);

      function kw(ww, dw) {
        Jw((xw => ({
          ...xw,
          [ww]: dw
        })))
      }
      const Qw = (0, sw.useCallback)((ww => {
        hw.current = ww, iw(ww)
      }), []);

      function Rw() {
        return (0, Ww.q)((0, ow.z)(fw.schematicId), fw)
      }

      function zw(ww, dw) {
        Tw("Loading");
        const xw = nw(fw, ww),
          sw = Uw !== hw.current ? Uw : void 0;
        Hw.d.updateSchematic(yw, xw, sw, dw).then((dw => {
          let {
            customTexturePackKey: sw
          } = dw;
          Tw("Success"), kw("customTexturePackKey", sw), jw.current = xw, hw.current = void 0, iw(void 0), !ww || fw.gamePublished || Vw || Dw.f.showGamePublished(fw.name, Rw()), setTimeout((() => {
            kw("gamePublished", ww), Tw("Enter")
          }), 1e3)
        })).catch((ww => {
          if (ww instanceof vw.d && ww.errorMessageForUser === Ow.I && void 0 === dw) return Tw("Enter"), void Aw(!0);
          var xw;
          (console.error("Failed to save schematic:", ww), Tw("Error"), ww instanceof vw.d && ww.errorMessageForUser) && mw.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ww.errorMessageForUser,
            textOpts: {
              subtitle: null !== (xw = ww.errorMessageTranslationParams) && void 0 !== xw ? xw : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            Tw("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: fw,
        updateSchematicData: kw,
        setTexturePack: iw,
        initializeTexturePack: Qw,
        updateState: pw,
        formEnabled: qw,
        publishFormEnabled: rw,
        hasUnsavedChanges: lw,
        publishSuspendedUntil: uw,
        canEditSourceWorld: !Iw,
        saveSchematic: zw,
        unpublishSchematic: function() {
          mw.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((ww => {
            !0 === ww && zw(!1)
          }))
        },
        askingPublishingPolicy: aw,
        answerPublishingPolicy: function(ww) {
          Aw(!1), ww && zw(!0, Ow.M)
        },
        editSourceWorld: function() {
          Tw("Loading"), bw.c.getSourceWorld(fw.schematicId).then((ww => {
            Cw.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Sw.k)("other"), Ew((0, Kw.c)("classic", ww)), null === Vw || void 0 === Vw || Vw()
          })).catch((ww => {
            console.error("Failed to get source world:", ww), Tw("Error"), setTimeout((() => {
              Tw("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          Cw.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Ew(Rw()), null === Vw || void 0 === Vw || Vw()
        }
      }
    }
  },
  8686: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Ww
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(2470),
      Ow = xw(1446);

    function Ww(ww) {
      let {
        children: dw,
        className: xw,
        padDefaultFocus: Kw = !1,
        onScrolledToEnd: Ww
      } = ww;
      const Sw = (0, sw.useRef)(null),
        {
          after: Cw
        } = (0, vw.e)(Sw, "y");
      return (0, sw.useEffect)((() => {
        Cw || null === Ww || void 0 === Ww || Ww()
      }), [Cw, Ww]), (0, Ow.jsx)("div", {
        ref: Sw,
        className: ow()("ScrollToEndText", xw, {
          ScrollToEndTextMoreBelow: Cw
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": Kw || void 0,
        children: dw
      })
    }
  },
  8660: () => {}
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);