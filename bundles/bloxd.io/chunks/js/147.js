export const id = 147;
export const ids = [147, 151];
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
  56150: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      runClientGameMessage: () => eU
    });
    var EU = aU(4260),
      cU = aU(144),
      XU = aU(4291),
      dU = aU(1846),
      HU = aU(39953),
      sU = aU(8840),
      hU = aU(1423),
      DU = aU.n(hU),
      vU = aU(76),
      AU = aU(1897),
      nU = aU(2018),
      MU = aU(153),
      KU = aU(1609),
      VU = aU(1932),
      bU = aU(1651),
      CU = aU(1702),
      rU = aU(1455);

    function TU(UU) {
      let {
        onFilePicked: pU
      } = UU;
      const {
        t: aU
      } = (0, KU.J)(), [EU, cU] = (0, vU.useState)(null), {
        getRootProps: XU,
        getInputProps: dU,
        isDragActive: HU
      } = (0, sU.e)({
        onDrop: UU => {
          UU.length > 0 && cU(UU[0])
        },
        useFsAccessApi: !1
      }), hU = EU && EU.size > 1024 * MU.Wc;
      return (0, rU.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, rU.jsxs)("div", {
          ...XU({
            className: DU()("SchematicUpload", {
              ActiveDrag: HU
            })
          }),
          children: [(0, rU.jsx)("input", {
            ...dU({
              accept: ".bloxdschem"
            })
          }), !HU && EU ? (0, rU.jsxs)(rU.Fragment, {
            children: [(0, rU.jsx)("div", {
              className: DU()("SchematicUploadIcon", "Active", {
                TooBig: hU
              }),
              children: (0, rU.jsx)(VU.d, {
                name: "file-lines"
              })
            }), (0, rU.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: EU.name
            })]
          }) : (0, rU.jsxs)(rU.Fragment, {
            children: [(0, rU.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, rU.jsx)(VU.d, {
                name: "up-from-bracket"
              })
            }), (0, rU.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: aU("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, rU.jsx)(nU.j, {
          disabled: hU || !EU,
          className: "SchematicUploadButton",
          onClick: () => {
            !hU && EU && pU(EU)
          },
          children: hU ? aU("worldBuilder:fileTooBig", {
            maxSizeKb: MU.Wc
          }) : aU("worldBuilder:upload")
        })]
      })
    }

    function fU(UU) {
      let {
        ownedSchematics: pU,
        onClose: aU,
        onChosenPreset: EU,
        onChosenFile: cU
      } = UU;
      const {
        t: XU
      } = (0, KU.J)();
      return (0, rU.jsxs)(rU.Fragment, {
        children: [(0, rU.jsx)(CU.c, {
          role: "heading",
          "aria-level": 1,
          children: XU("worldBuilder:loadSchematic")
        }), (0, rU.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, rU.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: XU("worldBuilder:chooseOneOfYourSchematics")
          }), (0, rU.jsx)(bU.e, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, rU.jsx)(HU.b, {
              schematics: pU,
              onSchematicPicked: UU => {
                EU(UU.schematicId), aU()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, rU.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: XU("worldBuilder:uploadNewSchematic")
          }), (0, rU.jsx)(TU, {
            onFilePicked: async UU => {
              try {
                await cU(UU)
              } catch (pU) {
                console.warn("Schematic upload failed", pU)
              } finally {
                aU()
              }
            }
          })]
        })]
      })
    }

    function WU(UU) {
      let {
        ownedSchematics: pU,
        onChosenFile: aU,
        onChosenPreset: EU,
        onClose: cU
      } = UU;
      AU.NotificationProvider.showCustomPopup({
        body: UU => (0, rU.jsx)(fU, {
          ownedSchematics: pU,
          onChosenFile: aU,
          onChosenPreset: EU,
          onClose: UU
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: cU,
        unlockPointerKey: "schematicLoaderPopup"
      })
    }
    var qU = aU(8781),
      lU = aU(2370),
      RU = aU(7609),
      FU = aU(768);

    function PU(UU) {
      var pU;
      let {
        ownedSchematics: aU,
        onClose: EU,
        onChosenEdit: cU,
        onChosenNew: XU,
        onChosenDownload: dU
      } = UU;
      const {
        t: sU
      } = (0, KU.J)(), [hU, DU] = (0, vU.useState)("choose"), [AU, MU] = (0, vU.useState)(null), [VU, TU] = (0, vU.useState)(null);
      return (0, rU.jsxs)(rU.Fragment, {
        children: [(0, rU.jsx)(CU.c, {
          role: "heading",
          "aria-level": 1,
          children: sU("worldBuilder:saveSchematic")
        }), (0, rU.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === hU && (0, rU.jsxs)(rU.Fragment, {
            children: [(0, rU.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: sU("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, rU.jsx)(bU.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, rU.jsx)(HU.b, {
                schematics: aU,
                onSchematicPicked: UU => {
                  MU(UU.schematicId), TU("existing"), DU("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, rU.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: sU("general:otherOptions")
            }), (0, rU.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, rU.jsx)(nU.j, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  TU("new"), DU("save")
                },
                children: sU("worldBuilder:saveAsNewSchematic")
              }), (0, rU.jsx)(nU.c, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  TU("file"), DU("save")
                },
                children: sU("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== hU && (0, rU.jsx)(IU, {
            type: VU,
            ownedSchematics: aU,
            onSubmit: (UU, pU, aU) => {
              "file" === VU ? dU(pU, UU) : "new" === VU ? XU(pU, aU, UU) : cU(AU, pU, aU, UU), EU()
            },
            onBack: () => {
              DU("choose")
            },
            prepopName: "existing" === VU ? null === (pU = aU.find((UU => UU.schematicId === AU))) || void 0 === pU ? void 0 : pU.name : null
          })]
        })]
      })
    }

    function IU(UU) {
      let {
        type: pU,
        prepopName: aU,
        ownedSchematics: EU,
        onSubmit: cU,
        onBack: XU
      } = UU;
      const {
        t: dU
      } = (0, KU.J)(), [HU, sU] = (0, vU.useState)(""), [hU, AU] = (0, vU.useState)(""), [MU, VU] = (0, vU.useState)(null), [bU, CU] = (0, vU.useState)(!0), TU = UU => {
        var cU;
        UU = null !== (cU = UU) && void 0 !== cU ? cU : HU;
        const XU = (0, FU.kb)(UU, "new" === pU || "existing" === pU && UU !== aU);
        return XU ? (VU(dU(XU.translationKey, XU.params)), !1) : "new" === pU && EU.find((pU => pU.name === UU)) ? (VU(dU("worldBuilder:schematicAlreadyExists")), !1) : (VU(null), !0)
      };
      return (0, rU.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, rU.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: dU("general:name")
        }), (0, rU.jsx)(lU.e, {
          className: DU()("SaveSchematicName", {
            Error: MU
          }),
          forcedText: aU,
          onValueChange: UU => {
            sU(UU), TU(UU)
          },
          placeholderText: dU("worldBuilder:schematicNamePlaceholder"),
          maxLength: FU.db
        }), (0, rU.jsx)("h2", {
          className: DU()("SaveSchematicError", {
            Hidden: !MU
          }),
          children: MU
        }), (0, rU.jsx)("h2", {
          className: DU()("SchematicPopupSubtitle", {
            Hidden: "file" === pU
          }),
          children: dU("general:description")
        }), (0, rU.jsx)(lU.e, {
          className: DU()("SaveSchematicDescription", {
            Hidden: "file" === pU
          }),
          onValueChange: AU,
          placeholderText: dU("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: FU.bb,
          useTextarea: !0
        }), (0, rU.jsxs)("div", {
          className: DU()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === pU
          }),
          children: [(0, rU.jsx)(RU.b, {
            checked: bU,
            onChange: UU => {
              CU(UU.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, rU.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: dU("existing" === pU ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === pU && (0, rU.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: dU("worldBuilder:lobbyCodeWarning")
        }), (0, rU.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, rU.jsx)(nU.j, {
            className: "SaveSchematicButton",
            onClick: () => {
              TU() && cU(bU, HU, hU)
            },
            children: dU("file" === pU ? "general:download" : "general:save")
          }), (0, rU.jsx)(nU.K, {
            className: "SaveSchematicButton",
            onClick: XU,
            children: dU("general:cancel")
          })]
        })]
      })
    }

    function ZU(UU) {
      let {
        ownedSchematics: pU,
        onChosenDownload: aU,
        onChosenEdit: EU,
        onChosenNew: cU,
        onClose: XU
      } = UU;
      AU.NotificationProvider.showCustomPopup({
        body: UU => (0, rU.jsx)(PU, {
          ownedSchematics: pU,
          onChosenDownload: aU,
          onChosenEdit: EU,
          onChosenNew: cU,
          onClose: UU
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: XU,
        unlockPointerKey: "schematicSaverPopup"
      })
    }
    var xU = aU(2056),
      zU = aU(1628),
      BU = aU(1484);

    function uU(UU) {
      let {
        lobbies: pU,
        players: aU
      } = UU;
      return pU > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : aU > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
    }
    async function YU(UU) {
      var pU;
      let aU;
      try {
        const pU = await BU.userContextManager.getCurrentUserContext();
        aU = await xU.e.makeSocialApiRequest("/social/get-custom-game-live-counts", pU, {
          schematicId: UU
        })
      } catch (XU) {
        return console.warn("Couldn't count a custom game's players before saving over it", XU), !0
      }
      if (!((null === (pU = aU) || void 0 === pU ? void 0 : pU.players) >= 1)) return !0;
      const EU = uU(aU),
        cU = (0, KU.s)(zU.f.get().getCurrentLanguageCode(), EU);
      return !0 === await AU.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: EU,
        textOpts: {
          title: {
            lobbies: aU.lobbies.toLocaleString(cU),
            players: aU.players.toLocaleString(cU)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var NU = aU(2760),
      LU = aU(1577),
      GU = aU(2485),
      SU = aU(43503);
    let iU = null;

    function jU(UU) {
      NU.gameBridge.send("sendChatMessage", {
        KH: `//export ${UU}`,
        channelName: null
      })
    }

    function eU(UU, pU) {
      if ("devDownloadJson" !== UU) QU(UU, pU);
      else {
        const UU = JSON.stringify(pU.data, null, 2);
        (0, GU.downloadBlob)(new Blob([UU], {
          type: "application/json"
        }), pU.filename)
      }
    }

    function QU(UU, pU) {
      const aU = LU.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, dU.b)().websocketUrl);
      let sU = !1;
      const hU = async (UU, pU) => {
        if (sU) return;
        sU = !0;
        const {
          gameNameWithVariation: EU,
          lobbyName: cU
        } = (0, dU.b)(), HU = {
          gameNameWithVariation: EU,
          lobbyName: cU
        };
        return await (0, BU.postJsonWithMetricsCookiesAndJsonResponse)(`${aU}/schematic/${UU}`, XU.r[UU].toBuffer({
          ...HU,
          ...pU
        }), {
          retries: 1
        })
      };
      if ("Plugin|WorldBuilder|SaveSchematic" === UU) {
        let UU = !1;
        ZU({
          ownedSchematics: pU,
          onChosenDownload: (UU, pU) => {
            hU("download-schematic", {
              name: UU,
              includeLobbyCode: pU
            }).then((pU => {
              let {
                buffer: {
                  data: aU
                }
              } = pU;
              const cU = EU.UA.from(aU);
              (0, GU.downloadBlob)(new Blob([cU], {
                type: "application/octet-stream"
              }), `${UU}.bloxdschem`)
            }))
          },
          onClose: () => {
            if (UU) return;
            hU("cancel", {})
          },
          onChosenEdit: (pU, aU, EU, cU) => {
            const XU = {
              schematicId: pU,
              name: aU,
              description: EU,
              includeLobbyCode: cU
            };
            UU = !0, YU(pU).then((UU => {
              if (UU) hU("save-to-profile", XU);
              else {
                hU("cancel", {})
              }
            }))
          },
          onChosenNew: (UU, pU, aU) => {
            hU("save-to-profile", {
              schematicId: null,
              name: UU,
              description: pU,
              includeLobbyCode: aU
            })
          }
        })
      } else if ("Plugin|WorldBuilder|LoadSchematic" === UU) WU({
        ownedSchematics: pU,
        onChosenFile: async UU => {
          const pU = EU.UA.from(await UU.arrayBuffer()),
            {
              gameNameWithVariation: cU,
              lobbyName: HU
            } = (0, dU.b)();
          await (0, BU.postBinaryWithMetricsCookiesAndCustomResponse)(`${aU}/schematic/upload-schematic`, XU.r["upload-schematic"].toBuffer({
            gameNameWithVariation: cU,
            lobbyName: HU,
            schematic: pU
          }), {
            retries: 1
          }, BU.HttpPayloadType.json)
        },
        onChosenPreset: UU => {
          hU("load-from-profile", {
            schematicId: UU
          })
        },
        onClose: () => {
          hU("cancel", {})
        }
      });
      else if ("Plugin|WorldBuilder|ListSchematics" === UU)(0, HU.d)({
        ownedSchematics: Array.isArray(pU) ? pU : pU.schematics,
        currentWorldSchematicId: Array.isArray(pU) ? null : pU.currentWorldSchematicId,
        onClose: () => {
          hU("cancel", {})
        }
      });
      else if ("Plugin|WorldBuilder|ExportWorld" === UU) {
        var DU;
        const UU = null !== (DU = pU.schematic) && void 0 !== DU ? DU : pU;
        (0, qU.f)({
          schematic: UU,
          inSourceWorld: UU.schematicId === pU.currentWorldSchematicId,
          presetGameCategory: (0, SU.i)(),
          onClose: () => {
            hU("cancel", {})
          }
        })
      } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === UU) {
        var vU;
        if (!Array.isArray(pU) || "string" !== typeof pU[0] || "string" !== typeof pU[1]) return;
        const [UU, aU] = pU;
        if ((null === (vU = iU) || void 0 === vU ? void 0 : vU.token) === aU) return void(null !== iU.answer && jU(iU.answer));
        const EU = {
          token: aU,
          answer: null
        };
        iU = EU, YU(UU).then((UU => {
          EU.answer = `${UU?cU.n:cU.m}${aU}`, jU(EU.answer)
        }))
      } else console.error(`Unknown plugin message type ${UU}`)
    }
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
  }
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);