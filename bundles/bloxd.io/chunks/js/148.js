export const id = 148;
export const ids = [148];
export const modules = {
  8523: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Wh,
      e: () => oh,
      h: () => Th
    });
    var xh = Bh(1546),
      Vh = (Bh(8527), Bh(1467)),
      kh = Bh(1326),
      Oh = Bh.n(kh),
      vh = Bh(1815),
      Zh = (Bh(52), Bh(7290)),
      Rh = Bh(1835),
      nh = Bh(1364);

    function oh(hh) {
      let {
        children: bh,
        label: Bh,
        className: kh,
        circleInfoText: Zh,
        disabled: oh,
        onLabelClick: Wh
      } = hh;
      const {
        t: Th
      } = (0, Vh.D)(), Hh = (0, nh.jsxs)(xh.c, {
        level: 2,
        surface: "panel",
        className: Oh()("Label", {
          ClickableLabel: void 0 !== Wh
        }),
        "data-click-sound": void 0 === Wh || oh ? void 0 : "on",
        onClick: Wh,
        children: [Th(Bh), Zh && (0, nh.jsx)(Rh.b, {
          name: "circle-info"
        })]
      });
      return (0, nh.jsxs)("div", {
        className: Oh()("LabeledInput", {
          [kh]: kh,
          DisabledLabelInput: oh
        }),
        children: [Zh && (0, nh.jsx)(vh.f, {
          tooltipInner: (0, nh.jsx)("div", {
            className: "LabeledInputTooltip",
            children: Th(Zh)
          }),
          children: Hh
        }), !Zh && Hh, bh]
      })
    }

    function Wh(hh) {
      let {
        checked: bh,
        setChecked: Bh,
        disabled: Vh = !1,
        ariaLabel: kh
      } = hh;
      return (0, nh.jsx)(xh.c, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": Vh || void 0,
        onClick: hh => {
          Vh || Bh(!bh)
        },
        children: (0, nh.jsx)(Zh.c, {
          checked: bh,
          onChange: hh => {
            Bh(hh.target.checked)
          },
          disabled: Vh,
          ariaLabel: kh
        })
      })
    }

    function Th(hh) {
      let {
        checked: bh,
        setChecked: Bh,
        disabled: xh
      } = hh;
      return (0, nh.jsx)("div", {
        className: Oh()("SwitchContainer", {
          SwitchContainerDisabled: xh
        }),
        "data-click-sound": xh ? void 0 : "on",
        onClick: () => {
          xh || Bh(!bh)
        },
        children: (0, nh.jsx)(Zh.c, {
          checked: bh,
          onChange: hh => {
            Bh(hh.target.checked)
          },
          disabled: !!xh
        })
      })
    }
  },
  8530: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => nh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(8533),
      Oh = Bh(1467),
      vh = Bh(1546),
      Zh = Bh(1364);
    const Rh = [...kh.l, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function nh(hh) {
      const {
        disabled: bh,
        hideWrapper: Bh
      } = hh, {
        t: xh
      } = (0, Oh.D)(), Vh = (hh.advancedMode ? Rh.map((bh => [bh, hh.callbacks[bh]])) : kh.l.map((bh => [bh, hh.callbacks[bh]]))).map((hh => {
        let [Bh, xh] = hh;
        return (0, Zh.jsx)(oh, {
          plugin: Bh,
          callbacks: xh,
          disabled: bh
        }, Bh)
      }));
      return Bh ? (0, Zh.jsx)("div", {
        className: "PluginsGrid",
        children: Vh
      }) : (0, Zh.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, Zh.jsx)("div", {
          className: "SectionTitle",
          children: xh("worldBuilder:pluginsSection")
        }), (0, Zh.jsx)(vh.c, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: Vh
        })]
      })
    }

    function oh(hh) {
      let {
        plugin: bh,
        callbacks: {
          isEnabled: Bh,
          vI: xh
        },
        disabled: kh
      } = hh;
      const {
        t: Rh
      } = (0, Oh.D)(), nh = Bh();
      return (0, Zh.jsxs)(vh.c, {
        level: 2,
        className: Vh()("PluginCard", {
          PluginCardEnabled: nh,
          PluginCardDisabledForm: kh
        }),
        "data-pad-focusable": !0,
        "aria-disabled": kh || void 0,
        onClick: () => {
          kh || xh(!nh)
        },
        children: [(0, Zh.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, Zh.jsx)("img", {
            src: `/textures/games/classic/customGames/${bh}.png`,
            alt: bh
          })
        }), (0, Zh.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, Zh.jsx)("div", {
            className: "PluginCardTitle",
            children: Rh(Wh[bh])
          }), (0, Zh.jsx)("div", {
            className: "PluginCardDescription",
            children: Rh(Th[bh])
          })]
        }), (0, Zh.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: Rh(nh ? "general:on" : "general:off")
        })]
      })
    }
    const Wh = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      Th = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8552: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Rh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1467),
      Oh = Bh(1835),
      vh = Bh(1364);

    function Zh(hh) {
      let {
        textKey: bh,
        allowed: Bh
      } = hh;
      const {
        t: xh
      } = (0, kh.D)();
      return (0, vh.jsxs)("li", {
        className: Vh()("PolicyListItem", Bh ? "Allowed" : "NotAllowed"),
        children: [(0, vh.jsx)(Oh.b, {
          name: Bh ? "check" : "x"
        }), (0, vh.jsx)("span", {
          children: xh(bh)
        })]
      })
    }

    function Rh(hh) {
      let {
        allowed: bh,
        notAllowed: Bh
      } = hh;
      return (0, vh.jsxs)("ul", {
        className: "PolicyList",
        children: [bh.map((hh => (0, vh.jsx)(Zh, {
          textKey: hh,
          allowed: !0
        }, hh))), Bh.map((hh => (0, vh.jsx)(Zh, {
          textKey: hh,
          allowed: !1
        }, hh)))]
      })
    }
  },
  8545: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => fh,
      f: () => Xh
    });
    var xh = Bh(52),
      Vh = Bh(3755),
      kh = Bh(1467),
      Oh = Bh(8523),
      vh = Bh(1835),
      Zh = Bh(1806),
      Rh = Bh(1924),
      nh = Bh(8547),
      oh = Bh(8552),
      Wh = Bh(1364);
    const Th = Vh.F.map((hh => `worldBuilder:publishingPolicy_${hh}`)),
      Hh = Object.keys(Vh.I).map((hh => `worldBuilder:publishingPolicy_${hh}`));

    function th(hh) {
      let {
        onScrolledToEnd: bh
      } = hh;
      return (0, Wh.jsx)(nh.d, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: bh,
        children: (0, Wh.jsx)(oh.d, {
          allowed: Th,
          notAllowed: Hh
        })
      })
    }

    function fh(hh) {
      let {
        onAnswer: bh
      } = hh;
      const [Bh, Vh] = (0, xh.useState)(!1), [kh, vh] = (0, xh.useState)(!1), Rh = (0, xh.useCallback)((() => {
        vh(!0)
      }), []);
      return (0, Wh.jsxs)(Zh.h, {
        close: () => {
          bh(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !Bh,
          onClick: () => {
            bh(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            bh(!1)
          }
        },
        children: [(0, Wh.jsx)(th, {
          onScrolledToEnd: Rh
        }), (0, Wh.jsx)(Oh.e, {
          className: "PublishingPolicyAgree",
          label: kh ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !kh,
          onLabelClick: () => {
            Vh(!Bh)
          },
          children: (0, Wh.jsx)(Oh.d, {
            checked: Bh,
            setChecked: Vh,
            disabled: !kh
          })
        })]
      })
    }

    function Xh() {
      const {
        t: hh
      } = (0, kh.D)(), [bh, Bh] = (0, xh.useState)(!1);
      return (0, Wh.jsxs)(Wh.Fragment, {
        children: [(0, Wh.jsxs)(Rh._, {
          className: "PublishingPolicyLink",
          onClick: () => {
            Bh(!0)
          },
          children: [(0, Wh.jsx)(vh.b, {
            name: "shield-halved"
          }), " ", hh("worldBuilder:publishingPolicy")]
        }), bh && (0, Wh.jsx)(Zh.h, {
          close: () => {
            Bh(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, Wh.jsx)(th, {})
        })]
      })
    }
  },
  8516: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => th,
      c: () => fh,
      f: () => Kh
    });
    Bh(52);
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(429),
      Oh = Bh(8533),
      vh = Bh(747),
      Zh = Bh(8523),
      Rh = Bh(5858),
      nh = Bh(1835),
      oh = Bh(1467),
      Wh = Bh(8530),
      Th = Bh(1546),
      Hh = Bh(1364);

    function th(hh) {
      let {
        icon: bh,
        title: Bh,
        disabled: xh,
        children: kh
      } = hh;
      return (0, Hh.jsxs)(Th.c, {
        level: 3,
        surface: "control",
        className: Vh()("ManageCard", {
          ManageCardDisabled: xh
        }),
        children: [(0, Hh.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, Hh.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, Hh.jsx)(nh.b, {
              name: bh
            })
          }), (0, Hh.jsx)("div", {
            children: (0, Hh.jsx)("h2", {
              className: "ManageCardTitle",
              children: Bh
            })
          })]
        }), (0, Hh.jsxs)("div", {
          className: "ManageCardBody",
          children: [kh, xh && (0, Hh.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function fh(hh) {
      let {
        label: bh,
        caption: Bh,
        problem: xh,
        children: Vh
      } = hh;
      return (0, Hh.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== bh && (0, Hh.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: bh
        }), Vh, xh && (0, Hh.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: xh
        }), !xh && Bh && (0, Hh.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: Bh
        })]
      })
    }

    function Xh(hh) {
      let {
        label: bh,
        caption: Bh,
        disabled: xh,
        children: kh
      } = hh;
      return (0, Hh.jsxs)("div", {
        className: Vh()("ManageField", {
          ManageFieldDisabled: xh
        }),
        children: [(0, Hh.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, Hh.jsx)("div", {
            className: "ManageFieldLabel",
            children: bh
          }), (0, Hh.jsx)("div", {
            className: "ManageFieldCaption",
            children: Bh
          })]
        }), (0, Hh.jsx)("div", {
          className: "ManageFieldControl",
          children: kh
        })]
      })
    }

    function Kh(hh) {
      var bh, Bh;
      let {
        schematicData: xh,
        updateSchematicData: Vh,
        publishFormEnabled: nh,
        formEnabled: Th
      } = hh;
      const {
        t: fh
      } = (0, oh.D)(), Kh = !nh, mh = {
        tpRequests: {
          isEnabled: () => !xh.disableTpRequests,
          vI: hh => Vh("disableTpRequests", !hh)
        },
        spawnProtection: {
          isEnabled: () => !xh.disableSpawnProtection,
          vI: hh => Vh("disableSpawnProtection", !hh)
        },
        spawnReset: {
          isEnabled: () => !!xh.enableSpawnReset,
          vI: hh => Vh("enableSpawnReset", hh)
        },
        smpMarketplace: {
          isEnabled: () => !!xh.enableSmpMarketplace,
          vI: hh => Vh("enableSmpMarketplace", hh)
        },
        survivalGuns: {
          isEnabled: () => !!xh.enableSurvivalGuns,
          vI: hh => Vh("enableSurvivalGuns", hh)
        },
        fallDamage: {
          isEnabled: () => !xh.disableFallDamage,
          vI: hh => Vh("disableFallDamage", !hh)
        },
        dayNight: {
          isEnabled: () => !!xh.enableDayNight,
          vI: hh => Vh("enableDayNight", hh)
        }
      };
      return (0, Hh.jsxs)(Hh.Fragment, {
        children: [!1 === xh.schematicContainsSpawnBlock && (0, Hh.jsx)("div", {
          className: "ManageWarningBanner",
          children: fh("worldBuilder:mustContainSpawnBlock")
        }), (0, Hh.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, Hh.jsxs)(th, {
            icon: "globe",
            title: fh("worldBuilder:worldRulesSection"),
            disabled: !Th,
            children: [(0, Hh.jsx)(Xh, {
              label: fh("classic:defaultGamemode"),
              caption: fh("classic:defaultGamemodeDescription"),
              disabled: Kh,
              children: (0, Hh.jsx)(Rh.e, {
                controlClassName: "ManageDropdown",
                options: Oh.E.map((hh => ({
                  value: hh,
                  label: kh.A[hh]
                }))),
                value: xh.defaultGamemode,
                onChange: hh => Vh("defaultGamemode", hh.value)
              })
            }), (0, Hh.jsx)(Xh, {
              label: fh("classic:voidDeathHeight"),
              caption: fh("classic:voidDeathHeightDescription"),
              disabled: Kh,
              children: (0, Hh.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Hh.jsx)("input", {
                  type: "number",
                  max: vh.O,
                  value: null !== (bh = xh.voidDeathHeight) && void 0 !== bh ? bh : "",
                  onChange: hh => {
                    const bh = parseInt(hh.target.value);
                    Vh("voidDeathHeight", bh)
                  }
                }), (0, Hh.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: fh("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Hh.jsx)(Xh, {
              label: fh("classic:worldBorder"),
              caption: fh("classic:worldBorderDescription"),
              disabled: Kh,
              children: (0, Hh.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, Hh.jsx)("input", {
                  type: "number",
                  min: vh.V,
                  max: vh.R,
                  placeholder: fh("worldBuilder:noWorldBorderLimit"),
                  value: null !== (Bh = xh.worldBorder) && void 0 !== Bh ? Bh : "",
                  onChange: hh => {
                    const bh = parseInt(hh.target.value);
                    Vh("worldBorder", isNaN(bh) ? null : bh)
                  }
                }), (0, Hh.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: fh("worldBuilder:blocksUnit")
                })]
              })
            }), (0, Hh.jsx)(Xh, {
              label: fh("classic:disableMobs"),
              caption: fh("classic:disableMobsDescription"),
              disabled: Kh,
              children: (0, Hh.jsx)(Zh.h, {
                checked: xh.disableMobs,
                setChecked: hh => Vh("disableMobs", hh),
                disabled: Kh
              })
            })]
          }), (0, Hh.jsxs)(th, {
            icon: "user-group",
            title: fh("worldBuilder:playerAndLobbySection"),
            disabled: !Th,
            children: [(0, Hh.jsx)(Xh, {
              label: fh("classic:disableKeepInventory"),
              caption: fh("classic:disableKeepInventoryDescription"),
              disabled: Kh,
              children: (0, Hh.jsx)(Zh.h, {
                checked: xh.disableKeepInventory,
                setChecked: hh => Vh("disableKeepInventory", hh),
                disabled: Kh
              })
            }), (0, Hh.jsx)(Xh, {
              label: fh("classic:persistInventory"),
              caption: fh("classic:persistInventoryDescription"),
              disabled: Kh,
              children: (0, Hh.jsx)(Rh.e, {
                controlClassName: "ManageDropdown",
                options: Oh.p.map((hh => ({
                  value: hh,
                  label: kh.h[hh]
                }))),
                value: xh.persistInventory,
                onChange: hh => Vh("persistInventory", hh.value)
              })
            }), (0, Hh.jsx)(Xh, {
              label: fh("classic:persistWorld"),
              caption: fh("classic:persistWorldDescription"),
              disabled: Kh,
              children: (0, Hh.jsx)(Zh.h, {
                checked: xh.persistWorld,
                setChecked: hh => Vh("persistWorld", hh),
                disabled: Kh
              })
            }), (0, Hh.jsx)(Xh, {
              label: fh("classic:disableLobbySpawn"),
              caption: fh("classic:disableLobbySpawnDescription"),
              disabled: Kh,
              children: (0, Hh.jsx)(Zh.h, {
                checked: xh.disableLobbySpawn,
                setChecked: hh => Vh("disableLobbySpawn", hh),
                disabled: Kh
              })
            }), (0, Hh.jsx)(Xh, {
              label: fh("classic:hideLobbyCode"),
              caption: fh("classic:hideLobbyCodeDescription"),
              disabled: Kh,
              children: (0, Hh.jsx)(Zh.h, {
                checked: xh.hideLobbyCode,
                setChecked: hh => Vh("hideLobbyCode", hh),
                disabled: Kh
              })
            })]
          })]
        }), (0, Hh.jsx)(th, {
          icon: "layer-group",
          title: fh("worldBuilder:pluginsSection"),
          disabled: !Th,
          children: (0, Hh.jsx)(Wh.b, {
            callbacks: mh,
            disabled: Kh,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8513: (hh, bh, Bh) => {
    Bh.d(bh, {
      g: () => fb,
      e: () => tb,
      f: () => Hb,
      j: () => Xb
    });
    var xh = Bh(52),
      Vh = Bh(1804),
      kh = Bh(1924),
      Oh = Bh(2240),
      vh = Bh(1467),
      Zh = Bh(1937),
      Rh = Bh(1815),
      nh = Bh(1835),
      oh = Bh(734),
      Wh = Bh(8516),
      Th = Bh(8536),
      Hh = Bh(1326),
      th = Bh.n(Hh),
      fh = Bh(2050),
      Xh = Bh(1965),
      Kh = Bh(3026),
      mh = Bh(1388),
      wh = Bh(8484),
      lh = Bh(8563),
      Ch = Bh(7290),
      ih = Bh(1931),
      Yh = Bh(8557),
      Qh = Bh(8552),
      Lh = Bh(1569),
      ph = Bh(2419),
      dh = Bh(395),
      Ih = Bh(2192);
    const Jh = 2048,
      Sh = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      ah = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class Nh extends Error {}
    class gh extends Error {}
    class Fh extends Error {}
    var sh = Bh(1364);
    const qh = 50,
      zh = .3;

    function ch(hh, bh) {
      const Bh = document.createElement("canvas"),
        {
          width: xh,
          height: Vh
        } = function(hh, bh) {
          const Bh = Math.min(1, Jh / Math.max(hh, bh));
          return {
            width: Math.max(1, Math.round(hh * Bh)),
            height: Math.max(1, Math.round(bh * Bh))
          }
        }(hh.naturalWidth, hh.naturalHeight);
      Bh.width = xh, Bh.height = Vh;
      const kh = Bh.getContext("2d");
      if (!kh) throw new Error(`No 2d context for a ${xh}x${Vh} canvas`);
      kh.imageSmoothingQuality = "high", kh.drawImage(hh, 0, 0, xh, Vh);
      let Oh = .92,
        vh = Bh.toDataURL("image/jpeg", Oh);
      for (; .75 * vh.length > bh && Oh > .05;) Oh -= .05, vh = Bh.toDataURL("image/jpeg", Oh);
      if (!vh.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${xh}x${Vh} canvas`);
      return {
        dataUrl: vh,
        finalQuality: Oh
      }
    }
    async function Dh(hh) {
      const bh = await
      function(hh) {
        return new Promise(((bh, Bh) => {
          const xh = new FileReader;
          xh.onload = () => bh(xh.result), xh.onerror = () => {
            var hh;
            return Bh(null !== (hh = xh.error) && void 0 !== hh ? hh : new Error("Couldn't read the file"))
          }, xh.readAsDataURL(hh)
        }))
      }(hh), Bh = await
      function(hh) {
        return new Promise(((bh, Bh) => {
          const xh = new Image;
          xh.onload = () => bh(xh), xh.onerror = () => Bh(new Fh("Failed to load image")), xh.src = hh
        }))
      }(bh);
      if (0 === Bh.naturalWidth || 0 === Bh.naturalHeight) throw new Fh(`Image has no size (${Bh.naturalWidth}x${Bh.naturalHeight})`);
      if (Bh.naturalHeight > Bh.naturalWidth) throw new Nh;
      const xh = 1024 * qh,
        {
          dataUrl: Vh,
          finalQuality: kh
        } = ch(Bh, xh);
      if (Math.ceil(.75 * Vh.length) > xh) throw new gh;
      return {
        base64Jpg: Vh,
        heavilyCompressed: kh < zh
      }
    }

    function jh(hh) {
      var bh;
      let {
        schematicId: Bh,
        hasReadUploadPolicy: Vh,
        onPolicyValidationError: Zh,
        onThumbnailReady: Rh
      } = hh;
      const {
        t: Wh
      } = (0, vh.D)(), [Th, Hh] = (0, xh.useState)(null), [fh, Xh] = (0, xh.useState)(""), [Kh, mh] = (0, xh.useState)(""), [wh, ih] = (0, xh.useState)(!0), [Yh, Qh] = (0, xh.useState)(!1), Lh = (0, xh.useRef)(!1), [Jh, qh] = (0, xh.useState)(null), [zh, ch] = (0, xh.useState)(!1), [jh, eh] = (0, xh.useState)(!1), Gh = (0, xh.useRef)(0), yh = hh => (qh(null), ch(!1), Hh(null), Xh(hh), ++Gh.current), {
        getRootProps: Ph,
        getInputProps: rh,
        isDragActive: Uh
      } = (0, lh.b)({
        accept: {
          "image/*": Sh
        },
        multiple: !1,
        onDropRejected: hh => {
          hh.some((hh => hh.errors.some((hh => "file-invalid-type" === hh.code)))) && (yh(""), qh(Wh("feedback:fileTypeImages")))
        },
        onDrop: async hh => {
          if (0 === hh.length) return;
          const bh = hh[0],
            Bh = yh(bh.name);
          try {
            const hh = await Dh(bh);
            if (Bh !== Gh.current) return;
            Hh(hh), ch(hh.heavilyCompressed)
          } catch (xh) {
            if (Bh !== Gh.current) return;
            const hh = function(hh, bh) {
              if (hh instanceof Nh) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (hh instanceof gh) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (hh instanceof Fh) {
                const hh = bh.name.toLowerCase();
                return ah.has(bh.type) || Sh.some((bh => hh.endsWith(bh))) ? {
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
            }(xh, bh);
            null !== hh.reportCode && (0, ph.reportClientError)("uncaught", xh, hh.reportCode), qh(Wh(hh.key, hh.params))
          }
        },
        useFsAccessApi: !1
      }), Ah = fh.length <= 30 ? fh : `${fh.slice(0,27)}...`, Mh = null !== (bh = null === Th || void 0 === Th ? void 0 : Th.base64Jpg) && void 0 !== bh ? bh : null, Eh = Kh.trim(), uh = Eh.length >= oh.h && Eh.length <= oh.g, hb = jh && !Th && !Jh, bb = jh && !uh;
      return (0, sh.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, sh.jsxs)("div", {
          ...Ph({
            className: th()("ThumbnailUploadDropzone", {
              ActiveDrag: Uh,
              ValidationError: hb
            })
          }),
          children: [(0, sh.jsx)("input", {
            ...rh()
          }), !Uh && Mh ? (0, sh.jsxs)(sh.Fragment, {
            children: [(0, sh.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, sh.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, sh.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, sh.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, sh.jsx)("img", {
                    src: Mh,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, sh.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, sh.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, sh.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, sh.jsx)("img", {
                    src: Mh,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, sh.jsxs)("div", {
              children: [(0, sh.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: Ah
              }), (0, sh.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: Wh("thumbnail:preview")
              })]
            })]
          }) : (0, sh.jsxs)(sh.Fragment, {
            children: [(0, sh.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, sh.jsx)(nh.b, {
                name: "image"
              })
            }), (0, sh.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: Wh("thumbnail:dragImageHere")
            })]
          })]
        }), hb && (0, sh.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Wh("thumbnail:imageRequired")
        }), (0, sh.jsx)(Oh.b, {
          className: th()("ThumbnailUploadNameInput", {
            ValidationError: bb
          }),
          placeholderText: Wh("thumbnail:thumbnailName"),
          defaultValue: Kh,
          onValueChange: hh => {
            mh(hh)
          },
          maxLength: oh.g
        }), bb && (0, sh.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Wh("thumbnail:nameRequired", {
            min: oh.h,
            max: oh.g
          })
        }), (0, sh.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, sh.jsx)(Ch.c, {
            checked: wh,
            onChange: hh => {
              ih(hh.target.checked)
            }
          }), Wh("thumbnail:setAsThumbnailOnceApproved")]
        }), zh && (0, sh.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: Wh("thumbnail:heavyCompressionWarning")
        }), Jh && (0, sh.jsx)("div", {
          className: "ThumbnailUploadError",
          children: Jh
        }), (0, sh.jsx)(kh.l, {
          disabled: Yh,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (eh(!0), !Lh.current && Th && uh && Vh) {
              Lh.current = !0, Qh(!0), qh(null);
              try {
                await Rh(Th.base64Jpg, Eh, wh ? Bh : null)
              } catch (hh) {
                const bh = function(hh) {
                  var bh;
                  if (hh instanceof dh.d && hh.errorMessageForUser) return {
                    key: hh.errorMessageForUser,
                    params: null !== (bh = hh.errorMessageTranslationParams) && void 0 !== bh ? bh : void 0,
                    reportCode: null
                  };
                  const Bh = `thumbnail_upload_${(0,Ih.g)(hh)}`;
                  return hh instanceof dh.d && 429 === hh.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: Bh
                  } : (0, Ih.b)(hh) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: Bh
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: Bh
                  }
                }(hh);
                null !== bh.reportCode && (0, ph.reportClientError)("uncaught", hh, bh.reportCode), qh(Wh(bh.key, bh.params))
              } finally {
                Lh.current = !1, Qh(!1)
              }
            } else Vh || Zh()
          },
          children: Wh(Yh ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const eh = 2e3;

    function Gh(hh) {
      let {
        schematicId: bh,
        ownedThumbnailCount: Bh,
        onClose: Vh,
        onThumbnailReady: kh
      } = hh;
      const {
        t: Oh
      } = (0, vh.D)(), {
        userContext: Rh
      } = (0, mh.e)(), [Wh, Th] = (0, xh.useState)(!1), [Hh, fh] = (0, xh.useState)(!1), [Xh, Kh] = (0, xh.useState)(!1), wh = (0, xh.useRef)(), {
        loading: lh,
        eligibility: ph
      } = (0, Yh.c)(), dh = (0, Yh.g)();
      (0, xh.useEffect)((() => () => {
        clearTimeout(wh.current)
      }), []);
      const Ih = [];
      Rh.isLoggedIn() || Ih.push(Oh("thumbnail:mustBeLoggedInToUpload")), Bh >= oh.K && Ih.push(Oh("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: oh.K
      }));
      const Jh = null === ph || void 0 === ph ? void 0 : ph.thumbnailUploadWait;
      if (Jh && Ih.push(dh("accountAge" === Jh.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", Jh.until)), !Wh && Ih.length > 0) return (0, sh.jsxs)(sh.Fragment, {
        children: [(0, sh.jsx)(Lh.e, {
          role: "heading",
          "aria-level": 1,
          children: Oh("thumbnail:cannotUploadThumbnail")
        }), (0, sh.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: Ih.map((hh => (0, sh.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, sh.jsx)(nh.b, {
              name: "triangle-exclamation"
            }), (0, sh.jsx)("span", {
              children: hh
            })]
          }, hh)))
        })]
      });
      if (lh) return (0, sh.jsxs)(sh.Fragment, {
        children: [(0, sh.jsx)(Lh.e, {
          role: "heading",
          "aria-level": 1,
          children: Oh("thumbnail:uploadThumbnail")
        }), (0, sh.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, sh.jsx)(Zh.c, {})
        })]
      });
      return (0, sh.jsxs)(sh.Fragment, {
        children: [(0, sh.jsx)(Lh.e, {
          role: "heading",
          "aria-level": 1,
          children: Oh("thumbnail:uploadThumbnail")
        }), (0, sh.jsxs)("div", {
          className: th()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: Wh
          }),
          children: [Wh && (0, sh.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, sh.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, sh.jsx)(nh.b, {
                name: "check"
              }), (0, sh.jsx)(ih.d, {})]
            }), (0, sh.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: Oh("thumbnail:thumbnailUploaded")
            })]
          }), (0, sh.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, sh.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, sh.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: Oh("thumbnail:chooseImage", {
                  maxSizeKb: qh
                })
              }), (0, sh.jsx)(jh, {
                schematicId: bh,
                hasReadUploadPolicy: Hh,
                onPolicyValidationError: () => {
                  Kh(!0)
                },
                onThumbnailReady: async (hh, bh, Bh) => {
                  await kh(hh, bh, Bh), Th(!0), wh.current = setTimeout(Vh, eh)
                }
              })]
            }), (0, sh.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, sh.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: Oh("thumbnail:uploadPolicy")
              }), (0, sh.jsx)(Qh.d, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, sh.jsxs)("label", {
                className: th()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: Xh && !Hh
                }),
                children: [(0, sh.jsx)(Ch.c, {
                  checked: Hh,
                  onChange: hh => {
                    fh(hh.target.checked)
                  }
                }), Oh("thumbnail:agreeToUploadPolicy")]
              }), Xh && !Hh && (0, sh.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: Oh("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var yh = Bh(1546);

    function Ph(hh) {
      let {
        imageUrl: bh,
        thumbnailName: Bh,
        onClose: xh
      } = hh;
      const {
        t: Vh
      } = (0, vh.D)();
      return (0, sh.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, sh.jsx)(Lh.e, {
          children: Vh("thumbnail:deleteThumbnail")
        }), (0, sh.jsxs)(yh.c, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== bh && (0, sh.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: bh,
            alt: Bh
          }), (0, sh.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: Bh
          })]
        }), (0, sh.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: Vh("thumbnail:deleteThumbnailConfirmation")
        }), (0, sh.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, sh.jsxs)(kh.R, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => xh(!0),
            children: [(0, sh.jsx)(nh.b, {
              name: "trash-can"
            }), " ", Vh("general:delete")]
          }), (0, sh.jsx)(kh.f, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => xh(!1),
            children: Vh("general:cancel")
          })]
        })]
      })
    }
    var rh = Bh(119);
    const Uh = ["thumbnail:policyFollowGuidelines"],
      Ah = {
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
          policyRows: Uh,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: Uh,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: Uh,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function Mh(hh) {
      let {
        rejectedThumbnails: bh,
        isAcknowledging: Bh,
        onAcknowledge: xh
      } = hh;
      const {
        t: Vh
      } = (0, vh.D)();
      return (0, sh.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, sh.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: Vh("thumbnail:rejectedByModerators")
        }), bh.map((hh => (0, sh.jsx)(Eh, {
          rejected: hh
        }, hh.thumbnail.id))), (0, sh.jsx)(kh.l, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: xh,
          disabled: Bh,
          children: Bh ? (0, sh.jsx)(Zh.c, {}) : Vh("thumbnail:gotIt")
        })]
      })
    }

    function Eh(hh) {
      var bh;
      let {
        rejected: {
          thumbnail: Bh,
          rejection: xh
        }
      } = hh;
      const {
        t: Vh
      } = (0, vh.D)(), kh = null !== (bh = (0, rh.c)(Ah, xh.policyId)) && void 0 !== bh ? bh : Ah["custom-game-bad-thumbnail"], Oh = new Date(xh.at).toLocaleDateString();
      return (0, sh.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, sh.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== Bh.preview && (0, sh.jsx)("img", {
            src: Bh.preview,
            alt: Bh.name
          }), null === Bh.preview && (0, sh.jsx)(nh.b, {
            name: "image-slash"
          })]
        }), (0, sh.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, sh.jsx)("div", {
            className: "RejectedThumbnailName",
            children: Bh.name
          }), (0, sh.jsx)("div", {
            children: null !== xh.gameName ? Vh("thumbnail:rejectedGameAndDate", {
              game: xh.gameName,
              date: Oh
            }) : Oh
          }), null !== xh.reason && (0, sh.jsx)("div", {
            children: Vh("creatorModeration:moderatorNote", {
              reason: xh.reason
            })
          }), kh.policyRows.length > 0 && (0, sh.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: kh.policyRows.map((hh => (0, sh.jsxs)("li", {
              children: [(0, sh.jsx)(nh.b, {
                name: "x"
              }), (0, sh.jsx)("span", {
                children: Vh(hh)
              })]
            }, hh)))
          }), (0, sh.jsxs)("div", {
            children: [null !== kh.example && null === xh.reason && `${Vh(kh.example)} `, Vh(kh.fix)]
          })]
        })]
      })
    }
    var uh = Bh(1473);

    function hb(hh) {
      return null !== hh.preview ? hh.preview : hh.approved ? `${uh.clientSideServerUrls.s3Url}/${(0,fh.g)(hh.id)}` : null
    }

    function bb(hh) {
      return null !== hh.pendingKey ? {
        pendingKey: hh.pendingKey
      } : {
        thumbnailId: hh.id
      }
    }

    function Bb(hh) {
      var bh, Bh;
      let {
        schematicData: Oh,
        updateSchematicData: Rh,
        publishFormEnabled: oh,
        onClose: Wh
      } = hh;
      const {
        t: Th
      } = (0, vh.D)(), {
        userContext: Hh,
        isUserContextUpdating: fh
      } = (0, mh.e)(), lh = (0, Kh.b)(), [Ch, ih] = (0, xh.useState)([]), [Yh, Qh] = (0, xh.useState)([]), [Lh, ph] = (0, xh.useState)(!0), [dh, Ih] = (0, xh.useState)(!1), [Jh, Sh] = (0, xh.useState)(null !== (bh = Oh.customThumbnailId) && void 0 !== bh ? bh : null), [ah, Nh] = (0, xh.useState)(null), gh = (0, xh.useRef)(null !== (Bh = Oh.customThumbnailId) && void 0 !== Bh ? Bh : null), Fh = (0, xh.useRef)(0), qh = (0, xh.useRef)(null), zh = (0, xh.useRef)(null), ch = (0, xh.useRef)(null), Dh = (0, xh.useRef)(!1);

      function jh(hh, bh) {
        ch.current && (clearTimeout(ch.current), ch.current = null), Nh(hh), null !== hh && bh && (ch.current = setTimeout((() => {
          Nh(null), ch.current = null
        }), 5e3))
      }(0, xh.useEffect)((() => () => {
        clearTimeout(zh.current), clearTimeout(ch.current)
      }), []);
      const eh = (0, xh.useCallback)((() => {
        ph(!0), Xh.c.getOwnedThumbnails(Hh).then((hh => {
          const bh = [],
            Bh = [];
          for (const xh of hh.thumbnails) xh.rejection ? bh.push({
            thumbnail: xh,
            rejection: xh.rejection
          }) : Bh.push(xh);
          bh.sort(((hh, bh) => bh.rejection.at - hh.rejection.at)), Bh.sort(((hh, bh) => {
            const Bh = hh.approved ? 1 : 0,
              xh = (bh.approved ? 1 : 0) - Bh;
            return 0 !== xh ? xh : bh.lastUpdatedAt - hh.lastUpdatedAt
          })), Qh(bh), ih(Bh)
        })).catch((hh => {
          console.error("Failed to fetch thumbnails:", hh)
        })).finally((() => {
          ph(!1)
        }))
      }), [Hh]);
      async function rh(hh, bh, Bh) {
        return Xh.c.uploadSchematicThumbnail(Hh, hh, bh, Bh).then((() => {
          jh({
            text: Th("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), eh()
        }))
      }

      function Uh() {
        Fh.current = Date.now(), zh.current = null;
        const hh = qh.current;
        qh.current = null, jh({
          text: Th("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), Xh.c.setSchematicThumbnail(Hh, Oh.schematicId, hh).then((() => {
          lh.current && (jh({
            text: Th("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), gh.current = hh, Rh("customThumbnailId", hh), Rh("customThumbnailBlurhash", void 0), Rh("customThumbnailVariants", void 0))
        })).catch((hh => {
          lh.current && (jh({
            text: hh.errorMessageForUser ? Th(hh.errorMessageForUser, hh.errorMessageTranslationParams) : Th("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), Sh(gh.current))
        }))
      }

      function Ah(hh) {
        Sh(hh), qh.current = hh;
        const bh = Date.now() - Fh.current;
        bh >= 1e3 ? Uh() : (jh({
          text: Th("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), zh.current || (zh.current = setTimeout((() => {
          Uh()
        }), 1e3 - bh)))
      }
      return (0, xh.useEffect)((() => {
        !1 === fh && eh()
      }), [fh, eh]), (0, sh.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, sh.jsxs)("div", {
          className: "SectionTitle",
          children: [Th("thumbnail:gameThumbnail"), ah && (0, sh.jsx)("span", {
            className: th()("ThumbnailActionMsg", `ThumbnailActionMsg--${ah.type}`),
            children: ah.text
          })]
        }), (0, sh.jsxs)(yh.c, {
          level: 2,
          className: "SectionBody",
          children: [Yh.length > 0 && (0, sh.jsx)(Mh, {
            rejectedThumbnails: Yh,
            isAcknowledging: dh,
            onAcknowledge: async function() {
              Ih(!0);
              const hh = await Promise.allSettled(Yh.map((hh => {
                let {
                  thumbnail: bh
                } = hh;
                return Xh.c.deleteSchematicThumbnail(Hh, bb(bh))
              })));
              if (!lh.current) return;
              Ih(!1);
              const bh = hh.filter((hh => "rejected" === hh.status));
              bh.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", bh), jh({
                text: Th("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), eh()
            }
          }), (0, sh.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, sh.jsxs)(yh.c, {
              level: 3,
              surface: "raised",
              className: th()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === Jh
              }),
              "data-click-sound": "on",
              onClick: () => Ah(null),
              children: [(0, sh.jsx)(wh.c, {
                game: {
                  schematicId: Oh.schematicId,
                  imageBlurhash: Oh.imageBlurhash
                }
              }), (0, sh.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: Th("general:default")
              })]
            }), Lh && (0, sh.jsx)(Zh.c, {}), Ch.map((hh => {
              var bh;
              const Bh = hb(hh);
              return (0, sh.jsxs)(yh.c, {
                level: 3,
                surface: "raised",
                className: th()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: hh.approved && Jh === hh.id,
                  ThumbnailGridItemPending: !hh.approved
                }),
                "data-click-sound": hh.approved ? "on" : void 0,
                onClick: () => {
                  hh.approved && Ah(hh.id)
                },
                children: [null !== Bh && (0, sh.jsx)("img", {
                  src: Bh,
                  alt: hh.name
                }), (0, sh.jsx)(kh.R, {
                  className: "ThumbnailDeleteButton",
                  onClick: bh => async function(hh, bh) {
                    hh.stopPropagation();
                    const Bh = await Vh.NotificationProvider.showCustomPopup({
                        body: hh => (0, sh.jsx)(Ph, {
                          imageUrl: hb(bh),
                          thumbnailName: bh.name,
                          onClose: bh => {
                            bh && (Dh.current = !0), hh()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: Wh
                      }).getResult(),
                      xh = Dh.current;
                    Dh.current = !1, xh && !0 === Bh && (lh.current && jh({
                      text: Th("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), Xh.c.deleteSchematicThumbnail(Hh, bb(bh)).then((() => {
                      lh.current && (jh({
                        text: Th("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== bh.id && gh.current === bh.id && Ah(null), eh())
                    })).catch((hh => {
                      lh.current && jh({
                        text: hh.errorMessageForUser ? Th(hh.errorMessageForUser, hh.errorMessageTranslationParams) : Th("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(bh, hh),
                  children: (0, sh.jsx)(nh.b, {
                    name: "trash-can"
                  })
                }), hh.approved && (0, sh.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: hh.name
                }), !hh.approved && (0, sh.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, sh.jsx)(nh.b, {
                    name: "hourglass-clock"
                  })
                }), !hh.approved && (0, sh.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [hh.name, (0, sh.jsx)("br", {}), Th("thumbnail:pendingApproval")]
                })]
              }, null !== (bh = hh.id) && void 0 !== bh ? bh : hh.pendingKey)
            })), (0, sh.jsxs)("div", {
              className: th()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !oh
              }),
              "data-click-sound": oh ? "on" : void 0,
              onClick: () => {
                oh && function(hh) {
                  let {
                    schematicId: bh,
                    ownedThumbnailCount: Bh,
                    onThumbnailReady: xh,
                    onClose: kh
                  } = hh;
                  Vh.NotificationProvider.showCustomPopup({
                    body: hh => (0, sh.jsx)(Gh, {
                      schematicId: bh,
                      ownedThumbnailCount: Bh,
                      onClose: hh,
                      onThumbnailReady: xh
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: kh,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: Oh.schematicId,
                  ownedThumbnailCount: Ch.length,
                  onThumbnailReady: rh,
                  onClose: Wh
                })
              },
              children: [(0, sh.jsx)(nh.b, {
                name: "plus"
              }), (0, sh.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: Th("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var xb = Bh(3065),
      Vb = Bh(8588),
      kb = Bh(8594),
      Ob = Bh(8599);

    function vb(hh) {
      let {
        schematicData: bh,
        setTexturePack: Bh,
        initializeTexturePack: Vh,
        publishFormEnabled: kh
      } = hh;
      const {
        t: Oh
      } = (0, vh.D)(), [Zh, Rh] = (0, xh.useState)(null), [nh, oh] = (0, xh.useState)(null), [Wh, Th] = (0, xh.useState)(!1), Hh = (0, Kh.b)(), fh = kh && !Wh, Xh = bh.customTexturePackKey;

      function mh(hh) {
        var bh;
        Rh(hh.metaData.id), oh(null !== (bh = hh.metaData.fromFolderName) && void 0 !== bh ? bh : null), (hh.metaData.id !== xb.n.CUSTOM || hh.metaData.fromFolderName) && Bh(hh)
      }
      return (0, xh.useEffect)((() => {
        Xh && (Th(!0), (0, Vb.b)(Xh).then((hh => {
          var bh;
          Hh.current && (hh ? (Rh(hh.metaData.id), oh(null !== (bh = hh.metaData.fromFolderName) && void 0 !== bh ? bh : null), Vh(hh)) : console.error(`No texture pack at ${Xh}`))
        })).catch((hh => {
          console.error("Error fetching texture pack: ", hh)
        })).finally((() => {
          Th(!1)
        })))
      }), [Xh, Vh, Hh]), (0, sh.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, sh.jsx)("div", {
          className: "SectionTitle",
          children: Oh("customTexturePack:customTexturePack")
        }), (0, sh.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, sh.jsx)(yh.c, {
            level: 3,
            className: th()("TexturePack", {
              Selected: null === Zh && !Wh,
              Disabled: !fh
            }),
            "data-click-sound": fh ? "on" : void 0,
            onClick: () => {
              fh && (Rh(null), Bh(null), oh(null))
            },
            children: (0, sh.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(xb.n).map((hh => (0, sh.jsx)(kb.g, {
            id: hh,
            isSelected: hh === Zh,
            setSelected: mh,
            disabled: !fh
          }, hh)))]
        }), Zh === xb.n.CUSTOM && (0, sh.jsx)(Ob.e, {
          folderName: nh,
          onTexturePackUpdated: mh,
          disabled: !fh,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var Zb = Bh(8638),
      Rb = Bh(429),
      nb = Bh(8523),
      ob = Bh(5858);

    function Wb(hh) {
      var bh;
      let {
        gameCategory: Bh,
        setGameCategory: xh,
        disabled: Vh
      } = hh;
      const Oh = null !== (bh = (0, Rb.Ib)(Bh)) && void 0 !== bh ? bh : "other";
      return (0, sh.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, sh.jsx)(nb.e, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: Vh,
          children: (0, sh.jsx)(ob.e, {
            options: Rb.rb.map((hh => ({
              value: hh,
              label: Rb.pb[hh]
            }))),
            value: Oh,
            onChange: hh => {
              hh.value !== Oh && xh(Rb.jb[hh.value][0])
            }
          })
        }), (0, sh.jsx)(nb.e, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: Vh,
          children: (0, sh.jsx)(yh.c, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: Rb.jb[Oh].map((hh => (0, sh.jsx)(kh._, {
              active: hh === Bh,
              onClick: () => {
                xh(hh)
              },
              children: (0, Rb.Eb)(hh)
            }, hh)))
          })
        })]
      })
    }
    var Tb = Bh(8545);

    function Hb(hh) {
      let {
        editor: bh,
        onClose: Bh
      } = hh;
      const {
        t: xh
      } = (0, vh.D)(), {
        schematicData: Vh,
        updateSchematicData: kh,
        publishFormEnabled: Zh,
        formEnabled: Rh
      } = bh;
      return (0, sh.jsxs)(sh.Fragment, {
        children: [(0, sh.jsxs)(Wh.b, {
          icon: "pen-to-square",
          title: xh("worldBuilder:basicsSection"),
          disabled: !Rh,
          children: [(0, sh.jsx)(Wh.c, {
            label: xh("general:name"),
            caption: xh("worldBuilder:schematicNameTagsHint"),
            children: (0, sh.jsx)(Oh.b, {
              className: "SchematicPageName",
              defaultValue: Vh.name,
              onValueChange: hh => kh("name", hh),
              placeholderText: xh("worldBuilder:schematicNamePlaceholder"),
              maxLength: oh.W
            })
          }), (0, sh.jsx)(Wh.c, {
            label: xh("general:description"),
            children: (0, sh.jsx)(Oh.b, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: Vh.description,
              onValueChange: hh => kh("description", hh),
              placeholderText: xh("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: oh.V
            })
          }), (0, sh.jsx)(Wb, {
            gameCategory: Vh.gameCategory,
            setGameCategory: hh => kh("gameCategory", hh),
            disabled: !Zh
          }), !0 === Vh.gamePublished && (0, sh.jsx)(Bb, {
            schematicData: Vh,
            updateSchematicData: kh,
            publishFormEnabled: Zh,
            onClose: function() {
              null === Bh || void 0 === Bh || Bh()
            }
          }), (0, sh.jsx)(Tb.f, {})]
        }), (0, sh.jsx)(Wh.f, {
          schematicData: Vh,
          updateSchematicData: kh,
          publishFormEnabled: Zh,
          formEnabled: Rh
        }), !0 === Vh.gamePublished && (0, sh.jsx)(Wh.b, {
          icon: "palette",
          title: xh("worldBuilder:texturePackSection"),
          disabled: !Rh,
          children: (0, sh.jsx)(vb, {
            schematicData: Vh,
            setTexturePack: bh.setTexturePack,
            initializeTexturePack: bh.initializeTexturePack,
            publishFormEnabled: Zh
          })
        })]
      })
    }

    function tb(hh) {
      let {
        editor: bh
      } = hh;
      const {
        t: Bh
      } = (0, vh.D)(), {
        schematicData: xh,
        formEnabled: Vh,
        hasUnsavedChanges: Oh,
        publishSuspendedUntil: oh
      } = bh, Wh = (0, Yh.j)(), Th = !0 === xh.gamePublished ? oh : null, Hh = Vh && Oh && null === Th;
      return (0, sh.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== Th && (0, sh.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: Wh(Th)
        }), Vh && Oh && null === Th && (0, sh.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, sh.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), Bh("worldBuilder:unsavedChanges")]
        }), (0, sh.jsx)(Rh.f, {
          tooltipInner: (0, sh.jsx)("div", {
            className: "SaveButtonTooltip",
            children: Bh(Vh && !Oh ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, sh.jsxs)(kh.c, {
            className: "SaveChangesButton",
            onClick: () => bh.saveSchematic(xh.gamePublished),
            disabled: !Hh,
            children: [(0, sh.jsxs)("span", {
              className: Vh ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, sh.jsx)(nh.b, {
                name: "wrench"
              }), " ", Bh("worldBuilder:saveChanges")]
            }), !Vh && (0, sh.jsx)(Zh.c, {})]
          })
        })]
      })
    }

    function fb(hh) {
      let {
        schematic: bh,
        onSchematicUpdate: Bh,
        onClose: Vh,
        inSourceWorld: Oh,
        presetGameCategory: Zh
      } = hh;
      const {
        t: Rh
      } = (0, vh.D)();

      function nh() {
        null === Vh || void 0 === Vh || Vh()
      }
      const oh = (0, Zb.d)(bh, {
        onNavigateAway: nh,
        inSourceWorld: Oh,
        presetGameCategory: Zh
      });
      return (0, xh.useEffect)((() => {
        null === Bh || void 0 === Bh || Bh(oh.schematicData)
      }), [oh.schematicData, Bh]), (0, sh.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, sh.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, sh.jsx)(kh.b, {
            onClick: nh,
            children: Rh("worldBuilder:back")
          }), (0, sh.jsx)(Wh.b, {
            icon: "rocket-launch",
            title: Rh("worldBuilder:actionsSection"),
            disabled: !oh.formEnabled,
            children: (0, sh.jsx)(Th.b, {
              editor: oh
            })
          }), (0, sh.jsx)(Hb, {
            editor: oh,
            onClose: nh
          })]
        }), (0, sh.jsx)(tb, {
          editor: oh
        })]
      })
    }

    function Xb(hh) {
      let {
        schematic: bh,
        onSchematicUpdate: Bh,
        onClose: xh,
        inSourceWorld: kh,
        presetGameCategory: Oh
      } = hh;
      Vh.NotificationProvider.showCustomPopup({
        body: hh => (0, sh.jsx)(fb, {
          schematic: bh,
          onSchematicUpdate: Bh,
          onClose: hh,
          inSourceWorld: kh,
          presetGameCategory: Oh
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: xh,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8536: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => th
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(1467),
      vh = Bh(1835),
      Zh = Bh(1924),
      Rh = Bh(1815),
      nh = Bh(1937),
      oh = Bh(8545),
      Wh = Bh(1806),
      Th = Bh(8557),
      Hh = Bh(1364);

    function th(hh) {
      let {
        editor: bh,
        className: Bh,
        publishRefusal: Vh = null
      } = hh;
      const {
        t: th
      } = (0, Oh.D)(), {
        schematicData: fh,
        formEnabled: Xh,
        publishFormEnabled: Kh,
        publishSuspendedUntil: mh
      } = bh, wh = !Xh || !Kh, lh = (0, Th.j)(), [Ch, ih] = (0, xh.useState)(!1), Yh = () => {
        ih(!1)
      };
      return (0, Hh.jsxs)("div", {
        className: kh()("PublishButtonContainer", Bh),
        children: [bh.canEditSourceWorld && (0, Hh.jsxs)(Zh.c, {
          onClick: bh.editSourceWorld,
          disabled: !Xh,
          children: [(0, Hh.jsx)(vh.b, {
            name: "edit"
          }), " ", th("worldBuilder:editSourceWorld")]
        }), !fh.gamePublished && (0, Hh.jsx)(Rh.f, {
          tooltipInner: (0, Hh.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== Vh && void 0 !== Vh ? Vh : th("worldBuilder:publishAsGameDescription")
          }),
          children: (0, Hh.jsxs)(Zh.l, {
            onClick: () => {
              if (!0 !== fh.isStarterAutoExport) return bh.saveSchematic(!0);
              ih(!0)
            },
            disabled: wh || null !== Vh || null !== mh,
            children: [(0, Hh.jsx)(vh.b, {
              name: "rocket-launch"
            }), " ", th("worldBuilder:publishAsGame"), " ", (0, Hh.jsx)(vh.b, {
              name: "info-circle"
            })]
          })
        }), !0 === fh.gamePublished && (0, Hh.jsxs)(Hh.Fragment, {
          children: [(0, Hh.jsx)(Rh.f, {
            tooltipInner: (0, Hh.jsx)("div", {
              className: "PublishButtonTooltip",
              children: th("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, Hh.jsxs)(Zh.R, {
              onClick: bh.unpublishSchematic,
              disabled: wh,
              children: [(0, Hh.jsx)(vh.b, {
                name: "rocket-launch"
              }), " ", th("worldBuilder:unpublishAsGame"), " ", (0, Hh.jsx)(vh.b, {
                name: "info-circle"
              })]
            })
          }), (0, Hh.jsxs)(Zh.c, {
            onClick: bh.playGame,
            disabled: wh,
            children: [(0, Hh.jsx)(vh.b, {
              name: "joystick"
            }), " ", th("general:playGame")]
          })]
        }), !Xh && (0, Hh.jsx)(nh.c, {
          loaderType: "Secondary"
        }), !fh.gamePublished && null !== mh && (0, Hh.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: lh(mh)
        }), bh.askingPublishingPolicy && (0, Hh.jsx)(oh.b, {
          onAnswer: bh.answerPublishingPolicy
        }), Ch && (0, Hh.jsx)(Wh.h, {
          close: Yh,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: Yh
          }
        })]
      })
    }
  },
  8588: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => Oh,
      e: () => kh
    });
    var xh = Bh(1473),
      Vh = Bh(1965);
    async function kh(hh, bh) {
      try {
        return await Vh.c.getGame(hh, bh, !0)
      } catch (Bh) {
        if ((0, Vh.f)(Bh)) throw Bh;
        return console.error("Failed to get game, asking again", Bh), await Vh.c.getGame(hh, bh, !0)
      }
    }
    async function Oh(hh) {
      const bh = await fetch(`${xh.clientSideServerUrls.s3Url}/${hh}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === bh.status || 403 === bh.status) return null;
      if (!bh.ok) throw new Error(`Failed to download the texture pack (${bh.status})`);
      return await bh.json()
    }
  },
  8557: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => vh,
      g: () => Zh,
      j: () => Rh
    });
    var xh = Bh(52),
      Vh = Bh(1965),
      kh = Bh(1467),
      Oh = Bh(1388);

    function vh() {
      let hh = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: bh
      } = (0, Oh.e)(), [Bh, kh] = (0, xh.useState)((() => ({
        loading: hh && bh.isLoggedIn(),
        eligibility: null
      })));
      if ((0, xh.useEffect)((() => {
          if (!hh || !bh.isLoggedIn()) return void kh({
            loading: !1,
            eligibility: null
          });
          let Bh = !1;
          return Vh.c.getCreatorEligibility(bh).then((hh => {
            Bh || kh({
              loading: !1,
              eligibility: hh
            })
          })).catch((hh => {
            console.warn("Failed to load creator eligibility", hh), Bh || kh({
              loading: !1,
              eligibility: null
            })
          })), () => {
            Bh = !0
          }
        }), [bh, hh]), null === Bh.eligibility) return Bh;
      const vh = Date.now(),
        {
          thumbnailUploadWait: Zh,
          publishSuspendedUntil: Rh
        } = Bh.eligibility;
      return {
        loading: Bh.loading,
        eligibility: {
          thumbnailUploadWait: null !== Zh && Zh.until > vh ? Zh : null,
          publishSuspendedUntil: null !== Rh && Rh > vh ? Rh : null
        }
      }
    }

    function Zh() {
      const {
        t: hh,
        selectedLanguage: bh
      } = (0, kh.D)();
      return (Bh, xh) => hh(Bh, {
        date: (0, kh.g)(bh.code, Bh, xh, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function Rh() {
      const {
        t: hh,
        selectedLanguage: bh
      } = (0, kh.D)();
      return Bh => {
        const xh = "worldBuilder:publishSuspended";
        return hh(xh, {
          date: (0, kh.g)(bh.code, xh, Bh, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8638: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => mh
    });
    var xh = Bh(52),
      Vh = Bh(101),
      kh = Bh(128),
      Oh = Bh(395),
      vh = Bh(3755),
      Zh = Bh(2009),
      Rh = Bh(19),
      nh = Bh(2639),
      oh = Bh(1965),
      Wh = Bh(3127),
      Th = Bh(1804),
      Hh = Bh(2150),
      th = Bh(1388),
      fh = Bh(1974),
      Xh = Bh(8557);

    function Kh(hh, bh) {
      return {
        schematicId: hh.schematicId,
        name: hh.name,
        description: hh.description,
        gamePublished: bh,
        gameCategory: hh.gameCategory,
        defaultGamemode: hh.defaultGamemode,
        voidDeathHeight: hh.voidDeathHeight,
        disableKeepInventory: hh.disableKeepInventory,
        disableTpRequests: hh.disableTpRequests,
        disableLobbySpawn: hh.disableLobbySpawn,
        disableMobs: hh.disableMobs,
        disableSpawnProtection: hh.disableSpawnProtection,
        disableFallDamage: hh.disableFallDamage,
        worldBorder: hh.worldBorder,
        hideLobbyCode: hh.hideLobbyCode,
        enableSmpMarketplace: hh.enableSmpMarketplace,
        enableSurvivalGuns: hh.enableSurvivalGuns,
        enableSpawnReset: hh.enableSpawnReset,
        enableDayNight: hh.enableDayNight,
        persistWorld: hh.persistWorld,
        persistInventory: hh.persistInventory
      }
    }

    function mh(hh) {
      var bh, Bh;
      let {
        onNavigateAway: mh,
        inSourceWorld: wh = !1,
        canManage: lh = !0,
        presetGameCategory: Ch = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: ih
      } = (0, th.e)(), Yh = (0, fh.useNavigatePreserveSearch)(), [Qh, Lh] = (0, xh.useState)({
        ...hh,
        gameCategory: null !== Ch && void 0 !== Ch ? Ch : hh.gameCategory
      }), [ph, dh] = (0, xh.useState)("Enter"), [Ih, Jh] = (0, xh.useState)(void 0), [Sh, ah] = (0, xh.useState)(!1), Nh = (0, xh.useRef)(Kh(hh, hh.gamePublished)), gh = (0, xh.useRef)(void 0), Fh = "Enter" === ph, sh = null !== (bh = null === (Bh = (0, Xh.c)(lh).eligibility) || void 0 === Bh ? void 0 : Bh.publishSuspendedUntil) && void 0 !== bh ? bh : null, qh = ih.playerHasRank("developer") || ih.playerHasRank("admin") || "Enter" === ph && !1 !== Qh.schematicContainsSpawnBlock, zh = void 0 !== Ih && Ih !== gh.current || JSON.stringify(Kh(Qh, Qh.gamePublished)) !== JSON.stringify(Nh.current);

      function ch(hh, bh) {
        Lh((Bh => ({
          ...Bh,
          [hh]: bh
        })))
      }
      const Dh = (0, xh.useCallback)((hh => {
        gh.current = hh, Jh(hh)
      }), []);

      function jh() {
        return (0, Zh.y)((0, kh.x)(Qh.schematicId), Qh)
      }

      function eh(hh, bh) {
        dh("Loading");
        const Bh = Kh(Qh, hh),
          xh = Ih !== gh.current ? Ih : void 0;
        oh.c.updateSchematic(ih, Bh, xh, bh).then((bh => {
          let {
            customTexturePackKey: xh
          } = bh;
          dh("Success"), ch("customTexturePackKey", xh), Nh.current = Bh, gh.current = void 0, Jh(void 0), !hh || Qh.gamePublished || mh || Hh.f.showGamePublished(Qh.name, jh()), setTimeout((() => {
            ch("gamePublished", hh), dh("Enter")
          }), 1e3)
        })).catch((hh => {
          if (hh instanceof Oh.d && hh.errorMessageForUser === vh.M && void 0 === bh) return dh("Enter"), void ah(!0);
          var Bh;
          (console.error("Failed to save schematic:", hh), dh("Error"), hh instanceof Oh.d && hh.errorMessageForUser) && Th.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: hh.errorMessageForUser,
            textOpts: {
              subtitle: null !== (Bh = hh.errorMessageTranslationParams) && void 0 !== Bh ? Bh : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            dh("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: Qh,
        updateSchematicData: ch,
        setTexturePack: Jh,
        initializeTexturePack: Dh,
        updateState: ph,
        formEnabled: Fh,
        publishFormEnabled: qh,
        hasUnsavedChanges: zh,
        publishSuspendedUntil: sh,
        canEditSourceWorld: !wh,
        saveSchematic: eh,
        unpublishSchematic: function() {
          Th.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((hh => {
            !0 === hh && eh(!1)
          }))
        },
        askingPublishingPolicy: Sh,
        answerPublishingPolicy: function(hh) {
          ah(!1), hh && eh(!0, vh.O)
        },
        editSourceWorld: function() {
          dh("Loading"), Wh.e.getSourceWorld(Qh.schematicId).then((hh => {
            nh.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, Rh.l)("other"), Yh((0, Vh.d)("classic", hh)), null === mh || void 0 === mh || mh()
          })).catch((hh => {
            console.error("Failed to get source world:", hh), dh("Error"), setTimeout((() => {
              dh("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          nh.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), Yh(jh()), null === mh || void 0 === mh || mh()
        }
      }
    }
  },
  8547: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(2260),
      vh = Bh(1364);

    function Zh(hh) {
      let {
        children: bh,
        className: Bh,
        padDefaultFocus: Vh = !1,
        onScrolledToEnd: Zh
      } = hh;
      const Rh = (0, xh.useRef)(null),
        {
          after: nh
        } = (0, Oh.k)(Rh, "y");
      return (0, xh.useEffect)((() => {
        nh || null === Zh || void 0 === Zh || Zh()
      }), [nh, Zh]), (0, vh.jsx)("div", {
        ref: Rh,
        className: kh()("ScrollToEndText", Bh, {
          ScrollToEndTextMoreBelow: nh
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": Vh || void 0,
        children: bh
      })
    }
  },
  8527: () => {}
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);