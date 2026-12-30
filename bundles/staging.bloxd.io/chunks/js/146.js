export const id = 146;
export const ids = [146, 151];
export const modules = {
  8770: (DD, ED, aD) => {
    var cD = aD(8775);

    function mD() {}

    function kD() {}
    kD.resetWarningCache = mD, DD.exports = function() {
      function DD(DD, ED, aD, mD, kD, TD) {
        if (TD !== cD) {
          var vD = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw vD.name = "Invariant Violation", vD
        }
      }

      function ED() {
        return DD
      }
      DD.isRequired = DD;
      var aD = {
        array: DD,
        bigint: DD,
        bool: DD,
        func: DD,
        number: DD,
        object: DD,
        string: DD,
        symbol: DD,
        any: DD,
        arrayOf: ED,
        element: DD,
        elementType: DD,
        instanceOf: ED,
        node: DD,
        objectOf: ED,
        oneOf: ED,
        oneOfType: ED,
        shape: ED,
        exact: ED,
        checkPropTypes: kD,
        resetWarningCache: mD
      };
      return aD.PropTypes = aD, aD
    }
  },
  8768: (DD, ED, aD) => {
    DD.exports = aD(8770)()
  },
  8775: DD => {
    DD.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  39689: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      CreateCustomLobby: () => qD
    });
    var cD = aD(1583),
      mD = (aD(39693), aD(8726)),
      kD = aD(70),
      TD = aD(2361),
      vD = aD(1399),
      nD = aD.n(vD),
      sD = aD(6082),
      ID = aD(1456),
      uD = aD(1530),
      yD = aD(3259),
      SD = aD(2012),
      CD = aD(39696),
      FD = aD(1522),
      jD = aD(1626),
      VD = aD(120),
      eD = aD(2079),
      bD = aD(25),
      WD = aD(2017),
      wD = aD(433),
      MD = aD(8714),
      AD = aD(128),
      PD = aD(727),
      ND = aD(715),
      GD = aD(8719),
      tD = aD(1911),
      KD = aD(39700),
      HD = aD(39703),
      QD = aD(1642),
      rD = aD(1435);

    function qD(DD) {
      var ED, aD, vD, qD;
      let {
        gameNameWithVariation: BD,
        close: JD,
        initialDefaultGamemode: RD
      } = DD;
      const {
        t: XD
      } = (0, FD.H)(), oD = (0, eD.useNavigatePreserveSearch)(), [LD, xD] = (0, kD.useState)("Enter"), [iD, zD] = (0, kD.useState)(""), fD = kD.useRef(null), lD = null === (ED = AD.c[BD]) || void 0 === ED ? void 0 : ED.showWorldsInsteadOfCustomLobbies, hD = lD ? 1 : null === (aD = AD.c[BD]) || void 0 === aD ? void 0 : aD.customLobbyCustomSchematicLimit, [YD, UD] = (0, kD.useState)(!lD);
      RD || (RD = "classic_creative" === BD || "classic_creativeFlat" === BD ? "creative" : "classic" === BD ? "peaceful" : "survival");
      const pD = {
        baseOptions: {
          gameNameWithVariation: lD ? "classic" : BD,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === BD ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      lD && (pD.worldOptions = {
        defaultGamemode: RD,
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
      const [gD, ZD] = (0, kD.useState)(pD), [OD, dD] = (0, kD.useState)(null);

      function DE(DD, ED) {
        ZD({
          ...gD,
          baseOptions: {
            ...gD.baseOptions,
            [DD]: ED
          }
        })
      }

      function EE(DD, ED) {
        ZD({
          ...gD,
          listedOptions: {
            ...gD.listedOptions,
            [DD]: ED
          }
        })
      }

      function aE(DD, ED) {
        ZD({
          ...gD,
          worldOptions: {
            ...gD.worldOptions,
            [DD]: ED
          }
        })
      }

      function cE(DD) {
        ZD({
          ...gD,
          mapOptions: {
            ...gD.mapOptions,
            ...DD
          }
        })
      }(0, kD.useEffect)((() => {
        yD.b.getNewStarterName().then((DD => {
          ZD((ED => "" !== ED.baseOptions.name ? ED : {
            ...ED,
            baseOptions: {
              ...ED.baseOptions,
              name: DD
            }
          }))
        })).catch((DD => {
          console.error("Error getting new starter name:", DD)
        }))
      }), []), (0, kD.useEffect)((() => {
        "customSchematic" === gD.mapOptions.mapType && null === OD && (0, ID.postJsonWithMetricsCookiesAndJsonResponse)(`${uD.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((DD => {
          dD(DD)
        }))
      }), [gD.mapOptions.mapType, OD]);
      const mE = {
          tpRequests: {
            isEnabled: () => !gD.worldOptions.disableTpRequests,
            nG: DD => {
              aE("disableTpRequests", !DD)
            }
          },
          spawnProtection: {
            isEnabled: () => gD.worldOptions.spawnProtection,
            nG: DD => {
              aE("spawnProtection", DD)
            }
          },
          spawnReset: {
            isEnabled: () => gD.worldOptions.enableSpawnReset,
            nG: DD => {
              aE("enableSpawnReset", DD)
            }
          },
          smpMarketplace: {
            isEnabled: () => gD.worldOptions.enableSmpMarketplace,
            nG: DD => {
              aE("enableSmpMarketplace", DD)
            }
          },
          survivalGuns: {
            isEnabled: () => gD.worldOptions.enableSurvivalGuns,
            nG: DD => {
              aE("enableSurvivalGuns", DD)
            }
          },
          fallDamage: {
            isEnabled: () => !gD.worldOptions.disableFallDamage,
            nG: DD => {
              aE("disableFallDamage", !DD)
            }
          },
          dayNight: {
            isEnabled: () => gD.worldOptions.enableDayNight,
            nG: DD => {
              aE("enableDayNight", DD)
            }
          }
        },
        kE = "Enter" !== LD,
        TE = (DD, ED) => {
          const aD = (0, ND.fb)(DD);
          DE("name", aD), aD === DD || ED || (fD.current.value = aD)
        },
        vE = (0, rD.jsx)(MD.i, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== LD,
          children: (0, rD.jsx)(TD.c, {
            domRef: fD,
            onValueChange: (DD, ED) => {
              TE(DD, (0, jD.b)(ED.nativeEvent))
            },
            onCompositionEnd: () => {
              TE(fD.current.value, !1)
            },
            maxLength: ND.E,
            defaultValue: gD.baseOptions.name
          })
        });
      return (0, rD.jsxs)("div", {
        className: nD()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === LD,
          AdvancedMode: YD
        }),
        children: [(0, rD.jsx)(QD.e, {
          children: XD(lD ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === LD && (0, rD.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, rD.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, rD.jsx)(tD.e, {
              name: "check"
            }), (0, rD.jsx)(WD.c, {})]
          }), (0, rD.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, rD.jsx)(SD.m, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, bD.j)("worldCreation"), oD((0, VD.e)(BD, gD.baseOptions.name))
              },
              children: XD("homePage:joinLobbyName", {
                lobbyName: gD.baseOptions.name
              })
            })
          })]
        }), (0, rD.jsx)(HD.d, {
          locked: kE,
          children: (0, rD.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!YD && vE, YD && (0, rD.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, rD.jsx)("div", {
                className: "SectionTitle",
                children: XD("customLobby:generalOptions")
              }), (0, rD.jsxs)(cD.c, {
                level: 2,
                className: "SectionBody",
                children: [vE, (0, rD.jsx)(MD.i, {
                  label: "customLobby:visibility",
                  circleInfoText: XD("customLobby:visibilityDescription"),
                  disabled: "Enter" !== LD,
                  children: (0, rD.jsx)(sD.c, {
                    options: mD.s.map((DD => ({
                      value: DD,
                      label: mD.g[DD]
                    }))),
                    value: gD.baseOptions.visibility,
                    onChange: DD => {
                      DE("visibility", DD.value)
                    }
                  })
                })]
              })]
            }), lD && (0, rD.jsx)(KD.c, {
              value: gD.worldOptions.defaultGamemode,
              onChange: DD => {
                aE("defaultGamemode", DD)
              },
              showAll: YD,
              disabled: kE
            }), (lD || !(0, wD.L)(hD) && hD > 0) && (0, rD.jsx)(KD.f, {
              mapTypes: lD ? mD.H : mD.q,
              value: gD.mapOptions.mapType,
              onChange: DD => {
                const ED = {
                  mapType: DD
                };
                "customSchematic" !== DD && (ED.schematicIdList = []), cE(ED)
              },
              showAll: YD,
              disabled: kE,
              children: "customSchematic" === gD.mapOptions.mapType && (0, rD.jsxs)(rD.Fragment, {
                children: [(0, rD.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [lD && XD("customLobby:selectWorldSchematic"), !lD && XD("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: hD
                  })]
                }), (0, rD.jsx)("div", {
                  className: nD()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== LD
                  }),
                  children: (0, rD.jsx)(CD.c, {
                    loading: null === OD,
                    schematics: null !== OD && void 0 !== OD ? OD : [],
                    onSchematicPicked: function(DD) {
                      const ED = gD.mapOptions.schematicIdList;
                      if (ED.includes(DD.schematicId)) cE({
                        schematicIdList: ED.filter((ED => ED !== DD.schematicId))
                      });
                      else {
                        if (hD && gD.mapOptions.schematicIdList.length >= hD) return;
                        cE({
                          schematicIdList: [...gD.mapOptions.schematicIdList, DD.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: gD.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), YD && (0, rD.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, rD.jsx)("div", {
                className: "SectionTitle",
                children: XD("customLobby:listedOptions")
              }), (0, rD.jsxs)(cD.c, {
                level: 2,
                className: "SectionBody",
                children: [(0, rD.jsx)(MD.i, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== LD,
                  children: (0, rD.jsx)(TD.c, {
                    onValueChange: (DD, ED) => {
                      EE("description", DD)
                    },
                    maxLength: 100,
                    defaultValue: gD.listedOptions.description
                  })
                }), (0, rD.jsx)(MD.i, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== LD,
                  children: (0, rD.jsx)(cD.c, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, rD.jsx)("input", {
                      type: "color",
                      value: gD.listedOptions.color,
                      onChange: DD => {
                        EE("color", DD.target.value)
                      }
                    })
                  })
                }), (0, rD.jsx)(MD.i, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== LD,
                  children: (0, rD.jsx)(TD.c, {
                    onValueChange: (DD, ED) => {
                      EE("emojis", DD)
                    },
                    maxLength: 6,
                    defaultValue: gD.listedOptions.emojis
                  })
                })]
              })]
            }), YD && lD && (0, rD.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, rD.jsx)("div", {
                className: "SectionTitle",
                children: XD("customLobby:advancedOptions")
              }), (0, rD.jsxs)(cD.c, {
                level: 2,
                className: "SectionBody",
                children: [(0, rD.jsx)(MD.i, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== LD,
                  children: (0, rD.jsx)(TD.c, {
                    onValueChange: (DD, ED) => {
                      aE("worldGenSeed", DD)
                    },
                    maxLength: ND.E
                  })
                }), (0, rD.jsx)(MD.i, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== LD,
                  children: (0, rD.jsx)(MD.e, {
                    checked: gD.worldOptions.disableProtectors,
                    setChecked: DD => {
                      aE("disableProtectors", DD)
                    }
                  })
                }), (0, rD.jsx)(MD.i, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== LD,
                  children: (0, rD.jsx)(MD.e, {
                    checked: gD.worldOptions.disableTribeCreation,
                    setChecked: DD => {
                      aE("disableTribeCreation", DD)
                    }
                  })
                }), (0, rD.jsx)(MD.i, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== LD,
                  children: (0, rD.jsx)("input", {
                    type: "number",
                    max: PD.E,
                    value: null !== (vD = gD.worldOptions.voidDeathHeight) && void 0 !== vD ? vD : "",
                    onChange: DD => {
                      const ED = parseInt(DD.target.value);
                      aE("voidDeathHeight", isNaN(ED) ? null : ED)
                    }
                  })
                }), (0, rD.jsx)(MD.i, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== LD,
                  children: (0, rD.jsx)(MD.e, {
                    checked: gD.worldOptions.disableLobbySpawn,
                    setChecked: DD => {
                      aE("disableLobbySpawn", DD)
                    }
                  })
                }), (0, rD.jsx)(MD.i, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== LD,
                  children: (0, rD.jsx)("input", {
                    type: "number",
                    min: PD.I,
                    max: PD.F,
                    value: null !== (qD = gD.worldOptions.worldBorder) && void 0 !== qD ? qD : "",
                    onChange: DD => {
                      const ED = parseInt(DD.target.value);
                      aE("worldBorder", isNaN(ED) ? null : ED)
                    }
                  })
                }), (0, rD.jsx)(MD.i, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== LD,
                  children: (0, rD.jsx)(MD.e, {
                    checked: gD.worldOptions.disableMobs,
                    setChecked: DD => {
                      aE("disableMobs", DD)
                    }
                  })
                }), (0, rD.jsx)(MD.i, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== LD,
                  children: (0, rD.jsx)(MD.e, {
                    checked: !0 === gD.worldOptions.disableReplays,
                    setChecked: DD => {
                      aE("disableReplays", DD)
                    }
                  })
                })]
              })]
            }), lD && (0, rD.jsx)(GD.c, {
              callbacks: mE,
              disabled: "Enter" !== LD,
              advancedMode: YD
            })]
          })
        }), (0, rD.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, rD.jsx)(SD.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== LD,
            onClick: () => {
              !async function() {
                if ("Enter" === LD) {
                  xD("Loading"), zD("");
                  try {
                    await yD.b.createCustomLobby(gD), xD("Success")
                  } catch (DD) {
                    zD(DD.message), console.error(DD.message), xD("Enter")
                  }
                }
              }()
            },
            children: XD("general:create")
          }), lD && (0, rD.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": kE || void 0,
            children: (0, rD.jsx)(MD.i, {
              label: "customLobby:showAdvancedOptions",
              disabled: kE,
              onLabelClick: () => {
                UD(!YD)
              },
              children: (0, rD.jsx)(MD.e, {
                checked: YD,
                setChecked: UD
              })
            })
          }), iD && (0, rD.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: iD
          })]
        })]
      })
    }
  },
  39703: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => nD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(2371),
      vD = aD(1435);

    function nD(DD) {
      let {
        locked: ED,
        children: aD
      } = DD;
      const cD = (0, kD.useRef)(null),
        nD = (0, TD.j)(cD, "y");
      return (0, vD.jsx)("div", {
        ref: cD,
        className: mD()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: nD.before,
          CreateCustomLobbyBodyMoreBelow: nD.after
        }),
        "data-pad-ignore": ED || void 0,
        children: aD
      })
    }
  },
  39696: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => yD,
      g: () => CD
    });
    var cD = aD(70),
      mD = aD(1870),
      kD = aD(1522),
      TD = aD(2025),
      vD = aD(7207),
      nD = aD(8705),
      sD = aD(1583),
      ID = aD(1642),
      uD = aD(1435);

    function yD(DD) {
      let {
        loading: ED,
        schematics: aD,
        onSchematicPicked: cD,
        selectedSchematicIdList: mD = [],
        disableAutoExport: nD
      } = DD;
      const {
        t: sD
      } = (0, kD.H)();
      return (0, uD.jsxs)("div", {
        className: "SchematicList",
        children: [ED && (0, uD.jsx)(TD.c, {}), !ED && 0 === aD.length && (0, uD.jsx)("div", {
          className: "NoSchematicsText",
          children: sD("worldBuilder:noSavedSchematic")
        }), !ED && aD.map((DD => (0, uD.jsx)(vD.e, {
          source: {
            type: "schematic",
            schematic: DD
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            cD(DD)
          },
          isSelected: mD.includes(DD.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: DD.isAutoExported && nD,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, DD.schematicId)))]
      })
    }

    function SD(DD) {
      let {
        ownedSchematics: ED,
        currentWorldSchematicId: aD,
        onClose: mD
      } = DD;
      const {
        t: TD
      } = (0, kD.H)(), [vD, SD] = (0, cD.useState)(null);
      return (0, uD.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === vD && (0, uD.jsxs)(uD.Fragment, {
          children: [(0, uD.jsx)(ID.e, {
            role: "heading",
            "aria-level": 1,
            children: TD("worldBuilder:schematicList")
          }), (0, uD.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, uD.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: TD("worldBuilder:clickSchematicForOptions")
            }), (0, uD.jsx)(sD.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, uD.jsx)(yD, {
                loading: !1,
                schematics: ED,
                onSchematicPicked: DD => {
                  SD(DD)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== vD && (0, uD.jsx)(nD.g, {
          schematic: vD,
          inSourceWorld: vD.schematicId === aD,
          onSchematicUpdate: DD => {
            SD(DD)
          },
          onClose: () => {
            SD(null), mD()
          }
        })]
      })
    }

    function CD(DD) {
      let {
        ownedSchematics: ED,
        currentWorldSchematicId: aD,
        onClose: cD
      } = DD;
      mD.NotificationProvider.showCustomPopup({
        body: DD => (0, uD.jsx)(SD, {
          ownedSchematics: ED,
          currentWorldSchematicId: aD,
          onClose: DD
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: cD,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8683: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => yD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(1911),
      TD = aD(2025),
      vD = aD(6015),
      nD = aD(806),
      sD = aD(5988),
      ID = aD(7240),
      uD = aD(1435);

    function yD(DD) {
      let {
        game: ED,
        defer: aD = !1
      } = DD;
      const cD = (0, nD.is99NightsCrazyGamesBundle)() ? "large" : "small",
        yD = (0, sD.f)(ED, cD),
        SD = (0, vD.h)(yD, {
          defer: aD
        }),
        CD = void 0 !== SD.blurhash;
      return (0, uD.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [SD.isLoading && !CD && (0, uD.jsx)(TD.c, {
          loaderType: "Secondary"
        }), !SD.failed && (null !== SD.src || CD) && (0, uD.jsx)("div", {
          className: mD()("SchematicImage", ID.m, {
            SchematicImageFadeIn: SD.fadeIn && !CD
          }),
          style: (0, ID.i)(SD),
          children: (0, uD.jsx)(ID.e, {
            image: SD
          })
        }), SD.failed && (0, uD.jsx)("div", {
          className: "SchematicImageError",
          children: (0, uD.jsx)(kD.e, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8800: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => jD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(8762),
      vD = aD(2025),
      nD = aD(1522),
      sD = aD(6824),
      ID = aD(6987),
      uD = aD(1911),
      yD = aD(6827),
      SD = aD(8808),
      CD = aD(8825),
      FD = aD(1435);

    function jD(DD) {
      let {
        folderName: ED,
        onTexturePackUpdated: mD,
        disabled: jD = !1,
        maxFileSizeMb: VD,
        packOwner: eD
      } = DD;
      const {
        t: bD
      } = (0, nD.H)(), [WD, wD] = (0, cD.useState)(!1), [MD, AD] = (0, cD.useState)(null), [PD, ND] = (0, cD.useState)([]), GD = (0, cD.useRef)(null);
      async function tD(DD) {
        wD(!0), ND([]), GD.current = null;
        try {
          const {
            texturePackJson: ED,
            warnings: cD
          } = await (0, sD.l)(DD);
          if ("customGame" === eD && (0, ID.n)(ED)) return void AD(bD(ID.d));
          if (void 0 !== VD) {
            const DD = JSON.stringify(ED).length / 1048576;
            if (DD > VD) return void AD(bD("customTexturePack:packTooBig", {
              size: DD.toFixed(1),
              max: VD
            }))
          }
          AD(null);
          const kD = cD.map((DD => {
            let {
              translationKey: ED,
              params: aD
            } = DD;
            return (0, SD.h)(bD, ED, aD)
          }));
          ND(kD), mD(ED), GD.current = ED,
            function(DD, ED) {
              const cD = DD.modelOverrides;
              cD && aD.e(303).then((() => aD(40327))).then((aD => {
                let {
                  packDisplayName: mD,
                  refusedPackModels: kD,
                  packModelSummary: TD
                } = aD;
                const vD = mD(DD.metaData),
                  nD = TD(vD, kD(vD, cD, !1));
                nD && ED(nD)
              })).catch((DD => {
                console.error("Checking the texture pack's models failed:", DD)
              }))
            }(ED, (DD => {
              GD.current === ED && ND([...kD, DD])
            }))
        } catch (ED) {
          if (ED instanceof yD.d) {
            const DD = "customTexturePack:invalidPack" !== ED.translationKey || (0, CD.h)() ? ED.translationKey : "customTexturePack:invalidPackZip";
            AD((0, SD.h)(bD, DD, ED.params))
          } else console.error("Couldn't read the texture pack", ED), AD(bD("customTexturePack:errorTitle"))
        } finally {
          wD(!1)
        }
      }
      const {
        getRootProps: KD,
        getInputProps: HD,
        isDragActive: QD,
        open: rD
      } = (0, TD.b)({
        onDrop: tD,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: jD
      });
      return (0, FD.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, FD.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [bD("settingsMenu:customTextureWarning"), ".", (0, FD.jsx)("br", {}), bD("settingsMenu:viewDocumentation"), ":", " ", (0, FD.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), MD && (0, FD.jsxs)("div", {
          className: "CustomTextureError",
          children: [bD("general:error"), ": ", MD]
        }), PD.length > 0 && (0, FD.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, FD.jsx)("div", {
            children: bD("customTexturePack:loadedWithSkips")
          }), PD.map((DD => (0, FD.jsx)("div", {
            children: DD
          }, DD)))]
        }), (0, FD.jsxs)("div", {
          ...KD({
            className: kD()("CustomTextureFolderUpload", {
              ActiveDrag: QD,
              Disabled: jD
            })
          }),
          children: [(0, FD.jsx)("input", {
            ...HD({
              webkitdirectory: "true"
            })
          }), WD && (0, FD.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, FD.jsx)(vD.c, {})
          }), !WD && !QD && ED && (0, FD.jsxs)(FD.Fragment, {
            children: [(0, FD.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, FD.jsx)(uD.e, {
                name: "folder-image"
              })
            }), (0, FD.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: ED
            })]
          }), !WD && (QD || !ED) && (0, FD.jsxs)(FD.Fragment, {
            children: [(0, FD.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, FD.jsx)(uD.e, {
                name: "up-from-bracket"
              })
            }), (0, FD.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: bD((0, CD.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !WD && (0, FD.jsx)(CD.e, {
            disabled: jD,
            openFolderPicker: rD,
            onFiles: DD => {
              tD(DD)
            }
          })]
        })]
      })
    }
  },
  8825: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => ID,
      h: () => sD
    });
    var cD = aD(70),
      mD = aD(2012),
      kD = aD(1522),
      TD = aD(104),
      vD = aD(6761),
      nD = aD(1435);

    function sD() {
      return !(0, TD.isMobile)()
    }

    function ID(DD) {
      let {
        disabled: ED,
        openFolderPicker: aD,
        onFiles: TD
      } = DD;
      const {
        t: ID
      } = (0, kD.H)(), uD = (0, cD.useRef)(null);
      return (0, nD.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, nD.jsx)("input", {
          ref: uD,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(DD) {
            const ED = Array.from(DD.target.files);
            DD.target.value = "", TD(ED)
          }
        }), sD() && (0, nD.jsx)(mD.h, {
          disabled: ED,
          onClick: aD,
          children: ID("general:chooseFolder")
        }), (0, nD.jsx)(mD.h, {
          disabled: ED,
          onClick: () => {
            (0, vD.f)(uD.current)
          },
          children: ID("general:chooseZip")
        })]
      })
    }
  },
  8791: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => FD,
      g: () => jD
    });
    var cD = aD(6824),
      mD = aD(3196),
      kD = aD(70),
      TD = aD(1399),
      vD = aD.n(TD),
      nD = aD(1583),
      sD = aD(2025),
      ID = aD(6820),
      uD = aD(1870),
      yD = aD(8800),
      SD = aD(8829),
      CD = aD(1435);

    function FD() {
      var DD;
      const [, ED] = (0, kD.useReducer)((DD => DD + 1), 0);

      function aD(DD) {
        ID.b.setFromJson(DD, "player");
        const aD = ID.b.saveTexturePack(),
          cD = ID.b.toJson();
        aD.then((DD => {
          DD && (0, SD.e)(cD)
        })), ED()
      }
      async function TD(DD) {
        if (ID.b.getId() !== DD.metaData.id) {
          if (ID.b.getId() === mD.q.CUSTOM && ID.b.getFromFolderName()) {
            const DD = uD.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await DD.getResult()) return
          }
          aD(DD)
        }
      }
      const vD = cD.d,
        nD = [vD, ...Object.values(mD.q).filter((DD => DD !== vD))];
      return (0, CD.jsx)(CD.Fragment, {
        children: (0, CD.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, CD.jsx)("div", {
            className: "TexturePackList",
            children: nD.map((DD => (0, CD.jsx)(jD, {
              id: DD,
              isSelected: DD === ID.b.getId(),
              setSelected: TD
            }, DD)))
          }), ID.b.getId() === mD.q.CUSTOM && (0, CD.jsx)(yD.b, {
            folderName: null !== (DD = ID.b.getFromFolderName()) && void 0 !== DD ? DD : null,
            onTexturePackUpdated: function(DD) {
              aD(DD)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function jD(DD) {
      let {
        id: ED,
        isSelected: aD,
        setSelected: TD,
        disabled: ID = !1
      } = DD;
      const [uD, yD] = (0, kD.useState)(!0), [SD, FD] = (0, kD.useState)(""), [jD, VD] = (0, kD.useState)(""), [eD, bD] = (0, kD.useState)(""), WD = (0, kD.useRef)({});
      return (0, kD.useEffect)((() => {
        (0, cD.k)(ED).then((DD => {
          var ED;
          DD && (WD.current = DD, yD(!1), FD(WD.current.metaData.name), VD(WD.current.metaData.author), bD(null !== (ED = WD.current.metaData.previewImage) && void 0 !== ED ? ED : ""))
        })).catch((DD => {
          console.warn(`Failed to fetch texture pack ${ED}`, DD)
        }))
      }), [ED]), (0, CD.jsxs)(nD.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": ID || void 0,
        className: vD()("TexturePack", {
          Selected: aD,
          Custom: ED === mD.q.CUSTOM,
          Disabled: ID
        }),
        onClick: () => {
          uD || ID || TD(WD.current)
        },
        children: [(0, CD.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: eD ? `url(${eD})` : void 0
          }
        }), uD && (0, CD.jsx)("div", {
          className: "TexturePackName",
          children: (0, CD.jsx)(sD.c, {})
        }), !uD && SD && (0, CD.jsx)("div", {
          className: "TexturePackName",
          children: SD
        }), !uD && jD && (0, CD.jsx)("div", {
          className: "TexturePackAuthor",
          children: jD
        })]
      })
    }
  },
  8808: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => vD,
      f: () => TD,
      h: () => kD
    });
    var cD = aD(8816);
    const mD = [DD => DD.strict ? "strict" : "nonStrict", DD => DD.program];

    function kD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const cD = {};
      for (const mD in aD) cD[mD] = `\0${mD}\0`;
      return DD(ED, cD).replace(/\0(\w+)\0/g, ((DD, ED) => aD[ED]))
    }

    function TD(DD) {
      return null === DD.file ? null : DD.line > 0 ? `${DD.file}:${DD.line}` : DD.file
    }

    function vD(DD) {
      const ED = new Map(DD.map((DD => [nD(DD).join("."), DD])));
      if (0 === ED.size) return [];
      const aD = ID([...ED.values()]);
      return 0 === aD[0].length ? [] : aD
    }

    function nD(DD) {
      return mD.map((ED => ED(DD)))
    }
    const sD = mD.map((DD => new Set(cD.e.map(DD)).size));

    function ID(DD) {
      const ED = mD.map((ED => new Set(DD.map(ED)))),
        aD = ED.reduce(((DD, ED) => DD * ED.size), 1),
        cD = ED.every(((DD, ED) => 1 === DD.size || DD.size === sD[ED]));
      if (aD === DD.length && cD) return [mD.filter(((DD, aD) => 1 === ED[aD].size)).map((ED => ED(DD[0])))];
      let kD = null;
      for (let TD = 0; TD < mD.length; TD++) {
        if (1 === ED[TD].size) continue;
        const aD = uD(DD, mD[TD]).flatMap(ID);
        (null === kD || aD.length < kD.length) && (kD = aD)
      }
      return kD
    }

    function uD(DD, ED) {
      const aD = new Map;
      for (const mD of DD) {
        var cD;
        const DD = ED(mD);
        aD.set(DD, [...null !== (cD = aD.get(DD)) && void 0 !== cD ? cD : [], mD])
      }
      return [...aD.values()]
    }
  },
  39700: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => ID,
      f: () => uD
    });
    var cD = aD(1583),
      mD = (aD(70), aD(1399)),
      kD = aD.n(mD),
      TD = aD(8726),
      vD = aD(442),
      nD = aD(1522),
      sD = aD(1435);

    function ID(DD) {
      let {
        value: ED,
        onChange: aD,
        showAll: mD,
        disabled: ID = !1
      } = DD;
      const {
        t: uD
      } = (0, nD.H)();
      return (0, sD.jsxs)("div", {
        className: kD()("BloxdForm GamemodeForm", {
          BasicOptions: !mD
        }),
        children: [(0, sD.jsx)("div", {
          className: "SectionTitle",
          children: uD("classic:defaultGamemode")
        }), (0, sD.jsx)(cD.c, {
          level: 2,
          className: "SectionBody",
          children: TD.E.map((DD => mD || (0, TD.z)(DD) ? (0, sD.jsx)("button", {
            type: "button",
            className: kD()("WorldGamemode", {
              Selected: ED === DD
            }),
            disabled: ID,
            onClick: () => {
              aD(DD)
            },
            style: {
              "--background-image": `url(${vD.C[DD]})`
            },
            children: vD.B[DD]
          }, DD) : null))
        })]
      })
    }

    function uD(DD) {
      let {
        mapTypes: ED,
        value: aD,
        onChange: mD,
        showAll: ID,
        disabled: uD = !1,
        children: yD
      } = DD;
      const {
        t: SD
      } = (0, nD.H)();
      return (0, sD.jsxs)("div", {
        className: kD()("BloxdForm MapTypeForm", {
          BasicOptions: !ID
        }),
        children: [(0, sD.jsx)("div", {
          className: "SectionTitle",
          children: SD("customLobby:mapType")
        }), (0, sD.jsx)(cD.c, {
          level: 2,
          className: "SectionBody",
          children: ED.map((DD => ID || (0, TD.A)(DD) ? (0, sD.jsx)("button", {
            type: "button",
            className: kD()("MapType", {
              Selected: aD === DD
            }),
            disabled: uD,
            onClick: () => {
              mD(DD)
            },
            style: {
              "--background-image": `url(${vD.l[DD]})`
            },
            children: vD.k[DD]
          }, DD) : null))
        }), yD]
      })
    }
  },
  8816: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD.j,
      e: () => mD,
      i: () => cD.t
    });
    var cD = aD(8818);
    const mD = [!1, !0].flatMap((DD => ["terrain", "liquid", "model", "sky"].map((ED => ({
      strict: DD,
      program: ED
    })))))
  },
  8836: (DD, ED, aD) => {
    function cD(DD, ED) {
      return TD(DD, ED)
    }

    function mD(DD, ED) {
      return TD(kD(DD), kD(ED))
    }

    function kD(DD) {
      var ED, aD, cD, mD, kD;
      return {
        textureOverrides: null !== (ED = DD.textureOverrides) && void 0 !== ED ? ED : {},
        modelOverrides: null !== (aD = DD.modelOverrides) && void 0 !== aD ? aD : {},
        skyBoxes: null !== (cD = DD.skyBoxes) && void 0 !== cD ? cD : {},
        customCss: null !== (mD = DD.customCss) && void 0 !== mD ? mD : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (kD = DD.animations) && void 0 !== kD ? kD : {}
      }
    }

    function TD(DD, ED) {
      if (DD === ED) return !0;
      if ("object" !== typeof DD || "object" !== typeof ED || null === DD || null === ED || Array.isArray(DD) !== Array.isArray(ED)) return !1;
      const aD = DD,
        cD = ED,
        mD = Object.keys(aD);
      return mD.length === Object.keys(cD).length && mD.every((DD => Object.prototype.hasOwnProperty.call(cD, DD) && TD(aD[DD], cD[DD])))
    }
    aD.d(ED, {
      e: () => mD,
      h: () => cD
    })
  },
  8829: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => TD,
      i: () => vD
    });
    var cD = aD(3196),
      mD = aD(8836);
    let kD = null;

    function TD(DD) {
      kD = {
        pack: DD.metaData.id === cD.d ? null : DD
      }
    }

    function vD(DD) {
      return !(null === kD || !(0, mD.h)(kD.pack, DD)) && (kD = null, !0)
    }
  },
  8726: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => FD,
      D: () => kD,
      E: () => vD,
      H: () => sD,
      c: () => TD,
      g: () => mD,
      j: () => uD,
      m: () => yD,
      p: () => jD,
      q: () => nD,
      s: () => cD,
      v: () => SD,
      z: () => CD
    });
    const cD = ["public", "unlisted", "private"],
      mD = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kD = 20,
      TD = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vD = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      nD = ["default", "customSchematic"],
      sD = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      ID = ["survival", "peaceful", "creative"],
      uD = ["default", "flat", "twoDimensions", "skyGrid"],
      yD = ["dayNight", "fallDamage", "survivalGuns"],
      SD = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function CD(DD) {
      return ID.includes(DD)
    }

    function FD(DD) {
      return uD.includes(DD)
    }
    const jD = ["global", "perLobby", "none"]
  },
  39693: () => {},
  8818: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => ID,
      D: () => yD,
      d: () => vD,
      f: () => TD,
      j: () => cD,
      n: () => FD,
      p: () => uD,
      t: () => mD,
      w: () => kD,
      y: () => sD
    });
    const cD = 5;

    function mD(DD) {
      return DD === cD
    }

    function kD(DD) {
      return [...DD.features]
    }
    const TD = 262144,
      vD = 256,
      nD = 256;

    function sD(DD) {
      if ("object" !== typeof DD || null === DD || Array.isArray(DD)) return "The pack has no files.";
      const ED = [];
      for (const [aD, cD] of Object.entries(DD)) {
        if ("string" !== typeof cD) return `${aD} isn't text.`;
        ED.push({
          path: aD,
          source: cD
        })
      }
      return ED.sort(((DD, ED) => uD(DD.path, ED.path))),
        function(DD) {
          if (0 === DD.length) return "The pack has no .wgsl files.";
          if (DD.length > vD) return `The pack has more than ${vD} .wgsl files.`;
          const ED = new Set;
          for (const {
              path: aD
            }
            of DD) {
            const DD = SD(aD);
            if (null !== DD) return DD;
            if (ED.has(aD)) return `The pack has two files at ${aD}.`;
            ED.add(aD)
          }
          return yD(DD) > TD ? `The pack's .wgsl files are over ${TD/1024} KB in total.` : null
        }(ED) ?? ED
    }

    function ID(DD) {
      const ED = {};
      for (const aD of DD) ED[aD.path] = aD.source;
      return ED
    }

    function uD(DD, ED) {
      return DD < ED ? -1 : DD > ED ? 1 : 0
    }

    function yD(DD) {
      const ED = new TextEncoder;
      let aD = 0;
      for (const {
          source: cD
        }
        of DD) aD += ED.encode(cD).byteLength;
      return aD
    }

    function SD(DD) {
      if (!DD.toLowerCase().endsWith(".wgsl")) return `${DD} isn't a .wgsl file.`;
      if (DD.length > nD) return `A file path is over ${nD} characters.`;
      if (DD.includes("\\") || /[\u0000-\u001f]/.test(DD)) return `${DD} isn't a valid file path.`;
      return DD.split("/").some((DD => "" === DD || "." === DD || ".." === DD)) ? `${DD} isn't a valid file path.` : null
    }
    const CD = /^(.*)\[rot\[([1-4])$/;

    function FD(DD, ED) {
      let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const cD = new Map;
      ED.forEach(((DD, ED) => {
        let {
          numAnimStates: aD,
          animStartIdx: mD
        } = DD;
        for (let kD = 1; kD < aD; kD++) cD.set(mD + kD - 1, ED)
      }));
      const mD = Object.entries(DD),
        kD = new Map;
      for (const [FD, jD] of mD) {
        const DD = CD.exec(FD);
        "1" === DD?.[2] && kD.set(DD[1], jD + 1)
      }
      const TD = DD => {
          const ED = CD.exec(DD);
          return ED && kD.has(ED[1]) ? {
            root: ED[1],
            rotation: Number(ED[2]) - 1
          } : null
        },
        vD = new Set(mD.map((DD => {
          let [ED] = DD;
          return TD(ED)?.root ?? ED
        }))),
        nD = (DD, aD) => {
          const cD = DD.replace(/_?0$/, "");
          return (ED[aD]?.numAnimStates ?? 0) > 1 && !vD.has(cD) ? cD : DD
        },
        sD = new Map;
      for (const [CD, FD] of mD) sD.set(FD, nD(TD(CD)?.root ?? CD, FD));
      const ID = mD.reduce(((DD, ED) => {
          let [, aD] = ED;
          return Math.max(DD, aD + 1)
        }), 0),
        uD = Array.from({
          length: ID
        }, ((DD, ED) => ({
          id: ED + 1,
          rotation: 0
        }))),
        yD = new Map,
        SD = new Map;
      for (const [CD, FD] of mD) {
        const DD = TD(CD),
          ED = cD.get(FD);
        if (void 0 !== ED) {
          const aD = sD.get(ED);
          SD.set(CD, {
            name: CD,
            texture: aD,
            kind: "frame"
          }), DD && !SD.has(DD.root) && SD.set(DD.root, {
            name: DD.root,
            texture: aD,
            kind: "frame"
          });
          continue
        }
        const aD = sD.get(FD),
          mD = DD?.root ?? CD;
        if (aD !== mD && SD.set(mD, {
            name: mD,
            texture: aD,
            kind: "frame"
          }), DD) {
          const ED = kD.get(DD.root);
          uD[FD] = {
            id: ED,
            rotation: DD.rotation
          }, yD.set(aD, ED), SD.set(CD, {
            name: CD,
            texture: aD,
            kind: "rotation"
          })
        } else yD.set(aD, FD + 1)
      }
      for (const CD of yD.keys()) SD.delete(CD);
      for (const [CD, FD] of aD) {
        const DD = yD.get(FD);
        void 0 === DD || yD.has(CD) || (yD.set(CD, DD), SD.delete(CD))
      }
      return {
        named: [...yD].sort(((DD, ED) => {
          let [aD] = DD, [cD] = ED;
          return aD < cD ? -1 : aD > cD ? 1 : 0
        })).map((DD => {
          let [ED, aD] = DD;
          return {
            name: ED,
            id: aD
          }
        })),
        aliases: [...SD.values()],
        layers: uD
      }
    }
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);