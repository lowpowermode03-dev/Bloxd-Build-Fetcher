export const id = 272;
export const ids = [272];
export const modules = {
  43059: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => KD
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(3972),
      vD = aD(28),
      nD = aD(3320),
      sD = aD(3386),
      ID = aD(2816),
      uD = aD(25),
      yD = aD(2729),
      SD = aD(43068),
      CD = aD(3407),
      FD = aD(3979),
      jD = aD(3861),
      VD = aD(3794),
      eD = aD(3788),
      bD = aD(3882),
      WD = aD(43073),
      wD = aD(3295),
      MD = aD(2820),
      AD = aD(43089);
    const PD = 15e3,
      ND = 6e4;
    aD(43092);
    var GD = aD(1435);

    function tD(DD) {
      for (let aD = DD.length - 1; aD >= 0; aD--) {
        const cD = "string" === typeof(ED = DD[aD]) ? ED : "str" in ED && "string" === typeof ED.str ? ED.str : "";
        if ("" !== cD.trim()) return cD
      }
      var ED;
      return ""
    }

    function KD(DD) {
      let {
        messages: ED,
        reportedPlayers: aD,
        linesLimited: mD = !1
      } = DD;
      const kD = function(DD, ED) {
        const [aD, mD] = (0, cD.useState)(null), [kD, TD] = (0, cD.useState)(0);
        (0, cD.useEffect)((() => {
          if (ED) return (0, AD.k)((() => {
            mD(performance.now())
          }))
        }), [ED]);
        const vD = performance.now(),
          nD = null !== aD && vD - aD < ND,
          sD = Math.min(nD ? 6 : 3, DD.length);
        let ID = 0;
        for (; ID < sD && vD - DD[ID].receivedAt < PD;) ID++;
        const uD = ID > 0 ? DD[ID - 1].receivedAt + PD : 1 / 0,
          yD = Math.min(uD, nD ? aD + ND : 1 / 0);
        return (0, cD.useEffect)((() => {
          if (!ED || yD === 1 / 0) return;
          const DD = setTimeout((() => {
            TD((DD => DD + 1))
          }), Math.max(0, Math.ceil(yD - performance.now())));
          return () => {
            clearTimeout(DD)
          }
        }), [ED, yD, kD]), ED ? ID : void 0
      }(ED, mD);
      return (0, GD.jsx)(GD.Fragment, {
        children: ED.map(((DD, ED) => (0, GD.jsx)(HD, {
          message: DD,
          reportedPlayers: aD,
          hidden: void 0 !== kD && ED >= kD
        }, DD.clientChatMsgId)))
      })
    }
    const HD = (0, cD.memo)((function(DD) {
      var ED;
      let {
        message: aD,
        reportedPlayers: mD,
        hidden: AD
      } = DD;
      const PD = (0, cD.useRef)(null),
        [ND] = (0, cD.useState)(wD.n),
        KD = (0, cD.useRef)(!1);
      KD.current ||= AD;
      const {
        author: HD
      } = aD, QD = null === HD || void 0 === HD ? void 0 : HD.id, rD = null !== (ED = null === HD || void 0 === HD ? void 0 : HD.name) && void 0 !== ED ? ED : void 0, qD = (0, ID.e)(rD), BD = null !== HD && void 0 !== HD && HD.profileEffect ? CD.h[HD.profileEffect] : void 0, JD = null !== HD && !HD.local, {
        worldCodeLineId: RD
      } = aD, XD = (0, MD.h)("hiddenPlayerNames", (DD => (0, FD.j)(JD, rD, DD))), oD = null === aD.serverChatMsgId || null === HD ? null : {
        text: tD(aD.content),
        hiddenFromReplay: aD.hiddenFromReplay,
        serverChatMsgId: aD.serverChatMsgId,
        authorId: HD.id
      }, LD = (0, sD.h)(JD && null !== rD && void 0 !== rD ? rD : null), xD = (0, eD.j)(PD);
      (0, cD.useEffect)((() => () => {
        eD.b.closeIfOwner(PD)
      }), []);
      const iD = null !== HD && null !== RD,
        zD = [];
      JD && null !== oD && !mD.includes(QD) && zD.push({
        icon: "flag",
        text: iD ? "general:reportPlayer" : "general:report",
        onClick: () => {
          vD.l.Ou("OpenReportMenu", {
            playerEId: QD,
            playerName: rD,
            eu: oD,
            serverChatMsgId: oD.serverChatMsgId
          })
        }
      }), null !== RD && zD.push({
        icon: "flag",
        text: iD ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          vD.l.Ou("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            eu: {
              text: (0, TD.e)(aD.content),
              hiddenFromReplay: aD.hiddenFromReplay
            },
            serverChatMsgId: RD
          })
        }
      });
      const fD = JD && void 0 !== rD ? (0, bD.d)(LD, rD, oD) : [];
      return (0, GD.jsxs)("div", {
        ref: PD,
        className: kD()("MessageWrapper", {
          ChatMsgSelectWrapper: QD,
          Still: ND || KD.current,
          HiddenLine: AD
        }),
        "data-replay-hidden": aD.hiddenFromReplay ? "" : void 0,
        onContextMenu: XD ? DD => {
          (0, jD.c)(PD, DD, {
            ...(0, FD.h)(QD, rD),
            showLocation: !1,
            status: null,
            extraActions: zD,
            moderationActions: (0, WD.e)(rD),
            friendRequestSource: "chat"
          }, uD.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: XD ? DD => {
          (0, VD.c)(DD, (() => (0, FD.h)(QD, rD).playerSocialPreview))
        } : void 0,
        children: [BD && (0, GD.jsx)(BD, {
          className: "ChatMessageBackground",
          simple: !0,
          row: !0
        }), (JD || null !== RD) && !xD && (0, GD.jsx)(SD.e, {
          className: "ChatFloatingActions",
          triggerElementRef: PD,
          options: [...zD.map((DD => {
            let {
              icon: ED,
              text: aD,
              onClick: cD
            } = DD;
            return {
              icon: ED,
              text: aD,
              onPointerDown: cD
            }
          })), ...fD, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: DD => {
              (0, nD.h)(rD, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: XD && "blocked" !== LD
          }]
        }), (0, GD.jsx)(yD.c, {
          text: aD.content,
          friendBadgeFor: qD ? rD : void 0
        }, aD.clientChatMsgId)]
      }, aD.clientChatMsgId)
    }))
  },
  43242: (DD, ED, aD) => {
    aD.r(ED), aD.d(ED, {
      CodeEditor: () => Tm
    });
    var cD = aD(70),
      mD = aD(5024),
      kD = aD(28),
      TD = aD(2e3),
      vD = aD(2772),
      nD = aD(43250),
      sD = aD(43269),
      ID = aD(2820),
      uD = aD(4202),
      yD = aD(1456),
      SD = aD(1583),
      CD = aD(7696),
      FD = aD(4967),
      jD = aD(2012),
      VD = aD(104),
      eD = aD(2740),
      bD = aD(2025),
      WD = aD(1399),
      wD = aD.n(WD),
      MD = aD(1522),
      AD = aD(715),
      PD = aD(727),
      ND = aD(4958),
      GD = aD(43290),
      tD = aD(144),
      KD = aD(42448),
      HD = aD(148),
      QD = aD(1911),
      rD = aD(1877),
      qD = aD(1870),
      BD = aD(3769),
      JD = aD(1435);

    function RD(DD) {
      let {
        peers: ED
      } = DD;
      const [aD, mD] = (0, cD.useState)(null), kD = (0, ID.j)("players"), TD = (0, cD.useRef)(ED);
      ED.length > 0 && (TD.current = ED);
      const vD = TD.current;
      return 0 === vD.length ? null : (0, JD.jsx)("div", {
        className: "CodeEditorPresence",
        children: vD.map((DD => {
          var ED, cD;
          const TD = null !== (ED = null === (cD = kD.byId[DD.playerId]) || void 0 === cD ? void 0 : cD.cosmetics) && void 0 !== ED ? ED : {};
          return (0, JD.jsxs)("div", {
            className: wD()("PresenceIcon", {
              Viewer: !DD.isEditor
            }),
            style: {
              backgroundColor: DD.colour
            },
            onMouseEnter: () => {
              mD(DD.playerId)
            },
            onMouseLeave: () => {
              mD(null)
            },
            children: [(0, JD.jsx)(BD.e, {
              cosmetics: TD
            }), aD === DD.playerId && (0, JD.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: DD.colour
              },
              children: DD.playerName
            })]
          }, DD.playerId)
        }))
      })
    }
    var XD = aD(1135),
      oD = aD(43275),
      LD = aD(43068),
      xD = aD(43299);

    function iD(DD) {
      const ED = DD.split("/"),
        aD = [];
      for (let cD = 1; cD < ED.length; cD++) aD.push(ED.slice(0, cD).join("/"));
      return aD
    }

    function zD(DD) {
      return DD.slice(DD.lastIndexOf("/") + 1)
    }
    var fD = aD(43284);
    const lD = (0, cD.memo)((function(DD) {
      var ED;
      let {
        files: aD,
        activePath: mD,
        canEdit: kD,
        directoryLinked: TD,
        pluginNames: vD,
        activePluginName: nD,
        activePluginFile: sD,
        onSelect: ID,
        onSelectPlugin: uD,
        onCreate: yD,
        onRename: SD,
        onRenameFolder: CD,
        onDelete: FD,
        onToggleDirectorySync: VD,
        schematics: eD,
        onManageSchematic: bD
      } = DD;
      const {
        t: WD
      } = (0, MD.H)(), wD = null !== (ED = (0, GD.c)(aD)) && void 0 !== ED ? ED : PD.g, AD = Object.keys(aD), [tD, HD] = (0, cD.useState)((() => new Set)), rD = function(DD, ED, aD) {
        const cD = {
          folders: new Map,
          files: []
        };
        for (const TD of DD) {
          if (TD === ED) continue;
          let DD = cD;
          for (const ED of iD(TD)) {
            let aD = DD.folders.get(ED);
            aD || (aD = {
              folders: new Map,
              files: []
            }, DD.folders.set(ED, aD)), DD = aD
          }
          DD.files.push(TD)
        }
        const mD = [];
        DD.includes(ED) && mD.push({
          kind: "file",
          path: ED,
          name: zD(ED),
          depth: 0
        });
        const kD = (DD, ED) => {
          const cD = [...DD.folders.entries()].sort(((DD, ED) => {
            let [aD] = DD, [cD] = ED;
            return aD.localeCompare(cD)
          }));
          for (const [TD, vD] of cD) {
            const DD = aD.has(TD);
            mD.push({
              kind: "folder",
              path: TD,
              name: zD(TD),
              depth: ED,
              collapsed: DD
            }), DD || kD(vD, ED + 1)
          }
          DD.files.sort(((DD, ED) => DD.localeCompare(ED)));
          for (const aD of DD.files) mD.push({
            kind: "file",
            path: aD,
            name: zD(aD),
            depth: ED
          })
        };
        return kD(cD, 0), mD
      }(AD, wD, tD);
      (0, cD.useEffect)((() => {
        HD((DD => {
          const ED = new Set(DD);
          let aD = !1;
          for (const cD of iD(mD)) aD = ED.delete(cD) || aD;
          return aD ? ED : DD
        }))
      }), [mD]);
      const BD = AD.length >= KD.I,
        RD = (DD, ED) => {
          if (DD.length > ND.t) return `Path must be at most ${ND.t} characters`;
          if (!(0, ND.q)(DD)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === DD) return "index.d.ts cannot be the world-code entry";
          const cD = !!ED && (0, GD.d)(ED, DD);
          if (ED && (0, GD.g)(ED) && !cD) return `Cannot rename ${ED} (only swapping ${PD.g} and ${PD.j} is allowed)`;
          if (DD in aD) return "A file with that path already exists";
          if ((0, GD.g)(DD) && !cD) {
            if ((DD === PD.g ? PD.j : PD.g) in aD) return `World code cannot have both ${PD.g} and ${PD.j}`
          }
          return null
        },
        XD = DD => {
          qD.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === DD ? void 0 : `${DD}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${fD.e}`,
            validate: DD => RD(DD)
          }).getResult().then((DD => {
            "notificationTornDown" !== DD && null !== DD && "submit" === DD.type && yD(DD.value)
          }))
        },
        LD = DD => {
          qD.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: DD,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${fD.e}`,
            validate: ED => ED === DD ? "That is already the file's path" : RD(ED, DD)
          }).getResult().then((ED => {
            "notificationTornDown" !== ED && null !== ED && "submit" === ED.type && SD(DD, ED.value)
          }))
        },
        lD = DD => {
          const ED = DD => DD.replace(/\/+$/, "");
          qD.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: DD,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${fD.e}`,
            validate: aD => {
              const cD = ED(aD);
              if (cD === DD) return "That is already the folder's path";
              for (const [ED, mD] of(0, GD.l)(AD, DD, cD)) {
                const DD = RD(mD, ED);
                if (null !== DD) return DD
              }
              return null
            }
          }).getResult().then((aD => {
            "notificationTornDown" !== aD && null !== aD && "submit" === aD.type && CD(DD, ED(aD.value))
          }))
        },
        hD = DD => {
          qD.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: DD
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: fD.e
          }).getResult().then((ED => {
            !0 === ED && FD(DD)
          }))
        };
      return (0, JD.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, JD.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, JD.jsx)("span", {
            children: "Files"
          }), kD && !BD && (0, JD.jsx)(jD.s, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              XD()
            },
            children: (0, JD.jsx)(QD.e, {
              name: "plus"
            })
          })]
        }), (0, JD.jsxs)("div", {
          className: "FileTreeList",
          children: [rD.map((DD => {
            const ED = DD.path;
            if ("folder" === DD.kind) return (0, JD.jsx)(UD, {
              path: ED,
              name: DD.name,
              depth: DD.depth,
              collapsed: DD.collapsed,
              onToggle: () => {
                var DD;
                DD = ED, HD((ED => {
                  const aD = new Set(ED);
                  return aD.delete(DD) || aD.add(DD), aD
                }))
              },
              canCreate: kD && !BD,
              canRename: kD,
              onCreate: XD,
              onRename: lD
            }, `folder:${ED}`);
            const cD = (0, GD.g)(ED),
              TD = PD.g in aD && PD.j in aD,
              vD = !cD || TD,
              sD = null === nD && ED === mD;
            return (0, JD.jsx)(gD, {
              path: ED,
              label: DD.name,
              depth: DD.depth,
              isActive: sD,
              canRename: kD,
              onSelect: ID,
              onRename: LD,
              onDelete: hD,
              canDelete: vD && kD
            }, ED)
          })), (0, JD.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, JD.jsxs)("span", {
              children: ["Schematics (", Object.keys(eD).length, "/", xD.e, ")"]
            }), kD && (0, JD.jsx)(jD.s, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(eD).length >= xD.e,
              onClick: () => {
                bD("")
              },
              children: (0, JD.jsx)(QD.e, {
                name: "plus"
              })
            })]
          }), Object.keys(eD).sort().map((DD => (0, JD.jsx)(gD, {
            path: DD,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: bD
          }, DD))), vD.length > 0 && (0, JD.jsxs)(JD.Fragment, {
            children: [(0, JD.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, JD.jsx)("span", {
                children: "Plugins"
              })
            }), vD.map((DD => {
              var ED;
              const aD = oD.e[DD],
                cD = Object.keys(null !== (ED = null === aD || void 0 === aD ? void 0 : aD.files) && void 0 !== ED ? ED : {
                  "index.ts": ""
                }).sort(((DD, ED) => "index.ts" === DD ? -1 : "index.ts" === ED ? 1 : DD.localeCompare(ED)));
              return (0, JD.jsxs)("div", {
                children: [(0, JD.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, GD.x)(DD)
                }), cD.map((ED => (0, JD.jsx)(gD, {
                  path: ED,
                  nested: !0,
                  isActive: nD === DD && sD === ED,
                  canRename: !1,
                  onSelect: () => {
                    uD(DD, ED)
                  },
                  canDelete: !1
                }, ED)))]
              }, DD)
            }))]
          })]
        }), (0, JD.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, JD.jsx)(jD.h, {
            className: "FileTreeFooterButton",
            onClick: VD,
            children: WD(TD ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function hD(DD) {
      return DD > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": DD
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function YD(DD) {
      let {
        depth: ED
      } = DD;
      return (0, JD.jsx)(JD.Fragment, {
        children: Array.from({
          length: ED
        }, ((DD, ED) => (0, JD.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": ED
          }
        }, ED)))
      })
    }

    function UD(DD) {
      let {
        path: ED,
        name: aD,
        depth: cD,
        collapsed: mD,
        onToggle: kD,
        canCreate: TD,
        canRename: vD,
        onCreate: nD,
        onRename: sD
      } = DD;
      const ID = [];
      TD && ID.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          nD(ED)
        }
      }), vD && ID.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          sD(ED)
        }
      });
      const uD = hD(cD);
      return (0, JD.jsxs)("div", {
        className: wD()("FileTreeItem FileTreeFolder", uD.className),
        style: uD.style,
        children: [(0, JD.jsx)(YD, {
          depth: cD
        }), (0, JD.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !mD,
          onClick: kD,
          children: [(0, JD.jsx)(QD.e, {
            className: "FileTreeFolderCaret",
            name: mD ? "caret-right" : "caret-down"
          }), (0, JD.jsx)(QD.e, {
            className: "FileTreeFolderIcon",
            name: mD ? "folder" : "folder-open"
          }), aD]
        }), (0, JD.jsx)(pD, {
          path: ED,
          actions: ID
        })]
      })
    }

    function pD(DD) {
      let {
        path: ED,
        actions: aD
      } = DD;
      const mD = (0, cD.useRef)(null);
      return 0 === aD.length ? null : (0, JD.jsxs)("div", {
        ref: mD,
        className: "FileTreeItemActions",
        children: [(0, JD.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${ED}`,
          children: (0, JD.jsx)(QD.e, {
            name: "ellipsis"
          })
        }), (0, JD.jsx)(LD.e, {
          triggerElementRef: mD,
          options: aD
        })]
      })
    }

    function gD(DD) {
      let {
        path: ED,
        label: aD = ED,
        depth: cD = 0,
        isActive: mD,
        canRename: kD,
        onSelect: TD,
        onRename: vD,
        onDelete: nD,
        canDelete: sD,
        nested: ID
      } = DD;
      const uD = [];
      kD && vD && uD.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          vD(ED)
        }
      }), sD && nD && uD.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          nD(ED)
        }
      });
      const yD = hD(cD);
      return (0, JD.jsxs)("div", {
        className: wD()("FileTreeItem", yD.className, {
          Active: mD,
          Nested: ID
        }),
        style: yD.style,
        children: [(0, JD.jsx)(YD, {
          depth: cD
        }), (0, JD.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: aD === ED ? void 0 : ED,
          onClick: () => {
            TD(ED)
          },
          children: aD
        }), (0, JD.jsx)(pD, {
          path: ED,
          actions: uD
        })]
      })
    }
    async function ZD(DD) {
      const ED = (0, GD.c)(DD);
      if (!ED || "" === DD[ED].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: cD
      } = await Promise.all([aD.e(369), aD.e(370)]).then((() => aD(55905)));
      return (0, oD.c)(cD(DD))
    }
    var OD = aD(43307),
      dD = aD(433),
      DE = aD(1642);

    function EE(DD, ED) {
      const aD = Object.keys(DD),
        cD = Object.keys(ED);
      if (aD.length !== cD.length) return !1;
      for (const mD of aD)
        if (!(mD in ED) || DD[mD] !== ED[mD]) return !1;
      return !0
    }

    function aE(DD, ED) {
      const aD = [],
        cD = [],
        mD = [];
      for (const kD of Object.keys(ED)) kD in DD ? DD[kD] !== ED[kD] && mD.push(kD) : aD.push(kD);
      for (const kD of Object.keys(DD)) kD in ED || cD.push(kD);
      return aD.sort(), cD.sort(), mD.sort(), {
        creates: aD,
        deletes: cD,
        updates: mD
      }
    }

    function cE(DD, ED) {
      var aD;
      const cD = {
          ...DD
        },
        mD = (0, GD.c)(ED),
        kD = (0, GD.c)(cD);
      if (PD.g in cD && PD.j in cD) {
        const DD = null !== mD && void 0 !== mD ? mD : PD.j,
          aD = DD === PD.g ? PD.j : PD.g;
        var TD;
        if (!(DD in cD)) cD[DD] = null !== (TD = ED[DD]) && void 0 !== TD ? TD : "";
        return delete cD[aD], cD
      }
      var vD;
      return mD && !(mD in cD) ? (kD || (cD[mD] = null !== (vD = ED[mD]) && void 0 !== vD ? vD : ""), cD) : (kD || mD || (cD[PD.g] = null !== (aD = cD[PD.g]) && void 0 !== aD ? aD : "", delete cD[PD.j]), cD)
    }

    function mE(DD, ED) {
      const aD = (0, GD.c)(ED),
        cD = PD.g in ED && PD.j in ED;
      return DD.filter((DD => !(0, GD.g)(DD) || (!!cD || aD !== DD)))
    }
    async function kE(DD, ED, cD) {
      const mD = DD.getLobbyFiles(),
        kD = (0, KD.n)(cD, (0, GD.m)(mD, ED)),
        TD = await DD.ensureJoined(ED),
        nD = (0, ND.x)(TD.docKey);
      if (TD.doc === kD) return;
      for (let aD = 0; aD < 100; aD++) {
        const aD = DD.getCollabSnapshot();
        if (aD && (0, ND.x)(aD.docKey) === nD && DD.getActivePath() === ED) {
          if (DD.replaceActiveDoc(nD, kD)) return;
          await (0, dD.S)(40)
        } else await (0, dD.S)(40)
      }
      const {
        ChangeSet: sD
      } = await aD.e(366).then((() => aD(55517))), ID = DD.getCollabSnapshot(), SD = ID && (0, ND.x)(ID.docKey) === nD ? ID : TD;
      await async function(DD, ED, aD, cD) {
        const mD = DD.of({
            from: 0,
            to: aD.length,
            insert: cD
          }, aD.length),
          kD = JSON.stringify([{
            clientID: ED.clientID,
            changes: mD.toJSON()
          }]),
          TD = (0, ND.x)(ED.docKey);
        kD.length <= ND.k ? vD.gameBridge.send("sendCodeCollab", {
          ST: ND.e.Push,
          CT: TD,
          FT: ED.version,
          eT: kD
        }) : await (0, yD.postJsonWithMetricsCookiesAndJsonResponse)(`${ED.httpConfig.gsUrl}/code/collab-push`, uD.k["collab-push"].toBuffer({
          gameNameWithVariation: ED.httpConfig.gameNameWithVariation,
          lobbyName: ED.httpConfig.lobbyName,
          docKey: TD,
          version: ED.version,
          updates: kD
        }), {
          retries: 0
        })
      }(sD, SD, SD.doc, kD)
    }
    class TE {
      constructor(DD) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = DD
      }
      async writeLobbyFiles(DD) {
        const ED = {
            ...this.bridge.getLobbyFiles()
          },
          aD = {
            ...ED
          };
        for (const {
            path: kD,
            text: TD
          }
          of DD) aD[kD] = TD;
        if (!DD.every((DD => {
            let {
              path: ED,
              text: cD
            } = DD;
            return (0, KD.n)(cD, (0, GD.m)(aD, ED)) === cD
          }))) return !1;
        const cD = [];
        try {
          for (const {
              path: ED,
              text: aD
            }
            of DD) cD.push(ED), ED in this.bridge.getLobbyFiles() || (this.bridge.createFile(ED, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(ED, !0)), await kE(this.bridge, ED, aD)
        } catch (mD) {
          for (const DD of cD) DD in ED ? await kE(this.bridge, DD, ED[DD]).catch((ED => {
            console.error("World Code AI: couldn't put back", DD, ED)
          })) : this.bridge.deleteFile(DD);
          throw mD
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const DD = await (0, OD.x)(this.bridge.getStorageKey());
        return !!DD && (this.handle = DD, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(DD), !0)
      }
      async unlinkFolder() {
        const DD = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, OD.e)(DD), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const DD = this.bridge.getStorageKey(),
          ED = await (0, OD.t)(DD);
        return !!ED && (!!await (0, OD.j)(ED, "readwrite") && (this.handle = ED, this.linked = !0, await (0, OD.F)(DD, ED), await this.scaffoldLocalTypes(ED), !0))
      }
      scaffoldLocalTypes(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const cD = (await ZD(ED)).map((DD => oD.e[DD])),
              mD = cD.map((DD => {
                var ED;
                return `${DD.name}:${Object.keys(null!==(ED=null===DD||void 0===DD?void 0:DD.files)&&void 0!==ED?ED:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === mD) return;
            const {
              ensureLocalBloxdTypes: kD
            } = await Promise.all([aD.e(121), aD.e(367), aD.e(374)]).then((() => aD(55909)));
            await kD(DD, cD), this.scaffoldedPluginNamesKey = mD
          } catch (cD) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", cD)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(DD) {
        this.handle && await this.scaffoldLocalTypes(this.handle, DD), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(DD)
      }
      async onDocTextChanged(DD, ED) {
        if (!this.handle) return;
        const aD = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [DD]: ED
        })];
        this.running && (this.pendingDocText.set(DD, ED), aD.push(this.flushDocTextToDisk())), await Promise.all(aD)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const DD = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const ED = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [aD, cD] of ED) this.lastSynced[aD] !== cD && (await (0, OD.O)(DD, aD, cD), this.lastSynced = {
              ...this.lastSynced,
              [aD]: cD
            })
          }
        } catch (ED) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", ED), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, OD.y)(this.handle))
          } catch (DD) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", DD)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, OD.j)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const ED = this.bridge.getLobbyFiles(),
              aD = await (0, OD.y)(this.handle);
            for (const DD of Object.keys(ED).filter(xD.b)) {
              if (aD[DD] === OD.o) return void this.bridge.setMessage(`Move ${DD} outside the linked folder before syncing its placeholder.`, "warning");
              aD[DD] = xD.m
            }
            if (EE(aD, ED)) {
              for (const DD of Object.keys(ED).filter(xD.b)) await (0, OD.O)(this.handle, DD, xD.m);
              return this.lastSynced = {
                ...aD
              }, void this.beginWatch()
            }
            const cD = await this.promptReconcile(function(DD) {
              return null !== (0, GD.c)(DD)
            }(aD));
            if ("unlink" === cD) return void await this.unlinkFolder();
            if ("dismissed" === cD) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === cD) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(aD);
                for (const DD of Object.keys(ED).filter(xD.b)) await (0, OD.O)(this.handle, DD, xD.m);
                this.lastSynced = {
                  ...await (0, OD.y)(this.handle)
                }
              } else await (0, OD.P)(this.handle, ED), this.lastSynced = {
                ...ED
              }
            } catch (DD) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", DD), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(DD) {
        return await new Promise((ED => {
          const aD = [{
              choice: "local",
              Button: jD.h,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: jD.h,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: jD.h,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            cD = (0, JD.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, JD.jsx)(DE.e, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, JD.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: DD ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, JD.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: aD.filter((ED => "local" !== ED.choice || DD)).map((DD => {
                  let {
                    choice: aD,
                    Button: cD,
                    labelKey: kD,
                    descriptionKey: TD
                  } = DD;
                  return (0, JD.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, JD.jsx)(cD, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (DD => {
                          mD.tearDownNotification(), ED(DD)
                        })(aD)
                      },
                      children: this.bridge.t(`codeEditor:${kD}`)
                    }), (0, JD.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${TD}`)
                    })]
                  }, aD)
                }))
              })]
            }),
            mD = qD.NotificationProvider.showCustomPopup({
              body: cD,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: fD.e
            });
          mD.getResult().then((DD => {
            "notificationTornDown" === DD && ED("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, OD.H)(this.handle, (DD => {
          this.onDiskFilesChanged(DD)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (DD) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", DD)
        }
      }
      async onDiskFilesChanged(DD) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const ED = this.bridge.getLobbyFiles();
        let aD = cE(DD, this.lastSynced);
        for (const kD in ED)
          if ((0, xD.b)(kD) && aD[kD] === OD.o) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const cD = Object.keys(aD).filter((DD => (0, xD.b)(DD) && !(DD in ED)));
        cD.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const kD of Object.keys(ED).filter(xD.b))(kD in aD || cD.length > 0 || !(kD in this.lastSynced)) && (aD[kD] = xD.m);
        if (!EE(aD, DD)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(DD, aD), aD = cE(await (0, OD.y)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!EE(aD, this.lastSynced)) {
          this.applying = !0;
          try {
            const DD = aE(this.lastSynced, aD);
            if (await this.pushDiskDeltaToLobby(aD, ED), null !== this.lastLobbySeen)
              for (const aD of [...DD.creates, ...DD.updates, ...DD.deletes])(0, xD.b)(aD) || (aD in ED ? this.lastLobbySeen[aD] = ED[aD] : delete this.lastLobbySeen[aD]);
            this.lastSynced = {
              ...aD
            }
          } catch (mD) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", mD), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(DD, ED) {
        if (this.handle) {
          for (const aD of Object.keys(DD)) aD in ED || await (0, OD.B)(this.handle, aD);
          for (const [aD, cD] of Object.entries(ED)) DD[aD] !== cD && await (0, OD.O)(this.handle, aD, cD)
        }
      }
      async applyRemoteTreeToDisk(DD) {
        if (!this.handle) return;
        const ED = this.lastLobbySeen;
        if (null === ED) return void(this.lastLobbySeen = {
          ...DD
        });
        const aD = Object.keys(DD).filter((aD => ED[aD] !== DD[aD])),
          cD = Object.keys(ED).filter((ED => !(ED in DD)));
        if (0 !== aD.length || 0 !== cD.length) {
          this.applying = !0;
          try {
            for (const ED of [...cD, ...aD]) try {
              if (ED in DD) await (0, OD.O)(this.handle, ED, DD[ED]), this.lastSynced = {
                ...this.lastSynced,
                [ED]: DD[ED]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [ED]: DD[ED]
              };
              else {
                await (0, OD.B)(this.handle, ED);
                const DD = {
                  ...this.lastSynced
                };
                delete DD[ED], this.lastSynced = DD;
                const aD = {
                  ...this.lastLobbySeen
                };
                delete aD[ED], this.lastLobbySeen = aD
              }
            } catch (mD) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", mD), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(DD, ED) {
        const aD = function(DD, ED) {
          const aD = (0, GD.c)(DD),
            cD = (0, GD.c)(ED);
          return aD && cD && aD !== cD ? {
            from: aD,
            to: cD
          } : null
        }(DD, ED);
        return !!aD && (this.bridge.renameFile(aD.from, aD.to), await this.bridge.waitForLobbyPath(aD.to, !0), !0)
      }
      async applyLocalTreeToLobby(DD) {
        var ED;
        const aD = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), DD);
        const cD = this.bridge.getLobbyFiles(),
          mD = aE(cD, DD),
          kD = mE(mD.deletes, cD);
        for (const sD of mD.creates)(0, xD.b)(sD) || (this.bridge.createFile(sD, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(sD, !0));
        for (const sD of kD)(0, xD.b)(sD) || (this.bridge.deleteFile(sD), await this.bridge.waitForLobbyPath(sD, !1));
        if (!(0, GD.c)(this.bridge.getLobbyFiles()) && !(0, GD.c)(DD)) {
          if (this.bridge.createFile(PD.g, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(PD.g, !0), !this.handle) return;
          await (0, OD.O)(this.handle, PD.g, ""), DD = {
            ...DD,
            [PD.g]: ""
          }
        }
        const TD = this.bridge.getLobbyFiles();
        for (const sD of Object.keys(DD))(0, xD.b)(sD) || TD[sD] !== DD[sD] && await kE(this.bridge, sD, DD[sD]);
        const vD = this.bridge.getLobbyFiles(),
          nD = aD in vD ? aD : null !== (ED = (0, GD.c)(vD)) && void 0 !== ED ? ED : PD.g;
        await this.bridge.ensureJoined(nD)
      }
      async pushDiskDeltaToLobby(DD, ED) {
        const aD = this.bridge.getActivePath(),
          cD = await this.renameLobbyEntryIfSwitched(ED, DD) ? this.bridge.getLobbyFiles() : ED,
          mD = aE(this.lastSynced, DD),
          kD = mE(mD.deletes, cD).filter((DD => DD in cD));
        for (const TD of mD.creates)(0, xD.b)(TD) || (TD in this.bridge.getLobbyFiles() || (this.bridge.createFile(TD, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(TD, !0)), await kE(this.bridge, TD, DD[TD]));
        for (const TD of kD)(0, xD.b)(TD) ? await this.bridge.deleteSchematic(TD) : (this.bridge.deleteFile(TD), await this.bridge.waitForLobbyPath(TD, !1));
        for (const TD of mD.updates)(0, xD.b)(TD) || await kE(this.bridge, TD, DD[TD]);
        aD in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== aD && await this.bridge.ensureJoined(aD)
      }
    }
    var vE = aD(1530);

    function nE() {
      const {
        websocketUrl: DD,
        gameNameWithVariation: ED,
        lobbyName: aD
      } = vD.gameBridge.latest("connectedGame");
      return {
        gsUrl: vE.clientSideServerUrls.getHttpUrlFromWebSocketUrl(DD),
        gameNameWithVariation: ED,
        lobbyName: aD
      }
    }
    async function sE(DD) {
      const {
        gsUrl: ED,
        gameNameWithVariation: aD,
        lobbyName: cD
      } = nE();
      return await (0, yD.postBinaryWithMetricsCookiesAndCustomResponse)(`${ED}/code/schematics`, uD.Nb.schematics.toBuffer({
        gameNameWithVariation: aD,
        lobbyName: cD,
        request: JSON.stringify(DD)
      }), {
        retries: 0
      }, yD.HttpPayloadType.json)
    }
    var IE = aD(412),
      uE = aD(2361),
      yE = aD(39696);

    function SE(DD) {
      let {
        path: ED,
        revision: aD
      } = DD;
      const [mD, kD] = (0, cD.useState)(""), [TD, vD] = (0, cD.useState)(!1), [nD, sD] = (0, cD.useState)(0);
      return (0, cD.useEffect)((() => {
        let DD = !1;
        return kD(""), vD(!1), sE({
          action: "preview",
          path: ED
        }).then((ED => {
          DD || kD(`data:image/webp;base64,${ED.previewBase64}`)
        })).catch((ED => {
          console.error("Could not load schematic preview", ED), DD || vD(!0)
        })), () => {
          DD = !0
        }
      }), [ED, aD, nD]), (0, JD.jsxs)("div", {
        className: "SchematicPreview",
        children: [mD && (0, JD.jsx)("img", {
          src: mD,
          alt: `Preview of ${ED}`
        }), !mD && !TD && (0, JD.jsx)(bD.c, {
          loaderType: "Secondary"
        }), TD && (0, JD.jsxs)(JD.Fragment, {
          children: [(0, JD.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, JD.jsx)(jD.h, {
            onClick: () => {
              sD(nD + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var CE = aD(6761);

    function FE(DD) {
      var ED;
      let {
        initialPath: aD,
        onChanged: mD,
        onClose: kD
      } = DD;
      const TD = "" === aD,
        [vD, nD] = (0, cD.useState)(null),
        [sD, ID] = (0, cD.useState)(aD),
        [uD, SD] = (0, cD.useState)(!1),
        [CD, FD] = (0, cD.useState)(!1),
        [VD, eD] = (0, cD.useState)(null),
        [bD, WD] = (0, cD.useState)(!1),
        [wD, MD] = (0, cD.useState)(""),
        AD = (0, cD.useRef)(null),
        PD = (0, cD.useRef)(!1),
        ND = (0, cD.useRef)(!0);
      (0, cD.useEffect)((() => (ND.current = !0, sE({
        action: "state"
      }).then((DD => {
        ND.current && nD(DD)
      })).catch((DD => {
        console.error("Could not load schematic assets", DD), ND.current && MD("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        ND.current = !1
      })), []);
      const GD = null === vD || void 0 === vD ? void 0 : vD.assets[aD],
        tD = Object.keys(null !== (ED = null === vD || void 0 === vD ? void 0 : vD.assets) && void 0 !== ED ? ED : {}).length,
        KD = sD.trim(),
        HD = KD ? (0, xD.b)(KD) ? null !== vD && void 0 !== vD && vD.assets[KD] && (TD || KD !== aD) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        QD = !!KD && !HD && (TD ? tD < xD.e : KD !== aD),
        rD = bD || !vD;
      async function qD(DD) {
        if (!PD.current && ND.current) {
          PD.current = !0, WD(!0), MD("");
          try {
            const ED = await sE({
              ...DD,
              expectedRevision: vD.revision
            });
            mD(ED), ND.current && kD()
          } catch (aD) {
            var ED;
            if (console.error("Schematic asset operation failed", aD), ND.current) MD(aD instanceof IE.e ? null !== (ED = aD.errorMessageForUser) && void 0 !== ED ? ED : aD.message : String(aD));
            try {
              const DD = await sE({
                action: "state"
              });
              mD(DD), ND.current && nD(DD)
            } catch (cD) {
              console.error("Could not refresh schematic assets", cD)
            }
          } finally {
            PD.current = !1, ND.current && WD(!1)
          }
        }
      }
      return (0, JD.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, JD.jsx)(DE.e, {
          children: TD ? "New schematic" : uD ? "Rename schematic" : "Schematic"
        }), wD && (0, JD.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: wD
        }), !vD && !wD && (0, JD.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, JD.jsxs)("fieldset", {
          disabled: rD,
          children: [TD || uD ? (0, JD.jsxs)("label", {
            className: "SchematicField",
            children: [(0, JD.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, JD.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, JD.jsx)(uE.c, {
                className: "InputGenericPopupInput",
                defaultValue: aD,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: ID
              }, uD ? "rename" : "create")
            })]
          }) : (0, JD.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: aD
          }), (TD || uD) && HD && (0, JD.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: HD
          }), TD ? (0, JD.jsxs)(JD.Fragment, {
            children: [tD >= xD.e && (0, JD.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", xD.e, " maximum)."]
            }), CD ? (0, JD.jsxs)(JD.Fragment, {
              children: [(0, JD.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, JD.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": rD || !QD,
                children: (0, JD.jsx)(yE.c, {
                  loading: null === VD,
                  schematics: null !== VD && void 0 !== VD ? VD : [],
                  disableAutoExport: !0,
                  onSchematicPicked: DD => {
                    !rD && QD && qD({
                      action: "profile",
                      path: KD,
                      schematicId: DD.schematicId
                    })
                  }
                })
              }), (0, JD.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, JD.jsx)(jD.h, {
                  className: "InputGenericPopupButton",
                  disabled: rD,
                  onClick: () => {
                    FD(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, JD.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, JD.jsx)(jD.h, {
                className: "InputGenericPopupButton",
                disabled: rD || !QD,
                onClick: () => {
                  (0, CE.f)(AD.current)
                },
                children: "Upload Schematic"
              }), (0, JD.jsx)(jD.h, {
                className: "InputGenericPopupButton",
                disabled: rD || !QD,
                onClick: () => {
                  !async function() {
                    if (FD(!0), MD(""), !VD) try {
                      const DD = await (0, yD.postJsonWithMetricsCookiesAndJsonResponse)(`${vE.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      ND.current && eD(DD)
                    } catch (DD) {
                      console.error("Could not load profile schematics", DD), ND.current && (FD(!1), MD("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, JD.jsx)("input", {
              ref: AD,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: DD => {
                var ED;
                const aD = null === (ED = DD.target.files) || void 0 === ED ? void 0 : ED[0];
                if (DD.target.value = "", !aD) return;
                if (aD.size > xD.h) return void MD("The schematic file is too large.");
                const cD = KD;
                WD(!0);
                const mD = new FileReader;
                mD.onload = () => {
                  qD({
                    action: "upload",
                    path: cD,
                    base64: String(mD.result).split(",")[1]
                  })
                }, mD.onerror = () => {
                  console.error("Could not read schematic file", mD.error), ND.current && (WD(!1), MD("Could not read the selected file."))
                }, mD.readAsDataURL(aD)
              }
            })]
          }) : GD ? (0, JD.jsxs)(JD.Fragment, {
            children: [!uD && (0, JD.jsx)(SE, {
              path: aD,
              revision: vD.revision
            }), !uD && (0, JD.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(GD.byteSize / 1024), " KB \xb7 ", GD.dimensions.join(" \xd7 "), " blocks"]
            }), (0, JD.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: uD ? (0, JD.jsxs)(JD.Fragment, {
                children: [(0, JD.jsx)(jD.h, {
                  className: "InputGenericPopupButton",
                  disabled: rD || !QD,
                  onClick: () => {
                    qD({
                      action: "rename",
                      path: aD,
                      newPath: KD
                    })
                  },
                  children: "Rename"
                }), (0, JD.jsx)(jD.h, {
                  className: "InputGenericPopupButton",
                  disabled: rD,
                  onClick: () => {
                    SD(!1), ID(aD)
                  },
                  children: "Cancel"
                })]
              }) : (0, JD.jsxs)(JD.Fragment, {
                children: [(0, JD.jsx)(jD.h, {
                  className: "InputGenericPopupButton",
                  disabled: rD,
                  onClick: () => {
                    SD(!0)
                  },
                  children: "Rename"
                }), (0, JD.jsx)(jD.R, {
                  className: "InputGenericPopupButton",
                  disabled: rD,
                  onClick: () => {
                    qD({
                      action: "remove",
                      path: aD
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : vD && (0, JD.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function jE(DD) {
      if ("string" !== typeof DD) return null;
      try {
        const ED = JSON.parse(DD);
        return (0, GD.j)(null === ED || void 0 === ED ? void 0 : ED.worldCodeEngine) && "boolean" === typeof ED.engineLocked && function(DD) {
          if (null === DD) return !0;
          const ED = null === DD || void 0 === DD ? void 0 : DD.location;
          return "string" === typeof(null === DD || void 0 === DD ? void 0 : DD.reason) && (null === ED || "string" === typeof(null === ED || void 0 === ED ? void 0 : ED.path) && Number.isInteger(ED.line))
        }(ED.fallback) ? ED : (console.error("[CodeCollab] Malformed engine settings", DD), null)
      } catch (ED) {
        return console.error("[CodeCollab] Failed to parse engine settings", ED), null
      }
    }

    function VE(DD) {
      let {
        length: ED,
        worldCodeOtherFilesLength: aD
      } = DD;
      const {
        t: cD,
        selectedLanguage: mD
      } = (0, MD.H)(), kD = void 0 !== aD, TD = kD ? (nD = aD, (vD = ED) >= (0, KD.H)(nD) ? "full" : vD + nD >= 48e4 ? "counter" : "none") : function(DD) {
        return DD >= KD.f ? "full" : DD >= 3e4 ? "counter" : "none"
      }(ED);
      var vD, nD;
      const sD = "full" === TD ? kD ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        ID = (0, MD.p)(mD.code, sD),
        uD = (kD ? KD.M : KD.f).toLocaleString(ID),
        yD = kD ? ED + aD : ED;
      return (0, JD.jsxs)(JD.Fragment, {
        children: ["counter" === TD && (0, JD.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: cD(sD, {
            length: yD.toLocaleString(ID),
            max: uD
          })
        }), (0, JD.jsx)("div", {
          className: "full" === TD ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === TD && cD(sD, {
            max: uD
          })
        })]
      })
    }

    function eE(DD) {
      let {
        fallback: ED,
        onGoToLine: aD
      } = DD;
      const {
        t: cD
      } = (0, MD.H)(), {
        location: mD
      } = ED;
      return (0, JD.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [cD("codeEditorEngine:notice", {
          reason: ED.reason
        }), mD && (0, JD.jsxs)(JD.Fragment, {
          children: [" ", (0, JD.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              aD(mD.path, mD.line)
            },
            children: cD("codeEditorEngine:goToLine", {
              line: String(mD.line)
            })
          })]
        })]
      })
    }
    var bE = aD(43256),
      WE = aD(8714),
      wE = aD(43316),
      ME = aD(7544),
      AE = aD(43322),
      PE = aD(43325),
      NE = aD(43335),
      GE = aD(43340),
      tE = aD(85),
      KE = aD(1170),
      HE = aD(43343);
    const QE = ["chat", "console", "worldView", "docs", "ai"],
      rE = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      qE = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      BE = ["left", "right", "top", "bottom"];

    function JE(DD) {
      return {
        ids: [DD],
        active: DD
      }
    }
    const RE = {
      left: [JE("chat")],
      right: [JE("worldView"), JE("docs"), JE("ai")],
      top: [],
      bottom: [JE("console")]
    };

    function XE(DD) {
      return "left" === DD || "right" === DD
    }

    function oE(DD, ED) {
      return BE.find((aD => DD[aD].some((DD => DD.ids.includes(ED)))))
    }

    function LE(DD, ED) {
      return DD[oE(DD, ED)].find((DD => DD.ids.includes(ED)))
    }

    function xE(DD, ED) {
      return Object.fromEntries(BE.map((aD => [aD, DD[aD].map(ED).filter((DD => DD.ids.length > 0))])))
    }

    function iE(DD, ED) {
      const aD = DD.ids.indexOf(ED);
      if (-1 === aD) return DD;
      const cD = DD.ids.filter((DD => DD !== ED));
      return {
        ids: cD,
        active: DD.active === ED ? cD[Math.min(aD, cD.length - 1)] : DD.active
      }
    }

    function zE(DD, ED, aD) {
      if ("join" in aD) return aD.join === ED ? DD : xE(DD, (DD => {
        const cD = iE(DD, ED);
        return cD.ids.includes(aD.join) ? {
          ids: [...cD.ids, ED],
          active: ED
        } : cD
      }));
      const cD = xE(DD, (DD => iE(DD, ED)));
      return cD[aD.dock].push(JE(ED)), cD
    }

    function fE(DD, ED) {
      return LE(DD, ED).active === ED ? DD : xE(DD, (DD => DD.ids.includes(ED) ? {
        ...DD,
        active: ED
      } : DD))
    }

    function lE(DD, ED) {
      return xE(DD, (DD => {
        const aD = DD.ids.filter((DD => ED.includes(DD)));
        return {
          ids: aD,
          active: aD.includes(DD.active) ? DD.active : aD[0]
        }
      }))
    }

    function hE(DD, ED) {
      return BE.every((aD => DD[aD].length === ED[aD].length && DD[aD].every(((DD, cD) => {
        const mD = ED[aD][cD];
        return DD.active === mD.active && DD.ids.length === mD.ids.length && DD.ids.every(((DD, ED) => mD.ids[ED] === DD))
      }))))
    }
    const YE = new NE.c("codeEditorPanelDocks", RE, (function(DD) {
      if ("object" !== typeof DD || null === DD) return null;
      const ED = new Set,
        aD = Object.fromEntries(BE.map((aD => {
          const cD = DD[aD],
            mD = (Array.isArray(cD) ? cD : []).flatMap((DD => {
              if ("object" !== typeof DD || null === DD) return [];
              const {
                ids: aD,
                active: cD
              } = DD, mD = (Array.isArray(aD) ? aD : []).filter((DD => !(!QE.includes(DD) || ED.has(DD)) && (ED.add(DD), !0)));
              return 0 === mD.length ? [] : [{
                ids: mD,
                active: mD.includes(cD) ? cD : mD[0]
              }]
            }));
          return [aD, mD]
        })));
      for (const cD of QE) ED.has(cD) || aD[oE(RE, cD)].push(JE(cD));
      return aD
    }));

    function UE(DD) {
      YE.set(fE(YE.get(), DD))
    }

    function pE(DD) {
      let {
        ids: ED,
        front: aD,
        closers: cD,
        activate: mD,
        onPress: kD,
        consumeClick: TD
      } = DD;
      const {
        t: vD
      } = (0, MD.H)();
      return (0, JD.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: ED.map((DD => {
          const ED = vD(rE[DD]),
            nD = cD[DD],
            sD = "worldView" === DD && DD !== aD;
          return (0, JD.jsxs)("div", {
            className: wD()("PanelTab", {
              Front: DD === aD,
              Closable: !!nD,
              Paused: sD
            }),
            children: [(0, JD.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": DD === aD,
              "data-pad-tab": !0,
              "data-pad-selected": DD === aD ? "true" : "false",
              "data-pad-key": `panelTab-${DD}`,
              onPointerDown: kD && (ED => {
                kD(DD, ED)
              }),
              onClick: () => {
                TD() || mD(DD)
              },
              children: [kD && (0, JD.jsx)(QD.e, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, JD.jsx)(QD.e, {
                name: sD ? "pause" : qE[DD]
              }), (0, JD.jsx)("span", {
                className: "PanelTabTitle",
                children: sD ? vD("codeEditorPanels:worldPaused") : ED
              })]
            }), nD && (0, JD.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": vD("codeEditorPanels:closeTab", {
                panel: ED
              }),
              onClick: nD,
              children: (0, JD.jsx)(QD.e, {
                name: "xmark"
              })
            })]
          }, DD)
        }))
      })
    }
    const gE = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      ZE = ["ai", "docs"];

    function OE(DD) {
      return DD.includes("console") ? "max(10rem, 45%)" : DD.some((DD => ZE.includes(DD))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function dE(DD) {
      let {
        id: ED,
        host: aD,
        front: mD
      } = DD;
      const kD = (0, cD.useRef)(null);
      return (0, cD.useLayoutEffect)((() => {
        const DD = kD.current;
        return DD.appendChild(aD), () => {
          DD.removeChild(aD)
        }
      }), [aD]), (0, JD.jsx)("div", {
        ref: kD,
        className: wD()("CodeEditorPanelSlot", {
          Behind: !mD
        }),
        "data-panel-id": ED
      })
    }

    function Da(DD) {
      let {
        dock: ED,
        groups: aD,
        groupKey: cD,
        size: mD,
        hostFor: kD,
        closers: TD,
        worldExpanded: vD,
        movable: nD,
        onPress: sD,
        consumeClick: ID,
        activate: uD,
        hint: yD
      } = DD;
      const CD = XE(ED),
        FD = aD.some((DD => "worldView" === DD.active)),
        jD = FD && vD,
        VD = DD => aD.some((ED => ED.ids.includes(DD)));
      return (0, JD.jsx)(HE.c, {
        side: ED,
        defaultSize: mD,
        covers: jD ? "always" : VD("worldView") || VD("ai") ? "narrow" : void 0,
        className: wD()({
          HoldsWorld: VD("worldView")
        }),
        children: (0, JD.jsx)("div", {
          className: wD()("CodeEditorDock", CD ? "Vertical" : "Horizontal", {
            WorldInFront: FD,
            WorldExpanded: jD,
            Movable: nD
          }),
          "data-dock": ED,
          children: aD.map(((DD, ED) => {
            const mD = ED === aD.length - 1,
              vD = DD.active,
              FD = DD.ids.length > 1,
              jD = "worldView" === vD && !FD && CD ? void 0 : 100 / aD.length + "%";
            return (0, JD.jsx)(HE.c, {
              side: mD ? void 0 : CD ? "top" : "left",
              defaultSize: mD ? void 0 : jD,
              onClose: FD ? void 0 : TD[vD],
              className: wD()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === vD,
                Tabbed: FD
              }),
              children: (0, JD.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": vD,
                children: [FD && (0, JD.jsx)(pE, {
                  ids: DD.ids,
                  front: vD,
                  closers: TD,
                  activate: uD,
                  onPress: nD ? sD : void 0,
                  consumeClick: ID
                }), (0, JD.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: DD.ids.map((DD => (0, JD.jsx)(dE, {
                    id: DD,
                    host: kD(DD),
                    front: DD === vD
                  }, DD)))
                }), (null === yD || void 0 === yD ? void 0 : yD.front) === vD && (0, JD.jsx)(SD.c, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: yD.content
                })]
              })
            }, cD(DD))
          }))
        })
      })
    }
    const Ea = 40,
      aa = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function ca(DD) {
      return [DD.left + DD.width / 2, DD.top + DD.height / 2]
    }

    function ma(DD) {
      const [ED, aD] = ca(DD);
      return {
        left: ED - 70,
        top: aD - 70,
        width: 140,
        height: 140
      }
    }

    function ka(DD, ED) {
      const {
        left: aD,
        top: cD,
        width: mD,
        height: kD
      } = DD;
      return ED ? {
        left: aD,
        top: cD + kD / 2,
        width: mD,
        height: kD / 2
      } : {
        left: aD + mD / 2,
        top: cD,
        width: mD / 2,
        height: kD
      }
    }

    function Ta(DD, ED) {
      let {
        main: aD,
        centre: cD
      } = ED;
      if (XE(DD)) {
        const ED = .3 * cD.width;
        return {
          left: "left" === DD ? cD.left : cD.left + cD.width - ED,
          top: aD.top,
          width: ED,
          height: aD.height
        }
      }
      const mD = .3 * cD.height;
      return {
        left: cD.left,
        top: "top" === DD ? cD.top : cD.top + cD.height - mD,
        width: cD.width,
        height: mD
      }
    }

    function va(DD, ED, aD, cD) {
      return XE(DD) ? aD.codeWidth + cD - ED.width < 280 : aD.code.height + cD - ED.height < 160
    }

    function na(DD, ED, aD) {
      const [cD, mD] = ca(ED), kD = DD.filter((DD => "worldView" !== DD));
      let TD = null,
        vD = 1 / 0;
      for (const nD of kD.length > 0 ? kD : DD) {
        const DD = aD.groups[nD];
        if (DD) {
          const [ED, aD] = ca(DD), kD = Math.hypot(ED - cD, aD - mD);
          kD < vD && (TD = nD, vD = kD)
        }
      }
      return TD
    }

    function sa(DD, ED, aD, cD) {
      const mD = lE(DD, ED),
        kD = BE.flatMap((DD => mD[DD].filter((DD => !DD.ids.includes(aD))).map((DD => DD.active)))),
        TD = DD => mD[DD].filter((DD => DD.ids.some((DD => DD !== aD)))).length + 1,
        vD = oE(DD, aD),
        nD = 1 === mD[vD].length && 1 === mD[vD][0].ids.length && !!cD.docks[vD],
        sD = DD => nD && XE(DD) === XE(vD) ? XE(DD) ? cD.docks[vD].width : cD.docks[vD].height : 0,
        ID = mD[vD].some((DD => 1 === DD.ids.length && DD.ids[0] === aD)),
        uD = DD => {
          const ED = cD.docks[DD];
          if (!ED || DD === vD && ID) return !1;
          const kD = ((DD, ED) => {
            const kD = mD[DD].findIndex((DD => DD.ids.includes("worldView"))),
              TD = mD[DD][kD],
              vD = null === TD || void 0 === TD ? void 0 : TD.ids.filter((DD => DD !== aD));
            return XE(DD) && "worldView" !== aD && "worldView" === (null === vD || void 0 === vD ? void 0 : vD.join()) ? 1 === TD.ids.length && kD < mD[DD].length - 1 ? cD.groups.worldView.height : Math.min(9 * ED.width / 16, ED.height / 2) : 0
          })(DD, ED);
          return ((XE(DD) ? ED.height : ED.width) - kD) / (TD(DD) - (kD > 0 ? 1 : 0)) < 160
        },
        yD = [],
        SD = (kD, TD) => {
          var vD;
          TD ? yD.push({
            ...kD,
            place: {
              join: TD
            },
            preview: cD.groups[TD],
            keepsCodeRoom: !0
          }) : (vD = kD.place, hE(lE(zE(DD, aD, vD), ED), mD) || yD.push({
            ...kD,
            keepsCodeRoom: !1
          }))
        },
        [CD, FD] = ca(cD.main),
        [jD, VD] = ca(cD.code),
        eD = {
          left: [cD.main.left + 10 + 20, FD],
          right: [cD.main.left + cD.main.width - 10 - 20, FD],
          top: [CD, cD.main.top + 10 + 20],
          bottom: [CD, cD.main.top + cD.main.height - 10 - 20]
        };
      for (const bD of BE) {
        const DD = {
            dock: bD
          },
          ED = cD.docks[bD],
          aD = TD(bD) > 1 && ED ? ka(ED, XE(bD)) : Ta(bD, cD),
          vD = (0 === mD[bD].length ? va(bD, aD, cD, sD(bD)) : uD(bD)) ? na(kD, aD, cD) : null,
          [nD, ID] = aa[bD];
        SD({
          key: `edge-${bD}`,
          kind: "edge",
          arrow: bD,
          x: eD[bD][0],
          y: eD[bD][1],
          place: DD,
          preview: aD
        }, vD), SD({
          key: `compass-${bD}`,
          kind: "compass",
          arrow: bD,
          x: jD + 44 * nD,
          y: VD + 44 * ID,
          place: DD,
          preview: aD
        }, vD)
      }
      for (const bD of kD) {
        const DD = cD.groups[bD];
        if (DD) {
          const [ED, aD] = ca(DD);
          yD.push({
            key: `tab-${bD}`,
            kind: "tab",
            arrow: null,
            x: ED,
            y: aD,
            place: {
              join: bD
            },
            preview: DD,
            keepsCodeRoom: !1
          })
        }
      }
      return yD
    }

    function Ia(DD, ED, aD) {
      var cD, mD;
      return null !== (cD = null !== (mD = DD.find((DD => Math.abs(ED - DD.x) <= 20 && Math.abs(aD - DD.y) <= 20))) && void 0 !== mD ? mD : DD.find((DD => "tab" === DD.kind && (DD => {
        let {
          left: cD,
          top: mD,
          width: kD,
          height: TD
        } = DD;
        return ED >= cD && ED <= cD + kD && aD >= mD && aD <= mD + TD
      })(DD.preview)))) && void 0 !== cD ? cD : null
    }
    const ua = {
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

    function ya(DD) {
      let {
        drag: ED
      } = DD;
      const {
        t: aD
      } = (0, MD.H)(), {
        main: cD,
        guides: mD,
        target: kD
      } = ED, TD = DD => ({
        left: DD.left - cD.left,
        top: DD.top - cD.top,
        width: DD.width,
        height: DD.height
      }), vD = mD.some((DD => "compass" === DD.kind)), nD = ED.x - cD.left > cD.width - 200;
      return (0, JD.jsxs)("div", {
        className: "PanelDockGuides",
        children: [kD && (0, JD.jsx)("div", {
          className: "PanelDockPreview",
          style: TD(kD.preview)
        }), vD && (0, JD.jsx)(SD.c, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: TD(ma(ED.code))
        }), mD.map((DD => {
          const ED = DD.arrow && ua[DD.arrow];
          return (0, JD.jsxs)("div", {
            className: wD()("PanelDockGuide", `PanelDockGuide-${DD.kind}`, {
              Targeted: DD === kD
            }),
            style: TD({
              left: DD.x - 20,
              top: DD.y - 20,
              width: Ea,
              height: Ea
            }),
            children: [ED && (0, JD.jsx)(QD.e, {
              name: ED.name,
              flip: ED.flip
            }), !ED && (0, JD.jsx)(QD.e, {
              name: "layer-group"
            })]
          }, DD.key)
        })), (0, JD.jsxs)(SD.c, {
          level: 2,
          className: wD()("PanelDockDragLabel", {
            Left: nD
          }),
          style: {
            left: ED.x - cD.left,
            top: ED.y - cD.top
          },
          children: [aD(rE[ED.id]), kD && "join" in kD.place && (0, JD.jsx)("div", {
            className: "PanelDockDragNote",
            children: aD(kD.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: aD(rE[kD.place.join])
            })
          })]
        })]
      })
    }
    var Sa = aD(2355),
      Ca = aD(61),
      Fa = aD(2238),
      ja = aD(1618);

    function Va(DD, ED) {
      (0, cD.useEffect)((() => {
        if (!DD) return;
        const aD = DD => {
          if ("Escape" === DD.key) {
            if (!(0, Fa.y)(ED)) return;
            DD.stopPropagation(), DD.preventDefault(), ED()
          } else aD = DD.code, Object.entries(eD.C).some((DD => {
            let [ED, cD] = DD;
            const mD = Ca.f[ED];
            return mD.includes("ui") && !mD.includes("core") && cD.includes(aD)
          })) && !(0, ja.h)(DD.target) && DD.preventDefault();
          var aD
        };
        window.addEventListener("keydown", aD, !0);
        const cD = (0, Fa.s)(ED);
        return () => {
          window.removeEventListener("keydown", aD, !0), cD()
        }
      }), [DD, ED])
    }

    function ea(DD) {
      const {
        left: ED,
        top: aD,
        width: cD,
        height: mD
      } = DD.getBoundingClientRect();
      return {
        left: ED,
        top: aD,
        width: cD,
        height: mD
      }
    }

    function ba(DD) {
      var ED, aD;
      const cD = ea(DD.querySelector(".CodeEditorCentreRow")),
        mD = {
          main: ea(DD),
          centre: ea(DD.querySelector(".CodeEditorCentre")),
          code: cD,
          codeWidth: cD.width - (null !== (ED = null === (aD = DD.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === aD ? void 0 : aD.getBoundingClientRect().width) && void 0 !== ED ? ED : 0),
          docks: {},
          groups: {}
        };
      for (const kD of DD.querySelectorAll("[data-dock]")) mD.docks[kD.dataset.dock] = ea(kD);
      for (const kD of DD.querySelectorAll("[data-group-front]")) mD.groups[kD.dataset.groupFront] = ea(kD);
      return mD
    }

    function Wa(DD, ED, aD) {
      const [mD, kD] = (0, cD.useState)(null), TD = (0, cD.useRef)({
        layout: DD,
        shown: ED,
        onDrop: aD
      });
      TD.current = {
        layout: DD,
        shown: ED,
        onDrop: aD
      };
      const vD = (0, cD.useRef)(null),
        nD = (0, cD.useRef)(!1);
      Va(null !== mD, (0, cD.useCallback)((() => {
        var DD;
        null === (DD = vD.current) || void 0 === DD || DD.call(vD)
      }), []));
      const sD = (0, cD.useCallback)(((DD, ED) => {
        if (0 !== ED.button || vD.current) return;
        ED.preventDefault();
        const aD = ED.currentTarget,
          cD = aD.closest(".CodeEditorMainArea"),
          {
            pointerId: mD,
            clientX: sD,
            clientY: ID
          } = ED;
        let uD = null;
        nD.current = !1;
        const yD = ED => {
            if (ED.pointerId === mD) {
              if (!uD) {
                if (Math.hypot(ED.clientX - sD, ED.clientY - ID) < 6) return;
                const {
                  layout: aD,
                  shown: mD
                } = TD.current, kD = ba(cD);
                uD = {
                  id: DD,
                  x: 0,
                  y: 0,
                  main: kD.main,
                  code: kD.code,
                  guides: sa(aD, mD, DD, kD),
                  target: null
                }, nD.current = !0, (0, Sa.x)()
              }
              ED.preventDefault(), uD = {
                ...uD,
                x: ED.clientX,
                y: ED.clientY,
                target: Ia(uD.guides, ED.clientX, ED.clientY)
              }, kD(uD)
            }
          },
          SD = ED => {
            if (ED.pointerId !== mD) return;
            const aD = uD && Ia(uD.guides, ED.clientX, ED.clientY);
            jD(), FD(), aD && TD.current.onDrop(DD, aD.place, aD.keepsCodeRoom)
          },
          CD = DD => {
            DD.pointerId === mD && VD()
          },
          FD = () => {
            setTimeout((() => {
              nD.current = !1
            }))
          },
          jD = () => {
            vD.current = null, window.removeEventListener("pointermove", yD), window.removeEventListener("pointerup", SD), window.removeEventListener("lostpointercapture", CD), aD.isConnected && aD.hasPointerCapture(mD) && aD.releasePointerCapture(mD), kD(null)
          },
          VD = () => {
            jD(), nD.current && window.addEventListener("pointerup", FD, {
              once: !0
            })
          };
        vD.current = VD, aD.setPointerCapture(mD), window.addEventListener("pointermove", yD), window.addEventListener("pointerup", SD), window.addEventListener("lostpointercapture", CD)
      }), []);
      return {
        drag: mD,
        press: sD,
        consumeClick: (0, cD.useCallback)((() => nD.current), [])
      }
    }

    function wa() {
      const DD = (0, KE.k)(HE.e),
        [ED, aD] = (0, NE.u)(YE),
        cD = DD ? RE : ED,
        mD = hE(cD, RE) ? null : () => {
          aD(RE)
        };
      return {
        narrow: DD,
        layout: cD,
        setLayout: aD,
        reset: mD
      }
    }

    function Ma(DD) {
      const {
        layout: ED
      } = wa();
      return function(DD, ED) {
        const aD = lE(DD, ED);
        return BE.flatMap((DD => aD[DD].map((DD => DD.active))))
      }(ED, DD)
    }

    function Aa(DD) {
      let {
        panels: ED,
        worldExpanded: aD,
        children: mD
      } = DD;
      const {
        t: kD
      } = (0, MD.H)(), {
        narrow: TD,
        layout: vD,
        setLayout: nD
      } = wa(), sD = !TD && !aD, ID = QE.filter((DD => !1 !== ED[DD])), uD = DD => ED[DD], [yD] = (0, cD.useState)((() => new Map)), SD = (0, cD.useRef)(vD), CD = (0, cD.useRef)(null);
      hE(SD.current, vD) || (CD.current ??= function(DD) {
        const ED = [],
          aD = document.activeElement;
        let cD = null;
        for (const mD of DD) {
          for (const DD of mD.querySelectorAll("*")) 0 === DD.scrollTop && 0 === DD.scrollLeft || ED.push([DD, DD.scrollTop, DD.scrollLeft]);
          aD instanceof HTMLElement && mD.contains(aD) && (cD = () => aD)
        }
        return () => {
          var DD, aD;
          for (const [cD, mD, kD] of ED) cD.scrollTop = mD, cD.scrollLeft = kD;
          null === (DD = cD) || void 0 === DD || null === (aD = DD()) || void 0 === aD || aD.focus({
            preventScroll: !0
          })
        }
      }(yD.values())), (0, cD.useLayoutEffect)((() => {
        var DD;
        SD.current = vD, null === (DD = CD.current) || void 0 === DD || DD.call(CD), CD.current = null
      }), [vD]);
      const [FD, jD] = (0, cD.useState)(null);
      (0, cD.useEffect)((() => {
        if (!FD) return;
        const DD = setTimeout((() => {
          jD(null)
        }), 5e3);
        return () => {
          clearTimeout(DD)
        }
      }), [FD]);
      const VD = (0, cD.useCallback)(((DD, ED) => {
          jD({
            front: DD,
            content: kD("codeEditorPanels:joinedForCode", {
              panel: kD(rE[DD]),
              group: kD(rE[ED])
            })
          })
        }), [kD]),
        eD = (0, cD.useCallback)(((DD, ED, aD) => {
          nD(zE(YE.get(), DD, ED)), aD && "join" in ED && VD(DD, ED.join)
        }), [nD, VD]),
        {
          drag: bD,
          press: WD,
          consumeClick: AD
        } = Wa(vD, ID, eD),
        PD = (0, cD.useRef)(null);
      PD.current = (DD, ED) => {
        const aD = ED.target;
        sD && aD.closest("[data-panel-drag]") && !aD.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && WD(DD, ED)
      };
      const ND = DD => {
          let ED = yD.get(DD);
          return ED || (ED = document.createElement("div"), ED.className = "CodeEditorPanelHost", ED.addEventListener("pointerdown", (ED => {
            PD.current(DD, ED)
          })), yD.set(DD, ED)), ED
        },
        GD = (DD, ED) => {
          const aD = function(DD, ED, aD, cD) {
            const mD = oE(DD, aD),
              kD = lE(DD, ED)[mD],
              TD = cD.groups[aD];
            if (!kD.some((DD => 1 === DD.ids.length && DD.ids[0] === aD)) || !TD) return null;
            const vD = XE(mD);
            return (kD.length > 1 ? (vD ? TD.height : TD.width) < 160 : vD ? cD.codeWidth < 280 : cD.code.height < 160) ? na(Object.keys(cD.groups).filter((DD => DD !== aD)), TD, cD) : null
          }(ED, ID, DD, ba(ND(DD).closest(".CodeEditorMainArea")));
          return aD ? (VD(DD, aD), zE(ED, DD, {
            join: aD
          })) : ED
        },
        tD = (0, cD.useRef)(null),
        KD = ID.join();
      (0, cD.useLayoutEffect)((() => {
        const DD = tD.current;
        tD.current = ID;
        const ED = ID.filter((ED => DD && !DD.includes(ED)));
        if (TD || 0 === ED.length) return;
        const aD = YE.get(),
          cD = ED.reduce(fE, aD),
          mD = 1 === ED.length ? GD(ED[0], cD) : cD;
        hE(mD, aD) || nD(mD)
      }), [KD, TD]);
      const HD = Object.fromEntries(ID.map((DD => [DD, uD(DD).close]))),
        QD = lE(vD, ID),
        rD = DD => LE(vD, DD.ids[0]).ids[0],
        qD = function(DD) {
          const ED = ED => DD[ED].flatMap((DD => DD.ids)),
            aD = DD => {
              const aD = ED(DD);
              return aD.length > 0 ? gE.find((DD => {
                let [ED] = DD;
                return aD.includes(ED)
              }))[1] : "0px"
            },
            cD = ED("left").some((DD => "chat" !== DD));
          return {
            left: aD("left"),
            right: cD ? `min(${aD("right")}, calc(70% - ${aD("left")}))` : aD("right"),
            top: OE(ED("top")),
            bottom: OE(ED("bottom"))
          }
        }(QD),
        BD = DD => QD[DD].length > 0 && (0, JD.jsx)(Da, {
          dock: DD,
          groups: QD[DD],
          groupKey: rD,
          size: qD[DD],
          hostFor: ND,
          closers: HD,
          worldExpanded: aD,
          movable: sD,
          onPress: WD,
          consumeClick: AD,
          activate: UE,
          hint: FD
        });
      return (0, JD.jsxs)(JD.Fragment, {
        children: [BD("left"), (0, JD.jsxs)("div", {
          className: wD()("CodeEditorCentre", {
            HoldsWorld: [...QD.top, ...QD.bottom].some((DD => DD.ids.includes("worldView")))
          }),
          children: [BD("top"), (0, JD.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: mD
          }), BD("bottom")]
        }), BD("right"), bD && (0, JD.jsx)(ya, {
          drag: bD
        }), ID.map((DD => (0, tE.createPortal)(uD(DD).content, ND(DD), DD)))]
      })
    }

    function Pa(DD) {
      let {
        label: ED,
        hint: aD
      } = DD;
      return (0, JD.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, JD.jsx)("span", {
          children: ED
        }), (0, JD.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: aD
        })]
      })
    }

    function Na(DD) {
      let {
        label: ED,
        hint: aD,
        checked: cD,
        onChange: mD
      } = DD;
      return (0, JD.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, JD.jsx)(Pa, {
          label: ED,
          hint: aD
        }), (0, JD.jsx)(ME.d, {
          checked: cD,
          onChange: DD => {
            mD(DD.target.checked)
          }
        })]
      })
    }

    function Ga(DD) {
      let {
        setting: ED,
        label: aD,
        hint: cD
      } = DD;
      const [mD, kD] = (0, NE.u)(ED);
      return (0, JD.jsx)(Na, {
        label: aD,
        hint: cD,
        checked: mD,
        onChange: kD
      })
    }

    function ta() {
      const {
        t: DD
      } = (0, MD.H)(), ED = (0, wE.b)(), aD = (0, wE.c)();
      return ED ? (0, JD.jsx)(JD.Fragment, {
        children: ["logs", "errors"].map((cD => {
          var mD;
          const kD = bE.q[cD],
            TD = ED.state.rules.find((DD => DD.key === kD));
          return TD ? (0, JD.jsx)(Na, {
            label: DD("logs" === cD ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: DD("codeEditorConsole:inChatHint"),
            checked: null !== (mD = aD.get(kD)) && void 0 !== mD ? mD : !0 === TD.value,
            onChange: DD => {
              aD.hold(kD, DD, ED.send({
                type: "setRule",
                key: kD,
                value: DD
              }, `rule:${kD}`))
            }
          }, kD) : null
        }))
      }) : null
    }

    function Ka() {
      const {
        t: DD
      } = (0, MD.H)(), {
        reset: ED
      } = wa();
      return ED ? (0, JD.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, JD.jsx)(Pa, {
          label: DD("codeEditorPanels:panelLayout"),
          hint: DD("codeEditorPanels:panelLayoutHint")
        }), (0, JD.jsx)(jD.i, {
          className: "CodeEditorButton",
          onClick: ED,
          children: DD("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function Ha(DD) {
      let {
        engine: ED,
        onSetEngine: aD,
        aiHints: cD,
        isWorldCode: mD,
        variation: kD
      } = DD;
      const {
        t: TD
      } = (0, MD.H)(), [vD] = (0, NE.u)(NE.e), {
        answer: nD,
        hasPlayer: sD
      } = (0, PE.i)(AE.h);
      return (0, JD.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, JD.jsx)(DE.e, {
          children: TD("codeEditor:moreOptions")
        }), ED && (0, JD.jsx)(Na, {
          label: TD("codeEditorEngine:toggle"),
          hint: TD("codeEditorEngine:toggleHint"),
          checked: "ses" === ED,
          onChange: DD => {
            aD(DD ? "ses" : "quickjs")
          }
        }), cD && (0, JD.jsx)(Na, {
          label: TD("codeEditorAiHints:toggle"),
          hint: TD("codeEditorAiHints:toggleHint"),
          checked: cD.shown,
          onChange: cD.setShown
        }), cD && sD && (0, JD.jsx)(Na, {
          label: TD("aiHelperSafetyCheck:toggle"),
          hint: TD("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === nD,
          onChange: GE.h
        }), cD && NE.e.canChange && (0, JD.jsx)(Na, {
          label: TD("codeEditorAiKeySafetyCheck:toggle"),
          hint: TD("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: vD,
          onChange: GE.d
        }), (0, JD.jsx)(Ga, {
          setting: NE.k,
          label: TD("codeEditorConsole:errorNotes"),
          hint: TD("codeEditorConsole:errorNotesHint")
        }), (0, JD.jsx)(Ga, {
          setting: NE.p,
          label: TD("codeEditorConsole:logNotes"),
          hint: TD("codeEditorConsole:logNotesHint")
        }), mD && (0, JD.jsx)(Ga, {
          setting: NE.q,
          label: TD("codeEditorWhatRan:toggle"),
          hint: TD("codeEditorWhatRan:toggleHint")
        }), (0, JD.jsx)(ta, {}), (0, JD.jsx)(Ka, {}), kD && (0, JD.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, JD.jsx)(WE.i, {
            label: "codeEditor:variationLabel",
            children: (0, JD.jsx)(uE.c, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: kD.name,
              onValueChange: kD.setName,
              onEnter: kD.reload
            })
          }), (0, JD.jsx)(jD.G, {
            className: "CodeEditorButton",
            onClick: kD.reload,
            children: TD("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var Qa = aD(1883),
      ra = aD(39822),
      qa = aD(39829);

    function Ba(DD) {
      let {
        close: ED
      } = DD;
      const {
        t: aD
      } = (0, MD.H)(), cD = [{
        name: aD("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: aD("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: aD("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, JD.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, JD.jsx)(DE.e, {
          children: aD("codeEditor:tutorialsTitle")
        }), (0, JD.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: cD.map((DD => (0, JD.jsx)(jD.h, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              ED(), (0, qa.K)(DD.tutorial)
            },
            children: DD.name
          }, DD.tutorial)))
        })]
      })
    }
    var Ja = aD(44);

    function Ra() {
      const {
        t: DD
      } = (0, MD.H)();
      return (0, JD.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, JD.jsx)("p", {
          children: DD("winterGameJam:enter")
        }), (0, JD.jsx)("p", {
          children: DD("winterGameJam:prize")
        })]
      })
    }
    const Xa = "winterGameJamPopupShown",
      oa = ["welcome", "docsOverview", "aiHelperOverview"];

    function La(DD) {
      let {
        onExport: ED
      } = DD;
      const {
        t: aD
      } = (0, MD.H)(), mD = (0, cD.useRef)(null), kD = (0, cD.useRef)(ED);
      kD.current = ED;
      const TD = () => {
        Ja.h.setItem(Xa, !0), mD.current = function(DD) {
          let {
            onPublish: ED
          } = DD;
          return qD.NotificationProvider.showCustomPopup({
            body: DD => (0, JD.jsx)(rD.k, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, JD.jsx)(Ra, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  DD(), ED()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: fD.e
          })
        }({
          onPublish: () => {
            kD.current("Holiday")
          }
        })
      };
      return (0, cD.useEffect)((() => {
        const DD = () => {
          !0 === Ja.h.getItem(Xa) || oa.some((DD => null !== (0, qa.o)(DD))) || qD.NotificationProvider.hasPopup() || TD()
        };
        let ED = setTimeout(DD, 0);
        const aD = () => {
            clearTimeout(ED), ED = setTimeout(DD, 0)
          },
          cD = (0, qa.N)(aD),
          kD = qD.NotificationProvider.subscribePopupChanges(aD);
        return () => {
          var DD;
          clearTimeout(ED), cD(), kD(), null === (DD = mD.current) || void 0 === DD || DD.tearDownNotification()
        }
      }), []), (0, JD.jsxs)(jD.h, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: aD("winterGameJam:button"),
        onClick: TD,
        children: [(0, JD.jsx)(QD.e, {
          name: "snowflake"
        }), (0, JD.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: aD("winterGameJam:button")
        })]
      })
    }
    var xa = aD(759),
      ia = aD(2729),
      za = aD(43059),
      fa = aD(3933);
    const la = (0, cD.forwardRef)((function(DD, ED) {
      let {
        value: aD,
        onChange: cD,
        onSubmit: mD,
        placeholder: kD,
        maxLength: TD,
        rows: vD = 2,
        allowNewLines: nD = !1,
        onKeyDown: sD,
        before: ID
      } = DD;
      const {
        t: uD
      } = (0, MD.H)(), yD = "" !== aD.trim(), SD = () => {
        yD && mD()
      };
      return (0, JD.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [ID, (0, JD.jsx)("textarea", {
          ref: ED,
          className: "PanelPromptInput",
          value: aD,
          maxLength: TD,
          rows: vD,
          placeholder: kD,
          spellCheck: !1,
          autoComplete: "off",
          onChange: DD => {
            cD(nD ? DD.target.value : DD.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: DD => {
            (0, ja.b)(DD.nativeEvent) ? DD.stopPropagation(): "Escape" !== DD.key && (DD.stopPropagation(), null === sD || void 0 === sD || sD(DD), DD.defaultPrevented || "Enter" !== DD.key || nD && DD.shiftKey || (DD.preventDefault(), SD()))
          }
        }), (0, JD.jsx)(jD.h, {
          className: "PanelPromptSend",
          disabled: !yD,
          onClick: SD,
          ariaLabel: uD("codeEditorPanels:send"),
          children: (0, JD.jsx)(QD.e, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function ha(DD) {
      let {
        inputRef: ED
      } = DD;
      const {
        t: aD
      } = (0, MD.H)(), {
        messages: mD,
        reportedPlayers: kD,
        channel: TD
      } = (0, fa.k)(), [vD, nD] = (0, cD.useState)(""), sD = (0, cD.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, JD.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, JD.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, JD.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: aD("codeEditorChat:title")
          })
        }), 0 === mD.length ? (0, JD.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: aD("codeEditorChat:empty")
        }) : (0, JD.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, JD.jsx)(za.d, {
            messages: mD,
            reportedPlayers: kD
          })
        }), (0, JD.jsx)(la, {
          ref: ED,
          value: vD,
          onChange: nD,
          onSubmit: () => {
            (0, fa.i)(vD), nD(""), sD.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: HD.Hc,
          rows: 1,
          placeholder: TD ? aD("touchOnly" === (0, xa.d)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: TD.channelName
          }) : aD("codeEditorChat:placeholder"),
          before: TD && (0, JD.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: TD.elementBgColor
            },
            onClick: () => {
              fa.d.selectNextChannel(), ED.current.focus()
            },
            children: (0, JD.jsx)(ia.c, {
              text: TD.elementContent
            })
          }),
          onKeyDown: DD => {
            const ED = vD === sD.current.text;
            if ("ArrowUp" !== DD.key && "ArrowDown" !== DD.key || !ED && "" !== vD) "Tab" === DD.key && !DD.shiftKey && TD && (DD.preventDefault(), fa.d.selectNextChannel());
            else {
              DD.preventDefault();
              const aD = ED ? sD.current.stepsBack : 0;
              sD.current = (0, fa.h)(aD + ("ArrowUp" === DD.key ? 1 : -1)), nD(sD.current.text)
            }
          }
        })]
      })
    }
    var Ya = aD(25),
      Ua = aD(2734),
      pa = aD(1656);
    class ga {
      constructor(DD, ED, aD) {
        this.measure = DD, this.apply = ED, this.now = aD, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var DD, ED;
        return null !== (DD = null === (ED = this.last) || void 0 === ED ? void 0 : ED.rect) && void 0 !== DD ? DD : null
      }
      sync() {
        const DD = function(DD) {
          const ED = Math.round(DD.left),
            aD = Math.round(DD.top);
          return {
            left: ED,
            top: aD,
            width: Math.round(DD.right) - ED,
            height: Math.round(DD.bottom) - aD
          }
        }(this.measure());
        if (DD.width <= 0 || DD.height <= 0) return;
        const ED = this.now(),
          aD = this.last;
        let cD = {
          width: DD.width,
          height: DD.height
        };
        null === aD || DD.width === aD.rect.width && DD.height === aD.rect.height || (this.resizing = ED - this.resizedAt < 100, this.resizedAt = ED);
        const mD = null !== aD && this.resizing && ED - this.resizedAt < 100 && (DD.width !== aD.bufferSize.width || DD.height !== aD.bufferSize.height);
        mD && (this.stretchedAt ??= ED), mD && ED - this.stretchedAt < 250 ? cD = aD.bufferSize : this.stretchedAt = null;
        const kD = {
          rect: DD,
          bufferSize: cD
        };
        var TD, vD;
        null !== aD && (vD = kD, (TD = aD).rect.left === vD.rect.left && TD.rect.top === vD.rect.top && TD.rect.width === vD.rect.width && TD.rect.height === vD.rect.height && TD.bufferSize.width === vD.bufferSize.width && TD.bufferSize.height === vD.bufferSize.height) || (this.last = kD, this.apply(kD))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function Za(DD) {
      const {
        style: ED
      } = document.documentElement;
      for (const [aD, cD] of [
          ["--worldViewLeft", null === DD || void 0 === DD ? void 0 : DD.left],
          ["--worldViewTop", null === DD || void 0 === DD ? void 0 : DD.top],
          ["--worldViewWidth", null === DD || void 0 === DD ? void 0 : DD.width],
          ["--worldViewHeight", null === DD || void 0 === DD ? void 0 : DD.height]
        ]) void 0 === cD ? ED.removeProperty(aD) : ED.setProperty(aD, `${cD}px`)
    }
    var Oa = aD(1645);

    function da(DD) {
      return (0, Oa.q)().some((ED => ED !== DD))
    }

    function Dc(DD, ED) {
      return DD.map((DD => ED ? String(DD) : DD.toFixed(1))).join(", ")
    }

    function Ec(DD) {
      let {
        freeCamera: ED,
        picking: aD,
        hovered: mD
      } = DD;
      const {
        t: kD
      } = (0, MD.H)(), TD = (0, cD.useRef)(null), nD = (0, cD.useRef)(null);
      return (0, cD.useEffect)((() => {
        const DD = (DD, ED) => {
            DD.textContent !== ED && (DD.textContent = ED)
          },
          aD = () => {
            const aD = ED ? vD.gameBridge.lookup("freeCameraPos", null) : null;
            DD(TD.current, Dc(null !== aD && void 0 !== aD ? aD : vD.gameBridge.lookup("localPos", null), !1));
            const cD = vD.gameBridge.lookup("targetedBlockPos", null);
            DD(nD.current, cD ? Dc(cD, !0) : "-")
          };
        return aD(), (0, pa.ub)(aD)
      }), [ED]), (0, JD.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, JD.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: kD(ED ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, JD.jsx)("span", {
          ref: TD
        }), (0, JD.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: kD("codeEditorWorld:lookingAt")
        }), (0, JD.jsx)("span", {
          ref: nD,
          hidden: aD
        }), aD && (0, JD.jsxs)(JD.Fragment, {
          children: [(0, JD.jsx)("span", {
            children: mD ? Dc(mD.pos, !0) : "-"
          }), mD && (0, JD.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: mD.name
          })]
        })]
      })
    }
    var ac = aD(43348),
      cc = aD(2036);

    function mc(DD) {
      const ED = DD.currentTarget.getBoundingClientRect();
      return {
        x: (DD.clientX - ED.left) / ED.width,
        y: (DD.clientY - ED.top) / ED.height
      }
    }

    function kc(DD) {
      const [ED, aD] = (0, cD.useState)(!1), [mD, kD] = (0, cD.useState)(null), TD = (0, cD.useRef)(null);
      (0, cD.useEffect)((() => {
        if (!ED) return;
        let DD = null,
          aD = null,
          cD = 1 / 0;
        const mD = (0, pa.pb)((ED => {
          cD += ED;
          const mD = TD.current;
          if (mD === aD && cD < 100) return;
          aD = mD, cD = 0;
          const nD = mD && vD.gameBridge.lookup("blockAtViewPoint", mD);
          var sD, ID;
          (sD = nD) === (ID = DD) || null !== sD && null !== ID && sD.name === ID.name && (0, ac.d)(sD.pos, ID.pos) && (0, ac.d)(sD.normal, ID.normal) || (DD = nD, kD(nD), vD.gameBridge.send("setBlockHighlight", nD))
        }));
        return () => {
          mD(), null !== DD && vD.gameBridge.send("setBlockHighlight", null), kD(null)
        }
      }), [ED]);
      const nD = (0, cD.useCallback)((() => {
        aD(!1)
      }), []);
      Va(ED, nD);
      const sD = cD => {
          if (!ED) return;
          const mD = vD.gameBridge.lookup("blockAtViewPoint", mc(cD));
          null !== mD && (aD(!1), DD(mD.pos))
        },
        ID = ED ? (0, cc.g)(sD, "pointerup") : null,
        uD = {
          onPointerDown: DD => {
            null === ID || void 0 === ID || ID.onPointerDown(DD)
          },
          onPointerMove: DD => {
            TD.current = mc(DD)
          },
          onPointerLeave: () => {
            TD.current = null
          },
          onPointerUp: null === ID || void 0 === ID ? void 0 : ID.onPointerUp,
          onClick: DD => {
            "pointerType" in DD.nativeEvent && "touch" === DD.nativeEvent.pointerType || sD(DD)
          }
        };
      return {
        picking: ED,
        setPicking: aD,
        hovered: mD,
        slotHandlers: uD
      }
    }

    function Tc(DD) {
      vD.gameBridge.send("setFreeCameraMovesFly", DD)
    }

    function vc(DD) {
      let {
        shown: ED,
        inView: aD,
        setShown: mD,
        canInsertCode: vD,
        unlock: nD
      } = DD;
      const {
        t: sD
      } = (0, MD.H)(), {
        isTouchScreen: uD
      } = (0, Ya.n)(["isTouchScreen"]), yD = (0, cD.useRef)(null), SD = (0, cD.useCallback)((() => {
        var DD;
        null === (DD = yD.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === DD || DD.focus()
      }), []), {
        control: CD,
        take: VD,
        release: eD,
        blocked: bD
      } = function(DD, ED) {
        const [aD, mD] = (0, cD.useState)("none"), kD = (0, cD.useRef)("none"), [vD, nD] = (0, cD.useState)(!1), sD = DD => {
          kD.current = DD, mD(DD)
        }, ID = (0, cD.useCallback)((() => {
          const aD = kD.current;
          "none" !== aD && (sD("none"), (0, Oa.v)(ED.request), "mouse" === aD && DD())
        }), [DD, ED]), uD = (0, cD.useCallback)((DD => {
          da(ED.request) ? nD(!0) : (sD("mouse" === DD && "touchOnly" !== (0, xa.d)() ? "mouse" : "touch"), (0, Oa.s)(ED.request))
        }), [ED]);
        return (0, TD.e)("pointerLockUpdate", (DD => {
          DD && "touch" === kD.current && "touchOnly" !== (0, xa.d)() ? sD("mouse") : DD || "mouse" !== kD.current || ID()
        })), (0, cD.useEffect)((() => {
          if (!vD) return;
          const DD = () => {
            da(ED.request) || nD(!1)
          };
          return DD(), (0, Oa.l)(DD)
        }), [vD, ED]), Va("none" !== aD, ID), (0, cD.useEffect)((() => {
          if ("none" === aD) return;
          const DD = DD => {
            (0, ja.h)(DD.target) && ID()
          };
          return document.addEventListener("focusin", DD), () => {
            document.removeEventListener("focusin", DD)
          }
        }), [aD, ID]), (0, cD.useEffect)((() => (document.addEventListener("pointerlockerror", ID), () => {
          document.removeEventListener("pointerlockerror", ID)
        })), [ID]), (0, cD.useEffect)((() => () => {
          "none" !== kD.current && ED.wanted() && (0, Oa.v)(ED.request)
        }), [ED]), {
          control: aD,
          take: uD,
          release: ID,
          blocked: vD
        }
      }(SD, nD), WD = (0, KE.k)(HE.e);
      (0, cD.useEffect)((() => {
        "touch" !== CD || "shown" !== ED || WD ? "none" === CD && "expanded" === ED && mD("shown") : mD("expanded")
      }), [CD, WD]),
      function(DD, ED, aD) {
        const mD = (0, cD.useRef)(ED);
        mD.current = ED;
        const kD = (0, cD.useRef)(null);
        (0, cD.useLayoutEffect)((() => {
          if (!aD) return;
          const ED = new ga((() => DD.current.getBoundingClientRect()), (DD => {
            var ED;
            "none" !== mD.current && Za(null !== (ED = null === DD || void 0 === DD ? void 0 : DD.rect) && void 0 !== ED ? ED : null), (0, pa.zb)().setGameView(DD)
          }), (() => performance.now()));
          kD.current = ED, ED.sync();
          const cD = (0, pa.ob)((() => {
            ED.sync()
          }));
          return () => {
            cD(), Ya.d.set({
              worldPanelHud: null
            }), ED.stop(), kD.current = null
          }
        }), [DD, aD]), (0, cD.useLayoutEffect)((() => {
          const DD = kD.current;
          DD && (DD.sync(), Za("none" === ED ? null : DD.rect), Ya.d.set({
            worldPanelHud: ED
          }))
        }), [ED, aD])
      }(yD, "touch" === CD ? "touchControls" : "none", aD), (0, cD.useEffect)((() => {
        aD || eD()
      }), [aD, eD]);
      const {
        picking: AD,
        setPicking: PD,
        hovered: ND,
        slotHandlers: {
          onPointerDown: GD,
          ...tD
        }
      } = kc((DD => {
        kD.l.Ou("CodeEditorInsertText", {
          text: `[${DD.join(", ")}]`,
          focus: !uD
        }), (0, HE.e)() && mD("hidden")
      })), KD = function() {
        const {
          allowed: DD,
          movesFly: ED
        } = (0, ID.j)("freeCamera"), aD = (0, cD.useRef)(ED), mD = (0, cD.useRef)(ED);
        return mD.current !== ED && (mD.current = ED, aD.current = ED), (0, cD.useEffect)((() => () => {
          aD.current && Tc(!1)
        }), []), {
          allowed: DD,
          on: ED,
          toggle: () => {
            aD.current = !ED, Tc(!ED)
          }
        }
      }(), HD = (0, FD.l)("hideCoordinates"), rD = (0, ID.j)("localPlayerAlive"), qD = !rD || bD;
      (0, cD.useEffect)((() => {
        rD || eD()
      }), [rD, eD]), (0, cD.useEffect)((() => {
        !qD && vD && aD || PD(!1)
      }), [qD, vD, aD, PD]);
      const BD = KD.on ? jD.m : jD.h,
        RD = AD ? jD.m : jD.h;
      return (0, JD.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, JD.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, JD.jsx)("span", {
            className: "WorldPanelTitle",
            children: sD("codeEditorWorld:title")
          }), "touch" === CD && !WD && (0, JD.jsx)(jD.h, {
            className: "WorldPanelButton",
            onClick: eD,
            children: sD("codeEditorWorld:backToCode")
          }), !qD && KD.allowed && !uD && (0, JD.jsx)(Qa.d, {
            tooltipInner: sD("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, JD.jsx)(BD, {
              className: "WorldPanelButton",
              ariaPressed: KD.on,
              ariaLabel: sD("codeEditorWorld:freeCamera"),
              onClick: KD.toggle,
              children: (0, JD.jsx)(QD.e, {
                name: "video"
              })
            })
          }), !qD && vD && (0, JD.jsx)(Qa.d, {
            tooltipInner: sD("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, JD.jsxs)(RD, {
              className: "WorldPanelButton",
              ariaPressed: AD,
              onClick: () => {
                eD(), PD(!AD)
              },
              children: [(0, JD.jsx)(QD.e, {
                name: "crosshairs"
              }), sD("codeEditorWorld:pick")]
            })
          })]
        }), !HD && (0, JD.jsx)(Ec, {
          freeCamera: KD.on,
          picking: AD,
          hovered: ND
        }), (0, JD.jsxs)("div", {
          ref: yD,
          className: wD()("WorldPanelSlot", {
            TouchControl: "touch" === CD,
            Picking: AD
          }),
          onPointerDown: DD => {
            0 !== DD.button || qD || AD || VD(DD.pointerType), GD(DD)
          },
          ...tD,
          children: [!qD && !AD && (0, JD.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !qD && "touch" !== CD && (0, JD.jsxs)("div", {
            className: "WorldPanelHint",
            children: [AD && sD(uD ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !AD && "none" === CD && !KD.on && sD(uD ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !AD && "none" === CD && KD.on && sD("codeEditorWorld:clickToFly"), "mouse" === CD && (0, JD.jsxs)(JD.Fragment, {
              children: [(0, JD.jsx)(Ua.e, {
                noaAction: "OpenLobbyLeaderboard"
              }), sD("codeEditorWorld:backToCode")]
            })]
          }), qD && (0, JD.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, JD.jsx)("span", {
              children: sD(rD ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, JD.jsx)(jD.h, {
              onClick: Fa.k,
              children: sD("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var nc = aD(5867),
      sc = aD(5623),
      Ic = aD(43352),
      uc = aD(43357);

    function yc(DD) {
      return "notStarted" === DD.verdict || "failed" === DD.verdict || "notRun" === DD.verdict
    }

    function Sc(DD, ED) {
      return "pending" === ED.verdict ? DD("codeEditorConsole:blockRunPending", {
        n: ED.id
      }) : "failed" === ED.verdict ? DD("codeEditorConsole:blockRunFailed", {
        n: ED.id
      }) : "notRun" === ED.verdict ? void 0 === ED.reason ? DD("codeEditorConsole:blockRunNotRun", {
        n: ED.id
      }) : DD("codeEditorConsole:blockRunNotRunBecause", {
        n: ED.id,
        reason: ED.reason
      }) : DD("codeEditorConsole:blockRunRan", {
        n: ED.id
      })
    }

    function Cc(DD, ED) {
      return "pending" === ED.verdict ? DD("codeEditorConsole:runPending", {
        n: ED.id
      }) : yc(ED) ? DD("failed" === ED.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: ED.id
      }) : "unchanged" === ED.verdict ? DD("codeEditorConsole:runUnchanged", {
        n: ED.id
      }) : ED.callbacks.length > 0 ? DD("codeEditorConsole:runRunning", {
        n: ED.id,
        callbacks: ED.callbacks.join(", ")
      }) : DD("codeEditorConsole:runRunningNoCallbacks", {
        n: ED.id
      })
    }
    const Fc = (0, cD.memo)((function(DD) {
      let {
        entry: ED,
        goToLine: aD
      } = DD;
      const {
        t: mD
      } = (0, MD.H)(), [kD, TD] = (0, cD.useState)(!1), vD = (0, bE.m)(ED.kind), {
        location: nD
      } = ED;
      return (0, JD.jsxs)("div", {
        className: wD()("ConsoleRow", {
          ConsoleRowError: vD,
          ConsoleRowNotice: "notice" === ED.kind,
          ConsoleRowResult: "result" === ED.kind
        }),
        children: [(0, JD.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== ED.callback && (0, JD.jsx)("span", {
            className: "ConsoleRowCallback",
            children: ED.callback
          }), (0, JD.jsx)("span", {
            className: "ConsoleRowText",
            children: vD ? (0, Ic.d)(ED.text, void 0, void 0 === ED.callback).text : ED.text
          }), ED.count > 1 && (0, JD.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": mD("codeEditorConsole:repeats", {
              count: ED.count
            }),
            children: ["\xd7", ED.count]
          }), nD && (0, JD.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": ED.codeBlock ? mD("codeEditorConsole:goToBlockLine", {
              line: nD.line
            }) : mD("codeEditorConsole:goToLine", {
              path: nD.path,
              line: nD.line
            }),
            onClick: () => {
              aD(nD)
            },
            children: ED.codeBlock ? mD("codeEditorConsole:blockLine", {
              line: nD.line
            }) : `${nD.path}:${nD.line}`
          }), vD && (0, JD.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": kD,
            onClick: () => {
              TD(!kD)
            },
            children: mD(kD ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), kD && (0, JD.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: ED.text
        })]
      })
    }));

    function jc(DD) {
      var ED;
      let {
        state: aD,
        filter: mD,
        codeBlock: kD,
        goToLine: TD
      } = DD;
      const {
        t: vD
      } = (0, MD.H)(), nD = (0, cD.useRef)(null), sD = (0, cD.useRef)(!0), ID = (0, cD.useRef)(0);
      (0, cD.useLayoutEffect)((() => {
        const DD = nD.current;
        sD.current && (DD.scrollTop = DD.scrollHeight)
      }), [aD.entries, aD.runs, mD]), (0, cD.useEffect)((() => {
        const DD = nD.current,
          ED = new ResizeObserver((() => {
            sD.current && (DD.scrollTop = DD.scrollHeight)
          }));
        return ED.observe(DD), () => {
          ED.disconnect()
        }
      }), []);
      const uD = new Map;
      for (const cD of aD.entries) {
        if (!(0, uc.b)(cD, mD)) continue;
        const DD = uD.get(cD.runId);
        DD ? DD.push(cD) : uD.set(cD.runId, [cD])
      }
      const yD = DD => (0, JD.jsx)(Fc, {
        entry: DD,
        goToLine: TD
      }, DD.id);
      return (0, JD.jsx)("div", {
        className: "ConsoleListView",
        children: (0, JD.jsxs)("div", {
          ref: nD,
          className: "ConsoleList",
          onScroll: DD => {
            const ED = DD.currentTarget,
              aD = ED.scrollTop < ID.current;
            ID.current = ED.scrollTop, sD.current = ED.scrollHeight - ED.scrollTop - ED.clientHeight < 8 || sD.current && !aD
          },
          children: [(null !== (ED = uD.get(0)) && void 0 !== ED ? ED : []).map(yD), aD.runs.map((DD => {
            var ED;
            return (0, JD.jsxs)(cD.Fragment, {
              children: [(0, JD.jsx)("div", {
                className: wD()("ConsoleRunDivider", {
                  ConsoleRunFailed: yc(DD)
                }),
                children: kD ? Sc(vD, DD) : Cc(vD, DD)
              }), (null !== (ED = uD.get(DD.id)) && void 0 !== ED ? ED : []).map(yD)]
            }, DD.id)
          }))]
        })
      })
    }

    function Vc(DD) {
      let {
        store: ED,
        codeBlock: aD,
        run: mD,
        goToLine: kD
      } = DD;
      const {
        t: TD
      } = (0, MD.H)(), vD = (0, sc.c)(ED), [nD, sD] = (0, cD.useState)("all"), ID = 0 === vD.entries.length && 0 === vD.runs.length;
      return (0, JD.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, JD.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, JD.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: TD("codeEditorConsole:title")
          }), mD && (0, JD.jsx)(Qa.d, {
            tooltipInner: TD(aD ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, JD.jsxs)(jD.m, {
              className: "CodeEditorConsoleButton",
              onClick: mD,
              children: [(0, JD.jsx)(QD.e, {
                name: "play"
              }), TD("codeEditorConsole:run")]
            })
          }), (0, JD.jsx)(Qa.d, {
            tooltipInner: TD("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, JD.jsx)(jD.h, {
              className: "CodeEditorConsoleButton",
              ariaLabel: TD("codeEditorConsole:clear"),
              onClick: () => {
                ED.clear()
              },
              children: (0, JD.jsx)(QD.e, {
                name: "trash-can"
              })
            })
          })]
        }), (0, JD.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, JD.jsx)(nc.c, {
            options: [{
              value: "all",
              label: TD("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: TD("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: TD("codeEditorConsole:filterLogs")
            }],
            value: nD,
            onChange: sD,
            ariaLabel: TD("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), ID && (0, JD.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: TD(mD ? aD ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !ID && (0, JD.jsx)(jc, {
          state: vD,
          filter: nD,
          codeBlock: aD,
          goToLine: kD
        })]
      })
    }
    var ec = aD(43360);

    function bc(DD) {
      let {
        store: ED,
        codeBlock: aD,
        run: mD,
        goToLine: kD
      } = DD;
      const [TD, vD] = (0, NE.u)(NE.g), nD = null !== ED && TD, sD = (0, cD.useCallback)((() => {
        vD(!0), UE("console")
      }), [vD]), ID = (0, cD.useCallback)((() => {
        vD(!1)
      }), [vD]), uD = (0, cD.useCallback)((() => {
        TD ? ID() : sD()
      }), [TD, ID, sD]);
      (0, cD.useEffect)((() => {
        if (null !== ED) return function(DD, ED, aD) {
          var cD, mD;
          if (!ED) {
            let DD = 0;
            return ec.g.subscribeErrors((ED => {
              let {
                mine: cD,
                runId: mD
              } = ED;
              cD && mD !== DD && !(0, HE.e)() && (DD = mD, aD())
            }))
          }
          let kD = null !== (cD = null === (mD = DD.getState().runs.at(-1)) || void 0 === mD ? void 0 : mD.id) && void 0 !== cD ? cD : 0;
          return DD.subscribe((() => {
            const ED = DD.getState().runs.at(-1);
            "failed" !== (null === ED || void 0 === ED ? void 0 : ED.verdict) || ED.id === kD || (0, HE.e)() || (kD = ED.id, aD())
          }))
        }(ED, aD, sD)
      }), [ED, aD, sD]);
      const yD = (0, cD.useCallback)((DD => {
        let {
          path: ED,
          line: aD,
          column: cD
        } = DD;
        kD(ED, aD, void 0 === cD ? void 0 : cD - 1)
      }), [kD]);
      return {
        shown: nD,
        toggle: uD,
        close: ID,
        render: () => ED && (0, JD.jsx)(Vc, {
          store: ED,
          codeBlock: aD,
          run: mD,
          goToLine: yD
        })
      }
    }
    var Wc = aD(3972),
      wc = aD(43025),
      Mc = aD(43381),
      Ac = aD(43369),
      Pc = aD(43374);

    function Nc(DD) {
      return DD.join(",")
    }
    const Gc = {
      entries: [],
      runs: [],
      activity: null
    };
    class tc {
      constructor() {
        this.state = Gc, this.nextRunId = 1, this.merger = new Ac.d, this.listeners = new Set, this.getState = () => this.state, this.subscribe = DD => (this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const DD = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((ED => ED === DD || (0, uc.d)(ED)))
          })
        }
      }
      startRun(DD) {
        this.merger.forgetRepeats();
        const ED = {
            id: this.nextRunId++,
            startedAt: DD,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          aD = [...this.state.runs, ED],
          cD = aD.length > 50 ? aD[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === cD ? aD : aD.slice(1),
          entries: null === cD ? this.state.entries : this.state.entries.filter((DD => DD.runId > cD))
        }), ED
      }
      settle(DD, ED) {
        const aD = this.state.runs.find((ED => {
          let {
            id: aD
          } = ED;
          return aD === DD
        }));
        aD && (0, uc.d)(aD) && this.setState({
          ...this.state,
          runs: this.state.runs.map((DD => DD === aD ? {
            ...DD,
            ...ED
          } : DD))
        })
      }
      addLine(DD, ED, aD) {
        var cD, mD, kD;
        const TD = null === (cD = ED.codeBlock) || void 0 === cD ? void 0 : cD.line,
          vD = void 0 === TD ? ED : {
            ...ED,
            location: {
              path: Mc.c,
              line: TD
            }
          },
          nD = null !== (mD = null === (kD = this.state.runs.at(-1)) || void 0 === kD ? void 0 : kD.id) && void 0 !== mD ? mD : 0,
          {
            entries: sD,
            runs: ID
          } = this.merger.add(this.state.entries, this.state.runs, vD, DD, nD, aD);
        this.setState({
          ...this.state,
          entries: sD,
          runs: ID
        })
      }
      setState(DD) {
        this.state = DD;
        for (const ED of this.listeners) ED()
      }
    }
    const Kc = new class {
      constructor(DD) {
        this.deps = DD, this.blocks = new Map, this.leaveArmed = !1, DD.source.subscribeChat((DD => {
          this.addLine(DD)
        })), DD.source.subscribeRuns((DD => {
          this.settleRun(DD)
        }))
      }
      forBlock(DD) {
        return this.blockAt(DD)
      }
      startRun(DD) {
        const ED = this.blockAt(DD),
          aD = ED.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          ED.settle(aD.id, {
            verdict: "notRun"
          })
        }), ec.e), aD.id
      }
      blockAt(DD) {
        this.armLeave();
        const ED = Nc(DD);
        let aD = this.blocks.get(ED);
        return aD || (aD = new tc, this.blocks.set(ED, aD)), aD
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(DD) {
        var ED;
        null === (ED = this.blocks.get(Nc(DD.pos))) || void 0 === ED || ED.settle(DD.runId, {
          verdict: DD.verdict,
          ..."notRun" === DD.verdict && null !== DD.reason ? {
            reason: DD.reason
          } : {}
        })
      }
      addLine(DD) {
        let {
          content: ED,
          worldCodeOutput: aD
        } = DD;
        var cD;
        null !== aD && void 0 !== aD && aD.codeBlock && (null === (cD = this.blocks.get(Nc(aD.codeBlock.pos))) || void 0 === cD || cD.addLine((0, Wc.e)(ED), aD, this.deps.now()))
      }
    }({
      source: new Pc.e,
      onNextLeave: wc.c,
      now: Date.now,
      setTimeout: (DD, ED) => {
        window.setTimeout(DD, ED)
      }
    });

    function Hc(DD) {
      let {
        Py: ED,
        setWorld: aD,
        toggleWorld: cD,
        aiShown: mD,
        closeAi: kD
      } = DD;
      const {
        t: TD
      } = (0, MD.H)(), vD = mD ? "ai" : "hidden" !== ED ? "world" : "code", nD = [{
        value: "code",
        label: TD("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: TD("codeEditorWorld:title")
      }];
      mD && nD.push({
        value: "ai",
        label: TD("codeEditorWorld:aiPane")
      });
      return (0, JD.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, JD.jsx)(nc.c, {
          options: nD,
          value: vD,
          onChange: DD => {
            "world" !== DD ? (mD && kD(), aD("hidden")) : "hidden" === ED ? cD() : kD()
          },
          ariaLabel: TD("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var Qc = aD(1606),
      rc = aD(3074);

    function qc(DD) {
      let {
        forceOpen: ED,
        children: aD
      } = DD;
      const {
        t: mD
      } = (0, MD.H)(), [kD, TD] = (0, cD.useState)(!1), vD = kD || ED, nD = (0, cD.useRef)(null), sD = (0, cD.useRef)(null), ID = (0, cD.useCallback)((() => {
        TD(!1)
      }), []);
      return (0, rc.e)(nD, ID), Va(kD, ID), (0, Qc.v)("popup", sD, ID, vD), (0, JD.jsxs)("div", {
        ref: nD,
        className: "CodeEditorWindowsMenu",
        children: [(0, JD.jsx)(Qa.d, {
          tooltipInner: mD("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: vD,
          children: (0, JD.jsxs)(jD.G, {
            className: "CodeEditorButton",
            ariaExpanded: vD,
            onClick: () => {
              TD(!kD)
            },
            children: [mD("codeEditorPanels:windows"), (0, JD.jsx)(QD.e, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), vD && (0, JD.jsx)(SD.c, {
          level: 3,
          surface: "raised",
          ref: sD,
          className: "CodeEditorWindowsList",
          children: aD
        })]
      })
    }
    const Bc = (0, cD.forwardRef)((function(DD, ED) {
      let {
        id: aD,
        shown: cD,
        toggle: mD,
        className: kD
      } = DD;
      const {
        t: TD
      } = (0, MD.H)();
      return (0, JD.jsxs)("label", {
        ref: ED,
        className: wD()("CodeEditorWindowEntry", kD),
        "data-pad-focusable": !0,
        children: [(0, JD.jsx)(QD.e, {
          name: qE[aD]
        }), (0, JD.jsx)("span", {
          className: "CodeEditorWindowName",
          children: TD(rE[aD])
        }), (0, JD.jsx)(ME.d, {
          checked: cD,
          onChange: mD
        })]
      })
    }));
    var Jc = aD(7280),
      Rc = aD(7205),
      Xc = aD(1407),
      oc = aD(1415),
      Lc = aD(39851),
      xc = aD(39844);
    const ic = {
        request: Oa.b,
        wanted: () => (0, oc.d)(Xc.f.stack())
      },
      zc = {
        request: Oa.d,
        wanted: () => null !== Xc.f.topDialog()
      };
    var fc = aD(1991);

    function lc() {
      return (0, fc.p)({
        byPlayer: !0
      }), !0
    }

    function hc(DD, ED) {
      const aD = (0, cD.useRef)(ED);
      aD.current = ED, (0, cD.useEffect)((() => {
        if (!DD) return;
        const ED = DD => {
          (0, ja.h)(DD.target) && !(0, ja.b)(DD) && (0, eD.y)(DD.code) && (DD.stopPropagation(), DD.preventDefault(), function(DD) {
            const ED = aD => {
              aD.code === DD && ("keyup" === aD.type ? (window.removeEventListener("keydown", ED, !0), window.removeEventListener("keyup", ED, !0)) : aD.repeat && aD.stopPropagation())
            };
            window.addEventListener("keydown", ED, !0), window.addEventListener("keyup", ED, !0)
          }(DD.code), aD.current())
        };
        window.addEventListener("keydown", ED, !0);
        const cD = (0, Fa.c)(lc);
        return () => {
          window.removeEventListener("keydown", ED, !0), cD()
        }
      }), [DD])
    }
    var Yc = aD(43389),
      Uc = aD(2040),
      pc = aD(4955);
    const gc = (0, cD.lazy)((() => Promise.all([aD.e(369), aD.e(366), aD.e(368), aD.e(365), aD.e(121), aD.e(367), aD.e(142), aD.e(170), aD.e(364)]).then((() => aD(55505))))),
      Zc = (0, cD.lazy)((() => Promise.all([aD.e(116), aD.e(118), aD.e(119), aD.e(117), aD.e(371)]).then((() => aD(55662))))),
      Oc = (0, cD.lazy)((() => Promise.all([aD.e(369), aD.e(368), aD.e(121), aD.e(118), aD.e(119), aD.e(117), aD.e(367), aD.e(142), aD.e(130)]).then((() => aD(55666)))));

    function dc(DD) {
      return vD.gameBridge.query("worldCodeAiChunk", DD)
    }

    function Dm() {
      return vD.gameBridge.query("worldCodeAiGameState", null)
    }

    function Em(DD) {
      const {
        gsUrl: ED,
        gameNameWithVariation: aD,
        lobbyName: cD
      } = nE();
      return (0, yD.postJsonWithMetricsCookiesAndJsonResponse)(`${ED}/code/get-lobby-code`, uD.Nb["get-lobby-code"].toBuffer({
        gameNameWithVariation: aD,
        lobbyName: cD,
        path: DD
      }), {
        retries: 1
      })
    }

    function am(DD) {
      void 0 !== DD && (0, Uc.reportAnalyticsClick)({
        id: "code_editor.open",
        value: DD
      })
    }
    let cm = !1;
    const mm = [],
      km = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      Tm = (0, cD.memo)((function(DD) {
        var ED, aD, WD, BD;
        let {
          show: LD,
          onOpen: iD,
          onClose: zD,
          isLobbyCode: hD
        } = DD;
        const YD = (0, cD.useRef)(""),
          [UD, pD] = (0, cD.useState)(null),
          gD = (0, cD.useRef)(hD),
          [DE, EE] = (0, cD.useState)({
            message: null,
            type: null
          }),
          [aE, cE] = (0, cD.useState)(""),
          mE = DE.message ? DE : {
            message: aE,
            type: "warning"
          },
          [kE, vE] = (0, cD.useState)(!0),
          [IE, uE] = (0, NE.u)(NE.n),
          [yE, SE] = (0, NE.u)(NE.d),
          [CE, bE] = (0, cD.useState)(!1),
          [WE, wE] = (0, cD.useState)(!1),
          ME = (0, cD.useRef)(null),
          AE = (0, cD.useRef)(!1);
        (0, cD.useEffect)((() => {
          var DD;
          WE && AE.current && (AE.current = !1, null === (DD = ME.current) || void 0 === DD || DD.focus())
        }), [WE]);
        const PE = (0, Jc.c)(),
          GE = (0, cD.useRef)(null),
          tE = (0, cD.useRef)(null);
        (0, cD.useEffect)((() => {
          LD && (GE.current = null)
        }), [LD]);
        const {
          worldPanelHud: KE
        } = (0, Ya.n)(["worldPanelHud"]), rE = (0, Xc.n)(oc.u), qE = (0, Xc.n)(oc.c), BE = (0, Xc.n)(oc.f), JE = (0, Xc.n)(pc.p), RE = (0, Xc.n)(pc.m), XE = DD => {
          !LD || "report" === DD && hD || (hD || (GE.current = DD), Sa.current = !0)
        };
        (0, TD.e)("OpenReportMenu", (() => {
          XE("report")
        })), (0, TD.e)("OpenStoreFromCodeEditor", (() => {
          XE("store")
        })), (0, cD.useEffect)((() => {
          const DD = GE.current;
          null === DD || "report" === DD && ("makeReport" === rE || "makeDiscordReport" === rE) || "store" === DD && qE || (GE.current = null, BE ? kD.l.Ou("EditCodeBlock", {
            pos: UD,
            canChangePos: gD.current
          }) : (0, qa.B)())
        }), [rE, qE, BE, UD]);
        const oE = (0, cD.useRef)(!1);
        (0, cD.useEffect)((() => {
          hD && (JE ? LD ? oE.current && (oE.current = !1, tE.current = ac.current, kD.l.Ou("EditLobbyCode", {
            pos: UD
          })) : oE.current = !0 : oE.current && (oE.current = !1, (0, qa.B)()))
        }), [JE, LD, hD, UD]), (0, cD.useEffect)((() => {
          if (LD) return () => {
            tE.current = null
          }
        }), [LD]);
        const [LE, xE] = function() {
          const [DD, ED] = (0, cD.useState)(cm);
          return (0, TD.e)("CodeEditorAiHelperShown", (DD => {
            ED(DD)
          })), [DD, (0, cD.useCallback)((DD => {
            cm = DD, kD.l.Ou("CodeEditorAiHelperShown", DD)
          }), [])]
        }(), [iE, zE] = (0, cD.useState)(null), [fE, lE] = (0, cD.useState)([]), [hE, YE] = (0, cD.useState)(0), [pE, gE] = (0, cD.useState)(0), [ZE, OE] = (0, cD.useState)(""), dE = (0, cD.useRef)(null), [Da, Ea] = (0, cD.useState)(hD ? Yc.d : null), aa = hD || null !== UD, ca = (0, FD.l)("canEditCode"), ma = (0, FD.l)("canUseDevCreativeItems"), ka = (0, ra.m)("welcome"), Ta = (0, ra.m)("docsOverview"), va = Ta ? "docsOverview" : "welcome", na = null !== Ta && void 0 !== Ta ? Ta : ka, sa = !!ca && ("docsButton" === na || "hideDocsButton" === na), Ia = (0, ra.m)("aiHelperOverview"), ua = Ia ? "aiHelperOverview" : "welcome", ya = null !== Ia && void 0 !== Ia ? Ia : ka, Sa = (0, cD.useRef)(!1), Ca = (0, cD.useRef)(!1), ja = (0, cD.useRef)(null), [Va, ea] = (0, cD.useState)(""), [ba, Wa] = (0, cD.useState)(!1), [wa, Pa] = (0, cD.useState)(null), Na = (0, ID.j)("connectedGame"), Ga = hD && ca && "classic" === Na.gameNameWithVariation && !(0, AD.y)(Na.lobbyName), [ta, Ka] = (0, cD.useState)(null), [Ja, Ra] = (0, cD.useState)({
          [PD.g]: ""
        }), [Xa, oa] = (0, cD.useState)(void 0), xa = `${Na.gameNameWithVariation}/${Na.lobbyName}`;
        (0, cD.useEffect)((() => {
          oa(void 0)
        }), [xa]);
        const [ia, za] = (0, cD.useState)({
          assets: {},
          revision: 0
        }), fa = (0, cD.useRef)(ia), la = (0, cD.useCallback)((DD => {
          var ED;
          DD.revision < fa.current.revision || (fa.current = DD, za(DD), cE(DD.startupError ? `Schematics could not load: ${DD.startupError}` : ""), null === (ED = Fc.current) || void 0 === ED || ED.onLobbyFilesChanged({
            ...nc.current,
            ...(0, xD.i)(DD.assets)
          }))
        }), []), [Ua, pa] = (0, cD.useState)(PD.g), [ga, Za] = (0, cD.useState)(null), [Oa, da] = (0, cD.useState)(null), Dc = (0, cD.useRef)(!1), Ec = (0, cD.useRef)(null), ac = (0, cD.useRef)(Ua);
        ac.current = Ua;
        const cc = (0, cD.useRef)(ga);
        cc.current = ga;
        const mc = ga ? null : wa,
          kc = mc && !mc.engineLocked ? mc.worldCodeEngine : null,
          Tc = (0, cD.useRef)(Oa);
        Tc.current = Oa;
        const nc = (0, cD.useRef)(Ja);
        nc.current = Ja;
        const sc = (0, cD.useRef)(null),
          Ic = (0, cD.useRef)(null),
          [uc, yc] = (0, cD.useState)(!1),
          Sc = (0, OD.s)(),
          Cc = (0, cD.useRef)([]),
          Fc = (0, cD.useRef)(null),
          jc = (0, cD.useRef)(null),
          Vc = (0, cD.useRef)(null);

        function Wc(DD) {
          EE(DD), clearTimeout(ja.current), ja.current = setTimeout((() => {
            EE({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const wc = (0, cD.useCallback)((function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Dc.current && Ec.current && (vD.gameBridge.send("sendCodeCollab", {
              ST: ND.e.Leave,
              CT: (0, ND.x)(Ec.current),
              Pu: !!DD || null
            }), Dc.current = !1, Ec.current = null), Ka(null)
          }), []),
          Ac = (0, cD.useCallback)((DD => {
            const ED = {
              kind: "lobby",
              path: DD
            };
            Ec.current = ED, pa(DD), YD.current = "", vD.gameBridge.send("sendCodeCollab", {
              ST: ND.e.Join,
              CT: (0, ND.x)(ED)
            }), Dc.current = !0
          }), []),
          Pc = (0, cD.useCallback)((DD => {
            var ED;
            const aD = null === (ED = jc.current) || void 0 === ED ? void 0 : ED.collabState;
            return aD && "lobby" === aD.docKey.kind && aD.docKey.path === DD && ac.current === DD ? Promise.resolve({
              doc: aD.doc,
              version: aD.version,
              clientID: aD.clientID,
              docKey: aD.docKey,
              httpConfig: aD.httpConfig
            }) : new Promise(((ED, aD) => {
              const cD = setTimeout((() => {
                  Cc.current = Cc.current.filter((DD => DD !== mD)), aD(new Error(`Timed out joining ${DD}`))
                }), 15e3),
                mD = aD => {
                  "lobby" === aD.docKey.kind && aD.docKey.path === DD && (clearTimeout(cD), Cc.current = Cc.current.filter((DD => DD !== mD)), ED(aD))
                };
              Cc.current.push(mD), ac.current !== DD ? (wc(!0), Ac(DD)) : Dc.current || Ac(DD)
            }))
          }), [Ac, wc]),
          Nc = (0, cD.useCallback)((async function(DD, ED) {
            let aD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const cD = Date.now();
            let mD = DD in nc.current;
            for (; mD !== ED;) {
              if (Date.now() - cD > aD) throw new Error(`Timed out waiting for lobby path ${DD} present=${ED}`);
              await (0, dD.S)(50), mD = DD in nc.current
            }
          }), []),
          Gc = (0, cD.useCallback)((DD => {
            const ED = nc.current,
              aD = PD.g in ED && PD.j in ED;
            if (!(0, GD.g)(DD) || aD) {
              if (ac.current === DD) {
                var cD;
                const mD = aD && (0, GD.g)(DD) ? DD === PD.g ? PD.j : PD.g : null !== (cD = (0, GD.c)(ED)) && void 0 !== cD ? cD : PD.g;
                Ic.current = {
                  fromPath: DD,
                  toPath: mD
                }, pa(mD)
              }
              vD.gameBridge.send("sendCodeCollab", {
                ST: ND.e.DeleteFile,
                CT: (0, ND.x)({
                  kind: "lobby",
                  path: ac.current
                }),
                Gu: DD
              })
            }
          }), []),
          tc = (0, cD.useCallback)((DD => {
            tE.current = null, Za(null), da(null), !hD || DD === ac.current && Dc.current || (wc(!0), Ac(DD))
          }), [hD, wc, Ac]),
          Qc = (0, cD.useCallback)(((DD, ED) => {
            const aD = oD.e[DD],
              cD = aD && ED in aD.files ? ED : "index.ts";
            if (DD !== cc.current || cD !== Tc.current) {
              var mD;
              if (DD !== cc.current) null === (mD = Fc.current) || void 0 === mD || mD.stopContinuousSync(), wc(!0);
              Za(DD), da(cD)
            }
          }), [wc]),
          rc = (0, cD.useCallback)((DD => {
            var ED;
            const aD = ac.current,
              cD = nc.current[aD],
              mD = Dc.current && !cc.current && aD in DD && void 0 !== cD ? {
                ...DD,
                [aD]: cD
              } : DD;
            Ra(mD);
            const kD = sc.current;
            if (kD && kD in DD) sc.current = null, kD !== ac.current && tc(kD);
            else if (!(ac.current in DD) && Dc.current && !cc.current) {
              var TD;
              tc(null !== (TD = (0, GD.c)(DD)) && void 0 !== TD ? TD : PD.g)
            }
            null === (ED = Fc.current) || void 0 === ED || ED.onLobbyFilesChanged({
              ...mD,
              ...(0, xD.i)(fa.current.assets)
            })
          }), [tc]),
          fc = (0, cD.useCallback)((() => Em(ac.current).then((async DD => {
            if (!Dc.current || !DD.files) return null;
            rc(DD.files);
            const ED = await sE({
              action: "state"
            });
            return la(ED), {
              ...DD.files,
              ...(0, xD.i)(ED.assets)
            }
          })).catch((DD => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", DD), Wc({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [rc, la]),
          Uc = () => {
            zD()
          },
          Tm = LD && RE;
        hc(Tm, Uc), (0, cD.useEffect)((() => {
          if (cE(""), !LD || !hD) return;
          let DD = !1;
          return fa.current = {
            assets: {},
            revision: 0
          }, za(fa.current), sE({
            action: "state"
          }).then((ED => {
            DD || la(ED)
          })).catch((ED => {
            console.error("Could not load project schematics", ED), DD || cE("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            DD = !0
          }
        }), [LD, hD, la]);
        const nm = (0, cD.useCallback)((function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Ec.current && ("lobby" === Ec.current.kind && ec.g.startRun(), vD.gameBridge.send("sendCodeCollab", {
              ST: ND.e.Submit,
              CT: (0, ND.x)(Ec.current),
              ...DD ? {
                eT: "keepOpen"
              } : {}
            }))
          }), []),
          sm = function() {
            let DD = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === ka && ((0, qa.f)("exportButton"), Sa.current = !0), (0, nD.k)(DD), Ca.current = !0, Uc()
          },
          Im = (0, cD.useCallback)((() => {
            if (!Ec.current || "lobby" !== Ec.current.kind) return;
            const DD = Va.trim();
            (0, tD.s)(DD) ? (vD.gameBridge.send("sendCodeCollab", {
              ST: ND.e.ReloadAsVariation,
              CT: (0, ND.x)(Ec.current),
              eT: DD
            }), Wa(!1)) : Wc({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [Va]),
          um = (0, cD.useCallback)((DD => {
            vD.gameBridge.send("sendCodeCollab", {
              ST: ND.e.SetEngine,
              CT: (0, ND.x)({
                kind: "lobby",
                path: ac.current
              }),
              eT: DD
            })
          }), []),
          ym = (0, cD.useCallback)((DD => {
            if (!cc.current && ca && (gD.current || hD)) {
              if (hD) {
                var ED;
                const aD = (0, GD.m)(nc.current, ac.current),
                  cD = (0, KD.n)(DD, aD);
                return YD.current = cD, Ra((DD => ({
                  ...DD,
                  [ac.current]: cD
                }))), void(null === (ED = Fc.current) || void 0 === ED || ED.onDocTextChanged(ac.current, cD))
              }
              YD.current = DD, OE(DD)
            }
          }), [ca, hD]);
        (0, TD.e)("EditLobbyCode", (DD => {
          var ED;
          let {
            pos: aD,
            source: cD
          } = DD;
          VD.featureFlags.canSeePlayerWrittenText && hD && (wc(), pD(aD), YD.current = "", Ra({
            [PD.g]: ""
          }), Pa(null), pa(PD.g), Za(null), da(null), sc.current = null, Ic.current = null, null === (ED = Fc.current) || void 0 === ED || ED.stopContinuousSync(), (0, pc.p)(Xc.f.stack()) || iD(), am(cD), Ac(PD.g))
        })), (0, TD.e)("EditCodeBlock", (DD => {
          let {
            pos: ED,
            canChangePos: aD,
            source: cD
          } = DD;
          if (VD.featureFlags.canSeePlayerWrittenText && !hD)
            if (wc(), null !== ED && (ED = [...ED]), pD(ED), gD.current = aD, null !== ED) {
              var mD;
              YD.current = "", OE(""), iD(), "codeEditor" === (null === (mD = Xc.f.topDialog()) || void 0 === mD ? void 0 : mD.menu) && am(cD);
              const DD = {
                  kind: "codeBlock",
                  pos: ED
                },
                kD = (0, ND.x)(DD);
              dE.current !== kD && (dE.current = kD, lE([]), gE(hE)), Ea((0, Yc.b)(kD, [ED[0], ED[1], ED[2]], !!aD)), Ec.current = DD, vD.gameBridge.send("sendCodeCollab", {
                ST: ND.e.Join,
                CT: (0, ND.x)(DD)
              }), Dc.current = !0
            } else LD && zD()
        })), (0, TD.e)("codeCollabRejoin", (DD => {
          const ED = Ec.current ? (0, ND.x)(Ec.current) : null;
          ED && DD.docKey === ED && (YD.current = DD.doc, hD || OE(DD.doc), Ka((ED => ED ? {
            ...ED,
            doc: DD.doc,
            version: DD.version,
            clientID: (0, XD.e)()
          } : ED)))
        })), (0, TD.e)("codeCollab", (DD => {
          var ED;
          const aD = Ec.current ? (0, ND.x)(Ec.current) : null;
          if (DD.type === ND.i.LobbyFilesChanged && hD) {
            if ("string" !== typeof DD.files) return void fc();
            try {
              rc(JSON.parse(DD.files))
            } catch (nD) {
              console.error("[CodeCollab] Failed to parse lobby files", nD), fc()
            }
            return
          }
          if (DD.type === ND.i.EngineSettings && hD) return void Pa(jE(DD.engineSettings));
          const cD = DD.type === ND.i.Joined ? (0, ND.m)(DD.docKey) : null,
            mD = hD && "lobby" === (null === (ED = Ec.current) || void 0 === ED ? void 0 : ED.kind) && (0, GD.g)(Ec.current.path) && "lobby" === (null === cD || void 0 === cD ? void 0 : cD.kind) && (0, GD.g)(cD.path);
          if (!aD || DD.docKey === aD || mD)
            if (DD.type !== ND.i.ForceClose) {
              if (LD)
                if (DD.type === ND.i.Joined) {
                  var TD;
                  const sD = JSON.parse(DD.peers),
                    ID = DD.existingCursors ? JSON.parse(DD.existingCursors) : [],
                    SD = (0, XD.e)(),
                    CD = nE(),
                    {
                      gsUrl: FD,
                      gameNameWithVariation: jD,
                      lobbyName: VD
                    } = CD,
                    eD = null !== (TD = (0, ND.m)(DD.docKey)) && void 0 !== TD ? TD : Ec.current;
                  eD && (Ec.current = eD, "lobby" === eD.kind && (pa(eD.path), ac.current = eD.path));
                  const bD = eD || (hD ? {
                    kind: "lobby",
                    path: ac.current
                  } : {
                    kind: "codeBlock",
                    pos: UD
                  });

                  function WD(ED) {
                    var aD, cD;
                    if (ED.schematicId && oa(ED.schematicId), !Dc.current) return;
                    const mD = null !== (aD = ED.code) && void 0 !== aD ? aD : "",
                      kD = null !== (cD = ED.collabVersion) && void 0 !== cD ? cD : 0;
                    YD.current = mD, hD || OE(mD), hD && ED.files ? Ra(ED.files) : hD && Ra((DD => ({
                      ...DD,
                      [ac.current]: mD
                    })));
                    const TD = {
                      doc: mD,
                      version: kD,
                      clientID: SD,
                      docKey: bD,
                      peers: sD,
                      editorCount: DD.editorCount,
                      existingCursors: ID,
                      httpConfig: CD
                    };
                    if (Ka(TD), "lobby" === bD.kind) {
                      var vD;
                      const DD = {
                        doc: mD,
                        version: kD,
                        clientID: SD,
                        docKey: bD,
                        httpConfig: CD
                      };
                      for (const ED of [...Cc.current]) ED(DD);
                      null === (vD = Fc.current) || void 0 === vD || vD.startWhenReady()
                    }
                    ED.canSeeCode ? (clearTimeout(ja.current), EE({
                      message: null,
                      type: null
                    })) : function(DD) {
                      clearTimeout(ja.current), EE(DD)
                    }(km);
                    const nD = tE.current;
                    tE.current = null, hD && nD && ED.files && nD in ED.files && nD !== ac.current && tc(nD)
                  }
                  hD ? Em(ac.current).then(WD).catch((DD => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", DD), wc()
                  })) : (0, yD.postJsonWithMetricsCookiesAndJsonResponse)(`${FD}/code/get-code-block`, uD.Nb["get-code-block"].toBuffer({
                    gameNameWithVariation: jD,
                    lobbyName: VD,
                    pos: UD
                  }), {
                    retries: 1
                  }).then(WD).catch((DD => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", DD), wc()
                  }))
                } else if (DD.type === ND.i.Presence) {
                if (!aD) return;
                const wD = JSON.parse(DD.peers);
                Ka((ED => ED ? {
                  ...ED,
                  peers: wD,
                  editorCount: DD.editorCount
                } : ED))
              }
            } else {
              var vD;
              if (!aD) return;
              LD && hD && "keptOpen" === DD.updates && kD.l.Ou("CodeEditorKeepEdits");
              const MD = Ec.current;
              Dc.current = !1, Ec.current = null, Ka(null);
              if (!hD || "close" === DD.updates) return (0, Rc.g)(), void(LD && zD());
              if (!LD) return;
              const AD = nc.current,
                tD = Ic.current;
              Ic.current = null;
              const KD = "lobby" === (null === MD || void 0 === MD ? void 0 : MD.kind) && MD.path === (null === tD || void 0 === tD ? void 0 : tD.fromPath),
                HD = tD && (KD || tD.toPath in AD || (0, GD.g)(tD.toPath)) ? tD.toPath : ac.current in AD ? ac.current : null !== (vD = (0, GD.c)(AD)) && void 0 !== vD ? vD : PD.g;
              Ac(HD)
            }
        })), (0, TD.e)("WorldLinkedSchematic", (DD => {
          oa(DD)
        })), (0, TD.e)("refetchCode", (() => {
          VD.featureFlags.canSeePlayerWrittenText && LD && Dc.current && (ca || (wc(), hD ? kD.l.Ou("EditLobbyCode", {
            pos: UD
          }) : kD.l.Ou("EditCodeBlock", {
            pos: UD,
            canChangePos: gD.current
          })))
        }));
        const Sm = (0, cD.useCallback)((() => {
            LD && (bE(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [LD]),
          Cm = (0, cD.useCallback)((() => {
            bE(!1)
          }), []);
        (0, cD.useEffect)((() => {
          LD && ca && ("docsButton" === na && CE ? (0, qa.f)("docsButton") : na && qa.i.includes(na) && !CE && (bE(!0), xE(!1)))
        }), [LD, ca, na, CE, xE]);
        const Fm = (0, cD.useCallback)((() => {
          xE(!1)
        }), [xE]);
        (0, cD.useEffect)((() => {
          LD && ca && aa && ("aiHelperButton" === ya && LE ? (0, qa.f)("aiHelperButton") : ya && qa.d.includes(ya) && !LE && (xE(!0), bE(!1)))
        }), [LD, ca, aa, ya, LE, xE]), (0, cD.useEffect)((() => {
          if (!Tm || !ca) return;
          const DD = hD ? "worldCode" : "codeBlock";
          return (0, qa.E)(DD, !0), () => {
            (0, qa.E)(DD, !1)
          }
        }), [Tm, ca, hD]), (0, cD.useEffect)((() => {
          if (LD) return () => {
            Sa.current ? Sa.current = !1 : (0, qa.B)()
          }
        }), [LD]), (0, cD.useEffect)((() => {
          (0, qa.I)("exportButton", !!ma)
        }), [ma]);
        const {
          t: jm
        } = (0, MD.H)(), Vm = !LE && hE > pE, em = Vm ? jD.R : jD.G, bm = (0, cD.useCallback)(((DD, ED, aD) => {
          kD.l.Ou("CodeEditorGoToLine", {
            path: DD,
            line: ED,
            column: aD
          }), hD && tc(DD)
        }), [hD, tc]), Wm = (0, cD.useMemo)((() => hD ? ec.g : UD && Kc.forBlock(UD)), [hD, UD]), wm = (0, cD.useCallback)((() => {
          const DD = Ec.current;
          "codeBlock" === (null === DD || void 0 === DD ? void 0 : DD.kind) ? kD.l.Ou("codeCollabRun", {
            docKey: (0, ND.x)(DD),
            runId: Kc.startRun(DD.pos)
          }): nm(!0)
        }), [nm]), Mm = !!ca && (hD || !!gD.current), Am = bc({
          store: Wm,
          codeBlock: !hD,
          run: Mm ? wm : null,
          goToLine: bm
        }), Pm = (0, cD.useCallback)((DD => {
          Vc.current = DD
        }), []), Nm = function(DD, ED) {
          const [aD, mD] = (0, cD.useState)(null);
          return (0, cD.useEffect)((() => {
            if (!ED) return void mD(null);
            let aD = !1;
            return ZD(DD).then((DD => {
              aD || mD(DD)
            }), (DD => {
              console.error("[CodeEditor] could not collect the imported plugins", DD), aD || mD(null)
            })), () => {
              aD = !0
            }
          }), [DD, ED]), aD
        }(Ja, LD);
        (0, cD.useEffect)((() => {
          Nm && ga && !Nm.includes(ga) && (Za(null), da(null), hD && !Dc.current && Ac(ac.current))
        }), [ga, Nm, hD, Ac]), jc.current = {
          collabState: ta,
          ensureJoinedPath: Pc,
          waitForLobbyPath: Nc,
          pullLobbyFiles: fc,
          t: jm,
          canEditCode: !!ca
        }, Fc.current || (Fc.current = new TE({
          getLobbyFiles: () => ({
            ...nc.current,
            ...(0, xD.i)(fa.current.assets)
          }),
          deleteSchematic: async DD => {
            const ED = await sE({
              action: "remove",
              path: DD,
              expectedRevision: fa.current.revision
            });
            la(ED)
          },
          getActivePath: () => ac.current,
          getCollabSnapshot: () => {
            var DD;
            if (cc.current) return null;
            const ED = null === (DD = jc.current) || void 0 === DD ? void 0 : DD.collabState;
            return ED ? {
              doc: ED.doc,
              version: ED.version,
              clientID: ED.clientID,
              docKey: ED.docKey,
              httpConfig: ED.httpConfig
            } : null
          },
          replaceActiveDoc: (DD, ED) => {
            var aD, cD;
            return null !== (aD = null === (cD = Vc.current) || void 0 === cD ? void 0 : cD.call(Vc, DD, ED)) && void 0 !== aD && aD
          },
          ensureJoined: DD => jc.current.ensureJoinedPath(DD),
          createFile: (DD, ED) => {
            !1 !== (null === ED || void 0 === ED ? void 0 : ED.focus) && (sc.current = DD), vD.gameBridge.send("sendCodeCollab", {
              ST: ND.e.CreateFile,
              CT: (0, ND.x)({
                kind: "lobby",
                path: ac.current
              }),
              Gu: DD
            })
          },
          renameFile: (DD, ED) => {
            const aD = (0, ND.x)({
              kind: "lobby",
              path: ac.current
            });
            ac.current === DD && (Ic.current = {
              fromPath: DD,
              toPath: ED
            }, pa(ED)), vD.gameBridge.send("sendCodeCollab", {
              ST: ND.e.RenameFile,
              CT: aD,
              Gu: DD,
              tu: ED
            })
          },
          deleteFile: DD => {
            Gc(DD)
          },
          waitForLobbyPath: (DD, ED, aD) => jc.current.waitForLobbyPath(DD, ED, aD),
          pullLobbyFiles: () => jc.current.pullLobbyFiles(),
          setMessage: (DD, ED) => {
            Wc({
              message: DD,
              type: ED
            })
          },
          onUnlinked: () => {
            yc(!1)
          },
          t: DD => jc.current.t(DD),
          canEditCode: () => jc.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: DD,
              lobbyName: ED
            } = vD.gameBridge.latest("connectedGame");
            return (0, OD.g)(DD, ED)
          }
        }));
        const Gm = (0, cD.useCallback)((async DD => {
            const ED = Fc.current;
            if (!ED) return !1;
            try {
              return await ED.writeLobbyFiles(DD)
            } catch (aD) {
              return console.error("World Code AI: couldn't write the change", aD), !1
            }
          }), []),
          tm = (0, cD.useCallback)((async DD => {
            var ED, aD;
            const cD = null === (ED = DD.find((DD => DD.path === Mc.c))) || void 0 === ED ? void 0 : ED.text,
              mD = Ec.current;
            return void 0 !== cD && "codeBlock" === (null === mD || void 0 === mD ? void 0 : mD.kind) && (!(null === (aD = Vc.current) || void 0 === aD || !aD.call(Vc, (0, ND.x)(mD), cD)) && (YD.current = cD, OE(cD), !0))
          }), []),
          Km = (0, cD.useCallback)((async () => {
            try {
              var DD, ED;
              const aD = await Em(PD.g);
              return !1 === aD.canSeeCode ? null : null !== (DD = aD.files) && void 0 !== DD ? DD : {
                [PD.g]: null !== (ED = aD.code) && void 0 !== ED ? ED : ""
              }
            } catch (aD) {
              return console.error("World Code AI: couldn't read World Code for a code block", aD), null
            }
          }), []),
          Hm = (0, cD.useMemo)((() => ({
            [Mc.c]: ZE
          })), [ZE]),
          Qm = (0, cD.useCallback)(((DD, ED) => {
            kD.l.Ou("CodeEditorGoToLine", {
              path: Mc.c,
              line: ED
            })
          }), []);
        (0, cD.useEffect)((() => {
          LE && LD && gE(hE)
        }), [LE, LD, hE]);
        const rm = (0, cD.useCallback)((() => {
            var DD, ED;
            nm();
            const aD = (0, VD.isTouchscreen)() ? "open World Code again" : `press ${null!==(DD=null===(ED=eD.C.OpenCodeEditor)||void 0===ED?void 0:ED[0])&&void 0!==DD?DD:"F8"}`,
              cD = hD ? `\ud83e\udd16 Try out your change, then ${aD} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            kD.l.Ou("chat", {
              content: [{
                str: cD,
                style: {
                  color: HD.w.cyanUiText
                }
              }]
            })
          }), [nm, hD]),
          qm = (0, cD.useCallback)((DD => {
            const ED = UD,
              aD = gD.current;
            hD || !ED || vD.gameBridge.lookup("codeBlockClickable", ED) ? (0, Rc.i)(DD, {
              submit: () => {
                nm(), kD.l.Ou("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: HD.w.cyanUiText
                    }
                  }]
                }), !hD && ED && setTimeout((() => {
                  vD.gameBridge.send("clickCodeBlock", ED)
                }), 1e3)
              },
              reopen: () => {
                (0, Fa.t)() || (hD ? kD.l.Ou("EditLobbyCode", {
                  pos: ED
                }) : kD.l.Ou("EditCodeBlock", {
                  pos: ED,
                  canChangePos: aD
                }))
              }
            }) : rm()
          }), [nm, hD, UD, rm]),
          Bm = (0, cD.useCallback)((() => {
            xE(!1)
          }), [xE]),
          Jm = (0, cD.useRef)(Uc);
        Jm.current = Uc;
        const Rm = (0, cD.useCallback)((function(DD) {
            let ED = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            kD.l.Ou("WorldCodeAiDraft", {
              text: DD,
              send: ED
            }), kD.l.Ou("EditLobbyCode", {
              pos: UD
            })
          }), [UD]),
          Xm = (0, cD.useCallback)((DD => {
            DD.codeBlock && !hD && Jm.current(), DD.codeBlock ? kD.l.Ou("EditCodeBlock", {
              pos: [...DD.pos],
              canChangePos: DD.canChangePos
            }) : kD.l.Ou("EditLobbyCode", {
              pos: UD
            })
          }), [UD, hD]);
        (0, TD.e)("WorldCodeAiDraft", (DD => {
          hD && (zE(DD), xE(!0))
        }));
        const om = !!ca && !!na && qa.i.includes(na),
          Lm = !!ca && !!ya && qa.d.includes(ya);
        (0, cD.useEffect)((() => {
          LD && LE && aa && !om && bE(!1)
        }), [LD, LE, aa, om]);
        const xm = (0, cD.useCallback)((() => {
            xE(!1), bE(!1)
          }), [xE]),
          {
            Py: im,
            setWorld: zm,
            toggleWorld: fm
          } = function(DD) {
            let {
              showAi: ED,
              showDocs: aD,
              showChat: mD,
              showConsole: kD,
              hideOtherRightPanels: TD
            } = DD;
            const [vD, nD] = (0, cD.useState)("hidden"), sD = (0, cD.useRef)(null), ID = (0, cD.useCallback)((() => {
              sD.current = null, nD((DD => "hidden" === DD ? DD : (0, HE.e)() ? "hidden" : "shown"))
            }), []);
            (0, cD.useEffect)((() => {
              (ED || aD) && ID()
            }), [ED, aD, ID]), (0, cD.useEffect)((() => {
              mD && ID()
            }), [mD, ID]), (0, cD.useEffect)((() => {
              kD && ID()
            }), [kD, ID]);
            const uD = "hidden" !== vD && (0, HE.e)();
            (0, cD.useLayoutEffect)((() => {
              if (uD) {
                const DD = document.activeElement;
                DD instanceof HTMLElement && DD.closest(".cm-content") && (sD.current = DD, DD.blur())
              } else {
                var DD;
                null === (DD = sD.current) || void 0 === DD || DD.focus(), sD.current = null
              }
            }), [uD]);
            const yD = (0, cD.useCallback)((() => {
              "hidden" === vD ? (nD("shown"), (0, HE.e)() && TD()) : nD("hidden")
            }), [vD, TD]);
            return {
              Py: vD,
              setWorld: nD,
              toggleWorld: yD
            }
          }({
            showAi: LE,
            showDocs: CE,
            showChat: WE,
            showConsole: Am.shown,
            hideOtherRightPanels: xm
          }),
          lm = (0, cD.useCallback)((() => {
            zm("hidden")
          }), [zm]),
          hm = (0, cD.useCallback)((() => {
            wE(!1)
          }), []),
          Ym = LE && null !== Da && aa,
          Um = (0, cD.useCallback)((() => {
            zE(null)
          }), []),
          [pm, gm] = (0, cD.useState)(null);
        (0, TD.e)("WorldCodeAiSelection", (DD => {
          LD && (gm(DD), xE(!0), bE(!1))
        }));
        const Zm = (0, cD.useCallback)((() => {
          gm(null)
        }), []);
        (0, cD.useEffect)((() => ec.g.subscribeErrors((DD => {
          let {
            text: ED
          } = DD;
          (hD || null !== dE.current) && (lE((DD => [...DD, ED].slice(-10))), YE((DD => DD + 1)), (0, Rc.f)(ED))
        }))), [hD]), (0, cD.useEffect)((() => {
          if (!LD || !hD || !Sc) return;
          let DD = !1;
          return (async (ED, aD) => {
            const cD = await (null === (ED = Fc.current) || void 0 === ED ? void 0 : ED.tryRestoreHandle());
            !DD && cD && (yc(!0), null === (aD = Fc.current) || void 0 === aD || aD.startWhenReady())
          })(), () => {
            DD = !0
          }
        }), [LD, hD, Sc]), (0, cD.useEffect)((() => {
          var DD;
          LD || (null === (DD = Fc.current) || void 0 === DD || DD.stopContinuousSync(), wc(!1), Ca.current && (Ca.current = !1, (0, sD.d)()))
        }), [LD, wc]);
        const Om = (0, cD.useCallback)((async () => {
            if (Sc && Fc.current) try {
              if (!await Fc.current.linkFolder()) return;
              yc(!0), await Fc.current.startWhenReady()
            } catch (DD) {
              console.error("[WorldCodeDirectorySync] Link failed", DD), Wc({
                message: jm("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [Sc, jm]),
          dm = (0, cD.useCallback)((async () => {
            Fc.current && await Fc.current.unlinkFolder()
          }), []),
          Dk = (0, cD.useCallback)((() => {
            Sc ? uc ? dm() : Om() : qD.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: fD.e
            })
          }), [Sc, uc, Om, dm]),
          Ek = {
            chat: WE && PE,
            console: Am.shown,
            worldView: "hidden" !== im,
            docs: CE,
            ai: Ym
          },
          ak = Ma(QE.filter((DD => Ek[DD]))),
          ck = DD => ak.includes(DD),
          mk = ck("worldView") && !(hD && null !== rE),
          kk = DD => Ek[DD] && !ck(DD),
          Tk = (DD, ED) => () => {
            kk(DD) ? UE(DD) : ED()
          },
          vk = om && kk("docs") ? "docs" : Lm && kk("ai") && "ai";
        (0, cD.useEffect)((() => {
          vk && UE(vk)
        }), [vk]);
        const nk = (0, JD.jsx)(vc, {
            shown: im,
            inView: mk,
            setShown: zm,
            canInsertCode: !!ca && !ga,
            unlock: hD ? ic : zc
          }),
          sk = (0, JD.jsx)(cD.Suspense, {
            fallback: (0, JD.jsx)("div", {
              className: "DocsPanel",
              children: (0, JD.jsx)(bD.c, {})
            }),
            children: (0, JD.jsx)(Zc, {
              popOutDocs: Sm,
              hideDocs: Cm,
              tutorialEnabled: !!ca
            })
          }),
          Ik = Ym && (0, JD.jsx)(cD.Suspense, {
            fallback: (0, JD.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, JD.jsx)(bD.c, {})
            }),
            children: (0, JD.jsx)(Oc, {
              target: Da,
              chatKey: `${Na.gameNameWithVariation}/${Na.lobbyName}/aiHelper`,
              historyKey: `${Na.gameNameWithVariation}/${Na.lobbyName}/${Da.key}`,
              schematicId: Xa,
              files: Da.codeBlock ? Hm : Ja,
              activePath: Da.codeBlock ? Mc.c : Ua,
              canEdit: !!ca && (Da.codeBlock ? !!gD.current : !ga),
              isLoaded: null !== ta,
              errors: fE,
              errorCount: hE,
              applyFiles: Da.codeBlock ? tm : Gm,
              submit: rm,
              testRun: qm,
              close: Bm,
              goToLine: Da.codeBlock ? Qm : bm,
              openWorldCode: Da.codeBlock ? Rm : void 0,
              readWorldCode: Da.codeBlock ? Km : void 0,
              viewChunk: dc,
              viewGameState: Dm,
              openTarget: ca ? Xm : void 0,
              draft: iE,
              onDraftUsed: Um,
              selection: pm,
              onSelectionUsed: Zm
            }, Da.key)
          }),
          uk = hD && "hidden" !== im,
          yk = {
            CodeEditorLight: IE,
            WorldShown: mk,
            WorldTouchControl: "touchControls" === KE
          },
          Sk = (0, JD.jsxs)(JD.Fragment, {
            children: [(0, JD.jsx)(Qa.d, {
              tooltipInner: jm(ma ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: ma ? void 0 : 0,
              hideTooltip: "exportButton" === ka,
              children: (0, JD.jsx)(ra.k, {
                tutorial: "welcome",
                step: "exportButton",
                text: jm("codeEditor:tutorialExport"),
                enabled: !!ca,
                children: (0, JD.jsx)(jD.m, {
                  className: "CodeEditorButton",
                  disabled: !ma,
                  onClick: () => {
                    sm()
                  },
                  padDestructive: !0,
                  children: jm("codeEditor:exportWorld")
                })
              })
            }), ma && Date.now() < Date.UTC(2027, 0, 1) && (0, JD.jsx)(La, {
              onExport: sm
            }), (0, JD.jsx)(Hc, {
              Py: im,
              setWorld: zm,
              toggleWorld: fm,
              aiShown: Ym,
              closeAi: Bm
            })]
          }),
          Ck = ca && (0, JD.jsx)(Qa.d, {
            tooltipInner: jm("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === ka,
            children: (0, JD.jsx)(ra.k, {
              tutorial: "welcome",
              step: "helpButton",
              text: jm("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, JD.jsx)(jD.h, {
                className: "CodeEditorHelpButton",
                ariaLabel: jm("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, qa.f)("helpButton"), qD.NotificationProvider.showCustomPopup({
                    body: DD => (0, JD.jsx)(Ba, {
                      close: DD
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: fD.e
                  })
                },
                children: (0, JD.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, JD.jsx)(QD.e, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          Fk = (0, JD.jsxs)(JD.Fragment, {
            children: [(0, JD.jsx)(ra.d, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: jm("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!ca && !hD
            }), (0, JD.jsx)(ra.d, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, JD.jsxs)(JD.Fragment, {
                children: [(0, JD.jsx)("p", {
                  children: jm("codeEditor:tutorialWorldCodeWelcome")
                }), (0, JD.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, JD.jsx)("li", {
                    children: jm("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, JD.jsx)("li", {
                    children: jm("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, JD.jsx)("li", {
                    children: jm("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!ca && hD
            }), (0, JD.jsx)(RD, {
              peers: null !== (ED = null === ta || void 0 === ta ? void 0 : ta.peers) && void 0 !== ED ? ED : []
            }), (0, JD.jsxs)("div", {
              className: wD()("CodeEditorMainArea", {
                WorldCovers: mk && "expanded" === im,
                WorldCoversWhenNarrow: mk && "shown" === im
              }),
              children: [(0, JD.jsxs)(Aa, {
                panels: {
                  chat: Ek.chat && {
                    content: (0, JD.jsx)(ha, {
                      inputRef: ME
                    }),
                    close: hm
                  },
                  console: Ek.console && {
                    content: Am.render(),
                    close: Am.close
                  },
                  worldView: Ek.worldView && {
                    content: nk,
                    close: lm
                  },
                  docs: Ek.docs && {
                    content: sk,
                    close: om ? void 0 : Cm
                  },
                  ai: Ek.ai && {
                    content: Ik,
                    close: Lm ? void 0 : Bm
                  }
                },
                worldExpanded: "expanded" === im,
                children: [hD && (0, JD.jsx)(lD, {
                  schematics: ia.assets,
                  onManageSchematic: DD => {
                    ca && qD.NotificationProvider.showCustomPopup({
                      body: ED => (0, JD.jsx)(FE, {
                        initialPath: DD,
                        onChanged: la,
                        onClose: ED
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: fD.e
                    })
                  },
                  files: Ja,
                  activePath: Ua,
                  canEdit: !!ca,
                  directoryLinked: uc,
                  pluginNames: null !== Nm && void 0 !== Nm ? Nm : mm,
                  activePluginName: ga,
                  activePluginFile: Oa,
                  onSelect: tc,
                  onSelectPlugin: Qc,
                  onToggleDirectorySync: Dk,
                  onCreate: DD => {
                    sc.current = DD, vD.gameBridge.send("sendCodeCollab", {
                      ST: ND.e.CreateFile,
                      CT: (0, ND.x)({
                        kind: "lobby",
                        path: ac.current
                      }),
                      Gu: DD
                    })
                  },
                  onRename: (DD, ED) => {
                    ac.current === DD && (Ic.current = {
                      fromPath: DD,
                      toPath: ED
                    }, pa(ED)), vD.gameBridge.send("sendCodeCollab", {
                      ST: ND.e.RenameFile,
                      CT: (0, ND.x)({
                        kind: "lobby",
                        path: ac.current
                      }),
                      Gu: DD,
                      tu: ED
                    })
                  },
                  onRenameFolder: (DD, ED) => {
                    const [aD] = (0, GD.l)([ac.current], DD, ED);
                    aD && (Ic.current = {
                      fromPath: aD[0],
                      toPath: aD[1]
                    }, pa(aD[1])), vD.gameBridge.send("sendCodeCollab", {
                      ST: ND.e.RenameFolder,
                      CT: (0, ND.x)({
                        kind: "lobby",
                        path: ac.current
                      }),
                      Gu: DD,
                      tu: ED
                    })
                  },
                  onDelete: Gc
                }), (0, JD.jsx)(cD.Suspense, {
                  fallback: (0, JD.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, JD.jsx)(bD.c, {})
                  }),
                  children: (0, JD.jsx)(gc, {
                    isLobbyCode: hD,
                    code: ta ? ta.doc : YD.current,
                    files: hD ? Ja : void 0,
                    activePath: hD ? Ua : void 0,
                    pluginName: ga,
                    pluginFile: Oa,
                    pluginSource: ga && Oa ? null === (aD = oD.e[ga]) || void 0 === aD ? void 0 : aD.files[Oa] : void 0,
                    onChange: ym,
                    canEditCode: ca,
                    setTemporaryMessage: Wc,
                    onEscape: lc,
                    showTooltips: kE,
                    lightMode: IE,
                    collabState: ta,
                    setActiveDocReplacer: Pm,
                    showAiHints: aa && yE,
                    canAiChangeCode: Mm,
                    consoleStore: Wm,
                    onRemoteDocChange: DD => {
                      var ED;
                      (YD.current = DD, hD) ? (Ra((ED => ({
                        ...ED,
                        [ac.current]: DD
                      }))), null === (ED = Fc.current) || void 0 === ED || ED.onDocTextChanged(ac.current, DD)) : OE(DD)
                    }
                  })
                })]
              }), (0, JD.jsx)("div", {
                className: wD()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !mE.message,
                  CodeEditorMessageSuccess: "success" === mE.type
                }),
                children: mE.message && (0, JD.jsx)(SD.c, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: mE.message
                })
              })]
            }), !hD && ca && gD.current && (0, JD.jsx)(VE, {
              length: ZE.length
            }), hD && ca && !ga && (0, JD.jsx)(VE, {
              length: null !== (WD = null === (BD = Ja[Ua]) || void 0 === BD ? void 0 : BD.length) && void 0 !== WD ? WD : 0,
              worldCodeOtherFilesLength: (0, GD.m)(Ja, Ua)
            }), (null === mc || void 0 === mc ? void 0 : mc.fallback) && (0, JD.jsx)(eE, {
              fallback: mc.fallback,
              onGoToLine: bm
            }), (0, JD.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, JD.jsx)(Qa.d, {
                tooltipInner: jm(IE ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, JD.jsx)(jD.h, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: jm(IE ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    uE(!IE)
                  },
                  children: (0, JD.jsx)(QD.e, {
                    name: IE ? "moon" : "sun-bright"
                  })
                })
              }), (0, JD.jsx)(Qa.d, {
                tooltipInner: jm(uk ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, JD.jsx)(jD.m, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    nm(uk), uk && UE("worldView")
                  },
                  padDefaultFocus: !0,
                  children: jm("codeEditor:submitCode")
                })
              }), (0, JD.jsxs)(qc, {
                forceOpen: sa,
                children: [(0, JD.jsx)(ra.k, {
                  tutorial: va,
                  step: CE ? "hideDocsButton" : "docsButton",
                  text: jm(CE ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!ca,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: CE && "welcome" === va ? Cm : void 0,
                  children: (0, JD.jsx)(Bc, {
                    id: "docs",
                    shown: ck("docs"),
                    toggle: Tk("docs", (() => {
                      (0, qa.f)(CE ? "hideDocsButton" : "docsButton"), bE(!CE), xE(!1)
                    }))
                  })
                }), PE && (0, JD.jsx)(Bc, {
                  id: "chat",
                  shown: ck("chat"),
                  toggle: Tk("chat", (() => {
                    AE.current = !WE, wE(!WE)
                  }))
                }), Wm && (0, JD.jsx)(Bc, {
                  id: "console",
                  shown: ck("console"),
                  toggle: Tk("console", Am.toggle)
                }), (0, JD.jsx)(Bc, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: mk,
                  toggle: Tk("worldView", fm)
                })]
              }), aa && (0, JD.jsx)(ra.k, {
                tutorial: ua,
                step: LE ? "hideAiHelperButton" : "aiHelperButton",
                text: jm(LE ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === ua ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!ca,
                placement: "top",
                waitForClick: !0,
                onPrevious: LE && "welcome" === ua ? Fm : void 0,
                children: (0, JD.jsx)(em, {
                  className: "CodeEditorButton",
                  onClick: Tk("ai", (() => {
                    (0, qa.f)(LE ? "hideAiHelperButton" : "aiHelperButton"), xE(!LE), bE(!1)
                  })),
                  children: LE && !kk("ai") ? "Hide AI Helper" : Vm ? "Fix error with AI" : "AI Helper"
                })
              }), (0, JD.jsx)(Qa.d, {
                tooltipInner: jm("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, JD.jsx)(jD.h, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    kD.l.Ou("FormatCode")
                  },
                  children: jm("codeEditor:formatCode")
                })
              }), (0, JD.jsx)(Qa.d, {
                tooltipInner: jm("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, JD.jsx)(jD.h, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    (0, mD.j)(YD.current).then((() => {
                      Wc({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      Wc({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: jm("codeEditor:copyCode")
                })
              }), (0, JD.jsx)(Qa.d, {
                tooltipInner: jm(kE ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, JD.jsx)(jD.h, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    vE(!kE)
                  },
                  children: jm(kE ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !hD && (0, JD.jsx)(Qa.d, {
                tooltipInner: jm("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === ka,
                children: (0, JD.jsx)(ra.k, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: jm("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!ca,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, JD.jsx)(jD.G, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === ka && ((0, qa.f)("worldCodeButton"), Sa.current = !0), kD.l.Ou("EditLobbyCode", {
                        pos: UD
                      })
                    },
                    children: jm("codeEditor:worldCode")
                  })
                })
              }), (hD || kc || aa) && (0, JD.jsx)(Qa.d, {
                tooltipInner: jm("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, JD.jsx)(jD.h, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    Wa(!0)
                  },
                  children: (0, JD.jsx)(QD.e, {
                    name: "ellipsis"
                  })
                })
              })]
            }), ba && (0, JD.jsx)(rD.b, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                Wa(!1)
              },
              body: (0, JD.jsx)(Ha, {
                engine: kc,
                onSetEngine: um,
                aiHints: aa ? {
                  shown: yE,
                  setShown: SE
                } : null,
                isWorldCode: hD,
                variation: Ga ? {
                  name: Va,
                  setName: ea,
                  reload: Im
                } : null
              })
            })]
          });
        return hD ? LD && (0, JD.jsxs)(Lc.e, {
          className: wD()("CodeEditorBg", yk),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, JD.jsx)(xc.i, {
            children: (0, JD.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [Sk, Ck]
            })
          }), Fk]
        }) : (0, JD.jsxs)(CD.c, {
          className: wD()("CodeEditorBg", yk),
          close: Uc,
          escDoesExit: !1,
          show: LD,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, JD.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, JD.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, JD.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: Sk
            }), (0, JD.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [Ck, (0, JD.jsx)(Qa.d, {
                tooltipInner: jm("codeEditor:closeTooltip"),
                children: (0, JD.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  "data-click-sound": "on",
                  onClick: () => {
                    Uc()
                  },
                  children: (0, JD.jsx)(jD.l, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), Fk]
        })
      }))
  },
  43343: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => uD,
      e: () => ID
    });
    var cD = aD(70),
      mD = aD(1399),
      kD = aD.n(mD),
      TD = aD(2012),
      vD = aD(1435);
    const nD = 200,
      sD = 160;

    function ID() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function uD(DD) {
      let {
        side: ED,
        defaultSize: aD,
        covers: mD,
        onClose: ID,
        className: uD,
        children: yD
      } = DD;
      const SD = (0, cD.useRef)(null),
        [CD, FD] = (0, cD.useState)(null),
        [jD, VD] = (0, cD.useState)(aD);
      jD !== aD && (VD(aD), FD(null));
      const eD = (0, cD.useRef)(null),
        bD = "top" === ED || "bottom" === ED,
        WD = DD => bD ? DD.clientY : DD.clientX,
        wD = () => {
          eD.current = null
        };
      return (0, vD.jsxs)("div", {
        ref: SD,
        className: kD()("ResizableSidePanel", ED && `ResizableSidePanel-${ED}`, uD, {
          Covers: "always" === mD,
          CoversWhenNarrow: "narrow" === mD,
          Dragged: null !== CD
        }),
        style: {
          [bD ? "height" : "width"]: null !== CD && void 0 !== CD ? CD : aD
        },
        children: [yD, ED && (0, vD.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": bD ? "horizontal" : "vertical",
          onPointerDown: DD => {
            if (0 !== DD.button) return;
            DD.preventDefault();
            const ED = SD.current,
              aD = Array.from(ED.parentElement.children).reduce(((DD, aD) => {
                const cD = getComputedStyle(aD);
                if (aD === ED || "0" === cD.flexGrow) return DD;
                const mD = bD ? cD.minHeight : cD.minWidth,
                  kD = parseFloat(mD);
                "auto" === mD || mD.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${mD} isn't a length, so it may be squeezed`);
                const TD = Math.max(sD, kD || 0);
                return DD + Math.max(0, (DD => bD ? DD.clientHeight : DD.clientWidth)(aD) - TD)
              }), 0),
              cD = bD ? ED.offsetHeight : ED.offsetWidth,
              mD = Math.min(nD, cD),
              kD = Math.max(mD, cD + aD);
            eD.current = {
              start: WD(DD),
              startSize: cD,
              minSize: mD,
              maxSize: kD
            }, DD.currentTarget.setPointerCapture(DD.pointerId)
          },
          onPointerMove: DD => {
            const aD = eD.current;
            if (!aD) return;
            const cD = "right" === ED || "bottom" === ED ? aD.start - WD(DD) : WD(DD) - aD.start;
            FD(Math.min(aD.maxSize, Math.max(aD.minSize, aD.startSize + cD)))
          },
          onPointerUp: wD,
          onPointerCancel: wD,
          onLostPointerCapture: wD
        }), ID && (0, vD.jsx)(TD.l, {
          className: "ResizableSidePanelClose",
          onClick: ID
        })]
      })
    }
  },
  43352: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => mD
    });
    var cD = aD(43256);

    function mD(DD, ED) {
      var aD;
      const cD = kD(DD, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        mD = null === (aD = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(cD)) || void 0 === aD ? void 0 : aD[1],
        TD = mD && void 0 !== ED ? function(DD, ED) {
          const aD = ED.replace(/[$.]/g, "\\$&"),
            cD = new RegExp(`(^|[^\\w$.])${aD}\\s*\\(`),
            mD = DD.split("\n").flatMap(((DD, ED) => cD.test(DD) ? [ED + 1] : []));
          return 1 === mD.length ? mD[0] : void 0
        }(ED, mD) : void 0;
      return TD ? {
        text: kD(DD, !1),
        line: TD
      } : {
        text: cD
      }
    }

    function kD(DD, ED) {
      const aD = DD.replace(cD.i, ""),
        [mD, ...kD] = aD.split("\n"),
        {
          when: TD,
          rest: vD
        } = function(DD) {
          const ED = /^Error in world code init:\s*/.exec(DD);
          if (ED) return {
            when: "when your world started",
            rest: DD.slice(ED[0].length)
          };
          const aD = /^World code (?:error|could not start):\s*/.exec(DD);
          if (aD) return {
            when: "",
            rest: DD.slice(aD[0].length)
          };
          const cD = /^World code (\w+):\s*/.exec(DD);
          return cD ? {
            when: `in ${cD[1]}`,
            rest: DD.slice(cD[0].length)
          } : {
            when: "",
            rest: DD
          }
        }(mD.trim()),
        nD = TD && ED ? ` ${TD}` : "",
        sD = /(?:ApiError:\s*)?(\w+) didn't work/.exec(vD);
      if (sD) {
        var ID, uD, yD, SD, CD;
        const DD = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (ID = null === (uD = kD[0]) || void 0 === uD ? void 0 : uD.trim()) && void 0 !== ID ? ID : ""),
          ED = null === (yD = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (SD = null === (CD = kD[1]) || void 0 === CD ? void 0 : CD.trim()) && void 0 !== SD ? SD : "")) || void 0 === yD ? void 0 : yD[1],
          aD = ED ? function(DD) {
            const ED = DD.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(ED) || !/^[a-z]/i.test(ED) ? ED : `${/^[aeiou]/i.test(ED)?"an":"a"} ${ED}`
          }(ED) : void 0;
        return aD && null !== DD && void 0 !== DD && DD[3] ? `api.${sD[1]} needs ${aD}, but it got ${DD[3]}${nD}.` : DD ? `api.${sD[1]} couldn't use its ${FD=Number(DD[1]),1===FD?"first":2===FD?"second":3===FD?"third":4===FD?"fourth":`#${FD}`} argument${nD}.${aD?` It needs ${aD}.`:""}` : `api.${sD[1]} didn't work${nD}.`
      }
      var FD;
      const jD = /TypeError:\s*(?:(.+?) is )?not a function/.exec(vD);
      if (jD) return jD[1] ? `${jD[1]} isn't a function${nD}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${nD}. Check each name it calls is spelt exactly right.`;
      const VD = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(vD);
      if (VD) return `${VD[1]} isn't defined${nD}. Check the spelling, or create it before using it.`;
      const eD = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(vD);
      if (eD) {
        var bD;
        const DD = null !== (bD = eD[1]) && void 0 !== bD ? bD : eD[3];
        return `Your code tried to read${DD?` .${DD}`:" something"} from ${eD[2]}${nD}: a value it expected wasn't there.`
      }
      const WD = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(vD);
      if (WD) {
        var wD;
        const DD = null !== (wD = WD[1]) && void 0 !== wD ? wD : WD[3];
        return `Your code tried to set ${DD?`.${DD}`:"something"} on ${WD[2]}${nD}: a value it expected wasn't there.`
      }
      const MD = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(vD);
      if (MD) {
        const [, DD, ED, aD] = MD, {
          thing: cD,
          kind: mD
        } = function(DD, ED) {
          return "string" === DD ? {
            thing: `the text "${ED}"`,
            kind: "text"
          } : "boolean" === DD ? {
            thing: `the value ${ED}`,
            kind: "true or false"
          } : {
            thing: `the number ${ED}`,
            kind: "a number"
          }
        }(ED, aD);
        return `Your code tried to give ${cD} a .${DD}${nD}, but ${mD} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(vD) ? `A function kept calling itself and never stopped${nD}.` : `Your code hit an error${nD}: ${vD.replace(/^\w*Error:\s*/,"")}`
    }
  },
  43322: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      f: () => vD,
      h: () => TD
    });
    var cD = aD(43325),
      mD = aD(43329),
      kD = aD(1435);
    const TD = new cD.e("aiHelperMistralSafetyCheck"),
      vD = new mD.c((() => {
        TD.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: DD
          } = await aD.e(195).then((() => aD(10996)));
          return (0, kD.jsx)(DD, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            TD.set(!1)
          }
        }
      });
    async function nD() {
      return null !== await TD.refresh() ? TD.get() : null === TD.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await vD.ask(), TD.get())
    }
  },
  43329: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => mD
    });
    var cD = aD(43284);
    class mD {
      constructor(DD, ED) {
        this.accept = DD, this.popup = ED, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var DD, ED;
          const [{
            NotificationProvider: kD
          }, TD] = await Promise.all([Promise.resolve().then((() => aD(1870))), this.popup.notice()]), vD = kD.showPromptPopup({
            title: this.popup.title,
            subtitle: TD,
            confirmText: this.popup.confirmText,
            cancelText: null !== (DD = null === (ED = this.popup.optOut) || void 0 === ED ? void 0 : ED.cancelText) && void 0 !== DD ? DD : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: cD.e
          });
          this.closePopup = vD.tearDownNotification;
          const nD = await vD.getResult();
          if (!0 === nD) this.accept();
          else if (!1 === nD) {
            var mD;
            null === (mD = this.popup.optOut) || void 0 === mD || mD.decline()
          }
          return !0 === nD
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  43389: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      d: () => cD
    });
    const cD = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function mD(DD, ED, aD) {
      return {
        key: DD,
        label: `Code block at ${ED.join(", ")}`,
        codeBlock: !0,
        pos: ED,
        canChangePos: aD
      }
    }
  },
  43381: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => cD,
      f: () => kD,
      g: () => TD,
      j: () => mD
    });
    const cD = "code block",
      mD = "World Code/";

    function kD(DD) {
      return DD.trim().toLowerCase().startsWith(mD.toLowerCase())
    }

    function TD(DD) {
      return DD.trim().slice(mD.length).replace(/^\.?\//, "")
    }
  },
  43325: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => nD,
      i: () => ID
    });
    var cD = aD(70),
      mD = aD(28),
      kD = aD(44);
    let TD = null;
    async function vD() {
      var DD, ED;
      return TD ??= Promise.resolve().then((() => aD(1456))).then((DD => DD.userContextManager)), null !== (DD = null === (ED = (await TD).peekCurrentUserContextOwner()) || void 0 === ED ? void 0 : ED.whamm) && void 0 !== DD ? DD : null
    }
    class nD {
      constructor(DD) {
        this.storageKey = DD, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = DD => (this.listen(), this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        })
      }
      get() {
        var DD, ED;
        return null === this.player ? null : null !== (DD = null !== (ED = this.unsaved.get(this.player)) && void 0 !== ED ? ED : this.readAnswers()[this.player]) && void 0 !== DD ? DD : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const DD = this.accountChanges,
          ED = await vD().catch((DD => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, DD), null)));
        return null !== ED && ED !== this.player && DD === this.accountChanges && (this.player = ED, this.notify()), this.get()
      }
      set(DD) {
        null !== this.player ? (kD.h.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: DD
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, DD), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const DD = kD.h.getItem(this.storageKey);
        return null !== DD && "object" === typeof DD ? DD : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), mD.l.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const DD of this.listeners) DD()
      }
    }

    function sD(DD) {
      return {
        answer: DD.get(),
        hasPlayer: null !== DD.getPlayer()
      }
    }

    function ID(DD) {
      const [ED, aD] = (0, cD.useState)((() => sD(DD)));
      return (0, cD.useEffect)((() => {
        const ED = DD.subscribe((() => {
          aD(sD(DD))
        }));
        return DD.refresh(), ED
      }), [DD]), ED
    }
  },
  43335: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => TD,
      d: () => sD,
      e: () => ID,
      g: () => CD,
      k: () => uD,
      n: () => nD,
      p: () => yD,
      q: () => SD,
      u: () => FD
    });
    var cD = aD(70),
      mD = aD(44),
      kD = aD(104);
    class TD {
      constructor(DD, ED, aD) {
        let cD = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = DD, this.defaultValue = ED, this.parse = aD, this.canChange = cD, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var DD;
          null === this.value && (this.value = null !== (DD = this.parse(mD.h.getItem(this.storageKey))) && void 0 !== DD ? DD : this.defaultValue);
          return this.value
        }, this.set = DD => {
          this.value = DD, mD.h.setItem(this.storageKey, DD);
          for (const ED of this.listeners) ED(DD)
        }
      }
      subscribe(DD) {
        return this.listeners.add(DD), () => {
          this.listeners.delete(DD)
        }
      }
    }

    function vD(DD) {
      return "boolean" === typeof DD ? DD : null
    }
    const nD = new TD("codeEditorLightMode", !1, vD),
      sD = new TD("codeEditorAiHints", !0, vD),
      ID = new TD("codeEditorAiKeySafetyCheck", !0, vD, kD.featureFlags.isOwnTopLevelSite),
      uD = new TD("codeEditorErrorNotes", !0, vD),
      yD = new TD("codeEditorLogNotes", !1, vD),
      SD = new TD("codeEditorWhatRan", !1, vD),
      CD = new TD("codeEditorConsoleShown", !0, vD);

    function FD(DD) {
      const [ED, aD] = (0, cD.useState)(DD.get);
      return (0, cD.useEffect)((() => {
        const ED = DD.subscribe(aD);
        return aD(DD.get()), ED
      }), [DD]), [ED, DD.set]
    }
  },
  43284: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => cD
    });
    const cD = "CodeEditorPopup"
  },
  43340: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => sD,
      h: () => nD
    });
    var cD = aD(1870),
      mD = aD(43322),
      kD = aD(43335),
      TD = aD(43284);

    function vD(DD, ED, aD) {
      DD ? aD(!0) : cD.NotificationProvider.showPromptPopup({
        title: ED,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: TD.e
      }).getResult().then((DD => {
        !0 === DD && aD(!1)
      }))
    }

    function nD(DD) {
      vD(DD, "aiHelperSafetyCheck:offWarning", (DD => {
        mD.h.set(DD)
      }))
    }

    function sD(DD) {
      vD(DD, "codeEditorAiKeySafetyCheck:offWarning", kD.e.set)
    }
  },
  43357: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => mD,
      d: () => kD,
      h: () => TD
    });
    var cD = aD(43256);

    function mD(DD, ED) {
      return "errors" === ED ? (0, cD.m)(DD.kind) : "logs" !== ED || ("log" === DD.kind || "result" === DD.kind)
    }

    function kD(DD) {
      return "pending" === DD.verdict
    }

    function TD(DD) {
      return DD.findLast((DD => !kD(DD)))
    }
  },
  43369: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => kD
    });
    var cD = aD(43256);

    function mD(DD) {
      var ED;
      let {
        kind: aD,
        text: cD,
        callback: mD,
        codeBlock: kD,
        location: TD
      } = DD;
      return JSON.stringify([aD, null !== mD && void 0 !== mD ? mD : null, null !== kD && void 0 !== kD ? kD : null, TD ? [TD.path, TD.line, null !== (ED = TD.column) && void 0 !== ED ? ED : null] : null, cD])
    }
    class kD {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(DD, ED, aD, kD, TD, vD) {
        var nD, sD;
        const ID = function(DD, ED) {
            return "log" === DD ? ED.replace(/^Log: /, "") : "error" === DD ? ED.replace(cD.i, "") : ED
          }(aD.kind, kD),
          uD = null !== (nD = aD.repeats) && void 0 !== nD ? nD : 1,
          yD = null === (sD = aD.codeBlock) || void 0 === sD ? void 0 : sD.pos,
          SD = mD({
            kind: aD.kind,
            text: ID,
            callback: aD.callback,
            codeBlock: yD,
            location: aD.location
          }),
          CD = this.outputRunEntryIds.get(SD),
          FD = void 0 === CD ? -1 : DD.findIndex((DD => DD.id === CD));
        if (-1 !== FD) {
          const aD = {
            ...DD[FD],
            count: DD[FD].count + uD,
            lastAt: vD
          };
          return {
            entries: [...DD.slice(0, FD), aD, ...DD.slice(FD + 1)],
            runs: ED
          }
        }
        const jD = {
          id: this.nextEntryId++,
          kind: aD.kind,
          text: ID,
          ...void 0 !== aD.callback ? {
            callback: aD.callback
          } : {},
          ...yD ? {
            codeBlock: yD
          } : {},
          ...aD.location ? {
            location: aD.location
          } : {},
          count: uD,
          lastAt: vD,
          runId: TD
        };
        if (this.outputRunEntryIds.set(SD, jD.id), DD.length < 500) return {
          entries: [...DD, jD],
          runs: ED
        };
        const VD = [...DD, jD],
          eD = VD.findIndex((DD => {
            let {
              kind: ED
            } = DD;
            return !(0, cD.m)(ED)
          })),
          bD = -1 === eD ? 0 : eD,
          WD = VD[bD],
          wD = [...VD.slice(0, bD), ...VD.slice(bD + 1)],
          MD = mD(WD);
        return this.outputRunEntryIds.get(MD) === WD.id && this.outputRunEntryIds.delete(MD), {
          entries: wD,
          runs: ED.filter((DD => DD.id >= wD[0].runId))
        }
      }
    }
  },
  43360: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => sD,
      g: () => ID
    });
    var cD = aD(43256),
      mD = aD(3972),
      kD = aD(43025),
      TD = aD(43369),
      vD = aD(43357),
      nD = aD(43374);
    const sD = 2e4;
    const ID = new class {
      constructor(DD) {
        this.deps = DD, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new TD.d, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = DD => (this.listeners.add(DD), this.listen(), () => {
          this.listeners.delete(DD), this.stopIfUnheard()
        }), this.subscribeErrors = DD => (this.errorListeners.add(DD), this.listen(), () => {
          this.errorListeners.delete(DD), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), sD)
      }
      clear() {
        var DD, ED;
        this.entryMerger.forgetRepeats();
        const aD = null !== (DD = null === (ED = (0, vD.h)(this.state.runs)) || void 0 === ED ? void 0 : ED.id) && void 0 !== DD ? DD : 0,
          cD = this.state.runs.filter((DD => DD.id >= aD));
        this.setState({
          ...this.state,
          entries: [],
          runs: cD
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((DD => {
          this.addLine(DD)
        })), this.deps.source.subscribeActivity((DD => {
          this.addActivity(DD)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const DD of this.stopListening) DD();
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
      withoutEmptyRuns(DD) {
        const ED = (0, vD.h)(this.state.runs),
          aD = new Set(this.state.entries.map((DD => DD.runId)));
        return DD.filter((DD => (0, vD.d)(DD) || DD === ED || aD.has(DD.id)))
      }
      addRun(DD, ED) {
        this.armLeave();
        const aD = "pending" === DD,
          cD = this.withoutEmptyRuns(this.state.runs),
          mD = cD.findIndex(vD.d),
          kD = aD || -1 === mD ? cD.length : mD,
          TD = kD === cD.length ? this.nextRunId : cD[kD].id;
        this.nextRunId++;
        const nD = {
            id: TD,
            startedAt: this.deps.now(),
            verdict: DD,
            callbacks: [],
            mine: ED
          },
          sD = cD.slice(kD).map((DD => ({
            ...DD,
            id: DD.id + 1
          }))),
          ID = [...cD.slice(0, kD), nD, ...sD];
        return aD ? this.setState({
          ...this.state,
          runs: ID
        }) : this.beginOutputRun(ID, DD), TD
      }
      beginOutputRun(DD, ED) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: DD,
          activity: "notStarted" === ED ? this.state.activity : null
        })
      }
      updateRun(DD, ED) {
        const aD = this.state.runs.map((aD => aD.id === DD ? {
          ...aD,
          ...ED
        } : aD));
        this.setState({
          ...this.state,
          runs: aD
        })
      }
      answerRun(DD) {
        var ED, aD, cD;
        const mD = this.state.runs.at(-1),
          kD = (null === mD || void 0 === mD ? void 0 : mD.id) === this.lateRunId && "unchanged" === mD.verdict && this.deps.now() - mD.startedAt < 6e4,
          TD = null !== (ED = this.state.runs.findLast(vD.d)) && void 0 !== ED ? ED : kD ? mD : void 0;
        if (!TD) return null;
        this.lateRunId = null;
        const nD = null !== (aD = null === (cD = (0, vD.h)(this.state.runs)) || void 0 === cD ? void 0 : cD.callbacks) && void 0 !== aD ? aD : [];
        return this.beginOutputRun(this.state.runs.map((ED => ED === TD ? {
          ...ED,
          verdict: DD,
          callbacks: []
        } : (0, vD.d)(ED) ? {
          ...ED,
          verdict: "unchanged",
          callbacks: nD
        } : ED)), DD), TD.id
      }
      settleUnansweredRuns() {
        var DD, ED;
        const aD = this.deps.now(),
          cD = this.state.runs.filter((DD => (0, vD.d)(DD) && aD - DD.startedAt >= sD));
        if (0 === cD.length) {
          const DD = this.state.runs.find(vD.d);
          return void(DD && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), DD.startedAt + sD - aD))
        }
        const mD = null !== (DD = null === (ED = (0, vD.h)(this.state.runs)) || void 0 === ED ? void 0 : ED.callbacks) && void 0 !== DD ? DD : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = cD[cD.length - 1].id;
        const kD = this.state.runs.map((DD => cD.includes(DD) ? {
          ...DD,
          verdict: "unchanged",
          callbacks: mD
        } : DD));
        this.setState({
          ...this.state,
          runs: kD
        })
      }
      followLoad(DD, ED) {
        var aD;
        const cD = this.outputLoad;
        if (null !== cD && DD <= cD.load && (null !== cD.runId || !ED)) return this.outputLoad = {
          ...cD,
          started: cD.started || ED
        }, this.outputLoad;
        const mD = null === cD && !ED && !this.state.runs.some(vD.d) ? null : null !== (aD = this.answerRun("running")) && void 0 !== aD ? aD : this.addRun("running", !1);
        return this.outputLoad = {
          load: DD,
          runId: mD,
          started: ED
        }, this.outputLoad
      }
      addLine(DD) {
        var ED;
        let {
          content: aD,
          worldCodeOutput: kD
        } = DD;
        if (!kD) return;
        this.armLeave();
        const TD = void 0 === kD.load ? null : this.followLoad(kD.load, "started" === kD.kind);
        if ("started" === kD.kind) {
          var nD;
          if (TD && null !== TD.runId) this.updateRun(TD.runId, {
            verdict: "running",
            callbacks: null !== (nD = kD.callbacks) && void 0 !== nD ? nD : [],
            mine: !0 === kD.submittedByYou
          });
          return
        }
        const sD = "notStarted" === kD.kind || "error" === kD.kind && kD.callback === cD.g;
        TD && null !== TD.runId && sD && !TD.started ? this.updateRun(TD.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== kD.kind || null !== (null === TD || void 0 === TD ? void 0 : TD.runId) && (TD || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const ID = (0, mD.e)(aD),
          uD = (0, vD.h)(this.state.runs),
          yD = null !== (ED = null === uD || void 0 === uD ? void 0 : uD.id) && void 0 !== ED ? ED : 0,
          SD = (0, cD.m)(kD.kind),
          {
            entries: CD,
            runs: FD
          } = this.entryMerger.add(this.state.entries, this.state.runs, kD, ID, yD, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: CD,
            runs: FD
          }), SD) {
          var jD;
          const DD = {
            text: ID,
            runId: yD,
            mine: null !== (jD = null === uD || void 0 === uD ? void 0 : uD.mine) && void 0 !== jD && jD
          };
          for (const ED of this.errorListeners) ED(DD)
        }
      }
      addActivity(DD) {
        let {
          load: ED,
          windowMs: aD,
          callbacks: cD
        } = DD;
        if (this.armLeave(), this.followLoad(ED, !1).load !== ED) return;
        const mD = this.deps.now(),
          kD = {
            windowMs: aD,
            callbacks: cD.map((DD => {
              let {
                callback: ED,
                runs: aD,
                recentRuns: cD,
                errors: kD,
                ms: TD,
                lastRanMsAgo: vD
              } = DD;
              return {
                callback: ED,
                runs: aD,
                recentRuns: cD,
                errors: kD,
                ms: TD,
                lastRanAt: null === vD ? null : mD - vD
              }
            })).sort(((DD, ED) => DD.callback.localeCompare(ED.callback)))
          };
        this.setState({
          ...this.state,
          activity: kD
        })
      }
      setState(DD) {
        this.state = DD;
        for (const ED of this.listeners) ED()
      }
    }({
      source: new nD.e,
      onNextLeave: kD.c,
      now: Date.now,
      setTimeout: (DD, ED) => {
        window.setTimeout(DD, ED)
      }
    })
  },
  43374: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => mD
    });
    var cD = aD(28);
    class mD {
      subscribeChat(DD) {
        return (0, cD.m)("chat", DD)
      }
      subscribeActivity(DD) {
        return (0, cD.m)("worldCodeCallbackActivity", DD)
      }
      subscribeRuns(DD) {
        return (0, cD.m)("codeBlockRun", DD)
      }
    }
  },
  43307: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => KD,
      C: () => GD,
      F: () => yD,
      H: () => qD,
      L: () => PD,
      O: () => ND,
      P: () => rD,
      e: () => CD,
      g: () => nD,
      j: () => FD,
      k: () => tD,
      o: () => vD,
      s: () => ID,
      t: () => SD,
      x: () => jD,
      y: () => WD
    });
    var cD = aD(4958),
      mD = aD(43299);
    const kD = "bloxd-world-code-directory-sync",
      TD = "handles",
      vD = "[INVALID SCHEMATIC PLACEHOLDER]";

    function nD(DD, ED) {
      return `${DD}::${ED}`
    }
    const sD = new Set(["node_modules", ".git"]);

    function ID() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function uD() {
      return new Promise(((DD, ED) => {
        const aD = indexedDB.open(kD, 1);
        aD.onupgradeneeded = () => {
          const DD = aD.result;
          DD.objectStoreNames.contains(TD) || DD.createObjectStore(TD)
        }, aD.onsuccess = () => {
          DD(aD.result)
        }, aD.onerror = () => {
          var DD;
          ED(null !== (DD = aD.error) && void 0 !== DD ? DD : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function yD(DD, ED) {
      const aD = await uD();
      try {
        await new Promise(((cD, mD) => {
          const kD = aD.transaction(TD, "readwrite");
          kD.objectStore(TD).put(ED, DD), kD.oncomplete = () => {
            cD()
          }, kD.onerror = () => {
            var DD;
            mD(null !== (DD = kD.error) && void 0 !== DD ? DD : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        aD.close()
      }
    }
    async function SD(DD) {
      const ED = await uD();
      try {
        return await new Promise(((aD, cD) => {
          const mD = ED.transaction(TD, "readonly").objectStore(TD).get(DD);
          mD.onsuccess = () => {
            var DD;
            aD(null !== (DD = mD.result) && void 0 !== DD ? DD : null)
          }, mD.onerror = () => {
            var DD;
            cD(null !== (DD = mD.error) && void 0 !== DD ? DD : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        ED.close()
      }
    }
    async function CD(DD) {
      const ED = await uD();
      try {
        await new Promise(((aD, cD) => {
          const mD = ED.transaction(TD, "readwrite");
          mD.objectStore(TD).delete(DD), mD.oncomplete = () => {
            aD()
          }, mD.onerror = () => {
            var DD;
            cD(null !== (DD = mD.error) && void 0 !== DD ? DD : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        ED.close()
      }
    }
    async function FD(DD) {
      const ED = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await DD.queryPermission(ED) || "granted" === await DD.requestPermission(ED)
    }
    async function jD(DD) {
      if (!ID()) return null;
      try {
        const ED = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await yD(DD, ED), ED
      } catch (ED) {
        if (function(DD) {
            return DD instanceof DOMException && "AbortError" === DD.name
          }(ED)) return null;
        throw ED
      }
    }

    function VD(DD) {
      return DD.startsWith(".") || sD.has(DD)
    }

    function eD(DD) {
      if (!DD) return !0;
      const ED = DD.split("/");
      for (const aD of ED)
        if ("" === aD || "." === aD || ".." === aD) return !1;
      return !0
    }
    async function bD(DD, ED, aD) {
      for await (const [kD, TD] of DD.entries()) {
        if ("directory" === TD.kind) {
          if (VD(kD)) continue;
          const DD = ED ? `${ED}/${kD}` : kD;
          if (!eD(DD)) continue;
          await bD(TD, DD, aD);
          continue
        }
        const DD = ED ? `${ED}/${kD}` : kD;
        if (!(0, cD.q)(DD) && !(0, mD.b)(DD)) continue;
        const vD = await TD.getFile();
        aD[DD] = (0, mD.b)(DD) ? await HD(vD) : await vD.text()
      }
    }
    async function WD(DD) {
      const ED = {};
      return await bD(DD, "", ED), ED
    }

    function wD(DD) {
      return !(!DD || DD !== DD.trim() || DD.startsWith("/") || DD.includes("\\") || DD.includes("\0")) && eD(DD)
    }
    async function MD(DD, ED, aD) {
      const cD = ED.split("/"),
        mD = cD[cD.length - 1];
      let kD = DD;
      for (let TD = 0; TD < cD.length - 1; TD++) kD = await kD.getDirectoryHandle(cD[TD], {
        create: aD
      });
      return {
        dir: kD,
        fileName: mD
      }
    }
    async function AD(DD, ED, aD) {
      if (!wD(ED)) throw new Error(`Refusing to write unsafe path: ${ED}`);
      const {
        dir: cD,
        fileName: mD
      } = await MD(DD, ED, !0), kD = await cD.getFileHandle(mD, {
        create: !0
      }), TD = await kD.createWritable();
      await TD.write(aD), await TD.close()
    }
    async function PD(DD, ED, aD) {
      const cD = await async function(DD, ED) {
        if (!wD(ED)) return null;
        try {
          const {
            dir: aD,
            fileName: cD
          } = await MD(DD, ED, !1), mD = await aD.getFileHandle(cD), kD = await mD.getFile();
          return await kD.text()
        } catch (aD) {
          if (aD instanceof DOMException && ("NotFoundError" === aD.name || "NotAllowedError" === aD.name)) return null;
          throw aD
        }
      }(DD, ED);
      cD !== aD && await AD(DD, ED, aD)
    }
    async function ND(DD, ED, aD) {
      if (!(0, cD.q)(ED) && !(0, mD.b)(ED)) throw new Error(`Refusing to write non-allowlisted path: ${ED}`);
      if ((0, mD.b)(ED)) {
        if (await QD(DD, ED) === vD) throw new Error(`Move the binary schematic ${ED} outside the linked folder before syncing its placeholder`)
      }
      await AD(DD, ED, aD)
    }
    async function GD(DD, ED) {
      if (!wD(ED)) throw new Error(`Refusing to remove unsafe path: ${ED}`);
      try {
        const {
          dir: aD,
          fileName: cD
        } = await MD(DD, ED, !1);
        await aD.removeEntry(cD)
      } catch (aD) {
        if (aD instanceof DOMException && ("NotFoundError" === aD.name || "NotAllowedError" === aD.name)) return;
        throw aD
      }
    }
    async function tD(DD, ED) {
      if (!wD(ED)) return null;
      try {
        const aD = ED.split("/");
        let cD = DD;
        for (const DD of aD) cD = await cD.getDirectoryHandle(DD);
        return cD
      } catch (aD) {
        if (aD instanceof DOMException && ("NotFoundError" === aD.name || "NotAllowedError" === aD.name)) return null;
        throw aD
      }
    }
    async function KD(DD, ED) {
      if ((0, cD.q)(ED) || (0, mD.b)(ED)) {
        if ((0, mD.b)(ED)) {
          if (await QD(DD, ED) === vD) throw new Error(`Refusing to remove a binary schematic: ${ED}`)
        }
        await GD(DD, ED)
      }
    }
    async function HD(DD) {
      if (DD.size > 64) return vD;
      const ED = await DD.text();
      return Array.from(ED).some((DD => {
        const ED = DD.charCodeAt(0);
        return ED < 9 || ED > 13 && ED < 32 || 65533 === ED
      })) ? vD : ED
    }
    async function QD(DD, ED) {
      try {
        const {
          dir: aD,
          fileName: cD
        } = await MD(DD, ED, !1);
        return await HD(await (await aD.getFileHandle(cD)).getFile())
      } catch (aD) {
        if (aD instanceof DOMException && "NotFoundError" === aD.name) return null;
        throw aD
      }
    }
    async function rD(DD, ED) {
      const aD = await WD(DD);
      for (const cD of Object.keys(aD)) cD in ED || (0, mD.b)(cD) || await KD(DD, cD);
      for (const [kD, TD] of Object.entries(ED))((0, cD.q)(kD) || (0, mD.b)(kD)) && await ND(DD, kD, TD)
    }

    function qD(DD, ED) {
      var aD, cD;
      let mD = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const kD = null !== (aD = mD.debounceMs) && void 0 !== aD ? aD : 300,
        TD = null !== (cD = mD.pollMs) && void 0 !== cD ? cD : 1e3;
      let vD = !1,
        nD = null,
        sD = null,
        ID = null;
      const uD = () => {
          vD || (nD && clearTimeout(nD), nD = setTimeout((() => {
            nD = null, yD()
          }), kD))
        },
        yD = async () => {
          if (!vD) try {
            if (!await FD(DD, "readwrite")) return;
            const aD = await WD(DD);
            vD || ED(aD)
          } catch (aD) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", aD)
          }
        };
      yD();
      const SD = window.FileSystemObserver;
      if (SD) try {
        ID = new SD((() => {
          uD()
        })), ID.observe(DD, {
          recursive: !0
        })
      } catch (CD) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", CD), ID = null
      }
      return ID || (sD = setInterval((() => {
        uD()
      }), TD)), () => {
        vD = !0, nD && clearTimeout(nD), sD && clearInterval(sD), ID && ID.disconnect()
      }
    }
  },
  43068: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => bD
    });
    var cD = aD(1583),
      mD = aD(70),
      kD = aD(85),
      TD = aD(1522),
      vD = aD(1399),
      nD = aD.n(vD),
      sD = aD(2478),
      ID = aD(1911),
      uD = aD(1606),
      yD = aD(2040),
      SD = aD(2345),
      CD = aD(2036),
      FD = aD(2355),
      jD = aD(2007),
      VD = aD(1435);
    const eD = 14;

    function bD(DD) {
      let {
        className: ED,
        triggerElementRef: aD,
        options: vD
      } = DD;
      const {
        t: bD
      } = (0, TD.H)(), [WD, wD] = (0, mD.useState)(!1), [MD, AD] = (0, mD.useState)({
        x: 0,
        y: 0
      }), PD = (0, mD.useRef)(null), ND = vD.filter((DD => !1 !== DD.show)), GD = (0, mD.useRef)(!1);
      return GD.current = ND.length > 0, (0, mD.useEffect)((() => {
        let DD = null;
        const ED = ED => {
            DD = {
              x: ED.clientX,
              y: ED.clientY
            }
          },
          cD = ED => {
            if (null === DD || !(0, CD.d)(DD, ED)) return;
            DD = null, GD.current && (0, FD.j)();
            const aD = eD * (0, sD.getRemInPx)();
            AD({
              x: Math.min(ED.clientX, window.innerWidth - aD - 5),
              y: ED.clientY
            }), wD((DD => !DD))
          },
          mD = DD => {
            var ED;
            null !== (ED = PD.current) && void 0 !== ED && ED.contains(DD.relatedTarget) || wD(!1)
          },
          kD = aD.current;
        return kD.addEventListener("pointerdown", ED), kD.addEventListener("pointerup", cD), kD.addEventListener("mouseleave", mD), () => {
          kD.removeEventListener("pointerdown", ED), kD.removeEventListener("pointerup", cD), kD.removeEventListener("mouseleave", mD)
        }
      }), [aD]), (0, mD.useEffect)((() => {
        if (WD) return (0, SD.c)("pointerdown", (DD => {
          !PD.current || PD.current.contains(DD.target) || aD.current.contains(DD.target) || wD(!1)
        }))
      }), [WD, aD]), (0, mD.useLayoutEffect)((() => {
        if (!WD || !PD.current) return;
        const DD = PD.current.getBoundingClientRect().height,
          ED = Math.max(5, window.innerHeight - DD - 5);
        MD.y > ED && AD({
          x: MD.x,
          y: ED
        })
      }), [WD, MD]), (0, uD.v)("popup", PD, (() => {
        wD(!1)
      }), WD), WD && 0 !== ND.length ? (0, kD.createPortal)((0, VD.jsx)(cD.c, {
        level: 3,
        surface: "raised",
        ref: PD,
        className: nD()("FloatingActions", {
          [ED]: ED
        }),
        style: {
          width: `${eD}rem`,
          top: MD.y,
          left: MD.x
        },
        children: ND.map((DD => {
          let {
            icon: ED,
            text: aD,
            onPointerDown: cD,
            analyticsClick: mD
          } = DD;
          return (0, VD.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: DD => {
              (0, FD.q)(), void 0 !== mD && (0, yD.reportAnalyticsClick)(mD), cD(DD), wD(!1), DD.stopPropagation()
            },
            children: [(0, VD.jsx)(ID.e, {
              name: ED
            }), (0, VD.jsx)("div", {
              children: bD(aD)
            })]
          }, aD)
        }))
      }), (0, jD.b)()) : null
    }
  },
  43073: (DD, ED, aD) => {
    aD.d(ED, {
      e: () => uD
    });
    var cD = aD(2797),
      mD = aD(4989),
      kD = aD(43079),
      TD = aD(43087);
    const vD = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function nD(DD, ED) {
      return async () => function(DD, ED, aD) {
        return null === ED ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : ED.ok ? {
          message: {
            key: vD[DD.type]
          },
          next: aD
        } : {
          message: {
            fromServer: ED.message
          },
          next: null
        }
      }(DD, await (0, kD.h)(DD), ED())
    }

    function sD(DD) {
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
        run: nD({
          type: "ban",
          name: DD
        }, (() => function(DD) {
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
            run: nD({
              type: "unban",
              name: DD
            }, (() => null))
          }
        }(DD)))
      }
    }

    function ID(DD, ED) {
      if (null === DD) return [];
      const aD = [],
        cD = function(DD, ED) {
          var aD, cD;
          return null !== (aD = null !== (cD = DD.here.find((DD => DD.name === ED))) && void 0 !== cD ? cD : DD.away.find((DD => DD.name === ED))) && void 0 !== aD ? aD : null
        }(DD, ED);
      var kD, vD;
      null !== cD && void 0 !== cD && cD.can.kick && aD.push((kD = ED, vD = cD.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: nD({
          type: "kick",
          name: kD
        }, (() => vD ? sD(kD) : null))
      })), null !== cD && void 0 !== cD && cD.can.ban && aD.push(sD(ED));
      const ID = null !== cD && (0, TD.l)(cD).length > 0;
      let uD = "lobbyManageEntry:manageLobby";
      return ID && (uD = "none" === cD.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), aD.push({
        kind: "leave",
        icon: "users-gear",
        text: uD,
        destructive: !1,
        onClick: () => {
          (0, mD.g)({
            page: "players",
            focusName: ED,
            source: ID ? "profile_card_role" : "profile_card"
          })
        }
      }), aD
    }

    function uD(DD) {
      var ED;
      return ID(null !== (ED = cD.e.get("lobbyManage")) && void 0 !== ED ? ED : null, DD)
    }
  },
  43079: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => ID,
      h: () => nD
    });
    var cD = aD(2040),
      mD = aD(2797),
      kD = aD(2772);
    const TD = 1e4;
    let vD = 0;

    function nD(DD) {
      const ED = ++vD;
      return new Promise((aD => {
        const vD = ED => {
            nD(), clearTimeout(sD), !1 === (null === ED || void 0 === ED ? void 0 : ED.ok) && (0, cD.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: DD.type
            }), aD(ED)
          },
          nD = mD.e.subscribe("lobbyManage", (DD => {
            const aD = function(DD, ED) {
              var aD;
              return null !== (aD = null === DD || void 0 === DD ? void 0 : DD.results.find((DD => DD.requestId === ED))) && void 0 !== aD ? aD : null
            }(DD, ED);
            null !== aD && vD(aD)
          })),
          sD = setTimeout((() => {
            vD(null)
          }), TD);
        kD.gameBridge.send("lobbyManage", {
          ...DD,
          requestId: ED
        })
      }))
    }
    const sD = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class ID {
      constructor(DD) {
        let ED = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : nD;
        this.onChange = DD, this.sendAction = ED, this.pending = new Map, this.statuses = new Map
      }
      send(DD, ED, aD) {
        var cD;
        return this.statuses.delete(ED), this.pending.set(ED, (null !== (cD = this.pending.get(ED)) && void 0 !== cD ? cD : 0) + 1), this.sendAction(DD).then((DD => {
          var cD;
          const mD = null !== DD && void 0 !== DD ? DD : {
              requestId: -1,
              ok: !1,
              message: sD
            },
            kD = (null !== (cD = this.pending.get(ED)) && void 0 !== cD ? cD : 1) - 1;
          kD > 0 ? this.pending.set(ED, kD) : this.pending.delete(ED);
          const TD = !mD.ok || mD.message.length > 0 ? mD.message : null === aD ? null : [aD];
          return null !== TD && this.statuses.set(ED, {
            ok: mD.ok,
            text: TD,
            until: Date.now() + 4e3
          }), this.onChange(), mD
        }))
      }
      show(DD, ED) {
        this.statuses.set(DD, {
          ...ED,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(DD) {
        for (const [ED, aD] of this.statuses) aD.until <= DD && this.statuses.delete(ED)
      }
      nextDeadline() {
        let DD = null;
        for (const aD of this.statuses.values()) {
          var ED;
          DD = Math.min(null !== (ED = DD) && void 0 !== ED ? ED : 1 / 0, aD.until)
        }
        return DD
      }
      statusOf(DD, ED) {
        const aD = this.statuses.get(DD);
        return !aD || aD.until <= ED ? null : {
          ok: aD.ok,
          text: aD.text
        }
      }
      isPending(DD) {
        return this.pending.has(DD)
      }
    }
  },
  43087: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => vD,
      g: () => uD,
      j: () => ID,
      l: () => sD,
      m: () => TD,
      p: () => cD,
      r: () => kD
    });
    const cD = 2;

    function mD(DD, ED, aD) {
      const cD = DD.filter((DD => DD.name !== ED)),
        mD = cD.filter((DD => "none" === DD.role)).sort(((DD, ED) => ED.at - DD.at)),
        kD = cD.filter((DD => "none" !== DD.role)).sort(((DD, ED) => aD.indexOf(DD.role) - aD.indexOf(ED.role) || ED.at - DD.at));
      return [...DD.some((DD => DD.name === ED)) && null !== ED ? [ED] : [], ...[...mD, ...kD].map((DD => DD.name))]
    }

    function kD(DD, ED) {
      const aD = DD.banned.map((DD => DD.name)),
        cD = new Set(aD);
      return {
        here: mD(DD.here, ED, DD.roles.map((DD => DD.role))),
        away: DD.away.filter((DD => !cD.has(DD.name))).map((DD => DD.name)),
        banned: aD
      }
    }

    function TD(DD, ED, aD) {
      const cD = new Set([...DD.here, ...DD.away, ...DD.banned]),
        mD = kD(ED, aD),
        TD = ED => {
          const aD = mD[ED].filter((DD => !cD.has(DD)));
          for (const DD of aD) cD.add(DD);
          return [...DD[ED], ...aD]
        };
      return {
        here: TD("here"),
        away: TD("away"),
        banned: TD("banned")
      }
    }

    function vD(DD, ED) {
      const aD = DD.here.find((DD => DD.name === ED));
      if (aD) return {
        section: "here",
        player: aD
      };
      const cD = DD.banned.find((DD => DD.name === ED));
      if (cD) return {
        section: "banned",
        bannedAt: cD.at
      };
      const mD = DD.away.find((DD => DD.name === ED));
      return mD ? {
        section: "away",
        player: mD
      } : {
        section: "gone"
      }
    }
    const nD = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function sD(DD) {
      const ED = DD.can.roles.filter((ED => "none" !== ED || "none" !== DD.role));
      return ED.some((ED => ED !== DD.role)) ? ED : []
    }

    function ID(DD, ED) {
      if ("banned" === DD.section) return {
        ...nD,
        unban: !0
      };
      if ("gone" === DD.section) return nD;
      const {
        player: aD
      } = DD, cD = "here" === DD.section, mD = sD(aD), kD = cD && ED && null !== aD.gamemode && aD.can.gamemode;
      return {
        gamemode: kD,
        roles: mD,
        fixedRole: 0 !== mD.length || "none" === aD.role && !kD ? null : aD.role,
        kick: cD && aD.can.kick,
        ban: aD.can.ban,
        unban: !1
      }
    }

    function uD(DD, ED) {
      return DD.here.filter((DD => DD.name !== ED && "none" === DD.role && DD.can.kick)).length
    }
  },
  43316: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => TD,
      c: () => vD
    });
    var cD = aD(70),
      mD = aD(4967),
      kD = aD(43079);

    function TD() {
      const DD = (0, mD.l)("lobbyManage"),
        [ED, aD] = (0, cD.useReducer)((DD => DD + 1), 0),
        [TD] = (0, cD.useState)((() => new kD.d(aD)));
      return (0, cD.useEffect)((() => {
        const DD = TD.nextDeadline();
        if (null === DD) return;
        const ED = setTimeout((() => {
          TD.expire(Date.now()), aD()
        }), Math.max(0, DD - Date.now()));
        return () => {
          clearTimeout(ED)
        }
      })), (0, cD.useMemo)((() => null === DD ? null : {
        state: DD,
        send: (DD, ED, cD) => {
          const mD = TD.send(DD, ED, null !== cD && void 0 !== cD ? cD : null);
          return aD(), mD
        },
        statusOf: DD => TD.statusOf(DD, Date.now()),
        showStatus: (DD, ED) => {
          TD.show(DD, ED)
        },
        isPending: DD => TD.isPending(DD)
      }), [DD, ED, TD])
    }

    function vD() {
      const [DD, ED] = (0, cD.useState)(new Map);
      return {
        get: ED => DD.get(ED),
        hold: (0, cD.useCallback)(((DD, aD, cD) => {
          ED((ED => new Map(ED).set(DD, aD))), cD.then((() => {
            ED((ED => {
              const aD = new Map(ED);
              return aD.delete(DD), aD
            }))
          }))
        }), [])
      }
    }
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
  39822: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => PD,
      h: () => MD,
      k: () => AD,
      m: () => CD
    });
    var cD = aD(1399),
      mD = aD.n(cD),
      kD = aD(70),
      TD = aD(85),
      vD = aD(1885),
      nD = aD(2012),
      sD = aD(1883),
      ID = aD(1606),
      uD = aD(1522),
      yD = aD(39829),
      SD = aD(1435);

    function CD(DD) {
      const [ED, aD] = (0, kD.useState)((() => (0, yD.o)(DD)));
      return (0, kD.useEffect)((() => (aD((0, yD.o)(DD)), (0, yD.N)((() => {
        aD((0, yD.o)(DD))
      })))), [DD]), ED
    }

    function FD(DD, ED) {
      "function" === typeof DD ? DD(ED) : DD && (DD.current = ED)
    }

    function jD(DD) {
      let {
        tutorial: ED,
        step: aD,
        enabled: cD = !0
      } = DD;
      const mD = CD(ED);
      return cD && mD === aD
    }

    function VD(DD, ED) {
      const aD = (0, yD.r)(DD),
        cD = aD.indexOf(ED);
      return !aD.slice(cD + 1).some((ED => (0, yD.x)(DD, ED)))
    }

    function eD(DD, ED, aD, cD) {
      let {
        tutorial: mD,
        step: kD,
        waitForClick: TD = !1,
        onPrevious: vD
      } = DD;
      const nD = ED && (0, yD.t)(mD, kD),
        sD = ED && !VD(mD, kD),
        uD = TD ? cD : aD;
      let SD = null;
      nD ? SD = () => {
        null === vD || void 0 === vD || vD(), (0, yD.s)(mD, kD)
      } : sD && (SD = () => {
        (0, yD.k)(mD)
      }), (0, ID.v)("popup", null !== uD && void 0 !== uD ? uD : aD, SD, ED && null !== uD, null, nD ? void 0 : "controller:menusSkipTutorial")
    }

    function bD(DD) {
      let {
        tutorial: ED,
        step: aD,
        text: cD,
        waitForClick: mD = !1,
        onPrevious: kD
      } = DD;
      const {
        t: TD
      } = (0, uD.H)(), vD = VD(ED, aD);
      return (0, SD.jsxs)(SD.Fragment, {
        children: [(0, SD.jsx)("div", {
          className: "TutorialStepText",
          children: cD
        }), (0, SD.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, yD.t)(ED, aD) && (0, SD.jsx)(nD.i, {
            className: "TutorialStepButton",
            onClick: () => {
              null === kD || void 0 === kD || kD(), (0, yD.s)(ED, aD)
            },
            children: TD("tutorial:back")
          }), !mD && (0, SD.jsx)(nD.h, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, yD.f)(aD)
            },
            padDefaultFocus: !0,
            children: TD(vD ? "tutorial:done" : "tutorial:next")
          }), !vD && (0, SD.jsx)(nD.i, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, yD.k)(ED)
            },
            children: TD("tutorial:skip")
          })]
        })]
      })
    }
    const WD = 6;

    function wD(DD) {
      let {
        rect: ED,
        margin: aD
      } = DD;
      const cD = Math.max(0, ED.top - aD),
        mD = ED.bottom + aD,
        kD = Math.max(0, ED.left - aD),
        TD = ED.right + aD;
      return (0, SD.jsxs)(SD.Fragment, {
        children: [(0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: cD
          }
        }), (0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: mD,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: cD,
            left: 0,
            width: kD,
            height: mD - cD
          }
        }), (0, SD.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: cD,
            left: TD,
            right: 0,
            height: mD - cD
          }
        })]
      })
    }

    function MD(DD) {
      let {
        target: ED,
        placement: aD,
        boxRef: cD,
        className: nD,
        spotlight: ID = !0,
        spotlightMargin: uD = WD,
        children: yD
      } = DD;
      const {
        getArrowProps: CD,
        getTooltipProps: FD,
        setTooltipRef: jD,
        setTriggerRef: VD,
        update: eD
      } = (0, vD.c)({
        placement: aD,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, uD]
      });
      (0, kD.useLayoutEffect)((() => {
        VD(ED)
      }), [ED, VD]);
      const bD = function(DD, ED) {
        const [aD, cD] = (0, kD.useState)(null);
        return (0, kD.useEffect)((() => {
          if (!ED || !DD) return void cD(null);
          let aD = 0,
            mD = null;
          const kD = () => {
            const ED = DD.getBoundingClientRect();
            mD && ED.left === mD.left && ED.top === mD.top && ED.width === mD.width && ED.height === mD.height || (mD = ED, cD(ED)), aD = requestAnimationFrame(kD)
          };
          return kD(), () => {
            cancelAnimationFrame(aD)
          }
        }), [DD, ED]), aD
      }(ED, ID);
      (0, kD.useEffect)((() => {
        null === eD || void 0 === eD || eD()
      }), [bD, eD]), (0, kD.useEffect)((() => {
        if (ID || !ED || !eD) return;
        const DD = new ResizeObserver((() => {
          eD()
        }));
        return DD.observe(ED), ED.parentElement && DD.observe(ED.parentElement), () => {
          DD.disconnect()
        }
      }), [ED, ID, eD]), (0, kD.useEffect)((() => {
        ID && (null === ED || void 0 === ED || ED.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [ED, ID]);
      const MD = (0, kD.useCallback)((DD => {
        jD(DD), cD && (cD.current = DD)
      }), [jD, cD]);
      return (0, TD.createPortal)((0, SD.jsxs)(SD.Fragment, {
        children: [bD && (0, SD.jsx)(wD, {
          rect: bD,
          margin: uD
        }), (0, SD.jsxs)("div", {
          ref: MD,
          ...FD({
            className: mD()("tooltip-container SmallTextLight TutorialStep", nD)
          }),
          children: [yD, (0, SD.jsx)("div", {
            ...CD({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, sD.k)())
    }
    const AD = (0, kD.forwardRef)((function(DD, ED) {
      let {
        placement: aD = "right",
        children: cD,
        ...mD
      } = DD;
      const TD = jD(mD),
        vD = (0, kD.useRef)(null),
        nD = (0, kD.useRef)(null);
      eD(mD, TD, vD, nD);
      const [sD, ID] = (0, kD.useState)(null), uD = cD.ref, yD = (0, kD.useCallback)((DD => {
        nD.current = DD, ID(DD), FD(ED, DD), FD(uD, DD)
      }), [ED, uD]);
      return (0, SD.jsxs)(SD.Fragment, {
        children: [(0, kD.cloneElement)(cD, {
          ref: yD
        }), TD && (0, SD.jsx)(MD, {
          target: sD,
          placement: aD,
          boxRef: vD,
          children: (0, SD.jsx)(bD, {
            ...mD
          })
        })]
      })
    }));

    function PD(DD) {
      const ED = jD(DD),
        aD = (0, kD.useRef)(null);
      return eD(DD, ED, aD, null), ED ? (0, TD.createPortal)((0, SD.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, SD.jsx)("div", {
          ref: aD,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, SD.jsx)(bD, {
            ...DD
          })
        })
      }), (0, sD.k)()) : null
    }
  },
  43269: (DD, ED, aD) => {
    aD.d(ED, {
      d: () => TD
    });
    var cD = aD(2803),
      mD = aD(2797),
      kD = aD(2772);

    function TD() {
      var DD, ED;
      const aD = null === (DD = mD.e.get("shopInfo")) || void 0 === DD || null === (ED = DD[cD.m]) || void 0 === ED ? void 0 : ED.items[cD.p];
      !aD || aD.hidden ? kD.gameBridge.send("sendChatMessage", {
        eu: "//export",
        channelName: null
      }) : kD.gameBridge.send("buyShopItem", {
        categoryKey: cD.m,
        itemKey: cD.p,
        userInput: ""
      })
    }
  },
  39829: (DD, ED, aD) => {
    aD.d(ED, {
      B: () => JD,
      E: () => RD,
      I: () => XD,
      K: () => BD,
      N: () => oD,
      d: () => nD,
      f: () => KD,
      i: () => vD,
      k: () => qD,
      o: () => GD,
      r: () => MD,
      s: () => rD,
      t: () => QD,
      x: () => ND
    });
    var cD = aD(44);
    const mD = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      kD = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      TD = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      vD = kD.filter((DD => "docsButton" !== DD)),
      nD = TD.filter((DD => "aiHelperButton" !== DD)),
      sD = "codeEditorTutorials",
      ID = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      uD = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let yD = null,
      SD = null;
    const CD = new Set,
      FD = new Set;
    let jD = null;
    const VD = new Set,
      eD = new Set;

    function bD() {
      eD.forEach((DD => {
        DD()
      }))
    }

    function WD() {
      if (!yD) {
        const DD = cD.h.getItem(sD);
        yD = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof DD && null !== DD ? DD : {}
        }
      }
      return yD
    }

    function wD(DD) {
      const ED = WD();
      ED[DD] || (yD = {
        ...ED,
        [DD]: !0
      }, cD.h.setItem(sD, yD))
    }

    function MD(DD) {
      return "docsOverview" === DD ? kD : "aiHelperOverview" === DD ? TD : SD ? mD[SD] : []
    }

    function AD(DD) {
      return ("worldCodeButton" !== DD || !WD().worldCodeIntroShown) && !VD.has(DD)
    }

    function PD(DD) {
      var ED;
      return (null === (ED = jD) || void 0 === ED ? void 0 : ED.name) === DD ? jD.stepsDone : CD
    }

    function ND(DD, ED) {
      if (! function(DD) {
          return jD ? jD.name === DD : "welcome" === DD
        }(DD) || !AD(ED) || PD(DD).has(ED)) return !1;
      if (jD) return !0;
      const aD = ID[ED];
      return aD ? !WD()[aD] || FD.has(ED) : !WD()[uD[DD]]
    }

    function GD(DD) {
      var ED;
      return null !== (ED = MD(DD).find((ED => ND(DD, ED)))) && void 0 !== ED ? ED : null
    }

    function tD(DD) {
      var ED;
      wD(uD[DD]), (null === (ED = jD) || void 0 === ED ? void 0 : ED.name) === DD && (jD = null)
    }

    function KD(DD) {
      const ED = (jD ? [jD.name] : ["welcome", "docsOverview"]).find((ED => GD(ED) === DD));
      if (!ED) return;
      PD(ED).add(DD);
      const aD = ID[DD];
      aD && (wD(aD), jD || FD.add(DD)), null === GD(ED) && tD(ED), bD()
    }

    function HD(DD, ED) {
      const aD = MD(DD),
        cD = PD(DD);
      for (let mD = aD.indexOf(ED) - 1; mD >= 0; mD--)
        if (cD.has(aD[mD]) && AD(aD[mD])) return aD[mD];
      return null
    }

    function QD(DD, ED) {
      return null !== HD(DD, ED)
    }

    function rD(DD, ED) {
      const aD = HD(DD, ED);
      aD && (PD(DD).delete(aD), bD())
    }

    function qD(DD) {
      tD(DD), "welcome" === DD && MD("welcome").forEach((DD => {
        const ED = ID[DD];
        ED && wD(ED)
      })), bD()
    }

    function BD(DD) {
      jD = {
        name: DD,
        stepsDone: new Set
      }, bD()
    }

    function JD() {
      (jD || 0 !== CD.size || 0 !== FD.size) && (jD = null, CD.clear(), FD.clear(), bD())
    }

    function RD(DD, ED) {
      const aD = ED ? DD : SD === DD ? null : SD;
      aD !== SD && (SD = aD, bD())
    }

    function XD(DD, ED) {
      VD.has(DD) === ED && (ED ? VD.delete(DD) : VD.add(DD), bD())
    }

    function oD(DD) {
      return eD.add(DD), () => {
        eD.delete(DD)
      }
    }
  },
  42448: (DD, ED, aD) => {
    aD.d(ED, {
      A: () => ID,
      E: () => uD,
      H: () => bD,
      I: () => VD,
      M: () => eD,
      N: () => wD,
      e: () => mD,
      f: () => CD,
      j: () => TD,
      l: () => FD,
      n: () => WD,
      r: () => yD,
      u: () => MD,
      x: () => kD
    });
    var cD = aD(2722);
    const mD = [{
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

    function kD(DD) {
      return (0, cD.o)(DD.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function TD(DD, ED) {
      const {
        numLines: aD,
        charsPerLine: cD
      } = mD[ED];
      return PD(DD, aD, cD, !1)
    }
    const vD = 7 / 8,
      nD = .25,
      sD = 8;

    function ID(DD, ED) {
      return {
        width: Math.min(DD, sD) - 2 * nD,
        height: Math.min(ED, sD) - 2 * nD
      }
    }

    function uD(DD, ED, aD) {
      const cD = ID(DD, ED),
        {
          numLines: kD,
          charsPerLine: TD
        } = mD[aD];
      return {
        numLines: Math.max(1, Math.floor(kD / vD * cD.height)),
        charsPerLine: Math.max(1, Math.floor(TD * cD.width))
      }
    }

    function yD(DD, ED, aD, cD) {
      const {
        numLines: mD,
        charsPerLine: kD
      } = uD(aD, cD, ED);
      return PD(DD, mD, kD, !1)
    }
    const SD = Math.max(...mD.map(((DD, ED) => {
        const {
          numLines: aD,
          charsPerLine: cD
        } = uD(sD, sD, ED);
        return aD * (3 * cD + 1)
      }))),
      CD = (Math.max(17e3, SD + 1e3), 32e3);

    function FD(DD) {
      return DD.slice(0, CD)
    }
    const jD = 512e3,
      VD = 64,
      eD = jD;

    function bD(DD) {
      const ED = Math.max(0, eD - DD);
      return Math.min(jD, ED)
    }

    function WD(DD, ED) {
      return DD.slice(0, bD(ED))
    }
    const wD = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      zu: {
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

    function MD(DD, ED) {
      const {
        numLines: aD,
        charsPerLine: cD
      } = wD[ED];
      return PD(DD, aD, cD, !1)
    }

    function AD(DD, ED) {
      var aD;
      return (null !== (aD = DD.codePointAt(ED)) && void 0 !== aD ? aD : 0) > 65535
    }

    function PD(DD, ED, aD, cD, mD) {
      (mD || cD) && (DD = DD.slice(0, null !== mD && void 0 !== mD ? mD : ED * aD));
      const kD = DD.split("\n");
      if (kD.length > ED && kD.splice(ED, kD.length - ED), !cD)
        for (let TD = 0; TD < kD.length; TD++) {
          const DD = kD[TD];
          if (DD.length > aD) {
            const cD = aD > 1 && AD(DD, aD - 1) ? aD - 1 : aD;
            kD[TD] = DD.substring(0, cD), kD.length < ED && kD.splice(TD + 1, 0, DD.substring(cD))
          }
        }
      return kD.join("\n")
    }
  },
  43348: (DD, ED, aD) => {
    function cD(DD, ED) {
      return null === DD || null === ED ? DD === ED : DD[0] === ED[0] && DD[1] === ED[1] && DD[2] === ED[2]
    }

    function mD(DD) {
      return [DD[0] + .5, DD[1] + .5, DD[2] + .5]
    }
    aD.d(ED, {
      c: () => mD,
      d: () => cD
    })
  },
  43275: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      e: () => vD
    });
    const cD = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      mD = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      kD = {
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
      TD = {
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
      vD = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: cD.files,
          dependencies: cD.dependencies,
          bundledSource: cD.bundledSource,
          types: cD.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: mD.files,
          dependencies: mD.dependencies,
          bundledSource: mD.bundledSource,
          types: mD.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: kD.files,
          dependencies: kD.dependencies,
          bundledSource: kD.bundledSource,
          types: kD.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: TD.files,
          dependencies: TD.dependencies,
          bundledSource: TD.bundledSource,
          types: TD.types
        }
      };

    function nD(DD) {
      const ED = [],
        aD = new Set,
        cD = DD => {
          if (aD.has(DD)) return;
          const mD = vD[DD];
          if (mD) {
            aD.add(DD);
            for (const DD of mD.dependencies) cD(DD);
            ED.push(DD)
          }
        };
      for (const mD of DD) cD(mD);
      return ED
    }
  },
  43290: (DD, ED, aD) => {
    aD.d(ED, {
      c: () => nD,
      d: () => vD,
      g: () => TD,
      j: () => kD,
      l: () => sD,
      m: () => ID,
      q: () => CD,
      t: () => SD,
      x: () => yD
    });
    var cD = aD(727);
    const mD = ["quickjs", "ses"];

    function kD(DD) {
      return mD.includes(DD)
    }

    function TD(DD) {
      return DD === cD.g || DD === cD.j
    }

    function vD(DD, ED) {
      return DD === cD.g && ED === cD.j || DD === cD.j && ED === cD.g
    }

    function nD(DD) {
      const ED = cD.j in DD,
        aD = cD.g in DD;
      return ED && aD ? null : ED ? cD.j : aD ? cD.g : null
    }

    function sD(DD, ED, aD) {
      const cD = `${ED}/`;
      return DD.filter((DD => DD.startsWith(cD))).map((DD => [DD, `${aD}/${DD.slice(cD.length)}`]))
    }

    function ID(DD, ED) {
      let aD = 0;
      for (const [cD, mD] of Object.entries(DD)) cD !== ED && (aD += mD.length);
      return aD
    }
    const uD = "@plugins/";

    function yD(DD) {
      return `${uD}${DD}`
    }

    function SD(DD, ED) {
      return `/node_modules/@plugins/${DD}/${ED}`
    }

    function CD(DD) {
      if (!DD.startsWith(uD)) return null;
      const ED = DD.slice(uD.length);
      return function(DD) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(DD)
      }(ED) ? ED : null
    }
  },
  43299: (DD, ED, aD) => {
    aD.d(ED, {
      b: () => vD,
      e: () => mD,
      h: () => TD,
      i: () => nD,
      m: () => kD
    });
    var cD = aD(4958);
    const mD = 5,
      kD = "[SCHEMATIC]",
      TD = 1024e4;

    function vD(DD) {
      return DD.endsWith(".bloxdschem") && (0, cD.q)(DD.slice(0, -11) + ".ts") && DD.length <= 64
    }

    function nD(DD) {
      return Object.fromEntries(Object.keys(DD).map((DD => [DD, kD])))
    }
  },
  43092: () => {}
};
Object.freeze(modules);
for (const DD in modules) Object.freeze(modules[DD]);