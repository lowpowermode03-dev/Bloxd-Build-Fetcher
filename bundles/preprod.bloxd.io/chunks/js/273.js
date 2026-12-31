export const id = 273;
export const ids = [273];
export const modules = {
  43313: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => FU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(3977),
      HU = aU(31),
      sU = aU(3370),
      hU = aU(3434),
      DU = aU(2815),
      vU = aU(28),
      AU = aU(2716),
      nU = aU(43316),
      MU = aU(3455),
      KU = aU(3986),
      VU = aU(3864),
      bU = aU(3809),
      CU = aU(3802),
      rU = aU(3880),
      TU = aU(43324),
      fU = aU(3344),
      WU = aU(2820),
      qU = aU(3963),
      lU = (aU(43339), aU(1455));

    function RU(UU) {
      for (let aU = UU.length - 1; aU >= 0; aU--) {
        const EU = "string" === typeof(pU = UU[aU]) ? pU : "str" in pU && "string" === typeof pU.str ? pU.str : "";
        if ("" !== EU.trim()) return EU
      }
      var pU;
      return ""
    }

    function FU(UU) {
      let {
        messages: pU,
        reportedPlayers: aU,
        linesLimited: EU = !1
      } = UU;
      const cU = (0, qU.h)(pU, EU);
      return (0, lU.jsx)(lU.Fragment, {
        children: pU.map(((UU, pU) => (0, lU.jsx)(PU, {
          message: UU,
          reportedPlayers: aU,
          hidden: void 0 !== cU && pU >= cU
        }, UU.clientChatMsgId)))
      })
    }
    const PU = (0, EU.memo)((function(UU) {
      var pU;
      let {
        message: aU,
        reportedPlayers: cU,
        hidden: qU
      } = UU;
      const FU = (0, EU.useRef)(null),
        [PU] = (0, EU.useState)(fU.l),
        IU = (0, EU.useRef)(!1);
      IU.current ||= qU;
      const {
        author: ZU
      } = aU, xU = null === ZU || void 0 === ZU ? void 0 : ZU.id, zU = null !== (pU = null === ZU || void 0 === ZU ? void 0 : ZU.name) && void 0 !== pU ? pU : void 0, BU = (0, DU.b)(zU), uU = null !== ZU && void 0 !== ZU && ZU.profileEffect ? MU.e[ZU.profileEffect] : void 0, YU = null !== ZU && !ZU.local, {
        worldCodeLineId: NU
      } = aU, LU = (0, WU.j)("hiddenPlayerNames", (UU => (0, KU.l)(YU, zU, UU))), GU = null === aU.serverChatMsgId || null === ZU ? null : {
        text: RU(aU.content),
        hiddenFromReplay: aU.hiddenFromReplay,
        serverChatMsgId: aU.serverChatMsgId,
        authorId: ZU.id
      }, SU = (0, hU.h)(YU && null !== zU && void 0 !== zU ? zU : null), iU = (0, CU.i)(FU);
      (0, EU.useEffect)((() => () => {
        CU.d.closeIfOwner(FU)
      }), []);
      const jU = null !== ZU && null !== NU,
        eU = [];
      YU && null !== GU && !cU.includes(xU) && eU.push({
        icon: "flag",
        text: jU ? "general:reportPlayer" : "general:report",
        onClick: () => {
          HU.n.Ov("OpenReportMenu", {
            playerEId: xU,
            playerName: zU,
            KH: GU,
            serverChatMsgId: GU.serverChatMsgId
          })
        }
      }), null !== NU && eU.push({
        icon: "flag",
        text: jU ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          HU.n.Ov("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            KH: {
              text: (0, dU.f)(aU.content),
              hiddenFromReplay: aU.hiddenFromReplay
            },
            serverChatMsgId: NU
          })
        }
      });
      const QU = YU && void 0 !== zU ? (0, rU.b)(SU, zU, GU) : [];
      return (0, lU.jsxs)("div", {
        ref: FU,
        className: XU()("MessageWrapper", {
          ChatMsgSelectWrapper: xU,
          SavedPlayerLine: aU.savedPlayerLine,
          Still: PU || IU.current,
          HiddenLine: qU
        }),
        "data-replay-hidden": aU.hiddenFromReplay ? "" : void 0,
        onContextMenu: LU ? UU => {
          (0, VU.e)(FU, UU, {
            ...(0, KU.i)(xU, zU),
            showLocation: !1,
            status: null,
            extraActions: eU,
            moderationActions: (0, TU.e)(zU),
            friendRequestSource: "chat"
          }, vU.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: LU ? UU => {
          (0, bU.b)(UU, (() => (0, KU.i)(xU, zU).playerSocialPreview))
        } : void 0,
        children: [uU && (0, lU.jsx)(uU, {
          className: "ChatMessageBackground",
          simple: !0,
          row: !0
        }), (YU || null !== NU) && !iU && (0, lU.jsx)(nU.d, {
          className: "ChatFloatingActions",
          triggerElementRef: FU,
          options: [...eU.map((UU => {
            let {
              icon: pU,
              text: aU,
              onClick: EU
            } = UU;
            return {
              icon: pU,
              text: aU,
              onPointerDown: EU
            }
          })), ...QU, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: UU => {
              (0, sU.i)(zU, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: LU && "blocked" !== SU
          }]
        }), (0, lU.jsx)(AU.c, {
          text: aU.content,
          friendBadgeFor: BU ? zU : void 0
        }, aU.clientChatMsgId)]
      }, aU.clientChatMsgId)
    }))
  },
  43497: (UU, pU, aU) => {
    aU.r(pU), aU.d(pU, {
      CodeEditor: () => Zc
    });
    var EU = aU(76),
      cU = aU(5157),
      XU = aU(31),
      dU = aU(2010),
      HU = aU(2760),
      sU = aU(43503),
      hU = aU(43521),
      DU = aU(2820),
      vU = aU(4291),
      AU = aU(1484),
      nU = aU(1651),
      MU = aU(7812),
      KU = aU(5093),
      VU = aU(2018),
      bU = aU(106),
      CU = aU(2728),
      rU = aU(2027),
      TU = aU(1423),
      fU = aU.n(TU),
      WU = aU(1609),
      qU = aU(768),
      lU = aU(789),
      RU = aU(5091),
      FU = aU(43535),
      PU = aU(144),
      IU = aU(42664),
      ZU = aU(153),
      xU = aU(1932),
      zU = aU(1901),
      BU = aU(1897),
      uU = aU(3787),
      YU = aU(1455);

    function NU(UU) {
      let {
        peers: pU
      } = UU;
      const [aU, cU] = (0, EU.useState)(null), XU = (0, DU.l)("players"), dU = (0, EU.useRef)(pU);
      pU.length > 0 && (dU.current = pU);
      const HU = dU.current;
      return 0 === HU.length ? null : (0, YU.jsx)("div", {
        className: "CodeEditorPresence",
        children: HU.map((UU => {
          var pU, EU;
          const dU = null !== (pU = null === (EU = XU.byId[UU.playerId]) || void 0 === EU ? void 0 : EU.cosmetics) && void 0 !== pU ? pU : {};
          return (0, YU.jsxs)("div", {
            className: fU()("PresenceIcon", {
              Viewer: !UU.isEditor
            }),
            style: {
              backgroundColor: UU.colour
            },
            onMouseEnter: () => {
              cU(UU.playerId)
            },
            onMouseLeave: () => {
              cU(null)
            },
            children: [(0, YU.jsx)(uU.e, {
              cosmetics: dU
            }), aU === UU.playerId && (0, YU.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: UU.colour
              },
              children: UU.playerName
            })]
          }, UU.playerId)
        }))
      })
    }
    var LU = aU(1177),
      GU = aU(43523),
      SU = aU(43316),
      iU = aU(43538);

    function jU(UU) {
      const pU = UU.split("/"),
        aU = [];
      for (let EU = 1; EU < pU.length; EU++) aU.push(pU.slice(0, EU).join("/"));
      return aU
    }

    function eU(UU, pU, aU) {
      const EU = {
        folders: new Map,
        files: []
      };
      for (const dU of UU) {
        if (dU === pU) continue;
        let UU = EU;
        for (const pU of jU(dU)) {
          let aU = UU.folders.get(pU);
          aU || (aU = {
            folders: new Map,
            files: []
          }, UU.folders.set(pU, aU)), UU = aU
        }
        UU.files.push(dU)
      }
      const cU = [];
      UU.includes(pU) && cU.push({
        kind: "file",
        path: pU,
        name: QU(pU),
        depth: 0
      });
      const XU = (UU, pU) => {
        const EU = [...UU.folders.entries()].sort(((UU, pU) => {
          let [aU] = UU, [EU] = pU;
          return aU.localeCompare(EU)
        }));
        for (const [dU, HU] of EU) {
          const UU = aU.has(dU);
          cU.push({
            kind: "folder",
            path: dU,
            name: QU(dU),
            depth: pU,
            collapsed: UU
          }), UU || XU(HU, pU + 1)
        }
        UU.files.sort(((UU, pU) => UU.localeCompare(pU)));
        for (const aU of UU.files) cU.push({
          kind: "file",
          path: aU,
          name: QU(aU),
          depth: pU
        })
      };
      return XU(EU, 0), cU
    }

    function QU(UU) {
      return UU.slice(UU.lastIndexOf("/") + 1)
    }
    var tU = aU(43528);
    const JU = (0, EU.memo)((function(UU) {
      var pU;
      let {
        files: aU,
        activePath: cU,
        canEdit: XU,
        directoryLinked: dU,
        pluginNames: HU,
        activePluginName: sU,
        activePluginFile: hU,
        onSelect: DU,
        onSelectPlugin: vU,
        onCreate: AU,
        onRename: nU,
        onRenameFolder: MU,
        onDelete: KU,
        onToggleDirectorySync: bU,
        schematics: CU,
        onManageSchematic: rU
      } = UU;
      const {
        t: TU
      } = (0, WU.J)(), fU = null !== (pU = (0, FU.d)(aU)) && void 0 !== pU ? pU : lU.f, qU = Object.keys(aU), [PU, ZU] = (0, EU.useState)((() => new Set)), zU = eU(qU, fU, PU);
      (0, EU.useEffect)((() => {
        ZU((UU => {
          const pU = new Set(UU);
          let aU = !1;
          for (const EU of jU(cU)) aU = pU.delete(EU) || aU;
          return aU ? pU : UU
        }))
      }), [cU]);
      const uU = qU.length >= IU.H,
        NU = (UU, pU) => {
          if (UU.length > RU.B) return `Path must be at most ${RU.B} characters`;
          if (!(0, RU.y)(UU)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === UU) return "index.d.ts cannot be the world-code entry";
          const EU = !!pU && (0, FU.g)(pU, UU);
          if (pU && (0, FU.j)(pU) && !EU) return `Cannot rename ${pU} (only swapping ${lU.f} and ${lU.i} is allowed)`;
          if (UU in aU) return "A file with that path already exists";
          if ((0, FU.j)(UU) && !EU) {
            if ((UU === lU.f ? lU.i : lU.f) in aU) return `World code cannot have both ${lU.f} and ${lU.i}`
          }
          return null
        },
        LU = UU => {
          BU.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === UU ? void 0 : `${UU}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${tU.d}`,
            validate: UU => NU(UU)
          }).getResult().then((UU => {
            "notificationTornDown" !== UU && null !== UU && "submit" === UU.type && AU(UU.value)
          }))
        },
        SU = UU => {
          BU.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: UU,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${tU.d}`,
            validate: pU => pU === UU ? "That is already the file's path" : NU(pU, UU)
          }).getResult().then((pU => {
            "notificationTornDown" !== pU && null !== pU && "submit" === pU.type && nU(UU, pU.value)
          }))
        },
        QU = UU => {
          const pU = UU => UU.replace(/\/+$/, "");
          BU.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: UU,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${tU.d}`,
            validate: aU => {
              const EU = pU(aU);
              if (EU === UU) return "That is already the folder's path";
              for (const [pU, cU] of(0, FU.q)(qU, UU, EU)) {
                const UU = NU(cU, pU);
                if (null !== UU) return UU
              }
              return null
            }
          }).getResult().then((aU => {
            "notificationTornDown" !== aU && null !== aU && "submit" === aU.type && MU(UU, pU(aU.value))
          }))
        },
        JU = UU => {
          BU.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: UU
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: tU.d
          }).getResult().then((pU => {
            !0 === pU && KU(UU)
          }))
        };
      return (0, YU.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, YU.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, YU.jsx)("span", {
            children: "Files"
          }), XU && !uU && (0, YU.jsx)(VU.m, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              LU()
            },
            children: (0, YU.jsx)(xU.d, {
              name: "plus"
            })
          })]
        }), (0, YU.jsxs)("div", {
          className: "FileTreeList",
          children: [zU.map((UU => {
            const pU = UU.path;
            if ("folder" === UU.kind) return (0, YU.jsx)(oU, {
              path: pU,
              name: UU.name,
              depth: UU.depth,
              collapsed: UU.collapsed,
              onToggle: () => {
                var UU;
                UU = pU, ZU((pU => {
                  const aU = new Set(pU);
                  return aU.delete(UU) || aU.add(UU), aU
                }))
              },
              canCreate: XU && !uU,
              canRename: XU,
              onCreate: LU,
              onRename: QU
            }, `folder:${pU}`);
            const EU = (0, FU.j)(pU),
              dU = lU.f in aU && lU.i in aU,
              HU = !EU || dU,
              hU = null === sU && pU === cU;
            return (0, YU.jsx)(mU, {
              path: pU,
              label: UU.name,
              depth: UU.depth,
              isActive: hU,
              canRename: XU,
              onSelect: DU,
              onRename: SU,
              onDelete: JU,
              canDelete: HU && XU
            }, pU)
          })), (0, YU.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, YU.jsxs)("span", {
              children: ["Schematics (", Object.keys(CU).length, "/", iU.d, ")"]
            }), XU && (0, YU.jsx)(VU.m, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(CU).length >= iU.d,
              onClick: () => {
                rU("")
              },
              children: (0, YU.jsx)(xU.d, {
                name: "plus"
              })
            })]
          }), Object.keys(CU).sort().map((UU => (0, YU.jsx)(mU, {
            path: UU,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: rU
          }, UU))), HU.length > 0 && (0, YU.jsxs)(YU.Fragment, {
            children: [(0, YU.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, YU.jsx)("span", {
                children: "Plugins"
              })
            }), HU.map((UU => {
              var pU;
              const aU = GU.e[UU],
                EU = Object.keys(null !== (pU = null === aU || void 0 === aU ? void 0 : aU.files) && void 0 !== pU ? pU : {
                  "index.ts": ""
                }).sort(((UU, pU) => "index.ts" === UU ? -1 : "index.ts" === pU ? 1 : UU.localeCompare(pU)));
              return (0, YU.jsxs)("div", {
                children: [(0, YU.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, FU.w)(UU)
                }), EU.map((pU => (0, YU.jsx)(mU, {
                  path: pU,
                  nested: !0,
                  isActive: sU === UU && hU === pU,
                  canRename: !1,
                  onSelect: () => {
                    vU(UU, pU)
                  },
                  canDelete: !1
                }, pU)))]
              }, UU)
            }))]
          })]
        }), (0, YU.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, YU.jsx)(VU.c, {
            className: "FileTreeFooterButton",
            onClick: bU,
            children: TU(dU ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function yU(UU) {
      return UU > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": UU
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function kU(UU) {
      let {
        depth: pU
      } = UU;
      return (0, YU.jsx)(YU.Fragment, {
        children: Array.from({
          length: pU
        }, ((UU, pU) => (0, YU.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": pU
          }
        }, pU)))
      })
    }

    function oU(UU) {
      let {
        path: pU,
        name: aU,
        depth: EU,
        collapsed: cU,
        onToggle: XU,
        canCreate: dU,
        canRename: HU,
        onCreate: sU,
        onRename: hU
      } = UU;
      const DU = [];
      dU && DU.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          sU(pU)
        }
      }), HU && DU.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          hU(pU)
        }
      });
      const vU = yU(EU);
      return (0, YU.jsxs)("div", {
        className: fU()("FileTreeItem FileTreeFolder", vU.className),
        style: vU.style,
        children: [(0, YU.jsx)(kU, {
          depth: EU
        }), (0, YU.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !cU,
          onClick: XU,
          children: [(0, YU.jsx)(xU.d, {
            className: "FileTreeFolderCaret",
            name: cU ? "caret-right" : "caret-down"
          }), (0, YU.jsx)(xU.d, {
            className: "FileTreeFolderIcon",
            name: cU ? "folder" : "folder-open"
          }), aU]
        }), (0, YU.jsx)(gU, {
          path: pU,
          actions: DU
        })]
      })
    }

    function gU(UU) {
      let {
        path: pU,
        actions: aU
      } = UU;
      const cU = (0, EU.useRef)(null);
      return 0 === aU.length ? null : (0, YU.jsxs)("div", {
        ref: cU,
        className: "FileTreeItemActions",
        children: [(0, YU.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${pU}`,
          children: (0, YU.jsx)(xU.d, {
            name: "ellipsis"
          })
        }), (0, YU.jsx)(SU.d, {
          triggerElementRef: cU,
          options: aU
        })]
      })
    }

    function mU(UU) {
      let {
        path: pU,
        label: aU = pU,
        depth: EU = 0,
        isActive: cU,
        canRename: XU,
        onSelect: dU,
        onRename: HU,
        onDelete: sU,
        canDelete: hU,
        nested: DU
      } = UU;
      const vU = [];
      XU && HU && vU.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          HU(pU)
        }
      }), hU && sU && vU.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          sU(pU)
        }
      });
      const AU = yU(EU);
      return (0, YU.jsxs)("div", {
        className: fU()("FileTreeItem", AU.className, {
          Active: cU,
          Nested: DU
        }),
        style: AU.style,
        children: [(0, YU.jsx)(kU, {
          depth: EU
        }), (0, YU.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: aU === pU ? void 0 : pU,
          onClick: () => {
            dU(pU)
          },
          children: aU
        }), (0, YU.jsx)(gU, {
          path: pU,
          actions: vU
        })]
      })
    }
    async function wU(UU) {
      const pU = (0, FU.d)(UU);
      if (!pU || "" === UU[pU].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: EU
      } = await Promise.all([aU.e(371), aU.e(372)]).then((() => aU(56154)));
      return (0, GU.d)(EU(UU))
    }

    function OU(UU, pU) {
      const [aU, cU] = (0, EU.useState)(null);
      return (0, EU.useEffect)((() => {
        if (!pU) return void cU(null);
        let aU = !1;
        return wU(UU).then((UU => {
          aU || cU(UU)
        }), (UU => {
          console.error("[CodeEditor] could not collect the imported plugins", UU), aU || cU(null)
        })), () => {
          aU = !0
        }
      }), [UU, pU]), aU
    }
    var Up = aU(43543),
      pp = aU(455),
      ap = aU(1702);

    function Ep(UU, pU) {
      const aU = Object.keys(UU),
        EU = Object.keys(pU);
      if (aU.length !== EU.length) return !1;
      for (const cU of aU)
        if (!(cU in pU) || UU[cU] !== pU[cU]) return !1;
      return !0
    }

    function cp(UU, pU) {
      const aU = [],
        EU = [],
        cU = [];
      for (const XU of Object.keys(pU)) XU in UU ? UU[XU] !== pU[XU] && cU.push(XU) : aU.push(XU);
      for (const XU of Object.keys(UU)) XU in pU || EU.push(XU);
      return aU.sort(), EU.sort(), cU.sort(), {
        creates: aU,
        deletes: EU,
        updates: cU
      }
    }

    function Xp(UU, pU) {
      var aU;
      const EU = {
          ...UU
        },
        cU = (0, FU.d)(pU),
        XU = (0, FU.d)(EU);
      if (lU.f in EU && lU.i in EU) {
        const UU = null !== cU && void 0 !== cU ? cU : lU.i,
          aU = UU === lU.f ? lU.i : lU.f;
        var dU;
        if (!(UU in EU)) EU[UU] = null !== (dU = pU[UU]) && void 0 !== dU ? dU : "";
        return delete EU[aU], EU
      }
      var HU;
      return cU && !(cU in EU) ? (XU || (EU[cU] = null !== (HU = pU[cU]) && void 0 !== HU ? HU : ""), EU) : (XU || cU || (EU[lU.f] = null !== (aU = EU[lU.f]) && void 0 !== aU ? aU : "", delete EU[lU.i]), EU)
    }

    function dp(UU) {
      return null !== (0, FU.d)(UU)
    }

    function Hp(UU, pU) {
      const aU = (0, FU.d)(UU),
        EU = (0, FU.d)(pU);
      return aU && EU && aU !== EU ? {
        from: aU,
        to: EU
      } : null
    }

    function sp(UU, pU) {
      const aU = (0, FU.d)(pU),
        EU = lU.f in pU && lU.i in pU;
      return UU.filter((UU => !(0, FU.j)(UU) || (!!EU || aU !== UU)))
    }
    async function hp(UU, pU, aU, EU) {
      const cU = UU.of({
          from: 0,
          to: aU.length,
          insert: EU
        }, aU.length),
        XU = JSON.stringify([{
          clientID: pU.clientID,
          changes: cU.toJSON()
        }]),
        dU = (0, RU.E)(pU.docKey);
      XU.length <= RU.m ? HU.gameBridge.send("sendCodeCollab", {
        Pp: RU.e.Push,
        Ip: dU,
        Zp: pU.version,
        Bp: XU
      }) : await (0, AU.postJsonWithMetricsCookiesAndJsonResponse)(`${pU.httpConfig.gsUrl}/code/collab-push`, vU.p["collab-push"].toBuffer({
        gameNameWithVariation: pU.httpConfig.gameNameWithVariation,
        lobbyName: pU.httpConfig.lobbyName,
        docKey: dU,
        version: pU.version,
        updates: XU
      }), {
        retries: 0
      })
    }
    async function Dp(UU, pU, EU) {
      const cU = UU.getLobbyFiles(),
        XU = (0, IU.p)(EU, (0, FU.r)(cU, pU)),
        dU = await UU.ensureJoined(pU),
        HU = (0, RU.E)(dU.docKey);
      if (dU.doc === XU) return;
      for (let aU = 0; aU < 100; aU++) {
        const aU = UU.getCollabSnapshot();
        if (aU && (0, RU.E)(aU.docKey) === HU && UU.getActivePath() === pU) {
          if (UU.replaceActiveDoc(HU, XU)) return;
          await (0, pp.N)(40)
        } else await (0, pp.N)(40)
      }
      const {
        ChangeSet: sU
      } = await aU.e(368).then((() => aU(55719))), hU = UU.getCollabSnapshot(), DU = hU && (0, RU.E)(hU.docKey) === HU ? hU : dU;
      await hp(sU, DU, DU.doc, XU)
    }
    class vp {
      constructor(UU) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = UU
      }
      async writeLobbyFiles(UU) {
        const pU = {
            ...this.bridge.getLobbyFiles()
          },
          aU = {
            ...pU
          };
        for (const {
            path: XU,
            text: dU
          }
          of UU) aU[XU] = dU;
        if (!UU.every((UU => {
            let {
              path: pU,
              text: EU
            } = UU;
            return (0, IU.p)(EU, (0, FU.r)(aU, pU)) === EU
          }))) return !1;
        const EU = [];
        try {
          for (const {
              path: pU,
              text: aU
            }
            of UU) EU.push(pU), pU in this.bridge.getLobbyFiles() || (this.bridge.createFile(pU, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(pU, !0)), await Dp(this.bridge, pU, aU)
        } catch (cU) {
          for (const UU of EU) UU in pU ? await Dp(this.bridge, UU, pU[UU]).catch((pU => {
            console.error("World Code AI: couldn't put back", UU, pU)
          })) : this.bridge.deleteFile(UU);
          throw cU
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const UU = await (0, Up.r)(this.bridge.getStorageKey());
        return !!UU && (this.handle = UU, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(UU), !0)
      }
      async unlinkFolder() {
        const UU = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, Up.b)(UU), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const UU = this.bridge.getStorageKey(),
          pU = await (0, Up.p)(UU);
        return !!pU && (!!await (0, Up.f)(pU, "readwrite") && (this.handle = pU, this.linked = !0, await (0, Up.x)(UU, pU), await this.scaffoldLocalTypes(pU), !0))
      }
      scaffoldLocalTypes(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const EU = (await wU(pU)).map((UU => GU.e[UU])),
              cU = EU.map((UU => {
                var pU;
                return `${UU.name}:${Object.keys(null!==(pU=null===UU||void 0===UU?void 0:UU.files)&&void 0!==pU?pU:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === cU) return;
            const {
              ensureLocalBloxdTypes: XU
            } = await Promise.all([aU.e(121), aU.e(369), aU.e(376)]).then((() => aU(56158)));
            await XU(UU, EU), this.scaffoldedPluginNamesKey = cU
          } catch (EU) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", EU)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(UU) {
        this.handle && await this.scaffoldLocalTypes(this.handle, UU), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(UU)
      }
      async onDocTextChanged(UU, pU) {
        if (!this.handle) return;
        const aU = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [UU]: pU
        })];
        this.running && (this.pendingDocText.set(UU, pU), aU.push(this.flushDocTextToDisk())), await Promise.all(aU)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const UU = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const pU = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [aU, EU] of pU) this.lastSynced[aU] !== EU && (await (0, Up.D)(UU, aU, EU), this.lastSynced = {
              ...this.lastSynced,
              [aU]: EU
            })
          }
        } catch (pU) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", pU), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
        } finally {
          this.flushingDocText = !1, this.applying = !1, this.settleAfterApplying()
        }
      }
      settleAfterApplying() {
        this.flushDocTextToDisk(), this.recheckDiskFiles()
      }
      async recheckDiskFiles() {
        if (this.running && this.handle && !this.applying && !this.recheckingDisk) {
          this.recheckingDisk = !0;
          try {
            await this.onDiskFilesChanged(await (0, Up.s)(this.handle))
          } catch (UU) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", UU)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, Up.f)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const pU = this.bridge.getLobbyFiles(),
              aU = await (0, Up.s)(this.handle);
            for (const UU of Object.keys(pU).filter(iU.c)) {
              if (aU[UU] === Up.k) return void this.bridge.setMessage(`Move ${UU} outside the linked folder before syncing its placeholder.`, "warning");
              aU[UU] = iU.n
            }
            if (Ep(aU, pU)) {
              for (const UU of Object.keys(pU).filter(iU.c)) await (0, Up.D)(this.handle, UU, iU.n);
              return this.lastSynced = {
                ...aU
              }, void this.beginWatch()
            }
            const EU = await this.promptReconcile(dp(aU));
            if ("unlink" === EU) return void await this.unlinkFolder();
            if ("dismissed" === EU) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === EU) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(aU);
                for (const UU of Object.keys(pU).filter(iU.c)) await (0, Up.D)(this.handle, UU, iU.n);
                this.lastSynced = {
                  ...await (0, Up.s)(this.handle)
                }
              } else await (0, Up.H)(this.handle, pU), this.lastSynced = {
                ...pU
              }
            } catch (UU) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", UU), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(UU) {
        return await new Promise((pU => {
          const aU = UU => {
              XU.tearDownNotification(), pU(UU)
            },
            EU = [{
              choice: "local",
              Button: VU.c,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: VU.c,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: VU.c,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            cU = (0, YU.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, YU.jsx)(ap.c, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, YU.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: UU ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, YU.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: EU.filter((pU => "local" !== pU.choice || UU)).map((UU => {
                  let {
                    choice: pU,
                    Button: EU,
                    labelKey: cU,
                    descriptionKey: XU
                  } = UU;
                  return (0, YU.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, YU.jsx)(EU, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        aU(pU)
                      },
                      children: this.bridge.t(`codeEditor:${cU}`)
                    }), (0, YU.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${XU}`)
                    })]
                  }, pU)
                }))
              })]
            }),
            XU = BU.NotificationProvider.showCustomPopup({
              body: cU,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: tU.d
            });
          XU.getResult().then((UU => {
            "notificationTornDown" === UU && pU("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, Up.y)(this.handle, (UU => {
          this.onDiskFilesChanged(UU)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (UU) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", UU)
        }
      }
      async onDiskFilesChanged(UU) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const pU = this.bridge.getLobbyFiles();
        let aU = Xp(UU, this.lastSynced);
        for (const XU in pU)
          if ((0, iU.c)(XU) && aU[XU] === Up.k) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const EU = Object.keys(aU).filter((UU => (0, iU.c)(UU) && !(UU in pU)));
        EU.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const XU of Object.keys(pU).filter(iU.c))(XU in aU || EU.length > 0 || !(XU in this.lastSynced)) && (aU[XU] = iU.n);
        if (!Ep(aU, UU)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(UU, aU), aU = Xp(await (0, Up.s)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!Ep(aU, this.lastSynced)) {
          this.applying = !0;
          try {
            const UU = cp(this.lastSynced, aU);
            if (await this.pushDiskDeltaToLobby(aU, pU), null !== this.lastLobbySeen)
              for (const aU of [...UU.creates, ...UU.updates, ...UU.deletes])(0, iU.c)(aU) || (aU in pU ? this.lastLobbySeen[aU] = pU[aU] : delete this.lastLobbySeen[aU]);
            this.lastSynced = {
              ...aU
            }
          } catch (cU) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", cU), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(UU, pU) {
        if (this.handle) {
          for (const aU of Object.keys(UU)) aU in pU || await (0, Up.u)(this.handle, aU);
          for (const [aU, EU] of Object.entries(pU)) UU[aU] !== EU && await (0, Up.D)(this.handle, aU, EU)
        }
      }
      async applyRemoteTreeToDisk(UU) {
        if (!this.handle) return;
        const pU = this.lastLobbySeen;
        if (null === pU) return void(this.lastLobbySeen = {
          ...UU
        });
        const aU = Object.keys(UU).filter((aU => pU[aU] !== UU[aU])),
          EU = Object.keys(pU).filter((pU => !(pU in UU)));
        if (0 !== aU.length || 0 !== EU.length) {
          this.applying = !0;
          try {
            for (const pU of [...EU, ...aU]) try {
              if (pU in UU) await (0, Up.D)(this.handle, pU, UU[pU]), this.lastSynced = {
                ...this.lastSynced,
                [pU]: UU[pU]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [pU]: UU[pU]
              };
              else {
                await (0, Up.u)(this.handle, pU);
                const UU = {
                  ...this.lastSynced
                };
                delete UU[pU], this.lastSynced = UU;
                const aU = {
                  ...this.lastLobbySeen
                };
                delete aU[pU], this.lastLobbySeen = aU
              }
            } catch (cU) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", cU), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(UU, pU) {
        const aU = Hp(UU, pU);
        return !!aU && (this.bridge.renameFile(aU.from, aU.to), await this.bridge.waitForLobbyPath(aU.to, !0), !0)
      }
      async applyLocalTreeToLobby(UU) {
        var pU;
        const aU = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), UU);
        const EU = this.bridge.getLobbyFiles(),
          cU = cp(EU, UU),
          XU = sp(cU.deletes, EU);
        for (const hU of cU.creates)(0, iU.c)(hU) || (this.bridge.createFile(hU, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(hU, !0));
        for (const hU of XU)(0, iU.c)(hU) || (this.bridge.deleteFile(hU), await this.bridge.waitForLobbyPath(hU, !1));
        if (!(0, FU.d)(this.bridge.getLobbyFiles()) && !(0, FU.d)(UU)) {
          if (this.bridge.createFile(lU.f, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(lU.f, !0), !this.handle) return;
          await (0, Up.D)(this.handle, lU.f, ""), UU = {
            ...UU,
            [lU.f]: ""
          }
        }
        const dU = this.bridge.getLobbyFiles();
        for (const hU of Object.keys(UU))(0, iU.c)(hU) || dU[hU] !== UU[hU] && await Dp(this.bridge, hU, UU[hU]);
        const HU = this.bridge.getLobbyFiles(),
          sU = aU in HU ? aU : null !== (pU = (0, FU.d)(HU)) && void 0 !== pU ? pU : lU.f;
        await this.bridge.ensureJoined(sU)
      }
      async pushDiskDeltaToLobby(UU, pU) {
        const aU = this.bridge.getActivePath(),
          EU = await this.renameLobbyEntryIfSwitched(pU, UU) ? this.bridge.getLobbyFiles() : pU,
          cU = cp(this.lastSynced, UU),
          XU = sp(cU.deletes, EU).filter((UU => UU in EU));
        for (const dU of cU.creates)(0, iU.c)(dU) || (dU in this.bridge.getLobbyFiles() || (this.bridge.createFile(dU, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(dU, !0)), await Dp(this.bridge, dU, UU[dU]));
        for (const dU of XU)(0, iU.c)(dU) ? await this.bridge.deleteSchematic(dU) : (this.bridge.deleteFile(dU), await this.bridge.waitForLobbyPath(dU, !1));
        for (const dU of cU.updates)(0, iU.c)(dU) || await Dp(this.bridge, dU, UU[dU]);
        aU in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== aU && await this.bridge.ensureJoined(aU)
      }
    }
    var Ap = aU(1577);

    function np() {
      const {
        websocketUrl: UU,
        gameNameWithVariation: pU,
        lobbyName: aU
      } = HU.gameBridge.latest("connectedGame");
      return {
        gsUrl: Ap.clientSideServerUrls.getHttpUrlFromWebSocketUrl(UU),
        gameNameWithVariation: pU,
        lobbyName: aU
      }
    }
    async function Mp(UU) {
      const {
        gsUrl: pU,
        gameNameWithVariation: aU,
        lobbyName: EU
      } = np();
      return await (0, AU.postBinaryWithMetricsCookiesAndCustomResponse)(`${pU}/code/schematics`, vU.Jb.schematics.toBuffer({
        gameNameWithVariation: aU,
        lobbyName: EU,
        request: JSON.stringify(UU)
      }), {
        retries: 0
      }, AU.HttpPayloadType.json)
    }
    var Kp = aU(434),
      Vp = aU(2370),
      bp = aU(39953);

    function Cp(UU) {
      let {
        path: pU,
        revision: aU
      } = UU;
      const [cU, XU] = (0, EU.useState)(""), [dU, HU] = (0, EU.useState)(!1), [sU, hU] = (0, EU.useState)(0);
      return (0, EU.useEffect)((() => {
        let UU = !1;
        return XU(""), HU(!1), Mp({
          action: "preview",
          path: pU
        }).then((pU => {
          UU || XU(`data:image/webp;base64,${pU.previewBase64}`)
        })).catch((pU => {
          console.error("Could not load schematic preview", pU), UU || HU(!0)
        })), () => {
          UU = !0
        }
      }), [pU, aU, sU]), (0, YU.jsxs)("div", {
        className: "SchematicPreview",
        children: [cU && (0, YU.jsx)("img", {
          src: cU,
          alt: `Preview of ${pU}`
        }), !cU && !dU && (0, YU.jsx)(rU.c, {
          loaderType: "Secondary"
        }), dU && (0, YU.jsxs)(YU.Fragment, {
          children: [(0, YU.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, YU.jsx)(VU.c, {
            onClick: () => {
              hU(sU + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var rp = aU(6898);

    function Tp(UU) {
      var pU;
      let {
        initialPath: aU,
        onChanged: cU,
        onClose: XU
      } = UU;
      const dU = "" === aU,
        [HU, sU] = (0, EU.useState)(null),
        [hU, DU] = (0, EU.useState)(aU),
        [vU, nU] = (0, EU.useState)(!1),
        [MU, KU] = (0, EU.useState)(!1),
        [bU, CU] = (0, EU.useState)(null),
        [rU, TU] = (0, EU.useState)(!1),
        [fU, WU] = (0, EU.useState)(""),
        qU = (0, EU.useRef)(null),
        lU = (0, EU.useRef)(!1),
        RU = (0, EU.useRef)(!0);
      (0, EU.useEffect)((() => (RU.current = !0, Mp({
        action: "state"
      }).then((UU => {
        RU.current && sU(UU)
      })).catch((UU => {
        console.error("Could not load schematic assets", UU), RU.current && WU("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        RU.current = !1
      })), []);
      const FU = null === HU || void 0 === HU ? void 0 : HU.assets[aU],
        PU = Object.keys(null !== (pU = null === HU || void 0 === HU ? void 0 : HU.assets) && void 0 !== pU ? pU : {}).length,
        IU = hU.trim(),
        ZU = IU ? (0, iU.c)(IU) ? null !== HU && void 0 !== HU && HU.assets[IU] && (dU || IU !== aU) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        xU = !!IU && !ZU && (dU ? PU < iU.d : IU !== aU),
        zU = rU || !HU;
      async function BU(UU) {
        if (!lU.current && RU.current) {
          lU.current = !0, TU(!0), WU("");
          try {
            const pU = await Mp({
              ...UU,
              expectedRevision: HU.revision
            });
            cU(pU), RU.current && XU()
          } catch (aU) {
            var pU;
            if (console.error("Schematic asset operation failed", aU), RU.current) WU(aU instanceof Kp.c ? null !== (pU = aU.errorMessageForUser) && void 0 !== pU ? pU : aU.message : String(aU));
            try {
              const UU = await Mp({
                action: "state"
              });
              cU(UU), RU.current && sU(UU)
            } catch (EU) {
              console.error("Could not refresh schematic assets", EU)
            }
          } finally {
            lU.current = !1, RU.current && TU(!1)
          }
        }
      }
      async function uU() {
        if (KU(!0), WU(""), !bU) try {
          const UU = await (0, AU.postJsonWithMetricsCookiesAndJsonResponse)(`${Ap.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
            retries: 0,
            minTimeout: 3e3
          });
          RU.current && CU(UU)
        } catch (UU) {
          console.error("Could not load profile schematics", UU), RU.current && (KU(!1), WU("Could not load your schematics. Try again."))
        }
      }
      return (0, YU.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, YU.jsx)(ap.c, {
          children: dU ? "New schematic" : vU ? "Rename schematic" : "Schematic"
        }), fU && (0, YU.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: fU
        }), !HU && !fU && (0, YU.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, YU.jsxs)("fieldset", {
          disabled: zU,
          children: [dU || vU ? (0, YU.jsxs)("label", {
            className: "SchematicField",
            children: [(0, YU.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, YU.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, YU.jsx)(Vp.e, {
                className: "InputGenericPopupInput",
                defaultValue: aU,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: DU
              }, vU ? "rename" : "create")
            })]
          }) : (0, YU.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: aU
          }), (dU || vU) && ZU && (0, YU.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: ZU
          }), dU ? (0, YU.jsxs)(YU.Fragment, {
            children: [PU >= iU.d && (0, YU.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", iU.d, " maximum)."]
            }), MU ? (0, YU.jsxs)(YU.Fragment, {
              children: [(0, YU.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, YU.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": zU || !xU,
                children: (0, YU.jsx)(bp.b, {
                  loading: null === bU,
                  schematics: null !== bU && void 0 !== bU ? bU : [],
                  disableAutoExport: !0,
                  onSchematicPicked: UU => {
                    !zU && xU && BU({
                      action: "profile",
                      path: IU,
                      schematicId: UU.schematicId
                    })
                  }
                })
              }), (0, YU.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, YU.jsx)(VU.c, {
                  className: "InputGenericPopupButton",
                  disabled: zU,
                  onClick: () => {
                    KU(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, YU.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, YU.jsx)(VU.c, {
                className: "InputGenericPopupButton",
                disabled: zU || !xU,
                onClick: () => {
                  (0, rp.g)(qU.current)
                },
                children: "Upload Schematic"
              }), (0, YU.jsx)(VU.c, {
                className: "InputGenericPopupButton",
                disabled: zU || !xU,
                onClick: () => {
                  uU()
                },
                children: "Choose from profile"
              })]
            }), (0, YU.jsx)("input", {
              ref: qU,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: UU => {
                var pU;
                const aU = null === (pU = UU.target.files) || void 0 === pU ? void 0 : pU[0];
                if (UU.target.value = "", !aU) return;
                if (aU.size > iU.g) return void WU("The schematic file is too large.");
                const EU = IU;
                TU(!0);
                const cU = new FileReader;
                cU.onload = () => {
                  BU({
                    action: "upload",
                    path: EU,
                    base64: String(cU.result).split(",")[1]
                  })
                }, cU.onerror = () => {
                  console.error("Could not read schematic file", cU.error), RU.current && (TU(!1), WU("Could not read the selected file."))
                }, cU.readAsDataURL(aU)
              }
            })]
          }) : FU ? (0, YU.jsxs)(YU.Fragment, {
            children: [!vU && (0, YU.jsx)(Cp, {
              path: aU,
              revision: HU.revision
            }), !vU && (0, YU.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(FU.byteSize / 1024), " KB \xb7 ", FU.dimensions.join(" \xd7 "), " blocks"]
            }), (0, YU.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: vU ? (0, YU.jsxs)(YU.Fragment, {
                children: [(0, YU.jsx)(VU.c, {
                  className: "InputGenericPopupButton",
                  disabled: zU || !xU,
                  onClick: () => {
                    BU({
                      action: "rename",
                      path: aU,
                      newPath: IU
                    })
                  },
                  children: "Rename"
                }), (0, YU.jsx)(VU.c, {
                  className: "InputGenericPopupButton",
                  disabled: zU,
                  onClick: () => {
                    nU(!1), DU(aU)
                  },
                  children: "Cancel"
                })]
              }) : (0, YU.jsxs)(YU.Fragment, {
                children: [(0, YU.jsx)(VU.c, {
                  className: "InputGenericPopupButton",
                  disabled: zU,
                  onClick: () => {
                    nU(!0)
                  },
                  children: "Rename"
                }), (0, YU.jsx)(VU.K, {
                  className: "InputGenericPopupButton",
                  disabled: zU,
                  onClick: () => {
                    BU({
                      action: "remove",
                      path: aU
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : HU && (0, YU.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function fp(UU) {
      if ("string" !== typeof UU) return null;
      try {
        const pU = JSON.parse(UU);
        return (0, FU.m)(null === pU || void 0 === pU ? void 0 : pU.worldCodeEngine) && "boolean" === typeof pU.engineLocked && Wp(pU.fallback) ? pU : (console.error("[CodeCollab] Malformed engine settings", UU), null)
      } catch (pU) {
        return console.error("[CodeCollab] Failed to parse engine settings", pU), null
      }
    }

    function Wp(UU) {
      if (null === UU) return !0;
      const pU = null === UU || void 0 === UU ? void 0 : UU.location;
      return "string" === typeof(null === UU || void 0 === UU ? void 0 : UU.reason) && (null === pU || "string" === typeof(null === pU || void 0 === pU ? void 0 : pU.path) && Number.isInteger(pU.line))
    }

    function qp(UU) {
      return UU >= IU.f ? "full" : UU >= 3e4 ? "counter" : "none"
    }

    function lp(UU) {
      let {
        length: pU,
        worldCodeOtherFilesLength: aU
      } = UU;
      const {
        t: EU,
        selectedLanguage: cU
      } = (0, WU.J)(), XU = void 0 !== aU, dU = XU ? (sU = aU, (HU = pU) >= (0, IU.G)(sU) ? "full" : HU + sU >= 48e4 ? "counter" : "none") : qp(pU);
      var HU, sU;
      const hU = "full" === dU ? XU ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        DU = (0, WU.s)(cU.code, hU),
        vU = (XU ? IU.J : IU.f).toLocaleString(DU),
        AU = XU ? pU + aU : pU;
      return (0, YU.jsxs)(YU.Fragment, {
        children: ["counter" === dU && (0, YU.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: EU(hU, {
            length: AU.toLocaleString(DU),
            max: vU
          })
        }), (0, YU.jsx)("div", {
          className: "full" === dU ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === dU && EU(hU, {
            max: vU
          })
        })]
      })
    }

    function Rp(UU) {
      let {
        fallback: pU,
        onGoToLine: aU
      } = UU;
      const {
        t: EU
      } = (0, WU.J)(), {
        location: cU
      } = pU;
      return (0, YU.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [EU("codeEditorEngine:notice", {
          reason: pU.reason
        }), cU && (0, YU.jsxs)(YU.Fragment, {
          children: [" ", (0, YU.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              aU(cU.path, cU.line)
            },
            children: EU("codeEditorEngine:goToLine", {
              line: String(cU.line)
            })
          })]
        })]
      })
    }
    var Fp = aU(43507),
      Pp = aU(8791),
      Ip = aU(43550),
      Zp = aU(7609),
      xp = aU(43556),
      zp = aU(43563),
      Bp = aU(43570),
      Yp = aU(43578),
      Np = aU(89),
      Lp = aU(1199),
      Gp = aU(43580);
    const Sp = ["chat", "console", "worldView", "docs", "ai"],
      ip = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      jp = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      ep = ["left", "right", "top", "bottom"];

    function Qp(UU) {
      return {
        ids: [UU],
        active: UU
      }
    }
    const tp = {
      left: [Qp("chat")],
      right: [Qp("worldView"), Qp("docs"), Qp("ai")],
      top: [],
      bottom: [Qp("console")]
    };

    function Jp(UU) {
      return "left" === UU || "right" === UU
    }

    function yp(UU, pU) {
      return ep.find((aU => UU[aU].some((UU => UU.ids.includes(pU)))))
    }

    function kp(UU, pU) {
      return UU[yp(UU, pU)].find((UU => UU.ids.includes(pU)))
    }

    function op(UU, pU) {
      return Object.fromEntries(ep.map((aU => [aU, UU[aU].map(pU).filter((UU => UU.ids.length > 0))])))
    }

    function gp(UU, pU) {
      const aU = UU.ids.indexOf(pU);
      if (-1 === aU) return UU;
      const EU = UU.ids.filter((UU => UU !== pU));
      return {
        ids: EU,
        active: UU.active === pU ? EU[Math.min(aU, EU.length - 1)] : UU.active
      }
    }

    function mp(UU, pU, aU) {
      if ("join" in aU) return aU.join === pU ? UU : op(UU, (UU => {
        const EU = gp(UU, pU);
        return EU.ids.includes(aU.join) ? {
          ids: [...EU.ids, pU],
          active: pU
        } : EU
      }));
      const EU = op(UU, (UU => gp(UU, pU)));
      return EU[aU.dock].push(Qp(pU)), EU
    }

    function wp(UU, pU) {
      return kp(UU, pU).active === pU ? UU : op(UU, (UU => UU.ids.includes(pU) ? {
        ...UU,
        active: pU
      } : UU))
    }

    function Op(UU, pU) {
      return op(UU, (UU => {
        const aU = UU.ids.filter((UU => pU.includes(UU)));
        return {
          ids: aU,
          active: aU.includes(UU.active) ? UU.active : aU[0]
        }
      }))
    }

    function Ua(UU, pU) {
      const aU = Op(UU, pU);
      return ep.flatMap((UU => aU[UU].map((UU => UU.active))))
    }

    function pa(UU, pU) {
      return ep.every((aU => UU[aU].length === pU[aU].length && UU[aU].every(((UU, EU) => {
        const cU = pU[aU][EU];
        return UU.active === cU.active && UU.ids.length === cU.ids.length && UU.ids.every(((UU, pU) => cU.ids[pU] === UU))
      }))))
    }
    const aa = new Bp.d("codeEditorPanelDocks", tp, (function(UU) {
      if ("object" !== typeof UU || null === UU) return null;
      const pU = new Set,
        aU = Object.fromEntries(ep.map((aU => {
          const EU = UU[aU],
            cU = (Array.isArray(EU) ? EU : []).flatMap((UU => {
              if ("object" !== typeof UU || null === UU) return [];
              const {
                ids: aU,
                active: EU
              } = UU, cU = (Array.isArray(aU) ? aU : []).filter((UU => !(!Sp.includes(UU) || pU.has(UU)) && (pU.add(UU), !0)));
              return 0 === cU.length ? [] : [{
                ids: cU,
                active: cU.includes(EU) ? EU : cU[0]
              }]
            }));
          return [aU, cU]
        })));
      for (const EU of Sp) pU.has(EU) || aU[yp(tp, EU)].push(Qp(EU));
      return aU
    }));

    function Ea(UU) {
      aa.set(wp(aa.get(), UU))
    }

    function ca(UU) {
      let {
        ids: pU,
        front: aU,
        closers: EU,
        activate: cU,
        onPress: XU,
        consumeClick: dU
      } = UU;
      const {
        t: HU
      } = (0, WU.J)();
      return (0, YU.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: pU.map((UU => {
          const pU = HU(ip[UU]),
            sU = EU[UU],
            hU = "worldView" === UU && UU !== aU;
          return (0, YU.jsxs)("div", {
            className: fU()("PanelTab", {
              Front: UU === aU,
              Closable: !!sU,
              Paused: hU
            }),
            children: [(0, YU.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": UU === aU,
              "data-pad-tab": !0,
              "data-pad-selected": UU === aU ? "true" : "false",
              "data-pad-key": `panelTab-${UU}`,
              onPointerDown: XU && (pU => {
                XU(UU, pU)
              }),
              onClick: () => {
                dU() || cU(UU)
              },
              children: [XU && (0, YU.jsx)(xU.d, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, YU.jsx)(xU.d, {
                name: hU ? "pause" : jp[UU]
              }), (0, YU.jsx)("span", {
                className: "PanelTabTitle",
                children: hU ? HU("codeEditorPanels:worldPaused") : pU
              })]
            }), sU && (0, YU.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": HU("codeEditorPanels:closeTab", {
                panel: pU
              }),
              onClick: sU,
              children: (0, YU.jsx)(xU.d, {
                name: "xmark"
              })
            })]
          }, UU)
        }))
      })
    }
    const Xa = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      da = ["ai", "docs"];

    function Ha(UU) {
      return UU.includes("console") ? "max(10rem, 45%)" : UU.some((UU => da.includes(UU))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function sa(UU) {
      const pU = pU => UU[pU].flatMap((UU => UU.ids)),
        aU = UU => {
          const aU = pU(UU);
          return aU.length > 0 ? Xa.find((UU => {
            let [pU] = UU;
            return aU.includes(pU)
          }))[1] : "0px"
        },
        EU = pU("left").some((UU => "chat" !== UU));
      return {
        left: aU("left"),
        right: EU ? `min(${aU("right")}, calc(70% - ${aU("left")}))` : aU("right"),
        top: Ha(pU("top")),
        bottom: Ha(pU("bottom"))
      }
    }

    function ha(UU) {
      let {
        id: pU,
        host: aU,
        front: cU
      } = UU;
      const XU = (0, EU.useRef)(null);
      return (0, EU.useLayoutEffect)((() => {
        const UU = XU.current;
        return UU.appendChild(aU), () => {
          UU.removeChild(aU)
        }
      }), [aU]), (0, YU.jsx)("div", {
        ref: XU,
        className: fU()("CodeEditorPanelSlot", {
          Behind: !cU
        }),
        "data-panel-id": pU
      })
    }

    function Da(UU) {
      let {
        dock: pU,
        groups: aU,
        groupKey: EU,
        size: cU,
        hostFor: XU,
        closers: dU,
        worldExpanded: HU,
        movable: sU,
        onPress: hU,
        consumeClick: DU,
        activate: vU,
        hint: AU
      } = UU;
      const MU = Jp(pU),
        KU = aU.some((UU => "worldView" === UU.active)),
        VU = KU && HU,
        bU = UU => aU.some((pU => pU.ids.includes(UU)));
      return (0, YU.jsx)(Gp.e, {
        side: pU,
        defaultSize: cU,
        covers: VU ? "always" : bU("worldView") || bU("ai") ? "narrow" : void 0,
        className: fU()({
          HoldsWorld: bU("worldView")
        }),
        children: (0, YU.jsx)("div", {
          className: fU()("CodeEditorDock", MU ? "Vertical" : "Horizontal", {
            WorldInFront: KU,
            WorldExpanded: VU,
            Movable: sU
          }),
          "data-dock": pU,
          children: aU.map(((UU, pU) => {
            const cU = pU === aU.length - 1,
              HU = UU.active,
              KU = UU.ids.length > 1,
              VU = "worldView" === HU && !KU && MU ? void 0 : 100 / aU.length + "%";
            return (0, YU.jsx)(Gp.e, {
              side: cU ? void 0 : MU ? "top" : "left",
              defaultSize: cU ? void 0 : VU,
              onClose: KU ? void 0 : dU[HU],
              className: fU()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === HU,
                Tabbed: KU
              }),
              children: (0, YU.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": HU,
                children: [KU && (0, YU.jsx)(ca, {
                  ids: UU.ids,
                  front: HU,
                  closers: dU,
                  activate: vU,
                  onPress: sU ? hU : void 0,
                  consumeClick: DU
                }), (0, YU.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: UU.ids.map((UU => (0, YU.jsx)(ha, {
                    id: UU,
                    host: XU(UU),
                    front: UU === HU
                  }, UU)))
                }), (null === AU || void 0 === AU ? void 0 : AU.front) === HU && (0, YU.jsx)(nU.e, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: AU.content
                })]
              })
            }, EU(UU))
          }))
        })
      })
    }
    const va = 40,
      Aa = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function na(UU) {
      return [UU.left + UU.width / 2, UU.top + UU.height / 2]
    }

    function Ma(UU) {
      const [pU, aU] = na(UU);
      return {
        left: pU - 70,
        top: aU - 70,
        width: 140,
        height: 140
      }
    }

    function Ka(UU, pU) {
      const {
        left: aU,
        top: EU,
        width: cU,
        height: XU
      } = UU;
      return pU ? {
        left: aU,
        top: EU + XU / 2,
        width: cU,
        height: XU / 2
      } : {
        left: aU + cU / 2,
        top: EU,
        width: cU / 2,
        height: XU
      }
    }

    function Va(UU, pU) {
      let {
        main: aU,
        centre: EU
      } = pU;
      if (Jp(UU)) {
        const pU = .3 * EU.width;
        return {
          left: "left" === UU ? EU.left : EU.left + EU.width - pU,
          top: aU.top,
          width: pU,
          height: aU.height
        }
      }
      const cU = .3 * EU.height;
      return {
        left: EU.left,
        top: "top" === UU ? EU.top : EU.top + EU.height - cU,
        width: EU.width,
        height: cU
      }
    }

    function ba(UU, pU, aU, EU) {
      return Jp(UU) ? aU.codeWidth + EU - pU.width < 280 : aU.code.height + EU - pU.height < 160
    }

    function Ca(UU, pU, aU) {
      const [EU, cU] = na(pU), XU = UU.filter((UU => "worldView" !== UU));
      let dU = null,
        HU = 1 / 0;
      for (const sU of XU.length > 0 ? XU : UU) {
        const UU = aU.groups[sU];
        if (UU) {
          const [pU, aU] = na(UU), XU = Math.hypot(pU - EU, aU - cU);
          XU < HU && (dU = sU, HU = XU)
        }
      }
      return dU
    }

    function ra(UU, pU, aU, EU) {
      const cU = yp(UU, aU),
        XU = Op(UU, pU)[cU],
        dU = EU.groups[aU];
      if (!XU.some((UU => 1 === UU.ids.length && UU.ids[0] === aU)) || !dU) return null;
      const HU = Jp(cU);
      if (!(XU.length > 1 ? (HU ? dU.height : dU.width) < 160 : HU ? EU.codeWidth < 280 : EU.code.height < 160)) return null;
      return Ca(Object.keys(EU.groups).filter((UU => UU !== aU)), dU, EU)
    }

    function Ta(UU, pU, aU, EU) {
      const cU = Op(UU, pU),
        XU = ep.flatMap((UU => cU[UU].filter((UU => !UU.ids.includes(aU))).map((UU => UU.active)))),
        dU = UU => cU[UU].filter((UU => UU.ids.some((UU => UU !== aU)))).length + 1,
        HU = yp(UU, aU),
        sU = 1 === cU[HU].length && 1 === cU[HU][0].ids.length && !!EU.docks[HU],
        hU = UU => sU && Jp(UU) === Jp(HU) ? Jp(UU) ? EU.docks[HU].width : EU.docks[HU].height : 0,
        DU = cU[HU].some((UU => 1 === UU.ids.length && UU.ids[0] === aU)),
        vU = (UU, pU) => {
          const XU = cU[UU].findIndex((UU => UU.ids.includes("worldView"))),
            dU = cU[UU][XU],
            HU = null === dU || void 0 === dU ? void 0 : dU.ids.filter((UU => UU !== aU));
          if (!Jp(UU) || "worldView" === aU || "worldView" !== (null === HU || void 0 === HU ? void 0 : HU.join())) return 0;
          return 1 === dU.ids.length && XU < cU[UU].length - 1 ? EU.groups.worldView.height : Math.min(9 * pU.width / 16, pU.height / 2)
        },
        AU = UU => {
          const pU = EU.docks[UU];
          if (!pU || UU === HU && DU) return !1;
          const aU = vU(UU, pU);
          return ((Jp(UU) ? pU.height : pU.width) - aU) / (dU(UU) - (aU > 0 ? 1 : 0)) < 160
        },
        nU = [],
        MU = (XU, dU) => {
          var HU;
          dU ? nU.push({
            ...XU,
            place: {
              join: dU
            },
            preview: EU.groups[dU],
            keepsCodeRoom: !0
          }) : (HU = XU.place, pa(Op(mp(UU, aU, HU), pU), cU) || nU.push({
            ...XU,
            keepsCodeRoom: !1
          }))
        },
        [KU, VU] = na(EU.main),
        [bU, CU] = na(EU.code),
        rU = {
          left: [EU.main.left + 10 + 20, VU],
          right: [EU.main.left + EU.main.width - 10 - 20, VU],
          top: [KU, EU.main.top + 10 + 20],
          bottom: [KU, EU.main.top + EU.main.height - 10 - 20]
        };
      for (const TU of ep) {
        const UU = {
            dock: TU
          },
          pU = EU.docks[TU],
          aU = dU(TU) > 1 && pU ? Ka(pU, Jp(TU)) : Va(TU, EU),
          HU = (0 === cU[TU].length ? ba(TU, aU, EU, hU(TU)) : AU(TU)) ? Ca(XU, aU, EU) : null,
          [sU, DU] = Aa[TU];
        MU({
          key: `edge-${TU}`,
          kind: "edge",
          arrow: TU,
          x: rU[TU][0],
          y: rU[TU][1],
          place: UU,
          preview: aU
        }, HU), MU({
          key: `compass-${TU}`,
          kind: "compass",
          arrow: TU,
          x: bU + 44 * sU,
          y: CU + 44 * DU,
          place: UU,
          preview: aU
        }, HU)
      }
      for (const TU of XU) {
        const UU = EU.groups[TU];
        if (UU) {
          const [pU, aU] = na(UU);
          nU.push({
            key: `tab-${TU}`,
            kind: "tab",
            arrow: null,
            x: pU,
            y: aU,
            place: {
              join: TU
            },
            preview: UU,
            keepsCodeRoom: !1
          })
        }
      }
      return nU
    }

    function fa(UU, pU, aU) {
      var EU, cU;
      const XU = UU => {
        let {
          left: EU,
          top: cU,
          width: XU,
          height: dU
        } = UU;
        return pU >= EU && pU <= EU + XU && aU >= cU && aU <= cU + dU
      };
      return null !== (EU = null !== (cU = UU.find((UU => Math.abs(pU - UU.x) <= 20 && Math.abs(aU - UU.y) <= 20))) && void 0 !== cU ? cU : UU.find((UU => "tab" === UU.kind && XU(UU.preview)))) && void 0 !== EU ? EU : null
    }
    const Wa = {
      left: {
        name: "arrow-left"
      },
      right: {
        name: "arrow-left",
        flip: "horizontal"
      },
      top: {
        name: "arrow-up"
      },
      bottom: {
        name: "arrow-up",
        flip: "vertical"
      }
    };

    function qa(UU) {
      let {
        drag: pU
      } = UU;
      const {
        t: aU
      } = (0, WU.J)(), {
        main: EU,
        guides: cU,
        target: XU
      } = pU, dU = UU => ({
        left: UU.left - EU.left,
        top: UU.top - EU.top,
        width: UU.width,
        height: UU.height
      }), HU = cU.some((UU => "compass" === UU.kind)), sU = pU.x - EU.left > EU.width - 200;
      return (0, YU.jsxs)("div", {
        className: "PanelDockGuides",
        children: [XU && (0, YU.jsx)("div", {
          className: "PanelDockPreview",
          style: dU(XU.preview)
        }), HU && (0, YU.jsx)(nU.e, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: dU(Ma(pU.code))
        }), cU.map((UU => {
          const pU = UU.arrow && Wa[UU.arrow];
          return (0, YU.jsxs)("div", {
            className: fU()("PanelDockGuide", `PanelDockGuide-${UU.kind}`, {
              Targeted: UU === XU
            }),
            style: dU({
              left: UU.x - 20,
              top: UU.y - 20,
              width: va,
              height: va
            }),
            children: [pU && (0, YU.jsx)(xU.d, {
              name: pU.name,
              flip: pU.flip
            }), !pU && (0, YU.jsx)(xU.d, {
              name: "layer-group"
            })]
          }, UU.key)
        })), (0, YU.jsxs)(nU.e, {
          level: 2,
          className: fU()("PanelDockDragLabel", {
            Left: sU
          }),
          style: {
            left: pU.x - EU.left,
            top: pU.y - EU.top
          },
          children: [aU(ip[pU.id]), XU && "join" in XU.place && (0, YU.jsx)("div", {
            className: "PanelDockDragNote",
            children: aU(XU.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: aU(ip[XU.place.join])
            })
          })]
        })]
      })
    }
    var la = aU(2358),
      Ra = aU(65),
      Fa = aU(2231),
      Pa = aU(1685);

    function Ia(UU, pU) {
      (0, EU.useEffect)((() => {
        if (!UU) return;
        const aU = UU => {
          if ("Escape" === UU.key) {
            if (!(0, Fa.w)(pU)) return;
            UU.stopPropagation(), UU.preventDefault(), pU()
          } else aU = UU.code, Object.entries(CU.D).some((UU => {
            let [pU, EU] = UU;
            const cU = Ra.f[pU];
            return cU.includes("ui") && !cU.includes("core") && EU.includes(aU)
          })) && !(0, Pa.k)(UU.target) && UU.preventDefault();
          var aU
        };
        window.addEventListener("keydown", aU, !0);
        const EU = (0, Fa.p)(pU);
        return () => {
          window.removeEventListener("keydown", aU, !0), EU()
        }
      }), [UU, pU])
    }

    function Za(UU) {
      const {
        left: pU,
        top: aU,
        width: EU,
        height: cU
      } = UU.getBoundingClientRect();
      return {
        left: pU,
        top: aU,
        width: EU,
        height: cU
      }
    }

    function xa(UU) {
      var pU, aU;
      const EU = Za(UU.querySelector(".CodeEditorCentreRow")),
        cU = {
          main: Za(UU),
          centre: Za(UU.querySelector(".CodeEditorCentre")),
          code: EU,
          codeWidth: EU.width - (null !== (pU = null === (aU = UU.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === aU ? void 0 : aU.getBoundingClientRect().width) && void 0 !== pU ? pU : 0),
          docks: {},
          groups: {}
        };
      for (const XU of UU.querySelectorAll("[data-dock]")) cU.docks[XU.dataset.dock] = Za(XU);
      for (const XU of UU.querySelectorAll("[data-group-front]")) cU.groups[XU.dataset.groupFront] = Za(XU);
      return cU
    }

    function za(UU, pU, aU) {
      const [cU, XU] = (0, EU.useState)(null), dU = (0, EU.useRef)({
        layout: UU,
        shown: pU,
        onDrop: aU
      });
      dU.current = {
        layout: UU,
        shown: pU,
        onDrop: aU
      };
      const HU = (0, EU.useRef)(null),
        sU = (0, EU.useRef)(!1);
      Ia(null !== cU, (0, EU.useCallback)((() => {
        var UU;
        null === (UU = HU.current) || void 0 === UU || UU.call(HU)
      }), []));
      const hU = (0, EU.useCallback)(((UU, pU) => {
        if (0 !== pU.button || HU.current) return;
        pU.preventDefault();
        const aU = pU.currentTarget,
          EU = aU.closest(".CodeEditorMainArea"),
          {
            pointerId: cU,
            clientX: hU,
            clientY: DU
          } = pU;
        let vU = null;
        sU.current = !1;
        const AU = pU => {
            if (pU.pointerId === cU) {
              if (!vU) {
                if (Math.hypot(pU.clientX - hU, pU.clientY - DU) < 6) return;
                const {
                  layout: aU,
                  shown: cU
                } = dU.current, XU = xa(EU);
                vU = {
                  id: UU,
                  x: 0,
                  y: 0,
                  main: XU.main,
                  code: XU.code,
                  guides: Ta(aU, cU, UU, XU),
                  target: null
                }, sU.current = !0, (0, la.u)()
              }
              pU.preventDefault(), vU = {
                ...vU,
                x: pU.clientX,
                y: pU.clientY,
                target: fa(vU.guides, pU.clientX, pU.clientY)
              }, XU(vU)
            }
          },
          nU = pU => {
            if (pU.pointerId !== cU) return;
            const aU = vU && fa(vU.guides, pU.clientX, pU.clientY);
            VU(), KU(), aU && dU.current.onDrop(UU, aU.place, aU.keepsCodeRoom)
          },
          MU = UU => {
            UU.pointerId === cU && bU()
          },
          KU = () => {
            setTimeout((() => {
              sU.current = !1
            }))
          },
          VU = () => {
            HU.current = null, window.removeEventListener("pointermove", AU), window.removeEventListener("pointerup", nU), window.removeEventListener("lostpointercapture", MU), aU.isConnected && aU.hasPointerCapture(cU) && aU.releasePointerCapture(cU), XU(null)
          },
          bU = () => {
            VU(), sU.current && window.addEventListener("pointerup", KU, {
              once: !0
            })
          };
        HU.current = bU, aU.setPointerCapture(cU), window.addEventListener("pointermove", AU), window.addEventListener("pointerup", nU), window.addEventListener("lostpointercapture", MU)
      }), []);
      return {
        drag: cU,
        press: hU,
        consumeClick: (0, EU.useCallback)((() => sU.current), [])
      }
    }

    function Ba(UU) {
      const pU = [],
        aU = document.activeElement;
      let EU = null;
      for (const cU of UU) {
        for (const UU of cU.querySelectorAll("*")) 0 === UU.scrollTop && 0 === UU.scrollLeft || pU.push([UU, UU.scrollTop, UU.scrollLeft]);
        aU instanceof HTMLElement && cU.contains(aU) && (EU = () => aU)
      }
      return () => {
        var UU, aU;
        for (const [EU, cU, XU] of pU) EU.scrollTop = cU, EU.scrollLeft = XU;
        null === (UU = EU) || void 0 === UU || null === (aU = UU()) || void 0 === aU || aU.focus({
          preventScroll: !0
        })
      }
    }

    function ua() {
      const UU = (0, Lp.m)(Gp.i),
        [pU, aU] = (0, Bp.v)(aa),
        EU = UU ? tp : pU,
        cU = pa(EU, tp) ? null : () => {
          aU(tp)
        };
      return {
        narrow: UU,
        layout: EU,
        setLayout: aU,
        reset: cU
      }
    }

    function Ya(UU) {
      const {
        layout: pU
      } = ua();
      return Ua(pU, UU)
    }

    function Na(UU) {
      let {
        panels: pU,
        worldExpanded: aU,
        children: cU
      } = UU;
      const {
        t: XU
      } = (0, WU.J)(), {
        narrow: dU,
        layout: HU,
        setLayout: sU
      } = ua(), hU = !dU && !aU, DU = Sp.filter((UU => !1 !== pU[UU])), vU = UU => pU[UU], [AU] = (0, EU.useState)((() => new Map)), nU = (0, EU.useRef)(HU), MU = (0, EU.useRef)(null);
      pa(nU.current, HU) || (MU.current ??= Ba(AU.values())), (0, EU.useLayoutEffect)((() => {
        var UU;
        nU.current = HU, null === (UU = MU.current) || void 0 === UU || UU.call(MU), MU.current = null
      }), [HU]);
      const [KU, VU] = (0, EU.useState)(null);
      (0, EU.useEffect)((() => {
        if (!KU) return;
        const UU = setTimeout((() => {
          VU(null)
        }), 5e3);
        return () => {
          clearTimeout(UU)
        }
      }), [KU]);
      const bU = (0, EU.useCallback)(((UU, pU) => {
          VU({
            front: UU,
            content: XU("codeEditorPanels:joinedForCode", {
              panel: XU(ip[UU]),
              group: XU(ip[pU])
            })
          })
        }), [XU]),
        CU = (0, EU.useCallback)(((UU, pU, aU) => {
          sU(mp(aa.get(), UU, pU)), aU && "join" in pU && bU(UU, pU.join)
        }), [sU, bU]),
        {
          drag: rU,
          press: TU,
          consumeClick: qU
        } = za(HU, DU, CU),
        lU = (0, EU.useRef)(null);
      lU.current = (UU, pU) => {
        const aU = pU.target;
        hU && aU.closest("[data-panel-drag]") && !aU.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && TU(UU, pU)
      };
      const RU = UU => {
          let pU = AU.get(UU);
          return pU || (pU = document.createElement("div"), pU.className = "CodeEditorPanelHost", pU.addEventListener("pointerdown", (pU => {
            lU.current(UU, pU)
          })), AU.set(UU, pU)), pU
        },
        FU = (UU, pU) => {
          const aU = ra(pU, DU, UU, xa(RU(UU).closest(".CodeEditorMainArea")));
          return aU ? (bU(UU, aU), mp(pU, UU, {
            join: aU
          })) : pU
        },
        PU = (0, EU.useRef)(null),
        IU = DU.join();
      (0, EU.useLayoutEffect)((() => {
        const UU = PU.current;
        PU.current = DU;
        const pU = DU.filter((pU => UU && !UU.includes(pU)));
        if (dU || 0 === pU.length) return;
        const aU = aa.get(),
          EU = pU.reduce(wp, aU),
          cU = 1 === pU.length ? FU(pU[0], EU) : EU;
        pa(cU, aU) || sU(cU)
      }), [IU, dU]);
      const ZU = Object.fromEntries(DU.map((UU => [UU, vU(UU).close]))),
        xU = Op(HU, DU),
        zU = UU => kp(HU, UU.ids[0]).ids[0],
        BU = sa(xU),
        uU = UU => xU[UU].length > 0 && (0, YU.jsx)(Da, {
          dock: UU,
          groups: xU[UU],
          groupKey: zU,
          size: BU[UU],
          hostFor: RU,
          closers: ZU,
          worldExpanded: aU,
          movable: hU,
          onPress: TU,
          consumeClick: qU,
          activate: Ea,
          hint: KU
        });
      return (0, YU.jsxs)(YU.Fragment, {
        children: [uU("left"), (0, YU.jsxs)("div", {
          className: fU()("CodeEditorCentre", {
            HoldsWorld: [...xU.top, ...xU.bottom].some((UU => UU.ids.includes("worldView")))
          }),
          children: [uU("top"), (0, YU.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: cU
          }), uU("bottom")]
        }), uU("right"), rU && (0, YU.jsx)(qa, {
          drag: rU
        }), DU.map((UU => (0, Np.createPortal)(vU(UU).content, RU(UU), UU)))]
      })
    }

    function La(UU) {
      let {
        label: pU,
        hint: aU
      } = UU;
      return (0, YU.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, YU.jsx)("span", {
          children: pU
        }), (0, YU.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: aU
        })]
      })
    }

    function Ga(UU) {
      let {
        label: pU,
        hint: aU,
        checked: EU,
        onChange: cU
      } = UU;
      return (0, YU.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, YU.jsx)(La, {
          label: pU,
          hint: aU
        }), (0, YU.jsx)(Zp.b, {
          checked: EU,
          onChange: UU => {
            cU(UU.target.checked)
          }
        })]
      })
    }

    function Sa(UU) {
      let {
        setting: pU,
        label: aU,
        hint: EU
      } = UU;
      const [cU, XU] = (0, Bp.v)(pU);
      return (0, YU.jsx)(Ga, {
        label: aU,
        hint: EU,
        checked: cU,
        onChange: XU
      })
    }

    function ia() {
      const {
        t: UU
      } = (0, WU.J)(), pU = (0, Ip.e)(), aU = (0, Ip.g)();
      return pU ? (0, YU.jsx)(YU.Fragment, {
        children: ["logs", "errors"].map((EU => {
          var cU;
          const XU = Fp.u[EU],
            dU = pU.state.rules.find((UU => UU.key === XU));
          return dU ? (0, YU.jsx)(Ga, {
            label: UU("logs" === EU ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: UU("codeEditorConsole:inChatHint"),
            checked: null !== (cU = aU.get(XU)) && void 0 !== cU ? cU : !0 === dU.value,
            onChange: UU => {
              aU.hold(XU, UU, pU.send({
                type: "setRule",
                key: XU,
                value: UU
              }, `rule:${XU}`))
            }
          }, XU) : null
        }))
      }) : null
    }

    function ja() {
      const {
        t: UU
      } = (0, WU.J)(), {
        reset: pU
      } = ua();
      return pU ? (0, YU.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, YU.jsx)(La, {
          label: UU("codeEditorPanels:panelLayout"),
          hint: UU("codeEditorPanels:panelLayoutHint")
        }), (0, YU.jsx)(VU.e, {
          className: "CodeEditorButton",
          onClick: pU,
          children: UU("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function ea(UU) {
      let {
        engine: pU,
        onSetEngine: aU,
        aiHints: EU,
        isWorldCode: cU,
        variation: XU
      } = UU;
      const {
        t: dU
      } = (0, WU.J)(), [HU] = (0, Bp.v)(Bp.g), {
        answer: sU,
        hasPlayer: hU
      } = (0, zp.c)(xp.i);
      return (0, YU.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, YU.jsx)(ap.c, {
          children: dU("codeEditor:moreOptions")
        }), pU && (0, YU.jsx)(Ga, {
          label: dU("codeEditorEngine:toggle"),
          hint: dU("codeEditorEngine:toggleHint"),
          checked: "ses" === pU,
          onChange: UU => {
            aU(UU ? "ses" : "quickjs")
          }
        }), EU && (0, YU.jsx)(Ga, {
          label: dU("codeEditorAiHints:toggle"),
          hint: dU("codeEditorAiHints:toggleHint"),
          checked: EU.shown,
          onChange: EU.setShown
        }), EU && hU && (0, YU.jsx)(Ga, {
          label: dU("aiHelperSafetyCheck:toggle"),
          hint: dU("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === sU,
          onChange: Yp.f
        }), EU && Bp.g.canChange && (0, YU.jsx)(Ga, {
          label: dU("codeEditorAiKeySafetyCheck:toggle"),
          hint: dU("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: HU,
          onChange: Yp.d
        }), (0, YU.jsx)(Sa, {
          setting: Bp.o,
          label: dU("codeEditorConsole:errorNotes"),
          hint: dU("codeEditorConsole:errorNotesHint")
        }), (0, YU.jsx)(Sa, {
          setting: Bp.r,
          label: dU("codeEditorConsole:logNotes"),
          hint: dU("codeEditorConsole:logNotesHint")
        }), cU && (0, YU.jsx)(Sa, {
          setting: Bp.t,
          label: dU("codeEditorWhatRan:toggle"),
          hint: dU("codeEditorWhatRan:toggleHint")
        }), (0, YU.jsx)(ia, {}), (0, YU.jsx)(ja, {}), XU && (0, YU.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, YU.jsx)(Pp.e, {
            label: "codeEditor:variationLabel",
            children: (0, YU.jsx)(Vp.e, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: XU.name,
              onValueChange: XU.setName,
              onEnter: XU.reload
            })
          }), (0, YU.jsx)(VU.A, {
            className: "CodeEditorButton",
            onClick: XU.reload,
            children: dU("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var Qa = aU(1906),
      ta = aU(40092),
      Ja = aU(40095);

    function ya(UU) {
      let {
        close: pU
      } = UU;
      const {
        t: aU
      } = (0, WU.J)(), EU = [{
        name: aU("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: aU("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: aU("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, YU.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, YU.jsx)(ap.c, {
          children: aU("codeEditor:tutorialsTitle")
        }), (0, YU.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: EU.map((UU => (0, YU.jsx)(VU.c, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              pU(), (0, Ja.K)(UU.tutorial)
            },
            children: UU.name
          }, UU.tutorial)))
        })]
      })
    }
    var ka = aU(43);

    function oa() {
      const {
        t: UU
      } = (0, WU.J)();
      return (0, YU.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, YU.jsx)("p", {
          children: UU("winterGameJam:enter")
        }), (0, YU.jsx)("p", {
          children: UU("winterGameJam:prize")
        })]
      })
    }

    function ga(UU) {
      let {
        onPublish: pU
      } = UU;
      return BU.NotificationProvider.showCustomPopup({
        body: UU => (0, YU.jsx)(zU.i, {
          className: "WinterGameJamPopup",
          title: "winterGameJam:title",
          subtitle: (0, YU.jsx)(oa, {}),
          confirm: {
            text: "winterGameJam:publish",
            onClick: () => {
              UU(), pU()
            }
          }
        }),
        unlockPointerKey: "winterGameJam",
        middleScreenPopupContainerClassName: tU.d
      })
    }
    const ma = "winterGameJamPopupShown",
      wa = ["welcome", "docsOverview", "aiHelperOverview"];

    function Oa(UU) {
      let {
        onExport: pU
      } = UU;
      const {
        t: aU
      } = (0, WU.J)(), cU = (0, EU.useRef)(null), XU = (0, EU.useRef)(pU);
      XU.current = pU;
      const dU = () => {
        ka.g.setItem(ma, !0), cU.current = ga({
          onPublish: () => {
            XU.current("Holiday")
          }
        })
      };
      return (0, EU.useEffect)((() => {
        const UU = () => {
          !0 === ka.g.getItem(ma) || wa.some((UU => null !== (0, Ja.m)(UU))) || BU.NotificationProvider.hasPopup() || dU()
        };
        let pU = setTimeout(UU, 0);
        const aU = () => {
            clearTimeout(pU), pU = setTimeout(UU, 0)
          },
          EU = (0, Ja.O)(aU),
          XU = BU.NotificationProvider.subscribePopupChanges(aU);
        return () => {
          var UU;
          clearTimeout(pU), EU(), XU(), null === (UU = cU.current) || void 0 === UU || UU.tearDownNotification()
        }
      }), []), (0, YU.jsxs)(VU.c, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: aU("winterGameJam:button"),
        onClick: dU,
        children: [(0, YU.jsx)(xU.d, {
          name: "snowflake"
        }), (0, YU.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: aU("winterGameJam:button")
        })]
      })
    }
    var UE = aU(823),
      pE = aU(2716),
      aE = aU(43313),
      EE = aU(3921);
    const cE = (0, EU.forwardRef)((function(UU, pU) {
      let {
        value: aU,
        onChange: EU,
        onSubmit: cU,
        placeholder: XU,
        maxLength: dU,
        rows: HU = 2,
        allowNewLines: sU = !1,
        onKeyDown: hU,
        before: DU
      } = UU;
      const {
        t: vU
      } = (0, WU.J)(), AU = "" !== aU.trim(), nU = () => {
        AU && cU()
      };
      return (0, YU.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [DU, (0, YU.jsx)("textarea", {
          ref: pU,
          className: "PanelPromptInput",
          value: aU,
          maxLength: dU,
          rows: HU,
          placeholder: XU,
          spellCheck: !1,
          autoComplete: "off",
          onChange: UU => {
            EU(sU ? UU.target.value : UU.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: UU => {
            (0, Pa.c)(UU.nativeEvent) ? UU.stopPropagation(): "Escape" !== UU.key && (UU.stopPropagation(), null === hU || void 0 === hU || hU(UU), UU.defaultPrevented || "Enter" !== UU.key || sU && UU.shiftKey || (UU.preventDefault(), nU()))
          }
        }), (0, YU.jsx)(VU.c, {
          className: "PanelPromptSend",
          disabled: !AU,
          onClick: nU,
          ariaLabel: vU("codeEditorPanels:send"),
          children: (0, YU.jsx)(xU.d, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function XE(UU) {
      let {
        inputRef: pU
      } = UU;
      const {
        t: aU
      } = (0, WU.J)(), {
        messages: cU,
        reportedPlayers: XU,
        channel: dU
      } = (0, EE.k)(), [HU, sU] = (0, EU.useState)(""), hU = (0, EU.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, YU.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, YU.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, YU.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: aU("codeEditorChat:title")
          })
        }), 0 === cU.length ? (0, YU.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: aU("codeEditorChat:empty")
        }) : (0, YU.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, YU.jsx)(aE.d, {
            messages: cU,
            reportedPlayers: XU
          })
        }), (0, YU.jsx)(cE, {
          ref: pU,
          value: HU,
          onChange: sU,
          onSubmit: () => {
            (0, EE.i)(HU), sU(""), hU.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: ZU.Vc,
          rows: 1,
          placeholder: dU ? aU("touchOnly" === (0, UE.c)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: dU.channelName
          }) : aU("codeEditorChat:placeholder"),
          before: dU && (0, YU.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: dU.elementBgColor
            },
            onClick: () => {
              EE.b.selectNextChannel(), pU.current.focus()
            },
            children: (0, YU.jsx)(pE.c, {
              text: dU.elementContent
            })
          }),
          onKeyDown: UU => {
            const pU = HU === hU.current.text;
            if ("ArrowUp" !== UU.key && "ArrowDown" !== UU.key || !pU && "" !== HU) "Tab" === UU.key && !UU.shiftKey && dU && (UU.preventDefault(), EE.b.selectNextChannel());
            else {
              UU.preventDefault();
              const aU = pU ? hU.current.stepsBack : 0;
              hU.current = (0, EE.h)(aU + ("ArrowUp" === UU.key ? 1 : -1)), sU(hU.current.text)
            }
          }
        })]
      })
    }
    var dE = aU(28),
      HE = aU(2724),
      sE = aU(1715);

    function hE(UU) {
      const pU = Math.round(UU.left),
        aU = Math.round(UU.top);
      return {
        left: pU,
        top: aU,
        width: Math.round(UU.right) - pU,
        height: Math.round(UU.bottom) - aU
      }
    }
    class DE {
      constructor(UU, pU, aU) {
        this.measure = UU, this.apply = pU, this.now = aU, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var UU, pU;
        return null !== (UU = null === (pU = this.last) || void 0 === pU ? void 0 : pU.rect) && void 0 !== UU ? UU : null
      }
      sync() {
        const UU = hE(this.measure());
        if (UU.width <= 0 || UU.height <= 0) return;
        const pU = this.now(),
          aU = this.last;
        let EU = {
          width: UU.width,
          height: UU.height
        };
        null === aU || UU.width === aU.rect.width && UU.height === aU.rect.height || (this.resizing = pU - this.resizedAt < 100, this.resizedAt = pU);
        const cU = null !== aU && this.resizing && pU - this.resizedAt < 100 && (UU.width !== aU.bufferSize.width || UU.height !== aU.bufferSize.height);
        cU && (this.stretchedAt ??= pU), cU && pU - this.stretchedAt < 250 ? EU = aU.bufferSize : this.stretchedAt = null;
        const XU = {
          rect: UU,
          bufferSize: EU
        };
        var dU, HU;
        null !== aU && (HU = XU, (dU = aU).rect.left === HU.rect.left && dU.rect.top === HU.rect.top && dU.rect.width === HU.rect.width && dU.rect.height === HU.rect.height && dU.bufferSize.width === HU.bufferSize.width && dU.bufferSize.height === HU.bufferSize.height) || (this.last = XU, this.apply(XU))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function vE(UU) {
      const {
        style: pU
      } = document.documentElement;
      for (const [aU, EU] of [
          ["--worldViewLeft", null === UU || void 0 === UU ? void 0 : UU.left],
          ["--worldViewTop", null === UU || void 0 === UU ? void 0 : UU.top],
          ["--worldViewWidth", null === UU || void 0 === UU ? void 0 : UU.width],
          ["--worldViewHeight", null === UU || void 0 === UU ? void 0 : UU.height]
        ]) void 0 === EU ? pU.removeProperty(aU) : pU.setProperty(aU, `${EU}px`)
    }

    function AE(UU, pU, aU) {
      const cU = (0, EU.useRef)(pU);
      cU.current = pU;
      const XU = (0, EU.useRef)(null);
      (0, EU.useLayoutEffect)((() => {
        if (!aU) return;
        const pU = new DE((() => UU.current.getBoundingClientRect()), (UU => {
          var pU;
          "none" !== cU.current && vE(null !== (pU = null === UU || void 0 === UU ? void 0 : UU.rect) && void 0 !== pU ? pU : null);
          (0, sE.Bb)().setGameView(UU)
        }), (() => performance.now()));
        XU.current = pU, pU.sync();
        const EU = (0, sE.ob)((() => {
          pU.sync()
        }));
        return () => {
          EU(), dE.e.set({
            worldPanelHud: null
          }), pU.stop(), XU.current = null
        }
      }), [UU, aU]), (0, EU.useLayoutEffect)((() => {
        const UU = XU.current;
        UU && (UU.sync(), vE("none" === pU ? null : UU.rect), dE.e.set({
          worldPanelHud: pU
        }))
      }), [pU, aU])
    }
    var nE = aU(1705);

    function ME(UU) {
      return (0, nE.t)().some((pU => pU !== UU))
    }

    function KE(UU, pU) {
      const [aU, cU] = (0, EU.useState)("none"), XU = (0, EU.useRef)("none"), [HU, sU] = (0, EU.useState)(!1), hU = UU => {
        XU.current = UU, cU(UU)
      }, DU = (0, EU.useCallback)((() => {
        const aU = XU.current;
        "none" !== aU && (hU("none"), (0, nE.A)(pU.request), "mouse" === aU && UU())
      }), [UU, pU]), vU = (0, EU.useCallback)((UU => {
        ME(pU.request) ? sU(!0) : (hU("mouse" === UU && "touchOnly" !== (0, UE.c)() ? "mouse" : "touch"), (0, nE.w)(pU.request))
      }), [pU]);
      return (0, dU.c)("pointerLockUpdate", (UU => {
        UU && "touch" === XU.current && "touchOnly" !== (0, UE.c)() ? hU("mouse") : UU || "mouse" !== XU.current || DU()
      })), (0, EU.useEffect)((() => {
        if (!HU) return;
        const UU = () => {
          ME(pU.request) || sU(!1)
        };
        return UU(), (0, nE.o)(UU)
      }), [HU, pU]), Ia("none" !== aU, DU), (0, EU.useEffect)((() => {
        if ("none" === aU) return;
        const UU = UU => {
          (0, Pa.k)(UU.target) && DU()
        };
        return document.addEventListener("focusin", UU), () => {
          document.removeEventListener("focusin", UU)
        }
      }), [aU, DU]), (0, EU.useEffect)((() => (document.addEventListener("pointerlockerror", DU), () => {
        document.removeEventListener("pointerlockerror", DU)
      })), [DU]), (0, EU.useEffect)((() => () => {
        "none" !== XU.current && pU.wanted() && (0, nE.A)(pU.request)
      }), [pU]), {
        control: aU,
        take: vU,
        release: DU,
        blocked: HU
      }
    }

    function VE(UU, pU) {
      return UU.map((UU => pU ? String(UU) : UU.toFixed(1))).join(", ")
    }

    function bE(UU) {
      let {
        freeCamera: pU,
        picking: aU,
        hovered: cU
      } = UU;
      const {
        t: XU
      } = (0, WU.J)(), dU = (0, EU.useRef)(null), sU = (0, EU.useRef)(null);
      return (0, EU.useEffect)((() => {
        const UU = (UU, pU) => {
            UU.textContent !== pU && (UU.textContent = pU)
          },
          aU = () => {
            const aU = pU ? HU.gameBridge.lookup("freeCameraPos", null) : null;
            UU(dU.current, VE(null !== aU && void 0 !== aU ? aU : HU.gameBridge.lookup("localPos", null), !1));
            const EU = HU.gameBridge.lookup("targetedBlockPos", null);
            UU(sU.current, EU ? VE(EU, !0) : "-")
          };
        return aU(), (0, sE.vb)(aU)
      }), [pU]), (0, YU.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, YU.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: XU(pU ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, YU.jsx)("span", {
          ref: dU
        }), (0, YU.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: XU("codeEditorWorld:lookingAt")
        }), (0, YU.jsx)("span", {
          ref: sU,
          hidden: aU
        }), aU && (0, YU.jsxs)(YU.Fragment, {
          children: [(0, YU.jsx)("span", {
            children: cU ? VE(cU.pos, !0) : "-"
          }), cU && (0, YU.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: cU.name
          })]
        })]
      })
    }
    var CE = aU(43585),
      rE = aU(2034);

    function TE(UU) {
      const pU = UU.currentTarget.getBoundingClientRect();
      return {
        x: (UU.clientX - pU.left) / pU.width,
        y: (UU.clientY - pU.top) / pU.height
      }
    }

    function fE(UU) {
      const [pU, aU] = (0, EU.useState)(!1), [cU, XU] = (0, EU.useState)(null), dU = (0, EU.useRef)(null);
      (0, EU.useEffect)((() => {
        if (!pU) return;
        let UU = null,
          aU = null,
          EU = 1 / 0;
        const cU = (0, sE.sb)((pU => {
          EU += pU;
          const cU = dU.current;
          if (cU === aU && EU < 100) return;
          aU = cU, EU = 0;
          const sU = cU && HU.gameBridge.lookup("blockAtViewPoint", cU);
          var hU, DU;
          (hU = sU) === (DU = UU) || null !== hU && null !== DU && hU.name === DU.name && (0, CE.e)(hU.pos, DU.pos) && (0, CE.e)(hU.normal, DU.normal) || (UU = sU, XU(sU), HU.gameBridge.send("setBlockHighlight", sU))
        }));
        return () => {
          cU(), null !== UU && HU.gameBridge.send("setBlockHighlight", null), XU(null)
        }
      }), [pU]);
      const sU = (0, EU.useCallback)((() => {
        aU(!1)
      }), []);
      Ia(pU, sU);
      const hU = EU => {
          if (!pU) return;
          const cU = HU.gameBridge.lookup("blockAtViewPoint", TE(EU));
          null !== cU && (aU(!1), UU(cU.pos))
        },
        DU = pU ? (0, rE.f)(hU, "pointerup") : null,
        vU = {
          onPointerDown: UU => {
            null === DU || void 0 === DU || DU.onPointerDown(UU)
          },
          onPointerMove: UU => {
            dU.current = TE(UU)
          },
          onPointerLeave: () => {
            dU.current = null
          },
          onPointerUp: null === DU || void 0 === DU ? void 0 : DU.onPointerUp,
          onClick: UU => {
            "pointerType" in UU.nativeEvent && "touch" === UU.nativeEvent.pointerType || hU(UU)
          }
        };
      return {
        picking: pU,
        setPicking: aU,
        hovered: cU,
        slotHandlers: vU
      }
    }

    function WE(UU) {
      HU.gameBridge.send("setFreeCameraMovesFly", UU)
    }

    function qE() {
      const {
        allowed: UU,
        movesFly: pU
      } = (0, DU.l)("freeCamera"), aU = (0, EU.useRef)(pU), cU = (0, EU.useRef)(pU);
      return cU.current !== pU && (cU.current = pU, aU.current = pU), (0, EU.useEffect)((() => () => {
        aU.current && WE(!1)
      }), []), {
        allowed: UU,
        on: pU,
        toggle: () => {
          aU.current = !pU, WE(!pU)
        }
      }
    }

    function lE(UU) {
      let {
        shown: pU,
        inView: aU,
        setShown: cU,
        canInsertCode: dU,
        unlock: HU
      } = UU;
      const {
        t: sU
      } = (0, WU.J)(), {
        isTouchScreen: hU
      } = (0, dE.o)(["isTouchScreen"]), vU = (0, EU.useRef)(null), AU = (0, EU.useCallback)((() => {
        var UU;
        null === (UU = vU.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === UU || UU.focus()
      }), []), {
        control: nU,
        take: MU,
        release: bU,
        blocked: CU
      } = KE(AU, HU), rU = (0, Lp.m)(Gp.i);
      (0, EU.useEffect)((() => {
        "touch" !== nU || "shown" !== pU || rU ? "none" === nU && "expanded" === pU && cU("shown") : cU("expanded")
      }), [nU, rU]), AE(vU, "touch" === nU ? "touchControls" : "none", aU), (0, EU.useEffect)((() => {
        aU || bU()
      }), [aU, bU]);
      const {
        picking: TU,
        setPicking: qU,
        hovered: lU,
        slotHandlers: {
          onPointerDown: RU,
          ...FU
        }
      } = fE((UU => {
        XU.n.Ov("CodeEditorInsertText", {
          text: `[${UU.join(", ")}]`,
          focus: !hU
        }), (0, Gp.i)() && cU("hidden")
      })), PU = qE(), IU = (0, KU.h)("hideCoordinates"), ZU = (0, DU.l)("localPlayerAlive"), zU = !ZU || CU;
      (0, EU.useEffect)((() => {
        ZU || bU()
      }), [ZU, bU]), (0, EU.useEffect)((() => {
        !zU && dU && aU || qU(!1)
      }), [zU, dU, aU, qU]);
      const BU = PU.on ? VU.j : VU.c,
        uU = TU ? VU.j : VU.c;
      return (0, YU.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, YU.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, YU.jsx)("span", {
            className: "WorldPanelTitle",
            children: sU("codeEditorWorld:title")
          }), "touch" === nU && !rU && (0, YU.jsx)(VU.c, {
            className: "WorldPanelButton",
            onClick: bU,
            children: sU("codeEditorWorld:backToCode")
          }), !zU && PU.allowed && !hU && (0, YU.jsx)(Qa.g, {
            tooltipInner: sU("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, YU.jsx)(BU, {
              className: "WorldPanelButton",
              ariaPressed: PU.on,
              ariaLabel: sU("codeEditorWorld:freeCamera"),
              onClick: PU.toggle,
              children: (0, YU.jsx)(xU.d, {
                name: "video"
              })
            })
          }), !zU && dU && (0, YU.jsx)(Qa.g, {
            tooltipInner: sU("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, YU.jsxs)(uU, {
              className: "WorldPanelButton",
              ariaPressed: TU,
              onClick: () => {
                bU(), qU(!TU)
              },
              children: [(0, YU.jsx)(xU.d, {
                name: "crosshairs"
              }), sU("codeEditorWorld:pick")]
            })
          })]
        }), !IU && (0, YU.jsx)(bE, {
          freeCamera: PU.on,
          picking: TU,
          hovered: lU
        }), (0, YU.jsxs)("div", {
          ref: vU,
          className: fU()("WorldPanelSlot", {
            TouchControl: "touch" === nU,
            Picking: TU
          }),
          onPointerDown: UU => {
            0 !== UU.button || zU || TU || MU(UU.pointerType), RU(UU)
          },
          ...FU,
          children: [!zU && !TU && (0, YU.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !zU && "touch" !== nU && (0, YU.jsxs)("div", {
            className: "WorldPanelHint",
            children: [TU && sU(hU ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !TU && "none" === nU && !PU.on && sU(hU ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !TU && "none" === nU && PU.on && sU("codeEditorWorld:clickToFly"), "mouse" === nU && (0, YU.jsxs)(YU.Fragment, {
              children: [(0, YU.jsx)(HE.e, {
                noaAction: "OpenLobbyLeaderboard"
              }), sU("codeEditorWorld:backToCode")]
            })]
          }), zU && (0, YU.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, YU.jsx)("span", {
              children: sU(ZU ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, YU.jsx)(VU.c, {
              onClick: Fa.l,
              children: sU("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var RE = aU(5980),
      FE = aU(5744),
      PE = aU(43590),
      IE = aU(43594);

    function ZE(UU) {
      return "notStarted" === UU.verdict || "failed" === UU.verdict || "notRun" === UU.verdict
    }

    function xE(UU, pU) {
      return "pending" === pU.verdict ? UU("codeEditorConsole:blockRunPending", {
        n: pU.id
      }) : "failed" === pU.verdict ? UU("codeEditorConsole:blockRunFailed", {
        n: pU.id
      }) : "notRun" === pU.verdict ? void 0 === pU.reason ? UU("codeEditorConsole:blockRunNotRun", {
        n: pU.id
      }) : UU("codeEditorConsole:blockRunNotRunBecause", {
        n: pU.id,
        reason: pU.reason
      }) : UU("codeEditorConsole:blockRunRan", {
        n: pU.id
      })
    }

    function zE(UU, pU) {
      return "pending" === pU.verdict ? UU("codeEditorConsole:runPending", {
        n: pU.id
      }) : ZE(pU) ? UU("failed" === pU.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: pU.id
      }) : "unchanged" === pU.verdict ? UU("codeEditorConsole:runUnchanged", {
        n: pU.id
      }) : pU.callbacks.length > 0 ? UU("codeEditorConsole:runRunning", {
        n: pU.id,
        callbacks: pU.callbacks.join(", ")
      }) : UU("codeEditorConsole:runRunningNoCallbacks", {
        n: pU.id
      })
    }
    const BE = (0, EU.memo)((function(UU) {
      let {
        entry: pU,
        goToLine: aU
      } = UU;
      const {
        t: cU
      } = (0, WU.J)(), [XU, dU] = (0, EU.useState)(!1), HU = (0, Fp.q)(pU.kind), {
        location: sU
      } = pU;
      return (0, YU.jsxs)("div", {
        className: fU()("ConsoleRow", {
          ConsoleRowError: HU,
          ConsoleRowNotice: "notice" === pU.kind,
          ConsoleRowResult: "result" === pU.kind
        }),
        children: [(0, YU.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== pU.callback && (0, YU.jsx)("span", {
            className: "ConsoleRowCallback",
            children: pU.callback
          }), (0, YU.jsx)("span", {
            className: "ConsoleRowText",
            children: HU ? (0, PE.b)(pU.text, void 0, void 0 === pU.callback).text : pU.text
          }), pU.count > 1 && (0, YU.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": cU("codeEditorConsole:repeats", {
              count: pU.count
            }),
            children: ["\xd7", pU.count]
          }), sU && (0, YU.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": pU.codeBlock ? cU("codeEditorConsole:goToBlockLine", {
              line: sU.line
            }) : cU("codeEditorConsole:goToLine", {
              path: sU.path,
              line: sU.line
            }),
            onClick: () => {
              aU(sU)
            },
            children: pU.codeBlock ? cU("codeEditorConsole:blockLine", {
              line: sU.line
            }) : `${sU.path}:${sU.line}`
          }), HU && (0, YU.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": XU,
            onClick: () => {
              dU(!XU)
            },
            children: cU(XU ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), XU && (0, YU.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: pU.text
        })]
      })
    }));

    function uE(UU) {
      var pU;
      let {
        state: aU,
        filter: cU,
        codeBlock: XU,
        goToLine: dU
      } = UU;
      const {
        t: HU
      } = (0, WU.J)(), sU = (0, EU.useRef)(null), hU = (0, EU.useRef)(!0), DU = (0, EU.useRef)(0);
      (0, EU.useLayoutEffect)((() => {
        const UU = sU.current;
        hU.current && (UU.scrollTop = UU.scrollHeight)
      }), [aU.entries, aU.runs, cU]), (0, EU.useEffect)((() => {
        const UU = sU.current,
          pU = new ResizeObserver((() => {
            hU.current && (UU.scrollTop = UU.scrollHeight)
          }));
        return pU.observe(UU), () => {
          pU.disconnect()
        }
      }), []);
      const vU = new Map;
      for (const EU of aU.entries) {
        if (!(0, IE.b)(EU, cU)) continue;
        const UU = vU.get(EU.runId);
        UU ? UU.push(EU) : vU.set(EU.runId, [EU])
      }
      const AU = UU => (0, YU.jsx)(BE, {
        entry: UU,
        goToLine: dU
      }, UU.id);
      return (0, YU.jsx)("div", {
        className: "ConsoleListView",
        children: (0, YU.jsxs)("div", {
          ref: sU,
          className: "ConsoleList",
          onScroll: UU => {
            const pU = UU.currentTarget,
              aU = pU.scrollTop < DU.current;
            DU.current = pU.scrollTop, hU.current = pU.scrollHeight - pU.scrollTop - pU.clientHeight < 8 || hU.current && !aU
          },
          children: [(null !== (pU = vU.get(0)) && void 0 !== pU ? pU : []).map(AU), aU.runs.map((UU => {
            var pU;
            return (0, YU.jsxs)(EU.Fragment, {
              children: [(0, YU.jsx)("div", {
                className: fU()("ConsoleRunDivider", {
                  ConsoleRunFailed: ZE(UU)
                }),
                children: XU ? xE(HU, UU) : zE(HU, UU)
              }), (null !== (pU = vU.get(UU.id)) && void 0 !== pU ? pU : []).map(AU)]
            }, UU.id)
          }))]
        })
      })
    }

    function YE(UU) {
      let {
        store: pU,
        codeBlock: aU,
        run: cU,
        goToLine: XU
      } = UU;
      const {
        t: dU
      } = (0, WU.J)(), HU = (0, FE.c)(pU), [sU, hU] = (0, EU.useState)("all"), DU = 0 === HU.entries.length && 0 === HU.runs.length;
      return (0, YU.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, YU.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, YU.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: dU("codeEditorConsole:title")
          }), cU && (0, YU.jsx)(Qa.g, {
            tooltipInner: dU(aU ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, YU.jsxs)(VU.j, {
              className: "CodeEditorConsoleButton",
              onClick: cU,
              children: [(0, YU.jsx)(xU.d, {
                name: "play"
              }), dU("codeEditorConsole:run")]
            })
          }), (0, YU.jsx)(Qa.g, {
            tooltipInner: dU("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, YU.jsx)(VU.c, {
              className: "CodeEditorConsoleButton",
              ariaLabel: dU("codeEditorConsole:clear"),
              onClick: () => {
                pU.clear()
              },
              children: (0, YU.jsx)(xU.d, {
                name: "trash-can"
              })
            })
          })]
        }), (0, YU.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, YU.jsx)(RE.e, {
            options: [{
              value: "all",
              label: dU("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: dU("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: dU("codeEditorConsole:filterLogs")
            }],
            value: sU,
            onChange: hU,
            ariaLabel: dU("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), DU && (0, YU.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: dU(cU ? aU ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !DU && (0, YU.jsx)(uE, {
          state: HU,
          filter: sU,
          codeBlock: aU,
          goToLine: XU
        })]
      })
    }
    var NE = aU(43602);

    function LE(UU, pU, aU) {
      var EU, cU;
      if (!pU) {
        let UU = 0;
        return NE.g.subscribeErrors((pU => {
          let {
            mine: EU,
            runId: cU
          } = pU;
          EU && cU !== UU && !(0, Gp.i)() && (UU = cU, aU())
        }))
      }
      let XU = null !== (EU = null === (cU = UU.getState().runs.at(-1)) || void 0 === cU ? void 0 : cU.id) && void 0 !== EU ? EU : 0;
      return UU.subscribe((() => {
        const pU = UU.getState().runs.at(-1);
        "failed" !== (null === pU || void 0 === pU ? void 0 : pU.verdict) || pU.id === XU || (0, Gp.i)() || (XU = pU.id, aU())
      }))
    }

    function GE(UU) {
      let {
        store: pU,
        codeBlock: aU,
        run: cU,
        goToLine: XU
      } = UU;
      const [dU, HU] = (0, Bp.v)(Bp.k), sU = null !== pU && dU, hU = (0, EU.useCallback)((() => {
        HU(!0), Ea("console")
      }), [HU]), DU = (0, EU.useCallback)((() => {
        HU(!1)
      }), [HU]), vU = (0, EU.useCallback)((() => {
        dU ? DU() : hU()
      }), [dU, DU, hU]);
      (0, EU.useEffect)((() => {
        if (null !== pU) return LE(pU, aU, hU)
      }), [pU, aU, hU]);
      const AU = (0, EU.useCallback)((UU => {
        let {
          path: pU,
          line: aU,
          column: EU
        } = UU;
        XU(pU, aU, void 0 === EU ? void 0 : EU - 1)
      }), [XU]);
      return {
        shown: sU,
        toggle: vU,
        close: DU,
        render: () => pU && (0, YU.jsx)(YE, {
          store: pU,
          codeBlock: aU,
          run: cU,
          goToLine: AU
        })
      }
    }
    var SE = aU(3977),
      iE = aU(43280),
      jE = aU(43612),
      eE = aU(43604),
      QE = aU(43607);

    function tE(UU) {
      return UU.join(",")
    }
    const JE = {
      entries: [],
      runs: [],
      activity: null
    };
    class yE {
      constructor() {
        this.state = JE, this.nextRunId = 1, this.merger = new eE.b, this.listeners = new Set, this.getState = () => this.state, this.subscribe = UU => (this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const UU = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((pU => pU === UU || (0, IE.d)(pU)))
          })
        }
      }
      startRun(UU) {
        this.merger.forgetRepeats();
        const pU = {
            id: this.nextRunId++,
            startedAt: UU,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          aU = [...this.state.runs, pU],
          EU = aU.length > 50 ? aU[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === EU ? aU : aU.slice(1),
          entries: null === EU ? this.state.entries : this.state.entries.filter((UU => UU.runId > EU))
        }), pU
      }
      settle(UU, pU) {
        const aU = this.state.runs.find((pU => {
          let {
            id: aU
          } = pU;
          return aU === UU
        }));
        aU && (0, IE.d)(aU) && this.setState({
          ...this.state,
          runs: this.state.runs.map((UU => UU === aU ? {
            ...UU,
            ...pU
          } : UU))
        })
      }
      addLine(UU, pU, aU) {
        var EU, cU, XU;
        const dU = null === (EU = pU.codeBlock) || void 0 === EU ? void 0 : EU.line,
          HU = void 0 === dU ? pU : {
            ...pU,
            location: {
              path: jE.d,
              line: dU
            }
          },
          sU = null !== (cU = null === (XU = this.state.runs.at(-1)) || void 0 === XU ? void 0 : XU.id) && void 0 !== cU ? cU : 0,
          {
            entries: hU,
            runs: DU
          } = this.merger.add(this.state.entries, this.state.runs, HU, UU, sU, aU);
        this.setState({
          ...this.state,
          entries: hU,
          runs: DU
        })
      }
      setState(UU) {
        this.state = UU;
        for (const pU of this.listeners) pU()
      }
    }
    const kE = new class {
      constructor(UU) {
        this.deps = UU, this.blocks = new Map, this.leaveArmed = !1, UU.source.subscribeChat((UU => {
          this.addLine(UU)
        })), UU.source.subscribeRuns((UU => {
          this.settleRun(UU)
        }))
      }
      forBlock(UU) {
        return this.blockAt(UU)
      }
      startRun(UU) {
        const pU = this.blockAt(UU),
          aU = pU.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          pU.settle(aU.id, {
            verdict: "notRun"
          })
        }), NE.d), aU.id
      }
      blockAt(UU) {
        this.armLeave();
        const pU = tE(UU);
        let aU = this.blocks.get(pU);
        return aU || (aU = new yE, this.blocks.set(pU, aU)), aU
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(UU) {
        var pU;
        null === (pU = this.blocks.get(tE(UU.pos))) || void 0 === pU || pU.settle(UU.runId, {
          verdict: UU.verdict,
          ..."notRun" === UU.verdict && null !== UU.reason ? {
            reason: UU.reason
          } : {}
        })
      }
      addLine(UU) {
        let {
          content: pU,
          worldCodeOutput: aU
        } = UU;
        var EU;
        null !== aU && void 0 !== aU && aU.codeBlock && (null === (EU = this.blocks.get(tE(aU.codeBlock.pos))) || void 0 === EU || EU.addLine((0, SE.f)(pU), aU, this.deps.now()))
      }
    }({
      source: new QE.b,
      onNextLeave: iE.e,
      now: Date.now,
      setTimeout: (UU, pU) => {
        window.setTimeout(UU, pU)
      }
    });
    var oE = aU(1473);

    function gE(UU) {
      let {
        place: pU,
        children: aU
      } = UU;
      return pU === ((0, Lp.m)(oE.r) ? "row" : "bar") ? (0, YU.jsx)(YU.Fragment, {
        children: aU
      }) : null
    }

    function mE(UU) {
      let {
        WA: pU,
        setWorld: aU,
        toggleWorld: EU,
        aiShown: cU,
        closeAi: XU
      } = UU;
      const {
        t: dU
      } = (0, WU.J)(), HU = cU ? "ai" : "hidden" !== pU ? "world" : "code", sU = [{
        value: "code",
        label: dU("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: dU("codeEditorWorld:title")
      }];
      cU && sU.push({
        value: "ai",
        label: dU("codeEditorWorld:aiPane")
      });
      return (0, YU.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, YU.jsx)(RE.e, {
          options: sU,
          value: HU,
          onChange: UU => {
            "world" !== UU ? (cU && XU(), aU("hidden")) : "hidden" === pU ? EU() : XU()
          },
          ariaLabel: dU("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var wE = aU(1673),
      OE = aU(3098);

    function Uc(UU) {
      let {
        forceOpen: pU,
        children: aU
      } = UU;
      const {
        t: cU
      } = (0, WU.J)(), [XU, dU] = (0, EU.useState)(!1), HU = XU || pU, sU = (0, EU.useRef)(null), hU = (0, EU.useRef)(null), DU = (0, EU.useCallback)((() => {
        dU(!1)
      }), []);
      return (0, OE.e)(sU, DU), Ia(XU, DU), (0, wE.x)("popup", hU, DU, HU), (0, YU.jsxs)("div", {
        ref: sU,
        className: "CodeEditorWindowsMenu",
        children: [(0, YU.jsx)(Qa.g, {
          tooltipInner: cU("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: HU,
          children: (0, YU.jsxs)(VU.A, {
            className: "CodeEditorButton",
            ariaExpanded: HU,
            onClick: () => {
              dU(!XU)
            },
            children: [cU("codeEditorPanels:windows"), (0, YU.jsx)(xU.d, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), HU && (0, YU.jsx)(nU.e, {
          level: 3,
          surface: "raised",
          ref: hU,
          className: "CodeEditorWindowsList",
          children: aU
        })]
      })
    }
    const pc = (0, EU.forwardRef)((function(UU, pU) {
      let {
        id: aU,
        shown: EU,
        toggle: cU,
        className: XU
      } = UU;
      const {
        t: dU
      } = (0, WU.J)();
      return (0, YU.jsxs)("label", {
        ref: pU,
        className: fU()("CodeEditorWindowEntry", XU),
        "data-pad-focusable": !0,
        children: [(0, YU.jsx)(xU.d, {
          name: jp[aU]
        }), (0, YU.jsx)("span", {
          className: "CodeEditorWindowName",
          children: dU(ip[aU])
        }), (0, YU.jsx)(Zp.b, {
          checked: EU,
          onChange: cU
        })]
      })
    }));

    function ac(UU) {
      let {
        showAi: pU,
        showDocs: aU,
        showChat: cU,
        showConsole: XU,
        hideOtherRightPanels: dU
      } = UU;
      const [HU, sU] = (0, EU.useState)("hidden"), hU = (0, EU.useRef)(null), DU = (0, EU.useCallback)((() => {
        hU.current = null, sU((UU => "hidden" === UU ? UU : (0, Gp.i)() ? "hidden" : "shown"))
      }), []);
      (0, EU.useEffect)((() => {
        (pU || aU) && DU()
      }), [pU, aU, DU]), (0, EU.useEffect)((() => {
        cU && DU()
      }), [cU, DU]), (0, EU.useEffect)((() => {
        XU && DU()
      }), [XU, DU]);
      const vU = "hidden" !== HU && (0, Gp.i)();
      (0, EU.useLayoutEffect)((() => {
        if (vU) {
          const UU = document.activeElement;
          UU instanceof HTMLElement && UU.closest(".cm-content") && (hU.current = UU, UU.blur())
        } else {
          var UU;
          null === (UU = hU.current) || void 0 === UU || UU.focus(), hU.current = null
        }
      }), [vU]);
      const AU = (0, EU.useCallback)((() => {
        "hidden" === HU ? (sU("shown"), (0, Gp.i)() && dU()) : sU("hidden")
      }), [HU, dU]);
      return {
        WA: HU,
        setWorld: sU,
        toggleWorld: AU
      }
    }
    var Ec = aU(7368),
      cc = aU(7292),
      Xc = aU(1428),
      dc = aU(1436),
      Hc = aU(40111),
      sc = aU(40102);
    const hc = {
        request: nE.e,
        wanted: () => (0, dc.h)(Xc.d.stack())
      },
      Dc = {
        request: nE.h,
        wanted: () => null !== Xc.d.topDialog()
      };
    var vc = aU(1996);

    function Ac() {
      return (0, vc.o)({
        byPlayer: !0
      }), !0
    }

    function nc(UU) {
      const pU = aU => {
        aU.code === UU && ("keyup" === aU.type ? (window.removeEventListener("keydown", pU, !0), window.removeEventListener("keyup", pU, !0)) : aU.repeat && aU.stopPropagation())
      };
      window.addEventListener("keydown", pU, !0), window.addEventListener("keyup", pU, !0)
    }

    function Mc(UU, pU) {
      const aU = (0, EU.useRef)(pU);
      aU.current = pU, (0, EU.useEffect)((() => {
        if (!UU) return;
        const pU = UU => {
          (0, Pa.k)(UU.target) && !(0, Pa.c)(UU) && (0, CU.y)(UU.code) && (UU.stopPropagation(), UU.preventDefault(), nc(UU.code), aU.current())
        };
        window.addEventListener("keydown", pU, !0);
        const EU = (0, Fa.e)(Ac);
        return () => {
          window.removeEventListener("keydown", pU, !0), EU()
        }
      }), [UU])
    }
    var Kc = aU(43621),
      Vc = aU(2038),
      bc = aU(5086);
    const Cc = (0, EU.lazy)((() => Promise.all([aU.e(371), aU.e(368), aU.e(370), aU.e(367), aU.e(121), aU.e(369), aU.e(142), aU.e(169), aU.e(366)]).then((() => aU(55707))))),
      rc = (0, EU.lazy)((() => Promise.all([aU.e(116), aU.e(118), aU.e(119), aU.e(117), aU.e(373)]).then((() => aU(55886))))),
      Tc = (0, EU.lazy)((() => Promise.all([aU.e(371), aU.e(370), aU.e(121), aU.e(118), aU.e(119), aU.e(117), aU.e(369), aU.e(142), aU.e(130)]).then((() => aU(55893)))));

    function fc(UU) {
      return HU.gameBridge.query("worldCodeAiChunk", UU)
    }

    function Wc() {
      return HU.gameBridge.query("worldCodeAiGameState", null)
    }

    function qc(UU) {
      const {
        gsUrl: pU,
        gameNameWithVariation: aU,
        lobbyName: EU
      } = np();
      return (0, AU.postJsonWithMetricsCookiesAndJsonResponse)(`${pU}/code/get-lobby-code`, vU.Jb["get-lobby-code"].toBuffer({
        gameNameWithVariation: aU,
        lobbyName: EU,
        path: UU
      }), {
        retries: 1
      })
    }

    function lc(UU) {
      void 0 !== UU && (0, Vc.reportAnalyticsClick)({
        id: "code_editor.open",
        value: UU
      })
    }
    let Rc = !1;

    function Fc() {
      const [UU, pU] = (0, EU.useState)(Rc);
      (0, dU.c)("CodeEditorAiHelperShown", (UU => {
        pU(UU)
      }));
      return [UU, (0, EU.useCallback)((UU => {
        Rc = UU, XU.n.Ov("CodeEditorAiHelperShown", UU)
      }), [])]
    }
    const Pc = [],
      Ic = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      Zc = (0, EU.memo)((function(UU) {
        var pU, aU, TU, uU;
        let {
          show: SU,
          onOpen: jU,
          onClose: eU,
          isLobbyCode: QU
        } = UU;
        const yU = (0, EU.useRef)(""),
          [kU, oU] = (0, EU.useState)(null),
          gU = (0, EU.useRef)(QU),
          [mU, wU] = (0, EU.useState)({
            message: null,
            type: null
          }),
          [ap, Ep] = (0, EU.useState)(""),
          cp = mU.message ? mU : {
            message: ap,
            type: "warning"
          },
          [Xp, dp] = (0, EU.useState)(!0),
          [Hp, sp] = (0, Bp.v)(Bp.q),
          [hp, Dp] = (0, Bp.v)(Bp.e),
          [Ap, Kp] = (0, EU.useState)(!1),
          [Vp, bp] = (0, EU.useState)(!1),
          Cp = (0, EU.useRef)(null),
          rp = (0, EU.useRef)(!1);
        (0, EU.useEffect)((() => {
          var UU;
          Vp && rp.current && (rp.current = !1, null === (UU = Cp.current) || void 0 === UU || UU.focus())
        }), [Vp]);
        const Wp = (0, Ec.f)(),
          qp = (0, EU.useRef)(null),
          Fp = (0, EU.useRef)(null);
        (0, EU.useEffect)((() => {
          SU && (qp.current = null)
        }), [SU]);
        const {
          worldPanelHud: Pp
        } = (0, dE.o)(["worldPanelHud"]), Ip = (0, Xc.l)(dc.y), Zp = (0, Xc.l)(dc.e), xp = (0, Xc.l)(dc.j), zp = (0, Xc.l)(bc.m), Yp = (0, Xc.l)(bc.j), Np = UU => {
          !SU || "report" === UU && QU || (QU || (qp.current = UU), na.current = !0)
        };
        (0, dU.c)("OpenReportMenu", (() => {
          Np("report")
        })), (0, dU.c)("OpenStoreFromCodeEditor", (() => {
          Np("store")
        })), (0, EU.useEffect)((() => {
          const UU = qp.current;
          null === UU || "report" === UU && ("makeReport" === Ip || "makeDiscordReport" === Ip) || "store" === UU && Zp || (qp.current = null, xp ? XU.n.Ov("EditCodeBlock", {
            pos: kU,
            canChangePos: gU.current
          }) : (0, Ja.A)())
        }), [Ip, Zp, xp, kU]);
        const Lp = (0, EU.useRef)(!1);
        (0, EU.useEffect)((() => {
          QU && (zp ? SU ? Lp.current && (Lp.current = !1, Fp.current = UE.current, XU.n.Ov("EditLobbyCode", {
            pos: kU
          })) : Lp.current = !0 : Lp.current && (Lp.current = !1, (0, Ja.A)()))
        }), [zp, SU, QU, kU]), (0, EU.useEffect)((() => {
          if (SU) return () => {
            Fp.current = null
          }
        }), [SU]);
        const [Gp, ip] = Fc(), [jp, ep] = (0, EU.useState)(null), [Qp, tp] = (0, EU.useState)([]), [Jp, yp] = (0, EU.useState)(0), [kp, op] = (0, EU.useState)(0), [gp, mp] = (0, EU.useState)(""), wp = (0, EU.useRef)(null), [Op, Ua] = (0, EU.useState)(QU ? Kc.g : null), pa = QU || null !== kU, aa = (0, KU.h)("canEditCode"), ca = (0, KU.h)("canUseDevCreativeItems"), Xa = (0, ta.j)("welcome"), da = (0, ta.j)("docsOverview"), Ha = da ? "docsOverview" : "welcome", sa = null !== da && void 0 !== da ? da : Xa, ha = !!aa && ("docsButton" === sa || "hideDocsButton" === sa), Da = (0, ta.j)("aiHelperOverview"), va = Da ? "aiHelperOverview" : "welcome", Aa = null !== Da && void 0 !== Da ? Da : Xa, na = (0, EU.useRef)(!1), Ma = (0, EU.useRef)(!1), Ka = (0, EU.useRef)(null), [Va, ba] = (0, EU.useState)(""), [Ca, ra] = (0, EU.useState)(!1), [Ta, fa] = (0, EU.useState)(null), Wa = (0, DU.l)("connectedGame"), qa = QU && aa && "classic" === Wa.gameNameWithVariation && !(0, qU.y)(Wa.lobbyName), [la, Ra] = (0, EU.useState)(null), [Pa, Ia] = (0, EU.useState)({
          [lU.f]: ""
        }), [Za, xa] = (0, EU.useState)(void 0), za = `${Wa.gameNameWithVariation}/${Wa.lobbyName}`;
        (0, EU.useEffect)((() => {
          xa(void 0)
        }), [za]);
        const [Ba, ua] = (0, EU.useState)({
          assets: {},
          revision: 0
        }), La = (0, EU.useRef)(Ba), Ga = (0, EU.useCallback)((UU => {
          var pU;
          UU.revision < La.current.revision || (La.current = UU, ua(UU), Ep(UU.startupError ? `Schematics could not load: ${UU.startupError}` : ""), null === (pU = ME.current) || void 0 === pU || pU.onLobbyFilesChanged({
            ...HE.current,
            ...(0, iU.j)(UU.assets)
          }))
        }), []), [Sa, ia] = (0, EU.useState)(lU.f), [ja, ka] = (0, EU.useState)(null), [oa, ga] = (0, EU.useState)(null), ma = (0, EU.useRef)(!1), wa = (0, EU.useRef)(null), UE = (0, EU.useRef)(Sa);
        UE.current = Sa;
        const pE = (0, EU.useRef)(ja);
        pE.current = ja;
        const aE = ja ? null : Ta,
          EE = aE && !aE.engineLocked ? aE.worldCodeEngine : null,
          cE = (0, EU.useRef)(oa);
        cE.current = oa;
        const HE = (0, EU.useRef)(Pa);
        HE.current = Pa;
        const sE = (0, EU.useRef)(null),
          hE = (0, EU.useRef)(null),
          [DE, vE] = (0, EU.useState)(!1),
          AE = (0, Up.n)(),
          nE = (0, EU.useRef)([]),
          ME = (0, EU.useRef)(null),
          KE = (0, EU.useRef)(null),
          VE = (0, EU.useRef)(null);

        function bE(UU) {
          wU(UU), clearTimeout(Ka.current), Ka.current = setTimeout((() => {
            wU({
              message: null,
              type: null
            })
          }), 3e3)
        }

        function CE(UU) {
          clearTimeout(Ka.current), wU(UU)
        }
        const rE = (0, EU.useCallback)((function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            ma.current && wa.current && (HU.gameBridge.send("sendCodeCollab", {
              Pp: RU.e.Leave,
              Ip: (0, RU.E)(wa.current),
              gv: !!UU || null
            }), ma.current = !1, wa.current = null), Ra(null)
          }), []),
          TE = (0, EU.useCallback)((UU => {
            const pU = {
              kind: "lobby",
              path: UU
            };
            wa.current = pU, ia(UU), yU.current = "", HU.gameBridge.send("sendCodeCollab", {
              Pp: RU.e.Join,
              Ip: (0, RU.E)(pU)
            }), ma.current = !0
          }), []),
          fE = (0, EU.useCallback)((UU => {
            var pU;
            const aU = null === (pU = KE.current) || void 0 === pU ? void 0 : pU.collabState;
            return aU && "lobby" === aU.docKey.kind && aU.docKey.path === UU && UE.current === UU ? Promise.resolve({
              doc: aU.doc,
              version: aU.version,
              clientID: aU.clientID,
              docKey: aU.docKey,
              httpConfig: aU.httpConfig
            }) : new Promise(((pU, aU) => {
              const EU = setTimeout((() => {
                  nE.current = nE.current.filter((UU => UU !== cU)), aU(new Error(`Timed out joining ${UU}`))
                }), 15e3),
                cU = aU => {
                  "lobby" === aU.docKey.kind && aU.docKey.path === UU && (clearTimeout(EU), nE.current = nE.current.filter((UU => UU !== cU)), pU(aU))
                };
              nE.current.push(cU), UE.current !== UU ? (rE(!0), TE(UU)) : ma.current || TE(UU)
            }))
          }), [TE, rE]),
          WE = (0, EU.useCallback)((async function(UU, pU) {
            let aU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const EU = Date.now();
            let cU = UU in HE.current;
            for (; cU !== pU;) {
              if (Date.now() - EU > aU) throw new Error(`Timed out waiting for lobby path ${UU} present=${pU}`);
              await (0, pp.N)(50), cU = UU in HE.current
            }
          }), []),
          qE = (0, EU.useCallback)((UU => {
            const pU = HE.current,
              aU = lU.f in pU && lU.i in pU;
            if (!(0, FU.j)(UU) || aU) {
              if (UE.current === UU) {
                var EU;
                const cU = aU && (0, FU.j)(UU) ? UU === lU.f ? lU.i : lU.f : null !== (EU = (0, FU.d)(pU)) && void 0 !== EU ? EU : lU.f;
                hE.current = {
                  fromPath: UU,
                  toPath: cU
                }, ia(cU)
              }
              HU.gameBridge.send("sendCodeCollab", {
                Pp: RU.e.DeleteFile,
                Ip: (0, RU.E)({
                  kind: "lobby",
                  path: UE.current
                }),
                mv: UU
              })
            }
          }), []),
          RE = (0, EU.useCallback)((UU => {
            Fp.current = null, ka(null), ga(null), !QU || UU === UE.current && ma.current || (rE(!0), TE(UU))
          }), [QU, rE, TE]),
          FE = (0, EU.useCallback)(((UU, pU) => {
            const aU = GU.e[UU],
              EU = aU && pU in aU.files ? pU : "index.ts";
            if (UU !== pE.current || EU !== cE.current) {
              var cU;
              if (UU !== pE.current) null === (cU = ME.current) || void 0 === cU || cU.stopContinuousSync(), rE(!0);
              ka(UU), ga(EU)
            }
          }), [rE]),
          PE = (0, EU.useCallback)((UU => {
            var pU;
            const aU = UE.current,
              EU = HE.current[aU],
              cU = ma.current && !pE.current && aU in UU && void 0 !== EU ? {
                ...UU,
                [aU]: EU
              } : UU;
            Ia(cU);
            const XU = sE.current;
            if (XU && XU in UU) sE.current = null, XU !== UE.current && RE(XU);
            else if (!(UE.current in UU) && ma.current && !pE.current) {
              var dU;
              RE(null !== (dU = (0, FU.d)(UU)) && void 0 !== dU ? dU : lU.f)
            }
            null === (pU = ME.current) || void 0 === pU || pU.onLobbyFilesChanged({
              ...cU,
              ...(0, iU.j)(La.current.assets)
            })
          }), [RE]),
          IE = (0, EU.useCallback)((() => qc(UE.current).then((async UU => {
            if (!ma.current || !UU.files) return null;
            PE(UU.files);
            const pU = await Mp({
              action: "state"
            });
            return Ga(pU), {
              ...UU.files,
              ...(0, iU.j)(pU.assets)
            }
          })).catch((UU => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", UU), bE({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [PE, Ga]),
          ZE = () => {
            eU()
          },
          xE = SU && Yp;
        Mc(xE, ZE), (0, EU.useEffect)((() => {
          if (Ep(""), !SU || !QU) return;
          let UU = !1;
          return La.current = {
            assets: {},
            revision: 0
          }, ua(La.current), Mp({
            action: "state"
          }).then((pU => {
            UU || Ga(pU)
          })).catch((pU => {
            console.error("Could not load project schematics", pU), UU || Ep("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            UU = !0
          }
        }), [SU, QU, Ga]);
        const zE = (0, EU.useCallback)((function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            wa.current && ("lobby" === wa.current.kind && NE.g.startRun(), HU.gameBridge.send("sendCodeCollab", {
              Pp: RU.e.Submit,
              Ip: (0, RU.E)(wa.current),
              ...UU ? {
                Bp: "keepOpen"
              } : {}
            }))
          }), []),
          BE = function() {
            let UU = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === Xa && ((0, Ja.i)("exportButton"), na.current = !0), (0, sU.e)(UU), Ma.current = !0, ZE()
          },
          uE = (0, EU.useCallback)((() => {
            if (!wa.current || "lobby" !== wa.current.kind) return;
            const UU = Va.trim();
            (0, PU.v)(UU) ? (HU.gameBridge.send("sendCodeCollab", {
              Pp: RU.e.ReloadAsVariation,
              Ip: (0, RU.E)(wa.current),
              Bp: UU
            }), ra(!1)) : bE({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [Va]),
          YE = (0, EU.useCallback)((UU => {
            HU.gameBridge.send("sendCodeCollab", {
              Pp: RU.e.SetEngine,
              Ip: (0, RU.E)({
                kind: "lobby",
                path: UE.current
              }),
              Bp: UU
            })
          }), []),
          LE = (0, EU.useCallback)((UU => {
            if (!pE.current && aa && (gU.current || QU)) {
              if (QU) {
                var pU;
                const aU = (0, FU.r)(HE.current, UE.current),
                  EU = (0, IU.p)(UU, aU);
                return yU.current = EU, Ia((UU => ({
                  ...UU,
                  [UE.current]: EU
                }))), void(null === (pU = ME.current) || void 0 === pU || pU.onDocTextChanged(UE.current, EU))
              }
              yU.current = UU, mp(UU)
            }
          }), [aa, QU]);
        (0, dU.c)("EditLobbyCode", (UU => {
          var pU;
          let {
            pos: aU,
            source: EU
          } = UU;
          bU.featureFlags.canSeePlayerWrittenText && QU && (rE(), oU(aU), yU.current = "", Ia({
            [lU.f]: ""
          }), fa(null), ia(lU.f), ka(null), ga(null), sE.current = null, hE.current = null, null === (pU = ME.current) || void 0 === pU || pU.stopContinuousSync(), (0, bc.m)(Xc.d.stack()) || jU(), lc(EU), TE(lU.f))
        })), (0, dU.c)("EditCodeBlock", (UU => {
          let {
            pos: pU,
            canChangePos: aU,
            source: EU
          } = UU;
          if (bU.featureFlags.canSeePlayerWrittenText && !QU)
            if (rE(), null !== pU && (pU = [...pU]), oU(pU), gU.current = aU, null !== pU) {
              var cU;
              yU.current = "", mp(""), jU(), "codeEditor" === (null === (cU = Xc.d.topDialog()) || void 0 === cU ? void 0 : cU.menu) && lc(EU);
              const UU = {
                  kind: "codeBlock",
                  pos: pU
                },
                XU = (0, RU.E)(UU);
              wp.current !== XU && (wp.current = XU, tp([]), op(Jp)), Ua((0, Kc.e)(XU, [pU[0], pU[1], pU[2]], !!aU)), wa.current = UU, HU.gameBridge.send("sendCodeCollab", {
                Pp: RU.e.Join,
                Ip: (0, RU.E)(UU)
              }), ma.current = !0
            } else SU && eU()
        })), (0, dU.c)("codeCollabRejoin", (UU => {
          const pU = wa.current ? (0, RU.E)(wa.current) : null;
          pU && UU.docKey === pU && (yU.current = UU.doc, QU || mp(UU.doc), Ra((pU => pU ? {
            ...pU,
            doc: UU.doc,
            version: UU.version,
            clientID: (0, LU.d)()
          } : pU)))
        })), (0, dU.c)("codeCollab", (UU => {
          var pU;
          const aU = wa.current ? (0, RU.E)(wa.current) : null;
          if (UU.type === RU.i.LobbyFilesChanged && QU) {
            if ("string" !== typeof UU.files) return void IE();
            try {
              PE(JSON.parse(UU.files))
            } catch (sU) {
              console.error("[CodeCollab] Failed to parse lobby files", sU), IE()
            }
            return
          }
          if (UU.type === RU.i.EngineSettings && QU) return void fa(fp(UU.engineSettings));
          const EU = UU.type === RU.i.Joined ? (0, RU.q)(UU.docKey) : null,
            cU = QU && "lobby" === (null === (pU = wa.current) || void 0 === pU ? void 0 : pU.kind) && (0, FU.j)(wa.current.path) && "lobby" === (null === EU || void 0 === EU ? void 0 : EU.kind) && (0, FU.j)(EU.path);
          if (!aU || UU.docKey === aU || cU)
            if (UU.type !== RU.i.ForceClose) {
              if (SU)
                if (UU.type === RU.i.Joined) {
                  var dU;
                  const hU = JSON.parse(UU.peers),
                    DU = UU.existingCursors ? JSON.parse(UU.existingCursors) : [],
                    nU = (0, LU.d)(),
                    MU = np(),
                    {
                      gsUrl: KU,
                      gameNameWithVariation: VU,
                      lobbyName: bU
                    } = MU,
                    CU = null !== (dU = (0, RU.q)(UU.docKey)) && void 0 !== dU ? dU : wa.current;
                  CU && (wa.current = CU, "lobby" === CU.kind && (ia(CU.path), UE.current = CU.path));
                  const rU = CU || (QU ? {
                    kind: "lobby",
                    path: UE.current
                  } : {
                    kind: "codeBlock",
                    pos: kU
                  });

                  function TU(pU) {
                    var aU, EU;
                    if (pU.schematicId && xa(pU.schematicId), !ma.current) return;
                    const cU = null !== (aU = pU.code) && void 0 !== aU ? aU : "",
                      XU = null !== (EU = pU.collabVersion) && void 0 !== EU ? EU : 0;
                    yU.current = cU, QU || mp(cU), QU && pU.files ? Ia(pU.files) : QU && Ia((UU => ({
                      ...UU,
                      [UE.current]: cU
                    })));
                    const dU = {
                      doc: cU,
                      version: XU,
                      clientID: nU,
                      docKey: rU,
                      peers: hU,
                      editorCount: UU.editorCount,
                      existingCursors: DU,
                      httpConfig: MU
                    };
                    if (Ra(dU), "lobby" === rU.kind) {
                      var HU;
                      const UU = {
                        doc: cU,
                        version: XU,
                        clientID: nU,
                        docKey: rU,
                        httpConfig: MU
                      };
                      for (const pU of [...nE.current]) pU(UU);
                      null === (HU = ME.current) || void 0 === HU || HU.startWhenReady()
                    }
                    pU.canSeeCode ? (clearTimeout(Ka.current), wU({
                      message: null,
                      type: null
                    })) : CE(Ic);
                    const sU = Fp.current;
                    Fp.current = null, QU && sU && pU.files && sU in pU.files && sU !== UE.current && RE(sU)
                  }
                  QU ? qc(UE.current).then(TU).catch((UU => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", UU), rE()
                  })) : (0, AU.postJsonWithMetricsCookiesAndJsonResponse)(`${KU}/code/get-code-block`, vU.Jb["get-code-block"].toBuffer({
                    gameNameWithVariation: VU,
                    lobbyName: bU,
                    pos: kU
                  }), {
                    retries: 1
                  }).then(TU).catch((UU => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", UU), rE()
                  }))
                } else if (UU.type === RU.i.Presence) {
                if (!aU) return;
                const fU = JSON.parse(UU.peers);
                Ra((pU => pU ? {
                  ...pU,
                  peers: fU,
                  editorCount: UU.editorCount
                } : pU))
              }
            } else {
              var HU;
              if (!aU) return;
              SU && QU && "keptOpen" === UU.updates && XU.n.Ov("CodeEditorKeepEdits");
              const WU = wa.current;
              ma.current = !1, wa.current = null, Ra(null);
              if (!QU || "close" === UU.updates) return (0, cc.j)(), void(SU && eU());
              if (!SU) return;
              const qU = HE.current,
                PU = hE.current;
              hE.current = null;
              const IU = "lobby" === (null === WU || void 0 === WU ? void 0 : WU.kind) && WU.path === (null === PU || void 0 === PU ? void 0 : PU.fromPath),
                ZU = PU && (IU || PU.toPath in qU || (0, FU.j)(PU.toPath)) ? PU.toPath : UE.current in qU ? UE.current : null !== (HU = (0, FU.d)(qU)) && void 0 !== HU ? HU : lU.f;
              TE(ZU)
            }
        })), (0, dU.c)("WorldLinkedSchematic", (UU => {
          xa(UU)
        })), (0, dU.c)("refetchCode", (() => {
          bU.featureFlags.canSeePlayerWrittenText && SU && ma.current && (aa || (rE(), QU ? XU.n.Ov("EditLobbyCode", {
            pos: kU
          }) : XU.n.Ov("EditCodeBlock", {
            pos: kU,
            canChangePos: gU.current
          })))
        }));
        const SE = (0, EU.useCallback)((() => {
            SU && (Kp(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [SU]),
          iE = (0, EU.useCallback)((() => {
            Kp(!1)
          }), []);
        (0, EU.useEffect)((() => {
          SU && aa && ("docsButton" === sa && Ap ? (0, Ja.i)("docsButton") : sa && Ja.j.includes(sa) && !Ap && (Kp(!0), ip(!1)))
        }), [SU, aa, sa, Ap, ip]);
        const eE = (0, EU.useCallback)((() => {
          ip(!1)
        }), [ip]);
        (0, EU.useEffect)((() => {
          SU && aa && pa && ("aiHelperButton" === Aa && Gp ? (0, Ja.i)("aiHelperButton") : Aa && Ja.e.includes(Aa) && !Gp && (ip(!0), Kp(!1)))
        }), [SU, aa, pa, Aa, Gp, ip]), (0, EU.useEffect)((() => {
          if (!xE || !aa) return;
          const UU = QU ? "worldCode" : "codeBlock";
          return (0, Ja.D)(UU, !0), () => {
            (0, Ja.D)(UU, !1)
          }
        }), [xE, aa, QU]), (0, EU.useEffect)((() => {
          if (SU) return () => {
            na.current ? na.current = !1 : (0, Ja.A)()
          }
        }), [SU]), (0, EU.useEffect)((() => {
          (0, Ja.G)("exportButton", !!ca)
        }), [ca]);
        const {
          t: QE
        } = (0, WU.J)(), tE = !Gp && Jp > kp, JE = tE ? VU.K : VU.A, yE = (0, EU.useCallback)(((UU, pU, aU) => {
          XU.n.Ov("CodeEditorGoToLine", {
            path: UU,
            line: pU,
            column: aU
          }), QU && RE(UU)
        }), [QU, RE]), oE = (0, EU.useMemo)((() => QU ? NE.g : kU && kE.forBlock(kU)), [QU, kU]), wE = (0, EU.useCallback)((() => {
          const UU = wa.current;
          "codeBlock" === (null === UU || void 0 === UU ? void 0 : UU.kind) ? XU.n.Ov("codeCollabRun", {
            docKey: (0, RU.E)(UU),
            runId: kE.startRun(UU.pos)
          }): zE(!0)
        }), [zE]), OE = !!aa && (QU || !!gU.current), vc = GE({
          store: oE,
          codeBlock: !QU,
          run: OE ? wE : null,
          goToLine: yE
        }), nc = (0, EU.useCallback)((UU => {
          VE.current = UU
        }), []), Vc = OU(Pa, SU);
        (0, EU.useEffect)((() => {
          Vc && ja && !Vc.includes(ja) && (ka(null), ga(null), QU && !ma.current && TE(UE.current))
        }), [ja, Vc, QU, TE]), KE.current = {
          collabState: la,
          ensureJoinedPath: fE,
          waitForLobbyPath: WE,
          pullLobbyFiles: IE,
          t: QE,
          canEditCode: !!aa
        }, ME.current || (ME.current = new vp({
          getLobbyFiles: () => ({
            ...HE.current,
            ...(0, iU.j)(La.current.assets)
          }),
          deleteSchematic: async UU => {
            const pU = await Mp({
              action: "remove",
              path: UU,
              expectedRevision: La.current.revision
            });
            Ga(pU)
          },
          getActivePath: () => UE.current,
          getCollabSnapshot: () => {
            var UU;
            if (pE.current) return null;
            const pU = null === (UU = KE.current) || void 0 === UU ? void 0 : UU.collabState;
            return pU ? {
              doc: pU.doc,
              version: pU.version,
              clientID: pU.clientID,
              docKey: pU.docKey,
              httpConfig: pU.httpConfig
            } : null
          },
          replaceActiveDoc: (UU, pU) => {
            var aU, EU;
            return null !== (aU = null === (EU = VE.current) || void 0 === EU ? void 0 : EU.call(VE, UU, pU)) && void 0 !== aU && aU
          },
          ensureJoined: UU => KE.current.ensureJoinedPath(UU),
          createFile: (UU, pU) => {
            !1 !== (null === pU || void 0 === pU ? void 0 : pU.focus) && (sE.current = UU), HU.gameBridge.send("sendCodeCollab", {
              Pp: RU.e.CreateFile,
              Ip: (0, RU.E)({
                kind: "lobby",
                path: UE.current
              }),
              mv: UU
            })
          },
          renameFile: (UU, pU) => {
            const aU = (0, RU.E)({
              kind: "lobby",
              path: UE.current
            });
            UE.current === UU && (hE.current = {
              fromPath: UU,
              toPath: pU
            }, ia(pU)), HU.gameBridge.send("sendCodeCollab", {
              Pp: RU.e.RenameFile,
              Ip: aU,
              mv: UU,
              wv: pU
            })
          },
          deleteFile: UU => {
            qE(UU)
          },
          waitForLobbyPath: (UU, pU, aU) => KE.current.waitForLobbyPath(UU, pU, aU),
          pullLobbyFiles: () => KE.current.pullLobbyFiles(),
          setMessage: (UU, pU) => {
            bE({
              message: UU,
              type: pU
            })
          },
          onUnlinked: () => {
            vE(!1)
          },
          t: UU => KE.current.t(UU),
          canEditCode: () => KE.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: UU,
              lobbyName: pU
            } = HU.gameBridge.latest("connectedGame");
            return (0, Up.c)(UU, pU)
          }
        }));
        const Rc = (0, EU.useCallback)((async UU => {
            const pU = ME.current;
            if (!pU) return !1;
            try {
              return await pU.writeLobbyFiles(UU)
            } catch (aU) {
              return console.error("World Code AI: couldn't write the change", aU), !1
            }
          }), []),
          Zc = (0, EU.useCallback)((async UU => {
            var pU, aU;
            const EU = null === (pU = UU.find((UU => UU.path === jE.d))) || void 0 === pU ? void 0 : pU.text,
              cU = wa.current;
            return void 0 !== EU && "codeBlock" === (null === cU || void 0 === cU ? void 0 : cU.kind) && (!(null === (aU = VE.current) || void 0 === aU || !aU.call(VE, (0, RU.E)(cU), EU)) && (yU.current = EU, mp(EU), !0))
          }), []),
          xc = (0, EU.useCallback)((async () => {
            try {
              var UU, pU;
              const aU = await qc(lU.f);
              return !1 === aU.canSeeCode ? null : null !== (UU = aU.files) && void 0 !== UU ? UU : {
                [lU.f]: null !== (pU = aU.code) && void 0 !== pU ? pU : ""
              }
            } catch (aU) {
              return console.error("World Code AI: couldn't read World Code for a code block", aU), null
            }
          }), []),
          zc = (0, EU.useMemo)((() => ({
            [jE.d]: gp
          })), [gp]),
          Bc = (0, EU.useCallback)(((UU, pU) => {
            XU.n.Ov("CodeEditorGoToLine", {
              path: jE.d,
              line: pU
            })
          }), []);
        (0, EU.useEffect)((() => {
          Gp && SU && op(Jp)
        }), [Gp, SU, Jp]);
        const uc = (0, EU.useCallback)((() => {
            var UU, pU;
            zE();
            const aU = (0, bU.isTouchscreen)() ? "open World Code again" : `press ${null!==(UU=null===(pU=CU.D.OpenCodeEditor)||void 0===pU?void 0:pU[0])&&void 0!==UU?UU:"F8"}`,
              EU = QU ? `\ud83e\udd16 Try out your change, then ${aU} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            XU.n.Ov("chat", {
              content: [{
                str: EU,
                style: {
                  color: ZU.y.cyanUiText
                }
              }]
            })
          }), [zE, QU]),
          Yc = (0, EU.useCallback)((UU => {
            const pU = kU,
              aU = gU.current;
            QU || !pU || HU.gameBridge.lookup("codeBlockClickable", pU) ? (0, cc.k)(UU, {
              submit: () => {
                zE(), XU.n.Ov("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: ZU.y.cyanUiText
                    }
                  }]
                }), !QU && pU && setTimeout((() => {
                  HU.gameBridge.send("clickCodeBlock", pU)
                }), 1e3)
              },
              reopen: () => {
                (0, Fa.s)() || (QU ? XU.n.Ov("EditLobbyCode", {
                  pos: pU
                }) : XU.n.Ov("EditCodeBlock", {
                  pos: pU,
                  canChangePos: aU
                }))
              }
            }) : uc()
          }), [zE, QU, kU, uc]),
          Nc = (0, EU.useCallback)((() => {
            ip(!1)
          }), [ip]),
          Lc = (0, EU.useRef)(ZE);
        Lc.current = ZE;
        const Gc = (0, EU.useCallback)((function(UU) {
            let pU = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            XU.n.Ov("WorldCodeAiDraft", {
              text: UU,
              send: pU
            }), XU.n.Ov("EditLobbyCode", {
              pos: kU
            })
          }), [kU]),
          Sc = (0, EU.useCallback)((UU => {
            UU.codeBlock && !QU && Lc.current(), UU.codeBlock ? XU.n.Ov("EditCodeBlock", {
              pos: [...UU.pos],
              canChangePos: UU.canChangePos
            }) : XU.n.Ov("EditLobbyCode", {
              pos: kU
            })
          }), [kU, QU]);
        (0, dU.c)("WorldCodeAiDraft", (UU => {
          QU && (ep(UU), ip(!0))
        }));
        const ic = !!aa && !!sa && Ja.j.includes(sa),
          jc = !!aa && !!Aa && Ja.e.includes(Aa);
        (0, EU.useEffect)((() => {
          SU && Gp && pa && !ic && Kp(!1)
        }), [SU, Gp, pa, ic]);
        const ec = (0, EU.useCallback)((() => {
            ip(!1), Kp(!1)
          }), [ip]),
          {
            WA: Qc,
            setWorld: tc,
            toggleWorld: Jc
          } = ac({
            showAi: Gp,
            showDocs: Ap,
            showChat: Vp,
            showConsole: vc.shown,
            hideOtherRightPanels: ec
          }),
          yc = (0, EU.useCallback)((() => {
            tc("hidden")
          }), [tc]),
          kc = (0, EU.useCallback)((() => {
            bp(!1)
          }), []),
          oc = Gp && null !== Op && pa,
          gc = (0, EU.useCallback)((() => {
            ep(null)
          }), []),
          [mc, wc] = (0, EU.useState)(null);
        (0, dU.c)("WorldCodeAiSelection", (UU => {
          SU && (wc(UU), ip(!0), Kp(!1))
        }));
        const Oc = (0, EU.useCallback)((() => {
          wc(null)
        }), []);
        (0, EU.useEffect)((() => NE.g.subscribeErrors((UU => {
          let {
            text: pU
          } = UU;
          (QU || null !== wp.current) && (tp((UU => [...UU, pU].slice(-10))), yp((UU => UU + 1)), (0, cc.f)(pU))
        }))), [QU]), (0, EU.useEffect)((() => {
          if (!SU || !QU || !AE) return;
          let UU = !1;
          return (async (pU, aU) => {
            const EU = await (null === (pU = ME.current) || void 0 === pU ? void 0 : pU.tryRestoreHandle());
            !UU && EU && (vE(!0), null === (aU = ME.current) || void 0 === aU || aU.startWhenReady())
          })(), () => {
            UU = !0
          }
        }), [SU, QU, AE]), (0, EU.useEffect)((() => {
          var UU;
          SU || (null === (UU = ME.current) || void 0 === UU || UU.stopContinuousSync(), rE(!1), Ma.current && (Ma.current = !1, (0, hU.d)()))
        }), [SU, rE]);
        const UX = (0, EU.useCallback)((async () => {
            if (AE && ME.current) try {
              if (!await ME.current.linkFolder()) return;
              vE(!0), await ME.current.startWhenReady()
            } catch (UU) {
              console.error("[WorldCodeDirectorySync] Link failed", UU), bE({
                message: QE("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [AE, QE]),
          pX = (0, EU.useCallback)((async () => {
            ME.current && await ME.current.unlinkFolder()
          }), []),
          aX = (0, EU.useCallback)((() => {
            AE ? DE ? pX() : UX() : BU.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: tU.d
            })
          }), [AE, DE, UX, pX]),
          EX = {
            chat: Vp && Wp,
            console: vc.shown,
            worldView: "hidden" !== Qc,
            docs: Ap,
            ai: oc
          },
          cX = Ya(Sp.filter((UU => EX[UU]))),
          XX = UU => cX.includes(UU),
          dX = XX("worldView") && !(QU && null !== Ip),
          HX = UU => EX[UU] && !XX(UU),
          sX = (UU, pU) => () => {
            HX(UU) ? Ea(UU) : pU()
          },
          hX = ic && HX("docs") ? "docs" : jc && HX("ai") && "ai";
        (0, EU.useEffect)((() => {
          hX && Ea(hX)
        }), [hX]);
        const DX = (0, YU.jsx)(lE, {
            shown: Qc,
            inView: dX,
            setShown: tc,
            canInsertCode: !!aa && !ja,
            unlock: QU ? hc : Dc
          }),
          vX = (0, YU.jsx)(EU.Suspense, {
            fallback: (0, YU.jsx)("div", {
              className: "DocsPanel",
              children: (0, YU.jsx)(rU.c, {})
            }),
            children: (0, YU.jsx)(rc, {
              popOutDocs: SE,
              hideDocs: iE,
              tutorialEnabled: !!aa
            })
          }),
          AX = oc && (0, YU.jsx)(EU.Suspense, {
            fallback: (0, YU.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, YU.jsx)(rU.c, {})
            }),
            children: (0, YU.jsx)(Tc, {
              target: Op,
              chatKey: `${Wa.gameNameWithVariation}/${Wa.lobbyName}/aiHelper`,
              historyKey: `${Wa.gameNameWithVariation}/${Wa.lobbyName}/${Op.key}`,
              schematicId: Za,
              files: Op.codeBlock ? zc : Pa,
              activePath: Op.codeBlock ? jE.d : Sa,
              canEdit: !!aa && (Op.codeBlock ? !!gU.current : !ja),
              isLoaded: null !== la,
              errors: Qp,
              errorCount: Jp,
              applyFiles: Op.codeBlock ? Zc : Rc,
              submit: uc,
              testRun: Yc,
              close: Nc,
              goToLine: Op.codeBlock ? Bc : yE,
              openWorldCode: Op.codeBlock ? Gc : void 0,
              readWorldCode: Op.codeBlock ? xc : void 0,
              viewChunk: fc,
              viewGameState: Wc,
              openTarget: aa ? Sc : void 0,
              draft: jp,
              onDraftUsed: gc,
              selection: mc,
              onSelectionUsed: Oc
            }, Op.key)
          }),
          nX = QU && "hidden" !== Qc,
          MX = {
            CodeEditorLight: Hp,
            WorldShown: dX,
            WorldTouchControl: "touchControls" === Pp
          },
          KX = (0, YU.jsx)(mE, {
            WA: Qc,
            setWorld: tc,
            toggleWorld: Jc,
            aiShown: oc,
            closeAi: Nc
          }),
          VX = (0, YU.jsxs)(YU.Fragment, {
            children: [(0, YU.jsx)(Qa.g, {
              tooltipInner: QE(ca ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: ca ? void 0 : 0,
              hideTooltip: "exportButton" === Xa,
              children: (0, YU.jsx)(ta.g, {
                tutorial: "welcome",
                step: "exportButton",
                text: QE("codeEditor:tutorialExport"),
                enabled: !!aa,
                children: (0, YU.jsx)(VU.j, {
                  className: "CodeEditorButton",
                  disabled: !ca,
                  onClick: () => {
                    BE()
                  },
                  padDestructive: !0,
                  children: QE("codeEditor:exportWorld")
                })
              })
            }), ca && Date.now() < Date.UTC(2027, 0, 1) && (0, YU.jsx)(Oa, {
              onExport: BE
            }), (0, YU.jsx)(gE, {
              place: "bar",
              children: KX
            })]
          }),
          bX = aa && (0, YU.jsx)(Qa.g, {
            tooltipInner: QE("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === Xa,
            children: (0, YU.jsx)(ta.g, {
              tutorial: "welcome",
              step: "helpButton",
              text: QE("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, YU.jsx)(VU.c, {
                className: "CodeEditorHelpButton",
                ariaLabel: QE("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, Ja.i)("helpButton"), BU.NotificationProvider.showCustomPopup({
                    body: UU => (0, YU.jsx)(ya, {
                      close: UU
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: tU.d
                  })
                },
                children: (0, YU.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, YU.jsx)(xU.d, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          CX = (0, YU.jsxs)(YU.Fragment, {
            children: [(0, YU.jsx)(ta.e, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: QE("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!aa && !QU
            }), (0, YU.jsx)(ta.e, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, YU.jsxs)(YU.Fragment, {
                children: [(0, YU.jsx)("p", {
                  children: QE("codeEditor:tutorialWorldCodeWelcome")
                }), (0, YU.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, YU.jsx)("li", {
                    children: QE("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, YU.jsx)("li", {
                    children: QE("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, YU.jsx)("li", {
                    children: QE("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!aa && QU
            }), (0, YU.jsx)(gE, {
              place: "row",
              children: (0, YU.jsxs)("div", {
                className: "CodeEditorPaneRow",
                children: [KX, bX]
              })
            }), (0, YU.jsx)(NU, {
              peers: null !== (pU = null === la || void 0 === la ? void 0 : la.peers) && void 0 !== pU ? pU : []
            }), (0, YU.jsxs)("div", {
              className: fU()("CodeEditorMainArea", {
                WorldCovers: dX && "expanded" === Qc,
                WorldCoversWhenNarrow: dX && "shown" === Qc
              }),
              children: [(0, YU.jsxs)(Na, {
                panels: {
                  chat: EX.chat && {
                    content: (0, YU.jsx)(XE, {
                      inputRef: Cp
                    }),
                    close: kc
                  },
                  console: EX.console && {
                    content: vc.render(),
                    close: vc.close
                  },
                  worldView: EX.worldView && {
                    content: DX,
                    close: yc
                  },
                  docs: EX.docs && {
                    content: vX,
                    close: ic ? void 0 : iE
                  },
                  ai: EX.ai && {
                    content: AX,
                    close: jc ? void 0 : Nc
                  }
                },
                worldExpanded: "expanded" === Qc,
                children: [QU && (0, YU.jsx)(JU, {
                  schematics: Ba.assets,
                  onManageSchematic: UU => {
                    aa && BU.NotificationProvider.showCustomPopup({
                      body: pU => (0, YU.jsx)(Tp, {
                        initialPath: UU,
                        onChanged: Ga,
                        onClose: pU
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: tU.d
                    })
                  },
                  files: Pa,
                  activePath: Sa,
                  canEdit: !!aa,
                  directoryLinked: DE,
                  pluginNames: null !== Vc && void 0 !== Vc ? Vc : Pc,
                  activePluginName: ja,
                  activePluginFile: oa,
                  onSelect: RE,
                  onSelectPlugin: FE,
                  onToggleDirectorySync: aX,
                  onCreate: UU => {
                    sE.current = UU, HU.gameBridge.send("sendCodeCollab", {
                      Pp: RU.e.CreateFile,
                      Ip: (0, RU.E)({
                        kind: "lobby",
                        path: UE.current
                      }),
                      mv: UU
                    })
                  },
                  onRename: (UU, pU) => {
                    UE.current === UU && (hE.current = {
                      fromPath: UU,
                      toPath: pU
                    }, ia(pU)), HU.gameBridge.send("sendCodeCollab", {
                      Pp: RU.e.RenameFile,
                      Ip: (0, RU.E)({
                        kind: "lobby",
                        path: UE.current
                      }),
                      mv: UU,
                      wv: pU
                    })
                  },
                  onRenameFolder: (UU, pU) => {
                    const [aU] = (0, FU.q)([UE.current], UU, pU);
                    aU && (hE.current = {
                      fromPath: aU[0],
                      toPath: aU[1]
                    }, ia(aU[1])), HU.gameBridge.send("sendCodeCollab", {
                      Pp: RU.e.RenameFolder,
                      Ip: (0, RU.E)({
                        kind: "lobby",
                        path: UE.current
                      }),
                      mv: UU,
                      wv: pU
                    })
                  },
                  onDelete: qE
                }), (0, YU.jsx)(EU.Suspense, {
                  fallback: (0, YU.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, YU.jsx)(rU.c, {})
                  }),
                  children: (0, YU.jsx)(Cc, {
                    isLobbyCode: QU,
                    code: la ? la.doc : yU.current,
                    files: QU ? Pa : void 0,
                    activePath: QU ? Sa : void 0,
                    pluginName: ja,
                    pluginFile: oa,
                    pluginSource: ja && oa ? null === (aU = GU.e[ja]) || void 0 === aU ? void 0 : aU.files[oa] : void 0,
                    onChange: LE,
                    canEditCode: aa,
                    setTemporaryMessage: bE,
                    onEscape: Ac,
                    showTooltips: Xp,
                    lightMode: Hp,
                    collabState: la,
                    setActiveDocReplacer: nc,
                    showAiHints: pa && hp,
                    canAiChangeCode: OE,
                    consoleStore: oE,
                    onRemoteDocChange: UU => {
                      var pU;
                      (yU.current = UU, QU) ? (Ia((pU => ({
                        ...pU,
                        [UE.current]: UU
                      }))), null === (pU = ME.current) || void 0 === pU || pU.onDocTextChanged(UE.current, UU)) : mp(UU)
                    }
                  })
                })]
              }), (0, YU.jsx)("div", {
                className: fU()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !cp.message,
                  CodeEditorMessageSuccess: "success" === cp.type
                }),
                children: cp.message && (0, YU.jsx)(nU.e, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: cp.message
                })
              })]
            }), !QU && aa && gU.current && (0, YU.jsx)(lp, {
              length: gp.length
            }), QU && aa && !ja && (0, YU.jsx)(lp, {
              length: null !== (TU = null === (uU = Pa[Sa]) || void 0 === uU ? void 0 : uU.length) && void 0 !== TU ? TU : 0,
              worldCodeOtherFilesLength: (0, FU.r)(Pa, Sa)
            }), (null === aE || void 0 === aE ? void 0 : aE.fallback) && (0, YU.jsx)(Rp, {
              fallback: aE.fallback,
              onGoToLine: yE
            }), (0, YU.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, YU.jsx)(Qa.g, {
                tooltipInner: QE(Hp ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, YU.jsx)(VU.c, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: QE(Hp ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    sp(!Hp)
                  },
                  children: (0, YU.jsx)(xU.d, {
                    name: Hp ? "moon" : "sun-bright"
                  })
                })
              }), (0, YU.jsx)(Qa.g, {
                tooltipInner: QE(nX ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, YU.jsx)(VU.j, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    zE(nX), nX && Ea("worldView")
                  },
                  padDefaultFocus: !0,
                  children: QE("codeEditor:submitCode")
                })
              }), (0, YU.jsxs)(Uc, {
                forceOpen: ha,
                children: [(0, YU.jsx)(ta.g, {
                  tutorial: Ha,
                  step: Ap ? "hideDocsButton" : "docsButton",
                  text: QE(Ap ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!aa,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: Ap && "welcome" === Ha ? iE : void 0,
                  children: (0, YU.jsx)(pc, {
                    id: "docs",
                    shown: XX("docs"),
                    toggle: sX("docs", (() => {
                      (0, Ja.i)(Ap ? "hideDocsButton" : "docsButton"), Kp(!Ap), ip(!1)
                    }))
                  })
                }), Wp && (0, YU.jsx)(pc, {
                  id: "chat",
                  shown: XX("chat"),
                  toggle: sX("chat", (() => {
                    rp.current = !Vp, bp(!Vp)
                  }))
                }), oE && (0, YU.jsx)(pc, {
                  id: "console",
                  shown: XX("console"),
                  toggle: sX("console", vc.toggle)
                }), (0, YU.jsx)(pc, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: dX,
                  toggle: sX("worldView", Jc)
                })]
              }), pa && (0, YU.jsx)(ta.g, {
                tutorial: va,
                step: Gp ? "hideAiHelperButton" : "aiHelperButton",
                text: QE(Gp ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === va ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!aa,
                placement: "top",
                waitForClick: !0,
                onPrevious: Gp && "welcome" === va ? eE : void 0,
                children: (0, YU.jsx)(JE, {
                  className: "CodeEditorButton",
                  onClick: sX("ai", (() => {
                    (0, Ja.i)(Gp ? "hideAiHelperButton" : "aiHelperButton"), ip(!Gp), Kp(!1)
                  })),
                  children: Gp && !HX("ai") ? "Hide AI Helper" : tE ? "Fix error with AI" : "AI Helper"
                })
              }), (0, YU.jsx)(Qa.g, {
                tooltipInner: QE("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, YU.jsx)(VU.c, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    XU.n.Ov("FormatCode")
                  },
                  children: QE("codeEditor:formatCode")
                })
              }), (0, YU.jsx)(Qa.g, {
                tooltipInner: QE("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, YU.jsx)(VU.c, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    (0, cU.h)(yU.current).then((() => {
                      bE({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      bE({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: QE("codeEditor:copyCode")
                })
              }), (0, YU.jsx)(Qa.g, {
                tooltipInner: QE(Xp ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, YU.jsx)(VU.c, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    dp(!Xp)
                  },
                  children: QE(Xp ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !QU && (0, YU.jsx)(Qa.g, {
                tooltipInner: QE("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === Xa,
                children: (0, YU.jsx)(ta.g, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: QE("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!aa,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, YU.jsx)(VU.A, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === Xa && ((0, Ja.i)("worldCodeButton"), na.current = !0), XU.n.Ov("EditLobbyCode", {
                        pos: kU
                      })
                    },
                    children: QE("codeEditor:worldCode")
                  })
                })
              }), (QU || EE || pa) && (0, YU.jsx)(Qa.g, {
                tooltipInner: QE("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, YU.jsx)(VU.c, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    ra(!0)
                  },
                  children: (0, YU.jsx)(xU.d, {
                    name: "ellipsis"
                  })
                })
              })]
            }), Ca && (0, YU.jsx)(zU.b, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                ra(!1)
              },
              body: (0, YU.jsx)(ea, {
                engine: EE,
                onSetEngine: YE,
                aiHints: pa ? {
                  shown: hp,
                  setShown: Dp
                } : null,
                isWorldCode: QU,
                variation: qa ? {
                  name: Va,
                  setName: ba,
                  reload: uE
                } : null
              })
            })]
          });
        return QU ? SU && (0, YU.jsxs)(Hc.c, {
          className: fU()("CodeEditorBg", MX),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, YU.jsx)(sc.f, {
            children: (0, YU.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [VX, (0, YU.jsx)(gE, {
                place: "bar",
                children: bX
              })]
            })
          }), CX]
        }) : (0, YU.jsxs)(MU.e, {
          className: fU()("CodeEditorBg", MX),
          close: ZE,
          escDoesExit: !1,
          show: SU,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, YU.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, YU.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, YU.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: VX
            }), (0, YU.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [(0, YU.jsx)(gE, {
                place: "bar",
                children: bX
              }), (0, YU.jsx)(Qa.g, {
                tooltipInner: QE("codeEditor:closeTooltip"),
                children: (0, YU.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  "data-click-sound": "on",
                  onClick: () => {
                    ZE()
                  },
                  children: (0, YU.jsx)(VU.f, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), CX]
        })
      }))
  },
  43580: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => vU,
      i: () => DU
    });
    var EU = aU(76),
      cU = aU(1423),
      XU = aU.n(cU),
      dU = aU(2018),
      HU = aU(1455);
    const sU = 200,
      hU = 160;

    function DU() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function vU(UU) {
      let {
        side: pU,
        defaultSize: aU,
        covers: cU,
        onClose: DU,
        className: vU,
        children: AU
      } = UU;
      const nU = (0, EU.useRef)(null),
        [MU, KU] = (0, EU.useState)(null),
        [VU, bU] = (0, EU.useState)(aU);
      VU !== aU && (bU(aU), KU(null));
      const CU = (0, EU.useRef)(null),
        rU = "top" === pU || "bottom" === pU,
        TU = UU => rU ? UU.clientY : UU.clientX,
        fU = () => {
          CU.current = null
        };
      return (0, HU.jsxs)("div", {
        ref: nU,
        className: XU()("ResizableSidePanel", pU && `ResizableSidePanel-${pU}`, vU, {
          Covers: "always" === cU,
          CoversWhenNarrow: "narrow" === cU,
          Dragged: null !== MU
        }),
        style: {
          [rU ? "height" : "width"]: null !== MU && void 0 !== MU ? MU : aU
        },
        children: [AU, pU && (0, HU.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": rU ? "horizontal" : "vertical",
          onPointerDown: UU => {
            if (0 !== UU.button) return;
            UU.preventDefault();
            const pU = nU.current,
              aU = UU => rU ? UU.clientHeight : UU.clientWidth,
              EU = Array.from(pU.parentElement.children).reduce(((UU, EU) => {
                const cU = getComputedStyle(EU);
                if (EU === pU || "0" === cU.flexGrow) return UU;
                const XU = rU ? cU.minHeight : cU.minWidth,
                  dU = parseFloat(XU);
                "auto" === XU || XU.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${XU} isn't a length, so it may be squeezed`);
                const HU = Math.max(hU, dU || 0);
                return UU + Math.max(0, aU(EU) - HU)
              }), 0),
              cU = rU ? pU.offsetHeight : pU.offsetWidth,
              XU = Math.min(sU, cU),
              dU = Math.max(XU, cU + EU);
            CU.current = {
              start: TU(UU),
              startSize: cU,
              minSize: XU,
              maxSize: dU
            }, UU.currentTarget.setPointerCapture(UU.pointerId)
          },
          onPointerMove: UU => {
            const aU = CU.current;
            if (!aU) return;
            const EU = "right" === pU || "bottom" === pU ? aU.start - TU(UU) : TU(UU) - aU.start;
            KU(Math.min(aU.maxSize, Math.max(aU.minSize, aU.startSize + EU)))
          },
          onPointerUp: fU,
          onPointerCancel: fU,
          onLostPointerCapture: fU
        }), DU && (0, HU.jsx)(dU.f, {
          className: "ResizableSidePanelClose",
          onClick: DU
        })]
      })
    }
  },
  43590: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(43507);

    function cU(UU) {
      const pU = /^Error in world code init:\s*/.exec(UU);
      if (pU) return {
        when: "when your world started",
        rest: UU.slice(pU[0].length)
      };
      const aU = /^World code (?:error|could not start):\s*/.exec(UU);
      if (aU) return {
        when: "",
        rest: UU.slice(aU[0].length)
      };
      const EU = /^World code (\w+):\s*/.exec(UU);
      return EU ? {
        when: `in ${EU[1]}`,
        rest: UU.slice(EU[0].length)
      } : {
        when: "",
        rest: UU
      }
    }

    function XU(UU, pU) {
      const aU = pU.replace(/[$.]/g, "\\$&"),
        EU = new RegExp(`(^|[^\\w$.])${aU}\\s*\\(`),
        cU = UU.split("\n").flatMap(((UU, pU) => EU.test(UU) ? [pU + 1] : []));
      return 1 === cU.length ? cU[0] : void 0
    }

    function dU(UU, pU) {
      var aU;
      const EU = hU(UU, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        cU = null === (aU = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(EU)) || void 0 === aU ? void 0 : aU[1],
        dU = cU && void 0 !== pU ? XU(pU, cU) : void 0;
      return dU ? {
        text: hU(UU, !1),
        line: dU
      } : {
        text: EU
      }
    }

    function HU(UU) {
      const pU = UU.split(/\s+or\s+/)[0].trim();
      return /^(a|an|the)\s/i.test(pU) || !/^[a-z]/i.test(pU) ? pU : `${/^[aeiou]/i.test(pU)?"an":"a"} ${pU}`
    }

    function sU(UU, pU) {
      return "string" === UU ? {
        thing: `the text "${pU}"`,
        kind: "text"
      } : "boolean" === UU ? {
        thing: `the value ${pU}`,
        kind: "true or false"
      } : {
        thing: `the number ${pU}`,
        kind: "a number"
      }
    }

    function hU(UU, pU) {
      const aU = UU.replace(EU.n, ""),
        [XU, ...dU] = aU.split("\n"),
        {
          when: hU,
          rest: DU
        } = cU(XU.trim()),
        vU = hU && pU ? ` ${hU}` : "",
        AU = /(?:ApiError:\s*)?(\w+) didn't work/.exec(DU);
      if (AU) {
        var nU, MU, KU, VU, bU;
        const UU = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (nU = null === (MU = dU[0]) || void 0 === MU ? void 0 : MU.trim()) && void 0 !== nU ? nU : ""),
          pU = null === (KU = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (VU = null === (bU = dU[1]) || void 0 === bU ? void 0 : bU.trim()) && void 0 !== VU ? VU : "")) || void 0 === KU ? void 0 : KU[1],
          aU = pU ? HU(pU) : void 0;
        return aU && null !== UU && void 0 !== UU && UU[3] ? `api.${AU[1]} needs ${aU}, but it got ${UU[3]}${vU}.` : UU ? `api.${AU[1]} couldn't use its ${CU=Number(UU[1]),1===CU?"first":2===CU?"second":3===CU?"third":4===CU?"fourth":`#${CU}`} argument${vU}.${aU?` It needs ${aU}.`:""}` : `api.${AU[1]} didn't work${vU}.`
      }
      var CU;
      const rU = /TypeError:\s*(?:(.+?) is )?not a function/.exec(DU);
      if (rU) return rU[1] ? `${rU[1]} isn't a function${vU}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${vU}. Check each name it calls is spelt exactly right.`;
      const TU = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(DU);
      if (TU) return `${TU[1]} isn't defined${vU}. Check the spelling, or create it before using it.`;
      const fU = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(DU);
      if (fU) {
        var WU;
        const UU = null !== (WU = fU[1]) && void 0 !== WU ? WU : fU[3];
        return `Your code tried to read${UU?` .${UU}`:" something"} from ${fU[2]}${vU}: a value it expected wasn't there.`
      }
      const qU = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(DU);
      if (qU) {
        var lU;
        const UU = null !== (lU = qU[1]) && void 0 !== lU ? lU : qU[3];
        return `Your code tried to set ${UU?`.${UU}`:"something"} on ${qU[2]}${vU}: a value it expected wasn't there.`
      }
      const RU = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(DU);
      if (RU) {
        const [, UU, pU, aU] = RU, {
          thing: EU,
          kind: cU
        } = sU(pU, aU);
        return `Your code tried to give ${EU} a .${UU}${vU}, but ${cU} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(DU) ? `A function kept calling itself and never stopped${vU}.` : `Your code hit an error${vU}: ${DU.replace(/^\w*Error:\s*/,"")}`
    }
  },
  43556: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      f: () => HU,
      i: () => dU
    });
    var EU = aU(43563),
      cU = aU(43568),
      XU = aU(1455);
    const dU = new EU.b("aiHelperMistralSafetyCheck"),
      HU = new cU.b((() => {
        dU.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: UU
          } = await aU.e(196).then((() => aU(11125)));
          return (0, XU.jsx)(UU, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            dU.set(!1)
          }
        }
      });
    async function sU() {
      return null !== await dU.refresh() ? dU.get() : null === dU.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await HU.ask(), dU.get())
    }
  },
  43568: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(43528);
    class cU {
      constructor(UU, pU) {
        this.accept = UU, this.popup = pU, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var UU, pU;
          const [{
            NotificationProvider: XU
          }, dU] = await Promise.all([Promise.resolve().then((() => aU(1897))), this.popup.notice()]), HU = XU.showPromptPopup({
            title: this.popup.title,
            subtitle: dU,
            confirmText: this.popup.confirmText,
            cancelText: null !== (UU = null === (pU = this.popup.optOut) || void 0 === pU ? void 0 : pU.cancelText) && void 0 !== UU ? UU : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: EU.d
          });
          this.closePopup = HU.tearDownNotification;
          const sU = await HU.getResult();
          if (!0 === sU) this.accept();
          else if (!1 === sU) {
            var cU;
            null === (cU = this.popup.optOut) || void 0 === cU || cU.decline()
          }
          return !0 === sU
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  43621: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => cU,
      g: () => EU
    });
    const EU = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function cU(UU, pU, aU) {
      return {
        key: UU,
        label: `Code block at ${pU.join(", ")}`,
        codeBlock: !0,
        pos: pU,
        canChangePos: aU
      }
    }
  },
  43612: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU,
      g: () => XU,
      h: () => dU,
      i: () => cU
    });
    const EU = "code block",
      cU = "World Code/";

    function XU(UU) {
      return UU.trim().toLowerCase().startsWith(cU.toLowerCase())
    }

    function dU(UU) {
      return UU.trim().slice(cU.length).replace(/^\.?\//, "")
    }
  },
  43563: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => sU,
      c: () => DU
    });
    var EU = aU(76),
      cU = aU(31),
      XU = aU(43);
    let dU = null;
    async function HU() {
      var UU, pU;
      return dU ??= Promise.resolve().then((() => aU(1484))).then((UU => UU.userContextManager)), null !== (UU = null === (pU = (await dU).peekCurrentUserContextOwner()) || void 0 === pU ? void 0 : pU.whamm) && void 0 !== UU ? UU : null
    }
    class sU {
      constructor(UU) {
        this.storageKey = UU, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = UU => (this.listen(), this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        })
      }
      get() {
        var UU, pU;
        return null === this.player ? null : null !== (UU = null !== (pU = this.unsaved.get(this.player)) && void 0 !== pU ? pU : this.readAnswers()[this.player]) && void 0 !== UU ? UU : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const UU = this.accountChanges,
          pU = await HU().catch((UU => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, UU), null)));
        return null !== pU && pU !== this.player && UU === this.accountChanges && (this.player = pU, this.notify()), this.get()
      }
      set(UU) {
        null !== this.player ? (XU.g.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: UU
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, UU), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const UU = XU.g.getItem(this.storageKey);
        return null !== UU && "object" === typeof UU ? UU : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), cU.n.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const UU of this.listeners) UU()
      }
    }

    function hU(UU) {
      return {
        answer: UU.get(),
        hasPlayer: null !== UU.getPlayer()
      }
    }

    function DU(UU) {
      const [pU, aU] = (0, EU.useState)((() => hU(UU)));
      return (0, EU.useEffect)((() => {
        const pU = UU.subscribe((() => {
          aU(hU(UU))
        }));
        return UU.refresh(), pU
      }), [UU]), pU
    }
  },
  43570: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU,
      e: () => hU,
      g: () => DU,
      k: () => MU,
      o: () => vU,
      q: () => sU,
      r: () => AU,
      t: () => nU,
      v: () => KU
    });
    var EU = aU(76),
      cU = aU(43),
      XU = aU(106);
    class dU {
      constructor(UU, pU, aU) {
        let EU = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = UU, this.defaultValue = pU, this.parse = aU, this.canChange = EU, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var UU;
          null === this.value && (this.value = null !== (UU = this.parse(cU.g.getItem(this.storageKey))) && void 0 !== UU ? UU : this.defaultValue);
          return this.value
        }, this.set = UU => {
          this.value = UU, cU.g.setItem(this.storageKey, UU);
          for (const pU of this.listeners) pU(UU)
        }
      }
      subscribe(UU) {
        return this.listeners.add(UU), () => {
          this.listeners.delete(UU)
        }
      }
    }

    function HU(UU) {
      return "boolean" === typeof UU ? UU : null
    }
    const sU = new dU("codeEditorLightMode", !1, HU),
      hU = new dU("codeEditorAiHints", !0, HU),
      DU = new dU("codeEditorAiKeySafetyCheck", !0, HU, XU.featureFlags.isOwnTopLevelSite),
      vU = new dU("codeEditorErrorNotes", !0, HU),
      AU = new dU("codeEditorLogNotes", !1, HU),
      nU = new dU("codeEditorWhatRan", !1, HU),
      MU = new dU("codeEditorConsoleShown", !0, HU);

    function KU(UU) {
      const [pU, aU] = (0, EU.useState)(UU.get);
      return (0, EU.useEffect)((() => {
        const pU = UU.subscribe(aU);
        return aU(UU.get()), pU
      }), [UU]), [pU, UU.set]
    }
  },
  43528: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => EU
    });
    const EU = "CodeEditorPopup"
  },
  43578: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU,
      f: () => sU
    });
    var EU = aU(1897),
      cU = aU(43556),
      XU = aU(43570),
      dU = aU(43528);

    function HU(UU, pU, aU) {
      UU ? aU(!0) : EU.NotificationProvider.showPromptPopup({
        title: pU,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: dU.d
      }).getResult().then((UU => {
        !0 === UU && aU(!1)
      }))
    }

    function sU(UU) {
      HU(UU, "aiHelperSafetyCheck:offWarning", (UU => {
        cU.i.set(UU)
      }))
    }

    function hU(UU) {
      HU(UU, "codeEditorAiKeySafetyCheck:offWarning", XU.g.set)
    }
  },
  43594: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU,
      d: () => XU,
      h: () => dU
    });
    var EU = aU(43507);

    function cU(UU, pU) {
      return "errors" === pU ? (0, EU.q)(UU.kind) : "logs" !== pU || ("log" === UU.kind || "result" === UU.kind)
    }

    function XU(UU) {
      return "pending" === UU.verdict
    }

    function dU(UU) {
      return UU.findLast((UU => !XU(UU)))
    }
  },
  43604: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => dU
    });
    var EU = aU(43507);

    function cU(UU) {
      var pU;
      let {
        kind: aU,
        text: EU,
        callback: cU,
        codeBlock: XU,
        location: dU
      } = UU;
      return JSON.stringify([aU, null !== cU && void 0 !== cU ? cU : null, null !== XU && void 0 !== XU ? XU : null, dU ? [dU.path, dU.line, null !== (pU = dU.column) && void 0 !== pU ? pU : null] : null, EU])
    }

    function XU(UU, pU) {
      return "log" === UU ? pU.replace(/^Log: /, "") : "error" === UU ? pU.replace(EU.n, "") : pU
    }
    class dU {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(UU, pU, aU, dU, HU, sU) {
        var hU, DU;
        const vU = XU(aU.kind, dU),
          AU = null !== (hU = aU.repeats) && void 0 !== hU ? hU : 1,
          nU = null === (DU = aU.codeBlock) || void 0 === DU ? void 0 : DU.pos,
          MU = cU({
            kind: aU.kind,
            text: vU,
            callback: aU.callback,
            codeBlock: nU,
            location: aU.location
          }),
          KU = this.outputRunEntryIds.get(MU),
          VU = void 0 === KU ? -1 : UU.findIndex((UU => UU.id === KU));
        if (-1 !== VU) {
          const aU = {
            ...UU[VU],
            count: UU[VU].count + AU,
            lastAt: sU
          };
          return {
            entries: [...UU.slice(0, VU), aU, ...UU.slice(VU + 1)],
            runs: pU
          }
        }
        const bU = {
          id: this.nextEntryId++,
          kind: aU.kind,
          text: vU,
          ...void 0 !== aU.callback ? {
            callback: aU.callback
          } : {},
          ...nU ? {
            codeBlock: nU
          } : {},
          ...aU.location ? {
            location: aU.location
          } : {},
          count: AU,
          lastAt: sU,
          runId: HU
        };
        if (this.outputRunEntryIds.set(MU, bU.id), UU.length < 500) return {
          entries: [...UU, bU],
          runs: pU
        };
        const CU = [...UU, bU],
          rU = CU.findIndex((UU => {
            let {
              kind: pU
            } = UU;
            return !(0, EU.q)(pU)
          })),
          TU = -1 === rU ? 0 : rU,
          fU = CU[TU],
          WU = [...CU.slice(0, TU), ...CU.slice(TU + 1)],
          qU = cU(fU);
        return this.outputRunEntryIds.get(qU) === fU.id && this.outputRunEntryIds.delete(qU), {
          entries: WU,
          runs: pU.filter((UU => UU.id >= WU[0].runId))
        }
      }
    }
  },
  43602: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => hU,
      g: () => DU
    });
    var EU = aU(43507),
      cU = aU(3977),
      XU = aU(43280),
      dU = aU(43604),
      HU = aU(43594),
      sU = aU(43607);
    const hU = 2e4;
    const DU = new class {
      constructor(UU) {
        this.deps = UU, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new dU.b, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = UU => (this.listeners.add(UU), this.listen(), () => {
          this.listeners.delete(UU), this.stopIfUnheard()
        }), this.subscribeErrors = UU => (this.errorListeners.add(UU), this.listen(), () => {
          this.errorListeners.delete(UU), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), hU)
      }
      clear() {
        var UU, pU;
        this.entryMerger.forgetRepeats();
        const aU = null !== (UU = null === (pU = (0, HU.h)(this.state.runs)) || void 0 === pU ? void 0 : pU.id) && void 0 !== UU ? UU : 0,
          EU = this.state.runs.filter((UU => UU.id >= aU));
        this.setState({
          ...this.state,
          entries: [],
          runs: EU
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((UU => {
          this.addLine(UU)
        })), this.deps.source.subscribeActivity((UU => {
          this.addActivity(UU)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const UU of this.stopListening) UU();
          this.stopListening = []
        }
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.reset()
        })))
      }
      reset() {
        this.nextRunId = 1, this.entryMerger.forgetRepeats(), this.outputLoad = null, this.lateRunId = null, this.setState({
          entries: [],
          runs: [],
          activity: null
        })
      }
      withoutEmptyRuns(UU) {
        const pU = (0, HU.h)(this.state.runs),
          aU = new Set(this.state.entries.map((UU => UU.runId)));
        return UU.filter((UU => (0, HU.d)(UU) || UU === pU || aU.has(UU.id)))
      }
      addRun(UU, pU) {
        this.armLeave();
        const aU = "pending" === UU,
          EU = this.withoutEmptyRuns(this.state.runs),
          cU = EU.findIndex(HU.d),
          XU = aU || -1 === cU ? EU.length : cU,
          dU = XU === EU.length ? this.nextRunId : EU[XU].id;
        this.nextRunId++;
        const sU = {
            id: dU,
            startedAt: this.deps.now(),
            verdict: UU,
            callbacks: [],
            mine: pU
          },
          hU = EU.slice(XU).map((UU => ({
            ...UU,
            id: UU.id + 1
          }))),
          DU = [...EU.slice(0, XU), sU, ...hU];
        return aU ? this.setState({
          ...this.state,
          runs: DU
        }) : this.beginOutputRun(DU, UU), dU
      }
      beginOutputRun(UU, pU) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: UU,
          activity: "notStarted" === pU ? this.state.activity : null
        })
      }
      updateRun(UU, pU) {
        const aU = this.state.runs.map((aU => aU.id === UU ? {
          ...aU,
          ...pU
        } : aU));
        this.setState({
          ...this.state,
          runs: aU
        })
      }
      answerRun(UU) {
        var pU, aU, EU;
        const cU = this.state.runs.at(-1),
          XU = (null === cU || void 0 === cU ? void 0 : cU.id) === this.lateRunId && "unchanged" === cU.verdict && this.deps.now() - cU.startedAt < 6e4,
          dU = null !== (pU = this.state.runs.findLast(HU.d)) && void 0 !== pU ? pU : XU ? cU : void 0;
        if (!dU) return null;
        this.lateRunId = null;
        const sU = null !== (aU = null === (EU = (0, HU.h)(this.state.runs)) || void 0 === EU ? void 0 : EU.callbacks) && void 0 !== aU ? aU : [];
        return this.beginOutputRun(this.state.runs.map((pU => pU === dU ? {
          ...pU,
          verdict: UU,
          callbacks: []
        } : (0, HU.d)(pU) ? {
          ...pU,
          verdict: "unchanged",
          callbacks: sU
        } : pU)), UU), dU.id
      }
      settleUnansweredRuns() {
        var UU, pU;
        const aU = this.deps.now(),
          EU = this.state.runs.filter((UU => (0, HU.d)(UU) && aU - UU.startedAt >= hU));
        if (0 === EU.length) {
          const UU = this.state.runs.find(HU.d);
          return void(UU && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), UU.startedAt + hU - aU))
        }
        const cU = null !== (UU = null === (pU = (0, HU.h)(this.state.runs)) || void 0 === pU ? void 0 : pU.callbacks) && void 0 !== UU ? UU : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = EU[EU.length - 1].id;
        const XU = this.state.runs.map((UU => EU.includes(UU) ? {
          ...UU,
          verdict: "unchanged",
          callbacks: cU
        } : UU));
        this.setState({
          ...this.state,
          runs: XU
        })
      }
      followLoad(UU, pU) {
        var aU;
        const EU = this.outputLoad;
        if (null !== EU && UU <= EU.load && (null !== EU.runId || !pU)) return this.outputLoad = {
          ...EU,
          started: EU.started || pU
        }, this.outputLoad;
        const cU = null === EU && !pU && !this.state.runs.some(HU.d) ? null : null !== (aU = this.answerRun("running")) && void 0 !== aU ? aU : this.addRun("running", !1);
        return this.outputLoad = {
          load: UU,
          runId: cU,
          started: pU
        }, this.outputLoad
      }
      addLine(UU) {
        var pU;
        let {
          content: aU,
          worldCodeOutput: XU
        } = UU;
        if (!XU) return;
        this.armLeave();
        const dU = void 0 === XU.load ? null : this.followLoad(XU.load, "started" === XU.kind);
        if ("started" === XU.kind) {
          var sU;
          if (dU && null !== dU.runId) this.updateRun(dU.runId, {
            verdict: "running",
            callbacks: null !== (sU = XU.callbacks) && void 0 !== sU ? sU : [],
            mine: !0 === XU.submittedByYou
          });
          return
        }
        const hU = "notStarted" === XU.kind || "error" === XU.kind && XU.callback === EU.j;
        dU && null !== dU.runId && hU && !dU.started ? this.updateRun(dU.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== XU.kind || null !== (null === dU || void 0 === dU ? void 0 : dU.runId) && (dU || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const DU = (0, cU.f)(aU),
          vU = (0, HU.h)(this.state.runs),
          AU = null !== (pU = null === vU || void 0 === vU ? void 0 : vU.id) && void 0 !== pU ? pU : 0,
          nU = (0, EU.q)(XU.kind),
          {
            entries: MU,
            runs: KU
          } = this.entryMerger.add(this.state.entries, this.state.runs, XU, DU, AU, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: MU,
            runs: KU
          }), nU) {
          var VU;
          const UU = {
            text: DU,
            runId: AU,
            mine: null !== (VU = null === vU || void 0 === vU ? void 0 : vU.mine) && void 0 !== VU && VU
          };
          for (const pU of this.errorListeners) pU(UU)
        }
      }
      addActivity(UU) {
        let {
          load: pU,
          windowMs: aU,
          callbacks: EU
        } = UU;
        if (this.armLeave(), this.followLoad(pU, !1).load !== pU) return;
        const cU = this.deps.now(),
          XU = {
            windowMs: aU,
            callbacks: EU.map((UU => {
              let {
                callback: pU,
                runs: aU,
                recentRuns: EU,
                errors: XU,
                ms: dU,
                lastRanMsAgo: HU
              } = UU;
              return {
                callback: pU,
                runs: aU,
                recentRuns: EU,
                errors: XU,
                ms: dU,
                lastRanAt: null === HU ? null : cU - HU
              }
            })).sort(((UU, pU) => UU.callback.localeCompare(pU.callback)))
          };
        this.setState({
          ...this.state,
          activity: XU
        })
      }
      setState(UU) {
        this.state = UU;
        for (const pU of this.listeners) pU()
      }
    }({
      source: new sU.b,
      onNextLeave: XU.e,
      now: Date.now,
      setTimeout: (UU, pU) => {
        window.setTimeout(UU, pU)
      }
    })
  },
  43607: (UU, pU, aU) => {
    aU.d(pU, {
      b: () => cU
    });
    var EU = aU(31);
    class cU {
      subscribeChat(UU) {
        return (0, EU.o)("chat", UU)
      }
      subscribeActivity(UU) {
        return (0, EU.o)("worldCodeCallbackActivity", UU)
      }
      subscribeRuns(UU) {
        return (0, EU.o)("codeBlockRun", UU)
      }
    }
  },
  43543: (UU, pU, aU) => {
    aU.d(pU, {
      B: () => FU,
      D: () => PU,
      H: () => uU,
      b: () => KU,
      c: () => sU,
      f: () => VU,
      h: () => ZU,
      k: () => HU,
      n: () => DU,
      p: () => MU,
      r: () => bU,
      s: () => fU,
      u: () => xU,
      v: () => IU,
      x: () => nU,
      y: () => YU
    });
    var EU = aU(5091),
      cU = aU(43538);
    const XU = "bloxd-world-code-directory-sync",
      dU = "handles",
      HU = "[INVALID SCHEMATIC PLACEHOLDER]";

    function sU(UU, pU) {
      return `${UU}::${pU}`
    }
    const hU = new Set(["node_modules", ".git"]);

    function DU() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function vU(UU) {
      return UU instanceof DOMException && "AbortError" === UU.name
    }

    function AU() {
      return new Promise(((UU, pU) => {
        const aU = indexedDB.open(XU, 1);
        aU.onupgradeneeded = () => {
          const UU = aU.result;
          UU.objectStoreNames.contains(dU) || UU.createObjectStore(dU)
        }, aU.onsuccess = () => {
          UU(aU.result)
        }, aU.onerror = () => {
          var UU;
          pU(null !== (UU = aU.error) && void 0 !== UU ? UU : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function nU(UU, pU) {
      const aU = await AU();
      try {
        await new Promise(((EU, cU) => {
          const XU = aU.transaction(dU, "readwrite");
          XU.objectStore(dU).put(pU, UU), XU.oncomplete = () => {
            EU()
          }, XU.onerror = () => {
            var UU;
            cU(null !== (UU = XU.error) && void 0 !== UU ? UU : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        aU.close()
      }
    }
    async function MU(UU) {
      const pU = await AU();
      try {
        return await new Promise(((aU, EU) => {
          const cU = pU.transaction(dU, "readonly").objectStore(dU).get(UU);
          cU.onsuccess = () => {
            var UU;
            aU(null !== (UU = cU.result) && void 0 !== UU ? UU : null)
          }, cU.onerror = () => {
            var UU;
            EU(null !== (UU = cU.error) && void 0 !== UU ? UU : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        pU.close()
      }
    }
    async function KU(UU) {
      const pU = await AU();
      try {
        await new Promise(((aU, EU) => {
          const cU = pU.transaction(dU, "readwrite");
          cU.objectStore(dU).delete(UU), cU.oncomplete = () => {
            aU()
          }, cU.onerror = () => {
            var UU;
            EU(null !== (UU = cU.error) && void 0 !== UU ? UU : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        pU.close()
      }
    }
    async function VU(UU) {
      const pU = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await UU.queryPermission(pU) || "granted" === await UU.requestPermission(pU)
    }
    async function bU(UU) {
      if (!DU()) return null;
      try {
        const pU = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await nU(UU, pU), pU
      } catch (pU) {
        if (vU(pU)) return null;
        throw pU
      }
    }

    function CU(UU) {
      return UU.startsWith(".") || hU.has(UU)
    }

    function rU(UU) {
      if (!UU) return !0;
      const pU = UU.split("/");
      for (const aU of pU)
        if ("" === aU || "." === aU || ".." === aU) return !1;
      return !0
    }
    async function TU(UU, pU, aU) {
      for await (const [XU, dU] of UU.entries()) {
        if ("directory" === dU.kind) {
          if (CU(XU)) continue;
          const UU = pU ? `${pU}/${XU}` : XU;
          if (!rU(UU)) continue;
          await TU(dU, UU, aU);
          continue
        }
        const UU = pU ? `${pU}/${XU}` : XU;
        if (!(0, EU.y)(UU) && !(0, cU.c)(UU)) continue;
        const HU = await dU.getFile();
        aU[UU] = (0, cU.c)(UU) ? await zU(HU) : await HU.text()
      }
    }
    async function fU(UU) {
      const pU = {};
      return await TU(UU, "", pU), pU
    }

    function WU(UU) {
      return !(!UU || UU !== UU.trim() || UU.startsWith("/") || UU.includes("\\") || UU.includes("\0")) && rU(UU)
    }
    async function qU(UU, pU, aU) {
      const EU = pU.split("/"),
        cU = EU[EU.length - 1];
      let XU = UU;
      for (let dU = 0; dU < EU.length - 1; dU++) XU = await XU.getDirectoryHandle(EU[dU], {
        create: aU
      });
      return {
        dir: XU,
        fileName: cU
      }
    }
    async function lU(UU, pU, aU) {
      if (!WU(pU)) throw new Error(`Refusing to write unsafe path: ${pU}`);
      const {
        dir: EU,
        fileName: cU
      } = await qU(UU, pU, !0), XU = await EU.getFileHandle(cU, {
        create: !0
      }), dU = await XU.createWritable();
      await dU.write(aU), await dU.close()
    }
    async function RU(UU, pU) {
      if (!WU(pU)) return null;
      try {
        const {
          dir: aU,
          fileName: EU
        } = await qU(UU, pU, !1), cU = await aU.getFileHandle(EU), XU = await cU.getFile();
        return await XU.text()
      } catch (aU) {
        if (aU instanceof DOMException && ("NotFoundError" === aU.name || "NotAllowedError" === aU.name)) return null;
        throw aU
      }
    }
    async function FU(UU, pU, aU) {
      await RU(UU, pU) !== aU && await lU(UU, pU, aU)
    }
    async function PU(UU, pU, aU) {
      if (!(0, EU.y)(pU) && !(0, cU.c)(pU)) throw new Error(`Refusing to write non-allowlisted path: ${pU}`);
      if ((0, cU.c)(pU)) {
        if (await BU(UU, pU) === HU) throw new Error(`Move the binary schematic ${pU} outside the linked folder before syncing its placeholder`)
      }
      await lU(UU, pU, aU)
    }
    async function IU(UU, pU) {
      if (!WU(pU)) throw new Error(`Refusing to remove unsafe path: ${pU}`);
      try {
        const {
          dir: aU,
          fileName: EU
        } = await qU(UU, pU, !1);
        await aU.removeEntry(EU)
      } catch (aU) {
        if (aU instanceof DOMException && ("NotFoundError" === aU.name || "NotAllowedError" === aU.name)) return;
        throw aU
      }
    }
    async function ZU(UU, pU) {
      if (!WU(pU)) return null;
      try {
        const aU = pU.split("/");
        let EU = UU;
        for (const UU of aU) EU = await EU.getDirectoryHandle(UU);
        return EU
      } catch (aU) {
        if (aU instanceof DOMException && ("NotFoundError" === aU.name || "NotAllowedError" === aU.name)) return null;
        throw aU
      }
    }
    async function xU(UU, pU) {
      if ((0, EU.y)(pU) || (0, cU.c)(pU)) {
        if ((0, cU.c)(pU)) {
          if (await BU(UU, pU) === HU) throw new Error(`Refusing to remove a binary schematic: ${pU}`)
        }
        await IU(UU, pU)
      }
    }
    async function zU(UU) {
      if (UU.size > 64) return HU;
      const pU = await UU.text();
      return Array.from(pU).some((UU => {
        const pU = UU.charCodeAt(0);
        return pU < 9 || pU > 13 && pU < 32 || 65533 === pU
      })) ? HU : pU
    }
    async function BU(UU, pU) {
      try {
        const {
          dir: aU,
          fileName: EU
        } = await qU(UU, pU, !1);
        return await zU(await (await aU.getFileHandle(EU)).getFile())
      } catch (aU) {
        if (aU instanceof DOMException && "NotFoundError" === aU.name) return null;
        throw aU
      }
    }
    async function uU(UU, pU) {
      const aU = await fU(UU);
      for (const EU of Object.keys(aU)) EU in pU || (0, cU.c)(EU) || await xU(UU, EU);
      for (const [XU, dU] of Object.entries(pU))((0, EU.y)(XU) || (0, cU.c)(XU)) && await PU(UU, XU, dU)
    }

    function YU(UU, pU) {
      var aU, EU;
      let cU = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const XU = null !== (aU = cU.debounceMs) && void 0 !== aU ? aU : 300,
        dU = null !== (EU = cU.pollMs) && void 0 !== EU ? EU : 1e3;
      let HU = !1,
        sU = null,
        hU = null,
        DU = null;
      const vU = () => {
          HU || (sU && clearTimeout(sU), sU = setTimeout((() => {
            sU = null, AU()
          }), XU))
        },
        AU = async () => {
          if (!HU) try {
            if (!await VU(UU, "readwrite")) return;
            const aU = await fU(UU);
            HU || pU(aU)
          } catch (aU) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", aU)
          }
        };
      AU();
      const nU = window.FileSystemObserver;
      if (nU) try {
        DU = new nU((() => {
          vU()
        })), DU.observe(UU, {
          recursive: !0
        })
      } catch (MU) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", MU), DU = null
      }
      return DU || (hU = setInterval((() => {
        vU()
      }), dU)), () => {
        HU = !0, sU && clearTimeout(sU), hU && clearInterval(hU), DU && DU.disconnect()
      }
    }
  },
  43316: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => rU
    });
    var EU = aU(1651),
      cU = aU(76),
      XU = aU(89),
      dU = aU(1609),
      HU = aU(1423),
      sU = aU.n(HU),
      hU = aU(2485),
      DU = aU(1932),
      vU = aU(1673),
      AU = aU(2038),
      nU = aU(2351),
      MU = aU(2034),
      KU = aU(2358),
      VU = aU(2016),
      bU = aU(1455);
    const CU = 14;

    function rU(UU) {
      let {
        className: pU,
        triggerElementRef: aU,
        options: HU
      } = UU;
      const {
        t: rU
      } = (0, dU.J)(), [TU, fU] = (0, cU.useState)(!1), [WU, qU] = (0, cU.useState)({
        x: 0,
        y: 0
      }), lU = (0, cU.useRef)(null), RU = HU.filter((UU => !1 !== UU.show)), FU = (0, cU.useRef)(!1);
      return FU.current = RU.length > 0, (0, cU.useEffect)((() => {
        let UU = null;
        const pU = pU => {
            UU = {
              x: pU.clientX,
              y: pU.clientY
            }
          },
          EU = pU => {
            if (null === UU || !(0, MU.c)(UU, pU)) return;
            UU = null, FU.current && (0, KU.l)();
            const aU = CU * (0, hU.getRemInPx)();
            qU({
              x: Math.min(pU.clientX, window.innerWidth - aU - 5),
              y: pU.clientY
            }), fU((UU => !UU))
          },
          cU = UU => {
            var pU;
            null !== (pU = lU.current) && void 0 !== pU && pU.contains(UU.relatedTarget) || fU(!1)
          },
          XU = aU.current;
        return XU.addEventListener("pointerdown", pU), XU.addEventListener("pointerup", EU), XU.addEventListener("mouseleave", cU), () => {
          XU.removeEventListener("pointerdown", pU), XU.removeEventListener("pointerup", EU), XU.removeEventListener("mouseleave", cU)
        }
      }), [aU]), (0, cU.useEffect)((() => {
        if (TU) return (0, nU.e)("pointerdown", (UU => {
          !lU.current || lU.current.contains(UU.target) || aU.current.contains(UU.target) || fU(!1)
        }))
      }), [TU, aU]), (0, cU.useLayoutEffect)((() => {
        if (!TU || !lU.current) return;
        const UU = lU.current.getBoundingClientRect().height,
          pU = Math.max(5, window.innerHeight - UU - 5);
        WU.y > pU && qU({
          x: WU.x,
          y: pU
        })
      }), [TU, WU]), (0, vU.x)("popup", lU, (() => {
        fU(!1)
      }), TU), TU && 0 !== RU.length ? (0, XU.createPortal)((0, bU.jsx)(EU.e, {
        level: 3,
        surface: "raised",
        ref: lU,
        className: sU()("FloatingActions", {
          [pU]: pU
        }),
        style: {
          width: `${CU}rem`,
          top: WU.y,
          left: WU.x
        },
        children: RU.map((UU => {
          let {
            icon: pU,
            text: aU,
            onPointerDown: EU,
            analyticsClick: cU
          } = UU;
          return (0, bU.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: UU => {
              (0, KU.o)(), void 0 !== cU && (0, AU.reportAnalyticsClick)(cU), EU(UU), fU(!1), UU.stopPropagation()
            },
            children: [(0, bU.jsx)(DU.d, {
              name: pU
            }), (0, bU.jsx)("div", {
              children: rU(aU)
            })]
          }, aU)
        }))
      }), (0, VU.b)()) : null
    }
  },
  43324: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => MU
    });
    var EU = aU(2791),
      cU = aU(5115),
      XU = aU(43329),
      dU = aU(43335);
    const HU = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function sU(UU, pU, aU) {
      return null === pU ? {
        message: {
          key: "lobbyManageEntry:noAnswer"
        },
        next: null
      } : pU.ok ? {
        message: {
          key: HU[UU.type]
        },
        next: aU
      } : {
        message: {
          fromServer: pU.message
        },
        next: null
      }
    }

    function hU(UU, pU) {
      var aU, EU;
      return null !== (aU = null !== (EU = UU.here.find((UU => UU.name === pU))) && void 0 !== EU ? EU : UU.away.find((UU => UU.name === pU))) && void 0 !== aU ? aU : null
    }

    function DU(UU, pU) {
      return async () => sU(UU, await (0, XU.e)(UU), pU())
    }

    function vU(UU) {
      return {
        kind: "act",
        icon: "user-unlock",
        text: "lobbyManageEntry:unban",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.unban",
          value: "profile_card"
        },
        run: DU({
          type: "unban",
          name: UU
        }, (() => null))
      }
    }

    function AU(UU) {
      return {
        kind: "act",
        icon: "gavel",
        text: "lobbyManageEntry:ban",
        destructive: !0,
        confirm: "lobbyManageEntry:banConfirm",
        analyticsClick: {
          id: "lobby_manage.ban",
          value: "profile_card"
        },
        run: DU({
          type: "ban",
          name: UU
        }, (() => vU(UU)))
      }
    }

    function nU(UU, pU) {
      if (null === UU) return [];
      const aU = [],
        EU = hU(UU, pU);
      var XU, HU;
      null !== EU && void 0 !== EU && EU.can.kick && aU.push((XU = pU, HU = EU.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: DU({
          type: "kick",
          name: XU
        }, (() => HU ? AU(XU) : null))
      })), null !== EU && void 0 !== EU && EU.can.ban && aU.push(AU(pU));
      const sU = null !== EU && (0, dU.h)(EU).length > 0;
      let vU = "lobbyManageEntry:manageLobby";
      return sU && (vU = "none" === EU.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), aU.push({
        kind: "leave",
        icon: "users-gear",
        text: vU,
        destructive: !1,
        onClick: () => {
          (0, cU.g)({
            page: "players",
            focusName: pU,
            source: sU ? "profile_card_role" : "profile_card"
          })
        }
      }), aU
    }

    function MU(UU) {
      var pU;
      return nU(null !== (pU = EU.e.get("lobbyManage")) && void 0 !== pU ? pU : null, UU)
    }
  },
  43329: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => vU,
      e: () => hU
    });
    var EU = aU(2038),
      cU = aU(2791),
      XU = aU(2760);
    const dU = 1e4;
    let HU = 0;

    function sU(UU, pU) {
      var aU;
      return null !== (aU = null === UU || void 0 === UU ? void 0 : UU.results.find((UU => UU.requestId === pU))) && void 0 !== aU ? aU : null
    }

    function hU(UU) {
      const pU = ++HU;
      return new Promise((aU => {
        const HU = pU => {
            hU(), clearTimeout(DU), !1 === (null === pU || void 0 === pU ? void 0 : pU.ok) && (0, EU.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: UU.type
            }), aU(pU)
          },
          hU = cU.e.subscribe("lobbyManage", (UU => {
            const aU = sU(UU, pU);
            null !== aU && HU(aU)
          })),
          DU = setTimeout((() => {
            HU(null)
          }), dU);
        XU.gameBridge.send("lobbyManage", {
          ...UU,
          requestId: pU
        })
      }))
    }
    const DU = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class vU {
      constructor(UU) {
        let pU = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : hU;
        this.onChange = UU, this.sendAction = pU, this.pending = new Map, this.statuses = new Map
      }
      send(UU, pU, aU) {
        var EU;
        return this.statuses.delete(pU), this.pending.set(pU, (null !== (EU = this.pending.get(pU)) && void 0 !== EU ? EU : 0) + 1), this.sendAction(UU).then((UU => {
          var EU;
          const cU = null !== UU && void 0 !== UU ? UU : {
              requestId: -1,
              ok: !1,
              message: DU
            },
            XU = (null !== (EU = this.pending.get(pU)) && void 0 !== EU ? EU : 1) - 1;
          XU > 0 ? this.pending.set(pU, XU) : this.pending.delete(pU);
          const dU = !cU.ok || cU.message.length > 0 ? cU.message : null === aU ? null : [aU];
          return null !== dU && this.statuses.set(pU, {
            ok: cU.ok,
            text: dU,
            until: Date.now() + 4e3
          }), this.onChange(), cU
        }))
      }
      show(UU, pU) {
        this.statuses.set(UU, {
          ...pU,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(UU) {
        for (const [pU, aU] of this.statuses) aU.until <= UU && this.statuses.delete(pU)
      }
      nextDeadline() {
        let UU = null;
        for (const aU of this.statuses.values()) {
          var pU;
          UU = Math.min(null !== (pU = UU) && void 0 !== pU ? pU : 1 / 0, aU.until)
        }
        return UU
      }
      statusOf(UU, pU) {
        const aU = this.statuses.get(UU);
        return !aU || aU.until <= pU ? null : {
          ok: aU.ok,
          text: aU.text
        }
      }
      isPending(UU) {
        return this.pending.has(UU)
      }
    }
  },
  43335: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      d: () => vU,
      e: () => DU,
      h: () => hU,
      j: () => dU,
      m: () => EU,
      p: () => XU
    });
    const EU = 2;

    function cU(UU, pU, aU) {
      const EU = UU.filter((UU => UU.name !== pU)),
        cU = EU.filter((UU => "none" === UU.role)).sort(((UU, pU) => pU.at - UU.at)),
        XU = EU.filter((UU => "none" !== UU.role)).sort(((UU, pU) => aU.indexOf(UU.role) - aU.indexOf(pU.role) || pU.at - UU.at));
      return [...UU.some((UU => UU.name === pU)) && null !== pU ? [pU] : [], ...[...cU, ...XU].map((UU => UU.name))]
    }

    function XU(UU, pU) {
      const aU = UU.banned.map((UU => UU.name)),
        EU = new Set(aU);
      return {
        here: cU(UU.here, pU, UU.roles.map((UU => UU.role))),
        away: UU.away.filter((UU => !EU.has(UU.name))).map((UU => UU.name)),
        banned: aU
      }
    }

    function dU(UU, pU, aU) {
      const EU = new Set([...UU.here, ...UU.away, ...UU.banned]),
        cU = XU(pU, aU),
        dU = pU => {
          const aU = cU[pU].filter((UU => !EU.has(UU)));
          for (const UU of aU) EU.add(UU);
          return [...UU[pU], ...aU]
        };
      return {
        here: dU("here"),
        away: dU("away"),
        banned: dU("banned")
      }
    }

    function HU(UU, pU) {
      const aU = UU.here.find((UU => UU.name === pU));
      if (aU) return {
        section: "here",
        player: aU
      };
      const EU = UU.banned.find((UU => UU.name === pU));
      if (EU) return {
        section: "banned",
        bannedAt: EU.at
      };
      const cU = UU.away.find((UU => UU.name === pU));
      return cU ? {
        section: "away",
        player: cU
      } : {
        section: "gone"
      }
    }
    const sU = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function hU(UU) {
      const pU = UU.can.roles.filter((pU => "none" !== pU || "none" !== UU.role));
      return pU.some((pU => pU !== UU.role)) ? pU : []
    }

    function DU(UU, pU) {
      if ("banned" === UU.section) return {
        ...sU,
        unban: !0
      };
      if ("gone" === UU.section) return sU;
      const {
        player: aU
      } = UU, EU = "here" === UU.section, cU = hU(aU), XU = EU && pU && null !== aU.gamemode && aU.can.gamemode;
      return {
        gamemode: XU,
        roles: cU,
        fixedRole: 0 !== cU.length || "none" === aU.role && !XU ? null : aU.role,
        kick: EU && aU.can.kick,
        ban: aU.can.ban,
        unban: !1
      }
    }

    function vU(UU, pU) {
      return UU.here.filter((UU => UU.name !== pU && "none" === UU.role && UU.can.kick)).length
    }
  },
  43550: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => dU,
      g: () => HU
    });
    var EU = aU(76),
      cU = aU(5093),
      XU = aU(43329);

    function dU() {
      const UU = (0, cU.h)("lobbyManage"),
        [pU, aU] = (0, EU.useReducer)((UU => UU + 1), 0),
        [dU] = (0, EU.useState)((() => new XU.d(aU)));
      return (0, EU.useEffect)((() => {
        const UU = dU.nextDeadline();
        if (null === UU) return;
        const pU = setTimeout((() => {
          dU.expire(Date.now()), aU()
        }), Math.max(0, UU - Date.now()));
        return () => {
          clearTimeout(pU)
        }
      })), (0, EU.useMemo)((() => null === UU ? null : {
        state: UU,
        send: (UU, pU, EU) => {
          const cU = dU.send(UU, pU, null !== EU && void 0 !== EU ? EU : null);
          return aU(), cU
        },
        statusOf: UU => dU.statusOf(UU, Date.now()),
        showStatus: (UU, pU) => {
          dU.show(UU, pU)
        },
        isPending: UU => dU.isPending(UU)
      }), [UU, pU, dU])
    }

    function HU() {
      const [UU, pU] = (0, EU.useState)(new Map);
      return {
        get: pU => UU.get(pU),
        hold: (0, EU.useCallback)(((UU, aU, EU) => {
          pU((pU => new Map(pU).set(UU, aU))), EU.then((() => {
            pU((pU => {
              const aU = new Map(pU);
              return aU.delete(UU), aU
            }))
          }))
        }), [])
      }
    }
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
  40092: (UU, pU, aU) => {
    aU.d(pU, {
      e: () => RU,
      f: () => qU,
      g: () => lU,
      j: () => MU
    });
    var EU = aU(1423),
      cU = aU.n(EU),
      XU = aU(76),
      dU = aU(89),
      HU = aU(1910),
      sU = aU(2018),
      hU = aU(1906),
      DU = aU(1673),
      vU = aU(1609),
      AU = aU(40095),
      nU = aU(1455);

    function MU(UU) {
      const [pU, aU] = (0, XU.useState)((() => (0, AU.m)(UU)));
      return (0, XU.useEffect)((() => (aU((0, AU.m)(UU)), (0, AU.O)((() => {
        aU((0, AU.m)(UU))
      })))), [UU]), pU
    }

    function KU(UU, pU) {
      "function" === typeof UU ? UU(pU) : UU && (UU.current = pU)
    }

    function VU(UU) {
      let {
        tutorial: pU,
        step: aU,
        enabled: EU = !0
      } = UU;
      const cU = MU(pU);
      return EU && cU === aU
    }

    function bU(UU, pU) {
      const aU = (0, AU.o)(UU),
        EU = aU.indexOf(pU);
      return !aU.slice(EU + 1).some((pU => (0, AU.y)(UU, pU)))
    }

    function CU(UU, pU, aU, EU) {
      let {
        tutorial: cU,
        step: XU,
        waitForClick: dU = !1,
        onPrevious: HU
      } = UU;
      const sU = pU && (0, AU.u)(cU, XU),
        hU = pU && !bU(cU, XU),
        vU = dU ? EU : aU;
      let nU = null;
      sU ? nU = () => {
        null === HU || void 0 === HU || HU(), (0, AU.s)(cU, XU)
      } : hU && (nU = () => {
        (0, AU.l)(cU)
      }), (0, DU.x)("popup", null !== vU && void 0 !== vU ? vU : aU, nU, pU && null !== vU, null, sU ? void 0 : "controller:menusSkipTutorial")
    }

    function rU(UU) {
      let {
        tutorial: pU,
        step: aU,
        text: EU,
        waitForClick: cU = !1,
        onPrevious: XU
      } = UU;
      const {
        t: dU
      } = (0, vU.J)(), HU = bU(pU, aU);
      return (0, nU.jsxs)(nU.Fragment, {
        children: [(0, nU.jsx)("div", {
          className: "TutorialStepText",
          children: EU
        }), (0, nU.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, AU.u)(pU, aU) && (0, nU.jsx)(sU.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === XU || void 0 === XU || XU(), (0, AU.s)(pU, aU)
            },
            children: dU("tutorial:back")
          }), !cU && (0, nU.jsx)(sU.c, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.i)(aU)
            },
            padDefaultFocus: !0,
            children: dU(HU ? "tutorial:done" : "tutorial:next")
          }), !HU && (0, nU.jsx)(sU.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, AU.l)(pU)
            },
            children: dU("tutorial:skip")
          })]
        })]
      })
    }
    const TU = 6;

    function fU(UU, pU) {
      const [aU, EU] = (0, XU.useState)(null);
      return (0, XU.useEffect)((() => {
        if (!pU || !UU) return void EU(null);
        let aU = 0,
          cU = null;
        const XU = () => {
          const pU = UU.getBoundingClientRect();
          cU && pU.left === cU.left && pU.top === cU.top && pU.width === cU.width && pU.height === cU.height || (cU = pU, EU(pU)), aU = requestAnimationFrame(XU)
        };
        return XU(), () => {
          cancelAnimationFrame(aU)
        }
      }), [UU, pU]), aU
    }

    function WU(UU) {
      let {
        rect: pU,
        margin: aU
      } = UU;
      const EU = Math.max(0, pU.top - aU),
        cU = pU.bottom + aU,
        XU = Math.max(0, pU.left - aU),
        dU = pU.right + aU;
      return (0, nU.jsxs)(nU.Fragment, {
        children: [(0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: EU
          }
        }), (0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: cU,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EU,
            left: 0,
            width: XU,
            height: cU - EU
          }
        }), (0, nU.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: EU,
            left: dU,
            right: 0,
            height: cU - EU
          }
        })]
      })
    }

    function qU(UU) {
      let {
        target: pU,
        placement: aU,
        boxRef: EU,
        className: sU,
        spotlight: DU = !0,
        spotlightMargin: vU = TU,
        children: AU
      } = UU;
      const {
        getArrowProps: MU,
        getTooltipProps: KU,
        setTooltipRef: VU,
        setTriggerRef: bU,
        update: CU
      } = (0, HU.b)({
        placement: aU,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, vU]
      });
      (0, XU.useLayoutEffect)((() => {
        bU(pU)
      }), [pU, bU]);
      const rU = fU(pU, DU);
      (0, XU.useEffect)((() => {
        null === CU || void 0 === CU || CU()
      }), [rU, CU]), (0, XU.useEffect)((() => {
        if (DU || !pU || !CU) return;
        const UU = new ResizeObserver((() => {
          CU()
        }));
        return UU.observe(pU), pU.parentElement && UU.observe(pU.parentElement), () => {
          UU.disconnect()
        }
      }), [pU, DU, CU]), (0, XU.useEffect)((() => {
        DU && (null === pU || void 0 === pU || pU.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [pU, DU]);
      const qU = (0, XU.useCallback)((UU => {
        VU(UU), EU && (EU.current = UU)
      }), [VU, EU]);
      return (0, dU.createPortal)((0, nU.jsxs)(nU.Fragment, {
        children: [rU && (0, nU.jsx)(WU, {
          rect: rU,
          margin: vU
        }), (0, nU.jsxs)("div", {
          ref: qU,
          ...KU({
            className: cU()("tooltip-container SmallTextLight TutorialStep", sU)
          }),
          children: [AU, (0, nU.jsx)("div", {
            ...MU({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, hU.j)())
    }
    const lU = (0, XU.forwardRef)((function(UU, pU) {
      let {
        placement: aU = "right",
        children: EU,
        ...cU
      } = UU;
      const dU = VU(cU),
        HU = (0, XU.useRef)(null),
        sU = (0, XU.useRef)(null);
      CU(cU, dU, HU, sU);
      const [hU, DU] = (0, XU.useState)(null), vU = EU.ref, AU = (0, XU.useCallback)((UU => {
        sU.current = UU, DU(UU), KU(pU, UU), KU(vU, UU)
      }), [pU, vU]);
      return (0, nU.jsxs)(nU.Fragment, {
        children: [(0, XU.cloneElement)(EU, {
          ref: AU
        }), dU && (0, nU.jsx)(qU, {
          target: hU,
          placement: aU,
          boxRef: HU,
          children: (0, nU.jsx)(rU, {
            ...cU
          })
        })]
      })
    }));

    function RU(UU) {
      const pU = VU(UU),
        aU = (0, XU.useRef)(null);
      return CU(UU, pU, aU, null), pU ? (0, dU.createPortal)((0, nU.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, nU.jsx)("div", {
          ref: aU,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, nU.jsx)(rU, {
            ...UU
          })
        })
      }), (0, hU.j)()) : null
    }
  },
  43521: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => dU
    });
    var EU = aU(2794),
      cU = aU(2791),
      XU = aU(2760);

    function dU() {
      var UU, pU;
      const aU = null === (UU = cU.e.get("shopInfo")) || void 0 === UU || null === (pU = UU[EU.q]) || void 0 === pU ? void 0 : pU.items[EU.r];
      !aU || aU.hidden ? XU.gameBridge.send("sendChatMessage", {
        KH: "//export",
        channelName: null
      }) : XU.gameBridge.send("buyShopItem", {
        categoryKey: EU.q,
        itemKey: EU.r,
        userInput: ""
      })
    }
  },
  40095: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => NU,
      D: () => LU,
      G: () => GU,
      K: () => YU,
      O: () => SU,
      e: () => sU,
      i: () => ZU,
      j: () => HU,
      l: () => uU,
      m: () => PU,
      o: () => WU,
      s: () => BU,
      u: () => zU,
      y: () => FU
    });
    var EU = aU(43);
    const cU = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      XU = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      dU = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      HU = XU.filter((UU => "docsButton" !== UU)),
      sU = dU.filter((UU => "aiHelperButton" !== UU)),
      hU = "codeEditorTutorials",
      DU = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      vU = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let AU = null,
      nU = null;
    const MU = new Set,
      KU = new Set;
    let VU = null;
    const bU = new Set,
      CU = new Set;

    function rU() {
      CU.forEach((UU => {
        UU()
      }))
    }

    function TU() {
      if (!AU) {
        const UU = EU.g.getItem(hU);
        AU = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof UU && null !== UU ? UU : {}
        }
      }
      return AU
    }

    function fU(UU) {
      const pU = TU();
      pU[UU] || (AU = {
        ...pU,
        [UU]: !0
      }, EU.g.setItem(hU, AU))
    }

    function WU(UU) {
      return "docsOverview" === UU ? XU : "aiHelperOverview" === UU ? dU : nU ? cU[nU] : []
    }

    function qU(UU) {
      return ("worldCodeButton" !== UU || !TU().worldCodeIntroShown) && !bU.has(UU)
    }

    function lU(UU) {
      return VU ? VU.name === UU : "welcome" === UU
    }

    function RU(UU) {
      var pU;
      return (null === (pU = VU) || void 0 === pU ? void 0 : pU.name) === UU ? VU.stepsDone : MU
    }

    function FU(UU, pU) {
      if (!lU(UU) || !qU(pU) || RU(UU).has(pU)) return !1;
      if (VU) return !0;
      const aU = DU[pU];
      return aU ? !TU()[aU] || KU.has(pU) : !TU()[vU[UU]]
    }

    function PU(UU) {
      var pU;
      return null !== (pU = WU(UU).find((pU => FU(UU, pU)))) && void 0 !== pU ? pU : null
    }

    function IU(UU) {
      var pU;
      fU(vU[UU]), (null === (pU = VU) || void 0 === pU ? void 0 : pU.name) === UU && (VU = null)
    }

    function ZU(UU) {
      const pU = (VU ? [VU.name] : ["welcome", "docsOverview"]).find((pU => PU(pU) === UU));
      if (!pU) return;
      RU(pU).add(UU);
      const aU = DU[UU];
      aU && (fU(aU), VU || KU.add(UU)), null === PU(pU) && IU(pU), rU()
    }

    function xU(UU, pU) {
      const aU = WU(UU),
        EU = RU(UU);
      for (let cU = aU.indexOf(pU) - 1; cU >= 0; cU--)
        if (EU.has(aU[cU]) && qU(aU[cU])) return aU[cU];
      return null
    }

    function zU(UU, pU) {
      return null !== xU(UU, pU)
    }

    function BU(UU, pU) {
      const aU = xU(UU, pU);
      aU && (RU(UU).delete(aU), rU())
    }

    function uU(UU) {
      IU(UU), "welcome" === UU && WU("welcome").forEach((UU => {
        const pU = DU[UU];
        pU && fU(pU)
      })), rU()
    }

    function YU(UU) {
      VU = {
        name: UU,
        stepsDone: new Set
      }, rU()
    }

    function NU() {
      (VU || 0 !== MU.size || 0 !== KU.size) && (VU = null, MU.clear(), KU.clear(), rU())
    }

    function LU(UU, pU) {
      const aU = pU ? UU : nU === UU ? null : nU;
      aU !== nU && (nU = aU, rU())
    }

    function GU(UU, pU) {
      bU.has(UU) === pU && (pU ? bU.delete(UU) : bU.add(UU), rU())
    }

    function SU(UU) {
      return CU.add(UU), () => {
        CU.delete(UU)
      }
    }
  },
  42664: (UU, pU, aU) => {
    aU.d(pU, {
      A: () => KU,
      C: () => VU,
      G: () => lU,
      H: () => WU,
      J: () => qU,
      L: () => FU,
      c: () => cU,
      f: () => rU,
      j: () => dU,
      n: () => TU,
      p: () => RU,
      t: () => bU,
      u: () => PU,
      x: () => XU
    });
    var EU = aU(2708);
    const cU = [{
      numLines: 7,
      charsPerLine: 16,
      uiFontSize: 3.3,
      ingameFontSize: 25
    }, {
      numLines: 5,
      charsPerLine: 11,
      uiFontSize: 4.6,
      ingameFontSize: 36
    }, {
      numLines: 3,
      charsPerLine: 7,
      uiFontSize: 7.5,
      ingameFontSize: 58
    }];

    function XU(UU) {
      return (0, EU.r)(UU.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function dU(UU, pU) {
      return vU(UU, cU[pU])
    }
    const HU = "\v",
      sU = `${HU}\n`;

    function hU(UU) {
      return UU.replaceAll(sU, "").replaceAll(HU, "")
    }
    const DU = 2;

    function vU(UU, pU) {
      let {
        numLines: aU,
        charsPerLine: EU
      } = pU;
      const cU = hU(UU);
      if (cU === UU || "" === cU.trim()) return ZU(cU, aU, EU, !1);
      const XU = UU => ZU(UU, 1 / 0, EU, !1).split("\n"),
        dU = UU.split(sU).map((UU => UU.replaceAll(HU, ""))).join(HU).split("\n").flatMap((UU => UU.includes(HU) ? UU.replaceAll(HU, sU) : XU(UU))).join("\n"),
        vU = dU.split("\n").map(hU),
        AU = XU(cU).length <= aU,
        nU = vU.length <= DU * aU && vU.every((UU => UU.length <= DU * EU));
      return AU && nU ? dU : ZU(cU, aU, EU, !1)
    }
    const AU = 7 / 8,
      nU = .25,
      MU = 8;

    function KU(UU, pU) {
      return {
        width: Math.min(UU, MU) - 2 * nU,
        height: Math.min(pU, MU) - 2 * nU
      }
    }

    function VU(UU, pU, aU) {
      const EU = KU(UU, pU),
        {
          numLines: XU,
          charsPerLine: dU
        } = cU[aU];
      return {
        numLines: Math.max(1, Math.floor(XU / AU * EU.height)),
        charsPerLine: Math.max(1, Math.floor(dU * EU.width))
      }
    }

    function bU(UU, pU, aU, EU) {
      return vU(UU, VU(aU, EU, pU))
    }
    const CU = Math.max(...cU.map(((UU, pU) => {
        const {
          numLines: aU,
          charsPerLine: EU
        } = VU(MU, MU, pU);
        return aU * (3 * EU + DU * sU.length)
      }))),
      rU = (Math.max(17e3, CU + 1e3), 32e3);

    function TU(UU) {
      return UU.slice(0, rU)
    }
    const fU = 512e3,
      WU = 64,
      qU = fU;

    function lU(UU) {
      const pU = Math.max(0, qU - UU);
      return Math.min(fU, pU)
    }

    function RU(UU, pU) {
      return UU.slice(0, lU(pU))
    }
    const FU = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      DH: {
        numLines: 1,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      nameTag: {
        numLines: 1,
        charsPerLine: 13,
        uiFontSize: 4.6
      }
    };

    function PU(UU, pU) {
      const {
        numLines: aU,
        charsPerLine: EU
      } = FU[pU];
      return ZU(UU, aU, EU, !1)
    }

    function IU(UU, pU) {
      var aU;
      return (null !== (aU = UU.codePointAt(pU)) && void 0 !== aU ? aU : 0) > 65535
    }

    function ZU(UU, pU, aU, EU, cU) {
      (cU || EU) && (UU = UU.slice(0, null !== cU && void 0 !== cU ? cU : pU * aU));
      const XU = UU.split("\n");
      if (XU.length > pU && XU.splice(pU, XU.length - pU), !EU)
        for (let dU = 0; dU < XU.length; dU++) {
          const UU = XU[dU];
          if (UU.length > aU) {
            const EU = aU > 1 && IU(UU, aU - 1) ? aU - 1 : aU;
            XU[dU] = UU.substring(0, EU), XU.length < pU && XU.splice(dU + 1, 0, UU.substring(EU))
          }
        }
      return XU.join("\n")
    }
  },
  43585: (UU, pU, aU) => {
    function EU(UU, pU) {
      return null === UU || null === pU ? UU === pU : UU[0] === pU[0] && UU[1] === pU[1] && UU[2] === pU[2]
    }

    function cU(UU) {
      return [UU[0] + .5, UU[1] + .5, UU[2] + .5]
    }
    aU.d(pU, {
      b: () => cU,
      e: () => EU
    })
  },
  43523: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      e: () => HU
    });
    const EU = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      cU = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      XU = {
        files: {
          "chunk.ts": 'import { setTimeout } from "./timers"\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call when the chunk is loaded\n */\nexport function forceLoadChunk(x: number, y: number, z: number, onLoaded: () => void) {\n\tconst block = api.getBlock(x, y, z)\n\tif (block !== "Unloaded") {\n\t\tonLoaded()\n\t\treturn\n\t}\n\n\tsetTimeout(() => {\n\t\tforceLoadChunk(x, y, z, onLoaded)\n\t}, 100)\n}\n',
          "index.ts": 'import { handleTimers } from "./timers"\n\ntick = () => {\n\thandleTimers()\n}\n\nexport { setTimeout, setInterval, clearTimeout, clearInterval } from "./timers"\nexport type { TimeoutId, IntervalId } from "./timers"\nexport { forceLoadChunk } from "./chunk"\nexport { randomInt, shuffleArray, getRandomItem } from "./random"\n',
          "random.ts": "/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integer between min and max, inclusive.\n */\nexport function randomInt(min: number, max: number, includeMax: boolean = false): number {\n\treturn Math.floor(Math.random() * (max - min + (includeMax ? 1 : 0))) + min\n}\n\n/**\n * Shuffles an array in place.\n * @param array - The array to shuffle.\n * @returns The shuffled array.\n */\nexport function shuffleArray<T>(array: T[]): T[] {\n\tfor (let i = 0; i < array.length; i++) {\n\t\tconst j = randomInt(i, array.length)\n\t\t;[array[i], array[j]] = [array[j], array[i]]\n\t}\n\treturn array\n}\n\n/**\n * Gets a random item from an array.\n * @param array - The array to get a random item from.\n * @returns A random item from the array.\n */\nexport function getRandomItem<T extends readonly any[]>(array: T): T[number]\nexport function getRandomItem<T>(array: readonly T[] | T[]): T | undefined {\n\treturn array[randomInt(0, array.length)]\n}\n",
          "timers.ts": 'import { PlayerId } from "@bloxd"\n\ndeclare const __brand: unique symbol\ntype Branded<T, B> = T & { [__brand]: B }\nexport type TimeoutId = Branded<number, "TimeoutId">\nexport type IntervalId = Branded<number, "IntervalId">\n\nlet nextTimeoutId: number = 1\nlet nextIntervalId: number = 1\ntype Callback = {\n\tcallback: () => void\n\tcallAt: number\n\tinterval?: number\n\tplayerId?: PlayerId\n}\nconst timeouts: Record<TimeoutId, Callback> = {}\nconst intervals: Record<IntervalId, Callback> = {}\n\n/**\n * Registers a function to be called after a delay.\n * @param callback - The callback to call when the timeout expires\n * @param delay - The delay in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the timeout to. If the player leaves, this timeout will be cleared\n * @returns The timeout id\n */\nexport function setTimeout(callback: () => void, delay: number, playerId?: PlayerId): TimeoutId {\n\tconst id = nextTimeoutId++\n\ttimeouts[id] = { callback, callAt: api.now() + delay, playerId }\n\treturn id as TimeoutId\n}\n\n/**\n * Registers a function to be called repeatedly every interval.\n * @param callback - The callback to call when the interval expires\n * @param interval - The interval in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the interval to. If the player leaves, this interval will be stopped\n * @returns The interval id\n */\nexport function setInterval(callback: () => void, interval: number, playerId?: PlayerId): IntervalId {\n\tconst id = nextIntervalId++\n\tintervals[id] = { callback, callAt: api.now() + interval, interval, playerId }\n\treturn id as IntervalId\n}\n\n/**\n * Clears a timeout.\n * @param id - The id of the timeout to clear\n */\nexport function clearTimeout(id: TimeoutId) {\n\tdelete timeouts[id]\n}\n\n/**\n * Clears an interval.\n * @param id - The id of the interval to clear\n */\nexport function clearInterval(id: IntervalId) {\n\tdelete intervals[id]\n}\n\nexport function handleTimers() {\n\tconst now = api.now()\n\tfor (const timeoutId in timeouts) {\n\t\tconst callback = timeouts[timeoutId]\n\t\tif (callback.callAt <= now) {\n\t\t\tif (!callback.playerId || api.checkValid(callback.playerId)) {\n\t\t\t\ttry {\n\t\t\t\t\tcallback.callback()\n\t\t\t\t} catch (e) {\n\t\t\t\t\tapi.log(`Error in timeout callback ${timeoutId}: ${e}`)\n\t\t\t\t}\n\t\t\t}\n\t\t\tdelete timeouts[timeoutId]\n\t\t}\n\t}\n\tfor (const intervalId in intervals) {\n\t\tconst callback = intervals[intervalId]\n\t\tif (callback.callAt <= now) {\n\t\t\tif (callback.playerId && !api.checkValid(callback.playerId)) {\n\t\t\t\tdelete intervals[intervalId]\n\t\t\t\tcontinue\n\t\t\t}\n\n\t\t\ttry {\n\t\t\t\tcallback.callback()\n\t\t\t} catch (e) {\n\t\t\t\tapi.log(`Error in interval callback ${intervalId}: ${e}`)\n\t\t\t}\n\t\t\tcallback.callAt += callback.interval\n\t\t}\n\t}\n}\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearInterval: () => clearInterval,\n  clearTimeout: () => clearTimeout,\n  forceLoadChunk: () => forceLoadChunk,\n  getRandomItem: () => getRandomItem,\n  randomInt: () => randomInt,\n  setInterval: () => setInterval,\n  setTimeout: () => setTimeout,\n  shuffleArray: () => shuffleArray\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:timers.ts\nvar nextTimeoutId = 1;\nvar nextIntervalId = 1;\nvar timeouts = {};\nvar intervals = {};\nfunction setTimeout(callback, delay, playerId) {\n  const id = nextTimeoutId++;\n  timeouts[id] = { callback, callAt: api.now() + delay, playerId };\n  return id;\n}\nfunction setInterval(callback, interval, playerId) {\n  const id = nextIntervalId++;\n  intervals[id] = { callback, callAt: api.now() + interval, interval, playerId };\n  return id;\n}\nfunction clearTimeout(id) {\n  delete timeouts[id];\n}\nfunction clearInterval(id) {\n  delete intervals[id];\n}\nfunction handleTimers() {\n  const now = api.now();\n  for (const timeoutId in timeouts) {\n    const callback = timeouts[timeoutId];\n    if (callback.callAt <= now) {\n      if (!callback.playerId || api.checkValid(callback.playerId)) {\n        try {\n          callback.callback();\n        } catch (e) {\n          api.log(`Error in timeout callback ${timeoutId}: ${e}`);\n        }\n      }\n      delete timeouts[timeoutId];\n    }\n  }\n  for (const intervalId in intervals) {\n    const callback = intervals[intervalId];\n    if (callback.callAt <= now) {\n      if (callback.playerId && !api.checkValid(callback.playerId)) {\n        delete intervals[intervalId];\n        continue;\n      }\n      try {\n        callback.callback();\n      } catch (e) {\n        api.log(`Error in interval callback ${intervalId}: ${e}`);\n      }\n      callback.callAt += callback.interval;\n    }\n  }\n}\n\n// world-code-plugin:chunk.ts\nfunction forceLoadChunk(x, y, z, onLoaded) {\n  const block = api.getBlock(x, y, z);\n  if (block !== "Unloaded") {\n    onLoaded();\n    return;\n  }\n  setTimeout(() => {\n    forceLoadChunk(x, y, z, onLoaded);\n  }, 100);\n}\n\n// world-code-plugin:random.ts\nfunction randomInt(min, max, includeMax = false) {\n  return Math.floor(Math.random() * (max - min + (includeMax ? 1 : 0))) + min;\n}\nfunction shuffleArray(array) {\n  for (let i = 0; i < array.length; i++) {\n    const j = randomInt(i, array.length);\n    [array[i], array[j]] = [array[j], array[i]];\n  }\n  return array;\n}\nfunction getRandomItem(array) {\n  return array[randomInt(0, array.length)];\n}\n\n// world-code-plugin:index.ts\ntick = () => {\n  handleTimers();\n};\n',
        types: 'import { PlayerId } from \'@bloxd\';\n\ndeclare const __brand: unique symbol;\ntype Branded<T, B> = T & {\n    [__brand]: B;\n};\ntype TimeoutId = Branded<number, "TimeoutId">;\ntype IntervalId = Branded<number, "IntervalId">;\n/**\n * Registers a function to be called after a delay.\n * @param callback - The callback to call when the timeout expires\n * @param delay - The delay in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the timeout to. If the player leaves, this timeout will be cleared\n * @returns The timeout id\n */\ndeclare function setTimeout(callback: () => void, delay: number, playerId?: PlayerId): TimeoutId;\n/**\n * Registers a function to be called repeatedly every interval.\n * @param callback - The callback to call when the interval expires\n * @param interval - The interval in milliseconds before the callback is called\n * @param playerId - Optional playerId to tie the interval to. If the player leaves, this interval will be stopped\n * @returns The interval id\n */\ndeclare function setInterval(callback: () => void, interval: number, playerId?: PlayerId): IntervalId;\n/**\n * Clears a timeout.\n * @param id - The id of the timeout to clear\n */\ndeclare function clearTimeout(id: TimeoutId): void;\n/**\n * Clears an interval.\n * @param id - The id of the interval to clear\n */\ndeclare function clearInterval(id: IntervalId): void;\n\n/**\n * Forces a chunk to be loaded.\n * @param x - The x coordinate of the chunk\n * @param y - The y coordinate of the chunk\n * @param z - The z coordinate of the chunk\n * @param onLoaded - The function to call when the chunk is loaded\n */\ndeclare function forceLoadChunk(x: number, y: number, z: number, onLoaded: () => void): void;\n\n/**\n * Generates a random integer between min and max, inclusive.\n * @param min - The minimum value.\n * @param max - The maximum value.\n * @param includeMax - Whether to include the max value in the range. Defaults to false.\n * @returns A random integer between min and max, inclusive.\n */\ndeclare function randomInt(min: number, max: number, includeMax?: boolean): number;\n/**\n * Shuffles an array in place.\n * @param array - The array to shuffle.\n * @returns The shuffled array.\n */\ndeclare function shuffleArray<T>(array: T[]): T[];\n/**\n * Gets a random item from an array.\n * @param array - The array to get a random item from.\n * @returns A random item from the array.\n */\ndeclare function getRandomItem<T extends readonly any[]>(array: T): T[number];\n\nexport { clearInterval, clearTimeout, forceLoadChunk, getRandomItem, randomInt, setInterval, setTimeout, shuffleArray };\nexport type { IntervalId, TimeoutId };\n'
      },
      dU = {
        files: {
          "MapVoter.ts": 'import { PlayerId } from "@bloxd"\nimport { BaseMapInfo, BaseTeamInfo } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { shuffleArray, getRandomItem, setTimeout } from "@plugins/helpers"\n\nconst MAP_VOTING_CATEGORY = "__SBG_MAP_VOTING__"\nconst MAP_VOTING_ITEM_PREFIX = "__SBG_MAP_"\n\nconst MAP_OPTION_COUNT = 4\n\nexport class MapVoter<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n\tprivate possibleMapOptions: MapInfo[] = []\n\tprivate mapVotes: Record<PlayerId, MapInfo["name"]> = {}\n\tprivate mapVotingActive: boolean = false\n\n\tconstructor(\n\t\treadonly maps: readonly MapInfo[],\n\t\treadonly players: Record<PlayerId, SessionBasedPlayer<TeamInfo, MapInfo>>,\n\t) {}\n\n\tcreateMapVoting(): void {\n\t\tif (this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.mapVotingActive = true\n\t\tapi.configureShopCategory(MAP_VOTING_CATEGORY, {\n\t\t\tcustomTitle: "Map Voting",\n\t\t\tsortPriority: 0.5,\n\t\t})\n\n\t\t// Delete previous map options\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`)\n\t\t}\n\n\t\tconst possibleOptions = this.maps.slice()\n\t\tshuffleArray(possibleOptions)\n\t\tthis.possibleMapOptions = possibleOptions.slice(0, MAP_OPTION_COUNT)\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.createShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\timage: map.icon,\n\t\t\t\tcustomTitle: map.name,\n\t\t\t\tcanBuy: true,\n\t\t\t\tbuyButtonText: "Votes: 0",\n\t\t\t})\n\t\t}\n\n\t\tsetTimeout(() => {\n\t\t\tfor (const playerId in this.players) {\n\t\t\t\tapi.openShop(playerId, false, MAP_VOTING_CATEGORY)\n\t\t\t}\n\t\t}, 100)\n\t}\n\n\tonMapVote(playerId: PlayerId, categoryKey: string, shopItemKey: string) {\n\t\tif (categoryKey !== MAP_VOTING_CATEGORY) {\n\t\t\treturn\n\t\t}\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tif (!shopItemKey.startsWith(MAP_VOTING_ITEM_PREFIX)) {\n\t\t\treturn\n\t\t}\n\t\tconst mapName = shopItemKey.replace(MAP_VOTING_ITEM_PREFIX, "")\n\t\tif (\n\t\t\t!this.possibleMapOptions.some((map) => {\n\t\t\t\treturn map.name === mapName\n\t\t\t})\n\t\t) {\n\t\t\treturn\n\t\t}\n\t\tconst hadVotedBefore = !!this.mapVotes[playerId]\n\t\tthis.mapVotes[playerId] = mapName\n\t\tthis.updateMapVotingForPlayer(playerId)\n\t\tthis.updateMapCountsForEveryone()\n\t\tif (!hadVotedBefore) {\n\t\t\tapi.openShop(playerId, true)\n\t\t}\n\t}\n\n\tonPlayerJoin(playerId: PlayerId) {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.updateMapVotingForPlayer(playerId)\n\t\tsetTimeout(\n\t\t\t() => {\n\t\t\t\tapi.openShop(playerId, false, MAP_VOTING_CATEGORY)\n\t\t\t},\n\t\t\t100,\n\t\t\tplayerId,\n\t\t)\n\t}\n\n\tonPlayerLeave(playerId: PlayerId) {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tdelete this.mapVotes[playerId]\n\t\tthis.updateMapCountsForEveryone()\n\t}\n\n\tprivate updateMapCountsForEveryone() {\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tconst votes = Object.values(this.mapVotes).filter((v) => {\n\t\t\t\treturn v === map.name\n\t\t\t}).length\n\t\t\tapi.updateShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\tbuyButtonText: `Votes: ${votes}`,\n\t\t\t})\n\t\t}\n\t}\n\tprivate updateMapVotingForPlayer(playerId: PlayerId) {\n\t\tapi.configureShopCategoryForPlayer(playerId, MAP_VOTING_CATEGORY, {\n\t\t\tredDot: !this.mapVotes[playerId],\n\t\t})\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.updateShopItemForPlayer(playerId, MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n\t\t\t\tcanBuy: this.mapVotes[playerId] !== map.name,\n\t\t\t\tisSelected: this.mapVotes[playerId] === map.name,\n\t\t\t})\n\t\t}\n\t}\n\n\tendMapVoting() {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn\n\t\t}\n\t\tthis.mapVotingActive = false\n\t\tfor (const map of this.possibleMapOptions) {\n\t\t\tapi.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`)\n\t\t}\n\t\tthis.possibleMapOptions = []\n\t\tthis.mapVotes = {}\n\t}\n\n\tchooseMap(): MapInfo {\n\t\tif (!this.mapVotingActive) {\n\t\t\treturn null\n\t\t}\n\t\tconst votedPlayers = Object.keys(this.mapVotes)\n\t\tif (votedPlayers.length === 0) {\n\t\t\treturn getRandomItem(this.possibleMapOptions)\n\t\t}\n\n\t\tconst randomPlayer = getRandomItem(votedPlayers)\n\t\tconst choice = this.mapVotes[randomPlayer]\n\t\treturn this.maps.find((map) => {\n\t\t\treturn map.name === choice\n\t\t})\n\t}\n}\n',
          "SessionBasedGame.ts": 'import { BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions, MapSource } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { BlockName, CustomTextStyling, PlayerId, Pos } from "@bloxd"\nimport { style, getDimensions, getLowHigh, displayMs, getSourceRect } from "./helpers"\nimport { forceLoadChunk, setInterval, setTimeout, shuffleArray, getRandomItem } from "@plugins/helpers"\nimport { MapVoter } from "./MapVoter"\n\nexport class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> {\n\tgamePhase: "beforeGame" | "inGame" | "gameFinished" = "beforeGame"\n\tprivate startingRound = false\n\tprivate players: Record<PlayerId, Player> = {}\n\tmap: MapInfo | null = null\n\tprivate gameStartTime: number = 0\n\tprivate startGameAt: number = Infinity\n\tprivate endGameAt: number = Infinity\n\tprivate mapVoter: MapVoter<TeamInfo, MapInfo>\n\t/** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n\tprivate mapLoadGeneration = 0\n\n\tmessageColours = {\n\t\terror: "#ff0000",\n\t\tsuccess: "#00ff00",\n\t\tinfo: "#ffffff",\n\t}\n\n\tprivate get playersForFullLobby() {\n\t\treturn this.gameOptions.teams.reduce((a, b) => {\n\t\t\treturn a + b.maxPlayers\n\t\t}, 0)\n\t}\n\n\tprivate get playerCount() {\n\t\treturn Object.keys(this.players).length\n\t}\n\n\tconstructor(readonly gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>) {\n\t\tthis.mapVoter = new MapVoter(this.gameOptions.maps, this.players)\n\t\tthis.resetGame(false)\n\t\tsetInterval(() => {\n\t\t\tthis.sendRightInfoText()\n\t\t}, 1000)\n\t}\n\n\t/**\n\t * Gets the player object for a given player ID.\n\t * @param playerId The player ID to get the player for\n\t */\n\tgetPlayer(playerId: PlayerId) {\n\t\treturn this.players[playerId]\n\t}\n\n\t/**\n\t * Gets all the players in the game, including spectators.\n\t * @returns An iterator of all the players in the game.\n\t */\n\t*getPlayers(): Generator<Player> {\n\t\tfor (const playerId in this.players) {\n\t\t\tyield this.players[playerId]\n\t\t}\n\t}\n\n\tgetStartingInText(): string | CustomTextStyling {\n\t\tif (this.gamePhase !== "beforeGame") {\n\t\t\treturn []\n\t\t}\n\t\tconst timeLeft = this.startGameAt - api.now()\n\t\tif (timeLeft < 0) {\n\t\t\treturn []\n\t\t}\n\t\treturn [\n\t\t\t...style({ translationKey: "sessionBasedGame:startingIn" }, this.messageColours.info),\n\t\t\t" ",\n\t\t\t...style(`${displayMs(timeLeft)}`, timeLeft < 10_000 ? this.messageColours.success : this.messageColours.info),\n\t\t]\n\t}\n\t/**\n\t * Gives all players coloured armour based on their team name. Spectators will get black armour.\n\t * If their team name is not a valid colour, they will be skipped.\n\t */\n\tgiveColouredArmourToEveryone() {\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tconst prefix = player.team ? player.team.name : "Black"\n\t\t\ttry {\n\t\t\t\tapi.setItemSlot(playerId, 46, `${prefix} Wood Helmet`)\n\t\t\t\tapi.setItemSlot(playerId, 47, `${prefix} Wood Chestplate`)\n\t\t\t\tapi.setItemSlot(playerId, 48, `${prefix} Wood Gauntlets`)\n\t\t\t\tapi.setItemSlot(playerId, 49, `${prefix} Wood Leggings`)\n\t\t\t\tapi.setItemSlot(playerId, 50, `${prefix} Wood Boots`)\n\t\t\t} catch (e) {\n\t\t\t\tapi.log(`Error giving coloured armour to player ${playerId}: ${e}`)\n\t\t\t}\n\t\t}\n\t}\n\n\tonPlayerJoin(playerId: PlayerId) {\n\t\tthis.players[playerId] = new this.gameOptions.playerConstructor(playerId, this)\n\t\tthis.mapVoter.onPlayerJoin(playerId)\n\t\tthis.updateTimeTillStart()\n\t}\n\n\tonPlayerLeave(playerId: PlayerId) {\n\t\tif (!this.players[playerId]) {\n\t\t\treturn\n\t\t}\n\t\tif (this.gamePhase === "beforeGame") {\n\t\t\tconst requestedTeam = this.players[playerId].requestedTeam\n\t\t\tif (requestedTeam) {\n\t\t\t\tthis.placeTeamPad(requestedTeam.name, false)\n\t\t\t}\n\t\t}\n\t\tdelete this.players[playerId]\n\t\tthis.checkWin()\n\t\tthis.mapVoter.onPlayerLeave(playerId)\n\t}\n\n\tonPlayerDie(playerId: PlayerId) {\n\t\tthis.checkWin()\n\t}\n\n\tcheckWin() {\n\t\tif (this.gamePhase !== "inGame") {\n\t\t\treturn\n\t\t}\n\t\tconst teamsAlive = this.getTeamsAlive()\n\t\tif (teamsAlive.length === 1) {\n\t\t\tthis.makeTeamWin(teamsAlive[0])\n\t\t}\n\t}\n\n\tonPlayerChat(playerId: PlayerId, message: string) {\n\t\treturn this.players[playerId].onMessage()\n\t}\n\n\tonPlayerBoughtShopItem(playerId: PlayerId, categoryKey: string, itemKey: string) {\n\t\tthis.mapVoter.onMapVote(playerId, categoryKey, itemKey)\n\t}\n\n\t/**\n\t * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n\t * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n\t */\n\tonPlayerDamagingMob(playerId: PlayerId): "preventDamage" | undefined {\n\t\tif (this.gamePhase !== "beforeGame" && this.players[playerId]?.isSpectating) {\n\t\t\treturn "preventDamage"\n\t\t}\n\t\treturn undefined\n\t}\n\n\ttick() {\n\t\tthis.checkGameTransition()\n\t}\n\n\tprivate getTeamsAlive() {\n\t\tconst teamsAlive: TeamInfo[] = []\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.team && !teamsAlive.includes(player.team)) {\n\t\t\t\tteamsAlive.push(player.team)\n\t\t\t}\n\t\t}\n\t\treturn teamsAlive\n\t}\n\n\tprivate updateTimeTillStart() {\n\t\tif (this.gamePhase === "beforeGame" && this.playerCount >= this.playersForFullLobby) {\n\t\t\tthis.setStartGame(this.gameOptions.fullLobbyStartInSecs)\n\t\t}\n\t}\n\n\tprivate setStartGame(startInSecs: number) {\n\t\tconst newStartAt = api.now() + startInSecs * 1000\n\t\tthis.startGameAt = Math.min(this.startGameAt, newStartAt)\n\t\tapi.broadcastMessage(style(`Starting in ${startInSecs}s...`, this.messageColours.info))\n\t}\n\n\tprivate checkGameTransition() {\n\t\tif (this.gamePhase === "beforeGame") {\n\t\t\tconst timeLeft = this.startGameAt - api.now()\n\t\t\tif (timeLeft < 0) {\n\t\t\t\tif (this.playerCount < 2) {\n\t\t\t\t\tapi.broadcastMessage(style("Not enough players to start game", this.messageColours.error))\n\t\t\t\t\tthis.startGameAt = Infinity\n\t\t\t\t\tthis.setStartGame(this.gameOptions.emptyLobbyStartInSecs)\n\t\t\t\t} else {\n\t\t\t\t\tthis.startGame()\n\t\t\t\t}\n\t\t\t\treturn\n\t\t\t} else if (timeLeft < 5_000) {\n\t\t\t\tconst secsLeft = Math.ceil(timeLeft / 1000)\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", style(`Game starts in ${secsLeft} seconds`, this.messageColours.info))\n\t\t\t\t}\n\t\t\t} else {\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", [])\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t\tif (this.gamePhase === "gameFinished") {\n\t\t\tconst timeLeft = this.endGameAt - api.now()\n\t\t\tif (timeLeft < 0) {\n\t\t\t\tthis.resetGame(true)\n\t\t\t} else if (timeLeft < 5_000) {\n\t\t\t\tconst secsLeft = Math.ceil(timeLeft / 1000)\n\t\t\t\tfor (const playerId in this.players) {\n\t\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", style(`Game ends in ${secsLeft} seconds`, this.messageColours.info))\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate sendRightInfoText() {\n\t\tfor (const playerId in this.players) {\n\t\t\tconst rightInfoText = this.gameOptions.getRightInfoText(this.players[playerId])\n\t\t\tif (rightInfoText) {\n\t\t\t\tapi.setClientOption(playerId, "RightInfoText", rightInfoText)\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate loadMap(source: MapSource) {\n\t\tconst rect = getSourceRect(source)\n\t\tconst mapDimensions = getDimensions(rect)\n\t\tconst { low: mapLow } = getLowHigh(rect)\n\n\t\tconst { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tconst generation = ++this.mapLoadGeneration\n\t\tconst isCurrent = () => {\n\t\t\treturn generation === this.mapLoadGeneration\n\t\t}\n\n\t\tfor (let x = 0; x < mapDimensions.l; x += 32) {\n\t\t\tfor (let y = 0; y < mapDimensions.w; y += 32) {\n\t\t\t\tfor (let z = 0; z < mapDimensions.h; z += 32) {\n\t\t\t\t\tconst mapChunkPos: Pos = [mapLow[0] + x, mapLow[1] + y, mapLow[2] + z]\n\t\t\t\t\tconst playAreaChunkPos: Pos = [playAreaLow[0] + x, playAreaLow[1] + y, playAreaLow[2] + z]\n\n\t\t\t\t\tif (source.schematic !== undefined) {\n\t\t\t\t\t\tapi.setChunkAsSchematic(source.schematic, mapChunkPos, playAreaChunkPos)\n\t\t\t\t\t} else {\n\t\t\t\t\t\tforceLoadChunk(mapChunkPos[0], mapChunkPos[1], mapChunkPos[2], () => {\n\t\t\t\t\t\t\tif (isCurrent()) {\n\t\t\t\t\t\t\t\tapi.copyChunk(mapChunkPos, playAreaChunkPos)\n\t\t\t\t\t\t\t}\n\t\t\t\t\t\t})\n\t\t\t\t\t}\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\n\t\t// Replace the rest of the play area with air\n\t\tconst mapEnd: Pos = [playAreaLow[0] + mapDimensions.l, playAreaLow[1] + mapDimensions.w, playAreaLow[2] + mapDimensions.h]\n\t\tclearPlayAreaOutsideSource(playAreaLow, playAreaHigh, mapEnd, isCurrent)\n\t}\n\n\tprivate startGame() {\n\t\tapi.setMaxPlayers(1, this.playersForFullLobby + this.gameOptions.maxSpectators)\n\n\t\tthis.assignTeams()\n\n\t\tthis.map = null\n\t\tif (this.gameOptions.mapVotingEnabled) {\n\t\t\tthis.map = this.mapVoter.chooseMap()\n\t\t\tthis.mapVoter.endMapVoting()\n\t\t}\n\n\t\tif (!this.map) {\n\t\t\tthis.map = getRandomItem(this.gameOptions.maps)\n\t\t}\n\n\t\t// finally: a throw here leaves the game in beforeGame, and a startingRound stuck true\n\t\t// would fade every player in the lobby it resets to\n\t\tthis.startingRound = true\n\t\ttry {\n\t\t\tfor (const playerId in this.players) {\n\t\t\t\tapi.setClientOption(playerId, "middleTextUpper", [])\n\t\t\t\tif (this.players[playerId].team) {\n\t\t\t\t\tthis.players[playerId].startPlaying()\n\t\t\t\t} else {\n\t\t\t\t\tthis.players[playerId].startSpectating()\n\t\t\t\t}\n\t\t\t}\n\n\t\t\tthis.loadMap(this.map.source)\n\n\t\t\tthis.gameStartTime = api.now()\n\t\t\tthis.gamePhase = "inGame"\n\t\t} finally {\n\t\t\tthis.startingRound = false\n\t\t}\n\t\tthis.gameOptions.onStart()\n\t}\n\n\t/**\n\t * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n\t * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n\t * along the way need fading too.\n\t */\n\tspectatorsAreFaded(): boolean {\n\t\treturn this.startingRound || this.gamePhase === "inGame"\n\t}\n\n\tprivate assignTeams() {\n\t\tconst teamCounts = Object.fromEntries(\n\t\t\tthis.gameOptions.teams.map((team) => {\n\t\t\t\treturn [team.name, 0]\n\t\t\t}),\n\t\t) as Record<string, number>\n\t\tconst requestedPlayers: PlayerId[] = []\n\t\tconst unrequestedPlayers: PlayerId[] = []\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam) {\n\t\t\t\trequestedPlayers.push(playerId)\n\t\t\t} else {\n\t\t\t\tunrequestedPlayers.push(playerId)\n\t\t\t}\n\t\t}\n\t\tshuffleArray(unrequestedPlayers)\n\t\tconst playerIds = [...requestedPlayers, ...unrequestedPlayers]\n\t\tfor (const playerId of playerIds) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam) {\n\t\t\t\tplayer.team = player.requestedTeam\n\t\t\t\tteamCounts[player.requestedTeam.name]++\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tlet smallestTeamPlayers = Infinity\n\t\t\tlet smallestTeam: TeamInfo | null = null\n\t\t\tfor (const team of this.gameOptions.teams) {\n\t\t\t\tconst numOnTeam = teamCounts[team.name]\n\t\t\t\tif (numOnTeam < smallestTeamPlayers && numOnTeam < team.maxPlayers) {\n\t\t\t\t\tsmallestTeamPlayers = numOnTeam\n\t\t\t\t\tsmallestTeam = team\n\t\t\t\t}\n\t\t\t}\n\t\t\tif (smallestTeam === null) {\n\t\t\t\tcontinue\n\t\t\t}\n\t\t\tthis.players[playerId].team = smallestTeam\n\t\t\tteamCounts[smallestTeam.name]++\n\t\t}\n\t}\n\n\t/**\n\t * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n\t * Automatically called when there is only one team left.\n\t * @param winningTeam - The team object that won the game.\n\t */\n\tmakeTeamWin(winningTeam: TeamInfo | null) {\n\t\tif (this.gamePhase !== "inGame") {\n\t\t\treturn\n\t\t}\n\t\tthis.gamePhase = "gameFinished"\n\t\tthis.gameOptions.onFinish(winningTeam)\n\t\tthis.endGameAt = api.now() + this.gameOptions.gameResetInSecs * 1000\n\t}\n\n\tprivate resetGame(restart: boolean) {\n\t\tthis.gamePhase = "beforeGame"\n\t\tthis.startGameAt = Infinity\n\t\tthis.endGameAt = Infinity\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tplayer.startSpectating()\n\t\t\tplayer.requestedTeam = null\n\t\t\tif (restart) {\n\t\t\t\tapi.killLifeform(playerId)\n\t\t\t}\n\t\t}\n\t\tapi.setMaxPlayers(this.playersForFullLobby, this.playersForFullLobby + this.gameOptions.maxSpectators)\n\t\tthis.loadMap(this.gameOptions.lobby.source)\n\t\tif (this.gameOptions.lobby.teamPads) {\n\t\t\tthis.placeTeamPads()\n\t\t}\n\t\tthis.setStartGame(this.gameOptions.emptyLobbyStartInSecs)\n\t\tif (this.gameOptions.mapVotingEnabled) {\n\t\t\tthis.mapVoter.createMapVoting()\n\t\t}\n\t}\n\n\tonBlockStandStart(playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) {\n\t\tif (!this.gameOptions.lobby.teamPads) {\n\t\t\treturn\n\t\t}\n\t\tif (this.gamePhase !== "beforeGame") {\n\t\t\treturn\n\t\t}\n\t\tconst player = this.players[playerId]\n\t\tlet team: TeamInfo | null = null\n\t\tconst { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tfor (const teamPadName in this.gameOptions.lobby.teamPads) {\n\t\t\tconst teamPadInfo = this.gameOptions.lobby.teamPads[teamPadName]\n\t\t\tconst { low: rectLow, high: rectHigh } = getLowHigh(teamPadInfo.rect)\n\t\t\trectLow[0] += playAreaLow[0]\n\t\t\trectLow[1] += playAreaLow[1]\n\t\t\trectLow[2] += playAreaLow[2]\n\t\t\trectHigh[0] += playAreaLow[0]\n\t\t\trectHigh[1] += playAreaLow[1]\n\t\t\trectHigh[2] += playAreaLow[2]\n\t\t\tif (api.isInsideRect([x, y, z], rectLow, rectHigh)) {\n\t\t\t\tteam = this.gameOptions.teams.find((team) => {\n\t\t\t\t\treturn team.name === teamPadName\n\t\t\t\t})\n\t\t\t\tbreak\n\t\t\t}\n\t\t}\n\t\tif (!team) {\n\t\t\treturn\n\t\t}\n\n\t\tconst oldTeam = player.requestedTeam\n\t\tif (oldTeam === team) {\n\t\t\treturn\n\t\t}\n\n\t\tlet requestCount = 0\n\t\tfor (const playerId in this.players) {\n\t\t\tconst player = this.players[playerId]\n\t\t\tif (player.requestedTeam === team) {\n\t\t\t\trequestCount++\n\t\t\t}\n\t\t}\n\n\t\tif (player.qTextId) {\n\t\t\tapi.removeFromQueue(player.qTextId)\n\t\t}\n\t\tif (requestCount >= team.maxPlayers) {\n\t\t\tif (player.requestedTeam !== team) {\n\t\t\t\tplayer.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team is full`, this.messageColours.error), 1000)\n\t\t\t}\n\t\t\t// Unneeded, but nice sanity check\n\t\t\tthis.placeTeamPad(team.name, true)\n\t\t\treturn\n\t\t}\n\n\t\tplayer.requestedTeam = team\n\n\t\tplayer.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team selected`, this.messageColours.success), 1000)\n\t\tif (oldTeam !== team) {\n\t\t\tif (oldTeam) {\n\t\t\t\tthis.placeTeamPad(oldTeam.name, false)\n\t\t\t}\n\t\t\tconst isFull = requestCount + 1 >= team.maxPlayers\n\t\t\tthis.placeTeamPad(team.name, isFull)\n\t\t}\n\t}\n\n\tprivate placeTeamPad(teamName: string, full: boolean) {\n\t\tconst { low: playAreaLow } = getLowHigh(this.gameOptions.playAreaRect)\n\t\tconst { rect, emptyBlock, fullBlock } = this.gameOptions.lobby.teamPads[teamName]\n\t\t// Only force load the first chunk - assumes the rest of the chunk is already loaded\n\t\tconst { low: rectLow, high: rectHigh } = getLowHigh(rect)\n\t\tfor (let x = rectLow[0] + playAreaLow[0]; x <= rectHigh[0] + playAreaLow[0]; x += 32) {\n\t\t\tfor (let y = rectLow[1] + playAreaLow[1]; y <= rectHigh[1] + playAreaLow[1]; y += 32) {\n\t\t\t\tfor (let z = rectLow[2] + playAreaLow[2]; z <= rectHigh[2] + playAreaLow[2]; z += 32) {\n\t\t\t\t\tforceLoadChunk(x, y, z, () => {\n\t\t\t\t\t\tconst endX = Math.min(x + 31, rectHigh[0] + playAreaLow[0])\n\t\t\t\t\t\tconst endY = Math.min(y + 31, rectHigh[1] + playAreaLow[1])\n\t\t\t\t\t\tconst endZ = Math.min(z + 31, rectHigh[2] + playAreaLow[2])\n\t\t\t\t\t\tfillBox([x, y, z], [endX, endY, endZ], full ? fullBlock : emptyBlock)\n\t\t\t\t\t})\n\t\t\t\t}\n\t\t\t}\n\t\t}\n\t}\n\n\tprivate placeTeamPads() {\n\t\tfor (const teamName in this.gameOptions.lobby.teamPads) {\n\t\t\tthis.placeTeamPad(teamName, false)\n\t\t}\n\t}\n}\n\n/**\n * Empties the play area outside the pasted source\'s [low, sourceHigh): every chunk of the chunk-aligned [low, high), and the\n * far faces at high, which players may build on too (setCanChangeBlockRect is inclusive). Clears one such chunk block by\n * block and copies it over the rest, as filling every leftover chunk that way could pass World Code\'s init time limit.\n */\nfunction clearPlayAreaOutsideSource(low: Pos, high: Pos, sourceHigh: Pos, isCurrent: () => boolean) {\n\tif (!(low[0] < high[0] && low[1] < high[1] && low[2] < high[2])) {\n\t\treturn\n\t}\n\tfillBox([high[0], low[1], low[2]], [high[0], high[1], high[2]], "Air")\n\tfillBox([low[0], high[1], low[2]], [high[0] - 1, high[1], high[2]], "Air")\n\tfillBox([low[0], low[1], high[2]], [high[0] - 1, high[1] - 1, high[2]], "Air")\n\n\tconst chunks: Pos[] = []\n\tfor (let x = low[0]; x < high[0]; x += 32) {\n\t\tfor (let y = low[1]; y < high[1]; y += 32) {\n\t\t\tfor (let z = low[2]; z < high[2]; z += 32) {\n\t\t\t\tif (x < sourceHigh[0] && y < sourceHigh[1] && z < sourceHigh[2]) {\n\t\t\t\t\tcontinue\n\t\t\t\t}\n\t\t\t\tchunks.push([x, y, z])\n\t\t\t}\n\t\t}\n\t}\n\tif (chunks.length === 0) {\n\t\treturn\n\t}\n\tconst clear = () => {\n\t\tif (!isCurrent()) {\n\t\t\treturn\n\t\t}\n\t\t// copyChunk skips an unloaded source: clear a loaded chunk, or wait for one (copying into an unloaded chunk works)\n\t\tconst emptyChunk = chunks.find((chunk) => {\n\t\t\treturn api.getBlock(chunk[0], chunk[1], chunk[2]) !== "Unloaded"\n\t\t})\n\t\tif (!emptyChunk) {\n\t\t\tsetTimeout(clear, 100)\n\t\t\treturn\n\t\t}\n\t\tfillBox(emptyChunk, [emptyChunk[0] + 31, emptyChunk[1] + 31, emptyChunk[2] + 31], "Air")\n\t\tfor (const chunk of chunks) {\n\t\t\tif (chunk !== emptyChunk) {\n\t\t\t\tapi.copyChunk(emptyChunk, chunk)\n\t\t\t}\n\t\t}\n\t}\n\tclear()\n}\n\nfunction fillBox(pos1: Pos, pos2: Pos, block: BlockName) {\n\t// api.setBlockRect caps at 360 blocks; slice along Z, then Y, then X so each call stays under the cap.\n\tconst maxRectVol = 360\n\tconst {\n\t\tlow: [x1, y1, z1],\n\t\thigh: [x2, y2, z2],\n\t} = getLowHigh([pos1, pos2])\n\tconst zSizeFull = z2 - z1 + 1\n\tconst zStep = Math.min(zSizeFull, maxRectVol)\n\tfor (let z = z1; z <= z2; z += zStep) {\n\t\tconst zEnd = Math.min(z2, z + zStep - 1)\n\t\tconst zSize = zEnd - z + 1\n\t\tconst yStep = Math.max(1, Math.floor(maxRectVol / zSize))\n\t\tfor (let y = y1; y <= y2; y += yStep) {\n\t\t\tconst yEnd = Math.min(y2, y + yStep - 1)\n\t\t\tconst yz = (yEnd - y + 1) * zSize\n\t\t\tconst xStep = Math.max(1, Math.floor(maxRectVol / yz))\n\t\t\tfor (let x = x1; x <= x2; x += xStep) {\n\t\t\t\tconst xEnd = Math.min(x2, x + xStep - 1)\n\t\t\t\tapi.setBlockRect([x, y, z], [xEnd, yEnd, zEnd], block)\n\t\t\t}\n\t\t}\n\t}\n}\n',
          "SessionBasedPlayer.ts": 'import { BaseTeamInfo, BaseMapInfo } from "./types"\nimport { ChatTags, PlayerId, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { style, getLowHigh } from "./helpers"\n\n/** Opacity a spectator renders at. Only other spectators can see them, and themselves in third person. */\nexport const SPECTATOR_OPACITY = 0.5\n\nexport class SessionBasedPlayer<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n\tisSpectating = true\n\tteam: TeamInfo | null = null\n\trequestedTeam: TeamInfo | null = null\n\tqTextId: string | null = null\n\n\tconstructor(\n\t\treadonly playerId: PlayerId,\n\t\treadonly game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>,\n\t) {\n\t\tapi.setPlayerGamemode(this.playerId, "survival")\n\t\tthis.startSpectating()\n\t\tthis.spawn()\n\t}\n\n\tprivate spawn() {\n\t\tconst spawnPosition = this.onRespawnRequest()\n\t\tif (spawnPosition) {\n\t\t\tapi.setPosition(this.playerId, spawnPosition)\n\t\t}\n\t}\n\n\t/**\n\t * Sets the player as playing the game, setting their health, shields, and other settings.\n\t * Automatically called at the start of a game for players assigned to a team.\n\t */\n\tstartPlaying() {\n\t\tthis.isSpectating = false\n\t\tconst maxHealth = api.getClientOption(this.playerId, "maxHealth")\n\t\tapi.setHealth(this.playerId, maxHealth)\n\t\tif (api.getHealth(this.playerId) !== null) {\n\t\t\tapi.setShieldAmount(this.playerId, api.getClientOption(this.playerId, "initialShield"))\n\t\t}\n\t\tapi.setClientOptions(this.playerId, {\n\t\t\tinitialHealth: maxHealth,\n\t\t\tcreative: false,\n\t\t\tcanAltAction: true,\n\t\t\tcanChange: false,\n\t\t\tuseFullInventory: true,\n\t\t\tcantBreakError: "",\n\t\t\tcantBuildError: [{ str: { translationKey: "general:cantBuildHere" } }],\n\t\t\tcanPickUpItems: true,\n\t\t\tautoRespawn: true,\n\t\t\tsecsToRespawn: 5,\n\t\t\trespawnButtonText: "sessionBasedGame:spectate",\n\t\t\tusePlayAgainButton: true,\n\t\t})\n\t\tthis.updateOtherEntitySettings(false)\n\t\tapi.setCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect)\n\n\t\tif (this.team) {\n\t\t\tapi.setTargetedPlayerSettingForEveryone(this.playerId, "killfeedColour", this.team.colour, true)\n\t\t\tapi.setTargetedPlayerSettingForEveryone(this.playerId, "colorInLobbyLeaderboard", this.team.colour, true)\n\t\t}\n\n\t\tthis.spawn()\n\t}\n\n\t/**\n\t * Sets the player as spectating the game, resetting their health, shields, and other settings.\n\t * Automatically called at the start of a game for players not assigned to a team.\n\t * Call this function to turn a player into a spectator (for example, once they die).\n\t */\n\tstartSpectating() {\n\t\tthis.isSpectating = true\n\t\tthis.team = null\n\t\tconst isBeforeGame = this.game.gamePhase === "beforeGame"\n\t\tapi.setClientOptions(this.playerId, {\n\t\t\tcreative: !isBeforeGame,\n\t\t\tuseFullInventory: false,\n\t\t\tcanAltAction: isBeforeGame,\n\t\t\tcanChange: false,\n\t\t\tcantBreakError: [\n\t\t\t\t{ str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } },\n\t\t\t],\n\t\t\tcantBuildError: [\n\t\t\t\t{ str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } },\n\t\t\t],\n\t\t\tcanPickUpItems: true,\n\t\t\tautoRespawn: false,\n\t\t\tsecsToRespawn: 3,\n\t\t\trespawnButtonText: isBeforeGame ? "general:respawn" : "sessionBasedGame:spectate",\n\t\t\tusePlayAgainButton: true,\n\t\t})\n\t\tapi.setEveryoneSettingForPlayer(this.playerId, "canSee", true)\n\t\tthis.updateOtherEntitySettings(true)\n\t\tapi.resetCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect)\n\n\t\tfor (const effect of api.getEffects(this.playerId)) {\n\t\t\tapi.removeEffect(this.playerId, effect)\n\t\t}\n\t\tapi.clearInventory(this.playerId)\n\n\t\tthis.game.checkWin()\n\t}\n\n\tprivate updateOtherEntitySettings(isSpectating: boolean) {\n\t\t// pass in isSpectating in case games set it after calling startPlaying()/startSpectating()\n\t\t// Lobby players all carry isSpectating, so fading there would grey out the whole lobby\n\t\tconst fadeSpectators = this.game.spectatorsAreFaded()\n\t\tfor (const player of this.game.getPlayers()) {\n\t\t\tconst canAttack = !isSpectating && !player.isSpectating && (this.playerId === player.playerId || this.team !== player.team)\n\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "canAttack", canAttack)\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "canAttack", canAttack)\n\n\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "canSee", isSpectating || !player.isSpectating)\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "canSee", player.isSpectating || !isSpectating)\n\n\t\t\t// Our own fade, and the only place it gets cleared again. Also covers the self pair.\n\t\t\tapi.setOtherEntitySetting(player.playerId, this.playerId, "opacity", fadeSpectators && isSpectating ? SPECTATOR_OPACITY : 1)\n\t\t\t// Others are only ever faded in, never cleared, so an opacity a game set for its own\n\t\t\t// effect survives until that player\'s own startPlaying clears it.\n\t\t\tif (player.playerId !== this.playerId && fadeSpectators && player.isSpectating) {\n\t\t\t\tapi.setOtherEntitySetting(this.playerId, player.playerId, "opacity", SPECTATOR_OPACITY)\n\t\t\t}\n\t\t}\n\t}\n\n\tonMessage(): ChatTags {\n\t\tif (this.game.gamePhase === "beforeGame") {\n\t\t\treturn undefined\n\t\t}\n\t\tconst team = this.team\n\t\tif (!team) {\n\t\t\treturn [\n\t\t\t\tstyle("[", this.game.messageColours.info),\n\t\t\t\tstyle({ translationKey: "sessionBasedGame:spectator" }, this.game.messageColours.info),\n\t\t\t\tstyle("]", this.game.messageColours.info),\n\t\t\t]\n\t\t}\n\n\t\treturn [style("[", team.colour), style(team.name, team.colour), style("]", team.colour)]\n\t}\n\n\tonRespawnRequest(): Pos | undefined {\n\t\tlet spawnArea: RecursiveReadonly<{ spawn: Pos; spawnFacing: Pos }> | undefined\n\t\tif (this.team && this.game.map?.teams[this.team.name]) {\n\t\t\tspawnArea = this.game.map.teams[this.team.name]\n\t\t} else if (this.game.gameOptions.lobby) {\n\t\t\tspawnArea = this.game.gameOptions.lobby\n\t\t} else {\n\t\t\treturn undefined\n\t\t}\n\n\t\tconst { spawn, spawnFacing } = spawnArea\n\t\tconst { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect)\n\t\tconst playAreaSpawn: Pos = [playAreaLow[0] + spawn[0] + 0.5, playAreaLow[1] + spawn[1] + 0.5, playAreaLow[2] + spawn[2] + 0.5]\n\t\tapi.setVelocity(this.playerId, 0, 0, 0)\n\t\tapi.setCameraDirection(this.playerId, spawnFacing as Pos)\n\t\treturn playAreaSpawn\n\t}\n\n\t/**\n\t * Gets the position of the player relative to the play area.\n\t * @returns The position of the player relative to the play area.\n\t */\n\tgetPositionInPlayArea(): Pos {\n\t\tconst { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect)\n\t\tconst position = api.getPosition(this.playerId)\n\t\treturn [position[0] - playAreaLow[0], position[1] - playAreaLow[1], position[2] - playAreaLow[2]]\n\t}\n}\n',
          "helpers.ts": 'import { CustomTextStyling, Pos, RecursiveReadonly, TranslatedText } from "@bloxd"\nimport { MapSource, MaybeRecursiveReadonly } from "./types"\n\nexport function style(msg: string | TranslatedText, colour: string): CustomTextStyling {\n\treturn [{ str: msg, style: { colour: colour } }]\n}\n\nexport function roundOutwardsToChunkBoundary(rect: RecursiveReadonly<[Pos, Pos]>): [Pos, Pos] {\n\tconst { low, high } = getLowHigh(rect)\n\treturn [\n\t\t[Math.floor(low[0] / 32) * 32, Math.floor(low[1] / 32) * 32, Math.floor(low[2] / 32) * 32],\n\t\t[Math.ceil(high[0] / 32) * 32, Math.ceil(high[1] / 32) * 32, Math.ceil(high[2] / 32) * 32],\n\t]\n}\n\nexport function getDimensions(rect: MaybeRecursiveReadonly<[Pos, Pos]>): { l: number; w: number; h: number } {\n\tconst [pos1, pos2] = rect\n\treturn {\n\t\tl: Math.abs(pos1[0] - pos2[0]),\n\t\tw: Math.abs(pos1[1] - pos2[1]),\n\t\th: Math.abs(pos1[2] - pos2[2]),\n\t}\n}\n\nexport function getLowHigh(rect: RecursiveReadonly<[Pos, Pos]>): { low: Pos; high: Pos } {\n\tconst [pos1, pos2] = rect\n\treturn {\n\t\tlow: [Math.min(pos1[0], pos2[0]), Math.min(pos1[1], pos2[1]), Math.min(pos1[2], pos2[2])],\n\t\thigh: [Math.max(pos1[0], pos2[0]), Math.max(pos1[1], pos2[1]), Math.max(pos1[2], pos2[2])],\n\t}\n}\n\nexport function getSourceRect(source: MapSource): [Pos, Pos] {\n\tif (source.schematic !== undefined) {\n\t\treturn roundOutwardsToChunkBoundary([[0, 0, 0], api.getSchematicDimensions(source.schematic)])\n\t}\n\treturn roundOutwardsToChunkBoundary(source.rect)\n}\n\nexport function preloadRect(rect: MaybeRecursiveReadonly<[Pos, Pos]>) {\n\t// Preloads the chunks in the rectangle to ensure they\'re loaded when the game starts\n\tconst { low: mapLow, high: mapHigh } = getLowHigh(rect)\n\tfor (let x = mapLow[0]; x < mapHigh[0]; x += 32) {\n\t\tfor (let y = mapLow[1]; y < mapHigh[1]; y += 32) {\n\t\t\tfor (let z = mapLow[2]; z < mapHigh[2]; z += 32) {\n\t\t\t\tapi.getBlock(x, y, z)\n\t\t\t}\n\t\t}\n\t}\n}\n\nfunction numToTwoDigStr(n: number) {\n\treturn (n < 10 ? "0" : "") + n\n}\n\n/**\n * Display ms in format mm:ss, or hh:mm:ss if hours > 0\n * ss is rounded up (i.e. if ms > 0 then ss always 01 or more)\n */\nexport function displayMs(ms: number): string {\n\tconst totalS = Math.ceil(ms / 1000) // Round up to nearest second\n\tconst hours = Math.floor(totalS / 3600)\n\tconst min = Math.floor((totalS % 3600) / 60)\n\tconst sec = Math.floor(totalS % 60)\n\tif (hours > 0) {\n\t\treturn `${hours}:${numToTwoDigStr(min)}:${numToTwoDigStr(sec)}`\n\t}\n\treturn `${min}:${numToTwoDigStr(sec)}`\n}\n',
          "index.ts": 'import { ChatTags, CustomTextStyling, EntityId, PlayerId, Pos, TranslatedText, RecursiveReadonly, BlockName } from "@bloxd"\nimport { BaseTeamInfo, BaseMapInfo, MapSource, SessionBasedGameSetupOptions } from "./types"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\nimport { SessionBasedGame } from "./SessionBasedGame"\nimport { roundOutwardsToChunkBoundary, getDimensions, preloadRect, style, getSourceRect } from "./helpers"\n\nlet game: SessionBasedGame<any, any, SessionBasedPlayer<any, any>> | null = null\n\nonPlayerJoin = (playerId: PlayerId) => {\n\tgame?.onPlayerJoin(playerId)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tgame?.onPlayerLeave(playerId)\n}\n\ntick = () => {\n\tgame?.tick()\n}\n\nonPlayerChat = (playerId: PlayerId, message: string) => {\n\treturn game?.onPlayerChat(playerId, message)\n}\n\nonMobKilledPlayer = (mobId: EntityId, playerId: PlayerId) => {\n\tgame?.onPlayerDie(playerId)\n}\n\nonPlayerKilledOtherPlayer = (killerId: PlayerId, victimId: PlayerId) => {\n\tgame?.onPlayerDie(victimId)\n}\n\nonRespawnRequest = (playerId: PlayerId) => {\n\treturn game?.getPlayer(playerId)?.onRespawnRequest()\n}\n\nonPlayerDamagingMob = (playerId: PlayerId) => {\n\treturn game?.onPlayerDamagingMob(playerId)\n}\n\nonPlayerBoughtShopItem = (playerId: PlayerId, categoryKey: string, itemKey: string) => {\n\tgame?.onPlayerBoughtShopItem(playerId, categoryKey, itemKey)\n}\n\nonBlockStandStart = (playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName) => {\n\tgame?.onBlockStandStart(playerId, x, y, z, blockName)\n}\n\n/**\n * Create a new SessionBasedGame.\n * @param opts - The options for the game.\n * @param opts.teams - The teams for the game. This should include the team name, max players for this team, and hex colour.\n * @param opts.maps - The maps for the game. This should include the map name, source rectangle or schematic path, and the spawn positions for each team.\n * @param opts.lobby - The lobby area. This should include the source rectangle or schematic path, spawn info, and team pads for team choosing.\n * @param opts.playAreaRect - The play area rectangle. These will be rounded outwards to the nearest chunk boundary\n * @param opts.maxSpectators - The maximum number of spectators allowed in the game.\n * @param opts.emptyLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby isn\'t full yet.\n * @param opts.fullLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby is full.\n * @param opts.gameResetInSecs - The number of seconds to wait before resetting the game after the game finishes.\n * @param opts.mapVotingEnabled - Whether to enable map voting.\n * @param opts.onStart - The function to call when the game starts.\n * @param opts.onFinish - The function to call when the game finishes.\n * @param opts.getRightInfoText - The function to call to get the RightInfoText for the game.\n * @param opts.playerConstructor - The constructor for the player class. This should be a class that extends SessionBasedPlayer\n * @returns The game instance\n */\nexport function createGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>>(\n\topts: SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>,\n): SessionBasedGame<TeamInfo, MapInfo, Player> {\n\tif (game) {\n\t\tthrow new Error("Game already setup")\n\t}\n\tif (opts.maps.length === 0) {\n\t\tthrow new Error("No maps provided")\n\t}\n\tif (opts.teams.length < 2) {\n\t\tthrow new Error(`At least 2 teams are required (got ${opts.teams.length})`)\n\t}\n\tfor (const team of opts.teams) {\n\t\tif (team.maxPlayers < 1) {\n\t\t\tthrow new Error(`Team ${team.name} max players must be at least 1`)\n\t\t}\n\t}\n\topts.playAreaRect = roundOutwardsToChunkBoundary(opts.playAreaRect)\n\tconst playAreaDimensions = getDimensions(opts.playAreaRect)\n\tpreloadRect(opts.playAreaRect)\n\n\tconst newMaps = []\n\tfor (const map of opts.maps) {\n\t\tconst newMap: MapInfo = {\n\t\t\t...map,\n\t\t\tsource: map.source.schematic !== undefined ? map.source : { ...map.source, rect: roundOutwardsToChunkBoundary(map.source.rect) },\n\t\t}\n\t\tconst mapDimensions = getDimensions(getSourceRect(newMap.source))\n\t\tif (mapDimensions.l > playAreaDimensions.l || mapDimensions.w > playAreaDimensions.w || mapDimensions.h > playAreaDimensions.h) {\n\t\t\tthrow new Error(`Map ${map.name} is too large for play area`)\n\t\t}\n\n\t\t// preload the map chunks\n\t\tif (newMap.source.schematic === undefined) {\n\t\t\tpreloadRect(newMap.source.rect)\n\t\t}\n\t\tnewMaps.push(newMap)\n\t}\n\topts.maps = newMaps\n\n\topts.lobby = {\n\t\t...opts.lobby,\n\t\tsource:\n\t\t\topts.lobby.source.schematic !== undefined\n\t\t\t\t? opts.lobby.source\n\t\t\t\t: ({ ...opts.lobby.source, rect: roundOutwardsToChunkBoundary(opts.lobby.source.rect) } as MapSource),\n\t}\n\tconst lobbyDimensions = getDimensions(getSourceRect(opts.lobby.source))\n\tif (lobbyDimensions.l > playAreaDimensions.l || lobbyDimensions.w > playAreaDimensions.w || lobbyDimensions.h > playAreaDimensions.h) {\n\t\tthrow new Error(`Lobby is too large for play area`)\n\t}\n\tif (opts.lobby.source.schematic === undefined) {\n\t\tpreloadRect(opts.lobby.source.rect)\n\t}\n\n\tconst newGame = new SessionBasedGame<TeamInfo, MapInfo, Player>({\n\t\t...defaultSessionBasedGameSetupOptions,\n\t\t...opts,\n\t} as Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>)\n\tgame = newGame\n\treturn newGame\n}\n\nconst defaultSessionBasedGameSetupOptions: Required<\n\tOmit<\n\t\tSessionBasedGameSetupOptions<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>, SessionBasedPlayer<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>>>,\n\t\t"teams" | "maps" | "playAreaRect" | "lobby"\n\t>\n> = {\n\tmaxSpectators: 10,\n\temptyLobbyStartInSecs: 60,\n\tfullLobbyStartInSecs: 10,\n\tgameResetInSecs: 10,\n\tmapVotingEnabled: false,\n\tonStart: () => {\n\t\tapi.broadcastMessage(style("Game started", game?.messageColours.success))\n\t},\n\tonFinish: (winningTeam: BaseTeamInfo) => {\n\t\tapi.broadcastMessage(style(`${winningTeam.name} won the game`, winningTeam.colour))\n\t},\n\tgetRightInfoText: (player: SessionBasedPlayer<BaseTeamInfo, BaseMapInfo<BaseTeamInfo>>) => {\n\t\treturn game?.getStartingInText()\n\t},\n\tplayerConstructor: SessionBasedPlayer,\n}\n\nexport { SessionBasedGame, SessionBasedPlayer, BaseTeamInfo, BaseMapInfo, SessionBasedGameSetupOptions }\n\nexport type { MapSource } from "./types"\n',
          "types.ts": 'import { BlockName, CustomTextStyling, Pos, RecursiveReadonly } from "@bloxd"\nimport { SessionBasedPlayer } from "./SessionBasedPlayer"\n\nexport type BaseTeamInfo = RecursiveReadonly<{\n\tname: string\n\tmaxPlayers: number\n\tcolour: string\n}>\n\n/** A world rectangle (rounded outwards to chunk boundaries), or a project schematic path. */\nexport type MapSource = RecursiveReadonly<{ rect: [Pos, Pos]; schematic?: never } | { schematic: string; rect?: never }>\n\nexport type BaseMapInfo<TeamInfo extends BaseTeamInfo> = RecursiveReadonly<{\n\t/** The name of the map */\n\tname: string\n\t/** The icon of the map - used in the Map Voting Shop UI */\n\ticon: string\n\tsource: MapSource\n}> & {\n\t// Kept out of the RecursiveReadonly above and made readonly explicitly: TypeScript can\'t index a\n\t// Record keyed by a still-generic type (TeamInfo["name"]) once RecursiveReadonly\'s recursive\n\t// conditional type has wrapped it.\n\treadonly teams: Record<\n\t\tTeamInfo["name"],\n\t\tRecursiveReadonly<{\n\t\t\tspawn: Pos // offset from the lowest corner of the map (after rounding outwards)\n\t\t\tspawnFacing: Pos\n\t\t}>\n\t>\n}\n\ntype Constructor<T> = new (...args: any[]) => T\n\nexport type TeamPadInfo = RecursiveReadonly<{\n\trect: [Pos, Pos]\n\temptyBlock: BlockName\n\tfullBlock: BlockName\n}>\n\nexport type SessionBasedGameSetupOptions<\n\tTeamInfo extends BaseTeamInfo,\n\tMapInfo extends BaseMapInfo<TeamInfo>,\n\tPlayer extends SessionBasedPlayer<TeamInfo, MapInfo>,\n> = {\n\tteams: readonly TeamInfo[]\n\tmaps: readonly MapInfo[]\n\t/** Lobby area information */\n\tlobby: RecursiveReadonly<{\n\t\tsource: MapSource\n\t\tspawn: Pos\n\t\tspawnFacing: Pos\n\t}> & {\n\t\t// Kept out of the RecursiveReadonly above: TeamPadInfo is already recursively readonly on its\n\t\t// own, and re-wrapping a Record keyed by a still-generic type (TeamInfo["name"]) breaks indexing.\n\t\t/** Block coordinates representing the start and the end of the team pads. Offset from the lowest corner of the map (after rounding outwards). If not provided, team choosing will be disabled. */\n\t\tteamPads?: Record<TeamInfo["name"], TeamPadInfo>\n\t}\n\t/** Block coordinates representing the start and the end of the play area. These will be rounded outwards to the nearest chunk boundary */\n\tplayAreaRect: readonly [Pos, Pos]\n\t/** Maximum number of spectators allowed in the game */\n\tmaxSpectators?: number\n\t/** The number of seconds to wait before resetting the game after the game finishes */\n\temptyLobbyStartInSecs?: number\n\t/** The number of seconds to wait before starting the game when the lobby is full */\n\tfullLobbyStartInSecs?: number\n\t/** The number of seconds to wait before resetting the game after the game finishes */\n\tgameResetInSecs?: number\n\t/** Enable Map Voting - If enabled, players will be able to vote for the next map to play. */\n\tmapVotingEnabled?: boolean\n\t/** Function to call when the game starts */\n\tonStart?: () => void\n\t/** Function to call when the game finishes */\n\tonFinish?: (winningTeam: TeamInfo) => void\n\t/** Function to get the RightInfoText for a player */\n\tgetRightInfoText?: (player: SessionBasedPlayer<TeamInfo, MapInfo>) => string | CustomTextStyling | null\n\t/** The constructor for the player class. This should be a class that extends SessionBasedPlayer */\n\tplayerConstructor?: Constructor<Player>\n}\n\nexport type MaybeRecursiveReadonly<T> = RecursiveReadonly<T> | T\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\nvar __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  SessionBasedGame: () => SessionBasedGame2,\n  SessionBasedPlayer: () => SessionBasedPlayer,\n  createGame: () => createGame\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:helpers.ts\nfunction style(msg, colour) {\n  return [{ str: msg, style: { colour } }];\n}\nfunction roundOutwardsToChunkBoundary(rect) {\n  const { low, high } = getLowHigh(rect);\n  return [\n    [Math.floor(low[0] / 32) * 32, Math.floor(low[1] / 32) * 32, Math.floor(low[2] / 32) * 32],\n    [Math.ceil(high[0] / 32) * 32, Math.ceil(high[1] / 32) * 32, Math.ceil(high[2] / 32) * 32]\n  ];\n}\nfunction getDimensions(rect) {\n  const [pos1, pos2] = rect;\n  return {\n    l: Math.abs(pos1[0] - pos2[0]),\n    w: Math.abs(pos1[1] - pos2[1]),\n    h: Math.abs(pos1[2] - pos2[2])\n  };\n}\nfunction getLowHigh(rect) {\n  const [pos1, pos2] = rect;\n  return {\n    low: [Math.min(pos1[0], pos2[0]), Math.min(pos1[1], pos2[1]), Math.min(pos1[2], pos2[2])],\n    high: [Math.max(pos1[0], pos2[0]), Math.max(pos1[1], pos2[1]), Math.max(pos1[2], pos2[2])]\n  };\n}\nfunction getSourceRect(source) {\n  if (source.schematic !== void 0) {\n    return roundOutwardsToChunkBoundary([[0, 0, 0], api.getSchematicDimensions(source.schematic)]);\n  }\n  return roundOutwardsToChunkBoundary(source.rect);\n}\nfunction preloadRect(rect) {\n  const { low: mapLow, high: mapHigh } = getLowHigh(rect);\n  for (let x = mapLow[0]; x < mapHigh[0]; x += 32) {\n    for (let y = mapLow[1]; y < mapHigh[1]; y += 32) {\n      for (let z = mapLow[2]; z < mapHigh[2]; z += 32) {\n        api.getBlock(x, y, z);\n      }\n    }\n  }\n}\nfunction numToTwoDigStr(n) {\n  return (n < 10 ? "0" : "") + n;\n}\nfunction displayMs(ms) {\n  const totalS = Math.ceil(ms / 1e3);\n  const hours = Math.floor(totalS / 3600);\n  const min = Math.floor(totalS % 3600 / 60);\n  const sec = Math.floor(totalS % 60);\n  if (hours > 0) {\n    return `${hours}:${numToTwoDigStr(min)}:${numToTwoDigStr(sec)}`;\n  }\n  return `${min}:${numToTwoDigStr(sec)}`;\n}\n\n// world-code-plugin:SessionBasedPlayer.ts\nvar SPECTATOR_OPACITY = 0.5;\nvar SessionBasedPlayer = class {\n  constructor(playerId, game2) {\n    __publicField(this, "playerId", playerId);\n    __publicField(this, "game", game2);\n    __publicField(this, "isSpectating", true);\n    __publicField(this, "team", null);\n    __publicField(this, "requestedTeam", null);\n    __publicField(this, "qTextId", null);\n    api.setPlayerGamemode(this.playerId, "survival");\n    this.startSpectating();\n    this.spawn();\n  }\n  spawn() {\n    const spawnPosition = this.onRespawnRequest();\n    if (spawnPosition) {\n      api.setPosition(this.playerId, spawnPosition);\n    }\n  }\n  /**\n   * Sets the player as playing the game, setting their health, shields, and other settings.\n   * Automatically called at the start of a game for players assigned to a team.\n   */\n  startPlaying() {\n    this.isSpectating = false;\n    const maxHealth = api.getClientOption(this.playerId, "maxHealth");\n    api.setHealth(this.playerId, maxHealth);\n    if (api.getHealth(this.playerId) !== null) {\n      api.setShieldAmount(this.playerId, api.getClientOption(this.playerId, "initialShield"));\n    }\n    api.setClientOptions(this.playerId, {\n      initialHealth: maxHealth,\n      creative: false,\n      canAltAction: true,\n      canChange: false,\n      useFullInventory: true,\n      cantBreakError: "",\n      cantBuildError: [{ str: { translationKey: "general:cantBuildHere" } }],\n      canPickUpItems: true,\n      autoRespawn: true,\n      secsToRespawn: 5,\n      respawnButtonText: "sessionBasedGame:spectate",\n      usePlayAgainButton: true\n    });\n    this.updateOtherEntitySettings(false);\n    api.setCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect);\n    if (this.team) {\n      api.setTargetedPlayerSettingForEveryone(this.playerId, "killfeedColour", this.team.colour, true);\n      api.setTargetedPlayerSettingForEveryone(this.playerId, "colorInLobbyLeaderboard", this.team.colour, true);\n    }\n    this.spawn();\n  }\n  /**\n   * Sets the player as spectating the game, resetting their health, shields, and other settings.\n   * Automatically called at the start of a game for players not assigned to a team.\n   * Call this function to turn a player into a spectator (for example, once they die).\n   */\n  startSpectating() {\n    this.isSpectating = true;\n    this.team = null;\n    const isBeforeGame = this.game.gamePhase === "beforeGame";\n    api.setClientOptions(this.playerId, {\n      creative: !isBeforeGame,\n      useFullInventory: false,\n      canAltAction: isBeforeGame,\n      canChange: false,\n      cantBreakError: [\n        { str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } }\n      ],\n      cantBuildError: [\n        { str: { translationKey: "sessionBasedGame:cantChangeBlocksWhileSpectating" }, style: { colour: this.game.messageColours.error } }\n      ],\n      canPickUpItems: true,\n      autoRespawn: false,\n      secsToRespawn: 3,\n      respawnButtonText: isBeforeGame ? "general:respawn" : "sessionBasedGame:spectate",\n      usePlayAgainButton: true\n    });\n    api.setEveryoneSettingForPlayer(this.playerId, "canSee", true);\n    this.updateOtherEntitySettings(true);\n    api.resetCanChangeBlockRect(this.playerId, ...this.game.gameOptions.playAreaRect);\n    for (const effect of api.getEffects(this.playerId)) {\n      api.removeEffect(this.playerId, effect);\n    }\n    api.clearInventory(this.playerId);\n    this.game.checkWin();\n  }\n  updateOtherEntitySettings(isSpectating) {\n    const fadeSpectators = this.game.spectatorsAreFaded();\n    for (const player of this.game.getPlayers()) {\n      const canAttack = !isSpectating && !player.isSpectating && (this.playerId === player.playerId || this.team !== player.team);\n      api.setOtherEntitySetting(this.playerId, player.playerId, "canAttack", canAttack);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "canAttack", canAttack);\n      api.setOtherEntitySetting(this.playerId, player.playerId, "canSee", isSpectating || !player.isSpectating);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "canSee", player.isSpectating || !isSpectating);\n      api.setOtherEntitySetting(player.playerId, this.playerId, "opacity", fadeSpectators && isSpectating ? SPECTATOR_OPACITY : 1);\n      if (player.playerId !== this.playerId && fadeSpectators && player.isSpectating) {\n        api.setOtherEntitySetting(this.playerId, player.playerId, "opacity", SPECTATOR_OPACITY);\n      }\n    }\n  }\n  onMessage() {\n    if (this.game.gamePhase === "beforeGame") {\n      return void 0;\n    }\n    const team = this.team;\n    if (!team) {\n      return [\n        style("[", this.game.messageColours.info),\n        style({ translationKey: "sessionBasedGame:spectator" }, this.game.messageColours.info),\n        style("]", this.game.messageColours.info)\n      ];\n    }\n    return [style("[", team.colour), style(team.name, team.colour), style("]", team.colour)];\n  }\n  onRespawnRequest() {\n    let spawnArea;\n    if (this.team && this.game.map?.teams[this.team.name]) {\n      spawnArea = this.game.map.teams[this.team.name];\n    } else if (this.game.gameOptions.lobby) {\n      spawnArea = this.game.gameOptions.lobby;\n    } else {\n      return void 0;\n    }\n    const { spawn, spawnFacing } = spawnArea;\n    const { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect);\n    const playAreaSpawn = [playAreaLow[0] + spawn[0] + 0.5, playAreaLow[1] + spawn[1] + 0.5, playAreaLow[2] + spawn[2] + 0.5];\n    api.setVelocity(this.playerId, 0, 0, 0);\n    api.setCameraDirection(this.playerId, spawnFacing);\n    return playAreaSpawn;\n  }\n  /**\n   * Gets the position of the player relative to the play area.\n   * @returns The position of the player relative to the play area.\n   */\n  getPositionInPlayArea() {\n    const { low: playAreaLow } = getLowHigh(this.game.gameOptions.playAreaRect);\n    const position = api.getPosition(this.playerId);\n    return [position[0] - playAreaLow[0], position[1] - playAreaLow[1], position[2] - playAreaLow[2]];\n  }\n};\n\n// world-code-plugin:MapVoter.ts\nvar import_helpers2 = require("@plugins/helpers");\nvar MAP_VOTING_CATEGORY = "__SBG_MAP_VOTING__";\nvar MAP_VOTING_ITEM_PREFIX = "__SBG_MAP_";\nvar MAP_OPTION_COUNT = 4;\nvar MapVoter = class {\n  constructor(maps, players) {\n    __publicField(this, "maps", maps);\n    __publicField(this, "players", players);\n    __publicField(this, "possibleMapOptions", []);\n    __publicField(this, "mapVotes", {});\n    __publicField(this, "mapVotingActive", false);\n  }\n  createMapVoting() {\n    if (this.mapVotingActive) {\n      return;\n    }\n    this.mapVotingActive = true;\n    api.configureShopCategory(MAP_VOTING_CATEGORY, {\n      customTitle: "Map Voting",\n      sortPriority: 0.5\n    });\n    for (const map of this.possibleMapOptions) {\n      api.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`);\n    }\n    const possibleOptions = this.maps.slice();\n    (0, import_helpers2.shuffleArray)(possibleOptions);\n    this.possibleMapOptions = possibleOptions.slice(0, MAP_OPTION_COUNT);\n    for (const map of this.possibleMapOptions) {\n      api.createShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        image: map.icon,\n        customTitle: map.name,\n        canBuy: true,\n        buyButtonText: "Votes: 0"\n      });\n    }\n    (0, import_helpers2.setTimeout)(() => {\n      for (const playerId in this.players) {\n        api.openShop(playerId, false, MAP_VOTING_CATEGORY);\n      }\n    }, 100);\n  }\n  onMapVote(playerId, categoryKey, shopItemKey) {\n    if (categoryKey !== MAP_VOTING_CATEGORY) {\n      return;\n    }\n    if (!this.mapVotingActive) {\n      return;\n    }\n    if (!shopItemKey.startsWith(MAP_VOTING_ITEM_PREFIX)) {\n      return;\n    }\n    const mapName = shopItemKey.replace(MAP_VOTING_ITEM_PREFIX, "");\n    if (!this.possibleMapOptions.some((map) => {\n      return map.name === mapName;\n    })) {\n      return;\n    }\n    const hadVotedBefore = !!this.mapVotes[playerId];\n    this.mapVotes[playerId] = mapName;\n    this.updateMapVotingForPlayer(playerId);\n    this.updateMapCountsForEveryone();\n    if (!hadVotedBefore) {\n      api.openShop(playerId, true);\n    }\n  }\n  onPlayerJoin(playerId) {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    this.updateMapVotingForPlayer(playerId);\n    (0, import_helpers2.setTimeout)(\n      () => {\n        api.openShop(playerId, false, MAP_VOTING_CATEGORY);\n      },\n      100,\n      playerId\n    );\n  }\n  onPlayerLeave(playerId) {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    delete this.mapVotes[playerId];\n    this.updateMapCountsForEveryone();\n  }\n  updateMapCountsForEveryone() {\n    for (const map of this.possibleMapOptions) {\n      const votes = Object.values(this.mapVotes).filter((v) => {\n        return v === map.name;\n      }).length;\n      api.updateShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        buyButtonText: `Votes: ${votes}`\n      });\n    }\n  }\n  updateMapVotingForPlayer(playerId) {\n    api.configureShopCategoryForPlayer(playerId, MAP_VOTING_CATEGORY, {\n      redDot: !this.mapVotes[playerId]\n    });\n    for (const map of this.possibleMapOptions) {\n      api.updateShopItemForPlayer(playerId, MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`, {\n        canBuy: this.mapVotes[playerId] !== map.name,\n        isSelected: this.mapVotes[playerId] === map.name\n      });\n    }\n  }\n  endMapVoting() {\n    if (!this.mapVotingActive) {\n      return;\n    }\n    this.mapVotingActive = false;\n    for (const map of this.possibleMapOptions) {\n      api.deleteShopItem(MAP_VOTING_CATEGORY, `${MAP_VOTING_ITEM_PREFIX}${map.name}`);\n    }\n    this.possibleMapOptions = [];\n    this.mapVotes = {};\n  }\n  chooseMap() {\n    if (!this.mapVotingActive) {\n      return null;\n    }\n    const votedPlayers = Object.keys(this.mapVotes);\n    if (votedPlayers.length === 0) {\n      return (0, import_helpers2.getRandomItem)(this.possibleMapOptions);\n    }\n    const randomPlayer = (0, import_helpers2.getRandomItem)(votedPlayers);\n    const choice = this.mapVotes[randomPlayer];\n    return this.maps.find((map) => {\n      return map.name === choice;\n    });\n  }\n};\n\n// world-code-plugin:SessionBasedGame.ts\nvar import_helpers4 = require("@plugins/helpers");\nvar SessionBasedGame2 = class {\n  constructor(gameOptions) {\n    __publicField(this, "gameOptions", gameOptions);\n    __publicField(this, "gamePhase", "beforeGame");\n    __publicField(this, "startingRound", false);\n    __publicField(this, "players", {});\n    __publicField(this, "map", null);\n    __publicField(this, "gameStartTime", 0);\n    __publicField(this, "startGameAt", Infinity);\n    __publicField(this, "endGameAt", Infinity);\n    __publicField(this, "mapVoter");\n    /** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n    __publicField(this, "mapLoadGeneration", 0);\n    __publicField(this, "messageColours", {\n      error: "#ff0000",\n      success: "#00ff00",\n      info: "#ffffff"\n    });\n    this.mapVoter = new MapVoter(this.gameOptions.maps, this.players);\n    this.resetGame(false);\n    (0, import_helpers4.setInterval)(() => {\n      this.sendRightInfoText();\n    }, 1e3);\n  }\n  get playersForFullLobby() {\n    return this.gameOptions.teams.reduce((a, b) => {\n      return a + b.maxPlayers;\n    }, 0);\n  }\n  get playerCount() {\n    return Object.keys(this.players).length;\n  }\n  /**\n   * Gets the player object for a given player ID.\n   * @param playerId The player ID to get the player for\n   */\n  getPlayer(playerId) {\n    return this.players[playerId];\n  }\n  /**\n   * Gets all the players in the game, including spectators.\n   * @returns An iterator of all the players in the game.\n   */\n  *getPlayers() {\n    for (const playerId in this.players) {\n      yield this.players[playerId];\n    }\n  }\n  getStartingInText() {\n    if (this.gamePhase !== "beforeGame") {\n      return [];\n    }\n    const timeLeft = this.startGameAt - api.now();\n    if (timeLeft < 0) {\n      return [];\n    }\n    return [\n      ...style({ translationKey: "sessionBasedGame:startingIn" }, this.messageColours.info),\n      " ",\n      ...style(`${displayMs(timeLeft)}`, timeLeft < 1e4 ? this.messageColours.success : this.messageColours.info)\n    ];\n  }\n  /**\n   * Gives all players coloured armour based on their team name. Spectators will get black armour.\n   * If their team name is not a valid colour, they will be skipped.\n   */\n  giveColouredArmourToEveryone() {\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      const prefix = player.team ? player.team.name : "Black";\n      try {\n        api.setItemSlot(playerId, 46, `${prefix} Wood Helmet`);\n        api.setItemSlot(playerId, 47, `${prefix} Wood Chestplate`);\n        api.setItemSlot(playerId, 48, `${prefix} Wood Gauntlets`);\n        api.setItemSlot(playerId, 49, `${prefix} Wood Leggings`);\n        api.setItemSlot(playerId, 50, `${prefix} Wood Boots`);\n      } catch (e) {\n        api.log(`Error giving coloured armour to player ${playerId}: ${e}`);\n      }\n    }\n  }\n  onPlayerJoin(playerId) {\n    this.players[playerId] = new this.gameOptions.playerConstructor(playerId, this);\n    this.mapVoter.onPlayerJoin(playerId);\n    this.updateTimeTillStart();\n  }\n  onPlayerLeave(playerId) {\n    if (!this.players[playerId]) {\n      return;\n    }\n    if (this.gamePhase === "beforeGame") {\n      const requestedTeam = this.players[playerId].requestedTeam;\n      if (requestedTeam) {\n        this.placeTeamPad(requestedTeam.name, false);\n      }\n    }\n    delete this.players[playerId];\n    this.checkWin();\n    this.mapVoter.onPlayerLeave(playerId);\n  }\n  onPlayerDie(playerId) {\n    this.checkWin();\n  }\n  checkWin() {\n    if (this.gamePhase !== "inGame") {\n      return;\n    }\n    const teamsAlive = this.getTeamsAlive();\n    if (teamsAlive.length === 1) {\n      this.makeTeamWin(teamsAlive[0]);\n    }\n  }\n  onPlayerChat(playerId, message) {\n    return this.players[playerId].onMessage();\n  }\n  onPlayerBoughtShopItem(playerId, categoryKey, itemKey) {\n    this.mapVoter.onMapVote(playerId, categoryKey, itemKey);\n  }\n  /**\n   * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n   * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n   */\n  onPlayerDamagingMob(playerId) {\n    if (this.gamePhase !== "beforeGame" && this.players[playerId]?.isSpectating) {\n      return "preventDamage";\n    }\n    return void 0;\n  }\n  tick() {\n    this.checkGameTransition();\n  }\n  getTeamsAlive() {\n    const teamsAlive = [];\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      if (player.team && !teamsAlive.includes(player.team)) {\n        teamsAlive.push(player.team);\n      }\n    }\n    return teamsAlive;\n  }\n  updateTimeTillStart() {\n    if (this.gamePhase === "beforeGame" && this.playerCount >= this.playersForFullLobby) {\n      this.setStartGame(this.gameOptions.fullLobbyStartInSecs);\n    }\n  }\n  setStartGame(startInSecs) {\n    const newStartAt = api.now() + startInSecs * 1e3;\n    this.startGameAt = Math.min(this.startGameAt, newStartAt);\n    api.broadcastMessage(style(`Starting in ${startInSecs}s...`, this.messageColours.info));\n  }\n  checkGameTransition() {\n    if (this.gamePhase === "beforeGame") {\n      const timeLeft = this.startGameAt - api.now();\n      if (timeLeft < 0) {\n        if (this.playerCount < 2) {\n          api.broadcastMessage(style("Not enough players to start game", this.messageColours.error));\n          this.startGameAt = Infinity;\n          this.setStartGame(this.gameOptions.emptyLobbyStartInSecs);\n        } else {\n          this.startGame();\n        }\n        return;\n      } else if (timeLeft < 5e3) {\n        const secsLeft = Math.ceil(timeLeft / 1e3);\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", style(`Game starts in ${secsLeft} seconds`, this.messageColours.info));\n        }\n      } else {\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", []);\n        }\n      }\n    }\n    if (this.gamePhase === "gameFinished") {\n      const timeLeft = this.endGameAt - api.now();\n      if (timeLeft < 0) {\n        this.resetGame(true);\n      } else if (timeLeft < 5e3) {\n        const secsLeft = Math.ceil(timeLeft / 1e3);\n        for (const playerId in this.players) {\n          api.setClientOption(playerId, "middleTextUpper", style(`Game ends in ${secsLeft} seconds`, this.messageColours.info));\n        }\n      }\n    }\n  }\n  sendRightInfoText() {\n    for (const playerId in this.players) {\n      const rightInfoText = this.gameOptions.getRightInfoText(this.players[playerId]);\n      if (rightInfoText) {\n        api.setClientOption(playerId, "RightInfoText", rightInfoText);\n      }\n    }\n  }\n  loadMap(source) {\n    const rect = getSourceRect(source);\n    const mapDimensions = getDimensions(rect);\n    const { low: mapLow } = getLowHigh(rect);\n    const { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect);\n    const generation = ++this.mapLoadGeneration;\n    const isCurrent = () => {\n      return generation === this.mapLoadGeneration;\n    };\n    for (let x = 0; x < mapDimensions.l; x += 32) {\n      for (let y = 0; y < mapDimensions.w; y += 32) {\n        for (let z = 0; z < mapDimensions.h; z += 32) {\n          const mapChunkPos = [mapLow[0] + x, mapLow[1] + y, mapLow[2] + z];\n          const playAreaChunkPos = [playAreaLow[0] + x, playAreaLow[1] + y, playAreaLow[2] + z];\n          if (source.schematic !== void 0) {\n            api.setChunkAsSchematic(source.schematic, mapChunkPos, playAreaChunkPos);\n          } else {\n            (0, import_helpers4.forceLoadChunk)(mapChunkPos[0], mapChunkPos[1], mapChunkPos[2], () => {\n              if (isCurrent()) {\n                api.copyChunk(mapChunkPos, playAreaChunkPos);\n              }\n            });\n          }\n        }\n      }\n    }\n    const mapEnd = [playAreaLow[0] + mapDimensions.l, playAreaLow[1] + mapDimensions.w, playAreaLow[2] + mapDimensions.h];\n    clearPlayAreaOutsideSource(playAreaLow, playAreaHigh, mapEnd, isCurrent);\n  }\n  startGame() {\n    api.setMaxPlayers(1, this.playersForFullLobby + this.gameOptions.maxSpectators);\n    this.assignTeams();\n    this.map = null;\n    if (this.gameOptions.mapVotingEnabled) {\n      this.map = this.mapVoter.chooseMap();\n      this.mapVoter.endMapVoting();\n    }\n    if (!this.map) {\n      this.map = (0, import_helpers4.getRandomItem)(this.gameOptions.maps);\n    }\n    this.startingRound = true;\n    try {\n      for (const playerId in this.players) {\n        api.setClientOption(playerId, "middleTextUpper", []);\n        if (this.players[playerId].team) {\n          this.players[playerId].startPlaying();\n        } else {\n          this.players[playerId].startSpectating();\n        }\n      }\n      this.loadMap(this.map.source);\n      this.gameStartTime = api.now();\n      this.gamePhase = "inGame";\n    } finally {\n      this.startingRound = false;\n    }\n    this.gameOptions.onStart();\n  }\n  /**\n   * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n   * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n   * along the way need fading too.\n   */\n  spectatorsAreFaded() {\n    return this.startingRound || this.gamePhase === "inGame";\n  }\n  assignTeams() {\n    const teamCounts = Object.fromEntries(\n      this.gameOptions.teams.map((team) => {\n        return [team.name, 0];\n      })\n    );\n    const requestedPlayers = [];\n    const unrequestedPlayers = [];\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      if (player.requestedTeam) {\n        requestedPlayers.push(playerId);\n      } else {\n        unrequestedPlayers.push(playerId);\n      }\n    }\n    (0, import_helpers4.shuffleArray)(unrequestedPlayers);\n    const playerIds = [...requestedPlayers, ...unrequestedPlayers];\n    for (const playerId of playerIds) {\n      const player = this.players[playerId];\n      if (player.requestedTeam) {\n        player.team = player.requestedTeam;\n        teamCounts[player.requestedTeam.name]++;\n        continue;\n      }\n      let smallestTeamPlayers = Infinity;\n      let smallestTeam = null;\n      for (const team of this.gameOptions.teams) {\n        const numOnTeam = teamCounts[team.name];\n        if (numOnTeam < smallestTeamPlayers && numOnTeam < team.maxPlayers) {\n          smallestTeamPlayers = numOnTeam;\n          smallestTeam = team;\n        }\n      }\n      if (smallestTeam === null) {\n        continue;\n      }\n      this.players[playerId].team = smallestTeam;\n      teamCounts[smallestTeam.name]++;\n    }\n  }\n  /**\n   * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n   * Automatically called when there is only one team left.\n   * @param winningTeam - The team object that won the game.\n   */\n  makeTeamWin(winningTeam) {\n    if (this.gamePhase !== "inGame") {\n      return;\n    }\n    this.gamePhase = "gameFinished";\n    this.gameOptions.onFinish(winningTeam);\n    this.endGameAt = api.now() + this.gameOptions.gameResetInSecs * 1e3;\n  }\n  resetGame(restart) {\n    this.gamePhase = "beforeGame";\n    this.startGameAt = Infinity;\n    this.endGameAt = Infinity;\n    for (const playerId in this.players) {\n      const player = this.players[playerId];\n      player.startSpectating();\n      player.requestedTeam = null;\n      if (restart) {\n        api.killLifeform(playerId);\n      }\n    }\n    api.setMaxPlayers(this.playersForFullLobby, this.playersForFullLobby + this.gameOptions.maxSpectators);\n    this.loadMap(this.gameOptions.lobby.source);\n    if (this.gameOptions.lobby.teamPads) {\n      this.placeTeamPads();\n    }\n    this.setStartGame(this.gameOptions.emptyLobbyStartInSecs);\n    if (this.gameOptions.mapVotingEnabled) {\n      this.mapVoter.createMapVoting();\n    }\n  }\n  onBlockStandStart(playerId, x, y, z, blockName) {\n    if (!this.gameOptions.lobby.teamPads) {\n      return;\n    }\n    if (this.gamePhase !== "beforeGame") {\n      return;\n    }\n    const player = this.players[playerId];\n    let team = null;\n    const { low: playAreaLow, high: playAreaHigh } = getLowHigh(this.gameOptions.playAreaRect);\n    for (const teamPadName in this.gameOptions.lobby.teamPads) {\n      const teamPadInfo = this.gameOptions.lobby.teamPads[teamPadName];\n      const { low: rectLow, high: rectHigh } = getLowHigh(teamPadInfo.rect);\n      rectLow[0] += playAreaLow[0];\n      rectLow[1] += playAreaLow[1];\n      rectLow[2] += playAreaLow[2];\n      rectHigh[0] += playAreaLow[0];\n      rectHigh[1] += playAreaLow[1];\n      rectHigh[2] += playAreaLow[2];\n      if (api.isInsideRect([x, y, z], rectLow, rectHigh)) {\n        team = this.gameOptions.teams.find((team2) => {\n          return team2.name === teamPadName;\n        });\n        break;\n      }\n    }\n    if (!team) {\n      return;\n    }\n    const oldTeam = player.requestedTeam;\n    if (oldTeam === team) {\n      return;\n    }\n    let requestCount = 0;\n    for (const playerId2 in this.players) {\n      const player2 = this.players[playerId2];\n      if (player2.requestedTeam === team) {\n        requestCount++;\n      }\n    }\n    if (player.qTextId) {\n      api.removeFromQueue(player.qTextId);\n    }\n    if (requestCount >= team.maxPlayers) {\n      if (player.requestedTeam !== team) {\n        player.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team is full`, this.messageColours.error), 1e3);\n      }\n      this.placeTeamPad(team.name, true);\n      return;\n    }\n    player.requestedTeam = team;\n    player.qTextId = api.queueMiddleTextLower(playerId, style(`${team.name} team selected`, this.messageColours.success), 1e3);\n    if (oldTeam !== team) {\n      if (oldTeam) {\n        this.placeTeamPad(oldTeam.name, false);\n      }\n      const isFull = requestCount + 1 >= team.maxPlayers;\n      this.placeTeamPad(team.name, isFull);\n    }\n  }\n  placeTeamPad(teamName, full) {\n    const { low: playAreaLow } = getLowHigh(this.gameOptions.playAreaRect);\n    const { rect, emptyBlock, fullBlock } = this.gameOptions.lobby.teamPads[teamName];\n    const { low: rectLow, high: rectHigh } = getLowHigh(rect);\n    for (let x = rectLow[0] + playAreaLow[0]; x <= rectHigh[0] + playAreaLow[0]; x += 32) {\n      for (let y = rectLow[1] + playAreaLow[1]; y <= rectHigh[1] + playAreaLow[1]; y += 32) {\n        for (let z = rectLow[2] + playAreaLow[2]; z <= rectHigh[2] + playAreaLow[2]; z += 32) {\n          (0, import_helpers4.forceLoadChunk)(x, y, z, () => {\n            const endX = Math.min(x + 31, rectHigh[0] + playAreaLow[0]);\n            const endY = Math.min(y + 31, rectHigh[1] + playAreaLow[1]);\n            const endZ = Math.min(z + 31, rectHigh[2] + playAreaLow[2]);\n            fillBox([x, y, z], [endX, endY, endZ], full ? fullBlock : emptyBlock);\n          });\n        }\n      }\n    }\n  }\n  placeTeamPads() {\n    for (const teamName in this.gameOptions.lobby.teamPads) {\n      this.placeTeamPad(teamName, false);\n    }\n  }\n};\nfunction clearPlayAreaOutsideSource(low, high, sourceHigh, isCurrent) {\n  if (!(low[0] < high[0] && low[1] < high[1] && low[2] < high[2])) {\n    return;\n  }\n  fillBox([high[0], low[1], low[2]], [high[0], high[1], high[2]], "Air");\n  fillBox([low[0], high[1], low[2]], [high[0] - 1, high[1], high[2]], "Air");\n  fillBox([low[0], low[1], high[2]], [high[0] - 1, high[1] - 1, high[2]], "Air");\n  const chunks = [];\n  for (let x = low[0]; x < high[0]; x += 32) {\n    for (let y = low[1]; y < high[1]; y += 32) {\n      for (let z = low[2]; z < high[2]; z += 32) {\n        if (x < sourceHigh[0] && y < sourceHigh[1] && z < sourceHigh[2]) {\n          continue;\n        }\n        chunks.push([x, y, z]);\n      }\n    }\n  }\n  if (chunks.length === 0) {\n    return;\n  }\n  const clear = () => {\n    if (!isCurrent()) {\n      return;\n    }\n    const emptyChunk = chunks.find((chunk) => {\n      return api.getBlock(chunk[0], chunk[1], chunk[2]) !== "Unloaded";\n    });\n    if (!emptyChunk) {\n      (0, import_helpers4.setTimeout)(clear, 100);\n      return;\n    }\n    fillBox(emptyChunk, [emptyChunk[0] + 31, emptyChunk[1] + 31, emptyChunk[2] + 31], "Air");\n    for (const chunk of chunks) {\n      if (chunk !== emptyChunk) {\n        api.copyChunk(emptyChunk, chunk);\n      }\n    }\n  };\n  clear();\n}\nfunction fillBox(pos1, pos2, block) {\n  const maxRectVol = 360;\n  const {\n    low: [x1, y1, z1],\n    high: [x2, y2, z2]\n  } = getLowHigh([pos1, pos2]);\n  const zSizeFull = z2 - z1 + 1;\n  const zStep = Math.min(zSizeFull, maxRectVol);\n  for (let z = z1; z <= z2; z += zStep) {\n    const zEnd = Math.min(z2, z + zStep - 1);\n    const zSize = zEnd - z + 1;\n    const yStep = Math.max(1, Math.floor(maxRectVol / zSize));\n    for (let y = y1; y <= y2; y += yStep) {\n      const yEnd = Math.min(y2, y + yStep - 1);\n      const yz = (yEnd - y + 1) * zSize;\n      const xStep = Math.max(1, Math.floor(maxRectVol / yz));\n      for (let x = x1; x <= x2; x += xStep) {\n        const xEnd = Math.min(x2, x + xStep - 1);\n        api.setBlockRect([x, y, z], [xEnd, yEnd, zEnd], block);\n      }\n    }\n  }\n}\n\n// world-code-plugin:index.ts\nvar game = null;\nonPlayerJoin = (playerId) => {\n  game?.onPlayerJoin(playerId);\n};\nonPlayerLeave = (playerId) => {\n  game?.onPlayerLeave(playerId);\n};\ntick = () => {\n  game?.tick();\n};\nonPlayerChat = (playerId, message) => {\n  return game?.onPlayerChat(playerId, message);\n};\nonMobKilledPlayer = (mobId, playerId) => {\n  game?.onPlayerDie(playerId);\n};\nonPlayerKilledOtherPlayer = (killerId, victimId) => {\n  game?.onPlayerDie(victimId);\n};\nonRespawnRequest = (playerId) => {\n  return game?.getPlayer(playerId)?.onRespawnRequest();\n};\nonPlayerDamagingMob = (playerId) => {\n  return game?.onPlayerDamagingMob(playerId);\n};\nonPlayerBoughtShopItem = (playerId, categoryKey, itemKey) => {\n  game?.onPlayerBoughtShopItem(playerId, categoryKey, itemKey);\n};\nonBlockStandStart = (playerId, x, y, z, blockName) => {\n  game?.onBlockStandStart(playerId, x, y, z, blockName);\n};\nfunction createGame(opts) {\n  if (game) {\n    throw new Error("Game already setup");\n  }\n  if (opts.maps.length === 0) {\n    throw new Error("No maps provided");\n  }\n  if (opts.teams.length < 2) {\n    throw new Error(`At least 2 teams are required (got ${opts.teams.length})`);\n  }\n  for (const team of opts.teams) {\n    if (team.maxPlayers < 1) {\n      throw new Error(`Team ${team.name} max players must be at least 1`);\n    }\n  }\n  opts.playAreaRect = roundOutwardsToChunkBoundary(opts.playAreaRect);\n  const playAreaDimensions = getDimensions(opts.playAreaRect);\n  preloadRect(opts.playAreaRect);\n  const newMaps = [];\n  for (const map of opts.maps) {\n    const newMap = {\n      ...map,\n      source: map.source.schematic !== void 0 ? map.source : { ...map.source, rect: roundOutwardsToChunkBoundary(map.source.rect) }\n    };\n    const mapDimensions = getDimensions(getSourceRect(newMap.source));\n    if (mapDimensions.l > playAreaDimensions.l || mapDimensions.w > playAreaDimensions.w || mapDimensions.h > playAreaDimensions.h) {\n      throw new Error(`Map ${map.name} is too large for play area`);\n    }\n    if (newMap.source.schematic === void 0) {\n      preloadRect(newMap.source.rect);\n    }\n    newMaps.push(newMap);\n  }\n  opts.maps = newMaps;\n  opts.lobby = {\n    ...opts.lobby,\n    source: opts.lobby.source.schematic !== void 0 ? opts.lobby.source : { ...opts.lobby.source, rect: roundOutwardsToChunkBoundary(opts.lobby.source.rect) }\n  };\n  const lobbyDimensions = getDimensions(getSourceRect(opts.lobby.source));\n  if (lobbyDimensions.l > playAreaDimensions.l || lobbyDimensions.w > playAreaDimensions.w || lobbyDimensions.h > playAreaDimensions.h) {\n    throw new Error(`Lobby is too large for play area`);\n  }\n  if (opts.lobby.source.schematic === void 0) {\n    preloadRect(opts.lobby.source.rect);\n  }\n  const newGame = new SessionBasedGame2({\n    ...defaultSessionBasedGameSetupOptions,\n    ...opts\n  });\n  game = newGame;\n  return newGame;\n}\nvar defaultSessionBasedGameSetupOptions = {\n  maxSpectators: 10,\n  emptyLobbyStartInSecs: 60,\n  fullLobbyStartInSecs: 10,\n  gameResetInSecs: 10,\n  mapVotingEnabled: false,\n  onStart: () => {\n    api.broadcastMessage(style("Game started", game?.messageColours.success));\n  },\n  onFinish: (winningTeam) => {\n    api.broadcastMessage(style(`${winningTeam.name} won the game`, winningTeam.colour));\n  },\n  getRightInfoText: (player) => {\n    return game?.getStartingInText();\n  },\n  playerConstructor: SessionBasedPlayer\n};\n',
        types: 'import * as _bloxd from \'@bloxd\';\nimport { PlayerId, CustomTextStyling, BlockName, ChatTags, Pos, RecursiveReadonly } from \'@bloxd\';\n\ndeclare class SessionBasedGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> {\n    readonly gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>;\n    gamePhase: "beforeGame" | "inGame" | "gameFinished";\n    private startingRound;\n    private players;\n    map: MapInfo | null;\n    private gameStartTime;\n    private startGameAt;\n    private endGameAt;\n    private mapVoter;\n    /** Bumped by each loadMap, so a paste or clear still waiting on a chunk to load can\'t overwrite the next map */\n    private mapLoadGeneration;\n    messageColours: {\n        error: string;\n        success: string;\n        info: string;\n    };\n    private get playersForFullLobby();\n    private get playerCount();\n    constructor(gameOptions: Required<SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>>);\n    /**\n     * Gets the player object for a given player ID.\n     * @param playerId The player ID to get the player for\n     */\n    getPlayer(playerId: PlayerId): Player;\n    /**\n     * Gets all the players in the game, including spectators.\n     * @returns An iterator of all the players in the game.\n     */\n    getPlayers(): Generator<Player>;\n    getStartingInText(): string | CustomTextStyling;\n    /**\n     * Gives all players coloured armour based on their team name. Spectators will get black armour.\n     * If their team name is not a valid colour, they will be skipped.\n     */\n    giveColouredArmourToEveryone(): void;\n    onPlayerJoin(playerId: PlayerId): void;\n    onPlayerLeave(playerId: PlayerId): void;\n    onPlayerDie(playerId: PlayerId): void;\n    checkWin(): void;\n    onPlayerChat(playerId: PlayerId, message: string): _bloxd.ChatTags;\n    onPlayerBoughtShopItem(playerId: PlayerId, categoryKey: string, itemKey: string): void;\n    /**\n     * A match\'s spectators may not hit mobs: each new mob turns every player\'s canAttack on for it, so the spectator\'s own\n     * canAttack settings can\'t stop them. Lobby players, who also carry isSpectating, still may.\n     */\n    onPlayerDamagingMob(playerId: PlayerId): "preventDamage" | undefined;\n    tick(): void;\n    private getTeamsAlive;\n    private updateTimeTillStart;\n    private setStartGame;\n    private checkGameTransition;\n    private sendRightInfoText;\n    private loadMap;\n    private startGame;\n    /**\n     * Whether spectators should render faded. gamePhase can\'t be read directly: it only flips to\n     * "inGame" once startGame() has started every player, and the sit-out spectators it makes\n     * along the way need fading too.\n     */\n    spectatorsAreFaded(): boolean;\n    private assignTeams;\n    /**\n     * Manually sets a team to win the game. Will begin the game reset timer to restart the game.#\n     * Automatically called when there is only one team left.\n     * @param winningTeam - The team object that won the game.\n     */\n    makeTeamWin(winningTeam: TeamInfo | null): void;\n    private resetGame;\n    onBlockStandStart(playerId: PlayerId, x: number, y: number, z: number, blockName: BlockName): void;\n    private placeTeamPad;\n    private placeTeamPads;\n}\n\ndeclare class SessionBasedPlayer<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>> {\n    readonly playerId: PlayerId;\n    readonly game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>;\n    isSpectating: boolean;\n    team: TeamInfo | null;\n    requestedTeam: TeamInfo | null;\n    qTextId: string | null;\n    constructor(playerId: PlayerId, game: SessionBasedGame<TeamInfo, MapInfo, SessionBasedPlayer<TeamInfo, MapInfo>>);\n    private spawn;\n    /**\n     * Sets the player as playing the game, setting their health, shields, and other settings.\n     * Automatically called at the start of a game for players assigned to a team.\n     */\n    startPlaying(): void;\n    /**\n     * Sets the player as spectating the game, resetting their health, shields, and other settings.\n     * Automatically called at the start of a game for players not assigned to a team.\n     * Call this function to turn a player into a spectator (for example, once they die).\n     */\n    startSpectating(): void;\n    private updateOtherEntitySettings;\n    onMessage(): ChatTags;\n    onRespawnRequest(): Pos | undefined;\n    /**\n     * Gets the position of the player relative to the play area.\n     * @returns The position of the player relative to the play area.\n     */\n    getPositionInPlayArea(): Pos;\n}\n\ntype BaseTeamInfo = RecursiveReadonly<{\n    name: string;\n    maxPlayers: number;\n    colour: string;\n}>;\n/** A world rectangle (rounded outwards to chunk boundaries), or a project schematic path. */\ntype MapSource = RecursiveReadonly<{\n    rect: [Pos, Pos];\n    schematic?: never;\n} | {\n    schematic: string;\n    rect?: never;\n}>;\ntype BaseMapInfo<TeamInfo extends BaseTeamInfo> = RecursiveReadonly<{\n    /** The name of the map */\n    name: string;\n    /** The icon of the map - used in the Map Voting Shop UI */\n    icon: string;\n    source: MapSource;\n}> & {\n    readonly teams: Record<TeamInfo["name"], RecursiveReadonly<{\n        spawn: Pos;\n        spawnFacing: Pos;\n    }>>;\n};\ntype Constructor<T> = new (...args: any[]) => T;\ntype TeamPadInfo = RecursiveReadonly<{\n    rect: [Pos, Pos];\n    emptyBlock: BlockName;\n    fullBlock: BlockName;\n}>;\ntype SessionBasedGameSetupOptions<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>> = {\n    teams: readonly TeamInfo[];\n    maps: readonly MapInfo[];\n    /** Lobby area information */\n    lobby: RecursiveReadonly<{\n        source: MapSource;\n        spawn: Pos;\n        spawnFacing: Pos;\n    }> & {\n        /** Block coordinates representing the start and the end of the team pads. Offset from the lowest corner of the map (after rounding outwards). If not provided, team choosing will be disabled. */\n        teamPads?: Record<TeamInfo["name"], TeamPadInfo>;\n    };\n    /** Block coordinates representing the start and the end of the play area. These will be rounded outwards to the nearest chunk boundary */\n    playAreaRect: readonly [Pos, Pos];\n    /** Maximum number of spectators allowed in the game */\n    maxSpectators?: number;\n    /** The number of seconds to wait before resetting the game after the game finishes */\n    emptyLobbyStartInSecs?: number;\n    /** The number of seconds to wait before starting the game when the lobby is full */\n    fullLobbyStartInSecs?: number;\n    /** The number of seconds to wait before resetting the game after the game finishes */\n    gameResetInSecs?: number;\n    /** Enable Map Voting - If enabled, players will be able to vote for the next map to play. */\n    mapVotingEnabled?: boolean;\n    /** Function to call when the game starts */\n    onStart?: () => void;\n    /** Function to call when the game finishes */\n    onFinish?: (winningTeam: TeamInfo) => void;\n    /** Function to get the RightInfoText for a player */\n    getRightInfoText?: (player: SessionBasedPlayer<TeamInfo, MapInfo>) => string | CustomTextStyling | null;\n    /** The constructor for the player class. This should be a class that extends SessionBasedPlayer */\n    playerConstructor?: Constructor<Player>;\n};\n\n/**\n * Create a new SessionBasedGame.\n * @param opts - The options for the game.\n * @param opts.teams - The teams for the game. This should include the team name, max players for this team, and hex colour.\n * @param opts.maps - The maps for the game. This should include the map name, source rectangle or schematic path, and the spawn positions for each team.\n * @param opts.lobby - The lobby area. This should include the source rectangle or schematic path, spawn info, and team pads for team choosing.\n * @param opts.playAreaRect - The play area rectangle. These will be rounded outwards to the nearest chunk boundary\n * @param opts.maxSpectators - The maximum number of spectators allowed in the game.\n * @param opts.emptyLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby isn\'t full yet.\n * @param opts.fullLobbyStartInSecs - The number of seconds to wait for the game to start when the lobby is full.\n * @param opts.gameResetInSecs - The number of seconds to wait before resetting the game after the game finishes.\n * @param opts.mapVotingEnabled - Whether to enable map voting.\n * @param opts.onStart - The function to call when the game starts.\n * @param opts.onFinish - The function to call when the game finishes.\n * @param opts.getRightInfoText - The function to call to get the RightInfoText for the game.\n * @param opts.playerConstructor - The constructor for the player class. This should be a class that extends SessionBasedPlayer\n * @returns The game instance\n */\ndeclare function createGame<TeamInfo extends BaseTeamInfo, MapInfo extends BaseMapInfo<TeamInfo>, Player extends SessionBasedPlayer<TeamInfo, MapInfo>>(opts: SessionBasedGameSetupOptions<TeamInfo, MapInfo, Player>): SessionBasedGame<TeamInfo, MapInfo, Player>;\n\nexport { SessionBasedGame, SessionBasedPlayer, createGame };\nexport type { BaseMapInfo, BaseTeamInfo, MapSource, SessionBasedGameSetupOptions };\n'
      },
      HU = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: EU.files,
          dependencies: EU.dependencies,
          bundledSource: EU.bundledSource,
          types: EU.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: cU.files,
          dependencies: cU.dependencies,
          bundledSource: cU.bundledSource,
          types: cU.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: XU.files,
          dependencies: XU.dependencies,
          bundledSource: XU.bundledSource,
          types: XU.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: dU.files,
          dependencies: dU.dependencies,
          bundledSource: dU.bundledSource,
          types: dU.types
        }
      };

    function sU(UU) {
      const pU = [],
        aU = new Set,
        EU = UU => {
          if (aU.has(UU)) return;
          const cU = HU[UU];
          if (cU) {
            aU.add(UU);
            for (const UU of cU.dependencies) EU(UU);
            pU.push(UU)
          }
        };
      for (const cU of UU) EU(cU);
      return pU
    }
  },
  43535: (UU, pU, aU) => {
    aU.d(pU, {
      d: () => sU,
      g: () => HU,
      j: () => dU,
      m: () => XU,
      q: () => hU,
      r: () => DU,
      u: () => KU,
      v: () => MU,
      w: () => nU
    });
    var EU = aU(789);
    const cU = ["quickjs", "ses"];

    function XU(UU) {
      return cU.includes(UU)
    }

    function dU(UU) {
      return UU === EU.f || UU === EU.i
    }

    function HU(UU, pU) {
      return UU === EU.f && pU === EU.i || UU === EU.i && pU === EU.f
    }

    function sU(UU) {
      const pU = EU.i in UU,
        aU = EU.f in UU;
      return pU && aU ? null : pU ? EU.i : aU ? EU.f : null
    }

    function hU(UU, pU, aU) {
      const EU = `${pU}/`;
      return UU.filter((UU => UU.startsWith(EU))).map((UU => [UU, `${aU}/${UU.slice(EU.length)}`]))
    }

    function DU(UU, pU) {
      let aU = 0;
      for (const [EU, cU] of Object.entries(UU)) EU !== pU && (aU += cU.length);
      return aU
    }
    const vU = "@plugins/";

    function AU(UU) {
      return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(UU)
    }

    function nU(UU) {
      return `${vU}${UU}`
    }

    function MU(UU, pU) {
      return `/node_modules/@plugins/${UU}/${pU}`
    }

    function KU(UU) {
      if (!UU.startsWith(vU)) return null;
      const pU = UU.slice(vU.length);
      return AU(pU) ? pU : null
    }
  },
  43538: (UU, pU, aU) => {
    aU.d(pU, {
      c: () => HU,
      d: () => cU,
      g: () => dU,
      j: () => sU,
      n: () => XU
    });
    var EU = aU(5091);
    const cU = 5,
      XU = "[SCHEMATIC]",
      dU = 1024e4;

    function HU(UU) {
      return UU.endsWith(".bloxdschem") && (0, EU.y)(UU.slice(0, -11) + ".ts") && UU.length <= 64
    }

    function sU(UU) {
      return Object.fromEntries(Object.keys(UU).map((UU => [UU, XU])))
    }
  },
  43339: () => {}
};
Object.freeze(modules);
for (const UU in modules) Object.freeze(modules[UU]);