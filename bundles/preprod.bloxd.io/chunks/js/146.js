export const id = 146;
export const ids = [146, 151];
export const modules = {
  8855: (UU, pU, aU) => {
    var EU = aU(8862);

    function cU() {}

    function XU() {}
    XU.resetWarningCache = cU, UU.exports = function() {
      function UU(UU, pU, aU, cU, XU, dU) {
        if (dU !== EU) {
          var HU = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw HU.name = "Invariant Violation", HU
        }
      }

      function pU() {
        return UU
      }
      UU.isRequired = UU;
      var aU = {
        array: UU,
        bigint: UU,
        bool: UU,
        func: UU,
        number: UU,
        object: UU,
        string: UU,
        symbol: UU,
        any: UU,
        arrayOf: pU,
        element: UU,
        elementType: UU,
        instanceOf: pU,
        node: UU,
        objectOf: pU,
        oneOf: pU,
        oneOfType: pU,
        shape: pU,
        exact: pU,
        checkPropTypes: XU,
        resetWarningCache: cU
      };
      return aU.PropTypes = aU, aU
    }
  },
  8846: (UU, pU, aU) => {
    UU.exports = aU(8855)()
  },
  8862: UU => {
    UU.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  39941: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      CreateCustomLobby: () => YU
    });
    var EU = aU(1651),
      cU = (aU(39949), aU(8806)),
      XU = aU(76),
      dU = aU(2370),
      HU = aU(1423),
      sU = aU.n(HU),
      hU = aU(6170),
      DU = aU(1484),
      vU = aU(1577),
      AU = aU(3308),
      nU = aU(2018),
      MU = aU(39953),
      KU = aU(1609),
      VU = aU(1687),
      bU = aU(118),
      CU = aU(2071),
      rU = aU(28),
      TU = aU(2020),
      fU = aU(6294),
      WU = aU(1455);

    function qU(UU) {
      let {
        lobbyName: pU,
        onClick: aU
      } = UU;
      const {
        t: EU
      } = (0, KU.J)(), cU = EU("homePage:joinLobbyName", {
        lobbyName: pU
      }), XU = (0, fU.b)(cU);
      return (0, WU.jsx)("div", {
        className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
        style: {
          "--labelEm": XU
        },
        children: (0, WU.jsx)(nU.j, {
          padDefaultFocus: !0,
          onClick: aU,
          children: cU
        })
      })
    }
    var lU = aU(455),
      RU = aU(8791),
      FU = aU(125),
      PU = aU(789),
      IU = aU(768),
      ZU = aU(8801),
      xU = aU(1932),
      zU = aU(39955),
      BU = aU(39959),
      uU = aU(1702);

    function YU(UU) {
      var pU, aU, HU, fU;
      let {
        gameNameWithVariation: YU,
        close: NU,
        initialDefaultGamemode: LU
      } = UU;
      const {
        t: GU
      } = (0, KU.J)(), SU = (0, CU.useNavigatePreserveSearch)(), [iU, jU] = (0, XU.useState)("Enter"), [eU, QU] = (0, XU.useState)(""), tU = XU.useRef(null), JU = null === (pU = FU.e[YU]) || void 0 === pU ? void 0 : pU.showWorldsInsteadOfCustomLobbies, yU = JU ? 1 : null === (aU = FU.e[YU]) || void 0 === aU ? void 0 : aU.customLobbyCustomSchematicLimit, [kU, oU] = (0, XU.useState)(!JU);
      LU || (LU = "classic_creative" === YU || "classic_creativeFlat" === YU ? "creative" : "classic" === YU ? "peaceful" : "survival");
      const gU = {
        baseOptions: {
          gameNameWithVariation: JU ? "classic" : YU,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === YU ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      JU && (gU.worldOptions = {
        defaultGamemode: LU,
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
      const [mU, wU] = (0, XU.useState)(gU), [OU, Up] = (0, XU.useState)(null);

      function pp(UU, pU) {
        wU({
          ...mU,
          baseOptions: {
            ...mU.baseOptions,
            [UU]: pU
          }
        })
      }

      function ap(UU, pU) {
        wU({
          ...mU,
          listedOptions: {
            ...mU.listedOptions,
            [UU]: pU
          }
        })
      }

      function Ep(UU, pU) {
        wU({
          ...mU,
          worldOptions: {
            ...mU.worldOptions,
            [UU]: pU
          }
        })
      }

      function cp(UU) {
        wU({
          ...mU,
          mapOptions: {
            ...mU.mapOptions,
            ...UU
          }
        })
      }
      async function Xp() {
        if ("Enter" === iU) {
          jU("Loading"), QU("");
          try {
            await AU.d.createCustomLobby(mU), jU("Success")
          } catch (UU) {
            QU(UU.message), console.error(UU.message), jU("Enter")
          }
        }
      }(0, XU.useEffect)((() => {
        AU.d.getNewStarterName().then((UU => {
          wU((pU => "" !== pU.baseOptions.name ? pU : {
            ...pU,
            baseOptions: {
              ...pU.baseOptions,
              name: UU
            }
          }))
        })).catch((UU => {
          console.error("Error getting new starter name:", UU)
        }))
      }), []), (0, XU.useEffect)((() => {
        "customSchematic" === mU.mapOptions.mapType && null === OU && (0, DU.postJsonWithMetricsCookiesAndJsonResponse)(`${vU.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((UU => {
          Up(UU)
        }))
      }), [mU.mapOptions.mapType, OU]);
      const dp = {
          tpRequests: {
            isEnabled: () => !mU.worldOptions.disableTpRequests,
            mq: UU => {
              Ep("disableTpRequests", !UU)
            }
          },
          spawnProtection: {
            isEnabled: () => mU.worldOptions.spawnProtection,
            mq: UU => {
              Ep("spawnProtection", UU)
            }
          },
          spawnReset: {
            isEnabled: () => mU.worldOptions.enableSpawnReset,
            mq: UU => {
              Ep("enableSpawnReset", UU)
            }
          },
          smpMarketplace: {
            isEnabled: () => mU.worldOptions.enableSmpMarketplace,
            mq: UU => {
              Ep("enableSmpMarketplace", UU)
            }
          },
          survivalGuns: {
            isEnabled: () => mU.worldOptions.enableSurvivalGuns,
            mq: UU => {
              Ep("enableSurvivalGuns", UU)
            }
          },
          fallDamage: {
            isEnabled: () => !mU.worldOptions.disableFallDamage,
            mq: UU => {
              Ep("disableFallDamage", !UU)
            }
          },
          dayNight: {
            isEnabled: () => mU.worldOptions.enableDayNight,
            mq: UU => {
              Ep("enableDayNight", UU)
            }
          }
        },
        Hp = "Enter" !== iU,
        sp = (UU, pU) => {
          const aU = (0, IU.fb)(UU);
          pp("name", aU), aU === UU || pU || (tU.current.value = aU)
        },
        hp = (0, WU.jsx)(RU.e, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== iU,
          children: (0, WU.jsx)(dU.e, {
            domRef: tU,
            onValueChange: (UU, pU) => {
              sp(UU, (0, VU.d)(pU.nativeEvent))
            },
            onCompositionEnd: () => {
              sp(tU.current.value, !1)
            },
            maxLength: IU.G,
            defaultValue: mU.baseOptions.name
          })
        });
      return (0, WU.jsxs)("div", {
        className: sU()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === iU,
          AdvancedMode: kU
        }),
        children: [(0, WU.jsx)(uU.c, {
          children: GU(JU ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === iU && (0, WU.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, WU.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, WU.jsx)(xU.d, {
              name: "check"
            }), (0, WU.jsx)(TU.b, {})]
          }), (0, WU.jsx)(qU, {
            lobbyName: mU.baseOptions.name,
            onClick: () => {
              (0, rU.m)("worldCreation"), SU((0, bU.e)(YU, mU.baseOptions.name))
            }
          })]
        }), (0, WU.jsx)(BU.c, {
          locked: Hp,
          children: (0, WU.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!kU && hp, kU && (0, WU.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, WU.jsx)("div", {
                className: "SectionTitle",
                children: GU("customLobby:generalOptions")
              }), (0, WU.jsxs)(EU.e, {
                level: 2,
                className: "SectionBody",
                children: [hp, (0, WU.jsx)(RU.e, {
                  label: "customLobby:visibility",
                  circleInfoText: GU("customLobby:visibilityDescription"),
                  disabled: "Enter" !== iU,
                  children: (0, WU.jsx)(hU.d, {
                    options: cU.w.map((UU => ({
                      value: UU,
                      label: cU.h[UU]
                    }))),
                    value: mU.baseOptions.visibility,
                    onChange: UU => {
                      pp("visibility", UU.value)
                    }
                  })
                })]
              })]
            }), JU && (0, WU.jsx)(zU.d, {
              value: mU.worldOptions.defaultGamemode,
              onChange: UU => {
                Ep("defaultGamemode", UU)
              },
              showAll: kU,
              disabled: Hp
            }), (JU || !(0, lU.I)(yU) && yU > 0) && (0, WU.jsx)(zU.f, {
              mapTypes: JU ? cU.G : cU.t,
              value: mU.mapOptions.mapType,
              onChange: UU => {
                const pU = {
                  mapType: UU
                };
                "customSchematic" !== UU && (pU.schematicIdList = []), cp(pU)
              },
              showAll: kU,
              disabled: Hp,
              children: "customSchematic" === mU.mapOptions.mapType && (0, WU.jsxs)(WU.Fragment, {
                children: [(0, WU.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [JU && GU("customLobby:selectWorldSchematic"), !JU && GU("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: yU
                  })]
                }), (0, WU.jsx)("div", {
                  className: sU()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== iU
                  }),
                  children: (0, WU.jsx)(MU.b, {
                    loading: null === OU,
                    schematics: null !== OU && void 0 !== OU ? OU : [],
                    onSchematicPicked: function(UU) {
                      const pU = mU.mapOptions.schematicIdList;
                      if (pU.includes(UU.schematicId)) cp({
                        schematicIdList: pU.filter((pU => pU !== UU.schematicId))
                      });
                      else {
                        if (yU && mU.mapOptions.schematicIdList.length >= yU) return;
                        cp({
                          schematicIdList: [...mU.mapOptions.schematicIdList, UU.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: mU.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), kU && (0, WU.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, WU.jsx)("div", {
                className: "SectionTitle",
                children: GU("customLobby:listedOptions")
              }), (0, WU.jsxs)(EU.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, WU.jsx)(RU.e, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== iU,
                  children: (0, WU.jsx)(dU.e, {
                    onValueChange: (UU, pU) => {
                      ap("description", UU)
                    },
                    maxLength: 100,
                    defaultValue: mU.listedOptions.description
                  })
                }), (0, WU.jsx)(RU.e, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== iU,
                  children: (0, WU.jsx)(EU.e, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, WU.jsx)("input", {
                      type: "color",
                      value: mU.listedOptions.color,
                      onChange: UU => {
                        ap("color", UU.target.value)
                      }
                    })
                  })
                }), (0, WU.jsx)(RU.e, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== iU,
                  children: (0, WU.jsx)(dU.e, {
                    onValueChange: (UU, pU) => {
                      ap("emojis", UU)
                    },
                    maxLength: 6,
                    defaultValue: mU.listedOptions.emojis
                  })
                })]
              })]
            }), kU && JU && (0, WU.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, WU.jsx)("div", {
                className: "SectionTitle",
                children: GU("customLobby:advancedOptions")
              }), (0, WU.jsxs)(EU.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, WU.jsx)(RU.e, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== iU,
                  children: (0, WU.jsx)(dU.e, {
                    onValueChange: (UU, pU) => {
                      Ep("worldGenSeed", UU)
                    },
                    maxLength: IU.G
                  })
                }), (0, WU.jsx)(RU.e, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== iU,
                  children: (0, WU.jsx)(RU.c, {
                    checked: mU.worldOptions.disableProtectors,
                    setChecked: UU => {
                      Ep("disableProtectors", UU)
                    }
                  })
                }), (0, WU.jsx)(RU.e, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== iU,
                  children: (0, WU.jsx)(RU.c, {
                    checked: mU.worldOptions.disableTribeCreation,
                    setChecked: UU => {
                      Ep("disableTribeCreation", UU)
                    }
                  })
                }), (0, WU.jsx)(RU.e, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== iU,
                  children: (0, WU.jsx)("input", {
                    type: "number",
                    max: PU.A,
                    value: null !== (HU = mU.worldOptions.voidDeathHeight) && void 0 !== HU ? HU : "",
                    onChange: UU => {
                      const pU = parseInt(UU.target.value);
                      Ep("voidDeathHeight", isNaN(pU) ? null : pU)
                    }
                  })
                }), (0, WU.jsx)(RU.e, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== iU,
                  children: (0, WU.jsx)(RU.c, {
                    checked: mU.worldOptions.disableLobbySpawn,
                    setChecked: UU => {
                      Ep("disableLobbySpawn", UU)
                    }
                  })
                }), (0, WU.jsx)(RU.e, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== iU,
                  children: (0, WU.jsx)("input", {
                    type: "number",
                    min: PU.G,
                    max: PU.B,
                    value: null !== (fU = mU.worldOptions.worldBorder) && void 0 !== fU ? fU : "",
                    onChange: UU => {
                      const pU = parseInt(UU.target.value);
                      Ep("worldBorder", isNaN(pU) ? null : pU)
                    }
                  })
                }), (0, WU.jsx)(RU.e, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== iU,
                  children: (0, WU.jsx)(RU.c, {
                    checked: mU.worldOptions.disableMobs,
                    setChecked: UU => {
                      Ep("disableMobs", UU)
                    }
                  })
                }), (0, WU.jsx)(RU.e, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== iU,
                  children: (0, WU.jsx)(RU.c, {
                    checked: !0 === mU.worldOptions.disableReplays,
                    setChecked: UU => {
                      Ep("disableReplays", UU)
                    }
                  })
                })]
              })]
            }), JU && (0, WU.jsx)(ZU.d, {
              callbacks: dp,
              disabled: "Enter" !== iU,
              advancedMode: kU
            })]
          })
        }), (0, WU.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, WU.jsx)(nU.j, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== iU,
            onClick: () => {
              Xp()
            },
            children: GU("general:create")
          }), JU && (0, WU.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": Hp || void 0,
            children: (0, WU.jsx)(RU.e, {
              label: "customLobby:showAdvancedOptions",
              disabled: Hp,
              onLabelClick: () => {
                oU(!kU)
              },
              children: (0, WU.jsx)(RU.c, {
                checked: kU,
                setChecked: oU
              })
            })
          }), eU && (0, WU.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: eU
          })]
        })]
      })
    }
  },
  39959: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => sU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(2378),
      HU = aU(1455);

    function sU(UU) {
      let {
        locked: pU,
        children: aU
      } = UU;
      const EU = (0, XU.useRef)(null),
        sU = (0, dU.i)(EU, "y");
      return (0, HU.jsx)("div", {
        ref: EU,
        className: cU()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: sU.before,
          CreateCustomLobbyBodyMoreBelow: sU.after
        }),
        "data-pad-ignore": pU || void 0,
        children: aU
      })
    }
  },
  39953: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => AU,
      d: () => MU
    });
    var EU = aU(76),
      cU = aU(1897),
      XU = aU(1609),
      dU = aU(2027),
      HU = aU(7295),
      sU = aU(8781),
      hU = aU(1651),
      DU = aU(1702),
      vU = aU(1455);

    function AU(UU) {
      let {
        loading: pU,
        schematics: aU,
        onSchematicPicked: EU,
        selectedSchematicIdList: cU = [],
        disableAutoExport: sU
      } = UU;
      const {
        t: hU
      } = (0, XU.J)();
      return (0, vU.jsxs)("div", {
        className: "SchematicList",
        children: [pU && (0, vU.jsx)(dU.c, {}), !pU && 0 === aU.length && (0, vU.jsx)("div", {
          className: "NoSchematicsText",
          children: hU("worldBuilder:noSavedSchematic")
        }), !pU && aU.map((UU => (0, vU.jsx)(HU.d, {
          source: {
            type: "schematic",
            schematic: UU
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            EU(UU)
          },
          isSelected: cU.includes(UU.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: UU.isAutoExported && sU,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, UU.schematicId)))]
      })
    }

    function nU(UU) {
      let {
        ownedSchematics: pU,
        currentWorldSchematicId: aU,
        onClose: cU
      } = UU;
      const {
        t: dU
      } = (0, XU.J)(), [HU, nU] = (0, EU.useState)(null);
      return (0, vU.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === HU && (0, vU.jsxs)(vU.Fragment, {
          children: [(0, vU.jsx)(DU.c, {
            role: "heading",
            "aria-level": 1,
            children: dU("worldBuilder:schematicList")
          }), (0, vU.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, vU.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: dU("worldBuilder:clickSchematicForOptions")
            }), (0, vU.jsx)(hU.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, vU.jsx)(AU, {
                loading: !1,
                schematics: pU,
                onSchematicPicked: UU => {
                  nU(UU)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== HU && (0, vU.jsx)(sU.d, {
          schematic: HU,
          inSourceWorld: HU.schematicId === aU,
          onSchematicUpdate: UU => {
            nU(UU)
          },
          onClose: () => {
            nU(null), cU()
          }
        })]
      })
    }

    function MU(UU) {
      let {
        ownedSchematics: pU,
        currentWorldSchematicId: aU,
        onClose: EU
      } = UU;
      cU.NotificationProvider.showCustomPopup({
        body: UU => (0, vU.jsx)(nU, {
          ownedSchematics: pU,
          currentWorldSchematicId: aU,
          onClose: UU
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: EU,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8768: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => AU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(1932),
      dU = aU(2027),
      HU = aU(6115),
      sU = aU(871),
      hU = aU(6086),
      DU = aU(7324),
      vU = aU(1455);

    function AU(UU) {
      let {
        game: pU,
        defer: aU = !1
      } = UU;
      const EU = (0, sU.is99NightsCrazyGamesBundle)() ? "large" : "small",
        AU = (0, hU.g)(pU, EU),
        nU = (0, HU.g)(AU, {
          defer: aU
        }),
        MU = void 0 !== nU.blurhash;
      return (0, vU.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [nU.isLoading && !MU && (0, vU.jsx)(dU.c, {
          loaderType: "Secondary"
        }), !nU.failed && (null !== nU.src || MU) && (0, vU.jsx)("div", {
          className: cU()("SchematicImage", DU.h, {
            SchematicImageFadeIn: nU.fadeIn && !MU
          }),
          style: (0, DU.f)(nU),
          children: (0, vU.jsx)(DU.b, {
            image: nU
          })
        }), nU.failed && (0, vU.jsx)("div", {
          className: "SchematicImageError",
          children: (0, vU.jsx)(XU.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8892: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => bU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(8840),
      HU = aU(2027),
      sU = aU(1609),
      hU = aU(6955),
      DU = aU(7111),
      vU = aU(1932),
      AU = aU(6957),
      nU = aU(8895),
      MU = aU(8916),
      KU = aU(1455);

    function VU(UU, pU) {
      const EU = UU.modelOverrides;
      EU && aU.e(304).then((() => aU(40594))).then((aU => {
        let {
          packDisplayName: cU,
          refusedPackModels: XU,
          packModelSummary: dU
        } = aU;
        const HU = cU(UU.metaData),
          sU = dU(HU, XU(HU, EU, !1));
        sU && pU(sU)
      })).catch((UU => {
        console.error("Checking the texture pack's models failed:", UU)
      }))
    }

    function bU(UU) {
      let {
        folderName: pU,
        onTexturePackUpdated: aU,
        disabled: cU = !1,
        maxFileSizeMb: bU,
        packOwner: CU
      } = UU;
      const {
        t: rU
      } = (0, sU.J)(), [TU, fU] = (0, EU.useState)(!1), [WU, qU] = (0, EU.useState)(null), [lU, RU] = (0, EU.useState)([]), FU = (0, EU.useRef)(null);
      async function PU(UU) {
        fU(!0), RU([]), FU.current = null;
        try {
          const {
            texturePackJson: pU,
            warnings: EU
          } = await (0, hU.p)(UU);
          if ("customGame" === CU && (0, DU.m)(pU)) return void qU(rU(DU.c));
          if (void 0 !== bU) {
            const UU = JSON.stringify(pU).length / 1048576;
            if (UU > bU) return void qU(rU("customTexturePack:packTooBig", {
              size: UU.toFixed(1),
              max: bU
            }))
          }
          qU(null);
          const cU = EU.map((UU => {
            let {
              translationKey: pU,
              params: aU
            } = UU;
            return (0, nU.l)(rU, pU, aU)
          }));
          RU(cU), aU(pU), FU.current = pU, VU(pU, (UU => {
            FU.current === pU && RU([...cU, UU])
          }))
        } catch (pU) {
          if (pU instanceof AU.e) {
            const UU = "customTexturePack:invalidPack" !== pU.translationKey || (0, MU.f)() ? pU.translationKey : "customTexturePack:invalidPackZip";
            qU((0, nU.l)(rU, UU, pU.params))
          } else console.error("Couldn't read the texture pack", pU), qU(rU("customTexturePack:errorTitle"))
        } finally {
          fU(!1)
        }
      }
      const {
        getRootProps: IU,
        getInputProps: ZU,
        isDragActive: xU,
        open: zU
      } = (0, dU.e)({
        onDrop: PU,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: cU
      });
      return (0, KU.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, KU.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [rU("settingsMenu:customTextureWarning"), ".", (0, KU.jsx)("br", {}), rU("settingsMenu:viewDocumentation"), ":", " ", (0, KU.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), WU && (0, KU.jsxs)("div", {
          className: "CustomTextureError",
          children: [rU("general:error"), ": ", WU]
        }), lU.length > 0 && (0, KU.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, KU.jsx)("div", {
            children: rU("customTexturePack:loadedWithSkips")
          }), lU.map((UU => (0, KU.jsx)("div", {
            children: UU
          }, UU)))]
        }), (0, KU.jsxs)("div", {
          ...IU({
            className: XU()("CustomTextureFolderUpload", {
              ActiveDrag: xU,
              Disabled: cU
            })
          }),
          children: [(0, KU.jsx)("input", {
            ...ZU({
              webkitdirectory: "true"
            })
          }), TU && (0, KU.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, KU.jsx)(HU.c, {})
          }), !TU && !xU && pU && (0, KU.jsxs)(KU.Fragment, {
            children: [(0, KU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, KU.jsx)(vU.d, {
                name: "folder-image"
              })
            }), (0, KU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: pU
            })]
          }), !TU && (xU || !pU) && (0, KU.jsxs)(KU.Fragment, {
            children: [(0, KU.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, KU.jsx)(vU.d, {
                name: "up-from-bracket"
              })
            }), (0, KU.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: rU((0, MU.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !TU && (0, KU.jsx)(MU.e, {
            disabled: cU,
            openFolderPicker: zU,
            onFiles: UU => {
              PU(UU)
            }
          })]
        })]
      })
    }
  },
  8916: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => DU,
      f: () => hU
    });
    var EU = aU(76),
      cU = aU(2018),
      XU = aU(1609),
      dU = aU(106),
      HU = aU(6898),
      sU = aU(1455);

    function hU() {
      return !(0, dU.isMobile)()
    }

    function DU(UU) {
      let {
        disabled: pU,
        openFolderPicker: aU,
        onFiles: dU
      } = UU;
      const {
        t: DU
      } = (0, XU.J)(), vU = (0, EU.useRef)(null);
      return (0, sU.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, sU.jsx)("input", {
          ref: vU,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(UU) {
            const pU = Array.from(UU.target.files);
            UU.target.value = "", dU(pU)
          }
        }), hU() && (0, sU.jsx)(cU.c, {
          disabled: pU,
          onClick: aU,
          children: DU("general:chooseFolder")
        }), (0, sU.jsx)(cU.c, {
          disabled: pU,
          onClick: () => {
            (0, HU.g)(vU.current)
          },
          children: DU("general:chooseZip")
        })]
      })
    }
  },
  8885: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => KU,
      g: () => VU
    });
    var EU = aU(6955),
      cU = aU(3255),
      XU = aU(76),
      dU = aU(1423),
      HU = aU.n(dU),
      sU = aU(1651),
      hU = aU(2027),
      DU = aU(6952),
      vU = aU(1897),
      AU = aU(8892),
      nU = aU(8919),
      MU = aU(1455);

    function KU() {
      var UU;
      const [, pU] = (0, XU.useReducer)((UU => UU + 1), 0);

      function aU(UU) {
        DU.d.setFromJson(UU, "player");
        const aU = DU.d.saveTexturePack(),
          EU = DU.d.toJson();
        aU.then((UU => {
          UU && (0, nU.d)(EU)
        })), pU()
      }
      async function dU(UU) {
        if (DU.d.getId() !== UU.metaData.id) {
          if (DU.d.getId() === cU.u.CUSTOM && DU.d.getFromFolderName()) {
            const UU = vU.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await UU.getResult()) return
          }
          aU(UU)
        }
      }
      const HU = EU.e,
        sU = [HU, ...Object.values(cU.u).filter((UU => UU !== HU))];
      return (0, MU.jsx)(MU.Fragment, {
        children: (0, MU.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, MU.jsx)("div", {
            className: "TexturePackList",
            children: sU.map((UU => (0, MU.jsx)(VU, {
              id: UU,
              isSelected: UU === DU.d.getId(),
              setSelected: dU
            }, UU)))
          }), DU.d.getId() === cU.u.CUSTOM && (0, MU.jsx)(AU.e, {
            folderName: null !== (UU = DU.d.getFromFolderName()) && void 0 !== UU ? UU : null,
            onTexturePackUpdated: function(UU) {
              aU(UU)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function VU(UU) {
      let {
        id: pU,
        isSelected: aU,
        setSelected: dU,
        disabled: DU = !1
      } = UU;
      const [vU, AU] = (0, XU.useState)(!0), [nU, KU] = (0, XU.useState)(""), [VU, bU] = (0, XU.useState)(""), [CU, rU] = (0, XU.useState)(""), TU = (0, XU.useRef)({});
      return (0, XU.useEffect)((() => {
        (0, EU.m)(pU).then((UU => {
          var pU;
          UU && (TU.current = UU, AU(!1), KU(TU.current.metaData.name), bU(TU.current.metaData.author), rU(null !== (pU = TU.current.metaData.previewImage) && void 0 !== pU ? pU : ""))
        })).catch((UU => {
          console.warn(`Failed to fetch texture pack ${pU}`, UU)
        }))
      }), [pU]), (0, MU.jsxs)(sU.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": DU || void 0,
        className: HU()("TexturePack", {
          Selected: aU,
          Custom: pU === cU.u.CUSTOM,
          Disabled: DU
        }),
        onClick: () => {
          vU || DU || dU(TU.current)
        },
        children: [(0, MU.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: CU ? `url(${CU})` : void 0
          }
        }), vU && (0, MU.jsx)("div", {
          className: "TexturePackName",
          children: (0, MU.jsx)(hU.c, {})
        }), !vU && nU && (0, MU.jsx)("div", {
          className: "TexturePackName",
          children: nU
        }), !vU && VU && (0, MU.jsx)("div", {
          className: "TexturePackAuthor",
          children: VU
        })]
      })
    }
  },
  8895: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => HU,
      h: () => dU,
      l: () => XU
    });
    var EU = aU(8898);
    const cU = [UU => UU.strict ? "strict" : "nonStrict", UU => UU.program];

    function XU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const EU = {};
      for (const cU in aU) EU[cU] = `\0${cU}\0`;
      return UU(pU, EU).replace(/\0(\w+)\0/g, ((UU, pU) => aU[pU]))
    }

    function dU(UU) {
      return null === UU.file ? null : UU.line > 0 ? `${UU.file}:${UU.line}` : UU.file
    }

    function HU(UU) {
      const pU = new Map(UU.map((UU => [sU(UU).join("."), UU])));
      if (0 === pU.size) return [];
      const aU = DU([...pU.values()]);
      return 0 === aU[0].length ? [] : aU
    }

    function sU(UU) {
      return cU.map((pU => pU(UU)))
    }
    const hU = cU.map((UU => new Set(EU.f.map(UU)).size));

    function DU(UU) {
      const pU = cU.map((pU => new Set(UU.map(pU)))),
        aU = pU.reduce(((UU, pU) => UU * pU.size), 1),
        EU = pU.every(((UU, pU) => 1 === UU.size || UU.size === hU[pU]));
      if (aU === UU.length && EU) return [cU.filter(((UU, aU) => 1 === pU[aU].size)).map((pU => pU(UU[0])))];
      let XU = null;
      for (let dU = 0; dU < cU.length; dU++) {
        if (1 === pU[dU].size) continue;
        const aU = vU(UU, cU[dU]).flatMap(DU);
        (null === XU || aU.length < XU.length) && (XU = aU)
      }
      return XU
    }

    function vU(UU, pU) {
      const aU = new Map;
      for (const cU of UU) {
        var EU;
        const UU = pU(cU);
        aU.set(UU, [...null !== (EU = aU.get(UU)) && void 0 !== EU ? EU : [], cU])
      }
      return [...aU.values()]
    }
  },
  39955: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => DU,
      f: () => vU
    });
    var EU = aU(1651),
      cU = (aU(76), aU(1423)),
      XU = aU.n(cU),
      dU = aU(8806),
      HU = aU(467),
      sU = aU(1609),
      hU = aU(1455);

    function DU(UU) {
      let {
        value: pU,
        onChange: aU,
        showAll: cU,
        disabled: DU = !1
      } = UU;
      const {
        t: vU
      } = (0, sU.J)();
      return (0, hU.jsxs)("div", {
        className: XU()("BloxdForm GamemodeForm", {
          BasicOptions: !cU
        }),
        children: [(0, hU.jsx)("div", {
          className: "SectionTitle",
          children: vU("classic:defaultGamemode")
        }), (0, hU.jsx)(EU.e, {
          level: 2,
          className: "SectionBody",
          children: dU.F.map((UU => cU || (0, dU.z)(UU) ? (0, hU.jsx)("button", {
            type: "button",
            className: XU()("WorldGamemode", {
              Selected: pU === UU
            }),
            disabled: DU,
            onClick: () => {
              aU(UU)
            },
            style: {
              "--background-image": `url(${HU.F[UU]})`
            },
            children: HU.E[UU]
          }, UU) : null))
        })]
      })
    }

    function vU(UU) {
      let {
        mapTypes: pU,
        value: aU,
        onChange: cU,
        showAll: DU,
        disabled: vU = !1,
        children: AU
      } = UU;
      const {
        t: nU
      } = (0, sU.J)();
      return (0, hU.jsxs)("div", {
        className: XU()("BloxdForm MapTypeForm", {
          BasicOptions: !DU
        }),
        children: [(0, hU.jsx)("div", {
          className: "SectionTitle",
          children: nU("customLobby:mapType")
        }), (0, hU.jsx)(EU.e, {
          level: 2,
          className: "SectionBody",
          children: pU.map((UU => DU || (0, dU.B)(UU) ? (0, hU.jsx)("button", {
            type: "button",
            className: XU()("MapType", {
              Selected: aU === UU
            }),
            disabled: vU,
            onClick: () => {
              cU(UU)
            },
            style: {
              "--background-image": `url(${HU.p[UU]})`
            },
            children: HU.n[UU]
          }, UU) : null))
        }), AU]
      })
    }
  },
  8898: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => EU.i,
      f: () => cU,
      j: () => EU.m
    });
    var EU = aU(8907);
    const cU = [!1, !0].flatMap((UU => ["terrain", "liquid", "model", "sky"].map((pU => ({
      strict: UU,
      program: pU
    })))))
  },
  8923: (UU, pU, aU) => {
    function EU(UU, pU) {
      return dU(UU, pU)
    }

    function cU(UU, pU) {
      return dU(XU(UU), XU(pU))
    }

    function XU(UU) {
      var pU, aU, EU, cU, XU;
      return {
        textureOverrides: null !== (pU = UU.textureOverrides) && void 0 !== pU ? pU : {},
        modelOverrides: null !== (aU = UU.modelOverrides) && void 0 !== aU ? aU : {},
        skyBoxes: null !== (EU = UU.skyBoxes) && void 0 !== EU ? EU : {},
        customCss: null !== (cU = UU.customCss) && void 0 !== cU ? cU : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (XU = UU.animations) && void 0 !== XU ? XU : {}
      }
    }

    function dU(UU, pU) {
      if (UU === pU) return !0;
      if ("object" !== typeof UU || "object" !== typeof pU || null === UU || null === pU || Array.isArray(UU) !== Array.isArray(pU)) return !1;
      const aU = UU,
        EU = pU,
        cU = Object.keys(aU);
      return cU.length === Object.keys(EU).length && cU.every((UU => Object.prototype.hasOwnProperty.call(EU, UU) && dU(aU[UU], EU[UU])))
    }
    aU.d(pU, {
      d: () => cU,
      g: () => EU
    })
  },
  8919: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      f: () => HU
    });
    var EU = aU(3255),
      cU = aU(8923);
    let XU = null;

    function dU(UU) {
      XU = {
        pack: UU.metaData.id === EU.e ? null : UU
      }
    }

    function HU(UU) {
      return !(null === XU || !(0, cU.g)(XU.pack, UU)) && (XU = null, !0)
    }
  },
  8806: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => KU,
      D: () => XU,
      F: () => HU,
      G: () => hU,
      e: () => dU,
      h: () => cU,
      i: () => vU,
      m: () => AU,
      p: () => VU,
      t: () => sU,
      w: () => EU,
      x: () => nU,
      z: () => MU
    });
    const EU = ["public", "unlisted", "private"],
      cU = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      XU = 20,
      dU = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      HU = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      sU = ["default", "customSchematic"],
      hU = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      DU = ["survival", "peaceful", "creative"],
      vU = ["default", "flat", "twoDimensions", "skyGrid"],
      AU = ["dayNight", "fallDamage", "survivalGuns"],
      nU = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function MU(UU) {
      return DU.includes(UU)
    }

    function KU(UU) {
      return vU.includes(UU)
    }
    const VU = ["global", "perLobby", "none"]
  },
  39949: () => {},
  8907: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => nU,
      d: () => HU,
      e: () => dU,
      i: () => EU,
      k: () => VU,
      l: () => AU,
      m: () => cU,
      q: () => XU,
      u: () => DU,
      x: () => vU
    });
    const EU = 5;

    function cU(UU) {
      return UU === EU
    }

    function XU(UU) {
      return [...UU.features]
    }
    const dU = 262144,
      HU = 256,
      sU = 256;

    function hU(UU) {
      if (0 === UU.length) return "The pack has no .wgsl files.";
      if (UU.length > HU) return `The pack has more than ${HU} .wgsl files.`;
      const pU = new Set;
      for (const {
          path: aU
        }
        of UU) {
        const UU = MU(aU);
        if (null !== UU) return UU;
        if (pU.has(aU)) return `The pack has two files at ${aU}.`;
        pU.add(aU)
      }
      return nU(UU) > dU ? `The pack's .wgsl files are over ${dU/1024} KB in total.` : null
    }

    function DU(UU) {
      if ("object" !== typeof UU || null === UU || Array.isArray(UU)) return "The pack has no files.";
      const pU = [];
      for (const [aU, EU] of Object.entries(UU)) {
        if ("string" !== typeof EU) return `${aU} isn't text.`;
        pU.push({
          path: aU,
          source: EU
        })
      }
      return pU.sort(((UU, pU) => AU(UU.path, pU.path))), hU(pU) ?? pU
    }

    function vU(UU) {
      const pU = {};
      for (const aU of UU) pU[aU.path] = aU.source;
      return pU
    }

    function AU(UU, pU) {
      return UU < pU ? -1 : UU > pU ? 1 : 0
    }

    function nU(UU) {
      const pU = new TextEncoder;
      let aU = 0;
      for (const {
          source: EU
        }
        of UU) aU += pU.encode(EU).byteLength;
      return aU
    }

    function MU(UU) {
      if (!UU.toLowerCase().endsWith(".wgsl")) return `${UU} isn't a .wgsl file.`;
      if (UU.length > sU) return `A file path is over ${sU} characters.`;
      if (UU.includes("\\") || /[\u0000-\u001f]/.test(UU)) return `${UU} isn't a valid file path.`;
      return UU.split("/").some((UU => "" === UU || "." === UU || ".." === UU)) ? `${UU} isn't a valid file path.` : null
    }
    const KU = /^(.*)\[rot\[([1-4])$/;

    function VU(UU, pU) {
      let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const EU = new Map;
      pU.forEach(((UU, pU) => {
        let {
          numAnimStates: aU,
          animStartIdx: cU
        } = UU;
        for (let XU = 1; XU < aU; XU++) EU.set(cU + XU - 1, pU)
      }));
      const cU = Object.entries(UU),
        XU = new Map;
      for (const [MU, VU] of cU) {
        const UU = KU.exec(MU);
        "1" === UU?.[2] && XU.set(UU[1], VU + 1)
      }
      const dU = UU => {
          const pU = KU.exec(UU);
          return pU && XU.has(pU[1]) ? {
            root: pU[1],
            rotation: Number(pU[2]) - 1
          } : null
        },
        HU = new Set(cU.map((UU => {
          let [pU] = UU;
          return dU(pU)?.root ?? pU
        }))),
        sU = (UU, aU) => {
          const EU = UU.replace(/_?0$/, "");
          return (pU[aU]?.numAnimStates ?? 0) > 1 && !HU.has(EU) ? EU : UU
        },
        hU = new Map;
      for (const [MU, KU] of cU) hU.set(KU, sU(dU(MU)?.root ?? MU, KU));
      const DU = cU.reduce(((UU, pU) => {
          let [, aU] = pU;
          return Math.max(UU, aU + 1)
        }), 0),
        vU = Array.from({
          length: DU
        }, ((UU, pU) => ({
          id: pU + 1,
          rotation: 0
        }))),
        AU = new Map,
        nU = new Map;
      for (const [MU, KU] of cU) {
        const UU = dU(MU),
          pU = EU.get(KU);
        if (void 0 !== pU) {
          const aU = hU.get(pU);
          nU.set(MU, {
            name: MU,
            texture: aU,
            kind: "frame"
          }), UU && !nU.has(UU.root) && nU.set(UU.root, {
            name: UU.root,
            texture: aU,
            kind: "frame"
          });
          continue
        }
        const aU = hU.get(KU),
          cU = UU?.root ?? MU;
        if (aU !== cU && nU.set(cU, {
            name: cU,
            texture: aU,
            kind: "frame"
          }), UU) {
          const pU = XU.get(UU.root);
          vU[KU] = {
            id: pU,
            rotation: UU.rotation
          }, AU.set(aU, pU), nU.set(MU, {
            name: MU,
            texture: aU,
            kind: "rotation"
          })
        } else AU.set(aU, KU + 1)
      }
      for (const MU of AU.keys()) nU.delete(MU);
      for (const [MU, KU] of aU) {
        const UU = AU.get(KU);
        void 0 === UU || AU.has(MU) || (AU.set(MU, UU), nU.delete(MU))
      }
      return {
        named: [...AU].sort(((UU, pU) => {
          let [aU] = UU, [EU] = pU;
          return aU < EU ? -1 : aU > EU ? 1 : 0
        })).map((UU => {
          let [pU, aU] = UU;
          return {
            name: pU,
            id: aU
          }
        })),
        aliases: [...nU.values()],
        layers: vU
      }
    }
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);