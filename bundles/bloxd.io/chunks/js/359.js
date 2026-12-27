export const id = 359;
export const ids = [359];
export const modules = {
  55095: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      e: () => tf,
      i: () => Wf,
      l: () => hf,
      m: () => rZ,
      o: () => Hf,
      s: () => NZ,
      w: () => Cf
    });
    var aZ = QZ(55100),
      sZ = QZ(55104),
      GZ = QZ(55130);
    class pZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.state = ZZ, this.pos = fZ, this.explicit = QZ, this.view = aZ, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(ZZ) {
        let fZ = (0, GZ.gb)(this.state).resolveInner(this.pos, -1);
        for (; fZ && ZZ.indexOf(fZ.name) < 0;) fZ = fZ.parent;
        return fZ ? {
          from: fZ.from,
          to: this.pos,
          text: this.state.sliceDoc(fZ.from, this.pos),
          type: fZ.type
        } : null
      }
      matchBefore(ZZ) {
        let fZ = this.state.doc.lineAt(this.pos),
          QZ = Math.max(fZ.from, this.pos - 250),
          aZ = fZ.text.slice(QZ - fZ.from, this.pos - fZ.from),
          sZ = aZ.search(CZ(ZZ, !1));
        return sZ < 0 ? null : {
          from: QZ + sZ,
          to: this.pos,
          text: aZ.slice(sZ)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(ZZ, fZ, QZ) {
        "abort" == ZZ && this.abortListeners && (this.abortListeners.push(fZ), QZ && QZ.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function yZ(ZZ) {
      let fZ = Object.keys(ZZ).join(""),
        QZ = /\w/.test(fZ);
      return QZ && (fZ = fZ.replace(/\w/g, "")), `[${QZ?"\\w":""}${fZ.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function rZ(ZZ) {
      let fZ = ZZ.map((ZZ => "string" == typeof ZZ ? {
          label: ZZ
        } : ZZ)),
        [QZ, aZ] = fZ.every((ZZ => /^\w+$/.test(ZZ.label))) ? [/\w*$/, /\w+$/] : function(ZZ) {
          let fZ = Object.create(null),
            QZ = Object.create(null);
          for (let {
              label: sZ
            }
            of ZZ) {
            fZ[sZ[0]] = !0;
            for (let ZZ = 1; ZZ < sZ.length; ZZ++) QZ[sZ[ZZ]] = !0
          }
          let aZ = yZ(fZ) + yZ(QZ) + "*$";
          return [new RegExp("^" + aZ), new RegExp(aZ)]
        }(fZ);
      return ZZ => {
        let sZ = ZZ.matchBefore(aZ);
        return sZ || ZZ.explicit ? {
          from: sZ ? sZ.from : ZZ.pos,
          options: fZ,
          validFor: QZ
        } : null
      }
    }

    function NZ(ZZ, fZ) {
      return QZ => {
        for (let fZ = (0, GZ.gb)(QZ.state).resolveInner(QZ.pos, -1); fZ; fZ = fZ.parent) {
          if (ZZ.indexOf(fZ.name) > -1) return null;
          if (fZ.type.isTop) break
        }
        return fZ(QZ)
      }
    }
    class gZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.completion = ZZ, this.source = fZ, this.match = QZ, this.score = aZ
      }
    }

    function IZ(ZZ) {
      return ZZ.selection.main.from
    }

    function CZ(ZZ, fZ) {
      var QZ;
      let {
        source: aZ
      } = ZZ, sZ = fZ && "^" != aZ[0], GZ = "$" != aZ[aZ.length - 1];
      return sZ || GZ ? new RegExp(`${sZ?"^":""}(?:${aZ})${GZ?"$":""}`, null !== (QZ = ZZ.flags) && void 0 !== QZ ? QZ : ZZ.ignoreCase ? "i" : "") : ZZ
    }
    const KZ = aZ.e.define();

    function vZ(ZZ, fZ, QZ, sZ) {
      let {
        main: GZ
      } = ZZ.selection, pZ = QZ - GZ.from, yZ = sZ - GZ.from;
      return {
        ...ZZ.changeByRange((rZ => {
          if (rZ != GZ && QZ != sZ && ZZ.sliceDoc(rZ.from + pZ, rZ.from + yZ) != ZZ.sliceDoc(QZ, sZ)) return {
            range: rZ
          };
          let NZ = ZZ.toText(fZ);
          return {
            changes: {
              from: rZ.from + pZ,
              to: sZ == GZ.from ? rZ.to : rZ.from + yZ,
              insert: NZ
            },
            range: aZ.k.cursor(rZ.from + pZ + NZ.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const uZ = new WeakMap;

    function qZ(ZZ) {
      if (!Array.isArray(ZZ)) return ZZ;
      let fZ = uZ.get(ZZ);
      return fZ || uZ.set(ZZ, fZ = rZ(ZZ)), fZ
    }
    const zZ = aZ.E.define(),
      hZ = aZ.E.define();
    class oZ {
      constructor(ZZ) {
        this.pattern = ZZ, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let fZ = 0; fZ < ZZ.length;) {
          let QZ = (0, aZ.L)(ZZ, fZ),
            sZ = (0, aZ.N)(QZ);
          this.chars.push(QZ);
          let GZ = ZZ.slice(fZ, fZ + sZ),
            pZ = GZ.toUpperCase();
          this.folded.push((0, aZ.L)(pZ == GZ ? GZ.toLowerCase() : pZ, 0)), fZ += sZ
        }
        this.astral = ZZ.length != this.chars.length
      }
      ret(ZZ, fZ) {
        return this.score = ZZ, this.matched = fZ, this
      }
      match(ZZ) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (ZZ.length < this.pattern.length) return null;
        let {
          chars: fZ,
          folded: QZ,
          any: sZ,
          precise: GZ,
          byWord: pZ
        } = this;
        if (1 == fZ.length) {
          let sZ = (0, aZ.L)(ZZ, 0),
            GZ = (0, aZ.N)(sZ),
            pZ = GZ == ZZ.length ? 0 : -100;
          if (sZ == fZ[0]);
          else {
            if (sZ != QZ[0]) return null;
            pZ += -200
          }
          return this.ret(pZ, [0, GZ])
        }
        let yZ = ZZ.indexOf(this.pattern);
        if (0 == yZ) return this.ret(ZZ.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let rZ = fZ.length,
          NZ = 0;
        if (yZ < 0) {
          for (let GZ = 0, pZ = Math.min(ZZ.length, 200); GZ < pZ && NZ < rZ;) {
            let pZ = (0, aZ.L)(ZZ, GZ);
            pZ != fZ[NZ] && pZ != QZ[NZ] || (sZ[NZ++] = GZ), GZ += (0, aZ.N)(pZ)
          }
          if (NZ < rZ) return null
        }
        let gZ = 0,
          IZ = 0,
          CZ = !1,
          KZ = 0,
          vZ = -1,
          uZ = -1,
          qZ = /[a-z]/.test(ZZ),
          zZ = !0;
        for (let hZ = 0, oZ = Math.min(ZZ.length, 200), nZ = 0; hZ < oZ && IZ < rZ;) {
          let sZ = (0, aZ.L)(ZZ, hZ);
          yZ < 0 && (gZ < rZ && sZ == fZ[gZ] && (GZ[gZ++] = hZ), KZ < rZ && (sZ == fZ[KZ] || sZ == QZ[KZ] ? (0 == KZ && (vZ = hZ), uZ = hZ + 1, KZ++) : KZ = 0));
          let NZ, oZ = sZ < 255 ? sZ >= 48 && sZ <= 57 || sZ >= 97 && sZ <= 122 ? 2 : sZ >= 65 && sZ <= 90 ? 1 : 0 : (NZ = (0, aZ.$)(sZ)) != NZ.toLowerCase() ? 1 : NZ != NZ.toUpperCase() ? 2 : 0;
          (!hZ || 1 == oZ && qZ || 0 == nZ && 0 != oZ) && (fZ[IZ] == sZ || QZ[IZ] == sZ && (CZ = !0) ? pZ[IZ++] = hZ : pZ.length && (zZ = !1)), nZ = oZ, hZ += (0, aZ.N)(sZ)
        }
        return IZ == rZ && 0 == pZ[0] && zZ ? this.result((CZ ? -200 : 0) - 100, pZ, ZZ) : KZ == rZ && 0 == vZ ? this.ret(-200 - ZZ.length + (uZ == ZZ.length ? 0 : -100), [0, uZ]) : yZ > -1 ? this.ret(-700 - ZZ.length, [yZ, yZ + this.pattern.length]) : KZ == rZ ? this.ret(-900 - ZZ.length, [vZ, uZ]) : IZ == rZ ? this.result((CZ ? -200 : 0) - 100 - 700 + (zZ ? 0 : -1100), pZ, ZZ) : 2 == fZ.length ? null : this.result((sZ[0] ? -700 : 0) - 200 - 1100, sZ, ZZ)
      }
      result(ZZ, fZ, QZ) {
        let sZ = [],
          GZ = 0;
        for (let pZ of fZ) {
          let ZZ = pZ + (this.astral ? (0, aZ.N)((0, aZ.L)(QZ, pZ)) : 1);
          GZ && sZ[GZ - 1] == pZ ? sZ[GZ - 1] = ZZ : (sZ[GZ++] = pZ, sZ[GZ++] = ZZ)
        }
        return this.ret(ZZ - QZ.length, sZ)
      }
    }
    class nZ {
      constructor(ZZ) {
        this.pattern = ZZ, this.matched = [], this.score = 0, this.folded = ZZ.toLowerCase()
      }
      match(ZZ) {
        if (ZZ.length < this.pattern.length) return null;
        let fZ = ZZ.slice(0, this.pattern.length),
          QZ = fZ == this.pattern ? 0 : fZ.toLowerCase() == this.folded ? -200 : null;
        return null == QZ ? null : (this.matched = [0, fZ.length], this.score = QZ + (ZZ.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const JZ = aZ.q.define({
      combine: ZZ => (0, aZ.O)(ZZ, {
        activateOnTyping: !0,
        activateOnCompletion: () => !1,
        activateOnTypingDelay: 100,
        selectOnOpen: !0,
        override: null,
        closeOnBlur: !0,
        maxRenderedOptions: 100,
        defaultKeymap: !0,
        tooltipClass: () => "",
        optionClass: () => "",
        aboveCursor: !1,
        icons: !0,
        addToOptions: [],
        positionInfo: bZ,
        filterStrict: !1,
        compareCompletions: (ZZ, fZ) => (ZZ.sortText || ZZ.label).localeCompare(fZ.sortText || fZ.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (ZZ, fZ) => ZZ && fZ,
        closeOnBlur: (ZZ, fZ) => ZZ && fZ,
        icons: (ZZ, fZ) => ZZ && fZ,
        tooltipClass: (ZZ, fZ) => QZ => cZ(ZZ(QZ), fZ(QZ)),
        optionClass: (ZZ, fZ) => QZ => cZ(ZZ(QZ), fZ(QZ)),
        addToOptions: (ZZ, fZ) => ZZ.concat(fZ),
        filterStrict: (ZZ, fZ) => ZZ || fZ
      })
    });

    function cZ(ZZ, fZ) {
      return ZZ ? fZ ? ZZ + " " + fZ : ZZ : fZ
    }

    function bZ(ZZ, fZ, QZ, aZ, GZ, pZ) {
      let yZ, rZ, NZ = ZZ.textDirection == sZ.g.RTL,
        gZ = NZ,
        IZ = !1,
        CZ = "top",
        KZ = fZ.left - GZ.left,
        vZ = GZ.right - fZ.right,
        uZ = aZ.right - aZ.left,
        qZ = aZ.bottom - aZ.top;
      if (gZ && KZ < Math.min(uZ, vZ) ? gZ = !1 : !gZ && vZ < Math.min(uZ, KZ) && (gZ = !0), uZ <= (gZ ? KZ : vZ)) yZ = Math.max(GZ.top, Math.min(QZ.top, GZ.bottom - qZ)) - fZ.top, rZ = Math.min(400, gZ ? KZ : vZ);
      else {
        IZ = !0, rZ = Math.min(400, (NZ ? fZ.right : GZ.right - fZ.left) - 30);
        let ZZ = GZ.bottom - fZ.bottom;
        ZZ >= qZ || ZZ > fZ.top ? yZ = QZ.bottom - fZ.top : (CZ = "bottom", yZ = fZ.bottom - QZ.top)
      }
      return {
        style: `${CZ}: ${yZ/((fZ.bottom-fZ.top)/pZ.offsetHeight)}px; max-width: ${rZ/((fZ.right-fZ.left)/pZ.offsetWidth)}px`,
        class: "cm-completionInfo-" + (IZ ? NZ ? "left-narrow" : "right-narrow" : gZ ? "left" : "right")
      }
    }
    const AZ = aZ.E.define();

    function WZ(ZZ, fZ, QZ) {
      if (ZZ <= QZ) return {
        from: 0,
        to: ZZ
      };
      if (fZ < 0 && (fZ = 0), fZ <= ZZ >> 1) {
        let ZZ = Math.floor(fZ / QZ);
        return {
          from: ZZ * QZ,
          to: (ZZ + 1) * QZ
        }
      }
      let aZ = Math.floor((ZZ - fZ) / QZ);
      return {
        from: ZZ - (aZ + 1) * QZ,
        to: ZZ - aZ * QZ
      }
    }
    class SZ {
      constructor(ZZ, fZ, QZ) {
        this.view = ZZ, this.stateField = fZ, this.applyCompletion = QZ, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: ZZ => this.placeInfo(ZZ),
          key: this
        }, this.space = null, this.currentClass = "";
        let aZ = ZZ.state.field(fZ),
          {
            options: sZ,
            selected: GZ
          } = aZ.open,
          pZ = ZZ.state.facet(JZ);
        this.optionContent = function(ZZ) {
          let fZ = ZZ.addToOptions.slice();
          return ZZ.icons && fZ.push({
            render(ZZ) {
              let fZ = document.createElement("div");
              return fZ.classList.add("cm-completionIcon"), ZZ.type && fZ.classList.add(...ZZ.type.split(/\s+/g).map((ZZ => "cm-completionIcon-" + ZZ))), fZ.setAttribute("aria-hidden", "true"), fZ
            },
            position: 20
          }), fZ.push({
            render(ZZ, fZ, QZ, aZ) {
              let sZ = document.createElement("span");
              sZ.className = "cm-completionLabel";
              let GZ = ZZ.displayLabel || ZZ.label,
                pZ = 0;
              for (let yZ = 0; yZ < aZ.length;) {
                let ZZ = aZ[yZ++],
                  fZ = aZ[yZ++];
                ZZ > pZ && sZ.appendChild(document.createTextNode(GZ.slice(pZ, ZZ)));
                let QZ = sZ.appendChild(document.createElement("span"));
                QZ.appendChild(document.createTextNode(GZ.slice(ZZ, fZ))), QZ.className = "cm-completionMatchedText", pZ = fZ
              }
              return pZ < GZ.length && sZ.appendChild(document.createTextNode(GZ.slice(pZ))), sZ
            },
            position: 50
          }, {
            render(ZZ) {
              if (!ZZ.detail) return null;
              let fZ = document.createElement("span");
              return fZ.className = "cm-completionDetail", fZ.textContent = ZZ.detail, fZ
            },
            position: 80
          }), fZ.sort(((ZZ, fZ) => ZZ.position - fZ.position)).map((ZZ => ZZ.render))
        }(pZ), this.optionClass = pZ.optionClass, this.tooltipClass = pZ.tooltipClass, this.range = WZ(sZ.length, GZ, pZ.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(ZZ.state), this.dom.addEventListener("mousedown", (QZ => {
          let {
            options: aZ
          } = ZZ.state.field(fZ).open;
          for (let fZ, sZ = QZ.target; sZ && sZ != this.dom; sZ = sZ.parentNode)
            if ("LI" == sZ.nodeName && (fZ = /-(\d+)$/.exec(sZ.id)) && +fZ[1] < aZ.length) return this.applyCompletion(ZZ, aZ[+fZ[1]]), void QZ.preventDefault();
          if (QZ.target == this.list) {
            let fZ = this.list.classList.contains("cm-completionListIncompleteTop") && QZ.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && QZ.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != fZ && (ZZ.dispatch({
              effects: AZ.of(fZ)
            }), QZ.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (fZ => {
          let QZ = ZZ.state.field(this.stateField, !1);
          QZ && QZ.tooltip && ZZ.state.facet(JZ).closeOnBlur && fZ.relatedTarget != ZZ.contentDOM && ZZ.dispatch({
            effects: hZ.of(null)
          })
        })), this.showOptions(sZ, aZ.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(ZZ, fZ) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(ZZ, fZ, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(ZZ) {
        var fZ;
        let QZ = ZZ.state.field(this.stateField),
          aZ = ZZ.startState.field(this.stateField);
        if (this.updateTooltipClass(ZZ.state), QZ != aZ) {
          let {
            options: sZ,
            selected: GZ,
            disabled: pZ
          } = QZ.open;
          aZ.open && aZ.open.options == sZ || (this.range = WZ(sZ.length, GZ, ZZ.state.facet(JZ).maxRenderedOptions), this.showOptions(sZ, QZ.id)), this.updateSel(), pZ != (null === (fZ = aZ.open) || void 0 === fZ ? void 0 : fZ.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!pZ)
        }
      }
      updateTooltipClass(ZZ) {
        let fZ = this.tooltipClass(ZZ);
        if (fZ != this.currentClass) {
          for (let ZZ of this.currentClass.split(" ")) ZZ && this.dom.classList.remove(ZZ);
          for (let ZZ of fZ.split(" ")) ZZ && this.dom.classList.add(ZZ);
          this.currentClass = fZ
        }
      }
      positioned(ZZ) {
        this.space = ZZ, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let ZZ = this.view.state.field(this.stateField),
          fZ = ZZ.open;
        (fZ.selected > -1 && fZ.selected < this.range.from || fZ.selected >= this.range.to) && (this.range = WZ(fZ.options.length, fZ.selected, this.view.state.facet(JZ).maxRenderedOptions), this.showOptions(fZ.options, ZZ.id));
        let QZ = this.updateSelectedOption(fZ.selected);
        if (QZ) {
          this.destroyInfo();
          let {
            completion: aZ
          } = fZ.options[fZ.selected], {
            info: GZ
          } = aZ;
          if (!GZ) return;
          let pZ = "string" === typeof GZ ? document.createTextNode(GZ) : GZ(aZ);
          if (!pZ) return;
          "then" in pZ ? pZ.then((fZ => {
            fZ && this.view.state.field(this.stateField, !1) == ZZ && this.addInfoPane(fZ, aZ)
          })).catch((ZZ => (0, sZ.W)(this.view.state, ZZ, "completion info"))) : (this.addInfoPane(pZ, aZ), QZ.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(ZZ, fZ) {
        this.destroyInfo();
        let QZ = this.info = document.createElement("div");
        if (QZ.className = "cm-tooltip cm-completionInfo", QZ.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != ZZ.nodeType) QZ.appendChild(ZZ), this.infoDestroy = null;
        else {
          let {
            dom: fZ,
            destroy: aZ
          } = ZZ;
          QZ.appendChild(fZ), this.infoDestroy = aZ || null
        }
        this.dom.appendChild(QZ), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(ZZ) {
        let fZ = null;
        for (let QZ = this.list.firstChild, aZ = this.range.from; QZ; QZ = QZ.nextSibling, aZ++) "LI" == QZ.nodeName && QZ.id ? aZ == ZZ ? QZ.hasAttribute("aria-selected") || (QZ.setAttribute("aria-selected", "true"), fZ = QZ) : QZ.hasAttribute("aria-selected") && (QZ.removeAttribute("aria-selected"), QZ.removeAttribute("aria-describedby")) : aZ--;
        return fZ && function(ZZ, fZ) {
          let QZ = ZZ.getBoundingClientRect(),
            aZ = fZ.getBoundingClientRect(),
            sZ = QZ.height / ZZ.offsetHeight;
          aZ.top < QZ.top ? ZZ.scrollTop -= (QZ.top - aZ.top) / sZ : aZ.bottom > QZ.bottom && (ZZ.scrollTop += (aZ.bottom - QZ.bottom) / sZ)
        }(this.list, fZ), fZ
      }
      measureInfo() {
        let ZZ = this.dom.querySelector("[aria-selected]");
        if (!ZZ || !this.info) return null;
        let fZ = this.dom.getBoundingClientRect(),
          QZ = this.info.getBoundingClientRect(),
          aZ = ZZ.getBoundingClientRect(),
          sZ = this.space;
        if (!sZ) {
          let ZZ = this.dom.ownerDocument.documentElement;
          sZ = {
            left: 0,
            top: 0,
            right: ZZ.clientWidth,
            bottom: ZZ.clientHeight
          }
        }
        return aZ.top > Math.min(sZ.bottom, fZ.bottom) - 10 || aZ.bottom < Math.max(sZ.top, fZ.top) + 10 ? null : this.view.state.facet(JZ).positionInfo(this.view, fZ, aZ, QZ, sZ, this.dom)
      }
      placeInfo(ZZ) {
        this.info && (ZZ ? (ZZ.style && (this.info.style.cssText = ZZ.style), this.info.className = "cm-tooltip cm-completionInfo " + (ZZ.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(ZZ, fZ, QZ) {
        const aZ = document.createElement("ul");
        aZ.id = fZ, aZ.setAttribute("role", "listbox"), aZ.setAttribute("aria-expanded", "true"), aZ.setAttribute("aria-label", this.view.state.phrase("Completions")), aZ.addEventListener("mousedown", (ZZ => {
          ZZ.target == aZ && ZZ.preventDefault()
        }));
        let sZ = null;
        for (let GZ = QZ.from; GZ < QZ.to; GZ++) {
          let {
            completion: pZ,
            match: yZ
          } = ZZ[GZ], {
            section: rZ
          } = pZ;
          if (rZ) {
            let ZZ = "string" == typeof rZ ? rZ : rZ.name;
            if (ZZ != sZ && (GZ > QZ.from || 0 == QZ.from))
              if (sZ = ZZ, "string" != typeof rZ && rZ.header) aZ.appendChild(rZ.header(rZ));
              else {
                aZ.appendChild(document.createElement("completion-section")).textContent = ZZ
              }
          }
          const NZ = aZ.appendChild(document.createElement("li"));
          NZ.id = fZ + "-" + GZ, NZ.setAttribute("role", "option");
          let gZ = this.optionClass(pZ);
          gZ && (NZ.className = gZ);
          for (let ZZ of this.optionContent) {
            let fZ = ZZ(pZ, this.view.state, this.view, yZ);
            fZ && NZ.appendChild(fZ)
          }
        }
        return QZ.from && aZ.classList.add("cm-completionListIncompleteTop"), QZ.to < ZZ.length && aZ.classList.add("cm-completionListIncompleteBottom"), aZ
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function LZ(ZZ, fZ) {
      return QZ => new SZ(QZ, ZZ, fZ)
    }

    function eZ(ZZ) {
      return 100 * (ZZ.boost || 0) + (ZZ.apply ? 10 : 0) + (ZZ.info ? 5 : 0) + (ZZ.type ? 1 : 0)
    }
    class MZ {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.options = ZZ, this.attrs = fZ, this.tooltip = QZ, this.timestamp = aZ, this.selected = sZ, this.disabled = GZ
      }
      setSelected(ZZ, fZ) {
        return ZZ == this.selected || ZZ >= this.options.length ? this : new MZ(this.options, tZ(fZ, ZZ), this.tooltip, this.timestamp, ZZ, this.disabled)
      }
      static build(ZZ, fZ, QZ, aZ, sZ, GZ) {
        if (aZ && !GZ && ZZ.some((ZZ => ZZ.isPending))) return aZ.setDisabled();
        let pZ = function(ZZ, fZ) {
          let QZ = [],
            aZ = null,
            sZ = null,
            GZ = ZZ => {
              QZ.push(ZZ);
              let {
                section: fZ
              } = ZZ.completion;
              if (fZ) {
                aZ || (aZ = []);
                let ZZ = "string" == typeof fZ ? fZ : fZ.name;
                aZ.some((fZ => fZ.name == ZZ)) || aZ.push("string" == typeof fZ ? {
                  name: ZZ
                } : fZ)
              }
            },
            pZ = fZ.facet(JZ);
          for (let IZ of ZZ)
            if (IZ.hasResult()) {
              let ZZ = IZ.result.getMatch;
              if (!1 === IZ.result.filter)
                for (let fZ of IZ.result.options) GZ(new gZ(fZ, IZ.source, ZZ ? ZZ(fZ) : [], 1e9 - QZ.length));
              else {
                let QZ, aZ = fZ.sliceDoc(IZ.from, IZ.to),
                  yZ = pZ.filterStrict ? new nZ(aZ) : new oZ(aZ);
                for (let fZ of IZ.result.options)
                  if (QZ = yZ.match(fZ.label)) {
                    let aZ = fZ.displayLabel ? ZZ ? ZZ(fZ, QZ.matched) : [] : QZ.matched,
                      pZ = QZ.score + (fZ.boost || 0);
                    if (GZ(new gZ(fZ, IZ.source, aZ, pZ)), "object" == typeof fZ.section && "dynamic" === fZ.section.rank) {
                      let {
                        name: ZZ
                      } = fZ.section;
                      sZ || (sZ = Object.create(null)), sZ[ZZ] = Math.max(pZ, sZ[ZZ] || -1e9)
                    }
                  }
              }
            } if (aZ) {
            let ZZ = Object.create(null),
              fZ = 0,
              GZ = (ZZ, fZ) => ("dynamic" === ZZ.rank && "dynamic" === fZ.rank ? sZ[fZ.name] - sZ[ZZ.name] : 0) || ("number" == typeof ZZ.rank ? ZZ.rank : 1e9) - ("number" == typeof fZ.rank ? fZ.rank : 1e9) || (ZZ.name < fZ.name ? -1 : 1);
            for (let QZ of aZ.sort(GZ)) fZ -= 1e5, ZZ[QZ.name] = fZ;
            for (let aZ of QZ) {
              let {
                section: fZ
              } = aZ.completion;
              fZ && (aZ.score += ZZ["string" == typeof fZ ? fZ : fZ.name])
            }
          }
          let yZ = [],
            rZ = null,
            NZ = pZ.compareCompletions;
          for (let gZ of QZ.sort(((ZZ, fZ) => fZ.score - ZZ.score || NZ(ZZ.completion, fZ.completion)))) {
            let ZZ = gZ.completion;
            !rZ || rZ.label != ZZ.label || rZ.detail != ZZ.detail || null != rZ.type && null != ZZ.type && rZ.type != ZZ.type || rZ.apply != ZZ.apply || rZ.boost != ZZ.boost ? yZ.push(gZ) : eZ(gZ.completion) > eZ(rZ) && (yZ[yZ.length - 1] = gZ), rZ = gZ.completion
          }
          return yZ
        }(ZZ, fZ);
        if (!pZ.length) return aZ && ZZ.some((ZZ => ZZ.isPending)) ? aZ.setDisabled() : null;
        let yZ = fZ.facet(JZ).selectOnOpen ? 0 : -1;
        if (aZ && aZ.selected != yZ && -1 != aZ.selected) {
          let ZZ = aZ.options[aZ.selected].completion;
          for (let fZ = 0; fZ < pZ.length; fZ++)
            if (pZ[fZ].completion == ZZ) {
              yZ = fZ;
              break
            }
        }
        return new MZ(pZ, tZ(QZ, yZ), {
          pos: ZZ.reduce(((ZZ, fZ) => fZ.hasResult() ? Math.min(ZZ, fZ.from) : ZZ), 1e8),
          create: YZ,
          above: sZ.aboveCursor
        }, aZ ? aZ.timestamp : Date.now(), yZ, !1)
      }
      map(ZZ) {
        return new MZ(this.options, this.attrs, {
          ...this.tooltip,
          pos: ZZ.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new MZ(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class XZ {
      constructor(ZZ, fZ, QZ) {
        this.active = ZZ, this.id = fZ, this.open = QZ
      }
      static start() {
        return new XZ(iZ, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(ZZ) {
        let {
          state: fZ
        } = ZZ, QZ = fZ.facet(JZ), aZ = (QZ.override || fZ.languageDataAt("autocomplete", IZ(fZ)).map(qZ)).map((fZ => (this.active.find((ZZ => ZZ.source == fZ)) || new PZ(fZ, this.active.some((ZZ => 0 != ZZ.state)) ? 1 : 0)).update(ZZ, QZ)));
        aZ.length == this.active.length && aZ.every(((ZZ, fZ) => ZZ == this.active[fZ])) && (aZ = this.active);
        let sZ = this.open,
          GZ = ZZ.effects.some((ZZ => ZZ.is(kZ)));
        sZ && ZZ.docChanged && (sZ = sZ.map(ZZ.changes)), ZZ.selection || aZ.some((fZ => fZ.hasResult() && ZZ.changes.touchesRange(fZ.from, fZ.to))) || ! function(ZZ, fZ) {
          if (ZZ == fZ) return !0;
          for (let QZ = 0, aZ = 0;;) {
            for (; QZ < ZZ.length && !ZZ[QZ].hasResult();) QZ++;
            for (; aZ < fZ.length && !fZ[aZ].hasResult();) aZ++;
            let sZ = QZ == ZZ.length,
              GZ = aZ == fZ.length;
            if (sZ || GZ) return sZ == GZ;
            if (ZZ[QZ++].result != fZ[aZ++].result) return !1
          }
        }(aZ, this.active) || GZ ? sZ = MZ.build(aZ, fZ, this.id, sZ, QZ, GZ) : sZ && sZ.disabled && !aZ.some((ZZ => ZZ.isPending)) && (sZ = null), !sZ && aZ.every((ZZ => !ZZ.isPending)) && aZ.some((ZZ => ZZ.hasResult())) && (aZ = aZ.map((ZZ => ZZ.hasResult() ? new PZ(ZZ.source, 0) : ZZ)));
        for (let pZ of ZZ.effects) pZ.is(AZ) && (sZ = sZ && sZ.setSelected(pZ.value, this.id));
        return aZ == this.active && sZ == this.open ? this : new XZ(aZ, this.id, sZ)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? dZ : EZ
      }
    }
    const dZ = {
        "aria-autocomplete": "list"
      },
      EZ = {};

    function tZ(ZZ, fZ) {
      let QZ = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": ZZ
      };
      return fZ > -1 && (QZ["aria-activedescendant"] = ZZ + "-" + fZ), QZ
    }
    const iZ = [];

    function HZ(ZZ, fZ) {
      if (ZZ.isUserEvent("input.complete")) {
        let QZ = ZZ.annotation(KZ);
        if (QZ && fZ.activateOnCompletion(QZ)) return 12
      }
      let QZ = ZZ.isUserEvent("input.type");
      return QZ && fZ.activateOnTyping ? 5 : QZ ? 1 : ZZ.isUserEvent("delete.backward") ? 2 : ZZ.selection ? 8 : ZZ.docChanged ? 16 : 0
    }
    class PZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = ZZ, this.state = fZ, this.explicit = QZ
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(ZZ, fZ) {
        let QZ = HZ(ZZ, fZ),
          aZ = this;
        (8 & QZ || 16 & QZ && this.touches(ZZ)) && (aZ = new PZ(aZ.source, 0)), 4 & QZ && 0 == aZ.state && (aZ = new PZ(this.source, 1)), aZ = aZ.updateFor(ZZ, QZ);
        for (let sZ of ZZ.effects)
          if (sZ.is(zZ)) aZ = new PZ(aZ.source, 1, sZ.value);
          else if (sZ.is(hZ)) aZ = new PZ(aZ.source, 0);
        else if (sZ.is(kZ))
          for (let ZZ of sZ.value) ZZ.source == aZ.source && (aZ = ZZ);
        return aZ
      }
      updateFor(ZZ, fZ) {
        return this.map(ZZ.changes)
      }
      map(ZZ) {
        return this
      }
      touches(ZZ) {
        return ZZ.changes.touchesRange(IZ(ZZ.state))
      }
    }
    class UZ extends PZ {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        super(ZZ, 3, fZ), this.limit = QZ, this.result = aZ, this.from = sZ, this.to = GZ
      }
      hasResult() {
        return !0
      }
      updateFor(ZZ, fZ) {
        var QZ;
        if (!(3 & fZ)) return this.map(ZZ.changes);
        let aZ = this.result;
        aZ.map && !ZZ.changes.empty && (aZ = aZ.map(aZ, ZZ.changes));
        let sZ = ZZ.changes.mapPos(this.from),
          GZ = ZZ.changes.mapPos(this.to, 1),
          yZ = IZ(ZZ.state);
        if (yZ > GZ || !aZ || 2 & fZ && (IZ(ZZ.startState) == this.from || yZ < this.limit)) return new PZ(this.source, 4 & fZ ? 1 : 0);
        let rZ = ZZ.changes.mapPos(this.limit);
        return function(ZZ, fZ, QZ, aZ) {
          if (!ZZ) return !1;
          let sZ = fZ.sliceDoc(QZ, aZ);
          return "function" == typeof ZZ ? ZZ(sZ, QZ, aZ, fZ) : CZ(ZZ, !0).test(sZ)
        }(aZ.validFor, ZZ.state, sZ, GZ) ? new UZ(this.source, this.explicit, rZ, aZ, sZ, GZ) : aZ.update && (aZ = aZ.update(aZ, sZ, GZ, new pZ(ZZ.state, yZ, !1))) ? new UZ(this.source, this.explicit, rZ, aZ, aZ.from, null !== (QZ = aZ.to) && void 0 !== QZ ? QZ : IZ(ZZ.state)) : new PZ(this.source, 1, this.explicit)
      }
      map(ZZ) {
        if (ZZ.empty) return this;
        return (this.result.map ? this.result.map(this.result, ZZ) : this.result) ? new UZ(this.source, this.explicit, ZZ.mapPos(this.limit), this.result, ZZ.mapPos(this.from), ZZ.mapPos(this.to, 1)) : new PZ(this.source, 0)
      }
      touches(ZZ) {
        return ZZ.changes.touchesRange(this.from, this.to)
      }
    }
    const kZ = aZ.E.define({
        map: (ZZ, fZ) => ZZ.map((ZZ => ZZ.map(fZ)))
      }),
      VZ = aZ.G.define({
        create: () => XZ.start(),
        update: (ZZ, fZ) => ZZ.update(fZ),
        provide: ZZ => [sZ.lb.from(ZZ, (ZZ => ZZ.tooltip)), sZ.i.contentAttributes.from(ZZ, (ZZ => ZZ.attrs))]
      });

    function DZ(ZZ, fZ) {
      const QZ = fZ.completion.apply || fZ.completion.label;
      let aZ = ZZ.state.field(VZ).active.find((ZZ => ZZ.source == fZ.source));
      return aZ instanceof UZ && ("string" == typeof QZ ? ZZ.dispatch({
        ...vZ(ZZ.state, QZ, aZ.from, aZ.to),
        annotations: KZ.of(fZ.completion)
      }) : QZ(ZZ, fZ.completion, aZ.from, aZ.to), !0)
    }
    const YZ = LZ(VZ, DZ);

    function OZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return QZ => {
        let aZ = QZ.state.field(VZ, !1);
        if (!aZ || !aZ.open || aZ.open.disabled || Date.now() - aZ.open.timestamp < QZ.state.facet(JZ).interactionDelay) return !1;
        let GZ, pZ = 1;
        "page" == fZ && (GZ = (0, sZ.A)(QZ, aZ.open.tooltip)) && (pZ = Math.max(2, Math.floor(GZ.dom.offsetHeight / GZ.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: yZ
        } = aZ.open.options, rZ = aZ.open.selected > -1 ? aZ.open.selected + pZ * (ZZ ? 1 : -1) : ZZ ? 0 : yZ - 1;
        return rZ < 0 ? rZ = "page" == fZ ? 0 : yZ - 1 : rZ >= yZ && (rZ = "page" == fZ ? yZ - 1 : 0), QZ.dispatch({
          effects: AZ.of(rZ)
        }), !0
      }
    }
    const FZ = ZZ => !!ZZ.state.field(VZ, !1) && (ZZ.dispatch({
      effects: zZ.of(!0)
    }), !0);
    class TZ {
      constructor(ZZ, fZ) {
        this.active = ZZ, this.context = fZ, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const RZ = sZ.m.fromClass(class {
        constructor(ZZ) {
          this.view = ZZ, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let fZ of ZZ.state.field(VZ).active) fZ.isPending && this.startQuery(fZ)
        }
        update(ZZ) {
          let fZ = ZZ.state.field(VZ),
            QZ = ZZ.state.facet(JZ);
          if (!ZZ.selectionSet && !ZZ.docChanged && ZZ.startState.field(VZ) == fZ) return;
          let aZ = ZZ.transactions.some((ZZ => {
            let fZ = HZ(ZZ, QZ);
            return 8 & fZ || (ZZ.selection || ZZ.docChanged) && !(3 & fZ)
          }));
          for (let yZ = 0; yZ < this.running.length; yZ++) {
            let fZ = this.running[yZ];
            if (aZ || fZ.context.abortOnDocChange && ZZ.docChanged || fZ.updates.length + ZZ.transactions.length > 50 && Date.now() - fZ.time > 1e3) {
              for (let ZZ of fZ.context.abortListeners) try {
                ZZ()
              } catch (pZ) {
                (0, sZ.W)(this.view.state, pZ)
              }
              fZ.context.abortListeners = null, this.running.splice(yZ--, 1)
            } else fZ.updates.push(...ZZ.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), ZZ.transactions.some((ZZ => ZZ.effects.some((ZZ => ZZ.is(zZ))))) && (this.pendingStart = !0);
          let GZ = this.pendingStart ? 50 : QZ.activateOnTypingDelay;
          if (this.debounceUpdate = fZ.active.some((ZZ => ZZ.isPending && !this.running.some((fZ => fZ.active.source == ZZ.source)))) ? setTimeout((() => this.startUpdate()), GZ) : -1, 0 != this.composing)
            for (let sZ of ZZ.transactions) sZ.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && sZ.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: ZZ
          } = this.view, fZ = ZZ.field(VZ);
          for (let QZ of fZ.active) QZ.isPending && !this.running.some((ZZ => ZZ.active.source == QZ.source)) && this.startQuery(QZ);
          this.running.length && fZ.open && fZ.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(JZ).updateSyncTime))
        }
        startQuery(ZZ) {
          let {
            state: fZ
          } = this.view, QZ = IZ(fZ), aZ = new pZ(fZ, QZ, ZZ.explicit, this.view), GZ = new TZ(ZZ, aZ);
          this.running.push(GZ), Promise.resolve(ZZ.source(aZ)).then((ZZ => {
            GZ.context.aborted || (GZ.done = ZZ || null, this.scheduleAccept())
          }), (ZZ => {
            this.view.dispatch({
              effects: hZ.of(null)
            }), (0, sZ.W)(this.view.state, ZZ)
          }))
        }
        scheduleAccept() {
          this.running.every((ZZ => void 0 !== ZZ.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(JZ).updateSyncTime))
        }
        accept() {
          var ZZ;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let fZ = [],
            QZ = this.view.state.facet(JZ),
            aZ = this.view.state.field(VZ);
          for (let sZ = 0; sZ < this.running.length; sZ++) {
            let GZ = this.running[sZ];
            if (void 0 === GZ.done) continue;
            if (this.running.splice(sZ--, 1), GZ.done) {
              let aZ = IZ(GZ.updates.length ? GZ.updates[0].startState : this.view.state),
                sZ = Math.min(aZ, GZ.done.from + (GZ.active.explicit ? 0 : 1)),
                pZ = new UZ(GZ.active.source, GZ.active.explicit, sZ, GZ.done, GZ.done.from, null !== (ZZ = GZ.done.to) && void 0 !== ZZ ? ZZ : aZ);
              for (let ZZ of GZ.updates) pZ = pZ.update(ZZ, QZ);
              if (pZ.hasResult()) {
                fZ.push(pZ);
                continue
              }
            }
            let pZ = aZ.active.find((ZZ => ZZ.source == GZ.active.source));
            if (pZ && pZ.isPending)
              if (null == GZ.done) {
                let ZZ = new PZ(GZ.active.source, 0);
                for (let fZ of GZ.updates) ZZ = ZZ.update(fZ, QZ);
                ZZ.isPending || fZ.push(ZZ)
              } else this.startQuery(pZ)
          }(fZ.length || aZ.open && aZ.open.disabled) && this.view.dispatch({
            effects: kZ.of(fZ)
          })
        }
      }, {
        eventHandlers: {
          blur(ZZ) {
            let fZ = this.view.state.field(VZ, !1);
            if (fZ && fZ.tooltip && this.view.state.facet(JZ).closeOnBlur) {
              let QZ = fZ.open && (0, sZ.A)(this.view, fZ.open.tooltip);
              QZ && QZ.dom.contains(ZZ.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: hZ.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: zZ.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      mZ = "object" == typeof navigator && /Win/.test(navigator.platform),
      lZ = aZ.w.highest(sZ.i.domEventHandlers({
        keydown(ZZ, fZ) {
          let QZ = fZ.state.field(VZ, !1);
          if (!QZ || !QZ.open || QZ.open.disabled || QZ.open.selected < 0 || ZZ.key.length > 1 || ZZ.ctrlKey && (!mZ || !ZZ.altKey) || ZZ.metaKey) return !1;
          let aZ = QZ.open.options[QZ.open.selected],
            sZ = QZ.active.find((ZZ => ZZ.source == aZ.source)),
            GZ = aZ.completion.commitCharacters || sZ.result.commitCharacters;
          return GZ && GZ.indexOf(ZZ.key) > -1 && DZ(fZ, aZ), !1
        }
      })),
      xZ = sZ.i.baseTheme({
        ".cm-tooltip.cm-tooltip-autocomplete": {
          "& > ul": {
            fontFamily: "monospace",
            whiteSpace: "nowrap",
            overflow: "hidden auto",
            maxWidth_fallback: "700px",
            maxWidth: "min(700px, 95vw)",
            minWidth: "250px",
            maxHeight: "10em",
            height: "100%",
            listStyle: "none",
            margin: 0,
            padding: 0,
            "& > li, & > completion-section": {
              padding: "1px 3px",
              lineHeight: 1.2
            },
            "& > li": {
              overflowX: "hidden",
              textOverflow: "ellipsis",
              cursor: "pointer"
            },
            "& > completion-section": {
              display: "list-item",
              borderBottom: "1px solid silver",
              paddingLeft: "0.5em",
              opacity: .7
            }
          }
        },
        "&light .cm-tooltip-autocomplete ul li[aria-selected]": {
          background: "#17c",
          color: "white"
        },
        "&light .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
          background: "#777"
        },
        "&dark .cm-tooltip-autocomplete ul li[aria-selected]": {
          background: "#347",
          color: "white"
        },
        "&dark .cm-tooltip-autocomplete-disabled ul li[aria-selected]": {
          background: "#444"
        },
        ".cm-completionListIncompleteTop:before, .cm-completionListIncompleteBottom:after": {
          content: '"\xb7\xb7\xb7"',
          opacity: .5,
          display: "block",
          textAlign: "center"
        },
        ".cm-tooltip.cm-completionInfo": {
          position: "absolute",
          padding: "3px 9px",
          width: "max-content",
          maxWidth: "400px",
          boxSizing: "border-box",
          whiteSpace: "pre-line"
        },
        ".cm-completionInfo.cm-completionInfo-left": {
          right: "100%"
        },
        ".cm-completionInfo.cm-completionInfo-right": {
          left: "100%"
        },
        ".cm-completionInfo.cm-completionInfo-left-narrow": {
          right: "30px"
        },
        ".cm-completionInfo.cm-completionInfo-right-narrow": {
          left: "30px"
        },
        "&light .cm-snippetField": {
          backgroundColor: "#00000022"
        },
        "&dark .cm-snippetField": {
          backgroundColor: "#ffffff22"
        },
        ".cm-snippetFieldPosition": {
          verticalAlign: "text-top",
          width: 0,
          height: "1.15em",
          display: "inline-block",
          margin: "0 -0.7px -.7em",
          borderLeft: "1.4px dotted #888"
        },
        ".cm-completionMatchedText": {
          textDecoration: "underline"
        },
        ".cm-completionDetail": {
          marginLeft: "0.5em",
          fontStyle: "italic"
        },
        ".cm-completionIcon": {
          fontSize: "90%",
          width: ".8em",
          display: "inline-block",
          textAlign: "center",
          paddingRight: ".6em",
          opacity: "0.6",
          boxSizing: "content-box"
        },
        ".cm-completionIcon-function, .cm-completionIcon-method": {
          "&:after": {
            content: "'\u0192'"
          }
        },
        ".cm-completionIcon-class": {
          "&:after": {
            content: "'\u25cb'"
          }
        },
        ".cm-completionIcon-interface": {
          "&:after": {
            content: "'\u25cc'"
          }
        },
        ".cm-completionIcon-variable": {
          "&:after": {
            content: "'\ud835\udc65'"
          }
        },
        ".cm-completionIcon-constant": {
          "&:after": {
            content: "'\ud835\udc36'"
          }
        },
        ".cm-completionIcon-type": {
          "&:after": {
            content: "'\ud835\udc61'"
          }
        },
        ".cm-completionIcon-enum": {
          "&:after": {
            content: "'\u222a'"
          }
        },
        ".cm-completionIcon-property": {
          "&:after": {
            content: "'\u25a1'"
          }
        },
        ".cm-completionIcon-keyword": {
          "&:after": {
            content: "'\ud83d\udd11\ufe0e'"
          }
        },
        ".cm-completionIcon-namespace": {
          "&:after": {
            content: "'\u25a2'"
          }
        },
        ".cm-completionIcon-text": {
          "&:after": {
            content: "'abc'",
            fontSize: "50%",
            verticalAlign: "middle"
          }
        }
      });
    class wZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.field = ZZ, this.line = fZ, this.from = QZ, this.to = aZ
      }
    }
    class jZ {
      constructor(ZZ, fZ, QZ) {
        this.field = ZZ, this.from = fZ, this.to = QZ
      }
      map(ZZ) {
        let fZ = ZZ.mapPos(this.from, -1, aZ.u.TrackDel),
          QZ = ZZ.mapPos(this.to, 1, aZ.u.TrackDel);
        return null == fZ || null == QZ ? null : new jZ(this.field, fZ, QZ)
      }
    }
    class BZ {
      constructor(ZZ, fZ) {
        this.lines = ZZ, this.fieldPositions = fZ
      }
      instantiate(ZZ, fZ) {
        let QZ = [],
          aZ = [fZ],
          sZ = ZZ.doc.lineAt(fZ),
          pZ = /^\s*/.exec(sZ.text)[0];
        for (let rZ of this.lines) {
          if (QZ.length) {
            let QZ = pZ,
              sZ = /^\t*/.exec(rZ)[0].length;
            for (let fZ = 0; fZ < sZ; fZ++) QZ += ZZ.facet(GZ.Z);
            aZ.push(fZ + QZ.length - sZ), rZ = QZ + rZ.slice(sZ)
          }
          QZ.push(rZ), fZ += rZ.length + 1
        }
        let yZ = this.fieldPositions.map((ZZ => new jZ(ZZ.field, aZ[ZZ.line] + ZZ.from, aZ[ZZ.line] + ZZ.to)));
        return {
          text: QZ,
          PC: yZ
        }
      }
      static parse(ZZ) {
        let fZ, QZ = [],
          aZ = [],
          sZ = [];
        for (let GZ of ZZ.split(/\r\n?|\n/)) {
          for (; fZ = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(GZ);) {
            let ZZ = fZ[1] ? +fZ[1] : null,
              pZ = fZ[2] || fZ[3] || "",
              yZ = -1,
              rZ = pZ.replace(/\\[{}]/g, (ZZ => ZZ[1]));
            for (let fZ = 0; fZ < QZ.length; fZ++)(null != ZZ ? QZ[fZ].seq == ZZ : rZ && QZ[fZ].name == rZ) && (yZ = fZ);
            if (yZ < 0) {
              let fZ = 0;
              for (; fZ < QZ.length && (null == ZZ || null != QZ[fZ].seq && QZ[fZ].seq < ZZ);) fZ++;
              QZ.splice(fZ, 0, {
                seq: ZZ,
                name: rZ
              }), yZ = fZ;
              for (let ZZ of sZ) ZZ.field >= yZ && ZZ.field++
            }
            for (let QZ of sZ)
              if (QZ.line == aZ.length && QZ.from > fZ.index) {
                let ZZ = fZ[2] ? 3 + (fZ[1] || "").length : 2;
                QZ.from -= ZZ, QZ.to -= ZZ
              } sZ.push(new wZ(yZ, aZ.length, fZ.index, fZ.index + rZ.length)), GZ = GZ.slice(0, fZ.index) + pZ + GZ.slice(fZ.index + fZ[0].length)
          }
          GZ = GZ.replace(/\\([{}])/g, ((ZZ, fZ, QZ) => {
            for (let GZ of sZ) GZ.line == aZ.length && GZ.from > QZ && (GZ.from--, GZ.to--);
            return fZ
          })), aZ.push(GZ)
        }
        return new BZ(aZ, sZ)
      }
    }
    let Zf = sZ.c.widget({
        widget: new class extends sZ.q {
          toDOM() {
            let ZZ = document.createElement("span");
            return ZZ.className = "cm-snippetFieldPosition", ZZ
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      ff = sZ.c.mark({
        class: "cm-snippetField"
      });
    class Qf {
      constructor(ZZ, fZ) {
        this.PC = ZZ, this.active = fZ, this.deco = sZ.c.set(ZZ.map((ZZ => (ZZ.from == ZZ.to ? Zf : ff).range(ZZ.from, ZZ.to))), !0)
      }
      map(ZZ) {
        let fZ = [];
        for (let QZ of this.PC) {
          let aZ = QZ.map(ZZ);
          if (!aZ) return null;
          fZ.push(aZ)
        }
        return new Qf(fZ, this.active)
      }
      selectionInsideField(ZZ) {
        return ZZ.PC.every((ZZ => this.PC.some((fZ => fZ.field == this.active && fZ.from <= ZZ.from && fZ.to >= ZZ.to))))
      }
    }
    const af = aZ.E.define({
        map: (ZZ, fZ) => ZZ && ZZ.map(fZ)
      }),
      sf = aZ.E.define(),
      Gf = aZ.G.define({
        create: () => null,
        update(ZZ, fZ) {
          for (let QZ of fZ.effects) {
            if (QZ.is(af)) return QZ.value;
            if (QZ.is(sf) && ZZ) return new Qf(ZZ.PC, QZ.value)
          }
          return ZZ && fZ.docChanged && (ZZ = ZZ.map(fZ.changes)), ZZ && fZ.selection && !ZZ.selectionInsideField(fZ.selection) && (ZZ = null), ZZ
        },
        provide: ZZ => sZ.i.ma.from(ZZ, (ZZ => ZZ ? ZZ.deco : sZ.c.none))
      });

    function pf(ZZ, fZ) {
      return aZ.k.create(ZZ.filter((ZZ => ZZ.field == fZ)).map((ZZ => aZ.k.range(ZZ.from, ZZ.to))))
    }

    function yf(ZZ) {
      let fZ = BZ.parse(ZZ);
      return (ZZ, QZ, sZ, GZ) => {
        let {
          text: pZ,
          PC: yZ
        } = fZ.instantiate(ZZ.state, sZ), {
          main: rZ
        } = ZZ.state.selection, NZ = {
          changes: {
            from: sZ,
            to: GZ == rZ.from ? rZ.to : GZ,
            insert: aZ.H.of(pZ)
          },
          scrollIntoView: !0,
          annotations: QZ ? [KZ.of(QZ), aZ.K.userEvent.of("input.complete")] : void 0
        };
        if (yZ.length && (NZ.selection = pf(yZ, 0)), yZ.some((ZZ => ZZ.field > 0))) {
          let fZ = new Qf(yZ, 0),
            QZ = NZ.effects = [af.of(fZ)];
          void 0 === ZZ.state.field(Gf, !1) && QZ.push(aZ.E.appendConfig.of([Gf, If, Kf, xZ]))
        }
        ZZ.dispatch(ZZ.state.update(NZ))
      }
    }

    function rf(ZZ) {
      return fZ => {
        let {
          state: QZ,
          dispatch: aZ
        } = fZ, sZ = QZ.field(Gf, !1);
        if (!sZ || ZZ < 0 && 0 == sZ.active) return !1;
        let GZ = sZ.active + ZZ,
          pZ = ZZ > 0 && !sZ.PC.some((fZ => fZ.field == GZ + ZZ));
        return aZ(QZ.update({
          selection: pf(sZ.PC, GZ),
          effects: af.of(pZ ? null : new Qf(sZ.PC, GZ)),
          scrollIntoView: !0
        })), !0
      }
    }
    const Nf = [{
        key: "Tab",
        run: rf(1),
        shift: rf(-1)
      }, {
        key: "Escape",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ;
          return !!fZ.field(Gf, !1) && (QZ(fZ.update({
            effects: af.of(null)
          })), !0)
        }
      }],
      gf = aZ.q.define({
        combine: ZZ => ZZ.length ? ZZ[0] : Nf
      }),
      If = aZ.w.highest(sZ.U.compute([gf], (ZZ => ZZ.facet(gf))));

    function Cf(ZZ, fZ) {
      return {
        ...fZ,
        apply: yf(ZZ)
      }
    }
    const Kf = sZ.i.domEventHandlers({
      mousedown(ZZ, fZ) {
        let QZ, aZ = fZ.state.field(Gf, !1);
        if (!aZ || null == (QZ = fZ.posAtCoords({
            x: ZZ.clientX,
            y: ZZ.clientY
          }))) return !1;
        let sZ = aZ.PC.find((ZZ => ZZ.from <= QZ && ZZ.to >= QZ));
        return !(!sZ || sZ.field == aZ.active) && (fZ.dispatch({
          selection: pf(aZ.PC, sZ.field),
          effects: af.of(aZ.PC.some((ZZ => ZZ.field > sZ.field)) ? new Qf(aZ.PC, sZ.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const vf = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      uf = aZ.E.define({
        map(ZZ, fZ) {
          let QZ = fZ.mapPos(ZZ, -1, aZ.u.TrackAfter);
          return null == QZ ? void 0 : QZ
        }
      }),
      qf = new class extends aZ.C {};
    qf.startSide = 1, qf.endSide = -1;
    const zf = aZ.G.define({
      create: () => aZ.B.empty,
      update(ZZ, fZ) {
        if (ZZ = ZZ.map(fZ.changes), fZ.selection) {
          let QZ = fZ.state.doc.lineAt(fZ.selection.main.head);
          ZZ = ZZ.update({
            filter: ZZ => ZZ >= QZ.from && ZZ <= QZ.to
          })
        }
        for (let QZ of fZ.effects) QZ.is(uf) && (ZZ = ZZ.update({
          add: [qf.range(QZ.value, QZ.value + 1)]
        }));
        return ZZ
      }
    });

    function hf() {
      return [Af, zf]
    }
    const of = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function nf(ZZ) {
      for (let fZ = 0; fZ < 16; fZ += 2)
        if (of.charCodeAt(fZ) == ZZ) return of.charAt(fZ + 1);
      return (0, aZ.$)(ZZ < 128 ? ZZ : ZZ + 1)
    }

    function Jf(ZZ, fZ) {
      return ZZ.languageDataAt("closeBrackets", fZ)[0] || vf
    }
    const bf = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Af = sZ.i.inputHandler.of(((ZZ, fZ, QZ, sZ) => {
        if ((bf ? ZZ.composing : ZZ.compositionStarted) || ZZ.state.readOnly) return !1;
        let GZ = ZZ.state.selection.main;
        if (sZ.length > 2 || 2 == sZ.length && 1 == (0, aZ.N)((0, aZ.L)(sZ, 0)) || fZ != GZ.from || QZ != GZ.to) return !1;
        let pZ = function(ZZ, fZ) {
          let QZ = Jf(ZZ, ZZ.selection.main.head),
            sZ = QZ.brackets || vf.brackets;
          for (let GZ of sZ) {
            let pZ = nf((0, aZ.L)(GZ, 0));
            if (fZ == GZ) return pZ == GZ ? Xf(ZZ, GZ, sZ.indexOf(GZ + GZ + GZ) > -1, QZ) : ef(ZZ, GZ, pZ, QZ.before || vf.before);
            if (fZ == pZ && Sf(ZZ, ZZ.selection.main.from)) return Mf(ZZ, GZ, pZ)
          }
          return null
        }(ZZ.state, sZ);
        return !!pZ && (ZZ.dispatch(pZ), !0)
      })),
      Wf = [{
        key: "Backspace",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ;
          if (fZ.readOnly) return !1;
          let sZ = Jf(fZ, fZ.selection.main.head).brackets || vf.brackets,
            GZ = null,
            pZ = fZ.changeByRange((ZZ => {
              if (ZZ.empty) {
                let QZ = function(ZZ, fZ) {
                  let QZ = ZZ.sliceString(fZ - 2, fZ);
                  return (0, aZ.N)((0, aZ.L)(QZ, 0)) == QZ.length ? QZ : QZ.slice(1)
                }(fZ.doc, ZZ.head);
                for (let GZ of sZ)
                  if (GZ == QZ && Lf(fZ.doc, ZZ.head) == nf((0, aZ.L)(GZ, 0))) return {
                    changes: {
                      from: ZZ.head - GZ.length,
                      to: ZZ.head + GZ.length
                    },
                    range: aZ.k.cursor(ZZ.head - GZ.length)
                  }
              }
              return {
                range: GZ = ZZ
              }
            }));
          return GZ || QZ(fZ.update(pZ, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !GZ
        }
      }];

    function Sf(ZZ, fZ) {
      let QZ = !1;
      return ZZ.field(zf).between(0, ZZ.doc.length, (ZZ => {
        ZZ == fZ && (QZ = !0)
      })), QZ
    }

    function Lf(ZZ, fZ) {
      let QZ = ZZ.sliceString(fZ, fZ + 2);
      return QZ.slice(0, (0, aZ.N)((0, aZ.L)(QZ, 0)))
    }

    function ef(ZZ, fZ, QZ, sZ) {
      let GZ = null,
        pZ = ZZ.changeByRange((pZ => {
          if (!pZ.empty) return {
            changes: [{
              insert: fZ,
              from: pZ.from
            }, {
              insert: QZ,
              from: pZ.to
            }],
            effects: uf.of(pZ.to + fZ.length),
            range: aZ.k.range(pZ.anchor + fZ.length, pZ.head + fZ.length)
          };
          let yZ = Lf(ZZ.doc, pZ.head);
          return !yZ || /\s/.test(yZ) || sZ.indexOf(yZ) > -1 ? {
            changes: {
              insert: fZ + QZ,
              from: pZ.head
            },
            effects: uf.of(pZ.head + fZ.length),
            range: aZ.k.cursor(pZ.head + fZ.length)
          } : {
            range: GZ = pZ
          }
        }));
      return GZ ? null : ZZ.update(pZ, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Mf(ZZ, fZ, QZ) {
      let sZ = null,
        GZ = ZZ.changeByRange((fZ => fZ.empty && Lf(ZZ.doc, fZ.head) == QZ ? {
          changes: {
            from: fZ.head,
            to: fZ.head + QZ.length,
            insert: QZ
          },
          range: aZ.k.cursor(fZ.head + QZ.length)
        } : sZ = {
          range: fZ
        }));
      return sZ ? null : ZZ.update(GZ, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Xf(ZZ, fZ, QZ, sZ) {
      let pZ = sZ.stringPrefixes || vf.stringPrefixes,
        yZ = null,
        rZ = ZZ.changeByRange((sZ => {
          if (!sZ.empty) return {
            changes: [{
              insert: fZ,
              from: sZ.from
            }, {
              insert: fZ,
              from: sZ.to
            }],
            effects: uf.of(sZ.to + fZ.length),
            range: aZ.k.range(sZ.anchor + fZ.length, sZ.head + fZ.length)
          };
          let rZ, NZ = sZ.head,
            gZ = Lf(ZZ.doc, NZ);
          if (gZ == fZ) {
            if (df(ZZ, NZ)) return {
              changes: {
                insert: fZ + fZ,
                from: NZ
              },
              effects: uf.of(NZ + fZ.length),
              range: aZ.k.cursor(NZ + fZ.length)
            };
            if (Sf(ZZ, NZ)) {
              let sZ = QZ && ZZ.sliceDoc(NZ, NZ + 3 * fZ.length) == fZ + fZ + fZ ? fZ + fZ + fZ : fZ;
              return {
                changes: {
                  from: NZ,
                  to: NZ + sZ.length,
                  insert: sZ
                },
                range: aZ.k.cursor(NZ + sZ.length)
              }
            }
          } else {
            if (QZ && ZZ.sliceDoc(NZ - 2 * fZ.length, NZ) == fZ + fZ && (rZ = Ef(ZZ, NZ - 2 * fZ.length, pZ)) > -1 && df(ZZ, rZ)) return {
              changes: {
                insert: fZ + fZ + fZ + fZ,
                from: NZ
              },
              effects: uf.of(NZ + fZ.length),
              range: aZ.k.cursor(NZ + fZ.length)
            };
            if (ZZ.charCategorizer(NZ)(gZ) != aZ.h.Word && Ef(ZZ, NZ, pZ) > -1 && ! function(ZZ, fZ, QZ, aZ) {
                let sZ = (0, GZ.gb)(ZZ).resolveInner(fZ, -1),
                  pZ = aZ.reduce(((ZZ, fZ) => Math.max(ZZ, fZ.length)), 0);
                for (let GZ = 0; GZ < 5; GZ++) {
                  let GZ = ZZ.sliceDoc(sZ.from, Math.min(sZ.to, sZ.from + QZ.length + pZ)),
                    yZ = GZ.indexOf(QZ);
                  if (!yZ || yZ > -1 && aZ.indexOf(GZ.slice(0, yZ)) > -1) {
                    let fZ = sZ.firstChild;
                    for (; fZ && fZ.from == sZ.from && fZ.to - fZ.from > QZ.length + yZ;) {
                      if (ZZ.sliceDoc(fZ.to - QZ.length, fZ.to) == QZ) return !1;
                      fZ = fZ.firstChild
                    }
                    return !0
                  }
                  let rZ = sZ.to == fZ && sZ.parent;
                  if (!rZ) break;
                  sZ = rZ
                }
                return !1
              }(ZZ, NZ, fZ, pZ)) return {
              changes: {
                insert: fZ + fZ,
                from: NZ
              },
              effects: uf.of(NZ + fZ.length),
              range: aZ.k.cursor(NZ + fZ.length)
            }
          }
          return {
            range: yZ = sZ
          }
        }));
      return yZ ? null : ZZ.update(rZ, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function df(ZZ, fZ) {
      let QZ = (0, GZ.gb)(ZZ).resolveInner(fZ + 1);
      return QZ.parent && QZ.from == fZ
    }

    function Ef(ZZ, fZ, QZ) {
      let sZ = ZZ.charCategorizer(fZ);
      if (sZ(ZZ.sliceDoc(fZ - 1, fZ)) != aZ.h.Word) return fZ;
      for (let GZ of QZ) {
        let QZ = fZ - GZ.length;
        if (ZZ.sliceDoc(QZ, fZ) == GZ && sZ(ZZ.sliceDoc(QZ - 1, QZ)) != aZ.h.Word) return QZ
      }
      return -1
    }

    function tf() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [lZ, VZ, JZ.of(ZZ), RZ, Pf, xZ]
    }
    const Hf = [{
        key: "Ctrl-Space",
        run: FZ
      }, {
        mac: "Alt-`",
        run: FZ
      }, {
        mac: "Alt-i",
        run: FZ
      }, {
        key: "Escape",
        run: ZZ => {
          let fZ = ZZ.state.field(VZ, !1);
          return !(!fZ || !fZ.active.some((ZZ => 0 != ZZ.state))) && (ZZ.dispatch({
            effects: hZ.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: OZ(!0)
      }, {
        key: "ArrowUp",
        run: OZ(!1)
      }, {
        key: "PageDown",
        run: OZ(!0, "page")
      }, {
        key: "PageUp",
        run: OZ(!1, "page")
      }, {
        key: "Enter",
        run: ZZ => {
          let fZ = ZZ.state.field(VZ, !1);
          return !(ZZ.state.readOnly || !fZ || !fZ.open || fZ.open.selected < 0 || fZ.open.disabled || Date.now() - fZ.open.timestamp < ZZ.state.facet(JZ).interactionDelay) && DZ(ZZ, fZ.open.options[fZ.open.selected])
        }
      }],
      Pf = aZ.w.highest(sZ.U.computeN([JZ], (ZZ => ZZ.facet(JZ).defaultKeymap ? [Hf] : [])))
  },
  55256: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => NZ,
      h: () => CZ,
      i: () => gZ,
      k: () => IZ
    });
    var aZ = QZ(55100);
    class sZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.origin = ZZ, this.changes = fZ, this.effects = QZ, this.clientID = aZ
      }
    }
    class GZ {
      constructor(ZZ, fZ) {
        this.version = ZZ, this.unconfirmed = fZ
      }
    }
    const pZ = aZ.q.define({
        combine(ZZ) {
          let fZ = (0, aZ.O)(ZZ, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: ZZ => ZZ
          });
          return null == fZ.clientID && (fZ.clientID = ZZ.length && ZZ[0].generatedID || ""), fZ
        }
      }),
      yZ = aZ.e.define(),
      rZ = aZ.G.define({
        create: ZZ => new GZ(ZZ.facet(pZ).startVersion, []),
        update(ZZ, fZ) {
          let QZ = fZ.annotation(yZ);
          if (QZ) return QZ;
          let {
            sharedEffects: aZ,
            clientID: rZ
          } = fZ.startState.facet(pZ), NZ = aZ(fZ);
          return NZ.length || !fZ.changes.empty ? new GZ(ZZ.version, ZZ.unconfirmed.concat(new sZ(fZ, fZ.changes, NZ, rZ))) : ZZ
        }
      });

    function NZ() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [rZ, pZ.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, ZZ))]
    }

    function gZ(ZZ, fZ) {
      let {
        version: QZ,
        unconfirmed: NZ
      } = ZZ.field(rZ), {
        clientID: gZ
      } = ZZ.facet(pZ);
      QZ += fZ.length;
      let IZ = [],
        CZ = null,
        KZ = 0;
      for (let sZ of fZ) {
        let ZZ = KZ < NZ.length ? NZ[KZ] : null;
        ZZ && ZZ.clientID == sZ.clientID ? (CZ && (CZ = CZ.map(ZZ.changes, !0)), IZ = aZ.E.mapEffects(IZ, sZ.changes), KZ++) : (IZ = aZ.E.mapEffects(IZ, sZ.changes), sZ.effects && (IZ = IZ.concat(sZ.effects)), CZ = CZ ? CZ.compose(sZ.changes) : sZ.changes)
      }
      if (KZ && (NZ = NZ.slice(KZ)), NZ.length && (CZ && (NZ = NZ.map((ZZ => {
          let fZ = ZZ.changes.map(CZ);
          return CZ = CZ.map(ZZ.changes, !0), new sZ(ZZ.origin, fZ, aZ.E.mapEffects(ZZ.effects, CZ), gZ)
        }))), IZ.length)) {
        let ZZ = NZ.reduce(((ZZ, fZ) => ZZ.compose(fZ.changes)), aZ.ChangeSet.empty(NZ[0].changes.length));
        IZ = aZ.E.mapEffects(IZ, ZZ)
      }
      return CZ ? ZZ.update({
        changes: CZ,
        effects: IZ,
        annotations: [aZ.K.addToHistory.of(!1), aZ.K.remote.of(!0), yZ.of(new GZ(QZ, NZ))],
        filter: !1
      }) : ZZ.update({
        annotations: [yZ.of(new GZ(QZ, NZ))]
      })
    }

    function IZ(ZZ) {
      return ZZ.field(rZ).unconfirmed
    }

    function CZ(ZZ) {
      return ZZ.field(rZ).version
    }
  },
  55146: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => uf
    });
    var aZ = QZ(55134);
    class sZ {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
        let NZ = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          gZ = arguments.length > 10 ? arguments[10] : void 0;
        this.p = ZZ, this.stack = fZ, this.state = QZ, this.reducePos = aZ, this.pos = sZ, this.score = GZ, this.buffer = pZ, this.bufferBase = yZ, this.curContext = rZ, this.lookAhead = NZ, this.parent = gZ
      }
      toString() {
        return `[${this.stack.filter(((ZZ,fZ)=>fZ%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          aZ = ZZ.parser.context;
        return new sZ(ZZ, [], fZ, QZ, QZ, 0, [], 0, aZ ? new GZ(aZ, aZ.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(ZZ, fZ) {
        this.stack.push(this.state, fZ, this.bufferBase + this.buffer.length), this.state = ZZ
      }
      reduce(ZZ) {
        var fZ;
        let QZ = ZZ >> 19,
          aZ = 65535 & ZZ,
          {
            parser: sZ
          } = this.p,
          GZ = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          pZ = sZ.dynamicPrecedence(aZ);
        if (pZ && (this.score += pZ), 0 == QZ) return this.pushState(sZ.getGoto(this.state, aZ, !0), this.reducePos), aZ < sZ.minRepeatTerm && this.storeNode(aZ, this.reducePos, this.reducePos, GZ ? 8 : 4, !0), void this.reduceContext(aZ, this.reducePos);
        let yZ = this.stack.length - 3 * (QZ - 1) - (262144 & ZZ ? 6 : 0),
          rZ = yZ ? this.stack[yZ - 2] : this.p.PC[0].from,
          NZ = this.reducePos - rZ;
        NZ >= 2e3 && !(null === (fZ = this.p.parser.nodeSet.types[aZ]) || void 0 === fZ ? void 0 : fZ.isAnonymous) && (rZ == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = NZ) : this.p.lastBigReductionSize < NZ && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = rZ, this.p.lastBigReductionSize = NZ));
        let gZ = yZ ? this.stack[yZ - 1] : 0,
          IZ = this.bufferBase + this.buffer.length - gZ;
        if (aZ < sZ.minRepeatTerm || 131072 & ZZ) {
          let ZZ = sZ.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(aZ, rZ, ZZ, IZ + 4, !0)
        }
        if (262144 & ZZ) this.state = this.stack[yZ];
        else {
          let ZZ = this.stack[yZ - 3];
          this.state = sZ.getGoto(ZZ, aZ, !0)
        }
        for (; this.stack.length > yZ;) this.stack.pop();
        this.reduceContext(aZ, rZ)
      }
      storeNode(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == ZZ && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let ZZ = this,
            aZ = this.buffer.length;
          if (0 == aZ && ZZ.parent && (aZ = ZZ.bufferBase - ZZ.parent.bufferBase, ZZ = ZZ.parent), aZ > 0 && 0 == ZZ.buffer[aZ - 4] && ZZ.buffer[aZ - 1] > -1) {
            if (fZ == QZ) return;
            if (ZZ.buffer[aZ - 2] >= fZ) return void(ZZ.buffer[aZ - 2] = QZ)
          }
        }
        if (sZ && this.pos != QZ) {
          let sZ = this.buffer.length;
          if (sZ > 0 && (0 != this.buffer[sZ - 4] || this.buffer[sZ - 1] < 0)) {
            let ZZ = !1;
            for (let fZ = sZ; fZ > 0 && this.buffer[fZ - 2] > QZ; fZ -= 4)
              if (this.buffer[fZ - 1] >= 0) {
                ZZ = !0;
                break
              } if (ZZ)
              for (; sZ > 0 && this.buffer[sZ - 2] > QZ;) this.buffer[sZ] = this.buffer[sZ - 4], this.buffer[sZ + 1] = this.buffer[sZ - 3], this.buffer[sZ + 2] = this.buffer[sZ - 2], this.buffer[sZ + 3] = this.buffer[sZ - 1], sZ -= 4, aZ > 4 && (aZ -= 4)
          }
          this.buffer[sZ] = ZZ, this.buffer[sZ + 1] = fZ, this.buffer[sZ + 2] = QZ, this.buffer[sZ + 3] = aZ
        } else this.buffer.push(ZZ, fZ, QZ, aZ)
      }
      shift(ZZ, fZ, QZ, aZ) {
        if (131072 & ZZ) this.pushState(65535 & ZZ, this.pos);
        else if (0 == (262144 & ZZ)) {
          let sZ = ZZ,
            {
              parser: GZ
            } = this.p;
          this.pos = aZ;
          let pZ = GZ.stateFlag(sZ, 1);
          !pZ && (aZ > QZ || fZ <= GZ.maxNode) && (this.reducePos = aZ), this.pushState(sZ, pZ ? QZ : Math.min(QZ, this.reducePos)), this.shiftContext(fZ, QZ), fZ <= GZ.maxNode && this.buffer.push(fZ, QZ, aZ, 4)
        } else this.pos = aZ, this.shiftContext(fZ, QZ), fZ <= this.p.parser.maxNode && this.buffer.push(fZ, QZ, aZ, 4)
      }
      apply(ZZ, fZ, QZ, aZ) {
        65536 & ZZ ? this.reduce(ZZ) : this.shift(ZZ, fZ, QZ, aZ)
      }
      useNode(ZZ, fZ) {
        let QZ = this.p.reused.length - 1;
        (QZ < 0 || this.p.reused[QZ] != ZZ) && (this.p.reused.push(ZZ), QZ++);
        let aZ = this.pos;
        this.reducePos = this.pos = aZ + ZZ.length, this.pushState(fZ, aZ), this.buffer.push(QZ, aZ, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, ZZ, this, this.p.stream.reset(this.pos - ZZ.length)))
      }
      split() {
        let ZZ = this,
          fZ = ZZ.buffer.length;
        for (; fZ > 0 && ZZ.buffer[fZ - 2] > ZZ.reducePos;) fZ -= 4;
        let QZ = ZZ.buffer.slice(fZ),
          aZ = ZZ.bufferBase + fZ;
        for (; ZZ && aZ == ZZ.bufferBase;) ZZ = ZZ.parent;
        return new sZ(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, QZ, aZ, this.curContext, this.lookAhead, ZZ)
      }
      recoverByDelete(ZZ, fZ) {
        let QZ = ZZ <= this.p.parser.maxNode;
        QZ && this.storeNode(ZZ, this.pos, fZ, 4), this.storeNode(0, this.pos, fZ, QZ ? 8 : 4), this.pos = this.reducePos = fZ, this.score -= 190
      }
      canShift(ZZ) {
        for (let fZ = new pZ(this);;) {
          let QZ = this.p.parser.stateSlot(fZ.state, 4) || this.p.parser.hasAction(fZ.state, ZZ);
          if (0 == QZ) return !1;
          if (0 == (65536 & QZ)) return !0;
          fZ.reduce(QZ)
        }
      }
      recoverByInsert(ZZ) {
        if (this.stack.length >= 300) return [];
        let fZ = this.p.parser.nextStates(this.state);
        if (fZ.length > 8 || this.stack.length >= 120) {
          let QZ = [];
          for (let aZ, sZ = 0; sZ < fZ.length; sZ += 2)(aZ = fZ[sZ + 1]) != this.state && this.p.parser.hasAction(aZ, ZZ) && QZ.push(fZ[sZ], aZ);
          if (this.stack.length < 120)
            for (let ZZ = 0; QZ.length < 8 && ZZ < fZ.length; ZZ += 2) {
              let aZ = fZ[ZZ + 1];
              QZ.some(((ZZ, fZ) => 1 & fZ && ZZ == aZ)) || QZ.push(fZ[ZZ], aZ)
            }
          fZ = QZ
        }
        let QZ = [];
        for (let aZ = 0; aZ < fZ.length && QZ.length < 4; aZ += 2) {
          let ZZ = fZ[aZ + 1];
          if (ZZ == this.state) continue;
          let sZ = this.split();
          sZ.pushState(ZZ, this.pos), sZ.storeNode(0, sZ.pos, sZ.pos, 4, !0), sZ.shiftContext(fZ[aZ], this.pos), sZ.reducePos = this.pos, sZ.score -= 200, QZ.push(sZ)
        }
        return QZ
      }
      forceReduce() {
        let {
          parser: ZZ
        } = this.p, fZ = ZZ.stateSlot(this.state, 5);
        if (0 == (65536 & fZ)) return !1;
        if (!ZZ.validAction(this.state, fZ)) {
          let QZ = fZ >> 19,
            aZ = 65535 & fZ,
            sZ = this.stack.length - 3 * QZ;
          if (sZ < 0 || ZZ.getGoto(this.stack[sZ], aZ, !1) < 0) {
            let ZZ = this.findForcedReduction();
            if (null == ZZ) return !1;
            fZ = ZZ
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(fZ), !0
      }
      findForcedReduction() {
        let {
          parser: ZZ
        } = this.p, fZ = [], QZ = (aZ, sZ) => {
          if (!fZ.includes(aZ)) return fZ.push(aZ), ZZ.allActions(aZ, (fZ => {
            if (393216 & fZ);
            else if (65536 & fZ) {
              let QZ = (fZ >> 19) - sZ;
              if (QZ > 1) {
                let aZ = 65535 & fZ,
                  sZ = this.stack.length - 3 * QZ;
                if (sZ >= 0 && ZZ.getGoto(this.stack[sZ], aZ, !1) >= 0) return QZ << 19 | 65536 | aZ
              }
            } else {
              let ZZ = QZ(fZ, sZ + 1);
              if (null != ZZ) return ZZ
            }
          }))
        };
        return QZ(this.state, 0)
      }
      forceAll() {
        for (; !this.p.parser.stateFlag(this.state, 2);)
          if (!this.forceReduce()) {
            this.storeNode(0, this.pos, this.pos, 4, !0);
            break
          } return this
      }
      get deadEnd() {
        if (3 != this.stack.length) return !1;
        let {
          parser: ZZ
        } = this.p;
        return 65535 == ZZ.data[ZZ.stateSlot(this.state, 1)] && !ZZ.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(ZZ) {
        if (this.state != ZZ.state || this.stack.length != ZZ.stack.length) return !1;
        for (let fZ = 0; fZ < this.stack.length; fZ += 3)
          if (this.stack[fZ] != ZZ.stack[fZ]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(ZZ) {
        return this.p.parser.dialect.flags[ZZ]
      }
      shiftContext(ZZ, fZ) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, ZZ, this, this.p.stream.reset(fZ)))
      }
      reduceContext(ZZ, fZ) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, ZZ, this, this.p.stream.reset(fZ)))
      }
      emitContext() {
        let ZZ = this.buffer.length - 1;
        (ZZ < 0 || -3 != this.buffer[ZZ]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let ZZ = this.buffer.length - 1;
        (ZZ < 0 || -4 != this.buffer[ZZ]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(ZZ) {
        if (ZZ != this.curContext.context) {
          let fZ = new GZ(this.curContext.tracker, ZZ);
          fZ.hash != this.curContext.hash && this.emitContext(), this.curContext = fZ
        }
      }
      setLookAhead(ZZ) {
        return !(ZZ <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = ZZ, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class GZ {
      constructor(ZZ, fZ) {
        this.tracker = ZZ, this.context = fZ, this.hash = ZZ.strict ? ZZ.hash(fZ) : 0
      }
    }
    class pZ {
      constructor(ZZ) {
        this.start = ZZ, this.state = ZZ.state, this.stack = ZZ.stack, this.base = this.stack.length
      }
      reduce(ZZ) {
        let fZ = 65535 & ZZ,
          QZ = ZZ >> 19;
        0 == QZ ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (QZ - 1);
        let aZ = this.start.p.parser.getGoto(this.stack[this.base - 3], fZ, !0);
        this.state = aZ
      }
    }
    class yZ {
      constructor(ZZ, fZ, QZ) {
        this.stack = ZZ, this.pos = fZ, this.index = QZ, this.buffer = ZZ.buffer, 0 == this.index && this.maybeNext()
      }
      static create(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ.bufferBase + ZZ.buffer.length;
        return new yZ(ZZ, fZ, fZ - ZZ.bufferBase)
      }
      maybeNext() {
        let ZZ = this.stack.parent;
        null != ZZ && (this.index = this.stack.bufferBase - ZZ.bufferBase, this.stack = ZZ, this.buffer = ZZ.buffer)
      }
      get id() {
        return this.buffer[this.index - 4]
      }
      get start() {
        return this.buffer[this.index - 3]
      }
      get end() {
        return this.buffer[this.index - 2]
      }
      get size() {
        return this.buffer[this.index - 1]
      }
      next() {
        this.index -= 4, this.pos -= 4, 0 == this.index && this.maybeNext()
      }
      fork() {
        return new yZ(this.stack, this.pos, this.index)
      }
    }

    function rZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof ZZ) return ZZ;
      let QZ = null;
      for (let aZ = 0, sZ = 0; aZ < ZZ.length;) {
        let GZ = 0;
        for (;;) {
          let fZ = ZZ.charCodeAt(aZ++),
            QZ = !1;
          if (126 == fZ) {
            GZ = 65535;
            break
          }
          fZ >= 92 && fZ--, fZ >= 34 && fZ--;
          let sZ = fZ - 32;
          if (sZ >= 46 && (sZ -= 46, QZ = !0), GZ += sZ, QZ) break;
          GZ *= 46
        }
        QZ ? QZ[sZ++] = GZ : QZ = new fZ(GZ)
      }
      return QZ
    }
    class NZ {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const gZ = new NZ;
    class IZ {
      constructor(ZZ, fZ) {
        this.input = ZZ, this.PC = fZ, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = gZ, this.rangeIndex = 0, this.pos = this.chunkPos = fZ[0].from, this.range = fZ[0], this.end = fZ[fZ.length - 1].to, this.readNext()
      }
      resolveOffset(ZZ, fZ) {
        let QZ = this.range,
          aZ = this.rangeIndex,
          sZ = this.pos + ZZ;
        for (; sZ < QZ.from;) {
          if (!aZ) return null;
          let ZZ = this.PC[--aZ];
          sZ -= QZ.from - ZZ.to, QZ = ZZ
        }
        for (; fZ < 0 ? sZ > QZ.to : sZ >= QZ.to;) {
          if (aZ == this.PC.length - 1) return null;
          let ZZ = this.PC[++aZ];
          sZ += ZZ.from - QZ.to, QZ = ZZ
        }
        return sZ
      }
      clipPos(ZZ) {
        if (ZZ >= this.range.from && ZZ < this.range.to) return ZZ;
        for (let fZ of this.PC)
          if (fZ.to > ZZ) return Math.max(ZZ, fZ.from);
        return this.end
      }
      peek(ZZ) {
        let fZ, QZ, aZ = this.chunkOff + ZZ;
        if (aZ >= 0 && aZ < this.chunk.length) fZ = this.pos + ZZ, QZ = this.chunk.charCodeAt(aZ);
        else {
          let aZ = this.resolveOffset(ZZ, 1);
          if (null == aZ) return -1;
          if (fZ = aZ, fZ >= this.chunk2Pos && fZ < this.chunk2Pos + this.chunk2.length) QZ = this.chunk2.charCodeAt(fZ - this.chunk2Pos);
          else {
            let ZZ = this.rangeIndex,
              aZ = this.range;
            for (; aZ.to <= fZ;) aZ = this.PC[++ZZ];
            this.chunk2 = this.input.chunk(this.chunk2Pos = fZ), fZ + this.chunk2.length > aZ.to && (this.chunk2 = this.chunk2.slice(0, aZ.to - fZ)), QZ = this.chunk2.charCodeAt(0)
          }
        }
        return fZ >= this.token.lookAhead && (this.token.lookAhead = fZ + 1), QZ
      }
      acceptToken(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          QZ = fZ ? this.resolveOffset(fZ, -1) : this.pos;
        if (null == QZ || QZ < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = ZZ, this.token.end = QZ
      }
      acceptTokenTo(ZZ, fZ) {
        this.token.value = ZZ, this.token.end = fZ
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: ZZ,
            chunkPos: fZ
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = ZZ, this.chunk2Pos = fZ, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let ZZ = this.input.chunk(this.pos),
            fZ = this.pos + ZZ.length;
          this.chunk = fZ > this.range.to ? ZZ.slice(0, this.range.to - this.pos) : ZZ, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += ZZ; this.pos + ZZ >= this.range.to;) {
          if (this.rangeIndex == this.PC.length - 1) return this.setDone();
          ZZ -= this.range.to - this.pos, this.range = this.PC[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += ZZ, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.PC[this.rangeIndex = this.PC.length - 1], this.chunk = "", this.next = -1
      }
      reset(ZZ, fZ) {
        if (fZ ? (this.token = fZ, fZ.start = ZZ, fZ.lookAhead = ZZ + 1, fZ.value = fZ.extended = -1) : this.token = gZ, this.pos != ZZ) {
          if (this.pos = ZZ, ZZ == this.end) return this.setDone(), this;
          for (; ZZ < this.range.from;) this.range = this.PC[--this.rangeIndex];
          for (; ZZ >= this.range.to;) this.range = this.PC[++this.rangeIndex];
          ZZ >= this.chunkPos && ZZ < this.chunkPos + this.chunk.length ? this.chunkOff = ZZ - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(ZZ, fZ) {
        if (ZZ >= this.chunkPos && fZ <= this.chunkPos + this.chunk.length) return this.chunk.slice(ZZ - this.chunkPos, fZ - this.chunkPos);
        if (ZZ >= this.chunk2Pos && fZ <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(ZZ - this.chunk2Pos, fZ - this.chunk2Pos);
        if (ZZ >= this.range.from && fZ <= this.range.to) return this.input.read(ZZ, fZ);
        let QZ = "";
        for (let aZ of this.PC) {
          if (aZ.from >= fZ) break;
          aZ.to > ZZ && (QZ += this.input.read(Math.max(aZ.from, ZZ), Math.min(aZ.to, fZ)))
        }
        return QZ
      }
    }
    class CZ {
      constructor(ZZ, fZ) {
        this.data = ZZ, this.id = fZ
      }
      token(ZZ, fZ) {
        let {
          parser: QZ
        } = fZ.p;
        uZ(this.data, ZZ, fZ, this.id, QZ.data, QZ.tokenPrecTable)
      }
    }
    CZ.prototype.contextual = CZ.prototype.fallback = CZ.prototype.extend = !1;
    class KZ {
      constructor(ZZ, fZ, QZ) {
        this.precTable = fZ, this.elseToken = QZ, this.data = "string" == typeof ZZ ? rZ(ZZ) : ZZ
      }
      token(ZZ, fZ) {
        let QZ = ZZ.pos,
          aZ = 0;
        for (;;) {
          let QZ = ZZ.next < 0,
            sZ = ZZ.resolveOffset(1, 1);
          if (uZ(this.data, ZZ, fZ, 0, this.data, this.precTable), ZZ.token.value > -1) break;
          if (null == this.elseToken) return;
          if (QZ || aZ++, null == sZ) break;
          ZZ.reset(sZ, ZZ.token)
        }
        aZ && (ZZ.reset(QZ, ZZ.token), ZZ.acceptToken(this.elseToken, aZ))
      }
    }
    KZ.prototype.contextual = CZ.prototype.fallback = CZ.prototype.extend = !1;
    class vZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = ZZ, this.contextual = !!fZ.contextual, this.fallback = !!fZ.fallback, this.extend = !!fZ.extend
      }
    }

    function uZ(ZZ, fZ, QZ, aZ, sZ, GZ) {
      let pZ = 0,
        yZ = 1 << aZ,
        {
          dialect: rZ
        } = QZ.p.parser;
      ZZ: for (; 0 != (yZ & ZZ[pZ]);) {
        let QZ = ZZ[pZ + 1];
        for (let IZ = pZ + 3; IZ < QZ; IZ += 2)
          if ((ZZ[IZ + 1] & yZ) > 0) {
            let QZ = ZZ[IZ];
            if (rZ.allows(QZ) && (-1 == fZ.token.value || fZ.token.value == QZ || zZ(QZ, fZ.token.value, sZ, GZ))) {
              fZ.acceptToken(QZ);
              break
            }
          } let aZ = fZ.next,
          NZ = 0,
          gZ = ZZ[pZ + 2];
        if (!(fZ.next < 0 && gZ > NZ && 65535 == ZZ[QZ + 3 * gZ - 3])) {
          for (; NZ < gZ;) {
            let sZ = NZ + gZ >> 1,
              GZ = QZ + sZ + (sZ << 1),
              yZ = ZZ[GZ],
              rZ = ZZ[GZ + 1] || 65536;
            if (aZ < yZ) gZ = sZ;
            else {
              if (!(aZ >= rZ)) {
                pZ = ZZ[GZ + 2], fZ.advance();
                continue ZZ
              }
              NZ = sZ + 1
            }
          }
          break
        }
        pZ = ZZ[QZ + 3 * gZ - 1]
      }
    }

    function qZ(ZZ, fZ, QZ) {
      for (let aZ, sZ = fZ; 65535 != (aZ = ZZ[sZ]); sZ++)
        if (aZ == QZ) return sZ - fZ;
      return -1
    }

    function zZ(ZZ, fZ, QZ, aZ) {
      let sZ = qZ(QZ, aZ, fZ);
      return sZ < 0 || qZ(QZ, aZ, ZZ) < sZ
    }
    const hZ = "undefined" != typeof process && {
      NODE_ENV: "production",
      PUBLIC_URL: "",
      WDS_SOCKET_HOST: void 0,
      WDS_SOCKET_PATH: void 0,
      WDS_SOCKET_PORT: void 0,
      FAST_REFRESH: !0,
      REACT_APP_DEV_URLS: "false"
    } && /\bparse\b/.test({
      NODE_ENV: "production",
      PUBLIC_URL: "",
      WDS_SOCKET_HOST: void 0,
      WDS_SOCKET_PATH: void 0,
      WDS_SOCKET_PORT: void 0,
      FAST_REFRESH: !0,
      REACT_APP_DEV_URLS: "false"
    }.LOG);
    let oZ = null;

    function nZ(ZZ, fZ, QZ) {
      let sZ = ZZ.cursor(aZ.d.IncludeAnonymous);
      for (sZ.moveTo(fZ);;)
        if (!(QZ < 0 ? sZ.childBefore(fZ) : sZ.childAfter(fZ)))
          for (;;) {
            if ((QZ < 0 ? sZ.to < fZ : sZ.from > fZ) && !sZ.type.isError) return QZ < 0 ? Math.max(0, Math.min(sZ.to - 1, fZ - 25)) : Math.min(ZZ.length, Math.max(sZ.from + 1, fZ + 25));
            if (QZ < 0 ? sZ.prevSibling() : sZ.nextSibling()) break;
            if (!sZ.parent()) return QZ < 0 ? 0 : ZZ.length
          }
    }
    class JZ {
      constructor(ZZ, fZ) {
        this.fragments = ZZ, this.nodeSet = fZ, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let ZZ = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (ZZ) {
          for (this.safeFrom = ZZ.openStart ? nZ(ZZ.tree, ZZ.from + ZZ.offset, 1) - ZZ.offset : ZZ.from, this.safeTo = ZZ.openEnd ? nZ(ZZ.tree, ZZ.to + ZZ.offset, -1) - ZZ.offset : ZZ.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(ZZ.tree), this.start.push(-ZZ.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(ZZ) {
        if (ZZ < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= ZZ;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let fZ = this.trees.length - 1;
          if (fZ < 0) return this.nextFragment(), null;
          let QZ = this.trees[fZ],
            sZ = this.index[fZ];
          if (sZ == QZ.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let GZ = QZ.children[sZ],
            pZ = this.start[fZ] + QZ.positions[sZ];
          if (pZ > ZZ) return this.nextStart = pZ, null;
          if (GZ instanceof aZ.s) {
            if (pZ == ZZ) {
              if (pZ < this.safeFrom) return null;
              let ZZ = pZ + GZ.length;
              if (ZZ <= this.safeTo) {
                let fZ = GZ.prop(aZ.e.lookAhead);
                if (!fZ || ZZ + fZ < this.fragment.to) return GZ
              }
            }
            this.index[fZ]++, pZ + GZ.length >= Math.max(this.safeFrom, ZZ) && (this.trees.push(GZ), this.start.push(pZ), this.index.push(0))
          } else this.index[fZ]++, this.nextStart = pZ + GZ.length
        }
      }
    }
    class cZ {
      constructor(ZZ, fZ) {
        this.stream = fZ, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = ZZ.tokenizers.map((ZZ => new NZ))
      }
      getActions(ZZ) {
        let fZ = 0,
          QZ = null,
          {
            parser: aZ
          } = ZZ.p,
          {
            tokenizers: sZ
          } = aZ,
          GZ = aZ.stateSlot(ZZ.state, 3),
          pZ = ZZ.curContext ? ZZ.curContext.hash : 0,
          yZ = 0;
        for (let rZ = 0; rZ < sZ.length; rZ++) {
          if (0 == (1 << rZ & GZ)) continue;
          let aZ = sZ[rZ],
            NZ = this.tokens[rZ];
          if ((!QZ || aZ.fallback) && ((aZ.contextual || NZ.start != ZZ.pos || NZ.mask != GZ || NZ.context != pZ) && (this.updateCachedToken(NZ, aZ, ZZ), NZ.mask = GZ, NZ.context = pZ), NZ.lookAhead > NZ.end + 25 && (yZ = Math.max(NZ.lookAhead, yZ)), 0 != NZ.value)) {
            let sZ = fZ;
            if (NZ.extended > -1 && (fZ = this.addActions(ZZ, NZ.extended, NZ.end, fZ)), fZ = this.addActions(ZZ, NZ.value, NZ.end, fZ), !aZ.extend && (QZ = NZ, fZ > sZ)) break
          }
        }
        for (; this.actions.length > fZ;) this.actions.pop();
        return yZ && ZZ.setLookAhead(yZ), QZ || ZZ.pos != this.stream.end || (QZ = new NZ, QZ.value = ZZ.p.parser.eofTerm, QZ.start = QZ.end = ZZ.pos, fZ = this.addActions(ZZ, QZ.value, QZ.end, fZ)), this.mainToken = QZ, this.actions
      }
      getMainToken(ZZ) {
        if (this.mainToken) return this.mainToken;
        let fZ = new NZ,
          {
            pos: QZ,
            p: aZ
          } = ZZ;
        return fZ.start = QZ, fZ.end = Math.min(QZ + 1, aZ.stream.end), fZ.value = QZ == aZ.stream.end ? aZ.parser.eofTerm : 0, fZ
      }
      updateCachedToken(ZZ, fZ, QZ) {
        let aZ = this.stream.clipPos(QZ.pos);
        if (fZ.token(this.stream.reset(aZ, ZZ), QZ), ZZ.value > -1) {
          let {
            parser: fZ
          } = QZ.p;
          for (let aZ = 0; aZ < fZ.specialized.length; aZ++)
            if (fZ.specialized[aZ] == ZZ.value) {
              let sZ = fZ.specializers[aZ](this.stream.read(ZZ.start, ZZ.end), QZ);
              if (sZ >= 0 && QZ.p.parser.dialect.allows(sZ >> 1)) {
                0 == (1 & sZ) ? ZZ.value = sZ >> 1 : ZZ.extended = sZ >> 1;
                break
              }
            }
        } else ZZ.value = 0, ZZ.end = this.stream.clipPos(aZ + 1)
      }
      putAction(ZZ, fZ, QZ, aZ) {
        for (let sZ = 0; sZ < aZ; sZ += 3)
          if (this.actions[sZ] == ZZ) return aZ;
        return this.actions[aZ++] = ZZ, this.actions[aZ++] = fZ, this.actions[aZ++] = QZ, aZ
      }
      addActions(ZZ, fZ, QZ, aZ) {
        let {
          state: sZ
        } = ZZ, {
          parser: GZ
        } = ZZ.p, {
          data: pZ
        } = GZ;
        for (let yZ = 0; yZ < 2; yZ++)
          for (let ZZ = GZ.stateSlot(sZ, yZ ? 2 : 1);; ZZ += 3) {
            if (65535 == pZ[ZZ]) {
              if (1 != pZ[ZZ + 1]) {
                0 == aZ && 2 == pZ[ZZ + 1] && (aZ = this.putAction(eZ(pZ, ZZ + 2), fZ, QZ, aZ));
                break
              }
              ZZ = eZ(pZ, ZZ + 2)
            }
            pZ[ZZ] == fZ && (aZ = this.putAction(eZ(pZ, ZZ + 1), fZ, QZ, aZ))
          }
        return aZ
      }
    }
    class bZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.parser = ZZ, this.input = fZ, this.PC = aZ, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new IZ(fZ, aZ), this.tokens = new cZ(ZZ, this.stream), this.topTerm = ZZ.top[1];
        let {
          from: GZ
        } = aZ[0];
        this.stacks = [sZ.start(this, ZZ.top[0], GZ)], this.fragments = QZ.length && this.stream.end - GZ > 4 * ZZ.bufferLength ? new JZ(QZ, ZZ.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let ZZ, fZ, QZ = this.stacks,
          aZ = this.minStackPos,
          sZ = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == QZ.length) {
          let [ZZ] = QZ;
          for (; ZZ.forceReduce() && ZZ.stack.length && ZZ.stack[ZZ.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let GZ = 0; GZ < QZ.length; GZ++) {
          let pZ = QZ[GZ];
          for (;;) {
            if (this.tokens.mainToken = null, pZ.pos > aZ) sZ.push(pZ);
            else {
              if (this.advanceStack(pZ, sZ, QZ)) continue;
              {
                ZZ || (ZZ = [], fZ = []), ZZ.push(pZ);
                let QZ = this.tokens.getMainToken(pZ);
                fZ.push(QZ.value, QZ.end)
              }
            }
            break
          }
        }
        if (!sZ.length) {
          let fZ = ZZ && function(ZZ) {
            let fZ = null;
            for (let QZ of ZZ) {
              let ZZ = QZ.p.stoppedAt;
              (QZ.pos == QZ.p.stream.end || null != ZZ && QZ.pos > ZZ) && QZ.p.parser.stateFlag(QZ.state, 2) && (!fZ || fZ.score < QZ.score) && (fZ = QZ)
            }
            return fZ
          }(ZZ);
          if (fZ) return hZ && console.log("Finish with " + this.stackID(fZ)), this.stackToTree(fZ);
          if (this.parser.strict) throw hZ && ZZ && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + aZ);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && ZZ) {
          let QZ = null != this.stoppedAt && ZZ[0].pos > this.stoppedAt ? ZZ[0] : this.runRecovery(ZZ, fZ, sZ);
          if (QZ) return hZ && console.log("Force-finish " + this.stackID(QZ)), this.stackToTree(QZ.forceAll())
        }
        if (this.recovering) {
          let ZZ = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (sZ.length > ZZ)
            for (sZ.sort(((ZZ, fZ) => fZ.score - ZZ.score)); sZ.length > ZZ;) sZ.pop();
          sZ.some((ZZ => ZZ.reducePos > aZ)) && this.recovering--
        } else if (sZ.length > 1) {
          ZZ: for (let ZZ = 0; ZZ < sZ.length - 1; ZZ++) {
            let fZ = sZ[ZZ];
            for (let QZ = ZZ + 1; QZ < sZ.length; QZ++) {
              let aZ = sZ[QZ];
              if (fZ.sameState(aZ) || fZ.buffer.length > 500 && aZ.buffer.length > 500) {
                if (!((fZ.score - aZ.score || fZ.buffer.length - aZ.buffer.length) > 0)) {
                  sZ.splice(ZZ--, 1);
                  continue ZZ
                }
                sZ.splice(QZ--, 1)
              }
            }
          }
          sZ.length > 12 && (sZ.sort(((ZZ, fZ) => fZ.score - ZZ.score)), sZ.splice(12, sZ.length - 12))
        }
        this.minStackPos = sZ[0].pos;
        for (let GZ = 1; GZ < sZ.length; GZ++) sZ[GZ].pos < this.minStackPos && (this.minStackPos = sZ[GZ].pos);
        return null
      }
      stopAt(ZZ) {
        if (null != this.stoppedAt && this.stoppedAt < ZZ) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = ZZ
      }
      advanceStack(ZZ, fZ, QZ) {
        let sZ = ZZ.pos,
          {
            parser: GZ
          } = this,
          pZ = hZ ? this.stackID(ZZ) + " -> " : "";
        if (null != this.stoppedAt && sZ > this.stoppedAt) return ZZ.forceReduce() ? ZZ : null;
        if (this.fragments) {
          let fZ = ZZ.curContext && ZZ.curContext.tracker.strict,
            QZ = fZ ? ZZ.curContext.hash : 0;
          for (let yZ = this.fragments.nodeAt(sZ); yZ;) {
            let sZ = this.parser.nodeSet.types[yZ.type.id] == yZ.type ? GZ.getGoto(ZZ.state, yZ.type.id) : -1;
            if (sZ > -1 && yZ.length && (!fZ || (yZ.prop(aZ.e.contextHash) || 0) == QZ)) return ZZ.useNode(yZ, sZ), hZ && console.log(pZ + this.stackID(ZZ) + ` (via reuse of ${GZ.getName(yZ.type.id)})`), !0;
            if (!(yZ instanceof aZ.s) || 0 == yZ.children.length || yZ.positions[0] > 0) break;
            let rZ = yZ.children[0];
            if (!(rZ instanceof aZ.s && 0 == yZ.positions[0])) break;
            yZ = rZ
          }
        }
        let yZ = GZ.stateSlot(ZZ.state, 4);
        if (yZ > 0) return ZZ.reduce(yZ), hZ && console.log(pZ + this.stackID(ZZ) + ` (via always-reduce ${GZ.getName(65535&yZ)})`), !0;
        if (ZZ.stack.length >= 8400)
          for (; ZZ.stack.length > 6e3 && ZZ.forceReduce(););
        let rZ = this.tokens.getActions(ZZ);
        for (let aZ = 0; aZ < rZ.length;) {
          let yZ = rZ[aZ++],
            NZ = rZ[aZ++],
            gZ = rZ[aZ++],
            IZ = aZ == rZ.length || !QZ,
            CZ = IZ ? ZZ : ZZ.split(),
            KZ = this.tokens.mainToken;
          if (CZ.apply(yZ, NZ, KZ ? KZ.start : CZ.pos, gZ), hZ && console.log(pZ + this.stackID(CZ) + ` (via ${0==(65536&yZ)?"shift":`reduce of ${GZ.getName(65535&yZ)}`} for ${GZ.getName(NZ)} @ ${sZ}${CZ==ZZ?"":", split"})`), IZ) return !0;
          CZ.pos > sZ ? fZ.push(CZ) : QZ.push(CZ)
        }
        return !1
      }
      advanceFully(ZZ, fZ) {
        let QZ = ZZ.pos;
        for (;;) {
          if (!this.advanceStack(ZZ, null, null)) return !1;
          if (ZZ.pos > QZ) return AZ(ZZ, fZ), !0
        }
      }
      runRecovery(ZZ, fZ, QZ) {
        let aZ = null,
          sZ = !1;
        for (let GZ = 0; GZ < ZZ.length; GZ++) {
          let pZ = ZZ[GZ],
            yZ = fZ[GZ << 1],
            rZ = fZ[1 + (GZ << 1)],
            NZ = hZ ? this.stackID(pZ) + " -> " : "";
          if (pZ.deadEnd) {
            if (sZ) continue;
            if (sZ = !0, pZ.restart(), hZ && console.log(NZ + this.stackID(pZ) + " (restarted)"), this.advanceFully(pZ, QZ)) continue
          }
          let gZ = pZ.split(),
            IZ = NZ;
          for (let ZZ = 0; ZZ < 10 && gZ.forceReduce(); ZZ++) {
            if (hZ && console.log(IZ + this.stackID(gZ) + " (via force-reduce)"), this.advanceFully(gZ, QZ)) break;
            hZ && (IZ = this.stackID(gZ) + " -> ")
          }
          for (let ZZ of pZ.recoverByInsert(yZ)) hZ && console.log(NZ + this.stackID(ZZ) + " (via recover-insert)"), this.advanceFully(ZZ, QZ);
          this.stream.end > pZ.pos ? (rZ == pZ.pos && (rZ++, yZ = 0), pZ.recoverByDelete(yZ, rZ), hZ && console.log(NZ + this.stackID(pZ) + ` (via recover-delete ${this.parser.getName(yZ)})`), AZ(pZ, QZ)) : (!aZ || aZ.score < gZ.score) && (aZ = gZ)
        }
        return aZ
      }
      stackToTree(ZZ) {
        return ZZ.close(), aZ.s.build({
          buffer: yZ.create(ZZ),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.PC[0].from,
          length: ZZ.pos - this.PC[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(ZZ) {
        let fZ = (oZ || (oZ = new WeakMap)).get(ZZ);
        return fZ || oZ.set(ZZ, fZ = String.fromCodePoint(this.nextStackID++)), fZ + ZZ
      }
    }

    function AZ(ZZ, fZ) {
      for (let QZ = 0; QZ < fZ.length; QZ++) {
        let aZ = fZ[QZ];
        if (aZ.pos == ZZ.pos && aZ.sameState(ZZ)) return void(fZ[QZ].score < ZZ.score && (fZ[QZ] = ZZ))
      }
      fZ.push(ZZ)
    }
    class WZ {
      constructor(ZZ, fZ, QZ) {
        this.source = ZZ, this.flags = fZ, this.disabled = QZ
      }
      allows(ZZ) {
        return !this.disabled || 0 == this.disabled[ZZ]
      }
    }
    const SZ = ZZ => ZZ;
    class LZ extends aZ.n {
      constructor(ZZ) {
        if (super(), this.wrappers = [], 14 != ZZ.version) throw new RangeError(`Parser version (${ZZ.version}) doesn't match runtime version (14)`);
        let fZ = ZZ.nodeNames.split(" ");
        this.minRepeatTerm = fZ.length;
        for (let aZ = 0; aZ < ZZ.repeatNodeCount; aZ++) fZ.push("");
        let QZ = Object.keys(ZZ.topRules).map((fZ => ZZ.topRules[fZ][1])),
          sZ = [];
        for (let aZ = 0; aZ < fZ.length; aZ++) sZ.push([]);

        function GZ(ZZ, fZ, QZ) {
          sZ[ZZ].push([fZ, fZ.deserialize(String(QZ))])
        }
        if (ZZ.nodeProps)
          for (let yZ of ZZ.nodeProps) {
            let ZZ = yZ[0];
            "string" == typeof ZZ && (ZZ = aZ.e[ZZ]);
            for (let fZ = 1; fZ < yZ.length;) {
              let QZ = yZ[fZ++];
              if (QZ >= 0) GZ(QZ, ZZ, yZ[fZ++]);
              else {
                let aZ = yZ[fZ + -QZ];
                for (let sZ = -QZ; sZ > 0; sZ--) GZ(yZ[fZ++], ZZ, aZ);
                fZ++
              }
            }
          }
        this.nodeSet = new aZ.g(fZ.map(((fZ, GZ) => aZ.j.define({
          name: GZ >= this.minRepeatTerm ? void 0 : fZ,
          id: GZ,
          props: sZ[GZ],
          top: QZ.indexOf(GZ) > -1,
          error: 0 == GZ,
          skipped: ZZ.skippedNodes && ZZ.skippedNodes.indexOf(GZ) > -1
        })))), ZZ.propSources && (this.nodeSet = this.nodeSet.extend(...ZZ.propSources)), this.strict = !1, this.bufferLength = aZ.c;
        let pZ = rZ(ZZ.tokenData);
        this.context = ZZ.context, this.specializerSpecs = ZZ.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let aZ = 0; aZ < this.specializerSpecs.length; aZ++) this.specialized[aZ] = this.specializerSpecs[aZ].term;
        this.specializers = this.specializerSpecs.map(MZ), this.states = rZ(ZZ.states, Uint32Array), this.data = rZ(ZZ.stateData), this.goto = rZ(ZZ.goto), this.maxTerm = ZZ.maxTerm, this.tokenizers = ZZ.tokenizers.map((ZZ => "number" == typeof ZZ ? new CZ(pZ, ZZ) : ZZ)), this.topRules = ZZ.topRules, this.dialects = ZZ.dialects || {}, this.dynamicPrecedences = ZZ.dynamicPrecedences || null, this.tokenPrecTable = ZZ.tokenPrec, this.termNames = ZZ.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(ZZ, fZ, QZ) {
        let aZ = new bZ(this, ZZ, fZ, QZ);
        for (let sZ of this.wrappers) aZ = sZ(aZ, ZZ, fZ, QZ);
        return aZ
      }
      getGoto(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          aZ = this.goto;
        if (fZ >= aZ[0]) return -1;
        for (let sZ = aZ[fZ + 1];;) {
          let fZ = aZ[sZ++],
            GZ = 1 & fZ,
            pZ = aZ[sZ++];
          if (GZ && QZ) return pZ;
          for (let QZ = sZ + (fZ >> 1); sZ < QZ; sZ++)
            if (aZ[sZ] == ZZ) return pZ;
          if (GZ) return -1
        }
      }
      hasAction(ZZ, fZ) {
        let QZ = this.data;
        for (let aZ = 0; aZ < 2; aZ++)
          for (let sZ, GZ = this.stateSlot(ZZ, aZ ? 2 : 1);; GZ += 3) {
            if (65535 == (sZ = QZ[GZ])) {
              if (1 != QZ[GZ + 1]) {
                if (2 == QZ[GZ + 1]) return eZ(QZ, GZ + 2);
                break
              }
              sZ = QZ[GZ = eZ(QZ, GZ + 2)]
            }
            if (sZ == fZ || 0 == sZ) return eZ(QZ, GZ + 1)
          }
        return 0
      }
      stateSlot(ZZ, fZ) {
        return this.states[6 * ZZ + fZ]
      }
      stateFlag(ZZ, fZ) {
        return (this.stateSlot(ZZ, 0) & fZ) > 0
      }
      validAction(ZZ, fZ) {
        return !!this.allActions(ZZ, (ZZ => ZZ == fZ || null))
      }
      allActions(ZZ, fZ) {
        let QZ = this.stateSlot(ZZ, 4),
          aZ = QZ ? fZ(QZ) : void 0;
        for (let sZ = this.stateSlot(ZZ, 1); null == aZ; sZ += 3) {
          if (65535 == this.data[sZ]) {
            if (1 != this.data[sZ + 1]) break;
            sZ = eZ(this.data, sZ + 2)
          }
          aZ = fZ(eZ(this.data, sZ + 1))
        }
        return aZ
      }
      nextStates(ZZ) {
        let fZ = [];
        for (let QZ = this.stateSlot(ZZ, 1);; QZ += 3) {
          if (65535 == this.data[QZ]) {
            if (1 != this.data[QZ + 1]) break;
            QZ = eZ(this.data, QZ + 2)
          }
          if (0 == (1 & this.data[QZ + 2])) {
            let ZZ = this.data[QZ + 1];
            fZ.some(((fZ, QZ) => 1 & QZ && fZ == ZZ)) || fZ.push(this.data[QZ], ZZ)
          }
        }
        return fZ
      }
      configure(ZZ) {
        let fZ = Object.assign(Object.create(LZ.prototype), this);
        if (ZZ.props && (fZ.nodeSet = this.nodeSet.extend(...ZZ.props)), ZZ.top) {
          let QZ = this.topRules[ZZ.top];
          if (!QZ) throw new RangeError(`Invalid top rule name ${ZZ.top}`);
          fZ.top = QZ
        }
        return ZZ.tokenizers && (fZ.tokenizers = this.tokenizers.map((fZ => {
          let QZ = ZZ.tokenizers.find((ZZ => ZZ.from == fZ));
          return QZ ? QZ.to : fZ
        }))), ZZ.specializers && (fZ.specializers = this.specializers.slice(), fZ.specializerSpecs = this.specializerSpecs.map(((QZ, aZ) => {
          let sZ = ZZ.specializers.find((ZZ => ZZ.from == QZ.external));
          if (!sZ) return QZ;
          let GZ = Object.assign(Object.assign({}, QZ), {
            external: sZ.to
          });
          return fZ.specializers[aZ] = MZ(GZ), GZ
        }))), ZZ.contextTracker && (fZ.context = ZZ.contextTracker), ZZ.dialect && (fZ.dialect = this.parseDialect(ZZ.dialect)), null != ZZ.strict && (fZ.strict = ZZ.strict), ZZ.wrap && (fZ.wrappers = fZ.wrappers.concat(ZZ.wrap)), null != ZZ.bufferLength && (fZ.bufferLength = ZZ.bufferLength), fZ
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(ZZ) {
        return this.termNames ? this.termNames[ZZ] : String(ZZ <= this.maxNode && this.nodeSet.types[ZZ].name || ZZ)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(ZZ) {
        let fZ = this.dynamicPrecedences;
        return null == fZ ? 0 : fZ[ZZ] || 0
      }
      parseDialect(ZZ) {
        let fZ = Object.keys(this.dialects),
          QZ = fZ.map((() => !1));
        if (ZZ)
          for (let sZ of ZZ.split(" ")) {
            let ZZ = fZ.indexOf(sZ);
            ZZ >= 0 && (QZ[ZZ] = !0)
          }
        let aZ = null;
        for (let sZ = 0; sZ < fZ.length; sZ++)
          if (!QZ[sZ])
            for (let ZZ, QZ = this.dialects[fZ[sZ]]; 65535 != (ZZ = this.data[QZ++]);)(aZ || (aZ = new Uint8Array(this.maxTerm + 1)))[ZZ] = 1;
        return new WZ(ZZ, QZ, aZ)
      }
      static deserialize(ZZ) {
        return new LZ(ZZ)
      }
    }

    function eZ(ZZ, fZ) {
      return ZZ[fZ] | ZZ[fZ + 1] << 16
    }

    function MZ(ZZ) {
      if (ZZ.external) {
        let fZ = ZZ.extend ? 1 : 0;
        return (QZ, aZ) => ZZ.external(QZ, aZ) << 1 | fZ
      }
      return ZZ.get
    }
    var XZ = QZ(55137);
    const dZ = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      EZ = new class {
        constructor(ZZ) {
          this.start = ZZ.start, this.shift = ZZ.shift || SZ, this.reduce = ZZ.reduce || SZ, this.reuse = ZZ.reuse || SZ, this.hash = ZZ.hash || (() => 0), this.strict = !1 !== ZZ.strict
        }
      }({
        start: !1,
        shift: (ZZ, fZ) => 5 == fZ || 6 == fZ || 320 == fZ ? ZZ : 321 == fZ,
        strict: !1
      }),
      tZ = new vZ(((ZZ, fZ) => {
        let {
          next: QZ
        } = ZZ;
        (125 == QZ || -1 == QZ || fZ.context) && ZZ.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      iZ = new vZ(((ZZ, fZ) => {
        let QZ, {
          next: aZ
        } = ZZ;
        dZ.indexOf(aZ) > -1 || (47 != aZ || 47 != (QZ = ZZ.peek(1)) && 42 != QZ) && (125 == aZ || 59 == aZ || -1 == aZ || fZ.context || ZZ.acceptToken(316))
      }), {
        contextual: !0
      }),
      HZ = new vZ(((ZZ, fZ) => {
        91 != ZZ.next || fZ.context || ZZ.acceptToken(317)
      }), {
        contextual: !0
      }),
      PZ = new vZ(((ZZ, fZ) => {
        let {
          next: QZ
        } = ZZ;
        if (43 == QZ || 45 == QZ) {
          if (ZZ.advance(), QZ == ZZ.next) {
            ZZ.advance();
            let QZ = !fZ.context && fZ.canShift(1);
            ZZ.acceptToken(QZ ? 1 : 2)
          }
        } else 63 == QZ && 46 == ZZ.peek(1) && (ZZ.advance(), ZZ.advance(), (ZZ.next < 48 || ZZ.next > 57) && ZZ.acceptToken(3))
      }), {
        contextual: !0
      });

    function UZ(ZZ, fZ) {
      return ZZ >= 65 && ZZ <= 90 || ZZ >= 97 && ZZ <= 122 || 95 == ZZ || ZZ >= 192 || !fZ && ZZ >= 48 && ZZ <= 57
    }
    const kZ = new vZ(((ZZ, fZ) => {
        if (60 != ZZ.next || !fZ.dialectEnabled(0)) return;
        if (ZZ.advance(), 47 == ZZ.next) return;
        let QZ = 0;
        for (; dZ.indexOf(ZZ.next) > -1;) ZZ.advance(), QZ++;
        if (UZ(ZZ.next, !0)) {
          for (ZZ.advance(), QZ++; UZ(ZZ.next, !1);) ZZ.advance(), QZ++;
          for (; dZ.indexOf(ZZ.next) > -1;) ZZ.advance(), QZ++;
          if (44 == ZZ.next) return;
          for (let fZ = 0;; fZ++) {
            if (7 == fZ) {
              if (!UZ(ZZ.next, !0)) return;
              break
            }
            if (ZZ.next != "extends".charCodeAt(fZ)) break;
            ZZ.advance(), QZ++
          }
        }
        ZZ.acceptToken(4, -QZ)
      })),
      VZ = (0, XZ.f)({
        "get set async static": XZ.l.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": XZ.l.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": XZ.l.operatorKeyword,
        "let var const using function class extends": XZ.l.definitionKeyword,
        "import export from": XZ.l.moduleKeyword,
        "with debugger new": XZ.l.keyword,
        TemplateString: XZ.l.special(XZ.l.string),
        super: XZ.l.atom,
        BooleanLiteral: XZ.l.bool,
        this: XZ.l.self,
        null: XZ.l.null,
        Star: XZ.l.modifier,
        VariableName: XZ.l.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": XZ.l.function(XZ.l.variableName),
        VariableDefinition: XZ.l.definition(XZ.l.variableName),
        Label: XZ.l.labelName,
        PropertyName: XZ.l.propertyName,
        PrivatePropertyName: XZ.l.special(XZ.l.propertyName),
        "CallExpression/MemberExpression/PropertyName": XZ.l.function(XZ.l.propertyName),
        "FunctionDeclaration/VariableDefinition": XZ.l.function(XZ.l.definition(XZ.l.variableName)),
        "ClassDeclaration/VariableDefinition": XZ.l.definition(XZ.l.className),
        "NewExpression/VariableName": XZ.l.className,
        PropertyDefinition: XZ.l.definition(XZ.l.propertyName),
        PrivatePropertyDefinition: XZ.l.definition(XZ.l.special(XZ.l.propertyName)),
        UpdateOp: XZ.l.updateOperator,
        "LineComment Hashbang": XZ.l.lineComment,
        BlockComment: XZ.l.blockComment,
        Number: XZ.l.number,
        String: XZ.l.string,
        Escape: XZ.l.escape,
        ArithOp: XZ.l.arithmeticOperator,
        LogicOp: XZ.l.logicOperator,
        BitOp: XZ.l.bitwiseOperator,
        CompareOp: XZ.l.compareOperator,
        RegExp: XZ.l.regexp,
        Equals: XZ.l.definitionOperator,
        Arrow: XZ.l.function(XZ.l.punctuation),
        ": Spread": XZ.l.punctuation,
        "( )": XZ.l.paren,
        "[ ]": XZ.l.squareBracket,
        "{ }": XZ.l.brace,
        "InterpolationStart InterpolationEnd": XZ.l.special(XZ.l.brace),
        ".": XZ.l.derefOperator,
        ", ;": XZ.l.separator,
        "@": XZ.l.meta,
        TypeName: XZ.l.typeName,
        TypeDefinition: XZ.l.definition(XZ.l.typeName),
        "type enum interface implements namespace module declare": XZ.l.definitionKeyword,
        "abstract global Privacy readonly override": XZ.l.modifier,
        "is keyof unique infer asserts": XZ.l.operatorKeyword,
        JSXAttributeValue: XZ.l.attributeValue,
        JSXText: XZ.l.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": XZ.l.angleBracket,
        "JSXIdentifier JSXNameSpacedName": XZ.l.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": XZ.l.attributeName,
        "JSXBuiltin/JSXIdentifier": XZ.l.standard(XZ.l.tagName)
      }),
      DZ = {
        __proto__: null,
        export: 20,
        as: 25,
        from: 33,
        default: 36,
        async: 41,
        function: 42,
        in: 52,
        out: 55,
        const: 56,
        extends: 60,
        this: 64,
        true: 72,
        false: 72,
        null: 84,
        void: 88,
        typeof: 92,
        super: 108,
        new: 142,
        delete: 154,
        yield: 163,
        await: 167,
        class: 172,
        public: 235,
        private: 235,
        protected: 235,
        readonly: 237,
        instanceof: 256,
        satisfies: 259,
        import: 292,
        keyof: 349,
        unique: 353,
        infer: 359,
        asserts: 395,
        is: 397,
        abstract: 417,
        implements: 419,
        type: 421,
        let: 424,
        var: 426,
        using: 429,
        interface: 435,
        enum: 439,
        namespace: 445,
        module: 447,
        declare: 451,
        global: 455,
        defer: 471,
        for: 476,
        of: 485,
        while: 488,
        with: 492,
        do: 496,
        if: 500,
        else: 502,
        switch: 506,
        case: 512,
        try: 518,
        catch: 522,
        finally: 526,
        return: 530,
        throw: 534,
        break: 538,
        continue: 542,
        debugger: 546
      },
      YZ = {
        __proto__: null,
        async: 129,
        get: 131,
        set: 133,
        declare: 195,
        public: 197,
        private: 197,
        protected: 197,
        static: 199,
        abstract: 201,
        override: 203,
        readonly: 209,
        accessor: 211,
        new: 401
      },
      OZ = {
        __proto__: null,
        "<": 193
      },
      FZ = LZ.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: EZ,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [VZ],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [iZ, HZ, PZ, kZ, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, tZ, new KZ("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new KZ("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
        topRules: {
          Script: [0, 7],
          SingleExpression: [1, 276],
          SingleClassItem: [2, 277]
        },
        dialects: {
          jsx: 0,
          ts: 15175
        },
        dynamicPrecedences: {
          80: 1,
          82: 1,
          94: 1,
          169: 1,
          199: 1
        },
        specialized: [{
          term: 327,
          get: ZZ => DZ[ZZ] || -1
        }, {
          term: 343,
          get: ZZ => YZ[ZZ] || -1
        }, {
          term: 95,
          get: ZZ => OZ[ZZ] || -1
        }],
        tokenPrec: 15201
      });
    var TZ = QZ(55130),
      RZ = QZ(55100),
      mZ = QZ(55104),
      lZ = QZ(55095);
    const xZ = [(0, lZ.w)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, lZ.w)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, lZ.w)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, lZ.w)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, lZ.w)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, lZ.w)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, lZ.w)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, lZ.w)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, lZ.w)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, lZ.w)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, lZ.w)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      wZ = xZ.concat([(0, lZ.w)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, lZ.w)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, lZ.w)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      jZ = new aZ.l,
      BZ = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function Zf(ZZ) {
      return (fZ, QZ) => {
        let aZ = fZ.node.getChild("VariableDefinition");
        return aZ && QZ(aZ, ZZ), !0
      }
    }
    const ff = ["FunctionDeclaration"],
      Qf = {
        FunctionDeclaration: Zf("function"),
        ClassDeclaration: Zf("class"),
        ClassExpression: () => !0,
        EnumDeclaration: Zf("constant"),
        TypeAliasDeclaration: Zf("type"),
        NamespaceDeclaration: Zf("namespace"),
        VariableDefinition(ZZ, fZ) {
          ZZ.matchContext(ff) || fZ(ZZ, "variable")
        },
        TypeDefinition(ZZ, fZ) {
          fZ(ZZ, "type")
        },
        __proto__: null
      };

    function af(ZZ, fZ) {
      let QZ = jZ.get(fZ);
      if (QZ) return QZ;
      let sZ = [],
        GZ = !0;

      function pZ(fZ, QZ) {
        let aZ = ZZ.sliceString(fZ.from, fZ.to);
        sZ.push({
          label: aZ,
          type: QZ
        })
      }
      return fZ.cursor(aZ.d.IncludeAnonymous).iterate((fZ => {
        if (GZ) GZ = !1;
        else if (fZ.name) {
          let ZZ = Qf[fZ.name];
          if (ZZ && ZZ(fZ, pZ) || BZ.has(fZ.name)) return !1
        } else if (fZ.to - fZ.from > 8192) {
          for (let QZ of af(ZZ, fZ.node)) sZ.push(QZ);
          return !1
        }
      })), jZ.set(fZ, sZ), sZ
    }
    const sf = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      Gf = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function pf(ZZ) {
      let fZ = (0, TZ.gb)(ZZ.state).resolveInner(ZZ.pos, -1);
      if (Gf.indexOf(fZ.name) > -1) return null;
      let QZ = "VariableName" == fZ.name || fZ.to - fZ.from < 20 && sf.test(ZZ.state.sliceDoc(fZ.from, fZ.to));
      if (!QZ && !ZZ.explicit) return null;
      let aZ = [];
      for (let sZ = fZ; sZ; sZ = sZ.parent) BZ.has(sZ.name) && (aZ = aZ.concat(af(ZZ.state.doc, sZ)));
      return {
        options: aZ,
        from: QZ ? fZ.from : ZZ.pos,
        validFor: sf
      }
    }
    const yf = TZ.g.define({
        name: "javascript",
        parser: FZ.configure({
          props: [TZ.R.add({
            IfStatement: (0, TZ.s)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, TZ.s)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: TZ.B,
            SwitchBody: ZZ => {
              let fZ = ZZ.textAfter,
                QZ = /^\s*\}/.test(fZ),
                aZ = /^\s*(case|default)\b/.test(fZ);
              return ZZ.baseIndent + (QZ ? 0 : aZ ? 1 : 2) * ZZ.unit
            },
            Block: (0, TZ.A)({
              closing: "}"
            }),
            ArrowFunction: ZZ => ZZ.baseIndent + ZZ.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, TZ.s)({
              except: /^\s*{/
            }),
            JSXElement(ZZ) {
              let fZ = /^\s*<\//.test(ZZ.textAfter);
              return ZZ.lineIndent(ZZ.node.from) + (fZ ? 0 : ZZ.unit)
            },
            JSXEscape(ZZ) {
              let fZ = /\s*\}/.test(ZZ.textAfter);
              return ZZ.lineIndent(ZZ.node.from) + (fZ ? 0 : ZZ.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": ZZ => ZZ.column(ZZ.node.from) + ZZ.unit
          }), TZ.J.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": TZ.E,
            BlockComment: ZZ => ({
              from: ZZ.from + 2,
              to: ZZ.to - 2
            }),
            JSXElement(ZZ) {
              let fZ = ZZ.firstChild;
              if (!fZ || "JSXSelfClosingTag" == fZ.name) return null;
              let QZ = ZZ.lastChild;
              return {
                from: fZ.to,
                to: QZ.type.isError ? ZZ.to : QZ.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(ZZ) {
              var fZ;
              let QZ = null === (fZ = ZZ.firstChild) || void 0 === fZ ? void 0 : fZ.nextSibling,
                aZ = ZZ.lastChild;
              return !QZ || QZ.type.isError ? null : {
                from: QZ.to,
                to: aZ.type.isError ? ZZ.to : aZ.from
              }
            }
          })]
        }),
        languageData: {
          closeBrackets: {
            brackets: ["(", "[", "{", "'", '"', "`"]
          },
          commentTokens: {
            line: "//",
            block: {
              open: "/*",
              close: "*/"
            }
          },
          indentOnInput: /^\s*(?:case |default:|\{|\}|<\/)$/,
          wordChars: "$"
        }
      }),
      rf = {
        test: ZZ => /^JSX/.test(ZZ.name),
        facet: (0, TZ.x)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      Nf = yf.configure({
        dialect: "ts"
      }, "typescript"),
      gf = yf.configure({
        dialect: "jsx",
        props: [TZ.bb.add((ZZ => ZZ.isTop ? [rf] : void 0))]
      }),
      If = yf.configure({
        dialect: "jsx ts",
        props: [TZ.bb.add((ZZ => ZZ.isTop ? [rf] : void 0))]
      }, "typescript");
    let Cf = ZZ => ({
      label: ZZ,
      type: "keyword"
    });
    const Kf = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(Cf),
      vf = Kf.concat(["declare", "implements", "private", "protected", "public"].map(Cf));

    function uf() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        fZ = ZZ.jsx ? ZZ.typescript ? If : gf : ZZ.typescript ? Nf : yf,
        QZ = ZZ.typescript ? wZ.concat(vf) : xZ.concat(Kf);
      return new TZ.k(fZ, [yf.data.of({
        autocomplete: (0, lZ.s)(Gf, (0, lZ.m)(QZ))
      }), yf.data.of({
        autocomplete: pf
      }), ZZ.jsx ? hf : []])
    }

    function qf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : ZZ.length;
      for (let aZ = null === fZ || void 0 === fZ ? void 0 : fZ.firstChild; aZ; aZ = aZ.nextSibling)
        if ("JSXIdentifier" == aZ.name || "JSXBuiltin" == aZ.name || "JSXNamespacedName" == aZ.name || "JSXMemberExpression" == aZ.name) return ZZ.sliceString(aZ.from, Math.min(aZ.to, QZ));
      return ""
    }
    const zf = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      hf = mZ.i.inputHandler.of(((ZZ, fZ, QZ, aZ, sZ) => {
        if ((zf ? ZZ.composing : ZZ.compositionStarted) || ZZ.state.readOnly || fZ != QZ || ">" != aZ && "/" != aZ || !yf.isActiveAt(ZZ.state, fZ, -1)) return !1;
        let GZ = sZ(),
          {
            state: pZ
          } = GZ,
          yZ = pZ.changeByRange((ZZ => {
            var fZ;
            let QZ, {
                head: sZ
              } = ZZ,
              GZ = (0, TZ.gb)(pZ).resolveInner(sZ - 1, -1);
            if ("JSXStartTag" == GZ.name && (GZ = GZ.parent), pZ.doc.sliceString(sZ - 1, sZ) != aZ || "JSXAttributeValue" == GZ.name && GZ.to > sZ);
            else {
              if (">" == aZ && "JSXFragmentTag" == GZ.name) return {
                range: ZZ,
                changes: {
                  from: sZ,
                  insert: "</>"
                }
              };
              if ("/" == aZ && "JSXStartCloseTag" == GZ.name) {
                let ZZ = GZ.parent,
                  aZ = ZZ.parent;
                if (aZ && ZZ.from == sZ - 2 && ((QZ = qf(pZ.doc, aZ.firstChild, sZ)) || "JSXFragmentTag" == (null === (fZ = aZ.firstChild) || void 0 === fZ ? void 0 : fZ.name))) {
                  let ZZ = `${QZ}>`;
                  return {
                    range: RZ.k.cursor(sZ + ZZ.length, -1),
                    changes: {
                      from: sZ,
                      insert: ZZ
                    }
                  }
                }
              } else if (">" == aZ) {
                let fZ = function(ZZ) {
                  for (;;) {
                    if ("JSXOpenTag" == ZZ.name || "JSXSelfClosingTag" == ZZ.name || "JSXFragmentTag" == ZZ.name) return ZZ;
                    if ("JSXEscape" == ZZ.name || !ZZ.parent) return null;
                    ZZ = ZZ.parent
                  }
                }(GZ);
                if (fZ && "JSXOpenTag" == fZ.name && !/^\/?>|^<\//.test(pZ.doc.sliceString(sZ, sZ + 2)) && (QZ = qf(pZ.doc, fZ, sZ))) return {
                  range: ZZ,
                  changes: {
                    from: sZ,
                    insert: `</${QZ}>`
                  }
                }
              }
            }
            return {
              range: ZZ
            }
          }));
        return !yZ.changes.empty && (ZZ.dispatch([GZ, pZ.update(yZ, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  55130: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      A: () => DZ,
      B: () => OZ,
      D: () => hf,
      E: () => xZ,
      H: () => Nf,
      J: () => lZ,
      L: () => zZ,
      M: () => XZ,
      N: () => EZ,
      R: () => iZ,
      U: () => RZ,
      W: () => dZ,
      Z: () => MZ,
      _: () => Ff,
      bb: () => IZ,
      d: () => nf,
      db: () => Wf,
      e: () => tZ,
      eb: () => qZ,
      g: () => vZ,
      gb: () => uZ,
      k: () => LZ,
      o: () => Vf,
      s: () => FZ,
      v: () => ef,
      x: () => gZ
    });
    var aZ, sZ = QZ(55134),
      GZ = QZ(55100),
      pZ = QZ(55104),
      yZ = QZ(55137),
      rZ = QZ(55113);
    const NZ = new sZ.e;

    function gZ(ZZ) {
      return GZ.q.define({
        combine: ZZ ? fZ => fZ.concat(ZZ) : void 0
      })
    }
    const IZ = new sZ.e;
    class CZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = ZZ, this.name = aZ, GZ.n.prototype.hasOwnProperty("tree") || Object.defineProperty(GZ.n.prototype, "tree", {
          get() {
            return uZ(this)
          }
        }), this.parser = fZ, this.extension = [SZ.of(this), GZ.n.languageData.of(((ZZ, fZ, QZ) => {
          let aZ = KZ(ZZ, fZ, QZ),
            sZ = aZ.type.prop(NZ);
          if (!sZ) return [];
          let GZ = ZZ.facet(sZ),
            pZ = aZ.type.prop(IZ);
          if (pZ) {
            let sZ = aZ.resolve(fZ - aZ.from, QZ);
            for (let fZ of pZ)
              if (fZ.test(sZ, ZZ)) {
                let QZ = ZZ.facet(fZ.facet);
                return "replace" == fZ.type ? QZ : QZ.concat(GZ)
              }
          }
          return GZ
        }))].concat(QZ)
      }
      isActiveAt(ZZ, fZ) {
        return KZ(ZZ, fZ, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(NZ) == this.data
      }
      findRegions(ZZ) {
        let fZ = ZZ.facet(SZ);
        if ((null === fZ || void 0 === fZ ? void 0 : fZ.data) == this.data) return [{
          from: 0,
          to: ZZ.doc.length
        }];
        if (!fZ || !fZ.allowsNesting) return [];
        let QZ = [],
          aZ = (ZZ, fZ) => {
            if (ZZ.prop(NZ) == this.data) return void QZ.push({
              from: fZ,
              to: fZ + ZZ.length
            });
            let GZ = ZZ.prop(sZ.e.mounted);
            if (GZ) {
              if (GZ.tree.prop(NZ) == this.data) {
                if (GZ.overlay)
                  for (let ZZ of GZ.overlay) QZ.push({
                    from: ZZ.from + fZ,
                    to: ZZ.to + fZ
                  });
                else QZ.push({
                  from: fZ,
                  to: fZ + ZZ.length
                });
                return
              }
              if (GZ.overlay) {
                let ZZ = QZ.length;
                if (aZ(GZ.tree, GZ.overlay[0].from + fZ), QZ.length > ZZ) return
              }
            }
            for (let QZ = 0; QZ < ZZ.children.length; QZ++) {
              let GZ = ZZ.children[QZ];
              GZ instanceof sZ.s && aZ(GZ, ZZ.positions[QZ] + fZ)
            }
          };
        return aZ(uZ(ZZ), 0), QZ
      }
      get allowsNesting() {
        return !0
      }
    }

    function KZ(ZZ, fZ, QZ) {
      let aZ = ZZ.facet(SZ),
        GZ = uZ(ZZ).topNode;
      if (!aZ || aZ.allowsNesting)
        for (let pZ = GZ; pZ; pZ = pZ.enter(fZ, QZ, sZ.d.ExcludeBuffers | sZ.d.EnterBracketed)) pZ.type.isTop && (GZ = pZ);
      return GZ
    }
    CZ.setState = GZ.E.define();
    class vZ extends CZ {
      constructor(ZZ, fZ, QZ) {
        super(ZZ, fZ, [], QZ), this.parser = fZ
      }
      static define(ZZ) {
        let fZ = gZ(ZZ.languageData);
        return new vZ(fZ, ZZ.parser.configure({
          props: [NZ.add((ZZ => ZZ.isTop ? fZ : void 0))]
        }), ZZ.name)
      }
      configure(ZZ, fZ) {
        return new vZ(this.data, this.parser.configure(ZZ), fZ || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function uZ(ZZ) {
      let fZ = ZZ.field(CZ.state, !1);
      return fZ ? fZ.tree : sZ.s.empty
    }

    function qZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ.doc.length;
      var QZ;
      return (null === (QZ = ZZ.field(CZ.state, !1)) || void 0 === QZ ? void 0 : QZ.context.isDone(fZ)) || !1
    }

    function zZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ.viewport.to,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        aZ = function(ZZ, fZ) {
          let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var aZ;
          let sZ = null === (aZ = ZZ.field(CZ.state, !1)) || void 0 === aZ ? void 0 : aZ.context;
          if (!sZ) return null;
          let GZ = sZ.viewport;
          sZ.updateViewport({
            from: 0,
            to: fZ
          });
          let pZ = sZ.isDone(fZ) || sZ.work(QZ, fZ) ? sZ.tree : null;
          return sZ.updateViewport(GZ), pZ
        }(ZZ.state, fZ, QZ);
      return aZ != uZ(ZZ.state) && ZZ.dispatch({}), !!aZ
    }
    class hZ {
      constructor(ZZ) {
        this.doc = ZZ, this.cursorPos = 0, this.string = "", this.cursor = ZZ.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(ZZ) {
        return this.string = this.cursor.next(ZZ - this.cursorPos).value, this.cursorPos = ZZ + this.string.length, this.cursorPos - this.string.length
      }
      chunk(ZZ) {
        return this.syncTo(ZZ), this.string
      }
      get lineChunks() {
        return !0
      }
      read(ZZ, fZ) {
        let QZ = this.cursorPos - this.string.length;
        return ZZ < QZ || fZ >= this.cursorPos ? this.doc.sliceString(ZZ, fZ) : this.string.slice(ZZ - QZ, fZ - QZ)
      }
    }
    let oZ = null;
    class nZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          aZ = arguments.length > 3 ? arguments[3] : void 0,
          sZ = arguments.length > 4 ? arguments[4] : void 0,
          GZ = arguments.length > 5 ? arguments[5] : void 0,
          pZ = arguments.length > 6 ? arguments[6] : void 0,
          yZ = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = ZZ, this.state = fZ, this.fragments = QZ, this.tree = aZ, this.treeLen = sZ, this.viewport = GZ, this.skipped = pZ, this.scheduleOn = yZ, this.parse = null, this.tempSkipped = []
      }
      static create(ZZ, fZ, QZ) {
        return new nZ(ZZ, fZ, [], sZ.s.empty, 0, QZ, [], null)
      }
      startParse() {
        return this.parser.startParse(new hZ(this.state.doc), this.fragments)
      }
      work(ZZ, fZ) {
        return null != fZ && fZ >= this.state.doc.length && (fZ = void 0), this.tree != sZ.s.empty && this.isDone(null !== fZ && void 0 !== fZ ? fZ : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var QZ;
          if ("number" == typeof ZZ) {
            let fZ = Date.now() + ZZ;
            ZZ = () => Date.now() > fZ
          }
          for (this.parse || (this.parse = this.startParse()), null != fZ && (null == this.parse.stoppedAt || this.parse.stoppedAt > fZ) && fZ < this.state.doc.length && this.parse.stopAt(fZ);;) {
            let aZ = this.parse.advance();
            if (aZ) {
              if (this.fragments = this.withoutTempSkipped(sZ.o.addTree(aZ, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (QZ = this.parse.stoppedAt) && void 0 !== QZ ? QZ : this.state.doc.length, this.tree = aZ, this.parse = null, !(this.treeLen < (null !== fZ && void 0 !== fZ ? fZ : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (ZZ()) return !1
          }
        }))
      }
      takeTree() {
        let ZZ, fZ;
        this.parse && (ZZ = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > ZZ) && this.parse.stopAt(ZZ), this.withContext((() => {
          for (; !(fZ = this.parse.advance()););
        })), this.treeLen = ZZ, this.tree = fZ, this.fragments = this.withoutTempSkipped(sZ.o.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(ZZ) {
        let fZ = oZ;
        oZ = this;
        try {
          return ZZ()
        } finally {
          oZ = fZ
        }
      }
      withoutTempSkipped(ZZ) {
        for (let fZ; fZ = this.tempSkipped.pop();) ZZ = JZ(ZZ, fZ.from, fZ.to);
        return ZZ
      }
      changes(ZZ, fZ) {
        let {
          fragments: QZ,
          tree: aZ,
          treeLen: GZ,
          viewport: pZ,
          skipped: yZ
        } = this;
        if (this.takeTree(), !ZZ.empty) {
          let fZ = [];
          if (ZZ.iterChangedRanges(((ZZ, QZ, aZ, sZ) => fZ.push({
              fromA: ZZ,
              toA: QZ,
              fromB: aZ,
              toB: sZ
            }))), QZ = sZ.o.applyChanges(QZ, fZ), aZ = sZ.s.empty, GZ = 0, pZ = {
              from: ZZ.mapPos(pZ.from, -1),
              to: ZZ.mapPos(pZ.to, 1)
            }, this.skipped.length) {
            yZ = [];
            for (let fZ of this.skipped) {
              let QZ = ZZ.mapPos(fZ.from, 1),
                aZ = ZZ.mapPos(fZ.to, -1);
              QZ < aZ && yZ.push({
                from: QZ,
                to: aZ
              })
            }
          }
        }
        return new nZ(this.parser, fZ, QZ, aZ, GZ, pZ, yZ, this.scheduleOn)
      }
      updateViewport(ZZ) {
        if (this.viewport.from == ZZ.from && this.viewport.to == ZZ.to) return !1;
        this.viewport = ZZ;
        let fZ = this.skipped.length;
        for (let QZ = 0; QZ < this.skipped.length; QZ++) {
          let {
            from: fZ,
            to: aZ
          } = this.skipped[QZ];
          fZ < ZZ.to && aZ > ZZ.from && (this.fragments = JZ(this.fragments, fZ, aZ), this.skipped.splice(QZ--, 1))
        }
        return !(this.skipped.length >= fZ) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(ZZ, fZ) {
        this.skipped.push({
          from: ZZ,
          to: fZ
        })
      }
      static getSkippingParser(ZZ) {
        return new class extends sZ.n {
          createParse(fZ, QZ, aZ) {
            let GZ = aZ[0].from,
              pZ = aZ[aZ.length - 1].to;
            return {
              parsedPos: GZ,
              advance() {
                let fZ = oZ;
                if (fZ) {
                  for (let ZZ of aZ) fZ.tempSkipped.push(ZZ);
                  ZZ && (fZ.scheduleOn = fZ.scheduleOn ? Promise.all([fZ.scheduleOn, ZZ]) : ZZ)
                }
                return this.parsedPos = pZ, new sZ.s(sZ.j.none, [], [], pZ - GZ)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(ZZ) {
        ZZ = Math.min(ZZ, this.state.doc.length);
        let fZ = this.fragments;
        return this.treeLen >= ZZ && fZ.length && 0 == fZ[0].from && fZ[0].to >= ZZ
      }
      static get() {
        return oZ
      }
    }

    function JZ(ZZ, fZ, QZ) {
      return sZ.o.applyChanges(ZZ, [{
        fromA: fZ,
        toA: QZ,
        fromB: fZ,
        toB: QZ
      }])
    }
    class cZ {
      constructor(ZZ) {
        this.context = ZZ, this.tree = ZZ.tree
      }
      apply(ZZ) {
        if (!ZZ.docChanged && this.tree == this.context.tree) return this;
        let fZ = this.context.changes(ZZ.changes, ZZ.state),
          QZ = this.context.treeLen == ZZ.startState.doc.length ? void 0 : Math.max(ZZ.changes.mapPos(this.context.treeLen), fZ.viewport.to);
        return fZ.work(20, QZ) || fZ.takeTree(), new cZ(fZ)
      }
      static init(ZZ) {
        let fZ = Math.min(3e3, ZZ.doc.length),
          QZ = nZ.create(ZZ.facet(SZ).parser, ZZ, {
            from: 0,
            to: fZ
          });
        return QZ.work(20, fZ) || QZ.takeTree(), new cZ(QZ)
      }
    }
    CZ.state = GZ.G.define({
      create: cZ.init,
      update(ZZ, fZ) {
        for (let QZ of fZ.effects)
          if (QZ.is(CZ.setState)) return QZ.value;
        return fZ.startState.facet(SZ) != fZ.state.facet(SZ) ? cZ.init(fZ.state) : ZZ.apply(fZ)
      }
    });
    let bZ = ZZ => {
      let fZ = setTimeout((() => ZZ()), 500);
      return () => clearTimeout(fZ)
    };
    "undefined" != typeof requestIdleCallback && (bZ = ZZ => {
      let fZ = -1,
        QZ = setTimeout((() => {
          fZ = requestIdleCallback(ZZ, {
            timeout: 400
          })
        }), 100);
      return () => fZ < 0 ? clearTimeout(QZ) : cancelIdleCallback(fZ)
    });
    const AZ = "undefined" != typeof navigator && (null === (aZ = navigator.scheduling) || void 0 === aZ ? void 0 : aZ.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      WZ = pZ.m.fromClass(class {
        constructor(ZZ) {
          this.view = ZZ, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(ZZ) {
          let fZ = this.view.state.field(CZ.state).context;
          (fZ.updateViewport(ZZ.view.viewport) || this.view.viewport.to > fZ.treeLen) && this.scheduleWork(), (ZZ.docChanged || ZZ.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(fZ)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: ZZ
          } = this.view, fZ = ZZ.field(CZ.state);
          fZ.tree == fZ.context.tree && fZ.context.isDone(ZZ.doc.length) || (this.working = bZ(this.work))
        }
        work(ZZ) {
          this.working = null;
          let fZ = Date.now();
          if (this.chunkEnd < fZ && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = fZ + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: QZ,
            viewport: {
              to: aZ
            }
          } = this.view, sZ = QZ.field(CZ.state);
          if (sZ.tree == sZ.context.tree && sZ.context.isDone(aZ + 1e5)) return;
          let GZ = Date.now() + Math.min(this.chunkBudget, 100, ZZ && !AZ ? Math.max(25, ZZ.timeRemaining() - 5) : 1e9),
            pZ = sZ.context.treeLen < aZ && QZ.doc.length > aZ + 1e3,
            yZ = sZ.context.work((() => AZ && AZ() || Date.now() > GZ), aZ + (pZ ? 0 : 1e5));
          this.chunkBudget -= Date.now() - fZ, (yZ || this.chunkBudget <= 0) && (sZ.context.takeTree(), this.view.dispatch({
            effects: CZ.setState.of(new cZ(sZ.context))
          })), this.chunkBudget > 0 && (!yZ || pZ) && this.scheduleWork(), this.checkAsyncSchedule(sZ.context)
        }
        checkAsyncSchedule(ZZ) {
          ZZ.scheduleOn && (this.workScheduled++, ZZ.scheduleOn.then((() => this.scheduleWork())).catch((ZZ => (0, pZ.W)(this.view.state, ZZ))).then((() => this.workScheduled--)), ZZ.scheduleOn = null)
        }
        destroy() {
          this.working && this.working()
        }
        isWorking() {
          return !!(this.working || this.workScheduled > 0)
        }
      }, {
        eventHandlers: {
          focus() {
            this.scheduleWork()
          }
        }
      }),
      SZ = GZ.q.define({
        combine: ZZ => ZZ.length ? ZZ[0] : null,
        enables: ZZ => [CZ.state, WZ, pZ.i.contentAttributes.compute([ZZ], (fZ => {
          let QZ = fZ.facet(ZZ);
          return QZ && QZ.name ? {
            "data-language": QZ.name
          } : {}
        }))]
      });
    class LZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = ZZ, this.support = fZ, this.extension = [ZZ, fZ]
      }
    }
    const eZ = GZ.q.define(),
      MZ = GZ.q.define({
        combine: ZZ => {
          if (!ZZ.length) return "  ";
          let fZ = ZZ[0];
          if (!fZ || /\S/.test(fZ) || Array.from(fZ).some((ZZ => ZZ != fZ[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(ZZ[0]));
          return fZ
        }
      });

    function XZ(ZZ) {
      let fZ = ZZ.facet(MZ);
      return 9 == fZ.charCodeAt(0) ? ZZ.tabSize * fZ.length : fZ.length
    }

    function dZ(ZZ, fZ) {
      let QZ = "",
        aZ = ZZ.tabSize,
        sZ = ZZ.facet(MZ)[0];
      if ("\t" == sZ) {
        for (; fZ >= aZ;) QZ += "\t", fZ -= aZ;
        sZ = " "
      }
      for (let GZ = 0; GZ < fZ; GZ++) QZ += sZ;
      return QZ
    }

    function EZ(ZZ, fZ) {
      ZZ instanceof GZ.n && (ZZ = new tZ(ZZ));
      for (let aZ of ZZ.state.facet(eZ)) {
        let QZ = aZ(ZZ, fZ);
        if (void 0 !== QZ) return QZ
      }
      let QZ = uZ(ZZ.state);
      return QZ.length >= fZ ? function(ZZ, fZ, QZ) {
        let aZ = fZ.resolveStack(QZ),
          sZ = fZ.resolveInner(QZ, -1).resolve(QZ, 0).enterUnfinishedNodesBefore(QZ);
        if (sZ != aZ.node) {
          let ZZ = [];
          for (let fZ = sZ; fZ && !(fZ.from < aZ.node.from || fZ.to > aZ.node.to || fZ.from == aZ.node.from && fZ.type == aZ.node.type); fZ = fZ.parent) ZZ.push(fZ);
          for (let fZ = ZZ.length - 1; fZ >= 0; fZ--) aZ = {
            node: ZZ[fZ],
            next: aZ
          }
        }
        return HZ(aZ, ZZ, QZ)
      }(ZZ, QZ, fZ) : null
    }
    class tZ {
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = ZZ, this.options = fZ, this.unit = XZ(ZZ)
      }
      lineAt(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          QZ = this.state.doc.lineAt(ZZ),
          {
            simulateBreak: aZ,
            simulateDoubleBreak: sZ
          } = this.options;
        return null != aZ && aZ >= QZ.from && aZ <= QZ.to ? sZ && aZ == ZZ ? {
          text: "",
          from: ZZ
        } : (fZ < 0 ? aZ < ZZ : aZ <= ZZ) ? {
          text: QZ.text.slice(aZ - QZ.from),
          from: aZ
        } : {
          text: QZ.text.slice(0, aZ - QZ.from),
          from: QZ.from
        } : QZ
      }
      textAfterPos(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && ZZ == this.options.simulateBreak) return "";
        let {
          text: QZ,
          from: aZ
        } = this.lineAt(ZZ, fZ);
        return QZ.slice(ZZ - aZ, Math.min(QZ.length, ZZ + 100 - aZ))
      }
      column(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: QZ,
            from: aZ
          } = this.lineAt(ZZ, fZ),
          sZ = this.countColumn(QZ, ZZ - aZ),
          GZ = this.options.overrideIndentation ? this.options.overrideIndentation(aZ) : -1;
        return GZ > -1 && (sZ += GZ - this.countColumn(QZ, QZ.search(/\S|$/))), sZ
      }
      countColumn(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ.length;
        return (0, GZ.S)(ZZ, this.state.tabSize, fZ)
      }
      lineIndent(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: QZ,
            from: aZ
          } = this.lineAt(ZZ, fZ),
          sZ = this.options.overrideIndentation;
        if (sZ) {
          let ZZ = sZ(aZ);
          if (ZZ > -1) return ZZ
        }
        return this.countColumn(QZ, QZ.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const iZ = new sZ.e;

    function HZ(ZZ, fZ, QZ) {
      for (let aZ = ZZ; aZ; aZ = aZ.next) {
        let ZZ = PZ(aZ.node);
        if (ZZ) return ZZ(kZ.create(fZ, QZ, aZ))
      }
      return 0
    }

    function PZ(ZZ) {
      let fZ = ZZ.type.prop(iZ);
      if (fZ) return fZ;
      let QZ, aZ = ZZ.firstChild;
      if (aZ && (QZ = aZ.type.prop(sZ.e.closedBy))) {
        let fZ = ZZ.lastChild,
          aZ = fZ && QZ.indexOf(fZ.name) > -1;
        return ZZ => YZ(ZZ, !0, 1, void 0, aZ && ! function(ZZ) {
          return ZZ.pos == ZZ.options.simulateBreak && ZZ.options.simulateDoubleBreak
        }(ZZ) ? fZ.from : void 0)
      }
      return null == ZZ.parent ? UZ : null
    }

    function UZ() {
      return 0
    }
    class kZ extends tZ {
      constructor(ZZ, fZ, QZ) {
        super(ZZ.state, ZZ.options), this.base = ZZ, this.pos = fZ, this.context = QZ
      }
      get node() {
        return this.context.node
      }
      static create(ZZ, fZ, QZ) {
        return new kZ(ZZ, fZ, QZ)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(ZZ) {
        let fZ = this.state.doc.lineAt(ZZ.from);
        for (;;) {
          let QZ = ZZ.resolve(fZ.from);
          for (; QZ.parent && QZ.parent.from == QZ.from;) QZ = QZ.parent;
          if (VZ(QZ, ZZ)) break;
          fZ = this.state.doc.lineAt(QZ.from)
        }
        return this.lineIndent(fZ.from)
      }
      continue () {
        return HZ(this.context.next, this.base, this.pos)
      }
    }

    function VZ(ZZ, fZ) {
      for (let QZ = fZ; QZ; QZ = QZ.parent)
        if (ZZ == QZ) return !0;
      return !1
    }

    function DZ(ZZ) {
      let {
        closing: fZ,
        align: QZ = !0,
        units: aZ = 1
      } = ZZ;
      return ZZ => YZ(ZZ, QZ, aZ, fZ)
    }

    function YZ(ZZ, fZ, QZ, aZ, sZ) {
      let GZ = ZZ.textAfter,
        pZ = GZ.match(/^\s*/)[0].length,
        yZ = aZ && GZ.slice(pZ, pZ + aZ.length) == aZ || sZ == ZZ.pos + pZ,
        rZ = fZ ? function(ZZ) {
          let fZ = ZZ.node,
            QZ = fZ.childAfter(fZ.from),
            aZ = fZ.lastChild;
          if (!QZ) return null;
          let sZ = ZZ.options.simulateBreak,
            GZ = ZZ.state.doc.lineAt(QZ.from),
            pZ = null == sZ || sZ <= GZ.from ? GZ.to : Math.min(GZ.to, sZ);
          for (let yZ = QZ.to;;) {
            let ZZ = fZ.childAfter(yZ);
            if (!ZZ || ZZ == aZ) return null;
            if (!ZZ.type.isSkipped) {
              if (ZZ.from >= pZ) return null;
              let fZ = /^ */.exec(GZ.text.slice(QZ.to - GZ.from))[0].length;
              return {
                from: QZ.from,
                to: QZ.to + fZ
              }
            }
            yZ = ZZ.to
          }
        }(ZZ) : null;
      return rZ ? yZ ? ZZ.column(rZ.from) : ZZ.column(rZ.to) : ZZ.baseIndent + (yZ ? 0 : ZZ.unit * QZ)
    }
    const OZ = ZZ => ZZ.baseIndent;

    function FZ() {
      let {
        except: ZZ,
        units: fZ = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return QZ => {
        let aZ = ZZ && ZZ.test(QZ.textAfter);
        return QZ.baseIndent + (aZ ? 0 : fZ * QZ.unit)
      }
    }
    const TZ = 200;

    function RZ() {
      return GZ.n.transactionFilter.of((ZZ => {
        if (!ZZ.docChanged || !ZZ.isUserEvent("input.type") && !ZZ.isUserEvent("input.complete")) return ZZ;
        let fZ = ZZ.startState.languageDataAt("indentOnInput", ZZ.startState.selection.main.head);
        if (!fZ.length) return ZZ;
        let QZ = ZZ.newDoc,
          {
            head: aZ
          } = ZZ.newSelection.main,
          sZ = QZ.lineAt(aZ);
        if (aZ > sZ.from + TZ) return ZZ;
        let GZ = QZ.sliceString(sZ.from, aZ);
        if (!fZ.some((ZZ => ZZ.test(GZ)))) return ZZ;
        let {
          state: pZ
        } = ZZ, yZ = -1, rZ = [];
        for (let {
            head: NZ
          }
          of pZ.selection.PC) {
          let ZZ = pZ.doc.lineAt(NZ);
          if (ZZ.from == yZ) continue;
          yZ = ZZ.from;
          let fZ = EZ(pZ, ZZ.from);
          if (null == fZ) continue;
          let QZ = /^\s*/.exec(ZZ.text)[0],
            aZ = dZ(pZ, fZ);
          QZ != aZ && rZ.push({
            from: ZZ.from,
            to: ZZ.from + QZ.length,
            insert: aZ
          })
        }
        return rZ.length ? [ZZ, {
          changes: rZ,
          sequential: !0
        }] : ZZ
      }))
    }
    const mZ = GZ.q.define(),
      lZ = new sZ.e;

    function xZ(ZZ) {
      let fZ = ZZ.firstChild,
        QZ = ZZ.lastChild;
      return fZ && fZ.to < QZ.from ? {
        from: fZ.to,
        to: QZ.type.isError ? ZZ.to : QZ.from
      } : null
    }

    function wZ(ZZ) {
      let fZ = ZZ.lastChild;
      return fZ && fZ.to == ZZ.to && fZ.type.isError
    }

    function jZ(ZZ, fZ, QZ) {
      for (let aZ of ZZ.facet(mZ)) {
        let sZ = aZ(ZZ, fZ, QZ);
        if (sZ) return sZ
      }
      return function(ZZ, fZ, QZ) {
        let aZ = uZ(ZZ);
        if (aZ.length < QZ) return null;
        let sZ = null;
        for (let GZ = aZ.resolveStack(QZ, 1); GZ; GZ = GZ.next) {
          let pZ = GZ.node;
          if (pZ.to <= QZ || pZ.from > QZ) continue;
          if (sZ && pZ.from < fZ) break;
          let yZ = pZ.type.prop(lZ);
          if (yZ && (pZ.to < aZ.length - 50 || aZ.length == ZZ.doc.length || !wZ(pZ))) {
            let aZ = yZ(pZ, ZZ);
            aZ && aZ.from <= QZ && aZ.from >= fZ && aZ.to > QZ && (sZ = aZ)
          }
        }
        return sZ
      }(ZZ, fZ, QZ)
    }

    function BZ(ZZ, fZ) {
      let QZ = fZ.mapPos(ZZ.from, 1),
        aZ = fZ.mapPos(ZZ.to, -1);
      return QZ >= aZ ? void 0 : {
        from: QZ,
        to: aZ
      }
    }
    const Zf = GZ.E.define({
        map: BZ
      }),
      ff = GZ.E.define({
        map: BZ
      });

    function Qf(ZZ) {
      let fZ = [];
      for (let {
          head: QZ
        }
        of ZZ.state.selection.PC) fZ.some((ZZ => ZZ.from <= QZ && ZZ.to >= QZ)) || fZ.push(ZZ.lineBlockAt(QZ));
      return fZ
    }
    const af = GZ.G.define({
      create: () => pZ.c.none,
      update(ZZ, fZ) {
        fZ.isUserEvent("delete") && fZ.changes.iterChangedRanges(((fZ, QZ) => ZZ = sf(ZZ, fZ, QZ))), ZZ = ZZ.map(fZ.changes);
        for (let QZ of fZ.effects)
          if (QZ.is(Zf) && !pf(ZZ, QZ.value.from, QZ.value.to)) {
            let {
              preparePlaceholder: aZ
            } = fZ.state.facet(If), sZ = aZ ? pZ.c.replace({
              widget: new uf(aZ(fZ.state, QZ.value))
            }) : vf;
            ZZ = ZZ.update({
              add: [sZ.range(QZ.value.from, QZ.value.to)]
            })
          } else QZ.is(ff) && (ZZ = ZZ.update({
            filter: (ZZ, fZ) => QZ.value.from != ZZ || QZ.value.to != fZ,
            filterFrom: QZ.value.from,
            filterTo: QZ.value.to
          }));
        return fZ.selection && (ZZ = sf(ZZ, fZ.selection.main.head)), ZZ
      },
      provide: ZZ => pZ.i.ma.from(ZZ),
      toJSON(ZZ, fZ) {
        let QZ = [];
        return ZZ.between(0, fZ.doc.length, ((ZZ, fZ) => {
          QZ.push(ZZ, fZ)
        })), QZ
      },
      fromJSON(ZZ) {
        if (!Array.isArray(ZZ) || ZZ.length % 2) throw new RangeError("Invalid JSON for fold state");
        let fZ = [];
        for (let QZ = 0; QZ < ZZ.length;) {
          let aZ = ZZ[QZ++],
            sZ = ZZ[QZ++];
          if ("number" != typeof aZ || "number" != typeof sZ) throw new RangeError("Invalid JSON for fold state");
          fZ.push(vf.range(aZ, sZ))
        }
        return pZ.c.set(fZ, !0)
      }
    });

    function sf(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fZ,
        aZ = !1;
      return ZZ.between(fZ, QZ, ((ZZ, sZ) => {
        ZZ < QZ && sZ > fZ && (aZ = !0)
      })), aZ ? ZZ.update({
        filterFrom: fZ,
        filterTo: QZ,
        filter: (ZZ, aZ) => ZZ >= QZ || aZ <= fZ
      }) : ZZ
    }

    function Gf(ZZ, fZ, QZ) {
      var aZ;
      let sZ = null;
      return null === (aZ = ZZ.field(af, !1)) || void 0 === aZ || aZ.between(fZ, QZ, ((ZZ, fZ) => {
        (!sZ || sZ.from > ZZ) && (sZ = {
          from: ZZ,
          to: fZ
        })
      })), sZ
    }

    function pf(ZZ, fZ, QZ) {
      let aZ = !1;
      return ZZ.between(fZ, fZ, ((ZZ, sZ) => {
        ZZ == fZ && sZ == QZ && (aZ = !0)
      })), aZ
    }

    function yf(ZZ, fZ) {
      return ZZ.field(af, !1) ? fZ : fZ.concat(GZ.E.appendConfig.of(Cf()))
    }

    function rf(ZZ, fZ) {
      let QZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        aZ = ZZ.state.doc.lineAt(fZ.from).number,
        sZ = ZZ.state.doc.lineAt(fZ.to).number;
      return pZ.i.announce.of(`${ZZ.state.phrase(QZ?"Folded lines":"Unfolded lines")} ${aZ} ${ZZ.state.phrase("to")} ${sZ}.`)
    }
    const Nf = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: ZZ => {
          for (let fZ of Qf(ZZ)) {
            let QZ = jZ(ZZ.state, fZ.from, fZ.to);
            if (QZ) return ZZ.dispatch({
              effects: yf(ZZ.state, [Zf.of(QZ), rf(ZZ, QZ)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: ZZ => {
          if (!ZZ.state.field(af, !1)) return !1;
          let fZ = [];
          for (let QZ of Qf(ZZ)) {
            let aZ = Gf(ZZ.state, QZ.from, QZ.to);
            aZ && fZ.push(ff.of(aZ), rf(ZZ, aZ, !1))
          }
          return fZ.length && ZZ.dispatch({
            effects: fZ
          }), fZ.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: ZZ => {
          let {
            state: fZ
          } = ZZ, QZ = [];
          for (let aZ = 0; aZ < fZ.doc.length;) {
            let sZ = ZZ.lineBlockAt(aZ),
              GZ = jZ(fZ, sZ.from, sZ.to);
            GZ && QZ.push(Zf.of(GZ)), aZ = (GZ ? ZZ.lineBlockAt(GZ.to) : sZ).to + 1
          }
          return QZ.length && ZZ.dispatch({
            effects: yf(ZZ.state, QZ)
          }), !!QZ.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: ZZ => {
          let fZ = ZZ.state.field(af, !1);
          if (!fZ || !fZ.size) return !1;
          let QZ = [];
          return fZ.between(0, ZZ.state.doc.length, ((ZZ, fZ) => {
            QZ.push(ff.of({
              from: ZZ,
              to: fZ
            }))
          })), ZZ.dispatch({
            effects: QZ
          }), !0
        }
      }],
      gf = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      If = GZ.q.define({
        combine: ZZ => (0, GZ.O)(ZZ, gf)
      });

    function Cf(ZZ) {
      let fZ = [af, of];
      return ZZ && fZ.push(If.of(ZZ)), fZ
    }

    function Kf(ZZ, fZ) {
      let {
        state: QZ
      } = ZZ, aZ = QZ.facet(If), sZ = fZ => {
        let QZ = ZZ.lineBlockAt(ZZ.posAtDOM(fZ.target)),
          aZ = Gf(ZZ.state, QZ.from, QZ.to);
        aZ && ZZ.dispatch({
          effects: ff.of(aZ)
        }), fZ.preventDefault()
      };
      if (aZ.placeholderDOM) return aZ.placeholderDOM(ZZ, sZ, fZ);
      let GZ = document.createElement("span");
      return GZ.textContent = aZ.placeholderText, GZ.setAttribute("aria-label", QZ.phrase("folded code")), GZ.title = QZ.phrase("unfold"), GZ.className = "cm-foldPlaceholder", GZ.onclick = sZ, GZ
    }
    const vf = pZ.c.replace({
      widget: new class extends pZ.q {
        toDOM(ZZ) {
          return Kf(ZZ, null)
        }
      }
    });
    class uf extends pZ.q {
      constructor(ZZ) {
        super(), this.value = ZZ
      }
      eq(ZZ) {
        return this.value == ZZ.value
      }
      toDOM(ZZ) {
        return Kf(ZZ, this.value)
      }
    }
    const qf = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class zf extends pZ.l {
      constructor(ZZ, fZ) {
        super(), this.config = ZZ, this.open = fZ
      }
      eq(ZZ) {
        return this.config == ZZ.config && this.open == ZZ.open
      }
      toDOM(ZZ) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let fZ = document.createElement("span");
        return fZ.textContent = this.open ? this.config.openText : this.config.closedText, fZ.title = ZZ.state.phrase(this.open ? "Fold line" : "Unfold line"), fZ
      }
    }

    function hf() {
      let ZZ = {
          ...qf,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        fZ = new zf(ZZ, !0),
        QZ = new zf(ZZ, !1),
        aZ = pZ.m.fromClass(class {
          constructor(ZZ) {
            this.from = ZZ.viewport.from, this.markers = this.buildMarkers(ZZ)
          }
          update(fZ) {
            (fZ.docChanged || fZ.viewportChanged || fZ.startState.facet(SZ) != fZ.state.facet(SZ) || fZ.startState.field(af, !1) != fZ.state.field(af, !1) || uZ(fZ.startState) != uZ(fZ.state) || ZZ.foldingChanged(fZ)) && (this.markers = this.buildMarkers(fZ.view))
          }
          buildMarkers(ZZ) {
            let aZ = new GZ.A;
            for (let sZ of ZZ.viewportLineBlocks) {
              let GZ = Gf(ZZ.state, sZ.from, sZ.to) ? QZ : jZ(ZZ.state, sZ.from, sZ.to) ? fZ : null;
              GZ && aZ.add(sZ.from, sZ.from, GZ)
            }
            return aZ.finish()
          }
        }),
        {
          domEventHandlers: sZ
        } = ZZ;
      return [aZ, (0, pZ.D)({
        class: "cm-foldGutter",
        markers(ZZ) {
          var fZ;
          return (null === (fZ = ZZ.plugin(aZ)) || void 0 === fZ ? void 0 : fZ.markers) || GZ.B.empty
        },
        initialSpacer: () => new zf(ZZ, !1),
        domEventHandlers: {
          ...sZ,
          click: (ZZ, fZ, QZ) => {
            if (sZ.click && sZ.click(ZZ, fZ, QZ)) return !0;
            let aZ = Gf(ZZ.state, fZ.from, fZ.to);
            if (aZ) return ZZ.dispatch({
              effects: ff.of(aZ)
            }), !0;
            let GZ = jZ(ZZ.state, fZ.from, fZ.to);
            return !!GZ && (ZZ.dispatch({
              effects: Zf.of(GZ)
            }), !0)
          }
        }
      }), Cf()]
    }
    const of = pZ.i.baseTheme({
      ".cm-foldPlaceholder": {
        backgroundColor: "#eee",
        border: "1px solid #ddd",
        color: "#888",
        borderRadius: ".2em",
        margin: "0 1px",
        padding: "0 1px",
        cursor: "pointer"
      },
      ".cm-foldGutter span": {
        padding: "0 1px",
        cursor: "pointer"
      }
    });
    class nf {
      constructor(ZZ, fZ) {
        let QZ;

        function aZ(ZZ) {
          let fZ = rZ.d.newName();
          return (QZ || (QZ = Object.create(null)))["." + fZ] = ZZ, fZ
        }
        this.specs = ZZ;
        const sZ = "string" == typeof fZ.all ? fZ.all : fZ.all ? aZ(fZ.all) : void 0,
          GZ = fZ.scope;
        this.scope = GZ instanceof CZ ? ZZ => ZZ.prop(NZ) == GZ.data : GZ ? ZZ => ZZ == GZ : void 0, this.style = (0, yZ.j)(ZZ.map((ZZ => ({
          tag: ZZ.tag,
          class: ZZ.class || aZ(Object.assign({}, ZZ, {
            tag: null
          }))
        }))), {
          all: sZ
        }).style, this.module = QZ ? new rZ.d(QZ) : null, this.themeType = fZ.themeType
      }
      static define(ZZ, fZ) {
        return new nf(ZZ, fZ || {})
      }
    }
    const Jf = GZ.q.define(),
      bf = GZ.q.define({
        combine: ZZ => ZZ.length ? [ZZ[0]] : null
      });

    function Af(ZZ) {
      let fZ = ZZ.facet(Jf);
      return fZ.length ? fZ : ZZ.facet(bf)
    }

    function Wf(ZZ, fZ) {
      let QZ, aZ = [Lf];
      return ZZ instanceof nf && (ZZ.module && aZ.push(pZ.i.styleModule.of(ZZ.module)), QZ = ZZ.themeType), (null === fZ || void 0 === fZ ? void 0 : fZ.fallback) ? aZ.push(bf.of(ZZ)) : QZ ? aZ.push(Jf.computeN([pZ.i.darkTheme], (fZ => fZ.facet(pZ.i.darkTheme) == ("dark" == QZ) ? [ZZ] : []))) : aZ.push(Jf.of(ZZ)), aZ
    }
    class Sf {
      constructor(ZZ) {
        this.markCache = Object.create(null), this.tree = uZ(ZZ.state), this.ma = this.buildDeco(ZZ, Af(ZZ.state)), this.decoratedTo = ZZ.viewport.to
      }
      update(ZZ) {
        let fZ = uZ(ZZ.state),
          QZ = Af(ZZ.state),
          aZ = QZ != Af(ZZ.startState),
          {
            viewport: sZ
          } = ZZ.view,
          GZ = ZZ.changes.mapPos(this.decoratedTo, 1);
        fZ.length < sZ.to && !aZ && fZ.type == this.tree.type && GZ >= sZ.to ? (this.ma = this.ma.map(ZZ.changes), this.decoratedTo = GZ) : (fZ != this.tree || ZZ.viewportChanged || aZ) && (this.tree = fZ, this.ma = this.buildDeco(ZZ.view, QZ), this.decoratedTo = sZ.to)
      }
      buildDeco(ZZ, fZ) {
        if (!fZ || !this.tree.length) return pZ.c.none;
        let QZ = new GZ.A;
        for (let {
            from: aZ,
            to: sZ
          }
          of ZZ.ofZ)(0, yZ.c)(this.tree, fZ, ((ZZ, fZ, aZ) => {
          QZ.add(ZZ, fZ, this.markCache[aZ] || (this.markCache[aZ] = pZ.c.mark({
            class: aZ
          })))
        }), aZ, sZ);
        return QZ.finish()
      }
    }
    const Lf = GZ.w.high(pZ.m.fromClass(Sf, {
        ma: ZZ => ZZ.ma
      })),
      ef = nf.define([{
        tag: yZ.l.meta,
        color: "#404740"
      }, {
        tag: yZ.l.link,
        textDecoration: "underline"
      }, {
        tag: yZ.l.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: yZ.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: yZ.l.strong,
        fontWeight: "bold"
      }, {
        tag: yZ.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: yZ.l.keyword,
        color: "#708"
      }, {
        tag: [yZ.l.atom, yZ.l.bool, yZ.l.url, yZ.l.contentSeparator, yZ.l.labelName],
        color: "#219"
      }, {
        tag: [yZ.l.literal, yZ.l.inserted],
        color: "#164"
      }, {
        tag: [yZ.l.string, yZ.l.deleted],
        color: "#a11"
      }, {
        tag: [yZ.l.regexp, yZ.l.escape, yZ.l.special(yZ.l.string)],
        color: "#e40"
      }, {
        tag: yZ.l.definition(yZ.l.variableName),
        color: "#00f"
      }, {
        tag: yZ.l.local(yZ.l.variableName),
        color: "#30a"
      }, {
        tag: [yZ.l.typeName, yZ.l.namespace],
        color: "#085"
      }, {
        tag: yZ.l.className,
        color: "#167"
      }, {
        tag: [yZ.l.special(yZ.l.variableName), yZ.l.macroName],
        color: "#256"
      }, {
        tag: yZ.l.definition(yZ.l.propertyName),
        color: "#00c"
      }, {
        tag: yZ.l.comment,
        color: "#940"
      }, {
        tag: yZ.l.invalid,
        color: "#f00"
      }]),
      Mf = pZ.i.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      Xf = 1e4,
      df = "()[]{}",
      Ef = GZ.q.define({
        combine: ZZ => (0, GZ.O)(ZZ, {
          afterCursor: !0,
          brackets: df,
          maxScanDistance: Xf,
          renderMatch: Pf
        })
      }),
      tf = pZ.c.mark({
        class: "cm-matchingBracket"
      }),
      Hf = pZ.c.mark({
        class: "cm-nonmatchingBracket"
      });

    function Pf(ZZ) {
      let fZ = [],
        QZ = ZZ.matched ? tf : Hf;
      return fZ.push(QZ.range(ZZ.start.from, ZZ.start.to)), ZZ.end && fZ.push(QZ.range(ZZ.end.from, ZZ.end.to)), fZ
    }

    function Uf(ZZ) {
      let fZ = [],
        QZ = ZZ.facet(Ef);
      for (let aZ of ZZ.selection.PC) {
        if (!aZ.empty) continue;
        let sZ = Ff(ZZ, aZ.head, -1, QZ) || aZ.head > 0 && Ff(ZZ, aZ.head - 1, 1, QZ) || QZ.afterCursor && (Ff(ZZ, aZ.head, 1, QZ) || aZ.head < ZZ.doc.length && Ff(ZZ, aZ.head + 1, -1, QZ));
        sZ && (fZ = fZ.concat(QZ.renderMatch(sZ, ZZ)))
      }
      return pZ.c.set(fZ, !0)
    }
    const kf = [pZ.m.fromClass(class {
      constructor(ZZ) {
        this.paused = !1, this.ma = Uf(ZZ.state)
      }
      update(ZZ) {
        (ZZ.docChanged || ZZ.selectionSet || this.paused) && (ZZ.view.composing ? (this.ma = this.ma.map(ZZ.changes), this.paused = !0) : (this.ma = Uf(ZZ.state), this.paused = !1))
      }
    }, {
      ma: ZZ => ZZ.ma
    }), Mf];

    function Vf() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Ef.of(ZZ), kf]
    }
    const Df = new sZ.e;

    function Yf(ZZ, fZ, QZ) {
      let aZ = ZZ.prop(fZ < 0 ? sZ.e.openedBy : sZ.e.closedBy);
      if (aZ) return aZ;
      if (1 == ZZ.name.length) {
        let aZ = QZ.indexOf(ZZ.name);
        if (aZ > -1 && aZ % 2 == (fZ < 0 ? 1 : 0)) return [QZ[aZ + fZ]]
      }
      return null
    }

    function Of(ZZ) {
      let fZ = ZZ.type.prop(Df);
      return fZ ? fZ(ZZ.node) : ZZ
    }

    function Ff(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        sZ = aZ.maxScanDistance || Xf,
        GZ = aZ.brackets || df,
        pZ = uZ(ZZ),
        yZ = pZ.resolveInner(fZ, QZ);
      for (let rZ = yZ; rZ; rZ = rZ.parent) {
        let aZ = Yf(rZ.type, QZ, GZ);
        if (aZ && rZ.from < rZ.to) {
          let sZ = Of(rZ);
          if (sZ && (QZ > 0 ? fZ >= sZ.from && fZ < sZ.to : fZ > sZ.from && fZ <= sZ.to)) return Tf(ZZ, fZ, QZ, rZ, sZ, aZ, GZ)
        }
      }
      return function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
        if (QZ < 0 ? !fZ : fZ == ZZ.doc.length) return null;
        let yZ = QZ < 0 ? ZZ.sliceDoc(fZ - 1, fZ) : ZZ.sliceDoc(fZ, fZ + 1),
          rZ = pZ.indexOf(yZ);
        if (rZ < 0 || rZ % 2 == 0 != QZ > 0) return null;
        let NZ = {
            from: QZ < 0 ? fZ - 1 : fZ,
            to: QZ > 0 ? fZ + 1 : fZ
          },
          gZ = ZZ.doc.iterRange(fZ, QZ > 0 ? ZZ.doc.length : 0),
          IZ = 0;
        for (let CZ = 0; !gZ.next().done && CZ <= GZ;) {
          let ZZ = gZ.value;
          QZ < 0 && (CZ += ZZ.length);
          let GZ = fZ + CZ * QZ;
          for (let fZ = QZ > 0 ? 0 : ZZ.length - 1, yZ = QZ > 0 ? ZZ.length : -1; fZ != yZ; fZ += QZ) {
            let yZ = pZ.indexOf(ZZ[fZ]);
            if (!(yZ < 0 || aZ.resolveInner(GZ + fZ, 1).type != sZ))
              if (yZ % 2 == 0 == QZ > 0) IZ++;
              else {
                if (1 == IZ) return {
                  start: NZ,
                  end: {
                    from: GZ + fZ,
                    to: GZ + fZ + 1
                  },
                  matched: yZ >> 1 == rZ >> 1
                };
                IZ--
              }
          }
          QZ > 0 && (CZ += ZZ.length)
        }
        return gZ.done ? {
          start: NZ,
          matched: !1
        } : null
      }(ZZ, fZ, QZ, pZ, yZ.type, sZ, GZ)
    }

    function Tf(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      let yZ = aZ.parent,
        rZ = {
          from: sZ.from,
          to: sZ.to
        },
        NZ = 0,
        gZ = null === yZ || void 0 === yZ ? void 0 : yZ.cursor();
      if (gZ && (QZ < 0 ? gZ.childBefore(aZ.from) : gZ.childAfter(aZ.to)))
        do {
          if (QZ < 0 ? gZ.to <= aZ.from : gZ.from >= aZ.to) {
            if (0 == NZ && GZ.indexOf(gZ.type.name) > -1 && gZ.from < gZ.to) {
              let ZZ = Of(gZ);
              return {
                start: rZ,
                end: ZZ ? {
                  from: ZZ.from,
                  to: ZZ.to
                } : void 0,
                matched: !0
              }
            }
            if (Yf(gZ.type, QZ, pZ)) NZ++;
            else if (Yf(gZ.type, -QZ, pZ)) {
              if (0 == NZ) {
                let ZZ = Of(gZ);
                return {
                  start: rZ,
                  end: ZZ && ZZ.from < ZZ.to ? {
                    from: ZZ.from,
                    to: ZZ.to
                  } : void 0,
                  matched: !1
                }
              }
              NZ--
            }
          }
        } while (QZ < 0 ? gZ.prevSibling() : gZ.nextSibling());
      return {
        start: rZ,
        matched: !1
      }
    }
    const Rf = Object.create(null),
      mf = [sZ.j.none],
      lf = [],
      xf = Object.create(null),
      wf = Object.create(null);
    for (let [ZQ, fQ] of [
        ["variable", "variableName"],
        ["variable-2", "variableName.special"],
        ["string-2", "string.special"],
        ["def", "variableName.definition"],
        ["tag", "tagName"],
        ["attribute", "attributeName"],
        ["type", "typeName"],
        ["builtin", "variableName.standard"],
        ["qualifier", "modifier"],
        ["error", "invalid"],
        ["header", "heading"],
        ["property", "propertyName"]
      ]) wf[ZQ] = Bf(Rf, fQ);

    function jf(ZZ, fZ) {
      lf.indexOf(ZZ) > -1 || (lf.push(ZZ), console.warn(fZ))
    }

    function Bf(ZZ, fZ) {
      let QZ = [];
      for (let sZ of fZ.split(" ")) {
        let fZ = [];
        for (let QZ of sZ.split(".")) {
          let aZ = ZZ[QZ] || yZ.l[QZ];
          aZ ? "function" == typeof aZ ? fZ.length ? fZ = fZ.map(aZ) : jf(QZ, `Modifier ${QZ} used at start of tag`) : fZ.length ? jf(QZ, `Tag ${QZ} used as modifier`) : fZ = Array.isArray(aZ) ? aZ : [aZ] : jf(QZ, `Unknown highlighting tag ${QZ}`)
        }
        for (let ZZ of fZ) QZ.push(ZZ)
      }
      if (!QZ.length) return 0;
      let aZ = fZ.replace(/ /g, "_"),
        GZ = aZ + " " + QZ.map((ZZ => ZZ.id)),
        pZ = xf[GZ];
      if (pZ) return pZ.id;
      let rZ = xf[GZ] = sZ.j.define({
        id: mf.length,
        name: aZ,
        props: [(0, yZ.f)({
          [aZ]: QZ
        })]
      });
      return mf.push(rZ), rZ.id
    }
    pZ.g.RTL, pZ.g.LTR
  },
  55158: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => oZ,
      d: () => bZ
    });
    var aZ = QZ(55104),
      sZ = QZ(55100),
      GZ = QZ(55121);
    class pZ {
      constructor(ZZ, fZ, QZ) {
        this.from = ZZ, this.to = fZ, this.diagnostic = QZ
      }
    }
    class yZ {
      constructor(ZZ, fZ, QZ) {
        this.diagnostics = ZZ, this.panel = fZ, this.selected = QZ
      }
      static init(ZZ, fZ, QZ) {
        let GZ = QZ.facet(JZ).markerFilter;
        GZ && (ZZ = GZ(ZZ, QZ));
        let pZ = ZZ.slice().sort(((ZZ, fZ) => ZZ.from - fZ.from || ZZ.to - fZ.to)),
          NZ = new sZ.A,
          gZ = [],
          IZ = 0,
          CZ = QZ.doc.iter(),
          KZ = 0,
          vZ = QZ.doc.length;
        for (let sZ = 0;;) {
          let ZZ, fZ, QZ = sZ == pZ.length ? null : pZ[sZ];
          if (!QZ && !gZ.length) break;
          if (gZ.length) ZZ = IZ, fZ = gZ.reduce(((ZZ, fZ) => Math.min(ZZ, fZ.to)), QZ && QZ.from > ZZ ? QZ.from : 1e8);
          else {
            if (ZZ = QZ.from, ZZ > vZ) break;
            fZ = QZ.to, gZ.push(QZ), sZ++
          }
          for (; sZ < pZ.length;) {
            let QZ = pZ[sZ];
            if (QZ.from != ZZ || !(QZ.to > QZ.from || QZ.to == ZZ)) {
              fZ = Math.min(QZ.from, fZ);
              break
            }
            gZ.push(QZ), sZ++, fZ = Math.min(QZ.to, fZ)
          }
          fZ = Math.min(fZ, vZ);
          let GZ = !1;
          if (gZ.some((QZ => QZ.from == ZZ && (QZ.to == fZ || fZ == vZ))) && (GZ = ZZ == fZ, !GZ && fZ - ZZ < 10)) {
            let QZ = ZZ - (KZ + CZ.value.length);
            QZ > 0 && (CZ.next(QZ), KZ = ZZ);
            for (let aZ = ZZ;;) {
              if (aZ >= fZ) {
                GZ = !0;
                break
              }
              if (!CZ.lineBreak && KZ + CZ.value.length > aZ) break;
              aZ = KZ + CZ.value.length, KZ += CZ.value.length, CZ.next()
            }
          }
          let yZ = tZ(gZ);
          if (GZ) NZ.add(ZZ, ZZ, aZ.c.widget({
            widget: new SZ(yZ),
            diagnostics: gZ.slice()
          }));
          else {
            let QZ = gZ.reduce(((ZZ, fZ) => fZ.markClass ? ZZ + " " + fZ.markClass : ZZ), "");
            NZ.add(ZZ, fZ, aZ.c.mark({
              class: "cm-lintRange cm-lintRange-" + yZ + QZ,
              diagnostics: gZ.slice(),
              inclusiveEnd: gZ.some((ZZ => ZZ.to > fZ))
            }))
          }
          if (IZ = fZ, IZ == vZ) break;
          for (let aZ = 0; aZ < gZ.length; aZ++) gZ[aZ].to <= IZ && gZ.splice(aZ--, 1)
        }
        let uZ = NZ.finish();
        return new yZ(uZ, fZ, rZ(uZ))
      }
    }

    function rZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        aZ = null;
      return ZZ.between(QZ, 1e9, ((ZZ, QZ, sZ) => {
        let {
          spec: GZ
        } = sZ;
        if (!(fZ && GZ.diagnostics.indexOf(fZ) < 0))
          if (aZ) {
            if (GZ.diagnostics.indexOf(aZ.diagnostic) < 0) return !1;
            aZ = new pZ(aZ.from, QZ, aZ.diagnostic)
          } else aZ = new pZ(ZZ, QZ, fZ || GZ.diagnostics[0])
      })), aZ
    }

    function NZ(ZZ, fZ) {
      let QZ = fZ.pos,
        aZ = fZ.end || QZ,
        sZ = ZZ.state.facet(JZ).hideOn(ZZ, QZ, aZ);
      if (null != sZ) return sZ;
      let GZ = ZZ.startState.doc.lineAt(fZ.pos);
      return !(!ZZ.effects.some((ZZ => ZZ.is(IZ))) && !ZZ.changes.touchesRange(GZ.from, Math.max(GZ.to, aZ)))
    }

    function gZ(ZZ, fZ) {
      return ZZ.field(vZ, !1) ? fZ : fZ.concat(sZ.E.appendConfig.of(iZ))
    }
    const IZ = sZ.E.define(),
      CZ = sZ.E.define(),
      KZ = sZ.E.define(),
      vZ = sZ.G.define({
        create: () => new yZ(aZ.c.none, null, null),
        update(ZZ, fZ) {
          if (fZ.docChanged && ZZ.diagnostics.size) {
            let QZ = ZZ.diagnostics.map(fZ.changes),
              aZ = null,
              sZ = ZZ.panel;
            if (ZZ.selected) {
              let sZ = fZ.changes.mapPos(ZZ.selected.from, 1);
              aZ = rZ(QZ, ZZ.selected.diagnostic, sZ) || rZ(QZ, null, sZ)
            }!QZ.size && sZ && fZ.state.facet(JZ).autoPanel && (sZ = null), ZZ = new yZ(QZ, sZ, aZ)
          }
          for (let QZ of fZ.effects)
            if (QZ.is(IZ)) {
              let aZ = fZ.state.facet(JZ).autoPanel ? QZ.value.length ? eZ.open : null : ZZ.panel;
              ZZ = yZ.init(QZ.value, aZ, fZ.state)
            } else QZ.is(CZ) ? ZZ = new yZ(ZZ.diagnostics, QZ.value ? eZ.open : null, ZZ.selected) : QZ.is(KZ) && (ZZ = new yZ(ZZ.diagnostics, ZZ.panel, QZ.value));
          return ZZ
        },
        provide: ZZ => [aZ.jb.from(ZZ, (ZZ => ZZ.panel)), aZ.i.ma.from(ZZ, (ZZ => ZZ.diagnostics))]
      });
    const uZ = aZ.c.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function qZ(ZZ, fZ, QZ) {
      let aZ, {
          diagnostics: sZ
        } = ZZ.state.field(vZ),
        GZ = -1,
        pZ = -1;
      sZ.between(fZ - (QZ < 0 ? 1 : 0), fZ + (QZ > 0 ? 1 : 0), ((ZZ, sZ, yZ) => {
        let {
          spec: rZ
        } = yZ;
        if (fZ >= ZZ && fZ <= sZ && (ZZ == sZ || (fZ > ZZ || QZ > 0) && (fZ < sZ || QZ < 0))) return aZ = rZ.diagnostics, GZ = ZZ, pZ = sZ, !1
      }));
      let yZ = ZZ.state.facet(JZ).tooltipFilter;
      return aZ && yZ && (aZ = yZ(aZ, ZZ.state)), aZ ? {
        pos: GZ,
        end: pZ,
        above: ZZ.state.doc.lineAt(GZ).to < pZ,
        create: () => ({
          dom: zZ(ZZ, aZ)
        })
      } : null
    }

    function zZ(ZZ, fZ) {
      return (0, GZ.d)("ul", {
        class: "cm-tooltip-lint"
      }, fZ.map((fZ => WZ(ZZ, fZ, !1))))
    }
    const hZ = ZZ => {
        let fZ = ZZ.state.field(vZ, !1);
        return !(!fZ || !fZ.panel) && (ZZ.dispatch({
          effects: CZ.of(!1)
        }), !0)
      },
      oZ = [{
        key: "Mod-Shift-m",
        run: ZZ => {
          let fZ = ZZ.state.field(vZ, !1);
          fZ && fZ.panel || ZZ.dispatch({
            effects: gZ(ZZ.state, [CZ.of(!0)])
          });
          let QZ = (0, aZ.z)(ZZ, eZ.open);
          return QZ && QZ.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: ZZ => {
          let fZ = ZZ.state.field(vZ, !1);
          if (!fZ) return !1;
          let QZ = ZZ.state.selection.main,
            aZ = rZ(fZ.diagnostics, null, QZ.to + 1);
          return !(!aZ && (aZ = rZ(fZ.diagnostics, null, 0), !aZ || aZ.from == QZ.from && aZ.to == QZ.to)) && (ZZ.dispatch({
            selection: {
              anchor: aZ.from,
              head: aZ.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      nZ = aZ.m.fromClass(class {
        constructor(ZZ) {
          this.view = ZZ, this.timeout = -1, this.set = !0;
          let {
            delay: fZ
          } = ZZ.state.facet(JZ);
          this.lintTime = Date.now() + fZ, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, fZ)
        }
        run() {
          clearTimeout(this.timeout);
          let ZZ = Date.now();
          if (ZZ < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - ZZ);
          else {
            this.set = !1;
            let {
              state: ZZ
            } = this.view, {
              sources: fZ
            } = ZZ.facet(JZ);
            fZ.length && function(ZZ, fZ, QZ) {
              let aZ = [],
                sZ = -1;
              for (let GZ of ZZ) GZ.then((QZ => {
                aZ.push(QZ), clearTimeout(sZ), aZ.length == ZZ.length ? fZ(aZ) : sZ = setTimeout((() => fZ(aZ)), 200)
              }), QZ)
            }(fZ.map((ZZ => Promise.resolve(ZZ(this.view)))), (fZ => {
              this.view.state.doc == ZZ.doc && this.view.dispatch(function(ZZ, fZ) {
                return {
                  effects: gZ(ZZ, [IZ.of(fZ)])
                }
              }(this.view.state, fZ.reduce(((ZZ, fZ) => ZZ.concat(fZ)))))
            }), (ZZ => {
              (0, aZ.W)(this.view.state, ZZ)
            }))
          }
        }
        update(ZZ) {
          let fZ = ZZ.state.facet(JZ);
          (ZZ.docChanged || fZ != ZZ.startState.facet(JZ) || fZ.needsRefresh && fZ.needsRefresh(ZZ)) && (this.lintTime = Date.now() + fZ.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, fZ.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const JZ = sZ.q.define({
      combine: ZZ => ({
        sources: ZZ.map((ZZ => ZZ.source)).filter((ZZ => null != ZZ)),
        ...(0, sZ.O)(ZZ.map((ZZ => ZZ.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: cZ,
          tooltipFilter: cZ,
          needsRefresh: (ZZ, fZ) => ZZ ? fZ ? QZ => ZZ(QZ) || fZ(QZ) : ZZ : fZ,
          hideOn: (ZZ, fZ) => ZZ ? fZ ? (QZ, aZ, sZ) => ZZ(QZ, aZ, sZ) || fZ(QZ, aZ, sZ) : ZZ : fZ,
          autoPanel: (ZZ, fZ) => ZZ || fZ
        })
      })
    });

    function cZ(ZZ, fZ) {
      return ZZ ? fZ ? (QZ, aZ) => fZ(ZZ(QZ, aZ), aZ) : ZZ : fZ
    }

    function bZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [JZ.of({
        source: ZZ,
        config: fZ
      }), nZ, iZ]
    }

    function AZ(ZZ) {
      let fZ = [];
      if (ZZ) ZZ: for (let {
          name: QZ
        }
        of ZZ) {
        for (let ZZ = 0; ZZ < QZ.length; ZZ++) {
          let aZ = QZ[ZZ];
          if (/[a-zA-Z]/.test(aZ) && !fZ.some((ZZ => ZZ.toLowerCase() == aZ.toLowerCase()))) {
            fZ.push(aZ);
            continue ZZ
          }
        }
        fZ.push("")
      }
      return fZ
    }

    function WZ(ZZ, fZ, QZ) {
      var aZ;
      let sZ = QZ ? AZ(fZ.actions) : [];
      return (0, GZ.d)("li", {
        class: "cm-diagnostic cm-diagnostic-" + fZ.severity
      }, (0, GZ.d)("span", {
        class: "cm-diagnosticText"
      }, fZ.renderMessage ? fZ.renderMessage(ZZ) : fZ.message), null === (aZ = fZ.actions) || void 0 === aZ ? void 0 : aZ.map(((QZ, aZ) => {
        let pZ = !1,
          yZ = aZ => {
            if (aZ.preventDefault(), pZ) return;
            pZ = !0;
            let sZ = rZ(ZZ.state.field(vZ).diagnostics, fZ);
            sZ && QZ.apply(ZZ, sZ.from, sZ.to)
          },
          {
            name: NZ
          } = QZ,
          gZ = sZ[aZ] ? NZ.indexOf(sZ[aZ]) : -1,
          IZ = gZ < 0 ? NZ : [NZ.slice(0, gZ), (0, GZ.d)("u", NZ.slice(gZ, gZ + 1)), NZ.slice(gZ + 1)],
          CZ = QZ.markClass ? " " + QZ.markClass : "";
        return (0, GZ.d)("button", {
          type: "button",
          class: "cm-diagnosticAction" + CZ,
          onclick: yZ,
          onmousedown: yZ,
          "aria-label": ` Action: ${NZ}${gZ<0?"":` (access key "${sZ[aZ]})"`}.`
        }, IZ)
      })), fZ.source && (0, GZ.d)("div", {
        class: "cm-diagnosticSource"
      }, fZ.source))
    }
    class SZ extends aZ.q {
      constructor(ZZ) {
        super(), this.sev = ZZ
      }
      eq(ZZ) {
        return ZZ.sev == this.sev
      }
      toDOM() {
        return (0, GZ.d)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class LZ {
      constructor(ZZ, fZ) {
        this.diagnostic = fZ, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = WZ(ZZ, fZ, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class eZ {
      constructor(ZZ) {
        this.view = ZZ, this.items = [];
        this.list = (0, GZ.d)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: fZ => {
            if (!(fZ.ctrlKey || fZ.altKey || fZ.metaKey)) {
              if (27 == fZ.keyCode) hZ(this.view), this.view.focus();
              else if (38 == fZ.keyCode || 33 == fZ.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == fZ.keyCode || 34 == fZ.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == fZ.keyCode) this.moveSelection(0);
              else if (35 == fZ.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == fZ.keyCode) this.view.focus();
              else {
                if (!(fZ.keyCode >= 65 && fZ.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: QZ
                  } = this.items[this.selectedIndex], aZ = AZ(QZ.actions);
                  for (let sZ = 0; sZ < aZ.length; sZ++)
                    if (aZ[sZ].toUpperCase().charCodeAt(0) == fZ.keyCode) {
                      let fZ = rZ(this.view.state.field(vZ).diagnostics, QZ);
                      fZ && QZ.actions[sZ].apply(ZZ, fZ.from, fZ.to)
                    }
                }
              }
              fZ.preventDefault()
            }
          },
          onclick: ZZ => {
            for (let fZ = 0; fZ < this.items.length; fZ++) this.items[fZ].dom.contains(ZZ.target) && this.moveSelection(fZ)
          }
        }), this.dom = (0, GZ.d)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, GZ.d)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => hZ(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let ZZ = this.view.state.field(vZ).selected;
        if (!ZZ) return -1;
        for (let fZ = 0; fZ < this.items.length; fZ++)
          if (this.items[fZ].diagnostic == ZZ.diagnostic) return fZ;
        return -1
      }
      update() {
        let {
          diagnostics: ZZ,
          selected: fZ
        } = this.view.state.field(vZ), QZ = 0, aZ = !1, sZ = null, GZ = new Set;
        for (ZZ.between(0, this.view.state.doc.length, ((ZZ, pZ, yZ) => {
            let {
              spec: rZ
            } = yZ;
            for (let NZ of rZ.diagnostics) {
              if (GZ.has(NZ)) continue;
              GZ.add(NZ);
              let ZZ, pZ = -1;
              for (let fZ = QZ; fZ < this.items.length; fZ++)
                if (this.items[fZ].diagnostic == NZ) {
                  pZ = fZ;
                  break
                } pZ < 0 ? (ZZ = new LZ(this.view, NZ), this.items.splice(QZ, 0, ZZ), aZ = !0) : (ZZ = this.items[pZ], pZ > QZ && (this.items.splice(QZ, pZ - QZ), aZ = !0)), fZ && ZZ.diagnostic == fZ.diagnostic ? ZZ.dom.hasAttribute("aria-selected") || (ZZ.dom.setAttribute("aria-selected", "true"), sZ = ZZ) : ZZ.dom.hasAttribute("aria-selected") && ZZ.dom.removeAttribute("aria-selected"), QZ++
            }
          })); QZ < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) aZ = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new LZ(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), aZ = !0), sZ ? (this.list.setAttribute("aria-activedescendant", sZ.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: sZ.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: ZZ => {
            let {
              sel: fZ,
              panel: QZ
            } = ZZ, aZ = QZ.height / this.list.offsetHeight;
            fZ.top < QZ.top ? this.list.scrollTop -= (QZ.top - fZ.top) / aZ : fZ.bottom > QZ.bottom && (this.list.scrollTop += (fZ.bottom - QZ.bottom) / aZ)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), aZ && this.sync()
      }
      sync() {
        let ZZ = this.list.firstChild;

        function fZ() {
          let fZ = ZZ;
          ZZ = fZ.nextSibling, fZ.remove()
        }
        for (let QZ of this.items)
          if (QZ.dom.parentNode == this.list) {
            for (; ZZ != QZ.dom;) fZ();
            ZZ = QZ.dom.nextSibling
          } else this.list.insertBefore(QZ.dom, ZZ);
        for (; ZZ;) fZ()
      }
      moveSelection(ZZ) {
        if (this.selectedIndex < 0) return;
        let fZ = rZ(this.view.state.field(vZ).diagnostics, this.items[ZZ].diagnostic);
        fZ && this.view.dispatch({
          selection: {
            anchor: fZ.from,
            head: fZ.to
          },
          scrollIntoView: !0,
          effects: KZ.of(fZ)
        })
      }
      static open(ZZ) {
        return new eZ(ZZ)
      }
    }

    function MZ(ZZ) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(ZZ)}</svg>')`
    }

    function XZ(ZZ) {
      return MZ(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${ZZ}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const dZ = aZ.i.baseTheme({
      ".cm-diagnostic": {
        padding: "3px 6px 3px 8px",
        marginLeft: "-1px",
        display: "block",
        whiteSpace: "pre-wrap"
      },
      ".cm-diagnostic-error": {
        borderLeft: "5px solid #d11"
      },
      ".cm-diagnostic-warning": {
        borderLeft: "5px solid orange"
      },
      ".cm-diagnostic-info": {
        borderLeft: "5px solid #999"
      },
      ".cm-diagnostic-hint": {
        borderLeft: "5px solid #66d"
      },
      ".cm-diagnosticAction": {
        font: "inherit",
        border: "none",
        padding: "2px 4px",
        backgroundColor: "#444",
        color: "white",
        borderRadius: "3px",
        marginLeft: "8px",
        cursor: "pointer"
      },
      ".cm-diagnosticSource": {
        fontSize: "70%",
        opacity: .7
      },
      ".cm-lintRange": {
        backgroundPosition: "left bottom",
        backgroundRepeat: "repeat-x",
        paddingBottom: "0.7px"
      },
      ".cm-lintRange-error": {
        backgroundImage: XZ("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: XZ("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: XZ("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: XZ("#66d")
      },
      ".cm-lintRange-active": {
        backgroundColor: "#ffdd9980"
      },
      ".cm-tooltip-lint": {
        padding: 0,
        margin: 0
      },
      ".cm-lintPoint": {
        position: "relative",
        "&:after": {
          content: '""',
          position: "absolute",
          bottom: 0,
          left: "-2px",
          borderLeft: "3px solid transparent",
          borderRight: "3px solid transparent",
          borderBottom: "4px solid #d11"
        }
      },
      ".cm-lintPoint-warning": {
        "&:after": {
          borderBottomColor: "orange"
        }
      },
      ".cm-lintPoint-info": {
        "&:after": {
          borderBottomColor: "#999"
        }
      },
      ".cm-lintPoint-hint": {
        "&:after": {
          borderBottomColor: "#66d"
        }
      },
      ".cm-panel.cm-panel-lint": {
        position: "relative",
        "& ul": {
          maxHeight: "100px",
          overflowY: "auto",
          "& [aria-selected]": {
            backgroundColor: "#ddd",
            "& u": {
              textDecoration: "underline"
            }
          },
          "&:focus [aria-selected]": {
            background_fallback: "#bdf",
            backgroundColor: "Highlight",
            color_fallback: "white",
            color: "HighlightText"
          },
          "& u": {
            textDecoration: "none"
          },
          padding: 0,
          margin: 0
        },
        "& [name=close]": {
          position: "absolute",
          top: "0",
          right: "2px",
          background: "inherit",
          border: "none",
          font: "inherit",
          padding: 0,
          margin: 0
        }
      },
      "&dark .cm-lintRange-active": {
        backgroundColor: "#86714a80"
      },
      "&dark .cm-panel.cm-panel-lint ul": {
        "& [aria-selected]": {
          backgroundColor: "#2e343e"
        }
      }
    });

    function EZ(ZZ) {
      return "error" == ZZ ? 4 : "warning" == ZZ ? 3 : "info" == ZZ ? 2 : 1
    }

    function tZ(ZZ) {
      let fZ = "hint",
        QZ = 1;
      for (let aZ of ZZ) {
        let ZZ = EZ(aZ.severity);
        ZZ > QZ && (QZ = ZZ, fZ = aZ.severity)
      }
      return fZ
    }
    aZ.l;
    const iZ = [vZ, aZ.i.ma.compute([vZ], (ZZ => {
      let {
        selected: fZ,
        panel: QZ
      } = ZZ.field(vZ);
      return fZ && QZ && fZ.from != fZ.to ? aZ.c.set([uZ.range(fZ.from, fZ.to)]) : aZ.c.none
    })), (0, aZ.Q)(qZ, {
      hideOn: NZ
    }), dZ]
  },
  55156: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => jZ,
      e: () => zZ,
      h: () => BZ
    });
    var aZ = QZ(55104),
      sZ = QZ(55100),
      GZ = QZ(55121);
    const pZ = "function" == typeof String.prototype.normalize ? ZZ => ZZ.normalize("NFKD") : ZZ => ZZ;
    class yZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : ZZ.length,
          sZ = arguments.length > 4 ? arguments[4] : void 0,
          GZ = arguments.length > 5 ? arguments[5] : void 0;
        this.test = GZ, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = ZZ.iterRange(QZ, aZ), this.bufferStart = QZ, this.normalize = sZ ? ZZ => sZ(pZ(ZZ)) : pZ, this.query = this.normalize(fZ)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, sZ.L)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let ZZ = this.peek();
          if (ZZ < 0) return this.done = !0, this;
          let fZ = (0, sZ.$)(ZZ),
            QZ = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, sZ.N)(ZZ);
          let aZ = this.normalize(fZ);
          if (aZ.length)
            for (let sZ = 0, GZ = QZ;; sZ++) {
              let ZZ = aZ.charCodeAt(sZ),
                pZ = this.match(ZZ, GZ, this.bufferPos + this.bufferStart);
              if (sZ == aZ.length - 1) {
                if (pZ) return this.value = pZ, this;
                break
              }
              GZ == QZ && sZ < fZ.length && fZ.charCodeAt(sZ) == ZZ && GZ++
            }
        }
      }
      match(ZZ, fZ, QZ) {
        let aZ = null;
        for (let sZ = 0; sZ < this.matches.length; sZ += 2) {
          let fZ = this.matches[sZ],
            GZ = !1;
          this.query.charCodeAt(fZ) == ZZ && (fZ == this.query.length - 1 ? aZ = {
            from: this.matches[sZ + 1],
            to: QZ
          } : (this.matches[sZ]++, GZ = !0)), GZ || (this.matches.splice(sZ, 2), sZ -= 2)
        }
        return this.query.charCodeAt(0) == ZZ && (1 == this.query.length ? aZ = {
          from: fZ,
          to: QZ
        } : this.matches.push(1, fZ)), aZ && this.test && !this.test(aZ.from, aZ.to, this.buffer, this.bufferStart) && (aZ = null), aZ
      }
    }
    "undefined" != typeof Symbol && (yZ.prototype[Symbol.iterator] = function() {
      return this
    });
    const rZ = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      NZ = "gm" + (null == /x/.unicode ? "" : "u");
    class gZ {
      constructor(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ZZ.length;
        if (this.text = ZZ, this.to = sZ, this.curLine = "", this.done = !1, this.value = rZ, /\\[sWDnr]|\n|\r|\[\^/.test(fZ)) return new KZ(ZZ, fZ, QZ, aZ, sZ);
        this.re = new RegExp(fZ, NZ + ((null === QZ || void 0 === QZ ? void 0 : QZ.ignoreCase) ? "i" : "")), this.test = null === QZ || void 0 === QZ ? void 0 : QZ.test, this.iter = ZZ.iter();
        let GZ = ZZ.lineAt(aZ);
        this.curLineStart = GZ.from, this.matchPos = vZ(ZZ, aZ), this.getLine(this.curLineStart)
      }
      getLine(ZZ) {
        this.iter.next(ZZ), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let ZZ = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = ZZ;
          let fZ = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (fZ) {
            let QZ = this.curLineStart + fZ.index,
              aZ = QZ + fZ[0].length;
            if (this.matchPos = vZ(this.text, aZ + (QZ == aZ ? 1 : 0)), QZ == this.curLineStart + this.curLine.length && this.nextLine(), (QZ < aZ || QZ > this.value.to) && (!this.test || this.test(QZ, aZ, fZ))) return this.value = {
              from: QZ,
              to: aZ,
              match: fZ
            }, this;
            ZZ = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), ZZ = 0
          }
        }
      }
    }
    const IZ = new WeakMap;
    class CZ {
      constructor(ZZ, fZ) {
        this.from = ZZ, this.text = fZ
      }
      get to() {
        return this.from + this.text.length
      }
      static get(ZZ, fZ, QZ) {
        let aZ = IZ.get(ZZ);
        if (!aZ || aZ.from >= QZ || aZ.to <= fZ) {
          let aZ = new CZ(fZ, ZZ.sliceString(fZ, QZ));
          return IZ.set(ZZ, aZ), aZ
        }
        if (aZ.from == fZ && aZ.to == QZ) return aZ;
        let {
          text: sZ,
          from: GZ
        } = aZ;
        return GZ > fZ && (sZ = ZZ.sliceString(fZ, GZ) + sZ, GZ = fZ), aZ.to < QZ && (sZ += ZZ.sliceString(aZ.to, QZ)), IZ.set(ZZ, new CZ(GZ, sZ)), new CZ(fZ, sZ.slice(fZ - GZ, QZ - GZ))
      }
    }
    class KZ {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.text = ZZ, this.to = sZ, this.done = !1, this.value = rZ, this.matchPos = vZ(ZZ, aZ), this.re = new RegExp(fZ, NZ + ((null === QZ || void 0 === QZ ? void 0 : QZ.ignoreCase) ? "i" : "")), this.test = null === QZ || void 0 === QZ ? void 0 : QZ.test, this.flat = CZ.get(ZZ, aZ, this.chunkEnd(aZ + 5e3))
      }
      chunkEnd(ZZ) {
        return ZZ >= this.to ? this.to : this.text.lineAt(ZZ).to
      }
      next() {
        for (;;) {
          let ZZ = this.re.lastIndex = this.matchPos - this.flat.from,
            fZ = this.re.exec(this.flat.text);
          if (fZ && !fZ[0] && fZ.index == ZZ && (this.re.lastIndex = ZZ + 1, fZ = this.re.exec(this.flat.text)), fZ) {
            let ZZ = this.flat.from + fZ.index,
              QZ = ZZ + fZ[0].length;
            if ((this.flat.to >= this.to || fZ.index + fZ[0].length <= this.flat.text.length - 10) && (!this.test || this.test(ZZ, QZ, fZ))) return this.value = {
              from: ZZ,
              to: QZ,
              match: fZ
            }, this.matchPos = vZ(this.text, QZ + (ZZ == QZ ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = CZ.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function vZ(ZZ, fZ) {
      if (fZ >= ZZ.length) return fZ;
      let QZ, aZ = ZZ.lineAt(fZ);
      for (; fZ < aZ.to && (QZ = aZ.text.charCodeAt(fZ - aZ.from)) >= 56320 && QZ < 57344;) fZ++;
      return fZ
    }
    "undefined" != typeof Symbol && (gZ.prototype[Symbol.iterator] = KZ.prototype[Symbol.iterator] = function() {
      return this
    });
    const uZ = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      qZ = sZ.q.define({
        combine: ZZ => (0, sZ.O)(ZZ, uZ, {
          highlightWordAroundCursor: (ZZ, fZ) => ZZ || fZ,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function zZ(ZZ) {
      let fZ = [cZ, JZ];
      return ZZ && fZ.push(qZ.of(ZZ)), fZ
    }
    const hZ = aZ.c.mark({
        class: "cm-selectionMatch"
      }),
      oZ = aZ.c.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function nZ(ZZ, fZ, QZ, aZ) {
      return (0 == QZ || ZZ(fZ.sliceDoc(QZ - 1, QZ)) != sZ.h.Word) && (aZ == fZ.doc.length || ZZ(fZ.sliceDoc(aZ, aZ + 1)) != sZ.h.Word)
    }
    const JZ = aZ.m.fromClass(class {
        constructor(ZZ) {
          this.ma = this.getDeco(ZZ)
        }
        update(ZZ) {
          (ZZ.selectionSet || ZZ.docChanged || ZZ.viewportChanged) && (this.ma = this.getDeco(ZZ.view))
        }
        getDeco(ZZ) {
          let fZ = ZZ.state.facet(qZ),
            {
              state: QZ
            } = ZZ,
            GZ = QZ.selection;
          if (GZ.PC.length > 1) return aZ.c.none;
          let pZ, rZ = GZ.main,
            NZ = null;
          if (rZ.empty) {
            if (!fZ.highlightWordAroundCursor) return aZ.c.none;
            let ZZ = QZ.wordAt(rZ.head);
            if (!ZZ) return aZ.c.none;
            NZ = QZ.charCategorizer(rZ.head), pZ = QZ.sliceDoc(ZZ.from, ZZ.to)
          } else {
            let ZZ = rZ.to - rZ.from;
            if (ZZ < fZ.minSelectionLength || ZZ > 200) return aZ.c.none;
            if (fZ.wholeWords) {
              if (pZ = QZ.sliceDoc(rZ.from, rZ.to), NZ = QZ.charCategorizer(rZ.head), !nZ(NZ, QZ, rZ.from, rZ.to) || ! function(ZZ, fZ, QZ, aZ) {
                  return ZZ(fZ.sliceDoc(QZ, QZ + 1)) == sZ.h.Word && ZZ(fZ.sliceDoc(aZ - 1, aZ)) == sZ.h.Word
                }(NZ, QZ, rZ.from, rZ.to)) return aZ.c.none
            } else if (pZ = QZ.sliceDoc(rZ.from, rZ.to), !pZ) return aZ.c.none
          }
          let gZ = [];
          for (let sZ of ZZ.ofZ) {
            let ZZ = new yZ(QZ.doc, pZ, sZ.from, sZ.to);
            for (; !ZZ.next().done;) {
              let {
                from: sZ,
                to: GZ
              } = ZZ.value;
              if ((!NZ || nZ(NZ, QZ, sZ, GZ)) && (rZ.empty && sZ <= rZ.from && GZ >= rZ.to ? gZ.push(oZ.range(sZ, GZ)) : (sZ >= rZ.to || GZ <= rZ.from) && gZ.push(hZ.range(sZ, GZ)), gZ.length > fZ.maxMatches)) return aZ.c.none
            }
          }
          return aZ.c.set(gZ)
        }
      }, {
        ma: ZZ => ZZ.ma
      }),
      cZ = aZ.i.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const bZ = sZ.q.define({
      combine: ZZ => (0, sZ.O)(ZZ, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: ZZ => new Zf(ZZ),
        scrollToMatch: ZZ => aZ.i.scrollIntoView(ZZ)
      })
    });
    class AZ {
      constructor(ZZ) {
        this.search = ZZ.search, this.caseSensitive = !!ZZ.caseSensitive, this.literal = !!ZZ.literal, this.regexp = !!ZZ.regexp, this.replace = ZZ.replace || "", this.valid = !!this.search && (!this.regexp || function(ZZ) {
          try {
            return new RegExp(ZZ, NZ), !0
          } catch (fZ) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!ZZ.wholeWord, this.test = ZZ.test
      }
      unquote(ZZ) {
        return this.literal ? ZZ : ZZ.replace(/\\([nrt\\])/g, ((ZZ, fZ) => "n" == fZ ? "\n" : "r" == fZ ? "\r" : "t" == fZ ? "\t" : "\\"))
      }
      eq(ZZ) {
        return this.search == ZZ.search && this.replace == ZZ.replace && this.caseSensitive == ZZ.caseSensitive && this.regexp == ZZ.regexp && this.wholeWord == ZZ.wholeWord && this.test == ZZ.test
      }
      create() {
        return this.regexp ? new dZ(this) : new LZ(this)
      }
      getCursor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          QZ = arguments.length > 2 ? arguments[2] : void 0,
          aZ = ZZ.doc ? ZZ : sZ.n.create({
            doc: ZZ
          });
        return null == QZ && (QZ = aZ.doc.length), this.regexp ? eZ(this, aZ, fZ, QZ) : SZ(this, aZ, fZ, QZ)
      }
    }
    class WZ {
      constructor(ZZ) {
        this.spec = ZZ
      }
    }

    function SZ(ZZ, fZ, QZ, aZ) {
      let GZ;
      var pZ, rZ;
      return ZZ.wholeWord && (pZ = fZ.doc, rZ = fZ.charCategorizer(fZ.selection.main.head), GZ = (ZZ, fZ, QZ, aZ) => ((aZ > ZZ || aZ + QZ.length < fZ) && (aZ = Math.max(0, ZZ - 2), QZ = pZ.sliceString(aZ, Math.min(pZ.length, fZ + 2))), (rZ(MZ(QZ, ZZ - aZ)) != sZ.h.Word || rZ(XZ(QZ, ZZ - aZ)) != sZ.h.Word) && (rZ(XZ(QZ, fZ - aZ)) != sZ.h.Word || rZ(MZ(QZ, fZ - aZ)) != sZ.h.Word))), ZZ.test && (GZ = function(ZZ, fZ, QZ) {
        return (aZ, sZ, GZ, pZ) => {
          if (QZ && !QZ(aZ, sZ, GZ, pZ)) return !1;
          let yZ = aZ >= pZ && sZ <= pZ + GZ.length ? GZ.slice(aZ - pZ, sZ - pZ) : fZ.doc.sliceString(aZ, sZ);
          return ZZ(yZ, fZ, aZ, sZ)
        }
      }(ZZ.test, fZ, GZ)), new yZ(fZ.doc, ZZ.unquoted, QZ, aZ, ZZ.caseSensitive ? void 0 : ZZ => ZZ.toLowerCase(), GZ)
    }
    class LZ extends WZ {
      constructor(ZZ) {
        super(ZZ)
      }
      nextMatch(ZZ, fZ, QZ) {
        let aZ = SZ(this.spec, ZZ, QZ, ZZ.doc.length).nextOverlapping();
        if (aZ.done) {
          let QZ = Math.min(ZZ.doc.length, fZ + this.spec.unquoted.length);
          aZ = SZ(this.spec, ZZ, 0, QZ).nextOverlapping()
        }
        return aZ.done || aZ.value.from == fZ && aZ.value.to == QZ ? null : aZ.value
      }
      prevMatchInRange(ZZ, fZ, QZ) {
        for (let aZ = QZ;;) {
          let QZ = Math.max(fZ, aZ - 1e4 - this.spec.unquoted.length),
            sZ = SZ(this.spec, ZZ, QZ, aZ),
            GZ = null;
          for (; !sZ.nextOverlapping().done;) GZ = sZ.value;
          if (GZ) return GZ;
          if (QZ == fZ) return null;
          aZ -= 1e4
        }
      }
      prevMatch(ZZ, fZ, QZ) {
        let aZ = this.prevMatchInRange(ZZ, 0, fZ);
        return aZ || (aZ = this.prevMatchInRange(ZZ, Math.max(0, QZ - this.spec.unquoted.length), ZZ.doc.length)), !aZ || aZ.from == fZ && aZ.to == QZ ? null : aZ
      }
      getReplacement(ZZ) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(ZZ, fZ) {
        let QZ = SZ(this.spec, ZZ, 0, ZZ.doc.length),
          aZ = [];
        for (; !QZ.next().done;) {
          if (aZ.length >= fZ) return null;
          aZ.push(QZ.value)
        }
        return aZ
      }
      highlight(ZZ, fZ, QZ, aZ) {
        let sZ = SZ(this.spec, ZZ, Math.max(0, fZ - this.spec.unquoted.length), Math.min(QZ + this.spec.unquoted.length, ZZ.doc.length));
        for (; !sZ.next().done;) aZ(sZ.value.from, sZ.value.to)
      }
    }

    function eZ(ZZ, fZ, QZ, aZ) {
      let GZ;
      var pZ;
      return ZZ.wholeWord && (pZ = fZ.charCategorizer(fZ.selection.main.head), GZ = (ZZ, fZ, QZ) => !QZ[0].length || (pZ(MZ(QZ.input, QZ.index)) != sZ.h.Word || pZ(XZ(QZ.input, QZ.index)) != sZ.h.Word) && (pZ(XZ(QZ.input, QZ.index + QZ[0].length)) != sZ.h.Word || pZ(MZ(QZ.input, QZ.index + QZ[0].length)) != sZ.h.Word)), ZZ.test && (GZ = function(ZZ, fZ, QZ) {
        return (aZ, sZ, GZ) => (!QZ || QZ(aZ, sZ, GZ)) && ZZ(GZ[0], fZ, aZ, sZ)
      }(ZZ.test, fZ, GZ)), new gZ(fZ.doc, ZZ.search, {
        ignoreCase: !ZZ.caseSensitive,
        test: GZ
      }, QZ, aZ)
    }

    function MZ(ZZ, fZ) {
      return ZZ.slice((0, sZ.T)(ZZ, fZ, !1), fZ)
    }

    function XZ(ZZ, fZ) {
      return ZZ.slice(fZ, (0, sZ.T)(ZZ, fZ))
    }
    class dZ extends WZ {
      nextMatch(ZZ, fZ, QZ) {
        let aZ = eZ(this.spec, ZZ, QZ, ZZ.doc.length).next();
        return aZ.done && (aZ = eZ(this.spec, ZZ, 0, fZ).next()), aZ.done ? null : aZ.value
      }
      prevMatchInRange(ZZ, fZ, QZ) {
        for (let aZ = 1;; aZ++) {
          let sZ = Math.max(fZ, QZ - 1e4 * aZ),
            GZ = eZ(this.spec, ZZ, sZ, QZ),
            pZ = null;
          for (; !GZ.next().done;) pZ = GZ.value;
          if (pZ && (sZ == fZ || pZ.from > sZ + 10)) return pZ;
          if (sZ == fZ) return null
        }
      }
      prevMatch(ZZ, fZ, QZ) {
        return this.prevMatchInRange(ZZ, 0, fZ) || this.prevMatchInRange(ZZ, QZ, ZZ.doc.length)
      }
      getReplacement(ZZ) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((fZ, QZ) => {
          if ("&" == QZ) return ZZ.match[0];
          if ("$" == QZ) return "$";
          for (let aZ = QZ.length; aZ > 0; aZ--) {
            let fZ = +QZ.slice(0, aZ);
            if (fZ > 0 && fZ < ZZ.match.length) return ZZ.match[fZ] + QZ.slice(aZ)
          }
          return fZ
        }))
      }
      matchAll(ZZ, fZ) {
        let QZ = eZ(this.spec, ZZ, 0, ZZ.doc.length),
          aZ = [];
        for (; !QZ.next().done;) {
          if (aZ.length >= fZ) return null;
          aZ.push(QZ.value)
        }
        return aZ
      }
      highlight(ZZ, fZ, QZ, aZ) {
        let sZ = eZ(this.spec, ZZ, Math.max(0, fZ - 250), Math.min(QZ + 250, ZZ.doc.length));
        for (; !sZ.next().done;) aZ(sZ.value.from, sZ.value.to)
      }
    }
    const EZ = sZ.E.define(),
      tZ = sZ.E.define(),
      iZ = sZ.G.define({
        create: ZZ => new HZ(mZ(ZZ).create(), null),
        update(ZZ, fZ) {
          for (let QZ of fZ.effects) QZ.is(EZ) ? ZZ = new HZ(QZ.value.create(), ZZ.panel) : QZ.is(tZ) && (ZZ = new HZ(ZZ.query, QZ.value ? RZ : null));
          return ZZ
        },
        provide: ZZ => aZ.jb.from(ZZ, (ZZ => ZZ.panel))
      });
    class HZ {
      constructor(ZZ, fZ) {
        this.query = ZZ, this.panel = fZ
      }
    }
    const PZ = aZ.c.mark({
        class: "cm-searchMatch"
      }),
      UZ = aZ.c.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      kZ = aZ.m.fromClass(class {
        constructor(ZZ) {
          this.view = ZZ, this.ma = this.highlight(ZZ.state.field(iZ))
        }
        update(ZZ) {
          let fZ = ZZ.state.field(iZ);
          (fZ != ZZ.startState.field(iZ) || ZZ.docChanged || ZZ.selectionSet || ZZ.viewportChanged) && (this.ma = this.highlight(fZ))
        }
        highlight(ZZ) {
          let {
            query: fZ,
            panel: QZ
          } = ZZ;
          if (!QZ || !fZ.spec.valid) return aZ.c.none;
          let {
            view: GZ
          } = this, pZ = new sZ.A;
          for (let aZ = 0, sZ = GZ.ofZ, yZ = sZ.length; aZ < yZ; aZ++) {
            let {
              from: ZZ,
              to: QZ
            } = sZ[aZ];
            for (; aZ < yZ - 1 && QZ > sZ[aZ + 1].from - 500;) QZ = sZ[++aZ].to;
            fZ.highlight(GZ.state, ZZ, QZ, ((ZZ, fZ) => {
              let QZ = GZ.state.selection.PC.some((QZ => QZ.from == ZZ && QZ.to == fZ));
              pZ.add(ZZ, fZ, QZ ? UZ : PZ)
            }))
          }
          return pZ.finish()
        }
      }, {
        ma: ZZ => ZZ.ma
      });

    function VZ(ZZ) {
      return fZ => {
        let QZ = fZ.state.field(iZ, !1);
        return QZ && QZ.query.spec.valid ? ZZ(fZ, QZ) : wZ(fZ)
      }
    }
    const DZ = VZ(((ZZ, fZ) => {
        let {
          query: QZ
        } = fZ, {
          to: aZ
        } = ZZ.state.selection.main, GZ = QZ.nextMatch(ZZ.state, aZ, aZ);
        if (!GZ) return !1;
        let pZ = sZ.k.single(GZ.from, GZ.to),
          yZ = ZZ.state.facet(bZ);
        return ZZ.dispatch({
          selection: pZ,
          effects: [sf(ZZ, GZ), yZ.scrollToMatch(pZ.main, ZZ)],
          userEvent: "select.search"
        }), xZ(ZZ), !0
      })),
      YZ = VZ(((ZZ, fZ) => {
        let {
          query: QZ
        } = fZ, {
          state: aZ
        } = ZZ, {
          from: GZ
        } = aZ.selection.main, pZ = QZ.prevMatch(aZ, GZ, GZ);
        if (!pZ) return !1;
        let yZ = sZ.k.single(pZ.from, pZ.to),
          rZ = ZZ.state.facet(bZ);
        return ZZ.dispatch({
          selection: yZ,
          effects: [sf(ZZ, pZ), rZ.scrollToMatch(yZ.main, ZZ)],
          userEvent: "select.search"
        }), xZ(ZZ), !0
      })),
      OZ = VZ(((ZZ, fZ) => {
        let {
          query: QZ
        } = fZ, aZ = QZ.matchAll(ZZ.state, 1e3);
        return !(!aZ || !aZ.length) && (ZZ.dispatch({
          selection: sZ.k.create(aZ.map((ZZ => sZ.k.range(ZZ.from, ZZ.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      FZ = VZ(((ZZ, fZ) => {
        let {
          query: QZ
        } = fZ, {
          state: GZ
        } = ZZ, {
          from: pZ,
          to: yZ
        } = GZ.selection.main;
        if (GZ.readOnly) return !1;
        let rZ = QZ.nextMatch(GZ, pZ, pZ);
        if (!rZ) return !1;
        let NZ, gZ, IZ = rZ,
          CZ = [],
          KZ = [];
        IZ.from == pZ && IZ.to == yZ && (gZ = GZ.toText(QZ.getReplacement(IZ)), CZ.push({
          from: IZ.from,
          to: IZ.to,
          insert: gZ
        }), IZ = QZ.nextMatch(GZ, IZ.from, IZ.to), KZ.push(aZ.i.announce.of(GZ.phrase("replaced match on line $", GZ.doc.lineAt(pZ).number) + ".")));
        let vZ = ZZ.state.changes(CZ);
        return IZ && (NZ = sZ.k.single(IZ.from, IZ.to).map(vZ), KZ.push(sf(ZZ, IZ)), KZ.push(GZ.facet(bZ).scrollToMatch(NZ.main, ZZ))), ZZ.dispatch({
          changes: vZ,
          selection: NZ,
          effects: KZ,
          userEvent: "input.replace"
        }), !0
      })),
      TZ = VZ(((ZZ, fZ) => {
        let {
          query: QZ
        } = fZ;
        if (ZZ.state.readOnly) return !1;
        let sZ = QZ.matchAll(ZZ.state, 1e9).map((ZZ => {
          let {
            from: fZ,
            to: aZ
          } = ZZ;
          return {
            from: fZ,
            to: aZ,
            insert: QZ.getReplacement(ZZ)
          }
        }));
        if (!sZ.length) return !1;
        let GZ = ZZ.state.phrase("replaced $ matches", sZ.length) + ".";
        return ZZ.dispatch({
          changes: sZ,
          effects: aZ.i.announce.of(GZ),
          userEvent: "input.replace.all"
        }), !0
      }));

    function RZ(ZZ) {
      return ZZ.state.facet(bZ).createPanel(ZZ)
    }

    function mZ(ZZ, fZ) {
      var QZ, aZ, sZ, GZ, pZ;
      let yZ = ZZ.selection.main,
        rZ = yZ.empty || yZ.to > yZ.from + 100 ? "" : ZZ.sliceDoc(yZ.from, yZ.to);
      if (fZ && !rZ) return fZ;
      let NZ = ZZ.facet(bZ);
      return new AZ({
        search: (null !== (QZ = null === fZ || void 0 === fZ ? void 0 : fZ.literal) && void 0 !== QZ ? QZ : NZ.literal) ? rZ : rZ.replace(/\n/g, "\\n"),
        caseSensitive: null !== (aZ = null === fZ || void 0 === fZ ? void 0 : fZ.caseSensitive) && void 0 !== aZ ? aZ : NZ.caseSensitive,
        literal: null !== (sZ = null === fZ || void 0 === fZ ? void 0 : fZ.literal) && void 0 !== sZ ? sZ : NZ.literal,
        regexp: null !== (GZ = null === fZ || void 0 === fZ ? void 0 : fZ.regexp) && void 0 !== GZ ? GZ : NZ.regexp,
        wholeWord: null !== (pZ = null === fZ || void 0 === fZ ? void 0 : fZ.wholeWord) && void 0 !== pZ ? pZ : NZ.wholeWord
      })
    }

    function lZ(ZZ) {
      let fZ = (0, aZ.z)(ZZ, RZ);
      return fZ && fZ.dom.querySelector("[main-field]")
    }

    function xZ(ZZ) {
      let fZ = lZ(ZZ);
      fZ && fZ == ZZ.root.activeElement && fZ.select()
    }
    const wZ = ZZ => {
        let fZ = ZZ.state.field(iZ, !1);
        if (fZ && fZ.panel) {
          let QZ = lZ(ZZ);
          if (QZ && QZ != ZZ.root.activeElement) {
            let aZ = mZ(ZZ.state, fZ.query.spec);
            aZ.valid && ZZ.dispatch({
              effects: EZ.of(aZ)
            }), QZ.focus(), QZ.select()
          }
        } else ZZ.dispatch({
          effects: [tZ.of(!0), fZ ? EZ.of(mZ(ZZ.state, fZ.query.spec)) : sZ.E.appendConfig.of(pf)]
        });
        return !0
      },
      jZ = ZZ => {
        let fZ = ZZ.state.field(iZ, !1);
        if (!fZ || !fZ.panel) return !1;
        let QZ = (0, aZ.z)(ZZ, RZ);
        return QZ && QZ.dom.contains(ZZ.root.activeElement) && ZZ.focus(), ZZ.dispatch({
          effects: tZ.of(!1)
        }), !0
      },
      BZ = [{
        key: "Mod-f",
        run: wZ,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: DZ,
        shift: YZ,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: DZ,
        shift: YZ,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: jZ,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ, aZ = fZ.selection;
          if (aZ.PC.length > 1 || aZ.main.empty) return !1;
          let {
            from: GZ,
            to: pZ
          } = aZ.main, rZ = [], NZ = 0;
          for (let gZ = new yZ(fZ.doc, fZ.sliceDoc(GZ, pZ)); !gZ.next().done;) {
            if (rZ.length > 1e3) return !1;
            gZ.value.from == GZ && (NZ = rZ.length), rZ.push(sZ.k.range(gZ.value.from, gZ.value.to))
          }
          return QZ(fZ.update({
            selection: sZ.k.create(rZ, NZ),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: ZZ => {
          let {
            state: fZ
          } = ZZ, QZ = String(fZ.doc.lineAt(ZZ.state.selection.main.head).number), {
            close: GZ,
            result: pZ
          } = (0, aZ.fb)(ZZ, {
            label: fZ.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: QZ
            },
            focus: !0,
            submitLabel: fZ.phrase("go")
          });
          return pZ.then((QZ => {
            let pZ = QZ && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(QZ.elements.line.value);
            if (!pZ) return void ZZ.dispatch({
              effects: GZ
            });
            let yZ = fZ.doc.lineAt(fZ.selection.main.head),
              [, rZ, NZ, gZ, IZ] = pZ,
              CZ = gZ ? +gZ.slice(1) : 0,
              KZ = NZ ? +NZ : yZ.number;
            if (NZ && IZ) {
              let ZZ = KZ / 100;
              rZ && (ZZ = ZZ * ("-" == rZ ? -1 : 1) + yZ.number / fZ.doc.lines), KZ = Math.round(fZ.doc.lines * ZZ)
            } else NZ && rZ && (KZ = KZ * ("-" == rZ ? -1 : 1) + yZ.number);
            let vZ = fZ.doc.line(Math.max(1, Math.min(fZ.doc.lines, KZ))),
              uZ = sZ.k.cursor(vZ.from + Math.max(0, Math.min(CZ, vZ.length)));
            ZZ.dispatch({
              effects: [GZ, aZ.i.scrollIntoView(uZ.from, {
                y: "center"
              })],
              selection: uZ
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ, {
            PC: GZ
          } = fZ.selection;
          if (GZ.some((ZZ => ZZ.from === ZZ.to))) return (ZZ => {
            let {
              state: fZ,
              dispatch: QZ
            } = ZZ, {
              selection: aZ
            } = fZ, GZ = sZ.k.create(aZ.PC.map((ZZ => fZ.wordAt(ZZ.head) || sZ.k.cursor(ZZ.head))), aZ.mainIndex);
            return !GZ.eq(aZ) && (QZ(fZ.update({
              selection: GZ
            })), !0)
          })({
            state: fZ,
            dispatch: QZ
          });
          let pZ = fZ.sliceDoc(GZ[0].from, GZ[0].to);
          if (fZ.selection.PC.some((ZZ => fZ.sliceDoc(ZZ.from, ZZ.to) != pZ))) return !1;
          let rZ = function(ZZ, fZ) {
            let {
              main: QZ,
              PC: aZ
            } = ZZ.selection, sZ = ZZ.wordAt(QZ.head), GZ = sZ && sZ.from == QZ.from && sZ.to == QZ.to;
            for (let pZ = !1, rZ = new yZ(ZZ.doc, fZ, aZ[aZ.length - 1].to);;) {
              if (rZ.next(), !rZ.done) {
                if (pZ && aZ.some((ZZ => ZZ.from == rZ.value.from))) continue;
                if (GZ) {
                  let fZ = ZZ.wordAt(rZ.value.from);
                  if (!fZ || fZ.from != rZ.value.from || fZ.to != rZ.value.to) continue
                }
                return rZ.value
              }
              if (pZ) return null;
              rZ = new yZ(ZZ.doc, fZ, 0, Math.max(0, aZ[aZ.length - 1].from - 1)), pZ = !0
            }
          }(fZ, pZ);
          return !!rZ && (QZ(fZ.update({
            selection: fZ.selection.addRange(sZ.k.range(rZ.from, rZ.to), !1),
            effects: aZ.i.scrollIntoView(rZ.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class Zf {
      constructor(ZZ) {
        this.view = ZZ;
        let fZ = this.query = ZZ.state.field(iZ).query.spec;

        function QZ(ZZ, fZ, QZ) {
          return (0, GZ.d)("button", {
            class: "cm-button",
            name: ZZ,
            onclick: fZ,
            type: "button"
          }, QZ)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, GZ.d)("input", {
          value: fZ.search,
          placeholder: ff(ZZ, "Find"),
          "aria-label": ff(ZZ, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, GZ.d)("input", {
          value: fZ.replace,
          placeholder: ff(ZZ, "Replace"),
          "aria-label": ff(ZZ, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, GZ.d)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: fZ.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, GZ.d)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: fZ.regexp,
          onchange: this.commit
        }), this.wordField = (0, GZ.d)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: fZ.wholeWord,
          onchange: this.commit
        }), this.dom = (0, GZ.d)("div", {
          onkeydown: ZZ => this.keydown(ZZ),
          class: "cm-search"
        }, [this.searchField, QZ("next", (() => DZ(ZZ)), [ff(ZZ, "next")]), QZ("prev", (() => YZ(ZZ)), [ff(ZZ, "previous")]), QZ("select", (() => OZ(ZZ)), [ff(ZZ, "all")]), (0, GZ.d)("label", null, [this.caseField, ff(ZZ, "match case")]), (0, GZ.d)("label", null, [this.reField, ff(ZZ, "regexp")]), (0, GZ.d)("label", null, [this.wordField, ff(ZZ, "by word")]), ...ZZ.state.readOnly ? [] : [(0, GZ.d)("br"), this.replaceField, QZ("replace", (() => FZ(ZZ)), [ff(ZZ, "replace")]), QZ("replaceAll", (() => TZ(ZZ)), [ff(ZZ, "replace all")])], (0, GZ.d)("button", {
          name: "close",
          onclick: () => jZ(ZZ),
          "aria-label": ff(ZZ, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let ZZ = new AZ({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        ZZ.eq(this.query) || (this.query = ZZ, this.view.dispatch({
          effects: EZ.of(ZZ)
        }))
      }
      keydown(ZZ) {
        (0, aZ.db)(this.view, ZZ, "search-panel") ? ZZ.preventDefault(): 13 == ZZ.keyCode && ZZ.target == this.searchField ? (ZZ.preventDefault(), (ZZ.shiftKey ? YZ : DZ)(this.view)) : 13 == ZZ.keyCode && ZZ.target == this.replaceField && (ZZ.preventDefault(), FZ(this.view))
      }
      update(ZZ) {
        for (let fZ of ZZ.transactions)
          for (let ZZ of fZ.effects) ZZ.is(EZ) && !ZZ.value.eq(this.query) && this.setQuery(ZZ.value)
      }
      setQuery(ZZ) {
        this.query = ZZ, this.searchField.value = ZZ.search, this.replaceField.value = ZZ.replace, this.caseField.checked = ZZ.caseSensitive, this.reField.checked = ZZ.regexp, this.wordField.checked = ZZ.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(bZ).top
      }
    }

    function ff(ZZ, fZ) {
      return ZZ.state.phrase(fZ)
    }
    const Qf = 30,
      af = /[\s\.,:;?!]/;

    function sf(ZZ, fZ) {
      let {
        from: QZ,
        to: sZ
      } = fZ, GZ = ZZ.state.doc.lineAt(QZ), pZ = ZZ.state.doc.lineAt(sZ).to, yZ = Math.max(GZ.from, QZ - Qf), rZ = Math.min(pZ, sZ + Qf), NZ = ZZ.state.sliceDoc(yZ, rZ);
      if (yZ != GZ.from)
        for (let aZ = 0; aZ < Qf; aZ++)
          if (!af.test(NZ[aZ + 1]) && af.test(NZ[aZ])) {
            NZ = NZ.slice(aZ);
            break
          } if (rZ != pZ)
        for (let aZ = NZ.length - 1; aZ > NZ.length - Qf; aZ--)
          if (!af.test(NZ[aZ - 1]) && af.test(NZ[aZ])) {
            NZ = NZ.slice(0, aZ);
            break
          } return aZ.i.announce.of(`${ZZ.state.phrase("current match")}. ${NZ} ${ZZ.state.phrase("on line")} ${GZ.number}.`)
    }
    const Gf = aZ.i.baseTheme({
        ".cm-panel.cm-search": {
          padding: "2px 6px 4px",
          position: "relative",
          "& [name=close]": {
            position: "absolute",
            top: "0",
            right: "4px",
            backgroundColor: "inherit",
            border: "none",
            font: "inherit",
            padding: 0,
            margin: 0
          },
          "& input, & button, & label": {
            margin: ".2em .6em .2em 0"
          },
          "& input[type=checkbox]": {
            marginRight: ".2em"
          },
          "& label": {
            fontSize: "80%",
            whiteSpace: "pre"
          }
        },
        "&light .cm-searchMatch": {
          backgroundColor: "#ffff0054"
        },
        "&dark .cm-searchMatch": {
          backgroundColor: "#00ffff8a"
        },
        "&light .cm-searchMatch-selected": {
          backgroundColor: "#ff6a0054"
        },
        "&dark .cm-searchMatch-selected": {
          backgroundColor: "#ff00ff8a"
        }
      }),
      pf = [iZ, sZ.w.low(kZ), Gf]
  },
  55104: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => dZ,
      g: () => Nf,
      i: () => es,
      l: () => gp,
      m: () => jf,
      q: () => MZ,
      r: () => tG,
      v: () => fG,
      w: () => gG,
      z: () => fp,
      A: () => jG,
      D: () => qp,
      K: () => cG,
      H: () => Hp,
      M: () => hG,
      Q: () => wG,
      U: () => Us,
      V: () => dp,
      W: () => mf,
      Z: () => SG,
      ab: () => XG,
      db: () => Ds,
      fb: () => pp,
      jb: () => Gp,
      lb: () => FG
    });
    for (var aZ = QZ(55100), sZ = QZ(55113), GZ = {
        8: "Backspace",
        9: "Tab",
        10: "Enter",
        12: "NumLock",
        13: "Enter",
        16: "Shift",
        17: "Control",
        18: "Alt",
        20: "CapsLock",
        27: "Escape",
        32: " ",
        33: "PageUp",
        34: "PageDown",
        35: "End",
        36: "Home",
        37: "ArrowLeft",
        38: "ArrowUp",
        39: "ArrowRight",
        40: "ArrowDown",
        44: "PrintScreen",
        45: "Insert",
        46: "Delete",
        59: ";",
        61: "=",
        91: "Meta",
        92: "Meta",
        106: "*",
        107: "+",
        108: ",",
        109: "-",
        110: ".",
        111: "/",
        144: "NumLock",
        145: "ScrollLock",
        160: "Shift",
        161: "Shift",
        162: "Control",
        163: "Control",
        164: "Alt",
        165: "Alt",
        173: "-",
        186: ";",
        187: "=",
        188: ",",
        189: "-",
        190: ".",
        191: "/",
        192: "`",
        219: "[",
        220: "\\",
        221: "]",
        222: "'"
      }, pZ = {
        48: ")",
        49: "!",
        50: "@",
        51: "#",
        52: "$",
        53: "%",
        54: "^",
        55: "&",
        56: "*",
        57: "(",
        59: ":",
        61: "+",
        173: "_",
        186: ":",
        187: "+",
        188: "<",
        189: "_",
        190: ">",
        191: "?",
        192: "~",
        219: "{",
        220: "|",
        221: "}",
        222: '"'
      }, yZ = "undefined" != typeof navigator && /Mac/.test(navigator.platform), rZ = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), NZ = 0; NZ < 10; NZ++) GZ[48 + NZ] = GZ[96 + NZ] = String(NZ);
    for (NZ = 1; NZ <= 24; NZ++) GZ[NZ + 111] = "F" + NZ;
    for (NZ = 65; NZ <= 90; NZ++) GZ[NZ] = String.fromCharCode(NZ + 32), pZ[NZ] = String.fromCharCode(NZ);
    for (var gZ in GZ) pZ.hasOwnProperty(gZ) || (pZ[gZ] = GZ[gZ]);
    var IZ = QZ(55121);
    let CZ = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      KZ = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const vZ = /Edge\/(\d+)/.exec(CZ.userAgent),
      uZ = /MSIE \d/.test(CZ.userAgent),
      qZ = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(CZ.userAgent),
      zZ = !!(uZ || qZ || vZ),
      hZ = !zZ && /gecko\/(\d+)/i.test(CZ.userAgent),
      oZ = !zZ && /Chrome\/(\d+)/.exec(CZ.userAgent),
      nZ = "webkitFontSmoothing" in KZ.documentElement.style,
      JZ = !zZ && /Apple Computer/.test(CZ.vendor),
      cZ = JZ && (/Mobile\/\w+/.test(CZ.userAgent) || CZ.maxTouchPoints > 2);
    var bZ = {
      mac: cZ || /Mac/.test(CZ.platform),
      windows: /Win/.test(CZ.platform),
      linux: /Linux|X11/.test(CZ.platform),
      ie: zZ,
      ie_version: uZ ? KZ.documentMode || 6 : qZ ? +qZ[1] : vZ ? +vZ[1] : 0,
      gecko: hZ,
      gecko_version: hZ ? +(/Firefox\/(\d+)/.exec(CZ.userAgent) || [0, 0])[1] : 0,
      chrome: !!oZ,
      chrome_version: oZ ? +oZ[1] : 0,
      ios: cZ,
      android: /Android\b/.test(CZ.userAgent),
      webkit: nZ,
      webkit_version: nZ ? +(/\bAppleWebKit\/(\d+)/.exec(CZ.userAgent) || [0, 0])[1] : 0,
      safari: JZ,
      safari_version: JZ ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(CZ.userAgent) || [0, 0])[1] : 0,
      tabSize: null != KZ.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function AZ(ZZ, fZ) {
      for (let QZ in ZZ) "class" == QZ && fZ.class ? fZ.class += " " + ZZ.class : "style" == QZ && fZ.style ? fZ.style += ";" + ZZ.style : fZ[QZ] = ZZ[QZ];
      return fZ
    }
    const WZ = Object.create(null);

    function SZ(ZZ, fZ, QZ) {
      if (ZZ == fZ) return !0;
      ZZ || (ZZ = WZ), fZ || (fZ = WZ);
      let aZ = Object.keys(ZZ),
        sZ = Object.keys(fZ);
      if (aZ.length - (QZ && aZ.indexOf(QZ) > -1 ? 1 : 0) != sZ.length - (QZ && sZ.indexOf(QZ) > -1 ? 1 : 0)) return !1;
      for (let GZ of aZ)
        if (GZ != QZ && (-1 == sZ.indexOf(GZ) || ZZ[GZ] !== fZ[GZ])) return !1;
      return !0
    }

    function LZ(ZZ, fZ, QZ) {
      let aZ = !1;
      if (fZ)
        for (let sZ in fZ) QZ && sZ in QZ || (aZ = !0, "style" == sZ ? ZZ.style.cssText = "" : ZZ.removeAttribute(sZ));
      if (QZ)
        for (let sZ in QZ) fZ && fZ[sZ] == QZ[sZ] || (aZ = !0, "style" == sZ ? ZZ.style.cssText = QZ[sZ] : ZZ.setAttribute(sZ, QZ[sZ]));
      return aZ
    }

    function eZ(ZZ) {
      let fZ = Object.create(null);
      for (let QZ = 0; QZ < ZZ.attributes.length; QZ++) {
        let aZ = ZZ.attributes[QZ];
        fZ[aZ.name] = aZ.value
      }
      return fZ
    }
    class MZ {
      eq(ZZ) {
        return !1
      }
      updateDOM(ZZ, fZ, QZ) {
        return !1
      }
      compare(ZZ) {
        return this == ZZ || this.constructor == ZZ.constructor && this.eq(ZZ)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(ZZ) {
        return !0
      }
      coordsAt(ZZ, fZ, QZ) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(ZZ) {}
    }
    var XZ = function(ZZ) {
      return ZZ[ZZ.Text = 0] = "Text", ZZ[ZZ.WidgetBefore = 1] = "WidgetBefore", ZZ[ZZ.WidgetAfter = 2] = "WidgetAfter", ZZ[ZZ.WidgetRange = 3] = "WidgetRange", ZZ
    }(XZ || (XZ = {}));
    class dZ extends aZ.C {
      constructor(ZZ, fZ, QZ, aZ) {
        super(), this.startSide = ZZ, this.endSide = fZ, this.widget = QZ, this.spec = aZ
      }
      get heightRelevant() {
        return !1
      }
      static mark(ZZ) {
        return new EZ(ZZ)
      }
      static widget(ZZ) {
        let fZ = Math.max(-1e4, Math.min(1e4, ZZ.side || 0)),
          QZ = !!ZZ.block;
        return fZ += QZ && !ZZ.inlineOrder ? fZ > 0 ? 3e8 : -4e8 : fZ > 0 ? 1e8 : -1e8, new iZ(ZZ, fZ, fZ, QZ, ZZ.widget || null, !1)
      }
      static replace(ZZ) {
        let fZ, QZ, aZ = !!ZZ.block;
        if (ZZ.isBlockGap) fZ = -5e8, QZ = 4e8;
        else {
          let {
            start: sZ,
            end: GZ
          } = HZ(ZZ, aZ);
          fZ = (sZ ? aZ ? -3e8 : -1 : 5e8) - 1, QZ = 1 + (GZ ? aZ ? 2e8 : 1 : -6e8)
        }
        return new iZ(ZZ, fZ, QZ, aZ, ZZ.widget || null, !0)
      }
      static line(ZZ) {
        return new tZ(ZZ)
      }
      static set(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return aZ.B.of(ZZ, fZ)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    dZ.none = aZ.B.empty;
    class EZ extends dZ {
      constructor(ZZ) {
        let {
          start: fZ,
          end: QZ
        } = HZ(ZZ);
        super(fZ ? -1 : 5e8, QZ ? 1 : -6e8, null, ZZ), this.tagName = ZZ.tagName || "span", this.attrs = ZZ.class && ZZ.attributes ? AZ(ZZ.attributes, {
          class: ZZ.class
        }) : ZZ.class ? {
          class: ZZ.class
        } : ZZ.attributes || WZ
      }
      eq(ZZ) {
        return this == ZZ || ZZ instanceof EZ && this.tagName == ZZ.tagName && SZ(this.attrs, ZZ.attrs)
      }
      range(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ;
        if (ZZ >= fZ) throw new RangeError("Mark decorations may not be empty");
        return super.range(ZZ, fZ)
      }
    }
    EZ.prototype.point = !1;
    class tZ extends dZ {
      constructor(ZZ) {
        super(-2e8, -2e8, null, ZZ)
      }
      eq(ZZ) {
        return ZZ instanceof tZ && this.spec.class == ZZ.spec.class && SZ(this.spec.attributes, ZZ.spec.attributes)
      }
      range(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ;
        if (fZ != ZZ) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(ZZ, fZ)
      }
    }
    tZ.prototype.mapMode = aZ.u.TrackBefore, tZ.prototype.point = !0;
    class iZ extends dZ {
      constructor(ZZ, fZ, QZ, sZ, GZ, pZ) {
        super(fZ, QZ, GZ, ZZ), this.block = sZ, this.isReplace = pZ, this.mapMode = sZ ? fZ <= 0 ? aZ.u.TrackBefore : aZ.u.TrackAfter : aZ.u.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? XZ.WidgetRange : this.startSide <= 0 ? XZ.WidgetBefore : XZ.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(ZZ) {
        return ZZ instanceof iZ && (fZ = this.widget, QZ = ZZ.widget, fZ == QZ || !!(fZ && QZ && fZ.compare(QZ))) && this.block == ZZ.block && this.startSide == ZZ.startSide && this.endSide == ZZ.endSide;
        var fZ, QZ
      }
      range(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ZZ;
        if (this.isReplace && (ZZ > fZ || ZZ == fZ && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && fZ != ZZ) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(ZZ, fZ)
      }
    }

    function HZ(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: QZ,
          inclusiveEnd: aZ
        } = ZZ;
      return null == QZ && (QZ = ZZ.inclusive), null == aZ && (aZ = ZZ.inclusive), {
        start: null !== QZ && void 0 !== QZ ? QZ : fZ,
        end: null !== aZ && void 0 !== aZ ? aZ : fZ
      }
    }

    function PZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sZ = QZ.length - 1;
      sZ >= 0 && QZ[sZ] + aZ >= ZZ ? QZ[sZ] = Math.max(QZ[sZ], fZ) : QZ.push(ZZ, fZ)
    }
    iZ.prototype.point = !0;
    class UZ extends aZ.C {
      constructor(ZZ, fZ) {
        super(), this.tagName = ZZ, this.attributes = fZ
      }
      eq(ZZ) {
        return ZZ == this || ZZ instanceof UZ && this.tagName == ZZ.tagName && SZ(this.attributes, ZZ.attributes)
      }
      static create(ZZ) {
        return new UZ(ZZ.tagName, ZZ.attributes || WZ)
      }
      static set(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return aZ.B.of(ZZ, fZ)
      }
    }

    function kZ(ZZ) {
      let fZ;
      return fZ = 11 == ZZ.nodeType ? ZZ.getSelection ? ZZ : ZZ.ownerDocument : ZZ, fZ.getSelection()
    }

    function VZ(ZZ, fZ) {
      return !!fZ && (ZZ == fZ || ZZ.contains(1 != fZ.nodeType ? fZ.parentNode : fZ))
    }

    function DZ(ZZ, fZ) {
      if (!fZ.anchorNode) return !1;
      try {
        return VZ(ZZ, fZ.anchorNode)
      } catch (QZ) {
        return !1
      }
    }

    function YZ(ZZ) {
      return 3 == ZZ.nodeType ? af(ZZ, 0, ZZ.nodeValue.length).getClientRects() : 1 == ZZ.nodeType ? ZZ.getClientRects() : []
    }

    function OZ(ZZ, fZ, QZ, aZ) {
      return !!QZ && (RZ(ZZ, fZ, QZ, aZ, -1) || RZ(ZZ, fZ, QZ, aZ, 1))
    }

    function FZ(ZZ) {
      for (var fZ = 0;; fZ++)
        if (!(ZZ = ZZ.previousSibling)) return fZ
    }

    function TZ(ZZ) {
      return 1 == ZZ.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(ZZ.nodeName)
    }

    function RZ(ZZ, fZ, QZ, aZ, sZ) {
      for (;;) {
        if (ZZ == QZ && fZ == aZ) return !0;
        if (fZ == (sZ < 0 ? 0 : mZ(ZZ))) {
          if ("DIV" == ZZ.nodeName) return !1;
          let QZ = ZZ.parentNode;
          if (!QZ || 1 != QZ.nodeType) return !1;
          fZ = FZ(ZZ) + (sZ < 0 ? 0 : 1), ZZ = QZ
        } else {
          if (1 != ZZ.nodeType) return !1;
          if (1 == (ZZ = ZZ.childNodes[fZ + (sZ < 0 ? -1 : 0)]).nodeType && "false" == ZZ.contentEditable) return !1;
          fZ = sZ < 0 ? mZ(ZZ) : 0
        }
      }
    }

    function mZ(ZZ) {
      return 3 == ZZ.nodeType ? ZZ.nodeValue.length : ZZ.childNodes.length
    }

    function lZ(ZZ, fZ) {
      let QZ = fZ ? ZZ.left : ZZ.right;
      return {
        left: QZ,
        right: QZ,
        top: ZZ.top,
        bottom: ZZ.bottom
      }
    }

    function xZ(ZZ) {
      let fZ = ZZ.visualViewport;
      return fZ ? {
        left: 0,
        right: fZ.width,
        top: 0,
        bottom: fZ.height
      } : {
        left: 0,
        right: ZZ.innerWidth,
        top: 0,
        bottom: ZZ.innerHeight
      }
    }

    function wZ(ZZ, fZ) {
      let QZ = fZ.width / ZZ.offsetWidth,
        aZ = fZ.height / ZZ.offsetHeight;
      return (QZ > .995 && QZ < 1.005 || !isFinite(QZ) || Math.abs(fZ.width - ZZ.offsetWidth) < 1) && (QZ = 1), (aZ > .995 && aZ < 1.005 || !isFinite(aZ) || Math.abs(fZ.height - ZZ.offsetHeight) < 1) && (aZ = 1), {
        scaleX: QZ,
        scaleY: aZ
      }
    }

    function jZ(ZZ) {
      let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        QZ = ZZ.ownerDocument,
        aZ = null,
        sZ = null;
      for (let GZ = ZZ.parentNode; GZ && (GZ != QZ.body && (fZ && !aZ || !sZ));)
        if (1 == GZ.nodeType) !sZ && GZ.scrollHeight > GZ.clientHeight && (sZ = GZ), fZ && !aZ && GZ.scrollWidth > GZ.clientWidth && (aZ = GZ), GZ = GZ.assignedSlot || GZ.parentNode;
        else {
          if (11 != GZ.nodeType) break;
          GZ = GZ.host
        } return {
        x: aZ,
        y: sZ
      }
    }
    UZ.prototype.startSide = UZ.prototype.endSide = -1;
    class BZ {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(ZZ) {
        return this.anchorNode == ZZ.anchorNode && this.anchorOffset == ZZ.anchorOffset && this.focusNode == ZZ.focusNode && this.focusOffset == ZZ.focusOffset
      }
      setRange(ZZ) {
        let {
          anchorNode: fZ,
          focusNode: QZ
        } = ZZ;
        this.set(fZ, Math.min(ZZ.anchorOffset, fZ ? mZ(fZ) : 0), QZ, Math.min(ZZ.focusOffset, QZ ? mZ(QZ) : 0))
      }
      set(ZZ, fZ, QZ, aZ) {
        this.anchorNode = ZZ, this.anchorOffset = fZ, this.focusNode = QZ, this.focusOffset = aZ
      }
    }
    let Zf, ff = null;

    function Qf(ZZ) {
      if (ZZ.setActive) return ZZ.setActive();
      if (ff) return ZZ.focus(ff);
      let fZ = [];
      for (let QZ = ZZ; QZ && (fZ.push(QZ, QZ.scrollTop, QZ.scrollLeft), QZ != QZ.ownerDocument); QZ = QZ.parentNode);
      if (ZZ.focus(null == ff ? {
          get preventScroll() {
            return ff = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !ff) {
        ff = !1;
        for (let ZZ = 0; ZZ < fZ.length;) {
          let QZ = fZ[ZZ++],
            aZ = fZ[ZZ++],
            sZ = fZ[ZZ++];
          QZ.scrollTop != aZ && (QZ.scrollTop = aZ), QZ.scrollLeft != sZ && (QZ.scrollLeft = sZ)
        }
      }
    }

    function af(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fZ,
        aZ = Zf || (Zf = document.createRange());
      return aZ.setEnd(ZZ, QZ), aZ.setStart(ZZ, fZ), aZ
    }

    function sf(ZZ, fZ, QZ, aZ) {
      let sZ = {
        key: fZ,
        code: fZ,
        keyCode: QZ,
        which: QZ,
        cancelable: !0
      };
      aZ && ({
        altKey: sZ.altKey,
        ctrlKey: sZ.ctrlKey,
        shiftKey: sZ.shiftKey,
        metaKey: sZ.metaKey
      } = aZ);
      let GZ = new KeyboardEvent("keydown", sZ);
      GZ.synthetic = !0, ZZ.dispatchEvent(GZ);
      let pZ = new KeyboardEvent("keyup", sZ);
      return pZ.synthetic = !0, ZZ.dispatchEvent(pZ), GZ.defaultPrevented || pZ.defaultPrevented
    }

    function Gf(ZZ) {
      return ZZ instanceof Window ? ZZ.pageYOffset > Math.max(0, ZZ.document.documentElement.scrollHeight - ZZ.innerHeight - 4) : ZZ.scrollTop > Math.max(1, ZZ.scrollHeight - ZZ.clientHeight - 4)
    }

    function pf(ZZ, fZ) {
      for (let QZ = ZZ, aZ = fZ;;) {
        if (3 == QZ.nodeType && aZ > 0) return {
          node: QZ,
          offset: aZ
        };
        if (1 == QZ.nodeType && aZ > 0) {
          if ("false" == QZ.contentEditable) return null;
          QZ = QZ.childNodes[aZ - 1], aZ = mZ(QZ)
        } else {
          if (!QZ.parentNode || TZ(QZ)) return null;
          aZ = FZ(QZ), QZ = QZ.parentNode
        }
      }
    }

    function yf(ZZ, fZ) {
      for (let QZ = ZZ, aZ = fZ;;) {
        if (3 == QZ.nodeType && aZ < QZ.nodeValue.length) return {
          node: QZ,
          offset: aZ
        };
        if (1 == QZ.nodeType && aZ < QZ.childNodes.length) {
          if ("false" == QZ.contentEditable) return null;
          QZ = QZ.childNodes[aZ], aZ = 0
        } else {
          if (!QZ.parentNode || TZ(QZ)) return null;
          aZ = FZ(QZ) + 1, QZ = QZ.parentNode
        }
      }
    }
    bZ.safari && bZ.safari_version >= 26 && (ff = !1);
    class rf {
      constructor(ZZ, fZ) {
        let QZ = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = ZZ, this.offset = fZ, this.precise = QZ
      }
      static before(ZZ, fZ) {
        return new rf(ZZ.parentNode, FZ(ZZ), fZ)
      }
      static after(ZZ, fZ) {
        return new rf(ZZ.parentNode, FZ(ZZ) + 1, fZ)
      }
    }
    var Nf = function(ZZ) {
      return ZZ[ZZ.LTR = 0] = "LTR", ZZ[ZZ.RTL = 1] = "RTL", ZZ
    }(Nf || (Nf = {}));
    const gf = Nf.LTR,
      If = Nf.RTL;

    function Cf(ZZ) {
      let fZ = [];
      for (let QZ = 0; QZ < ZZ.length; QZ++) fZ.push(1 << +ZZ[QZ]);
      return fZ
    }
    const Kf = Cf("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      vf = Cf("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      uf = Object.create(null),
      qf = [];
    for (let Pp of ["()", "[]", "{}"]) {
      let ZZ = Pp.charCodeAt(0),
        fZ = Pp.charCodeAt(1);
      uf[ZZ] = fZ, uf[fZ] = -ZZ
    }

    function zf(ZZ) {
      return ZZ <= 247 ? Kf[ZZ] : 1424 <= ZZ && ZZ <= 1524 ? 2 : 1536 <= ZZ && ZZ <= 1785 ? vf[ZZ - 1536] : 1774 <= ZZ && ZZ <= 2220 ? 4 : 8192 <= ZZ && ZZ <= 8204 ? 256 : 64336 <= ZZ && ZZ <= 65023 ? 4 : 1
    }
    const hf = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class of {
      get dir() {
        return this.level % 2 ? If : gf
      }
      constructor(ZZ, fZ, QZ) {
        this.from = ZZ, this.to = fZ, this.level = QZ
      }
      side(ZZ, fZ) {
        return this.dir == fZ == ZZ ? this.to : this.from
      }
      forward(ZZ, fZ) {
        return ZZ == (this.dir == fZ)
      }
      static find(ZZ, fZ, QZ, aZ) {
        let sZ = -1;
        for (let GZ = 0; GZ < ZZ.length; GZ++) {
          let pZ = ZZ[GZ];
          if (pZ.from <= fZ && pZ.to >= fZ) {
            if (pZ.level == QZ) return GZ;
            (sZ < 0 || (0 != aZ ? aZ < 0 ? pZ.from < fZ : pZ.to > fZ : ZZ[sZ].level > pZ.level)) && (sZ = GZ)
          }
        }
        if (sZ < 0) throw new RangeError("Index out of range");
        return sZ
      }
    }

    function nf(ZZ, fZ) {
      if (ZZ.length != fZ.length) return !1;
      for (let QZ = 0; QZ < ZZ.length; QZ++) {
        let aZ = ZZ[QZ],
          sZ = fZ[QZ];
        if (aZ.from != sZ.from || aZ.to != sZ.to || aZ.direction != sZ.direction || !nf(aZ.inner, sZ.inner)) return !1
      }
      return !0
    }
    const Jf = [];

    function bf(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      let yZ = aZ % 2 ? 2 : 1;
      if (aZ % 2 == sZ % 2)
        for (let rZ = fZ, NZ = 0; rZ < QZ;) {
          let fZ = !0,
            gZ = !1;
          if (NZ == GZ.length || rZ < GZ[NZ].from) {
            let ZZ = Jf[rZ];
            ZZ != yZ && (fZ = !1, gZ = 16 == ZZ)
          }
          let IZ = fZ || 1 != yZ ? null : [],
            CZ = fZ ? aZ : aZ + 1,
            KZ = rZ;
          ZZ: for (;;)
            if (NZ < GZ.length && KZ == GZ[NZ].from) {
              if (gZ) break ZZ;
              let vZ = GZ[NZ];
              if (!fZ)
                for (let ZZ = vZ.to, fZ = NZ + 1;;) {
                  if (ZZ == QZ) break ZZ;
                  if (!(fZ < GZ.length && GZ[fZ].from == ZZ)) {
                    if (Jf[ZZ] == yZ) break ZZ;
                    break
                  }
                  ZZ = GZ[fZ++].to
                }
              if (NZ++, IZ) IZ.push(vZ);
              else {
                vZ.from > rZ && pZ.push(new of(rZ, vZ.from, CZ)), Af(ZZ, vZ.direction == gf != !(CZ % 2) ? aZ + 1 : aZ, sZ, vZ.inner, vZ.from, vZ.to, pZ), rZ = vZ.to
              }
              KZ = vZ.to
            } else {
              if (KZ == QZ || (fZ ? Jf[KZ] != yZ : Jf[KZ] == yZ)) break;
              KZ++
            } IZ ? bf(ZZ, rZ, KZ, aZ + 1, sZ, IZ, pZ) : rZ < KZ && pZ.push(new of(rZ, KZ, CZ)), rZ = KZ
        } else
          for (let rZ = QZ, NZ = GZ.length; rZ > fZ;) {
            let QZ = !0,
              gZ = !1;
            if (!NZ || rZ > GZ[NZ - 1].to) {
              let ZZ = Jf[rZ - 1];
              ZZ != yZ && (QZ = !1, gZ = 16 == ZZ)
            }
            let IZ = QZ || 1 != yZ ? null : [],
              CZ = QZ ? aZ : aZ + 1,
              KZ = rZ;
            ZZ: for (;;)
              if (NZ && KZ == GZ[NZ - 1].to) {
                if (gZ) break ZZ;
                let vZ = GZ[--NZ];
                if (!QZ)
                  for (let ZZ = vZ.from, QZ = NZ;;) {
                    if (ZZ == fZ) break ZZ;
                    if (!QZ || GZ[QZ - 1].to != ZZ) {
                      if (Jf[ZZ - 1] == yZ) break ZZ;
                      break
                    }
                    ZZ = GZ[--QZ].from
                  }
                if (IZ) IZ.push(vZ);
                else {
                  vZ.to < rZ && pZ.push(new of(vZ.to, rZ, CZ)), Af(ZZ, vZ.direction == gf != !(CZ % 2) ? aZ + 1 : aZ, sZ, vZ.inner, vZ.from, vZ.to, pZ), rZ = vZ.from
                }
                KZ = vZ.from
              } else {
                if (KZ == fZ || (QZ ? Jf[KZ - 1] != yZ : Jf[KZ - 1] == yZ)) break;
                KZ--
              } IZ ? bf(ZZ, KZ, rZ, aZ + 1, sZ, IZ, pZ) : KZ < rZ && pZ.push(new of(KZ, rZ, CZ)), rZ = KZ
          }
    }

    function Af(ZZ, fZ, QZ, aZ, sZ, GZ, pZ) {
      let yZ = fZ % 2 ? 2 : 1;
      ! function(ZZ, fZ, QZ, aZ, sZ) {
        for (let GZ = 0; GZ <= aZ.length; GZ++) {
          let pZ = GZ ? aZ[GZ - 1].to : fZ,
            yZ = GZ < aZ.length ? aZ[GZ].from : QZ,
            rZ = GZ ? 256 : sZ;
          for (let fZ = pZ, QZ = rZ, aZ = rZ; fZ < yZ; fZ++) {
            let sZ = zf(ZZ.charCodeAt(fZ));
            512 == sZ ? sZ = QZ : 8 == sZ && 4 == aZ && (sZ = 16), Jf[fZ] = 4 == sZ ? 2 : sZ, 7 & sZ && (aZ = sZ), QZ = sZ
          }
          for (let ZZ = pZ, fZ = rZ, aZ = rZ; ZZ < yZ; ZZ++) {
            let sZ = Jf[ZZ];
            if (128 == sZ) ZZ < yZ - 1 && fZ == Jf[ZZ + 1] && 24 & fZ ? sZ = Jf[ZZ] = fZ : Jf[ZZ] = 256;
            else if (64 == sZ) {
              let sZ = ZZ + 1;
              for (; sZ < yZ && 64 == Jf[sZ];) sZ++;
              let GZ = ZZ && 8 == fZ || sZ < QZ && 8 == Jf[sZ] ? 1 == aZ ? 1 : 8 : 256;
              for (let fZ = ZZ; fZ < sZ; fZ++) Jf[fZ] = GZ;
              ZZ = sZ - 1
            } else 8 == sZ && 1 == aZ && (Jf[ZZ] = 1);
            fZ = sZ, 7 & sZ && (aZ = sZ)
          }
        }
      }(ZZ, sZ, GZ, aZ, yZ),
      function(ZZ, fZ, QZ, aZ, sZ) {
        let GZ = 1 == sZ ? 2 : 1;
        for (let pZ = 0, yZ = 0, rZ = 0; pZ <= aZ.length; pZ++) {
          let NZ = pZ ? aZ[pZ - 1].to : fZ,
            gZ = pZ < aZ.length ? aZ[pZ].from : QZ;
          for (let fZ, QZ, aZ, pZ = NZ; pZ < gZ; pZ++)
            if (QZ = uf[fZ = ZZ.charCodeAt(pZ)])
              if (QZ < 0) {
                for (let ZZ = yZ - 3; ZZ >= 0; ZZ -= 3)
                  if (qf[ZZ + 1] == -QZ) {
                    let fZ = qf[ZZ + 2],
                      QZ = 2 & fZ ? sZ : 4 & fZ ? 1 & fZ ? GZ : sZ : 0;
                    QZ && (Jf[pZ] = Jf[qf[ZZ]] = QZ), yZ = ZZ;
                    break
                  }
              } else {
                if (189 == qf.length) break;
                qf[yZ++] = pZ, qf[yZ++] = fZ, qf[yZ++] = rZ
              }
          else if (2 == (aZ = Jf[pZ]) || 1 == aZ) {
            let ZZ = aZ == sZ;
            rZ = ZZ ? 0 : 1;
            for (let fZ = yZ - 3; fZ >= 0; fZ -= 3) {
              let QZ = qf[fZ + 2];
              if (2 & QZ) break;
              if (ZZ) qf[fZ + 2] |= 2;
              else {
                if (4 & QZ) break;
                qf[fZ + 2] |= 4
              }
            }
          }
        }
      }(ZZ, sZ, GZ, aZ, yZ),
      function(ZZ, fZ, QZ, aZ) {
        for (let sZ = 0, GZ = aZ; sZ <= QZ.length; sZ++) {
          let pZ = sZ ? QZ[sZ - 1].to : ZZ,
            yZ = sZ < QZ.length ? QZ[sZ].from : fZ;
          for (let rZ = pZ; rZ < yZ;) {
            let pZ = Jf[rZ];
            if (256 == pZ) {
              let pZ = rZ + 1;
              for (;;)
                if (pZ == yZ) {
                  if (sZ == QZ.length) break;
                  pZ = QZ[sZ++].to, yZ = sZ < QZ.length ? QZ[sZ].from : fZ
                } else {
                  if (256 != Jf[pZ]) break;
                  pZ++
                } let NZ = 1 == GZ,
                gZ = NZ == (1 == (pZ < fZ ? Jf[pZ] : aZ)) ? NZ ? 1 : 2 : aZ;
              for (let fZ = pZ, aZ = sZ, GZ = aZ ? QZ[aZ - 1].to : ZZ; fZ > rZ;) fZ == GZ && (fZ = QZ[--aZ].from, GZ = aZ ? QZ[aZ - 1].to : ZZ), Jf[--fZ] = gZ;
              rZ = pZ
            } else GZ = pZ, rZ++
          }
        }
      }(sZ, GZ, aZ, yZ), bf(ZZ, sZ, GZ, fZ, QZ, aZ, pZ)
    }

    function Wf(ZZ, fZ, QZ) {
      if (!ZZ) return [new of(0, 0, fZ == If ? 1 : 0)];
      if (fZ == gf && !QZ.length && !hf.test(ZZ)) return Sf(ZZ.length);
      if (QZ.length)
        for (; ZZ.length > Jf.length;) Jf[Jf.length] = 256;
      let aZ = [],
        sZ = fZ == gf ? 0 : 1;
      return Af(ZZ, sZ, sZ, QZ, 0, ZZ.length, aZ), aZ
    }

    function Sf(ZZ) {
      return [new of(0, ZZ, 0)]
    }
    let Lf = "";

    function ef(ZZ, fZ, QZ, sZ, GZ) {
      var pZ;
      let yZ = sZ.head - ZZ.from,
        rZ = of.find(fZ, yZ, null !== (pZ = sZ.bidiLevel) && void 0 !== pZ ? pZ : -1, sZ.assoc),
        NZ = fZ[rZ],
        gZ = NZ.side(GZ, QZ);
      if (yZ == gZ) {
        let ZZ = rZ += GZ ? 1 : -1;
        if (ZZ < 0 || ZZ >= fZ.length) return null;
        NZ = fZ[rZ = ZZ], yZ = NZ.side(!GZ, QZ), gZ = NZ.side(GZ, QZ)
      }
      let IZ = (0, aZ.T)(ZZ.text, yZ, NZ.forward(GZ, QZ));
      (IZ < NZ.from || IZ > NZ.to) && (IZ = gZ), Lf = ZZ.text.slice(Math.min(yZ, IZ), Math.max(yZ, IZ));
      let CZ = rZ == (GZ ? fZ.length - 1 : 0) ? null : fZ[rZ + (GZ ? 1 : -1)];
      return CZ && IZ == gZ && CZ.level + (GZ ? 0 : 1) < NZ.level ? aZ.k.cursor(CZ.side(!GZ, QZ) + ZZ.from, CZ.forward(GZ, QZ) ? 1 : -1, CZ.level) : aZ.k.cursor(IZ + ZZ.from, NZ.forward(GZ, QZ) ? -1 : 1, NZ.level)
    }

    function Mf(ZZ, fZ, QZ) {
      for (let aZ = fZ; aZ < QZ; aZ++) {
        let fZ = zf(ZZ.charCodeAt(aZ));
        if (1 == fZ) return gf;
        if (2 == fZ || 4 == fZ) return If
      }
      return gf
    }
    const Xf = aZ.q.define(),
      df = aZ.q.define(),
      Ef = aZ.q.define(),
      tf = aZ.q.define(),
      Hf = aZ.q.define(),
      Pf = aZ.q.define(),
      Uf = aZ.q.define(),
      kf = aZ.q.define(),
      Vf = aZ.q.define(),
      Df = aZ.q.define({
        combine: ZZ => ZZ.some((ZZ => ZZ))
      }),
      Yf = aZ.q.define({
        combine: ZZ => ZZ.some((ZZ => ZZ))
      }),
      Of = aZ.q.define();
    class Ff {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        let GZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = ZZ, this.y = fZ, this.x = QZ, this.yMargin = aZ, this.xMargin = sZ, this.isSnapshot = GZ
      }
      map(ZZ) {
        return ZZ.empty ? this : new Ff(this.range.map(ZZ), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(ZZ) {
        return this.range.to <= ZZ.doc.length ? this : new Ff(aZ.k.cursor(ZZ.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const Tf = aZ.E.define({
        map: (ZZ, fZ) => ZZ.map(fZ)
      }),
      Rf = aZ.E.define();

    function mf(ZZ, fZ, QZ) {
      let aZ = ZZ.facet(tf);
      aZ.length ? aZ[0](fZ) : window.onerror && window.onerror(String(fZ), QZ, void 0, void 0, fZ) || (QZ ? console.error(QZ + ":", fZ) : console.error(fZ))
    }
    const lf = aZ.q.define({
      combine: ZZ => !ZZ.length || ZZ[0]
    });
    let xf = 0;
    const wf = aZ.q.define({
      combine: ZZ => ZZ.filter(((fZ, QZ) => {
        for (let aZ = 0; aZ < QZ; aZ++)
          if (ZZ[aZ].plugin == fZ.plugin) return !1;
        return !0
      }))
    });
    class jf {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.id = ZZ, this.create = fZ, this.domEventHandlers = QZ, this.domEventObservers = aZ, this.baseExtensions = sZ(this), this.extension = this.baseExtensions.concat(wf.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(ZZ) {
        return this.baseExtensions.concat(wf.of({
          plugin: this,
          arg: ZZ
        }))
      }
      static define(ZZ, fZ) {
        const {
          eventHandlers: QZ,
          eventObservers: aZ,
          provide: sZ,
          ma: GZ
        } = fZ || {};
        return new jf(xf++, ZZ, QZ, aZ, (ZZ => {
          let fZ = [];
          return GZ && fZ.push(QQ.of((fZ => {
            let QZ = fZ.plugin(ZZ);
            return QZ ? GZ(QZ) : dZ.none
          }))), sZ && fZ.push(sZ(ZZ)), fZ
        }))
      }
      static fromClass(ZZ, fZ) {
        return jf.define(((fZ, QZ) => new ZZ(fZ, QZ)), fZ)
      }
    }
    class Bf {
      constructor(ZZ) {
        this.spec = ZZ, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(ZZ) {
        if (this.value) {
          if (this.mustUpdate) {
            let ZZ = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(ZZ)
            } catch (fZ) {
              if (mf(ZZ.state, fZ, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (QZ) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(ZZ, this.spec.arg)
        } catch (fZ) {
          mf(ZZ.state, fZ, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(ZZ) {
        var fZ;
        if (null === (fZ = this.value) || void 0 === fZ ? void 0 : fZ.destroy) try {
          this.value.destroy()
        } catch (QZ) {
          mf(ZZ.state, QZ, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const ZQ = aZ.q.define(),
      fQ = aZ.q.define(),
      QQ = aZ.q.define(),
      aQ = aZ.q.define(),
      sQ = aZ.q.define(),
      GQ = aZ.q.define(),
      pQ = aZ.q.define();

    function yQ(ZZ, fZ) {
      let QZ = ZZ.state.facet(pQ);
      if (!QZ.length) return QZ;
      let sZ = QZ.map((fZ => fZ instanceof Function ? fZ(ZZ) : fZ)),
        GZ = [];
      return aZ.B.spans(sZ, fZ.from, fZ.to, {
        point() {},
        span(ZZ, QZ, aZ, sZ) {
          let pZ = ZZ - fZ.from,
            yZ = QZ - fZ.from,
            rZ = GZ;
          for (let GZ = aZ.length - 1; GZ >= 0; GZ--, sZ--) {
            let ZZ, QZ = aZ[GZ].spec.bidiIsolate;
            if (null == QZ && (QZ = Mf(fZ.text, pZ, yZ)), sZ > 0 && rZ.length && (ZZ = rZ[rZ.length - 1]).to == pZ && ZZ.direction == QZ) ZZ.to = yZ, rZ = ZZ.inner;
            else {
              let ZZ = {
                from: pZ,
                to: yZ,
                direction: QZ,
                inner: []
              };
              rZ.push(ZZ), rZ = ZZ.inner
            }
          }
        }
      }), GZ
    }
    const rQ = aZ.q.define();

    function NQ(ZZ) {
      let fZ = 0,
        QZ = 0,
        aZ = 0,
        sZ = 0;
      for (let GZ of ZZ.state.facet(rQ)) {
        let pZ = GZ(ZZ);
        pZ && (null != pZ.left && (fZ = Math.max(fZ, pZ.left)), null != pZ.right && (QZ = Math.max(QZ, pZ.right)), null != pZ.top && (aZ = Math.max(aZ, pZ.top)), null != pZ.bottom && (sZ = Math.max(sZ, pZ.bottom)))
      }
      return {
        left: fZ,
        right: QZ,
        top: aZ,
        bottom: sZ
      }
    }
    const gQ = aZ.q.define();
    class IQ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.fromA = ZZ, this.toA = fZ, this.fromB = QZ, this.toB = aZ
      }
      join(ZZ) {
        return new IQ(Math.min(this.fromA, ZZ.fromA), Math.max(this.toA, ZZ.toA), Math.min(this.fromB, ZZ.fromB), Math.max(this.toB, ZZ.toB))
      }
      addToSet(ZZ) {
        let fZ = ZZ.length,
          QZ = this;
        for (; fZ > 0; fZ--) {
          let aZ = ZZ[fZ - 1];
          if (!(aZ.fromA > QZ.toA)) {
            if (aZ.toA < QZ.fromA) break;
            QZ = QZ.join(aZ), ZZ.splice(fZ - 1, 1)
          }
        }
        return ZZ.splice(fZ, 0, QZ), ZZ
      }
      static extendWithRanges(ZZ, fZ) {
        if (0 == fZ.length) return ZZ;
        let QZ = [];
        for (let aZ = 0, sZ = 0, GZ = 0;;) {
          let pZ = aZ < ZZ.length ? ZZ[aZ].fromB : 1e9,
            yZ = sZ < fZ.length ? fZ[sZ] : 1e9,
            rZ = Math.min(pZ, yZ);
          if (1e9 == rZ) break;
          let NZ = rZ + GZ,
            gZ = rZ,
            IZ = NZ;
          for (;;)
            if (sZ < fZ.length && fZ[sZ] <= gZ) {
              let QZ = fZ[sZ + 1];
              sZ += 2, gZ = Math.max(gZ, QZ);
              for (let fZ = aZ; fZ < ZZ.length && ZZ[fZ].fromB <= gZ; fZ++) GZ = ZZ[fZ].toA - ZZ[fZ].toB;
              IZ = Math.max(IZ, QZ + GZ)
            } else {
              if (!(aZ < ZZ.length && ZZ[aZ].fromB <= gZ)) break;
              {
                let fZ = ZZ[aZ++];
                gZ = Math.max(gZ, fZ.toB), IZ = Math.max(IZ, fZ.toA), GZ = fZ.toA - fZ.toB
              }
            } QZ.push(new IQ(NZ, IZ, rZ, gZ))
        }
        return QZ
      }
    }
    class CQ {
      constructor(ZZ, fZ, QZ) {
        this.view = ZZ, this.state = fZ, this.transactions = QZ, this.flags = 0, this.startState = ZZ.state, this.changes = aZ.ChangeSet.empty(this.startState.doc.length);
        for (let aZ of QZ) this.changes = this.changes.compose(aZ.changes);
        let sZ = [];
        this.changes.iterChangedRanges(((ZZ, fZ, QZ, aZ) => sZ.push(new IQ(ZZ, fZ, QZ, aZ)))), this.changedRanges = sZ
      }
      static create(ZZ, fZ, QZ) {
        return new CQ(ZZ, fZ, QZ)
      }
      get viewportChanged() {
        return (4 & this.flags) > 0
      }
      get viewportMoved() {
        return (8 & this.flags) > 0
      }
      get heightChanged() {
        return (2 & this.flags) > 0
      }
      get geometryChanged() {
        return this.docChanged || (18 & this.flags) > 0
      }
      get focusChanged() {
        return (1 & this.flags) > 0
      }
      get docChanged() {
        return !this.changes.empty
      }
      get selectionSet() {
        return this.transactions.some((ZZ => ZZ.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const KQ = [];
    class vQ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = ZZ, this.length = fZ, this.flags = QZ, this.parent = null, ZZ.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return KQ
      }
      isWidget() {
        return !1
      }
      get isHidden() {
        return !1
      }
      isComposite() {
        return !1
      }
      isLine() {
        return !1
      }
      isText() {
        return !1
      }
      isBlock() {
        return !1
      }
      get domAttrs() {
        return null
      }
      sync(ZZ) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let ZZ = this.domAttrs;
          ZZ && function(ZZ, fZ) {
            for (let QZ = ZZ.attributes.length - 1; QZ >= 0; QZ--) {
              let aZ = ZZ.attributes[QZ].name;
              null == fZ[aZ] && ZZ.removeAttribute(aZ)
            }
            for (let QZ in fZ) {
              let aZ = fZ[QZ];
              "style" == QZ ? ZZ.style.cssText = aZ : ZZ.getAttribute(QZ) != aZ && ZZ.setAttribute(QZ, aZ)
            }
          }(this.dom, ZZ)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(ZZ) {
        this.dom = ZZ, ZZ.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let QZ of this.children) {
          if (QZ == ZZ) return fZ;
          fZ += QZ.length + QZ.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(ZZ) {
        return this.posBefore(ZZ) + ZZ.length
      }
      covers(ZZ) {
        return !0
      }
      coordsIn(ZZ, fZ) {
        return null
      }
      domPosFor(ZZ, fZ) {
        let QZ = FZ(this.dom),
          aZ = this.length ? ZZ > 0 : fZ > 0;
        return new rf(this.parent.dom, QZ + (aZ ? 1 : 0), 0 == ZZ || ZZ == this.length)
      }
      markDirty(ZZ) {
        this.flags &= -3, ZZ && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let ZZ = this; ZZ; ZZ = ZZ.parent)
          if (ZZ instanceof zQ) return ZZ;
        return null
      }
      static get(ZZ) {
        return ZZ.cmTile
      }
    }
    class uQ extends vQ {
      constructor(ZZ) {
        super(ZZ, 0), this._children = []
      }
      isComposite() {
        return !0
      }
      get children() {
        return this._children
      }
      get lastChild() {
        return this.children.length ? this.children[this.children.length - 1] : null
      }
      append(ZZ) {
        this.children.push(ZZ), ZZ.parent = this
      }
      sync(ZZ) {
        if (2 & this.flags) return;
        super.sync(ZZ);
        let fZ, QZ = this.dom,
          aZ = null,
          sZ = (null === ZZ || void 0 === ZZ ? void 0 : ZZ.node) == QZ ? ZZ : null,
          GZ = 0;
        for (let pZ of this.children) {
          if (pZ.sync(ZZ), GZ += pZ.length + pZ.breakAfter, fZ = aZ ? aZ.nextSibling : QZ.firstChild, sZ && fZ != pZ.dom && (sZ.written = !0), pZ.dom.parentNode == QZ)
            for (; fZ && fZ != pZ.dom;) fZ = qQ(fZ);
          else QZ.insertBefore(pZ.dom, fZ);
          aZ = pZ.dom
        }
        for (fZ = aZ ? aZ.nextSibling : QZ.firstChild, sZ && fZ && (sZ.written = !0); fZ;) fZ = qQ(fZ);
        this.length = GZ
      }
    }

    function qQ(ZZ) {
      let fZ = ZZ.nextSibling;
      return ZZ.parentNode.removeChild(ZZ), fZ
    }
    class zQ extends uQ {
      constructor(ZZ, fZ) {
        super(fZ), this.view = ZZ
      }
      owns(ZZ) {
        for (; ZZ; ZZ = ZZ.parent)
          if (ZZ == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(ZZ) {
        for (;;) {
          if (!ZZ) return null;
          let fZ = vQ.get(ZZ);
          if (fZ && this.owns(fZ)) return fZ;
          ZZ = ZZ.parentNode
        }
      }
      blockTiles(ZZ) {
        for (let fZ = [], QZ = this, aZ = 0, sZ = 0;;)
          if (aZ == QZ.children.length) {
            if (!fZ.length) return;
            QZ = QZ.parent, QZ.breakAfter && sZ++, aZ = fZ.pop()
          } else {
            let GZ = QZ.children[aZ++];
            if (GZ instanceof hQ) fZ.push(aZ), QZ = GZ, aZ = 0;
            else {
              let fZ = sZ + GZ.length,
                QZ = ZZ(GZ, sZ);
              if (void 0 !== QZ) return QZ;
              sZ = fZ + GZ.breakAfter
            }
          }
      }
      resolveBlock(ZZ, fZ) {
        let QZ, aZ, sZ = -1,
          GZ = -1;
        if (this.blockTiles(((pZ, yZ) => {
            let rZ = yZ + pZ.length;
            if (ZZ >= yZ && ZZ <= rZ) {
              if (pZ.isWidget() && fZ >= -1 && fZ <= 1) {
                if (32 & pZ.flags) return !0;
                16 & pZ.flags && (QZ = void 0)
              }(yZ < ZZ || ZZ == rZ && (fZ < -1 ? pZ.length : pZ.covers(1))) && (!QZ || !pZ.isWidget() && QZ.isWidget()) && (QZ = pZ, sZ = ZZ - yZ), (rZ > ZZ || ZZ == yZ && (fZ > 1 ? pZ.length : pZ.covers(-1))) && (!aZ || !pZ.isWidget() && aZ.isWidget()) && (aZ = pZ, GZ = ZZ - yZ)
            }
          })), !QZ && !aZ) throw new Error("No tile at position " + ZZ);
        return QZ && fZ < 0 || !aZ ? {
          tile: QZ,
          offset: sZ
        } : {
          tile: aZ,
          offset: GZ
        }
      }
    }
    class hQ extends uQ {
      constructor(ZZ, fZ) {
        super(ZZ), this.wrapper = fZ
      }
      isBlock() {
        return !0
      }
      covers(ZZ) {
        return !!this.children.length && (ZZ < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (ZZ, fZ) {
        let QZ = new hQ(fZ || document.createElement(ZZ.tagName), ZZ);
        return fZ || (QZ.flags |= 4), QZ
      }
    }
    class oQ extends uQ {
      constructor(ZZ, fZ) {
        super(ZZ), this.attrs = fZ
      }
      isLine() {
        return !0
      }
      static start(ZZ, fZ, QZ) {
        let aZ = new oQ(fZ || document.createElement("div"), ZZ);
        return fZ && QZ || (aZ.flags |= 4), aZ
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(ZZ, fZ, QZ) {
        let aZ = null,
          sZ = -1,
          GZ = null,
          pZ = -1;
        ! function ZZ(yZ, rZ) {
          for (let NZ = 0, gZ = 0; NZ < yZ.children.length && gZ <= rZ; NZ++) {
            let IZ = yZ.children[NZ],
              CZ = gZ + IZ.length;
            CZ >= rZ && (IZ.isComposite() ? ZZ(IZ, rZ - gZ) : (!GZ || GZ.isHidden && (fZ > 0 || QZ && nQ(GZ, IZ))) && (CZ > rZ || 32 & IZ.flags) ? (GZ = IZ, pZ = rZ - gZ) : (gZ < rZ || 16 & IZ.flags && !IZ.isHidden) && (aZ = IZ, sZ = rZ - gZ)), gZ = CZ
          }
        }(this, ZZ);
        let yZ = (fZ < 0 ? aZ : GZ) || aZ || GZ;
        return yZ ? {
          tile: yZ,
          offset: yZ == aZ ? sZ : pZ
        } : null
      }
      coordsIn(ZZ, fZ) {
        let QZ = this.resolveInline(ZZ, fZ, !0);
        return QZ ? QZ.tile.coordsIn(Math.max(0, QZ.offset), fZ) : function(ZZ) {
          let fZ = ZZ.dom.lastChild;
          if (!fZ) return ZZ.dom.getBoundingClientRect();
          let QZ = YZ(fZ);
          return QZ[QZ.length - 1] || null
        }(this)
      }
      domIn(ZZ, fZ) {
        let QZ = this.resolveInline(ZZ, fZ);
        if (QZ) {
          let {
            tile: ZZ,
            offset: aZ
          } = QZ;
          if (this.dom.contains(ZZ.dom)) return ZZ.isText() ? new rf(ZZ.dom, Math.min(ZZ.dom.nodeValue.length, aZ)) : ZZ.domPosFor(aZ, 16 & ZZ.flags ? 1 : 32 & ZZ.flags ? -1 : fZ);
          let sZ = QZ.tile.parent,
            GZ = !1;
          for (let fZ of sZ.children) {
            if (GZ) return new rf(fZ.dom, 0);
            fZ == QZ.tile && (GZ = !0)
          }
        }
        return new rf(this.dom, 0)
      }
    }

    function nQ(ZZ, fZ) {
      let QZ = ZZ.coordsIn(0, 1),
        aZ = fZ.coordsIn(0, 1);
      return QZ && aZ && aZ.top < QZ.bottom
    }
    class JQ extends uQ {
      constructor(ZZ, fZ) {
        super(ZZ), this.mark = fZ
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (ZZ, fZ) {
        let QZ = new JQ(fZ || document.createElement(ZZ.tagName), ZZ);
        return fZ || (QZ.flags |= 4), QZ
      }
    }
    class cQ extends vQ {
      constructor(ZZ, fZ) {
        super(ZZ, fZ.length), this.text = fZ
      }
      sync(ZZ) {
        2 & this.flags || (super.sync(ZZ), this.dom.nodeValue != this.text && (ZZ && ZZ.node == this.dom && (ZZ.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(ZZ, fZ) {
        let QZ = this.dom.nodeValue.length;
        ZZ > QZ && (ZZ = QZ);
        let aZ = ZZ,
          sZ = ZZ,
          GZ = 0;
        0 == ZZ && fZ < 0 || ZZ == QZ && fZ >= 0 ? bZ.chrome || bZ.gecko || (ZZ ? (aZ--, GZ = 1) : sZ < QZ && (sZ++, GZ = -1)) : fZ < 0 ? aZ-- : sZ < QZ && sZ++;
        let pZ = af(this.dom, aZ, sZ).getClientRects();
        if (!pZ.length) return null;
        let yZ = pZ[(GZ ? GZ < 0 : fZ >= 0) ? 0 : pZ.length - 1];
        return bZ.safari && !GZ && 0 == yZ.width && (yZ = Array.prototype.find.call(pZ, (ZZ => ZZ.width)) || yZ), GZ ? lZ(yZ, GZ < 0) : yZ || null
      }
      static of (ZZ, fZ) {
        let QZ = new cQ(fZ || document.createTextNode(ZZ), ZZ);
        return fZ || (QZ.flags |= 2), QZ
      }
    }
    class bQ extends vQ {
      constructor(ZZ, fZ, QZ, aZ) {
        super(ZZ, fZ, aZ), this.widget = QZ
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(ZZ) {
        return !(48 & this.flags) && (this.flags & (ZZ < 0 ? 64 : 128)) > 0
      }
      coordsIn(ZZ, fZ) {
        return this.coordsInWidget(ZZ, fZ, !1)
      }
      coordsInWidget(ZZ, fZ, QZ) {
        let aZ = this.widget.coordsAt(this.dom, ZZ, fZ);
        if (aZ) return aZ;
        if (QZ) return lZ(this.dom.getBoundingClientRect(), this.length ? 0 == ZZ : fZ <= 0);
        {
          let fZ = this.dom.getClientRects(),
            QZ = null;
          if (!fZ.length) return null;
          let aZ = !!(16 & this.flags) || !(32 & this.flags) && ZZ > 0;
          for (let sZ = aZ ? fZ.length - 1 : 0; QZ = fZ[sZ], !(ZZ > 0 ? 0 == sZ : sZ == fZ.length - 1 || QZ.top < QZ.bottom); sZ += aZ ? -1 : 1);
          return lZ(QZ, !aZ)
        }
      }
      get overrideDOMText() {
        if (!this.length) return aZ.H.empty;
        let {
          root: ZZ
        } = this;
        if (!ZZ) return aZ.H.empty;
        let fZ = this.posAtStart;
        return ZZ.view.state.doc.slice(fZ, fZ + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (ZZ, fZ, QZ, aZ, sZ) {
        return sZ || (sZ = ZZ.toDOM(fZ), ZZ.editable || (sZ.contentEditable = "false")), new bQ(sZ, QZ, ZZ, aZ)
      }
    }
    class AQ extends vQ {
      constructor(ZZ) {
        let fZ = document.createElement("img");
        fZ.className = "cm-widgetBuffer", fZ.setAttribute("aria-hidden", "true"), super(fZ, 0, ZZ)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return aZ.H.empty
      }
      coordsIn(ZZ) {
        return this.dom.getBoundingClientRect()
      }
    }
    class WQ {
      constructor(ZZ) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = ZZ
      }
      advance(ZZ, fZ, QZ) {
        let {
          tile: aZ,
          index: sZ,
          beforeBreak: GZ,
          parents: pZ
        } = this;
        for (; ZZ || fZ > 0;)
          if (aZ.isComposite())
            if (GZ) {
              if (!ZZ) break;
              QZ && QZ.break(), ZZ--, GZ = !1
            } else if (sZ == aZ.children.length) {
          if (!ZZ && !pZ.length) break;
          QZ && QZ.leave(aZ), GZ = !!aZ.breakAfter, ({
            tile: aZ,
            index: sZ
          } = pZ.pop()), sZ++
        } else {
          let yZ = aZ.children[sZ],
            rZ = yZ.breakAfter;
          !(fZ > 0 ? yZ.length <= ZZ : yZ.length < ZZ) || QZ && !1 === QZ.skip(yZ, 0, yZ.length) && yZ.isComposite ? (pZ.push({
            tile: aZ,
            index: sZ
          }), aZ = yZ, sZ = 0, QZ && yZ.isComposite() && QZ.enter(yZ)) : (GZ = !!rZ, sZ++, ZZ -= yZ.length)
        } else if (sZ == aZ.length) GZ = !!aZ.breakAfter, ({
          tile: aZ,
          index: sZ
        } = pZ.pop()), sZ++;
        else {
          if (!ZZ) break;
          {
            let fZ = Math.min(ZZ, aZ.length - sZ);
            QZ && QZ.skip(aZ, sZ, sZ + fZ), ZZ -= fZ, sZ += fZ
          }
        }
        return this.tile = aZ, this.index = sZ, this.beforeBreak = GZ, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class SQ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.from = ZZ, this.to = fZ, this.wrapper = QZ, this.rank = aZ
      }
    }
    class LQ {
      constructor(ZZ, fZ, QZ) {
        this.cache = ZZ, this.root = fZ, this.blockWrappers = QZ, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(ZZ, fZ, QZ, aZ) {
        var sZ;
        this.flushBuffer();
        let GZ = this.ensureMarks(fZ, QZ),
          pZ = GZ.lastChild;
        if (pZ && pZ.isText() && !(8 & pZ.flags) && pZ.length + ZZ.length < 512) {
          this.cache.reused.set(pZ, 2), (GZ.children[GZ.children.length - 1] = new cQ(pZ.dom, pZ.text + ZZ)).parent = GZ
        } else GZ.append(aZ || cQ.of(ZZ, null === (sZ = this.cache.find(cQ)) || void 0 === sZ ? void 0 : sZ.dom));
        this.pos += ZZ.length, this.afterWidget = null
      }
      addComposition(ZZ, fZ) {
        let QZ = this.curLine;
        QZ.dom != fZ.line.dom && (QZ.setDOM(this.cache.reused.has(fZ.line) ? iQ(fZ.line.dom) : fZ.line.dom), this.cache.reused.set(fZ.line, 2));
        let aZ = QZ;
        for (let pZ = fZ.marks.length - 1; pZ >= 0; pZ--) {
          let ZZ = fZ.marks[pZ],
            QZ = aZ.lastChild;
          if (QZ instanceof JQ && QZ.mark.eq(ZZ.mark)) QZ.dom != ZZ.dom && QZ.setDOM(iQ(ZZ.dom)), aZ = QZ;
          else {
            if (this.cache.reused.get(ZZ)) {
              let fZ = vQ.get(ZZ.dom);
              fZ && fZ.setDOM(iQ(ZZ.dom))
            }
            let fZ = JQ.of(ZZ.mark, ZZ.dom);
            aZ.append(fZ), aZ = fZ
          }
          this.cache.reused.set(ZZ, 2)
        }
        let sZ = vQ.get(ZZ.text);
        sZ && this.cache.reused.set(sZ, 2);
        let GZ = new cQ(ZZ.text, ZZ.text.nodeValue);
        GZ.flags |= 8, aZ.append(GZ)
      }
      addInlineWidget(ZZ, fZ, QZ) {
        let aZ = this.afterWidget && 48 & ZZ.flags && (48 & this.afterWidget.flags) == (48 & ZZ.flags);
        aZ || this.flushBuffer();
        let sZ = this.ensureMarks(fZ, QZ);
        aZ || 16 & ZZ.flags || sZ.append(this.getBuffer(1)), sZ.append(ZZ), this.pos += ZZ.length, this.afterWidget = ZZ
      }
      addMark(ZZ, fZ, QZ) {
        this.flushBuffer(), this.ensureMarks(fZ, QZ).append(ZZ), this.pos += ZZ.length, this.afterWidget = null
      }
      addBlockWidget(ZZ) {
        this.getBlockPos().append(ZZ), this.pos += ZZ.length, this.lastBlock = ZZ, this.endLine()
      }
      continueWidget(ZZ) {
        (this.afterWidget || this.lastBlock).length += ZZ, this.pos += ZZ
      }
      addLineStart(ZZ, fZ) {
        var QZ;
        ZZ || (ZZ = tQ);
        let aZ = oQ.start(ZZ, fZ || (null === (QZ = this.cache.find(oQ)) || void 0 === QZ ? void 0 : QZ.dom), !!fZ);
        this.getBlockPos().append(this.lastBlock = this.curLine = aZ)
      }
      addLine(ZZ) {
        this.getBlockPos().append(ZZ), this.pos += ZZ.length, this.lastBlock = ZZ, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(ZZ) {
        this.blockPosCovered() || this.addLineStart(ZZ)
      }
      ensureLine(ZZ) {
        this.curLine || this.addLineStart(ZZ)
      }
      ensureMarks(ZZ, fZ) {
        var QZ;
        let aZ = this.curLine;
        for (let sZ = ZZ.length - 1; sZ >= 0; sZ--) {
          let GZ, pZ = ZZ[sZ];
          if (fZ > 0 && (GZ = aZ.lastChild) && GZ instanceof JQ && GZ.mark.eq(pZ)) aZ = GZ, fZ--;
          else {
            let ZZ = JQ.of(pZ, null === (QZ = this.cache.find(JQ, (ZZ => ZZ.mark.eq(pZ)))) || void 0 === QZ ? void 0 : QZ.dom);
            aZ.append(ZZ), aZ = ZZ, fZ = 0
          }
        }
        return aZ
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let ZZ = this.curLine.lastChild;
          ZZ && EQ(this.curLine, !1) && ("BR" == ZZ.dom.nodeName || !ZZ.isWidget() || bZ.ios && EQ(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(PQ, 0, 32) || new bQ(PQ.toDOM(), 0, PQ, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let ZZ = this.wrappers.length - 1; ZZ >= 0; ZZ--) this.wrappers[ZZ].to < this.pos && this.wrappers.splice(ZZ, 1);
        for (let ZZ = this.blockWrappers; ZZ.value && ZZ.from <= this.pos; ZZ.next())
          if (ZZ.to >= this.pos) {
            let fZ = new SQ(ZZ.from, ZZ.to, ZZ.value, ZZ.rank),
              QZ = this.wrappers.length;
            for (; QZ > 0 && (this.wrappers[QZ - 1].rank - fZ.rank || this.wrappers[QZ - 1].to - fZ.to) < 0;) QZ--;
            this.wrappers.splice(QZ, 0, fZ)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var ZZ;
        this.updateBlockWrappers();
        let fZ = this.root;
        for (let QZ of this.wrappers) {
          let aZ = fZ.lastChild;
          if (QZ.from < this.pos && aZ instanceof hQ && aZ.wrapper.eq(QZ.wrapper)) fZ = aZ;
          else {
            let aZ = hQ.of(QZ.wrapper, null === (ZZ = this.cache.find(hQ, (ZZ => ZZ.wrapper.eq(QZ.wrapper)))) || void 0 === ZZ ? void 0 : ZZ.dom);
            fZ.append(aZ), fZ = aZ
          }
        }
        return fZ
      }
      blockPosCovered() {
        let ZZ = this.lastBlock;
        return null != ZZ && !ZZ.breakAfter && (!ZZ.isWidget() || (160 & ZZ.flags) > 0)
      }
      getBuffer(ZZ) {
        let fZ = 2 | (ZZ < 0 ? 16 : 32),
          QZ = this.cache.find(AQ, void 0, 1);
        return QZ && (QZ.flags = fZ), QZ || new AQ(fZ)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class eQ {
      constructor(ZZ) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = ZZ.iter()
      }
      skip(ZZ) {
        this.textOff + ZZ <= this.text.length ? this.textOff += ZZ : (this.skipCount += ZZ - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(ZZ) {
        if (this.textOff == this.text.length) {
          let {
            value: fZ,
            lineBreak: QZ,
            done: aZ
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, aZ) throw new Error("Ran out of text content when drawing inline views");
          this.text = fZ;
          let sZ = this.textOff = Math.min(ZZ, fZ.length);
          return QZ ? null : fZ.slice(0, sZ)
        }
        let fZ = Math.min(this.text.length, this.textOff + ZZ),
          QZ = this.text.slice(this.textOff, fZ);
        return this.textOff = fZ, QZ
      }
    }
    const MQ = [bQ, oQ, cQ, JQ, AQ, hQ, zQ];
    for (let Pp = 0; Pp < MQ.length; Pp++) MQ[Pp].bucket = Pp;
    class XQ {
      constructor(ZZ) {
        this.view = ZZ, this.buckets = MQ.map((() => [])), this.index = MQ.map((() => 0)), this.reused = new Map
      }
      add(ZZ) {
        let fZ = ZZ.constructor.bucket,
          QZ = this.buckets[fZ];
        QZ.length < 6 ? QZ.push(ZZ) : QZ[this.index[fZ] = (this.index[fZ] + 1) % 6] = ZZ
      }
      find(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          aZ = ZZ.bucket,
          sZ = this.buckets[aZ],
          GZ = this.index[aZ];
        for (let pZ = sZ.length - 1; pZ >= 0; pZ--) {
          let ZZ = (pZ + GZ) % sZ.length,
            yZ = sZ[ZZ];
          if ((!fZ || fZ(yZ)) && !this.reused.has(yZ)) return sZ.splice(ZZ, 1), ZZ < GZ && this.index[aZ]--, this.reused.set(yZ, QZ), yZ
        }
        return null
      }
      findWidget(ZZ, fZ, QZ) {
        let aZ = this.buckets[0];
        if (aZ.length)
          for (let sZ = 0, GZ = 0;; sZ++) {
            if (sZ == aZ.length) {
              if (GZ) return null;
              GZ = 1, sZ = 0
            }
            let pZ = aZ[sZ];
            if (!this.reused.has(pZ) && (0 == GZ ? pZ.widget.compare(ZZ) : pZ.widget.constructor == ZZ.constructor && ZZ.updateDOM(pZ.dom, this.view, pZ.widget))) return aZ.splice(sZ, 1), sZ < this.index[0] && this.index[0]--, pZ.widget == ZZ && pZ.length == fZ && (497 & pZ.flags) == QZ ? (this.reused.set(pZ, 1), pZ) : (this.reused.set(pZ, 2), new bQ(pZ.dom, fZ, ZZ, -498 & pZ.flags | QZ))
          }
      }
      reuse(ZZ) {
        return this.reused.set(ZZ, 1), ZZ
      }
      maybeReuse(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(ZZ)) return this.reused.set(ZZ, fZ), ZZ.dom
      }
      clear() {
        for (let ZZ = 0; ZZ < this.buckets.length; ZZ++) this.buckets[ZZ].length = this.index[ZZ] = 0
      }
    }
    class dQ {
      constructor(ZZ, fZ, QZ, sZ, GZ) {
        this.view = ZZ, this.ma = sZ, this.disallowBlockEffectsFor = GZ, this.openWidget = !1, this.openMarks = 0, this.cache = new XQ(ZZ), this.text = new eQ(ZZ.state.doc), this.builder = new LQ(this.cache, new zQ(ZZ, ZZ.contentDOM), aZ.B.iter(QZ)), this.cache.reused.set(fZ, 2), this.old = new WQ(fZ), this.reuseWalker = {
          skip: (ZZ, fZ, QZ) => {
            if (this.cache.add(ZZ), ZZ.isComposite()) return !1
          },
          enter: ZZ => this.cache.add(ZZ),
          leave: () => {},
          break: () => {}
        }
      }
      run(ZZ, fZ) {
        let QZ = fZ && this.getCompositionContext(fZ.text);
        for (let aZ = 0, sZ = 0, GZ = 0;;) {
          let pZ = GZ < ZZ.length ? ZZ[GZ++] : null,
            yZ = pZ ? pZ.fromA : this.old.root.length;
          if (yZ > aZ) {
            let ZZ = yZ - aZ;
            this.preserve(ZZ, !GZ, !pZ), aZ = yZ, sZ += ZZ
          }
          if (!pZ) break;
          fZ && pZ.fromA <= fZ.range.fromA && pZ.toA >= fZ.range.toA ? (this.forward(pZ.fromA, fZ.range.fromA, fZ.range.fromA < fZ.range.toA ? 1 : -1), this.emit(sZ, fZ.range.fromB), this.cache.clear(), this.builder.addComposition(fZ, QZ), this.text.skip(fZ.range.toB - fZ.range.fromB), this.forward(fZ.range.fromA, pZ.toA), this.emit(fZ.range.toB, pZ.toB)) : (this.forward(pZ.fromA, pZ.toA), this.emit(sZ, pZ.toB)), sZ = pZ.toB, aZ = pZ.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(ZZ, fZ, QZ) {
        let aZ = function(ZZ) {
            let fZ = [];
            for (let QZ = ZZ.parents.length; QZ > 1; QZ--) {
              let aZ = QZ == ZZ.parents.length ? ZZ.tile : ZZ.parents[QZ].tile;
              aZ instanceof JQ && fZ.push(aZ.mark)
            }
            return fZ
          }(this.old),
          sZ = this.openMarks;
        this.old.advance(ZZ, QZ ? 1 : -1, {
          skip: (ZZ, fZ, QZ) => {
            if (ZZ.isWidget())
              if (this.openWidget) this.builder.continueWidget(QZ - fZ);
              else {
                let GZ = QZ > 0 || fZ < ZZ.length ? bQ.of(ZZ.widget, this.view, QZ - fZ, 496 & ZZ.flags, this.cache.maybeReuse(ZZ)) : this.cache.reuse(ZZ);
                256 & GZ.flags ? (GZ.flags &= -2, this.builder.addBlockWidget(GZ)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(GZ, aZ, sZ), sZ = aZ.length)
              }
            else if (ZZ.isText()) this.builder.ensureLine(null), fZ || QZ != ZZ.length || this.cache.reused.has(ZZ) ? (this.cache.add(ZZ), this.builder.addText(ZZ.text.slice(fZ, QZ), aZ, sZ)) : this.builder.addText(ZZ.text, aZ, sZ, this.cache.reuse(ZZ)), sZ = aZ.length;
            else if (ZZ.isLine()) ZZ.flags &= -2, this.cache.reused.set(ZZ, 1), this.builder.addLine(ZZ);
            else if (ZZ instanceof AQ) this.cache.add(ZZ);
            else {
              if (!(ZZ instanceof JQ)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(ZZ, aZ, sZ), this.cache.reused.set(ZZ, 1), sZ = aZ.length
            }
            this.openWidget = !1
          },
          enter: ZZ => {
            ZZ.isLine() ? this.builder.addLineStart(ZZ.attrs, this.cache.maybeReuse(ZZ)) : (this.cache.add(ZZ), ZZ instanceof JQ && aZ.unshift(ZZ.mark)), this.openWidget = !1
          },
          leave: ZZ => {
            ZZ.isLine() ? aZ.length && (aZ.length = sZ = 0) : ZZ instanceof JQ && (aZ.shift(), sZ = Math.min(sZ, aZ.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(ZZ)
      }
      emit(ZZ, fZ) {
        let QZ = null,
          sZ = this.builder,
          GZ = 0,
          pZ = aZ.B.spans(this.ma, ZZ, fZ, {
            point: (ZZ, fZ, aZ, pZ, yZ, rZ) => {
              if (aZ instanceof iZ) {
                if (this.disallowBlockEffectsFor[rZ]) {
                  if (aZ.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (fZ > this.view.state.doc.lineAt(ZZ).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (GZ = pZ.length, yZ > pZ.length) sZ.continueWidget(fZ - ZZ);
                else {
                  let GZ = aZ.widget || (aZ.block ? HQ.block : HQ.inline),
                    rZ = function(ZZ) {
                      let fZ = ZZ.isReplace ? (ZZ.startSide < 0 ? 64 : 0) | (ZZ.endSide > 0 ? 128 : 0) : ZZ.startSide > 0 ? 32 : 16;
                      ZZ.block && (fZ |= 256);
                      return fZ
                    }(aZ),
                    NZ = this.cache.findWidget(GZ, fZ - ZZ, rZ) || bQ.of(GZ, this.view, fZ - ZZ, rZ);
                  aZ.block ? (aZ.startSide > 0 && sZ.addLineStartIfNotCovered(QZ), sZ.addBlockWidget(NZ)) : (sZ.ensureLine(QZ), sZ.addInlineWidget(NZ, pZ, yZ))
                }
                QZ = null
              } else QZ = function(ZZ, fZ) {
                let QZ = fZ.spec.attributes,
                  aZ = fZ.spec.class;
                if (!QZ && !aZ) return ZZ;
                ZZ || (ZZ = {
                  class: "cm-line"
                });
                QZ && AZ(QZ, ZZ);
                aZ && (ZZ.class += " " + aZ);
                return ZZ
              }(QZ, aZ);
              fZ > ZZ && this.text.skip(fZ - ZZ)
            },
            span: (ZZ, fZ, aZ, GZ) => {
              for (let pZ = ZZ; pZ < fZ;) {
                let yZ = this.text.next(Math.min(512, fZ - pZ));
                null == yZ ? (sZ.addLineStartIfNotCovered(QZ), sZ.addBreak(), pZ++) : (sZ.ensureLine(QZ), sZ.addText(yZ, aZ, pZ == ZZ ? GZ : aZ.length), pZ += yZ.length), QZ = null
              }
            }
          });
        sZ.addLineStartIfNotCovered(QZ), this.openWidget = pZ > GZ, this.openMarks = pZ
      }
      forward(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        fZ - ZZ <= 10 ? this.old.advance(fZ - ZZ, QZ, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(fZ - ZZ - 10, -1), this.old.advance(5, QZ, this.reuseWalker))
      }
      getCompositionContext(ZZ) {
        let fZ = [],
          QZ = null;
        for (let aZ = ZZ.parentNode;; aZ = aZ.parentNode) {
          let ZZ = vQ.get(aZ);
          if (aZ == this.view.contentDOM) break;
          ZZ instanceof JQ ? fZ.push(ZZ) : (null === ZZ || void 0 === ZZ ? void 0 : ZZ.isLine()) ? QZ = ZZ : ZZ instanceof hQ || ("DIV" != aZ.nodeName || QZ || aZ == this.view.contentDOM ? QZ || fZ.push(JQ.of(new EZ({
            tagName: aZ.nodeName.toLowerCase(),
            attributes: eZ(aZ)
          }), aZ)) : QZ = new oQ(aZ, tQ))
        }
        return {
          line: QZ,
          marks: fZ
        }
      }
    }

    function EQ(ZZ, fZ) {
      let QZ = ZZ => {
        for (let aZ of ZZ.children)
          if ((fZ ? aZ.isText() : aZ.length) || QZ(aZ)) return !0;
        return !1
      };
      return QZ(ZZ)
    }
    const tQ = {
      class: "cm-line"
    };

    function iQ(ZZ) {
      let fZ = vQ.get(ZZ);
      return fZ && fZ.setDOM(ZZ.cloneNode()), ZZ
    }
    class HQ extends MZ {
      constructor(ZZ) {
        super(), this.tag = ZZ
      }
      eq(ZZ) {
        return ZZ.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(ZZ) {
        return ZZ.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    HQ.inline = new HQ("span"), HQ.block = new HQ("div");
    const PQ = new class extends MZ {
      toDOM() {
        return document.createElement("br")
      }
      get isHidden() {
        return !0
      }
      get editable() {
        return !0
      }
    };
    class UQ {
      constructor(ZZ) {
        this.view = ZZ, this.ma = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = dZ.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new zQ(ZZ, ZZ.contentDOM), this.updateInner([new IQ(0, 0, 0, ZZ.state.doc.length)], null)
      }
      update(ZZ) {
        var fZ;
        let QZ = ZZ.changedRanges;
        this.minWidth > 0 && QZ.length && (QZ.every((ZZ => {
          let {
            fromA: fZ,
            toA: QZ
          } = ZZ;
          return QZ < this.minWidthFrom || fZ > this.minWidthTo
        })) ? (this.minWidthFrom = ZZ.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = ZZ.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(ZZ);
        let sZ = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (fZ = this.domChanged) || void 0 === fZ ? void 0 : fZ.newSel) ? sZ = this.domChanged.newSel.head : function(ZZ, fZ) {
          let QZ = !1;
          fZ && ZZ.iterChangedRanges(((ZZ, aZ) => {
            ZZ < fZ.to && aZ > fZ.from && (QZ = !0)
          }));
          return QZ
        }(ZZ.changes, this.hasComposition) || ZZ.selectionSet || (sZ = ZZ.state.selection.main.head));
        let GZ = sZ > -1 ? function(ZZ, fZ, QZ) {
          let aZ = VQ(ZZ, QZ);
          if (!aZ) return null;
          let {
            node: sZ,
            from: GZ,
            to: pZ
          } = aZ, yZ = sZ.nodeValue;
          if (/[\n\r]/.test(yZ)) return null;
          if (ZZ.state.doc.sliceString(aZ.from, aZ.to) != yZ) return null;
          let rZ = fZ.invertedDesc;
          return {
            range: new IQ(rZ.mapPos(GZ), rZ.mapPos(pZ), GZ, pZ),
            text: sZ
          }
        }(this.view, ZZ.changes, sZ) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: fZ,
            to: aZ
          } = this.hasComposition;
          QZ = new IQ(fZ, aZ, ZZ.changes.mapPos(fZ, -1), ZZ.changes.mapPos(aZ, 1)).addToSet(QZ.slice())
        }
        this.hasComposition = GZ ? {
          from: GZ.range.fromB,
          to: GZ.range.toB
        } : null, (bZ.ie || bZ.chrome) && !GZ && ZZ && ZZ.state.doc.lines != ZZ.startState.doc.lines && (this.forceSelection = !0);
        let pZ = this.ma,
          yZ = this.blockWrappers;
        this.updateDeco();
        let rZ = function(ZZ, fZ, QZ) {
          let sZ = new DQ;
          return aZ.B.compare(ZZ, fZ, QZ, sZ), sZ.changes
        }(pZ, this.ma, ZZ.changes);
        rZ.length && (QZ = IQ.extendWithRanges(QZ, rZ));
        let NZ = function(ZZ, fZ, QZ) {
          let sZ = new YQ;
          return aZ.B.compare(ZZ, fZ, QZ, sZ), sZ.changes
        }(yZ, this.blockWrappers, ZZ.changes);
        return NZ.length && (QZ = IQ.extendWithRanges(QZ, NZ)), GZ && !QZ.some((ZZ => ZZ.fromA <= GZ.range.fromA && ZZ.toA >= GZ.range.toA)) && (QZ = GZ.range.addToSet(QZ.slice())), !(2 & this.tile.flags && 0 == QZ.length) && (this.updateInner(QZ, GZ), ZZ.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(ZZ, fZ) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: QZ
        } = this.view;
        QZ.ignore((() => {
          if (fZ || ZZ.length) {
            let QZ = this.tile,
              aZ = new dQ(this.view, QZ, this.blockWrappers, this.ma, this.dynamicDecorationMap);
            fZ && vQ.get(fZ.text) && aZ.cache.reused.set(vQ.get(fZ.text), 2), this.tile = aZ.run(ZZ, fZ), kQ(QZ, aZ.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let aZ = bZ.chrome || bZ.ios ? {
            node: QZ.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(aZ), !aZ || !aZ.written && QZ.selectionRange.focusNode == aZ.node && this.tile.dom.contains(aZ.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let aZ = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let sZ of this.tile.children) sZ.isWidget() && sZ.widget instanceof OQ && aZ.push(sZ.dom);
        QZ.updateGaps(aZ)
      }
      updateEditContextFormatting(ZZ) {
        this.editContextFormatting = this.editContextFormatting.map(ZZ.changes);
        for (let fZ of ZZ.transactions)
          for (let ZZ of fZ.effects) ZZ.is(Rf) && (this.editContextFormatting = ZZ.value)
      }
      updateSelection() {
        let ZZ = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: fZ
        } = this.tile, QZ = this.view.root.activeElement, aZ = QZ == fZ, sZ = !aZ && !(this.view.state.facet(lf) || fZ.tabIndex > -1) && DZ(fZ, this.view.observer.selectionRange) && !(QZ && fZ.contains(QZ));
        if (!(aZ || ZZ || sZ)) return;
        let GZ = this.forceSelection;
        this.forceSelection = !1;
        let pZ, yZ, rZ = this.view.state.selection.main;
        if (rZ.empty ? yZ = pZ = this.inlineDOMNearPos(rZ.anchor, rZ.assoc || 1) : (yZ = this.inlineDOMNearPos(rZ.head, rZ.head == rZ.from ? 1 : -1), pZ = this.inlineDOMNearPos(rZ.anchor, rZ.anchor == rZ.from ? 1 : -1)), bZ.gecko && rZ.empty && !this.hasComposition && (1 == (NZ = pZ).node.nodeType && NZ.node.firstChild && (0 == NZ.offset || "false" == NZ.node.childNodes[NZ.offset - 1].contentEditable) && (NZ.offset == NZ.node.childNodes.length || "false" == NZ.node.childNodes[NZ.offset].contentEditable))) {
          let ZZ = document.createTextNode("");
          this.view.observer.ignore((() => pZ.node.insertBefore(ZZ, pZ.node.childNodes[pZ.offset] || null))), pZ = yZ = new rf(ZZ, 0), GZ = !0
        }
        var NZ;
        let gZ = this.view.observer.selectionRange;
        !GZ && gZ.focusNode && (OZ(pZ.node, pZ.offset, gZ.anchorNode, gZ.anchorOffset) && OZ(yZ.node, yZ.offset, gZ.focusNode, gZ.focusOffset) || this.suppressWidgetCursorChange(gZ, rZ)) || (this.view.observer.ignore((() => {
          bZ.android && bZ.chrome && fZ.contains(gZ.focusNode) && function(ZZ, fZ) {
            for (let QZ = ZZ; QZ && QZ != fZ; QZ = QZ.assignedSlot || QZ.parentNode)
              if (1 == QZ.nodeType && "false" == QZ.contentEditable) return !0;
            return !1
          }(gZ.focusNode, fZ) && (fZ.blur(), fZ.focus({
            preventScroll: !0
          }));
          let ZZ = kZ(this.view.root);
          if (ZZ)
            if (rZ.empty) {
              if (bZ.gecko) {
                let ZZ = (aZ = pZ.node, GZ = pZ.offset, 1 != aZ.nodeType ? 0 : (GZ && "false" == aZ.childNodes[GZ - 1].contentEditable ? 1 : 0) | (GZ < aZ.childNodes.length && "false" == aZ.childNodes[GZ].contentEditable ? 2 : 0));
                if (ZZ && 3 != ZZ) {
                  let fZ = (1 == ZZ ? pf : yf)(pZ.node, pZ.offset);
                  fZ && (pZ = new rf(fZ.node, fZ.offset))
                }
              }
              ZZ.collapse(pZ.node, pZ.offset), null != rZ.bidiLevel && void 0 !== ZZ.caretBidiLevel && (ZZ.caretBidiLevel = rZ.bidiLevel)
            } else if (ZZ.extend) {
            ZZ.collapse(pZ.node, pZ.offset);
            try {
              ZZ.extend(yZ.node, yZ.offset)
            } catch (NZ) {}
          } else {
            let fZ = document.createRange();
            rZ.anchor > rZ.head && ([pZ, yZ] = [yZ, pZ]), fZ.setEnd(yZ.node, yZ.offset), fZ.setStart(pZ.node, pZ.offset), ZZ.removeAllRanges(), ZZ.addRange(fZ)
          } else;
          var aZ, GZ;
          sZ && this.view.root.activeElement == fZ && (fZ.blur(), QZ && QZ.focus())
        })), this.view.observer.setSelectionRange(pZ, yZ)), this.impreciseAnchor = pZ.precise ? null : new rf(gZ.anchorNode, gZ.anchorOffset), this.impreciseHead = yZ.precise ? null : new rf(gZ.focusNode, gZ.focusOffset)
      }
      suppressWidgetCursorChange(ZZ, fZ) {
        return this.hasComposition && fZ.empty && OZ(ZZ.focusNode, ZZ.focusOffset, ZZ.anchorNode, ZZ.anchorOffset) && this.posFromDOM(ZZ.focusNode, ZZ.focusOffset) == fZ.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: ZZ
        } = this, fZ = ZZ.state.selection.main, QZ = kZ(ZZ.root), {
          anchorNode: aZ,
          anchorOffset: sZ
        } = ZZ.observer.selectionRange;
        if (!QZ || !fZ.empty || !fZ.assoc || !QZ.modify) return;
        let GZ = this.lineAt(fZ.head, fZ.assoc);
        if (!GZ) return;
        let pZ = GZ.posAtStart;
        if (fZ.head == pZ || fZ.head == pZ + GZ.length) return;
        let yZ = this.coordsAt(fZ.head, -1),
          rZ = this.coordsAt(fZ.head, 1);
        if (!yZ || !rZ || yZ.bottom > rZ.top) return;
        let NZ = this.domAtPos(fZ.head + fZ.assoc, fZ.assoc);
        QZ.collapse(NZ.node, NZ.offset), QZ.modify("move", fZ.assoc < 0 ? "forward" : "backward", "lineboundary"), ZZ.observer.readSelectionRange();
        let gZ = ZZ.observer.selectionRange;
        ZZ.docView.posFromDOM(gZ.anchorNode, gZ.anchorOffset) != fZ.from && QZ.collapse(aZ, sZ)
      }
      posFromDOM(ZZ, fZ) {
        let QZ = this.tile.nearest(ZZ);
        if (!QZ) return 2 & this.tile.dom.compareDocumentPosition(ZZ) ? 0 : this.view.state.doc.length;
        let aZ = QZ.posAtStart;
        if (!QZ.isComposite()) return QZ.isText() ? ZZ == QZ.dom ? aZ + fZ : aZ + (fZ ? QZ.length : 0) : aZ;
        {
          let sZ;
          if (ZZ == QZ.dom) sZ = QZ.dom.childNodes[fZ];
          else {
            let aZ = 0 == mZ(ZZ) ? 0 : 0 == fZ ? -1 : 1;
            for (;;) {
              let fZ = ZZ.parentNode;
              if (fZ == QZ.dom) break;
              0 == aZ && fZ.firstChild != fZ.lastChild && (aZ = ZZ == fZ.firstChild ? -1 : 1), ZZ = fZ
            }
            sZ = aZ < 0 ? ZZ : ZZ.nextSibling
          }
          if (sZ == QZ.dom.firstChild) return aZ;
          for (; sZ && !vQ.get(sZ);) sZ = sZ.nextSibling;
          if (!sZ) return aZ + QZ.length;
          for (let ZZ = 0, fZ = aZ;; ZZ++) {
            let aZ = QZ.children[ZZ];
            if (aZ.dom == sZ) return fZ;
            fZ += aZ.length + aZ.breakAfter
          }
        }
      }
      domAtPos(ZZ, fZ) {
        let {
          tile: QZ,
          offset: aZ
        } = this.tile.resolveBlock(ZZ, fZ);
        return QZ.isWidget() ? QZ.domPosFor(ZZ, fZ) : QZ.domIn(aZ, fZ)
      }
      inlineDOMNearPos(ZZ, fZ) {
        let QZ, aZ, sZ = -1,
          GZ = !1,
          pZ = -1,
          yZ = !1;
        return this.tile.blockTiles(((fZ, rZ) => {
          if (fZ.isWidget()) {
            if (32 & fZ.flags && rZ >= ZZ) return !0;
            16 & fZ.flags && (GZ = !0)
          } else {
            let NZ = rZ + fZ.length;
            if (rZ <= ZZ && (QZ = fZ, sZ = ZZ - rZ, GZ = NZ < ZZ), NZ >= ZZ && !aZ && (aZ = fZ, pZ = ZZ - rZ, yZ = rZ > ZZ), rZ > ZZ && aZ) return !0
          }
        })), QZ || aZ ? (GZ && aZ ? QZ = null : yZ && QZ && (aZ = null), QZ && fZ < 0 || !aZ ? QZ.domIn(sZ, fZ) : aZ.domIn(pZ, fZ)) : this.domAtPos(ZZ, fZ)
      }
      coordsAt(ZZ, fZ) {
        let {
          tile: QZ,
          offset: aZ
        } = this.tile.resolveBlock(ZZ, fZ);
        return QZ.isWidget() ? QZ.widget instanceof OQ ? null : QZ.coordsInWidget(aZ, fZ, !0) : QZ.coordsIn(aZ, fZ)
      }
      lineAt(ZZ, fZ) {
        let {
          tile: QZ
        } = this.tile.resolveBlock(ZZ, fZ);
        return QZ.isLine() ? QZ : null
      }
      coordsForChar(ZZ) {
        let {
          tile: fZ,
          offset: QZ
        } = this.tile.resolveBlock(ZZ, 1);
        if (!fZ.isLine()) return null;
        return function ZZ(fZ, QZ) {
          if (fZ.isComposite())
            for (let aZ of fZ.children) {
              if (aZ.length >= QZ) {
                let fZ = ZZ(aZ, QZ);
                if (fZ) return fZ
              }
              if ((QZ -= aZ.length) < 0) break
            } else if (fZ.isText() && QZ < fZ.length) {
              let ZZ = (0, aZ.T)(fZ.text, QZ);
              if (ZZ == QZ) return null;
              let sZ = af(fZ.dom, QZ, ZZ).getClientRects();
              for (let fZ = 0; fZ < sZ.length; fZ++) {
                let ZZ = sZ[fZ];
                if (fZ == sZ.length - 1 || ZZ.top < ZZ.bottom && ZZ.left < ZZ.right) return ZZ
              }
            } return null
        }(fZ, QZ)
      }
      measureVisibleLineHeights(ZZ) {
        let fZ = [],
          {
            from: QZ,
            to: aZ
          } = ZZ,
          sZ = this.view.contentDOM.clientWidth,
          GZ = sZ > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          pZ = -1,
          yZ = this.view.textDirection == Nf.LTR,
          rZ = 0,
          NZ = (ZZ, gZ, IZ) => {
            for (let CZ = 0; CZ < ZZ.children.length && !(gZ > aZ); CZ++) {
              let aZ = ZZ.children[CZ],
                KZ = gZ + aZ.length,
                vZ = aZ.dom.getBoundingClientRect(),
                {
                  height: uZ
                } = vZ;
              if (IZ && !CZ && (rZ += vZ.top - IZ.top), aZ instanceof hQ) KZ > QZ && NZ(aZ, gZ, vZ);
              else if (gZ >= QZ && (rZ > 0 && fZ.push(-rZ), fZ.push(uZ + rZ), rZ = 0, GZ)) {
                let ZZ = aZ.dom.lastChild,
                  fZ = ZZ ? YZ(ZZ) : [];
                if (fZ.length) {
                  let ZZ = fZ[fZ.length - 1],
                    QZ = yZ ? ZZ.right - vZ.left : vZ.right - ZZ.left;
                  QZ > pZ && (pZ = QZ, this.minWidth = sZ, this.minWidthFrom = gZ, this.minWidthTo = KZ)
                }
              }
              IZ && CZ == ZZ.children.length - 1 && (rZ += IZ.bottom - vZ.bottom), gZ = KZ + aZ.breakAfter
            }
          };
        return NZ(this.tile, 0, null), fZ
      }
      textDirectionAt(ZZ) {
        let {
          tile: fZ
        } = this.tile.resolveBlock(ZZ, 1);
        return "rtl" == getComputedStyle(fZ.dom).direction ? Nf.RTL : Nf.LTR
      }
      measureTextSize() {
        let ZZ = this.tile.blockTiles((ZZ => {
          if (ZZ.isLine() && ZZ.children.length && ZZ.length <= 20) {
            let fZ, QZ = 0;
            for (let aZ of ZZ.children) {
              if (!aZ.isText() || /[^ -~]/.test(aZ.text)) return;
              let ZZ = YZ(aZ.dom);
              if (1 != ZZ.length) return;
              QZ += ZZ[0].width, fZ = ZZ[0].height
            }
            if (QZ) return {
              lineHeight: ZZ.dom.getBoundingClientRect().height,
              charWidth: QZ / ZZ.length,
              textHeight: fZ
            }
          }
        }));
        if (ZZ) return ZZ;
        let fZ, QZ, aZ, sZ = document.createElement("div");
        return sZ.className = "cm-line", sZ.style.width = "99999px", sZ.style.position = "absolute", sZ.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(sZ);
          let ZZ = YZ(sZ.firstChild)[0];
          fZ = sZ.getBoundingClientRect().height, QZ = ZZ && ZZ.width ? ZZ.width / 27 : 7, aZ = ZZ && ZZ.height ? ZZ.height : fZ, sZ.remove()
        })), {
          lineHeight: fZ,
          charWidth: QZ,
          textHeight: aZ
        }
      }
      computeBlockGapDeco() {
        let ZZ = [],
          fZ = this.view.viewState;
        for (let QZ = 0, aZ = 0;; aZ++) {
          let sZ = aZ == fZ.viewports.length ? null : fZ.viewports[aZ],
            GZ = sZ ? sZ.from - 1 : this.view.state.doc.length;
          if (GZ > QZ) {
            let aZ = (fZ.lineBlockAt(GZ).bottom - fZ.lineBlockAt(QZ).top) / this.view.scaleY;
            ZZ.push(dZ.replace({
              widget: new OQ(aZ),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(QZ, GZ))
          }
          if (!sZ) break;
          QZ = sZ.to + 1
        }
        return dZ.set(ZZ)
      }
      updateDeco() {
        let ZZ = 1,
          fZ = this.view.state.facet(QQ).map((fZ => (this.dynamicDecorationMap[ZZ++] = "function" == typeof fZ) ? fZ(this.view) : fZ)),
          QZ = !1,
          sZ = this.view.state.facet(sQ).map(((ZZ, fZ) => {
            let aZ = "function" == typeof ZZ;
            return aZ && (QZ = !0), aZ ? ZZ(this.view) : ZZ
          }));
        for (sZ.length && (this.dynamicDecorationMap[ZZ++] = QZ, fZ.push(aZ.B.join(sZ))), this.ma = [this.editContextFormatting, ...fZ, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; ZZ < this.ma.length;) this.dynamicDecorationMap[ZZ++] = !1;
        this.blockWrappers = this.view.state.facet(aQ).map((ZZ => "function" == typeof ZZ ? ZZ(this.view) : ZZ))
      }
      scrollIntoView(ZZ) {
        var fZ;
        if (ZZ.isSnapshot) {
          let fZ = this.view.viewState.lineBlockAt(ZZ.range.head);
          return this.view.scrollDOM.scrollTop = fZ.top - ZZ.yMargin, void(this.view.scrollDOM.scrollLeft = ZZ.xMargin)
        }
        for (let gZ of this.view.state.facet(Of)) try {
          if (gZ(this.view, ZZ.range, ZZ)) return !0
        } catch (NZ) {
          mf(this.view.state, NZ, "scroll handler")
        }
        let QZ, {
            range: aZ
          } = ZZ,
          sZ = this.coordsAt(aZ.head, null !== (fZ = aZ.assoc) && void 0 !== fZ ? fZ : aZ.empty ? 0 : aZ.head > aZ.anchor ? -1 : 1);
        if (!sZ) return;
        !aZ.empty && (QZ = this.coordsAt(aZ.anchor, aZ.anchor > aZ.head ? -1 : 1)) && (sZ = {
          left: Math.min(sZ.left, QZ.left),
          top: Math.min(sZ.top, QZ.top),
          right: Math.max(sZ.right, QZ.right),
          bottom: Math.max(sZ.bottom, QZ.bottom)
        });
        let GZ = NQ(this.view),
          pZ = {
            left: sZ.left - GZ.left,
            top: sZ.top - GZ.top,
            right: sZ.right + GZ.right,
            bottom: sZ.bottom + GZ.bottom
          },
          {
            offsetWidth: yZ,
            offsetHeight: rZ
          } = this.view.scrollDOM;
        if (function(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ) {
            let rZ = ZZ.ownerDocument,
              NZ = rZ.defaultView || window;
            for (let gZ = ZZ, IZ = !1; gZ && !IZ;)
              if (1 == gZ.nodeType) {
                let ZZ, CZ = gZ == rZ.body,
                  KZ = 1,
                  vZ = 1;
                if (CZ) ZZ = xZ(NZ);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(gZ).position) && (IZ = !0), gZ.scrollHeight <= gZ.clientHeight && gZ.scrollWidth <= gZ.clientWidth) {
                    gZ = gZ.assignedSlot || gZ.parentNode;
                    continue
                  }
                  let fZ = gZ.getBoundingClientRect();
                  ({
                    scaleX: KZ,
                    scaleY: vZ
                  } = wZ(gZ, fZ)), ZZ = {
                    left: fZ.left,
                    right: fZ.left + gZ.clientWidth * KZ,
                    top: fZ.top,
                    bottom: fZ.top + gZ.clientHeight * vZ
                  }
                }
                let uZ = 0,
                  qZ = 0;
                if ("nearest" == sZ) fZ.top < ZZ.top + pZ ? (qZ = fZ.top - (ZZ.top + pZ), QZ > 0 && fZ.bottom > ZZ.bottom + qZ && (qZ = fZ.bottom - ZZ.bottom + pZ)) : fZ.bottom > ZZ.bottom - pZ && (qZ = fZ.bottom - ZZ.bottom + pZ, QZ < 0 && fZ.top - qZ < ZZ.top && (qZ = fZ.top - (ZZ.top + pZ)));
                else {
                  let aZ = fZ.bottom - fZ.top,
                    GZ = ZZ.bottom - ZZ.top;
                  qZ = ("center" == sZ && aZ <= GZ ? fZ.top + aZ / 2 - GZ / 2 : "start" == sZ || "center" == sZ && QZ < 0 ? fZ.top - pZ : fZ.bottom - GZ + pZ) - ZZ.top
                }
                if ("nearest" == aZ ? fZ.left < ZZ.left + GZ ? (uZ = fZ.left - (ZZ.left + GZ), QZ > 0 && fZ.right > ZZ.right + uZ && (uZ = fZ.right - ZZ.right + GZ)) : fZ.right > ZZ.right - GZ && (uZ = fZ.right - ZZ.right + GZ, QZ < 0 && fZ.left < ZZ.left + uZ && (uZ = fZ.left - (ZZ.left + GZ))) : uZ = ("center" == aZ ? fZ.left + (fZ.right - fZ.left) / 2 - (ZZ.right - ZZ.left) / 2 : "start" == aZ == yZ ? fZ.left - GZ : fZ.right - (ZZ.right - ZZ.left) + GZ) - ZZ.left, uZ || qZ)
                  if (CZ) NZ.scrollBy(uZ, qZ);
                  else {
                    let ZZ = 0,
                      QZ = 0;
                    if (qZ) {
                      let ZZ = gZ.scrollTop;
                      gZ.scrollTop += qZ / vZ, QZ = (gZ.scrollTop - ZZ) * vZ
                    }
                    if (uZ) {
                      let fZ = gZ.scrollLeft;
                      gZ.scrollLeft += uZ / KZ, ZZ = (gZ.scrollLeft - fZ) * KZ
                    }
                    fZ = {
                      left: fZ.left - ZZ,
                      top: fZ.top - QZ,
                      right: fZ.right - ZZ,
                      bottom: fZ.bottom - QZ
                    }, ZZ && Math.abs(ZZ - uZ) < 1 && (aZ = "nearest"), QZ && Math.abs(QZ - qZ) < 1 && (sZ = "nearest")
                  } if (CZ) break;
                (fZ.top < ZZ.top || fZ.bottom > ZZ.bottom || fZ.left < ZZ.left || fZ.right > ZZ.right) && (fZ = {
                  left: Math.max(fZ.left, ZZ.left),
                  right: Math.min(fZ.right, ZZ.right),
                  top: Math.max(fZ.top, ZZ.top),
                  bottom: Math.min(fZ.bottom, ZZ.bottom)
                }), gZ = gZ.assignedSlot || gZ.parentNode
              } else {
                if (11 != gZ.nodeType) break;
                gZ = gZ.host
              }
          }(this.view.scrollDOM, pZ, aZ.head < aZ.anchor ? -1 : 1, ZZ.x, ZZ.y, Math.max(Math.min(ZZ.xMargin, yZ), -yZ), Math.max(Math.min(ZZ.yMargin, rZ), -rZ), this.view.textDirection == Nf.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (sZ.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || sZ.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let ZZ = this.view.docView.lineAt(aZ.head, 1);
          ZZ && ZZ.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(ZZ) {
        let fZ = ZZ => ZZ.isWidget() || ZZ.children.some(fZ);
        return fZ(this.tile.resolveBlock(ZZ, 1).tile)
      }
      destroy() {
        kQ(this.tile)
      }
    }

    function kQ(ZZ, fZ) {
      let QZ = null === fZ || void 0 === fZ ? void 0 : fZ.get(ZZ);
      if (1 != QZ) {
        null == QZ && ZZ.destroy();
        for (let QZ of ZZ.children) kQ(QZ, fZ)
      }
    }

    function VQ(ZZ, fZ) {
      let QZ = ZZ.observer.selectionRange;
      if (!QZ.focusNode) return null;
      let aZ = pf(QZ.focusNode, QZ.focusOffset),
        sZ = yf(QZ.focusNode, QZ.focusOffset),
        GZ = aZ || sZ;
      if (sZ && aZ && sZ.node != aZ.node) {
        let fZ = vQ.get(sZ.node);
        if (!fZ || fZ.isText() && fZ.text != sZ.node.nodeValue) GZ = sZ;
        else if (ZZ.docView.lastCompositionAfterCursor) {
          let ZZ = vQ.get(aZ.node);
          !ZZ || ZZ.isText() && ZZ.text != aZ.node.nodeValue || (GZ = sZ)
        }
      }
      if (ZZ.docView.lastCompositionAfterCursor = GZ != aZ, !GZ) return null;
      let pZ = fZ - GZ.offset;
      return {
        from: pZ,
        to: pZ + GZ.node.nodeValue.length,
        node: GZ.node
      }
    }
    let DQ = class {
      constructor() {
        this.changes = []
      }
      compareRange(ZZ, fZ) {
        PZ(ZZ, fZ, this.changes)
      }
      comparePoint(ZZ, fZ) {
        PZ(ZZ, fZ, this.changes)
      }
      boundChange(ZZ) {
        PZ(ZZ, ZZ, this.changes)
      }
    };
    class YQ {
      constructor() {
        this.changes = []
      }
      compareRange(ZZ, fZ) {
        PZ(ZZ, fZ, this.changes)
      }
      comparePoint() {}
      boundChange(ZZ) {
        PZ(ZZ, ZZ, this.changes)
      }
    }
    class OQ extends MZ {
      constructor(ZZ) {
        super(), this.height = ZZ
      }
      toDOM() {
        let ZZ = document.createElement("div");
        return ZZ.className = "cm-gap", this.updateDOM(ZZ), ZZ
      }
      eq(ZZ) {
        return ZZ.height == this.height
      }
      updateDOM(ZZ) {
        return ZZ.style.height = this.height + "px", !0
      }
      get editable() {
        return !0
      }
      get estimatedHeight() {
        return this.height
      }
      ignoreEvent() {
        return !1
      }
    }

    function FQ(ZZ, fZ, QZ) {
      let aZ = ZZ.lineBlockAt(fZ);
      if (Array.isArray(aZ.type)) {
        let ZZ;
        for (let sZ of aZ.type) {
          if (sZ.from > fZ) break;
          if (!(sZ.to < fZ)) {
            if (sZ.from < fZ && sZ.to > fZ) return sZ;
            ZZ && (sZ.type != XZ.Text || ZZ.type == sZ.type && !(QZ < 0 ? sZ.from < fZ : sZ.to > fZ)) || (ZZ = sZ)
          }
        }
        return ZZ || aZ
      }
      return aZ
    }

    function TQ(ZZ, fZ, QZ, aZ) {
      let sZ = ZZ.state.doc.lineAt(fZ.head),
        GZ = ZZ.bidiSpans(sZ),
        pZ = ZZ.textDirectionAt(sZ.from);
      for (let yZ = fZ, rZ = null;;) {
        let fZ = ef(sZ, GZ, pZ, yZ, QZ),
          NZ = Lf;
        if (!fZ) {
          if (sZ.number == (QZ ? ZZ.state.doc.lines : 1)) return yZ;
          NZ = "\n", sZ = ZZ.state.doc.line(sZ.number + (QZ ? 1 : -1)), GZ = ZZ.bidiSpans(sZ), fZ = ZZ.visualLineSide(sZ, !QZ)
        }
        if (rZ) {
          if (!rZ(NZ)) return yZ
        } else {
          if (!aZ) return fZ;
          rZ = aZ(NZ)
        }
        yZ = fZ
      }
    }

    function RQ(ZZ, fZ, QZ) {
      for (;;) {
        let aZ = 0;
        for (let sZ of ZZ) sZ.between(fZ - 1, fZ + 1, ((ZZ, sZ, GZ) => {
          if (fZ > ZZ && fZ < sZ) {
            let GZ = aZ || QZ || (fZ - ZZ < sZ - fZ ? -1 : 1);
            fZ = GZ < 0 ? ZZ : sZ, aZ = GZ
          }
        }));
        if (!aZ) return fZ
      }
    }

    function mQ(ZZ, fZ) {
      let QZ = null;
      for (let sZ = 0; sZ < fZ.PC.length; sZ++) {
        let GZ = fZ.PC[sZ],
          pZ = null;
        if (GZ.empty) {
          let fZ = RQ(ZZ, GZ.from, 0);
          fZ != GZ.from && (pZ = aZ.k.cursor(fZ, -1))
        } else {
          let fZ = RQ(ZZ, GZ.from, -1),
            QZ = RQ(ZZ, GZ.to, 1);
          fZ == GZ.from && QZ == GZ.to || (pZ = aZ.k.range(GZ.from == GZ.anchor ? fZ : QZ, GZ.from == GZ.head ? fZ : QZ))
        }
        pZ && (QZ || (QZ = fZ.PC.slice()), QZ[sZ] = pZ)
      }
      return QZ ? aZ.k.create(QZ, fZ.mainIndex) : fZ
    }

    function lQ(ZZ, fZ, QZ) {
      let sZ = RQ(ZZ.state.facet(GQ).map((fZ => fZ(ZZ))), QZ.from, fZ.head > QZ.from ? -1 : 1);
      return sZ == QZ.from ? QZ : aZ.k.cursor(sZ, sZ < QZ.from ? 1 : -1)
    }
    class xQ {
      constructor(ZZ, fZ) {
        this.pos = ZZ, this.assoc = fZ
      }
    }

    function wQ(ZZ, fZ, QZ, sZ) {
      let GZ, pZ = ZZ.contentDOM.getBoundingClientRect(),
        yZ = pZ.top + ZZ.viewState.paddingTop,
        {
          x: rZ,
          y: NZ
        } = fZ,
        gZ = NZ - yZ;
      for (;;) {
        if (gZ < 0) return new xQ(0, 1);
        if (gZ > ZZ.viewState.docHeight) return new xQ(ZZ.state.doc.length, -1);
        if (GZ = ZZ.elementAtHeight(gZ), null == sZ) break;
        if (GZ.type == XZ.Text) {
          if (sZ < 0 ? GZ.to < ZZ.viewport.from : GZ.from > ZZ.viewport.to) break;
          let fZ = ZZ.docView.coordsAt(sZ < 0 ? GZ.from : GZ.to, sZ > 0 ? -1 : 1);
          if (fZ && (sZ < 0 ? fZ.top <= gZ + yZ : fZ.bottom >= gZ + yZ)) break
        }
        let fZ = ZZ.viewState.heightOracle.textHeight / 2;
        gZ = sZ > 0 ? GZ.bottom + fZ : GZ.top - fZ
      }
      if (ZZ.viewport.from >= GZ.to || ZZ.viewport.to <= GZ.from) {
        if (QZ) return null;
        if (GZ.type == XZ.Text) {
          let fZ = function(ZZ, fZ, QZ, sZ, GZ) {
            let pZ = Math.round((sZ - fZ.left) * ZZ.defaultCharacterWidth);
            if (ZZ.lineWrapping && QZ.height > 1.5 * ZZ.defaultLineHeight) {
              let fZ = ZZ.viewState.heightOracle.textHeight;
              pZ += Math.floor((GZ - QZ.top - .5 * (ZZ.defaultLineHeight - fZ)) / fZ) * ZZ.viewState.heightOracle.lineLength
            }
            let yZ = ZZ.state.sliceDoc(QZ.from, QZ.to);
            return QZ.from + (0, aZ.X)(yZ, pZ, ZZ.state.tabSize)
          }(ZZ, pZ, GZ, rZ, NZ);
          return new xQ(fZ, fZ == GZ.from ? 1 : -1)
        }
      }
      if (GZ.type != XZ.Text) return gZ < (GZ.top + GZ.bottom) / 2 ? new xQ(GZ.from, 1) : new xQ(GZ.to, -1);
      let IZ = ZZ.docView.lineAt(GZ.from, 2);
      return IZ && IZ.length == GZ.length || (IZ = ZZ.docView.lineAt(GZ.from, -2)), new jQ(ZZ, rZ, NZ, ZZ.textDirectionAt(GZ.from)).scanTile(IZ, GZ.from)
    }
    class jQ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.view = ZZ, this.x = fZ, this.y = QZ, this.baseDir = aZ, this.line = null, this.spans = null
      }
      bidiSpansAt(ZZ) {
        return (!this.line || this.line.from > ZZ || this.line.to < ZZ) && (this.line = this.view.state.doc.lineAt(ZZ), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(ZZ, fZ) {
        let {
          line: QZ,
          spans: aZ
        } = this.bidiSpansAt(ZZ);
        return aZ[of.find(aZ, ZZ - QZ.from, -1, fZ)].level == this.baseDir
      }
      dirAt(ZZ, fZ) {
        let {
          line: QZ,
          spans: aZ
        } = this.bidiSpansAt(ZZ);
        return aZ[of.find(aZ, ZZ - QZ.from, -1, fZ)].dir
      }
      bidiIn(ZZ, fZ) {
        let {
          spans: QZ,
          line: aZ
        } = this.bidiSpansAt(ZZ);
        return QZ.length > 1 || QZ.length && (QZ[0].level != this.baseDir || QZ[0].to + aZ.from < fZ)
      }
      scan(ZZ, fZ) {
        let QZ, aZ, sZ, GZ = 0,
          pZ = ZZ.length - 1,
          yZ = new Set,
          rZ = this.bidiIn(ZZ[0], ZZ[pZ]),
          NZ = -1,
          gZ = 1e9;
        ZZ: for (; GZ < pZ;) {
          let IZ = pZ - GZ,
            CZ = GZ + pZ >> 1;
          fZ: if (yZ.has(CZ)) {
            let ZZ = GZ + Math.floor(Math.random() * IZ);
            for (let fZ = 0; fZ < IZ; fZ++) {
              if (!yZ.has(ZZ)) {
                CZ = ZZ;
                break fZ
              }
              ZZ++, ZZ == pZ && (ZZ = GZ)
            }
            break ZZ
          } yZ.add(CZ);
          let KZ = fZ(CZ);
          if (KZ)
            for (let fZ = 0; fZ < KZ.length; fZ++) {
              let yZ = KZ[fZ],
                IZ = 0;
              if (!(0 == yZ.width && KZ.length > 1)) {
                if (yZ.bottom < this.y)(!QZ || QZ.bottom < yZ.bottom) && (QZ = yZ), IZ = 1;
                else if (yZ.top > this.y)(!aZ || aZ.top > yZ.top) && (aZ = yZ), IZ = -1;
                else {
                  let ZZ = yZ.left > this.x ? this.x - yZ.left : yZ.right < this.x ? this.x - yZ.right : 0,
                    fZ = Math.abs(ZZ);
                  fZ < gZ && (NZ = CZ, gZ = fZ, sZ = yZ), ZZ && (IZ = ZZ < 0 == (this.baseDir == Nf.LTR) ? -1 : 1)
                } - 1 != IZ || rZ && !this.baseDirAt(ZZ[CZ], 1) ? 1 != IZ || rZ && !this.baseDirAt(ZZ[CZ + 1], -1) || (GZ = CZ + 1) : pZ = CZ
              }
            }
        }
        if (!sZ) {
          let sZ = QZ && (!aZ || this.y - QZ.bottom < aZ.top - this.y) ? QZ : aZ;
          return this.y = (sZ.top + sZ.bottom) / 2, this.scan(ZZ, fZ)
        }
        if (gZ) {
          if (QZ && QZ.bottom > sZ.top) return this.y = QZ.bottom - 1, this.scan(ZZ, fZ);
          if (aZ && aZ.top < sZ.bottom) return this.y = aZ.top + 1, this.scan(ZZ, fZ)
        }
        let IZ = (rZ ? this.dirAt(ZZ[NZ], 1) : this.baseDir) == Nf.LTR;
        return {
          i: NZ,
          after: this.x > (sZ.left + sZ.right) / 2 == IZ
        }
      }
      scanText(ZZ, fZ) {
        let QZ = [];
        for (let GZ = 0; GZ < ZZ.length; GZ = (0, aZ.T)(ZZ.text, GZ)) QZ.push(fZ + GZ);
        QZ.push(fZ + ZZ.length);
        let sZ = this.scan(QZ, (aZ => {
          let sZ = QZ[aZ] - fZ,
            GZ = QZ[aZ + 1] - fZ;
          return af(ZZ.dom, sZ, GZ).getClientRects()
        }));
        return sZ.after ? new xQ(QZ[sZ.i + 1], -1) : new xQ(QZ[sZ.i], 1)
      }
      scanTile(ZZ, fZ) {
        if (!ZZ.length) return new xQ(fZ, 1);
        if (1 == ZZ.children.length) {
          let QZ = ZZ.children[0];
          if (QZ.isText()) return this.scanText(QZ, fZ);
          if (QZ.isComposite()) return this.scanTile(QZ, fZ)
        }
        let QZ = [fZ];
        for (let pZ = 0, yZ = fZ; pZ < ZZ.children.length; pZ++) QZ.push(yZ += ZZ.children[pZ].length);
        let aZ = this.scan(QZ, (fZ => {
            let QZ = ZZ.children[fZ];
            return 48 & QZ.flags ? null : (1 == QZ.dom.nodeType ? QZ.dom : af(QZ.dom, 0, QZ.length)).getClientRects()
          })),
          sZ = ZZ.children[aZ.i],
          GZ = QZ[aZ.i];
        return sZ.isText() ? this.scanText(sZ, GZ) : sZ.isComposite() ? this.scanTile(sZ, GZ) : aZ.after ? new xQ(QZ[aZ.i + 1], -1) : new xQ(GZ, 1)
      }
    }
    const BQ = "\uffff";
    class Za {
      constructor(ZZ, fZ) {
        this.points = ZZ, this.view = fZ, this.text = "", this.lineSeparator = fZ.state.facet(aZ.n.lineSeparator)
      }
      append(ZZ) {
        this.text += ZZ
      }
      lineBreak() {
        this.text += BQ
      }
      readRange(ZZ, fZ) {
        if (!ZZ) return this;
        let QZ = ZZ.parentNode;
        for (let aZ = ZZ;;) {
          this.findPointBefore(QZ, aZ);
          let ZZ = this.text.length;
          this.readNode(aZ);
          let sZ = vQ.get(aZ),
            GZ = aZ.nextSibling;
          if (GZ == fZ) {
            (null === sZ || void 0 === sZ ? void 0 : sZ.breakAfter) && !GZ && QZ != this.view.contentDOM && this.lineBreak();
            break
          }
          let pZ = vQ.get(GZ);
          (sZ && pZ ? sZ.breakAfter : (sZ ? sZ.breakAfter : TZ(aZ)) || TZ(GZ) && ("BR" != aZ.nodeName || (null === sZ || void 0 === sZ ? void 0 : sZ.isWidget())) && this.text.length > ZZ) && !Qa(GZ, fZ) && this.lineBreak(), aZ = GZ
        }
        return this.findPointBefore(QZ, fZ), this
      }
      readTextNode(ZZ) {
        let fZ = ZZ.nodeValue;
        for (let QZ of this.points) QZ.node == ZZ && (QZ.pos = this.text.length + Math.min(QZ.offset, fZ.length));
        for (let QZ = 0, aZ = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let sZ, GZ = -1,
            pZ = 1;
          if (this.lineSeparator ? (GZ = fZ.indexOf(this.lineSeparator, QZ), pZ = this.lineSeparator.length) : (sZ = aZ.exec(fZ)) && (GZ = sZ.index, pZ = sZ[0].length), this.append(fZ.slice(QZ, GZ < 0 ? fZ.length : GZ)), GZ < 0) break;
          if (this.lineBreak(), pZ > 1)
            for (let fZ of this.points) fZ.node == ZZ && fZ.pos > this.text.length && (fZ.pos -= pZ - 1);
          QZ = GZ + pZ
        }
      }
      readNode(ZZ) {
        let fZ = vQ.get(ZZ),
          QZ = fZ && fZ.overrideDOMText;
        if (null != QZ) {
          this.findPointInside(ZZ, QZ.length);
          for (let ZZ = QZ.iter(); !ZZ.next().done;) ZZ.lineBreak ? this.lineBreak() : this.append(ZZ.value)
        } else 3 == ZZ.nodeType ? this.readTextNode(ZZ) : "BR" == ZZ.nodeName ? ZZ.nextSibling && this.lineBreak() : 1 == ZZ.nodeType && this.readRange(ZZ.firstChild, null)
      }
      findPointBefore(ZZ, fZ) {
        for (let QZ of this.points) QZ.node == ZZ && ZZ.childNodes[QZ.offset] == fZ && (QZ.pos = this.text.length)
      }
      findPointInside(ZZ, fZ) {
        for (let QZ of this.points)(3 == ZZ.nodeType ? QZ.node == ZZ : ZZ.contains(QZ.node)) && (QZ.pos = this.text.length + (fa(ZZ, QZ.node, QZ.offset) ? fZ : 0))
      }
    }

    function fa(ZZ, fZ, QZ) {
      for (;;) {
        if (!fZ || QZ < mZ(fZ)) return !1;
        if (fZ == ZZ) return !0;
        QZ = FZ(fZ) + 1, fZ = fZ.parentNode
      }
    }

    function Qa(ZZ, fZ) {
      let QZ;
      for (; ZZ != fZ && ZZ; ZZ = ZZ.nextSibling) {
        let fZ = vQ.get(ZZ);
        if (!(null === fZ || void 0 === fZ ? void 0 : fZ.isWidget())) return !1;
        fZ && (QZ || (QZ = [])).push(fZ)
      }
      if (QZ)
        for (let aZ of QZ) {
          let ZZ = aZ.overrideDOMText;
          if (null === ZZ || void 0 === ZZ ? void 0 : ZZ.length) return !1
        }
      return !0
    }
    class aa {
      constructor(ZZ, fZ) {
        this.node = ZZ, this.offset = fZ, this.pos = -1
      }
    }
    class sa {
      constructor(ZZ, fZ, QZ, sZ) {
        this.typeOver = sZ, this.bounds = null, this.text = "", this.domChanged = fZ > -1;
        let {
          impreciseHead: GZ,
          impreciseAnchor: pZ
        } = ZZ.docView, yZ = ZZ.state.selection;
        if (ZZ.state.readOnly && fZ > -1) this.newSel = null;
        else if (fZ > -1 && (this.bounds = Ga(ZZ.docView.tile, fZ, QZ, 0))) {
          let fZ = GZ || pZ ? [] : function(ZZ) {
              let fZ = [];
              if (ZZ.root.activeElement != ZZ.contentDOM) return fZ;
              let {
                anchorNode: QZ,
                anchorOffset: aZ,
                focusNode: sZ,
                focusOffset: GZ
              } = ZZ.observer.selectionRange;
              QZ && (fZ.push(new aa(QZ, aZ)), sZ == QZ && GZ == aZ || fZ.push(new aa(sZ, GZ)));
              return fZ
            }(ZZ),
            QZ = new Za(fZ, ZZ);
          QZ.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = QZ.text, this.newSel = function(ZZ, fZ) {
            if (0 == ZZ.length) return null;
            let QZ = ZZ[0].pos,
              sZ = 2 == ZZ.length ? ZZ[1].pos : QZ;
            return QZ > -1 && sZ > -1 ? aZ.k.single(QZ + fZ, sZ + fZ) : null
          }(fZ, this.bounds.from)
        } else {
          let fZ = ZZ.observer.selectionRange,
            QZ = GZ && GZ.node == fZ.focusNode && GZ.offset == fZ.focusOffset || !VZ(ZZ.contentDOM, fZ.focusNode) ? yZ.main.head : ZZ.docView.posFromDOM(fZ.focusNode, fZ.focusOffset),
            sZ = pZ && pZ.node == fZ.anchorNode && pZ.offset == fZ.anchorOffset || !VZ(ZZ.contentDOM, fZ.anchorNode) ? yZ.main.anchor : ZZ.docView.posFromDOM(fZ.anchorNode, fZ.anchorOffset),
            rZ = ZZ.viewport;
          if ((bZ.ios || bZ.chrome) && yZ.main.empty && QZ != sZ && (rZ.from > 0 || rZ.to < ZZ.state.doc.length)) {
            let fZ = Math.min(QZ, sZ),
              aZ = Math.max(QZ, sZ),
              GZ = rZ.from - fZ,
              pZ = rZ.to - aZ;
            0 != GZ && 1 != GZ && 0 != fZ || 0 != pZ && -1 != pZ && aZ != ZZ.state.doc.length || (QZ = 0, sZ = ZZ.state.doc.length)
          }
          if (ZZ.inputState.composing > -1 && yZ.PC.length > 1) this.newSel = yZ.replaceRange(aZ.k.range(sZ, QZ));
          else if (ZZ.lineWrapping && sZ == QZ && (!yZ.main.empty || yZ.main.head != QZ) && ZZ.inputState.lastTouchTime > Date.now() - 100) {
            let fZ = ZZ.coordsAtPos(QZ, -1),
              sZ = 0;
            fZ && (sZ = ZZ.inputState.lastTouchY <= fZ.bottom ? -1 : 1), this.newSel = aZ.k.create([aZ.k.cursor(QZ, sZ)])
          } else this.newSel = aZ.k.single(sZ, QZ)
        }
      }
    }

    function Ga(ZZ, fZ, QZ, aZ) {
      if (ZZ.isComposite()) {
        let sZ = -1,
          GZ = -1,
          pZ = -1,
          yZ = -1;
        for (let rZ = 0, NZ = aZ, gZ = aZ; rZ < ZZ.children.length; rZ++) {
          let aZ = ZZ.children[rZ],
            IZ = NZ + aZ.length;
          if (NZ < fZ && IZ > QZ) return Ga(aZ, fZ, QZ, NZ);
          if (IZ >= fZ && -1 == sZ && (sZ = rZ, GZ = NZ), NZ > QZ && aZ.dom.parentNode == ZZ.dom) {
            pZ = rZ, yZ = gZ;
            break
          }
          gZ = IZ, NZ = IZ + aZ.breakAfter
        }
        return {
          from: GZ,
          to: yZ < 0 ? aZ + ZZ.length : yZ,
          startDOM: (sZ ? ZZ.children[sZ - 1].dom.nextSibling : null) || ZZ.dom.firstChild,
          endDOM: pZ < ZZ.children.length && pZ >= 0 ? ZZ.children[pZ].dom : null
        }
      }
      return ZZ.isText() ? {
        from: aZ,
        to: aZ + ZZ.length,
        startDOM: ZZ.dom,
        endDOM: ZZ.dom.nextSibling
      } : null
    }

    function pa(ZZ, fZ) {
      let QZ, {
          newSel: sZ
        } = fZ,
        {
          state: GZ
        } = ZZ,
        pZ = GZ.selection.main,
        yZ = ZZ.inputState.lastKeyTime > Date.now() - 100 ? ZZ.inputState.lastKeyCode : -1;
      if (fZ.bounds) {
        let {
          from: ZZ,
          to: sZ
        } = fZ.bounds, rZ = pZ.from, NZ = null;
        (8 === yZ || bZ.android && fZ.text.length < sZ - ZZ) && (rZ = pZ.to, NZ = "end");
        let gZ, IZ, CZ = GZ.doc.sliceString(ZZ, sZ, BQ);
        !pZ.empty && pZ.from >= ZZ && pZ.to <= sZ && (fZ.typeOver || CZ != fZ.text) && CZ.slice(0, pZ.from - ZZ) == fZ.text.slice(0, pZ.from - ZZ) && CZ.slice(pZ.to - ZZ) == fZ.text.slice(gZ = fZ.text.length - (CZ.length - (pZ.to - ZZ))) ? QZ = {
          from: pZ.from,
          to: pZ.to,
          insert: aZ.H.of(fZ.text.slice(pZ.from - ZZ, gZ).split(BQ))
        } : (IZ = ra(CZ, fZ.text, rZ - ZZ, NZ)) && (bZ.chrome && 13 == yZ && IZ.toB == IZ.from + 2 && fZ.text.slice(IZ.from, IZ.toB) == BQ + BQ && IZ.toB--, QZ = {
          from: ZZ + IZ.from,
          to: ZZ + IZ.toA,
          insert: aZ.H.of(fZ.text.slice(IZ.from, IZ.toB).split(BQ))
        })
      } else sZ && (!ZZ.hasFocus && GZ.facet(lf) || Na(sZ, pZ)) && (sZ = null);
      if (!QZ && !sZ) return !1;
      if ((bZ.mac || bZ.android) && QZ && QZ.from == QZ.to && QZ.from == pZ.head - 1 && /^\. ?$/.test(QZ.insert.toString()) && "off" == ZZ.contentDOM.getAttribute("autocorrect") ? (sZ && 2 == QZ.insert.length && (sZ = aZ.k.single(sZ.main.anchor - 1, sZ.main.head - 1)), QZ = {
          from: QZ.from,
          to: QZ.to,
          insert: aZ.H.of([QZ.insert.toString().replace(".", " ")])
        }) : GZ.doc.lineAt(pZ.from).to < pZ.to && ZZ.docView.lineHasWidget(pZ.to) && ZZ.inputState.insertingTextAt > Date.now() - 50 ? QZ = {
          from: pZ.from,
          to: pZ.to,
          insert: GZ.toText(ZZ.inputState.insertingText)
        } : bZ.chrome && QZ && QZ.from == QZ.to && QZ.from == pZ.head && "\n " == QZ.insert.toString() && ZZ.lineWrapping && (sZ && (sZ = aZ.k.single(sZ.main.anchor - 1, sZ.main.head - 1)), QZ = {
          from: pZ.from,
          to: pZ.to,
          insert: aZ.H.of([" "])
        }), QZ) return ya(ZZ, QZ, sZ, yZ);
      if (sZ && !Na(sZ, pZ)) {
        let fZ = !1,
          QZ = "select";
        return ZZ.inputState.lastSelectionTime > Date.now() - 50 && ("select" == ZZ.inputState.lastSelectionOrigin && (fZ = !0), QZ = ZZ.inputState.lastSelectionOrigin, "select.pointer" == QZ && (sZ = mQ(GZ.facet(GQ).map((fZ => fZ(ZZ))), sZ))), ZZ.dispatch({
          selection: sZ,
          scrollIntoView: fZ,
          userEvent: QZ
        }), !0
      }
      return !1
    }

    function ya(ZZ, fZ, QZ) {
      let sZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (bZ.ios && ZZ.inputState.flushIOSKey(fZ)) return !0;
      let GZ = ZZ.state.selection.main;
      if (bZ.android && (fZ.to == GZ.to && (fZ.from == GZ.from || fZ.from == GZ.from - 1 && " " == ZZ.state.sliceDoc(fZ.from, GZ.from)) && 1 == fZ.insert.length && 2 == fZ.insert.lines && sf(ZZ.contentDOM, "Enter", 13) || (fZ.from == GZ.from - 1 && fZ.to == GZ.to && 0 == fZ.insert.length || 8 == sZ && fZ.insert.length < fZ.to - fZ.from && fZ.to > GZ.head) && sf(ZZ.contentDOM, "Backspace", 8) || fZ.from == GZ.from && fZ.to == GZ.to + 1 && 0 == fZ.insert.length && sf(ZZ.contentDOM, "Delete", 46))) return !0;
      let pZ, yZ = fZ.insert.toString();
      ZZ.inputState.composing >= 0 && ZZ.inputState.composing++;
      let rZ = () => pZ || (pZ = function(ZZ, fZ, QZ) {
        let sZ, GZ = ZZ.state,
          pZ = GZ.selection.main,
          yZ = -1;
        if (fZ.from == fZ.to && fZ.from < pZ.from || fZ.from > pZ.to) {
          let QZ = fZ.from < pZ.from ? -1 : 1,
            aZ = QZ < 0 ? pZ.from : pZ.to,
            sZ = RQ(GZ.facet(GQ).map((fZ => fZ(ZZ))), aZ, QZ);
          fZ.from == sZ && (yZ = sZ)
        }
        if (yZ > -1) sZ = {
          changes: fZ,
          selection: aZ.k.cursor(fZ.from + fZ.insert.length, -1)
        };
        else if (fZ.from >= pZ.from && fZ.to <= pZ.to && fZ.to - fZ.from >= (pZ.to - pZ.from) / 3 && (!QZ || QZ.main.empty && QZ.main.from == fZ.from + fZ.insert.length) && ZZ.inputState.composing < 0) {
          let QZ = pZ.from < fZ.from ? GZ.sliceDoc(pZ.from, fZ.from) : "",
            aZ = pZ.to > fZ.to ? GZ.sliceDoc(fZ.to, pZ.to) : "";
          sZ = GZ.replaceSelection(ZZ.state.toText(QZ + fZ.insert.sliceString(0, void 0, ZZ.state.lineBreak) + aZ))
        } else {
          let yZ = GZ.changes(fZ),
            rZ = QZ && QZ.main.to <= yZ.newLength ? QZ.main : void 0;
          if (GZ.selection.PC.length > 1 && (ZZ.inputState.composing >= 0 || ZZ.inputState.compositionPendingChange) && fZ.to <= pZ.to + 10 && fZ.to >= pZ.to - 10) {
            let NZ, gZ = ZZ.state.sliceDoc(fZ.from, fZ.to),
              IZ = QZ && VQ(ZZ, QZ.main.head);
            if (IZ) {
              let ZZ = fZ.insert.length - (fZ.to - fZ.from);
              NZ = {
                from: IZ.from,
                to: IZ.to - ZZ
              }
            } else NZ = ZZ.state.doc.lineAt(pZ.head);
            let CZ = pZ.to - fZ.to;
            sZ = GZ.changeByRange((QZ => {
              if (QZ.from == pZ.from && QZ.to == pZ.to) return {
                changes: yZ,
                range: rZ || QZ.map(yZ)
              };
              let sZ = QZ.to - CZ,
                IZ = sZ - gZ.length;
              if (ZZ.state.sliceDoc(IZ, sZ) != gZ || sZ >= NZ.from && IZ <= NZ.to) return {
                range: QZ
              };
              let KZ = GZ.changes({
                  from: IZ,
                  to: sZ,
                  insert: fZ.insert
                }),
                vZ = QZ.to - pZ.to;
              return {
                changes: KZ,
                range: rZ ? aZ.k.range(Math.max(0, rZ.anchor + vZ), Math.max(0, rZ.head + vZ)) : QZ.map(KZ)
              }
            }))
          } else sZ = {
            changes: yZ,
            selection: rZ && GZ.selection.replaceRange(rZ)
          }
        }
        let rZ = "input.type";
        (ZZ.composing || ZZ.inputState.compositionPendingChange && ZZ.inputState.compositionEndedAt > Date.now() - 50) && (ZZ.inputState.compositionPendingChange = !1, rZ += ".compose", ZZ.inputState.compositionFirstChange && (rZ += ".start", ZZ.inputState.compositionFirstChange = !1));
        return GZ.update(sZ, {
          userEvent: rZ,
          scrollIntoView: !0
        })
      }(ZZ, fZ, QZ));
      return ZZ.state.facet(Pf).some((QZ => QZ(ZZ, fZ.from, fZ.to, yZ, rZ))) || ZZ.dispatch(rZ()), !0
    }

    function ra(ZZ, fZ, QZ, aZ) {
      let sZ = Math.min(ZZ.length, fZ.length),
        GZ = 0;
      for (; GZ < sZ && ZZ.charCodeAt(GZ) == fZ.charCodeAt(GZ);) GZ++;
      if (GZ == sZ && ZZ.length == fZ.length) return null;
      let pZ = ZZ.length,
        yZ = fZ.length;
      for (; pZ > 0 && yZ > 0 && ZZ.charCodeAt(pZ - 1) == fZ.charCodeAt(yZ - 1);) pZ--, yZ--;
      if ("end" == aZ) {
        QZ -= pZ + Math.max(0, GZ - Math.min(pZ, yZ)) - GZ
      }
      if (pZ < GZ && ZZ.length < fZ.length) {
        GZ -= QZ <= GZ && QZ >= pZ ? GZ - QZ : 0, yZ = GZ + (yZ - pZ), pZ = GZ
      } else if (yZ < GZ) {
        GZ -= QZ <= GZ && QZ >= yZ ? GZ - QZ : 0, pZ = GZ + (pZ - yZ), yZ = GZ
      }
      return {
        from: GZ,
        toA: pZ,
        toB: yZ
      }
    }

    function Na(ZZ, fZ) {
      return fZ.head == ZZ.main.head && fZ.anchor == ZZ.main.anchor
    }
    class ga {
      setSelectionOrigin(ZZ) {
        this.lastSelectionOrigin = ZZ, this.lastSelectionTime = Date.now()
      }
      constructor(ZZ) {
        this.view = ZZ, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = ZZ.hasFocus, bZ.safari && ZZ.contentDOM.addEventListener("input", (() => null)), bZ.gecko && function(ZZ) {
          ia.has(ZZ) || (ia.add(ZZ), ZZ.addEventListener("copy", (() => {})), ZZ.addEventListener("cut", (() => {})))
        }(ZZ.contentDOM.ownerDocument)
      }
      handleEvent(ZZ) {
        (function(ZZ, fZ) {
          if (!fZ.bubbles) return !0;
          if (fZ.defaultPrevented) return !1;
          for (let QZ, aZ = fZ.target; aZ != ZZ.contentDOM; aZ = aZ.parentNode)
            if (!aZ || 11 == aZ.nodeType || (QZ = vQ.get(aZ)) && QZ.isWidget() && !QZ.isHidden && QZ.widget.ignoreEvent(fZ)) return !1;
          return !0
        })(this.view, ZZ) && !this.ignoreDuringComposition(ZZ) && ("keydown" == ZZ.type && this.keydown(ZZ) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(ZZ.type, ZZ))) : this.runHandlers(ZZ.type, ZZ)))
      }
      runHandlers(ZZ, fZ) {
        let QZ = this.handlers[ZZ];
        if (QZ) {
          for (let ZZ of QZ.observers) ZZ(this.view, fZ);
          for (let ZZ of QZ.handlers) {
            if (fZ.defaultPrevented) break;
            if (ZZ(this.view, fZ)) {
              fZ.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(ZZ) {
        let fZ = Ca(ZZ),
          QZ = this.handlers,
          aZ = this.view.contentDOM;
        for (let sZ in fZ)
          if ("scroll" != sZ) {
            let ZZ = !fZ[sZ].handlers.length,
              GZ = QZ[sZ];
            GZ && ZZ != !GZ.handlers.length && (aZ.removeEventListener(sZ, this.handleEvent), GZ = null), GZ || aZ.addEventListener(sZ, this.handleEvent, {
              passive: ZZ
            })
          } for (let sZ in QZ) "scroll" == sZ || fZ[sZ] || aZ.removeEventListener(sZ, this.handleEvent);
        this.handlers = fZ
      }
      keydown(ZZ) {
        if (this.lastKeyCode = ZZ.keyCode, this.lastKeyTime = Date.now(), 9 == ZZ.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != ZZ.keyCode && ua.indexOf(ZZ.keyCode) < 0 && (this.tabFocusMode = -1), bZ.android && bZ.chrome && !ZZ.synthetic && (13 == ZZ.keyCode || 8 == ZZ.keyCode)) return this.view.observer.delayAndroidKey(ZZ.key, ZZ.keyCode), !0;
        let fZ;
        return !bZ.ios || ZZ.synthetic || ZZ.altKey || ZZ.metaKey || ZZ.shiftKey || !((fZ = Ka.find((fZ => fZ.keyCode == ZZ.keyCode))) && !ZZ.ctrlKey || va.indexOf(ZZ.key) > -1 && ZZ.ctrlKey) ? (229 != ZZ.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = fZ || ZZ, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(ZZ) {
        let fZ = this.pendingIOSKey;
        return !!fZ && (!("Enter" == fZ.key && ZZ && ZZ.from < ZZ.to && /^\S+$/.test(ZZ.insert.toString())) && (this.pendingIOSKey = void 0, sf(this.view.contentDOM, fZ.key, fZ.keyCode, fZ instanceof KeyboardEvent ? fZ : void 0)))
      }
      ignoreDuringComposition(ZZ) {
        return !(!/^key/.test(ZZ.type) || ZZ.synthetic) && (this.composing > 0 || !!(bZ.safari && !bZ.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(ZZ) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = ZZ
      }
      update(ZZ) {
        this.view.observer.update(ZZ), this.mouseSelection && this.mouseSelection.update(ZZ), this.draggedContent && ZZ.docChanged && (this.draggedContent = this.draggedContent.map(ZZ.changes)), ZZ.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function Ia(ZZ, fZ) {
      return (QZ, aZ) => {
        try {
          return fZ.call(ZZ, aZ, QZ)
        } catch (sZ) {
          mf(QZ.state, sZ)
        }
      }
    }

    function Ca(ZZ) {
      let fZ = Object.create(null);

      function QZ(ZZ) {
        return fZ[ZZ] || (fZ[ZZ] = {
          observers: [],
          handlers: []
        })
      }
      for (let aZ of ZZ) {
        let ZZ = aZ.spec,
          fZ = ZZ && ZZ.plugin.domEventHandlers,
          sZ = ZZ && ZZ.plugin.domEventObservers;
        if (fZ)
          for (let GZ in fZ) {
            let ZZ = fZ[GZ];
            ZZ && QZ(GZ).handlers.push(Ia(aZ.value, ZZ))
          }
        if (sZ)
          for (let GZ in sZ) {
            let ZZ = sZ[GZ];
            ZZ && QZ(GZ).observers.push(Ia(aZ.value, ZZ))
          }
      }
      for (let aZ in ha) QZ(aZ).handlers.push(ha[aZ]);
      for (let aZ in oa) QZ(aZ).observers.push(oa[aZ]);
      return fZ
    }
    const Ka = [{
        key: "Backspace",
        keyCode: 8,
        inputType: "deleteContentBackward"
      }, {
        key: "Enter",
        keyCode: 13,
        inputType: "insertParagraph"
      }, {
        key: "Enter",
        keyCode: 13,
        inputType: "insertLineBreak"
      }, {
        key: "Delete",
        keyCode: 46,
        inputType: "deleteContentForward"
      }],
      va = "dthko",
      ua = [16, 17, 18, 20, 91, 92, 224, 225];

    function qa(ZZ) {
      return .7 * Math.max(0, ZZ) + 8
    }
    class za {
      constructor(ZZ, fZ, QZ, sZ) {
        this.view = ZZ, this.startEvent = fZ, this.style = QZ, this.mustSelect = sZ, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = fZ, this.scrollParents = jZ(ZZ.contentDOM), this.atoms = ZZ.state.facet(GQ).map((fZ => fZ(ZZ)));
        let GZ = ZZ.contentDOM.ownerDocument;
        GZ.addEventListener("mousemove", this.move = this.move.bind(this)), GZ.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = fZ.shiftKey, this.multiple = ZZ.state.facet(aZ.n.allowMultipleSelections) && function(ZZ, fZ) {
          let QZ = ZZ.state.facet(Xf);
          return QZ.length ? QZ[0](fZ) : bZ.mac ? fZ.metaKey : fZ.ctrlKey
        }(ZZ, fZ), this.dragging = !(! function(ZZ, fZ) {
          let {
            main: QZ
          } = ZZ.state.selection;
          if (QZ.empty) return !1;
          let aZ = kZ(ZZ.root);
          if (!aZ || 0 == aZ.rangeCount) return !0;
          let sZ = aZ.getRangeAt(0).getClientRects();
          for (let GZ = 0; GZ < sZ.length; GZ++) {
            let ZZ = sZ[GZ];
            if (ZZ.left <= fZ.clientX && ZZ.right >= fZ.clientX && ZZ.top <= fZ.clientY && ZZ.bottom >= fZ.clientY) return !0
          }
          return !1
        }(ZZ, fZ) || 1 != ea(fZ)) && null
      }
      start(ZZ) {
        !1 === this.dragging && this.select(ZZ)
      }
      move(ZZ) {
        if (0 == ZZ.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (fZ = this.startEvent, QZ = ZZ, Math.max(Math.abs(fZ.clientX - QZ.clientX), Math.abs(fZ.clientY - QZ.clientY)) < 10)) return;
        var fZ, QZ;
        this.select(this.lastEvent = ZZ);
        let aZ = 0,
          sZ = 0,
          GZ = 0,
          pZ = 0,
          yZ = this.view.win.innerWidth,
          rZ = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: GZ,
          right: yZ
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: pZ,
          bottom: rZ
        } = this.scrollParents.y.getBoundingClientRect());
        let NZ = NQ(this.view);
        ZZ.clientX - NZ.left <= GZ + 6 ? aZ = -qa(GZ - ZZ.clientX) : ZZ.clientX + NZ.right >= yZ - 6 && (aZ = qa(ZZ.clientX - yZ)), ZZ.clientY - NZ.top <= pZ + 6 ? sZ = -qa(pZ - ZZ.clientY) : ZZ.clientY + NZ.bottom >= rZ - 6 && (sZ = qa(ZZ.clientY - rZ)), this.setScrollSpeed(aZ, sZ)
      }
      up(ZZ) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || ZZ.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let ZZ = this.view.contentDOM.ownerDocument;
        ZZ.removeEventListener("mousemove", this.move), ZZ.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(ZZ, fZ) {
        this.scrollSpeed = {
          x: ZZ,
          y: fZ
        }, ZZ || fZ ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: ZZ,
          y: fZ
        } = this.scrollSpeed;
        ZZ && this.scrollParents.x && (this.scrollParents.x.scrollLeft += ZZ, ZZ = 0), fZ && this.scrollParents.y && (this.scrollParents.y.scrollTop += fZ, fZ = 0), (ZZ || fZ) && this.view.win.scrollBy(ZZ, fZ), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(ZZ) {
        let {
          view: fZ
        } = this, QZ = mQ(this.atoms, this.style.get(ZZ, this.extend, this.multiple));
        !this.mustSelect && QZ.eq(fZ.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: QZ,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(ZZ) {
        ZZ.transactions.some((ZZ => ZZ.isUserEvent("input.type"))) ? this.destroy() : this.style.update(ZZ) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const ha = Object.create(null),
      oa = Object.create(null),
      na = bZ.ie && bZ.ie_version < 15 || bZ.ios && bZ.webkit_version < 604;

    function Ja(ZZ, fZ, QZ) {
      for (let aZ of ZZ.facet(fZ)) QZ = aZ(QZ, ZZ);
      return QZ
    }

    function ca(ZZ, fZ) {
      fZ = Ja(ZZ.state, kf, fZ);
      let QZ, {
          state: sZ
        } = ZZ,
        GZ = 1,
        pZ = sZ.toText(fZ),
        yZ = pZ.lines == sZ.selection.PC.length;
      if (null != Xa && sZ.selection.PC.every((ZZ => ZZ.empty)) && Xa == pZ.toString()) {
        let ZZ = -1;
        QZ = sZ.changeByRange((QZ => {
          let rZ = sZ.doc.lineAt(QZ.from);
          if (rZ.from == ZZ) return {
            range: QZ
          };
          ZZ = rZ.from;
          let NZ = sZ.toText((yZ ? pZ.line(GZ++).text : fZ) + sZ.lineBreak);
          return {
            changes: {
              from: rZ.from,
              insert: NZ
            },
            range: aZ.k.cursor(QZ.from + NZ.length)
          }
        }))
      } else QZ = yZ ? sZ.changeByRange((ZZ => {
        let fZ = pZ.line(GZ++);
        return {
          changes: {
            from: ZZ.from,
            to: ZZ.to,
            insert: fZ.text
          },
          range: aZ.k.cursor(ZZ.from + fZ.length)
        }
      })) : sZ.replaceSelection(pZ);
      ZZ.dispatch(QZ, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function ba(ZZ, fZ, QZ, sZ) {
      if (1 == sZ) return aZ.k.cursor(fZ, QZ);
      if (2 == sZ) return function(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          sZ = ZZ.charCategorizer(fZ),
          GZ = ZZ.doc.lineAt(fZ),
          pZ = fZ - GZ.from;
        if (0 == GZ.length) return aZ.k.cursor(fZ);
        0 == pZ ? QZ = 1 : pZ == GZ.length && (QZ = -1);
        let yZ = pZ,
          rZ = pZ;
        QZ < 0 ? yZ = (0, aZ.T)(GZ.text, pZ, !1) : rZ = (0, aZ.T)(GZ.text, pZ);
        let NZ = sZ(GZ.text.slice(yZ, rZ));
        for (; yZ > 0;) {
          let ZZ = (0, aZ.T)(GZ.text, yZ, !1);
          if (sZ(GZ.text.slice(ZZ, yZ)) != NZ) break;
          yZ = ZZ
        }
        for (; rZ < GZ.length;) {
          let ZZ = (0, aZ.T)(GZ.text, rZ);
          if (sZ(GZ.text.slice(rZ, ZZ)) != NZ) break;
          rZ = ZZ
        }
        return aZ.k.range(yZ + GZ.from, rZ + GZ.from)
      }(ZZ.state, fZ, QZ);
      {
        let sZ = ZZ.docView.lineAt(fZ, QZ),
          GZ = ZZ.state.doc.lineAt(sZ ? sZ.posAtEnd : fZ),
          pZ = sZ ? sZ.posAtStart : GZ.from,
          yZ = sZ ? sZ.posAtEnd : GZ.to;
        return yZ < ZZ.state.doc.length && yZ == GZ.to && yZ++, aZ.k.range(pZ, yZ)
      }
    }
    oa.scroll = ZZ => {
      ZZ.inputState.lastScrollTop = ZZ.scrollDOM.scrollTop, ZZ.inputState.lastScrollLeft = ZZ.scrollDOM.scrollLeft
    }, oa.wheel = oa.mousewheel = ZZ => {
      ZZ.inputState.lastWheelEvent = Date.now()
    }, ha.keydown = (ZZ, fZ) => (ZZ.inputState.setSelectionOrigin("select"), 27 == fZ.keyCode && 0 != ZZ.inputState.tabFocusMode && (ZZ.inputState.tabFocusMode = Date.now() + 2e3), !1), oa.touchstart = (ZZ, fZ) => {
      let QZ = ZZ.inputState,
        aZ = fZ.targetTouches[0];
      QZ.lastTouchTime = Date.now(), aZ && (QZ.lastTouchX = aZ.clientX, QZ.lastTouchY = aZ.clientY), QZ.setSelectionOrigin("select.pointer")
    }, oa.touchmove = ZZ => {
      ZZ.inputState.setSelectionOrigin("select.pointer")
    }, ha.mousedown = (ZZ, fZ) => {
      if (ZZ.observer.flush(), ZZ.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let QZ = null;
      for (let aZ of ZZ.state.facet(Ef))
        if (QZ = aZ(ZZ, fZ), QZ) break;
      if (QZ || 0 != fZ.button || (QZ = function(ZZ, fZ) {
          let QZ = ZZ.posAndSideAtCoords({
              x: fZ.clientX,
              y: fZ.clientY
            }, !1),
            sZ = ea(fZ),
            GZ = ZZ.state.selection;
          return {
            update(ZZ) {
              ZZ.docChanged && (QZ.pos = ZZ.changes.mapPos(QZ.pos), GZ = GZ.map(ZZ.changes))
            },
            get(fZ, pZ, yZ) {
              let rZ, NZ = ZZ.posAndSideAtCoords({
                  x: fZ.clientX,
                  y: fZ.clientY
                }, !1),
                gZ = ba(ZZ, NZ.pos, NZ.assoc, sZ);
              if (QZ.pos != NZ.pos && !pZ) {
                let fZ = ba(ZZ, QZ.pos, QZ.assoc, sZ),
                  GZ = Math.min(fZ.from, gZ.from),
                  pZ = Math.max(fZ.to, gZ.to);
                gZ = GZ < gZ.from ? aZ.k.range(GZ, pZ, gZ.assoc) : aZ.k.range(pZ, GZ, gZ.assoc)
              }
              return pZ ? GZ.replaceRange(GZ.main.extend(gZ.from, gZ.to, gZ.assoc)) : yZ && 1 == sZ && GZ.PC.length > 1 && (rZ = function(ZZ, fZ) {
                for (let QZ = 0; QZ < ZZ.PC.length; QZ++) {
                  let {
                    from: sZ,
                    to: GZ
                  } = ZZ.PC[QZ];
                  if (sZ <= fZ && GZ >= fZ) return aZ.k.create(ZZ.PC.slice(0, QZ).concat(ZZ.PC.slice(QZ + 1)), ZZ.mainIndex == QZ ? 0 : ZZ.mainIndex - (ZZ.mainIndex > QZ ? 1 : 0))
                }
                return null
              }(GZ, NZ.pos)) ? rZ : yZ ? GZ.addRange(gZ) : aZ.k.create([gZ])
            }
          }
        }(ZZ, fZ)), QZ) {
        let aZ = !ZZ.hasFocus;
        ZZ.inputState.startMouseSelection(new za(ZZ, fZ, QZ, aZ)), aZ && ZZ.observer.ignore((() => {
          Qf(ZZ.contentDOM);
          let fZ = ZZ.root.activeElement;
          fZ && !fZ.contains(ZZ.contentDOM) && fZ.blur()
        }));
        let sZ = ZZ.inputState.mouseSelection;
        if (sZ) return sZ.start(fZ), !1 === sZ.dragging
      } else ZZ.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Aa = bZ.ie && bZ.ie_version <= 11;
    let Wa = null,
      Sa = 0,
      La = 0;

    function ea(ZZ) {
      if (!Aa) return ZZ.detail;
      let fZ = Wa,
        QZ = La;
      return Wa = ZZ, La = Date.now(), Sa = !fZ || QZ > Date.now() - 400 && Math.abs(fZ.clientX - ZZ.clientX) < 2 && Math.abs(fZ.clientY - ZZ.clientY) < 2 ? (Sa + 1) % 3 : 1
    }

    function Ma(ZZ, fZ, QZ, aZ) {
      if (!(QZ = Ja(ZZ.state, kf, QZ))) return;
      let sZ = ZZ.posAtCoords({
          x: fZ.clientX,
          y: fZ.clientY
        }, !1),
        {
          draggedContent: GZ
        } = ZZ.inputState,
        pZ = aZ && GZ && function(ZZ, fZ) {
          let QZ = ZZ.state.facet(df);
          return QZ.length ? QZ[0](fZ) : bZ.mac ? !fZ.altKey : !fZ.ctrlKey
        }(ZZ, fZ) ? {
          from: GZ.from,
          to: GZ.to
        } : null,
        yZ = {
          from: sZ,
          insert: QZ
        },
        rZ = ZZ.state.changes(pZ ? [pZ, yZ] : yZ);
      ZZ.focus(), ZZ.dispatch({
        changes: rZ,
        selection: {
          anchor: rZ.mapPos(sZ, -1),
          head: rZ.mapPos(sZ, 1)
        },
        userEvent: pZ ? "move.drop" : "input.drop"
      }), ZZ.inputState.draggedContent = null
    }
    ha.dragstart = (ZZ, fZ) => {
      let {
        selection: {
          main: QZ
        }
      } = ZZ.state;
      if (fZ.target.draggable) {
        let sZ = ZZ.docView.tile.nearest(fZ.target);
        if (sZ && sZ.isWidget()) {
          let ZZ = sZ.posAtStart,
            fZ = ZZ + sZ.length;
          (ZZ >= QZ.to || fZ <= QZ.from) && (QZ = aZ.k.range(ZZ, fZ))
        }
      }
      let {
        inputState: sZ
      } = ZZ;
      return sZ.mouseSelection && (sZ.mouseSelection.dragging = !0), sZ.draggedContent = QZ, fZ.dataTransfer && (fZ.dataTransfer.setData("Text", Ja(ZZ.state, Vf, ZZ.state.sliceDoc(QZ.from, QZ.to))), fZ.dataTransfer.effectAllowed = "copyMove"), !1
    }, ha.dragend = ZZ => (ZZ.inputState.draggedContent = null, !1), ha.drop = (ZZ, fZ) => {
      if (!fZ.dataTransfer) return !1;
      if (ZZ.state.readOnly) return !0;
      let QZ = fZ.dataTransfer.files;
      if (QZ && QZ.length) {
        let aZ = Array(QZ.length),
          sZ = 0,
          GZ = () => {
            ++sZ == QZ.length && Ma(ZZ, fZ, aZ.filter((ZZ => null != ZZ)).join(ZZ.state.lineBreak), !1)
          };
        for (let ZZ = 0; ZZ < QZ.length; ZZ++) {
          let fZ = new FileReader;
          fZ.onerror = GZ, fZ.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(fZ.result) || (aZ[ZZ] = fZ.result), GZ()
          }, fZ.readAsText(QZ[ZZ])
        }
        return !0
      } {
        let QZ = fZ.dataTransfer.getData("Text");
        if (QZ) return Ma(ZZ, fZ, QZ, !0), !0
      }
      return !1
    }, ha.paste = (ZZ, fZ) => {
      if (ZZ.state.readOnly) return !0;
      ZZ.observer.flush();
      let QZ = na ? null : fZ.clipboardData;
      return QZ ? (ca(ZZ, QZ.getData("text/plain") || QZ.getData("text/uri-list")), !0) : (function(ZZ) {
        let fZ = ZZ.dom.parentNode;
        if (!fZ) return;
        let QZ = fZ.appendChild(document.createElement("textarea"));
        QZ.style.cssText = "position: fixed; left: -10000px; top: 10px", QZ.focus(), setTimeout((() => {
          ZZ.focus(), QZ.remove(), ca(ZZ, QZ.value)
        }), 50)
      }(ZZ), !1)
    };
    let Xa = null;
    ha.copy = ha.cut = (ZZ, fZ) => {
      if (!DZ(ZZ.contentDOM, ZZ.observer.selectionRange)) return !1;
      let {
        text: QZ,
        PC: aZ,
        linewise: sZ
      } = function(ZZ) {
        let fZ = [],
          QZ = [],
          aZ = !1;
        for (let sZ of ZZ.selection.PC) sZ.empty || (fZ.push(ZZ.sliceDoc(sZ.from, sZ.to)), QZ.push(sZ));
        if (!fZ.length) {
          let sZ = -1;
          for (let {
              from: aZ
            }
            of ZZ.selection.PC) {
            let GZ = ZZ.doc.lineAt(aZ);
            GZ.number > sZ && (fZ.push(GZ.text), QZ.push({
              from: GZ.from,
              to: Math.min(ZZ.doc.length, GZ.to + 1)
            })), sZ = GZ.number
          }
          aZ = !0
        }
        return {
          text: Ja(ZZ, Vf, fZ.join(ZZ.lineBreak)),
          PC: QZ,
          linewise: aZ
        }
      }(ZZ.state);
      if (!QZ && !sZ) return !1;
      Xa = sZ ? QZ : null, "cut" != fZ.type || ZZ.state.readOnly || ZZ.dispatch({
        changes: aZ,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let GZ = na ? null : fZ.clipboardData;
      return GZ ? (GZ.clearData(), GZ.setData("text/plain", QZ), !0) : (function(ZZ, fZ) {
        let QZ = ZZ.dom.parentNode;
        if (!QZ) return;
        let aZ = QZ.appendChild(document.createElement("textarea"));
        aZ.style.cssText = "position: fixed; left: -10000px; top: 10px", aZ.value = fZ, aZ.focus(), aZ.selectionEnd = fZ.length, aZ.selectionStart = 0, setTimeout((() => {
          aZ.remove(), ZZ.focus()
        }), 50)
      }(ZZ, QZ), !1)
    };
    const da = aZ.e.define();

    function Ea(ZZ, fZ) {
      let QZ = [];
      for (let aZ of ZZ.facet(Uf)) {
        let sZ = aZ(ZZ, fZ);
        sZ && QZ.push(sZ)
      }
      return QZ.length ? ZZ.update({
        effects: QZ,
        annotations: da.of(!0)
      }) : null
    }

    function ta(ZZ) {
      setTimeout((() => {
        let fZ = ZZ.hasFocus;
        if (fZ != ZZ.inputState.notifiedFocused) {
          let QZ = Ea(ZZ.state, fZ);
          QZ ? ZZ.dispatch(QZ) : ZZ.update([])
        }
      }), 10)
    }
    oa.focus = ZZ => {
      ZZ.inputState.lastFocusTime = Date.now(), ZZ.scrollDOM.scrollTop || !ZZ.inputState.lastScrollTop && !ZZ.inputState.lastScrollLeft || (ZZ.scrollDOM.scrollTop = ZZ.inputState.lastScrollTop, ZZ.scrollDOM.scrollLeft = ZZ.inputState.lastScrollLeft), ta(ZZ)
    }, oa.blur = ZZ => {
      ZZ.observer.clearSelectionRange(), ta(ZZ)
    }, oa.compositionstart = oa.compositionupdate = ZZ => {
      ZZ.observer.editContext || (null == ZZ.inputState.compositionFirstChange && (ZZ.inputState.compositionFirstChange = !0), ZZ.inputState.composing < 0 && (ZZ.inputState.composing = 0))
    }, oa.compositionend = ZZ => {
      ZZ.observer.editContext || (ZZ.inputState.composing = -1, ZZ.inputState.compositionEndedAt = Date.now(), ZZ.inputState.compositionPendingKey = !0, ZZ.inputState.compositionPendingChange = ZZ.observer.pendingRecords().length > 0, ZZ.inputState.compositionFirstChange = null, bZ.chrome && bZ.android ? ZZ.observer.flushSoon() : ZZ.inputState.compositionPendingChange ? Promise.resolve().then((() => ZZ.observer.flush())) : setTimeout((() => {
        ZZ.inputState.composing < 0 && ZZ.docView.hasComposition && ZZ.update([])
      }), 50))
    }, oa.contextmenu = ZZ => {
      ZZ.inputState.lastContextMenu = Date.now()
    }, ha.beforeinput = (ZZ, fZ) => {
      var QZ, aZ;
      if ("insertText" != fZ.inputType && "insertCompositionText" != fZ.inputType || (ZZ.inputState.insertingText = fZ.data, ZZ.inputState.insertingTextAt = Date.now()), "insertReplacementText" == fZ.inputType && ZZ.observer.editContext) {
        let aZ = null === (QZ = fZ.dataTransfer) || void 0 === QZ ? void 0 : QZ.getData("text/plain"),
          sZ = fZ.getTargetRanges();
        if (aZ && sZ.length) {
          let fZ = sZ[0],
            QZ = ZZ.posAtDOM(fZ.startContainer, fZ.startOffset),
            GZ = ZZ.posAtDOM(fZ.endContainer, fZ.endOffset);
          return ya(ZZ, {
            from: QZ,
            to: GZ,
            insert: ZZ.state.toText(aZ)
          }, null), !0
        }
      }
      let sZ;
      if (bZ.chrome && bZ.android && (sZ = Ka.find((ZZ => ZZ.inputType == fZ.inputType))) && (ZZ.observer.delayAndroidKey(sZ.key, sZ.keyCode), "Backspace" == sZ.key || "Delete" == sZ.key)) {
        let fZ = (null === (aZ = window.visualViewport) || void 0 === aZ ? void 0 : aZ.height) || 0;
        setTimeout((() => {
          var QZ;
          ((null === (QZ = window.visualViewport) || void 0 === QZ ? void 0 : QZ.height) || 0) > fZ + 10 && ZZ.hasFocus && (ZZ.contentDOM.blur(), ZZ.focus())
        }), 100)
      }
      return bZ.ios && "deleteContentForward" == fZ.inputType && ZZ.observer.flushSoon(), bZ.safari && "insertText" == fZ.inputType && ZZ.inputState.composing >= 0 && setTimeout((() => oa.compositionend(ZZ, fZ)), 20), !1
    };
    const ia = new Set;
    const Ha = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let Pa = !1;

    function Ua() {
      Pa = !1
    }
    class ka {
      constructor(ZZ) {
        this.lineWrapping = ZZ, this.doc = aZ.H.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(ZZ, fZ) {
        let QZ = this.doc.lineAt(fZ).number - this.doc.lineAt(ZZ).number + 1;
        return this.lineWrapping && (QZ += Math.max(0, Math.ceil((fZ - ZZ - QZ * this.lineLength * .5) / this.lineLength))), this.lineHeight * QZ
      }
      heightForLine(ZZ) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((ZZ - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(ZZ) {
        return this.doc = ZZ, this
      }
      mustRefreshForWrapping(ZZ) {
        return Ha.indexOf(ZZ) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(ZZ) {
        let fZ = !1;
        for (let QZ = 0; QZ < ZZ.length; QZ++) {
          let aZ = ZZ[QZ];
          aZ < 0 ? QZ++ : this.heightSamples[Math.floor(10 * aZ)] || (fZ = !0, this.heightSamples[Math.floor(10 * aZ)] = !0)
        }
        return fZ
      }
      refresh(ZZ, fZ, QZ, aZ, sZ, GZ) {
        let pZ = Ha.indexOf(ZZ) > -1,
          yZ = Math.abs(fZ - this.lineHeight) > .3 || this.lineWrapping != pZ || Math.abs(QZ - this.charWidth) > .1;
        if (this.lineWrapping = pZ, this.lineHeight = fZ, this.charWidth = QZ, this.textHeight = aZ, this.lineLength = sZ, yZ) {
          this.heightSamples = {};
          for (let ZZ = 0; ZZ < GZ.length; ZZ++) {
            let fZ = GZ[ZZ];
            fZ < 0 ? ZZ++ : this.heightSamples[Math.floor(10 * fZ)] = !0
          }
        }
        return yZ
      }
    }
    class Va {
      constructor(ZZ, fZ) {
        this.from = ZZ, this.heights = fZ, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Da {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.from = ZZ, this.length = fZ, this.top = QZ, this.height = aZ, this._content = sZ
      }
      get type() {
        return "number" == typeof this._content ? XZ.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof iZ ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(ZZ) {
        let fZ = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(ZZ._content) ? ZZ._content : [ZZ]);
        return new Da(this.from, this.length + ZZ.length, this.top, this.height + ZZ.height, fZ)
      }
    }
    var Ya = function(ZZ) {
      return ZZ[ZZ.ByPos = 0] = "ByPos", ZZ[ZZ.ByHeight = 1] = "ByHeight", ZZ[ZZ.ByPosNoHeight = 2] = "ByPosNoHeight", ZZ
    }(Ya || (Ya = {}));
    const Oa = .001;
    class Fa {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = ZZ, this.height = fZ, this.flags = QZ
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(ZZ) {
        this.flags = (ZZ ? 2 : 0) | -3 & this.flags
      }
      setHeight(ZZ) {
        this.height != ZZ && (Math.abs(this.height - ZZ) > Oa && (Pa = !0), this.height = ZZ)
      }
      replace(ZZ, fZ, QZ) {
        return Fa.of(QZ)
      }
      decomposeLeft(ZZ, fZ) {
        fZ.push(this)
      }
      decomposeRight(ZZ, fZ) {
        fZ.push(this)
      }
      applyChanges(ZZ, fZ, QZ, aZ) {
        let sZ = this,
          GZ = QZ.doc;
        for (let pZ = aZ.length - 1; pZ >= 0; pZ--) {
          let {
            fromA: yZ,
            toA: rZ,
            fromB: NZ,
            toB: gZ
          } = aZ[pZ], IZ = sZ.lineAt(yZ, Ya.ByPosNoHeight, QZ.setDoc(fZ), 0, 0), CZ = IZ.to >= rZ ? IZ : sZ.lineAt(rZ, Ya.ByPosNoHeight, QZ, 0, 0);
          for (gZ += CZ.to - rZ, rZ = CZ.to; pZ > 0 && IZ.from <= aZ[pZ - 1].toA;) yZ = aZ[pZ - 1].fromA, NZ = aZ[pZ - 1].fromB, pZ--, yZ < IZ.from && (IZ = sZ.lineAt(yZ, Ya.ByPosNoHeight, QZ, 0, 0));
          NZ += IZ.from - yZ, yZ = IZ.from;
          let KZ = Ba.build(QZ.setDoc(GZ), ZZ, NZ, gZ);
          sZ = Ta(sZ, sZ.replace(yZ, rZ, KZ))
        }
        return sZ.updateHeight(QZ, 0)
      }
      static empty() {
        return new la(0, 0, 0)
      }
      static of (ZZ) {
        if (1 == ZZ.length) return ZZ[0];
        let fZ = 0,
          QZ = ZZ.length,
          aZ = 0,
          sZ = 0;
        for (;;)
          if (fZ == QZ)
            if (aZ > 2 * sZ) {
              let sZ = ZZ[fZ - 1];
              sZ.break ? ZZ.splice(--fZ, 1, sZ.left, null, sZ.right) : ZZ.splice(--fZ, 1, sZ.left, sZ.right), QZ += 1 + sZ.break, aZ -= sZ.size
            } else {
              if (!(sZ > 2 * aZ)) break;
              {
                let fZ = ZZ[QZ];
                fZ.break ? ZZ.splice(QZ, 1, fZ.left, null, fZ.right) : ZZ.splice(QZ, 1, fZ.left, fZ.right), QZ += 2 + fZ.break, sZ -= fZ.size
              }
            }
        else if (aZ < sZ) {
          let QZ = ZZ[fZ++];
          QZ && (aZ += QZ.size)
        } else {
          let fZ = ZZ[--QZ];
          fZ && (sZ += fZ.size)
        }
        let GZ = 0;
        return null == ZZ[fZ - 1] ? (GZ = 1, fZ--) : null == ZZ[fZ] && (GZ = 1, QZ++), new wa(Fa.of(ZZ.slice(0, fZ)), GZ, Fa.of(ZZ.slice(QZ)))
      }
    }

    function Ta(ZZ, fZ) {
      return ZZ == fZ ? ZZ : (ZZ.constructor != fZ.constructor && (Pa = !0), fZ)
    }
    Fa.prototype.size = 1;
    const Ra = dZ.replace({});
    class ma extends Fa {
      constructor(ZZ, fZ, QZ) {
        super(ZZ, fZ), this.deco = QZ, this.spaceAbove = 0
      }
      mainBlock(ZZ, fZ) {
        return new Da(fZ, this.length, ZZ + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(ZZ, fZ, QZ, aZ) {
        return this.spaceAbove && ZZ < QZ + this.spaceAbove ? new Da(aZ, 0, QZ, this.spaceAbove, Ra) : this.mainBlock(QZ, aZ)
      }
      lineAt(ZZ, fZ, QZ, aZ, sZ) {
        let GZ = this.mainBlock(aZ, sZ);
        return this.spaceAbove ? this.blockAt(0, QZ, aZ, sZ).join(GZ) : GZ
      }
      forEachLine(ZZ, fZ, QZ, aZ, sZ, GZ) {
        ZZ <= sZ + this.length && fZ >= sZ && GZ(this.lineAt(0, Ya.ByPos, QZ, aZ, sZ))
      }
      setMeasuredHeight(ZZ) {
        let fZ = ZZ.heights[ZZ.index++];
        fZ < 0 ? (this.spaceAbove = -fZ, fZ = ZZ.heights[ZZ.index++]) : this.spaceAbove = 0, this.setHeight(fZ)
      }
      updateHeight(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          QZ = arguments.length > 3 ? arguments[3] : void 0;
        return QZ && QZ.from <= fZ && QZ.more && this.setMeasuredHeight(QZ), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class la extends ma {
      constructor(ZZ, fZ, QZ) {
        super(ZZ, fZ, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = QZ
      }
      mainBlock(ZZ, fZ) {
        return new Da(fZ, this.length, ZZ + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(ZZ, fZ, QZ) {
        let aZ = QZ[0];
        return 1 == QZ.length && (aZ instanceof la || aZ instanceof xa && 4 & aZ.flags) && Math.abs(this.length - aZ.length) < 10 ? (aZ instanceof xa ? aZ = new la(aZ.length, this.height, this.spaceAbove) : aZ.height = this.height, this.outdated || (aZ.outdated = !1), aZ) : Fa.of(QZ)
      }
      updateHeight(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          aZ = arguments.length > 3 ? arguments[3] : void 0;
        return aZ && aZ.from <= fZ && aZ.more ? this.setMeasuredHeight(aZ) : (QZ || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, ZZ.heightForLine(this.length - this.collapsed)) + this.breaks * ZZ.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class xa extends Fa {
      constructor(ZZ) {
        super(ZZ, 0)
      }
      heightMetrics(ZZ, fZ) {
        let QZ, aZ = ZZ.doc.lineAt(fZ).number,
          sZ = ZZ.doc.lineAt(fZ + this.length).number,
          GZ = sZ - aZ + 1,
          pZ = 0;
        if (ZZ.lineWrapping) {
          let fZ = Math.min(this.height, ZZ.lineHeight * GZ);
          QZ = fZ / GZ, this.length > GZ + 1 && (pZ = (this.height - fZ) / (this.length - GZ - 1))
        } else QZ = this.height / GZ;
        return {
          firstLine: aZ,
          lastLine: sZ,
          perLine: QZ,
          perChar: pZ
        }
      }
      blockAt(ZZ, fZ, QZ, aZ) {
        let {
          firstLine: sZ,
          lastLine: GZ,
          perLine: pZ,
          perChar: yZ
        } = this.heightMetrics(fZ, aZ);
        if (fZ.lineWrapping) {
          let sZ = aZ + (ZZ < fZ.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (ZZ - QZ) / this.height)) * this.length)),
            GZ = fZ.doc.lineAt(sZ),
            rZ = pZ + GZ.length * yZ,
            NZ = Math.max(QZ, ZZ - rZ / 2);
          return new Da(GZ.from, GZ.length, NZ, rZ, 0)
        } {
          let aZ = Math.max(0, Math.min(GZ - sZ, Math.floor((ZZ - QZ) / pZ))),
            {
              from: yZ,
              length: rZ
            } = fZ.doc.line(sZ + aZ);
          return new Da(yZ, rZ, QZ + pZ * aZ, pZ, 0)
        }
      }
      lineAt(ZZ, fZ, QZ, aZ, sZ) {
        if (fZ == Ya.ByHeight) return this.blockAt(ZZ, QZ, aZ, sZ);
        if (fZ == Ya.ByPosNoHeight) {
          let {
            from: fZ,
            to: aZ
          } = QZ.doc.lineAt(ZZ);
          return new Da(fZ, aZ - fZ, 0, 0, 0)
        }
        let {
          firstLine: GZ,
          perLine: pZ,
          perChar: yZ
        } = this.heightMetrics(QZ, sZ), rZ = QZ.doc.lineAt(ZZ), NZ = pZ + rZ.length * yZ, gZ = rZ.number - GZ, IZ = aZ + pZ * gZ + yZ * (rZ.from - sZ - gZ);
        return new Da(rZ.from, rZ.length, Math.max(aZ, Math.min(IZ, aZ + this.height - NZ)), NZ, 0)
      }
      forEachLine(ZZ, fZ, QZ, aZ, sZ, GZ) {
        ZZ = Math.max(ZZ, sZ), fZ = Math.min(fZ, sZ + this.length);
        let {
          firstLine: pZ,
          perLine: yZ,
          perChar: rZ
        } = this.heightMetrics(QZ, sZ);
        for (let NZ = ZZ, gZ = aZ; NZ <= fZ;) {
          let fZ = QZ.doc.lineAt(NZ);
          if (NZ == ZZ) {
            let QZ = fZ.number - pZ;
            gZ += yZ * QZ + rZ * (ZZ - sZ - QZ)
          }
          let aZ = yZ + rZ * fZ.length;
          GZ(new Da(fZ.from, fZ.length, gZ, aZ, 0)), gZ += aZ, NZ = fZ.to + 1
        }
      }
      replace(ZZ, fZ, QZ) {
        let aZ = this.length - fZ;
        if (aZ > 0) {
          let ZZ = QZ[QZ.length - 1];
          ZZ instanceof xa ? QZ[QZ.length - 1] = new xa(ZZ.length + aZ) : QZ.push(null, new xa(aZ - 1))
        }
        if (ZZ > 0) {
          let fZ = QZ[0];
          fZ instanceof xa ? QZ[0] = new xa(ZZ + fZ.length) : QZ.unshift(new xa(ZZ - 1), null)
        }
        return Fa.of(QZ)
      }
      decomposeLeft(ZZ, fZ) {
        fZ.push(new xa(ZZ - 1), null)
      }
      decomposeRight(ZZ, fZ) {
        fZ.push(null, new xa(this.length - ZZ - 1))
      }
      updateHeight(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          aZ = arguments.length > 3 ? arguments[3] : void 0,
          sZ = fZ + this.length;
        if (aZ && aZ.from <= fZ + this.length && aZ.more) {
          let QZ = [],
            GZ = Math.max(fZ, aZ.from),
            pZ = -1;
          for (aZ.from > fZ && QZ.push(new xa(aZ.from - fZ - 1).updateHeight(ZZ, fZ)); GZ <= sZ && aZ.more;) {
            let fZ = ZZ.doc.lineAt(GZ).length;
            QZ.length && QZ.push(null);
            let sZ = aZ.heights[aZ.index++],
              yZ = 0;
            sZ < 0 && (yZ = -sZ, sZ = aZ.heights[aZ.index++]), -1 == pZ ? pZ = sZ : Math.abs(sZ - pZ) >= Oa && (pZ = -2);
            let rZ = new la(fZ, sZ, yZ);
            rZ.outdated = !1, QZ.push(rZ), GZ += fZ + 1
          }
          GZ <= sZ && QZ.push(null, new xa(sZ - GZ).updateHeight(ZZ, GZ));
          let yZ = Fa.of(QZ);
          return (pZ < 0 || Math.abs(yZ.height - this.height) >= Oa || Math.abs(pZ - this.heightMetrics(ZZ, fZ).perLine) >= Oa) && (Pa = !0), Ta(this, yZ)
        }
        return (QZ || this.outdated) && (this.setHeight(ZZ.heightForGap(fZ, fZ + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class wa extends Fa {
      constructor(ZZ, fZ, QZ) {
        super(ZZ.length + fZ + QZ.length, ZZ.height + QZ.height, fZ | (ZZ.outdated || QZ.outdated ? 2 : 0)), this.left = ZZ, this.right = QZ, this.size = ZZ.size + QZ.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(ZZ, fZ, QZ, aZ) {
        let sZ = QZ + this.left.height;
        return ZZ < sZ ? this.left.blockAt(ZZ, fZ, QZ, aZ) : this.right.blockAt(ZZ, fZ, sZ, aZ + this.left.length + this.break)
      }
      lineAt(ZZ, fZ, QZ, aZ, sZ) {
        let GZ = aZ + this.left.height,
          pZ = sZ + this.left.length + this.break,
          yZ = fZ == Ya.ByHeight ? ZZ < GZ : ZZ < pZ,
          rZ = yZ ? this.left.lineAt(ZZ, fZ, QZ, aZ, sZ) : this.right.lineAt(ZZ, fZ, QZ, GZ, pZ);
        if (this.break || (yZ ? rZ.to < pZ : rZ.from > pZ)) return rZ;
        let NZ = fZ == Ya.ByPosNoHeight ? Ya.ByPosNoHeight : Ya.ByPos;
        return yZ ? rZ.join(this.right.lineAt(pZ, NZ, QZ, GZ, pZ)) : this.left.lineAt(pZ, NZ, QZ, aZ, sZ).join(rZ)
      }
      forEachLine(ZZ, fZ, QZ, aZ, sZ, GZ) {
        let pZ = aZ + this.left.height,
          yZ = sZ + this.left.length + this.break;
        if (this.break) ZZ < yZ && this.left.forEachLine(ZZ, fZ, QZ, aZ, sZ, GZ), fZ >= yZ && this.right.forEachLine(ZZ, fZ, QZ, pZ, yZ, GZ);
        else {
          let rZ = this.lineAt(yZ, Ya.ByPos, QZ, aZ, sZ);
          ZZ < rZ.from && this.left.forEachLine(ZZ, rZ.from - 1, QZ, aZ, sZ, GZ), rZ.to >= ZZ && rZ.from <= fZ && GZ(rZ), fZ > rZ.to && this.right.forEachLine(rZ.to + 1, fZ, QZ, pZ, yZ, GZ)
        }
      }
      replace(ZZ, fZ, QZ) {
        let aZ = this.left.length + this.break;
        if (fZ < aZ) return this.balanced(this.left.replace(ZZ, fZ, QZ), this.right);
        if (ZZ > this.left.length) return this.balanced(this.left, this.right.replace(ZZ - aZ, fZ - aZ, QZ));
        let sZ = [];
        ZZ > 0 && this.decomposeLeft(ZZ, sZ);
        let GZ = sZ.length;
        for (let pZ of QZ) sZ.push(pZ);
        if (ZZ > 0 && ja(sZ, GZ - 1), fZ < this.length) {
          let ZZ = sZ.length;
          this.decomposeRight(fZ, sZ), ja(sZ, ZZ)
        }
        return Fa.of(sZ)
      }
      decomposeLeft(ZZ, fZ) {
        let QZ = this.left.length;
        if (ZZ <= QZ) return this.left.decomposeLeft(ZZ, fZ);
        fZ.push(this.left), this.break && (QZ++, ZZ >= QZ && fZ.push(null)), ZZ > QZ && this.right.decomposeLeft(ZZ - QZ, fZ)
      }
      decomposeRight(ZZ, fZ) {
        let QZ = this.left.length,
          aZ = QZ + this.break;
        if (ZZ >= aZ) return this.right.decomposeRight(ZZ - aZ, fZ);
        ZZ < QZ && this.left.decomposeRight(ZZ, fZ), this.break && ZZ < aZ && fZ.push(null), fZ.push(this.right)
      }
      balanced(ZZ, fZ) {
        return ZZ.size > 2 * fZ.size || fZ.size > 2 * ZZ.size ? Fa.of(this.break ? [ZZ, null, fZ] : [ZZ, fZ]) : (this.left = Ta(this.left, ZZ), this.right = Ta(this.right, fZ), this.setHeight(ZZ.height + fZ.height), this.outdated = ZZ.outdated || fZ.outdated, this.size = ZZ.size + fZ.size, this.length = ZZ.length + this.break+fZ.length, this)
      }
      updateHeight(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          aZ = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: sZ,
            right: GZ
          } = this,
          pZ = fZ + sZ.length + this.break,
          yZ = null;
        return aZ && aZ.from <= fZ + sZ.length && aZ.more ? yZ = sZ = sZ.updateHeight(ZZ, fZ, QZ, aZ) : sZ.updateHeight(ZZ, fZ, QZ), aZ && aZ.from <= pZ + GZ.length && aZ.more ? yZ = GZ = GZ.updateHeight(ZZ, pZ, QZ, aZ) : GZ.updateHeight(ZZ, pZ, QZ), yZ ? this.balanced(sZ, GZ) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function ja(ZZ, fZ) {
      let QZ, aZ;
      null == ZZ[fZ] && (QZ = ZZ[fZ - 1]) instanceof xa && (aZ = ZZ[fZ + 1]) instanceof xa && ZZ.splice(fZ - 1, 3, new xa(QZ.length + 1 + aZ.length))
    }
    class Ba {
      constructor(ZZ, fZ) {
        this.pos = ZZ, this.oracle = fZ, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = ZZ
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(ZZ, fZ) {
        if (this.lineStart > -1) {
          let ZZ = Math.min(fZ, this.lineEnd),
            QZ = this.nodes[this.nodes.length - 1];
          QZ instanceof la ? QZ.length += ZZ - this.pos : (ZZ > this.pos || !this.isCovered) && this.nodes.push(new la(ZZ - this.pos, -1, 0)), this.writtenTo = ZZ, fZ > ZZ && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = fZ
      }
      point(ZZ, fZ, QZ) {
        if (ZZ < fZ || QZ.heightRelevant) {
          let aZ = QZ.widget ? QZ.widget.estimatedHeight : 0,
            sZ = QZ.widget ? QZ.widget.lineBreaks : 0;
          aZ < 0 && (aZ = this.oracle.lineHeight);
          let GZ = fZ - ZZ;
          QZ.block ? this.addBlock(new ma(GZ, aZ, QZ)) : (GZ || sZ || aZ >= 5) && this.addLineDeco(aZ, sZ, GZ)
        } else fZ > ZZ && this.span(ZZ, fZ);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: ZZ,
          to: fZ
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = ZZ, this.lineEnd = fZ, this.writtenTo < ZZ && ((this.writtenTo < ZZ - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, ZZ - 1)), this.nodes.push(null)), this.pos > ZZ && this.nodes.push(new la(this.pos - ZZ, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(ZZ, fZ) {
        let QZ = new xa(fZ - ZZ);
        return this.oracle.doc.lineAt(ZZ).to == fZ && (QZ.flags |= 4), QZ
      }
      ensureLine() {
        this.enterLine();
        let ZZ = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (ZZ instanceof la) return ZZ;
        let fZ = new la(0, -1, 0);
        return this.nodes.push(fZ), fZ
      }
      addBlock(ZZ) {
        this.enterLine();
        let fZ = ZZ.deco;
        fZ && fZ.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(ZZ), this.writtenTo = this.pos = this.pos + ZZ.length, fZ && fZ.endSide > 0 && (this.covering = ZZ)
      }
      addLineDeco(ZZ, fZ, QZ) {
        let aZ = this.ensureLine();
        aZ.length += QZ, aZ.collapsed += QZ, aZ.widgetHeight = Math.max(aZ.widgetHeight, ZZ), aZ.breaks += fZ, this.writtenTo = this.pos = this.pos + QZ
      }
      finish(ZZ) {
        let fZ = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || fZ instanceof la || this.isCovered ? (this.writtenTo < this.pos || null == fZ) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new la(0, -1, 0));
        let QZ = ZZ;
        for (let aZ of this.nodes) aZ instanceof la && aZ.updateHeight(this.oracle, QZ), QZ += aZ ? aZ.length : 1;
        return this.nodes
      }
      static build(ZZ, fZ, QZ, sZ) {
        let GZ = new Ba(QZ, ZZ);
        return aZ.B.spans(fZ, QZ, sZ, GZ, 0), GZ.finish(QZ)
      }
    }
    class Zs {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(ZZ, fZ, QZ, aZ) {
        (ZZ < fZ || QZ && QZ.heightRelevant || aZ && aZ.heightRelevant) && PZ(ZZ, fZ, this.changes, 5)
      }
    }

    function fs(ZZ, fZ) {
      let QZ = ZZ.getBoundingClientRect(),
        aZ = ZZ.ownerDocument,
        sZ = aZ.defaultView || window,
        GZ = Math.max(0, QZ.left),
        pZ = Math.min(sZ.innerWidth, QZ.right),
        yZ = Math.max(0, QZ.top),
        rZ = Math.min(sZ.innerHeight, QZ.bottom);
      for (let NZ = ZZ.parentNode; NZ && NZ != aZ.body;)
        if (1 == NZ.nodeType) {
          let fZ = NZ,
            QZ = window.getComputedStyle(fZ);
          if ((fZ.scrollHeight > fZ.clientHeight || fZ.scrollWidth > fZ.clientWidth) && "visible" != QZ.overflow) {
            let QZ = fZ.getBoundingClientRect();
            GZ = Math.max(GZ, QZ.left), pZ = Math.min(pZ, QZ.right), yZ = Math.max(yZ, QZ.top), rZ = Math.min(NZ == ZZ.parentNode ? sZ.innerHeight : rZ, QZ.bottom)
          }
          NZ = "absolute" == QZ.position || "fixed" == QZ.position ? fZ.offsetParent : fZ.parentNode
        } else {
          if (11 != NZ.nodeType) break;
          NZ = NZ.host
        } return {
        left: GZ - QZ.left,
        right: Math.max(GZ, pZ) - QZ.left,
        top: yZ - (QZ.top + fZ),
        bottom: Math.max(yZ, rZ) - (QZ.top + fZ)
      }
    }

    function Qs(ZZ, fZ) {
      let QZ = ZZ.getBoundingClientRect();
      return {
        left: 0,
        right: QZ.right - QZ.left,
        top: fZ,
        bottom: QZ.bottom - (QZ.top + fZ)
      }
    }
    class as {
      constructor(ZZ, fZ, QZ, aZ) {
        this.from = ZZ, this.to = fZ, this.size = QZ, this.displaySize = aZ
      }
      static same(ZZ, fZ) {
        if (ZZ.length != fZ.length) return !1;
        for (let QZ = 0; QZ < ZZ.length; QZ++) {
          let aZ = ZZ[QZ],
            sZ = fZ[QZ];
          if (aZ.from != sZ.from || aZ.to != sZ.to || aZ.size != sZ.size) return !1
        }
        return !0
      }
      draw(ZZ, fZ) {
        return dZ.replace({
          widget: new ss(this.displaySize * (fZ ? ZZ.scaleY : ZZ.scaleX), fZ)
        }).range(this.from, this.to)
      }
    }
    class ss extends MZ {
      constructor(ZZ, fZ) {
        super(), this.size = ZZ, this.vertical = fZ
      }
      eq(ZZ) {
        return ZZ.size == this.size && ZZ.vertical == this.vertical
      }
      toDOM() {
        let ZZ = document.createElement("div");
        return this.vertical ? ZZ.style.height = this.size + "px" : (ZZ.style.width = this.size + "px", ZZ.style.height = "2px", ZZ.style.display = "inline-block"), ZZ
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class Gs {
      constructor(ZZ, fZ) {
        this.view = ZZ, this.state = fZ, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = Ns, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = Nf.LTR, this.ofZ = [], this.mustEnforceCursorAssoc = !1;
        let QZ = fZ.facet(fQ).some((ZZ => "function" != typeof ZZ && "cm-lineWrapping" == ZZ.class));
        this.heightOracle = new ka(QZ), this.stateDeco = gs(fZ), this.heightMap = Fa.empty().applyChanges(this.stateDeco, aZ.H.empty, this.heightOracle.setDoc(fZ.doc), [new IQ(0, 0, 0, fZ.doc.length)]);
        for (let aZ = 0; aZ < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); aZ++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = dZ.set(this.lineGaps.map((ZZ => ZZ.draw(this, !1)))), this.scrollParent = ZZ.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let ZZ = [this.viewport],
          {
            main: fZ
          } = this.state.selection;
        for (let QZ = 0; QZ <= 1; QZ++) {
          let aZ = QZ ? fZ.head : fZ.anchor;
          if (!ZZ.some((ZZ => {
              let {
                from: fZ,
                to: QZ
              } = ZZ;
              return aZ >= fZ && aZ <= QZ
            }))) {
            let {
              from: fZ,
              to: QZ
            } = this.lineBlockAt(aZ);
            ZZ.push(new ps(fZ, QZ))
          }
        }
        return this.viewports = ZZ.sort(((ZZ, fZ) => ZZ.from - fZ.from)), this.updateScaler()
      }
      updateScaler() {
        let ZZ = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? Ns : new Is(this.heightOracle, this.heightMap, this.viewports), ZZ.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (ZZ => {
          this.viewportLines.push(Cs(ZZ, this.scaler))
        }))
      }
      update(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = ZZ.state;
        let QZ = this.stateDeco;
        this.stateDeco = gs(this.state);
        let sZ = ZZ.changedRanges,
          GZ = IQ.extendWithRanges(sZ, function(ZZ, fZ, QZ) {
            let sZ = new Zs;
            return aZ.B.compare(ZZ, fZ, QZ, sZ, 0), sZ.changes
          }(QZ, this.stateDeco, ZZ ? ZZ.changes : aZ.ChangeSet.empty(this.state.doc.length))),
          pZ = this.heightMap.height,
          yZ = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Ua(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, ZZ.startState.doc, this.heightOracle.setDoc(this.state.doc), GZ), (this.heightMap.height != pZ || Pa) && (ZZ.flags |= 2), yZ ? (this.scrollAnchorPos = ZZ.changes.mapPos(yZ.from, -1), this.scrollAnchorHeight = yZ.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = pZ);
        let rZ = GZ.length ? this.mapViewport(this.viewport, ZZ.changes) : this.viewport;
        (fZ && (fZ.range.head < rZ.from || fZ.range.head > rZ.to) || !this.viewportIsAppropriate(rZ)) && (rZ = this.getViewport(0, fZ));
        let NZ = rZ.from != this.viewport.from || rZ.to != this.viewport.to;
        this.viewport = rZ, ZZ.flags |= this.updateForViewport(), (NZ || !ZZ.changes.empty || 2 & ZZ.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, ZZ.changes))), ZZ.flags |= this.computeVisibleRanges(ZZ.changes), fZ && (this.scrollTarget = fZ), !this.mustEnforceCursorAssoc && (ZZ.selectionSet || ZZ.focusChanged) && ZZ.view.lineWrapping && ZZ.state.selection.main.empty && ZZ.state.selection.main.assoc && !ZZ.state.facet(Yf) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: ZZ
        } = this, fZ = ZZ.contentDOM, QZ = window.getComputedStyle(fZ), sZ = this.heightOracle, GZ = QZ.whiteSpace;
        this.defaultTextDirection = "rtl" == QZ.direction ? Nf.RTL : Nf.LTR;
        let pZ = this.heightOracle.mustRefreshForWrapping(GZ) || "refresh" === this.mustMeasureContent,
          yZ = fZ.getBoundingClientRect(),
          rZ = pZ || this.mustMeasureContent || this.contentDOMHeight != yZ.height;
        this.contentDOMHeight = yZ.height, this.mustMeasureContent = !1;
        let NZ = 0,
          gZ = 0;
        if (yZ.width && yZ.height) {
          let {
            scaleX: ZZ,
            scaleY: QZ
          } = wZ(fZ, yZ);
          (ZZ > .005 && Math.abs(this.scaleX - ZZ) > .005 || QZ > .005 && Math.abs(this.scaleY - QZ) > .005) && (this.scaleX = ZZ, this.scaleY = QZ, NZ |= 16, pZ = rZ = !0)
        }
        let IZ = (parseInt(QZ.paddingTop) || 0) * this.scaleY,
          CZ = (parseInt(QZ.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == IZ && this.paddingBottom == CZ || (this.paddingTop = IZ, this.paddingBottom = CZ, NZ |= 18), this.editorWidth != ZZ.scrollDOM.clientWidth && (sZ.lineWrapping && (rZ = !0), this.editorWidth = ZZ.scrollDOM.clientWidth, NZ |= 16);
        let KZ = jZ(this.view.contentDOM, !1).y;
        KZ != this.scrollParent && (this.scrollParent = KZ, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let vZ = this.getScrollOffset();
        this.scrollOffset != vZ && (this.scrollAnchorHeight = -1, this.scrollOffset = vZ), this.scrolledToBottom = Gf(this.scrollParent || ZZ.win);
        let uZ = (this.printing ? Qs : fs)(fZ, this.paddingTop),
          qZ = uZ.top - this.pixelViewport.top,
          zZ = uZ.bottom - this.pixelViewport.bottom;
        this.pixelViewport = uZ;
        let hZ = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (hZ != this.inView && (this.inView = hZ, hZ && (rZ = !0)), !this.inView && !this.scrollTarget && ! function(ZZ) {
            let fZ = ZZ.getBoundingClientRect(),
              QZ = ZZ.ownerDocument.defaultView || window;
            return fZ.left < QZ.innerWidth && fZ.right > 0 && fZ.top < QZ.innerHeight && fZ.bottom > 0
          }(ZZ.dom)) return 0;
        let oZ = yZ.width;
        if (this.contentDOMWidth == oZ && this.editorHeight == ZZ.scrollDOM.clientHeight || (this.contentDOMWidth = yZ.width, this.editorHeight = ZZ.scrollDOM.clientHeight, NZ |= 16), rZ) {
          let fZ = ZZ.docView.measureVisibleLineHeights(this.viewport);
          if (sZ.mustRefreshForHeights(fZ) && (pZ = !0), pZ || sZ.lineWrapping && Math.abs(oZ - this.contentDOMWidth) > sZ.charWidth) {
            let {
              lineHeight: QZ,
              charWidth: aZ,
              textHeight: yZ
            } = ZZ.docView.measureTextSize();
            pZ = QZ > 0 && sZ.refresh(GZ, QZ, aZ, yZ, Math.max(5, oZ / aZ), fZ), pZ && (ZZ.docView.minWidth = 0, NZ |= 16)
          }
          qZ > 0 && zZ > 0 ? gZ = Math.max(qZ, zZ) : qZ < 0 && zZ < 0 && (gZ = Math.min(qZ, zZ)), Ua();
          for (let QZ of this.viewports) {
            let GZ = QZ.from == this.viewport.from ? fZ : ZZ.docView.measureVisibleLineHeights(QZ);
            this.heightMap = (pZ ? Fa.empty().applyChanges(this.stateDeco, aZ.H.empty, this.heightOracle, [new IQ(0, 0, 0, ZZ.state.doc.length)]) : this.heightMap).updateHeight(sZ, 0, pZ, new Va(QZ.from, GZ))
          }
          Pa && (NZ |= 2)
        }
        let nZ = !this.viewportIsAppropriate(this.viewport, gZ) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return nZ && (2 & NZ && (NZ |= this.updateScaler()), this.viewport = this.getViewport(gZ, this.scrollTarget), NZ |= this.updateForViewport()), (2 & NZ || nZ) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(pZ ? [] : this.lineGaps, ZZ)), NZ |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, ZZ.docView.enforceCursorAssoc()), NZ
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(ZZ, fZ) {
        let QZ = .5 - Math.max(-.5, Math.min(.5, ZZ / 1e3 / 2)),
          aZ = this.heightMap,
          sZ = this.heightOracle,
          {
            visibleTop: GZ,
            visibleBottom: pZ
          } = this,
          yZ = new ps(aZ.lineAt(GZ - 1e3 * QZ, Ya.ByHeight, sZ, 0, 0).from, aZ.lineAt(pZ + 1e3 * (1 - QZ), Ya.ByHeight, sZ, 0, 0).to);
        if (fZ) {
          let {
            head: ZZ
          } = fZ.range;
          if (ZZ < yZ.from || ZZ > yZ.to) {
            let QZ, GZ = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              pZ = aZ.lineAt(ZZ, Ya.ByPos, sZ, 0, 0);
            QZ = "center" == fZ.y ? (pZ.top + pZ.bottom) / 2 - GZ / 2 : "start" == fZ.y || "nearest" == fZ.y && ZZ < yZ.from ? pZ.top : pZ.bottom - GZ, yZ = new ps(aZ.lineAt(QZ - 500, Ya.ByHeight, sZ, 0, 0).from, aZ.lineAt(QZ + GZ + 500, Ya.ByHeight, sZ, 0, 0).to)
          }
        }
        return yZ
      }
      mapViewport(ZZ, fZ) {
        let QZ = fZ.mapPos(ZZ.from, -1),
          aZ = fZ.mapPos(ZZ.to, 1);
        return new ps(this.heightMap.lineAt(QZ, Ya.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(aZ, Ya.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(ZZ) {
        let {
          from: fZ,
          to: QZ
        } = ZZ, aZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: sZ
        } = this.heightMap.lineAt(fZ, Ya.ByPos, this.heightOracle, 0, 0), {
          bottom: GZ
        } = this.heightMap.lineAt(QZ, Ya.ByPos, this.heightOracle, 0, 0), {
          visibleTop: pZ,
          visibleBottom: yZ
        } = this;
        return (0 == fZ || sZ <= pZ - Math.max(10, Math.min(-aZ, 250))) && (QZ == this.state.doc.length || GZ >= yZ + Math.max(10, Math.min(aZ, 250))) && sZ > pZ - 2e3 && GZ < yZ + 2e3
      }
      mapLineGaps(ZZ, fZ) {
        if (!ZZ.length || fZ.empty) return ZZ;
        let QZ = [];
        for (let aZ of ZZ) fZ.touchesRange(aZ.from, aZ.to) || QZ.push(new as(fZ.mapPos(aZ.from), fZ.mapPos(aZ.to), aZ.size, aZ.displaySize));
        return QZ
      }
      ensureLineGaps(ZZ, fZ) {
        let QZ = this.heightOracle.lineWrapping,
          sZ = QZ ? 1e4 : 2e3,
          GZ = sZ >> 1,
          pZ = sZ << 1;
        if (this.defaultTextDirection != Nf.LTR && !QZ) return [];
        let yZ = [],
          rZ = (sZ, pZ, NZ, gZ) => {
            if (pZ - sZ < GZ) return;
            let IZ = this.state.selection.main,
              CZ = [IZ.from];
            IZ.empty || CZ.push(IZ.to);
            for (let ZZ of CZ)
              if (ZZ > sZ && ZZ < pZ) return rZ(sZ, ZZ - 10, NZ, gZ), void rZ(ZZ + 10, pZ, NZ, gZ);
            let KZ = function(ZZ, fZ) {
              for (let QZ of ZZ)
                if (fZ(QZ)) return QZ;
              return
            }(ZZ, (ZZ => ZZ.from >= NZ.from && ZZ.to <= NZ.to && Math.abs(ZZ.from - sZ) < GZ && Math.abs(ZZ.to - pZ) < GZ && !CZ.some((fZ => ZZ.from < fZ && ZZ.to > fZ))));
            if (!KZ) {
              if (pZ < NZ.to && fZ && QZ && fZ.ofZ.some((ZZ => ZZ.from <= pZ && ZZ.to >= pZ))) {
                let ZZ = fZ.moveToLineBoundary(aZ.k.cursor(pZ), !1, !0).head;
                ZZ > sZ && (pZ = ZZ)
              }
              let ZZ = this.gapSize(NZ, sZ, pZ, gZ);
              KZ = new as(sZ, pZ, ZZ, QZ || ZZ < 2e6 ? ZZ : 2e6)
            }
            yZ.push(KZ)
          },
          NZ = fZ => {
            if (fZ.length < pZ || fZ.type != XZ.Text) return;
            let GZ = function(ZZ, fZ, QZ) {
              let sZ = [],
                GZ = ZZ,
                pZ = 0;
              aZ.B.spans(QZ, ZZ, fZ, {
                span() {},
                point(ZZ, fZ) {
                  ZZ > GZ && (sZ.push({
                    from: GZ,
                    to: ZZ
                  }), pZ += ZZ - GZ), GZ = fZ
                }
              }, 20), GZ < fZ && (sZ.push({
                from: GZ,
                to: fZ
              }), pZ += fZ - GZ);
              return {
                total: pZ,
                PC: sZ
              }
            }(fZ.from, fZ.to, this.stateDeco);
            if (GZ.total < pZ) return;
            let yZ, NZ, gZ = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (QZ) {
              let ZZ, QZ, aZ = sZ / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != gZ) {
                let sZ = rs(GZ, gZ),
                  pZ = ((this.visibleBottom - this.visibleTop) / 2 + aZ) / fZ.height;
                ZZ = sZ - pZ, QZ = sZ + pZ
              } else ZZ = (this.visibleTop - fZ.top - aZ) / fZ.height, QZ = (this.visibleBottom - fZ.top + aZ) / fZ.height;
              yZ = ys(GZ, ZZ), NZ = ys(GZ, QZ)
            } else {
              let QZ = GZ.total * this.heightOracle.charWidth,
                aZ = sZ * this.heightOracle.charWidth,
                pZ = 0;
              if (QZ > 2e6)
                for (let sZ of ZZ) sZ.from >= fZ.from && sZ.from < fZ.to && sZ.size != sZ.displaySize && sZ.from * this.heightOracle.charWidth + pZ < this.pixelViewport.left && (pZ = sZ.size - sZ.displaySize);
              let rZ, IZ, CZ = this.pixelViewport.left + pZ,
                KZ = this.pixelViewport.right + pZ;
              if (null != gZ) {
                let ZZ = rs(GZ, gZ),
                  fZ = ((KZ - CZ) / 2 + aZ) / QZ;
                rZ = ZZ - fZ, IZ = ZZ + fZ
              } else rZ = (CZ - aZ) / QZ, IZ = (KZ + aZ) / QZ;
              yZ = ys(GZ, rZ), NZ = ys(GZ, IZ)
            }
            yZ > fZ.from && rZ(fZ.from, yZ, fZ, GZ), NZ < fZ.to && rZ(NZ, fZ.to, fZ, GZ)
          };
        for (let aZ of this.viewportLines) Array.isArray(aZ.type) ? aZ.type.forEach(NZ) : NZ(aZ);
        return yZ
      }
      gapSize(ZZ, fZ, QZ, aZ) {
        let sZ = rs(aZ, QZ) - rs(aZ, fZ);
        return this.heightOracle.lineWrapping ? ZZ.height * sZ : aZ.total * this.heightOracle.charWidth * sZ
      }
      updateLineGaps(ZZ) {
        as.same(ZZ, this.lineGaps) || (this.lineGaps = ZZ, this.lineGapDeco = dZ.set(ZZ.map((ZZ => ZZ.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(ZZ) {
        let fZ = this.stateDeco;
        this.lineGaps.length && (fZ = fZ.concat(this.lineGapDeco));
        let QZ = [];
        aZ.B.spans(fZ, this.viewport.from, this.viewport.to, {
          span(ZZ, fZ) {
            QZ.push({
              from: ZZ,
              to: fZ
            })
          },
          point() {}
        }, 20);
        let sZ = 0;
        if (QZ.length != this.ofZ.length) sZ = 12;
        else
          for (let aZ = 0; aZ < QZ.length && !(8 & sZ); aZ++) {
            let fZ = this.ofZ[aZ],
              GZ = QZ[aZ];
            fZ.from == GZ.from && fZ.to == GZ.to || (sZ |= 4, ZZ && ZZ.mapPos(fZ.from, -1) == GZ.from && ZZ.mapPos(fZ.to, 1) == GZ.to || (sZ |= 8))
          }
        return this.ofZ = QZ, sZ
      }
      lineBlockAt(ZZ) {
        return ZZ >= this.viewport.from && ZZ <= this.viewport.to && this.viewportLines.find((fZ => fZ.from <= ZZ && fZ.to >= ZZ)) || Cs(this.heightMap.lineAt(ZZ, Ya.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(ZZ) {
        return ZZ >= this.viewportLines[0].top && ZZ <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((fZ => fZ.top <= ZZ && fZ.bottom >= ZZ)) || Cs(this.heightMap.lineAt(this.scaler.fromDOM(ZZ), Ya.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(ZZ) {
        let fZ = this.lineBlockAtHeight(ZZ + 8);
        return fZ.from >= this.viewport.from || this.viewportLines[0].top - ZZ > 200 ? fZ : this.viewportLines[0]
      }
      elementAtHeight(ZZ) {
        return Cs(this.heightMap.blockAt(this.scaler.fromDOM(ZZ), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class ps {
      constructor(ZZ, fZ) {
        this.from = ZZ, this.to = fZ
      }
    }

    function ys(ZZ, fZ) {
      let {
        total: QZ,
        PC: aZ
      } = ZZ;
      if (fZ <= 0) return aZ[0].from;
      if (fZ >= 1) return aZ[aZ.length - 1].to;
      let sZ = Math.floor(QZ * fZ);
      for (let GZ = 0;; GZ++) {
        let {
          from: ZZ,
          to: fZ
        } = aZ[GZ], QZ = fZ - ZZ;
        if (sZ <= QZ) return ZZ + sZ;
        sZ -= QZ
      }
    }

    function rs(ZZ, fZ) {
      let QZ = 0;
      for (let {
          from: aZ,
          to: sZ
        }
        of ZZ.PC) {
        if (fZ <= sZ) {
          QZ += fZ - aZ;
          break
        }
        QZ += sZ - aZ
      }
      return QZ / ZZ.total
    }
    const Ns = {
      toDOM: ZZ => ZZ,
      fromDOM: ZZ => ZZ,
      scale: 1,
      eq(ZZ) {
        return ZZ == this
      }
    };

    function gs(ZZ) {
      let fZ = ZZ.facet(QQ).filter((ZZ => "function" != typeof ZZ)),
        QZ = ZZ.facet(sQ).filter((ZZ => "function" != typeof ZZ));
      return QZ.length && fZ.push(aZ.B.join(QZ)), fZ
    }
    class Is {
      constructor(ZZ, fZ, QZ) {
        let aZ = 0,
          sZ = 0,
          GZ = 0;
        this.viewports = QZ.map((QZ => {
          let {
            from: sZ,
            to: GZ
          } = QZ, pZ = fZ.lineAt(sZ, Ya.ByPos, ZZ, 0, 0).top, yZ = fZ.lineAt(GZ, Ya.ByPos, ZZ, 0, 0).bottom;
          return aZ += yZ - pZ, {
            from: sZ,
            to: GZ,
            top: pZ,
            bottom: yZ,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - aZ) / (fZ.height - aZ);
        for (let pZ of this.viewports) pZ.domTop = GZ + (pZ.top - sZ) * this.scale, GZ = pZ.domBottom = pZ.domTop + (pZ.bottom - pZ.top), sZ = pZ.bottom
      }
      toDOM(ZZ) {
        for (let fZ = 0, QZ = 0, aZ = 0;; fZ++) {
          let sZ = fZ < this.viewports.length ? this.viewports[fZ] : null;
          if (!sZ || ZZ < sZ.top) return aZ + (ZZ - QZ) * this.scale;
          if (ZZ <= sZ.bottom) return sZ.domTop + (ZZ - sZ.top);
          QZ = sZ.bottom, aZ = sZ.domBottom
        }
      }
      fromDOM(ZZ) {
        for (let fZ = 0, QZ = 0, aZ = 0;; fZ++) {
          let sZ = fZ < this.viewports.length ? this.viewports[fZ] : null;
          if (!sZ || ZZ < sZ.domTop) return QZ + (ZZ - aZ) / this.scale;
          if (ZZ <= sZ.domBottom) return sZ.top + (ZZ - sZ.domTop);
          QZ = sZ.bottom, aZ = sZ.domBottom
        }
      }
      eq(ZZ) {
        return ZZ instanceof Is && (this.scale == ZZ.scale && this.viewports.length == ZZ.viewports.length && this.viewports.every(((fZ, QZ) => fZ.from == ZZ.viewports[QZ].from && fZ.to == ZZ.viewports[QZ].to)))
      }
    }

    function Cs(ZZ, fZ) {
      if (1 == fZ.scale) return ZZ;
      let QZ = fZ.toDOM(ZZ.top),
        aZ = fZ.toDOM(ZZ.bottom);
      return new Da(ZZ.from, ZZ.length, QZ, aZ - QZ, Array.isArray(ZZ._content) ? ZZ._content.map((ZZ => Cs(ZZ, fZ))) : ZZ._content)
    }
    const Ks = aZ.q.define({
        combine: ZZ => ZZ.join(" ")
      }),
      vs = aZ.q.define({
        combine: ZZ => ZZ.indexOf(!0) > -1
      }),
      us = sZ.d.newName(),
      qs = sZ.d.newName(),
      zs = sZ.d.newName(),
      hs = {
        "&light": "." + qs,
        "&dark": "." + zs
      };

    function os(ZZ, fZ, QZ) {
      return new sZ.d(fZ, {
        finish: fZ => /&/.test(fZ) ? fZ.replace(/&\w*/, (fZ => {
          if ("&" == fZ) return ZZ;
          if (!QZ || !QZ[fZ]) throw new RangeError(`Unsupported selector: ${fZ}`);
          return QZ[fZ]
        })) : ZZ + " " + fZ
      })
    }
    const ns = os("." + us, {
        "&": {
          position: "relative !important",
          boxSizing: "border-box",
          "&.cm-focused": {
            outline: "1px dotted #212121"
          },
          display: "flex !important",
          flexDirection: "column"
        },
        ".cm-scroller": {
          display: "flex !important",
          alignItems: "flex-start !important",
          fontFamily: "monospace",
          lineHeight: 1.4,
          height: "100%",
          overflowX: "auto",
          position: "relative",
          zIndex: 0,
          overflowAnchor: "none"
        },
        ".cm-content": {
          margin: 0,
          flexGrow: 2,
          flexShrink: 0,
          display: "block",
          whiteSpace: "pre",
          wordWrap: "normal",
          boxSizing: "border-box",
          minHeight: "100%",
          padding: "4px 0",
          outline: "none",
          "&[contenteditable=true]": {
            WebkitUserModify: "read-write-plaintext-only"
          }
        },
        ".cm-lineWrapping": {
          whiteSpace_fallback: "pre-wrap",
          whiteSpace: "break-spaces",
          wordBreak: "break-word",
          overflowWrap: "anywhere",
          flexShrink: 1
        },
        "&light .cm-content": {
          caretColor: "black"
        },
        "&dark .cm-content": {
          caretColor: "white"
        },
        ".cm-line": {
          display: "block",
          padding: "0 2px 0 6px"
        },
        ".cm-layer": {
          position: "absolute",
          left: 0,
          top: 0,
          contain: "size style",
          "& > *": {
            position: "absolute"
          }
        },
        "&light .cm-selectionBackground": {
          background: "#d9d9d9"
        },
        "&dark .cm-selectionBackground": {
          background: "#222"
        },
        "&light.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
          background: "#d7d4f0"
        },
        "&dark.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground": {
          background: "#233"
        },
        ".cm-cursorLayer": {
          pointerEvents: "none"
        },
        "&.cm-focused > .cm-scroller > .cm-cursorLayer": {
          animation: "steps(1) cm-blink 1.2s infinite"
        },
        "@keyframes cm-blink": {
          "0%": {},
          "50%": {
            opacity: 0
          },
          "100%": {}
        },
        "@keyframes cm-blink2": {
          "0%": {},
          "50%": {
            opacity: 0
          },
          "100%": {}
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeft: "1.2px solid black",
          marginLeft: "-0.6px",
          pointerEvents: "none"
        },
        ".cm-cursor": {
          display: "none"
        },
        "&dark .cm-cursor": {
          borderLeftColor: "#ddd"
        },
        ".cm-selectionHandle": {
          backgroundColor: "currentColor",
          width: "1.5px"
        },
        ".cm-selectionHandle-start::before, .cm-selectionHandle-end::before": {
          content: '""',
          backgroundColor: "inherit",
          borderRadius: "50%",
          width: "8px",
          height: "8px",
          position: "absolute",
          left: "-3.25px"
        },
        ".cm-selectionHandle-start::before": {
          top: "-8px"
        },
        ".cm-selectionHandle-end::before": {
          bottom: "-8px"
        },
        ".cm-dropCursor": {
          position: "absolute"
        },
        "&.cm-focused > .cm-scroller > .cm-cursorLayer .cm-cursor": {
          display: "block"
        },
        ".cm-iso": {
          unicodeBidi: "isolate"
        },
        ".cm-announced": {
          position: "fixed",
          top: "-10000px"
        },
        "@media print": {
          ".cm-announced": {
            display: "none"
          }
        },
        "&light .cm-activeLine": {
          backgroundColor: "#cceeff44"
        },
        "&dark .cm-activeLine": {
          backgroundColor: "#99eeff33"
        },
        "&light .cm-specialChar": {
          color: "red"
        },
        "&dark .cm-specialChar": {
          color: "#f78"
        },
        ".cm-gutters": {
          flexShrink: 0,
          display: "flex",
          height: "100%",
          boxSizing: "border-box",
          zIndex: 200
        },
        ".cm-gutters-before": {
          insetInlineStart: 0
        },
        ".cm-gutters-after": {
          insetInlineEnd: 0
        },
        "&light .cm-gutters": {
          backgroundColor: "#f5f5f5",
          color: "#6c6c6c",
          border: "0px solid #ddd",
          "&.cm-gutters-before": {
            borderRightWidth: "1px"
          },
          "&.cm-gutters-after": {
            borderLeftWidth: "1px"
          }
        },
        "&dark .cm-gutters": {
          backgroundColor: "#333338",
          color: "#ccc"
        },
        ".cm-gutter": {
          display: "flex !important",
          flexDirection: "column",
          flexShrink: 0,
          boxSizing: "border-box",
          minHeight: "100%",
          overflow: "hidden"
        },
        ".cm-gutterElement": {
          boxSizing: "border-box"
        },
        ".cm-lineNumbers .cm-gutterElement": {
          padding: "0 3px 0 5px",
          minWidth: "20px",
          textAlign: "right",
          whiteSpace: "nowrap"
        },
        "&light .cm-activeLineGutter": {
          backgroundColor: "#e2f2ff"
        },
        "&dark .cm-activeLineGutter": {
          backgroundColor: "#222227"
        },
        ".cm-panels": {
          boxSizing: "border-box",
          position: "sticky",
          left: 0,
          right: 0,
          zIndex: 300
        },
        "&light .cm-panels": {
          backgroundColor: "#f5f5f5",
          color: "black"
        },
        "&light .cm-panels-top": {
          borderBottom: "1px solid #ddd"
        },
        "&light .cm-panels-bottom": {
          borderTop: "1px solid #ddd"
        },
        "&dark .cm-panels": {
          backgroundColor: "#333338",
          color: "white"
        },
        ".cm-dialog": {
          padding: "2px 19px 4px 6px",
          position: "relative",
          "& label": {
            fontSize: "80%"
          }
        },
        ".cm-dialog-close": {
          position: "absolute",
          top: "3px",
          right: "4px",
          backgroundColor: "inherit",
          border: "none",
          font: "inherit",
          fontSize: "14px",
          padding: "0"
        },
        ".cm-tab": {
          display: "inline-block",
          overflow: "hidden",
          verticalAlign: "bottom"
        },
        ".cm-widgetBuffer": {
          verticalAlign: "text-top",
          height: "1em",
          width: 0,
          display: "inline"
        },
        ".cm-placeholder": {
          color: "#888",
          display: "inline-block",
          verticalAlign: "top",
          userSelect: "none"
        },
        ".cm-highlightSpace": {
          backgroundImage: "radial-gradient(circle at 50% 55%, #aaa 20%, transparent 5%)",
          backgroundPosition: "center"
        },
        ".cm-highlightTab": {
          backgroundImage: 'url(\'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="200" height="20"><path stroke="%23888" stroke-width="1" fill="none" d="M1 10H196L190 5M190 15L196 10M197 4L197 16"/></svg>\')',
          backgroundSize: "auto 100%",
          backgroundPosition: "right 90%",
          backgroundRepeat: "no-repeat"
        },
        ".cm-trailingSpace": {
          backgroundColor: "#ff332255"
        },
        ".cm-button": {
          verticalAlign: "middle",
          color: "inherit",
          fontSize: "70%",
          padding: ".2em 1em",
          borderRadius: "1px"
        },
        "&light .cm-button": {
          backgroundImage: "linear-gradient(#eff1f5, #d9d9df)",
          border: "1px solid #888",
          "&:active": {
            backgroundImage: "linear-gradient(#b4b4b4, #d0d3d6)"
          }
        },
        "&dark .cm-button": {
          backgroundImage: "linear-gradient(#393939, #111)",
          border: "1px solid #888",
          "&:active": {
            backgroundImage: "linear-gradient(#111, #333)"
          }
        },
        ".cm-textfield": {
          verticalAlign: "middle",
          color: "inherit",
          fontSize: "70%",
          border: "1px solid silver",
          padding: ".2em .5em"
        },
        "&light .cm-textfield": {
          backgroundColor: "white"
        },
        "&dark .cm-textfield": {
          border: "1px solid #555",
          backgroundColor: "inherit"
        }
      }, hs),
      cs = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      bs = bZ.ie && bZ.ie_version <= 11;
    class As {
      constructor(ZZ) {
        this.view = ZZ, this.active = !1, this.editContext = null, this.selectionRange = new BZ, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = ZZ.contentDOM, this.observer = new MutationObserver((fZ => {
          for (let ZZ of fZ) this.queue.push(ZZ);
          (bZ.ie && bZ.ie_version <= 11 || bZ.ios && ZZ.composing) && fZ.some((ZZ => "childList" == ZZ.type && ZZ.removedNodes.length || "characterData" == ZZ.type && ZZ.oldValue.length > ZZ.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !bZ.android || !1 === ZZ.constructor.EDIT_CONTEXT || bZ.chrome && bZ.chrome_version < 126 || (this.editContext = new Ls(ZZ), ZZ.state.facet(lf) && (ZZ.contentDOM.editContext = this.editContext.editContext)), bs && (this.onCharData = ZZ => {
          this.queue.push({
            target: ZZ.target,
            type: "characterData",
            oldValue: ZZ.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.RJ = this.RJ.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var ZZ;
          (null === (ZZ = this.view.docView) || void 0 === ZZ ? void 0 : ZZ.lastUpdate) < Date.now() - 75 && this.RJ()
        })), this.resizeScroll.observe(ZZ.scrollDOM)), this.addWindowListeners(this.win = ZZ.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((ZZ => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), ZZ.length > 0 && ZZ[ZZ.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((ZZ => {
          ZZ.length > 0 && ZZ[ZZ.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(ZZ) {
        this.view.inputState.runHandlers("scroll", ZZ), this.intersecting && this.view.measure()
      }
      onScroll(ZZ) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(ZZ)
      }
      RJ() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(ZZ) {
        ("change" != ZZ.type && ZZ.type || ZZ.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(ZZ) {
        if (this.gapIntersection && (ZZ.length != this.gaps.length || this.gaps.some(((fZ, QZ) => fZ != ZZ[QZ])))) {
          this.gapIntersection.disconnect();
          for (let fZ of ZZ) this.gapIntersection.observe(fZ);
          this.gaps = ZZ
        }
      }
      onSelectionChange(ZZ) {
        let fZ = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: QZ
        } = this, aZ = this.selectionRange;
        if (QZ.state.facet(lf) ? QZ.root.activeElement != this.dom : !DZ(this.dom, aZ)) return;
        let sZ = aZ.anchorNode && QZ.docView.tile.nearest(aZ.anchorNode);
        sZ && sZ.isWidget() && sZ.widget.ignoreEvent(ZZ) ? fZ || (this.selectionChanged = !1) : (bZ.ie && bZ.ie_version <= 11 || bZ.android && bZ.chrome) && !QZ.state.selection.main.empty && aZ.focusNode && OZ(aZ.focusNode, aZ.focusOffset, aZ.anchorNode, aZ.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: ZZ
        } = this, fZ = kZ(ZZ.root);
        if (!fZ) return !1;
        let QZ = bZ.safari && 11 == ZZ.root.nodeType && ZZ.root.activeElement == this.dom && function(ZZ, fZ) {
          if (fZ.getComposedRanges) {
            let QZ = fZ.getComposedRanges(ZZ.root)[0];
            if (QZ) return Ss(ZZ, QZ)
          }
          let QZ = null;

          function aZ(ZZ) {
            ZZ.preventDefault(), ZZ.stopImmediatePropagation(), QZ = ZZ.getTargetRanges()[0]
          }
          return ZZ.contentDOM.addEventListener("beforeinput", aZ, !0), ZZ.dom.ownerDocument.execCommand("indent"), ZZ.contentDOM.removeEventListener("beforeinput", aZ, !0), QZ ? Ss(ZZ, QZ) : null
        }(this.view, fZ) || fZ;
        if (!QZ || this.selectionRange.eq(QZ)) return !1;
        let aZ = DZ(this.dom, QZ);
        return aZ && !this.selectionChanged && ZZ.inputState.lastFocusTime > Date.now() - 200 && ZZ.inputState.lastTouchTime < Date.now() - 300 && function(ZZ, fZ) {
          let QZ = fZ.focusNode,
            aZ = fZ.focusOffset;
          if (!QZ || fZ.anchorNode != QZ || fZ.anchorOffset != aZ) return !1;
          for (aZ = Math.min(aZ, mZ(QZ));;)
            if (aZ) {
              if (1 != QZ.nodeType) return !1;
              let ZZ = QZ.childNodes[aZ - 1];
              "false" == ZZ.contentEditable ? aZ-- : (QZ = ZZ, aZ = mZ(QZ))
            } else {
              if (QZ == ZZ) return !0;
              aZ = FZ(QZ), QZ = QZ.parentNode
            }
        }(this.dom, QZ) ? (this.view.inputState.lastFocusTime = 0, ZZ.docView.updateSelection(), !1) : (this.selectionRange.setRange(QZ), aZ && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(ZZ, fZ) {
        this.selectionRange.set(ZZ.node, ZZ.offset, fZ.node, fZ.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let ZZ = 0,
          fZ = null;
        for (let QZ = this.dom; QZ;)
          if (1 == QZ.nodeType) !fZ && ZZ < this.scrollTargets.length && this.scrollTargets[ZZ] == QZ ? ZZ++ : fZ || (fZ = this.scrollTargets.slice(0, ZZ)), fZ && fZ.push(QZ), QZ = QZ.assignedSlot || QZ.parentNode;
          else {
            if (11 != QZ.nodeType) break;
            QZ = QZ.host
          } if (ZZ < this.scrollTargets.length && !fZ && (fZ = this.scrollTargets.slice(0, ZZ)), fZ) {
          for (let ZZ of this.scrollTargets) ZZ.removeEventListener("scroll", this.onScroll);
          for (let ZZ of this.scrollTargets = fZ) ZZ.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(ZZ) {
        if (!this.active) return ZZ();
        try {
          return this.stop(), ZZ()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, cs), bs && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), bs && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(ZZ, fZ) {
        var QZ;
        if (!this.delayedAndroidKey) {
          let ZZ = () => {
            let ZZ = this.delayedAndroidKey;
            if (ZZ) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = ZZ.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && ZZ.force && sf(this.dom, ZZ.key, ZZ.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(ZZ)
        }
        this.delayedAndroidKey && "Enter" != ZZ || (this.delayedAndroidKey = {
          key: ZZ,
          keyCode: fZ,
          force: this.lastChange < Date.now() - 50 || !!(null === (QZ = this.delayedAndroidKey) || void 0 === QZ ? void 0 : QZ.force)
        })
      }
      clearDelayedAndroidKey() {
        this.win.cancelAnimationFrame(this.flushingAndroidKey), this.delayedAndroidKey = null, this.flushingAndroidKey = -1
      }
      flushSoon() {
        this.delayedFlush < 0 && (this.delayedFlush = this.view.win.requestAnimationFrame((() => {
          this.delayedFlush = -1, this.flush()
        })))
      }
      forceFlush() {
        this.delayedFlush >= 0 && (this.view.win.cancelAnimationFrame(this.delayedFlush), this.delayedFlush = -1), this.flush()
      }
      pendingRecords() {
        for (let ZZ of this.observer.takeRecords()) this.queue.push(ZZ);
        return this.queue
      }
      processRecords() {
        let ZZ = this.pendingRecords();
        ZZ.length && (this.queue = []);
        let fZ = -1,
          QZ = -1,
          aZ = !1;
        for (let sZ of ZZ) {
          let ZZ = this.readMutation(sZ);
          ZZ && (ZZ.typeOver && (aZ = !0), -1 == fZ ? ({
            from: fZ,
            to: QZ
          } = ZZ) : (fZ = Math.min(ZZ.from, fZ), QZ = Math.max(ZZ.to, QZ)))
        }
        return {
          from: fZ,
          to: QZ,
          typeOver: aZ
        }
      }
      readChange() {
        let {
          from: ZZ,
          to: fZ,
          typeOver: QZ
        } = this.processRecords(), aZ = this.selectionChanged && DZ(this.dom, this.selectionRange);
        if (ZZ < 0 && !aZ) return null;
        ZZ > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let sZ = new sa(this.view, ZZ, fZ, QZ);
        return this.view.docView.domChanged = {
          newSel: sZ.newSel ? sZ.newSel.main : null
        }, sZ
      }
      flush() {
        let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        ZZ && this.readSelectionRange();
        let fZ = this.readChange();
        if (!fZ) return this.view.requestMeasure(), !1;
        let QZ = this.view.state,
          aZ = pa(this.view, fZ);
        return this.view.state == QZ && (fZ.domChanged || fZ.newSel && !Na(this.view.state.selection, fZ.newSel.main)) && this.view.update([]), aZ
      }
      readMutation(ZZ) {
        let fZ = this.view.docView.tile.nearest(ZZ.target);
        if (!fZ || fZ.isWidget()) return null;
        if (fZ.markDirty("attributes" == ZZ.type), "childList" == ZZ.type) {
          let QZ = Ws(fZ, ZZ.previousSibling || ZZ.target.previousSibling, -1),
            aZ = Ws(fZ, ZZ.nextSibling || ZZ.target.nextSibling, 1);
          return {
            from: QZ ? fZ.posAfter(QZ) : fZ.posAtStart,
            to: aZ ? fZ.posBefore(aZ) : fZ.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == ZZ.type ? {
          from: fZ.posAtStart,
          to: fZ.posAtEnd,
          typeOver: ZZ.target.nodeValue == ZZ.oldValue
        } : null
      }
      setWindow(ZZ) {
        ZZ != this.win && (this.removeWindowListeners(this.win), this.win = ZZ, this.addWindowListeners(this.win))
      }
      addWindowListeners(ZZ) {
        ZZ.addEventListener("resize", this.RJ), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : ZZ.addEventListener("beforeprint", this.onPrint), ZZ.addEventListener("scroll", this.onScroll), ZZ.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(ZZ) {
        ZZ.removeEventListener("scroll", this.onScroll), ZZ.removeEventListener("resize", this.RJ), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : ZZ.removeEventListener("beforeprint", this.onPrint), ZZ.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(ZZ) {
        this.editContext && (this.editContext.update(ZZ), ZZ.startState.facet(lf) != ZZ.state.facet(lf) && (ZZ.view.contentDOM.editContext = ZZ.state.facet(lf) ? this.editContext.editContext : null))
      }
      destroy() {
        var ZZ, fZ, QZ;
        this.stop(), null === (ZZ = this.intersection) || void 0 === ZZ || ZZ.disconnect(), null === (fZ = this.gapIntersection) || void 0 === fZ || fZ.disconnect(), null === (QZ = this.resizeScroll) || void 0 === QZ || QZ.disconnect();
        for (let aZ of this.scrollTargets) aZ.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function Ws(ZZ, fZ, QZ) {
      for (; fZ;) {
        let aZ = vQ.get(fZ);
        if (aZ && aZ.parent == ZZ) return aZ;
        let sZ = fZ.parentNode;
        fZ = sZ != ZZ.dom ? sZ : QZ > 0 ? fZ.nextSibling : fZ.previousSibling
      }
      return null
    }

    function Ss(ZZ, fZ) {
      let QZ = fZ.startContainer,
        aZ = fZ.startOffset,
        sZ = fZ.endContainer,
        GZ = fZ.endOffset,
        pZ = ZZ.docView.domAtPos(ZZ.state.selection.main.anchor, 1);
      return OZ(pZ.node, pZ.offset, sZ, GZ) && ([QZ, aZ, sZ, GZ] = [sZ, GZ, QZ, aZ]), {
        anchorNode: QZ,
        anchorOffset: aZ,
        focusNode: sZ,
        focusOffset: GZ
      }
    }
    class Ls {
      constructor(ZZ) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(ZZ.state);
        let fZ = this.editContext = new window.EditContext({
          text: ZZ.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, ZZ.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(ZZ.state.selection.main.head)
        });
        this.handlers.textupdate = QZ => {
          let sZ = ZZ.state.selection.main,
            {
              anchor: GZ,
              head: pZ
            } = sZ,
            yZ = this.toEditorPos(QZ.updateRangeStart),
            rZ = this.toEditorPos(QZ.updateRangeEnd);
          ZZ.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: QZ.updateRangeStart,
            editorBase: yZ,
            drifted: !1
          });
          let NZ = rZ - yZ > QZ.text.length;
          yZ == this.from && GZ < this.from ? yZ = GZ : rZ == this.to && GZ > this.to && (rZ = GZ);
          let gZ = ra(ZZ.state.sliceDoc(yZ, rZ), QZ.text, (NZ ? sZ.from : sZ.to) - yZ, NZ ? "end" : null);
          if (!gZ) {
            let fZ = aZ.k.single(this.toEditorPos(QZ.selectionStart), this.toEditorPos(QZ.selectionEnd));
            return void(Na(fZ, sZ) || ZZ.dispatch({
              selection: fZ,
              userEvent: "select"
            }))
          }
          let IZ = {
            from: gZ.from + yZ,
            to: gZ.toA + yZ,
            insert: aZ.H.of(QZ.text.slice(gZ.from, gZ.toB).split("\n"))
          };
          if ((bZ.mac || bZ.android) && IZ.from == pZ - 1 && /^\. ?$/.test(QZ.text) && "off" == ZZ.contentDOM.getAttribute("autocorrect") && (IZ = {
              from: yZ,
              to: rZ,
              insert: aZ.H.of([QZ.text.replace(".", " ")])
            }), this.pendingContextChange = IZ, !ZZ.state.readOnly) {
            let fZ = this.to - this.from + (IZ.to - IZ.from + IZ.insert.length);
            ya(ZZ, IZ, aZ.k.single(this.toEditorPos(QZ.selectionStart, fZ), this.toEditorPos(QZ.selectionEnd, fZ)))
          }
          this.pendingContextChange && (this.revertPending(ZZ.state), this.setSelection(ZZ.state)), IZ.from < IZ.to && !IZ.insert.length && ZZ.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(fZ.text.slice(Math.max(0, QZ.updateRangeStart - 1), Math.min(fZ.text.length, QZ.updateRangeStart + 1))) && this.handlers.compositionend(QZ)
        }, this.handlers.characterboundsupdate = QZ => {
          let aZ = [],
            sZ = null;
          for (let fZ = this.toEditorPos(QZ.rangeStart), GZ = this.toEditorPos(QZ.rangeEnd); fZ < GZ; fZ++) {
            let QZ = ZZ.coordsForChar(fZ);
            sZ = QZ && new DOMRect(QZ.left, QZ.top, QZ.right - QZ.left, QZ.bottom - QZ.top) || sZ || new DOMRect, aZ.push(sZ)
          }
          fZ.updateCharacterBounds(QZ.rangeStart, aZ)
        }, this.handlers.textformatupdate = fZ => {
          let QZ = [];
          for (let ZZ of fZ.getTextFormats()) {
            let fZ = ZZ.underlineStyle,
              aZ = ZZ.underlineThickness;
            if (!/none/i.test(fZ) && !/none/i.test(aZ)) {
              let sZ = this.toEditorPos(ZZ.rangeStart),
                GZ = this.toEditorPos(ZZ.rangeEnd);
              if (sZ < GZ) {
                let ZZ = `text-decoration: underline ${/^[a-z]/.test(fZ)?fZ+" ":"Dashed"==fZ?"dashed ":"Squiggle"==fZ?"wavy ":""}${/thin/i.test(aZ)?1:2}px`;
                QZ.push(dZ.mark({
                  attributes: {
                    style: ZZ
                  }
                }).range(sZ, GZ))
              }
            }
          }
          ZZ.dispatch({
            effects: Rf.of(dZ.set(QZ))
          })
        }, this.handlers.compositionstart = () => {
          ZZ.inputState.composing < 0 && (ZZ.inputState.composing = 0, ZZ.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (ZZ.inputState.composing = -1, ZZ.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: fZ
            } = this.composing;
            this.composing = null, fZ && this.reset(ZZ.state)
          }
        };
        for (let QZ in this.handlers) fZ.addEventListener(QZ, this.handlers[QZ]);
        this.measureReq = {
          read: ZZ => {
            this.editContext.updateControlBounds(ZZ.contentDOM.getBoundingClientRect());
            let fZ = kZ(ZZ.root);
            fZ && fZ.rangeCount && this.editContext.updateSelectionBounds(fZ.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(ZZ) {
        let fZ = 0,
          QZ = !1,
          aZ = this.pendingContextChange;
        return ZZ.changes.iterChanges(((sZ, GZ, pZ, yZ, rZ) => {
          if (QZ) return;
          let NZ = rZ.length - (GZ - sZ);
          if (aZ && GZ >= aZ.to) {
            if (aZ.from == sZ && aZ.to == GZ && aZ.insert.eq(rZ)) return aZ = this.pendingContextChange = null, fZ += NZ, void(this.to += NZ);
            aZ = null, this.revertPending(ZZ.state)
          }
          if (sZ += fZ, (GZ += fZ) <= this.from) this.from += NZ, this.to += NZ;
          else if (sZ < this.to) {
            if (sZ < this.from || GZ > this.to || this.to - this.from + rZ.length > 3e4) return void(QZ = !0);
            this.editContext.updateText(this.toContextPos(sZ), this.toContextPos(GZ), rZ.toString()), this.to += NZ
          }
          fZ += NZ
        })), aZ && !QZ && this.revertPending(ZZ.state), !QZ
      }
      update(ZZ) {
        let fZ = this.pendingContextChange,
          QZ = ZZ.startState.selection.main;
        this.composing && (this.composing.drifted || !ZZ.changes.touchesRange(QZ.from, QZ.to) && ZZ.transactions.some((ZZ => !ZZ.isUserEvent("input.type") && ZZ.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = ZZ.changes.mapPos(this.composing.editorBase)) : this.applyEdits(ZZ) && this.rangeIsValid(ZZ.state) ? (ZZ.docChanged || ZZ.selectionSet || fZ) && this.setSelection(ZZ.state) : (this.pendingContextChange = null, this.reset(ZZ.state)), (ZZ.geometryChanged || ZZ.docChanged || ZZ.selectionSet) && ZZ.view.requestMeasure(this.measureReq)
      }
      resetRange(ZZ) {
        let {
          head: fZ
        } = ZZ.selection.main;
        this.from = Math.max(0, fZ - 1e4), this.to = Math.min(ZZ.doc.length, fZ + 1e4)
      }
      reset(ZZ) {
        this.resetRange(ZZ), this.editContext.updateText(0, this.editContext.text.length, ZZ.doc.sliceString(this.from, this.to)), this.setSelection(ZZ)
      }
      revertPending(ZZ) {
        let fZ = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(fZ.from), this.toContextPos(fZ.from + fZ.insert.length), ZZ.doc.sliceString(fZ.from, fZ.to))
      }
      setSelection(ZZ) {
        let {
          main: fZ
        } = ZZ.selection, QZ = this.toContextPos(Math.max(this.from, Math.min(this.to, fZ.anchor))), aZ = this.toContextPos(fZ.head);
        this.editContext.selectionStart == QZ && this.editContext.selectionEnd == aZ || this.editContext.updateSelection(QZ, aZ)
      }
      rangeIsValid(ZZ) {
        let {
          head: fZ
        } = ZZ.selection.main;
        return !(this.from > 0 && fZ - this.from < 500 || this.to < ZZ.doc.length && this.to - fZ < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        ZZ = Math.min(ZZ, fZ);
        let QZ = this.composing;
        return QZ && QZ.drifted ? QZ.editorBase + (ZZ - QZ.contextBase) : ZZ + this.from
      }
      toContextPos(ZZ) {
        let fZ = this.composing;
        return fZ && fZ.drifted ? fZ.contextBase + (ZZ - fZ.editorBase) : ZZ - this.from
      }
      destroy() {
        for (let ZZ in this.handlers) this.editContext.removeEventListener(ZZ, this.handlers[ZZ])
      }
    }
    class es {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get ofZ() {
        return this.viewState.ofZ
      }
      get inView() {
        return this.viewState.inView
      }
      get composing() {
        return !!this.inputState && this.inputState.composing > 0
      }
      get compositionStarted() {
        return !!this.inputState && this.inputState.composing >= 0
      }
      get root() {
        return this._root
      }
      get win() {
        return this.dom.ownerDocument.defaultView || window
      }
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var fZ;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), ZZ.parent && ZZ.parent.appendChild(this.dom);
        let {
          dispatch: QZ
        } = ZZ;
        this.dispatchTransactions = ZZ.dispatchTransactions || QZ && (ZZ => ZZ.forEach((ZZ => QZ(ZZ, this)))) || (ZZ => this.update(ZZ)), this.dispatch = this.dispatch.bind(this), this._root = ZZ.root || function(ZZ) {
          for (; ZZ;) {
            if (ZZ && (9 == ZZ.nodeType || 11 == ZZ.nodeType && ZZ.host)) return ZZ;
            ZZ = ZZ.assignedSlot || ZZ.parentNode
          }
          return null
        }(ZZ.parent) || document, this.viewState = new Gs(this, ZZ.state || aZ.n.create(ZZ)), ZZ.scrollTo && ZZ.scrollTo.is(Tf) && (this.viewState.scrollTarget = ZZ.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(wf).map((ZZ => new Bf(ZZ)));
        for (let aZ of this.plugins) aZ.update(this);
        this.observer = new As(this), this.inputState = new ga(this), this.inputState.ensureHandlers(this.plugins), this.docView = new UQ(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (fZ = document.fonts) || void 0 === fZ ? void 0 : fZ.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var ZZ = arguments.length, fZ = new Array(ZZ), QZ = 0; QZ < ZZ; QZ++) fZ[QZ] = arguments[QZ];
        let sZ = 1 == fZ.length && fZ[0] instanceof aZ.K ? fZ : 1 == fZ.length && Array.isArray(fZ[0]) ? fZ[0] : [this.state.update(...fZ)];
        this.dispatchTransactions(sZ, this)
      }
      update(ZZ) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let fZ, QZ = !1,
          sZ = !1,
          GZ = this.state;
        for (let aZ of ZZ) {
          if (aZ.startState != GZ) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          GZ = aZ.state
        }
        if (this.destroyed) return void(this.viewState.state = GZ);
        let pZ = this.hasFocus,
          yZ = 0,
          rZ = null;
        ZZ.some((ZZ => ZZ.annotation(da))) ? (this.inputState.notifiedFocused = pZ, yZ = 1) : pZ != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = pZ, rZ = Ea(GZ, pZ), rZ || (yZ = 1));
        let NZ = this.observer.delayedAndroidKey,
          gZ = null;
        if (NZ ? (this.observer.clearDelayedAndroidKey(), gZ = this.observer.readChange(), (gZ && !this.state.doc.eq(GZ.doc) || !this.state.selection.eq(GZ.selection)) && (gZ = null)) : this.observer.clear(), GZ.facet(aZ.n.phrases) != this.state.facet(aZ.n.phrases)) return this.setState(GZ);
        fZ = CQ.create(this, GZ, ZZ), fZ.flags |= yZ;
        let IZ = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let fZ of ZZ) {
            if (IZ && (IZ = IZ.map(fZ.changes)), fZ.scrollIntoView) {
              let {
                main: ZZ
              } = fZ.state.selection, {
                x: QZ,
                y: sZ
              } = this.state.facet(es.cursorScrollMargin);
              IZ = new Ff(ZZ.empty ? ZZ : aZ.k.cursor(ZZ.head, ZZ.head > ZZ.anchor ? -1 : 1), "nearest", "nearest", sZ, QZ)
            }
            for (let ZZ of fZ.effects) ZZ.is(Tf) && (IZ = ZZ.value.clip(this.state))
          }
          this.viewState.update(fZ, IZ), this.bidiCache = ds.update(this.bidiCache, fZ.changes), fZ.empty || (this.updatePlugins(fZ), this.inputState.update(fZ)), QZ = this.docView.update(fZ), this.state.facet(gQ) != this.styleModules && this.mountStyles(), sZ = this.updateAttrs(), this.showAnnouncements(ZZ), this.docView.updateSelection(QZ, ZZ.some((ZZ => ZZ.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (fZ.startState.facet(Ks) != fZ.state.facet(Ks) && (this.viewState.mustMeasureContent = !0), (QZ || sZ || IZ || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), QZ && this.docViewUpdate(), !fZ.empty)
          for (let aZ of this.state.facet(Hf)) try {
            aZ(fZ)
          } catch (CZ) {
            mf(this.state, CZ, "update listener")
          }(rZ || gZ) && Promise.resolve().then((() => {
            rZ && this.state == rZ.startState && this.dispatch(rZ), gZ && !pa(this, gZ) && NZ.force && sf(this.contentDOM, NZ.key, NZ.keyCode)
          }))
      }
      setState(ZZ) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = ZZ);
        this.updateState = 2;
        let fZ = this.hasFocus;
        try {
          for (let ZZ of this.plugins) ZZ.destroy(this);
          this.viewState = new Gs(this, ZZ), this.plugins = ZZ.facet(wf).map((ZZ => new Bf(ZZ))), this.pluginMap.clear();
          for (let ZZ of this.plugins) ZZ.update(this);
          this.docView.destroy(), this.docView = new UQ(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        fZ && this.focus(), this.requestMeasure()
      }
      updatePlugins(ZZ) {
        let fZ = ZZ.startState.facet(wf),
          QZ = ZZ.state.facet(wf);
        if (fZ != QZ) {
          let aZ = [];
          for (let sZ of QZ) {
            let QZ = fZ.indexOf(sZ);
            if (QZ < 0) aZ.push(new Bf(sZ));
            else {
              let fZ = this.plugins[QZ];
              fZ.mustUpdate = ZZ, aZ.push(fZ)
            }
          }
          for (let fZ of this.plugins) fZ.mustUpdate != ZZ && fZ.destroy(this);
          this.plugins = aZ, this.pluginMap.clear()
        } else
          for (let aZ of this.plugins) aZ.mustUpdate = ZZ;
        for (let aZ = 0; aZ < this.plugins.length; aZ++) this.plugins[aZ].update(this);
        fZ != QZ && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let fZ of this.plugins) {
          let QZ = fZ.value;
          if (QZ && QZ.docViewUpdate) try {
            QZ.docViewUpdate(this)
          } catch (ZZ) {
            mf(this.state, ZZ, "doc view update listener")
          }
        }
      }
      measure() {
        let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, ZZ && this.observer.forceFlush();
        let fZ = null,
          QZ = this.viewState.scrollParent,
          aZ = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: sZ,
            scrollAnchorHeight: GZ
          } = this.viewState;
        Math.abs(aZ - this.viewState.scrollOffset) > 1 && (GZ = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let ZZ = 0;; ZZ++) {
            if (GZ < 0)
              if (Gf(QZ || this.win)) sZ = -1, GZ = this.viewState.heightMap.height;
              else {
                let ZZ = this.viewState.scrollAnchorAt(aZ);
                sZ = ZZ.from, GZ = ZZ.top
              } this.updateState = 1;
            let yZ = this.viewState.measure();
            if (!yZ && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (ZZ > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let rZ = [];
            4 & yZ || ([this.measureRequests, rZ] = [rZ, this.measureRequests]);
            let NZ = rZ.map((ZZ => {
                try {
                  return ZZ.read(this)
                } catch (fZ) {
                  return mf(this.state, fZ), Xs
                }
              })),
              gZ = CQ.create(this, this.state, []),
              IZ = !1;
            gZ.flags |= yZ, fZ ? fZ.flags |= yZ : fZ = gZ, this.updateState = 2, gZ.empty || (this.updatePlugins(gZ), this.inputState.update(gZ), this.updateAttrs(), IZ = this.docView.update(gZ), IZ && this.docViewUpdate());
            for (let ZZ = 0; ZZ < rZ.length; ZZ++)
              if (NZ[ZZ] != Xs) try {
                let fZ = rZ[ZZ];
                fZ.write && fZ.write(NZ[ZZ], this)
              } catch (pZ) {
                mf(this.state, pZ)
              }
            if (IZ && this.docView.updateSelection(!0), !gZ.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, GZ = -1;
                  continue
                } {
                  let ZZ = ((sZ < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(sZ).top) - GZ) / this.scaleY;
                  if ((ZZ > 1 || ZZ < -1) && (QZ == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    aZ += ZZ, QZ ? QZ.scrollTop += ZZ : this.win.scrollBy(0, ZZ), GZ = -1;
                    continue
                  }
                }
              }
              break
            }
          }
        } finally {
          this.updateState = 0, this.measureScheduled = -1
        }
        if (fZ && !fZ.empty)
          for (let yZ of this.state.facet(Hf)) yZ(fZ)
      }
      get themeClasses() {
        return us + " " + (this.state.facet(vs) ? zs : qs) + " " + this.state.facet(Ks)
      }
      updateAttrs() {
        let ZZ = Es(this, ZQ, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          fZ = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(lf) ? "true" : "false",
            class: "cm-content",
            style: `${bZ.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (fZ["aria-readonly"] = "true"), Es(this, fQ, fZ);
        let QZ = this.observer.ignore((() => {
          let QZ = LZ(this.contentDOM, this.contentAttrs, fZ),
            aZ = LZ(this.dom, this.editorAttrs, ZZ);
          return QZ || aZ
        }));
        return this.editorAttrs = ZZ, this.contentAttrs = fZ, QZ
      }
      showAnnouncements(ZZ) {
        let fZ = !0;
        for (let QZ of ZZ)
          for (let ZZ of QZ.effects)
            if (ZZ.is(es.announce)) {
              fZ && (this.announceDOM.textContent = ""), fZ = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = ZZ.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(gQ);
        let ZZ = this.state.facet(es.cspNonce);
        sZ.d.mount(this.root, this.styleModules.concat(ns).reverse(), ZZ ? {
          nonce: ZZ
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(ZZ) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), ZZ) {
          if (this.measureRequests.indexOf(ZZ) > -1) return;
          if (null != ZZ.key)
            for (let fZ = 0; fZ < this.measureRequests.length; fZ++)
              if (this.measureRequests[fZ].key === ZZ.key) return void(this.measureRequests[fZ] = ZZ);
          this.measureRequests.push(ZZ)
        }
      }
      plugin(ZZ) {
        let fZ = this.pluginMap.get(ZZ);
        return (void 0 === fZ || fZ && fZ.plugin != ZZ) && this.pluginMap.set(ZZ, fZ = this.plugins.find((fZ => fZ.plugin == ZZ)) || null), fZ && fZ.update(this).value
      }
      get documentTop() {
        return this.contentDOM.getBoundingClientRect().top + this.viewState.paddingTop
      }
      get documentPadding() {
        return {
          top: this.viewState.paddingTop,
          bottom: this.viewState.paddingBottom
        }
      }
      get scaleX() {
        return this.viewState.scaleX
      }
      get scaleY() {
        return this.viewState.scaleY
      }
      elementAtHeight(ZZ) {
        return this.readMeasured(), this.viewState.elementAtHeight(ZZ)
      }
      lineBlockAtHeight(ZZ) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(ZZ)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(ZZ) {
        return this.viewState.lineBlockAt(ZZ)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(ZZ, fZ, QZ) {
        return lQ(this, ZZ, TQ(this, ZZ, fZ, QZ))
      }
      moveByGroup(ZZ, fZ) {
        return lQ(this, ZZ, TQ(this, ZZ, fZ, (fZ => function(ZZ, fZ, QZ) {
          let sZ = ZZ.state.charCategorizer(fZ),
            GZ = sZ(QZ);
          return ZZ => {
            let fZ = sZ(ZZ);
            return GZ == aZ.h.Space && (GZ = fZ), GZ == fZ
          }
        }(this, ZZ.head, fZ))))
      }
      visualLineSide(ZZ, fZ) {
        let QZ = this.bidiSpans(ZZ),
          sZ = this.textDirectionAt(ZZ.from),
          GZ = QZ[fZ ? QZ.length - 1 : 0];
        return aZ.k.cursor(GZ.side(fZ, sZ) + ZZ.from, GZ.forward(!fZ, sZ) ? 1 : -1)
      }
      moveToLineBoundary(ZZ, fZ) {
        return function(ZZ, fZ, QZ, sZ) {
          let GZ = FQ(ZZ, fZ.head, fZ.assoc || -1),
            pZ = sZ && GZ.type == XZ.Text && (ZZ.lineWrapping || GZ.widgetLineBreaks) ? ZZ.coordsAtPos(fZ.assoc < 0 && fZ.head > GZ.from ? fZ.head - 1 : fZ.head) : null;
          if (pZ) {
            let fZ = ZZ.dom.getBoundingClientRect(),
              sZ = ZZ.textDirectionAt(GZ.from),
              yZ = ZZ.posAtCoords({
                x: QZ == (sZ == Nf.LTR) ? fZ.right - 1 : fZ.left + 1,
                y: (pZ.top + pZ.bottom) / 2
              });
            if (null != yZ) return aZ.k.cursor(yZ, QZ ? -1 : 1)
          }
          return aZ.k.cursor(QZ ? GZ.to : GZ.from, QZ ? -1 : 1)
        }(this, ZZ, fZ, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(ZZ, fZ, QZ) {
        return lQ(this, ZZ, function(ZZ, fZ, QZ, sZ) {
          let GZ = fZ.head,
            pZ = QZ ? 1 : -1;
          if (GZ == (QZ ? ZZ.state.doc.length : 0)) return aZ.k.cursor(GZ, fZ.assoc);
          let yZ, rZ = fZ.goalColumn,
            NZ = ZZ.contentDOM.getBoundingClientRect(),
            gZ = ZZ.coordsAtPos(GZ, fZ.assoc || ((fZ.empty ? QZ : fZ.head == fZ.from) ? 1 : -1)),
            IZ = ZZ.documentTop;
          if (gZ) null == rZ && (rZ = gZ.left - NZ.left), yZ = pZ < 0 ? gZ.top : gZ.bottom;
          else {
            let fZ = ZZ.viewState.lineBlockAt(GZ);
            null == rZ && (rZ = Math.min(NZ.right - NZ.left, ZZ.defaultCharacterWidth * (GZ - fZ.from))), yZ = (pZ < 0 ? fZ.top : fZ.bottom) + IZ
          }
          let CZ = NZ.left + rZ,
            KZ = ZZ.viewState.heightOracle.textHeight >> 1,
            vZ = null !== sZ && void 0 !== sZ ? sZ : KZ;
          for (let uZ = 0;; uZ += KZ) {
            let fZ = yZ + (vZ + uZ) * pZ,
              sZ = wQ(ZZ, {
                x: CZ,
                y: fZ
              }, !1, pZ);
            if (QZ ? fZ > NZ.bottom : fZ < NZ.top) return aZ.k.cursor(sZ.pos, sZ.assoc);
            let GZ = ZZ.coordsAtPos(sZ.pos, sZ.assoc),
              gZ = GZ ? (GZ.top + GZ.bottom) / 2 : 0;
            if (!GZ || (QZ ? gZ > yZ : gZ < yZ)) return aZ.k.cursor(sZ.pos, sZ.assoc, void 0, rZ)
          }
        }(this, ZZ, fZ, QZ))
      }
      domAtPos(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(ZZ, fZ)
      }
      posAtDOM(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(ZZ, fZ)
      }
      posAtCoords(ZZ) {
        let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let QZ = wQ(this, ZZ, fZ);
        return QZ && QZ.pos
      }
      posAndSideAtCoords(ZZ) {
        let fZ = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), wQ(this, ZZ, fZ)
      }
      coordsAtPos(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let QZ = this.docView.coordsAt(ZZ, fZ);
        if (!QZ || QZ.left == QZ.right) return QZ;
        let aZ = this.state.doc.lineAt(ZZ),
          sZ = this.bidiSpans(aZ);
        return lZ(QZ, sZ[of.find(sZ, ZZ - aZ.from, -1, fZ)].dir == Nf.LTR == fZ > 0)
      }
      coordsForChar(ZZ) {
        return this.readMeasured(), this.docView.coordsForChar(ZZ)
      }
      get defaultCharacterWidth() {
        return this.viewState.heightOracle.charWidth
      }
      get defaultLineHeight() {
        return this.viewState.heightOracle.lineHeight
      }
      get textDirection() {
        return this.viewState.defaultTextDirection
      }
      textDirectionAt(ZZ) {
        return !this.state.facet(Df) || ZZ < this.viewport.from || ZZ > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(ZZ))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(ZZ) {
        if (ZZ.length > Ms) return Sf(ZZ.length);
        let fZ, QZ = this.textDirectionAt(ZZ.from);
        for (let sZ of this.bidiCache)
          if (sZ.from == ZZ.from && sZ.dir == QZ && (sZ.fresh || nf(sZ.isolates, fZ = yQ(this, ZZ)))) return sZ.order;
        fZ || (fZ = yQ(this, ZZ));
        let aZ = Wf(ZZ.text, QZ, fZ);
        return this.bidiCache.push(new ds(ZZ.from, ZZ.to, QZ, fZ, !0, aZ)), aZ
      }
      get hasFocus() {
        var ZZ;
        return (this.dom.ownerDocument.hasFocus() || bZ.safari && (null === (ZZ = this.inputState) || void 0 === ZZ ? void 0 : ZZ.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Qf(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(ZZ) {
        this._root != ZZ && (this._root = ZZ, this.observer.setWindow((9 == ZZ.nodeType ? ZZ : ZZ.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let ZZ of this.plugins) ZZ.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var QZ, sZ, GZ, pZ;
        return Tf.of(new Ff("number" == typeof ZZ ? aZ.k.cursor(ZZ) : ZZ, null !== (QZ = fZ.y) && void 0 !== QZ ? QZ : "nearest", null !== (sZ = fZ.x) && void 0 !== sZ ? sZ : "nearest", null !== (GZ = fZ.yMargin) && void 0 !== GZ ? GZ : 5, null !== (pZ = fZ.xMargin) && void 0 !== pZ ? pZ : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: ZZ,
          scrollLeft: fZ
        } = this.scrollDOM, QZ = this.viewState.scrollAnchorAt(ZZ);
        return Tf.of(new Ff(aZ.k.cursor(QZ.from), "start", "start", QZ.top - ZZ, fZ, !0))
      }
      setTabFocusMode(ZZ) {
        null == ZZ ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof ZZ ? this.inputState.tabFocusMode = ZZ ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + ZZ)
      }
      static domEventHandlers(ZZ) {
        return jf.define((() => ({})), {
          eventHandlers: ZZ
        })
      }
      static domEventObservers(ZZ) {
        return jf.define((() => ({})), {
          eventObservers: ZZ
        })
      }
      static theme(ZZ, fZ) {
        let QZ = sZ.d.newName(),
          aZ = [Ks.of(QZ), gQ.of(os(`.${QZ}`, ZZ))];
        return fZ && fZ.dark && aZ.push(vs.of(!0)), aZ
      }
      static baseTheme(ZZ) {
        return aZ.w.lowest(gQ.of(os("." + us, ZZ, hs)))
      }
      static findFromDOM(ZZ) {
        var fZ;
        let QZ = ZZ.querySelector(".cm-content"),
          aZ = QZ && vQ.get(QZ) || vQ.get(ZZ);
        return (null === (fZ = null === aZ || void 0 === aZ ? void 0 : aZ.root) || void 0 === fZ ? void 0 : fZ.view) || null
      }
    }
    es.styleModule = gQ, es.inputHandler = Pf, es.clipboardInputFilter = kf, es.clipboardOutputFilter = Vf, es.scrollHandler = Of, es.focusChangeEffect = Uf, es.perLineTextDirection = Df, es.exceptionSink = tf, es.updateListener = Hf, es.editable = lf, es.mouseSelectionStyle = Ef, es.dragMovesSelection = df, es.clickAddsSelectionRange = Xf, es.ma = QQ, es.blockWrappers = aQ, es.outerDecorations = sQ, es.atomicRanges = GQ, es.bidiIsolatedRanges = pQ, es.cursorScrollMargin = aZ.q.define({
      combine: ZZ => {
        let fZ = 5,
          QZ = 5;
        for (let aZ of ZZ) "number" == typeof aZ ? fZ = QZ = aZ : ({
          x: fZ,
          y: QZ
        } = aZ);
        return {
          x: fZ,
          y: QZ
        }
      }
    }), es.scrollMargins = rQ, es.darkTheme = vs, es.cspNonce = aZ.q.define({
      combine: ZZ => ZZ.length ? ZZ[0] : ""
    }), es.contentAttributes = fQ, es.editorAttributes = ZQ, es.lineWrapping = es.contentAttributes.of({
      class: "cm-lineWrapping"
    }), es.announce = aZ.E.define();
    const Ms = 4096,
      Xs = {};
    class ds {
      constructor(ZZ, fZ, QZ, aZ, sZ, GZ) {
        this.from = ZZ, this.to = fZ, this.dir = QZ, this.isolates = aZ, this.fresh = sZ, this.order = GZ
      }
      static update(ZZ, fZ) {
        if (fZ.empty && !ZZ.some((ZZ => ZZ.fresh))) return ZZ;
        let QZ = [],
          aZ = ZZ.length ? ZZ[ZZ.length - 1].dir : Nf.LTR;
        for (let sZ = Math.max(0, ZZ.length - 10); sZ < ZZ.length; sZ++) {
          let GZ = ZZ[sZ];
          GZ.dir != aZ || fZ.touchesRange(GZ.from, GZ.to) || QZ.push(new ds(fZ.mapPos(GZ.from, 1), fZ.mapPos(GZ.to, -1), GZ.dir, GZ.isolates, !1, GZ.order))
        }
        return QZ
      }
    }

    function Es(ZZ, fZ, QZ) {
      for (let aZ = ZZ.state.facet(fZ), sZ = aZ.length - 1; sZ >= 0; sZ--) {
        let fZ = aZ[sZ],
          GZ = "function" == typeof fZ ? fZ(ZZ) : fZ;
        GZ && AZ(GZ, QZ)
      }
      return QZ
    }
    const ts = bZ.mac ? "mac" : bZ.windows ? "win" : bZ.linux ? "linux" : "key";

    function Hs(ZZ, fZ, QZ) {
      return fZ.altKey && (ZZ = "Alt-" + ZZ), fZ.ctrlKey && (ZZ = "Ctrl-" + ZZ), fZ.metaKey && (ZZ = "Meta-" + ZZ), !1 !== QZ && fZ.shiftKey && (ZZ = "Shift-" + ZZ), ZZ
    }
    const Ps = aZ.w.default(es.domEventHandlers({
        keydown: (ZZ, fZ) => Ts(Vs(fZ.state), ZZ, fZ, "editor")
      })),
      Us = aZ.q.define({
        enables: Ps
      }),
      ks = new WeakMap;

    function Vs(ZZ) {
      let fZ = ZZ.facet(Us),
        QZ = ks.get(fZ);
      return QZ || ks.set(fZ, QZ = function(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : ts,
          QZ = Object.create(null),
          aZ = Object.create(null),
          sZ = (ZZ, fZ) => {
            let QZ = aZ[ZZ];
            if (null == QZ) aZ[ZZ] = fZ;
            else if (QZ != fZ) throw new Error("Key binding " + ZZ + " is used both as a regular binding and as a multi-stroke prefix")
          },
          GZ = (ZZ, aZ, GZ, pZ, yZ) => {
            var rZ, NZ;
            let gZ = QZ[ZZ] || (QZ[ZZ] = Object.create(null)),
              IZ = aZ.split(/ (?!$)/).map((ZZ => function(ZZ, fZ) {
                const QZ = ZZ.split(/-(?!$)/);
                let aZ, sZ, GZ, pZ, yZ = QZ[QZ.length - 1];
                "Space" == yZ && (yZ = " ");
                for (let rZ = 0; rZ < QZ.length - 1; ++rZ) {
                  const ZZ = QZ[rZ];
                  if (/^(cmd|meta|m)$/i.test(ZZ)) pZ = !0;
                  else if (/^a(lt)?$/i.test(ZZ)) aZ = !0;
                  else if (/^(c|ctrl|control)$/i.test(ZZ)) sZ = !0;
                  else if (/^s(hift)?$/i.test(ZZ)) GZ = !0;
                  else {
                    if (!/^mod$/i.test(ZZ)) throw new Error("Unrecognized modifier name: " + ZZ);
                    "mac" == fZ ? pZ = !0 : sZ = !0
                  }
                }
                return aZ && (yZ = "Alt-" + yZ), sZ && (yZ = "Ctrl-" + yZ), pZ && (yZ = "Meta-" + yZ), GZ && (yZ = "Shift-" + yZ), yZ
              }(ZZ, fZ)));
            for (let fZ = 1; fZ < IZ.length; fZ++) {
              let QZ = IZ.slice(0, fZ).join(" ");
              sZ(QZ, !0), gZ[QZ] || (gZ[QZ] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [fZ => {
                  let aZ = Ys = {
                    view: fZ,
                    prefix: QZ,
                    scope: ZZ
                  };
                  return setTimeout((() => {
                    Ys == aZ && (Ys = null)
                  }), Os), !0
                }]
              })
            }
            let CZ = IZ.join(" ");
            sZ(CZ, !1);
            let KZ = gZ[CZ] || (gZ[CZ] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (NZ = null === (rZ = gZ._any) || void 0 === rZ ? void 0 : rZ.run) || void 0 === NZ ? void 0 : NZ.slice()) || []
            });
            GZ && KZ.run.push(GZ), pZ && (KZ.preventDefault = !0), yZ && (KZ.stopPropagation = !0)
          };
        for (let pZ of ZZ) {
          let ZZ = pZ.scope ? pZ.scope.split(" ") : ["editor"];
          if (pZ.any)
            for (let fZ of ZZ) {
              let ZZ = QZ[fZ] || (QZ[fZ] = Object.create(null));
              ZZ._any || (ZZ._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: aZ
              } = pZ;
              for (let fZ in ZZ) ZZ[fZ].run.push((ZZ => aZ(ZZ, Fs)))
            }
          let aZ = pZ[fZ] || pZ.key;
          if (aZ)
            for (let fZ of ZZ) GZ(fZ, aZ, pZ.run, pZ.preventDefault, pZ.stopPropagation), pZ.shift && GZ(fZ, "Shift-" + aZ, pZ.shift, pZ.preventDefault, pZ.stopPropagation)
        }
        return QZ
      }(fZ.reduce(((ZZ, fZ) => ZZ.concat(fZ)), []))), QZ
    }

    function Ds(ZZ, fZ, QZ) {
      return Ts(Vs(ZZ.state), fZ, ZZ, QZ)
    }
    let Ys = null;
    const Os = 4e3;
    let Fs = null;

    function Ts(ZZ, fZ, QZ, sZ) {
      Fs = fZ;
      let NZ = function(ZZ) {
          var fZ = !(yZ && ZZ.metaKey && ZZ.shiftKey && !ZZ.ctrlKey && !ZZ.altKey || rZ && ZZ.shiftKey && ZZ.key && 1 == ZZ.key.length || "Unidentified" == ZZ.key) && ZZ.key || (ZZ.shiftKey ? pZ : GZ)[ZZ.keyCode] || ZZ.key || "Unidentified";
          return "Esc" == fZ && (fZ = "Escape"), "Del" == fZ && (fZ = "Delete"), "Left" == fZ && (fZ = "ArrowLeft"), "Up" == fZ && (fZ = "ArrowUp"), "Right" == fZ && (fZ = "ArrowRight"), "Down" == fZ && (fZ = "ArrowDown"), fZ
        }(fZ),
        gZ = (0, aZ.L)(NZ, 0),
        IZ = (0, aZ.N)(gZ) == NZ.length && " " != NZ,
        CZ = "",
        KZ = !1,
        vZ = !1,
        uZ = !1;
      Ys && Ys.view == QZ && Ys.scope == sZ && (CZ = Ys.prefix + " ", ua.indexOf(fZ.keyCode) < 0 && (vZ = !0, Ys = null));
      let qZ, zZ, hZ = new Set,
        oZ = ZZ => {
          if (ZZ) {
            for (let fZ of ZZ.run)
              if (!hZ.has(fZ) && (hZ.add(fZ), fZ(QZ))) return ZZ.stopPropagation && (uZ = !0), !0;
            ZZ.preventDefault && (ZZ.stopPropagation && (uZ = !0), vZ = !0)
          }
          return !1
        },
        nZ = ZZ[sZ];
      return nZ && (oZ(nZ[CZ + Hs(NZ, fZ, !IZ)]) ? KZ = !0 : !IZ || !(fZ.altKey || fZ.metaKey || fZ.ctrlKey) || bZ.windows && fZ.ctrlKey && fZ.altKey || bZ.mac && fZ.altKey && !fZ.ctrlKey && !fZ.metaKey || !(qZ = GZ[fZ.keyCode]) || qZ == NZ ? IZ && fZ.shiftKey && oZ(nZ[CZ + Hs(NZ, fZ, !0)]) && (KZ = !0) : (oZ(nZ[CZ + Hs(qZ, fZ, !0)]) || fZ.shiftKey && (zZ = pZ[fZ.keyCode]) != NZ && zZ != qZ && oZ(nZ[CZ + Hs(zZ, fZ, !1)])) && (KZ = !0), !KZ && oZ(nZ._any) && (KZ = !0)), vZ && (KZ = !0), KZ && uZ && fZ.stopPropagation(), Fs = null, KZ
    }
    class Rs {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.className = ZZ, this.left = fZ, this.top = QZ, this.width = aZ, this.height = sZ
      }
      draw() {
        let ZZ = document.createElement("div");
        return ZZ.className = this.className, this.adjust(ZZ), ZZ
      }
      update(ZZ, fZ) {
        return fZ.className == this.className && (this.adjust(ZZ), !0)
      }
      adjust(ZZ) {
        ZZ.style.left = this.left + "px", ZZ.style.top = this.top + "px", null != this.width && (ZZ.style.width = this.width + "px"), ZZ.style.height = this.height + "px"
      }
      eq(ZZ) {
        return this.left == ZZ.left && this.top == ZZ.top && this.width == ZZ.width && this.height == ZZ.height && this.className == ZZ.className
      }
      static forRange(ZZ, fZ, QZ) {
        if (QZ.empty) {
          let aZ = ZZ.coordsAtPos(QZ.head, QZ.assoc || 1);
          if (!aZ) return [];
          let sZ = ms(ZZ);
          return [new Rs(fZ, aZ.left - sZ.left, aZ.top - sZ.top, null, aZ.bottom - aZ.top)]
        }
        return function(ZZ, fZ, QZ) {
          if (QZ.to <= ZZ.viewport.from || QZ.from >= ZZ.viewport.to) return [];
          let aZ = Math.max(QZ.from, ZZ.viewport.from),
            sZ = Math.min(QZ.to, ZZ.viewport.to),
            GZ = ZZ.textDirection == Nf.LTR,
            pZ = ZZ.contentDOM,
            yZ = pZ.getBoundingClientRect(),
            rZ = ms(ZZ),
            NZ = pZ.querySelector(".cm-line"),
            gZ = NZ && window.getComputedStyle(NZ),
            IZ = yZ.left + (gZ ? parseInt(gZ.paddingLeft) + Math.min(0, parseInt(gZ.textIndent)) : 0),
            CZ = yZ.right - (gZ ? parseInt(gZ.paddingRight) : 0),
            KZ = FQ(ZZ, aZ, 1),
            vZ = FQ(ZZ, sZ, -1),
            uZ = KZ.type == XZ.Text ? KZ : null,
            qZ = vZ.type == XZ.Text ? vZ : null;
          uZ && (ZZ.lineWrapping || KZ.widgetLineBreaks) && (uZ = ls(ZZ, aZ, 1, uZ));
          qZ && (ZZ.lineWrapping || vZ.widgetLineBreaks) && (qZ = ls(ZZ, sZ, -1, qZ));
          if (uZ && qZ && uZ.from == qZ.from && uZ.to == qZ.to) return hZ(oZ(QZ.from, QZ.to, uZ));
          {
            let fZ = uZ ? oZ(QZ.from, null, uZ) : nZ(KZ, !1),
              aZ = qZ ? oZ(null, QZ.to, qZ) : nZ(vZ, !0),
              sZ = [];
            return (uZ || KZ).to < (qZ || vZ).from - (uZ && qZ ? 1 : 0) || KZ.widgetLineBreaks > 1 && fZ.bottom + ZZ.defaultLineHeight / 2 < aZ.top ? sZ.push(zZ(IZ, fZ.bottom, CZ, aZ.top)) : fZ.bottom < aZ.top && ZZ.elementAtHeight((fZ.bottom + aZ.top) / 2).type == XZ.Text && (fZ.bottom = aZ.top = (fZ.bottom + aZ.top) / 2), hZ(fZ).concat(sZ).concat(hZ(aZ))
          }

          function zZ(ZZ, QZ, aZ, sZ) {
            return new Rs(fZ, ZZ - rZ.left, QZ - rZ.top, Math.max(0, aZ - ZZ), sZ - QZ)
          }

          function hZ(ZZ) {
            let {
              top: fZ,
              bottom: QZ,
              horizontal: aZ
            } = ZZ, sZ = [];
            for (let GZ = 0; GZ < aZ.length; GZ += 2) sZ.push(zZ(aZ[GZ], fZ, aZ[GZ + 1], QZ));
            return sZ
          }

          function oZ(fZ, QZ, aZ) {
            let sZ = 1e9,
              pZ = -1e9,
              yZ = [];

            function rZ(fZ, QZ, rZ, NZ, gZ) {
              let KZ = ZZ.coordsAtPos(fZ, fZ == aZ.to ? -2 : 2),
                vZ = ZZ.coordsAtPos(rZ, rZ == aZ.from ? 2 : -2);
              KZ && vZ && (sZ = Math.min(KZ.top, vZ.top, sZ), pZ = Math.max(KZ.bottom, vZ.bottom, pZ), gZ == Nf.LTR ? yZ.push(GZ && QZ ? IZ : KZ.left, GZ && NZ ? CZ : vZ.right) : yZ.push(!GZ && NZ ? IZ : vZ.left, !GZ && QZ ? CZ : KZ.right))
            }
            let NZ = null !== fZ && void 0 !== fZ ? fZ : aZ.from,
              gZ = null !== QZ && void 0 !== QZ ? QZ : aZ.to;
            for (let GZ of ZZ.ofZ)
              if (GZ.to > NZ && GZ.from < gZ)
                for (let aZ = Math.max(GZ.from, NZ), sZ = Math.min(GZ.to, gZ);;) {
                  let GZ = ZZ.state.doc.lineAt(aZ);
                  for (let pZ of ZZ.bidiSpans(GZ)) {
                    let ZZ = pZ.from + GZ.from,
                      yZ = pZ.to + GZ.from;
                    if (ZZ >= sZ) break;
                    yZ > aZ && rZ(Math.max(ZZ, aZ), null == fZ && ZZ <= NZ, Math.min(yZ, sZ), null == QZ && yZ >= gZ, pZ.dir)
                  }
                  if (aZ = GZ.to + 1, aZ >= sZ) break
                }
            return 0 == yZ.length && rZ(NZ, null == fZ, gZ, null == QZ, ZZ.textDirection), {
              top: sZ,
              bottom: pZ,
              horizontal: yZ
            }
          }

          function nZ(ZZ, fZ) {
            let QZ = yZ.top + (fZ ? ZZ.top : ZZ.bottom);
            return {
              top: QZ,
              bottom: QZ,
              horizontal: []
            }
          }
        }(ZZ, fZ, QZ)
      }
    }

    function ms(ZZ) {
      let fZ = ZZ.scrollDOM.getBoundingClientRect();
      return {
        left: (ZZ.textDirection == Nf.LTR ? fZ.left : fZ.right - ZZ.scrollDOM.clientWidth * ZZ.scaleX) - ZZ.scrollDOM.scrollLeft * ZZ.scaleX,
        top: fZ.top - ZZ.scrollDOM.scrollTop * ZZ.scaleY
      }
    }

    function ls(ZZ, fZ, QZ, aZ) {
      let sZ = ZZ.coordsAtPos(fZ, 2 * QZ);
      if (!sZ) return aZ;
      let GZ = ZZ.dom.getBoundingClientRect(),
        pZ = (sZ.top + sZ.bottom) / 2,
        yZ = ZZ.posAtCoords({
          x: GZ.left + 1,
          y: pZ
        }),
        rZ = ZZ.posAtCoords({
          x: GZ.right - 1,
          y: pZ
        });
      return null == yZ || null == rZ ? aZ : {
        from: Math.max(aZ.from, Math.min(yZ, rZ)),
        to: Math.min(aZ.to, Math.max(yZ, rZ))
      }
    }
    class xs {
      constructor(ZZ, fZ) {
        this.view = ZZ, this.layer = fZ, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = ZZ.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), fZ.above && this.dom.classList.add("cm-layer-above"), fZ.class && this.dom.classList.add(fZ.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(ZZ.state), ZZ.requestMeasure(this.measureReq), fZ.mount && fZ.mount(this.dom, ZZ)
      }
      update(ZZ) {
        ZZ.startState.facet(ws) != ZZ.state.facet(ws) && this.setOrder(ZZ.state), (this.layer.update(ZZ, this.dom) || ZZ.geometryChanged) && (this.scale(), ZZ.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(ZZ) {
        !1 !== this.layer.updateOnDocViewUpdate && ZZ.requestMeasure(this.measureReq)
      }
      setOrder(ZZ) {
        let fZ = 0,
          QZ = ZZ.facet(ws);
        for (; fZ < QZ.length && QZ[fZ] != this.layer;) fZ++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - fZ)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: ZZ,
          scaleY: fZ
        } = this.view;
        ZZ == this.scaleX && fZ == this.scaleY || (this.scaleX = ZZ, this.scaleY = fZ, this.dom.style.transform = `scale(${1/ZZ}, ${1/fZ})`)
      }
      draw(ZZ) {
        if (ZZ.length != this.drawn.length || ZZ.some(((ZZ, fZ) => {
            return QZ = ZZ, aZ = this.drawn[fZ], !(QZ.constructor == aZ.constructor && QZ.eq(aZ));
            var QZ, aZ
          }))) {
          let fZ = this.dom.firstChild,
            QZ = 0;
          for (let aZ of ZZ) aZ.update && fZ && aZ.constructor && this.drawn[QZ].constructor && aZ.update(fZ, this.drawn[QZ]) ? (fZ = fZ.nextSibling, QZ++) : this.dom.insertBefore(aZ.draw(), fZ);
          for (; fZ;) {
            let ZZ = fZ.nextSibling;
            fZ.remove(), fZ = ZZ
          }
          this.drawn = ZZ, bZ.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const ws = aZ.q.define();

    function Bs(ZZ) {
      return [jf.define((fZ => new xs(fZ, ZZ))), ws.of(ZZ)]
    }
    const ZG = aZ.q.define({
      combine: ZZ => (0, aZ.O)(ZZ, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (ZZ, fZ) => Math.min(ZZ, fZ),
        drawRangeCursor: (ZZ, fZ) => ZZ || fZ
      })
    });

    function fG() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ZG.of(ZZ), aG, GG, pG, Yf.of(!0)]
    }

    function QG(ZZ) {
      return ZZ.startState.facet(ZG) != ZZ.state.facet(ZG)
    }
    const aG = Bs({
      above: !0,
      markers(ZZ) {
        let {
          state: fZ
        } = ZZ, QZ = fZ.facet(ZG), sZ = [];
        for (let GZ of fZ.selection.PC) {
          let pZ = GZ == fZ.selection.main;
          if (GZ.empty || QZ.drawRangeCursor && !(pZ && bZ.ios && QZ.iosSelectionHandles)) {
            let fZ = pZ ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              QZ = GZ.empty ? GZ : aZ.k.cursor(GZ.head, GZ.assoc);
            for (let aZ of Rs.forRange(ZZ, fZ, QZ)) sZ.push(aZ)
          }
        }
        return sZ
      },
      update(ZZ, fZ) {
        ZZ.transactions.some((ZZ => ZZ.selection)) && (fZ.style.animationName = "cm-blink" == fZ.style.animationName ? "cm-blink2" : "cm-blink");
        let QZ = QG(ZZ);
        return QZ && sG(ZZ.state, fZ), ZZ.docChanged || ZZ.selectionSet || QZ
      },
      mount(ZZ, fZ) {
        sG(fZ.state, ZZ)
      },
      class: "cm-cursorLayer"
    });

    function sG(ZZ, fZ) {
      fZ.style.animationDuration = ZZ.facet(ZG).cursorBlinkRate + "ms"
    }
    const GG = Bs({
        above: !1,
        markers(ZZ) {
          let fZ = [],
            {
              main: QZ,
              PC: sZ
            } = ZZ.state.selection;
          for (let aZ of sZ)
            if (!aZ.empty)
              for (let QZ of Rs.forRange(ZZ, "cm-selectionBackground", aZ)) fZ.push(QZ);
          if (bZ.ios && !QZ.empty && ZZ.state.facet(ZG).iosSelectionHandles) {
            for (let sZ of Rs.forRange(ZZ, "cm-selectionHandle cm-selectionHandle-start", aZ.k.cursor(QZ.from, 1))) fZ.push(sZ);
            for (let sZ of Rs.forRange(ZZ, "cm-selectionHandle cm-selectionHandle-end", aZ.k.cursor(QZ.to, 1))) fZ.push(sZ)
          }
          return fZ
        },
        update: (ZZ, fZ) => ZZ.docChanged || ZZ.selectionSet || ZZ.viewportChanged || QG(ZZ),
        class: "cm-selectionLayer"
      }),
      pG = aZ.w.highest(es.theme({
        ".cm-line": {
          "& ::selection, &::selection": {
            backgroundColor: "transparent !important"
          },
          caretColor: "transparent !important"
        },
        ".cm-content": {
          caretColor: "transparent !important",
          "& :focus": {
            caretColor: "initial !important",
            "&::selection, & ::selection": {
              backgroundColor: "Highlight !important"
            }
          }
        }
      })),
      yG = aZ.E.define({
        map: (ZZ, fZ) => null == ZZ ? null : fZ.mapPos(ZZ)
      }),
      rG = aZ.G.define({
        create: () => null,
        update: (ZZ, fZ) => (null != ZZ && (ZZ = fZ.changes.mapPos(ZZ)), fZ.effects.reduce(((ZZ, fZ) => fZ.is(yG) ? fZ.value : ZZ), ZZ))
      }),
      NG = jf.fromClass(class {
        constructor(ZZ) {
          this.view = ZZ, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(ZZ) {
          var fZ;
          let QZ = ZZ.state.field(rG);
          null == QZ ? null != this.cursor && (null === (fZ = this.cursor) || void 0 === fZ || fZ.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (ZZ.startState.field(rG) != QZ || ZZ.docChanged || ZZ.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: ZZ
          } = this, fZ = ZZ.state.field(rG), QZ = null != fZ && ZZ.coordsAtPos(fZ);
          if (!QZ) return null;
          let aZ = ZZ.scrollDOM.getBoundingClientRect();
          return {
            left: QZ.left - aZ.left + ZZ.scrollDOM.scrollLeft * ZZ.scaleX,
            top: QZ.top - aZ.top + ZZ.scrollDOM.scrollTop * ZZ.scaleY,
            height: QZ.bottom - QZ.top
          }
        }
        drawCursor(ZZ) {
          if (this.cursor) {
            let {
              scaleX: fZ,
              scaleY: QZ
            } = this.view;
            ZZ ? (this.cursor.style.left = ZZ.left / fZ + "px", this.cursor.style.top = ZZ.top / QZ + "px", this.cursor.style.height = ZZ.height / QZ + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(ZZ) {
          this.view.state.field(rG) != ZZ && this.view.dispatch({
            effects: yG.of(ZZ)
          })
        }
      }, {
        eventObservers: {
          dragover(ZZ) {
            this.setDropPos(this.view.posAtCoords({
              x: ZZ.clientX,
              y: ZZ.clientY
            }))
          },
          dragleave(ZZ) {
            ZZ.target != this.view.contentDOM && this.view.contentDOM.contains(ZZ.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function gG() {
      return [rG, NG]
    }

    function IG(ZZ, fZ, QZ, aZ, sZ) {
      fZ.lastIndex = 0;
      for (let GZ, pZ = ZZ.iterRange(QZ, aZ), yZ = QZ; !pZ.next().done; yZ += pZ.value.length)
        if (!pZ.lineBreak)
          for (; GZ = fZ.exec(pZ.value);) sZ(yZ + GZ.index, GZ)
    }
    class CG {
      constructor(ZZ) {
        const {
          regexp: fZ,
          decoration: QZ,
          decorate: aZ,
          boundary: sZ,
          maxLength: GZ = 1e3
        } = ZZ;
        if (!fZ.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = fZ, aZ) this.addMatch = (ZZ, fZ, QZ, sZ) => aZ(sZ, QZ, QZ + ZZ[0].length, ZZ, fZ);
        else if ("function" == typeof QZ) this.addMatch = (ZZ, fZ, aZ, sZ) => {
          let GZ = QZ(ZZ, fZ, aZ);
          GZ && sZ(aZ, aZ + ZZ[0].length, GZ)
        };
        else {
          if (!QZ) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (ZZ, fZ, aZ, sZ) => sZ(aZ, aZ + ZZ[0].length, QZ)
        }
        this.boundary = sZ, this.maxLength = GZ
      }
      createDeco(ZZ) {
        let fZ = new aZ.A,
          QZ = fZ.add.bind(fZ);
        for (let {
            from: aZ,
            to: sZ
          }
          of
          function(ZZ, fZ) {
            let QZ = ZZ.ofZ;
            if (1 == QZ.length && QZ[0].from == ZZ.viewport.from && QZ[0].to == ZZ.viewport.to) return QZ;
            let aZ = [];
            for (let {
                from: sZ,
                to: GZ
              }
              of QZ) sZ = Math.max(ZZ.state.doc.lineAt(sZ).from, sZ - fZ), GZ = Math.min(ZZ.state.doc.lineAt(GZ).to, GZ + fZ), aZ.length && aZ[aZ.length - 1].to >= sZ ? aZ[aZ.length - 1].to = GZ : aZ.push({
              from: sZ,
              to: GZ
            });
            return aZ
          }(ZZ, this.maxLength)) IG(ZZ.state.doc, this.regexp, aZ, sZ, ((fZ, aZ) => this.addMatch(aZ, ZZ, fZ, QZ)));
        return fZ.finish()
      }
      updateDeco(ZZ, fZ) {
        let QZ = 1e9,
          aZ = -1;
        return ZZ.docChanged && ZZ.changes.iterChanges(((fZ, sZ, GZ, pZ) => {
          pZ >= ZZ.view.viewport.from && GZ <= ZZ.view.viewport.to && (QZ = Math.min(GZ, QZ), aZ = Math.max(pZ, aZ))
        })), ZZ.viewportMoved || aZ - QZ > 1e3 ? this.createDeco(ZZ.view) : aZ > -1 ? this.updateRange(ZZ.view, fZ.map(ZZ.changes), QZ, aZ) : fZ
      }
      updateRange(ZZ, fZ, QZ, aZ) {
        for (let sZ of ZZ.ofZ) {
          let GZ = Math.max(sZ.from, QZ),
            pZ = Math.min(sZ.to, aZ);
          if (pZ >= GZ) {
            let QZ = ZZ.state.doc.lineAt(GZ),
              aZ = QZ.to < pZ ? ZZ.state.doc.lineAt(pZ) : QZ,
              yZ = Math.max(sZ.from, QZ.from),
              rZ = Math.min(sZ.to, aZ.to);
            if (this.boundary) {
              for (; GZ > QZ.from; GZ--)
                if (this.boundary.test(QZ.text[GZ - 1 - QZ.from])) {
                  yZ = GZ;
                  break
                } for (; pZ < aZ.to; pZ++)
                if (this.boundary.test(aZ.text[pZ - aZ.from])) {
                  rZ = pZ;
                  break
                }
            }
            let NZ, gZ = [],
              IZ = (ZZ, fZ, QZ) => gZ.push(QZ.range(ZZ, fZ));
            if (QZ == aZ)
              for (this.regexp.lastIndex = yZ - QZ.from;
                (NZ = this.regexp.exec(QZ.text)) && NZ.index < rZ - QZ.from;) this.addMatch(NZ, ZZ, NZ.index + QZ.from, IZ);
            else IG(ZZ.state.doc, this.regexp, yZ, rZ, ((fZ, QZ) => this.addMatch(QZ, ZZ, fZ, IZ)));
            fZ = fZ.update({
              filterFrom: yZ,
              filterTo: rZ,
              filter: (ZZ, fZ) => ZZ < yZ || fZ > rZ,
              add: gZ
            })
          }
        }
        return fZ
      }
    }
    const KG = null != /x/.unicode ? "gu" : "g",
      vG = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", KG),
      uG = {
        0: "null",
        7: "bell",
        8: "backspace",
        10: "newline",
        11: "vertical tab",
        13: "carriage return",
        27: "escape",
        8203: "zero width space",
        8204: "zero width non-joiner",
        8205: "zero width joiner",
        8206: "left-to-right mark",
        8207: "right-to-left mark",
        8232: "line separator",
        8237: "left-to-right override",
        8238: "right-to-left override",
        8294: "left-to-right isolate",
        8295: "right-to-left isolate",
        8297: "pop directional isolate",
        8233: "paragraph separator",
        65279: "zero width no-break space",
        65532: "object replacement"
      };
    let qG = null;
    const zG = aZ.q.define({
      combine(ZZ) {
        let fZ = (0, aZ.O)(ZZ, {
          render: null,
          specialChars: vG,
          addSpecialChars: null
        });
        return (fZ.replaceTabs = ! function() {
          var ZZ;
          if (null == qG && "undefined" != typeof document && document.body) {
            let fZ = document.body.style;
            qG = null != (null !== (ZZ = fZ.tabSize) && void 0 !== ZZ ? ZZ : fZ.MozTabSize)
          }
          return qG || !1
        }()) && (fZ.specialChars = new RegExp("\t|" + fZ.specialChars.source, KG)), fZ.addSpecialChars && (fZ.specialChars = new RegExp(fZ.specialChars.source + "|" + fZ.addSpecialChars.source, KG)), fZ
      }
    });

    function hG() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [zG.of(ZZ), oG || (oG = jf.fromClass(class {
        constructor(ZZ) {
          this.view = ZZ, this.ma = dZ.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(ZZ.state.facet(zG)), this.ma = this.decorator.createDeco(ZZ)
        }
        makeDecorator(ZZ) {
          return new CG({
            regexp: ZZ.specialChars,
            decoration: (fZ, QZ, sZ) => {
              let {
                doc: GZ
              } = QZ.state, pZ = (0, aZ.L)(fZ[0], 0);
              if (9 == pZ) {
                let ZZ = GZ.lineAt(sZ),
                  fZ = QZ.state.tabSize,
                  pZ = (0, aZ.S)(ZZ.text, fZ, sZ - ZZ.from);
                return dZ.replace({
                  widget: new JG((fZ - pZ % fZ) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[pZ] || (this.decorationCache[pZ] = dZ.replace({
                widget: new nG(ZZ, pZ)
              }))
            },
            boundary: ZZ.replaceTabs ? void 0 : /[^]/
          })
        }
        update(ZZ) {
          let fZ = ZZ.state.facet(zG);
          ZZ.startState.facet(zG) != fZ ? (this.decorator = this.makeDecorator(fZ), this.ma = this.decorator.createDeco(ZZ.view)) : this.ma = this.decorator.updateDeco(ZZ, this.ma)
        }
      }, {
        ma: ZZ => ZZ.ma
      }))]
    }
    let oG = null;
    class nG extends MZ {
      constructor(ZZ, fZ) {
        super(), this.options = ZZ, this.code = fZ
      }
      eq(ZZ) {
        return ZZ.code == this.code
      }
      toDOM(ZZ) {
        let fZ = function(ZZ) {
            return ZZ >= 32 ? "\u2022" : 10 == ZZ ? "\u2424" : String.fromCharCode(9216 + ZZ)
          }(this.code),
          QZ = ZZ.state.phrase("Control character") + " " + (uG[this.code] || "0x" + this.code.toString(16)),
          aZ = this.options.render && this.options.render(this.code, QZ, fZ);
        if (aZ) return aZ;
        let sZ = document.createElement("span");
        return sZ.textContent = fZ, sZ.title = QZ, sZ.setAttribute("aria-label", QZ), sZ.className = "cm-specialChar", sZ
      }
      ignoreEvent() {
        return !1
      }
    }
    class JG extends MZ {
      constructor(ZZ) {
        super(), this.width = ZZ
      }
      eq(ZZ) {
        return ZZ.width == this.width
      }
      toDOM() {
        let ZZ = document.createElement("span");
        return ZZ.textContent = "\t", ZZ.className = "cm-tab", ZZ.style.width = this.width + "px", ZZ
      }
      ignoreEvent() {
        return !1
      }
    }

    function cG() {
      return AG
    }
    const bG = dZ.line({
        class: "cm-activeLine"
      }),
      AG = jf.fromClass(class {
        constructor(ZZ) {
          this.ma = this.getDeco(ZZ)
        }
        update(ZZ) {
          (ZZ.docChanged || ZZ.selectionSet) && (this.ma = this.getDeco(ZZ.view))
        }
        getDeco(ZZ) {
          let fZ = -1,
            QZ = [];
          for (let aZ of ZZ.state.selection.PC) {
            let sZ = ZZ.lineBlockAt(aZ.head);
            sZ.from > fZ && (QZ.push(bG.range(sZ.from)), fZ = sZ.from)
          }
          return dZ.set(QZ)
        }
      }, {
        ma: ZZ => ZZ.ma
      });
    class WG extends MZ {
      constructor(ZZ) {
        super(), this.content = ZZ
      }
      toDOM(ZZ) {
        let fZ = document.createElement("span");
        return fZ.className = "cm-placeholder", fZ.style.pointerEvents = "none", fZ.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(ZZ) : this.content.cloneNode(!0)), fZ.setAttribute("aria-hidden", "true"), fZ
      }
      coordsAt(ZZ) {
        let fZ = ZZ.firstChild ? YZ(ZZ.firstChild) : [];
        if (!fZ.length) return null;
        let QZ = window.getComputedStyle(ZZ.parentNode),
          aZ = lZ(fZ[0], "rtl" != QZ.direction),
          sZ = parseInt(QZ.lineHeight);
        return aZ.bottom - aZ.top > 1.5 * sZ ? {
          left: aZ.left,
          right: aZ.right,
          top: aZ.top,
          bottom: aZ.top + sZ
        } : aZ
      }
      ignoreEvent() {
        return !1
      }
    }

    function SG(ZZ) {
      let fZ = jf.fromClass(class {
        constructor(fZ) {
          this.view = fZ, this.placeholder = ZZ ? dZ.set([dZ.widget({
            widget: new WG(ZZ),
            side: 1
          }).range(0)]) : dZ.none
        }
        get ma() {
          return this.view.state.doc.length ? dZ.none : this.placeholder
        }
      }, {
        ma: ZZ => ZZ.ma
      });
      return "string" == typeof ZZ ? [fZ, es.contentAttributes.of({
        "aria-placeholder": ZZ
      })] : fZ
    }
    const LG = 2e3;

    function eG(ZZ, fZ) {
      let QZ = ZZ.posAtCoords({
          x: fZ.clientX,
          y: fZ.clientY
        }, !1),
        sZ = ZZ.state.doc.lineAt(QZ),
        GZ = QZ - sZ.from,
        pZ = GZ > LG ? -1 : GZ == sZ.length ? function(ZZ, fZ) {
          let QZ = ZZ.coordsAtPos(ZZ.viewport.from);
          return QZ ? Math.round(Math.abs((QZ.left - fZ) / ZZ.defaultCharacterWidth)) : -1
        }(ZZ, fZ.clientX) : (0, aZ.S)(sZ.text, ZZ.state.tabSize, QZ - sZ.from);
      return {
        line: sZ.number,
        col: pZ,
        off: GZ
      }
    }

    function MG(ZZ, fZ) {
      let QZ = eG(ZZ, fZ),
        sZ = ZZ.state.selection;
      return QZ ? {
        update(ZZ) {
          if (ZZ.docChanged) {
            let fZ = ZZ.changes.mapPos(ZZ.startState.doc.line(QZ.line).from),
              aZ = ZZ.state.doc.lineAt(fZ);
            QZ = {
              line: aZ.number,
              col: QZ.col,
              off: Math.min(QZ.off, aZ.length)
            }, sZ = sZ.map(ZZ.changes)
          }
        },
        get(fZ, GZ, pZ) {
          let yZ = eG(ZZ, fZ);
          if (!yZ) return sZ;
          let rZ = function(ZZ, fZ, QZ) {
            let sZ = Math.min(fZ.line, QZ.line),
              GZ = Math.max(fZ.line, QZ.line),
              pZ = [];
            if (fZ.off > LG || QZ.off > LG || fZ.col < 0 || QZ.col < 0) {
              let yZ = Math.min(fZ.off, QZ.off),
                rZ = Math.max(fZ.off, QZ.off);
              for (let fZ = sZ; fZ <= GZ; fZ++) {
                let QZ = ZZ.doc.line(fZ);
                QZ.length <= rZ && pZ.push(aZ.k.range(QZ.from + yZ, QZ.to + rZ))
              }
            } else {
              let yZ = Math.min(fZ.col, QZ.col),
                rZ = Math.max(fZ.col, QZ.col);
              for (let fZ = sZ; fZ <= GZ; fZ++) {
                let QZ = ZZ.doc.line(fZ),
                  sZ = (0, aZ.X)(QZ.text, yZ, ZZ.tabSize, !0);
                if (sZ < 0) pZ.push(aZ.k.cursor(QZ.to));
                else {
                  let fZ = (0, aZ.X)(QZ.text, rZ, ZZ.tabSize);
                  pZ.push(aZ.k.range(QZ.from + sZ, QZ.from + fZ))
                }
              }
            }
            return pZ
          }(ZZ.state, QZ, yZ);
          return rZ.length ? pZ ? aZ.k.create(rZ.concat(sZ.PC)) : aZ.k.create(rZ) : sZ
        }
      } : null
    }

    function XG(ZZ) {
      let fZ = (null === ZZ || void 0 === ZZ ? void 0 : ZZ.eventFilter) || (ZZ => ZZ.altKey && 0 == ZZ.button);
      return es.mouseSelectionStyle.of(((ZZ, QZ) => fZ(QZ) ? MG(ZZ, QZ) : null))
    }
    const dG = {
        Alt: [18, ZZ => !!ZZ.altKey],
        Control: [17, ZZ => !!ZZ.ctrlKey],
        Shift: [16, ZZ => !!ZZ.shiftKey],
        Meta: [91, ZZ => !!ZZ.metaKey]
      },
      EG = {
        style: "cursor: crosshair"
      };

    function tG() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [fZ, QZ] = dG[ZZ.key || "Alt"],
        aZ = jf.fromClass(class {
          constructor(ZZ) {
            this.view = ZZ, this.isDown = !1
          }
          set(ZZ) {
            this.isDown != ZZ && (this.isDown = ZZ, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(ZZ) {
              this.set(ZZ.keyCode == fZ || QZ(ZZ))
            },
            keyup(ZZ) {
              ZZ.keyCode != fZ && QZ(ZZ) || this.set(!1)
            },
            mousemove(ZZ) {
              this.set(QZ(ZZ))
            }
          }
        });
      return [aZ, es.contentAttributes.of((ZZ => {
        var fZ;
        return (null === (fZ = ZZ.plugin(aZ)) || void 0 === fZ ? void 0 : fZ.isDown) ? EG : null
      }))]
    }
    const iG = "-10000px";
    class HG {
      constructor(ZZ, fZ, QZ, aZ) {
        this.facet = fZ, this.createTooltipView = QZ, this.removeTooltipView = aZ, this.input = ZZ.state.facet(fZ), this.tooltips = this.input.filter((ZZ => ZZ));
        let sZ = null;
        this.tooltipViews = this.tooltips.map((ZZ => sZ = QZ(ZZ, sZ)))
      }
      update(ZZ, fZ) {
        var QZ;
        let aZ = ZZ.state.facet(this.facet),
          sZ = aZ.filter((ZZ => ZZ));
        if (aZ === this.input) {
          for (let fZ of this.tooltipViews) fZ.update && fZ.update(ZZ);
          return !1
        }
        let GZ = [],
          pZ = fZ ? [] : null;
        for (let yZ = 0; yZ < sZ.length; yZ++) {
          let QZ = sZ[yZ],
            aZ = -1;
          if (QZ) {
            for (let ZZ = 0; ZZ < this.tooltips.length; ZZ++) {
              let fZ = this.tooltips[ZZ];
              fZ && fZ.create == QZ.create && (aZ = ZZ)
            }
            if (aZ < 0) GZ[yZ] = this.createTooltipView(QZ, yZ ? GZ[yZ - 1] : null), pZ && (pZ[yZ] = !!QZ.above);
            else {
              let QZ = GZ[yZ] = this.tooltipViews[aZ];
              pZ && (pZ[yZ] = fZ[aZ]), QZ.update && QZ.update(ZZ)
            }
          }
        }
        for (let yZ of this.tooltipViews) GZ.indexOf(yZ) < 0 && (this.removeTooltipView(yZ), null === (QZ = yZ.destroy) || void 0 === QZ || QZ.call(yZ));
        return fZ && (pZ.forEach(((ZZ, QZ) => fZ[QZ] = ZZ)), fZ.length = pZ.length), this.input = aZ, this.tooltips = sZ, this.tooltipViews = GZ, !0
      }
    }

    function PG(ZZ) {
      let fZ = ZZ.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: fZ.clientHeight,
        right: fZ.clientWidth
      }
    }
    const UG = aZ.q.define({
        combine: ZZ => {
          var fZ, QZ, aZ;
          return {
            position: bZ.ios ? "absolute" : (null === (fZ = ZZ.find((ZZ => ZZ.position))) || void 0 === fZ ? void 0 : fZ.position) || "fixed",
            parent: (null === (QZ = ZZ.find((ZZ => ZZ.parent))) || void 0 === QZ ? void 0 : QZ.parent) || null,
            tooltipSpace: (null === (aZ = ZZ.find((ZZ => ZZ.tooltipSpace))) || void 0 === aZ ? void 0 : aZ.tooltipSpace) || PG
          }
        }
      }),
      kG = new WeakMap,
      VG = jf.fromClass(class {
        constructor(ZZ) {
          this.view = ZZ, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let fZ = ZZ.state.facet(UG);
          this.position = fZ.position, this.parent = fZ.parent, this.classes = ZZ.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new HG(ZZ, FG, ((ZZ, fZ) => this.createTooltip(ZZ, fZ)), (ZZ => {
            this.resizeObserver && this.resizeObserver.unobserve(ZZ.dom), ZZ.dom.remove()
          })), this.above = this.manager.tooltips.map((ZZ => !!ZZ.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((ZZ => {
            Date.now() > this.lastTransaction - 50 && ZZ.length > 0 && ZZ[ZZ.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), ZZ.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let ZZ of this.manager.tooltipViews) this.intersectionObserver.observe(ZZ.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(ZZ) {
          ZZ.transactions.length && (this.lastTransaction = Date.now());
          let fZ = this.manager.update(ZZ, this.above);
          fZ && this.observeIntersection();
          let QZ = fZ || ZZ.geometryChanged,
            aZ = ZZ.state.facet(UG);
          if (aZ.position != this.position && !this.madeAbsolute) {
            this.position = aZ.position;
            for (let ZZ of this.manager.tooltipViews) ZZ.dom.style.position = this.position;
            QZ = !0
          }
          if (aZ.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = aZ.parent, this.createContainer();
            for (let ZZ of this.manager.tooltipViews) this.container.appendChild(ZZ.dom);
            QZ = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          QZ && this.maybeMeasure()
        }
        createTooltip(ZZ, fZ) {
          let QZ = ZZ.create(this.view),
            aZ = fZ ? fZ.dom : null;
          if (QZ.dom.classList.add("cm-tooltip"), ZZ.arrow && !QZ.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let ZZ = document.createElement("div");
            ZZ.className = "cm-tooltip-arrow", QZ.dom.appendChild(ZZ)
          }
          return QZ.dom.style.position = this.position, QZ.dom.style.top = iG, QZ.dom.style.left = "0px", this.container.insertBefore(QZ.dom, aZ), QZ.mount && QZ.mount(this.view), this.resizeObserver && this.resizeObserver.observe(QZ.dom), QZ
        }
        destroy() {
          var ZZ, fZ, QZ;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let aZ of this.manager.tooltipViews) aZ.dom.remove(), null === (ZZ = aZ.destroy) || void 0 === ZZ || ZZ.call(aZ);
          this.parent && this.container.remove(), null === (fZ = this.resizeObserver) || void 0 === fZ || fZ.disconnect(), null === (QZ = this.intersectionObserver) || void 0 === QZ || QZ.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let ZZ = 1,
            fZ = 1,
            QZ = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: ZZ
            } = this.manager.tooltipViews[0];
            if (bZ.safari) {
              let fZ = ZZ.getBoundingClientRect();
              QZ = Math.abs(fZ.top + 1e4) > 1 || Math.abs(fZ.left) > 1
            } else QZ = !!ZZ.offsetParent && ZZ.offsetParent != this.container.ownerDocument.body
          }
          if (QZ || "absolute" == this.position)
            if (this.parent) {
              let QZ = this.parent.getBoundingClientRect();
              QZ.width && QZ.height && (ZZ = QZ.width / this.parent.offsetWidth, fZ = QZ.height / this.parent.offsetHeight)
            } else({
              scaleX: ZZ,
              scaleY: fZ
            } = this.view.viewState);
          let aZ = this.view.scrollDOM.getBoundingClientRect(),
            sZ = NQ(this.view);
          return {
            visible: {
              left: aZ.left + sZ.left,
              top: aZ.top + sZ.top,
              right: aZ.right - sZ.right,
              bottom: aZ.bottom - sZ.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((ZZ, fZ) => {
              let QZ = this.manager.tooltipViews[fZ];
              return QZ.getCoords ? QZ.getCoords(ZZ.pos) : this.view.coordsAtPos(ZZ.pos)
            })),
            size: this.manager.tooltipViews.map((ZZ => {
              let {
                dom: fZ
              } = ZZ;
              return fZ.getBoundingClientRect()
            })),
            space: this.view.state.facet(UG).tooltipSpace(this.view),
            scaleX: ZZ,
            scaleY: fZ,
            makeAbsolute: QZ
          }
        }
        writeMeasure(ZZ) {
          var fZ;
          if (ZZ.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let ZZ of this.manager.tooltipViews) ZZ.dom.style.position = "absolute"
          }
          let {
            visible: QZ,
            space: aZ,
            scaleX: sZ,
            scaleY: GZ
          } = ZZ, pZ = [];
          for (let yZ = 0; yZ < this.manager.tooltips.length; yZ++) {
            let rZ = this.manager.tooltips[yZ],
              NZ = this.manager.tooltipViews[yZ],
              {
                dom: gZ
              } = NZ,
              IZ = ZZ.pos[yZ],
              CZ = ZZ.size[yZ];
            if (!IZ || !1 !== rZ.clip && (IZ.bottom <= Math.max(QZ.top, aZ.top) || IZ.top >= Math.min(QZ.bottom, aZ.bottom) || IZ.right < Math.max(QZ.left, aZ.left) - .1 || IZ.left > Math.min(QZ.right, aZ.right) + .1)) {
              gZ.style.top = iG;
              continue
            }
            let KZ = rZ.arrow ? NZ.dom.querySelector(".cm-tooltip-arrow") : null,
              vZ = KZ ? 7 : 0,
              uZ = CZ.right - CZ.left,
              qZ = null !== (fZ = kG.get(NZ)) && void 0 !== fZ ? fZ : CZ.bottom - CZ.top,
              zZ = NZ.offset || OG,
              hZ = this.view.textDirection == Nf.LTR,
              oZ = CZ.width > aZ.right - aZ.left ? hZ ? aZ.left : aZ.right - CZ.width : hZ ? Math.max(aZ.left, Math.min(IZ.left - (KZ ? 14 : 0) + zZ.x, aZ.right - uZ)) : Math.min(Math.max(aZ.left, IZ.left - uZ + (KZ ? 14 : 0) - zZ.x), aZ.right - uZ),
              nZ = this.above[yZ];
            !rZ.strictSide && (nZ ? IZ.top - qZ - vZ - zZ.y < aZ.top : IZ.bottom + qZ + vZ + zZ.y > aZ.bottom) && nZ == aZ.bottom - IZ.bottom > IZ.top - aZ.top && (nZ = this.above[yZ] = !nZ);
            let JZ = (nZ ? IZ.top - aZ.top : aZ.bottom - IZ.bottom) - vZ;
            if (JZ < qZ && !1 !== NZ.resize) {
              if (JZ < this.view.defaultLineHeight) {
                gZ.style.top = iG;
                continue
              }
              kG.set(NZ, qZ), gZ.style.height = (qZ = JZ) / GZ + "px"
            } else gZ.style.height && (gZ.style.height = "");
            let cZ = nZ ? IZ.top - qZ - vZ - zZ.y : IZ.bottom + vZ + zZ.y,
              bZ = oZ + uZ;
            if (!0 !== NZ.overlap)
              for (let ZZ of pZ) ZZ.left < bZ && ZZ.right > oZ && ZZ.top < cZ + qZ && ZZ.bottom > cZ && (cZ = nZ ? ZZ.top - qZ - 2 - vZ : ZZ.bottom + vZ + 2);
            if ("absolute" == this.position ? (gZ.style.top = (cZ - ZZ.parent.top) / GZ + "px", DG(gZ, (oZ - ZZ.parent.left) / sZ)) : (gZ.style.top = cZ / GZ + "px", DG(gZ, oZ / sZ)), KZ) {
              let ZZ = IZ.left + (hZ ? zZ.x : -zZ.x) - (oZ + 14 - 7);
              KZ.style.left = ZZ / sZ + "px"
            }!0 !== NZ.overlap && pZ.push({
              left: oZ,
              top: cZ,
              right: bZ,
              bottom: cZ + qZ
            }), gZ.classList.toggle("cm-tooltip-above", nZ), gZ.classList.toggle("cm-tooltip-below", !nZ), NZ.positioned && NZ.positioned(ZZ.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let ZZ of this.manager.tooltipViews) ZZ.dom.style.top = iG
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function DG(ZZ, fZ) {
      let QZ = parseInt(ZZ.style.left, 10);
      (isNaN(QZ) || Math.abs(fZ - QZ) > 1) && (ZZ.style.left = fZ + "px")
    }
    const YG = es.baseTheme({
        ".cm-tooltip": {
          zIndex: 500,
          boxSizing: "border-box"
        },
        "&light .cm-tooltip": {
          border: "1px solid #bbb",
          backgroundColor: "#f5f5f5"
        },
        "&light .cm-tooltip-section:not(:first-child)": {
          borderTop: "1px solid #bbb"
        },
        "&dark .cm-tooltip": {
          backgroundColor: "#333338",
          color: "white"
        },
        ".cm-tooltip-arrow": {
          height: "7px",
          width: "14px",
          position: "absolute",
          zIndex: -1,
          overflow: "hidden",
          "&:before, &:after": {
            content: "''",
            position: "absolute",
            width: 0,
            height: 0,
            borderLeft: "7px solid transparent",
            borderRight: "7px solid transparent"
          },
          ".cm-tooltip-above &": {
            bottom: "-7px",
            "&:before": {
              borderTop: "7px solid #bbb"
            },
            "&:after": {
              borderTop: "7px solid #f5f5f5",
              bottom: "1px"
            }
          },
          ".cm-tooltip-below &": {
            top: "-7px",
            "&:before": {
              borderBottom: "7px solid #bbb"
            },
            "&:after": {
              borderBottom: "7px solid #f5f5f5",
              top: "1px"
            }
          }
        },
        "&dark .cm-tooltip .cm-tooltip-arrow": {
          "&:before": {
            borderTopColor: "#333338",
            borderBottomColor: "#333338"
          },
          "&:after": {
            borderTopColor: "transparent",
            borderBottomColor: "transparent"
          }
        }
      }),
      OG = {
        x: 0,
        y: 0
      },
      FG = aZ.q.define({
        enables: [VG, YG]
      }),
      TG = aZ.q.define({
        combine: ZZ => ZZ.reduce(((ZZ, fZ) => ZZ.concat(fZ)), [])
      });
    class RG {
      static create(ZZ) {
        return new RG(ZZ)
      }
      constructor(ZZ) {
        this.view = ZZ, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new HG(ZZ, TG, ((ZZ, fZ) => this.createHostedView(ZZ, fZ)), (ZZ => ZZ.dom.remove()))
      }
      createHostedView(ZZ, fZ) {
        let QZ = ZZ.create(this.view);
        return QZ.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(QZ.dom, fZ ? fZ.dom.nextSibling : this.dom.firstChild), this.mounted && QZ.mount && QZ.mount(this.view), QZ
      }
      mount(ZZ) {
        for (let fZ of this.manager.tooltipViews) fZ.mount && fZ.mount(ZZ);
        this.mounted = !0
      }
      positioned(ZZ) {
        for (let fZ of this.manager.tooltipViews) fZ.positioned && fZ.positioned(ZZ)
      }
      update(ZZ) {
        this.manager.update(ZZ)
      }
      destroy() {
        var ZZ;
        for (let fZ of this.manager.tooltipViews) null === (ZZ = fZ.destroy) || void 0 === ZZ || ZZ.call(fZ)
      }
      passProp(ZZ) {
        let fZ;
        for (let QZ of this.manager.tooltipViews) {
          let aZ = QZ[ZZ];
          if (void 0 !== aZ)
            if (void 0 === fZ) fZ = aZ;
            else if (fZ !== aZ) return
        }
        return fZ
      }
      get offset() {
        return this.passProp("offset")
      }
      get getCoords() {
        return this.passProp("getCoords")
      }
      get overlap() {
        return this.passProp("overlap")
      }
      get resize() {
        return this.passProp("resize")
      }
    }
    const mG = FG.compute([TG], (ZZ => {
      let fZ = ZZ.facet(TG);
      return 0 === fZ.length ? null : {
        pos: Math.min(...fZ.map((ZZ => ZZ.pos))),
        end: Math.max(...fZ.map((ZZ => {
          var fZ;
          return null !== (fZ = ZZ.end) && void 0 !== fZ ? fZ : ZZ.pos
        }))),
        create: RG.create,
        above: fZ[0].above,
        arrow: fZ.some((ZZ => ZZ.arrow))
      }
    }));
    class lG {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.view = ZZ, this.source = fZ, this.field = QZ, this.setHover = aZ, this.hoverTime = sZ, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: ZZ.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), ZZ.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), ZZ.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let ZZ = Date.now() - this.lastMove.time;
        ZZ < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - ZZ) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: ZZ,
          lastMove: fZ
        } = this, QZ = ZZ.docView.tile.nearest(fZ.target);
        if (!QZ) return;
        let aZ, sZ = 1;
        if (QZ.isWidget()) aZ = QZ.posAtStart;
        else {
          if (aZ = ZZ.posAtCoords(fZ), null == aZ) return;
          let QZ = ZZ.coordsAtPos(aZ);
          if (!QZ || fZ.y < QZ.top || fZ.y > QZ.bottom || fZ.x < QZ.left - ZZ.defaultCharacterWidth || fZ.x > QZ.right + ZZ.defaultCharacterWidth) return;
          let GZ = ZZ.bidiSpans(ZZ.state.doc.lineAt(aZ)).find((ZZ => ZZ.from <= aZ && ZZ.to >= aZ)),
            pZ = GZ && GZ.dir == Nf.RTL ? -1 : 1;
          sZ = fZ.x < QZ.left ? -pZ : pZ
        }
        let GZ = this.source(ZZ, aZ, sZ);
        if (null === GZ || void 0 === GZ ? void 0 : GZ.then) {
          let fZ = this.pending = {
            pos: aZ
          };
          GZ.then((QZ => {
            this.pending == fZ && (this.pending = null, !QZ || Array.isArray(QZ) && !QZ.length || ZZ.dispatch({
              effects: this.setHover.of(Array.isArray(QZ) ? QZ : [QZ])
            }))
          }), (fZ => mf(ZZ.state, fZ, "hover tooltip")))
        } else !GZ || Array.isArray(GZ) && !GZ.length || ZZ.dispatch({
          effects: this.setHover.of(Array.isArray(GZ) ? GZ : [GZ])
        })
      }
      get tooltip() {
        let ZZ = this.view.plugin(VG),
          fZ = ZZ ? ZZ.manager.tooltips.findIndex((ZZ => ZZ.create == RG.create)) : -1;
        return fZ > -1 ? ZZ.manager.tooltipViews[fZ] : null
      }
      mousemove(ZZ) {
        var fZ, QZ;
        this.lastMove = {
          x: ZZ.clientX,
          y: ZZ.clientY,
          target: ZZ.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: aZ,
          tooltip: sZ
        } = this;
        if (aZ.length && sZ && ! function(ZZ, fZ) {
            let QZ, {
              left: aZ,
              right: sZ,
              top: GZ,
              bottom: pZ
            } = ZZ.getBoundingClientRect();
            if (QZ = ZZ.querySelector(".cm-tooltip-arrow")) {
              let ZZ = QZ.getBoundingClientRect();
              GZ = Math.min(ZZ.top, GZ), pZ = Math.max(ZZ.bottom, pZ)
            }
            return fZ.clientX >= aZ - xG && fZ.clientX <= sZ + xG && fZ.clientY >= GZ - xG && fZ.clientY <= pZ + xG
          }(sZ.dom, ZZ) || this.pending) {
          let {
            pos: sZ
          } = aZ[0] || this.pending, GZ = null !== (QZ = null === (fZ = aZ[0]) || void 0 === fZ ? void 0 : fZ.end) && void 0 !== QZ ? QZ : sZ;
          (sZ == GZ ? this.view.posAtCoords(this.lastMove) == sZ : function(ZZ, fZ, QZ, aZ, sZ) {
            let GZ = ZZ.scrollDOM.getBoundingClientRect(),
              pZ = ZZ.documentTop + ZZ.documentPadding.top + ZZ.contentHeight;
            if (GZ.left > aZ || GZ.right < aZ || GZ.top > sZ || Math.min(GZ.bottom, pZ) < sZ) return !1;
            let yZ = ZZ.posAtCoords({
              x: aZ,
              y: sZ
            }, !1);
            return yZ >= fZ && yZ <= QZ
          }(this.view, sZ, GZ, ZZ.clientX, ZZ.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(ZZ) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: fZ
        } = this;
        if (fZ.length) {
          let {
            tooltip: fZ
          } = this;
          fZ && fZ.dom.contains(ZZ.relatedTarget) ? this.watchTooltipLeave(fZ.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(ZZ) {
        let fZ = QZ => {
          ZZ.removeEventListener("mouseleave", fZ), this.active.length && !this.view.dom.contains(QZ.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        ZZ.addEventListener("mouseleave", fZ)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const xG = 4;

    function wG(ZZ) {
      let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        QZ = aZ.E.define(),
        sZ = aZ.G.define({
          create: () => [],
          update(ZZ, sZ) {
            if (ZZ.length && (fZ.hideOnChange && (sZ.docChanged || sZ.selection) ? ZZ = [] : fZ.hideOn && (ZZ = ZZ.filter((ZZ => !fZ.hideOn(sZ, ZZ)))), sZ.docChanged)) {
              let fZ = [];
              for (let QZ of ZZ) {
                let ZZ = sZ.changes.mapPos(QZ.pos, -1, aZ.u.TrackDel);
                if (null != ZZ) {
                  let aZ = Object.assign(Object.create(null), QZ);
                  aZ.pos = ZZ, null != aZ.end && (aZ.end = sZ.changes.mapPos(aZ.end)), fZ.push(aZ)
                }
              }
              ZZ = fZ
            }
            for (let fZ of sZ.effects) fZ.is(QZ) && (ZZ = fZ.value), fZ.is(BG) && (ZZ = []);
            return ZZ
          },
          provide: ZZ => TG.from(ZZ)
        });
      return {
        active: sZ,
        extension: [sZ, jf.define((aZ => new lG(aZ, ZZ, sZ, QZ, fZ.hoverTime || 300))), mG]
      }
    }

    function jG(ZZ, fZ) {
      let QZ = ZZ.plugin(VG);
      if (!QZ) return null;
      let aZ = QZ.manager.tooltips.indexOf(fZ);
      return aZ < 0 ? null : QZ.manager.tooltipViews[aZ]
    }
    const BG = aZ.E.define();
    const Zp = aZ.q.define({
      combine(ZZ) {
        let fZ, QZ;
        for (let aZ of ZZ) fZ = fZ || aZ.topContainer, QZ = QZ || aZ.bottomContainer;
        return {
          topContainer: fZ,
          bottomContainer: QZ
        }
      }
    });

    function fp(ZZ, fZ) {
      let QZ = ZZ.plugin(Qp),
        aZ = QZ ? QZ.specs.indexOf(fZ) : -1;
      return aZ > -1 ? QZ.panels[aZ] : null
    }
    const Qp = jf.fromClass(class {
      constructor(ZZ) {
        this.input = ZZ.state.facet(Gp), this.specs = this.input.filter((ZZ => ZZ)), this.panels = this.specs.map((fZ => fZ(ZZ)));
        let fZ = ZZ.state.facet(Zp);
        this.top = new ap(ZZ, !0, fZ.topContainer), this.bottom = new ap(ZZ, !1, fZ.bottomContainer), this.top.sync(this.panels.filter((ZZ => ZZ.top))), this.bottom.sync(this.panels.filter((ZZ => !ZZ.top)));
        for (let QZ of this.panels) QZ.dom.classList.add("cm-panel"), QZ.mount && QZ.mount()
      }
      update(ZZ) {
        let fZ = ZZ.state.facet(Zp);
        this.top.container != fZ.topContainer && (this.top.sync([]), this.top = new ap(ZZ.view, !0, fZ.topContainer)), this.bottom.container != fZ.bottomContainer && (this.bottom.sync([]), this.bottom = new ap(ZZ.view, !1, fZ.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let QZ = ZZ.state.facet(Gp);
        if (QZ != this.input) {
          let fZ = QZ.filter((ZZ => ZZ)),
            aZ = [],
            sZ = [],
            GZ = [],
            pZ = [];
          for (let QZ of fZ) {
            let fZ, yZ = this.specs.indexOf(QZ);
            yZ < 0 ? (fZ = QZ(ZZ.view), pZ.push(fZ)) : (fZ = this.panels[yZ], fZ.update && fZ.update(ZZ)), aZ.push(fZ), (fZ.top ? sZ : GZ).push(fZ)
          }
          this.specs = fZ, this.panels = aZ, this.top.sync(sZ), this.bottom.sync(GZ);
          for (let ZZ of pZ) ZZ.dom.classList.add("cm-panel"), ZZ.mount && ZZ.mount()
        } else
          for (let aZ of this.panels) aZ.update && aZ.update(ZZ)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: ZZ => es.scrollMargins.of((fZ => {
        let QZ = fZ.plugin(ZZ);
        return QZ && {
          top: QZ.top.scrollMargin(),
          bottom: QZ.bottom.scrollMargin()
        }
      }))
    });
    class ap {
      constructor(ZZ, fZ, QZ) {
        this.view = ZZ, this.top = fZ, this.container = QZ, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(ZZ) {
        for (let fZ of this.panels) fZ.destroy && ZZ.indexOf(fZ) < 0 && fZ.destroy();
        this.panels = ZZ, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let ZZ = this.container || this.view.dom;
          ZZ.insertBefore(this.dom, this.top ? ZZ.firstChild : null)
        }
        let ZZ = this.dom.firstChild;
        for (let fZ of this.panels)
          if (fZ.dom.parentNode == this.dom) {
            for (; ZZ != fZ.dom;) ZZ = sp(ZZ);
            ZZ = ZZ.nextSibling
          } else this.dom.insertBefore(fZ.dom, ZZ);
        for (; ZZ;) ZZ = sp(ZZ)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let ZZ of this.classes.split(" ")) ZZ && this.container.classList.remove(ZZ);
          for (let ZZ of (this.classes = this.view.themeClasses).split(" ")) ZZ && this.container.classList.add(ZZ)
        }
      }
    }

    function sp(ZZ) {
      let fZ = ZZ.nextSibling;
      return ZZ.remove(), fZ
    }
    const Gp = aZ.q.define({
      enables: Qp
    });

    function pp(ZZ, fZ) {
      let QZ, sZ = new Promise((ZZ => QZ = ZZ)),
        GZ = ZZ => function(ZZ, fZ, QZ) {
          let aZ = fZ.content ? fZ.content(ZZ, (() => pZ(null))) : null;
          if (!aZ) {
            if (aZ = (0, IZ.d)("form"), fZ.input) {
              let ZZ = (0, IZ.d)("input", fZ.input);
              /^(text|password|number|email|tel|url)$/.test(ZZ.type) && ZZ.classList.add("cm-textfield"), ZZ.name || (ZZ.name = "input"), aZ.appendChild((0, IZ.d)("label", (fZ.label || "") + ": ", ZZ))
            } else aZ.appendChild(document.createTextNode(fZ.label || ""));
            aZ.appendChild(document.createTextNode(" ")), aZ.appendChild((0, IZ.d)("button", {
              class: "cm-button",
              type: "submit"
            }, fZ.submitLabel || "OK"))
          }
          let sZ = "FORM" == aZ.nodeName ? [aZ] : aZ.querySelectorAll("form");
          for (let yZ = 0; yZ < sZ.length; yZ++) {
            let ZZ = sZ[yZ];
            ZZ.addEventListener("keydown", (fZ => {
              27 == fZ.keyCode ? (fZ.preventDefault(), pZ(null)) : 13 == fZ.keyCode && (fZ.preventDefault(), pZ(ZZ))
            })), ZZ.addEventListener("submit", (fZ => {
              fZ.preventDefault(), pZ(ZZ)
            }))
          }
          let GZ = (0, IZ.d)("div", aZ, (0, IZ.d)("button", {
            onclick: () => pZ(null),
            "aria-label": ZZ.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          fZ.class && (GZ.className = fZ.class);

          function pZ(fZ) {
            GZ.contains(GZ.ownerDocument.activeElement) && ZZ.focus(), QZ(fZ)
          }
          return GZ.classList.add("cm-dialog"), {
            dom: GZ,
            top: fZ.top,
            mount: () => {
              if (fZ.focus) {
                let ZZ;
                ZZ = "string" == typeof fZ.focus ? aZ.querySelector(fZ.focus) : aZ.querySelector("input") || aZ.querySelector("button"), ZZ && "select" in ZZ ? ZZ.select() : ZZ && "focus" in ZZ && ZZ.focus()
              }
            }
          }
        }(ZZ, fZ, QZ);
      ZZ.state.field(yp, !1) ? ZZ.dispatch({
        effects: rp.of(GZ)
      }) : ZZ.dispatch({
        effects: aZ.E.appendConfig.of(yp.init((() => [GZ])))
      });
      let pZ = Np.of(GZ);
      return {
        close: pZ,
        result: sZ.then((fZ => ((ZZ.win.queueMicrotask || (fZ => ZZ.win.setTimeout(fZ, 10)))((() => {
          ZZ.state.field(yp).indexOf(GZ) > -1 && ZZ.dispatch({
            effects: pZ
          })
        })), fZ)))
      }
    }
    const yp = aZ.G.define({
        create: () => [],
        update(ZZ, fZ) {
          for (let QZ of fZ.effects) QZ.is(rp) ? ZZ = [QZ.value].concat(ZZ) : QZ.is(Np) && (ZZ = ZZ.filter((ZZ => ZZ != QZ.value)));
          return ZZ
        },
        provide: ZZ => Gp.computeN([ZZ], (fZ => fZ.field(ZZ)))
      }),
      rp = aZ.E.define(),
      Np = aZ.E.define();
    class gp extends aZ.C {
      compare(ZZ) {
        return this == ZZ || this.constructor == ZZ.constructor && this.eq(ZZ)
      }
      eq(ZZ) {
        return !1
      }
      destroy(ZZ) {}
    }
    gp.prototype.elementClass = "", gp.prototype.toDOM = void 0, gp.prototype.mapMode = aZ.u.TrackBefore, gp.prototype.startSide = gp.prototype.endSide = -1, gp.prototype.point = !0;
    const Ip = aZ.q.define(),
      Cp = aZ.q.define(),
      Kp = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => aZ.B.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      vp = aZ.q.define();

    function qp(ZZ) {
      return [hp(), vp.of({
        ...Kp,
        ...ZZ
      })]
    }
    const zp = aZ.q.define({
      combine: ZZ => ZZ.some((ZZ => ZZ))
    });

    function hp(ZZ) {
      let fZ = [op];
      return ZZ && !1 === ZZ.fixed && fZ.push(zp.of(!0)), fZ
    }
    const op = jf.fromClass(class {
      constructor(ZZ) {
        this.view = ZZ, this.domAfter = null, this.prevViewport = ZZ.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = ZZ.state.facet(vp).map((fZ => new bp(ZZ, fZ))), this.fixed = !ZZ.state.facet(zp);
        for (let fZ of this.gutters) "after" == fZ.config.side ? this.getDOMAfter().appendChild(fZ.dom) : this.dom.appendChild(fZ.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), ZZ.scrollDOM.insertBefore(this.dom, ZZ.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(ZZ) {
        if (this.updateGutters(ZZ)) {
          let fZ = this.prevViewport,
            QZ = ZZ.view.viewport,
            aZ = Math.min(fZ.to, QZ.to) - Math.max(fZ.from, QZ.from);
          this.syncGutters(aZ < .8 * (QZ.to - QZ.from))
        }
        if (ZZ.geometryChanged) {
          let ZZ = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = ZZ, this.domAfter && (this.domAfter.style.minHeight = ZZ)
        }
        this.view.state.facet(zp) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = ZZ.view.viewport
      }
      syncGutters(ZZ) {
        let fZ = this.dom.nextSibling;
        ZZ && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let QZ = aZ.B.iter(this.view.state.facet(Ip), this.view.viewport.from),
          sZ = [],
          GZ = this.gutters.map((ZZ => new cp(ZZ, this.view.viewport, -this.view.documentPadding.top)));
        for (let aZ of this.view.viewportLineBlocks)
          if (sZ.length && (sZ = []), Array.isArray(aZ.type)) {
            let ZZ = !0;
            for (let fZ of aZ.type)
              if (fZ.type == XZ.Text && ZZ) {
                Jp(QZ, sZ, fZ.from);
                for (let ZZ of GZ) ZZ.line(this.view, fZ, sZ);
                ZZ = !1
              } else if (fZ.widget)
              for (let ZZ of GZ) ZZ.widget(this.view, fZ)
          } else if (aZ.type == XZ.Text) {
          Jp(QZ, sZ, aZ.from);
          for (let ZZ of GZ) ZZ.line(this.view, aZ, sZ)
        } else if (aZ.widget)
          for (let ZZ of GZ) ZZ.widget(this.view, aZ);
        for (let aZ of GZ) aZ.finish();
        ZZ && (this.view.scrollDOM.insertBefore(this.dom, fZ), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(ZZ) {
        let fZ = ZZ.startState.facet(vp),
          QZ = ZZ.state.facet(vp),
          sZ = ZZ.docChanged || ZZ.heightChanged || ZZ.viewportChanged || !aZ.B.eq(ZZ.startState.facet(Ip), ZZ.state.facet(Ip), ZZ.view.viewport.from, ZZ.view.viewport.to);
        if (fZ == QZ)
          for (let aZ of this.gutters) aZ.update(ZZ) && (sZ = !0);
        else {
          sZ = !0;
          let aZ = [];
          for (let sZ of QZ) {
            let QZ = fZ.indexOf(sZ);
            QZ < 0 ? aZ.push(new bp(this.view, sZ)) : (this.gutters[QZ].update(ZZ), aZ.push(this.gutters[QZ]))
          }
          for (let ZZ of this.gutters) ZZ.dom.remove(), aZ.indexOf(ZZ) < 0 && ZZ.destroy();
          for (let ZZ of aZ) "after" == ZZ.config.side ? this.getDOMAfter().appendChild(ZZ.dom) : this.dom.appendChild(ZZ.dom);
          this.gutters = aZ
        }
        return sZ
      }
      destroy() {
        for (let ZZ of this.gutters) ZZ.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: ZZ => es.scrollMargins.of((fZ => {
        let QZ = fZ.plugin(ZZ);
        if (!QZ || 0 == QZ.gutters.length || !QZ.fixed) return null;
        let aZ = QZ.dom.offsetWidth * fZ.scaleX,
          sZ = QZ.domAfter ? QZ.domAfter.offsetWidth * fZ.scaleX : 0;
        return fZ.textDirection == Nf.LTR ? {
          left: aZ,
          right: sZ
        } : {
          right: aZ,
          left: sZ
        }
      }))
    });

    function np(ZZ) {
      return Array.isArray(ZZ) ? ZZ : [ZZ]
    }

    function Jp(ZZ, fZ, QZ) {
      for (; ZZ.value && ZZ.from <= QZ;) ZZ.from == QZ && fZ.push(ZZ.value), ZZ.next()
    }
    class cp {
      constructor(ZZ, fZ, QZ) {
        this.gutter = ZZ, this.height = QZ, this.i = 0, this.cursor = aZ.B.iter(ZZ.markers, fZ.from)
      }
      addElement(ZZ, fZ, QZ) {
        let {
          gutter: aZ
        } = this, sZ = (fZ.top - this.height) / ZZ.scaleY, GZ = fZ.height / ZZ.scaleY;
        if (this.i == aZ.elements.length) {
          let fZ = new Ap(ZZ, GZ, sZ, QZ);
          aZ.elements.push(fZ), aZ.dom.appendChild(fZ.dom)
        } else aZ.elements[this.i].update(ZZ, GZ, sZ, QZ);
        this.height = fZ.bottom, this.i++
      }
      line(ZZ, fZ, QZ) {
        let aZ = [];
        Jp(this.cursor, aZ, fZ.from), QZ.length && (aZ = aZ.concat(QZ));
        let sZ = this.gutter.config.lineMarker(ZZ, fZ, aZ);
        sZ && aZ.unshift(sZ);
        let GZ = this.gutter;
        (0 != aZ.length || GZ.config.renderEmptyElements) && this.addElement(ZZ, fZ, aZ)
      }
      widget(ZZ, fZ) {
        let QZ = this.gutter.config.widgetMarker(ZZ, fZ.widget, fZ),
          aZ = QZ ? [QZ] : null;
        for (let sZ of ZZ.state.facet(Cp)) {
          let QZ = sZ(ZZ, fZ.widget, fZ);
          QZ && (aZ || (aZ = [])).push(QZ)
        }
        aZ && this.addElement(ZZ, fZ, aZ)
      }
      finish() {
        let ZZ = this.gutter;
        for (; ZZ.elements.length > this.i;) {
          let fZ = ZZ.elements.pop();
          ZZ.dom.removeChild(fZ.dom), fZ.destroy()
        }
      }
    }
    class bp {
      constructor(ZZ, fZ) {
        this.view = ZZ, this.config = fZ, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let QZ in fZ.domEventHandlers) this.dom.addEventListener(QZ, (aZ => {
          let sZ, GZ = aZ.target;
          if (GZ != this.dom && this.dom.contains(GZ)) {
            for (; GZ.parentNode != this.dom;) GZ = GZ.parentNode;
            let ZZ = GZ.getBoundingClientRect();
            sZ = (ZZ.top + ZZ.bottom) / 2
          } else sZ = aZ.clientY;
          let pZ = ZZ.lineBlockAtHeight(sZ - ZZ.documentTop);
          fZ.domEventHandlers[QZ](ZZ, pZ, aZ) && aZ.preventDefault()
        }));
        this.markers = np(fZ.markers(ZZ)), fZ.initialSpacer && (this.spacer = new Ap(ZZ, 0, 0, [fZ.initialSpacer(ZZ)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(ZZ) {
        let fZ = this.markers;
        if (this.markers = np(this.config.markers(ZZ.view)), this.spacer && this.config.updateSpacer) {
          let fZ = this.config.updateSpacer(this.spacer.markers[0], ZZ);
          fZ != this.spacer.markers[0] && this.spacer.update(ZZ.view, 0, 0, [fZ])
        }
        let QZ = ZZ.view.viewport;
        return !aZ.B.eq(this.markers, fZ, QZ.from, QZ.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(ZZ)
      }
      destroy() {
        for (let ZZ of this.elements) ZZ.destroy()
      }
    }
    class Ap {
      constructor(ZZ, fZ, QZ, aZ) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(ZZ, fZ, QZ, aZ)
      }
      update(ZZ, fZ, QZ, aZ) {
        this.height != fZ && (this.height = fZ, this.dom.style.height = fZ + "px"), this.above != QZ && (this.dom.style.marginTop = (this.above = QZ) ? QZ + "px" : ""),
          function(ZZ, fZ) {
            if (ZZ.length != fZ.length) return !1;
            for (let QZ = 0; QZ < ZZ.length; QZ++)
              if (!ZZ[QZ].compare(fZ[QZ])) return !1;
            return !0
          }(this.markers, aZ) || this.setMarkers(ZZ, aZ)
      }
      setMarkers(ZZ, fZ) {
        let QZ = "cm-gutterElement",
          aZ = this.dom.firstChild;
        for (let sZ = 0, GZ = 0;;) {
          let pZ = GZ,
            yZ = sZ < fZ.length ? fZ[sZ++] : null,
            rZ = !1;
          if (yZ) {
            let ZZ = yZ.elementClass;
            ZZ && (QZ += " " + ZZ);
            for (let fZ = GZ; fZ < this.markers.length; fZ++)
              if (this.markers[fZ].compare(yZ)) {
                pZ = fZ, rZ = !0;
                break
              }
          } else pZ = this.markers.length;
          for (; GZ < pZ;) {
            let ZZ = this.markers[GZ++];
            if (ZZ.toDOM) {
              ZZ.destroy(aZ);
              let fZ = aZ.nextSibling;
              aZ.remove(), aZ = fZ
            }
          }
          if (!yZ) break;
          yZ.toDOM && (rZ ? aZ = aZ.nextSibling : this.dom.insertBefore(yZ.toDOM(ZZ), aZ)), rZ && GZ++
        }
        this.dom.className = QZ, this.markers = fZ
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const Wp = aZ.q.define(),
      Sp = aZ.q.define(),
      Lp = aZ.q.define({
        combine: ZZ => (0, aZ.O)(ZZ, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(ZZ, fZ) {
            let QZ = Object.assign({}, ZZ);
            for (let aZ in fZ) {
              let ZZ = QZ[aZ],
                sZ = fZ[aZ];
              QZ[aZ] = ZZ ? (fZ, QZ, aZ) => ZZ(fZ, QZ, aZ) || sZ(fZ, QZ, aZ) : sZ
            }
            return QZ
          }
        })
      });
    class ep extends gp {
      constructor(ZZ) {
        super(), this.number = ZZ
      }
      eq(ZZ) {
        return this.number == ZZ.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function Mp(ZZ, fZ) {
      return ZZ.state.facet(Lp).formatNumber(fZ, ZZ.state)
    }
    const Xp = vp.compute([Lp], (ZZ => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: ZZ => ZZ.state.facet(Wp),
      lineMarker: (ZZ, fZ, QZ) => QZ.some((ZZ => ZZ.toDOM)) ? null : new ep(Mp(ZZ, ZZ.state.doc.lineAt(fZ.from).number)),
      widgetMarker: (ZZ, fZ, QZ) => {
        for (let aZ of ZZ.state.facet(Sp)) {
          let sZ = aZ(ZZ, fZ, QZ);
          if (sZ) return sZ
        }
        return null
      },
      lineMarkerChange: ZZ => ZZ.startState.facet(Lp) != ZZ.state.facet(Lp),
      initialSpacer: ZZ => new ep(Mp(ZZ, Ep(ZZ.state.doc.lines))),
      updateSpacer(ZZ, fZ) {
        let QZ = Mp(fZ.view, Ep(fZ.view.state.doc.lines));
        return QZ == ZZ.number ? ZZ : new ep(QZ)
      },
      domEventHandlers: ZZ.facet(Lp).domEventHandlers,
      side: "before"
    })));

    function dp() {
      let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Lp.of(ZZ), hp(), Xp]
    }

    function Ep(ZZ) {
      let fZ = 9;
      for (; fZ < ZZ;) fZ = 10 * fZ + 9;
      return fZ
    }
    const tp = new class extends gp {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      ip = Ip.compute(["selection"], (ZZ => {
        let fZ = [],
          QZ = -1;
        for (let aZ of ZZ.selection.PC) {
          let sZ = ZZ.doc.lineAt(aZ.head).from;
          sZ > QZ && (QZ = sZ, fZ.push(tp.range(sZ)))
        }
        return aZ.B.of(fZ)
      }));

    function Hp() {
      return ip
    }
  },
  55134: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => aZ,
      d: () => KZ,
      e: () => pZ,
      g: () => gZ,
      j: () => NZ,
      l: () => EZ,
      n: () => iZ,
      o: () => tZ,
      s: () => vZ
    });
    const aZ = 1024;
    let sZ = 0;
    class GZ {
      constructor(ZZ, fZ) {
        this.from = ZZ, this.to = fZ
      }
    }
    class pZ {
      constructor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = sZ++, this.perNode = !!ZZ.perNode, this.deserialize = ZZ.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = ZZ.combine || null
      }
      add(ZZ) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof ZZ && (ZZ = NZ.match(ZZ)), fZ => {
          let QZ = ZZ(fZ);
          return void 0 === QZ ? null : [this, QZ]
        }
      }
    }
    pZ.closedBy = new pZ({
      deserialize: ZZ => ZZ.split(" ")
    }), pZ.openedBy = new pZ({
      deserialize: ZZ => ZZ.split(" ")
    }), pZ.group = new pZ({
      deserialize: ZZ => ZZ.split(" ")
    }), pZ.isolate = new pZ({
      deserialize: ZZ => {
        if (ZZ && "rtl" != ZZ && "ltr" != ZZ && "auto" != ZZ) throw new RangeError("Invalid value for isolate: " + ZZ);
        return ZZ || "auto"
      }
    }), pZ.contextHash = new pZ({
      perNode: !0
    }), pZ.lookAhead = new pZ({
      perNode: !0
    }), pZ.mounted = new pZ({
      perNode: !0
    });
    class yZ {
      constructor(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = ZZ, this.overlay = fZ, this.parser = QZ, this.bracketed = aZ
      }
      static get(ZZ) {
        return ZZ && ZZ.props && ZZ.props[pZ.mounted.id]
      }
    }
    const rZ = Object.create(null);
    class NZ {
      constructor(ZZ, fZ, QZ) {
        let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = ZZ, this.props = fZ, this.id = QZ, this.flags = aZ
      }
      static define(ZZ) {
        let fZ = ZZ.props && ZZ.props.length ? Object.create(null) : rZ,
          QZ = (ZZ.top ? 1 : 0) | (ZZ.skipped ? 2 : 0) | (ZZ.error ? 4 : 0) | (null == ZZ.name ? 8 : 0),
          aZ = new NZ(ZZ.name || "", fZ, ZZ.id, QZ);
        if (ZZ.props)
          for (let sZ of ZZ.props)
            if (Array.isArray(sZ) || (sZ = sZ(aZ)), sZ) {
              if (sZ[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              fZ[sZ[0].id] = sZ[1]
            } return aZ
      }
      prop(ZZ) {
        return this.props[ZZ.id]
      }
      get isTop() {
        return (1 & this.flags) > 0
      }
      get isSkipped() {
        return (2 & this.flags) > 0
      }
      get isError() {
        return (4 & this.flags) > 0
      }
      get isAnonymous() {
        return (8 & this.flags) > 0
      }
      is(ZZ) {
        if ("string" == typeof ZZ) {
          if (this.name == ZZ) return !0;
          let fZ = this.prop(pZ.group);
          return !!fZ && fZ.indexOf(ZZ) > -1
        }
        return this.id == ZZ
      }
      static match(ZZ) {
        let fZ = Object.create(null);
        for (let QZ in ZZ)
          for (let aZ of QZ.split(" ")) fZ[aZ] = ZZ[QZ];
        return ZZ => {
          for (let QZ = ZZ.prop(pZ.group), aZ = -1; aZ < (QZ ? QZ.length : 0); aZ++) {
            let sZ = fZ[aZ < 0 ? ZZ.name : QZ[aZ]];
            if (sZ) return sZ
          }
        }
      }
    }
    NZ.none = new NZ("", Object.create(null), 0, 8);
    class gZ {
      constructor(ZZ) {
        this.types = ZZ;
        for (let fZ = 0; fZ < ZZ.length; fZ++)
          if (ZZ[fZ].id != fZ) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let ZZ = [];
        for (var fZ = arguments.length, QZ = new Array(fZ), aZ = 0; aZ < fZ; aZ++) QZ[aZ] = arguments[aZ];
        for (let sZ of this.types) {
          let fZ = null;
          for (let ZZ of QZ) {
            let QZ = ZZ(sZ);
            if (QZ) {
              fZ || (fZ = Object.assign({}, sZ.props));
              let ZZ = QZ[1],
                aZ = QZ[0];
              aZ.combine && aZ.id in fZ && (ZZ = aZ.combine(fZ[aZ.id], ZZ)), fZ[aZ.id] = ZZ
            }
          }
          ZZ.push(fZ ? new NZ(sZ.name, fZ, sZ.id, sZ.flags) : sZ)
        }
        return new gZ(ZZ)
      }
    }
    const IZ = new WeakMap,
      CZ = new WeakMap;
    var KZ;
    ! function(ZZ) {
      ZZ[ZZ.ExcludeBuffers = 1] = "ExcludeBuffers", ZZ[ZZ.IncludeAnonymous = 2] = "IncludeAnonymous", ZZ[ZZ.IgnoreMounts = 4] = "IgnoreMounts", ZZ[ZZ.IgnoreOverlays = 8] = "IgnoreOverlays", ZZ[ZZ.EnterBracketed = 16] = "EnterBracketed"
    }(KZ || (KZ = {}));
    class vZ {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        if (this.type = ZZ, this.children = fZ, this.positions = QZ, this.length = aZ, this.props = null, sZ && sZ.length) {
          this.props = Object.create(null);
          for (let [ZZ, fZ] of sZ) this.props["number" == typeof ZZ ? ZZ : ZZ.id] = fZ
        }
      }
      toString() {
        let ZZ = yZ.get(this);
        if (ZZ && !ZZ.overlay) return ZZ.tree.toString();
        let fZ = "";
        for (let QZ of this.children) {
          let ZZ = QZ.toString();
          ZZ && (fZ && (fZ += ","), fZ += ZZ)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (fZ.length ? "(" + fZ + ")" : "") : fZ
      }
      cursor() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new LZ(this.topNode, ZZ)
      }
      cursorAt(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          QZ = IZ.get(this) || this.topNode,
          aZ = new LZ(QZ);
        return aZ.moveTo(ZZ, fZ), IZ.set(this, aZ._tree), aZ
      }
      get topNode() {
        return new nZ(this, 0, 0, null)
      }
      resolve(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          QZ = hZ(IZ.get(this) || this.topNode, ZZ, fZ, !1);
        return IZ.set(this, QZ), QZ
      }
      resolveInner(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          QZ = hZ(CZ.get(this) || this.topNode, ZZ, fZ, !0);
        return CZ.set(this, QZ), QZ
      }
      resolveStack(ZZ) {
        return function(ZZ, fZ, QZ) {
          let aZ = ZZ.resolveInner(fZ, QZ),
            sZ = null;
          for (let GZ = aZ instanceof nZ ? aZ : aZ.context.parent; GZ; GZ = GZ.parent)
            if (GZ.index < 0) {
              let ZZ = GZ.parent;
              (sZ || (sZ = [aZ])).push(ZZ.resolve(fZ, QZ)), GZ = ZZ
            } else {
              let ZZ = yZ.get(GZ.tree);
              if (ZZ && ZZ.overlay && ZZ.overlay[0].from <= fZ && ZZ.overlay[ZZ.overlay.length - 1].to >= fZ) {
                let pZ = new nZ(ZZ.tree, ZZ.overlay[0].from + GZ.from, -1, GZ);
                (sZ || (sZ = [aZ])).push(hZ(pZ, fZ, QZ, !1))
              }
            } return sZ ? WZ(sZ) : aZ
        }(this, ZZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(ZZ) {
        let {
          enter: fZ,
          leave: QZ,
          from: aZ = 0,
          to: sZ = this.length
        } = ZZ, GZ = ZZ.mode || 0, pZ = (GZ & KZ.IncludeAnonymous) > 0;
        for (let yZ = this.cursor(GZ | KZ.IncludeAnonymous);;) {
          let ZZ = !1;
          if (yZ.from <= sZ && yZ.to >= aZ && (!pZ && yZ.type.isAnonymous || !1 !== fZ(yZ))) {
            if (yZ.firstChild()) continue;
            ZZ = !0
          }
          for (; ZZ && QZ && (pZ || !yZ.type.isAnonymous) && QZ(yZ), !yZ.nextSibling();) {
            if (!yZ.parent()) return;
            ZZ = !0
          }
        }
      }
      prop(ZZ) {
        return ZZ.perNode ? this.props ? this.props[ZZ.id] : void 0 : this.type.prop(ZZ)
      }
      get propValues() {
        let ZZ = [];
        if (this.props)
          for (let fZ in this.props) ZZ.push([+fZ, this.props[fZ]]);
        return ZZ
      }
      balance() {
        let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : dZ(NZ.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((ZZ, fZ, QZ) => new vZ(this.type, ZZ, fZ, QZ, this.propValues)), ZZ.makeTree || ((ZZ, fZ, QZ) => new vZ(NZ.none, ZZ, fZ, QZ)))
      }
      static build(ZZ) {
        return function(ZZ) {
          var fZ;
          let {
            buffer: QZ,
            nodeSet: sZ,
            maxBufferLength: GZ = aZ,
            reused: yZ = [],
            minRepeatType: rZ = sZ.types.length
          } = ZZ, NZ = Array.isArray(QZ) ? new uZ(QZ, QZ.length) : QZ, gZ = sZ.types, IZ = 0, CZ = 0;

          function KZ(ZZ, fZ, QZ, aZ, pZ, vZ) {
            let {
              id: uZ,
              start: bZ,
              end: AZ,
              size: WZ
            } = NZ, SZ = CZ, LZ = IZ;
            if (WZ < 0) {
              if (NZ.next(), -1 == WZ) {
                let fZ = yZ[uZ];
                return QZ.push(fZ), void aZ.push(bZ - ZZ)
              }
              if (-3 == WZ) return void(IZ = uZ);
              if (-4 == WZ) return void(CZ = uZ);
              throw new RangeError(`Unrecognized record size: ${WZ}`)
            }
            let eZ, MZ, XZ = gZ[uZ],
              EZ = bZ - ZZ;
            if (AZ - bZ <= GZ && (MZ = JZ(NZ.pos - fZ, pZ))) {
              let fZ = new Uint16Array(MZ.size - MZ.skip),
                QZ = NZ.pos - MZ.size,
                aZ = fZ.length;
              for (; NZ.pos > QZ;) aZ = cZ(MZ.start, fZ, aZ);
              eZ = new qZ(fZ, AZ - MZ.start, sZ), EZ = MZ.start - ZZ
            } else {
              let ZZ = NZ.pos - WZ;
              NZ.next();
              let fZ = [],
                QZ = [],
                aZ = uZ >= rZ ? uZ : -1,
                sZ = 0,
                pZ = AZ;
              for (; NZ.pos > ZZ;) aZ >= 0 && NZ.id == aZ && NZ.size >= 0 ? (NZ.end <= pZ - GZ && (oZ(fZ, QZ, bZ, sZ, NZ.end, pZ, aZ, SZ, LZ), sZ = fZ.length, pZ = NZ.end), NZ.next()) : vZ > 2500 ? zZ(bZ, ZZ, fZ, QZ) : KZ(bZ, ZZ, fZ, QZ, aZ, vZ + 1);
              if (aZ >= 0 && sZ > 0 && sZ < fZ.length && oZ(fZ, QZ, bZ, sZ, bZ, pZ, aZ, SZ, LZ), fZ.reverse(), QZ.reverse(), aZ > -1 && sZ > 0) {
                let ZZ = hZ(XZ, LZ);
                eZ = dZ(XZ, fZ, QZ, 0, fZ.length, 0, AZ - bZ, ZZ, ZZ)
              } else eZ = nZ(XZ, fZ, QZ, AZ - bZ, SZ - AZ, LZ)
            }
            QZ.push(eZ), aZ.push(EZ)
          }

          function zZ(ZZ, fZ, QZ, aZ) {
            let pZ = [],
              yZ = 0,
              rZ = -1;
            for (; NZ.pos > fZ;) {
              let {
                id: ZZ,
                start: fZ,
                end: QZ,
                size: aZ
              } = NZ;
              if (aZ > 4) NZ.next();
              else {
                if (rZ > -1 && fZ < rZ) break;
                rZ < 0 && (rZ = QZ - GZ), pZ.push(ZZ, fZ, QZ), yZ++, NZ.next()
              }
            }
            if (yZ) {
              let fZ = new Uint16Array(4 * yZ),
                GZ = pZ[pZ.length - 2];
              for (let ZZ = pZ.length - 3, QZ = 0; ZZ >= 0; ZZ -= 3) fZ[QZ++] = pZ[ZZ], fZ[QZ++] = pZ[ZZ + 1] - GZ, fZ[QZ++] = pZ[ZZ + 2] - GZ, fZ[QZ++] = QZ;
              QZ.push(new qZ(fZ, pZ[2] - GZ, sZ)), aZ.push(GZ - ZZ)
            }
          }

          function hZ(ZZ, fZ) {
            return (QZ, aZ, sZ) => {
              let GZ, yZ, rZ = 0,
                NZ = QZ.length - 1;
              if (NZ >= 0 && (GZ = QZ[NZ]) instanceof vZ) {
                if (!NZ && GZ.type == ZZ && GZ.length == sZ) return GZ;
                (yZ = GZ.prop(pZ.lookAhead)) && (rZ = aZ[NZ] + GZ.length + yZ)
              }
              return nZ(ZZ, QZ, aZ, sZ, rZ, fZ)
            }
          }

          function oZ(ZZ, fZ, QZ, aZ, GZ, pZ, yZ, rZ, NZ) {
            let gZ = [],
              IZ = [];
            for (; ZZ.length > aZ;) gZ.push(ZZ.pop()), IZ.push(fZ.pop() + QZ - GZ);
            ZZ.push(nZ(sZ.types[yZ], gZ, IZ, pZ - GZ, rZ - pZ, NZ)), fZ.push(GZ - QZ)
          }

          function nZ(ZZ, fZ, QZ, aZ, sZ, GZ, yZ) {
            if (GZ) {
              let ZZ = [pZ.contextHash, GZ];
              yZ = yZ ? [ZZ].concat(yZ) : [ZZ]
            }
            if (sZ > 25) {
              let ZZ = [pZ.lookAhead, sZ];
              yZ = yZ ? [ZZ].concat(yZ) : [ZZ]
            }
            return new vZ(ZZ, fZ, QZ, aZ, yZ)
          }

          function JZ(ZZ, fZ) {
            let QZ = NZ.fork(),
              aZ = 0,
              sZ = 0,
              pZ = 0,
              yZ = QZ.end - GZ,
              gZ = {
                size: 0,
                start: 0,
                skip: 0
              };
            ZZ: for (let GZ = QZ.pos - ZZ; QZ.pos > GZ;) {
              let ZZ = QZ.size;
              if (QZ.id == fZ && ZZ >= 0) {
                gZ.size = aZ, gZ.start = sZ, gZ.skip = pZ, pZ += 4, aZ += 4, QZ.next();
                continue
              }
              let NZ = QZ.pos - ZZ;
              if (ZZ < 0 || NZ < GZ || QZ.start < yZ) break;
              let IZ = QZ.id >= rZ ? 4 : 0,
                CZ = QZ.start;
              for (QZ.next(); QZ.pos > NZ;) {
                if (QZ.size < 0) {
                  if (-3 != QZ.size && -4 != QZ.size) break ZZ;
                  IZ += 4
                } else QZ.id >= rZ && (IZ += 4);
                QZ.next()
              }
              sZ = CZ, aZ += ZZ, pZ += IZ
            }
            return (fZ < 0 || aZ == ZZ) && (gZ.size = aZ, gZ.start = sZ, gZ.skip = pZ), gZ.size > 4 ? gZ : void 0
          }

          function cZ(ZZ, fZ, QZ) {
            let {
              id: aZ,
              start: sZ,
              end: GZ,
              size: pZ
            } = NZ;
            if (NZ.next(), pZ >= 0 && aZ < rZ) {
              let yZ = QZ;
              if (pZ > 4) {
                let aZ = NZ.pos - (pZ - 4);
                for (; NZ.pos > aZ;) QZ = cZ(ZZ, fZ, QZ)
              }
              fZ[--QZ] = yZ, fZ[--QZ] = GZ - ZZ, fZ[--QZ] = sZ - ZZ, fZ[--QZ] = aZ
            } else - 3 == pZ ? IZ = aZ : -4 == pZ && (CZ = aZ);
            return QZ
          }
          let bZ = [],
            AZ = [];
          for (; NZ.pos > 0;) KZ(ZZ.start || 0, ZZ.bufferStart || 0, bZ, AZ, -1, 0);
          let WZ = null !== (fZ = ZZ.length) && void 0 !== fZ ? fZ : bZ.length ? AZ[0] + bZ[0].length : 0;
          return new vZ(gZ[ZZ.topID], bZ.reverse(), AZ.reverse(), WZ)
        }(ZZ)
      }
    }
    vZ.empty = new vZ(NZ.none, [], [], 0);
    class uZ {
      constructor(ZZ, fZ) {
        this.buffer = ZZ, this.index = fZ
      }
      get id() {
        return this.buffer[this.index - 4]
      }
      get start() {
        return this.buffer[this.index - 3]
      }
      get end() {
        return this.buffer[this.index - 2]
      }
      get size() {
        return this.buffer[this.index - 1]
      }
      get pos() {
        return this.index
      }
      next() {
        this.index -= 4
      }
      fork() {
        return new uZ(this.buffer, this.index)
      }
    }
    class qZ {
      constructor(ZZ, fZ, QZ) {
        this.buffer = ZZ, this.length = fZ, this.set = QZ
      }
      get type() {
        return NZ.none
      }
      toString() {
        let ZZ = [];
        for (let fZ = 0; fZ < this.buffer.length;) ZZ.push(this.childString(fZ)), fZ = this.buffer[fZ + 3];
        return ZZ.join(",")
      }
      childString(ZZ) {
        let fZ = this.buffer[ZZ],
          QZ = this.buffer[ZZ + 3],
          aZ = this.set.types[fZ],
          sZ = aZ.name;
        if (/\W/.test(sZ) && !aZ.isError && (sZ = JSON.stringify(sZ)), QZ == (ZZ += 4)) return sZ;
        let GZ = [];
        for (; ZZ < QZ;) GZ.push(this.childString(ZZ)), ZZ = this.buffer[ZZ + 3];
        return sZ + "(" + GZ.join(",") + ")"
      }
      findChild(ZZ, fZ, QZ, aZ, sZ) {
        let {
          buffer: GZ
        } = this, pZ = -1;
        for (let yZ = ZZ; yZ != fZ && !(zZ(sZ, aZ, GZ[yZ + 1], GZ[yZ + 2]) && (pZ = yZ, QZ > 0)); yZ = GZ[yZ + 3]);
        return pZ
      }
      slice(ZZ, fZ, QZ) {
        let aZ = this.buffer,
          sZ = new Uint16Array(fZ - ZZ),
          GZ = 0;
        for (let pZ = ZZ, yZ = 0; pZ < fZ;) {
          sZ[yZ++] = aZ[pZ++], sZ[yZ++] = aZ[pZ++] - QZ;
          let fZ = sZ[yZ++] = aZ[pZ++] - QZ;
          sZ[yZ++] = aZ[pZ++] - ZZ, GZ = Math.max(GZ, fZ)
        }
        return new qZ(sZ, GZ, this.set)
      }
    }

    function zZ(ZZ, fZ, QZ, aZ) {
      switch (ZZ) {
        case -2:
          return QZ < fZ;
        case -1:
          return aZ >= fZ && QZ < fZ;
        case 0:
          return QZ < fZ && aZ > fZ;
        case 1:
          return QZ <= fZ && aZ > fZ;
        case 2:
          return aZ > fZ;
        case 4:
          return !0
      }
    }

    function hZ(ZZ, fZ, QZ, aZ) {
      for (var sZ; ZZ.from == ZZ.to || (QZ < 1 ? ZZ.from >= fZ : ZZ.from > fZ) || (QZ > -1 ? ZZ.to <= fZ : ZZ.to < fZ);) {
        let fZ = !aZ && ZZ instanceof nZ && ZZ.index < 0 ? null : ZZ.parent;
        if (!fZ) return ZZ;
        ZZ = fZ
      }
      let GZ = aZ ? 0 : KZ.IgnoreOverlays;
      if (aZ)
        for (let pZ = ZZ, yZ = pZ.parent; yZ; pZ = yZ, yZ = pZ.parent) pZ instanceof nZ && pZ.index < 0 && (null === (sZ = yZ.enter(fZ, QZ, GZ)) || void 0 === sZ ? void 0 : sZ.from) != pZ.from && (ZZ = yZ);
      for (;;) {
        let aZ = ZZ.enter(fZ, QZ, GZ);
        if (!aZ) return ZZ;
        ZZ = aZ
      }
    }
    class oZ {
      cursor() {
        return new LZ(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(ZZ) {
        let fZ = JZ(this, ZZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return fZ.length ? fZ[0] : null
      }
      getChildren(ZZ) {
        return JZ(this, ZZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(ZZ) {
        return hZ(this, ZZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(ZZ) {
        return hZ(this, ZZ, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(ZZ) {
        return cZ(this.parent, ZZ)
      }
      enterUnfinishedNodesBefore(ZZ) {
        let fZ = this.childBefore(ZZ),
          QZ = this;
        for (; fZ;) {
          let ZZ = fZ.lastChild;
          if (!ZZ || ZZ.to != fZ.to) break;
          ZZ.type.isError && ZZ.from == ZZ.to ? (QZ = fZ, fZ = ZZ.prevSibling) : fZ = ZZ
        }
        return QZ
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class nZ extends oZ {
      constructor(ZZ, fZ, QZ, aZ) {
        super(), this._tree = ZZ, this.from = fZ, this.index = QZ, this._parent = aZ
      }
      get type() {
        return this._tree.type
      }
      get name() {
        return this._tree.type.name
      }
      get to() {
        return this.from + this._tree.length
      }
      nextChild(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let GZ = this;;) {
          for (let {
              children: pZ,
              positions: rZ
            } = GZ._tree, NZ = fZ > 0 ? pZ.length : -1; ZZ != NZ; ZZ += fZ) {
            let NZ, gZ = pZ[ZZ],
              IZ = rZ[ZZ] + GZ.from;
            if (sZ & KZ.EnterBracketed && gZ instanceof vZ && (NZ = yZ.get(gZ)) && !NZ.overlay && NZ.bracketed && QZ >= IZ && QZ <= IZ + gZ.length || zZ(aZ, QZ, IZ, IZ + gZ.length))
              if (gZ instanceof qZ) {
                if (sZ & KZ.ExcludeBuffers) continue;
                let pZ = gZ.findChild(0, gZ.buffer.length, fZ, QZ - IZ, aZ);
                if (pZ > -1) return new AZ(new bZ(GZ, gZ, ZZ, IZ), null, pZ)
              } else if (sZ & KZ.IncludeAnonymous || !gZ.type.isAnonymous || eZ(gZ)) {
              let pZ;
              if (!(sZ & KZ.IgnoreMounts) && (pZ = yZ.get(gZ)) && !pZ.overlay) return new nZ(pZ.tree, IZ, ZZ, GZ);
              let rZ = new nZ(gZ, IZ, ZZ, GZ);
              return sZ & KZ.IncludeAnonymous || !rZ.type.isAnonymous ? rZ : rZ.nextChild(fZ < 0 ? gZ.children.length - 1 : 0, fZ, QZ, aZ, sZ)
            }
          }
          if (sZ & KZ.IncludeAnonymous || !GZ.type.isAnonymous) return null;
          if (ZZ = GZ.index >= 0 ? GZ.index + fZ : fZ < 0 ? -1 : GZ._parent._tree.children.length, GZ = GZ._parent, !GZ) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(ZZ) {
        return this.nextChild(0, 1, ZZ, 2)
      }
      childBefore(ZZ) {
        return this.nextChild(this._tree.children.length - 1, -1, ZZ, -2)
      }
      prop(ZZ) {
        return this._tree.prop(ZZ)
      }
      enter(ZZ, fZ) {
        let QZ, aZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(aZ & KZ.IgnoreOverlays) && (QZ = yZ.get(this._tree)) && QZ.overlay) {
          let sZ = ZZ - this.from,
            GZ = aZ & KZ.EnterBracketed && QZ.bracketed;
          for (let {
              from: ZZ,
              to: aZ
            }
            of QZ.overlay)
            if ((fZ > 0 || GZ ? ZZ <= sZ : ZZ < sZ) && (fZ < 0 || GZ ? aZ >= sZ : aZ > sZ)) return new nZ(QZ.tree, QZ.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, ZZ, fZ, aZ)
      }
      nextSignificantParent() {
        let ZZ = this;
        for (; ZZ.type.isAnonymous && ZZ._parent;) ZZ = ZZ._parent;
        return ZZ
      }
      get parent() {
        return this._parent ? this._parent.nextSignificantParent() : null
      }
      get nextSibling() {
        return this._parent && this.index >= 0 ? this._parent.nextChild(this.index + 1, 1, 0, 4) : null
      }
      get prevSibling() {
        return this._parent && this.index >= 0 ? this._parent.nextChild(this.index - 1, -1, 0, 4) : null
      }
      get tree() {
        return this._tree
      }
      toTree() {
        return this._tree
      }
      toString() {
        return this._tree.toString()
      }
    }

    function JZ(ZZ, fZ, QZ, aZ) {
      let sZ = ZZ.cursor(),
        GZ = [];
      if (!sZ.firstChild()) return GZ;
      if (null != QZ)
        for (let pZ = !1; !pZ;)
          if (pZ = sZ.type.is(QZ), !sZ.nextSibling()) return GZ;
      for (;;) {
        if (null != aZ && sZ.type.is(aZ)) return GZ;
        if (sZ.type.is(fZ) && GZ.push(sZ.node), !sZ.nextSibling()) return null == aZ ? GZ : []
      }
    }

    function cZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fZ.length - 1;
      for (let aZ = ZZ; QZ >= 0; aZ = aZ.parent) {
        if (!aZ) return !1;
        if (!aZ.type.isAnonymous) {
          if (fZ[QZ] && fZ[QZ] != aZ.name) return !1;
          QZ--
        }
      }
      return !0
    }
    class bZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.parent = ZZ, this.buffer = fZ, this.index = QZ, this.start = aZ
      }
    }
    class AZ extends oZ {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(ZZ, fZ, QZ) {
        super(), this.context = ZZ, this._parent = fZ, this.index = QZ, this.type = ZZ.buffer.set.types[ZZ.buffer.buffer[QZ]]
      }
      child(ZZ, fZ, QZ) {
        let {
          buffer: aZ
        } = this.context, sZ = aZ.findChild(this.index + 4, aZ.buffer[this.index + 3], ZZ, fZ - this.context.start, QZ);
        return sZ < 0 ? null : new AZ(this.context, this, sZ)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(ZZ) {
        return this.child(1, ZZ, 2)
      }
      childBefore(ZZ) {
        return this.child(-1, ZZ, -2)
      }
      prop(ZZ) {
        return this.type.prop(ZZ)
      }
      enter(ZZ, fZ) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & KZ.ExcludeBuffers) return null;
        let {
          buffer: QZ
        } = this.context, aZ = QZ.findChild(this.index + 4, QZ.buffer[this.index + 3], fZ > 0 ? 1 : -1, ZZ - this.context.start, fZ);
        return aZ < 0 ? null : new AZ(this.context, this, aZ)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(ZZ) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + ZZ, ZZ, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: ZZ
        } = this.context, fZ = ZZ.buffer[this.index + 3];
        return fZ < (this._parent ? ZZ.buffer[this._parent.index + 3] : ZZ.buffer.length) ? new AZ(this.context, this._parent, fZ) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: ZZ
        } = this.context, fZ = this._parent ? this._parent.index + 4 : 0;
        return this.index == fZ ? this.externalSibling(-1) : new AZ(this.context, this._parent, ZZ.findChild(fZ, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let ZZ = [],
          fZ = [],
          {
            buffer: QZ
          } = this.context,
          aZ = this.index + 4,
          sZ = QZ.buffer[this.index + 3];
        if (sZ > aZ) {
          let GZ = QZ.buffer[this.index + 1];
          ZZ.push(QZ.slice(aZ, sZ, GZ)), fZ.push(0)
        }
        return new vZ(this.type, ZZ, fZ, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function WZ(ZZ) {
      if (!ZZ.length) return null;
      let fZ = 0,
        QZ = ZZ[0];
      for (let GZ = 1; GZ < ZZ.length; GZ++) {
        let aZ = ZZ[GZ];
        (aZ.from > QZ.from || aZ.to < QZ.to) && (QZ = aZ, fZ = GZ)
      }
      let aZ = QZ instanceof nZ && QZ.index < 0 ? null : QZ.parent,
        sZ = ZZ.slice();
      return aZ ? sZ[fZ] = aZ : sZ.splice(fZ, 1), new SZ(sZ, QZ)
    }
    class SZ {
      constructor(ZZ, fZ) {
        this.heads = ZZ, this.node = fZ
      }
      get next() {
        return WZ(this.heads)
      }
    }
    class LZ {
      get name() {
        return this.type.name
      }
      constructor(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = fZ & ~KZ.EnterBracketed, ZZ instanceof nZ) this.yieldNode(ZZ);
        else {
          this._tree = ZZ.context.parent, this.buffer = ZZ.context;
          for (let fZ = ZZ._parent; fZ; fZ = fZ._parent) this.stack.unshift(fZ.index);
          this.bufferNode = ZZ, this.yieldBuf(ZZ.index)
        }
      }
      yieldNode(ZZ) {
        return !!ZZ && (this._tree = ZZ, this.type = ZZ.type, this.from = ZZ.from, this.to = ZZ.to, !0)
      }
      yieldBuf(ZZ, fZ) {
        this.index = ZZ;
        let {
          start: QZ,
          buffer: aZ
        } = this.buffer;
        return this.type = fZ || aZ.set.types[aZ.buffer[ZZ]], this.from = QZ + aZ.buffer[ZZ + 1], this.to = QZ + aZ.buffer[ZZ + 2], !0
      }
      yield(ZZ) {
        return !!ZZ && (ZZ instanceof nZ ? (this.buffer = null, this.yieldNode(ZZ)) : (this.buffer = ZZ.context, this.yieldBuf(ZZ.index, ZZ.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(ZZ, fZ, QZ) {
        if (!this.buffer) return this.yield(this._tree.nextChild(ZZ < 0 ? this._tree._tree.children.length - 1 : 0, ZZ, fZ, QZ, this.mode));
        let {
          buffer: aZ
        } = this.buffer, sZ = aZ.findChild(this.index + 4, aZ.buffer[this.index + 3], ZZ, fZ - this.buffer.start, QZ);
        return !(sZ < 0) && (this.stack.push(this.index), this.yieldBuf(sZ))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(ZZ) {
        return this.enterChild(1, ZZ, 2)
      }
      childBefore(ZZ) {
        return this.enterChild(-1, ZZ, -2)
      }
      enter(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(QZ & KZ.ExcludeBuffers) && this.enterChild(1, ZZ, fZ) : this.yield(this._tree.enter(ZZ, fZ, QZ))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & KZ.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let ZZ = this.mode & KZ.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(ZZ)
      }
      sibling(ZZ) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + ZZ, ZZ, 0, 4, this.mode));
        let {
          buffer: fZ
        } = this.buffer, QZ = this.stack.length - 1;
        if (ZZ < 0) {
          let ZZ = QZ < 0 ? 0 : this.stack[QZ] + 4;
          if (this.index != ZZ) return this.yieldBuf(fZ.findChild(ZZ, this.index, -1, 0, 4))
        } else {
          let ZZ = fZ.buffer[this.index + 3];
          if (ZZ < (QZ < 0 ? fZ.buffer.length : fZ.buffer[this.stack[QZ] + 3])) return this.yieldBuf(ZZ)
        }
        return QZ < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + ZZ, ZZ, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(ZZ) {
        let fZ, QZ, {
          buffer: aZ
        } = this;
        if (aZ) {
          if (ZZ > 0) {
            if (this.index < aZ.buffer.buffer.length) return !1
          } else
            for (let ZZ = 0; ZZ < this.index; ZZ++)
              if (aZ.buffer.buffer[ZZ + 3] < this.index) return !1;
          ({
            index: fZ,
            parent: QZ
          } = aZ)
        } else({
          index: fZ,
          _parent: QZ
        } = this._tree);
        for (; QZ;
          ({
            index: fZ,
            _parent: QZ
          } = QZ))
          if (fZ > -1)
            for (let aZ = fZ + ZZ, sZ = ZZ < 0 ? -1 : QZ._tree.children.length; aZ != sZ; aZ += ZZ) {
              let ZZ = QZ._tree.children[aZ];
              if (this.mode & KZ.IncludeAnonymous || ZZ instanceof qZ || !ZZ.type.isAnonymous || eZ(ZZ)) return !1
            }
        return !0
      }
      move(ZZ, fZ) {
        if (fZ && this.enterChild(ZZ, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(ZZ)) return !0;
          if (this.atLastNode(ZZ) || !this.parent()) return !1
        }
      }
      next() {
        let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, ZZ)
      }
      prev() {
        let ZZ = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, ZZ)
      }
      moveTo(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (fZ < 1 ? this.from >= ZZ : this.from > ZZ) || (fZ > -1 ? this.to <= ZZ : this.to < ZZ)) && this.parent(););
        for (; this.enterChild(1, ZZ, fZ););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let ZZ = this.bufferNode,
          fZ = null,
          QZ = 0;
        if (ZZ && ZZ.context == this.buffer) ZZ: for (let aZ = this.index, sZ = this.stack.length; sZ >= 0;) {
          for (let GZ = ZZ; GZ; GZ = GZ._parent)
            if (GZ.index == aZ) {
              if (aZ == this.index) return GZ;
              fZ = GZ, QZ = sZ + 1;
              break ZZ
            } aZ = this.stack[--sZ]
        }
        for (let aZ = QZ; aZ < this.stack.length; aZ++) fZ = new AZ(this.buffer, fZ, this.stack[aZ]);
        return this.bufferNode = new AZ(this.buffer, fZ, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(ZZ, fZ) {
        for (let QZ = 0;;) {
          let aZ = !1;
          if (this.type.isAnonymous || !1 !== ZZ(this)) {
            if (this.firstChild()) {
              QZ++;
              continue
            }
            this.type.isAnonymous || (aZ = !0)
          }
          for (;;) {
            if (aZ && fZ && fZ(this), aZ = this.type.isAnonymous, !QZ) return;
            if (this.nextSibling()) break;
            this.parent(), QZ--, aZ = !0
          }
        }
      }
      matchContext(ZZ) {
        if (!this.buffer) return cZ(this.node.parent, ZZ);
        let {
          buffer: fZ
        } = this.buffer, {
          types: QZ
        } = fZ.set;
        for (let aZ = ZZ.length - 1, sZ = this.stack.length - 1; aZ >= 0; sZ--) {
          if (sZ < 0) return cZ(this._tree, ZZ, aZ);
          let GZ = QZ[fZ.buffer[this.stack[sZ]]];
          if (!GZ.isAnonymous) {
            if (ZZ[aZ] && ZZ[aZ] != GZ.name) return !1;
            aZ--
          }
        }
        return !0
      }
    }

    function eZ(ZZ) {
      return ZZ.children.some((ZZ => ZZ instanceof qZ || !ZZ.type.isAnonymous || eZ(ZZ)))
    }
    const MZ = new WeakMap;

    function XZ(ZZ, fZ) {
      if (!ZZ.isAnonymous || fZ instanceof qZ || fZ.type != ZZ) return 1;
      let QZ = MZ.get(fZ);
      if (null == QZ) {
        QZ = 1;
        for (let aZ of fZ.children) {
          if (aZ.type != ZZ || !(aZ instanceof vZ)) {
            QZ = 1;
            break
          }
          QZ += XZ(ZZ, aZ)
        }
        MZ.set(fZ, QZ)
      }
      return QZ
    }

    function dZ(ZZ, fZ, QZ, aZ, sZ, GZ, pZ, yZ, rZ) {
      let NZ = 0;
      for (let KZ = aZ; KZ < sZ; KZ++) NZ += XZ(ZZ, fZ[KZ]);
      let gZ = Math.ceil(1.5 * NZ / 8),
        IZ = [],
        CZ = [];
      return function fZ(QZ, aZ, sZ, pZ, yZ) {
        for (let NZ = sZ; NZ < pZ;) {
          let sZ = NZ,
            KZ = aZ[NZ],
            vZ = XZ(ZZ, QZ[NZ]);
          for (NZ++; NZ < pZ; NZ++) {
            let fZ = XZ(ZZ, QZ[NZ]);
            if (vZ + fZ >= gZ) break;
            vZ += fZ
          }
          if (NZ == sZ + 1) {
            if (vZ > gZ) {
              let ZZ = QZ[sZ];
              fZ(ZZ.children, ZZ.positions, 0, ZZ.children.length, aZ[sZ] + yZ);
              continue
            }
            IZ.push(QZ[sZ])
          } else {
            let fZ = aZ[NZ - 1] + QZ[NZ - 1].length - KZ;
            IZ.push(dZ(ZZ, QZ, aZ, sZ, NZ, KZ, fZ, null, rZ))
          }
          CZ.push(KZ + yZ - GZ)
        }
      }(fZ, QZ, aZ, sZ, 0), (yZ || rZ)(IZ, CZ, pZ)
    }
    class EZ {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(ZZ, fZ, QZ) {
        let aZ = this.map.get(ZZ);
        aZ || this.map.set(ZZ, aZ = new Map), aZ.set(fZ, QZ)
      }
      getBuffer(ZZ, fZ) {
        let QZ = this.map.get(ZZ);
        return QZ && QZ.get(fZ)
      }
      set(ZZ, fZ) {
        ZZ instanceof AZ ? this.setBuffer(ZZ.context.buffer, ZZ.index, fZ) : ZZ instanceof nZ && this.map.set(ZZ.tree, fZ)
      }
      get(ZZ) {
        return ZZ instanceof AZ ? this.getBuffer(ZZ.context.buffer, ZZ.index) : ZZ instanceof nZ ? this.map.get(ZZ.tree) : void 0
      }
      cursorSet(ZZ, fZ) {
        ZZ.buffer ? this.setBuffer(ZZ.buffer.buffer, ZZ.index, fZ) : this.map.set(ZZ.tree, fZ)
      }
      cursorGet(ZZ) {
        return ZZ.buffer ? this.getBuffer(ZZ.buffer.buffer, ZZ.index) : this.map.get(ZZ.tree)
      }
    }
    class tZ {
      constructor(ZZ, fZ, QZ, aZ) {
        let sZ = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          GZ = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = ZZ, this.to = fZ, this.tree = QZ, this.offset = aZ, this.open = (sZ ? 1 : 0) | (GZ ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(ZZ) {
        let fZ = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          QZ = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          aZ = [new tZ(0, ZZ.length, ZZ, 0, !1, QZ)];
        for (let sZ of fZ) sZ.to > ZZ.length && aZ.push(sZ);
        return aZ
      }
      static applyChanges(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!fZ.length) return ZZ;
        let aZ = [],
          sZ = 1,
          GZ = ZZ.length ? ZZ[0] : null;
        for (let pZ = 0, yZ = 0, rZ = 0;; pZ++) {
          let NZ = pZ < fZ.length ? fZ[pZ] : null,
            gZ = NZ ? NZ.fromA : 1e9;
          if (gZ - yZ >= QZ)
            for (; GZ && GZ.from < gZ;) {
              let fZ = GZ;
              if (yZ >= fZ.from || gZ <= fZ.to || rZ) {
                let ZZ = Math.max(fZ.from, yZ) - rZ,
                  QZ = Math.min(fZ.to, gZ) - rZ;
                fZ = ZZ >= QZ ? null : new tZ(ZZ, QZ, fZ.tree, fZ.offset + rZ, pZ > 0, !!NZ)
              }
              if (fZ && aZ.push(fZ), GZ.to > gZ) break;
              GZ = sZ < ZZ.length ? ZZ[sZ++] : null
            }
          if (!NZ) break;
          yZ = NZ.toA, rZ = NZ.toA - NZ.toB
        }
        return aZ
      }
    }
    class iZ {
      startParse(ZZ, fZ, QZ) {
        return "string" == typeof ZZ && (ZZ = new HZ(ZZ)), QZ = QZ ? QZ.length ? QZ.map((ZZ => new GZ(ZZ.from, ZZ.to))) : [new GZ(0, 0)] : [new GZ(0, ZZ.length)], this.createParse(ZZ, fZ || [], QZ)
      }
      parse(ZZ, fZ, QZ) {
        let aZ = this.startParse(ZZ, fZ, QZ);
        for (;;) {
          let ZZ = aZ.advance();
          if (ZZ) return ZZ
        }
      }
    }
    class HZ {
      constructor(ZZ) {
        this.string = ZZ
      }
      get length() {
        return this.string.length
      }
      chunk(ZZ) {
        return this.string.slice(ZZ)
      }
      get lineChunks() {
        return !1
      }
      read(ZZ, fZ) {
        return this.string.slice(ZZ, fZ)
      }
    }
    new pZ({
      perNode: !0
    })
  },
  55137: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      c: () => CZ,
      f: () => rZ,
      j: () => IZ,
      l: () => MZ
    });
    var aZ = QZ(55134);
    let sZ = 0;
    class GZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.name = ZZ, this.set = fZ, this.base = QZ, this.modified = aZ, this.id = sZ++
      }
      toString() {
        let {
          name: ZZ
        } = this;
        for (let fZ of this.modified) fZ.name && (ZZ = `${fZ.name}(${ZZ})`);
        return ZZ
      }
      static define(ZZ, fZ) {
        let QZ = "string" == typeof ZZ ? ZZ : "?";
        if (ZZ instanceof GZ && (fZ = ZZ), null === fZ || void 0 === fZ ? void 0 : fZ.base) throw new Error("Can not derive from a modified tag");
        let aZ = new GZ(QZ, [], null, []);
        if (aZ.set.push(aZ), fZ)
          for (let sZ of fZ.set) aZ.set.push(sZ);
        return aZ
      }
      static defineModifier(ZZ) {
        let fZ = new yZ(ZZ);
        return ZZ => ZZ.modified.indexOf(fZ) > -1 ? ZZ : yZ.get(ZZ.base || ZZ, ZZ.modified.concat(fZ).sort(((ZZ, fZ) => ZZ.id - fZ.id)))
      }
    }
    let pZ = 0;
    class yZ {
      constructor(ZZ) {
        this.name = ZZ, this.instances = [], this.id = pZ++
      }
      static get(ZZ, fZ) {
        if (!fZ.length) return ZZ;
        let QZ = fZ[0].instances.find((QZ => {
          return QZ.base == ZZ && (aZ = fZ, sZ = QZ.modified, aZ.length == sZ.length && aZ.every(((ZZ, fZ) => ZZ == sZ[fZ])));
          var aZ, sZ
        }));
        if (QZ) return QZ;
        let aZ = [],
          sZ = new GZ(ZZ.name, aZ, ZZ, fZ);
        for (let GZ of fZ) GZ.instances.push(sZ);
        let pZ = function(ZZ) {
          let fZ = [
            []
          ];
          for (let QZ = 0; QZ < ZZ.length; QZ++)
            for (let aZ = 0, sZ = fZ.length; aZ < sZ; aZ++) fZ.push(fZ[aZ].concat(ZZ[QZ]));
          return fZ.sort(((ZZ, fZ) => fZ.length - ZZ.length))
        }(fZ);
        for (let GZ of ZZ.set)
          if (!GZ.modified.length)
            for (let ZZ of pZ) aZ.push(yZ.get(GZ, ZZ));
        return sZ
      }
    }

    function rZ(ZZ) {
      let fZ = Object.create(null);
      for (let QZ in ZZ) {
        let aZ = ZZ[QZ];
        Array.isArray(aZ) || (aZ = [aZ]);
        for (let ZZ of QZ.split(" "))
          if (ZZ) {
            let QZ = [],
              sZ = 2,
              GZ = ZZ;
            for (let fZ = 0;;) {
              if ("..." == GZ && fZ > 0 && fZ + 3 == ZZ.length) {
                sZ = 1;
                break
              }
              let aZ = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(GZ);
              if (!aZ) throw new RangeError("Invalid path: " + ZZ);
              if (QZ.push("*" == aZ[0] ? "" : '"' == aZ[0][0] ? JSON.parse(aZ[0]) : aZ[0]), fZ += aZ[0].length, fZ == ZZ.length) break;
              let pZ = ZZ[fZ++];
              if (fZ == ZZ.length && "!" == pZ) {
                sZ = 0;
                break
              }
              if ("/" != pZ) throw new RangeError("Invalid path: " + ZZ);
              GZ = ZZ.slice(fZ)
            }
            let pZ = QZ.length - 1,
              yZ = QZ[pZ];
            if (!yZ) throw new RangeError("Invalid path: " + ZZ);
            let rZ = new gZ(aZ, sZ, pZ > 0 ? QZ.slice(0, pZ) : null);
            fZ[yZ] = rZ.sort(fZ[yZ])
          }
      }
      return NZ.add(fZ)
    }
    const NZ = new aZ.e({
      combine(ZZ, fZ) {
        let QZ, aZ, sZ;
        for (; ZZ || fZ;) {
          if (!ZZ || fZ && ZZ.depth >= fZ.depth ? (sZ = fZ, fZ = fZ.next) : (sZ = ZZ, ZZ = ZZ.next), QZ && QZ.mode == sZ.mode && !sZ.context && !QZ.context) continue;
          let GZ = new gZ(sZ.tags, sZ.mode, sZ.context);
          QZ ? QZ.next = GZ : aZ = GZ, QZ = GZ
        }
        return aZ
      }
    });
    class gZ {
      constructor(ZZ, fZ, QZ, aZ) {
        this.tags = ZZ, this.mode = fZ, this.context = QZ, this.next = aZ
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(ZZ) {
        return !ZZ || ZZ.depth < this.depth ? (this.next = ZZ, this) : (ZZ.next = this.sort(ZZ.next), ZZ)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function IZ(ZZ, fZ) {
      let QZ = Object.create(null);
      for (let GZ of ZZ)
        if (Array.isArray(GZ.tag))
          for (let ZZ of GZ.tag) QZ[ZZ.id] = GZ.class;
        else QZ[GZ.tag.id] = GZ.class;
      let {
        scope: aZ,
        all: sZ = null
      } = fZ || {};
      return {
        style: ZZ => {
          let fZ = sZ;
          for (let aZ of ZZ)
            for (let ZZ of aZ.set) {
              let aZ = QZ[ZZ.id];
              if (aZ) {
                fZ = fZ ? fZ + " " + aZ : aZ;
                break
              }
            }
          return fZ
        },
        scope: aZ
      }
    }

    function CZ(ZZ, fZ, QZ) {
      let aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        sZ = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : ZZ.length,
        GZ = new KZ(aZ, Array.isArray(fZ) ? fZ : [fZ], QZ);
      GZ.highlightRange(ZZ.cursor(), aZ, sZ, "", GZ.highlighters), GZ.flush(sZ)
    }
    gZ.empty = new gZ([], 2, null);
    class KZ {
      constructor(ZZ, fZ, QZ) {
        this.at = ZZ, this.highlighters = fZ, this.span = QZ, this.class = ""
      }
      startSpan(ZZ, fZ) {
        fZ != this.class && (this.flush(ZZ), ZZ > this.at && (this.at = ZZ), this.class = fZ)
      }
      flush(ZZ) {
        ZZ > this.at && this.class && this.span(this.at, ZZ, this.class)
      }
      highlightRange(ZZ, fZ, QZ, sZ, GZ) {
        let {
          type: pZ,
          from: yZ,
          to: rZ
        } = ZZ;
        if (yZ >= QZ || rZ <= fZ) return;
        pZ.isTop && (GZ = this.highlighters.filter((ZZ => !ZZ.scope || ZZ.scope(pZ))));
        let IZ = sZ,
          CZ = function(ZZ) {
            let fZ = ZZ.type.prop(NZ);
            for (; fZ && fZ.context && !ZZ.matchContext(fZ.context);) fZ = fZ.next;
            return fZ || null
          }(ZZ) || gZ.empty,
          KZ = function(ZZ, fZ) {
            let QZ = null;
            for (let aZ of ZZ) {
              let ZZ = aZ.style(fZ);
              ZZ && (QZ = QZ ? QZ + " " + ZZ : ZZ)
            }
            return QZ
          }(GZ, CZ.tags);
        if (KZ && (IZ && (IZ += " "), IZ += KZ, 1 == CZ.mode && (sZ += (sZ ? " " : "") + KZ)), this.startSpan(Math.max(fZ, yZ), IZ), CZ.opaque) return;
        let vZ = ZZ.tree && ZZ.tree.prop(aZ.e.mounted);
        if (vZ && vZ.overlay) {
          let aZ = ZZ.node.enter(vZ.overlay[0].from + yZ, 1),
            pZ = this.highlighters.filter((ZZ => !ZZ.scope || ZZ.scope(vZ.tree.type))),
            NZ = ZZ.firstChild();
          for (let gZ = 0, CZ = yZ;; gZ++) {
            let KZ = gZ < vZ.overlay.length ? vZ.overlay[gZ] : null,
              uZ = KZ ? KZ.from + yZ : rZ,
              qZ = Math.max(fZ, CZ),
              zZ = Math.min(QZ, uZ);
            if (qZ < zZ && NZ)
              for (; ZZ.from < zZ && (this.highlightRange(ZZ, qZ, zZ, sZ, GZ), this.startSpan(Math.min(zZ, ZZ.to), IZ), !(ZZ.to >= uZ) && ZZ.nextSibling()););
            if (!KZ || uZ > QZ) break;
            CZ = KZ.to + yZ, CZ > fZ && (this.highlightRange(aZ.cursor(), Math.max(fZ, KZ.from + yZ), Math.min(QZ, CZ), "", pZ), this.startSpan(Math.min(QZ, CZ), IZ))
          }
          NZ && ZZ.parent()
        } else if (ZZ.firstChild()) {
          vZ && (sZ = "");
          do {
            if (!(ZZ.to <= fZ)) {
              if (ZZ.from >= QZ) break;
              this.highlightRange(ZZ, fZ, QZ, sZ, GZ), this.startSpan(Math.min(QZ, ZZ.to), IZ)
            }
          } while (ZZ.nextSibling());
          ZZ.parent()
        }
      }
    }
    const vZ = GZ.define,
      uZ = vZ(),
      qZ = vZ(),
      zZ = vZ(qZ),
      hZ = vZ(qZ),
      oZ = vZ(),
      nZ = vZ(oZ),
      JZ = vZ(oZ),
      cZ = vZ(),
      bZ = vZ(cZ),
      AZ = vZ(),
      WZ = vZ(),
      SZ = vZ(),
      LZ = vZ(SZ),
      eZ = vZ(),
      MZ = {
        comment: uZ,
        lineComment: vZ(uZ),
        blockComment: vZ(uZ),
        docComment: vZ(uZ),
        name: qZ,
        variableName: vZ(qZ),
        typeName: zZ,
        tagName: vZ(zZ),
        propertyName: hZ,
        attributeName: vZ(hZ),
        className: vZ(qZ),
        labelName: vZ(qZ),
        namespace: vZ(qZ),
        macroName: vZ(qZ),
        literal: oZ,
        string: nZ,
        docString: vZ(nZ),
        character: vZ(nZ),
        attributeValue: vZ(nZ),
        number: JZ,
        integer: vZ(JZ),
        float: vZ(JZ),
        bool: vZ(oZ),
        regexp: vZ(oZ),
        escape: vZ(oZ),
        color: vZ(oZ),
        url: vZ(oZ),
        keyword: AZ,
        self: vZ(AZ),
        null: vZ(AZ),
        atom: vZ(AZ),
        unit: vZ(AZ),
        modifier: vZ(AZ),
        operatorKeyword: vZ(AZ),
        controlKeyword: vZ(AZ),
        definitionKeyword: vZ(AZ),
        moduleKeyword: vZ(AZ),
        operator: WZ,
        derefOperator: vZ(WZ),
        arithmeticOperator: vZ(WZ),
        logicOperator: vZ(WZ),
        bitwiseOperator: vZ(WZ),
        compareOperator: vZ(WZ),
        updateOperator: vZ(WZ),
        definitionOperator: vZ(WZ),
        typeOperator: vZ(WZ),
        controlOperator: vZ(WZ),
        punctuation: SZ,
        separator: vZ(SZ),
        bracket: LZ,
        angleBracket: vZ(LZ),
        squareBracket: vZ(LZ),
        paren: vZ(LZ),
        brace: vZ(LZ),
        content: cZ,
        heading: bZ,
        heading1: vZ(bZ),
        heading2: vZ(bZ),
        heading3: vZ(bZ),
        heading4: vZ(bZ),
        heading5: vZ(bZ),
        heading6: vZ(bZ),
        contentSeparator: vZ(cZ),
        list: vZ(cZ),
        quote: vZ(cZ),
        emphasis: vZ(cZ),
        strong: vZ(cZ),
        link: vZ(cZ),
        monospace: vZ(cZ),
        strikethrough: vZ(cZ),
        inserted: vZ(),
        deleted: vZ(),
        changed: vZ(),
        invalid: vZ(),
        meta: eZ,
        documentMeta: vZ(eZ),
        annotation: vZ(eZ),
        processingInstruction: vZ(eZ),
        definition: GZ.defineModifier("definition"),
        constant: GZ.defineModifier("constant"),
        function: GZ.defineModifier("function"),
        standard: GZ.defineModifier("standard"),
        local: GZ.defineModifier("local"),
        special: GZ.defineModifier("special")
      };
    for (let XZ in MZ) {
      let ZZ = MZ[XZ];
      ZZ instanceof GZ && (ZZ.name = XZ)
    }
    IZ([{
      tag: MZ.link,
      class: "tok-link"
    }, {
      tag: MZ.heading,
      class: "tok-heading"
    }, {
      tag: MZ.emphasis,
      class: "tok-emphasis"
    }, {
      tag: MZ.strong,
      class: "tok-strong"
    }, {
      tag: MZ.keyword,
      class: "tok-keyword"
    }, {
      tag: MZ.atom,
      class: "tok-atom"
    }, {
      tag: MZ.bool,
      class: "tok-bool"
    }, {
      tag: MZ.url,
      class: "tok-url"
    }, {
      tag: MZ.labelName,
      class: "tok-labelName"
    }, {
      tag: MZ.inserted,
      class: "tok-inserted"
    }, {
      tag: MZ.deleted,
      class: "tok-deleted"
    }, {
      tag: MZ.literal,
      class: "tok-literal"
    }, {
      tag: MZ.string,
      class: "tok-string"
    }, {
      tag: MZ.number,
      class: "tok-number"
    }, {
      tag: [MZ.regexp, MZ.escape, MZ.special(MZ.string)],
      class: "tok-string2"
    }, {
      tag: MZ.variableName,
      class: "tok-variableName"
    }, {
      tag: MZ.local(MZ.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: MZ.definition(MZ.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: MZ.special(MZ.variableName),
      class: "tok-variableName2"
    }, {
      tag: MZ.definition(MZ.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: MZ.typeName,
      class: "tok-typeName"
    }, {
      tag: MZ.namespace,
      class: "tok-namespace"
    }, {
      tag: MZ.className,
      class: "tok-className"
    }, {
      tag: MZ.macroName,
      class: "tok-macroName"
    }, {
      tag: MZ.propertyName,
      class: "tok-propertyName"
    }, {
      tag: MZ.operator,
      class: "tok-operator"
    }, {
      tag: MZ.comment,
      class: "tok-comment"
    }, {
      tag: MZ.meta,
      class: "tok-meta"
    }, {
      tag: MZ.invalid,
      class: "tok-invalid"
    }, {
      tag: MZ.punctuation,
      class: "tok-punctuation"
    }])
  },
  55153: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => yZ.i,
      g: () => pZ.w,
      h: () => pZ.E,
      l: () => pZ.G,
      p: () => yZ.m,
      s: () => WQ,
      u: () => yZ.Q,
      y: () => yZ.lb
    });
    var aZ = QZ(1816),
      sZ = QZ(1809),
      GZ = QZ(74),
      pZ = QZ(55100),
      yZ = QZ(55104),
      rZ = QZ(55130),
      NZ = QZ(55134);

    function gZ(ZZ, fZ) {
      return QZ => {
        let {
          state: aZ,
          dispatch: sZ
        } = QZ;
        if (aZ.readOnly) return !1;
        let GZ = ZZ(fZ, aZ);
        return !!GZ && (sZ(aZ.update(GZ)), !0)
      }
    }
    const IZ = gZ(zZ, 0),
      CZ = gZ(qZ, 0),
      KZ = gZ(((ZZ, fZ) => qZ(ZZ, fZ, function(ZZ) {
        let fZ = [];
        for (let QZ of ZZ.selection.PC) {
          let aZ = ZZ.doc.lineAt(QZ.from),
            sZ = QZ.to <= aZ.to ? aZ : ZZ.doc.lineAt(QZ.to);
          sZ.from > aZ.from && sZ.from == QZ.to && (sZ = QZ.to == aZ.to + 1 ? aZ : ZZ.doc.lineAt(QZ.to - 1));
          let GZ = fZ.length - 1;
          GZ >= 0 && fZ[GZ].to > aZ.from ? fZ[GZ].to = sZ.to : fZ.push({
            from: aZ.from + /^\s*/.exec(aZ.text)[0].length,
            to: sZ.to
          })
        }
        return fZ
      }(fZ))), 0);

    function vZ(ZZ, fZ) {
      let QZ = ZZ.languageDataAt("commentTokens", fZ, 1);
      return QZ.length ? QZ[0] : {}
    }
    const uZ = 50;

    function qZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fZ.selection.PC,
        aZ = QZ.map((ZZ => vZ(fZ, ZZ.from).block));
      if (!aZ.every((ZZ => ZZ))) return null;
      let sZ = QZ.map(((ZZ, QZ) => function(ZZ, fZ, QZ, aZ) {
        let sZ, GZ, {
            open: pZ,
            close: yZ
          } = fZ,
          rZ = ZZ.sliceDoc(QZ - uZ, QZ),
          NZ = ZZ.sliceDoc(aZ, aZ + uZ),
          gZ = /\s*$/.exec(rZ)[0].length,
          IZ = /^\s*/.exec(NZ)[0].length,
          CZ = rZ.length - gZ;
        if (rZ.slice(CZ - pZ.length, CZ) == pZ && NZ.slice(IZ, IZ + yZ.length) == yZ) return {
          open: {
            pos: QZ - gZ,
            margin: gZ && 1
          },
          close: {
            pos: aZ + IZ,
            margin: IZ && 1
          }
        };
        aZ - QZ <= 2 * uZ ? sZ = GZ = ZZ.sliceDoc(QZ, aZ) : (sZ = ZZ.sliceDoc(QZ, QZ + uZ), GZ = ZZ.sliceDoc(aZ - uZ, aZ));
        let KZ = /^\s*/.exec(sZ)[0].length,
          vZ = /\s*$/.exec(GZ)[0].length,
          qZ = GZ.length - vZ - yZ.length;
        return sZ.slice(KZ, KZ + pZ.length) == pZ && GZ.slice(qZ, qZ + yZ.length) == yZ ? {
          open: {
            pos: QZ + KZ + pZ.length,
            margin: /\s/.test(sZ.charAt(KZ + pZ.length)) ? 1 : 0
          },
          close: {
            pos: aZ - vZ - yZ.length,
            margin: /\s/.test(GZ.charAt(qZ - 1)) ? 1 : 0
          }
        } : null
      }(fZ, aZ[QZ], ZZ.from, ZZ.to)));
      if (2 != ZZ && !sZ.every((ZZ => ZZ))) return {
        changes: fZ.changes(QZ.map(((ZZ, fZ) => sZ[fZ] ? [] : [{
          from: ZZ.from,
          insert: aZ[fZ].open + " "
        }, {
          from: ZZ.to,
          insert: " " + aZ[fZ].close
        }])))
      };
      if (1 != ZZ && sZ.some((ZZ => ZZ))) {
        let ZZ = [];
        for (let fZ, QZ = 0; QZ < sZ.length; QZ++)
          if (fZ = sZ[QZ]) {
            let sZ = aZ[QZ],
              {
                open: GZ,
                close: pZ
              } = fZ;
            ZZ.push({
              from: GZ.pos - sZ.open.length,
              to: GZ.pos + GZ.margin
            }, {
              from: pZ.pos - pZ.margin,
              to: pZ.pos + sZ.close.length
            })
          } return {
          changes: ZZ
        }
      }
      return null
    }

    function zZ(ZZ, fZ) {
      let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : fZ.selection.PC,
        aZ = [],
        sZ = -1;
      ZZ: for (let {
          from: GZ,
          to: pZ
        }
        of QZ) {
        let ZZ, QZ = aZ.length,
          yZ = 1e9;
        for (let rZ = GZ; rZ <= pZ;) {
          let QZ = fZ.doc.lineAt(rZ);
          if (void 0 == ZZ && (ZZ = vZ(fZ, QZ.from).line, !ZZ)) continue ZZ;
          if (QZ.from > sZ && (GZ == pZ || pZ > QZ.from)) {
            sZ = QZ.from;
            let fZ = /^\s*/.exec(QZ.text)[0].length,
              GZ = fZ == QZ.length,
              pZ = QZ.text.slice(fZ, fZ + ZZ.length) == ZZ ? fZ : -1;
            fZ < QZ.text.length && fZ < yZ && (yZ = fZ), aZ.push({
              line: QZ,
              comment: pZ,
              token: ZZ,
              indent: fZ,
              empty: GZ,
              single: !1
            })
          }
          rZ = QZ.to + 1
        }
        if (yZ < 1e9)
          for (let fZ = QZ; fZ < aZ.length; fZ++) aZ[fZ].indent < aZ[fZ].line.text.length && (aZ[fZ].indent = yZ);
        aZ.length == QZ + 1 && (aZ[QZ].single = !0)
      }
      if (2 != ZZ && aZ.some((ZZ => ZZ.comment < 0 && (!ZZ.empty || ZZ.single)))) {
        let ZZ = [];
        for (let {
            line: fZ,
            token: sZ,
            indent: GZ,
            empty: pZ,
            single: yZ
          }
          of aZ) !yZ && pZ || ZZ.push({
          from: fZ.from + GZ,
          insert: sZ + " "
        });
        let QZ = fZ.changes(ZZ);
        return {
          changes: QZ,
          selection: fZ.selection.map(QZ, 1)
        }
      }
      if (1 != ZZ && aZ.some((ZZ => ZZ.comment >= 0))) {
        let ZZ = [];
        for (let {
            line: fZ,
            comment: QZ,
            token: sZ
          }
          of aZ)
          if (QZ >= 0) {
            let aZ = fZ.from + QZ,
              GZ = aZ + sZ.length;
            " " == fZ.text[GZ - fZ.from] && GZ++, ZZ.push({
              from: aZ,
              to: GZ
            })
          } return {
          changes: ZZ
        }
      }
      return null
    }
    const hZ = pZ.e.define(),
      oZ = pZ.e.define(),
      nZ = pZ.q.define(),
      JZ = pZ.q.define({
        combine: ZZ => (0, pZ.O)(ZZ, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (ZZ, fZ) => fZ
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (ZZ, fZ) => (QZ, aZ) => ZZ(QZ, aZ) || fZ(QZ, aZ)
        })
      }),
      cZ = pZ.G.define({
        create: () => kZ.empty,
        update(ZZ, fZ) {
          let QZ = fZ.state.facet(JZ),
            aZ = fZ.annotation(hZ);
          if (aZ) {
            let sZ = eZ.fromTransaction(fZ, aZ.selection),
              GZ = aZ.side,
              pZ = 0 == GZ ? ZZ.undone : ZZ.done;
            return pZ = sZ ? MZ(pZ, pZ.length, QZ.minDepth, sZ) : tZ(pZ, fZ.startState.selection), new kZ(0 == GZ ? aZ.rest : pZ, 0 == GZ ? pZ : aZ.rest)
          }
          let sZ = fZ.annotation(oZ);
          if ("full" != sZ && "before" != sZ || (ZZ = ZZ.isolate()), !1 === fZ.annotation(pZ.K.addToHistory)) return fZ.changes.empty ? ZZ : ZZ.addMapping(fZ.changes.desc);
          let GZ = eZ.fromTransaction(fZ),
            yZ = fZ.annotation(pZ.K.time),
            rZ = fZ.annotation(pZ.K.userEvent);
          return GZ ? ZZ = ZZ.addChanges(GZ, yZ, rZ, QZ, fZ) : fZ.selection && (ZZ = ZZ.addSelection(fZ.startState.selection, yZ, rZ, QZ.newGroupDelay)), "full" != sZ && "after" != sZ || (ZZ = ZZ.isolate()), ZZ
        },
        toJSON: ZZ => ({
          done: ZZ.done.map((ZZ => ZZ.toJSON())),
          undone: ZZ.undone.map((ZZ => ZZ.toJSON()))
        }),
        fromJSON: ZZ => new kZ(ZZ.done.map(eZ.fromJSON), ZZ.undone.map(eZ.fromJSON))
      });

    function bZ(ZZ, fZ) {
      return function(QZ) {
        let {
          state: aZ,
          dispatch: sZ
        } = QZ;
        if (!fZ && aZ.readOnly) return !1;
        let GZ = aZ.field(cZ, !1);
        if (!GZ) return !1;
        let pZ = GZ.pop(ZZ, aZ, fZ);
        return !!pZ && (sZ(pZ), !0)
      }
    }
    const AZ = bZ(0, !1),
      WZ = bZ(1, !1),
      SZ = bZ(0, !0),
      LZ = bZ(1, !0);
    class eZ {
      constructor(ZZ, fZ, QZ, aZ, sZ) {
        this.changes = ZZ, this.effects = fZ, this.mapped = QZ, this.startSelection = aZ, this.selectionsAfter = sZ
      }
      setSelAfter(ZZ) {
        return new eZ(this.changes, this.effects, this.mapped, this.startSelection, ZZ)
      }
      toJSON() {
        var ZZ, fZ, QZ;
        return {
          changes: null === (ZZ = this.changes) || void 0 === ZZ ? void 0 : ZZ.toJSON(),
          mapped: null === (fZ = this.mapped) || void 0 === fZ ? void 0 : fZ.toJSON(),
          startSelection: null === (QZ = this.startSelection) || void 0 === QZ ? void 0 : QZ.toJSON(),
          selectionsAfter: this.selectionsAfter.map((ZZ => ZZ.toJSON()))
        }
      }
      static fromJSON(ZZ) {
        return new eZ(ZZ.changes && pZ.ChangeSet.fromJSON(ZZ.changes), [], ZZ.mapped && pZ.g.fromJSON(ZZ.mapped), ZZ.startSelection && pZ.k.fromJSON(ZZ.startSelection), ZZ.selectionsAfter.map(pZ.k.fromJSON))
      }
      static fromTransaction(ZZ, fZ) {
        let QZ = dZ;
        for (let aZ of ZZ.startState.facet(nZ)) {
          let fZ = aZ(ZZ);
          fZ.length && (QZ = QZ.concat(fZ))
        }
        return !QZ.length && ZZ.changes.empty ? null : new eZ(ZZ.changes.invert(ZZ.startState.doc), QZ, void 0, fZ || ZZ.startState.selection, dZ)
      }
      static selection(ZZ) {
        return new eZ(void 0, dZ, void 0, void 0, ZZ)
      }
    }

    function MZ(ZZ, fZ, QZ, aZ) {
      let sZ = fZ + 1 > QZ + 20 ? fZ - QZ - 1 : 0,
        GZ = ZZ.slice(sZ, fZ);
      return GZ.push(aZ), GZ
    }

    function XZ(ZZ, fZ) {
      return ZZ.length ? fZ.length ? ZZ.concat(fZ) : ZZ : fZ
    }
    const dZ = [],
      EZ = 200;

    function tZ(ZZ, fZ) {
      if (ZZ.length) {
        let QZ = ZZ[ZZ.length - 1],
          aZ = QZ.selectionsAfter.slice(Math.max(0, QZ.selectionsAfter.length - EZ));
        return aZ.length && aZ[aZ.length - 1].eq(fZ) ? ZZ : (aZ.push(fZ), MZ(ZZ, ZZ.length - 1, 1e9, QZ.setSelAfter(aZ)))
      }
      return [eZ.selection([fZ])]
    }

    function iZ(ZZ) {
      let fZ = ZZ[ZZ.length - 1],
        QZ = ZZ.slice();
      return QZ[ZZ.length - 1] = fZ.setSelAfter(fZ.selectionsAfter.slice(0, fZ.selectionsAfter.length - 1)), QZ
    }

    function HZ(ZZ, fZ) {
      if (!ZZ.length) return ZZ;
      let QZ = ZZ.length,
        aZ = dZ;
      for (; QZ;) {
        let sZ = PZ(ZZ[QZ - 1], fZ, aZ);
        if (sZ.changes && !sZ.changes.empty || sZ.effects.length) {
          let fZ = ZZ.slice(0, QZ);
          return fZ[QZ - 1] = sZ, fZ
        }
        fZ = sZ.mapped, QZ--, aZ = sZ.selectionsAfter
      }
      return aZ.length ? [eZ.selection(aZ)] : dZ
    }

    function PZ(ZZ, fZ, QZ) {
      let aZ = XZ(ZZ.selectionsAfter.length ? ZZ.selectionsAfter.map((ZZ => ZZ.map(fZ))) : dZ, QZ);
      if (!ZZ.changes) return eZ.selection(aZ);
      let sZ = ZZ.changes.map(fZ),
        GZ = fZ.mapDesc(ZZ.changes, !0),
        yZ = ZZ.mapped ? ZZ.mapped.composeDesc(GZ) : GZ;
      return new eZ(sZ, pZ.E.mapEffects(ZZ.effects, fZ), yZ, ZZ.startSelection.map(GZ), aZ)
    }
    const UZ = /^(input\.type|delete)($|\.)/;
    class kZ {
      constructor(ZZ, fZ) {
        let QZ = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          aZ = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = ZZ, this.undone = fZ, this.prevTime = QZ, this.prevUserEvent = aZ
      }
      isolate() {
        return this.prevTime ? new kZ(this.done, this.undone) : this
      }
      addChanges(ZZ, fZ, QZ, aZ, sZ) {
        let GZ = this.done,
          yZ = GZ[GZ.length - 1];
        return GZ = yZ && yZ.changes && !yZ.changes.empty && ZZ.changes && (!QZ || UZ.test(QZ)) && (!yZ.selectionsAfter.length && fZ - this.prevTime < aZ.newGroupDelay && aZ.joinToEvent(sZ, function(ZZ, fZ) {
          let QZ = [],
            aZ = !1;
          return ZZ.iterChangedRanges(((ZZ, fZ) => QZ.push(ZZ, fZ))), fZ.iterChangedRanges(((ZZ, fZ, sZ, GZ) => {
            for (let pZ = 0; pZ < QZ.length;) {
              let ZZ = QZ[pZ++],
                fZ = QZ[pZ++];
              GZ >= ZZ && sZ <= fZ && (aZ = !0)
            }
          })), aZ
        }(yZ.changes, ZZ.changes)) || "input.type.compose" == QZ) ? MZ(GZ, GZ.length - 1, aZ.minDepth, new eZ(ZZ.changes.compose(yZ.changes), XZ(pZ.E.mapEffects(ZZ.effects, yZ.changes), yZ.effects), yZ.mapped, yZ.startSelection, dZ)) : MZ(GZ, GZ.length, aZ.minDepth, ZZ), new kZ(GZ, dZ, fZ, QZ)
      }
      addSelection(ZZ, fZ, QZ, aZ) {
        let sZ = this.done.length ? this.done[this.done.length - 1].selectionsAfter : dZ;
        return sZ.length > 0 && fZ - this.prevTime < aZ && QZ == this.prevUserEvent && QZ && /^select($|\.)/.test(QZ) && (GZ = sZ[sZ.length - 1], pZ = ZZ, GZ.PC.length == pZ.PC.length && 0 === GZ.PC.filter(((ZZ, fZ) => ZZ.empty != pZ.PC[fZ].empty)).length) ? this : new kZ(tZ(this.done, ZZ), this.undone, fZ, QZ);
        var GZ, pZ
      }
      addMapping(ZZ) {
        return new kZ(HZ(this.done, ZZ), HZ(this.undone, ZZ), this.prevTime, this.prevUserEvent)
      }
      pop(ZZ, fZ, QZ) {
        let aZ = 0 == ZZ ? this.done : this.undone;
        if (0 == aZ.length) return null;
        let sZ = aZ[aZ.length - 1],
          GZ = sZ.selectionsAfter[0] || (sZ.startSelection ? sZ.startSelection.map(sZ.changes.invertedDesc, 1) : fZ.selection);
        if (QZ && sZ.selectionsAfter.length) return fZ.update({
          selection: sZ.selectionsAfter[sZ.selectionsAfter.length - 1],
          annotations: hZ.of({
            side: ZZ,
            rest: iZ(aZ),
            selection: GZ
          }),
          userEvent: 0 == ZZ ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (sZ.changes) {
          let QZ = 1 == aZ.length ? dZ : aZ.slice(0, aZ.length - 1);
          return sZ.mapped && (QZ = HZ(QZ, sZ.mapped)), fZ.update({
            changes: sZ.changes,
            selection: sZ.startSelection,
            effects: sZ.effects,
            annotations: hZ.of({
              side: ZZ,
              rest: QZ,
              selection: GZ
            }),
            filter: !1,
            userEvent: 0 == ZZ ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    kZ.empty = new kZ(dZ, dZ);
    const VZ = [{
      key: "Mod-z",
      run: AZ,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: WZ,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: WZ,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: SZ,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: LZ,
      preventDefault: !0
    }];

    function DZ(ZZ, fZ) {
      return pZ.k.create(ZZ.PC.map(fZ), ZZ.mainIndex)
    }

    function YZ(ZZ, fZ) {
      return ZZ.update({
        selection: fZ,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function OZ(ZZ, fZ) {
      let {
        state: QZ,
        dispatch: aZ
      } = ZZ, sZ = DZ(QZ.selection, fZ);
      return !sZ.eq(QZ.selection, !0) && (aZ(YZ(QZ, sZ)), !0)
    }

    function FZ(ZZ, fZ) {
      return pZ.k.cursor(fZ ? ZZ.to : ZZ.from)
    }

    function TZ(ZZ, fZ) {
      return OZ(ZZ, (QZ => QZ.empty ? ZZ.moveByChar(QZ, fZ) : FZ(QZ, fZ)))
    }

    function RZ(ZZ) {
      return ZZ.textDirectionAt(ZZ.state.selection.main.head) == yZ.g.LTR
    }
    const mZ = ZZ => TZ(ZZ, !RZ(ZZ)),
      lZ = ZZ => TZ(ZZ, RZ(ZZ));

    function xZ(ZZ, fZ) {
      return OZ(ZZ, (QZ => QZ.empty ? ZZ.moveByGroup(QZ, fZ) : FZ(QZ, fZ)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function wZ(ZZ, fZ, QZ) {
      if (fZ.type.prop(QZ)) return !0;
      let aZ = fZ.to - fZ.from;
      return aZ && (aZ > 2 || /[^\s,.;:]/.test(ZZ.sliceDoc(fZ.from, fZ.to))) || fZ.firstChild
    }

    function jZ(ZZ, fZ, QZ) {
      let aZ, sZ, GZ = (0, rZ.gb)(ZZ).resolveInner(fZ.head),
        yZ = QZ ? NZ.e.closedBy : NZ.e.openedBy;
      for (let pZ = fZ.head;;) {
        let fZ = QZ ? GZ.childAfter(pZ) : GZ.childBefore(pZ);
        if (!fZ) break;
        wZ(ZZ, fZ, yZ) ? GZ = fZ : pZ = QZ ? fZ.to : fZ.from
      }
      return sZ = GZ.type.prop(yZ) && (aZ = QZ ? (0, rZ._)(ZZ, GZ.from, 1) : (0, rZ._)(ZZ, GZ.to, -1)) && aZ.matched ? QZ ? aZ.end.to : aZ.end.from : QZ ? GZ.to : GZ.from, pZ.k.cursor(sZ, QZ ? -1 : 1)
    }

    function BZ(ZZ, fZ) {
      return OZ(ZZ, (QZ => {
        if (!QZ.empty) return FZ(QZ, fZ);
        let aZ = ZZ.moveVertically(QZ, fZ);
        return aZ.head != QZ.head ? aZ : ZZ.moveToLineBoundary(QZ, fZ)
      }))
    }
    const Zf = ZZ => BZ(ZZ, !1),
      ff = ZZ => BZ(ZZ, !0);

    function Qf(ZZ) {
      let fZ, QZ = ZZ.scrollDOM.clientHeight < ZZ.scrollDOM.scrollHeight - 2,
        aZ = 0,
        sZ = 0;
      if (QZ) {
        for (let fZ of ZZ.state.facet(yZ.i.scrollMargins)) {
          let QZ = fZ(ZZ);
          (null === QZ || void 0 === QZ ? void 0 : QZ.top) && (aZ = Math.max(null === QZ || void 0 === QZ ? void 0 : QZ.top, aZ)), (null === QZ || void 0 === QZ ? void 0 : QZ.bottom) && (sZ = Math.max(null === QZ || void 0 === QZ ? void 0 : QZ.bottom, sZ))
        }
        fZ = ZZ.scrollDOM.clientHeight - aZ - sZ
      } else fZ = (ZZ.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: aZ,
        marginBottom: sZ,
        selfScroll: QZ,
        height: Math.max(ZZ.defaultLineHeight, fZ - 5)
      }
    }

    function af(ZZ, fZ) {
      let QZ, aZ = Qf(ZZ),
        {
          state: sZ
        } = ZZ,
        GZ = DZ(sZ.selection, (QZ => QZ.empty ? ZZ.moveVertically(QZ, fZ, aZ.height) : FZ(QZ, fZ)));
      if (GZ.eq(sZ.selection)) return !1;
      if (aZ.selfScroll) {
        let fZ = ZZ.coordsAtPos(sZ.selection.main.head),
          pZ = ZZ.scrollDOM.getBoundingClientRect(),
          rZ = pZ.top + aZ.marginTop,
          NZ = pZ.bottom - aZ.marginBottom;
        fZ && fZ.top > rZ && fZ.bottom < NZ && (QZ = yZ.i.scrollIntoView(GZ.main.head, {
          y: "start",
          yMargin: fZ.top - rZ
        }))
      }
      return ZZ.dispatch(YZ(sZ, GZ), {
        effects: QZ
      }), !0
    }
    const sf = ZZ => af(ZZ, !1),
      Gf = ZZ => af(ZZ, !0);

    function pf(ZZ, fZ, QZ) {
      let aZ = ZZ.lineBlockAt(fZ.head),
        sZ = ZZ.moveToLineBoundary(fZ, QZ);
      if (sZ.head == fZ.head && sZ.head != (QZ ? aZ.to : aZ.from) && (sZ = ZZ.moveToLineBoundary(fZ, QZ, !1)), !QZ && sZ.head == aZ.from && aZ.length) {
        let QZ = /^\s*/.exec(ZZ.state.sliceDoc(aZ.from, Math.min(aZ.from + 100, aZ.to)))[0].length;
        QZ && fZ.head != aZ.from + QZ && (sZ = pZ.k.cursor(aZ.from + QZ))
      }
      return sZ
    }

    function yf(ZZ, fZ, QZ) {
      let aZ = !1,
        sZ = DZ(ZZ.selection, (fZ => {
          let sZ = (0, rZ._)(ZZ, fZ.head, -1) || (0, rZ._)(ZZ, fZ.head, 1) || fZ.head > 0 && (0, rZ._)(ZZ, fZ.head - 1, 1) || fZ.head < ZZ.doc.length && (0, rZ._)(ZZ, fZ.head + 1, -1);
          if (!sZ || !sZ.end) return fZ;
          aZ = !0;
          let GZ = sZ.start.from == fZ.head ? sZ.end.to : sZ.end.from;
          return QZ ? pZ.k.range(fZ.anchor, GZ) : pZ.k.cursor(GZ)
        }));
      return !!aZ && (fZ(YZ(ZZ, sZ)), !0)
    }

    function rf(ZZ, fZ) {
      let QZ = DZ(ZZ.state.selection, (ZZ => {
        let QZ = fZ(ZZ);
        return pZ.k.range(ZZ.anchor, QZ.head, QZ.goalColumn, QZ.bidiLevel || void 0, QZ.assoc)
      }));
      return !QZ.eq(ZZ.state.selection) && (ZZ.dispatch(YZ(ZZ.state, QZ)), !0)
    }

    function Nf(ZZ, fZ) {
      return rf(ZZ, (QZ => ZZ.moveByChar(QZ, fZ)))
    }
    const gf = ZZ => Nf(ZZ, !RZ(ZZ)),
      If = ZZ => Nf(ZZ, RZ(ZZ));

    function Cf(ZZ, fZ) {
      return rf(ZZ, (QZ => ZZ.moveByGroup(QZ, fZ)))
    }

    function Kf(ZZ, fZ) {
      return rf(ZZ, (QZ => ZZ.moveVertically(QZ, fZ)))
    }
    const vf = ZZ => Kf(ZZ, !1),
      uf = ZZ => Kf(ZZ, !0);

    function qf(ZZ, fZ) {
      return rf(ZZ, (QZ => ZZ.moveVertically(QZ, fZ, Qf(ZZ).height)))
    }
    const zf = ZZ => qf(ZZ, !1),
      hf = ZZ => qf(ZZ, !0),
      of = ZZ => {
        let {
          state: fZ,
          dispatch: QZ
        } = ZZ;
        return QZ(YZ(fZ, {
          anchor: 0
        })), !0
      },
      nf = ZZ => {
        let {
          state: fZ,
          dispatch: QZ
        } = ZZ;
        return QZ(YZ(fZ, {
          anchor: fZ.doc.length
        })), !0
      },
      Jf = ZZ => {
        let {
          state: fZ,
          dispatch: QZ
        } = ZZ;
        return QZ(YZ(fZ, {
          anchor: fZ.selection.main.anchor,
          head: 0
        })), !0
      },
      bf = ZZ => {
        let {
          state: fZ,
          dispatch: QZ
        } = ZZ;
        return QZ(YZ(fZ, {
          anchor: fZ.selection.main.anchor,
          head: fZ.doc.length
        })), !0
      };

    function Af(ZZ, fZ) {
      let {
        state: QZ
      } = ZZ, aZ = QZ.selection, sZ = QZ.selection.PC.slice();
      for (let GZ of QZ.selection.PC) {
        let aZ = QZ.doc.lineAt(GZ.head);
        if (fZ ? aZ.to < ZZ.state.doc.length : aZ.from > 0)
          for (let QZ = GZ;;) {
            let GZ = ZZ.moveVertically(QZ, fZ);
            if (GZ.head < aZ.from || GZ.head > aZ.to) {
              sZ.some((ZZ => ZZ.head == GZ.head)) || sZ.push(GZ);
              break
            }
            if (GZ.head == QZ.head) break;
            QZ = GZ
          }
      }
      return sZ.length != aZ.PC.length && (ZZ.dispatch(YZ(QZ, pZ.k.create(sZ, sZ.length - 1))), !0)
    }

    function Wf(ZZ, fZ) {
      if (ZZ.state.readOnly) return !1;
      let QZ = "delete.selection",
        {
          state: aZ
        } = ZZ,
        sZ = aZ.changeByRange((aZ => {
          let {
            from: sZ,
            to: GZ
          } = aZ;
          if (sZ == GZ) {
            let pZ = fZ(aZ);
            pZ < sZ ? (QZ = "delete.backward", pZ = Sf(ZZ, pZ, !1)) : pZ > sZ && (QZ = "delete.forward", pZ = Sf(ZZ, pZ, !0)), sZ = Math.min(sZ, pZ), GZ = Math.max(GZ, pZ)
          } else sZ = Sf(ZZ, sZ, !1), GZ = Sf(ZZ, GZ, !0);
          return sZ == GZ ? {
            range: aZ
          } : {
            changes: {
              from: sZ,
              to: GZ
            },
            range: pZ.k.cursor(sZ, sZ < aZ.head ? -1 : 1)
          }
        }));
      return !sZ.changes.empty && (ZZ.dispatch(aZ.update(sZ, {
        scrollIntoView: !0,
        userEvent: QZ,
        effects: "delete.selection" == QZ ? yZ.i.announce.of(aZ.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function Sf(ZZ, fZ, QZ) {
      if (ZZ instanceof yZ.i)
        for (let aZ of ZZ.state.facet(yZ.i.atomicRanges).map((fZ => fZ(ZZ)))) aZ.between(fZ, fZ, ((ZZ, aZ) => {
          ZZ < fZ && aZ > fZ && (fZ = QZ ? aZ : ZZ)
        }));
      return fZ
    }
    const Lf = (ZZ, fZ, QZ) => Wf(ZZ, (aZ => {
        let sZ, GZ, yZ = aZ.from,
          {
            state: NZ
          } = ZZ,
          gZ = NZ.doc.lineAt(yZ);
        if (QZ && !fZ && yZ > gZ.from && yZ < gZ.from + 200 && !/[^ \t]/.test(sZ = gZ.text.slice(0, yZ - gZ.from))) {
          if ("\t" == sZ[sZ.length - 1]) return yZ - 1;
          let ZZ = (0, pZ.S)(sZ, NZ.tabSize) % (0, rZ.M)(NZ) || (0, rZ.M)(NZ);
          for (let fZ = 0; fZ < ZZ && " " == sZ[sZ.length - 1 - fZ]; fZ++) yZ--;
          GZ = yZ
        } else GZ = (0, pZ.T)(gZ.text, yZ - gZ.from, fZ, fZ) + gZ.from, GZ == yZ && gZ.number != (fZ ? NZ.doc.lines : 1) ? GZ += fZ ? 1 : -1 : !fZ && /[\ufe00-\ufe0f]/.test(gZ.text.slice(GZ - gZ.from, yZ - gZ.from)) && (GZ = (0, pZ.T)(gZ.text, GZ - gZ.from, !1, !1) + gZ.from);
        return GZ
      })),
      ef = ZZ => Lf(ZZ, !1, !0),
      Mf = ZZ => Lf(ZZ, !0, !1),
      Xf = (ZZ, fZ) => Wf(ZZ, (QZ => {
        let aZ = QZ.head,
          {
            state: sZ
          } = ZZ,
          GZ = sZ.doc.lineAt(aZ),
          yZ = sZ.charCategorizer(aZ);
        for (let ZZ = null;;) {
          if (aZ == (fZ ? GZ.to : GZ.from)) {
            aZ == QZ.head && GZ.number != (fZ ? sZ.doc.lines : 1) && (aZ += fZ ? 1 : -1);
            break
          }
          let rZ = (0, pZ.T)(GZ.text, aZ - GZ.from, fZ) + GZ.from,
            NZ = GZ.text.slice(Math.min(aZ, rZ) - GZ.from, Math.max(aZ, rZ) - GZ.from),
            gZ = yZ(NZ);
          if (null != ZZ && gZ != ZZ) break;
          " " == NZ && aZ == QZ.head || (ZZ = gZ), aZ = rZ
        }
        return aZ
      })),
      df = ZZ => Xf(ZZ, !1);

    function Ef(ZZ) {
      let fZ = [],
        QZ = -1;
      for (let aZ of ZZ.selection.PC) {
        let sZ = ZZ.doc.lineAt(aZ.from),
          GZ = ZZ.doc.lineAt(aZ.to);
        if (aZ.empty || aZ.to != GZ.from || (GZ = ZZ.doc.lineAt(aZ.to - 1)), QZ >= sZ.number) {
          let ZZ = fZ[fZ.length - 1];
          ZZ.to = GZ.to, ZZ.PC.push(aZ)
        } else fZ.push({
          from: sZ.from,
          to: GZ.to,
          PC: [aZ]
        });
        QZ = GZ.number + 1
      }
      return fZ
    }

    function tf(ZZ, fZ, QZ) {
      if (ZZ.readOnly) return !1;
      let aZ = [],
        sZ = [];
      for (let GZ of Ef(ZZ)) {
        if (QZ ? GZ.to == ZZ.doc.length : 0 == GZ.from) continue;
        let fZ = ZZ.doc.lineAt(QZ ? GZ.to + 1 : GZ.from - 1),
          yZ = fZ.length + 1;
        if (QZ) {
          aZ.push({
            from: GZ.to,
            to: fZ.to
          }, {
            from: GZ.from,
            insert: fZ.text + ZZ.lineBreak
          });
          for (let fZ of GZ.PC) sZ.push(pZ.k.range(Math.min(ZZ.doc.length, fZ.anchor + yZ), Math.min(ZZ.doc.length, fZ.head + yZ)))
        } else {
          aZ.push({
            from: fZ.from,
            to: GZ.from
          }, {
            from: GZ.to,
            insert: ZZ.lineBreak + fZ.text
          });
          for (let ZZ of GZ.PC) sZ.push(pZ.k.range(ZZ.anchor - yZ, ZZ.head - yZ))
        }
      }
      return !!aZ.length && (fZ(ZZ.update({
        changes: aZ,
        scrollIntoView: !0,
        selection: pZ.k.create(sZ, ZZ.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function Hf(ZZ, fZ, QZ) {
      if (ZZ.readOnly) return !1;
      let aZ = [];
      for (let GZ of Ef(ZZ)) QZ ? aZ.push({
        from: GZ.from,
        insert: ZZ.doc.slice(GZ.from, GZ.to) + ZZ.lineBreak
      }) : aZ.push({
        from: GZ.to,
        insert: ZZ.lineBreak + ZZ.doc.slice(GZ.from, GZ.to)
      });
      let sZ = ZZ.changes(aZ);
      return fZ(ZZ.update({
        changes: sZ,
        selection: ZZ.selection.map(sZ, QZ ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Pf = Uf(!1);

    function Uf(ZZ) {
      return fZ => {
        let {
          state: QZ,
          dispatch: aZ
        } = fZ;
        if (QZ.readOnly) return !1;
        let sZ = QZ.changeByRange((fZ => {
          let {
            from: aZ,
            to: sZ
          } = fZ, GZ = QZ.doc.lineAt(aZ), yZ = !ZZ && aZ == sZ && function(ZZ, fZ) {
            if (/\(\)|\[\]|\{\}/.test(ZZ.sliceDoc(fZ - 1, fZ + 1))) return {
              from: fZ,
              to: fZ
            };
            let QZ, aZ = (0, rZ.gb)(ZZ).resolveInner(fZ),
              sZ = aZ.childBefore(fZ),
              GZ = aZ.childAfter(fZ);
            return sZ && GZ && sZ.to <= fZ && GZ.from >= fZ && (QZ = sZ.type.prop(NZ.e.closedBy)) && QZ.indexOf(GZ.name) > -1 && ZZ.doc.lineAt(sZ.to).from == ZZ.doc.lineAt(GZ.from).from && !/\S/.test(ZZ.sliceDoc(sZ.to, GZ.from)) ? {
              from: sZ.to,
              to: GZ.from
            } : null
          }(QZ, aZ);
          ZZ && (aZ = sZ = (sZ <= GZ.to ? GZ : QZ.doc.lineAt(sZ)).to);
          let gZ = new rZ.e(QZ, {
              simulateBreak: aZ,
              simulateDoubleBreak: !!yZ
            }),
            IZ = (0, rZ.N)(gZ, aZ);
          for (null == IZ && (IZ = (0, pZ.S)(/^\s*/.exec(QZ.doc.lineAt(aZ).text)[0], QZ.tabSize)); sZ < GZ.to && /\s/.test(GZ.text[sZ - GZ.from]);) sZ++;
          yZ ? ({
            from: aZ,
            to: sZ
          } = yZ) : aZ > GZ.from && aZ < GZ.from + 100 && !/\S/.test(GZ.text.slice(0, aZ)) && (aZ = GZ.from);
          let CZ = ["", (0, rZ.W)(QZ, IZ)];
          return yZ && CZ.push((0, rZ.W)(QZ, gZ.lineIndent(GZ.from, -1))), {
            changes: {
              from: aZ,
              to: sZ,
              insert: pZ.H.of(CZ)
            },
            range: pZ.k.cursor(aZ + 1 + CZ[1].length)
          }
        }));
        return aZ(QZ.update(sZ, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function kf(ZZ, fZ) {
      let QZ = -1;
      return ZZ.changeByRange((aZ => {
        let sZ = [];
        for (let pZ = aZ.from; pZ <= aZ.to;) {
          let GZ = ZZ.doc.lineAt(pZ);
          GZ.number > QZ && (aZ.empty || aZ.to > GZ.from) && (fZ(GZ, sZ, aZ), QZ = GZ.number), pZ = GZ.to + 1
        }
        let GZ = ZZ.changes(sZ);
        return {
          changes: sZ,
          range: pZ.k.range(GZ.mapPos(aZ.anchor, 1), GZ.mapPos(aZ.head, 1))
        }
      }))
    }
    const Vf = ZZ => {
        let {
          state: fZ,
          dispatch: QZ
        } = ZZ;
        return !fZ.readOnly && (QZ(fZ.update(kf(fZ, ((ZZ, QZ) => {
          QZ.push({
            from: ZZ.from,
            insert: fZ.facet(rZ.Z)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Df = ZZ => {
        let {
          state: fZ,
          dispatch: QZ
        } = ZZ;
        return !fZ.readOnly && (QZ(fZ.update(kf(fZ, ((ZZ, QZ) => {
          let aZ = /^\s*/.exec(ZZ.text)[0];
          if (!aZ) return;
          let sZ = (0, pZ.S)(aZ, fZ.tabSize),
            GZ = 0,
            yZ = (0, rZ.W)(fZ, Math.max(0, sZ - (0, rZ.M)(fZ)));
          for (; GZ < aZ.length && GZ < yZ.length && aZ.charCodeAt(GZ) == yZ.charCodeAt(GZ);) GZ++;
          QZ.push({
            from: ZZ.from + GZ,
            to: ZZ.from + aZ.length,
            insert: yZ.slice(GZ)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Yf = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: ZZ => OZ(ZZ, (fZ => jZ(ZZ.state, fZ, !RZ(ZZ)))),
        shift: ZZ => rf(ZZ, (fZ => jZ(ZZ.state, fZ, !RZ(ZZ))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: ZZ => OZ(ZZ, (fZ => jZ(ZZ.state, fZ, RZ(ZZ)))),
        shift: ZZ => rf(ZZ, (fZ => jZ(ZZ.state, fZ, RZ(ZZ))))
      }, {
        key: "Alt-ArrowUp",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ;
          return tf(fZ, QZ, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ;
          return Hf(fZ, QZ, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ;
          return tf(fZ, QZ, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ;
          return Hf(fZ, QZ, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: ZZ => Af(ZZ, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: ZZ => Af(ZZ, !0)
      }, {
        key: "Escape",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ, aZ = fZ.selection, sZ = null;
          return aZ.PC.length > 1 ? sZ = pZ.k.create([aZ.main]) : aZ.main.empty || (sZ = pZ.k.create([pZ.k.cursor(aZ.main.head)])), !!sZ && (QZ(YZ(fZ, sZ)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: Uf(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ, aZ = Ef(fZ).map((ZZ => {
            let {
              from: QZ,
              to: aZ
            } = ZZ;
            return pZ.k.range(QZ, Math.min(aZ + 1, fZ.doc.length))
          }));
          return QZ(fZ.update({
            selection: pZ.k.create(aZ),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ, aZ = DZ(fZ.selection, (ZZ => {
            let QZ = (0, rZ.gb)(fZ),
              aZ = QZ.resolveStack(ZZ.from, 1);
            if (ZZ.empty) {
              let fZ = QZ.resolveStack(ZZ.from, -1);
              fZ.node.from >= aZ.node.from && fZ.node.to <= aZ.node.to && (aZ = fZ)
            }
            for (let fZ = aZ; fZ; fZ = fZ.next) {
              let {
                node: QZ
              } = fZ;
              if ((QZ.from < ZZ.from && QZ.to >= ZZ.to || QZ.to > ZZ.to && QZ.from <= ZZ.from) && fZ.next) return pZ.k.range(QZ.to, QZ.from)
            }
            return ZZ
          }));
          return !aZ.eq(fZ.selection) && (QZ(YZ(fZ, aZ)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Df
      }, {
        key: "Mod-]",
        run: Vf
      }, {
        key: "Mod-Alt-\\",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ;
          if (fZ.readOnly) return !1;
          let aZ = Object.create(null),
            sZ = new rZ.e(fZ, {
              overrideIndentation: ZZ => {
                let fZ = aZ[ZZ];
                return null == fZ ? -1 : fZ
              }
            }),
            GZ = kf(fZ, ((ZZ, QZ, GZ) => {
              let pZ = (0, rZ.N)(sZ, ZZ.from);
              if (null == pZ) return;
              /\S/.test(ZZ.text) || (pZ = 0);
              let yZ = /^\s*/.exec(ZZ.text)[0],
                NZ = (0, rZ.W)(fZ, pZ);
              (yZ != NZ || GZ.from < ZZ.from + yZ.length) && (aZ[ZZ.from] = pZ, QZ.push({
                from: ZZ.from,
                to: ZZ.from + yZ.length,
                insert: NZ
              }))
            }));
          return GZ.changes.empty || QZ(fZ.update(GZ, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: ZZ => {
          if (ZZ.state.readOnly) return !1;
          let {
            state: fZ
          } = ZZ, QZ = fZ.changes(Ef(fZ).map((ZZ => {
            let {
              from: QZ,
              to: aZ
            } = ZZ;
            return QZ > 0 ? QZ-- : aZ < fZ.doc.length && aZ++, {
              from: QZ,
              to: aZ
            }
          }))), aZ = DZ(fZ.selection, (fZ => {
            let QZ;
            if (ZZ.lineWrapping) {
              let aZ = ZZ.lineBlockAt(fZ.head),
                sZ = ZZ.coordsAtPos(fZ.head, fZ.assoc || 1);
              sZ && (QZ = aZ.bottom + ZZ.documentTop - sZ.bottom + ZZ.defaultLineHeight / 2)
            }
            return ZZ.moveVertically(fZ, !0, QZ)
          })).map(QZ);
          return ZZ.dispatch({
            changes: QZ,
            selection: aZ,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ;
          return yf(fZ, QZ, !1)
        }
      }, {
        key: "Mod-/",
        run: ZZ => {
          let {
            state: fZ
          } = ZZ, QZ = fZ.doc.lineAt(fZ.selection.main.from), aZ = vZ(ZZ.state, QZ.from);
          return aZ.line ? IZ(ZZ) : !!aZ.block && KZ(ZZ)
        }
      }, {
        key: "Alt-A",
        run: CZ
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: ZZ => (ZZ.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: mZ,
        shift: gf,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: ZZ => xZ(ZZ, !RZ(ZZ)),
        shift: ZZ => Cf(ZZ, !RZ(ZZ)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: ZZ => OZ(ZZ, (fZ => pf(ZZ, fZ, !RZ(ZZ)))),
        shift: ZZ => rf(ZZ, (fZ => pf(ZZ, fZ, !RZ(ZZ)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: lZ,
        shift: If,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: ZZ => xZ(ZZ, RZ(ZZ)),
        shift: ZZ => Cf(ZZ, RZ(ZZ)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: ZZ => OZ(ZZ, (fZ => pf(ZZ, fZ, RZ(ZZ)))),
        shift: ZZ => rf(ZZ, (fZ => pf(ZZ, fZ, RZ(ZZ)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: Zf,
        shift: vf,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: of,
        shift: Jf
      }, {
        mac: "Ctrl-ArrowUp",
        run: sf,
        shift: zf
      }, {
        key: "ArrowDown",
        run: ff,
        shift: uf,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: nf,
        shift: bf
      }, {
        mac: "Ctrl-ArrowDown",
        run: Gf,
        shift: hf
      }, {
        key: "PageUp",
        run: sf,
        shift: zf
      }, {
        key: "PageDown",
        run: Gf,
        shift: hf
      }, {
        key: "Home",
        run: ZZ => OZ(ZZ, (fZ => pf(ZZ, fZ, !1))),
        shift: ZZ => rf(ZZ, (fZ => pf(ZZ, fZ, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: of,
        shift: Jf
      }, {
        key: "End",
        run: ZZ => OZ(ZZ, (fZ => pf(ZZ, fZ, !0))),
        shift: ZZ => rf(ZZ, (fZ => pf(ZZ, fZ, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: nf,
        shift: bf
      }, {
        key: "Enter",
        run: Pf,
        shift: Pf
      }, {
        key: "Mod-a",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ;
          return QZ(fZ.update({
            selection: {
              anchor: 0,
              head: fZ.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: ef,
        shift: ef,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Mf,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: df,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: ZZ => Xf(ZZ, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: ZZ => Wf(ZZ, (fZ => {
          let QZ = ZZ.moveToLineBoundary(fZ, !1).head;
          return fZ.head > QZ ? QZ : Math.max(0, fZ.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: ZZ => Wf(ZZ, (fZ => {
          let QZ = ZZ.moveToLineBoundary(fZ, !0).head;
          return fZ.head < QZ ? QZ : Math.min(ZZ.state.doc.length, fZ.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: mZ,
        shift: gf,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: lZ,
        shift: If
      }, {
        key: "Ctrl-p",
        run: Zf,
        shift: vf
      }, {
        key: "Ctrl-n",
        run: ff,
        shift: uf
      }, {
        key: "Ctrl-a",
        run: ZZ => OZ(ZZ, (fZ => pZ.k.cursor(ZZ.lineBlockAt(fZ.head).from, 1))),
        shift: ZZ => rf(ZZ, (fZ => pZ.k.cursor(ZZ.lineBlockAt(fZ.head).from)))
      }, {
        key: "Ctrl-e",
        run: ZZ => OZ(ZZ, (fZ => pZ.k.cursor(ZZ.lineBlockAt(fZ.head).to, -1))),
        shift: ZZ => rf(ZZ, (fZ => pZ.k.cursor(ZZ.lineBlockAt(fZ.head).to)))
      }, {
        key: "Ctrl-d",
        run: Mf
      }, {
        key: "Ctrl-h",
        run: ef
      }, {
        key: "Ctrl-k",
        run: ZZ => Wf(ZZ, (fZ => {
          let QZ = ZZ.lineBlockAt(fZ.head).to;
          return fZ.head < QZ ? QZ : Math.min(ZZ.state.doc.length, fZ.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: df
      }, {
        key: "Ctrl-o",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ;
          if (fZ.readOnly) return !1;
          let aZ = fZ.changeByRange((ZZ => ({
            changes: {
              from: ZZ.from,
              to: ZZ.to,
              insert: pZ.H.of(["", ""])
            },
            range: pZ.k.cursor(ZZ.from)
          })));
          return QZ(fZ.update(aZ, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: ZZ => {
          let {
            state: fZ,
            dispatch: QZ
          } = ZZ;
          if (fZ.readOnly) return !1;
          let aZ = fZ.changeByRange((ZZ => {
            if (!ZZ.empty || 0 == ZZ.from || ZZ.from == fZ.doc.length) return {
              range: ZZ
            };
            let QZ = ZZ.from,
              aZ = fZ.doc.lineAt(QZ),
              sZ = QZ == aZ.from ? QZ - 1 : (0, pZ.T)(aZ.text, QZ - aZ.from, !1) + aZ.from,
              GZ = QZ == aZ.to ? QZ + 1 : (0, pZ.T)(aZ.text, QZ - aZ.from, !0) + aZ.from;
            return {
              changes: {
                from: sZ,
                to: GZ,
                insert: fZ.doc.slice(QZ, GZ).append(fZ.doc.slice(sZ, QZ))
              },
              range: pZ.k.cursor(GZ)
            }
          }));
          return !aZ.changes.empty && (QZ(fZ.update(aZ, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: Gf
      }].map((ZZ => ({
        mac: ZZ.key,
        run: ZZ.run,
        shift: ZZ.shift
      }))))),
      Of = {
        key: "Tab",
        run: Vf,
        shift: Df
      };
    var Ff = QZ(55156),
      Tf = QZ(55095),
      Rf = QZ(55158),
      mf = function(ZZ) {
        void 0 === ZZ && (ZZ = {});
        var {
          crosshairCursor: fZ = !1
        } = ZZ, QZ = [];
        !1 !== ZZ.closeBracketsKeymap && (QZ = QZ.concat(Tf.i)), !1 !== ZZ.defaultKeymap && (QZ = QZ.concat(Yf)), !1 !== ZZ.searchKeymap && (QZ = QZ.concat(Ff.h)), !1 !== ZZ.historyKeymap && (QZ = QZ.concat(VZ)), !1 !== ZZ.foldKeymap && (QZ = QZ.concat(rZ.H)), !1 !== ZZ.completionKeymap && (QZ = QZ.concat(Tf.o)), !1 !== ZZ.lintKeymap && (QZ = QZ.concat(Rf.c));
        var aZ = [];
        return !1 !== ZZ.lineNumbers && aZ.push((0, yZ.V)()), !1 !== ZZ.highlightActiveLineGutter && aZ.push((0, yZ.H)()), !1 !== ZZ.highlightSpecialChars && aZ.push((0, yZ.M)()), !1 !== ZZ.history && aZ.push(function() {
          let ZZ = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [cZ, JZ.of(ZZ), yZ.i.domEventHandlers({
            beforeinput(ZZ, fZ) {
              let QZ = "historyUndo" == ZZ.inputType ? AZ : "historyRedo" == ZZ.inputType ? WZ : null;
              return !!QZ && (ZZ.preventDefault(), QZ(fZ))
            }
          })]
        }()), !1 !== ZZ.foldGutter && aZ.push((0, rZ.D)()), !1 !== ZZ.drawSelection && aZ.push((0, yZ.v)()), !1 !== ZZ.dropCursor && aZ.push((0, yZ.w)()), !1 !== ZZ.allowMultipleSelections && aZ.push(pZ.n.allowMultipleSelections.of(!0)), !1 !== ZZ.indentOnInput && aZ.push((0, rZ.U)()), !1 !== ZZ.syntaxHighlighting && aZ.push((0, rZ.db)(rZ.v, {
          fallback: !0
        })), !1 !== ZZ.bracketMatching && aZ.push((0, rZ.o)()), !1 !== ZZ.closeBrackets && aZ.push((0, Tf.l)()), !1 !== ZZ.autocompletion && aZ.push((0, Tf.e)()), !1 !== ZZ.rectangularSelection && aZ.push((0, yZ.ab)()), !1 !== fZ && aZ.push((0, yZ.r)()), !1 !== ZZ.highlightActiveLine && aZ.push((0, yZ.K)()), !1 !== ZZ.highlightSelectionMatches && aZ.push((0, Ff.e)()), ZZ.tabSize && "number" === typeof ZZ.tabSize && aZ.push(rZ.Z.of(" ".repeat(ZZ.tabSize))), aZ.concat([yZ.U.of(QZ.flat())]).filter(Boolean)
      },
      lf = QZ(55137);
    const xf = "#e5c07b",
      wf = "#e06c75",
      jf = "#56b6c2",
      Bf = "#ffffff",
      ZQ = "#abb2bf",
      fQ = "#7d8799",
      QQ = "#61afef",
      aQ = "#98c379",
      sQ = "#d19a66",
      GQ = "#c678dd",
      pQ = "#21252b",
      yQ = "#2c313a",
      rQ = "#282c34",
      NQ = "#353a42",
      gQ = "#3E4451",
      IQ = "#528bff",
      CQ = yZ.i.theme({
        "&": {
          color: ZQ,
          backgroundColor: rQ
        },
        ".cm-content": {
          caretColor: IQ
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: IQ
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: gQ
        },
        ".cm-panels": {
          backgroundColor: pQ,
          color: ZQ
        },
        ".cm-panels.cm-panels-top": {
          borderBottom: "2px solid black"
        },
        ".cm-panels.cm-panels-bottom": {
          borderTop: "2px solid black"
        },
        ".cm-searchMatch": {
          backgroundColor: "#72a1ff59",
          outline: "1px solid #457dff"
        },
        ".cm-searchMatch.cm-searchMatch-selected": {
          backgroundColor: "#6199ff2f"
        },
        ".cm-activeLine": {
          backgroundColor: "#6699ff0b"
        },
        ".cm-selectionMatch": {
          backgroundColor: "#aafe661a"
        },
        "&.cm-focused .cm-matchingBracket, &.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bad0f847"
        },
        ".cm-gutters": {
          backgroundColor: rQ,
          color: fQ,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: yQ
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: NQ
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: NQ,
          borderBottomColor: NQ
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: yQ,
            color: ZQ
          }
        }
      }, {
        dark: !0
      }),
      KQ = rZ.d.define([{
        tag: lf.l.keyword,
        color: GQ
      }, {
        tag: [lf.l.name, lf.l.deleted, lf.l.character, lf.l.propertyName, lf.l.macroName],
        color: wf
      }, {
        tag: [lf.l.function(lf.l.variableName), lf.l.labelName],
        color: QQ
      }, {
        tag: [lf.l.color, lf.l.constant(lf.l.name), lf.l.standard(lf.l.name)],
        color: sQ
      }, {
        tag: [lf.l.definition(lf.l.name), lf.l.separator],
        color: ZQ
      }, {
        tag: [lf.l.typeName, lf.l.className, lf.l.number, lf.l.changed, lf.l.annotation, lf.l.modifier, lf.l.self, lf.l.namespace],
        color: xf
      }, {
        tag: [lf.l.operator, lf.l.operatorKeyword, lf.l.url, lf.l.escape, lf.l.regexp, lf.l.link, lf.l.special(lf.l.string)],
        color: jf
      }, {
        tag: [lf.l.meta, lf.l.comment],
        color: fQ
      }, {
        tag: lf.l.strong,
        fontWeight: "bold"
      }, {
        tag: lf.l.emphasis,
        fontStyle: "italic"
      }, {
        tag: lf.l.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: lf.l.link,
        color: fQ,
        textDecoration: "underline"
      }, {
        tag: lf.l.heading,
        fontWeight: "bold",
        color: wf
      }, {
        tag: [lf.l.atom, lf.l.bool, lf.l.special(lf.l.variableName)],
        color: sQ
      }, {
        tag: [lf.l.processingInstruction, lf.l.string, lf.l.inserted],
        color: aQ
      }, {
        tag: lf.l.invalid,
        color: Bf
      }]),
      vQ = [CQ, (0, rZ.db)(KQ)];
    var uQ = yZ.i.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class qQ {
      constructor(ZZ, fZ) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = fZ, this.timeoutMS = fZ, this.callbacks.push(ZZ)
      }
      oC() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var ZZ = this.callbacks.slice();
          this.callbacks.length = 0, ZZ.forEach((ZZ => {
            try {
              ZZ()
            } catch (fZ) {
              console.error("TimeoutLatch callback error:", fZ)
            }
          }))
        }
      }
      cancel() {
        this.isCancelled = !0, this.callbacks.length = 0
      }
      reset() {
        this.timeLeftMS = this.timeoutMS, this.isCancelled = !1, this.isTimeExhausted = !1
      }
      get isDone() {
        return this.isCancelled || this.isTimeExhausted
      }
    }
    class zQ {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(ZZ) {
        this.latches.add(ZZ), this.start()
      }
      remove(ZZ) {
        this.latches.delete(ZZ), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((ZZ => {
            ZZ.oC(), ZZ.isDone && this.remove(ZZ)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var hQ = null,
      oQ = pZ.e.define(),
      nQ = [];

    function JQ(ZZ) {
      var {
        value: fZ,
        selection: QZ,
        onChange: aZ,
        onStatistics: sZ,
        onCreateEditor: rZ,
        onUpdate: NZ,
        extensions: gZ = nQ,
        autoFocus: IZ,
        theme: CZ = "light",
        height: KZ = null,
        minHeight: vZ = null,
        maxHeight: uZ = null,
        width: qZ = null,
        minWidth: zZ = null,
        maxWidth: hZ = null,
        placeholder: oZ = "",
        editable: nZ = !0,
        readOnly: JZ = !1,
        indentWithTab: cZ = !0,
        basicSetup: bZ = !0,
        root: AZ,
        initialState: WZ
      } = ZZ, [SZ, LZ] = (0, GZ.useState)(), [eZ, MZ] = (0, GZ.useState)(), [XZ, dZ] = (0, GZ.useState)(), EZ = (0, GZ.useState)((() => ({
        current: null
      })))[0], tZ = (0, GZ.useState)((() => ({
        current: null
      })))[0], iZ = yZ.i.theme({
        "&": {
          height: KZ,
          minHeight: vZ,
          maxHeight: uZ,
          width: qZ,
          minWidth: zZ,
          maxWidth: hZ
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), HZ = yZ.i.updateListener.of((ZZ => {
        if (ZZ.docChanged && "function" === typeof aZ && !ZZ.transactions.some((ZZ => ZZ.annotation(oQ)))) {
          EZ.current ? EZ.current.reset() : (EZ.current = new qQ((() => {
            if (tZ.current) {
              var ZZ = tZ.current;
              tZ.current = null, ZZ()
            }
            EZ.current = null
          }), 200), ("undefined" === typeof window ? new zQ : (hQ || (hQ = new zQ), hQ)).add(EZ.current));
          var fZ = ZZ.state.doc.toString();
          aZ(fZ, ZZ)
        }
        sZ && sZ((ZZ => ({
          line: ZZ.state.doc.lineAt(ZZ.state.selection.main.from),
          lineCount: ZZ.state.doc.lines,
          lineBreak: ZZ.state.lineBreak,
          length: ZZ.state.doc.length,
          readOnly: ZZ.state.readOnly,
          tabSize: ZZ.state.tabSize,
          selection: ZZ.state.selection,
          selectionAsSingle: ZZ.state.selection.asSingle().main,
          PC: ZZ.state.selection.PC,
          selectionCode: ZZ.state.sliceDoc(ZZ.state.selection.main.from, ZZ.state.selection.main.to),
          selections: ZZ.state.selection.PC.map((fZ => ZZ.state.sliceDoc(fZ.from, fZ.to))),
          selectedText: ZZ.state.selection.PC.some((ZZ => !ZZ.empty))
        }))(ZZ))
      })), PZ = function(ZZ) {
        void 0 === ZZ && (ZZ = {});
        var {
          indentWithTab: fZ = !0,
          editable: QZ = !0,
          readOnly: aZ = !1,
          theme: sZ = "light",
          placeholder: GZ = "",
          basicSetup: rZ = !0
        } = ZZ, NZ = [];
        switch (fZ && NZ.unshift(yZ.U.of([Of])), rZ && ("boolean" === typeof rZ ? NZ.unshift(mf()) : NZ.unshift(mf(rZ))), GZ && NZ.unshift((0, yZ.Z)(GZ)), sZ) {
          case "light":
            NZ.push(uQ);
            break;
          case "dark":
            NZ.push(vQ);
            break;
          case "none":
            break;
          default:
            NZ.push(sZ)
        }
        return !1 === QZ && NZ.push(yZ.i.editable.of(!1)), aZ && NZ.push(pZ.n.readOnly.of(!0)), [...NZ]
      }({
        theme: CZ,
        editable: nZ,
        readOnly: JZ,
        placeholder: oZ,
        indentWithTab: cZ,
        basicSetup: bZ
      }), UZ = [HZ, iZ, ...PZ];
      return NZ && "function" === typeof NZ && UZ.push(yZ.i.updateListener.of(NZ)), UZ = UZ.concat(gZ), (0, GZ.useLayoutEffect)((() => {
        if (SZ && !XZ) {
          var ZZ = {
              doc: fZ,
              selection: QZ,
              extensions: UZ
            },
            aZ = WZ ? pZ.n.fromJSON(WZ.json, ZZ, WZ.fields) : pZ.n.create(ZZ);
          if (dZ(aZ), !eZ) {
            var sZ = new yZ.i({
              state: aZ,
              parent: SZ,
              root: AZ
            });
            MZ(sZ), rZ && rZ(sZ, aZ)
          }
        }
        return () => {
          eZ && (dZ(void 0), MZ(void 0))
        }
      }), [SZ, XZ]), (0, GZ.useEffect)((() => {
        ZZ.container && LZ(ZZ.container)
      }), [ZZ.container]), (0, GZ.useEffect)((() => () => {
        eZ && (eZ.destroy(), MZ(void 0)), EZ.current && (EZ.current.cancel(), EZ.current = null)
      }), [eZ]), (0, GZ.useEffect)((() => {
        IZ && eZ && eZ.focus()
      }), [IZ, eZ]), (0, GZ.useEffect)((() => {
        eZ && eZ.dispatch({
          effects: pZ.E.reconfigure.of(UZ)
        })
      }), [CZ, gZ, KZ, vZ, uZ, qZ, zZ, hZ, oZ, nZ, JZ, cZ, bZ, aZ, NZ]), (0, GZ.useEffect)((() => {
        if (void 0 !== fZ) {
          var ZZ = eZ ? eZ.state.doc.toString() : "";
          if (eZ && fZ !== ZZ) {
            var QZ = () => {
              eZ && fZ !== eZ.state.doc.toString() && eZ.dispatch({
                changes: {
                  from: 0,
                  to: eZ.state.doc.toString().length,
                  insert: fZ || ""
                },
                annotations: [oQ.of(!0)]
              })
            };
            EZ.current && !EZ.current.isDone ? tZ.current = QZ : QZ()
          }
        }
      }), [fZ, eZ]), {
        state: XZ,
        setState: dZ,
        view: eZ,
        setView: MZ,
        container: SZ,
        setContainer: LZ
      }
    }
    var cQ = QZ(1395),
      bQ = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      AQ = (0, GZ.forwardRef)(((ZZ, fZ) => {
        var {
          className: QZ,
          value: pZ = "",
          selection: yZ,
          extensions: rZ = [],
          onChange: NZ,
          onStatistics: gZ,
          onCreateEditor: IZ,
          onUpdate: CZ,
          autoFocus: KZ,
          theme: vZ = "light",
          height: uZ,
          minHeight: qZ,
          maxHeight: zZ,
          width: hZ,
          minWidth: oZ,
          maxWidth: nZ,
          basicSetup: JZ,
          placeholder: cZ,
          indentWithTab: bZ,
          editable: AZ,
          readOnly: WZ,
          root: SZ,
          initialState: LZ
        } = ZZ, eZ = (0, sZ.e)(ZZ, bQ), MZ = (0, GZ.useRef)(null), {
          state: XZ,
          view: dZ,
          container: EZ,
          setContainer: tZ
        } = JQ({
          root: SZ,
          value: pZ,
          autoFocus: KZ,
          theme: vZ,
          height: uZ,
          minHeight: qZ,
          maxHeight: zZ,
          width: hZ,
          minWidth: oZ,
          maxWidth: nZ,
          basicSetup: JZ,
          placeholder: cZ,
          indentWithTab: bZ,
          editable: AZ,
          readOnly: WZ,
          selection: yZ,
          onChange: NZ,
          onStatistics: gZ,
          onCreateEditor: IZ,
          onUpdate: CZ,
          extensions: rZ,
          initialState: LZ
        });
        (0, GZ.useImperativeHandle)(fZ, (() => ({
          editor: MZ.current,
          state: XZ,
          view: dZ
        })), [MZ, EZ, XZ, dZ]);
        var iZ = (0, GZ.useCallback)((ZZ => {
          MZ.current = ZZ, tZ(ZZ)
        }), [tZ]);
        if ("string" !== typeof pZ) throw new Error("value must be typeof string but got " + typeof pZ);
        var HZ = "string" === typeof vZ ? "cm-theme-" + vZ : "cm-theme";
        return (0, cQ.jsx)("div", (0, aZ.c)({
          ref: iZ,
          className: HZ + (QZ ? " " + QZ : "")
        }, eZ))
      }));
    AQ.displayName = "CodeMirror";
    const WQ = AQ
  },
  55121: (ZZ, fZ, QZ) => {
    function aZ() {
      var ZZ = arguments[0];
      "string" == typeof ZZ && (ZZ = document.createElement(ZZ));
      var fZ = 1,
        QZ = arguments[1];
      if (QZ && "object" == typeof QZ && null == QZ.nodeType && !Array.isArray(QZ)) {
        for (var aZ in QZ)
          if (Object.prototype.hasOwnProperty.call(QZ, aZ)) {
            var GZ = QZ[aZ];
            "string" == typeof GZ ? ZZ.setAttribute(aZ, GZ) : null != GZ && (ZZ[aZ] = GZ)
          } fZ++
      }
      for (; fZ < arguments.length; fZ++) sZ(ZZ, arguments[fZ]);
      return ZZ
    }

    function sZ(ZZ, fZ) {
      if ("string" == typeof fZ) ZZ.appendChild(document.createTextNode(fZ));
      else if (null == fZ);
      else if (null != fZ.nodeType) ZZ.appendChild(fZ);
      else {
        if (!Array.isArray(fZ)) throw new RangeError("Unsupported child node: " + fZ);
        for (var QZ = 0; QZ < fZ.length; QZ++) sZ(ZZ, fZ[QZ])
      }
    }
    QZ.d(fZ, {
      d: () => aZ
    })
  },
  55113: (ZZ, fZ, QZ) => {
    QZ.d(fZ, {
      d: () => pZ
    });
    const aZ = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      sZ = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      GZ = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class pZ {
      constructor(ZZ, fZ) {
        this.rules = [];
        let {
          finish: QZ
        } = fZ || {};

        function aZ(ZZ) {
          return /^@/.test(ZZ) ? [ZZ] : ZZ.split(/,\s*/)
        }

        function sZ(ZZ, fZ, GZ, pZ) {
          let yZ = [],
            rZ = /^@(\w+)\b/.exec(ZZ[0]),
            NZ = rZ && "keyframes" == rZ[1];
          if (rZ && null == fZ) return GZ.push(ZZ[0] + ";");
          for (let QZ in fZ) {
            let pZ = fZ[QZ];
            if (/&/.test(QZ)) sZ(QZ.split(/,\s*/).map((fZ => ZZ.map((ZZ => fZ.replace(/&/, ZZ))))).reduce(((ZZ, fZ) => ZZ.concat(fZ))), pZ, GZ);
            else if (pZ && "object" == typeof pZ) {
              if (!rZ) throw new RangeError("The value of a property (" + QZ + ") should be a primitive value.");
              sZ(aZ(QZ), pZ, yZ, NZ)
            } else null != pZ && yZ.push(QZ.replace(/_.*/, "").replace(/[A-Z]/g, (ZZ => "-" + ZZ.toLowerCase())) + ": " + pZ + ";")
          }(yZ.length || NZ) && GZ.push((!QZ || rZ || pZ ? ZZ : ZZ.map(QZ)).join(", ") + " {" + yZ.join(" ") + "}")
        }
        for (let GZ in ZZ) sZ(aZ(GZ), ZZ[GZ], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let ZZ = GZ[aZ] || 1;
        return GZ[aZ] = ZZ + 1, "\u037c" + ZZ.toString(36)
      }
      static mount(ZZ, fZ, QZ) {
        let aZ = ZZ[sZ],
          GZ = QZ && QZ.nonce;
        aZ ? GZ && aZ.setNonce(GZ) : aZ = new rZ(ZZ, GZ), aZ.mount(Array.isArray(fZ) ? fZ : [fZ], ZZ)
      }
    }
    let yZ = new Map;
    class rZ {
      constructor(ZZ, fZ) {
        let QZ = ZZ.ownerDocument || ZZ,
          aZ = QZ.defaultView;
        if (!ZZ.head && ZZ.adoptedStyleSheets && aZ.CSSStyleSheet) {
          let fZ = yZ.get(QZ);
          if (fZ) return ZZ[sZ] = fZ;
          this.sheet = new aZ.CSSStyleSheet, yZ.set(QZ, this)
        } else this.styleTag = QZ.createElement("style"), fZ && this.styleTag.setAttribute("nonce", fZ);
        this.modules = [], ZZ[sZ] = this
      }
      mount(ZZ, fZ) {
        let QZ = this.sheet,
          aZ = 0,
          sZ = 0;
        for (let GZ = 0; GZ < ZZ.length; GZ++) {
          let fZ = ZZ[GZ],
            pZ = this.modules.indexOf(fZ);
          if (pZ < sZ && pZ > -1 && (this.modules.splice(pZ, 1), sZ--, pZ = -1), -1 == pZ) {
            if (this.modules.splice(sZ++, 0, fZ), QZ)
              for (let ZZ = 0; ZZ < fZ.rules.length; ZZ++) QZ.insertRule(fZ.rules[ZZ], aZ++)
          } else {
            for (; sZ < pZ;) aZ += this.modules[sZ++].rules.length;
            aZ += fZ.rules.length, sZ++
          }
        }
        if (QZ) fZ.adoptedStyleSheets.indexOf(this.sheet) < 0 && (fZ.adoptedStyleSheets = [this.sheet, ...fZ.adoptedStyleSheets]);
        else {
          let ZZ = "";
          for (let fZ = 0; fZ < this.modules.length; fZ++) ZZ += this.modules[fZ].getRules() + "\n";
          this.styleTag.textContent = ZZ;
          let QZ = fZ.head || fZ;
          this.styleTag.parentNode != QZ && QZ.insertBefore(this.styleTag, QZ.firstChild)
        }
      }
      setNonce(ZZ) {
        this.styleTag && this.styleTag.getAttribute("nonce") != ZZ && this.styleTag.setAttribute("nonce", ZZ)
      }
    }
  }
};
Object.freeze(modules);
for (const ZZ in modules) Object.freeze(modules[ZZ]);