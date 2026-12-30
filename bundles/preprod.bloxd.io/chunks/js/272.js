export const id = 272;
export const ids = [272];
export const modules = {
  42701: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => dm
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(3944),
      gm = Qm(23),
      Ym = Qm(3284),
      cm = Qm(3364),
      Km = Qm(2759),
      ym = Qm(16),
      em = Qm(2653),
      Fm = Qm(42703),
      bm = Qm(3400),
      Vm = Qm(3947),
      Dm = Qm(3836),
      um = Qm(3782),
      Pm = Qm(3780),
      tm = Qm(3858),
      Jm = Qm(42708),
      Am = Qm(3256),
      Zm = Qm(2762),
      km = Qm(42728);
    const om = 15e3,
      Sm = 6e4;
    Qm(42732);
    var Tm = Qm(1375);

    function rm(mm) {
      for (let Qm = mm.length - 1; Qm >= 0; Qm--) {
        const am = "string" === typeof(xm = mm[Qm]) ? xm : "str" in xm && "string" === typeof xm.str ? xm.str : "";
        if ("" !== am.trim()) return am
      }
      var xm;
      return ""
    }

    function dm(mm) {
      let {
        messages: xm,
        reportedPlayers: Qm,
        linesLimited: Xm = !1
      } = mm;
      const Om = function(mm, xm) {
        const [Qm, Xm] = (0, am.useState)(null), [Om, nm] = (0, am.useState)(0);
        (0, am.useEffect)((() => {
          if (xm) return (0, km.m)((() => {
            Xm(performance.now())
          }))
        }), [xm]);
        const gm = performance.now(),
          Ym = null !== Qm && gm - Qm < Sm,
          cm = Math.min(Ym ? 6 : 3, mm.length);
        let Km = 0;
        for (; Km < cm && gm - mm[Km].receivedAt < om;) Km++;
        const ym = Km > 0 ? mm[Km - 1].receivedAt + om : 1 / 0,
          em = Math.min(ym, Ym ? Qm + Sm : 1 / 0);
        return (0, am.useEffect)((() => {
          if (!xm || em === 1 / 0) return;
          const mm = setTimeout((() => {
            nm((mm => mm + 1))
          }), Math.max(0, Math.ceil(em - performance.now())));
          return () => {
            clearTimeout(mm)
          }
        }), [xm, em, Om]), xm ? Km : void 0
      }(xm, Xm);
      return (0, Tm.jsx)(Tm.Fragment, {
        children: xm.map(((mm, xm) => (0, Tm.jsx)(sm, {
          message: mm,
          reportedPlayers: Qm,
          hidden: void 0 !== Om && xm >= Om
        }, mm.clientChatMsgId)))
      })
    }
    const sm = (0, am.memo)((function(mm) {
      var xm;
      let {
        message: Qm,
        reportedPlayers: Xm,
        hidden: km
      } = mm;
      const om = (0, am.useRef)(null),
        [Sm] = (0, am.useState)(Am.p),
        dm = (0, am.useRef)(!1);
      dm.current ||= km;
      const {
        author: sm
      } = Qm, Gm = null === sm || void 0 === sm ? void 0 : sm.id, fm = null !== (xm = null === sm || void 0 === sm ? void 0 : sm.name) && void 0 !== xm ? xm : void 0, hm = (0, Km.e)(fm), Um = null !== sm && void 0 !== sm && sm.profileEffect ? bm.c[sm.profileEffect] : void 0, Nm = null !== sm && !sm.local, {
        worldCodeLineId: wm
      } = Qm, Im = (0, Zm.h)("hiddenPlayerNames", (mm => (0, Vm.l)(Nm, fm, mm))), Em = null === Qm.serverChatMsgId || null === sm ? null : {
        text: rm(Qm.content),
        hiddenFromReplay: Qm.hiddenFromReplay,
        serverChatMsgId: Qm.serverChatMsgId,
        authorId: sm.id
      }, Bm = (0, cm.h)(Nm && null !== fm && void 0 !== fm ? fm : null), pm = (0, Pm.j)(om);
      (0, am.useEffect)((() => () => {
        Pm.c.closeIfOwner(om)
      }), []);
      const lm = null !== sm && null !== wm,
        Mm = [];
      Nm && null !== Em && !Xm.includes(Gm) && Mm.push({
        icon: "flag",
        text: lm ? "general:reportPlayer" : "general:report",
        onClick: () => {
          gm.k.LK("OpenReportMenu", {
            playerEId: Gm,
            playerName: fm,
            DK: Em,
            serverChatMsgId: Em.serverChatMsgId
          })
        }
      }), null !== wm && Mm.push({
        icon: "flag",
        text: lm ? "general:reportGameMessage" : "general:report",
        onClick: () => {
          gm.k.LK("OpenReportMenu", {
            playerEId: null,
            playerName: void 0,
            DK: {
              text: (0, nm.d)(Qm.content),
              hiddenFromReplay: Qm.hiddenFromReplay
            },
            serverChatMsgId: wm
          })
        }
      });
      const im = Nm && void 0 !== fm ? (0, tm.e)(Bm, fm, Em) : [];
      return (0, Tm.jsxs)("div", {
        ref: om,
        className: Om()("MessageWrapper", {
          ChatMsgSelectWrapper: Gm,
          Still: Sm || dm.current,
          HiddenLine: km
        }),
        "data-replay-hidden": Qm.hiddenFromReplay ? "" : void 0,
        onContextMenu: Im ? mm => {
          (0, Dm.d)(om, mm, {
            ...(0, Vm.i)(Gm, fm),
            showLocation: !1,
            status: null,
            extraActions: Mm,
            moderationActions: (0, Jm.e)(fm),
            friendRequestSource: "chat"
          }, ym.e.get("isTouchScreen"))
        } : void 0,
        onPointerDown: Im ? mm => {
          (0, um.d)(mm, (() => (0, Vm.i)(Gm, fm).playerSocialPreview))
        } : void 0,
        children: [Um && (0, Tm.jsx)(Um, {
          className: "ChatMessageBackground",
          simple: !0,
          row: !0
        }), (Nm || null !== wm) && !pm && (0, Tm.jsx)(Fm.b, {
          className: "ChatFloatingActions",
          triggerElementRef: om,
          options: [...Mm.map((mm => {
            let {
              icon: xm,
              text: Qm,
              onClick: am
            } = mm;
            return {
              icon: xm,
              text: Qm,
              onPointerDown: am
            }
          })), ...im, {
            icon: "user-plus",
            text: "socialBar:sendFriendRequest",
            onPointerDown: mm => {
              (0, Ym.i)(fm, "chat")
            },
            analyticsClick: {
              id: "social.add_friend",
              value: "chat"
            },
            show: Im && "blocked" !== Bm
          }]
        }), (0, Tm.jsx)(em.b, {
          text: Qm.content,
          friendBadgeFor: hm ? fm : void 0
        }, Qm.clientChatMsgId)]
      }, Qm.clientChatMsgId)
    }))
  },
  42896: (mm, xm, Qm) => {
    Qm.r(xm), Qm.d(xm, {
      CodeEditor: () => gX
    });
    var am = Qm(54),
      Xm = Qm(5129),
      Om = Qm(23),
      nm = Qm(1920),
      gm = Qm(2695),
      Ym = Qm(42900),
      cm = Qm(42925),
      Km = Qm(2762),
      ym = Qm(4226),
      em = Qm(1397),
      Fm = Qm(1523),
      bm = Qm(7663),
      Vm = Qm(5067),
      Dm = Qm(1934),
      um = Qm(89),
      Pm = Qm(2662),
      tm = Qm(1949),
      Jm = Qm(1349),
      Am = Qm.n(Jm),
      Zm = Qm(1469),
      km = Qm(715),
      om = Qm(729),
      Sm = Qm(5061),
      Tm = Qm(42942),
      rm = Qm(127),
      dm = Qm(42073),
      sm = Qm(135),
      Gm = Qm(1835),
      fm = Qm(1807),
      hm = Qm(1805),
      Um = Qm(3758),
      Nm = Qm(1375);

    function wm(mm) {
      let {
        peers: xm
      } = mm;
      const [Qm, Xm] = (0, am.useState)(null), Om = (0, Km.k)("players"), nm = (0, am.useRef)(xm);
      xm.length > 0 && (nm.current = xm);
      const gm = nm.current;
      return 0 === gm.length ? null : (0, Nm.jsx)("div", {
        className: "CodeEditorPresence",
        children: gm.map((mm => {
          var xm, am;
          const nm = null !== (xm = null === (am = Om.byId[mm.playerId]) || void 0 === am ? void 0 : am.cosmetics) && void 0 !== xm ? xm : {};
          return (0, Nm.jsxs)("div", {
            className: Am()("PresenceIcon", {
              Viewer: !mm.isEditor
            }),
            style: {
              backgroundColor: mm.colour
            },
            onMouseEnter: () => {
              Xm(mm.playerId)
            },
            onMouseLeave: () => {
              Xm(null)
            },
            children: [(0, Nm.jsx)(Um.d, {
              cosmetics: nm
            }), Qm === mm.playerId && (0, Nm.jsx)("div", {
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
    var Im = Qm(1108),
      Em = Qm(42927),
      Bm = Qm(42703),
      pm = Qm(42948);

    function lm(mm) {
      const xm = mm.split("/"),
        Qm = [];
      for (let am = 1; am < xm.length; am++) Qm.push(xm.slice(0, am).join("/"));
      return Qm
    }

    function Mm(mm) {
      return mm.slice(mm.lastIndexOf("/") + 1)
    }
    var im = Qm(42933);
    const Wm = (0, am.memo)((function(mm) {
      var xm;
      let {
        files: Qm,
        activePath: Xm,
        canEdit: Om,
        directoryLinked: nm,
        pluginNames: gm,
        activePluginName: Ym,
        activePluginFile: cm,
        onSelect: Km,
        onSelectPlugin: ym,
        onCreate: em,
        onRename: Fm,
        onRenameFolder: bm,
        onDelete: Vm,
        onToggleDirectorySync: um,
        schematics: Pm,
        onManageSchematic: tm
      } = mm;
      const {
        t: Jm
      } = (0, Zm.A)(), Am = null !== (xm = (0, Tm.d)(Qm)) && void 0 !== xm ? xm : om.e, km = Object.keys(Qm), [rm, sm] = (0, am.useState)((() => new Set)), fm = function(mm, xm, Qm) {
        const am = {
          folders: new Map,
          files: []
        };
        for (const nm of mm) {
          if (nm === xm) continue;
          let mm = am;
          for (const xm of lm(nm)) {
            let Qm = mm.folders.get(xm);
            Qm || (Qm = {
              folders: new Map,
              files: []
            }, mm.folders.set(xm, Qm)), mm = Qm
          }
          mm.files.push(nm)
        }
        const Xm = [];
        mm.includes(xm) && Xm.push({
          kind: "file",
          path: xm,
          name: Mm(xm),
          depth: 0
        });
        const Om = (mm, xm) => {
          const am = [...mm.folders.entries()].sort(((mm, xm) => {
            let [Qm] = mm, [am] = xm;
            return Qm.localeCompare(am)
          }));
          for (const [nm, gm] of am) {
            const mm = Qm.has(nm);
            Xm.push({
              kind: "folder",
              path: nm,
              name: Mm(nm),
              depth: xm,
              collapsed: mm
            }), mm || Om(gm, xm + 1)
          }
          mm.files.sort(((mm, xm) => mm.localeCompare(xm)));
          for (const Qm of mm.files) Xm.push({
            kind: "file",
            path: Qm,
            name: Mm(Qm),
            depth: xm
          })
        };
        return Om(am, 0), Xm
      }(km, Am, rm);
      (0, am.useEffect)((() => {
        sm((mm => {
          const xm = new Set(mm);
          let Qm = !1;
          for (const am of lm(Xm)) Qm = xm.delete(am) || Qm;
          return Qm ? xm : mm
        }))
      }), [Xm]);
      const Um = km.length >= dm.H,
        wm = (mm, xm) => {
          if (mm.length > Sm.y) return `Path must be at most ${Sm.y} characters`;
          if (!(0, Sm.u)(mm)) return "Use a relative .js, .ts, or .d.ts path, e.g. lib/util.js";
          if ("index.d.ts" === mm) return "index.d.ts cannot be the world-code entry";
          const am = !!xm && (0, Tm.h)(xm, mm);
          if (xm && (0, Tm.l)(xm) && !am) return `Cannot rename ${xm} (only swapping ${om.e} and ${om.g} is allowed)`;
          if (mm in Qm) return "A file with that path already exists";
          if ((0, Tm.l)(mm) && !am) {
            if ((mm === om.e ? om.g : om.e) in Qm) return `World code cannot have both ${om.e} and ${om.g}`
          }
          return null
        },
        Im = mm => {
          hm.NotificationProvider.showInputPopup({
            title: "codeEditor:newFile",
            subtitle: "codeEditor:newFilePathHint",
            placeholderText: "lib/util.js",
            initialValue: void 0 === mm ? void 0 : `${mm}/`,
            submitText: "general:create",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${im.b}`,
            validate: mm => wm(mm)
          }).getResult().then((mm => {
            "notificationTornDown" !== mm && null !== mm && "submit" === mm.type && em(mm.value)
          }))
        },
        Bm = mm => {
          hm.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFile",
            subtitle: "codeEditor:newFilePathHint",
            initialValue: mm,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${im.b}`,
            validate: xm => xm === mm ? "That is already the file's path" : wm(xm, mm)
          }).getResult().then((xm => {
            "notificationTornDown" !== xm && null !== xm && "submit" === xm.type && Fm(mm, xm.value)
          }))
        },
        Wm = mm => {
          const xm = mm => mm.replace(/\/+$/, "");
          hm.NotificationProvider.showInputPopup({
            title: "codeEditor:renameFolder",
            subtitle: "codeEditor:renameFolderHint",
            initialValue: mm,
            submitText: "codeEditor:rename",
            secondaryButtonText: "general:cancel",
            middleScreenPopupContainerClassName: `FileTreePathPopup ${im.b}`,
            validate: Qm => {
              const am = xm(Qm);
              if (am === mm) return "That is already the folder's path";
              for (const [xm, Xm] of(0, Tm.p)(km, mm, am)) {
                const mm = wm(Xm, xm);
                if (null !== mm) return mm
              }
              return null
            }
          }).getResult().then((Qm => {
            "notificationTornDown" !== Qm && null !== Qm && "submit" === Qm.type && bm(mm, xm(Qm.value))
          }))
        },
        jm = mm => {
          hm.NotificationProvider.showPromptPopup({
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
            middleScreenPopupContainerClassName: im.b
          }).getResult().then((xm => {
            !0 === xm && Vm(mm)
          }))
        };
      return (0, Nm.jsxs)("div", {
        className: "CodeEditorFileTree",
        children: [(0, Nm.jsxs)("div", {
          className: "FileTreeHeader",
          children: [(0, Nm.jsx)("span", {
            children: "Files"
          }), Om && !Um && (0, Nm.jsx)(Dm.t, {
            className: "FileTreeHeaderButton",
            onClick: () => {
              Im()
            },
            children: (0, Nm.jsx)(Gm.d, {
              name: "plus"
            })
          })]
        }), (0, Nm.jsxs)("div", {
          className: "FileTreeList",
          children: [fm.map((mm => {
            const xm = mm.path;
            if ("folder" === mm.kind) return (0, Nm.jsx)(zm, {
              path: xm,
              name: mm.name,
              depth: mm.depth,
              collapsed: mm.collapsed,
              onToggle: () => {
                var mm;
                mm = xm, sm((xm => {
                  const Qm = new Set(xm);
                  return Qm.delete(mm) || Qm.add(mm), Qm
                }))
              },
              canCreate: Om && !Um,
              canRename: Om,
              onCreate: Im,
              onRename: Wm
            }, `folder:${xm}`);
            const am = (0, Tm.l)(xm),
              nm = om.e in Qm && om.g in Qm,
              gm = !am || nm,
              cm = null === Ym && xm === Xm;
            return (0, Nm.jsx)(Cm, {
              path: xm,
              label: mm.name,
              depth: mm.depth,
              isActive: cm,
              canRename: Om,
              onSelect: Km,
              onRename: Bm,
              onDelete: jm,
              canDelete: gm && Om
            }, xm)
          })), (0, Nm.jsxs)("div", {
            className: "FileTreeHeader Secondary",
            children: [(0, Nm.jsxs)("span", {
              children: ["Schematics (", Object.keys(Pm).length, "/", pm.i, ")"]
            }), Om && (0, Nm.jsx)(Dm.t, {
              className: "FileTreeHeaderButton",
              disabled: Object.keys(Pm).length >= pm.i,
              onClick: () => {
                tm("")
              },
              children: (0, Nm.jsx)(Gm.d, {
                name: "plus"
              })
            })]
          }), Object.keys(Pm).sort().map((mm => (0, Nm.jsx)(Cm, {
            path: mm,
            isActive: !1,
            canRename: !1,
            canDelete: !1,
            onSelect: tm
          }, mm))), gm.length > 0 && (0, Nm.jsxs)(Nm.Fragment, {
            children: [(0, Nm.jsx)("div", {
              className: "FileTreeHeader Secondary",
              children: (0, Nm.jsx)("span", {
                children: "Plugins"
              })
            }), gm.map((mm => {
              var xm;
              const Qm = Em.e[mm],
                am = Object.keys(null !== (xm = null === Qm || void 0 === Qm ? void 0 : Qm.files) && void 0 !== xm ? xm : {
                  "index.ts": ""
                }).sort(((mm, xm) => "index.ts" === mm ? -1 : "index.ts" === xm ? 1 : mm.localeCompare(xm)));
              return (0, Nm.jsxs)("div", {
                children: [(0, Nm.jsx)("div", {
                  className: "FileTreePluginName",
                  children: (0, Tm.u)(mm)
                }), am.map((xm => (0, Nm.jsx)(Cm, {
                  path: xm,
                  nested: !0,
                  isActive: Ym === mm && cm === xm,
                  canRename: !1,
                  onSelect: () => {
                    ym(mm, xm)
                  },
                  canDelete: !1
                }, xm)))]
              }, mm)
            }))]
          })]
        }), (0, Nm.jsx)("div", {
          className: "FileTreeFooter",
          children: (0, Nm.jsx)(Dm.f, {
            className: "FileTreeFooterButton",
            onClick: um,
            children: Jm(nm ? "codeEditor:directorySyncUnlink" : "codeEditor:directorySyncLink")
          })
        })]
      })
    }));

    function jm(mm) {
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

    function qm(mm) {
      let {
        depth: xm
      } = mm;
      return (0, Nm.jsx)(Nm.Fragment, {
        children: Array.from({
          length: xm
        }, ((mm, xm) => (0, Nm.jsx)("span", {
          className: "FileTreeIndentGuide",
          style: {
            "--guide-level": xm
          }
        }, xm)))
      })
    }

    function zm(mm) {
      let {
        path: xm,
        name: Qm,
        depth: am,
        collapsed: Xm,
        onToggle: Om,
        canCreate: nm,
        canRename: gm,
        onCreate: Ym,
        onRename: cm
      } = mm;
      const Km = [];
      nm && Km.push({
        icon: "plus",
        text: "codeEditor:newFile",
        onPointerDown: () => {
          Ym(xm)
        }
      }), gm && Km.push({
        icon: "pen",
        text: "codeEditor:renameFolder",
        onPointerDown: () => {
          cm(xm)
        }
      });
      const ym = jm(am);
      return (0, Nm.jsxs)("div", {
        className: Am()("FileTreeItem FileTreeFolder", ym.className),
        style: ym.style,
        children: [(0, Nm.jsx)(qm, {
          depth: am
        }), (0, Nm.jsxs)("button", {
          type: "button",
          className: "FileTreeItemName",
          "aria-expanded": !Xm,
          onClick: Om,
          children: [(0, Nm.jsx)(Gm.d, {
            className: "FileTreeFolderCaret",
            name: Xm ? "caret-right" : "caret-down"
          }), (0, Nm.jsx)(Gm.d, {
            className: "FileTreeFolderIcon",
            name: Xm ? "folder" : "folder-open"
          }), Qm]
        }), (0, Nm.jsx)(Lm, {
          path: xm,
          actions: Km
        })]
      })
    }

    function Lm(mm) {
      let {
        path: xm,
        actions: Qm
      } = mm;
      const Xm = (0, am.useRef)(null);
      return 0 === Qm.length ? null : (0, Nm.jsxs)("div", {
        ref: Xm,
        className: "FileTreeItemActions",
        children: [(0, Nm.jsx)("button", {
          type: "button",
          className: "FileTreeActionMenuButton",
          "aria-label": `Actions for ${xm}`,
          children: (0, Nm.jsx)(Gm.d, {
            name: "ellipsis"
          })
        }), (0, Nm.jsx)(Bm.b, {
          triggerElementRef: Xm,
          options: Qm
        })]
      })
    }

    function Cm(mm) {
      let {
        path: xm,
        label: Qm = xm,
        depth: am = 0,
        isActive: Xm,
        canRename: Om,
        onSelect: nm,
        onRename: gm,
        onDelete: Ym,
        canDelete: cm,
        nested: Km
      } = mm;
      const ym = [];
      Om && gm && ym.push({
        icon: "pen",
        text: "codeEditor:rename",
        onPointerDown: () => {
          gm(xm)
        }
      }), cm && Ym && ym.push({
        icon: "xmark",
        text: "general:delete",
        onPointerDown: () => {
          Ym(xm)
        }
      });
      const em = jm(am);
      return (0, Nm.jsxs)("div", {
        className: Am()("FileTreeItem", em.className, {
          Active: Xm,
          Nested: Km
        }),
        style: em.style,
        children: [(0, Nm.jsx)(qm, {
          depth: am
        }), (0, Nm.jsx)("button", {
          type: "button",
          className: "FileTreeItemName",
          title: Qm === xm ? void 0 : xm,
          onClick: () => {
            nm(xm)
          },
          children: Qm
        }), (0, Nm.jsx)(Lm, {
          path: xm,
          actions: ym
        })]
      })
    }
    async function Rm(mm) {
      const xm = (0, Tm.d)(mm);
      if (!xm || "" === mm[xm].trim()) return [];
      const {
        collectImportedWorldCodePluginNames: am
      } = await Promise.all([Qm.e(369), Qm.e(370)]).then((() => Qm(55477)));
      return (0, Em.b)(am(mm))
    }
    var Hm = Qm(42955),
      mx = Qm(447),
      xx = Qm(1577);

    function Qx(mm, xm) {
      const Qm = Object.keys(mm),
        am = Object.keys(xm);
      if (Qm.length !== am.length) return !1;
      for (const Xm of Qm)
        if (!(Xm in xm) || mm[Xm] !== xm[Xm]) return !1;
      return !0
    }

    function ax(mm, xm) {
      const Qm = [],
        am = [],
        Xm = [];
      for (const Om of Object.keys(xm)) Om in mm ? mm[Om] !== xm[Om] && Xm.push(Om) : Qm.push(Om);
      for (const Om of Object.keys(mm)) Om in xm || am.push(Om);
      return Qm.sort(), am.sort(), Xm.sort(), {
        creates: Qm,
        deletes: am,
        updates: Xm
      }
    }

    function Xx(mm, xm) {
      var Qm;
      const am = {
          ...mm
        },
        Xm = (0, Tm.d)(xm),
        Om = (0, Tm.d)(am);
      if (om.e in am && om.g in am) {
        const mm = null !== Xm && void 0 !== Xm ? Xm : om.g,
          Qm = mm === om.e ? om.g : om.e;
        var nm;
        if (!(mm in am)) am[mm] = null !== (nm = xm[mm]) && void 0 !== nm ? nm : "";
        return delete am[Qm], am
      }
      var gm;
      return Xm && !(Xm in am) ? (Om || (am[Xm] = null !== (gm = xm[Xm]) && void 0 !== gm ? gm : ""), am) : (Om || Xm || (am[om.e] = null !== (Qm = am[om.e]) && void 0 !== Qm ? Qm : "", delete am[om.g]), am)
    }

    function Ox(mm, xm) {
      const Qm = (0, Tm.d)(xm),
        am = om.e in xm && om.g in xm;
      return mm.filter((mm => !(0, Tm.l)(mm) || (!!am || Qm !== mm)))
    }
    async function nx(mm, xm, am) {
      const Xm = mm.getLobbyFiles(),
        Om = (0, dm.p)(am, (0, Tm.q)(Xm, xm)),
        nm = await mm.ensureJoined(xm),
        Ym = (0, Sm.z)(nm.docKey);
      if (nm.doc === Om) return;
      for (let Qm = 0; Qm < 100; Qm++) {
        const Qm = mm.getCollabSnapshot();
        if (Qm && (0, Sm.z)(Qm.docKey) === Ym && mm.getActivePath() === xm) {
          if (mm.replaceActiveDoc(Ym, Om)) return;
          await (0, mx.J)(40)
        } else await (0, mx.J)(40)
      }
      const {
        ChangeSet: cm
      } = await Qm.e(366).then((() => Qm(55085))), Km = mm.getCollabSnapshot(), Fm = Km && (0, Sm.z)(Km.docKey) === Ym ? Km : nm;
      await async function(mm, xm, Qm, am) {
        const Xm = mm.of({
            from: 0,
            to: Qm.length,
            insert: am
          }, Qm.length),
          Om = JSON.stringify([{
            clientID: xm.clientID,
            changes: Xm.toJSON()
          }]),
          nm = (0, Sm.z)(xm.docKey);
        Om.length <= Sm.i ? gm.gameBridge.send("sendCodeCollab", {
          tn: Sm.c.Push,
          Jn: nm,
          Zn: xm.version,
          Tn: Om
        }) : await (0, em.postJsonWithMetricsCookiesAndJsonResponse)(`${xm.httpConfig.gsUrl}/code/collab-push`, ym.m["collab-push"].toBuffer({
          gameNameWithVariation: xm.httpConfig.gameNameWithVariation,
          lobbyName: xm.httpConfig.lobbyName,
          docKey: nm,
          version: xm.version,
          updates: Om
        }), {
          retries: 0
        })
      }(cm, Fm, Fm.doc, Om)
    }
    class gx {
      constructor(mm) {
        this.handle = null, this.lastSynced = {}, this.lastLobbySeen = null, this.pendingDocText = new Map, this.flushingDocText = !1, this.recheckingDisk = !1, this.stopWatch = null, this.lobbyPollTimer = null, this.running = !1, this.applying = !1, this.reconcileSettled = !1, this.reconcileInFlight = !1, this.linked = !1, this.scaffoldedPluginNamesKey = null, this.scaffoldingLocalTypes = Promise.resolve(), this.bridge = void 0, this.bridge = mm
      }
      async writeLobbyFiles(mm) {
        const xm = {
            ...this.bridge.getLobbyFiles()
          },
          Qm = {
            ...xm
          };
        for (const {
            path: Om,
            text: nm
          }
          of mm) Qm[Om] = nm;
        if (!mm.every((mm => {
            let {
              path: xm,
              text: am
            } = mm;
            return (0, dm.p)(am, (0, Tm.q)(Qm, xm)) === am
          }))) return !1;
        const am = [];
        try {
          for (const {
              path: xm,
              text: Qm
            }
            of mm) am.push(xm), xm in this.bridge.getLobbyFiles() || (this.bridge.createFile(xm, {
            focus: !1
          }), await this.bridge.waitForLobbyPath(xm, !0)), await nx(this.bridge, xm, Qm)
        } catch (Xm) {
          for (const mm of am) mm in xm ? await nx(this.bridge, mm, xm[mm]).catch((xm => {
            console.error("World Code AI: couldn't put back", mm, xm)
          })) : this.bridge.deleteFile(mm);
          throw Xm
        }
        return !0
      }
      isLinked() {
        return this.linked
      }
      async linkFolder() {
        if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), !1;
        const mm = await (0, Hm.r)(this.bridge.getStorageKey());
        return !!mm && (this.handle = mm, this.linked = !0, this.reconcileSettled = !1, await this.scaffoldLocalTypes(mm), !0)
      }
      async unlinkFolder() {
        const mm = this.bridge.getStorageKey();
        this.pendingDocText.clear(), this.stopContinuousSync(), this.handle = null, this.linked = !1, this.reconcileSettled = !1, this.lastSynced = {}, this.lastLobbySeen = null, this.scaffoldedPluginNamesKey = null, await (0, Hm.d)(mm), this.bridge.onUnlinked()
      }
      async tryRestoreHandle() {
        const mm = this.bridge.getStorageKey(),
          xm = await (0, Hm.q)(mm);
        return !!xm && (!!await (0, Hm.i)(xm, "readwrite") && (this.handle = xm, this.linked = !0, await (0, Hm.x)(mm, xm), await this.scaffoldLocalTypes(xm), !0))
      }
      scaffoldLocalTypes(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.bridge.getLobbyFiles();
        return this.scaffoldingLocalTypes = this.scaffoldingLocalTypes.then((async () => {
          try {
            const am = (await Rm(xm)).map((mm => Em.e[mm])),
              Xm = am.map((mm => {
                var xm;
                return `${mm.name}:${Object.keys(null!==(xm=null===mm||void 0===mm?void 0:mm.files)&&void 0!==xm?xm:{}).sort().join(",")}`
              })).join("\0");
            if (this.scaffoldedPluginNamesKey === Xm) return;
            const {
              ensureLocalBloxdTypes: Om
            } = await Promise.all([Qm.e(121), Qm.e(367), Qm.e(374)]).then((() => Qm(55482)));
            await Om(mm, am), this.scaffoldedPluginNamesKey = Xm
          } catch (am) {
            console.error("[WorldCodeDirectorySync] Failed to scaffold local @bloxd types", am)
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
      async onDocTextChanged(mm, xm) {
        if (!this.handle) return;
        const Qm = [this.scaffoldLocalTypes(this.handle, {
          ...this.bridge.getLobbyFiles(),
          [mm]: xm
        })];
        this.running && (this.pendingDocText.set(mm, xm), Qm.push(this.flushDocTextToDisk())), await Promise.all(Qm)
      }
      async flushDocTextToDisk() {
        if (this.flushingDocText || this.applying || !this.handle || 0 === this.pendingDocText.size) return;
        const mm = this.handle;
        this.flushingDocText = !0, this.applying = !0;
        try {
          for (; this.pendingDocText.size > 0;) {
            const xm = [...this.pendingDocText];
            this.pendingDocText.clear();
            for (const [Qm, am] of xm) this.lastSynced[Qm] !== am && (await (0, Hm.G)(mm, Qm, am), this.lastSynced = {
              ...this.lastSynced,
              [Qm]: am
            })
          }
        } catch (xm) {
          console.error("[WorldCodeDirectorySync] Failed to write remote doc to disk", xm), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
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
            await this.onDiskFilesChanged(await (0, Hm.s)(this.handle))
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
            if (!await (0, Hm.i)(this.handle, "readwrite")) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncPermissionDenied"), "warning"), void(this.reconcileSettled = !0);
            await this.bridge.pullLobbyFiles();
            const xm = this.bridge.getLobbyFiles(),
              Qm = await (0, Hm.s)(this.handle);
            for (const mm of Object.keys(xm).filter(pm.e)) {
              if (Qm[mm] === Hm.l) return void this.bridge.setMessage(`Move ${mm} outside the linked folder before syncing its placeholder.`, "warning");
              Qm[mm] = pm.r
            }
            if (Qx(Qm, xm)) {
              for (const mm of Object.keys(xm).filter(pm.e)) await (0, Hm.G)(this.handle, mm, pm.r);
              return this.lastSynced = {
                ...Qm
              }, void this.beginWatch()
            }
            const am = await this.promptReconcile(function(mm) {
              return null !== (0, Tm.d)(mm)
            }(Qm));
            if ("unlink" === am) return void await this.unlinkFolder();
            if ("dismissed" === am) return void(this.reconcileSettled = !0);
            this.applying = !0;
            try {
              if ("local" === am) {
                if (!this.bridge.canEditCode()) return this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncNeedEdit"), "warning"), void(this.reconcileSettled = !0);
                await this.applyLocalTreeToLobby(Qm);
                for (const mm of Object.keys(xm).filter(pm.e)) await (0, Hm.G)(this.handle, mm, pm.r);
                this.lastSynced = {
                  ...await (0, Hm.s)(this.handle)
                }
              } else await (0, Hm.K)(this.handle, xm), this.lastSynced = {
                ...xm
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
        return await new Promise((xm => {
          const Qm = [{
              choice: "local",
              Button: Dm.f,
              labelKey: "directorySyncUseLocal",
              descriptionKey: "directorySyncUseLocalDescription"
            }, {
              choice: "live",
              Button: Dm.f,
              labelKey: "directorySyncUseLive",
              descriptionKey: "directorySyncUseLiveDescription"
            }, {
              choice: "unlink",
              Button: Dm.f,
              labelKey: "directorySyncUseUnlink",
              descriptionKey: "directorySyncUseUnlinkDescription"
            }],
            am = (0, Nm.jsxs)("div", {
              className: "CodeEditorDirectorySyncPrompt",
              children: [(0, Nm.jsx)(xx.c, {
                children: this.bridge.t("codeEditor:directorySyncDifferTitle")
              }), (0, Nm.jsx)("div", {
                className: "CodeEditorDirectorySyncPromptBody",
                children: mm ? this.bridge.t("codeEditor:directorySyncDifferBody") : this.bridge.t("codeEditor:directorySyncLocalInvalidEntry")
              }), (0, Nm.jsx)("div", {
                className: "CodeEditorDirectorySyncOptions",
                children: Qm.filter((xm => "local" !== xm.choice || mm)).map((mm => {
                  let {
                    choice: Qm,
                    Button: am,
                    labelKey: Om,
                    descriptionKey: nm
                  } = mm;
                  return (0, Nm.jsxs)("div", {
                    className: "CodeEditorDirectorySyncOption",
                    children: [(0, Nm.jsx)(am, {
                      className: "CodeEditorButton",
                      onClick: () => {
                        (mm => {
                          Xm.tearDownNotification(), xm(mm)
                        })(Qm)
                      },
                      children: this.bridge.t(`codeEditor:${Om}`)
                    }), (0, Nm.jsx)("div", {
                      className: "CodeEditorDirectorySyncOptionDescription",
                      children: this.bridge.t(`codeEditor:${nm}`)
                    })]
                  }, Qm)
                }))
              })]
            }),
            Xm = hm.NotificationProvider.showCustomPopup({
              body: am,
              disableExitButton: !0,
              disablePressBackgroundToClose: !0,
              unlockPointerKey: "worldCodeDirectorySync",
              middleScreenPopupContainerClassName: im.b
            });
          Xm.getResult().then((mm => {
            "notificationTornDown" === mm && xm("dismissed")
          }))
        }))
      }
      beginWatch() {
        this.handle && (this.stopContinuousSync(), this.reconcileSettled = !0, this.running = !0, this.stopWatch = (0, Hm.y)(this.handle, (mm => {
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
        const xm = this.bridge.getLobbyFiles();
        let Qm = Xx(mm, this.lastSynced);
        for (const Om in xm)
          if ((0, pm.e)(Om) && Qm[Om] === Hm.l) return void this.bridge.setMessage("Move binary schematic files outside the linked folder. Add them through the Code Editor.", "warning");
        const am = Object.keys(Qm).filter((mm => (0, pm.e)(mm) && !(mm in xm)));
        am.length > 0 && this.bridge.setMessage("Add or rename schematics in the Code Editor. Unknown local schematic files are not uploaded.", "warning");
        for (const Om of Object.keys(xm).filter(pm.e))(Om in Qm || am.length > 0 || !(Om in this.lastSynced)) && (Qm[Om] = pm.r);
        if (!Qx(Qm, mm)) {
          this.applying = !0;
          try {
            await this.persistEntryRepair(mm, Qm), Qm = Xx(await (0, Hm.s)(this.handle), this.lastSynced)
          } finally {
            this.applying = !1
          }
        }
        if (!Qx(Qm, this.lastSynced)) {
          this.applying = !0;
          try {
            const mm = ax(this.lastSynced, Qm);
            if (await this.pushDiskDeltaToLobby(Qm, xm), null !== this.lastLobbySeen)
              for (const Qm of [...mm.creates, ...mm.updates, ...mm.deletes])(0, pm.e)(Qm) || (Qm in xm ? this.lastLobbySeen[Qm] = xm[Qm] : delete this.lastLobbySeen[Qm]);
            this.lastSynced = {
              ...Qm
            }
          } catch (Xm) {
            console.error("[WorldCodeDirectorySync] Disk\u2192lobby sync failed", Xm), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async persistEntryRepair(mm, xm) {
        if (this.handle) {
          for (const Qm of Object.keys(mm)) Qm in xm || await (0, Hm.u)(this.handle, Qm);
          for (const [Qm, am] of Object.entries(xm)) mm[Qm] !== am && await (0, Hm.G)(this.handle, Qm, am)
        }
      }
      async applyRemoteTreeToDisk(mm) {
        if (!this.handle) return;
        const xm = this.lastLobbySeen;
        if (null === xm) return void(this.lastLobbySeen = {
          ...mm
        });
        const Qm = Object.keys(mm).filter((Qm => xm[Qm] !== mm[Qm])),
          am = Object.keys(xm).filter((xm => !(xm in mm)));
        if (0 !== Qm.length || 0 !== am.length) {
          this.applying = !0;
          try {
            for (const xm of [...am, ...Qm]) try {
              if (xm in mm) await (0, Hm.G)(this.handle, xm, mm[xm]), this.lastSynced = {
                ...this.lastSynced,
                [xm]: mm[xm]
              }, this.lastLobbySeen = {
                ...this.lastLobbySeen,
                [xm]: mm[xm]
              };
              else {
                await (0, Hm.u)(this.handle, xm);
                const mm = {
                  ...this.lastSynced
                };
                delete mm[xm], this.lastSynced = mm;
                const Qm = {
                  ...this.lastLobbySeen
                };
                delete Qm[xm], this.lastLobbySeen = Qm
              }
            } catch (Xm) {
              console.error("[WorldCodeDirectorySync] Lobby\u2192disk sync failed", Xm), this.bridge.setMessage(this.bridge.t("codeEditor:directorySyncError"), "warning")
            }
          } finally {
            this.applying = !1, this.settleAfterApplying()
          }
        }
      }
      async renameLobbyEntryIfSwitched(mm, xm) {
        const Qm = function(mm, xm) {
          const Qm = (0, Tm.d)(mm),
            am = (0, Tm.d)(xm);
          return Qm && am && Qm !== am ? {
            from: Qm,
            to: am
          } : null
        }(mm, xm);
        return !!Qm && (this.bridge.renameFile(Qm.from, Qm.to), await this.bridge.waitForLobbyPath(Qm.to, !0), !0)
      }
      async applyLocalTreeToLobby(mm) {
        var xm;
        const Qm = this.bridge.getActivePath();
        await this.renameLobbyEntryIfSwitched(this.bridge.getLobbyFiles(), mm);
        const am = this.bridge.getLobbyFiles(),
          Xm = ax(am, mm),
          Om = Ox(Xm.deletes, am);
        for (const cm of Xm.creates)(0, pm.e)(cm) || (this.bridge.createFile(cm, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(cm, !0));
        for (const cm of Om)(0, pm.e)(cm) || (this.bridge.deleteFile(cm), await this.bridge.waitForLobbyPath(cm, !1));
        if (!(0, Tm.d)(this.bridge.getLobbyFiles()) && !(0, Tm.d)(mm)) {
          if (this.bridge.createFile(om.e, {
              focus: !1
            }), await this.bridge.waitForLobbyPath(om.e, !0), !this.handle) return;
          await (0, Hm.G)(this.handle, om.e, ""), mm = {
            ...mm,
            [om.e]: ""
          }
        }
        const nm = this.bridge.getLobbyFiles();
        for (const cm of Object.keys(mm))(0, pm.e)(cm) || nm[cm] !== mm[cm] && await nx(this.bridge, cm, mm[cm]);
        const gm = this.bridge.getLobbyFiles(),
          Ym = Qm in gm ? Qm : null !== (xm = (0, Tm.d)(gm)) && void 0 !== xm ? xm : om.e;
        await this.bridge.ensureJoined(Ym)
      }
      async pushDiskDeltaToLobby(mm, xm) {
        const Qm = this.bridge.getActivePath(),
          am = await this.renameLobbyEntryIfSwitched(xm, mm) ? this.bridge.getLobbyFiles() : xm,
          Xm = ax(this.lastSynced, mm),
          Om = Ox(Xm.deletes, am).filter((mm => mm in am));
        for (const nm of Xm.creates)(0, pm.e)(nm) || (nm in this.bridge.getLobbyFiles() || (this.bridge.createFile(nm, {
          focus: !1
        }), await this.bridge.waitForLobbyPath(nm, !0)), await nx(this.bridge, nm, mm[nm]));
        for (const nm of Om)(0, pm.e)(nm) ? await this.bridge.deleteSchematic(nm) : (this.bridge.deleteFile(nm), await this.bridge.waitForLobbyPath(nm, !1));
        for (const nm of Xm.updates)(0, pm.e)(nm) || await nx(this.bridge, nm, mm[nm]);
        Qm in this.bridge.getLobbyFiles() && this.bridge.getActivePath() !== Qm && await this.bridge.ensureJoined(Qm)
      }
    }
    var Yx = Qm(1485);

    function vx() {
      const {
        websocketUrl: mm,
        gameNameWithVariation: xm,
        lobbyName: Qm
      } = gm.gameBridge.latest("connectedGame");
      return {
        gsUrl: Yx.clientSideServerUrls.getHttpUrlFromWebSocketUrl(mm),
        gameNameWithVariation: xm,
        lobbyName: Qm
      }
    }
    async function cx(mm) {
      const {
        gsUrl: xm,
        gameNameWithVariation: Qm,
        lobbyName: am
      } = vx();
      return await (0, em.postBinaryWithMetricsCookiesAndCustomResponse)(`${xm}/code/schematics`, ym.Zb.schematics.toBuffer({
        gameNameWithVariation: Qm,
        lobbyName: am,
        request: JSON.stringify(mm)
      }), {
        retries: 0
      }, em.HttpPayloadType.json)
    }
    var Kx = Qm(433),
      yx = Qm(2307),
      ex = Qm(39372);

    function Fx(mm) {
      let {
        path: xm,
        revision: Qm
      } = mm;
      const [Xm, Om] = (0, am.useState)(""), [nm, gm] = (0, am.useState)(!1), [Ym, cm] = (0, am.useState)(0);
      return (0, am.useEffect)((() => {
        let mm = !1;
        return Om(""), gm(!1), cx({
          action: "preview",
          path: xm
        }).then((xm => {
          mm || Om(`data:image/webp;base64,${xm.previewBase64}`)
        })).catch((xm => {
          console.error("Could not load schematic preview", xm), mm || gm(!0)
        })), () => {
          mm = !0
        }
      }), [xm, Qm, Ym]), (0, Nm.jsxs)("div", {
        className: "SchematicPreview",
        children: [Xm && (0, Nm.jsx)("img", {
          src: Xm,
          alt: `Preview of ${xm}`
        }), !Xm && !nm && (0, Nm.jsx)(tm.c, {
          loaderType: "Secondary"
        }), nm && (0, Nm.jsxs)(Nm.Fragment, {
          children: [(0, Nm.jsx)("div", {
            className: "SmallTextLight",
            role: "status",
            children: "Preview unavailable."
          }), (0, Nm.jsx)(Dm.f, {
            onClick: () => {
              cm(Ym + 1)
            },
            children: "Retry preview"
          })]
        })]
      })
    }
    var bx = Qm(6744);

    function Vx(mm) {
      var xm;
      let {
        initialPath: Qm,
        onChanged: Xm,
        onClose: Om
      } = mm;
      const nm = "" === Qm,
        [gm, Ym] = (0, am.useState)(null),
        [cm, Km] = (0, am.useState)(Qm),
        [ym, Fm] = (0, am.useState)(!1),
        [bm, Vm] = (0, am.useState)(!1),
        [um, Pm] = (0, am.useState)(null),
        [tm, Jm] = (0, am.useState)(!1),
        [Am, Zm] = (0, am.useState)(""),
        km = (0, am.useRef)(null),
        om = (0, am.useRef)(!1),
        Sm = (0, am.useRef)(!0);
      (0, am.useEffect)((() => (Sm.current = !0, cx({
        action: "state"
      }).then((mm => {
        Sm.current && Ym(mm)
      })).catch((mm => {
        console.error("Could not load schematic assets", mm), Sm.current && Zm("Could not load schematics. Reopen this panel to retry.")
      })), () => {
        Sm.current = !1
      })), []);
      const Tm = null === gm || void 0 === gm ? void 0 : gm.assets[Qm],
        rm = Object.keys(null !== (xm = null === gm || void 0 === gm ? void 0 : gm.assets) && void 0 !== xm ? xm : {}).length,
        dm = cm.trim(),
        sm = dm ? (0, pm.e)(dm) ? null !== gm && void 0 !== gm && gm.assets[dm] && (nm || dm !== Qm) ? "A schematic already uses that path." : "" : "Use a relative path ending in .bloxdschem." : "",
        Gm = !!dm && !sm && (nm ? rm < pm.i : dm !== Qm),
        fm = tm || !gm;
      async function hm(mm) {
        if (!om.current && Sm.current) {
          om.current = !0, Jm(!0), Zm("");
          try {
            const xm = await cx({
              ...mm,
              expectedRevision: gm.revision
            });
            Xm(xm), Sm.current && Om()
          } catch (Qm) {
            var xm;
            if (console.error("Schematic asset operation failed", Qm), Sm.current) Zm(Qm instanceof Kx.d ? null !== (xm = Qm.errorMessageForUser) && void 0 !== xm ? xm : Qm.message : String(Qm));
            try {
              const mm = await cx({
                action: "state"
              });
              Xm(mm), Sm.current && Ym(mm)
            } catch (am) {
              console.error("Could not refresh schematic assets", am)
            }
          } finally {
            om.current = !1, Sm.current && Jm(!1)
          }
        }
      }
      return (0, Nm.jsxs)("div", {
        className: "WorldCodeSchematicPanel InputGenericPopup PromptGenericPopup FileTreePathPopup",
        children: [(0, Nm.jsx)(xx.c, {
          children: nm ? "New schematic" : ym ? "Rename schematic" : "Schematic"
        }), Am && (0, Nm.jsx)("div", {
          className: "InputGenericPopupError SmallTextLight",
          role: "alert",
          children: Am
        }), !gm && !Am && (0, Nm.jsx)("div", {
          className: "SmallTextLight",
          children: "Loading schematic\u2026"
        }), (0, Nm.jsxs)("fieldset", {
          disabled: fm,
          children: [nm || ym ? (0, Nm.jsxs)("label", {
            className: "SchematicField",
            children: [(0, Nm.jsx)("span", {
              className: "SmallTextBold",
              children: "Project path"
            }), (0, Nm.jsx)("div", {
              className: "InputGenericPopupInputRow",
              children: (0, Nm.jsx)(yx.b, {
                className: "InputGenericPopupInput",
                defaultValue: Qm,
                placeholderText: "maps/arena.bloxdschem",
                maxLength: 64,
                onValueChange: Km
              }, ym ? "rename" : "create")
            })]
          }) : (0, Nm.jsx)("div", {
            className: "SchematicPath SmallTextBold",
            children: Qm
          }), (nm || ym) && sm && (0, Nm.jsx)("div", {
            className: "InputGenericPopupError SmallTextLight",
            role: "alert",
            children: sm
          }), nm ? (0, Nm.jsxs)(Nm.Fragment, {
            children: [rm >= pm.i && (0, Nm.jsxs)("div", {
              className: "SmallTextLight",
              children: ["Delete a schematic before adding another (", pm.i, " maximum)."]
            }), bm ? (0, Nm.jsxs)(Nm.Fragment, {
              children: [(0, Nm.jsx)("div", {
                className: "SmallTextBold",
                children: "Choose from profile"
              }), (0, Nm.jsx)("div", {
                className: "SchematicProfilePicker",
                "aria-disabled": fm || !Gm,
                children: (0, Nm.jsx)(ex.e, {
                  loading: null === um,
                  schematics: null !== um && void 0 !== um ? um : [],
                  disableAutoExport: !0,
                  onSchematicPicked: mm => {
                    !fm && Gm && hm({
                      action: "profile",
                      path: dm,
                      schematicId: mm.schematicId
                    })
                  }
                })
              }), (0, Nm.jsx)("div", {
                className: "InputGenericPopupButtons",
                children: (0, Nm.jsx)(Dm.f, {
                  className: "InputGenericPopupButton",
                  disabled: fm,
                  onClick: () => {
                    Vm(!1)
                  },
                  children: "Back"
                })
              })]
            }) : (0, Nm.jsxs)("div", {
              className: "InputGenericPopupButtons",
              children: [(0, Nm.jsx)(Dm.f, {
                className: "InputGenericPopupButton",
                disabled: fm || !Gm,
                onClick: () => {
                  (0, bx.i)(km.current)
                },
                children: "Upload Schematic"
              }), (0, Nm.jsx)(Dm.f, {
                className: "InputGenericPopupButton",
                disabled: fm || !Gm,
                onClick: () => {
                  !async function() {
                    if (Vm(!0), Zm(""), !um) try {
                      const mm = await (0, em.postJsonWithMetricsCookiesAndJsonResponse)(`${Yx.clientSideServerUrls.indexUrl}/index/schematic/get-owned-schematics`, {}, {
                        retries: 0,
                        minTimeout: 3e3
                      });
                      Sm.current && Pm(mm)
                    } catch (mm) {
                      console.error("Could not load profile schematics", mm), Sm.current && (Vm(!1), Zm("Could not load your schematics. Try again."))
                    }
                  }()
                },
                children: "Choose from profile"
              })]
            }), (0, Nm.jsx)("input", {
              ref: km,
              type: "file",
              accept: ".bloxdschem",
              hidden: !0,
              onChange: mm => {
                var xm;
                const Qm = null === (xm = mm.target.files) || void 0 === xm ? void 0 : xm[0];
                if (mm.target.value = "", !Qm) return;
                if (Qm.size > pm.m) return void Zm("The schematic file is too large.");
                const am = dm;
                Jm(!0);
                const Xm = new FileReader;
                Xm.onload = () => {
                  hm({
                    action: "upload",
                    path: am,
                    base64: String(Xm.result).split(",")[1]
                  })
                }, Xm.onerror = () => {
                  console.error("Could not read schematic file", Xm.error), Sm.current && (Jm(!1), Zm("Could not read the selected file."))
                }, Xm.readAsDataURL(Qm)
              }
            })]
          }) : Tm ? (0, Nm.jsxs)(Nm.Fragment, {
            children: [!ym && (0, Nm.jsx)(Fx, {
              path: Qm,
              revision: gm.revision
            }), !ym && (0, Nm.jsxs)("p", {
              className: "SchematicDetails SmallTextLight",
              children: [Math.ceil(Tm.byteSize / 1024), " KB \xb7 ", Tm.dimensions.join(" \xd7 "), " blocks"]
            }), (0, Nm.jsx)("div", {
              className: "InputGenericPopupButtons",
              children: ym ? (0, Nm.jsxs)(Nm.Fragment, {
                children: [(0, Nm.jsx)(Dm.f, {
                  className: "InputGenericPopupButton",
                  disabled: fm || !Gm,
                  onClick: () => {
                    hm({
                      action: "rename",
                      path: Qm,
                      newPath: dm
                    })
                  },
                  children: "Rename"
                }), (0, Nm.jsx)(Dm.f, {
                  className: "InputGenericPopupButton",
                  disabled: fm,
                  onClick: () => {
                    Fm(!1), Km(Qm)
                  },
                  children: "Cancel"
                })]
              }) : (0, Nm.jsxs)(Nm.Fragment, {
                children: [(0, Nm.jsx)(Dm.f, {
                  className: "InputGenericPopupButton",
                  disabled: fm,
                  onClick: () => {
                    Fm(!0)
                  },
                  children: "Rename"
                }), (0, Nm.jsx)(Dm.T, {
                  className: "InputGenericPopupButton",
                  disabled: fm,
                  onClick: () => {
                    hm({
                      action: "remove",
                      path: Qm
                    })
                  },
                  children: "Delete"
                })]
              })
            })]
          }) : gm && (0, Nm.jsx)("div", {
            className: "SmallTextLight",
            children: "This schematic is no longer in the project."
          })]
        })]
      })
    }

    function Dx(mm) {
      if ("string" !== typeof mm) return null;
      try {
        const xm = JSON.parse(mm);
        return (0, Tm.m)(null === xm || void 0 === xm ? void 0 : xm.worldCodeEngine) && "boolean" === typeof xm.engineLocked && function(mm) {
          if (null === mm) return !0;
          const xm = null === mm || void 0 === mm ? void 0 : mm.location;
          return "string" === typeof(null === mm || void 0 === mm ? void 0 : mm.reason) && (null === xm || "string" === typeof(null === xm || void 0 === xm ? void 0 : xm.path) && Number.isInteger(xm.line))
        }(xm.fallback) ? xm : (console.error("[CodeCollab] Malformed engine settings", mm), null)
      } catch (xm) {
        return console.error("[CodeCollab] Failed to parse engine settings", xm), null
      }
    }

    function ux(mm) {
      let {
        length: xm,
        worldCodeOtherFilesLength: Qm
      } = mm;
      const {
        t: am,
        selectedLanguage: Xm
      } = (0, Zm.A)(), Om = void 0 !== Qm, nm = Om ? (Ym = Qm, (gm = xm) >= (0, dm.E)(Ym) ? "full" : gm + Ym >= 48e4 ? "counter" : "none") : function(mm) {
        return mm >= dm.g ? "full" : mm >= 3e4 ? "counter" : "none"
      }(xm);
      var gm, Ym;
      const cm = "full" === nm ? Om ? "codeEditor:worldCodeFull" : "codeEditor:codeBlockFull" : "codeEditor:codeBlockLength",
        Km = (0, Zm.n)(Xm.code, cm),
        ym = (Om ? dm.I : dm.g).toLocaleString(Km),
        em = Om ? xm + Qm : xm;
      return (0, Nm.jsxs)(Nm.Fragment, {
        children: ["counter" === nm && (0, Nm.jsx)("div", {
          className: "CodeEditorLengthNotice CodeEditorLengthCounter",
          children: am(cm, {
            length: em.toLocaleString(Km),
            max: ym
          })
        }), (0, Nm.jsx)("div", {
          className: "full" === nm ? "CodeEditorLengthNotice" : void 0,
          role: "status",
          children: "full" === nm && am(cm, {
            max: ym
          })
        })]
      })
    }

    function Px(mm) {
      let {
        fallback: xm,
        onGoToLine: Qm
      } = mm;
      const {
        t: am
      } = (0, Zm.A)(), {
        location: Xm
      } = xm;
      return (0, Nm.jsxs)("div", {
        className: "CodeEditorEngineNotice",
        children: [am("codeEditorEngine:notice", {
          reason: xm.reason
        }), Xm && (0, Nm.jsxs)(Nm.Fragment, {
          children: [" ", (0, Nm.jsx)("button", {
            type: "button",
            className: "CodeEditorEngineNoticeLink",
            onClick: () => {
              Qm(Xm.path, Xm.line)
            },
            children: am("codeEditorEngine:goToLine", {
              line: String(Xm.line)
            })
          })]
        })]
      })
    }
    var tx = Qm(42906),
      Jx = Qm(8670),
      Ax = Qm(42958),
      Zx = Qm(7469),
      kx = Qm(42964),
      ox = Qm(42968),
      Sx = Qm(42974),
      Tx = Qm(42979),
      rx = Qm(63),
      dx = Qm(1136),
      sx = Qm(42986);
    const Gx = ["chat", "console", "worldView", "docs", "ai"],
      fx = {
        chat: "codeEditorChat:title",
        console: "codeEditorConsole:title",
        worldView: "codeEditorWorld:title",
        docs: "general:docs",
        ai: "codeEditorWorld:aiPane"
      },
      hx = {
        chat: "comment-dots",
        console: "terminal",
        worldView: "globe",
        docs: "file-lines",
        ai: "sparkle"
      },
      Ux = ["left", "right", "top", "bottom"];

    function Nx(mm) {
      return {
        ids: [mm],
        active: mm
      }
    }
    const wx = {
      left: [Nx("chat")],
      right: [Nx("worldView"), Nx("docs"), Nx("ai")],
      top: [],
      bottom: [Nx("console")]
    };

    function Ix(mm) {
      return "left" === mm || "right" === mm
    }

    function Ex(mm, xm) {
      return Ux.find((Qm => mm[Qm].some((mm => mm.ids.includes(xm)))))
    }

    function Bx(mm, xm) {
      return mm[Ex(mm, xm)].find((mm => mm.ids.includes(xm)))
    }

    function px(mm, xm) {
      return Object.fromEntries(Ux.map((Qm => [Qm, mm[Qm].map(xm).filter((mm => mm.ids.length > 0))])))
    }

    function lx(mm, xm) {
      const Qm = mm.ids.indexOf(xm);
      if (-1 === Qm) return mm;
      const am = mm.ids.filter((mm => mm !== xm));
      return {
        ids: am,
        active: mm.active === xm ? am[Math.min(Qm, am.length - 1)] : mm.active
      }
    }

    function Mx(mm, xm, Qm) {
      if ("join" in Qm) return Qm.join === xm ? mm : px(mm, (mm => {
        const am = lx(mm, xm);
        return am.ids.includes(Qm.join) ? {
          ids: [...am.ids, xm],
          active: xm
        } : am
      }));
      const am = px(mm, (mm => lx(mm, xm)));
      return am[Qm.dock].push(Nx(xm)), am
    }

    function ix(mm, xm) {
      return Bx(mm, xm).active === xm ? mm : px(mm, (mm => mm.ids.includes(xm) ? {
        ...mm,
        active: xm
      } : mm))
    }

    function Wx(mm, xm) {
      return px(mm, (mm => {
        const Qm = mm.ids.filter((mm => xm.includes(mm)));
        return {
          ids: Qm,
          active: Qm.includes(mm.active) ? mm.active : Qm[0]
        }
      }))
    }

    function jx(mm, xm) {
      return Ux.every((Qm => mm[Qm].length === xm[Qm].length && mm[Qm].every(((mm, am) => {
        const Xm = xm[Qm][am];
        return mm.active === Xm.active && mm.ids.length === Xm.ids.length && mm.ids.every(((mm, xm) => Xm.ids[xm] === mm))
      }))))
    }
    const qx = new Sx.d("codeEditorPanelDocks", wx, (function(mm) {
      if ("object" !== typeof mm || null === mm) return null;
      const xm = new Set,
        Qm = Object.fromEntries(Ux.map((Qm => {
          const am = mm[Qm],
            Xm = (Array.isArray(am) ? am : []).flatMap((mm => {
              if ("object" !== typeof mm || null === mm) return [];
              const {
                ids: Qm,
                active: am
              } = mm, Xm = (Array.isArray(Qm) ? Qm : []).filter((mm => !(!Gx.includes(mm) || xm.has(mm)) && (xm.add(mm), !0)));
              return 0 === Xm.length ? [] : [{
                ids: Xm,
                active: Xm.includes(am) ? am : Xm[0]
              }]
            }));
          return [Qm, Xm]
        })));
      for (const am of Gx) xm.has(am) || Qm[Ex(wx, am)].push(Nx(am));
      return Qm
    }));

    function zx(mm) {
      qx.set(ix(qx.get(), mm))
    }

    function Lx(mm) {
      let {
        ids: xm,
        front: Qm,
        closers: am,
        activate: Xm,
        onPress: Om,
        consumeClick: nm
      } = mm;
      const {
        t: gm
      } = (0, Zm.A)();
      return (0, Nm.jsx)("div", {
        className: "PanelTabStrip",
        role: "tablist",
        "data-pad-tabs": "2",
        children: xm.map((mm => {
          const xm = gm(fx[mm]),
            Ym = am[mm],
            cm = "worldView" === mm && mm !== Qm;
          return (0, Nm.jsxs)("div", {
            className: Am()("PanelTab", {
              Front: mm === Qm,
              Closable: !!Ym,
              Paused: cm
            }),
            children: [(0, Nm.jsxs)("button", {
              type: "button",
              className: "PanelTabButton",
              role: "tab",
              "aria-selected": mm === Qm,
              "data-pad-tab": !0,
              "data-pad-selected": mm === Qm ? "true" : "false",
              "data-pad-key": `panelTab-${mm}`,
              onPointerDown: Om && (xm => {
                Om(mm, xm)
              }),
              onClick: () => {
                nm() || Xm(mm)
              },
              children: [Om && (0, Nm.jsx)(Gm.d, {
                name: "grip-dots-vertical",
                className: "PanelTabGrip"
              }), (0, Nm.jsx)(Gm.d, {
                name: cm ? "pause" : hx[mm]
              }), (0, Nm.jsx)("span", {
                className: "PanelTabTitle",
                children: cm ? gm("codeEditorPanels:worldPaused") : xm
              })]
            }), Ym && (0, Nm.jsx)("button", {
              type: "button",
              className: "PanelTabClose",
              "aria-label": gm("codeEditorPanels:closeTab", {
                panel: xm
              }),
              onClick: Ym,
              children: (0, Nm.jsx)(Gm.d, {
                name: "xmark"
              })
            })]
          }, mm)
        }))
      })
    }
    const Cx = [
        ["worldView", "max(18rem, 40%)"],
        ["docs", "40%"],
        ["ai", "max(18rem, 36%)"],
        ["console", "max(18rem, 28%)"],
        ["chat", "max(16rem, 24%)"]
      ],
      Rx = ["ai", "docs"];

    function Hx(mm) {
      return mm.includes("console") ? "max(10rem, 45%)" : mm.some((mm => Rx.includes(mm))) ? "max(18rem, 38%)" : "max(12rem, 30%)"
    }

    function mQ(mm) {
      let {
        id: xm,
        host: Qm,
        front: Xm
      } = mm;
      const Om = (0, am.useRef)(null);
      return (0, am.useLayoutEffect)((() => {
        const mm = Om.current;
        return mm.appendChild(Qm), () => {
          mm.removeChild(Qm)
        }
      }), [Qm]), (0, Nm.jsx)("div", {
        ref: Om,
        className: Am()("CodeEditorPanelSlot", {
          Behind: !Xm
        }),
        "data-panel-id": xm
      })
    }

    function xQ(mm) {
      let {
        dock: xm,
        groups: Qm,
        groupKey: am,
        size: Xm,
        hostFor: Om,
        closers: nm,
        worldExpanded: gm,
        movable: Ym,
        onPress: cm,
        consumeClick: Km,
        activate: ym,
        hint: em
      } = mm;
      const bm = Ix(xm),
        Vm = Qm.some((mm => "worldView" === mm.active)),
        Dm = Vm && gm,
        um = mm => Qm.some((xm => xm.ids.includes(mm)));
      return (0, Nm.jsx)(sx.b, {
        side: xm,
        defaultSize: Xm,
        covers: Dm ? "always" : um("worldView") || um("ai") ? "narrow" : void 0,
        className: Am()({
          HoldsWorld: um("worldView")
        }),
        children: (0, Nm.jsx)("div", {
          className: Am()("CodeEditorDock", bm ? "Vertical" : "Horizontal", {
            WorldInFront: Vm,
            WorldExpanded: Dm,
            Movable: Ym
          }),
          "data-dock": xm,
          children: Qm.map(((mm, xm) => {
            const Xm = xm === Qm.length - 1,
              gm = mm.active,
              Vm = mm.ids.length > 1,
              Dm = "worldView" === gm && !Vm && bm ? void 0 : 100 / Qm.length + "%";
            return (0, Nm.jsx)(sx.b, {
              side: Xm ? void 0 : bm ? "top" : "left",
              defaultSize: Xm ? void 0 : Dm,
              onClose: Vm ? void 0 : nm[gm],
              className: Am()("CodeEditorDockedPanel", {
                DockedWorld: "worldView" === gm,
                Tabbed: Vm
              }),
              children: (0, Nm.jsxs)("div", {
                className: "CodeEditorPanelGroup",
                "data-group-front": gm,
                children: [Vm && (0, Nm.jsx)(Lx, {
                  ids: mm.ids,
                  front: gm,
                  closers: nm,
                  activate: ym,
                  onPress: Ym ? cm : void 0,
                  consumeClick: Km
                }), (0, Nm.jsx)("div", {
                  className: "CodeEditorPanelGroupBody",
                  "data-pad-tab-panel": !0,
                  children: mm.ids.map((mm => (0, Nm.jsx)(mQ, {
                    id: mm,
                    host: Om(mm),
                    front: mm === gm
                  }, mm)))
                }), (null === em || void 0 === em ? void 0 : em.front) === gm && (0, Nm.jsx)(Fm.e, {
                  level: 2,
                  className: "CodeEditorPanelGroupHint",
                  children: em.content
                })]
              })
            }, am(mm))
          }))
        })
      })
    }
    const QQ = 40,
      aQ = {
        left: [-1, 0],
        right: [1, 0],
        top: [0, -1],
        bottom: [0, 1]
      };

    function XQ(mm) {
      return [mm.left + mm.width / 2, mm.top + mm.height / 2]
    }

    function OQ(mm) {
      const [xm, Qm] = XQ(mm);
      return {
        left: xm - 70,
        top: Qm - 70,
        width: 140,
        height: 140
      }
    }

    function nQ(mm, xm) {
      const {
        left: Qm,
        top: am,
        width: Xm,
        height: Om
      } = mm;
      return xm ? {
        left: Qm,
        top: am + Om / 2,
        width: Xm,
        height: Om / 2
      } : {
        left: Qm + Xm / 2,
        top: am,
        width: Xm / 2,
        height: Om
      }
    }

    function gQ(mm, xm) {
      let {
        main: Qm,
        centre: am
      } = xm;
      if (Ix(mm)) {
        const xm = .3 * am.width;
        return {
          left: "left" === mm ? am.left : am.left + am.width - xm,
          top: Qm.top,
          width: xm,
          height: Qm.height
        }
      }
      const Xm = .3 * am.height;
      return {
        left: am.left,
        top: "top" === mm ? am.top : am.top + am.height - Xm,
        width: am.width,
        height: Xm
      }
    }

    function YQ(mm, xm, Qm, am) {
      return Ix(mm) ? Qm.codeWidth + am - xm.width < 280 : Qm.code.height + am - xm.height < 160
    }

    function vQ(mm, xm, Qm) {
      const [am, Xm] = XQ(xm), Om = mm.filter((mm => "worldView" !== mm));
      let nm = null,
        gm = 1 / 0;
      for (const Ym of Om.length > 0 ? Om : mm) {
        const mm = Qm.groups[Ym];
        if (mm) {
          const [xm, Qm] = XQ(mm), Om = Math.hypot(xm - am, Qm - Xm);
          Om < gm && (nm = Ym, gm = Om)
        }
      }
      return nm
    }

    function cQ(mm, xm, Qm, am) {
      const Xm = Wx(mm, xm),
        Om = Ux.flatMap((mm => Xm[mm].filter((mm => !mm.ids.includes(Qm))).map((mm => mm.active)))),
        nm = mm => Xm[mm].filter((mm => mm.ids.some((mm => mm !== Qm)))).length + 1,
        gm = Ex(mm, Qm),
        Ym = 1 === Xm[gm].length && 1 === Xm[gm][0].ids.length && !!am.docks[gm],
        cm = mm => Ym && Ix(mm) === Ix(gm) ? Ix(mm) ? am.docks[gm].width : am.docks[gm].height : 0,
        Km = Xm[gm].some((mm => 1 === mm.ids.length && mm.ids[0] === Qm)),
        ym = mm => {
          const xm = am.docks[mm];
          if (!xm || mm === gm && Km) return !1;
          const Om = ((mm, xm) => {
            const Om = Xm[mm].findIndex((mm => mm.ids.includes("worldView"))),
              nm = Xm[mm][Om],
              gm = null === nm || void 0 === nm ? void 0 : nm.ids.filter((mm => mm !== Qm));
            return Ix(mm) && "worldView" !== Qm && "worldView" === (null === gm || void 0 === gm ? void 0 : gm.join()) ? 1 === nm.ids.length && Om < Xm[mm].length - 1 ? am.groups.worldView.height : Math.min(9 * xm.width / 16, xm.height / 2) : 0
          })(mm, xm);
          return ((Ix(mm) ? xm.height : xm.width) - Om) / (nm(mm) - (Om > 0 ? 1 : 0)) < 160
        },
        em = [],
        Fm = (Om, nm) => {
          var gm;
          nm ? em.push({
            ...Om,
            place: {
              join: nm
            },
            preview: am.groups[nm],
            keepsCodeRoom: !0
          }) : (gm = Om.place, jx(Wx(Mx(mm, Qm, gm), xm), Xm) || em.push({
            ...Om,
            keepsCodeRoom: !1
          }))
        },
        [bm, Vm] = XQ(am.main),
        [Dm, um] = XQ(am.code),
        Pm = {
          left: [am.main.left + 10 + 20, Vm],
          right: [am.main.left + am.main.width - 10 - 20, Vm],
          top: [bm, am.main.top + 10 + 20],
          bottom: [bm, am.main.top + am.main.height - 10 - 20]
        };
      for (const tm of Ux) {
        const mm = {
            dock: tm
          },
          xm = am.docks[tm],
          Qm = nm(tm) > 1 && xm ? nQ(xm, Ix(tm)) : gQ(tm, am),
          gm = (0 === Xm[tm].length ? YQ(tm, Qm, am, cm(tm)) : ym(tm)) ? vQ(Om, Qm, am) : null,
          [Ym, Km] = aQ[tm];
        Fm({
          key: `edge-${tm}`,
          kind: "edge",
          arrow: tm,
          x: Pm[tm][0],
          y: Pm[tm][1],
          place: mm,
          preview: Qm
        }, gm), Fm({
          key: `compass-${tm}`,
          kind: "compass",
          arrow: tm,
          x: Dm + 44 * Ym,
          y: um + 44 * Km,
          place: mm,
          preview: Qm
        }, gm)
      }
      for (const tm of Om) {
        const mm = am.groups[tm];
        if (mm) {
          const [xm, Qm] = XQ(mm);
          em.push({
            key: `tab-${tm}`,
            kind: "tab",
            arrow: null,
            x: xm,
            y: Qm,
            place: {
              join: tm
            },
            preview: mm,
            keepsCodeRoom: !1
          })
        }
      }
      return em
    }

    function KQ(mm, xm, Qm) {
      var am, Xm;
      return null !== (am = null !== (Xm = mm.find((mm => Math.abs(xm - mm.x) <= 20 && Math.abs(Qm - mm.y) <= 20))) && void 0 !== Xm ? Xm : mm.find((mm => "tab" === mm.kind && (mm => {
        let {
          left: am,
          top: Xm,
          width: Om,
          height: nm
        } = mm;
        return xm >= am && xm <= am + Om && Qm >= Xm && Qm <= Xm + nm
      })(mm.preview)))) && void 0 !== am ? am : null
    }
    const yQ = {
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

    function eQ(mm) {
      let {
        drag: xm
      } = mm;
      const {
        t: Qm
      } = (0, Zm.A)(), {
        main: am,
        guides: Xm,
        target: Om
      } = xm, nm = mm => ({
        left: mm.left - am.left,
        top: mm.top - am.top,
        width: mm.width,
        height: mm.height
      }), gm = Xm.some((mm => "compass" === mm.kind)), Ym = xm.x - am.left > am.width - 200;
      return (0, Nm.jsxs)("div", {
        className: "PanelDockGuides",
        children: [Om && (0, Nm.jsx)("div", {
          className: "PanelDockPreview",
          style: nm(Om.preview)
        }), gm && (0, Nm.jsx)(Fm.e, {
          level: 2,
          className: "PanelDockCompassPlate",
          style: nm(OQ(xm.code))
        }), Xm.map((mm => {
          const xm = mm.arrow && yQ[mm.arrow];
          return (0, Nm.jsxs)("div", {
            className: Am()("PanelDockGuide", `PanelDockGuide-${mm.kind}`, {
              Targeted: mm === Om
            }),
            style: nm({
              left: mm.x - 20,
              top: mm.y - 20,
              width: QQ,
              height: QQ
            }),
            children: [xm && (0, Nm.jsx)(Gm.d, {
              name: xm.name,
              flip: xm.flip
            }), !xm && (0, Nm.jsx)(Gm.d, {
              name: "layer-group"
            })]
          }, mm.key)
        })), (0, Nm.jsxs)(Fm.e, {
          level: 2,
          className: Am()("PanelDockDragLabel", {
            Left: Ym
          }),
          style: {
            left: xm.x - am.left,
            top: xm.y - am.top
          },
          children: [Qm(fx[xm.id]), Om && "join" in Om.place && (0, Nm.jsx)("div", {
            className: "PanelDockDragNote",
            children: Qm(Om.keepsCodeRoom ? "codeEditorPanels:joinsForCode" : "codeEditorPanels:joins", {
              group: Qm(fx[Om.place.join])
            })
          })]
        })]
      })
    }
    var FQ = Qm(2294),
      bQ = Qm(43),
      VQ = Qm(2162),
      DQ = Qm(1557);

    function uQ(mm, xm) {
      (0, am.useEffect)((() => {
        if (!mm) return;
        const Qm = mm => {
          if ("Escape" === mm.key) {
            if (!(0, VQ.z)(xm)) return;
            mm.stopPropagation(), mm.preventDefault(), xm()
          } else Qm = mm.code, Object.entries(Pm.t).some((mm => {
            let [xm, am] = mm;
            const Xm = bQ.f[xm];
            return Xm.includes("ui") && !Xm.includes("core") && am.includes(Qm)
          })) && !(0, DQ.g)(mm.target) && mm.preventDefault();
          var Qm
        };
        window.addEventListener("keydown", Qm, !0);
        const am = (0, VQ.p)(xm);
        return () => {
          window.removeEventListener("keydown", Qm, !0), am()
        }
      }), [mm, xm])
    }

    function PQ(mm) {
      const {
        left: xm,
        top: Qm,
        width: am,
        height: Xm
      } = mm.getBoundingClientRect();
      return {
        left: xm,
        top: Qm,
        width: am,
        height: Xm
      }
    }

    function tQ(mm) {
      var xm, Qm;
      const am = PQ(mm.querySelector(".CodeEditorCentreRow")),
        Xm = {
          main: PQ(mm),
          centre: PQ(mm.querySelector(".CodeEditorCentre")),
          code: am,
          codeWidth: am.width - (null !== (xm = null === (Qm = mm.querySelector(".CodeEditorCentreRow > .CodeEditorFileTree")) || void 0 === Qm ? void 0 : Qm.getBoundingClientRect().width) && void 0 !== xm ? xm : 0),
          docks: {},
          groups: {}
        };
      for (const Om of mm.querySelectorAll("[data-dock]")) Xm.docks[Om.dataset.dock] = PQ(Om);
      for (const Om of mm.querySelectorAll("[data-group-front]")) Xm.groups[Om.dataset.groupFront] = PQ(Om);
      return Xm
    }

    function JQ(mm, xm, Qm) {
      const [Xm, Om] = (0, am.useState)(null), nm = (0, am.useRef)({
        layout: mm,
        shown: xm,
        onDrop: Qm
      });
      nm.current = {
        layout: mm,
        shown: xm,
        onDrop: Qm
      };
      const gm = (0, am.useRef)(null),
        Ym = (0, am.useRef)(!1);
      uQ(null !== Xm, (0, am.useCallback)((() => {
        var mm;
        null === (mm = gm.current) || void 0 === mm || mm.call(gm)
      }), []));
      const cm = (0, am.useCallback)(((mm, xm) => {
        if (0 !== xm.button || gm.current) return;
        xm.preventDefault();
        const Qm = xm.currentTarget,
          am = Qm.closest(".CodeEditorMainArea"),
          {
            pointerId: Xm,
            clientX: cm,
            clientY: Km
          } = xm;
        let ym = null;
        Ym.current = !1;
        const em = xm => {
            if (xm.pointerId === Xm) {
              if (!ym) {
                if (Math.hypot(xm.clientX - cm, xm.clientY - Km) < 6) return;
                const {
                  layout: Qm,
                  shown: Xm
                } = nm.current, Om = tQ(am);
                ym = {
                  id: mm,
                  x: 0,
                  y: 0,
                  main: Om.main,
                  code: Om.code,
                  guides: cQ(Qm, Xm, mm, Om),
                  target: null
                }, Ym.current = !0, (0, FQ.v)()
              }
              xm.preventDefault(), ym = {
                ...ym,
                x: xm.clientX,
                y: xm.clientY,
                target: KQ(ym.guides, xm.clientX, xm.clientY)
              }, Om(ym)
            }
          },
          Fm = xm => {
            if (xm.pointerId !== Xm) return;
            const Qm = ym && KQ(ym.guides, xm.clientX, xm.clientY);
            Dm(), Vm(), Qm && nm.current.onDrop(mm, Qm.place, Qm.keepsCodeRoom)
          },
          bm = mm => {
            mm.pointerId === Xm && um()
          },
          Vm = () => {
            setTimeout((() => {
              Ym.current = !1
            }))
          },
          Dm = () => {
            gm.current = null, window.removeEventListener("pointermove", em), window.removeEventListener("pointerup", Fm), window.removeEventListener("lostpointercapture", bm), Qm.isConnected && Qm.hasPointerCapture(Xm) && Qm.releasePointerCapture(Xm), Om(null)
          },
          um = () => {
            Dm(), Ym.current && window.addEventListener("pointerup", Vm, {
              once: !0
            })
          };
        gm.current = um, Qm.setPointerCapture(Xm), window.addEventListener("pointermove", em), window.addEventListener("pointerup", Fm), window.addEventListener("lostpointercapture", bm)
      }), []);
      return {
        drag: Xm,
        press: cm,
        consumeClick: (0, am.useCallback)((() => Ym.current), [])
      }
    }

    function AQ() {
      const mm = (0, dx.k)(sx.f),
        [xm, Qm] = (0, Sx.r)(qx),
        am = mm ? wx : xm,
        Xm = jx(am, wx) ? null : () => {
          Qm(wx)
        };
      return {
        narrow: mm,
        layout: am,
        setLayout: Qm,
        reset: Xm
      }
    }

    function ZQ(mm) {
      const {
        layout: xm
      } = AQ();
      return function(mm, xm) {
        const Qm = Wx(mm, xm);
        return Ux.flatMap((mm => Qm[mm].map((mm => mm.active))))
      }(xm, mm)
    }

    function kQ(mm) {
      let {
        panels: xm,
        worldExpanded: Qm,
        children: Xm
      } = mm;
      const {
        t: Om
      } = (0, Zm.A)(), {
        narrow: nm,
        layout: gm,
        setLayout: Ym
      } = AQ(), cm = !nm && !Qm, Km = Gx.filter((mm => !1 !== xm[mm])), ym = mm => xm[mm], [em] = (0, am.useState)((() => new Map)), Fm = (0, am.useRef)(gm), bm = (0, am.useRef)(null);
      jx(Fm.current, gm) || (bm.current ??= function(mm) {
        const xm = [],
          Qm = document.activeElement;
        let am = null;
        for (const Xm of mm) {
          for (const mm of Xm.querySelectorAll("*")) 0 === mm.scrollTop && 0 === mm.scrollLeft || xm.push([mm, mm.scrollTop, mm.scrollLeft]);
          Qm instanceof HTMLElement && Xm.contains(Qm) && (am = () => Qm)
        }
        return () => {
          var mm, Qm;
          for (const [am, Xm, Om] of xm) am.scrollTop = Xm, am.scrollLeft = Om;
          null === (mm = am) || void 0 === mm || null === (Qm = mm()) || void 0 === Qm || Qm.focus({
            preventScroll: !0
          })
        }
      }(em.values())), (0, am.useLayoutEffect)((() => {
        var mm;
        Fm.current = gm, null === (mm = bm.current) || void 0 === mm || mm.call(bm), bm.current = null
      }), [gm]);
      const [Vm, Dm] = (0, am.useState)(null);
      (0, am.useEffect)((() => {
        if (!Vm) return;
        const mm = setTimeout((() => {
          Dm(null)
        }), 5e3);
        return () => {
          clearTimeout(mm)
        }
      }), [Vm]);
      const um = (0, am.useCallback)(((mm, xm) => {
          Dm({
            front: mm,
            content: Om("codeEditorPanels:joinedForCode", {
              panel: Om(fx[mm]),
              group: Om(fx[xm])
            })
          })
        }), [Om]),
        Pm = (0, am.useCallback)(((mm, xm, Qm) => {
          Ym(Mx(qx.get(), mm, xm)), Qm && "join" in xm && um(mm, xm.join)
        }), [Ym, um]),
        {
          drag: tm,
          press: Jm,
          consumeClick: km
        } = JQ(gm, Km, Pm),
        om = (0, am.useRef)(null);
      om.current = (mm, xm) => {
        const Qm = xm.target;
        cm && Qm.closest("[data-panel-drag]") && !Qm.closest("button, a, input, textarea, select, label, [role='button'], [data-pad-focusable]") && Jm(mm, xm)
      };
      const Sm = mm => {
          let xm = em.get(mm);
          return xm || (xm = document.createElement("div"), xm.className = "CodeEditorPanelHost", xm.addEventListener("pointerdown", (xm => {
            om.current(mm, xm)
          })), em.set(mm, xm)), xm
        },
        Tm = (mm, xm) => {
          const Qm = function(mm, xm, Qm, am) {
            const Xm = Ex(mm, Qm),
              Om = Wx(mm, xm)[Xm],
              nm = am.groups[Qm];
            if (!Om.some((mm => 1 === mm.ids.length && mm.ids[0] === Qm)) || !nm) return null;
            const gm = Ix(Xm);
            return (Om.length > 1 ? (gm ? nm.height : nm.width) < 160 : gm ? am.codeWidth < 280 : am.code.height < 160) ? vQ(Object.keys(am.groups).filter((mm => mm !== Qm)), nm, am) : null
          }(xm, Km, mm, tQ(Sm(mm).closest(".CodeEditorMainArea")));
          return Qm ? (um(mm, Qm), Mx(xm, mm, {
            join: Qm
          })) : xm
        },
        rm = (0, am.useRef)(null),
        dm = Km.join();
      (0, am.useLayoutEffect)((() => {
        const mm = rm.current;
        rm.current = Km;
        const xm = Km.filter((xm => mm && !mm.includes(xm)));
        if (nm || 0 === xm.length) return;
        const Qm = qx.get(),
          am = xm.reduce(ix, Qm),
          Xm = 1 === xm.length ? Tm(xm[0], am) : am;
        jx(Xm, Qm) || Ym(Xm)
      }), [dm, nm]);
      const sm = Object.fromEntries(Km.map((mm => [mm, ym(mm).close]))),
        Gm = Wx(gm, Km),
        fm = mm => Bx(gm, mm.ids[0]).ids[0],
        hm = function(mm) {
          const xm = xm => mm[xm].flatMap((mm => mm.ids)),
            Qm = mm => {
              const Qm = xm(mm);
              return Qm.length > 0 ? Cx.find((mm => {
                let [xm] = mm;
                return Qm.includes(xm)
              }))[1] : "0px"
            },
            am = xm("left").some((mm => "chat" !== mm));
          return {
            left: Qm("left"),
            right: am ? `min(${Qm("right")}, calc(70% - ${Qm("left")}))` : Qm("right"),
            top: Hx(xm("top")),
            bottom: Hx(xm("bottom"))
          }
        }(Gm),
        Um = mm => Gm[mm].length > 0 && (0, Nm.jsx)(xQ, {
          dock: mm,
          groups: Gm[mm],
          groupKey: fm,
          size: hm[mm],
          hostFor: Sm,
          closers: sm,
          worldExpanded: Qm,
          movable: cm,
          onPress: Jm,
          consumeClick: km,
          activate: zx,
          hint: Vm
        });
      return (0, Nm.jsxs)(Nm.Fragment, {
        children: [Um("left"), (0, Nm.jsxs)("div", {
          className: Am()("CodeEditorCentre", {
            HoldsWorld: [...Gm.top, ...Gm.bottom].some((mm => mm.ids.includes("worldView")))
          }),
          children: [Um("top"), (0, Nm.jsx)("div", {
            className: "CodeEditorCentreRow",
            children: Xm
          }), Um("bottom")]
        }), Um("right"), tm && (0, Nm.jsx)(eQ, {
          drag: tm
        }), Km.map((mm => (0, rx.createPortal)(ym(mm).content, Sm(mm), mm)))]
      })
    }

    function oQ(mm) {
      let {
        label: xm,
        hint: Qm
      } = mm;
      return (0, Nm.jsxs)("span", {
        className: "CodeEditorOptionText",
        children: [(0, Nm.jsx)("span", {
          children: xm
        }), (0, Nm.jsx)("span", {
          className: "CodeEditorOptionHint",
          children: Qm
        })]
      })
    }

    function SQ(mm) {
      let {
        label: xm,
        hint: Qm,
        checked: am,
        onChange: Xm
      } = mm;
      return (0, Nm.jsxs)("label", {
        className: "CodeEditorMoreOptionsRow CodeEditorOptionSwitch",
        children: [(0, Nm.jsx)(oQ, {
          label: xm,
          hint: Qm
        }), (0, Nm.jsx)(Zx.c, {
          checked: am,
          onChange: mm => {
            Xm(mm.target.checked)
          }
        })]
      })
    }

    function TQ(mm) {
      let {
        setting: xm,
        label: Qm,
        hint: am
      } = mm;
      const [Xm, Om] = (0, Sx.r)(xm);
      return (0, Nm.jsx)(SQ, {
        label: Qm,
        hint: am,
        checked: Xm,
        onChange: Om
      })
    }

    function rQ() {
      const {
        t: mm
      } = (0, Zm.A)(), xm = (0, Ax.b)(), Qm = (0, Ax.c)();
      return xm ? (0, Nm.jsx)(Nm.Fragment, {
        children: ["logs", "errors"].map((am => {
          var Xm;
          const Om = tx.p[am],
            nm = xm.state.rules.find((mm => mm.key === Om));
          return nm ? (0, Nm.jsx)(SQ, {
            label: mm("logs" === am ? "codeEditorConsole:logsInChat" : "codeEditorConsole:errorsInChat"),
            hint: mm("codeEditorConsole:inChatHint"),
            checked: null !== (Xm = Qm.get(Om)) && void 0 !== Xm ? Xm : !0 === nm.value,
            onChange: mm => {
              Qm.hold(Om, mm, xm.send({
                type: "setRule",
                key: Om,
                value: mm
              }, `rule:${Om}`))
            }
          }, Om) : null
        }))
      }) : null
    }

    function dQ() {
      const {
        t: mm
      } = (0, Zm.A)(), {
        reset: xm
      } = AQ();
      return xm ? (0, Nm.jsxs)("div", {
        className: "CodeEditorMoreOptionsRow",
        children: [(0, Nm.jsx)(oQ, {
          label: mm("codeEditorPanels:panelLayout"),
          hint: mm("codeEditorPanels:panelLayoutHint")
        }), (0, Nm.jsx)(Dm.g, {
          className: "CodeEditorButton",
          onClick: xm,
          children: mm("codeEditorPanels:resetLayout")
        })]
      }) : null
    }

    function sQ(mm) {
      let {
        engine: xm,
        onSetEngine: Qm,
        aiHints: am,
        isWorldCode: Xm,
        variation: Om
      } = mm;
      const {
        t: nm
      } = (0, Zm.A)(), [gm] = (0, Sx.r)(Sx.g), {
        answer: Ym,
        hasPlayer: cm
      } = (0, ox.h)(kx.l);
      return (0, Nm.jsxs)("div", {
        className: "CodeEditorMoreOptions",
        children: [(0, Nm.jsx)(xx.c, {
          children: nm("codeEditor:moreOptions")
        }), xm && (0, Nm.jsx)(SQ, {
          label: nm("codeEditorEngine:toggle"),
          hint: nm("codeEditorEngine:toggleHint"),
          checked: "ses" === xm,
          onChange: mm => {
            Qm(mm ? "ses" : "quickjs")
          }
        }), am && (0, Nm.jsx)(SQ, {
          label: nm("codeEditorAiHints:toggle"),
          hint: nm("codeEditorAiHints:toggleHint"),
          checked: am.shown,
          onChange: am.setShown
        }), am && cm && (0, Nm.jsx)(SQ, {
          label: nm("aiHelperSafetyCheck:toggle"),
          hint: nm("aiHelperSafetyCheck:toggleHint"),
          checked: !0 === Ym,
          onChange: Tx.e
        }), am && Sx.g.canChange && (0, Nm.jsx)(SQ, {
          label: nm("codeEditorAiKeySafetyCheck:toggle"),
          hint: nm("codeEditorAiKeySafetyCheck:toggleHint"),
          checked: gm,
          onChange: Tx.d
        }), (0, Nm.jsx)(TQ, {
          setting: Sx.l,
          label: nm("codeEditorConsole:errorNotes"),
          hint: nm("codeEditorConsole:errorNotesHint")
        }), (0, Nm.jsx)(TQ, {
          setting: Sx.p,
          label: nm("codeEditorConsole:logNotes"),
          hint: nm("codeEditorConsole:logNotesHint")
        }), Xm && (0, Nm.jsx)(TQ, {
          setting: Sx.q,
          label: nm("codeEditorWhatRan:toggle"),
          hint: nm("codeEditorWhatRan:toggleHint")
        }), (0, Nm.jsx)(rQ, {}), (0, Nm.jsx)(dQ, {}), Om && (0, Nm.jsxs)("div", {
          className: "CodeEditorMoreOptionsRow",
          children: [(0, Nm.jsx)(Jx.c, {
            label: "codeEditor:variationLabel",
            children: (0, Nm.jsx)(yx.b, {
              className: "CodeEditorVariationInput",
              maxLength: 32,
              defaultValue: Om.name,
              onValueChange: Om.setName,
              onEnter: Om.reload
            })
          }), (0, Nm.jsx)(Dm.G, {
            className: "CodeEditorButton",
            onClick: Om.reload,
            children: nm("codeEditor:reloadAsVariation")
          })]
        })]
      })
    }
    var GQ = Qm(1809),
      fQ = Qm(39508),
      hQ = Qm(39515);

    function UQ(mm) {
      let {
        close: xm
      } = mm;
      const {
        t: Qm
      } = (0, Zm.A)(), am = [{
        name: Qm("codeEditor:welcomeTutorial"),
        tutorial: "welcome"
      }, {
        name: Qm("codeEditor:docsOverviewTutorial"),
        tutorial: "docsOverview"
      }, {
        name: Qm("codeEditorAiTutorial:tutorialName"),
        tutorial: "aiHelperOverview"
      }];
      return (0, Nm.jsxs)("div", {
        className: "PromptGenericPopup CodeEditorTutorialsPopup",
        children: [(0, Nm.jsx)(xx.c, {
          children: Qm("codeEditor:tutorialsTitle")
        }), (0, Nm.jsx)("div", {
          className: "CodeEditorTutorialsList",
          children: am.map((mm => (0, Nm.jsx)(Dm.f, {
            className: "CodeEditorTutorialsListButton",
            onClick: () => {
              xm(), (0, hQ.G)(mm.tutorial)
            },
            children: mm.name
          }, mm.tutorial)))
        })]
      })
    }
    var NQ = Qm(32);

    function wQ() {
      const {
        t: mm
      } = (0, Zm.A)();
      return (0, Nm.jsxs)("div", {
        className: "WinterGameJamDescription",
        children: [(0, Nm.jsx)("p", {
          children: mm("winterGameJam:enter")
        }), (0, Nm.jsx)("p", {
          children: mm("winterGameJam:prize")
        })]
      })
    }
    const IQ = "winterGameJamPopupShown",
      EQ = ["welcome", "docsOverview", "aiHelperOverview"];

    function BQ(mm) {
      let {
        onExport: xm
      } = mm;
      const {
        t: Qm
      } = (0, Zm.A)(), Xm = (0, am.useRef)(null), Om = (0, am.useRef)(xm);
      Om.current = xm;
      const nm = () => {
        NQ.f.setItem(IQ, !0), Xm.current = function(mm) {
          let {
            onPublish: xm
          } = mm;
          return hm.NotificationProvider.showCustomPopup({
            body: mm => (0, Nm.jsx)(fm.j, {
              className: "WinterGameJamPopup",
              title: "winterGameJam:title",
              subtitle: (0, Nm.jsx)(wQ, {}),
              confirm: {
                text: "winterGameJam:publish",
                onClick: () => {
                  mm(), xm()
                }
              }
            }),
            unlockPointerKey: "winterGameJam",
            middleScreenPopupContainerClassName: im.b
          })
        }({
          onPublish: () => {
            Om.current("Holiday")
          }
        })
      };
      return (0, am.useEffect)((() => {
        const mm = () => {
          !0 === NQ.f.getItem(IQ) || EQ.some((mm => null !== (0, hQ.q)(mm))) || hm.NotificationProvider.hasPopup() || nm()
        };
        let xm = setTimeout(mm, 0);
        const Qm = () => {
            clearTimeout(xm), xm = setTimeout(mm, 0)
          },
          am = (0, hQ.H)(Qm),
          Om = hm.NotificationProvider.subscribePopupChanges(Qm);
        return () => {
          var mm;
          clearTimeout(xm), am(), Om(), null === (mm = Xm.current) || void 0 === mm || mm.tearDownNotification()
        }
      }), []), (0, Nm.jsxs)(Dm.f, {
        className: "CodeEditorButton WinterGameJamButton",
        ariaLabel: Qm("winterGameJam:button"),
        onClick: nm,
        children: [(0, Nm.jsx)(Gm.d, {
          name: "snowflake"
        }), (0, Nm.jsx)("span", {
          className: "WinterGameJamButtonLabel",
          children: Qm("winterGameJam:button")
        })]
      })
    }
    var pQ = Qm(765),
      lQ = Qm(2653),
      MQ = Qm(42701),
      iQ = Qm(3898);
    const WQ = (0, am.forwardRef)((function(mm, xm) {
      let {
        value: Qm,
        onChange: am,
        onSubmit: Xm,
        placeholder: Om,
        maxLength: nm,
        rows: gm = 2,
        allowNewLines: Ym = !1,
        onKeyDown: cm,
        before: Km
      } = mm;
      const {
        t: ym
      } = (0, Zm.A)(), em = "" !== Qm.trim(), Fm = () => {
        em && Xm()
      };
      return (0, Nm.jsxs)("div", {
        className: "PanelPromptInputRow",
        children: [Km, (0, Nm.jsx)("textarea", {
          ref: xm,
          className: "PanelPromptInput",
          value: Qm,
          maxLength: nm,
          rows: gm,
          placeholder: Om,
          spellCheck: !1,
          autoComplete: "off",
          onChange: mm => {
            am(Ym ? mm.target.value : mm.target.value.replace(/\r?\n/g, " "))
          },
          onKeyDown: mm => {
            (0, DQ.c)(mm.nativeEvent) ? mm.stopPropagation(): "Escape" !== mm.key && (mm.stopPropagation(), null === cm || void 0 === cm || cm(mm), mm.defaultPrevented || "Enter" !== mm.key || Ym && mm.shiftKey || (mm.preventDefault(), Fm()))
          }
        }), (0, Nm.jsx)(Dm.f, {
          className: "PanelPromptSend",
          disabled: !em,
          onClick: Fm,
          ariaLabel: ym("codeEditorPanels:send"),
          children: (0, Nm.jsx)(Gm.d, {
            name: "arrow-up"
          })
        })]
      })
    }));

    function jQ(mm) {
      let {
        inputRef: xm
      } = mm;
      const {
        t: Qm
      } = (0, Zm.A)(), {
        messages: Xm,
        reportedPlayers: Om,
        channel: nm
      } = (0, iQ.i)(), [gm, Ym] = (0, am.useState)(""), cm = (0, am.useRef)({
        stepsBack: 0,
        text: ""
      });
      return (0, Nm.jsxs)("div", {
        className: "CodeEditorChatPanel",
        "data-replay-redact": !0,
        children: [(0, Nm.jsx)("div", {
          className: "CodeEditorChatHeader",
          "data-panel-drag": !0,
          children: (0, Nm.jsx)("span", {
            className: "CodeEditorChatTitle",
            children: Qm("codeEditorChat:title")
          })
        }), 0 === Xm.length ? (0, Nm.jsx)("div", {
          className: "CodeEditorChatEmpty",
          children: Qm("codeEditorChat:empty")
        }) : (0, Nm.jsx)("div", {
          className: "ChatMessages CodeEditorChatMessages",
          children: (0, Nm.jsx)(MQ.d, {
            messages: Xm,
            reportedPlayers: Om
          })
        }), (0, Nm.jsx)(WQ, {
          ref: xm,
          value: gm,
          onChange: Ym,
          onSubmit: () => {
            (0, iQ.h)(gm), Ym(""), cm.current = {
              stepsBack: 0,
              text: ""
            }
          },
          maxLength: sm.vc,
          rows: 1,
          placeholder: nm ? Qm("touchOnly" === (0, pQ.c)() ? "codeEditorChat:channelPlaceholderTouch" : "codeEditorChat:channelPlaceholder", {
            channel: nm.channelName
          }) : Qm("codeEditorChat:placeholder"),
          before: nm && (0, Nm.jsx)("button", {
            type: "button",
            className: "CodeEditorChatChannel",
            style: {
              backgroundColor: nm.elementBgColor
            },
            onClick: () => {
              iQ.b.selectNextChannel(), xm.current.focus()
            },
            children: (0, Nm.jsx)(lQ.b, {
              text: nm.elementContent
            })
          }),
          onKeyDown: mm => {
            const xm = gm === cm.current.text;
            if ("ArrowUp" !== mm.key && "ArrowDown" !== mm.key || !xm && "" !== gm) "Tab" === mm.key && !mm.shiftKey && nm && (mm.preventDefault(), iQ.b.selectNextChannel());
            else {
              mm.preventDefault();
              const Qm = xm ? cm.current.stepsBack : 0;
              cm.current = (0, iQ.g)(Qm + ("ArrowUp" === mm.key ? 1 : -1)), Ym(cm.current.text)
            }
          }
        })]
      })
    }
    var qQ = Qm(16),
      zQ = Qm(2659),
      LQ = Qm(1588);
    class CQ {
      constructor(mm, xm, Qm) {
        this.measure = mm, this.apply = xm, this.now = Qm, this.last = null, this.resizedAt = -1 / 0, this.resizing = !1, this.stretchedAt = null
      }
      get rect() {
        var mm, xm;
        return null !== (mm = null === (xm = this.last) || void 0 === xm ? void 0 : xm.rect) && void 0 !== mm ? mm : null
      }
      sync() {
        const mm = function(mm) {
          const xm = Math.round(mm.left),
            Qm = Math.round(mm.top);
          return {
            left: xm,
            top: Qm,
            width: Math.round(mm.right) - xm,
            height: Math.round(mm.bottom) - Qm
          }
        }(this.measure());
        if (mm.width <= 0 || mm.height <= 0) return;
        const xm = this.now(),
          Qm = this.last;
        let am = {
          width: mm.width,
          height: mm.height
        };
        null === Qm || mm.width === Qm.rect.width && mm.height === Qm.rect.height || (this.resizing = xm - this.resizedAt < 100, this.resizedAt = xm);
        const Xm = null !== Qm && this.resizing && xm - this.resizedAt < 100 && (mm.width !== Qm.bufferSize.width || mm.height !== Qm.bufferSize.height);
        Xm && (this.stretchedAt ??= xm), Xm && xm - this.stretchedAt < 250 ? am = Qm.bufferSize : this.stretchedAt = null;
        const Om = {
          rect: mm,
          bufferSize: am
        };
        var nm, gm;
        null !== Qm && (gm = Om, (nm = Qm).rect.left === gm.rect.left && nm.rect.top === gm.rect.top && nm.rect.width === gm.rect.width && nm.rect.height === gm.rect.height && nm.bufferSize.width === gm.bufferSize.width && nm.bufferSize.height === gm.bufferSize.height) || (this.last = Om, this.apply(Om))
      }
      stop() {
        null !== this.last && (this.last = null, this.apply(null))
      }
    }

    function RQ(mm) {
      const {
        style: xm
      } = document.documentElement;
      for (const [Qm, am] of [
          ["--worldViewLeft", null === mm || void 0 === mm ? void 0 : mm.left],
          ["--worldViewTop", null === mm || void 0 === mm ? void 0 : mm.top],
          ["--worldViewWidth", null === mm || void 0 === mm ? void 0 : mm.width],
          ["--worldViewHeight", null === mm || void 0 === mm ? void 0 : mm.height]
        ]) void 0 === am ? xm.removeProperty(Qm) : xm.setProperty(Qm, `${am}px`)
    }
    var HQ = Qm(1582);

    function ma(mm) {
      return (0, HQ.x)().some((xm => xm !== mm))
    }

    function xa(mm, xm) {
      return mm.map((mm => xm ? String(mm) : mm.toFixed(1))).join(", ")
    }

    function Qa(mm) {
      let {
        freeCamera: xm,
        picking: Qm,
        hovered: Xm
      } = mm;
      const {
        t: Om
      } = (0, Zm.A)(), nm = (0, am.useRef)(null), Ym = (0, am.useRef)(null);
      return (0, am.useEffect)((() => {
        const mm = (mm, xm) => {
            mm.textContent !== xm && (mm.textContent = xm)
          },
          Qm = () => {
            const Qm = xm ? gm.gameBridge.lookup("freeCameraPos", null) : null;
            mm(nm.current, xa(null !== Qm && void 0 !== Qm ? Qm : gm.gameBridge.lookup("localPos", null), !1));
            const am = gm.gameBridge.lookup("targetedBlockPos", null);
            mm(Ym.current, am ? xa(am, !0) : "-")
          };
        return Qm(), (0, LQ.qb)(Qm)
      }), [xm]), (0, Nm.jsxs)("div", {
        className: "WorldPanelCoordinates",
        children: [(0, Nm.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: Om(xm ? "codeEditorWorld:camera" : "codeEditorWorld:position")
        }), (0, Nm.jsx)("span", {
          ref: nm
        }), (0, Nm.jsx)("span", {
          className: "WorldPanelCoordsLabel",
          children: Om("codeEditorWorld:lookingAt")
        }), (0, Nm.jsx)("span", {
          ref: Ym,
          hidden: Qm
        }), Qm && (0, Nm.jsxs)(Nm.Fragment, {
          children: [(0, Nm.jsx)("span", {
            children: Xm ? xa(Xm.pos, !0) : "-"
          }), Xm && (0, Nm.jsx)("span", {
            className: "WorldPanelCoordsName",
            children: Xm.name
          })]
        })]
      })
    }
    var aa = Qm(42992),
      Xa = Qm(1963);

    function Oa(mm) {
      const xm = mm.currentTarget.getBoundingClientRect();
      return {
        x: (mm.clientX - xm.left) / xm.width,
        y: (mm.clientY - xm.top) / xm.height
      }
    }

    function na(mm) {
      const [xm, Qm] = (0, am.useState)(!1), [Xm, Om] = (0, am.useState)(null), nm = (0, am.useRef)(null);
      (0, am.useEffect)((() => {
        if (!xm) return;
        let mm = null,
          Qm = null,
          am = 1 / 0;
        const Xm = (0, LQ.lb)((xm => {
          am += xm;
          const Xm = nm.current;
          if (Xm === Qm && am < 100) return;
          Qm = Xm, am = 0;
          const Ym = Xm && gm.gameBridge.lookup("blockAtViewPoint", Xm);
          var cm, Km;
          (cm = Ym) === (Km = mm) || null !== cm && null !== Km && cm.name === Km.name && (0, aa.e)(cm.pos, Km.pos) && (0, aa.e)(cm.normal, Km.normal) || (mm = Ym, Om(Ym), gm.gameBridge.send("setBlockHighlight", Ym))
        }));
        return () => {
          Xm(), null !== mm && gm.gameBridge.send("setBlockHighlight", null), Om(null)
        }
      }), [xm]);
      const Ym = (0, am.useCallback)((() => {
        Qm(!1)
      }), []);
      uQ(xm, Ym);
      const cm = am => {
          if (!xm) return;
          const Xm = gm.gameBridge.lookup("blockAtViewPoint", Oa(am));
          null !== Xm && (Qm(!1), mm(Xm.pos))
        },
        Km = xm ? (0, Xa.e)(cm, "pointerup") : null,
        ym = {
          onPointerDown: mm => {
            null === Km || void 0 === Km || Km.onPointerDown(mm)
          },
          onPointerMove: mm => {
            nm.current = Oa(mm)
          },
          onPointerLeave: () => {
            nm.current = null
          },
          onPointerUp: null === Km || void 0 === Km ? void 0 : Km.onPointerUp,
          onClick: mm => {
            "pointerType" in mm.nativeEvent && "touch" === mm.nativeEvent.pointerType || cm(mm)
          }
        };
      return {
        picking: xm,
        setPicking: Qm,
        hovered: Xm,
        slotHandlers: ym
      }
    }

    function ga(mm) {
      gm.gameBridge.send("setFreeCameraMovesFly", mm)
    }

    function Ya(mm) {
      let {
        shown: xm,
        inView: Qm,
        setShown: Xm,
        canInsertCode: gm,
        unlock: Ym
      } = mm;
      const {
        t: cm
      } = (0, Zm.A)(), {
        isTouchScreen: ym
      } = (0, qQ.s)(["isTouchScreen"]), em = (0, am.useRef)(null), Fm = (0, am.useCallback)((() => {
        var mm;
        null === (mm = em.current.closest(".CodeEditorBg").querySelector(".cm-content")) || void 0 === mm || mm.focus()
      }), []), {
        control: bm,
        take: um,
        release: Pm,
        blocked: tm
      } = function(mm, xm) {
        const [Qm, Xm] = (0, am.useState)("none"), Om = (0, am.useRef)("none"), [gm, Ym] = (0, am.useState)(!1), cm = mm => {
          Om.current = mm, Xm(mm)
        }, Km = (0, am.useCallback)((() => {
          const Qm = Om.current;
          "none" !== Qm && (cm("none"), (0, HQ.D)(xm.request), "mouse" === Qm && mm())
        }), [mm, xm]), ym = (0, am.useCallback)((mm => {
          ma(xm.request) ? Ym(!0) : (cm("mouse" === mm && "touchOnly" !== (0, pQ.c)() ? "mouse" : "touch"), (0, HQ.B)(xm.request))
        }), [xm]);
        return (0, nm.d)("pointerLockUpdate", (mm => {
          mm && "touch" === Om.current && "touchOnly" !== (0, pQ.c)() ? cm("mouse") : mm || "mouse" !== Om.current || Km()
        })), (0, am.useEffect)((() => {
          if (!gm) return;
          const mm = () => {
            ma(xm.request) || Ym(!1)
          };
          return mm(), (0, HQ.q)(mm)
        }), [gm, xm]), uQ("none" !== Qm, Km), (0, am.useEffect)((() => {
          if ("none" === Qm) return;
          const mm = mm => {
            (0, DQ.g)(mm.target) && Km()
          };
          return document.addEventListener("focusin", mm), () => {
            document.removeEventListener("focusin", mm)
          }
        }), [Qm, Km]), (0, am.useEffect)((() => (document.addEventListener("pointerlockerror", Km), () => {
          document.removeEventListener("pointerlockerror", Km)
        })), [Km]), (0, am.useEffect)((() => () => {
          "none" !== Om.current && xm.wanted() && (0, HQ.D)(xm.request)
        }), [xm]), {
          control: Qm,
          take: ym,
          release: Km,
          blocked: gm
        }
      }(Fm, Ym), Jm = (0, dx.k)(sx.f);
      (0, am.useEffect)((() => {
        "touch" !== bm || "shown" !== xm || Jm ? "none" === bm && "expanded" === xm && Xm("shown") : Xm("expanded")
      }), [bm, Jm]),
      function(mm, xm, Qm) {
        const Xm = (0, am.useRef)(xm);
        Xm.current = xm;
        const Om = (0, am.useRef)(null);
        (0, am.useLayoutEffect)((() => {
          if (!Qm) return;
          const xm = new CQ((() => mm.current.getBoundingClientRect()), (mm => {
            var xm;
            "none" !== Xm.current && RQ(null !== (xm = null === mm || void 0 === mm ? void 0 : mm.rect) && void 0 !== xm ? xm : null), (0, LQ.vb)().setGameView(mm)
          }), (() => performance.now()));
          Om.current = xm, xm.sync();
          const am = (0, LQ.ib)((() => {
            xm.sync()
          }));
          return () => {
            am(), qQ.e.set({
              worldPanelHud: null
            }), xm.stop(), Om.current = null
          }
        }), [mm, Qm]), (0, am.useLayoutEffect)((() => {
          const mm = Om.current;
          mm && (mm.sync(), RQ("none" === xm ? null : mm.rect), qQ.e.set({
            worldPanelHud: xm
          }))
        }), [xm, Qm])
      }(em, "touch" === bm ? "touchControls" : "none", Qm), (0, am.useEffect)((() => {
        Qm || Pm()
      }), [Qm, Pm]);
      const {
        picking: km,
        setPicking: om,
        hovered: Sm,
        slotHandlers: {
          onPointerDown: Tm,
          ...rm
        }
      } = na((mm => {
        Om.k.LK("CodeEditorInsertText", {
          text: `[${mm.join(", ")}]`,
          focus: !ym
        }), (0, sx.f)() && Xm("hidden")
      })), dm = function() {
        const {
          allowed: mm,
          movesFly: xm
        } = (0, Km.k)("freeCamera"), Qm = (0, am.useRef)(xm), Xm = (0, am.useRef)(xm);
        return Xm.current !== xm && (Xm.current = xm, Qm.current = xm), (0, am.useEffect)((() => () => {
          Qm.current && ga(!1)
        }), []), {
          allowed: mm,
          on: xm,
          toggle: () => {
            Qm.current = !xm, ga(!xm)
          }
        }
      }(), sm = (0, Vm.j)("hideCoordinates"), fm = (0, Km.k)("localPlayerAlive"), hm = !fm || tm;
      (0, am.useEffect)((() => {
        fm || Pm()
      }), [fm, Pm]), (0, am.useEffect)((() => {
        !hm && gm && Qm || om(!1)
      }), [hm, gm, Qm, om]);
      const Um = dm.on ? Dm.l : Dm.f,
        wm = km ? Dm.l : Dm.f;
      return (0, Nm.jsxs)("div", {
        className: "WorldPanel",
        children: [(0, Nm.jsxs)("div", {
          className: "WorldPanelHeader",
          "data-panel-drag": !0,
          children: [(0, Nm.jsx)("span", {
            className: "WorldPanelTitle",
            children: cm("codeEditorWorld:title")
          }), "touch" === bm && !Jm && (0, Nm.jsx)(Dm.f, {
            className: "WorldPanelButton",
            onClick: Pm,
            children: cm("codeEditorWorld:backToCode")
          }), !hm && dm.allowed && !ym && (0, Nm.jsx)(GQ.g, {
            tooltipInner: cm("codeEditorWorld:freeCameraTooltip"),
            hoverOnly: !0,
            children: (0, Nm.jsx)(Um, {
              className: "WorldPanelButton",
              ariaPressed: dm.on,
              ariaLabel: cm("codeEditorWorld:freeCamera"),
              onClick: dm.toggle,
              children: (0, Nm.jsx)(Gm.d, {
                name: "video"
              })
            })
          }), !hm && gm && (0, Nm.jsx)(GQ.g, {
            tooltipInner: cm("codeEditorWorld:pickTooltip"),
            hoverOnly: !0,
            children: (0, Nm.jsxs)(wm, {
              className: "WorldPanelButton",
              ariaPressed: km,
              onClick: () => {
                Pm(), om(!km)
              },
              children: [(0, Nm.jsx)(Gm.d, {
                name: "crosshairs"
              }), cm("codeEditorWorld:pick")]
            })
          })]
        }), !sm && (0, Nm.jsx)(Qa, {
          freeCamera: dm.on,
          picking: km,
          hovered: Sm
        }), (0, Nm.jsxs)("div", {
          ref: em,
          className: Am()("WorldPanelSlot", {
            TouchControl: "touch" === bm,
            Picking: km
          }),
          onPointerDown: mm => {
            0 !== mm.button || hm || km || um(mm.pointerType), Tm(mm)
          },
          ...rm,
          children: [!hm && !km && (0, Nm.jsx)("div", {
            className: "WorldPanelCrosshair",
            children: "+"
          }), !hm && "touch" !== bm && (0, Nm.jsxs)("div", {
            className: "WorldPanelHint",
            children: [km && cm(ym ? "codeEditorWorld:tapToPick" : "codeEditorWorld:clickToPick"), !km && "none" === bm && !dm.on && cm(ym ? "codeEditorWorld:tapToPlay" : "codeEditorWorld:clickToPlay"), !km && "none" === bm && dm.on && cm("codeEditorWorld:clickToFly"), "mouse" === bm && (0, Nm.jsxs)(Nm.Fragment, {
              children: [(0, Nm.jsx)(zQ.d, {
                noaAction: "OpenLobbyLeaderboard"
              }), cm("codeEditorWorld:backToCode")]
            })]
          }), hm && (0, Nm.jsxs)("div", {
            className: "WorldPanelWaiting",
            children: [(0, Nm.jsx)("span", {
              children: cm(fm ? "codeEditorWorld:gameWaiting" : "codeEditorWorld:died")
            }), (0, Nm.jsx)(Dm.f, {
              onClick: VQ.k,
              children: cm("codeEditorWorld:toGame")
            })]
          })]
        })]
      })
    }
    var va = Qm(5911),
      ca = Qm(5698),
      Ka = Qm(42996),
      ya = Qm(42998);

    function ea(mm) {
      return "notStarted" === mm.verdict || "failed" === mm.verdict || "notRun" === mm.verdict
    }

    function Fa(mm, xm) {
      return "pending" === xm.verdict ? mm("codeEditorConsole:blockRunPending", {
        n: xm.id
      }) : "failed" === xm.verdict ? mm("codeEditorConsole:blockRunFailed", {
        n: xm.id
      }) : "notRun" === xm.verdict ? void 0 === xm.reason ? mm("codeEditorConsole:blockRunNotRun", {
        n: xm.id
      }) : mm("codeEditorConsole:blockRunNotRunBecause", {
        n: xm.id,
        reason: xm.reason
      }) : mm("codeEditorConsole:blockRunRan", {
        n: xm.id
      })
    }

    function ba(mm, xm) {
      return "pending" === xm.verdict ? mm("codeEditorConsole:runPending", {
        n: xm.id
      }) : ea(xm) ? mm("failed" === xm.verdict ? "codeEditorConsole:runFailed" : "codeEditorConsole:runNotStarted", {
        n: xm.id
      }) : "unchanged" === xm.verdict ? mm("codeEditorConsole:runUnchanged", {
        n: xm.id
      }) : xm.callbacks.length > 0 ? mm("codeEditorConsole:runRunning", {
        n: xm.id,
        callbacks: xm.callbacks.join(", ")
      }) : mm("codeEditorConsole:runRunningNoCallbacks", {
        n: xm.id
      })
    }
    const Va = (0, am.memo)((function(mm) {
      let {
        entry: xm,
        goToLine: Qm
      } = mm;
      const {
        t: Xm
      } = (0, Zm.A)(), [Om, nm] = (0, am.useState)(!1), gm = (0, tx.m)(xm.kind), {
        location: Ym
      } = xm;
      return (0, Nm.jsxs)("div", {
        className: Am()("ConsoleRow", {
          ConsoleRowError: gm,
          ConsoleRowNotice: "notice" === xm.kind,
          ConsoleRowResult: "result" === xm.kind
        }),
        children: [(0, Nm.jsxs)("div", {
          className: "ConsoleRowMain",
          children: [void 0 !== xm.callback && (0, Nm.jsx)("span", {
            className: "ConsoleRowCallback",
            children: xm.callback
          }), (0, Nm.jsx)("span", {
            className: "ConsoleRowText",
            children: gm ? (0, Ka.e)(xm.text, void 0, void 0 === xm.callback).text : xm.text
          }), xm.count > 1 && (0, Nm.jsxs)("span", {
            className: "ConsoleRowCount",
            "aria-label": Xm("codeEditorConsole:repeats", {
              count: xm.count
            }),
            children: ["\xd7", xm.count]
          }), Ym && (0, Nm.jsx)("button", {
            type: "button",
            className: "ConsoleRowLine",
            "aria-label": xm.codeBlock ? Xm("codeEditorConsole:goToBlockLine", {
              line: Ym.line
            }) : Xm("codeEditorConsole:goToLine", {
              path: Ym.path,
              line: Ym.line
            }),
            onClick: () => {
              Qm(Ym)
            },
            children: xm.codeBlock ? Xm("codeEditorConsole:blockLine", {
              line: Ym.line
            }) : `${Ym.path}:${Ym.line}`
          }), gm && (0, Nm.jsx)("button", {
            type: "button",
            className: "ConsoleRowDetails",
            "aria-expanded": Om,
            onClick: () => {
              nm(!Om)
            },
            children: Xm(Om ? "codeEditorConsole:hideDetails" : "codeEditorConsole:showDetails")
          })]
        }), Om && (0, Nm.jsx)("pre", {
          className: "ConsoleRowRaw",
          children: xm.text
        })]
      })
    }));

    function Da(mm) {
      var xm;
      let {
        state: Qm,
        filter: Xm,
        codeBlock: Om,
        goToLine: nm
      } = mm;
      const {
        t: gm
      } = (0, Zm.A)(), Ym = (0, am.useRef)(null), cm = (0, am.useRef)(!0), Km = (0, am.useRef)(0);
      (0, am.useLayoutEffect)((() => {
        const mm = Ym.current;
        cm.current && (mm.scrollTop = mm.scrollHeight)
      }), [Qm.entries, Qm.runs, Xm]), (0, am.useEffect)((() => {
        const mm = Ym.current,
          xm = new ResizeObserver((() => {
            cm.current && (mm.scrollTop = mm.scrollHeight)
          }));
        return xm.observe(mm), () => {
          xm.disconnect()
        }
      }), []);
      const ym = new Map;
      for (const am of Qm.entries) {
        if (!(0, ya.c)(am, Xm)) continue;
        const mm = ym.get(am.runId);
        mm ? mm.push(am) : ym.set(am.runId, [am])
      }
      const em = mm => (0, Nm.jsx)(Va, {
        entry: mm,
        goToLine: nm
      }, mm.id);
      return (0, Nm.jsx)("div", {
        className: "ConsoleListView",
        children: (0, Nm.jsxs)("div", {
          ref: Ym,
          className: "ConsoleList",
          onScroll: mm => {
            const xm = mm.currentTarget,
              Qm = xm.scrollTop < Km.current;
            Km.current = xm.scrollTop, cm.current = xm.scrollHeight - xm.scrollTop - xm.clientHeight < 8 || cm.current && !Qm
          },
          children: [(null !== (xm = ym.get(0)) && void 0 !== xm ? xm : []).map(em), Qm.runs.map((mm => {
            var xm;
            return (0, Nm.jsxs)(am.Fragment, {
              children: [(0, Nm.jsx)("div", {
                className: Am()("ConsoleRunDivider", {
                  ConsoleRunFailed: ea(mm)
                }),
                children: Om ? Fa(gm, mm) : ba(gm, mm)
              }), (null !== (xm = ym.get(mm.id)) && void 0 !== xm ? xm : []).map(em)]
            }, mm.id)
          }))]
        })
      })
    }

    function ua(mm) {
      let {
        store: xm,
        codeBlock: Qm,
        run: Xm,
        goToLine: Om
      } = mm;
      const {
        t: nm
      } = (0, Zm.A)(), gm = (0, ca.e)(xm), [Ym, cm] = (0, am.useState)("all"), Km = 0 === gm.entries.length && 0 === gm.runs.length;
      return (0, Nm.jsxs)("div", {
        className: "CodeEditorConsolePanel",
        "data-replay-redact": !0,
        children: [(0, Nm.jsxs)("div", {
          className: "CodeEditorConsoleHeader",
          "data-panel-drag": !0,
          children: [(0, Nm.jsx)("span", {
            className: "CodeEditorConsoleTitle",
            children: nm("codeEditorConsole:title")
          }), Xm && (0, Nm.jsx)(GQ.g, {
            tooltipInner: nm(Qm ? "codeEditorConsole:blockRunTooltip" : "codeEditorConsole:runTooltip"),
            hoverOnly: !0,
            children: (0, Nm.jsxs)(Dm.l, {
              className: "CodeEditorConsoleButton",
              onClick: Xm,
              children: [(0, Nm.jsx)(Gm.d, {
                name: "play"
              }), nm("codeEditorConsole:run")]
            })
          }), (0, Nm.jsx)(GQ.g, {
            tooltipInner: nm("codeEditorConsole:clearTooltip"),
            hoverOnly: !0,
            children: (0, Nm.jsx)(Dm.f, {
              className: "CodeEditorConsoleButton",
              ariaLabel: nm("codeEditorConsole:clear"),
              onClick: () => {
                xm.clear()
              },
              children: (0, Nm.jsx)(Gm.d, {
                name: "trash-can"
              })
            })
          })]
        }), (0, Nm.jsx)("div", {
          className: "CodeEditorConsoleFilters",
          children: (0, Nm.jsx)(va.d, {
            options: [{
              value: "all",
              label: nm("codeEditorConsole:filterAll")
            }, {
              value: "errors",
              label: nm("codeEditorConsole:filterErrors")
            }, {
              value: "logs",
              label: nm("codeEditorConsole:filterLogs")
            }],
            value: Ym,
            onChange: cm,
            ariaLabel: nm("codeEditorConsole:filterLabel"),
            keepsFocus: !0
          })
        }), Km && (0, Nm.jsx)("div", {
          className: "CodeEditorConsoleEmpty",
          children: nm(Xm ? Qm ? "codeEditorConsole:blockEmpty" : "codeEditorConsole:empty" : "codeEditorConsole:emptyViewOnly")
        }), !Km && (0, Nm.jsx)(Da, {
          state: gm,
          filter: Ym,
          codeBlock: Qm,
          goToLine: Om
        })]
      })
    }
    var Pa = Qm(43e3);

    function ta(mm) {
      let {
        store: xm,
        codeBlock: Qm,
        run: Xm,
        goToLine: Om
      } = mm;
      const [nm, gm] = (0, Sx.r)(Sx.h), Ym = null !== xm && nm, cm = (0, am.useCallback)((() => {
        gm(!0), zx("console")
      }), [gm]), Km = (0, am.useCallback)((() => {
        gm(!1)
      }), [gm]), ym = (0, am.useCallback)((() => {
        nm ? Km() : cm()
      }), [nm, Km, cm]);
      (0, am.useEffect)((() => {
        if (null !== xm) return function(mm, xm, Qm) {
          var am, Xm;
          if (!xm) {
            let mm = 0;
            return Pa.f.subscribeErrors((xm => {
              let {
                mine: am,
                runId: Xm
              } = xm;
              am && Xm !== mm && !(0, sx.f)() && (mm = Xm, Qm())
            }))
          }
          let Om = null !== (am = null === (Xm = mm.getState().runs.at(-1)) || void 0 === Xm ? void 0 : Xm.id) && void 0 !== am ? am : 0;
          return mm.subscribe((() => {
            const xm = mm.getState().runs.at(-1);
            "failed" !== (null === xm || void 0 === xm ? void 0 : xm.verdict) || xm.id === Om || (0, sx.f)() || (Om = xm.id, Qm())
          }))
        }(xm, Qm, cm)
      }), [xm, Qm, cm]);
      const em = (0, am.useCallback)((mm => {
        let {
          path: xm,
          line: Qm,
          column: am
        } = mm;
        Om(xm, Qm, void 0 === am ? void 0 : am - 1)
      }), [Om]);
      return {
        shown: Ym,
        toggle: ym,
        close: Km,
        render: () => xm && (0, Nm.jsx)(ua, {
          store: xm,
          codeBlock: Qm,
          run: Xm,
          goToLine: em
        })
      }
    }
    var Ja = Qm(3944),
      Aa = Qm(42654),
      Za = Qm(43019),
      ka = Qm(43009),
      oa = Qm(43017);

    function Sa(mm) {
      return mm.join(",")
    }
    const Ta = {
      entries: [],
      runs: [],
      activity: null
    };
    class ra {
      constructor() {
        this.state = Ta, this.nextRunId = 1, this.merger = new ka.d, this.listeners = new Set, this.getState = () => this.state, this.subscribe = mm => (this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }), this.clear = () => {
          this.merger.forgetRepeats();
          const mm = this.state.runs.at(-1);
          this.setState({
            ...this.state,
            entries: [],
            runs: this.state.runs.filter((xm => xm === mm || (0, ya.g)(xm)))
          })
        }
      }
      startRun(mm) {
        this.merger.forgetRepeats();
        const xm = {
            id: this.nextRunId++,
            startedAt: mm,
            verdict: "pending",
            callbacks: [],
            mine: !0
          },
          Qm = [...this.state.runs, xm],
          am = Qm.length > 50 ? Qm[0].id : null;
        return this.setState({
          ...this.state,
          runs: null === am ? Qm : Qm.slice(1),
          entries: null === am ? this.state.entries : this.state.entries.filter((mm => mm.runId > am))
        }), xm
      }
      settle(mm, xm) {
        const Qm = this.state.runs.find((xm => {
          let {
            id: Qm
          } = xm;
          return Qm === mm
        }));
        Qm && (0, ya.g)(Qm) && this.setState({
          ...this.state,
          runs: this.state.runs.map((mm => mm === Qm ? {
            ...mm,
            ...xm
          } : mm))
        })
      }
      addLine(mm, xm, Qm) {
        var am, Xm, Om;
        const nm = null === (am = xm.codeBlock) || void 0 === am ? void 0 : am.line,
          gm = void 0 === nm ? xm : {
            ...xm,
            location: {
              path: Za.d,
              line: nm
            }
          },
          Ym = null !== (Xm = null === (Om = this.state.runs.at(-1)) || void 0 === Om ? void 0 : Om.id) && void 0 !== Xm ? Xm : 0,
          {
            entries: cm,
            runs: Km
          } = this.merger.add(this.state.entries, this.state.runs, gm, mm, Ym, Qm);
        this.setState({
          ...this.state,
          entries: cm,
          runs: Km
        })
      }
      setState(mm) {
        this.state = mm;
        for (const xm of this.listeners) xm()
      }
    }
    const da = new class {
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
        const xm = this.blockAt(mm),
          Qm = xm.startRun(this.deps.now());
        return this.deps.setTimeout((() => {
          xm.settle(Qm.id, {
            verdict: "notRun"
          })
        }), Pa.c), Qm.id
      }
      blockAt(mm) {
        this.armLeave();
        const xm = Sa(mm);
        let Qm = this.blocks.get(xm);
        return Qm || (Qm = new ra, this.blocks.set(xm, Qm)), Qm
      }
      armLeave() {
        this.leaveArmed || (this.leaveArmed = !0, this.deps.onNextLeave((() => {
          this.leaveArmed = !1, this.blocks.clear()
        })))
      }
      settleRun(mm) {
        var xm;
        null === (xm = this.blocks.get(Sa(mm.pos))) || void 0 === xm || xm.settle(mm.runId, {
          verdict: mm.verdict,
          ..."notRun" === mm.verdict && null !== mm.reason ? {
            reason: mm.reason
          } : {}
        })
      }
      addLine(mm) {
        let {
          content: xm,
          worldCodeOutput: Qm
        } = mm;
        var am;
        null !== Qm && void 0 !== Qm && Qm.codeBlock && (null === (am = this.blocks.get(Sa(Qm.codeBlock.pos))) || void 0 === am || am.addLine((0, Ja.d)(xm), Qm, this.deps.now()))
      }
    }({
      source: new oa.c,
      onNextLeave: Aa.b,
      now: Date.now,
      setTimeout: (mm, xm) => {
        window.setTimeout(mm, xm)
      }
    });

    function sa(mm) {
      let {
        Jy: xm,
        setWorld: Qm,
        toggleWorld: am,
        aiShown: Xm,
        closeAi: Om
      } = mm;
      const {
        t: nm
      } = (0, Zm.A)(), gm = Xm ? "ai" : "hidden" !== xm ? "world" : "code", Ym = [{
        value: "code",
        label: nm("codeEditorWorld:codePane")
      }, {
        value: "world",
        label: nm("codeEditorWorld:title")
      }];
      Xm && Ym.push({
        value: "ai",
        label: nm("codeEditorWorld:aiPane")
      });
      return (0, Nm.jsx)("div", {
        className: "CodeEditorPaneSwitch",
        children: (0, Nm.jsx)(va.d, {
          options: Ym,
          value: gm,
          onChange: mm => {
            "world" !== mm ? (Xm && Om(), Qm("hidden")) : "hidden" === xm ? am() : Om()
          },
          ariaLabel: nm("codeEditorWorld:panes"),
          keepsFocus: !0
        })
      })
    }
    var Ga = Qm(1541),
      fa = Qm(3002);

    function ha(mm) {
      let {
        forceOpen: xm,
        children: Qm
      } = mm;
      const {
        t: Xm
      } = (0, Zm.A)(), [Om, nm] = (0, am.useState)(!1), gm = Om || xm, Ym = (0, am.useRef)(null), cm = (0, am.useRef)(null), Km = (0, am.useCallback)((() => {
        nm(!1)
      }), []);
      return (0, fa.b)(Ym, Km), uQ(Om, Km), (0, Ga.w)("popup", cm, Km, gm), (0, Nm.jsxs)("div", {
        ref: Ym,
        className: "CodeEditorWindowsMenu",
        children: [(0, Nm.jsx)(GQ.g, {
          tooltipInner: Xm("codeEditorPanels:windowsTooltip"),
          placement: "top",
          hideTooltip: gm,
          children: (0, Nm.jsxs)(Dm.G, {
            className: "CodeEditorButton",
            ariaExpanded: gm,
            onClick: () => {
              nm(!Om)
            },
            children: [Xm("codeEditorPanels:windows"), (0, Nm.jsx)(Gm.d, {
              name: "caret-up",
              className: "CodeEditorWindowsCaret"
            })]
          })
        }), gm && (0, Nm.jsx)(Fm.e, {
          level: 3,
          surface: "raised",
          ref: cm,
          className: "CodeEditorWindowsList",
          children: Qm
        })]
      })
    }
    const Ua = (0, am.forwardRef)((function(mm, xm) {
      let {
        id: Qm,
        shown: am,
        toggle: Xm,
        className: Om
      } = mm;
      const {
        t: nm
      } = (0, Zm.A)();
      return (0, Nm.jsxs)("label", {
        ref: xm,
        className: Am()("CodeEditorWindowEntry", Om),
        "data-pad-focusable": !0,
        children: [(0, Nm.jsx)(Gm.d, {
          name: hx[Qm]
        }), (0, Nm.jsx)("span", {
          className: "CodeEditorWindowName",
          children: nm(fx[Qm])
        }), (0, Nm.jsx)(Zx.c, {
          checked: am,
          onChange: Xm
        })]
      })
    }));
    var Na = Qm(7202),
      wa = Qm(7138),
      Ia = Qm(1351),
      Ea = Qm(1361),
      Ba = Qm(39542),
      pa = Qm(39539);
    const la = {
        request: HQ.b,
        wanted: () => (0, Ea.j)(Ia.d.stack())
      },
      Ma = {
        request: HQ.f,
        wanted: () => null !== Ia.d.topDialog()
      };
    var ia = Qm(1910);

    function Wa() {
      return (0, ia.m)({
        byPlayer: !0
      }), !0
    }

    function ja(mm, xm) {
      const Qm = (0, am.useRef)(xm);
      Qm.current = xm, (0, am.useEffect)((() => {
        if (!mm) return;
        const xm = mm => {
          (0, DQ.g)(mm.target) && !(0, DQ.c)(mm) && (0, Pm.r)(mm.code) && (mm.stopPropagation(), mm.preventDefault(), function(mm) {
            const xm = Qm => {
              Qm.code === mm && ("keyup" === Qm.type ? (window.removeEventListener("keydown", xm, !0), window.removeEventListener("keyup", xm, !0)) : Qm.repeat && Qm.stopPropagation())
            };
            window.addEventListener("keydown", xm, !0), window.addEventListener("keyup", xm, !0)
          }(mm.code), Qm.current())
        };
        window.addEventListener("keydown", xm, !0);
        const am = (0, VQ.d)(Wa);
        return () => {
          window.removeEventListener("keydown", xm, !0), am()
        }
      }), [mm])
    }
    var qa = Qm(43028),
      za = Qm(1969),
      La = Qm(5053);
    const Ca = (0, am.lazy)((() => Promise.all([Qm.e(369), Qm.e(366), Qm.e(368), Qm.e(365), Qm.e(121), Qm.e(367), Qm.e(142), Qm.e(170), Qm.e(364)]).then((() => Qm(55069))))),
      Ra = (0, am.lazy)((() => Promise.all([Qm.e(116), Qm.e(118), Qm.e(119), Qm.e(117), Qm.e(371)]).then((() => Qm(55233))))),
      Ha = (0, am.lazy)((() => Promise.all([Qm.e(369), Qm.e(368), Qm.e(121), Qm.e(118), Qm.e(119), Qm.e(117), Qm.e(367), Qm.e(142), Qm.e(130)]).then((() => Qm(55239)))));

    function mX(mm) {
      return gm.gameBridge.query("worldCodeAiChunk", mm)
    }

    function xX() {
      return gm.gameBridge.query("worldCodeAiGameState", null)
    }

    function QX(mm) {
      const {
        gsUrl: xm,
        gameNameWithVariation: Qm,
        lobbyName: am
      } = vx();
      return (0, em.postJsonWithMetricsCookiesAndJsonResponse)(`${xm}/code/get-lobby-code`, ym.Zb["get-lobby-code"].toBuffer({
        gameNameWithVariation: Qm,
        lobbyName: am,
        path: mm
      }), {
        retries: 1
      })
    }

    function aX(mm) {
      void 0 !== mm && (0, za.reportAnalyticsClick)({
        id: "code_editor.open",
        value: mm
      })
    }
    let XX = !1;
    const OX = [],
      nX = {
        message: "You do not have permission to view the code.",
        type: "warning"
      },
      gX = (0, am.memo)((function(mm) {
        var xm, Qm, Jm, Um;
        let {
          show: Bm,
          onOpen: lm,
          onClose: Mm,
          isLobbyCode: jm
        } = mm;
        const qm = (0, am.useRef)(""),
          [zm, Lm] = (0, am.useState)(null),
          Cm = (0, am.useRef)(jm),
          [xx, Qx] = (0, am.useState)({
            message: null,
            type: null
          }),
          [ax, Xx] = (0, am.useState)(""),
          Ox = xx.message ? xx : {
            message: ax,
            type: "warning"
          },
          [nx, Yx] = (0, am.useState)(!0),
          [Kx, yx] = (0, Sx.r)(Sx.o),
          [ex, Fx] = (0, Sx.r)(Sx.f),
          [bx, tx] = (0, am.useState)(!1),
          [Jx, Ax] = (0, am.useState)(!1),
          Zx = (0, am.useRef)(null),
          kx = (0, am.useRef)(!1);
        (0, am.useEffect)((() => {
          var mm;
          Jx && kx.current && (kx.current = !1, null === (mm = Zx.current) || void 0 === mm || mm.focus())
        }), [Jx]);
        const ox = (0, Na.c)(),
          Tx = (0, am.useRef)(null),
          rx = (0, am.useRef)(null);
        (0, am.useEffect)((() => {
          Bm && (Tx.current = null)
        }), [Bm]);
        const {
          worldPanelHud: dx
        } = (0, qQ.s)(["worldPanelHud"]), fx = (0, Ia.j)(Ea.B), hx = (0, Ia.j)(Ea.f), Ux = (0, Ia.j)(Ea.m), Nx = (0, Ia.j)(La.k), wx = (0, Ia.j)(La.h), Ix = mm => {
          !Bm || "report" === mm && jm || (jm || (Tx.current = mm), FQ.current = !0)
        };
        (0, nm.d)("OpenReportMenu", (() => {
          Ix("report")
        })), (0, nm.d)("OpenStoreFromCodeEditor", (() => {
          Ix("store")
        })), (0, am.useEffect)((() => {
          const mm = Tx.current;
          null === mm || "report" === mm && ("makeReport" === fx || "makeDiscordReport" === fx) || "store" === mm && hx || (Tx.current = null, Ux ? Om.k.LK("EditCodeBlock", {
            pos: zm,
            canChangePos: Cm.current
          }) : (0, hQ.B)())
        }), [fx, hx, Ux, zm]);
        const Ex = (0, am.useRef)(!1);
        (0, am.useEffect)((() => {
          jm && (Nx ? Bm ? Ex.current && (Ex.current = !1, rx.current = aa.current, Om.k.LK("EditLobbyCode", {
            pos: zm
          })) : Ex.current = !0 : Ex.current && (Ex.current = !1, (0, hQ.B)()))
        }), [Nx, Bm, jm, zm]), (0, am.useEffect)((() => {
          if (Bm) return () => {
            rx.current = null
          }
        }), [Bm]);
        const [Bx, px] = function() {
          const [mm, xm] = (0, am.useState)(XX);
          return (0, nm.d)("CodeEditorAiHelperShown", (mm => {
            xm(mm)
          })), [mm, (0, am.useCallback)((mm => {
            XX = mm, Om.k.LK("CodeEditorAiHelperShown", mm)
          }), [])]
        }(), [lx, Mx] = (0, am.useState)(null), [ix, Wx] = (0, am.useState)([]), [jx, qx] = (0, am.useState)(0), [Lx, Cx] = (0, am.useState)(0), [Rx, Hx] = (0, am.useState)(""), mQ = (0, am.useRef)(null), [xQ, QQ] = (0, am.useState)(jm ? qa.d : null), aQ = jm || null !== zm, XQ = (0, Vm.j)("canEditCode"), OQ = (0, Vm.j)("canUseDevCreativeItems"), nQ = (0, fQ.m)("welcome"), gQ = (0, fQ.m)("docsOverview"), YQ = gQ ? "docsOverview" : "welcome", vQ = null !== gQ && void 0 !== gQ ? gQ : nQ, cQ = !!XQ && ("docsButton" === vQ || "hideDocsButton" === vQ), KQ = (0, fQ.m)("aiHelperOverview"), yQ = KQ ? "aiHelperOverview" : "welcome", eQ = null !== KQ && void 0 !== KQ ? KQ : nQ, FQ = (0, am.useRef)(!1), bQ = (0, am.useRef)(!1), DQ = (0, am.useRef)(null), [uQ, PQ] = (0, am.useState)(""), [tQ, JQ] = (0, am.useState)(!1), [AQ, oQ] = (0, am.useState)(null), SQ = (0, Km.k)("connectedGame"), TQ = jm && XQ && "classic" === SQ.gameNameWithVariation && !(0, km.w)(SQ.lobbyName), [rQ, dQ] = (0, am.useState)(null), [NQ, wQ] = (0, am.useState)({
          [om.e]: ""
        }), [IQ, EQ] = (0, am.useState)(void 0), pQ = `${SQ.gameNameWithVariation}/${SQ.lobbyName}`;
        (0, am.useEffect)((() => {
          EQ(void 0)
        }), [pQ]);
        const [lQ, MQ] = (0, am.useState)({
          assets: {},
          revision: 0
        }), iQ = (0, am.useRef)(lQ), WQ = (0, am.useCallback)((mm => {
          var xm;
          mm.revision < iQ.current.revision || (iQ.current = mm, MQ(mm), Xx(mm.startupError ? `Schematics could not load: ${mm.startupError}` : ""), null === (xm = Va.current) || void 0 === xm || xm.onLobbyFilesChanged({
            ...va.current,
            ...(0, pm.o)(mm.assets)
          }))
        }), []), [zQ, LQ] = (0, am.useState)(om.e), [CQ, RQ] = (0, am.useState)(null), [HQ, ma] = (0, am.useState)(null), xa = (0, am.useRef)(!1), Qa = (0, am.useRef)(null), aa = (0, am.useRef)(zQ);
        aa.current = zQ;
        const Xa = (0, am.useRef)(CQ);
        Xa.current = CQ;
        const Oa = CQ ? null : AQ,
          na = Oa && !Oa.engineLocked ? Oa.worldCodeEngine : null,
          ga = (0, am.useRef)(HQ);
        ga.current = HQ;
        const va = (0, am.useRef)(NQ);
        va.current = NQ;
        const ca = (0, am.useRef)(null),
          Ka = (0, am.useRef)(null),
          [ya, ea] = (0, am.useState)(!1),
          Fa = (0, Hm.o)(),
          ba = (0, am.useRef)([]),
          Va = (0, am.useRef)(null),
          Da = (0, am.useRef)(null),
          ua = (0, am.useRef)(null);

        function Ja(mm) {
          Qx(mm), clearTimeout(DQ.current), DQ.current = setTimeout((() => {
            Qx({
              message: null,
              type: null
            })
          }), 3e3)
        }
        const Aa = (0, am.useCallback)((function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            xa.current && Qa.current && (gm.gameBridge.send("sendCodeCollab", {
              tn: Sm.c.Leave,
              Jn: (0, Sm.z)(Qa.current),
              ZK: !!mm || null
            }), xa.current = !1, Qa.current = null), dQ(null)
          }), []),
          ka = (0, am.useCallback)((mm => {
            const xm = {
              kind: "lobby",
              path: mm
            };
            Qa.current = xm, LQ(mm), qm.current = "", gm.gameBridge.send("sendCodeCollab", {
              tn: Sm.c.Join,
              Jn: (0, Sm.z)(xm)
            }), xa.current = !0
          }), []),
          oa = (0, am.useCallback)((mm => {
            var xm;
            const Qm = null === (xm = Da.current) || void 0 === xm ? void 0 : xm.collabState;
            return Qm && "lobby" === Qm.docKey.kind && Qm.docKey.path === mm && aa.current === mm ? Promise.resolve({
              doc: Qm.doc,
              version: Qm.version,
              clientID: Qm.clientID,
              docKey: Qm.docKey,
              httpConfig: Qm.httpConfig
            }) : new Promise(((xm, Qm) => {
              const am = setTimeout((() => {
                  ba.current = ba.current.filter((mm => mm !== Xm)), Qm(new Error(`Timed out joining ${mm}`))
                }), 15e3),
                Xm = Qm => {
                  "lobby" === Qm.docKey.kind && Qm.docKey.path === mm && (clearTimeout(am), ba.current = ba.current.filter((mm => mm !== Xm)), xm(Qm))
                };
              ba.current.push(Xm), aa.current !== mm ? (Aa(!0), ka(mm)) : xa.current || ka(mm)
            }))
          }), [ka, Aa]),
          Sa = (0, am.useCallback)((async function(mm, xm) {
            let Qm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1e4;
            const am = Date.now();
            let Xm = mm in va.current;
            for (; Xm !== xm;) {
              if (Date.now() - am > Qm) throw new Error(`Timed out waiting for lobby path ${mm} present=${xm}`);
              await (0, mx.J)(50), Xm = mm in va.current
            }
          }), []),
          Ta = (0, am.useCallback)((mm => {
            const xm = va.current,
              Qm = om.e in xm && om.g in xm;
            if (!(0, Tm.l)(mm) || Qm) {
              if (aa.current === mm) {
                var am;
                const Xm = Qm && (0, Tm.l)(mm) ? mm === om.e ? om.g : om.e : null !== (am = (0, Tm.d)(xm)) && void 0 !== am ? am : om.e;
                Ka.current = {
                  fromPath: mm,
                  toPath: Xm
                }, LQ(Xm)
              }
              gm.gameBridge.send("sendCodeCollab", {
                tn: Sm.c.DeleteFile,
                Jn: (0, Sm.z)({
                  kind: "lobby",
                  path: aa.current
                }),
                kK: mm
              })
            }
          }), []),
          ra = (0, am.useCallback)((mm => {
            rx.current = null, RQ(null), ma(null), !jm || mm === aa.current && xa.current || (Aa(!0), ka(mm))
          }), [jm, Aa, ka]),
          Ga = (0, am.useCallback)(((mm, xm) => {
            const Qm = Em.e[mm],
              am = Qm && xm in Qm.files ? xm : "index.ts";
            if (mm !== Xa.current || am !== ga.current) {
              var Xm;
              if (mm !== Xa.current) null === (Xm = Va.current) || void 0 === Xm || Xm.stopContinuousSync(), Aa(!0);
              RQ(mm), ma(am)
            }
          }), [Aa]),
          fa = (0, am.useCallback)((mm => {
            var xm;
            const Qm = aa.current,
              am = va.current[Qm],
              Xm = xa.current && !Xa.current && Qm in mm && void 0 !== am ? {
                ...mm,
                [Qm]: am
              } : mm;
            wQ(Xm);
            const Om = ca.current;
            if (Om && Om in mm) ca.current = null, Om !== aa.current && ra(Om);
            else if (!(aa.current in mm) && xa.current && !Xa.current) {
              var nm;
              ra(null !== (nm = (0, Tm.d)(mm)) && void 0 !== nm ? nm : om.e)
            }
            null === (xm = Va.current) || void 0 === xm || xm.onLobbyFilesChanged({
              ...Xm,
              ...(0, pm.o)(iQ.current.assets)
            })
          }), [ra]),
          ia = (0, am.useCallback)((() => QX(aa.current).then((async mm => {
            if (!xa.current || !mm.files) return null;
            fa(mm.files);
            const xm = await cx({
              action: "state"
            });
            return WQ(xm), {
              ...mm.files,
              ...(0, pm.o)(xm.assets)
            }
          })).catch((mm => (console.error("[CodeCollab] Failed to fetch lobby files via HTTP", mm), Ja({
            message: "Could not refresh the file list",
            type: "warning"
          }), null)))), [fa, WQ]),
          za = () => {
            Mm()
          },
          gX = Bm && wx;
        ja(gX, za), (0, am.useEffect)((() => {
          if (Xx(""), !Bm || !jm) return;
          let mm = !1;
          return iQ.current = {
            assets: {},
            revision: 0
          }, MQ(iQ.current), cx({
            action: "state"
          }).then((xm => {
            mm || WQ(xm)
          })).catch((xm => {
            console.error("Could not load project schematics", xm), mm || Xx("Could not load schematics. Reopen the Code Editor to retry.")
          })), () => {
            mm = !0
          }
        }), [Bm, jm, WQ]);
        const YX = (0, am.useCallback)((function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] && arguments[0];
            Qa.current && ("lobby" === Qa.current.kind && Pa.f.startRun(), gm.gameBridge.send("sendCodeCollab", {
              tn: Sm.c.Submit,
              Jn: (0, Sm.z)(Qa.current),
              ...mm ? {
                Tn: "keepOpen"
              } : {}
            }))
          }), []),
          vX = function() {
            let mm = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : null;
            "exportButton" === nQ && ((0, hQ.f)("exportButton"), FQ.current = !0), (0, Ym.h)(mm), bQ.current = !0, za()
          },
          cX = (0, am.useCallback)((() => {
            if (!Qa.current || "lobby" !== Qa.current.kind) return;
            const mm = uQ.trim();
            (0, rm.q)(mm) ? (gm.gameBridge.send("sendCodeCollab", {
              tn: Sm.c.ReloadAsVariation,
              Jn: (0, Sm.z)(Qa.current),
              Tn: mm
            }), JQ(!1)) : Ja({
              message: "Variation must be 1-32 characters: A-Z, a-z, 0-9, _, -",
              type: "warning"
            })
          }), [uQ]),
          KX = (0, am.useCallback)((mm => {
            gm.gameBridge.send("sendCodeCollab", {
              tn: Sm.c.SetEngine,
              Jn: (0, Sm.z)({
                kind: "lobby",
                path: aa.current
              }),
              Tn: mm
            })
          }), []),
          yX = (0, am.useCallback)((mm => {
            if (!Xa.current && XQ && (Cm.current || jm)) {
              if (jm) {
                var xm;
                const Qm = (0, Tm.q)(va.current, aa.current),
                  am = (0, dm.p)(mm, Qm);
                return qm.current = am, wQ((mm => ({
                  ...mm,
                  [aa.current]: am
                }))), void(null === (xm = Va.current) || void 0 === xm || xm.onDocTextChanged(aa.current, am))
              }
              qm.current = mm, Hx(mm)
            }
          }), [XQ, jm]);
        (0, nm.d)("EditLobbyCode", (mm => {
          var xm;
          let {
            pos: Qm,
            source: am
          } = mm;
          um.featureFlags.canSeePlayerWrittenText && jm && (Aa(), Lm(Qm), qm.current = "", wQ({
            [om.e]: ""
          }), oQ(null), LQ(om.e), RQ(null), ma(null), ca.current = null, Ka.current = null, null === (xm = Va.current) || void 0 === xm || xm.stopContinuousSync(), (0, La.k)(Ia.d.stack()) || lm(), aX(am), ka(om.e))
        })), (0, nm.d)("EditCodeBlock", (mm => {
          let {
            pos: xm,
            canChangePos: Qm,
            source: am
          } = mm;
          if (um.featureFlags.canSeePlayerWrittenText && !jm)
            if (Aa(), null !== xm && (xm = [...xm]), Lm(xm), Cm.current = Qm, null !== xm) {
              var Xm;
              qm.current = "", Hx(""), lm(), "codeEditor" === (null === (Xm = Ia.d.topDialog()) || void 0 === Xm ? void 0 : Xm.menu) && aX(am);
              const mm = {
                  kind: "codeBlock",
                  pos: xm
                },
                Om = (0, Sm.z)(mm);
              mQ.current !== Om && (mQ.current = Om, Wx([]), Cx(jx)), QQ((0, qa.c)(Om, [xm[0], xm[1], xm[2]], !!Qm)), Qa.current = mm, gm.gameBridge.send("sendCodeCollab", {
                tn: Sm.c.Join,
                Jn: (0, Sm.z)(mm)
              }), xa.current = !0
            } else Bm && Mm()
        })), (0, nm.d)("codeCollabRejoin", (mm => {
          const xm = Qa.current ? (0, Sm.z)(Qa.current) : null;
          xm && mm.docKey === xm && (qm.current = mm.doc, jm || Hx(mm.doc), dQ((xm => xm ? {
            ...xm,
            doc: mm.doc,
            version: mm.version,
            clientID: (0, Im.g)()
          } : xm)))
        })), (0, nm.d)("codeCollab", (mm => {
          var xm;
          const Qm = Qa.current ? (0, Sm.z)(Qa.current) : null;
          if (mm.type === Sm.g.LobbyFilesChanged && jm) {
            if ("string" !== typeof mm.files) return void ia();
            try {
              fa(JSON.parse(mm.files))
            } catch (Ym) {
              console.error("[CodeCollab] Failed to parse lobby files", Ym), ia()
            }
            return
          }
          if (mm.type === Sm.g.EngineSettings && jm) return void oQ(Dx(mm.engineSettings));
          const am = mm.type === Sm.g.Joined ? (0, Sm.k)(mm.docKey) : null,
            Xm = jm && "lobby" === (null === (xm = Qa.current) || void 0 === xm ? void 0 : xm.kind) && (0, Tm.l)(Qa.current.path) && "lobby" === (null === am || void 0 === am ? void 0 : am.kind) && (0, Tm.l)(am.path);
          if (!Qm || mm.docKey === Qm || Xm)
            if (mm.type !== Sm.g.ForceClose) {
              if (Bm)
                if (mm.type === Sm.g.Joined) {
                  var nm;
                  const cm = JSON.parse(mm.peers),
                    Km = mm.existingCursors ? JSON.parse(mm.existingCursors) : [],
                    Fm = (0, Im.g)(),
                    bm = vx(),
                    {
                      gsUrl: Vm,
                      gameNameWithVariation: Dm,
                      lobbyName: um
                    } = bm,
                    Pm = null !== (nm = (0, Sm.k)(mm.docKey)) && void 0 !== nm ? nm : Qa.current;
                  Pm && (Qa.current = Pm, "lobby" === Pm.kind && (LQ(Pm.path), aa.current = Pm.path));
                  const tm = Pm || (jm ? {
                    kind: "lobby",
                    path: aa.current
                  } : {
                    kind: "codeBlock",
                    pos: zm
                  });

                  function Jm(xm) {
                    var Qm, am;
                    if (xm.schematicId && EQ(xm.schematicId), !xa.current) return;
                    const Xm = null !== (Qm = xm.code) && void 0 !== Qm ? Qm : "",
                      Om = null !== (am = xm.collabVersion) && void 0 !== am ? am : 0;
                    qm.current = Xm, jm || Hx(Xm), jm && xm.files ? wQ(xm.files) : jm && wQ((mm => ({
                      ...mm,
                      [aa.current]: Xm
                    })));
                    const nm = {
                      doc: Xm,
                      version: Om,
                      clientID: Fm,
                      docKey: tm,
                      peers: cm,
                      editorCount: mm.editorCount,
                      existingCursors: Km,
                      httpConfig: bm
                    };
                    if (dQ(nm), "lobby" === tm.kind) {
                      var gm;
                      const mm = {
                        doc: Xm,
                        version: Om,
                        clientID: Fm,
                        docKey: tm,
                        httpConfig: bm
                      };
                      for (const xm of [...ba.current]) xm(mm);
                      null === (gm = Va.current) || void 0 === gm || gm.startWhenReady()
                    }
                    xm.canSeeCode ? (clearTimeout(DQ.current), Qx({
                      message: null,
                      type: null
                    })) : function(mm) {
                      clearTimeout(DQ.current), Qx(mm)
                    }(nX);
                    const Ym = rx.current;
                    rx.current = null, jm && Ym && xm.files && Ym in xm.files && Ym !== aa.current && ra(Ym)
                  }
                  jm ? QX(aa.current).then(Jm).catch((mm => {
                    console.error("[CodeCollab] Failed to fetch lobby code via HTTP", mm), Aa()
                  })) : (0, em.postJsonWithMetricsCookiesAndJsonResponse)(`${Vm}/code/get-code-block`, ym.Zb["get-code-block"].toBuffer({
                    gameNameWithVariation: Dm,
                    lobbyName: um,
                    pos: zm
                  }), {
                    retries: 1
                  }).then(Jm).catch((mm => {
                    console.error("[CodeCollab] Failed to fetch code block via HTTP", mm), Aa()
                  }))
                } else if (mm.type === Sm.g.Presence) {
                if (!Qm) return;
                const Am = JSON.parse(mm.peers);
                dQ((xm => xm ? {
                  ...xm,
                  peers: Am,
                  editorCount: mm.editorCount
                } : xm))
              }
            } else {
              var gm;
              if (!Qm) return;
              Bm && jm && "keptOpen" === mm.updates && Om.k.LK("CodeEditorKeepEdits");
              const Zm = Qa.current;
              xa.current = !1, Qa.current = null, dQ(null);
              if (!jm || "close" === mm.updates) return (0, wa.k)(), void(Bm && Mm());
              if (!Bm) return;
              const km = va.current,
                rm = Ka.current;
              Ka.current = null;
              const dm = "lobby" === (null === Zm || void 0 === Zm ? void 0 : Zm.kind) && Zm.path === (null === rm || void 0 === rm ? void 0 : rm.fromPath),
                sm = rm && (dm || rm.toPath in km || (0, Tm.l)(rm.toPath)) ? rm.toPath : aa.current in km ? aa.current : null !== (gm = (0, Tm.d)(km)) && void 0 !== gm ? gm : om.e;
              ka(sm)
            }
        })), (0, nm.d)("WorldLinkedSchematic", (mm => {
          EQ(mm)
        })), (0, nm.d)("refetchCode", (() => {
          um.featureFlags.canSeePlayerWrittenText && Bm && xa.current && (XQ || (Aa(), jm ? Om.k.LK("EditLobbyCode", {
            pos: zm
          }) : Om.k.LK("EditCodeBlock", {
            pos: zm,
            canChangePos: Cm.current
          })))
        }));
        const eX = (0, am.useCallback)((() => {
            Bm && (tx(!1), window.open("/docs", "_blank", "popup=yes,width=1200,height=800"))
          }), [Bm]),
          FX = (0, am.useCallback)((() => {
            tx(!1)
          }), []);
        (0, am.useEffect)((() => {
          Bm && XQ && ("docsButton" === vQ && bx ? (0, hQ.f)("docsButton") : vQ && hQ.i.includes(vQ) && !bx && (tx(!0), px(!1)))
        }), [Bm, XQ, vQ, bx, px]);
        const bX = (0, am.useCallback)((() => {
          px(!1)
        }), [px]);
        (0, am.useEffect)((() => {
          Bm && XQ && aQ && ("aiHelperButton" === eQ && Bx ? (0, hQ.f)("aiHelperButton") : eQ && hQ.e.includes(eQ) && !Bx && (px(!0), tx(!1)))
        }), [Bm, XQ, aQ, eQ, Bx, px]), (0, am.useEffect)((() => {
          if (!gX || !XQ) return;
          const mm = jm ? "worldCode" : "codeBlock";
          return (0, hQ.D)(mm, !0), () => {
            (0, hQ.D)(mm, !1)
          }
        }), [gX, XQ, jm]), (0, am.useEffect)((() => {
          if (Bm) return () => {
            FQ.current ? FQ.current = !1 : (0, hQ.B)()
          }
        }), [Bm]), (0, am.useEffect)((() => {
          (0, hQ.E)("exportButton", !!OQ)
        }), [OQ]);
        const {
          t: VX
        } = (0, Zm.A)(), DX = !Bx && jx > Lx, uX = DX ? Dm.T : Dm.G, PX = (0, am.useCallback)(((mm, xm, Qm) => {
          Om.k.LK("CodeEditorGoToLine", {
            path: mm,
            line: xm,
            column: Qm
          }), jm && ra(mm)
        }), [jm, ra]), tX = (0, am.useMemo)((() => jm ? Pa.f : zm && da.forBlock(zm)), [jm, zm]), JX = (0, am.useCallback)((() => {
          const mm = Qa.current;
          "codeBlock" === (null === mm || void 0 === mm ? void 0 : mm.kind) ? Om.k.LK("codeCollabRun", {
            docKey: (0, Sm.z)(mm),
            runId: da.startRun(mm.pos)
          }): YX(!0)
        }), [YX]), AX = !!XQ && (jm || !!Cm.current), ZX = ta({
          store: tX,
          codeBlock: !jm,
          run: AX ? JX : null,
          goToLine: PX
        }), kX = (0, am.useCallback)((mm => {
          ua.current = mm
        }), []), oX = function(mm, xm) {
          const [Qm, Xm] = (0, am.useState)(null);
          return (0, am.useEffect)((() => {
            if (!xm) return void Xm(null);
            let Qm = !1;
            return Rm(mm).then((mm => {
              Qm || Xm(mm)
            }), (mm => {
              console.error("[CodeEditor] could not collect the imported plugins", mm), Qm || Xm(null)
            })), () => {
              Qm = !0
            }
          }), [mm, xm]), Qm
        }(NQ, Bm);
        (0, am.useEffect)((() => {
          oX && CQ && !oX.includes(CQ) && (RQ(null), ma(null), jm && !xa.current && ka(aa.current))
        }), [CQ, oX, jm, ka]), Da.current = {
          collabState: rQ,
          ensureJoinedPath: oa,
          waitForLobbyPath: Sa,
          pullLobbyFiles: ia,
          t: VX,
          canEditCode: !!XQ
        }, Va.current || (Va.current = new gx({
          getLobbyFiles: () => ({
            ...va.current,
            ...(0, pm.o)(iQ.current.assets)
          }),
          deleteSchematic: async mm => {
            const xm = await cx({
              action: "remove",
              path: mm,
              expectedRevision: iQ.current.revision
            });
            WQ(xm)
          },
          getActivePath: () => aa.current,
          getCollabSnapshot: () => {
            var mm;
            if (Xa.current) return null;
            const xm = null === (mm = Da.current) || void 0 === mm ? void 0 : mm.collabState;
            return xm ? {
              doc: xm.doc,
              version: xm.version,
              clientID: xm.clientID,
              docKey: xm.docKey,
              httpConfig: xm.httpConfig
            } : null
          },
          replaceActiveDoc: (mm, xm) => {
            var Qm, am;
            return null !== (Qm = null === (am = ua.current) || void 0 === am ? void 0 : am.call(ua, mm, xm)) && void 0 !== Qm && Qm
          },
          ensureJoined: mm => Da.current.ensureJoinedPath(mm),
          createFile: (mm, xm) => {
            !1 !== (null === xm || void 0 === xm ? void 0 : xm.focus) && (ca.current = mm), gm.gameBridge.send("sendCodeCollab", {
              tn: Sm.c.CreateFile,
              Jn: (0, Sm.z)({
                kind: "lobby",
                path: aa.current
              }),
              kK: mm
            })
          },
          renameFile: (mm, xm) => {
            const Qm = (0, Sm.z)({
              kind: "lobby",
              path: aa.current
            });
            aa.current === mm && (Ka.current = {
              fromPath: mm,
              toPath: xm
            }, LQ(xm)), gm.gameBridge.send("sendCodeCollab", {
              tn: Sm.c.RenameFile,
              Jn: Qm,
              kK: mm,
              oK: xm
            })
          },
          deleteFile: mm => {
            Ta(mm)
          },
          waitForLobbyPath: (mm, xm, Qm) => Da.current.waitForLobbyPath(mm, xm, Qm),
          pullLobbyFiles: () => Da.current.pullLobbyFiles(),
          setMessage: (mm, xm) => {
            Ja({
              message: mm,
              type: xm
            })
          },
          onUnlinked: () => {
            ea(!1)
          },
          t: mm => Da.current.t(mm),
          canEditCode: () => Da.current.canEditCode,
          getStorageKey: () => {
            const {
              gameNameWithVariation: mm,
              lobbyName: xm
            } = gm.gameBridge.latest("connectedGame");
            return (0, Hm.g)(mm, xm)
          }
        }));
        const SX = (0, am.useCallback)((async mm => {
            const xm = Va.current;
            if (!xm) return !1;
            try {
              return await xm.writeLobbyFiles(mm)
            } catch (Qm) {
              return console.error("World Code AI: couldn't write the change", Qm), !1
            }
          }), []),
          TX = (0, am.useCallback)((async mm => {
            var xm, Qm;
            const am = null === (xm = mm.find((mm => mm.path === Za.d))) || void 0 === xm ? void 0 : xm.text,
              Xm = Qa.current;
            return void 0 !== am && "codeBlock" === (null === Xm || void 0 === Xm ? void 0 : Xm.kind) && (!(null === (Qm = ua.current) || void 0 === Qm || !Qm.call(ua, (0, Sm.z)(Xm), am)) && (qm.current = am, Hx(am), !0))
          }), []),
          rX = (0, am.useCallback)((async () => {
            try {
              var mm, xm;
              const Qm = await QX(om.e);
              return !1 === Qm.canSeeCode ? null : null !== (mm = Qm.files) && void 0 !== mm ? mm : {
                [om.e]: null !== (xm = Qm.code) && void 0 !== xm ? xm : ""
              }
            } catch (Qm) {
              return console.error("World Code AI: couldn't read World Code for a code block", Qm), null
            }
          }), []),
          dX = (0, am.useMemo)((() => ({
            [Za.d]: Rx
          })), [Rx]),
          sX = (0, am.useCallback)(((mm, xm) => {
            Om.k.LK("CodeEditorGoToLine", {
              path: Za.d,
              line: xm
            })
          }), []);
        (0, am.useEffect)((() => {
          Bx && Bm && Cx(jx)
        }), [Bx, Bm, jx]);
        const GX = (0, am.useCallback)((() => {
            var mm, xm;
            YX();
            const Qm = (0, um.isTouchscreen)() ? "open World Code again" : `press ${null!==(mm=null===(xm=Pm.t.OpenCodeEditor)||void 0===xm?void 0:xm[0])&&void 0!==mm?mm:"F8"}`,
              am = jm ? `\ud83e\udd16 Try out your change, then ${Qm} to tell the AI Helper how it went.` : "\ud83e\udd16 Click the code block to try your change, then open it again to tell the AI Helper how it went.";
            Om.k.LK("chat", {
              content: [{
                str: am,
                style: {
                  color: sm.s.cyanUiText
                }
              }]
            })
          }), [YX, jm]),
          fX = (0, am.useCallback)((mm => {
            const xm = zm,
              Qm = Cm.current;
            jm || !xm || gm.gameBridge.lookup("codeBlockClickable", xm) ? (0, wa.l)(mm, {
              submit: () => {
                YX(), Om.k.LK("chat", {
                  content: [{
                    str: "\ud83e\udd16 Testing your change. The AI Helper comes back in a moment.",
                    style: {
                      color: sm.s.cyanUiText
                    }
                  }]
                }), !jm && xm && setTimeout((() => {
                  gm.gameBridge.send("clickCodeBlock", xm)
                }), 1e3)
              },
              reopen: () => {
                (0, VQ.s)() || (jm ? Om.k.LK("EditLobbyCode", {
                  pos: xm
                }) : Om.k.LK("EditCodeBlock", {
                  pos: xm,
                  canChangePos: Qm
                }))
              }
            }) : GX()
          }), [YX, jm, zm, GX]),
          hX = (0, am.useCallback)((() => {
            px(!1)
          }), [px]),
          UX = (0, am.useRef)(za);
        UX.current = za;
        const NX = (0, am.useCallback)((function(mm) {
            let xm = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
            Om.k.LK("WorldCodeAiDraft", {
              text: mm,
              send: xm
            }), Om.k.LK("EditLobbyCode", {
              pos: zm
            })
          }), [zm]),
          wX = (0, am.useCallback)((mm => {
            mm.codeBlock && !jm && UX.current(), mm.codeBlock ? Om.k.LK("EditCodeBlock", {
              pos: [...mm.pos],
              canChangePos: mm.canChangePos
            }) : Om.k.LK("EditLobbyCode", {
              pos: zm
            })
          }), [zm, jm]);
        (0, nm.d)("WorldCodeAiDraft", (mm => {
          jm && (Mx(mm), px(!0))
        }));
        const IX = !!XQ && !!vQ && hQ.i.includes(vQ),
          EX = !!XQ && !!eQ && hQ.e.includes(eQ);
        (0, am.useEffect)((() => {
          Bm && Bx && aQ && !IX && tx(!1)
        }), [Bm, Bx, aQ, IX]);
        const BX = (0, am.useCallback)((() => {
            px(!1), tx(!1)
          }), [px]),
          {
            Jy: pX,
            setWorld: lX,
            toggleWorld: MX
          } = function(mm) {
            let {
              showAi: xm,
              showDocs: Qm,
              showChat: Xm,
              showConsole: Om,
              hideOtherRightPanels: nm
            } = mm;
            const [gm, Ym] = (0, am.useState)("hidden"), cm = (0, am.useRef)(null), Km = (0, am.useCallback)((() => {
              cm.current = null, Ym((mm => "hidden" === mm ? mm : (0, sx.f)() ? "hidden" : "shown"))
            }), []);
            (0, am.useEffect)((() => {
              (xm || Qm) && Km()
            }), [xm, Qm, Km]), (0, am.useEffect)((() => {
              Xm && Km()
            }), [Xm, Km]), (0, am.useEffect)((() => {
              Om && Km()
            }), [Om, Km]);
            const ym = "hidden" !== gm && (0, sx.f)();
            (0, am.useLayoutEffect)((() => {
              if (ym) {
                const mm = document.activeElement;
                mm instanceof HTMLElement && mm.closest(".cm-content") && (cm.current = mm, mm.blur())
              } else {
                var mm;
                null === (mm = cm.current) || void 0 === mm || mm.focus(), cm.current = null
              }
            }), [ym]);
            const em = (0, am.useCallback)((() => {
              "hidden" === gm ? (Ym("shown"), (0, sx.f)() && nm()) : Ym("hidden")
            }), [gm, nm]);
            return {
              Jy: gm,
              setWorld: Ym,
              toggleWorld: em
            }
          }({
            showAi: Bx,
            showDocs: bx,
            showChat: Jx,
            showConsole: ZX.shown,
            hideOtherRightPanels: BX
          }),
          iX = (0, am.useCallback)((() => {
            lX("hidden")
          }), [lX]),
          WX = (0, am.useCallback)((() => {
            Ax(!1)
          }), []),
          jX = Bx && null !== xQ && aQ,
          qX = (0, am.useCallback)((() => {
            Mx(null)
          }), []),
          [zX, LX] = (0, am.useState)(null);
        (0, nm.d)("WorldCodeAiSelection", (mm => {
          Bm && (LX(mm), px(!0), tx(!1))
        }));
        const CX = (0, am.useCallback)((() => {
          LX(null)
        }), []);
        (0, am.useEffect)((() => Pa.f.subscribeErrors((mm => {
          let {
            text: xm
          } = mm;
          (jm || null !== mQ.current) && (Wx((mm => [...mm, xm].slice(-10))), qx((mm => mm + 1)), (0, wa.i)(xm))
        }))), [jm]), (0, am.useEffect)((() => {
          if (!Bm || !jm || !Fa) return;
          let mm = !1;
          return (async (xm, Qm) => {
            const am = await (null === (xm = Va.current) || void 0 === xm ? void 0 : xm.tryRestoreHandle());
            !mm && am && (ea(!0), null === (Qm = Va.current) || void 0 === Qm || Qm.startWhenReady())
          })(), () => {
            mm = !0
          }
        }), [Bm, jm, Fa]), (0, am.useEffect)((() => {
          var mm;
          Bm || (null === (mm = Va.current) || void 0 === mm || mm.stopContinuousSync(), Aa(!1), bQ.current && (bQ.current = !1, (0, cm.d)()))
        }), [Bm, Aa]);
        const RX = (0, am.useCallback)((async () => {
            if (Fa && Va.current) try {
              if (!await Va.current.linkFolder()) return;
              ea(!0), await Va.current.startWhenReady()
            } catch (mm) {
              console.error("[WorldCodeDirectorySync] Link failed", mm), Ja({
                message: VX("codeEditor:directorySyncError"),
                type: "warning"
              })
            }
          }), [Fa, VX]),
          HX = (0, am.useCallback)((async () => {
            Va.current && await Va.current.unlinkFolder()
          }), []),
          mO = (0, am.useCallback)((() => {
            Fa ? ya ? HX() : RX() : hm.NotificationProvider.showAlertPopup({
              title: "codeEditor:directorySyncUnsupported",
              subtitle: "codeEditor:directorySyncUnsupportedBody",
              confirmText: "general:ok",
              middleScreenPopupContainerClassName: im.b
            })
          }), [Fa, ya, RX, HX]),
          xO = {
            chat: Jx && ox,
            console: ZX.shown,
            worldView: "hidden" !== pX,
            docs: bx,
            ai: jX
          },
          QO = ZQ(Gx.filter((mm => xO[mm]))),
          aO = mm => QO.includes(mm),
          XO = aO("worldView") && !(jm && null !== fx),
          OO = mm => xO[mm] && !aO(mm),
          nO = (mm, xm) => () => {
            OO(mm) ? zx(mm) : xm()
          },
          gO = IX && OO("docs") ? "docs" : EX && OO("ai") && "ai";
        (0, am.useEffect)((() => {
          gO && zx(gO)
        }), [gO]);
        const YO = (0, Nm.jsx)(Ya, {
            shown: pX,
            inView: XO,
            setShown: lX,
            canInsertCode: !!XQ && !CQ,
            unlock: jm ? la : Ma
          }),
          vO = (0, Nm.jsx)(am.Suspense, {
            fallback: (0, Nm.jsx)("div", {
              className: "DocsPanel",
              children: (0, Nm.jsx)(tm.c, {})
            }),
            children: (0, Nm.jsx)(Ra, {
              popOutDocs: eX,
              hideDocs: FX,
              tutorialEnabled: !!XQ
            })
          }),
          cO = jX && (0, Nm.jsx)(am.Suspense, {
            fallback: (0, Nm.jsx)("div", {
              className: "CodeEditorPanelLoading",
              children: (0, Nm.jsx)(tm.c, {})
            }),
            children: (0, Nm.jsx)(Ha, {
              target: xQ,
              chatKey: `${SQ.gameNameWithVariation}/${SQ.lobbyName}/aiHelper`,
              historyKey: `${SQ.gameNameWithVariation}/${SQ.lobbyName}/${xQ.key}`,
              schematicId: IQ,
              files: xQ.codeBlock ? dX : NQ,
              activePath: xQ.codeBlock ? Za.d : zQ,
              canEdit: !!XQ && (xQ.codeBlock ? !!Cm.current : !CQ),
              isLoaded: null !== rQ,
              errors: ix,
              errorCount: jx,
              applyFiles: xQ.codeBlock ? TX : SX,
              submit: GX,
              testRun: fX,
              close: hX,
              goToLine: xQ.codeBlock ? sX : PX,
              openWorldCode: xQ.codeBlock ? NX : void 0,
              readWorldCode: xQ.codeBlock ? rX : void 0,
              viewChunk: mX,
              viewGameState: xX,
              openTarget: XQ ? wX : void 0,
              draft: lx,
              onDraftUsed: qX,
              selection: zX,
              onSelectionUsed: CX
            }, xQ.key)
          }),
          KO = jm && "hidden" !== pX,
          yO = {
            CodeEditorLight: Kx,
            WorldShown: XO,
            WorldTouchControl: "touchControls" === dx
          },
          eO = (0, Nm.jsxs)(Nm.Fragment, {
            children: [(0, Nm.jsx)(GQ.g, {
              tooltipInner: VX(OQ ? "codeEditor:exportTooltip" : "codeEditor:exportOwnerOnly"),
              delayShow: OQ ? void 0 : 0,
              hideTooltip: "exportButton" === nQ,
              children: (0, Nm.jsx)(fQ.i, {
                tutorial: "welcome",
                step: "exportButton",
                text: VX("codeEditor:tutorialExport"),
                enabled: !!XQ,
                children: (0, Nm.jsx)(Dm.l, {
                  className: "CodeEditorButton",
                  disabled: !OQ,
                  onClick: () => {
                    vX()
                  },
                  padDestructive: !0,
                  children: VX("codeEditor:exportWorld")
                })
              })
            }), OQ && Date.now() < Date.UTC(2027, 0, 1) && (0, Nm.jsx)(BQ, {
              onExport: vX
            }), (0, Nm.jsx)(sa, {
              Jy: pX,
              setWorld: lX,
              toggleWorld: MX,
              aiShown: jX,
              closeAi: hX
            })]
          }),
          FO = XQ && (0, Nm.jsx)(GQ.g, {
            tooltipInner: VX("codeEditor:helpTooltip"),
            hideTooltip: "helpButton" === nQ,
            children: (0, Nm.jsx)(fQ.i, {
              tutorial: "welcome",
              step: "helpButton",
              text: VX("codeEditor:tutorialHelpButton"),
              placement: "bottom",
              children: (0, Nm.jsx)(Dm.f, {
                className: "CodeEditorHelpButton",
                ariaLabel: VX("codeEditor:helpTooltip"),
                onClick: () => {
                  (0, hQ.f)("helpButton"), hm.NotificationProvider.showCustomPopup({
                    body: mm => (0, Nm.jsx)(UQ, {
                      close: mm
                    }),
                    unlockPointerKey: "codeEditorTutorials",
                    middleScreenPopupContainerClassName: im.b
                  })
                },
                children: (0, Nm.jsx)("div", {
                  className: "CodeEditorHelpButtonInner",
                  children: (0, Nm.jsx)(Gm.d, {
                    name: "circle-question"
                  })
                })
              })
            })
          }),
          bO = (0, Nm.jsxs)(Nm.Fragment, {
            children: [(0, Nm.jsx)(fQ.d, {
              tutorial: "welcome",
              step: "codeBlockIntro",
              text: VX("codeEditor:tutorialCodeBlockIntro"),
              enabled: !!XQ && !jm
            }), (0, Nm.jsx)(fQ.d, {
              tutorial: "welcome",
              step: "worldCodeIntro",
              text: (0, Nm.jsxs)(Nm.Fragment, {
                children: [(0, Nm.jsx)("p", {
                  children: VX("codeEditor:tutorialWorldCodeWelcome")
                }), (0, Nm.jsxs)("ul", {
                  className: "TutorialStepList",
                  children: [(0, Nm.jsx)("li", {
                    children: VX("codeEditor:tutorialWorldCodeUseSetUp")
                  }), (0, Nm.jsx)("li", {
                    children: VX("codeEditor:tutorialWorldCodeUseReact")
                  }), (0, Nm.jsx)("li", {
                    children: VX("codeEditor:tutorialWorldCodeUseRun")
                  })]
                })]
              }),
              enabled: !!XQ && jm
            }), (0, Nm.jsx)(wm, {
              peers: null !== (xm = null === rQ || void 0 === rQ ? void 0 : rQ.peers) && void 0 !== xm ? xm : []
            }), (0, Nm.jsxs)("div", {
              className: Am()("CodeEditorMainArea", {
                WorldCovers: XO && "expanded" === pX,
                WorldCoversWhenNarrow: XO && "shown" === pX
              }),
              children: [(0, Nm.jsxs)(kQ, {
                panels: {
                  chat: xO.chat && {
                    content: (0, Nm.jsx)(jQ, {
                      inputRef: Zx
                    }),
                    close: WX
                  },
                  console: xO.console && {
                    content: ZX.render(),
                    close: ZX.close
                  },
                  worldView: xO.worldView && {
                    content: YO,
                    close: iX
                  },
                  docs: xO.docs && {
                    content: vO,
                    close: IX ? void 0 : FX
                  },
                  ai: xO.ai && {
                    content: cO,
                    close: EX ? void 0 : hX
                  }
                },
                worldExpanded: "expanded" === pX,
                children: [jm && (0, Nm.jsx)(Wm, {
                  schematics: lQ.assets,
                  onManageSchematic: mm => {
                    XQ && hm.NotificationProvider.showCustomPopup({
                      body: xm => (0, Nm.jsx)(Vx, {
                        initialPath: mm,
                        onChanged: WQ,
                        onClose: xm
                      }),
                      unlockPointerKey: "worldCodeSchematics",
                      middleScreenPopupContainerClassName: im.b
                    })
                  },
                  files: NQ,
                  activePath: zQ,
                  canEdit: !!XQ,
                  directoryLinked: ya,
                  pluginNames: null !== oX && void 0 !== oX ? oX : OX,
                  activePluginName: CQ,
                  activePluginFile: HQ,
                  onSelect: ra,
                  onSelectPlugin: Ga,
                  onToggleDirectorySync: mO,
                  onCreate: mm => {
                    ca.current = mm, gm.gameBridge.send("sendCodeCollab", {
                      tn: Sm.c.CreateFile,
                      Jn: (0, Sm.z)({
                        kind: "lobby",
                        path: aa.current
                      }),
                      kK: mm
                    })
                  },
                  onRename: (mm, xm) => {
                    aa.current === mm && (Ka.current = {
                      fromPath: mm,
                      toPath: xm
                    }, LQ(xm)), gm.gameBridge.send("sendCodeCollab", {
                      tn: Sm.c.RenameFile,
                      Jn: (0, Sm.z)({
                        kind: "lobby",
                        path: aa.current
                      }),
                      kK: mm,
                      oK: xm
                    })
                  },
                  onRenameFolder: (mm, xm) => {
                    const [Qm] = (0, Tm.p)([aa.current], mm, xm);
                    Qm && (Ka.current = {
                      fromPath: Qm[0],
                      toPath: Qm[1]
                    }, LQ(Qm[1])), gm.gameBridge.send("sendCodeCollab", {
                      tn: Sm.c.RenameFolder,
                      Jn: (0, Sm.z)({
                        kind: "lobby",
                        path: aa.current
                      }),
                      kK: mm,
                      oK: xm
                    })
                  },
                  onDelete: Ta
                }), (0, Nm.jsx)(am.Suspense, {
                  fallback: (0, Nm.jsx)("div", {
                    className: "CodeEditorContent",
                    children: (0, Nm.jsx)(tm.c, {})
                  }),
                  children: (0, Nm.jsx)(Ca, {
                    isLobbyCode: jm,
                    code: rQ ? rQ.doc : qm.current,
                    files: jm ? NQ : void 0,
                    activePath: jm ? zQ : void 0,
                    pluginName: CQ,
                    pluginFile: HQ,
                    pluginSource: CQ && HQ ? null === (Qm = Em.e[CQ]) || void 0 === Qm ? void 0 : Qm.files[HQ] : void 0,
                    onChange: yX,
                    canEditCode: XQ,
                    setTemporaryMessage: Ja,
                    onEscape: Wa,
                    showTooltips: nx,
                    lightMode: Kx,
                    collabState: rQ,
                    setActiveDocReplacer: kX,
                    showAiHints: aQ && ex,
                    canAiChangeCode: AX,
                    consoleStore: tX,
                    onRemoteDocChange: mm => {
                      var xm;
                      (qm.current = mm, jm) ? (wQ((xm => ({
                        ...xm,
                        [aa.current]: mm
                      }))), null === (xm = Va.current) || void 0 === xm || xm.onDocTextChanged(aa.current, mm)) : Hx(mm)
                    }
                  })
                })]
              }), (0, Nm.jsx)("div", {
                className: Am()("CodeEditorMessage", {
                  CodeEditorMessageHidden: !Ox.message,
                  CodeEditorMessageSuccess: "success" === Ox.type
                }),
                children: Ox.message && (0, Nm.jsx)(Fm.e, {
                  level: 2,
                  className: "CodeEditorMessageText",
                  children: Ox.message
                })
              })]
            }), !jm && XQ && Cm.current && (0, Nm.jsx)(ux, {
              length: Rx.length
            }), jm && XQ && !CQ && (0, Nm.jsx)(ux, {
              length: null !== (Jm = null === (Um = NQ[zQ]) || void 0 === Um ? void 0 : Um.length) && void 0 !== Jm ? Jm : 0,
              worldCodeOtherFilesLength: (0, Tm.q)(NQ, zQ)
            }), (null === Oa || void 0 === Oa ? void 0 : Oa.fallback) && (0, Nm.jsx)(Px, {
              fallback: Oa.fallback,
              onGoToLine: PX
            }), (0, Nm.jsxs)("div", {
              className: "CodeEditorButtons",
              "data-pad-hint-bar-avoid": !0,
              children: [(0, Nm.jsx)(GQ.g, {
                tooltipInner: VX(Kx ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                placement: "top",
                children: (0, Nm.jsx)(Dm.f, {
                  className: "CodeEditorButton CodeEditorThemeButton",
                  ariaLabel: VX(Kx ? "codeEditor:switchToDarkMode" : "codeEditor:switchToLightMode"),
                  onClick: () => {
                    yx(!Kx)
                  },
                  children: (0, Nm.jsx)(Gm.d, {
                    name: Kx ? "moon" : "sun-bright"
                  })
                })
              }), (0, Nm.jsx)(GQ.g, {
                tooltipInner: VX(KO ? "codeEditorWorld:submitCodeTooltip" : "codeEditor:submitCodeTooltip"),
                placement: "top",
                children: (0, Nm.jsx)(Dm.l, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    YX(KO), KO && zx("worldView")
                  },
                  padDefaultFocus: !0,
                  children: VX("codeEditor:submitCode")
                })
              }), (0, Nm.jsxs)(ha, {
                forceOpen: cQ,
                children: [(0, Nm.jsx)(fQ.i, {
                  tutorial: YQ,
                  step: bx ? "hideDocsButton" : "docsButton",
                  text: VX(bx ? "codeEditor:tutorialHideDocs" : "codeEditor:tutorialDocs"),
                  enabled: !!XQ,
                  placement: "top",
                  waitForClick: !0,
                  onPrevious: bx && "welcome" === YQ ? FX : void 0,
                  children: (0, Nm.jsx)(Ua, {
                    id: "docs",
                    shown: aO("docs"),
                    toggle: nO("docs", (() => {
                      (0, hQ.f)(bx ? "hideDocsButton" : "docsButton"), tx(!bx), px(!1)
                    }))
                  })
                }), ox && (0, Nm.jsx)(Ua, {
                  id: "chat",
                  shown: aO("chat"),
                  toggle: nO("chat", (() => {
                    kx.current = !Jx, Ax(!Jx)
                  }))
                }), tX && (0, Nm.jsx)(Ua, {
                  id: "console",
                  shown: aO("console"),
                  toggle: nO("console", ZX.toggle)
                }), (0, Nm.jsx)(Ua, {
                  id: "worldView",
                  className: "CodeEditorWorldEntry",
                  shown: XO,
                  toggle: nO("worldView", MX)
                })]
              }), aQ && (0, Nm.jsx)(fQ.i, {
                tutorial: yQ,
                step: Bx ? "hideAiHelperButton" : "aiHelperButton",
                text: VX(Bx ? "codeEditorAiTutorial:hideAiHelperButton" : "welcome" === yQ ? "codeEditorAiTutorial:welcomeAiHelperButton" : "codeEditorAiTutorial:aiHelperButton"),
                enabled: !!XQ,
                placement: "top",
                waitForClick: !0,
                onPrevious: Bx && "welcome" === yQ ? bX : void 0,
                children: (0, Nm.jsx)(uX, {
                  className: "CodeEditorButton",
                  onClick: nO("ai", (() => {
                    (0, hQ.f)(Bx ? "hideAiHelperButton" : "aiHelperButton"), px(!Bx), tx(!1)
                  })),
                  children: Bx && !OO("ai") ? "Hide AI Helper" : DX ? "Fix error with AI" : "AI Helper"
                })
              }), (0, Nm.jsx)(GQ.g, {
                tooltipInner: VX("codeEditor:formatCodeTooltip"),
                placement: "top",
                children: (0, Nm.jsx)(Dm.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Om.k.LK("FormatCode")
                  },
                  children: VX("codeEditor:formatCode")
                })
              }), (0, Nm.jsx)(GQ.g, {
                tooltipInner: VX("codeEditor:copyCodeTooltip"),
                placement: "top",
                children: (0, Nm.jsx)(Dm.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    (0, Xm.i)(qm.current).then((() => {
                      Ja({
                        message: "Successfully copied code to clipboard",
                        type: "success"
                      })
                    })).catch((() => {
                      Ja({
                        message: "Failed to copy code to clipboard",
                        type: "warning"
                      })
                    }))
                  },
                  children: VX("codeEditor:copyCode")
                })
              }), (0, Nm.jsx)(GQ.g, {
                tooltipInner: VX(nx ? "codeEditor:hideTooltipsTooltip" : "codeEditor:showTooltipsTooltip"),
                placement: "top",
                children: (0, Nm.jsx)(Dm.f, {
                  className: "CodeEditorButton",
                  onClick: () => {
                    Yx(!nx)
                  },
                  children: VX(nx ? "codeEditor:hideTooltips" : "codeEditor:showTooltips")
                })
              }), !jm && (0, Nm.jsx)(GQ.g, {
                tooltipInner: VX("codeEditor:worldCodeTooltip"),
                placement: "top",
                hideTooltip: "worldCodeButton" === nQ,
                children: (0, Nm.jsx)(fQ.i, {
                  tutorial: "welcome",
                  step: "worldCodeButton",
                  text: VX("codeEditor:tutorialWorldCodeButton"),
                  enabled: !!XQ,
                  placement: "top",
                  waitForClick: !0,
                  children: (0, Nm.jsx)(Dm.G, {
                    className: "CodeEditorButton",
                    onClick: () => {
                      "worldCodeButton" === nQ && ((0, hQ.f)("worldCodeButton"), FQ.current = !0), Om.k.LK("EditLobbyCode", {
                        pos: zm
                      })
                    },
                    children: VX("codeEditor:worldCode")
                  })
                })
              }), (jm || na || aQ) && (0, Nm.jsx)(GQ.g, {
                tooltipInner: VX("codeEditor:moreOptionsTooltip"),
                placement: "top",
                children: (0, Nm.jsx)(Dm.f, {
                  className: "CodeEditorButton CodeEditorMoreButton",
                  onClick: () => {
                    JQ(!0)
                  },
                  children: (0, Nm.jsx)(Gm.d, {
                    name: "ellipsis"
                  })
                })
              })]
            }), tQ && (0, Nm.jsx)(fm.b, {
              middleScreenPopupContainerClassName: "CodeEditorMoreOptionsPopup",
              close: () => {
                JQ(!1)
              },
              body: (0, Nm.jsx)(sQ, {
                engine: na,
                onSetEngine: KX,
                aiHints: aQ ? {
                  shown: ex,
                  setShown: Fx
                } : null,
                isWorldCode: jm,
                variation: TQ ? {
                  name: uQ,
                  setName: PQ,
                  reload: cX
                } : null
              })
            })]
          });
        return jm ? Bm && (0, Nm.jsxs)(Ba.d, {
          className: Am()("CodeEditorBg", yO),
          bleed: !0,
          "data-taps-while-playing": "",
          children: [(0, Nm.jsx)(pa.h, {
            children: (0, Nm.jsxs)("div", {
              className: "CodeEditorBarControls",
              children: [eO, FO]
            })
          }), bO]
        }) : (0, Nm.jsxs)(bm.e, {
          className: Am()("CodeEditorBg", yO),
          close: za,
          escDoesExit: !1,
          show: Bm,
          togglePointerLock: !1,
          tapsWhilePlaying: !0,
          globallyUniqueKey: "CodeBlockEditor",
          children: [(0, Nm.jsx)("div", {
            className: "CodeEditorTitle",
            children: "Code Block"
          }), (0, Nm.jsxs)("div", {
            className: "CodeEditorTopBar",
            children: [(0, Nm.jsx)("div", {
              className: "CodeEditorTopLeft",
              children: eO
            }), (0, Nm.jsxs)("div", {
              className: "CodeEditorTopRight",
              children: [FO, (0, Nm.jsx)(GQ.g, {
                tooltipInner: VX("codeEditor:closeTooltip"),
                children: (0, Nm.jsx)("div", {
                  className: "CodeEditorCloseButtonClickZone",
                  "data-click-sound": "on",
                  onClick: () => {
                    za()
                  },
                  children: (0, Nm.jsx)(Dm.h, {
                    className: "CodeEditorCloseButton"
                  })
                })
              })]
            })]
          }), bO]
        })
      }))
  },
  42986: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => ym,
      f: () => Km
    });
    var am = Qm(54),
      Xm = Qm(1349),
      Om = Qm.n(Xm),
      nm = Qm(1934),
      gm = Qm(1375);
    const Ym = 200,
      cm = 160;

    function Km() {
      return window.matchMedia("(max-width: 900px)").matches
    }

    function ym(mm) {
      let {
        side: xm,
        defaultSize: Qm,
        covers: Xm,
        onClose: Km,
        className: ym,
        children: em
      } = mm;
      const Fm = (0, am.useRef)(null),
        [bm, Vm] = (0, am.useState)(null),
        [Dm, um] = (0, am.useState)(Qm);
      Dm !== Qm && (um(Qm), Vm(null));
      const Pm = (0, am.useRef)(null),
        tm = "top" === xm || "bottom" === xm,
        Jm = mm => tm ? mm.clientY : mm.clientX,
        Am = () => {
          Pm.current = null
        };
      return (0, gm.jsxs)("div", {
        ref: Fm,
        className: Om()("ResizableSidePanel", xm && `ResizableSidePanel-${xm}`, ym, {
          Covers: "always" === Xm,
          CoversWhenNarrow: "narrow" === Xm,
          Dragged: null !== bm
        }),
        style: {
          [tm ? "height" : "width"]: null !== bm && void 0 !== bm ? bm : Qm
        },
        children: [em, xm && (0, gm.jsx)("div", {
          className: "ResizableSidePanelHandle",
          role: "separator",
          "aria-orientation": tm ? "horizontal" : "vertical",
          onPointerDown: mm => {
            if (0 !== mm.button) return;
            mm.preventDefault();
            const xm = Fm.current,
              Qm = Array.from(xm.parentElement.children).reduce(((mm, Qm) => {
                const am = getComputedStyle(Qm);
                if (Qm === xm || "0" === am.flexGrow) return mm;
                const Xm = tm ? am.minHeight : am.minWidth,
                  Om = parseFloat(Xm);
                "auto" === Xm || Xm.endsWith("px") || console.warn(`ResizableSidePanel: a neighbour's minimum ${Xm} isn't a length, so it may be squeezed`);
                const nm = Math.max(cm, Om || 0);
                return mm + Math.max(0, (mm => tm ? mm.clientHeight : mm.clientWidth)(Qm) - nm)
              }), 0),
              am = tm ? xm.offsetHeight : xm.offsetWidth,
              Xm = Math.min(Ym, am),
              Om = Math.max(Xm, am + Qm);
            Pm.current = {
              start: Jm(mm),
              startSize: am,
              minSize: Xm,
              maxSize: Om
            }, mm.currentTarget.setPointerCapture(mm.pointerId)
          },
          onPointerMove: mm => {
            const Qm = Pm.current;
            if (!Qm) return;
            const am = "right" === xm || "bottom" === xm ? Qm.start - Jm(mm) : Jm(mm) - Qm.start;
            Vm(Math.min(Qm.maxSize, Math.max(Qm.minSize, Qm.startSize + am)))
          },
          onPointerUp: Am,
          onPointerCancel: Am,
          onLostPointerCapture: Am
        }), Km && (0, gm.jsx)(nm.h, {
          className: "ResizableSidePanelClose",
          onClick: Km
        })]
      })
    }
  },
  42996: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Xm
    });
    var am = Qm(42906);

    function Xm(mm, xm) {
      var Qm;
      const am = Om(mm, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2]),
        Xm = null === (Qm = /^([\w$.]+) (?:needs|couldn't|didn't|isn't a function)/.exec(am)) || void 0 === Qm ? void 0 : Qm[1],
        nm = Xm && void 0 !== xm ? function(mm, xm) {
          const Qm = xm.replace(/[$.]/g, "\\$&"),
            am = new RegExp(`(^|[^\\w$.])${Qm}\\s*\\(`),
            Xm = mm.split("\n").flatMap(((mm, xm) => am.test(mm) ? [xm + 1] : []));
          return 1 === Xm.length ? Xm[0] : void 0
        }(xm, Xm) : void 0;
      return nm ? {
        text: Om(mm, !1),
        line: nm
      } : {
        text: am
      }
    }

    function Om(mm, xm) {
      const Qm = mm.replace(am.i, ""),
        [Xm, ...Om] = Qm.split("\n"),
        {
          when: nm,
          rest: gm
        } = function(mm) {
          const xm = /^Error in world code init:\s*/.exec(mm);
          if (xm) return {
            when: "when your world started",
            rest: mm.slice(xm[0].length)
          };
          const Qm = /^World code (?:error|could not start):\s*/.exec(mm);
          if (Qm) return {
            when: "",
            rest: mm.slice(Qm[0].length)
          };
          const am = /^World code (\w+):\s*/.exec(mm);
          return am ? {
            when: `in ${am[1]}`,
            rest: mm.slice(am[0].length)
          } : {
            when: "",
            rest: mm
          }
        }(Xm.trim()),
        Ym = nm && xm ? ` ${nm}` : "",
        cm = /(?:ApiError:\s*)?(\w+) didn't work/.exec(gm);
      if (cm) {
        var Km, ym, em, Fm, bm;
        const mm = /^Invalid argument #(\d+)(?:\s*\(([^)]*)\))?:?\s*(.*)$/.exec(null !== (Km = null === (ym = Om[0]) || void 0 === ym ? void 0 : ym.trim()) && void 0 !== Km ? Km : ""),
          xm = null === (em = /^Expected(?: type)?:?\s*(.*)$/.exec(null !== (Fm = null === (bm = Om[1]) || void 0 === bm ? void 0 : bm.trim()) && void 0 !== Fm ? Fm : "")) || void 0 === em ? void 0 : em[1],
          Qm = xm ? function(mm) {
            const xm = mm.split(/\s+or\s+/)[0].trim();
            return /^(a|an|the)\s/i.test(xm) || !/^[a-z]/i.test(xm) ? xm : `${/^[aeiou]/i.test(xm)?"an":"a"} ${xm}`
          }(xm) : void 0;
        return Qm && null !== mm && void 0 !== mm && mm[3] ? `api.${cm[1]} needs ${Qm}, but it got ${mm[3]}${Ym}.` : mm ? `api.${cm[1]} couldn't use its ${Vm=Number(mm[1]),1===Vm?"first":2===Vm?"second":3===Vm?"third":4===Vm?"fourth":`#${Vm}`} argument${Ym}.${Qm?` It needs ${Qm}.`:""}` : `api.${cm[1]} didn't work${Ym}.`
      }
      var Vm;
      const Dm = /TypeError:\s*(?:(.+?) is )?not a function/.exec(gm);
      if (Dm) return Dm[1] ? `${Dm[1]} isn't a function${Ym}. Check its name is spelt exactly right.` : `Your code called something that isn't a function${Ym}. Check each name it calls is spelt exactly right.`;
      const um = /ReferenceError:\s*'?([^'\s]+)'? is not defined/.exec(gm);
      if (um) return `${um[1]} isn't defined${Ym}. Check the spelling, or create it before using it.`;
      const Pm = /TypeError:\s*[Cc]annot read propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(reading '([^']+)'\))?/.exec(gm);
      if (Pm) {
        var tm;
        const mm = null !== (tm = Pm[1]) && void 0 !== tm ? tm : Pm[3];
        return `Your code tried to read${mm?` .${mm}`:" something"} from ${Pm[2]}${Ym}: a value it expected wasn't there.`
      }
      const Jm = /TypeError:\s*[Cc]annot set propert(?:y|ies) (?:'([^']+)' )?of (undefined|null)(?: \(setting '([^']+)'\))?/.exec(gm);
      if (Jm) {
        var Am;
        const mm = null !== (Am = Jm[1]) && void 0 !== Am ? Am : Jm[3];
        return `Your code tried to set ${mm?`.${mm}`:"something"} on ${Jm[2]}${Ym}: a value it expected wasn't there.`
      }
      const Zm = /TypeError:\s*[Cc]annot create property '([^']+)' on (number|string|boolean|bigint) '(.*)'/.exec(gm);
      if (Zm) {
        const [, mm, xm, Qm] = Zm, {
          thing: am,
          kind: Xm
        } = function(mm, xm) {
          return "string" === mm ? {
            thing: `the text "${xm}"`,
            kind: "text"
          } : "boolean" === mm ? {
            thing: `the value ${xm}`,
            kind: "true or false"
          } : {
            thing: `the number ${xm}`,
            kind: "a number"
          }
        }(xm, Qm);
        return `Your code tried to give ${am} a .${mm}${Ym}, but ${Xm} can't hold anything.`
      }
      return /RangeError:\s*Maximum call stack size exceeded|InternalError:\s*stack overflow/.test(gm) ? `A function kept calling itself and never stopped${Ym}.` : `Your code hit an error${Ym}: ${gm.replace(/^\w*Error:\s*/,"")}`
    }
  },
  42964: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym,
      h: () => gm,
      l: () => nm
    });
    var am = Qm(42968),
      Xm = Qm(42970),
      Om = Qm(1375);
    const nm = new am.e("aiHelperMistralSafetyCheck"),
      gm = new Xm.c((() => {
        nm.set(!0)
      }), {
        title: "aiHelperSafetyCheck:title",
        confirmText: "aiHelperSafetyCheck:turnOn",
        notice: async () => {
          const {
            WorldCodeAiMistralNotice: mm
          } = await Qm.e(195).then((() => Qm(10979)));
          return (0, Om.jsx)(mm, {})
        },
        optOut: {
          cancelText: "aiHelperSafetyCheck:noThanks",
          decline: () => {
            nm.set(!1)
          }
        }
      });
    async function Ym() {
      return null !== await nm.refresh() ? nm.get() : null === nm.getPlayer() ? (console.warn("AI Helper: the safety check was asked about while no login was settled"), null) : (await gm.ask(), nm.get())
    }
  },
  42970: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm
    });
    var am = Qm(42933);
    class Xm {
      constructor(mm, xm) {
        this.accept = mm, this.popup = xm, this.isAsking = !1, this.closePopup = null
      }
      async ask() {
        if (this.isAsking) return !1;
        this.isAsking = !0;
        try {
          var mm, xm;
          const [{
            NotificationProvider: Om
          }, nm] = await Promise.all([Promise.resolve().then((() => Qm(1805))), this.popup.notice()]), gm = Om.showPromptPopup({
            title: this.popup.title,
            subtitle: nm,
            confirmText: this.popup.confirmText,
            cancelText: null !== (mm = null === (xm = this.popup.optOut) || void 0 === xm ? void 0 : xm.cancelText) && void 0 !== mm ? mm : "general:cancel",
            tone: void 0 === this.popup.optOut ? "default" : "neutral",
            disablePressBackgroundToClose: void 0 !== this.popup.optOut,
            middleScreenPopupContainerClassName: am.b
          });
          this.closePopup = gm.tearDownNotification;
          const Ym = await gm.getResult();
          if (!0 === Ym) this.accept();
          else if (!1 === Ym) {
            var Xm;
            null === (Xm = this.popup.optOut) || void 0 === Xm || Xm.decline()
          }
          return !0 === Ym
        } finally {
          this.isAsking = !1, this.closePopup = null
        }
      }
      close() {
        return !!this.closePopup && (this.closePopup(), !0)
      }
    }
  },
  43028: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm,
      d: () => am
    });
    const am = {
      key: "worldCode",
      label: "World Code",
      codeBlock: !1
    };

    function Xm(mm, xm, Qm) {
      return {
        key: mm,
        label: `Code block at ${xm.join(", ")}`,
        codeBlock: !0,
        pos: xm,
        canChangePos: Qm
      }
    }
  },
  43019: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => am,
      g: () => Om,
      k: () => nm,
      o: () => Xm
    });
    const am = "code block",
      Xm = "World Code/";

    function Om(mm) {
      return mm.trim().toLowerCase().startsWith(Xm.toLowerCase())
    }

    function nm(mm) {
      return mm.trim().slice(Xm.length).replace(/^\.?\//, "")
    }
  },
  42968: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Ym,
      h: () => Km
    });
    var am = Qm(54),
      Xm = Qm(23),
      Om = Qm(32);
    let nm = null;
    async function gm() {
      var mm, xm;
      return nm ??= Promise.resolve().then((() => Qm(1397))).then((mm => mm.userContextManager)), null !== (mm = null === (xm = (await nm).peekCurrentUserContextOwner()) || void 0 === xm ? void 0 : xm.whamm) && void 0 !== mm ? mm : null
    }
    class Ym {
      constructor(mm) {
        this.storageKey = mm, this.player = null, this.accountChanges = 0, this.unsaved = new Map, this.listeners = new Set, this.listening = !1, this.subscribe = mm => (this.listen(), this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        })
      }
      get() {
        var mm, xm;
        return null === this.player ? null : null !== (mm = null !== (xm = this.unsaved.get(this.player)) && void 0 !== xm ? xm : this.readAnswers()[this.player]) && void 0 !== mm ? mm : null
      }
      getPlayer() {
        return this.player
      }
      async refresh() {
        this.listen();
        const mm = this.accountChanges,
          xm = await gm().catch((mm => (console.error(`AI Helper: couldn't look up the player for ${this.storageKey}`, mm), null)));
        return null !== xm && xm !== this.player && mm === this.accountChanges && (this.player = xm, this.notify()), this.get()
      }
      set(mm) {
        null !== this.player ? (Om.f.setItem(this.storageKey, {
          ...this.readAnswers(),
          [this.player]: mm
        }) ? this.unsaved.delete(this.player) : this.unsaved.set(this.player, mm), this.notify()) : console.warn(`AI Helper: ${this.storageKey} answered before the player was known`)
      }
      readAnswers() {
        const mm = Om.f.getItem(this.storageKey);
        return null !== mm && "object" === typeof mm ? mm : {}
      }
      listen() {
        this.listening || (this.listening = !0, window.addEventListener("storage", (() => {
          this.notify()
        })), Xm.k.subscribe("userContextUpdated", (() => {
          this.accountChanges++, null !== this.player && (this.player = null, this.notify()), this.refresh()
        })))
      }
      notify() {
        for (const mm of this.listeners) mm()
      }
    }

    function cm(mm) {
      return {
        answer: mm.get(),
        hasPlayer: null !== mm.getPlayer()
      }
    }

    function Km(mm) {
      const [xm, Qm] = (0, am.useState)((() => cm(mm)));
      return (0, am.useEffect)((() => {
        const xm = mm.subscribe((() => {
          Qm(cm(mm))
        }));
        return mm.refresh(), xm
      }), [mm]), xm
    }
  },
  42974: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm,
      f: () => cm,
      g: () => Km,
      h: () => bm,
      l: () => ym,
      o: () => Ym,
      p: () => em,
      q: () => Fm,
      r: () => Vm
    });
    var am = Qm(54),
      Xm = Qm(32),
      Om = Qm(89);
    class nm {
      constructor(mm, xm, Qm) {
        let am = !(arguments.length > 3 && void 0 !== arguments[3]) || arguments[3];
        this.storageKey = mm, this.defaultValue = xm, this.parse = Qm, this.canChange = am, this.value = null, this.listeners = new Set, this.get = () => {
          if (!this.canChange) return this.defaultValue;
          var mm;
          null === this.value && (this.value = null !== (mm = this.parse(Xm.f.getItem(this.storageKey))) && void 0 !== mm ? mm : this.defaultValue);
          return this.value
        }, this.set = mm => {
          this.value = mm, Xm.f.setItem(this.storageKey, mm);
          for (const xm of this.listeners) xm(mm)
        }
      }
      subscribe(mm) {
        return this.listeners.add(mm), () => {
          this.listeners.delete(mm)
        }
      }
    }

    function gm(mm) {
      return "boolean" === typeof mm ? mm : null
    }
    const Ym = new nm("codeEditorLightMode", !1, gm),
      cm = new nm("codeEditorAiHints", !0, gm),
      Km = new nm("codeEditorAiKeySafetyCheck", !0, gm, Om.featureFlags.isOwnTopLevelSite),
      ym = new nm("codeEditorErrorNotes", !0, gm),
      em = new nm("codeEditorLogNotes", !1, gm),
      Fm = new nm("codeEditorWhatRan", !1, gm),
      bm = new nm("codeEditorConsoleShown", !0, gm);

    function Vm(mm) {
      const [xm, Qm] = (0, am.useState)(mm.get);
      return (0, am.useEffect)((() => {
        const xm = mm.subscribe(Qm);
        return Qm(mm.get()), xm
      }), [mm]), [xm, mm.set]
    }
  },
  42933: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => am
    });
    const am = "CodeEditorPopup"
  },
  42979: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => cm,
      e: () => Ym
    });
    var am = Qm(1805),
      Xm = Qm(42964),
      Om = Qm(42974),
      nm = Qm(42933);

    function gm(mm, xm, Qm) {
      mm ? Qm(!0) : am.NotificationProvider.showPromptPopup({
        title: xm,
        confirmText: "general:yes",
        tone: "destructive",
        cancelText: "general:no",
        middleScreenPopupContainerClassName: nm.b
      }).getResult().then((mm => {
        !0 === mm && Qm(!1)
      }))
    }

    function Ym(mm) {
      gm(mm, "aiHelperSafetyCheck:offWarning", (mm => {
        Xm.l.set(mm)
      }))
    }

    function cm(mm) {
      gm(mm, "codeEditorAiKeySafetyCheck:offWarning", Om.g.set)
    }
  },
  42998: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm,
      g: () => Om,
      h: () => nm
    });
    var am = Qm(42906);

    function Xm(mm, xm) {
      return "errors" === xm ? (0, am.m)(mm.kind) : "logs" !== xm || ("log" === mm.kind || "result" === mm.kind)
    }

    function Om(mm) {
      return "pending" === mm.verdict
    }

    function nm(mm) {
      return mm.findLast((mm => !Om(mm)))
    }
  },
  43009: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Om
    });
    var am = Qm(42906);

    function Xm(mm) {
      var xm;
      let {
        kind: Qm,
        text: am,
        callback: Xm,
        codeBlock: Om,
        location: nm
      } = mm;
      return JSON.stringify([Qm, null !== Xm && void 0 !== Xm ? Xm : null, null !== Om && void 0 !== Om ? Om : null, nm ? [nm.path, nm.line, null !== (xm = nm.column) && void 0 !== xm ? xm : null] : null, am])
    }
    class Om {
      constructor() {
        this.nextEntryId = 1, this.outputRunEntryIds = new Map
      }
      forgetRepeats() {
        this.outputRunEntryIds.clear()
      }
      add(mm, xm, Qm, Om, nm, gm) {
        var Ym, cm;
        const Km = function(mm, xm) {
            return "log" === mm ? xm.replace(/^Log: /, "") : "error" === mm ? xm.replace(am.i, "") : xm
          }(Qm.kind, Om),
          ym = null !== (Ym = Qm.repeats) && void 0 !== Ym ? Ym : 1,
          em = null === (cm = Qm.codeBlock) || void 0 === cm ? void 0 : cm.pos,
          Fm = Xm({
            kind: Qm.kind,
            text: Km,
            callback: Qm.callback,
            codeBlock: em,
            location: Qm.location
          }),
          bm = this.outputRunEntryIds.get(Fm),
          Vm = void 0 === bm ? -1 : mm.findIndex((mm => mm.id === bm));
        if (-1 !== Vm) {
          const Qm = {
            ...mm[Vm],
            count: mm[Vm].count + ym,
            lastAt: gm
          };
          return {
            entries: [...mm.slice(0, Vm), Qm, ...mm.slice(Vm + 1)],
            runs: xm
          }
        }
        const Dm = {
          id: this.nextEntryId++,
          kind: Qm.kind,
          text: Km,
          ...void 0 !== Qm.callback ? {
            callback: Qm.callback
          } : {},
          ...em ? {
            codeBlock: em
          } : {},
          ...Qm.location ? {
            location: Qm.location
          } : {},
          count: ym,
          lastAt: gm,
          runId: nm
        };
        if (this.outputRunEntryIds.set(Fm, Dm.id), mm.length < 500) return {
          entries: [...mm, Dm],
          runs: xm
        };
        const um = [...mm, Dm],
          Pm = um.findIndex((mm => {
            let {
              kind: xm
            } = mm;
            return !(0, am.m)(xm)
          })),
          tm = -1 === Pm ? 0 : Pm,
          Jm = um[tm],
          Am = [...um.slice(0, tm), ...um.slice(tm + 1)],
          Zm = Xm(Jm);
        return this.outputRunEntryIds.get(Zm) === Jm.id && this.outputRunEntryIds.delete(Zm), {
          entries: Am,
          runs: xm.filter((mm => mm.id >= Am[0].runId))
        }
      }
    }
  },
  43e3: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => cm,
      f: () => Km
    });
    var am = Qm(42906),
      Xm = Qm(3944),
      Om = Qm(42654),
      nm = Qm(43009),
      gm = Qm(42998),
      Ym = Qm(43017);
    const cm = 2e4;
    const Km = new class {
      constructor(mm) {
        this.deps = mm, this.state = {
          entries: [],
          runs: [],
          activity: null
        }, this.listeners = new Set, this.errorListeners = new Set, this.stopListening = [], this.nextRunId = 1, this.entryMerger = new nm.d, this.outputLoad = null, this.lateRunId = null, this.leaveArmed = !1, this.getState = () => this.state, this.subscribe = mm => (this.listeners.add(mm), this.listen(), () => {
          this.listeners.delete(mm), this.stopIfUnheard()
        }), this.subscribeErrors = mm => (this.errorListeners.add(mm), this.listen(), () => {
          this.errorListeners.delete(mm), this.stopIfUnheard()
        })
      }
      startRun() {
        this.addRun("pending", !0), this.deps.setTimeout((() => {
          this.settleUnansweredRuns()
        }), cm)
      }
      clear() {
        var mm, xm;
        this.entryMerger.forgetRepeats();
        const Qm = null !== (mm = null === (xm = (0, gm.h)(this.state.runs)) || void 0 === xm ? void 0 : xm.id) && void 0 !== mm ? mm : 0,
          am = this.state.runs.filter((mm => mm.id >= Qm));
        this.setState({
          ...this.state,
          entries: [],
          runs: am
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
        const xm = (0, gm.h)(this.state.runs),
          Qm = new Set(this.state.entries.map((mm => mm.runId)));
        return mm.filter((mm => (0, gm.g)(mm) || mm === xm || Qm.has(mm.id)))
      }
      addRun(mm, xm) {
        this.armLeave();
        const Qm = "pending" === mm,
          am = this.withoutEmptyRuns(this.state.runs),
          Xm = am.findIndex(gm.g),
          Om = Qm || -1 === Xm ? am.length : Xm,
          nm = Om === am.length ? this.nextRunId : am[Om].id;
        this.nextRunId++;
        const Ym = {
            id: nm,
            startedAt: this.deps.now(),
            verdict: mm,
            callbacks: [],
            mine: xm
          },
          cm = am.slice(Om).map((mm => ({
            ...mm,
            id: mm.id + 1
          }))),
          Km = [...am.slice(0, Om), Ym, ...cm];
        return Qm ? this.setState({
          ...this.state,
          runs: Km
        }) : this.beginOutputRun(Km, mm), nm
      }
      beginOutputRun(mm, xm) {
        this.entryMerger.forgetRepeats(), this.setState({
          ...this.state,
          runs: mm,
          activity: "notStarted" === xm ? this.state.activity : null
        })
      }
      updateRun(mm, xm) {
        const Qm = this.state.runs.map((Qm => Qm.id === mm ? {
          ...Qm,
          ...xm
        } : Qm));
        this.setState({
          ...this.state,
          runs: Qm
        })
      }
      answerRun(mm) {
        var xm, Qm, am;
        const Xm = this.state.runs.at(-1),
          Om = (null === Xm || void 0 === Xm ? void 0 : Xm.id) === this.lateRunId && "unchanged" === Xm.verdict && this.deps.now() - Xm.startedAt < 6e4,
          nm = null !== (xm = this.state.runs.findLast(gm.g)) && void 0 !== xm ? xm : Om ? Xm : void 0;
        if (!nm) return null;
        this.lateRunId = null;
        const Ym = null !== (Qm = null === (am = (0, gm.h)(this.state.runs)) || void 0 === am ? void 0 : am.callbacks) && void 0 !== Qm ? Qm : [];
        return this.beginOutputRun(this.state.runs.map((xm => xm === nm ? {
          ...xm,
          verdict: mm,
          callbacks: []
        } : (0, gm.g)(xm) ? {
          ...xm,
          verdict: "unchanged",
          callbacks: Ym
        } : xm)), mm), nm.id
      }
      settleUnansweredRuns() {
        var mm, xm;
        const Qm = this.deps.now(),
          am = this.state.runs.filter((mm => (0, gm.g)(mm) && Qm - mm.startedAt >= cm));
        if (0 === am.length) {
          const mm = this.state.runs.find(gm.g);
          return void(mm && this.deps.setTimeout((() => {
            this.settleUnansweredRuns()
          }), mm.startedAt + cm - Qm))
        }
        const Xm = null !== (mm = null === (xm = (0, gm.h)(this.state.runs)) || void 0 === xm ? void 0 : xm.callbacks) && void 0 !== mm ? mm : [];
        this.entryMerger.forgetRepeats(), this.lateRunId = am[am.length - 1].id;
        const Om = this.state.runs.map((mm => am.includes(mm) ? {
          ...mm,
          verdict: "unchanged",
          callbacks: Xm
        } : mm));
        this.setState({
          ...this.state,
          runs: Om
        })
      }
      followLoad(mm, xm) {
        var Qm;
        const am = this.outputLoad;
        if (null !== am && mm <= am.load && (null !== am.runId || !xm)) return this.outputLoad = {
          ...am,
          started: am.started || xm
        }, this.outputLoad;
        const Xm = null === am && !xm && !this.state.runs.some(gm.g) ? null : null !== (Qm = this.answerRun("running")) && void 0 !== Qm ? Qm : this.addRun("running", !1);
        return this.outputLoad = {
          load: mm,
          runId: Xm,
          started: xm
        }, this.outputLoad
      }
      addLine(mm) {
        var xm;
        let {
          content: Qm,
          worldCodeOutput: Om
        } = mm;
        if (!Om) return;
        this.armLeave();
        const nm = void 0 === Om.load ? null : this.followLoad(Om.load, "started" === Om.kind);
        if ("started" === Om.kind) {
          var Ym;
          if (nm && null !== nm.runId) this.updateRun(nm.runId, {
            verdict: "running",
            callbacks: null !== (Ym = Om.callbacks) && void 0 !== Ym ? Ym : [],
            mine: !0 === Om.submittedByYou
          });
          return
        }
        const cm = "notStarted" === Om.kind || "error" === Om.kind && Om.callback === am.h;
        nm && null !== nm.runId && cm && !nm.started ? this.updateRun(nm.runId, {
          verdict: "failed",
          callbacks: []
        }) : "notStarted" !== Om.kind || null !== (null === nm || void 0 === nm ? void 0 : nm.runId) && (nm || null !== this.answerRun("notStarted")) || this.addRun("notStarted", !1);
        const Km = (0, Xm.d)(Qm),
          ym = (0, gm.h)(this.state.runs),
          em = null !== (xm = null === ym || void 0 === ym ? void 0 : ym.id) && void 0 !== xm ? xm : 0,
          Fm = (0, am.m)(Om.kind),
          {
            entries: bm,
            runs: Vm
          } = this.entryMerger.add(this.state.entries, this.state.runs, Om, Km, em, this.deps.now());
        if (this.setState({
            ...this.state,
            entries: bm,
            runs: Vm
          }), Fm) {
          var Dm;
          const mm = {
            text: Km,
            runId: em,
            mine: null !== (Dm = null === ym || void 0 === ym ? void 0 : ym.mine) && void 0 !== Dm && Dm
          };
          for (const xm of this.errorListeners) xm(mm)
        }
      }
      addActivity(mm) {
        let {
          load: xm,
          windowMs: Qm,
          callbacks: am
        } = mm;
        if (this.armLeave(), this.followLoad(xm, !1).load !== xm) return;
        const Xm = this.deps.now(),
          Om = {
            windowMs: Qm,
            callbacks: am.map((mm => {
              let {
                callback: xm,
                runs: Qm,
                recentRuns: am,
                errors: Om,
                ms: nm,
                lastRanMsAgo: gm
              } = mm;
              return {
                callback: xm,
                runs: Qm,
                recentRuns: am,
                errors: Om,
                ms: nm,
                lastRanAt: null === gm ? null : Xm - gm
              }
            })).sort(((mm, xm) => mm.callback.localeCompare(xm.callback)))
          };
        this.setState({
          ...this.state,
          activity: Om
        })
      }
      setState(mm) {
        this.state = mm;
        for (const xm of this.listeners) xm()
      }
    }({
      source: new Ym.c,
      onNextLeave: Om.b,
      now: Date.now,
      setTimeout: (mm, xm) => {
        window.setTimeout(mm, xm)
      }
    })
  },
  43017: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => Xm
    });
    var am = Qm(23);
    class Xm {
      subscribeChat(mm) {
        return (0, am.n)("chat", mm)
      }
      subscribeActivity(mm) {
        return (0, am.n)("worldCodeCallbackActivity", mm)
      }
      subscribeRuns(mm) {
        return (0, am.n)("codeBlockRun", mm)
      }
    }
  },
  42955: (mm, xm, Qm) => {
    Qm.d(xm, {
      C: () => om,
      G: () => Sm,
      K: () => fm,
      d: () => bm,
      g: () => Ym,
      i: () => Vm,
      j: () => rm,
      l: () => gm,
      o: () => Km,
      q: () => Fm,
      r: () => Dm,
      s: () => Jm,
      u: () => dm,
      w: () => Tm,
      x: () => em,
      y: () => hm
    });
    var am = Qm(5061),
      Xm = Qm(42948);
    const Om = "bloxd-world-code-directory-sync",
      nm = "handles",
      gm = "[INVALID SCHEMATIC PLACEHOLDER]";

    function Ym(mm, xm) {
      return `${mm}::${xm}`
    }
    const cm = new Set(["node_modules", ".git"]);

    function Km() {
      return "undefined" !== typeof window && "function" === typeof window.showDirectoryPicker
    }

    function ym() {
      return new Promise(((mm, xm) => {
        const Qm = indexedDB.open(Om, 1);
        Qm.onupgradeneeded = () => {
          const mm = Qm.result;
          mm.objectStoreNames.contains(nm) || mm.createObjectStore(nm)
        }, Qm.onsuccess = () => {
          mm(Qm.result)
        }, Qm.onerror = () => {
          var mm;
          xm(null !== (mm = Qm.error) && void 0 !== mm ? mm : new Error("Failed to open directory sync IndexedDB"))
        }
      }))
    }
    async function em(mm, xm) {
      const Qm = await ym();
      try {
        await new Promise(((am, Xm) => {
          const Om = Qm.transaction(nm, "readwrite");
          Om.objectStore(nm).put(xm, mm), Om.oncomplete = () => {
            am()
          }, Om.onerror = () => {
            var mm;
            Xm(null !== (mm = Om.error) && void 0 !== mm ? mm : new Error("Failed to store directory handle"))
          }
        }))
      } finally {
        Qm.close()
      }
    }
    async function Fm(mm) {
      const xm = await ym();
      try {
        return await new Promise(((Qm, am) => {
          const Xm = xm.transaction(nm, "readonly").objectStore(nm).get(mm);
          Xm.onsuccess = () => {
            var mm;
            Qm(null !== (mm = Xm.result) && void 0 !== mm ? mm : null)
          }, Xm.onerror = () => {
            var mm;
            am(null !== (mm = Xm.error) && void 0 !== mm ? mm : new Error("Failed to load directory handle"))
          }
        }))
      } finally {
        xm.close()
      }
    }
    async function bm(mm) {
      const xm = await ym();
      try {
        await new Promise(((Qm, am) => {
          const Xm = xm.transaction(nm, "readwrite");
          Xm.objectStore(nm).delete(mm), Xm.oncomplete = () => {
            Qm()
          }, Xm.onerror = () => {
            var mm;
            am(null !== (mm = Xm.error) && void 0 !== mm ? mm : new Error("Failed to clear directory handle"))
          }
        }))
      } finally {
        xm.close()
      }
    }
    async function Vm(mm) {
      const xm = {
        mode: arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "readwrite"
      };
      return "granted" === await mm.queryPermission(xm) || "granted" === await mm.requestPermission(xm)
    }
    async function Dm(mm) {
      if (!Km()) return null;
      try {
        const xm = await window.showDirectoryPicker({
          mode: "readwrite"
        });
        return await em(mm, xm), xm
      } catch (xm) {
        if (function(mm) {
            return mm instanceof DOMException && "AbortError" === mm.name
          }(xm)) return null;
        throw xm
      }
    }

    function um(mm) {
      return mm.startsWith(".") || cm.has(mm)
    }

    function Pm(mm) {
      if (!mm) return !0;
      const xm = mm.split("/");
      for (const Qm of xm)
        if ("" === Qm || "." === Qm || ".." === Qm) return !1;
      return !0
    }
    async function tm(mm, xm, Qm) {
      for await (const [Om, nm] of mm.entries()) {
        if ("directory" === nm.kind) {
          if (um(Om)) continue;
          const mm = xm ? `${xm}/${Om}` : Om;
          if (!Pm(mm)) continue;
          await tm(nm, mm, Qm);
          continue
        }
        const mm = xm ? `${xm}/${Om}` : Om;
        if (!(0, am.u)(mm) && !(0, Xm.e)(mm)) continue;
        const gm = await nm.getFile();
        Qm[mm] = (0, Xm.e)(mm) ? await sm(gm) : await gm.text()
      }
    }
    async function Jm(mm) {
      const xm = {};
      return await tm(mm, "", xm), xm
    }

    function Am(mm) {
      return !(!mm || mm !== mm.trim() || mm.startsWith("/") || mm.includes("\\") || mm.includes("\0")) && Pm(mm)
    }
    async function Zm(mm, xm, Qm) {
      const am = xm.split("/"),
        Xm = am[am.length - 1];
      let Om = mm;
      for (let nm = 0; nm < am.length - 1; nm++) Om = await Om.getDirectoryHandle(am[nm], {
        create: Qm
      });
      return {
        dir: Om,
        fileName: Xm
      }
    }
    async function km(mm, xm, Qm) {
      if (!Am(xm)) throw new Error(`Refusing to write unsafe path: ${xm}`);
      const {
        dir: am,
        fileName: Xm
      } = await Zm(mm, xm, !0), Om = await am.getFileHandle(Xm, {
        create: !0
      }), nm = await Om.createWritable();
      await nm.write(Qm), await nm.close()
    }
    async function om(mm, xm, Qm) {
      const am = await async function(mm, xm) {
        if (!Am(xm)) return null;
        try {
          const {
            dir: Qm,
            fileName: am
          } = await Zm(mm, xm, !1), Xm = await Qm.getFileHandle(am), Om = await Xm.getFile();
          return await Om.text()
        } catch (Qm) {
          if (Qm instanceof DOMException && ("NotFoundError" === Qm.name || "NotAllowedError" === Qm.name)) return null;
          throw Qm
        }
      }(mm, xm);
      am !== Qm && await km(mm, xm, Qm)
    }
    async function Sm(mm, xm, Qm) {
      if (!(0, am.u)(xm) && !(0, Xm.e)(xm)) throw new Error(`Refusing to write non-allowlisted path: ${xm}`);
      if ((0, Xm.e)(xm)) {
        if (await Gm(mm, xm) === gm) throw new Error(`Move the binary schematic ${xm} outside the linked folder before syncing its placeholder`)
      }
      await km(mm, xm, Qm)
    }
    async function Tm(mm, xm) {
      if (!Am(xm)) throw new Error(`Refusing to remove unsafe path: ${xm}`);
      try {
        const {
          dir: Qm,
          fileName: am
        } = await Zm(mm, xm, !1);
        await Qm.removeEntry(am)
      } catch (Qm) {
        if (Qm instanceof DOMException && ("NotFoundError" === Qm.name || "NotAllowedError" === Qm.name)) return;
        throw Qm
      }
    }
    async function rm(mm, xm) {
      if (!Am(xm)) return null;
      try {
        const Qm = xm.split("/");
        let am = mm;
        for (const mm of Qm) am = await am.getDirectoryHandle(mm);
        return am
      } catch (Qm) {
        if (Qm instanceof DOMException && ("NotFoundError" === Qm.name || "NotAllowedError" === Qm.name)) return null;
        throw Qm
      }
    }
    async function dm(mm, xm) {
      if ((0, am.u)(xm) || (0, Xm.e)(xm)) {
        if ((0, Xm.e)(xm)) {
          if (await Gm(mm, xm) === gm) throw new Error(`Refusing to remove a binary schematic: ${xm}`)
        }
        await Tm(mm, xm)
      }
    }
    async function sm(mm) {
      if (mm.size > 64) return gm;
      const xm = await mm.text();
      return Array.from(xm).some((mm => {
        const xm = mm.charCodeAt(0);
        return xm < 9 || xm > 13 && xm < 32 || 65533 === xm
      })) ? gm : xm
    }
    async function Gm(mm, xm) {
      try {
        const {
          dir: Qm,
          fileName: am
        } = await Zm(mm, xm, !1);
        return await sm(await (await Qm.getFileHandle(am)).getFile())
      } catch (Qm) {
        if (Qm instanceof DOMException && "NotFoundError" === Qm.name) return null;
        throw Qm
      }
    }
    async function fm(mm, xm) {
      const Qm = await Jm(mm);
      for (const am of Object.keys(Qm)) am in xm || (0, Xm.e)(am) || await dm(mm, am);
      for (const [Om, nm] of Object.entries(xm))((0, am.u)(Om) || (0, Xm.e)(Om)) && await Sm(mm, Om, nm)
    }

    function hm(mm, xm) {
      var Qm, am;
      let Xm = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : {};
      const Om = null !== (Qm = Xm.debounceMs) && void 0 !== Qm ? Qm : 300,
        nm = null !== (am = Xm.pollMs) && void 0 !== am ? am : 1e3;
      let gm = !1,
        Ym = null,
        cm = null,
        Km = null;
      const ym = () => {
          gm || (Ym && clearTimeout(Ym), Ym = setTimeout((() => {
            Ym = null, em()
          }), Om))
        },
        em = async () => {
          if (!gm) try {
            if (!await Vm(mm, "readwrite")) return;
            const Qm = await Jm(mm);
            gm || xm(Qm)
          } catch (Qm) {
            console.error("[WorldCodeDirectorySync] Failed to read watched directory", Qm)
          }
        };
      em();
      const Fm = window.FileSystemObserver;
      if (Fm) try {
        Km = new Fm((() => {
          ym()
        })), Km.observe(mm, {
          recursive: !0
        })
      } catch (bm) {
        console.warn("[WorldCodeDirectorySync] FileSystemObserver unavailable, falling back to polling", bm), Km = null
      }
      return Km || (cm = setInterval((() => {
        ym()
      }), nm)), () => {
        gm = !0, Ym && clearTimeout(Ym), cm && clearInterval(cm), Km && Km.disconnect()
      }
    }
  },
  42703: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => tm
    });
    var am = Qm(1523),
      Xm = Qm(54),
      Om = Qm(63),
      nm = Qm(1469),
      gm = Qm(1349),
      Ym = Qm.n(gm),
      cm = Qm(2403),
      Km = Qm(1835),
      ym = Qm(1541),
      em = Qm(1969),
      Fm = Qm(2282),
      bm = Qm(1963),
      Vm = Qm(2294),
      Dm = Qm(1929),
      um = Qm(1375);
    const Pm = 14;

    function tm(mm) {
      let {
        className: xm,
        triggerElementRef: Qm,
        options: gm
      } = mm;
      const {
        t: tm
      } = (0, nm.A)(), [Jm, Am] = (0, Xm.useState)(!1), [Zm, km] = (0, Xm.useState)({
        x: 0,
        y: 0
      }), om = (0, Xm.useRef)(null), Sm = gm.filter((mm => !1 !== mm.show)), Tm = (0, Xm.useRef)(!1);
      return Tm.current = Sm.length > 0, (0, Xm.useEffect)((() => {
        let mm = null;
        const xm = xm => {
            mm = {
              x: xm.clientX,
              y: xm.clientY
            }
          },
          am = xm => {
            if (null === mm || !(0, bm.c)(mm, xm)) return;
            mm = null, Tm.current && (0, Vm.j)();
            const Qm = Pm * (0, cm.getRemInPx)();
            km({
              x: Math.min(xm.clientX, window.innerWidth - Qm - 5),
              y: xm.clientY
            }), Am((mm => !mm))
          },
          Xm = mm => {
            var xm;
            null !== (xm = om.current) && void 0 !== xm && xm.contains(mm.relatedTarget) || Am(!1)
          },
          Om = Qm.current;
        return Om.addEventListener("pointerdown", xm), Om.addEventListener("pointerup", am), Om.addEventListener("mouseleave", Xm), () => {
          Om.removeEventListener("pointerdown", xm), Om.removeEventListener("pointerup", am), Om.removeEventListener("mouseleave", Xm)
        }
      }), [Qm]), (0, Xm.useEffect)((() => {
        if (Jm) return (0, Fm.d)("pointerdown", (mm => {
          !om.current || om.current.contains(mm.target) || Qm.current.contains(mm.target) || Am(!1)
        }))
      }), [Jm, Qm]), (0, Xm.useLayoutEffect)((() => {
        if (!Jm || !om.current) return;
        const mm = om.current.getBoundingClientRect().height,
          xm = Math.max(5, window.innerHeight - mm - 5);
        Zm.y > xm && km({
          x: Zm.x,
          y: xm
        })
      }), [Jm, Zm]), (0, ym.w)("popup", om, (() => {
        Am(!1)
      }), Jm), Jm && 0 !== Sm.length ? (0, Om.createPortal)((0, um.jsx)(am.e, {
        level: 3,
        surface: "raised",
        ref: om,
        className: Ym()("FloatingActions", {
          [xm]: xm
        }),
        style: {
          width: `${Pm}rem`,
          top: Zm.y,
          left: Zm.x
        },
        children: Sm.map((mm => {
          let {
            icon: xm,
            text: Qm,
            onPointerDown: am,
            analyticsClick: Xm
          } = mm;
          return (0, um.jsxs)("div", {
            className: "FloatingAction",
            "data-pad-focusable": !0,
            onPointerUp: mm => {
              (0, Vm.q)(), void 0 !== Xm && (0, em.reportAnalyticsClick)(Xm), am(mm), Am(!1), mm.stopPropagation()
            },
            children: [(0, um.jsx)(Km.d, {
              name: xm
            }), (0, um.jsx)("div", {
              children: tm(Qm)
            })]
          }, Qm)
        }))
      }), (0, Dm.d)()) : null
    }
  },
  42708: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => ym
    });
    var am = Qm(2724),
      Xm = Qm(5088),
      Om = Qm(42713),
      nm = Qm(42719);
    const gm = {
      kick: "lobbyManageEntry:kicked",
      ban: "lobbyManageEntry:banned",
      unban: "lobbyManageEntry:unbanned"
    };

    function Ym(mm, xm) {
      return async () => function(mm, xm, Qm) {
        return null === xm ? {
          message: {
            key: "lobbyManageEntry:noAnswer"
          },
          next: null
        } : xm.ok ? {
          message: {
            key: gm[mm.type]
          },
          next: Qm
        } : {
          message: {
            fromServer: xm.message
          },
          next: null
        }
      }(mm, await (0, Om.h)(mm), xm())
    }

    function cm(mm) {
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
        run: Ym({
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
            run: Ym({
              type: "unban",
              name: mm
            }, (() => null))
          }
        }(mm)))
      }
    }

    function Km(mm, xm) {
      if (null === mm) return [];
      const Qm = [],
        am = function(mm, xm) {
          var Qm, am;
          return null !== (Qm = null !== (am = mm.here.find((mm => mm.name === xm))) && void 0 !== am ? am : mm.away.find((mm => mm.name === xm))) && void 0 !== Qm ? Qm : null
        }(mm, xm);
      var Om, gm;
      null !== am && void 0 !== am && am.can.kick && Qm.push((Om = xm, gm = am.can.ban, {
        kind: "act",
        icon: "person-falling-burst",
        text: "lobbyManageEntry:kick",
        destructive: !1,
        confirm: null,
        analyticsClick: {
          id: "lobby_manage.kick",
          value: "profile_card"
        },
        run: Ym({
          type: "kick",
          name: Om
        }, (() => gm ? cm(Om) : null))
      })), null !== am && void 0 !== am && am.can.ban && Qm.push(cm(xm));
      const Km = null !== am && (0, nm.j)(am).length > 0;
      let ym = "lobbyManageEntry:manageLobby";
      return Km && (ym = "none" === am.role ? "lobbyManageEntry:giveRole" : "lobbyManageEntry:changeRole"), Qm.push({
        kind: "leave",
        icon: "users-gear",
        text: ym,
        destructive: !1,
        onClick: () => {
          (0, Xm.e)({
            page: "players",
            focusName: xm,
            source: Km ? "profile_card_role" : "profile_card"
          })
        }
      }), Qm
    }

    function ym(mm) {
      var xm;
      return Km(null !== (xm = am.d.get("lobbyManage")) && void 0 !== xm ? xm : null, mm)
    }
  },
  42713: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => Km,
      h: () => Ym
    });
    var am = Qm(1969),
      Xm = Qm(2724),
      Om = Qm(2695);
    const nm = 1e4;
    let gm = 0;

    function Ym(mm) {
      const xm = ++gm;
      return new Promise((Qm => {
        const gm = xm => {
            Ym(), clearTimeout(cm), !1 === (null === xm || void 0 === xm ? void 0 : xm.ok) && (0, am.reportAnalyticsClick)({
              id: "lobby_manage.refused",
              value: mm.type
            }), Qm(xm)
          },
          Ym = Xm.d.subscribe("lobbyManage", (mm => {
            const Qm = function(mm, xm) {
              var Qm;
              return null !== (Qm = null === mm || void 0 === mm ? void 0 : mm.results.find((mm => mm.requestId === xm))) && void 0 !== Qm ? Qm : null
            }(mm, xm);
            null !== Qm && gm(Qm)
          })),
          cm = setTimeout((() => {
            gm(null)
          }), nm);
        Om.gameBridge.send("lobbyManage", {
          ...mm,
          requestId: xm
        })
      }))
    }
    const cm = [{
      translationKey: "lobbyManageEntry:noAnswer"
    }];
    class Km {
      constructor(mm) {
        let xm = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Ym;
        this.onChange = mm, this.sendAction = xm, this.pending = new Map, this.statuses = new Map
      }
      send(mm, xm, Qm) {
        var am;
        return this.statuses.delete(xm), this.pending.set(xm, (null !== (am = this.pending.get(xm)) && void 0 !== am ? am : 0) + 1), this.sendAction(mm).then((mm => {
          var am;
          const Xm = null !== mm && void 0 !== mm ? mm : {
              requestId: -1,
              ok: !1,
              message: cm
            },
            Om = (null !== (am = this.pending.get(xm)) && void 0 !== am ? am : 1) - 1;
          Om > 0 ? this.pending.set(xm, Om) : this.pending.delete(xm);
          const nm = !Xm.ok || Xm.message.length > 0 ? Xm.message : null === Qm ? null : [Qm];
          return null !== nm && this.statuses.set(xm, {
            ok: Xm.ok,
            text: nm,
            until: Date.now() + 4e3
          }), this.onChange(), Xm
        }))
      }
      show(mm, xm) {
        this.statuses.set(mm, {
          ...xm,
          until: Date.now() + 4e3
        }), this.onChange()
      }
      expire(mm) {
        for (const [xm, Qm] of this.statuses) Qm.until <= mm && this.statuses.delete(xm)
      }
      nextDeadline() {
        let mm = null;
        for (const Qm of this.statuses.values()) {
          var xm;
          mm = Math.min(null !== (xm = mm) && void 0 !== xm ? xm : 1 / 0, Qm.until)
        }
        return mm
      }
      statusOf(mm, xm) {
        const Qm = this.statuses.get(mm);
        return !Qm || Qm.until <= xm ? null : {
          ok: Qm.ok,
          text: Qm.text
        }
      }
      isPending(mm) {
        return this.pending.has(mm)
      }
    }
  },
  42719: (mm, xm, Qm) => {
    Qm.d(xm, {
      c: () => gm,
      f: () => ym,
      i: () => Km,
      j: () => cm,
      l: () => nm,
      o: () => am,
      s: () => Om
    });
    const am = 2;

    function Xm(mm, xm, Qm) {
      const am = mm.filter((mm => mm.name !== xm)),
        Xm = am.filter((mm => "none" === mm.role)).sort(((mm, xm) => xm.at - mm.at)),
        Om = am.filter((mm => "none" !== mm.role)).sort(((mm, xm) => Qm.indexOf(mm.role) - Qm.indexOf(xm.role) || xm.at - mm.at));
      return [...mm.some((mm => mm.name === xm)) && null !== xm ? [xm] : [], ...[...Xm, ...Om].map((mm => mm.name))]
    }

    function Om(mm, xm) {
      const Qm = mm.banned.map((mm => mm.name)),
        am = new Set(Qm);
      return {
        here: Xm(mm.here, xm, mm.roles.map((mm => mm.role))),
        away: mm.away.filter((mm => !am.has(mm.name))).map((mm => mm.name)),
        banned: Qm
      }
    }

    function nm(mm, xm, Qm) {
      const am = new Set([...mm.here, ...mm.away, ...mm.banned]),
        Xm = Om(xm, Qm),
        nm = xm => {
          const Qm = Xm[xm].filter((mm => !am.has(mm)));
          for (const mm of Qm) am.add(mm);
          return [...mm[xm], ...Qm]
        };
      return {
        here: nm("here"),
        away: nm("away"),
        banned: nm("banned")
      }
    }

    function gm(mm, xm) {
      const Qm = mm.here.find((mm => mm.name === xm));
      if (Qm) return {
        section: "here",
        player: Qm
      };
      const am = mm.banned.find((mm => mm.name === xm));
      if (am) return {
        section: "banned",
        bannedAt: am.at
      };
      const Xm = mm.away.find((mm => mm.name === xm));
      return Xm ? {
        section: "away",
        player: Xm
      } : {
        section: "gone"
      }
    }
    const Ym = {
      gamemode: !1,
      roles: [],
      fixedRole: null,
      kick: !1,
      ban: !1,
      unban: !1
    };

    function cm(mm) {
      const xm = mm.can.roles.filter((xm => "none" !== xm || "none" !== mm.role));
      return xm.some((xm => xm !== mm.role)) ? xm : []
    }

    function Km(mm, xm) {
      if ("banned" === mm.section) return {
        ...Ym,
        unban: !0
      };
      if ("gone" === mm.section) return Ym;
      const {
        player: Qm
      } = mm, am = "here" === mm.section, Xm = cm(Qm), Om = am && xm && null !== Qm.gamemode && Qm.can.gamemode;
      return {
        gamemode: Om,
        roles: Xm,
        fixedRole: 0 !== Xm.length || "none" === Qm.role && !Om ? null : Qm.role,
        kick: am && Qm.can.kick,
        ban: Qm.can.ban,
        unban: !1
      }
    }

    function ym(mm, xm) {
      return mm.here.filter((mm => mm.name !== xm && "none" === mm.role && mm.can.kick)).length
    }
  },
  42958: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => nm,
      c: () => gm
    });
    var am = Qm(54),
      Xm = Qm(5067),
      Om = Qm(42713);

    function nm() {
      const mm = (0, Xm.j)("lobbyManage"),
        [xm, Qm] = (0, am.useReducer)((mm => mm + 1), 0),
        [nm] = (0, am.useState)((() => new Om.e(Qm)));
      return (0, am.useEffect)((() => {
        const mm = nm.nextDeadline();
        if (null === mm) return;
        const xm = setTimeout((() => {
          nm.expire(Date.now()), Qm()
        }), Math.max(0, mm - Date.now()));
        return () => {
          clearTimeout(xm)
        }
      })), (0, am.useMemo)((() => null === mm ? null : {
        state: mm,
        send: (mm, xm, am) => {
          const Xm = nm.send(mm, xm, null !== am && void 0 !== am ? am : null);
          return Qm(), Xm
        },
        statusOf: mm => nm.statusOf(mm, Date.now()),
        showStatus: (mm, xm) => {
          nm.show(mm, xm)
        },
        isPending: mm => nm.isPending(mm)
      }), [mm, xm, nm])
    }

    function gm() {
      const [mm, xm] = (0, am.useState)(new Map);
      return {
        get: xm => mm.get(xm),
        hold: (0, am.useCallback)(((mm, Qm, am) => {
          xm((xm => new Map(xm).set(mm, Qm))), am.then((() => {
            xm((xm => {
              const Qm = new Map(xm);
              return Qm.delete(mm), Qm
            }))
          }))
        }), [])
      }
    }
  },
  39372: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => em,
      i: () => bm
    });
    var am = Qm(54),
      Xm = Qm(1805),
      Om = Qm(1469),
      nm = Qm(1949),
      gm = Qm(7145),
      Ym = Qm(8655),
      cm = Qm(1523),
      Km = Qm(1577),
      ym = Qm(1375);

    function em(mm) {
      let {
        loading: xm,
        schematics: Qm,
        onSchematicPicked: am,
        selectedSchematicIdList: Xm = [],
        disableAutoExport: Ym
      } = mm;
      const {
        t: cm
      } = (0, Om.A)();
      return (0, ym.jsxs)("div", {
        className: "SchematicList",
        children: [xm && (0, ym.jsx)(nm.c, {}), !xm && 0 === Qm.length && (0, ym.jsx)("div", {
          className: "NoSchematicsText",
          children: cm("worldBuilder:noSavedSchematic")
        }), !xm && Qm.map((mm => (0, ym.jsx)(gm.f, {
          source: {
            type: "schematic",
            schematic: mm
          },
          gameWidth: "25%",
          useLongRatio: !0,
          onClick: () => {
            am(mm)
          },
          isSelected: Xm.includes(mm.schematicId),
          hideCcu: !0,
          hideFavourites: !0,
          showPublishedChip: !0,
          hideUnpublishedChip: !0,
          disabled: mm.isAutoExported && Ym,
          disabledReason: "worldBuilder:autoExportDisabled"
        }, mm.schematicId)))]
      })
    }

    function Fm(mm) {
      let {
        ownedSchematics: xm,
        currentWorldSchematicId: Qm,
        onClose: Xm
      } = mm;
      const {
        t: nm
      } = (0, Om.A)(), [gm, Fm] = (0, am.useState)(null);
      return (0, ym.jsxs)("div", {
        className: "SchematicListWindow",
        children: [null === gm && (0, ym.jsxs)(ym.Fragment, {
          children: [(0, ym.jsx)(Km.c, {
            role: "heading",
            "aria-level": 1,
            children: nm("worldBuilder:schematicList")
          }), (0, ym.jsxs)("div", {
            className: "SchematicPopupBody",
            children: [(0, ym.jsx)("h2", {
              className: "SchematicPopupSubtitle",
              children: nm("worldBuilder:clickSchematicForOptions")
            }), (0, ym.jsx)(cm.e, {
              level: 2,
              className: "SchematicPopupSchematicListContainer",
              children: (0, ym.jsx)(em, {
                loading: !1,
                schematics: xm,
                onSchematicPicked: mm => {
                  Fm(mm)
                },
                disableAutoExport: !1
              })
            })]
          })]
        }), null !== gm && (0, ym.jsx)(Ym.g, {
          schematic: gm,
          inSourceWorld: gm.schematicId === Qm,
          onSchematicUpdate: mm => {
            Fm(mm)
          },
          onClose: () => {
            Fm(null), Xm()
          }
        })]
      })
    }

    function bm(mm) {
      let {
        ownedSchematics: xm,
        currentWorldSchematicId: Qm,
        onClose: am
      } = mm;
      Xm.NotificationProvider.showCustomPopup({
        body: mm => (0, ym.jsx)(Fm, {
          ownedSchematics: xm,
          currentWorldSchematicId: Qm,
          onClose: mm
        }),
        middleScreenPopupClassName: "SchematicPopup",
        onClose: am,
        unlockPointerKey: "schematicListPopup"
      })
    }
  },
  39508: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => om,
      f: () => Zm,
      i: () => km,
      m: () => bm
    });
    var am = Qm(1349),
      Xm = Qm.n(am),
      Om = Qm(54),
      nm = Qm(63),
      gm = Qm(1811),
      Ym = Qm(1934),
      cm = Qm(1809),
      Km = Qm(1541),
      ym = Qm(1469),
      em = Qm(39515),
      Fm = Qm(1375);

    function bm(mm) {
      const [xm, Qm] = (0, Om.useState)((() => (0, em.q)(mm)));
      return (0, Om.useEffect)((() => (Qm((0, em.q)(mm)), (0, em.H)((() => {
        Qm((0, em.q)(mm))
      })))), [mm]), xm
    }

    function Vm(mm, xm) {
      "function" === typeof mm ? mm(xm) : mm && (mm.current = xm)
    }

    function Dm(mm) {
      let {
        tutorial: xm,
        step: Qm,
        enabled: am = !0
      } = mm;
      const Xm = bm(xm);
      return am && Xm === Qm
    }

    function um(mm, xm) {
      const Qm = (0, em.s)(mm),
        am = Qm.indexOf(xm);
      return !Qm.slice(am + 1).some((xm => (0, em.z)(mm, xm)))
    }

    function Pm(mm, xm, Qm, am) {
      let {
        tutorial: Xm,
        step: Om,
        waitForClick: nm = !1,
        onPrevious: gm
      } = mm;
      const Ym = xm && (0, em.y)(Xm, Om),
        cm = xm && !um(Xm, Om),
        ym = nm ? am : Qm;
      let Fm = null;
      Ym ? Fm = () => {
        null === gm || void 0 === gm || gm(), (0, em.w)(Xm, Om)
      } : cm && (Fm = () => {
        (0, em.m)(Xm)
      }), (0, Km.w)("popup", null !== ym && void 0 !== ym ? ym : Qm, Fm, xm && null !== ym, null, Ym ? void 0 : "controller:menusSkipTutorial")
    }

    function tm(mm) {
      let {
        tutorial: xm,
        step: Qm,
        text: am,
        waitForClick: Xm = !1,
        onPrevious: Om
      } = mm;
      const {
        t: nm
      } = (0, ym.A)(), gm = um(xm, Qm);
      return (0, Fm.jsxs)(Fm.Fragment, {
        children: [(0, Fm.jsx)("div", {
          className: "TutorialStepText",
          children: am
        }), (0, Fm.jsxs)("div", {
          className: "TutorialStepButtons",
          children: [(0, em.y)(xm, Qm) && (0, Fm.jsx)(Ym.g, {
            className: "TutorialStepButton",
            onClick: () => {
              null === Om || void 0 === Om || Om(), (0, em.w)(xm, Qm)
            },
            children: nm("tutorial:back")
          }), !Xm && (0, Fm.jsx)(Ym.f, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, em.f)(Qm)
            },
            padDefaultFocus: !0,
            children: nm(gm ? "tutorial:done" : "tutorial:next")
          }), !gm && (0, Fm.jsx)(Ym.g, {
            className: "TutorialStepButton",
            onClick: () => {
              (0, em.m)(xm)
            },
            children: nm("tutorial:skip")
          })]
        })]
      })
    }
    const Jm = 6;

    function Am(mm) {
      let {
        rect: xm,
        margin: Qm
      } = mm;
      const am = Math.max(0, xm.top - Qm),
        Xm = xm.bottom + Qm,
        Om = Math.max(0, xm.left - Qm),
        nm = xm.right + Qm;
      return (0, Fm.jsxs)(Fm.Fragment, {
        children: [(0, Fm.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: 0,
            left: 0,
            right: 0,
            height: am
          }
        }), (0, Fm.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: Xm,
            left: 0,
            right: 0,
            bottom: 0
          }
        }), (0, Fm.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: am,
            left: 0,
            width: Om,
            height: Xm - am
          }
        }), (0, Fm.jsx)("div", {
          className: "TutorialSpotlightBackdrop",
          style: {
            top: am,
            left: nm,
            right: 0,
            height: Xm - am
          }
        })]
      })
    }

    function Zm(mm) {
      let {
        target: xm,
        placement: Qm,
        boxRef: am,
        className: Ym,
        spotlight: Km = !0,
        spotlightMargin: ym = Jm,
        children: em
      } = mm;
      const {
        getArrowProps: bm,
        getTooltipProps: Vm,
        setTooltipRef: Dm,
        setTriggerRef: um,
        update: Pm
      } = (0, gm.d)({
        placement: Qm,
        trigger: null,
        visible: !0,
        interactive: !0,
        closeOnOutsideClick: !1,
        offset: [0, ym]
      });
      (0, Om.useLayoutEffect)((() => {
        um(xm)
      }), [xm, um]);
      const tm = function(mm, xm) {
        const [Qm, am] = (0, Om.useState)(null);
        return (0, Om.useEffect)((() => {
          if (!xm || !mm) return void am(null);
          let Qm = 0,
            Xm = null;
          const Om = () => {
            const xm = mm.getBoundingClientRect();
            Xm && xm.left === Xm.left && xm.top === Xm.top && xm.width === Xm.width && xm.height === Xm.height || (Xm = xm, am(xm)), Qm = requestAnimationFrame(Om)
          };
          return Om(), () => {
            cancelAnimationFrame(Qm)
          }
        }), [mm, xm]), Qm
      }(xm, Km);
      (0, Om.useEffect)((() => {
        null === Pm || void 0 === Pm || Pm()
      }), [tm, Pm]), (0, Om.useEffect)((() => {
        if (Km || !xm || !Pm) return;
        const mm = new ResizeObserver((() => {
          Pm()
        }));
        return mm.observe(xm), xm.parentElement && mm.observe(xm.parentElement), () => {
          mm.disconnect()
        }
      }), [xm, Km, Pm]), (0, Om.useEffect)((() => {
        Km && (null === xm || void 0 === xm || xm.scrollIntoView({
          block: "nearest",
          inline: "nearest"
        }))
      }), [xm, Km]);
      const Zm = (0, Om.useCallback)((mm => {
        Dm(mm), am && (am.current = mm)
      }), [Dm, am]);
      return (0, nm.createPortal)((0, Fm.jsxs)(Fm.Fragment, {
        children: [tm && (0, Fm.jsx)(Am, {
          rect: tm,
          margin: ym
        }), (0, Fm.jsxs)("div", {
          ref: Zm,
          ...Vm({
            className: Xm()("tooltip-container SmallTextLight TutorialStep", Ym)
          }),
          children: [em, (0, Fm.jsx)("div", {
            ...bm({
              className: "tooltip-arrow"
            })
          })]
        })]
      }), (0, cm.o)())
    }
    const km = (0, Om.forwardRef)((function(mm, xm) {
      let {
        placement: Qm = "right",
        children: am,
        ...Xm
      } = mm;
      const nm = Dm(Xm),
        gm = (0, Om.useRef)(null),
        Ym = (0, Om.useRef)(null);
      Pm(Xm, nm, gm, Ym);
      const [cm, Km] = (0, Om.useState)(null), ym = am.ref, em = (0, Om.useCallback)((mm => {
        Ym.current = mm, Km(mm), Vm(xm, mm), Vm(ym, mm)
      }), [xm, ym]);
      return (0, Fm.jsxs)(Fm.Fragment, {
        children: [(0, Om.cloneElement)(am, {
          ref: em
        }), nm && (0, Fm.jsx)(Zm, {
          target: cm,
          placement: Qm,
          boxRef: gm,
          children: (0, Fm.jsx)(tm, {
            ...Xm
          })
        })]
      })
    }));

    function om(mm) {
      const xm = Dm(mm),
        Qm = (0, Om.useRef)(null);
      return Pm(mm, xm, Qm, null), xm ? (0, nm.createPortal)((0, Fm.jsx)("div", {
        className: "TutorialCentreBackdrop",
        children: (0, Fm.jsx)("div", {
          ref: Qm,
          className: "tooltip-container SmallTextLight TutorialStep TutorialCentreStep",
          children: (0, Fm.jsx)(tm, {
            ...mm
          })
        })
      }), (0, cm.o)()) : null
    }
  },
  42925: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => nm
    });
    var am = Qm(2733),
      Xm = Qm(2724),
      Om = Qm(2695);

    function nm() {
      var mm, xm;
      const Qm = null === (mm = Xm.d.get("shopInfo")) || void 0 === mm || null === (xm = mm[am.n]) || void 0 === xm ? void 0 : xm.items[am.p];
      !Qm || Qm.hidden ? Om.gameBridge.send("sendChatMessage", {
        DK: "//export",
        channelName: null
      }) : Om.gameBridge.send("buyShopItem", {
        categoryKey: am.n,
        itemKey: am.p,
        userInput: ""
      })
    }
  },
  39515: (mm, xm, Qm) => {
    Qm.d(xm, {
      B: () => Nm,
      D: () => wm,
      E: () => Im,
      G: () => Um,
      H: () => Em,
      e: () => Ym,
      f: () => dm,
      i: () => gm,
      m: () => hm,
      q: () => Tm,
      s: () => Zm,
      w: () => fm,
      y: () => Gm,
      z: () => Sm
    });
    var am = Qm(32);
    const Xm = {
        codeBlock: ["codeBlockIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "worldCodeButton", "exportButton", "helpButton"],
        worldCode: ["worldCodeIntro", "docsButton", "hideDocsButton", "aiHelperButton", "hideAiHelperButton", "exportButton", "helpButton"]
      },
      Om = ["docsButton", "docsPanel", "docsClientOptionsTab", "docsClientOptions", "docsApiReferenceTab", "docsApiReference", "docsCallbacksTab", "docsCallbacks", "hideDocsButton"],
      nm = ["aiHelperButton", "aiPanel", "aiAskBox", "aiModelChip", "aiAnswer", "aiEdits", "aiGear", "aiNotes", "aiGameSettings", "hideAiHelperButton"],
      gm = Om.filter((mm => "docsButton" !== mm)),
      Ym = nm.filter((mm => "aiHelperButton" !== mm)),
      cm = "codeEditorTutorials",
      Km = {
        codeBlockIntro: "codeBlockIntroShown",
        worldCodeIntro: "worldCodeIntroShown"
      },
      ym = {
        welcome: "welcomeComplete",
        docsOverview: "docsOverviewComplete",
        aiHelperOverview: "aiHelperOverviewComplete"
      };
    let em = null,
      Fm = null;
    const bm = new Set,
      Vm = new Set;
    let Dm = null;
    const um = new Set,
      Pm = new Set;

    function tm() {
      Pm.forEach((mm => {
        mm()
      }))
    }

    function Jm() {
      if (!em) {
        const mm = am.f.getItem(cm);
        em = {
          codeBlockIntroShown: !1,
          worldCodeIntroShown: !1,
          welcomeComplete: !1,
          docsOverviewComplete: !1,
          aiHelperOverviewComplete: !1,
          ..."object" === typeof mm && null !== mm ? mm : {}
        }
      }
      return em
    }

    function Am(mm) {
      const xm = Jm();
      xm[mm] || (em = {
        ...xm,
        [mm]: !0
      }, am.f.setItem(cm, em))
    }

    function Zm(mm) {
      return "docsOverview" === mm ? Om : "aiHelperOverview" === mm ? nm : Fm ? Xm[Fm] : []
    }

    function km(mm) {
      return ("worldCodeButton" !== mm || !Jm().worldCodeIntroShown) && !um.has(mm)
    }

    function om(mm) {
      var xm;
      return (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm ? Dm.stepsDone : bm
    }

    function Sm(mm, xm) {
      if (! function(mm) {
          return Dm ? Dm.name === mm : "welcome" === mm
        }(mm) || !km(xm) || om(mm).has(xm)) return !1;
      if (Dm) return !0;
      const Qm = Km[xm];
      return Qm ? !Jm()[Qm] || Vm.has(xm) : !Jm()[ym[mm]]
    }

    function Tm(mm) {
      var xm;
      return null !== (xm = Zm(mm).find((xm => Sm(mm, xm)))) && void 0 !== xm ? xm : null
    }

    function rm(mm) {
      var xm;
      Am(ym[mm]), (null === (xm = Dm) || void 0 === xm ? void 0 : xm.name) === mm && (Dm = null)
    }

    function dm(mm) {
      const xm = (Dm ? [Dm.name] : ["welcome", "docsOverview"]).find((xm => Tm(xm) === mm));
      if (!xm) return;
      om(xm).add(mm);
      const Qm = Km[mm];
      Qm && (Am(Qm), Dm || Vm.add(mm)), null === Tm(xm) && rm(xm), tm()
    }

    function sm(mm, xm) {
      const Qm = Zm(mm),
        am = om(mm);
      for (let Xm = Qm.indexOf(xm) - 1; Xm >= 0; Xm--)
        if (am.has(Qm[Xm]) && km(Qm[Xm])) return Qm[Xm];
      return null
    }

    function Gm(mm, xm) {
      return null !== sm(mm, xm)
    }

    function fm(mm, xm) {
      const Qm = sm(mm, xm);
      Qm && (om(mm).delete(Qm), tm())
    }

    function hm(mm) {
      rm(mm), "welcome" === mm && Zm("welcome").forEach((mm => {
        const xm = Km[mm];
        xm && Am(xm)
      })), tm()
    }

    function Um(mm) {
      Dm = {
        name: mm,
        stepsDone: new Set
      }, tm()
    }

    function Nm() {
      (Dm || 0 !== bm.size || 0 !== Vm.size) && (Dm = null, bm.clear(), Vm.clear(), tm())
    }

    function wm(mm, xm) {
      const Qm = xm ? mm : Fm === mm ? null : Fm;
      Qm !== Fm && (Fm = Qm, tm())
    }

    function Im(mm, xm) {
      um.has(mm) === xm && (xm ? um.delete(mm) : um.add(mm), tm())
    }

    function Em(mm) {
      return Pm.add(mm), () => {
        Pm.delete(mm)
      }
    }
  },
  42073: (mm, xm, Qm) => {
    Qm.d(xm, {
      A: () => Km,
      B: () => ym,
      E: () => tm,
      H: () => um,
      I: () => Pm,
      K: () => Am,
      c: () => Xm,
      g: () => bm,
      j: () => nm,
      l: () => Vm,
      p: () => Jm,
      r: () => em,
      u: () => Zm,
      x: () => Om
    });
    var am = Qm(2651);
    const Xm = [{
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

    function Om(mm) {
      return (0, am.l)(mm.toWellFormed().replace(/\uFFFD+/g, "\ufffd"))
    }

    function nm(mm, xm) {
      const {
        numLines: Qm,
        charsPerLine: am
      } = Xm[xm];
      return om(mm, Qm, am, !1)
    }
    const gm = 7 / 8,
      Ym = .25,
      cm = 8;

    function Km(mm, xm) {
      return {
        width: Math.min(mm, cm) - 2 * Ym,
        height: Math.min(xm, cm) - 2 * Ym
      }
    }

    function ym(mm, xm, Qm) {
      const am = Km(mm, xm),
        {
          numLines: Om,
          charsPerLine: nm
        } = Xm[Qm];
      return {
        numLines: Math.max(1, Math.floor(Om / gm * am.height)),
        charsPerLine: Math.max(1, Math.floor(nm * am.width))
      }
    }

    function em(mm, xm, Qm, am) {
      const {
        numLines: Xm,
        charsPerLine: Om
      } = ym(Qm, am, xm);
      return om(mm, Xm, Om, !1)
    }
    const Fm = Math.max(...Xm.map(((mm, xm) => {
        const {
          numLines: Qm,
          charsPerLine: am
        } = ym(cm, cm, xm);
        return Qm * (3 * am + 1)
      }))),
      bm = (Math.max(17e3, Fm + 1e3), 32e3);

    function Vm(mm) {
      return mm.slice(0, bm)
    }
    const Dm = 512e3,
      um = 64,
      Pm = Dm;

    function tm(mm) {
      const xm = Math.max(0, Pm - mm);
      return Math.min(Dm, xm)
    }

    function Jm(mm, xm) {
      return mm.slice(0, tm(xm))
    }
    const Am = {
      book: {
        numLines: 13,
        charsPerLine: 19,
        uiFontSize: 1.95
      },
      BK: {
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

    function Zm(mm, xm) {
      const {
        numLines: Qm,
        charsPerLine: am
      } = Am[xm];
      return om(mm, Qm, am, !1)
    }

    function km(mm, xm) {
      var Qm;
      return (null !== (Qm = mm.codePointAt(xm)) && void 0 !== Qm ? Qm : 0) > 65535
    }

    function om(mm, xm, Qm, am, Xm) {
      (Xm || am) && (mm = mm.slice(0, null !== Xm && void 0 !== Xm ? Xm : xm * Qm));
      const Om = mm.split("\n");
      if (Om.length > xm && Om.splice(xm, Om.length - xm), !am)
        for (let nm = 0; nm < Om.length; nm++) {
          const mm = Om[nm];
          if (mm.length > Qm) {
            const am = Qm > 1 && km(mm, Qm - 1) ? Qm - 1 : Qm;
            Om[nm] = mm.substring(0, am), Om.length < xm && Om.splice(nm + 1, 0, mm.substring(am))
          }
        }
      return Om.join("\n")
    }
  },
  42992: (mm, xm, Qm) => {
    function am(mm, xm) {
      return null === mm || null === xm ? mm === xm : mm[0] === xm[0] && mm[1] === xm[1] && mm[2] === xm[2]
    }

    function Xm(mm) {
      return [mm[0] + .5, mm[1] + .5, mm[2] + .5]
    }
    Qm.d(xm, {
      c: () => Xm,
      e: () => am
    })
  },
  42927: (mm, xm, Qm) => {
    Qm.d(xm, {
      b: () => Ym,
      e: () => gm
    });
    const am = {
        files: {
          "debugLog.ts": "export function debugLog(message: string): void {\n\tconsole.log(`[debug] ${message}`)\n}\n",
          "index.ts": 'import type { PlayerId } from "@bloxd"\nimport { debugLog } from "./debugLog"\n\nonPlayerJoin = (player: PlayerId) => {\n\tapi.log(`Player ${player} joined - Love from Debug Plugin!`)\n}\n\nexport { debugLog }\n'
        },
        dependencies: [],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  debugLog: () => debugLog\n});\nmodule.exports = __toCommonJS(index_exports);\n\n// world-code-plugin:debugLog.ts\nfunction debugLog(message) {\n  console.log(`[debug] ${message}`);\n}\n\n// world-code-plugin:index.ts\nonPlayerJoin = (player) => {\n  api.log(`Player ${player} joined - Love from Debug Plugin!`);\n};\n',
        types: "declare function debugLog(message: string): void;\n\nexport { debugLog };\n"
      },
      Xm = {
        files: {
          "index.ts": 'import type { CustomTextStyling, DialogueText, PlayerId, SpeechVoice } from "@bloxd"\nimport { clearTimeout, setTimeout, TimeoutId } from "@plugins/helpers"\n\n/** Long enough to read most lines once they have appeared. */\nconst DEFAULT_DURATION_MS = 6000\n\nexport type DialogueOpts = {\n\t/** Shown above the line, such as a name. */\n\tspeakerName?: string | CustomTextStyling\n\t/** A preset such as "regular" or "gruff", or every synth parameter. Omit for a silent line. */\n\tvoice?: SpeechVoice\n\t/** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n\tdurationMs?: number\n}\n\nconst hideTimeouts: Record<PlayerId, TimeoutId> = {}\n\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item\'s icon inline\n * @param opts - The speaker\'s name, the voice that reads it out, and how long it stays up\n */\nexport function sayDialogue(playerId: PlayerId, text: DialogueText, opts: DialogueOpts = {}) {\n\tif (hideTimeouts[playerId] !== undefined) {\n\t\tclearTimeout(hideTimeouts[playerId])\n\t\t// Cleared first, so a line said again replays rather than matching the value already set\n\t\tapi.setClientOption(playerId, "dialogue", null)\n\t}\n\tapi.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice })\n\thideTimeouts[playerId] = setTimeout(\n\t\t() => {\n\t\t\tclearDialogue(playerId)\n\t\t},\n\t\topts.durationMs ?? DEFAULT_DURATION_MS,\n\t\tplayerId,\n\t)\n}\n\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\nexport function clearDialogue(playerId: PlayerId) {\n\tif (hideTimeouts[playerId] === undefined) {\n\t\treturn\n\t}\n\tclearTimeout(hideTimeouts[playerId])\n\tdelete hideTimeouts[playerId]\n\tapi.setClientOption(playerId, "dialogue", null)\n}\n\nonPlayerLeave = (playerId: PlayerId) => {\n\tdelete hideTimeouts[playerId]\n}\n'
        },
        dependencies: ["helpers"],
        bundledSource: 'var __defProp = Object.defineProperty;\nvar __getOwnPropDesc = Object.getOwnPropertyDescriptor;\nvar __getOwnPropNames = Object.getOwnPropertyNames;\nvar __hasOwnProp = Object.prototype.hasOwnProperty;\nvar __export = (target, all) => {\n  for (var name in all)\n    __defProp(target, name, { get: all[name], enumerable: true });\n};\nvar __copyProps = (to, from, except, desc) => {\n  if (from && typeof from === "object" || typeof from === "function") {\n    for (let key of __getOwnPropNames(from))\n      if (!__hasOwnProp.call(to, key) && key !== except)\n        __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });\n  }\n  return to;\n};\nvar __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);\n\n// world-code-plugin:index.ts\nvar index_exports = {};\n__export(index_exports, {\n  clearDialogue: () => clearDialogue,\n  sayDialogue: () => sayDialogue\n});\nmodule.exports = __toCommonJS(index_exports);\nvar import_helpers = require("@plugins/helpers");\nvar DEFAULT_DURATION_MS = 6e3;\nvar hideTimeouts = {};\nfunction sayDialogue(playerId, text, opts = {}) {\n  if (hideTimeouts[playerId] !== void 0) {\n    (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n    api.setClientOption(playerId, "dialogue", null);\n  }\n  api.setClientOption(playerId, "dialogue", { line: text, speakerName: opts.speakerName, voice: opts.voice });\n  hideTimeouts[playerId] = (0, import_helpers.setTimeout)(\n    () => {\n      clearDialogue(playerId);\n    },\n    opts.durationMs ?? DEFAULT_DURATION_MS,\n    playerId\n  );\n}\nfunction clearDialogue(playerId) {\n  if (hideTimeouts[playerId] === void 0) {\n    return;\n  }\n  (0, import_helpers.clearTimeout)(hideTimeouts[playerId]);\n  delete hideTimeouts[playerId];\n  api.setClientOption(playerId, "dialogue", null);\n}\nonPlayerLeave = (playerId) => {\n  delete hideTimeouts[playerId];\n};\n',
        types: "import { CustomTextStyling, SpeechVoice, PlayerId, DialogueText } from '@bloxd';\n\ntype DialogueOpts = {\n    /** Shown above the line, such as a name. */\n    speakerName?: string | CustomTextStyling;\n    /** A preset such as \"regular\" or \"gruff\", or every synth parameter. Omit for a silent line. */\n    voice?: SpeechVoice;\n    /** How long the line stays up, counted from when it starts to appear. Defaults to 6 seconds. */\n    durationMs?: number;\n};\n/**\n * Shows a player a line of dialogue below the crosshair for a while. A new line replaces the one already up.\n * @param playerId - The player to show the line to\n * @param text - The line. `[[Item Name]]` shows the item's icon inline\n * @param opts - The speaker's name, the voice that reads it out, and how long it stays up\n */\ndeclare function sayDialogue(playerId: PlayerId, text: DialogueText, opts?: DialogueOpts): void;\n/**\n * Hides the line of dialogue a player is shown.\n * @param playerId - The player shown the line\n */\ndeclare function clearDialogue(playerId: PlayerId): void;\n\nexport { clearDialogue, sayDialogue };\nexport type { DialogueOpts };\n"
      },
      Om = {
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
      nm = {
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
      gm = {
        debug: {
          name: "debug",
          specifier: "@plugins/debug",
          sourceVfsPath: "/node_modules/@plugins/debug/index.ts",
          typesVfsPath: "/node_modules/@plugins/debug/index.d.ts",
          files: am.files,
          dependencies: am.dependencies,
          bundledSource: am.bundledSource,
          types: am.types
        },
        dialogue: {
          name: "dialogue",
          specifier: "@plugins/dialogue",
          sourceVfsPath: "/node_modules/@plugins/dialogue/index.ts",
          typesVfsPath: "/node_modules/@plugins/dialogue/index.d.ts",
          files: Xm.files,
          dependencies: Xm.dependencies,
          bundledSource: Xm.bundledSource,
          types: Xm.types
        },
        helpers: {
          name: "helpers",
          specifier: "@plugins/helpers",
          sourceVfsPath: "/node_modules/@plugins/helpers/index.ts",
          typesVfsPath: "/node_modules/@plugins/helpers/index.d.ts",
          files: Om.files,
          dependencies: Om.dependencies,
          bundledSource: Om.bundledSource,
          types: Om.types
        },
        sessionBasedGame: {
          name: "sessionBasedGame",
          specifier: "@plugins/sessionBasedGame",
          sourceVfsPath: "/node_modules/@plugins/sessionBasedGame/index.ts",
          typesVfsPath: "/node_modules/@plugins/sessionBasedGame/index.d.ts",
          files: nm.files,
          dependencies: nm.dependencies,
          bundledSource: nm.bundledSource,
          types: nm.types
        }
      };

    function Ym(mm) {
      const xm = [],
        Qm = new Set,
        am = mm => {
          if (Qm.has(mm)) return;
          const Xm = gm[mm];
          if (Xm) {
            Qm.add(mm);
            for (const mm of Xm.dependencies) am(mm);
            xm.push(mm)
          }
        };
      for (const Xm of mm) am(Xm);
      return xm
    }
  },
  42942: (mm, xm, Qm) => {
    Qm.d(xm, {
      d: () => Ym,
      h: () => gm,
      l: () => nm,
      m: () => Om,
      p: () => cm,
      q: () => Km,
      r: () => bm,
      t: () => Fm,
      u: () => em
    });
    var am = Qm(729);
    const Xm = ["quickjs", "ses"];

    function Om(mm) {
      return Xm.includes(mm)
    }

    function nm(mm) {
      return mm === am.e || mm === am.g
    }

    function gm(mm, xm) {
      return mm === am.e && xm === am.g || mm === am.g && xm === am.e
    }

    function Ym(mm) {
      const xm = am.g in mm,
        Qm = am.e in mm;
      return xm && Qm ? null : xm ? am.g : Qm ? am.e : null
    }

    function cm(mm, xm, Qm) {
      const am = `${xm}/`;
      return mm.filter((mm => mm.startsWith(am))).map((mm => [mm, `${Qm}/${mm.slice(am.length)}`]))
    }

    function Km(mm, xm) {
      let Qm = 0;
      for (const [am, Xm] of Object.entries(mm)) am !== xm && (Qm += Xm.length);
      return Qm
    }
    const ym = "@plugins/";

    function em(mm) {
      return `${ym}${mm}`
    }

    function Fm(mm, xm) {
      return `/node_modules/@plugins/${mm}/${xm}`
    }

    function bm(mm) {
      if (!mm.startsWith(ym)) return null;
      const xm = mm.slice(ym.length);
      return function(mm) {
        return /^[a-zA-Z][a-zA-Z0-9_-]*$/.test(mm)
      }(xm) ? xm : null
    }
  },
  42948: (mm, xm, Qm) => {
    Qm.d(xm, {
      e: () => gm,
      i: () => Xm,
      m: () => nm,
      o: () => Ym,
      r: () => Om
    });
    var am = Qm(5061);
    const Xm = 5,
      Om = "[SCHEMATIC]",
      nm = 1024e4;

    function gm(mm) {
      return mm.endsWith(".bloxdschem") && (0, am.u)(mm.slice(0, -11) + ".ts") && mm.length <= 64
    }

    function Ym(mm) {
      return Object.fromEntries(Object.keys(mm).map((mm => [mm, Om])))
    }
  },
  42732: () => {}
};
Object.freeze(modules);
for (const mm in modules) Object.freeze(modules[mm]);