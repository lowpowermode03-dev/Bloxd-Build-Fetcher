export const id = 145;
export const ids = [145, 150];
export const modules = {
  39514: (ww, dw, xw) => {
    xw.r(dw), xw.d(dw, {
      CreateCustomLobby: () => aw
    });
    var sw = xw(1649),
      Kw = (xw(39523), xw(8669)),
      ow = xw(66),
      vw = xw(2456),
      Ow = xw(1412),
      Ww = xw.n(Ow),
      Sw = xw(5981),
      Cw = xw(1481),
      Hw = xw(1584),
      bw = xw(3292),
      mw = xw(2053),
      Dw = xw(39525),
      Yw = xw(1567),
      tw = xw(122),
      Mw = xw(2125),
      nw = xw(14),
      Vw = xw(2055),
      Iw = xw(476),
      Nw = xw(8654),
      Pw = xw(125),
      yw = xw(821),
      Ew = xw(801),
      fw = xw(8663),
      Jw = xw(1943),
      pw = xw(39528),
      Tw = xw(39530),
      Uw = xw(1685),
      iw = xw(1446);

    function aw(ww) {
      var dw, xw, Ow, aw;
      let {
        gameNameWithVariation: Aw,
        close: jw,
        initialDefaultGamemode: hw
      } = ww;
      const {
        t: qw
      } = (0, Yw.I)(), uw = (0, Mw.useNavigatePreserveSearch)(), [rw, lw] = (0, ow.useState)("Enter"), [kw, Qw] = (0, ow.useState)(""), Rw = ow.useRef(null), zw = null === (dw = Pw.c[Aw]) || void 0 === dw ? void 0 : dw.showWorldsInsteadOfCustomLobbies, ew = zw ? 1 : null === (xw = Pw.c[Aw]) || void 0 === xw ? void 0 : xw.customLobbyCustomSchematicLimit, [Gw, Fw] = (0, ow.useState)(!zw);
      hw || (hw = "classic_creative" === Aw || "classic_creativeFlat" === Aw ? "creative" : "classic" === Aw ? "peaceful" : "survival");
      const Zw = {
        baseOptions: {
          gameNameWithVariation: zw ? "classic" : Aw,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === Aw ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      zw && (Zw.worldOptions = {
        defaultGamemode: hw,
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
      const [Xw, Bw] = (0, ow.useState)(Zw), [Lw, gw] = (0, ow.useState)(null);

      function wd(ww, dw) {
        Bw({
          ...Xw,
          baseOptions: {
            ...Xw.baseOptions,
            [ww]: dw
          }
        })
      }

      function dd(ww, dw) {
        Bw({
          ...Xw,
          listedOptions: {
            ...Xw.listedOptions,
            [ww]: dw
          }
        })
      }

      function xd(ww, dw) {
        Bw({
          ...Xw,
          worldOptions: {
            ...Xw.worldOptions,
            [ww]: dw
          }
        })
      }

      function sd(ww) {
        Bw({
          ...Xw,
          mapOptions: {
            ...Xw.mapOptions,
            ...ww
          }
        })
      }(0, ow.useEffect)((() => {
        bw.c.getNewStarterName().then((ww => {
          Bw((dw => "" !== dw.baseOptions.name ? dw : {
            ...dw,
            baseOptions: {
              ...dw.baseOptions,
              name: ww
            }
          }))
        })).catch((ww => {
          console.error("Error getting new starter name:", ww)
        }))
      }), []), (0, ow.useEffect)((() => {
        "customSchematic" === Xw.mapOptions.mapType && null === Lw && (0, Cw.postJsonWithMetricsCookiesAndJsonResponse)(`${Hw.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((ww => {
          gw(ww)
        }))
      }), [Xw.mapOptions.mapType, Lw]);
      const Kd = {
          tpRequests: {
            isEnabled: () => !Xw.worldOptions.disableTpRequests,
            yE: ww => {
              xd("disableTpRequests", !ww)
            }
          },
          spawnProtection: {
            isEnabled: () => Xw.worldOptions.spawnProtection,
            yE: ww => {
              xd("spawnProtection", ww)
            }
          },
          spawnReset: {
            isEnabled: () => Xw.worldOptions.enableSpawnReset,
            yE: ww => {
              xd("enableSpawnReset", ww)
            }
          },
          smpMarketplace: {
            isEnabled: () => Xw.worldOptions.enableSmpMarketplace,
            yE: ww => {
              xd("enableSmpMarketplace", ww)
            }
          },
          survivalGuns: {
            isEnabled: () => Xw.worldOptions.enableSurvivalGuns,
            yE: ww => {
              xd("enableSurvivalGuns", ww)
            }
          },
          fallDamage: {
            isEnabled: () => !Xw.worldOptions.disableFallDamage,
            yE: ww => {
              xd("disableFallDamage", !ww)
            }
          },
          dayNight: {
            isEnabled: () => Xw.worldOptions.enableDayNight,
            yE: ww => {
              xd("enableDayNight", ww)
            }
          }
        },
        od = "Enter" !== rw,
        vd = (0, iw.jsx)(Nw.e, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== rw,
          children: (0, iw.jsx)(vw.b, {
            domRef: Rw,
            onValueChange: (ww, dw) => {
              const xw = (0, Ew.gb)(ww);
              wd("name", xw), Rw.current.value = xw
            },
            maxLength: Ew.F,
            defaultValue: Xw.baseOptions.name
          })
        });
      return (0, iw.jsxs)("div", {
        className: Ww()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === rw,
          AdvancedMode: Gw
        }),
        children: [(0, iw.jsx)(Uw.d, {
          children: qw(zw ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === rw && (0, iw.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, iw.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, iw.jsx)(Jw.b, {
              name: "check"
            }), (0, iw.jsx)(Vw.b, {})]
          }), (0, iw.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, iw.jsx)(mw.m, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, nw.k)("worldCreation"), uw((0, tw.c)(Aw, Xw.baseOptions.name))
              },
              children: qw("homePage:joinLobbyName", {
                lobbyName: Xw.baseOptions.name
              })
            })
          })]
        }), (0, iw.jsx)(Tw.b, {
          locked: od,
          children: (0, iw.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!Gw && vd, Gw && (0, iw.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, iw.jsx)("div", {
                className: "SectionTitle",
                children: qw("customLobby:generalOptions")
              }), (0, iw.jsxs)(sw.e, {
                level: 2,
                className: "SectionBody",
                children: [vd, (0, iw.jsx)(Nw.e, {
                  label: "customLobby:visibility",
                  circleInfoText: qw("customLobby:visibilityDescription"),
                  disabled: "Enter" !== rw,
                  children: (0, iw.jsx)(Sw.c, {
                    options: Kw.r.map((ww => ({
                      value: ww,
                      label: Kw.f[ww]
                    }))),
                    value: Xw.baseOptions.visibility,
                    onChange: ww => {
                      wd("visibility", ww.value)
                    }
                  })
                })]
              })]
            }), zw && (0, iw.jsx)(pw.b, {
              value: Xw.worldOptions.defaultGamemode,
              onChange: ww => {
                xd("defaultGamemode", ww)
              },
              showAll: Gw,
              disabled: od
            }), (zw || !(0, Iw.J)(ew) && ew > 0) && (0, iw.jsx)(pw.c, {
              mapTypes: zw ? Kw.H : Kw.q,
              value: Xw.mapOptions.mapType,
              onChange: ww => {
                const dw = {
                  mapType: ww
                };
                "customSchematic" !== ww && (dw.schematicIdList = []), sd(dw)
              },
              showAll: Gw,
              disabled: od,
              children: "customSchematic" === Xw.mapOptions.mapType && (0, iw.jsxs)(iw.Fragment, {
                children: [(0, iw.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [zw && qw("customLobby:selectWorldSchematic"), !zw && qw("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: ew
                  })]
                }), (0, iw.jsx)("div", {
                  className: Ww()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== rw
                  }),
                  children: (0, iw.jsx)(Dw.b, {
                    loading: null === Lw,
                    schematics: null !== Lw && void 0 !== Lw ? Lw : [],
                    onSchematicPicked: function(ww) {
                      const dw = Xw.mapOptions.schematicIdList;
                      if (dw.includes(ww.schematicId)) sd({
                        schematicIdList: dw.filter((dw => dw !== ww.schematicId))
                      });
                      else {
                        if (ew && Xw.mapOptions.schematicIdList.length >= ew) return;
                        sd({
                          schematicIdList: [...Xw.mapOptions.schematicIdList, ww.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Xw.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), Gw && (0, iw.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, iw.jsx)("div", {
                className: "SectionTitle",
                children: qw("customLobby:listedOptions")
              }), (0, iw.jsxs)(sw.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, iw.jsx)(Nw.e, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== rw,
                  children: (0, iw.jsx)(vw.b, {
                    onValueChange: (ww, dw) => {
                      dd("description", ww)
                    },
                    maxLength: 100,
                    defaultValue: Xw.listedOptions.description
                  })
                }), (0, iw.jsx)(Nw.e, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== rw,
                  children: (0, iw.jsx)(sw.e, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, iw.jsx)("input", {
                      type: "color",
                      value: Xw.listedOptions.color,
                      onChange: ww => {
                        dd("color", ww.target.value)
                      }
                    })
                  })
                }), (0, iw.jsx)(Nw.e, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== rw,
                  children: (0, iw.jsx)(vw.b, {
                    onValueChange: (ww, dw) => {
                      dd("emojis", ww)
                    },
                    maxLength: 6,
                    defaultValue: Xw.listedOptions.emojis
                  })
                })]
              })]
            }), Gw && zw && (0, iw.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, iw.jsx)("div", {
                className: "SectionTitle",
                children: qw("customLobby:advancedOptions")
              }), (0, iw.jsxs)(sw.e, {
                level: 2,
                className: "SectionBody",
                children: [(0, iw.jsx)(Nw.e, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== rw,
                  children: (0, iw.jsx)(vw.b, {
                    onValueChange: (ww, dw) => {
                      xd("worldGenSeed", ww)
                    },
                    maxLength: Ew.F
                  })
                }), (0, iw.jsx)(Nw.e, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== rw,
                  children: (0, iw.jsx)(Nw.d, {
                    checked: Xw.worldOptions.disableProtectors,
                    setChecked: ww => {
                      xd("disableProtectors", ww)
                    }
                  })
                }), (0, iw.jsx)(Nw.e, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== rw,
                  children: (0, iw.jsx)(Nw.d, {
                    checked: Xw.worldOptions.disableTribeCreation,
                    setChecked: ww => {
                      xd("disableTribeCreation", ww)
                    }
                  })
                }), (0, iw.jsx)(Nw.e, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== rw,
                  children: (0, iw.jsx)("input", {
                    type: "number",
                    max: yw.R,
                    value: null !== (Ow = Xw.worldOptions.voidDeathHeight) && void 0 !== Ow ? Ow : "",
                    onChange: ww => {
                      const dw = parseInt(ww.target.value);
                      xd("voidDeathHeight", isNaN(dw) ? null : dw)
                    }
                  })
                }), (0, iw.jsx)(Nw.e, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== rw,
                  children: (0, iw.jsx)(Nw.d, {
                    checked: Xw.worldOptions.disableLobbySpawn,
                    setChecked: ww => {
                      xd("disableLobbySpawn", ww)
                    }
                  })
                }), (0, iw.jsx)(Nw.e, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== rw,
                  children: (0, iw.jsx)("input", {
                    type: "number",
                    min: yw.Z,
                    max: yw.S,
                    value: null !== (aw = Xw.worldOptions.worldBorder) && void 0 !== aw ? aw : "",
                    onChange: ww => {
                      const dw = parseInt(ww.target.value);
                      xd("worldBorder", isNaN(dw) ? null : dw)
                    }
                  })
                }), (0, iw.jsx)(Nw.e, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== rw,
                  children: (0, iw.jsx)(Nw.d, {
                    checked: Xw.worldOptions.disableMobs,
                    setChecked: ww => {
                      xd("disableMobs", ww)
                    }
                  })
                }), (0, iw.jsx)(Nw.e, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== rw,
                  children: (0, iw.jsx)(Nw.d, {
                    checked: !0 === Xw.worldOptions.disableReplays,
                    setChecked: ww => {
                      xd("disableReplays", ww)
                    }
                  })
                })]
              })]
            }), zw && (0, iw.jsx)(fw.d, {
              callbacks: Kd,
              disabled: "Enter" !== rw,
              advancedMode: Gw
            })]
          })
        }), (0, iw.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, iw.jsx)(mw.m, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== rw,
            onClick: () => {
              !async function() {
                if ("Enter" === rw) {
                  lw("Loading"), Qw("");
                  try {
                    await bw.c.createCustomLobby(Xw), lw("Success")
                  } catch (ww) {
                    Qw(ww.message), console.error(ww.message), lw("Enter")
                  }
                }
              }()
            },
            children: qw("general:create")
          }), zw && (0, iw.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": od || void 0,
            children: (0, iw.jsx)(Nw.e, {
              label: "customLobby:showAdvancedOptions",
              disabled: od,
              onLabelClick: () => {
                Fw(!Gw)
              },
              children: (0, iw.jsx)(Nw.d, {
                checked: Gw,
                setChecked: Fw
              })
            })
          }), kw && (0, iw.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: kw
          })]
        })]
      })
    }
  },
  39530: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ww
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(66),
      vw = xw(2470),
      Ow = xw(1446);

    function Ww(ww) {
      let {
        locked: dw,
        children: xw
      } = ww;
      const sw = (0, ow.useRef)(null),
        Ww = (0, vw.e)(sw, "y");
      return (0, Ow.jsx)("div", {
        ref: sw,
        className: Kw()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Ww.before,
          CreateCustomLobbyBodyMoreBelow: Ww.after
        }),
        "data-pad-ignore": dw || void 0,
        children: xw
      })
    }
  },
  39525: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => bw,
      c: () => Dw
    });
    var sw = xw(66),
      Kw = xw(1897),
      ow = xw(1567),
      vw = xw(2059),
      Ow = xw(7081),
      Ww = xw(8643),
      Sw = xw(1649),
      Cw = xw(1685),
      Hw = xw(1446);

    function bw(ww) {
      let {
        loading: dw,
        schematics: xw,
        onSchematicPicked: sw,
        selectedSchematicIdList: Kw = [],
        disableAutoExport: Ww
      } = ww;
      const {
        t: Sw
      } = (0, ow.I)();
      return (0, Hw.jsxs)("div", {
        className: "SchematicList",
        children: [dw && (0, Hw.jsx)(vw.b, {}), !dw && 0 === xw.length && (0, Hw.jsx)("div", {
          className: "NoSchematicsText",
          children: Sw("worldBuilder:noSavedSchematic")
        }), !dw && xw.map((ww => (0, Hw.jsx)(Ow.i, {
          source: {
            type: "schematic",
            schematic: ww
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            sw(ww)
          },
          isSelected: Kw.includes(ww.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: ww.isAutoExported && Ww,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, ww.schematicId)))]
      })
    }

    function mw(ww) {
      let {
        ownedSchematics: dw,
        currentWorldSchematicId: xw,
        onClose: Kw
      } = ww;
      const {
        t: vw
      } = (0, ow.I)(), [Ow, mw] = (0, sw.useState)(null);
      return (0, Hw.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === Ow && (0, Hw.jsxs)(Hw.Fragment, {
          children: [(0, Hw.jsx)(Cw.d, {
            role: "heading",
            "aria-level": 1,
            children: vw("worldBuilder:schematicList")
          }), (0, Hw.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, Hw.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: vw("worldBuilder:clickSchematicForOptions")
            }), (0, Hw.jsx)(Sw.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, Hw.jsx)(bw, {
                loading: !1,
                schematics: dw,
                onSchematicPicked: ww => {
                  mw(ww)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== Ow && (0, Hw.jsx)(Ww.g, {
          schematic: Ow,
          inSourceWorld: Ow.schematicId === xw,
          onSchematicUpdate: ww => {
            mw(ww)
          },
          onClose: () => {
            mw(null), Kw()
          }
        })]
      })
    }

    function Dw(ww) {
      let {
        ownedSchematics: dw,
        currentWorldSchematicId: xw,
        onClose: sw
      } = ww;
      Kw.NotificationProvider.showCustomPopup({
        body: ww => (0, Hw.jsx)(mw, {
          ownedSchematics: dw,
          currentWorldSchematicId: xw,
          onClose: ww
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: sw,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8621: (ww, dw, xw) => {
    xw.d(dw, {
      c: () => bw
    });
    var sw = xw(1412),
      Kw = xw.n(sw),
      ow = xw(1943),
      vw = xw(2059),
      Ow = xw(5902),
      Ww = xw(879),
      Sw = xw(5874),
      Cw = xw(7122),
      Hw = xw(1446);

    function bw(ww) {
      let {
        game: dw,
        defer: xw = !1
      } = ww;
      const sw = (0, Ww.is99NightsCrazyGamesBundle)() ? "large" : "small",
        bw = (0, Sw.f)(dw, sw),
        mw = (0, Ow.g)(bw, {
          defer: xw
        }),
        Dw = void 0 !== mw.blurhash;
      return (0, Hw.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [mw.isLoading && !Dw && (0, Hw.jsx)(vw.b, {
          loaderType: "Secondary"
        }), !mw.failed && (null !== mw.src || Dw) && (0, Hw.jsx)("div", {
          className: Kw()("SchematicImage", Cw.i, {
            SchematicImageFadeIn: mw.fadeIn && !Dw
          }),
          style: (0, Cw.e)(mw),
          children: (0, Hw.jsx)(Cw.d, {
            image: mw
          })
        }), mw.failed && (0, Hw.jsx)("div", {
          className: "SchematicImageError",
          children: (0, Hw.jsx)(ow.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8733: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => tw
    });
    var sw = xw(66),
      Kw = xw(1412),
      ow = xw.n(Kw),
      vw = xw(8704),
      Ow = xw(2059),
      Ww = xw(1567),
      Sw = xw(6709),
      Cw = xw(6876),
      Hw = xw(1943),
      bw = xw(6713),
      mw = xw(8739),
      Dw = xw(8755),
      Yw = xw(1446);

    function tw(ww) {
      let {
        folderName: dw,
        onTexturePackUpdated: Kw,
        disabled: tw = !1,
        maxFileSizeMb: Mw,
        packOwner: nw
      } = ww;
      const {
        t: Vw
      } = (0, Ww.I)(), [Iw, Nw] = (0, sw.useState)(!1), [Pw, yw] = (0, sw.useState)(null), [Ew, fw] = (0, sw.useState)([]), Jw = (0, sw.useRef)(null);
      async function pw(ww) {
        Nw(!0), fw([]), Jw.current = null;
        try {
          const {
            texturePackJson: dw,
            warnings: sw
          } = await (0, Sw.l)(ww);
          if ("customGame" === nw && (0, Cw.g)(dw)) return void yw(Vw(Cw.c));
          if (void 0 !== Mw) {
            const ww = JSON.stringify(dw).length / 1048576;
            if (ww > Mw) return void yw(Vw("customTexturePack:packTooBig", {
              size: ww.toFixed(1),
              max: Mw
            }))
          }
          yw(null);
          const ow = sw.map((ww => {
            let {
              translationKey: dw,
              params: xw
            } = ww;
            return (0, mw.i)(Vw, dw, xw)
          }));
          fw(ow), Kw(dw), Jw.current = dw,
            function(ww, dw) {
              const sw = ww.modelOverrides;
              sw && xw.e(301).then((() => xw(40151))).then((xw => {
                let {
                  packDisplayName: Kw,
                  refusedPackModels: ow,
                  packModelSummary: vw
                } = xw;
                const Ow = Kw(ww.metaData),
                  Ww = vw(Ow, ow(Ow, sw, !1));
                Ww && dw(Ww)
              })).catch((ww => {
                console.error("Checking the texture pack's models failed:", ww)
              }))
            }(dw, (ww => {
              Jw.current === dw && fw([...ow, ww])
            }))
        } catch (dw) {
          if (dw instanceof bw.d) {
            const ww = "customTexturePack:invalidPack" !== dw.translationKey || (0, Dw.g)() ? dw.translationKey : "customTexturePack:invalidPackZip";
            yw((0, mw.i)(Vw, ww, dw.params))
          } else console.error("Couldn't read the texture pack", dw), yw(Vw("customTexturePack:errorTitle"))
        } finally {
          Nw(!1)
        }
      }
      const {
        getRootProps: Tw,
        getInputProps: Uw,
        isDragActive: iw,
        open: aw
      } = (0, vw.c)({
        onDrop: pw,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: tw
      });
      return (0, Yw.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, Yw.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [Vw("settingsMenu:customTextureWarning"), ".", (0, Yw.jsx)("br", {}), Vw("settingsMenu:viewDocumentation"), ":", " ", (0, Yw.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Pw && (0, Yw.jsxs)("div", {
          className: "CustomTextureError",
          children: [Vw("general:error"), ": ", Pw]
        }), Ew.length > 0 && (0, Yw.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, Yw.jsx)("div", {
            children: Vw("customTexturePack:loadedWithSkips")
          }), Ew.map((ww => (0, Yw.jsx)("div", {
            children: ww
          }, ww)))]
        }), (0, Yw.jsxs)("div", {
          ...Tw({
            className: ow()("CustomTextureFolderUpload", {
              ActiveDrag: iw,
              Disabled: tw
            })
          }),
          children: [(0, Yw.jsx)("input", {
            ...Uw({
              webkitdirectory: "true"
            })
          }), Iw && (0, Yw.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, Yw.jsx)(Ow.b, {})
          }), !Iw && !iw && dw && (0, Yw.jsxs)(Yw.Fragment, {
            children: [(0, Yw.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, Yw.jsx)(Hw.b, {
                name: "folder-image"
              })
            }), (0, Yw.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: dw
            })]
          }), !Iw && (iw || !dw) && (0, Yw.jsxs)(Yw.Fragment, {
            children: [(0, Yw.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, Yw.jsx)(Hw.b, {
                name: "up-from-bracket"
              })
            }), (0, Yw.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: Vw((0, Dw.g)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !Iw && (0, Yw.jsx)(Dw.d, {
            disabled: tw,
            openFolderPicker: aw,
            onFiles: ww => {
              pw(ww)
            }
          })]
        })]
      })
    }
  },
  8755: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => Cw,
      g: () => Sw
    });
    var sw = xw(66),
      Kw = xw(2053),
      ow = xw(1567),
      vw = xw(106),
      Ow = xw(6629),
      Ww = xw(1446);

    function Sw() {
      return !(0, vw.isMobile)()
    }

    function Cw(ww) {
      let {
        disabled: dw,
        openFolderPicker: xw,
        onFiles: vw
      } = ww;
      const {
        t: Cw
      } = (0, ow.I)(), Hw = (0, sw.useRef)(null);
      return (0, Ww.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Ww.jsx)("input", {
          ref: Hw,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(ww) {
            const dw = Array.from(ww.target.files);
            ww.target.value = "", vw(dw)
          }
        }), Sw() && (0, Ww.jsx)(Kw.f, {
          disabled: dw,
          onClick: xw,
          children: Cw("general:chooseFolder")
        }), (0, Ww.jsx)(Kw.f, {
          disabled: dw,
          onClick: () => {
            (0, Ow.g)(Hw.current)
          },
          children: Cw("general:chooseZip")
        })]
      })
    }
  },
  8729: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => Yw,
      h: () => tw
    });
    var sw = xw(6709),
      Kw = xw(3246),
      ow = xw(66),
      vw = xw(1412),
      Ow = xw.n(vw),
      Ww = xw(1649),
      Sw = xw(2059),
      Cw = xw(6703),
      Hw = xw(1897),
      bw = xw(8733),
      mw = xw(8761),
      Dw = xw(1446);

    function Yw() {
      var ww;
      const [, dw] = (0, ow.useReducer)((ww => ww + 1), 0);

      function xw(ww) {
        Cw.b.setFromJson(ww, "player");
        const xw = Cw.b.saveTexturePack(),
          sw = Cw.b.toJson();
        xw.then((ww => {
          ww && (0, mw.d)(sw)
        })), dw()
      }
      async function vw(ww) {
        if (Cw.b.getId() !== ww.metaData.id) {
          if (Cw.b.getId() === Kw.r.CUSTOM && Cw.b.getFromFolderName()) {
            const ww = Hw.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await ww.getResult()) return
          }
          xw(ww)
        }
      }
      const Ow = sw.e,
        Ww = [Ow, ...Object.values(Kw.r).filter((ww => ww !== Ow))];
      return (0, Dw.jsx)(Dw.Fragment, {
        children: (0, Dw.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Dw.jsx)("div", {
            className: "TexturePackList",
            children: Ww.map((ww => (0, Dw.jsx)(tw, {
              id: ww,
              isSelected: ww === Cw.b.getId(),
              setSelected: vw
            }, ww)))
          }), Cw.b.getId() === Kw.r.CUSTOM && (0, Dw.jsx)(bw.e, {
            folderName: null !== (ww = Cw.b.getFromFolderName()) && void 0 !== ww ? ww : null,
            onTexturePackUpdated: function(ww) {
              xw(ww)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function tw(ww) {
      let {
        id: dw,
        isSelected: xw,
        setSelected: vw,
        disabled: Cw = !1
      } = ww;
      const [Hw, bw] = (0, ow.useState)(!0), [mw, Yw] = (0, ow.useState)(""), [tw, Mw] = (0, ow.useState)(""), [nw, Vw] = (0, ow.useState)(""), Iw = (0, ow.useRef)({});
      return (0, ow.useEffect)((() => {
        (0, sw.k)(dw).then((ww => {
          var dw;
          ww && (Iw.current = ww, bw(!1), Yw(Iw.current.metaData.name), Mw(Iw.current.metaData.author), Vw(null !== (dw = Iw.current.metaData.previewImage) && void 0 !== dw ? dw : ""))
        })).catch((ww => {
          console.warn(`Failed to fetch texture pack ${dw}`, ww)
        }))
      }), [dw]), (0, Dw.jsxs)(Ww.e, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": Cw || void 0,
        className: Ow()("TexturePack", {
          Selected: xw,
          Custom: dw === Kw.r.CUSTOM,
          Disabled: Cw
        }),
        onClick: () => {
          Hw || Cw || vw(Iw.current)
        },
        children: [(0, Dw.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: nw ? `url(${nw})` : void 0
          }
        }), Hw && (0, Dw.jsx)("div", {
          className: "TexturePackName",
          children: (0, Dw.jsx)(Sw.b, {})
        }), !Hw && mw && (0, Dw.jsx)("div", {
          className: "TexturePackName",
          children: mw
        }), !Hw && tw && (0, Dw.jsx)("div", {
          className: "TexturePackAuthor",
          children: tw
        })]
      })
    }
  },
  8739: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Ow,
      e: () => vw,
      i: () => ow
    });
    var sw = xw(8742);
    const Kw = [ww => ww.strict ? "strict" : "nonStrict", ww => ww.program];

    function ow(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const sw = {};
      for (const Kw in xw) sw[Kw] = `\0${Kw}\0`;
      return ww(dw, sw).replace(/\0(\w+)\0/g, ((ww, dw) => xw[dw]))
    }

    function vw(ww) {
      return null === ww.file ? null : ww.line > 0 ? `${ww.file}:${ww.line}` : ww.file
    }

    function Ow(ww) {
      const dw = new Map(ww.map((ww => [Ww(ww).join("."), ww])));
      if (0 === dw.size) return [];
      const xw = Cw([...dw.values()]);
      return 0 === xw[0].length ? [] : xw
    }

    function Ww(ww) {
      return Kw.map((dw => dw(ww)))
    }
    const Sw = Kw.map((ww => new Set(sw.i.map(ww)).size));

    function Cw(ww) {
      const dw = Kw.map((dw => new Set(ww.map(dw)))),
        xw = dw.reduce(((ww, dw) => ww * dw.size), 1),
        sw = dw.every(((ww, dw) => 1 === ww.size || ww.size === Sw[dw]));
      if (xw === ww.length && sw) return [Kw.filter(((ww, xw) => 1 === dw[xw].size)).map((dw => dw(ww[0])))];
      let ow = null;
      for (let vw = 0; vw < Kw.length; vw++) {
        if (1 === dw[vw].size) continue;
        const xw = Hw(ww, Kw[vw]).flatMap(Cw);
        (null === ow || xw.length < ow.length) && (ow = xw)
      }
      return ow
    }

    function Hw(ww, dw) {
      const xw = new Map;
      for (const Kw of ww) {
        var sw;
        const ww = dw(Kw);
        xw.set(ww, [...null !== (sw = xw.get(ww)) && void 0 !== sw ? sw : [], Kw])
      }
      return [...xw.values()]
    }
  },
  39528: (ww, dw, xw) => {
    xw.d(dw, {
      b: () => Cw,
      c: () => Hw
    });
    var sw = xw(1649),
      Kw = (xw(66), xw(1412)),
      ow = xw.n(Kw),
      vw = xw(8669),
      Ow = xw(486),
      Ww = xw(1567),
      Sw = xw(1446);

    function Cw(ww) {
      let {
        value: dw,
        onChange: xw,
        showAll: Kw,
        disabled: Cw = !1
      } = ww;
      const {
        t: Hw
      } = (0, Ww.I)();
      return (0, Sw.jsxs)("div", {
        className: ow()("BloxdForm GamemodeForm", {
          BasicOptions: !Kw
        }),
        children: [(0, Sw.jsx)("div", {
          className: "SectionTitle",
          children: Hw("classic:defaultGamemode")
        }), (0, Sw.jsx)(sw.e, {
          level: 2,
          className: "SectionBody",
          children: vw.E.map((ww => Kw || (0, vw.x)(ww) ? (0, Sw.jsx)("button", {
            type: "button",
            className: ow()("WorldGamemode", {
              Selected: dw === ww
            }),
            disabled: Cw,
            onClick: () => {
              xw(ww)
            },
            style: {
              "--background-image": `url(${Ow.F[ww]})`
            },
            children: Ow.C[ww]
          }, ww) : null))
        })]
      })
    }

    function Hw(ww) {
      let {
        mapTypes: dw,
        value: xw,
        onChange: Kw,
        showAll: Cw,
        disabled: Hw = !1,
        children: bw
      } = ww;
      const {
        t: mw
      } = (0, Ww.I)();
      return (0, Sw.jsxs)("div", {
        className: ow()("BloxdForm MapTypeForm", {
          BasicOptions: !Cw
        }),
        children: [(0, Sw.jsx)("div", {
          className: "SectionTitle",
          children: mw("customLobby:mapType")
        }), (0, Sw.jsx)(sw.e, {
          level: 2,
          className: "SectionBody",
          children: dw.map((ww => Cw || (0, vw.z)(ww) ? (0, Sw.jsx)("button", {
            type: "button",
            className: ow()("MapType", {
              Selected: xw === ww
            }),
            disabled: Hw,
            onClick: () => {
              Kw(ww)
            },
            style: {
              "--background-image": `url(${Ow.q[ww]})`
            },
            children: Ow.n[ww]
          }, ww) : null))
        }), bw]
      })
    }
  },
  8742: (ww, dw, xw) => {
    xw.d(dw, {
      e: () => sw.h,
      i: () => Kw,
      l: () => sw.o
    });
    var sw = xw(8748);
    const Kw = [!1, !0].flatMap((ww => ["terrain", "liquid", "model", "sky"].map((dw => ({
      strict: ww,
      program: dw
    })))))
  },
  8763: (ww, dw, xw) => {
    function sw(ww, dw) {
      return vw(ww, dw)
    }

    function Kw(ww, dw) {
      return vw(ow(ww), ow(dw))
    }

    function ow(ww) {
      var dw, xw, sw, Kw, ow;
      return {
        textureOverrides: null !== (dw = ww.textureOverrides) && void 0 !== dw ? dw : {},
        modelOverrides: null !== (xw = ww.modelOverrides) && void 0 !== xw ? xw : {},
        skyBoxes: null !== (sw = ww.skyBoxes) && void 0 !== sw ? sw : {},
        customCss: null !== (Kw = ww.customCss) && void 0 !== Kw ? Kw : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (ow = ww.animations) && void 0 !== ow ? ow : {}
      }
    }

    function vw(ww, dw) {
      if (ww === dw) return !0;
      if ("object" !== typeof ww || "object" !== typeof dw || null === ww || null === dw || Array.isArray(ww) !== Array.isArray(dw)) return !1;
      const xw = ww,
        sw = dw,
        Kw = Object.keys(xw);
      return Kw.length === Object.keys(sw).length && Kw.every((ww => Object.prototype.hasOwnProperty.call(sw, ww) && vw(xw[ww], sw[ww])))
    }
    xw.d(dw, {
      d: () => Kw,
      e: () => sw
    })
  },
  8761: (ww, dw, xw) => {
    xw.d(dw, {
      d: () => vw,
      f: () => Ow
    });
    var sw = xw(3246),
      Kw = xw(8763);
    let ow = null;

    function vw(ww) {
      ow = {
        pack: ww.metaData.id === sw.c ? null : ww
      }
    }

    function Ow(ww) {
      return !(null === ow || !(0, Kw.e)(ow.pack, ww)) && (ow = null, !0)
    }
  },
  8669: (ww, dw, xw) => {
    xw.d(dw, {
      B: () => ow,
      E: () => Ow,
      H: () => Sw,
      b: () => vw,
      f: () => Kw,
      j: () => Hw,
      l: () => bw,
      m: () => tw,
      q: () => Ww,
      r: () => sw,
      t: () => mw,
      x: () => Dw,
      z: () => Yw
    });
    const sw = ["public", "unlisted", "private"],
      Kw = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      ow = 20,
      vw = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      Ow = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Ww = ["default", "customSchematic"],
      Sw = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      Cw = ["survival", "peaceful", "creative"],
      Hw = ["default", "flat", "twoDimensions", "skyGrid"],
      bw = ["dayNight", "fallDamage", "survivalGuns"],
      mw = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Dw(ww) {
      return Cw.includes(ww)
    }

    function Yw(ww) {
      return Hw.includes(ww)
    }
    const tw = ["global", "perLobby", "none"]
  },
  8716: (ww, dw, xw) => {
    var sw = xw(8718);

    function Kw() {}

    function ow() {}
    ow.resetWarningCache = Kw, ww.exports = function() {
      function ww(ww, dw, xw, Kw, ow, vw) {
        if (vw !== sw) {
          var Ow = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw Ow.name = "Invariant Violation", Ow
        }
      }

      function dw() {
        return ww
      }
      ww.isRequired = ww;
      var xw = {
        array: ww,
        bigint: ww,
        bool: ww,
        func: ww,
        number: ww,
        object: ww,
        string: ww,
        symbol: ww,
        any: ww,
        arrayOf: dw,
        element: ww,
        elementType: ww,
        instanceOf: dw,
        node: ww,
        objectOf: dw,
        oneOf: dw,
        oneOfType: dw,
        shape: dw,
        exact: dw,
        checkPropTypes: ow,
        resetWarningCache: Kw
      };
      return xw.PropTypes = xw, xw
    }
  },
  8708: (ww, dw, xw) => {
    ww.exports = xw(8716)()
  },
  8718: ww => {
    ww.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  39523: () => {},
  8748: (ww, dw, xw) => {
    xw.d(dw, {
      A: () => bw,
      b: () => Ow,
      f: () => vw,
      h: () => sw,
      l: () => Yw,
      m: () => Hw,
      o: () => Kw,
      s: () => ow,
      u: () => Sw,
      w: () => Cw
    });
    const sw = 5;

    function Kw(ww) {
      return ww === sw
    }

    function ow(ww) {
      return [...ww.features]
    }
    const vw = 262144,
      Ow = 256,
      Ww = 256;

    function Sw(ww) {
      if ("object" !== typeof ww || null === ww || Array.isArray(ww)) return "The pack has no files.";
      const dw = [];
      for (const [xw, sw] of Object.entries(ww)) {
        if ("string" !== typeof sw) return `${xw} isn't text.`;
        dw.push({
          path: xw,
          source: sw
        })
      }
      return dw.sort(((ww, dw) => Hw(ww.path, dw.path))),
        function(ww) {
          if (0 === ww.length) return "The pack has no .wgsl files.";
          if (ww.length > Ow) return `The pack has more than ${Ow} .wgsl files.`;
          const dw = new Set;
          for (const {
              path: xw
            }
            of ww) {
            const ww = mw(xw);
            if (null !== ww) return ww;
            if (dw.has(xw)) return `The pack has two files at ${xw}.`;
            dw.add(xw)
          }
          return bw(ww) > vw ? `The pack's .wgsl files are over ${vw/1024} KB in total.` : null
        }(dw) ?? dw
    }

    function Cw(ww) {
      const dw = {};
      for (const xw of ww) dw[xw.path] = xw.source;
      return dw
    }

    function Hw(ww, dw) {
      return ww < dw ? -1 : ww > dw ? 1 : 0
    }

    function bw(ww) {
      const dw = new TextEncoder;
      let xw = 0;
      for (const {
          source: sw
        }
        of ww) xw += dw.encode(sw).byteLength;
      return xw
    }

    function mw(ww) {
      if (!ww.toLowerCase().endsWith(".wgsl")) return `${ww} isn't a .wgsl file.`;
      if (ww.length > Ww) return `A file path is over ${Ww} characters.`;
      if (ww.includes("\\") || /[\u0000-\u001f]/.test(ww)) return `${ww} isn't a valid file path.`;
      return ww.split("/").some((ww => "" === ww || "." === ww || ".." === ww)) ? `${ww} isn't a valid file path.` : null
    }
    const Dw = /^(.*)\[rot\[([1-4])$/;

    function Yw(ww, dw) {
      let xw = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const sw = new Map;
      dw.forEach(((ww, dw) => {
        let {
          numAnimStates: xw,
          animStartIdx: Kw
        } = ww;
        for (let ow = 1; ow < xw; ow++) sw.set(Kw + ow - 1, dw)
      }));
      const Kw = Object.entries(ww),
        ow = new Map;
      for (const [Yw, tw] of Kw) {
        const ww = Dw.exec(Yw);
        "1" === ww?.[2] && ow.set(ww[1], tw + 1)
      }
      const vw = ww => {
          const dw = Dw.exec(ww);
          return dw && ow.has(dw[1]) ? {
            root: dw[1],
            rotation: Number(dw[2]) - 1
          } : null
        },
        Ow = new Set(Kw.map((ww => {
          let [dw] = ww;
          return vw(dw)?.root ?? dw
        }))),
        Ww = (ww, xw) => {
          const sw = ww.replace(/_?0$/, "");
          return (dw[xw]?.numAnimStates ?? 0) > 1 && !Ow.has(sw) ? sw : ww
        },
        Sw = new Map;
      for (const [Dw, Yw] of Kw) Sw.set(Yw, Ww(vw(Dw)?.root ?? Dw, Yw));
      const Cw = Kw.reduce(((ww, dw) => {
          let [, xw] = dw;
          return Math.max(ww, xw + 1)
        }), 0),
        Hw = Array.from({
          length: Cw
        }, ((ww, dw) => ({
          id: dw + 1,
          rotation: 0
        }))),
        bw = new Map,
        mw = new Map;
      for (const [Dw, Yw] of Kw) {
        const ww = vw(Dw),
          dw = sw.get(Yw);
        if (void 0 !== dw) {
          const xw = Sw.get(dw);
          mw.set(Dw, {
            name: Dw,
            texture: xw,
            kind: "frame"
          }), ww && !mw.has(ww.root) && mw.set(ww.root, {
            name: ww.root,
            texture: xw,
            kind: "frame"
          });
          continue
        }
        const xw = Sw.get(Yw),
          Kw = ww?.root ?? Dw;
        if (xw !== Kw && mw.set(Kw, {
            name: Kw,
            texture: xw,
            kind: "frame"
          }), ww) {
          const dw = ow.get(ww.root);
          Hw[Yw] = {
            id: dw,
            rotation: ww.rotation
          }, bw.set(xw, dw), mw.set(Dw, {
            name: Dw,
            texture: xw,
            kind: "rotation"
          })
        } else bw.set(xw, Yw + 1)
      }
      for (const Dw of bw.keys()) mw.delete(Dw);
      for (const [Dw, Yw] of xw) {
        const ww = bw.get(Yw);
        void 0 === ww || bw.has(Dw) || (bw.set(Dw, ww), mw.delete(Dw))
      }
      return {
        named: [...bw].sort(((ww, dw) => {
          let [xw] = ww, [sw] = dw;
          return xw < sw ? -1 : xw > sw ? 1 : 0
        })).map((ww => {
          let [dw, xw] = ww;
          return {
            name: dw,
            id: xw
          }
        })),
        aliases: [...mw.values()],
        layers: Hw
      }
    }
  }
};
Object.freeze(modules);
for (const ww in modules) Object.freeze(modules[ww]);