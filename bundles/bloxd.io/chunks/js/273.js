export const id = 273;
export const ids = [273];
export const modules = {
  43051: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => RC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(3995),
      yC = zC(37),
      kC = zC(3382),
      GC = zC(3465),
      vC = zC(2803),
      pC = zC(29),
      nC = zC(2715),
      MC = zC(43053),
      NC = zC(3499),
      iC = zC(3999),
      tC = zC(3886),
      JC = zC(3837),
      fC = zC(3831),
      UC = zC(3904),
      SC = zC(43062),
      PC = zC(3348),
      WC = zC(2808),
      VC = zC(3983),
      aC = (zC(43074), zC(1449));

    function HC(CC) {
      for (let zC = CC.length - 1; zC >= 0; zC--) {
        const IC = "string" === typeof(FC = CC[zC]) ? FC : "str" in FC && "string" === typeof FC.str ? FC.str : "";
        if ("" !== IC.trim()) return IC
      }
      var FC;
      return ""
    }

    function RC(CC) {
      let {
        messages: FC,
        reportedPlayers: zC,
        linesLimited: IC = !1
      } = CC;
      const wC = (0, VC.f)(FC, IC);
      return (0, aC.jsx)(aC.Fragment, {
        children: FC.map(((CC, FC) => (0, aC.jsx)(OC, {
          message: CC,
          reportedPlayers: zC,
          hidden: void 0 !== wC && FC >= wC
        }, CC.clientChatMsgId)))
      })
    }
    const OC = (0, IC.memo)((function(CC) {
      var FC;
      let {
        message: zC,
        reportedPlayers: wC,
        hidden: VC
      } = CC;
      const RC = (0, IC.useRef)(null),
        [OC] = (0, IC.useState)(PC.i),
        bC = (0, IC.useRef)(!1);
      bC.current ||= VC;
      const {
        author: xC
      } = zC, ZC = null === xC || void 0 === xC ? void 0 : xC.id, EC = null !== (FC = null === xC || void 0 === xC ? void 0 : xC.name) && void 0 !== FC ? FC : void 0, QC = (0, vC.c)(EC), DC = null !== xC && void 0 !== xC && xC.profileEffect ? NC.f[xC.profileEffect] : void 0, uC = null !== xC && !xC.local, {
        worldCodeLineId: qC
      } = zC, dC = (0, WC.j)("hiddenPlayerNames", (CC => (0, iC.j)(uC, EC, CC))), hC = null === zC.serverChatMsgId || null === xC ? null : {
        text: HC(zC.content),
        hiddenFromReplay: zC.hiddenFromReplay,
        serverChatMsgId: zC.serverChatMsgId,
        authorId: xC.id
      }, TC = (0, GC.h)(uC && null !== EC && void 0 !== EC ? EC : null), BC = (0, fC.k)(RC);
      (0, IC.useEffect)((() => () => {
        fC.c.closeIfOwner(RC)
      }), []);
      const XC = null !== xC && null !== qC,
        mC = [];
      uC && null !== hC && !wC.includes(ZC) && mC.push({
        icon: "flag",
        text: XC ? "general:reportPlayer" : "general:report",
        onClick: () => {
          yC.k.sp("OpenReportMenu", {
            playerEId: ZC,
            playerName: EC,
            ty: hC,
            serverChatMsgId: hC.serverChatMsgId
          })
        }
      }), null !== qC && mC.push({
        icon: "flag",
        text: XC ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          yC.k.sp("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            ty: {
              text: (0, gC.i)(zC.content),
              hiddenFromReplay: zC.hiddenFromReplay
            },
            serverChatMsgId: qC
          })
        }
      });
      const LC = uC && void 0 !== EC ? (0, UC.d)(TC, EC, hC) : [];
      return (0, aC.jsxs)("div", {
        ref: RC,
        className: cC()("MessageWrapper", {
          ChatMsgSelectWrapper: ZC,
          SavedPlayerLine: zC.savedPlayerLine,
          Still: OC || bC.current,
          HiddenLine: VC
        }),
        "data-replay-hidden": zC.hiddenFromReplay ? "" : void 0,
        onContextMenu: dC ? CC => {
          (0, tC.f)(RC, CC, {
            ...(0, iC.g)(ZC, EC),
            showLocation: !1,
            status: null,
            extraActions: mC,
            moderationActions: (0, SC.e)(EC),
            friendRequestSource: "chat"
          }, pC.b.get("isTouchScreen"))
        } : void 0,
        onPointerDown: dC ? CC => {
          (0, JC.c)(CC, (() => (0, iC.g)(ZC, EC).playerSocialPreview))
        } : void 0,
        children: [DC && (0, aC.jsx)(DC, {
          className: "ChatMessageBackground",
          simple: !0,
          row: !0
        }), (uC || null !== qC) && !BC && (0, aC.jsx)(MC.e, {
          className: "ChatFloatingActions",
          triggerElementRef: RC,
          options: [...mC.map((CC => {
            let {
              icon: FC,
              text: zC,
              onClick: IC
            } = CC;
            return {
              icon: FC,
              text: zC,
              onPointerDown: IC
            }
          })), ...LC, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: CC => {
              (0, kC.g)(EC, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: dC && "blocked" !== TC
          }]
        }), (0, aC.jsx)(nC.d, {
          text: zC.content,
          friendBadgeFor: QC ? EC : void 0
        }, zC.clientChatMsgId)]
      }, zC.clientChatMsgId)
    }))
  },
  43229: (CC, FC, zC) => {
    zC.r(FC), zC.d(FC, {
      CodeEditor: () => xw
    });
    var IC = zC(81),
      wC = zC(5159),
      cC = zC(37),
      gC = zC(1981),
      yC = zC(2744),
      kC = zC(43231),
      GC = zC(43252),
      vC = zC(2808),
      pC = zC(4302),
      nC = zC(1479),
      MC = zC(1644),
      NC = zC(7836),
      iC = zC(5096),
      tC = zC(1992),
      JC = zC(119),
      fC = zC(2722),
      UC = zC(2009),
      SC = zC(1420),
      PC = zC.n(SC),
      WC = zC(1598),
      VC = zC(810),
      aC = zC(830),
      HC = zC(5094),
      RC = zC(43269),
      OC = zC(162),
      bC = zC(42425),
      xC = zC(169),
      ZC = zC(1918),
      EC = zC(1880),
      QC = zC(1874),
      DC = zC(3819),
      uC = zC(1449);

    function qC(CC) {
      let {
        peers: FC
      } = CC;
      const [zC, wC] = (0, IC.useState)(null), cC = (0, vC.k)("players"), gC = (0, IC.useRef)(FC);
      FC.length > 0 && (gC.current = FC);
      const yC = gC.current;
      return 0 === yC.length ? null : (0, uC.jsx)("div", {
        className: "CodeEditorPresence",
        children: yC.map((CC => {
          var FC, IC;
          const gC = null !== (FC = null === (IC = cC.byId[CC.playerId]) || void 0 === IC ? void 0 : IC.cosmetics) && void 0 !== FC ? FC : {};
          return (0, uC.jsxs)("div", {
            className: PC()("PresenceIcon", {
              Viewer: !CC.isEditor
            }),
            style: {
              backgroundColor: CC.colour
            },
            onMouseEnter: () => {
              wC(CC.playerId)
            },
            onMouseLeave: () => {
              wC(null)
            },
            children: [(0, uC.jsx)(DC.c, {
              cosmetics: gC
            }), zC === CC.playerId && (0, uC.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: CC.colour
              },
              children: CC.playerName
            })]
          }, CC.playerId)
        }))
      })
    }
    var dC = zC(1221),
      hC = zC(43261),
      TC = zC(43053),
      BC = zC(43278);

    function XC(CC) {
      const FC = CC.split("/"),
        zC = [];
      for (let IC = 1; IC < FC.length; IC++) zC.push(FC.slice(0, IC).join("/"));
      return zC
    }

    function mC(CC, FC, zC) {
      const IC = {
        folders: new Map,
        files: []
      };
      for (const gC of CC) {
        if (gC === FC) continue;
        let CC = IC;
        for (const FC of XC(gC)) {
          let zC = CC.folders.get(FC);
          zC || (zC = {
            folders: new Map,
            files: []
          }, CC.folders.set(FC, zC)), CC = zC
        }
        CC.files.push(gC)
      }
      const wC = [];
      CC.includes(FC) && wC.push({
        kind: "file",
        path: FC,
        name: LC(FC),
        depth: 0
      });
      const cC = (CC, FC) => {
        const IC = [...CC.folders.entries()].sort(((CC, FC) => {
          let [zC] = CC, [IC] = FC;
          return zC.localeCompare(IC)
        }));
        for (const [gC, yC] of IC) {
          const CC = zC.has(gC);
          wC.push({
            kind: "folder",
            path: gC,
            name: LC(gC),
            depth: FC,
            collapsed: CC
          }), CC || cC(yC, FC + 1)
        }
        CC.files.sort(((CC, FC) => CC.localeCompare(FC)));
        for (const zC of CC.files) wC.push({
          kind: "file",
          path: zC,
          name: LC(zC),
          depth: FC
        })
      };
      return cC(IC, 0), wC
    }

    function LC(CC) {
      return CC.slice(CC.lastIndexOf("/") + 1)
    }
    var lC = zC(43267);
    const eC = (0, IC.memo)((function(CC) {
      var FC;
      let {
        files: zC,
        activePath: wC,
        canEdit: cC,
        directoryLinked: gC,
        pluginNames: yC,
        activePluginName: kC,
        activePluginFile: GC,
        onSelect: vC,
        onSelectPlugin: pC,
        onCreate: nC,
        onRename: MC,
        onRenameFolder: NC,
        onDelete: iC,
        onToggleDirectorySync: JC,
        schematics: fC,
        onManageSchematic: UC
      } = CC;
      const {
        t: SC
      } = (0, WC.D)(), PC = null !== (FC = (0, RC.c)(zC)) && void 0 !== FC ? FC : aC.f, VC = Object.keys(zC), [OC, xC] = (0, IC.useState)((() => new Set)), EC = mC(VC, PC, OC);
      (0, IC.useEffect)((() => {
        xC((CC => {
          const FC = new Set(CC);
          let zC = !1;
          for (const IC of XC(wC)) zC = FC.delete(IC) || zC;
          return zC ? FC : CC
        }))
      }), [wC]);
      const DC = VC.length >= bC.C,
        qC = (CC, FC) => {
          if (CC.length > HC.x) return `Path must be at most ${HC.x} characters`;
          if (!(0, HC.u)(CC)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === CC) return "index.d.ts cannot be the world-code entry";
          const IC = !!FC && (0, RC.d)(FC, CC);
          if (FC && (0, RC.f)(FC) && !IC) return `Cannot rename ${FC} (only swapping ${aC.f} and ${aC.j} is allowed)`;
          if (CC in zC) return "A file with that path already exists";
          if ((0, RC.f)(CC) && !IC) {
            if ((CC === aC.f ? aC.j : aC.f) in zC) return `World code cannot have both ${aC.f} and ${aC.j}`
          }
          return null
        },
        dC = CC => {
          QC.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === CC ? void 0 : `${CC}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${lC.c}`,
            validate: CC => qC(CC)
          }).getResult().then((CC => {
            "notificationTornDown" !== CC && null !== CC && "submit" === CC.type && nC(CC.value)
          }))
        },
        TC = CC => {
          QC.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: CC,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${lC.c}`,
            validate: FC => FC === CC ? "That is already the file's path" : qC(FC, CC)
          }).getResult().then((FC => {
            "notificationTornDown" !== FC && null !== FC && "submit" === FC.type && MC(CC, FC.value)
          }))
        },
        LC = CC => {
          const FC = CC => CC.replace(/\/+$/, "");
          QC.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: CC,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${lC.c}`,
            validate: zC => {
              const IC = FC(zC);
              if (IC === CC) return "That is already the folder's path";
              for (const [FC, wC] of(0, RC.n)(VC, CC, IC)) {
                const CC = qC(wC, FC);
                if (null !== CC) return CC
              }
              return null
            }
          }).getResult().then((zC => {
            "notificationTornDown" !== zC && null !== zC && "submit" === zC.type && NC(CC, FC(zC.value))
          }))
        },
        eC = CC => {
          QC.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: CC
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: lC.c
          }).getResult().then((FC => {
            !0 === FC && iC(CC)
          }))
        };
      return (0, uC.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, uC.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, uC.jsx)("span", {
            children: "Files"
          }), cC && !DC && (0, uC.jsx)(tC.w, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              dC()
            },
            children: (0, uC.jsx)(ZC.d, {
              name: "plus"
            })
          })]
        }), (0, uC.jsxs)("div", {
          className: "FileTreeList",
          children: [EC.map((CC => {
            const FC = CC.path;
            if ("folder" === CC.kind) return (0, uC.jsx)(KC, {
              path: FC,
              name: CC.name,
              depth: CC.depth,
              collapsed: CC.collapsed,
              onToggle: () => {
                var CC;
                CC = FC, xC((FC => {
                  const zC = new Set(FC);
                  return zC.delete(CC) || zC.add(CC), zC
                }))
              },
              canCreate: cC && !DC,
              canRename: cC,
              onCreate: dC,
              onRename: LC
            }, `folder:${FC}`);
            const IC = (0, RC.f)(FC),
              gC = aC.f in zC && aC.j in zC,
              yC = !IC || gC,
              GC = null === kC && FC === wC;
            return (0, uC.jsx)(rC, {
              path: FC,
              label: CC.name,
              depth: CC.depth,
              isActive: GC,
              canRename: cC,
              onSelect: vC,
              onRename: TC,
              onDelete: eC,
              canDelete: yC && cC
            }, FC)
          })), (0, uC.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, uC.jsxs)("span", {
              children: ["Schematics (", Object.keys(fC).length, "/", BC.g, ")"]
            }), cC && (0, uC.jsx)(tC.w, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(fC).length >= BC.g,
              onClick: () => {
                UC("")
              },
              children: (0, uC.jsx)(ZC.d, {
                name: "plus"
              })
            })]
          }), Object.keys(fC).sort().map((CC => (0, uC.jsx)(rC, {
            path: CC,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: UC
          }, CC))), yC.length > 0 && (0, uC.jsxs)(uC.Fragment, {
            children: [(0, uC.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, uC.jsx)("span", {
                children: "Plugins"
              })
            }), yC.map((CC => {
              var FC;
              const zC = hC.g[CC],
                IC = Object.keys(null !== (FC = null === zC || void 0 === zC ? void 0 : zC.files) && void 0 !== FC ? FC : {
                  "index.ts": ""
                }).sort(((CC, FC) => "index.ts" === CC ? -1 : "index.ts" === FC ? 1 : CC.localeCompare(FC)));
              return (0, uC.jsxs)("div", {
                children: [(0, uC.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, RC.v)(CC)
                }), IC.map((FC => (0, uC.jsx)(rC, {
                  path: FC,
                  nested: !0,
                  isActive: kC === CC && GC === FC,
                  canRename: !1,
                  onSelect: () => {
                    pC(CC, FC)
                  },
                  canDelete: !1
                }, FC)))]
              }, CC)
            }))]
          })]
        }), (0, uC.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, uC.jsx)(tC.h, {
            className: "FileTreeFooterButton",
            onClick: JC,
            children: SC(gC ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function sC(CC) {
      return CC > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": CC
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function jC(CC) {
      let {
        depth: FC
      } = CC;
      return (0, uC.jsx)(uC.Fragment, {
        children: Array.from({
          length: FC
        }, ((CC, FC) => (0, uC.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": FC
          }
        }, FC)))
      })
    }

    function KC(CC) {
      let {
        path: FC,
        name: zC,
        depth: IC,
        collapsed: wC,
        onToggle: cC,
        canCreate: gC,
        canRename: yC,
        onCreate: kC,
        onRename: GC
      } = CC;
      const vC = [];
      gC && vC.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          kC(FC)
        }
      }), yC && vC.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          GC(FC)
        }
      });
      const pC = sC(IC);
      return (0, uC.jsxs)("div", {
        className: PC()("FileTreeItem FileTreeFolder", pC.className),
        style: pC.style,
        children: [(0, uC.jsx)(jC, {
          depth: IC
        }), (0, uC.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !wC,
          onClick: cC,
          children: [(0, uC.jsx)(ZC.d, {
            className: "FileTreeFolderCaret",
            name: wC ? "caret-right" : "caret-down"
          }), (0, uC.jsx)(ZC.d, {
            className: "FileTreeFolderIcon",
            name: wC ? "folder" : "folder-open"
          }), zC]
        }), (0, uC.jsx)(YC, {
          path: FC,
          actions: vC
        })]
      })
    }

    function YC(CC) {
      let {
        path: FC,
        actions: zC
      } = CC;
      const wC = (0, IC.useRef)(null);
      return 0 === zC.length ? null : (0, uC.jsxs)("div", {
        ref: wC,
        className: "FileTreeItemActions",
        children: [(0, uC.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${FC}`,
          children: (0, uC.jsx)(ZC.d, {
            name: "ellipsis"
          })
        }), (0, uC.jsx)(TC.e, {
          triggerElementRef: wC,
          options: zC
        })]
      })
    }

    function rC(CC) {
      let {
        path: FC,
        label: zC = FC,
        depth: IC = 0,
        isActive: wC,
        canRename: cC,
        onSelect: gC,
        onRename: yC,
        onDelete: kC,
        canDelete: GC,
        nested: vC
      } = CC;
      const pC = [];
      cC && yC && pC.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          yC(FC)
        }
      }), GC && kC && pC.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          kC(FC)
        }
      });
      const nC = sC(IC);
      return (0, uC.jsxs)("div", {
        className: PC()("FileTreeItem", nC.className, {
          Active: wC,
          Nested: vC
        }),
        style: nC.style,
        children: [(0, uC.jsx)(jC, {
          depth: IC
        }), (0, uC.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: zC === FC ? void 0 : FC,
          onClick: () => {
            gC(FC)
          },
          children: zC
        }), (0, uC.jsx)(YC, {
          path: FC,
          actions: pC
        })]
      })
    }
    async function AC(CC) {
      const FC = (0, RC.c)(CC);
      if (!FC || "" === CC[FC].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: IC
      } = await Promise.all([zC.e(371), zC.e(372)]).then((() => zC(55739)));
      return (0, hC.e)(IC(CC))
    }

    function oC(CC, FC) {
      const [zC, wC] = (0, IC.useState)(null);
      return (0, IC.useEffect)((() => {
        if (!FC) return void wC(null);
        let zC = !1;
        return AC(CC).then((CC => {
          zC || wC(CC)
        }), (CC => {
          console.error("[CodeEditor] could not collect the imported plugins", CC), zC || wC(null)
        })), () => {
          zC = !0
        }
      }), [CC, FC]), zC
    }
    var CF = zC(43282),
      FF = zC(467),
      zF = zC(1692);

    function IF(CC, FC) {
      const zC = Object.keys(CC),
        IC = Object.keys(FC);
      if (zC.length !== IC.length) return !1;
      for (const wC of zC)
        if (!(wC in FC) || CC[wC] !== FC[wC]) return !1;
      return !0
    }

    function wF(CC, FC) {
      const zC = [],
        IC = [],
        wC = [];
      for (const cC of Object.keys(FC)) cC in CC ? CC[cC] !== FC[cC] && wC.push(cC) : zC.push(cC);
      for (const cC of Object.keys(CC)) cC in FC || IC.push(cC);
      return zC.sort(), IC.sort(), wC.sort(), {
        creates: zC,
        deletes: IC,
        updates: wC
      }
    }

    function cF(CC, FC) {
      var zC;
      const IC = {
          ...CC
        },
        wC = (0, RC.c)(FC),
        cC = (0, RC.c)(IC);
      if (aC.f in IC && aC.j in IC) {
        const CC = null !== wC && void 0 !== wC ? wC : aC.j,
          zC = CC === aC.f ? aC.j : aC.f;
        var gC;
        if (!(CC in IC)) IC[CC] = null !== (gC = FC[CC]) && void 0 !== gC ? gC : "";
        return delete IC[zC], IC
      }
      var yC;
      return wC && !(wC in IC) ? (cC || (IC[wC] = null !== (yC = FC[wC]) && void 0 !== yC ? yC : ""), IC) : (cC || wC || (IC[aC.f] = null !== (zC = IC[aC.f]) && void 0 !== zC ? zC : "", delete IC[aC.j]), IC)
    }

    function gF(CC) {
      return null !== (0, RC.c)(CC)
    }

    function yF(CC, FC) {
      const zC = (0, RC.c)(CC),
        IC = (0, RC.c)(FC);
      return zC && IC && zC !== IC ? {
        from: zC,
        to: IC
      } : null
    }

    function kF(CC, FC) {
      const zC = (0, RC.c)(FC),
        IC = aC.f in FC && aC.j in FC;
      return CC.filter((CC => !(0, RC.f)(CC) || (!!IC || zC !== CC)))
    }
    async function GF(CC, FC, zC, IC) {
      const wC = CC.of({
          from: 0,
          to: zC.length,
          insert: IC
        }, zC.length),
        cC = JSON.stringify([{
          clientID: FC.clientID,
          changes: wC.toJSON()
        }]),
        gC = (0, HC.z)(FC.docKey);
      cC.length <= HC.j ? yC.gameBridge.send("sendCodeCollab", {
        QF: HC.e.Push,
        DF: gC,
        uF: FC.version,
        hF: cC
      }) : await (0, nC.postJsonWithMetricsCookiesAndJsonResponse)(`${FC.httpConfig.gsUrl}/code/collab-push`, pC.i["collab-push"].toBuffer({
        gameNameWithVariation: FC.httpConfig.gameNameWithVariation,
        lobbyName: FC.httpConfig.lobbyName,
        docKey: gC,
        version: FC.version,
        updates: cC
      }), {
        retries: 0
      })
    }
    async function vF(CC, FC, IC) {
      const wC = CC.getLobbyFiles(),
        cC = (0, bC.l)(IC, (0, RC.o)(wC, FC)),
        gC = await CC.ensureJoined(FC),
        yC = (0, HC.z)(gC.docKey);
      if (gC.doc === cC) return;
      for (let zC = 0; zC < 100; zC++) {
        const zC = CC.getCollabSnapshot();
        if (zC && (0, HC.z)(zC.docKey) === yC && CC.getActivePath() === FC) {
          if (CC.replaceActiveDoc(yC, cC)) return;
          await (0, FF.I)(40)
        } else await (0, FF.I)(40)
      }
      const {
        ChangeSet: kC
      } = await zC.e(368).then((() => zC(55340))), GC = CC.getCollabSnapshot(), vC = GC && (0, HC.z)(GC.docKey) === yC ? GC : gC;
      await GF(kC, vC, vC.doc, cC)
    }
    class pF {
      constructor(CC) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = CC
      }
      async writeLobbyFiles(CC) {
        const FC = {
            ...this.bridge.getLobbyFiles()
          },
          zC = {
            ...FC
          };
        for (const {
            path: cC,
            text: gC
          }
          of CC) zC[cC] = gC;
        if (!CC.every((CC => {
            let {
              path: FC,
              text: IC
            } = CC;
            return (0, bC.l)(IC, (0, RC.o)(zC, FC)) === IC
          }))) return !1;
        const IC = [];
        try {
          for (const {
              path: FC,
              text: zC
            }
            of CC) IC.push(FC), FC in this.bridge.getLobbyFiles() || (this.bridge.createFile(FC, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(FC, !0)), await vF(this.bridge, FC, zC)
        } catch (wC) {
          for (const CC of IC) CC in FC ? await vF(this.bridge, CC, FC[CC]).catch((FC => {
            console.error("World Code AI: couldn't put back", CC, FC)
          })) : this.bridge.deleteFile(CC);
          throw wC
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const CC = await (0, CF.z)(this.bridge.getStorageKey());
        return !!CC && (this.handle = CC, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(CC), !0)
      }
      async unlinkFolder() {
        const CC = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, CF.d)(CC), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const CC = this.bridge.getStorageKey(),
          FC = await (0, CF.v)(CC);
        return !!FC && (!!await (0, CF.i)(FC, "readwrite") && (this.handle = FC, this.linked = !0, await (0, CF.I)(CC, FC), await this.scaffoldLocalTypes(FC), !0))
      }
      scaffoldLocalTypes(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const IC = (await AC(FC)).map((CC => hC.g[CC])),
              wC = IC.map((CC => {
                var FC;
                return `${CC.name}:${Object.keys(null!==(FC=null===CC||void 0===CC?void 0:CC.files)&&void 0!==FC?FC:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === wC) return;
            const {
              ensureLocalBloxdTypes: cC
            } = await Promise.all([zC.e(121), zC.e(369), zC.e(376)]).then((() => zC(55742)));
            await cC(CC, IC), this.scaffoldedPluginNamesKey = wC
          } catch (IC) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", IC)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(CC) {
        this.handle && await this.scaffoldLocalTypes(this.handle, CC), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(CC)
      }
      async onDocTextChanged(CC, FC) {
        if (!this.handle) return;
        const zC = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [CC]: FC
        })];
        this.running && (this.pendingDocText.set(CC, FC), zC.push(this.flushDocTextToDisk())), await Promise.all(zC)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const CC = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const FC = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [zC, IC] of FC) this.lastSynced[zC] !== IC && (await (0, CF.P)(CC, zC, IC), this.lastSynced = {
              ...this.lastSynced,
              [zC]: IC
            })
          }
        } catch (FC) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", FC), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, CF.B)(this.handle))
          } catch (CC) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", CC)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, CF.i)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const FC = this.bridge.getLobbyFiles(),
              zC = await (0, CF.B)(this.handle);
            for (const CC of Object.keys(FC).filter(BC.c)) {
              if (zC[CC] === CF.o) return void this.bridge.setMessage(`Move ${CC} outside the linked folder before syncing its placeholder.`, "warning");
              zC[CC] = BC.p
            }
            if (IF(zC, FC)) {
              for (const CC of Object.keys(FC).filter(BC.c)) await (0, CF.P)(this.handle, CC, BC.p);
              return this.lastSynced = {
                ...zC
              }, void this.beginWatch()
            }
            const IC = await this.promptReconcile(gF(zC));
            if ("unlink" === IC) return void await this.unlinkFolder();
            if ("dismissed" === IC) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === IC) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(zC);
                for (const CC of Object.keys(FC).filter(BC.c)) await (0, CF.P)(this.handle, CC, BC.p);
                this.lastSynced = {
                  ...await (0, CF.B)(this.handle)
                }
              } else await (0, CF.S)(this.handle, FC), this.lastSynced = {
                ...FC
              }
            } catch (CC) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", CC), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(CC) {
        return await new Promise((FC => {
          const zC = CC => {
              cC.tearDownNotification(), FC(CC)
            },
            IC = [{
              choice: "local",
              Button: tC.h,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: tC.h,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: tC.h,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            wC = (0, uC.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, uC.jsx)(zF.c, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, uC.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: CC ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, uC.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: IC.filter((FC => "local" !== FC.choice || CC)).map((CC => {
                  let {
                    choice: FC,
                    Button: IC,
                    labelKey: wC,
                    descriptionKey: cC
                  } = CC;
                  return (0, uC.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, uC.jsx)(IC, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        zC(FC)
                      },
                      children: this.bridge.t(`codeEditor:${wC}`)
                    }), (0, uC.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${cC}`)
                    })]
                  }, FC)
                }))
              })]
            }),
            cC = QC.NotificationProvider.showCustomPopup({
              body: wC,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: lC.c
            });
          cC.getResult().then((CC => {
            "notificationTornDown" === CC && FC("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, CF.J)(this.handle, (CC => {
          this.onDiskFilesChanged(CC)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (CC) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", CC)
        }
      }
      async onDiskFilesChanged(CC) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const FC = this.bridge.getLobbyFiles();
        let zC = cF(CC, this.lastSynced);
        for (const cC in FC)
          if ((0, BC.c)(cC) && zC[cC] === CF.o) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const IC = Object.keys(zC).filter((CC => (0, BC.c)(CC) && !(CC in FC)));
        IC.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const cC of Object.keys(FC).filter(BC.c))(cC in zC || IC.length > 0 || !(cC in this.lastSynced)) && (zC[cC] = BC.p);
        if (!IF(zC, CC)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(CC, zC), zC = cF(await (0, CF.B)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!IF(zC, this.lastSynced)) {
          this.applying = !0;
          try {
            const CC = wF(this.lastSynced, zC);
            if (await this.pushDiskDeltaToLobby(zC, FC), null !== this.lastLobbySeen)
              for (const zC of [...CC.creates, ...CC.updates, ...CC.deletes])(0, BC.c)(zC) || (zC in FC ? this.lastLobbySeen[zC] = FC[zC] : delete this.lastLobbySeen[zC]);
            this.lastSynced = {
              ...zC
            }
          } catch (wC) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", wC), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(CC, FC) {
        if (this.handle) {
          for (const zC of Object.keys(CC)) zC in FC || await (0, CF.E)(this.handle, zC);
          for (const [zC, IC] of Object.entries(FC)) CC[zC] !== IC && await (0, CF.P)(this.handle, zC, IC)
        }
      }
      async applyRemoteTreeToDisk(CC) {
        if (!this.handle) return;
        const FC = this.lastLobbySeen;
        if (null === FC) return void(this.lastLobbySeen = {
          ...CC
        });
        const zC = Object.keys(CC).filter((zC => FC[zC] !== CC[zC])),
          IC = Object.keys(FC).filter((FC => !(FC in CC)));
        if (0 !== zC.length || 0 !== IC.length) {
          this.applying = !0;
          try {
            for (const FC of [...IC, ...zC]) try {
              if (FC in CC) await (0, CF.P)(this.handle, FC, CC[FC]), this.lastSynced = {
                ...this.lastSynced,
                [FC]: CC[FC]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [FC]: CC[FC]
              };
              else {
                await (0, CF.E)(this.handle, FC);
                const CC = {
                  ...this.lastSynced
                };
                delete CC[FC], this.lastSynced = CC;
                const zC = {
                  ...this.lastLobbySeen
                };
                delete zC[FC], this.lastLobbySeen = zC
              }
            } catch (wC) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", wC), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(CC, FC) {
        const zC = yF(CC, FC);
        return !!zC && (this.bridge.renameFile(zC.from, zC.to), await this.bridge.waitForLobbyPath(zC.to, !0), !0)
      }
      async applyLocalTreeToLobby(CC) {
        var FC;
        const zC = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), CC);
        const IC = this.bridge.getLobbyFiles(),
          wC = wF(IC, CC),
          cC = kF(wC.deletes, IC);
        for (const GC of wC.creates)(0, BC.c)(GC) || (this.bridge.createFile(GC, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(GC, !0));
        for (const GC of cC)(0, BC.c)(GC) || (this.bridge.deleteFile(GC), await this.bridge.waitForLobbyPath(GC, !1));
        if (!(0, RC.c)(this.bridge.getLobbyFiles()) && !(0, RC.c)(CC)) {
          if (this.bridge.createFile(aC.f, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(aC.f, !0), !this.handle) return;
          await (0, CF.P)(this.handle, aC.f, ""), CC = {
            ...CC,
            [aC.f]: ""
          }
        }
        const gC = this.bridge.getLobbyFiles();
        for (const GC of Object.keys(CC))(0, BC.c)(GC) || gC[GC] !== CC[GC] && await vF(this.bridge, GC, CC[GC]);
        const yC = this.bridge.getLobbyFiles(),
          kC = zC in yC ? zC : null !== (FC = (0, RC.c)(yC)) && void 0 !== FC ? FC : aC.f;
        await this.bridge.ensureJoined(kC)
      }
      async pushDiskDeltaToLobby(CC, FC) {
        const zC = this.bridge.getActivePath(),
          IC = await this.renameLobbyEntryIfSwitched(FC, CC) ? this.bridge.getLobbyFiles() : FC,
          wC = wF(this.lastSynced, CC),
          cC = kF(wC.deletes, IC).filter((CC => CC in IC));
        for (const gC of wC.creates)(0, BC.c)(gC) || (gC in this.bridge.getLobbyFiles() || (this.bridge.createFile(gC, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(gC, !0)), await vF(this.bridge, gC, CC[gC]));
        for (const gC of cC)(0, BC.c)(gC) ? await this.bridge.deleteSchematic(gC) : (this.bridge.deleteFile(gC), await this.bridge.waitForLobbyPath(gC, !1));
        for (const gC of wC.updates)(0, BC.c)(gC) || await vF(this.bridge, gC, CC[gC]);
        zC in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== zC && await this.bridge.ensureJoined(zC)
      }
    }
    var nF = zC(1558);

    function MF() {
      const {
        websocketUrl: CC,
        gameNameWithVariation: FC,
        lobbyName: zC
      } = yC.gameBridge.latest("connectedGame");
      return {
        gsUrl: nF.clientSideServerUrls.getHttpUrlFromWebSocketUrl(CC),
        gameNameWithVariation: FC,
        lobbyName: zC
      }
    }
    async function NF(CC) {
      const {
        gsUrl: FC,
        gameNameWithVariation: zC,
        lobbyName: IC
      } = MF();
      return await (0, nC.postBinaryWithMetricsCookiesAndCustomResponse)(`${FC}/code/schematics`, pC.Lb.schematics.toBuffer({
        gameNameWithVariation: zC,
        lobbyName: IC,
        request: JSON.stringify(CC)
      }), {
        retries: 0
      }, nC.HttpPayloadType.json)
    }
    var iF = zC(453),
      tF = zC(2346),
      JF = zC(39633);

    function fF(CC) {
      let {
        path: FC,
        revision: zC
      } = CC;
      const [wC, cC] = (0, IC.useState)(""), [gC, yC] = (0, IC.useState)(!1), [kC, GC] = (0, IC.useState)(0);
      return (0, IC.useEffect)((() => {
        let CC = !1;
        return cC(""), yC(!1), NF({
          action: "preview",
          path: FC
        }).then((FC => {
          CC || cC(`data:image/webp;base64,${FC.previewBase64}`)
        })).catch((FC => {
          console.error("Could not load schematic preview", FC), CC || yC(!0)
        })), () => {
          CC = !0
        }
      }), [FC, zC, kC]), (0, uC.jsxs)("div", {
        className: "SchematicPreview",
        children: [wC && (0, uC.jsx)("img", {
          src: wC,
          alt: `Preview of ${FC}`
        }), !wC && !gC && (0, uC.jsx)(UC.b, {
          loaderType: "Secondary"
        }), gC && (0, uC.jsxs)(uC.Fragment, {
          children: [(0, uC.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, uC.jsx)(tC.h, {
            onClick: () => {
              GC(kC + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var UF = zC(6899);

    function SF(CC) {
      var FC;
      let {
        initialPath: zC,
        onChanged: wC,
        onClose: cC
      } = CC;
      const gC = "" === zC,
        [yC, kC] = (0, IC.useState)(null),
        [GC, vC] = (0, IC.useState)(zC),
        [pC, MC] = (0, IC.useState)(!1),
        [NC, iC] = (0, IC.useState)(!1),
        [JC, fC] = (0, IC.useState)(null),
        [UC, SC] = (0, IC.useState)(!1),
        [PC, WC] = (0, IC.useState)(""),
        VC = (0, IC.useRef)(null),
        aC = (0, IC.useRef)(!1),
        HC = (0, IC.useRef)(!0);
      (0, IC.useEffect)((() => (HC.current = !0, NF({
        action: "state"
      }).then((CC => {
        HC.current && kC(CC)
      })).catch((CC => {
        console.error("Could not load schematic assets", CC), HC.current && WC("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        HC.current = !1
      })), []);
      const RC = null === yC || void 0 === yC ? void 0 : yC.assets[zC],
        OC = Object.keys(null !== (FC = null === yC || void 0 === yC ? void 0 : yC.assets) && void 0 !== FC ? FC : {}).length,
        bC = GC.trim(),
        xC = bC ? (0, BC.c)(bC) ? null !== yC && void 0 !== yC && yC.assets[bC] && (gC || bC !== zC) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        ZC = !!bC && !xC && (gC ? OC < BC.g : bC !== zC),
        EC = UC || !yC;
      async function QC(CC) {
        if (!aC.current && HC.current) {
          aC.current = !0, SC(!0), WC("");
          try {
            const FC = await NF({
              ...CC,
              expectedRevision: yC.revision
            });
            wC(FC), HC.current && cC()
          } catch (zC) {
            var FC;
            if (console.error("Schematic asset operation failed", zC), HC.current) WC(zC instanceof iF.b ? null !== (FC = zC.errorMessageForUser) && void 0 !== FC ? FC : zC.message : String(zC));
            try {
              const CC = await NF({
                action: "state"
              });
              wC(CC), HC.current && kC(CC)
            } catch (IC) {
              console.error("Could not refresh schematic assets", IC)
            }
          } finally {
            aC.current = !1, HC.current && SC(!1)
          }
        }
      }
      async function DC() {
        if (iC(!0), WC(""), !JC) try {
          const CC = await (0, nC.postJsonWithMetricsCookiesAndJsonResponse)(`${nF.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
            retries: 0,
            minTimeout: 3e3
          });
          HC.current && fC(CC)
        } catch (CC) {
          console.error("Could not load profile schematics", CC), HC.current && (iC(!1), WC("Could not load your schematics. Try again."))
        }
      }
      return (0, uC.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, uC.jsx)(zF.c, {
          children: gC ? "New schematic" : pC ? "Rename schematic" : "Schematic"
        }), PC && (0, uC.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: PC
        }), !yC && !PC && (0, uC.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, uC.jsxs)("fieldset", {
          disabled: EC,
          children: [gC || pC ? (0, uC.jsxs)("label", {
            className: "SchematicField",
            children: [(0, uC.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, uC.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, uC.jsx)(tF.e, {
                className: "InputGenericPopupInput",
                defaultValue: zC,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: vC
              }, pC ? "rename" : "create")
            })]
          }) : (0, uC.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: zC
          }), (gC || pC) && xC && (0, uC.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: xC
          }), gC ? (0, uC.jsxs)(uC.Fragment, {
            children: [OC >= BC.g && (0, uC.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", BC.g, " maximum)."]
            }), NC ? (0, uC.jsxs)(uC.Fragment, {
              children: [(0, uC.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, uC.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": EC || !ZC,
                children: (0, uC.jsx)(JF.c, {
                  loading: null === JC,
                  schematics: null !== JC && void 0 !== JC ? JC : [],
                  disableAutoExport: !0,
                  onSchematicPicked: CC => {
                    !EC && ZC && QC({
                      action: "profile",
                      path: bC,
                      schematicId: CC.schematicId
                    })
                  }
                })
              }), (0, uC.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, uC.jsx)(tC.h, {
                  className: "InputGenericPopupButton",
                  disabled: EC,
                  onClick: () => {
                    iC(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, uC.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, uC.jsx)(tC.h, {
                className: "InputGenericPopupButton",
                disabled: EC || !ZC,
                onClick: () => {
                  (0, UF.f)(VC.current)
                },
                children: "Upload Schematic"
              }), (0, uC.jsx)(tC.h, {
                className: "InputGenericPopupButton",
                disabled: EC || !ZC,
                onClick: () => {
                  DC()
                },
                children: "Choose from profile"
              })]
            }), (0, uC.jsx)("input", {
              ref: VC,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: CC => {
                var FC;
                const zC = null === (FC = CC.target.files) || void 0 === FC ? void 0 : FC[0];
                if (CC.target.value = "", !zC) return;
                if (zC.size > BC.i) return void WC("The schematic file is too large.");
                const IC = bC;
                SC(!0);
                const wC = new FileReader;
                wC.onload = () => {
                  QC({
                    action: "upload",
                    path: IC,
                    base64: String(wC.result).split(",")[1]
                  })
                }, wC.onerror = () => {
                  console.error("Could not read schematic file", wC.error), HC.current && (SC(!1), WC("Could not read the selected file."))
                }, wC.readAsDataURL(zC)
              }
            })]
          }) : RC ? (0, uC.jsxs)(uC.Fragment, {
            children: [!pC && (0, uC.jsx)(fF, {
              path: zC,
              revision: yC.revision
            }), !pC && (0, uC.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(RC.byteSize / 1024), " KB \xb7 ", RC.dimensions.join(" \xd7 "), " blocks"]
            }), (0, uC.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: pC ? (0, uC.jsxs)(uC.Fragment, {
                children: [(0, uC.jsx)(tC.h, {
                  className: "InputGenericPopupButton",
                  disabled: EC || !ZC,
                  onClick: () => {
                    QC({
                      action: "rename",
                      path: zC,
                      newPath: bC
                    })
                  },
                  children: "Rename"
                }), (0, uC.jsx)(tC.h, {
                  className: "InputGenericPopupButton",
                  disabled: EC,
                  onClick: () => {
                    MC(!1), vC(zC)
                  },
                  children: "Cancel"
                })]
              }) : (0, uC.jsxs)(uC.Fragment, {
                children: [(0, uC.jsx)(tC.h, {
                  className: "InputGenericPopupButton",
                  disabled: EC,
                  onClick: () => {
                    MC(!0)
                  },
                  children: "Rename"
                }), (0, uC.jsx)(tC.V, {
                  className: "InputGenericPopupButton",
                  disabled: EC,
                  onClick: () => {
                    QC({
                      action: "remove",
                      path: zC
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : yC && (0, uC.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function PF(CC) {
      if ("string" !== typeof CC) return null;
      try {
        const FC = JSON.parse(CC);
        return (0, RC.j)(null === FC || void 0 === FC ? void 0 : FC.worldCodeEngine) && "boolean" === typeof FC.engineLocked && WF(FC.fallback) ? FC : (console.error("[CodeCollab] Malformed engine settings", CC), null)
      } catch (FC) {
        return console.error("[CodeCollab] Failed to parse engine settings", FC), null
      }
    }

    function WF(CC) {
      if (null === CC) return !0;
      const FC = null === CC || void 0 === CC ? void 0 : CC.location;
      return "string" === typeof(null === CC || void 0 === CC ? void 0 : CC.reason) && (null === FC || "string" === typeof(null === FC || void 0 === FC ? void 0 : FC.path) && Number.isInteger(FC.line))
    }

    function VF(CC) {
      return CC >= bC.c ? "full" : CC >= 3e4 ? "counter" : "none"
    }

    function aF(CC) {
      let {
        length: FC,
        worldCodeOtherFilesLength: zC
      } = CC;
      const {
        t: IC,
        selectedLanguage: wC
      } = (0, WC.D)(), cC = void 0 !== zC, gC = cC ? (kC = zC, (yC = FC) >= (0, bC.y)(kC) ? "full" : yC + kC >= 48e4 ? "counter" : "none") : VF(FC);
      var yC, kC;
      const GC = "full" === gC ? cC ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        vC = (0, WC.q)(wC.code, GC),
        pC = (cC ? bC.F : bC.c).toLocaleString(vC),
        nC = cC ? FC + zC : FC;
      return (0, uC.jsxs)(uC.Fragment, {
        children: ["counter" === gC && (0, uC.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: IC(GC, {
            length: nC.toLocaleString(vC),
            max: pC
          })
        }), (0, uC.jsx)("div", {
          className: "full" === gC ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === gC && IC(GC, {
            max: pC
          })
        })]
      })
    }

    function HF(CC) {
      let {
        fallback: FC,
        onGoToLine: zC
      } = CC;
      const {
        t: IC
      } = (0, WC.D)(), {
        location: wC
      } = FC;
      return (0, uC.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [IC("codeEditorEngine:notice", {
          reason: FC.reason
        }), wC && (0, uC.jsxs)(uC.Fragment, {
          children: [" ", (0, uC.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              zC(wC.path, wC.line)
            },
            children: IC("codeEditorEngine:goToLine", {
              line: String(wC.line)
            })
          })]
        })]
      })
    }
    var RF = zC(43239),
      OF = zC(8842),
      bF = zC(43284),
      xF = zC(7639),
      ZF = zC(43287),
      EF = zC(43294),
      QF = zC(43299),
      DF = zC(43308),
      uF = zC(98),
      qF = zC(1245),
      dF = zC(43315);
    const hF = ["chat", "console", "worldView", "docs", "ai"],
      TF = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      BF = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      XF = ["left", "right", "top", "bottom"];

    function mF(CC) {
      return {
        ids: [CC],
        active: CC
      }
    }
    const LF = {
      left: [mF("chat")],
      right: [mF("worldView"), mF("docs"), mF("ai")],
      top: [],
      bottom: [mF("console")]
    };

    function lF(CC) {
      return "left" === CC || "right" === CC
    }

    function eF(CC, FC) {
      return XF.find((zC => CC[zC].some((CC => CC.ids.includes(FC)))))
    }

    function sF(CC, FC) {
      return CC[eF(CC, FC)].find((CC => CC.ids.includes(FC)))
    }

    function jF(CC, FC) {
      return Object.fromEntries(XF.map((zC => [zC, CC[zC].map(FC).filter((CC => CC.ids.length > 0))])))
    }

    function KF(CC, FC) {
      const zC = CC.ids.indexOf(FC);
      if (-1 === zC) return CC;
      const IC = CC.ids.filter((CC => CC !== FC));
      return {
        ids: IC,
        active: CC.active === FC ? IC[Math.min(zC, IC.length - 1)] : CC.active
      }
    }

    function YF(CC, FC, zC) {
      if ("join" in zC) return zC.join === FC ? CC : jF(CC, (CC => {
        const IC = KF(CC, FC);
        return IC.ids.includes(zC.join) ? {
          ids: [...IC.ids, FC],
          active: FC
        } : IC
      }));
      const IC = jF(CC, (CC => KF(CC, FC)));
      return IC[zC.dock].push(mF(FC)), IC
    }

    function rF(CC, FC) {
      return sF(CC, FC).active === FC ? CC : jF(CC, (CC => CC.ids.includes(FC) ? {
        ...CC,
        active: FC
      } : CC))
    }

    function AF(CC, FC) {
      return jF(CC, (CC => {
        const zC = CC.ids.filter((CC => FC.includes(CC)));
        return {
          ids: zC,
          active: zC.includes(CC.active) ? CC.active : zC[0]
        }
      }))
    }

    function oF(CC, FC) {
      const zC = AF(CC, FC);
      return XF.flatMap((CC => zC[CC].map((CC => CC.active))))
    }

    function Cz(CC, FC) {
      return XF.every((zC => CC[zC].length === FC[zC].length && CC[zC].every(((CC, IC) => {
        const wC = FC[zC][IC];
        return CC.active === wC.active && CC.ids.length === wC.ids.length && CC.ids.every(((CC, FC) => wC.ids[FC] === CC))
      }))))
    }
    const Fz = new QF.e("codeEditorPanelDocks", LF, (function(CC) {
      if ("object" !== typeof CC || null === CC) return null;
      const FC = new Set,
        zC = Object.fromEntries(XF.map((zC => {
          const IC = CC[zC],
            wC = (Array.isArray(IC) ? IC : []).flatMap((CC => {
              if ("object" !== typeof CC || null === CC) return [];
              const {
                ids: zC,
                active: IC
              } = CC, wC = (Array.isArray(zC) ? zC : []).filter((CC => !(!hF.includes(CC) || FC.has(CC)) && (FC.add(CC), !0)));
              return 0 === wC.length ? [] : [{
                ids: wC,
                active: wC.includes(IC) ? IC : wC[0]
              }]
            }));
          return [zC, wC]
        })));
      for (const IC of hF) FC.has(IC) || zC[eF(LF, IC)].push(mF(IC));
      return zC
    }));

    function zz(CC) {
      Fz.set(rF(Fz.get(), CC))
    }

    function Iz(CC) {
      let {
        ids: FC,
        front: zC,
        closers: IC,
        activate: wC,
        onPress: cC,
        consumeClick: gC
      } = CC;
      const {
        t: yC
      } = (0, WC.D)();
      return (0, uC.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: FC.map((CC => {
          const FC = yC(TF[CC]),
            kC = IC[CC],
            GC = "worldView" === CC && CC !== zC;
          return (0, uC.jsxs)("div", {
            className: PC()("PanelTab", {
              Front: CC === zC,
              Closable: !!kC,
              Paused: GC
            }),
            children: [(0, uC.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": CC === zC,
              "data-pad-tab": !0,
              "data-pad-selected": CC === zC ? "true" : "false",
              "data-pad-key": `panelTab-${CC}`,
              onPointerDown: cC && (FC => {
                cC(CC, FC)
              }),
              onClick: () => {
                gC() || wC(CC)
              },
              children: [cC && (0, uC.jsx)(ZC.d, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, uC.jsx)(ZC.d, {
                name: GC ? "pause" : BF[CC]
              }), (0, uC.jsx)("span", {
                className: "PanelTabTitle",
                children: GC ? yC("codeEditorPanels:worldPaused") : FC
              })]
            }), kC && (0, uC.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": yC("codeEditorPanels:closeTab", {
                panel: FC
              }),
              onClick: kC,
              children: (0, uC.jsx)(ZC.d, {
                name: "xmark"
              })
            })]
          }, CC)
        }))
      })
    }
    const wz = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      cz = ["ai", "docs"];

    function gz(CC) {
      return CC.includes("console") ? "max(10rem, 45%)" : CC.some((CC => cz.includes(CC))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function yz(CC) {
      const FC = FC => CC[FC].flatMap((CC => CC.ids)),
        zC = CC => {
          const zC = FC(CC);
          return zC.length > 0 ? wz.find((CC => {
            let [FC] = CC;
            return zC.includes(FC)
          }))[1] : "0px"
        },
        IC = FC("left").some((CC => "chat" !== CC));
      return {
        left: zC("left"),
        right: IC ? `min(${zC("right")}, calc(70% - ${zC("left")}))` : zC("right"),
        top: gz(FC("top")),
        bottom: gz(FC("bottom"))
      }
    }

    function kz(CC) {
      let {
        id: FC,
        host: zC,
        front: wC
      } = CC;
      const cC = (0, IC.useRef)(null);
      return (0, IC.useLayoutEffect)((() => {
        const CC = cC.current;
        return CC.appendChild(zC), () => {
          CC.removeChild(zC)
        }
      }), [zC]), (0, uC.jsx)("div", {
        ref: cC,
        className: PC()("CodeEditorPanelSlot", {
          Behind: !wC
        }),
        "data-panel-id": FC
      })
    }

    function Gz(CC) {
      let {
        dock: FC,
        groups: zC,
        groupKey: IC,
        size: wC,
        hostFor: cC,
        closers: gC,
        worldExpanded: yC,
        movable: kC,
        onPress: GC,
        consumeClick: vC,
        activate: pC,
        hint: nC
      } = CC;
      const NC = lF(FC),
        iC = zC.some((CC => "worldView" === CC.active)),
        tC = iC && yC,
        JC = CC => zC.some((FC => FC.ids.includes(CC)));
      return (0, uC.jsx)(dF.e, {
        side: FC,
        defaultSize: wC,
        covers: tC ? "always" : JC("worldView") || JC("ai") ? "narrow" : void 0,
        className: PC()({
          HoldsWorld: JC("worldView")
        }),
        children: (0, uC.jsx)("div", {
          className: PC()("CodeEditorDock", NC ? "Vertical" : "Horizontal", {
            WorldInFront: iC,
            WorldExpanded: tC,
            Movable: kC
          }),
          "data-dock": FC,
          children: zC.map(((CC, FC) => {
            const wC = FC === zC.length - 1,
              yC = CC.active,
              iC = CC.ids.length > 1,
              tC = "worldView" === yC && !iC && NC ? void 0 : 100 / zC.length + "%";
            return (0, uC.jsx)(dF.e, {
              side: wC ? void 0 : NC ? "top" : "left",
              defaultSize: wC ? void 0 : tC,
              onClose: iC ? void 0 : gC[yC],
              className: PC()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === yC,
                Tabbed: iC
              }),
              children: (0, uC.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": yC,
                children: [iC && (0, uC.jsx)(Iz, {
                  ids: CC.ids,
                  front: yC,
                  closers: gC,
                  activate: pC,
                  onPress: kC ? GC : void 0,
                  consumeClick: vC
                }), (0, uC.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: CC.ids.map((CC => (0, uC.jsx)(kz, {
                    id: CC,
                    host: cC(CC),
                    front: CC === yC
                  }, CC)))
                }), (null === nC || void 0 === nC ? void 0 : nC.front) === yC && (0, uC.jsx)(MC.d, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: nC.content
                })]
              })
            }, IC(CC))
          }))
        })
      })
    }
    const vz = 40,
      pz = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function nz(CC) {
      return [CC.left + CC.width / 2, CC.top + CC.height / 2]
    }

    function Mz(CC) {
      const [FC, zC] = nz(CC);
      return {
        left: FC - 70,
        top: zC - 70,
        width: 140,
        height: 140
      }
    }

    function Nz(CC, FC) {
      const {
        left: zC,
        top: IC,
        width: wC,
        height: cC
      } = CC;
      return FC ? {
        left: zC,
        top: IC + cC / 2,
        width: wC,
        height: cC / 2
      } : {
        left: zC + wC / 2,
        top: IC,
        width: wC / 2,
        height: cC
      }
    }

    function iz(CC, FC) {
      let {
        main: zC,
        centre: IC
      } = FC;
      if (lF(CC)) {
        const FC = .3 * IC.width;
        return {
          left: "left" === CC ? IC.left : IC.left + IC.width - FC,
          top: zC.top,
          width: FC,
          height: zC.height
        }
      }
      const wC = .3 * IC.height;
      return {
        left: IC.left,
        top: "top" === CC ? IC.top : IC.top + IC.height - wC,
        width: IC.width,
        height: wC
      }
    }

    function tz(CC, FC, zC, IC) {
      return lF(CC) ? zC.codeWidth + IC - FC.width < 280 : zC.code.height + IC - FC.height < 160
    }

    function Jz(CC, FC, zC) {
      const [IC, wC] = nz(FC), cC = CC.filter((CC => "worldView" !== CC));
      let gC = null,
        yC = 1 / 0;
      for (const kC of cC.length > 0 ? cC : CC) {
        const CC = zC.groups[kC];
        if (CC) {
          const [FC, zC] = nz(CC), cC = Math.hypot(FC - IC, zC - wC);
          cC < yC && (gC = kC, yC = cC)
        }
      }
      return gC
    }

    function fz(CC, FC, zC, IC) {
      const wC = eF(CC, zC),
        cC = AF(CC, FC)[wC],
        gC = IC.groups[zC];
      if (!cC.some((CC => 1 === CC.ids.length && CC.ids[0] === zC)) || !gC) return null;
      const yC = lF(wC);
      if (!(cC.length > 1 ? (yC ? gC.height : gC.width) < 160 : yC ? IC.codeWidth < 280 : IC.code.height < 160)) return null;
      return Jz(Object.keys(IC.groups).filter((CC => CC !== zC)), gC, IC)
    }

    function Uz(CC, FC, zC, IC) {
      const wC = AF(CC, FC),
        cC = XF.flatMap((CC => wC[CC].filter((CC => !CC.ids.includes(zC))).map((CC => CC.active)))),
        gC = CC => wC[CC].filter((CC => CC.ids.some((CC => CC !== zC)))).length + 1,
        yC = eF(CC, zC),
        kC = 1 === wC[yC].length && 1 === wC[yC][0].ids.length && !!IC.docks[yC],
        GC = CC => kC && lF(CC) === lF(yC) ? lF(CC) ? IC.docks[yC].width : IC.docks[yC].height : 0,
        vC = wC[yC].some((CC => 1 === CC.ids.length && CC.ids[0] === zC)),
        pC = (CC, FC) => {
          const cC = wC[CC].findIndex((CC => CC.ids.includes("worldView"))),
            gC = wC[CC][cC],
            yC = null === gC || void 0 === gC ? void 0 : gC.ids.filter((CC => CC !== zC));
          if (!lF(CC) || "worldView" === zC || "worldView" !== (null === yC || void 0 === yC ? void 0 : yC.join())) return 0;
          return 1 === gC.ids.length && cC < wC[CC].length - 1 ? IC.groups.worldView.height : Math.min(9 * FC.width / 16, FC.height / 2)
        },
        nC = CC => {
          const FC = IC.docks[CC];
          if (!FC || CC === yC && vC) return !1;
          const zC = pC(CC, FC);
          return ((lF(CC) ? FC.height : FC.width) - zC) / (gC(CC) - (zC > 0 ? 1 : 0)) < 160
        },
        MC = [],
        NC = (cC, gC) => {
          var yC;
          gC ? MC.push({
            ...cC,
            place: {
              join: gC
            },
            preview: IC.groups[gC],
            keepsCodeRoom: !0
          }) : (yC = cC.place, Cz(AF(YF(CC, zC, yC), FC), wC) || MC.push({
            ...cC,
            keepsCodeRoom: !1
          }))
        },
        [iC, tC] = nz(IC.main),
        [JC, fC] = nz(IC.code),
        UC = {
          left: [IC.main.left + 10 + 20, tC],
          right: [IC.main.left + IC.main.width - 10 - 20, tC],
          top: [iC, IC.main.top + 10 + 20],
          bottom: [iC, IC.main.top + IC.main.height - 10 - 20]
        };
      for (const SC of XF) {
        const CC = {
            dock: SC
          },
          FC = IC.docks[SC],
          zC = gC(SC) > 1 && FC ? Nz(FC, lF(SC)) : iz(SC, IC),
          yC = (0 === wC[SC].length ? tz(SC, zC, IC, GC(SC)) : nC(SC)) ? Jz(cC, zC, IC) : null,
          [kC, vC] = pz[SC];
        NC({
          key: `edge-${SC}`,
          kind: "edge",
          arrow: SC,
          x: UC[SC][0],
          y: UC[SC][1],
          place: CC,
          preview: zC
        }, yC), NC({
          key: `compass-${SC}`,
          kind: "compass",
          arrow: SC,
          x: JC + 44 * kC,
          y: fC + 44 * vC,
          place: CC,
          preview: zC
        }, yC)
      }
      for (const SC of cC) {
        const CC = IC.groups[SC];
        if (CC) {
          const [FC, zC] = nz(CC);
          MC.push({
            key: `tab-${SC}`,
            kind: "tab",
            arrow: null,
            x: FC,
            y: zC,
            place: {
              join: SC
            },
            preview: CC,
            keepsCodeRoom: !1
          })
        }
      }
      return MC
    }

    function Sz(CC, FC, zC) {
      var IC, wC;
      const cC = CC => {
        let {
          left: IC,
          top: wC,
          width: cC,
          height: gC
        } = CC;
        return FC >= IC && FC <= IC + cC && zC >= wC && zC <= wC + gC
      };
      return null !== (IC = null !== (wC = CC.find((CC => Math.abs(FC - CC.x) <= 20 && Math.abs(zC - CC.y) <= 20))) && void 0 !== wC ? wC : CC.find((CC => "tab" === CC.kind && cC(CC.preview)))) && void 0 !== IC ? IC : null
    }
    const Pz = {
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

    function Wz(CC) {
      let {
        drag: FC
      } = CC;
      const {
        t: zC
      } = (0, WC.D)(), {
        main: IC,
        guides: wC,
        target: cC
      } = FC, gC = CC => ({
        left: CC.left - IC.left,
        top: CC.top - IC.top,
        width: CC.width,
        height: CC.height
      }), yC = wC.some((CC => "compass" === CC.kind)), kC = FC.x - IC.left > IC.width - 200;
      return (0, uC.jsxs)("div", {
        className: "PanelDockGuides",
        children: [cC && (0, uC.jsx)("div", {
          className: "PanelDockPreview",
          style: gC(cC.preview)
        }), yC && (0, uC.jsx)(MC.d, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: gC(Mz(FC.code))
        }), wC.map((CC => {
          const FC = CC.arrow && Pz[CC.arrow];
          return (0, uC.jsxs)("div", {
            className: PC()("PanelDockGuide", `PanelDockGuide-${CC.kind}`, {
              Targeted: CC === cC
            }),
            style: gC({
              left: CC.x - 20,
              top: CC.y - 20,
              width: vz,
              height: vz
            }),
            children: [FC && (0, uC.jsx)(ZC.d, {
              name: FC.name,
              flip: FC.flip
            }), !FC && (0, uC.jsx)(ZC.d, {
              name: "layer-group"
            })]
          }, CC.key)
        })), (0, uC.jsxs)(MC.d, {
          level: 2,
          className: PC()("PanelDockDragLabel", {
            Left: kC
          }),
          style: {
            left: FC.x - IC.left,
            top: FC.y - IC.top
          },
          children: [zC(TF[FC.id]), cC && "join" in cC.place && (0, uC.jsx)("div", {
            className: "PanelDockDragNote",
            children: zC(cC.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: zC(TF[cC.place.join])
            })
          })]
        })]
      })
    }
    var Vz = zC(2333),
      az = zC(67),
      Hz = zC(2229),
      Rz = zC(1670);

    function Oz(CC, FC) {
      (0, IC.useEffect)((() => {
        if (!CC) return;
        const zC = CC => {
          if ("Escape" === CC.key) {
            if (!(0, Hz.v)(FC)) return;
            CC.stopPropagation(), CC.preventDefault(), FC()
          } else zC = CC.code, Object.entries(fC.B).some((CC => {
            let [FC, IC] = CC;
            const wC = az.f[FC];
            return wC.includes("ui") && !wC.includes("core") && IC.includes(zC)
          })) && !(0, Rz.j)(CC.target) && CC.preventDefault();
          var zC
        };
        window.addEventListener("keydown", zC, !0);
        const IC = (0, Hz.p)(FC);
        return () => {
          window.removeEventListener("keydown", zC, !0), IC()
        }
      }), [CC, FC])
    }

    function bz(CC) {
      const {
        left: FC,
        top: zC,
        width: IC,
        height: wC
      } = CC.getBoundingClientRect();
      return {
        left: FC,
        top: zC,
        width: IC,
        height: wC
      }
    }

    function xz(CC) {
      var FC, zC;
      const IC = bz(CC.querySelector(".CodeEditorCentreRow")),
        wC = {
          main: bz(CC),
          centre: bz(CC.querySelector(".CodeEditorCentre")),
          code: IC,
          codeWidth: IC.width - (null !== (FC = null === (zC = CC.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === zC ? void 0 : zC.getBoundingClientRect().width) && void 0 !== FC ? FC : 0),
          docks: {},
          groups: {}
        };
      for (const cC of CC.querySelectorAll("[data-dock]")) wC.docks[cC.dataset.dock] = bz(cC);
      for (const cC of CC.querySelectorAll("[data-group-front]")) wC.groups[cC.dataset.groupFront] = bz(cC);
      return wC
    }

    function Zz(CC, FC, zC) {
      const [wC, cC] = (0, IC.useState)(null), gC = (0, IC.useRef)({
        layout: CC,
        shown: FC,
        onDrop: zC
      });
      gC.current = {
        layout: CC,
        shown: FC,
        onDrop: zC
      };
      const yC = (0, IC.useRef)(null),
        kC = (0, IC.useRef)(!1);
      Oz(null !== wC, (0, IC.useCallback)((() => {
        var CC;
        null === (CC = yC.current) || void 0 === CC || CC.call(yC)
      }), []));
      const GC = (0, IC.useCallback)(((CC, FC) => {
        if (0 !== FC.button || yC.current) return;
        FC.preventDefault();
        const zC = FC.currentTarget,
          IC = zC.closest(".CodeEditorMainArea"),
          {
            pointerId: wC,
            clientX: GC,
            clientY: vC
          } = FC;
        let pC = null;
        kC.current = !1;
        const nC = FC => {
            if (FC.pointerId === wC) {
              if (!pC) {
                if (Math.hypot(FC.clientX - GC, FC.clientY - vC) < 6) return;
                const {
                  layout: zC,
                  shown: wC
                } = gC.current, cC = xz(IC);
                pC = {
                  id: CC,
                  x: 0,
                  y: 0,
                  main: cC.main,
                  code: cC.code,
                  guides: Uz(zC, wC, CC, cC),
                  target: null
                }, kC.current = !0, (0, Vz.x)()
              }
              FC.preventDefault(), pC = {
                ...pC,
                x: FC.clientX,
                y: FC.clientY,
                target: Sz(pC.guides, FC.clientX, FC.clientY)
              }, cC(pC)
            }
          },
          MC = FC => {
            if (FC.pointerId !== wC) return;
            const zC = pC && Sz(pC.guides, FC.clientX, FC.clientY);
            tC(), iC(), zC && gC.current.onDrop(CC, zC.place, zC.keepsCodeRoom)
          },
          NC = CC => {
            CC.pointerId === wC && JC()
          },
          iC = () => {
            setTimeout((() => {
              kC.current = !1
            }))
          },
          tC = () => {
            yC.current = null, window.removeEventListener("pointermove", nC), window.removeEventListener("pointerup", MC), window.removeEventListener("lostpointercapture", NC), zC.isConnected && zC.hasPointerCapture(wC) && zC.releasePointerCapture(wC), cC(null)
          },
          JC = () => {
            tC(), kC.current && window.addEventListener("pointerup", iC, {
              once: !0
            })
          };
        yC.current = JC, zC.setPointerCapture(wC), window.addEventListener("pointermove", nC), window.addEventListener("pointerup", MC), window.addEventListener("lostpointercapture", NC)
      }), []);
      return {
        drag: wC,
        press: GC,
        consumeClick: (0, IC.useCallback)((() => kC.current), [])
      }
    }

    function Ez(CC) {
      const FC = [],
        zC = document.activeElement;
      let IC = null;
      for (const wC of CC) {
        for (const CC of wC.querySelectorAll("*")) 0 === CC.scrollTop && 0 === CC.scrollLeft || FC.push([CC, CC.scrollTop, CC.scrollLeft]);
        zC instanceof HTMLElement && wC.contains(zC) && (IC = () => zC)
      }
      return () => {
        var CC, zC;
        for (const [IC, wC, cC] of FC) IC.scrollTop = wC, IC.scrollLeft = cC;
        null === (CC = IC) || void 0 === CC || null === (zC = CC()) || void 0 === zC || zC.focus({
          preventScroll: !0
        })
      }
    }

    function Qz() {
      const CC = (0, qF.q)(dF.f),
        [FC, zC] = (0, QF.B)(Fz),
        IC = CC ? LF : FC,
        wC = Cz(IC, LF) ? null : () => {
          zC(LF)
        };
      return {
        narrow: CC,
        layout: IC,
        setLayout: zC,
        reset: wC
      }
    }

    function Dz(CC) {
      const {
        layout: FC
      } = Qz();
      return oF(FC, CC)
    }

    function uz(CC) {
      let {
        panels: FC,
        worldExpanded: zC,
        children: wC
      } = CC;
      const {
        t: cC
      } = (0, WC.D)(), {
        narrow: gC,
        layout: yC,
        setLayout: kC
      } = Qz(), GC = !gC && !zC, vC = hF.filter((CC => !1 !== FC[CC])), pC = CC => FC[CC], [nC] = (0, IC.useState)((() => new Map)), MC = (0, IC.useRef)(yC), NC = (0, IC.useRef)(null);
      Cz(MC.current, yC) || (NC.current ??= Ez(nC.values())), (0, IC.useLayoutEffect)((() => {
        var CC;
        MC.current = yC, null === (CC = NC.current) || void 0 === CC || CC.call(NC), NC.current = null
      }), [yC]);
      const [iC, tC] = (0, IC.useState)(null);
      (0, IC.useEffect)((() => {
        if (!iC) return;
        const CC = setTimeout((() => {
          tC(null)
        }), 5e3);
        return () => {
          clearTimeout(CC)
        }
      }), [iC]);
      const JC = (0, IC.useCallback)(((CC, FC) => {
          tC({
            front: CC,
            content: cC("codeEditorPanels:joinedForCode", {
              panel: cC(TF[CC]),
              group: cC(TF[FC])
            })
          })
        }), [cC]),
        fC = (0, IC.useCallback)(((CC, FC, zC) => {
          kC(YF(Fz.get(), CC, FC)), zC && "join" in FC && JC(CC, FC.join)
        }), [kC, JC]),
        {
          drag: UC,
          press: SC,
          consumeClick: VC
        } = Zz(yC, vC, fC),
        aC = (0, IC.useRef)(null);
      aC.current = (CC, FC) => {
        const zC = FC.target;
        GC && zC.closest("[data-panel-drag]") && !zC.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && SC(CC, FC)
      };
      const HC = CC => {
          let FC = nC.get(CC);
          return FC || (FC = document.createElement("div"), FC.className = "CodeEditorPanelHost", FC.addEventListener("pointerdown", (FC => {
            aC.current(CC, FC)
          })), nC.set(CC, FC)), FC
        },
        RC = (CC, FC) => {
          const zC = fz(FC, vC, CC, xz(HC(CC).closest(".CodeEditorMainArea")));
          return zC ? (JC(CC, zC), YF(FC, CC, {
            join: zC
          })) : FC
        },
        OC = (0, IC.useRef)(null),
        bC = vC.join();
      (0, IC.useLayoutEffect)((() => {
        const CC = OC.current;
        OC.current = vC;
        const FC = vC.filter((FC => CC && !CC.includes(FC)));
        if (gC || 0 === FC.length) return;
        const zC = Fz.get(),
          IC = FC.reduce(rF, zC),
          wC = 1 === FC.length ? RC(FC[0], IC) : IC;
        Cz(wC, zC) || kC(wC)
      }), [bC, gC]);
      const xC = Object.fromEntries(vC.map((CC => [CC, pC(CC).close]))),
        ZC = AF(yC, vC),
        EC = CC => sF(yC, CC.ids[0]).ids[0],
        QC = yz(ZC),
        DC = CC => ZC[CC].length > 0 && (0, uC.jsx)(Gz, {
          dock: CC,
          groups: ZC[CC],
          groupKey: EC,
          size: QC[CC],
          hostFor: HC,
          closers: xC,
          worldExpanded: zC,
          movable: GC,
          onPress: SC,
          consumeClick: VC,
          activate: zz,
          hint: iC
        });
      return (0, uC.jsxs)(uC.Fragment, {
        children: [DC("left"), (0, uC.jsxs)("div", {
          className: PC()("CodeEditorCentre", {
            HoldsWorld: [...ZC.top, ...ZC.bottom].some((CC => CC.ids.includes("worldView")))
          }),
          children: [DC("top"), (0, uC.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: wC
          }), DC("bottom")]
        }), DC("right"), UC && (0, uC.jsx)(Wz, {
          drag: UC
        }), vC.map((CC => (0, uF.createPortal)(pC(CC).content, HC(CC), CC)))]
      })
    }

    function qz(CC) {
      let {
        label: FC,
        hint: zC
      } = CC;
      return (0, uC.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, uC.jsx)("span", {
          children: FC
        }), (0, uC.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: zC
        })]
      })
    }

    function dz(CC) {
      let {
        label: FC,
        hint: zC,
        checked: IC,
        onChange: wC
      } = CC;
      return (0, uC.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, uC.jsx)(qz, {
          label: FC,
          hint: zC
        }), (0, uC.jsx)(xF.c, {
          checked: IC,
          onChange: CC => {
            wC(CC.target.checked)
          }
        })]
      })
    }

    function hz(CC) {
      let {
        setting: FC,
        label: zC,
        hint: IC
      } = CC;
      const [wC, cC] = (0, QF.B)(FC);
      return (0, uC.jsx)(dz, {
        label: zC,
        hint: IC,
        checked: wC,
        onChange: cC
      })
    }

    function Tz() {
      const {
        t: CC
      } = (0, WC.D)(), FC = (0, bF.b)(), zC = (0, bF.e)();
      return FC ? (0, uC.jsx)(uC.Fragment, {
        children: ["logs", "errors"].map((IC => {
          var wC;
          const cC = RF.o[IC],
            gC = FC.state.rules.find((CC => CC.key === cC));
          return gC ? (0, uC.jsx)(dz, {
            label: CC("logs" === IC ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: CC("codeEditorConsole:inChatHint"),
            checked: null !== (wC = zC.get(cC)) && void 0 !== wC ? wC : !0 === gC.value,
            onChange: CC => {
              zC.hold(cC, CC, FC.send({
                type: "setRule",
                key: cC,
                value: CC
              }, `rule:${cC}`))
            }
          }, cC) : null
        }))
      }) : null
    }

    function Bz() {
      const {
        t: CC
      } = (0, WC.D)(), {
        reset: FC
      } = Qz();
      return FC ? (0, uC.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, uC.jsx)(qz, {
          label: CC("codeEditorPanels:panelLayout"),
          hint: CC("codeEditorPanels:panelLayoutHint")
        }), (0, uC.jsx)(tC.k, {
          className: "CodeEditorButton",
          onClick: FC,
          children: CC("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function Xz(CC) {
      let {
        engine: FC,
        onSetEngine: zC,
        aiHints: IC,
        isWorldCode: wC,
        variation: cC
      } = CC;
      const {
        t: gC
      } = (0, WC.D)(), [yC] = (0, QF.B)(QF.j), {
        answer: kC,
        hasPlayer: GC
      } = (0, EF.e)(ZF.j);
      return (0, uC.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, uC.jsx)(zF.c, {
          children: gC("codeEditor:moreOptions")
        }), FC && (0, uC.jsx)(dz, {
          label: gC("codeEditorEngine:toggle"),
          hint: gC("codeEditorEngine:toggleHint"),
          checked: "ses" === FC,
          onChange: CC => {
            zC(CC ? "ses" : "quickjs")
          }
        }), IC && (0, uC.jsx)(dz, {
          label: gC("codeEditorAiHints:toggle"),
          hint: gC("codeEditorAiHints:toggleHint"),
          checked: IC.shown,
          onChange: IC.setShown
        }), IC && GC && (0, uC.jsx)(dz, {
          label: gC("aiHelperSafetyCheck:toggle"),
          hint: gC("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === kC,
          onChange: DF.h
        }), IC && QF.j.canChange && (0, uC.jsx)(dz, {
          label: gC("codeEditorAiKeySafetyCheck:toggle"),
          hint: gC("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: yC,
          onChange: DF.e
        }), (0, uC.jsx)(hz, {
          setting: QF.q,
          label: gC("codeEditorConsole:errorNotes"),
          hint: gC("codeEditorConsole:errorNotesHint")
        }), (0, uC.jsx)(hz, {
          setting: QF.v,
          label: gC("codeEditorConsole:logNotes"),
          hint: gC("codeEditorConsole:logNotesHint")
        }), wC && (0, uC.jsx)(hz, {
          setting: QF.y,
          label: gC("codeEditorWhatRan:toggle"),
          hint: gC("codeEditorWhatRan:toggleHint")
        }), (0, uC.jsx)(Tz, {}), (0, uC.jsx)(Bz, {}), cC && (0, uC.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, uC.jsx)(OF.g, {
            label: "codeEditor:variationLabel",
            children: (0, uC.jsx)(tF.e, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: cC.name,
              onValueChange: cC.setName,
              onEnter: cC.reload
            })
          }), (0, uC.jsx)(tC.K, {
            className: "CodeEditorButton",
            onClick: cC.reload,
            children: gC("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var mz = zC(1889),
      Lz = zC(39776),
      lz = zC(39784);

    function ez(CC) {
      let {
        close: FC
      } = CC;
      const {
        t: zC
      } = (0, WC.D)(), IC = [{
        name: zC("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: zC("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: zC("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, uC.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, uC.jsx)(zF.c, {
          children: zC("codeEditor:tutorialsTitle")
        }), (0, uC.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: IC.map((CC => (0, uC.jsx)(tC.h, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              FC(), (0, lz.O)(CC.tutorial)
            },
            children: CC.name
          }, CC.tutorial)))
        })]
      })
    }
    var sz = zC(53);

    function jz() {
      const {
        t: CC
      } = (0, WC.D)();
      return (0, uC.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, uC.jsx)("p", {
          children: CC("winterGameJam:enter")
        }), (0, uC.jsx)("p", {
          children: CC("winterGameJam:prize")
        })]
      })
    }

    function Kz(CC) {
      let {
        onPublish: FC
      } = CC;
      return QC.NotificationProvider.showCustomPopup({
        body: CC => (0, uC.jsx)(EC.g, {
          className: "WinterGameJamPopup",
          title: "winterGameJam:title",
          subtitle: (0, uC.jsx)(jz, {}),
          confirm: {
            text: "winterGameJam:publish",
            onClick: () => {
              CC(), FC()
            }
          }
        }),
        unlockPointerKey: "winterGameJam",
        middleScreenPopupContainerClassName: lC.c
      })
    }
    const Yz = "winterGameJamPopupShown",
      rz = ["welcome", "docsOverview", "aiHelperOverview"];

    function Az(CC) {
      let {
        onExport: FC
      } = CC;
      const {
        t: zC
      } = (0, WC.D)(), wC = (0, IC.useRef)(null), cC = (0, IC.useRef)(FC);
      cC.current = FC;
      const gC = () => {
        sz.k.setItem(Yz, !0), wC.current = Kz({
          onPublish: () => {
            cC.current("Holiday")
          }
        })
      };
      return (0, IC.useEffect)((() => {
        const CC = () => {
          !0 === sz.k.getItem(Yz) || rz.some((CC => null !== (0, lz.o)(CC))) || QC.NotificationProvider.hasPopup() || gC()
        };
        let FC = setTimeout(CC, 0);
        const zC = () => {
            clearTimeout(FC), FC = setTimeout(CC, 0)
          },
          IC = (0, lz.P)(zC),
          cC = QC.NotificationProvider.subscribePopupChanges(zC);
        return () => {
          var CC;
          clearTimeout(FC), IC(), cC(), null === (CC = wC.current) || void 0 === CC || CC.tearDownNotification()
        }
      }), []), (0, uC.jsxs)(tC.h, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: zC("winterGameJam:button"),
        onClick: gC,
        children: [(0, uC.jsx)(ZC.d, {
          name: "snowflake"
        }), (0, uC.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: zC("winterGameJam:button")
        })]
      })
    }
    var oz = zC(862),
      CI = zC(2715),
      FI = zC(43051),
      zI = zC(3944);
    const II = (0, IC.forwardRef)((function(CC, FC) {
      let {
        value: zC,
        onChange: IC,
        onSubmit: wC,
        placeholder: cC,
        maxLength: gC,
        rows: yC = 2,
        allowNewLines: kC = !1,
        onKeyDown: GC,
        before: vC
      } = CC;
      const {
        t: pC
      } = (0, WC.D)(), nC = "" !== zC.trim(), MC = () => {
        nC && wC()
      };
      return (0, uC.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [vC, (0, uC.jsx)("textarea", {
          ref: FC,
          className: "PanelPromptInput",
          value: zC,
          maxLength: gC,
          rows: yC,
          placeholder: cC,
          spellCheck: !1,
          autoComplete: "off",
          onChange: CC => {
            IC(kC ? CC.target.value : CC.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: CC => {
            (0, Rz.e)(CC.nativeEvent) ? CC.stopPropagation(): "Escape" !== CC.key && (CC.stopPropagation(), null === GC || void 0 === GC || GC(CC), CC.defaultPrevented || "Enter" !== CC.key || kC && CC.shiftKey || (CC.preventDefault(), MC()))
          }
        }), (0, uC.jsx)(tC.h, {
          className: "PanelPromptSend",
          disabled: !nC,
          onClick: MC,
          ariaLabel: pC("codeEditorPanels:send"),
          children: (0, uC.jsx)(ZC.d, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function wI(CC) {
      let {
        inputRef: FC
      } = CC;
      const {
        t: zC
      } = (0, WC.D)(), {
        messages: wC,
        reportedPlayers: cC,
        channel: gC
      } = (0, zI.l)(), [yC, kC] = (0, IC.useState)(""), GC = (0, IC.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, uC.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, uC.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, uC.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: zC("codeEditorChat:title")
          })
        }), 0 === wC.length ? (0, uC.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: zC("codeEditorChat:empty")
        }) : (0, uC.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, uC.jsx)(FI.c, {
            messages: wC,
            reportedPlayers: cC
          })
        }), (0, uC.jsx)(II, {
          ref: FC,
          value: yC,
          onChange: kC,
          onSubmit: () => {
            (0, zI.i)(yC), kC(""), GC.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: xC.Bc,
          rows: 1,
          placeholder: gC ? zC("touchOnly" === (0, oz.d)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: gC.channelName
          }) : zC("codeEditorChat:placeholder"),
          before: gC && (0, uC.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: gC.elementBgColor
            },
            onClick: () => {
              zI.b.selectNextChannel(), FC.current.focus()
            },
            children: (0, uC.jsx)(CI.d, {
              text: gC.elementContent
            })
          }),
          onKeyDown: CC => {
            const FC = yC === GC.current.text;
            if ("ArrowUp" !== CC.key && "ArrowDown" !== CC.key || !FC && "" !== yC) "Tab" === CC.key && !CC.shiftKey && gC && (CC.preventDefault(), zI.b.selectNextChannel());
            else {
              CC.preventDefault();
              const zC = FC ? GC.current.stepsBack : 0;
              GC.current = (0, zI.h)(zC + ("ArrowUp" === CC.key ? 1 : -1)), kC(GC.current.text)
            }
          }
        })]
      })
    }
    var cI = zC(29),
      gI = zC(2719),
      yI = zC(1701);

    function kI(CC) {
      const FC = Math.round(CC.left),
        zC = Math.round(CC.top);
      return {
        left: FC,
        top: zC,
        width: Math.round(CC.right) - FC,
        height: Math.round(CC.bottom) - zC
      }
    }
    class GI {
      constructor(CC, FC, zC) {
        this.measure = CC, this.apply = FC, this.now = zC, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var CC, FC;
        return null !== (CC = null === (FC = this.last) || void 0 === FC ? void 0 : FC.rect) && void 0 !== CC ? CC : null
      }
      sync() {
        const CC = kI(this.measure());
        if (CC.width <= 0 || CC.height <= 0) return;
        const FC = this.now(),
          zC = this.last;
        let IC = {
          width: CC.width,
          height: CC.height
        };
        null === zC || CC.width === zC.rect.width && CC.height === zC.rect.height || (this.resizing = FC - this.resizedAt < 100, this.resizedAt = FC);
        const wC = null !== zC && this.resizing && FC - this.resizedAt < 100 && (CC.width !== zC.bufferSize.width || CC.height !== zC.bufferSize.height);
        wC && (this.stretchedAt ??= FC), wC && FC - this.stretchedAt < 250 ? IC = zC.bufferSize : this.stretchedAt = null;
        const cC = {
          rect: CC,
          bufferSize: IC
        };
        var gC, yC;
        null !== zC && (yC = cC, (gC = zC).rect.left === yC.rect.left && gC.rect.top === yC.rect.top && gC.rect.width === yC.rect.width && gC.rect.height === yC.rect.height && gC.bufferSize.width === yC.bufferSize.width && gC.bufferSize.height === yC.bufferSize.height) || (this.last = cC, this.apply(cC))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function vI(CC) {
      const {
        style: FC
      } = document.documentElement;
      for (const [zC, IC] of [
          ["--worldViewLeft", null === CC || void 0 === CC ? void 0 : CC.left],
          ["--worldViewTop", null === CC || void 0 === CC ? void 0 : CC.top],
          ["--worldViewWidth", null === CC || void 0 === CC ? void 0 : CC.width],
          ["--worldViewHeight", null === CC || void 0 === CC ? void 0 : CC.height]
        ]) void 0 === IC ? FC.removeProperty(zC) : FC.setProperty(zC, `${IC}px`)
    }

    function pI(CC, FC, zC) {
      const wC = (0, IC.useRef)(FC);
      wC.current = FC;
      const cC = (0, IC.useRef)(null);
      (0, IC.useLayoutEffect)((() => {
        if (!zC) return;
        const FC = new GI((() => CC.current.getBoundingClientRect()), (CC => {
          var FC;
          "none" !== wC.current && vI(null !== (FC = null === CC || void 0 === CC ? void 0 : CC.rect) && void 0 !== FC ? FC : null);
          (0, yI.xb)().setGameView(CC)
        }), (() => performance.now()));
        cC.current = FC, FC.sync();
        const IC = (0, yI.ob)((() => {
          FC.sync()
        }));
        return () => {
          IC(), cI.b.set({
            worldPanelHud: null
          }), FC.stop(), cC.current = null
        }
      }), [CC, zC]), (0, IC.useLayoutEffect)((() => {
        const CC = cC.current;
        CC && (CC.sync(), vI("none" === FC ? null : CC.rect), cI.b.set({
          worldPanelHud: FC
        }))
      }), [FC, zC])
    }
    var nI = zC(1694);

    function MI(CC) {
      return (0, nI.s)().some((FC => FC !== CC))
    }

    function NI(CC, FC) {
      const [zC, wC] = (0, IC.useState)("none"), cC = (0, IC.useRef)("none"), [yC, kC] = (0, IC.useState)(!1), GC = CC => {
        cC.current = CC, wC(CC)
      }, vC = (0, IC.useCallback)((() => {
        const zC = cC.current;
        "none" !== zC && (GC("none"), (0, nI.v)(FC.request), "mouse" === zC && CC())
      }), [CC, FC]), pC = (0, IC.useCallback)((CC => {
        MI(FC.request) ? kC(!0) : (GC("mouse" === CC && "touchOnly" !== (0, oz.d)() ? "mouse" : "touch"), (0, nI.t)(FC.request))
      }), [FC]);
      return (0, gC.d)("pointerLockUpdate", (CC => {
        CC && "touch" === cC.current && "touchOnly" !== (0, oz.d)() ? GC("mouse") : CC || "mouse" !== cC.current || vC()
      })), (0, IC.useEffect)((() => {
        if (!yC) return;
        const CC = () => {
          MI(FC.request) || kC(!1)
        };
        return CC(), (0, nI.n)(CC)
      }), [yC, FC]), Oz("none" !== zC, vC), (0, IC.useEffect)((() => {
        if ("none" === zC) return;
        const CC = CC => {
          (0, Rz.j)(CC.target) && vC()
        };
        return document.addEventListener("focusin", CC), () => {
          document.removeEventListener("focusin", CC)
        }
      }), [zC, vC]), (0, IC.useEffect)((() => (document.addEventListener("pointerlockerror", vC), () => {
        document.removeEventListener("pointerlockerror", vC)
      })), [vC]), (0, IC.useEffect)((() => () => {
        "none" !== cC.current && FC.wanted() && (0, nI.v)(FC.request)
      }), [FC]), {
        control: zC,
        take: pC,
        release: vC,
        blocked: yC
      }
    }

    function iI(CC, FC) {
      return CC.map((CC => FC ? String(CC) : CC.toFixed(1))).join(", ")
    }

    function tI(CC) {
      let {
        freeCamera: FC,
        picking: zC,
        hovered: wC
      } = CC;
      const {
        t: cC
      } = (0, WC.D)(), gC = (0, IC.useRef)(null), kC = (0, IC.useRef)(null);
      return (0, IC.useEffect)((() => {
        const CC = (CC, FC) => {
            CC.textContent !== FC && (CC.textContent = FC)
          },
          zC = () => {
            const zC = FC ? yC.gameBridge.lookup("freeCameraPos", null) : null;
            CC(gC.current, iI(null !== zC && void 0 !== zC ? zC : yC.gameBridge.lookup("localPos", null), !1));
            const IC = yC.gameBridge.lookup("targetedBlockPos", null);
            CC(kC.current, IC ? iI(IC, !0) : "-")
          };
        return zC(), (0, yI.sb)(zC)
      }), [FC]), (0, uC.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, uC.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: cC(FC ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, uC.jsx)("span", {
          ref: gC
        }), (0, uC.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: cC("codeEditorWorld:lookingAt")
        }), (0, uC.jsx)("span", {
          ref: kC,
          hidden: zC
        }), zC && (0, uC.jsxs)(uC.Fragment, {
          children: [(0, uC.jsx)("span", {
            children: wC ? iI(wC.pos, !0) : "-"
          }), wC && (0, uC.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: wC.name
          })]
        })]
      })
    }
    var JI = zC(43319),
      fI = zC(2020);

    function UI(CC) {
      const FC = CC.currentTarget.getBoundingClientRect();
      return {
        x: (CC.clientX - FC.left) / FC.width,
        y: (CC.clientY - FC.top) / FC.height
      }
    }

    function SI(CC) {
      const [FC, zC] = (0, IC.useState)(!1), [wC, cC] = (0, IC.useState)(null), gC = (0, IC.useRef)(null);
      (0, IC.useEffect)((() => {
        if (!FC) return;
        let CC = null,
          zC = null,
          IC = 1 / 0;
        const wC = (0, yI.pb)((FC => {
          IC += FC;
          const wC = gC.current;
          if (wC === zC && IC < 100) return;
          zC = wC, IC = 0;
          const kC = wC && yC.gameBridge.lookup("blockAtViewPoint", wC);
          var GC, vC;
          (GC = kC) === (vC = CC) || null !== GC && null !== vC && GC.name === vC.name && (0, JI.i)(GC.pos, vC.pos) && (0, JI.i)(GC.normal, vC.normal) || (CC = kC, cC(kC), yC.gameBridge.send("setBlockHighlight", kC))
        }));
        return () => {
          wC(), null !== CC && yC.gameBridge.send("setBlockHighlight", null), cC(null)
        }
      }), [FC]);
      const kC = (0, IC.useCallback)((() => {
        zC(!1)
      }), []);
      Oz(FC, kC);
      const GC = IC => {
          if (!FC) return;
          const wC = yC.gameBridge.lookup("blockAtViewPoint", UI(IC));
          null !== wC && (zC(!1), CC(wC.pos))
        },
        vC = FC ? (0, fI.d)(GC, "pointerup") : null,
        pC = {
          onPointerDown: CC => {
            null === vC || void 0 === vC || vC.onPointerDown(CC)
          },
          onPointerMove: CC => {
            gC.current = UI(CC)
          },
          onPointerLeave: () => {
            gC.current = null
          },
          onPointerUp: null === vC || void 0 === vC ? void 0 : vC.onPointerUp,
          onClick: CC => {
            "pointerType" in CC.nativeEvent && "touch" === CC.nativeEvent.pointerType || GC(CC)
          }
        };
      return {
        picking: FC,
        setPicking: zC,
        hovered: wC,
        slotHandlers: pC
      }
    }

    function PI(CC) {
      yC.gameBridge.send("setFreeCameraMovesFly", CC)
    }

    function WI() {
      const {
        allowed: CC,
        movesFly: FC
      } = (0, vC.k)("freeCamera"), zC = (0, IC.useRef)(FC), wC = (0, IC.useRef)(FC);
      return wC.current !== FC && (wC.current = FC, zC.current = FC), (0, IC.useEffect)((() => () => {
        zC.current && PI(!1)
      }), []), {
        allowed: CC,
        on: FC,
        toggle: () => {
          zC.current = !FC, PI(!FC)
        }
      }
    }

    function VI(CC) {
      let {
        shown: FC,
        inView: zC,
        setShown: wC,
        canInsertCode: gC,
        unlock: yC
      } = CC;
      const {
        t: kC
      } = (0, WC.D)(), {
        isTouchScreen: GC
      } = (0, cI.q)(["isTouchScreen"]), pC = (0, IC.useRef)(null), nC = (0, IC.useCallback)((() => {
        var CC;
        null === (CC = pC.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === CC || CC.focus()
      }), []), {
        control: MC,
        take: NC,
        release: JC,
        blocked: fC
      } = NI(nC, yC), UC = (0, qF.q)(dF.f);
      (0, IC.useEffect)((() => {
        "touch" !== MC || "shown" !== FC || UC ? "none" === MC && "expanded" === FC && wC("shown") : wC("expanded")
      }), [MC, UC]), pI(pC, "touch" === MC ? "touchControls" : "none", zC), (0, IC.useEffect)((() => {
        zC || JC()
      }), [zC, JC]);
      const {
        picking: SC,
        setPicking: VC,
        hovered: aC,
        slotHandlers: {
          onPointerDown: HC,
          ...RC
        }
      } = SI((CC => {
        cC.k.sp("CodeEditorInsertText", {
          text: `[${CC.join(", ")}]`,
          focus: !GC
        }), (0, dF.f)() && wC("hidden")
      })), OC = WI(), bC = (0, iC.l)("hideCoordinates"), xC = (0, vC.k)("localPlayerAlive"), EC = !xC || fC;
      (0, IC.useEffect)((() => {
        xC || JC()
      }), [xC, JC]), (0, IC.useEffect)((() => {
        !EC && gC && zC || VC(!1)
      }), [EC, gC, zC, VC]);
      const QC = OC.on ? tC.q : tC.h,
        DC = SC ? tC.q : tC.h;
      return (0, uC.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, uC.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, uC.jsx)("span", {
            className: "WorldPanelTitle",
            children: kC("codeEditorWorld:title")
          }), "touch" === MC && !UC && (0, uC.jsx)(tC.h, {
            className: "WorldPanelButton",
            onClick: JC,
            children: kC("codeEditorWorld:backToCode")
          }), !EC && OC.allowed && !GC && (0, uC.jsx)(mz.g, {
            tooltipInner: kC("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, uC.jsx)(QC, {
              className: "WorldPanelButton",
              ariaPressed: OC.on,
              ariaLabel: kC("codeEditorWorld:freeCamera"),
              onClick: OC.toggle,
              children: (0, uC.jsx)(ZC.d, {
                name: "video"
              })
            })
          }), !EC && gC && (0, uC.jsx)(mz.g, {
            tooltipInner: kC("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, uC.jsxs)(DC, {
              className: "WorldPanelButton",
              ariaPressed: SC,
              onClick: () => {
                JC(), VC(!SC)
              },
              children: [(0, uC.jsx)(ZC.d, {
                name: "crosshairs"
              }), kC("codeEditorWorld:pick")]
            })
          })]
        }), !bC && (0, uC.jsx)(tI, {
          freeCamera: OC.on,
          picking: SC,
          hovered: aC
        }), (0, uC.jsxs)("div", {
          ref: pC,
          className: PC()("WorldPanelSlot", {
            TouchControl: "touch" === MC,
            Picking: SC
          }),
          onPointerDown: CC => {
            0 !== CC.button || EC || SC || NC(CC.pointerType), HC(CC)
          },
          ...RC,
          children: [!EC && !SC && (0, uC.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !EC && "touch" !== MC && (0, uC.jsxs)("div", {
            className: "WorldPanelHint",
            children: [SC && kC(GC ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !SC && "none" === MC && !OC.on && kC(GC ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !SC && "none" === MC && OC.on && kC("codeEditorWorld:clickToFly"), "mouse" === MC && (0, uC.jsxs)(uC.Fragment, {
              children: [(0, uC.jsx)(gI.b, {
                noaAction: "OpenLobbyLeaderboard"
              }), kC("codeEditorWorld:backToCode")]
            })]
          }), EC && (0, uC.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, uC.jsx)("span", {
              children: kC(xC ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, uC.jsx)(tC.h, {
              onClick: Hz.i,
              children: kC("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var aI = zC(5950),
      HI = zC(5718),
      RI = zC(43322),
      OI = zC(43329);

    function bI(CC) {
      return "notStarted" === CC.verdict || "failed" === CC.verdict || "notRun" === CC.verdict
    }

    function xI(CC, FC) {
      return "pending" === FC.verdict ? CC("codeEditorConsole:blockRunPending", {
        n: FC.id
      }) : "failed" === FC.verdict ? CC("codeEditorConsole:blockRunFailed", {
        n: FC.id
      }) : "notRun" === FC.verdict ? void 0 === FC.reason ? CC("codeEditorConsole:blockRunNotRun", {
        n: FC.id
      }) : CC("codeEditorConsole:blockRunNotRunBecause", {
        n: FC.id,
        reason: FC.reason
      }) : CC("codeEditorConsole:blockRunRan", {
        n: FC.id
      })
    }

    function ZI(CC, FC) {
      return "pending" === FC.verdict ? CC("codeEditorConsole:runPending", {
        n: FC.id
      }) : bI(FC) ? CC("failed" === FC.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: FC.id
      }) : "unchanged" === FC.verdict ? CC("codeEditorConsole:runUnchanged", {
        n: FC.id
      }) : FC.callbacks.length > 0 ? CC("codeEditorConsole:runRunning", {
        n: FC.id,
        callbacks: FC.callbacks.join(", ")
      }) : CC("codeEditorConsole:runRunningNoCallbacks", {
        n: FC.id
      })
    }
    const EI = (0, IC.memo)((function(CC) {
      let {
        entry: FC,
        goToLine: zC
      } = CC;
      const {
        t: wC
      } = (0, WC.D)(), [cC, gC] = (0, IC.useState)(!1), yC = (0, RF.l)(FC.kind), {
        location: kC
      } = FC;
      return (0, uC.jsxs)("div", {
        className: PC()("ConsoleRow", {
          ConsoleRowError: yC,
          ConsoleRowNotice: "notice" === FC.kind,
          ConsoleRowResult: "result" === FC.kind
        }),
        children: [(0, uC.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== FC.callback && (0, uC.jsx)("span", {
            className: "ConsoleRowCallback",
            children: FC.callback
          }), (0, uC.jsx)("span", {
            className: "ConsoleRowText",
            children: yC ? (0, RI.c)(FC.text, void 0, void 0 === FC.callback).text : FC.text
          }), FC.count > 1 && (0, uC.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": wC("codeEditorConsole:repeats", {
              count: FC.count
            }),
            children: ["\xd7", FC.count]
          }), kC && (0, uC.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": FC.codeBlock ? wC("codeEditorConsole:goToBlockLine", {
              line: kC.line
            }) : wC("codeEditorConsole:goToLine", {
              path: kC.path,
              line: kC.line
            }),
            onClick: () => {
              zC(kC)
            },
            children: FC.codeBlock ? wC("codeEditorConsole:blockLine", {
              line: kC.line
            }) : `${kC.path}:${kC.line}`
          }), yC && (0, uC.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": cC,
            onClick: () => {
              gC(!cC)
            },
            children: wC(cC ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), cC && (0, uC.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: FC.text
        })]
      })
    }));

    function QI(CC) {
      var FC;
      let {
        state: zC,
        filter: wC,
        codeBlock: cC,
        goToLine: gC
      } = CC;
      const {
        t: yC
      } = (0, WC.D)(), kC = (0, IC.useRef)(null), GC = (0, IC.useRef)(!0), vC = (0, IC.useRef)(0);
      (0, IC.useLayoutEffect)((() => {
        const CC = kC.current;
        GC.current && (CC.scrollTop = CC.scrollHeight)
      }), [zC.entries, zC.runs, wC]), (0, IC.useEffect)((() => {
        const CC = kC.current,
          FC = new ResizeObserver((() => {
            GC.current && (CC.scrollTop = CC.scrollHeight)
          }));
        return FC.observe(CC), () => {
          FC.disconnect()
        }
      }), []);
      const pC = new Map;
      for (const IC of zC.entries) {
        if (!(0, OI.b)(IC, wC)) continue;
        const CC = pC.get(IC.runId);
        CC ? CC.push(IC) : pC.set(IC.runId, [IC])
      }
      const nC = CC => (0, uC.jsx)(EI, {
        entry: CC,
        goToLine: gC
      }, CC.id);
      return (0, uC.jsx)("div", {
        className: "ConsoleListView",
        children: (0, uC.jsxs)("div", {
          ref: kC,
          className: "ConsoleList",
          onScroll: CC => {
            const FC = CC.currentTarget,
              zC = FC.scrollTop < vC.current;
            vC.current = FC.scrollTop, GC.current = FC.scrollHeight - FC.scrollTop - FC.clientHeight < 8 || GC.current && !zC
          },
          children: [(null !== (FC = pC.get(0)) && void 0 !== FC ? FC : []).map(nC), zC.runs.map((CC => {
            var FC;
            return (0, uC.jsxs)(IC.Fragment, {
              children: [(0, uC.jsx)("div", {
                className: PC()("ConsoleRunDivider", {
                  ConsoleRunFailed: bI(CC)
                }),
                children: cC ? xI(yC, CC) : ZI(yC, CC)
              }), (null !== (FC = pC.get(CC.id)) && void 0 !== FC ? FC : []).map(nC)]
            }, CC.id)
          }))]
        })
      })
    }

    function DI(CC) {
      let {
        store: FC,
        codeBlock: zC,
        run: wC,
        goToLine: cC
      } = CC;
      const {
        t: gC
      } = (0, WC.D)(), yC = (0, HI.d)(FC), [kC, GC] = (0, IC.useState)("all"), vC = 0 === yC.entries.length && 0 === yC.runs.length;
      return (0, uC.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, uC.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, uC.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: gC("codeEditorConsole:title")
          }), wC && (0, uC.jsx)(mz.g, {
            tooltipInner: gC(zC ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, uC.jsxs)(tC.q, {
              className: "CodeEditorConsoleButton",
              onClick: wC,
              children: [(0, uC.jsx)(ZC.d, {
                name: "play"
              }), gC("codeEditorConsole:run")]
            })
          }), (0, uC.jsx)(mz.g, {
            tooltipInner: gC("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, uC.jsx)(tC.h, {
              className: "CodeEditorConsoleButton",
              ariaLabel: gC("codeEditorConsole:clear"),
              onClick: () => {
                FC.clear()
              },
              children: (0, uC.jsx)(ZC.d, {
                name: "trash-can"
              })
            })
          })]
        }), (0, uC.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, uC.jsx)(aI.d, {
            options: [{
              value: "all",
              label: gC("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: gC("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: gC("codeEditorConsole:filterLogs")
            }],
            value: kC,
            onChange: GC,
            ariaLabel: gC("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), vC && (0, uC.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: gC(wC ? zC ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !vC && (0, uC.jsx)(QI, {
          state: yC,
          filter: kC,
          codeBlock: zC,
          goToLine: cC
        })]
      })
    }
    var uI = zC(43336);

    function qI(CC, FC, zC) {
      var IC, wC;
      if (!FC) {
        let CC = 0;
        return uI.i.subscribeErrors((FC => {
          let {
            mine: IC,
            runId: wC
          } = FC;
          IC && wC !== CC && !(0, dF.f)() && (CC = wC, zC())
        }))
      }
      let cC = null !== (IC = null === (wC = CC.getState().runs.at(-1)) || void 0 === wC ? void 0 : wC.id) && void 0 !== IC ? IC : 0;
      return CC.subscribe((() => {
        const FC = CC.getState().runs.at(-1);
        "failed" !== (null === FC || void 0 === FC ? void 0 : FC.verdict) || FC.id === cC || (0, dF.f)() || (cC = FC.id, zC())
      }))
    }

    function dI(CC) {
      let {
        store: FC,
        codeBlock: zC,
        run: wC,
        goToLine: cC
      } = CC;
      const [gC, yC] = (0, QF.B)(QF.m), kC = null !== FC && gC, GC = (0, IC.useCallback)((() => {
        yC(!0), zz("console")
      }), [yC]), vC = (0, IC.useCallback)((() => {
        yC(!1)
      }), [yC]), pC = (0, IC.useCallback)((() => {
        gC ? vC() : GC()
      }), [gC, vC, GC]);
      (0, IC.useEffect)((() => {
        if (null !== FC) return qI(FC, zC, GC)
      }), [FC, zC, GC]);
      const nC = (0, IC.useCallback)((CC => {
        let {
          path: FC,
          line: zC,
          column: IC
        } = CC;
        cC(FC, zC, void 0 === IC ? void 0 : IC - 1)
      }), [cC]);
      return {
        shown: kC,
        toggle: pC,
        close: vC,
        render: () => FC && (0, uC.jsx)(DI, {
          store: FC,
          codeBlock: zC,
          run: wC,
          goToLine: nC
        })
      }
    }
    var hI = zC(3995),
      TI = zC(43016),
      BI = zC(43360),
      XI = zC(43345),
      mI = zC(43354);

    function LI(CC) {
      return CC.join(",")
    }
    const lI = {
      entries: [],
      runs: [],
      activity: null
    };
    class eI {
      constructor() {
        this.state = lI, this.nextRunId = 1, this.merger = new XI.d, this.listeners = new Set, this.getState = () => this.state, this.subscribe = CC => (this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const CC = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((FC => FC === CC || (0, OI.f)(FC)))
          })
        }
      }
      startRun(CC) {
        this.merger.forgetRepeats();
        const FC = {
            id: this.nextRunId++,
            startedAt: CC,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          zC = [...this.state.runs, FC],
          IC = zC.length > 50 ? zC[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === IC ? zC : zC.slice(1),
          entries: null === IC ? this.state.entries : this.state.entries.filter((CC => CC.runId > IC))
        }), FC
      }
      settle(CC, FC) {
        const zC = this.state.runs.find((FC => {
          let {
            id: zC
          } = FC;
          return zC === CC
        }));
        zC && (0, OI.f)(zC) && this.setState({
          ...this.state,
          runs: this.state.runs.map((CC => CC === zC ? {
            ...CC,
            ...FC
          } : CC))
        })
      }
      addLine(CC, FC, zC) {
        var IC, wC, cC;
        const gC = null === (IC = FC.codeBlock) || void 0 === IC ? void 0 : IC.line,
          yC = void 0 === gC ? FC : {
            ...FC,
            location: {
              path: BI.b,
              line: gC
            }
          },
          kC = null !== (wC = null === (cC = this.state.runs.at(-1)) || void 0 === cC ? void 0 : cC.id) && void 0 !== wC ? wC : 0,
          {
            entries: GC,
            runs: vC
          } = this.merger.add(this.state.entries, this.state.runs, yC, CC, kC, zC);
        this.setState({
          ...this.state,
          entries: GC,
          runs: vC
        })
      }
      setState(CC) {
        this.state = CC;
        for (const FC of this.listeners) FC()
      }
    }
    const sI = new class {
      constructor(CC) {
        this.deps = CC, this.blocks = new Map, this.leaveArmed = !1, CC.source.subscribeChat((CC => {
          this.addLine(CC)
        })), CC.source.subscribeRuns((CC => {
          this.settleRun(CC)
        }))
      }
      forBlock(CC) {
        return this.blockAt(CC)
      }
      startRun(CC) {
        const FC = this.blockAt(CC),
          zC = FC.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          FC.settle(zC.id, {
            verdict: "notRun"
          })
        }), uI.e), zC.id
      }
      blockAt(CC) {
        this.armLeave();
        const FC = LI(CC);
        let zC = this.blocks.get(FC);
        return zC || (zC = new eI, this.blocks.set(FC, zC)), zC
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(CC) {
        var FC;
        null === (FC = this.blocks.get(LI(CC.pos))) || void 0 === FC || FC.settle(CC.runId, {
          verdict: CC.verdict,
          ..."notRun" === CC.verdict && null !== CC.reason ? {
            reason: CC.reason
          } : {}
        })
      }
      addLine(CC) {
        let {
          content: FC,
          worldCodeOutput: zC
        } = CC;
        var IC;
        null !== zC && void 0 !== zC && zC.codeBlock && (null === (IC = this.blocks.get(LI(zC.codeBlock.pos))) || void 0 === IC || IC.addLine((0, hI.i)(FC), zC, this.deps.now()))
      }
    }({
      source: new mI.b,
      onNextLeave: TI.c,
      now: Date.now,
      setTimeout: (CC, FC) => {
        window.setTimeout(CC, FC)
      }
    });
    var jI = zC(1470);

    function KI(CC) {
      let {
        place: FC,
        children: zC
      } = CC;
      return FC === ((0, qF.q)(jI.s) ? "row" : "bar") ? (0, uC.jsx)(uC.Fragment, {
        children: zC
      }) : null
    }

    function YI(CC) {
      let {
        Un: FC,
        setWorld: zC,
        toggleWorld: IC,
        aiShown: wC,
        closeAi: cC
      } = CC;
      const {
        t: gC
      } = (0, WC.D)(), yC = wC ? "ai" : "hidden" !== FC ? "world" : "code", kC = [{
        value: "code",
        label: gC("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: gC("codeEditorWorld:title")
      }];
      wC && kC.push({
        value: "ai",
        label: gC("codeEditorWorld:aiPane")
      });
      return (0, uC.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, uC.jsx)(aI.d, {
          options: kC,
          value: yC,
          onChange: CC => {
            "world" !== CC ? (wC && cC(), zC("hidden")) : "hidden" === FC ? IC() : cC()
          },
          ariaLabel: gC("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var rI = zC(1654),
      AI = zC(3105);

    function oI(CC) {
      let {
        forceOpen: FC,
        children: zC
      } = CC;
      const {
        t: wC
      } = (0, WC.D)(), [cC, gC] = (0, IC.useState)(!1), yC = cC || FC, kC = (0, IC.useRef)(null), GC = (0, IC.useRef)(null), vC = (0, IC.useCallback)((() => {
        gC(!1)
      }), []);
      return (0, AI.d)(kC, vC), Oz(cC, vC), (0, rI.j)("popup", GC, vC, yC), (0, uC.jsxs)("div", {
        ref: kC,
        className: "CodeEditorWindowsMenu",
        children: [(0, uC.jsx)(mz.g, {
          tooltipInner: wC("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: yC,
          children: (0, uC.jsxs)(tC.K, {
            className: "CodeEditorButton",
            ariaExpanded: yC,
            onClick: () => {
              gC(!cC)
            },
            children: [wC("codeEditorPanels:windows"), (0, uC.jsx)(ZC.d, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), yC && (0, uC.jsx)(MC.d, {
          level: 3,
          surface: "raised",
          ref: GC,
          className: "CodeEditorWindowsList",
          children: zC
        })]
      })
    }
    const Cw = (0, IC.forwardRef)((function(CC, FC) {
      let {
        id: zC,
        shown: IC,
        toggle: wC,
        className: cC
      } = CC;
      const {
        t: gC
      } = (0, WC.D)();
      return (0, uC.jsxs)("label", {
        ref: FC,
        className: PC()("CodeEditorWindowEntry", cC),
        "data-pad-focusable": !0,
        children: [(0, uC.jsx)(ZC.d, {
          name: BF[zC]
        }), (0, uC.jsx)("span", {
          className: "CodeEditorWindowName",
          children: gC(TF[zC])
        }), (0, uC.jsx)(xF.c, {
          checked: IC,
          onChange: wC
        })]
      })
    }));

    function Fw(CC) {
      let {
        showAi: FC,
        showDocs: zC,
        showChat: wC,
        showConsole: cC,
        hideOtherRightPanels: gC
      } = CC;
      const [yC, kC] = (0, IC.useState)("hidden"), GC = (0, IC.useRef)(null), vC = (0, IC.useCallback)((() => {
        GC.current = null, kC((CC => "hidden" === CC ? CC : (0, dF.f)() ? "hidden" : "shown"))
      }), []);
      (0, IC.useEffect)((() => {
        (FC || zC) && vC()
      }), [FC, zC, vC]), (0, IC.useEffect)((() => {
        wC && vC()
      }), [wC, vC]), (0, IC.useEffect)((() => {
        cC && vC()
      }), [cC, vC]);
      const pC = "hidden" !== yC && (0, dF.f)();
      (0, IC.useLayoutEffect)((() => {
        if (pC) {
          const CC = document.activeElement;
          CC instanceof HTMLElement && CC.closest(".cm-content") && (GC.current = CC, CC.blur())
        } else {
          var CC;
          null === (CC = GC.current) || void 0 === CC || CC.focus(), GC.current = null
        }
      }), [pC]);
      const nC = (0, IC.useCallback)((() => {
        "hidden" === yC ? (kC("shown"), (0, dF.f)() && gC()) : kC("hidden")
      }), [yC, gC]);
      return {
        Un: yC,
        setWorld: kC,
        toggleWorld: nC
      }
    }
    var zw = zC(7384),
      Iw = zC(7295),
      ww = zC(1426),
      gw = zC(1435),
      yw = zC(39802),
      kw = zC(39800);
    const Gw = {
        request: nI.c,
        wanted: () => (0, gw.g)(ww.f.stack())
      },
      vw = {
        request: nI.e,
        wanted: () => null !== ww.f.topDialog()
      };
    var pw = zC(1977);

    function nw() {
      return (0, pw.h)({
        byPlayer: !0
      }), !0
    }

    function Mw(CC) {
      const FC = zC => {
        zC.code === CC && ("keyup" === zC.type ? (window.removeEventListener("keydown", FC, !0), window.removeEventListener("keyup", FC, !0)) : zC.repeat && zC.stopPropagation())
      };
      window.addEventListener("keydown", FC, !0), window.addEventListener("keyup", FC, !0)
    }

    function Nw(CC, FC) {
      const zC = (0, IC.useRef)(FC);
      zC.current = FC, (0, IC.useEffect)((() => {
        if (!CC) return;
        const FC = CC => {
          (0, Rz.j)(CC.target) && !(0, Rz.e)(CC) && (0, fC.w)(CC.code) && (CC.stopPropagation(), CC.preventDefault(), Mw(CC.code), zC.current())
        };
        window.addEventListener("keydown", FC, !0);
        const IC = (0, Hz.b)(nw);
        return () => {
          window.removeEventListener("keydown", FC, !0), IC()
        }
      }), [CC])
    }
    var iw = zC(43367),
      tw = zC(2028),
      Jw = zC(5089);
    const fw = (0, IC.lazy)((() => Promise.all([zC.e(371), zC.e(368), zC.e(370), zC.e(367), zC.e(121), zC.e(369), zC.e(142), zC.e(169), zC.e(366)]).then((() => zC(55332))))),
      Uw = (0, IC.lazy)((() => Promise.all([zC.e(116), zC.e(118), zC.e(119), zC.e(117), zC.e(373)]).then((() => zC(55500))))),
      Sw = (0, IC.lazy)((() => Promise.all([zC.e(371), zC.e(370), zC.e(121), zC.e(118), zC.e(119), zC.e(117), zC.e(369), zC.e(142), zC.e(130)]).then((() => zC(55509)))));

    function Pw(CC) {
      return yC.gameBridge.query("worldCodeAiChunk", CC)
    }

    function Ww() {
      return yC.gameBridge.query("worldCodeAiGameState", null)
    }

    function Vw(CC) {
      const {
        gsUrl: FC,
        gameNameWithVariation: zC,
        lobbyName: IC
      } = MF();
      return (0, nC.postJsonWithMetricsCookiesAndJsonResponse)(`${FC}/code/get-lobby-code`, pC.Lb["get-lobby-code"].toBuffer({
        gameNameWithVariation: zC,
        lobbyName: IC,
        path: CC
      }), {
        retries: 1
      })
    }

    function aw(CC) {
      void 0 !== CC && (0, tw.reportAnalyticsClick)({
        id: "code_editor.open",
        value: CC
      })
    }
    let Hw = !1;

    function Rw() {
      const [CC, FC] = (0, IC.useState)(Hw);
      (0, gC.d)("CodeEditorAiHelperShown", (CC => {
        FC(CC)
      }));
      return [CC, (0, IC.useCallback)((CC => {
        Hw = CC, cC.k.sp("CodeEditorAiHelperShown", CC)
      }), [])]
    }
    const Ow = [],
      bw = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      xw = (0, IC.memo)((function(CC) {
        var FC, zC, SC, DC;
        let {
          show: TC,
          onOpen: XC,
          onClose: mC,
          isLobbyCode: LC
        } = CC;
        const sC = (0, IC.useRef)(""),
          [jC, KC] = (0, IC.useState)(null),
          YC = (0, IC.useRef)(LC),
          [rC, AC] = (0, IC.useState)({
            message: null,
            type: null
          }),
          [zF, IF] = (0, IC.useState)(""),
          wF = rC.message ? rC : {
            message: zF,
            type: "warning"
          },
          [cF, gF] = (0, IC.useState)(!0),
          [yF, kF] = (0, QF.B)(QF.r),
          [GF, vF] = (0, QF.B)(QF.f),
          [nF, iF] = (0, IC.useState)(!1),
          [tF, JF] = (0, IC.useState)(!1),
          fF = (0, IC.useRef)(null),
          UF = (0, IC.useRef)(!1);
        (0, IC.useEffect)((() => {
          var CC;
          tF && UF.current && (UF.current = !1, null === (CC = fF.current) || void 0 === CC || CC.focus())
        }), [tF]);
        const WF = (0, zw.d)(),
          VF = (0, IC.useRef)(null),
          RF = (0, IC.useRef)(null);
        (0, IC.useEffect)((() => {
          TC && (VF.current = null)
        }), [TC]);
        const {
          worldPanelHud: OF
        } = (0, cI.q)(["worldPanelHud"]), bF = (0, ww.i)(gw.t), xF = (0, ww.i)(gw.e), ZF = (0, ww.i)(gw.j), EF = (0, ww.i)(Jw.l), DF = (0, ww.i)(Jw.j), uF = CC => {
          !TC || "report" === CC && LC || (LC || (VF.current = CC), nz.current = !0)
        };
        (0, gC.d)("OpenReportMenu", (() => {
          uF("report")
        })), (0, gC.d)("OpenStoreFromCodeEditor", (() => {
          uF("store")
        })), (0, IC.useEffect)((() => {
          const CC = VF.current;
          null === CC || "report" === CC && ("makeReport" === bF || "makeDiscordReport" === bF) || "store" === CC && xF || (VF.current = null, ZF ? cC.k.sp("EditCodeBlock", {
            pos: jC,
            canChangePos: YC.current
          }) : (0, lz.D)())
        }), [bF, xF, ZF, jC]);
        const qF = (0, IC.useRef)(!1);
        (0, IC.useEffect)((() => {
          LC && (EF ? TC ? qF.current && (qF.current = !1, RF.current = oz.current, cC.k.sp("EditLobbyCode", {
            pos: jC
          })) : qF.current = !0 : qF.current && (qF.current = !1, (0, lz.D)()))
        }), [EF, TC, LC, jC]), (0, IC.useEffect)((() => {
          if (TC) return () => {
            RF.current = null
          }
        }), [TC]);
        const [dF, TF] = Rw(), [BF, XF] = (0, IC.useState)(null), [mF, LF] = (0, IC.useState)([]), [lF, eF] = (0, IC.useState)(0), [sF, jF] = (0, IC.useState)(0), [KF, YF] = (0, IC.useState)(""), rF = (0, IC.useRef)(null), [AF, oF] = (0, IC.useState)(LC ? iw.e : null), Cz = LC || null !== jC, Fz = (0, iC.l)("canEditCode"), Iz = (0, iC.l)("canUseDevCreativeItems"), wz = (0, Lz.l)("welcome"), cz = (0, Lz.l)("docsOverview"), gz = cz ? "docsOverview" : "welcome", yz = null !== cz && void 0 !== cz ? cz : wz, kz = !!Fz && ("docsButton" === yz || "hideDocsButton" === yz), Gz = (0, Lz.l)("aiHelperOverview"), vz = Gz ? "aiHelperOverview" : "welcome", pz = null !== Gz && void 0 !== Gz ? Gz : wz, nz = (0, IC.useRef)(!1), Mz = (0, IC.useRef)(!1), Nz = (0, IC.useRef)(null), [iz, tz] = (0, IC.useState)(""), [Jz, fz] = (0, IC.useState)(!1), [Uz, Sz] = (0, IC.useState)(null), Pz = (0, vC.k)("connectedGame"), Wz = LC && Fz && "classic" === Pz.gameNameWithVariation && !(0, VC.A)(Pz.lobbyName), [Vz, az] = (0, IC.useState)(null), [Rz, Oz] = (0, IC.useState)({
          [aC.f]: ""
        }), [bz, xz] = (0, IC.useState)(void 0), Zz = `${Pz.gameNameWithVariation}/${Pz.lobbyName}`;
        (0, IC.useEffect)((() => {
          xz(void 0)
        }), [Zz]);
        const [Ez, Qz] = (0, IC.useState)({
          assets: {},
          revision: 0
        }), qz = (0, IC.useRef)(Ez), dz = (0, IC.useCallback)((CC => {
          var FC;
          CC.revision < qz.current.revision || (qz.current = CC, Qz(CC), IF(CC.startupError ? `Schematics could not load: ${CC.startupError}` : ""), null === (FC = MI.current) || void 0 === FC || FC.onLobbyFilesChanged({
            ...gI.current,
            ...(0, BC.m)(CC.assets)
          }))
        }), []), [hz, Tz] = (0, IC.useState)(aC.f), [Bz, sz] = (0, IC.useState)(null), [jz, Kz] = (0, IC.useState)(null), Yz = (0, IC.useRef)(!1), rz = (0, IC.useRef)(null), oz = (0, IC.useRef)(hz);
        oz.current = hz;
        const CI = (0, IC.useRef)(Bz);
        CI.current = Bz;
        const FI = Bz ? null : Uz,
          zI = FI && !FI.engineLocked ? FI.worldCodeEngine : null,
          II = (0, IC.useRef)(jz);
        II.current = jz;
        const gI = (0, IC.useRef)(Rz);
        gI.current = Rz;
        const yI = (0, IC.useRef)(null),
          kI = (0, IC.useRef)(null),
          [GI, vI] = (0, IC.useState)(!1),
          pI = (0, CF.s)(),
          nI = (0, IC.useRef)([]),
          MI = (0, IC.useRef)(null),
          NI = (0, IC.useRef)(null),
          iI = (0, IC.useRef)(null);

        function tI(CC) {
          AC(CC), clearTimeout(Nz.current), Nz.current = setTimeout((() => {
            AC({
              message: null,
              type: null
            })
          }), 3e3)
        }

        function JI(CC) {
          clearTimeout(Nz.current), AC(CC)
        }
        const fI = (0, IC.useCallback)((function() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Yz.current && rz.current && (yC.gameBridge.send("sendCodeCollab", {
              QF: HC.e.Leave,
              DF: (0, HC.z)(rz.current),
              Lp: !!CC || null
            }), Yz.current = !1, rz.current = null), az(null)
          }), []),
          UI = (0, IC.useCallback)((CC => {
            const FC = {
              kind: "lobby",
              path: CC
            };
            rz.current = FC, Tz(CC), sC.current = "", yC.gameBridge.send("sendCodeCollab", {
              QF: HC.e.Join,
              DF: (0, HC.z)(FC)
            }), Yz.current = !0
          }), []),
          SI = (0, IC.useCallback)((CC => {
            var FC;
            const zC = null === (FC = NI.current) || void 0 === FC ? void 0 : FC.collabState;
            return zC && "lobby" === zC.docKey.kind && zC.docKey.path === CC && oz.current === CC ? Promise.resolve({
              doc: zC.doc,
              version: zC.version,
              clientID: zC.clientID,
              docKey: zC.docKey,
              httpConfig: zC.httpConfig
            }) : new Promise(((FC, zC) => {
              const IC = setTimeout((() => {
                  nI.current = nI.current.filter((CC => CC !== wC)), zC(new Error(`Timed out joining ${CC}`))
                }), 15e3),
                wC = zC => {
                  "lobby" === zC.docKey.kind && zC.docKey.path === CC && (clearTimeout(IC), nI.current = nI.current.filter((CC => CC !== wC)), FC(zC))
                };
              nI.current.push(wC), oz.current !== CC ? (fI(!0), UI(CC)) : Yz.current || UI(CC)
            }))
          }), [UI, fI]),
          PI = (0, IC.useCallback)((async function(CC, FC) {
            let zC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const IC = Date.now();
            let wC = CC in gI.current;
            for (; wC !== FC;) {
              if (Date.now() - IC > zC) throw new Error(`Timed out waiting for lobby path ${CC} present=${FC}`);
              await (0, FF.I)(50), wC = CC in gI.current
            }
          }), []),
          WI = (0, IC.useCallback)((CC => {
            const FC = gI.current,
              zC = aC.f in FC && aC.j in FC;
            if (!(0, RC.f)(CC) || zC) {
              if (oz.current === CC) {
                var IC;
                const wC = zC && (0, RC.f)(CC) ? CC === aC.f ? aC.j : aC.f : null !== (IC = (0, RC.c)(FC)) && void 0 !== IC ? IC : aC.f;
                kI.current = {
                  fromPath: CC,
                  toPath: wC
                }, Tz(wC)
              }
              yC.gameBridge.send("sendCodeCollab", {
                QF: HC.e.DeleteFile,
                DF: (0, HC.z)({
                  kind: "lobby",
                  path: oz.current
                }),
                lp: CC
              })
            }
          }), []),
          aI = (0, IC.useCallback)((CC => {
            RF.current = null, sz(null), Kz(null), !LC || CC === oz.current && Yz.current || (fI(!0), UI(CC))
          }), [LC, fI, UI]),
          HI = (0, IC.useCallback)(((CC, FC) => {
            const zC = hC.g[CC],
              IC = zC && FC in zC.files ? FC : "index.ts";
            if (CC !== CI.current || IC !== II.current) {
              var wC;
              if (CC !== CI.current) null === (wC = MI.current) || void 0 === wC || wC.stopContinuousSync(), fI(!0);
              sz(CC), Kz(IC)
            }
          }), [fI]),
          RI = (0, IC.useCallback)((CC => {
            var FC;
            const zC = oz.current,
              IC = gI.current[zC],
              wC = Yz.current && !CI.current && zC in CC && void 0 !== IC ? {
                ...CC,
                [zC]: IC
              } : CC;
            Oz(wC);
            const cC = yI.current;
            if (cC && cC in CC) yI.current = null, cC !== oz.current && aI(cC);
            else if (!(oz.current in CC) && Yz.current && !CI.current) {
              var gC;
              aI(null !== (gC = (0, RC.c)(CC)) && void 0 !== gC ? gC : aC.f)
            }
            null === (FC = MI.current) || void 0 === FC || FC.onLobbyFilesChanged({
              ...wC,
              ...(0, BC.m)(qz.current.assets)
            })
          }), [aI]),
          OI = (0, IC.useCallback)((() => Vw(oz.current).then((async CC => {
            if (!Yz.current || !CC.files) return null;
            RI(CC.files);
            const FC = await NF({
              action: "state"
            });
            return dz(FC), {
              ...CC.files,
              ...(0, BC.m)(FC.assets)
            }
          })).catch((CC => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", CC), tI({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [RI, dz]),
          bI = () => {
            mC()
          },
          xI = TC && DF;
        Nw(xI, bI), (0, IC.useEffect)((() => {
          if (IF(""), !TC || !LC) return;
          let CC = !1;
          return qz.current = {
            assets: {},
            revision: 0
          }, Qz(qz.current), NF({
            action: "state"
          }).then((FC => {
            CC || dz(FC)
          })).catch((FC => {
            console.error("Could not load project schematics", FC), CC || IF("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            CC = !0
          }
        }), [TC, LC, dz]);
        const ZI = (0, IC.useCallback)((function() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            rz.current && ("lobby" === rz.current.kind && uI.i.startRun(), yC.gameBridge.send("sendCodeCollab", {
              QF: HC.e.Submit,
              DF: (0, HC.z)(rz.current),
              ...CC ? {
                hF: "keepOpen"
              } : {}
            }))
          }), []),
          EI = function() {
            let CC = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === wz && ((0, lz.d)("exportButton"), nz.current = !0), (0, kC.i)(CC), Mz.current = !0, bI()
          },
          QI = (0, IC.useCallback)((() => {
            if (!rz.current || "lobby" !== rz.current.kind) return;
            const CC = iz.trim();
            (0, OC.w)(CC) ? (yC.gameBridge.send("sendCodeCollab", {
              QF: HC.e.ReloadAsVariation,
              DF: (0, HC.z)(rz.current),
              hF: CC
            }), fz(!1)) : tI({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [iz]),
          DI = (0, IC.useCallback)((CC => {
            yC.gameBridge.send("sendCodeCollab", {
              QF: HC.e.SetEngine,
              DF: (0, HC.z)({
                kind: "lobby",
                path: oz.current
              }),
              hF: CC
            })
          }), []),
          qI = (0, IC.useCallback)((CC => {
            if (!CI.current && Fz && (YC.current || LC)) {
              if (LC) {
                var FC;
                const zC = (0, RC.o)(gI.current, oz.current),
                  IC = (0, bC.l)(CC, zC);
                return sC.current = IC, Oz((CC => ({
                  ...CC,
                  [oz.current]: IC
                }))), void(null === (FC = MI.current) || void 0 === FC || FC.onDocTextChanged(oz.current, IC))
              }
              sC.current = CC, YF(CC)
            }
          }), [Fz, LC]);
        (0, gC.d)("EditLobbyCode", (CC => {
          var FC;
          let {
            pos: zC,
            source: IC
          } = CC;
          JC.featureFlags.canSeePlayerWrittenText && LC && (fI(), KC(zC), sC.current = "", Oz({
            [aC.f]: ""
          }), Sz(null), Tz(aC.f), sz(null), Kz(null), yI.current = null, kI.current = null, null === (FC = MI.current) || void 0 === FC || FC.stopContinuousSync(), (0, Jw.l)(ww.f.stack()) || XC(), aw(IC), UI(aC.f))
        })), (0, gC.d)("EditCodeBlock", (CC => {
          let {
            pos: FC,
            canChangePos: zC,
            source: IC
          } = CC;
          if (JC.featureFlags.canSeePlayerWrittenText && !LC)
            if (fI(), null !== FC && (FC = [...FC]), KC(FC), YC.current = zC, null !== FC) {
              var wC;
              sC.current = "", YF(""), XC(), "codeEditor" === (null === (wC = ww.f.topDialog()) || void 0 === wC ? void 0 : wC.menu) && aw(IC);
              const CC = {
                  kind: "codeBlock",
                  pos: FC
                },
                cC = (0, HC.z)(CC);
              rF.current !== cC && (rF.current = cC, LF([]), jF(lF)), oF((0, iw.c)(cC, [FC[0], FC[1], FC[2]], !!zC)), rz.current = CC, yC.gameBridge.send("sendCodeCollab", {
                QF: HC.e.Join,
                DF: (0, HC.z)(CC)
              }), Yz.current = !0
            } else TC && mC()
        })), (0, gC.d)("codeCollabRejoin", (CC => {
          const FC = rz.current ? (0, HC.z)(rz.current) : null;
          FC && CC.docKey === FC && (sC.current = CC.doc, LC || YF(CC.doc), az((FC => FC ? {
            ...FC,
            doc: CC.doc,
            version: CC.version,
            clientID: (0, dC.h)()
          } : FC)))
        })), (0, gC.d)("codeCollab", (CC => {
          var FC;
          const zC = rz.current ? (0, HC.z)(rz.current) : null;
          if (CC.type === HC.i.LobbyFilesChanged && LC) {
            if ("string" !== typeof CC.files) return void OI();
            try {
              RI(JSON.parse(CC.files))
            } catch (kC) {
              console.error("[CodeCollab] Failed to parse lobby files", kC), OI()
            }
            return
          }
          if (CC.type === HC.i.EngineSettings && LC) return void Sz(PF(CC.engineSettings));
          const IC = CC.type === HC.i.Joined ? (0, HC.k)(CC.docKey) : null,
            wC = LC && "lobby" === (null === (FC = rz.current) || void 0 === FC ? void 0 : FC.kind) && (0, RC.f)(rz.current.path) && "lobby" === (null === IC || void 0 === IC ? void 0 : IC.kind) && (0, RC.f)(IC.path);
          if (!zC || CC.docKey === zC || wC)
            if (CC.type !== HC.i.ForceClose) {
              if (TC)
                if (CC.type === HC.i.Joined) {
                  var gC;
                  const GC = JSON.parse(CC.peers),
                    vC = CC.existingCursors ? JSON.parse(CC.existingCursors) : [],
                    MC = (0, dC.h)(),
                    NC = MF(),
                    {
                      gsUrl: iC,
                      gameNameWithVariation: tC,
                      lobbyName: JC
                    } = NC,
                    fC = null !== (gC = (0, HC.k)(CC.docKey)) && void 0 !== gC ? gC : rz.current;
                  fC && (rz.current = fC, "lobby" === fC.kind && (Tz(fC.path), oz.current = fC.path));
                  const UC = fC || (LC ? {
                    kind: "lobby",
                    path: oz.current
                  } : {
                    kind: "codeBlock",
                    pos: jC
                  });

                  function SC(FC) {
                    var zC, IC;
                    if (FC.schematicId && xz(FC.schematicId), !Yz.current) return;
                    const wC = null !== (zC = FC.code) && void 0 !== zC ? zC : "",
                      cC = null !== (IC = FC.collabVersion) && void 0 !== IC ? IC : 0;
                    sC.current = wC, LC || YF(wC), LC && FC.files ? Oz(FC.files) : LC && Oz((CC => ({
                      ...CC,
                      [oz.current]: wC
                    })));
                    const gC = {
                      doc: wC,
                      version: cC,
                      clientID: MC,
                      docKey: UC,
                      peers: GC,
                      editorCount: CC.editorCount,
                      existingCursors: vC,
                      httpConfig: NC
                    };
                    if (az(gC), "lobby" === UC.kind) {
                      var yC;
                      const CC = {
                        doc: wC,
                        version: cC,
                        clientID: MC,
                        docKey: UC,
                        httpConfig: NC
                      };
                      for (const FC of [...nI.current]) FC(CC);
                      null === (yC = MI.current) || void 0 === yC || yC.startWhenReady()
                    }
                    FC.canSeeCode ? (clearTimeout(Nz.current), AC({
                      message: null,
                      type: null
                    })) : JI(bw);
                    const kC = RF.current;
                    RF.current = null, LC && kC && FC.files && kC in FC.files && kC !== oz.current && aI(kC)
                  }
                  LC ? Vw(oz.current).then(SC).catch((CC => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", CC), fI()
                  })) : (0, nC.postJsonWithMetricsCookiesAndJsonResponse)(`${iC}/code/get-code-block`, pC.Lb["get-code-block"].toBuffer({
                    gameNameWithVariation: tC,
                    lobbyName: JC,
                    pos: jC
                  }), {
                    retries: 1
                  }).then(SC).catch((CC => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", CC), fI()
                  }))
                } else if (CC.type === HC.i.Presence) {
                if (!zC) return;
                const PC = JSON.parse(CC.peers);
                az((FC => FC ? {
                  ...FC,
                  peers: PC,
                  editorCount: CC.editorCount
                } : FC))
              }
            } else {
              var yC;
              if (!zC) return;
              TC && LC && "keptOpen" === CC.updates && cC.k.sp("CodeEditorKeepEdits");
              const WC = rz.current;
              Yz.current = !1, rz.current = null, az(null);
              if (!LC || "close" === CC.updates) return (0, Iw.j)(), void(TC && mC());
              if (!TC) return;
              const VC = gI.current,
                OC = kI.current;
              kI.current = null;
              const bC = "lobby" === (null === WC || void 0 === WC ? void 0 : WC.kind) && WC.path === (null === OC || void 0 === OC ? void 0 : OC.fromPath),
                xC = OC && (bC || OC.toPath in VC || (0, RC.f)(OC.toPath)) ? OC.toPath : oz.current in VC ? oz.current : null !== (yC = (0, RC.c)(VC)) && void 0 !== yC ? yC : aC.f;
              UI(xC)
            }
        })), (0, gC.d)("WorldLinkedSchematic", (CC => {
          xz(CC)
        })), (0, gC.d)("refetchCode", (() => {
          JC.featureFlags.canSeePlayerWrittenText && TC && Yz.current && (Fz || (fI(), LC ? cC.k.sp("EditLobbyCode", {
            pos: jC
          }) : cC.k.sp("EditCodeBlock", {
            pos: jC,
            canChangePos: YC.current
          })))
        }));
        const hI = (0, IC.useCallback)((() => {
            TC && (iF(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [TC]),
          TI = (0, IC.useCallback)((() => {
            iF(!1)
          }), []);
        (0, IC.useEffect)((() => {
          TC && Fz && ("docsButton" === yz && nF ? (0, lz.d)("docsButton") : yz && lz.g.includes(yz) && !nF && (iF(!0), TF(!1)))
        }), [TC, Fz, yz, nF, TF]);
        const XI = (0, IC.useCallback)((() => {
          TF(!1)
        }), [TF]);
        (0, IC.useEffect)((() => {
          TC && Fz && Cz && ("aiHelperButton" === pz && dF ? (0, lz.d)("aiHelperButton") : pz && lz.c.includes(pz) && !dF && (TF(!0), iF(!1)))
        }), [TC, Fz, Cz, pz, dF, TF]), (0, IC.useEffect)((() => {
          if (!xI || !Fz) return;
          const CC = LC ? "worldCode" : "codeBlock";
          return (0, lz.G)(CC, !0), () => {
            (0, lz.G)(CC, !1)
          }
        }), [xI, Fz, LC]), (0, IC.useEffect)((() => {
          if (TC) return () => {
            nz.current ? nz.current = !1 : (0, lz.D)()
          }
        }), [TC]), (0, IC.useEffect)((() => {
          (0, lz.K)("exportButton", !!Iz)
        }), [Iz]);
        const {
          t: mI
        } = (0, WC.D)(), LI = !dF && lF > sF, lI = LI ? tC.V : tC.K, eI = (0, IC.useCallback)(((CC, FC, zC) => {
          cC.k.sp("CodeEditorGoToLine", {
            path: CC,
            line: FC,
            column: zC
          }), LC && aI(CC)
        }), [LC, aI]), jI = (0, IC.useMemo)((() => LC ? uI.i : jC && sI.forBlock(jC)), [LC, jC]), rI = (0, IC.useCallback)((() => {
          const CC = rz.current;
          "codeBlock" === (null === CC || void 0 === CC ? void 0 : CC.kind) ? cC.k.sp("codeCollabRun", {
            docKey: (0, HC.z)(CC),
            runId: sI.startRun(CC.pos)
          }): ZI(!0)
        }), [ZI]), AI = !!Fz && (LC || !!YC.current), pw = dI({
          store: jI,
          codeBlock: !LC,
          run: AI ? rI : null,
          goToLine: eI
        }), Mw = (0, IC.useCallback)((CC => {
          iI.current = CC
        }), []), tw = oC(Rz, TC);
        (0, IC.useEffect)((() => {
          tw && Bz && !tw.includes(Bz) && (sz(null), Kz(null), LC && !Yz.current && UI(oz.current))
        }), [Bz, tw, LC, UI]), NI.current = {
          collabState: Vz,
          ensureJoinedPath: SI,
          waitForLobbyPath: PI,
          pullLobbyFiles: OI,
          t: mI,
          canEditCode: !!Fz
        }, MI.current || (MI.current = new pF({
          getLobbyFiles: () => ({
            ...gI.current,
            ...(0, BC.m)(qz.current.assets)
          }),
          deleteSchematic: async CC => {
            const FC = await NF({
              action: "remove",
              path: CC,
              expectedRevision: qz.current.revision
            });
            dz(FC)
          },
          getActivePath: () => oz.current,
          getCollabSnapshot: () => {
            var CC;
            if (CI.current) return null;
            const FC = null === (CC = NI.current) || void 0 === CC ? void 0 : CC.collabState;
            return FC ? {
              doc: FC.doc,
              version: FC.version,
              clientID: FC.clientID,
              docKey: FC.docKey,
              httpConfig: FC.httpConfig
            } : null
          },
          replaceActiveDoc: (CC, FC) => {
            var zC, IC;
            return null !== (zC = null === (IC = iI.current) || void 0 === IC ? void 0 : IC.call(iI, CC, FC)) && void 0 !== zC && zC
          },
          ensureJoined: CC => NI.current.ensureJoinedPath(CC),
          createFile: (CC, FC) => {
            !1 !== (null === FC || void 0 === FC ? void 0 : FC.focus) && (yI.current = CC), yC.gameBridge.send("sendCodeCollab", {
              QF: HC.e.CreateFile,
              DF: (0, HC.z)({
                kind: "lobby",
                path: oz.current
              }),
              lp: CC
            })
          },
          renameFile: (CC, FC) => {
            const zC = (0, HC.z)({
              kind: "lobby",
              path: oz.current
            });
            oz.current === CC && (kI.current = {
              fromPath: CC,
              toPath: FC
            }, Tz(FC)), yC.gameBridge.send("sendCodeCollab", {
              QF: HC.e.RenameFile,
              DF: zC,
              lp: CC,
              ep: FC
            })
          },
          deleteFile: CC => {
            WI(CC)
          },
          waitForLobbyPath: (CC, FC, zC) => NI.current.waitForLobbyPath(CC, FC, zC),
          pullLobbyFiles: () => NI.current.pullLobbyFiles(),
          setMessage: (CC, FC) => {
            tI({
              message: CC,
              type: FC
            })
          },
          onUnlinked: () => {
            vI(!1)
          },
          t: CC => NI.current.t(CC),
          canEditCode: () => NI.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: CC,
              lobbyName: FC
            } = yC.gameBridge.latest("connectedGame");
            return (0, CF.g)(CC, FC)
          }
        }));
        const Hw = (0, IC.useCallback)((async CC => {
            const FC = MI.current;
            if (!FC) return !1;
            try {
              return await FC.writeLobbyFiles(CC)
            } catch (zC) {
              return console.error("World Code AI: couldn't write the change", zC), !1
            }
          }), []),
          xw = (0, IC.useCallback)((async CC => {
            var FC, zC;
            const IC = null === (FC = CC.find((CC => CC.path === BI.b))) || void 0 === FC ? void 0 : FC.text,
              wC = rz.current;
            return void 0 !== IC && "codeBlock" === (null === wC || void 0 === wC ? void 0 : wC.kind) && (!(null === (zC = iI.current) || void 0 === zC || !zC.call(iI, (0, HC.z)(wC), IC)) && (sC.current = IC, YF(IC), !0))
          }), []),
          Zw = (0, IC.useCallback)((async () => {
            try {
              var CC, FC;
              const zC = await Vw(aC.f);
              return !1 === zC.canSeeCode ? null : null !== (CC = zC.files) && void 0 !== CC ? CC : {
                [aC.f]: null !== (FC = zC.code) && void 0 !== FC ? FC : ""
              }
            } catch (zC) {
              return console.error("World Code AI: couldn't read World Code for a code block", zC), null
            }
          }), []),
          Ew = (0, IC.useMemo)((() => ({
            [BI.b]: KF
          })), [KF]),
          Qw = (0, IC.useCallback)(((CC, FC) => {
            cC.k.sp("CodeEditorGoToLine", {
              path: BI.b,
              line: FC
            })
          }), []);
        (0, IC.useEffect)((() => {
          dF && TC && jF(lF)
        }), [dF, TC, lF]);
        const Dw = (0, IC.useCallback)((() => {
            var CC, FC;
            ZI();
            const zC = (0, JC.isTouchscreen)() ? "open World Code again" : `press ${null!==(CC=null===(FC=fC.B.OpenCodeEditor)||void 0===FC?void 0:FC[0])&&void 0!==CC?CC:"F8"}`,
              IC = LC ? `\ud83e\udd16 Try out your change, then ${zC} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            cC.k.sp("chat", {
              content: [{
                str: IC,
                style: {
                  color: xC.x.cyanUiText
                }
              }]
            })
          }), [ZI, LC]),
          uw = (0, IC.useCallback)((CC => {
            const FC = jC,
              zC = YC.current;
            LC || !FC || yC.gameBridge.lookup("codeBlockClickable", FC) ? (0, Iw.l)(CC, {
              submit: () => {
                ZI(), cC.k.sp("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: xC.x.cyanUiText
                    }
                  }]
                }), !LC && FC && setTimeout((() => {
                  yC.gameBridge.send("clickCodeBlock", FC)
                }), 1e3)
              },
              reopen: () => {
                (0, Hz.q)() || (LC ? cC.k.sp("EditLobbyCode", {
                  pos: FC
                }) : cC.k.sp("EditCodeBlock", {
                  pos: FC,
                  canChangePos: zC
                }))
              }
            }) : Dw()
          }), [ZI, LC, jC, Dw]),
          qw = (0, IC.useCallback)((() => {
            TF(!1)
          }), [TF]),
          dw = (0, IC.useRef)(bI);
        dw.current = bI;
        const hw = (0, IC.useCallback)((function(CC) {
            let FC = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            cC.k.sp("WorldCodeAiDraft", {
              text: CC,
              send: FC
            }), cC.k.sp("EditLobbyCode", {
              pos: jC
            })
          }), [jC]),
          Tw = (0, IC.useCallback)((CC => {
            CC.codeBlock && !LC && dw.current(), CC.codeBlock ? cC.k.sp("EditCodeBlock", {
              pos: [...CC.pos],
              canChangePos: CC.canChangePos
            }) : cC.k.sp("EditLobbyCode", {
              pos: jC
            })
          }), [jC, LC]);
        (0, gC.d)("WorldCodeAiDraft", (CC => {
          LC && (XF(CC), TF(!0))
        }));
        const Bw = !!Fz && !!yz && lz.g.includes(yz),
          Xw = !!Fz && !!pz && lz.c.includes(pz);
        (0, IC.useEffect)((() => {
          TC && dF && Cz && !Bw && iF(!1)
        }), [TC, dF, Cz, Bw]);
        const mw = (0, IC.useCallback)((() => {
            TF(!1), iF(!1)
          }), [TF]),
          {
            Un: Lw,
            setWorld: lw,
            toggleWorld: ew
          } = Fw({
            showAi: dF,
            showDocs: nF,
            showChat: tF,
            showConsole: pw.shown,
            hideOtherRightPanels: mw
          }),
          sw = (0, IC.useCallback)((() => {
            lw("hidden")
          }), [lw]),
          jw = (0, IC.useCallback)((() => {
            JF(!1)
          }), []),
          Kw = dF && null !== AF && Cz,
          Yw = (0, IC.useCallback)((() => {
            XF(null)
          }), []),
          [rw, Aw] = (0, IC.useState)(null);
        (0, gC.d)("WorldCodeAiSelection", (CC => {
          TC && (Aw(CC), TF(!0), iF(!1))
        }));
        const ow = (0, IC.useCallback)((() => {
          Aw(null)
        }), []);
        (0, IC.useEffect)((() => uI.i.subscribeErrors((CC => {
          let {
            text: FC
          } = CC;
          (LC || null !== rF.current) && (LF((CC => [...CC, FC].slice(-10))), eF((CC => CC + 1)), (0, Iw.f)(FC))
        }))), [LC]), (0, IC.useEffect)((() => {
          if (!TC || !LC || !pI) return;
          let CC = !1;
          return (async (FC, zC) => {
            const IC = await (null === (FC = MI.current) || void 0 === FC ? void 0 : FC.tryRestoreHandle());
            !CC && IC && (vI(!0), null === (zC = MI.current) || void 0 === zC || zC.startWhenReady())
          })(), () => {
            CC = !0
          }
        }), [TC, LC, pI]), (0, IC.useEffect)((() => {
          var CC;
          TC || (null === (CC = MI.current) || void 0 === CC || CC.stopContinuousSync(), fI(!1), Mz.current && (Mz.current = !1, (0, GC.d)()))
        }), [TC, fI]);
        const Cc = (0, IC.useCallback)((async () => {
            if (pI && MI.current) try {
              if (!await MI.current.linkFolder()) return;
              vI(!0), await MI.current.startWhenReady()
            } catch (CC) {
              console.error("[WorldCodeDirectorySync] Link failed", CC), tI({
                message: mI("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [pI, mI]),
          Fc = (0, IC.useCallback)((async () => {
            MI.current && await MI.current.unlinkFolder()
          }), []),
          zc = (0, IC.useCallback)((() => {
            pI ? GI ? Fc() : Cc() : QC.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: lC.c
            })
          }), [pI, GI, Cc, Fc]),
          Ic = {
            chat: tF && WF,
            console: pw.shown,
            worldView: "hidden" !== Lw,
            docs: nF,
            ai: Kw
          },
          wc = Dz(hF.filter((CC => Ic[CC]))),
          cc = CC => wc.includes(CC),
          gc = cc("worldView") && !(LC && null !== bF),
          yc = CC => Ic[CC] && !cc(CC),
          kc = (CC, FC) => () => {
            yc(CC) ? zz(CC) : FC()
          },
          Gc = Bw && yc("docs") ? "docs" : Xw && yc("ai") && "ai";
        (0, IC.useEffect)((() => {
          Gc && zz(Gc)
        }), [Gc]);
        const vc = (0, uC.jsx)(VI, {
            shown: Lw,
            inView: gc,
            setShown: lw,
            canInsertCode: !!Fz && !Bz,
            unlock: LC ? Gw : vw
          }),
          pc = (0, uC.jsx)(IC.Suspense, {
            fallback: (0, uC.jsx)("div", {
              className: "DocsPanel",
              children: (0, uC.jsx)(UC.b, {})
            }),
            children: (0, uC.jsx)(Uw, {
              popOutDocs: hI,
              hideDocs: TI,
              tutorialEnabled: !!Fz
            })
          }),
          nc = Kw && (0, uC.jsx)(IC.Suspense, {
            fallback: (0, uC.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, uC.jsx)(UC.b, {})
            }),
            children: (0, uC.jsx)(Sw, {
              target: AF,
              chatKey: `${Pz.gameNameWithVariation}/${Pz.lobbyName}/aiHelper`,
              historyKey: `${Pz.gameNameWithVariation}/${Pz.lobbyName}/${AF.key}`,
              schematicId: bz,
              files: AF.codeBlock ? Ew : Rz,
              activePath: AF.codeBlock ? BI.b : hz,
              canEdit: !!Fz && (AF.codeBlock ? !!YC.current : !Bz),
              isLoaded: null !== Vz,
              errors: mF,
              errorCount: lF,
              applyFiles: AF.codeBlock ? xw : Hw,
              submit: Dw,
              testRun: uw,
              close: qw,
              goToLine: AF.codeBlock ? Qw : eI,
              openWorldCode: AF.codeBlock ? hw : void 0,
              readWorldCode: AF.codeBlock ? Zw : void 0,
              viewChunk: Pw,
              viewGameState: Ww,
              openTarget: Fz ? Tw : void 0,
              draft: BF,
              onDraftUsed: Yw,
              selection: rw,
              onSelectionUsed: ow
            }, AF.key)
          }),
          Mc = LC && "hidden" !== Lw,
          Nc = {
            CodeEditorLight: yF,
            WorldShown: gc,
            WorldTouchControl: "touchControls" === OF
          },
          ic = (0, uC.jsx)(YI, {
            Un: Lw,
            setWorld: lw,
            toggleWorld: ew,
            aiShown: Kw,
            closeAi: qw
          }),
          tc = (0, uC.jsxs)(uC.Fragment, {
            children: [(0, uC.jsx)(mz.g, {
              tooltipInner: mI(Iz ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: Iz ? void 0 : 0,
              hideTooltip: "exportButton" === wz,
              children: (0, uC.jsx)(Lz.h, {
                tutorial: "welcome",
                step: "exportButton",
                text: mI("codeEditor:tutorialExport"),
                enabled: !!Fz,
                children: (0, uC.jsx)(tC.q, {
                  className: "CodeEditorButton",
                  disabled: !Iz,
                  onClick: () => {
                    EI()
                  },
                  padDestructive: !0,
                  children: mI("codeEditor:exportWorld")
                })
              })
            }), Iz && Date.now() < Date.UTC(2027, 0, 1) && (0, uC.jsx)(Az, {
              onExport: EI
            }), (0, uC.jsx)(KI, {
              place: "bar",
              children: ic
            })]
          }),
          Jc = Fz && (0, uC.jsx)(mz.g, {
            tooltipInner: mI("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === wz,
            children: (0, uC.jsx)(Lz.h, {
              tutorial: "welcome",
              step: "helpButton",
              text: mI("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, uC.jsx)(tC.h, {
                className: "CodeEditorHelpButton",
                ariaLabel: mI("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, lz.d)("helpButton"), QC.NotificationProvider.showCustomPopup({
                    body: CC => (0, uC.jsx)(ez, {
                      close: CC
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: lC.c
                  })
                },
                children: (0, uC.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, uC.jsx)(ZC.d, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          fc = (0, uC.jsxs)(uC.Fragment, {
            children: [(0, uC.jsx)(Lz.e, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: mI("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!Fz && !LC
            }), (0, uC.jsx)(Lz.e, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, uC.jsxs)(uC.Fragment, {
                children: [(0, uC.jsx)("p", {
                  children: mI("codeEditor:tutorialWorldCodeWelcome")
                }), (0, uC.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, uC.jsx)("li", {
                    children: mI("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, uC.jsx)("li", {
                    children: mI("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, uC.jsx)("li", {
                    children: mI("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!Fz && LC
            }), (0, uC.jsx)(KI, {
              place: "row",
              children: (0, uC.jsxs)("div", {
                className: "CodeEditorPaneRow",
                children: [ic, Jc]
              })
            }), (0, uC.jsx)(qC, {
              peers: null !== (FC = null === Vz || void 0 === Vz ? void 0 : Vz.peers) && void 0 !== FC ? FC : []
            }), (0, uC.jsxs)("div", {
              className: PC()("CodeEditorMainArea", {
                WorldCovers: gc && "expanded" === Lw,
                WorldCoversWhenNarrow: gc && "shown" === Lw
              }),
              children: [(0, uC.jsxs)(uz, {
                panels: {
                  chat: Ic.chat && {
                    content: (0, uC.jsx)(wI, {
                      inputRef: fF
                    }),
                    close: jw
                  },
                  console: Ic.console && {
                    content: pw.render(),
                    close: pw.close
                  },
                  worldView: Ic.worldView && {
                    content: vc,
                    close: sw
                  },
                  docs: Ic.docs && {
                    content: pc,
                    close: Bw ? void 0 : TI
                  },
                  ai: Ic.ai && {
                    content: nc,
                    close: Xw ? void 0 : qw
                  }
                },
                worldExpanded: "expanded" === Lw,
                children: [LC && (0, uC.jsx)(eC, {
                  schematics: Ez.assets,
                  onManageSchematic: CC => {
                    Fz && QC.NotificationProvider.showCustomPopup({
                      body: FC => (0, uC.jsx)(SF, {
                        initialPath: CC,
                        onChanged: dz,
                        onClose: FC
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: lC.c
                    })
                  },
                  files: Rz,
                  activePath: hz,
                  canEdit: !!Fz,
                  directoryLinked: GI,
                  pluginNames: null !== tw && void 0 !== tw ? tw : Ow,
                  activePluginName: Bz,
                  activePluginFile: jz,
                  onSelect: aI,
                  onSelectPlugin: HI,
                  onToggleDirectorySync: zc,
                  onCreate: CC => {
                    yI.current = CC, yC.gameBridge.send("sendCodeCollab", {
                      QF: HC.e.CreateFile,
                      DF: (0, HC.z)({
                        kind: "lobby",
                        path: oz.current
                      }),
                      lp: CC
                    })
                  },
                  onRename: (CC, FC) => {
                    oz.current === CC && (kI.current = {
                      fromPath: CC,
                      toPath: FC
                    }, Tz(FC)), yC.gameBridge.send("sendCodeCollab", {
                      QF: HC.e.RenameFile,
                      DF: (0, HC.z)({
                        kind: "lobby",
                        path: oz.current
                      }),
                      lp: CC,
                      ep: FC
                    })
                  },
                  onRenameFolder: (CC, FC) => {
                    const [zC] = (0, RC.n)([oz.current], CC, FC);
                    zC && (kI.current = {
                      fromPath: zC[0],
                      toPath: zC[1]
                    }, Tz(zC[1])), yC.gameBridge.send("sendCodeCollab", {
                      QF: HC.e.RenameFolder,
                      DF: (0, HC.z)({
                        kind: "lobby",
                        path: oz.current
                      }),
                      lp: CC,
                      ep: FC
                    })
                  },
                  onDelete: WI
                }), (0, uC.jsx)(IC.Suspense, {
                  fallback: (0, uC.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, uC.jsx)(UC.b, {})
                  }),
                  children: (0, uC.jsx)(fw, {
                    isLobbyCode: LC,
                    code: Vz ? Vz.doc : sC.current,
                    files: LC ? Rz : void 0,
                    activePath: LC ? hz : void 0,
                    pluginName: Bz,
                    pluginFile: jz,
                    pluginSource: Bz && jz ? null === (zC = hC.g[Bz]) || void 0 === zC ? void 0 : zC.files[jz] : void 0,
                    onChange: qI,
                    canEditCode: Fz,
                    setTemporaryMessage: tI,
                    onEscape: nw,
                    showTooltips: cF,
                    lightMode: yF,
                    collabState: Vz,
                    setActiveDocReplacer: Mw,
                    showAiHints: Cz && GF,
                    canAiChangeCode: AI,
                    consoleStore: jI,
                    onRemoteDocChange: CC => {
                      var FC;
                      (sC.current = CC, LC) ? (Oz((FC => ({
                        ...FC,
                        [oz.current]: CC
                      }))), null === (FC = MI.current) || void 0 === FC || FC.onDocTextChanged(oz.current, CC)) : YF(CC)
                    }
                  })
                })]
              }), (0, uC.jsx)("div", {
                className: PC()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !wF.message,
                  CodeEditorMessageSuccess: "success" === wF.type
                }),
                children: wF.message && (0, uC.jsx)(MC.d, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: wF.message
                })
              })]
            }), !LC && Fz && YC.current && (0, uC.jsx)(aF, {
              length: KF.length
            }), LC && Fz && !Bz && (0, uC.jsx)(aF, {
              length: null !== (SC = null === (DC = Rz[hz]) || void 0 === DC ? void 0 : DC.length) && void 0 !== SC ? SC : 0,
              worldCodeOtherFilesLength: (0, RC.o)(Rz, hz)
            }), (null === FI || void 0 === FI ? void 0 : FI.fallback) && (0, uC.jsx)(HF, {
              fallback: FI.fallback,
              onGoToLine: eI
            }), (0, uC.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, uC.jsx)(mz.g, {
                tooltipInner: mI(yF ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, uC.jsx)(tC.h, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: mI(yF ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    kF(!yF)
                  },
                  children: (0, uC.jsx)(ZC.d, {
                    name: yF ? "moon" : "sun-bright"
                  })
                })
              }), (0, uC.jsx)(mz.g, {
                tooltipInner: mI(Mc ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, uC.jsx)(tC.q, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    ZI(Mc), Mc && zz("worldView")
                  },
                  padDefaultFocus: !0,
                  children: mI("codeEditor:submitCode")
                })
              }), (0, uC.jsxs)(oI, {
                forceOpen: kz,
                children: [(0, uC.jsx)(Lz.h, {
                  tutorial: gz,
                  step: nF ? "hideDocsButton" : "docsButton",
                  text: mI(nF ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!Fz,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: nF && "welcome" === gz ? TI : void 0,
                  children: (0, uC.jsx)(Cw, {
                    id: "docs",
                    shown: cc("docs"),
                    toggle: kc("docs", (() => {
                      (0, lz.d)(nF ? "hideDocsButton" : "docsButton"), iF(!nF), TF(!1)
                    }))
                  })
                }), WF && (0, uC.jsx)(Cw, {
                  id: "chat",
                  shown: cc("chat"),
                  toggle: kc("chat", (() => {
                    UF.current = !tF, JF(!tF)
                  }))
                }), jI && (0, uC.jsx)(Cw, {
                  id: "console",
                  shown: cc("console"),
                  toggle: kc("console", pw.toggle)
                }), (0, uC.jsx)(Cw, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: gc,
                  toggle: kc("worldView", ew)
                })]
              }), Cz && (0, uC.jsx)(Lz.h, {
                tutorial: vz,
                step: dF ? "hideAiHelperButton" : "aiHelperButton",
                text: mI(dF ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === vz ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!Fz,
                placement: "top",
                waitForClick: !0,
                onPrevious: dF && "welcome" === vz ? XI : void 0,
                children: (0, uC.jsx)(lI, {
                  className: "CodeEditorButton",
                  onClick: kc("ai", (() => {
                    (0, lz.d)(dF ? "hideAiHelperButton" : "aiHelperButton"), TF(!dF), iF(!1)
                  })),
                  children: dF && !yc("ai") ? "Hide AI Helper" : LI ? "Fix error with AI" : "AI Helper"
                })
              }), (0, uC.jsx)(mz.g, {
                tooltipInner: mI("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, uC.jsx)(tC.h, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    cC.k.sp("FormatCode")
                  },
                  children: mI("codeEditor:formatCode")
                })
              }), (0, uC.jsx)(mz.g, {
                tooltipInner: mI("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, uC.jsx)(tC.h, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    (0, wC.k)(sC.current).then((() => {
                      tI({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      tI({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: mI("codeEditor:copyCode")
                })
              }), (0, uC.jsx)(mz.g, {
                tooltipInner: mI(cF ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, uC.jsx)(tC.h, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    gF(!cF)
                  },
                  children: mI(cF ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !LC && (0, uC.jsx)(mz.g, {
                tooltipInner: mI("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === wz,
                children: (0, uC.jsx)(Lz.h, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: mI("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!Fz,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, uC.jsx)(tC.K, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === wz && ((0, lz.d)("worldCodeButton"), nz.current = !0), cC.k.sp("EditLobbyCode", {
                        pos: jC
                      })
                    },
                    children: mI("codeEditor:worldCode")
                  })
                })
              }), (LC || zI || Cz) && (0, uC.jsx)(mz.g, {
                tooltipInner: mI("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, uC.jsx)(tC.h, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    fz(!0)
                  },
                  children: (0, uC.jsx)(ZC.d, {
                    name: "ellipsis"
                  })
                })
              })]
            }), Jz && (0, uC.jsx)(EC.b, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                fz(!1)
              },
              body: (0, uC.jsx)(Xz, {
                engine: zI,
                onSetEngine: DI,
                aiHints: Cz ? {
                  shown: GF,
                  setShown: vF
                } : null,
                isWorldCode: LC,
                variation: Wz ? {
                  name: iz,
                  setName: tz,
                  reload: QI
                } : null
              })
            })]
          });
        return LC ? TC && (0, uC.jsxs)(yw.e, {
          className: PC()("CodeEditorBg", Nc),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, uC.jsx)(kw.f, {
            children: (0, uC.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [tc, (0, uC.jsx)(KI, {
                place: "bar",
                children: Jc
              })]
            })
          }), fc]
        }) : (0, uC.jsxs)(NC.e, {
          className: PC()("CodeEditorBg", Nc),
          close: bI,
          escDoesExit: !1,
          show: TC,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, uC.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, uC.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, uC.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: tc
            }), (0, uC.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [(0, uC.jsx)(KI, {
                place: "bar",
                children: Jc
              }), (0, uC.jsx)(mz.g, {
                tooltipInner: mI("codeEditor:closeTooltip"),
                children: (0, uC.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  "data-click-sound": "on",
                  onClick: () => {
                    bI()
                  },
                  children: (0, uC.jsx)(tC.m, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), fc]
        })
      }))
  },
  43315: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => pC,
      f: () => vC
    });
    var IC = zC(81),
      wC = zC(1420),
      cC = zC.n(wC),
      gC = zC(1992),
      yC = zC(1449);
    const kC = 200,
      GC = 160;

    function vC() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function pC(CC) {
      let {
        side: FC,
        defaultSize: zC,
        covers: wC,
        onClose: vC,
        className: pC,
        children: nC
      } = CC;
      const MC = (0, IC.useRef)(null),
        [NC, iC] = (0, IC.useState)(null),
        [tC, JC] = (0, IC.useState)(zC);
      tC !== zC && (JC(zC), iC(null));
      const fC = (0, IC.useRef)(null),
        UC = "top" === FC || "bottom" === FC,
        SC = CC => UC ? CC.clientY : CC.clientX,
        PC = () => {
          fC.current = null
        };
      return (0, yC.jsxs)("div", {
        ref: MC,
        className: cC()("ResizableSidePanel", FC && `ResizableSidePanel-${FC}`, pC, {
          Covers: "always" === wC,
          CoversWhenNarrow: "narrow" === wC,
          Dragged: null !== NC
        }),
        style: {
          [UC ? "height" : "width"]: null !== NC && void 0 !== NC ? NC : zC
        },
        children: [nC, FC && (0, yC.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": UC ? "horizontal" : "vertical",
          onPointerDown: CC => {
            if (0 !== CC.button) return;
            CC.preventDefault();
            const FC = MC.current,
              zC = CC => UC ? CC.clientHeight : CC.clientWidth,
              IC = Array.from(FC.parentElement.children).reduce(((CC, IC) => {
                const wC = getComputedStyle(IC);
                if (IC === FC || "0" === wC.flexGrow) return CC;
                const cC = UC ? wC.minHeight : wC.minWidth,
                  gC = parseFloat(cC);
                "auto" === cC || cC.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${cC} isn't a length, so it may be squeezed`);
                const yC = Math.max(GC, gC || 0);
                return CC + Math.max(0, zC(IC) - yC)
              }), 0),
              wC = UC ? FC.offsetHeight : FC.offsetWidth,
              cC = Math.min(kC, wC),
              gC = Math.max(cC, wC + IC);
            fC.current = {
              start: SC(CC),
              startSize: wC,
              minSize: cC,
              maxSize: gC
            }, CC.currentTarget.setPointerCapture(CC.pointerId)
          },
          onPointerMove: CC => {
            const zC = fC.current;
            if (!zC) return;
            const IC = "right" === FC || "bottom" === FC ? zC.start - SC(CC) : SC(CC) - zC.start;
            iC(Math.min(zC.maxSize, Math.max(zC.minSize, zC.startSize + IC)))
          },
          onPointerUp: PC,
          onPointerCancel: PC,
          onLostPointerCapture: PC
        }), vC && (0, yC.jsx)(gC.m, {
          className: "ResizableSidePanelClose",
          onClick: vC
        })]
      })
    }
  },
  43322: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => gC
    });
    var IC = zC(43239);

    function wC(CC) {
      const FC = /^Error in world code init:\s*/.exec(CC);
      if (FC) return {
        when: "when your world started",
        rest: CC.slice(FC[0].length)
      };
      const zC = /^World code (?:error|could not start):\s*/.exec(CC);
      if (zC) return {
        when: "",
        rest: CC.slice(zC[0].length)
      };
      const IC = /^World code (\w+):\s*/.exec(CC);
      return IC ? {
        when: `in ${IC[1]}`,
        rest: CC.slice(IC[0].length)
      } : {
        when: "",
        rest: CC
      }
    }

    function cC(CC, FC) {
      const zC = FC.replace(/[$.]/g, "\\$&"),
        IC = new RegExp(`(^|[^\\w$.])${zC}\\s*\\(`),
        wC = CC.split("\n").flatMap(((CC, FC) => IC.test(CC) ? [FC + 1] : []));
      return 1 === wC.length ? wC[0] : void 0
    }

    function gC(CC, FC) {
      var zC;
      const IC = GC(CC, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        wC = null === (zC = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(IC)) || void 0 === zC ? void 0 : zC[1],
        gC = wC && void 0 !== FC ? cC(FC, wC) : void 0;
      return gC ? {
        text: GC(CC, !1),
        line: gC
      } : {
        text: IC
      }
    }

    function yC(CC) {
      const FC = CC.split(/\s+or\s+/)[0].trim();
      return /^(a|an|the)\s/i.test(FC) || !/^[a-z]/i.test(FC) ? FC : `${/^[aeiou]/i.test(FC)?"an":"a"} ${FC}`
    }

    function kC(CC, FC) {
      return "string" === CC ? {
        thing: `the text "${FC}"`,
        kind: "text"
      } : "boolean" === CC ? {
        thing: `the value ${FC}`,
        kind: "true or false"
      } : {
        thing: `the number ${FC}`,
        kind: "a number"
      }
    }

    function GC(CC, FC) {
      const zC = CC.replace(IC.k, ""),
        [cC, ...gC] = zC.split("\n"),
        {
          when: GC,
          rest: vC
        } = wC(cC.trim()),
        pC = GC && FC ? ` ${GC}` : "",
        nC = /(?:ApiError:\s*)?(\w+) didn't work/.exec(vC);
      if (nC) {
        var MC, NC, iC, tC, JC;
        const CC = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (MC = null === (NC = gC[0]) || void 0 === NC ? void 0 : NC.trim()) && void 0 !== MC ? MC : ""),
          FC = null === (iC = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (tC = null === (JC = gC[1]) || void 0 === JC ? void 0 : JC.trim()) && void 0 !== tC ? tC : "")) || void 0 === iC ? void 0 : iC[1],
          zC = FC ? yC(FC) : void 0;
        return zC && null !== CC && void 0 !== CC && CC[3] ? `api.${nC[1]} needs ${zC}, but it got ${CC[3]}${pC}.` : CC ? `api.${nC[1]} couldn't use its ${fC=Number(CC[1]),1===fC?"first":2===fC?"second":3===fC?"third":4===fC?"fourth":`#${fC}`} argument${pC}.${zC?` It needs ${zC}.`:""}` : `api.${nC[1]} didn't work${pC}.`
      }
      var fC;
      const UC = /TypeError:\s*(?:(.+?) is )?not a function/.exec(vC);
      if (UC) return UC[1] ? `${UC[1]} isn't a function${pC}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${pC}. Check each name it calls is spelt exactly right.`;
      const SC = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(vC);
      if (SC) return `${SC[1]} isn't defined${pC}. Check the spelling, or create it before using it.`;
      const PC = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(vC);
      if (PC) {
        var WC;
        const CC = null !== (WC = PC[1]) && void 0 !== WC ? WC : PC[3];
        return `Your code tried to read${CC?` .${CC}`:" something"} from ${PC[2]}${pC}: a value it expected wasn't there.`
      }
      const VC = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(vC);
      if (VC) {
        var aC;
        const CC = null !== (aC = VC[1]) && void 0 !== aC ? aC : VC[3];
        return `Your code tried to set ${CC?`.${CC}`:"something"} on ${VC[2]}${pC}: a value it expected wasn't there.`
      }
      const HC = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(vC);
      if (HC) {
        const [, CC, FC, zC] = HC, {
          thing: IC,
          kind: wC
        } = kC(FC, zC);
        return `Your code tried to give ${IC} a .${CC}${pC}, but ${wC} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(vC) ? `A function kept calling itself and never stopped${pC}.` : `Your code hit an error${pC}: ${vC.replace(/^\w*Error:\s*/,"")}`
    }
  },
  43287: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      g: () => yC,
      j: () => gC
    });
    var IC = zC(43294),
      wC = zC(43297),
      cC = zC(1449);
    const gC = new IC.b("aiHelperMistralSafetyCheck"),
      yC = new wC.c((() => {
        gC.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: CC
          } = await zC.e(196).then((() => zC(11247)));
          return (0, cC.jsx)(CC, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            gC.set(!1)
          }
        }
      });
    async function kC() {
      return null !== await gC.refresh() ? gC.get() : null === gC.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await yC.ask(), gC.get())
    }
  },
  43297: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC
    });
    var IC = zC(43267);
    class wC {
      constructor(CC, FC) {
        this.accept = CC, this.popup = FC, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var CC, FC;
          const [{
            NotificationProvider: cC
          }, gC] = await Promise.all([Promise.resolve().then((() => zC(1874))), this.popup.notice()]), yC = cC.showPromptPopup({
            title: this.popup.title,
            subtitle: gC,
            confirmText: this.popup.confirmText,
            cancelText: null !== (CC = null === (FC = this.popup.optOut) || void 0 === FC ? void 0 : FC.cancelText) && void 0 !== CC ? CC : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: IC.c
          });
          this.closePopup = yC.tearDownNotification;
          const kC = await yC.getResult();
          if (!0 === kC) this.accept();
          else if (!1 === kC) {
            var wC;
            null === (wC = this.popup.optOut) || void 0 === wC || wC.decline()
          }
          return !0 === kC
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  43367: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => wC,
      e: () => IC
    });
    const IC = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function wC(CC, FC, zC) {
      return {
        key: CC,
        label: `Code block at ${FC.join(", ")}`,
        codeBlock: !0,
        pos: FC,
        canChangePos: zC
      }
    }
  },
  43360: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => IC,
      e: () => cC,
      f: () => gC,
      j: () => wC
    });
    const IC = "code block",
      wC = "World Code/";

    function cC(CC) {
      return CC.trim().toLowerCase().startsWith(wC.toLowerCase())
    }

    function gC(CC) {
      return CC.trim().slice(wC.length).replace(/^\.?\//, "")
    }
  },
  43294: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => kC,
      e: () => vC
    });
    var IC = zC(81),
      wC = zC(37),
      cC = zC(53);
    let gC = null;
    async function yC() {
      var CC, FC;
      return gC ??= Promise.resolve().then((() => zC(1479))).then((CC => CC.userContextManager)), null !== (CC = null === (FC = (await gC).peekCurrentUserContextOwner()) || void 0 === FC ? void 0 : FC.whamm) && void 0 !== CC ? CC : null
    }
    class kC {
      constructor(CC) {
        this.storageKey = CC, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = CC => (this.listen(), this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        })
      }
      get() {
        var CC, FC;
        return null === this.player ? null : null !== (CC = null !== (FC = this.unsaved.get(this.player)) && void 0 !== FC ? FC : this.readAnswers()[this.player]) && void 0 !== CC ? CC : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const CC = this.accountChanges,
          FC = await yC().catch((CC => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, CC), null)));
        return null !== FC && FC !== this.player && CC === this.accountChanges && (this.player = FC, this.notify()), this.get()
      }
      set(CC) {
        null !== this.player ? (cC.k.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: CC
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, CC), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const CC = cC.k.getItem(this.storageKey);
        return null !== CC && "object" === typeof CC ? CC : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), wC.k.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const CC of this.listeners) CC()
      }
    }

    function GC(CC) {
      return {
        answer: CC.get(),
        hasPlayer: null !== CC.getPlayer()
      }
    }

    function vC(CC) {
      const [FC, zC] = (0, IC.useState)((() => GC(CC)));
      return (0, IC.useEffect)((() => {
        const FC = CC.subscribe((() => {
          zC(GC(CC))
        }));
        return CC.refresh(), FC
      }), [CC]), FC
    }
  },
  43299: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => iC,
      e: () => gC,
      f: () => GC,
      j: () => vC,
      m: () => NC,
      q: () => pC,
      r: () => kC,
      v: () => nC,
      y: () => MC
    });
    var IC = zC(81),
      wC = zC(53),
      cC = zC(119);
    class gC {
      constructor(CC, FC, zC) {
        let IC = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = CC, this.defaultValue = FC, this.parse = zC, this.canChange = IC, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var CC;
          null === this.value && (this.value = null !== (CC = this.parse(wC.k.getItem(this.storageKey))) && void 0 !== CC ? CC : this.defaultValue);
          return this.value
        }, this.set = CC => {
          this.value = CC, wC.k.setItem(this.storageKey, CC);
          for (const FC of this.listeners) FC(CC)
        }
      }
      subscribe(CC) {
        return this.listeners.add(CC), () => {
          this.listeners.delete(CC)
        }
      }
    }

    function yC(CC) {
      return "boolean" === typeof CC ? CC : null
    }
    const kC = new gC("codeEditorLightMode", !1, yC),
      GC = new gC("codeEditorAiHints", !0, yC),
      vC = new gC("codeEditorAiKeySafetyCheck", !0, yC, cC.featureFlags.isOwnTopLevelSite),
      pC = new gC("codeEditorErrorNotes", !0, yC),
      nC = new gC("codeEditorLogNotes", !1, yC),
      MC = new gC("codeEditorWhatRan", !1, yC),
      NC = new gC("codeEditorConsoleShown", !0, yC);

    function iC(CC) {
      const [FC, zC] = (0, IC.useState)(CC.get);
      return (0, IC.useEffect)((() => {
        const FC = CC.subscribe(zC);
        return zC(CC.get()), FC
      }), [CC]), [FC, CC.set]
    }
  },
  43267: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => IC
    });
    const IC = "CodeEditorPopup"
  },
  43308: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => GC,
      h: () => kC
    });
    var IC = zC(1874),
      wC = zC(43287),
      cC = zC(43299),
      gC = zC(43267);

    function yC(CC, FC, zC) {
      CC ? zC(!0) : IC.NotificationProvider.showPromptPopup({
        title: FC,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: gC.c
      }).getResult().then((CC => {
        !0 === CC && zC(!1)
      }))
    }

    function kC(CC) {
      yC(CC, "aiHelperSafetyCheck:offWarning", (CC => {
        wC.j.set(CC)
      }))
    }

    function GC(CC) {
      yC(CC, "codeEditorAiKeySafetyCheck:offWarning", cC.j.set)
    }
  },
  43329: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC,
      f: () => cC,
      j: () => gC
    });
    var IC = zC(43239);

    function wC(CC, FC) {
      return "errors" === FC ? (0, IC.l)(CC.kind) : "logs" !== FC || ("log" === CC.kind || "result" === CC.kind)
    }

    function cC(CC) {
      return "pending" === CC.verdict
    }

    function gC(CC) {
      return CC.findLast((CC => !cC(CC)))
    }
  },
  43345: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(43239);

    function wC(CC) {
      var FC;
      let {
        kind: zC,
        text: IC,
        callback: wC,
        codeBlock: cC,
        location: gC
      } = CC;
      return JSON.stringify([zC, null !== wC && void 0 !== wC ? wC : null, null !== cC && void 0 !== cC ? cC : null, gC ? [gC.path, gC.line, null !== (FC = gC.column) && void 0 !== FC ? FC : null] : null, IC])
    }

    function cC(CC, FC) {
      return "log" === CC ? FC.replace(/^Log: /, "") : "error" === CC ? FC.replace(IC.k, "") : FC
    }
    class gC {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(CC, FC, zC, gC, yC, kC) {
        var GC, vC;
        const pC = cC(zC.kind, gC),
          nC = null !== (GC = zC.repeats) && void 0 !== GC ? GC : 1,
          MC = null === (vC = zC.codeBlock) || void 0 === vC ? void 0 : vC.pos,
          NC = wC({
            kind: zC.kind,
            text: pC,
            callback: zC.callback,
            codeBlock: MC,
            location: zC.location
          }),
          iC = this.outputRunEntryIds.get(NC),
          tC = void 0 === iC ? -1 : CC.findIndex((CC => CC.id === iC));
        if (-1 !== tC) {
          const zC = {
            ...CC[tC],
            count: CC[tC].count + nC,
            lastAt: kC
          };
          return {
            entries: [...CC.slice(0, tC), zC, ...CC.slice(tC + 1)],
            runs: FC
          }
        }
        const JC = {
          id: this.nextEntryId++,
          kind: zC.kind,
          text: pC,
          ...void 0 !== zC.callback ? {
            callback: zC.callback
          } : {},
          ...MC ? {
            codeBlock: MC
          } : {},
          ...zC.location ? {
            location: zC.location
          } : {},
          count: nC,
          lastAt: kC,
          runId: yC
        };
        if (this.outputRunEntryIds.set(NC, JC.id), CC.length < 500) return {
          entries: [...CC, JC],
          runs: FC
        };
        const fC = [...CC, JC],
          UC = fC.findIndex((CC => {
            let {
              kind: FC
            } = CC;
            return !(0, IC.l)(FC)
          })),
          SC = -1 === UC ? 0 : UC,
          PC = fC[SC],
          WC = [...fC.slice(0, SC), ...fC.slice(SC + 1)],
          VC = wC(PC);
        return this.outputRunEntryIds.get(VC) === PC.id && this.outputRunEntryIds.delete(VC), {
          entries: WC,
          runs: FC.filter((CC => CC.id >= WC[0].runId))
        }
      }
    }
  },
  43336: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => GC,
      i: () => vC
    });
    var IC = zC(43239),
      wC = zC(3995),
      cC = zC(43016),
      gC = zC(43345),
      yC = zC(43329),
      kC = zC(43354);
    const GC = 2e4;
    const vC = new class {
      constructor(CC) {
        this.deps = CC, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new gC.d, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = CC => (this.listeners.add(CC), this.listen(), () => {
          this.listeners.delete(CC), this.stopIfUnheard()
        }), this.subscribeErrors = CC => (this.errorListeners.add(CC), this.listen(), () => {
          this.errorListeners.delete(CC), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), GC)
      }
      clear() {
        var CC, FC;
        this.entryMerger.forgetRepeats();
        const zC = null !== (CC = null === (FC = (0, yC.j)(this.state.runs)) || void 0 === FC ? void 0 : FC.id) && void 0 !== CC ? CC : 0,
          IC = this.state.runs.filter((CC => CC.id >= zC));
        this.setState({
          ...this.state,
          entries: [],
          runs: IC
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((CC => {
          this.addLine(CC)
        })), this.deps.source.subscribeActivity((CC => {
          this.addActivity(CC)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const CC of this.stopListening) CC();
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
      withoutEmptyRuns(CC) {
        const FC = (0, yC.j)(this.state.runs),
          zC = new Set(this.state.entries.map((CC => CC.runId)));
        return CC.filter((CC => (0, yC.f)(CC) || CC === FC || zC.has(CC.id)))
      }
      addRun(CC, FC) {
        this.armLeave();
        const zC = "pending" === CC,
          IC = this.withoutEmptyRuns(this.state.runs),
          wC = IC.findIndex(yC.f),
          cC = zC || -1 === wC ? IC.length : wC,
          gC = cC === IC.length ? this.nextRunId : IC[cC].id;
        this.nextRunId++;
        const kC = {
            id: gC,
            startedAt: this.deps.now(),
            verdict: CC,
            callbacks: [],
            mine: FC
          },
          GC = IC.slice(cC).map((CC => ({
            ...CC,
            id: CC.id + 1
          }))),
          vC = [...IC.slice(0, cC), kC, ...GC];
        return zC ? this.setState({
          ...this.state,
          runs: vC
        }) : this.beginOutputRun(vC, CC), gC
      }
      beginOutputRun(CC, FC) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: CC,
          activity: "notStarted" === FC ? this.state.activity : null
        })
      }
      updateRun(CC, FC) {
        const zC = this.state.runs.map((zC => zC.id === CC ? {
          ...zC,
          ...FC
        } : zC));
        this.setState({
          ...this.state,
          runs: zC
        })
      }
      answerRun(CC) {
        var FC, zC, IC;
        const wC = this.state.runs.at(-1),
          cC = (null === wC || void 0 === wC ? void 0 : wC.id) === this.lateRunId && "unchanged" === wC.verdict && this.deps.now() - wC.startedAt < 6e4,
          gC = null !== (FC = this.state.runs.findLast(yC.f)) && void 0 !== FC ? FC : cC ? wC : void 0;
        if (!gC) return null;
        this.lateRunId = null;
        const kC = null !== (zC = null === (IC = (0, yC.j)(this.state.runs)) || void 0 === IC ? void 0 : IC.callbacks) && void 0 !== zC ? zC : [];
        return this.beginOutputRun(this.state.runs.map((FC => FC === gC ? {
          ...FC,
          verdict: CC,
          callbacks: []
        } : (0, yC.f)(FC) ? {
          ...FC,
          verdict: "unchanged",
          callbacks: kC
        } : FC)), CC), gC.id
      }
      settleUnansweredRuns() {
        var CC, FC;
        const zC = this.deps.now(),
          IC = this.state.runs.filter((CC => (0, yC.f)(CC) && zC - CC.startedAt >= GC));
        if (0 === IC.length) {
          const CC = this.state.runs.find(yC.f);
          return void(CC && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), CC.startedAt + GC - zC))
        }
        const wC = null !== (CC = null === (FC = (0, yC.j)(this.state.runs)) || void 0 === FC ? void 0 : FC.callbacks) && void 0 !== CC ? CC : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = IC[IC.length - 1].id;
        const cC = this.state.runs.map((CC => IC.includes(CC) ? {
          ...CC,
          verdict: "unchanged",
          callbacks: wC
        } : CC));
        this.setState({
          ...this.state,
          runs: cC
        })
      }
      followLoad(CC, FC) {
        var zC;
        const IC = this.outputLoad;
        if (null !== IC && CC <= IC.load && (null !== IC.runId || !FC)) return this.outputLoad = {
          ...IC,
          started: IC.started || FC
        }, this.outputLoad;
        const wC = null === IC && !FC && !this.state.runs.some(yC.f) ? null : null !== (zC = this.answerRun("running")) && void 0 !== zC ? zC : this.addRun("running", !1);
        return this.outputLoad = {
          load: CC,
          runId: wC,
          started: FC
        }, this.outputLoad
      }
      addLine(CC) {
        var FC;
        let {
          content: zC,
          worldCodeOutput: cC
        } = CC;
        if (!cC) return;
        this.armLeave();
        const gC = void 0 === cC.load ? null : this.followLoad(cC.load, "started" === cC.kind);
        if ("started" === cC.kind) {
          var kC;
          if (gC && null !== gC.runId) this.updateRun(gC.runId, {
            verdict: "running",
            callbacks: null !== (kC = cC.callbacks) && void 0 !== kC ? kC : [],
            mine: !0 === cC.submittedByYou
          });
          return
        }
        const GC = "notStarted" === cC.kind || "error" === cC.kind && cC.callback === IC.h;
        gC && null !== gC.runId && GC && !gC.started ? this.updateRun(gC.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== cC.kind || null !== (null === gC || void 0 === gC ? void 0 : gC.runId) && (gC || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const vC = (0, wC.i)(zC),
          pC = (0, yC.j)(this.state.runs),
          nC = null !== (FC = null === pC || void 0 === pC ? void 0 : pC.id) && void 0 !== FC ? FC : 0,
          MC = (0, IC.l)(cC.kind),
          {
            entries: NC,
            runs: iC
          } = this.entryMerger.add(this.state.entries, this.state.runs, cC, vC, nC, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: NC,
            runs: iC
          }), MC) {
          var tC;
          const CC = {
            text: vC,
            runId: nC,
            mine: null !== (tC = null === pC || void 0 === pC ? void 0 : pC.mine) && void 0 !== tC && tC
          };
          for (const FC of this.errorListeners) FC(CC)
        }
      }
      addActivity(CC) {
        let {
          load: FC,
          windowMs: zC,
          callbacks: IC
        } = CC;
        if (this.armLeave(), this.followLoad(FC, !1).load !== FC) return;
        const wC = this.deps.now(),
          cC = {
            windowMs: zC,
            callbacks: IC.map((CC => {
              let {
                callback: FC,
                runs: zC,
                recentRuns: IC,
                errors: cC,
                ms: gC,
                lastRanMsAgo: yC
              } = CC;
              return {
                callback: FC,
                runs: zC,
                recentRuns: IC,
                errors: cC,
                ms: gC,
                lastRanAt: null === yC ? null : wC - yC
              }
            })).sort(((CC, FC) => CC.callback.localeCompare(FC.callback)))
          };
        this.setState({
          ...this.state,
          activity: cC
        })
      }
      setState(CC) {
        this.state = CC;
        for (const FC of this.listeners) FC()
      }
    }({
      source: new kC.b,
      onNextLeave: cC.c,
      now: Date.now,
      setTimeout: (CC, FC) => {
        window.setTimeout(CC, FC)
      }
    })
  },
  43354: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => wC
    });
    var IC = zC(37);
    class wC {
      subscribeChat(CC) {
        return (0, IC.o)("chat", CC)
      }
      subscribeActivity(CC) {
        return (0, IC.o)("worldCodeCallbackActivity", CC)
      }
      subscribeRuns(CC) {
        return (0, IC.o)("codeBlockRun", CC)
      }
    }
  },
  43282: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => PC,
      E: () => ZC,
      F: () => bC,
      I: () => MC,
      J: () => uC,
      N: () => RC,
      P: () => OC,
      S: () => DC,
      d: () => iC,
      g: () => kC,
      i: () => tC,
      l: () => xC,
      o: () => yC,
      s: () => vC,
      v: () => NC,
      z: () => JC
    });
    var IC = zC(5094),
      wC = zC(43278);
    const cC = "bloxd-world-code-directory-sync",
      gC = "handles",
      yC = "[INVALID SCHEMATIC PLACEHOLDER]";

    function kC(CC, FC) {
      return `${CC}::${FC}`
    }
    const GC = new Set(["node_modules", ".git"]);

    function vC() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function pC(CC) {
      return CC instanceof DOMException && "AbortError" === CC.name
    }

    function nC() {
      return new Promise(((CC, FC) => {
        const zC = indexedDB.open(cC, 1);
        zC.onupgradeneeded = () => {
          const CC = zC.result;
          CC.objectStoreNames.contains(gC) || CC.createObjectStore(gC)
        }, zC.onsuccess = () => {
          CC(zC.result)
        }, zC.onerror = () => {
          var CC;
          FC(null !== (CC = zC.error) && void 0 !== CC ? CC : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function MC(CC, FC) {
      const zC = await nC();
      try {
        await new Promise(((IC, wC) => {
          const cC = zC.transaction(gC, "readwrite");
          cC.objectStore(gC).put(FC, CC), cC.oncomplete = () => {
            IC()
          }, cC.onerror = () => {
            var CC;
            wC(null !== (CC = cC.error) && void 0 !== CC ? CC : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        zC.close()
      }
    }
    async function NC(CC) {
      const FC = await nC();
      try {
        return await new Promise(((zC, IC) => {
          const wC = FC.transaction(gC, "readonly").objectStore(gC).get(CC);
          wC.onsuccess = () => {
            var CC;
            zC(null !== (CC = wC.result) && void 0 !== CC ? CC : null)
          }, wC.onerror = () => {
            var CC;
            IC(null !== (CC = wC.error) && void 0 !== CC ? CC : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        FC.close()
      }
    }
    async function iC(CC) {
      const FC = await nC();
      try {
        await new Promise(((zC, IC) => {
          const wC = FC.transaction(gC, "readwrite");
          wC.objectStore(gC).delete(CC), wC.oncomplete = () => {
            zC()
          }, wC.onerror = () => {
            var CC;
            IC(null !== (CC = wC.error) && void 0 !== CC ? CC : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        FC.close()
      }
    }
    async function tC(CC) {
      const FC = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await CC.queryPermission(FC) || "granted" === await CC.requestPermission(FC)
    }
    async function JC(CC) {
      if (!vC()) return null;
      try {
        const FC = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await MC(CC, FC), FC
      } catch (FC) {
        if (pC(FC)) return null;
        throw FC
      }
    }

    function fC(CC) {
      return CC.startsWith(".") || GC.has(CC)
    }

    function UC(CC) {
      if (!CC) return !0;
      const FC = CC.split("/");
      for (const zC of FC)
        if ("" === zC || "." === zC || ".." === zC) return !1;
      return !0
    }
    async function SC(CC, FC, zC) {
      for await (const [cC, gC] of CC.entries()) {
        if ("directory" === gC.kind) {
          if (fC(cC)) continue;
          const CC = FC ? `${FC}/${cC}` : cC;
          if (!UC(CC)) continue;
          await SC(gC, CC, zC);
          continue
        }
        const CC = FC ? `${FC}/${cC}` : cC;
        if (!(0, IC.u)(CC) && !(0, wC.c)(CC)) continue;
        const yC = await gC.getFile();
        zC[CC] = (0, wC.c)(CC) ? await EC(yC) : await yC.text()
      }
    }
    async function PC(CC) {
      const FC = {};
      return await SC(CC, "", FC), FC
    }

    function WC(CC) {
      return !(!CC || CC !== CC.trim() || CC.startsWith("/") || CC.includes("\\") || CC.includes("\0")) && UC(CC)
    }
    async function VC(CC, FC, zC) {
      const IC = FC.split("/"),
        wC = IC[IC.length - 1];
      let cC = CC;
      for (let gC = 0; gC < IC.length - 1; gC++) cC = await cC.getDirectoryHandle(IC[gC], {
        create: zC
      });
      return {
        dir: cC,
        fileName: wC
      }
    }
    async function aC(CC, FC, zC) {
      if (!WC(FC)) throw new Error(`Refusing to write unsafe path: ${FC}`);
      const {
        dir: IC,
        fileName: wC
      } = await VC(CC, FC, !0), cC = await IC.getFileHandle(wC, {
        create: !0
      }), gC = await cC.createWritable();
      await gC.write(zC), await gC.close()
    }
    async function HC(CC, FC) {
      if (!WC(FC)) return null;
      try {
        const {
          dir: zC,
          fileName: IC
        } = await VC(CC, FC, !1), wC = await zC.getFileHandle(IC), cC = await wC.getFile();
        return await cC.text()
      } catch (zC) {
        if (zC instanceof DOMException && ("NotFoundError" === zC.name || "NotAllowedError" === zC.name)) return null;
        throw zC
      }
    }
    async function RC(CC, FC, zC) {
      await HC(CC, FC) !== zC && await aC(CC, FC, zC)
    }
    async function OC(CC, FC, zC) {
      if (!(0, IC.u)(FC) && !(0, wC.c)(FC)) throw new Error(`Refusing to write non-allowlisted path: ${FC}`);
      if ((0, wC.c)(FC)) {
        if (await QC(CC, FC) === yC) throw new Error(`Move the binary schematic ${FC} outside the linked folder before syncing its placeholder`)
      }
      await aC(CC, FC, zC)
    }
    async function bC(CC, FC) {
      if (!WC(FC)) throw new Error(`Refusing to remove unsafe path: ${FC}`);
      try {
        const {
          dir: zC,
          fileName: IC
        } = await VC(CC, FC, !1);
        await zC.removeEntry(IC)
      } catch (zC) {
        if (zC instanceof DOMException && ("NotFoundError" === zC.name || "NotAllowedError" === zC.name)) return;
        throw zC
      }
    }
    async function xC(CC, FC) {
      if (!WC(FC)) return null;
      try {
        const zC = FC.split("/");
        let IC = CC;
        for (const CC of zC) IC = await IC.getDirectoryHandle(CC);
        return IC
      } catch (zC) {
        if (zC instanceof DOMException && ("NotFoundError" === zC.name || "NotAllowedError" === zC.name)) return null;
        throw zC
      }
    }
    async function ZC(CC, FC) {
      if ((0, IC.u)(FC) || (0, wC.c)(FC)) {
        if ((0, wC.c)(FC)) {
          if (await QC(CC, FC) === yC) throw new Error(`Refusing to remove a binary schematic: ${FC}`)
        }
        await bC(CC, FC)
      }
    }
    async function EC(CC) {
      if (CC.size > 64) return yC;
      const FC = await CC.text();
      return Array.from(FC).some((CC => {
        const FC = CC.charCodeAt(0);
        return FC < 9 || FC > 13 && FC < 32 || 65533 === FC
      })) ? yC : FC
    }
    async function QC(CC, FC) {
      try {
        const {
          dir: zC,
          fileName: IC
        } = await VC(CC, FC, !1);
        return await EC(await (await zC.getFileHandle(IC)).getFile())
      } catch (zC) {
        if (zC instanceof DOMException && "NotFoundError" === zC.name) return null;
        throw zC
      }
    }
    async function DC(CC, FC) {
      const zC = await PC(CC);
      for (const IC of Object.keys(zC)) IC in FC || (0, wC.c)(IC) || await ZC(CC, IC);
      for (const [cC, gC] of Object.entries(FC))((0, IC.u)(cC) || (0, wC.c)(cC)) && await OC(CC, cC, gC)
    }

    function uC(CC, FC) {
      var zC, IC;
      let wC = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const cC = null !== (zC = wC.debounceMs) && void 0 !== zC ? zC : 300,
        gC = null !== (IC = wC.pollMs) && void 0 !== IC ? IC : 1e3;
      let yC = !1,
        kC = null,
        GC = null,
        vC = null;
      const pC = () => {
          yC || (kC && clearTimeout(kC), kC = setTimeout((() => {
            kC = null, nC()
          }), cC))
        },
        nC = async () => {
          if (!yC) try {
            if (!await tC(CC, "readwrite")) return;
            const zC = await PC(CC);
            yC || FC(zC)
          } catch (zC) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", zC)
          }
        };
      nC();
      const MC = window.FileSystemObserver;
      if (MC) try {
        vC = new MC((() => {
          pC()
        })), vC.observe(CC, {
          recursive: !0
        })
      } catch (NC) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", NC), vC = null
      }
      return vC || (GC = setInterval((() => {
        pC()
      }), gC)), () => {
        yC = !0, kC && clearTimeout(kC), GC && clearInterval(GC), vC && vC.disconnect()
      }
    }
  },
  43053: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => UC
    });
    var IC = zC(1644),
      wC = zC(81),
      cC = zC(98),
      gC = zC(1598),
      yC = zC(1420),
      kC = zC.n(yC),
      GC = zC(2470),
      vC = zC(1918),
      pC = zC(1654),
      nC = zC(2028),
      MC = zC(2325),
      NC = zC(2020),
      iC = zC(2333),
      tC = zC(1985),
      JC = zC(1449);
    const fC = 14;

    function UC(CC) {
      let {
        className: FC,
        triggerElementRef: zC,
        options: yC
      } = CC;
      const {
        t: UC
      } = (0, gC.D)(), [SC, PC] = (0, wC.useState)(!1), [WC, VC] = (0, wC.useState)({
        x: 0,
        y: 0
      }), aC = (0, wC.useRef)(null), HC = yC.filter((CC => !1 !== CC.show)), RC = (0, wC.useRef)(!1);
      return RC.current = HC.length > 0, (0, wC.useEffect)((() => {
        let CC = null;
        const FC = FC => {
            CC = {
              x: FC.clientX,
              y: FC.clientY
            }
          },
          IC = FC => {
            if (null === CC || !(0, NC.b)(CC, FC)) return;
            CC = null, RC.current && (0, iC.m)();
            const zC = fC * (0, GC.getRemInPx)();
            VC({
              x: Math.min(FC.clientX, window.innerWidth - zC - 5),
              y: FC.clientY
            }), PC((CC => !CC))
          },
          wC = CC => {
            var FC;
            null !== (FC = aC.current) && void 0 !== FC && FC.contains(CC.relatedTarget) || PC(!1)
          },
          cC = zC.current;
        return cC.addEventListener("pointerdown", FC), cC.addEventListener("pointerup", IC), cC.addEventListener("mouseleave", wC), () => {
          cC.removeEventListener("pointerdown", FC), cC.removeEventListener("pointerup", IC), cC.removeEventListener("mouseleave", wC)
        }
      }), [zC]), (0, wC.useEffect)((() => {
        if (SC) return (0, MC.c)("pointerdown", (CC => {
          !aC.current || aC.current.contains(CC.target) || zC.current.contains(CC.target) || PC(!1)
        }))
      }), [SC, zC]), (0, wC.useLayoutEffect)((() => {
        if (!SC || !aC.current) return;
        const CC = aC.current.getBoundingClientRect().height,
          FC = Math.max(5, window.innerHeight - CC - 5);
        WC.y > FC && VC({
          x: WC.x,
          y: FC
        })
      }), [SC, WC]), (0, pC.j)("popup", aC, (() => {
        PC(!1)
      }), SC), SC && 0 !== HC.length ? (0, cC.createPortal)((0, JC.jsx)(IC.d, {
        level: 3,
        surface: "raised",
        ref: aC,
        className: kC()("FloatingActions", {
          [FC]: FC
        }),
        style: {
          width: `${fC}rem`,
          top: WC.y,
          left: WC.x
        },
        children: HC.map((CC => {
          let {
            icon: FC,
            text: zC,
            onPointerDown: IC,
            analyticsClick: wC
          } = CC;
          return (0, JC.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: CC => {
              (0, iC.r)(), void 0 !== wC && (0, nC.reportAnalyticsClick)(wC), IC(CC), PC(!1), CC.stopPropagation()
            },
            children: [(0, JC.jsx)(vC.d, {
              name: FC
            }), (0, JC.jsx)("div", {
              children: UC(zC)
            })]
          }, zC)
        }))
      }), (0, tC.e)()) : null
    }
  },
  43062: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => NC
    });
    var IC = zC(2778),
      wC = zC(5119),
      cC = zC(43065),
      gC = zC(43071);
    const yC = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function kC(CC, FC, zC) {
      return null === FC ? {
        message: {
          key: "lobbyManageEntry:noAnswer"
        },
        next: null
      } : FC.ok ? {
        message: {
          key: yC[CC.type]
        },
        next: zC
      } : {
        message: {
          fromServer: FC.message
        },
        next: null
      }
    }

    function GC(CC, FC) {
      var zC, IC;
      return null !== (zC = null !== (IC = CC.here.find((CC => CC.name === FC))) && void 0 !== IC ? IC : CC.away.find((CC => CC.name === FC))) && void 0 !== zC ? zC : null
    }

    function vC(CC, FC) {
      return async () => kC(CC, await (0, cC.f)(CC), FC())
    }

    function pC(CC) {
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
        run: vC({
          type: "unban",
          name: CC
        }, (() => null))
      }
    }

    function nC(CC) {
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
        run: vC({
          type: "ban",
          name: CC
        }, (() => pC(CC)))
      }
    }

    function MC(CC, FC) {
      if (null === CC) return [];
      const zC = [],
        IC = GC(CC, FC);
      var cC, yC;
      null !== IC && void 0 !== IC && IC.can.kick && zC.push((cC = FC, yC = IC.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: vC({
          type: "kick",
          name: cC
        }, (() => yC ? nC(cC) : null))
      })), null !== IC && void 0 !== IC && IC.can.ban && zC.push(nC(FC));
      const kC = null !== IC && (0, gC.j)(IC).length > 0;
      let pC = "lobbyManageEntry:manageLobby";
      return kC && (pC = "none" === IC.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), zC.push({
        kind: "leave",
        icon: "users-gear",
        text: pC,
        destructive: !1,
        onClick: () => {
          (0, wC.e)({
            page: "players",
            focusName: FC,
            source: kC ? "profile_card_role" : "profile_card"
          })
        }
      }), zC
    }

    function NC(CC) {
      var FC;
      return MC(null !== (FC = IC.d.get("lobbyManage")) && void 0 !== FC ? FC : null, CC)
    }
  },
  43065: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => pC,
      f: () => GC
    });
    var IC = zC(2028),
      wC = zC(2778),
      cC = zC(2744);
    const gC = 1e4;
    let yC = 0;

    function kC(CC, FC) {
      var zC;
      return null !== (zC = null === CC || void 0 === CC ? void 0 : CC.results.find((CC => CC.requestId === FC))) && void 0 !== zC ? zC : null
    }

    function GC(CC) {
      const FC = ++yC;
      return new Promise((zC => {
        const yC = FC => {
            GC(), clearTimeout(vC), !1 === (null === FC || void 0 === FC ? void 0 : FC.ok) && (0, IC.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: CC.type
            }), zC(FC)
          },
          GC = wC.d.subscribe("lobbyManage", (CC => {
            const zC = kC(CC, FC);
            null !== zC && yC(zC)
          })),
          vC = setTimeout((() => {
            yC(null)
          }), gC);
        cC.gameBridge.send("lobbyManage", {
          ...CC,
          requestId: FC
        })
      }))
    }
    const vC = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class pC {
      constructor(CC) {
        let FC = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : GC;
        this.onChange = CC, this.sendAction = FC, this.pending = new Map, this.statuses = new Map
      }
      send(CC, FC, zC) {
        var IC;
        return this.statuses.delete(FC), this.pending.set(FC, (null !== (IC = this.pending.get(FC)) && void 0 !== IC ? IC : 0) + 1), this.sendAction(CC).then((CC => {
          var IC;
          const wC = null !== CC && void 0 !== CC ? CC : {
              requestId: -1,
              ok: !1,
              message: vC
            },
            cC = (null !== (IC = this.pending.get(FC)) && void 0 !== IC ? IC : 1) - 1;
          cC > 0 ? this.pending.set(FC, cC) : this.pending.delete(FC);
          const gC = !wC.ok || wC.message.length > 0 ? wC.message : null === zC ? null : [zC];
          return null !== gC && this.statuses.set(FC, {
            ok: wC.ok,
            text: gC,
            until: Date.now() + 4e3
          }), this.onChange(), wC
        }))
      }
      show(CC, FC) {
        this.statuses.set(CC, {
          ...FC,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(CC) {
        for (const [FC, zC] of this.statuses) zC.until <= CC && this.statuses.delete(FC)
      }
      nextDeadline() {
        let CC = null;
        for (const zC of this.statuses.values()) {
          var FC;
          CC = Math.min(null !== (FC = CC) && void 0 !== FC ? FC : 1 / 0, zC.until)
        }
        return CC
      }
      statusOf(CC, FC) {
        const zC = this.statuses.get(CC);
        return !zC || zC.until <= FC ? null : {
          ok: zC.ok,
          text: zC.text
        }
      }
      isPending(CC) {
        return this.pending.has(CC)
      }
    }
  },
  43071: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => yC,
      f: () => pC,
      h: () => vC,
      j: () => GC,
      k: () => gC,
      n: () => IC,
      p: () => cC
    });
    const IC = 2;

    function wC(CC, FC, zC) {
      const IC = CC.filter((CC => CC.name !== FC)),
        wC = IC.filter((CC => "none" === CC.role)).sort(((CC, FC) => FC.at - CC.at)),
        cC = IC.filter((CC => "none" !== CC.role)).sort(((CC, FC) => zC.indexOf(CC.role) - zC.indexOf(FC.role) || FC.at - CC.at));
      return [...CC.some((CC => CC.name === FC)) && null !== FC ? [FC] : [], ...[...wC, ...cC].map((CC => CC.name))]
    }

    function cC(CC, FC) {
      const zC = CC.banned.map((CC => CC.name)),
        IC = new Set(zC);
      return {
        here: wC(CC.here, FC, CC.roles.map((CC => CC.role))),
        away: CC.away.filter((CC => !IC.has(CC.name))).map((CC => CC.name)),
        banned: zC
      }
    }

    function gC(CC, FC, zC) {
      const IC = new Set([...CC.here, ...CC.away, ...CC.banned]),
        wC = cC(FC, zC),
        gC = FC => {
          const zC = wC[FC].filter((CC => !IC.has(CC)));
          for (const CC of zC) IC.add(CC);
          return [...CC[FC], ...zC]
        };
      return {
        here: gC("here"),
        away: gC("away"),
        banned: gC("banned")
      }
    }

    function yC(CC, FC) {
      const zC = CC.here.find((CC => CC.name === FC));
      if (zC) return {
        section: "here",
        player: zC
      };
      const IC = CC.banned.find((CC => CC.name === FC));
      if (IC) return {
        section: "banned",
        bannedAt: IC.at
      };
      const wC = CC.away.find((CC => CC.name === FC));
      return wC ? {
        section: "away",
        player: wC
      } : {
        section: "gone"
      }
    }
    const kC = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function GC(CC) {
      const FC = CC.can.roles.filter((FC => "none" !== FC || "none" !== CC.role));
      return FC.some((FC => FC !== CC.role)) ? FC : []
    }

    function vC(CC, FC) {
      if ("banned" === CC.section) return {
        ...kC,
        unban: !0
      };
      if ("gone" === CC.section) return kC;
      const {
        player: zC
      } = CC, IC = "here" === CC.section, wC = GC(zC), cC = IC && FC && null !== zC.gamemode && zC.can.gamemode;
      return {
        gamemode: cC,
        roles: wC,
        fixedRole: 0 !== wC.length || "none" === zC.role && !cC ? null : zC.role,
        kick: IC && zC.can.kick,
        ban: zC.can.ban,
        unban: !1
      }
    }

    function pC(CC, FC) {
      return CC.here.filter((CC => CC.name !== FC && "none" === CC.role && CC.can.kick)).length
    }
  },
  43284: (CC, FC, zC) => {
    zC.d(FC, {
      b: () => gC,
      e: () => yC
    });
    var IC = zC(81),
      wC = zC(5096),
      cC = zC(43065);

    function gC() {
      const CC = (0, wC.l)("lobbyManage"),
        [FC, zC] = (0, IC.useReducer)((CC => CC + 1), 0),
        [gC] = (0, IC.useState)((() => new cC.b(zC)));
      return (0, IC.useEffect)((() => {
        const CC = gC.nextDeadline();
        if (null === CC) return;
        const FC = setTimeout((() => {
          gC.expire(Date.now()), zC()
        }), Math.max(0, CC - Date.now()));
        return () => {
          clearTimeout(FC)
        }
      })), (0, IC.useMemo)((() => null === CC ? null : {
        state: CC,
        send: (CC, FC, IC) => {
          const wC = gC.send(CC, FC, null !== IC && void 0 !== IC ? IC : null);
          return zC(), wC
        },
        statusOf: CC => gC.statusOf(CC, Date.now()),
        showStatus: (CC, FC) => {
          gC.show(CC, FC)
        },
        isPending: CC => gC.isPending(CC)
      }), [CC, FC, gC])
    }

    function yC() {
      const [CC, FC] = (0, IC.useState)(new Map);
      return {
        get: FC => CC.get(FC),
        hold: (0, IC.useCallback)(((CC, zC, IC) => {
          FC((FC => new Map(FC).set(CC, zC))), IC.then((() => {
            FC((FC => {
              const zC = new Map(FC);
              return zC.delete(CC), zC
            }))
          }))
        }), [])
      }
    }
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
  39776: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => HC,
      f: () => VC,
      h: () => aC,
      l: () => NC
    });
    var IC = zC(1420),
      wC = zC.n(IC),
      cC = zC(81),
      gC = zC(98),
      yC = zC(1895),
      kC = zC(1992),
      GC = zC(1889),
      vC = zC(1654),
      pC = zC(1598),
      nC = zC(39784),
      MC = zC(1449);

    function NC(CC) {
      const [FC, zC] = (0, cC.useState)((() => (0, nC.o)(CC)));
      return (0, cC.useEffect)((() => (zC((0, nC.o)(CC)), (0, nC.P)((() => {
        zC((0, nC.o)(CC))
      })))), [CC]), FC
    }

    function iC(CC, FC) {
      "function" === typeof CC ? CC(FC) : CC && (CC.current = FC)
    }

    function tC(CC) {
      let {
        tutorial: FC,
        step: zC,
        enabled: IC = !0
      } = CC;
      const wC = NC(FC);
      return IC && wC === zC
    }

    function JC(CC, FC) {
      const zC = (0, nC.q)(CC),
        IC = zC.indexOf(FC);
      return !zC.slice(IC + 1).some((FC => (0, nC.B)(CC, FC)))
    }

    function fC(CC, FC, zC, IC) {
      let {
        tutorial: wC,
        step: cC,
        waitForClick: gC = !1,
        onPrevious: yC
      } = CC;
      const kC = FC && (0, nC.x)(wC, cC),
        GC = FC && !JC(wC, cC),
        pC = gC ? IC : zC;
      let MC = null;
      kC ? MC = () => {
        null === yC || void 0 === yC || yC(), (0, nC.t)(wC, cC)
      } : GC && (MC = () => {
        (0, nC.k)(wC)
      }), (0, vC.j)("popup", null !== pC && void 0 !== pC ? pC : zC, MC, FC && null !== pC, null, kC ? void 0 : "controller:menusSkipTutorial")
    }

    function UC(CC) {
      let {
        tutorial: FC,
        step: zC,
        text: IC,
        waitForClick: wC = !1,
        onPrevious: cC
      } = CC;
      const {
        t: gC
      } = (0, pC.D)(), yC = JC(FC, zC);
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, MC.jsx)("div", {
          className: "TutorialStepText",
          children: IC
        }), (0, MC.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, nC.x)(FC, zC) && (0, MC.jsx)(kC.k, {
            className: "TutorialStepButton",
            onClick: () => {
              null === cC || void 0 === cC || cC(), (0, nC.t)(FC, zC)
            },
            children: gC("tutorial:back")
          }), !wC && (0, MC.jsx)(kC.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nC.d)(zC)
            },
            padDefaultFocus: !0,
            children: gC(yC ? "tutorial:done" : "tutorial:next")
          }), !yC && (0, MC.jsx)(kC.k, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, nC.k)(FC)
            },
            children: gC("tutorial:skip")
          })]
        })]
      })
    }
    const SC = 6;

    function PC(CC, FC) {
      const [zC, IC] = (0, cC.useState)(null);
      return (0, cC.useEffect)((() => {
        if (!FC || !CC) return void IC(null);
        let zC = 0,
          wC = null;
        const cC = () => {
          const FC = CC.getBoundingClientRect();
          wC && FC.left === wC.left && FC.top === wC.top && FC.width === wC.width && FC.height === wC.height || (wC = FC, IC(FC)), zC = requestAnimationFrame(cC)
        };
        return cC(), () => {
          cancelAnimationFrame(zC)
        }
      }), [CC, FC]), zC
    }

    function WC(CC) {
      let {
        rect: FC,
        margin: zC
      } = CC;
      const IC = Math.max(0, FC.top - zC),
        wC = FC.bottom + zC,
        cC = Math.max(0, FC.left - zC),
        gC = FC.right + zC;
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: IC
          }
        }), (0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: wC,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: IC,
            left: 0,
            width: cC,
            height: wC - IC
          }
        }), (0, MC.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: IC,
            left: gC,
            right: 0,
            height: wC - IC
          }
        })]
      })
    }

    function VC(CC) {
      let {
        target: FC,
        placement: zC,
        boxRef: IC,
        className: kC,
        spotlight: vC = !0,
        spotlightMargin: pC = SC,
        children: nC
      } = CC;
      const {
        getArrowProps: NC,
        getTooltipProps: iC,
        setTooltipRef: tC,
        setTriggerRef: JC,
        update: fC
      } = (0, yC.b)({
        placement: zC,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, pC]
      });
      (0, cC.useLayoutEffect)((() => {
        JC(FC)
      }), [FC, JC]);
      const UC = PC(FC, vC);
      (0, cC.useEffect)((() => {
        null === fC || void 0 === fC || fC()
      }), [UC, fC]), (0, cC.useEffect)((() => {
        if (vC || !FC || !fC) return;
        const CC = new ResizeObserver((() => {
          fC()
        }));
        return CC.observe(FC), FC.parentElement && CC.observe(FC.parentElement), () => {
          CC.disconnect()
        }
      }), [FC, vC, fC]), (0, cC.useEffect)((() => {
        vC && (null === FC || void 0 === FC || FC.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [FC, vC]);
      const VC = (0, cC.useCallback)((CC => {
        tC(CC), IC && (IC.current = CC)
      }), [tC, IC]);
      return (0, gC.createPortal)((0, MC.jsxs)(MC.Fragment, {
        children: [UC && (0, MC.jsx)(WC, {
          rect: UC,
          margin: pC
        }), (0, MC.jsxs)("div", {
          ref: VC,
          ...iC({
            className: wC()("tooltip-container SmallTextLight TutorialStep", kC)
          }),
          children: [nC, (0, MC.jsx)("div", {
            ...NC({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, GC.j)())
    }
    const aC = (0, cC.forwardRef)((function(CC, FC) {
      let {
        placement: zC = "right",
        children: IC,
        ...wC
      } = CC;
      const gC = tC(wC),
        yC = (0, cC.useRef)(null),
        kC = (0, cC.useRef)(null);
      fC(wC, gC, yC, kC);
      const [GC, vC] = (0, cC.useState)(null), pC = IC.ref, nC = (0, cC.useCallback)((CC => {
        kC.current = CC, vC(CC), iC(FC, CC), iC(pC, CC)
      }), [FC, pC]);
      return (0, MC.jsxs)(MC.Fragment, {
        children: [(0, cC.cloneElement)(IC, {
          ref: nC
        }), gC && (0, MC.jsx)(VC, {
          target: GC,
          placement: zC,
          boxRef: yC,
          children: (0, MC.jsx)(UC, {
            ...wC
          })
        })]
      })
    }));

    function HC(CC) {
      const FC = tC(CC),
        zC = (0, cC.useRef)(null);
      return fC(CC, FC, zC, null), FC ? (0, gC.createPortal)((0, MC.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, MC.jsx)("div", {
          ref: zC,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, MC.jsx)(UC, {
            ...CC
          })
        })
      }), (0, GC.j)()) : null
    }
  },
  43252: (CC, FC, zC) => {
    zC.d(FC, {
      d: () => gC
    });
    var IC = zC(2785),
      wC = zC(2778),
      cC = zC(2744);

    function gC() {
      var CC, FC;
      const zC = null === (CC = wC.d.get("shopInfo")) || void 0 === CC || null === (FC = CC[IC.o]) || void 0 === FC ? void 0 : FC.items[IC.p];
      !zC || zC.hidden ? cC.gameBridge.send("sendChatMessage", {
        ty: "//export",
        channelName: null
      }) : cC.gameBridge.send("buyShopItem", {
        categoryKey: IC.o,
        itemKey: IC.p,
        userInput: ""
      })
    }
  },
  39784: (CC, FC, zC) => {
    zC.d(FC, {
      B: () => RC,
      D: () => qC,
      G: () => dC,
      K: () => hC,
      O: () => uC,
      P: () => TC,
      c: () => kC,
      d: () => xC,
      g: () => yC,
      k: () => DC,
      o: () => OC,
      q: () => WC,
      t: () => QC,
      x: () => EC
    });
    var IC = zC(53);
    const wC = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      cC = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      gC = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      yC = cC.filter((CC => "docsButton" !== CC)),
      kC = gC.filter((CC => "aiHelperButton" !== CC)),
      GC = "codeEditorTutorials",
      vC = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      pC = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let nC = null,
      MC = null;
    const NC = new Set,
      iC = new Set;
    let tC = null;
    const JC = new Set,
      fC = new Set;

    function UC() {
      fC.forEach((CC => {
        CC()
      }))
    }

    function SC() {
      if (!nC) {
        const CC = IC.k.getItem(GC);
        nC = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof CC && null !== CC ? CC : {}
        }
      }
      return nC
    }

    function PC(CC) {
      const FC = SC();
      FC[CC] || (nC = {
        ...FC,
        [CC]: !0
      }, IC.k.setItem(GC, nC))
    }

    function WC(CC) {
      return "docsOverview" === CC ? cC : "aiHelperOverview" === CC ? gC : MC ? wC[MC] : []
    }

    function VC(CC) {
      return ("worldCodeButton" !== CC || !SC().worldCodeIntroShown) && !JC.has(CC)
    }

    function aC(CC) {
      return tC ? tC.name === CC : "welcome" === CC
    }

    function HC(CC) {
      var FC;
      return (null === (FC = tC) || void 0 === FC ? void 0 : FC.name) === CC ? tC.stepsDone : NC
    }

    function RC(CC, FC) {
      if (!aC(CC) || !VC(FC) || HC(CC).has(FC)) return !1;
      if (tC) return !0;
      const zC = vC[FC];
      return zC ? !SC()[zC] || iC.has(FC) : !SC()[pC[CC]]
    }

    function OC(CC) {
      var FC;
      return null !== (FC = WC(CC).find((FC => RC(CC, FC)))) && void 0 !== FC ? FC : null
    }

    function bC(CC) {
      var FC;
      PC(pC[CC]), (null === (FC = tC) || void 0 === FC ? void 0 : FC.name) === CC && (tC = null)
    }

    function xC(CC) {
      const FC = (tC ? [tC.name] : ["welcome", "docsOverview"]).find((FC => OC(FC) === CC));
      if (!FC) return;
      HC(FC).add(CC);
      const zC = vC[CC];
      zC && (PC(zC), tC || iC.add(CC)), null === OC(FC) && bC(FC), UC()
    }

    function ZC(CC, FC) {
      const zC = WC(CC),
        IC = HC(CC);
      for (let wC = zC.indexOf(FC) - 1; wC >= 0; wC--)
        if (IC.has(zC[wC]) && VC(zC[wC])) return zC[wC];
      return null
    }

    function EC(CC, FC) {
      return null !== ZC(CC, FC)
    }

    function QC(CC, FC) {
      const zC = ZC(CC, FC);
      zC && (HC(CC).delete(zC), UC())
    }

    function DC(CC) {
      bC(CC), "welcome" === CC && WC("welcome").forEach((CC => {
        const FC = vC[CC];
        FC && PC(FC)
      })), UC()
    }

    function uC(CC) {
      tC = {
        name: CC,
        stepsDone: new Set
      }, UC()
    }

    function qC() {
      (tC || 0 !== NC.size || 0 !== iC.size) && (tC = null, NC.clear(), iC.clear(), UC())
    }

    function dC(CC, FC) {
      const zC = FC ? CC : MC === CC ? null : MC;
      zC !== MC && (MC = zC, UC())
    }

    function hC(CC, FC) {
      JC.has(CC) === FC && (FC ? JC.delete(CC) : JC.add(CC), UC())
    }

    function TC(CC) {
      return fC.add(CC), () => {
        fC.delete(CC)
      }
    }
  },
  42425: (CC, FC, zC) => {
    zC.d(FC, {
      C: () => WC,
      F: () => VC,
      I: () => RC,
      b: () => wC,
      c: () => UC,
      f: () => gC,
      i: () => SC,
      l: () => HC,
      n: () => JC,
      q: () => OC,
      r: () => cC,
      v: () => iC,
      x: () => tC,
      y: () => aC
    });
    var IC = zC(2707);
    const wC = [{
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

    function cC(CC) {
      return (0, IC.i)(CC.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function gC(CC, FC) {
      return pC(CC, wC[FC])
    }
    const yC = "\v",
      kC = `${yC}\n`;

    function GC(CC) {
      return CC.replaceAll(kC, "").replaceAll(yC, "")
    }
    const vC = 2;

    function pC(CC, FC) {
      let {
        numLines: zC,
        charsPerLine: IC
      } = FC;
      const wC = GC(CC);
      if (wC === CC || "" === wC.trim()) return xC(wC, zC, IC, !1);
      const cC = CC => xC(CC, 1 / 0, IC, !1).split("\n"),
        gC = CC.split(kC).map((CC => CC.replaceAll(yC, ""))).join(yC).split("\n").flatMap((CC => CC.includes(yC) ? CC.replaceAll(yC, kC) : cC(CC))).join("\n"),
        pC = gC.split("\n").map(GC),
        nC = cC(wC).length <= zC,
        MC = pC.length <= vC * zC && pC.every((CC => CC.length <= vC * IC));
      return nC && MC ? gC : xC(wC, zC, IC, !1)
    }
    const nC = 7 / 8,
      MC = .25,
      NC = 8;

    function iC(CC, FC) {
      return {
        width: Math.min(CC, NC) - 2 * MC,
        height: Math.min(FC, NC) - 2 * MC
      }
    }

    function tC(CC, FC, zC) {
      const IC = iC(CC, FC),
        {
          numLines: cC,
          charsPerLine: gC
        } = wC[zC];
      return {
        numLines: Math.max(1, Math.floor(cC / nC * IC.height)),
        charsPerLine: Math.max(1, Math.floor(gC * IC.width))
      }
    }

    function JC(CC, FC, zC, IC) {
      return pC(CC, tC(zC, IC, FC))
    }
    const fC = Math.max(...wC.map(((CC, FC) => {
        const {
          numLines: zC,
          charsPerLine: IC
        } = tC(NC, NC, FC);
        return zC * (3 * IC + vC * kC.length)
      }))),
      UC = (Math.max(17e3, fC + 1e3), 32e3);

    function SC(CC) {
      return CC.slice(0, UC)
    }
    const PC = 512e3,
      WC = 64,
      VC = PC;

    function aC(CC) {
      const FC = Math.max(0, VC - CC);
      return Math.min(PC, FC)
    }

    function HC(CC, FC) {
      return CC.slice(0, aC(FC))
    }
    const RC = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      ny: {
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

    function OC(CC, FC) {
      const {
        numLines: zC,
        charsPerLine: IC
      } = RC[FC];
      return xC(CC, zC, IC, !1)
    }

    function bC(CC, FC) {
      var zC;
      return (null !== (zC = CC.codePointAt(FC)) && void 0 !== zC ? zC : 0) > 65535
    }

    function xC(CC, FC, zC, IC, wC) {
      (wC || IC) && (CC = CC.slice(0, null !== wC && void 0 !== wC ? wC : FC * zC));
      const cC = CC.split("\n");
      if (cC.length > FC && cC.splice(FC, cC.length - FC), !IC)
        for (let gC = 0; gC < cC.length; gC++) {
          const CC = cC[gC];
          if (CC.length > zC) {
            const IC = zC > 1 && bC(CC, zC - 1) ? zC - 1 : zC;
            cC[gC] = CC.substring(0, IC), cC.length < FC && cC.splice(gC + 1, 0, CC.substring(IC))
          }
        }
      return cC.join("\n")
    }
  },
  43319: (CC, FC, zC) => {
    function IC(CC, FC) {
      return null === CC || null === FC ? CC === FC : CC[0] === FC[0] && CC[1] === FC[1] && CC[2] === FC[2]
    }

    function wC(CC) {
      return [CC[0] + .5, CC[1] + .5, CC[2] + .5]
    }
    zC.d(FC, {
      e: () => wC,
      i: () => IC
    })
  },
  43261: (CC, FC, zC) => {
    zC.d(FC, {
      e: () => kC,
      g: () => yC
    });
    const IC = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      wC = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      cC = {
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
      gC = {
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
      yC = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: IC.files,
          dependencies: IC.dependencies,
          bundledSource: IC.bundledSource,
          types: IC.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: wC.files,
          dependencies: wC.dependencies,
          bundledSource: wC.bundledSource,
          types: wC.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: cC.files,
          dependencies: cC.dependencies,
          bundledSource: cC.bundledSource,
          types: cC.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: gC.files,
          dependencies: gC.dependencies,
          bundledSource: gC.bundledSource,
          types: gC.types
        }
      };

    function kC(CC) {
      const FC = [],
        zC = new Set,
        IC = CC => {
          if (zC.has(CC)) return;
          const wC = yC[CC];
          if (wC) {
            zC.add(CC);
            for (const CC of wC.dependencies) IC(CC);
            FC.push(CC)
          }
        };
      for (const wC of CC) IC(wC);
      return FC
    }
  },
  43269: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => kC,
      d: () => yC,
      f: () => gC,
      j: () => cC,
      n: () => GC,
      o: () => vC,
      s: () => iC,
      u: () => NC,
      v: () => MC
    });
    var IC = zC(830);
    const wC = ["quickjs", "ses"];

    function cC(CC) {
      return wC.includes(CC)
    }

    function gC(CC) {
      return CC === IC.f || CC === IC.j
    }

    function yC(CC, FC) {
      return CC === IC.f && FC === IC.j || CC === IC.j && FC === IC.f
    }

    function kC(CC) {
      const FC = IC.j in CC,
        zC = IC.f in CC;
      return FC && zC ? null : FC ? IC.j : zC ? IC.f : null
    }

    function GC(CC, FC, zC) {
      const IC = `${FC}/`;
      return CC.filter((CC => CC.startsWith(IC))).map((CC => [CC, `${zC}/${CC.slice(IC.length)}`]))
    }

    function vC(CC, FC) {
      let zC = 0;
      for (const [IC, wC] of Object.entries(CC)) IC !== FC && (zC += wC.length);
      return zC
    }
    const pC = "@plugins/";

    function nC(CC) {
      return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(CC)
    }

    function MC(CC) {
      return `${pC}${CC}`
    }

    function NC(CC, FC) {
      return `/node_modules/@plugins/${CC}/${FC}`
    }

    function iC(CC) {
      if (!CC.startsWith(pC)) return null;
      const FC = CC.slice(pC.length);
      return nC(FC) ? FC : null
    }
  },
  43278: (CC, FC, zC) => {
    zC.d(FC, {
      c: () => yC,
      g: () => wC,
      i: () => gC,
      m: () => kC,
      p: () => cC
    });
    var IC = zC(5094);
    const wC = 5,
      cC = "[SCHEMATIC]",
      gC = 1024e4;

    function yC(CC) {
      return CC.endsWith(".bloxdschem") && (0, IC.u)(CC.slice(0, -11) + ".ts") && CC.length <= 64
    }

    function kC(CC) {
      return Object.fromEntries(Object.keys(CC).map((CC => [CC, cC])))
    }
  },
  43074: () => {}
};
Object.freeze(modules);
for (const CC in modules) Object.freeze(modules[CC]);