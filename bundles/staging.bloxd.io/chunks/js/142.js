export const id = 142;
export const ids = [142];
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
  54379: (EE, mE, XE) => {
    XE.r(mE), XE.d(mE, {
      runClientGameMessage: () => NE
    });
    var uE = XE(3414),
      OE = XE(769),
      pE = XE(3448),
      lE = XE(1817),
      UE = XE(38306),
      DE = XE(8038),
      qE = XE(1392),
      CE = XE.n(qE),
      IE = XE(86),
      cE = XE(1850),
      LE = XE(1991),
      ME = XE(460),
      eE = XE(1530),
      AE = XE(1897),
      PE = XE(1607),
      oE = XE(1640),
      JE = XE(1412);

    function TE(EE) {
      let {
        onFilePicked: mE
      } = EE;
      const {
        t: XE
      } = (0, eE.F)(), [uE, OE] = (0, IE.useState)(null), {
        getRootProps: pE,
        getInputProps: lE,
        isDragActive: UE
      } = (0, DE.d)({
        onDrop: EE => {
          EE.length > 0 && OE(EE[0])
        },
        useFsAccessApi: !1
      }), qE = uE && uE.size > 1024 * ME.Hc;
      return (0, JE.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, JE.jsxs)("div", {
          ...pE({
            className: CE()("SchematicUpload", {
              ActiveDrag: UE
            })
          }),
          children: [(0, JE.jsx)("input", {
            ...lE({
              accept: ".bloxdschem"
            })
          }), !UE && uE ? (0, JE.jsxs)(JE.Fragment, {
            children: [(0, JE.jsx)("div", {
              className: CE()("SchematicUploadIcon", "Active", {
                TooBig: qE
              }),
              children: (0, JE.jsx)(AE.d, {
                name: "file-lines"
              })
            }), (0, JE.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: uE.name
            })]
          }) : (0, JE.jsxs)(JE.Fragment, {
            children: [(0, JE.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, JE.jsx)(AE.d, {
                name: "up-from-bracket"
              })
            }), (0, JE.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: XE("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, JE.jsx)(LE.o, {
          disabled: qE || !uE,
          className: "SchematicUploadButton",
          onClick: () => {
            !qE && uE && mE(uE)
          },
          children: qE ? XE("worldBuilder:fileTooBig", {
            maxSizeKb: ME.Hc
          }) : XE("worldBuilder:upload")
        })]
      })
    }

    function yE(EE) {
      let {
        ownedSchematics: mE,
        onClose: XE,
        onChosenPreset: uE,
        onChosenFile: OE
      } = EE;
      const {
        t: pE
      } = (0, eE.F)();
      return (0, JE.jsxs)(JE.Fragment, {
        children: [(0, JE.jsx)(oE.b, {
          role: "heading",
          "aria-level": 1,
          children: pE("worldBuilder:loadSchematic")
        }), (0, JE.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, JE.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: pE("worldBuilder:chooseOneOfYourSchematics")
          }), (0, JE.jsx)(PE.e, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, JE.jsx)(UE.b, {
              schematics: mE,
              onSchematicPicked: EE => {
                uE(EE.schematicId), XE()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, JE.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: pE("worldBuilder:uploadNewSchematic")
          }), (0, JE.jsx)(TE, {
            onFilePicked: async EE => {
              try {
                await OE(EE)
              } catch (mE) {
                console.warn("Schematic upload failed", mE)
              } finally {
                XE()
              }
            }
          })]
        })]
      })
    }
    var bE = XE(7992),
      HE = XE(2306),
      hE = XE(6828),
      jE = XE(441);

    function zE(EE) {
      var mE;
      let {
        ownedSchematics: XE,
        onClose: uE,
        onChosenEdit: OE,
        onChosenNew: pE,
        onChosenDownload: lE
      } = EE;
      const {
        t: DE
      } = (0, eE.F)(), [qE, CE] = (0, IE.useState)("choose"), [cE, ME] = (0, IE.useState)(null), [AE, TE] = (0, IE.useState)(null);
      return (0, JE.jsxs)(JE.Fragment, {
        children: [(0, JE.jsx)(oE.b, {
          role: "heading",
          "aria-level": 1,
          children: DE("worldBuilder:saveSchematic")
        }), (0, JE.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === qE && (0, JE.jsxs)(JE.Fragment, {
            children: [(0, JE.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: DE("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, JE.jsx)(PE.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, JE.jsx)(UE.b, {
                schematics: XE,
                onSchematicPicked: EE => {
                  ME(EE.schematicId), TE("existing"), CE("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, JE.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: DE("general:otherOptions")
            }), (0, JE.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, JE.jsx)(LE.o, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  TE("new"), CE("save")
                },
                children: DE("worldBuilder:saveAsNewSchematic")
              }), (0, JE.jsx)(LE.f, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  TE("file"), CE("save")
                },
                children: DE("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== qE && (0, JE.jsx)(QE, {
            type: AE,
            ownedSchematics: XE,
            onSubmit: (EE, mE, XE) => {
              "file" === AE ? lE(mE, EE) : "new" === AE ? pE(mE, XE, EE) : OE(cE, mE, XE, EE), uE()
            },
            onBack: () => {
              CE("choose")
            },
            prepopName: "existing" === AE ? null === (mE = XE.find((EE => EE.schematicId === cE))) || void 0 === mE ? void 0 : mE.name : null
          })]
        })]
      })
    }

    function QE(EE) {
      let {
        type: mE,
        prepopName: XE,
        ownedSchematics: uE,
        onSubmit: OE,
        onBack: pE
      } = EE;
      const {
        t: lE
      } = (0, eE.F)(), [UE, DE] = (0, IE.useState)(""), [qE, cE] = (0, IE.useState)(""), [ME, AE] = (0, IE.useState)(null), [PE, oE] = (0, IE.useState)(!0), TE = EE => {
        var OE;
        EE = null !== (OE = EE) && void 0 !== OE ? OE : UE;
        const pE = (0, jE.gb)(EE, "new" === mE || "existing" === mE && EE !== XE);
        return pE ? (AE(lE(pE.translationKey, pE.params)), !1) : "new" === mE && uE.find((mE => mE.name === EE)) ? (AE(lE("worldBuilder:schematicAlreadyExists")), !1) : (AE(null), !0)
      };
      return (0, JE.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, JE.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: lE("general:name")
        }), (0, JE.jsx)(HE.e, {
          className: CE()("SaveSchematicName", {
            Error: ME
          }),
          forcedText: XE,
          onValueChange: EE => {
            DE(EE), TE(EE)
          },
          placeholderText: lE("worldBuilder:schematicNamePlaceholder"),
          maxLength: jE._
        }), (0, JE.jsx)("h2", {
          className: CE()("SaveSchematicError", {
            Hidden: !ME
          }),
          children: ME
        }), (0, JE.jsx)("h2", {
          className: CE()("SchematicPopupSubtitle", {
            Hidden: "file" === mE
          }),
          children: lE("general:description")
        }), (0, JE.jsx)(HE.e, {
          className: CE()("SaveSchematicDescription", {
            Hidden: "file" === mE
          }),
          onValueChange: cE,
          placeholderText: lE("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: jE.Y,
          useTextarea: !0
        }), (0, JE.jsxs)("div", {
          className: CE()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === mE
          }),
          children: [(0, JE.jsx)(hE.c, {
            checked: PE,
            onChange: EE => {
              oE(EE.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, JE.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: lE("existing" === mE ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === mE && (0, JE.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: lE("worldBuilder:lobbyCodeWarning")
        }), (0, JE.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, JE.jsx)(LE.o, {
            className: "SaveSchematicButton",
            onClick: () => {
              TE() && OE(PE, UE, qE)
            },
            children: lE("file" === mE ? "general:download" : "general:save")
          }), (0, JE.jsx)(LE.P, {
            className: "SaveSchematicButton",
            onClick: pE,
            children: lE("general:cancel")
          })]
        })]
      })
    }
    var SE = XE(2032),
      iE = XE(1580),
      sE = XE(1448);
    async function RE(EE) {
      var mE;
      let XE;
      try {
        const mE = await sE.userContextManager.getCurrentUserContext();
        XE = await SE.b.makeSocialApiRequest("/social/get-custom-game-live-counts", mE, {
          schematicId: EE
        })
      } catch (pE) {
        return console.warn("Couldn't count a custom game's players before saving over it", pE), !0
      }
      if (!((null === (mE = XE) || void 0 === mE ? void 0 : mE.players) >= 1)) return !0;
      const uE = function(EE) {
          let {
            lobbies: mE,
            players: XE
          } = EE;
          return mE > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : XE > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(XE),
        OE = (0, eE.q)(iE.c.get().getCurrentLanguageCode(), uE);
      return !0 === await cE.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: uE,
        textOpts: {
          title: {
            lobbies: XE.lobbies.toLocaleString(OE),
            players: XE.players.toLocaleString(OE)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var BE = XE(2630),
      fE = XE(1547),
      KE = XE(2391),
      gE = XE(42084);
    let WE = null;

    function xE(EE) {
      BE.gameBridge.send("sendChatMessage", {
        iD: `//export ${EE}`,
        channelName: null
      })
    }

    function NE(EE, mE) {
      if ("devDownloadJson" !== EE) ! function(EE, mE) {
        const XE = fE.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, lE.d)().websocketUrl);
        let DE = !1;
        const qE = async (EE, mE) => {
          if (DE) return;
          DE = !0;
          const {
            gameNameWithVariation: uE,
            lobbyName: OE
          } = (0, lE.d)(), UE = {
            gameNameWithVariation: uE,
            lobbyName: OE
          };
          return await (0, sE.postJsonWithMetricsCookiesAndJsonResponse)(`${XE}/schematic/${EE}`, pE.p[EE].toBuffer({
            ...UE,
            ...mE
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === EE) {
          let EE = !1;
          ! function(EE) {
            let {
              ownedSchematics: mE,
              onChosenDownload: XE,
              onChosenEdit: uE,
              onChosenNew: OE,
              onClose: pE
            } = EE;
            cE.NotificationProvider.showCustomPopup({
              body: EE => (0, JE.jsx)(zE, {
                ownedSchematics: mE,
                onChosenDownload: XE,
                onChosenEdit: uE,
                onChosenNew: OE,
                onClose: EE
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: pE,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: mE,
            onChosenDownload: (EE, mE) => {
              qE("download-schematic", {
                name: EE,
                includeLobbyCode: mE
              }).then((mE => {
                let {
                  buffer: {
                    data: XE
                  }
                } = mE;
                const OE = uE.qI.from(XE);
                (0, KE.downloadBlob)(new Blob([OE], {
                  type: "application/octet-stream"
                }), `${EE}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (EE) return;
              qE("cancel", {})
            },
            onChosenEdit: (mE, XE, uE, OE) => {
              const pE = {
                schematicId: mE,
                name: XE,
                description: uE,
                includeLobbyCode: OE
              };
              EE = !0, RE(mE).then((EE => {
                if (EE) qE("save-to-profile", pE);
                else {
                  qE("cancel", {})
                }
              }))
            },
            onChosenNew: (EE, mE, XE) => {
              qE("save-to-profile", {
                schematicId: null,
                name: EE,
                description: mE,
                includeLobbyCode: XE
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === EE) ! function(EE) {
          let {
            ownedSchematics: mE,
            onChosenFile: XE,
            onChosenPreset: uE,
            onClose: OE
          } = EE;
          cE.NotificationProvider.showCustomPopup({
            body: EE => (0, JE.jsx)(yE, {
              ownedSchematics: mE,
              onChosenFile: XE,
              onChosenPreset: uE,
              onClose: EE
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: OE,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: mE,
          onChosenFile: async EE => {
            const mE = uE.qI.from(await EE.arrayBuffer()),
              {
                gameNameWithVariation: OE,
                lobbyName: UE
              } = (0, lE.d)();
            await (0, sE.postBinaryWithMetricsCookiesAndCustomResponse)(`${XE}/schematic/upload-schematic`, pE.p["upload-schematic"].toBuffer({
              gameNameWithVariation: OE,
              lobbyName: UE,
              schematic: mE
            }), {
              retries: 1
            }, sE.HttpPayloadType.json)
          },
          onChosenPreset: EE => {
            qE("load-from-profile", {
              schematicId: EE
            })
          },
          onClose: () => {
            qE("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === EE)(0, UE.d)({
          ownedSchematics: Array.isArray(mE) ? mE : mE.schematics,
          currentWorldSchematicId: Array.isArray(mE) ? null : mE.currentWorldSchematicId,
          onClose: () => {
            qE("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === EE) {
          var CE;
          const EE = null !== (CE = mE.schematic) && void 0 !== CE ? CE : mE;
          (0, bE.j)({
            schematic: EE,
            inSourceWorld: EE.schematicId === mE.currentWorldSchematicId,
            presetGameCategory: (0, gE.n)(),
            onClose: () => {
              qE("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === EE) {
          var IE;
          if (!Array.isArray(mE) || "string" !== typeof mE[0] || "string" !== typeof mE[1]) return;
          const [EE, XE] = mE;
          if ((null === (IE = WE) || void 0 === IE ? void 0 : IE.token) === XE) return void(null !== WE.answer && xE(WE.answer));
          const uE = {
            token: XE,
            answer: null
          };
          WE = uE, RE(EE).then((EE => {
            uE.answer = `${EE?OE.r:OE.n}${XE}`, xE(uE.answer)
          }))
        } else console.error(`Unknown plugin message type ${EE}`)
      }(EE, mE);
      else {
        const EE = JSON.stringify(mE.data, null, 2);
        (0, KE.downloadBlob)(new Blob([EE], {
          type: "application/json"
        }), mE.filename)
      }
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
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);