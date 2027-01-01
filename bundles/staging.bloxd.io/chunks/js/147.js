export const id = 147;
export const ids = [147, 151];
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
  55730: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      runClientGameMessage: () => mC
    });
    var IC = zC(4263),
      wC = zC(162),
      cC = zC(4302),
      gC = zC(1817),
      yC = zC(39633),
      kC = zC(8895),
      GC = zC(1420),
      vC = zC.n(GC),
      pC = zC(81),
      nC = zC(1874),
      MC = zC(1992),
      NC = zC(169),
      iC = zC(1598),
      tC = zC(1918),
      JC = zC(1644),
      fC = zC(1692),
      UC = zC(1449);

    function SC(CC) {
      let {
        onFilePicked: FC
      } = CC;
      const {
        t: zC
      } = (0, iC.D)(), [IC, wC] = (0, pC.useState)(null), {
        getRootProps: cC,
        getInputProps: gC,
        isDragActive: yC
      } = (0, kC.e)({
        onDrop: CC => {
          CC.length > 0 && wC(CC[0])
        },
        useFsAccessApi: !1
      }), GC = IC && IC.size > 1024 * NC.Ec;
      return (0, UC.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, UC.jsxs)("div", {
          ...cC({
            className: vC()("SchematicUpload", {
              ActiveDrag: yC
            })
          }),
          children: [(0, UC.jsx)("input", {
            ...gC({
              accept: ".bloxdschem"
            })
          }), !yC && IC ? (0, UC.jsxs)(UC.Fragment, {
            children: [(0, UC.jsx)("div", {
              className: vC()("SchematicUploadIcon", "Active", {
                TooBig: GC
              }),
              children: (0, UC.jsx)(tC.d, {
                name: "file-lines"
              })
            }), (0, UC.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: IC.name
            })]
          }) : (0, UC.jsxs)(UC.Fragment, {
            children: [(0, UC.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, UC.jsx)(tC.d, {
                name: "up-from-bracket"
              })
            }), (0, UC.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: zC("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, UC.jsx)(MC.q, {
          disabled: GC || !IC,
          className: "SchematicUploadButton",
          onClick: () => {
            !GC && IC && FC(IC)
          },
          children: GC ? zC("worldBuilder:fileTooBig", {
            maxSizeKb: NC.Ec
          }) : zC("worldBuilder:upload")
        })]
      })
    }

    function PC(CC) {
      let {
        ownedSchematics: FC,
        onClose: zC,
        onChosenPreset: IC,
        onChosenFile: wC
      } = CC;
      const {
        t: cC
      } = (0, iC.D)();
      return (0, UC.jsxs)(UC.Fragment, {
        children: [(0, UC.jsx)(fC.c, {
          role: "heading",
          "aria-level": 1,
          children: cC("worldBuilder:loadSchematic")
        }), (0, UC.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, UC.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: cC("worldBuilder:chooseOneOfYourSchematics")
          }), (0, UC.jsx)(JC.d, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, UC.jsx)(yC.c, {
              schematics: FC,
              onSchematicPicked: CC => {
                IC(CC.schematicId), zC()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, UC.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: cC("worldBuilder:uploadNewSchematic")
          }), (0, UC.jsx)(SC, {
            onFilePicked: async CC => {
              try {
                await wC(CC)
              } catch (FC) {
                console.warn("Schematic upload failed", FC)
              } finally {
                zC()
              }
            }
          })]
        })]
      })
    }

    function WC(CC) {
      let {
        ownedSchematics: FC,
        onChosenFile: zC,
        onChosenPreset: IC,
        onClose: wC
      } = CC;
      nC.NotificationProvider.showCustomPopup({
        body: CC => (0, UC.jsx)(PC, {
          ownedSchematics: FC,
          onChosenFile: zC,
          onChosenPreset: IC,
          onClose: CC
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: wC,
        unlockPointerKey: "schematicLoaderPopup"
      })
    }
    var VC = zC(8828),
      aC = zC(2346),
      HC = zC(7639),
      RC = zC(810);

    function OC(CC) {
      var FC;
      let {
        ownedSchematics: zC,
        onClose: IC,
        onChosenEdit: wC,
        onChosenNew: cC,
        onChosenDownload: gC
      } = CC;
      const {
        t: kC
      } = (0, iC.D)(), [GC, vC] = (0, pC.useState)("choose"), [nC, NC] = (0, pC.useState)(null), [tC, SC] = (0, pC.useState)(null);
      return (0, UC.jsxs)(UC.Fragment, {
        children: [(0, UC.jsx)(fC.c, {
          role: "heading",
          "aria-level": 1,
          children: kC("worldBuilder:saveSchematic")
        }), (0, UC.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === GC && (0, UC.jsxs)(UC.Fragment, {
            children: [(0, UC.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: kC("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, UC.jsx)(JC.d, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, UC.jsx)(yC.c, {
                schematics: zC,
                onSchematicPicked: CC => {
                  NC(CC.schematicId), SC("existing"), vC("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, UC.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: kC("general:otherOptions")
            }), (0, UC.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, UC.jsx)(MC.q, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  SC("new"), vC("save")
                },
                children: kC("worldBuilder:saveAsNewSchematic")
              }), (0, UC.jsx)(MC.h, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  SC("file"), vC("save")
                },
                children: kC("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== GC && (0, UC.jsx)(bC, {
            type: tC,
            ownedSchematics: zC,
            onSubmit: (CC, FC, zC) => {
              "file" === tC ? gC(FC, CC) : "new" === tC ? cC(FC, zC, CC) : wC(nC, FC, zC, CC), IC()
            },
            onBack: () => {
              vC("choose")
            },
            prepopName: "existing" === tC ? null === (FC = zC.find((CC => CC.schematicId === nC))) || void 0 === FC ? void 0 : FC.name : null
          })]
        })]
      })
    }

    function bC(CC) {
      let {
        type: FC,
        prepopName: zC,
        ownedSchematics: IC,
        onSubmit: wC,
        onBack: cC
      } = CC;
      const {
        t: gC
      } = (0, iC.D)(), [yC, kC] = (0, pC.useState)(""), [GC, nC] = (0, pC.useState)(""), [NC, tC] = (0, pC.useState)(null), [JC, fC] = (0, pC.useState)(!0), SC = CC => {
        var wC;
        CC = null !== (wC = CC) && void 0 !== wC ? wC : yC;
        const cC = (0, RC.ob)(CC, "new" === FC || "existing" === FC && CC !== zC);
        return cC ? (tC(gC(cC.translationKey, cC.params)), !1) : "new" === FC && IC.find((FC => FC.name === CC)) ? (tC(gC("worldBuilder:schematicAlreadyExists")), !1) : (tC(null), !0)
      };
      return (0, UC.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, UC.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: gC("general:name")
        }), (0, UC.jsx)(aC.e, {
          className: vC()("SaveSchematicName", {
            Error: NC
          }),
          forcedText: zC,
          onValueChange: CC => {
            kC(CC), SC(CC)
          },
          placeholderText: gC("worldBuilder:schematicNamePlaceholder"),
          maxLength: RC.eb
        }), (0, UC.jsx)("h2", {
          className: vC()("SaveSchematicError", {
            Hidden: !NC
          }),
          children: NC
        }), (0, UC.jsx)("h2", {
          className: vC()("SchematicPopupSubtitle", {
            Hidden: "file" === FC
          }),
          children: gC("general:description")
        }), (0, UC.jsx)(aC.e, {
          className: vC()("SaveSchematicDescription", {
            Hidden: "file" === FC
          }),
          onValueChange: nC,
          placeholderText: gC("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: RC.ab,
          useTextarea: !0
        }), (0, UC.jsxs)("div", {
          className: vC()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === FC
          }),
          children: [(0, UC.jsx)(HC.c, {
            checked: JC,
            onChange: CC => {
              fC(CC.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, UC.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: gC("existing" === FC ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === FC && (0, UC.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: gC("worldBuilder:lobbyCodeWarning")
        }), (0, UC.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, UC.jsx)(MC.q, {
            className: "SaveSchematicButton",
            onClick: () => {
              SC() && wC(JC, yC, GC)
            },
            children: gC("file" === FC ? "general:download" : "general:save")
          }), (0, UC.jsx)(MC.V, {
            className: "SaveSchematicButton",
            onClick: cC,
            children: gC("general:cancel")
          })]
        })]
      })
    }

    function xC(CC) {
      let {
        ownedSchematics: FC,
        onChosenDownload: zC,
        onChosenEdit: IC,
        onChosenNew: wC,
        onClose: cC
      } = CC;
      nC.NotificationProvider.showCustomPopup({
        body: CC => (0, UC.jsx)(OC, {
          ownedSchematics: FC,
          onChosenDownload: zC,
          onChosenEdit: IC,
          onChosenNew: wC,
          onClose: CC
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: cC,
        unlockPointerKey: "schematicSaverPopup"
      })
    }
    var ZC = zC(2052),
      EC = zC(1623),
      QC = zC(1479);

    function DC(CC) {
      let {
        lobbies: FC,
        players: zC
      } = CC;
      return FC > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : zC > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
    }
    async function uC(CC) {
      var FC;
      let zC;
      try {
        const FC = await QC.userContextManager.getCurrentUserContext();
        zC = await ZC.d.makeSocialApiRequest("/social/get-custom-game-live-counts", FC, {
          schematicId: CC
        })
      } catch (cC) {
        return console.warn("Couldn't count a custom game's players before saving over it", cC), !0
      }
      if (!((null === (FC = zC) || void 0 === FC ? void 0 : FC.players) >= 1)) return !0;
      const IC = DC(zC),
        wC = (0, iC.q)(EC.e.get().getCurrentLanguageCode(), IC);
      return !0 === await nC.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: IC,
        textOpts: {
          title: {
            lobbies: zC.lobbies.toLocaleString(wC),
            players: zC.players.toLocaleString(wC)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var qC = zC(2744),
      dC = zC(1558),
      hC = zC(2470),
      TC = zC(43231);
    let BC = null;

    function XC(CC) {
      qC.gameBridge.send("sendChatMessage", {
        ty: `//export ${CC}`,
        channelName: null
      })
    }

    function mC(CC, FC) {
      if ("devDownloadJson" !== CC) LC(CC, FC);
      else {
        const CC = JSON.stringify(FC.data, null, 2);
        (0, hC.downloadBlob)(new Blob([CC], {
          type: "application/json"
        }), FC.filename)
      }
    }

    function LC(CC, FC) {
      const zC = dC.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, gC.b)().websocketUrl);
      let kC = !1;
      const GC = async (CC, FC) => {
        if (kC) return;
        kC = !0;
        const {
          gameNameWithVariation: IC,
          lobbyName: wC
        } = (0, gC.b)(), yC = {
          gameNameWithVariation: IC,
          lobbyName: wC
        };
        return await (0, QC.postJsonWithMetricsCookiesAndJsonResponse)(`${zC}/schematic/${CC}`, cC.j[CC].toBuffer({
          ...yC,
          ...FC
        }), {
          retries: 1
        })
      };
      if ("Plugin|WorldBuilder|SaveSchematic" === CC) {
        let CC = !1;
        xC({
          ownedSchematics: FC,
          onChosenDownload: (CC, FC) => {
            GC("download-schematic", {
              name: CC,
              includeLobbyCode: FC
            }).then((FC => {
              let {
                buffer: {
                  data: zC
                }
              } = FC;
              const wC = IC.jp.from(zC);
              (0, hC.downloadBlob)(new Blob([wC], {
                type: "application/octet-stream"
              }), `${CC}.bloxdschem`)
            }))
          },
          onClose: () => {
            if (CC) return;
            GC("cancel", {})
          },
          onChosenEdit: (FC, zC, IC, wC) => {
            const cC = {
              schematicId: FC,
              name: zC,
              description: IC,
              includeLobbyCode: wC
            };
            CC = !0, uC(FC).then((CC => {
              if (CC) GC("save-to-profile", cC);
              else {
                GC("cancel", {})
              }
            }))
          },
          onChosenNew: (CC, FC, zC) => {
            GC("save-to-profile", {
              schematicId: null,
              name: CC,
              description: FC,
              includeLobbyCode: zC
            })
          }
        })
      } else if ("Plugin|WorldBuilder|LoadSchematic" === CC) WC({
        ownedSchematics: FC,
        onChosenFile: async CC => {
          const FC = IC.jp.from(await CC.arrayBuffer()),
            {
              gameNameWithVariation: wC,
              lobbyName: yC
            } = (0, gC.b)();
          await (0, QC.postBinaryWithMetricsCookiesAndCustomResponse)(`${zC}/schematic/upload-schematic`, cC.j["upload-schematic"].toBuffer({
            gameNameWithVariation: wC,
            lobbyName: yC,
            schematic: FC
          }), {
            retries: 1
          }, QC.HttpPayloadType.json)
        },
        onChosenPreset: CC => {
          GC("load-from-profile", {
            schematicId: CC
          })
        },
        onClose: () => {
          GC("cancel", {})
        }
      });
      else if ("Plugin|WorldBuilder|ListSchematics" === CC)(0, yC.e)({
        ownedSchematics: Array.isArray(FC) ? FC : FC.schematics,
        currentWorldSchematicId: Array.isArray(FC) ? null : FC.currentWorldSchematicId,
        onClose: () => {
          GC("cancel", {})
        }
      });
      else if ("Plugin|WorldBuilder|ExportWorld" === CC) {
        var vC;
        const CC = null !== (vC = FC.schematic) && void 0 !== vC ? vC : FC;
        (0, VC.j)({
          schematic: CC,
          inSourceWorld: CC.schematicId === FC.currentWorldSchematicId,
          presetGameCategory: (0, TC.l)(),
          onClose: () => {
            GC("cancel", {})
          }
        })
      } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === CC) {
        var pC;
        if (!Array.isArray(FC) || "string" !== typeof FC[0] || "string" !== typeof FC[1]) return;
        const [CC, zC] = FC;
        if ((null === (pC = BC) || void 0 === pC ? void 0 : pC.token) === zC) return void(null !== BC.answer && XC(BC.answer));
        const IC = {
          token: zC,
          answer: null
        };
        BC = IC, uC(CC).then((CC => {
          IC.answer = `${CC?wC.n:wC.l}${zC}`, XC(IC.answer)
        }))
      } else console.error(`Unknown plugin message type ${CC}`)
    }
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
  }
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);