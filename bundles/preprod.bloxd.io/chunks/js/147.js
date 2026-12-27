export const id = 147;
export const ids = [147];
export const modules = {
  8509: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => CZ,
      g: () => IZ,
      h: () => KZ
    });
    var aZ = QZ(1581),
      sZ = (QZ(8514), QZ(1509)),
      GZ = QZ(1360),
      pZ = QZ.n(GZ),
      yZ = QZ(1794),
      rZ = (QZ(74), QZ(7242)),
      NZ = QZ(1829),
      gZ = QZ(1395);

    function IZ(ZZ) {
      let {
        children: fZ,
        label: QZ,
        className: GZ,
        circleInfoText: rZ,
        disabled: IZ,
        onLabelClick: CZ
      } = ZZ;
      const {
        t: KZ
      } = (0, sZ.J)(), vZ = (0, gZ.jsxs)(aZ.d, {
        level: 2,
        surface: "panel",
        className: pZ()("Label", {
          ClickableLabel: void 0 !== CZ
        }),
        onClick: CZ,
        children: [KZ(QZ), rZ && (0, gZ.jsx)(NZ.d, {
          name: "circle-info"
        })]
      });
      return (0, gZ.jsxs)("div", {
        className: pZ()("LabeledInput", {
          [GZ]: GZ,
          DisabledLabelInput: IZ
        }),
        children: [rZ && (0, gZ.jsx)(yZ.h, {
          tooltipInner: (0, gZ.jsx)("div", {
            className: "LabeledInputTooltip",
            children: KZ(rZ)
          }),
          children: vZ
        }), !rZ && vZ, fZ]
      })
    }

    function CZ(ZZ) {
      let {
        checked: fZ,
        setChecked: QZ,
        disabled: sZ = !1,
        ariaLabel: GZ
      } = ZZ;
      return (0, gZ.jsx)(aZ.d, {
        level: 2,
        surface: "panel",
        className: "OtherInput ClickableOtherInput",
        "data-pad-focusable": !0,
        "aria-disabled": sZ || void 0,
        onClick: ZZ => {
          sZ || QZ(!fZ)
        },
        children: (0, gZ.jsx)(rZ.c, {
          checked: fZ,
          onChange: ZZ => {
            QZ(ZZ.target.checked)
          },
          disabled: sZ,
          ariaLabel: GZ
        })
      })
    }

    function KZ(ZZ) {
      let {
        checked: fZ,
        setChecked: QZ,
        disabled: aZ
      } = ZZ;
      return (0, gZ.jsx)("div", {
        className: pZ()("SwitchContainer", {
          SwitchContainerDisabled: aZ
        }),
        onClick: () => {
          aZ || QZ(!fZ)
        },
        children: (0, gZ.jsx)(rZ.c, {
          checked: fZ,
          onChange: ZZ => {
            QZ(ZZ.target.checked)
          },
          disabled: !!aZ
        })
      })
    }
  },
  8516: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => gZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(8518),
      pZ = QZ(1509),
      yZ = QZ(1581),
      rZ = QZ(1395);
    const NZ = [...GZ.i, "tpRequests", "spawnProtection", "spawnReset", "smpMarketplace"];

    function gZ(ZZ) {
      const {
        disabled: fZ,
        hideWrapper: QZ
      } = ZZ, {
        t: aZ
      } = (0, pZ.J)(), sZ = (ZZ.advancedMode ? NZ.map((fZ => [fZ, ZZ.callbacks[fZ]])) : GZ.i.map((fZ => [fZ, ZZ.callbacks[fZ]]))).map((ZZ => {
        let [QZ, aZ] = ZZ;
        return (0, rZ.jsx)(IZ, {
          plugin: QZ,
          callbacks: aZ,
          disabled: fZ
        }, QZ)
      }));
      return QZ ? (0, rZ.jsx)("div", {
        className: "PluginsGrid",
        children: sZ
      }) : (0, rZ.jsxs)("div", {
        className: "BloxdForm",
        children: [(0, rZ.jsx)("div", {
          className: "SectionTitle",
          children: aZ("worldBuilder:pluginsSection")
        }), (0, rZ.jsx)(yZ.d, {
          level: 2,
          className: "PluginsGrid SectionBody",
          children: sZ
        })]
      })
    }

    function IZ(ZZ) {
      let {
        plugin: fZ,
        callbacks: {
          isEnabled: QZ,
          yE: aZ
        },
        disabled: GZ
      } = ZZ;
      const {
        t: NZ
      } = (0, pZ.J)(), gZ = QZ();
      return (0, rZ.jsxs)(yZ.d, {
        level: 2,
        className: sZ()("PluginCard", {
          PluginCardEnabled: gZ,
          PluginCardDisabledForm: GZ
        }),
        "data-pad-focusable": !0,
        "aria-disabled": GZ || void 0,
        onClick: () => {
          GZ || aZ(!gZ)
        },
        children: [(0, rZ.jsx)("div", {
          className: "PluginCardIcon",
          children: (0, rZ.jsx)("img", {
            src: `/textures/games/classic/customGames/${fZ}.png`,
            alt: fZ
          })
        }), (0, rZ.jsxs)("div", {
          className: "PluginCardBody",
          children: [(0, rZ.jsx)("div", {
            className: "PluginCardTitle",
            children: NZ(CZ[fZ])
          }), (0, rZ.jsx)("div", {
            className: "PluginCardDescription",
            children: NZ(KZ[fZ])
          })]
        }), (0, rZ.jsx)("span", {
          className: "PluginCardToggleLabel",
          children: NZ(gZ ? "general:on" : "general:off")
        })]
      })
    }
    const CZ = {
        fallDamage: "classic:enableFallDamage",
        tpRequests: "classic:enableTpRequests",
        spawnProtection: "classic:enableSpawnProtection",
        spawnReset: "classic:enableSpawnReset",
        smpMarketplace: "classic:enableSmpMarketplace",
        survivalGuns: "classic:enableSurvivalGuns",
        dayNight: "classic:enableDayNight"
      },
      KZ = {
        fallDamage: "classic:enableFallDamageDescription",
        tpRequests: "classic:enableTpRequestsDescription",
        spawnProtection: "classic:enableSpawnProtectionDescription",
        spawnReset: "classic:enableSpawnResetDescription",
        smpMarketplace: "classic:enableSmpMarketplaceDescription",
        survivalGuns: "classic:enableSurvivalGunsDescription",
        dayNight: "classic:enableDayNightDescription"
      }
  },
  8536: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => NZ
    });
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(1509),
      pZ = QZ(1829),
      yZ = QZ(1395);

    function rZ(ZZ) {
      let {
        textKey: fZ,
        allowed: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, GZ.J)();
      return (0, yZ.jsxs)("li", {
        className: sZ()("PolicyListItem", QZ ? "Allowed" : "NotAllowed"),
        children: [(0, yZ.jsx)(pZ.d, {
          name: QZ ? "check" : "x"
        }), (0, yZ.jsx)("span", {
          children: aZ(fZ)
        })]
      })
    }

    function NZ(ZZ) {
      let {
        allowed: fZ,
        notAllowed: QZ
      } = ZZ;
      return (0, yZ.jsxs)("ul", {
        className: "PolicyList",
        children: [fZ.map((ZZ => (0, yZ.jsx)(rZ, {
          textKey: ZZ,
          allowed: !0
        }, ZZ))), QZ.map((ZZ => (0, yZ.jsx)(rZ, {
          textKey: ZZ,
          allowed: !1
        }, ZZ)))]
      })
    }
  },
  8529: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => qZ,
      g: () => zZ
    });
    var aZ = QZ(74),
      sZ = QZ(4001),
      GZ = QZ(1509),
      pZ = QZ(8509),
      yZ = QZ(1829),
      rZ = QZ(1791),
      NZ = QZ(1909),
      gZ = QZ(8533),
      IZ = QZ(8536),
      CZ = QZ(1395);
    const KZ = sZ.F.map((ZZ => `worldBuilder:publishingPolicy_${ZZ}`)),
      vZ = Object.keys(sZ.J).map((ZZ => `worldBuilder:publishingPolicy_${ZZ}`));

    function uZ(ZZ) {
      let {
        onScrolledToEnd: fZ
      } = ZZ;
      return (0, CZ.jsx)(gZ.d, {
        className: "PublishingPolicyRows",
        onScrolledToEnd: fZ,
        children: (0, CZ.jsx)(IZ.d, {
          allowed: KZ,
          notAllowed: vZ
        })
      })
    }

    function qZ(ZZ) {
      let {
        onAnswer: fZ
      } = ZZ;
      const [QZ, sZ] = (0, aZ.useState)(!1), [GZ, yZ] = (0, aZ.useState)(!1), NZ = (0, aZ.useCallback)((() => {
        yZ(!0)
      }), []);
      return (0, CZ.jsxs)(rZ.f, {
        close: () => {
          fZ(!1)
        },
        className: "PublishingPolicyPopup",
        title: "worldBuilder:publishingPolicy",
        padStartsOn: "content",
        confirm: {
          text: "worldBuilder:publishAsGame",
          disabled: !QZ,
          onClick: () => {
            fZ(!0)
          }
        },
        cancel: {
          text: "general:cancel",
          onClick: () => {
            fZ(!1)
          }
        },
        children: [(0, CZ.jsx)(uZ, {
          onScrolledToEnd: NZ
        }), (0, CZ.jsx)(pZ.g, {
          className: "PublishingPolicyAgree",
          label: GZ ? "worldBuilder:agreeToPublishingPolicy" : "worldBuilder:scrollToAgreeToPublishingPolicy",
          disabled: !GZ,
          onLabelClick: () => {
            sZ(!QZ)
          },
          children: (0, CZ.jsx)(pZ.c, {
            checked: QZ,
            setChecked: sZ,
            disabled: !GZ
          })
        })]
      })
    }

    function zZ() {
      const {
        t: ZZ
      } = (0, GZ.J)(), [fZ, QZ] = (0, aZ.useState)(!1);
      return (0, CZ.jsxs)(CZ.Fragment, {
        children: [(0, CZ.jsxs)(NZ.U, {
          className: "PublishingPolicyLink",
          onClick: () => {
            QZ(!0)
          },
          children: [(0, CZ.jsx)(yZ.d, {
            name: "shield-halved"
          }), " ", ZZ("worldBuilder:publishingPolicy")]
        }), fZ && (0, CZ.jsx)(rZ.f, {
          close: () => {
            QZ(!1)
          },
          exitButton: !0,
          className: "PublishingPolicyPopup",
          title: "worldBuilder:publishingPolicy",
          children: (0, CZ.jsx)(uZ, {})
        })]
      })
    }
  },
  8504: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      b: () => uZ,
      c: () => qZ,
      f: () => hZ
    });
    QZ(74);
    var aZ = QZ(1360),
      sZ = QZ.n(aZ),
      GZ = QZ(481),
      pZ = QZ(8518),
      yZ = QZ(764),
      rZ = QZ(8509),
      NZ = QZ(5697),
      gZ = QZ(1829),
      IZ = QZ(1509),
      CZ = QZ(8516),
      KZ = QZ(1581),
      vZ = QZ(1395);

    function uZ(ZZ) {
      let {
        icon: fZ,
        title: QZ,
        disabled: aZ,
        children: GZ
      } = ZZ;
      return (0, vZ.jsxs)(KZ.d, {
        level: 3,
        surface: "control",
        className: sZ()("ManageCard", {
          ManageCardDisabled: aZ
        }),
        children: [(0, vZ.jsxs)("div", {
          className: "ManageCardHead",
          children: [(0, vZ.jsx)("div", {
            className: "ManageCardIcon",
            children: (0, vZ.jsx)(gZ.d, {
              name: fZ
            })
          }), (0, vZ.jsx)("div", {
            children: (0, vZ.jsx)("h2", {
              className: "ManageCardTitle",
              children: QZ
            })
          })]
        }), (0, vZ.jsxs)("div", {
          className: "ManageCardBody",
          children: [GZ, aZ && (0, vZ.jsx)("div", {
            className: "ManageCardDisabledOverlay"
          })]
        })]
      })
    }

    function qZ(ZZ) {
      let {
        label: fZ,
        caption: QZ,
        problem: aZ,
        children: sZ
      } = ZZ;
      return (0, vZ.jsxs)("div", {
        className: "ManageStackedField",
        children: [void 0 !== fZ && (0, vZ.jsx)("div", {
          className: "ManageStackedFieldLabel",
          children: fZ
        }), sZ, aZ && (0, vZ.jsx)("div", {
          className: "ManageStackedFieldProblem",
          children: aZ
        }), !aZ && QZ && (0, vZ.jsx)("div", {
          className: "ManageStackedFieldCaption",
          children: QZ
        })]
      })
    }

    function zZ(ZZ) {
      let {
        label: fZ,
        caption: QZ,
        disabled: aZ,
        children: GZ
      } = ZZ;
      return (0, vZ.jsxs)("div", {
        className: sZ()("ManageField", {
          ManageFieldDisabled: aZ
        }),
        children: [(0, vZ.jsxs)("div", {
          className: "ManageFieldText",
          children: [(0, vZ.jsx)("div", {
            className: "ManageFieldLabel",
            children: fZ
          }), (0, vZ.jsx)("div", {
            className: "ManageFieldCaption",
            children: QZ
          })]
        }), (0, vZ.jsx)("div", {
          className: "ManageFieldControl",
          children: GZ
        })]
      })
    }

    function hZ(ZZ) {
      var fZ, QZ;
      let {
        schematicData: aZ,
        updateSchematicData: sZ,
        publishFormEnabled: gZ,
        formEnabled: KZ
      } = ZZ;
      const {
        t: qZ
      } = (0, IZ.J)(), hZ = !gZ, oZ = {
        tpRequests: {
          isEnabled: () => !aZ.disableTpRequests,
          yE: ZZ => sZ("disableTpRequests", !ZZ)
        },
        spawnProtection: {
          isEnabled: () => !aZ.disableSpawnProtection,
          yE: ZZ => sZ("disableSpawnProtection", !ZZ)
        },
        spawnReset: {
          isEnabled: () => !!aZ.enableSpawnReset,
          yE: ZZ => sZ("enableSpawnReset", ZZ)
        },
        smpMarketplace: {
          isEnabled: () => !!aZ.enableSmpMarketplace,
          yE: ZZ => sZ("enableSmpMarketplace", ZZ)
        },
        survivalGuns: {
          isEnabled: () => !!aZ.enableSurvivalGuns,
          yE: ZZ => sZ("enableSurvivalGuns", ZZ)
        },
        fallDamage: {
          isEnabled: () => !aZ.disableFallDamage,
          yE: ZZ => sZ("disableFallDamage", !ZZ)
        },
        dayNight: {
          isEnabled: () => !!aZ.enableDayNight,
          yE: ZZ => sZ("enableDayNight", ZZ)
        }
      };
      return (0, vZ.jsxs)(vZ.Fragment, {
        children: [!1 === aZ.schematicContainsSpawnBlock && (0, vZ.jsx)("div", {
          className: "ManageWarningBanner",
          children: qZ("worldBuilder:mustContainSpawnBlock")
        }), (0, vZ.jsxs)("div", {
          className: "ManageSettingsGrid",
          children: [(0, vZ.jsxs)(uZ, {
            icon: "globe",
            title: qZ("worldBuilder:worldRulesSection"),
            disabled: !KZ,
            children: [(0, vZ.jsx)(zZ, {
              label: qZ("classic:defaultGamemode"),
              caption: qZ("classic:defaultGamemodeDescription"),
              disabled: hZ,
              children: (0, vZ.jsx)(NZ.c, {
                controlClassName: "ManageDropdown",
                options: pZ.x.map((ZZ => ({
                  value: ZZ,
                  label: GZ.z[ZZ]
                }))),
                value: aZ.defaultGamemode,
                onChange: ZZ => sZ("defaultGamemode", ZZ.value)
              })
            }), (0, vZ.jsx)(zZ, {
              label: qZ("classic:voidDeathHeight"),
              caption: qZ("classic:voidDeathHeightDescription"),
              disabled: hZ,
              children: (0, vZ.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, vZ.jsx)("input", {
                  type: "number",
                  max: yZ.H,
                  value: null !== (fZ = aZ.voidDeathHeight) && void 0 !== fZ ? fZ : "",
                  onChange: ZZ => {
                    const fZ = parseInt(ZZ.target.value);
                    sZ("voidDeathHeight", fZ)
                  }
                }), (0, vZ.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: qZ("worldBuilder:blocksUnit")
                })]
              })
            }), (0, vZ.jsx)(zZ, {
              label: qZ("classic:worldBorder"),
              caption: qZ("classic:worldBorderDescription"),
              disabled: hZ,
              children: (0, vZ.jsxs)("div", {
                className: "ManageNumberField",
                children: [(0, vZ.jsx)("input", {
                  type: "number",
                  min: yZ.O,
                  max: yZ.J,
                  placeholder: qZ("worldBuilder:noWorldBorderLimit"),
                  value: null !== (QZ = aZ.worldBorder) && void 0 !== QZ ? QZ : "",
                  onChange: ZZ => {
                    const fZ = parseInt(ZZ.target.value);
                    sZ("worldBorder", isNaN(fZ) ? null : fZ)
                  }
                }), (0, vZ.jsx)("span", {
                  className: "ManageFieldUnit",
                  children: qZ("worldBuilder:blocksUnit")
                })]
              })
            }), (0, vZ.jsx)(zZ, {
              label: qZ("classic:disableMobs"),
              caption: qZ("classic:disableMobsDescription"),
              disabled: hZ,
              children: (0, vZ.jsx)(rZ.h, {
                checked: aZ.disableMobs,
                setChecked: ZZ => sZ("disableMobs", ZZ),
                disabled: hZ
              })
            })]
          }), (0, vZ.jsxs)(uZ, {
            icon: "user-group",
            title: qZ("worldBuilder:playerAndLobbySection"),
            disabled: !KZ,
            children: [(0, vZ.jsx)(zZ, {
              label: qZ("classic:disableKeepInventory"),
              caption: qZ("classic:disableKeepInventoryDescription"),
              disabled: hZ,
              children: (0, vZ.jsx)(rZ.h, {
                checked: aZ.disableKeepInventory,
                setChecked: ZZ => sZ("disableKeepInventory", ZZ),
                disabled: hZ
              })
            }), (0, vZ.jsx)(zZ, {
              label: qZ("classic:persistInventory"),
              caption: qZ("classic:persistInventoryDescription"),
              disabled: hZ,
              children: (0, vZ.jsx)(NZ.c, {
                controlClassName: "ManageDropdown",
                options: pZ.j.map((ZZ => ({
                  value: ZZ,
                  label: GZ.k[ZZ]
                }))),
                value: aZ.persistInventory,
                onChange: ZZ => sZ("persistInventory", ZZ.value)
              })
            }), (0, vZ.jsx)(zZ, {
              label: qZ("classic:persistWorld"),
              caption: qZ("classic:persistWorldDescription"),
              disabled: hZ,
              children: (0, vZ.jsx)(rZ.h, {
                checked: aZ.persistWorld,
                setChecked: ZZ => sZ("persistWorld", ZZ),
                disabled: hZ
              })
            }), (0, vZ.jsx)(zZ, {
              label: qZ("classic:disableLobbySpawn"),
              caption: qZ("classic:disableLobbySpawnDescription"),
              disabled: hZ,
              children: (0, vZ.jsx)(rZ.h, {
                checked: aZ.disableLobbySpawn,
                setChecked: ZZ => sZ("disableLobbySpawn", ZZ),
                disabled: hZ
              })
            }), (0, vZ.jsx)(zZ, {
              label: qZ("classic:hideLobbyCode"),
              caption: qZ("classic:hideLobbyCodeDescription"),
              disabled: hZ,
              children: (0, vZ.jsx)(rZ.h, {
                checked: aZ.hideLobbyCode,
                setChecked: ZZ => sZ("hideLobbyCode", ZZ),
                disabled: hZ
              })
            })]
          })]
        }), (0, vZ.jsx)(uZ, {
          icon: "layer-group",
          title: qZ("worldBuilder:pluginsSection"),
          disabled: !KZ,
          children: (0, vZ.jsx)(CZ.b, {
            callbacks: oZ,
            disabled: hZ,
            advancedMode: !0,
            hideWrapper: !0
          })
        })]
      })
    }
  },
  8501: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => qf,
      b: () => uf,
      d: () => vf,
      i: () => zf
    });
    var aZ = QZ(74),
      sZ = QZ(1782),
      GZ = QZ(1909),
      pZ = QZ(2253),
      yZ = QZ(1509),
      rZ = QZ(1923),
      NZ = QZ(1794),
      gZ = QZ(1829),
      IZ = QZ(746),
      CZ = QZ(8504),
      KZ = QZ(8523),
      vZ = QZ(1360),
      uZ = QZ.n(vZ),
      qZ = QZ(2036),
      zZ = QZ(1957),
      hZ = QZ(3040),
      oZ = QZ(1422),
      nZ = QZ(8475),
      JZ = QZ(8552),
      cZ = QZ(7242),
      bZ = QZ(1918),
      AZ = QZ(8543),
      WZ = QZ(8536),
      SZ = QZ(1599),
      LZ = QZ(2379),
      eZ = QZ(459),
      MZ = QZ(2188);
    const XZ = 2048,
      dZ = [".png", ".jpg", ".jpeg", ".webp", ".gif", ".bmp"],
      EZ = new Set(["image/png", "image/jpeg", "image/webp", "image/gif", "image/bmp"]);
    class tZ extends Error {}
    class iZ extends Error {}
    class HZ extends Error {}
    var PZ = QZ(1395);
    const UZ = 50,
      kZ = .3;

    function VZ(ZZ, fZ) {
      const QZ = document.createElement("canvas"),
        {
          width: aZ,
          height: sZ
        } = function(ZZ, fZ) {
          const QZ = Math.min(1, XZ / Math.max(ZZ, fZ));
          return {
            width: Math.max(1, Math.round(ZZ * QZ)),
            height: Math.max(1, Math.round(fZ * QZ))
          }
        }(ZZ.naturalWidth, ZZ.naturalHeight);
      QZ.width = aZ, QZ.height = sZ;
      const GZ = QZ.getContext("2d");
      if (!GZ) throw new Error(`No 2d context for a ${aZ}x${sZ} canvas`);
      GZ.imageSmoothingQuality = "high", GZ.drawImage(ZZ, 0, 0, aZ, sZ);
      let pZ = .92,
        yZ = QZ.toDataURL("image/jpeg", pZ);
      for (; .75 * yZ.length > fZ && pZ > .05;) pZ -= .05, yZ = QZ.toDataURL("image/jpeg", pZ);
      if (!yZ.startsWith("data:image/jpeg")) throw new Error(`No JPEG from a ${aZ}x${sZ} canvas`);
      return {
        dataUrl: yZ,
        finalQuality: pZ
      }
    }
    async function DZ(ZZ) {
      const fZ = await
      function(ZZ) {
        return new Promise(((fZ, QZ) => {
          const aZ = new FileReader;
          aZ.onload = () => fZ(aZ.result), aZ.onerror = () => {
            var ZZ;
            return QZ(null !== (ZZ = aZ.error) && void 0 !== ZZ ? ZZ : new Error("Couldn't read the file"))
          }, aZ.readAsDataURL(ZZ)
        }))
      }(ZZ), QZ = await
      function(ZZ) {
        return new Promise(((fZ, QZ) => {
          const aZ = new Image;
          aZ.onload = () => fZ(aZ), aZ.onerror = () => QZ(new HZ("Failed to load image")), aZ.src = ZZ
        }))
      }(fZ);
      if (0 === QZ.naturalWidth || 0 === QZ.naturalHeight) throw new HZ(`Image has no size (${QZ.naturalWidth}x${QZ.naturalHeight})`);
      if (QZ.naturalHeight > QZ.naturalWidth) throw new tZ;
      const aZ = 1024 * UZ,
        {
          dataUrl: sZ,
          finalQuality: GZ
        } = VZ(QZ, aZ);
      if (Math.ceil(.75 * sZ.length) > aZ) throw new iZ;
      return {
        base64Jpg: sZ,
        heavilyCompressed: GZ < kZ
      }
    }

    function YZ(ZZ) {
      var fZ;
      let {
        schematicId: QZ,
        hasReadUploadPolicy: sZ,
        onPolicyValidationError: rZ,
        onThumbnailReady: NZ
      } = ZZ;
      const {
        t: CZ
      } = (0, yZ.J)(), [KZ, vZ] = (0, aZ.useState)(null), [qZ, zZ] = (0, aZ.useState)(""), [hZ, oZ] = (0, aZ.useState)(""), [nZ, bZ] = (0, aZ.useState)(!0), [AZ, WZ] = (0, aZ.useState)(!1), SZ = (0, aZ.useRef)(!1), [XZ, UZ] = (0, aZ.useState)(null), [kZ, VZ] = (0, aZ.useState)(!1), [YZ, OZ] = (0, aZ.useState)(!1), FZ = (0, aZ.useRef)(0), TZ = ZZ => (UZ(null), VZ(!1), vZ(null), zZ(ZZ), ++FZ.current), {
        getRootProps: RZ,
        getInputProps: mZ,
        isDragActive: lZ
      } = (0, JZ.c)({
        accept: {
          "image/*": dZ
        },
        multiple: !1,
        onDropRejected: ZZ => {
          ZZ.some((ZZ => ZZ.errors.some((ZZ => "file-invalid-type" === ZZ.code)))) && (TZ(""), UZ(CZ("feedback:fileTypeImages")))
        },
        onDrop: async ZZ => {
          if (0 === ZZ.length) return;
          const fZ = ZZ[0],
            QZ = TZ(fZ.name);
          try {
            const ZZ = await DZ(fZ);
            if (QZ !== FZ.current) return;
            vZ(ZZ), VZ(ZZ.heavilyCompressed)
          } catch (aZ) {
            if (QZ !== FZ.current) return;
            const ZZ = function(ZZ, fZ) {
              if (ZZ instanceof tZ) return {
                key: "thumbnail:portraitImagesNotAllowed",
                reportCode: null
              };
              if (ZZ instanceof iZ) return {
                key: "thumbnail:couldNotCompressImage",
                reportCode: null
              };
              if (ZZ instanceof HZ) {
                const ZZ = fZ.name.toLowerCase();
                return EZ.has(fZ.type) || dZ.some((fZ => ZZ.endsWith(fZ))) ? {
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
            }(aZ, fZ);
            null !== ZZ.reportCode && (0, LZ.reportClientError)("uncaught", aZ, ZZ.reportCode), UZ(CZ(ZZ.key, ZZ.params))
          }
        },
        useFsAccessApi: !1
      }), xZ = qZ.length <= 30 ? qZ : `${qZ.slice(0,27)}...`, wZ = null !== (fZ = null === KZ || void 0 === KZ ? void 0 : KZ.base64Jpg) && void 0 !== fZ ? fZ : null, jZ = hZ.trim(), BZ = jZ.length >= IZ.l && jZ.length <= IZ.h, Zf = YZ && !KZ && !XZ, ff = YZ && !BZ;
      return (0, PZ.jsxs)("div", {
        className: "ThumbnailUploadContainer",
        children: [(0, PZ.jsxs)("div", {
          ...RZ({
            className: uZ()("ThumbnailUploadDropzone", {
              ActiveDrag: lZ,
              ValidationError: Zf
            })
          }),
          children: [(0, PZ.jsx)("input", {
            ...mZ()
          }), !lZ && wZ ? (0, PZ.jsxs)(PZ.Fragment, {
            children: [(0, PZ.jsxs)("div", {
              className: "ThumbnailAspectPreviews",
              children: [(0, PZ.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, PZ.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "1:1"
                }), (0, PZ.jsx)("div", {
                  className: "ThumbnailAspectFrame Square",
                  children: (0, PZ.jsx)("img", {
                    src: wZ,
                    alt: "1:1 preview"
                  })
                })]
              }), (0, PZ.jsxs)("div", {
                className: "ThumbnailAspectPreview",
                children: [(0, PZ.jsx)("div", {
                  className: "ThumbnailAspectLabel",
                  children: "16:9"
                }), (0, PZ.jsx)("div", {
                  className: "ThumbnailAspectFrame Wide",
                  children: (0, PZ.jsx)("img", {
                    src: wZ,
                    alt: "16:9 preview"
                  })
                })]
              })]
            }), (0, PZ.jsxs)("div", {
              children: [(0, PZ.jsx)("div", {
                className: "ThumbnailUploadInstructions Active",
                children: xZ
              }), (0, PZ.jsx)("div", {
                className: "ThumbnailUploadInstructions Preview",
                children: CZ("thumbnail:preview")
              })]
            })]
          }) : (0, PZ.jsxs)(PZ.Fragment, {
            children: [(0, PZ.jsx)("div", {
              className: "ThumbnailUploadIcon",
              children: (0, PZ.jsx)(gZ.d, {
                name: "image"
              })
            }), (0, PZ.jsx)("div", {
              className: "ThumbnailUploadInstructions",
              children: CZ("thumbnail:dragImageHere")
            })]
          })]
        }), Zf && (0, PZ.jsx)("div", {
          className: "ThumbnailUploadError",
          children: CZ("thumbnail:imageRequired")
        }), (0, PZ.jsx)(pZ.e, {
          className: uZ()("ThumbnailUploadNameInput", {
            ValidationError: ff
          }),
          placeholderText: CZ("thumbnail:thumbnailName"),
          defaultValue: hZ,
          onValueChange: ZZ => {
            oZ(ZZ)
          },
          maxLength: IZ.h
        }), ff && (0, PZ.jsx)("div", {
          className: "ThumbnailUploadError",
          children: CZ("thumbnail:nameRequired", {
            min: IZ.l,
            max: IZ.h
          })
        }), (0, PZ.jsxs)("label", {
          className: "ThumbnailUploadCheckbox",
          children: [(0, PZ.jsx)(cZ.c, {
            checked: nZ,
            onChange: ZZ => {
              bZ(ZZ.target.checked)
            }
          }), CZ("thumbnail:setAsThumbnailOnceApproved")]
        }), kZ && (0, PZ.jsx)("div", {
          className: "ThumbnailUploadWarning",
          children: CZ("thumbnail:heavyCompressionWarning")
        }), XZ && (0, PZ.jsx)("div", {
          className: "ThumbnailUploadError",
          children: XZ
        }), (0, PZ.jsx)(GZ.k, {
          disabled: AZ,
          className: "ThumbnailUploadButton",
          onClick: async () => {
            if (OZ(!0), !SZ.current && KZ && BZ && sZ) {
              SZ.current = !0, WZ(!0), UZ(null);
              try {
                await NZ(KZ.base64Jpg, jZ, nZ ? QZ : null)
              } catch (ZZ) {
                const fZ = function(ZZ) {
                  var fZ;
                  if (ZZ instanceof eZ.e && ZZ.errorMessageForUser) return {
                    key: ZZ.errorMessageForUser,
                    params: null !== (fZ = ZZ.errorMessageTranslationParams) && void 0 !== fZ ? fZ : void 0,
                    reportCode: null
                  };
                  const QZ = `thumbnail_upload_${(0,MZ.i)(ZZ)}`;
                  return ZZ instanceof eZ.e && 429 === ZZ.httpCode ? {
                    key: "homePage:changeNameTooFast",
                    reportCode: QZ
                  } : (0, MZ.d)(ZZ) ? {
                    key: "homePage:onboardingNameNoAccount",
                    reportCode: QZ
                  } : {
                    key: "thumbnail:failedToUploadImage",
                    reportCode: QZ
                  }
                }(ZZ);
                null !== fZ.reportCode && (0, LZ.reportClientError)("uncaught", ZZ, fZ.reportCode), UZ(CZ(fZ.key, fZ.params))
              } finally {
                SZ.current = !1, WZ(!1)
              }
            } else sZ || rZ()
          },
          children: CZ(AZ ? "thumbnail:processing" : "thumbnail:uploadThumbnail")
        })]
      })
    }
    const OZ = 2e3;

    function FZ(ZZ) {
      let {
        schematicId: fZ,
        ownedThumbnailCount: QZ,
        onClose: sZ,
        onThumbnailReady: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, yZ.J)(), {
        userContext: NZ
      } = (0, oZ.d)(), [CZ, KZ] = (0, aZ.useState)(!1), [vZ, qZ] = (0, aZ.useState)(!1), [zZ, hZ] = (0, aZ.useState)(!1), nZ = (0, aZ.useRef)(), {
        loading: JZ,
        eligibility: LZ
      } = (0, AZ.c)(), eZ = (0, AZ.e)();
      (0, aZ.useEffect)((() => () => {
        clearTimeout(nZ.current)
      }), []);
      const MZ = [];
      NZ.isLoggedIn() || MZ.push(pZ("thumbnail:mustBeLoggedInToUpload")), QZ >= IZ.X && MZ.push(pZ("thumbnail:thumbnailLimitReachedPleaseDelete", {
        max: IZ.X
      }));
      const XZ = null === LZ || void 0 === LZ ? void 0 : LZ.thumbnailUploadWait;
      if (XZ && MZ.push(eZ("accountAge" === XZ.reason ? "thumbnail:accountTooNewUntil" : "thumbnail:uploadCooldownUntil", XZ.until)), !CZ && MZ.length > 0) return (0, PZ.jsxs)(PZ.Fragment, {
        children: [(0, PZ.jsx)(SZ.d, {
          role: "heading",
          "aria-level": 1,
          children: pZ("thumbnail:cannotUploadThumbnail")
        }), (0, PZ.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: MZ.map((ZZ => (0, PZ.jsxs)("div", {
            className: "CannotUploadThumbnailItem",
            children: [(0, PZ.jsx)(gZ.d, {
              name: "triangle-exclamation"
            }), (0, PZ.jsx)("span", {
              children: ZZ
            })]
          }, ZZ)))
        })]
      });
      if (JZ) return (0, PZ.jsxs)(PZ.Fragment, {
        children: [(0, PZ.jsx)(SZ.d, {
          role: "heading",
          "aria-level": 1,
          children: pZ("thumbnail:uploadThumbnail")
        }), (0, PZ.jsx)("div", {
          className: "ThumbnailUploaderInner",
          children: (0, PZ.jsx)(rZ.d, {})
        })]
      });
      return (0, PZ.jsxs)(PZ.Fragment, {
        children: [(0, PZ.jsx)(SZ.d, {
          role: "heading",
          "aria-level": 1,
          children: pZ("thumbnail:uploadThumbnail")
        }), (0, PZ.jsxs)("div", {
          className: uZ()("ThumbnailUploaderInner", {
            ThumbnailUploaderSuccess: CZ
          }),
          children: [CZ && (0, PZ.jsxs)("div", {
            className: "ThumbnailUploadSuccessOverlay",
            children: [(0, PZ.jsxs)("div", {
              className: "ThumbnailUploadSuccessIcon FullyFancyText AnimFadeInScaleUp",
              children: [(0, PZ.jsx)(gZ.d, {
                name: "check"
              }), (0, PZ.jsx)(bZ.c, {})]
            }), (0, PZ.jsx)("div", {
              className: "ThumbnailUploadSuccessText AnimFadeInScaleUp",
              children: pZ("thumbnail:thumbnailUploaded")
            })]
          }), (0, PZ.jsxs)("div", {
            className: "ThumbnailUploaderBody",
            children: [(0, PZ.jsxs)("div", {
              className: "ThumbnailUploaderLeft",
              children: [(0, PZ.jsx)("h3", {
                className: "SchematicPopupSubtitle",
                children: pZ("thumbnail:chooseImage", {
                  maxSizeKb: UZ
                })
              }), (0, PZ.jsx)(YZ, {
                schematicId: fZ,
                hasReadUploadPolicy: vZ,
                onPolicyValidationError: () => {
                  hZ(!0)
                },
                onThumbnailReady: async (ZZ, fZ, QZ) => {
                  await GZ(ZZ, fZ, QZ), KZ(!0), nZ.current = setTimeout(sZ, OZ)
                }
              })]
            }), (0, PZ.jsxs)("div", {
              className: "ThumbnailUploadPolicy",
              children: [(0, PZ.jsx)("h3", {
                className: "ThumbnailUploadPolicyTitle",
                children: pZ("thumbnail:uploadPolicy")
              }), (0, PZ.jsx)(WZ.d, {
                allowed: ["thumbnail:policyFollowGuidelines", "thumbnail:policyInGameAssets", "thumbnail:policyLimitText"],
                notAllowed: ["thumbnail:policyCopyrightContent", "thumbnail:policyOutOfGameAssets", "thumbnail:policyBloxdTags", "thumbnail:policyMustReflectGame"]
              }), (0, PZ.jsxs)("label", {
                className: uZ()("ThumbnailUploadCheckbox Policy", {
                  ValidationError: zZ && !vZ
                }),
                children: [(0, PZ.jsx)(cZ.c, {
                  checked: vZ,
                  onChange: ZZ => {
                    qZ(ZZ.target.checked)
                  }
                }), pZ("thumbnail:agreeToUploadPolicy")]
              }), zZ && !vZ && (0, PZ.jsx)("div", {
                className: "ThumbnailPolicyError",
                children: pZ("thumbnail:policyRequired")
              })]
            })]
          })]
        })]
      })
    }
    var TZ = QZ(1581);

    function RZ(ZZ) {
      let {
        imageUrl: fZ,
        thumbnailName: QZ,
        onClose: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, yZ.J)();
      return (0, PZ.jsxs)("div", {
        className: "ThumbnailDeleteConfirm",
        children: [(0, PZ.jsx)(SZ.d, {
          children: sZ("thumbnail:deleteThumbnail")
        }), (0, PZ.jsxs)(TZ.d, {
          level: 3,
          className: "ThumbnailDeleteConfirmImageContainer",
          children: [null !== fZ && (0, PZ.jsx)("img", {
            className: "ThumbnailDeleteConfirmImage",
            src: fZ,
            alt: QZ
          }), (0, PZ.jsx)("div", {
            className: "ThumbnailGridItemLabel",
            children: QZ
          })]
        }), (0, PZ.jsx)("div", {
          className: "ThumbnailDeleteConfirmSubtitle",
          children: sZ("thumbnail:deleteThumbnailConfirmation")
        }), (0, PZ.jsxs)("div", {
          className: "ThumbnailDeleteConfirmButtons",
          children: [(0, PZ.jsxs)(GZ.M, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => aZ(!0),
            children: [(0, PZ.jsx)(gZ.d, {
              name: "trash-can"
            }), " ", sZ("general:delete")]
          }), (0, PZ.jsx)(GZ.g, {
            className: "ThumbnailDeleteConfirmButton",
            onClick: () => aZ(!1),
            children: sZ("general:cancel")
          })]
        })]
      })
    }
    var mZ = QZ(155);
    const lZ = ["thumbnail:policyFollowGuidelines"],
      xZ = {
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
          policyRows: lZ,
          example: "thumbnail:rejectionSexualExample",
          fix: "thumbnail:rejectionSexualFix"
        },
        "thumbnail-substances-content": {
          policyRows: lZ,
          example: "thumbnail:rejectionSubstancesExample",
          fix: "thumbnail:rejectionSubstancesFix"
        },
        "thumbnail-violent-gore-content": {
          policyRows: lZ,
          example: "thumbnail:rejectionViolenceExample",
          fix: "thumbnail:rejectionViolenceFix"
        }
      };

    function wZ(ZZ) {
      let {
        rejectedThumbnails: fZ,
        isAcknowledging: QZ,
        onAcknowledge: aZ
      } = ZZ;
      const {
        t: sZ
      } = (0, yZ.J)();
      return (0, PZ.jsxs)("div", {
        className: "ManageWarningBanner ThumbnailRejectionNotice",
        children: [(0, PZ.jsx)("div", {
          className: "ThumbnailRejectionNoticeTitle",
          children: sZ("thumbnail:rejectedByModerators")
        }), fZ.map((ZZ => (0, PZ.jsx)(jZ, {
          rejected: ZZ
        }, ZZ.thumbnail.id))), (0, PZ.jsx)(GZ.k, {
          className: "ThumbnailRejectionNoticeButton",
          onClick: aZ,
          disabled: QZ,
          children: QZ ? (0, PZ.jsx)(rZ.d, {}) : sZ("thumbnail:gotIt")
        })]
      })
    }

    function jZ(ZZ) {
      var fZ;
      let {
        rejected: {
          thumbnail: QZ,
          rejection: aZ
        }
      } = ZZ;
      const {
        t: sZ
      } = (0, yZ.J)(), GZ = null !== (fZ = (0, mZ.e)(xZ, aZ.policyId)) && void 0 !== fZ ? fZ : xZ["custom-game-bad-thumbnail"], pZ = new Date(aZ.at).toLocaleDateString();
      return (0, PZ.jsxs)("div", {
        className: "RejectedThumbnail",
        children: [(0, PZ.jsxs)("div", {
          className: "RejectedThumbnailImage",
          children: [null !== QZ.preview && (0, PZ.jsx)("img", {
            src: QZ.preview,
            alt: QZ.name
          }), null === QZ.preview && (0, PZ.jsx)(gZ.d, {
            name: "image-slash"
          })]
        }), (0, PZ.jsxs)("div", {
          className: "RejectedThumbnailDetails",
          children: [(0, PZ.jsx)("div", {
            className: "RejectedThumbnailName",
            children: QZ.name
          }), (0, PZ.jsx)("div", {
            children: null !== aZ.gameName ? sZ("thumbnail:rejectedGameAndDate", {
              game: aZ.gameName,
              date: pZ
            }) : pZ
          }), null !== aZ.reason && (0, PZ.jsx)("div", {
            children: sZ("creatorModeration:moderatorNote", {
              reason: aZ.reason
            })
          }), GZ.policyRows.length > 0 && (0, PZ.jsx)("ul", {
            className: "RejectedThumbnailPolicyRows",
            children: GZ.policyRows.map((ZZ => (0, PZ.jsxs)("li", {
              children: [(0, PZ.jsx)(gZ.d, {
                name: "x"
              }), (0, PZ.jsx)("span", {
                children: sZ(ZZ)
              })]
            }, ZZ)))
          }), (0, PZ.jsxs)("div", {
            children: [null !== GZ.example && null === aZ.reason && `${sZ(GZ.example)} `, sZ(GZ.fix)]
          })]
        })]
      })
    }
    var BZ = QZ(1514);

    function Zf(ZZ) {
      return null !== ZZ.preview ? ZZ.preview : ZZ.approved ? `${BZ.clientSideServerUrls.s3Url}/${(0,qZ.f)(ZZ.id)}` : null
    }

    function ff(ZZ) {
      return null !== ZZ.pendingKey ? {
        pendingKey: ZZ.pendingKey
      } : {
        thumbnailId: ZZ.id
      }
    }

    function Qf(ZZ) {
      var fZ, QZ;
      let {
        schematicData: pZ,
        updateSchematicData: NZ,
        publishFormEnabled: IZ,
        onClose: CZ
      } = ZZ;
      const {
        t: KZ
      } = (0, yZ.J)(), {
        userContext: vZ,
        isUserContextUpdating: qZ
      } = (0, oZ.d)(), JZ = (0, hZ.b)(), [cZ, bZ] = (0, aZ.useState)([]), [AZ, WZ] = (0, aZ.useState)([]), [SZ, LZ] = (0, aZ.useState)(!0), [eZ, MZ] = (0, aZ.useState)(!1), [XZ, dZ] = (0, aZ.useState)(null !== (fZ = pZ.customThumbnailId) && void 0 !== fZ ? fZ : null), [EZ, tZ] = (0, aZ.useState)(null), iZ = (0, aZ.useRef)(null !== (QZ = pZ.customThumbnailId) && void 0 !== QZ ? QZ : null), HZ = (0, aZ.useRef)(0), UZ = (0, aZ.useRef)(null), kZ = (0, aZ.useRef)(null), VZ = (0, aZ.useRef)(null), DZ = (0, aZ.useRef)(!1);

      function YZ(ZZ, fZ) {
        VZ.current && (clearTimeout(VZ.current), VZ.current = null), tZ(ZZ), null !== ZZ && fZ && (VZ.current = setTimeout((() => {
          tZ(null), VZ.current = null
        }), 5e3))
      }(0, aZ.useEffect)((() => () => {
        clearTimeout(kZ.current), clearTimeout(VZ.current)
      }), []);
      const OZ = (0, aZ.useCallback)((() => {
        LZ(!0), zZ.c.getOwnedThumbnails(vZ).then((ZZ => {
          const fZ = [],
            QZ = [];
          for (const aZ of ZZ.thumbnails) aZ.rejection ? fZ.push({
            thumbnail: aZ,
            rejection: aZ.rejection
          }) : QZ.push(aZ);
          fZ.sort(((ZZ, fZ) => fZ.rejection.at - ZZ.rejection.at)), QZ.sort(((ZZ, fZ) => {
            const QZ = ZZ.approved ? 1 : 0,
              aZ = (fZ.approved ? 1 : 0) - QZ;
            return 0 !== aZ ? aZ : fZ.lastUpdatedAt - ZZ.lastUpdatedAt
          })), WZ(fZ), bZ(QZ)
        })).catch((ZZ => {
          console.error("Failed to fetch thumbnails:", ZZ)
        })).finally((() => {
          LZ(!1)
        }))
      }), [vZ]);
      async function mZ(ZZ, fZ, QZ) {
        return zZ.c.uploadSchematicThumbnail(vZ, ZZ, fZ, QZ).then((() => {
          YZ({
            text: KZ("thumbnail:uploadedAwaitingModeration"),
            type: "success"
          }, !0), OZ()
        }))
      }

      function lZ() {
        HZ.current = Date.now(), kZ.current = null;
        const ZZ = UZ.current;
        UZ.current = null, YZ({
          text: KZ("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), zZ.c.setSchematicThumbnail(vZ, pZ.schematicId, ZZ).then((() => {
          JZ.current && (YZ({
            text: KZ("thumbnail:thumbnailUpdated"),
            type: "success"
          }, !0), iZ.current = ZZ, NZ("customThumbnailId", ZZ), NZ("customThumbnailBlurhash", void 0), NZ("customThumbnailVariants", void 0))
        })).catch((ZZ => {
          JZ.current && (YZ({
            text: ZZ.errorMessageForUser ? KZ(ZZ.errorMessageForUser, ZZ.errorMessageTranslationParams) : KZ("thumbnail:failedToSetThumbnail"),
            type: "error"
          }, !0), dZ(iZ.current))
        }))
      }

      function xZ(ZZ) {
        dZ(ZZ), UZ.current = ZZ;
        const fZ = Date.now() - HZ.current;
        fZ >= 1e3 ? lZ() : (YZ({
          text: KZ("thumbnail:settingThumbnail"),
          type: "info"
        }, !1), kZ.current || (kZ.current = setTimeout((() => {
          lZ()
        }), 1e3 - fZ)))
      }
      return (0, aZ.useEffect)((() => {
        !1 === qZ && OZ()
      }), [qZ, OZ]), (0, PZ.jsxs)("div", {
        className: "BloxdForm ThumbnailSection",
        children: [(0, PZ.jsxs)("div", {
          className: "SectionTitle",
          children: [KZ("thumbnail:gameThumbnail"), EZ && (0, PZ.jsx)("span", {
            className: uZ()("ThumbnailActionMsg", `ThumbnailActionMsg--${EZ.type}`),
            children: EZ.text
          })]
        }), (0, PZ.jsxs)(TZ.d, {
          level: 2,
          className: "SectionBody",
          children: [AZ.length > 0 && (0, PZ.jsx)(wZ, {
            rejectedThumbnails: AZ,
            isAcknowledging: eZ,
            onAcknowledge: async function() {
              MZ(!0);
              const ZZ = await Promise.allSettled(AZ.map((ZZ => {
                let {
                  thumbnail: fZ
                } = ZZ;
                return zZ.c.deleteSchematicThumbnail(vZ, ff(fZ))
              })));
              if (!JZ.current) return;
              MZ(!1);
              const fZ = ZZ.filter((ZZ => "rejected" === ZZ.status));
              fZ.length > 0 && (console.error("Failed to acknowledge some thumbnail rejections:", fZ), YZ({
                text: KZ("thumbnail:failedToHideRejections"),
                type: "error"
              }, !0)), OZ()
            }
          }), (0, PZ.jsxs)("div", {
            className: "ThumbnailGrid",
            children: [(0, PZ.jsxs)(TZ.d, {
              level: 3,
              surface: "raised",
              className: uZ()("ThumbnailGridItem ThumbnailGridItemDefault", {
                ThumbnailGridItemSelected: null === XZ
              }),
              onClick: () => xZ(null),
              children: [(0, PZ.jsx)(nZ.e, {
                game: {
                  schematicId: pZ.schematicId,
                  imageBlurhash: pZ.imageBlurhash
                }
              }), (0, PZ.jsx)("div", {
                className: "ThumbnailGridItemLabel ThumbnailDefaultLabel",
                children: KZ("general:default")
              })]
            }), SZ && (0, PZ.jsx)(rZ.d, {}), cZ.map((ZZ => {
              var fZ;
              const QZ = Zf(ZZ);
              return (0, PZ.jsxs)(TZ.d, {
                level: 3,
                surface: "raised",
                className: uZ()("ThumbnailGridItem", {
                  ThumbnailGridItemSelected: ZZ.approved && XZ === ZZ.id,
                  ThumbnailGridItemPending: !ZZ.approved
                }),
                onClick: () => {
                  ZZ.approved && xZ(ZZ.id)
                },
                children: [null !== QZ && (0, PZ.jsx)("img", {
                  src: QZ,
                  alt: ZZ.name
                }), (0, PZ.jsx)(GZ.M, {
                  className: "ThumbnailDeleteButton",
                  onClick: fZ => async function(ZZ, fZ) {
                    ZZ.stopPropagation();
                    const QZ = await sZ.NotificationProvider.showCustomPopup({
                        body: ZZ => (0, PZ.jsx)(RZ, {
                          imageUrl: Zf(fZ),
                          thumbnailName: fZ.name,
                          onClose: fZ => {
                            fZ && (DZ.current = !0), ZZ()
                          }
                        }),
                        middleScreenPopupClassName: "ThumbnailDeleteConfirmPopup",
                        onClose: CZ
                      }).getResult(),
                      aZ = DZ.current;
                    DZ.current = !1, aZ && !0 === QZ && (JZ.current && YZ({
                      text: KZ("thumbnail:deletingThumbnail"),
                      type: "info"
                    }, !1), zZ.c.deleteSchematicThumbnail(vZ, ff(fZ)).then((() => {
                      JZ.current && (YZ({
                        text: KZ("thumbnail:thumbnailDeleted"),
                        type: "success"
                      }, !0), null !== fZ.id && iZ.current === fZ.id && xZ(null), OZ())
                    })).catch((ZZ => {
                      JZ.current && YZ({
                        text: ZZ.errorMessageForUser ? KZ(ZZ.errorMessageForUser, ZZ.errorMessageTranslationParams) : KZ("thumbnail:failedToDeleteThumbnail"),
                        type: "error"
                      }, !0)
                    })))
                  }(fZ, ZZ),
                  children: (0, PZ.jsx)(gZ.d, {
                    name: "trash-can"
                  })
                }), ZZ.approved && (0, PZ.jsx)("div", {
                  className: "ThumbnailGridItemLabel",
                  children: ZZ.name
                }), !ZZ.approved && (0, PZ.jsx)("div", {
                  className: "ThumbnailUnapprovedIcon",
                  children: (0, PZ.jsx)(gZ.d, {
                    name: "hourglass-clock"
                  })
                }), !ZZ.approved && (0, PZ.jsxs)("div", {
                  className: "ThumbnailGridItemLabel ThumbnailPendingLabel",
                  children: [ZZ.name, (0, PZ.jsx)("br", {}), KZ("thumbnail:pendingApproval")]
                })]
              }, null !== (fZ = ZZ.id) && void 0 !== fZ ? fZ : ZZ.pendingKey)
            })), (0, PZ.jsxs)("div", {
              className: uZ()("ThumbnailGridItem ThumbnailUploadTile", {
                ThumbnailUploadTileDisabled: !IZ
              }),
              onClick: () => {
                IZ && function(ZZ) {
                  let {
                    schematicId: fZ,
                    ownedThumbnailCount: QZ,
                    onThumbnailReady: aZ,
                    onClose: GZ
                  } = ZZ;
                  sZ.NotificationProvider.showCustomPopup({
                    body: ZZ => (0, PZ.jsx)(FZ, {
                      schematicId: fZ,
                      ownedThumbnailCount: QZ,
                      onClose: ZZ,
                      onThumbnailReady: aZ
                    }),
                    middleScreenPopupClassName: "SchematicThumbnailPopup",
                    onClose: GZ,
                    unlockPointerKey: "schematicThumbnailUploaderPopup"
                  })
                }({
                  schematicId: pZ.schematicId,
                  ownedThumbnailCount: cZ.length,
                  onThumbnailReady: mZ,
                  onClose: CZ
                })
              },
              children: [(0, PZ.jsx)(gZ.d, {
                name: "plus"
              }), (0, PZ.jsx)("div", {
                className: "ThumbnailGridItemLabel",
                children: KZ("thumbnail:uploadThumbnail")
              })]
            })]
          })]
        })]
      })
    }
    var af = QZ(3085),
      sf = QZ(8580),
      Gf = QZ(8585),
      pf = QZ(8587);

    function yf(ZZ) {
      let {
        schematicData: fZ,
        setTexturePack: QZ,
        initializeTexturePack: sZ,
        publishFormEnabled: GZ
      } = ZZ;
      const {
        t: pZ
      } = (0, yZ.J)(), [rZ, NZ] = (0, aZ.useState)(null), [gZ, IZ] = (0, aZ.useState)(null), [CZ, KZ] = (0, aZ.useState)(!1), vZ = (0, hZ.b)(), qZ = GZ && !CZ, zZ = fZ.customTexturePackKey;

      function oZ(ZZ) {
        var fZ;
        NZ(ZZ.metaData.id), IZ(null !== (fZ = ZZ.metaData.fromFolderName) && void 0 !== fZ ? fZ : null), (ZZ.metaData.id !== af.r.CUSTOM || ZZ.metaData.fromFolderName) && QZ(ZZ)
      }
      return (0, aZ.useEffect)((() => {
        zZ && (KZ(!0), (0, sf.d)(zZ).then((ZZ => {
          var fZ;
          vZ.current && (ZZ ? (NZ(ZZ.metaData.id), IZ(null !== (fZ = ZZ.metaData.fromFolderName) && void 0 !== fZ ? fZ : null), sZ(ZZ)) : console.error(`No texture pack at ${zZ}`))
        })).catch((ZZ => {
          console.error("Error fetching texture pack: ", ZZ)
        })).finally((() => {
          KZ(!1)
        })))
      }), [zZ, sZ, vZ]), (0, PZ.jsxs)("div", {
        className: "BloxdForm TexturePackSection",
        children: [(0, PZ.jsx)("div", {
          className: "SectionTitle",
          children: pZ("customTexturePack:customTexturePack")
        }), (0, PZ.jsxs)("div", {
          className: "TexturePackList",
          children: [(0, PZ.jsx)(TZ.d, {
            level: 3,
            className: uZ()("TexturePack", {
              Selected: null === rZ && !CZ,
              Disabled: !qZ
            }),
            onClick: () => {
              qZ && (NZ(null), QZ(null), IZ(null))
            },
            children: (0, PZ.jsx)("div", {
              className: "TexturePackName",
              children: "No Override"
            })
          }), Object.values(af.r).map((ZZ => (0, PZ.jsx)(Gf.c, {
            id: ZZ,
            isSelected: ZZ === rZ,
            setSelected: oZ,
            disabled: !qZ
          }, ZZ)))]
        }), rZ === af.r.CUSTOM && (0, PZ.jsx)(pf.b, {
          folderName: gZ,
          onTexturePackUpdated: oZ,
          disabled: !qZ,
          maxFileSizeMb: 25,
          packOwner: "customGame"
        })]
      })
    }
    var rf = QZ(8634),
      Nf = QZ(481),
      gf = QZ(8509),
      If = QZ(5697);

    function Cf(ZZ) {
      var fZ;
      let {
        gameCategory: QZ,
        setGameCategory: aZ,
        disabled: sZ
      } = ZZ;
      const pZ = null !== (fZ = (0, Nf.xb)(QZ)) && void 0 !== fZ ? fZ : "other";
      return (0, PZ.jsxs)("div", {
        className: "GameCategoryPicker",
        children: [(0, PZ.jsx)(gf.g, {
          label: "worldBuilder:gameCategoryGroup",
          className: "GameCategoryGroup",
          disabled: sZ,
          children: (0, PZ.jsx)(If.c, {
            options: Nf.jb.map((ZZ => ({
              value: ZZ,
              label: Nf.gb[ZZ]
            }))),
            value: pZ,
            onChange: ZZ => {
              ZZ.value !== pZ && aZ(Nf.eb[ZZ.value][0])
            }
          })
        }), (0, PZ.jsx)(gf.g, {
          label: "worldBuilder:gameCategory",
          className: "GameCategory",
          disabled: sZ,
          children: (0, PZ.jsx)(TZ.d, {
            level: 2,
            surface: "panel",
            className: "GameCategoryOptions",
            children: Nf.eb[pZ].map((ZZ => (0, PZ.jsx)(GZ.U, {
              active: ZZ === QZ,
              onClick: () => {
                aZ(ZZ)
              },
              children: (0, Nf.vb)(ZZ)
            }, ZZ)))
          })
        })]
      })
    }
    var Kf = QZ(8529);

    function vf(ZZ) {
      let {
        editor: fZ,
        onClose: QZ
      } = ZZ;
      const {
        t: aZ
      } = (0, yZ.J)(), {
        schematicData: sZ,
        updateSchematicData: GZ,
        publishFormEnabled: rZ,
        formEnabled: NZ
      } = fZ;
      return (0, PZ.jsxs)(PZ.Fragment, {
        children: [(0, PZ.jsxs)(CZ.b, {
          icon: "pen-to-square",
          title: aZ("worldBuilder:basicsSection"),
          disabled: !NZ,
          children: [(0, PZ.jsx)(CZ.c, {
            label: aZ("general:name"),
            caption: aZ("worldBuilder:schematicNameTagsHint"),
            children: (0, PZ.jsx)(pZ.e, {
              className: "SchematicPageName",
              defaultValue: sZ.name,
              onValueChange: ZZ => GZ("name", ZZ),
              placeholderText: aZ("worldBuilder:schematicNamePlaceholder"),
              maxLength: IZ.fb
            })
          }), (0, PZ.jsx)(CZ.c, {
            label: aZ("general:description"),
            children: (0, PZ.jsx)(pZ.e, {
              className: "SchematicPageDescription",
              useTextarea: !0,
              defaultValue: sZ.description,
              onValueChange: ZZ => GZ("description", ZZ),
              placeholderText: aZ("worldBuilder:schematicDescriptionPlaceholder"),
              maxLength: IZ.db
            })
          }), (0, PZ.jsx)(Cf, {
            gameCategory: sZ.gameCategory,
            setGameCategory: ZZ => GZ("gameCategory", ZZ),
            disabled: !rZ
          }), !0 === sZ.gamePublished && (0, PZ.jsx)(Qf, {
            schematicData: sZ,
            updateSchematicData: GZ,
            publishFormEnabled: rZ,
            onClose: function() {
              null === QZ || void 0 === QZ || QZ()
            }
          }), (0, PZ.jsx)(Kf.g, {})]
        }), (0, PZ.jsx)(CZ.f, {
          schematicData: sZ,
          updateSchematicData: GZ,
          publishFormEnabled: rZ,
          formEnabled: NZ
        }), !0 === sZ.gamePublished && (0, PZ.jsx)(CZ.b, {
          icon: "palette",
          title: aZ("worldBuilder:texturePackSection"),
          disabled: !NZ,
          children: (0, PZ.jsx)(yf, {
            schematicData: sZ,
            setTexturePack: fZ.setTexturePack,
            initializeTexturePack: fZ.initializeTexturePack,
            publishFormEnabled: rZ
          })
        })]
      })
    }

    function uf(ZZ) {
      let {
        editor: fZ
      } = ZZ;
      const {
        t: QZ
      } = (0, yZ.J)(), {
        schematicData: aZ,
        formEnabled: sZ,
        hasUnsavedChanges: pZ,
        publishSuspendedUntil: IZ
      } = fZ, CZ = (0, AZ.h)(), KZ = !0 === aZ.gamePublished ? IZ : null, vZ = sZ && pZ && null === KZ;
      return (0, PZ.jsxs)("footer", {
        className: "SchematicPageFooter",
        children: [null !== KZ && (0, PZ.jsx)("div", {
          className: "SchematicPageFooterNotice",
          children: CZ(KZ)
        }), sZ && pZ && null === KZ && (0, PZ.jsxs)("div", {
          className: "SchematicPageFooterStatus",
          children: [(0, PZ.jsx)("span", {
            className: "SchematicPageFooterStatusDot"
          }), QZ("worldBuilder:unsavedChanges")]
        }), (0, PZ.jsx)(NZ.h, {
          tooltipInner: (0, PZ.jsx)("div", {
            className: "SaveButtonTooltip",
            children: QZ(sZ && !pZ ? "worldBuilder:saveChangesNoneDescription" : "worldBuilder:saveChangesDescription")
          }),
          children: (0, PZ.jsxs)(GZ.d, {
            className: "SaveChangesButton",
            onClick: () => fZ.saveSchematic(aZ.gamePublished),
            disabled: !vZ,
            children: [(0, PZ.jsxs)("span", {
              className: sZ ? "" : "SaveChangesButtonBodyHidden",
              children: [(0, PZ.jsx)(gZ.d, {
                name: "wrench"
              }), " ", QZ("worldBuilder:saveChanges")]
            }), !sZ && (0, PZ.jsx)(rZ.d, {})]
          })
        })]
      })
    }

    function qf(ZZ) {
      let {
        schematic: fZ,
        onSchematicUpdate: QZ,
        onClose: sZ,
        inSourceWorld: pZ,
        presetGameCategory: rZ
      } = ZZ;
      const {
        t: NZ
      } = (0, yZ.J)();

      function gZ() {
        null === sZ || void 0 === sZ || sZ()
      }
      const IZ = (0, rf.e)(fZ, {
        onNavigateAway: gZ,
        inSourceWorld: pZ,
        presetGameCategory: rZ
      });
      return (0, aZ.useEffect)((() => {
        null === QZ || void 0 === QZ || QZ(IZ.schematicData)
      }), [IZ.schematicData, QZ]), (0, PZ.jsxs)("div", {
        className: "SchematicPage SchematicPagePopupVariant",
        children: [(0, PZ.jsxs)("div", {
          className: "SchematicPageBody",
          children: [(0, PZ.jsx)(GZ.b, {
            onClick: gZ,
            children: NZ("worldBuilder:back")
          }), (0, PZ.jsx)(CZ.b, {
            icon: "rocket-launch",
            title: NZ("worldBuilder:actionsSection"),
            disabled: !IZ.formEnabled,
            children: (0, PZ.jsx)(KZ.c, {
              editor: IZ
            })
          }), (0, PZ.jsx)(vf, {
            editor: IZ,
            onClose: gZ
          })]
        }), (0, PZ.jsx)(uf, {
          editor: IZ
        })]
      })
    }

    function zf(ZZ) {
      let {
        schematic: fZ,
        onSchematicUpdate: QZ,
        onClose: aZ,
        inSourceWorld: GZ,
        presetGameCategory: pZ
      } = ZZ;
      sZ.NotificationProvider.showCustomPopup({
        body: ZZ => (0, PZ.jsx)(qf, {
          schematic: fZ,
          onSchematicUpdate: QZ,
          onClose: ZZ,
          inSourceWorld: GZ,
          presetGameCategory: pZ
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: aZ,
        unlockPointerKey: "schematicPagePopup"
      })
    }
  },
  8523: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => uZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(1509),
      yZ = QZ(1829),
      rZ = QZ(1909),
      NZ = QZ(1794),
      gZ = QZ(1923),
      IZ = QZ(8529),
      CZ = QZ(1791),
      KZ = QZ(8543),
      vZ = QZ(1395);

    function uZ(ZZ) {
      let {
        editor: fZ,
        className: QZ,
        publishRefusal: sZ = null
      } = ZZ;
      const {
        t: uZ
      } = (0, pZ.J)(), {
        schematicData: qZ,
        formEnabled: zZ,
        publishFormEnabled: hZ,
        publishSuspendedUntil: oZ
      } = fZ, nZ = !zZ || !hZ, JZ = (0, KZ.h)(), [cZ, bZ] = (0, aZ.useState)(!1), AZ = () => {
        bZ(!1)
      };
      return (0, vZ.jsxs)("div", {
        className: GZ()("PublishButtonContainer", QZ),
        children: [fZ.canEditSourceWorld && (0, vZ.jsxs)(rZ.d, {
          onClick: fZ.editSourceWorld,
          disabled: !zZ,
          children: [(0, vZ.jsx)(yZ.d, {
            name: "edit"
          }), " ", uZ("worldBuilder:editSourceWorld")]
        }), !qZ.gamePublished && (0, vZ.jsx)(NZ.h, {
          tooltipInner: (0, vZ.jsx)("div", {
            className: "PublishButtonTooltip",
            children: null !== sZ && void 0 !== sZ ? sZ : uZ("worldBuilder:publishAsGameDescription")
          }),
          children: (0, vZ.jsxs)(rZ.k, {
            onClick: () => {
              if (!0 !== qZ.isStarterAutoExport) return fZ.saveSchematic(!0);
              bZ(!0)
            },
            disabled: nZ || null !== sZ || null !== oZ,
            children: [(0, vZ.jsx)(yZ.d, {
              name: "rocket-launch"
            }), " ", uZ("worldBuilder:publishAsGame"), " ", (0, vZ.jsx)(yZ.d, {
              name: "info-circle"
            })]
          })
        }), !0 === qZ.gamePublished && (0, vZ.jsxs)(vZ.Fragment, {
          children: [(0, vZ.jsx)(NZ.h, {
            tooltipInner: (0, vZ.jsx)("div", {
              className: "PublishButtonTooltip",
              children: uZ("worldBuilder:unpublishAsGameDescription")
            }),
            children: (0, vZ.jsxs)(rZ.M, {
              onClick: fZ.unpublishSchematic,
              disabled: nZ,
              children: [(0, vZ.jsx)(yZ.d, {
                name: "rocket-launch"
              }), " ", uZ("worldBuilder:unpublishAsGame"), " ", (0, vZ.jsx)(yZ.d, {
                name: "info-circle"
              })]
            })
          }), (0, vZ.jsxs)(rZ.d, {
            onClick: fZ.playGame,
            disabled: nZ,
            children: [(0, vZ.jsx)(yZ.d, {
              name: "joystick"
            }), " ", uZ("general:playGame")]
          })]
        }), !zZ && (0, vZ.jsx)(gZ.d, {
          loaderType: "Secondary"
        }), !qZ.gamePublished && null !== oZ && (0, vZ.jsx)("div", {
          className: "PublishSuspendedNotice",
          children: JZ(oZ)
        }), fZ.askingPublishingPolicy && (0, vZ.jsx)(IZ.c, {
          onAnswer: fZ.answerPublishingPolicy
        }), cZ && (0, vZ.jsx)(CZ.f, {
          close: AZ,
          title: "worldBuilder:exportBeforePublish",
          confirm: {
            text: "general:ok",
            onClick: AZ
          }
        })]
      })
    }
  },
  8580: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ,
      f: () => GZ
    });
    var aZ = QZ(1514),
      sZ = QZ(1957);
    async function GZ(ZZ, fZ) {
      try {
        return await sZ.c.getGame(ZZ, fZ, !0)
      } catch (QZ) {
        if ((0, sZ.e)(QZ)) throw QZ;
        return console.error("Failed to get game, asking again", QZ), await sZ.c.getGame(ZZ, fZ, !0)
      }
    }
    async function pZ(ZZ) {
      const fZ = await fetch(`${aZ.clientSideServerUrls.s3Url}/${ZZ}`, {
        headers: {
          Accept: "application/json"
        }
      });
      if (404 === fZ.status || 403 === fZ.status) return null;
      if (!fZ.ok) throw new Error(`Failed to download the texture pack (${fZ.status})`);
      return await fZ.json()
    }
  },
  8543: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => yZ,
      e: () => rZ,
      h: () => NZ
    });
    var aZ = QZ(74),
      sZ = QZ(1957),
      GZ = QZ(1509),
      pZ = QZ(1422);

    function yZ() {
      let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
      const {
        userContext: fZ
      } = (0, pZ.d)(), [QZ, GZ] = (0, aZ.useState)((() => ({
        loading: ZZ && fZ.isLoggedIn(),
        eligibility: null
      })));
      if ((0, aZ.useEffect)((() => {
          if (!ZZ || !fZ.isLoggedIn()) return void GZ({
            loading: !1,
            eligibility: null
          });
          let QZ = !1;
          return sZ.c.getCreatorEligibility(fZ).then((ZZ => {
            QZ || GZ({
              loading: !1,
              eligibility: ZZ
            })
          })).catch((ZZ => {
            console.warn("Failed to load creator eligibility", ZZ), QZ || GZ({
              loading: !1,
              eligibility: null
            })
          })), () => {
            QZ = !0
          }
        }), [fZ, ZZ]), null === QZ.eligibility) return QZ;
      const yZ = Date.now(),
        {
          thumbnailUploadWait: rZ,
          publishSuspendedUntil: NZ
        } = QZ.eligibility;
      return {
        loading: QZ.loading,
        eligibility: {
          thumbnailUploadWait: null !== rZ && rZ.until > yZ ? rZ : null,
          publishSuspendedUntil: null !== NZ && NZ > yZ ? NZ : null
        }
      }
    }

    function rZ() {
      const {
        t: ZZ,
        selectedLanguage: fZ
      } = (0, GZ.J)();
      return (QZ, aZ) => ZZ(QZ, {
        date: (0, GZ.i)(fZ.code, QZ, aZ, {
          dateStyle: "medium",
          timeStyle: "short"
        })
      })
    }

    function NZ() {
      const {
        t: ZZ,
        selectedLanguage: fZ
      } = (0, GZ.J)();
      return QZ => {
        const aZ = "worldBuilder:publishSuspended";
        return ZZ(aZ, {
          date: (0, GZ.i)(fZ.code, aZ, QZ, {
            dateStyle: "medium",
            timeStyle: "short",
            timeZone: "UTC"
          })
        })
      }
    }
  },
  8634: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => oZ
    });
    var aZ = QZ(74),
      sZ = QZ(137),
      GZ = QZ(164),
      pZ = QZ(459),
      yZ = QZ(4001),
      rZ = QZ(2003),
      NZ = QZ(20),
      gZ = QZ(2637),
      IZ = QZ(1957),
      CZ = QZ(3127),
      KZ = QZ(1782),
      vZ = QZ(2158),
      uZ = QZ(1422),
      qZ = QZ(1970),
      zZ = QZ(8543);

    function hZ(ZZ, fZ) {
      return {
        schematicId: ZZ.schematicId,
        name: ZZ.name,
        description: ZZ.description,
        gamePublished: fZ,
        gameCategory: ZZ.gameCategory,
        defaultGamemode: ZZ.defaultGamemode,
        voidDeathHeight: ZZ.voidDeathHeight,
        disableKeepInventory: ZZ.disableKeepInventory,
        disableTpRequests: ZZ.disableTpRequests,
        disableLobbySpawn: ZZ.disableLobbySpawn,
        disableMobs: ZZ.disableMobs,
        disableSpawnProtection: ZZ.disableSpawnProtection,
        disableFallDamage: ZZ.disableFallDamage,
        worldBorder: ZZ.worldBorder,
        hideLobbyCode: ZZ.hideLobbyCode,
        enableSmpMarketplace: ZZ.enableSmpMarketplace,
        enableSurvivalGuns: ZZ.enableSurvivalGuns,
        enableSpawnReset: ZZ.enableSpawnReset,
        enableDayNight: ZZ.enableDayNight,
        persistWorld: ZZ.persistWorld,
        persistInventory: ZZ.persistInventory
      }
    }

    function oZ(ZZ) {
      var fZ, QZ;
      let {
        onNavigateAway: oZ,
        inSourceWorld: nZ = !1,
        canManage: JZ = !0,
        presetGameCategory: cZ = null
      } = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      const {
        userContext: bZ
      } = (0, uZ.d)(), AZ = (0, qZ.useNavigatePreserveSearch)(), [WZ, SZ] = (0, aZ.useState)({
        ...ZZ,
        gameCategory: null !== cZ && void 0 !== cZ ? cZ : ZZ.gameCategory
      }), [LZ, eZ] = (0, aZ.useState)("Enter"), [MZ, XZ] = (0, aZ.useState)(void 0), [dZ, EZ] = (0, aZ.useState)(!1), tZ = (0, aZ.useRef)(hZ(ZZ, ZZ.gamePublished)), iZ = (0, aZ.useRef)(void 0), HZ = "Enter" === LZ, PZ = null !== (fZ = null === (QZ = (0, zZ.c)(JZ).eligibility) || void 0 === QZ ? void 0 : QZ.publishSuspendedUntil) && void 0 !== fZ ? fZ : null, UZ = bZ.playerHasRank("developer") || bZ.playerHasRank("admin") || "Enter" === LZ && !1 !== WZ.schematicContainsSpawnBlock, kZ = void 0 !== MZ && MZ !== iZ.current || JSON.stringify(hZ(WZ, WZ.gamePublished)) !== JSON.stringify(tZ.current);

      function VZ(ZZ, fZ) {
        SZ((QZ => ({
          ...QZ,
          [ZZ]: fZ
        })))
      }
      const DZ = (0, aZ.useCallback)((ZZ => {
        iZ.current = ZZ, XZ(ZZ)
      }), []);

      function YZ() {
        return (0, rZ.x)((0, GZ.A)(WZ.schematicId), WZ)
      }

      function OZ(ZZ, fZ) {
        eZ("Loading");
        const QZ = hZ(WZ, ZZ),
          aZ = MZ !== iZ.current ? MZ : void 0;
        IZ.c.updateSchematic(bZ, QZ, aZ, fZ).then((fZ => {
          let {
            customTexturePackKey: aZ
          } = fZ;
          eZ("Success"), VZ("customTexturePackKey", aZ), tZ.current = QZ, iZ.current = void 0, XZ(void 0), !ZZ || WZ.gamePublished || oZ || vZ.k.showGamePublished(WZ.name, YZ()), setTimeout((() => {
            VZ("gamePublished", ZZ), eZ("Enter")
          }), 1e3)
        })).catch((ZZ => {
          if (ZZ instanceof pZ.e && ZZ.errorMessageForUser === yZ.N && void 0 === fZ) return eZ("Enter"), void EZ(!0);
          var QZ;
          (console.error("Failed to save schematic:", ZZ), eZ("Error"), ZZ instanceof pZ.e && ZZ.errorMessageForUser) && KZ.NotificationProvider.showAlertPopup({
            title: "worldBuilder:changesNotSaved",
            subtitle: ZZ.errorMessageForUser,
            textOpts: {
              subtitle: null !== (QZ = ZZ.errorMessageTranslationParams) && void 0 !== QZ ? QZ : void 0
            },
            confirmText: "general:ok"
          });
          setTimeout((() => {
            eZ("Enter")
          }), 1e3)
        }))
      }
      return {
        schematicData: WZ,
        updateSchematicData: VZ,
        setTexturePack: XZ,
        initializeTexturePack: DZ,
        updateState: LZ,
        formEnabled: HZ,
        publishFormEnabled: UZ,
        hasUnsavedChanges: kZ,
        publishSuspendedUntil: PZ,
        canEditSourceWorld: !nZ,
        saveSchematic: OZ,
        unpublishSchematic: function() {
          KZ.NotificationProvider.showPromptPopup({
            icon: "rocket-launch",
            title: "worldBuilder:unpublishAsGameConfirmTitle",
            subtitle: "worldBuilder:unpublishAsGameConfirmSubtitle",
            confirmText: "worldBuilder:unpublishAsGame",
            cancelText: "general:cancel",
            tone: "destructive",
            unlockPointerKey: "unpublishGamePrompt"
          }).getResult().then((ZZ => {
            !0 === ZZ && OZ(!1)
          }))
        },
        askingPublishingPolicy: dZ,
        answerPublishingPolicy: function(ZZ) {
          EZ(!1), ZZ && OZ(!0, yZ.Q)
        },
        editSourceWorld: function() {
          eZ("Loading"), CZ.c.getSourceWorld(WZ.schematicId).then((ZZ => {
            gZ.gameBridge.send("leaveGame", {
              reloadPath: "/"
            }), (0, NZ.m)("other"), AZ((0, sZ.d)("classic", ZZ)), null === oZ || void 0 === oZ || oZ()
          })).catch((ZZ => {
            console.error("Failed to get source world:", ZZ), eZ("Error"), setTimeout((() => {
              eZ("Enter")
            }), 1e3)
          }))
        },
        playGame: function() {
          gZ.gameBridge.send("leaveGame", {
            reloadPath: "/"
          }), AZ(YZ()), null === oZ || void 0 === oZ || oZ()
        }
      }
    }
  },
  8533: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => rZ
    });
    var aZ = QZ(74),
      sZ = QZ(1360),
      GZ = QZ.n(sZ),
      pZ = QZ(2269),
      yZ = QZ(1395);

    function rZ(ZZ) {
      let {
        children: fZ,
        className: QZ,
        padDefaultFocus: sZ = !1,
        onScrolledToEnd: rZ
      } = ZZ;
      const NZ = (0, aZ.useRef)(null),
        {
          after: gZ
        } = (0, pZ.k)(NZ, "y");
      return (0, aZ.useEffect)((() => {
        gZ || null === rZ || void 0 === rZ || rZ()
      }), [gZ, rZ]), (0, yZ.jsx)("div", {
        ref: NZ,
        className: GZ()("ScrollToEndText", QZ, {
          ScrollToEndTextMoreBelow: gZ
        }),
        tabIndex: 0,
        "data-pad-focusable": !0,
        "data-pad-default-focus": sZ || void 0,
        children: fZ
      })
    }
  },
  8514: () => {}
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);