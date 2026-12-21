export const id = 141;
export const ids = [141];
export const modules = {
  8052: (EE, mE, XE) => {
    var uE = XE(8061);

    function OE() {}

    function pE() {}
    pE.resetWarningCache = OE, EE.exports = function() {
      function EE(EE, mE, XE, OE, pE, lE) {
        if (lE !== uE) {
          var UE = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw UE.name = "Invariant Violation", UE
        }
      }

      function mE() {
        return EE
      }
      EE.isRequired = EE;
      var XE = {
        array: EE,
        bigint: EE,
        bool: EE,
        func: EE,
        number: EE,
        object: EE,
        string: EE,
        symbol: EE,
        any: EE,
        arrayOf: mE,
        element: EE,
        elementType: EE,
        instanceOf: mE,
        node: EE,
        objectOf: mE,
        oneOf: mE,
        oneOfType: mE,
        shape: mE,
        exact: mE,
        checkPropTypes: pE,
        resetWarningCache: OE
      };
      return XE.PropTypes = XE, XE
    }
  },
  8044: (EE, mE, XE) => {
    EE.exports = XE(8052)()
  },
  8061: EE => {
    EE.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  38300: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      CreateCustomLobby: () => RE
    });
    var uE = XE(1607),
      OE = (XE(38304), XE(7094)),
      pE = XE(86),
      lE = XE(2306),
      UE = XE(1392),
      DE = XE.n(UE),
      qE = XE(5262),
      CE = XE(1448),
      IE = XE(1547),
      cE = XE(3071),
      LE = XE(1991),
      ME = XE(38306),
      eE = XE(1530),
      AE = XE(146),
      PE = XE(2050),
      oE = XE(25),
      JE = XE(1993),
      TE = XE(756),
      yE = XE(8001),
      bE = XE(148),
      HE = XE(787),
      hE = XE(441),
      jE = XE(8009),
      zE = XE(1897),
      QE = XE(38315),
      SE = XE(38320),
      iE = XE(1640),
      sE = XE(1412);

    function RE(EE) {
      var mE, XE, UE, RE;
      let {
        gameNameWithVariation: BE,
        close: fE,
        initialDefaultGamemode: KE
      } = EE;
      const {
        t: gE
      } = (0, eE.F)(), WE = (0, PE.useNavigatePreserveSearch)(), [xE, NE] = (0, pE.useState)("Enter"), [FE, wE] = (0, pE.useState)(""), GE = pE.useRef(null), vE = null === (mE = bE.c[BE]) || void 0 === mE ? void 0 : mE.showWorldsInsteadOfCustomLobbies, nE = vE ? 1 : null === (XE = bE.c[BE]) || void 0 === XE ? void 0 : XE.customLobbyCustomSchematicLimit, [VE, YE] = (0, pE.useState)(!vE);
      KE || (KE = "classic_creative" === BE || "classic_creativeFlat" === BE ? "creative" : "classic" === BE ? "peaceful" : "survival");
      const kE = {
        baseOptions: {
          gameNameWithVariation: vE ? "classic" : BE,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === BE ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      vE && (kE.worldOptions = {
        defaultGamemode: KE,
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
      const [rE, ZE] = (0, pE.useState)(kE), [dE, aE] = (0, pE.useState)(null);

      function tE(EE, mE) {
        ZE({
          ...rE,
          baseOptions: {
            ...rE.baseOptions,
            [EE]: mE
          }
        })
      }

      function Em(EE, mE) {
        ZE({
          ...rE,
          listedOptions: {
            ...rE.listedOptions,
            [EE]: mE
          }
        })
      }

      function mm(EE, mE) {
        ZE({
          ...rE,
          worldOptions: {
            ...rE.worldOptions,
            [EE]: mE
          }
        })
      }

      function Xm(EE) {
        ZE({
          ...rE,
          mapOptions: {
            ...rE.mapOptions,
            ...EE
          }
        })
      }(0, pE.useEffect)((() => {
        cE.e.getNewStarterName().then((EE => {
          ZE((mE => "" !== mE.baseOptions.name ? mE : {
            ...mE,
            baseOptions: {
              ...mE.baseOptions,
              name: EE
            }
          }))
        })).catch((EE => {
          console.error("Error getting new starter name:", EE)
        }))
      }), []), (0, pE.useEffect)((() => {
        "customSchematic" === rE.mapOptions.mapType && null === dE && (0, CE.postJsonWithMetricsCookiesAndJsonResponse)(`${IE.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((EE => {
          aE(EE)
        }))
      }), [rE.mapOptions.mapType, dE]);
      const um = {
          tpRequests: {
            isEnabled: () => !rE.worldOptions.disableTpRequests,
            kR: EE => {
              mm("disableTpRequests", !EE)
            }
          },
          spawnProtection: {
            isEnabled: () => rE.worldOptions.spawnProtection,
            kR: EE => {
              mm("spawnProtection", EE)
            }
          },
          spawnReset: {
            isEnabled: () => rE.worldOptions.enableSpawnReset,
            kR: EE => {
              mm("enableSpawnReset", EE)
            }
          },
          smpMarketplace: {
            isEnabled: () => rE.worldOptions.enableSmpMarketplace,
            kR: EE => {
              mm("enableSmpMarketplace", EE)
            }
          },
          survivalGuns: {
            isEnabled: () => rE.worldOptions.enableSurvivalGuns,
            kR: EE => {
              mm("enableSurvivalGuns", EE)
            }
          },
          fallDamage: {
            isEnabled: () => !rE.worldOptions.disableFallDamage,
            kR: EE => {
              mm("disableFallDamage", !EE)
            }
          },
          dayNight: {
            isEnabled: () => rE.worldOptions.enableDayNight,
            kR: EE => {
              mm("enableDayNight", EE)
            }
          }
        },
        Om = "Enter" !== xE,
        pm = (0, sE.jsx)(yE.e, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== xE,
          children: (0, sE.jsx)(lE.e, {
            domRef: GE,
            onValueChange: (EE, mE) => {
              const XE = (0, hE.$)(EE);
              tE("name", XE), GE.current.value = XE
            },
            maxLength: hE.B,
            defaultValue: rE.baseOptions.name
          })
        });
      return (0, sE.jsxs)("div", {
        className: DE()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === xE,
          AdvancedMode: VE
        }),
        children: [(0, sE.jsx)(iE.b, {
          children: gE(vE ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === xE && (0, sE.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, sE.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, sE.jsx)(zE.d, {
              name: "check"
            }), (0, sE.jsx)(JE.b, {})]
          }), (0, sE.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, sE.jsx)(LE.o, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, oE.l)("worldCreation"), WE((0, AE.c)(BE, rE.baseOptions.name))
              },
              children: gE("homePage:joinLobbyName", {
                lobbyName: rE.baseOptions.name
              })
            })
          })]
        }), (0, sE.jsx)(SE.c, {
          locked: Om,
          children: (0, sE.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!VE && pm, VE && (0, sE.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, sE.jsx)("div", {
                className: "SectionTitle",
                children: gE("customLobby:generalOptions")
              }), (0, sE.jsxs)(uE.e, {
                level: 2,
                className: "SectionBody",
                children: [pm, (0, sE.jsx)(yE.e, {
                  label: "customLobby:visibility",
                  circleInfoText: gE("customLobby:visibilityDescription"),
                  disabled: "Enter" !== xE,
                  children: (0, sE.jsx)(qE.e, {
                    options: OE.m.map((EE => ({
                      value: EE,
                      label: OE.e[EE]
                    }))),
                    value: rE.baseOptions.visibility,
                    onChange: EE => {
                      tE("visibility", EE.value)
                    }
                  })
                })]
              })]
            }), vE && (0, sE.jsx)(QE.c, {
              value: rE.worldOptions.defaultGamemode,
              onChange: EE => {
                mm("defaultGamemode", EE)
              },
              showAll: VE,
              disabled: Om
            }), (vE || !(0, TE.H)(nE) && nE > 0) && (0, sE.jsx)(QE.e, {
              mapTypes: vE ? OE.E : OE.l,
              value: rE.mapOptions.mapType,
              onChange: EE => {
                const mE = {
                  mapType: EE
                };
                "customSchematic" !== EE && (mE.schematicIdList = []), Xm(mE)
              },
              showAll: VE,
              disabled: Om,
              children: "customSchematic" === rE.mapOptions.mapType && (0, sE.jsxs)(sE.Fragment, {
                children: [(0, sE.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [vE && gE("customLobby:selectWorldSchematic"), !vE && gE("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: nE
                  })]
                }), (0, sE.jsx)("div", {
                  className: DE()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== xE
                  }),
                  children: (0, sE.jsx)(ME.b, {
                    loading: null === dE,
                    schematics: null !== dE && void 0 !== dE ? dE : [],
                    onSchematicPicked: function(EE) {
                      const mE = rE.mapOptions.schematicIdList;
                      if (mE.includes(EE.schematicId)) Xm({
                        schematicIdList: mE.filter((mE => mE !== EE.schematicId))
                      });
                      else {
                        if (nE && rE.mapOptions.schematicIdList.length >= nE) return;
                        Xm({
                          schematicIdList: [...rE.mapOptions.schematicIdList, EE.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: rE.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), VE && (0, sE.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, sE.jsx)("div", {
                className: "SectionTitle",
                children: gE("customLobby:listedOptions")
              }), (0, sE.jsxs)(uE.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, sE.jsx)(yE.e, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== xE,
                  children: (0, sE.jsx)(lE.e, {
                    onValueChange: (EE, mE) => {
                      Em("description", EE)
                    },
                    maxLength: 100,
                    defaultValue: rE.listedOptions.description
                  })
                }), (0, sE.jsx)(yE.e, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== xE,
                  children: (0, sE.jsx)(uE.e, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, sE.jsx)("input", {
                      type: "color",
                      value: rE.listedOptions.color,
                      onChange: EE => {
                        Em("color", EE.target.value)
                      }
                    })
                  })
                }), (0, sE.jsx)(yE.e, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== xE,
                  children: (0, sE.jsx)(lE.e, {
                    onValueChange: (EE, mE) => {
                      Em("emojis", EE)
                    },
                    maxLength: 6,
                    defaultValue: rE.listedOptions.emojis
                  })
                })]
              })]
            }), VE && vE && (0, sE.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, sE.jsx)("div", {
                className: "SectionTitle",
                children: gE("customLobby:advancedOptions")
              }), (0, sE.jsxs)(uE.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, sE.jsx)(yE.e, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== xE,
                  children: (0, sE.jsx)(lE.e, {
                    onValueChange: (EE, mE) => {
                      mm("worldGenSeed", EE)
                    },
                    maxLength: hE.B
                  })
                }), (0, sE.jsx)(yE.e, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== xE,
                  children: (0, sE.jsx)(yE.b, {
                    checked: rE.worldOptions.disableProtectors,
                    setChecked: EE => {
                      mm("disableProtectors", EE)
                    }
                  })
                }), (0, sE.jsx)(yE.e, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== xE,
                  children: (0, sE.jsx)(yE.b, {
                    checked: rE.worldOptions.disableTribeCreation,
                    setChecked: EE => {
                      mm("disableTribeCreation", EE)
                    }
                  })
                }), (0, sE.jsx)(yE.e, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== xE,
                  children: (0, sE.jsx)("input", {
                    type: "number",
                    max: HE.L,
                    value: null !== (UE = rE.worldOptions.voidDeathHeight) && void 0 !== UE ? UE : "",
                    onChange: EE => {
                      const mE = parseInt(EE.target.value);
                      mm("voidDeathHeight", isNaN(mE) ? null : mE)
                    }
                  })
                }), (0, sE.jsx)(yE.e, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== xE,
                  children: (0, sE.jsx)(yE.b, {
                    checked: rE.worldOptions.disableLobbySpawn,
                    setChecked: EE => {
                      mm("disableLobbySpawn", EE)
                    }
                  })
                }), (0, sE.jsx)(yE.e, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== xE,
                  children: (0, sE.jsx)("input", {
                    type: "number",
                    min: HE.Q,
                    max: HE.N,
                    value: null !== (RE = rE.worldOptions.worldBorder) && void 0 !== RE ? RE : "",
                    onChange: EE => {
                      const mE = parseInt(EE.target.value);
                      mm("worldBorder", isNaN(mE) ? null : mE)
                    }
                  })
                }), (0, sE.jsx)(yE.e, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== xE,
                  children: (0, sE.jsx)(yE.b, {
                    checked: rE.worldOptions.disableMobs,
                    setChecked: EE => {
                      mm("disableMobs", EE)
                    }
                  })
                }), (0, sE.jsx)(yE.e, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== xE,
                  children: (0, sE.jsx)(yE.b, {
                    checked: !0 === rE.worldOptions.disableReplays,
                    setChecked: EE => {
                      mm("disableReplays", EE)
                    }
                  })
                })]
              })]
            }), vE && (0, sE.jsx)(jE.b, {
              callbacks: um,
              disabled: "Enter" !== xE,
              advancedMode: VE
            })]
          })
        }), (0, sE.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, sE.jsx)(LE.o, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== xE,
            onClick: () => {
              !async function() {
                if ("Enter" === xE) {
                  NE("Loading"), wE("");
                  try {
                    await cE.e.createCustomLobby(rE), NE("Success")
                  } catch (EE) {
                    wE(EE.message), console.error(EE.message), NE("Enter")
                  }
                }
              }()
            },
            children: gE("general:create")
          }), vE && (0, sE.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": Om || void 0,
            children: (0, sE.jsx)(yE.e, {
              label: "customLobby:showAdvancedOptions",
              disabled: Om,
              onLabelClick: () => {
                YE(!VE)
              },
              children: (0, sE.jsx)(yE.b, {
                checked: VE,
                setChecked: YE
              })
            })
          }), FE && (0, sE.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: FE
          })]
        })]
      })
    }
  },
  38320: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => DE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(86),
      lE = XE(7071),
      UE = XE(1412);

    function DE(EE) {
      let {
        locked: mE,
        children: XE
      } = EE;
      const uE = (0, pE.useRef)(null),
        DE = (0, lE.g)(uE, "y");
      return (0, UE.jsx)("div", {
        ref: uE,
        className: OE()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: DE.before,
          CreateCustomLobbyBodyMoreBelow: DE.after
        }),
        "data-pad-ignore": mE || void 0,
        children: XE
      })
    }
  },
  38306: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => cE,
      d: () => ME
    });
    var uE = XE(86),
      OE = XE(1850),
      pE = XE(1530),
      lE = XE(2001),
      UE = XE(6525),
      DE = XE(7992),
      qE = XE(1607),
      CE = XE(1640),
      IE = XE(1412);

    function cE(EE) {
      let {
        loading: mE,
        schematics: XE,
        onSchematicPicked: uE,
        selectedSchematicIdList: OE = [],
        disableAutoExport: DE
      } = EE;
      const {
        t: qE
      } = (0, pE.F)();
      return (0, IE.jsxs)("div", {
        className: "SchematicList",
        children: [mE && (0, IE.jsx)(lE.b, {}), !mE && 0 === XE.length && (0, IE.jsx)("div", {
          className: "NoSchematicsText",
          children: qE("worldBuilder:noSavedSchematic")
        }), !mE && XE.map((EE => (0, IE.jsx)(UE.f, {
          source: {
            type: "schematic",
            schematic: EE
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            uE(EE)
          },
          isSelected: OE.includes(EE.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: EE.isAutoExported && DE,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, EE.schematicId)))]
      })
    }

    function LE(EE) {
      let {
        ownedSchematics: mE,
        currentWorldSchematicId: XE,
        onClose: OE
      } = EE;
      const {
        t: lE
      } = (0, pE.F)(), [UE, LE] = (0, uE.useState)(null);
      return (0, IE.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === UE && (0, IE.jsxs)(IE.Fragment, {
          children: [(0, IE.jsx)(CE.b, {
            role: "heading",
            "aria-level": 1,
            children: lE("worldBuilder:schematicList")
          }), (0, IE.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, IE.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: lE("worldBuilder:clickSchematicForOptions")
            }), (0, IE.jsx)(qE.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, IE.jsx)(cE, {
                loading: !1,
                schematics: mE,
                onSchematicPicked: EE => {
                  LE(EE)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== UE && (0, IE.jsx)(DE.g, {
          schematic: UE,
          inSourceWorld: UE.schematicId === XE,
          onSchematicUpdate: EE => {
            LE(EE)
          },
          onClose: () => {
            LE(null), OE()
          }
        })]
      })
    }

    function ME(EE) {
      let {
        ownedSchematics: mE,
        currentWorldSchematicId: XE,
        onClose: uE
      } = EE;
      OE.NotificationProvider.showCustomPopup({
        body: EE => (0, IE.jsx)(LE, {
          ownedSchematics: mE,
          currentWorldSchematicId: XE,
          onClose: EE
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: uE,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  7961: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => cE
    });
    var uE = XE(1392),
      OE = XE.n(uE),
      pE = XE(1897),
      lE = XE(2001),
      UE = XE(5207),
      DE = XE(848),
      qE = XE(5154),
      CE = XE(6553),
      IE = XE(1412);

    function cE(EE) {
      let {
        game: mE
      } = EE;
      const XE = (0, DE.is99NightsCrazyGamesBundle)() ? "large" : "small",
        uE = (0, qE.e)(mE, XE),
        cE = (0, UE.g)(uE),
        LE = void 0 !== cE.blurhash;
      return (0, IE.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [cE.isLoading && !LE && (0, IE.jsx)(lE.b, {
          loaderType: "Secondary"
        }), !cE.failed && (null !== cE.src || LE) && (0, IE.jsx)("div", {
          className: OE()("SchematicImage", CE.k, {
            SchematicImageFadeIn: cE.fadeIn && !LE
          }),
          style: (0, CE.g)(cE),
          children: (0, IE.jsx)(CE.d, {
            image: cE
          })
        }), cE.failed && (0, IE.jsx)("div", {
          className: "SchematicImageError",
          children: (0, IE.jsx)(pE.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8082: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => AE
    });
    var uE = XE(86),
      OE = XE(1392),
      pE = XE.n(OE),
      lE = XE(8038),
      UE = XE(2001),
      DE = XE(1530),
      qE = XE(6188),
      CE = XE(6346),
      IE = XE(1897),
      cE = XE(6197),
      LE = XE(8089),
      ME = XE(8091),
      eE = XE(1412);

    function AE(EE) {
      let {
        folderName: mE,
        onTexturePackUpdated: OE,
        disabled: AE = !1,
        maxFileSizeMb: PE,
        packOwner: oE
      } = EE;
      const {
        t: JE
      } = (0, DE.F)(), [TE, yE] = (0, uE.useState)(!1), [bE, HE] = (0, uE.useState)(null), [hE, jE] = (0, uE.useState)(null), zE = (0, uE.useRef)(null);
      async function QE(EE) {
        yE(!0);
        try {
          const mE = await (0, qE.m)(EE);
          if ("customGame" === oE && (0, CE.i)(mE)) return void HE(JE(CE.b));
          if (void 0 !== PE) {
            const EE = JSON.stringify(mE).length / 1048576;
            if (EE > PE) return void HE(JE("customTexturePack:packTooBig", {
              size: EE.toFixed(1),
              max: PE
            }))
          }
          HE(null), jE(null), OE(mE), zE.current = mE,
            function(EE, mE) {
              const uE = EE.modelOverrides;
              uE && XE.e(292).then((() => XE(39104))).then((XE => {
                let {
                  packDisplayName: OE,
                  refusedPackModels: pE,
                  packModelSummary: lE
                } = XE;
                const UE = OE(EE.metaData);
                mE(lE(UE, pE(UE, uE, !1)))
              })).catch((EE => {
                console.error("Checking the texture pack's models failed:", EE)
              }))
            }(mE, (EE => {
              zE.current === mE && jE(EE)
            }))
        } catch (mE) {
          if (mE instanceof cE.e) {
            const EE = "customTexturePack:invalidPack" !== mE.translationKey || (0, ME.h)() ? mE.translationKey : "customTexturePack:invalidPackZip";
            HE((0, LE.h)(JE, EE, mE.params))
          } else console.error("Couldn't read the texture pack", mE), HE(JE("customTexturePack:errorTitle"))
        } finally {
          yE(!1)
        }
      }
      const {
        getRootProps: SE,
        getInputProps: iE,
        isDragActive: sE,
        open: RE
      } = (0, lE.d)({
        onDrop: QE,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: AE
      });
      return (0, eE.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, eE.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [JE("settingsMenu:customTextureWarning"), ".", (0, eE.jsx)("br", {}), JE("settingsMenu:viewDocumentation"), ":", " ", (0, eE.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), bE && (0, eE.jsxs)("div", {
          className: "CustomTextureError",
          children: [JE("general:error"), ": ", bE]
        }), hE && (0, eE.jsx)("div", {
          className: "CustomTextureError",
          children: hE
        }), (0, eE.jsxs)("div", {
          ...SE({
            className: pE()("CustomTextureFolderUpload", {
              ActiveDrag: sE,
              Disabled: AE
            })
          }),
          children: [(0, eE.jsx)("input", {
            ...iE({
              webkitdirectory: "true"
            })
          }), TE && (0, eE.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, eE.jsx)(UE.b, {})
          }), !TE && !sE && mE && (0, eE.jsxs)(eE.Fragment, {
            children: [(0, eE.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, eE.jsx)(IE.d, {
                name: "folder-image"
              })
            }), (0, eE.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: mE
            })]
          }), !TE && (sE || !mE) && (0, eE.jsxs)(eE.Fragment, {
            children: [(0, eE.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, eE.jsx)(IE.d, {
                name: "up-from-bracket"
              })
            }), (0, eE.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: JE((0, ME.h)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !TE && (0, eE.jsx)(ME.d, {
            disabled: AE,
            openFolderPicker: RE,
            onFiles: EE => {
              QE(EE)
            }
          })]
        })]
      })
    }
  },
  8091: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => CE,
      h: () => qE
    });
    var uE = XE(86),
      OE = XE(1991),
      pE = XE(1530),
      lE = XE(129),
      UE = XE(6125),
      DE = XE(1412);

    function qE() {
      return !(0, lE.isMobile)()
    }

    function CE(EE) {
      let {
        disabled: mE,
        openFolderPicker: XE,
        onFiles: lE
      } = EE;
      const {
        t: CE
      } = (0, pE.F)(), IE = (0, uE.useRef)(null);
      return (0, DE.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, DE.jsx)("input", {
          ref: IE,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(EE) {
            const mE = Array.from(EE.target.files);
            EE.target.value = "", lE(mE)
          }
        }), qE() && (0, DE.jsx)(OE.f, {
          disabled: mE,
          onClick: XE,
          children: CE("general:chooseFolder")
        }), (0, DE.jsx)(OE.f, {
          disabled: mE,
          onClick: () => {
            (0, UE.h)(IE.current)
          },
          children: CE("general:chooseZip")
        })]
      })
    }
  },
  8077: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => eE,
      f: () => AE
    });
    var uE = XE(6188),
      OE = XE(3007),
      pE = XE(86),
      lE = XE(1392),
      UE = XE.n(lE),
      DE = XE(1607),
      qE = XE(2001),
      CE = XE(6181),
      IE = XE(1850),
      cE = XE(8082),
      LE = XE(8100),
      ME = XE(1412);

    function eE() {
      var EE;
      const [, mE] = (0, pE.useReducer)((EE => EE + 1), 0);

      function XE(EE) {
        CE.c.setFromJson(EE, "player");
        const XE = CE.c.saveTexturePack(),
          uE = CE.c.toJson();
        XE.then((EE => {
          EE && (0, LE.e)(uE)
        })), mE()
      }
      async function lE(EE) {
        if (CE.c.getId() !== EE.metaData.id) {
          if (CE.c.getId() === OE.q.CUSTOM && CE.c.getFromFolderName()) {
            const EE = IE.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await EE.getResult()) return
          }
          XE(EE)
        }
      }
      const UE = uE.d,
        DE = [UE, ...Object.values(OE.q).filter((EE => EE !== UE))];
      return (0, ME.jsx)(ME.Fragment, {
        children: (0, ME.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, ME.jsx)("div", {
            className: "TexturePackList",
            children: DE.map((EE => (0, ME.jsx)(AE, {
              id: EE,
              isSelected: EE === CE.c.getId(),
              setSelected: lE
            }, EE)))
          }), CE.c.getId() === OE.q.CUSTOM && (0, ME.jsx)(cE.e, {
            folderName: null !== (EE = CE.c.getFromFolderName()) && void 0 !== EE ? EE : null,
            onTexturePackUpdated: function(EE) {
              XE(EE)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function AE(EE) {
      let {
        id: mE,
        isSelected: XE,
        setSelected: lE,
        disabled: CE = !1
      } = EE;
      const [IE, cE] = (0, pE.useState)(!0), [LE, eE] = (0, pE.useState)(""), [AE, PE] = (0, pE.useState)(""), [oE, JE] = (0, pE.useState)(""), TE = (0, pE.useRef)({});
      return (0, pE.useEffect)((() => {
        (0, uE.k)(mE).then((EE => {
          var mE;
          EE && (TE.current = EE, cE(!1), eE(TE.current.metaData.name), PE(TE.current.metaData.author), JE(null !== (mE = TE.current.metaData.previewImage) && void 0 !== mE ? mE : ""))
        })).catch((EE => {
          console.warn(`Failed to fetch texture pack ${mE}`, EE)
        }))
      }), [mE]), (0, ME.jsxs)(DE.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": CE || void 0,
        className: UE()("TexturePack", {
          Selected: XE,
          Custom: mE === OE.q.CUSTOM,
          Disabled: CE
        }),
        onClick: () => {
          IE || CE || lE(TE.current)
        },
        children: [(0, ME.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: oE ? `url(${oE})` : void 0
          }
        }), IE && (0, ME.jsx)("div", {
          className: "TexturePackName",
          children: (0, ME.jsx)(qE.b, {})
        }), !IE && LE && (0, ME.jsx)("div", {
          className: "TexturePackName",
          children: LE
        }), !IE && AE && (0, ME.jsx)("div", {
          className: "TexturePackAuthor",
          children: AE
        })]
      })
    }
  },
  8089: (EE, mE, XE) => {
    XE.d(mE, {
      d: () => UE,
      f: () => lE,
      h: () => pE
    });
    var uE = XE(5766);
    const OE = [EE => EE.strict ? "strict" : "nonStrict", EE => EE.program];

    function pE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const uE = {};
      for (const OE in XE) uE[OE] = `\0${OE}\0`;
      return EE(mE, uE).replace(/\0(\w+)\0/g, ((EE, mE) => XE[mE]))
    }

    function lE(EE) {
      return null === EE.file ? null : EE.line > 0 ? `${EE.file}:${EE.line}` : EE.file
    }

    function UE(EE) {
      const mE = new Map(EE.map((EE => [DE(EE).join("."), EE])));
      if (0 === mE.size) return [];
      const XE = CE([...mE.values()]);
      return 0 === XE[0].length ? [] : XE
    }

    function DE(EE) {
      return OE.map((mE => mE(EE)))
    }
    const qE = OE.map((EE => new Set(uE.e.map(EE)).size));

    function CE(EE) {
      const mE = OE.map((mE => new Set(EE.map(mE)))),
        XE = mE.reduce(((EE, mE) => EE * mE.size), 1),
        uE = mE.every(((EE, mE) => 1 === EE.size || EE.size === qE[mE]));
      if (XE === EE.length && uE) return [OE.filter(((EE, XE) => 1 === mE[XE].size)).map((mE => mE(EE[0])))];
      let pE = null;
      for (let lE = 0; lE < OE.length; lE++) {
        if (1 === mE[lE].size) continue;
        const XE = IE(EE, OE[lE]).flatMap(CE);
        (null === pE || XE.length < pE.length) && (pE = XE)
      }
      return pE
    }

    function IE(EE, mE) {
      const XE = new Map;
      for (const OE of EE) {
        var uE;
        const EE = mE(OE);
        XE.set(EE, [...null !== (uE = XE.get(EE)) && void 0 !== uE ? uE : [], OE])
      }
      return [...XE.values()]
    }
  },
  38315: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => CE,
      e: () => IE
    });
    var uE = XE(1607),
      OE = (XE(86), XE(1392)),
      pE = XE.n(OE),
      lE = XE(7094),
      UE = XE(452),
      DE = XE(1530),
      qE = XE(1412);

    function CE(EE) {
      let {
        value: mE,
        onChange: XE,
        showAll: OE,
        disabled: CE = !1
      } = EE;
      const {
        t: IE
      } = (0, DE.F)();
      return (0, qE.jsxs)("div", {
        className: pE()("BloxdForm GamemodeForm", {
          BasicOptions: !OE
        }),
        children: [(0, qE.jsx)("div", {
          className: "SectionTitle",
          children: IE("classic:defaultGamemode")
        }), (0, qE.jsx)(uE.e, {
          level: 2,
          className: "SectionBody",
          children: lE.A.map((EE => OE || (0, lE.r)(EE) ? (0, qE.jsx)("button", {
            type: "button",
            className: pE()("WorldGamemode", {
              Selected: mE === EE
            }),
            disabled: CE,
            onClick: () => {
              XE(EE)
            },
            style: {
              "--background-image": `url(${UE.B[EE]})`
            },
            children: UE.y[EE]
          }, EE) : null))
        })]
      })
    }

    function IE(EE) {
      let {
        mapTypes: mE,
        value: XE,
        onChange: OE,
        showAll: CE,
        disabled: IE = !1,
        children: cE
      } = EE;
      const {
        t: LE
      } = (0, DE.F)();
      return (0, qE.jsxs)("div", {
        className: pE()("BloxdForm MapTypeForm", {
          BasicOptions: !CE
        }),
        children: [(0, qE.jsx)("div", {
          className: "SectionTitle",
          children: LE("customLobby:mapType")
        }), (0, qE.jsx)(uE.e, {
          level: 2,
          className: "SectionBody",
          children: mE.map((EE => CE || (0, lE.u)(EE) ? (0, qE.jsx)("button", {
            type: "button",
            className: pE()("MapType", {
              Selected: XE === EE
            }),
            disabled: IE,
            onClick: () => {
              OE(EE)
            },
            style: {
              "--background-image": `url(${UE.m[EE]})`
            },
            children: UE.k[EE]
          }, EE) : null))
        }), cE]
      })
    }
  },
  8105: (EE, mE, XE) => {
    function uE(EE, mE) {
      return lE(EE, mE)
    }

    function OE(EE, mE) {
      return lE(pE(EE), pE(mE))
    }

    function pE(EE) {
      var mE, XE, uE, OE, pE;
      return {
        textureOverrides: null !== (mE = EE.textureOverrides) && void 0 !== mE ? mE : {},
        modelOverrides: null !== (XE = EE.modelOverrides) && void 0 !== XE ? XE : {},
        skyBoxes: null !== (uE = EE.skyBoxes) && void 0 !== uE ? uE : {},
        customCss: null !== (OE = EE.customCss) && void 0 !== OE ? OE : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (pE = EE.animations) && void 0 !== pE ? pE : {}
      }
    }

    function lE(EE, mE) {
      if (EE === mE) return !0;
      if ("object" !== typeof EE || "object" !== typeof mE || null === EE || null === mE || Array.isArray(EE) !== Array.isArray(mE)) return !1;
      const XE = EE,
        uE = mE,
        OE = Object.keys(XE);
      return OE.length === Object.keys(uE).length && OE.every((EE => Object.prototype.hasOwnProperty.call(uE, EE) && lE(XE[EE], uE[EE])))
    }
    XE.d(mE, {
      c: () => OE,
      g: () => uE
    })
  },
  8100: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE,
      h: () => UE
    });
    var uE = XE(3007),
      OE = XE(8105);
    let pE = null;

    function lE(EE) {
      pE = {
        pack: EE.metaData.id === uE.e ? null : EE
      }
    }

    function UE(EE) {
      return !(null === pE || !(0, OE.g)(pE.pack, EE)) && (pE = null, !0)
    }
  },
  38304: () => {}
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);