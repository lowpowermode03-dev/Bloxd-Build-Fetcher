export const id = 146;
export const ids = [146, 151];
export const modules = {
  8909: (CC, FC, zC) => {
    var IC = zC(8913);

    function wC() {}

    function cC() {}
    cC.resetWarningCache = wC, CC.exports = function() {
      function CC(CC, FC, zC, wC, cC, gC) {
        if (gC !== IC) {
          var yC = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw yC.name = "Invariant Violation", yC
        }
      }

      function FC() {
        return CC
      }
      CC.isRequired = CC;
      var zC = {
        array: CC,
        bigint: CC,
        bool: CC,
        func: CC,
        number: CC,
        object: CC,
        string: CC,
        symbol: CC,
        any: CC,
        arrayOf: FC,
        element: CC,
        elementType: CC,
        instanceOf: FC,
        node: CC,
        objectOf: FC,
        oneOf: FC,
        oneOfType: FC,
        shape: FC,
        exact: FC,
        checkPropTypes: cC,
        resetWarningCache: wC
      };
      return zC.PropTypes = zC, zC
    }
  },
  8902: (CC, FC, zC) => {
    CC.exports = zC(8909)()
  },
  8913: CC => {
    CC.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  39624: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      CreateCustomLobby: () => uC
    });
    var IC = zC(1644),
      wC = (zC(39630), zC(8861)),
      cC = zC(81),
      gC = zC(2346),
      yC = zC(1420),
      kC = zC.n(yC),
      GC = zC(6171),
      vC = zC(1479),
      pC = zC(1558),
      nC = zC(3307),
      MC = zC(1992),
      NC = zC(39633),
      iC = zC(1598),
      tC = zC(1679),
      JC = zC(134),
      fC = zC(2068),
      UC = zC(29),
      SC = zC(2e3),
      PC = zC(6287),
      WC = zC(1449);

    function VC(CC) {
      let {
        lobbyName: FC,
        onClick: zC
      } = CC;
      const {
        t: IC
      } = (0, iC.D)(), wC = IC("homePage:joinLobbyName", {
        lobbyName: FC
      }), cC = (0, PC.e)(wC);
      return (0, WC.jsx)("div", {
        className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
        style: {
          "--labelEm": cC
        },
        children: (0, WC.jsx)(MC.q, {
          padDefaultFocus: !0,
          onClick: zC,
          children: wC
        })
      })
    }
    var aC = zC(467),
      HC = zC(8842),
      RC = zC(142),
      OC = zC(830),
      bC = zC(810),
      xC = zC(8857),
      ZC = zC(1918),
      EC = zC(39640),
      QC = zC(39647),
      DC = zC(1692);

    function uC(CC) {
      var FC, zC, yC, PC;
      let {
        gameNameWithVariation: uC,
        close: qC,
        initialDefaultGamemode: dC
      } = CC;
      const {
        t: hC
      } = (0, iC.D)(), TC = (0, fC.useNavigatePreserveSearch)(), [BC, XC] = (0, cC.useState)("Enter"), [mC, LC] = (0, cC.useState)(""), lC = cC.useRef(null), eC = null === (FC = RC.e[uC]) || void 0 === FC ? void 0 : FC.showWorldsInsteadOfCustomLobbies, sC = eC ? 1 : null === (zC = RC.e[uC]) || void 0 === zC ? void 0 : zC.customLobbyCustomSchematicLimit, [jC, KC] = (0, cC.useState)(!eC);
      dC || (dC = "classic_creative" === uC || "classic_creativeFlat" === uC ? "creative" : "classic" === uC ? "peaceful" : "survival");
      const YC = {
        baseOptions: {
          gameNameWithVariation: eC ? "classic" : uC,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === uC ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      eC && (YC.worldOptions = {
        defaultGamemode: dC,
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
      const [rC, AC] = (0, cC.useState)(YC), [oC, CF] = (0, cC.useState)(null);

      function FF(CC, FC) {
        AC({
          ...rC,
          baseOptions: {
            ...rC.baseOptions,
            [CC]: FC
          }
        })
      }

      function zF(CC, FC) {
        AC({
          ...rC,
          listedOptions: {
            ...rC.listedOptions,
            [CC]: FC
          }
        })
      }

      function IF(CC, FC) {
        AC({
          ...rC,
          worldOptions: {
            ...rC.worldOptions,
            [CC]: FC
          }
        })
      }

      function wF(CC) {
        AC({
          ...rC,
          mapOptions: {
            ...rC.mapOptions,
            ...CC
          }
        })
      }
      async function cF() {
        if ("Enter" === BC) {
          XC("Loading"), LC("");
          try {
            await nC.b.createCustomLobby(rC), XC("Success")
          } catch (CC) {
            LC(CC.message), console.error(CC.message), XC("Enter")
          }
        }
      }(0, cC.useEffect)((() => {
        nC.b.getNewStarterName().then((CC => {
          AC((FC => "" !== FC.baseOptions.name ? FC : {
            ...FC,
            baseOptions: {
              ...FC.baseOptions,
              name: CC
            }
          }))
        })).catch((CC => {
          console.error("Error getting new starter name:", CC)
        }))
      }), []), (0, cC.useEffect)((() => {
        "customSchematic" === rC.mapOptions.mapType && null === oC && (0, vC.postJsonWithMetricsCookiesAndJsonResponse)(`${pC.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((CC => {
          CF(CC)
        }))
      }), [rC.mapOptions.mapType, oC]);
      const gF = {
          tpRequests: {
            isEnabled: () => !rC.worldOptions.disableTpRequests,
            gR: CC => {
              IF("disableTpRequests", !CC)
            }
          },
          spawnProtection: {
            isEnabled: () => rC.worldOptions.spawnProtection,
            gR: CC => {
              IF("spawnProtection", CC)
            }
          },
          spawnReset: {
            isEnabled: () => rC.worldOptions.enableSpawnReset,
            gR: CC => {
              IF("enableSpawnReset", CC)
            }
          },
          smpMarketplace: {
            isEnabled: () => rC.worldOptions.enableSmpMarketplace,
            gR: CC => {
              IF("enableSmpMarketplace", CC)
            }
          },
          survivalGuns: {
            isEnabled: () => rC.worldOptions.enableSurvivalGuns,
            gR: CC => {
              IF("enableSurvivalGuns", CC)
            }
          },
          fallDamage: {
            isEnabled: () => !rC.worldOptions.disableFallDamage,
            gR: CC => {
              IF("disableFallDamage", !CC)
            }
          },
          dayNight: {
            isEnabled: () => rC.worldOptions.enableDayNight,
            gR: CC => {
              IF("enableDayNight", CC)
            }
          }
        },
        yF = "Enter" !== BC,
        kF = (CC, FC) => {
          const zC = (0, bC.hb)(CC);
          FF("name", zC), zC === CC || FC || (lC.current.value = zC)
        },
        GF = (0, WC.jsx)(HC.g, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== BC,
          children: (0, WC.jsx)(gC.e, {
            domRef: lC,
            onValueChange: (CC, FC) => {
              kF(CC, (0, tC.d)(FC.nativeEvent))
            },
            onCompositionEnd: () => {
              kF(lC.current.value, !1)
            },
            maxLength: bC.H,
            defaultValue: rC.baseOptions.name
          })
        });
      return (0, WC.jsxs)("div", {
        className: kC()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === BC,
          AdvancedMode: jC
        }),
        children: [(0, WC.jsx)(DC.c, {
          children: hC(eC ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === BC && (0, WC.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, WC.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, WC.jsx)(ZC.d, {
              name: "check"
            }), (0, WC.jsx)(SC.e, {})]
          }), (0, WC.jsx)(VC, {
            lobbyName: rC.baseOptions.name,
            onClick: () => {
              (0, UC.m)("worldCreation"), TC((0, JC.c)(uC, rC.baseOptions.name))
            }
          })]
        }), (0, WC.jsx)(QC.b, {
          locked: yF,
          children: (0, WC.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!jC && GF, jC && (0, WC.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, WC.jsx)("div", {
                className: "SectionTitle",
                children: hC("customLobby:generalOptions")
              }), (0, WC.jsxs)(IC.d, {
                level: 2,
                className: "SectionBody",
                children: [GF, (0, WC.jsx)(HC.g, {
                  label: "customLobby:visibility",
                  circleInfoText: hC("customLobby:visibilityDescription"),
                  disabled: "Enter" !== BC,
                  children: (0, WC.jsx)(GC.d, {
                    options: wC.k.map((CC => ({
                      value: CC,
                      label: wC.c[CC]
                    }))),
                    value: rC.baseOptions.visibility,
                    onChange: CC => {
                      FF("visibility", CC.value)
                    }
                  })
                })]
              })]
            }), eC && (0, WC.jsx)(EC.b, {
              value: rC.worldOptions.defaultGamemode,
              onChange: CC => {
                IF("defaultGamemode", CC)
              },
              showAll: jC,
              disabled: yF
            }), (eC || !(0, aC.C)(sC) && sC > 0) && (0, WC.jsx)(EC.d, {
              mapTypes: eC ? wC.v : wC.j,
              value: rC.mapOptions.mapType,
              onChange: CC => {
                const FC = {
                  mapType: CC
                };
                "customSchematic" !== CC && (FC.schematicIdList = []), wF(FC)
              },
              showAll: jC,
              disabled: yF,
              children: "customSchematic" === rC.mapOptions.mapType && (0, WC.jsxs)(WC.Fragment, {
                children: [(0, WC.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [eC && hC("customLobby:selectWorldSchematic"), !eC && hC("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: sC
                  })]
                }), (0, WC.jsx)("div", {
                  className: kC()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== BC
                  }),
                  children: (0, WC.jsx)(NC.c, {
                    loading: null === oC,
                    schematics: null !== oC && void 0 !== oC ? oC : [],
                    onSchematicPicked: function(CC) {
                      const FC = rC.mapOptions.schematicIdList;
                      if (FC.includes(CC.schematicId)) wF({
                        schematicIdList: FC.filter((FC => FC !== CC.schematicId))
                      });
                      else {
                        if (sC && rC.mapOptions.schematicIdList.length >= sC) return;
                        wF({
                          schematicIdList: [...rC.mapOptions.schematicIdList, CC.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: rC.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), jC && (0, WC.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, WC.jsx)("div", {
                className: "SectionTitle",
                children: hC("customLobby:listedOptions")
              }), (0, WC.jsxs)(IC.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, WC.jsx)(HC.g, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== BC,
                  children: (0, WC.jsx)(gC.e, {
                    onValueChange: (CC, FC) => {
                      zF("description", CC)
                    },
                    maxLength: 100,
                    defaultValue: rC.listedOptions.description
                  })
                }), (0, WC.jsx)(HC.g, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== BC,
                  children: (0, WC.jsx)(IC.d, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, WC.jsx)("input", {
                      type: "color",
                      value: rC.listedOptions.color,
                      onChange: CC => {
                        zF("color", CC.target.value)
                      }
                    })
                  })
                }), (0, WC.jsx)(HC.g, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== BC,
                  children: (0, WC.jsx)(gC.e, {
                    onValueChange: (CC, FC) => {
                      zF("emojis", CC)
                    },
                    maxLength: 6,
                    defaultValue: rC.listedOptions.emojis
                  })
                })]
              })]
            }), jC && eC && (0, WC.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, WC.jsx)("div", {
                className: "SectionTitle",
                children: hC("customLobby:advancedOptions")
              }), (0, WC.jsxs)(IC.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, WC.jsx)(HC.g, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== BC,
                  children: (0, WC.jsx)(gC.e, {
                    onValueChange: (CC, FC) => {
                      IF("worldGenSeed", CC)
                    },
                    maxLength: bC.H
                  })
                }), (0, WC.jsx)(HC.g, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== BC,
                  children: (0, WC.jsx)(HC.e, {
                    checked: rC.worldOptions.disableProtectors,
                    setChecked: CC => {
                      IF("disableProtectors", CC)
                    }
                  })
                }), (0, WC.jsx)(HC.g, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== BC,
                  children: (0, WC.jsx)(HC.e, {
                    checked: rC.worldOptions.disableTribeCreation,
                    setChecked: CC => {
                      IF("disableTribeCreation", CC)
                    }
                  })
                }), (0, WC.jsx)(HC.g, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== BC,
                  children: (0, WC.jsx)("input", {
                    type: "number",
                    max: OC.A,
                    value: null !== (yC = rC.worldOptions.voidDeathHeight) && void 0 !== yC ? yC : "",
                    onChange: CC => {
                      const FC = parseInt(CC.target.value);
                      IF("voidDeathHeight", isNaN(FC) ? null : FC)
                    }
                  })
                }), (0, WC.jsx)(HC.g, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== BC,
                  children: (0, WC.jsx)(HC.e, {
                    checked: rC.worldOptions.disableLobbySpawn,
                    setChecked: CC => {
                      IF("disableLobbySpawn", CC)
                    }
                  })
                }), (0, WC.jsx)(HC.g, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== BC,
                  children: (0, WC.jsx)("input", {
                    type: "number",
                    min: OC.H,
                    max: OC.B,
                    value: null !== (PC = rC.worldOptions.worldBorder) && void 0 !== PC ? PC : "",
                    onChange: CC => {
                      const FC = parseInt(CC.target.value);
                      IF("worldBorder", isNaN(FC) ? null : FC)
                    }
                  })
                }), (0, WC.jsx)(HC.g, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== BC,
                  children: (0, WC.jsx)(HC.e, {
                    checked: rC.worldOptions.disableMobs,
                    setChecked: CC => {
                      IF("disableMobs", CC)
                    }
                  })
                }), (0, WC.jsx)(HC.g, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== BC,
                  children: (0, WC.jsx)(HC.e, {
                    checked: !0 === rC.worldOptions.disableReplays,
                    setChecked: CC => {
                      IF("disableReplays", CC)
                    }
                  })
                })]
              })]
            }), eC && (0, WC.jsx)(xC.d, {
              callbacks: gF,
              disabled: "Enter" !== BC,
              advancedMode: jC
            })]
          })
        }), (0, WC.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, WC.jsx)(MC.q, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== BC,
            onClick: () => {
              cF()
            },
            children: hC("general:create")
          }), eC && (0, WC.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": yF || void 0,
            children: (0, WC.jsx)(HC.g, {
              label: "customLobby:showAdvancedOptions",
              disabled: yF,
              onLabelClick: () => {
                KC(!jC)
              },
              children: (0, WC.jsx)(HC.e, {
                checked: jC,
                setChecked: KC
              })
            })
          }), mC && (0, WC.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: mC
          })]
        })]
      })
    }
  },
  39647: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(2365),
      yC = zC(1449);

    function kC(CC) {
      let {
        locked: FC,
        children: zC
      } = CC;
      const IC = (0, cC.useRef)(null),
        kC = (0, gC.j)(IC, "y");
      return (0, yC.jsx)("div", {
        ref: IC,
        className: wC()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: kC.before,
          CreateCustomLobbyBodyMoreBelow: kC.after
        }),
        "data-pad-ignore": FC || void 0,
        children: zC
      })
    }
  },
  39633: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC,
      e: () => NC
    });
    var IC = zC(81),
      wC = zC(1874),
      cC = zC(1598),
      gC = zC(2009),
      yC = zC(7304),
      kC = zC(8828),
      GC = zC(1644),
      vC = zC(1692),
      pC = zC(1449);

    function nC(CC) {
      let {
        loading: FC,
        schematics: zC,
        onSchematicPicked: IC,
        selectedSchematicIdList: wC = [],
        disableAutoExport: kC
      } = CC;
      const {
        t: GC
      } = (0, cC.D)();
      return (0, pC.jsxs)("div", {
        className: "SchematicList",
        children: [FC && (0, pC.jsx)(gC.b, {}), !FC && 0 === zC.length && (0, pC.jsx)("div", {
          className: "NoSchematicsText",
          children: GC("worldBuilder:noSavedSchematic")
        }), !FC && zC.map((CC => (0, pC.jsx)(yC.g, {
          source: {
            type: "schematic",
            schematic: CC
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            IC(CC)
          },
          isSelected: wC.includes(CC.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: CC.isAutoExported && kC,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, CC.schematicId)))]
      })
    }

    function MC(CC) {
      let {
        ownedSchematics: FC,
        currentWorldSchematicId: zC,
        onClose: wC
      } = CC;
      const {
        t: gC
      } = (0, cC.D)(), [yC, MC] = (0, IC.useState)(null);
      return (0, pC.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === yC && (0, pC.jsxs)(pC.Fragment, {
          children: [(0, pC.jsx)(vC.c, {
            role: "heading",
            "aria-level": 1,
            children: gC("worldBuilder:schematicList")
          }), (0, pC.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, pC.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: gC("worldBuilder:clickSchematicForOptions")
            }), (0, pC.jsx)(GC.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, pC.jsx)(nC, {
                loading: !1,
                schematics: FC,
                onSchematicPicked: CC => {
                  MC(CC)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== yC && (0, pC.jsx)(kC.h, {
          schematic: yC,
          inSourceWorld: yC.schematicId === zC,
          onSchematicUpdate: CC => {
            MC(CC)
          },
          onClose: () => {
            MC(null), wC()
          }
        })]
      })
    }

    function NC(CC) {
      let {
        ownedSchematics: FC,
        currentWorldSchematicId: zC,
        onClose: IC
      } = CC;
      wC.NotificationProvider.showCustomPopup({
        body: CC => (0, pC.jsx)(MC, {
          ownedSchematics: FC,
          currentWorldSchematicId: zC,
          onClose: CC
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: IC,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8811: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => nC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(1918),
      gC = zC(2009),
      yC = zC(6104),
      kC = zC(921),
      GC = zC(6071),
      vC = zC(7335),
      pC = zC(1449);

    function nC(CC) {
      let {
        game: FC,
        defer: zC = !1
      } = CC;
      const IC = (0, kC.is99NightsCrazyGamesBundle)() ? "large" : "small",
        nC = (0, GC.h)(FC, IC),
        MC = (0, yC.e)(nC, {
          defer: zC
        }),
        NC = void 0 !== MC.blurhash;
      return (0, pC.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [MC.isLoading && !NC && (0, pC.jsx)(gC.b, {
          loaderType: "Secondary"
        }), !MC.failed && (null !== MC.src || NC) && (0, pC.jsx)("div", {
          className: wC()("SchematicImage", vC.j, {
            SchematicImageFadeIn: MC.fadeIn && !NC
          }),
          style: (0, vC.h)(MC),
          children: (0, pC.jsx)(vC.d, {
            image: MC
          })
        }), MC.failed && (0, pC.jsx)("div", {
          className: "SchematicImageError",
          children: (0, pC.jsx)(cC.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8933: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => JC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(8895),
      yC = zC(2009),
      kC = zC(1598),
      GC = zC(6964),
      vC = zC(7118),
      pC = zC(1918),
      nC = zC(6969),
      MC = zC(8940),
      NC = zC(8958),
      iC = zC(1449);

    function tC(CC, FC) {
      const IC = CC.modelOverrides;
      IC && zC.e(304).then((() => zC(40288))).then((zC => {
        let {
          packDisplayName: wC,
          refusedPackModels: cC,
          packModelSummary: gC
        } = zC;
        const yC = wC(CC.metaData),
          kC = gC(yC, cC(yC, IC, !1));
        kC && FC(kC)
      })).catch((CC => {
        console.error("Checking the texture pack's models failed:", CC)
      }))
    }

    function JC(CC) {
      let {
        folderName: FC,
        onTexturePackUpdated: zC,
        disabled: wC = !1,
        maxFileSizeMb: JC,
        packOwner: fC
      } = CC;
      const {
        t: UC
      } = (0, kC.D)(), [SC, PC] = (0, IC.useState)(!1), [WC, VC] = (0, IC.useState)(null), [aC, HC] = (0, IC.useState)([]), RC = (0, IC.useRef)(null);
      async function OC(CC) {
        PC(!0), HC([]), RC.current = null;
        try {
          const {
            texturePackJson: FC,
            warnings: IC
          } = await (0, GC.k)(CC);
          if ("customGame" === fC && (0, vC.m)(FC)) return void VC(UC(vC.e));
          if (void 0 !== JC) {
            const CC = JSON.stringify(FC).length / 1048576;
            if (CC > JC) return void VC(UC("customTexturePack:packTooBig", {
              size: CC.toFixed(1),
              max: JC
            }))
          }
          VC(null);
          const wC = IC.map((CC => {
            let {
              translationKey: FC,
              params: zC
            } = CC;
            return (0, MC.g)(UC, FC, zC)
          }));
          HC(wC), zC(FC), RC.current = FC, tC(FC, (CC => {
            RC.current === FC && HC([...wC, CC])
          }))
        } catch (FC) {
          if (FC instanceof nC.b) {
            const CC = "customTexturePack:invalidPack" !== FC.translationKey || (0, NC.d)() ? FC.translationKey : "customTexturePack:invalidPackZip";
            VC((0, MC.g)(UC, CC, FC.params))
          } else console.error("Couldn't read the texture pack", FC), VC(UC("customTexturePack:errorTitle"))
        } finally {
          PC(!1)
        }
      }
      const {
        getRootProps: bC,
        getInputProps: xC,
        isDragActive: ZC,
        open: EC
      } = (0, gC.e)({
        onDrop: OC,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: wC
      });
      return (0, iC.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, iC.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [UC("settingsMenu:customTextureWarning"), ".", (0, iC.jsx)("br", {}), UC("settingsMenu:viewDocumentation"), ":", " ", (0, iC.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), WC && (0, iC.jsxs)("div", {
          className: "CustomTextureError",
          children: [UC("general:error"), ": ", WC]
        }), aC.length > 0 && (0, iC.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, iC.jsx)("div", {
            children: UC("customTexturePack:loadedWithSkips")
          }), aC.map((CC => (0, iC.jsx)("div", {
            children: CC
          }, CC)))]
        }), (0, iC.jsxs)("div", {
          ...bC({
            className: cC()("CustomTextureFolderUpload", {
              ActiveDrag: ZC,
              Disabled: wC
            })
          }),
          children: [(0, iC.jsx)("input", {
            ...xC({
              webkitdirectory: "true"
            })
          }), SC && (0, iC.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, iC.jsx)(yC.b, {})
          }), !SC && !ZC && FC && (0, iC.jsxs)(iC.Fragment, {
            children: [(0, iC.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, iC.jsx)(pC.d, {
                name: "folder-image"
              })
            }), (0, iC.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: FC
            })]
          }), !SC && (ZC || !FC) && (0, iC.jsxs)(iC.Fragment, {
            children: [(0, iC.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, iC.jsx)(pC.d, {
                name: "up-from-bracket"
              })
            }), (0, iC.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: UC((0, NC.d)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !SC && (0, iC.jsx)(NC.b, {
            disabled: wC,
            openFolderPicker: EC,
            onFiles: CC => {
              OC(CC)
            }
          })]
        })]
      })
    }
  },
  8958: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      d: () => GC
    });
    var IC = zC(81),
      wC = zC(1992),
      cC = zC(1598),
      gC = zC(119),
      yC = zC(6899),
      kC = zC(1449);

    function GC() {
      return !(0, gC.isMobile)()
    }

    function vC(CC) {
      let {
        disabled: FC,
        openFolderPicker: zC,
        onFiles: gC
      } = CC;
      const {
        t: vC
      } = (0, cC.D)(), pC = (0, IC.useRef)(null);
      return (0, kC.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, kC.jsx)("input", {
          ref: pC,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(CC) {
            const FC = Array.from(CC.target.files);
            CC.target.value = "", gC(FC)
          }
        }), GC() && (0, kC.jsx)(wC.h, {
          disabled: FC,
          onClick: zC,
          children: vC("general:chooseFolder")
        }), (0, kC.jsx)(wC.h, {
          disabled: FC,
          onClick: () => {
            (0, yC.f)(pC.current)
          },
          children: vC("general:chooseZip")
        })]
      })
    }
  },
  8928: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => iC,
      f: () => tC
    });
    var IC = zC(6964),
      wC = zC(3244),
      cC = zC(81),
      gC = zC(1420),
      yC = zC.n(gC),
      kC = zC(1644),
      GC = zC(2009),
      vC = zC(6956),
      pC = zC(1874),
      nC = zC(8933),
      MC = zC(8961),
      NC = zC(1449);

    function iC() {
      var CC;
      const [, FC] = (0, cC.useReducer)((CC => CC + 1), 0);

      function zC(CC) {
        vC.c.setFromJson(CC, "player");
        const zC = vC.c.saveTexturePack(),
          IC = vC.c.toJson();
        zC.then((CC => {
          CC && (0, MC.e)(IC)
        })), FC()
      }
      async function gC(CC) {
        if (vC.c.getId() !== CC.metaData.id) {
          if (vC.c.getId() === wC.l.CUSTOM && vC.c.getFromFolderName()) {
            const CC = pC.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await CC.getResult()) return
          }
          zC(CC)
        }
      }
      const yC = IC.e,
        kC = [yC, ...Object.values(wC.l).filter((CC => CC !== yC))];
      return (0, NC.jsx)(NC.Fragment, {
        children: (0, NC.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, NC.jsx)("div", {
            className: "TexturePackList",
            children: kC.map((CC => (0, NC.jsx)(tC, {
              id: CC,
              isSelected: CC === vC.c.getId(),
              setSelected: gC
            }, CC)))
          }), vC.c.getId() === wC.l.CUSTOM && (0, NC.jsx)(nC.d, {
            folderName: null !== (CC = vC.c.getFromFolderName()) && void 0 !== CC ? CC : null,
            onTexturePackUpdated: function(CC) {
              zC(CC)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function tC(CC) {
      let {
        id: FC,
        isSelected: zC,
        setSelected: gC,
        disabled: vC = !1
      } = CC;
      const [pC, nC] = (0, cC.useState)(!0), [MC, iC] = (0, cC.useState)(""), [tC, JC] = (0, cC.useState)(""), [fC, UC] = (0, cC.useState)(""), SC = (0, cC.useRef)({});
      return (0, cC.useEffect)((() => {
        (0, IC.i)(FC).then((CC => {
          var FC;
          CC && (SC.current = CC, nC(!1), iC(SC.current.metaData.name), JC(SC.current.metaData.author), UC(null !== (FC = SC.current.metaData.previewImage) && void 0 !== FC ? FC : ""))
        })).catch((CC => {
          console.warn(`Failed to fetch texture pack ${FC}`, CC)
        }))
      }), [FC]), (0, NC.jsxs)(kC.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": vC || void 0,
        className: yC()("TexturePack", {
          Selected: zC,
          Custom: FC === wC.l.CUSTOM,
          Disabled: vC
        }),
        onClick: () => {
          pC || vC || gC(SC.current)
        },
        children: [(0, NC.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: fC ? `url(${fC})` : void 0
          }
        }), pC && (0, NC.jsx)("div", {
          className: "TexturePackName",
          children: (0, NC.jsx)(GC.b, {})
        }), !pC && MC && (0, NC.jsx)("div", {
          className: "TexturePackName",
          children: MC
        }), !pC && tC && (0, NC.jsx)("div", {
          className: "TexturePackAuthor",
          children: tC
        })]
      })
    }
  },
  8940: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      e: () => gC,
      g: () => cC
    });
    var IC = zC(8946);
    const wC = [CC => CC.strict ? "strict" : "nonStrict", CC => CC.program];

    function cC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const IC = {};
      for (const wC in zC) IC[wC] = `\0${wC}\0`;
      return CC(FC, IC).replace(/\0(\w+)\0/g, ((CC, FC) => zC[FC]))
    }

    function gC(CC) {
      return null === CC.file ? null : CC.line > 0 ? `${CC.file}:${CC.line}` : CC.file
    }

    function yC(CC) {
      const FC = new Map(CC.map((CC => [kC(CC).join("."), CC])));
      if (0 === FC.size) return [];
      const zC = vC([...FC.values()]);
      return 0 === zC[0].length ? [] : zC
    }

    function kC(CC) {
      return wC.map((FC => FC(CC)))
    }
    const GC = wC.map((CC => new Set(IC.h.map(CC)).size));

    function vC(CC) {
      const FC = wC.map((FC => new Set(CC.map(FC)))),
        zC = FC.reduce(((CC, FC) => CC * FC.size), 1),
        IC = FC.every(((CC, FC) => 1 === CC.size || CC.size === GC[FC]));
      if (zC === CC.length && IC) return [wC.filter(((CC, zC) => 1 === FC[zC].size)).map((FC => FC(CC[0])))];
      let cC = null;
      for (let gC = 0; gC < wC.length; gC++) {
        if (1 === FC[gC].size) continue;
        const zC = pC(CC, wC[gC]).flatMap(vC);
        (null === cC || zC.length < cC.length) && (cC = zC)
      }
      return cC
    }

    function pC(CC, FC) {
      const zC = new Map;
      for (const wC of CC) {
        var IC;
        const CC = FC(wC);
        zC.set(CC, [...null !== (IC = zC.get(CC)) && void 0 !== IC ? IC : [], wC])
      }
      return [...zC.values()]
    }
  },
  39640: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => vC,
      d: () => pC
    });
    var IC = zC(1644),
      wC = (zC(81), zC(1420)),
      cC = zC.n(wC),
      gC = zC(8861),
      yC = zC(481),
      kC = zC(1598),
      GC = zC(1449);

    function vC(CC) {
      let {
        value: FC,
        onChange: zC,
        showAll: wC,
        disabled: vC = !1
      } = CC;
      const {
        t: pC
      } = (0, kC.D)();
      return (0, GC.jsxs)("div", {
        className: cC()("BloxdForm GamemodeForm", {
          BasicOptions: !wC
        }),
        children: [(0, GC.jsx)("div", {
          className: "SectionTitle",
          children: pC("classic:defaultGamemode")
        }), (0, GC.jsx)(IC.d, {
          level: 2,
          className: "SectionBody",
          children: gC.t.map((CC => wC || (0, gC.n)(CC) ? (0, GC.jsx)("button", {
            type: "button",
            className: cC()("WorldGamemode", {
              Selected: FC === CC
            }),
            disabled: vC,
            onClick: () => {
              zC(CC)
            },
            style: {
              "--background-image": `url(${yC.B[CC]})`
            },
            children: yC.z[CC]
          }, CC) : null))
        })]
      })
    }

    function pC(CC) {
      let {
        mapTypes: FC,
        value: zC,
        onChange: wC,
        showAll: vC,
        disabled: pC = !1,
        children: nC
      } = CC;
      const {
        t: MC
      } = (0, kC.D)();
      return (0, GC.jsxs)("div", {
        className: cC()("BloxdForm MapTypeForm", {
          BasicOptions: !vC
        }),
        children: [(0, GC.jsx)("div", {
          className: "SectionTitle",
          children: MC("customLobby:mapType")
        }), (0, GC.jsx)(IC.d, {
          level: 2,
          className: "SectionBody",
          children: FC.map((CC => vC || (0, gC.o)(CC) ? (0, GC.jsx)("button", {
            type: "button",
            className: cC()("MapType", {
              Selected: zC === CC
            }),
            disabled: pC,
            onClick: () => {
              wC(CC)
            },
            style: {
              "--background-image": `url(${yC.r[CC]})`
            },
            children: yC.n[CC]
          }, CC) : null))
        }), nC]
      })
    }
  },
  8946: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => IC.k,
      h: () => wC,
      k: () => IC.p
    });
    var IC = zC(8952);
    const wC = [!1, !0].flatMap((CC => ["terrain", "liquid", "model", "sky"].map((FC => ({
      strict: CC,
      program: FC
    })))))
  },
  8963: (CC, FC, zC) => {
    function IC(CC, FC) {
      return gC(CC, FC)
    }

    function wC(CC, FC) {
      return gC(cC(CC), cC(FC))
    }

    function cC(CC) {
      var FC, zC, IC, wC, cC;
      return {
        textureOverrides: null !== (FC = CC.textureOverrides) && void 0 !== FC ? FC : {},
        modelOverrides: null !== (zC = CC.modelOverrides) && void 0 !== zC ? zC : {},
        skyBoxes: null !== (IC = CC.skyBoxes) && void 0 !== IC ? IC : {},
        customCss: null !== (wC = CC.customCss) && void 0 !== wC ? wC : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (cC = CC.animations) && void 0 !== cC ? cC : {}
      }
    }

    function gC(CC, FC) {
      if (CC === FC) return !0;
      if ("object" !== typeof CC || "object" !== typeof FC || null === CC || null === FC || Array.isArray(CC) !== Array.isArray(FC)) return !1;
      const zC = CC,
        IC = FC,
        wC = Object.keys(zC);
      return wC.length === Object.keys(IC).length && wC.every((CC => Object.prototype.hasOwnProperty.call(IC, CC) && gC(zC[CC], IC[CC])))
    }
    zC.d(FC, {
      c: () => wC,
      e: () => IC
    })
  },
  8961: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => gC,
      f: () => yC
    });
    var IC = zC(3244),
      wC = zC(8963);
    let cC = null;

    function gC(CC) {
      cC = {
        pack: CC.metaData.id === IC.d ? null : CC
      }
    }

    function yC(CC) {
      return !(null === cC || !(0, wC.e)(cC.pack, CC)) && (cC = null, !0)
    }
  },
  8861: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      c: () => wC,
      d: () => pC,
      h: () => nC,
      i: () => tC,
      j: () => kC,
      k: () => IC,
      m: () => MC,
      n: () => NC,
      o: () => iC,
      s: () => cC,
      t: () => yC,
      v: () => GC
    });
    const IC = ["public", "unlisted", "private"],
      wC = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      cC = 20,
      gC = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      yC = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      kC = ["default", "customSchematic"],
      GC = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      vC = ["survival", "peaceful", "creative"],
      pC = ["default", "flat", "twoDimensions", "skyGrid"],
      nC = ["dayNight", "fallDamage", "survivalGuns"],
      MC = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function NC(CC) {
      return vC.includes(CC)
    }

    function iC(CC) {
      return pC.includes(CC)
    }
    const tC = ["global", "perLobby", "none"]
  },
  39630: () => {},
  8952: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      g: () => gC,
      k: () => IC,
      l: () => tC,
      n: () => nC,
      p: () => wC,
      q: () => cC,
      s: () => vC,
      w: () => pC,
      y: () => MC
    });
    const IC = 5;

    function wC(CC) {
      return CC === IC
    }

    function cC(CC) {
      return [...CC.features]
    }
    const gC = 262144,
      yC = 256,
      kC = 256;

    function GC(CC) {
      if (0 === CC.length) return "The pack has no .wgsl files.";
      if (CC.length > yC) return `The pack has more than ${yC} .wgsl files.`;
      const FC = new Set;
      for (const {
          path: zC
        }
        of CC) {
        const CC = NC(zC);
        if (null !== CC) return CC;
        if (FC.has(zC)) return `The pack has two files at ${zC}.`;
        FC.add(zC)
      }
      return MC(CC) > gC ? `The pack's .wgsl files are over ${gC/1024} KB in total.` : null
    }

    function vC(CC) {
      if ("object" !== typeof CC || null === CC || Array.isArray(CC)) return "The pack has no files.";
      const FC = [];
      for (const [zC, IC] of Object.entries(CC)) {
        if ("string" !== typeof IC) return `${zC} isn't text.`;
        FC.push({
          path: zC,
          source: IC
        })
      }
      return FC.sort(((CC, FC) => nC(CC.path, FC.path))), GC(FC) ?? FC
    }

    function pC(CC) {
      const FC = {};
      for (const zC of CC) FC[zC.path] = zC.source;
      return FC
    }

    function nC(CC, FC) {
      return CC < FC ? -1 : CC > FC ? 1 : 0
    }

    function MC(CC) {
      const FC = new TextEncoder;
      let zC = 0;
      for (const {
          source: IC
        }
        of CC) zC += FC.encode(IC).byteLength;
      return zC
    }

    function NC(CC) {
      if (!CC.toLowerCase().endsWith(".wgsl")) return `${CC} isn't a .wgsl file.`;
      if (CC.length > kC) return `A file path is over ${kC} characters.`;
      if (CC.includes("\\") || /[\u0000-\u001f]/.test(CC)) return `${CC} isn't a valid file path.`;
      return CC.split("/").some((CC => "" === CC || "." === CC || ".." === CC)) ? `${CC} isn't a valid file path.` : null
    }
    const iC = /^(.*)\[rot\[([1-4])$/;

    function tC(CC, FC) {
      let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const IC = new Map;
      FC.forEach(((CC, FC) => {
        let {
          numAnimStates: zC,
          animStartIdx: wC
        } = CC;
        for (let cC = 1; cC < zC; cC++) IC.set(wC + cC - 1, FC)
      }));
      const wC = Object.entries(CC),
        cC = new Map;
      for (const [NC, tC] of wC) {
        const CC = iC.exec(NC);
        "1" === CC?.[2] && cC.set(CC[1], tC + 1)
      }
      const gC = CC => {
          const FC = iC.exec(CC);
          return FC && cC.has(FC[1]) ? {
            root: FC[1],
            rotation: Number(FC[2]) - 1
          } : null
        },
        yC = new Set(wC.map((CC => {
          let [FC] = CC;
          return gC(FC)?.root ?? FC
        }))),
        kC = (CC, zC) => {
          const IC = CC.replace(/_?0$/, "");
          return (FC[zC]?.numAnimStates ?? 0) > 1 && !yC.has(IC) ? IC : CC
        },
        GC = new Map;
      for (const [NC, iC] of wC) GC.set(iC, kC(gC(NC)?.root ?? NC, iC));
      const vC = wC.reduce(((CC, FC) => {
          let [, zC] = FC;
          return Math.max(CC, zC + 1)
        }), 0),
        pC = Array.from({
          length: vC
        }, ((CC, FC) => ({
          id: FC + 1,
          rotation: 0
        }))),
        nC = new Map,
        MC = new Map;
      for (const [NC, iC] of wC) {
        const CC = gC(NC),
          FC = IC.get(iC);
        if (void 0 !== FC) {
          const zC = GC.get(FC);
          MC.set(NC, {
            name: NC,
            texture: zC,
            kind: "frame"
          }), CC && !MC.has(CC.root) && MC.set(CC.root, {
            name: CC.root,
            texture: zC,
            kind: "frame"
          });
          continue
        }
        const zC = GC.get(iC),
          wC = CC?.root ?? NC;
        if (zC !== wC && MC.set(wC, {
            name: wC,
            texture: zC,
            kind: "frame"
          }), CC) {
          const FC = cC.get(CC.root);
          pC[iC] = {
            id: FC,
            rotation: CC.rotation
          }, nC.set(zC, FC), MC.set(NC, {
            name: NC,
            texture: zC,
            kind: "rotation"
          })
        } else nC.set(zC, iC + 1)
      }
      for (const NC of nC.keys()) MC.delete(NC);
      for (const [NC, iC] of zC) {
        const CC = nC.get(iC);
        void 0 === CC || nC.has(NC) || (nC.set(NC, CC), MC.delete(NC))
      }
      return {
        named: [...nC].sort(((CC, FC) => {
          let [zC] = CC, [IC] = FC;
          return zC < IC ? -1 : zC > IC ? 1 : 0
        })).map((CC => {
          let [FC, zC] = CC;
          return {
            name: FC,
            id: zC
          }
        })),
        aliases: [...MC.values()],
        layers: pC
      }
    }
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);