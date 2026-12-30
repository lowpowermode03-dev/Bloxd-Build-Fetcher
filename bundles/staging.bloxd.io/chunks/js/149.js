export const id = 149;
export const ids = [149];
export const modules = {
  8714: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => yD,
      i: () => uD,
      j: () => SD
    });
    var cD = aD(1583),
      mD = (aD(8716), aD(1522)),
      kD = aD(1399),
      TD = aD.n(kD),
      vD = aD(1883),
      nD = (aD(70), aD(7544)),
      sD = aD(1911),
      ID = aD(1435);

    function uD(DD) {
      let {
        children: ED,
        label: aD,
        className: kD,
        circleInfoText: nD,
        disabled: uD,
        onLabelClick: yD
      } = DD;
      const {
        t: SD
      } = (0, mD.H)(), CD = (0, ID.jsxs)(cD.c, {
        level: 2,
        surface: "panel",
        className: TD()("Label", {
          ClickableLabel: void 0 !== yD
        }),
        "data-click-sound": void 0 === yD || uD ? void 0 : "on",
        onClick: yD,
        children: [SD(aD), nD && (0, ID.jsx)(sD.e, {
          name: "circle-info"
        })]
      });
      return (0, ID.jsxs)("div", {
        className: TD()("LabeledInput", {
          [kD]: kD,
          DisabledLabelInput: uD
        }),
        children: [nD && (0, ID.jsx)(vD.d, {
          tooltipInner: (0, ID.jsx)("div", {
            className: "LabeledInputTooltip",
            children: SD(nD)
          }),
          children: CD
        }), !nD && CD, ED]
      })
    }

    function yD(DD) {
      let {
        checked: ED,
        setChecked: aD,
        disabled: mD = !1,
        ariaLabel: kD
      } = DD;
      return (0, ID.jsx)(cD.c, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": mD || void 0,
        onClick: DD => {
          mD || aD(!ED)
        },
        children: (0, ID.jsx)(nD.d, {
          checked: ED,
          onChange: DD => {
            aD(DD.target.checked)
          },
          disabled: mD,
          ariaLabel: kD
        })
      })
    }

    function SD(DD) {
      let {
        checked: ED,
        setChecked: aD,
        disabled: cD
      } = DD;
      return (0, ID.jsx)("div", {
        className: TD()("SwitchContainer", {
          SwitchContainerDisabled: cD
        }),
        "data-click-sound": cD ? void 0 : "on",
        onClick: () => {
          cD || aD(!ED)
        },
        children: (0, ID.jsx)(nD.d, {
          checked: ED,
          onChange: DD => {
            aD(DD.target.checked)
          },
          disabled: !!cD
        })
      })
    }
  },
  8719: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(8726),
      TD = aD(1522),
      vD = aD(1583),
      nD = aD(1435);
    const sD = [...kD.m, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function ID(DD) {
      const {
        disabled: ED,
        hideWrapper: aD
      } = DD, {
        t: cD
      } = (0, TD.H)(), mD = (DD.advancedMode ? sD.map((ED => [ED, DD.callbacks[ED]])) : kD.m.map((ED => [ED, DD.callbacks[ED]]))).map((DD => {
        let [aD, cD] = DD;
        return (0, nD.jsx)(uD, {
          plugin: aD,
          callbacks: cD,
          disabled: ED
        }, aD)
      }));
      return aD ? (0, nD.jsx)("div", {
        className: "PluginsGrid",
        children: mD
      }) : (0, nD.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, nD.jsx)("div", {
          className: "SectionTitle",
          children: cD("worldBuilder:pluginsSection")
        }), (0, nD.jsx)(vD.c, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: mD
        })]
      })
    }

    function uD(DD) {
      let {
        plugin: ED,
        callbacks: {
          isEnabled: aD,
          nG: cD
        },
        disabled: kD
      } = DD;
      const {
        t: sD
      } = (0, TD.H)(), ID = aD();
      return (0, nD.jsxs)(vD.c, {
        level: 2,
        className: mD()("PluginCard", {
          PluginCardEnabled: ID,
          PluginCardDisabledForm: kD
        }),
        "data-pad-focusable": !0,
        "aria-disabled": kD || void 0,
        onClick: () => {
          kD || cD(!ID)
        },
        children: [(0, nD.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, nD.jsx)("img", {
            src: `/textures/games/classic/customGames/${ED}.png`,
            alt: ED
          })
        }), (0, nD.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, nD.jsx)("div", {
            className: "PluginCardTitle",
            children: sD(yD[ED])
          }), (0, nD.jsx)("div", {
            className: "PluginCardDescription",
            children: sD(SD[ED])
          })]
        }), (0, nD.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: sD(ID ? "general:on" : "general:off")
        })]
      })
    }
    const yD = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      SD = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8746: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1522),
      TD = aD(1911),
      vD = aD(1435);

    function nD(DD) {
      let {
        textKey: ED,
        allowed: aD
      } = DD;
      const {
        t: cD
      } = (0, kD.H)();
      return (0, vD.jsxs)("li", {
        className: mD()("PolicyListItem", aD ? "Allowed" : "NotAllowed"),
        children: [(0, vD.jsx)(TD.e, {
          name: aD ? "check" : "x"
        }), (0, vD.jsx)("span", {
          children: cD(ED)
        })]
      })
    }

    function sD(DD) {
      let {
        allowed: ED,
        notAllowed: aD
      } = DD;
      return (0, vD.jsxs)("ul", {
        className: "PolicyList",
        children: [ED.map((DD => (0, vD.jsx)(nD, {
          textKey: DD,
          allowed: !0
        }, DD))), aD.map((DD => (0, vD.jsx)(nD, {
          textKey: DD,
          allowed: !1
        }, DD)))]
      })
    }
  },
  8738: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => jD,
      g: () => VD
    });
    var cD = aD(70),
      mD = aD(3916),
      kD = aD(1522),
      TD = aD(8714),
      vD = aD(1911),
      nD = aD(1877),
      sD = aD(2012),
      ID = aD(8743),
      uD = aD(8746),
      yD = aD(1435);
    const SD = mD.B.map((DD => `worldBuilder:publishingPolicy_${DD}`)),
      CD = Object.keys(mD.E).map((DD => `worldBuilder:publishingPolicy_${DD}`));

    function FD(DD) {
      let {
        onScrolledToEnd: ED
      } = DD;
      return (0, yD.jsx)(ID.b, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: ED,
        children: (0, yD.jsx)(uD.e, {
          allowed: SD,
          notAllowed: CD
        })
      })
    }

    function jD(DD) {
      let {
        onAnswer: ED
      } = DD;
      const [aD, mD] = (0, cD.useState)(!1), [kD, vD] = (0, cD.useState)(!1), sD = (0, cD.useCallback)((() => {
        vD(!0)
      }), []);
      return (0, yD.jsxs)(nD.h, {
        close: () => {
          ED(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !aD,
          onClick: () => {
            ED(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            ED(!1)
          }
        },
        children: [(0, yD.jsx)(FD, {
          onScrolledToEnd: sD
        }), (0, yD.jsx)(TD.i, {
          className: "PublishingPolicyAgree",
          label: kD ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !kD,
          onLabelClick: () => {
            mD(!aD)
          },
          children: (0, yD.jsx)(TD.e, {
            checked: aD,
            setChecked: mD,
            disabled: !kD
          })
        })]
      })
    }

    function VD() {
      const {
        t: DD
      } = (0, kD.H)(), [ED, aD] = (0, cD.useState)(!1);
      return (0, yD.jsxs)(yD.Fragment, {
        children: [(0, yD.jsxs)(sD.Y, {
          className: "PublishingPolicyLink",
          onClick: () => {
            aD(!0)
          },
          children: [(0, yD.jsx)(vD.e, {
            name: "shield-halved"
          }), " ", DD("worldBuilder:publishingPolicy")]
        }), ED && (0, yD.jsx)(nD.h, {
          close: () => {
            aD(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, yD.jsx)(FD, {})
        })]
      })
    }
  },
  8710: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => FD,
      e: () => jD,
      h: () => eD
    });
    aD(70);
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(442),
      TD = aD(8726),
      vD = aD(727),
      nD = aD(8714),
      sD = aD(6082),
      ID = aD(1911),
      uD = aD(1522),
      yD = aD(8719),
      SD = aD(1583),
      CD = aD(1435);

    function FD(DD) {
      let {
        icon: ED,
        title: aD,
        disabled: cD,
        children: kD
      } = DD;
      return (0, CD.jsxs)(SD.c, {
        level: 3,
        surface: "control",
        className: mD()("ManageCard", {
          ManageCardDisabled: cD
        }),
        children: [(0, CD.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, CD.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, CD.jsx)(ID.e, {
              name: ED
            })
          }), (0, CD.jsx)("div", {
            children: (0, CD.jsx)("h2", {
              className: "ManageCardTitle",
              children: aD
            })
          })]
        }), (0, CD.jsxs)("div", {
          className: "ManageCardBody",
          children: [kD, cD && (0, CD.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function jD(DD) {
      let {
        label: ED,
        caption: aD,
        problem: cD,
        children: mD
      } = DD;
      return (0, CD.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== ED && (0, CD.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: ED
        }), mD, cD && (0, CD.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: cD
        }), !cD && aD && (0, CD.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: aD
        })]
      })
    }

    function VD(DD) {
      let {
        label: ED,
        caption: aD,
        disabled: cD,
        children: kD
      } = DD;
      return (0, CD.jsxs)("div", {
        className: mD()("ManageField", {
          ManageFieldDisabled: cD
        }),
        children: [(0, CD.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, CD.jsx)("div", {
            className: "ManageFieldLabel",
            children: ED
          }), (0, CD.jsx)("div", {
            className: "ManageFieldCaption",
            children: aD
          })]
        }), (0, CD.jsx)("div", {
          className: "ManageFieldControl",
          children: kD
        })]
      })
    }

    function eD(DD) {
      var ED, aD;
      let {
        schematicData: cD,
        updateSchematicData: mD,
        publishFormEnabled: ID,
        formEnabled: SD
      } = DD;
      const {
        t: jD
      } = (0, uD.H)(), eD = !ID, bD = {
        tpRequests: {
          isEnabled: () => !cD.disableTpRequests,
          nG: DD => mD("disableTpRequests", !DD)
        },
        spawnProtection: {
          isEnabled: () => !cD.disableSpawnProtection,
          nG: DD => mD("disableSpawnProtection", !DD)
        },
        spawnReset: {
          isEnabled: () => !!cD.enableSpawnReset,
          nG: DD => mD("enableSpawnReset", DD)
        },
        smpMarketplace: {
          isEnabled: () => !!cD.enableSmpMarketplace,
          nG: DD => mD("enableSmpMarketplace", DD)
        },
        survivalGuns: {
          isEnabled: () => !!cD.enableSurvivalGuns,
          nG: DD => mD("enableSurvivalGuns", DD)
        },
        fallDamage: {
          isEnabled: () => !cD.disableFallDamage,
          nG: DD => mD("disableFallDamage", !DD)
        },
        dayNight: {
          isEnabled: () => !!cD.enableDayNight,
          nG: DD => mD("enableDayNight", DD)
        }
      };
      return (0, CD.jsxs)(CD.Fragment, {
        children: [!1 === cD.schematicContainsSpawnBlock && (0, CD.jsx)("div", {
          className: "ManageWarningBanner",
          children: jD("worldBuilder:mustContainSpawnBlock")
        }), (0, CD.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, CD.jsxs)(FD, {
            icon: "globe",
            title: jD("worldBuilder:worldRulesSection"),
            disabled: !SD,
            children: [(0, CD.jsx)(VD, {
              label: jD("classic:defaultGamemode"),
              caption: jD("classic:defaultGamemodeDescription"),
              disabled: eD,
              children: (0, CD.jsx)(sD.c, {
                controlClassName: "ManageDropdown",
                options: TD.E.map((DD => ({
                  value: DD,
                  label: kD.B[DD]
                }))),
                value: cD.defaultGamemode,
                onChange: DD => mD("defaultGamemode", DD.value)
              })
            }), (0, CD.jsx)(VD, {
              label: jD("classic:voidDeathHeight"),
              caption: jD("classic:voidDeathHeightDescription"),
              disabled: eD,
              children: (0, CD.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, CD.jsx)("input", {
                  type: "number",
                  max: vD.E,
                  value: null !== (ED = cD.voidDeathHeight) && void 0 !== ED ? ED : "",
                  onChange: DD => {
                    const ED = parseInt(DD.target.value);
                    mD("voidDeathHeight", ED)
                  }
                }), (0, CD.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: jD("worldBuilder:blocksUnit")
                })]
              })
            }), (0, CD.jsx)(VD, {
              label: jD("classic:worldBorder"),
              caption: jD("classic:worldBorderDescription"),
              disabled: eD,
              children: (0, CD.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, CD.jsx)("input", {
                  type: "number",
                  min: vD.I,
                  max: vD.F,
                  placeholder: jD("worldBuilder:noWorldBorderLimit"),
                  value: null !== (aD = cD.worldBorder) && void 0 !== aD ? aD : "",
                  onChange: DD => {
                    const ED = parseInt(DD.target.value);
                    mD("worldBorder", isNaN(ED) ? null : ED)
                  }
                }), (0, CD.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: jD("worldBuilder:blocksUnit")
                })]
              })
            }), (0, CD.jsx)(VD, {
              label: jD("classic:disableMobs"),
              caption: jD("classic:disableMobsDescription"),
              disabled: eD,
              children: (0, CD.jsx)(nD.j, {
                checked: cD.disableMobs,
                setChecked: DD => mD("disableMobs", DD),
                disabled: eD
              })
            })]
          }), (0, CD.jsxs)(FD, {
            icon: "user-group",
            title: jD("worldBuilder:playerAndLobbySection"),
            disabled: !SD,
            children: [(0, CD.jsx)(VD, {
              label: jD("classic:disableKeepInventory"),
              caption: jD("classic:disableKeepInventoryDescription"),
              disabled: eD,
              children: (0, CD.jsx)(nD.j, {
                checked: cD.disableKeepInventory,
                setChecked: DD => mD("disableKeepInventory", DD),
                disabled: eD
              })
            }), (0, CD.jsx)(VD, {
              label: jD("classic:persistInventory"),
              caption: jD("classic:persistInventoryDescription"),
              disabled: eD,
              children: (0, CD.jsx)(sD.c, {
                controlClassName: "ManageDropdown",
                options: TD.p.map((DD => ({
                  value: DD,
                  label: kD.g[DD]
                }))),
                value: cD.persistInventory,
                onChange: DD => mD("persistInventory", DD.value)
              })
            }), (0, CD.jsx)(VD, {
              label: jD("classic:persistWorld"),
              caption: jD("classic:persistWorldDescription"),
              disabled: eD,
              children: (0, CD.jsx)(nD.j, {
                checked: cD.persistWorld,
                setChecked: DD => mD("persistWorld", DD),
                disabled: eD
              })
            }), (0, CD.jsx)(VD, {
              label: jD("classic:disableLobbySpawn"),
              caption: jD("classic:disableLobbySpawnDescription"),
              disabled: eD,
              children: (0, CD.jsx)(nD.j, {
                checked: cD.disableLobbySpawn,
                setChecked: DD => mD("disableLobbySpawn", DD),
                disabled: eD
              })
            }), (0, CD.jsx)(VD, {
              label: jD("classic:hideLobbyCode"),
              caption: jD("classic:hideLobbyCodeDescription"),
              disabled: eD,
              children: (0, CD.jsx)(nD.j, {
                checked: cD.hideLobbyCode,
                setChecked: DD => mD("hideLobbyCode", DD),
                disabled: eD
              })
            })]
          })]
        }), (0, CD.jsx)(FD, {
          icon: "layer-group",
          title: jD("worldBuilder:pluginsSection"),
          disabled: !SD,
          children: (0, CD.jsx)(yD.c, {
            callbacks: bD,
            disabled: eD,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8705: (DD, ED, aD) => {
    aD.d(ED, {
      g: () => jE,
      b: () => FE,
      e: () => CE,
      j: () => VE
    });
    var cD = aD(70),
      mD = aD(1870),
      kD = aD(2012),
      TD = aD(2361),
      vD = aD(1522),
      nD = aD(2025),
      sD = aD(1883),
      ID = aD(1911),
      uD = aD(715),
      yD = aD(8710),
      SD = aD(8731),
      CD = aD(1399),
      FD = aD.n(CD),
      jD = aD(2154),
      VD = aD(2062),
      eD = aD(3166),
      bD = aD(1454),
      WD = aD(8683),
      wD = aD(8762),
      MD = aD(7544),
      AD = aD(2017),
      PD = aD(8755),
      ND = aD(8746),
      GD = aD(1642),
      tD = aD(2536),
      KD = aD(412),
      HD = aD(2308);
    const QD = 2048,
      rD = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      qD = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class BD extends Error {}
    class JD extends Error {}
    class RD extends Error {}
    var XD = aD(1435);
    const oD = 50,
      LD = .3;

    function xD(DD, ED) {
      const aD = document.createElement("canvas"),
        {
          width: cD,
          height: mD
        } = function(DD, ED) {
          const aD = Math.min(1, QD / Math.max(DD, ED));
          return {
            width: Math.max(1, Math.round(DD * aD)),
            height: Math.max(1, Math.round(ED * aD))
          }
        }(DD.naturalWidth, DD.naturalHeight);
      aD.width = cD, aD.height = mD;
      const kD = aD.getContext("2d");
      if (!kD) throw new Error(`No 2d context for a ${cD}x${mD} canvas`);
      kD.imageSmoothingQuality = "high", kD.drawImage(DD, 0, 0, cD, mD);
      let TD = .92,
        vD = aD.toDataURL("image/jpeg", TD);
      for (; .75 * vD.length > ED && TD > .05;) TD -= .05, vD = aD.toDataURL("image/jpeg", TD);
      if (!vD.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${cD}x${mD} canvas`);
      return {
        dataUrl: vD,
        finalQuality: TD
      }
    }
    async function iD(DD) {
      const ED = await
      function(DD) {
        return new Promise(((ED, aD) => {
          const cD = new FileReader;
          cD.onload = () => ED(cD.result), cD.onerror = () => {
            var DD;
            return aD(null !== (DD = cD.error) && void 0 !== DD ? DD : new Error("Couldn't read the file"))
          }, cD.readAsDataURL(DD)
        }))
      }(DD), aD = await
      function(DD) {
        return new Promise(((ED, aD) => {
          const cD = new Image;
          cD.onload = () => ED(cD), cD.onerror = () => aD(new RD("Failed to load image")), cD.src = DD
        }))
      }(ED);
      if (0 === aD.naturalWidth || 0 === aD.naturalHeight) throw new RD(`Image has no size (${aD.naturalWidth}x${aD.naturalHeight})`);
      if (aD.naturalHeight > aD.naturalWidth) throw new BD;
      const cD = 1024 * oD,
        {
          dataUrl: mD,
          finalQuality: kD
        } = xD(aD, cD);
      if (Math.ceil(.75 * mD.length) > cD) throw new JD;
      return {
        base64Jpg: mD,
        heavilyCompressed: kD < LD
      }
    }

    function zD(DD) {
      var ED;
      let {
        schematicId: aD,
        hasReadUploadPolicy: mD,
        onPolicyValidationError: nD,
        onThumbnailReady: sD
      } = DD;
      const {
        t: yD
      } = (0, vD.H)(), [SD, CD] = (0, cD.useState)(null), [jD, VD] = (0, cD.useState)(""), [eD, bD] = (0, cD.useState)(""), [WD, AD] = (0, cD.useState)(!0), [PD, ND] = (0, cD.useState)(!1), GD = (0, cD.useRef)(!1), [QD, oD] = (0, cD.useState)(null), [LD, xD] = (0, cD.useState)(!1), [zD, fD] = (0, cD.useState)(!1), lD = (0, cD.useRef)(0), hD = DD => (oD(null), xD(!1), CD(null), VD(DD), ++lD.current), {
        getRootProps: YD,
        getInputProps: UD,
        isDragActive: pD
      } = (0, wD.b)({
        accept: {
          "image/*": rD
        },
        multiple: !1,
        onDropRejected: DD => {
          DD.some((DD => DD.errors.some((DD => "file-invalid-type" === DD.code)))) && (hD(""), oD(yD("feedback:fileTypeImages")))
        },
        onDrop: async DD => {
          if (0 === DD.length) return;
          const ED = DD[0],
            aD = hD(ED.name);
          try {
            const DD = await iD(ED);
            if (aD !== lD.current) return;
            CD(DD), xD(DD.heavilyCompressed)
          } catch (cD) {
            if (aD !== lD.current) return;
            const DD = function(DD, ED) {
              if (DD instanceof BD) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (DD instanceof JD) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (DD instanceof RD) {
                const DD = ED.name.toLowerCase();
                return qD.has(ED.type) || rD.some((ED => DD.endsWith(ED))) ? {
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
            }(cD, ED);
            null !== DD.reportCode && (0, tD.reportClientError)("uncaught", cD, DD.reportCode), oD(yD(DD.key, DD.params))
          }
        },
        useFsAccessApi: !1
      }), gD = jD.length <= 30 ? jD : `${jD.slice(0,27)}...`, ZD = null !== (ED = null === SD || void 0 === SD ? void 0 : SD.base64Jpg) && void 0 !== ED ? ED : null, OD = eD.trim(), dD = OD.length >= uD.k && OD.length <= uD.g, DE = zD && !SD && !QD, EE = zD && !dD;
      return (0, XD.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, XD.jsxs)("div", {
          ...YD({
            className: FD()("ThumbnailUploadDropzone", {
              ActiveDrag: pD,
              ValidationError: DE
            })
          }),
          children: [(0, XD.jsx)("input", {
            ...UD()
          }), !pD && ZD ? (0, XD.jsxs)(XD.Fragment, {
            children: [(0, XD.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, XD.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, XD.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, XD.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, XD.jsx)("img", {
                    src: ZD,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, XD.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, XD.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, XD.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, XD.jsx)("img", {
                    src: ZD,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, XD.jsxs)("div", {
              children: [(0, XD.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: gD
              }), (0, XD.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: yD("thumbnail:preview")
              })]
            })]
          }) : (0, XD.jsxs)(XD.Fragment, {
            children: [(0, XD.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, XD.jsx)(ID.e, {
                name: "image"
              })
            }), (0, XD.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: yD("thumbnail:dragImageHere")
            })]
          })]
        }), DE && (0, XD.jsx)("div", {
          className: "ThumbnailUploadError",
          children: yD("thumbnail:imageRequired")
        }), (0, XD.jsx)(TD.c, {
          className: FD()("ThumbnailUploadNameInput", {
            ValidationError: EE
          }),
          placeholderText: yD("thumbnail:thumbnailName"),
          defaultValue: eD,
          onValueChange: DD => {
            bD(DD)
          },
          maxLength: uD.g
        }), EE && (0, XD.jsx)("div", {
          className: "ThumbnailUploadError",
          children: yD("thumbnail:nameRequired", {
            min: uD.k,
            max: uD.g
          })
        }), (0, XD.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, XD.jsx)(MD.d, {
            checked: WD,
            onChange: DD => {
              AD(DD.target.checked)
            }
          }), yD("thumbnail:setAsThumbnailOnceApproved")]
        }), LD && (0, XD.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: yD("thumbnail:heavyCompressionWarning")
        }), QD && (0, XD.jsx)("div", {
          className: "ThumbnailUploadError",
          children: QD
        }), (0, XD.jsx)(kD.m, {
          disabled: PD,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (fD(!0), !GD.current && SD && dD && mD) {
              GD.current = !0, ND(!0), oD(null);
              try {
                await sD(SD.base64Jpg, OD, WD ? aD : null)
              } catch (DD) {
                const ED = function(DD) {
                  var ED;
                  if (DD instanceof KD.e && DD.errorMessageForUser) return {
                    key: DD.errorMessageForUser,
                    params: null !== (ED = DD.errorMessageTranslationParams) && void 0 !== ED ? ED : void 0,
                    reportCode: null
                  };
                  const aD = `thumbnail_upload_${(0,HD.e)(DD)}`;
                  return DD instanceof KD.e && 429 === DD.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: aD
                  } : (0, HD.b)(DD) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: aD
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: aD
                  }
                }(DD);
                null !== ED.reportCode && (0, tD.reportClientError)("uncaught", DD, ED.reportCode), oD(yD(ED.key, ED.params))
              } finally {
                GD.current = !1, ND(!1)
              }
            } else mD || nD()
          },
          children: yD(PD ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const fD = 2e3;

    function lD(DD) {
      let {
        schematicId: ED,
        ownedThumbnailCount: aD,
        onClose: mD,
        onThumbnailReady: kD
      } = DD;
      const {
        t: TD
      } = (0, vD.H)(), {
        userContext: sD
      } = (0, bD.d)(), [yD, SD] = (0, cD.useState)(!1), [CD, jD] = (0, cD.useState)(!1), [VD, eD] = (0, cD.useState)(!1), WD = (0, cD.useRef)(), {
        loading: wD,
        eligibility: tD
      } = (0, PD.e)(), KD = (0, PD.g)();
      (0, cD.useEffect)((() => () => {
        clearTimeout(WD.current)
      }), []);
      const HD = [];
      sD.isLoggedIn() || HD.push(TD("thumbnail:mustBeLoggedInToUpload")), aD >= uD.Q && HD.push(TD("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: uD.Q
      }));
      const QD = null === tD || void 0 === tD ? void 0 : tD.thumbnailUploadWait;
      if (QD && HD.push(KD("accountAge" === QD.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", QD.until)), !yD && HD.length > 0) return (0, XD.jsxs)(XD.Fragment, {
        children: [(0, XD.jsx)(GD.e, {
          role: "heading",
          "aria-level": 1,
          children: TD("thumbnail:cannotUploadThumbnail")
        }), (0, XD.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: HD.map((DD => (0, XD.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, XD.jsx)(ID.e, {
              name: "triangle-exclamation"
            }), (0, XD.jsx)("span", {
              children: DD
            })]
          }, DD)))
        })]
      });
      if (wD) return (0, XD.jsxs)(XD.Fragment, {
        children: [(0, XD.jsx)(GD.e, {
          role: "heading",
          "aria-level": 1,
          children: TD("thumbnail:uploadThumbnail")
        }), (0, XD.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, XD.jsx)(nD.c, {})
        })]
      });
      return (0, XD.jsxs)(XD.Fragment, {
        children: [(0, XD.jsx)(GD.e, {
          role: "heading",
          "aria-level": 1,
          children: TD("thumbnail:uploadThumbnail")
        }), (0, XD.jsxs)("div", {
          className: FD()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: yD
          }),
          children: [yD && (0, XD.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, XD.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, XD.jsx)(ID.e, {
                name: "check"
              }), (0, XD.jsx)(AD.c, {})]
            }), (0, XD.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: TD("thumbnail:thumbnailUploaded")
            })]
          }), (0, XD.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, XD.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, XD.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: TD("thumbnail:chooseImage", {
                  maxSizeKb: oD
                })
              }), (0, XD.jsx)(zD, {
                schematicId: ED,
                hasReadUploadPolicy: CD,
                onPolicyValidationError: () => {
                  eD(!0)
                },
                onThumbnailReady: async (DD, ED, aD) => {
                  await kD(DD, ED, aD), SD(!0), WD.current = setTimeout(mD, fD)
                }
              })]
            }), (0, XD.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, XD.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: TD("thumbnail:uploadPolicy")
              }), (0, XD.jsx)(ND.e, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, XD.jsxs)("label", {
                className: FD()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: VD && !CD
                }),
                children: [(0, XD.jsx)(MD.d, {
                  checked: CD,
                  onChange: DD => {
                    jD(DD.target.checked)
                  }
                }), TD("thumbnail:agreeToUploadPolicy")]
              }), VD && !CD && (0, XD.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: TD("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var hD = aD(1583);

    function YD(DD) {
      let {
        imageUrl: ED,
        thumbnailName: aD,
        onClose: cD
      } = DD;
      const {
        t: mD
      } = (0, vD.H)();
      return (0, XD.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, XD.jsx)(GD.e, {
          children: mD("thumbnail:deleteThumbnail")
        }), (0, XD.jsxs)(hD.c, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== ED && (0, XD.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: ED,
            alt: aD
          }), (0, XD.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: aD
          })]
        }), (0, XD.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: mD("thumbnail:deleteThumbnailConfirmation")
        }), (0, XD.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, XD.jsxs)(kD.R, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => cD(!0),
            children: [(0, XD.jsx)(ID.e, {
              name: "trash-can"
            }), " ", mD("general:delete")]
          }), (0, XD.jsx)(kD.i, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => cD(!1),
            children: mD("general:cancel")
          })]
        })]
      })
    }
    var UD = aD(140);
    const pD = ["thumbnail:policyFollowGuidelines"],
      gD = {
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
          policyRows: pD,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: pD,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: pD,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function ZD(DD) {
      let {
        rejectedThumbnails: ED,
        isAcknowledging: aD,
        onAcknowledge: cD
      } = DD;
      const {
        t: mD
      } = (0, vD.H)();
      return (0, XD.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, XD.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: mD("thumbnail:rejectedByModerators")
        }), ED.map((DD => (0, XD.jsx)(OD, {
          rejected: DD
        }, DD.thumbnail.id))), (0, XD.jsx)(kD.m, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: cD,
          disabled: aD,
          children: aD ? (0, XD.jsx)(nD.c, {}) : mD("thumbnail:gotIt")
        })]
      })
    }

    function OD(DD) {
      var ED;
      let {
        rejected: {
          thumbnail: aD,
          rejection: cD
        }
      } = DD;
      const {
        t: mD
      } = (0, vD.H)(), kD = null !== (ED = (0, UD.b)(gD, cD.policyId)) && void 0 !== ED ? ED : gD["custom-game-bad-thumbnail"], TD = new Date(cD.at).toLocaleDateString();
      return (0, XD.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, XD.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== aD.preview && (0, XD.jsx)("img", {
            src: aD.preview,
            alt: aD.name
          }), null === aD.preview && (0, XD.jsx)(ID.e, {
            name: "image-slash"
          })]
        }), (0, XD.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, XD.jsx)("div", {
            className: "RejectedThumbnailName",
            children: aD.name
          }), (0, XD.jsx)("div", {
            children: null !== cD.gameName ? mD("thumbnail:rejectedGameAndDate", {
              game: cD.gameName,
              date: TD
            }) : TD
          }), null !== cD.reason && (0, XD.jsx)("div", {
            children: mD("creatorModeration:moderatorNote", {
              reason: cD.reason
            })
          }), kD.policyRows.length > 0 && (0, XD.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: kD.policyRows.map((DD => (0, XD.jsxs)("li", {
              children: [(0, XD.jsx)(ID.e, {
                name: "x"
              }), (0, XD.jsx)("span", {
                children: mD(DD)
              })]
            }, DD)))
          }), (0, XD.jsxs)("div", {
            children: [null !== kD.example && null === cD.reason && `${mD(kD.example)} `, mD(kD.fix)]
          })]
        })]
      })
    }
    var dD = aD(1530);

    function DE(DD) {
      return null !== DD.preview ? DD.preview : DD.approved ? `${dD.clientSideServerUrls.s3Url}/${(0,jD.h)(DD.id)}` : null
    }

    function EE(DD) {
      return null !== DD.pendingKey ? {
        pendingKey: DD.pendingKey
      } : {
        thumbnailId: DD.id
      }
    }

    function aE(DD) {
      var ED, aD;
      let {
        schematicData: TD,
        updateSchematicData: sD,
        publishFormEnabled: uD,
        onClose: yD
      } = DD;
      const {
        t: SD
      } = (0, vD.H)(), {
        userContext: CD,
        isUserContextUpdating: jD
      } = (0, bD.d)(), wD = (0, eD.e)(), [MD, AD] = (0, cD.useState)([]), [PD, ND] = (0, cD.useState)([]), [GD, tD] = (0, cD.useState)(!0), [KD, HD] = (0, cD.useState)(!1), [QD, rD] = (0, cD.useState)(null !== (ED = TD.customThumbnailId) && void 0 !== ED ? ED : null), [qD, BD] = (0, cD.useState)(null), JD = (0, cD.useRef)(null !== (aD = TD.customThumbnailId) && void 0 !== aD ? aD : null), RD = (0, cD.useRef)(0), oD = (0, cD.useRef)(null), LD = (0, cD.useRef)(null), xD = (0, cD.useRef)(null), iD = (0, cD.useRef)(!1);

      function zD(DD, ED) {
        xD.current && (clearTimeout(xD.current), xD.current = null), BD(DD), null !== DD && ED && (xD.current = setTimeout((() => {
          BD(null), xD.current = null
        }), 5e3))
      }(0, cD.useEffect)((() => () => {
        clearTimeout(LD.current), clearTimeout(xD.current)
      }), []);
      const fD = (0, cD.useCallback)((() => {
        tD(!0), VD.b.getOwnedThumbnails(CD).then((DD => {
          const ED = [],
            aD = [];
          for (const cD of DD.thumbnails) cD.rejection ? ED.push({
            thumbnail: cD,
            rejection: cD.rejection
          }) : aD.push(cD);
          ED.sort(((DD, ED) => ED.rejection.at - DD.rejection.at)), aD.sort(((DD, ED) => {
            const aD = DD.approved ? 1 : 0,
              cD = (ED.approved ? 1 : 0) - aD;
            return 0 !== cD ? cD : ED.lastUpdatedAt - DD.lastUpdatedAt
          })), ND(ED), AD(aD)
        })).catch((DD => {
          console.error("Failed to fetch thumbnails:", DD)
        })).finally((() => {
          tD(!1)
        }))
      }), [CD]);
      async function UD(DD, ED, aD) {
        return VD.b.uploadSchematicThumbnail(CD, DD, ED, aD).then((() => {
          zD({
            text: SD("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), fD()
        }))
      }

      function pD() {
        RD.current = Date.now(), LD.current = null;
        const DD = oD.current;
        oD.current = null, zD({
          text: SD("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), VD.b.setSchematicThumbnail(CD, TD.schematicId, DD).then((() => {
          wD.current && (zD({
            text: SD("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), JD.current = DD, sD("customThumbnailId", DD), sD("customThumbnailBlurhash", void 0), sD("customThumbnailVariants", void 0))
        })).catch((DD => {
          wD.current && (zD({
            text: DD.errorMessageForUser ? SD(DD.errorMessageForUser, DD.errorMessageTranslationParams) : SD("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), rD(JD.current))
        }))
      }

      function gD(DD) {
        rD(DD), oD.current = DD;
        const ED = Date.now() - RD.current;
        ED >= 1e3 ? pD() : (zD({
          text: SD("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), LD.current || (LD.current = setTimeout((() => {
          pD()
        }), 1e3 - ED)))
      }
      return (0, cD.useEffect)((() => {
        !1 === jD && fD()
      }), [jD, fD]), (0, XD.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, XD.jsxs)("div", {
          className: "SectionTitle",
          children: [SD("thumbnail:gameThumbnail"), qD && (0, XD.jsx)("span", {
            className: FD()("ThumbnailActionMsg", `ThumbnailActionMsg--${qD.type}`),
            children: qD.text
          })]
        }), (0, XD.jsxs)(hD.c, {
          level: 2,
          className: "SectionBody",
          children: [PD.length > 0 && (0, XD.jsx)(ZD, {
            rejectedThumbnails: PD,
            isAcknowledging: KD,
            onAcknowledge: async function() {
              HD(!0);
              const DD = await Promise.allSettled(PD.map((DD => {
                let {
                  thumbnail: ED
                } = DD;
                return VD.b.deleteSchematicThumbnail(CD, EE(ED))
              })));
              if (!wD.current) return;
              HD(!1);
              const ED = DD.filter((DD => "rejected" === DD.status));
              ED.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", ED), zD({
                text: SD("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), fD()
            }
          }), (0, XD.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, XD.jsxs)(hD.c, {
              level: 3,
              surface: "raised",
              className: FD()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === QD
              }),
              "data-click-sound": "on",
              onClick: () => gD(null),
              children: [(0, XD.jsx)(WD.d, {
                game: {
                  schematicId: TD.schematicId,
                  imageBlurhash: TD.imageBlurhash
                }
              }), (0, XD.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: SD("general:default")
              })]
            }), GD && (0, XD.jsx)(nD.c, {}), MD.map((DD => {
              var ED;
              const aD = DE(DD);
              return (0, XD.jsxs)(hD.c, {
                level: 3,
                surface: "raised",
                className: FD()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: DD.approved && QD === DD.id,
                  ThumbnailGridItemPending: !DD.approved
                }),
                "data-click-sound": DD.approved ? "on" : void 0,
                onClick: () => {
                  DD.approved && gD(DD.id)
                },
                children: [null !== aD && (0, XD.jsx)("img", {
                  src: aD,
                  alt: DD.name
                }), (0, XD.jsx)(kD.R, {
                  className: "ThumbnailDeleteButton",
                  onClick: ED => async function(DD, ED) {
                    DD.stopPropagation();
                    const aD = await mD.NotificationProvider.showCustomPopup({
                        body: DD => (0, XD.jsx)(YD, {
                          imageUrl: DE(ED),
                          thumbnailName: ED.name,
                          onClose: ED => {
                            ED && (iD.current = !0), DD()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: yD
                      }).getResult(),
                      cD = iD.current;
                    iD.current = !1, cD && !0 === aD && (wD.current && zD({
                      text: SD("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), VD.b.deleteSchematicThumbnail(CD, EE(ED)).then((() => {
                      wD.current && (zD({
                        text: SD("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== ED.id && JD.current === ED.id && gD(null), fD())
                    })).catch((DD => {
                      wD.current && zD({
                        text: DD.errorMessageForUser ? SD(DD.errorMessageForUser, DD.errorMessageTranslationParams) : SD("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(ED, DD),
                  children: (0, XD.jsx)(ID.e, {
                    name: "trash-can"
                  })
                }), DD.approved && (0, XD.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: DD.name
                }), !DD.approved && (0, XD.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, XD.jsx)(ID.e, {
                    name: "hourglass-clock"
                  })
                }), !DD.approved && (0, XD.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [DD.name, (0, XD.jsx)("br", {}), SD("thumbnail:pendingApproval")]
                })]
              }, null !== (ED = DD.id) && void 0 !== ED ? ED : DD.pendingKey)
            })), (0, XD.jsxs)("div", {
              className: FD()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !uD
              }),
              "data-click-sound": uD ? "on" : void 0,
              onClick: () => {
                uD && function(DD) {
                  let {
                    schematicId: ED,
                    ownedThumbnailCount: aD,
                    onThumbnailReady: cD,
                    onClose: kD
                  } = DD;
                  mD.NotificationProvider.showCustomPopup({
                    body: DD => (0, XD.jsx)(lD, {
                      schematicId: ED,
                      ownedThumbnailCount: aD,
                      onClose: DD,
                      onThumbnailReady: cD
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: kD,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: TD.schematicId,
                  ownedThumbnailCount: MD.length,
                  onThumbnailReady: UD,
                  onClose: yD
                })
              },
              children: [(0, XD.jsx)(ID.e, {
                name: "plus"
              }), (0, XD.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: SD("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var cE = aD(3196),
      mE = aD(8782),
      kE = aD(8791),
      TE = aD(8800);

    function vE(DD) {
      let {
        schematicData: ED,
        setTexturePack: aD,
        initializeTexturePack: mD,
        publishFormEnabled: kD
      } = DD;
      const {
        t: TD
      } = (0, vD.H)(), [nD, sD] = (0, cD.useState)(null), [ID, uD] = (0, cD.useState)(null), [yD, SD] = (0, cD.useState)(!1), CD = (0, eD.e)(), jD = kD && !yD, VD = ED.customTexturePackKey;

      function bD(DD) {
        var ED;
        sD(DD.metaData.id), uD(null !== (ED = DD.metaData.fromFolderName) && void 0 !== ED ? ED : null), (DD.metaData.id !== cE.q.CUSTOM || DD.metaData.fromFolderName) && aD(DD)
      }
      return (0, cD.useEffect)((() => {
        VD && (SD(!0), (0, mE.e)(VD).then((DD => {
          var ED;
          CD.current && (DD ? (sD(DD.metaData.id), uD(null !== (ED = DD.metaData.fromFolderName) && void 0 !== ED ? ED : null), mD(DD)) : console.error(`No texture pack at ${VD}`))
        })).catch((DD => {
          console.error("Error fetching texture pack: ", DD)
        })).finally((() => {
          SD(!1)
        })))
      }), [VD, mD, CD]), (0, XD.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, XD.jsx)("div", {
          className: "SectionTitle",
          children: TD("customTexturePack:customTexturePack")
        }), (0, XD.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, XD.jsx)(hD.c, {
            level: 3,
            className: FD()("TexturePack", {
              Selected: null === nD && !yD,
              Disabled: !jD
            }),
            "data-click-sound": jD ? "on" : void 0,
            onClick: () => {
              jD && (sD(null), aD(null), uD(null))
            },
            children: (0, XD.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(cE.q).map((DD => (0, XD.jsx)(kE.g, {
            id: DD,
            isSelected: DD === nD,
            setSelected: bD,
            disabled: !jD
          }, DD)))]
        }), nD === cE.q.CUSTOM && (0, XD.jsx)(TE.b, {
          folderName: ID,
          onTexturePackUpdated: bD,
          disabled: !jD,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var nE = aD(8842),
      sE = aD(442),
      IE = aD(8714),
      uE = aD(6082);

    function yE(DD) {
      var ED;
      let {
        gameCategory: aD,
        setGameCategory: cD,
        disabled: mD
      } = DD;
      const TD = null !== (ED = (0, sE.tb)(aD)) && void 0 !== ED ? ED : "other";
      return (0, XD.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, XD.jsx)(IE.i, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: mD,
          children: (0, XD.jsx)(uE.c, {
            options: sE.fb.map((DD => ({
              value: DD,
              label: sE.cb[DD]
            }))),
            value: TD,
            onChange: DD => {
              DD.value !== TD && cD(sE.$[DD.value][0])
            }
          })
        }), (0, XD.jsx)(IE.i, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: mD,
          children: (0, XD.jsx)(hD.c, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: sE.$[TD].map((DD => (0, XD.jsx)(kD.Y, {
              active: DD === aD,
              onClick: () => {
                cD(DD)
              },
              children: (0, sE.sb)(DD)
            }, DD)))
          })
        })]
      })
    }
    var SE = aD(8738);

    function CE(DD) {
      let {
        editor: ED,
        onClose: aD
      } = DD;
      const {
        t: cD
      } = (0, vD.H)(), {
        schematicData: mD,
        updateSchematicData: kD,
        publishFormEnabled: nD,
        formEnabled: sD
      } = ED;
      return (0, XD.jsxs)(XD.Fragment, {
        children: [(0, XD.jsxs)(yD.d, {
          icon: "pen-to-square",
          title: cD("worldBuilder:basicsSection"),
          disabled: !sD,
          children: [(0, XD.jsx)(yD.e, {
            label: cD("general:name"),
            caption: cD("worldBuilder:schematicNameTagsHint"),
            children: (0, XD.jsx)(TD.c, {
              className: "SchematicPageName",
              defaultValue: mD.name,
              onValueChange: DD => kD("name", DD),
              placeholderText: cD("worldBuilder:schematicNamePlaceholder"),
              maxLength: uD.bb
            })
          }), (0, XD.jsx)(yD.e, {
            label: cD("general:description"),
            children: (0, XD.jsx)(TD.c, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: mD.description,
              onValueChange: DD => kD("description", DD),
              placeholderText: cD("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: uD.Z
            })
          }), (0, XD.jsx)(yE, {
            gameCategory: mD.gameCategory,
            setGameCategory: DD => kD("gameCategory", DD),
            disabled: !nD
          }), !0 === mD.gamePublished && (0, XD.jsx)(aE, {
            schematicData: mD,
            updateSchematicData: kD,
            publishFormEnabled: nD,
            onClose: function() {
              null === aD || void 0 === aD || aD()
            }
          }), (0, XD.jsx)(SE.g, {})]
        }), (0, XD.jsx)(yD.h, {
          schematicData: mD,
          updateSchematicData: kD,
          publishFormEnabled: nD,
          formEnabled: sD
        }), !0 === mD.gamePublished && (0, XD.jsx)(yD.d, {
          icon: "palette",
          title: cD("worldBuilder:texturePackSection"),
          disabled: !sD,
          children: (0, XD.jsx)(vE, {
            schematicData: mD,
            setTexturePack: ED.setTexturePack,
            initializeTexturePack: ED.initializeTexturePack,
            publishFormEnabled: nD
          })
        })]
      })
    }

    function FE(DD) {
      let {
        editor: ED
      } = DD;
      const {
        t: aD
      } = (0, vD.H)(), {
        schematicData: cD,
        formEnabled: mD,
        hasUnsavedChanges: TD,
        publishSuspendedUntil: uD
      } = ED, yD = (0, PD.k)(), SD = !0 === cD.gamePublished ? uD : null, CD = mD && TD && null === SD;
      return (0, XD.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== SD && (0, XD.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: yD(SD)
        }), mD && TD && null === SD && (0, XD.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, XD.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), aD("worldBuilder:unsavedChanges")]
        }), (0, XD.jsx)(sD.d, {
          tooltipInner: (0, XD.jsx)("div", {
            className: "SaveButtonTooltip",
            children: aD(mD && !TD ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, XD.jsxs)(kD.h, {
            className: "SaveChangesButton",
            onClick: () => ED.saveSchematic(cD.gamePublished),
            disabled: !CD,
            children: [(0, XD.jsxs)("span", {
              className: mD ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, XD.jsx)(ID.e, {
                name: "wrench"
              }), " ", aD("worldBuilder:saveChanges")]
            }), !mD && (0, XD.jsx)(nD.c, {})]
          })
        })]
      })
    }

    function jE(DD) {
      let {
        schematic: ED,
        onSchematicUpdate: aD,
        onClose: mD,
        inSourceWorld: TD,
        presetGameCategory: nD
      } = DD;
      const {
        t: sD
      } = (0, vD.H)();

      function ID() {
        null === mD || void 0 === mD || mD()
      }
      const uD = (0, nE.c)(ED, {
        onNavigateAway: ID,
        inSourceWorld: TD,
        presetGameCategory: nD
      });
      return (0, cD.useEffect)((() => {
        null === aD || void 0 === aD || aD(uD.schematicData)
      }), [uD.schematicData, aD]), (0, XD.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, XD.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, XD.jsx)(kD.d, {
            onClick: ID,
            children: sD("worldBuilder:back")
          }), (0, XD.jsx)(yD.d, {
            icon: "rocket-launch",
            title: sD("worldBuilder:actionsSection"),
            disabled: !uD.formEnabled,
            children: (0, XD.jsx)(SD.b, {
              editor: uD
            })
          }), (0, XD.jsx)(CE, {
            editor: uD,
            onClose: ID
          })]
        }), (0, XD.jsx)(FE, {
          editor: uD
        })]
      })
    }

    function VE(DD) {
      let {
        schematic: ED,
        onSchematicUpdate: aD,
        onClose: cD,
        inSourceWorld: kD,
        presetGameCategory: TD
      } = DD;
      mD.NotificationProvider.showCustomPopup({
        body: DD => (0, XD.jsx)(jE, {
          schematic: ED,
          onSchematicUpdate: aD,
          onClose: DD,
          inSourceWorld: kD,
          presetGameCategory: TD
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: cD,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8731: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => FD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(1522),
      vD = aD(1911),
      nD = aD(2012),
      sD = aD(1883),
      ID = aD(2025),
      uD = aD(8738),
      yD = aD(1877),
      SD = aD(8755),
      CD = aD(1435);

    function FD(DD) {
      let {
        editor: ED,
        className: aD,
        publishRefusal: mD = null
      } = DD;
      const {
        t: FD
      } = (0, TD.H)(), {
        schematicData: jD,
        formEnabled: VD,
        publishFormEnabled: eD,
        publishSuspendedUntil: bD
      } = ED, WD = !VD || !eD, wD = (0, SD.k)(), [MD, AD] = (0, cD.useState)(!1), PD = () => {
        AD(!1)
      };
      return (0, CD.jsxs)("div", {
        className: kD()("PublishButtonContainer", aD),
        children: [ED.canEditSourceWorld && (0, CD.jsxs)(nD.h, {
          onClick: ED.editSourceWorld,
          disabled: !VD,
          children: [(0, CD.jsx)(vD.e, {
            name: "edit"
          }), " ", FD("worldBuilder:editSourceWorld")]
        }), !jD.gamePublished && (0, CD.jsx)(sD.d, {
          tooltipInner: (0, CD.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== mD && void 0 !== mD ? mD : FD("worldBuilder:publishAsGameDescription")
          }),
          children: (0, CD.jsxs)(nD.m, {
            onClick: () => {
              if (!0 !== jD.isStarterAutoExport) return ED.saveSchematic(!0);
              AD(!0)
            },
            disabled: WD || null !== mD || null !== bD,
            children: [(0, CD.jsx)(vD.e, {
              name: "rocket-launch"
            }), " ", FD("worldBuilder:publishAsGame"), " ", (0, CD.jsx)(vD.e, {
              name: "info-circle"
            })]
          })
        }), !0 === jD.gamePublished && (0, CD.jsxs)(CD.Fragment, {
          children: [(0, CD.jsx)(sD.d, {
            tooltipInner: (0, CD.jsx)("div", {
              className: "PublishButtonTooltip",
              children: FD("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, CD.jsxs)(nD.R, {
              onClick: ED.unpublishSchematic,
              disabled: WD,
              children: [(0, CD.jsx)(vD.e, {
                name: "rocket-launch"
              }), " ", FD("worldBuilder:unpublishAsGame"), " ", (0, CD.jsx)(vD.e, {
                name: "info-circle"
              })]
            })
          }), (0, CD.jsxs)(nD.h, {
            onClick: ED.playGame,
            disabled: WD,
            children: [(0, CD.jsx)(vD.e, {
              name: "joystick"
            }), " ", FD("general:playGame")]
          })]
        }), !VD && (0, CD.jsx)(ID.c, {
          loaderType: "Secondary"
        }), !jD.gamePublished && null !== bD && (0, CD.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: wD(bD)
        }), ED.askingPublishingPolicy && (0, CD.jsx)(uD.c, {
          onAnswer: ED.answerPublishingPolicy
        }), MD && (0, CD.jsx)(yD.h, {
          close: PD,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: PD
          }
        })]
      })
    }
  },
  8782: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      i: () => kD
    });
    var cD = aD(1530),
      mD = aD(2062);
    async function kD(DD, ED) {
      try {
        return await mD.b.getGame(DD, ED, !0)
      } catch (aD) {
        if ((0, mD.c)(aD)) throw aD;
        return console.error("Failed to get game, asking again", aD), await mD.b.getGame(DD, ED, !0)
      }
    }
    async function TD(DD) {
      const ED = await fetch(`${cD.clientSideServerUrls.s3Url}/${DD}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === ED.status || 403 === ED.status) return null;
      if (!ED.ok) throw new Error(`Failed to download the texture pack (${ED.status})`);
      return await ED.json()
    }
  },
  8755: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      g: () => nD,
      k: () => sD
    });
    var cD = aD(70),
      mD = aD(2062),
      kD = aD(1522),
      TD = aD(1454);

    function vD() {
      let DD = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: ED
      } = (0, TD.d)(), [aD, kD] = (0, cD.useState)((() => ({
        loading: DD && ED.isLoggedIn(),
        eligibility: null
      })));
      if ((0, cD.useEffect)((() => {
          if (!DD || !ED.isLoggedIn()) return void kD({
            loading: !1,
            eligibility: null
          });
          let aD = !1;
          return mD.b.getCreatorEligibility(ED).then((DD => {
            aD || kD({
              loading: !1,
              eligibility: DD
            })
          })).catch((DD => {
            console.warn("Failed to load creator eligibility", DD), aD || kD({
              loading: !1,
              eligibility: null
            })
          })), () => {
            aD = !0
          }
        }), [ED, DD]), null === aD.eligibility) return aD;
      const vD = Date.now(),
        {
          thumbnailUploadWait: nD,
          publishSuspendedUntil: sD
        } = aD.eligibility;
      return {
        loading: aD.loading,
        eligibility: {
          thumbnailUploadWait: null !== nD && nD.until > vD ? nD : null,
          publishSuspendedUntil: null !== sD && sD > vD ? sD : null
        }
      }
    }

    function nD() {
      const {
        t: DD,
        selectedLanguage: ED
      } = (0, kD.H)();
      return (aD, cD) => DD(aD, {
        date: (0, kD.d)(ED.code, aD, cD, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function sD() {
      const {
        t: DD,
        selectedLanguage: ED
      } = (0, kD.H)();
      return aD => {
        const cD = "worldBuilder:publishSuspended";
        return DD(cD, {
          date: (0, kD.d)(ED.code, cD, aD, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8842: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => bD
    });
    var cD = aD(70),
      mD = aD(120),
      kD = aD(144),
      TD = aD(412),
      vD = aD(3916),
      nD = aD(2116),
      sD = aD(25),
      ID = aD(2772),
      uD = aD(2062),
      yD = aD(3259),
      SD = aD(1870),
      CD = aD(2255),
      FD = aD(1454),
      jD = aD(2079),
      VD = aD(8755);

    function eD(DD, ED) {
      return {
        schematicId: DD.schematicId,
        name: DD.name,
        description: DD.description,
        gamePublished: ED,
        gameCategory: DD.gameCategory,
        defaultGamemode: DD.defaultGamemode,
        voidDeathHeight: DD.voidDeathHeight,
        disableKeepInventory: DD.disableKeepInventory,
        disableTpRequests: DD.disableTpRequests,
        disableLobbySpawn: DD.disableLobbySpawn,
        disableMobs: DD.disableMobs,
        disableSpawnProtection: DD.disableSpawnProtection,
        disableFallDamage: DD.disableFallDamage,
        worldBorder: DD.worldBorder,
        hideLobbyCode: DD.hideLobbyCode,
        enableSmpMarketplace: DD.enableSmpMarketplace,
        enableSurvivalGuns: DD.enableSurvivalGuns,
        enableSpawnReset: DD.enableSpawnReset,
        enableDayNight: DD.enableDayNight,
        persistWorld: DD.persistWorld,
        persistInventory: DD.persistInventory
      }
    }

    function bD(DD) {
      var ED, aD;
      let {
        onNavigateAway: bD,
        inSourceWorld: WD = !1,
        canManage: wD = !0,
        presetGameCategory: MD = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: AD
      } = (0, FD.d)(), PD = (0, jD.useNavigatePreserveSearch)(), [ND, GD] = (0, cD.useState)({
        ...DD,
        gameCategory: null !== MD && void 0 !== MD ? MD : DD.gameCategory
      }), [tD, KD] = (0, cD.useState)("Enter"), [HD, QD] = (0, cD.useState)(void 0), [rD, qD] = (0, cD.useState)(!1), BD = (0, cD.useRef)(eD(DD, DD.gamePublished)), JD = (0, cD.useRef)(void 0), RD = "Enter" === tD, XD = null !== (ED = null === (aD = (0, VD.e)(wD).eligibility) || void 0 === aD ? void 0 : aD.publishSuspendedUntil) && void 0 !== ED ? ED : null, oD = AD.playerHasRank("developer") || AD.playerHasRank("admin") || "Enter" === tD && !1 !== ND.schematicContainsSpawnBlock, LD = void 0 !== HD && HD !== JD.current || JSON.stringify(eD(ND, ND.gamePublished)) !== JSON.stringify(BD.current);

      function xD(DD, ED) {
        GD((aD => ({
          ...aD,
          [DD]: ED
        })))
      }
      const iD = (0, cD.useCallback)((DD => {
        JD.current = DD, QD(DD)
      }), []);

      function zD() {
        return (0, nD.y)((0, kD.t)(ND.schematicId), ND)
      }

      function fD(DD, ED) {
        KD("Loading");
        const aD = eD(ND, DD),
          cD = HD !== JD.current ? HD : void 0;
        uD.b.updateSchematic(AD, aD, cD, ED).then((ED => {
          let {
            customTexturePackKey: cD
          } = ED;
          KD("Success"), xD("customTexturePackKey", cD), BD.current = aD, JD.current = void 0, QD(void 0), !DD || ND.gamePublished || bD || CD.h.showGamePublished(ND.name, zD()), setTimeout((() => {
            xD("gamePublished", DD), KD("Enter")
          }), 1e3)
        })).catch((DD => {
          if (DD instanceof TD.e && DD.errorMessageForUser === vD.F && void 0 === ED) return KD("Enter"), void qD(!0);
          var aD;
          (console.error("Failed to save schematic:", DD), KD("Error"), DD instanceof TD.e && DD.errorMessageForUser) && SD.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: DD.errorMessageForUser,
            textOpts: {
              subtitle: null !== (aD = DD.errorMessageTranslationParams) && void 0 !== aD ? aD : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            KD("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: ND,
        updateSchematicData: xD,
        setTexturePack: QD,
        initializeTexturePack: iD,
        updateState: tD,
        formEnabled: RD,
        publishFormEnabled: oD,
        hasUnsavedChanges: LD,
        publishSuspendedUntil: XD,
        canEditSourceWorld: !WD,
        saveSchematic: fD,
        unpublishSchematic: function() {
          SD.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((DD => {
            !0 === DD && fD(!1)
          }))
        },
        askingPublishingPolicy: rD,
        answerPublishingPolicy: function(DD) {
          qD(!1), DD && fD(!0, vD.H)
        },
        editSourceWorld: function() {
          KD("Loading"), yD.b.getSourceWorld(ND.schematicId).then((DD => {
            ID.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, sD.j)("other"), PD((0, mD.e)("classic", DD)), null === bD || void 0 === bD || bD()
          })).catch((DD => {
            console.error("Failed to get source world:", DD), KD("Error"), setTimeout((() => {
              KD("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          ID.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), PD(zD()), null === bD || void 0 === bD || bD()
        }
      }
    }
  },
  8743: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => nD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(2371),
      vD = aD(1435);

    function nD(DD) {
      let {
        children: ED,
        className: aD,
        padDefaultFocus: mD = !1,
        onScrolledToEnd: nD
      } = DD;
      const sD = (0, cD.useRef)(null),
        {
          after: ID
        } = (0, TD.j)(sD, "y");
      return (0, cD.useEffect)((() => {
        ID || null === nD || void 0 === nD || nD()
      }), [ID, nD]), (0, vD.jsx)("div", {
        ref: sD,
        className: kD()("ScrollToEndText", aD, {
          ScrollToEndTextMoreBelow: ID
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-click-sound": "off",
        "data-pad-default-focus": mD || void 0,
        children: ED
      })
    }
  },
  8716: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);