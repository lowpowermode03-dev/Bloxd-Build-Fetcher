export const id = 270;
export const ids = [270];
export const modules = {
  43096: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => jm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(3931),
      Bm = Um(17),
      Pm = Um(3308),
      Lm = Um(3387),
      Fm = Um(2746),
      hm = Um(14),
      bm = Um(2660),
      am = Um(43099),
      km = Um(3431),
      Rm = Um(3935),
      lm = Um(3824),
      Im = Um(3763),
      Nm = Um(3757),
      sm = Um(3846),
      pm = Um(43107),
      Mm = Um(3280),
      Km = Um(2755),
      Qm = Um(43124);
    const qm = 15e3,
      cm = 6e4;
    Um(43131);
    var Xm = Um(1361);

    function tm(mm) {
      for (let Um = mm.length - 1; Um >= 0; Um--) {
        const dm = "string" === typeof(Hm = mm[Um]) ? Hm : "str" in Hm && "string" === typeof Hm.str ? Hm.str : "";
        if ("" !== dm.trim()) return dm
      }
      var Hm;
      return ""
    }

    function jm(mm) {
      let {
        messages: Hm,
        reportedPlayers: Um,
        linesLimited: xm = !1
      } = mm;
      const Am = function(mm, Hm) {
        const [Um, xm] = (0, dm.useState)(null), [Am, Dm] = (0, dm.useState)(0);
        (0, dm.useEffect)((() => {
          if (Hm) return (0, Qm.l)((() => {
            xm(performance.now())
          }))
        }), [Hm]);
        const Bm = performance.now(),
          Pm = null !== Um && Bm - Um < cm,
          Lm = Math.min(Pm ? 6 : 3, mm.length);
        let Fm = 0;
        for (; Fm < Lm && Bm - mm[Fm].receivedAt < qm;) Fm++;
        const hm = Fm > 0 ? mm[Fm - 1].receivedAt + qm : 1 / 0,
          bm = Math.min(hm, Pm ? Um + cm : 1 / 0);
        return (0, dm.useEffect)((() => {
          if (!Hm || bm === 1 / 0) return;
          const mm = setTimeout((() => {
            Dm((mm => mm + 1))
          }), Math.max(0, Math.ceil(bm - performance.now())));
          return () => {
            clearTimeout(mm)
          }
        }), [Hm, bm, Am]), Hm ? Fm : void 0
      }(Hm, xm);
      return (0, Xm.jsx)(Xm.Fragment, {
        children: Hm.map(((mm, Hm) => (0, Xm.jsx)(Zm, {
          message: mm,
          reportedPlayers: Um,
          hidden: void 0 !== Am && Hm >= Am
        }, mm.clientChatMsgId)))
      })
    }
    const Zm = (0, dm.memo)((function(mm) {
      var Hm;
      let {
        message: Um,
        reportedPlayers: xm,
        hidden: Qm
      } = mm;
      const qm = (0, dm.useRef)(null),
        [cm] = (0, dm.useState)(Mm.i),
        jm = (0, dm.useRef)(!1);
      jm.current ||= Qm;
      const {
        author: Zm
      } = Um, Cm = null === Zm || void 0 === Zm ? void 0 : Zm.id, nm = null !== (Hm = null === Zm || void 0 === Zm ? void 0 : Zm.name) && void 0 !== Hm ? Hm : void 0, om = (0, Fm.e)(nm), zm = null !== Zm && void 0 !== Zm && Zm.profileEffect ? km.f[Zm.profileEffect] : void 0, Jm = null !== Zm && !Zm.local, {
        worldCodeLineId: um
      } = Um, Tm = (0, Km.g)("hiddenPlayerNames", (mm => (0, Rm.m)(Jm, nm, mm))), em = null === Um.serverChatMsgId || null === Zm ? null : {
        text: tm(Um.content),
        hiddenFromReplay: Um.hiddenFromReplay,
        serverChatMsgId: Um.serverChatMsgId,
        authorId: Zm.id
      }, Sm = (0, Lm.i)(Jm && null !== nm && void 0 !== nm ? nm : null), rm = (0, Nm.f)(qm);
      (0, dm.useEffect)((() => () => {
        Nm.d.closeIfOwner(qm)
      }), []);
      const gm = null !== Zm && null !== um,
        ym = [];
      Jm && null !== em && !xm.includes(Cm) && ym.push({
        icon: "flag",
        text: gm ? "general:reportPlayer" : "general:report",
        onClick: () => {
          Bm.l.Oh("OpenReportMenu", {
            playerEId: Cm,
            playerName: nm,
            BB: em,
            serverChatMsgId: em.serverChatMsgId
          })
        }
      }), null !== um && ym.push({
        icon: "flag",
        text: gm ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          Bm.l.Oh("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            BB: {
              text: (0, Dm.h)(Um.content),
              hiddenFromReplay: Um.hiddenFromReplay
            },
            serverChatMsgId: um
          })
        }
      });
      const Em = Jm && void 0 !== nm ? (0, sm.b)(Sm, nm, em) : [];
      return (0, Xm.jsxs)("div", {
        ref: qm,
        className: Am()("MessageWrapper", {
          ChatMsgSelectWrapper: Cm,
          Still: cm || jm.current,
          HiddenLine: Qm
        }),
        "data-replay-hidden": Um.hiddenFromReplay ? "" : void 0,
        onContextMenu: Tm ? mm => {
          (0, lm.d)(qm, mm, {
            ...(0, Rm.l)(Cm, nm),
            showLocation: !1,
            status: null,
            extraActions: ym,
            moderationActions: (0, pm.d)(nm),
            friendRequestSource: "chat"
          }, hm.d.get("isTouchScreen"))
        } : void 0,
        onPointerDown: Tm ? mm => {
          (0, Im.b)(mm, (() => (0, Rm.l)(Cm, nm).playerSocialPreview))
        } : void 0,
        children: [zm && (0, Xm.jsx)(zm, {
          className: "ChatMessageBackground",
          simple: !0
        }), (Jm || null !== um) && !rm && (0, Xm.jsx)(am.b, {
          className: "ChatFloatingActions",
          triggerElementRef: qm,
          options: [...ym.map((mm => {
            let {
              icon: Hm,
              text: Um,
              onClick: dm
            } = mm;
            return {
              icon: Hm,
              text: Um,
              onPointerDown: dm
            }
          })), ...Em, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: mm => {
              (0, Pm.k)(nm, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: Tm && "blocked" !== Sm
          }]
        }), (0, Xm.jsx)(bm.d, {
          text: Um.content,
          friendBadgeFor: om ? nm : void 0
        }, Um.clientChatMsgId)]
      }, Um.clientChatMsgId)
    }))
  },
  43273: (mm, Hm, Um) => {
    Um.r(Hm), Um.d(Hm, {
      CodeEditor: () => Lx
    });
    var dm = Um(50),
      xm = Um(6100),
      Am = Um(17),
      Dm = Um(1934),
      Bm = Um(2704),
      Pm = Um(43282),
      Lm = Um(43298),
      Fm = Um(2755),
      hm = Um(4221),
      bm = Um(1385),
      am = Um(1544),
      km = Um(7639),
      Rm = Um(4965),
      lm = Um(1946),
      Im = Um(92),
      Nm = Um(2672),
      sm = Um(1957),
      pm = Um(1319),
      Mm = Um.n(pm),
      Km = Um(1471),
      Qm = Um(780),
      qm = Um(793),
      cm = Um(4963),
      Xm = Um(43312),
      tm = Um(144),
      jm = Um(42467),
      Zm = Um(151),
      Cm = Um(1844),
      nm = Um(1820),
      om = Um(1814),
      zm = Um(3734),
      Jm = Um(1361);

    function um(mm) {
      let {
        peers: Hm
      } = mm;
      const [Um, xm] = (0, dm.useState)(null), Am = (0, Fm.h)("players"), Dm = (0, dm.useRef)(Hm);
      Hm.length > 0 && (Dm.current = Hm);
      const Bm = Dm.current;
      return 0 === Bm.length ? null : (0, Jm.jsx)("div", {
        className: "CodeEditorPresence",
        children: Bm.map((mm => {
          var Hm, dm;
          const Dm = null !== (Hm = null === (dm = Am.byId[mm.playerId]) || void 0 === dm ? void 0 : dm.cosmetics) && void 0 !== Hm ? Hm : {};
          return (0, Jm.jsxs)("div", {
            className: Mm()("PresenceIcon", {
              Viewer: !mm.isEditor
            }),
            style: {
              backgroundColor: mm.colour
            },
            onMouseEnter: () => {
              xm(mm.playerId)
            },
            onMouseLeave: () => {
              xm(null)
            },
            children: [(0, Jm.jsx)(zm.c, {
              cosmetics: Dm
            }), Um === mm.playerId && (0, Jm.jsx)("div", {
              className: "PresenceTooltip",
              style: {
                backgroundColor: mm.colour
              },
              children: mm.playerName
            })]
          }, mm.playerId)
        }))
      })
    }
    var Tm = Um(1111),
      em = Um(43302),
      Sm = Um(43099),
      rm = Um(43321);

    function gm(mm) {
      const Hm = mm.split("/"),
        Um = [];
      for (let dm = 1; dm < Hm.length; dm++) Um.push(Hm.slice(0, dm).join("/"));
      return Um
    }

    function ym(mm) {
      return mm.slice(mm.lastIndexOf("/") + 1)
    }
    var Em = Um(43307);
    const Vm = (0, dm.memo)((function(mm) {
      var Hm;
      let {
        files: Um,
        activePath: xm,
        canEdit: Am,
        directoryLinked: Dm,
        pluginNames: Bm,
        activePluginName: Pm,
        activePluginFile: Lm,
        onSelect: Fm,
        onSelectPlugin: hm,
        onCreate: bm,
        onRename: am,
        onRenameFolder: km,
        onDelete: Rm,
        onToggleDirectorySync: Im,
        schematics: Nm,
        onManageSchematic: sm
      } = mm;
      const {
        t: pm
      } = (0, Km.I)(), Mm = null !== (Hm = (0, Xm.e)(Um)) && void 0 !== Hm ? Hm : qm.f, Qm = Object.keys(Um), [tm, Zm] = (0, dm.useState)((() => new Set)), nm = function(mm, Hm, Um) {
        const dm = {
          folders: new Map,
          files: []
        };
        for (const Dm of mm) {
          if (Dm === Hm) continue;
          let mm = dm;
          for (const Hm of gm(Dm)) {
            let Um = mm.folders.get(Hm);
            Um || (Um = {
              folders: new Map,
              files: []
            }, mm.folders.set(Hm, Um)), mm = Um
          }
          mm.files.push(Dm)
        }
        const xm = [];
        mm.includes(Hm) && xm.push({
          kind: "file",
          path: Hm,
          name: ym(Hm),
          depth: 0
        });
        const Am = (mm, Hm) => {
          const dm = [...mm.folders.entries()].sort(((mm, Hm) => {
            let [Um] = mm, [dm] = Hm;
            return Um.localeCompare(dm)
          }));
          for (const [Dm, Bm] of dm) {
            const mm = Um.has(Dm);
            xm.push({
              kind: "folder",
              path: Dm,
              name: ym(Dm),
              depth: Hm,
              collapsed: mm
            }), mm || Am(Bm, Hm + 1)
          }
          mm.files.sort(((mm, Hm) => mm.localeCompare(Hm)));
          for (const Um of mm.files) xm.push({
            kind: "file",
            path: Um,
            name: ym(Um),
            depth: Hm
          })
        };
        return Am(dm, 0), xm
      }(Qm, Mm, tm);
      (0, dm.useEffect)((() => {
        Zm((mm => {
          const Hm = new Set(mm);
          let Um = !1;
          for (const dm of gm(xm)) Um = Hm.delete(dm) || Um;
          return Um ? Hm : mm
        }))
      }), [xm]);
      const zm = Qm.length >= jm.B,
        um = (mm, Hm) => {
          if (mm.length > cm.s) return `Path must be at most ${cm.s} characters`;
          if (!(0, cm.q)(mm)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === mm) return "index.d.ts cannot be the world-code entry";
          const dm = !!Hm && (0, Xm.h)(Hm, mm);
          if (Hm && (0, Xm.i)(Hm) && !dm) return `Cannot rename ${Hm} (only swapping ${qm.f} and ${qm.i} is allowed)`;
          if (mm in Um) return "A file with that path already exists";
          if ((0, Xm.i)(mm) && !dm) {
            if ((mm === qm.f ? qm.i : qm.f) in Um) return `World code cannot have both ${qm.f} and ${qm.i}`
          }
          return null
        },
        Tm = mm => {
          om.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === mm ? void 0 : `${mm}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Em.d}`,
            validate: mm => um(mm)
          }).getResult().then((mm => {
            "notificationTornDown" !== mm && null !== mm && "submit" === mm.type && bm(mm.value)
          }))
        },
        Sm = mm => {
          om.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: mm,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Em.d}`,
            validate: Hm => Hm === mm ? "That is already the file's path" : um(Hm, mm)
          }).getResult().then((Hm => {
            "notificationTornDown" !== Hm && null !== Hm && "submit" === Hm.type && am(mm, Hm.value)
          }))
        },
        Vm = mm => {
          const Hm = mm => mm.replace(/\/+$/, "");
          om.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: mm,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${Em.d}`,
            validate: Um => {
              const dm = Hm(Um);
              if (dm === mm) return "That is already the folder's path";
              for (const [Hm, xm] of(0, Xm.o)(Qm, mm, dm)) {
                const mm = um(xm, Hm);
                if (null !== mm) return mm
              }
              return null
            }
          }).getResult().then((Um => {
            "notificationTornDown" !== Um && null !== Um && "submit" === Um.type && km(mm, Hm(Um.value))
          }))
        },
        Wm = mm => {
          om.NotificationProvider.showPromptPopup({
            title: "codeEditor:deleteFile",
            subtitle: "codeEditor:deleteFileConfirm",
            textOpts: {
              subtitle: {
                path: mm
              }
            },
            confirmText: "general:delete",
            tone: "destructive",
            cancelText: "general:cancel",
            middleScreenPopupContainerClassName: Em.d
          }).getResult().then((Hm => {
            !0 === Hm && Rm(mm)
          }))
        };
      return (0, Jm.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, Jm.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, Jm.jsx)("span", {
            children: "Files"
          }), Am && !zm && (0, Jm.jsx)(lm.k, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              Tm()
            },
            children: (0, Jm.jsx)(Cm.d, {
              name: "plus"
            })
          })]
        }), (0, Jm.jsxs)("div", {
          className: "FileTreeList",
          children: [nm.map((mm => {
            const Hm = mm.path;
            if ("folder" === mm.kind) return (0, Jm.jsx)(fm, {
              path: Hm,
              name: mm.name,
              depth: mm.depth,
              collapsed: mm.collapsed,
              onToggle: () => {
                var mm;
                mm = Hm, Zm((Hm => {
                  const Um = new Set(Hm);
                  return Um.delete(mm) || Um.add(mm), Um
                }))
              },
              canCreate: Am && !zm,
              canRename: Am,
              onCreate: Tm,
              onRename: Vm
            }, `folder:${Hm}`);
            const dm = (0, Xm.i)(Hm),
              Dm = qm.f in Um && qm.i in Um,
              Bm = !dm || Dm,
              Lm = null === Pm && Hm === xm;
            return (0, Jm.jsx)(wm, {
              path: Hm,
              label: mm.name,
              depth: mm.depth,
              isActive: Lm,
              canRename: Am,
              onSelect: Fm,
              onRename: Sm,
              onDelete: Wm,
              canDelete: Bm && Am
            }, Hm)
          })), (0, Jm.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, Jm.jsxs)("span", {
              children: ["Schematics (", Object.keys(Nm).length, "/", rm.d, ")"]
            }), Am && (0, Jm.jsx)(lm.k, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(Nm).length >= rm.d,
              onClick: () => {
                sm("")
              },
              children: (0, Jm.jsx)(Cm.d, {
                name: "plus"
              })
            })]
          }), Object.keys(Nm).sort().map((mm => (0, Jm.jsx)(wm, {
            path: mm,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: sm
          }, mm))), Bm.length > 0 && (0, Jm.jsxs)(Jm.Fragment, {
            children: [(0, Jm.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, Jm.jsx)("span", {
                children: "Plugins"
              })
            }), Bm.map((mm => {
              var Hm;
              const Um = em.g[mm],
                dm = Object.keys(null !== (Hm = null === Um || void 0 === Um ? void 0 : Um.files) && void 0 !== Hm ? Hm : {
                  "index.ts": ""
                }).sort(((mm, Hm) => "index.ts" === mm ? -1 : "index.ts" === Hm ? 1 : mm.localeCompare(Hm)));
              return (0, Jm.jsxs)("div", {
                children: [(0, Jm.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, Xm.z)(mm)
                }), dm.map((Hm => (0, Jm.jsx)(wm, {
                  path: Hm,
                  nested: !0,
                  isActive: Pm === mm && Lm === Hm,
                  canRename: !1,
                  onSelect: () => {
                    hm(mm, Hm)
                  },
                  canDelete: !1
                }, Hm)))]
              }, mm)
            }))]
          })]
        }), (0, Jm.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, Jm.jsx)(lm.d, {
            className: "FileTreeFooterButton",
            onClick: Im,
            children: pm(Dm ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function Wm(mm) {
      return mm > 0 ? {
        className: "Indented",
        style: {
          "--tree-depth": mm
        }
      } : {
        className: void 0,
        style: void 0
      }
    }

    function Om(mm) {
      let {
        depth: Hm
      } = mm;
      return (0, Jm.jsx)(Jm.Fragment, {
        children: Array.from({
          length: Hm
        }, ((mm, Hm) => (0, Jm.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": Hm
          }
        }, Hm)))
      })
    }

    function fm(mm) {
      let {
        path: Hm,
        name: Um,
        depth: dm,
        collapsed: xm,
        onToggle: Am,
        canCreate: Dm,
        canRename: Bm,
        onCreate: Pm,
        onRename: Lm
      } = mm;
      const Fm = [];
      Dm && Fm.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          Pm(Hm)
        }
      }), Bm && Fm.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          Lm(Hm)
        }
      });
      const hm = Wm(dm);
      return (0, Jm.jsxs)("div", {
        className: Mm()("FileTreeItem FileTreeFolder", hm.className),
        style: hm.style,
        children: [(0, Jm.jsx)(Om, {
          depth: dm
        }), (0, Jm.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !xm,
          onClick: Am,
          children: [(0, Jm.jsx)(Cm.d, {
            className: "FileTreeFolderCaret",
            name: xm ? "caret-right" : "caret-down"
          }), (0, Jm.jsx)(Cm.d, {
            className: "FileTreeFolderIcon",
            name: xm ? "folder" : "folder-open"
          }), Um]
        }), (0, Jm.jsx)(Gm, {
          path: Hm,
          actions: Fm
        })]
      })
    }

    function Gm(mm) {
      let {
        path: Hm,
        actions: Um
      } = mm;
      const xm = (0, dm.useRef)(null);
      return 0 === Um.length ? null : (0, Jm.jsxs)("div", {
        ref: xm,
        className: "FileTreeItemActions",
        children: [(0, Jm.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${Hm}`,
          children: (0, Jm.jsx)(Cm.d, {
            name: "ellipsis"
          })
        }), (0, Jm.jsx)(Sm.b, {
          triggerElementRef: xm,
          options: Um
        })]
      })
    }

    function wm(mm) {
      let {
        path: Hm,
        label: Um = Hm,
        depth: dm = 0,
        isActive: xm,
        canRename: Am,
        onSelect: Dm,
        onRename: Bm,
        onDelete: Pm,
        canDelete: Lm,
        nested: Fm
      } = mm;
      const hm = [];
      Am && Bm && hm.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          Bm(Hm)
        }
      }), Lm && Pm && hm.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          Pm(Hm)
        }
      });
      const bm = Wm(dm);
      return (0, Jm.jsxs)("div", {
        className: Mm()("FileTreeItem", bm.className, {
          Active: xm,
          Nested: Fm
        }),
        style: bm.style,
        children: [(0, Jm.jsx)(Om, {
          depth: dm
        }), (0, Jm.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: Um === Hm ? void 0 : Hm,
          onClick: () => {
            Dm(Hm)
          },
          children: Um
        }), (0, Jm.jsx)(Gm, {
          path: Hm,
          actions: hm
        })]
      })
    }
    async function Ym(mm) {
      const Hm = (0, Xm.e)(mm);
      if (!Hm || "" === mm[Hm].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: dm
      } = await Promise.all([Um.e(367), Um.e(368)]).then((() => Um(55759)));
      return (0, em.e)(dm(mm))
    }
    var im = Um(43327),
      mH = Um(469),
      HH = Um(1585);

    function UH(mm, Hm) {
      const Um = Object.keys(mm),
        dm = Object.keys(Hm);
      if (Um.length !== dm.length) return !1;
      for (const xm of Um)
        if (!(xm in Hm) || mm[xm] !== Hm[xm]) return !1;
      return !0
    }

    function dH(mm, Hm) {
      const Um = [],
        dm = [],
        xm = [];
      for (const Am of Object.keys(Hm)) Am in mm ? mm[Am] !== Hm[Am] && xm.push(Am) : Um.push(Am);
      for (const Am of Object.keys(mm)) Am in Hm || dm.push(Am);
      return Um.sort(), dm.sort(), xm.sort(), {
        creates: Um,
        deletes: dm,
        updates: xm
      }
    }

    function xH(mm, Hm) {
      var Um;
      const dm = {
          ...mm
        },
        xm = (0, Xm.e)(Hm),
        Am = (0, Xm.e)(dm);
      if (qm.f in dm && qm.i in dm) {
        const mm = null !== xm && void 0 !== xm ? xm : qm.i,
          Um = mm === qm.f ? qm.i : qm.f;
        var Dm;
        if (!(mm in dm)) dm[mm] = null !== (Dm = Hm[mm]) && void 0 !== Dm ? Dm : "";
        return delete dm[Um], dm
      }
      var Bm;
      return xm && !(xm in dm) ? (Am || (dm[xm] = null !== (Bm = Hm[xm]) && void 0 !== Bm ? Bm : ""), dm) : (Am || xm || (dm[qm.f] = null !== (Um = dm[qm.f]) && void 0 !== Um ? Um : "", delete dm[qm.i]), dm)
    }

    function AH(mm, Hm) {
      const Um = (0, Xm.e)(Hm),
        dm = qm.f in Hm && qm.i in Hm;
      return mm.filter((mm => !(0, Xm.i)(mm) || (!!dm || Um !== mm)))
    }
    async function DH(mm, Hm, dm) {
      const xm = mm.getLobbyFiles(),
        Am = (0, jm.n)(dm, (0, Xm.s)(xm, Hm)),
        Dm = await mm.ensureJoined(Hm),
        Pm = (0, cm.u)(Dm.docKey);
      if (Dm.doc === Am) return;
      for (let Um = 0; Um < 100; Um++) {
        const Um = mm.getCollabSnapshot();
        if (Um && (0, cm.u)(Um.docKey) === Pm && mm.getActivePath() === Hm) {
          if (mm.replaceActiveDoc(Pm, Am)) return;
          await (0, mH.P)(40)
        } else await (0, mH.P)(40)
      }
      const {
        ChangeSet: Lm
      } = await Um.e(364).then((() => Um(55379))), Fm = mm.getCollabSnapshot(), am = Fm && (0, cm.u)(Fm.docKey) === Pm ? Fm : Dm;
      await async function(mm, Hm, Um, dm) {
        const xm = mm.of({
            from: 0,
            to: Um.length,
            insert: dm
          }, Um.length),
          Am = JSON.stringify([{
            clientID: Hm.clientID,
            changes: xm.toJSON()
          }]),
          Dm = (0, cm.u)(Hm.docKey);
        Am.length <= cm.i ? Bm.gameBridge.send("sendCodeCollab", {
          Ad: cm.b.Push,
          Dd: Dm,
          Bd: Hm.version,
          Fd: Am
        }) : await (0, bm.postJsonWithMetricsCookiesAndJsonResponse)(`${Hm.httpConfig.gsUrl}/code/collab-push`, hm.k["collab-push"].toBuffer({
          gameNameWithVariation: Hm.httpConfig.gameNameWithVariation,
          lobbyName: Hm.httpConfig.lobbyName,
          docKey: Dm,
          version: Hm.version,
          updates: Am
        }), {
          retries: 0
        })
      }(Lm, am, am.doc, Am)
    }
    class BH {
      constructor(mm) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = mm
      }
      async writeLobbyFiles(mm) {
        const Hm = {
            ...this.bridge.getLobbyFiles()
          },
          Um = {
            ...Hm
          };
        for (const {
            path: Am,
            text: Dm
          }
          of mm) Um[Am] = Dm;
        if (!mm.every((mm => {
            let {
              path: Hm,
              text: dm
            } = mm;
            return (0, jm.n)(dm, (0, Xm.s)(Um, Hm)) === dm
          }))) return !1;
        const dm = [];
        try {
          for (const {
              path: Hm,
              text: Um
            }
            of mm) dm.push(Hm), Hm in this.bridge.getLobbyFiles() || (this.bridge.createFile(Hm, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(Hm, !0)), await DH(this.bridge, Hm, Um)
        } catch (xm) {
          for (const mm of dm) mm in Hm ? await DH(this.bridge, mm, Hm[mm]).catch((Hm => {
            console.error("World Code AI: couldn't put back", mm, Hm)
          })) : this.bridge.deleteFile(mm);
          throw xm
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const mm = await (0, im.y)(this.bridge.getStorageKey());
        return !!mm && (this.handle = mm, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(mm), !0)
      }
      async unlinkFolder() {
        const mm = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, im.e)(mm), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const mm = this.bridge.getStorageKey(),
          Hm = await (0, im.u)(mm);
        return !!Hm && (!!await (0, im.m)(Hm, "readwrite") && (this.handle = Hm, this.linked = !0, await (0, im.J)(mm, Hm), await this.scaffoldLocalTypes(Hm), !0))
      }
      scaffoldLocalTypes(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const dm = (await Ym(Hm)).map((mm => em.g[mm])),
              xm = dm.map((mm => {
                var Hm;
                return `${mm.name}:${Object.keys(null!==(Hm=null===mm||void 0===mm?void 0:mm.files)&&void 0!==Hm?Hm:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === xm) return;
            const {
              ensureLocalBloxdTypes: Am
            } = await Promise.all([Um.e(120), Um.e(365), Um.e(372)]).then((() => Um(55766)));
            await Am(mm, dm), this.scaffoldedPluginNamesKey = xm
          } catch (dm) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", dm)
          }
        })), this.scaffoldingLocalTypes
      }
      async startWhenReady() {
        this.linked && this.handle && !this.running && !this.reconcileInFlight && this.bridge.getCollabSnapshot() && (this.reconcileSettled ? this.beginWatch() : await this.runInitialReconcileAndSync())
      }
      stopContinuousSync() {
        this.flushDocTextToDisk(), this.running = !1, this.stopWatch && (this.stopWatch(), this.stopWatch = null), this.lobbyPollTimer && (clearInterval(this.lobbyPollTimer), this.lobbyPollTimer = null)
      }
      async onLobbyFilesChanged(mm) {
        this.handle && await this.scaffoldLocalTypes(this.handle, mm), this.running && this.handle && !this.applying && await this.applyRemoteTreeToDisk(mm)
      }
      async onDocTextChanged(mm, Hm) {
        if (!this.handle) return;
        const Um = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [mm]: Hm
        })];
        this.running && (this.pendingDocText.set(mm, Hm), Um.push(this.flushDocTextToDisk())), await Promise.all(Um)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const mm = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const Hm = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [Um, dm] of Hm) this.lastSynced[Um] !== dm && (await (0, im.O)(mm, Um, dm), this.lastSynced = {
              ...this.lastSynced,
              [Um]: dm
            })
          }
        } catch (Hm) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", Hm), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, im.A)(this.handle))
          } catch (mm) {
            console.error("[WorldCodeDirectorySync] Failed to re-check disk after sync", mm)
          } finally {
            this.recheckingDisk = !1
          }
        }
      }
      async runInitialReconcileAndSync() {
        if (this.handle && !this.reconcileInFlight) {
          this.reconcileInFlight = !0;
          try {
            if (!await (0, im.m)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const Hm = this.bridge.getLobbyFiles(),
              Um = await (0, im.A)(this.handle);
            for (const mm of Object.keys(Hm).filter(rm.c)) {
              if (Um[mm] === im.s) return void this.bridge.setMessage(`Move ${mm} outside the linked folder before syncing its placeholder.`, "warning");
              Um[mm] = rm.k
            }
            if (UH(Um, Hm)) {
              for (const mm of Object.keys(Hm).filter(rm.c)) await (0, im.O)(this.handle, mm, rm.k);
              return this.lastSynced = {
                ...Um
              }, void this.beginWatch()
            }
            const dm = await this.promptReconcile(function(mm) {
              return null !== (0, Xm.e)(mm)
            }(Um));
            if ("unlink" === dm) return void await this.unlinkFolder();
            if ("dismissed" === dm) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === dm) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(Um);
                for (const mm of Object.keys(Hm).filter(rm.c)) await (0, im.O)(this.handle, mm, rm.k);
                this.lastSynced = {
                  ...await (0, im.A)(this.handle)
                }
              } else await (0, im.S)(this.handle, Hm), this.lastSynced = {
                ...Hm
              }
            } catch (mm) {
              return console.error("[WorldCodeDirectorySync] Reconcile failed", mm), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning"), void(this.reconcileSettled = !0)
            } finally {
              this.applying = !1, this.settleAfterApplying()
            }
            this.beginWatch()
          } finally {
            this.reconcileInFlight = !1
          }
        }
      }
      async promptReconcile(mm) {
        return await new Promise((Hm => {
          const Um = [{
              choice: "local",
              Button: lm.d,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: lm.d,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: lm.d,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            dm = (0, Jm.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, Jm.jsx)(HH.b, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, Jm.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: mm ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, Jm.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: Um.filter((Hm => "local" !== Hm.choice || mm)).map((mm => {
                  let {
                    choice: Um,
                    Button: dm,
                    labelKey: Am,
                    descriptionKey: Dm
                  } = mm;
                  return (0, Jm.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, Jm.jsx)(dm, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (mm => {
                          xm.tearDownNotification(), Hm(mm)
                        })(Um)
                      },
                      children: this.bridge.t(`codeEditor:${Am}`)
                    }), (0, Jm.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${Dm}`)
                    })]
                  }, Um)
                }))
              })]
            }),
            xm = om.NotificationProvider.showCustomPopup({
              body: dm,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: Em.d
            });
          xm.getResult().then((mm => {
            "notificationTornDown" === mm && Hm("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, im.L)(this.handle, (mm => {
          this.onDiskFilesChanged(mm)
        })), this.lobbyPollTimer = setInterval((() => {
          this.pollRemoteLobbyFiles()
        }), 2e3))
      }
      async pollRemoteLobbyFiles() {
        if (this.running && !this.applying) try {
          await this.bridge.pullLobbyFiles()
        } catch (mm) {
          console.error("[WorldCodeDirectorySync] Lobby poll failed", mm)
        }
      }
      async onDiskFilesChanged(mm) {
        if (!this.running || !this.handle || this.applying) return;
        if (!this.bridge.canEditCode()) return;
        const Hm = this.bridge.getLobbyFiles();
        let Um = xH(mm, this.lastSynced);
        for (const Am in Hm)
          if ((0, rm.c)(Am) && Um[Am] === im.s) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const dm = Object.keys(Um).filter((mm => (0, rm.c)(mm) && !(mm in Hm)));
        dm.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const Am of Object.keys(Hm).filter(rm.c))(Am in Um || dm.length > 0 || !(Am in this.lastSynced)) && (Um[Am] = rm.k);
        if (!UH(Um, mm)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(mm, Um), Um = xH(await (0, im.A)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!UH(Um, this.lastSynced)) {
          this.applying = !0;
          try {
            const mm = dH(this.lastSynced, Um);
            if (await this.pushDiskDeltaToLobby(Um, Hm), null !== this.lastLobbySeen)
              for (const Um of [...mm.creates, ...mm.updates, ...mm.deletes])(0, rm.c)(Um) || (Um in Hm ? this.lastLobbySeen[Um] = Hm[Um] : delete this.lastLobbySeen[Um]);
            this.lastSynced = {
              ...Um
            }
          } catch (xm) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", xm), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(mm, Hm) {
        if (this.handle) {
          for (const Um of Object.keys(mm)) Um in Hm || await (0, im.C)(this.handle, Um);
          for (const [Um, dm] of Object.entries(Hm)) mm[Um] !== dm && await (0, im.O)(this.handle, Um, dm)
        }
      }
      async applyRemoteTreeToDisk(mm) {
        if (!this.handle) return;
        const Hm = this.lastLobbySeen;
        if (null === Hm) return void(this.lastLobbySeen = {
          ...mm
        });
        const Um = Object.keys(mm).filter((Um => Hm[Um] !== mm[Um])),
          dm = Object.keys(Hm).filter((Hm => !(Hm in mm)));
        if (0 !== Um.length || 0 !== dm.length) {
          this.applying = !0;
          try {
            for (const Hm of [...dm, ...Um]) try {
              if (Hm in mm) await (0, im.O)(this.handle, Hm, mm[Hm]), this.lastSynced = {
                ...this.lastSynced,
                [Hm]: mm[Hm]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [Hm]: mm[Hm]
              };
              else {
                await (0, im.C)(this.handle, Hm);
                const mm = {
                  ...this.lastSynced
                };
                delete mm[Hm], this.lastSynced = mm;
                const Um = {
                  ...this.lastLobbySeen
                };
                delete Um[Hm], this.lastLobbySeen = Um
              }
            } catch (xm) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", xm), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(mm, Hm) {
        const Um = function(mm, Hm) {
          const Um = (0, Xm.e)(mm),
            dm = (0, Xm.e)(Hm);
          return Um && dm && Um !== dm ? {
            from: Um,
            to: dm
          } : null
        }(mm, Hm);
        return !!Um && (this.bridge.renameFile(Um.from, Um.to), await this.bridge.waitForLobbyPath(Um.to, !0), !0)
      }
      async applyLocalTreeToLobby(mm) {
        var Hm;
        const Um = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), mm);
        const dm = this.bridge.getLobbyFiles(),
          xm = dH(dm, mm),
          Am = AH(xm.deletes, dm);
        for (const Lm of xm.creates)(0, rm.c)(Lm) || (this.bridge.createFile(Lm, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(Lm, !0));
        for (const Lm of Am)(0, rm.c)(Lm) || (this.bridge.deleteFile(Lm), await this.bridge.waitForLobbyPath(Lm, !1));
        if (!(0, Xm.e)(this.bridge.getLobbyFiles()) && !(0, Xm.e)(mm)) {
          if (this.bridge.createFile(qm.f, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(qm.f, !0), !this.handle) return;
          await (0, im.O)(this.handle, qm.f, ""), mm = {
            ...mm,
            [qm.f]: ""
          }
        }
        const Dm = this.bridge.getLobbyFiles();
        for (const Lm of Object.keys(mm))(0, rm.c)(Lm) || Dm[Lm] !== mm[Lm] && await DH(this.bridge, Lm, mm[Lm]);
        const Bm = this.bridge.getLobbyFiles(),
          Pm = Um in Bm ? Um : null !== (Hm = (0, Xm.e)(Bm)) && void 0 !== Hm ? Hm : qm.f;
        await this.bridge.ensureJoined(Pm)
      }
      async pushDiskDeltaToLobby(mm, Hm) {
        const Um = this.bridge.getActivePath(),
          dm = await this.renameLobbyEntryIfSwitched(Hm, mm) ? this.bridge.getLobbyFiles() : Hm,
          xm = dH(this.lastSynced, mm),
          Am = AH(xm.deletes, dm).filter((mm => mm in dm));
        for (const Dm of xm.creates)(0, rm.c)(Dm) || (Dm in this.bridge.getLobbyFiles() || (this.bridge.createFile(Dm, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(Dm, !0)), await DH(this.bridge, Dm, mm[Dm]));
        for (const Dm of Am)(0, rm.c)(Dm) ? await this.bridge.deleteSchematic(Dm) : (this.bridge.deleteFile(Dm), await this.bridge.waitForLobbyPath(Dm, !1));
        for (const Dm of xm.updates)(0, rm.c)(Dm) || await DH(this.bridge, Dm, mm[Dm]);
        Um in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== Um && await this.bridge.ensureJoined(Um)
      }
    }
    var PH = Um(1478);

    function LH() {
      const {
        websocketUrl: mm,
        gameNameWithVariation: Hm,
        lobbyName: Um
      } = Bm.gameBridge.latest("connectedGame");
      return {
        gsUrl: PH.clientSideServerUrls.getHttpUrlFromWebSocketUrl(mm),
        gameNameWithVariation: Hm,
        lobbyName: Um
      }
    }
    async function FH(mm) {
      const {
        gsUrl: Hm,
        gameNameWithVariation: Um,
        lobbyName: dm
      } = LH();
      return await (0, bm.postBinaryWithMetricsCookiesAndCustomResponse)(`${Hm}/code/schematics`, hm.tb.schematics.toBuffer({
        gameNameWithVariation: Um,
        lobbyName: dm,
        request: JSON.stringify(mm)
      }), {
        retries: 0
      }, bm.HttpPayloadType.json)
    }
    var hH = Um(454),
      bH = Um(2317),
      aH = Um(39687);

    function kH(mm) {
      let {
        path: Hm,
        revision: Um
      } = mm;
      const [xm, Am] = (0, dm.useState)(""), [Dm, Bm] = (0, dm.useState)(!1), [Pm, Lm] = (0, dm.useState)(0);
      return (0, dm.useEffect)((() => {
        let mm = !1;
        return Am(""), Bm(!1), FH({
          action: "preview",
          path: Hm
        }).then((Hm => {
          mm || Am(`data:image/webp;base64,${Hm.previewBase64}`)
        })).catch((Hm => {
          console.error("Could not load schematic preview", Hm), mm || Bm(!0)
        })), () => {
          mm = !0
        }
      }), [Hm, Um, Pm]), (0, Jm.jsxs)("div", {
        className: "SchematicPreview",
        children: [xm && (0, Jm.jsx)("img", {
          src: xm,
          alt: `Preview of ${Hm}`
        }), !xm && !Dm && (0, Jm.jsx)(sm.e, {
          loaderType: "Secondary"
        }), Dm && (0, Jm.jsxs)(Jm.Fragment, {
          children: [(0, Jm.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, Jm.jsx)(lm.d, {
            onClick: () => {
              Lm(Pm + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var RH = Um(6691);

    function lH(mm) {
      var Hm;
      let {
        initialPath: Um,
        onChanged: xm,
        onClose: Am
      } = mm;
      const Dm = "" === Um,
        [Bm, Pm] = (0, dm.useState)(null),
        [Lm, Fm] = (0, dm.useState)(Um),
        [hm, am] = (0, dm.useState)(!1),
        [km, Rm] = (0, dm.useState)(!1),
        [Im, Nm] = (0, dm.useState)(null),
        [sm, pm] = (0, dm.useState)(!1),
        [Mm, Km] = (0, dm.useState)(""),
        Qm = (0, dm.useRef)(null),
        qm = (0, dm.useRef)(!1),
        cm = (0, dm.useRef)(!0);
      (0, dm.useEffect)((() => (cm.current = !0, FH({
        action: "state"
      }).then((mm => {
        cm.current && Pm(mm)
      })).catch((mm => {
        console.error("Could not load schematic assets", mm), cm.current && Km("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        cm.current = !1
      })), []);
      const Xm = null === Bm || void 0 === Bm ? void 0 : Bm.assets[Um],
        tm = Object.keys(null !== (Hm = null === Bm || void 0 === Bm ? void 0 : Bm.assets) && void 0 !== Hm ? Hm : {}).length,
        jm = Lm.trim(),
        Zm = jm ? (0, rm.c)(jm) ? null !== Bm && void 0 !== Bm && Bm.assets[jm] && (Dm || jm !== Um) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        Cm = !!jm && !Zm && (Dm ? tm < rm.d : jm !== Um),
        nm = sm || !Bm;
      async function om(mm) {
        if (!qm.current && cm.current) {
          qm.current = !0, pm(!0), Km("");
          try {
            const Hm = await FH({
              ...mm,
              expectedRevision: Bm.revision
            });
            xm(Hm), cm.current && Am()
          } catch (Um) {
            var Hm;
            if (console.error("Schematic asset operation failed", Um), cm.current) Km(Um instanceof hH.b ? null !== (Hm = Um.errorMessageForUser) && void 0 !== Hm ? Hm : Um.message : String(Um));
            try {
              const mm = await FH({
                action: "state"
              });
              xm(mm), cm.current && Pm(mm)
            } catch (dm) {
              console.error("Could not refresh schematic assets", dm)
            }
          } finally {
            qm.current = !1, cm.current && pm(!1)
          }
        }
      }
      return (0, Jm.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, Jm.jsx)(HH.b, {
          children: Dm ? "New schematic" : hm ? "Rename schematic" : "Schematic"
        }), Mm && (0, Jm.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: Mm
        }), !Bm && !Mm && (0, Jm.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, Jm.jsxs)("fieldset", {
          disabled: nm,
          children: [Dm || hm ? (0, Jm.jsxs)("label", {
            className: "SchematicField",
            children: [(0, Jm.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, Jm.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, Jm.jsx)(bH.b, {
                className: "InputGenericPopupInput",
                defaultValue: Um,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: Fm
              }, hm ? "rename" : "create")
            })]
          }) : (0, Jm.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: Um
          }), (Dm || hm) && Zm && (0, Jm.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: Zm
          }), Dm ? (0, Jm.jsxs)(Jm.Fragment, {
            children: [tm >= rm.d && (0, Jm.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", rm.d, " maximum)."]
            }), km ? (0, Jm.jsxs)(Jm.Fragment, {
              children: [(0, Jm.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, Jm.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": nm || !Cm,
                children: (0, Jm.jsx)(aH.e, {
                  loading: null === Im,
                  schematics: null !== Im && void 0 !== Im ? Im : [],
                  disableAutoExport: !0,
                  onSchematicPicked: mm => {
                    !nm && Cm && om({
                      action: "profile",
                      path: jm,
                      schematicId: mm.schematicId
                    })
                  }
                })
              }), (0, Jm.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, Jm.jsx)(lm.d, {
                  className: "InputGenericPopupButton",
                  disabled: nm,
                  onClick: () => {
                    Rm(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, Jm.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, Jm.jsx)(lm.d, {
                className: "InputGenericPopupButton",
                disabled: nm || !Cm,
                onClick: () => {
                  (0, RH.g)(Qm.current)
                },
                children: "Upload Schematic"
              }), (0, Jm.jsx)(lm.d, {
                className: "InputGenericPopupButton",
                disabled: nm || !Cm,
                onClick: () => {
                  !async function() {
                    if (Rm(!0), Km(""), !Im) try {
                      const mm = await (0, bm.postJsonWithMetricsCookiesAndJsonResponse)(`${PH.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      cm.current && Nm(mm)
                    } catch (mm) {
                      console.error("Could not load profile schematics", mm), cm.current && (Rm(!1), Km("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, Jm.jsx)("input", {
              ref: Qm,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: mm => {
                var Hm;
                const Um = null === (Hm = mm.target.files) || void 0 === Hm ? void 0 : Hm[0];
                if (mm.target.value = "", !Um) return;
                if (Um.size > rm.h) return void Km("The schematic file is too large.");
                const dm = jm;
                pm(!0);
                const xm = new FileReader;
                xm.onload = () => {
                  om({
                    action: "upload",
                    path: dm,
                    base64: String(xm.result).split(",")[1]
                  })
                }, xm.onerror = () => {
                  console.error("Could not read schematic file", xm.error), cm.current && (pm(!1), Km("Could not read the selected file."))
                }, xm.readAsDataURL(Um)
              }
            })]
          }) : Xm ? (0, Jm.jsxs)(Jm.Fragment, {
            children: [!hm && (0, Jm.jsx)(kH, {
              path: Um,
              revision: Bm.revision
            }), !hm && (0, Jm.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(Xm.byteSize / 1024), " KB \xb7 ", Xm.dimensions.join(" \xd7 "), " blocks"]
            }), (0, Jm.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: hm ? (0, Jm.jsxs)(Jm.Fragment, {
                children: [(0, Jm.jsx)(lm.d, {
                  className: "InputGenericPopupButton",
                  disabled: nm || !Cm,
                  onClick: () => {
                    om({
                      action: "rename",
                      path: Um,
                      newPath: jm
                    })
                  },
                  children: "Rename"
                }), (0, Jm.jsx)(lm.d, {
                  className: "InputGenericPopupButton",
                  disabled: nm,
                  onClick: () => {
                    am(!1), Fm(Um)
                  },
                  children: "Cancel"
                })]
              }) : (0, Jm.jsxs)(Jm.Fragment, {
                children: [(0, Jm.jsx)(lm.d, {
                  className: "InputGenericPopupButton",
                  disabled: nm,
                  onClick: () => {
                    am(!0)
                  },
                  children: "Rename"
                }), (0, Jm.jsx)(lm.N, {
                  className: "InputGenericPopupButton",
                  disabled: nm,
                  onClick: () => {
                    om({
                      action: "remove",
                      path: Um
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : Bm && (0, Jm.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function IH(mm) {
      if ("string" !== typeof mm) return null;
      try {
        const Hm = JSON.parse(mm);
        return (0, Xm.k)(null === Hm || void 0 === Hm ? void 0 : Hm.worldCodeEngine) && "boolean" === typeof Hm.engineLocked && function(mm) {
          if (null === mm) return !0;
          const Hm = null === mm || void 0 === mm ? void 0 : mm.location;
          return "string" === typeof(null === mm || void 0 === mm ? void 0 : mm.reason) && (null === Hm || "string" === typeof(null === Hm || void 0 === Hm ? void 0 : Hm.path) && Number.isInteger(Hm.line))
        }(Hm.fallback) ? Hm : (console.error("[CodeCollab] Malformed engine settings", mm), null)
      } catch (Hm) {
        return console.error("[CodeCollab] Failed to parse engine settings", Hm), null
      }
    }

    function NH(mm) {
      let {
        length: Hm,
        worldCodeOtherFilesLength: Um
      } = mm;
      const {
        t: dm,
        selectedLanguage: xm
      } = (0, Km.I)(), Am = void 0 !== Um, Dm = Am ? (Pm = Um, (Bm = Hm) >= (0, jm.y)(Pm) ? "full" : Bm + Pm >= 48e4 ? "counter" : "none") : function(mm) {
        return mm >= jm.g ? "full" : mm >= 3e4 ? "counter" : "none"
      }(Hm);
      var Bm, Pm;
      const Lm = "full" === Dm ? Am ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        Fm = (0, Km.s)(xm.code, Lm),
        hm = (Am ? jm.E : jm.g).toLocaleString(Fm),
        bm = Am ? Hm + Um : Hm;
      return (0, Jm.jsxs)(Jm.Fragment, {
        children: ["counter" === Dm && (0, Jm.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: dm(Lm, {
            length: bm.toLocaleString(Fm),
            max: hm
          })
        }), (0, Jm.jsx)("div", {
          className: "full" === Dm ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === Dm && dm(Lm, {
            max: hm
          })
        })]
      })
    }

    function sH(mm) {
      let {
        fallback: Hm,
        onGoToLine: Um
      } = mm;
      const {
        t: dm
      } = (0, Km.I)(), {
        location: xm
      } = Hm;
      return (0, Jm.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [dm("codeEditorEngine:notice", {
          reason: Hm.reason
        }), xm && (0, Jm.jsxs)(Jm.Fragment, {
          children: [" ", (0, Jm.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              Um(xm.path, xm.line)
            },
            children: dm("codeEditorEngine:goToLine", {
              line: String(xm.line)
            })
          })]
        })]
      })
    }
    var pH = Um(43285),
      MH = Um(8708),
      KH = Um(43335),
      QH = Um(7428),
      qH = Um(43341),
      cH = Um(43348),
      vH = Um(43357),
      XH = Um(43359),
      tH = Um(65),
      jH = Um(1140),
      ZH = Um(43363);
    const CH = ["chat", "console", "worldView", "docs", "ai"],
      nH = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      oH = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      zH = ["left", "right", "top", "bottom"];

    function JH(mm) {
      return {
        ids: [mm],
        active: mm
      }
    }
    const uH = {
      left: [JH("chat")],
      right: [JH("worldView"), JH("docs"), JH("ai")],
      top: [],
      bottom: [JH("console")]
    };

    function TH(mm) {
      return "left" === mm || "right" === mm
    }

    function eH(mm, Hm) {
      return zH.find((Um => mm[Um].some((mm => mm.ids.includes(Hm)))))
    }

    function SH(mm, Hm) {
      return mm[eH(mm, Hm)].find((mm => mm.ids.includes(Hm)))
    }

    function rH(mm, Hm) {
      return Object.fromEntries(zH.map((Um => [Um, mm[Um].map(Hm).filter((mm => mm.ids.length > 0))])))
    }

    function gH(mm, Hm) {
      const Um = mm.ids.indexOf(Hm);
      if (-1 === Um) return mm;
      const dm = mm.ids.filter((mm => mm !== Hm));
      return {
        ids: dm,
        active: mm.active === Hm ? dm[Math.min(Um, dm.length - 1)] : mm.active
      }
    }

    function yH(mm, Hm, Um) {
      if ("join" in Um) return Um.join === Hm ? mm : rH(mm, (mm => {
        const dm = gH(mm, Hm);
        return dm.ids.includes(Um.join) ? {
          ids: [...dm.ids, Hm],
          active: Hm
        } : dm
      }));
      const dm = rH(mm, (mm => gH(mm, Hm)));
      return dm[Um.dock].push(JH(Hm)), dm
    }

    function EH(mm, Hm) {
      return SH(mm, Hm).active === Hm ? mm : rH(mm, (mm => mm.ids.includes(Hm) ? {
        ...mm,
        active: Hm
      } : mm))
    }

    function VH(mm, Hm) {
      return rH(mm, (mm => {
        const Um = mm.ids.filter((mm => Hm.includes(mm)));
        return {
          ids: Um,
          active: Um.includes(mm.active) ? mm.active : Um[0]
        }
      }))
    }

    function WH(mm, Hm) {
      return zH.every((Um => mm[Um].length === Hm[Um].length && mm[Um].every(((mm, dm) => {
        const xm = Hm[Um][dm];
        return mm.active === xm.active && mm.ids.length === xm.ids.length && mm.ids.every(((mm, Hm) => xm.ids[Hm] === mm))
      }))))
    }
    const OH = new vH.e("codeEditorPanelDocks", uH, (function(mm) {
      if ("object" !== typeof mm || null === mm) return null;
      const Hm = new Set,
        Um = Object.fromEntries(zH.map((Um => {
          const dm = mm[Um],
            xm = (Array.isArray(dm) ? dm : []).flatMap((mm => {
              if ("object" !== typeof mm || null === mm) return [];
              const {
                ids: Um,
                active: dm
              } = mm, xm = (Array.isArray(Um) ? Um : []).filter((mm => !(!CH.includes(mm) || Hm.has(mm)) && (Hm.add(mm), !0)));
              return 0 === xm.length ? [] : [{
                ids: xm,
                active: xm.includes(dm) ? dm : xm[0]
              }]
            }));
          return [Um, xm]
        })));
      for (const dm of CH) Hm.has(dm) || Um[eH(uH, dm)].push(JH(dm));
      return Um
    }));

    function fH(mm) {
      OH.set(EH(OH.get(), mm))
    }

    function GH(mm) {
      let {
        ids: Hm,
        front: Um,
        closers: dm,
        activate: xm,
        onPress: Am,
        consumeClick: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Km.I)();
      return (0, Jm.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: Hm.map((mm => {
          const Hm = Bm(nH[mm]),
            Pm = dm[mm],
            Lm = "worldView" === mm && mm !== Um;
          return (0, Jm.jsxs)("div", {
            className: Mm()("PanelTab", {
              Front: mm === Um,
              Closable: !!Pm,
              Paused: Lm
            }),
            children: [(0, Jm.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": mm === Um,
              "data-pad-tab": !0,
              "data-pad-selected": mm === Um ? "true" : "false",
              "data-pad-key": `panelTab-${mm}`,
              onPointerDown: Am && (Hm => {
                Am(mm, Hm)
              }),
              onClick: () => {
                Dm() || xm(mm)
              },
              children: [Am && (0, Jm.jsx)(Cm.d, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, Jm.jsx)(Cm.d, {
                name: Lm ? "pause" : oH[mm]
              }), (0, Jm.jsx)("span", {
                className: "PanelTabTitle",
                children: Lm ? Bm("codeEditorPanels:worldPaused") : Hm
              })]
            }), Pm && (0, Jm.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": Bm("codeEditorPanels:closeTab", {
                panel: Hm
              }),
              onClick: Pm,
              children: (0, Jm.jsx)(Cm.d, {
                name: "xmark"
              })
            })]
          }, mm)
        }))
      })
    }
    const wH = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      YH = ["ai", "docs"];

    function iH(mm) {
      return mm.includes("console") ? "max(10rem, 45%)" : mm.some((mm => YH.includes(mm))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function mU(mm) {
      let {
        id: Hm,
        host: Um,
        front: xm
      } = mm;
      const Am = (0, dm.useRef)(null);
      return (0, dm.useLayoutEffect)((() => {
        const mm = Am.current;
        return mm.appendChild(Um), () => {
          mm.removeChild(Um)
        }
      }), [Um]), (0, Jm.jsx)("div", {
        ref: Am,
        className: Mm()("CodeEditorPanelSlot", {
          Behind: !xm
        }),
        "data-panel-id": Hm
      })
    }

    function HU(mm) {
      let {
        dock: Hm,
        groups: Um,
        groupKey: dm,
        size: xm,
        hostFor: Am,
        closers: Dm,
        worldExpanded: Bm,
        movable: Pm,
        onPress: Lm,
        consumeClick: Fm,
        activate: hm,
        hint: bm
      } = mm;
      const km = TH(Hm),
        Rm = Um.some((mm => "worldView" === mm.active)),
        lm = Rm && Bm,
        Im = mm => Um.some((Hm => Hm.ids.includes(mm)));
      return (0, Jm.jsx)(ZH.d, {
        side: Hm,
        defaultSize: xm,
        covers: lm ? "always" : Im("worldView") || Im("ai") ? "narrow" : void 0,
        className: Mm()({
          HoldsWorld: Im("worldView")
        }),
        children: (0, Jm.jsx)("div", {
          className: Mm()("CodeEditorDock", km ? "Vertical" : "Horizontal", {
            WorldInFront: Rm,
            WorldExpanded: lm,
            Movable: Pm
          }),
          "data-dock": Hm,
          children: Um.map(((mm, Hm) => {
            const xm = Hm === Um.length - 1,
              Bm = mm.active,
              Rm = mm.ids.length > 1,
              lm = "worldView" === Bm && !Rm && km ? void 0 : 100 / Um.length + "%";
            return (0, Jm.jsx)(ZH.d, {
              side: xm ? void 0 : km ? "top" : "left",
              defaultSize: xm ? void 0 : lm,
              onClose: Rm ? void 0 : Dm[Bm],
              className: Mm()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === Bm,
                Tabbed: Rm
              }),
              children: (0, Jm.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": Bm,
                children: [Rm && (0, Jm.jsx)(GH, {
                  ids: mm.ids,
                  front: Bm,
                  closers: Dm,
                  activate: hm,
                  onPress: Pm ? Lm : void 0,
                  consumeClick: Fm
                }), (0, Jm.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: mm.ids.map((mm => (0, Jm.jsx)(mU, {
                    id: mm,
                    host: Am(mm),
                    front: mm === Bm
                  }, mm)))
                }), (null === bm || void 0 === bm ? void 0 : bm.front) === Bm && (0, Jm.jsx)(am.d, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: bm.content
                })]
              })
            }, dm(mm))
          }))
        })
      })
    }
    const UU = 40,
      dU = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function xU(mm) {
      return [mm.left + mm.width / 2, mm.top + mm.height / 2]
    }

    function AU(mm) {
      const [Hm, Um] = xU(mm);
      return {
        left: Hm - 70,
        top: Um - 70,
        width: 140,
        height: 140
      }
    }

    function DU(mm, Hm) {
      const {
        left: Um,
        top: dm,
        width: xm,
        height: Am
      } = mm;
      return Hm ? {
        left: Um,
        top: dm + Am / 2,
        width: xm,
        height: Am / 2
      } : {
        left: Um + xm / 2,
        top: dm,
        width: xm / 2,
        height: Am
      }
    }

    function BU(mm, Hm) {
      let {
        main: Um,
        centre: dm
      } = Hm;
      if (TH(mm)) {
        const Hm = .3 * dm.width;
        return {
          left: "left" === mm ? dm.left : dm.left + dm.width - Hm,
          top: Um.top,
          width: Hm,
          height: Um.height
        }
      }
      const xm = .3 * dm.height;
      return {
        left: dm.left,
        top: "top" === mm ? dm.top : dm.top + dm.height - xm,
        width: dm.width,
        height: xm
      }
    }

    function PU(mm, Hm, Um, dm) {
      return TH(mm) ? Um.codeWidth + dm - Hm.width < 280 : Um.code.height + dm - Hm.height < 160
    }

    function LU(mm, Hm, Um) {
      const [dm, xm] = xU(Hm), Am = mm.filter((mm => "worldView" !== mm));
      let Dm = null,
        Bm = 1 / 0;
      for (const Pm of Am.length > 0 ? Am : mm) {
        const mm = Um.groups[Pm];
        if (mm) {
          const [Hm, Um] = xU(mm), Am = Math.hypot(Hm - dm, Um - xm);
          Am < Bm && (Dm = Pm, Bm = Am)
        }
      }
      return Dm
    }

    function FU(mm, Hm, Um, dm) {
      const xm = VH(mm, Hm),
        Am = zH.flatMap((mm => xm[mm].filter((mm => !mm.ids.includes(Um))).map((mm => mm.active)))),
        Dm = mm => xm[mm].filter((mm => mm.ids.some((mm => mm !== Um)))).length + 1,
        Bm = eH(mm, Um),
        Pm = 1 === xm[Bm].length && 1 === xm[Bm][0].ids.length && !!dm.docks[Bm],
        Lm = mm => Pm && TH(mm) === TH(Bm) ? TH(mm) ? dm.docks[Bm].width : dm.docks[Bm].height : 0,
        Fm = xm[Bm].some((mm => 1 === mm.ids.length && mm.ids[0] === Um)),
        hm = mm => {
          const Hm = dm.docks[mm];
          if (!Hm || mm === Bm && Fm) return !1;
          const Am = ((mm, Hm) => {
            const Am = xm[mm].findIndex((mm => mm.ids.includes("worldView"))),
              Dm = xm[mm][Am],
              Bm = null === Dm || void 0 === Dm ? void 0 : Dm.ids.filter((mm => mm !== Um));
            return TH(mm) && "worldView" !== Um && "worldView" === (null === Bm || void 0 === Bm ? void 0 : Bm.join()) ? 1 === Dm.ids.length && Am < xm[mm].length - 1 ? dm.groups.worldView.height : Math.min(9 * Hm.width / 16, Hm.height / 2) : 0
          })(mm, Hm);
          return ((TH(mm) ? Hm.height : Hm.width) - Am) / (Dm(mm) - (Am > 0 ? 1 : 0)) < 160
        },
        bm = [],
        am = (Am, Dm) => {
          var Bm;
          Dm ? bm.push({
            ...Am,
            place: {
              join: Dm
            },
            preview: dm.groups[Dm],
            keepsCodeRoom: !0
          }) : (Bm = Am.place, WH(VH(yH(mm, Um, Bm), Hm), xm) || bm.push({
            ...Am,
            keepsCodeRoom: !1
          }))
        },
        [km, Rm] = xU(dm.main),
        [lm, Im] = xU(dm.code),
        Nm = {
          left: [dm.main.left + 10 + 20, Rm],
          right: [dm.main.left + dm.main.width - 10 - 20, Rm],
          top: [km, dm.main.top + 10 + 20],
          bottom: [km, dm.main.top + dm.main.height - 10 - 20]
        };
      for (const sm of zH) {
        const mm = {
            dock: sm
          },
          Hm = dm.docks[sm],
          Um = Dm(sm) > 1 && Hm ? DU(Hm, TH(sm)) : BU(sm, dm),
          Bm = (0 === xm[sm].length ? PU(sm, Um, dm, Lm(sm)) : hm(sm)) ? LU(Am, Um, dm) : null,
          [Pm, Fm] = dU[sm];
        am({
          key: `edge-${sm}`,
          kind: "edge",
          arrow: sm,
          x: Nm[sm][0],
          y: Nm[sm][1],
          place: mm,
          preview: Um
        }, Bm), am({
          key: `compass-${sm}`,
          kind: "compass",
          arrow: sm,
          x: lm + 44 * Pm,
          y: Im + 44 * Fm,
          place: mm,
          preview: Um
        }, Bm)
      }
      for (const sm of Am) {
        const mm = dm.groups[sm];
        if (mm) {
          const [Hm, Um] = xU(mm);
          bm.push({
            key: `tab-${sm}`,
            kind: "tab",
            arrow: null,
            x: Hm,
            y: Um,
            place: {
              join: sm
            },
            preview: mm,
            keepsCodeRoom: !1
          })
        }
      }
      return bm
    }

    function hU(mm, Hm, Um) {
      var dm, xm;
      return null !== (dm = null !== (xm = mm.find((mm => Math.abs(Hm - mm.x) <= 20 && Math.abs(Um - mm.y) <= 20))) && void 0 !== xm ? xm : mm.find((mm => "tab" === mm.kind && (mm => {
        let {
          left: dm,
          top: xm,
          width: Am,
          height: Dm
        } = mm;
        return Hm >= dm && Hm <= dm + Am && Um >= xm && Um <= xm + Dm
      })(mm.preview)))) && void 0 !== dm ? dm : null
    }
    const bU = {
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

    function aU(mm) {
      let {
        drag: Hm
      } = mm;
      const {
        t: Um
      } = (0, Km.I)(), {
        main: dm,
        guides: xm,
        target: Am
      } = Hm, Dm = mm => ({
        left: mm.left - dm.left,
        top: mm.top - dm.top,
        width: mm.width,
        height: mm.height
      }), Bm = xm.some((mm => "compass" === mm.kind)), Pm = Hm.x - dm.left > dm.width - 200;
      return (0, Jm.jsxs)("div", {
        className: "PanelDockGuides",
        children: [Am && (0, Jm.jsx)("div", {
          className: "PanelDockPreview",
          style: Dm(Am.preview)
        }), Bm && (0, Jm.jsx)(am.d, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: Dm(AU(Hm.code))
        }), xm.map((mm => {
          const Hm = mm.arrow && bU[mm.arrow];
          return (0, Jm.jsxs)("div", {
            className: Mm()("PanelDockGuide", `PanelDockGuide-${mm.kind}`, {
              Targeted: mm === Am
            }),
            style: Dm({
              left: mm.x - 20,
              top: mm.y - 20,
              width: UU,
              height: UU
            }),
            children: [Hm && (0, Jm.jsx)(Cm.d, {
              name: Hm.name,
              flip: Hm.flip
            }), !Hm && (0, Jm.jsx)(Cm.d, {
              name: "layer-group"
            })]
          }, mm.key)
        })), (0, Jm.jsxs)(am.d, {
          level: 2,
          className: Mm()("PanelDockDragLabel", {
            Left: Pm
          }),
          style: {
            left: Hm.x - dm.left,
            top: Hm.y - dm.top
          },
          children: [Um(nH[Hm.id]), Am && "join" in Am.place && (0, Jm.jsx)("div", {
            className: "PanelDockDragNote",
            children: Um(Am.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: Um(nH[Am.place.join])
            })
          })]
        })]
      })
    }
    var kU = Um(2302),
      RU = Um(36),
      lU = Um(2179),
      IU = Um(7555);

    function NU(mm, Hm) {
      (0, dm.useEffect)((() => {
        if (!mm) return;
        const Um = mm => {
          if ("Escape" === mm.key) {
            if (!(0, lU.u)(Hm)) return;
            mm.stopPropagation(), mm.preventDefault(), Hm()
          } else Um = mm.code, Object.entries(Nm.A).some((mm => {
            let [Hm, dm] = mm;
            const xm = RU.e[Hm];
            return xm.includes("ui") && !xm.includes("core") && dm.includes(Um)
          })) && !(0, IU.i)(mm.target) && mm.preventDefault();
          var Um
        };
        window.addEventListener("keydown", Um, !0);
        const dm = (0, lU.l)(Hm);
        return () => {
          window.removeEventListener("keydown", Um, !0), dm()
        }
      }), [mm, Hm])
    }

    function sU(mm) {
      const {
        left: Hm,
        top: Um,
        width: dm,
        height: xm
      } = mm.getBoundingClientRect();
      return {
        left: Hm,
        top: Um,
        width: dm,
        height: xm
      }
    }

    function pU(mm) {
      var Hm, Um;
      const dm = sU(mm.querySelector(".CodeEditorCentreRow")),
        xm = {
          main: sU(mm),
          centre: sU(mm.querySelector(".CodeEditorCentre")),
          code: dm,
          codeWidth: dm.width - (null !== (Hm = null === (Um = mm.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === Um ? void 0 : Um.getBoundingClientRect().width) && void 0 !== Hm ? Hm : 0),
          docks: {},
          groups: {}
        };
      for (const Am of mm.querySelectorAll("[data-dock]")) xm.docks[Am.dataset.dock] = sU(Am);
      for (const Am of mm.querySelectorAll("[data-group-front]")) xm.groups[Am.dataset.groupFront] = sU(Am);
      return xm
    }

    function MU(mm, Hm, Um) {
      const [xm, Am] = (0, dm.useState)(null), Dm = (0, dm.useRef)({
        layout: mm,
        shown: Hm,
        onDrop: Um
      });
      Dm.current = {
        layout: mm,
        shown: Hm,
        onDrop: Um
      };
      const Bm = (0, dm.useRef)(null),
        Pm = (0, dm.useRef)(!1);
      NU(null !== xm, (0, dm.useCallback)((() => {
        var mm;
        null === (mm = Bm.current) || void 0 === mm || mm.call(Bm)
      }), []));
      const Lm = (0, dm.useCallback)(((mm, Hm) => {
        if (0 !== Hm.button || Bm.current) return;
        Hm.preventDefault();
        const Um = Hm.currentTarget,
          dm = Um.closest(".CodeEditorMainArea"),
          {
            pointerId: xm,
            clientX: Lm,
            clientY: Fm
          } = Hm;
        let hm = null;
        Pm.current = !1;
        const bm = Hm => {
            if (Hm.pointerId === xm) {
              if (!hm) {
                if (Math.hypot(Hm.clientX - Lm, Hm.clientY - Fm) < 6) return;
                const {
                  layout: Um,
                  shown: xm
                } = Dm.current, Am = pU(dm);
                hm = {
                  id: mm,
                  x: 0,
                  y: 0,
                  main: Am.main,
                  code: Am.code,
                  guides: FU(Um, xm, mm, Am),
                  target: null
                }, Pm.current = !0, (0, kU.s)()
              }
              Hm.preventDefault(), hm = {
                ...hm,
                x: Hm.clientX,
                y: Hm.clientY,
                target: hU(hm.guides, Hm.clientX, Hm.clientY)
              }, Am(hm)
            }
          },
          am = Hm => {
            if (Hm.pointerId !== xm) return;
            const Um = hm && hU(hm.guides, Hm.clientX, Hm.clientY);
            lm(), Rm(), Um && Dm.current.onDrop(mm, Um.place, Um.keepsCodeRoom)
          },
          km = mm => {
            mm.pointerId === xm && Im()
          },
          Rm = () => {
            setTimeout((() => {
              Pm.current = !1
            }))
          },
          lm = () => {
            Bm.current = null, window.removeEventListener("pointermove", bm), window.removeEventListener("pointerup", am), window.removeEventListener("lostpointercapture", km), Um.isConnected && Um.hasPointerCapture(xm) && Um.releasePointerCapture(xm), Am(null)
          },
          Im = () => {
            lm(), Pm.current && window.addEventListener("pointerup", Rm, {
              once: !0
            })
          };
        Bm.current = Im, Um.setPointerCapture(xm), window.addEventListener("pointermove", bm), window.addEventListener("pointerup", am), window.addEventListener("lostpointercapture", km)
      }), []);
      return {
        drag: xm,
        press: Lm,
        consumeClick: (0, dm.useCallback)((() => Pm.current), [])
      }
    }

    function KU() {
      const mm = (0, jH.l)(ZH.g),
        [Hm, Um] = (0, vH.v)(OH),
        dm = mm ? uH : Hm,
        xm = WH(dm, uH) ? null : () => {
          Um(uH)
        };
      return {
        narrow: mm,
        layout: dm,
        setLayout: Um,
        reset: xm
      }
    }

    function QU(mm) {
      const {
        layout: Hm
      } = KU();
      return function(mm, Hm) {
        const Um = VH(mm, Hm);
        return zH.flatMap((mm => Um[mm].map((mm => mm.active))))
      }(Hm, mm)
    }

    function qU(mm) {
      let {
        panels: Hm,
        worldExpanded: Um,
        children: xm
      } = mm;
      const {
        t: Am
      } = (0, Km.I)(), {
        narrow: Dm,
        layout: Bm,
        setLayout: Pm
      } = KU(), Lm = !Dm && !Um, Fm = CH.filter((mm => !1 !== Hm[mm])), hm = mm => Hm[mm], [bm] = (0, dm.useState)((() => new Map)), am = (0, dm.useRef)(Bm), km = (0, dm.useRef)(null);
      WH(am.current, Bm) || (km.current ??= function(mm) {
        const Hm = [],
          Um = document.activeElement;
        let dm = null;
        for (const xm of mm) {
          for (const mm of xm.querySelectorAll("*")) 0 === mm.scrollTop && 0 === mm.scrollLeft || Hm.push([mm, mm.scrollTop, mm.scrollLeft]);
          Um instanceof HTMLElement && xm.contains(Um) && (dm = () => Um)
        }
        return () => {
          var mm, Um;
          for (const [dm, xm, Am] of Hm) dm.scrollTop = xm, dm.scrollLeft = Am;
          null === (mm = dm) || void 0 === mm || null === (Um = mm()) || void 0 === Um || Um.focus({
            preventScroll: !0
          })
        }
      }(bm.values())), (0, dm.useLayoutEffect)((() => {
        var mm;
        am.current = Bm, null === (mm = km.current) || void 0 === mm || mm.call(km), km.current = null
      }), [Bm]);
      const [Rm, lm] = (0, dm.useState)(null);
      (0, dm.useEffect)((() => {
        if (!Rm) return;
        const mm = setTimeout((() => {
          lm(null)
        }), 5e3);
        return () => {
          clearTimeout(mm)
        }
      }), [Rm]);
      const Im = (0, dm.useCallback)(((mm, Hm) => {
          lm({
            front: mm,
            content: Am("codeEditorPanels:joinedForCode", {
              panel: Am(nH[mm]),
              group: Am(nH[Hm])
            })
          })
        }), [Am]),
        Nm = (0, dm.useCallback)(((mm, Hm, Um) => {
          Pm(yH(OH.get(), mm, Hm)), Um && "join" in Hm && Im(mm, Hm.join)
        }), [Pm, Im]),
        {
          drag: sm,
          press: pm,
          consumeClick: Qm
        } = MU(Bm, Fm, Nm),
        qm = (0, dm.useRef)(null);
      qm.current = (mm, Hm) => {
        const Um = Hm.target;
        Lm && Um.closest("[data-panel-drag]") && !Um.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && pm(mm, Hm)
      };
      const cm = mm => {
          let Hm = bm.get(mm);
          return Hm || (Hm = document.createElement("div"), Hm.className = "CodeEditorPanelHost", Hm.addEventListener("pointerdown", (Hm => {
            qm.current(mm, Hm)
          })), bm.set(mm, Hm)), Hm
        },
        Xm = (mm, Hm) => {
          const Um = function(mm, Hm, Um, dm) {
            const xm = eH(mm, Um),
              Am = VH(mm, Hm)[xm],
              Dm = dm.groups[Um];
            if (!Am.some((mm => 1 === mm.ids.length && mm.ids[0] === Um)) || !Dm) return null;
            const Bm = TH(xm);
            return (Am.length > 1 ? (Bm ? Dm.height : Dm.width) < 160 : Bm ? dm.codeWidth < 280 : dm.code.height < 160) ? LU(Object.keys(dm.groups).filter((mm => mm !== Um)), Dm, dm) : null
          }(Hm, Fm, mm, pU(cm(mm).closest(".CodeEditorMainArea")));
          return Um ? (Im(mm, Um), yH(Hm, mm, {
            join: Um
          })) : Hm
        },
        tm = (0, dm.useRef)(null),
        jm = Fm.join();
      (0, dm.useLayoutEffect)((() => {
        const mm = tm.current;
        tm.current = Fm;
        const Hm = Fm.filter((Hm => mm && !mm.includes(Hm)));
        if (Dm || 0 === Hm.length) return;
        const Um = OH.get(),
          dm = Hm.reduce(EH, Um),
          xm = 1 === Hm.length ? Xm(Hm[0], dm) : dm;
        WH(xm, Um) || Pm(xm)
      }), [jm, Dm]);
      const Zm = Object.fromEntries(Fm.map((mm => [mm, hm(mm).close]))),
        Cm = VH(Bm, Fm),
        nm = mm => SH(Bm, mm.ids[0]).ids[0],
        om = function(mm) {
          const Hm = Hm => mm[Hm].flatMap((mm => mm.ids)),
            Um = mm => {
              const Um = Hm(mm);
              return Um.length > 0 ? wH.find((mm => {
                let [Hm] = mm;
                return Um.includes(Hm)
              }))[1] : "0px"
            },
            dm = Hm("left").some((mm => "chat" !== mm));
          return {
            left: Um("left"),
            right: dm ? `min(${Um("right")}, calc(70% - ${Um("left")}))` : Um("right"),
            top: iH(Hm("top")),
            bottom: iH(Hm("bottom"))
          }
        }(Cm),
        zm = mm => Cm[mm].length > 0 && (0, Jm.jsx)(HU, {
          dock: mm,
          groups: Cm[mm],
          groupKey: nm,
          size: om[mm],
          hostFor: cm,
          closers: Zm,
          worldExpanded: Um,
          movable: Lm,
          onPress: pm,
          consumeClick: Qm,
          activate: fH,
          hint: Rm
        });
      return (0, Jm.jsxs)(Jm.Fragment, {
        children: [zm("left"), (0, Jm.jsxs)("div", {
          className: Mm()("CodeEditorCentre", {
            HoldsWorld: [...Cm.top, ...Cm.bottom].some((mm => mm.ids.includes("worldView")))
          }),
          children: [zm("top"), (0, Jm.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: xm
          }), zm("bottom")]
        }), zm("right"), sm && (0, Jm.jsx)(aU, {
          drag: sm
        }), Fm.map((mm => (0, tH.createPortal)(hm(mm).content, cm(mm), mm)))]
      })
    }

    function cU(mm) {
      let {
        label: Hm,
        hint: Um
      } = mm;
      return (0, Jm.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, Jm.jsx)("span", {
          children: Hm
        }), (0, Jm.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: Um
        })]
      })
    }

    function vU(mm) {
      let {
        label: Hm,
        hint: Um,
        checked: dm,
        onChange: xm
      } = mm;
      return (0, Jm.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, Jm.jsx)(cU, {
          label: Hm,
          hint: Um
        }), (0, Jm.jsx)(QH.b, {
          checked: dm,
          onChange: mm => {
            xm(mm.target.checked)
          }
        })]
      })
    }

    function XU(mm) {
      let {
        setting: Hm,
        label: Um,
        hint: dm
      } = mm;
      const [xm, Am] = (0, vH.v)(Hm);
      return (0, Jm.jsx)(vU, {
        label: Um,
        hint: dm,
        checked: xm,
        onChange: Am
      })
    }

    function tU() {
      const {
        t: mm
      } = (0, Km.I)(), Hm = (0, KH.b)(), Um = (0, KH.e)();
      return Hm ? (0, Jm.jsx)(Jm.Fragment, {
        children: ["logs", "errors"].map((dm => {
          var xm;
          const Am = pH.u[dm],
            Dm = Hm.state.rules.find((mm => mm.key === Am));
          return Dm ? (0, Jm.jsx)(vU, {
            label: mm("logs" === dm ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: mm("codeEditorConsole:inChatHint"),
            checked: null !== (xm = Um.get(Am)) && void 0 !== xm ? xm : !0 === Dm.value,
            onChange: mm => {
              Um.hold(Am, mm, Hm.send({
                type: "setRule",
                key: Am,
                value: mm
              }, `rule:${Am}`))
            }
          }, Am) : null
        }))
      }) : null
    }

    function jU() {
      const {
        t: mm
      } = (0, Km.I)(), {
        reset: Hm
      } = KU();
      return Hm ? (0, Jm.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, Jm.jsx)(cU, {
          label: mm("codeEditorPanels:panelLayout"),
          hint: mm("codeEditorPanels:panelLayoutHint")
        }), (0, Jm.jsx)(lm.e, {
          className: "CodeEditorButton",
          onClick: Hm,
          children: mm("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function ZU(mm) {
      let {
        engine: Hm,
        onSetEngine: Um,
        aiHints: dm,
        isWorldCode: xm,
        variation: Am
      } = mm;
      const {
        t: Dm
      } = (0, Km.I)(), [Bm] = (0, vH.v)(vH.i), {
        answer: Pm,
        hasPlayer: Lm
      } = (0, cH.d)(qH.g);
      return (0, Jm.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, Jm.jsx)(HH.b, {
          children: Dm("codeEditor:moreOptions")
        }), Hm && (0, Jm.jsx)(vU, {
          label: Dm("codeEditorEngine:toggle"),
          hint: Dm("codeEditorEngine:toggleHint"),
          checked: "ses" === Hm,
          onChange: mm => {
            Um(mm ? "ses" : "quickjs")
          }
        }), dm && (0, Jm.jsx)(vU, {
          label: Dm("codeEditorAiHints:toggle"),
          hint: Dm("codeEditorAiHints:toggleHint"),
          checked: dm.shown,
          onChange: dm.setShown
        }), dm && Lm && (0, Jm.jsx)(vU, {
          label: Dm("aiHelperSafetyCheck:toggle"),
          hint: Dm("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === Pm,
          onChange: XH.d
        }), dm && vH.i.canChange && (0, Jm.jsx)(vU, {
          label: Dm("codeEditorAiKeySafetyCheck:toggle"),
          hint: Dm("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: Bm,
          onChange: XH.c
        }), (0, Jm.jsx)(XU, {
          setting: vH.m,
          label: Dm("codeEditorConsole:errorNotes"),
          hint: Dm("codeEditorConsole:errorNotesHint")
        }), (0, Jm.jsx)(XU, {
          setting: vH.q,
          label: Dm("codeEditorConsole:logNotes"),
          hint: Dm("codeEditorConsole:logNotesHint")
        }), xm && (0, Jm.jsx)(XU, {
          setting: vH.u,
          label: Dm("codeEditorWhatRan:toggle"),
          hint: Dm("codeEditorWhatRan:toggleHint")
        }), (0, Jm.jsx)(tU, {}), (0, Jm.jsx)(jU, {}), Am && (0, Jm.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, Jm.jsx)(MH.f, {
            label: "codeEditor:variationLabel",
            children: (0, Jm.jsx)(bH.b, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: Am.name,
              onValueChange: Am.setName,
              onEnter: Am.reload
            })
          }), (0, Jm.jsx)(lm.z, {
            className: "CodeEditorButton",
            onClick: Am.reload,
            children: Dm("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var CU = Um(1822),
      nU = Um(39798),
      oU = Um(39801);

    function zU(mm) {
      let {
        close: Hm
      } = mm;
      const {
        t: Um
      } = (0, Km.I)(), dm = [{
        name: Um("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: Um("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: Um("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, Jm.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, Jm.jsx)(HH.b, {
          children: Um("codeEditor:tutorialsTitle")
        }), (0, Jm.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: dm.map((mm => (0, Jm.jsx)(lm.d, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              Hm(), (0, oU.G)(mm.tutorial)
            },
            children: mm.name
          }, mm.tutorial)))
        })]
      })
    }
    var JU = Um(25);

    function uU() {
      const {
        t: mm
      } = (0, Km.I)();
      return (0, Jm.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, Jm.jsx)("p", {
          children: mm("winterGameJam:enter")
        }), (0, Jm.jsx)("p", {
          children: mm("winterGameJam:prize")
        })]
      })
    }
    const TU = "winterGameJamPopupShown",
      eU = ["welcome", "docsOverview", "aiHelperOverview"];

    function SU(mm) {
      let {
        onExport: Hm
      } = mm;
      const {
        t: Um
      } = (0, Km.I)(), xm = (0, dm.useRef)(null), Am = (0, dm.useRef)(Hm);
      Am.current = Hm;
      const Dm = () => {
        JU.f.setItem(TU, !0), xm.current = function(mm) {
          let {
            onPublish: Hm
          } = mm;
          return om.NotificationProvider.showCustomPopup({
            body: mm => (0, Jm.jsx)(nm.m, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, Jm.jsx)(uU, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  mm(), Hm()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: Em.d
          })
        }({
          onPublish: () => {
            Am.current("Holiday")
          }
        })
      };
      return (0, dm.useEffect)((() => {
        const mm = () => {
          !0 === JU.f.getItem(TU) || eU.some((mm => null !== (0, oU.n)(mm))) || om.NotificationProvider.hasPopup() || Dm()
        };
        let Hm = setTimeout(mm, 0);
        const Um = () => {
            clearTimeout(Hm), Hm = setTimeout(mm, 0)
          },
          dm = (0, oU.J)(Um),
          Am = om.NotificationProvider.subscribePopupChanges(Um);
        return () => {
          var mm;
          clearTimeout(Hm), dm(), Am(), null === (mm = xm.current) || void 0 === mm || mm.tearDownNotification()
        }
      }), []), (0, Jm.jsxs)(lm.d, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: Um("winterGameJam:button"),
        onClick: Dm,
        children: [(0, Jm.jsx)(Cm.d, {
          name: "snowflake"
        }), (0, Jm.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: Um("winterGameJam:button")
        })]
      })
    }
    var rU = Um(801),
      gU = Um(2660),
      yU = Um(43096),
      EU = Um(3892);
    const VU = (0, dm.forwardRef)((function(mm, Hm) {
      let {
        value: Um,
        onChange: dm,
        onSubmit: xm,
        placeholder: Am,
        maxLength: Dm,
        rows: Bm = 2,
        allowNewLines: Pm = !1,
        onKeyDown: Lm,
        before: Fm
      } = mm;
      const {
        t: hm
      } = (0, Km.I)(), bm = "" !== Um.trim(), am = () => {
        bm && xm()
      };
      return (0, Jm.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [Fm, (0, Jm.jsx)("textarea", {
          ref: Hm,
          className: "PanelPromptInput",
          value: Um,
          maxLength: Dm,
          rows: Bm,
          placeholder: Am,
          spellCheck: !1,
          autoComplete: "off",
          onChange: mm => {
            dm(Pm ? mm.target.value : mm.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: mm => {
            mm.nativeEvent.isComposing || 229 === mm.nativeEvent.keyCode ? mm.stopPropagation() : "Escape" !== mm.key && (mm.stopPropagation(), null === Lm || void 0 === Lm || Lm(mm), mm.defaultPrevented || "Enter" !== mm.key || Pm && mm.shiftKey || (mm.preventDefault(), am()))
          }
        }), (0, Jm.jsx)(lm.d, {
          className: "PanelPromptSend",
          disabled: !bm,
          onClick: am,
          ariaLabel: hm("codeEditorPanels:send"),
          children: (0, Jm.jsx)(Cm.d, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function WU(mm) {
      let {
        inputRef: Hm
      } = mm;
      const {
        t: Um
      } = (0, Km.I)(), {
        messages: xm,
        reportedPlayers: Am,
        channel: Dm
      } = (0, EU.h)(), [Bm, Pm] = (0, dm.useState)(""), Lm = (0, dm.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, Jm.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, Jm.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, Jm.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: Um("codeEditorChat:title")
          })
        }), 0 === xm.length ? (0, Jm.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: Um("codeEditorChat:empty")
        }) : (0, Jm.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, Jm.jsx)(yU.c, {
            messages: xm,
            reportedPlayers: Am
          })
        }), (0, Jm.jsx)(VU, {
          ref: Hm,
          value: Bm,
          onChange: Pm,
          onSubmit: () => {
            (0, EU.f)(Bm), Pm(""), Lm.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: Zm.Dc,
          rows: 1,
          placeholder: Dm ? Um("touchOnly" === (0, rU.c)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: Dm.channelName
          }) : Um("codeEditorChat:placeholder"),
          before: Dm && (0, Jm.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: Dm.elementBgColor
            },
            onClick: () => {
              EU.b.selectNextChannel(), Hm.current.focus()
            },
            children: (0, Jm.jsx)(gU.d, {
              text: Dm.elementContent
            })
          }),
          onKeyDown: mm => {
            const Hm = Bm === Lm.current.text;
            if ("ArrowUp" !== mm.key && "ArrowDown" !== mm.key || !Hm && "" !== Bm) "Tab" === mm.key && !mm.shiftKey && Dm && (mm.preventDefault(), EU.b.selectNextChannel());
            else {
              mm.preventDefault();
              const Um = Hm ? Lm.current.stepsBack : 0;
              Lm.current = (0, EU.d)(Um + ("ArrowUp" === mm.key ? 1 : -1)), Pm(Lm.current.text)
            }
          }
        })]
      })
    }
    var OU = Um(14),
      fU = Um(2663),
      GU = Um(1603);
    class wU {
      constructor(mm, Hm, Um) {
        this.measure = mm, this.apply = Hm, this.now = Um, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var mm, Hm;
        return null !== (mm = null === (Hm = this.last) || void 0 === Hm ? void 0 : Hm.rect) && void 0 !== mm ? mm : null
      }
      sync() {
        const mm = function(mm) {
          const Hm = Math.round(mm.left),
            Um = Math.round(mm.top);
          return {
            left: Hm,
            top: Um,
            width: Math.round(mm.right) - Hm,
            height: Math.round(mm.bottom) - Um
          }
        }(this.measure());
        if (mm.width <= 0 || mm.height <= 0) return;
        const Hm = this.now(),
          Um = this.last;
        let dm = {
          width: mm.width,
          height: mm.height
        };
        null === Um || mm.width === Um.rect.width && mm.height === Um.rect.height || (this.resizing = Hm - this.resizedAt < 100, this.resizedAt = Hm);
        const xm = null !== Um && this.resizing && Hm - this.resizedAt < 100 && (mm.width !== Um.bufferSize.width || mm.height !== Um.bufferSize.height);
        xm && (this.stretchedAt ??= Hm), xm && Hm - this.stretchedAt < 250 ? dm = Um.bufferSize : this.stretchedAt = null;
        const Am = {
          rect: mm,
          bufferSize: dm
        };
        var Dm, Bm;
        null !== Um && (Bm = Am, (Dm = Um).rect.left === Bm.rect.left && Dm.rect.top === Bm.rect.top && Dm.rect.width === Bm.rect.width && Dm.rect.height === Bm.rect.height && Dm.bufferSize.width === Bm.bufferSize.width && Dm.bufferSize.height === Bm.bufferSize.height) || (this.last = Am, this.apply(Am))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function YU(mm) {
      const {
        style: Hm
      } = document.documentElement;
      for (const [Um, dm] of [
          ["--worldViewLeft", null === mm || void 0 === mm ? void 0 : mm.left],
          ["--worldViewTop", null === mm || void 0 === mm ? void 0 : mm.top],
          ["--worldViewWidth", null === mm || void 0 === mm ? void 0 : mm.width],
          ["--worldViewHeight", null === mm || void 0 === mm ? void 0 : mm.height]
        ]) void 0 === dm ? Hm.removeProperty(Um) : Hm.setProperty(Um, `${dm}px`)
    }
    var iU = Um(1592);

    function md(mm) {
      return (0, iU.t)().some((Hm => Hm !== mm))
    }

    function Hd(mm, Hm) {
      return mm.map((mm => Hm ? String(mm) : mm.toFixed(1))).join(", ")
    }

    function Ud(mm) {
      let {
        freeCamera: Hm,
        picking: Um,
        hovered: xm
      } = mm;
      const {
        t: Am
      } = (0, Km.I)(), Dm = (0, dm.useRef)(null), Pm = (0, dm.useRef)(null);
      return (0, dm.useEffect)((() => {
        const mm = (mm, Hm) => {
            mm.textContent !== Hm && (mm.textContent = Hm)
          },
          Um = () => {
            const Um = Hm ? Bm.gameBridge.lookup("freeCameraPos", null) : null;
            mm(Dm.current, Hd(null !== Um && void 0 !== Um ? Um : Bm.gameBridge.lookup("localPos", null), !1));
            const dm = Bm.gameBridge.lookup("targetedBlockPos", null);
            mm(Pm.current, dm ? Hd(dm, !0) : "-")
          };
        return Um(), (0, GU.ob)(Um)
      }), [Hm]), (0, Jm.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, Jm.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: Am(Hm ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, Jm.jsx)("span", {
          ref: Dm
        }), (0, Jm.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: Am("codeEditorWorld:lookingAt")
        }), (0, Jm.jsx)("span", {
          ref: Pm,
          hidden: Um
        }), Um && (0, Jm.jsxs)(Jm.Fragment, {
          children: [(0, Jm.jsx)("span", {
            children: xm ? Hd(xm.pos, !0) : "-"
          }), xm && (0, Jm.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: xm.name
          })]
        })]
      })
    }
    var dd = Um(43365),
      xd = Um(1968);

    function Ad(mm) {
      const Hm = mm.currentTarget.getBoundingClientRect();
      return {
        x: (mm.clientX - Hm.left) / Hm.width,
        y: (mm.clientY - Hm.top) / Hm.height
      }
    }

    function Dd(mm) {
      const [Hm, Um] = (0, dm.useState)(!1), [xm, Am] = (0, dm.useState)(null), Dm = (0, dm.useRef)(null);
      (0, dm.useEffect)((() => {
        if (!Hm) return;
        let mm = null,
          Um = null,
          dm = 1 / 0;
        const xm = (0, GU.jb)((Hm => {
          dm += Hm;
          const xm = Dm.current;
          if (xm === Um && dm < 100) return;
          Um = xm, dm = 0;
          const Pm = xm && Bm.gameBridge.lookup("blockAtViewPoint", xm);
          var Lm, Fm;
          (Lm = Pm) === (Fm = mm) || null !== Lm && null !== Fm && Lm.name === Fm.name && (0, dd.d)(Lm.pos, Fm.pos) && (0, dd.d)(Lm.normal, Fm.normal) || (mm = Pm, Am(Pm), Bm.gameBridge.send("setBlockHighlight", Pm))
        }));
        return () => {
          xm(), null !== mm && Bm.gameBridge.send("setBlockHighlight", null), Am(null)
        }
      }), [Hm]);
      const Pm = (0, dm.useCallback)((() => {
        Um(!1)
      }), []);
      NU(Hm, Pm);
      const Lm = dm => {
          if (!Hm) return;
          const xm = Bm.gameBridge.lookup("blockAtViewPoint", Ad(dm));
          null !== xm && (Um(!1), mm(xm.pos))
        },
        Fm = Hm ? (0, xd.e)(Lm, "pointerup") : null,
        hm = {
          onPointerDown: mm => {
            null === Fm || void 0 === Fm || Fm.onPointerDown(mm)
          },
          onPointerMove: mm => {
            Dm.current = Ad(mm)
          },
          onPointerLeave: () => {
            Dm.current = null
          },
          onPointerUp: null === Fm || void 0 === Fm ? void 0 : Fm.onPointerUp,
          onClick: mm => {
            "pointerType" in mm.nativeEvent && "touch" === mm.nativeEvent.pointerType || Lm(mm)
          }
        };
      return {
        picking: Hm,
        setPicking: Um,
        hovered: xm,
        slotHandlers: hm
      }
    }

    function Bd(mm) {
      Bm.gameBridge.send("setFreeCameraMovesFly", mm)
    }

    function Pd(mm) {
      let {
        shown: Hm,
        inView: Um,
        setShown: xm,
        canInsertCode: Bm,
        unlock: Pm
      } = mm;
      const {
        t: Lm
      } = (0, Km.I)(), {
        isTouchScreen: hm
      } = (0, OU.l)(["isTouchScreen"]), bm = (0, dm.useRef)(null), am = (0, dm.useCallback)((() => {
        var mm;
        null === (mm = bm.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === mm || mm.focus()
      }), []), {
        control: km,
        take: Im,
        release: Nm,
        blocked: sm
      } = function(mm, Hm) {
        const [Um, xm] = (0, dm.useState)("none"), Am = (0, dm.useRef)("none"), [Bm, Pm] = (0, dm.useState)(!1), Lm = mm => {
          Am.current = mm, xm(mm)
        }, Fm = (0, dm.useCallback)((() => {
          const Um = Am.current;
          "none" !== Um && (Lm("none"), (0, iU.x)(Hm.request), "mouse" === Um && mm())
        }), [mm, Hm]), hm = (0, dm.useCallback)((mm => {
          md(Hm.request) ? Pm(!0) : (Lm("mouse" === mm && "touchOnly" !== (0, rU.c)() ? "mouse" : "touch"), (0, iU.u)(Hm.request))
        }), [Hm]);
        return (0, Dm.e)("pointerLockUpdate", (mm => {
          mm && "touch" === Am.current && "touchOnly" !== (0, rU.c)() ? Lm("mouse") : mm || "mouse" !== Am.current || Fm()
        })), (0, dm.useEffect)((() => {
          if (!Bm) return;
          const mm = () => {
            md(Hm.request) || Pm(!1)
          };
          return mm(), (0, iU.m)(mm)
        }), [Bm, Hm]), NU("none" !== Um, Fm), (0, dm.useEffect)((() => {
          if ("none" === Um) return;
          const mm = mm => {
            (0, IU.i)(mm.target) && Fm()
          };
          return document.addEventListener("focusin", mm), () => {
            document.removeEventListener("focusin", mm)
          }
        }), [Um, Fm]), (0, dm.useEffect)((() => (document.addEventListener("pointerlockerror", Fm), () => {
          document.removeEventListener("pointerlockerror", Fm)
        })), [Fm]), (0, dm.useEffect)((() => () => {
          "none" !== Am.current && Hm.wanted() && (0, iU.x)(Hm.request)
        }), [Hm]), {
          control: Um,
          take: hm,
          release: Fm,
          blocked: Bm
        }
      }(am, Pm), pm = (0, jH.l)(ZH.g);
      (0, dm.useEffect)((() => {
        "touch" !== km || "shown" !== Hm || pm ? "none" === km && "expanded" === Hm && xm("shown") : xm("expanded")
      }), [km, pm]),
      function(mm, Hm, Um) {
        const xm = (0, dm.useRef)(Hm);
        xm.current = Hm;
        const Am = (0, dm.useRef)(null);
        (0, dm.useLayoutEffect)((() => {
          if (!Um) return;
          const Hm = new wU((() => mm.current.getBoundingClientRect()), (mm => {
            var Hm;
            "none" !== xm.current && YU(null !== (Hm = null === mm || void 0 === mm ? void 0 : mm.rect) && void 0 !== Hm ? Hm : null), (0, GU.vb)().setGameView(mm)
          }), (() => performance.now()));
          Am.current = Hm, Hm.sync();
          const dm = (0, GU.ib)((() => {
            Hm.sync()
          }));
          return () => {
            dm(), OU.d.set({
              worldPanelHud: null
            }), Hm.stop(), Am.current = null
          }
        }), [mm, Um]), (0, dm.useLayoutEffect)((() => {
          const mm = Am.current;
          mm && (mm.sync(), YU("none" === Hm ? null : mm.rect), OU.d.set({
            worldPanelHud: Hm
          }))
        }), [Hm, Um])
      }(bm, "touch" === km ? "touchControls" : "none", Um), (0, dm.useEffect)((() => {
        Um || Nm()
      }), [Um, Nm]);
      const {
        picking: Qm,
        setPicking: qm,
        hovered: cm,
        slotHandlers: {
          onPointerDown: Xm,
          ...tm
        }
      } = Dd((mm => {
        Am.l.Oh("CodeEditorInsertText", {
          text: `[${mm.join(", ")}]`,
          focus: !hm
        }), (0, ZH.g)() && xm("hidden")
      })), jm = function() {
        const {
          allowed: mm,
          movesFly: Hm
        } = (0, Fm.h)("freeCamera"), Um = (0, dm.useRef)(Hm), xm = (0, dm.useRef)(Hm);
        return xm.current !== Hm && (xm.current = Hm, Um.current = Hm), (0, dm.useEffect)((() => () => {
          Um.current && Bd(!1)
        }), []), {
          allowed: mm,
          on: Hm,
          toggle: () => {
            Um.current = !Hm, Bd(!Hm)
          }
        }
      }(), Zm = (0, Rm.n)("hideCoordinates"), nm = (0, Fm.h)("localPlayerAlive"), om = !nm || sm;
      (0, dm.useEffect)((() => {
        nm || Nm()
      }), [nm, Nm]), (0, dm.useEffect)((() => {
        !om && Bm && Um || qm(!1)
      }), [om, Bm, Um, qm]);
      const zm = jm.on ? lm.h : lm.d,
        um = Qm ? lm.h : lm.d;
      return (0, Jm.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, Jm.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, Jm.jsx)("span", {
            className: "WorldPanelTitle",
            children: Lm("codeEditorWorld:title")
          }), "touch" === km && !pm && (0, Jm.jsx)(lm.d, {
            className: "WorldPanelButton",
            onClick: Nm,
            children: Lm("codeEditorWorld:backToCode")
          }), !om && jm.allowed && !hm && (0, Jm.jsx)(CU.d, {
            tooltipInner: Lm("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, Jm.jsx)(zm, {
              className: "WorldPanelButton",
              ariaPressed: jm.on,
              ariaLabel: Lm("codeEditorWorld:freeCamera"),
              onClick: jm.toggle,
              children: (0, Jm.jsx)(Cm.d, {
                name: "video"
              })
            })
          }), !om && Bm && (0, Jm.jsx)(CU.d, {
            tooltipInner: Lm("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, Jm.jsxs)(um, {
              className: "WorldPanelButton",
              ariaPressed: Qm,
              onClick: () => {
                Nm(), qm(!Qm)
              },
              children: [(0, Jm.jsx)(Cm.d, {
                name: "crosshairs"
              }), Lm("codeEditorWorld:pick")]
            })
          })]
        }), !Zm && (0, Jm.jsx)(Ud, {
          freeCamera: jm.on,
          picking: Qm,
          hovered: cm
        }), (0, Jm.jsxs)("div", {
          ref: bm,
          className: Mm()("WorldPanelSlot", {
            TouchControl: "touch" === km,
            Picking: Qm
          }),
          onPointerDown: mm => {
            0 !== mm.button || om || Qm || Im(mm.pointerType), Xm(mm)
          },
          ...tm,
          children: [!om && !Qm && (0, Jm.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !om && "touch" !== km && (0, Jm.jsxs)("div", {
            className: "WorldPanelHint",
            children: [Qm && Lm(hm ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !Qm && "none" === km && !jm.on && Lm(hm ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !Qm && "none" === km && jm.on && Lm("codeEditorWorld:clickToFly"), "mouse" === km && (0, Jm.jsxs)(Jm.Fragment, {
              children: [(0, Jm.jsx)(fU.e, {
                noaAction: "OpenLobbyLeaderboard"
              }), Lm("codeEditorWorld:backToCode")]
            })]
          }), om && (0, Jm.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, Jm.jsx)("span", {
              children: Lm(nm ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, Jm.jsx)(lm.d, {
              onClick: lU.d,
              children: Lm("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var Ld = Um(5755),
      Fd = Um(5492),
      hd = Um(43367),
      bd = Um(43374);

    function kd(mm) {
      return "notStarted" === mm.verdict || "failed" === mm.verdict || "notRun" === mm.verdict
    }

    function Rd(mm, Hm) {
      return "pending" === Hm.verdict ? mm("codeEditorConsole:blockRunPending", {
        n: Hm.id
      }) : "failed" === Hm.verdict ? mm("codeEditorConsole:blockRunFailed", {
        n: Hm.id
      }) : "notRun" === Hm.verdict ? void 0 === Hm.reason ? mm("codeEditorConsole:blockRunNotRun", {
        n: Hm.id
      }) : mm("codeEditorConsole:blockRunNotRunBecause", {
        n: Hm.id,
        reason: Hm.reason
      }) : mm("codeEditorConsole:blockRunRan", {
        n: Hm.id
      })
    }

    function ld(mm, Hm) {
      return "pending" === Hm.verdict ? mm("codeEditorConsole:runPending", {
        n: Hm.id
      }) : kd(Hm) ? mm("failed" === Hm.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: Hm.id
      }) : "unchanged" === Hm.verdict ? mm("codeEditorConsole:runUnchanged", {
        n: Hm.id
      }) : Hm.callbacks.length > 0 ? mm("codeEditorConsole:runRunning", {
        n: Hm.id,
        callbacks: Hm.callbacks.join(", ")
      }) : mm("codeEditorConsole:runRunningNoCallbacks", {
        n: Hm.id
      })
    }
    const Id = (0, dm.memo)((function(mm) {
      let {
        entry: Hm,
        goToLine: Um
      } = mm;
      const {
        t: xm
      } = (0, Km.I)(), [Am, Dm] = (0, dm.useState)(!1), Bm = (0, pH.r)(Hm.kind), {
        location: Pm
      } = Hm;
      return (0, Jm.jsxs)("div", {
        className: Mm()("ConsoleRow", {
          ConsoleRowError: Bm,
          ConsoleRowNotice: "notice" === Hm.kind,
          ConsoleRowResult: "result" === Hm.kind
        }),
        children: [(0, Jm.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== Hm.callback && (0, Jm.jsx)("span", {
            className: "ConsoleRowCallback",
            children: Hm.callback
          }), (0, Jm.jsx)("span", {
            className: "ConsoleRowText",
            children: Bm ? (0, hd.d)(Hm.text, void 0, void 0 === Hm.callback).text : Hm.text
          }), Hm.count > 1 && (0, Jm.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": xm("codeEditorConsole:repeats", {
              count: Hm.count
            }),
            children: ["\xd7", Hm.count]
          }), Pm && (0, Jm.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": Hm.codeBlock ? xm("codeEditorConsole:goToBlockLine", {
              line: Pm.line
            }) : xm("codeEditorConsole:goToLine", {
              path: Pm.path,
              line: Pm.line
            }),
            onClick: () => {
              Um(Pm)
            },
            children: Hm.codeBlock ? xm("codeEditorConsole:blockLine", {
              line: Pm.line
            }) : `${Pm.path}:${Pm.line}`
          }), Bm && (0, Jm.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": Am,
            onClick: () => {
              Dm(!Am)
            },
            children: xm(Am ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), Am && (0, Jm.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: Hm.text
        })]
      })
    }));

    function Nd(mm) {
      var Hm;
      let {
        state: Um,
        filter: xm,
        codeBlock: Am,
        goToLine: Dm
      } = mm;
      const {
        t: Bm
      } = (0, Km.I)(), Pm = (0, dm.useRef)(null), Lm = (0, dm.useRef)(!0), Fm = (0, dm.useRef)(0);
      (0, dm.useLayoutEffect)((() => {
        const mm = Pm.current;
        Lm.current && (mm.scrollTop = mm.scrollHeight)
      }), [Um.entries, Um.runs, xm]), (0, dm.useEffect)((() => {
        const mm = Pm.current,
          Hm = new ResizeObserver((() => {
            Lm.current && (mm.scrollTop = mm.scrollHeight)
          }));
        return Hm.observe(mm), () => {
          Hm.disconnect()
        }
      }), []);
      const hm = new Map;
      for (const dm of Um.entries) {
        if (!(0, bd.d)(dm, xm)) continue;
        const mm = hm.get(dm.runId);
        mm ? mm.push(dm) : hm.set(dm.runId, [dm])
      }
      const bm = mm => (0, Jm.jsx)(Id, {
        entry: mm,
        goToLine: Dm
      }, mm.id);
      return (0, Jm.jsx)("div", {
        className: "ConsoleListView",
        children: (0, Jm.jsxs)("div", {
          ref: Pm,
          className: "ConsoleList",
          onScroll: mm => {
            const Hm = mm.currentTarget,
              Um = Hm.scrollTop < Fm.current;
            Fm.current = Hm.scrollTop, Lm.current = Hm.scrollHeight - Hm.scrollTop - Hm.clientHeight < 8 || Lm.current && !Um
          },
          children: [(null !== (Hm = hm.get(0)) && void 0 !== Hm ? Hm : []).map(bm), Um.runs.map((mm => {
            var Hm;
            return (0, Jm.jsxs)(dm.Fragment, {
              children: [(0, Jm.jsx)("div", {
                className: Mm()("ConsoleRunDivider", {
                  ConsoleRunFailed: kd(mm)
                }),
                children: Am ? Rd(Bm, mm) : ld(Bm, mm)
              }), (null !== (Hm = hm.get(mm.id)) && void 0 !== Hm ? Hm : []).map(bm)]
            }, mm.id)
          }))]
        })
      })
    }

    function sd(mm) {
      let {
        store: Hm,
        codeBlock: Um,
        run: xm,
        goToLine: Am
      } = mm;
      const {
        t: Dm
      } = (0, Km.I)(), Bm = (0, Fd.e)(Hm), [Pm, Lm] = (0, dm.useState)("all"), Fm = 0 === Bm.entries.length && 0 === Bm.runs.length;
      return (0, Jm.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, Jm.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, Jm.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: Dm("codeEditorConsole:title")
          }), xm && (0, Jm.jsx)(CU.d, {
            tooltipInner: Dm(Um ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, Jm.jsxs)(lm.h, {
              className: "CodeEditorConsoleButton",
              onClick: xm,
              children: [(0, Jm.jsx)(Cm.d, {
                name: "play"
              }), Dm("codeEditorConsole:run")]
            })
          }), (0, Jm.jsx)(CU.d, {
            tooltipInner: Dm("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, Jm.jsx)(lm.d, {
              className: "CodeEditorConsoleButton",
              ariaLabel: Dm("codeEditorConsole:clear"),
              onClick: () => {
                Hm.clear()
              },
              children: (0, Jm.jsx)(Cm.d, {
                name: "trash-can"
              })
            })
          })]
        }), (0, Jm.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, Jm.jsx)(Ld.e, {
            options: [{
              value: "all",
              label: Dm("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: Dm("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: Dm("codeEditorConsole:filterLogs")
            }],
            value: Pm,
            onChange: Lm,
            ariaLabel: Dm("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), Fm && (0, Jm.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: Dm(xm ? Um ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !Fm && (0, Jm.jsx)(Nd, {
          state: Bm,
          filter: Pm,
          codeBlock: Um,
          goToLine: Am
        })]
      })
    }
    var pd = Um(43381);

    function Md(mm) {
      let {
        store: Hm,
        codeBlock: Um,
        run: xm,
        goToLine: Am
      } = mm;
      const [Dm, Bm] = (0, vH.v)(vH.l), Pm = null !== Hm && Dm, Lm = (0, dm.useCallback)((() => {
        Bm(!0), fH("console")
      }), [Bm]), Fm = (0, dm.useCallback)((() => {
        Bm(!1)
      }), [Bm]), hm = (0, dm.useCallback)((() => {
        Dm ? Fm() : Lm()
      }), [Dm, Fm, Lm]);
      (0, dm.useEffect)((() => {
        if (null !== Hm) return function(mm, Hm, Um) {
          var dm, xm;
          if (!Hm) {
            let mm = 0;
            return pd.d.subscribeErrors((Hm => {
              let {
                mine: dm,
                runId: xm
              } = Hm;
              dm && xm !== mm && !(0, ZH.g)() && (mm = xm, Um())
            }))
          }
          let Am = null !== (dm = null === (xm = mm.getState().runs.at(-1)) || void 0 === xm ? void 0 : xm.id) && void 0 !== dm ? dm : 0;
          return mm.subscribe((() => {
            const Hm = mm.getState().runs.at(-1);
            "failed" !== (null === Hm || void 0 === Hm ? void 0 : Hm.verdict) || Hm.id === Am || (0, ZH.g)() || (Am = Hm.id, Um())
          }))
        }(Hm, Um, Lm)
      }), [Hm, Um, Lm]);
      const bm = (0, dm.useCallback)((mm => {
        let {
          path: Hm,
          line: Um,
          column: dm
        } = mm;
        Am(Hm, Um, void 0 === dm ? void 0 : dm - 1)
      }), [Am]);
      return {
        shown: Pm,
        toggle: hm,
        close: Fm,
        render: () => Hm && (0, Jm.jsx)(sd, {
          store: Hm,
          codeBlock: Um,
          run: xm,
          goToLine: bm
        })
      }
    }
    var Kd = Um(3931),
      Qd = Um(43067),
      qd = Um(43397),
      cd = Um(43388),
      vd = Um(43393);

    function Xd(mm) {
      return mm.join(",")
    }
    const td = {
      entries: [],
      runs: [],
      activity: null
    };
    class jd {
      constructor() {
        this.state = td, this.nextRunId = 1, this.merger = new cd.c, this.listeners = new Set, this.getState = () => this.state, this.subscribe = mm => (this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const mm = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((Hm => Hm === mm || (0, bd.h)(Hm)))
          })
        }
      }
      startRun(mm) {
        this.merger.forgetRepeats();
        const Hm = {
            id: this.nextRunId++,
            startedAt: mm,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          Um = [...this.state.runs, Hm],
          dm = Um.length > 50 ? Um[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === dm ? Um : Um.slice(1),
          entries: null === dm ? this.state.entries : this.state.entries.filter((mm => mm.runId > dm))
        }), Hm
      }
      settle(mm, Hm) {
        const Um = this.state.runs.find((Hm => {
          let {
            id: Um
          } = Hm;
          return Um === mm
        }));
        Um && (0, bd.h)(Um) && this.setState({
          ...this.state,
          runs: this.state.runs.map((mm => mm === Um ? {
            ...mm,
            ...Hm
          } : mm))
        })
      }
      addLine(mm, Hm, Um) {
        var dm, xm, Am;
        const Dm = null === (dm = Hm.codeBlock) || void 0 === dm ? void 0 : dm.line,
          Bm = void 0 === Dm ? Hm : {
            ...Hm,
            location: {
              path: qd.b,
              line: Dm
            }
          },
          Pm = null !== (xm = null === (Am = this.state.runs.at(-1)) || void 0 === Am ? void 0 : Am.id) && void 0 !== xm ? xm : 0,
          {
            entries: Lm,
            runs: Fm
          } = this.merger.add(this.state.entries, this.state.runs, Bm, mm, Pm, Um);
        this.setState({
          ...this.state,
          entries: Lm,
          runs: Fm
        })
      }
      setState(mm) {
        this.state = mm;
        for (const Hm of this.listeners) Hm()
      }
    }
    const Zd = new class {
      constructor(mm) {
        this.deps = mm, this.blocks = new Map, this.leaveArmed = !1, mm.source.subscribeChat((mm => {
          this.addLine(mm)
        })), mm.source.subscribeRuns((mm => {
          this.settleRun(mm)
        }))
      }
      forBlock(mm) {
        return this.blockAt(mm)
      }
      startRun(mm) {
        const Hm = this.blockAt(mm),
          Um = Hm.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          Hm.settle(Um.id, {
            verdict: "notRun"
          })
        }), pd.c), Um.id
      }
      blockAt(mm) {
        this.armLeave();
        const Hm = Xd(mm);
        let Um = this.blocks.get(Hm);
        return Um || (Um = new jd, this.blocks.set(Hm, Um)), Um
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(mm) {
        var Hm;
        null === (Hm = this.blocks.get(Xd(mm.pos))) || void 0 === Hm || Hm.settle(mm.runId, {
          verdict: mm.verdict,
          ..."notRun" === mm.verdict && null !== mm.reason ? {
            reason: mm.reason
          } : {}
        })
      }
      addLine(mm) {
        let {
          content: Hm,
          worldCodeOutput: Um
        } = mm;
        var dm;
        null !== Um && void 0 !== Um && Um.codeBlock && (null === (dm = this.blocks.get(Xd(Um.codeBlock.pos))) || void 0 === dm || dm.addLine((0, Kd.h)(Hm), Um, this.deps.now()))
      }
    }({
      source: new vd.c,
      onNextLeave: Qd.b,
      now: Date.now,
      setTimeout: (mm, Hm) => {
        window.setTimeout(mm, Hm)
      }
    });

    function Cd(mm) {
      let {
        Ib: Hm,
        setWorld: Um,
        toggleWorld: dm,
        aiShown: xm,
        closeAi: Am
      } = mm;
      const {
        t: Dm
      } = (0, Km.I)(), Bm = xm ? "ai" : "hidden" !== Hm ? "world" : "code", Pm = [{
        value: "code",
        label: Dm("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: Dm("codeEditorWorld:title")
      }];
      xm && Pm.push({
        value: "ai",
        label: Dm("codeEditorWorld:aiPane")
      });
      return (0, Jm.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, Jm.jsx)(Ld.e, {
          options: Pm,
          value: Bm,
          onChange: mm => {
            "world" !== mm ? (xm && Am(), Um("hidden")) : "hidden" === Hm ? dm() : Am()
          },
          ariaLabel: Dm("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var nd = Um(1559),
      od = Um(3036);

    function zd(mm) {
      let {
        forceOpen: Hm,
        children: Um
      } = mm;
      const {
        t: xm
      } = (0, Km.I)(), [Am, Dm] = (0, dm.useState)(!1), Bm = Am || Hm, Pm = (0, dm.useRef)(null), Lm = (0, dm.useRef)(null), Fm = (0, dm.useCallback)((() => {
        Dm(!1)
      }), []);
      return (0, od.b)(Pm, Fm), NU(Am, Fm), (0, nd.v)("popup", Lm, Fm, Bm), (0, Jm.jsxs)("div", {
        ref: Pm,
        className: "CodeEditorWindowsMenu",
        children: [(0, Jm.jsx)(CU.d, {
          tooltipInner: xm("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: Bm,
          children: (0, Jm.jsxs)(lm.z, {
            className: "CodeEditorButton",
            ariaExpanded: Bm,
            onClick: () => {
              Dm(!Am)
            },
            children: [xm("codeEditorPanels:windows"), (0, Jm.jsx)(Cm.d, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), Bm && (0, Jm.jsx)(am.d, {
          level: 3,
          surface: "raised",
          ref: Lm,
          className: "CodeEditorWindowsList",
          children: Um
        })]
      })
    }
    const Jd = (0, dm.forwardRef)((function(mm, Hm) {
      let {
        id: Um,
        shown: dm,
        toggle: xm,
        className: Am
      } = mm;
      const {
        t: Dm
      } = (0, Km.I)();
      return (0, Jm.jsxs)("label", {
        ref: Hm,
        className: Mm()("CodeEditorWindowEntry", Am),
        "data-pad-focusable": !0,
        children: [(0, Jm.jsx)(Cm.d, {
          name: oH[Um]
        }), (0, Jm.jsx)("span", {
          className: "CodeEditorWindowName",
          children: Dm(nH[Um])
        }), (0, Jm.jsx)(QH.b, {
          checked: dm,
          onChange: xm
        })]
      })
    }));
    var ud = Um(7181),
      Td = Um(7103),
      ed = Um(1321),
      Sd = Um(1336),
      rd = Um(39828),
      gd = Um(39822);
    const yd = {
        request: iU.d,
        wanted: () => (0, Sd.i)(ed.d.stack())
      },
      Ed = {
        request: iU.h,
        wanted: () => null !== ed.d.topDialog()
      };
    var Vd = Um(1918);

    function Wd() {
      return (0, Vd.m)({
        byPlayer: !0
      }), !0
    }

    function Od(mm, Hm) {
      const Um = (0, dm.useRef)(Hm);
      Um.current = Hm, (0, dm.useEffect)((() => {
        if (!mm) return;
        const Hm = mm => {
          (0, IU.i)(mm.target) && !(0, IU.d)(mm) && (0, Nm.w)(mm.code) && (mm.stopPropagation(), mm.preventDefault(), function(mm) {
            const Hm = Um => {
              Um.code === mm && ("keyup" === Um.type ? (window.removeEventListener("keydown", Hm, !0), window.removeEventListener("keyup", Hm, !0)) : Um.repeat && Um.stopPropagation())
            };
            window.addEventListener("keydown", Hm, !0), window.addEventListener("keyup", Hm, !0)
          }(mm.code), Um.current())
        };
        window.addEventListener("keydown", Hm, !0);
        const dm = (0, lU.b)(Wd);
        return () => {
          window.removeEventListener("keydown", Hm, !0), dm()
        }
      }), [mm])
    }
    var fd = Um(43402),
      Gd = Um(1972),
      wd = Um(4959);
    const Yd = (0, dm.lazy)((() => Promise.all([Um.e(367), Um.e(364), Um.e(366), Um.e(363), Um.e(120), Um.e(365), Um.e(141), Um.e(169), Um.e(362)]).then((() => Um(55370))))),
      mx = (0, dm.lazy)((() => Promise.all([Um.e(115), Um.e(117), Um.e(118), Um.e(116), Um.e(369)]).then((() => Um(55526))))),
      Hx = (0, dm.lazy)((() => Promise.all([Um.e(367), Um.e(366), Um.e(120), Um.e(117), Um.e(118), Um.e(116), Um.e(365), Um.e(141), Um.e(129)]).then((() => Um(55530)))));

    function Ux(mm) {
      return Bm.gameBridge.query("worldCodeAiChunk", mm)
    }

    function dx() {
      return Bm.gameBridge.query("worldCodeAiGameState", null)
    }

    function xx(mm) {
      const {
        gsUrl: Hm,
        gameNameWithVariation: Um,
        lobbyName: dm
      } = LH();
      return (0, bm.postJsonWithMetricsCookiesAndJsonResponse)(`${Hm}/code/get-lobby-code`, hm.tb["get-lobby-code"].toBuffer({
        gameNameWithVariation: Um,
        lobbyName: dm,
        path: mm
      }), {
        retries: 1
      })
    }

    function Ax(mm) {
      void 0 !== mm && (0, Gd.reportAnalyticsClick)({
        id: "code_editor.open",
        value: mm
      })
    }
    let Dx = !1;
    const Bx = [],
      Px = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      Lx = (0, dm.memo)((function(mm) {
        var Hm, Um, pm, zm;
        let {
          show: Sm,
          onOpen: gm,
          onClose: ym,
          isLobbyCode: Wm
        } = mm;
        const Om = (0, dm.useRef)(""),
          [fm, Gm] = (0, dm.useState)(null),
          wm = (0, dm.useRef)(Wm),
          [HH, UH] = (0, dm.useState)({
            message: null,
            type: null
          }),
          [dH, xH] = (0, dm.useState)(""),
          AH = HH.message ? HH : {
            message: dH,
            type: "warning"
          },
          [DH, PH] = (0, dm.useState)(!0),
          [hH, bH] = (0, vH.v)(vH.p),
          [aH, kH] = (0, vH.v)(vH.h),
          [RH, pH] = (0, dm.useState)(!1),
          [MH, KH] = (0, dm.useState)(!1),
          QH = (0, dm.useRef)(null),
          qH = (0, dm.useRef)(!1);
        (0, dm.useEffect)((() => {
          var mm;
          MH && qH.current && (qH.current = !1, null === (mm = QH.current) || void 0 === mm || mm.focus())
        }), [MH]);
        const cH = (0, ud.i)(),
          XH = (0, dm.useRef)(null),
          tH = (0, dm.useRef)(null);
        (0, dm.useEffect)((() => {
          Sm && (XH.current = null)
        }), [Sm]);
        const {
          worldPanelHud: jH
        } = (0, OU.l)(["worldPanelHud"]), nH = (0, ed.k)(Sd.D), oH = (0, ed.k)(Sd.f), zH = (0, ed.k)(Sd.j), JH = (0, ed.k)(wd.h), uH = (0, ed.k)(wd.g), TH = mm => {
          !Sm || "report" === mm && Wm || (Wm || (XH.current = mm), kU.current = !0)
        };
        (0, Dm.e)("OpenReportMenu", (() => {
          TH("report")
        })), (0, Dm.e)("OpenStoreFromCodeEditor", (() => {
          TH("store")
        })), (0, dm.useEffect)((() => {
          const mm = XH.current;
          null === mm || "report" === mm && ("makeReport" === nH || "makeDiscordReport" === nH) || "store" === mm && oH || (XH.current = null, zH ? Am.l.Oh("EditCodeBlock", {
            pos: fm,
            canChangePos: wm.current
          }) : (0, oU.A)())
        }), [nH, oH, zH, fm]);
        const eH = (0, dm.useRef)(!1);
        (0, dm.useEffect)((() => {
          Wm && (JH ? Sm ? eH.current && (eH.current = !1, tH.current = dd.current, Am.l.Oh("EditLobbyCode", {
            pos: fm
          })) : eH.current = !0 : eH.current && (eH.current = !1, (0, oU.A)()))
        }), [JH, Sm, Wm, fm]), (0, dm.useEffect)((() => {
          if (Sm) return () => {
            tH.current = null
          }
        }), [Sm]);
        const [SH, rH] = function() {
          const [mm, Hm] = (0, dm.useState)(Dx);
          return (0, Dm.e)("CodeEditorAiHelperShown", (mm => {
            Hm(mm)
          })), [mm, (0, dm.useCallback)((mm => {
            Dx = mm, Am.l.Oh("CodeEditorAiHelperShown", mm)
          }), [])]
        }(), [gH, yH] = (0, dm.useState)(null), [EH, VH] = (0, dm.useState)([]), [WH, OH] = (0, dm.useState)(0), [GH, wH] = (0, dm.useState)(0), [YH, iH] = (0, dm.useState)(""), mU = (0, dm.useRef)(null), [HU, UU] = (0, dm.useState)(Wm ? fd.c : null), dU = Wm || null !== fm, xU = (0, Rm.n)("canEditCode"), AU = (0, Rm.n)("canUseDevCreativeItems"), DU = (0, nU.i)("welcome"), BU = (0, nU.i)("docsOverview"), PU = BU ? "docsOverview" : "welcome", LU = null !== BU && void 0 !== BU ? BU : DU, FU = !!xU && ("docsButton" === LU || "hideDocsButton" === LU), hU = (0, nU.i)("aiHelperOverview"), bU = hU ? "aiHelperOverview" : "welcome", aU = null !== hU && void 0 !== hU ? hU : DU, kU = (0, dm.useRef)(!1), RU = (0, dm.useRef)(!1), IU = (0, dm.useRef)(null), [NU, sU] = (0, dm.useState)(""), [pU, MU] = (0, dm.useState)(!1), [KU, cU] = (0, dm.useState)(null), vU = (0, Fm.h)("connectedGame"), XU = Wm && xU && "classic" === vU.gameNameWithVariation && !(0, Qm.C)(vU.lobbyName), [tU, jU] = (0, dm.useState)(null), [JU, uU] = (0, dm.useState)({
          [qm.f]: ""
        }), [TU, eU] = (0, dm.useState)(void 0), rU = `${vU.gameNameWithVariation}/${vU.lobbyName}`;
        (0, dm.useEffect)((() => {
          eU(void 0)
        }), [rU]);
        const [gU, yU] = (0, dm.useState)({
          assets: {},
          revision: 0
        }), EU = (0, dm.useRef)(gU), VU = (0, dm.useCallback)((mm => {
          var Hm;
          mm.revision < EU.current.revision || (EU.current = mm, yU(mm), xH(mm.startupError ? `Schematics could not load: ${mm.startupError}` : ""), null === (Hm = Id.current) || void 0 === Hm || Hm.onLobbyFilesChanged({
            ...Ld.current,
            ...(0, rm.j)(mm.assets)
          }))
        }), []), [fU, GU] = (0, dm.useState)(qm.f), [wU, YU] = (0, dm.useState)(null), [iU, md] = (0, dm.useState)(null), Hd = (0, dm.useRef)(!1), Ud = (0, dm.useRef)(null), dd = (0, dm.useRef)(fU);
        dd.current = fU;
        const xd = (0, dm.useRef)(wU);
        xd.current = wU;
        const Ad = wU ? null : KU,
          Dd = Ad && !Ad.engineLocked ? Ad.worldCodeEngine : null,
          Bd = (0, dm.useRef)(iU);
        Bd.current = iU;
        const Ld = (0, dm.useRef)(JU);
        Ld.current = JU;
        const Fd = (0, dm.useRef)(null),
          hd = (0, dm.useRef)(null),
          [bd, kd] = (0, dm.useState)(!1),
          Rd = (0, im.t)(),
          ld = (0, dm.useRef)([]),
          Id = (0, dm.useRef)(null),
          Nd = (0, dm.useRef)(null),
          sd = (0, dm.useRef)(null);

        function Kd(mm) {
          UH(mm), clearTimeout(IU.current), IU.current = setTimeout((() => {
            UH({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const Qd = (0, dm.useCallback)((function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Hd.current && Ud.current && (Bm.gameBridge.send("sendCodeCollab", {
              Ad: cm.b.Leave,
              Dd: (0, cm.u)(Ud.current),
              vL: !!mm || null
            }), Hd.current = !1, Ud.current = null), jU(null)
          }), []),
          cd = (0, dm.useCallback)((mm => {
            const Hm = {
              kind: "lobby",
              path: mm
            };
            Ud.current = Hm, GU(mm), Om.current = "", Bm.gameBridge.send("sendCodeCollab", {
              Ad: cm.b.Join,
              Dd: (0, cm.u)(Hm)
            }), Hd.current = !0
          }), []),
          vd = (0, dm.useCallback)((mm => {
            var Hm;
            const Um = null === (Hm = Nd.current) || void 0 === Hm ? void 0 : Hm.collabState;
            return Um && "lobby" === Um.docKey.kind && Um.docKey.path === mm && dd.current === mm ? Promise.resolve({
              doc: Um.doc,
              version: Um.version,
              clientID: Um.clientID,
              docKey: Um.docKey,
              httpConfig: Um.httpConfig
            }) : new Promise(((Hm, Um) => {
              const dm = setTimeout((() => {
                  ld.current = ld.current.filter((mm => mm !== xm)), Um(new Error(`Timed out joining ${mm}`))
                }), 15e3),
                xm = Um => {
                  "lobby" === Um.docKey.kind && Um.docKey.path === mm && (clearTimeout(dm), ld.current = ld.current.filter((mm => mm !== xm)), Hm(Um))
                };
              ld.current.push(xm), dd.current !== mm ? (Qd(!0), cd(mm)) : Hd.current || cd(mm)
            }))
          }), [cd, Qd]),
          Xd = (0, dm.useCallback)((async function(mm, Hm) {
            let Um = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const dm = Date.now();
            let xm = mm in Ld.current;
            for (; xm !== Hm;) {
              if (Date.now() - dm > Um) throw new Error(`Timed out waiting for lobby path ${mm} present=${Hm}`);
              await (0, mH.P)(50), xm = mm in Ld.current
            }
          }), []),
          td = (0, dm.useCallback)((mm => {
            const Hm = Ld.current,
              Um = qm.f in Hm && qm.i in Hm;
            if (!(0, Xm.i)(mm) || Um) {
              if (dd.current === mm) {
                var dm;
                const xm = Um && (0, Xm.i)(mm) ? mm === qm.f ? qm.i : qm.f : null !== (dm = (0, Xm.e)(Hm)) && void 0 !== dm ? dm : qm.f;
                hd.current = {
                  fromPath: mm,
                  toPath: xm
                }, GU(xm)
              }
              Bm.gameBridge.send("sendCodeCollab", {
                Ad: cm.b.DeleteFile,
                Dd: (0, cm.u)({
                  kind: "lobby",
                  path: dd.current
                }),
                XL: mm
              })
            }
          }), []),
          jd = (0, dm.useCallback)((mm => {
            tH.current = null, YU(null), md(null), !Wm || mm === dd.current && Hd.current || (Qd(!0), cd(mm))
          }), [Wm, Qd, cd]),
          nd = (0, dm.useCallback)(((mm, Hm) => {
            const Um = em.g[mm],
              dm = Um && Hm in Um.files ? Hm : "index.ts";
            if (mm !== xd.current || dm !== Bd.current) {
              var xm;
              if (mm !== xd.current) null === (xm = Id.current) || void 0 === xm || xm.stopContinuousSync(), Qd(!0);
              YU(mm), md(dm)
            }
          }), [Qd]),
          od = (0, dm.useCallback)((mm => {
            var Hm;
            const Um = dd.current,
              dm = Ld.current[Um],
              xm = Hd.current && !xd.current && Um in mm && void 0 !== dm ? {
                ...mm,
                [Um]: dm
              } : mm;
            uU(xm);
            const Am = Fd.current;
            if (Am && Am in mm) Fd.current = null, Am !== dd.current && jd(Am);
            else if (!(dd.current in mm) && Hd.current && !xd.current) {
              var Dm;
              jd(null !== (Dm = (0, Xm.e)(mm)) && void 0 !== Dm ? Dm : qm.f)
            }
            null === (Hm = Id.current) || void 0 === Hm || Hm.onLobbyFilesChanged({
              ...xm,
              ...(0, rm.j)(EU.current.assets)
            })
          }), [jd]),
          Vd = (0, dm.useCallback)((() => xx(dd.current).then((async mm => {
            if (!Hd.current || !mm.files) return null;
            od(mm.files);
            const Hm = await FH({
              action: "state"
            });
            return VU(Hm), {
              ...mm.files,
              ...(0, rm.j)(Hm.assets)
            }
          })).catch((mm => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", mm), Kd({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [od, VU]),
          Gd = () => {
            ym()
          },
          Lx = Sm && uH;
        Od(Lx, Gd), (0, dm.useEffect)((() => {
          if (xH(""), !Sm || !Wm) return;
          let mm = !1;
          return EU.current = {
            assets: {},
            revision: 0
          }, yU(EU.current), FH({
            action: "state"
          }).then((Hm => {
            mm || VU(Hm)
          })).catch((Hm => {
            console.error("Could not load project schematics", Hm), mm || xH("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            mm = !0
          }
        }), [Sm, Wm, VU]);
        const Fx = (0, dm.useCallback)((function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Ud.current && ("lobby" === Ud.current.kind && pd.d.startRun(), Bm.gameBridge.send("sendCodeCollab", {
              Ad: cm.b.Submit,
              Dd: (0, cm.u)(Ud.current),
              ...mm ? {
                Fd: "keepOpen"
              } : {}
            }))
          }), []),
          hx = function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === DU && ((0, oU.e)("exportButton"), kU.current = !0), (0, Pm.g)(mm), RU.current = !0, Gd()
          },
          bx = (0, dm.useCallback)((() => {
            if (!Ud.current || "lobby" !== Ud.current.kind) return;
            const mm = NU.trim();
            (0, tm.u)(mm) ? (Bm.gameBridge.send("sendCodeCollab", {
              Ad: cm.b.ReloadAsVariation,
              Dd: (0, cm.u)(Ud.current),
              Fd: mm
            }), MU(!1)) : Kd({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [NU]),
          ax = (0, dm.useCallback)((mm => {
            Bm.gameBridge.send("sendCodeCollab", {
              Ad: cm.b.SetEngine,
              Dd: (0, cm.u)({
                kind: "lobby",
                path: dd.current
              }),
              Fd: mm
            })
          }), []),
          kx = (0, dm.useCallback)((mm => {
            if (!xd.current && xU && (wm.current || Wm)) {
              if (Wm) {
                var Hm;
                const Um = (0, Xm.s)(Ld.current, dd.current),
                  dm = (0, jm.n)(mm, Um);
                return Om.current = dm, uU((mm => ({
                  ...mm,
                  [dd.current]: dm
                }))), void(null === (Hm = Id.current) || void 0 === Hm || Hm.onDocTextChanged(dd.current, dm))
              }
              Om.current = mm, iH(mm)
            }
          }), [xU, Wm]);
        (0, Dm.e)("EditLobbyCode", (mm => {
          var Hm;
          let {
            pos: Um,
            source: dm
          } = mm;
          Im.featureFlags.canSeePlayerWrittenText && Wm && (Qd(), Gm(Um), Om.current = "", uU({
            [qm.f]: ""
          }), cU(null), GU(qm.f), YU(null), md(null), Fd.current = null, hd.current = null, null === (Hm = Id.current) || void 0 === Hm || Hm.stopContinuousSync(), (0, wd.h)(ed.d.stack()) || gm(), Ax(dm), cd(qm.f))
        })), (0, Dm.e)("EditCodeBlock", (mm => {
          let {
            pos: Hm,
            canChangePos: Um,
            source: dm
          } = mm;
          if (Im.featureFlags.canSeePlayerWrittenText && !Wm)
            if (Qd(), null !== Hm && (Hm = [...Hm]), Gm(Hm), wm.current = Um, null !== Hm) {
              var xm;
              Om.current = "", iH(""), gm(), "codeEditor" === (null === (xm = ed.d.topDialog()) || void 0 === xm ? void 0 : xm.menu) && Ax(dm);
              const mm = {
                  kind: "codeBlock",
                  pos: Hm
                },
                Am = (0, cm.u)(mm);
              mU.current !== Am && (mU.current = Am, VH([]), wH(WH)), UU((0, fd.b)(Am, [Hm[0], Hm[1], Hm[2]], !!Um)), Ud.current = mm, Bm.gameBridge.send("sendCodeCollab", {
                Ad: cm.b.Join,
                Dd: (0, cm.u)(mm)
              }), Hd.current = !0
            } else Sm && ym()
        })), (0, Dm.e)("codeCollabRejoin", (mm => {
          const Hm = Ud.current ? (0, cm.u)(Ud.current) : null;
          Hm && mm.docKey === Hm && (Om.current = mm.doc, Wm || iH(mm.doc), jU((Hm => Hm ? {
            ...Hm,
            doc: mm.doc,
            version: mm.version,
            clientID: (0, Tm.e)()
          } : Hm)))
        })), (0, Dm.e)("codeCollab", (mm => {
          var Hm;
          const Um = Ud.current ? (0, cm.u)(Ud.current) : null;
          if (mm.type === cm.f.LobbyFilesChanged && Wm) {
            if ("string" !== typeof mm.files) return void Vd();
            try {
              od(JSON.parse(mm.files))
            } catch (Pm) {
              console.error("[CodeCollab] Failed to parse lobby files", Pm), Vd()
            }
            return
          }
          if (mm.type === cm.f.EngineSettings && Wm) return void cU(IH(mm.engineSettings));
          const dm = mm.type === cm.f.Joined ? (0, cm.m)(mm.docKey) : null,
            xm = Wm && "lobby" === (null === (Hm = Ud.current) || void 0 === Hm ? void 0 : Hm.kind) && (0, Xm.i)(Ud.current.path) && "lobby" === (null === dm || void 0 === dm ? void 0 : dm.kind) && (0, Xm.i)(dm.path);
          if (!Um || mm.docKey === Um || xm)
            if (mm.type !== cm.f.ForceClose) {
              if (Sm)
                if (mm.type === cm.f.Joined) {
                  var Dm;
                  const Lm = JSON.parse(mm.peers),
                    Fm = mm.existingCursors ? JSON.parse(mm.existingCursors) : [],
                    am = (0, Tm.e)(),
                    km = LH(),
                    {
                      gsUrl: Rm,
                      gameNameWithVariation: lm,
                      lobbyName: Im
                    } = km,
                    Nm = null !== (Dm = (0, cm.m)(mm.docKey)) && void 0 !== Dm ? Dm : Ud.current;
                  Nm && (Ud.current = Nm, "lobby" === Nm.kind && (GU(Nm.path), dd.current = Nm.path));
                  const sm = Nm || (Wm ? {
                    kind: "lobby",
                    path: dd.current
                  } : {
                    kind: "codeBlock",
                    pos: fm
                  });

                  function pm(Hm) {
                    var Um, dm;
                    if (Hm.schematicId && eU(Hm.schematicId), !Hd.current) return;
                    const xm = null !== (Um = Hm.code) && void 0 !== Um ? Um : "",
                      Am = null !== (dm = Hm.collabVersion) && void 0 !== dm ? dm : 0;
                    Om.current = xm, Wm || iH(xm), Wm && Hm.files ? uU(Hm.files) : Wm && uU((mm => ({
                      ...mm,
                      [dd.current]: xm
                    })));
                    const Dm = {
                      doc: xm,
                      version: Am,
                      clientID: am,
                      docKey: sm,
                      peers: Lm,
                      editorCount: mm.editorCount,
                      existingCursors: Fm,
                      httpConfig: km
                    };
                    if (jU(Dm), "lobby" === sm.kind) {
                      var Bm;
                      const mm = {
                        doc: xm,
                        version: Am,
                        clientID: am,
                        docKey: sm,
                        httpConfig: km
                      };
                      for (const Hm of [...ld.current]) Hm(mm);
                      null === (Bm = Id.current) || void 0 === Bm || Bm.startWhenReady()
                    }
                    Hm.canSeeCode ? (clearTimeout(IU.current), UH({
                      message: null,
                      type: null
                    })) : function(mm) {
                      clearTimeout(IU.current), UH(mm)
                    }(Px);
                    const Pm = tH.current;
                    tH.current = null, Wm && Pm && Hm.files && Pm in Hm.files && Pm !== dd.current && jd(Pm)
                  }
                  Wm ? xx(dd.current).then(pm).catch((mm => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", mm), Qd()
                  })) : (0, bm.postJsonWithMetricsCookiesAndJsonResponse)(`${Rm}/code/get-code-block`, hm.tb["get-code-block"].toBuffer({
                    gameNameWithVariation: lm,
                    lobbyName: Im,
                    pos: fm
                  }), {
                    retries: 1
                  }).then(pm).catch((mm => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", mm), Qd()
                  }))
                } else if (mm.type === cm.f.Presence) {
                if (!Um) return;
                const Mm = JSON.parse(mm.peers);
                jU((Hm => Hm ? {
                  ...Hm,
                  peers: Mm,
                  editorCount: mm.editorCount
                } : Hm))
              }
            } else {
              var Bm;
              if (!Um) return;
              Sm && Wm && "keptOpen" === mm.updates && Am.l.Oh("CodeEditorKeepEdits");
              const Km = Ud.current;
              Hd.current = !1, Ud.current = null, jU(null);
              if (!Wm || "close" === mm.updates) return (0, Td.j)(), void(Sm && ym());
              if (!Sm) return;
              const Qm = Ld.current,
                tm = hd.current;
              hd.current = null;
              const jm = "lobby" === (null === Km || void 0 === Km ? void 0 : Km.kind) && Km.path === (null === tm || void 0 === tm ? void 0 : tm.fromPath),
                Zm = tm && (jm || tm.toPath in Qm || (0, Xm.i)(tm.toPath)) ? tm.toPath : dd.current in Qm ? dd.current : null !== (Bm = (0, Xm.e)(Qm)) && void 0 !== Bm ? Bm : qm.f;
              cd(Zm)
            }
        })), (0, Dm.e)("WorldLinkedSchematic", (mm => {
          eU(mm)
        })), (0, Dm.e)("refetchCode", (() => {
          Im.featureFlags.canSeePlayerWrittenText && Sm && Hd.current && (xU || (Qd(), Wm ? Am.l.Oh("EditLobbyCode", {
            pos: fm
          }) : Am.l.Oh("EditCodeBlock", {
            pos: fm,
            canChangePos: wm.current
          })))
        }));
        const Rx = (0, dm.useCallback)((() => {
            Sm && (pH(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [Sm]),
          lx = (0, dm.useCallback)((() => {
            pH(!1)
          }), []);
        (0, dm.useEffect)((() => {
          Sm && xU && ("docsButton" === LU && RH ? (0, oU.e)("docsButton") : LU && oU.h.includes(LU) && !RH && (pH(!0), rH(!1)))
        }), [Sm, xU, LU, RH, rH]);
        const Ix = (0, dm.useCallback)((() => {
          rH(!1)
        }), [rH]);
        (0, dm.useEffect)((() => {
          Sm && xU && dU && ("aiHelperButton" === aU && SH ? (0, oU.e)("aiHelperButton") : aU && oU.d.includes(aU) && !SH && (rH(!0), pH(!1)))
        }), [Sm, xU, dU, aU, SH, rH]), (0, dm.useEffect)((() => {
          if (!Lx || !xU) return;
          const mm = Wm ? "worldCode" : "codeBlock";
          return (0, oU.B)(mm, !0), () => {
            (0, oU.B)(mm, !1)
          }
        }), [Lx, xU, Wm]), (0, dm.useEffect)((() => {
          if (Sm) return () => {
            kU.current ? kU.current = !1 : (0, oU.A)()
          }
        }), [Sm]), (0, dm.useEffect)((() => {
          (0, oU.D)("exportButton", !!AU)
        }), [AU]);
        const {
          t: Nx
        } = (0, Km.I)(), sx = !SH && WH > GH, px = sx ? lm.N : lm.z, Mx = (0, dm.useCallback)(((mm, Hm, Um) => {
          Am.l.Oh("CodeEditorGoToLine", {
            path: mm,
            line: Hm,
            column: Um
          }), Wm && jd(mm)
        }), [Wm, jd]), Kx = (0, dm.useMemo)((() => Wm ? pd.d : fm && Zd.forBlock(fm)), [Wm, fm]), Qx = (0, dm.useCallback)((() => {
          const mm = Ud.current;
          "codeBlock" === (null === mm || void 0 === mm ? void 0 : mm.kind) ? Am.l.Oh("codeCollabRun", {
            docKey: (0, cm.u)(mm),
            runId: Zd.startRun(mm.pos)
          }): Fx(!0)
        }), [Fx]), qx = !!xU && (Wm || !!wm.current), cx = Md({
          store: Kx,
          codeBlock: !Wm,
          run: qx ? Qx : null,
          goToLine: Mx
        }), vx = (0, dm.useCallback)((mm => {
          sd.current = mm
        }), []), Xx = function(mm, Hm) {
          const [Um, xm] = (0, dm.useState)(null);
          return (0, dm.useEffect)((() => {
            if (!Hm) return void xm(null);
            let Um = !1;
            return Ym(mm).then((mm => {
              Um || xm(mm)
            }), (mm => {
              console.error("[CodeEditor] could not collect the imported plugins", mm), Um || xm(null)
            })), () => {
              Um = !0
            }
          }), [mm, Hm]), Um
        }(JU, Sm);
        (0, dm.useEffect)((() => {
          Xx && wU && !Xx.includes(wU) && (YU(null), md(null), Wm && !Hd.current && cd(dd.current))
        }), [wU, Xx, Wm, cd]), Nd.current = {
          collabState: tU,
          ensureJoinedPath: vd,
          waitForLobbyPath: Xd,
          pullLobbyFiles: Vd,
          t: Nx,
          canEditCode: !!xU
        }, Id.current || (Id.current = new BH({
          getLobbyFiles: () => ({
            ...Ld.current,
            ...(0, rm.j)(EU.current.assets)
          }),
          deleteSchematic: async mm => {
            const Hm = await FH({
              action: "remove",
              path: mm,
              expectedRevision: EU.current.revision
            });
            VU(Hm)
          },
          getActivePath: () => dd.current,
          getCollabSnapshot: () => {
            var mm;
            if (xd.current) return null;
            const Hm = null === (mm = Nd.current) || void 0 === mm ? void 0 : mm.collabState;
            return Hm ? {
              doc: Hm.doc,
              version: Hm.version,
              clientID: Hm.clientID,
              docKey: Hm.docKey,
              httpConfig: Hm.httpConfig
            } : null
          },
          replaceActiveDoc: (mm, Hm) => {
            var Um, dm;
            return null !== (Um = null === (dm = sd.current) || void 0 === dm ? void 0 : dm.call(sd, mm, Hm)) && void 0 !== Um && Um
          },
          ensureJoined: mm => Nd.current.ensureJoinedPath(mm),
          createFile: (mm, Hm) => {
            !1 !== (null === Hm || void 0 === Hm ? void 0 : Hm.focus) && (Fd.current = mm), Bm.gameBridge.send("sendCodeCollab", {
              Ad: cm.b.CreateFile,
              Dd: (0, cm.u)({
                kind: "lobby",
                path: dd.current
              }),
              XL: mm
            })
          },
          renameFile: (mm, Hm) => {
            const Um = (0, cm.u)({
              kind: "lobby",
              path: dd.current
            });
            dd.current === mm && (hd.current = {
              fromPath: mm,
              toPath: Hm
            }, GU(Hm)), Bm.gameBridge.send("sendCodeCollab", {
              Ad: cm.b.RenameFile,
              Dd: Um,
              XL: mm,
              tL: Hm
            })
          },
          deleteFile: mm => {
            td(mm)
          },
          waitForLobbyPath: (mm, Hm, Um) => Nd.current.waitForLobbyPath(mm, Hm, Um),
          pullLobbyFiles: () => Nd.current.pullLobbyFiles(),
          setMessage: (mm, Hm) => {
            Kd({
              message: mm,
              type: Hm
            })
          },
          onUnlinked: () => {
            kd(!1)
          },
          t: mm => Nd.current.t(mm),
          canEditCode: () => Nd.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: mm,
              lobbyName: Hm
            } = Bm.gameBridge.latest("connectedGame");
            return (0, im.i)(mm, Hm)
          }
        }));
        const tx = (0, dm.useCallback)((async mm => {
            const Hm = Id.current;
            if (!Hm) return !1;
            try {
              return await Hm.writeLobbyFiles(mm)
            } catch (Um) {
              return console.error("World Code AI: couldn't write the change", Um), !1
            }
          }), []),
          jx = (0, dm.useCallback)((async mm => {
            var Hm, Um;
            const dm = null === (Hm = mm.find((mm => mm.path === qd.b))) || void 0 === Hm ? void 0 : Hm.text,
              xm = Ud.current;
            return void 0 !== dm && "codeBlock" === (null === xm || void 0 === xm ? void 0 : xm.kind) && (!(null === (Um = sd.current) || void 0 === Um || !Um.call(sd, (0, cm.u)(xm), dm)) && (Om.current = dm, iH(dm), !0))
          }), []),
          Zx = (0, dm.useCallback)((async () => {
            try {
              var mm, Hm;
              const Um = await xx(qm.f);
              return !1 === Um.canSeeCode ? null : null !== (mm = Um.files) && void 0 !== mm ? mm : {
                [qm.f]: null !== (Hm = Um.code) && void 0 !== Hm ? Hm : ""
              }
            } catch (Um) {
              return console.error("World Code AI: couldn't read World Code for a code block", Um), null
            }
          }), []),
          Cx = (0, dm.useMemo)((() => ({
            [qd.b]: YH
          })), [YH]),
          nx = (0, dm.useCallback)(((mm, Hm) => {
            Am.l.Oh("CodeEditorGoToLine", {
              path: qd.b,
              line: Hm
            })
          }), []);
        (0, dm.useEffect)((() => {
          SH && Sm && wH(WH)
        }), [SH, Sm, WH]);
        const ox = (0, dm.useCallback)((() => {
            var mm, Hm;
            Fx();
            const Um = (0, Im.isTouchscreen)() ? "open World Code again" : `press ${null!==(mm=null===(Hm=Nm.A.OpenCodeEditor)||void 0===Hm?void 0:Hm[0])&&void 0!==mm?mm:"F8"}`,
              dm = Wm ? `\ud83e\udd16 Try out your change, then ${Um} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            Am.l.Oh("chat", {
              content: [{
                str: dm,
                style: {
                  color: Zm.q.cyanUiText
                }
              }]
            })
          }), [Fx, Wm]),
          zx = (0, dm.useCallback)((mm => {
            const Hm = fm,
              Um = wm.current;
            Wm || !Hm || Bm.gameBridge.lookup("codeBlockClickable", Hm) ? (0, Td.m)(mm, {
              submit: () => {
                Fx(), Am.l.Oh("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: Zm.q.cyanUiText
                    }
                  }]
                }), !Wm && Hm && setTimeout((() => {
                  Bm.gameBridge.send("clickCodeBlock", Hm)
                }), 1e3)
              },
              reopen: () => {
                (0, lU.o)() || (Wm ? Am.l.Oh("EditLobbyCode", {
                  pos: Hm
                }) : Am.l.Oh("EditCodeBlock", {
                  pos: Hm,
                  canChangePos: Um
                }))
              }
            }) : ox()
          }), [Fx, Wm, fm, ox]),
          Jx = (0, dm.useCallback)((() => {
            rH(!1)
          }), [rH]),
          ux = (0, dm.useRef)(Gd);
        ux.current = Gd;
        const Tx = (0, dm.useCallback)((function(mm) {
            let Hm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            Am.l.Oh("WorldCodeAiDraft", {
              text: mm,
              send: Hm
            }), Am.l.Oh("EditLobbyCode", {
              pos: fm
            })
          }), [fm]),
          ex = (0, dm.useCallback)((mm => {
            mm.codeBlock && !Wm && ux.current(), mm.codeBlock ? Am.l.Oh("EditCodeBlock", {
              pos: [...mm.pos],
              canChangePos: mm.canChangePos
            }) : Am.l.Oh("EditLobbyCode", {
              pos: fm
            })
          }), [fm, Wm]);
        (0, Dm.e)("WorldCodeAiDraft", (mm => {
          Wm && (yH(mm), rH(!0))
        }));
        const Sx = !!xU && !!LU && oU.h.includes(LU),
          rx = !!xU && !!aU && oU.d.includes(aU);
        (0, dm.useEffect)((() => {
          Sm && SH && dU && !Sx && pH(!1)
        }), [Sm, SH, dU, Sx]);
        const gx = (0, dm.useCallback)((() => {
            rH(!1), pH(!1)
          }), [rH]),
          {
            Ib: yx,
            setWorld: Ex,
            toggleWorld: Vx
          } = function(mm) {
            let {
              showAi: Hm,
              showDocs: Um,
              showChat: xm,
              showConsole: Am,
              hideOtherRightPanels: Dm
            } = mm;
            const [Bm, Pm] = (0, dm.useState)("hidden"), Lm = (0, dm.useRef)(null), Fm = (0, dm.useCallback)((() => {
              Lm.current = null, Pm((mm => "hidden" === mm ? mm : (0, ZH.g)() ? "hidden" : "shown"))
            }), []);
            (0, dm.useEffect)((() => {
              (Hm || Um) && Fm()
            }), [Hm, Um, Fm]), (0, dm.useEffect)((() => {
              xm && Fm()
            }), [xm, Fm]), (0, dm.useEffect)((() => {
              Am && Fm()
            }), [Am, Fm]);
            const hm = "hidden" !== Bm && (0, ZH.g)();
            (0, dm.useLayoutEffect)((() => {
              if (hm) {
                const mm = document.activeElement;
                mm instanceof HTMLElement && mm.closest(".cm-content") && (Lm.current = mm, mm.blur())
              } else {
                var mm;
                null === (mm = Lm.current) || void 0 === mm || mm.focus(), Lm.current = null
              }
            }), [hm]);
            const bm = (0, dm.useCallback)((() => {
              "hidden" === Bm ? (Pm("shown"), (0, ZH.g)() && Dm()) : Pm("hidden")
            }), [Bm, Dm]);
            return {
              Ib: Bm,
              setWorld: Pm,
              toggleWorld: bm
            }
          }({
            showAi: SH,
            showDocs: RH,
            showChat: MH,
            showConsole: cx.shown,
            hideOtherRightPanels: gx
          }),
          Wx = (0, dm.useCallback)((() => {
            Ex("hidden")
          }), [Ex]),
          Ox = (0, dm.useCallback)((() => {
            KH(!1)
          }), []),
          fx = SH && null !== HU && dU,
          Gx = (0, dm.useCallback)((() => {
            yH(null)
          }), []),
          [wx, Yx] = (0, dm.useState)(null);
        (0, Dm.e)("WorldCodeAiSelection", (mm => {
          Sm && (Yx(mm), rH(!0), pH(!1))
        }));
        const ix = (0, dm.useCallback)((() => {
          Yx(null)
        }), []);
        (0, dm.useEffect)((() => pd.d.subscribeErrors((mm => {
          let {
            text: Hm
          } = mm;
          (Wm || null !== mU.current) && (VH((mm => [...mm, Hm].slice(-10))), OH((mm => mm + 1)), (0, Td.f)(Hm))
        }))), [Wm]), (0, dm.useEffect)((() => {
          if (!Sm || !Wm || !Rd) return;
          let mm = !1;
          return (async (Hm, Um) => {
            const dm = await (null === (Hm = Id.current) || void 0 === Hm ? void 0 : Hm.tryRestoreHandle());
            !mm && dm && (kd(!0), null === (Um = Id.current) || void 0 === Um || Um.startWhenReady())
          })(), () => {
            mm = !0
          }
        }), [Sm, Wm, Rd]), (0, dm.useEffect)((() => {
          var mm;
          Sm || (null === (mm = Id.current) || void 0 === mm || mm.stopContinuousSync(), Qd(!1), RU.current && (RU.current = !1, (0, Lm.b)()))
        }), [Sm, Qd]);
        const mA = (0, dm.useCallback)((async () => {
            if (Rd && Id.current) try {
              if (!await Id.current.linkFolder()) return;
              kd(!0), await Id.current.startWhenReady()
            } catch (mm) {
              console.error("[WorldCodeDirectorySync] Link failed", mm), Kd({
                message: Nx("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [Rd, Nx]),
          HA = (0, dm.useCallback)((async () => {
            Id.current && await Id.current.unlinkFolder()
          }), []),
          UA = (0, dm.useCallback)((() => {
            Rd ? bd ? HA() : mA() : om.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: Em.d
            })
          }), [Rd, bd, mA, HA]),
          dA = {
            chat: MH && cH,
            console: cx.shown,
            worldView: "hidden" !== yx,
            docs: RH,
            ai: fx
          },
          xA = QU(CH.filter((mm => dA[mm]))),
          AA = mm => xA.includes(mm),
          DA = AA("worldView") && !(Wm && null !== nH),
          BA = mm => dA[mm] && !AA(mm),
          PA = (mm, Hm) => () => {
            BA(mm) ? fH(mm) : Hm()
          },
          LA = Sx && BA("docs") ? "docs" : rx && BA("ai") && "ai";
        (0, dm.useEffect)((() => {
          LA && fH(LA)
        }), [LA]);
        const FA = (0, Jm.jsx)(Pd, {
            shown: yx,
            inView: DA,
            setShown: Ex,
            canInsertCode: !!xU && !wU,
            unlock: Wm ? yd : Ed
          }),
          hA = (0, Jm.jsx)(dm.Suspense, {
            fallback: (0, Jm.jsx)("div", {
              className: "DocsPanel",
              children: (0, Jm.jsx)(sm.e, {})
            }),
            children: (0, Jm.jsx)(mx, {
              popOutDocs: Rx,
              hideDocs: lx,
              tutorialEnabled: !!xU
            })
          }),
          bA = fx && (0, Jm.jsx)(dm.Suspense, {
            fallback: (0, Jm.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, Jm.jsx)(sm.e, {})
            }),
            children: (0, Jm.jsx)(Hx, {
              target: HU,
              chatKey: `${vU.gameNameWithVariation}/${vU.lobbyName}/aiHelper`,
              historyKey: `${vU.gameNameWithVariation}/${vU.lobbyName}/${HU.key}`,
              schematicId: TU,
              files: HU.codeBlock ? Cx : JU,
              activePath: HU.codeBlock ? qd.b : fU,
              canEdit: !!xU && (HU.codeBlock ? !!wm.current : !wU),
              isLoaded: null !== tU,
              errors: EH,
              errorCount: WH,
              applyFiles: HU.codeBlock ? jx : tx,
              submit: ox,
              testRun: zx,
              close: Jx,
              goToLine: HU.codeBlock ? nx : Mx,
              openWorldCode: HU.codeBlock ? Tx : void 0,
              readWorldCode: HU.codeBlock ? Zx : void 0,
              viewChunk: Ux,
              viewGameState: dx,
              openTarget: xU ? ex : void 0,
              draft: gH,
              onDraftUsed: Gx,
              selection: wx,
              onSelectionUsed: ix
            }, HU.key)
          }),
          aA = Wm && "hidden" !== yx,
          kA = {
            CodeEditorLight: hH,
            WorldShown: DA,
            WorldTouchControl: "touchControls" === jH
          },
          RA = (0, Jm.jsxs)(Jm.Fragment, {
            children: [(0, Jm.jsx)(CU.d, {
              tooltipInner: Nx(AU ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: AU ? void 0 : 0,
              hideTooltip: "exportButton" === DU,
              children: (0, Jm.jsx)(nU.g, {
                tutorial: "welcome",
                step: "exportButton",
                text: Nx("codeEditor:tutorialExport"),
                enabled: !!xU,
                children: (0, Jm.jsx)(lm.h, {
                  className: "CodeEditorButton",
                  disabled: !AU,
                  onClick: () => {
                    hx()
                  },
                  padDestructive: !0,
                  children: Nx("codeEditor:exportWorld")
                })
              })
            }), AU && Date.now() < Date.UTC(2027, 0, 1) && (0, Jm.jsx)(SU, {
              onExport: hx
            }), (0, Jm.jsx)(Cd, {
              Ib: yx,
              setWorld: Ex,
              toggleWorld: Vx,
              aiShown: fx,
              closeAi: Jx
            })]
          }),
          lA = xU && (0, Jm.jsx)(CU.d, {
            tooltipInner: Nx("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === DU,
            children: (0, Jm.jsx)(nU.g, {
              tutorial: "welcome",
              step: "helpButton",
              text: Nx("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, Jm.jsx)(lm.d, {
                className: "CodeEditorHelpButton",
                ariaLabel: Nx("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, oU.e)("helpButton"), om.NotificationProvider.showCustomPopup({
                    body: mm => (0, Jm.jsx)(zU, {
                      close: mm
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: Em.d
                  })
                },
                children: (0, Jm.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, Jm.jsx)(Cm.d, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          IA = (0, Jm.jsxs)(Jm.Fragment, {
            children: [(0, Jm.jsx)(nU.d, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: Nx("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!xU && !Wm
            }), (0, Jm.jsx)(nU.d, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, Jm.jsxs)(Jm.Fragment, {
                children: [(0, Jm.jsx)("p", {
                  children: Nx("codeEditor:tutorialWorldCodeWelcome")
                }), (0, Jm.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, Jm.jsx)("li", {
                    children: Nx("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, Jm.jsx)("li", {
                    children: Nx("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, Jm.jsx)("li", {
                    children: Nx("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!xU && Wm
            }), (0, Jm.jsx)(um, {
              peers: null !== (Hm = null === tU || void 0 === tU ? void 0 : tU.peers) && void 0 !== Hm ? Hm : []
            }), (0, Jm.jsxs)("div", {
              className: Mm()("CodeEditorMainArea", {
                WorldCovers: DA && "expanded" === yx,
                WorldCoversWhenNarrow: DA && "shown" === yx
              }),
              children: [(0, Jm.jsxs)(qU, {
                panels: {
                  chat: dA.chat && {
                    content: (0, Jm.jsx)(WU, {
                      inputRef: QH
                    }),
                    close: Ox
                  },
                  console: dA.console && {
                    content: cx.render(),
                    close: cx.close
                  },
                  worldView: dA.worldView && {
                    content: FA,
                    close: Wx
                  },
                  docs: dA.docs && {
                    content: hA,
                    close: Sx ? void 0 : lx
                  },
                  ai: dA.ai && {
                    content: bA,
                    close: rx ? void 0 : Jx
                  }
                },
                worldExpanded: "expanded" === yx,
                children: [Wm && (0, Jm.jsx)(Vm, {
                  schematics: gU.assets,
                  onManageSchematic: mm => {
                    xU && om.NotificationProvider.showCustomPopup({
                      body: Hm => (0, Jm.jsx)(lH, {
                        initialPath: mm,
                        onChanged: VU,
                        onClose: Hm
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: Em.d
                    })
                  },
                  files: JU,
                  activePath: fU,
                  canEdit: !!xU,
                  directoryLinked: bd,
                  pluginNames: null !== Xx && void 0 !== Xx ? Xx : Bx,
                  activePluginName: wU,
                  activePluginFile: iU,
                  onSelect: jd,
                  onSelectPlugin: nd,
                  onToggleDirectorySync: UA,
                  onCreate: mm => {
                    Fd.current = mm, Bm.gameBridge.send("sendCodeCollab", {
                      Ad: cm.b.CreateFile,
                      Dd: (0, cm.u)({
                        kind: "lobby",
                        path: dd.current
                      }),
                      XL: mm
                    })
                  },
                  onRename: (mm, Hm) => {
                    dd.current === mm && (hd.current = {
                      fromPath: mm,
                      toPath: Hm
                    }, GU(Hm)), Bm.gameBridge.send("sendCodeCollab", {
                      Ad: cm.b.RenameFile,
                      Dd: (0, cm.u)({
                        kind: "lobby",
                        path: dd.current
                      }),
                      XL: mm,
                      tL: Hm
                    })
                  },
                  onRenameFolder: (mm, Hm) => {
                    const [Um] = (0, Xm.o)([dd.current], mm, Hm);
                    Um && (hd.current = {
                      fromPath: Um[0],
                      toPath: Um[1]
                    }, GU(Um[1])), Bm.gameBridge.send("sendCodeCollab", {
                      Ad: cm.b.RenameFolder,
                      Dd: (0, cm.u)({
                        kind: "lobby",
                        path: dd.current
                      }),
                      XL: mm,
                      tL: Hm
                    })
                  },
                  onDelete: td
                }), (0, Jm.jsx)(dm.Suspense, {
                  fallback: (0, Jm.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, Jm.jsx)(sm.e, {})
                  }),
                  children: (0, Jm.jsx)(Yd, {
                    isLobbyCode: Wm,
                    code: tU ? tU.doc : Om.current,
                    files: Wm ? JU : void 0,
                    activePath: Wm ? fU : void 0,
                    pluginName: wU,
                    pluginFile: iU,
                    pluginSource: wU && iU ? null === (Um = em.g[wU]) || void 0 === Um ? void 0 : Um.files[iU] : void 0,
                    onChange: kx,
                    canEditCode: xU,
                    setTemporaryMessage: Kd,
                    onEscape: Wd,
                    showTooltips: DH,
                    lightMode: hH,
                    collabState: tU,
                    setActiveDocReplacer: vx,
                    showAiHints: dU && aH,
                    canAiChangeCode: qx,
                    consoleStore: Kx,
                    onRemoteDocChange: mm => {
                      var Hm;
                      (Om.current = mm, Wm) ? (uU((Hm => ({
                        ...Hm,
                        [dd.current]: mm
                      }))), null === (Hm = Id.current) || void 0 === Hm || Hm.onDocTextChanged(dd.current, mm)) : iH(mm)
                    }
                  })
                })]
              }), (0, Jm.jsx)("div", {
                className: Mm()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !AH.message,
                  CodeEditorMessageSuccess: "success" === AH.type
                }),
                children: AH.message && (0, Jm.jsx)(am.d, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: AH.message
                })
              })]
            }), !Wm && xU && wm.current && (0, Jm.jsx)(NH, {
              length: YH.length
            }), Wm && xU && !wU && (0, Jm.jsx)(NH, {
              length: null !== (pm = null === (zm = JU[fU]) || void 0 === zm ? void 0 : zm.length) && void 0 !== pm ? pm : 0,
              worldCodeOtherFilesLength: (0, Xm.s)(JU, fU)
            }), (null === Ad || void 0 === Ad ? void 0 : Ad.fallback) && (0, Jm.jsx)(sH, {
              fallback: Ad.fallback,
              onGoToLine: Mx
            }), (0, Jm.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, Jm.jsx)(CU.d, {
                tooltipInner: Nx(hH ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, Jm.jsx)(lm.d, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: Nx(hH ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    bH(!hH)
                  },
                  children: (0, Jm.jsx)(Cm.d, {
                    name: hH ? "moon" : "sun-bright"
                  })
                })
              }), (0, Jm.jsx)(CU.d, {
                tooltipInner: Nx(aA ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, Jm.jsx)(lm.h, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Fx(aA), aA && fH("worldView")
                  },
                  padDefaultFocus: !0,
                  children: Nx("codeEditor:submitCode")
                })
              }), (0, Jm.jsxs)(zd, {
                forceOpen: FU,
                children: [(0, Jm.jsx)(nU.g, {
                  tutorial: PU,
                  step: RH ? "hideDocsButton" : "docsButton",
                  text: Nx(RH ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!xU,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: RH && "welcome" === PU ? lx : void 0,
                  children: (0, Jm.jsx)(Jd, {
                    id: "docs",
                    shown: AA("docs"),
                    toggle: PA("docs", (() => {
                      (0, oU.e)(RH ? "hideDocsButton" : "docsButton"), pH(!RH), rH(!1)
                    }))
                  })
                }), cH && (0, Jm.jsx)(Jd, {
                  id: "chat",
                  shown: AA("chat"),
                  toggle: PA("chat", (() => {
                    qH.current = !MH, KH(!MH)
                  }))
                }), Kx && (0, Jm.jsx)(Jd, {
                  id: "console",
                  shown: AA("console"),
                  toggle: PA("console", cx.toggle)
                }), (0, Jm.jsx)(Jd, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: DA,
                  toggle: PA("worldView", Vx)
                })]
              }), dU && (0, Jm.jsx)(nU.g, {
                tutorial: bU,
                step: SH ? "hideAiHelperButton" : "aiHelperButton",
                text: Nx(SH ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === bU ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!xU,
                placement: "top",
                waitForClick: !0,
                onPrevious: SH && "welcome" === bU ? Ix : void 0,
                children: (0, Jm.jsx)(px, {
                  className: "CodeEditorButton",
                  onClick: PA("ai", (() => {
                    (0, oU.e)(SH ? "hideAiHelperButton" : "aiHelperButton"), rH(!SH), pH(!1)
                  })),
                  children: SH && !BA("ai") ? "Hide AI Helper" : sx ? "Fix error with AI" : "AI Helper"
                })
              }), (0, Jm.jsx)(CU.d, {
                tooltipInner: Nx("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, Jm.jsx)(lm.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Am.l.Oh("FormatCode")
                  },
                  children: Nx("codeEditor:formatCode")
                })
              }), (0, Jm.jsx)(CU.d, {
                tooltipInner: Nx("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, Jm.jsx)(lm.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    (0, xm.g)(Om.current).then((() => {
                      Kd({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      Kd({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: Nx("codeEditor:copyCode")
                })
              }), (0, Jm.jsx)(CU.d, {
                tooltipInner: Nx(DH ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, Jm.jsx)(lm.d, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    PH(!DH)
                  },
                  children: Nx(DH ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !Wm && (0, Jm.jsx)(CU.d, {
                tooltipInner: Nx("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === DU,
                children: (0, Jm.jsx)(nU.g, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: Nx("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!xU,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, Jm.jsx)(lm.z, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === DU && ((0, oU.e)("worldCodeButton"), kU.current = !0), Am.l.Oh("EditLobbyCode", {
                        pos: fm
                      })
                    },
                    children: Nx("codeEditor:worldCode")
                  })
                })
              }), (Wm || Dd || dU) && (0, Jm.jsx)(CU.d, {
                tooltipInner: Nx("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, Jm.jsx)(lm.d, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    MU(!0)
                  },
                  children: (0, Jm.jsx)(Cm.d, {
                    name: "ellipsis"
                  })
                })
              })]
            }), pU && (0, Jm.jsx)(nm.e, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                MU(!1)
              },
              body: (0, Jm.jsx)(ZU, {
                engine: Dd,
                onSetEngine: ax,
                aiHints: dU ? {
                  shown: aH,
                  setShown: kH
                } : null,
                isWorldCode: Wm,
                variation: XU ? {
                  name: NU,
                  setName: sU,
                  reload: bx
                } : null
              })
            })]
          });
        return Wm ? Sm && (0, Jm.jsxs)(rd.d, {
          className: Mm()("CodeEditorBg", kA),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, Jm.jsx)(gd.e, {
            children: (0, Jm.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [RA, lA]
            })
          }), IA]
        }) : (0, Jm.jsxs)(km.d, {
          className: Mm()("CodeEditorBg", kA),
          close: Gd,
          escDoesExit: !1,
          show: Sm,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, Jm.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, Jm.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, Jm.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: RA
            }), (0, Jm.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [lA, (0, Jm.jsx)(CU.d, {
                tooltipInner: Nx("codeEditor:closeTooltip"),
                children: (0, Jm.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  "data-click-sound": "on",
                  onClick: () => {
                    Gd()
                  },
                  children: (0, Jm.jsx)(lm.f, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), IA]
        })
      }))
  },
  43363: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => hm,
      g: () => Fm
    });
    var dm = Um(50),
      xm = Um(1319),
      Am = Um.n(xm),
      Dm = Um(1946),
      Bm = Um(1361);
    const Pm = 200,
      Lm = 160;

    function Fm() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function hm(mm) {
      let {
        side: Hm,
        defaultSize: Um,
        covers: xm,
        onClose: Fm,
        className: hm,
        children: bm
      } = mm;
      const am = (0, dm.useRef)(null),
        [km, Rm] = (0, dm.useState)(null),
        [lm, Im] = (0, dm.useState)(Um);
      lm !== Um && (Im(Um), Rm(null));
      const Nm = (0, dm.useRef)(null),
        sm = "top" === Hm || "bottom" === Hm,
        pm = mm => sm ? mm.clientY : mm.clientX,
        Mm = () => {
          Nm.current = null
        };
      return (0, Bm.jsxs)("div", {
        ref: am,
        className: Am()("ResizableSidePanel", Hm && `ResizableSidePanel-${Hm}`, hm, {
          Covers: "always" === xm,
          CoversWhenNarrow: "narrow" === xm,
          Dragged: null !== km
        }),
        style: {
          [sm ? "height" : "width"]: null !== km && void 0 !== km ? km : Um
        },
        children: [bm, Hm && (0, Bm.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": sm ? "horizontal" : "vertical",
          onPointerDown: mm => {
            if (0 !== mm.button) return;
            mm.preventDefault();
            const Hm = am.current,
              Um = Array.from(Hm.parentElement.children).reduce(((mm, Um) => {
                const dm = getComputedStyle(Um);
                if (Um === Hm || "0" === dm.flexGrow) return mm;
                const xm = sm ? dm.minHeight : dm.minWidth,
                  Am = parseFloat(xm);
                "auto" === xm || xm.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${xm} isn't a length, so it may be squeezed`);
                const Dm = Math.max(Lm, Am || 0);
                return mm + Math.max(0, (mm => sm ? mm.clientHeight : mm.clientWidth)(Um) - Dm)
              }), 0),
              dm = sm ? Hm.offsetHeight : Hm.offsetWidth,
              xm = Math.min(Pm, dm),
              Am = Math.max(xm, dm + Um);
            Nm.current = {
              start: pm(mm),
              startSize: dm,
              minSize: xm,
              maxSize: Am
            }, mm.currentTarget.setPointerCapture(mm.pointerId)
          },
          onPointerMove: mm => {
            const Um = Nm.current;
            if (!Um) return;
            const dm = "right" === Hm || "bottom" === Hm ? Um.start - pm(mm) : pm(mm) - Um.start;
            Rm(Math.min(Um.maxSize, Math.max(Um.minSize, Um.startSize + dm)))
          },
          onPointerUp: Mm,
          onPointerCancel: Mm,
          onLostPointerCapture: Mm
        }), Fm && (0, Bm.jsx)(Dm.f, {
          className: "ResizableSidePanelClose",
          onClick: Fm
        })]
      })
    }
  },
  43367: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm
    });
    var dm = Um(43285);

    function xm(mm, Hm) {
      var Um;
      const dm = Am(mm, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        xm = null === (Um = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(dm)) || void 0 === Um ? void 0 : Um[1],
        Dm = xm && void 0 !== Hm ? function(mm, Hm) {
          const Um = Hm.replace(/[$.]/g, "\\$&"),
            dm = new RegExp(`(^|[^\\w$.])${Um}\\s*\\(`),
            xm = mm.split("\n").flatMap(((mm, Hm) => dm.test(mm) ? [Hm + 1] : []));
          return 1 === xm.length ? xm[0] : void 0
        }(Hm, xm) : void 0;
      return Dm ? {
        text: Am(mm, !1),
        line: Dm
      } : {
        text: dm
      }
    }

    function Am(mm, Hm) {
      const Um = mm.replace(dm.n, ""),
        [xm, ...Am] = Um.split("\n"),
        {
          when: Dm,
          rest: Bm
        } = function(mm) {
          const Hm = /^Error in world code init:\s*/.exec(mm);
          if (Hm) return {
            when: "when your world started",
            rest: mm.slice(Hm[0].length)
          };
          const Um = /^World code (?:error|could not start):\s*/.exec(mm);
          if (Um) return {
            when: "",
            rest: mm.slice(Um[0].length)
          };
          const dm = /^World code (\w+):\s*/.exec(mm);
          return dm ? {
            when: `in ${dm[1]}`,
            rest: mm.slice(dm[0].length)
          } : {
            when: "",
            rest: mm
          }
        }(xm.trim()),
        Pm = Dm && Hm ? ` ${Dm}` : "",
        Lm = /(?:ApiError:\s*)?(\w+) didn't work/.exec(Bm);
      if (Lm) {
        var Fm, hm, bm, am, km;
        const mm = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (Fm = null === (hm = Am[0]) || void 0 === hm ? void 0 : hm.trim()) && void 0 !== Fm ? Fm : ""),
          Hm = null === (bm = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (am = null === (km = Am[1]) || void 0 === km ? void 0 : km.trim()) && void 0 !== am ? am : "")) || void 0 === bm ? void 0 : bm[1],
          Um = Hm ? function(mm) {
            const Hm = mm.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(Hm) || !/^[a-z]/i.test(Hm) ? Hm : `${/^[aeiou]/i.test(Hm)?"an":"a"} ${Hm}`
          }(Hm) : void 0;
        return Um && null !== mm && void 0 !== mm && mm[3] ? `api.${Lm[1]} needs ${Um}, but it got ${mm[3]}${Pm}.` : mm ? `api.${Lm[1]} couldn't use its ${Rm=Number(mm[1]),1===Rm?"first":2===Rm?"second":3===Rm?"third":4===Rm?"fourth":`#${Rm}`} argument${Pm}.${Um?` It needs ${Um}.`:""}` : `api.${Lm[1]} didn't work${Pm}.`
      }
      var Rm;
      const lm = /TypeError:\s*(?:(.+?) is )?not a function/.exec(Bm);
      if (lm) return lm[1] ? `${lm[1]} isn't a function${Pm}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${Pm}. Check each name it calls is spelt exactly right.`;
      const Im = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(Bm);
      if (Im) return `${Im[1]} isn't defined${Pm}. Check the spelling, or create it before using it.`;
      const Nm = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(Bm);
      if (Nm) {
        var sm;
        const mm = null !== (sm = Nm[1]) && void 0 !== sm ? sm : Nm[3];
        return `Your code tried to read${mm?` .${mm}`:" something"} from ${Nm[2]}${Pm}: a value it expected wasn't there.`
      }
      const pm = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(Bm);
      if (pm) {
        var Mm;
        const mm = null !== (Mm = pm[1]) && void 0 !== Mm ? Mm : pm[3];
        return `Your code tried to set ${mm?`.${mm}`:"something"} on ${pm[2]}${Pm}: a value it expected wasn't there.`
      }
      const Km = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(Bm);
      if (Km) {
        const [, mm, Hm, Um] = Km, {
          thing: dm,
          kind: xm
        } = function(mm, Hm) {
          return "string" === mm ? {
            thing: `the text "${Hm}"`,
            kind: "text"
          } : "boolean" === mm ? {
            thing: `the value ${Hm}`,
            kind: "true or false"
          } : {
            thing: `the number ${Hm}`,
            kind: "a number"
          }
        }(Hm, Um);
        return `Your code tried to give ${dm} a .${mm}${Pm}, but ${xm} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(Bm) ? `A function kept calling itself and never stopped${Pm}.` : `Your code hit an error${Pm}: ${Bm.replace(/^\w*Error:\s*/,"")}`
    }
  },
  43341: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      e: () => Bm,
      g: () => Dm
    });
    var dm = Um(43348),
      xm = Um(43355),
      Am = Um(1361);
    const Dm = new dm.c("aiHelperMistralSafetyCheck"),
      Bm = new xm.e((() => {
        Dm.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: mm
          } = await Um.e(194).then((() => Um(10992)));
          return (0, Am.jsx)(mm, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            Dm.set(!1)
          }
        }
      });
    async function Pm() {
      return null !== await Dm.refresh() ? Dm.get() : null === Dm.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await Bm.ask(), Dm.get())
    }
  },
  43355: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => xm
    });
    var dm = Um(43307);
    class xm {
      constructor(mm, Hm) {
        this.accept = mm, this.popup = Hm, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var mm, Hm;
          const [{
            NotificationProvider: Am
          }, Dm] = await Promise.all([Promise.resolve().then((() => Um(1814))), this.popup.notice()]), Bm = Am.showPromptPopup({
            title: this.popup.title,
            subtitle: Dm,
            confirmText: this.popup.confirmText,
            cancelText: null !== (mm = null === (Hm = this.popup.optOut) || void 0 === Hm ? void 0 : Hm.cancelText) && void 0 !== mm ? mm : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: dm.d
          });
          this.closePopup = Bm.tearDownNotification;
          const Pm = await Bm.getResult();
          if (!0 === Pm) this.accept();
          else if (!1 === Pm) {
            var xm;
            null === (xm = this.popup.optOut) || void 0 === xm || xm.decline()
          }
          return !0 === Pm
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  43402: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => xm,
      c: () => dm
    });
    const dm = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function xm(mm, Hm, Um) {
      return {
        key: mm,
        label: `Code block at ${Hm.join(", ")}`,
        codeBlock: !0,
        pos: Hm,
        canChangePos: Um
      }
    }
  },
  43397: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => dm,
      e: () => Am,
      h: () => Dm,
      l: () => xm
    });
    const dm = "code block",
      xm = "World Code/";

    function Am(mm) {
      return mm.trim().toLowerCase().startsWith(xm.toLowerCase())
    }

    function Dm(mm) {
      return mm.trim().slice(xm.length).replace(/^\.?\//, "")
    }
  },
  43348: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Pm,
      d: () => Fm
    });
    var dm = Um(50),
      xm = Um(17),
      Am = Um(25);
    let Dm = null;
    async function Bm() {
      var mm, Hm;
      return Dm ??= Promise.resolve().then((() => Um(1385))).then((mm => mm.userContextManager)), null !== (mm = null === (Hm = (await Dm).peekCurrentUserContextOwner()) || void 0 === Hm ? void 0 : Hm.whamm) && void 0 !== mm ? mm : null
    }
    class Pm {
      constructor(mm) {
        this.storageKey = mm, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = mm => (this.listen(), this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        })
      }
      get() {
        var mm, Hm;
        return null === this.player ? null : null !== (mm = null !== (Hm = this.unsaved.get(this.player)) && void 0 !== Hm ? Hm : this.readAnswers()[this.player]) && void 0 !== mm ? mm : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const mm = this.accountChanges,
          Hm = await Bm().catch((mm => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, mm), null)));
        return null !== Hm && Hm !== this.player && mm === this.accountChanges && (this.player = Hm, this.notify()), this.get()
      }
      set(mm) {
        null !== this.player ? (Am.f.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: mm
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, mm), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const mm = Am.f.getItem(this.storageKey);
        return null !== mm && "object" === typeof mm ? mm : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), xm.l.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const mm of this.listeners) mm()
      }
    }

    function Lm(mm) {
      return {
        answer: mm.get(),
        hasPlayer: null !== mm.getPlayer()
      }
    }

    function Fm(mm) {
      const [Hm, Um] = (0, dm.useState)((() => Lm(mm)));
      return (0, dm.useEffect)((() => {
        const Hm = mm.subscribe((() => {
          Um(Lm(mm))
        }));
        return mm.refresh(), Hm
      }), [mm]), Hm
    }
  },
  43357: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Dm,
      h: () => Lm,
      i: () => Fm,
      l: () => km,
      m: () => hm,
      p: () => Pm,
      q: () => bm,
      u: () => am,
      v: () => Rm
    });
    var dm = Um(50),
      xm = Um(25),
      Am = Um(92);
    class Dm {
      constructor(mm, Hm, Um) {
        let dm = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = mm, this.defaultValue = Hm, this.parse = Um, this.canChange = dm, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var mm;
          null === this.value && (this.value = null !== (mm = this.parse(xm.f.getItem(this.storageKey))) && void 0 !== mm ? mm : this.defaultValue);
          return this.value
        }, this.set = mm => {
          this.value = mm, xm.f.setItem(this.storageKey, mm);
          for (const Hm of this.listeners) Hm(mm)
        }
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
    }

    function Bm(mm) {
      return "boolean" === typeof mm ? mm : null
    }
    const Pm = new Dm("codeEditorLightMode", !1, Bm),
      Lm = new Dm("codeEditorAiHints", !0, Bm),
      Fm = new Dm("codeEditorAiKeySafetyCheck", !0, Bm, Am.featureFlags.isOwnTopLevelSite),
      hm = new Dm("codeEditorErrorNotes", !0, Bm),
      bm = new Dm("codeEditorLogNotes", !1, Bm),
      am = new Dm("codeEditorWhatRan", !1, Bm),
      km = new Dm("codeEditorConsoleShown", !0, Bm);

    function Rm(mm) {
      const [Hm, Um] = (0, dm.useState)(mm.get);
      return (0, dm.useEffect)((() => {
        const Hm = mm.subscribe(Um);
        return Um(mm.get()), Hm
      }), [mm]), [Hm, mm.set]
    }
  },
  43307: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => dm
    });
    const dm = "CodeEditorPopup"
  },
  43359: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Lm,
      d: () => Pm
    });
    var dm = Um(1814),
      xm = Um(43341),
      Am = Um(43357),
      Dm = Um(43307);

    function Bm(mm, Hm, Um) {
      mm ? Um(!0) : dm.NotificationProvider.showPromptPopup({
        title: Hm,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: Dm.d
      }).getResult().then((mm => {
        !0 === mm && Um(!1)
      }))
    }

    function Pm(mm) {
      Bm(mm, "aiHelperSafetyCheck:offWarning", (mm => {
        xm.g.set(mm)
      }))
    }

    function Lm(mm) {
      Bm(mm, "codeEditorAiKeySafetyCheck:offWarning", Am.i.set)
    }
  },
  43374: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => xm,
      h: () => Am,
      i: () => Dm
    });
    var dm = Um(43285);

    function xm(mm, Hm) {
      return "errors" === Hm ? (0, dm.r)(mm.kind) : "logs" !== Hm || ("log" === mm.kind || "result" === mm.kind)
    }

    function Am(mm) {
      return "pending" === mm.verdict
    }

    function Dm(mm) {
      return mm.findLast((mm => !Am(mm)))
    }
  },
  43388: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Am
    });
    var dm = Um(43285);

    function xm(mm) {
      var Hm;
      let {
        kind: Um,
        text: dm,
        callback: xm,
        codeBlock: Am,
        location: Dm
      } = mm;
      return JSON.stringify([Um, null !== xm && void 0 !== xm ? xm : null, null !== Am && void 0 !== Am ? Am : null, Dm ? [Dm.path, Dm.line, null !== (Hm = Dm.column) && void 0 !== Hm ? Hm : null] : null, dm])
    }
    class Am {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(mm, Hm, Um, Am, Dm, Bm) {
        var Pm, Lm;
        const Fm = function(mm, Hm) {
            return "log" === mm ? Hm.replace(/^Log: /, "") : "error" === mm ? Hm.replace(dm.n, "") : Hm
          }(Um.kind, Am),
          hm = null !== (Pm = Um.repeats) && void 0 !== Pm ? Pm : 1,
          bm = null === (Lm = Um.codeBlock) || void 0 === Lm ? void 0 : Lm.pos,
          am = xm({
            kind: Um.kind,
            text: Fm,
            callback: Um.callback,
            codeBlock: bm,
            location: Um.location
          }),
          km = this.outputRunEntryIds.get(am),
          Rm = void 0 === km ? -1 : mm.findIndex((mm => mm.id === km));
        if (-1 !== Rm) {
          const Um = {
            ...mm[Rm],
            count: mm[Rm].count + hm,
            lastAt: Bm
          };
          return {
            entries: [...mm.slice(0, Rm), Um, ...mm.slice(Rm + 1)],
            runs: Hm
          }
        }
        const lm = {
          id: this.nextEntryId++,
          kind: Um.kind,
          text: Fm,
          ...void 0 !== Um.callback ? {
            callback: Um.callback
          } : {},
          ...bm ? {
            codeBlock: bm
          } : {},
          ...Um.location ? {
            location: Um.location
          } : {},
          count: hm,
          lastAt: Bm,
          runId: Dm
        };
        if (this.outputRunEntryIds.set(am, lm.id), mm.length < 500) return {
          entries: [...mm, lm],
          runs: Hm
        };
        const Im = [...mm, lm],
          Nm = Im.findIndex((mm => {
            let {
              kind: Hm
            } = mm;
            return !(0, dm.r)(Hm)
          })),
          sm = -1 === Nm ? 0 : Nm,
          pm = Im[sm],
          Mm = [...Im.slice(0, sm), ...Im.slice(sm + 1)],
          Km = xm(pm);
        return this.outputRunEntryIds.get(Km) === pm.id && this.outputRunEntryIds.delete(Km), {
          entries: Mm,
          runs: Hm.filter((mm => mm.id >= Mm[0].runId))
        }
      }
    }
  },
  43381: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Lm,
      d: () => Fm
    });
    var dm = Um(43285),
      xm = Um(3931),
      Am = Um(43067),
      Dm = Um(43388),
      Bm = Um(43374),
      Pm = Um(43393);
    const Lm = 2e4;
    const Fm = new class {
      constructor(mm) {
        this.deps = mm, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new Dm.c, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = mm => (this.listeners.add(mm), this.listen(), () => {
          this.listeners.delete(mm), this.stopIfUnheard()
        }), this.subscribeErrors = mm => (this.errorListeners.add(mm), this.listen(), () => {
          this.errorListeners.delete(mm), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), Lm)
      }
      clear() {
        var mm, Hm;
        this.entryMerger.forgetRepeats();
        const Um = null !== (mm = null === (Hm = (0, Bm.i)(this.state.runs)) || void 0 === Hm ? void 0 : Hm.id) && void 0 !== mm ? mm : 0,
          dm = this.state.runs.filter((mm => mm.id >= Um));
        this.setState({
          ...this.state,
          entries: [],
          runs: dm
        })
      }
      listen() {
        this.stopListening.length > 0 || (this.stopListening = [this.deps.source.subscribeChat((mm => {
          this.addLine(mm)
        })), this.deps.source.subscribeActivity((mm => {
          this.addActivity(mm)
        }))])
      }
      stopIfUnheard() {
        if (!(this.listeners.size > 0 || this.errorListeners.size > 0)) {
          for (const mm of this.stopListening) mm();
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
      withoutEmptyRuns(mm) {
        const Hm = (0, Bm.i)(this.state.runs),
          Um = new Set(this.state.entries.map((mm => mm.runId)));
        return mm.filter((mm => (0, Bm.h)(mm) || mm === Hm || Um.has(mm.id)))
      }
      addRun(mm, Hm) {
        this.armLeave();
        const Um = "pending" === mm,
          dm = this.withoutEmptyRuns(this.state.runs),
          xm = dm.findIndex(Bm.h),
          Am = Um || -1 === xm ? dm.length : xm,
          Dm = Am === dm.length ? this.nextRunId : dm[Am].id;
        this.nextRunId++;
        const Pm = {
            id: Dm,
            startedAt: this.deps.now(),
            verdict: mm,
            callbacks: [],
            mine: Hm
          },
          Lm = dm.slice(Am).map((mm => ({
            ...mm,
            id: mm.id + 1
          }))),
          Fm = [...dm.slice(0, Am), Pm, ...Lm];
        return Um ? this.setState({
          ...this.state,
          runs: Fm
        }) : this.beginOutputRun(Fm, mm), Dm
      }
      beginOutputRun(mm, Hm) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: mm,
          activity: "notStarted" === Hm ? this.state.activity : null
        })
      }
      updateRun(mm, Hm) {
        const Um = this.state.runs.map((Um => Um.id === mm ? {
          ...Um,
          ...Hm
        } : Um));
        this.setState({
          ...this.state,
          runs: Um
        })
      }
      answerRun(mm) {
        var Hm, Um, dm;
        const xm = this.state.runs.at(-1),
          Am = (null === xm || void 0 === xm ? void 0 : xm.id) === this.lateRunId && "unchanged" === xm.verdict && this.deps.now() - xm.startedAt < 6e4,
          Dm = null !== (Hm = this.state.runs.findLast(Bm.h)) && void 0 !== Hm ? Hm : Am ? xm : void 0;
        if (!Dm) return null;
        this.lateRunId = null;
        const Pm = null !== (Um = null === (dm = (0, Bm.i)(this.state.runs)) || void 0 === dm ? void 0 : dm.callbacks) && void 0 !== Um ? Um : [];
        return this.beginOutputRun(this.state.runs.map((Hm => Hm === Dm ? {
          ...Hm,
          verdict: mm,
          callbacks: []
        } : (0, Bm.h)(Hm) ? {
          ...Hm,
          verdict: "unchanged",
          callbacks: Pm
        } : Hm)), mm), Dm.id
      }
      settleUnansweredRuns() {
        var mm, Hm;
        const Um = this.deps.now(),
          dm = this.state.runs.filter((mm => (0, Bm.h)(mm) && Um - mm.startedAt >= Lm));
        if (0 === dm.length) {
          const mm = this.state.runs.find(Bm.h);
          return void(mm && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), mm.startedAt + Lm - Um))
        }
        const xm = null !== (mm = null === (Hm = (0, Bm.i)(this.state.runs)) || void 0 === Hm ? void 0 : Hm.callbacks) && void 0 !== mm ? mm : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = dm[dm.length - 1].id;
        const Am = this.state.runs.map((mm => dm.includes(mm) ? {
          ...mm,
          verdict: "unchanged",
          callbacks: xm
        } : mm));
        this.setState({
          ...this.state,
          runs: Am
        })
      }
      followLoad(mm, Hm) {
        var Um;
        const dm = this.outputLoad;
        if (null !== dm && mm <= dm.load && (null !== dm.runId || !Hm)) return this.outputLoad = {
          ...dm,
          started: dm.started || Hm
        }, this.outputLoad;
        const xm = null === dm && !Hm && !this.state.runs.some(Bm.h) ? null : null !== (Um = this.answerRun("running")) && void 0 !== Um ? Um : this.addRun("running", !1);
        return this.outputLoad = {
          load: mm,
          runId: xm,
          started: Hm
        }, this.outputLoad
      }
      addLine(mm) {
        var Hm;
        let {
          content: Um,
          worldCodeOutput: Am
        } = mm;
        if (!Am) return;
        this.armLeave();
        const Dm = void 0 === Am.load ? null : this.followLoad(Am.load, "started" === Am.kind);
        if ("started" === Am.kind) {
          var Pm;
          if (Dm && null !== Dm.runId) this.updateRun(Dm.runId, {
            verdict: "running",
            callbacks: null !== (Pm = Am.callbacks) && void 0 !== Pm ? Pm : [],
            mine: !0 === Am.submittedByYou
          });
          return
        }
        const Lm = "notStarted" === Am.kind || "error" === Am.kind && Am.callback === dm.j;
        Dm && null !== Dm.runId && Lm && !Dm.started ? this.updateRun(Dm.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== Am.kind || null !== (null === Dm || void 0 === Dm ? void 0 : Dm.runId) && (Dm || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const Fm = (0, xm.h)(Um),
          hm = (0, Bm.i)(this.state.runs),
          bm = null !== (Hm = null === hm || void 0 === hm ? void 0 : hm.id) && void 0 !== Hm ? Hm : 0,
          am = (0, dm.r)(Am.kind),
          {
            entries: km,
            runs: Rm
          } = this.entryMerger.add(this.state.entries, this.state.runs, Am, Fm, bm, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: km,
            runs: Rm
          }), am) {
          var lm;
          const mm = {
            text: Fm,
            runId: bm,
            mine: null !== (lm = null === hm || void 0 === hm ? void 0 : hm.mine) && void 0 !== lm && lm
          };
          for (const Hm of this.errorListeners) Hm(mm)
        }
      }
      addActivity(mm) {
        let {
          load: Hm,
          windowMs: Um,
          callbacks: dm
        } = mm;
        if (this.armLeave(), this.followLoad(Hm, !1).load !== Hm) return;
        const xm = this.deps.now(),
          Am = {
            windowMs: Um,
            callbacks: dm.map((mm => {
              let {
                callback: Hm,
                runs: Um,
                recentRuns: dm,
                errors: Am,
                ms: Dm,
                lastRanMsAgo: Bm
              } = mm;
              return {
                callback: Hm,
                runs: Um,
                recentRuns: dm,
                errors: Am,
                ms: Dm,
                lastRanAt: null === Bm ? null : xm - Bm
              }
            })).sort(((mm, Hm) => mm.callback.localeCompare(Hm.callback)))
          };
        this.setState({
          ...this.state,
          activity: Am
        })
      }
      setState(mm) {
        this.state = mm;
        for (const Hm of this.listeners) Hm()
      }
    }({
      source: new Pm.c,
      onNextLeave: Am.b,
      now: Date.now,
      setTimeout: (mm, Hm) => {
        window.setTimeout(mm, Hm)
      }
    })
  },
  43393: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => xm
    });
    var dm = Um(17);
    class xm {
      subscribeChat(mm) {
        return (0, dm.p)("chat", mm)
      }
      subscribeActivity(mm) {
        return (0, dm.p)("worldCodeCallbackActivity", mm)
      }
      subscribeRuns(mm) {
        return (0, dm.p)("codeBlockRun", mm)
      }
    }
  },
  43327: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => pm,
      C: () => jm,
      G: () => Xm,
      J: () => bm,
      L: () => om,
      N: () => qm,
      O: () => cm,
      S: () => nm,
      e: () => km,
      i: () => Pm,
      m: () => Rm,
      p: () => tm,
      s: () => Bm,
      t: () => Fm,
      u: () => am,
      y: () => lm
    });
    var dm = Um(4963),
      xm = Um(43321);
    const Am = "bloxd-world-code-directory-sync",
      Dm = "handles",
      Bm = "[INVALID SCHEMATIC PLACEHOLDER]";

    function Pm(mm, Hm) {
      return `${mm}::${Hm}`
    }
    const Lm = new Set(["node_modules", ".git"]);

    function Fm() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function hm() {
      return new Promise(((mm, Hm) => {
        const Um = indexedDB.open(Am, 1);
        Um.onupgradeneeded = () => {
          const mm = Um.result;
          mm.objectStoreNames.contains(Dm) || mm.createObjectStore(Dm)
        }, Um.onsuccess = () => {
          mm(Um.result)
        }, Um.onerror = () => {
          var mm;
          Hm(null !== (mm = Um.error) && void 0 !== mm ? mm : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function bm(mm, Hm) {
      const Um = await hm();
      try {
        await new Promise(((dm, xm) => {
          const Am = Um.transaction(Dm, "readwrite");
          Am.objectStore(Dm).put(Hm, mm), Am.oncomplete = () => {
            dm()
          }, Am.onerror = () => {
            var mm;
            xm(null !== (mm = Am.error) && void 0 !== mm ? mm : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        Um.close()
      }
    }
    async function am(mm) {
      const Hm = await hm();
      try {
        return await new Promise(((Um, dm) => {
          const xm = Hm.transaction(Dm, "readonly").objectStore(Dm).get(mm);
          xm.onsuccess = () => {
            var mm;
            Um(null !== (mm = xm.result) && void 0 !== mm ? mm : null)
          }, xm.onerror = () => {
            var mm;
            dm(null !== (mm = xm.error) && void 0 !== mm ? mm : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        Hm.close()
      }
    }
    async function km(mm) {
      const Hm = await hm();
      try {
        await new Promise(((Um, dm) => {
          const xm = Hm.transaction(Dm, "readwrite");
          xm.objectStore(Dm).delete(mm), xm.oncomplete = () => {
            Um()
          }, xm.onerror = () => {
            var mm;
            dm(null !== (mm = xm.error) && void 0 !== mm ? mm : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        Hm.close()
      }
    }
    async function Rm(mm) {
      const Hm = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await mm.queryPermission(Hm) || "granted" === await mm.requestPermission(Hm)
    }
    async function lm(mm) {
      if (!Fm()) return null;
      try {
        const Hm = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await bm(mm, Hm), Hm
      } catch (Hm) {
        if (function(mm) {
            return mm instanceof DOMException && "AbortError" === mm.name
          }(Hm)) return null;
        throw Hm
      }
    }

    function Im(mm) {
      return mm.startsWith(".") || Lm.has(mm)
    }

    function Nm(mm) {
      if (!mm) return !0;
      const Hm = mm.split("/");
      for (const Um of Hm)
        if ("" === Um || "." === Um || ".." === Um) return !1;
      return !0
    }
    async function sm(mm, Hm, Um) {
      for await (const [Am, Dm] of mm.entries()) {
        if ("directory" === Dm.kind) {
          if (Im(Am)) continue;
          const mm = Hm ? `${Hm}/${Am}` : Am;
          if (!Nm(mm)) continue;
          await sm(Dm, mm, Um);
          continue
        }
        const mm = Hm ? `${Hm}/${Am}` : Am;
        if (!(0, dm.q)(mm) && !(0, xm.c)(mm)) continue;
        const Bm = await Dm.getFile();
        Um[mm] = (0, xm.c)(mm) ? await Zm(Bm) : await Bm.text()
      }
    }
    async function pm(mm) {
      const Hm = {};
      return await sm(mm, "", Hm), Hm
    }

    function Mm(mm) {
      return !(!mm || mm !== mm.trim() || mm.startsWith("/") || mm.includes("\\") || mm.includes("\0")) && Nm(mm)
    }
    async function Km(mm, Hm, Um) {
      const dm = Hm.split("/"),
        xm = dm[dm.length - 1];
      let Am = mm;
      for (let Dm = 0; Dm < dm.length - 1; Dm++) Am = await Am.getDirectoryHandle(dm[Dm], {
        create: Um
      });
      return {
        dir: Am,
        fileName: xm
      }
    }
    async function Qm(mm, Hm, Um) {
      if (!Mm(Hm)) throw new Error(`Refusing to write unsafe path: ${Hm}`);
      const {
        dir: dm,
        fileName: xm
      } = await Km(mm, Hm, !0), Am = await dm.getFileHandle(xm, {
        create: !0
      }), Dm = await Am.createWritable();
      await Dm.write(Um), await Dm.close()
    }
    async function qm(mm, Hm, Um) {
      const dm = await async function(mm, Hm) {
        if (!Mm(Hm)) return null;
        try {
          const {
            dir: Um,
            fileName: dm
          } = await Km(mm, Hm, !1), xm = await Um.getFileHandle(dm), Am = await xm.getFile();
          return await Am.text()
        } catch (Um) {
          if (Um instanceof DOMException && ("NotFoundError" === Um.name || "NotAllowedError" === Um.name)) return null;
          throw Um
        }
      }(mm, Hm);
      dm !== Um && await Qm(mm, Hm, Um)
    }
    async function cm(mm, Hm, Um) {
      if (!(0, dm.q)(Hm) && !(0, xm.c)(Hm)) throw new Error(`Refusing to write non-allowlisted path: ${Hm}`);
      if ((0, xm.c)(Hm)) {
        if (await Cm(mm, Hm) === Bm) throw new Error(`Move the binary schematic ${Hm} outside the linked folder before syncing its placeholder`)
      }
      await Qm(mm, Hm, Um)
    }
    async function Xm(mm, Hm) {
      if (!Mm(Hm)) throw new Error(`Refusing to remove unsafe path: ${Hm}`);
      try {
        const {
          dir: Um,
          fileName: dm
        } = await Km(mm, Hm, !1);
        await Um.removeEntry(dm)
      } catch (Um) {
        if (Um instanceof DOMException && ("NotFoundError" === Um.name || "NotAllowedError" === Um.name)) return;
        throw Um
      }
    }
    async function tm(mm, Hm) {
      if (!Mm(Hm)) return null;
      try {
        const Um = Hm.split("/");
        let dm = mm;
        for (const mm of Um) dm = await dm.getDirectoryHandle(mm);
        return dm
      } catch (Um) {
        if (Um instanceof DOMException && ("NotFoundError" === Um.name || "NotAllowedError" === Um.name)) return null;
        throw Um
      }
    }
    async function jm(mm, Hm) {
      if ((0, dm.q)(Hm) || (0, xm.c)(Hm)) {
        if ((0, xm.c)(Hm)) {
          if (await Cm(mm, Hm) === Bm) throw new Error(`Refusing to remove a binary schematic: ${Hm}`)
        }
        await Xm(mm, Hm)
      }
    }
    async function Zm(mm) {
      if (mm.size > 64) return Bm;
      const Hm = await mm.text();
      return Array.from(Hm).some((mm => {
        const Hm = mm.charCodeAt(0);
        return Hm < 9 || Hm > 13 && Hm < 32 || 65533 === Hm
      })) ? Bm : Hm
    }
    async function Cm(mm, Hm) {
      try {
        const {
          dir: Um,
          fileName: dm
        } = await Km(mm, Hm, !1);
        return await Zm(await (await Um.getFileHandle(dm)).getFile())
      } catch (Um) {
        if (Um instanceof DOMException && "NotFoundError" === Um.name) return null;
        throw Um
      }
    }
    async function nm(mm, Hm) {
      const Um = await pm(mm);
      for (const dm of Object.keys(Um)) dm in Hm || (0, xm.c)(dm) || await jm(mm, dm);
      for (const [Am, Dm] of Object.entries(Hm))((0, dm.q)(Am) || (0, xm.c)(Am)) && await cm(mm, Am, Dm)
    }

    function om(mm, Hm) {
      var Um, dm;
      let xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Am = null !== (Um = xm.debounceMs) && void 0 !== Um ? Um : 300,
        Dm = null !== (dm = xm.pollMs) && void 0 !== dm ? dm : 1e3;
      let Bm = !1,
        Pm = null,
        Lm = null,
        Fm = null;
      const hm = () => {
          Bm || (Pm && clearTimeout(Pm), Pm = setTimeout((() => {
            Pm = null, bm()
          }), Am))
        },
        bm = async () => {
          if (!Bm) try {
            if (!await Rm(mm, "readwrite")) return;
            const Um = await pm(mm);
            Bm || Hm(Um)
          } catch (Um) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", Um)
          }
        };
      bm();
      const am = window.FileSystemObserver;
      if (am) try {
        Fm = new am((() => {
          hm()
        })), Fm.observe(mm, {
          recursive: !0
        })
      } catch (km) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", km), Fm = null
      }
      return Fm || (Lm = setInterval((() => {
        hm()
      }), Dm)), () => {
        Bm = !0, Pm && clearTimeout(Pm), Lm && clearInterval(Lm), Fm && Fm.disconnect()
      }
    }
  },
  43099: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => sm
    });
    var dm = Um(1544),
      xm = Um(50),
      Am = Um(65),
      Dm = Um(1471),
      Bm = Um(1319),
      Pm = Um.n(Bm),
      Lm = Um(2438),
      Fm = Um(1844),
      hm = Um(1559),
      bm = Um(1972),
      am = Um(2297),
      km = Um(1968),
      Rm = Um(2302),
      lm = Um(1943),
      Im = Um(1361);
    const Nm = 14;

    function sm(mm) {
      let {
        className: Hm,
        triggerElementRef: Um,
        options: Bm
      } = mm;
      const {
        t: sm
      } = (0, Dm.I)(), [pm, Mm] = (0, xm.useState)(!1), [Km, Qm] = (0, xm.useState)({
        x: 0,
        y: 0
      }), qm = (0, xm.useRef)(null), cm = Bm.filter((mm => !1 !== mm.show)), Xm = (0, xm.useRef)(!1);
      return Xm.current = cm.length > 0, (0, xm.useEffect)((() => {
        let mm = null;
        const Hm = Hm => {
            mm = {
              x: Hm.clientX,
              y: Hm.clientY
            }
          },
          dm = Hm => {
            if (null === mm || !(0, km.b)(mm, Hm)) return;
            mm = null, Xm.current && (0, Rm.e)();
            const Um = Nm * (0, Lm.getRemInPx)();
            Qm({
              x: Math.min(Hm.clientX, window.innerWidth - Um - 5),
              y: Hm.clientY
            }), Mm((mm => !mm))
          },
          xm = mm => {
            var Hm;
            null !== (Hm = qm.current) && void 0 !== Hm && Hm.contains(mm.relatedTarget) || Mm(!1)
          },
          Am = Um.current;
        return Am.addEventListener("pointerdown", Hm), Am.addEventListener("pointerup", dm), Am.addEventListener("mouseleave", xm), () => {
          Am.removeEventListener("pointerdown", Hm), Am.removeEventListener("pointerup", dm), Am.removeEventListener("mouseleave", xm)
        }
      }), [Um]), (0, xm.useEffect)((() => {
        if (pm) return (0, am.d)("pointerdown", (mm => {
          !qm.current || qm.current.contains(mm.target) || Um.current.contains(mm.target) || Mm(!1)
        }))
      }), [pm, Um]), (0, xm.useLayoutEffect)((() => {
        if (!pm || !qm.current) return;
        const mm = qm.current.getBoundingClientRect().height,
          Hm = Math.max(5, window.innerHeight - mm - 5);
        Km.y > Hm && Qm({
          x: Km.x,
          y: Hm
        })
      }), [pm, Km]), (0, hm.v)("popup", qm, (() => {
        Mm(!1)
      }), pm), pm && 0 !== cm.length ? (0, Am.createPortal)((0, Im.jsx)(dm.d, {
        level: 3,
        surface: "raised",
        ref: qm,
        className: Pm()("FloatingActions", {
          [Hm]: Hm
        }),
        style: {
          width: `${Nm}rem`,
          top: Km.y,
          left: Km.x
        },
        children: cm.map((mm => {
          let {
            icon: Hm,
            text: Um,
            onPointerDown: dm,
            analyticsClick: xm
          } = mm;
          return (0, Im.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: mm => {
              (0, Rm.k)(), void 0 !== xm && (0, bm.reportAnalyticsClick)(xm), dm(mm), Mm(!1), mm.stopPropagation()
            },
            children: [(0, Im.jsx)(Fm.d, {
              name: Hm
            }), (0, Im.jsx)("div", {
              children: sm(Um)
            })]
          }, Um)
        }))
      }), (0, lm.b)()) : null
    }
  },
  43107: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => hm
    });
    var dm = Um(2727),
      xm = Um(4989),
      Am = Um(43111),
      Dm = Um(43117);
    const Bm = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function Pm(mm, Hm) {
      return async () => function(mm, Hm, Um) {
        return null === Hm ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : Hm.ok ? {
          message: {
            key: Bm[mm.type]
          },
          next: Um
        } : {
          message: {
            fromServer: Hm.message
          },
          next: null
        }
      }(mm, await (0, Am.h)(mm), Hm())
    }

    function Lm(mm) {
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
        run: Pm({
          type: "ban",
          name: mm
        }, (() => function(mm) {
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
            run: Pm({
              type: "unban",
              name: mm
            }, (() => null))
          }
        }(mm)))
      }
    }

    function Fm(mm, Hm) {
      if (null === mm) return [];
      const Um = [],
        dm = function(mm, Hm) {
          var Um, dm;
          return null !== (Um = null !== (dm = mm.here.find((mm => mm.name === Hm))) && void 0 !== dm ? dm : mm.away.find((mm => mm.name === Hm))) && void 0 !== Um ? Um : null
        }(mm, Hm);
      var Am, Bm;
      null !== dm && void 0 !== dm && dm.can.kick && Um.push((Am = Hm, Bm = dm.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: Pm({
          type: "kick",
          name: Am
        }, (() => Bm ? Lm(Am) : null))
      })), null !== dm && void 0 !== dm && dm.can.ban && Um.push(Lm(Hm));
      const Fm = null !== dm && (0, Dm.m)(dm).length > 0;
      let hm = "lobbyManageEntry:manageLobby";
      return Fm && (hm = "none" === dm.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), Um.push({
        kind: "leave",
        icon: "users-gear",
        text: hm,
        destructive: !1,
        onClick: () => {
          (0, xm.f)({
            page: "players",
            focusName: Hm,
            source: Fm ? "profile_card_role" : "profile_card"
          })
        }
      }), Um
    }

    function hm(mm) {
      var Hm;
      return Fm(null !== (Hm = dm.c.get("lobbyManage")) && void 0 !== Hm ? Hm : null, mm)
    }
  },
  43111: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Fm,
      h: () => Pm
    });
    var dm = Um(1972),
      xm = Um(2727),
      Am = Um(2704);
    const Dm = 1e4;
    let Bm = 0;

    function Pm(mm) {
      const Hm = ++Bm;
      return new Promise((Um => {
        const Bm = Hm => {
            Pm(), clearTimeout(Lm), !1 === (null === Hm || void 0 === Hm ? void 0 : Hm.ok) && (0, dm.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: mm.type
            }), Um(Hm)
          },
          Pm = xm.c.subscribe("lobbyManage", (mm => {
            const Um = function(mm, Hm) {
              var Um;
              return null !== (Um = null === mm || void 0 === mm ? void 0 : mm.results.find((mm => mm.requestId === Hm))) && void 0 !== Um ? Um : null
            }(mm, Hm);
            null !== Um && Bm(Um)
          })),
          Lm = setTimeout((() => {
            Bm(null)
          }), Dm);
        Am.gameBridge.send("lobbyManage", {
          ...mm,
          requestId: Hm
        })
      }))
    }
    const Lm = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Fm {
      constructor(mm) {
        let Hm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Pm;
        this.onChange = mm, this.sendAction = Hm, this.pending = new Map, this.statuses = new Map
      }
      send(mm, Hm, Um) {
        var dm;
        return this.statuses.delete(Hm), this.pending.set(Hm, (null !== (dm = this.pending.get(Hm)) && void 0 !== dm ? dm : 0) + 1), this.sendAction(mm).then((mm => {
          var dm;
          const xm = null !== mm && void 0 !== mm ? mm : {
              requestId: -1,
              ok: !1,
              message: Lm
            },
            Am = (null !== (dm = this.pending.get(Hm)) && void 0 !== dm ? dm : 1) - 1;
          Am > 0 ? this.pending.set(Hm, Am) : this.pending.delete(Hm);
          const Dm = !xm.ok || xm.message.length > 0 ? xm.message : null === Um ? null : [Um];
          return null !== Dm && this.statuses.set(Hm, {
            ok: xm.ok,
            text: Dm,
            until: Date.now() + 4e3
          }), this.onChange(), xm
        }))
      }
      show(mm, Hm) {
        this.statuses.set(mm, {
          ...Hm,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(mm) {
        for (const [Hm, Um] of this.statuses) Um.until <= mm && this.statuses.delete(Hm)
      }
      nextDeadline() {
        let mm = null;
        for (const Um of this.statuses.values()) {
          var Hm;
          mm = Math.min(null !== (Hm = mm) && void 0 !== Hm ? Hm : 1 / 0, Um.until)
        }
        return mm
      }
      statusOf(mm, Hm) {
        const Um = this.statuses.get(mm);
        return !Um || Um.until <= Hm ? null : {
          ok: Um.ok,
          text: Um.text
        }
      }
      isPending(mm) {
        return this.pending.has(mm)
      }
    }
  },
  43117: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => Bm,
      g: () => hm,
      j: () => Fm,
      m: () => Lm,
      q: () => Dm,
      r: () => dm,
      u: () => Am
    });
    const dm = 2;

    function xm(mm, Hm, Um) {
      const dm = mm.filter((mm => mm.name !== Hm)),
        xm = dm.filter((mm => "none" === mm.role)).sort(((mm, Hm) => Hm.at - mm.at)),
        Am = dm.filter((mm => "none" !== mm.role)).sort(((mm, Hm) => Um.indexOf(mm.role) - Um.indexOf(Hm.role) || Hm.at - mm.at));
      return [...mm.some((mm => mm.name === Hm)) && null !== Hm ? [Hm] : [], ...[...xm, ...Am].map((mm => mm.name))]
    }

    function Am(mm, Hm) {
      const Um = mm.banned.map((mm => mm.name)),
        dm = new Set(Um);
      return {
        here: xm(mm.here, Hm, mm.roles.map((mm => mm.role))),
        away: mm.away.filter((mm => !dm.has(mm.name))).map((mm => mm.name)),
        banned: Um
      }
    }

    function Dm(mm, Hm, Um) {
      const dm = new Set([...mm.here, ...mm.away, ...mm.banned]),
        xm = Am(Hm, Um),
        Dm = Hm => {
          const Um = xm[Hm].filter((mm => !dm.has(mm)));
          for (const mm of Um) dm.add(mm);
          return [...mm[Hm], ...Um]
        };
      return {
        here: Dm("here"),
        away: Dm("away"),
        banned: Dm("banned")
      }
    }

    function Bm(mm, Hm) {
      const Um = mm.here.find((mm => mm.name === Hm));
      if (Um) return {
        section: "here",
        player: Um
      };
      const dm = mm.banned.find((mm => mm.name === Hm));
      if (dm) return {
        section: "banned",
        bannedAt: dm.at
      };
      const xm = mm.away.find((mm => mm.name === Hm));
      return xm ? {
        section: "away",
        player: xm
      } : {
        section: "gone"
      }
    }
    const Pm = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function Lm(mm) {
      const Hm = mm.can.roles.filter((Hm => "none" !== Hm || "none" !== mm.role));
      return Hm.some((Hm => Hm !== mm.role)) ? Hm : []
    }

    function Fm(mm, Hm) {
      if ("banned" === mm.section) return {
        ...Pm,
        unban: !0
      };
      if ("gone" === mm.section) return Pm;
      const {
        player: Um
      } = mm, dm = "here" === mm.section, xm = Lm(Um), Am = dm && Hm && null !== Um.gamemode && Um.can.gamemode;
      return {
        gamemode: Am,
        roles: xm,
        fixedRole: 0 !== xm.length || "none" === Um.role && !Am ? null : Um.role,
        kick: dm && Um.can.kick,
        ban: Um.can.ban,
        unban: !1
      }
    }

    function hm(mm, Hm) {
      return mm.here.filter((mm => mm.name !== Hm && "none" === mm.role && mm.can.kick)).length
    }
  },
  43335: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm,
      e: () => Bm
    });
    var dm = Um(50),
      xm = Um(4965),
      Am = Um(43111);

    function Dm() {
      const mm = (0, xm.n)("lobbyManage"),
        [Hm, Um] = (0, dm.useReducer)((mm => mm + 1), 0),
        [Dm] = (0, dm.useState)((() => new Am.e(Um)));
      return (0, dm.useEffect)((() => {
        const mm = Dm.nextDeadline();
        if (null === mm) return;
        const Hm = setTimeout((() => {
          Dm.expire(Date.now()), Um()
        }), Math.max(0, mm - Date.now()));
        return () => {
          clearTimeout(Hm)
        }
      })), (0, dm.useMemo)((() => null === mm ? null : {
        state: mm,
        send: (mm, Hm, dm) => {
          const xm = Dm.send(mm, Hm, null !== dm && void 0 !== dm ? dm : null);
          return Um(), xm
        },
        statusOf: mm => Dm.statusOf(mm, Date.now()),
        showStatus: (mm, Hm) => {
          Dm.show(mm, Hm)
        },
        isPending: mm => Dm.isPending(mm)
      }), [mm, Hm, Dm])
    }

    function Bm() {
      const [mm, Hm] = (0, dm.useState)(new Map);
      return {
        get: Hm => mm.get(Hm),
        hold: (0, dm.useCallback)(((mm, Um, dm) => {
          Hm((Hm => new Map(Hm).set(mm, Um))), dm.then((() => {
            Hm((Hm => {
              const Um = new Map(Hm);
              return Um.delete(mm), Um
            }))
          }))
        }), [])
      }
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
  39798: (mm, Hm, Um) => {
    Um.d(Hm, {
      d: () => qm,
      f: () => Km,
      g: () => Qm,
      i: () => km
    });
    var dm = Um(1319),
      xm = Um.n(dm),
      Am = Um(50),
      Dm = Um(65),
      Bm = Um(1824),
      Pm = Um(1946),
      Lm = Um(1822),
      Fm = Um(1559),
      hm = Um(1471),
      bm = Um(39801),
      am = Um(1361);

    function km(mm) {
      const [Hm, Um] = (0, Am.useState)((() => (0, bm.n)(mm)));
      return (0, Am.useEffect)((() => (Um((0, bm.n)(mm)), (0, bm.J)((() => {
        Um((0, bm.n)(mm))
      })))), [mm]), Hm
    }

    function Rm(mm, Hm) {
      "function" === typeof mm ? mm(Hm) : mm && (mm.current = Hm)
    }

    function lm(mm) {
      let {
        tutorial: Hm,
        step: Um,
        enabled: dm = !0
      } = mm;
      const xm = km(Hm);
      return dm && xm === Um
    }

    function Im(mm, Hm) {
      const Um = (0, bm.p)(mm),
        dm = Um.indexOf(Hm);
      return !Um.slice(dm + 1).some((Hm => (0, bm.w)(mm, Hm)))
    }

    function Nm(mm, Hm, Um, dm) {
      let {
        tutorial: xm,
        step: Am,
        waitForClick: Dm = !1,
        onPrevious: Bm
      } = mm;
      const Pm = Hm && (0, bm.s)(xm, Am),
        Lm = Hm && !Im(xm, Am),
        hm = Dm ? dm : Um;
      let am = null;
      Pm ? am = () => {
        null === Bm || void 0 === Bm || Bm(), (0, bm.r)(xm, Am)
      } : Lm && (am = () => {
        (0, bm.j)(xm)
      }), (0, Fm.v)("popup", null !== hm && void 0 !== hm ? hm : Um, am, Hm && null !== hm, null, Pm ? void 0 : "controller:menusSkipTutorial")
    }

    function sm(mm) {
      let {
        tutorial: Hm,
        step: Um,
        text: dm,
        waitForClick: xm = !1,
        onPrevious: Am
      } = mm;
      const {
        t: Dm
      } = (0, hm.I)(), Bm = Im(Hm, Um);
      return (0, am.jsxs)(am.Fragment, {
        children: [(0, am.jsx)("div", {
          className: "TutorialStepText",
          children: dm
        }), (0, am.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, bm.s)(Hm, Um) && (0, am.jsx)(Pm.e, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Am || void 0 === Am || Am(), (0, bm.r)(Hm, Um)
            },
            children: Dm("tutorial:back")
          }), !xm && (0, am.jsx)(Pm.d, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bm.e)(Um)
            },
            padDefaultFocus: !0,
            children: Dm(Bm ? "tutorial:done" : "tutorial:next")
          }), !Bm && (0, am.jsx)(Pm.e, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, bm.j)(Hm)
            },
            children: Dm("tutorial:skip")
          })]
        })]
      })
    }
    const pm = 6;

    function Mm(mm) {
      let {
        rect: Hm,
        margin: Um
      } = mm;
      const dm = Math.max(0, Hm.top - Um),
        xm = Hm.bottom + Um,
        Am = Math.max(0, Hm.left - Um),
        Dm = Hm.right + Um;
      return (0, am.jsxs)(am.Fragment, {
        children: [(0, am.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: dm
          }
        }), (0, am.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: xm,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, am.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dm,
            left: 0,
            width: Am,
            height: xm - dm
          }
        }), (0, am.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: dm,
            left: Dm,
            right: 0,
            height: xm - dm
          }
        })]
      })
    }

    function Km(mm) {
      let {
        target: Hm,
        placement: Um,
        boxRef: dm,
        className: Pm,
        spotlight: Fm = !0,
        spotlightMargin: hm = pm,
        children: bm
      } = mm;
      const {
        getArrowProps: km,
        getTooltipProps: Rm,
        setTooltipRef: lm,
        setTriggerRef: Im,
        update: Nm
      } = (0, Bm.d)({
        placement: Um,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, hm]
      });
      (0, Am.useLayoutEffect)((() => {
        Im(Hm)
      }), [Hm, Im]);
      const sm = function(mm, Hm) {
        const [Um, dm] = (0, Am.useState)(null);
        return (0, Am.useEffect)((() => {
          if (!Hm || !mm) return void dm(null);
          let Um = 0,
            xm = null;
          const Am = () => {
            const Hm = mm.getBoundingClientRect();
            xm && Hm.left === xm.left && Hm.top === xm.top && Hm.width === xm.width && Hm.height === xm.height || (xm = Hm, dm(Hm)), Um = requestAnimationFrame(Am)
          };
          return Am(), () => {
            cancelAnimationFrame(Um)
          }
        }), [mm, Hm]), Um
      }(Hm, Fm);
      (0, Am.useEffect)((() => {
        null === Nm || void 0 === Nm || Nm()
      }), [sm, Nm]), (0, Am.useEffect)((() => {
        if (Fm || !Hm || !Nm) return;
        const mm = new ResizeObserver((() => {
          Nm()
        }));
        return mm.observe(Hm), Hm.parentElement && mm.observe(Hm.parentElement), () => {
          mm.disconnect()
        }
      }), [Hm, Fm, Nm]), (0, Am.useEffect)((() => {
        Fm && (null === Hm || void 0 === Hm || Hm.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [Hm, Fm]);
      const Km = (0, Am.useCallback)((mm => {
        lm(mm), dm && (dm.current = mm)
      }), [lm, dm]);
      return (0, Dm.createPortal)((0, am.jsxs)(am.Fragment, {
        children: [sm && (0, am.jsx)(Mm, {
          rect: sm,
          margin: hm
        }), (0, am.jsxs)("div", {
          ref: Km,
          ...Rm({
            className: xm()("tooltip-container SmallTextLight TutorialStep", Pm)
          }),
          children: [bm, (0, am.jsx)("div", {
            ...km({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, Lm.i)())
    }
    const Qm = (0, Am.forwardRef)((function(mm, Hm) {
      let {
        placement: Um = "right",
        children: dm,
        ...xm
      } = mm;
      const Dm = lm(xm),
        Bm = (0, Am.useRef)(null),
        Pm = (0, Am.useRef)(null);
      Nm(xm, Dm, Bm, Pm);
      const [Lm, Fm] = (0, Am.useState)(null), hm = dm.ref, bm = (0, Am.useCallback)((mm => {
        Pm.current = mm, Fm(mm), Rm(Hm, mm), Rm(hm, mm)
      }), [Hm, hm]);
      return (0, am.jsxs)(am.Fragment, {
        children: [(0, Am.cloneElement)(dm, {
          ref: bm
        }), Dm && (0, am.jsx)(Km, {
          target: Lm,
          placement: Um,
          boxRef: Bm,
          children: (0, am.jsx)(sm, {
            ...xm
          })
        })]
      })
    }));

    function qm(mm) {
      const Hm = lm(mm),
        Um = (0, Am.useRef)(null);
      return Nm(mm, Hm, Um, null), Hm ? (0, Dm.createPortal)((0, am.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, am.jsx)("div", {
          ref: Um,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, am.jsx)(sm, {
            ...mm
          })
        })
      }), (0, Lm.i)()) : null
    }
  },
  43298: (mm, Hm, Um) => {
    Um.d(Hm, {
      b: () => Dm
    });
    var dm = Um(2734),
      xm = Um(2727),
      Am = Um(2704);

    function Dm() {
      var mm, Hm;
      const Um = null === (mm = xm.c.get("shopInfo")) || void 0 === mm || null === (Hm = mm[dm.s]) || void 0 === Hm ? void 0 : Hm.items[dm.u];
      !Um || Um.hidden ? Am.gameBridge.send("sendChatMessage", {
        BB: "//export",
        channelName: null
      }) : Am.gameBridge.send("buyShopItem", {
        categoryKey: dm.s,
        itemKey: dm.u,
        userInput: ""
      })
    }
  },
  39801: (mm, Hm, Um) => {
    Um.d(Hm, {
      A: () => Jm,
      B: () => um,
      D: () => Tm,
      G: () => zm,
      J: () => em,
      d: () => Pm,
      e: () => jm,
      h: () => Bm,
      j: () => om,
      n: () => Xm,
      p: () => Km,
      r: () => nm,
      s: () => Cm,
      w: () => cm
    });
    var dm = Um(25);
    const xm = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Am = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      Dm = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      Bm = Am.filter((mm => "docsButton" !== mm)),
      Pm = Dm.filter((mm => "aiHelperButton" !== mm)),
      Lm = "codeEditorTutorials",
      Fm = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      hm = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let bm = null,
      am = null;
    const km = new Set,
      Rm = new Set;
    let lm = null;
    const Im = new Set,
      Nm = new Set;

    function sm() {
      Nm.forEach((mm => {
        mm()
      }))
    }

    function pm() {
      if (!bm) {
        const mm = dm.f.getItem(Lm);
        bm = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof mm && null !== mm ? mm : {}
        }
      }
      return bm
    }

    function Mm(mm) {
      const Hm = pm();
      Hm[mm] || (bm = {
        ...Hm,
        [mm]: !0
      }, dm.f.setItem(Lm, bm))
    }

    function Km(mm) {
      return "docsOverview" === mm ? Am : "aiHelperOverview" === mm ? Dm : am ? xm[am] : []
    }

    function Qm(mm) {
      return ("worldCodeButton" !== mm || !pm().worldCodeIntroShown) && !Im.has(mm)
    }

    function qm(mm) {
      var Hm;
      return (null === (Hm = lm) || void 0 === Hm ? void 0 : Hm.name) === mm ? lm.stepsDone : km
    }

    function cm(mm, Hm) {
      if (! function(mm) {
          return lm ? lm.name === mm : "welcome" === mm
        }(mm) || !Qm(Hm) || qm(mm).has(Hm)) return !1;
      if (lm) return !0;
      const Um = Fm[Hm];
      return Um ? !pm()[Um] || Rm.has(Hm) : !pm()[hm[mm]]
    }

    function Xm(mm) {
      var Hm;
      return null !== (Hm = Km(mm).find((Hm => cm(mm, Hm)))) && void 0 !== Hm ? Hm : null
    }

    function tm(mm) {
      var Hm;
      Mm(hm[mm]), (null === (Hm = lm) || void 0 === Hm ? void 0 : Hm.name) === mm && (lm = null)
    }

    function jm(mm) {
      const Hm = (lm ? [lm.name] : ["welcome", "docsOverview"]).find((Hm => Xm(Hm) === mm));
      if (!Hm) return;
      qm(Hm).add(mm);
      const Um = Fm[mm];
      Um && (Mm(Um), lm || Rm.add(mm)), null === Xm(Hm) && tm(Hm), sm()
    }

    function Zm(mm, Hm) {
      const Um = Km(mm),
        dm = qm(mm);
      for (let xm = Um.indexOf(Hm) - 1; xm >= 0; xm--)
        if (dm.has(Um[xm]) && Qm(Um[xm])) return Um[xm];
      return null
    }

    function Cm(mm, Hm) {
      return null !== Zm(mm, Hm)
    }

    function nm(mm, Hm) {
      const Um = Zm(mm, Hm);
      Um && (qm(mm).delete(Um), sm())
    }

    function om(mm) {
      tm(mm), "welcome" === mm && Km("welcome").forEach((mm => {
        const Hm = Fm[mm];
        Hm && Mm(Hm)
      })), sm()
    }

    function zm(mm) {
      lm = {
        name: mm,
        stepsDone: new Set
      }, sm()
    }

    function Jm() {
      (lm || 0 !== km.size || 0 !== Rm.size) && (lm = null, km.clear(), Rm.clear(), sm())
    }

    function um(mm, Hm) {
      const Um = Hm ? mm : am === mm ? null : am;
      Um !== am && (am = Um, sm())
    }

    function Tm(mm, Hm) {
      Im.has(mm) === Hm && (Hm ? Im.delete(mm) : Im.add(mm), sm())
    }

    function em(mm) {
      return Nm.add(mm), () => {
        Nm.delete(mm)
      }
    }
  },
  42467: (mm, Hm, Um) => {
    Um.d(Hm, {
      B: () => Im,
      E: () => Nm,
      H: () => Mm,
      c: () => xm,
      g: () => km,
      k: () => Dm,
      m: () => Rm,
      n: () => pm,
      q: () => bm,
      r: () => Km,
      u: () => Am,
      v: () => Fm,
      w: () => hm,
      y: () => sm
    });
    var dm = Um(2658);
    const xm = [{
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

    function Am(mm) {
      return (0, dm.n)(mm.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function Dm(mm, Hm) {
      const {
        numLines: Um,
        charsPerLine: dm
      } = xm[Hm];
      return qm(mm, Um, dm, !1)
    }
    const Bm = 7 / 8,
      Pm = .25,
      Lm = 8;

    function Fm(mm, Hm) {
      return {
        width: Math.min(mm, Lm) - 2 * Pm,
        height: Math.min(Hm, Lm) - 2 * Pm
      }
    }

    function hm(mm, Hm, Um) {
      const dm = Fm(mm, Hm),
        {
          numLines: Am,
          charsPerLine: Dm
        } = xm[Um];
      return {
        numLines: Math.max(1, Math.floor(Am / Bm * dm.height)),
        charsPerLine: Math.max(1, Math.floor(Dm * dm.width))
      }
    }

    function bm(mm, Hm, Um, dm) {
      const {
        numLines: xm,
        charsPerLine: Am
      } = hm(Um, dm, Hm);
      return qm(mm, xm, Am, !1)
    }
    const am = Math.max(...xm.map(((mm, Hm) => {
        const {
          numLines: Um,
          charsPerLine: dm
        } = hm(Lm, Lm, Hm);
        return Um * (3 * dm + 1)
      }))),
      km = (Math.max(17e3, am + 1e3), 32e3);

    function Rm(mm) {
      return mm.slice(0, km)
    }
    const lm = 512e3,
      Im = 64,
      Nm = lm;

    function sm(mm) {
      const Hm = Math.max(0, Nm - mm);
      return Math.min(lm, Hm)
    }

    function pm(mm, Hm) {
      return mm.slice(0, sm(Hm))
    }
    const Mm = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      hB: {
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

    function Km(mm, Hm) {
      const {
        numLines: Um,
        charsPerLine: dm
      } = Mm[Hm];
      return qm(mm, Um, dm, !1)
    }

    function Qm(mm, Hm) {
      var Um;
      return (null !== (Um = mm.codePointAt(Hm)) && void 0 !== Um ? Um : 0) > 65535
    }

    function qm(mm, Hm, Um, dm, xm) {
      (xm || dm) && (mm = mm.slice(0, null !== xm && void 0 !== xm ? xm : Hm * Um));
      const Am = mm.split("\n");
      if (Am.length > Hm && Am.splice(Hm, Am.length - Hm), !dm)
        for (let Dm = 0; Dm < Am.length; Dm++) {
          const mm = Am[Dm];
          if (mm.length > Um) {
            const dm = Um > 1 && Qm(mm, Um - 1) ? Um - 1 : Um;
            Am[Dm] = mm.substring(0, dm), Am.length < Hm && Am.splice(Dm + 1, 0, mm.substring(dm))
          }
        }
      return Am.join("\n")
    }
  },
  43365: (mm, Hm, Um) => {
    function dm(mm, Hm) {
      return null === mm || null === Hm ? mm === Hm : mm[0] === Hm[0] && mm[1] === Hm[1] && mm[2] === Hm[2]
    }

    function xm(mm) {
      return [mm[0] + .5, mm[1] + .5, mm[2] + .5]
    }
    Um.d(Hm, {
      c: () => xm,
      d: () => dm
    })
  },
  43302: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      g: () => Bm
    });
    const dm = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      xm = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      Am = {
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
      Dm = {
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
      Bm = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: dm.files,
          dependencies: dm.dependencies,
          bundledSource: dm.bundledSource,
          types: dm.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: xm.files,
          dependencies: xm.dependencies,
          bundledSource: xm.bundledSource,
          types: xm.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: Am.files,
          dependencies: Am.dependencies,
          bundledSource: Am.bundledSource,
          types: Am.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: Dm.files,
          dependencies: Dm.dependencies,
          bundledSource: Dm.bundledSource,
          types: Dm.types
        }
      };

    function Pm(mm) {
      const Hm = [],
        Um = new Set,
        dm = mm => {
          if (Um.has(mm)) return;
          const xm = Bm[mm];
          if (xm) {
            Um.add(mm);
            for (const mm of xm.dependencies) dm(mm);
            Hm.push(mm)
          }
        };
      for (const xm of mm) dm(xm);
      return Hm
    }
  },
  43312: (mm, Hm, Um) => {
    Um.d(Hm, {
      e: () => Pm,
      h: () => Bm,
      i: () => Dm,
      k: () => Am,
      o: () => Lm,
      s: () => Fm,
      t: () => km,
      x: () => am,
      z: () => bm
    });
    var dm = Um(793);
    const xm = ["quickjs", "ses"];

    function Am(mm) {
      return xm.includes(mm)
    }

    function Dm(mm) {
      return mm === dm.f || mm === dm.i
    }

    function Bm(mm, Hm) {
      return mm === dm.f && Hm === dm.i || mm === dm.i && Hm === dm.f
    }

    function Pm(mm) {
      const Hm = dm.i in mm,
        Um = dm.f in mm;
      return Hm && Um ? null : Hm ? dm.i : Um ? dm.f : null
    }

    function Lm(mm, Hm, Um) {
      const dm = `${Hm}/`;
      return mm.filter((mm => mm.startsWith(dm))).map((mm => [mm, `${Um}/${mm.slice(dm.length)}`]))
    }

    function Fm(mm, Hm) {
      let Um = 0;
      for (const [dm, xm] of Object.entries(mm)) dm !== Hm && (Um += xm.length);
      return Um
    }
    const hm = "@plugins/";

    function bm(mm) {
      return `${hm}${mm}`
    }

    function am(mm, Hm) {
      return `/node_modules/@plugins/${mm}/${Hm}`
    }

    function km(mm) {
      if (!mm.startsWith(hm)) return null;
      const Hm = mm.slice(hm.length);
      return function(mm) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(mm)
      }(Hm) ? Hm : null
    }
  },
  43321: (mm, Hm, Um) => {
    Um.d(Hm, {
      c: () => Bm,
      d: () => xm,
      h: () => Dm,
      j: () => Pm,
      k: () => Am
    });
    var dm = Um(4963);
    const xm = 5,
      Am = "[SCHEMATIC]",
      Dm = 1024e4;

    function Bm(mm) {
      return mm.endsWith(".bloxdschem") && (0, dm.q)(mm.slice(0, -11) + ".ts") && mm.length <= 64
    }

    function Pm(mm) {
      return Object.fromEntries(Object.keys(mm).map((mm => [mm, Am])))
    }
  },
  43131: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);