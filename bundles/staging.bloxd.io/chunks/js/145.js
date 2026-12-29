export const id = 145;
export const ids = [145, 150];
export const modules = {
  39392: (hh, bh, Bh) => {
    Bh.r(bh), Bh.d(bh, {
      CreateCustomLobby: () => Sh
    });
    var xh = Bh(1546),
      Vh = (Bh(39396), Bh(8533)),
      kh = Bh(52),
      Oh = Bh(2240),
      vh = Bh(1326),
      Zh = Bh.n(vh),
      Rh = Bh(5858),
      nh = Bh(1391),
      oh = Bh(1473),
      Wh = Bh(3127),
      Th = Bh(1924),
      Hh = Bh(39404),
      th = Bh(1467),
      fh = Bh(101),
      Xh = Bh(1974),
      Kh = Bh(19),
      mh = Bh(1931),
      wh = Bh(419),
      lh = Bh(8523),
      Ch = Bh(104),
      ih = Bh(747),
      Yh = Bh(734),
      Qh = Bh(8530),
      Lh = Bh(1835),
      ph = Bh(39413),
      dh = Bh(39416),
      Ih = Bh(1569),
      Jh = Bh(1364);

    function Sh(hh) {
      var bh, Bh, vh, Sh;
      let {
        gameNameWithVariation: ah,
        close: Nh,
        initialDefaultGamemode: gh
      } = hh;
      const {
        t: Fh
      } = (0, th.D)(), sh = (0, Xh.useNavigatePreserveSearch)(), [qh, zh] = (0, kh.useState)("Enter"), [ch, Dh] = (0, kh.useState)(""), jh = kh.useRef(null), eh = null === (bh = Ch.e[ah]) || void 0 === bh ? void 0 : bh.showWorldsInsteadOfCustomLobbies, Gh = eh ? 1 : null === (Bh = Ch.e[ah]) || void 0 === Bh ? void 0 : Bh.customLobbyCustomSchematicLimit, [yh, Ph] = (0, kh.useState)(!eh);
      gh || (gh = "classic_creative" === ah || "classic_creativeFlat" === ah ? "creative" : "classic" === ah ? "peaceful" : "survival");
      const rh = {
        baseOptions: {
          gameNameWithVariation: eh ? "classic" : ah,
          name: "",
          visibility: "unlisted"
        },
        listedOptions: {
          description: "",
          color: "",
          emojis: ""
        },
        mapOptions: {
          mapType: "classic_creativeFlat" === ah ? "flat" : "default",
          schematicIdList: []
        },
        worldOptions: null
      };
      eh && (rh.worldOptions = {
        defaultGamemode: gh,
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
      const [Uh, Ah] = (0, kh.useState)(rh), [Mh, Eh] = (0, kh.useState)(null);

      function uh(hh, bh) {
        Ah({
          ...Uh,
          baseOptions: {
            ...Uh.baseOptions,
            [hh]: bh
          }
        })
      }

      function hb(hh, bh) {
        Ah({
          ...Uh,
          listedOptions: {
            ...Uh.listedOptions,
            [hh]: bh
          }
        })
      }

      function bb(hh, bh) {
        Ah({
          ...Uh,
          worldOptions: {
            ...Uh.worldOptions,
            [hh]: bh
          }
        })
      }

      function Bb(hh) {
        Ah({
          ...Uh,
          mapOptions: {
            ...Uh.mapOptions,
            ...hh
          }
        })
      }(0, kh.useEffect)((() => {
        Wh.e.getNewStarterName().then((hh => {
          Ah((bh => "" !== bh.baseOptions.name ? bh : {
            ...bh,
            baseOptions: {
              ...bh.baseOptions,
              name: hh
            }
          }))
        })).catch((hh => {
          console.error("Error getting new starter name:", hh)
        }))
      }), []), (0, kh.useEffect)((() => {
        "customSchematic" === Uh.mapOptions.mapType && null === Mh && (0, nh.postJsonWithMetricsCookiesAndJsonResponse)(`${oh.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
          retries: 0,
          minTimeout: 3e3
        }).then((hh => {
          Eh(hh)
        }))
      }), [Uh.mapOptions.mapType, Mh]);
      const xb = {
          tpRequests: {
            isEnabled: () => !Uh.worldOptions.disableTpRequests,
            vI: hh => {
              bb("disableTpRequests", !hh)
            }
          },
          spawnProtection: {
            isEnabled: () => Uh.worldOptions.spawnProtection,
            vI: hh => {
              bb("spawnProtection", hh)
            }
          },
          spawnReset: {
            isEnabled: () => Uh.worldOptions.enableSpawnReset,
            vI: hh => {
              bb("enableSpawnReset", hh)
            }
          },
          smpMarketplace: {
            isEnabled: () => Uh.worldOptions.enableSmpMarketplace,
            vI: hh => {
              bb("enableSmpMarketplace", hh)
            }
          },
          survivalGuns: {
            isEnabled: () => Uh.worldOptions.enableSurvivalGuns,
            vI: hh => {
              bb("enableSurvivalGuns", hh)
            }
          },
          fallDamage: {
            isEnabled: () => !Uh.worldOptions.disableFallDamage,
            vI: hh => {
              bb("disableFallDamage", !hh)
            }
          },
          dayNight: {
            isEnabled: () => Uh.worldOptions.enableDayNight,
            vI: hh => {
              bb("enableDayNight", hh)
            }
          }
        },
        Vb = "Enter" !== qh,
        kb = (0, Jh.jsx)(lh.e, {
          className: "NameInput",
          label: "general:name",
          disabled: "Enter" !== qh,
          children: (0, Jh.jsx)(Oh.b, {
            domRef: jh,
            onValueChange: (hh, bh) => {
              const Bh = (0, Yh._)(hh);
              uh("name", Bh), jh.current.value = Bh
            },
            maxLength: Yh.z,
            defaultValue: Uh.baseOptions.name
          })
        });
      return (0, Jh.jsxs)("div", {
        className: Zh()("CreateCustomLobby", {
          CreateCustomLobbySuccess: "Success" === qh,
          AdvancedMode: yh
        }),
        children: [(0, Jh.jsx)(Ih.e, {
          children: Fh(eh ? "homePage:createWorld" : "homePage:createCustomLobby")
        }), "Success" === qh && (0, Jh.jsxs)("div", {
          className: "CreateCustomLobbySuccessOverlay",
          children: [(0, Jh.jsxs)("div", {
            className: "CreateCustomLobbySuccessTitle FullyFancyText AnimFadeInScaleUp",
            children: [(0, Jh.jsx)(Lh.b, {
              name: "check"
            }), (0, Jh.jsx)(mh.d, {})]
          }), (0, Jh.jsx)("div", {
            className: "CreateCustomLobbySuccessButtons AnimFadeInScaleUp",
            children: (0, Jh.jsx)(Th.l, {
              padDefaultFocus: !0,
              onClick: () => {
                (0, Kh.l)("worldCreation"), sh((0, fh.d)(ah, Uh.baseOptions.name))
              },
              children: Fh("homePage:joinLobbyName", {
                lobbyName: Uh.baseOptions.name
              })
            })
          })]
        }), (0, Jh.jsx)(dh.d, {
          locked: Vb,
          children: (0, Jh.jsxs)("div", {
            className: "CreateCustomLobbyFields",
            children: [!yh && kb, yh && (0, Jh.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Jh.jsx)("div", {
                className: "SectionTitle",
                children: Fh("customLobby:generalOptions")
              }), (0, Jh.jsxs)(xh.c, {
                level: 2,
                className: "SectionBody",
                children: [kb, (0, Jh.jsx)(lh.e, {
                  label: "customLobby:visibility",
                  circleInfoText: Fh("customLobby:visibilityDescription"),
                  disabled: "Enter" !== qh,
                  children: (0, Jh.jsx)(Rh.e, {
                    options: Vh.u.map((hh => ({
                      value: hh,
                      label: Vh.f[hh]
                    }))),
                    value: Uh.baseOptions.visibility,
                    onChange: hh => {
                      uh("visibility", hh.value)
                    }
                  })
                })]
              })]
            }), eh && (0, Jh.jsx)(ph.b, {
              value: Uh.worldOptions.defaultGamemode,
              onChange: hh => {
                bb("defaultGamemode", hh)
              },
              showAll: yh,
              disabled: Vb
            }), (eh || !(0, wh.K)(Gh) && Gh > 0) && (0, Jh.jsx)(ph.f, {
              mapTypes: eh ? Vh.H : Vh.q,
              value: Uh.mapOptions.mapType,
              onChange: hh => {
                const bh = {
                  mapType: hh
                };
                "customSchematic" !== hh && (bh.schematicIdList = []), Bb(bh)
              },
              showAll: yh,
              disabled: Vb,
              children: "customSchematic" === Uh.mapOptions.mapType && (0, Jh.jsxs)(Jh.Fragment, {
                children: [(0, Jh.jsxs)("div", {
                  className: "SchematicListTitle AnimFadeIn",
                  children: [eh && Fh("customLobby:selectWorldSchematic"), !eh && Fh("customLobby:selectCustomLobbySchematics", {
                    schematicLimit: Gh
                  })]
                }), (0, Jh.jsx)("div", {
                  className: Zh()("SchematicListContainer AnimFadeIn", {
                    SchematicListContainerDisabled: "Enter" !== qh
                  }),
                  children: (0, Jh.jsx)(Hh.e, {
                    loading: null === Mh,
                    schematics: null !== Mh && void 0 !== Mh ? Mh : [],
                    onSchematicPicked: function(hh) {
                      const bh = Uh.mapOptions.schematicIdList;
                      if (bh.includes(hh.schematicId)) Bb({
                        schematicIdList: bh.filter((bh => bh !== hh.schematicId))
                      });
                      else {
                        if (Gh && Uh.mapOptions.schematicIdList.length >= Gh) return;
                        Bb({
                          schematicIdList: [...Uh.mapOptions.schematicIdList, hh.schematicId]
                        })
                      }
                    },
                    selectedSchematicIdList: Uh.mapOptions.schematicIdList,
                    disableAutoExport: !0
                  })
                })]
              })
            }), yh && (0, Jh.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Jh.jsx)("div", {
                className: "SectionTitle",
                children: Fh("customLobby:listedOptions")
              }), (0, Jh.jsxs)(xh.c, {
                level: 2,
                className: "SectionBody",
                children: [(0, Jh.jsx)(lh.e, {
                  label: "general:description",
                  className: "CustomLobbyDescription",
                  disabled: "Enter" !== qh,
                  children: (0, Jh.jsx)(Oh.b, {
                    onValueChange: (hh, bh) => {
                      hb("description", hh)
                    },
                    maxLength: 100,
                    defaultValue: Uh.listedOptions.description
                  })
                }), (0, Jh.jsx)(lh.e, {
                  label: "general:color",
                  circleInfoText: "customLobby:lobbyColorDescription",
                  disabled: "Enter" !== qh,
                  children: (0, Jh.jsx)(xh.c, {
                    level: 2,
                    surface: "panel",
                    className: "OtherInput",
                    children: (0, Jh.jsx)("input", {
                      type: "color",
                      value: Uh.listedOptions.color,
                      onChange: hh => {
                        hb("color", hh.target.value)
                      }
                    })
                  })
                }), (0, Jh.jsx)(lh.e, {
                  label: "general:emojis",
                  circleInfoText: "customLobby:lobbyEmojisDescription",
                  disabled: "Enter" !== qh,
                  children: (0, Jh.jsx)(Oh.b, {
                    onValueChange: (hh, bh) => {
                      hb("emojis", hh)
                    },
                    maxLength: 6,
                    defaultValue: Uh.listedOptions.emojis
                  })
                })]
              })]
            }), yh && eh && (0, Jh.jsxs)("div", {
              className: "BloxdForm",
              children: [(0, Jh.jsx)("div", {
                className: "SectionTitle",
                children: Fh("customLobby:advancedOptions")
              }), (0, Jh.jsxs)(xh.c, {
                level: 2,
                className: "SectionBody",
                children: [(0, Jh.jsx)(lh.e, {
                  label: "classic:worldGenSeed",
                  disabled: "Enter" !== qh,
                  children: (0, Jh.jsx)(Oh.b, {
                    onValueChange: (hh, bh) => {
                      bb("worldGenSeed", hh)
                    },
                    maxLength: Yh.z
                  })
                }), (0, Jh.jsx)(lh.e, {
                  label: "classic:disableProtectors",
                  disabled: "Enter" !== qh,
                  children: (0, Jh.jsx)(lh.d, {
                    checked: Uh.worldOptions.disableProtectors,
                    setChecked: hh => {
                      bb("disableProtectors", hh)
                    }
                  })
                }), (0, Jh.jsx)(lh.e, {
                  label: "classic:disableTribeCreation",
                  disabled: "Enter" !== qh,
                  children: (0, Jh.jsx)(lh.d, {
                    checked: Uh.worldOptions.disableTribeCreation,
                    setChecked: hh => {
                      bb("disableTribeCreation", hh)
                    }
                  })
                }), (0, Jh.jsx)(lh.e, {
                  label: "classic:voidDeathHeight",
                  circleInfoText: "classic:voidDeathHeightDescription",
                  disabled: "Enter" !== qh,
                  children: (0, Jh.jsx)("input", {
                    type: "number",
                    max: ih.O,
                    value: null !== (vh = Uh.worldOptions.voidDeathHeight) && void 0 !== vh ? vh : "",
                    onChange: hh => {
                      const bh = parseInt(hh.target.value);
                      bb("voidDeathHeight", isNaN(bh) ? null : bh)
                    }
                  })
                }), (0, Jh.jsx)(lh.e, {
                  label: "classic:disableLobbySpawn",
                  disabled: "Enter" !== qh,
                  children: (0, Jh.jsx)(lh.d, {
                    checked: Uh.worldOptions.disableLobbySpawn,
                    setChecked: hh => {
                      bb("disableLobbySpawn", hh)
                    }
                  })
                }), (0, Jh.jsx)(lh.e, {
                  label: "classic:worldBorder",
                  circleInfoText: "classic:worldBorderDescription",
                  disabled: "Enter" !== qh,
                  children: (0, Jh.jsx)("input", {
                    type: "number",
                    min: ih.V,
                    max: ih.R,
                    value: null !== (Sh = Uh.worldOptions.worldBorder) && void 0 !== Sh ? Sh : "",
                    onChange: hh => {
                      const bh = parseInt(hh.target.value);
                      bb("worldBorder", isNaN(bh) ? null : bh)
                    }
                  })
                }), (0, Jh.jsx)(lh.e, {
                  label: "classic:disableMobs",
                  disabled: "Enter" !== qh,
                  children: (0, Jh.jsx)(lh.d, {
                    checked: Uh.worldOptions.disableMobs,
                    setChecked: hh => {
                      bb("disableMobs", hh)
                    }
                  })
                }), (0, Jh.jsx)(lh.e, {
                  label: "classic:disableReplays",
                  circleInfoText: "classic:disableReplaysDescription",
                  disabled: "Enter" !== qh,
                  children: (0, Jh.jsx)(lh.d, {
                    checked: !0 === Uh.worldOptions.disableReplays,
                    setChecked: hh => {
                      bb("disableReplays", hh)
                    }
                  })
                })]
              })]
            }), eh && (0, Jh.jsx)(Qh.b, {
              callbacks: xb,
              disabled: "Enter" !== qh,
              advancedMode: yh
            })]
          })
        }), (0, Jh.jsxs)("div", {
          className: "CreateCustomLobbyFooter",
          children: [(0, Jh.jsx)(Th.l, {
            className: "CreateCustomLobbyButton",
            padDefaultFocus: !0,
            loading: "Enter" !== qh,
            onClick: () => {
              !async function() {
                if ("Enter" === qh) {
                  zh("Loading"), Dh("");
                  try {
                    await Wh.e.createCustomLobby(Uh), zh("Success")
                  } catch (hh) {
                    Dh(hh.message), console.error(hh.message), zh("Enter")
                  }
                }
              }()
            },
            children: Fh("general:create")
          }), eh && (0, Jh.jsx)("div", {
            className: "CreateCustomLobbyAdvancedToggle",
            "data-pad-ignore": Vb || void 0,
            children: (0, Jh.jsx)(lh.e, {
              label: "customLobby:showAdvancedOptions",
              disabled: Vb,
              onLabelClick: () => {
                Ph(!yh)
              },
              children: (0, Jh.jsx)(lh.d, {
                checked: yh,
                setChecked: Ph
              })
            })
          }), ch && (0, Jh.jsx)("div", {
            className: "CreateCustomLobbyError AnimFadeInScaleUp",
            children: ch
          })]
        })]
      })
    }
  },
  39416: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Zh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(52),
      Oh = Bh(2260),
      vh = Bh(1364);

    function Zh(hh) {
      let {
        locked: bh,
        children: Bh
      } = hh;
      const xh = (0, kh.useRef)(null),
        Zh = (0, Oh.k)(xh, "y");
      return (0, vh.jsx)("div", {
        ref: xh,
        className: Vh()("CreateCustomLobbyBody", {
          CreateCustomLobbyBodyMoreAbove: Zh.before,
          CreateCustomLobbyBodyMoreBelow: Zh.after
        }),
        "data-pad-ignore": bh || void 0,
        children: Bh
      })
    }
  },
  39404: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => Wh,
      h: () => Hh
    });
    var xh = Bh(52),
      Vh = Bh(1804),
      kh = Bh(1467),
      Oh = Bh(1937),
      vh = Bh(6975),
      Zh = Bh(8513),
      Rh = Bh(1546),
      nh = Bh(1569),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        loading: bh,
        schematics: Bh,
        onSchematicPicked: xh,
        selectedSchematicIdList: Vh = [],
        disableAutoExport: Zh
      } = hh;
      const {
        t: Rh
      } = (0, kh.D)();
      return (0, oh.jsxs)("div", {
        className: "SchematicList",
        children: [bh && (0, oh.jsx)(Oh.c, {}), !bh && 0 === Bh.length && (0, oh.jsx)("div", {
          className: "NoSchematicsText",
          children: Rh("worldBuilder:noSavedSchematic")
        }), !bh && Bh.map((hh => (0, oh.jsx)(vh.g, {
          source: {
            type: "schematic",
            schematic: hh
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            xh(hh)
          },
          isSelected: Vh.includes(hh.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: hh.isAutoExported && Zh,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, hh.schematicId)))]
      })
    }

    function Th(hh) {
      let {
        ownedSchematics: bh,
        currentWorldSchematicId: Bh,
        onClose: Vh
      } = hh;
      const {
        t: Oh
      } = (0, kh.D)(), [vh, Th] = (0, xh.useState)(null);
      return (0, oh.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === vh && (0, oh.jsxs)(oh.Fragment, {
          children: [(0, oh.jsx)(nh.e, {
            role: "heading",
            "aria-level": 1,
            children: Oh("worldBuilder:schematicList")
          }), (0, oh.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, oh.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: Oh("worldBuilder:clickSchematicForOptions")
            }), (0, oh.jsx)(Rh.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, oh.jsx)(Wh, {
                loading: !1,
                schematics: bh,
                onSchematicPicked: hh => {
                  Th(hh)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== vh && (0, oh.jsx)(Zh.g, {
          schematic: vh,
          inSourceWorld: vh.schematicId === Bh,
          onSchematicUpdate: hh => {
            Th(hh)
          },
          onClose: () => {
            Th(null), Vh()
          }
        })]
      })
    }

    function Hh(hh) {
      let {
        ownedSchematics: bh,
        currentWorldSchematicId: Bh,
        onClose: xh
      } = hh;
      Vh.NotificationProvider.showCustomPopup({
        body: hh => (0, oh.jsx)(Th, {
          ownedSchematics: bh,
          currentWorldSchematicId: Bh,
          onClose: hh
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: xh,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  8484: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => Wh
    });
    var xh = Bh(1326),
      Vh = Bh.n(xh),
      kh = Bh(1835),
      Oh = Bh(1937),
      vh = Bh(5793),
      Zh = Bh(810),
      Rh = Bh(5768),
      nh = Bh(7014),
      oh = Bh(1364);

    function Wh(hh) {
      let {
        game: bh,
        defer: Bh = !1
      } = hh;
      const xh = (0, Zh.is99NightsCrazyGamesBundle)() ? "large" : "small",
        Wh = (0, Rh.e)(bh, xh),
        Th = (0, vh.f)(Wh, {
          defer: Bh
        }),
        Hh = void 0 !== Th.blurhash;
      return (0, oh.jsxs)("div", {
        className: "SchematicImageContainer",
        children: [Th.isLoading && !Hh && (0, oh.jsx)(Oh.c, {
          loaderType: "Secondary"
        }), !Th.failed && (null !== Th.src || Hh) && (0, oh.jsx)("div", {
          className: Vh()("SchematicImage", nh.e, {
            SchematicImageFadeIn: Th.fadeIn && !Hh
          }),
          style: (0, nh.d)(Th),
          children: (0, oh.jsx)(nh.b, {
            image: Th
          })
        }), Th.failed && (0, oh.jsx)("div", {
          className: "SchematicImageError",
          children: (0, oh.jsx)(kh.b, {
            name: "face-dizzy"
          })
        })]
      })
    }
  },
  8599: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => fh
    });
    var xh = Bh(52),
      Vh = Bh(1326),
      kh = Bh.n(Vh),
      Oh = Bh(8563),
      vh = Bh(1937),
      Zh = Bh(1467),
      Rh = Bh(6658),
      nh = Bh(6811),
      oh = Bh(1835),
      Wh = Bh(6666),
      Th = Bh(8606),
      Hh = Bh(8624),
      th = Bh(1364);

    function fh(hh) {
      let {
        folderName: bh,
        onTexturePackUpdated: Vh,
        disabled: fh = !1,
        maxFileSizeMb: Xh,
        packOwner: Kh
      } = hh;
      const {
        t: mh
      } = (0, Zh.D)(), [wh, lh] = (0, xh.useState)(!1), [Ch, ih] = (0, xh.useState)(null), [Yh, Qh] = (0, xh.useState)([]), Lh = (0, xh.useRef)(null);
      async function ph(hh) {
        lh(!0), Qh([]), Lh.current = null;
        try {
          const {
            texturePackJson: bh,
            warnings: xh
          } = await (0, Rh.r)(hh);
          if ("customGame" === Kh && (0, nh.i)(bh)) return void ih(mh(nh.c));
          if (void 0 !== Xh) {
            const hh = JSON.stringify(bh).length / 1048576;
            if (hh > Xh) return void ih(mh("customTexturePack:packTooBig", {
              size: hh.toFixed(1),
              max: Xh
            }))
          }
          ih(null);
          const kh = xh.map((hh => {
            let {
              translationKey: bh,
              params: Bh
            } = hh;
            return (0, Th.e)(mh, bh, Bh)
          }));
          Qh(kh), Vh(bh), Lh.current = bh,
            function(hh, bh) {
              const xh = hh.modelOverrides;
              xh && Bh.e(301).then((() => Bh(40019))).then((Bh => {
                let {
                  packDisplayName: Vh,
                  refusedPackModels: kh,
                  packModelSummary: Oh
                } = Bh;
                const vh = Vh(hh.metaData),
                  Zh = Oh(vh, kh(vh, xh, !1));
                Zh && bh(Zh)
              })).catch((hh => {
                console.error("Checking the texture pack's models failed:", hh)
              }))
            }(bh, (hh => {
              Lh.current === bh && Qh([...kh, hh])
            }))
        } catch (bh) {
          if (bh instanceof Wh.e) {
            const hh = "customTexturePack:invalidPack" !== bh.translationKey || (0, Hh.f)() ? bh.translationKey : "customTexturePack:invalidPackZip";
            ih((0, Th.e)(mh, hh, bh.params))
          } else console.error("Couldn't read the texture pack", bh), ih(mh("customTexturePack:errorTitle"))
        } finally {
          lh(!1)
        }
      }
      const {
        getRootProps: dh,
        getInputProps: Ih,
        isDragActive: Jh,
        open: Sh
      } = (0, Oh.b)({
        onDrop: ph,
        noClick: !0,
        noKeyboard: !0,
        useFsAccessApi: !1,
        disabled: fh
      });
      return (0, th.jsxs)("div", {
        className: "CustomTexturePackContainer",
        children: [(0, th.jsxs)("div", {
          className: "CustomTextureWarning",
          children: [mh("settingsMenu:customTextureWarning"), ".", (0, th.jsx)("br", {}), mh("settingsMenu:viewDocumentation"), ":", " ", (0, th.jsx)("a", {
            href: "https://github.com/Bloxdy/texturePacks",
            target: "_blank",
            rel: "noreferrer",
            children: "github.com/Bloxdy/texturePacks"
          })]
        }), Ch && (0, th.jsxs)("div", {
          className: "CustomTextureError",
          children: [mh("general:error"), ": ", Ch]
        }), Yh.length > 0 && (0, th.jsxs)("div", {
          className: "CustomTexturePackWarnings",
          children: [(0, th.jsx)("div", {
            children: mh("customTexturePack:loadedWithSkips")
          }), Yh.map((hh => (0, th.jsx)("div", {
            children: hh
          }, hh)))]
        }), (0, th.jsxs)("div", {
          ...dh({
            className: kh()("CustomTextureFolderUpload", {
              ActiveDrag: Jh,
              Disabled: fh
            })
          }),
          children: [(0, th.jsx)("input", {
            ...Ih({
              webkitdirectory: "true"
            })
          }), wh && (0, th.jsx)("div", {
            className: "CustomTextureFolderUploadLoading",
            children: (0, th.jsx)(vh.c, {})
          }), !wh && !Jh && bh && (0, th.jsxs)(th.Fragment, {
            children: [(0, th.jsx)("div", {
              className: "CustomTextureFolderUploadIcon Active",
              children: (0, th.jsx)(oh.b, {
                name: "folder-image"
              })
            }), (0, th.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions Active",
              children: bh
            })]
          }), !wh && (Jh || !bh) && (0, th.jsxs)(th.Fragment, {
            children: [(0, th.jsx)("div", {
              className: "CustomTextureFolderUploadIcon",
              children: (0, th.jsx)(oh.b, {
                name: "up-from-bracket"
              })
            }), (0, th.jsx)("div", {
              className: "CustomTextureFolderUploadInstructions",
              children: mh((0, Hh.f)() ? "customTexturePack:dropHere" : "customTexturePack:chooseZipInstructions")
            })]
          }), !wh && (0, th.jsx)(Hh.d, {
            disabled: fh,
            openFolderPicker: Sh,
            onFiles: hh => {
              ph(hh)
            }
          })]
        })]
      })
    }
  },
  8624: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => nh,
      f: () => Rh
    });
    var xh = Bh(52),
      Vh = Bh(1924),
      kh = Bh(1467),
      Oh = Bh(87),
      vh = Bh(6586),
      Zh = Bh(1364);

    function Rh() {
      return !(0, Oh.isMobile)()
    }

    function nh(hh) {
      let {
        disabled: bh,
        openFolderPicker: Bh,
        onFiles: Oh
      } = hh;
      const {
        t: nh
      } = (0, kh.D)(), oh = (0, xh.useRef)(null);
      return (0, Zh.jsxs)("div", {
        className: "PackPickButtons",
        "data-pad-mouse-only": !0,
        children: [(0, Zh.jsx)("input", {
          ref: oh,
          type: "file",
          accept: ".zip,application/zip",
          hidden: !0,
          onChange: function(hh) {
            const bh = Array.from(hh.target.files);
            hh.target.value = "", Oh(bh)
          }
        }), Rh() && (0, Zh.jsx)(Vh.c, {
          disabled: bh,
          onClick: Bh,
          children: nh("general:chooseFolder")
        }), (0, Zh.jsx)(Vh.c, {
          disabled: bh,
          onClick: () => {
            (0, vh.g)(oh.current)
          },
          children: nh("general:chooseZip")
        })]
      })
    }
  },
  8594: (hh, bh, Bh) => {
    Bh.d(bh, {
      c: () => th,
      g: () => fh
    });
    var xh = Bh(6658),
      Vh = Bh(3065),
      kh = Bh(52),
      Oh = Bh(1326),
      vh = Bh.n(Oh),
      Zh = Bh(1546),
      Rh = Bh(1937),
      nh = Bh(6654),
      oh = Bh(1804),
      Wh = Bh(8599),
      Th = Bh(8630),
      Hh = Bh(1364);

    function th() {
      var hh;
      const [, bh] = (0, kh.useReducer)((hh => hh + 1), 0);

      function Bh(hh) {
        nh.c.setFromJson(hh, "player");
        const Bh = nh.c.saveTexturePack(),
          xh = nh.c.toJson();
        Bh.then((hh => {
          hh && (0, Th.d)(xh)
        })), bh()
      }
      async function Oh(hh) {
        if (nh.c.getId() !== hh.metaData.id) {
          if (nh.c.getId() === Vh.n.CUSTOM && nh.c.getFromFolderName()) {
            const hh = oh.NotificationProvider.showPromptPopup({
              title: "settingsMenu:loseChangesTitle",
              subtitle: "settingsMenu:loseChangesSubtitle",
              confirmText: "general:continue",
              tone: "destructive",
              confirmTooltip: "",
              cancelText: "general:cancel",
              cancelTooltip: ""
            });
            if (!0 !== await hh.getResult()) return
          }
          Bh(hh)
        }
      }
      const vh = xh.e,
        Zh = [vh, ...Object.values(Vh.n).filter((hh => hh !== vh))];
      return (0, Hh.jsx)(Hh.Fragment, {
        children: (0, Hh.jsxs)("div", {
          className: "TexturePackCategory SettingsMenuRightInner",
          children: [(0, Hh.jsx)("div", {
            className: "TexturePackList",
            children: Zh.map((hh => (0, Hh.jsx)(fh, {
              id: hh,
              isSelected: hh === nh.c.getId(),
              setSelected: Oh
            }, hh)))
          }), nh.c.getId() === Vh.n.CUSTOM && (0, Hh.jsx)(Wh.e, {
            folderName: null !== (hh = nh.c.getFromFolderName()) && void 0 !== hh ? hh : null,
            onTexturePackUpdated: function(hh) {
              Bh(hh)
            },
            packOwner: "player"
          })]
        })
      })
    }

    function fh(hh) {
      let {
        id: bh,
        isSelected: Bh,
        setSelected: Oh,
        disabled: nh = !1
      } = hh;
      const [oh, Wh] = (0, kh.useState)(!0), [Th, th] = (0, kh.useState)(""), [fh, Xh] = (0, kh.useState)(""), [Kh, mh] = (0, kh.useState)(""), wh = (0, kh.useRef)({});
      return (0, kh.useEffect)((() => {
        (0, xh.o)(bh).then((hh => {
          var bh;
          hh && (wh.current = hh, Wh(!1), th(wh.current.metaData.name), Xh(wh.current.metaData.author), mh(null !== (bh = wh.current.metaData.previewImage) && void 0 !== bh ? bh : ""))
        })).catch((hh => {
          console.warn(`Failed to fetch texture pack ${bh}`, hh)
        }))
      }), [bh]), (0, Hh.jsxs)(Zh.c, {
        level: 3,
        "data-pad-focusable": !0,
        "aria-disabled": nh || void 0,
        className: vh()("TexturePack", {
          Selected: Bh,
          Custom: bh === Vh.n.CUSTOM,
          Disabled: nh
        }),
        onClick: () => {
          oh || nh || Oh(wh.current)
        },
        children: [(0, Hh.jsx)("div", {
          className: "TexturePackBg",
          style: {
            backgroundImage: Kh ? `url(${Kh})` : void 0
          }
        }), oh && (0, Hh.jsx)("div", {
          className: "TexturePackName",
          children: (0, Hh.jsx)(Rh.c, {})
        }), !oh && Th && (0, Hh.jsx)("div", {
          className: "TexturePackName",
          children: Th
        }), !oh && fh && (0, Hh.jsx)("div", {
          className: "TexturePackAuthor",
          children: fh
        })]
      })
    }
  },
  8606: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      c: () => Oh,
      e: () => kh
    });
    var xh = Bh(8612);
    const Vh = [hh => hh.strict ? "strict" : "nonStrict", hh => hh.program];

    function kh(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const xh = {};
      for (const Vh in Bh) xh[Vh] = `\0${Vh}\0`;
      return hh(bh, xh).replace(/\0(\w+)\0/g, ((hh, bh) => Bh[bh]))
    }

    function Oh(hh) {
      return null === hh.file ? null : hh.line > 0 ? `${hh.file}:${hh.line}` : hh.file
    }

    function vh(hh) {
      const bh = new Map(hh.map((hh => [Zh(hh).join("."), hh])));
      if (0 === bh.size) return [];
      const Bh = nh([...bh.values()]);
      return 0 === Bh[0].length ? [] : Bh
    }

    function Zh(hh) {
      return Vh.map((bh => bh(hh)))
    }
    const Rh = Vh.map((hh => new Set(xh.i.map(hh)).size));

    function nh(hh) {
      const bh = Vh.map((bh => new Set(hh.map(bh)))),
        Bh = bh.reduce(((hh, bh) => hh * bh.size), 1),
        xh = bh.every(((hh, bh) => 1 === hh.size || hh.size === Rh[bh]));
      if (Bh === hh.length && xh) return [Vh.filter(((hh, Bh) => 1 === bh[Bh].size)).map((bh => bh(hh[0])))];
      let kh = null;
      for (let Oh = 0; Oh < Vh.length; Oh++) {
        if (1 === bh[Oh].size) continue;
        const Bh = oh(hh, Vh[Oh]).flatMap(nh);
        (null === kh || Bh.length < kh.length) && (kh = Bh)
      }
      return kh
    }

    function oh(hh, bh) {
      const Bh = new Map;
      for (const Vh of hh) {
        var xh;
        const hh = bh(Vh);
        Bh.set(hh, [...null !== (xh = Bh.get(hh)) && void 0 !== xh ? xh : [], Vh])
      }
      return [...Bh.values()]
    }
  },
  39413: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => nh,
      f: () => oh
    });
    var xh = Bh(1546),
      Vh = (Bh(52), Bh(1326)),
      kh = Bh.n(Vh),
      Oh = Bh(8533),
      vh = Bh(429),
      Zh = Bh(1467),
      Rh = Bh(1364);

    function nh(hh) {
      let {
        value: bh,
        onChange: Bh,
        showAll: Vh,
        disabled: nh = !1
      } = hh;
      const {
        t: oh
      } = (0, Zh.D)();
      return (0, Rh.jsxs)("div", {
        className: kh()("BloxdForm GamemodeForm", {
          BasicOptions: !Vh
        }),
        children: [(0, Rh.jsx)("div", {
          className: "SectionTitle",
          children: oh("classic:defaultGamemode")
        }), (0, Rh.jsx)(xh.c, {
          level: 2,
          className: "SectionBody",
          children: Oh.E.map((hh => Vh || (0, Oh.B)(hh) ? (0, Rh.jsx)("button", {
            type: "button",
            className: kh()("WorldGamemode", {
              Selected: bh === hh
            }),
            disabled: nh,
            onClick: () => {
              Bh(hh)
            },
            style: {
              "--background-image": `url(${vh.E[hh]})`
            },
            children: vh.A[hh]
          }, hh) : null))
        })]
      })
    }

    function oh(hh) {
      let {
        mapTypes: bh,
        value: Bh,
        onChange: Vh,
        showAll: nh,
        disabled: oh = !1,
        children: Wh
      } = hh;
      const {
        t: Th
      } = (0, Zh.D)();
      return (0, Rh.jsxs)("div", {
        className: kh()("BloxdForm MapTypeForm", {
          BasicOptions: !nh
        }),
        children: [(0, Rh.jsx)("div", {
          className: "SectionTitle",
          children: Th("customLobby:mapType")
        }), (0, Rh.jsx)(xh.c, {
          level: 2,
          className: "SectionBody",
          children: bh.map((hh => nh || (0, Oh.C)(hh) ? (0, Rh.jsx)("button", {
            type: "button",
            className: kh()("MapType", {
              Selected: Bh === hh
            }),
            disabled: oh,
            onClick: () => {
              Vh(hh)
            },
            style: {
              "--background-image": `url(${vh.m[hh]})`
            },
            children: vh.l[hh]
          }, hh) : null))
        }), Wh]
      })
    }
  },
  8612: (hh, bh, Bh) => {
    Bh.d(bh, {
      e: () => xh.g,
      i: () => Vh,
      k: () => xh.n
    });
    var xh = Bh(8616);
    const Vh = [!1, !0].flatMap((hh => ["terrain", "liquid", "model", "sky"].map((bh => ({
      strict: hh,
      program: bh
    })))))
  },
  8634: (hh, bh, Bh) => {
    function xh(hh, bh) {
      return Oh(hh, bh)
    }

    function Vh(hh, bh) {
      return Oh(kh(hh), kh(bh))
    }

    function kh(hh) {
      var bh, Bh, xh, Vh, kh;
      return {
        textureOverrides: null !== (bh = hh.textureOverrides) && void 0 !== bh ? bh : {},
        modelOverrides: null !== (Bh = hh.modelOverrides) && void 0 !== Bh ? Bh : {},
        skyBoxes: null !== (xh = hh.skyBoxes) && void 0 !== xh ? xh : {},
        customCss: null !== (Vh = hh.customCss) && void 0 !== Vh ? Vh : {
          fontFaces: [],
          classStyles: {}
        },
        animations: null !== (kh = hh.animations) && void 0 !== kh ? kh : {}
      }
    }

    function Oh(hh, bh) {
      if (hh === bh) return !0;
      if ("object" !== typeof hh || "object" !== typeof bh || null === hh || null === bh || Array.isArray(hh) !== Array.isArray(bh)) return !1;
      const Bh = hh,
        xh = bh,
        Vh = Object.keys(Bh);
      return Vh.length === Object.keys(xh).length && Vh.every((hh => Object.prototype.hasOwnProperty.call(xh, hh) && Oh(Bh[hh], xh[hh])))
    }
    Bh.d(bh, {
      c: () => Vh,
      g: () => xh
    })
  },
  8630: (hh, bh, Bh) => {
    Bh.d(bh, {
      d: () => Oh,
      h: () => vh
    });
    var xh = Bh(3065),
      Vh = Bh(8634);
    let kh = null;

    function Oh(hh) {
      kh = {
        pack: hh.metaData.id === xh.e ? null : hh
      }
    }

    function vh(hh) {
      return !(null === kh || !(0, Vh.g)(kh.pack, hh)) && (kh = null, !0)
    }
  },
  8533: (hh, bh, Bh) => {
    Bh.d(bh, {
      B: () => Hh,
      C: () => th,
      D: () => kh,
      E: () => vh,
      H: () => Rh,
      b: () => Oh,
      f: () => Vh,
      j: () => oh,
      l: () => Wh,
      p: () => fh,
      q: () => Zh,
      u: () => xh,
      y: () => Th
    });
    const xh = ["public", "unlisted", "private"],
      Vh = {
        public: "Public",
        unlisted: "Unlisted",
        private: "Private"
      },
      kh = 20,
      Oh = {
        adminLocked: "Lobby was locked by a Bloxd admin.",
        banned: "Banned from lobby.",
        private: "Lobby was locked by owner.",
        notWhitelisted: "Only players on this world's whitelist can join."
      },
      vh = ["survival", "peaceful", "creative", "survivaladventure", "peacefuladventure", "spectator"],
      Zh = ["default", "customSchematic"],
      Rh = ["default", "flat", "twoDimensions", "skyGrid", "customSchematic"],
      nh = ["survival", "peaceful", "creative"],
      oh = ["default", "flat", "twoDimensions", "skyGrid"],
      Wh = ["dayNight", "fallDamage", "survivalGuns"],
      Th = {
        defaultGamemode: "survival",
        mapType: "default",
        plugins: {
          dayNight: !0,
          fallDamage: !1,
          survivalGuns: !1
        }
      };

    function Hh(hh) {
      return nh.includes(hh)
    }

    function th(hh) {
      return oh.includes(hh)
    }
    const fh = ["global", "perLobby", "none"]
  },
  8573: (hh, bh, Bh) => {
    var xh = Bh(8578);

    function Vh() {}

    function kh() {}
    kh.resetWarningCache = Vh, hh.exports = function() {
      function hh(hh, bh, Bh, Vh, kh, Oh) {
        if (Oh !== xh) {
          var vh = new Error("Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types");
          throw vh.name = "Invariant Violation", vh
        }
      }

      function bh() {
        return hh
      }
      hh.isRequired = hh;
      var Bh = {
        array: hh,
        bigint: hh,
        bool: hh,
        func: hh,
        number: hh,
        object: hh,
        string: hh,
        symbol: hh,
        any: hh,
        arrayOf: bh,
        element: hh,
        elementType: hh,
        instanceOf: bh,
        node: hh,
        objectOf: bh,
        oneOf: bh,
        oneOfType: bh,
        shape: bh,
        exact: bh,
        checkPropTypes: kh,
        resetWarningCache: Vh
      };
      return Bh.PropTypes = Bh, Bh
    }
  },
  8568: (hh, bh, Bh) => {
    hh.exports = Bh(8573)()
  },
  8578: hh => {
    hh.exports = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED"
  },
  39396: () => {},
  8616: (hh, bh, Bh) => {
    Bh.d(bh, {
      b: () => vh,
      d: () => Oh,
      g: () => xh,
      h: () => th,
      k: () => oh,
      n: () => Vh,
      o: () => kh,
      s: () => Rh,
      t: () => nh,
      x: () => Wh
    });
    const xh = 5;

    function Vh(hh) {
      return hh === xh
    }

    function kh(hh) {
      return [...hh.features]
    }
    const Oh = 262144,
      vh = 256,
      Zh = 256;

    function Rh(hh) {
      if ("object" !== typeof hh || null === hh || Array.isArray(hh)) return "The pack has no files.";
      const bh = [];
      for (const [Bh, xh] of Object.entries(hh)) {
        if ("string" !== typeof xh) return `${Bh} isn't text.`;
        bh.push({
          path: Bh,
          source: xh
        })
      }
      return bh.sort(((hh, bh) => oh(hh.path, bh.path))),
        function(hh) {
          if (0 === hh.length) return "The pack has no .wgsl files.";
          if (hh.length > vh) return `The pack has more than ${vh} .wgsl files.`;
          const bh = new Set;
          for (const {
              path: Bh
            }
            of hh) {
            const hh = Th(Bh);
            if (null !== hh) return hh;
            if (bh.has(Bh)) return `The pack has two files at ${Bh}.`;
            bh.add(Bh)
          }
          return Wh(hh) > Oh ? `The pack's .wgsl files are over ${Oh/1024} KB in total.` : null
        }(bh) ?? bh
    }

    function nh(hh) {
      const bh = {};
      for (const Bh of hh) bh[Bh.path] = Bh.source;
      return bh
    }

    function oh(hh, bh) {
      return hh < bh ? -1 : hh > bh ? 1 : 0
    }

    function Wh(hh) {
      const bh = new TextEncoder;
      let Bh = 0;
      for (const {
          source: xh
        }
        of hh) Bh += bh.encode(xh).byteLength;
      return Bh
    }

    function Th(hh) {
      if (!hh.toLowerCase().endsWith(".wgsl")) return `${hh} isn't a .wgsl file.`;
      if (hh.length > Zh) return `A file path is over ${Zh} characters.`;
      if (hh.includes("\\") || /[\u0000-\u001f]/.test(hh)) return `${hh} isn't a valid file path.`;
      return hh.split("/").some((hh => "" === hh || "." === hh || ".." === hh)) ? `${hh} isn't a valid file path.` : null
    }
    const Hh = /^(.*)\[rot\[([1-4])$/;

    function th(hh, bh) {
      let Bh = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : new Map;
      const xh = new Map;
      bh.forEach(((hh, bh) => {
        let {
          numAnimStates: Bh,
          animStartIdx: Vh
        } = hh;
        for (let kh = 1; kh < Bh; kh++) xh.set(Vh + kh - 1, bh)
      }));
      const Vh = Object.entries(hh),
        kh = new Map;
      for (const [th, fh] of Vh) {
        const hh = Hh.exec(th);
        "1" === hh?.[2] && kh.set(hh[1], fh + 1)
      }
      const Oh = hh => {
          const bh = Hh.exec(hh);
          return bh && kh.has(bh[1]) ? {
            root: bh[1],
            rotation: Number(bh[2]) - 1
          } : null
        },
        vh = new Set(Vh.map((hh => {
          let [bh] = hh;
          return Oh(bh)?.root ?? bh
        }))),
        Zh = (hh, Bh) => {
          const xh = hh.replace(/_?0$/, "");
          return (bh[Bh]?.numAnimStates ?? 0) > 1 && !vh.has(xh) ? xh : hh
        },
        Rh = new Map;
      for (const [Hh, th] of Vh) Rh.set(th, Zh(Oh(Hh)?.root ?? Hh, th));
      const nh = Vh.reduce(((hh, bh) => {
          let [, Bh] = bh;
          return Math.max(hh, Bh + 1)
        }), 0),
        oh = Array.from({
          length: nh
        }, ((hh, bh) => ({
          id: bh + 1,
          rotation: 0
        }))),
        Wh = new Map,
        Th = new Map;
      for (const [Hh, th] of Vh) {
        const hh = Oh(Hh),
          bh = xh.get(th);
        if (void 0 !== bh) {
          const Bh = Rh.get(bh);
          Th.set(Hh, {
            name: Hh,
            texture: Bh,
            kind: "frame"
          }), hh && !Th.has(hh.root) && Th.set(hh.root, {
            name: hh.root,
            texture: Bh,
            kind: "frame"
          });
          continue
        }
        const Bh = Rh.get(th),
          Vh = hh?.root ?? Hh;
        if (Bh !== Vh && Th.set(Vh, {
            name: Vh,
            texture: Bh,
            kind: "frame"
          }), hh) {
          const bh = kh.get(hh.root);
          oh[th] = {
            id: bh,
            rotation: hh.rotation
          }, Wh.set(Bh, bh), Th.set(Hh, {
            name: Hh,
            texture: Bh,
            kind: "rotation"
          })
        } else Wh.set(Bh, th + 1)
      }
      for (const Hh of Wh.keys()) Th.delete(Hh);
      for (const [Hh, th] of Bh) {
        const hh = Wh.get(th);
        void 0 === hh || Wh.has(Hh) || (Wh.set(Hh, hh), Th.delete(Hh))
      }
      return {
        named: [...Wh].sort(((hh, bh) => {
          let [Bh] = hh, [xh] = bh;
          return Bh < xh ? -1 : Bh > xh ? 1 : 0
        })).map((hh => {
          let [bh, Bh] = hh;
          return {
            name: bh,
            id: Bh
          }
        })),
        aliases: [...Th.values()],
        layers: oh
      }
    }
  }
};
Object.freeze(modules);
for (const hh in modules) Object.freeze(modules[hh]);