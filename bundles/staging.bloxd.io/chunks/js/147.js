export const id = 147;
export const ids = [147, 151];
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
  55901: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      runClientGameMessage: () => LD
    });
    var cD = aD(4174),
      mD = aD(144),
      kD = aD(4202),
      TD = aD(1815),
      vD = aD(39696),
      nD = aD(8762),
      sD = aD(1399),
      ID = aD.n(sD),
      uD = aD(70),
      yD = aD(1870),
      SD = aD(2012),
      CD = aD(148),
      FD = aD(1522),
      jD = aD(1911),
      VD = aD(1583),
      eD = aD(1642),
      bD = aD(1435);

    function WD(DD) {
      let {
        onFilePicked: ED
      } = DD;
      const {
        t: aD
      } = (0, FD.H)(), [cD, mD] = (0, uD.useState)(null), {
        getRootProps: kD,
        getInputProps: TD,
        isDragActive: vD
      } = (0, nD.b)({
        onDrop: DD => {
          DD.length > 0 && mD(DD[0])
        },
        useFsAccessApi: !1
      }), sD = cD && cD.size > 1024 * CD.Ic;
      return (0, bD.jsxs)("div", {
        className: "SchematicUploadContainer",
        children: [(0, bD.jsxs)("div", {
          ...kD({
            className: ID()("SchematicUpload", {
              ActiveDrag: vD
            })
          }),
          children: [(0, bD.jsx)("input", {
            ...TD({
              accept: ".bloxdschem"
            })
          }), !vD && cD ? (0, bD.jsxs)(bD.Fragment, {
            children: [(0, bD.jsx)("div", {
              className: ID()("SchematicUploadIcon", "Active", {
                TooBig: sD
              }),
              children: (0, bD.jsx)(jD.e, {
                name: "file-lines"
              })
            }), (0, bD.jsx)("div", {
              className: "SchematicUploadInstructions Active",
              children: cD.name
            })]
          }) : (0, bD.jsxs)(bD.Fragment, {
            children: [(0, bD.jsx)("div", {
              className: "SchematicUploadIcon",
              children: (0, bD.jsx)(jD.e, {
                name: "up-from-bracket"
              })
            }), (0, bD.jsx)("div", {
              className: "SchematicUploadInstructions",
              children: aD("worldBuilder:dragAFileHere")
            })]
          })]
        }), (0, bD.jsx)(SD.m, {
          disabled: sD || !cD,
          className: "SchematicUploadButton",
          onClick: () => {
            !sD && cD && ED(cD)
          },
          children: sD ? aD("worldBuilder:fileTooBig", {
            maxSizeKb: CD.Ic
          }) : aD("worldBuilder:upload")
        })]
      })
    }

    function wD(DD) {
      let {
        ownedSchematics: ED,
        onClose: aD,
        onChosenPreset: cD,
        onChosenFile: mD
      } = DD;
      const {
        t: kD
      } = (0, FD.H)();
      return (0, bD.jsxs)(bD.Fragment, {
        children: [(0, bD.jsx)(eD.e, {
          role: "heading",
          "aria-level": 1,
          children: kD("worldBuilder:loadSchematic")
        }), (0, bD.jsxs)("div", {
          className: "SchematicPopupBody",
          children: [(0, bD.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: kD("worldBuilder:chooseOneOfYourSchematics")
          }), (0, bD.jsx)(VD.c, {
            level: 2,
            className: "SchematicPopupSchematicListContainer",
            children: (0, bD.jsx)(vD.c, {
              schematics: ED,
              onSchematicPicked: DD => {
                cD(DD.schematicId), aD()
              },
              loading: !1,
              disableAutoExport: !0
            })
          }), (0, bD.jsx)("h2", {
            className: "SchematicPopupSubtitle",
            children: kD("worldBuilder:uploadNewSchematic")
          }), (0, bD.jsx)(WD, {
            onFilePicked: async DD => {
              try {
                await mD(DD)
              } catch (ED) {
                console.warn("Schematic upload failed", ED)
              } finally {
                aD()
              }
            }
          })]
        })]
      })
    }
    var MD = aD(8705),
      AD = aD(2361),
      PD = aD(7544),
      ND = aD(715);

    function GD(DD) {
      var ED;
      let {
        ownedSchematics: aD,
        onClose: cD,
        onChosenEdit: mD,
        onChosenNew: kD,
        onChosenDownload: TD
      } = DD;
      const {
        t: nD
      } = (0, FD.H)(), [sD, ID] = (0, uD.useState)("choose"), [yD, CD] = (0, uD.useState)(null), [jD, WD] = (0, uD.useState)(null);
      return (0, bD.jsxs)(bD.Fragment, {
        children: [(0, bD.jsx)(eD.e, {
          role: "heading",
          "aria-level": 1,
          children: nD("worldBuilder:saveSchematic")
        }), (0, bD.jsxs)("div", {
          className: "SchematicPopupBody",
          children: ["choose" === sD && (0, bD.jsxs)(bD.Fragment, {
            children: [(0, bD.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: nD("worldBuilder:overwriteOneOfYourSchematics")
            }), (0, bD.jsx)(VD.c, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, bD.jsx)(vD.c, {
                schematics: aD,
                onSchematicPicked: DD => {
                  CD(DD.schematicId), WD("existing"), ID("save")
                },
                loading: !1,
                disableAutoExport: !1
              })
            }), (0, bD.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: nD("general:otherOptions")
            }), (0, bD.jsxs)("div", {
              className: "OtherOptions",
              children: [(0, bD.jsx)(SD.m, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  WD("new"), ID("save")
                },
                children: nD("worldBuilder:saveAsNewSchematic")
              }), (0, bD.jsx)(SD.h, {
                className: "ChooseUploadSchematicButton",
                onClick: () => {
                  WD("file"), ID("save")
                },
                children: nD("worldBuilder:downloadSchematic")
              })]
            })]
          }), "choose" !== sD && (0, bD.jsx)(tD, {
            type: jD,
            ownedSchematics: aD,
            onSubmit: (DD, ED, aD) => {
              "file" === jD ? TD(ED, DD) : "new" === jD ? kD(ED, aD, DD) : mD(yD, ED, aD, DD), cD()
            },
            onBack: () => {
              ID("choose")
            },
            prepopName: "existing" === jD ? null === (ED = aD.find((DD => DD.schematicId === yD))) || void 0 === ED ? void 0 : ED.name : null
          })]
        })]
      })
    }

    function tD(DD) {
      let {
        type: ED,
        prepopName: aD,
        ownedSchematics: cD,
        onSubmit: mD,
        onBack: kD
      } = DD;
      const {
        t: TD
      } = (0, FD.H)(), [vD, nD] = (0, uD.useState)(""), [sD, yD] = (0, uD.useState)(""), [CD, jD] = (0, uD.useState)(null), [VD, eD] = (0, uD.useState)(!0), WD = DD => {
        var mD;
        DD = null !== (mD = DD) && void 0 !== mD ? mD : vD;
        const kD = (0, ND.jb)(DD, "new" === ED || "existing" === ED && DD !== aD);
        return kD ? (jD(TD(kD.translationKey, kD.params)), !1) : "new" === ED && cD.find((ED => ED.name === DD)) ? (jD(TD("worldBuilder:schematicAlreadyExists")), !1) : (jD(null), !0)
      };
      return (0, bD.jsxs)("div", {
        className: "SaveSchematicWindow",
        children: [(0, bD.jsx)("h2", {
          className: "SchematicPopupSubtitle",
          children: TD("general:name")
        }), (0, bD.jsx)(AD.c, {
          className: ID()("SaveSchematicName", {
            Error: CD
          }),
          forcedText: aD,
          onValueChange: DD => {
            nD(DD), WD(DD)
          },
          placeholderText: TD("worldBuilder:schematicNamePlaceholder"),
          maxLength: ND.bb
        }), (0, bD.jsx)("h2", {
          className: ID()("SaveSchematicError", {
            Hidden: !CD
          }),
          children: CD
        }), (0, bD.jsx)("h2", {
          className: ID()("SchematicPopupSubtitle", {
            Hidden: "file" === ED
          }),
          children: TD("general:description")
        }), (0, bD.jsx)(AD.c, {
          className: ID()("SaveSchematicDescription", {
            Hidden: "file" === ED
          }),
          onValueChange: yD,
          placeholderText: TD("worldBuilder:schematicDescriptionPlaceholder"),
          maxLength: ND.Z,
          useTextarea: !0
        }), (0, bD.jsxs)("div", {
          className: ID()("SaveSchematicCheckboxContainer", {
            WarningBorder: "existing" === ED
          }),
          children: [(0, bD.jsx)(PD.d, {
            checked: VD,
            onChange: DD => {
              eD(DD.target.checked)
            },
            disabled: !1,
            className: "SaveSchematicCheckbox"
          }), (0, bD.jsx)("h1", {
            className: "SchematicPopupSubtitle",
            children: TD("existing" === ED ? "worldBuilder:overwriteLobbyCode" : "worldBuilder:includeLobbyCode")
          })]
        }), "existing" === ED && (0, bD.jsx)("div", {
          className: "SaveSchematicLobbyCodeWarning",
          children: TD("worldBuilder:lobbyCodeWarning")
        }), (0, bD.jsxs)("div", {
          className: "SaveSchematicButtons",
          children: [(0, bD.jsx)(SD.m, {
            className: "SaveSchematicButton",
            onClick: () => {
              WD() && mD(VD, vD, sD)
            },
            children: TD("file" === ED ? "general:download" : "general:save")
          }), (0, bD.jsx)(SD.R, {
            className: "SaveSchematicButton",
            onClick: kD,
            children: TD("general:cancel")
          })]
        })]
      })
    }
    var KD = aD(2062),
      HD = aD(1559),
      QD = aD(1456);
    async function rD(DD) {
      var ED;
      let aD;
      try {
        const ED = await QD.userContextManager.getCurrentUserContext();
        aD = await KD.b.makeSocialApiRequest("/social/get-custom-game-live-counts", ED, {
          schematicId: DD
        })
      } catch (kD) {
        return console.warn("Couldn't count a custom game's players before saving over it", kD), !0
      }
      if (!((null === (ED = aD) || void 0 === ED ? void 0 : ED.players) >= 1)) return !0;
      const cD = function(DD) {
          let {
            lobbies: ED,
            players: aD
          } = DD;
          return ED > 1 ? "worldBuilder:gameUpdateRestartsLobbies" : aD > 1 ? "worldBuilder:gameUpdateRestartsOneLobby" : "worldBuilder:gameUpdateRestartsOneLobbyOnePlayer"
        }(aD),
        mD = (0, FD.p)(HD.g.get().getCurrentLanguageCode(), cD);
      return !0 === await yD.NotificationProvider.showPromptPopup({
        icon: "rocket-launch",
        title: cD,
        textOpts: {
          title: {
            lobbies: aD.lobbies.toLocaleString(mD),
            players: aD.players.toLocaleString(mD)
          }
        },
        confirmText: "general:save",
        cancelText: "general:cancel",
        tone: "destructive",
        unlockPointerKey: "gameUpdatePrompt",
        middleScreenPopupContainerClassName: "GameUpdatePrompt"
      }).getResult()
    }
    var qD = aD(2772),
      BD = aD(1530),
      JD = aD(2478),
      RD = aD(43250);
    let XD = null;

    function oD(DD) {
      qD.gameBridge.send("sendChatMessage", {
        eu: `//export ${DD}`,
        channelName: null
      })
    }

    function LD(DD, ED) {
      if ("devDownloadJson" !== DD) ! function(DD, ED) {
        const aD = BD.clientSideServerUrls.getHttpUrlFromWebSocketUrl((0, TD.e)().websocketUrl);
        let nD = !1;
        const sD = async (DD, ED) => {
          if (nD) return;
          nD = !0;
          const {
            gameNameWithVariation: cD,
            lobbyName: mD
          } = (0, TD.e)(), vD = {
            gameNameWithVariation: cD,
            lobbyName: mD
          };
          return await (0, QD.postJsonWithMetricsCookiesAndJsonResponse)(`${aD}/schematic/${DD}`, kD.m[DD].toBuffer({
            ...vD,
            ...ED
          }), {
            retries: 1
          })
        };
        if ("Plugin|WorldBuilder|SaveSchematic" === DD) {
          let DD = !1;
          ! function(DD) {
            let {
              ownedSchematics: ED,
              onChosenDownload: aD,
              onChosenEdit: cD,
              onChosenNew: mD,
              onClose: kD
            } = DD;
            yD.NotificationProvider.showCustomPopup({
              body: DD => (0, bD.jsx)(GD, {
                ownedSchematics: ED,
                onChosenDownload: aD,
                onChosenEdit: cD,
                onChosenNew: mD,
                onClose: DD
              }),
              middleScreenPopupClassName: "SchematicPopup",
              onClose: kD,
              unlockPointerKey: "schematicSaverPopup"
            })
          }({
            ownedSchematics: ED,
            onChosenDownload: (DD, ED) => {
              sD("download-schematic", {
                name: DD,
                includeLobbyCode: ED
              }).then((ED => {
                let {
                  buffer: {
                    data: aD
                  }
                } = ED;
                const mD = cD.du.from(aD);
                (0, JD.downloadBlob)(new Blob([mD], {
                  type: "application/octet-stream"
                }), `${DD}.bloxdschem`)
              }))
            },
            onClose: () => {
              if (DD) return;
              sD("cancel", {})
            },
            onChosenEdit: (ED, aD, cD, mD) => {
              const kD = {
                schematicId: ED,
                name: aD,
                description: cD,
                includeLobbyCode: mD
              };
              DD = !0, rD(ED).then((DD => {
                if (DD) sD("save-to-profile", kD);
                else {
                  sD("cancel", {})
                }
              }))
            },
            onChosenNew: (DD, ED, aD) => {
              sD("save-to-profile", {
                schematicId: null,
                name: DD,
                description: ED,
                includeLobbyCode: aD
              })
            }
          })
        } else if ("Plugin|WorldBuilder|LoadSchematic" === DD) ! function(DD) {
          let {
            ownedSchematics: ED,
            onChosenFile: aD,
            onChosenPreset: cD,
            onClose: mD
          } = DD;
          yD.NotificationProvider.showCustomPopup({
            body: DD => (0, bD.jsx)(wD, {
              ownedSchematics: ED,
              onChosenFile: aD,
              onChosenPreset: cD,
              onClose: DD
            }),
            middleScreenPopupClassName: "SchematicPopup",
            onClose: mD,
            unlockPointerKey: "schematicLoaderPopup"
          })
        }({
          ownedSchematics: ED,
          onChosenFile: async DD => {
            const ED = cD.du.from(await DD.arrayBuffer()),
              {
                gameNameWithVariation: mD,
                lobbyName: vD
              } = (0, TD.e)();
            await (0, QD.postBinaryWithMetricsCookiesAndCustomResponse)(`${aD}/schematic/upload-schematic`, kD.m["upload-schematic"].toBuffer({
              gameNameWithVariation: mD,
              lobbyName: vD,
              schematic: ED
            }), {
              retries: 1
            }, QD.HttpPayloadType.json)
          },
          onChosenPreset: DD => {
            sD("load-from-profile", {
              schematicId: DD
            })
          },
          onClose: () => {
            sD("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ListSchematics" === DD)(0, vD.g)({
          ownedSchematics: Array.isArray(ED) ? ED : ED.schematics,
          currentWorldSchematicId: Array.isArray(ED) ? null : ED.currentWorldSchematicId,
          onClose: () => {
            sD("cancel", {})
          }
        });
        else if ("Plugin|WorldBuilder|ExportWorld" === DD) {
          var ID;
          const DD = null !== (ID = ED.schematic) && void 0 !== ID ? ID : ED;
          (0, MD.j)({
            schematic: DD,
            inSourceWorld: DD.schematicId === ED.currentWorldSchematicId,
            presetGameCategory: (0, RD.o)(),
            onClose: () => {
              sD("cancel", {})
            }
          })
        } else if ("Plugin|WorldBuilder|ConfirmGameUpdate" === DD) {
          var uD;
          if (!Array.isArray(ED) || "string" !== typeof ED[0] || "string" !== typeof ED[1]) return;
          const [DD, aD] = ED;
          if ((null === (uD = XD) || void 0 === uD ? void 0 : uD.token) === aD) return void(null !== XD.answer && oD(XD.answer));
          const cD = {
            token: aD,
            answer: null
          };
          XD = cD, rD(DD).then((DD => {
            cD.answer = `${DD?mD.o:mD.n}${aD}`, oD(cD.answer)
          }))
        } else console.error(`Unknown plugin message type ${DD}`)
      }(DD, ED);
      else {
        const DD = JSON.stringify(ED.data, null, 2);
        (0, JD.downloadBlob)(new Blob([DD], {
          type: "application/json"
        }), ED.filename)
      }
    }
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
  }
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);