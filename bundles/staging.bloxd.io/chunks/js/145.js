export const id = 145;
export const ids = [145, 150];
export const modules = {
  39672: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      CreateCustomLobby: () => nm
    });
    var dm = Um(1544),
      xm = (Um(39679), Um(8729)),
      Am = Um(50),
      Dm = Um(2317),
      Bm = Um(1319),
      Pm = Um.n(Bm),
      Lm = Um(5958),
      Fm = Um(1385),
      hm = Um(1478),
      bm = Um(3240),
      am = Um(1946),
      km = Um(39687),
      Rm = Um(1471),
      lm = Um(115),
      Im = Um(1997),
      Nm = Um(14),
      sm = Um(1953),
      pm = Um(469),
      Mm = Um(8708),
      Km = Um(121),
      Qm = Um(793),
      qm = Um(780),
      cm = Um(8726),
      Xm = Um(1844),
      tm = Um(39690),
      jm = Um(39694),
      Zm = Um(1585),
      Cm = Um(1361);

    function nm(mm) {
      var Hm, Um, Bm, nm;
      let {
        gameNameWithVariation: om,
        close: zm,
        initialDefaultGamemode: Jm
      } = mm;
      const {
        t: um
      } = (0, Rm.I)(), Tm = (0, Im.useNavigatePreserveSearch)(), [em, Sm] = (0, Am.useState)("Enter"), [rm, gm] = (0, Am.useState)(""), ym = Am.useRef(null), Em = null === (Hm = Km.b[om]) || void 0 === Hm ? void 0 : Hm.showWorldsInsteadOfCustomLobbies, Vm = Em ? 1 : null === (Um = Km.b[om]) || void 0 === Um ? void 0 : Um.customLobbyCustomSchematicLimit, [Wm, Om] = (0, Am.useState)(!Em);
      Jm || (Jm = "classic_creative" === om || "classic_creativeFlat" === om ? "creative" : "classic" === om ? "peaceful" : "survival");
      const fm = {
        baseOptions: {
          gameNameWithVariation: Em ? "classic" : om,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === om ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      Em && (fm.worldOptions = {
        defaultGamemode: Jm,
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
      const [Gm, wm] = (0, Am.useState)(fm), [Ym, im] = (0, Am.useState)(null);

      function mH(mm, Hm) {
        wm({
          ...Gm,
          baseOptions: {
            ...Gm.baseOptions,
            [mm]: Hm
          }
        })
      }

      function HH(mm, Hm) {
        wm({
          ...Gm,
          listedOptions: {
            ...Gm.listedOptions,
            [mm]: Hm
          }
        })
      }

      function UH(mm, Hm) {
        wm({
          ...Gm,
          worldOptions: {
            ...Gm.worldOptions,
            [mm]: Hm
          }
        })
      }

      function dH(mm) {
        wm({
          ...Gm,
          mapOptions: {
            ...Gm.mapOptions,
            ...mm
          }
        })
      }(0, Am.useEffect)((() => {
        bm.c.getNewStarterName().then((mm => {
          wm((Hm => "" !== Hm.baseOptions.name ? Hm : {
            ...Hm,
            baseOptions: {
              ...Hm.baseOptions,
              name: mm
            }
          }))
        })).catch((mm => {
          console.error("Error getting new starter name:", mm)
        }))
      }), []), (0, Am.useEffect)((() => {
        "customSchematic" === Gm.mapOptions.mapType && null === Ym && (0, Fm.postJsonWithMetricsCookiesAndJsonResponse)(`${hm.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((mm => {
          im(mm)
        }))
      }), [Gm.mapOptions.mapType, Ym]);
      const xH = {
          tpRequests: {
            isEnabled: () => !Gm.worldOptions.disableTpRequests,
            Mq: mm => {
              UH("disableTpRequests", !mm)
            }
          },
          spawnProtection: {
            isEnabled: () => Gm.worldOptions.spawnProtection,
            Mq: mm => {
              UH("spawnProtection", mm)
            }
          },
          spawnReset: {
            isEnabled: () => Gm.worldOptions.enableSpawnReset,
            Mq: mm => {
              UH("enableSpawnReset", mm)
            }
          },
          smpMarketplace: {
            isEnabled: () => Gm.worldOptions.enableSmpMarketplace,
            Mq: mm => {
              UH("enableSmpMarketplace", mm)
            }
          },
          survivalGuns: {
            isEnabled: () => Gm.worldOptions.enableSurvivalGuns,
            Mq: mm => {
              UH("enableSurvivalGuns", mm)
            }
          },
          fallDamage: {
            isEnabled: () => !Gm.worldOptions.disableFallDamage,
            Mq: mm => {
              UH("disableFallDamage", !mm)
            }
          },
          dayNight: {
            isEnabled: () => Gm.worldOptions.enableDayNight,
            Mq: mm => {
              UH("enableDayNight", mm)
            }
          }
        },
        AH = "Enter" !== em,
        DH = (0, Cm.jsx)(Mm.f, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== em,
          children: (0, Cm.jsx)(Dm.b, {
            domRef: ym,
            onValueChange: (mm, Hm) => {
              const Um = (0, qm.gb)(mm);
              mH("name", Um), ym.current.value = Um
            },
            maxLength: qm.H,
            defaultValue: Gm.baseOptions.name
          })
        });
      return (0, Cm.jsxs)("div", {
        className: Pm()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === em,
          AdvancedMode: Wm
        }),
        children: [(0, Cm.jsx)(Zm.b, {
          children: um(Em ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === em && (0, Cm.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Cm.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Cm.jsx)(Xm.d, {
              name: "check"
            }), (0, Cm.jsx)(sm.b, {})]
          }), (0, Cm.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Cm.jsx)(am.h, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Nm.j)("worldCreation"), Tm((0, lm.c)(om, Gm.baseOptions.name))
              },
              children: um("homePage:joinLobbyName", {
                lobbyName: Gm.baseOptions.name
              })
            })
          })]
        }), (0, Cm.jsx)(jm.b, {
          locked: AH,
          children: (0, Cm.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Wm && DH, Wm && (0, Cm.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Cm.jsx)("div", {
                className: "SectionTitle",
                children: um("customLobby:generalOptions")
              }), (0, Cm.jsxs)(dm.d, {
                level: 2,
                className: "SectionBody",
                children: [DH, (0, Cm.jsx)(Mm.f, {
                  label: "customLobby:visibility",
                  circleInfoText: um("customLobby:visibilityDescription"),
                  disabled: "Enter" !== em,
                  children: (0, Cm.jsx)(Lm.d, {
                    options: xm.s.map((mm => ({
                      value: mm,
                      label: xm.e[mm]
                    }))),
                    value: Gm.baseOptions.visibility,
                    onChange: mm => {
                      mH("visibility", mm.value)
                    }
                  })
                })]
              })]
            }), Em && (0, Cm.jsx)(tm.c, {
              value: Gm.worldOptions.defaultGamemode,
              onChange: mm => {
                UH("defaultGamemode", mm)
              },
              showAll: Wm,
              disabled: AH
            }), (Em || !(0, pm.L)(Vm) && Vm > 0) && (0, Cm.jsx)(tm.d, {
              mapTypes: Em ? xm.G : xm.q,
              value: Gm.mapOptions.mapType,
              onChange: mm => {
                const Hm = {
                  mapType: mm
                };
                "customSchematic" !== mm && (Hm.schematicIdList = []), dH(Hm)
              },
              showAll: Wm,
              disabled: AH,
              children: "customSchematic" === Gm.mapOptions.mapType && (0, Cm.jsxs)(Cm.Fragment, {
                children: [(0, Cm.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [Em && um("customLobby:selectWorldSchematic"), !Em && um("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Vm
                  })]
                }), (0, Cm.jsx)("div", {
                  className: Pm()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== em
                  }),
                  children: (0, Cm.jsx)(km.e, {
                    loading: null === Ym,
                    schematics: null !== Ym && void 0 !== Ym ? Ym : [],
                    onSchematicPicked: function(mm) {
                      const Hm = Gm.mapOptions.schematicIdList;
                      if (Hm.includes(mm.schematicId)) dH({
                        schematicIdList: Hm.filter((Hm => Hm !== mm.schematicId))
                      });
                      else {
                        if (Vm && Gm.mapOptions.schematicIdList.length >= Vm) return;
                        dH({
                          schematicIdList: [...Gm.mapOptions.schematicIdList, mm.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Gm.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Wm && (0, Cm.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Cm.jsx)("div", {
                className: "SectionTitle",
                children: um("customLobby:listedOptions")
              }), (0, Cm.jsxs)(dm.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, Cm.jsx)(Mm.f, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== em,
                  children: (0, Cm.jsx)(Dm.b, {
                    onValueChange: (mm, Hm) => {
                      HH("description", mm)
                    },
                    maxLength: 100,
                    defaultValue: Gm.listedOptions.description
                  })
                }), (0, Cm.jsx)(Mm.f, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== em,
                  children: (0, Cm.jsx)(dm.d, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, Cm.jsx)("input", {
                      type: "color",
                      value: Gm.listedOptions.color,
                      onChange: mm => {
                        HH("color", mm.target.value)
                      }
                    })
                  })
                }), (0, Cm.jsx)(Mm.f, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== em,
                  children: (0, Cm.jsx)(Dm.b, {
                    onValueChange: (mm, Hm) => {
                      HH("emojis", mm)
                    },
                    maxLength: 6,
                    defaultValue: Gm.listedOptions.emojis
                  })
                })]
              })]
            }), Wm && Em && (0, Cm.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Cm.jsx)("div", {
                className: "SectionTitle",
                children: um("customLobby:advancedOptions")
              }), (0, Cm.jsxs)(dm.d, {
                level: 2,
                className: "SectionBody",
                children: [(0, Cm.jsx)(Mm.f, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== em,
                  children: (0, Cm.jsx)(Dm.b, {
                    onValueChange: (mm, Hm) => {
                      UH("worldGenSeed", mm)
                    },
                    maxLength: qm.H
                  })
                }), (0, Cm.jsx)(Mm.f, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== em,
                  children: (0, Cm.jsx)(Mm.c, {
                    checked: Gm.worldOptions.disableProtectors,
                    setChecked: mm => {
                      UH("disableProtectors", mm)
                    }
                  })
                }), (0, Cm.jsx)(Mm.f, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== em,
                  children: (0, Cm.jsx)(Mm.c, {
                    checked: Gm.worldOptions.disableTribeCreation,
                    setChecked: mm => {
                      UH("disableTribeCreation", mm)
                    }
                  })
                }), (0, Cm.jsx)(Mm.f, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== em,
                  children: (0, Cm.jsx)("input", {
                    type: "number",
                    max: Qm.F,
                    value: null !== (Bm = Gm.worldOptions.voidDeathHeight) && void 0 !== Bm ? Bm : "",
                    onChange: mm => {
                      const Hm = parseInt(mm.target.value);
                      UH("voidDeathHeight", isNaN(Hm) ? null : Hm)
                    }
                  })
                }), (0, Cm.jsx)(Mm.f, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== em,
                  children: (0, Cm.jsx)(Mm.c, {
                    checked: Gm.worldOptions.disableLobbySpawn,
                    setChecked: mm => {
                      UH("disableLobbySpawn", mm)
                    }
                  })
                }), (0, Cm.jsx)(Mm.f, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== em,
                  children: (0, Cm.jsx)("input", {
                    type: "number",
                    min: Qm.R,
                    max: Qm.J,
                    value: null !== (nm = Gm.worldOptions.worldBorder) && void 0 !== nm ? nm : "",
                    onChange: mm => {
                      const Hm = parseInt(mm.target.value);
                      UH("worldBorder", isNaN(Hm) ? null : Hm)
                    }
                  })
                }), (0, Cm.jsx)(Mm.f, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== em,
                  children: (0, Cm.jsx)(Mm.c, {
                    checked: Gm.worldOptions.disableMobs,
                    setChecked: mm => {
                      UH("disableMobs", mm)
                    }
                  })
                }), (0, Cm.jsx)(Mm.f, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== em,
                  children: (0, Cm.jsx)(Mm.c, {
                    checked: !0 === Gm.worldOptions.disableReplays,
                    setChecked: mm => {
                      UH("disableReplays", mm)
                    }
                  })
                })]
              })]
            }), Em && (0, Cm.jsx)(cm.d, {
              callbacks: xH,
              disabled: "Enter" !== em,
              advancedMode: Wm
            })]
          })
        }), (0, Cm.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Cm.jsx)(am.h, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== em,
            onClick: () => {
              !async function() {
                if ("Enter" === em) {
                  Sm("Loading"), gm("");
                  try {
                    await bm.c.createCustomLobby(Gm), Sm("Success")
                  } catch (mm) {
                    gm(mm.message), console.error(mm.message), Sm("Enter")
                  }
                }
              }()
            },
            children: um("general:create")
          }), Em && (0, Cm.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": AH || void 0,
            children: (0, Cm.jsx)(Mm.f, {
              label: "customLobby:showAdvancedOptions",
              disabled: AH,
              onLabelClick: () => {
                Om(!Wm)
              },
              children: (0, Cm.jsx)(Mm.c, {
                checked: Wm,
                setChecked: Om
              })
            })
          }), rm && (0, Cm.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: rm
          })]
        })]
      })
    }
  },
  39694: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Pm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(2333),
      Bm = Um(1361);

    function Pm(mm) {
      let {
        locked: Hm,
        children: Um
      } = mm;
      const dm = (0, Am.useRef)(null),
        Pm = (0, Dm.l)(dm, "y");
      return (0, Bm.jsx)("div", {
        ref: dm,
        className: xm()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Pm.before,
          CreateCustomLobbyBodyMoreBelow: Pm.after
        }),
        "data-pad-ignore": Hm || void 0,
        children: Um
      })
    }
  },
  39687: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => bm,
      h: () => km
    });
    var dm = Um(50),
      xm = Um(1814),
      Am = Um(1471),
      Dm = Um(1957),
      Bm = Um(7108),
      Pm = Um(8701),
      Lm = Um(1544),
      Fm = Um(1585),
      hm = Um(1361);

    function bm(mm) {
      let {
        loading: Hm,
        schematics: Um,
        onSchematicPicked: dm,
        selectedSchematicIdList: xm = [],
        disableAutoExport: Pm
      } = mm;
      const {
        t: Lm
      } = (0, Am.I)();
      return (0, hm.jsxs)("div", {
        className: "SchematicList",
        children: [Hm && (0, hm.jsx)(Dm.e, {}), !Hm && 0 === Um.length && (0, hm.jsx)("div", {
          className: "NoSchematicsText",
          children: Lm("worldBuilder:noSavedSchematic")
        }), !Hm && Um.map((mm => (0, hm.jsx)(Bm.e, {
          source: {
            type: "schematic",
            schematic: mm
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            dm(mm)
          },
          isSelected: xm.includes(mm.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: mm.isAutoExported && Pm,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, mm.schematicId)))]
      })
    }

    function am(mm) {
      let {
        ownedSchematics: Hm,
        currentWorldSchematicId: Um,
        onClose: xm
      } = mm;
      const {
        t: Dm
      } = (0, Am.I)(), [Bm, am] = (0, dm.useState)(null);
      return (0, hm.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Bm && (0, hm.jsxs)(hm.Fragment, {
          children: [(0, hm.jsx)(Fm.b, {
            role: "heading",
            "aria-level": 1,
            children: Dm("worldBuilder:schematicList")
          }), (0, hm.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, hm.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Dm("worldBuilder:clickSchematicForOptions")
            }), (0, hm.jsx)(Lm.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, hm.jsx)(bm, {
                loading: !1,
                schematics: Hm,
                onSchematicPicked: mm => {
                  am(mm)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Bm && (0, hm.jsx)(Pm.h, {
          schematic: Bm,
          inSourceWorld: Bm.schematicId === Um,
          onSchematicUpdate: mm => {
            am(mm)
          },
          onClose: () => {
            am(null), xm()
          }
        })]
      })
    }

    function km(mm) {
      let {
        ownedSchematics: Hm,
        currentWorldSchematicId: Um,
        onClose: dm
      } = mm;
      xm.NotificationProvider.showCustomPopup({
        body: mm => (0, hm.jsx)(am, {
          ownedSchematics: Hm,
          currentWorldSchematicId: Um,
          onClose: mm
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: dm,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8672: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => bm
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(1844),
      Dm = Um(1957),
      Bm = Um(5891),
      Pm = Um(843),
      Lm = Um(5862),
      Fm = Um(7144),
      hm = Um(1361);

    function bm(mm) {
      let {
        game: Hm,
        defer: Um = !1
      } = mm;
      const dm = (0, Pm.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bm = (0, Lm.g)(Hm, dm),
        am = (0, Bm.e)(bm, {
          defer: Um
        }),
        km = void 0 !== am.blurhash;
      return (0, hm.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [am.isLoading && !km && (0, hm.jsx)(Dm.e, {
          loaderType: "Secondary"
        }), !am.failed && (null !== am.src || km) && (0, hm.jsx)("div", {
          className: xm()("SchematicImage", Fm.k, {
            SchematicImageFadeIn: am.fadeIn && !km
          }),
          style: (0, Fm.g)(am),
          children: (0, hm.jsx)(Fm.e, {
            image: am
          })
        }), am.failed && (0, hm.jsx)("div", {
          className: "SchematicImageError",
          children: (0, hm.jsx)(Am.d, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8806: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => lm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(8769),
      Bm = Um(1957),
      Pm = Um(1471),
      Lm = Um(6750),
      Fm = Um(6910),
      hm = Um(1844),
      bm = Um(6756),
      am = Um(8809),
      km = Um(8822),
      Rm = Um(1361);

    function lm(mm) {
      let {
        folderName: Hm,
        onTexturePackUpdated: xm,
        disabled: lm = !1,
        maxFileSizeMb: Im,
        packOwner: Nm
      } = mm;
      const {
        t: sm
      } = (0, Pm.I)(), [pm, Mm] = (0, dm.useState)(!1), [Km, Qm] = (0, dm.useState)(null), [qm, cm] = (0, dm.useState)([]), Xm = (0, dm.useRef)(null);
      async function tm(mm) {
        Mm(!0), cm([]), Xm.current = null;
        try {
          const {
            texturePackJson: Hm,
            warnings: dm
          } = await (0, Lm.p)(mm);
          if ("customGame" === Nm && (0, Fm.k)(Hm)) return void Qm(sm(Fm.b));
          if (void 0 !== Im) {
            const mm = JSON.stringify(Hm).length / 1048576;
            if (mm > Im) return void Qm(sm("customTexturePack:packTooBig", {
              size: mm.toFixed(1),
              max: Im
            }))
          }
          Qm(null);
          const Am = dm.map((mm => {
            let {
              translationKey: Hm,
              params: Um
            } = mm;
            return (0, am.i)(sm, Hm, Um)
          }));
          cm(Am), xm(Hm), Xm.current = Hm,
            function(mm, Hm) {
              const dm = mm.modelOverrides;
              dm && Um.e(301).then((() => Um(40295))).then((Um => {
                let {
                  packDisplayName: xm,
                  refusedPackModels: Am,
                  packModelSummary: Dm
                } = Um;
                const Bm = xm(mm.metaData),
                  Pm = Dm(Bm, Am(Bm, dm, !1));
                Pm && Hm(Pm)
              })).catch((mm => {
                console.error("Checking the texture pack's models failed:", mm)
              }))
            }(Hm, (mm => {
              Xm.current === Hm && cm([...Am, mm])
            }))
        } catch (Hm) {
          if (Hm instanceof bm.b) {
            const mm = "customTexturePack:invalidPack" !== Hm.translationKey || (0, km.g)() ? Hm.translationKey : "customTexturePack:invalidPackZip";
            Qm((0, am.i)(sm, mm, Hm.params))
          } else console.error("Couldn't read the texture pack", Hm), Qm(sm("customTexturePack:errorTitle"))
        } finally {
          Mm(!1)
        }
      }
      const {
        getRootProps: jm,
        getInputProps: Zm,
        isDragActive: Cm,
        open: nm
      } = (0, Dm.b)({
        onDrop: tm,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: lm
      });
      return (0, Rm.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Rm.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [sm("settingsMenu:customTextureWarning"), ".", (0, Rm.jsx)("br", {}), sm("settingsMenu:viewDocumentation"), ":", " ", (0, Rm.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Km && (0, Rm.jsxs)("div", {
          className: "CustomTextureError",
          children: [sm("general:error"), ": ", Km]
        }), qm.length > 0 && (0, Rm.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Rm.jsx)("div", {
            children: sm("customTexturePack:loadedWithSkips")
          }), qm.map((mm => (0, Rm.jsx)("div", {
            children: mm
          }, mm)))]
        }), (0, Rm.jsxs)("div", {
          ...jm({
            className: Am()("CustomTextureFolderUpload", {
              ActiveDrag: Cm,
              Disabled: lm
            })
          }),
          children: [(0, Rm.jsx)("input", {
            ...Zm({
              webkitdirectory: "true"
            })
          }), pm && (0, Rm.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Rm.jsx)(Bm.e, {})
          }), !pm && !Cm && Hm && (0, Rm.jsxs)(Rm.Fragment, {
            children: [(0, Rm.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Rm.jsx)(hm.d, {
                name: "folder-image"
              })
            }), (0, Rm.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: Hm
            })]
          }), !pm && (Cm || !Hm) && (0, Rm.jsxs)(Rm.Fragment, {
            children: [(0, Rm.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Rm.jsx)(hm.d, {
                name: "up-from-bracket"
              })
            }), (0, Rm.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: sm((0, km.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !pm && (0, Rm.jsx)(km.d, {
            disabled: lm,
            openFolderPicker: nm,
            onFiles: mm => {
              tm(mm)
            }
          })]
        })]
      })
    }
  },
  8822: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Fm,
      g: () => Lm
    });
    var dm = Um(50),
      xm = Um(1946),
      Am = Um(1471),
      Dm = Um(92),
      Bm = Um(6691),
      Pm = Um(1361);

    function Lm() {
      return !(0, Dm.isMobile)()
    }

    function Fm(mm) {
      let {
        disabled: Hm,
        openFolderPicker: Um,
        onFiles: Dm
      } = mm;
      const {
        t: Fm
      } = (0, Am.I)(), hm = (0, dm.useRef)(null);
      return (0, Pm.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Pm.jsx)("input", {
          ref: hm,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(mm) {
            const Hm = Array.from(mm.target.files);
            mm.target.value = "", Dm(Hm)
          }
        }), Lm() && (0, Pm.jsx)(xm.d, {
          disabled: Hm,
          onClick: Um,
          children: Fm("general:chooseFolder")
        }), (0, Pm.jsx)(xm.d, {
          disabled: Hm,
          onClick: () => {
            (0, Bm.g)(hm.current)
          },
          children: Fm("general:chooseZip")
        })]
      })
    }
  },
  8803: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Rm,
      d: () => lm
    });
    var dm = Um(6750),
      xm = Um(3181),
      Am = Um(50),
      Dm = Um(1319),
      Bm = Um.n(Dm),
      Pm = Um(1544),
      Lm = Um(1957),
      Fm = Um(6745),
      hm = Um(1814),
      bm = Um(8806),
      am = Um(8826),
      km = Um(1361);

    function Rm() {
      var mm;
      const [, Hm] = (0, Am.useReducer)((mm => mm + 1), 0);

      function Um(mm) {
        Fm.e.setFromJson(mm, "player");
        const Um = Fm.e.saveTexturePack(),
          dm = Fm.e.toJson();
        Um.then((mm => {
          mm && (0, am.d)(dm)
        })), Hm()
      }
      async function Dm(mm) {
        if (Fm.e.getId() !== mm.metaData.id) {
          if (Fm.e.getId() === xm.n.CUSTOM && Fm.e.getFromFolderName()) {
            const mm = hm.NotificationProvider.showPromptPopup({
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
          Um(mm)
        }
      }
      const Bm = dm.c,
        Pm = [Bm, ...Object.values(xm.n).filter((mm => mm !== Bm))];
      return (0, km.jsx)(km.Fragment, {
        children: (0, km.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, km.jsx)("div", {
            className: "TexturePackList",
            children: Pm.map((mm => (0, km.jsx)(lm, {
              id: mm,
              isSelected: mm === Fm.e.getId(),
              setSelected: Dm
            }, mm)))
          }), Fm.e.getId() === xm.n.CUSTOM && (0, km.jsx)(bm.e, {
            folderName: null !== (mm = Fm.e.getFromFolderName()) && void 0 !== mm ? mm : null,
            onTexturePackUpdated: function(mm) {
              Um(mm)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function lm(mm) {
      let {
        id: Hm,
        isSelected: Um,
        setSelected: Dm,
        disabled: Fm = !1
      } = mm;
      const [hm, bm] = (0, Am.useState)(!0), [am, Rm] = (0, Am.useState)(""), [lm, Im] = (0, Am.useState)(""), [Nm, sm] = (0, Am.useState)(""), pm = (0, Am.useRef)({});
      return (0, Am.useEffect)((() => {
        (0, dm.l)(Hm).then((mm => {
          var Hm;
          mm && (pm.current = mm, bm(!1), Rm(pm.current.metaData.name), Im(pm.current.metaData.author), sm(null !== (Hm = pm.current.metaData.previewImage) && void 0 !== Hm ? Hm : ""))
        })).catch((mm => {
          console.warn(`Failed to fetch texture pack ${Hm}`, mm)
        }))
      }), [Hm]), (0, km.jsxs)(Pm.d, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Fm || void 0,
        className: Bm()("TexturePack", {
          Selected: Um,
          Custom: Hm === xm.n.CUSTOM,
          Disabled: Fm
        }),
        onClick: () => {
          hm || Fm || Dm(pm.current)
        },
        children: [(0, km.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Nm ? `url(${Nm})` : void 0
          }
        }), hm && (0, km.jsx)("div", {
          className: "TexturePackName",
          children: (0, km.jsx)(Lm.e, {})
        }), !hm && am && (0, km.jsx)("div", {
          className: "TexturePackName",
          children: am
        }), !hm && lm && (0, km.jsx)("div", {
          className: "TexturePackAuthor",
          children: lm
        })]
      })
    }
  },
  8809: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Bm,
      h: () => Dm,
      i: () => Am
    });
    var dm = Um(8811);
    const xm = [mm => mm.strict ? "strict" : "nonStrict", mm => mm.program];

    function Am(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const dm = {};
      for (const xm in Um) dm[xm] = `\0${xm}\0`;
      return mm(Hm, dm).replace(/\0(\w+)\0/g, ((mm, Hm) => Um[Hm]))
    }

    function Dm(mm) {
      return null === mm.file ? null : mm.line > 0 ? `${mm.file}:${mm.line}` : mm.file
    }

    function Bm(mm) {
      const Hm = new Map(mm.map((mm => [Pm(mm).join("."), mm])));
      if (0 === Hm.size) return [];
      const Um = Fm([...Hm.values()]);
      return 0 === Um[0].length ? [] : Um
    }

    function Pm(mm) {
      return xm.map((Hm => Hm(mm)))
    }
    const Lm = xm.map((mm => new Set(dm.g.map(mm)).size));

    function Fm(mm) {
      const Hm = xm.map((Hm => new Set(mm.map(Hm)))),
        Um = Hm.reduce(((mm, Hm) => mm * Hm.size), 1),
        dm = Hm.every(((mm, Hm) => 1 === mm.size || mm.size === Lm[Hm]));
      if (Um === mm.length && dm) return [xm.filter(((mm, Um) => 1 === Hm[Um].size)).map((Hm => Hm(mm[0])))];
      let Am = null;
      for (let Dm = 0; Dm < xm.length; Dm++) {
        if (1 === Hm[Dm].size) continue;
        const Um = hm(mm, xm[Dm]).flatMap(Fm);
        (null === Am || Um.length < Am.length) && (Am = Um)
      }
      return Am
    }

    function hm(mm, Hm) {
      const Um = new Map;
      for (const xm of mm) {
        var dm;
        const mm = Hm(xm);
        Um.set(mm, [...null !== (dm = Um.get(mm)) && void 0 !== dm ? dm : [], xm])
      }
      return [...Um.values()]
    }
  },
  39690: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Fm,
      d: () => hm
    });
    var dm = Um(1544),
      xm = (Um(50), Um(1319)),
      Am = Um.n(xm),
      Dm = Um(8729),
      Bm = Um(483),
      Pm = Um(1471),
      Lm = Um(1361);

    function Fm(mm) {
      let {
        value: Hm,
        onChange: Um,
        showAll: xm,
        disabled: Fm = !1
      } = mm;
      const {
        t: hm
      } = (0, Pm.I)();
      return (0, Lm.jsxs)("div", {
        className: Am()("BloxdForm GamemodeForm", {
          BasicOptions: !xm
        }),
        children: [(0, Lm.jsx)("div", {
          className: "SectionTitle",
          children: hm("classic:defaultGamemode")
        }), (0, Lm.jsx)(dm.d, {
          level: 2,
          className: "SectionBody",
          children: Dm.D.map((mm => xm || (0, Dm.x)(mm) ? (0, Lm.jsx)("button", {
            type: "button",
            className: Am()("WorldGamemode", {
              Selected: Hm === mm
            }),
            disabled: Fm,
            onClick: () => {
              Um(mm)
            },
            style: {
              "--background-image": `url(${Bm.D[mm]})`
            },
            children: Bm.A[mm]
          }, mm) : null))
        })]
      })
    }

    function hm(mm) {
      let {
        mapTypes: Hm,
        value: Um,
        onChange: xm,
        showAll: Fm,
        disabled: hm = !1,
        children: bm
      } = mm;
      const {
        t: am
      } = (0, Pm.I)();
      return (0, Lm.jsxs)("div", {
        className: Am()("BloxdForm MapTypeForm", {
          BasicOptions: !Fm
        }),
        children: [(0, Lm.jsx)("div", {
          className: "SectionTitle",
          children: am("customLobby:mapType")
        }), (0, Lm.jsx)(dm.d, {
          level: 2,
          className: "SectionBody",
          children: Hm.map((mm => Fm || (0, Dm.A)(mm) ? (0, Lm.jsx)("button", {
            type: "button",
            className: Am()("MapType", {
              Selected: Um === mm
            }),
            disabled: hm,
            onClick: () => {
              xm(mm)
            },
            style: {
              "--background-image": `url(${Bm.m[mm]})`
            },
            children: Bm.l[mm]
          }, mm) : null))
        }), bm]
      })
    }
  },
  8811: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm.j,
      g: () => xm,
      i: () => dm.v
    });
    var dm = Um(8818);
    const xm = [!1, !0].flatMap((mm => ["terrain", "liquid", "model", "sky"].map((Hm => ({
      strict: mm,
      program: Hm
    })))))
  },
  8830: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return Dm(mm, Hm)
    }

    function xm(mm, Hm) {
      return Dm(Am(mm), Am(Hm))
    }

    function Am(mm) {
      var Hm, Um, dm, xm, Am;
      return {
        textureOverrides: null !== (Hm = mm.textureOverrides) && void 0 !== Hm ? Hm : {},
        modelOverrides: null !== (Um = mm.modelOverrides) && void 0 !== Um ? Um : {},
        skyBoxes: null !== (dm = mm.skyBoxes) && void 0 !== dm ? dm : {},
        customCss: null !== (xm = mm.customCss) && void 0 !== xm ? xm : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (Am = mm.animations) && void 0 !== Am ? Am : {}
      }
    }

    function Dm(mm, Hm) {
      if (mm === Hm) return !0;
      if ("object" !== typeof mm || "object" !== typeof Hm || null === mm || null === Hm || Array.isArray(mm) !== Array.isArray(Hm)) return !1;
      const Um = mm,
        dm = Hm,
        xm = Object.keys(Um);
      return xm.length === Object.keys(dm).length && xm.every((mm => Object.prototype.hasOwnProperty.call(dm, mm) && Dm(Um[mm], dm[mm])))
    }
    Um.d(Hm, {
      e: () => xm,
      f: () => dm
    })
  },
  8826: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Dm,
      g: () => Bm
    });
    var dm = Um(3181),
      xm = Um(8830);
    let Am = null;

    function Dm(mm) {
      Am = {
        pack: mm.metaData.id === dm.e ? null : mm
      }
    }

    function Bm(mm) {
      return !(null === Am || !(0, xm.f)(Am.pack, mm)) && (Am = null, !0)
    }
  },
  8729: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Rm,
      C: () => Am,
      D: () => Bm,
      G: () => Lm,
      d: () => Dm,
      e: () => xm,
      i: () => hm,
      k: () => bm,
      m: () => lm,
      q: () => Pm,
      s: () => dm,
      v: () => am,
      x: () => km
    });
    const dm = ["public", "unlisted", "private"],
      xm = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      Am = 20,
      Dm = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Bm = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Pm = ["default", "customSchematic"],
      Lm = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Fm = ["survival", "peaceful", "creative"],
      hm = ["default", "flat", "twoDimensions", "skyGrid"],
      bm = ["dayNight", "fallDamage", "survivalGuns"],
      am = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function km(mm) {
      return Fm.includes(mm)
    }

    function Rm(mm) {
      return hm.includes(mm)
    }
    const lm = ["global", "perLobby", "none"]
  },
  8784: (mm, Hm, Um) => {
    var dm = Um(8787);

    function xm() {}

    function Am() {}
    Am.resetWarningCache = xm, mm.exports = function() {
      function mm(mm, Hm, Um, xm, Am, Dm) {
        if (Dm !== dm) {
          var Bm = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Bm.name = "Invariant Violation", Bm
        }
      }

      function Hm() {
        return mm
      }
      mm.isRequired = mm;
      var Um = {
        array: mm,
        bigint: mm,
        bool: mm,
        func: mm,
        number: mm,
        object: mm,
        string: mm,
        symbol: mm,
        any: mm,
        arrayOf: Hm,
        element: mm,
        elementType: mm,
        instanceOf: Hm,
        node: mm,
        objectOf: Hm,
        oneOf: Hm,
        oneOfType: Hm,
        shape: Hm,
        exact: Hm,
        checkPropTypes: Am,
        resetWarningCache: xm
      };
      return Um.PropTypes = Um, Um
    }
  },
  8775: (mm, Hm, Um) => {
    mm.exports = Um(8784)()
  },
  8787: mm => {
    mm.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  39679: () => {},
  8818: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Fm,
      E: () => bm,
      c: () => Bm,
      g: () => Dm,
      j: () => dm,
      n: () => Rm,
      r: () => hm,
      v: () => xm,
      w: () => Am,
      y: () => Lm
    });
    const dm = 5;

    function xm(mm) {
      return mm === dm
    }

    function Am(mm) {
      return [...mm.features]
    }
    const Dm = 262144,
      Bm = 256,
      Pm = 256;

    function Lm(mm) {
      if ("object" !== typeof mm || null === mm || Array.isArray(mm)) return "The pack has no files.";
      const Hm = [];
      for (const [Um, dm] of Object.entries(mm)) {
        if ("string" !== typeof dm) return `${Um} isn't text.`;
        Hm.push({
          path: Um,
          source: dm
        })
      }
      return Hm.sort(((mm, Hm) => hm(mm.path, Hm.path))),
        function(mm) {
          if (0 === mm.length) return "The pack has no .wgsl files.";
          if (mm.length > Bm) return `The pack has more than ${Bm} .wgsl files.`;
          const Hm = new Set;
          for (const {
              path: Um
            }
            of mm) {
            const mm = am(Um);
            if (null !== mm) return mm;
            if (Hm.has(Um)) return `The pack has two files at ${Um}.`;
            Hm.add(Um)
          }
          return bm(mm) > Dm ? `The pack's .wgsl files are over ${Dm/1024} KB in total.` : null
        }(Hm) ?? Hm
    }

    function Fm(mm) {
      const Hm = {};
      for (const Um of mm) Hm[Um.path] = Um.source;
      return Hm
    }

    function hm(mm, Hm) {
      return mm < Hm ? -1 : mm > Hm ? 1 : 0
    }

    function bm(mm) {
      const Hm = new TextEncoder;
      let Um = 0;
      for (const {
          source: dm
        }
        of mm) Um += Hm.encode(dm).byteLength;
      return Um
    }

    function am(mm) {
      if (!mm.toLowerCase().endsWith(".wgsl")) return `${mm} isn't a .wgsl file.`;
      if (mm.length > Pm) return `A file path is over ${Pm} characters.`;
      if (mm.includes("\\") || /[\u0000-\u001f]/.test(mm)) return `${mm} isn't a valid file path.`;
      return mm.split("/").some((mm => "" === mm || "." === mm || ".." === mm)) ? `${mm} isn't a valid file path.` : null
    }
    const km = /^(.*)\[rot\[([1-4])$/;

    function Rm(mm, Hm) {
      let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const dm = new Map;
      Hm.forEach(((mm, Hm) => {
        let {
          numAnimStates: Um,
          animStartIdx: xm
        } = mm;
        for (let Am = 1; Am < Um; Am++) dm.set(xm + Am - 1, Hm)
      }));
      const xm = Object.entries(mm),
        Am = new Map;
      for (const [Rm, lm] of xm) {
        const mm = km.exec(Rm);
        "1" === mm?.[2] && Am.set(mm[1], lm + 1)
      }
      const Dm = mm => {
          const Hm = km.exec(mm);
          return Hm && Am.has(Hm[1]) ? {
            root: Hm[1],
            rotation: Number(Hm[2]) - 1
          } : null
        },
        Bm = new Set(xm.map((mm => {
          let [Hm] = mm;
          return Dm(Hm)?.root ?? Hm
        }))),
        Pm = (mm, Um) => {
          const dm = mm.replace(/_?0$/, "");
          return (Hm[Um]?.numAnimStates ?? 0) > 1 && !Bm.has(dm) ? dm : mm
        },
        Lm = new Map;
      for (const [km, Rm] of xm) Lm.set(Rm, Pm(Dm(km)?.root ?? km, Rm));
      const Fm = xm.reduce(((mm, Hm) => {
          let [, Um] = Hm;
          return Math.max(mm, Um + 1)
        }), 0),
        hm = Array.from({
          length: Fm
        }, ((mm, Hm) => ({
          id: Hm + 1,
          rotation: 0
        }))),
        bm = new Map,
        am = new Map;
      for (const [km, Rm] of xm) {
        const mm = Dm(km),
          Hm = dm.get(Rm);
        if (void 0 !== Hm) {
          const Um = Lm.get(Hm);
          am.set(km, {
            name: km,
            texture: Um,
            kind: "frame"
          }), mm && !am.has(mm.root) && am.set(mm.root, {
            name: mm.root,
            texture: Um,
            kind: "frame"
          });
          continue
        }
        const Um = Lm.get(Rm),
          xm = mm?.root ?? km;
        if (Um !== xm && am.set(xm, {
            name: xm,
            texture: Um,
            kind: "frame"
          }), mm) {
          const Hm = Am.get(mm.root);
          hm[Rm] = {
            id: Hm,
            rotation: mm.rotation
          }, bm.set(Um, Hm), am.set(km, {
            name: km,
            texture: Um,
            kind: "rotation"
          })
        } else bm.set(Um, Rm + 1)
      }
      for (const km of bm.keys()) am.delete(km);
      for (const [km, Rm] of Um) {
        const mm = bm.get(Rm);
        void 0 === mm || bm.has(km) || (bm.set(km, mm), am.delete(km))
      }
      return {
        named: [...bm].sort(((mm, Hm) => {
          let [Um] = mm, [dm] = Hm;
          return Um < dm ? -1 : Um > dm ? 1 : 0
        })).map((mm => {
          let [Hm, Um] = mm;
          return {
            name: Hm,
            id: Um
          }
        })),
        aliases: [...am.values()],
        layers: hm
      }
    }
  }
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);