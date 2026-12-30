export const id = 145;
export const ids = [145, 150];
export const modules = {
  39413: (KK, wK, iK) => {
    iK.r(wK), iK.d(wK, {
      CreateCustomLobby: () => JK
    });
    var pK = iK(1574),
      aK = (iK(39422), iK(8773)),
      AK = iK(59),
      XK = iK(2337),
      VK = iK(1340),
      rK = iK.n(VK),
      QK = iK(6021),
      WK = iK(1403),
      UK = iK(1505),
      vK = iK(3254),
      sK = iK(1974),
      jK = iK(39428),
      tK = iK(1496),
      RK = iK(110),
      cK = iK(2029),
      PK = iK(26),
      uK = iK(1983),
      YK = iK(430),
      qK = iK(8761),
      gK = iK(117),
      IK = iK(722),
      LK = iK(710),
      HK = iK(8770),
      hK = iK(1884),
      NK = iK(39435),
      bK = iK(39444),
      CK = iK(1606),
      DK = iK(1368);

    function JK(KK) {
      var wK, iK, VK, JK;
      let {
        gameNameWithVariation: MK,
        close: OK,
        initialDefaultGamemode: dK
      } = KK;
      const {
        t: fK
      } = (0, tK.C)(), eK = (0, cK.useNavigatePreserveSearch)(), [oK, FK] = (0, AK.useState)("Enter"), [ZK, xK] = (0, AK.useState)(""), yK = AK.useRef(null), zK = null === (wK = gK.d[MK]) || void 0 === wK ? void 0 : wK.showWorldsInsteadOfCustomLobbies, SK = zK ? 1 : null === (iK = gK.d[MK]) || void 0 === iK ? void 0 : iK.customLobbyCustomSchematicLimit, [mK, TK] = (0, AK.useState)(!zK);
      dK || (dK = "classic_creative" === MK || "classic_creativeFlat" === MK ? "creative" : "classic" === MK ? "peaceful" : "survival");
      const GK = {
        baseOptions: {
          gameNameWithVariation: zK ? "classic" : MK,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === MK ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      zK && (GK.worldOptions = {
        defaultGamemode: dK,
        disableProtectors: !1,
        spawnProtection: !0,
        disableTpRequests: !1,
        disableTribeCreation: !1,
        disableLobbySpawn: !1,
        voidDeathHeight: -1e4,
        worldBorder: null,
        disableFallDamage: !0,
        disableMobs: !1,
        disableReplays: !1,
        worldGenSeed: "",
        enableSmpMarketplace: !1,
        enableSurvivalGuns: !1,
        enableSpawnReset: !1,
        enableDayNight: !0
      });
      const [EK, kK] = (0, AK.useState)(GK), [lK, nK] = (0, AK.useState)(null);

      function BK(KK, wK) {
        kK({
          ...EK,
          baseOptions: {
            ...EK.baseOptions,
            [KK]: wK
          }
        })
      }

      function Kw(KK, wK) {
        kK({
          ...EK,
          listedOptions: {
            ...EK.listedOptions,
            [KK]: wK
          }
        })
      }

      function ww(KK, wK) {
        kK({
          ...EK,
          worldOptions: {
            ...EK.worldOptions,
            [KK]: wK
          }
        })
      }

      function iw(KK) {
        kK({
          ...EK,
          mapOptions: {
            ...EK.mapOptions,
            ...KK
          }
        })
      }(0, AK.useEffect)((() => {
        vK.d.getNewStarterName().then((KK => {
          kK((wK => "" !== wK.baseOptions.name ? wK : {
            ...wK,
            baseOptions: {
              ...wK.baseOptions,
              name: KK
            }
          }))
        })).catch((KK => {
          console.error("Error getting new starter name:", KK)
        }))
      }), []), (0, AK.useEffect)((() => {
        "customSchematic" === EK.mapOptions.mapType && null === lK && (0, WK.postJsonWithMetricsCookiesAndJsonResponse)(`${UK.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((KK => {
          nK(KK)
        }))
      }), [EK.mapOptions.mapType, lK]);
      const pw = {
          tpRequests: {
            isEnabled: () => !EK.worldOptions.disableTpRequests,
            kN: KK => {
              ww("disableTpRequests", !KK)
            }
          },
          spawnProtection: {
            isEnabled: () => EK.worldOptions.spawnProtection,
            kN: KK => {
              ww("spawnProtection", KK)
            }
          },
          spawnReset: {
            isEnabled: () => EK.worldOptions.enableSpawnReset,
            kN: KK => {
              ww("enableSpawnReset", KK)
            }
          },
          smpMarketplace: {
            isEnabled: () => EK.worldOptions.enableSmpMarketplace,
            kN: KK => {
              ww("enableSmpMarketplace", KK)
            }
          },
          survivalGuns: {
            isEnabled: () => EK.worldOptions.enableSurvivalGuns,
            kN: KK => {
              ww("enableSurvivalGuns", KK)
            }
          },
          fallDamage: {
            isEnabled: () => !EK.worldOptions.disableFallDamage,
            kN: KK => {
              ww("disableFallDamage", !KK)
            }
          },
          dayNight: {
            isEnabled: () => EK.worldOptions.enableDayNight,
            kN: KK => {
              ww("enableDayNight", KK)
            }
          }
        },
        aw = "Enter" !== oK,
        Aw = (0, DK.jsx)(qK.h, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== oK,
          children: (0, DK.jsx)(XK.d, {
            domRef: yK,
            onValueChange: (KK, wK) => {
              const iK = (0, LK.eb)(KK);
              BK("name", iK), yK.current.value = iK
            },
            maxLength: LK.G,
            defaultValue: EK.baseOptions.name
          })
        });
      return (0, DK.jsxs)("div", {
        className: rK()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === oK,
          AdvancedMode: mK
        }),
        children: [(0, DK.jsx)(CK.d, {
          children: fK(zK ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === oK && (0, DK.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, DK.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, DK.jsx)(hK.b, {
              name: "check"
            }), (0, DK.jsx)(uK.c, {})]
          }), (0, DK.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, DK.jsx)(sK.k, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, PK.p)("worldCreation"), eK((0, RK.d)(MK, EK.baseOptions.name))
              },
              children: fK("homePage:joinLobbyName", {
                lobbyName: EK.baseOptions.name
              })
            })
          })]
        }), (0, DK.jsx)(bK.d, {
          locked: aw,
          children: (0, DK.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!mK && Aw, mK && (0, DK.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, DK.jsx)("div", {
                className: "SectionTitle",
                children: fK("customLobby:generalOptions")
              }), (0, DK.jsxs)(pK.d, {
                level: 2,
                className: "SectionBody",
                children: [Aw, (0, DK.jsx)(qK.h, {
                  label: "customLobby:visibility",
                  circleInfoText: fK("customLobby:visibilityDescription"),
                  disabled: "Enter" !== oK,
                  children: (0, DK.jsx)(QK.d, {
                    options: aK.t.map((KK => ({
                      value: KK,
                      label: aK.g[KK]
                    }))),
                    value: EK.baseOptions.visibility,
                    onChange: KK => {
                      BK("visibility", KK.value)
                    }
                  })
                })]
              })]
            }), zK && (0, DK.jsx)(NK.b, {
              value: EK.worldOptions.defaultGamemode,
              onChange: KK => {
                ww("defaultGamemode", KK)
              },
              showAll: mK,
              disabled: aw
            }), (zK || !(0, YK.K)(SK) && SK > 0) && (0, DK.jsx)(NK.d, {
              mapTypes: zK ? aK.P : aK.s,
              value: EK.mapOptions.mapType,
              onChange: KK => {
                const wK = {
                  mapType: KK
                };
                "customSchematic" !== KK && (wK.schematicIdList = []), iw(wK)
              },
              showAll: mK,
              disabled: aw,
              children: "customSchematic" === EK.mapOptions.mapType && (0, DK.jsxs)(DK.Fragment, {
                children: [(0, DK.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [zK && fK("customLobby:selectWorldSchematic"), !zK && fK("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: SK
                  })]
                }), (0, DK.jsx)("div", {
                  className: rK()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== oK
                  }),
                  children: (0, DK.jsx)(jK.b, {
                    loading: null === lK,
                    schematics: null !== lK && void 0 !== lK ? lK : [],
                    onSchematicPicked: function(KK) {
                      const wK = EK.mapOptions.schematicIdList;
                      if (wK.includes(KK.schematicId)) iw({
                        schematicIdList: wK.filter((wK => wK !== KK.schematicId))
                      });
                      else {
                        if (SK && EK.mapOptions.schematicIdList.length >= SK) return;
                        iw({
                          schematicIdList: [...EK.mapOptions.schematicIdList, KK.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: EK.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), mK && (0, DK.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, DK.jsx)("div", {
                className: "SectionTitle",
                children: fK("customLobby:listedOptions")
              }), (0, DK.jsxs)(pK.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, DK.jsx)(qK.h, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== oK,
                  children: (0, DK.jsx)(XK.d, {
                    onValueChange: (KK, wK) => {
                      Kw("description", KK)
                    },
                    maxLength: 100,
                    defaultValue: EK.listedOptions.description
                  })
                }), (0, DK.jsx)(qK.h, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== oK,
                  children: (0, DK.jsx)(pK.d, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, DK.jsx)("input", {
                      type: "color",
                      value: EK.listedOptions.color,
                      onChange: KK => {
                        Kw("color", KK.target.value)
                      }
                    })
                  })
                }), (0, DK.jsx)(qK.h, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== oK,
                  children: (0, DK.jsx)(XK.d, {
                    onValueChange: (KK, wK) => {
                      Kw("emojis", KK)
                    },
                    maxLength: 6,
                    defaultValue: EK.listedOptions.emojis
                  })
                })]
              })]
            }), mK && zK && (0, DK.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, DK.jsx)("div", {
                className: "SectionTitle",
                children: fK("customLobby:advancedOptions")
              }), (0, DK.jsxs)(pK.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, DK.jsx)(qK.h, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== oK,
                  children: (0, DK.jsx)(XK.d, {
                    onValueChange: (KK, wK) => {
                      ww("worldGenSeed", KK)
                    },
                    maxLength: LK.G
                  })
                }), (0, DK.jsx)(qK.h, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== oK,
                  children: (0, DK.jsx)(qK.d, {
                    checked: EK.worldOptions.disableProtectors,
                    setChecked: KK => {
                      ww("disableProtectors", KK)
                    }
                  })
                }), (0, DK.jsx)(qK.h, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== oK,
                  children: (0, DK.jsx)(qK.d, {
                    checked: EK.worldOptions.disableTribeCreation,
                    setChecked: KK => {
                      ww("disableTribeCreation", KK)
                    }
                  })
                }), (0, DK.jsx)(qK.h, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== oK,
                  children: (0, DK.jsx)("input", {
                    type: "number",
                    max: IK.P,
                    value: null !== (VK = EK.worldOptions.voidDeathHeight) && void 0 !== VK ? VK : "",
                    onChange: KK => {
                      const wK = parseInt(KK.target.value);
                      ww("voidDeathHeight", isNaN(wK) ? null : wK)
                    }
                  })
                }), (0, DK.jsx)(qK.h, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== oK,
                  children: (0, DK.jsx)(qK.d, {
                    checked: EK.worldOptions.disableLobbySpawn,
                    setChecked: KK => {
                      ww("disableLobbySpawn", KK)
                    }
                  })
                }), (0, DK.jsx)(qK.h, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== oK,
                  children: (0, DK.jsx)("input", {
                    type: "number",
                    min: IK.W,
                    max: IK.S,
                    value: null !== (JK = EK.worldOptions.worldBorder) && void 0 !== JK ? JK : "",
                    onChange: KK => {
                      const wK = parseInt(KK.target.value);
                      ww("worldBorder", isNaN(wK) ? null : wK)
                    }
                  })
                }), (0, DK.jsx)(qK.h, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== oK,
                  children: (0, DK.jsx)(qK.d, {
                    checked: EK.worldOptions.disableMobs,
                    setChecked: KK => {
                      ww("disableMobs", KK)
                    }
                  })
                }), (0, DK.jsx)(qK.h, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== oK,
                  children: (0, DK.jsx)(qK.d, {
                    checked: !0 === EK.worldOptions.disableReplays,
                    setChecked: KK => {
                      ww("disableReplays", KK)
                    }
                  })
                })]
              })]
            }), zK && (0, DK.jsx)(HK.b, {
              callbacks: pw,
              disabled: "Enter" !== oK,
              advancedMode: mK
            })]
          })
        }), (0, DK.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, DK.jsx)(sK.k, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== oK,
            onClick: () => {
              !async function() {
                if ("Enter" === oK) {
                  FK("Loading"), xK("");
                  try {
                    await vK.d.createCustomLobby(EK), FK("Success")
                  } catch (KK) {
                    xK(KK.message), console.error(KK.message), FK("Enter")
                  }
                }
              }()
            },
            children: fK("general:create")
          }), zK && (0, DK.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": aw || void 0,
            children: (0, DK.jsx)(qK.h, {
              label: "customLobby:showAdvancedOptions",
              disabled: aw,
              onLabelClick: () => {
                TK(!mK)
              },
              children: (0, DK.jsx)(qK.d, {
                checked: mK,
                setChecked: TK
              })
            })
          }), ZK && (0, DK.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: ZK
          })]
        })]
      })
    }
  },
  39444: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => rK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(59),
      XK = iK(2357),
      VK = iK(1368);

    function rK(KK) {
      let {
        locked: wK,
        children: iK
      } = KK;
      const pK = (0, AK.useRef)(null),
        rK = (0, XK.f)(pK, "y");
      return (0, VK.jsx)("div", {
        ref: pK,
        className: aK()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: rK.before,
          CreateCustomLobbyBodyMoreBelow: rK.after
        }),
        "data-pad-ignore": wK || void 0,
        children: iK
      })
    }
  },
  39428: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => vK,
      e: () => jK
    });
    var pK = iK(59),
      aK = iK(1854),
      AK = iK(1496),
      XK = iK(1988),
      VK = iK(7142),
      rK = iK(8751),
      QK = iK(1574),
      WK = iK(1606),
      UK = iK(1368);

    function vK(KK) {
      let {
        loading: wK,
        schematics: iK,
        onSchematicPicked: pK,
        selectedSchematicIdList: aK = [],
        disableAutoExport: rK
      } = KK;
      const {
        t: QK
      } = (0, AK.C)();
      return (0, UK.jsxs)("div", {
        className: "SchematicList",
        children: [wK && (0, UK.jsx)(XK.e, {}), !wK && 0 === iK.length && (0, UK.jsx)("div", {
          className: "NoSchematicsText",
          children: QK("worldBuilder:noSavedSchematic")
        }), !wK && iK.map((KK => (0, UK.jsx)(VK.i, {
          source: {
            type: "schematic",
            schematic: KK
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            pK(KK)
          },
          isSelected: aK.includes(KK.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: KK.isAutoExported && rK,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, KK.schematicId)))]
      })
    }

    function sK(KK) {
      let {
        ownedSchematics: wK,
        currentWorldSchematicId: iK,
        onClose: aK
      } = KK;
      const {
        t: XK
      } = (0, AK.C)(), [VK, sK] = (0, pK.useState)(null);
      return (0, UK.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === VK && (0, UK.jsxs)(UK.Fragment, {
          children: [(0, UK.jsx)(WK.d, {
            role: "heading",
            "aria-level": 1,
            children: XK("worldBuilder:schematicList")
          }), (0, UK.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, UK.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: XK("worldBuilder:clickSchematicForOptions")
            }), (0, UK.jsx)(QK.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, UK.jsx)(vK, {
                loading: !1,
                schematics: wK,
                onSchematicPicked: KK => {
                  sK(KK)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== VK && (0, UK.jsx)(rK.h, {
          schematic: VK,
          inSourceWorld: VK.schematicId === iK,
          onSchematicUpdate: KK => {
            sK(KK)
          },
          onClose: () => {
            sK(null), aK()
          }
        })]
      })
    }

    function jK(KK) {
      let {
        ownedSchematics: wK,
        currentWorldSchematicId: iK,
        onClose: pK
      } = KK;
      aK.NotificationProvider.showCustomPopup({
        body: KK => (0, UK.jsx)(sK, {
          ownedSchematics: wK,
          currentWorldSchematicId: iK,
          onClose: KK
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: pK,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8732: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => vK
    });
    var pK = iK(1340),
      aK = iK.n(pK),
      AK = iK(1884),
      XK = iK(1988),
      VK = iK(5956),
      rK = iK(775),
      QK = iK(5933),
      WK = iK(7173),
      UK = iK(1368);

    function vK(KK) {
      let {
        game: wK,
        defer: iK = !1
      } = KK;
      const pK = (0, rK.is99NightsCrazyGamesBundle)() ? "large" : "small",
        vK = (0, QK.e)(wK, pK),
        sK = (0, VK.g)(vK, {
          defer: iK
        }),
        jK = void 0 !== sK.blurhash;
      return (0, UK.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [sK.isLoading && !jK && (0, UK.jsx)(XK.e, {
          loaderType: "Secondary"
        }), !sK.failed && (null !== sK.src || jK) && (0, UK.jsx)("div", {
          className: aK()("SchematicImage", WK.j, {
            SchematicImageFadeIn: sK.fadeIn && !jK
          }),
          style: (0, WK.i)(sK),
          children: (0, UK.jsx)(WK.e, {
            image: sK
          })
        }), sK.failed && (0, UK.jsx)("div", {
          className: "SchematicImageError",
          children: (0, UK.jsx)(AK.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8860: (KK, wK, iK) => {
    iK.d(wK, {
      e: () => RK
    });
    var pK = iK(59),
      aK = iK(1340),
      AK = iK.n(aK),
      XK = iK(8810),
      VK = iK(1988),
      rK = iK(1496),
      QK = iK(6783),
      WK = iK(6931),
      UK = iK(1884),
      vK = iK(6786),
      sK = iK(8867),
      jK = iK(8883),
      tK = iK(1368);

    function RK(KK) {
      let {
        folderName: wK,
        onTexturePackUpdated: aK,
        disabled: RK = !1,
        maxFileSizeMb: cK,
        packOwner: PK
      } = KK;
      const {
        t: uK
      } = (0, rK.C)(), [YK, qK] = (0, pK.useState)(!1), [gK, IK] = (0, pK.useState)(null), [LK, HK] = (0, pK.useState)([]), hK = (0, pK.useRef)(null);
      async function NK(KK) {
        qK(!0), HK([]), hK.current = null;
        try {
          const {
            texturePackJson: wK,
            warnings: pK
          } = await (0, QK.o)(KK);
          if ("customGame" === PK && (0, WK.l)(wK)) return void IK(uK(WK.d));
          if (void 0 !== cK) {
            const KK = JSON.stringify(wK).length / 1048576;
            if (KK > cK) return void IK(uK("customTexturePack:packTooBig", {
              size: KK.toFixed(1),
              max: cK
            }))
          }
          IK(null);
          const AK = pK.map((KK => {
            let {
              translationKey: wK,
              params: iK
            } = KK;
            return (0, sK.f)(uK, wK, iK)
          }));
          HK(AK), aK(wK), hK.current = wK,
            function(KK, wK) {
              const pK = KK.modelOverrides;
              pK && iK.e(301).then((() => iK(40066))).then((iK => {
                let {
                  packDisplayName: aK,
                  refusedPackModels: AK,
                  packModelSummary: XK
                } = iK;
                const VK = aK(KK.metaData),
                  rK = XK(VK, AK(VK, pK, !1));
                rK && wK(rK)
              })).catch((KK => {
                console.error("Checking the texture pack's models failed:", KK)
              }))
            }(wK, (KK => {
              hK.current === wK && HK([...AK, KK])
            }))
        } catch (wK) {
          if (wK instanceof vK.c) {
            const KK = "customTexturePack:invalidPack" !== wK.translationKey || (0, jK.g)() ? wK.translationKey : "customTexturePack:invalidPackZip";
            IK((0, sK.f)(uK, KK, wK.params))
          } else console.error("Couldn't read the texture pack", wK), IK(uK("customTexturePack:errorTitle"))
        } finally {
          qK(!1)
        }
      }
      const {
        getRootProps: bK,
        getInputProps: CK,
        isDragActive: DK,
        open: JK
      } = (0, XK.d)({
        onDrop: NK,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: RK
      });
      return (0, tK.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, tK.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [uK("settingsMenu:customTextureWarning"), ".", (0, tK.jsx)("br", {}), uK("settingsMenu:viewDocumentation"), ":", " ", (0, tK.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), gK && (0, tK.jsxs)("div", {
          className: "CustomTextureError",
          children: [uK("general:error"), ": ", gK]
        }), LK.length > 0 && (0, tK.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, tK.jsx)("div", {
            children: uK("customTexturePack:loadedWithSkips")
          }), LK.map((KK => (0, tK.jsx)("div", {
            children: KK
          }, KK)))]
        }), (0, tK.jsxs)("div", {
          ...bK({
            className: AK()("CustomTextureFolderUpload", {
              ActiveDrag: DK,
              Disabled: RK
            })
          }),
          children: [(0, tK.jsx)("input", {
            ...CK({
              webkitdirectory: "true"
            })
          }), YK && (0, tK.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, tK.jsx)(VK.e, {})
          }), !YK && !DK && wK && (0, tK.jsxs)(tK.Fragment, {
            children: [(0, tK.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, tK.jsx)(UK.b, {
                name: "folder-image"
              })
            }), (0, tK.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: wK
            })]
          }), !YK && (DK || !wK) && (0, tK.jsxs)(tK.Fragment, {
            children: [(0, tK.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, tK.jsx)(UK.b, {
                name: "up-from-bracket"
              })
            }), (0, tK.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: uK((0, jK.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !YK && (0, tK.jsx)(jK.d, {
            disabled: RK,
            openFolderPicker: JK,
            onFiles: KK => {
              NK(KK)
            }
          })]
        })]
      })
    }
  },
  8883: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => WK,
      g: () => QK
    });
    var pK = iK(59),
      aK = iK(1974),
      AK = iK(1496),
      XK = iK(96),
      VK = iK(6709),
      rK = iK(1368);

    function QK() {
      return !(0, XK.isMobile)()
    }

    function WK(KK) {
      let {
        disabled: wK,
        openFolderPicker: iK,
        onFiles: XK
      } = KK;
      const {
        t: WK
      } = (0, AK.C)(), UK = (0, pK.useRef)(null);
      return (0, rK.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, rK.jsx)("input", {
          ref: UK,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(KK) {
            const wK = Array.from(KK.target.files);
            KK.target.value = "", XK(wK)
          }
        }), QK() && (0, rK.jsx)(aK.f, {
          disabled: wK,
          onClick: iK,
          children: WK("general:chooseFolder")
        }), (0, rK.jsx)(aK.f, {
          disabled: wK,
          onClick: () => {
            (0, VK.c)(UK.current)
          },
          children: WK("general:chooseZip")
        })]
      })
    }
  },
  8851: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => tK,
      h: () => RK
    });
    var pK = iK(6783),
      aK = iK(3196),
      AK = iK(59),
      XK = iK(1340),
      VK = iK.n(XK),
      rK = iK(1574),
      QK = iK(1988),
      WK = iK(6776),
      UK = iK(1854),
      vK = iK(8860),
      sK = iK(8888),
      jK = iK(1368);

    function tK() {
      var KK;
      const [, wK] = (0, AK.useReducer)((KK => KK + 1), 0);

      function iK(KK) {
        WK.c.setFromJson(KK, "player");
        const iK = WK.c.saveTexturePack(),
          pK = WK.c.toJson();
        iK.then((KK => {
          KK && (0, sK.b)(pK)
        })), wK()
      }
      async function XK(KK) {
        if (WK.c.getId() !== KK.metaData.id) {
          if (WK.c.getId() === aK.n.CUSTOM && WK.c.getFromFolderName()) {
            const KK = UK.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await KK.getResult()) return
          }
          iK(KK)
        }
      }
      const VK = pK.e,
        rK = [VK, ...Object.values(aK.n).filter((KK => KK !== VK))];
      return (0, jK.jsx)(jK.Fragment, {
        children: (0, jK.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, jK.jsx)("div", {
            className: "TexturePackList",
            children: rK.map((KK => (0, jK.jsx)(RK, {
              id: KK,
              isSelected: KK === WK.c.getId(),
              setSelected: XK
            }, KK)))
          }), WK.c.getId() === aK.n.CUSTOM && (0, jK.jsx)(vK.e, {
            folderName: null !== (KK = WK.c.getFromFolderName()) && void 0 !== KK ? KK : null,
            onTexturePackUpdated: function(KK) {
              iK(KK)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function RK(KK) {
      let {
        id: wK,
        isSelected: iK,
        setSelected: XK,
        disabled: WK = !1
      } = KK;
      const [UK, vK] = (0, AK.useState)(!0), [sK, tK] = (0, AK.useState)(""), [RK, cK] = (0, AK.useState)(""), [PK, uK] = (0, AK.useState)(""), YK = (0, AK.useRef)({});
      return (0, AK.useEffect)((() => {
        (0, pK.n)(wK).then((KK => {
          var wK;
          KK && (YK.current = KK, vK(!1), tK(YK.current.metaData.name), cK(YK.current.metaData.author), uK(null !== (wK = YK.current.metaData.previewImage) && void 0 !== wK ? wK : ""))
        })).catch((KK => {
          console.warn(`Failed to fetch texture pack ${wK}`, KK)
        }))
      }), [wK]), (0, jK.jsxs)(rK.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": WK || void 0,
        className: VK()("TexturePack", {
          Selected: iK,
          Custom: wK === aK.n.CUSTOM,
          Disabled: WK
        }),
        onClick: () => {
          UK || WK || XK(YK.current)
        },
        children: [(0, jK.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: PK ? `url(${PK})` : void 0
          }
        }), UK && (0, jK.jsx)("div", {
          className: "TexturePackName",
          children: (0, jK.jsx)(QK.e, {})
        }), !UK && sK && (0, jK.jsx)("div", {
          className: "TexturePackName",
          children: sK
        }), !UK && RK && (0, jK.jsx)("div", {
          className: "TexturePackAuthor",
          children: RK
        })]
      })
    }
  },
  8867: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => VK,
      c: () => XK,
      f: () => AK
    });
    var pK = iK(8871);
    const aK = [KK => KK.strict ? "strict" : "nonStrict", KK => KK.program];

    function AK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const pK = {};
      for (const aK in iK) pK[aK] = `\0${aK}\0`;
      return KK(wK, pK).replace(/\0(\w+)\0/g, ((KK, wK) => iK[wK]))
    }

    function XK(KK) {
      return null === KK.file ? null : KK.line > 0 ? `${KK.file}:${KK.line}` : KK.file
    }

    function VK(KK) {
      const wK = new Map(KK.map((KK => [rK(KK).join("."), KK])));
      if (0 === wK.size) return [];
      const iK = WK([...wK.values()]);
      return 0 === iK[0].length ? [] : iK
    }

    function rK(KK) {
      return aK.map((wK => wK(KK)))
    }
    const QK = aK.map((KK => new Set(pK.e.map(KK)).size));

    function WK(KK) {
      const wK = aK.map((wK => new Set(KK.map(wK)))),
        iK = wK.reduce(((KK, wK) => KK * wK.size), 1),
        pK = wK.every(((KK, wK) => 1 === KK.size || KK.size === QK[wK]));
      if (iK === KK.length && pK) return [aK.filter(((KK, iK) => 1 === wK[iK].size)).map((wK => wK(KK[0])))];
      let AK = null;
      for (let XK = 0; XK < aK.length; XK++) {
        if (1 === wK[XK].size) continue;
        const iK = UK(KK, aK[XK]).flatMap(WK);
        (null === AK || iK.length < AK.length) && (AK = iK)
      }
      return AK
    }

    function UK(KK, wK) {
      const iK = new Map;
      for (const aK of KK) {
        var pK;
        const KK = wK(aK);
        iK.set(KK, [...null !== (pK = iK.get(KK)) && void 0 !== pK ? pK : [], aK])
      }
      return [...iK.values()]
    }
  },
  39435: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => WK,
      d: () => UK
    });
    var pK = iK(1574),
      aK = (iK(59), iK(1340)),
      AK = iK.n(aK),
      XK = iK(8773),
      VK = iK(438),
      rK = iK(1496),
      QK = iK(1368);

    function WK(KK) {
      let {
        value: wK,
        onChange: iK,
        showAll: aK,
        disabled: WK = !1
      } = KK;
      const {
        t: UK
      } = (0, rK.C)();
      return (0, QK.jsxs)("div", {
        className: AK()("BloxdForm GamemodeForm", {
          BasicOptions: !aK
        }),
        children: [(0, QK.jsx)("div", {
          className: "SectionTitle",
          children: UK("classic:defaultGamemode")
        }), (0, QK.jsx)(pK.d, {
          level: 2,
          className: "SectionBody",
          children: XK.L.map((KK => aK || (0, XK.A)(KK) ? (0, QK.jsx)("button", {
            type: "button",
            className: AK()("WorldGamemode", {
              Selected: wK === KK
            }),
            disabled: WK,
            onClick: () => {
              iK(KK)
            },
            style: {
              "--background-image": `url(${VK.H[KK]})`
            },
            children: VK.D[KK]
          }, KK) : null))
        })]
      })
    }

    function UK(KK) {
      let {
        mapTypes: wK,
        value: iK,
        onChange: aK,
        showAll: WK,
        disabled: UK = !1,
        children: vK
      } = KK;
      const {
        t: sK
      } = (0, rK.C)();
      return (0, QK.jsxs)("div", {
        className: AK()("BloxdForm MapTypeForm", {
          BasicOptions: !WK
        }),
        children: [(0, QK.jsx)("div", {
          className: "SectionTitle",
          children: sK("customLobby:mapType")
        }), (0, QK.jsx)(pK.d, {
          level: 2,
          className: "SectionBody",
          children: wK.map((KK => WK || (0, XK.E)(KK) ? (0, QK.jsx)("button", {
            type: "button",
            className: AK()("MapType", {
              Selected: iK === KK
            }),
            disabled: UK,
            onClick: () => {
              aK(KK)
            },
            style: {
              "--background-image": `url(${VK.m[KK]})`
            },
            children: VK.l[KK]
          }, KK) : null))
        }), vK]
      })
    }
  },
  8871: (KK, wK, iK) => {
    iK.d(wK, {
      d: () => pK.e,
      e: () => aK,
      h: () => pK.m
    });
    var pK = iK(8877);
    const aK = [!1, !0].flatMap((KK => ["terrain", "liquid", "model", "sky"].map((wK => ({
      strict: KK,
      program: wK
    })))))
  },
  8895: (KK, wK, iK) => {
    function pK(KK, wK) {
      return XK(KK, wK)
    }

    function aK(KK, wK) {
      return XK(AK(KK), AK(wK))
    }

    function AK(KK) {
      var wK, iK, pK, aK, AK;
      return {
        textureOverrides: null !== (wK = KK.textureOverrides) && void 0 !== wK ? wK : {},
        modelOverrides: null !== (iK = KK.modelOverrides) && void 0 !== iK ? iK : {},
        skyBoxes: null !== (pK = KK.skyBoxes) && void 0 !== pK ? pK : {},
        customCss: null !== (aK = KK.customCss) && void 0 !== aK ? aK : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (AK = KK.animations) && void 0 !== AK ? AK : {}
      }
    }

    function XK(KK, wK) {
      if (KK === wK) return !0;
      if ("object" !== typeof KK || "object" !== typeof wK || null === KK || null === wK || Array.isArray(KK) !== Array.isArray(wK)) return !1;
      const iK = KK,
        pK = wK,
        aK = Object.keys(iK);
      return aK.length === Object.keys(pK).length && aK.every((KK => Object.prototype.hasOwnProperty.call(pK, KK) && XK(iK[KK], pK[KK])))
    }
    iK.d(wK, {
      b: () => aK,
      d: () => pK
    })
  },
  8888: (KK, wK, iK) => {
    iK.d(wK, {
      b: () => XK,
      c: () => VK
    });
    var pK = iK(3196),
      aK = iK(8895);
    let AK = null;

    function XK(KK) {
      AK = {
        pack: KK.metaData.id === pK.d ? null : KK
      }
    }

    function VK(KK) {
      return !(null === AK || !(0, aK.d)(AK.pack, KK)) && (AK = null, !0)
    }
  },
  8773: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => jK,
      E: () => tK,
      I: () => AK,
      L: () => VK,
      P: () => QK,
      d: () => XK,
      g: () => aK,
      i: () => UK,
      m: () => vK,
      q: () => RK,
      s: () => rK,
      t: () => pK,
      x: () => sK
    });
    const pK = ["public", "unlisted", "private"],
      aK = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      AK = 20,
      XK = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      VK = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      rK = ["default", "customSchematic"],
      QK = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      WK = ["survival", "peaceful", "creative"],
      UK = ["default", "flat", "twoDimensions", "skyGrid"],
      vK = ["dayNight", "fallDamage", "survivalGuns"],
      sK = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function jK(KK) {
      return WK.includes(KK)
    }

    function tK(KK) {
      return UK.includes(KK)
    }
    const RK = ["global", "perLobby", "none"]
  },
  8823: (KK, wK, iK) => {
    var pK = iK(8829);

    function aK() {}

    function AK() {}
    AK.resetWarningCache = aK, KK.exports = function() {
      function KK(KK, wK, iK, aK, AK, XK) {
        if (XK !== pK) {
          var VK = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw VK.name = "Invariant Violation", VK
        }
      }

      function wK() {
        return KK
      }
      KK.isRequired = KK;
      var iK = {
        array: KK,
        bigint: KK,
        bool: KK,
        func: KK,
        number: KK,
        object: KK,
        string: KK,
        symbol: KK,
        any: KK,
        arrayOf: wK,
        element: KK,
        elementType: KK,
        instanceOf: wK,
        node: KK,
        objectOf: wK,
        oneOf: wK,
        oneOfType: wK,
        shape: wK,
        exact: wK,
        checkPropTypes: AK,
        resetWarningCache: aK
      };
      return iK.PropTypes = iK, iK
    }
  },
  8815: (KK, wK, iK) => {
    KK.exports = iK(8823)()
  },
  8829: KK => {
    KK.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  39422: () => {},
  8877: (KK, wK, iK) => {
    iK.d(wK, {
      A: () => vK,
      c: () => VK,
      d: () => XK,
      e: () => pK,
      h: () => tK,
      i: () => UK,
      m: () => aK,
      q: () => AK,
      t: () => QK,
      x: () => WK
    });
    const pK = 5;

    function aK(KK) {
      return KK === pK
    }

    function AK(KK) {
      return [...KK.features]
    }
    const XK = 262144,
      VK = 256,
      rK = 256;

    function QK(KK) {
      if ("object" !== typeof KK || null === KK || Array.isArray(KK)) return "The pack has no files.";
      const wK = [];
      for (const [iK, pK] of Object.entries(KK)) {
        if ("string" !== typeof pK) return `${iK} isn't text.`;
        wK.push({
          path: iK,
          source: pK
        })
      }
      return wK.sort(((KK, wK) => UK(KK.path, wK.path))),
        function(KK) {
          if (0 === KK.length) return "The pack has no .wgsl files.";
          if (KK.length > VK) return `The pack has more than ${VK} .wgsl files.`;
          const wK = new Set;
          for (const {
              path: iK
            }
            of KK) {
            const KK = sK(iK);
            if (null !== KK) return KK;
            if (wK.has(iK)) return `The pack has two files at ${iK}.`;
            wK.add(iK)
          }
          return vK(KK) > XK ? `The pack's .wgsl files are over ${XK/1024} KB in total.` : null
        }(wK) ?? wK
    }

    function WK(KK) {
      const wK = {};
      for (const iK of KK) wK[iK.path] = iK.source;
      return wK
    }

    function UK(KK, wK) {
      return KK < wK ? -1 : KK > wK ? 1 : 0
    }

    function vK(KK) {
      const wK = new TextEncoder;
      let iK = 0;
      for (const {
          source: pK
        }
        of KK) iK += wK.encode(pK).byteLength;
      return iK
    }

    function sK(KK) {
      if (!KK.toLowerCase().endsWith(".wgsl")) return `${KK} isn't a .wgsl file.`;
      if (KK.length > rK) return `A file path is over ${rK} characters.`;
      if (KK.includes("\\") || /[\u0000-\u001f]/.test(KK)) return `${KK} isn't a valid file path.`;
      return KK.split("/").some((KK => "" === KK || "." === KK || ".." === KK)) ? `${KK} isn't a valid file path.` : null
    }
    const jK = /^(.*)\[rot\[([1-4])$/;

    function tK(KK, wK) {
      let iK = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const pK = new Map;
      wK.forEach(((KK, wK) => {
        let {
          numAnimStates: iK,
          animStartIdx: aK
        } = KK;
        for (let AK = 1; AK < iK; AK++) pK.set(aK + AK - 1, wK)
      }));
      const aK = Object.entries(KK),
        AK = new Map;
      for (const [tK, RK] of aK) {
        const KK = jK.exec(tK);
        "1" === KK?.[2] && AK.set(KK[1], RK + 1)
      }
      const XK = KK => {
          const wK = jK.exec(KK);
          return wK && AK.has(wK[1]) ? {
            root: wK[1],
            rotation: Number(wK[2]) - 1
          } : null
        },
        VK = new Set(aK.map((KK => {
          let [wK] = KK;
          return XK(wK)?.root ?? wK
        }))),
        rK = (KK, iK) => {
          const pK = KK.replace(/_?0$/, "");
          return (wK[iK]?.numAnimStates ?? 0) > 1 && !VK.has(pK) ? pK : KK
        },
        QK = new Map;
      for (const [jK, tK] of aK) QK.set(tK, rK(XK(jK)?.root ?? jK, tK));
      const WK = aK.reduce(((KK, wK) => {
          let [, iK] = wK;
          return Math.max(KK, iK + 1)
        }), 0),
        UK = Array.from({
          length: WK
        }, ((KK, wK) => ({
          id: wK + 1,
          rotation: 0
        }))),
        vK = new Map,
        sK = new Map;
      for (const [jK, tK] of aK) {
        const KK = XK(jK),
          wK = pK.get(tK);
        if (void 0 !== wK) {
          const iK = QK.get(wK);
          sK.set(jK, {
            name: jK,
            texture: iK,
            kind: "frame"
          }), KK && !sK.has(KK.root) && sK.set(KK.root, {
            name: KK.root,
            texture: iK,
            kind: "frame"
          });
          continue
        }
        const iK = QK.get(tK),
          aK = KK?.root ?? jK;
        if (iK !== aK && sK.set(aK, {
            name: aK,
            texture: iK,
            kind: "frame"
          }), KK) {
          const wK = AK.get(KK.root);
          UK[tK] = {
            id: wK,
            rotation: KK.rotation
          }, vK.set(iK, wK), sK.set(jK, {
            name: jK,
            texture: iK,
            kind: "rotation"
          })
        } else vK.set(iK, tK + 1)
      }
      for (const jK of vK.keys()) sK.delete(jK);
      for (const [jK, tK] of iK) {
        const KK = vK.get(tK);
        void 0 === KK || vK.has(jK) || (vK.set(jK, KK), sK.delete(jK))
      }
      return {
        named: [...vK].sort(((KK, wK) => {
          let [iK] = KK, [pK] = wK;
          return iK < pK ? -1 : iK > pK ? 1 : 0
        })).map((KK => {
          let [wK, iK] = KK;
          return {
            name: wK,
            id: iK
          }
        })),
        aliases: [...sK.values()],
        layers: UK
      }
    }
  }
};
Object.freeze(modules);
for (const KK in modules) Object.freeze(modules[KK]);