export const id = 146;
export const ids = [146, 151];
export const modules = {
  8720: (mm, xm, Qm) => {
    var am = Qm(8728);

    function Xm() {}

    function Om() {}
    Om.resetWarningCache = Xm, mm.exports = function() {
      function mm(mm, xm, Qm, Xm, Om, nm) {
        if (nm !== am) {
          var gm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw gm.name = "Invariant Violation", gm
        }
      }

      function xm() {
        return mm
      }
      mm.isRequired = mm;
      var Qm = {
        array: mm,
        bigint: mm,
        bool: mm,
        func: mm,
        number: mm,
        object: mm,
        string: mm,
        symbol: mm,
        any: mm,
        arrayOf: xm,
        element: mm,
        elementType: mm,
        instanceOf: xm,
        node: mm,
        objectOf: xm,
        oneOf: xm,
        oneOfType: xm,
        shape: xm,
        exact: xm,
        checkPropTypes: Om,
        resetWarningCache: Xm
      };
      return Qm.PropTypes = Qm, Qm
    }
  },
  8714: (mm, xm, Qm) => {
    mm.exports = Qm(8720)()
  },
  8728: mm => {
    mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  39362: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      CreateCustomLobby: () => hm
    });
    var am = Qm(1523),
      Xm = (Qm(39370), Qm(8682)),
      Om = Qm(54),
      nm = Qm(2307),
      gm = Qm(1349),
      Ym = Qm.n(gm),
      cm = Qm(6111),
      Km = Qm(1397),
      ym = Qm(1485),
      em = Qm(3216),
      Fm = Qm(1934),
      bm = Qm(39372),
      Vm = Qm(1469),
      Dm = Qm(1564),
      um = Qm(104),
      Pm = Qm(2007),
      tm = Qm(16),
      Jm = Qm(1940),
      Am = Qm(447),
      Zm = Qm(8670),
      km = Qm(110),
      om = Qm(729),
      Sm = Qm(715),
      Tm = Qm(8677),
      rm = Qm(1835),
      dm = Qm(39377),
      sm = Qm(39381),
      Gm = Qm(1577),
      fm = Qm(1375);

    function hm(mm) {
      var xm, Qm, gm, hm;
      let {
        gameNameWithVariation: Um,
        close: Nm,
        initialDefaultGamemode: wm
      } = mm;
      const {
        t: Im
      } = (0, Vm.A)(), Em = (0, Pm.useNavigatePreserveSearch)(), [Bm, pm] = (0, Om.useState)("Enter"), [lm, Mm] = (0, Om.useState)(""), im = Om.useRef(null), Wm = null === (xm = km.c[Um]) || void 0 === xm ? void 0 : xm.showWorldsInsteadOfCustomLobbies, jm = Wm ? 1 : null === (Qm = km.c[Um]) || void 0 === Qm ? void 0 : Qm.customLobbyCustomSchematicLimit, [qm, zm] = (0, Om.useState)(!Wm);
      wm || (wm = "classic_creative" === Um || "classic_creativeFlat" === Um ? "creative" : "classic" === Um ? "peaceful" : "survival");
      const Lm = {
        baseOptions: {
          gameNameWithVariation: Wm ? "classic" : Um,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Um ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      Wm && (Lm.worldOptions = {
        defaultGamemode: wm,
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
      const [Cm, Rm] = (0, Om.useState)(Lm), [Hm, mx] = (0, Om.useState)(null);

      function xx(mm, xm) {
        Rm({
          ...Cm,
          baseOptions: {
            ...Cm.baseOptions,
            [mm]: xm
          }
        })
      }

      function Qx(mm, xm) {
        Rm({
          ...Cm,
          listedOptions: {
            ...Cm.listedOptions,
            [mm]: xm
          }
        })
      }

      function ax(mm, xm) {
        Rm({
          ...Cm,
          worldOptions: {
            ...Cm.worldOptions,
            [mm]: xm
          }
        })
      }

      function Xx(mm) {
        Rm({
          ...Cm,
          mapOptions: {
            ...Cm.mapOptions,
            ...mm
          }
        })
      }(0, Om.useEffect)((() => {
        em.b.getNewStarterName().then((mm => {
          Rm((xm => "" !== xm.baseOptions.name ? xm : {
            ...xm,
            baseOptions: {
              ...xm.baseOptions,
              name: mm
            }
          }))
        })).catch((mm => {
          console.error("Error getting new starter name:", mm)
        }))
      }), []), (0, Om.useEffect)((() => {
        "customSchematic" === Cm.mapOptions.mapType && null === Hm && (0, Km.postJsonWithMetricsCookiesAndJsonResponse)(`${ym.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((mm => {
          mx(mm)
        }))
      }), [Cm.mapOptions.mapType, Hm]);
      const Ox = {
          tpRequests: {
            isEnabled: () => !Cm.worldOptions.disableTpRequests,
            kS: mm => {
              ax("disableTpRequests", !mm)
            }
          },
          spawnProtection: {
            isEnabled: () => Cm.worldOptions.spawnProtection,
            kS: mm => {
              ax("spawnProtection", mm)
            }
          },
          spawnReset: {
            isEnabled: () => Cm.worldOptions.enableSpawnReset,
            kS: mm => {
              ax("enableSpawnReset", mm)
            }
          },
          smpMarketplace: {
            isEnabled: () => Cm.worldOptions.enableSmpMarketplace,
            kS: mm => {
              ax("enableSmpMarketplace", mm)
            }
          },
          survivalGuns: {
            isEnabled: () => Cm.worldOptions.enableSurvivalGuns,
            kS: mm => {
              ax("enableSurvivalGuns", mm)
            }
          },
          fallDamage: {
            isEnabled: () => !Cm.worldOptions.disableFallDamage,
            kS: mm => {
              ax("disableFallDamage", !mm)
            }
          },
          dayNight: {
            isEnabled: () => Cm.worldOptions.enableDayNight,
            kS: mm => {
              ax("enableDayNight", mm)
            }
          }
        },
        nx = "Enter" !== Bm,
        gx = (mm, xm) => {
          const Qm = (0, Sm.ab)(mm);
          xx("name", Qm), Qm === mm || xm || (im.current.value = Qm)
        },
        Yx = (0, fm.jsx)(Zm.c, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== Bm,
          children: (0, fm.jsx)(nm.b, {
            domRef: im,
            onValueChange: (mm, xm) => {
              gx(mm, (0, Dm.b)(xm.nativeEvent))
            },
            onCompositionEnd: () => {
              gx(im.current.value, !1)
            },
            maxLength: Sm.D,
            defaultValue: Cm.baseOptions.name
          })
        });
      return (0, fm.jsxs)("div", {
        className: Ym()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === Bm,
          AdvancedMode: qm
        }),
        children: [(0, fm.jsx)(Gm.c, {
          children: Im(Wm ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === Bm && (0, fm.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, fm.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, fm.jsx)(rm.d, {
              name: "check"
            }), (0, fm.jsx)(Jm.d, {})]
          }), (0, fm.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, fm.jsx)(Fm.l, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, tm.o)("worldCreation"), Em((0, um.d)(Um, Cm.baseOptions.name))
              },
              children: Im("homePage:joinLobbyName", {
                lobbyName: Cm.baseOptions.name
              })
            })
          })]
        }), (0, fm.jsx)(sm.c, {
          locked: nx,
          children: (0, fm.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!qm && Yx, qm && (0, fm.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, fm.jsx)("div", {
                className: "SectionTitle",
                children: Im("customLobby:generalOptions")
              }), (0, fm.jsxs)(am.e, {
                level: 2,
                className: "SectionBody",
                children: [Yx, (0, fm.jsx)(Zm.c, {
                  label: "customLobby:visibility",
                  circleInfoText: Im("customLobby:visibilityDescription"),
                  disabled: "Enter" !== Bm,
                  children: (0, fm.jsx)(cm.c, {
                    options: Xm.t.map((mm => ({
                      value: mm,
                      label: Xm.f[mm]
                    }))),
                    value: Cm.baseOptions.visibility,
                    onChange: mm => {
                      xx("visibility", mm.value)
                    }
                  })
                })]
              })]
            }), Wm && (0, fm.jsx)(dm.b, {
              value: Cm.worldOptions.defaultGamemode,
              onChange: mm => {
                ax("defaultGamemode", mm)
              },
              showAll: qm,
              disabled: nx
            }), (Wm || !(0, Am.F)(jm) && jm > 0) && (0, fm.jsx)(dm.e, {
              mapTypes: Wm ? Xm.L : Xm.s,
              value: Cm.mapOptions.mapType,
              onChange: mm => {
                const xm = {
                  mapType: mm
                };
                "customSchematic" !== mm && (xm.schematicIdList = []), Xx(xm)
              },
              showAll: qm,
              disabled: nx,
              children: "customSchematic" === Cm.mapOptions.mapType && (0, fm.jsxs)(fm.Fragment, {
                children: [(0, fm.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [Wm && Im("customLobby:selectWorldSchematic"), !Wm && Im("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: jm
                  })]
                }), (0, fm.jsx)("div", {
                  className: Ym()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== Bm
                  }),
                  children: (0, fm.jsx)(bm.e, {
                    loading: null === Hm,
                    schematics: null !== Hm && void 0 !== Hm ? Hm : [],
                    onSchematicPicked: function(mm) {
                      const xm = Cm.mapOptions.schematicIdList;
                      if (xm.includes(mm.schematicId)) Xx({
                        schematicIdList: xm.filter((xm => xm !== mm.schematicId))
                      });
                      else {
                        if (jm && Cm.mapOptions.schematicIdList.length >= jm) return;
                        Xx({
                          schematicIdList: [...Cm.mapOptions.schematicIdList, mm.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Cm.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), qm && (0, fm.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, fm.jsx)("div", {
                className: "SectionTitle",
                children: Im("customLobby:listedOptions")
              }), (0, fm.jsxs)(am.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, fm.jsx)(Zm.c, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== Bm,
                  children: (0, fm.jsx)(nm.b, {
                    onValueChange: (mm, xm) => {
                      Qx("description", mm)
                    },
                    maxLength: 100,
                    defaultValue: Cm.listedOptions.description
                  })
                }), (0, fm.jsx)(Zm.c, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== Bm,
                  children: (0, fm.jsx)(am.e, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, fm.jsx)("input", {
                      type: "color",
                      value: Cm.listedOptions.color,
                      onChange: mm => {
                        Qx("color", mm.target.value)
                      }
                    })
                  })
                }), (0, fm.jsx)(Zm.c, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== Bm,
                  children: (0, fm.jsx)(nm.b, {
                    onValueChange: (mm, xm) => {
                      Qx("emojis", mm)
                    },
                    maxLength: 6,
                    defaultValue: Cm.listedOptions.emojis
                  })
                })]
              })]
            }), qm && Wm && (0, fm.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, fm.jsx)("div", {
                className: "SectionTitle",
                children: Im("customLobby:advancedOptions")
              }), (0, fm.jsxs)(am.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, fm.jsx)(Zm.c, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== Bm,
                  children: (0, fm.jsx)(nm.b, {
                    onValueChange: (mm, xm) => {
                      ax("worldGenSeed", mm)
                    },
                    maxLength: Sm.D
                  })
                }), (0, fm.jsx)(Zm.c, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== Bm,
                  children: (0, fm.jsx)(Zm.b, {
                    checked: Cm.worldOptions.disableProtectors,
                    setChecked: mm => {
                      ax("disableProtectors", mm)
                    }
                  })
                }), (0, fm.jsx)(Zm.c, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== Bm,
                  children: (0, fm.jsx)(Zm.b, {
                    checked: Cm.worldOptions.disableTribeCreation,
                    setChecked: mm => {
                      ax("disableTribeCreation", mm)
                    }
                  })
                }), (0, fm.jsx)(Zm.c, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== Bm,
                  children: (0, fm.jsx)("input", {
                    type: "number",
                    max: om.C,
                    value: null !== (gm = Cm.worldOptions.voidDeathHeight) && void 0 !== gm ? gm : "",
                    onChange: mm => {
                      const xm = parseInt(mm.target.value);
                      ax("voidDeathHeight", isNaN(xm) ? null : xm)
                    }
                  })
                }), (0, fm.jsx)(Zm.c, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== Bm,
                  children: (0, fm.jsx)(Zm.b, {
                    checked: Cm.worldOptions.disableLobbySpawn,
                    setChecked: mm => {
                      ax("disableLobbySpawn", mm)
                    }
                  })
                }), (0, fm.jsx)(Zm.c, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== Bm,
                  children: (0, fm.jsx)("input", {
                    type: "number",
                    min: om.H,
                    max: om.E,
                    value: null !== (hm = Cm.worldOptions.worldBorder) && void 0 !== hm ? hm : "",
                    onChange: mm => {
                      const xm = parseInt(mm.target.value);
                      ax("worldBorder", isNaN(xm) ? null : xm)
                    }
                  })
                }), (0, fm.jsx)(Zm.c, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== Bm,
                  children: (0, fm.jsx)(Zm.b, {
                    checked: Cm.worldOptions.disableMobs,
                    setChecked: mm => {
                      ax("disableMobs", mm)
                    }
                  })
                }), (0, fm.jsx)(Zm.c, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== Bm,
                  children: (0, fm.jsx)(Zm.b, {
                    checked: !0 === Cm.worldOptions.disableReplays,
                    setChecked: mm => {
                      ax("disableReplays", mm)
                    }
                  })
                })]
              })]
            }), Wm && (0, fm.jsx)(Tm.e, {
              callbacks: Ox,
              disabled: "Enter" !== Bm,
              advancedMode: qm
            })]
          })
        }), (0, fm.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, fm.jsx)(Fm.l, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== Bm,
            onClick: () => {
              !async function() {
                if ("Enter" === Bm) {
                  pm("Loading"), Mm("");
                  try {
                    await em.b.createCustomLobby(Cm), pm("Success")
                  } catch (mm) {
                    Mm(mm.message), console.error(mm.message), pm("Enter")
                  }
                }
              }()
            },
            children: Im("general:create")
          }), Wm && (0, fm.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": nx || void 0,
            children: (0, fm.jsx)(Zm.c, {
              label: "customLobby:showAdvancedOptions",
              disabled: nx,
              onLabelClick: () => {
                zm(!qm)
              },
              children: (0, fm.jsx)(Zm.b, {
                checked: qm,
                setChecked: zm
              })
            })
          }), lm && (0, fm.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: lm
          })]
        })]
      })
    }
  },
  39381: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Ym
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(2325),
      gm = Qm(1375);

    function Ym(mm) {
      let {
        locked: xm,
        children: Qm
      } = mm;
      const am = (0, Om.useRef)(null),
        Ym = (0, nm.i)(am, "y");
      return (0, gm.jsx)("div", {
        ref: am,
        className: Xm()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Ym.before,
          CreateCustomLobbyBodyMoreBelow: Ym.after
        }),
        "data-pad-ignore": xm || void 0,
        children: Qm
      })
    }
  },
  39372: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => em,
      i: () => bm
    });
    var am = Qm(54),
      Xm = Qm(1805),
      Om = Qm(1469),
      nm = Qm(1949),
      gm = Qm(7145),
      Ym = Qm(8655),
      cm = Qm(1523),
      Km = Qm(1577),
      ym = Qm(1375);

    function em(mm) {
      let {
        loading: xm,
        schematics: Qm,
        onSchematicPicked: am,
        selectedSchematicIdList: Xm = [],
        disableAutoExport: Ym
      } = mm;
      const {
        t: cm
      } = (0, Om.A)();
      return (0, ym.jsxs)("div", {
        className: "SchematicList",
        children: [xm && (0, ym.jsx)(nm.c, {}), !xm && 0 === Qm.length && (0, ym.jsx)("div", {
          className: "NoSchematicsText",
          children: cm("worldBuilder:noSavedSchematic")
        }), !xm && Qm.map((mm => (0, ym.jsx)(gm.f, {
          source: {
            type: "schematic",
            schematic: mm
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            am(mm)
          },
          isSelected: Xm.includes(mm.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: mm.isAutoExported && Ym,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, mm.schematicId)))]
      })
    }

    function Fm(mm) {
      let {
        ownedSchematics: xm,
        currentWorldSchematicId: Qm,
        onClose: Xm
      } = mm;
      const {
        t: nm
      } = (0, Om.A)(), [gm, Fm] = (0, am.useState)(null);
      return (0, ym.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === gm && (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsx)(Km.c, {
            role: "heading",
            "aria-level": 1,
            children: nm("worldBuilder:schematicList")
          }), (0, ym.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, ym.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: nm("worldBuilder:clickSchematicForOptions")
            }), (0, ym.jsx)(cm.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, ym.jsx)(em, {
                loading: !1,
                schematics: xm,
                onSchematicPicked: mm => {
                  Fm(mm)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== gm && (0, ym.jsx)(Ym.g, {
          schematic: gm,
          inSourceWorld: gm.schematicId === Qm,
          onSchematicUpdate: mm => {
            Fm(mm)
          },
          onClose: () => {
            Fm(null), Xm()
          }
        })]
      })
    }

    function bm(mm) {
      let {
        ownedSchematics: xm,
        currentWorldSchematicId: Qm,
        onClose: am
      } = mm;
      Xm.NotificationProvider.showCustomPopup({
        body: mm => (0, ym.jsx)(Fm, {
          ownedSchematics: xm,
          currentWorldSchematicId: Qm,
          onClose: mm
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: am,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8632: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => em
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(1835),
      nm = Qm(1949),
      gm = Qm(6055),
      Ym = Qm(822),
      cm = Qm(6025),
      Km = Qm(7164),
      ym = Qm(1375);

    function em(mm) {
      let {
        game: xm,
        defer: Qm = !1
      } = mm;
      const am = (0, Ym.is99NightsCrazyGamesBundle)() ? "large" : "small",
        em = (0, cm.f)(xm, am),
        Fm = (0, gm.c)(em, {
          defer: Qm
        }),
        bm = void 0 !== Fm.blurhash;
      return (0, ym.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Fm.isLoading && !bm && (0, ym.jsx)(nm.c, {
          loaderType: "Secondary"
        }), !Fm.failed && (null !== Fm.src || bm) && (0, ym.jsx)("div", {
          className: Xm()("SchematicImage", Km.j, {
            SchematicImageFadeIn: Fm.fadeIn && !bm
          }),
          style: (0, Km.g)(Fm),
          children: (0, ym.jsx)(Km.c, {
            image: Fm
          })
        }), Fm.failed && (0, ym.jsx)("div", {
          className: "SchematicImageError",
          children: (0, ym.jsx)(Om.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8744: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Dm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(8710),
      gm = Qm(1949),
      Ym = Qm(1469),
      cm = Qm(6807),
      Km = Qm(6967),
      ym = Qm(1835),
      em = Qm(6811),
      Fm = Qm(8750),
      bm = Qm(8767),
      Vm = Qm(1375);

    function Dm(mm) {
      let {
        folderName: xm,
        onTexturePackUpdated: Xm,
        disabled: Dm = !1,
        maxFileSizeMb: um,
        packOwner: Pm
      } = mm;
      const {
        t: tm
      } = (0, Ym.A)(), [Jm, Am] = (0, am.useState)(!1), [Zm, km] = (0, am.useState)(null), [om, Sm] = (0, am.useState)([]), Tm = (0, am.useRef)(null);
      async function rm(mm) {
        Am(!0), Sm([]), Tm.current = null;
        try {
          const {
            texturePackJson: xm,
            warnings: am
          } = await (0, cm.o)(mm);
          if ("customGame" === Pm && (0, Km.l)(xm)) return void km(tm(Km.c));
          if (void 0 !== um) {
            const mm = JSON.stringify(xm).length / 1048576;
            if (mm > um) return void km(tm("customTexturePack:packTooBig", {
              size: mm.toFixed(1),
              max: um
            }))
          }
          km(null);
          const Om = am.map((mm => {
            let {
              translationKey: xm,
              params: Qm
            } = mm;
            return (0, Fm.i)(tm, xm, Qm)
          }));
          Sm(Om), Xm(xm), Tm.current = xm,
            function(mm, xm) {
              const am = mm.modelOverrides;
              am && Qm.e(303).then((() => Qm(39997))).then((Qm => {
                let {
                  packDisplayName: Xm,
                  refusedPackModels: Om,
                  packModelSummary: nm
                } = Qm;
                const gm = Xm(mm.metaData),
                  Ym = nm(gm, Om(gm, am, !1));
                Ym && xm(Ym)
              })).catch((mm => {
                console.error("Checking the texture pack's models failed:", mm)
              }))
            }(xm, (mm => {
              Tm.current === xm && Sm([...Om, mm])
            }))
        } catch (xm) {
          if (xm instanceof em.c) {
            const mm = "customTexturePack:invalidPack" !== xm.translationKey || (0, bm.f)() ? xm.translationKey : "customTexturePack:invalidPackZip";
            km((0, Fm.i)(tm, mm, xm.params))
          } else console.error("Couldn't read the texture pack", xm), km(tm("customTexturePack:errorTitle"))
        } finally {
          Am(!1)
        }
      }
      const {
        getRootProps: dm,
        getInputProps: sm,
        isDragActive: Gm,
        open: fm
      } = (0, nm.c)({
        onDrop: rm,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: Dm
      });
      return (0, Vm.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Vm.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [tm("settingsMenu:customTextureWarning"), ".", (0, Vm.jsx)("br", {}), tm("settingsMenu:viewDocumentation"), ":", " ", (0, Vm.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Zm && (0, Vm.jsxs)("div", {
          className: "CustomTextureError",
          children: [tm("general:error"), ": ", Zm]
        }), om.length > 0 && (0, Vm.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Vm.jsx)("div", {
            children: tm("customTexturePack:loadedWithSkips")
          }), om.map((mm => (0, Vm.jsx)("div", {
            children: mm
          }, mm)))]
        }), (0, Vm.jsxs)("div", {
          ...dm({
            className: Om()("CustomTextureFolderUpload", {
              ActiveDrag: Gm,
              Disabled: Dm
            })
          }),
          children: [(0, Vm.jsx)("input", {
            ...sm({
              webkitdirectory: "true"
            })
          }), Jm && (0, Vm.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Vm.jsx)(gm.c, {})
          }), !Jm && !Gm && xm && (0, Vm.jsxs)(Vm.Fragment, {
            children: [(0, Vm.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Vm.jsx)(ym.d, {
                name: "folder-image"
              })
            }), (0, Vm.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: xm
            })]
          }), !Jm && (Gm || !xm) && (0, Vm.jsxs)(Vm.Fragment, {
            children: [(0, Vm.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Vm.jsx)(ym.d, {
                name: "up-from-bracket"
              })
            }), (0, Vm.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: tm((0, bm.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Jm && (0, Vm.jsx)(bm.c, {
            disabled: Dm,
            openFolderPicker: fm,
            onFiles: mm => {
              rm(mm)
            }
          })]
        })]
      })
    }
  },
  8767: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Km,
      f: () => cm
    });
    var am = Qm(54),
      Xm = Qm(1934),
      Om = Qm(1469),
      nm = Qm(89),
      gm = Qm(6744),
      Ym = Qm(1375);

    function cm() {
      return !(0, nm.isMobile)()
    }

    function Km(mm) {
      let {
        disabled: xm,
        openFolderPicker: Qm,
        onFiles: nm
      } = mm;
      const {
        t: Km
      } = (0, Om.A)(), ym = (0, am.useRef)(null);
      return (0, Ym.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Ym.jsx)("input", {
          ref: ym,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(mm) {
            const xm = Array.from(mm.target.files);
            mm.target.value = "", nm(xm)
          }
        }), cm() && (0, Ym.jsx)(Xm.f, {
          disabled: xm,
          onClick: Qm,
          children: Km("general:chooseFolder")
        }), (0, Ym.jsx)(Xm.f, {
          disabled: xm,
          onClick: () => {
            (0, gm.i)(ym.current)
          },
          children: Km("general:chooseZip")
        })]
      })
    }
  },
  8736: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Vm,
      f: () => Dm
    });
    var am = Qm(6807),
      Xm = Qm(3154),
      Om = Qm(54),
      nm = Qm(1349),
      gm = Qm.n(nm),
      Ym = Qm(1523),
      cm = Qm(1949),
      Km = Qm(6803),
      ym = Qm(1805),
      em = Qm(8744),
      Fm = Qm(8774),
      bm = Qm(1375);

    function Vm() {
      var mm;
      const [, xm] = (0, Om.useReducer)((mm => mm + 1), 0);

      function Qm(mm) {
        Km.b.setFromJson(mm, "player");
        const Qm = Km.b.saveTexturePack(),
          am = Km.b.toJson();
        Qm.then((mm => {
          mm && (0, Fm.b)(am)
        })), xm()
      }
      async function nm(mm) {
        if (Km.b.getId() !== mm.metaData.id) {
          if (Km.b.getId() === Xm.r.CUSTOM && Km.b.getFromFolderName()) {
            const mm = ym.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await mm.getResult()) return
          }
          Qm(mm)
        }
      }
      const gm = am.e,
        Ym = [gm, ...Object.values(Xm.r).filter((mm => mm !== gm))];
      return (0, bm.jsx)(bm.Fragment, {
        children: (0, bm.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, bm.jsx)("div", {
            className: "TexturePackList",
            children: Ym.map((mm => (0, bm.jsx)(Dm, {
              id: mm,
              isSelected: mm === Km.b.getId(),
              setSelected: nm
            }, mm)))
          }), Km.b.getId() === Xm.r.CUSTOM && (0, bm.jsx)(em.c, {
            folderName: null !== (mm = Km.b.getFromFolderName()) && void 0 !== mm ? mm : null,
            onTexturePackUpdated: function(mm) {
              Qm(mm)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function Dm(mm) {
      let {
        id: xm,
        isSelected: Qm,
        setSelected: nm,
        disabled: Km = !1
      } = mm;
      const [ym, em] = (0, Om.useState)(!0), [Fm, Vm] = (0, Om.useState)(""), [Dm, um] = (0, Om.useState)(""), [Pm, tm] = (0, Om.useState)(""), Jm = (0, Om.useRef)({});
      return (0, Om.useEffect)((() => {
        (0, am.n)(xm).then((mm => {
          var xm;
          mm && (Jm.current = mm, em(!1), Vm(Jm.current.metaData.name), um(Jm.current.metaData.author), tm(null !== (xm = Jm.current.metaData.previewImage) && void 0 !== xm ? xm : ""))
        })).catch((mm => {
          console.warn(`Failed to fetch texture pack ${xm}`, mm)
        }))
      }), [xm]), (0, bm.jsxs)(Ym.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Km || void 0,
        className: gm()("TexturePack", {
          Selected: Qm,
          Custom: xm === Xm.r.CUSTOM,
          Disabled: Km
        }),
        onClick: () => {
          ym || Km || nm(Jm.current)
        },
        children: [(0, bm.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Pm ? `url(${Pm})` : void 0
          }
        }), ym && (0, bm.jsx)("div", {
          className: "TexturePackName",
          children: (0, bm.jsx)(cm.c, {})
        }), !ym && Fm && (0, bm.jsx)("div", {
          className: "TexturePackName",
          children: Fm
        }), !ym && Dm && (0, bm.jsx)("div", {
          className: "TexturePackAuthor",
          children: Dm
        })]
      })
    }
  },
  8750: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => gm,
      f: () => nm,
      i: () => Om
    });
    var am = Qm(8753);
    const Xm = [mm => mm.strict ? "strict" : "nonStrict", mm => mm.program];

    function Om(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const am = {};
      for (const Xm in Qm) am[Xm] = `\0${Xm}\0`;
      return mm(xm, am).replace(/\0(\w+)\0/g, ((mm, xm) => Qm[xm]))
    }

    function nm(mm) {
      return null === mm.file ? null : mm.line > 0 ? `${mm.file}:${mm.line}` : mm.file
    }

    function gm(mm) {
      const xm = new Map(mm.map((mm => [Ym(mm).join("."), mm])));
      if (0 === xm.size) return [];
      const Qm = Km([...xm.values()]);
      return 0 === Qm[0].length ? [] : Qm
    }

    function Ym(mm) {
      return Xm.map((xm => xm(mm)))
    }
    const cm = Xm.map((mm => new Set(am.f.map(mm)).size));

    function Km(mm) {
      const xm = Xm.map((xm => new Set(mm.map(xm)))),
        Qm = xm.reduce(((mm, xm) => mm * xm.size), 1),
        am = xm.every(((mm, xm) => 1 === mm.size || mm.size === cm[xm]));
      if (Qm === mm.length && am) return [Xm.filter(((mm, Qm) => 1 === xm[Qm].size)).map((xm => xm(mm[0])))];
      let Om = null;
      for (let nm = 0; nm < Xm.length; nm++) {
        if (1 === xm[nm].size) continue;
        const Qm = ym(mm, Xm[nm]).flatMap(Km);
        (null === Om || Qm.length < Om.length) && (Om = Qm)
      }
      return Om
    }

    function ym(mm, xm) {
      const Qm = new Map;
      for (const Xm of mm) {
        var am;
        const mm = xm(Xm);
        Qm.set(mm, [...null !== (am = Qm.get(mm)) && void 0 !== am ? am : [], Xm])
      }
      return [...Qm.values()]
    }
  },
  39377: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Km,
      e: () => ym
    });
    var am = Qm(1523),
      Xm = (Qm(54), Qm(1349)),
      Om = Qm.n(Xm),
      nm = Qm(8682),
      gm = Qm(454),
      Ym = Qm(1469),
      cm = Qm(1375);

    function Km(mm) {
      let {
        value: xm,
        onChange: Qm,
        showAll: Xm,
        disabled: Km = !1
      } = mm;
      const {
        t: ym
      } = (0, Ym.A)();
      return (0, cm.jsxs)("div", {
        className: Om()("BloxdForm GamemodeForm", {
          BasicOptions: !Xm
        }),
        children: [(0, cm.jsx)("div", {
          className: "SectionTitle",
          children: ym("classic:defaultGamemode")
        }), (0, cm.jsx)(am.e, {
          level: 2,
          className: "SectionBody",
          children: nm.H.map((mm => Xm || (0, nm.y)(mm) ? (0, cm.jsx)("button", {
            type: "button",
            className: Om()("WorldGamemode", {
              Selected: xm === mm
            }),
            disabled: Km,
            onClick: () => {
              Qm(mm)
            },
            style: {
              "--background-image": `url(${gm.E[mm]})`
            },
            children: gm.B[mm]
          }, mm) : null))
        })]
      })
    }

    function ym(mm) {
      let {
        mapTypes: xm,
        value: Qm,
        onChange: Xm,
        showAll: Km,
        disabled: ym = !1,
        children: em
      } = mm;
      const {
        t: Fm
      } = (0, Ym.A)();
      return (0, cm.jsxs)("div", {
        className: Om()("BloxdForm MapTypeForm", {
          BasicOptions: !Km
        }),
        children: [(0, cm.jsx)("div", {
          className: "SectionTitle",
          children: Fm("customLobby:mapType")
        }), (0, cm.jsx)(am.e, {
          level: 2,
          className: "SectionBody",
          children: xm.map((mm => Km || (0, nm.C)(mm) ? (0, cm.jsx)("button", {
            type: "button",
            className: Om()("MapType", {
              Selected: Qm === mm
            }),
            disabled: ym,
            onClick: () => {
              Xm(mm)
            },
            style: {
              "--background-image": `url(${gm.n[mm]})`
            },
            children: gm.l[mm]
          }, mm) : null))
        }), em]
      })
    }
  },
  8753: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am.j,
      f: () => Xm,
      j: () => am.o
    });
    var am = Qm(8762);
    const Xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((xm => ({
      strict: mm,
      program: xm
    })))))
  },
  8780: (mm, xm, Qm) => {
    function am(mm, xm) {
      return nm(mm, xm)
    }

    function Xm(mm, xm) {
      return nm(Om(mm), Om(xm))
    }

    function Om(mm) {
      var xm, Qm, am, Xm, Om;
      return {
        textureOverrides: null !== (xm = mm.textureOverrides) && void 0 !== xm ? xm : {},
        modelOverrides: null !== (Qm = mm.modelOverrides) && void 0 !== Qm ? Qm : {},
        skyBoxes: null !== (am = mm.skyBoxes) && void 0 !== am ? am : {},
        customCss: null !== (Xm = mm.customCss) && void 0 !== Xm ? Xm : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Om = mm.animations) && void 0 !== Om ? Om : {}
      }
    }

    function nm(mm, xm) {
      if (mm === xm) return !0;
      if ("object" !== typeof mm || "object" !== typeof xm || null === mm || null === xm || Array.isArray(mm) !== Array.isArray(xm)) return !1;
      const Qm = mm,
        am = xm,
        Xm = Object.keys(Qm);
      return Xm.length === Object.keys(am).length && Xm.every((mm => Object.prototype.hasOwnProperty.call(am, mm) && nm(Qm[mm], am[mm])))
    }
    Qm.d(xm, {
      e: () => Xm,
      g: () => am
    })
  },
  8774: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      e: () => gm
    });
    var am = Qm(3154),
      Xm = Qm(8780);
    let Om = null;

    function nm(mm) {
      Om = {
        pack: mm.metaData.id === am.e ? null : mm
      }
    }

    function gm(mm) {
      return !(null === Om || !(0, Xm.g)(Om.pack, mm)) && (Om = null, !0)
    }
  },
  8682: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => Vm,
      E: () => Om,
      H: () => gm,
      L: () => cm,
      e: () => nm,
      f: () => Xm,
      j: () => ym,
      m: () => em,
      q: () => Dm,
      s: () => Ym,
      t: () => am,
      x: () => Fm,
      y: () => bm
    });
    const am = ["public", "unlisted", "private"],
      Xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Om = 20,
      nm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      gm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ym = ["default", "customSchematic"],
      cm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Km = ["survival", "peaceful", "creative"],
      ym = ["default", "flat", "twoDimensions", "skyGrid"],
      em = ["dayNight", "fallDamage", "survivalGuns"],
      Fm = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function bm(mm) {
      return Km.includes(mm)
    }

    function Vm(mm) {
      return ym.includes(mm)
    }
    const Dm = ["global", "perLobby", "none"]
  },
  39370: () => {},
  8762: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      h: () => nm,
      j: () => am,
      l: () => Vm,
      n: () => ym,
      o: () => Xm,
      q: () => Om,
      r: () => cm,
      v: () => Km,
      x: () => em
    });
    const am = 5;

    function Xm(mm) {
      return mm === am
    }

    function Om(mm) {
      return [...mm.features]
    }
    const nm = 262144,
      gm = 256,
      Ym = 256;

    function cm(mm) {
      if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
      const xm = [];
      for (const [Qm, am] of Object.entries(mm)) {
        if ("string" !== typeof am) return `${Qm} isn't text.`;
        xm.push({
          path: Qm,
          source: am
        })
      }
      return xm.sort(((mm, xm) => ym(mm.path, xm.path))),
        function(mm) {
          if (0 === mm.length) return "The pack has no .wgsl files.";
          if (mm.length > gm) return `The pack has more than ${gm} .wgsl files.`;
          const xm = new Set;
          for (const {
              path: Qm
            }
            of mm) {
            const mm = Fm(Qm);
            if (null !== mm) return mm;
            if (xm.has(Qm)) return `The pack has two files at ${Qm}.`;
            xm.add(Qm)
          }
          return em(mm) > nm ? `The pack's .wgsl files are over ${nm/1024} KB in total.` : null
        }(xm) ?? xm
    }

    function Km(mm) {
      const xm = {};
      for (const Qm of mm) xm[Qm.path] = Qm.source;
      return xm
    }

    function ym(mm, xm) {
      return mm < xm ? -1 : mm > xm ? 1 : 0
    }

    function em(mm) {
      const xm = new TextEncoder;
      let Qm = 0;
      for (const {
          source: am
        }
        of mm) Qm += xm.encode(am).byteLength;
      return Qm
    }

    function Fm(mm) {
      if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
      if (mm.length > Ym) return `A file path is over ${Ym} characters.`;
      if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
      return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
    }
    const bm = /^(.*)\[rot\[([1-4])$/;

    function Vm(mm, xm) {
      let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const am = new Map;
      xm.forEach(((mm, xm) => {
        let {
          numAnimStates: Qm,
          animStartIdx: Xm
        } = mm;
        for (let Om = 1; Om < Qm; Om++) am.set(Xm + Om - 1, xm)
      }));
      const Xm = Object.entries(mm),
        Om = new Map;
      for (const [Vm, Dm] of Xm) {
        const mm = bm.exec(Vm);
        "1" === mm?.[2] && Om.set(mm[1], Dm + 1)
      }
      const nm = mm => {
          const xm = bm.exec(mm);
          return xm && Om.has(xm[1]) ? {
            root: xm[1],
            rotation: Number(xm[2]) - 1
          } : null
        },
        gm = new Set(Xm.map((mm => {
          let [xm] = mm;
          return nm(xm)?.root ?? xm
        }))),
        Ym = (mm, Qm) => {
          const am = mm.replace(/_?0$/, "");
          return (xm[Qm]?.numAnimStates ?? 0) > 1 && !gm.has(am) ? am : mm
        },
        cm = new Map;
      for (const [bm, Vm] of Xm) cm.set(Vm, Ym(nm(bm)?.root ?? bm, Vm));
      const Km = Xm.reduce(((mm, xm) => {
          let [, Qm] = xm;
          return Math.max(mm, Qm + 1)
        }), 0),
        ym = Array.from({
          length: Km
        }, ((mm, xm) => ({
          id: xm + 1,
          rotation: 0
        }))),
        em = new Map,
        Fm = new Map;
      for (const [bm, Vm] of Xm) {
        const mm = nm(bm),
          xm = am.get(Vm);
        if (void 0 !== xm) {
          const Qm = cm.get(xm);
          Fm.set(bm, {
            name: bm,
            texture: Qm,
            kind: "frame"
          }), mm && !Fm.has(mm.root) && Fm.set(mm.root, {
            name: mm.root,
            texture: Qm,
            kind: "frame"
          });
          continue
        }
        const Qm = cm.get(Vm),
          Xm = mm?.root ?? bm;
        if (Qm !== Xm && Fm.set(Xm, {
            name: Xm,
            texture: Qm,
            kind: "frame"
          }), mm) {
          const xm = Om.get(mm.root);
          ym[Vm] = {
            id: xm,
            rotation: mm.rotation
          }, em.set(Qm, xm), Fm.set(bm, {
            name: bm,
            texture: Qm,
            kind: "rotation"
          })
        } else em.set(Qm, Vm + 1)
      }
      for (const bm of em.keys()) Fm.delete(bm);
      for (const [bm, Vm] of Qm) {
        const mm = em.get(Vm);
        void 0 === mm || em.has(bm) || (em.set(bm, mm), Fm.delete(bm))
      }
      return {
        named: [...em].sort(((mm, xm) => {
          let [Qm] = mm, [am] = xm;
          return Qm < am ? -1 : Qm > am ? 1 : 0
        })).map((mm => {
          let [xm, Qm] = mm;
          return {
            name: xm,
            id: Qm
          }
        })),
        aliases: [...Fm.values()],
        layers: ym
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);