export const id = 148;
export const ids = [148];
export const modules = {
  8761: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK,
      h: () => UK,
      i: () => sK
    });
    var pK = iK(1574),
      aK = (iK(8767), iK(1496)),
      AK = iK(1340),
      XK = iK.n(AK),
      VK = iK(1862),
      rK = (iK(59), iK(7487)),
      QK = iK(1884),
      WK = iK(1368);

    function UK(KK) {
      let {
        children: wK,
        label: iK,
        className: AK,
        circleInfoText: rK,
        disabled: UK,
        onLabelClick: vK
      } = KK;
      const {
        t: sK
      } = (0, aK.C)(), jK = (0, WK.jsxs)(pK.d, {
        level: 2,
        surface: "panel",
        className: XK()("Label", {
          ClickableLabel: void 0 !== vK
        }),
        "data-click-sound": void 0 === vK || UK ? void 0 : "on",
        onClick: vK,
        children: [sK(iK), rK && (0, WK.jsx)(QK.b, {
          name: "circle-info"
        })]
      });
      return (0, WK.jsxs)("div", {
        className: XK()("LabeledInput", {
          [AK]: AK,
          DisabledLabelInput: UK
        }),
        children: [rK && (0, WK.jsx)(VK.d, {
          tooltipInner: (0, WK.jsx)("div", {
            className: "LabeledInputTooltip",
            children: sK(rK)
          }),
          children: jK
        }), !rK && jK, wK]
      })
    }

    function vK(KK) {
      let {
        checked: wK,
        setChecked: iK,
        disabled: aK = !1,
        ariaLabel: AK
      } = KK;
      return (0, WK.jsx)(pK.d, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": aK || void 0,
        onClick: KK => {
          aK || iK(!wK)
        },
        children: (0, WK.jsx)(rK.d, {
          checked: wK,
          onChange: KK => {
            iK(KK.target.checked)
          },
          disabled: aK,
          ariaLabel: AK
        })
      })
    }

    function sK(KK) {
      let {
        checked: wK,
        setChecked: iK,
        disabled: pK
      } = KK;
      return (0, WK.jsx)("div", {
        className: XK()("SwitchContainer", {
          SwitchContainerDisabled: pK
        }),
        "data-click-sound": pK ? void 0 : "on",
        onClick: () => {
          pK || iK(!wK)
        },
        children: (0, WK.jsx)(rK.d, {
          checked: wK,
          onChange: KK => {
            iK(KK.target.checked)
          },
          disabled: !!pK
        })
      })
    }
  },
  8770: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(8773),
      XK = iK(1496),
      VK = iK(1574),
      rK = iK(1368);
    const QK = [...AK.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function WK(KK) {
      const {
        disabled: wK,
        hideWrapper: iK
      } = KK, {
        t: pK
      } = (0, XK.C)(), aK = (KK.advancedMode ? QK.map((wK => [wK, KK.callbacks[wK]])) : AK.m.map((wK => [wK, KK.callbacks[wK]]))).map((KK => {
        let [iK, pK] = KK;
        return (0, rK.jsx)(UK, {
          plugin: iK,
          callbacks: pK,
          disabled: wK
        }, iK)
      }));
      return iK ? (0, rK.jsx)("div", {
        className: "PluginsGrid",
        children: aK
      }) : (0, rK.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, rK.jsx)("div", {
          className: "SectionTitle",
          children: pK("worldBuilder:pluginsSection")
        }), (0, rK.jsx)(VK.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: aK
        })]
      })
    }

    function UK(KK) {
      let {
        plugin: wK,
        callbacks: {
          isEnabled: iK,
          kN: pK
        },
        disabled: AK
      } = KK;
      const {
        t: QK
      } = (0, XK.C)(), WK = iK();
      return (0, rK.jsxs)(VK.d, {
        level: 2,
        className: aK()("PluginCard", {
          PluginCardEnabled: WK,
          PluginCardDisabledForm: AK
        }),
        "data-pad-focusable": !0,
        "aria-disabled": AK || void 0,
        onClick: () => {
          AK || pK(!WK)
        },
        children: [(0, rK.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, rK.jsx)("img", {
            src: `/textures/games/classic/customGames/${wK}.png`,
            alt: wK
          })
        }), (0, rK.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, rK.jsx)("div", {
            className: "PluginCardTitle",
            children: QK(vK[wK])
          }), (0, rK.jsx)("div", {
            className: "PluginCardDescription",
            children: QK(sK[wK])
          })]
        }), (0, rK.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: QK(WK ? "general:on" : "general:off")
        })]
      })
    }
    const vK = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      sK = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8798: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => QK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1496),
      XK = iK(1884),
      VK = iK(1368);

    function rK(KK) {
      let {
        textKey: wK,
        allowed: iK
      } = KK;
      const {
        t: pK
      } = (0, AK.C)();
      return (0, VK.jsxs)("li", {
        className: aK()("PolicyListItem", iK ? "Allowed" : "NotAllowed"),
        children: [(0, VK.jsx)(XK.b, {
          name: iK ? "check" : "x"
        }), (0, VK.jsx)("span", {
          children: pK(wK)
        })]
      })
    }

    function QK(KK) {
      let {
        allowed: wK,
        notAllowed: iK
      } = KK;
      return (0, VK.jsxs)("ul", {
        className: "PolicyList",
        children: [wK.map((KK => (0, VK.jsx)(rK, {
          textKey: KK,
          allowed: !0
        }, KK))), iK.map((KK => (0, VK.jsx)(rK, {
          textKey: KK,
          allowed: !1
        }, KK)))]
      })
    }
  },
  8788: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => RK,
      d: () => cK
    });
    var pK = iK(59),
      aK = iK(3870),
      AK = iK(1496),
      XK = iK(8761),
      VK = iK(1884),
      rK = iK(1856),
      QK = iK(1974),
      WK = iK(8796),
      UK = iK(8798),
      vK = iK(1368);
    const sK = aK.F.map((KK => `worldBuilder:publishingPolicy_${KK}`)),
      jK = Object.keys(aK.H).map((KK => `worldBuilder:publishingPolicy_${KK}`));

    function tK(KK) {
      let {
        onScrolledToEnd: wK
      } = KK;
      return (0, vK.jsx)(WK.e, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: wK,
        children: (0, vK.jsx)(UK.c, {
          allowed: sK,
          notAllowed: jK
        })
      })
    }

    function RK(KK) {
      let {
        onAnswer: wK
      } = KK;
      const [iK, aK] = (0, pK.useState)(!1), [AK, VK] = (0, pK.useState)(!1), QK = (0, pK.useCallback)((() => {
        VK(!0)
      }), []);
      return (0, vK.jsxs)(rK.f, {
        close: () => {
          wK(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !iK,
          onClick: () => {
            wK(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            wK(!1)
          }
        },
        children: [(0, vK.jsx)(tK, {
          onScrolledToEnd: QK
        }), (0, vK.jsx)(XK.h, {
          className: "PublishingPolicyAgree",
          label: AK ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !AK,
          onLabelClick: () => {
            aK(!iK)
          },
          children: (0, vK.jsx)(XK.d, {
            checked: iK,
            setChecked: aK,
            disabled: !AK
          })
        })]
      })
    }

    function cK() {
      const {
        t: KK
      } = (0, AK.C)(), [wK, iK] = (0, pK.useState)(!1);
      return (0, vK.jsxs)(vK.Fragment, {
        children: [(0, vK.jsxs)(QK._, {
          className: "PublishingPolicyLink",
          onClick: () => {
            iK(!0)
          },
          children: [(0, vK.jsx)(VK.b, {
            name: "shield-halved"
          }), " ", KK("worldBuilder:publishingPolicy")]
        }), wK && (0, vK.jsx)(rK.f, {
          close: () => {
            iK(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, vK.jsx)(tK, {})
        })]
      })
    }
  },
  8753: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => tK,
      e: () => RK,
      g: () => PK
    });
    iK(59);
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(438),
      XK = iK(8773),
      VK = iK(722),
      rK = iK(8761),
      QK = iK(6021),
      WK = iK(1884),
      UK = iK(1496),
      vK = iK(8770),
      sK = iK(1574),
      jK = iK(1368);

    function tK(KK) {
      let {
        icon: wK,
        title: iK,
        disabled: pK,
        children: AK
      } = KK;
      return (0, jK.jsxs)(sK.d, {
        level: 3,
        surface: "control",
        className: aK()("ManageCard", {
          ManageCardDisabled: pK
        }),
        children: [(0, jK.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, jK.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, jK.jsx)(WK.b, {
              name: wK
            })
          }), (0, jK.jsx)("div", {
            children: (0, jK.jsx)("h2", {
              className: "ManageCardTitle",
              children: iK
            })
          })]
        }), (0, jK.jsxs)("div", {
          className: "ManageCardBody",
          children: [AK, pK && (0, jK.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function RK(KK) {
      let {
        label: wK,
        caption: iK,
        problem: pK,
        children: aK
      } = KK;
      return (0, jK.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== wK && (0, jK.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: wK
        }), aK, pK && (0, jK.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: pK
        }), !pK && iK && (0, jK.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: iK
        })]
      })
    }

    function cK(KK) {
      let {
        label: wK,
        caption: iK,
        disabled: pK,
        children: AK
      } = KK;
      return (0, jK.jsxs)("div", {
        className: aK()("ManageField", {
          ManageFieldDisabled: pK
        }),
        children: [(0, jK.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, jK.jsx)("div", {
            className: "ManageFieldLabel",
            children: wK
          }), (0, jK.jsx)("div", {
            className: "ManageFieldCaption",
            children: iK
          })]
        }), (0, jK.jsx)("div", {
          className: "ManageFieldControl",
          children: AK
        })]
      })
    }

    function PK(KK) {
      var wK, iK;
      let {
        schematicData: pK,
        updateSchematicData: aK,
        publishFormEnabled: WK,
        formEnabled: sK
      } = KK;
      const {
        t: RK
      } = (0, UK.C)(), PK = !WK, uK = {
        tpRequests: {
          isEnabled: () => !pK.disableTpRequests,
          kN: KK => aK("disableTpRequests", !KK)
        },
        spawnProtection: {
          isEnabled: () => !pK.disableSpawnProtection,
          kN: KK => aK("disableSpawnProtection", !KK)
        },
        spawnReset: {
          isEnabled: () => !!pK.enableSpawnReset,
          kN: KK => aK("enableSpawnReset", KK)
        },
        smpMarketplace: {
          isEnabled: () => !!pK.enableSmpMarketplace,
          kN: KK => aK("enableSmpMarketplace", KK)
        },
        survivalGuns: {
          isEnabled: () => !!pK.enableSurvivalGuns,
          kN: KK => aK("enableSurvivalGuns", KK)
        },
        fallDamage: {
          isEnabled: () => !pK.disableFallDamage,
          kN: KK => aK("disableFallDamage", !KK)
        },
        dayNight: {
          isEnabled: () => !!pK.enableDayNight,
          kN: KK => aK("enableDayNight", KK)
        }
      };
      return (0, jK.jsxs)(jK.Fragment, {
        children: [!1 === pK.schematicContainsSpawnBlock && (0, jK.jsx)("div", {
          className: "ManageWarningBanner",
          children: RK("worldBuilder:mustContainSpawnBlock")
        }), (0, jK.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, jK.jsxs)(tK, {
            icon: "globe",
            title: RK("worldBuilder:worldRulesSection"),
            disabled: !sK,
            children: [(0, jK.jsx)(cK, {
              label: RK("classic:defaultGamemode"),
              caption: RK("classic:defaultGamemodeDescription"),
              disabled: PK,
              children: (0, jK.jsx)(QK.d, {
                controlClassName: "ManageDropdown",
                options: XK.L.map((KK => ({
                  value: KK,
                  label: AK.D[KK]
                }))),
                value: pK.defaultGamemode,
                onChange: KK => aK("defaultGamemode", KK.value)
              })
            }), (0, jK.jsx)(cK, {
              label: RK("classic:voidDeathHeight"),
              caption: RK("classic:voidDeathHeightDescription"),
              disabled: PK,
              children: (0, jK.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, jK.jsx)("input", {
                  type: "number",
                  max: VK.P,
                  value: null !== (wK = pK.voidDeathHeight) && void 0 !== wK ? wK : "",
                  onChange: KK => {
                    const wK = parseInt(KK.target.value);
                    aK("voidDeathHeight", wK)
                  }
                }), (0, jK.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: RK("worldBuilder:blocksUnit")
                })]
              })
            }), (0, jK.jsx)(cK, {
              label: RK("classic:worldBorder"),
              caption: RK("classic:worldBorderDescription"),
              disabled: PK,
              children: (0, jK.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, jK.jsx)("input", {
                  type: "number",
                  min: VK.W,
                  max: VK.S,
                  placeholder: RK("worldBuilder:noWorldBorderLimit"),
                  value: null !== (iK = pK.worldBorder) && void 0 !== iK ? iK : "",
                  onChange: KK => {
                    const wK = parseInt(KK.target.value);
                    aK("worldBorder", isNaN(wK) ? null : wK)
                  }
                }), (0, jK.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: RK("worldBuilder:blocksUnit")
                })]
              })
            }), (0, jK.jsx)(cK, {
              label: RK("classic:disableMobs"),
              caption: RK("classic:disableMobsDescription"),
              disabled: PK,
              children: (0, jK.jsx)(rK.i, {
                checked: pK.disableMobs,
                setChecked: KK => aK("disableMobs", KK),
                disabled: PK
              })
            })]
          }), (0, jK.jsxs)(tK, {
            icon: "user-group",
            title: RK("worldBuilder:playerAndLobbySection"),
            disabled: !sK,
            children: [(0, jK.jsx)(cK, {
              label: RK("classic:disableKeepInventory"),
              caption: RK("classic:disableKeepInventoryDescription"),
              disabled: PK,
              children: (0, jK.jsx)(rK.i, {
                checked: pK.disableKeepInventory,
                setChecked: KK => aK("disableKeepInventory", KK),
                disabled: PK
              })
            }), (0, jK.jsx)(cK, {
              label: RK("classic:persistInventory"),
              caption: RK("classic:persistInventoryDescription"),
              disabled: PK,
              children: (0, jK.jsx)(QK.d, {
                controlClassName: "ManageDropdown",
                options: XK.q.map((KK => ({
                  value: KK,
                  label: AK.k[KK]
                }))),
                value: pK.persistInventory,
                onChange: KK => aK("persistInventory", KK.value)
              })
            }), (0, jK.jsx)(cK, {
              label: RK("classic:persistWorld"),
              caption: RK("classic:persistWorldDescription"),
              disabled: PK,
              children: (0, jK.jsx)(rK.i, {
                checked: pK.persistWorld,
                setChecked: KK => aK("persistWorld", KK),
                disabled: PK
              })
            }), (0, jK.jsx)(cK, {
              label: RK("classic:disableLobbySpawn"),
              caption: RK("classic:disableLobbySpawnDescription"),
              disabled: PK,
              children: (0, jK.jsx)(rK.i, {
                checked: pK.disableLobbySpawn,
                setChecked: KK => aK("disableLobbySpawn", KK),
                disabled: PK
              })
            }), (0, jK.jsx)(cK, {
              label: RK("classic:hideLobbyCode"),
              caption: RK("classic:hideLobbyCodeDescription"),
              disabled: PK,
              children: (0, jK.jsx)(rK.i, {
                checked: pK.hideLobbyCode,
                setChecked: KK => aK("hideLobbyCode", KK),
                disabled: PK
              })
            })]
          })]
        }), (0, jK.jsx)(tK, {
          icon: "layer-group",
          title: RK("worldBuilder:pluginsSection"),
          disabled: !sK,
          children: (0, jK.jsx)(vK.b, {
            callbacks: uK,
            disabled: PK,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8751: (KK, wK, iK) => {
    iK.d(wK, {
      h: () => Rw,
      c: () => tw,
      e: () => jw,
      i: () => Pw
    });
    var pK = iK(59),
      aK = iK(1854),
      AK = iK(1974),
      XK = iK(2337),
      VK = iK(1496),
      rK = iK(1988),
      QK = iK(1862),
      WK = iK(1884),
      UK = iK(710),
      vK = iK(8753),
      sK = iK(8781),
      jK = iK(1340),
      tK = iK.n(jK),
      RK = iK(2099),
      cK = iK(2018),
      PK = iK(3165),
      uK = iK(1397),
      YK = iK(8732),
      qK = iK(8810),
      gK = iK(7487),
      IK = iK(1983),
      LK = iK(8803),
      HK = iK(8798),
      hK = iK(1606),
      NK = iK(2512),
      bK = iK(414),
      CK = iK(2273);
    const DK = 2048,
      JK = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      MK = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class OK extends Error {}
    class dK extends Error {}
    class fK extends Error {}
    var eK = iK(1368);
    const oK = 50,
      FK = .3;

    function ZK(KK, wK) {
      const iK = document.createElement("canvas"),
        {
          width: pK,
          height: aK
        } = function(KK, wK) {
          const iK = Math.min(1, DK / Math.max(KK, wK));
          return {
            width: Math.max(1, Math.round(KK * iK)),
            height: Math.max(1, Math.round(wK * iK))
          }
        }(KK.naturalWidth, KK.naturalHeight);
      iK.width = pK, iK.height = aK;
      const AK = iK.getContext("2d");
      if (!AK) throw new Error(`No 2d context for a ${pK}x${aK} canvas`);
      AK.imageSmoothingQuality = "high", AK.drawImage(KK, 0, 0, pK, aK);
      let XK = .92,
        VK = iK.toDataURL("image/jpeg", XK);
      for (; .75 * VK.length > wK && XK > .05;) XK -= .05, VK = iK.toDataURL("image/jpeg", XK);
      if (!VK.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${pK}x${aK} canvas`);
      return {
        dataUrl: VK,
        finalQuality: XK
      }
    }
    async function xK(KK) {
      const wK = await
      function(KK) {
        return new Promise(((wK, iK) => {
          const pK = new FileReader;
          pK.onload = () => wK(pK.result), pK.onerror = () => {
            var KK;
            return iK(null !== (KK = pK.error) && void 0 !== KK ? KK : new Error("Couldn't read the file"))
          }, pK.readAsDataURL(KK)
        }))
      }(KK), iK = await
      function(KK) {
        return new Promise(((wK, iK) => {
          const pK = new Image;
          pK.onload = () => wK(pK), pK.onerror = () => iK(new fK("Failed to load image")), pK.src = KK
        }))
      }(wK);
      if (0 === iK.naturalWidth || 0 === iK.naturalHeight) throw new fK(`Image has no size (${iK.naturalWidth}x${iK.naturalHeight})`);
      if (iK.naturalHeight > iK.naturalWidth) throw new OK;
      const pK = 1024 * oK,
        {
          dataUrl: aK,
          finalQuality: AK
        } = ZK(iK, pK);
      if (Math.ceil(.75 * aK.length) > pK) throw new dK;
      return {
        base64Jpg: aK,
        heavilyCompressed: AK < FK
      }
    }

    function yK(KK) {
      var wK;
      let {
        schematicId: iK,
        hasReadUploadPolicy: aK,
        onPolicyValidationError: rK,
        onThumbnailReady: QK
      } = KK;
      const {
        t: vK
      } = (0, VK.C)(), [sK, jK] = (0, pK.useState)(null), [RK, cK] = (0, pK.useState)(""), [PK, uK] = (0, pK.useState)(""), [YK, IK] = (0, pK.useState)(!0), [LK, HK] = (0, pK.useState)(!1), hK = (0, pK.useRef)(!1), [DK, oK] = (0, pK.useState)(null), [FK, ZK] = (0, pK.useState)(!1), [yK, zK] = (0, pK.useState)(!1), SK = (0, pK.useRef)(0), mK = KK => (oK(null), ZK(!1), jK(null), cK(KK), ++SK.current), {
        getRootProps: TK,
        getInputProps: GK,
        isDragActive: EK
      } = (0, qK.d)({
        accept: {
          "image/*": JK
        },
        multiple: !1,
        onDropRejected: KK => {
          KK.some((KK => KK.errors.some((KK => "file-invalid-type" === KK.code)))) && (mK(""), oK(vK("feedback:fileTypeImages")))
        },
        onDrop: async KK => {
          if (0 === KK.length) return;
          const wK = KK[0],
            iK = mK(wK.name);
          try {
            const KK = await xK(wK);
            if (iK !== SK.current) return;
            jK(KK), ZK(KK.heavilyCompressed)
          } catch (pK) {
            if (iK !== SK.current) return;
            const KK = function(KK, wK) {
              if (KK instanceof OK) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (KK instanceof dK) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (KK instanceof fK) {
                const KK = wK.name.toLowerCase();
                return MK.has(wK.type) || JK.some((wK => KK.endsWith(wK))) ? {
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
            }(pK, wK);
            null !== KK.reportCode && (0, NK.reportClientError)("uncaught", pK, KK.reportCode), oK(vK(KK.key, KK.params))
          }
        },
        useFsAccessApi: !1
      }), kK = RK.length <= 30 ? RK : `${RK.slice(0,27)}...`, lK = null !== (wK = null === sK || void 0 === sK ? void 0 : sK.base64Jpg) && void 0 !== wK ? wK : null, nK = PK.trim(), BK = nK.length >= UK.k && nK.length <= UK.h, Kw = yK && !sK && !DK, ww = yK && !BK;
      return (0, eK.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, eK.jsxs)("div", {
          ...TK({
            className: tK()("ThumbnailUploadDropzone", {
              ActiveDrag: EK,
              ValidationError: Kw
            })
          }),
          children: [(0, eK.jsx)("input", {
            ...GK()
          }), !EK && lK ? (0, eK.jsxs)(eK.Fragment, {
            children: [(0, eK.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, eK.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, eK.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, eK.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, eK.jsx)("img", {
                    src: lK,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, eK.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, eK.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, eK.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, eK.jsx)("img", {
                    src: lK,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, eK.jsxs)("div", {
              children: [(0, eK.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: kK
              }), (0, eK.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: vK("thumbnail:preview")
              })]
            })]
          }) : (0, eK.jsxs)(eK.Fragment, {
            children: [(0, eK.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, eK.jsx)(WK.b, {
                name: "image"
              })
            }), (0, eK.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: vK("thumbnail:dragImageHere")
            })]
          })]
        }), Kw && (0, eK.jsx)("div", {
          className: "ThumbnailUploadError",
          children: vK("thumbnail:imageRequired")
        }), (0, eK.jsx)(XK.d, {
          className: tK()("ThumbnailUploadNameInput", {
            ValidationError: ww
          }),
          placeholderText: vK("thumbnail:thumbnailName"),
          defaultValue: PK,
          onValueChange: KK => {
            uK(KK)
          },
          maxLength: UK.h
        }), ww && (0, eK.jsx)("div", {
          className: "ThumbnailUploadError",
          children: vK("thumbnail:nameRequired", {
            min: UK.k,
            max: UK.h
          })
        }), (0, eK.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, eK.jsx)(gK.d, {
            checked: YK,
            onChange: KK => {
              IK(KK.target.checked)
            }
          }), vK("thumbnail:setAsThumbnailOnceApproved")]
        }), FK && (0, eK.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: vK("thumbnail:heavyCompressionWarning")
        }), DK && (0, eK.jsx)("div", {
          className: "ThumbnailUploadError",
          children: DK
        }), (0, eK.jsx)(AK.k, {
          disabled: LK,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (zK(!0), !hK.current && sK && BK && aK) {
              hK.current = !0, HK(!0), oK(null);
              try {
                await QK(sK.base64Jpg, nK, YK ? iK : null)
              } catch (KK) {
                const wK = function(KK) {
                  var wK;
                  if (KK instanceof bK.b && KK.errorMessageForUser) return {
                    key: KK.errorMessageForUser,
                    params: null !== (wK = KK.errorMessageTranslationParams) && void 0 !== wK ? wK : void 0,
                    reportCode: null
                  };
                  const iK = `thumbnail_upload_${(0,CK.i)(KK)}`;
                  return KK instanceof bK.b && 429 === KK.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: iK
                  } : (0, CK.c)(KK) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: iK
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: iK
                  }
                }(KK);
                null !== wK.reportCode && (0, NK.reportClientError)("uncaught", KK, wK.reportCode), oK(vK(wK.key, wK.params))
              } finally {
                hK.current = !1, HK(!1)
              }
            } else aK || rK()
          },
          children: vK(LK ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const zK = 2e3;

    function SK(KK) {
      let {
        schematicId: wK,
        ownedThumbnailCount: iK,
        onClose: aK,
        onThumbnailReady: AK
      } = KK;
      const {
        t: XK
      } = (0, VK.C)(), {
        userContext: QK
      } = (0, uK.c)(), [vK, sK] = (0, pK.useState)(!1), [jK, RK] = (0, pK.useState)(!1), [cK, PK] = (0, pK.useState)(!1), YK = (0, pK.useRef)(), {
        loading: qK,
        eligibility: NK
      } = (0, LK.e)(), bK = (0, LK.g)();
      (0, pK.useEffect)((() => () => {
        clearTimeout(YK.current)
      }), []);
      const CK = [];
      QK.isLoggedIn() || CK.push(XK("thumbnail:mustBeLoggedInToUpload")), iK >= UK.N && CK.push(XK("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: UK.N
      }));
      const DK = null === NK || void 0 === NK ? void 0 : NK.thumbnailUploadWait;
      if (DK && CK.push(bK("accountAge" === DK.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", DK.until)), !vK && CK.length > 0) return (0, eK.jsxs)(eK.Fragment, {
        children: [(0, eK.jsx)(hK.d, {
          role: "heading",
          "aria-level": 1,
          children: XK("thumbnail:cannotUploadThumbnail")
        }), (0, eK.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: CK.map((KK => (0, eK.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, eK.jsx)(WK.b, {
              name: "triangle-exclamation"
            }), (0, eK.jsx)("span", {
              children: KK
            })]
          }, KK)))
        })]
      });
      if (qK) return (0, eK.jsxs)(eK.Fragment, {
        children: [(0, eK.jsx)(hK.d, {
          role: "heading",
          "aria-level": 1,
          children: XK("thumbnail:uploadThumbnail")
        }), (0, eK.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, eK.jsx)(rK.e, {})
        })]
      });
      return (0, eK.jsxs)(eK.Fragment, {
        children: [(0, eK.jsx)(hK.d, {
          role: "heading",
          "aria-level": 1,
          children: XK("thumbnail:uploadThumbnail")
        }), (0, eK.jsxs)("div", {
          className: tK()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: vK
          }),
          children: [vK && (0, eK.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, eK.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, eK.jsx)(WK.b, {
                name: "check"
              }), (0, eK.jsx)(IK.c, {})]
            }), (0, eK.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: XK("thumbnail:thumbnailUploaded")
            })]
          }), (0, eK.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, eK.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, eK.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: XK("thumbnail:chooseImage", {
                  maxSizeKb: oK
                })
              }), (0, eK.jsx)(yK, {
                schematicId: wK,
                hasReadUploadPolicy: jK,
                onPolicyValidationError: () => {
                  PK(!0)
                },
                onThumbnailReady: async (KK, wK, iK) => {
                  await AK(KK, wK, iK), sK(!0), YK.current = setTimeout(aK, zK)
                }
              })]
            }), (0, eK.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, eK.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: XK("thumbnail:uploadPolicy")
              }), (0, eK.jsx)(HK.c, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, eK.jsxs)("label", {
                className: tK()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: cK && !jK
                }),
                children: [(0, eK.jsx)(gK.d, {
                  checked: jK,
                  onChange: KK => {
                    RK(KK.target.checked)
                  }
                }), XK("thumbnail:agreeToUploadPolicy")]
              }), cK && !jK && (0, eK.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: XK("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var mK = iK(1574);

    function TK(KK) {
      let {
        imageUrl: wK,
        thumbnailName: iK,
        onClose: pK
      } = KK;
      const {
        t: aK
      } = (0, VK.C)();
      return (0, eK.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, eK.jsx)(hK.d, {
          children: aK("thumbnail:deleteThumbnail")
        }), (0, eK.jsxs)(mK.d, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== wK && (0, eK.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: wK,
            alt: iK
          }), (0, eK.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: iK
          })]
        }), (0, eK.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: aK("thumbnail:deleteThumbnailConfirmation")
        }), (0, eK.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, eK.jsxs)(AK.R, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => pK(!0),
            children: [(0, eK.jsx)(WK.b, {
              name: "trash-can"
            }), " ", aK("general:delete")]
          }), (0, eK.jsx)(AK.h, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => pK(!1),
            children: aK("general:cancel")
          })]
        })]
      })
    }
    var GK = iK(137);
    const EK = ["thumbnail:policyFollowGuidelines"],
      kK = {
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
          policyRows: EK,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: EK,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: EK,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function lK(KK) {
      let {
        rejectedThumbnails: wK,
        isAcknowledging: iK,
        onAcknowledge: pK
      } = KK;
      const {
        t: aK
      } = (0, VK.C)();
      return (0, eK.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, eK.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: aK("thumbnail:rejectedByModerators")
        }), wK.map((KK => (0, eK.jsx)(nK, {
          rejected: KK
        }, KK.thumbnail.id))), (0, eK.jsx)(AK.k, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: pK,
          disabled: iK,
          children: iK ? (0, eK.jsx)(rK.e, {}) : aK("thumbnail:gotIt")
        })]
      })
    }

    function nK(KK) {
      var wK;
      let {
        rejected: {
          thumbnail: iK,
          rejection: pK
        }
      } = KK;
      const {
        t: aK
      } = (0, VK.C)(), AK = null !== (wK = (0, GK.b)(kK, pK.policyId)) && void 0 !== wK ? wK : kK["custom-game-bad-thumbnail"], XK = new Date(pK.at).toLocaleDateString();
      return (0, eK.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, eK.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== iK.preview && (0, eK.jsx)("img", {
            src: iK.preview,
            alt: iK.name
          }), null === iK.preview && (0, eK.jsx)(WK.b, {
            name: "image-slash"
          })]
        }), (0, eK.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, eK.jsx)("div", {
            className: "RejectedThumbnailName",
            children: iK.name
          }), (0, eK.jsx)("div", {
            children: null !== pK.gameName ? aK("thumbnail:rejectedGameAndDate", {
              game: pK.gameName,
              date: XK
            }) : XK
          }), null !== pK.reason && (0, eK.jsx)("div", {
            children: aK("creatorModeration:moderatorNote", {
              reason: pK.reason
            })
          }), AK.policyRows.length > 0 && (0, eK.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: AK.policyRows.map((KK => (0, eK.jsxs)("li", {
              children: [(0, eK.jsx)(WK.b, {
                name: "x"
              }), (0, eK.jsx)("span", {
                children: aK(KK)
              })]
            }, KK)))
          }), (0, eK.jsxs)("div", {
            children: [null !== AK.example && null === pK.reason && `${aK(AK.example)} `, aK(AK.fix)]
          })]
        })]
      })
    }
    var BK = iK(1505);

    function Kw(KK) {
      return null !== KK.preview ? KK.preview : KK.approved ? `${BK.clientSideServerUrls.s3Url}/${(0,RK.f)(KK.id)}` : null
    }

    function ww(KK) {
      return null !== KK.pendingKey ? {
        pendingKey: KK.pendingKey
      } : {
        thumbnailId: KK.id
      }
    }

    function iw(KK) {
      var wK, iK;
      let {
        schematicData: XK,
        updateSchematicData: QK,
        publishFormEnabled: UK,
        onClose: vK
      } = KK;
      const {
        t: sK
      } = (0, VK.C)(), {
        userContext: jK,
        isUserContextUpdating: RK
      } = (0, uK.c)(), qK = (0, PK.e)(), [gK, IK] = (0, pK.useState)([]), [LK, HK] = (0, pK.useState)([]), [hK, NK] = (0, pK.useState)(!0), [bK, CK] = (0, pK.useState)(!1), [DK, JK] = (0, pK.useState)(null !== (wK = XK.customThumbnailId) && void 0 !== wK ? wK : null), [MK, OK] = (0, pK.useState)(null), dK = (0, pK.useRef)(null !== (iK = XK.customThumbnailId) && void 0 !== iK ? iK : null), fK = (0, pK.useRef)(0), oK = (0, pK.useRef)(null), FK = (0, pK.useRef)(null), ZK = (0, pK.useRef)(null), xK = (0, pK.useRef)(!1);

      function yK(KK, wK) {
        ZK.current && (clearTimeout(ZK.current), ZK.current = null), OK(KK), null !== KK && wK && (ZK.current = setTimeout((() => {
          OK(null), ZK.current = null
        }), 5e3))
      }(0, pK.useEffect)((() => () => {
        clearTimeout(FK.current), clearTimeout(ZK.current)
      }), []);
      const zK = (0, pK.useCallback)((() => {
        NK(!0), cK.e.getOwnedThumbnails(jK).then((KK => {
          const wK = [],
            iK = [];
          for (const pK of KK.thumbnails) pK.rejection ? wK.push({
            thumbnail: pK,
            rejection: pK.rejection
          }) : iK.push(pK);
          wK.sort(((KK, wK) => wK.rejection.at - KK.rejection.at)), iK.sort(((KK, wK) => {
            const iK = KK.approved ? 1 : 0,
              pK = (wK.approved ? 1 : 0) - iK;
            return 0 !== pK ? pK : wK.lastUpdatedAt - KK.lastUpdatedAt
          })), HK(wK), IK(iK)
        })).catch((KK => {
          console.error("Failed to fetch thumbnails:", KK)
        })).finally((() => {
          NK(!1)
        }))
      }), [jK]);
      async function GK(KK, wK, iK) {
        return cK.e.uploadSchematicThumbnail(jK, KK, wK, iK).then((() => {
          yK({
            text: sK("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), zK()
        }))
      }

      function EK() {
        fK.current = Date.now(), FK.current = null;
        const KK = oK.current;
        oK.current = null, yK({
          text: sK("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), cK.e.setSchematicThumbnail(jK, XK.schematicId, KK).then((() => {
          qK.current && (yK({
            text: sK("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), dK.current = KK, QK("customThumbnailId", KK), QK("customThumbnailBlurhash", void 0), QK("customThumbnailVariants", void 0))
        })).catch((KK => {
          qK.current && (yK({
            text: KK.errorMessageForUser ? sK(KK.errorMessageForUser, KK.errorMessageTranslationParams) : sK("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), JK(dK.current))
        }))
      }

      function kK(KK) {
        JK(KK), oK.current = KK;
        const wK = Date.now() - fK.current;
        wK >= 1e3 ? EK() : (yK({
          text: sK("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), FK.current || (FK.current = setTimeout((() => {
          EK()
        }), 1e3 - wK)))
      }
      return (0, pK.useEffect)((() => {
        !1 === RK && zK()
      }), [RK, zK]), (0, eK.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, eK.jsxs)("div", {
          className: "SectionTitle",
          children: [sK("thumbnail:gameThumbnail"), MK && (0, eK.jsx)("span", {
            className: tK()("ThumbnailActionMsg", `ThumbnailActionMsg--${MK.type}`),
            children: MK.text
          })]
        }), (0, eK.jsxs)(mK.d, {
          level: 2,
          className: "SectionBody",
          children: [LK.length > 0 && (0, eK.jsx)(lK, {
            rejectedThumbnails: LK,
            isAcknowledging: bK,
            onAcknowledge: async function() {
              CK(!0);
              const KK = await Promise.allSettled(LK.map((KK => {
                let {
                  thumbnail: wK
                } = KK;
                return cK.e.deleteSchematicThumbnail(jK, ww(wK))
              })));
              if (!qK.current) return;
              CK(!1);
              const wK = KK.filter((KK => "rejected" === KK.status));
              wK.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", wK), yK({
                text: sK("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), zK()
            }
          }), (0, eK.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, eK.jsxs)(mK.d, {
              level: 3,
              surface: "raised",
              className: tK()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === DK
              }),
              "data-click-sound": "on",
              onClick: () => kK(null),
              children: [(0, eK.jsx)(YK.d, {
                game: {
                  schematicId: XK.schematicId,
                  imageBlurhash: XK.imageBlurhash
                }
              }), (0, eK.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: sK("general:default")
              })]
            }), hK && (0, eK.jsx)(rK.e, {}), gK.map((KK => {
              var wK;
              const iK = Kw(KK);
              return (0, eK.jsxs)(mK.d, {
                level: 3,
                surface: "raised",
                className: tK()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: KK.approved && DK === KK.id,
                  ThumbnailGridItemPending: !KK.approved
                }),
                "data-click-sound": KK.approved ? "on" : void 0,
                onClick: () => {
                  KK.approved && kK(KK.id)
                },
                children: [null !== iK && (0, eK.jsx)("img", {
                  src: iK,
                  alt: KK.name
                }), (0, eK.jsx)(AK.R, {
                  className: "ThumbnailDeleteButton",
                  onClick: wK => async function(KK, wK) {
                    KK.stopPropagation();
                    const iK = await aK.NotificationProvider.showCustomPopup({
                        body: KK => (0, eK.jsx)(TK, {
                          imageUrl: Kw(wK),
                          thumbnailName: wK.name,
                          onClose: wK => {
                            wK && (xK.current = !0), KK()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: vK
                      }).getResult(),
                      pK = xK.current;
                    xK.current = !1, pK && !0 === iK && (qK.current && yK({
                      text: sK("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), cK.e.deleteSchematicThumbnail(jK, ww(wK)).then((() => {
                      qK.current && (yK({
                        text: sK("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== wK.id && dK.current === wK.id && kK(null), zK())
                    })).catch((KK => {
                      qK.current && yK({
                        text: KK.errorMessageForUser ? sK(KK.errorMessageForUser, KK.errorMessageTranslationParams) : sK("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(wK, KK),
                  children: (0, eK.jsx)(WK.b, {
                    name: "trash-can"
                  })
                }), KK.approved && (0, eK.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: KK.name
                }), !KK.approved && (0, eK.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, eK.jsx)(WK.b, {
                    name: "hourglass-clock"
                  })
                }), !KK.approved && (0, eK.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [KK.name, (0, eK.jsx)("br", {}), sK("thumbnail:pendingApproval")]
                })]
              }, null !== (wK = KK.id) && void 0 !== wK ? wK : KK.pendingKey)
            })), (0, eK.jsxs)("div", {
              className: tK()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !UK
              }),
              "data-click-sound": UK ? "on" : void 0,
              onClick: () => {
                UK && function(KK) {
                  let {
                    schematicId: wK,
                    ownedThumbnailCount: iK,
                    onThumbnailReady: pK,
                    onClose: AK
                  } = KK;
                  aK.NotificationProvider.showCustomPopup({
                    body: KK => (0, eK.jsx)(SK, {
                      schematicId: wK,
                      ownedThumbnailCount: iK,
                      onClose: KK,
                      onThumbnailReady: pK
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: AK,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: XK.schematicId,
                  ownedThumbnailCount: gK.length,
                  onThumbnailReady: GK,
                  onClose: vK
                })
              },
              children: [(0, eK.jsx)(WK.b, {
                name: "plus"
              }), (0, eK.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: sK("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var pw = iK(3196),
      aw = iK(8845),
      Aw = iK(8851),
      Xw = iK(8860);

    function Vw(KK) {
      let {
        schematicData: wK,
        setTexturePack: iK,
        initializeTexturePack: aK,
        publishFormEnabled: AK
      } = KK;
      const {
        t: XK
      } = (0, VK.C)(), [rK, QK] = (0, pK.useState)(null), [WK, UK] = (0, pK.useState)(null), [vK, sK] = (0, pK.useState)(!1), jK = (0, PK.e)(), RK = AK && !vK, cK = wK.customTexturePackKey;

      function uK(KK) {
        var wK;
        QK(KK.metaData.id), UK(null !== (wK = KK.metaData.fromFolderName) && void 0 !== wK ? wK : null), (KK.metaData.id !== pw.n.CUSTOM || KK.metaData.fromFolderName) && iK(KK)
      }
      return (0, pK.useEffect)((() => {
        cK && (sK(!0), (0, aw.b)(cK).then((KK => {
          var wK;
          jK.current && (KK ? (QK(KK.metaData.id), UK(null !== (wK = KK.metaData.fromFolderName) && void 0 !== wK ? wK : null), aK(KK)) : console.error(`No texture pack at ${cK}`))
        })).catch((KK => {
          console.error("Error fetching texture pack: ", KK)
        })).finally((() => {
          sK(!1)
        })))
      }), [cK, aK, jK]), (0, eK.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, eK.jsx)("div", {
          className: "SectionTitle",
          children: XK("customTexturePack:customTexturePack")
        }), (0, eK.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, eK.jsx)(mK.d, {
            level: 3,
            className: tK()("TexturePack", {
              Selected: null === rK && !vK,
              Disabled: !RK
            }),
            "data-click-sound": RK ? "on" : void 0,
            onClick: () => {
              RK && (QK(null), iK(null), UK(null))
            },
            children: (0, eK.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(pw.n).map((KK => (0, eK.jsx)(Aw.h, {
            id: KK,
            isSelected: KK === rK,
            setSelected: uK,
            disabled: !RK
          }, KK)))]
        }), rK === pw.n.CUSTOM && (0, eK.jsx)(Xw.e, {
          folderName: WK,
          onTexturePackUpdated: uK,
          disabled: !RK,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var rw = iK(8904),
      Qw = iK(438),
      Ww = iK(8761),
      Uw = iK(6021);

    function vw(KK) {
      var wK;
      let {
        gameCategory: iK,
        setGameCategory: pK,
        disabled: aK
      } = KK;
      const XK = null !== (wK = (0, Qw.Jb)(iK)) && void 0 !== wK ? wK : "other";
      return (0, eK.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, eK.jsx)(Ww.h, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: aK,
          children: (0, eK.jsx)(Uw.d, {
            options: Qw.wb.map((KK => ({
              value: KK,
              label: Qw.sb[KK]
            }))),
            value: XK,
            onChange: KK => {
              KK.value !== XK && pK(Qw.nb[KK.value][0])
            }
          })
        }), (0, eK.jsx)(Ww.h, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: aK,
          children: (0, eK.jsx)(mK.d, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: Qw.nb[XK].map((KK => (0, eK.jsx)(AK._, {
              active: KK === iK,
              onClick: () => {
                pK(KK)
              },
              children: (0, Qw.Hb)(KK)
            }, KK)))
          })
        })]
      })
    }
    var sw = iK(8788);

    function jw(KK) {
      let {
        editor: wK,
        onClose: iK
      } = KK;
      const {
        t: pK
      } = (0, VK.C)(), {
        schematicData: aK,
        updateSchematicData: AK,
        publishFormEnabled: rK,
        formEnabled: QK
      } = wK;
      return (0, eK.jsxs)(eK.Fragment, {
        children: [(0, eK.jsxs)(vK.d, {
          icon: "pen-to-square",
          title: pK("worldBuilder:basicsSection"),
          disabled: !QK,
          children: [(0, eK.jsx)(vK.e, {
            label: pK("general:name"),
            caption: pK("worldBuilder:schematicNameTagsHint"),
            children: (0, eK.jsx)(XK.d, {
              className: "SchematicPageName",
              defaultValue: aK.name,
              onValueChange: KK => AK("name", KK),
              placeholderText: pK("worldBuilder:schematicNamePlaceholder"),
              maxLength: UK.ab
            })
          }), (0, eK.jsx)(vK.e, {
            label: pK("general:description"),
            children: (0, eK.jsx)(XK.d, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: aK.description,
              onValueChange: KK => AK("description", KK),
              placeholderText: pK("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: UK.Z
            })
          }), (0, eK.jsx)(vw, {
            gameCategory: aK.gameCategory,
            setGameCategory: KK => AK("gameCategory", KK),
            disabled: !rK
          }), !0 === aK.gamePublished && (0, eK.jsx)(iw, {
            schematicData: aK,
            updateSchematicData: AK,
            publishFormEnabled: rK,
            onClose: function() {
              null === iK || void 0 === iK || iK()
            }
          }), (0, eK.jsx)(sw.d, {})]
        }), (0, eK.jsx)(vK.g, {
          schematicData: aK,
          updateSchematicData: AK,
          publishFormEnabled: rK,
          formEnabled: QK
        }), !0 === aK.gamePublished && (0, eK.jsx)(vK.d, {
          icon: "palette",
          title: pK("worldBuilder:texturePackSection"),
          disabled: !QK,
          children: (0, eK.jsx)(Vw, {
            schematicData: aK,
            setTexturePack: wK.setTexturePack,
            initializeTexturePack: wK.initializeTexturePack,
            publishFormEnabled: rK
          })
        })]
      })
    }

    function tw(KK) {
      let {
        editor: wK
      } = KK;
      const {
        t: iK
      } = (0, VK.C)(), {
        schematicData: pK,
        formEnabled: aK,
        hasUnsavedChanges: XK,
        publishSuspendedUntil: UK
      } = wK, vK = (0, LK.h)(), sK = !0 === pK.gamePublished ? UK : null, jK = aK && XK && null === sK;
      return (0, eK.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== sK && (0, eK.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: vK(sK)
        }), aK && XK && null === sK && (0, eK.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, eK.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), iK("worldBuilder:unsavedChanges")]
        }), (0, eK.jsx)(QK.d, {
          tooltipInner: (0, eK.jsx)("div", {
            className: "SaveButtonTooltip",
            children: iK(aK && !XK ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, eK.jsxs)(AK.f, {
            className: "SaveChangesButton",
            onClick: () => wK.saveSchematic(pK.gamePublished),
            disabled: !jK,
            children: [(0, eK.jsxs)("span", {
              className: aK ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, eK.jsx)(WK.b, {
                name: "wrench"
              }), " ", iK("worldBuilder:saveChanges")]
            }), !aK && (0, eK.jsx)(rK.e, {})]
          })
        })]
      })
    }

    function Rw(KK) {
      let {
        schematic: wK,
        onSchematicUpdate: iK,
        onClose: aK,
        inSourceWorld: XK,
        presetGameCategory: rK
      } = KK;
      const {
        t: QK
      } = (0, VK.C)();

      function WK() {
        null === aK || void 0 === aK || aK()
      }
      const UK = (0, rw.c)(wK, {
        onNavigateAway: WK,
        inSourceWorld: XK,
        presetGameCategory: rK
      });
      return (0, pK.useEffect)((() => {
        null === iK || void 0 === iK || iK(UK.schematicData)
      }), [UK.schematicData, iK]), (0, eK.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, eK.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, eK.jsx)(AK.b, {
            onClick: WK,
            children: QK("worldBuilder:back")
          }), (0, eK.jsx)(vK.d, {
            icon: "rocket-launch",
            title: QK("worldBuilder:actionsSection"),
            disabled: !UK.formEnabled,
            children: (0, eK.jsx)(sK.c, {
              editor: UK
            })
          }), (0, eK.jsx)(jw, {
            editor: UK,
            onClose: WK
          })]
        }), (0, eK.jsx)(tw, {
          editor: UK
        })]
      })
    }

    function Pw(KK) {
      let {
        schematic: wK,
        onSchematicUpdate: iK,
        onClose: pK,
        inSourceWorld: AK,
        presetGameCategory: XK
      } = KK;
      aK.NotificationProvider.showCustomPopup({
        body: KK => (0, eK.jsx)(Rw, {
          schematic: wK,
          onSchematicUpdate: iK,
          onClose: KK,
          inSourceWorld: AK,
          presetGameCategory: XK
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: pK,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8781: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => tK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(1496),
      VK = iK(1884),
      rK = iK(1974),
      QK = iK(1862),
      WK = iK(1988),
      UK = iK(8788),
      vK = iK(1856),
      sK = iK(8803),
      jK = iK(1368);

    function tK(KK) {
      let {
        editor: wK,
        className: iK,
        publishRefusal: aK = null
      } = KK;
      const {
        t: tK
      } = (0, XK.C)(), {
        schematicData: RK,
        formEnabled: cK,
        publishFormEnabled: PK,
        publishSuspendedUntil: uK
      } = wK, YK = !cK || !PK, qK = (0, sK.h)(), [gK, IK] = (0, pK.useState)(!1), LK = () => {
        IK(!1)
      };
      return (0, jK.jsxs)("div", {
        className: AK()("PublishButtonContainer", iK),
        children: [wK.canEditSourceWorld && (0, jK.jsxs)(rK.f, {
          onClick: wK.editSourceWorld,
          disabled: !cK,
          children: [(0, jK.jsx)(VK.b, {
            name: "edit"
          }), " ", tK("worldBuilder:editSourceWorld")]
        }), !RK.gamePublished && (0, jK.jsx)(QK.d, {
          tooltipInner: (0, jK.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== aK && void 0 !== aK ? aK : tK("worldBuilder:publishAsGameDescription")
          }),
          children: (0, jK.jsxs)(rK.k, {
            onClick: () => {
              if (!0 !== RK.isStarterAutoExport) return wK.saveSchematic(!0);
              IK(!0)
            },
            disabled: YK || null !== aK || null !== uK,
            children: [(0, jK.jsx)(VK.b, {
              name: "rocket-launch"
            }), " ", tK("worldBuilder:publishAsGame"), " ", (0, jK.jsx)(VK.b, {
              name: "info-circle"
            })]
          })
        }), !0 === RK.gamePublished && (0, jK.jsxs)(jK.Fragment, {
          children: [(0, jK.jsx)(QK.d, {
            tooltipInner: (0, jK.jsx)("div", {
              className: "PublishButtonTooltip",
              children: tK("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, jK.jsxs)(rK.R, {
              onClick: wK.unpublishSchematic,
              disabled: YK,
              children: [(0, jK.jsx)(VK.b, {
                name: "rocket-launch"
              }), " ", tK("worldBuilder:unpublishAsGame"), " ", (0, jK.jsx)(VK.b, {
                name: "info-circle"
              })]
            })
          }), (0, jK.jsxs)(rK.f, {
            onClick: wK.playGame,
            disabled: YK,
            children: [(0, jK.jsx)(VK.b, {
              name: "joystick"
            }), " ", tK("general:playGame")]
          })]
        }), !cK && (0, jK.jsx)(WK.e, {
          loaderType: "Secondary"
        }), !RK.gamePublished && null !== uK && (0, jK.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: qK(uK)
        }), wK.askingPublishingPolicy && (0, jK.jsx)(UK.c, {
          onAnswer: wK.answerPublishingPolicy
        }), gK && (0, jK.jsx)(vK.f, {
          close: LK,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: LK
          }
        })]
      })
    }
  },
  8845: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      f: () => AK
    });
    var pK = iK(1505),
      aK = iK(2018);
    async function AK(KK, wK) {
      try {
        return await aK.e.getGame(KK, wK, !0)
      } catch (iK) {
        if ((0, aK.f)(iK)) throw iK;
        return console.error("Failed to get game, asking again", iK), await aK.e.getGame(KK, wK, !0)
      }
    }
    async function XK(KK) {
      const wK = await fetch(`${pK.clientSideServerUrls.s3Url}/${KK}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === wK.status || 403 === wK.status) return null;
      if (!wK.ok) throw new Error(`Failed to download the texture pack (${wK.status})`);
      return await wK.json()
    }
  },
  8803: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => VK,
      g: () => rK,
      h: () => QK
    });
    var pK = iK(59),
      aK = iK(2018),
      AK = iK(1496),
      XK = iK(1397);

    function VK() {
      let KK = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: wK
      } = (0, XK.c)(), [iK, AK] = (0, pK.useState)((() => ({
        loading: KK && wK.isLoggedIn(),
        eligibility: null
      })));
      if ((0, pK.useEffect)((() => {
          if (!KK || !wK.isLoggedIn()) return void AK({
            loading: !1,
            eligibility: null
          });
          let iK = !1;
          return aK.e.getCreatorEligibility(wK).then((KK => {
            iK || AK({
              loading: !1,
              eligibility: KK
            })
          })).catch((KK => {
            console.warn("Failed to load creator eligibility", KK), iK || AK({
              loading: !1,
              eligibility: null
            })
          })), () => {
            iK = !0
          }
        }), [wK, KK]), null === iK.eligibility) return iK;
      const VK = Date.now(),
        {
          thumbnailUploadWait: rK,
          publishSuspendedUntil: QK
        } = iK.eligibility;
      return {
        loading: iK.loading,
        eligibility: {
          thumbnailUploadWait: null !== rK && rK.until > VK ? rK : null,
          publishSuspendedUntil: null !== QK && QK > VK ? QK : null
        }
      }
    }

    function rK() {
      const {
        t: KK,
        selectedLanguage: wK
      } = (0, AK.C)();
      return (iK, pK) => KK(iK, {
        date: (0, AK.g)(wK.code, iK, pK, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function QK() {
      const {
        t: KK,
        selectedLanguage: wK
      } = (0, AK.C)();
      return iK => {
        const pK = "worldBuilder:publishSuspended";
        return KK(pK, {
          date: (0, AK.g)(wK.code, pK, iK, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8904: (KK, wK, iK) => {
    iK.d(wK, {
      c: () => uK
    });
    var pK = iK(59),
      aK = iK(110),
      AK = iK(140),
      XK = iK(414),
      VK = iK(3870),
      rK = iK(2069),
      QK = iK(26),
      WK = iK(2742),
      UK = iK(2018),
      vK = iK(3254),
      sK = iK(1854),
      jK = iK(2219),
      tK = iK(1397),
      RK = iK(2029),
      cK = iK(8803);

    function PK(KK, wK) {
      return {
        schematicId: KK.schematicId,
        name: KK.name,
        description: KK.description,
        gamePublished: wK,
        gameCategory: KK.gameCategory,
        defaultGamemode: KK.defaultGamemode,
        voidDeathHeight: KK.voidDeathHeight,
        disableKeepInventory: KK.disableKeepInventory,
        disableTpRequests: KK.disableTpRequests,
        disableLobbySpawn: KK.disableLobbySpawn,
        disableMobs: KK.disableMobs,
        disableSpawnProtection: KK.disableSpawnProtection,
        disableFallDamage: KK.disableFallDamage,
        worldBorder: KK.worldBorder,
        hideLobbyCode: KK.hideLobbyCode,
        enableSmpMarketplace: KK.enableSmpMarketplace,
        enableSurvivalGuns: KK.enableSurvivalGuns,
        enableSpawnReset: KK.enableSpawnReset,
        enableDayNight: KK.enableDayNight,
        persistWorld: KK.persistWorld,
        persistInventory: KK.persistInventory
      }
    }

    function uK(KK) {
      var wK, iK;
      let {
        onNavigateAway: uK,
        inSourceWorld: YK = !1,
        canManage: qK = !0,
        presetGameCategory: gK = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: IK
      } = (0, tK.c)(), LK = (0, RK.useNavigatePreserveSearch)(), [HK, hK] = (0, pK.useState)({
        ...KK,
        gameCategory: null !== gK && void 0 !== gK ? gK : KK.gameCategory
      }), [NK, bK] = (0, pK.useState)("Enter"), [CK, DK] = (0, pK.useState)(void 0), [JK, MK] = (0, pK.useState)(!1), OK = (0, pK.useRef)(PK(KK, KK.gamePublished)), dK = (0, pK.useRef)(void 0), fK = "Enter" === NK, eK = null !== (wK = null === (iK = (0, cK.e)(qK).eligibility) || void 0 === iK ? void 0 : iK.publishSuspendedUntil) && void 0 !== wK ? wK : null, oK = IK.playerHasRank("developer") || IK.playerHasRank("admin") || "Enter" === NK && !1 !== HK.schematicContainsSpawnBlock, FK = void 0 !== CK && CK !== dK.current || JSON.stringify(PK(HK, HK.gamePublished)) !== JSON.stringify(OK.current);

      function ZK(KK, wK) {
        hK((iK => ({
          ...iK,
          [KK]: wK
        })))
      }
      const xK = (0, pK.useCallback)((KK => {
        dK.current = KK, DK(KK)
      }), []);

      function yK() {
        return (0, rK.D)((0, AK.B)(HK.schematicId), HK)
      }

      function zK(KK, wK) {
        bK("Loading");
        const iK = PK(HK, KK),
          pK = CK !== dK.current ? CK : void 0;
        UK.e.updateSchematic(IK, iK, pK, wK).then((wK => {
          let {
            customTexturePackKey: pK
          } = wK;
          bK("Success"), ZK("customTexturePackKey", pK), OK.current = iK, dK.current = void 0, DK(void 0), !KK || HK.gamePublished || uK || jK.i.showGamePublished(HK.name, yK()), setTimeout((() => {
            ZK("gamePublished", KK), bK("Enter")
          }), 1e3)
        })).catch((KK => {
          if (KK instanceof XK.b && KK.errorMessageForUser === VK.K && void 0 === wK) return bK("Enter"), void MK(!0);
          var iK;
          (console.error("Failed to save schematic:", KK), bK("Error"), KK instanceof XK.b && KK.errorMessageForUser) && sK.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: KK.errorMessageForUser,
            textOpts: {
              subtitle: null !== (iK = KK.errorMessageTranslationParams) && void 0 !== iK ? iK : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            bK("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: HK,
        updateSchematicData: ZK,
        setTexturePack: DK,
        initializeTexturePack: xK,
        updateState: NK,
        formEnabled: fK,
        publishFormEnabled: oK,
        hasUnsavedChanges: FK,
        publishSuspendedUntil: eK,
        canEditSourceWorld: !YK,
        saveSchematic: zK,
        unpublishSchematic: function() {
          sK.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((KK => {
            !0 === KK && zK(!1)
          }))
        },
        askingPublishingPolicy: JK,
        answerPublishingPolicy: function(KK) {
          MK(!1), KK && zK(!0, VK.O)
        },
        editSourceWorld: function() {
          bK("Loading"), vK.d.getSourceWorld(HK.schematicId).then((KK => {
            WK.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, QK.p)("other"), LK((0, aK.d)("classic", KK)), null === uK || void 0 === uK || uK()
          })).catch((KK => {
            console.error("Failed to get source world:", KK), bK("Error"), setTimeout((() => {
              bK("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          WK.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), LK(yK()), null === uK || void 0 === uK || uK()
        }
      }
    }
  },
  8796: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => rK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(2357),
      VK = iK(1368);

    function rK(KK) {
      let {
        children: wK,
        className: iK,
        padDefaultFocus: aK = !1,
        onScrolledToEnd: rK
      } = KK;
      const QK = (0, pK.useRef)(null),
        {
          after: WK
        } = (0, XK.f)(QK, "y");
      return (0, pK.useEffect)((() => {
        WK || null === rK || void 0 === rK || rK()
      }), [WK, rK]), (0, VK.jsx)("div", {
        ref: QK,
        className: AK()("ScrollToEndText", iK, {
          ScrollToEndTextMoreBelow: WK
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": aK || void 0,
        children: wK
      })
    }
  },
  8767: () => {}
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);