export const id = 351;
export const ids = [351];
export const modules = {
  53986: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => Bm,
      f: () => hm,
      j: () => om,
      m: () => DE,
      q: () => fm,
      r: () => qE,
      s: () => cm
    });
    var uE = XE(53995),
      OE = XE(54004),
      pE = XE(54020);
    class lE {
      constructor(EE, mE, XE, uE) {
        this.state = EE, this.pos = mE, this.explicit = XE, this.view = uE, this.abortListeners = [], this.abortOnDocChange = !1
      }
      tokenBefore(EE) {
        let mE = (0, pE.db)(this.state).resolveInner(this.pos, -1);
        for (; mE && EE.indexOf(mE.name) < 0;) mE = mE.parent;
        return mE ? {
          from: mE.from,
          to: this.pos,
          text: this.state.sliceDoc(mE.from, this.pos),
          type: mE.type
        } : null
      }
      matchBefore(EE) {
        let mE = this.state.doc.lineAt(this.pos),
          XE = Math.max(mE.from, this.pos - 250),
          uE = mE.text.slice(XE - mE.from, this.pos - mE.from),
          OE = uE.search(cE(EE, !1));
        return OE < 0 ? null : {
          from: XE + OE,
          to: this.pos,
          text: uE.slice(OE)
        }
      }
      get aborted() {
        return null == this.abortListeners
      }
      addEventListener(EE, mE, XE) {
        "abort" == EE && this.abortListeners && (this.abortListeners.push(mE), XE && XE.onDocChange && (this.abortOnDocChange = !0))
      }
    }

    function UE(EE) {
      let mE = Object.keys(EE).join(""),
        XE = /\w/.test(mE);
      return XE && (mE = mE.replace(/\w/g, "")), `[${XE?"\\w":""}${mE.replace(/[^\w\s]/g,"\\$&")}]`
    }

    function DE(EE) {
      let mE = EE.map((EE => "string" == typeof EE ? {
          label: EE
        } : EE)),
        [XE, uE] = mE.every((EE => /^\w+$/.test(EE.label))) ? [/\w*$/, /\w+$/] : function(EE) {
          let mE = Object.create(null),
            XE = Object.create(null);
          for (let {
              label: OE
            }
            of EE) {
            mE[OE[0]] = !0;
            for (let EE = 1; EE < OE.length; EE++) XE[OE[EE]] = !0
          }
          let uE = UE(mE) + UE(XE) + "*$";
          return [new RegExp("^" + uE), new RegExp(uE)]
        }(mE);
      return EE => {
        let OE = EE.matchBefore(uE);
        return OE || EE.explicit ? {
          from: OE ? OE.from : EE.pos,
          options: mE,
          validFor: XE
        } : null
      }
    }

    function qE(EE, mE) {
      return XE => {
        for (let mE = (0, pE.db)(XE.state).resolveInner(XE.pos, -1); mE; mE = mE.parent) {
          if (EE.indexOf(mE.name) > -1) return null;
          if (mE.type.isTop) break
        }
        return mE(XE)
      }
    }
    class CE {
      constructor(EE, mE, XE, uE) {
        this.completion = EE, this.source = mE, this.match = XE, this.score = uE
      }
    }

    function IE(EE) {
      return EE.selection.main.from
    }

    function cE(EE, mE) {
      var XE;
      let {
        source: uE
      } = EE, OE = mE && "^" != uE[0], pE = "$" != uE[uE.length - 1];
      return OE || pE ? new RegExp(`${OE?"^":""}(?:${uE})${pE?"$":""}`, null !== (XE = EE.flags) && void 0 !== XE ? XE : EE.ignoreCase ? "i" : "") : EE
    }
    const LE = uE.d.define();

    function ME(EE, mE, XE, OE) {
      let {
        main: pE
      } = EE.selection, lE = XE - pE.from, UE = OE - pE.from;
      return {
        ...EE.changeByRange((DE => {
          if (DE != pE && XE != OE && EE.sliceDoc(DE.from + lE, DE.from + UE) != EE.sliceDoc(XE, OE)) return {
            range: DE
          };
          let qE = EE.toText(mE);
          return {
            changes: {
              from: DE.from + lE,
              to: OE == pE.from ? DE.to : DE.from + UE,
              insert: qE
            },
            range: uE.m.cursor(DE.from + lE + qE.length)
          }
        })),
        scrollIntoView: !0,
        userEvent: "input.complete"
      }
    }
    const eE = new WeakMap;

    function AE(EE) {
      if (!Array.isArray(EE)) return EE;
      let mE = eE.get(EE);
      return mE || eE.set(EE, mE = DE(EE)), mE
    }
    const PE = uE.H.define(),
      oE = uE.H.define();
    class JE {
      constructor(EE) {
        this.pattern = EE, this.chars = [], this.folded = [], this.any = [], this.precise = [], this.byWord = [], this.score = 0, this.matched = [];
        for (let mE = 0; mE < EE.length;) {
          let XE = (0, uE.Q)(EE, mE),
            OE = (0, uE.R)(XE);
          this.chars.push(XE);
          let pE = EE.slice(mE, mE + OE),
            lE = pE.toUpperCase();
          this.folded.push((0, uE.Q)(lE == pE ? pE.toLowerCase() : lE, 0)), mE += OE
        }
        this.astral = EE.length != this.chars.length
      }
      ret(EE, mE) {
        return this.score = EE, this.matched = mE, this
      }
      match(EE) {
        if (0 == this.pattern.length) return this.ret(-100, []);
        if (EE.length < this.pattern.length) return null;
        let {
          chars: mE,
          folded: XE,
          any: OE,
          precise: pE,
          byWord: lE
        } = this;
        if (1 == mE.length) {
          let OE = (0, uE.Q)(EE, 0),
            pE = (0, uE.R)(OE),
            lE = pE == EE.length ? 0 : -100;
          if (OE == mE[0]);
          else {
            if (OE != XE[0]) return null;
            lE += -200
          }
          return this.ret(lE, [0, pE])
        }
        let UE = EE.indexOf(this.pattern);
        if (0 == UE) return this.ret(EE.length == this.pattern.length ? 0 : -100, [0, this.pattern.length]);
        let DE = mE.length,
          qE = 0;
        if (UE < 0) {
          for (let pE = 0, lE = Math.min(EE.length, 200); pE < lE && qE < DE;) {
            let lE = (0, uE.Q)(EE, pE);
            lE != mE[qE] && lE != XE[qE] || (OE[qE++] = pE), pE += (0, uE.R)(lE)
          }
          if (qE < DE) return null
        }
        let CE = 0,
          IE = 0,
          cE = !1,
          LE = 0,
          ME = -1,
          eE = -1,
          AE = /[a-z]/.test(EE),
          PE = !0;
        for (let oE = 0, JE = Math.min(EE.length, 200), TE = 0; oE < JE && IE < DE;) {
          let OE = (0, uE.Q)(EE, oE);
          UE < 0 && (CE < DE && OE == mE[CE] && (pE[CE++] = oE), LE < DE && (OE == mE[LE] || OE == XE[LE] ? (0 == LE && (ME = oE), eE = oE + 1, LE++) : LE = 0));
          let qE, JE = OE < 255 ? OE >= 48 && OE <= 57 || OE >= 97 && OE <= 122 ? 2 : OE >= 65 && OE <= 90 ? 1 : 0 : (qE = (0, uE.$)(OE)) != qE.toLowerCase() ? 1 : qE != qE.toUpperCase() ? 2 : 0;
          (!oE || 1 == JE && AE || 0 == TE && 0 != JE) && (mE[IE] == OE || XE[IE] == OE && (cE = !0) ? lE[IE++] = oE : lE.length && (PE = !1)), TE = JE, oE += (0, uE.R)(OE)
        }
        return IE == DE && 0 == lE[0] && PE ? this.result((cE ? -200 : 0) - 100, lE, EE) : LE == DE && 0 == ME ? this.ret(-200 - EE.length + (eE == EE.length ? 0 : -100), [0, eE]) : UE > -1 ? this.ret(-700 - EE.length, [UE, UE + this.pattern.length]) : LE == DE ? this.ret(-900 - EE.length, [ME, eE]) : IE == DE ? this.result((cE ? -200 : 0) - 100 - 700 + (PE ? 0 : -1100), lE, EE) : 2 == mE.length ? null : this.result((OE[0] ? -700 : 0) - 200 - 1100, OE, EE)
      }
      result(EE, mE, XE) {
        let OE = [],
          pE = 0;
        for (let lE of mE) {
          let EE = lE + (this.astral ? (0, uE.R)((0, uE.Q)(XE, lE)) : 1);
          pE && OE[pE - 1] == lE ? OE[pE - 1] = EE : (OE[pE++] = lE, OE[pE++] = EE)
        }
        return this.ret(EE - XE.length, OE)
      }
    }
    class TE {
      constructor(EE) {
        this.pattern = EE, this.matched = [], this.score = 0, this.folded = EE.toLowerCase()
      }
      match(EE) {
        if (EE.length < this.pattern.length) return null;
        let mE = EE.slice(0, this.pattern.length),
          XE = mE == this.pattern ? 0 : mE.toLowerCase() == this.folded ? -200 : null;
        return null == XE ? null : (this.matched = [0, mE.length], this.score = XE + (EE.length == this.pattern.length ? 0 : -100), this)
      }
    }
    const yE = uE.s.define({
      combine: EE => (0, uE.T)(EE, {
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
        positionInfo: HE,
        filterStrict: !1,
        compareCompletions: (EE, mE) => (EE.sortText || EE.label).localeCompare(mE.sortText || mE.label),
        interactionDelay: 75,
        updateSyncTime: 100
      }, {
        defaultKeymap: (EE, mE) => EE && mE,
        closeOnBlur: (EE, mE) => EE && mE,
        icons: (EE, mE) => EE && mE,
        tooltipClass: (EE, mE) => XE => bE(EE(XE), mE(XE)),
        optionClass: (EE, mE) => XE => bE(EE(XE), mE(XE)),
        addToOptions: (EE, mE) => EE.concat(mE),
        filterStrict: (EE, mE) => EE || mE
      })
    });

    function bE(EE, mE) {
      return EE ? mE ? EE + " " + mE : EE : mE
    }

    function HE(EE, mE, XE, uE, pE, lE) {
      let UE, DE, qE = EE.textDirection == OE.e.RTL,
        CE = qE,
        IE = !1,
        cE = "top",
        LE = mE.left - pE.left,
        ME = pE.right - mE.right,
        eE = uE.right - uE.left,
        AE = uE.bottom - uE.top;
      if (CE && LE < Math.min(eE, ME) ? CE = !1 : !CE && ME < Math.min(eE, LE) && (CE = !0), eE <= (CE ? LE : ME)) UE = Math.max(pE.top, Math.min(XE.top, pE.bottom - AE)) - mE.top, DE = Math.min(400, CE ? LE : ME);
      else {
        IE = !0, DE = Math.min(400, (qE ? mE.right : pE.right - mE.left) - 30);
        let EE = pE.bottom - mE.bottom;
        EE >= AE || EE > mE.top ? UE = XE.bottom - mE.top : (cE = "bottom", UE = mE.bottom - XE.top)
      }
      return {
        style: `${cE}: ${UE/((mE.bottom-mE.top)/lE.offsetHeight)}px; max-width: ${DE/((mE.right-mE.left)/lE.offsetWidth)}px`,
        class: "cm-completionInfo-" + (IE ? qE ? "left-narrow" : "right-narrow" : CE ? "left" : "right")
      }
    }
    const hE = uE.H.define();

    function jE(EE, mE, XE) {
      if (EE <= XE) return {
        from: 0,
        to: EE
      };
      if (mE < 0 && (mE = 0), mE <= EE >> 1) {
        let EE = Math.floor(mE / XE);
        return {
          from: EE * XE,
          to: (EE + 1) * XE
        }
      }
      let uE = Math.floor((EE - mE) / XE);
      return {
        from: EE - (uE + 1) * XE,
        to: EE - uE * XE
      }
    }
    class zE {
      constructor(EE, mE, XE) {
        this.view = EE, this.stateField = mE, this.applyCompletion = XE, this.info = null, this.infoDestroy = null, this.placeInfoReq = {
          read: () => this.measureInfo(),
          write: EE => this.placeInfo(EE),
          key: this
        }, this.space = null, this.currentClass = "";
        let uE = EE.state.field(mE),
          {
            options: OE,
            selected: pE
          } = uE.open,
          lE = EE.state.facet(yE);
        this.optionContent = function(EE) {
          let mE = EE.addToOptions.slice();
          return EE.icons && mE.push({
            render(EE) {
              let mE = document.createElement("div");
              return mE.classList.add("cm-completionIcon"), EE.type && mE.classList.add(...EE.type.split(/\s+/g).map((EE => "cm-completionIcon-" + EE))), mE.setAttribute("aria-hidden", "true"), mE
            },
            position: 20
          }), mE.push({
            render(EE, mE, XE, uE) {
              let OE = document.createElement("span");
              OE.className = "cm-completionLabel";
              let pE = EE.displayLabel || EE.label,
                lE = 0;
              for (let UE = 0; UE < uE.length;) {
                let EE = uE[UE++],
                  mE = uE[UE++];
                EE > lE && OE.appendChild(document.createTextNode(pE.slice(lE, EE)));
                let XE = OE.appendChild(document.createElement("span"));
                XE.appendChild(document.createTextNode(pE.slice(EE, mE))), XE.className = "cm-completionMatchedText", lE = mE
              }
              return lE < pE.length && OE.appendChild(document.createTextNode(pE.slice(lE))), OE
            },
            position: 50
          }, {
            render(EE) {
              if (!EE.detail) return null;
              let mE = document.createElement("span");
              return mE.className = "cm-completionDetail", mE.textContent = EE.detail, mE
            },
            position: 80
          }), mE.sort(((EE, mE) => EE.position - mE.position)).map((EE => EE.render))
        }(lE), this.optionClass = lE.optionClass, this.tooltipClass = lE.tooltipClass, this.range = jE(OE.length, pE, lE.maxRenderedOptions), this.dom = document.createElement("div"), this.dom.className = "cm-tooltip-autocomplete", this.updateTooltipClass(EE.state), this.dom.addEventListener("mousedown", (XE => {
          let {
            options: uE
          } = EE.state.field(mE).open;
          for (let mE, OE = XE.target; OE && OE != this.dom; OE = OE.parentNode)
            if ("LI" == OE.nodeName && (mE = /-(\d+)$/.exec(OE.id)) && +mE[1] < uE.length) return this.applyCompletion(EE, uE[+mE[1]]), void XE.preventDefault();
          if (XE.target == this.list) {
            let mE = this.list.classList.contains("cm-completionListIncompleteTop") && XE.clientY < this.list.firstChild.getBoundingClientRect().top ? this.range.from - 1 : this.list.classList.contains("cm-completionListIncompleteBottom") && XE.clientY > this.list.lastChild.getBoundingClientRect().bottom ? this.range.to : null;
            null != mE && (EE.dispatch({
              effects: hE.of(mE)
            }), XE.preventDefault())
          }
        })), this.dom.addEventListener("focusout", (mE => {
          let XE = EE.state.field(this.stateField, !1);
          XE && XE.tooltip && EE.state.facet(yE).closeOnBlur && mE.relatedTarget != EE.contentDOM && EE.dispatch({
            effects: oE.of(null)
          })
        })), this.showOptions(OE, uE.id)
      }
      mount() {
        this.updateSel()
      }
      showOptions(EE, mE) {
        this.list && this.list.remove(), this.list = this.dom.appendChild(this.createListBox(EE, mE, this.range)), this.list.addEventListener("scroll", (() => {
          this.info && this.view.requestMeasure(this.placeInfoReq)
        }))
      }
      update(EE) {
        var mE;
        let XE = EE.state.field(this.stateField),
          uE = EE.startState.field(this.stateField);
        if (this.updateTooltipClass(EE.state), XE != uE) {
          let {
            options: OE,
            selected: pE,
            disabled: lE
          } = XE.open;
          uE.open && uE.open.options == OE || (this.range = jE(OE.length, pE, EE.state.facet(yE).maxRenderedOptions), this.showOptions(OE, XE.id)), this.updateSel(), lE != (null === (mE = uE.open) || void 0 === mE ? void 0 : mE.disabled) && this.dom.classList.toggle("cm-tooltip-autocomplete-disabled", !!lE)
        }
      }
      updateTooltipClass(EE) {
        let mE = this.tooltipClass(EE);
        if (mE != this.currentClass) {
          for (let EE of this.currentClass.split(" ")) EE && this.dom.classList.remove(EE);
          for (let EE of mE.split(" ")) EE && this.dom.classList.add(EE);
          this.currentClass = mE
        }
      }
      positioned(EE) {
        this.space = EE, this.info && this.view.requestMeasure(this.placeInfoReq)
      }
      updateSel() {
        let EE = this.view.state.field(this.stateField),
          mE = EE.open;
        (mE.selected > -1 && mE.selected < this.range.from || mE.selected >= this.range.to) && (this.range = jE(mE.options.length, mE.selected, this.view.state.facet(yE).maxRenderedOptions), this.showOptions(mE.options, EE.id));
        let XE = this.updateSelectedOption(mE.selected);
        if (XE) {
          this.destroyInfo();
          let {
            completion: uE
          } = mE.options[mE.selected], {
            info: pE
          } = uE;
          if (!pE) return;
          let lE = "string" === typeof pE ? document.createTextNode(pE) : pE(uE);
          if (!lE) return;
          "then" in lE ? lE.then((mE => {
            mE && this.view.state.field(this.stateField, !1) == EE && this.addInfoPane(mE, uE)
          })).catch((EE => (0, OE.V)(this.view.state, EE, "completion info"))) : (this.addInfoPane(lE, uE), XE.setAttribute("aria-describedby", this.info.id))
        }
      }
      addInfoPane(EE, mE) {
        this.destroyInfo();
        let XE = this.info = document.createElement("div");
        if (XE.className = "cm-tooltip cm-completionInfo", XE.id = "cm-completionInfo-" + Math.floor(65535 * Math.random()).toString(16), null != EE.nodeType) XE.appendChild(EE), this.infoDestroy = null;
        else {
          let {
            dom: mE,
            destroy: uE
          } = EE;
          XE.appendChild(mE), this.infoDestroy = uE || null
        }
        this.dom.appendChild(XE), this.view.requestMeasure(this.placeInfoReq)
      }
      updateSelectedOption(EE) {
        let mE = null;
        for (let XE = this.list.firstChild, uE = this.range.from; XE; XE = XE.nextSibling, uE++) "LI" == XE.nodeName && XE.id ? uE == EE ? XE.hasAttribute("aria-selected") || (XE.setAttribute("aria-selected", "true"), mE = XE) : XE.hasAttribute("aria-selected") && (XE.removeAttribute("aria-selected"), XE.removeAttribute("aria-describedby")) : uE--;
        return mE && function(EE, mE) {
          let XE = EE.getBoundingClientRect(),
            uE = mE.getBoundingClientRect(),
            OE = XE.height / EE.offsetHeight;
          uE.top < XE.top ? EE.scrollTop -= (XE.top - uE.top) / OE : uE.bottom > XE.bottom && (EE.scrollTop += (uE.bottom - XE.bottom) / OE)
        }(this.list, mE), mE
      }
      measureInfo() {
        let EE = this.dom.querySelector("[aria-selected]");
        if (!EE || !this.info) return null;
        let mE = this.dom.getBoundingClientRect(),
          XE = this.info.getBoundingClientRect(),
          uE = EE.getBoundingClientRect(),
          OE = this.space;
        if (!OE) {
          let EE = this.dom.ownerDocument.documentElement;
          OE = {
            left: 0,
            top: 0,
            right: EE.clientWidth,
            bottom: EE.clientHeight
          }
        }
        return uE.top > Math.min(OE.bottom, mE.bottom) - 10 || uE.bottom < Math.max(OE.top, mE.top) + 10 ? null : this.view.state.facet(yE).positionInfo(this.view, mE, uE, XE, OE, this.dom)
      }
      placeInfo(EE) {
        this.info && (EE ? (EE.style && (this.info.style.cssText = EE.style), this.info.className = "cm-tooltip cm-completionInfo " + (EE.class || "")) : this.info.style.cssText = "top: -1e6px")
      }
      createListBox(EE, mE, XE) {
        const uE = document.createElement("ul");
        uE.id = mE, uE.setAttribute("role", "listbox"), uE.setAttribute("aria-expanded", "true"), uE.setAttribute("aria-label", this.view.state.phrase("Completions")), uE.addEventListener("mousedown", (EE => {
          EE.target == uE && EE.preventDefault()
        }));
        let OE = null;
        for (let pE = XE.from; pE < XE.to; pE++) {
          let {
            completion: lE,
            match: UE
          } = EE[pE], {
            section: DE
          } = lE;
          if (DE) {
            let EE = "string" == typeof DE ? DE : DE.name;
            if (EE != OE && (pE > XE.from || 0 == XE.from))
              if (OE = EE, "string" != typeof DE && DE.header) uE.appendChild(DE.header(DE));
              else {
                uE.appendChild(document.createElement("completion-section")).textContent = EE
              }
          }
          const qE = uE.appendChild(document.createElement("li"));
          qE.id = mE + "-" + pE, qE.setAttribute("role", "option");
          let CE = this.optionClass(lE);
          CE && (qE.className = CE);
          for (let EE of this.optionContent) {
            let mE = EE(lE, this.view.state, this.view, UE);
            mE && qE.appendChild(mE)
          }
        }
        return XE.from && uE.classList.add("cm-completionListIncompleteTop"), XE.to < EE.length && uE.classList.add("cm-completionListIncompleteBottom"), uE
      }
      destroyInfo() {
        this.info && (this.infoDestroy && this.infoDestroy(), this.info.remove(), this.info = null)
      }
      destroy() {
        this.destroyInfo()
      }
    }

    function QE(EE, mE) {
      return XE => new zE(XE, EE, mE)
    }

    function SE(EE) {
      return 100 * (EE.boost || 0) + (EE.apply ? 10 : 0) + (EE.info ? 5 : 0) + (EE.type ? 1 : 0)
    }
    class iE {
      constructor(EE, mE, XE, uE, OE, pE) {
        this.options = EE, this.attrs = mE, this.tooltip = XE, this.timestamp = uE, this.selected = OE, this.disabled = pE
      }
      setSelected(EE, mE) {
        return EE == this.selected || EE >= this.options.length ? this : new iE(this.options, fE(mE, EE), this.tooltip, this.timestamp, EE, this.disabled)
      }
      static build(EE, mE, XE, uE, OE, pE) {
        if (uE && !pE && EE.some((EE => EE.isPending))) return uE.setDisabled();
        let lE = function(EE, mE) {
          let XE = [],
            uE = null,
            OE = null,
            pE = EE => {
              XE.push(EE);
              let {
                section: mE
              } = EE.completion;
              if (mE) {
                uE || (uE = []);
                let EE = "string" == typeof mE ? mE : mE.name;
                uE.some((mE => mE.name == EE)) || uE.push("string" == typeof mE ? {
                  name: EE
                } : mE)
              }
            },
            lE = mE.facet(yE);
          for (let IE of EE)
            if (IE.hasResult()) {
              let EE = IE.result.getMatch;
              if (!1 === IE.result.filter)
                for (let mE of IE.result.options) pE(new CE(mE, IE.source, EE ? EE(mE) : [], 1e9 - XE.length));
              else {
                let XE, uE = mE.sliceDoc(IE.from, IE.to),
                  UE = lE.filterStrict ? new TE(uE) : new JE(uE);
                for (let mE of IE.result.options)
                  if (XE = UE.match(mE.label)) {
                    let uE = mE.displayLabel ? EE ? EE(mE, XE.matched) : [] : XE.matched,
                      lE = XE.score + (mE.boost || 0);
                    if (pE(new CE(mE, IE.source, uE, lE)), "object" == typeof mE.section && "dynamic" === mE.section.rank) {
                      let {
                        name: EE
                      } = mE.section;
                      OE || (OE = Object.create(null)), OE[EE] = Math.max(lE, OE[EE] || -1e9)
                    }
                  }
              }
            } if (uE) {
            let EE = Object.create(null),
              mE = 0,
              pE = (EE, mE) => ("dynamic" === EE.rank && "dynamic" === mE.rank ? OE[mE.name] - OE[EE.name] : 0) || ("number" == typeof EE.rank ? EE.rank : 1e9) - ("number" == typeof mE.rank ? mE.rank : 1e9) || (EE.name < mE.name ? -1 : 1);
            for (let XE of uE.sort(pE)) mE -= 1e5, EE[XE.name] = mE;
            for (let uE of XE) {
              let {
                section: mE
              } = uE.completion;
              mE && (uE.score += EE["string" == typeof mE ? mE : mE.name])
            }
          }
          let UE = [],
            DE = null,
            qE = lE.compareCompletions;
          for (let CE of XE.sort(((EE, mE) => mE.score - EE.score || qE(EE.completion, mE.completion)))) {
            let EE = CE.completion;
            !DE || DE.label != EE.label || DE.detail != EE.detail || null != DE.type && null != EE.type && DE.type != EE.type || DE.apply != EE.apply || DE.boost != EE.boost ? UE.push(CE) : SE(CE.completion) > SE(DE) && (UE[UE.length - 1] = CE), DE = CE.completion
          }
          return UE
        }(EE, mE);
        if (!lE.length) return uE && EE.some((EE => EE.isPending)) ? uE.setDisabled() : null;
        let UE = mE.facet(yE).selectOnOpen ? 0 : -1;
        if (uE && uE.selected != UE && -1 != uE.selected) {
          let EE = uE.options[uE.selected].completion;
          for (let mE = 0; mE < lE.length; mE++)
            if (lE[mE].completion == EE) {
              UE = mE;
              break
            }
        }
        return new iE(lE, fE(XE, UE), {
          pos: EE.reduce(((EE, mE) => mE.hasResult() ? Math.min(EE, mE.from) : EE), 1e8),
          create: GE,
          above: OE.aboveCursor
        }, uE ? uE.timestamp : Date.now(), UE, !1)
      }
      map(EE) {
        return new iE(this.options, this.attrs, {
          ...this.tooltip,
          pos: EE.mapPos(this.tooltip.pos)
        }, this.timestamp, this.selected, this.disabled)
      }
      setDisabled() {
        return new iE(this.options, this.attrs, this.tooltip, this.timestamp, this.selected, !0)
      }
    }
    class sE {
      constructor(EE, mE, XE) {
        this.active = EE, this.id = mE, this.open = XE
      }
      static start() {
        return new sE(KE, "cm-ac-" + Math.floor(2e6 * Math.random()).toString(36), null)
      }
      update(EE) {
        let {
          state: mE
        } = EE, XE = mE.facet(yE), uE = (XE.override || mE.languageDataAt("autocomplete", IE(mE)).map(AE)).map((mE => (this.active.find((EE => EE.source == mE)) || new WE(mE, this.active.some((EE => 0 != EE.state)) ? 1 : 0)).update(EE, XE)));
        uE.length == this.active.length && uE.every(((EE, mE) => EE == this.active[mE])) && (uE = this.active);
        let OE = this.open,
          pE = EE.effects.some((EE => EE.is(NE)));
        OE && EE.docChanged && (OE = OE.map(EE.changes)), EE.selection || uE.some((mE => mE.hasResult() && EE.changes.touchesRange(mE.from, mE.to))) || ! function(EE, mE) {
          if (EE == mE) return !0;
          for (let XE = 0, uE = 0;;) {
            for (; XE < EE.length && !EE[XE].hasResult();) XE++;
            for (; uE < mE.length && !mE[uE].hasResult();) uE++;
            let OE = XE == EE.length,
              pE = uE == mE.length;
            if (OE || pE) return OE == pE;
            if (EE[XE++].result != mE[uE++].result) return !1
          }
        }(uE, this.active) || pE ? OE = iE.build(uE, mE, this.id, OE, XE, pE) : OE && OE.disabled && !uE.some((EE => EE.isPending)) && (OE = null), !OE && uE.every((EE => !EE.isPending)) && uE.some((EE => EE.hasResult())) && (uE = uE.map((EE => EE.hasResult() ? new WE(EE.source, 0) : EE)));
        for (let lE of EE.effects) lE.is(hE) && (OE = OE && OE.setSelected(lE.value, this.id));
        return uE == this.active && OE == this.open ? this : new sE(uE, this.id, OE)
      }
      get tooltip() {
        return this.open ? this.open.tooltip : null
      }
      get attrs() {
        return this.open ? this.open.attrs : this.active.length ? RE : BE
      }
    }
    const RE = {
        "aria-autocomplete": "list"
      },
      BE = {};

    function fE(EE, mE) {
      let XE = {
        "aria-autocomplete": "list",
        "aria-haspopup": "listbox",
        "aria-controls": EE
      };
      return mE > -1 && (XE["aria-activedescendant"] = EE + "-" + mE), XE
    }
    const KE = [];

    function gE(EE, mE) {
      if (EE.isUserEvent("input.complete")) {
        let XE = EE.annotation(LE);
        if (XE && mE.activateOnCompletion(XE)) return 12
      }
      let XE = EE.isUserEvent("input.type");
      return XE && mE.activateOnTyping ? 5 : XE ? 1 : EE.isUserEvent("delete.backward") ? 2 : EE.selection ? 8 : EE.docChanged ? 16 : 0
    }
    class WE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2];
        this.source = EE, this.state = mE, this.explicit = XE
      }
      hasResult() {
        return !1
      }
      get isPending() {
        return 1 == this.state
      }
      update(EE, mE) {
        let XE = gE(EE, mE),
          uE = this;
        (8 & XE || 16 & XE && this.touches(EE)) && (uE = new WE(uE.source, 0)), 4 & XE && 0 == uE.state && (uE = new WE(this.source, 1)), uE = uE.updateFor(EE, XE);
        for (let OE of EE.effects)
          if (OE.is(PE)) uE = new WE(uE.source, 1, OE.value);
          else if (OE.is(oE)) uE = new WE(uE.source, 0);
        else if (OE.is(NE))
          for (let EE of OE.value) EE.source == uE.source && (uE = EE);
        return uE
      }
      updateFor(EE, mE) {
        return this.map(EE.changes)
      }
      map(EE) {
        return this
      }
      touches(EE) {
        return EE.changes.touchesRange(IE(EE.state))
      }
    }
    class xE extends WE {
      constructor(EE, mE, XE, uE, OE, pE) {
        super(EE, 3, mE), this.limit = XE, this.result = uE, this.from = OE, this.to = pE
      }
      hasResult() {
        return !0
      }
      updateFor(EE, mE) {
        var XE;
        if (!(3 & mE)) return this.map(EE.changes);
        let uE = this.result;
        uE.map && !EE.changes.empty && (uE = uE.map(uE, EE.changes));
        let OE = EE.changes.mapPos(this.from),
          pE = EE.changes.mapPos(this.to, 1),
          UE = IE(EE.state);
        if (UE > pE || !uE || 2 & mE && (IE(EE.startState) == this.from || UE < this.limit)) return new WE(this.source, 4 & mE ? 1 : 0);
        let DE = EE.changes.mapPos(this.limit);
        return function(EE, mE, XE, uE) {
          if (!EE) return !1;
          let OE = mE.sliceDoc(XE, uE);
          return "function" == typeof EE ? EE(OE, XE, uE, mE) : cE(EE, !0).test(OE)
        }(uE.validFor, EE.state, OE, pE) ? new xE(this.source, this.explicit, DE, uE, OE, pE) : uE.update && (uE = uE.update(uE, OE, pE, new lE(EE.state, UE, !1))) ? new xE(this.source, this.explicit, DE, uE, uE.from, null !== (XE = uE.to) && void 0 !== XE ? XE : IE(EE.state)) : new WE(this.source, 1, this.explicit)
      }
      map(EE) {
        if (EE.empty) return this;
        return (this.result.map ? this.result.map(this.result, EE) : this.result) ? new xE(this.source, this.explicit, EE.mapPos(this.limit), this.result, EE.mapPos(this.from), EE.mapPos(this.to, 1)) : new WE(this.source, 0)
      }
      touches(EE) {
        return EE.changes.touchesRange(this.from, this.to)
      }
    }
    const NE = uE.H.define({
        map: (EE, mE) => EE.map((EE => EE.map(mE)))
      }),
      FE = uE.I.define({
        create: () => sE.start(),
        update: (EE, mE) => EE.update(mE),
        provide: EE => [OE.gb.from(EE, (EE => EE.tooltip)), OE.f.contentAttributes.from(EE, (EE => EE.attrs))]
      });

    function wE(EE, mE) {
      const XE = mE.completion.apply || mE.completion.label;
      let uE = EE.state.field(FE).active.find((EE => EE.source == mE.source));
      return uE instanceof xE && ("string" == typeof XE ? EE.dispatch({
        ...ME(EE.state, XE, uE.from, uE.to),
        annotations: LE.of(mE.completion)
      }) : XE(EE, mE.completion, uE.from, uE.to), !0)
    }
    const GE = QE(FE, wE);

    function vE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : "option";
      return XE => {
        let uE = XE.state.field(FE, !1);
        if (!uE || !uE.open || uE.open.disabled || Date.now() - uE.open.timestamp < XE.state.facet(yE).interactionDelay) return !1;
        let pE, lE = 1;
        "page" == mE && (pE = (0, OE.z)(XE, uE.open.tooltip)) && (lE = Math.max(2, Math.floor(pE.dom.offsetHeight / pE.dom.querySelector("li").offsetHeight) - 1));
        let {
          length: UE
        } = uE.open.options, DE = uE.open.selected > -1 ? uE.open.selected + lE * (EE ? 1 : -1) : EE ? 0 : UE - 1;
        return DE < 0 ? DE = "page" == mE ? 0 : UE - 1 : DE >= UE && (DE = "page" == mE ? UE - 1 : 0), XE.dispatch({
          effects: hE.of(DE)
        }), !0
      }
    }
    const nE = EE => !!EE.state.field(FE, !1) && (EE.dispatch({
      effects: PE.of(!0)
    }), !0);
    class VE {
      constructor(EE, mE) {
        this.active = EE, this.context = mE, this.time = Date.now(), this.updates = [], this.done = void 0
      }
    }
    const YE = OE.m.fromClass(class {
        constructor(EE) {
          this.view = EE, this.debounceUpdate = -1, this.running = [], this.debounceAccept = -1, this.pendingStart = !1, this.composing = 0;
          for (let mE of EE.state.field(FE).active) mE.isPending && this.startQuery(mE)
        }
        update(EE) {
          let mE = EE.state.field(FE),
            XE = EE.state.facet(yE);
          if (!EE.selectionSet && !EE.docChanged && EE.startState.field(FE) == mE) return;
          let uE = EE.transactions.some((EE => {
            let mE = gE(EE, XE);
            return 8 & mE || (EE.selection || EE.docChanged) && !(3 & mE)
          }));
          for (let UE = 0; UE < this.running.length; UE++) {
            let mE = this.running[UE];
            if (uE || mE.context.abortOnDocChange && EE.docChanged || mE.updates.length + EE.transactions.length > 50 && Date.now() - mE.time > 1e3) {
              for (let EE of mE.context.abortListeners) try {
                EE()
              } catch (lE) {
                (0, OE.V)(this.view.state, lE)
              }
              mE.context.abortListeners = null, this.running.splice(UE--, 1)
            } else mE.updates.push(...EE.transactions)
          }
          this.debounceUpdate > -1 && clearTimeout(this.debounceUpdate), EE.transactions.some((EE => EE.effects.some((EE => EE.is(PE))))) && (this.pendingStart = !0);
          let pE = this.pendingStart ? 50 : XE.activateOnTypingDelay;
          if (this.debounceUpdate = mE.active.some((EE => EE.isPending && !this.running.some((mE => mE.active.source == EE.source)))) ? setTimeout((() => this.startUpdate()), pE) : -1, 0 != this.composing)
            for (let OE of EE.transactions) OE.isUserEvent("input.type") ? this.composing = 2 : 2 == this.composing && OE.selection && (this.composing = 3)
        }
        startUpdate() {
          this.debounceUpdate = -1, this.pendingStart = !1;
          let {
            state: EE
          } = this.view, mE = EE.field(FE);
          for (let XE of mE.active) XE.isPending && !this.running.some((EE => EE.active.source == XE.source)) && this.startQuery(XE);
          this.running.length && mE.open && mE.open.disabled && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(yE).updateSyncTime))
        }
        startQuery(EE) {
          let {
            state: mE
          } = this.view, XE = IE(mE), uE = new lE(mE, XE, EE.explicit, this.view), pE = new VE(EE, uE);
          this.running.push(pE), Promise.resolve(EE.source(uE)).then((EE => {
            pE.context.aborted || (pE.done = EE || null, this.scheduleAccept())
          }), (EE => {
            this.view.dispatch({
              effects: oE.of(null)
            }), (0, OE.V)(this.view.state, EE)
          }))
        }
        scheduleAccept() {
          this.running.every((EE => void 0 !== EE.done)) ? this.accept() : this.debounceAccept < 0 && (this.debounceAccept = setTimeout((() => this.accept()), this.view.state.facet(yE).updateSyncTime))
        }
        accept() {
          var EE;
          this.debounceAccept > -1 && clearTimeout(this.debounceAccept), this.debounceAccept = -1;
          let mE = [],
            XE = this.view.state.facet(yE),
            uE = this.view.state.field(FE);
          for (let OE = 0; OE < this.running.length; OE++) {
            let pE = this.running[OE];
            if (void 0 === pE.done) continue;
            if (this.running.splice(OE--, 1), pE.done) {
              let uE = IE(pE.updates.length ? pE.updates[0].startState : this.view.state),
                OE = Math.min(uE, pE.done.from + (pE.active.explicit ? 0 : 1)),
                lE = new xE(pE.active.source, pE.active.explicit, OE, pE.done, pE.done.from, null !== (EE = pE.done.to) && void 0 !== EE ? EE : uE);
              for (let EE of pE.updates) lE = lE.update(EE, XE);
              if (lE.hasResult()) {
                mE.push(lE);
                continue
              }
            }
            let lE = uE.active.find((EE => EE.source == pE.active.source));
            if (lE && lE.isPending)
              if (null == pE.done) {
                let EE = new WE(pE.active.source, 0);
                for (let mE of pE.updates) EE = EE.update(mE, XE);
                EE.isPending || mE.push(EE)
              } else this.startQuery(lE)
          }(mE.length || uE.open && uE.open.disabled) && this.view.dispatch({
            effects: NE.of(mE)
          })
        }
      }, {
        eventHandlers: {
          blur(EE) {
            let mE = this.view.state.field(FE, !1);
            if (mE && mE.tooltip && this.view.state.facet(yE).closeOnBlur) {
              let XE = mE.open && (0, OE.z)(this.view, mE.open.tooltip);
              XE && XE.dom.contains(EE.relatedTarget) || setTimeout((() => this.view.dispatch({
                effects: oE.of(null)
              })), 10)
            }
          },
          compositionstart() {
            this.composing = 1
          },
          compositionend() {
            3 == this.composing && setTimeout((() => this.view.dispatch({
              effects: PE.of(!1)
            })), 20), this.composing = 0
          }
        }
      }),
      kE = "object" == typeof navigator && /Win/.test(navigator.platform),
      rE = uE.x.highest(OE.f.domEventHandlers({
        keydown(EE, mE) {
          let XE = mE.state.field(FE, !1);
          if (!XE || !XE.open || XE.open.disabled || XE.open.selected < 0 || EE.key.length > 1 || EE.ctrlKey && (!kE || !EE.altKey) || EE.metaKey) return !1;
          let uE = XE.open.options[XE.open.selected],
            OE = XE.active.find((EE => EE.source == uE.source)),
            pE = uE.completion.commitCharacters || OE.result.commitCharacters;
          return pE && pE.indexOf(EE.key) > -1 && wE(mE, uE), !1
        }
      })),
      ZE = OE.f.baseTheme({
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
    class dE {
      constructor(EE, mE, XE, uE) {
        this.field = EE, this.line = mE, this.from = XE, this.to = uE
      }
    }
    class aE {
      constructor(EE, mE, XE) {
        this.field = EE, this.from = mE, this.to = XE
      }
      map(EE) {
        let mE = EE.mapPos(this.from, -1, uE.v.TrackDel),
          XE = EE.mapPos(this.to, 1, uE.v.TrackDel);
        return null == mE || null == XE ? null : new aE(this.field, mE, XE)
      }
    }
    class tE {
      constructor(EE, mE) {
        this.lines = EE, this.fieldPositions = mE
      }
      instantiate(EE, mE) {
        let XE = [],
          uE = [mE],
          OE = EE.doc.lineAt(mE),
          lE = /^\s*/.exec(OE.text)[0];
        for (let DE of this.lines) {
          if (XE.length) {
            let XE = lE,
              OE = /^\t*/.exec(DE)[0].length;
            for (let mE = 0; mE < OE; mE++) XE += EE.facet(pE.R);
            uE.push(mE + XE.length - OE), DE = XE + DE.slice(OE)
          }
          XE.push(DE), mE += DE.length + 1
        }
        let UE = this.fieldPositions.map((EE => new aE(EE.field, uE[EE.line] + EE.from, uE[EE.line] + EE.to)));
        return {
          text: XE,
          Dc: UE
        }
      }
      static parse(EE) {
        let mE, XE = [],
          uE = [],
          OE = [];
        for (let pE of EE.split(/\r\n?|\n/)) {
          for (; mE = /[#$]\{(?:(\d+)(?::([^{}]*))?|((?:\\[{}]|[^{}])*))\}/.exec(pE);) {
            let EE = mE[1] ? +mE[1] : null,
              lE = mE[2] || mE[3] || "",
              UE = -1,
              DE = lE.replace(/\\[{}]/g, (EE => EE[1]));
            for (let mE = 0; mE < XE.length; mE++)(null != EE ? XE[mE].seq == EE : DE && XE[mE].name == DE) && (UE = mE);
            if (UE < 0) {
              let mE = 0;
              for (; mE < XE.length && (null == EE || null != XE[mE].seq && XE[mE].seq < EE);) mE++;
              XE.splice(mE, 0, {
                seq: EE,
                name: DE
              }), UE = mE;
              for (let EE of OE) EE.field >= UE && EE.field++
            }
            for (let XE of OE)
              if (XE.line == uE.length && XE.from > mE.index) {
                let EE = mE[2] ? 3 + (mE[1] || "").length : 2;
                XE.from -= EE, XE.to -= EE
              } OE.push(new dE(UE, uE.length, mE.index, mE.index + DE.length)), pE = pE.slice(0, mE.index) + lE + pE.slice(mE.index + mE[0].length)
          }
          pE = pE.replace(/\\([{}])/g, ((EE, mE, XE) => {
            for (let pE of OE) pE.line == uE.length && pE.from > XE && (pE.from--, pE.to--);
            return mE
          })), uE.push(pE)
        }
        return new tE(uE, OE)
      }
    }
    let Em = OE.b.widget({
        widget: new class extends OE.o {
          toDOM() {
            let EE = document.createElement("span");
            return EE.className = "cm-snippetFieldPosition", EE
          }
          ignoreEvent() {
            return !1
          }
        }
      }),
      mm = OE.b.mark({
        class: "cm-snippetField"
      });
    class Xm {
      constructor(EE, mE) {
        this.Dc = EE, this.active = mE, this.deco = OE.b.set(EE.map((EE => (EE.from == EE.to ? Em : mm).range(EE.from, EE.to))), !0)
      }
      map(EE) {
        let mE = [];
        for (let XE of this.Dc) {
          let uE = XE.map(EE);
          if (!uE) return null;
          mE.push(uE)
        }
        return new Xm(mE, this.active)
      }
      selectionInsideField(EE) {
        return EE.Dc.every((EE => this.Dc.some((mE => mE.field == this.active && mE.from <= EE.from && mE.to >= EE.to))))
      }
    }
    const um = uE.H.define({
        map: (EE, mE) => EE && EE.map(mE)
      }),
      Om = uE.H.define(),
      pm = uE.I.define({
        create: () => null,
        update(EE, mE) {
          for (let XE of mE.effects) {
            if (XE.is(um)) return XE.value;
            if (XE.is(Om) && EE) return new Xm(EE.Dc, XE.value)
          }
          return EE && mE.docChanged && (EE = EE.map(mE.changes)), EE && mE.selection && !EE.selectionInsideField(mE.selection) && (EE = null), EE
        },
        provide: EE => OE.f.DX.from(EE, (EE => EE ? EE.deco : OE.b.none))
      });

    function lm(EE, mE) {
      return uE.m.create(EE.filter((EE => EE.field == mE)).map((EE => uE.m.range(EE.from, EE.to))))
    }

    function Um(EE) {
      let mE = tE.parse(EE);
      return (EE, XE, OE, pE) => {
        let {
          text: lE,
          Dc: UE
        } = mE.instantiate(EE.state, OE), {
          main: DE
        } = EE.state.selection, qE = {
          changes: {
            from: OE,
            to: pE == DE.from ? DE.to : pE,
            insert: uE.L.of(lE)
          },
          scrollIntoView: !0,
          annotations: XE ? [LE.of(XE), uE.P.userEvent.of("input.complete")] : void 0
        };
        if (UE.length && (qE.selection = lm(UE, 0)), UE.some((EE => EE.field > 0))) {
          let mE = new Xm(UE, 0),
            XE = qE.effects = [um.of(mE)];
          void 0 === EE.state.field(pm, !1) && XE.push(uE.H.appendConfig.of([pm, Im, Lm, ZE]))
        }
        EE.dispatch(EE.state.update(qE))
      }
    }

    function Dm(EE) {
      return mE => {
        let {
          state: XE,
          dispatch: uE
        } = mE, OE = XE.field(pm, !1);
        if (!OE || EE < 0 && 0 == OE.active) return !1;
        let pE = OE.active + EE,
          lE = EE > 0 && !OE.Dc.some((mE => mE.field == pE + EE));
        return uE(XE.update({
          selection: lm(OE.Dc, pE),
          effects: um.of(lE ? null : new Xm(OE.Dc, pE)),
          scrollIntoView: !0
        })), !0
      }
    }
    const qm = [{
        key: "Tab",
        run: Dm(1),
        shift: Dm(-1)
      }, {
        key: "Escape",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE;
          return !!mE.field(pm, !1) && (XE(mE.update({
            effects: um.of(null)
          })), !0)
        }
      }],
      Cm = uE.s.define({
        combine: EE => EE.length ? EE[0] : qm
      }),
      Im = uE.x.highest(OE.N.compute([Cm], (EE => EE.facet(Cm))));

    function cm(EE, mE) {
      return {
        ...mE,
        apply: Um(EE)
      }
    }
    const Lm = OE.f.domEventHandlers({
      mousedown(EE, mE) {
        let XE, uE = mE.state.field(pm, !1);
        if (!uE || null == (XE = mE.posAtCoords({
            x: EE.clientX,
            y: EE.clientY
          }))) return !1;
        let OE = uE.Dc.find((EE => EE.from <= XE && EE.to >= XE));
        return !(!OE || OE.field == uE.active) && (mE.dispatch({
          selection: lm(uE.Dc, OE.field),
          effects: um.of(uE.Dc.some((EE => EE.field > OE.field)) ? new Xm(uE.Dc, OE.field) : null),
          scrollIntoView: !0
        }), !0)
      }
    });
    const Mm = {
        brackets: ["(", "[", "{", "'", '"'],
        before: ")]}:;>",
        stringPrefixes: []
      },
      em = uE.H.define({
        map(EE, mE) {
          let XE = mE.mapPos(EE, -1, uE.v.TrackAfter);
          return null == XE ? void 0 : XE
        }
      }),
      Am = new class extends uE.F {};
    Am.startSide = 1, Am.endSide = -1;
    const Pm = uE.I.define({
      create: () => uE.E.empty,
      update(EE, mE) {
        if (EE = EE.map(mE.changes), mE.selection) {
          let XE = mE.state.doc.lineAt(mE.selection.main.head);
          EE = EE.update({
            filter: EE => EE >= XE.from && EE <= XE.to
          })
        }
        for (let XE of mE.effects) XE.is(em) && (EE = EE.update({
          add: [Am.range(XE.value, XE.value + 1)]
        }));
        return EE
      }
    });

    function om() {
      return [Hm, Pm]
    }
    const Jm = "()[]{}<>\xab\xbb\xbb\xab\uff3b\uff3d\uff5b\uff5d";

    function Tm(EE) {
      for (let mE = 0; mE < 16; mE += 2)
        if (Jm.charCodeAt(mE) == EE) return Jm.charAt(mE + 1);
      return (0, uE.$)(EE < 128 ? EE : EE + 1)
    }

    function ym(EE, mE) {
      return EE.languageDataAt("closeBrackets", mE)[0] || Mm
    }
    const bm = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      Hm = OE.f.inputHandler.of(((EE, mE, XE, OE) => {
        if ((bm ? EE.composing : EE.compositionStarted) || EE.state.readOnly) return !1;
        let pE = EE.state.selection.main;
        if (OE.length > 2 || 2 == OE.length && 1 == (0, uE.R)((0, uE.Q)(OE, 0)) || mE != pE.from || XE != pE.to) return !1;
        let lE = function(EE, mE) {
          let XE = ym(EE, EE.selection.main.head),
            OE = XE.brackets || Mm.brackets;
          for (let pE of OE) {
            let lE = Tm((0, uE.Q)(pE, 0));
            if (mE == pE) return lE == pE ? im(EE, pE, OE.indexOf(pE + pE + pE) > -1, XE) : Qm(EE, pE, lE, XE.before || Mm.before);
            if (mE == lE && jm(EE, EE.selection.main.from)) return Sm(EE, pE, lE)
          }
          return null
        }(EE.state, OE);
        return !!lE && (EE.dispatch(lE), !0)
      })),
      hm = [{
        key: "Backspace",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE;
          if (mE.readOnly) return !1;
          let OE = ym(mE, mE.selection.main.head).brackets || Mm.brackets,
            pE = null,
            lE = mE.changeByRange((EE => {
              if (EE.empty) {
                let XE = function(EE, mE) {
                  let XE = EE.sliceString(mE - 2, mE);
                  return (0, uE.R)((0, uE.Q)(XE, 0)) == XE.length ? XE : XE.slice(1)
                }(mE.doc, EE.head);
                for (let pE of OE)
                  if (pE == XE && zm(mE.doc, EE.head) == Tm((0, uE.Q)(pE, 0))) return {
                    changes: {
                      from: EE.head - pE.length,
                      to: EE.head + pE.length
                    },
                    range: uE.m.cursor(EE.head - pE.length)
                  }
              }
              return {
                range: pE = EE
              }
            }));
          return pE || XE(mE.update(lE, {
            scrollIntoView: !0,
            userEvent: "delete.backward"
          })), !pE
        }
      }];

    function jm(EE, mE) {
      let XE = !1;
      return EE.field(Pm).between(0, EE.doc.length, (EE => {
        EE == mE && (XE = !0)
      })), XE
    }

    function zm(EE, mE) {
      let XE = EE.sliceString(mE, mE + 2);
      return XE.slice(0, (0, uE.R)((0, uE.Q)(XE, 0)))
    }

    function Qm(EE, mE, XE, OE) {
      let pE = null,
        lE = EE.changeByRange((lE => {
          if (!lE.empty) return {
            changes: [{
              insert: mE,
              from: lE.from
            }, {
              insert: XE,
              from: lE.to
            }],
            effects: em.of(lE.to + mE.length),
            range: uE.m.range(lE.anchor + mE.length, lE.head + mE.length)
          };
          let UE = zm(EE.doc, lE.head);
          return !UE || /\s/.test(UE) || OE.indexOf(UE) > -1 ? {
            changes: {
              insert: mE + XE,
              from: lE.head
            },
            effects: em.of(lE.head + mE.length),
            range: uE.m.cursor(lE.head + mE.length)
          } : {
            range: pE = lE
          }
        }));
      return pE ? null : EE.update(lE, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function Sm(EE, mE, XE) {
      let OE = null,
        pE = EE.changeByRange((mE => mE.empty && zm(EE.doc, mE.head) == XE ? {
          changes: {
            from: mE.head,
            to: mE.head + XE.length,
            insert: XE
          },
          range: uE.m.cursor(mE.head + XE.length)
        } : OE = {
          range: mE
        }));
      return OE ? null : EE.update(pE, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function im(EE, mE, XE, OE) {
      let lE = OE.stringPrefixes || Mm.stringPrefixes,
        UE = null,
        DE = EE.changeByRange((OE => {
          if (!OE.empty) return {
            changes: [{
              insert: mE,
              from: OE.from
            }, {
              insert: mE,
              from: OE.to
            }],
            effects: em.of(OE.to + mE.length),
            range: uE.m.range(OE.anchor + mE.length, OE.head + mE.length)
          };
          let DE, qE = OE.head,
            CE = zm(EE.doc, qE);
          if (CE == mE) {
            if (sm(EE, qE)) return {
              changes: {
                insert: mE + mE,
                from: qE
              },
              effects: em.of(qE + mE.length),
              range: uE.m.cursor(qE + mE.length)
            };
            if (jm(EE, qE)) {
              let OE = XE && EE.sliceDoc(qE, qE + 3 * mE.length) == mE + mE + mE ? mE + mE + mE : mE;
              return {
                changes: {
                  from: qE,
                  to: qE + OE.length,
                  insert: OE
                },
                range: uE.m.cursor(qE + OE.length)
              }
            }
          } else {
            if (XE && EE.sliceDoc(qE - 2 * mE.length, qE) == mE + mE && (DE = Rm(EE, qE - 2 * mE.length, lE)) > -1 && sm(EE, DE)) return {
              changes: {
                insert: mE + mE + mE + mE,
                from: qE
              },
              effects: em.of(qE + mE.length),
              range: uE.m.cursor(qE + mE.length)
            };
            if (EE.charCategorizer(qE)(CE) != uE.i.Word && Rm(EE, qE, lE) > -1 && ! function(EE, mE, XE, uE) {
                let OE = (0, pE.db)(EE).resolveInner(mE, -1),
                  lE = uE.reduce(((EE, mE) => Math.max(EE, mE.length)), 0);
                for (let pE = 0; pE < 5; pE++) {
                  let pE = EE.sliceDoc(OE.from, Math.min(OE.to, OE.from + XE.length + lE)),
                    UE = pE.indexOf(XE);
                  if (!UE || UE > -1 && uE.indexOf(pE.slice(0, UE)) > -1) {
                    let mE = OE.firstChild;
                    for (; mE && mE.from == OE.from && mE.to - mE.from > XE.length + UE;) {
                      if (EE.sliceDoc(mE.to - XE.length, mE.to) == XE) return !1;
                      mE = mE.firstChild
                    }
                    return !0
                  }
                  let DE = OE.to == mE && OE.parent;
                  if (!DE) break;
                  OE = DE
                }
                return !1
              }(EE, qE, mE, lE)) return {
              changes: {
                insert: mE + mE,
                from: qE
              },
              effects: em.of(qE + mE.length),
              range: uE.m.cursor(qE + mE.length)
            }
          }
          return {
            range: UE = OE
          }
        }));
      return UE ? null : EE.update(DE, {
        scrollIntoView: !0,
        userEvent: "input.type"
      })
    }

    function sm(EE, mE) {
      let XE = (0, pE.db)(EE).resolveInner(mE + 1);
      return XE.parent && XE.from == mE
    }

    function Rm(EE, mE, XE) {
      let OE = EE.charCategorizer(mE);
      if (OE(EE.sliceDoc(mE - 1, mE)) != uE.i.Word) return mE;
      for (let pE of XE) {
        let XE = mE - pE.length;
        if (EE.sliceDoc(XE, mE) == pE && OE(EE.sliceDoc(XE - 1, XE)) != uE.i.Word) return XE
      }
      return -1
    }

    function Bm() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [rE, FE, yE.of(EE), YE, Km, ZE]
    }
    const fm = [{
        key: "Ctrl-Space",
        run: nE
      }, {
        mac: "Alt-`",
        run: nE
      }, {
        mac: "Alt-i",
        run: nE
      }, {
        key: "Escape",
        run: EE => {
          let mE = EE.state.field(FE, !1);
          return !(!mE || !mE.active.some((EE => 0 != EE.state))) && (EE.dispatch({
            effects: oE.of(null)
          }), !0)
        }
      }, {
        key: "ArrowDown",
        run: vE(!0)
      }, {
        key: "ArrowUp",
        run: vE(!1)
      }, {
        key: "PageDown",
        run: vE(!0, "page")
      }, {
        key: "PageUp",
        run: vE(!1, "page")
      }, {
        key: "Enter",
        run: EE => {
          let mE = EE.state.field(FE, !1);
          return !(EE.state.readOnly || !mE || !mE.open || mE.open.selected < 0 || mE.open.disabled || Date.now() - mE.open.timestamp < EE.state.facet(yE).interactionDelay) && wE(EE, mE.open.options[mE.open.selected])
        }
      }],
      Km = uE.x.highest(OE.N.computeN([yE], (EE => EE.facet(yE).defaultKeymap ? [fm] : [])))
  },
  54144: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => qE,
      f: () => cE,
      g: () => CE,
      j: () => IE
    });
    var uE = XE(53995);
    class OE {
      constructor(EE, mE, XE, uE) {
        this.origin = EE, this.changes = mE, this.effects = XE, this.clientID = uE
      }
    }
    class pE {
      constructor(EE, mE) {
        this.version = EE, this.unconfirmed = mE
      }
    }
    const lE = uE.s.define({
        combine(EE) {
          let mE = (0, uE.T)(EE, {
            startVersion: 0,
            clientID: null,
            sharedEffects: () => []
          }, {
            generatedID: EE => EE
          });
          return null == mE.clientID && (mE.clientID = EE.length && EE[0].generatedID || ""), mE
        }
      }),
      UE = uE.d.define(),
      DE = uE.I.define({
        create: EE => new pE(EE.facet(lE).startVersion, []),
        update(EE, mE) {
          let XE = mE.annotation(UE);
          if (XE) return XE;
          let {
            sharedEffects: uE,
            clientID: DE
          } = mE.startState.facet(lE), qE = uE(mE);
          return qE.length || !mE.changes.empty ? new pE(EE.version, EE.unconfirmed.concat(new OE(mE, mE.changes, qE, DE))) : EE
        }
      });

    function qE() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [DE, lE.of(Object.assign({
        generatedID: Math.floor(1e9 * Math.random()).toString(36)
      }, EE))]
    }

    function CE(EE, mE) {
      let {
        version: XE,
        unconfirmed: qE
      } = EE.field(DE), {
        clientID: CE
      } = EE.facet(lE);
      XE += mE.length;
      let IE = [],
        cE = null,
        LE = 0;
      for (let OE of mE) {
        let EE = LE < qE.length ? qE[LE] : null;
        EE && EE.clientID == OE.clientID ? (cE && (cE = cE.map(EE.changes, !0)), IE = uE.H.mapEffects(IE, OE.changes), LE++) : (IE = uE.H.mapEffects(IE, OE.changes), OE.effects && (IE = IE.concat(OE.effects)), cE = cE ? cE.compose(OE.changes) : OE.changes)
      }
      if (LE && (qE = qE.slice(LE)), qE.length && (cE && (qE = qE.map((EE => {
          let mE = EE.changes.map(cE);
          return cE = cE.map(EE.changes, !0), new OE(EE.origin, mE, uE.H.mapEffects(EE.effects, cE), CE)
        }))), IE.length)) {
        let EE = qE.reduce(((EE, mE) => EE.compose(mE.changes)), uE.ChangeSet.empty(qE[0].changes.length));
        IE = uE.H.mapEffects(IE, EE)
      }
      return cE ? EE.update({
        changes: cE,
        effects: IE,
        annotations: [uE.P.addToHistory.of(!1), uE.P.remote.of(!0), UE.of(new pE(XE, qE))],
        filter: !1
      }) : EE.update({
        annotations: [UE.of(new pE(XE, qE))]
      })
    }

    function IE(EE) {
      return EE.field(DE).unconfirmed
    }

    function cE(EE) {
      return EE.field(DE).version
    }
  },
  54032: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => em
    });
    var uE = XE(54025);
    class OE {
      constructor(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
        let qE = arguments.length > 9 && void 0 !== arguments[9] ? arguments[9] : 0,
          CE = arguments.length > 10 ? arguments[10] : void 0;
        this.p = EE, this.stack = mE, this.state = XE, this.reducePos = uE, this.pos = OE, this.score = pE, this.buffer = lE, this.bufferBase = UE, this.curContext = DE, this.lookAhead = qE, this.parent = CE
      }
      toString() {
        return `[${this.stack.filter(((EE,mE)=>mE%3==0)).concat(this.state)}]@${this.pos}${this.score?"!"+this.score:""}`
      }
      static start(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          uE = EE.parser.context;
        return new OE(EE, [], mE, XE, XE, 0, [], 0, uE ? new pE(uE, uE.start) : null, 0, null)
      }
      get context() {
        return this.curContext ? this.curContext.context : null
      }
      pushState(EE, mE) {
        this.stack.push(this.state, mE, this.bufferBase + this.buffer.length), this.state = EE
      }
      reduce(EE) {
        var mE;
        let XE = EE >> 19,
          uE = 65535 & EE,
          {
            parser: OE
          } = this.p,
          pE = this.reducePos < this.pos - 25 && this.setLookAhead(this.pos),
          lE = OE.dynamicPrecedence(uE);
        if (lE && (this.score += lE), 0 == XE) return this.pushState(OE.getGoto(this.state, uE, !0), this.reducePos), uE < OE.minRepeatTerm && this.storeNode(uE, this.reducePos, this.reducePos, pE ? 8 : 4, !0), void this.reduceContext(uE, this.reducePos);
        let UE = this.stack.length - 3 * (XE - 1) - (262144 & EE ? 6 : 0),
          DE = UE ? this.stack[UE - 2] : this.p.Dc[0].from,
          qE = this.reducePos - DE;
        qE >= 2e3 && !(null === (mE = this.p.parser.nodeSet.types[uE]) || void 0 === mE ? void 0 : mE.isAnonymous) && (DE == this.p.lastBigReductionStart ? (this.p.bigReductionCount++, this.p.lastBigReductionSize = qE) : this.p.lastBigReductionSize < qE && (this.p.bigReductionCount = 1, this.p.lastBigReductionStart = DE, this.p.lastBigReductionSize = qE));
        let CE = UE ? this.stack[UE - 1] : 0,
          IE = this.bufferBase + this.buffer.length - CE;
        if (uE < OE.minRepeatTerm || 131072 & EE) {
          let EE = OE.stateFlag(this.state, 1) ? this.pos : this.reducePos;
          this.storeNode(uE, DE, EE, IE + 4, !0)
        }
        if (262144 & EE) this.state = this.stack[UE];
        else {
          let EE = this.stack[UE - 3];
          this.state = OE.getGoto(EE, uE, !0)
        }
        for (; this.stack.length > UE;) this.stack.pop();
        this.reduceContext(uE, DE)
      }
      storeNode(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 4,
          OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4];
        if (0 == EE && (!this.stack.length || this.stack[this.stack.length - 1] < this.buffer.length + this.bufferBase)) {
          let EE = this,
            uE = this.buffer.length;
          if (0 == uE && EE.parent && (uE = EE.bufferBase - EE.parent.bufferBase, EE = EE.parent), uE > 0 && 0 == EE.buffer[uE - 4] && EE.buffer[uE - 1] > -1) {
            if (mE == XE) return;
            if (EE.buffer[uE - 2] >= mE) return void(EE.buffer[uE - 2] = XE)
          }
        }
        if (OE && this.pos != XE) {
          let OE = this.buffer.length;
          if (OE > 0 && (0 != this.buffer[OE - 4] || this.buffer[OE - 1] < 0)) {
            let EE = !1;
            for (let mE = OE; mE > 0 && this.buffer[mE - 2] > XE; mE -= 4)
              if (this.buffer[mE - 1] >= 0) {
                EE = !0;
                break
              } if (EE)
              for (; OE > 0 && this.buffer[OE - 2] > XE;) this.buffer[OE] = this.buffer[OE - 4], this.buffer[OE + 1] = this.buffer[OE - 3], this.buffer[OE + 2] = this.buffer[OE - 2], this.buffer[OE + 3] = this.buffer[OE - 1], OE -= 4, uE > 4 && (uE -= 4)
          }
          this.buffer[OE] = EE, this.buffer[OE + 1] = mE, this.buffer[OE + 2] = XE, this.buffer[OE + 3] = uE
        } else this.buffer.push(EE, mE, XE, uE)
      }
      shift(EE, mE, XE, uE) {
        if (131072 & EE) this.pushState(65535 & EE, this.pos);
        else if (0 == (262144 & EE)) {
          let OE = EE,
            {
              parser: pE
            } = this.p;
          this.pos = uE;
          let lE = pE.stateFlag(OE, 1);
          !lE && (uE > XE || mE <= pE.maxNode) && (this.reducePos = uE), this.pushState(OE, lE ? XE : Math.min(XE, this.reducePos)), this.shiftContext(mE, XE), mE <= pE.maxNode && this.buffer.push(mE, XE, uE, 4)
        } else this.pos = uE, this.shiftContext(mE, XE), mE <= this.p.parser.maxNode && this.buffer.push(mE, XE, uE, 4)
      }
      apply(EE, mE, XE, uE) {
        65536 & EE ? this.reduce(EE) : this.shift(EE, mE, XE, uE)
      }
      useNode(EE, mE) {
        let XE = this.p.reused.length - 1;
        (XE < 0 || this.p.reused[XE] != EE) && (this.p.reused.push(EE), XE++);
        let uE = this.pos;
        this.reducePos = this.pos = uE + EE.length, this.pushState(mE, uE), this.buffer.push(XE, uE, this.reducePos, -1), this.curContext && this.updateContext(this.curContext.tracker.reuse(this.curContext.context, EE, this, this.p.stream.reset(this.pos - EE.length)))
      }
      split() {
        let EE = this,
          mE = EE.buffer.length;
        for (; mE > 0 && EE.buffer[mE - 2] > EE.reducePos;) mE -= 4;
        let XE = EE.buffer.slice(mE),
          uE = EE.bufferBase + mE;
        for (; EE && uE == EE.bufferBase;) EE = EE.parent;
        return new OE(this.p, this.stack.slice(), this.state, this.reducePos, this.pos, this.score, XE, uE, this.curContext, this.lookAhead, EE)
      }
      recoverByDelete(EE, mE) {
        let XE = EE <= this.p.parser.maxNode;
        XE && this.storeNode(EE, this.pos, mE, 4), this.storeNode(0, this.pos, mE, XE ? 8 : 4), this.pos = this.reducePos = mE, this.score -= 190
      }
      canShift(EE) {
        for (let mE = new lE(this);;) {
          let XE = this.p.parser.stateSlot(mE.state, 4) || this.p.parser.hasAction(mE.state, EE);
          if (0 == XE) return !1;
          if (0 == (65536 & XE)) return !0;
          mE.reduce(XE)
        }
      }
      recoverByInsert(EE) {
        if (this.stack.length >= 300) return [];
        let mE = this.p.parser.nextStates(this.state);
        if (mE.length > 8 || this.stack.length >= 120) {
          let XE = [];
          for (let uE, OE = 0; OE < mE.length; OE += 2)(uE = mE[OE + 1]) != this.state && this.p.parser.hasAction(uE, EE) && XE.push(mE[OE], uE);
          if (this.stack.length < 120)
            for (let EE = 0; XE.length < 8 && EE < mE.length; EE += 2) {
              let uE = mE[EE + 1];
              XE.some(((EE, mE) => 1 & mE && EE == uE)) || XE.push(mE[EE], uE)
            }
          mE = XE
        }
        let XE = [];
        for (let uE = 0; uE < mE.length && XE.length < 4; uE += 2) {
          let EE = mE[uE + 1];
          if (EE == this.state) continue;
          let OE = this.split();
          OE.pushState(EE, this.pos), OE.storeNode(0, OE.pos, OE.pos, 4, !0), OE.shiftContext(mE[uE], this.pos), OE.reducePos = this.pos, OE.score -= 200, XE.push(OE)
        }
        return XE
      }
      forceReduce() {
        let {
          parser: EE
        } = this.p, mE = EE.stateSlot(this.state, 5);
        if (0 == (65536 & mE)) return !1;
        if (!EE.validAction(this.state, mE)) {
          let XE = mE >> 19,
            uE = 65535 & mE,
            OE = this.stack.length - 3 * XE;
          if (OE < 0 || EE.getGoto(this.stack[OE], uE, !1) < 0) {
            let EE = this.findForcedReduction();
            if (null == EE) return !1;
            mE = EE
          }
          this.storeNode(0, this.pos, this.pos, 4, !0), this.score -= 100
        }
        return this.reducePos = this.pos, this.reduce(mE), !0
      }
      findForcedReduction() {
        let {
          parser: EE
        } = this.p, mE = [], XE = (uE, OE) => {
          if (!mE.includes(uE)) return mE.push(uE), EE.allActions(uE, (mE => {
            if (393216 & mE);
            else if (65536 & mE) {
              let XE = (mE >> 19) - OE;
              if (XE > 1) {
                let uE = 65535 & mE,
                  OE = this.stack.length - 3 * XE;
                if (OE >= 0 && EE.getGoto(this.stack[OE], uE, !1) >= 0) return XE << 19 | 65536 | uE
              }
            } else {
              let EE = XE(mE, OE + 1);
              if (null != EE) return EE
            }
          }))
        };
        return XE(this.state, 0)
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
          parser: EE
        } = this.p;
        return 65535 == EE.data[EE.stateSlot(this.state, 1)] && !EE.stateSlot(this.state, 4)
      }
      restart() {
        this.storeNode(0, this.pos, this.pos, 4, !0), this.state = this.stack[0], this.stack.length = 0
      }
      sameState(EE) {
        if (this.state != EE.state || this.stack.length != EE.stack.length) return !1;
        for (let mE = 0; mE < this.stack.length; mE += 3)
          if (this.stack[mE] != EE.stack[mE]) return !1;
        return !0
      }
      get parser() {
        return this.p.parser
      }
      dialectEnabled(EE) {
        return this.p.parser.dialect.flags[EE]
      }
      shiftContext(EE, mE) {
        this.curContext && this.updateContext(this.curContext.tracker.shift(this.curContext.context, EE, this, this.p.stream.reset(mE)))
      }
      reduceContext(EE, mE) {
        this.curContext && this.updateContext(this.curContext.tracker.reduce(this.curContext.context, EE, this, this.p.stream.reset(mE)))
      }
      emitContext() {
        let EE = this.buffer.length - 1;
        (EE < 0 || -3 != this.buffer[EE]) && this.buffer.push(this.curContext.hash, this.pos, this.pos, -3)
      }
      emitLookAhead() {
        let EE = this.buffer.length - 1;
        (EE < 0 || -4 != this.buffer[EE]) && this.buffer.push(this.lookAhead, this.pos, this.pos, -4)
      }
      updateContext(EE) {
        if (EE != this.curContext.context) {
          let mE = new pE(this.curContext.tracker, EE);
          mE.hash != this.curContext.hash && this.emitContext(), this.curContext = mE
        }
      }
      setLookAhead(EE) {
        return !(EE <= this.lookAhead) && (this.emitLookAhead(), this.lookAhead = EE, !0)
      }
      close() {
        this.curContext && this.curContext.tracker.strict && this.emitContext(), this.lookAhead > 0 && this.emitLookAhead()
      }
    }
    class pE {
      constructor(EE, mE) {
        this.tracker = EE, this.context = mE, this.hash = EE.strict ? EE.hash(mE) : 0
      }
    }
    class lE {
      constructor(EE) {
        this.start = EE, this.state = EE.state, this.stack = EE.stack, this.base = this.stack.length
      }
      reduce(EE) {
        let mE = 65535 & EE,
          XE = EE >> 19;
        0 == XE ? (this.stack == this.start.stack && (this.stack = this.stack.slice()), this.stack.push(this.state, 0, 0), this.base += 3) : this.base -= 3 * (XE - 1);
        let uE = this.start.p.parser.getGoto(this.stack[this.base - 3], mE, !0);
        this.state = uE
      }
    }
    class UE {
      constructor(EE, mE, XE) {
        this.stack = EE, this.pos = mE, this.index = XE, this.buffer = EE.buffer, 0 == this.index && this.maybeNext()
      }
      static create(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE.bufferBase + EE.buffer.length;
        return new UE(EE, mE, mE - EE.bufferBase)
      }
      maybeNext() {
        let EE = this.stack.parent;
        null != EE && (this.index = this.stack.bufferBase - EE.bufferBase, this.stack = EE, this.buffer = EE.buffer)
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
        return new UE(this.stack, this.pos, this.index)
      }
    }

    function DE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : Uint16Array;
      if ("string" != typeof EE) return EE;
      let XE = null;
      for (let uE = 0, OE = 0; uE < EE.length;) {
        let pE = 0;
        for (;;) {
          let mE = EE.charCodeAt(uE++),
            XE = !1;
          if (126 == mE) {
            pE = 65535;
            break
          }
          mE >= 92 && mE--, mE >= 34 && mE--;
          let OE = mE - 32;
          if (OE >= 46 && (OE -= 46, XE = !0), pE += OE, XE) break;
          pE *= 46
        }
        XE ? XE[OE++] = pE : XE = new mE(pE)
      }
      return XE
    }
    class qE {
      constructor() {
        this.start = -1, this.value = -1, this.end = -1, this.extended = -1, this.lookAhead = 0, this.mask = 0, this.context = 0
      }
    }
    const CE = new qE;
    class IE {
      constructor(EE, mE) {
        this.input = EE, this.Dc = mE, this.chunk = "", this.chunkOff = 0, this.chunk2 = "", this.chunk2Pos = 0, this.next = -1, this.token = CE, this.rangeIndex = 0, this.pos = this.chunkPos = mE[0].from, this.range = mE[0], this.end = mE[mE.length - 1].to, this.readNext()
      }
      resolveOffset(EE, mE) {
        let XE = this.range,
          uE = this.rangeIndex,
          OE = this.pos + EE;
        for (; OE < XE.from;) {
          if (!uE) return null;
          let EE = this.Dc[--uE];
          OE -= XE.from - EE.to, XE = EE
        }
        for (; mE < 0 ? OE > XE.to : OE >= XE.to;) {
          if (uE == this.Dc.length - 1) return null;
          let EE = this.Dc[++uE];
          OE += EE.from - XE.to, XE = EE
        }
        return OE
      }
      clipPos(EE) {
        if (EE >= this.range.from && EE < this.range.to) return EE;
        for (let mE of this.Dc)
          if (mE.to > EE) return Math.max(EE, mE.from);
        return this.end
      }
      peek(EE) {
        let mE, XE, uE = this.chunkOff + EE;
        if (uE >= 0 && uE < this.chunk.length) mE = this.pos + EE, XE = this.chunk.charCodeAt(uE);
        else {
          let uE = this.resolveOffset(EE, 1);
          if (null == uE) return -1;
          if (mE = uE, mE >= this.chunk2Pos && mE < this.chunk2Pos + this.chunk2.length) XE = this.chunk2.charCodeAt(mE - this.chunk2Pos);
          else {
            let EE = this.rangeIndex,
              uE = this.range;
            for (; uE.to <= mE;) uE = this.Dc[++EE];
            this.chunk2 = this.input.chunk(this.chunk2Pos = mE), mE + this.chunk2.length > uE.to && (this.chunk2 = this.chunk2.slice(0, uE.to - mE)), XE = this.chunk2.charCodeAt(0)
          }
        }
        return mE >= this.token.lookAhead && (this.token.lookAhead = mE + 1), XE
      }
      acceptToken(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          XE = mE ? this.resolveOffset(mE, -1) : this.pos;
        if (null == XE || XE < this.token.start) throw new RangeError("Token end out of bounds");
        this.token.value = EE, this.token.end = XE
      }
      acceptTokenTo(EE, mE) {
        this.token.value = EE, this.token.end = mE
      }
      getChunk() {
        if (this.pos >= this.chunk2Pos && this.pos < this.chunk2Pos + this.chunk2.length) {
          let {
            chunk: EE,
            chunkPos: mE
          } = this;
          this.chunk = this.chunk2, this.chunkPos = this.chunk2Pos, this.chunk2 = EE, this.chunk2Pos = mE, this.chunkOff = this.pos - this.chunkPos
        } else {
          this.chunk2 = this.chunk, this.chunk2Pos = this.chunkPos;
          let EE = this.input.chunk(this.pos),
            mE = this.pos + EE.length;
          this.chunk = mE > this.range.to ? EE.slice(0, this.range.to - this.pos) : EE, this.chunkPos = this.pos, this.chunkOff = 0
        }
      }
      readNext() {
        return this.chunkOff >= this.chunk.length && (this.getChunk(), this.chunkOff == this.chunk.length) ? this.next = -1 : this.next = this.chunk.charCodeAt(this.chunkOff)
      }
      advance() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 1;
        for (this.chunkOff += EE; this.pos + EE >= this.range.to;) {
          if (this.rangeIndex == this.Dc.length - 1) return this.setDone();
          EE -= this.range.to - this.pos, this.range = this.Dc[++this.rangeIndex], this.pos = this.range.from
        }
        return this.pos += EE, this.pos >= this.token.lookAhead && (this.token.lookAhead = this.pos + 1), this.readNext()
      }
      setDone() {
        return this.pos = this.chunkPos = this.end, this.range = this.Dc[this.rangeIndex = this.Dc.length - 1], this.chunk = "", this.next = -1
      }
      reset(EE, mE) {
        if (mE ? (this.token = mE, mE.start = EE, mE.lookAhead = EE + 1, mE.value = mE.extended = -1) : this.token = CE, this.pos != EE) {
          if (this.pos = EE, EE == this.end) return this.setDone(), this;
          for (; EE < this.range.from;) this.range = this.Dc[--this.rangeIndex];
          for (; EE >= this.range.to;) this.range = this.Dc[++this.rangeIndex];
          EE >= this.chunkPos && EE < this.chunkPos + this.chunk.length ? this.chunkOff = EE - this.chunkPos : (this.chunk = "", this.chunkOff = 0), this.readNext()
        }
        return this
      }
      read(EE, mE) {
        if (EE >= this.chunkPos && mE <= this.chunkPos + this.chunk.length) return this.chunk.slice(EE - this.chunkPos, mE - this.chunkPos);
        if (EE >= this.chunk2Pos && mE <= this.chunk2Pos + this.chunk2.length) return this.chunk2.slice(EE - this.chunk2Pos, mE - this.chunk2Pos);
        if (EE >= this.range.from && mE <= this.range.to) return this.input.read(EE, mE);
        let XE = "";
        for (let uE of this.Dc) {
          if (uE.from >= mE) break;
          uE.to > EE && (XE += this.input.read(Math.max(uE.from, EE), Math.min(uE.to, mE)))
        }
        return XE
      }
    }
    class cE {
      constructor(EE, mE) {
        this.data = EE, this.id = mE
      }
      token(EE, mE) {
        let {
          parser: XE
        } = mE.p;
        eE(this.data, EE, mE, this.id, XE.data, XE.tokenPrecTable)
      }
    }
    cE.prototype.contextual = cE.prototype.fallback = cE.prototype.extend = !1;
    class LE {
      constructor(EE, mE, XE) {
        this.precTable = mE, this.elseToken = XE, this.data = "string" == typeof EE ? DE(EE) : EE
      }
      token(EE, mE) {
        let XE = EE.pos,
          uE = 0;
        for (;;) {
          let XE = EE.next < 0,
            OE = EE.resolveOffset(1, 1);
          if (eE(this.data, EE, mE, 0, this.data, this.precTable), EE.token.value > -1) break;
          if (null == this.elseToken) return;
          if (XE || uE++, null == OE) break;
          EE.reset(OE, EE.token)
        }
        uE && (EE.reset(XE, EE.token), EE.acceptToken(this.elseToken, uE))
      }
    }
    LE.prototype.contextual = cE.prototype.fallback = cE.prototype.extend = !1;
    class ME {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.token = EE, this.contextual = !!mE.contextual, this.fallback = !!mE.fallback, this.extend = !!mE.extend
      }
    }

    function eE(EE, mE, XE, uE, OE, pE) {
      let lE = 0,
        UE = 1 << uE,
        {
          dialect: DE
        } = XE.p.parser;
      EE: for (; 0 != (UE & EE[lE]);) {
        let XE = EE[lE + 1];
        for (let IE = lE + 3; IE < XE; IE += 2)
          if ((EE[IE + 1] & UE) > 0) {
            let XE = EE[IE];
            if (DE.allows(XE) && (-1 == mE.token.value || mE.token.value == XE || PE(XE, mE.token.value, OE, pE))) {
              mE.acceptToken(XE);
              break
            }
          } let uE = mE.next,
          qE = 0,
          CE = EE[lE + 2];
        if (!(mE.next < 0 && CE > qE && 65535 == EE[XE + 3 * CE - 3])) {
          for (; qE < CE;) {
            let OE = qE + CE >> 1,
              pE = XE + OE + (OE << 1),
              UE = EE[pE],
              DE = EE[pE + 1] || 65536;
            if (uE < UE) CE = OE;
            else {
              if (!(uE >= DE)) {
                lE = EE[pE + 2], mE.advance();
                continue EE
              }
              qE = OE + 1
            }
          }
          break
        }
        lE = EE[XE + 3 * CE - 1]
      }
    }

    function AE(EE, mE, XE) {
      for (let uE, OE = mE; 65535 != (uE = EE[OE]); OE++)
        if (uE == XE) return OE - mE;
      return -1
    }

    function PE(EE, mE, XE, uE) {
      let OE = AE(XE, uE, mE);
      return OE < 0 || AE(XE, uE, EE) < OE
    }
    const oE = "undefined" != typeof process && {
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
    let JE = null;

    function TE(EE, mE, XE) {
      let OE = EE.cursor(uE.i.IncludeAnonymous);
      for (OE.moveTo(mE);;)
        if (!(XE < 0 ? OE.childBefore(mE) : OE.childAfter(mE)))
          for (;;) {
            if ((XE < 0 ? OE.to < mE : OE.from > mE) && !OE.type.isError) return XE < 0 ? Math.max(0, Math.min(OE.to - 1, mE - 25)) : Math.min(EE.length, Math.max(OE.from + 1, mE + 25));
            if (XE < 0 ? OE.prevSibling() : OE.nextSibling()) break;
            if (!OE.parent()) return XE < 0 ? 0 : EE.length
          }
    }
    class yE {
      constructor(EE, mE) {
        this.fragments = EE, this.nodeSet = mE, this.i = 0, this.fragment = null, this.safeFrom = -1, this.safeTo = -1, this.trees = [], this.start = [], this.index = [], this.nextFragment()
      }
      nextFragment() {
        let EE = this.fragment = this.i == this.fragments.length ? null : this.fragments[this.i++];
        if (EE) {
          for (this.safeFrom = EE.openStart ? TE(EE.tree, EE.from + EE.offset, 1) - EE.offset : EE.from, this.safeTo = EE.openEnd ? TE(EE.tree, EE.to + EE.offset, -1) - EE.offset : EE.to; this.trees.length;) this.trees.pop(), this.start.pop(), this.index.pop();
          this.trees.push(EE.tree), this.start.push(-EE.offset), this.index.push(0), this.nextStart = this.safeFrom
        } else this.nextStart = 1e9
      }
      nodeAt(EE) {
        if (EE < this.nextStart) return null;
        for (; this.fragment && this.safeTo <= EE;) this.nextFragment();
        if (!this.fragment) return null;
        for (;;) {
          let mE = this.trees.length - 1;
          if (mE < 0) return this.nextFragment(), null;
          let XE = this.trees[mE],
            OE = this.index[mE];
          if (OE == XE.children.length) {
            this.trees.pop(), this.start.pop(), this.index.pop();
            continue
          }
          let pE = XE.children[OE],
            lE = this.start[mE] + XE.positions[OE];
          if (lE > EE) return this.nextStart = lE, null;
          if (pE instanceof uE.D) {
            if (lE == EE) {
              if (lE < this.safeFrom) return null;
              let EE = lE + pE.length;
              if (EE <= this.safeTo) {
                let mE = pE.prop(uE.m.lookAhead);
                if (!mE || EE + mE < this.fragment.to) return pE
              }
            }
            this.index[mE]++, lE + pE.length >= Math.max(this.safeFrom, EE) && (this.trees.push(pE), this.start.push(lE), this.index.push(0))
          } else this.index[mE]++, this.nextStart = lE + pE.length
        }
      }
    }
    class bE {
      constructor(EE, mE) {
        this.stream = mE, this.tokens = [], this.mainToken = null, this.actions = [], this.tokens = EE.tokenizers.map((EE => new qE))
      }
      getActions(EE) {
        let mE = 0,
          XE = null,
          {
            parser: uE
          } = EE.p,
          {
            tokenizers: OE
          } = uE,
          pE = uE.stateSlot(EE.state, 3),
          lE = EE.curContext ? EE.curContext.hash : 0,
          UE = 0;
        for (let DE = 0; DE < OE.length; DE++) {
          if (0 == (1 << DE & pE)) continue;
          let uE = OE[DE],
            qE = this.tokens[DE];
          if ((!XE || uE.fallback) && ((uE.contextual || qE.start != EE.pos || qE.mask != pE || qE.context != lE) && (this.updateCachedToken(qE, uE, EE), qE.mask = pE, qE.context = lE), qE.lookAhead > qE.end + 25 && (UE = Math.max(qE.lookAhead, UE)), 0 != qE.value)) {
            let OE = mE;
            if (qE.extended > -1 && (mE = this.addActions(EE, qE.extended, qE.end, mE)), mE = this.addActions(EE, qE.value, qE.end, mE), !uE.extend && (XE = qE, mE > OE)) break
          }
        }
        for (; this.actions.length > mE;) this.actions.pop();
        return UE && EE.setLookAhead(UE), XE || EE.pos != this.stream.end || (XE = new qE, XE.value = EE.p.parser.eofTerm, XE.start = XE.end = EE.pos, mE = this.addActions(EE, XE.value, XE.end, mE)), this.mainToken = XE, this.actions
      }
      getMainToken(EE) {
        if (this.mainToken) return this.mainToken;
        let mE = new qE,
          {
            pos: XE,
            p: uE
          } = EE;
        return mE.start = XE, mE.end = Math.min(XE + 1, uE.stream.end), mE.value = XE == uE.stream.end ? uE.parser.eofTerm : 0, mE
      }
      updateCachedToken(EE, mE, XE) {
        let uE = this.stream.clipPos(XE.pos);
        if (mE.token(this.stream.reset(uE, EE), XE), EE.value > -1) {
          let {
            parser: mE
          } = XE.p;
          for (let uE = 0; uE < mE.specialized.length; uE++)
            if (mE.specialized[uE] == EE.value) {
              let OE = mE.specializers[uE](this.stream.read(EE.start, EE.end), XE);
              if (OE >= 0 && XE.p.parser.dialect.allows(OE >> 1)) {
                0 == (1 & OE) ? EE.value = OE >> 1 : EE.extended = OE >> 1;
                break
              }
            }
        } else EE.value = 0, EE.end = this.stream.clipPos(uE + 1)
      }
      putAction(EE, mE, XE, uE) {
        for (let OE = 0; OE < uE; OE += 3)
          if (this.actions[OE] == EE) return uE;
        return this.actions[uE++] = EE, this.actions[uE++] = mE, this.actions[uE++] = XE, uE
      }
      addActions(EE, mE, XE, uE) {
        let {
          state: OE
        } = EE, {
          parser: pE
        } = EE.p, {
          data: lE
        } = pE;
        for (let UE = 0; UE < 2; UE++)
          for (let EE = pE.stateSlot(OE, UE ? 2 : 1);; EE += 3) {
            if (65535 == lE[EE]) {
              if (1 != lE[EE + 1]) {
                0 == uE && 2 == lE[EE + 1] && (uE = this.putAction(SE(lE, EE + 2), mE, XE, uE));
                break
              }
              EE = SE(lE, EE + 2)
            }
            lE[EE] == mE && (uE = this.putAction(SE(lE, EE + 1), mE, XE, uE))
          }
        return uE
      }
    }
    class HE {
      constructor(EE, mE, XE, uE) {
        this.parser = EE, this.input = mE, this.Dc = uE, this.recovering = 0, this.nextStackID = 9812, this.minStackPos = 0, this.reused = [], this.stoppedAt = null, this.lastBigReductionStart = -1, this.lastBigReductionSize = 0, this.bigReductionCount = 0, this.stream = new IE(mE, uE), this.tokens = new bE(EE, this.stream), this.topTerm = EE.top[1];
        let {
          from: pE
        } = uE[0];
        this.stacks = [OE.start(this, EE.top[0], pE)], this.fragments = XE.length && this.stream.end - pE > 4 * EE.bufferLength ? new yE(XE, EE.nodeSet) : null
      }
      get parsedPos() {
        return this.minStackPos
      }
      advance() {
        let EE, mE, XE = this.stacks,
          uE = this.minStackPos,
          OE = this.stacks = [];
        if (this.bigReductionCount > 300 && 1 == XE.length) {
          let [EE] = XE;
          for (; EE.forceReduce() && EE.stack.length && EE.stack[EE.stack.length - 2] >= this.lastBigReductionStart;);
          this.bigReductionCount = this.lastBigReductionSize = 0
        }
        for (let pE = 0; pE < XE.length; pE++) {
          let lE = XE[pE];
          for (;;) {
            if (this.tokens.mainToken = null, lE.pos > uE) OE.push(lE);
            else {
              if (this.advanceStack(lE, OE, XE)) continue;
              {
                EE || (EE = [], mE = []), EE.push(lE);
                let XE = this.tokens.getMainToken(lE);
                mE.push(XE.value, XE.end)
              }
            }
            break
          }
        }
        if (!OE.length) {
          let mE = EE && function(EE) {
            let mE = null;
            for (let XE of EE) {
              let EE = XE.p.stoppedAt;
              (XE.pos == XE.p.stream.end || null != EE && XE.pos > EE) && XE.p.parser.stateFlag(XE.state, 2) && (!mE || mE.score < XE.score) && (mE = XE)
            }
            return mE
          }(EE);
          if (mE) return oE && console.log("Finish with " + this.stackID(mE)), this.stackToTree(mE);
          if (this.parser.strict) throw oE && EE && console.log("Stuck with token " + (this.tokens.mainToken ? this.parser.getName(this.tokens.mainToken.value) : "none")), new SyntaxError("No parse at " + uE);
          this.recovering || (this.recovering = 5)
        }
        if (this.recovering && EE) {
          let XE = null != this.stoppedAt && EE[0].pos > this.stoppedAt ? EE[0] : this.runRecovery(EE, mE, OE);
          if (XE) return oE && console.log("Force-finish " + this.stackID(XE)), this.stackToTree(XE.forceAll())
        }
        if (this.recovering) {
          let EE = 1 == this.recovering ? 1 : 3 * this.recovering;
          if (OE.length > EE)
            for (OE.sort(((EE, mE) => mE.score - EE.score)); OE.length > EE;) OE.pop();
          OE.some((EE => EE.reducePos > uE)) && this.recovering--
        } else if (OE.length > 1) {
          EE: for (let EE = 0; EE < OE.length - 1; EE++) {
            let mE = OE[EE];
            for (let XE = EE + 1; XE < OE.length; XE++) {
              let uE = OE[XE];
              if (mE.sameState(uE) || mE.buffer.length > 500 && uE.buffer.length > 500) {
                if (!((mE.score - uE.score || mE.buffer.length - uE.buffer.length) > 0)) {
                  OE.splice(EE--, 1);
                  continue EE
                }
                OE.splice(XE--, 1)
              }
            }
          }
          OE.length > 12 && (OE.sort(((EE, mE) => mE.score - EE.score)), OE.splice(12, OE.length - 12))
        }
        this.minStackPos = OE[0].pos;
        for (let pE = 1; pE < OE.length; pE++) OE[pE].pos < this.minStackPos && (this.minStackPos = OE[pE].pos);
        return null
      }
      stopAt(EE) {
        if (null != this.stoppedAt && this.stoppedAt < EE) throw new RangeError("Can't move stoppedAt forward");
        this.stoppedAt = EE
      }
      advanceStack(EE, mE, XE) {
        let OE = EE.pos,
          {
            parser: pE
          } = this,
          lE = oE ? this.stackID(EE) + " -> " : "";
        if (null != this.stoppedAt && OE > this.stoppedAt) return EE.forceReduce() ? EE : null;
        if (this.fragments) {
          let mE = EE.curContext && EE.curContext.tracker.strict,
            XE = mE ? EE.curContext.hash : 0;
          for (let UE = this.fragments.nodeAt(OE); UE;) {
            let OE = this.parser.nodeSet.types[UE.type.id] == UE.type ? pE.getGoto(EE.state, UE.type.id) : -1;
            if (OE > -1 && UE.length && (!mE || (UE.prop(uE.m.contextHash) || 0) == XE)) return EE.useNode(UE, OE), oE && console.log(lE + this.stackID(EE) + ` (via reuse of ${pE.getName(UE.type.id)})`), !0;
            if (!(UE instanceof uE.D) || 0 == UE.children.length || UE.positions[0] > 0) break;
            let DE = UE.children[0];
            if (!(DE instanceof uE.D && 0 == UE.positions[0])) break;
            UE = DE
          }
        }
        let UE = pE.stateSlot(EE.state, 4);
        if (UE > 0) return EE.reduce(UE), oE && console.log(lE + this.stackID(EE) + ` (via always-reduce ${pE.getName(65535&UE)})`), !0;
        if (EE.stack.length >= 8400)
          for (; EE.stack.length > 6e3 && EE.forceReduce(););
        let DE = this.tokens.getActions(EE);
        for (let uE = 0; uE < DE.length;) {
          let UE = DE[uE++],
            qE = DE[uE++],
            CE = DE[uE++],
            IE = uE == DE.length || !XE,
            cE = IE ? EE : EE.split(),
            LE = this.tokens.mainToken;
          if (cE.apply(UE, qE, LE ? LE.start : cE.pos, CE), oE && console.log(lE + this.stackID(cE) + ` (via ${0==(65536&UE)?"shift":`reduce of ${pE.getName(65535&UE)}`} for ${pE.getName(qE)} @ ${OE}${cE==EE?"":", split"})`), IE) return !0;
          cE.pos > OE ? mE.push(cE) : XE.push(cE)
        }
        return !1
      }
      advanceFully(EE, mE) {
        let XE = EE.pos;
        for (;;) {
          if (!this.advanceStack(EE, null, null)) return !1;
          if (EE.pos > XE) return hE(EE, mE), !0
        }
      }
      runRecovery(EE, mE, XE) {
        let uE = null,
          OE = !1;
        for (let pE = 0; pE < EE.length; pE++) {
          let lE = EE[pE],
            UE = mE[pE << 1],
            DE = mE[1 + (pE << 1)],
            qE = oE ? this.stackID(lE) + " -> " : "";
          if (lE.deadEnd) {
            if (OE) continue;
            if (OE = !0, lE.restart(), oE && console.log(qE + this.stackID(lE) + " (restarted)"), this.advanceFully(lE, XE)) continue
          }
          let CE = lE.split(),
            IE = qE;
          for (let EE = 0; EE < 10 && CE.forceReduce(); EE++) {
            if (oE && console.log(IE + this.stackID(CE) + " (via force-reduce)"), this.advanceFully(CE, XE)) break;
            oE && (IE = this.stackID(CE) + " -> ")
          }
          for (let EE of lE.recoverByInsert(UE)) oE && console.log(qE + this.stackID(EE) + " (via recover-insert)"), this.advanceFully(EE, XE);
          this.stream.end > lE.pos ? (DE == lE.pos && (DE++, UE = 0), lE.recoverByDelete(UE, DE), oE && console.log(qE + this.stackID(lE) + ` (via recover-delete ${this.parser.getName(UE)})`), hE(lE, XE)) : (!uE || uE.score < CE.score) && (uE = CE)
        }
        return uE
      }
      stackToTree(EE) {
        return EE.close(), uE.D.build({
          buffer: UE.create(EE),
          nodeSet: this.parser.nodeSet,
          topID: this.topTerm,
          maxBufferLength: this.parser.bufferLength,
          reused: this.reused,
          start: this.Dc[0].from,
          length: EE.pos - this.Dc[0].from,
          minRepeatType: this.parser.minRepeatTerm
        })
      }
      stackID(EE) {
        let mE = (JE || (JE = new WeakMap)).get(EE);
        return mE || JE.set(EE, mE = String.fromCodePoint(this.nextStackID++)), mE + EE
      }
    }

    function hE(EE, mE) {
      for (let XE = 0; XE < mE.length; XE++) {
        let uE = mE[XE];
        if (uE.pos == EE.pos && uE.sameState(EE)) return void(mE[XE].score < EE.score && (mE[XE] = EE))
      }
      mE.push(EE)
    }
    class jE {
      constructor(EE, mE, XE) {
        this.source = EE, this.flags = mE, this.disabled = XE
      }
      allows(EE) {
        return !this.disabled || 0 == this.disabled[EE]
      }
    }
    const zE = EE => EE;
    class QE extends uE.w {
      constructor(EE) {
        if (super(), this.wrappers = [], 14 != EE.version) throw new RangeError(`Parser version (${EE.version}) doesn't match runtime version (14)`);
        let mE = EE.nodeNames.split(" ");
        this.minRepeatTerm = mE.length;
        for (let uE = 0; uE < EE.repeatNodeCount; uE++) mE.push("");
        let XE = Object.keys(EE.topRules).map((mE => EE.topRules[mE][1])),
          OE = [];
        for (let uE = 0; uE < mE.length; uE++) OE.push([]);

        function pE(EE, mE, XE) {
          OE[EE].push([mE, mE.deserialize(String(XE))])
        }
        if (EE.nodeProps)
          for (let UE of EE.nodeProps) {
            let EE = UE[0];
            "string" == typeof EE && (EE = uE.m[EE]);
            for (let mE = 1; mE < UE.length;) {
              let XE = UE[mE++];
              if (XE >= 0) pE(XE, EE, UE[mE++]);
              else {
                let uE = UE[mE + -XE];
                for (let OE = -XE; OE > 0; OE--) pE(UE[mE++], EE, uE);
                mE++
              }
            }
          }
        this.nodeSet = new uE.n(mE.map(((mE, pE) => uE.r.define({
          name: pE >= this.minRepeatTerm ? void 0 : mE,
          id: pE,
          props: OE[pE],
          top: XE.indexOf(pE) > -1,
          error: 0 == pE,
          skipped: EE.skippedNodes && EE.skippedNodes.indexOf(pE) > -1
        })))), EE.propSources && (this.nodeSet = this.nodeSet.extend(...EE.propSources)), this.strict = !1, this.bufferLength = uE.e;
        let lE = DE(EE.tokenData);
        this.context = EE.context, this.specializerSpecs = EE.specialized || [], this.specialized = new Uint16Array(this.specializerSpecs.length);
        for (let uE = 0; uE < this.specializerSpecs.length; uE++) this.specialized[uE] = this.specializerSpecs[uE].term;
        this.specializers = this.specializerSpecs.map(iE), this.states = DE(EE.states, Uint32Array), this.data = DE(EE.stateData), this.goto = DE(EE.goto), this.maxTerm = EE.maxTerm, this.tokenizers = EE.tokenizers.map((EE => "number" == typeof EE ? new cE(lE, EE) : EE)), this.topRules = EE.topRules, this.dialects = EE.dialects || {}, this.dynamicPrecedences = EE.dynamicPrecedences || null, this.tokenPrecTable = EE.tokenPrec, this.termNames = EE.termNames || null, this.maxNode = this.nodeSet.types.length - 1, this.dialect = this.parseDialect(), this.top = this.topRules[Object.keys(this.topRules)[0]]
      }
      createParse(EE, mE, XE) {
        let uE = new HE(this, EE, mE, XE);
        for (let OE of this.wrappers) uE = OE(uE, EE, mE, XE);
        return uE
      }
      getGoto(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          uE = this.goto;
        if (mE >= uE[0]) return -1;
        for (let OE = uE[mE + 1];;) {
          let mE = uE[OE++],
            pE = 1 & mE,
            lE = uE[OE++];
          if (pE && XE) return lE;
          for (let XE = OE + (mE >> 1); OE < XE; OE++)
            if (uE[OE] == EE) return lE;
          if (pE) return -1
        }
      }
      hasAction(EE, mE) {
        let XE = this.data;
        for (let uE = 0; uE < 2; uE++)
          for (let OE, pE = this.stateSlot(EE, uE ? 2 : 1);; pE += 3) {
            if (65535 == (OE = XE[pE])) {
              if (1 != XE[pE + 1]) {
                if (2 == XE[pE + 1]) return SE(XE, pE + 2);
                break
              }
              OE = XE[pE = SE(XE, pE + 2)]
            }
            if (OE == mE || 0 == OE) return SE(XE, pE + 1)
          }
        return 0
      }
      stateSlot(EE, mE) {
        return this.states[6 * EE + mE]
      }
      stateFlag(EE, mE) {
        return (this.stateSlot(EE, 0) & mE) > 0
      }
      validAction(EE, mE) {
        return !!this.allActions(EE, (EE => EE == mE || null))
      }
      allActions(EE, mE) {
        let XE = this.stateSlot(EE, 4),
          uE = XE ? mE(XE) : void 0;
        for (let OE = this.stateSlot(EE, 1); null == uE; OE += 3) {
          if (65535 == this.data[OE]) {
            if (1 != this.data[OE + 1]) break;
            OE = SE(this.data, OE + 2)
          }
          uE = mE(SE(this.data, OE + 1))
        }
        return uE
      }
      nextStates(EE) {
        let mE = [];
        for (let XE = this.stateSlot(EE, 1);; XE += 3) {
          if (65535 == this.data[XE]) {
            if (1 != this.data[XE + 1]) break;
            XE = SE(this.data, XE + 2)
          }
          if (0 == (1 & this.data[XE + 2])) {
            let EE = this.data[XE + 1];
            mE.some(((mE, XE) => 1 & XE && mE == EE)) || mE.push(this.data[XE], EE)
          }
        }
        return mE
      }
      configure(EE) {
        let mE = Object.assign(Object.create(QE.prototype), this);
        if (EE.props && (mE.nodeSet = this.nodeSet.extend(...EE.props)), EE.top) {
          let XE = this.topRules[EE.top];
          if (!XE) throw new RangeError(`Invalid top rule name ${EE.top}`);
          mE.top = XE
        }
        return EE.tokenizers && (mE.tokenizers = this.tokenizers.map((mE => {
          let XE = EE.tokenizers.find((EE => EE.from == mE));
          return XE ? XE.to : mE
        }))), EE.specializers && (mE.specializers = this.specializers.slice(), mE.specializerSpecs = this.specializerSpecs.map(((XE, uE) => {
          let OE = EE.specializers.find((EE => EE.from == XE.external));
          if (!OE) return XE;
          let pE = Object.assign(Object.assign({}, XE), {
            external: OE.to
          });
          return mE.specializers[uE] = iE(pE), pE
        }))), EE.contextTracker && (mE.context = EE.contextTracker), EE.dialect && (mE.dialect = this.parseDialect(EE.dialect)), null != EE.strict && (mE.strict = EE.strict), EE.wrap && (mE.wrappers = mE.wrappers.concat(EE.wrap)), null != EE.bufferLength && (mE.bufferLength = EE.bufferLength), mE
      }
      hasWrappers() {
        return this.wrappers.length > 0
      }
      getName(EE) {
        return this.termNames ? this.termNames[EE] : String(EE <= this.maxNode && this.nodeSet.types[EE].name || EE)
      }
      get eofTerm() {
        return this.maxNode + 1
      }
      get topNode() {
        return this.nodeSet.types[this.top[1]]
      }
      dynamicPrecedence(EE) {
        let mE = this.dynamicPrecedences;
        return null == mE ? 0 : mE[EE] || 0
      }
      parseDialect(EE) {
        let mE = Object.keys(this.dialects),
          XE = mE.map((() => !1));
        if (EE)
          for (let OE of EE.split(" ")) {
            let EE = mE.indexOf(OE);
            EE >= 0 && (XE[EE] = !0)
          }
        let uE = null;
        for (let OE = 0; OE < mE.length; OE++)
          if (!XE[OE])
            for (let EE, XE = this.dialects[mE[OE]]; 65535 != (EE = this.data[XE++]);)(uE || (uE = new Uint8Array(this.maxTerm + 1)))[EE] = 1;
        return new jE(EE, XE, uE)
      }
      static deserialize(EE) {
        return new QE(EE)
      }
    }

    function SE(EE, mE) {
      return EE[mE] | EE[mE + 1] << 16
    }

    function iE(EE) {
      if (EE.external) {
        let mE = EE.extend ? 1 : 0;
        return (XE, uE) => EE.external(XE, uE) << 1 | mE
      }
      return EE.get
    }
    var sE = XE(54028);
    const RE = [9, 10, 11, 12, 13, 32, 133, 160, 5760, 8192, 8193, 8194, 8195, 8196, 8197, 8198, 8199, 8200, 8201, 8202, 8232, 8233, 8239, 8287, 12288],
      BE = new class {
        constructor(EE) {
          this.start = EE.start, this.shift = EE.shift || zE, this.reduce = EE.reduce || zE, this.reuse = EE.reuse || zE, this.hash = EE.hash || (() => 0), this.strict = !1 !== EE.strict
        }
      }({
        start: !1,
        shift: (EE, mE) => 5 == mE || 6 == mE || 320 == mE ? EE : 321 == mE,
        strict: !1
      }),
      fE = new ME(((EE, mE) => {
        let {
          next: XE
        } = EE;
        (125 == XE || -1 == XE || mE.context) && EE.acceptToken(318)
      }), {
        contextual: !0,
        fallback: !0
      }),
      KE = new ME(((EE, mE) => {
        let XE, {
          next: uE
        } = EE;
        RE.indexOf(uE) > -1 || (47 != uE || 47 != (XE = EE.peek(1)) && 42 != XE) && (125 == uE || 59 == uE || -1 == uE || mE.context || EE.acceptToken(316))
      }), {
        contextual: !0
      }),
      gE = new ME(((EE, mE) => {
        91 != EE.next || mE.context || EE.acceptToken(317)
      }), {
        contextual: !0
      }),
      WE = new ME(((EE, mE) => {
        let {
          next: XE
        } = EE;
        if (43 == XE || 45 == XE) {
          if (EE.advance(), XE == EE.next) {
            EE.advance();
            let XE = !mE.context && mE.canShift(1);
            EE.acceptToken(XE ? 1 : 2)
          }
        } else 63 == XE && 46 == EE.peek(1) && (EE.advance(), EE.advance(), (EE.next < 48 || EE.next > 57) && EE.acceptToken(3))
      }), {
        contextual: !0
      });

    function xE(EE, mE) {
      return EE >= 65 && EE <= 90 || EE >= 97 && EE <= 122 || 95 == EE || EE >= 192 || !mE && EE >= 48 && EE <= 57
    }
    const NE = new ME(((EE, mE) => {
        if (60 != EE.next || !mE.dialectEnabled(0)) return;
        if (EE.advance(), 47 == EE.next) return;
        let XE = 0;
        for (; RE.indexOf(EE.next) > -1;) EE.advance(), XE++;
        if (xE(EE.next, !0)) {
          for (EE.advance(), XE++; xE(EE.next, !1);) EE.advance(), XE++;
          for (; RE.indexOf(EE.next) > -1;) EE.advance(), XE++;
          if (44 == EE.next) return;
          for (let mE = 0;; mE++) {
            if (7 == mE) {
              if (!xE(EE.next, !0)) return;
              break
            }
            if (EE.next != "extends".charCodeAt(mE)) break;
            EE.advance(), XE++
          }
        }
        EE.acceptToken(4, -XE)
      })),
      FE = (0, sE.d)({
        "get set async static": sE.g.modifier,
        "for while do if else switch try catch finally return throw break continue default case defer": sE.g.controlKeyword,
        "in of await yield void typeof delete instanceof as satisfies": sE.g.operatorKeyword,
        "let var const using function class extends": sE.g.definitionKeyword,
        "import export from": sE.g.moduleKeyword,
        "with debugger new": sE.g.keyword,
        TemplateString: sE.g.special(sE.g.string),
        super: sE.g.atom,
        BooleanLiteral: sE.g.bool,
        this: sE.g.self,
        null: sE.g.null,
        Star: sE.g.modifier,
        VariableName: sE.g.variableName,
        "CallExpression/VariableName TaggedTemplateExpression/VariableName": sE.g.function(sE.g.variableName),
        VariableDefinition: sE.g.definition(sE.g.variableName),
        Label: sE.g.labelName,
        PropertyName: sE.g.propertyName,
        PrivatePropertyName: sE.g.special(sE.g.propertyName),
        "CallExpression/MemberExpression/PropertyName": sE.g.function(sE.g.propertyName),
        "FunctionDeclaration/VariableDefinition": sE.g.function(sE.g.definition(sE.g.variableName)),
        "ClassDeclaration/VariableDefinition": sE.g.definition(sE.g.className),
        "NewExpression/VariableName": sE.g.className,
        PropertyDefinition: sE.g.definition(sE.g.propertyName),
        PrivatePropertyDefinition: sE.g.definition(sE.g.special(sE.g.propertyName)),
        UpdateOp: sE.g.updateOperator,
        "LineComment Hashbang": sE.g.lineComment,
        BlockComment: sE.g.blockComment,
        Number: sE.g.number,
        String: sE.g.string,
        Escape: sE.g.escape,
        ArithOp: sE.g.arithmeticOperator,
        LogicOp: sE.g.logicOperator,
        BitOp: sE.g.bitwiseOperator,
        CompareOp: sE.g.compareOperator,
        RegExp: sE.g.regexp,
        Equals: sE.g.definitionOperator,
        Arrow: sE.g.function(sE.g.punctuation),
        ": Spread": sE.g.punctuation,
        "( )": sE.g.paren,
        "[ ]": sE.g.squareBracket,
        "{ }": sE.g.brace,
        "InterpolationStart InterpolationEnd": sE.g.special(sE.g.brace),
        ".": sE.g.derefOperator,
        ", ;": sE.g.separator,
        "@": sE.g.meta,
        TypeName: sE.g.typeName,
        TypeDefinition: sE.g.definition(sE.g.typeName),
        "type enum interface implements namespace module declare": sE.g.definitionKeyword,
        "abstract global Privacy readonly override": sE.g.modifier,
        "is keyof unique infer asserts": sE.g.operatorKeyword,
        JSXAttributeValue: sE.g.attributeValue,
        JSXText: sE.g.content,
        "JSXStartTag JSXStartCloseTag JSXSelfCloseEndTag JSXEndTag": sE.g.angleBracket,
        "JSXIdentifier JSXNameSpacedName": sE.g.tagName,
        "JSXAttribute/JSXIdentifier JSXAttribute/JSXNameSpacedName": sE.g.attributeName,
        "JSXBuiltin/JSXIdentifier": sE.g.standard(sE.g.tagName)
      }),
      wE = {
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
      GE = {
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
      vE = {
        __proto__: null,
        "<": 193
      },
      nE = QE.deserialize({
        version: 14,
        states: "$F|Q%TQlOOO%[QlOOO'_QpOOP(lO`OOO*zQ!0MxO'#CiO+RO#tO'#CjO+aO&jO'#CjO+oO#@ItO'#DaO.QQlO'#DgO.bQlO'#DrO%[QlO'#DzO0fQlO'#ESOOQ!0Lf'#E['#E[O1PQ`O'#EXOOQO'#Ep'#EpOOQO'#Il'#IlO1XQ`O'#GsO1dQ`O'#EoO1iQ`O'#EoO3hQ!0MxO'#JrO6[Q!0MxO'#JsO6uQ`O'#F]O6zQ,UO'#FtOOQ!0Lf'#Ff'#FfO7VO7dO'#FfO9XQMhO'#F|O9`Q`O'#F{OOQ!0Lf'#Js'#JsOOQ!0Lb'#Jr'#JrO9eQ`O'#GwOOQ['#K_'#K_O9pQ`O'#IYO9uQ!0LrO'#IZOOQ['#J`'#J`OOQ['#I_'#I_Q`QlOOQ`QlOOO9}Q!L^O'#DvO:UQlO'#EOO:]QlO'#EQO9kQ`O'#GsO:dQMhO'#CoO:rQ`O'#EnO:}Q`O'#EyO;hQMhO'#FeO;xQ`O'#GsOOQO'#K`'#K`O;}Q`O'#K`O<]Q`O'#G{O<]Q`O'#G|O<]Q`O'#HOO9kQ`O'#HRO=SQ`O'#HUO>kQ`O'#CeO>{Q`O'#HcO?TQ`O'#HiO?TQ`O'#HkO`QlO'#HmO?TQ`O'#HoO?TQ`O'#HrO?YQ`O'#HxO?_Q!0LsO'#IOO%[QlO'#IQO?jQ!0LsO'#ISO?uQ!0LsO'#IUO9uQ!0LrO'#IWO@QQ!0MxO'#CiOASQpO'#DlQOQ`OOO%[QlO'#EQOAjQ`O'#ETO:dQMhO'#EnOAuQ`O'#EnOBQQ!bO'#FeOOQ['#Cg'#CgOOQ!0Lb'#Dq'#DqOOQ!0Lb'#Jv'#JvO%[QlO'#JvOOQO'#Jy'#JyOOQO'#Ih'#IhOCQQpO'#EgOOQ!0Lb'#Ef'#EfOOQ!0Lb'#J}'#J}OC|Q!0MSO'#EgODWQpO'#EWOOQO'#Jx'#JxODlQpO'#JyOEyQpO'#EWODWQpO'#EgPFWO&2DjO'#CbPOOO)CD})CD}OOOO'#I`'#I`OFcO#tO,59UOOQ!0Lh,59U,59UOOOO'#Ia'#IaOFqO&jO,59UOGPQ!L^O'#DcOOOO'#Ic'#IcOGWO#@ItO,59{OOQ!0Lf,59{,59{OGfQlO'#IdOGyQ`O'#JtOIxQ!fO'#JtO+}QlO'#JtOJPQ`O,5:ROJgQ`O'#EpOJtQ`O'#KTOKPQ`O'#KSOKPQ`O'#KSOKXQ`O,5;^OK^Q`O'#KROOQ!0Ln,5:^,5:^OKeQlO,5:^OMcQ!0MxO,5:fONSQ`O,5:nONmQ!0LrO'#KQONtQ`O'#KPO9eQ`O'#KPO! YQ`O'#KPO! bQ`O,5;]O! gQ`O'#KPO!#lQ!fO'#JsOOQ!0Lh'#Ci'#CiO%[QlO'#ESO!$[Q!fO,5:sOOQS'#Jz'#JzOOQO-E<j-E<jO9kQ`O,5=_O!$rQ`O,5=_O!$wQlO,5;ZO!&zQMhO'#EkO!(eQ`O,5;ZO!(jQlO'#DyO!(tQpO,5;dO!(|QpO,5;dO%[QlO,5;dOOQ['#FT'#FTOOQ['#FV'#FVO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eO%[QlO,5;eOOQ['#FZ'#FZO!)[QlO,5;tOOQ!0Lf,5;y,5;yOOQ!0Lf,5;z,5;zOOQ!0Lf,5;|,5;|O%[QlO'#IpO!+_Q!0LrO,5<iO%[QlO,5;eO!&zQMhO,5;eO!+|QMhO,5;eO!-nQMhO'#E^O%[QlO,5;wOOQ!0Lf,5;{,5;{O!-uQ,UO'#FjO!.rQ,UO'#KXO!.^Q,UO'#KXO!.yQ,UO'#KXOOQO'#KX'#KXO!/_Q,UO,5<SOOOW,5<`,5<`O!/pQlO'#FvOOOW'#Io'#IoO7VO7dO,5<QO!/wQ,UO'#FxOOQ!0Lf,5<Q,5<QO!0hQ$IUO'#CyOOQ!0Lh'#C}'#C}O!0{O#@ItO'#DRO!1iQMjO,5<eO!1pQ`O,5<hO!3YQ(CWO'#GXO!3jQ`O'#GYO!3oQ`O'#GYO!5_Q(CWO'#G^O!6dQpO'#GbOOQO'#Gn'#GnO!,TQMhO'#GmOOQO'#Gp'#GpO!,TQMhO'#GoO!7VQ$IUO'#JlOOQ!0Lh'#Jl'#JlO!7aQ`O'#JkO!7oQ`O'#JjO!7wQ`O'#CuOOQ!0Lh'#C{'#C{O!8YQ`O'#C}OOQ!0Lh'#DV'#DVOOQ!0Lh'#DX'#DXO!8_Q`O,5<eO1SQ`O'#DZO!,TQMhO'#GPO!,TQMhO'#GRO!8gQ`O'#GTO!8lQ`O'#GUO!3oQ`O'#G[O!,TQMhO'#GaO<]Q`O'#JkO!8qQ`O'#EqO!9`Q`O,5<gOOQ!0Lb'#Cr'#CrO!9hQ`O'#ErO!:bQpO'#EsOOQ!0Lb'#KR'#KRO!:iQ!0LrO'#KaO9uQ!0LrO,5=cO`QlO,5>tOOQ['#Jh'#JhOOQ[,5>u,5>uOOQ[-E<]-E<]O!<hQ!0MxO,5:bO!:]QpO,5:`O!?RQ!0MxO,5:jO%[QlO,5:jO!AiQ!0MxO,5:lOOQO,5@z,5@zO!BYQMhO,5=_O!BhQ!0LrO'#JiO9`Q`O'#JiO!ByQ!0LrO,59ZO!CUQpO,59ZO!C^QMhO,59ZO:dQMhO,59ZO!CiQ`O,5;ZO!CqQ`O'#HbO!DVQ`O'#KdO%[QlO,5;}O!:]QpO,5<PO!D_Q`O,5=zO!DdQ`O,5=zO!DiQ`O,5=zO!DwQ`O,5=zO9uQ!0LrO,5=zO<]Q`O,5=jOOQO'#Cy'#CyO!EOQpO,5=gO!EWQMhO,5=hO!EcQ`O,5=jO!EhQ!bO,5=mO!EpQ`O'#K`O?YQ`O'#HWO9kQ`O'#HYO!EuQ`O'#HYO:dQMhO'#H[O!EzQ`O'#H[OOQ[,5=p,5=pO!FPQ`O'#H]O!FbQ`O'#CoO!FgQ`O,59PO!FqQ`O,59PO!HvQlO,59POOQ[,59P,59PO!IWQ!0LrO,59PO%[QlO,59PO!KcQlO'#HeOOQ['#Hf'#HfOOQ['#Hg'#HgO`QlO,5=}O!KyQ`O,5=}O`QlO,5>TO`QlO,5>VO!LOQ`O,5>XO`QlO,5>ZO!LTQ`O,5>^O!LYQlO,5>dOOQ[,5>j,5>jO%[QlO,5>jO9uQ!0LrO,5>lOOQ[,5>n,5>nO#!dQ`O,5>nOOQ[,5>p,5>pO#!dQ`O,5>pOOQ[,5>r,5>rO##QQpO'#D_O%[QlO'#JvO##sQpO'#JvO##}QpO'#DmO#$`QpO'#DmO#&qQlO'#DmO#&xQ`O'#JuO#'QQ`O,5:WO#'VQ`O'#EtO#'eQ`O'#KUO#'mQ`O,5;_O#'rQpO'#DmO#(PQpO'#EVOOQ!0Lf,5:o,5:oO%[QlO,5:oO#(WQ`O,5:oO?YQ`O,5;YO!CUQpO,5;YO!C^QMhO,5;YO:dQMhO,5;YO#(`Q`O,5@bO#(eQ07dO,5:sOOQO-E<f-E<fO#)kQ!0MSO,5;RODWQpO,5:rO#)uQpO,5:rODWQpO,5;RO!ByQ!0LrO,5:rOOQ!0Lb'#Ej'#EjOOQO,5;R,5;RO%[QlO,5;RO#*SQ!0LrO,5;RO#*_Q!0LrO,5;RO!CUQpO,5:rOOQO,5;X,5;XO#*mQ!0LrO,5;RPOOO'#I^'#I^P#+RO&2DjO,58|POOO,58|,58|OOOO-E<^-E<^OOQ!0Lh1G.p1G.pOOOO-E<_-E<_OOOO,59},59}O#+^Q!bO,59}OOOO-E<a-E<aOOQ!0Lf1G/g1G/gO#+cQ!fO,5?OO+}QlO,5?OOOQO,5?U,5?UO#+mQlO'#IdOOQO-E<b-E<bO#+zQ`O,5@`O#,SQ!fO,5@`O#,ZQ`O,5@nOOQ!0Lf1G/m1G/mO%[QlO,5@oO#,cQ`O'#IjOOQO-E<h-E<hO#,ZQ`O,5@nOOQ!0Lb1G0x1G0xOOQ!0Ln1G/x1G/xOOQ!0Ln1G0Y1G0YO%[QlO,5@lO#,wQ!0LrO,5@lO#-YQ!0LrO,5@lO#-aQ`O,5@kO9eQ`O,5@kO#-iQ`O,5@kO#-wQ`O'#ImO#-aQ`O,5@kOOQ!0Lb1G0w1G0wO!(tQpO,5:uO!)PQpO,5:uOOQS,5:w,5:wO#.iQdO,5:wO#.qQMhO1G2yO9kQ`O1G2yOOQ!0Lf1G0u1G0uO#/PQ!0MxO1G0uO#0UQ!0MvO,5;VOOQ!0Lh'#GW'#GWO#0rQ!0MzO'#JlO!$wQlO1G0uO#2}Q!fO'#JwO%[QlO'#JwO#3XQ`O,5:eOOQ!0Lh'#D_'#D_OOQ!0Lf1G1O1G1OO%[QlO1G1OOOQ!0Lf1G1f1G1fO#3^Q`O1G1OO#5rQ!0MxO1G1PO#5yQ!0MxO1G1PO#8aQ!0MxO1G1PO#8hQ!0MxO1G1PO#;OQ!0MxO1G1PO#=fQ!0MxO1G1PO#=mQ!0MxO1G1PO#=tQ!0MxO1G1PO#@[Q!0MxO1G1PO#@cQ!0MxO1G1PO#BpQ?MtO'#CiO#DkQ?MtO1G1`O#DrQ?MtO'#JsO#EVQ!0MxO,5?[OOQ!0Lb-E<n-E<nO#GdQ!0MxO1G1PO#HaQ!0MzO1G1POOQ!0Lf1G1P1G1PO#IdQMjO'#J|O#InQ`O,5:xO#IsQ!0MxO1G1cO#JgQ,UO,5<WO#JoQ,UO,5<XO#JwQ,UO'#FoO#K`Q`O'#FnOOQO'#KY'#KYOOQO'#In'#InO#KeQ,UO1G1nOOQ!0Lf1G1n1G1nOOOW1G1y1G1yO#KvQ?MtO'#JrO#LQQ`O,5<bO!)[QlO,5<bOOOW-E<m-E<mOOQ!0Lf1G1l1G1lO#LVQpO'#KXOOQ!0Lf,5<d,5<dO#L_QpO,5<dO#LdQMhO'#DTOOOO'#Ib'#IbO#LkO#@ItO,59mOOQ!0Lh,59m,59mO%[QlO1G2PO!8lQ`O'#IrO#LvQ`O,5<zOOQ!0Lh,5<w,5<wO!,TQMhO'#IuO#MdQMjO,5=XO!,TQMhO'#IwO#NVQMjO,5=ZO!&zQMhO,5=]OOQO1G2S1G2SO#NaQ!dO'#CrO#NtQ(CWO'#ErO$ |QpO'#GbO$!dQ!dO,5<sO$!kQ`O'#K[O9eQ`O'#K[O$!yQ`O,5<uO$#aQ!dO'#C{O!,TQMhO,5<tO$#kQ`O'#GZO$$PQ`O,5<tO$$UQ!dO'#GWO$$cQ!dO'#K]O$$mQ`O'#K]O!&zQMhO'#K]O$$rQ`O,5<xO$$wQlO'#JvO$%RQpO'#GcO#$`QpO'#GcO$%dQ`O'#GgO!3oQ`O'#GkO$%iQ!0LrO'#ItO$%tQpO,5<|OOQ!0Lp,5<|,5<|O$%{QpO'#GcO$&YQpO'#GdO$&kQpO'#GdO$&pQMjO,5=XO$'QQMjO,5=ZOOQ!0Lh,5=^,5=^O!,TQMhO,5@VO!,TQMhO,5@VO$'bQ`O'#IyO$'vQ`O,5@UO$(OQ`O,59aOOQ!0Lh,59i,59iO$(TQ`O,5@VO$)TQ$IYO,59uOOQ!0Lh'#Jp'#JpO$)vQMjO,5<kO$*iQMjO,5<mO@zQ`O,5<oOOQ!0Lh,5<p,5<pO$*sQ`O,5<vO$*xQMjO,5<{O$+YQ`O'#KPO!$wQlO1G2RO$+_Q`O1G2RO9eQ`O'#KSO9eQ`O'#EtO%[QlO'#EtO9eQ`O'#I{O$+dQ!0LrO,5@{OOQ[1G2}1G2}OOQ[1G4`1G4`OOQ!0Lf1G/|1G/|OOQ!0Lf1G/z1G/zO$-fQ!0MxO1G0UOOQ[1G2y1G2yO!&zQMhO1G2yO%[QlO1G2yO#.tQ`O1G2yO$/jQMhO'#EkOOQ!0Lb,5@T,5@TO$/wQ!0LrO,5@TOOQ[1G.u1G.uO!ByQ!0LrO1G.uO!CUQpO1G.uO!C^QMhO1G.uO$0YQ`O1G0uO$0_Q`O'#CiO$0jQ`O'#KeO$0rQ`O,5=|O$0wQ`O'#KeO$0|Q`O'#KeO$1[Q`O'#JRO$1jQ`O,5AOO$1rQ!fO1G1iOOQ!0Lf1G1k1G1kO9kQ`O1G3fO@zQ`O1G3fO$1yQ`O1G3fO$2OQ`O1G3fO!DiQ`O1G3fO9uQ!0LrO1G3fOOQ[1G3f1G3fO!EcQ`O1G3UO!&zQMhO1G3RO$2TQ`O1G3ROOQ[1G3S1G3SO!&zQMhO1G3SO$2YQ`O1G3SO$2bQpO'#HQOOQ[1G3U1G3UO!6_QpO'#I}O!EhQ!bO1G3XOOQ[1G3X1G3XOOQ[,5=r,5=rO$2jQMhO,5=tO9kQ`O,5=tO$%dQ`O,5=vO9`Q`O,5=vO!CUQpO,5=vO!C^QMhO,5=vO:dQMhO,5=vO$2xQ`O'#KcO$3TQ`O,5=wOOQ[1G.k1G.kO$3YQ!0LrO1G.kO@zQ`O1G.kO$3eQ`O1G.kO9uQ!0LrO1G.kO$5mQ!fO,5AQO$5zQ`O,5AQO9eQ`O,5AQO$6VQlO,5>PO$6^Q`O,5>POOQ[1G3i1G3iO`QlO1G3iOOQ[1G3o1G3oOOQ[1G3q1G3qO?TQ`O1G3sO$6cQlO1G3uO$:gQlO'#HtOOQ[1G3x1G3xO$:tQ`O'#HzO?YQ`O'#H|OOQ[1G4O1G4OO$:|QlO1G4OO9uQ!0LrO1G4UOOQ[1G4W1G4WOOQ!0Lb'#G_'#G_O9uQ!0LrO1G4YO9uQ!0LrO1G4[O$?TQ`O,5@bO!)[QlO,5;`O9eQ`O,5;`O?YQ`O,5:XO!)[QlO,5:XO!CUQpO,5:XO$?YQ?MtO,5:XOOQO,5;`,5;`O$?dQpO'#IeO$?zQ`O,5@aOOQ!0Lf1G/r1G/rO$@SQpO'#IkO$@^Q`O,5@pOOQ!0Lb1G0y1G0yO#$`QpO,5:XOOQO'#Ig'#IgO$@fQpO,5:qOOQ!0Ln,5:q,5:qO#(ZQ`O1G0ZOOQ!0Lf1G0Z1G0ZO%[QlO1G0ZOOQ!0Lf1G0t1G0tO?YQ`O1G0tO!CUQpO1G0tO!C^QMhO1G0tOOQ!0Lb1G5|1G5|O!ByQ!0LrO1G0^OOQO1G0m1G0mO%[QlO1G0mO$@mQ!0LrO1G0mO$@xQ!0LrO1G0mO!CUQpO1G0^ODWQpO1G0^O$AWQ!0LrO1G0mOOQO1G0^1G0^O$AlQ!0MxO1G0mPOOO-E<[-E<[POOO1G.h1G.hOOOO1G/i1G/iO$AvQ!bO,5<iO$BOQ!fO1G4jOOQO1G4p1G4pO%[QlO,5?OO$BYQ`O1G5zO$BbQ`O1G6YO$BjQ!fO1G6ZO9eQ`O,5?UO$BtQ!0MxO1G6WO%[QlO1G6WO$CUQ!0LrO1G6WO$CgQ`O1G6VO$CgQ`O1G6VO9eQ`O1G6VO$CoQ`O,5?XO9eQ`O,5?XOOQO,5?X,5?XO$DTQ`O,5?XO$+YQ`O,5?XOOQO-E<k-E<kOOQS1G0a1G0aOOQS1G0c1G0cO#.lQ`O1G0cOOQ[7+(e7+(eO!&zQMhO7+(eO%[QlO7+(eO$DcQ`O7+(eO$DnQMhO7+(eO$D|Q!0MzO,5=XO$GXQ!0MzO,5=ZO$IdQ!0MzO,5=XO$KuQ!0MzO,5=ZO$NWQ!0MzO,59uO%!]Q!0MzO,5<kO%$hQ!0MzO,5<mO%&sQ!0MzO,5<{OOQ!0Lf7+&a7+&aO%)UQ!0MxO7+&aO%)xQlO'#IfO%*VQ`O,5@cO%*_Q!fO,5@cOOQ!0Lf1G0P1G0PO%*iQ`O7+&jOOQ!0Lf7+&j7+&jO%*nQ?MtO,5:fO%[QlO7+&zO%*xQ?MtO,5:bO%+VQ?MtO,5:jO%+aQ?MtO,5:lO%+kQMhO'#IiO%+uQ`O,5@hOOQ!0Lh1G0d1G0dOOQO1G1r1G1rOOQO1G1s1G1sO%+}Q!jO,5<ZO!)[QlO,5<YOOQO-E<l-E<lOOQ!0Lf7+'Y7+'YOOOW7+'e7+'eOOOW1G1|1G1|O%,YQ`O1G1|OOQ!0Lf1G2O1G2OOOOO,59o,59oO%,_Q!dO,59oOOOO-E<`-E<`OOQ!0Lh1G/X1G/XO%,fQ!0MxO7+'kOOQ!0Lh,5?^,5?^O%-YQMhO1G2fP%-aQ`O'#IrPOQ!0Lh-E<p-E<pO%-}QMjO,5?aOOQ!0Lh-E<s-E<sO%.pQMjO,5?cOOQ!0Lh-E<u-E<uO%.zQ!dO1G2wO%/RQ!dO'#CrO%/iQMhO'#KSO$$wQlO'#JvOOQ!0Lh1G2_1G2_O%/sQ`O'#IqO%0[Q`O,5@vO%0[Q`O,5@vO%0dQ`O,5@vO%0oQ`O,5@vOOQO1G2a1G2aO%0}QMjO1G2`O$+YQ`O'#K[O!,TQMhO1G2`O%1_Q(CWO'#IsO%1lQ`O,5@wO!&zQMhO,5@wO%1tQ!dO,5@wOOQ!0Lh1G2d1G2dO%4UQ!fO'#CiO%4`Q`O,5=POOQ!0Lb,5<},5<}O%4hQpO,5<}OOQ!0Lb,5=O,5=OOCwQ`O,5<}O%4sQpO,5<}OOQ!0Lb,5=R,5=RO$+YQ`O,5=VOOQO,5?`,5?`OOQO-E<r-E<rOOQ!0Lp1G2h1G2hO#$`QpO,5<}O$$wQlO,5=PO%5RQ`O,5=OO%5^QpO,5=OO!,TQMhO'#IuO%6WQMjO1G2sO!,TQMhO'#IwO%6yQMjO1G2uO%7TQMjO1G5qO%7_QMjO1G5qOOQO,5?e,5?eOOQO-E<w-E<wOOQO1G.{1G.{O!,TQMhO1G5qO!,TQMhO1G5qO!:]QpO,59wO%[QlO,59wOOQ!0Lh,5<j,5<jO%7lQ`O1G2ZO!,TQMhO1G2bO%7qQ!0MxO7+'mOOQ!0Lf7+'m7+'mO!$wQlO7+'mO%8eQ`O,5;`OOQ!0Lb,5?g,5?gOOQ!0Lb-E<y-E<yO%8jQ!dO'#K^O#(ZQ`O7+(eO4UQ!fO7+(eO$DfQ`O7+(eO%8tQ!0MvO'#CiO%9XQ!0MvO,5=SO%9lQ`O,5=SO%9tQ`O,5=SOOQ!0Lb1G5o1G5oOOQ[7+$a7+$aO!ByQ!0LrO7+$aO!CUQpO7+$aO!$wQlO7+&aO%9yQ`O'#JQO%:bQ`O,5APOOQO1G3h1G3hO9kQ`O,5APO%:bQ`O,5APO%:jQ`O,5APOOQO,5?m,5?mOOQO-E=P-E=POOQ!0Lf7+'T7+'TO%:oQ`O7+)QO9uQ!0LrO7+)QO9kQ`O7+)QO@zQ`O7+)QO%:tQ`O7+)QOOQ[7+)Q7+)QOOQ[7+(p7+(pO%:yQ!0MvO7+(mO!&zQMhO7+(mO!E^Q`O7+(nOOQ[7+(n7+(nO!&zQMhO7+(nO%;TQ`O'#KbO%;`Q`O,5=lOOQO,5?i,5?iOOQO-E<{-E<{OOQ[7+(s7+(sO%<rQpO'#HZOOQ[1G3`1G3`O!&zQMhO1G3`O%[QlO1G3`O%<yQ`O1G3`O%=UQMhO1G3`O9uQ!0LrO1G3bO$%dQ`O1G3bO9`Q`O1G3bO!CUQpO1G3bO!C^QMhO1G3bO%=dQ`O'#JPO%=xQ`O,5@}O%>QQpO,5@}OOQ!0Lb1G3c1G3cOOQ[7+$V7+$VO@zQ`O7+$VO9uQ!0LrO7+$VO%>]Q`O7+$VO%[QlO1G6lO%[QlO1G6mO%>bQ!0LrO1G6lO%>lQlO1G3kO%>sQ`O1G3kO%>xQlO1G3kOOQ[7+)T7+)TO9uQ!0LrO7+)_O`QlO7+)aOOQ['#Kh'#KhOOQ['#JS'#JSO%?PQlO,5>`OOQ[,5>`,5>`O%[QlO'#HuO%?^Q`O'#HwOOQ[,5>f,5>fO9eQ`O,5>fOOQ[,5>h,5>hOOQ[7+)j7+)jOOQ[7+)p7+)pOOQ[7+)t7+)tOOQ[7+)v7+)vO%?cQpO1G5|O%?}Q?MtO1G0zO%@XQ`O1G0zOOQO1G/s1G/sO%@dQ?MtO1G/sO?YQ`O1G/sO!)[QlO'#DmOOQO,5?P,5?POOQO-E<c-E<cOOQO,5?V,5?VOOQO-E<i-E<iO!CUQpO1G/sOOQO-E<e-E<eOOQ!0Ln1G0]1G0]OOQ!0Lf7+%u7+%uO#(ZQ`O7+%uOOQ!0Lf7+&`7+&`O?YQ`O7+&`O!CUQpO7+&`OOQO7+%x7+%xO$AlQ!0MxO7+&XOOQO7+&X7+&XO%[QlO7+&XO%@nQ!0LrO7+&XO!ByQ!0LrO7+%xO!CUQpO7+%xO%@yQ!0LrO7+&XO%AXQ!0MxO7++rO%[QlO7++rO%AiQ`O7++qO%AiQ`O7++qOOQO1G4s1G4sO9eQ`O1G4sO%AqQ`O1G4sOOQS7+%}7+%}O#(ZQ`O<<LPO4UQ!fO<<LPO%BPQ`O<<LPOOQ[<<LP<<LPO!&zQMhO<<LPO%[QlO<<LPO%BXQ`O<<LPO%BdQ!0MzO,5?aO%DoQ!0MzO,5?cO%FzQ!0MzO1G2`O%I]Q!0MzO1G2sO%KhQ!0MzO1G2uO%MsQ!fO,5?QO%[QlO,5?QOOQO-E<d-E<dO%M}Q`O1G5}OOQ!0Lf<<JU<<JUO%NVQ?MtO1G0uO&!^Q?MtO1G1PO&!eQ?MtO1G1PO&$fQ?MtO1G1PO&$mQ?MtO1G1PO&&nQ?MtO1G1PO&(oQ?MtO1G1PO&(vQ?MtO1G1PO&(}Q?MtO1G1PO&+OQ?MtO1G1PO&+VQ?MtO1G1PO&+^Q!0MxO<<JfO&-UQ?MtO1G1PO&.RQ?MvO1G1PO&/UQ?MvO'#JlO&1[Q?MtO1G1cO&1iQ?MtO1G0UO&1sQMjO,5?TOOQO-E<g-E<gO!)[QlO'#FqOOQO'#KZ'#KZOOQO1G1u1G1uO&1}Q`O1G1tO&2SQ?MtO,5?[OOOW7+'h7+'hOOOO1G/Z1G/ZO&2^Q!dO1G4xOOQ!0Lh7+(Q7+(QP!&zQMhO,5?^O!,TQMhO7+(cO&2eQ`O,5?]O9eQ`O,5?]O$+YQ`O,5?]OOQO-E<o-E<oO&2sQ`O1G6bO&2sQ`O1G6bO&2{Q`O1G6bO&3WQMjO7+'zO&3hQ!dO,5?_O&3rQ`O,5?_O!&zQMhO,5?_OOQO-E<q-E<qO&3wQ!dO1G6cO&4RQ`O1G6cO&4ZQ`O1G2kO!&zQMhO1G2kOOQ!0Lb1G2i1G2iOOQ!0Lb1G2j1G2jO%4hQpO1G2iO!CUQpO1G2iOCwQ`O1G2iOOQ!0Lb1G2q1G2qO&4`QpO1G2iO&4nQ`O1G2kO$+YQ`O1G2jOCwQ`O1G2jO$$wQlO1G2kO&4vQ`O1G2jO&5jQMjO,5?aOOQ!0Lh-E<t-E<tO&6]QMjO,5?cOOQ!0Lh-E<v-E<vO!,TQMhO7++]O&6gQMjO7++]O&6qQMjO7++]OOQ!0Lh1G/c1G/cO&7OQ`O1G/cOOQ!0Lh7+'u7+'uO&7TQMjO7+'|O&7eQ!0MxO<<KXOOQ!0Lf<<KX<<KXO&8XQ`O1G0zO!&zQMhO'#IzO&8^Q`O,5@xO&:`Q!fO<<LPO!&zQMhO1G2nO&:gQ!0LrO1G2nOOQ[<<G{<<G{O!ByQ!0LrO<<G{O&:xQ!0MxO<<I{OOQ!0Lf<<I{<<I{OOQO,5?l,5?lO&;lQ`O,5?lO&;qQ`O,5?lOOQO-E=O-E=OO&<PQ`O1G6kO&<PQ`O1G6kO9kQ`O1G6kO@zQ`O<<LlOOQ[<<Ll<<LlO&<XQ`O<<LlO9uQ!0LrO<<LlO9kQ`O<<LlOOQ[<<LX<<LXO%:yQ!0MvO<<LXOOQ[<<LY<<LYO!E^Q`O<<LYO&<^QpO'#I|O&<iQ`O,5@|O!)[QlO,5@|OOQ[1G3W1G3WOOQO'#JO'#JOO9uQ!0LrO'#JOO&<qQpO,5=uOOQ[,5=u,5=uO&<xQpO'#EgO&=PQpO'#GeO&=UQ`O7+(zO&=ZQ`O7+(zOOQ[7+(z7+(zO!&zQMhO7+(zO%[QlO7+(zO&=cQ`O7+(zOOQ[7+(|7+(|O9uQ!0LrO7+(|O$%dQ`O7+(|O9`Q`O7+(|O!CUQpO7+(|O&=nQ`O,5?kOOQO-E<}-E<}OOQO'#H^'#H^O&=yQ`O1G6iO9uQ!0LrO<<GqOOQ[<<Gq<<GqO@zQ`O<<GqO&>RQ`O7+,WO&>WQ`O7+,XO%[QlO7+,WO%[QlO7+,XOOQ[7+)V7+)VO&>]Q`O7+)VO&>bQlO7+)VO&>iQ`O7+)VOOQ[<<Ly<<LyOOQ[<<L{<<L{OOQ[-E=Q-E=QOOQ[1G3z1G3zO&>nQ`O,5>aOOQ[,5>c,5>cO&>sQ`O1G4QO9eQ`O7+&fO!)[QlO7+&fOOQO7+%_7+%_O&>xQ?MtO1G6ZO?YQ`O7+%_OOQ!0Lf<<Ia<<IaOOQ!0Lf<<Iz<<IzO?YQ`O<<IzOOQO<<Is<<IsO$AlQ!0MxO<<IsO%[QlO<<IsOOQO<<Id<<IdO!ByQ!0LrO<<IdO&?SQ!0LrO<<IsO&?_Q!0MxO<= ^O&?oQ`O<= ]OOQO7+*_7+*_O9eQ`O7+*_OOQ[ANAkANAkO&?wQ!fOANAkO!&zQMhOANAkO#(ZQ`OANAkO4UQ!fOANAkO&@OQ`OANAkO%[QlOANAkO&@WQ!0MzO7+'zO&BiQ!0MzO,5?aO&DtQ!0MzO,5?cO&GPQ!0MzO7+'|O&IbQ!fO1G4lO&IlQ?MtO7+&aO&KpQ?MvO,5=XO&MwQ?MvO,5=ZO&NXQ?MvO,5=XO&NiQ?MvO,5=ZO&NyQ?MvO,59uO'#PQ?MvO,5<kO'%SQ?MvO,5<mO''hQ?MvO,5<{O')^Q?MtO7+'kO')kQ?MtO7+'mO')xQ`O,5<]OOQO7+'`7+'`OOQ!0Lh7+*d7+*dO')}QMjO<<K}OOQO1G4w1G4wO'*UQ`O1G4wO'*aQ`O1G4wO'*oQ`O7++|O'*oQ`O7++|O!&zQMhO1G4yO'*wQ!dO1G4yO'+RQ`O7++}O'+ZQ`O7+(VO'+fQ!dO7+(VOOQ!0Lb7+(T7+(TOOQ!0Lb7+(U7+(UO!CUQpO7+(TOCwQ`O7+(TO'+pQ`O7+(VO!&zQMhO7+(VO$+YQ`O7+(UO'+uQ`O7+(VOCwQ`O7+(UO'+}QMjO<<NwO!,TQMhO<<NwOOQ!0Lh7+$}7+$}O',XQ!dO,5?fOOQO-E<x-E<xO',cQ!0MvO7+(YO!&zQMhO7+(YOOQ[AN=gAN=gO9kQ`O1G5WOOQO1G5W1G5WO',sQ`O1G5WO',xQ`O7+,VO',xQ`O7+,VO9uQ!0LrOANBWO@zQ`OANBWOOQ[ANBWANBWO'-QQ`OANBWOOQ[ANAsANAsOOQ[ANAtANAtO'-VQ`O,5?hOOQO-E<z-E<zO'-bQ?MtO1G6hOOQO,5?j,5?jOOQO-E<|-E<|OOQ[1G3a1G3aO'-lQ`O,5=POOQ[<<Lf<<LfO!&zQMhO<<LfO&=UQ`O<<LfO'-qQ`O<<LfO%[QlO<<LfOOQ[<<Lh<<LhO9uQ!0LrO<<LhO$%dQ`O<<LhO9`Q`O<<LhO'-yQpO1G5VO'.UQ`O7+,TOOQ[AN=]AN=]O9uQ!0LrOAN=]OOQ[<= r<= rOOQ[<= s<= sO'.^Q`O<= rO'.cQ`O<= sOOQ[<<Lq<<LqO'.hQ`O<<LqO'.mQlO<<LqOOQ[1G3{1G3{O?YQ`O7+)lO'.tQ`O<<JQO'/PQ?MtO<<JQOOQO<<Hy<<HyOOQ!0LfAN?fAN?fOOQOAN?_AN?_O$AlQ!0MxOAN?_OOQOAN?OAN?OO%[QlOAN?_OOQO<<My<<MyOOQ[G27VG27VO!&zQMhOG27VO#(ZQ`OG27VO'/ZQ!fOG27VO4UQ!fOG27VO'/bQ`OG27VO'/jQ?MtO<<JfO'/wQ?MvO1G2`O'1mQ?MvO,5?aO'3pQ?MvO,5?cO'5sQ?MvO1G2sO'7vQ?MvO1G2uO'9yQ?MtO<<KXO':WQ?MtO<<I{OOQO1G1w1G1wO!,TQMhOANAiOOQO7+*c7+*cO':eQ`O7+*cO':pQ`O<= hO':xQ!dO7+*eOOQ!0Lb<<Kq<<KqO$+YQ`O<<KqOCwQ`O<<KqO';SQ`O<<KqO!&zQMhO<<KqOOQ!0Lb<<Ko<<KoO!CUQpO<<KoO';_Q!dO<<KqOOQ!0Lb<<Kp<<KpO';iQ`O<<KqO!&zQMhO<<KqO$+YQ`O<<KpO';nQMjOANDcO';xQ!0MvO<<KtOOQO7+*r7+*rO9kQ`O7+*rO'<YQ`O<= qOOQ[G27rG27rO9uQ!0LrOG27rO@zQ`OG27rO!)[QlO1G5SO'<bQ`O7+,SO'<jQ`O1G2kO&=UQ`OANBQOOQ[ANBQANBQO!&zQMhOANBQO'<oQ`OANBQOOQ[ANBSANBSO9uQ!0LrOANBSO$%dQ`OANBSOOQO'#H_'#H_OOQO7+*q7+*qOOQ[G22wG22wOOQ[ANE^ANE^OOQ[ANE_ANE_OOQ[ANB]ANB]O'<wQ`OANB]OOQ[<<MW<<MWO!)[QlOAN?lOOQOG24yG24yO$AlQ!0MxOG24yO#(ZQ`OLD,qOOQ[LD,qLD,qO!&zQMhOLD,qO'<|Q!fOLD,qO'=TQ?MvO7+'zO'>yQ?MvO,5?aO'@|Q?MvO,5?cO'CPQ?MvO7+'|O'DuQMjOG27TOOQO<<M}<<M}OOQ!0LbANA]ANA]O$+YQ`OANA]OCwQ`OANA]O'EVQ!dOANA]OOQ!0LbANAZANAZO'E^Q`OANA]O!&zQMhOANA]O'EiQ!dOANA]OOQ!0LbANA[ANA[OOQO<<N^<<N^OOQ[LD-^LD-^O9uQ!0LrOLD-^O'EsQ?MtO7+*nOOQO'#Gf'#GfOOQ[G27lG27lO&=UQ`OG27lO!&zQMhOG27lOOQ[G27nG27nO9uQ!0LrOG27nOOQ[G27wG27wO'E}Q?MtOG25WOOQOLD*eLD*eOOQ[!$(!]!$(!]O#(ZQ`O!$(!]O!&zQMhO!$(!]O'FXQ!0MzOG27TOOQ!0LbG26wG26wO$+YQ`OG26wO'HjQ`OG26wOCwQ`OG26wO'HuQ!dOG26wO!&zQMhOG26wOOQ[!$(!x!$(!xOOQ[LD-WLD-WO&=UQ`OLD-WOOQ[LD-YLD-YOOQ[!)9Ew!)9EwO#(ZQ`O!)9EwOOQ!0LbLD,cLD,cO$+YQ`OLD,cOCwQ`OLD,cO'H|Q`OLD,cO'IXQ!dOLD,cOOQ[!$(!r!$(!rOOQ[!.K;c!.K;cO'I`Q?MvOG27TOOQ!0Lb!$( }!$( }O$+YQ`O!$( }OCwQ`O!$( }O'KUQ`O!$( }OOQ!0Lb!)9Ei!)9EiO$+YQ`O!)9EiOCwQ`O!)9EiOOQ!0Lb!.K;T!.K;TO$+YQ`O!.K;TOOQ!0Lb!4/0o!4/0oO!)[QlO'#DzO1PQ`O'#EXO'KaQ!fO'#JrO'KhQ!L^O'#DvO'KoQlO'#EOO'KvQ!fO'#CiO'N^Q!fO'#CiO!)[QlO'#EQO'NnQlO,5;ZO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO,5;eO!)[QlO'#IpO(!qQ`O,5<iO!)[QlO,5;eO(!yQMhO,5;eO($dQMhO,5;eO!)[QlO,5;wO!&zQMhO'#GmO(!yQMhO'#GmO!&zQMhO'#GoO(!yQMhO'#GoO1SQ`O'#DZO1SQ`O'#DZO!&zQMhO'#GPO(!yQMhO'#GPO!&zQMhO'#GRO(!yQMhO'#GRO!&zQMhO'#GaO(!yQMhO'#GaO!)[QlO,5:jO($kQpO'#D_O($uQpO'#JvO!)[QlO,5@oO'NnQlO1G0uO(%PQ?MtO'#CiO!)[QlO1G2PO!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO(%ZQ!dO'#CrO!&zQMhO,5<tO(!yQMhO,5<tO'NnQlO1G2RO!)[QlO7+&zO!&zQMhO1G2`O(!yQMhO1G2`O!&zQMhO'#IuO(!yQMhO'#IuO!&zQMhO'#IwO(!yQMhO'#IwO!&zQMhO1G2bO(!yQMhO1G2bO'NnQlO7+'mO'NnQlO7+&aO!&zQMhOANAiO(!yQMhOANAiO(%nQ`O'#EoO(%sQ`O'#EoO(%{Q`O'#F]O(&QQ`O'#EyO(&VQ`O'#KTO(&bQ`O'#KRO(&mQ`O,5;ZO(&rQMjO,5<eO(&yQ`O'#GYO('OQ`O'#GYO('TQ`O,5<eO(']Q`O,5<gO('eQ`O,5;ZO('mQ?MtO1G1`O('tQ`O,5<tO('yQ`O,5<tO((OQ`O,5<vO((TQ`O,5<vO((YQ`O1G2RO((_Q`O1G0uO((dQMjO<<K}O((kQMjO<<K}O((rQMhO'#F|O9`Q`O'#F{OAuQ`O'#EnO!)[QlO,5;tO!3oQ`O'#GYO!3oQ`O'#GYO!3oQ`O'#G[O!3oQ`O'#G[O!,TQMhO7+(cO!,TQMhO7+(cO%.zQ!dO1G2wO%.zQ!dO1G2wO!&zQMhO,5=]O!&zQMhO,5=]",
        stateData: "()x~O'|OS'}OSTOS(ORQ~OPYOQYOSfOY!VOaqOdzOeyOl!POpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!uwO!xxO!|]O$W|O$niO%h}O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO&W!WO&^!XO&`!YO&b!ZO&d![O&g!]O&m!^O&s!_O&u!`O&w!aO&y!bO&{!cO(TSO(VTO(YUO(aVO(o[O~OWtO~P`OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa!wOs!nO!S!oO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!xO#W!pO#X!pO#[!zO#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O(O!{O~OP]XR]X[]Xa]Xj]Xr]X!Q]X!S]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X'z]X(a]X(r]X(y]X(z]X~O!g%RX~P(qO_!}O(V#PO(W!}O(X#PO~O_#QO(X#PO(Y#PO(Z#QO~Ox#SO!U#TO(b#TO(c#VO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T<ZO(VTO(YUO(aVO(o[O~O![#ZO!]#WO!Y(hP!Y(vP~P+}O!^#cO~P`OPYOQYOSfOd!jOe!iOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(VTO(YUO(aVO(o[O~Op#mO![#iO!|]O#i#lO#j#iO(T<[O!k(sP~P.iO!l#oO(T#nO~O!x#sO!|]O%h#tO~O#k#uO~O!g#vO#k#uO~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!]$_O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa(fX'z(fX'w(fX!k(fX!Y(fX!_(fX%i(fX!g(fX~P1qO#S$dO#`$eO$Q$eOP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX!_(gX%i(gX~Oa(gX'z(gX'w(gX!Y(gX!k(gXv(gX!g(gX~P4UO#`$eO~O$]$hO$_$gO$f$mO~OSfO!_$nO$i$oO$k$qO~Oh%VOj%dOk%dOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T$sO(VTO(YUO(a$uO(y$}O(z%POg(^P~Ol%[O~P7eO!l%eO~O!S%hO!_%iO(T%gO~O!g%mO~Oa%nO'z%nO~O!Q%rO~P%[O(U!lO~P%[O%n%vO~P%[Oh%VO!l%eO(T%gO(U!lO~Oe%}O!l%eO(T%gO~Oj$RO~O!_&PO(T%gO(U!lO(VTO(YUO`)WP~O!Q&SO!l&RO%j&VO&T&WO~P;SO!x#sO~O%s&YO!S)SX!_)SX(T)SX~O(T&ZO~Ol!PO!u&`O%j!QO%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO~Od&eOe&dO!x&bO%h&cO%{&aO~P<bOd&hOeyOl!PO!_&gO!u&`O!xxO!|]O%h}O%l!OO%m!OO%n!OO%q!RO%s!SO%v!TO%w!TO%y!UO~Ob&kO#`&nO%j&iO(U!lO~P=gO!l&oO!u&sO~O!l#oO~O!_XO~Oa%nO'x&{O'z%nO~Oa%nO'x'OO'z%nO~Oa%nO'x'QO'z%nO~O'w]X!Y]Xv]X!k]X&[]X!_]X%i]X!g]X~P(qO!b'_O!c'WO!d'WO(U!lO(VTO(YUO~Os'UO!S'TO!['XO(e'SO!^(iP!^(xP~P@nOn'bO!_'`O(T%gO~Oe'gO!l%eO(T%gO~O!Q&SO!l&RO~Os!nO!S!oO!|<VO#T!pO#U!pO#W!pO#X!pO(U!lO(VTO(YUO(e!mO(o!sO~O!b'mO!c'lO!d'lO#V!pO#['nO#]'nO~PBYOa%nOh%VO!g#vO!l%eO'z%nO(r'pO~O!p'tO#`'rO~PChOs!nO!S!oO(VTO(YUO(e!mO(o!sO~O!_XOs(mX!S(mX!b(mX!c(mX!d(mX!|(mX#T(mX#U(mX#V(mX#W(mX#X(mX#[(mX#](mX(U(mX(V(mX(Y(mX(e(mX(o(mX~O!c'lO!d'lO(U!lO~PDWO(P'xO(Q'xO(R'zO~O_!}O(V'|O(W!}O(X'|O~O_#QO(X'|O(Y'|O(Z#QO~Ov(OO~P%[Ox#SO!U#TO(b#TO(c(RO~O![(TO!Y'WX!Y'^X!]'WX!]'^X~P+}O!](VO!Y(hX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!](VO!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~O!Y(hX~PHRO!Y([O~O!Y(uX!](uX!g(uX!k(uX(r(uX~O#`(uX#k#dX!^(uX~PJUO#`(]O!Y(wX!](wX~O!](^O!Y(vX~O!Y(aO~O#`$eO~PJUO!^(bO~P`OR#zO!Q#yO!S#{O!l#xO(aVOP!na[!naj!nar!na!]!na!p!na#R!na#n!na#o!na#p!na#q!na#r!na#s!na#t!na#u!na#v!na#x!na#z!na#{!na(r!na(y!na(z!na~Oa!na'z!na'w!na!Y!na!k!nav!na!_!na%i!na!g!na~PKlO!k(cO~O!g#vO#`(dO(r'pO!](tXa(tX'z(tX~O!k(tX~PNXO!S%hO!_%iO!|]O#i(iO#j(hO(T%gO~O!](jO!k(sX~O!k(lO~O!S%hO!_%iO#j(hO(T%gO~OP(gXR(gX[(gXj(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~O!g#vO!k(gX~P! uOR(nO!Q(mO!l#xO#S$dO!|!{a!S!{a~O!x!{a%h!{a!_!{a#i!{a#j!{a(T!{a~P!#vO!x(rO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_XO!iuO!lZO!oYO!pYO!qYO!svO!u!gO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~O#k(xO~O![(zO!k(kP~P%[O(e(|O(o[O~O!S)OO!l#xO(e(|O(o[O~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]$_Oa$qa'z$qa'w$qa!k$qa!Y$qa!_$qa%i$qa!g$qa~Ol)dO~P!&zOh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O%]O!S${O!_$|O!i%bO!l$xO#j%cO$W%`O$t%^O$v%_O$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Og(pP~P!,TO!Q)iO!g)hO!_$^X$Z$^X$]$^X$_$^X$f$^X~O!g)hO!_({X$Z({X$]({X$_({X$f({X~O!Q)iO~P!.^O!Q)iO!_({X$Z({X$]({X$_({X$f({X~O!_)kO$Z)oO$])jO$_)jO$f)pO~O![)sO~P!)[O$]$hO$_$gO$f)wO~On$zX!Q$zX#S$zX'y$zX(y$zX(z$zX~OgmXg$zXnmX!]mX#`mX~P!0SOx)yO(b)zO(c)|O~On*VO!Q*OO'y*PO(y$}O(z%PO~Og)}O~P!1WOg*WO~Oh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S*YO!_*ZO!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op*`O![*^O(T*XO!k)OP~P!1uO#k*aO~O!l*bO~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(T*dO(VTO(YUO(a$uO(y$}O(z%PO~O![*gO!Y)PP~P!3tOr*sOs!nO!S*iO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO(e!mO~O!^*pO~P!5iO#S$dOn(`X!Q(`X'y(`X(y(`X(z(`X!](`X#`(`X~Og(`X$O(`X~P!6kOn*xO#`*wOg(_X!](_X~O!]*yOg(^X~Oj%dOk%dOl%dO(T&ZOg(^P~Os*|O~Og)}O(T&ZO~O!l+SO~O(T(vO~Op+WO!S%hO![#iO!_%iO!|]O#i#lO#j#iO(T%gO!k(sP~O!g#vO#k+XO~O!S%hO![+ZO!](^O!_%iO(T%gO!Y(vP~Os'[O!S+]O![+[O(VTO(YUO(e(|O~O!^(xP~P!9|O!]+^Oa)TX'z)TX~OP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO#z$WO#{$XO(aVO(r$YO(y#|O(z#}O~Oa!ja!]!ja'z!ja'w!ja!Y!ja!k!jav!ja!_!ja%i!ja!g!ja~P!:tOR#zO!Q#yO!S#{O!l#xO(aVOP!ra[!raj!rar!ra!]!ra!p!ra#R!ra#n!ra#o!ra#p!ra#q!ra#r!ra#s!ra#t!ra#u!ra#v!ra#x!ra#z!ra#{!ra(r!ra(y!ra(z!ra~Oa!ra'z!ra'w!ra!Y!ra!k!rav!ra!_!ra%i!ra!g!ra~P!=[OR#zO!Q#yO!S#{O!l#xO(aVOP!ta[!taj!tar!ta!]!ta!p!ta#R!ta#n!ta#o!ta#p!ta#q!ta#r!ta#s!ta#t!ta#u!ta#v!ta#x!ta#z!ta#{!ta(r!ta(y!ta(z!ta~Oa!ta'z!ta'w!ta!Y!ta!k!tav!ta!_!ta%i!ta!g!ta~P!?rOh%VOn+gO!_'`O%i+fO~O!g+iOa(]X!_(]X'z(]X!](]X~Oa%nO!_XO'z%nO~Oh%VO!l%eO~Oh%VO!l%eO(T%gO~O!g#vO#k(xO~Ob+tO%j+uO(T+qO(VTO(YUO!^)XP~O!]+vO`)WX~O[+zO~O`+{O~O!_&PO(T%gO(U!lO`)WP~O%j,OO~P;SOh%VO#`,SO~Oh%VOn,VO!_$|O~O!_,XO~O!Q,ZO!_XO~O%n%vO~O!x,`O~Oe,eO~Ob,fO(T#nO(VTO(YUO!^)VP~Oe%}O~O%j!QO(T&ZO~P=gO[,kO`,jO~OPYOQYOSfOdzOeyOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!iuO!lZO!oYO!pYO!qYO!svO!xxO!|]O$niO%h}O(VTO(YUO(aVO(o[O~O!_!eO!u!gO$W!kO(T!dO~P!FyO`,jOa%nO'z%nO~OPYOQYOSfOd!jOe!iOpkOrYOskOtkOzkO|YO!OYO!SWO!WkO!XkO!_!eO!iuO!lZO!oYO!pYO!qYO!svO!x!hO$W!kO$niO(T!dO(VTO(YUO(aVO(o[O~Oa,pOl!OO!uwO%l!OO%m!OO%n!OO~P!IcO!l&oO~O&^,vO~O!_,xO~O&o,zO&q,{OP&laQ&laS&laY&laa&lad&lae&lal&lap&lar&las&lat&laz&la|&la!O&la!S&la!W&la!X&la!_&la!i&la!l&la!o&la!p&la!q&la!s&la!u&la!x&la!|&la$W&la$n&la%h&la%j&la%l&la%m&la%n&la%q&la%s&la%v&la%w&la%y&la&W&la&^&la&`&la&b&la&d&la&g&la&m&la&s&la&u&la&w&la&y&la&{&la'w&la(T&la(V&la(Y&la(a&la(o&la!^&la&e&lab&la&j&la~O(T-QO~Oh!eX!]!RX!^!RX!g!RX!g!eX!l!eX#`!RX~O!]!eX!^!eX~P#!iO!g-VO#`-UOh(jX!]#hX!^#hX!g(jX!l(jX~O!](jX!^(jX~P##[Oh%VO!g-XO!l%eO!]!aX!^!aX~Os!nO!S!oO(VTO(YUO(e!mO~OP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_!eO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(VTO(YUO(aVO(o[O~O(T=QO~P#$qO!]-]O!^(iX~O!^-_O~O!g-VO#`-UO!]#hX!^#hX~O!]-`O!^(xX~O!^-bO~O!c-cO!d-cO(U!lO~P#$`O!^-fO~P'_On-iO!_'`O~O!Y-nO~Os!{a!b!{a!c!{a!d!{a#T!{a#U!{a#V!{a#W!{a#X!{a#[!{a#]!{a(U!{a(V!{a(Y!{a(e!{a(o!{a~P!#vO!p-sO#`-qO~PChO!c-uO!d-uO(U!lO~PDWOa%nO#`-qO'z%nO~Oa%nO!g#vO#`-qO'z%nO~Oa%nO!g#vO!p-sO#`-qO'z%nO(r'pO~O(P'xO(Q'xO(R-zO~Ov-{O~O!Y'Wa!]'Wa~P!:tO![.PO!Y'WX!]'WX~P%[O!](VO!Y(ha~O!Y(ha~PHRO!](^O!Y(va~O!S%hO![.TO!_%iO(T%gO!Y'^X!]'^X~O#`.VO!](ta!k(taa(ta'z(ta~O!g#vO~P#,wO!](jO!k(sa~O!S%hO!_%iO#j.ZO(T%gO~Op.`O!S%hO![.]O!_%iO!|]O#i._O#j.]O(T%gO!]'aX!k'aX~OR.dO!l#xO~Oh%VOn.gO!_'`O%i.fO~Oa#ci!]#ci'z#ci'w#ci!Y#ci!k#civ#ci!_#ci%i#ci!g#ci~P!:tOn>]O!Q*OO'y*PO(y$}O(z%PO~O#k#_aa#_a#`#_a'z#_a!]#_a!k#_a!_#_a!Y#_a~P#/sO#k(`XP(`XR(`X[(`Xa(`Xj(`Xr(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X'z(`X(a(`X(r(`X!k(`X!Y(`X'w(`Xv(`X!_(`X%i(`X!g(`X~P!6kO!].tO!k(kX~P!:tO!k.wO~O!Y.yO~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mia#mij#mir#mi!]#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#n#mi~P#3cO#n$OO~P#3cOP$[OR#zOr$aO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO[#mia#mij#mi!]#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#r#mi~P#6QO#r$QO~P#6QOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO(aVOa#mi!]#mi#x#mi#z#mi#{#mi'z#mi(r#mi(y#mi(z#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#v#mi~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO(aVO(z#}Oa#mi!]#mi#z#mi#{#mi'z#mi(r#mi(y#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#x$UO~P#;VO#x#mi~P#;VO#v$SO~P#8oOP$[OR#zO[$cOj$ROr$aO!Q#yO!S#{O!l#xO!p$[O#R$RO#n$OO#o$PO#p$PO#q$PO#r$QO#s$RO#t$RO#u$bO#v$SO#x$UO(aVO(y#|O(z#}Oa#mi!]#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~O#z#mi~P#={O#z$WO~P#={OP]XR]X[]Xj]Xr]X!Q]X!S]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X!]]X!^]X~O$O]X~P#@jOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO#z<gO#{<hO(aVO(r$YO(y#|O(z#}O~O$O.{O~P#BwO#S$dO#`<nO$Q<nO$O(gX!^(gX~P! uOa'da!]'da'z'da'w'da!k'da!Y'dav'da!_'da%i'da!g'da~P!:tO[#mia#mij#mir#mi!]#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi'z#mi(r#mi'w#mi!Y#mi!k#miv#mi!_#mi%i#mi!g#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n$OO#o$PO#p$PO#q$PO(aVO(y#mi(z#mi~P#EyOn>]O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P#EyO!]/POg(pX~P!1WOg/RO~Oa$Pi!]$Pi'z$Pi'w$Pi!Y$Pi!k$Piv$Pi!_$Pi%i$Pi!g$Pi~P!:tO$]/SO$_/SO~O$]/TO$_/TO~O!g)hO#`/UO!_$cX$Z$cX$]$cX$_$cX$f$cX~O![/VO~O!_)kO$Z/XO$])jO$_)jO$f/YO~O!]<iO!^(fX~P#BwO!^/ZO~O!g)hO$f({X~O$f/]O~Ov/^O~P!&zOx)yO(b)zO(c/aO~O!S/dO~O(y$}On%aa!Q%aa'y%aa(z%aa!]%aa#`%aa~Og%aa$O%aa~P#L{O(z%POn%ca!Q%ca'y%ca(y%ca!]%ca#`%ca~Og%ca$O%ca~P#MnO!]fX!gfX!kfX!k$zX(rfX~P!0SOp%WO![/mO!](^O(T/lO!Y(vP!Y)PP~P!1uOr*sO!b*qO!c*kO!d*kO!l*bO#[*rO%`*mO(U!lO(VTO(YUO~Os<}O!S/nO![+[O!^*pO(e<|O!^(xP~P$ [O!k/oO~P#/sO!]/pO!g#vO(r'pO!k)OX~O!k/uO~OnoX!QoX'yoX(yoX(zoX~O!g#vO!koX~P$#OOp/wO!S%hO![*^O!_%iO(T%gO!k)OP~O#k/xO~O!Y$zX!]$zX!g%RX~P!0SO!]/yO!Y)PX~P#/sO!g/{O~O!Y/}O~OpkO(T0OO~P.iOh%VOr0TO!g#vO!l%eO(r'pO~O!g+iO~Oa%nO!]0XO'z%nO~O!^0ZO~P!5iO!c0[O!d0[O(U!lO~P#$`Os!nO!S0]O(VTO(YUO(e!mO~O#[0_O~Og%aa!]%aa#`%aa$O%aa~P!1WOg%ca!]%ca#`%ca$O%ca~P!1WOj%dOk%dOl%dO(T&ZOg'mX!]'mX~O!]*yOg(^a~Og0hO~On0jO#`0iOg(_a!](_a~OR0kO!Q0kO!S0lO#S$dOn}a'y}a(y}a(z}a!]}a#`}a~Og}a$O}a~P$(cO!Q*OO'y*POn$sa(y$sa(z$sa!]$sa#`$sa~Og$sa$O$sa~P$)_O!Q*OO'y*POn$ua(y$ua(z$ua!]$ua#`$ua~Og$ua$O$ua~P$*QO#k0oO~Og%Ta!]%Ta#`%Ta$O%Ta~P!1WO!g#vO~O#k0rO~O!]+^Oa)Ta'z)Ta~OR#zO!Q#yO!S#{O!l#xO(aVOP!ri[!rij!rir!ri!]!ri!p!ri#R!ri#n!ri#o!ri#p!ri#q!ri#r!ri#s!ri#t!ri#u!ri#v!ri#x!ri#z!ri#{!ri(r!ri(y!ri(z!ri~Oa!ri'z!ri'w!ri!Y!ri!k!riv!ri!_!ri%i!ri!g!ri~P$+oOh%VOr%XOs$tOt$tOz%YO|%ZO!O<sO!S${O!_$|O!i>VO!l$xO#j<yO$W%`O$t<uO$v<wO$y%aO(VTO(YUO(a$uO(y$}O(z%PO~Op0{O%]0|O(T0zO~P$.VO!g+iOa(]a!_(]a'z(]a!](]a~O#k1SO~O[]X!]fX!^fX~O!]1TO!^)XX~O!^1VO~O[1WO~Ob1YO(T+qO(VTO(YUO~O!_&PO(T%gO`'uX!]'uX~O!]+vO`)Wa~O!k1]O~P!:tO[1`O~O`1aO~O#`1fO~On1iO!_$|O~O(e(|O!^)UP~Oh%VOn1rO!_1oO%i1qO~O[1|O!]1zO!^)VX~O!^1}O~O`2POa%nO'z%nO~O(T#nO(VTO(YUO~O#S$dO#`$eO$Q$eOP(gXR(gX[(gXr(gX!Q(gX!S(gX!](gX!l(gX!p(gX#R(gX#n(gX#o(gX#p(gX#q(gX#r(gX#s(gX#t(gX#u(gX#v(gX#x(gX#z(gX#{(gX(a(gX(r(gX(y(gX(z(gX~Oj2SO&[2TOa(gX~P$3pOj2SO#`$eO&[2TO~Oa2VO~P%[Oa2XO~O&e2[OP&ciQ&ciS&ciY&cia&cid&cie&cil&cip&cir&cis&cit&ciz&ci|&ci!O&ci!S&ci!W&ci!X&ci!_&ci!i&ci!l&ci!o&ci!p&ci!q&ci!s&ci!u&ci!x&ci!|&ci$W&ci$n&ci%h&ci%j&ci%l&ci%m&ci%n&ci%q&ci%s&ci%v&ci%w&ci%y&ci&W&ci&^&ci&`&ci&b&ci&d&ci&g&ci&m&ci&s&ci&u&ci&w&ci&y&ci&{&ci'w&ci(T&ci(V&ci(Y&ci(a&ci(o&ci!^&cib&ci&j&ci~Ob2bO!^2`O&j2aO~P`O!_XO!l2dO~O&q,{OP&liQ&liS&liY&lia&lid&lie&lil&lip&lir&lis&lit&liz&li|&li!O&li!S&li!W&li!X&li!_&li!i&li!l&li!o&li!p&li!q&li!s&li!u&li!x&li!|&li$W&li$n&li%h&li%j&li%l&li%m&li%n&li%q&li%s&li%v&li%w&li%y&li&W&li&^&li&`&li&b&li&d&li&g&li&m&li&s&li&u&li&w&li&y&li&{&li'w&li(T&li(V&li(Y&li(a&li(o&li!^&li&e&lib&li&j&li~O!Y2jO~O!]!aa!^!aa~P#BwOs!nO!S!oO![2pO(e!mO!]'XX!^'XX~P@nO!]-]O!^(ia~O!]'_X!^'_X~P!9|O!]-`O!^(xa~O!^2wO~P'_Oa%nO#`3QO'z%nO~Oa%nO!g#vO#`3QO'z%nO~Oa%nO!g#vO!p3UO#`3QO'z%nO(r'pO~Oa%nO'z%nO~P!:tO!]$_Ov$qa~O!Y'Wi!]'Wi~P!:tO!](VO!Y(hi~O!](^O!Y(vi~O!Y(wi!](wi~P!:tO!](ti!k(tia(ti'z(ti~P!:tO#`3WO!](ti!k(tia(ti'z(ti~O!](jO!k(si~O!S%hO!_%iO!|]O#i3]O#j3[O(T%gO~O!S%hO!_%iO#j3[O(T%gO~On3dO!_'`O%i3cO~Oh%VOn3dO!_'`O%i3cO~O#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aav%aa!_%aa%i%aa!g%aa~P#L{O#k%caP%caR%ca[%caa%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%cav%ca!_%ca%i%ca!g%ca~P#MnO#k%aaP%aaR%aa[%aaa%aaj%aar%aa!S%aa!]%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa'z%aa(a%aa(r%aa!k%aa!Y%aa'w%aa#`%aav%aa!_%aa%i%aa!g%aa~P#/sO#k%caP%caR%ca[%caa%caj%car%ca!S%ca!]%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca'z%ca(a%ca(r%ca!k%ca!Y%ca'w%ca#`%cav%ca!_%ca%i%ca!g%ca~P#/sO#k}aP}a[}aa}aj}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a'z}a(a}a(r}a!k}a!Y}a'w}av}a!_}a%i}a!g}a~P$(cO#k$saP$saR$sa[$saa$saj$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa'z$sa(a$sa(r$sa!k$sa!Y$sa'w$sav$sa!_$sa%i$sa!g$sa~P$)_O#k$uaP$uaR$ua[$uaa$uaj$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua'z$ua(a$ua(r$ua!k$ua!Y$ua'w$uav$ua!_$ua%i$ua!g$ua~P$*QO#k%TaP%TaR%Ta[%Taa%Taj%Tar%Ta!S%Ta!]%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta'z%Ta(a%Ta(r%Ta!k%Ta!Y%Ta'w%Ta#`%Tav%Ta!_%Ta%i%Ta!g%Ta~P#/sOa#cq!]#cq'z#cq'w#cq!Y#cq!k#cqv#cq!_#cq%i#cq!g#cq~P!:tO![3lO!]'YX!k'YX~P%[O!].tO!k(ka~O!].tO!k(ka~P!:tO!Y3oO~O$O!na!^!na~PKlO$O!ja!]!ja!^!ja~P#BwO$O!ra!^!ra~P!=[O$O!ta!^!ta~P!?rOg']X!]']X~P!,TO!]/POg(pa~OSfO!_4TO$d4UO~O!^4YO~Ov4ZO~P#/sOa$mq!]$mq'z$mq'w$mq!Y$mq!k$mqv$mq!_$mq%i$mq!g$mq~P!:tO!Y4]O~P!&zO!S4^O~O!Q*OO'y*PO(z%POn'ia(y'ia!]'ia#`'ia~Og'ia$O'ia~P%-fO!Q*OO'y*POn'ka(y'ka(z'ka!]'ka#`'ka~Og'ka$O'ka~P%.XO(r$YO~P#/sO!YfX!Y$zX!]fX!]$zX!g%RX#`fX~P!0SOp%WO(T=WO~P!1uOp4bO!S%hO![4aO!_%iO(T%gO!]'eX!k'eX~O!]/pO!k)Oa~O!]/pO!g#vO!k)Oa~O!]/pO!g#vO(r'pO!k)Oa~Og$|i!]$|i#`$|i$O$|i~P!1WO![4jO!Y'gX!]'gX~P!3tO!]/yO!Y)Pa~O!]/yO!Y)Pa~P#/sOP]XR]X[]Xj]Xr]X!Q]X!S]X!Y]X!]]X!l]X!p]X#R]X#S]X#`]X#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~Oj%YX!g%YX~P%2OOj4oO!g#vO~Oh%VO!g#vO!l%eO~Oh%VOr4tO!l%eO(r'pO~Or4yO!g#vO(r'pO~Os!nO!S4zO(VTO(YUO(e!mO~O(y$}On%ai!Q%ai'y%ai(z%ai!]%ai#`%ai~Og%ai$O%ai~P%5oO(z%POn%ci!Q%ci'y%ci(y%ci!]%ci#`%ci~Og%ci$O%ci~P%6bOg(_i!](_i~P!1WO#`5QOg(_i!](_i~P!1WO!k5VO~Oa$oq!]$oq'z$oq'w$oq!Y$oq!k$oqv$oq!_$oq%i$oq!g$oq~P!:tO!Y5ZO~O!]5[O!_)QX~P#/sOa$zX!_$zX%^]X'z$zX!]$zX~P!0SO%^5_OaoX!_oX'zoX!]oX~P$#OOp5`O(T#nO~O%^5_O~Ob5fO%j5gO(T+qO(VTO(YUO!]'tX!^'tX~O!]1TO!^)Xa~O[5kO~O`5lO~O[5pO~Oa%nO'z%nO~P#/sO!]5uO#`5wO!^)UX~O!^5xO~Or6OOs!nO!S*iO!b!yO!c!vO!d!vO!|<VO#T!pO#U!pO#V!pO#W!pO#X!pO#[5}O#]!zO(U!lO(VTO(YUO(e!mO(o!sO~O!^5|O~P%;eOn6TO!_1oO%i6SO~Oh%VOn6TO!_1oO%i6SO~Ob6[O(T#nO(VTO(YUO!]'sX!^'sX~O!]1zO!^)Va~O(VTO(YUO(e6^O~O`6bO~Oj6eO&[6fO~PNXO!k6gO~P%[Oa6iO~Oa6iO~P%[Ob2bO!^6nO&j2aO~P`O!g6pO~O!g6rOh(ji!](ji!^(ji!g(ji!l(jir(ji(r(ji~O!]#hi!^#hi~P#BwO#`6sO!]#hi!^#hi~O!]!ai!^!ai~P#BwOa%nO#`6|O'z%nO~Oa%nO!g#vO#`6|O'z%nO~O!](tq!k(tqa(tq'z(tq~P!:tO!](jO!k(sq~O!S%hO!_%iO#j7TO(T%gO~O!_'`O%i7WO~On7[O!_'`O%i7WO~O#k'iaP'iaR'ia['iaa'iaj'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia'z'ia(a'ia(r'ia!k'ia!Y'ia'w'iav'ia!_'ia%i'ia!g'ia~P%-fO#k'kaP'kaR'ka['kaa'kaj'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka'z'ka(a'ka(r'ka!k'ka!Y'ka'w'kav'ka!_'ka%i'ka!g'ka~P%.XO#k$|iP$|iR$|i[$|ia$|ij$|ir$|i!S$|i!]$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i'z$|i(a$|i(r$|i!k$|i!Y$|i'w$|i#`$|iv$|i!_$|i%i$|i!g$|i~P#/sO#k%aiP%aiR%ai[%aia%aij%air%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai'z%ai(a%ai(r%ai!k%ai!Y%ai'w%aiv%ai!_%ai%i%ai!g%ai~P%5oO#k%ciP%ciR%ci[%cia%cij%cir%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci'z%ci(a%ci(r%ci!k%ci!Y%ci'w%civ%ci!_%ci%i%ci!g%ci~P%6bO!]'Ya!k'Ya~P!:tO!].tO!k(ki~O$O#ci!]#ci!^#ci~P#BwOP$[OR#zO!Q#yO!S#{O!l#xO!p$[O(aVO[#mij#mir#mi#R#mi#o#mi#p#mi#q#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#n#mi~P%NdO#n<_O~P%NdOP$[OR#zOr<kO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO[#mij#mi#R#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#r#mi~P&!lO#r<aO~P&!lOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO(aVO#x#mi#z#mi#{#mi$O#mi(r#mi(y#mi(z#mi!]#mi!^#mi~O#v#mi~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO(aVO(z#}O#z#mi#{#mi$O#mi(r#mi(y#mi!]#mi!^#mi~O#x<eO~P&&uO#x#mi~P&&uO#v<cO~P&$tOP$[OR#zO[<mOj<bOr<kO!Q#yO!S#{O!l#xO!p$[O#R<bO#n<_O#o<`O#p<`O#q<`O#r<aO#s<bO#t<bO#u<lO#v<cO#x<eO(aVO(y#|O(z#}O#{#mi$O#mi(r#mi!]#mi!^#mi~O#z#mi~P&)UO#z<gO~P&)UOa#|y!]#|y'z#|y'w#|y!Y#|y!k#|yv#|y!_#|y%i#|y!g#|y~P!:tO[#mij#mir#mi#R#mi#r#mi#s#mi#t#mi#u#mi#v#mi#x#mi#z#mi#{#mi$O#mi(r#mi!]#mi!^#mi~OP$[OR#zO!Q#yO!S#{O!l#xO!p$[O#n<_O#o<`O#p<`O#q<`O(aVO(y#mi(z#mi~P&,QOn>^O!Q*OO'y*PO(y$}O(z%POP#miR#mi!S#mi!l#mi!p#mi#n#mi#o#mi#p#mi#q#mi(a#mi~P&,QO#S$dOP(`XR(`X[(`Xj(`Xn(`Xr(`X!Q(`X!S(`X!l(`X!p(`X#R(`X#n(`X#o(`X#p(`X#q(`X#r(`X#s(`X#t(`X#u(`X#v(`X#x(`X#z(`X#{(`X$O(`X'y(`X(a(`X(r(`X(y(`X(z(`X!](`X!^(`X~O$O$Pi!]$Pi!^$Pi~P#BwO$O!ri!^!ri~P$+oOg']a!]']a~P!1WO!^7nO~O!]'da!^'da~P#BwO!Y7oO~P#/sO!g#vO(r'pO!]'ea!k'ea~O!]/pO!k)Oi~O!]/pO!g#vO!k)Oi~Og$|q!]$|q#`$|q$O$|q~P!1WO!Y'ga!]'ga~P#/sO!g7vO~O!]/yO!Y)Pi~P#/sO!]/yO!Y)Pi~O!Y7yO~Oh%VOr8OO!l%eO(r'pO~Oj8QO!g#vO~Or8TO!g#vO(r'pO~O!Q*OO'y*PO(z%POn'ja(y'ja!]'ja#`'ja~Og'ja$O'ja~P&5RO!Q*OO'y*POn'la(y'la(z'la!]'la#`'la~Og'la$O'la~P&5tOg(_q!](_q~P!1WO#`8VOg(_q!](_q~P!1WO!Y8WO~Og%Oq!]%Oq#`%Oq$O%Oq~P!1WOa$oy!]$oy'z$oy'w$oy!Y$oy!k$oyv$oy!_$oy%i$oy!g$oy~P!:tO!g6rO~O!]5[O!_)Qa~O!_'`OP$TaR$Ta[$Taj$Tar$Ta!Q$Ta!S$Ta!]$Ta!l$Ta!p$Ta#R$Ta#n$Ta#o$Ta#p$Ta#q$Ta#r$Ta#s$Ta#t$Ta#u$Ta#v$Ta#x$Ta#z$Ta#{$Ta(a$Ta(r$Ta(y$Ta(z$Ta~O%i7WO~P&8fO%^8[Oa%[i!_%[i'z%[i!]%[i~Oa#cy!]#cy'z#cy'w#cy!Y#cy!k#cyv#cy!_#cy%i#cy!g#cy~P!:tO[8^O~Ob8`O(T+qO(VTO(YUO~O!]1TO!^)Xi~O`8dO~O(e(|O!]'pX!^'pX~O!]5uO!^)Ua~O!^8nO~P%;eO(o!sO~P$&YO#[8oO~O!_1oO~O!_1oO%i8qO~On8tO!_1oO%i8qO~O[8yO!]'sa!^'sa~O!]1zO!^)Vi~O!k8}O~O!k9OO~O!k9RO~O!k9RO~P%[Oa9TO~O!g9UO~O!k9VO~O!](wi!^(wi~P#BwOa%nO#`9_O'z%nO~O!](ty!k(tya(ty'z(ty~P!:tO!](jO!k(sy~O%i9bO~P&8fO!_'`O%i9bO~O#k$|qP$|qR$|q[$|qa$|qj$|qr$|q!S$|q!]$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q'z$|q(a$|q(r$|q!k$|q!Y$|q'w$|q#`$|qv$|q!_$|q%i$|q!g$|q~P#/sO#k'jaP'jaR'ja['jaa'jaj'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja'z'ja(a'ja(r'ja!k'ja!Y'ja'w'jav'ja!_'ja%i'ja!g'ja~P&5RO#k'laP'laR'la['laa'laj'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la'z'la(a'la(r'la!k'la!Y'la'w'lav'la!_'la%i'la!g'la~P&5tO#k%OqP%OqR%Oq[%Oqa%Oqj%Oqr%Oq!S%Oq!]%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq'z%Oq(a%Oq(r%Oq!k%Oq!Y%Oq'w%Oq#`%Oqv%Oq!_%Oq%i%Oq!g%Oq~P#/sO!]'Yi!k'Yi~P!:tO$O#cq!]#cq!^#cq~P#BwO(y$}OP%aaR%aa[%aaj%aar%aa!S%aa!l%aa!p%aa#R%aa#n%aa#o%aa#p%aa#q%aa#r%aa#s%aa#t%aa#u%aa#v%aa#x%aa#z%aa#{%aa$O%aa(a%aa(r%aa!]%aa!^%aa~On%aa!Q%aa'y%aa(z%aa~P&IyO(z%POP%caR%ca[%caj%car%ca!S%ca!l%ca!p%ca#R%ca#n%ca#o%ca#p%ca#q%ca#r%ca#s%ca#t%ca#u%ca#v%ca#x%ca#z%ca#{%ca$O%ca(a%ca(r%ca!]%ca!^%ca~On%ca!Q%ca'y%ca(y%ca~P&LQOn>^O!Q*OO'y*PO(z%PO~P&IyOn>^O!Q*OO'y*PO(y$}O~P&LQOR0kO!Q0kO!S0lO#S$dOP}a[}aj}an}ar}a!l}a!p}a#R}a#n}a#o}a#p}a#q}a#r}a#s}a#t}a#u}a#v}a#x}a#z}a#{}a$O}a'y}a(a}a(r}a(y}a(z}a!]}a!^}a~O!Q*OO'y*POP$saR$sa[$saj$san$sar$sa!S$sa!l$sa!p$sa#R$sa#n$sa#o$sa#p$sa#q$sa#r$sa#s$sa#t$sa#u$sa#v$sa#x$sa#z$sa#{$sa$O$sa(a$sa(r$sa(y$sa(z$sa!]$sa!^$sa~O!Q*OO'y*POP$uaR$ua[$uaj$uan$uar$ua!S$ua!l$ua!p$ua#R$ua#n$ua#o$ua#p$ua#q$ua#r$ua#s$ua#t$ua#u$ua#v$ua#x$ua#z$ua#{$ua$O$ua(a$ua(r$ua(y$ua(z$ua!]$ua!^$ua~On>^O!Q*OO'y*PO(y$}O(z%PO~OP%TaR%Ta[%Taj%Tar%Ta!S%Ta!l%Ta!p%Ta#R%Ta#n%Ta#o%Ta#p%Ta#q%Ta#r%Ta#s%Ta#t%Ta#u%Ta#v%Ta#x%Ta#z%Ta#{%Ta$O%Ta(a%Ta(r%Ta!]%Ta!^%Ta~P''VO$O$mq!]$mq!^$mq~P#BwO$O$oq!]$oq!^$oq~P#BwO!^9oO~O$O9pO~P!1WO!g#vO!]'ei!k'ei~O!g#vO(r'pO!]'ei!k'ei~O!]/pO!k)Oq~O!Y'gi!]'gi~P#/sO!]/yO!Y)Pq~Or9wO!g#vO(r'pO~O[9yO!Y9xO~P#/sO!Y9xO~Oj:PO!g#vO~Og(_y!](_y~P!1WO!]'na!_'na~P#/sOa%[q!_%[q'z%[q!]%[q~P#/sO[:UO~O!]1TO!^)Xq~O`:YO~O#`:ZO!]'pa!^'pa~O!]5uO!^)Ui~P#BwO!S:]O~O!_1oO%i:`O~O(VTO(YUO(e:eO~O!]1zO!^)Vq~O!k:hO~O!k:iO~O!k:jO~O!k:jO~P%[O#`:mO!]#hy!^#hy~O!]#hy!^#hy~P#BwO%i:rO~P&8fO!_'`O%i:rO~O$O#|y!]#|y!^#|y~P#BwOP$|iR$|i[$|ij$|ir$|i!S$|i!l$|i!p$|i#R$|i#n$|i#o$|i#p$|i#q$|i#r$|i#s$|i#t$|i#u$|i#v$|i#x$|i#z$|i#{$|i$O$|i(a$|i(r$|i!]$|i!^$|i~P''VO!Q*OO'y*PO(z%POP'iaR'ia['iaj'ian'iar'ia!S'ia!l'ia!p'ia#R'ia#n'ia#o'ia#p'ia#q'ia#r'ia#s'ia#t'ia#u'ia#v'ia#x'ia#z'ia#{'ia$O'ia(a'ia(r'ia(y'ia!]'ia!^'ia~O!Q*OO'y*POP'kaR'ka['kaj'kan'kar'ka!S'ka!l'ka!p'ka#R'ka#n'ka#o'ka#p'ka#q'ka#r'ka#s'ka#t'ka#u'ka#v'ka#x'ka#z'ka#{'ka$O'ka(a'ka(r'ka(y'ka(z'ka!]'ka!^'ka~O(y$}OP%aiR%ai[%aij%ain%air%ai!Q%ai!S%ai!l%ai!p%ai#R%ai#n%ai#o%ai#p%ai#q%ai#r%ai#s%ai#t%ai#u%ai#v%ai#x%ai#z%ai#{%ai$O%ai'y%ai(a%ai(r%ai(z%ai!]%ai!^%ai~O(z%POP%ciR%ci[%cij%cin%cir%ci!Q%ci!S%ci!l%ci!p%ci#R%ci#n%ci#o%ci#p%ci#q%ci#r%ci#s%ci#t%ci#u%ci#v%ci#x%ci#z%ci#{%ci$O%ci'y%ci(a%ci(r%ci(y%ci!]%ci!^%ci~O$O$oy!]$oy!^$oy~P#BwO$O#cy!]#cy!^#cy~P#BwO!g#vO!]'eq!k'eq~O!]/pO!k)Oy~O!Y'gq!]'gq~P#/sOr:|O!g#vO(r'pO~O[;QO!Y;PO~P#/sO!Y;PO~Og(_!R!](_!R~P!1WOa%[y!_%[y'z%[y!]%[y~P#/sO!]1TO!^)Xy~O!]5uO!^)Uq~O(T;XO~O!_1oO%i;[O~O!k;_O~O%i;dO~P&8fOP$|qR$|q[$|qj$|qr$|q!S$|q!l$|q!p$|q#R$|q#n$|q#o$|q#p$|q#q$|q#r$|q#s$|q#t$|q#u$|q#v$|q#x$|q#z$|q#{$|q$O$|q(a$|q(r$|q!]$|q!^$|q~P''VO!Q*OO'y*PO(z%POP'jaR'ja['jaj'jan'jar'ja!S'ja!l'ja!p'ja#R'ja#n'ja#o'ja#p'ja#q'ja#r'ja#s'ja#t'ja#u'ja#v'ja#x'ja#z'ja#{'ja$O'ja(a'ja(r'ja(y'ja!]'ja!^'ja~O!Q*OO'y*POP'laR'la['laj'lan'lar'la!S'la!l'la!p'la#R'la#n'la#o'la#p'la#q'la#r'la#s'la#t'la#u'la#v'la#x'la#z'la#{'la$O'la(a'la(r'la(y'la(z'la!]'la!^'la~OP%OqR%Oq[%Oqj%Oqr%Oq!S%Oq!l%Oq!p%Oq#R%Oq#n%Oq#o%Oq#p%Oq#q%Oq#r%Oq#s%Oq#t%Oq#u%Oq#v%Oq#x%Oq#z%Oq#{%Oq$O%Oq(a%Oq(r%Oq!]%Oq!^%Oq~P''VOg%e!Z!]%e!Z#`%e!Z$O%e!Z~P!1WO!Y;hO~P#/sOr;iO!g#vO(r'pO~O[;kO!Y;hO~P#/sO!]'pq!^'pq~P#BwO!]#h!Z!^#h!Z~P#BwO#k%e!ZP%e!ZR%e!Z[%e!Za%e!Zj%e!Zr%e!Z!S%e!Z!]%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z'z%e!Z(a%e!Z(r%e!Z!k%e!Z!Y%e!Z'w%e!Z#`%e!Zv%e!Z!_%e!Z%i%e!Z!g%e!Z~P#/sOr;tO!g#vO(r'pO~O!Y;uO~P#/sOr;|O!g#vO(r'pO~O!Y;}O~P#/sOP%e!ZR%e!Z[%e!Zj%e!Zr%e!Z!S%e!Z!l%e!Z!p%e!Z#R%e!Z#n%e!Z#o%e!Z#p%e!Z#q%e!Z#r%e!Z#s%e!Z#t%e!Z#u%e!Z#v%e!Z#x%e!Z#z%e!Z#{%e!Z$O%e!Z(a%e!Z(r%e!Z!]%e!Z!^%e!Z~P''VOr<QO!g#vO(r'pO~Ov(fX~P1qO!Q%rO~P!)[O(U!lO~P!)[O!YfX!]fX#`fX~P%2OOP]XR]X[]Xj]Xr]X!Q]X!S]X!]]X!]fX!l]X!p]X#R]X#S]X#`]X#`fX#kfX#n]X#o]X#p]X#q]X#r]X#s]X#t]X#u]X#v]X#x]X#z]X#{]X$Q]X(a]X(r]X(y]X(z]X~O!gfX!k]X!kfX(rfX~P'LTOP<UOQ<UOSfOd>ROe!iOpkOr<UOskOtkOzkO|<UO!O<UO!SWO!WkO!XkO!_XO!i<XO!lZO!o<UO!p<UO!q<UO!s<YO!u<]O!x!hO$W!kO$n>PO(T)]O(VTO(YUO(aVO(o[O~O!]<iO!^$qa~Oh%VOp%WOr%XOs$tOt$tOz%YO|%ZO!O<tO!S${O!_$|O!i>WO!l$xO#j<zO$W%`O$t<vO$v<xO$y%aO(T(vO(VTO(YUO(a$uO(y$}O(z%PO~Ol)dO~P(!yOr!eX(r!eX~P#!iOr(jX(r(jX~P##[O!^]X!^fX~P'LTO!YfX!Y$zX!]fX!]$zX#`fX~P!0SO#k<^O~O!g#vO#k<^O~O#`<nO~Oj<bO~O#`=OO!](wX!^(wX~O#`<nO!](uX!^(uX~O#k=PO~Og=RO~P!1WO#k=XO~O#k=YO~Og=RO(T&ZO~O!g#vO#k=ZO~O!g#vO#k=PO~O$O=[O~P#BwO#k=]O~O#k=^O~O#k=cO~O#k=dO~O#k=eO~O#k=fO~O$O=gO~P!1WO$O=hO~P!1WOl=sO~P7eOk#S#T#U#W#X#[#i#j#u$n$t$v$y%]%^%h%i%j%q%s%v%w%y%{~(OT#o!X'|(U#ps#n#qr!Q'}$]'}(T$_(e~",
        goto: "$9Y)]PPPPPP)^PP)aP)rP+W/]PPPP6mPP7TPP=QPPP@tPA^PA^PPPA^PCfPA^PA^PA^PCjPCoPD^PIWPPPI[PPPPI[L_PPPLeMVPI[PI[PP! eI[PPPI[PI[P!#lI[P!'S!(X!(bP!)U!)Y!)U!,gPPPPPPP!-W!(XPP!-h!/YP!2iI[I[!2n!5z!:h!:h!>gPPP!>oI[PPPPPPPPP!BOP!C]PPI[!DnPI[PI[I[I[I[I[PI[!FQP!I[P!LbP!Lf!Lp!Lt!LtP!IXP!Lx!LxP#!OP#!SI[PI[#!Y#%_CjA^PA^PA^A^P#&lA^A^#)OA^#+vA^#.SA^A^#.r#1W#1W#1]#1f#1W#1qPP#1WPA^#2ZA^#6YA^A^6mPPP#:_PPP#:x#:xP#:xP#;`#:xPP#;fP#;]P#;]#;y#;]#<e#<k#<n)aP#<q)aP#<z#<z#<zP)aP)aP)aP)aPP)aP#=Q#=TP#=T)aP#=XP#=[P)aP)aP)aP)aP)aP)a)aPP#=b#=h#=s#=y#>P#>V#>]#>k#>q#>{#?R#?]#?c#?s#?y#@k#@}#AT#AZ#Ai#BO#Cs#DR#DY#Et#FS#Gt#HS#HY#H`#Hf#Hp#Hv#H|#IW#Ij#IpPPPPPPPPPPP#IvPPPPPPP#Jk#Mx$ b$ i$ qPPP$']P$'f$*_$0x$0{$1O$1}$2Q$2X$2aP$2g$2jP$3W$3[$4S$5b$5g$5}PP$6S$6Y$6^$6a$6e$6i$7e$7|$8e$8i$8l$8o$8y$8|$9Q$9UR!|RoqOXst!Z#d%m&r&t&u&w,s,x2[2_Y!vQ'`-e1o5{Q%tvQ%|yQ&T|Q&j!VS'W!e-]Q'f!iS'l!r!yU*k$|*Z*oQ+o%}S+|&V&WQ,d&dQ-c'_Q-m'gQ-u'mQ0[*qQ1b,OQ1y,eR<{<Y%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_S#q]<V!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU+P%]<s<tQ+t&PQ,f&gQ,m&oQ0x+gQ0}+iQ1Y+uQ2R,kQ3`.gQ5`0|Q5f1TQ6[1zQ7Y3dQ8`5gR9e7['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S!S!nQ!r!v!y!z$|'W'_'`'l'm'n*k*o*q*r-]-c-e-u0[0_1o5{5}%[$ti#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q&X|Q'U!eS'[%i-`Q+t&PQ,P&WQ,f&gQ0n+SQ1Y+uQ1_+{Q2Q,jQ2R,kQ5f1TQ5o1aQ6[1zQ6_1|Q6`2PQ8`5gQ8c5lQ8|6bQ:X8dQ:f8yQ;V:YR<}*ZrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R,h&k&z^OPXYstuvwz!Z!`!g!j!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'b'r(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>R>S[#]WZ#W#Z'X(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ%wxQ%{yW&Q|&V&W,OQ&_!TQ'c!hQ'e!iQ(q#sS+n%|%}Q+r&PQ,_&bQ,c&dS-l'f'gQ.i(rQ1R+oQ1X+uQ1Z+vQ1^+zQ1t,`S1x,d,eQ2|-mQ5e1TQ5i1WQ5n1`Q6Z1yQ8_5gQ8b5kQ8f5pQ:T8^R;T:U!U$zi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y!^%yy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{Q+h%wQ,T&[Q,W&]Q,b&dQ.h(qQ1s,_U1w,c,d,eQ3e.iQ6U1tS6Y1x1yQ8x6Z#f>T#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o>U<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hW%Ti%V*y>PS&[!Q&iQ&]!RQ&^!SU*}%[%d=sR,R&Y%]%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^T)z$u){V+P%]<s<tW'[!e%i*Z-`S(}#y#zQ+c%rQ+y&SS.b(m(nQ1j,XQ5T0kR8i5u'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S$i$^c#Y#e%q%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.|.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vT#TV#U'RkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ'Y!eR2q-]!W!nQ!e!r!v!y!z$|'W'_'`'l'm'n*Z*k*o*q*r-]-c-e-u0[0_1o5{5}R1l,ZnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&y!^Q'v!xS(s#u<^Q+l%zQ,]&_Q,^&aQ-j'dQ-w'oS.r(x=PS0q+X=ZQ1P+mQ1n,[Q2c,zQ2e,{Q2m-WQ2z-kQ2}-oS5Y0r=eQ5a1QS5d1S=fQ6t2oQ6x2{Q6}3SQ8]5bQ9Y6vQ9Z6yQ9^7OR:l9V$d$]c#Y#e%s%u(S(Y(t(y)R)S)T)U)V)W)X)Y)Z)[)^)`)b)g)q+d+x-Z-x-}.S.U.s.v.z.}/O/b0p2k2n3O3V3k3p3q3r3s3t3u3v3w3x3y3z3{3|4P4Q4X5X5c6u6{7Q7a7b7k7l8k9X9]9g9m9n:o;W;`<W=vS(o#p'iQ)P#zS+b%q.|S.c(n(pR3^.d'QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS#q]<VQ&t!XQ&u!YQ&w![Q&x!]R2Z,vQ'a!hQ+e%wQ-h'cS.e(q+hQ2x-gW3b.h.i0w0yQ6w2yW7U3_3a3e5^U9a7V7X7ZU:q9c9d9fS;b:p:sQ;p;cR;x;qU!wQ'`-eT5y1o5{!Q_OXZ`st!V!Z#d#h%e%m&i&k&r&t&u&w(j,s,x.[2[2_]!pQ!r'`-e1o5{T#q]<V%^{OPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S(}#y#zS.b(m(n!s=l$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SU$fd)_,mS(p#p'iU*v%R(w4OU0m+O.n7gQ5^0xQ7V3`Q9d7YR:s9em!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}Q't!uS(f#g2US-s'k'wQ/s*]Q0R*jQ3U-vQ4f/tQ4r0TQ4s0UQ4x0^Q7r4`S7}4t4vS8R4y4{Q9r7sQ9v7yQ9{8OQ:Q8TS:{9w9xS;g:|;PS;s;h;iS;{;t;uS<P;|;}R<S<QQ#wbQ's!uS(e#g2US(g#m+WQ+Y%fQ+j%xQ+p&OU-r'k't'wQ.W(fU/r*]*`/wQ0S*jQ0V*lQ1O+kQ1u,aS3R-s-vQ3Z.`S4e/s/tQ4n0PS4q0R0^Q4u0WQ6W1vQ7P3US7q4`4bQ7u4fU7|4r4x4{Q8P4wQ8v6XS9q7r7sQ9u7yQ9}8RQ:O8SQ:c8wQ:y9rS:z9v9xQ;S:QQ;^:dS;f:{;PS;r;g;hS;z;s;uS<O;{;}Q<R<PQ<T<SQ=o=jQ={=tR=|=uV!wQ'`-e%^aOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_S#wz!j!r=i$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=o>R%^bOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Q%fj!^%xy!i!u%{%|%}'V'e'f'g'k'u*j+n+o-Y-l-m-t0R0U1R2u2|3T4r4s4v7}9{S&Oz!jQ+k%yQ,a&dW1v,b,c,d,eU6X1w1x1yS8w6Y6ZQ:d8x!r=j$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ=t>QR=u>R%QeOPXYstuvw!Z!`!g!o#S#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_Y#bWZ#W#Z(T!b%jm#h#i#l$x%e%h(^(h(i(j*Y*^*b+Z+[+^,o-V.T.Z.[.]._/m/p2d3[3]4a6r7TQ,n&o!p=k$Z$n)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SR=n'XU']!e%i*ZR2s-`%SdOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+],p,s,x-i-q.P.V.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3l4z6T6e6f6i6|8t9T9_!r)_$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SQ,m&oQ0x+gQ3`.gQ7Y3dR9e7[!b$Tc#Y%q(S(Y(t(y)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!P<d)^)q-Z.|2k2n3p3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!f$Vc#Y%q(S(Y(t(y)W)X)Z)[)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<W!T<f)^)q-Z.|2k2n3p3v3w3y3z4P4X6u7b7k7l8k9X9g9m9n;W;`=v!^$Zc#Y%q(S(Y(t(y)`)g+x-x-}.S.U.s.v/b0p3O3V3k3{5X5c6{7Q7a9]:o<WQ4_/kz>S)^)q-Z.|2k2n3p4P4X6u7b7k7l8k9X9g9m9n;W;`=vQ>X>ZR>Y>['QkOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>SS$oh$pR4U/U'XgOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$kf$qQ$ifS)j$l)nR)v$qT$jf$qT)l$l)n'XhOPWXYZhstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$Z$_$a$e$n$p%m%t&R&k&n&o&r&t&u&w&{'T'X'b'r(T(V(](d(x(z)O)s)}*i+X+]+g,p,s,x-U-X-i-q.P.V.g.t.{/U/V/n0]0l0r1S1r2S2T2V2X2[2_2a2p3Q3W3d3l4T4z5w6T6e6f6i6s6|7[8t9T9_:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>ST$oh$pQ$rhR)u$p%^jOPWXYZstuvw!Z!`!g!o#S#W#Z#d#o#u#x#{$O$P$Q$R$S$T$U$V$W$X$_$a$e%m%t&R&k&n&o&r&t&u&w&{'T'b'r(T(V(](d(x(z)O)}*i+X+]+g,p,s,x-i-q.P.V.g.t.{/n0]0l0r1S1r2S2T2V2X2[2_2a3Q3W3d3l4z6T6e6f6i6|7[8t9T9_!s>Q$Z$n'X)s-U-X/V2p4T5w6s:Z:m<U<X<Y<]<^<_<`<a<b<c<d<e<f<g<h<i<k<n<{=O=P=R=Z=[=e=f>S#glOPXZst!Z!`!o#S#d#o#{$n%m&k&n&o&r&t&u&w&{'T'b)O)s*i+]+g,p,s,x-i.g/V/n0]0l1r2S2T2V2X2[2_2a3d4T4z6T6e6f6i7[8t9T!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^Q+T%aQ/c*Oo4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!U$yi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>YQ*c$zU*l$|*Z*oQ+U%bQ0W*m#f=q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n=r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hQ=w>TQ=x>UQ=y>VR=z>W!U%Ri$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y#f(w#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^o4O<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=hnoOXst!Z#d%m&r&t&u&w,s,x2[2_S*f${*YQ-R'OQ-S'QR4i/y%[%Si#v$b$c$d$x${%O%Q%^%_%c)y*R*T*V*Y*a*g*w*x+f+i,S,V.f/P/d/m/x/y/{0`0b0i0j0o1f1i1q3c4^4_4j4o5Q5[5_6S7W7v8Q8V8[8q9b9p9y:P:`:r;Q;[;d;k<l<m<o<p<q<r<u<v<w<x<y<z=S=T=U=V=X=Y=]=^=_=`=a=b=c=d=g=h>P>X>Y>]>^Q,U&]Q1h,WQ5s1gR8h5tV*n$|*Z*oU*n$|*Z*oT5z1o5{S0P*i/nQ4w0]T8S4z:]Q+j%xQ0V*lQ1O+kQ1u,aQ6W1vQ8v6XQ:c8wR;^:d!U%Oi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Yx*R$v)e*S*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>OS0`*t0a#f<o#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<p<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!d=S(u)c*[*e.j.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[`=T3}7c7f7j9h:t:w;yS=_.l3iT=`7e9k!U%Qi$d%O%Q%^%_%c*R*T*a*w*x/P/x0`0b0i0j0o4_5Q8V9p>P>X>Y|*T$v)e*U*t+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>OS0b*u0c#f<q#v$b$c$x${)y*V*Y*g+f+i,S,V.f/d/m/y/{1f1i1q3c4^4j4o5[5_6S7W7v8Q8[8q9b9y:P:`:r;Q;[;d;k<o<q<u<w<y=S=U=X=]=_=a=c=g>]>^n<r<l<m<p<r<v<x<z=T=V=Y=^=`=b=d=h!h=U(u)c*[*e.k.l.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[d=V3}7d7e7j9h9i:t:u:w;yS=a.m3jT=b7f9lrnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q&f!UR,p&ornOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_R&f!UQ,Y&^R1d,RsnOXst!V!Z#d%m&i&r&t&u&w,s,x2[2_Q1p,_S6R1s1tU8p6P6Q6US:_8r8sS;Y:^:aQ;m;ZR;w;nQ&m!VR,i&iR6_1|R:f8yW&Q|&V&W,OR1Z+vQ&r!WR,s&sR,y&xT2],x2_R,}&yQ,|&yR2f,}Q'y!{R-y'ySsOtQ#dXT%ps#dQ#OTR'{#OQ#RUR'}#RQ){$uR/`){Q#UVR(Q#UQ#XWU(W#X(X.QQ(X#YR.Q(YQ-^'YR2r-^Q.u(yS3m.u3nR3n.vQ-e'`R2v-eY!rQ'`-e1o5{R'j!rQ/Q)eR4S/QU#_W%h*YU(_#_(`.RQ(`#`R.R(ZQ-a']R2t-at`OXst!V!Z#d%m&i&k&r&t&u&w,s,x2[2_S#hZ%eU#r`#h.[R.[(jQ(k#jQ.X(gW.a(k.X3X7RQ3X.YR7R3YQ)n$lR/W)nQ$phR)t$pQ$`cU)a$`-|<jQ-|<WR<j)qQ/q*]W4c/q4d7t9sU4d/r/s/tS7t4e4fR9s7u$e*Q$v(u)c)e*[*e*t*u+Q+R+V.l.m.o.p.q/_/g/i/k/v/|0d0e0v1e3f3g3h3}4R4[4g4h4l4|5O5R5S5W5r7]7^7_7`7e7f7h7i7j7p7w7z8U8X8Z9h9i9j9t9|:R:S:t:u:v:w:x:};R;e;j;v;y=p=}>O>Z>[Q/z*eU4k/z4m7xQ4m/|R7x4lS*o$|*ZR0Y*ox*S$v)e*t*u+V/v0d0e4R4g5R5S5W7p8U:R:x=p=}>O!d.j(u)c*[*e.l.m.q/_/k/|0v1e3h4[4h4l5r7]7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/h*S.j7ca7c3}7e7f7j9h:t:w;yQ0a*tQ3i.lU4}0a3i9kR9k7e|*U$v)e*t*u+V/g/v0d0e4R4g4|5R5S5W7p8U:R:x=p=}>O!h.k(u)c*[*e.l.m.q/_/k/|0v1e3f3h4[4h4l5r7]7^7`7w7z8X8Z9t9|:S:};R;e;j;v>Z>[U/j*U.k7de7d3}7e7f7j9h9i:t:u:w;yQ0c*uQ3j.mU5P0c3j9lR9l7fQ*z%UR0g*zQ5]0vR8Y5]Q+_%kR0u+_Q5v1jS8j5v:[R:[8kQ,[&_R1m,[Q5{1oR8m5{Q1{,fS6]1{8zR8z6_Q1U+rW5h1U5j8a:VQ5j1XQ8a5iR:V8bQ+w&QR1[+wQ2_,xR6m2_YrOXst#dQ&v!ZQ+a%mQ,r&rQ,t&tQ,u&uQ,w&wQ2Y,sS2],x2_R6l2[Q%opQ&z!_Q&}!aQ'P!bQ'R!cQ'q!uQ+`%lQ+l%zQ,Q&XQ,h&mQ-P&|W-p'k's't'wQ-w'oQ0X*nQ1P+mQ1c,PS2O,i,lQ2g-OQ2h-RQ2i-SQ2}-oW3P-r-s-v-xQ5a1QQ5m1_Q5q1eQ6V1uQ6a2QQ6k2ZU6z3O3R3UQ6}3SQ8]5bQ8e5oQ8g5rQ8l5zQ8u6WQ8{6`S9[6{7PQ9^7OQ:W8cQ:b8vQ:g8|Q:n9]Q;U:XQ;]:cQ;a:oQ;l;VR;o;^Q%zyQ'd!iQ'o!uU+m%{%|%}Q-W'VU-k'e'f'gS-o'k'uQ0Q*jS1Q+n+oQ2o-YS2{-l-mQ3S-tS4p0R0UQ5b1RQ6v2uQ6y2|Q7O3TU7{4r4s4vQ9z7}R;O9{S$wi>PR*{%VU%Ui%V>PR0f*yQ$viS(u#v+iS)c$b$cQ)e$dQ*[$xS*e${*YQ*t%OQ*u%QQ+Q%^Q+R%_Q+V%cQ.l<oQ.m<qQ.o<uQ.p<wQ.q<yQ/_)yQ/g*RQ/i*TQ/k*VQ/v*aS/|*g/mQ0d*wQ0e*xl0v+f,V.f1i1q3c6S7W8q9b:`:r;[;dQ1e,SQ3f=SQ3g=UQ3h=XS3}<l<mQ4R/PS4[/d4^Q4g/xQ4h/yQ4l/{Q4|0`Q5O0bQ5R0iQ5S0jQ5W0oQ5r1fQ7]=]Q7^=_Q7_=aQ7`=cQ7e<pQ7f<rQ7h<vQ7i<xQ7j<zQ7p4_Q7w4jQ7z4oQ8U5QQ8X5[Q8Z5_Q9h=YQ9i=TQ9j=VQ9t7vQ9|8QQ:R8VQ:S8[Q:t=^Q:u=`Q:v=bQ:w=dQ:x9pQ:}9yQ;R:PQ;e=gQ;j;QQ;v;kQ;y=hQ=p>PQ=}>XQ>O>YQ>Z>]R>[>^Q+O%]Q.n<sR7g<tnpOXst!Z#d%m&r&t&u&w,s,x2[2_Q!fPS#fZ#oQ&|!`W'h!o*i0]4zQ(P#SQ)Q#{Q)r$nS,l&k&nQ,q&oQ-O&{S-T'T/nQ-g'bQ.x)OQ/[)sQ0s+]Q0y+gQ2W,pQ2y-iQ3a.gQ4W/VQ5U0lQ6Q1rQ6c2SQ6d2TQ6h2VQ6j2XQ6o2aQ7Z3dQ7m4TQ8s6TQ9P6eQ9Q6fQ9S6iQ9f7[Q:a8tR:k9T#[cOPXZst!Z!`!o#d#o#{%m&k&n&o&r&t&u&w&{'T'b)O*i+]+g,p,s,x-i.g/n0]0l1r2S2T2V2X2[2_2a3d4z6T6e6f6i7[8t9TQ#YWQ#eYQ%quQ%svS%uw!gS(S#W(VQ(Y#ZQ(t#uQ(y#xQ)R$OQ)S$PQ)T$QQ)U$RQ)V$SQ)W$TQ)X$UQ)Y$VQ)Z$WQ)[$XQ)^$ZQ)`$_Q)b$aQ)g$eW)q$n)s/V4TQ+d%tQ+x&RS-Z'X2pQ-x'rS-}(T.PQ.S(]Q.U(dQ.s(xQ.v(zQ.z<UQ.|<XQ.}<YQ/O<]Q/b)}Q0p+XQ2k-UQ2n-XQ3O-qQ3V.VQ3k.tQ3p<^Q3q<_Q3r<`Q3s<aQ3t<bQ3u<cQ3v<dQ3w<eQ3x<fQ3y<gQ3z<hQ3{.{Q3|<kQ4P<nQ4Q<{Q4X<iQ5X0rQ5c1SQ6u=OQ6{3QQ7Q3WQ7a3lQ7b=PQ7k=RQ7l=ZQ8k5wQ9X6sQ9]6|Q9g=[Q9m=eQ9n=fQ:o9_Q;W:ZQ;`:mQ<W#SR=v>SR#[WR'Z!el!tQ!r!v!y!z'`'l'm'n-e-u1o5{5}S'V!e-]U*j$|*Z*oS-Y'W'_S0U*k*qQ0^*rQ2u-cQ4v0[R4{0_R({#xQ!fQT-d'`-e]!qQ!r'`-e1o5{Q#p]R'i<VR)f$dY!uQ'`-e1o5{Q'k!rS'u!v!yS'w!z5}S-t'l'mQ-v'nR3T-uT#kZ%eS#jZ%eS%km,oU(g#h#i#lS.Y(h(iQ.^(jQ0t+^Q3Y.ZU3Z.[.]._S7S3[3]R9`7Td#^W#W#Z%h(T(^*Y+Z.T/mr#gZm#h#i#l%e(h(i(j+^.Z.[.]._3[3]7TS*]$x*bQ/t*^Q2U,oQ2l-VQ4`/pQ6q2dQ7s4aQ9W6rT=m'X+[V#aW%h*YU#`W%h*YS(U#W(^U(Z#Z+Z/mS-['X+[T.O(T.TV'^!e%i*ZQ$lfR)x$qT)m$l)nR4V/UT*_$x*bT*h${*YQ0w+fQ1g,VQ3_.fQ5t1iQ6P1qQ7X3cQ8r6SQ9c7WQ:^8qQ:p9bQ;Z:`Q;c:rQ;n;[R;q;dnqOXst!Z#d%m&r&t&u&w,s,x2[2_Q&l!VR,h&itmOXst!U!V!Z#d%m&i&r&t&u&w,s,x2[2_R,o&oT%lm,oR1k,XR,g&gQ&U|S+}&V&WR1^,OR+s&PT&p!W&sT&q!W&sT2^,x2_",
        nodeNames: "\u26a0 ArithOp ArithOp ?. JSXStartTag LineComment BlockComment Script Hashbang ExportDeclaration export Star as VariableName String Escape from ; default FunctionDeclaration async function VariableDefinition > < TypeParamList in out const TypeDefinition extends ThisType this LiteralType ArithOp Number BooleanLiteral TemplateType InterpolationEnd Interpolation InterpolationStart NullType null VoidType void TypeofType typeof MemberExpression . PropertyName [ TemplateString Escape Interpolation super RegExp ] ArrayExpression Spread , } { ObjectExpression Property async get set PropertyDefinition Block : NewTarget new NewExpression ) ( ArgList UnaryExpression delete LogicOp BitOp YieldExpression yield AwaitExpression await ParenthesizedExpression ClassExpression class ClassBody MethodDeclaration Decorator @ MemberExpression PrivatePropertyName CallExpression TypeArgList CompareOp < declare Privacy static abstract override PrivatePropertyDefinition PropertyDeclaration readonly accessor Optional TypeAnnotation Equals StaticBlock FunctionExpression ArrowFunction ParamList ParamList ArrayPattern ObjectPattern PatternProperty Privacy readonly Arrow MemberExpression BinaryExpression ArithOp ArithOp ArithOp ArithOp BitOp CompareOp instanceof satisfies CompareOp BitOp BitOp BitOp LogicOp LogicOp ConditionalExpression LogicOp LogicOp AssignmentExpression UpdateOp PostfixExpression CallExpression InstantiationExpression TaggedTemplateExpression DynamicImport import ImportMeta JSXElement JSXSelfCloseEndTag JSXSelfClosingTag JSXIdentifier JSXBuiltin JSXIdentifier JSXNamespacedName JSXMemberExpression JSXSpreadAttribute JSXAttribute JSXAttributeValue JSXEscape JSXEndTag JSXOpenTag JSXFragmentTag JSXText JSXEscape JSXStartCloseTag JSXCloseTag PrefixCast < ArrowFunction TypeParamList SequenceExpression InstantiationExpression KeyofType keyof UniqueType unique ImportType InferredType infer TypeName ParenthesizedType FunctionSignature ParamList NewSignature IndexedType TupleType Label ArrayType ReadonlyType ObjectType MethodType PropertyType IndexSignature PropertyDefinition CallSignature TypePredicate asserts is NewSignature new UnionType LogicOp IntersectionType LogicOp ConditionalType ParameterizedType ClassDeclaration abstract implements type VariableDeclaration let var using TypeAliasDeclaration InterfaceDeclaration interface EnumDeclaration enum EnumBody NamespaceDeclaration namespace module AmbientDeclaration declare GlobalDeclaration global ClassDeclaration ClassBody AmbientFunctionDeclaration ExportGroup VariableName VariableName ImportDeclaration defer ImportGroup ForStatement for ForSpec ForInSpec ForOfSpec of WhileStatement while WithStatement with DoStatement do IfStatement if else SwitchStatement switch SwitchBody CaseLabel case DefaultLabel TryStatement try CatchClause catch FinallyClause finally ReturnStatement return ThrowStatement throw BreakStatement break ContinueStatement continue DebuggerStatement debugger LabeledStatement ExpressionStatement SingleExpression SingleClassItem",
        maxTerm: 380,
        context: BE,
        nodeProps: [
          ["isolate", -8, 5, 6, 14, 37, 39, 51, 53, 55, ""],
          ["group", -26, 9, 17, 19, 68, 207, 211, 215, 216, 218, 221, 224, 234, 237, 243, 245, 247, 249, 252, 258, 264, 266, 268, 270, 272, 274, 275, "Statement", -34, 13, 14, 32, 35, 36, 42, 51, 54, 55, 57, 62, 70, 72, 76, 80, 82, 84, 85, 110, 111, 120, 121, 136, 139, 141, 142, 143, 144, 145, 147, 148, 167, 169, 171, "Expression", -23, 31, 33, 37, 41, 43, 45, 173, 175, 177, 178, 180, 181, 182, 184, 185, 186, 188, 189, 190, 201, 203, 205, 206, "Type", -3, 88, 103, 109, "ClassItem"],
          ["openedBy", 23, "<", 38, "InterpolationStart", 56, "[", 60, "{", 73, "(", 160, "JSXStartCloseTag"],
          ["closedBy", -2, 24, 168, ">", 40, "InterpolationEnd", 50, "]", 61, "}", 74, ")", 165, "JSXEndTag"]
        ],
        propSources: [FE],
        skippedNodes: [0, 5, 6, 278],
        repeatNodeCount: 37,
        tokenData: "$Fq07[R!bOX%ZXY+gYZ-yZ[+g[]%Z]^.c^p%Zpq+gqr/mrs3cst:_tuEruvJSvwLkwx! Yxy!'iyz!(sz{!)}{|!,q|}!.O}!O!,q!O!P!/Y!P!Q!9j!Q!R#:O!R![#<_![!]#I_!]!^#Jk!^!_#Ku!_!`$![!`!a$$v!a!b$*T!b!c$,r!c!}Er!}#O$-|#O#P$/W#P#Q$4o#Q#R$5y#R#SEr#S#T$7W#T#o$8b#o#p$<r#p#q$=h#q#r$>x#r#s$@U#s$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$I|Er$I|$I}$Dk$I}$JO$Dk$JO$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr(n%d_$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z&j&hT$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c&j&zP;=`<%l&c'|'U]$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!b(SU(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!b(iP;=`<%l'}'|(oP;=`<%l&}'[(y]$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(rp)wU(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)rp*^P;=`<%l)r'[*dP;=`<%l(r#S*nX(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g#S+^P;=`<%l*g(n+dP;=`<%l%Z07[+rq$i&j(Wp(Z!b'|0/lOX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p$f%Z$f$g+g$g#BY%Z#BY#BZ+g#BZ$IS%Z$IS$I_+g$I_$JT%Z$JT$JU+g$JU$KV%Z$KV$KW+g$KW&FU%Z&FU&FV+g&FV;'S%Z;'S;=`+a<%l?HT%Z?HT?HU+g?HUO%Z07[.ST(X#S$i&j'}0/lO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c07[.n_$i&j(Wp(Z!b'}0/lOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)3p/x`$i&j!p),Q(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW1V`#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`2X!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW2d_#v(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At3l_(V':f$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k(^4r_$i&j(Z!bOY4kYZ5qZr4krs7nsw4kwx5qx!^4k!^!_8p!_#O4k#O#P5q#P#o4k#o#p8p#p;'S4k;'S;=`:X<%lO4k&z5vX$i&jOr5qrs6cs!^5q!^!_6y!_#o5q#o#p6y#p;'S5q;'S;=`7h<%lO5q&z6jT$d`$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c`6|TOr6yrs7]s;'S6y;'S;=`7b<%lO6y`7bO$d``7eP;=`<%l6y&z7kP;=`<%l5q(^7w]$d`$i&j(Z!bOY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}!r8uZ(Z!bOY8pYZ6yZr8prs9hsw8pwx6yx#O8p#O#P6y#P;'S8p;'S;=`:R<%lO8p!r9oU$d`(Z!bOY'}Zw'}x#O'}#P;'S'};'S;=`(f<%lO'}!r:UP;=`<%l8p(^:[P;=`<%l4k%9[:hh$i&j(Wp(Z!bOY%ZYZ&cZq%Zqr<Srs&}st%ZtuCruw%Zwx(rx!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr(r<__WS$i&j(Wp(Z!bOY<SYZ&cZr<Srs=^sw<Swx@nx!^<S!^!_Bm!_#O<S#O#P>`#P#o<S#o#pBm#p;'S<S;'S;=`Cl<%lO<S(Q=g]WS$i&j(Z!bOY=^YZ&cZw=^wx>`x!^=^!^!_?q!_#O=^#O#P>`#P#o=^#o#p?q#p;'S=^;'S;=`@h<%lO=^&n>gXWS$i&jOY>`YZ&cZ!^>`!^!_?S!_#o>`#o#p?S#p;'S>`;'S;=`?k<%lO>`S?XSWSOY?SZ;'S?S;'S;=`?e<%lO?SS?hP;=`<%l?S&n?nP;=`<%l>`!f?xWWS(Z!bOY?qZw?qwx?Sx#O?q#O#P?S#P;'S?q;'S;=`@b<%lO?q!f@eP;=`<%l?q(Q@kP;=`<%l=^'`@w]WS$i&j(WpOY@nYZ&cZr@nrs>`s!^@n!^!_Ap!_#O@n#O#P>`#P#o@n#o#pAp#p;'S@n;'S;=`Bg<%lO@ntAwWWS(WpOYApZrAprs?Ss#OAp#O#P?S#P;'SAp;'S;=`Ba<%lOAptBdP;=`<%lAp'`BjP;=`<%l@n#WBvYWS(Wp(Z!bOYBmZrBmrs?qswBmwxApx#OBm#O#P?S#P;'SBm;'S;=`Cf<%lOBm#WCiP;=`<%lBm(rCoP;=`<%l<S%9[C}i$i&j(o%1l(Wp(Z!bOY%ZYZ&cZr%Zrs&}st%ZtuCruw%Zwx(rx!Q%Z!Q![Cr![!^%Z!^!_*g!_!c%Z!c!}Cr!}#O%Z#O#P&c#P#R%Z#R#SCr#S#T%Z#T#oCr#o#p*g#p$g%Z$g;'SCr;'S;=`El<%lOCr%9[EoP;=`<%lCr07[FRk$i&j(Wp(Z!b$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr+dHRk$i&j(Wp(Z!b$]#tOY%ZYZ&cZr%Zrs&}st%ZtuGvuw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Gv![!^%Z!^!_*g!_!c%Z!c!}Gv!}#O%Z#O#P&c#P#R%Z#R#SGv#S#T%Z#T#oGv#o#p*g#p$g%Z$g;'SGv;'S;=`Iv<%lOGv+dIyP;=`<%lGv07[JPP;=`<%lEr(KWJ_`$i&j(Wp(Z!b#p(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWKl_$i&j$Q(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,#xLva(z+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sv%ZvwM{wx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KWNW`$i&j#z(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'At! c_(Y';W$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b'l!!i_$i&j(WpOY!!bYZ!#hZr!!brs!#hsw!!bwx!$xx!^!!b!^!_!%z!_#O!!b#O#P!#h#P#o!!b#o#p!%z#p;'S!!b;'S;=`!'c<%lO!!b&z!#mX$i&jOw!#hwx6cx!^!#h!^!_!$Y!_#o!#h#o#p!$Y#p;'S!#h;'S;=`!$r<%lO!#h`!$]TOw!$Ywx7]x;'S!$Y;'S;=`!$l<%lO!$Y`!$oP;=`<%l!$Y&z!$uP;=`<%l!#h'l!%R]$d`$i&j(WpOY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r!Q!&PZ(WpOY!%zYZ!$YZr!%zrs!$Ysw!%zwx!&rx#O!%z#O#P!$Y#P;'S!%z;'S;=`!']<%lO!%z!Q!&yU$d`(WpOY)rZr)rs#O)r#P;'S)r;'S;=`*Z<%lO)r!Q!'`P;=`<%l!%z'l!'fP;=`<%l!!b/5|!'t_!l/.^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#&U!)O_!k!Lf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z-!n!*[b$i&j(Wp(Z!b(U%&f#q(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rxz%Zz{!+d{!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW!+o`$i&j(Wp(Z!b#n(ChOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;x!,|`$i&j(Wp(Z!br+4YOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z,$U!.Z_!]+Jf$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!/ec$i&j(Wp(Z!b!Q.2^OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!0p!P!Q%Z!Q![!3Y![!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!0ya$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!2O!P!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z#%|!2Z_![!L^$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!3eg$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!3Y![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S!3Y#S#X%Z#X#Y!4|#Y#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!5Vg$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx{%Z{|!6n|}%Z}!O!6n!O!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!6wc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad!8_c$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![!8S![!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S!8S#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[!9uf$i&j(Wp(Z!b#o(ChOY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcxz!;Zz{#-}{!P!;Z!P!Q#/d!Q!^!;Z!^!_#(i!_!`#7S!`!a#8i!a!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z?O!;fb$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z>^!<w`$i&j(Z!b!X7`OY!<nYZ&cZw!<nwx!=yx!P!<n!P!Q!Eq!Q!^!<n!^!_!Gr!_!}!<n!}#O!KS#O#P!Dy#P#o!<n#o#p!Gr#p;'S!<n;'S;=`!L]<%lO!<n<z!>Q^$i&j!X7`OY!=yYZ&cZ!P!=y!P!Q!>|!Q!^!=y!^!_!@c!_!}!=y!}#O!CW#O#P!Dy#P#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!?Td$i&j!X7`O!^&c!_#W&c#W#X!>|#X#Z&c#Z#[!>|#[#]&c#]#^!>|#^#a&c#a#b!>|#b#g&c#g#h!>|#h#i&c#i#j!>|#j#k!>|#k#m&c#m#n!>|#n#o&c#p;'S&c;'S;=`&w<%lO&c7`!@hX!X7`OY!@cZ!P!@c!P!Q!AT!Q!}!@c!}#O!Ar#O#P!Bq#P;'S!@c;'S;=`!CQ<%lO!@c7`!AYW!X7`#W#X!AT#Z#[!AT#]#^!AT#a#b!AT#g#h!AT#i#j!AT#j#k!AT#m#n!AT7`!AuVOY!ArZ#O!Ar#O#P!B[#P#Q!@c#Q;'S!Ar;'S;=`!Bk<%lO!Ar7`!B_SOY!ArZ;'S!Ar;'S;=`!Bk<%lO!Ar7`!BnP;=`<%l!Ar7`!BtSOY!@cZ;'S!@c;'S;=`!CQ<%lO!@c7`!CTP;=`<%l!@c<z!C][$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#O!CW#O#P!DR#P#Q!=y#Q#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DWX$i&jOY!CWYZ&cZ!^!CW!^!_!Ar!_#o!CW#o#p!Ar#p;'S!CW;'S;=`!Ds<%lO!CW<z!DvP;=`<%l!CW<z!EOX$i&jOY!=yYZ&cZ!^!=y!^!_!@c!_#o!=y#o#p!@c#p;'S!=y;'S;=`!Ek<%lO!=y<z!EnP;=`<%l!=y>^!Ezl$i&j(Z!b!X7`OY&}YZ&cZw&}wx&cx!^&}!^!_'}!_#O&}#O#P&c#P#W&}#W#X!Eq#X#Z&}#Z#[!Eq#[#]&}#]#^!Eq#^#a&}#a#b!Eq#b#g&}#g#h!Eq#h#i&}#i#j!Eq#j#k!Eq#k#m&}#m#n!Eq#n#o&}#o#p'}#p;'S&};'S;=`(l<%lO&}8r!GyZ(Z!b!X7`OY!GrZw!Grwx!@cx!P!Gr!P!Q!Hl!Q!}!Gr!}#O!JU#O#P!Bq#P;'S!Gr;'S;=`!J|<%lO!Gr8r!Hse(Z!b!X7`OY'}Zw'}x#O'}#P#W'}#W#X!Hl#X#Z'}#Z#[!Hl#[#]'}#]#^!Hl#^#a'}#a#b!Hl#b#g'}#g#h!Hl#h#i'}#i#j!Hl#j#k!Hl#k#m'}#m#n!Hl#n;'S'};'S;=`(f<%lO'}8r!JZX(Z!bOY!JUZw!JUwx!Arx#O!JU#O#P!B[#P#Q!Gr#Q;'S!JU;'S;=`!Jv<%lO!JU8r!JyP;=`<%l!JU8r!KPP;=`<%l!Gr>^!KZ^$i&j(Z!bOY!KSYZ&cZw!KSwx!CWx!^!KS!^!_!JU!_#O!KS#O#P!DR#P#Q!<n#Q#o!KS#o#p!JU#p;'S!KS;'S;=`!LV<%lO!KS>^!LYP;=`<%l!KS>^!L`P;=`<%l!<n=l!Ll`$i&j(Wp!X7`OY!LcYZ&cZr!Lcrs!=ys!P!Lc!P!Q!Mn!Q!^!Lc!^!_# o!_!}!Lc!}#O#%P#O#P!Dy#P#o!Lc#o#p# o#p;'S!Lc;'S;=`#&Y<%lO!Lc=l!Mwl$i&j(Wp!X7`OY(rYZ&cZr(rrs&cs!^(r!^!_)r!_#O(r#O#P&c#P#W(r#W#X!Mn#X#Z(r#Z#[!Mn#[#](r#]#^!Mn#^#a(r#a#b!Mn#b#g(r#g#h!Mn#h#i(r#i#j!Mn#j#k!Mn#k#m(r#m#n!Mn#n#o(r#o#p)r#p;'S(r;'S;=`*a<%lO(r8Q# vZ(Wp!X7`OY# oZr# ors!@cs!P# o!P!Q#!i!Q!}# o!}#O#$R#O#P!Bq#P;'S# o;'S;=`#$y<%lO# o8Q#!pe(Wp!X7`OY)rZr)rs#O)r#P#W)r#W#X#!i#X#Z)r#Z#[#!i#[#])r#]#^#!i#^#a)r#a#b#!i#b#g)r#g#h#!i#h#i)r#i#j#!i#j#k#!i#k#m)r#m#n#!i#n;'S)r;'S;=`*Z<%lO)r8Q#$WX(WpOY#$RZr#$Rrs!Ars#O#$R#O#P!B[#P#Q# o#Q;'S#$R;'S;=`#$s<%lO#$R8Q#$vP;=`<%l#$R8Q#$|P;=`<%l# o=l#%W^$i&j(WpOY#%PYZ&cZr#%Prs!CWs!^#%P!^!_#$R!_#O#%P#O#P!DR#P#Q!Lc#Q#o#%P#o#p#$R#p;'S#%P;'S;=`#&S<%lO#%P=l#&VP;=`<%l#%P=l#&]P;=`<%l!Lc?O#&kn$i&j(Wp(Z!b!X7`OY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#W%Z#W#X#&`#X#Z%Z#Z#[#&`#[#]%Z#]#^#&`#^#a%Z#a#b#&`#b#g%Z#g#h#&`#h#i%Z#i#j#&`#j#k#&`#k#m%Z#m#n#&`#n#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z9d#(r](Wp(Z!b!X7`OY#(iZr#(irs!Grsw#(iwx# ox!P#(i!P!Q#)k!Q!}#(i!}#O#+`#O#P!Bq#P;'S#(i;'S;=`#,`<%lO#(i9d#)th(Wp(Z!b!X7`OY*gZr*grs'}sw*gwx)rx#O*g#P#W*g#W#X#)k#X#Z*g#Z#[#)k#[#]*g#]#^#)k#^#a*g#a#b#)k#b#g*g#g#h#)k#h#i*g#i#j#)k#j#k#)k#k#m*g#m#n#)k#n;'S*g;'S;=`+Z<%lO*g9d#+gZ(Wp(Z!bOY#+`Zr#+`rs!JUsw#+`wx#$Rx#O#+`#O#P!B[#P#Q#(i#Q;'S#+`;'S;=`#,Y<%lO#+`9d#,]P;=`<%l#+`9d#,cP;=`<%l#(i?O#,o`$i&j(Wp(Z!bOY#,fYZ&cZr#,frs!KSsw#,fwx#%Px!^#,f!^!_#+`!_#O#,f#O#P!DR#P#Q!;Z#Q#o#,f#o#p#+`#p;'S#,f;'S;=`#-q<%lO#,f?O#-tP;=`<%l#,f?O#-zP;=`<%l!;Z07[#.[b$i&j(Wp(Z!b(O0/l!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z07[#/o_$i&j(Wp(Z!bT0/lOY#/dYZ&cZr#/drs#0nsw#/dwx#4Ox!^#/d!^!_#5}!_#O#/d#O#P#1p#P#o#/d#o#p#5}#p;'S#/d;'S;=`#6|<%lO#/d06j#0w]$i&j(Z!bT0/lOY#0nYZ&cZw#0nwx#1px!^#0n!^!_#3R!_#O#0n#O#P#1p#P#o#0n#o#p#3R#p;'S#0n;'S;=`#3x<%lO#0n05W#1wX$i&jT0/lOY#1pYZ&cZ!^#1p!^!_#2d!_#o#1p#o#p#2d#p;'S#1p;'S;=`#2{<%lO#1p0/l#2iST0/lOY#2dZ;'S#2d;'S;=`#2u<%lO#2d0/l#2xP;=`<%l#2d05W#3OP;=`<%l#1p01O#3YW(Z!bT0/lOY#3RZw#3Rwx#2dx#O#3R#O#P#2d#P;'S#3R;'S;=`#3r<%lO#3R01O#3uP;=`<%l#3R06j#3{P;=`<%l#0n05x#4X]$i&j(WpT0/lOY#4OYZ&cZr#4Ors#1ps!^#4O!^!_#5Q!_#O#4O#O#P#1p#P#o#4O#o#p#5Q#p;'S#4O;'S;=`#5w<%lO#4O00^#5XW(WpT0/lOY#5QZr#5Qrs#2ds#O#5Q#O#P#2d#P;'S#5Q;'S;=`#5q<%lO#5Q00^#5tP;=`<%l#5Q05x#5zP;=`<%l#4O01p#6WY(Wp(Z!bT0/lOY#5}Zr#5}rs#3Rsw#5}wx#5Qx#O#5}#O#P#2d#P;'S#5};'S;=`#6v<%lO#5}01p#6yP;=`<%l#5}07[#7PP;=`<%l#/d)3h#7ab$i&j$Q(Ch(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;ZAt#8vb$Z#t$i&j(Wp(Z!b!X7`OY!;ZYZ&cZr!;Zrs!<nsw!;Zwx!Lcx!P!;Z!P!Q#&`!Q!^!;Z!^!_#(i!_!}!;Z!}#O#,f#O#P!Dy#P#o!;Z#o#p#(i#p;'S!;Z;'S;=`#-w<%lO!;Z'Ad#:Zp$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#U%Z#U#V#?i#V#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#d#Bq#d#l%Z#l#m#Es#m#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#<jk$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!O%Z!O!P!3Y!P!Q%Z!Q![#<_![!^%Z!^!_*g!_!g%Z!g!h!4|!h#O%Z#O#P&c#P#R%Z#R#S#<_#S#X%Z#X#Y!4|#Y#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#>j_$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#?rd$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#A]f$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!R#AQ!R!S#AQ!S!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#AQ#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Bzc$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Dbe$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q!Y#DV!Y!^%Z!^!_*g!_#O%Z#O#P&c#P#R%Z#R#S#DV#S#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#E|g$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z'Ad#Gpi$i&j(Wp(Z!bs'9tOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!Q%Z!Q![#Ge![!^%Z!^!_*g!_!c%Z!c!i#Ge!i#O%Z#O#P&c#P#R%Z#R#S#Ge#S#T%Z#T#Z#Ge#Z#b%Z#b#c#>_#c#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x#Il_!g$b$i&j$O)Lv(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z)[#Jv_al$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f#LS^h#)`#R-<U(Wp(Z!b$n7`OY*gZr*grs'}sw*gwx)rx!P*g!P!Q#MO!Q!^*g!^!_#Mt!_!`$ f!`#O*g#P;'S*g;'S;=`+Z<%lO*g(n#MXX$k&j(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El#M}Z#r(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx!_*g!_!`#Np!`#O*g#P;'S*g;'S;=`+Z<%lO*g(El#NyX$Q(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g(El$ oX#s(Ch(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g*)x$!ga#`*!Y$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`0z!`!a$#l!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(K[$#w_#k(Cl$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z*)x$%Vag!*r#s(Ch$f#|$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`$&[!`!a$'f!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$&g_#s(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$'qa#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`!a$(v!a#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$)R`#r(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(Kd$*`a(r(Ct$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!a%Z!a!b$+e!b#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$+p`$i&j#{(Ch(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z%#`$,}_!|$Ip$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z04f$.X_!S0,v$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(n$/]Z$i&jO!^$0O!^!_$0f!_#i$0O#i#j$0k#j#l$0O#l#m$2^#m#o$0O#o#p$0f#p;'S$0O;'S;=`$4i<%lO$0O(n$0VT_#S$i&jO!^&c!_#o&c#p;'S&c;'S;=`&w<%lO&c#S$0kO_#S(n$0p[$i&jO!Q&c!Q![$1f![!^&c!_!c&c!c!i$1f!i#T&c#T#Z$1f#Z#o&c#o#p$3|#p;'S&c;'S;=`&w<%lO&c(n$1kZ$i&jO!Q&c!Q![$2^![!^&c!_!c&c!c!i$2^!i#T&c#T#Z$2^#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$2cZ$i&jO!Q&c!Q![$3U![!^&c!_!c&c!c!i$3U!i#T&c#T#Z$3U#Z#o&c#p;'S&c;'S;=`&w<%lO&c(n$3ZZ$i&jO!Q&c!Q![$0O![!^&c!_!c&c!c!i$0O!i#T&c#T#Z$0O#Z#o&c#p;'S&c;'S;=`&w<%lO&c#S$4PR!Q![$4Y!c!i$4Y#T#Z$4Y#S$4]S!Q![$4Y!c!i$4Y#T#Z$4Y#q#r$0f(n$4lP;=`<%l$0O#1[$4z_!Y#)l$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z(KW$6U`#x(Ch$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z+;p$7c_$i&j(Wp(Z!b(a+4QOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$8qk$i&j(Wp(Z!b(T,2j$_#t(e$I[OY%ZYZ&cZr%Zrs&}st%Ztu$8buw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$8b![!^%Z!^!_*g!_!c%Z!c!}$8b!}#O%Z#O#P&c#P#R%Z#R#S$8b#S#T%Z#T#o$8b#o#p*g#p$g%Z$g;'S$8b;'S;=`$<l<%lO$8b+d$:qk$i&j(Wp(Z!b$_#tOY%ZYZ&cZr%Zrs&}st%Ztu$:fuw%Zwx(rx}%Z}!O$:f!O!Q%Z!Q![$:f![!^%Z!^!_*g!_!c%Z!c!}$:f!}#O%Z#O#P&c#P#R%Z#R#S$:f#S#T%Z#T#o$:f#o#p*g#p$g%Z$g;'S$:f;'S;=`$<f<%lO$:f+d$<iP;=`<%l$:f07[$<oP;=`<%l$8b#Jf$<{X!_#Hb(Wp(Z!bOY*gZr*grs'}sw*gwx)rx#O*g#P;'S*g;'S;=`+Z<%lO*g,#x$=sa(y+JY$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_!`Ka!`#O%Z#O#P&c#P#o%Z#o#p*g#p#q$+e#q;'S%Z;'S;=`+a<%lO%Z)>v$?V_!^(CdvBr$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z?O$@a_!q7`$i&j(Wp(Z!bOY%ZYZ&cZr%Zrs&}sw%Zwx(rx!^%Z!^!_*g!_#O%Z#O#P&c#P#o%Z#o#p*g#p;'S%Z;'S;=`+a<%lO%Z07[$Aq|$i&j(Wp(Z!b'|0/l$]#t(T,2j(e$I[OX%ZXY+gYZ&cZ[+g[p%Zpq+gqr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$f%Z$f$g+g$g#BYEr#BY#BZ$A`#BZ$ISEr$IS$I_$A`$I_$JTEr$JT$JU$A`$JU$KVEr$KV$KW$A`$KW&FUEr&FU&FV$A`&FV;'SEr;'S;=`I|<%l?HTEr?HT?HU$A`?HUOEr07[$D|k$i&j(Wp(Z!b'}0/l$]#t(T,2j(e$I[OY%ZYZ&cZr%Zrs&}st%ZtuEruw%Zwx(rx}%Z}!OGv!O!Q%Z!Q![Er![!^%Z!^!_*g!_!c%Z!c!}Er!}#O%Z#O#P&c#P#R%Z#R#SEr#S#T%Z#T#oEr#o#p*g#p$g%Z$g;'SEr;'S;=`I|<%lOEr",
        tokenizers: [KE, gE, WE, NE, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, fE, new LE("$S~RRtu[#O#Pg#S#T#|~_P#o#pb~gOx~~jVO#i!P#i#j!U#j#l!P#l#m!q#m;'S!P;'S;=`#v<%lO!P~!UO!U~~!XS!Q![!e!c!i!e#T#Z!e#o#p#Z~!hR!Q![!q!c!i!q#T#Z!q~!tR!Q![!}!c!i!}#T#Z!}~#QR!Q![!P!c!i!P#T#Z!P~#^R!Q![#g!c!i#g#T#Z#g~#jS!Q![#g!c!i#g#T#Z#g#q#r!P~#yP;=`<%l!P~$RO(c~~", 141, 340), new LE("j~RQYZXz{^~^O(Q~~aP!P!Qd~iO(R~~", 25, 323)],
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
          get: EE => wE[EE] || -1
        }, {
          term: 343,
          get: EE => GE[EE] || -1
        }, {
          term: 95,
          get: EE => vE[EE] || -1
        }],
        tokenPrec: 15201
      });
    var VE = XE(54020),
      YE = XE(53995),
      kE = XE(54004),
      rE = XE(53986);
    const ZE = [(0, rE.s)("function ${name}(${params}) {\n\t${}\n}", {
        label: "function",
        detail: "definition",
        type: "keyword"
      }), (0, rE.s)("for (let ${index} = 0; ${index} < ${bound}; ${index}++) {\n\t${}\n}", {
        label: "for",
        detail: "loop",
        type: "keyword"
      }), (0, rE.s)("for (let ${name} of ${collection}) {\n\t${}\n}", {
        label: "for",
        detail: "of loop",
        type: "keyword"
      }), (0, rE.s)("do {\n\t${}\n} while (${})", {
        label: "do",
        detail: "loop",
        type: "keyword"
      }), (0, rE.s)("while (${}) {\n\t${}\n}", {
        label: "while",
        detail: "loop",
        type: "keyword"
      }), (0, rE.s)("try {\n\t${}\n} catch (${error}) {\n\t${}\n}", {
        label: "try",
        detail: "/ catch block",
        type: "keyword"
      }), (0, rE.s)("if (${}) {\n\t${}\n}", {
        label: "if",
        detail: "block",
        type: "keyword"
      }), (0, rE.s)("if (${}) {\n\t${}\n} else {\n\t${}\n}", {
        label: "if",
        detail: "/ else block",
        type: "keyword"
      }), (0, rE.s)("class ${name} {\n\tconstructor(${params}) {\n\t\t${}\n\t}\n}", {
        label: "class",
        detail: "definition",
        type: "keyword"
      }), (0, rE.s)('import {${names}} from "${module}"\n${}', {
        label: "import",
        detail: "named",
        type: "keyword"
      }), (0, rE.s)('import ${name} from "${module}"\n${}', {
        label: "import",
        detail: "default",
        type: "keyword"
      })],
      dE = ZE.concat([(0, rE.s)("interface ${name} {\n\t${}\n}", {
        label: "interface",
        detail: "definition",
        type: "keyword"
      }), (0, rE.s)("type ${name} = ${type}", {
        label: "type",
        detail: "definition",
        type: "keyword"
      }), (0, rE.s)("enum ${name} {\n\t${}\n}", {
        label: "enum",
        detail: "definition",
        type: "keyword"
      })]),
      aE = new uE.u,
      tE = new Set(["Script", "Block", "FunctionExpression", "FunctionDeclaration", "ArrowFunction", "MethodDeclaration", "ForStatement"]);

    function Em(EE) {
      return (mE, XE) => {
        let uE = mE.node.getChild("VariableDefinition");
        return uE && XE(uE, EE), !0
      }
    }
    const mm = ["FunctionDeclaration"],
      Xm = {
        FunctionDeclaration: Em("function"),
        ClassDeclaration: Em("class"),
        ClassExpression: () => !0,
        EnumDeclaration: Em("constant"),
        TypeAliasDeclaration: Em("type"),
        NamespaceDeclaration: Em("namespace"),
        VariableDefinition(EE, mE) {
          EE.matchContext(mm) || mE(EE, "variable")
        },
        TypeDefinition(EE, mE) {
          mE(EE, "type")
        },
        __proto__: null
      };

    function um(EE, mE) {
      let XE = aE.get(mE);
      if (XE) return XE;
      let OE = [],
        pE = !0;

      function lE(mE, XE) {
        let uE = EE.sliceString(mE.from, mE.to);
        OE.push({
          label: uE,
          type: XE
        })
      }
      return mE.cursor(uE.i.IncludeAnonymous).iterate((mE => {
        if (pE) pE = !1;
        else if (mE.name) {
          let EE = Xm[mE.name];
          if (EE && EE(mE, lE) || tE.has(mE.name)) return !1
        } else if (mE.to - mE.from > 8192) {
          for (let XE of um(EE, mE.node)) OE.push(XE);
          return !1
        }
      })), aE.set(mE, OE), OE
    }
    const Om = /^[\w$\xa1-\uffff][\w$\d\xa1-\uffff]*$/,
      pm = ["TemplateString", "String", "RegExp", "LineComment", "BlockComment", "VariableDefinition", "TypeDefinition", "Label", "PropertyDefinition", "PropertyName", "PrivatePropertyDefinition", "PrivatePropertyName", "JSXText", "JSXAttributeValue", "JSXOpenTag", "JSXCloseTag", "JSXSelfClosingTag", ".", "?."];

    function lm(EE) {
      let mE = (0, VE.db)(EE.state).resolveInner(EE.pos, -1);
      if (pm.indexOf(mE.name) > -1) return null;
      let XE = "VariableName" == mE.name || mE.to - mE.from < 20 && Om.test(EE.state.sliceDoc(mE.from, mE.to));
      if (!XE && !EE.explicit) return null;
      let uE = [];
      for (let OE = mE; OE; OE = OE.parent) tE.has(OE.name) && (uE = uE.concat(um(EE.state.doc, OE)));
      return {
        options: uE,
        from: XE ? mE.from : EE.pos,
        validFor: Om
      }
    }
    const Um = VE.i.define({
        name: "javascript",
        parser: nE.configure({
          props: [VE.M.add({
            IfStatement: (0, VE.o)({
              except: /^\s*({|else\b)/
            }),
            TryStatement: (0, VE.o)({
              except: /^\s*({|catch\b|finally\b)/
            }),
            LabeledStatement: VE.w,
            SwitchBody: EE => {
              let mE = EE.textAfter,
                XE = /^\s*\}/.test(mE),
                uE = /^\s*(case|default)\b/.test(mE);
              return EE.baseIndent + (XE ? 0 : uE ? 1 : 2) * EE.unit
            },
            Block: (0, VE.v)({
              closing: "}"
            }),
            ArrowFunction: EE => EE.baseIndent + EE.unit,
            "TemplateString BlockComment": () => null,
            "Statement Property": (0, VE.o)({
              except: /^\s*{/
            }),
            JSXElement(EE) {
              let mE = /^\s*<\//.test(EE.textAfter);
              return EE.lineIndent(EE.node.from) + (mE ? 0 : EE.unit)
            },
            JSXEscape(EE) {
              let mE = /\s*\}/.test(EE.textAfter);
              return EE.lineIndent(EE.node.from) + (mE ? 0 : EE.unit)
            },
            "JSXOpenTag JSXSelfClosingTag": EE => EE.column(EE.node.from) + EE.unit
          }), VE.C.add({
            "Block ClassBody SwitchBody EnumBody ObjectExpression ArrayExpression ObjectType": VE.A,
            BlockComment: EE => ({
              from: EE.from + 2,
              to: EE.to - 2
            }),
            JSXElement(EE) {
              let mE = EE.firstChild;
              if (!mE || "JSXSelfClosingTag" == mE.name) return null;
              let XE = EE.lastChild;
              return {
                from: mE.to,
                to: XE.type.isError ? EE.to : XE.from
              }
            },
            "JSXSelfClosingTag JSXOpenTag"(EE) {
              var mE;
              let XE = null === (mE = EE.firstChild) || void 0 === mE ? void 0 : mE.nextSibling,
                uE = EE.lastChild;
              return !XE || XE.type.isError ? null : {
                from: XE.to,
                to: uE.type.isError ? EE.to : uE.from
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
      Dm = {
        test: EE => /^JSX/.test(EE.name),
        facet: (0, VE.s)({
          commentTokens: {
            block: {
              open: "{/*",
              close: "*/}"
            }
          }
        })
      },
      qm = Um.configure({
        dialect: "ts"
      }, "typescript"),
      Cm = Um.configure({
        dialect: "jsx",
        props: [VE.Z.add((EE => EE.isTop ? [Dm] : void 0))]
      }),
      Im = Um.configure({
        dialect: "jsx ts",
        props: [VE.Z.add((EE => EE.isTop ? [Dm] : void 0))]
      }, "typescript");
    let cm = EE => ({
      label: EE,
      type: "keyword"
    });
    const Lm = "break case const continue default delete export extends false finally in instanceof let new return static super switch this throw true typeof var yield".split(" ").map(cm),
      Mm = Lm.concat(["declare", "implements", "private", "protected", "public"].map(cm));

    function em() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        mE = EE.jsx ? EE.typescript ? Im : Cm : EE.typescript ? qm : Um,
        XE = EE.typescript ? dE.concat(Mm) : ZE.concat(Lm);
      return new VE.j(mE, [Um.data.of({
        autocomplete: (0, rE.r)(pm, (0, rE.m)(XE))
      }), Um.data.of({
        autocomplete: lm
      }), EE.jsx ? om : []])
    }

    function Am(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : EE.length;
      for (let uE = null === mE || void 0 === mE ? void 0 : mE.firstChild; uE; uE = uE.nextSibling)
        if ("JSXIdentifier" == uE.name || "JSXBuiltin" == uE.name || "JSXNamespacedName" == uE.name || "JSXMemberExpression" == uE.name) return EE.sliceString(uE.from, Math.min(uE.to, XE));
      return ""
    }
    const Pm = "object" == typeof navigator && /Android\b/.test(navigator.userAgent),
      om = kE.f.inputHandler.of(((EE, mE, XE, uE, OE) => {
        if ((Pm ? EE.composing : EE.compositionStarted) || EE.state.readOnly || mE != XE || ">" != uE && "/" != uE || !Um.isActiveAt(EE.state, mE, -1)) return !1;
        let pE = OE(),
          {
            state: lE
          } = pE,
          UE = lE.changeByRange((EE => {
            var mE;
            let XE, {
                head: OE
              } = EE,
              pE = (0, VE.db)(lE).resolveInner(OE - 1, -1);
            if ("JSXStartTag" == pE.name && (pE = pE.parent), lE.doc.sliceString(OE - 1, OE) != uE || "JSXAttributeValue" == pE.name && pE.to > OE);
            else {
              if (">" == uE && "JSXFragmentTag" == pE.name) return {
                range: EE,
                changes: {
                  from: OE,
                  insert: "</>"
                }
              };
              if ("/" == uE && "JSXStartCloseTag" == pE.name) {
                let EE = pE.parent,
                  uE = EE.parent;
                if (uE && EE.from == OE - 2 && ((XE = Am(lE.doc, uE.firstChild, OE)) || "JSXFragmentTag" == (null === (mE = uE.firstChild) || void 0 === mE ? void 0 : mE.name))) {
                  let EE = `${XE}>`;
                  return {
                    range: YE.m.cursor(OE + EE.length, -1),
                    changes: {
                      from: OE,
                      insert: EE
                    }
                  }
                }
              } else if (">" == uE) {
                let mE = function(EE) {
                  for (;;) {
                    if ("JSXOpenTag" == EE.name || "JSXSelfClosingTag" == EE.name || "JSXFragmentTag" == EE.name) return EE;
                    if ("JSXEscape" == EE.name || !EE.parent) return null;
                    EE = EE.parent
                  }
                }(pE);
                if (mE && "JSXOpenTag" == mE.name && !/^\/?>|^<\//.test(lE.doc.sliceString(OE, OE + 2)) && (XE = Am(lE.doc, mE, OE))) return {
                  range: EE,
                  changes: {
                    from: OE,
                    insert: `</${XE}>`
                  }
                }
              }
            }
            return {
              range: EE
            }
          }));
        return !UE.changes.empty && (EE.dispatch([pE, lE.update(UE, {
          userEvent: "input.complete",
          scrollIntoView: !0
        })]), !0)
      }))
  },
  54020: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => ZE,
      B: () => qm,
      C: () => rE,
      D: () => PE,
      G: () => sE,
      J: () => BE,
      M: () => KE,
      N: () => YE,
      O: () => RE,
      R: () => iE,
      V: () => Gm,
      Z: () => IE,
      _: () => hm,
      bb: () => AE,
      d: () => Tm,
      db: () => eE,
      f: () => fE,
      i: () => ME,
      j: () => QE,
      k: () => xm,
      o: () => nE,
      q: () => Qm,
      s: () => CE,
      v: () => wE,
      w: () => vE,
      x: () => om
    });
    var uE, OE = XE(54025),
      pE = XE(53995),
      lE = XE(54004),
      UE = XE(54028),
      DE = XE(54011);
    const qE = new OE.m;

    function CE(EE) {
      return pE.s.define({
        combine: EE ? mE => mE.concat(EE) : void 0
      })
    }
    const IE = new OE.m;
    class cE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : "";
        this.data = EE, this.name = uE, pE.o.prototype.hasOwnProperty("tree") || Object.defineProperty(pE.o.prototype, "tree", {
          get() {
            return eE(this)
          }
        }), this.parser = mE, this.extension = [zE.of(this), pE.o.languageData.of(((EE, mE, XE) => {
          let uE = LE(EE, mE, XE),
            OE = uE.type.prop(qE);
          if (!OE) return [];
          let pE = EE.facet(OE),
            lE = uE.type.prop(IE);
          if (lE) {
            let OE = uE.resolve(mE - uE.from, XE);
            for (let mE of lE)
              if (mE.test(OE, EE)) {
                let XE = EE.facet(mE.facet);
                return "replace" == mE.type ? XE : XE.concat(pE)
              }
          }
          return pE
        }))].concat(XE)
      }
      isActiveAt(EE, mE) {
        return LE(EE, mE, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : -1).type.prop(qE) == this.data
      }
      findRegions(EE) {
        let mE = EE.facet(zE);
        if ((null === mE || void 0 === mE ? void 0 : mE.data) == this.data) return [{
          from: 0,
          to: EE.doc.length
        }];
        if (!mE || !mE.allowsNesting) return [];
        let XE = [],
          uE = (EE, mE) => {
            if (EE.prop(qE) == this.data) return void XE.push({
              from: mE,
              to: mE + EE.length
            });
            let pE = EE.prop(OE.m.mounted);
            if (pE) {
              if (pE.tree.prop(qE) == this.data) {
                if (pE.overlay)
                  for (let EE of pE.overlay) XE.push({
                    from: EE.from + mE,
                    to: EE.to + mE
                  });
                else XE.push({
                  from: mE,
                  to: mE + EE.length
                });
                return
              }
              if (pE.overlay) {
                let EE = XE.length;
                if (uE(pE.tree, pE.overlay[0].from + mE), XE.length > EE) return
              }
            }
            for (let XE = 0; XE < EE.children.length; XE++) {
              let pE = EE.children[XE];
              pE instanceof OE.D && uE(pE, EE.positions[XE] + mE)
            }
          };
        return uE(eE(EE), 0), XE
      }
      get allowsNesting() {
        return !0
      }
    }

    function LE(EE, mE, XE) {
      let uE = EE.facet(zE),
        pE = eE(EE).topNode;
      if (!uE || uE.allowsNesting)
        for (let lE = pE; lE; lE = lE.enter(mE, XE, OE.i.ExcludeBuffers | OE.i.EnterBracketed)) lE.type.isTop && (pE = lE);
      return pE
    }
    cE.setState = pE.H.define();
    class ME extends cE {
      constructor(EE, mE, XE) {
        super(EE, mE, [], XE), this.parser = mE
      }
      static define(EE) {
        let mE = CE(EE.languageData);
        return new ME(mE, EE.parser.configure({
          props: [qE.add((EE => EE.isTop ? mE : void 0))]
        }), EE.name)
      }
      configure(EE, mE) {
        return new ME(this.data, this.parser.configure(EE), mE || this.name)
      }
      get allowsNesting() {
        return this.parser.hasWrappers()
      }
    }

    function eE(EE) {
      let mE = EE.field(cE.state, !1);
      return mE ? mE.tree : OE.D.empty
    }

    function AE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE.doc.length;
      var XE;
      return (null === (XE = EE.field(cE.state, !1)) || void 0 === XE ? void 0 : XE.context.isDone(mE)) || !1
    }

    function PE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE.viewport.to,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 100,
        uE = function(EE, mE) {
          let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 50;
          var uE;
          let OE = null === (uE = EE.field(cE.state, !1)) || void 0 === uE ? void 0 : uE.context;
          if (!OE) return null;
          let pE = OE.viewport;
          OE.updateViewport({
            from: 0,
            to: mE
          });
          let lE = OE.isDone(mE) || OE.work(XE, mE) ? OE.tree : null;
          return OE.updateViewport(pE), lE
        }(EE.state, mE, XE);
      return uE != eE(EE.state) && EE.dispatch({}), !!uE
    }
    class oE {
      constructor(EE) {
        this.doc = EE, this.cursorPos = 0, this.string = "", this.cursor = EE.iter()
      }
      get length() {
        return this.doc.length
      }
      syncTo(EE) {
        return this.string = this.cursor.next(EE - this.cursorPos).value, this.cursorPos = EE + this.string.length, this.cursorPos - this.string.length
      }
      chunk(EE) {
        return this.syncTo(EE), this.string
      }
      get lineChunks() {
        return !0
      }
      read(EE, mE) {
        let XE = this.cursorPos - this.string.length;
        return EE < XE || mE >= this.cursorPos ? this.doc.sliceString(EE, mE) : this.string.slice(EE - XE, mE - XE)
      }
    }
    let JE = null;
    class TE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : [],
          uE = arguments.length > 3 ? arguments[3] : void 0,
          OE = arguments.length > 4 ? arguments[4] : void 0,
          pE = arguments.length > 5 ? arguments[5] : void 0,
          lE = arguments.length > 6 ? arguments[6] : void 0,
          UE = arguments.length > 7 ? arguments[7] : void 0;
        this.parser = EE, this.state = mE, this.fragments = XE, this.tree = uE, this.treeLen = OE, this.viewport = pE, this.skipped = lE, this.scheduleOn = UE, this.parse = null, this.tempSkipped = []
      }
      static create(EE, mE, XE) {
        return new TE(EE, mE, [], OE.D.empty, 0, XE, [], null)
      }
      startParse() {
        return this.parser.startParse(new oE(this.state.doc), this.fragments)
      }
      work(EE, mE) {
        return null != mE && mE >= this.state.doc.length && (mE = void 0), this.tree != OE.D.empty && this.isDone(null !== mE && void 0 !== mE ? mE : this.state.doc.length) ? (this.takeTree(), !0) : this.withContext((() => {
          var XE;
          if ("number" == typeof EE) {
            let mE = Date.now() + EE;
            EE = () => Date.now() > mE
          }
          for (this.parse || (this.parse = this.startParse()), null != mE && (null == this.parse.stoppedAt || this.parse.stoppedAt > mE) && mE < this.state.doc.length && this.parse.stopAt(mE);;) {
            let uE = this.parse.advance();
            if (uE) {
              if (this.fragments = this.withoutTempSkipped(OE.A.addTree(uE, this.fragments, null != this.parse.stoppedAt)), this.treeLen = null !== (XE = this.parse.stoppedAt) && void 0 !== XE ? XE : this.state.doc.length, this.tree = uE, this.parse = null, !(this.treeLen < (null !== mE && void 0 !== mE ? mE : this.state.doc.length))) return !0;
              this.parse = this.startParse()
            }
            if (EE()) return !1
          }
        }))
      }
      takeTree() {
        let EE, mE;
        this.parse && (EE = this.parse.parsedPos) >= this.treeLen && ((null == this.parse.stoppedAt || this.parse.stoppedAt > EE) && this.parse.stopAt(EE), this.withContext((() => {
          for (; !(mE = this.parse.advance()););
        })), this.treeLen = EE, this.tree = mE, this.fragments = this.withoutTempSkipped(OE.A.addTree(this.tree, this.fragments, !0)), this.parse = null)
      }
      withContext(EE) {
        let mE = JE;
        JE = this;
        try {
          return EE()
        } finally {
          JE = mE
        }
      }
      withoutTempSkipped(EE) {
        for (let mE; mE = this.tempSkipped.pop();) EE = yE(EE, mE.from, mE.to);
        return EE
      }
      changes(EE, mE) {
        let {
          fragments: XE,
          tree: uE,
          treeLen: pE,
          viewport: lE,
          skipped: UE
        } = this;
        if (this.takeTree(), !EE.empty) {
          let mE = [];
          if (EE.iterChangedRanges(((EE, XE, uE, OE) => mE.push({
              fromA: EE,
              toA: XE,
              fromB: uE,
              toB: OE
            }))), XE = OE.A.applyChanges(XE, mE), uE = OE.D.empty, pE = 0, lE = {
              from: EE.mapPos(lE.from, -1),
              to: EE.mapPos(lE.to, 1)
            }, this.skipped.length) {
            UE = [];
            for (let mE of this.skipped) {
              let XE = EE.mapPos(mE.from, 1),
                uE = EE.mapPos(mE.to, -1);
              XE < uE && UE.push({
                from: XE,
                to: uE
              })
            }
          }
        }
        return new TE(this.parser, mE, XE, uE, pE, lE, UE, this.scheduleOn)
      }
      updateViewport(EE) {
        if (this.viewport.from == EE.from && this.viewport.to == EE.to) return !1;
        this.viewport = EE;
        let mE = this.skipped.length;
        for (let XE = 0; XE < this.skipped.length; XE++) {
          let {
            from: mE,
            to: uE
          } = this.skipped[XE];
          mE < EE.to && uE > EE.from && (this.fragments = yE(this.fragments, mE, uE), this.skipped.splice(XE--, 1))
        }
        return !(this.skipped.length >= mE) && (this.reset(), !0)
      }
      reset() {
        this.parse && (this.takeTree(), this.parse = null)
      }
      skipUntilInView(EE, mE) {
        this.skipped.push({
          from: EE,
          to: mE
        })
      }
      static getSkippingParser(EE) {
        return new class extends OE.w {
          createParse(mE, XE, uE) {
            let pE = uE[0].from,
              lE = uE[uE.length - 1].to;
            return {
              parsedPos: pE,
              advance() {
                let mE = JE;
                if (mE) {
                  for (let EE of uE) mE.tempSkipped.push(EE);
                  EE && (mE.scheduleOn = mE.scheduleOn ? Promise.all([mE.scheduleOn, EE]) : EE)
                }
                return this.parsedPos = lE, new OE.D(OE.r.none, [], [], lE - pE)
              },
              stoppedAt: null,
              stopAt() {}
            }
          }
        }
      }
      isDone(EE) {
        EE = Math.min(EE, this.state.doc.length);
        let mE = this.fragments;
        return this.treeLen >= EE && mE.length && 0 == mE[0].from && mE[0].to >= EE
      }
      static get() {
        return JE
      }
    }

    function yE(EE, mE, XE) {
      return OE.A.applyChanges(EE, [{
        fromA: mE,
        toA: XE,
        fromB: mE,
        toB: XE
      }])
    }
    class bE {
      constructor(EE) {
        this.context = EE, this.tree = EE.tree
      }
      apply(EE) {
        if (!EE.docChanged && this.tree == this.context.tree) return this;
        let mE = this.context.changes(EE.changes, EE.state),
          XE = this.context.treeLen == EE.startState.doc.length ? void 0 : Math.max(EE.changes.mapPos(this.context.treeLen), mE.viewport.to);
        return mE.work(20, XE) || mE.takeTree(), new bE(mE)
      }
      static init(EE) {
        let mE = Math.min(3e3, EE.doc.length),
          XE = TE.create(EE.facet(zE).parser, EE, {
            from: 0,
            to: mE
          });
        return XE.work(20, mE) || XE.takeTree(), new bE(XE)
      }
    }
    cE.state = pE.I.define({
      create: bE.init,
      update(EE, mE) {
        for (let XE of mE.effects)
          if (XE.is(cE.setState)) return XE.value;
        return mE.startState.facet(zE) != mE.state.facet(zE) ? bE.init(mE.state) : EE.apply(mE)
      }
    });
    let HE = EE => {
      let mE = setTimeout((() => EE()), 500);
      return () => clearTimeout(mE)
    };
    "undefined" != typeof requestIdleCallback && (HE = EE => {
      let mE = -1,
        XE = setTimeout((() => {
          mE = requestIdleCallback(EE, {
            timeout: 400
          })
        }), 100);
      return () => mE < 0 ? clearTimeout(XE) : cancelIdleCallback(mE)
    });
    const hE = "undefined" != typeof navigator && (null === (uE = navigator.scheduling) || void 0 === uE ? void 0 : uE.isInputPending) ? () => navigator.scheduling.isInputPending() : null,
      jE = lE.m.fromClass(class {
        constructor(EE) {
          this.view = EE, this.working = null, this.workScheduled = 0, this.chunkEnd = -1, this.chunkBudget = -1, this.work = this.work.bind(this), this.scheduleWork()
        }
        update(EE) {
          let mE = this.view.state.field(cE.state).context;
          (mE.updateViewport(EE.view.viewport) || this.view.viewport.to > mE.treeLen) && this.scheduleWork(), (EE.docChanged || EE.selectionSet) && (this.view.hasFocus && (this.chunkBudget += 50), this.scheduleWork()), this.checkAsyncSchedule(mE)
        }
        scheduleWork() {
          if (this.working) return;
          let {
            state: EE
          } = this.view, mE = EE.field(cE.state);
          mE.tree == mE.context.tree && mE.context.isDone(EE.doc.length) || (this.working = HE(this.work))
        }
        work(EE) {
          this.working = null;
          let mE = Date.now();
          if (this.chunkEnd < mE && (this.chunkEnd < 0 || this.view.hasFocus) && (this.chunkEnd = mE + 3e4, this.chunkBudget = 3e3), this.chunkBudget <= 0) return;
          let {
            state: XE,
            viewport: {
              to: uE
            }
          } = this.view, OE = XE.field(cE.state);
          if (OE.tree == OE.context.tree && OE.context.isDone(uE + 1e5)) return;
          let pE = Date.now() + Math.min(this.chunkBudget, 100, EE && !hE ? Math.max(25, EE.timeRemaining() - 5) : 1e9),
            lE = OE.context.treeLen < uE && XE.doc.length > uE + 1e3,
            UE = OE.context.work((() => hE && hE() || Date.now() > pE), uE + (lE ? 0 : 1e5));
          this.chunkBudget -= Date.now() - mE, (UE || this.chunkBudget <= 0) && (OE.context.takeTree(), this.view.dispatch({
            effects: cE.setState.of(new bE(OE.context))
          })), this.chunkBudget > 0 && (!UE || lE) && this.scheduleWork(), this.checkAsyncSchedule(OE.context)
        }
        checkAsyncSchedule(EE) {
          EE.scheduleOn && (this.workScheduled++, EE.scheduleOn.then((() => this.scheduleWork())).catch((EE => (0, lE.V)(this.view.state, EE))).then((() => this.workScheduled--)), EE.scheduleOn = null)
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
      zE = pE.s.define({
        combine: EE => EE.length ? EE[0] : null,
        enables: EE => [cE.state, jE, lE.f.contentAttributes.compute([EE], (mE => {
          let XE = mE.facet(EE);
          return XE && XE.name ? {
            "data-language": XE.name
          } : {}
        }))]
      });
    class QE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [];
        this.language = EE, this.support = mE, this.extension = [EE, mE]
      }
    }
    const SE = pE.s.define(),
      iE = pE.s.define({
        combine: EE => {
          if (!EE.length) return "  ";
          let mE = EE[0];
          if (!mE || /\S/.test(mE) || Array.from(mE).some((EE => EE != mE[0]))) throw new Error("Invalid indent unit: " + JSON.stringify(EE[0]));
          return mE
        }
      });

    function sE(EE) {
      let mE = EE.facet(iE);
      return 9 == mE.charCodeAt(0) ? EE.tabSize * mE.length : mE.length
    }

    function RE(EE, mE) {
      let XE = "",
        uE = EE.tabSize,
        OE = EE.facet(iE)[0];
      if ("\t" == OE) {
        for (; mE >= uE;) XE += "\t", mE -= uE;
        OE = " "
      }
      for (let pE = 0; pE < mE; pE++) XE += OE;
      return XE
    }

    function BE(EE, mE) {
      EE instanceof pE.o && (EE = new fE(EE));
      for (let uE of EE.state.facet(SE)) {
        let XE = uE(EE, mE);
        if (void 0 !== XE) return XE
      }
      let XE = eE(EE.state);
      return XE.length >= mE ? function(EE, mE, XE) {
        let uE = mE.resolveStack(XE),
          OE = mE.resolveInner(XE, -1).resolve(XE, 0).enterUnfinishedNodesBefore(XE);
        if (OE != uE.node) {
          let EE = [];
          for (let mE = OE; mE && !(mE.from < uE.node.from || mE.to > uE.node.to || mE.from == uE.node.from && mE.type == uE.node.type); mE = mE.parent) EE.push(mE);
          for (let mE = EE.length - 1; mE >= 0; mE--) uE = {
            node: EE[mE],
            next: uE
          }
        }
        return gE(uE, EE, XE)
      }(EE, XE, mE) : null
    }
    class fE {
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        this.state = EE, this.options = mE, this.unit = sE(EE)
      }
      lineAt(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          XE = this.state.doc.lineAt(EE),
          {
            simulateBreak: uE,
            simulateDoubleBreak: OE
          } = this.options;
        return null != uE && uE >= XE.from && uE <= XE.to ? OE && uE == EE ? {
          text: "",
          from: EE
        } : (mE < 0 ? uE < EE : uE <= EE) ? {
          text: XE.text.slice(uE - XE.from),
          from: uE
        } : {
          text: XE.text.slice(0, uE - XE.from),
          from: XE.from
        } : XE
      }
      textAfterPos(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        if (this.options.simulateDoubleBreak && EE == this.options.simulateBreak) return "";
        let {
          text: XE,
          from: uE
        } = this.lineAt(EE, mE);
        return XE.slice(EE - uE, Math.min(XE.length, EE + 100 - uE))
      }
      column(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: XE,
            from: uE
          } = this.lineAt(EE, mE),
          OE = this.countColumn(XE, EE - uE),
          pE = this.options.overrideIndentation ? this.options.overrideIndentation(uE) : -1;
        return pE > -1 && (OE += pE - this.countColumn(XE, XE.search(/\S|$/))), OE
      }
      countColumn(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE.length;
        return (0, pE.U)(EE, this.state.tabSize, mE)
      }
      lineIndent(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1,
          {
            text: XE,
            from: uE
          } = this.lineAt(EE, mE),
          OE = this.options.overrideIndentation;
        if (OE) {
          let EE = OE(uE);
          if (EE > -1) return EE
        }
        return this.countColumn(XE, XE.search(/\S|$/))
      }
      get simulatedBreak() {
        return this.options.simulateBreak || null
      }
    }
    const KE = new OE.m;

    function gE(EE, mE, XE) {
      for (let uE = EE; uE; uE = uE.next) {
        let EE = WE(uE.node);
        if (EE) return EE(NE.create(mE, XE, uE))
      }
      return 0
    }

    function WE(EE) {
      let mE = EE.type.prop(KE);
      if (mE) return mE;
      let XE, uE = EE.firstChild;
      if (uE && (XE = uE.type.prop(OE.m.closedBy))) {
        let mE = EE.lastChild,
          uE = mE && XE.indexOf(mE.name) > -1;
        return EE => GE(EE, !0, 1, void 0, uE && ! function(EE) {
          return EE.pos == EE.options.simulateBreak && EE.options.simulateDoubleBreak
        }(EE) ? mE.from : void 0)
      }
      return null == EE.parent ? xE : null
    }

    function xE() {
      return 0
    }
    class NE extends fE {
      constructor(EE, mE, XE) {
        super(EE.state, EE.options), this.base = EE, this.pos = mE, this.context = XE
      }
      get node() {
        return this.context.node
      }
      static create(EE, mE, XE) {
        return new NE(EE, mE, XE)
      }
      get textAfter() {
        return this.textAfterPos(this.pos)
      }
      get baseIndent() {
        return this.baseIndentFor(this.node)
      }
      baseIndentFor(EE) {
        let mE = this.state.doc.lineAt(EE.from);
        for (;;) {
          let XE = EE.resolve(mE.from);
          for (; XE.parent && XE.parent.from == XE.from;) XE = XE.parent;
          if (FE(XE, EE)) break;
          mE = this.state.doc.lineAt(XE.from)
        }
        return this.lineIndent(mE.from)
      }
      continue () {
        return gE(this.context.next, this.base, this.pos)
      }
    }

    function FE(EE, mE) {
      for (let XE = mE; XE; XE = XE.parent)
        if (EE == XE) return !0;
      return !1
    }

    function wE(EE) {
      let {
        closing: mE,
        align: XE = !0,
        units: uE = 1
      } = EE;
      return EE => GE(EE, XE, uE, mE)
    }

    function GE(EE, mE, XE, uE, OE) {
      let pE = EE.textAfter,
        lE = pE.match(/^\s*/)[0].length,
        UE = uE && pE.slice(lE, lE + uE.length) == uE || OE == EE.pos + lE,
        DE = mE ? function(EE) {
          let mE = EE.node,
            XE = mE.childAfter(mE.from),
            uE = mE.lastChild;
          if (!XE) return null;
          let OE = EE.options.simulateBreak,
            pE = EE.state.doc.lineAt(XE.from),
            lE = null == OE || OE <= pE.from ? pE.to : Math.min(pE.to, OE);
          for (let UE = XE.to;;) {
            let EE = mE.childAfter(UE);
            if (!EE || EE == uE) return null;
            if (!EE.type.isSkipped) {
              if (EE.from >= lE) return null;
              let mE = /^ */.exec(pE.text.slice(XE.to - pE.from))[0].length;
              return {
                from: XE.from,
                to: XE.to + mE
              }
            }
            UE = EE.to
          }
        }(EE) : null;
      return DE ? UE ? EE.column(DE.from) : EE.column(DE.to) : EE.baseIndent + (UE ? 0 : EE.unit * XE)
    }
    const vE = EE => EE.baseIndent;

    function nE() {
      let {
        except: EE,
        units: mE = 1
      } = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return XE => {
        let uE = EE && EE.test(XE.textAfter);
        return XE.baseIndent + (uE ? 0 : mE * XE.unit)
      }
    }
    const VE = 200;

    function YE() {
      return pE.o.transactionFilter.of((EE => {
        if (!EE.docChanged || !EE.isUserEvent("input.type") && !EE.isUserEvent("input.complete")) return EE;
        let mE = EE.startState.languageDataAt("indentOnInput", EE.startState.selection.main.head);
        if (!mE.length) return EE;
        let XE = EE.newDoc,
          {
            head: uE
          } = EE.newSelection.main,
          OE = XE.lineAt(uE);
        if (uE > OE.from + VE) return EE;
        let pE = XE.sliceString(OE.from, uE);
        if (!mE.some((EE => EE.test(pE)))) return EE;
        let {
          state: lE
        } = EE, UE = -1, DE = [];
        for (let {
            head: qE
          }
          of lE.selection.Dc) {
          let EE = lE.doc.lineAt(qE);
          if (EE.from == UE) continue;
          UE = EE.from;
          let mE = BE(lE, EE.from);
          if (null == mE) continue;
          let XE = /^\s*/.exec(EE.text)[0],
            uE = RE(lE, mE);
          XE != uE && DE.push({
            from: EE.from,
            to: EE.from + XE.length,
            insert: uE
          })
        }
        return DE.length ? [EE, {
          changes: DE,
          sequential: !0
        }] : EE
      }))
    }
    const kE = pE.s.define(),
      rE = new OE.m;

    function ZE(EE) {
      let mE = EE.firstChild,
        XE = EE.lastChild;
      return mE && mE.to < XE.from ? {
        from: mE.to,
        to: XE.type.isError ? EE.to : XE.from
      } : null
    }

    function dE(EE) {
      let mE = EE.lastChild;
      return mE && mE.to == EE.to && mE.type.isError
    }

    function aE(EE, mE, XE) {
      for (let uE of EE.facet(kE)) {
        let OE = uE(EE, mE, XE);
        if (OE) return OE
      }
      return function(EE, mE, XE) {
        let uE = eE(EE);
        if (uE.length < XE) return null;
        let OE = null;
        for (let pE = uE.resolveStack(XE, 1); pE; pE = pE.next) {
          let lE = pE.node;
          if (lE.to <= XE || lE.from > XE) continue;
          if (OE && lE.from < mE) break;
          let UE = lE.type.prop(rE);
          if (UE && (lE.to < uE.length - 50 || uE.length == EE.doc.length || !dE(lE))) {
            let uE = UE(lE, EE);
            uE && uE.from <= XE && uE.from >= mE && uE.to > XE && (OE = uE)
          }
        }
        return OE
      }(EE, mE, XE)
    }

    function tE(EE, mE) {
      let XE = mE.mapPos(EE.from, 1),
        uE = mE.mapPos(EE.to, -1);
      return XE >= uE ? void 0 : {
        from: XE,
        to: uE
      }
    }
    const Em = pE.H.define({
        map: tE
      }),
      mm = pE.H.define({
        map: tE
      });

    function Xm(EE) {
      let mE = [];
      for (let {
          head: XE
        }
        of EE.state.selection.Dc) mE.some((EE => EE.from <= XE && EE.to >= XE)) || mE.push(EE.lineBlockAt(XE));
      return mE
    }
    const um = pE.I.define({
      create: () => lE.b.none,
      update(EE, mE) {
        mE.isUserEvent("delete") && mE.changes.iterChangedRanges(((mE, XE) => EE = Om(EE, mE, XE))), EE = EE.map(mE.changes);
        for (let XE of mE.effects)
          if (XE.is(Em) && !lm(EE, XE.value.from, XE.value.to)) {
            let {
              preparePlaceholder: uE
            } = mE.state.facet(Im), OE = uE ? lE.b.replace({
              widget: new em(uE(mE.state, XE.value))
            }) : Mm;
            EE = EE.update({
              add: [OE.range(XE.value.from, XE.value.to)]
            })
          } else XE.is(mm) && (EE = EE.update({
            filter: (EE, mE) => XE.value.from != EE || XE.value.to != mE,
            filterFrom: XE.value.from,
            filterTo: XE.value.to
          }));
        return mE.selection && (EE = Om(EE, mE.selection.main.head)), EE
      },
      provide: EE => lE.f.DX.from(EE),
      toJSON(EE, mE) {
        let XE = [];
        return EE.between(0, mE.doc.length, ((EE, mE) => {
          XE.push(EE, mE)
        })), XE
      },
      fromJSON(EE) {
        if (!Array.isArray(EE) || EE.length % 2) throw new RangeError("Invalid JSON for fold state");
        let mE = [];
        for (let XE = 0; XE < EE.length;) {
          let uE = EE[XE++],
            OE = EE[XE++];
          if ("number" != typeof uE || "number" != typeof OE) throw new RangeError("Invalid JSON for fold state");
          mE.push(Mm.range(uE, OE))
        }
        return lE.b.set(mE, !0)
      }
    });

    function Om(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE,
        uE = !1;
      return EE.between(mE, XE, ((EE, OE) => {
        EE < XE && OE > mE && (uE = !0)
      })), uE ? EE.update({
        filterFrom: mE,
        filterTo: XE,
        filter: (EE, uE) => EE >= XE || uE <= mE
      }) : EE
    }

    function pm(EE, mE, XE) {
      var uE;
      let OE = null;
      return null === (uE = EE.field(um, !1)) || void 0 === uE || uE.between(mE, XE, ((EE, mE) => {
        (!OE || OE.from > EE) && (OE = {
          from: EE,
          to: mE
        })
      })), OE
    }

    function lm(EE, mE, XE) {
      let uE = !1;
      return EE.between(mE, mE, ((EE, OE) => {
        EE == mE && OE == XE && (uE = !0)
      })), uE
    }

    function Um(EE, mE) {
      return EE.field(um, !1) ? mE : mE.concat(pE.H.appendConfig.of(cm()))
    }

    function Dm(EE, mE) {
      let XE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2],
        uE = EE.state.doc.lineAt(mE.from).number,
        OE = EE.state.doc.lineAt(mE.to).number;
      return lE.f.announce.of(`${EE.state.phrase(XE?"Folded lines":"Unfolded lines")} ${uE} ${EE.state.phrase("to")} ${OE}.`)
    }
    const qm = [{
        key: "Ctrl-Shift-[",
        mac: "Cmd-Alt-[",
        run: EE => {
          for (let mE of Xm(EE)) {
            let XE = aE(EE.state, mE.from, mE.to);
            if (XE) return EE.dispatch({
              effects: Um(EE.state, [Em.of(XE), Dm(EE, XE)])
            }), !0
          }
          return !1
        }
      }, {
        key: "Ctrl-Shift-]",
        mac: "Cmd-Alt-]",
        run: EE => {
          if (!EE.state.field(um, !1)) return !1;
          let mE = [];
          for (let XE of Xm(EE)) {
            let uE = pm(EE.state, XE.from, XE.to);
            uE && mE.push(mm.of(uE), Dm(EE, uE, !1))
          }
          return mE.length && EE.dispatch({
            effects: mE
          }), mE.length > 0
        }
      }, {
        key: "Ctrl-Alt-[",
        run: EE => {
          let {
            state: mE
          } = EE, XE = [];
          for (let uE = 0; uE < mE.doc.length;) {
            let OE = EE.lineBlockAt(uE),
              pE = aE(mE, OE.from, OE.to);
            pE && XE.push(Em.of(pE)), uE = (pE ? EE.lineBlockAt(pE.to) : OE).to + 1
          }
          return XE.length && EE.dispatch({
            effects: Um(EE.state, XE)
          }), !!XE.length
        }
      }, {
        key: "Ctrl-Alt-]",
        run: EE => {
          let mE = EE.state.field(um, !1);
          if (!mE || !mE.size) return !1;
          let XE = [];
          return mE.between(0, EE.state.doc.length, ((EE, mE) => {
            XE.push(mm.of({
              from: EE,
              to: mE
            }))
          })), EE.dispatch({
            effects: XE
          }), !0
        }
      }],
      Cm = {
        placeholderDOM: null,
        preparePlaceholder: null,
        placeholderText: "\u2026"
      },
      Im = pE.s.define({
        combine: EE => (0, pE.T)(EE, Cm)
      });

    function cm(EE) {
      let mE = [um, Jm];
      return EE && mE.push(Im.of(EE)), mE
    }

    function Lm(EE, mE) {
      let {
        state: XE
      } = EE, uE = XE.facet(Im), OE = mE => {
        let XE = EE.lineBlockAt(EE.posAtDOM(mE.target)),
          uE = pm(EE.state, XE.from, XE.to);
        uE && EE.dispatch({
          effects: mm.of(uE)
        }), mE.preventDefault()
      };
      if (uE.placeholderDOM) return uE.placeholderDOM(EE, OE, mE);
      let pE = document.createElement("span");
      return pE.textContent = uE.placeholderText, pE.setAttribute("aria-label", XE.phrase("folded code")), pE.title = XE.phrase("unfold"), pE.className = "cm-foldPlaceholder", pE.onclick = OE, pE
    }
    const Mm = lE.b.replace({
      widget: new class extends lE.o {
        toDOM(EE) {
          return Lm(EE, null)
        }
      }
    });
    class em extends lE.o {
      constructor(EE) {
        super(), this.value = EE
      }
      eq(EE) {
        return this.value == EE.value
      }
      toDOM(EE) {
        return Lm(EE, this.value)
      }
    }
    const Am = {
      openText: "\u2304",
      closedText: "\u203a",
      markerDOM: null,
      domEventHandlers: {},
      foldingChanged: () => !1
    };
    class Pm extends lE.j {
      constructor(EE, mE) {
        super(), this.config = EE, this.open = mE
      }
      eq(EE) {
        return this.config == EE.config && this.open == EE.open
      }
      toDOM(EE) {
        if (this.config.markerDOM) return this.config.markerDOM(this.open);
        let mE = document.createElement("span");
        return mE.textContent = this.open ? this.config.openText : this.config.closedText, mE.title = EE.state.phrase(this.open ? "Fold line" : "Unfold line"), mE
      }
    }

    function om() {
      let EE = {
          ...Am,
          ...arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {}
        },
        mE = new Pm(EE, !0),
        XE = new Pm(EE, !1),
        uE = lE.m.fromClass(class {
          constructor(EE) {
            this.from = EE.viewport.from, this.markers = this.buildMarkers(EE)
          }
          update(mE) {
            (mE.docChanged || mE.viewportChanged || mE.startState.facet(zE) != mE.state.facet(zE) || mE.startState.field(um, !1) != mE.state.field(um, !1) || eE(mE.startState) != eE(mE.state) || EE.foldingChanged(mE)) && (this.markers = this.buildMarkers(mE.view))
          }
          buildMarkers(EE) {
            let uE = new pE.B;
            for (let OE of EE.viewportLineBlocks) {
              let pE = pm(EE.state, OE.from, OE.to) ? XE : aE(EE.state, OE.from, OE.to) ? mE : null;
              pE && uE.add(OE.from, OE.from, pE)
            }
            return uE.finish()
          }
        }),
        {
          domEventHandlers: OE
        } = EE;
      return [uE, (0, lE.C)({
        class: "cm-foldGutter",
        markers(EE) {
          var mE;
          return (null === (mE = EE.plugin(uE)) || void 0 === mE ? void 0 : mE.markers) || pE.E.empty
        },
        initialSpacer: () => new Pm(EE, !1),
        domEventHandlers: {
          ...OE,
          click: (EE, mE, XE) => {
            if (OE.click && OE.click(EE, mE, XE)) return !0;
            let uE = pm(EE.state, mE.from, mE.to);
            if (uE) return EE.dispatch({
              effects: mm.of(uE)
            }), !0;
            let pE = aE(EE.state, mE.from, mE.to);
            return !!pE && (EE.dispatch({
              effects: Em.of(pE)
            }), !0)
          }
        }
      }), cm()]
    }
    const Jm = lE.f.baseTheme({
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
    class Tm {
      constructor(EE, mE) {
        let XE;

        function uE(EE) {
          let mE = DE.e.newName();
          return (XE || (XE = Object.create(null)))["." + mE] = EE, mE
        }
        this.specs = EE;
        const OE = "string" == typeof mE.all ? mE.all : mE.all ? uE(mE.all) : void 0,
          pE = mE.scope;
        this.scope = pE instanceof cE ? EE => EE.prop(qE) == pE.data : pE ? EE => EE == pE : void 0, this.style = (0, UE.f)(EE.map((EE => ({
          tag: EE.tag,
          class: EE.class || uE(Object.assign({}, EE, {
            tag: null
          }))
        }))), {
          all: OE
        }).style, this.module = XE ? new DE.e(XE) : null, this.themeType = mE.themeType
      }
      static define(EE, mE) {
        return new Tm(EE, mE || {})
      }
    }
    const ym = pE.s.define(),
      bm = pE.s.define({
        combine: EE => EE.length ? [EE[0]] : null
      });

    function Hm(EE) {
      let mE = EE.facet(ym);
      return mE.length ? mE : EE.facet(bm)
    }

    function hm(EE, mE) {
      let XE, uE = [zm];
      return EE instanceof Tm && (EE.module && uE.push(lE.f.styleModule.of(EE.module)), XE = EE.themeType), (null === mE || void 0 === mE ? void 0 : mE.fallback) ? uE.push(bm.of(EE)) : XE ? uE.push(ym.computeN([lE.f.darkTheme], (mE => mE.facet(lE.f.darkTheme) == ("dark" == XE) ? [EE] : []))) : uE.push(ym.of(EE)), uE
    }
    class jm {
      constructor(EE) {
        this.markCache = Object.create(null), this.tree = eE(EE.state), this.DX = this.buildDeco(EE, Hm(EE.state)), this.decoratedTo = EE.viewport.to
      }
      update(EE) {
        let mE = eE(EE.state),
          XE = Hm(EE.state),
          uE = XE != Hm(EE.startState),
          {
            viewport: OE
          } = EE.view,
          pE = EE.changes.mapPos(this.decoratedTo, 1);
        mE.length < OE.to && !uE && mE.type == this.tree.type && pE >= OE.to ? (this.DX = this.DX.map(EE.changes), this.decoratedTo = pE) : (mE != this.tree || EE.viewportChanged || uE) && (this.tree = mE, this.DX = this.buildDeco(EE.view, XE), this.decoratedTo = OE.to)
      }
      buildDeco(EE, mE) {
        if (!mE || !this.tree.length) return lE.b.none;
        let XE = new pE.B;
        for (let {
            from: uE,
            to: OE
          }
          of EE.PXE)(0, UE.b)(this.tree, mE, ((EE, mE, uE) => {
          XE.add(EE, mE, this.markCache[uE] || (this.markCache[uE] = lE.b.mark({
            class: uE
          })))
        }), uE, OE);
        return XE.finish()
      }
    }
    const zm = pE.x.high(lE.m.fromClass(jm, {
        DX: EE => EE.DX
      })),
      Qm = Tm.define([{
        tag: UE.g.meta,
        color: "#404740"
      }, {
        tag: UE.g.link,
        textDecoration: "underline"
      }, {
        tag: UE.g.heading,
        textDecoration: "underline",
        fontWeight: "bold"
      }, {
        tag: UE.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: UE.g.strong,
        fontWeight: "bold"
      }, {
        tag: UE.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: UE.g.keyword,
        color: "#708"
      }, {
        tag: [UE.g.atom, UE.g.bool, UE.g.url, UE.g.contentSeparator, UE.g.labelName],
        color: "#219"
      }, {
        tag: [UE.g.literal, UE.g.inserted],
        color: "#164"
      }, {
        tag: [UE.g.string, UE.g.deleted],
        color: "#a11"
      }, {
        tag: [UE.g.regexp, UE.g.escape, UE.g.special(UE.g.string)],
        color: "#e40"
      }, {
        tag: UE.g.definition(UE.g.variableName),
        color: "#00f"
      }, {
        tag: UE.g.local(UE.g.variableName),
        color: "#30a"
      }, {
        tag: [UE.g.typeName, UE.g.namespace],
        color: "#085"
      }, {
        tag: UE.g.className,
        color: "#167"
      }, {
        tag: [UE.g.special(UE.g.variableName), UE.g.macroName],
        color: "#256"
      }, {
        tag: UE.g.definition(UE.g.propertyName),
        color: "#00c"
      }, {
        tag: UE.g.comment,
        color: "#940"
      }, {
        tag: UE.g.invalid,
        color: "#f00"
      }]),
      Sm = lE.f.baseTheme({
        "&.cm-focused .cm-matchingBracket": {
          backgroundColor: "#328c8252"
        },
        "&.cm-focused .cm-nonmatchingBracket": {
          backgroundColor: "#bb555544"
        }
      }),
      im = 1e4,
      sm = "()[]{}",
      Rm = pE.s.define({
        combine: EE => (0, pE.T)(EE, {
          afterCursor: !0,
          brackets: sm,
          maxScanDistance: im,
          renderMatch: Km
        })
      }),
      Bm = lE.b.mark({
        class: "cm-matchingBracket"
      }),
      fm = lE.b.mark({
        class: "cm-nonmatchingBracket"
      });

    function Km(EE) {
      let mE = [],
        XE = EE.matched ? Bm : fm;
      return mE.push(XE.range(EE.start.from, EE.start.to)), EE.end && mE.push(XE.range(EE.end.from, EE.end.to)), mE
    }

    function gm(EE) {
      let mE = [],
        XE = EE.facet(Rm);
      for (let uE of EE.selection.Dc) {
        if (!uE.empty) continue;
        let OE = Gm(EE, uE.head, -1, XE) || uE.head > 0 && Gm(EE, uE.head - 1, 1, XE) || XE.afterCursor && (Gm(EE, uE.head, 1, XE) || uE.head < EE.doc.length && Gm(EE, uE.head + 1, -1, XE));
        OE && (mE = mE.concat(XE.renderMatch(OE, EE)))
      }
      return lE.b.set(mE, !0)
    }
    const Wm = [lE.m.fromClass(class {
      constructor(EE) {
        this.paused = !1, this.DX = gm(EE.state)
      }
      update(EE) {
        (EE.docChanged || EE.selectionSet || this.paused) && (EE.view.composing ? (this.DX = this.DX.map(EE.changes), this.paused = !0) : (this.DX = gm(EE.state), this.paused = !1))
      }
    }, {
      DX: EE => EE.DX
    }), Sm];

    function xm() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Rm.of(EE), Wm]
    }
    const Nm = new OE.m;

    function Fm(EE, mE, XE) {
      let uE = EE.prop(mE < 0 ? OE.m.openedBy : OE.m.closedBy);
      if (uE) return uE;
      if (1 == EE.name.length) {
        let uE = XE.indexOf(EE.name);
        if (uE > -1 && uE % 2 == (mE < 0 ? 1 : 0)) return [XE[uE + mE]]
      }
      return null
    }

    function wm(EE) {
      let mE = EE.type.prop(Nm);
      return mE ? mE(EE.node) : EE
    }

    function Gm(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : {},
        OE = uE.maxScanDistance || im,
        pE = uE.brackets || sm,
        lE = eE(EE),
        UE = lE.resolveInner(mE, XE);
      for (let DE = UE; DE; DE = DE.parent) {
        let uE = Fm(DE.type, XE, pE);
        if (uE && DE.from < DE.to) {
          let OE = wm(DE);
          if (OE && (XE > 0 ? mE >= OE.from && mE < OE.to : mE > OE.from && mE <= OE.to)) return nm(EE, mE, XE, DE, OE, uE, pE)
        }
      }
      return function(EE, mE, XE, uE, OE, pE, lE) {
        if (XE < 0 ? !mE : mE == EE.doc.length) return null;
        let UE = XE < 0 ? EE.sliceDoc(mE - 1, mE) : EE.sliceDoc(mE, mE + 1),
          DE = lE.indexOf(UE);
        if (DE < 0 || DE % 2 == 0 != XE > 0) return null;
        let qE = {
            from: XE < 0 ? mE - 1 : mE,
            to: XE > 0 ? mE + 1 : mE
          },
          CE = EE.doc.iterRange(mE, XE > 0 ? EE.doc.length : 0),
          IE = 0;
        for (let cE = 0; !CE.next().done && cE <= pE;) {
          let EE = CE.value;
          XE < 0 && (cE += EE.length);
          let pE = mE + cE * XE;
          for (let mE = XE > 0 ? 0 : EE.length - 1, UE = XE > 0 ? EE.length : -1; mE != UE; mE += XE) {
            let UE = lE.indexOf(EE[mE]);
            if (!(UE < 0 || uE.resolveInner(pE + mE, 1).type != OE))
              if (UE % 2 == 0 == XE > 0) IE++;
              else {
                if (1 == IE) return {
                  start: qE,
                  end: {
                    from: pE + mE,
                    to: pE + mE + 1
                  },
                  matched: UE >> 1 == DE >> 1
                };
                IE--
              }
          }
          XE > 0 && (cE += EE.length)
        }
        return CE.done ? {
          start: qE,
          matched: !1
        } : null
      }(EE, mE, XE, lE, UE.type, OE, pE)
    }

    function nm(EE, mE, XE, uE, OE, pE, lE) {
      let UE = uE.parent,
        DE = {
          from: OE.from,
          to: OE.to
        },
        qE = 0,
        CE = null === UE || void 0 === UE ? void 0 : UE.cursor();
      if (CE && (XE < 0 ? CE.childBefore(uE.from) : CE.childAfter(uE.to)))
        do {
          if (XE < 0 ? CE.to <= uE.from : CE.from >= uE.to) {
            if (0 == qE && pE.indexOf(CE.type.name) > -1 && CE.from < CE.to) {
              let EE = wm(CE);
              return {
                start: DE,
                end: EE ? {
                  from: EE.from,
                  to: EE.to
                } : void 0,
                matched: !0
              }
            }
            if (Fm(CE.type, XE, lE)) qE++;
            else if (Fm(CE.type, -XE, lE)) {
              if (0 == qE) {
                let EE = wm(CE);
                return {
                  start: DE,
                  end: EE && EE.from < EE.to ? {
                    from: EE.from,
                    to: EE.to
                  } : void 0,
                  matched: !1
                }
              }
              qE--
            }
          }
        } while (XE < 0 ? CE.prevSibling() : CE.nextSibling());
      return {
        start: DE,
        matched: !1
      }
    }
    const Vm = Object.create(null),
      Ym = [OE.r.none],
      km = [],
      rm = Object.create(null),
      Zm = Object.create(null);
    for (let [tm, EX] of [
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
      ]) Zm[tm] = am(Vm, EX);

    function dm(EE, mE) {
      km.indexOf(EE) > -1 || (km.push(EE), console.warn(mE))
    }

    function am(EE, mE) {
      let XE = [];
      for (let OE of mE.split(" ")) {
        let mE = [];
        for (let XE of OE.split(".")) {
          let uE = EE[XE] || UE.g[XE];
          uE ? "function" == typeof uE ? mE.length ? mE = mE.map(uE) : dm(XE, `Modifier ${XE} used at start of tag`) : mE.length ? dm(XE, `Tag ${XE} used as modifier`) : mE = Array.isArray(uE) ? uE : [uE] : dm(XE, `Unknown highlighting tag ${XE}`)
        }
        for (let EE of mE) XE.push(EE)
      }
      if (!XE.length) return 0;
      let uE = mE.replace(/ /g, "_"),
        pE = uE + " " + XE.map((EE => EE.id)),
        lE = rm[pE];
      if (lE) return lE.id;
      let DE = rm[pE] = OE.r.define({
        id: Ym.length,
        name: uE,
        props: [(0, UE.d)({
          [uE]: XE
        })]
      });
      return Ym.push(DE), DE.id
    }
    lE.e.RTL, lE.e.LTR
  },
  54045: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => JE,
      g: () => HE
    });
    var uE = XE(54004),
      OE = XE(53995),
      pE = XE(54015);
    class lE {
      constructor(EE, mE, XE) {
        this.from = EE, this.to = mE, this.diagnostic = XE
      }
    }
    class UE {
      constructor(EE, mE, XE) {
        this.diagnostics = EE, this.panel = mE, this.selected = XE
      }
      static init(EE, mE, XE) {
        let pE = XE.facet(yE).markerFilter;
        pE && (EE = pE(EE, XE));
        let lE = EE.slice().sort(((EE, mE) => EE.from - mE.from || EE.to - mE.to)),
          qE = new OE.B,
          CE = [],
          IE = 0,
          cE = XE.doc.iter(),
          LE = 0,
          ME = XE.doc.length;
        for (let OE = 0;;) {
          let EE, mE, XE = OE == lE.length ? null : lE[OE];
          if (!XE && !CE.length) break;
          if (CE.length) EE = IE, mE = CE.reduce(((EE, mE) => Math.min(EE, mE.to)), XE && XE.from > EE ? XE.from : 1e8);
          else {
            if (EE = XE.from, EE > ME) break;
            mE = XE.to, CE.push(XE), OE++
          }
          for (; OE < lE.length;) {
            let XE = lE[OE];
            if (XE.from != EE || !(XE.to > XE.from || XE.to == EE)) {
              mE = Math.min(XE.from, mE);
              break
            }
            CE.push(XE), OE++, mE = Math.min(XE.to, mE)
          }
          mE = Math.min(mE, ME);
          let pE = !1;
          if (CE.some((XE => XE.from == EE && (XE.to == mE || mE == ME))) && (pE = EE == mE, !pE && mE - EE < 10)) {
            let XE = EE - (LE + cE.value.length);
            XE > 0 && (cE.next(XE), LE = EE);
            for (let uE = EE;;) {
              if (uE >= mE) {
                pE = !0;
                break
              }
              if (!cE.lineBreak && LE + cE.value.length > uE) break;
              uE = LE + cE.value.length, LE += cE.value.length, cE.next()
            }
          }
          let UE = fE(CE);
          if (pE) qE.add(EE, EE, uE.b.widget({
            widget: new zE(UE),
            diagnostics: CE.slice()
          }));
          else {
            let XE = CE.reduce(((EE, mE) => mE.markClass ? EE + " " + mE.markClass : EE), "");
            qE.add(EE, mE, uE.b.mark({
              class: "cm-lintRange cm-lintRange-" + UE + XE,
              diagnostics: CE.slice(),
              inclusiveEnd: CE.some((EE => EE.to > mE))
            }))
          }
          if (IE = mE, IE == ME) break;
          for (let uE = 0; uE < CE.length; uE++) CE[uE].to <= IE && CE.splice(uE--, 1)
        }
        let eE = qE.finish();
        return new UE(eE, mE, DE(eE))
      }
    }

    function DE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null,
        XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
        uE = null;
      return EE.between(XE, 1e9, ((EE, XE, OE) => {
        let {
          spec: pE
        } = OE;
        if (!(mE && pE.diagnostics.indexOf(mE) < 0))
          if (uE) {
            if (pE.diagnostics.indexOf(uE.diagnostic) < 0) return !1;
            uE = new lE(uE.from, XE, uE.diagnostic)
          } else uE = new lE(EE, XE, mE || pE.diagnostics[0])
      })), uE
    }

    function qE(EE, mE) {
      let XE = mE.pos,
        uE = mE.end || XE,
        OE = EE.state.facet(yE).hideOn(EE, XE, uE);
      if (null != OE) return OE;
      let pE = EE.startState.doc.lineAt(mE.pos);
      return !(!EE.effects.some((EE => EE.is(IE))) && !EE.changes.touchesRange(pE.from, Math.max(pE.to, uE)))
    }

    function CE(EE, mE) {
      return EE.field(ME, !1) ? mE : mE.concat(OE.H.appendConfig.of(KE))
    }
    const IE = OE.H.define(),
      cE = OE.H.define(),
      LE = OE.H.define(),
      ME = OE.I.define({
        create: () => new UE(uE.b.none, null, null),
        update(EE, mE) {
          if (mE.docChanged && EE.diagnostics.size) {
            let XE = EE.diagnostics.map(mE.changes),
              uE = null,
              OE = EE.panel;
            if (EE.selected) {
              let OE = mE.changes.mapPos(EE.selected.from, 1);
              uE = DE(XE, EE.selected.diagnostic, OE) || DE(XE, null, OE)
            }!XE.size && OE && mE.state.facet(yE).autoPanel && (OE = null), EE = new UE(XE, OE, uE)
          }
          for (let XE of mE.effects)
            if (XE.is(IE)) {
              let uE = mE.state.facet(yE).autoPanel ? XE.value.length ? SE.open : null : EE.panel;
              EE = UE.init(XE.value, uE, mE.state)
            } else XE.is(cE) ? EE = new UE(EE.diagnostics, XE.value ? SE.open : null, EE.selected) : XE.is(LE) && (EE = new UE(EE.diagnostics, EE.panel, XE.value));
          return EE
        },
        provide: EE => [uE.fb.from(EE, (EE => EE.panel)), uE.f.DX.from(EE, (EE => EE.diagnostics))]
      });
    const eE = uE.b.mark({
      class: "cm-lintRange cm-lintRange-active"
    });

    function AE(EE, mE, XE) {
      let uE, {
          diagnostics: OE
        } = EE.state.field(ME),
        pE = -1,
        lE = -1;
      OE.between(mE - (XE < 0 ? 1 : 0), mE + (XE > 0 ? 1 : 0), ((EE, OE, UE) => {
        let {
          spec: DE
        } = UE;
        if (mE >= EE && mE <= OE && (EE == OE || (mE > EE || XE > 0) && (mE < OE || XE < 0))) return uE = DE.diagnostics, pE = EE, lE = OE, !1
      }));
      let UE = EE.state.facet(yE).tooltipFilter;
      return uE && UE && (uE = UE(uE, EE.state)), uE ? {
        pos: pE,
        end: lE,
        above: EE.state.doc.lineAt(pE).to < lE,
        create: () => ({
          dom: PE(EE, uE)
        })
      } : null
    }

    function PE(EE, mE) {
      return (0, pE.b)("ul", {
        class: "cm-tooltip-lint"
      }, mE.map((mE => jE(EE, mE, !1))))
    }
    const oE = EE => {
        let mE = EE.state.field(ME, !1);
        return !(!mE || !mE.panel) && (EE.dispatch({
          effects: cE.of(!1)
        }), !0)
      },
      JE = [{
        key: "Mod-Shift-m",
        run: EE => {
          let mE = EE.state.field(ME, !1);
          mE && mE.panel || EE.dispatch({
            effects: CE(EE.state, [cE.of(!0)])
          });
          let XE = (0, uE.x)(EE, SE.open);
          return XE && XE.dom.querySelector(".cm-panel-lint ul").focus(), !0
        },
        preventDefault: !0
      }, {
        key: "F8",
        run: EE => {
          let mE = EE.state.field(ME, !1);
          if (!mE) return !1;
          let XE = EE.state.selection.main,
            uE = DE(mE.diagnostics, null, XE.to + 1);
          return !(!uE && (uE = DE(mE.diagnostics, null, 0), !uE || uE.from == XE.from && uE.to == XE.to)) && (EE.dispatch({
            selection: {
              anchor: uE.from,
              head: uE.to
            },
            scrollIntoView: !0
          }), !0)
        }
      }],
      TE = uE.m.fromClass(class {
        constructor(EE) {
          this.view = EE, this.timeout = -1, this.set = !0;
          let {
            delay: mE
          } = EE.state.facet(yE);
          this.lintTime = Date.now() + mE, this.run = this.run.bind(this), this.timeout = setTimeout(this.run, mE)
        }
        run() {
          clearTimeout(this.timeout);
          let EE = Date.now();
          if (EE < this.lintTime - 10) this.timeout = setTimeout(this.run, this.lintTime - EE);
          else {
            this.set = !1;
            let {
              state: EE
            } = this.view, {
              sources: mE
            } = EE.facet(yE);
            mE.length && function(EE, mE, XE) {
              let uE = [],
                OE = -1;
              for (let pE of EE) pE.then((XE => {
                uE.push(XE), clearTimeout(OE), uE.length == EE.length ? mE(uE) : OE = setTimeout((() => mE(uE)), 200)
              }), XE)
            }(mE.map((EE => Promise.resolve(EE(this.view)))), (mE => {
              this.view.state.doc == EE.doc && this.view.dispatch(function(EE, mE) {
                return {
                  effects: CE(EE, [IE.of(mE)])
                }
              }(this.view.state, mE.reduce(((EE, mE) => EE.concat(mE)))))
            }), (EE => {
              (0, uE.V)(this.view.state, EE)
            }))
          }
        }
        update(EE) {
          let mE = EE.state.facet(yE);
          (EE.docChanged || mE != EE.startState.facet(yE) || mE.needsRefresh && mE.needsRefresh(EE)) && (this.lintTime = Date.now() + mE.delay, this.set || (this.set = !0, this.timeout = setTimeout(this.run, mE.delay)))
        }
        force() {
          this.set && (this.lintTime = Date.now(), this.run())
        }
        destroy() {
          clearTimeout(this.timeout)
        }
      });
    const yE = OE.s.define({
      combine: EE => ({
        sources: EE.map((EE => EE.source)).filter((EE => null != EE)),
        ...(0, OE.T)(EE.map((EE => EE.config)), {
          delay: 750,
          markerFilter: null,
          tooltipFilter: null,
          needsRefresh: null,
          hideOn: () => null
        }, {
          delay: Math.max,
          markerFilter: bE,
          tooltipFilter: bE,
          needsRefresh: (EE, mE) => EE ? mE ? XE => EE(XE) || mE(XE) : EE : mE,
          hideOn: (EE, mE) => EE ? mE ? (XE, uE, OE) => EE(XE, uE, OE) || mE(XE, uE, OE) : EE : mE,
          autoPanel: (EE, mE) => EE || mE
        })
      })
    });

    function bE(EE, mE) {
      return EE ? mE ? (XE, uE) => mE(EE(XE, uE), uE) : EE : mE
    }

    function HE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
      return [yE.of({
        source: EE,
        config: mE
      }), TE, KE]
    }

    function hE(EE) {
      let mE = [];
      if (EE) EE: for (let {
          name: XE
        }
        of EE) {
        for (let EE = 0; EE < XE.length; EE++) {
          let uE = XE[EE];
          if (/[a-zA-Z]/.test(uE) && !mE.some((EE => EE.toLowerCase() == uE.toLowerCase()))) {
            mE.push(uE);
            continue EE
          }
        }
        mE.push("")
      }
      return mE
    }

    function jE(EE, mE, XE) {
      var uE;
      let OE = XE ? hE(mE.actions) : [];
      return (0, pE.b)("li", {
        class: "cm-diagnostic cm-diagnostic-" + mE.severity
      }, (0, pE.b)("span", {
        class: "cm-diagnosticText"
      }, mE.renderMessage ? mE.renderMessage(EE) : mE.message), null === (uE = mE.actions) || void 0 === uE ? void 0 : uE.map(((XE, uE) => {
        let lE = !1,
          UE = uE => {
            if (uE.preventDefault(), lE) return;
            lE = !0;
            let OE = DE(EE.state.field(ME).diagnostics, mE);
            OE && XE.apply(EE, OE.from, OE.to)
          },
          {
            name: qE
          } = XE,
          CE = OE[uE] ? qE.indexOf(OE[uE]) : -1,
          IE = CE < 0 ? qE : [qE.slice(0, CE), (0, pE.b)("u", qE.slice(CE, CE + 1)), qE.slice(CE + 1)],
          cE = XE.markClass ? " " + XE.markClass : "";
        return (0, pE.b)("button", {
          type: "button",
          class: "cm-diagnosticAction" + cE,
          onclick: UE,
          onmousedown: UE,
          "aria-label": ` Action: ${qE}${CE<0?"":` (access key "${OE[uE]})"`}.`
        }, IE)
      })), mE.source && (0, pE.b)("div", {
        class: "cm-diagnosticSource"
      }, mE.source))
    }
    class zE extends uE.o {
      constructor(EE) {
        super(), this.sev = EE
      }
      eq(EE) {
        return EE.sev == this.sev
      }
      toDOM() {
        return (0, pE.b)("span", {
          class: "cm-lintPoint cm-lintPoint-" + this.sev
        })
      }
    }
    class QE {
      constructor(EE, mE) {
        this.diagnostic = mE, this.id = "item_" + Math.floor(4294967295 * Math.random()).toString(16), this.dom = jE(EE, mE, !0), this.dom.id = this.id, this.dom.setAttribute("role", "option")
      }
    }
    class SE {
      constructor(EE) {
        this.view = EE, this.items = [];
        this.list = (0, pE.b)("ul", {
          tabIndex: 0,
          role: "listbox",
          "aria-label": this.view.state.phrase("Diagnostics"),
          onkeydown: mE => {
            if (!(mE.ctrlKey || mE.altKey || mE.metaKey)) {
              if (27 == mE.keyCode) oE(this.view), this.view.focus();
              else if (38 == mE.keyCode || 33 == mE.keyCode) this.moveSelection((this.selectedIndex - 1 + this.items.length) % this.items.length);
              else if (40 == mE.keyCode || 34 == mE.keyCode) this.moveSelection((this.selectedIndex + 1) % this.items.length);
              else if (36 == mE.keyCode) this.moveSelection(0);
              else if (35 == mE.keyCode) this.moveSelection(this.items.length - 1);
              else if (13 == mE.keyCode) this.view.focus();
              else {
                if (!(mE.keyCode >= 65 && mE.keyCode <= 90 && this.selectedIndex >= 0)) return;
                {
                  let {
                    diagnostic: XE
                  } = this.items[this.selectedIndex], uE = hE(XE.actions);
                  for (let OE = 0; OE < uE.length; OE++)
                    if (uE[OE].toUpperCase().charCodeAt(0) == mE.keyCode) {
                      let mE = DE(this.view.state.field(ME).diagnostics, XE);
                      mE && XE.actions[OE].apply(EE, mE.from, mE.to)
                    }
                }
              }
              mE.preventDefault()
            }
          },
          onclick: EE => {
            for (let mE = 0; mE < this.items.length; mE++) this.items[mE].dom.contains(EE.target) && this.moveSelection(mE)
          }
        }), this.dom = (0, pE.b)("div", {
          class: "cm-panel-lint"
        }, this.list, (0, pE.b)("button", {
          type: "button",
          name: "close",
          "aria-label": this.view.state.phrase("close"),
          onclick: () => oE(this.view)
        }, "\xd7")), this.update()
      }
      get selectedIndex() {
        let EE = this.view.state.field(ME).selected;
        if (!EE) return -1;
        for (let mE = 0; mE < this.items.length; mE++)
          if (this.items[mE].diagnostic == EE.diagnostic) return mE;
        return -1
      }
      update() {
        let {
          diagnostics: EE,
          selected: mE
        } = this.view.state.field(ME), XE = 0, uE = !1, OE = null, pE = new Set;
        for (EE.between(0, this.view.state.doc.length, ((EE, lE, UE) => {
            let {
              spec: DE
            } = UE;
            for (let qE of DE.diagnostics) {
              if (pE.has(qE)) continue;
              pE.add(qE);
              let EE, lE = -1;
              for (let mE = XE; mE < this.items.length; mE++)
                if (this.items[mE].diagnostic == qE) {
                  lE = mE;
                  break
                } lE < 0 ? (EE = new QE(this.view, qE), this.items.splice(XE, 0, EE), uE = !0) : (EE = this.items[lE], lE > XE && (this.items.splice(XE, lE - XE), uE = !0)), mE && EE.diagnostic == mE.diagnostic ? EE.dom.hasAttribute("aria-selected") || (EE.dom.setAttribute("aria-selected", "true"), OE = EE) : EE.dom.hasAttribute("aria-selected") && EE.dom.removeAttribute("aria-selected"), XE++
            }
          })); XE < this.items.length && !(1 == this.items.length && this.items[0].diagnostic.from < 0);) uE = !0, this.items.pop();
        0 == this.items.length && (this.items.push(new QE(this.view, {
          from: -1,
          to: -1,
          severity: "info",
          message: this.view.state.phrase("No diagnostics")
        })), uE = !0), OE ? (this.list.setAttribute("aria-activedescendant", OE.id), this.view.requestMeasure({
          key: this,
          read: () => ({
            sel: OE.dom.getBoundingClientRect(),
            panel: this.list.getBoundingClientRect()
          }),
          write: EE => {
            let {
              sel: mE,
              panel: XE
            } = EE, uE = XE.height / this.list.offsetHeight;
            mE.top < XE.top ? this.list.scrollTop -= (XE.top - mE.top) / uE : mE.bottom > XE.bottom && (this.list.scrollTop += (mE.bottom - XE.bottom) / uE)
          }
        })) : this.selectedIndex < 0 && this.list.removeAttribute("aria-activedescendant"), uE && this.sync()
      }
      sync() {
        let EE = this.list.firstChild;

        function mE() {
          let mE = EE;
          EE = mE.nextSibling, mE.remove()
        }
        for (let XE of this.items)
          if (XE.dom.parentNode == this.list) {
            for (; EE != XE.dom;) mE();
            EE = XE.dom.nextSibling
          } else this.list.insertBefore(XE.dom, EE);
        for (; EE;) mE()
      }
      moveSelection(EE) {
        if (this.selectedIndex < 0) return;
        let mE = DE(this.view.state.field(ME).diagnostics, this.items[EE].diagnostic);
        mE && this.view.dispatch({
          selection: {
            anchor: mE.from,
            head: mE.to
          },
          scrollIntoView: !0,
          effects: LE.of(mE)
        })
      }
      static open(EE) {
        return new SE(EE)
      }
    }

    function iE(EE) {
      return `url('data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" ${arguments.length>1&&void 0!==arguments[1]?arguments[1]:'viewBox="0 0 40 40"'}>${encodeURIComponent(EE)}</svg>')`
    }

    function sE(EE) {
      return iE(`<path d="m0 2.5 l2 -1.5 l1 0 l2 1.5 l1 0" stroke="${EE}" fill="none" stroke-width=".7"/>`, 'width="6" height="3"')
    }
    const RE = uE.f.baseTheme({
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
        backgroundImage: sE("#d11")
      },
      ".cm-lintRange-warning": {
        backgroundImage: sE("orange")
      },
      ".cm-lintRange-info": {
        backgroundImage: sE("#999")
      },
      ".cm-lintRange-hint": {
        backgroundImage: sE("#66d")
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

    function BE(EE) {
      return "error" == EE ? 4 : "warning" == EE ? 3 : "info" == EE ? 2 : 1
    }

    function fE(EE) {
      let mE = "hint",
        XE = 1;
      for (let uE of EE) {
        let EE = BE(uE.severity);
        EE > XE && (XE = EE, mE = uE.severity)
      }
      return mE
    }
    uE.j;
    const KE = [ME, uE.f.DX.compute([ME], (EE => {
      let {
        selected: mE,
        panel: XE
      } = EE.field(ME);
      return mE && XE && mE.from != mE.to ? uE.b.set([eE.range(mE.from, mE.to)]) : uE.b.none
    })), (0, uE.M)(AE, {
      hideOn: qE
    }), RE]
  },
  54040: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => aE,
      g: () => PE,
      k: () => tE
    });
    var uE = XE(54004),
      OE = XE(53995),
      pE = XE(54015);
    const lE = "function" == typeof String.prototype.normalize ? EE => EE.normalize("NFKD") : EE => EE;
    class UE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : EE.length,
          OE = arguments.length > 4 ? arguments[4] : void 0,
          pE = arguments.length > 5 ? arguments[5] : void 0;
        this.test = pE, this.value = {
          from: 0,
          to: 0
        }, this.done = !1, this.matches = [], this.buffer = "", this.bufferPos = 0, this.iter = EE.iterRange(XE, uE), this.bufferStart = XE, this.normalize = OE ? EE => OE(lE(EE)) : lE, this.query = this.normalize(mE)
      }
      peek() {
        if (this.bufferPos == this.buffer.length) {
          if (this.bufferStart += this.buffer.length, this.iter.next(), this.iter.done) return -1;
          this.bufferPos = 0, this.buffer = this.iter.value
        }
        return (0, OE.Q)(this.buffer, this.bufferPos)
      }
      next() {
        for (; this.matches.length;) this.matches.pop();
        return this.nextOverlapping()
      }
      nextOverlapping() {
        for (;;) {
          let EE = this.peek();
          if (EE < 0) return this.done = !0, this;
          let mE = (0, OE.$)(EE),
            XE = this.bufferStart + this.bufferPos;
          this.bufferPos += (0, OE.R)(EE);
          let uE = this.normalize(mE);
          if (uE.length)
            for (let OE = 0, pE = XE;; OE++) {
              let EE = uE.charCodeAt(OE),
                lE = this.match(EE, pE, this.bufferPos + this.bufferStart);
              if (OE == uE.length - 1) {
                if (lE) return this.value = lE, this;
                break
              }
              pE == XE && OE < mE.length && mE.charCodeAt(OE) == EE && pE++
            }
        }
      }
      match(EE, mE, XE) {
        let uE = null;
        for (let OE = 0; OE < this.matches.length; OE += 2) {
          let mE = this.matches[OE],
            pE = !1;
          this.query.charCodeAt(mE) == EE && (mE == this.query.length - 1 ? uE = {
            from: this.matches[OE + 1],
            to: XE
          } : (this.matches[OE]++, pE = !0)), pE || (this.matches.splice(OE, 2), OE -= 2)
        }
        return this.query.charCodeAt(0) == EE && (1 == this.query.length ? uE = {
          from: mE,
          to: XE
        } : this.matches.push(1, mE)), uE && this.test && !this.test(uE.from, uE.to, this.buffer, this.bufferStart) && (uE = null), uE
      }
    }
    "undefined" != typeof Symbol && (UE.prototype[Symbol.iterator] = function() {
      return this
    });
    const DE = {
        from: -1,
        to: -1,
        match: /.*/.exec("")
      },
      qE = "gm" + (null == /x/.unicode ? "" : "u");
    class CE {
      constructor(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
          OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EE.length;
        if (this.text = EE, this.to = OE, this.curLine = "", this.done = !1, this.value = DE, /\\[sWDnr]|\n|\r|\[\^/.test(mE)) return new LE(EE, mE, XE, uE, OE);
        this.re = new RegExp(mE, qE + ((null === XE || void 0 === XE ? void 0 : XE.ignoreCase) ? "i" : "")), this.test = null === XE || void 0 === XE ? void 0 : XE.test, this.iter = EE.iter();
        let pE = EE.lineAt(uE);
        this.curLineStart = pE.from, this.matchPos = ME(EE, uE), this.getLine(this.curLineStart)
      }
      getLine(EE) {
        this.iter.next(EE), this.iter.lineBreak ? this.curLine = "" : (this.curLine = this.iter.value, this.curLineStart + this.curLine.length > this.to && (this.curLine = this.curLine.slice(0, this.to - this.curLineStart)), this.iter.next())
      }
      nextLine() {
        this.curLineStart = this.curLineStart + this.curLine.length + 1, this.curLineStart > this.to ? this.curLine = "" : this.getLine(0)
      }
      next() {
        for (let EE = this.matchPos - this.curLineStart;;) {
          this.re.lastIndex = EE;
          let mE = this.matchPos <= this.to && this.re.exec(this.curLine);
          if (mE) {
            let XE = this.curLineStart + mE.index,
              uE = XE + mE[0].length;
            if (this.matchPos = ME(this.text, uE + (XE == uE ? 1 : 0)), XE == this.curLineStart + this.curLine.length && this.nextLine(), (XE < uE || XE > this.value.to) && (!this.test || this.test(XE, uE, mE))) return this.value = {
              from: XE,
              to: uE,
              match: mE
            }, this;
            EE = this.matchPos - this.curLineStart
          } else {
            if (!(this.curLineStart + this.curLine.length < this.to)) return this.done = !0, this;
            this.nextLine(), EE = 0
          }
        }
      }
    }
    const IE = new WeakMap;
    class cE {
      constructor(EE, mE) {
        this.from = EE, this.text = mE
      }
      get to() {
        return this.from + this.text.length
      }
      static get(EE, mE, XE) {
        let uE = IE.get(EE);
        if (!uE || uE.from >= XE || uE.to <= mE) {
          let uE = new cE(mE, EE.sliceString(mE, XE));
          return IE.set(EE, uE), uE
        }
        if (uE.from == mE && uE.to == XE) return uE;
        let {
          text: OE,
          from: pE
        } = uE;
        return pE > mE && (OE = EE.sliceString(mE, pE) + OE, pE = mE), uE.to < XE && (OE += EE.sliceString(uE.to, XE)), IE.set(EE, new cE(pE, OE)), new cE(mE, OE.slice(mE - pE, XE - pE))
      }
    }
    class LE {
      constructor(EE, mE, XE, uE, OE) {
        this.text = EE, this.to = OE, this.done = !1, this.value = DE, this.matchPos = ME(EE, uE), this.re = new RegExp(mE, qE + ((null === XE || void 0 === XE ? void 0 : XE.ignoreCase) ? "i" : "")), this.test = null === XE || void 0 === XE ? void 0 : XE.test, this.flat = cE.get(EE, uE, this.chunkEnd(uE + 5e3))
      }
      chunkEnd(EE) {
        return EE >= this.to ? this.to : this.text.lineAt(EE).to
      }
      next() {
        for (;;) {
          let EE = this.re.lastIndex = this.matchPos - this.flat.from,
            mE = this.re.exec(this.flat.text);
          if (mE && !mE[0] && mE.index == EE && (this.re.lastIndex = EE + 1, mE = this.re.exec(this.flat.text)), mE) {
            let EE = this.flat.from + mE.index,
              XE = EE + mE[0].length;
            if ((this.flat.to >= this.to || mE.index + mE[0].length <= this.flat.text.length - 10) && (!this.test || this.test(EE, XE, mE))) return this.value = {
              from: EE,
              to: XE,
              match: mE
            }, this.matchPos = ME(this.text, XE + (EE == XE ? 1 : 0)), this
          }
          if (this.flat.to == this.to) return this.done = !0, this;
          this.flat = cE.get(this.text, this.flat.from, this.chunkEnd(this.flat.from + 2 * this.flat.text.length))
        }
      }
    }

    function ME(EE, mE) {
      if (mE >= EE.length) return mE;
      let XE, uE = EE.lineAt(mE);
      for (; mE < uE.to && (XE = uE.text.charCodeAt(mE - uE.from)) >= 56320 && XE < 57344;) mE++;
      return mE
    }
    "undefined" != typeof Symbol && (CE.prototype[Symbol.iterator] = LE.prototype[Symbol.iterator] = function() {
      return this
    });
    const eE = {
        highlightWordAroundCursor: !1,
        minSelectionLength: 1,
        maxMatches: 100,
        wholeWords: !1
      },
      AE = OE.s.define({
        combine: EE => (0, OE.T)(EE, eE, {
          highlightWordAroundCursor: (EE, mE) => EE || mE,
          minSelectionLength: Math.min,
          maxMatches: Math.min
        })
      });

    function PE(EE) {
      let mE = [bE, yE];
      return EE && mE.push(AE.of(EE)), mE
    }
    const oE = uE.b.mark({
        class: "cm-selectionMatch"
      }),
      JE = uE.b.mark({
        class: "cm-selectionMatch cm-selectionMatch-main"
      });

    function TE(EE, mE, XE, uE) {
      return (0 == XE || EE(mE.sliceDoc(XE - 1, XE)) != OE.i.Word) && (uE == mE.doc.length || EE(mE.sliceDoc(uE, uE + 1)) != OE.i.Word)
    }
    const yE = uE.m.fromClass(class {
        constructor(EE) {
          this.DX = this.getDeco(EE)
        }
        update(EE) {
          (EE.selectionSet || EE.docChanged || EE.viewportChanged) && (this.DX = this.getDeco(EE.view))
        }
        getDeco(EE) {
          let mE = EE.state.facet(AE),
            {
              state: XE
            } = EE,
            pE = XE.selection;
          if (pE.Dc.length > 1) return uE.b.none;
          let lE, DE = pE.main,
            qE = null;
          if (DE.empty) {
            if (!mE.highlightWordAroundCursor) return uE.b.none;
            let EE = XE.wordAt(DE.head);
            if (!EE) return uE.b.none;
            qE = XE.charCategorizer(DE.head), lE = XE.sliceDoc(EE.from, EE.to)
          } else {
            let EE = DE.to - DE.from;
            if (EE < mE.minSelectionLength || EE > 200) return uE.b.none;
            if (mE.wholeWords) {
              if (lE = XE.sliceDoc(DE.from, DE.to), qE = XE.charCategorizer(DE.head), !TE(qE, XE, DE.from, DE.to) || ! function(EE, mE, XE, uE) {
                  return EE(mE.sliceDoc(XE, XE + 1)) == OE.i.Word && EE(mE.sliceDoc(uE - 1, uE)) == OE.i.Word
                }(qE, XE, DE.from, DE.to)) return uE.b.none
            } else if (lE = XE.sliceDoc(DE.from, DE.to), !lE) return uE.b.none
          }
          let CE = [];
          for (let OE of EE.PXE) {
            let EE = new UE(XE.doc, lE, OE.from, OE.to);
            for (; !EE.next().done;) {
              let {
                from: OE,
                to: pE
              } = EE.value;
              if ((!qE || TE(qE, XE, OE, pE)) && (DE.empty && OE <= DE.from && pE >= DE.to ? CE.push(JE.range(OE, pE)) : (OE >= DE.to || pE <= DE.from) && CE.push(oE.range(OE, pE)), CE.length > mE.maxMatches)) return uE.b.none
            }
          }
          return uE.b.set(CE)
        }
      }, {
        DX: EE => EE.DX
      }),
      bE = uE.f.baseTheme({
        ".cm-selectionMatch": {
          backgroundColor: "#99ff7780"
        },
        ".cm-searchMatch .cm-selectionMatch": {
          backgroundColor: "transparent"
        }
      });
    const HE = OE.s.define({
      combine: EE => (0, OE.T)(EE, {
        top: !1,
        caseSensitive: !1,
        literal: !1,
        regexp: !1,
        wholeWord: !1,
        createPanel: EE => new Em(EE),
        scrollToMatch: EE => uE.f.scrollIntoView(EE)
      })
    });
    class hE {
      constructor(EE) {
        this.search = EE.search, this.caseSensitive = !!EE.caseSensitive, this.literal = !!EE.literal, this.regexp = !!EE.regexp, this.replace = EE.replace || "", this.valid = !!this.search && (!this.regexp || function(EE) {
          try {
            return new RegExp(EE, qE), !0
          } catch (mE) {
            return !1
          }
        }(this.search)), this.unquoted = this.unquote(this.search), this.wholeWord = !!EE.wholeWord, this.test = EE.test
      }
      unquote(EE) {
        return this.literal ? EE : EE.replace(/\\([nrt\\])/g, ((EE, mE) => "n" == mE ? "\n" : "r" == mE ? "\r" : "t" == mE ? "\t" : "\\"))
      }
      eq(EE) {
        return this.search == EE.search && this.replace == EE.replace && this.caseSensitive == EE.caseSensitive && this.regexp == EE.regexp && this.wholeWord == EE.wholeWord && this.test == EE.test
      }
      create() {
        return this.regexp ? new RE(this) : new QE(this)
      }
      getCursor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          XE = arguments.length > 2 ? arguments[2] : void 0,
          uE = EE.doc ? EE : OE.o.create({
            doc: EE
          });
        return null == XE && (XE = uE.doc.length), this.regexp ? SE(this, uE, mE, XE) : zE(this, uE, mE, XE)
      }
    }
    class jE {
      constructor(EE) {
        this.spec = EE
      }
    }

    function zE(EE, mE, XE, uE) {
      let pE;
      var lE, DE;
      return EE.wholeWord && (lE = mE.doc, DE = mE.charCategorizer(mE.selection.main.head), pE = (EE, mE, XE, uE) => ((uE > EE || uE + XE.length < mE) && (uE = Math.max(0, EE - 2), XE = lE.sliceString(uE, Math.min(lE.length, mE + 2))), (DE(iE(XE, EE - uE)) != OE.i.Word || DE(sE(XE, EE - uE)) != OE.i.Word) && (DE(sE(XE, mE - uE)) != OE.i.Word || DE(iE(XE, mE - uE)) != OE.i.Word))), EE.test && (pE = function(EE, mE, XE) {
        return (uE, OE, pE, lE) => {
          if (XE && !XE(uE, OE, pE, lE)) return !1;
          let UE = uE >= lE && OE <= lE + pE.length ? pE.slice(uE - lE, OE - lE) : mE.doc.sliceString(uE, OE);
          return EE(UE, mE, uE, OE)
        }
      }(EE.test, mE, pE)), new UE(mE.doc, EE.unquoted, XE, uE, EE.caseSensitive ? void 0 : EE => EE.toLowerCase(), pE)
    }
    class QE extends jE {
      constructor(EE) {
        super(EE)
      }
      nextMatch(EE, mE, XE) {
        let uE = zE(this.spec, EE, XE, EE.doc.length).nextOverlapping();
        if (uE.done) {
          let XE = Math.min(EE.doc.length, mE + this.spec.unquoted.length);
          uE = zE(this.spec, EE, 0, XE).nextOverlapping()
        }
        return uE.done || uE.value.from == mE && uE.value.to == XE ? null : uE.value
      }
      prevMatchInRange(EE, mE, XE) {
        for (let uE = XE;;) {
          let XE = Math.max(mE, uE - 1e4 - this.spec.unquoted.length),
            OE = zE(this.spec, EE, XE, uE),
            pE = null;
          for (; !OE.nextOverlapping().done;) pE = OE.value;
          if (pE) return pE;
          if (XE == mE) return null;
          uE -= 1e4
        }
      }
      prevMatch(EE, mE, XE) {
        let uE = this.prevMatchInRange(EE, 0, mE);
        return uE || (uE = this.prevMatchInRange(EE, Math.max(0, XE - this.spec.unquoted.length), EE.doc.length)), !uE || uE.from == mE && uE.to == XE ? null : uE
      }
      getReplacement(EE) {
        return this.spec.unquote(this.spec.replace)
      }
      matchAll(EE, mE) {
        let XE = zE(this.spec, EE, 0, EE.doc.length),
          uE = [];
        for (; !XE.next().done;) {
          if (uE.length >= mE) return null;
          uE.push(XE.value)
        }
        return uE
      }
      highlight(EE, mE, XE, uE) {
        let OE = zE(this.spec, EE, Math.max(0, mE - this.spec.unquoted.length), Math.min(XE + this.spec.unquoted.length, EE.doc.length));
        for (; !OE.next().done;) uE(OE.value.from, OE.value.to)
      }
    }

    function SE(EE, mE, XE, uE) {
      let pE;
      var lE;
      return EE.wholeWord && (lE = mE.charCategorizer(mE.selection.main.head), pE = (EE, mE, XE) => !XE[0].length || (lE(iE(XE.input, XE.index)) != OE.i.Word || lE(sE(XE.input, XE.index)) != OE.i.Word) && (lE(sE(XE.input, XE.index + XE[0].length)) != OE.i.Word || lE(iE(XE.input, XE.index + XE[0].length)) != OE.i.Word)), EE.test && (pE = function(EE, mE, XE) {
        return (uE, OE, pE) => (!XE || XE(uE, OE, pE)) && EE(pE[0], mE, uE, OE)
      }(EE.test, mE, pE)), new CE(mE.doc, EE.search, {
        ignoreCase: !EE.caseSensitive,
        test: pE
      }, XE, uE)
    }

    function iE(EE, mE) {
      return EE.slice((0, OE.V)(EE, mE, !1), mE)
    }

    function sE(EE, mE) {
      return EE.slice(mE, (0, OE.V)(EE, mE))
    }
    class RE extends jE {
      nextMatch(EE, mE, XE) {
        let uE = SE(this.spec, EE, XE, EE.doc.length).next();
        return uE.done && (uE = SE(this.spec, EE, 0, mE).next()), uE.done ? null : uE.value
      }
      prevMatchInRange(EE, mE, XE) {
        for (let uE = 1;; uE++) {
          let OE = Math.max(mE, XE - 1e4 * uE),
            pE = SE(this.spec, EE, OE, XE),
            lE = null;
          for (; !pE.next().done;) lE = pE.value;
          if (lE && (OE == mE || lE.from > OE + 10)) return lE;
          if (OE == mE) return null
        }
      }
      prevMatch(EE, mE, XE) {
        return this.prevMatchInRange(EE, 0, mE) || this.prevMatchInRange(EE, XE, EE.doc.length)
      }
      getReplacement(EE) {
        return this.spec.unquote(this.spec.replace).replace(/\$([$&]|\d+)/g, ((mE, XE) => {
          if ("&" == XE) return EE.match[0];
          if ("$" == XE) return "$";
          for (let uE = XE.length; uE > 0; uE--) {
            let mE = +XE.slice(0, uE);
            if (mE > 0 && mE < EE.match.length) return EE.match[mE] + XE.slice(uE)
          }
          return mE
        }))
      }
      matchAll(EE, mE) {
        let XE = SE(this.spec, EE, 0, EE.doc.length),
          uE = [];
        for (; !XE.next().done;) {
          if (uE.length >= mE) return null;
          uE.push(XE.value)
        }
        return uE
      }
      highlight(EE, mE, XE, uE) {
        let OE = SE(this.spec, EE, Math.max(0, mE - 250), Math.min(XE + 250, EE.doc.length));
        for (; !OE.next().done;) uE(OE.value.from, OE.value.to)
      }
    }
    const BE = OE.H.define(),
      fE = OE.H.define(),
      KE = OE.I.define({
        create: EE => new gE(kE(EE).create(), null),
        update(EE, mE) {
          for (let XE of mE.effects) XE.is(BE) ? EE = new gE(XE.value.create(), EE.panel) : XE.is(fE) && (EE = new gE(EE.query, XE.value ? YE : null));
          return EE
        },
        provide: EE => uE.fb.from(EE, (EE => EE.panel))
      });
    class gE {
      constructor(EE, mE) {
        this.query = EE, this.panel = mE
      }
    }
    const WE = uE.b.mark({
        class: "cm-searchMatch"
      }),
      xE = uE.b.mark({
        class: "cm-searchMatch cm-searchMatch-selected"
      }),
      NE = uE.m.fromClass(class {
        constructor(EE) {
          this.view = EE, this.DX = this.highlight(EE.state.field(KE))
        }
        update(EE) {
          let mE = EE.state.field(KE);
          (mE != EE.startState.field(KE) || EE.docChanged || EE.selectionSet || EE.viewportChanged) && (this.DX = this.highlight(mE))
        }
        highlight(EE) {
          let {
            query: mE,
            panel: XE
          } = EE;
          if (!XE || !mE.spec.valid) return uE.b.none;
          let {
            view: pE
          } = this, lE = new OE.B;
          for (let uE = 0, OE = pE.PXE, UE = OE.length; uE < UE; uE++) {
            let {
              from: EE,
              to: XE
            } = OE[uE];
            for (; uE < UE - 1 && XE > OE[uE + 1].from - 500;) XE = OE[++uE].to;
            mE.highlight(pE.state, EE, XE, ((EE, mE) => {
              let XE = pE.state.selection.Dc.some((XE => XE.from == EE && XE.to == mE));
              lE.add(EE, mE, XE ? xE : WE)
            }))
          }
          return lE.finish()
        }
      }, {
        DX: EE => EE.DX
      });

    function FE(EE) {
      return mE => {
        let XE = mE.state.field(KE, !1);
        return XE && XE.query.spec.valid ? EE(mE, XE) : dE(mE)
      }
    }
    const wE = FE(((EE, mE) => {
        let {
          query: XE
        } = mE, {
          to: uE
        } = EE.state.selection.main, pE = XE.nextMatch(EE.state, uE, uE);
        if (!pE) return !1;
        let lE = OE.m.single(pE.from, pE.to),
          UE = EE.state.facet(HE);
        return EE.dispatch({
          selection: lE,
          effects: [Om(EE, pE), UE.scrollToMatch(lE.main, EE)],
          userEvent: "select.search"
        }), ZE(EE), !0
      })),
      GE = FE(((EE, mE) => {
        let {
          query: XE
        } = mE, {
          state: uE
        } = EE, {
          from: pE
        } = uE.selection.main, lE = XE.prevMatch(uE, pE, pE);
        if (!lE) return !1;
        let UE = OE.m.single(lE.from, lE.to),
          DE = EE.state.facet(HE);
        return EE.dispatch({
          selection: UE,
          effects: [Om(EE, lE), DE.scrollToMatch(UE.main, EE)],
          userEvent: "select.search"
        }), ZE(EE), !0
      })),
      vE = FE(((EE, mE) => {
        let {
          query: XE
        } = mE, uE = XE.matchAll(EE.state, 1e3);
        return !(!uE || !uE.length) && (EE.dispatch({
          selection: OE.m.create(uE.map((EE => OE.m.range(EE.from, EE.to)))),
          userEvent: "select.search.matches"
        }), !0)
      })),
      nE = FE(((EE, mE) => {
        let {
          query: XE
        } = mE, {
          state: pE
        } = EE, {
          from: lE,
          to: UE
        } = pE.selection.main;
        if (pE.readOnly) return !1;
        let DE = XE.nextMatch(pE, lE, lE);
        if (!DE) return !1;
        let qE, CE, IE = DE,
          cE = [],
          LE = [];
        IE.from == lE && IE.to == UE && (CE = pE.toText(XE.getReplacement(IE)), cE.push({
          from: IE.from,
          to: IE.to,
          insert: CE
        }), IE = XE.nextMatch(pE, IE.from, IE.to), LE.push(uE.f.announce.of(pE.phrase("replaced match on line $", pE.doc.lineAt(lE).number) + ".")));
        let ME = EE.state.changes(cE);
        return IE && (qE = OE.m.single(IE.from, IE.to).map(ME), LE.push(Om(EE, IE)), LE.push(pE.facet(HE).scrollToMatch(qE.main, EE))), EE.dispatch({
          changes: ME,
          selection: qE,
          effects: LE,
          userEvent: "input.replace"
        }), !0
      })),
      VE = FE(((EE, mE) => {
        let {
          query: XE
        } = mE;
        if (EE.state.readOnly) return !1;
        let OE = XE.matchAll(EE.state, 1e9).map((EE => {
          let {
            from: mE,
            to: uE
          } = EE;
          return {
            from: mE,
            to: uE,
            insert: XE.getReplacement(EE)
          }
        }));
        if (!OE.length) return !1;
        let pE = EE.state.phrase("replaced $ matches", OE.length) + ".";
        return EE.dispatch({
          changes: OE,
          effects: uE.f.announce.of(pE),
          userEvent: "input.replace.all"
        }), !0
      }));

    function YE(EE) {
      return EE.state.facet(HE).createPanel(EE)
    }

    function kE(EE, mE) {
      var XE, uE, OE, pE, lE;
      let UE = EE.selection.main,
        DE = UE.empty || UE.to > UE.from + 100 ? "" : EE.sliceDoc(UE.from, UE.to);
      if (mE && !DE) return mE;
      let qE = EE.facet(HE);
      return new hE({
        search: (null !== (XE = null === mE || void 0 === mE ? void 0 : mE.literal) && void 0 !== XE ? XE : qE.literal) ? DE : DE.replace(/\n/g, "\\n"),
        caseSensitive: null !== (uE = null === mE || void 0 === mE ? void 0 : mE.caseSensitive) && void 0 !== uE ? uE : qE.caseSensitive,
        literal: null !== (OE = null === mE || void 0 === mE ? void 0 : mE.literal) && void 0 !== OE ? OE : qE.literal,
        regexp: null !== (pE = null === mE || void 0 === mE ? void 0 : mE.regexp) && void 0 !== pE ? pE : qE.regexp,
        wholeWord: null !== (lE = null === mE || void 0 === mE ? void 0 : mE.wholeWord) && void 0 !== lE ? lE : qE.wholeWord
      })
    }

    function rE(EE) {
      let mE = (0, uE.x)(EE, YE);
      return mE && mE.dom.querySelector("[main-field]")
    }

    function ZE(EE) {
      let mE = rE(EE);
      mE && mE == EE.root.activeElement && mE.select()
    }
    const dE = EE => {
        let mE = EE.state.field(KE, !1);
        if (mE && mE.panel) {
          let XE = rE(EE);
          if (XE && XE != EE.root.activeElement) {
            let uE = kE(EE.state, mE.query.spec);
            uE.valid && EE.dispatch({
              effects: BE.of(uE)
            }), XE.focus(), XE.select()
          }
        } else EE.dispatch({
          effects: [fE.of(!0), mE ? BE.of(kE(EE.state, mE.query.spec)) : OE.H.appendConfig.of(lm)]
        });
        return !0
      },
      aE = EE => {
        let mE = EE.state.field(KE, !1);
        if (!mE || !mE.panel) return !1;
        let XE = (0, uE.x)(EE, YE);
        return XE && XE.dom.contains(EE.root.activeElement) && EE.focus(), EE.dispatch({
          effects: fE.of(!1)
        }), !0
      },
      tE = [{
        key: "Mod-f",
        run: dE,
        scope: "editor search-panel"
      }, {
        key: "F3",
        run: wE,
        shift: GE,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Mod-g",
        run: wE,
        shift: GE,
        scope: "editor search-panel",
        preventDefault: !0
      }, {
        key: "Escape",
        run: aE,
        scope: "editor search-panel"
      }, {
        key: "Mod-Shift-l",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE, uE = mE.selection;
          if (uE.Dc.length > 1 || uE.main.empty) return !1;
          let {
            from: pE,
            to: lE
          } = uE.main, DE = [], qE = 0;
          for (let CE = new UE(mE.doc, mE.sliceDoc(pE, lE)); !CE.next().done;) {
            if (DE.length > 1e3) return !1;
            CE.value.from == pE && (qE = DE.length), DE.push(OE.m.range(CE.value.from, CE.value.to))
          }
          return XE(mE.update({
            selection: OE.m.create(DE, qE),
            userEvent: "select.search.matches"
          })), !0
        }
      }, {
        key: "Mod-Alt-g",
        run: EE => {
          let {
            state: mE
          } = EE, XE = String(mE.doc.lineAt(EE.state.selection.main.head).number), {
            close: pE,
            result: lE
          } = (0, uE.eb)(EE, {
            label: mE.phrase("Go to line"),
            input: {
              type: "text",
              name: "line",
              value: XE
            },
            focus: !0,
            submitLabel: mE.phrase("go")
          });
          return lE.then((XE => {
            let lE = XE && /^([+-])?(\d+)?(:\d+)?(%)?$/.exec(XE.elements.line.value);
            if (!lE) return void EE.dispatch({
              effects: pE
            });
            let UE = mE.doc.lineAt(mE.selection.main.head),
              [, DE, qE, CE, IE] = lE,
              cE = CE ? +CE.slice(1) : 0,
              LE = qE ? +qE : UE.number;
            if (qE && IE) {
              let EE = LE / 100;
              DE && (EE = EE * ("-" == DE ? -1 : 1) + UE.number / mE.doc.lines), LE = Math.round(mE.doc.lines * EE)
            } else qE && DE && (LE = LE * ("-" == DE ? -1 : 1) + UE.number);
            let ME = mE.doc.line(Math.max(1, Math.min(mE.doc.lines, LE))),
              eE = OE.m.cursor(ME.from + Math.max(0, Math.min(cE, ME.length)));
            EE.dispatch({
              effects: [pE, uE.f.scrollIntoView(eE.from, {
                y: "center"
              })],
              selection: eE
            })
          })), !0
        }
      }, {
        key: "Mod-d",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE, {
            Dc: pE
          } = mE.selection;
          if (pE.some((EE => EE.from === EE.to))) return (EE => {
            let {
              state: mE,
              dispatch: XE
            } = EE, {
              selection: uE
            } = mE, pE = OE.m.create(uE.Dc.map((EE => mE.wordAt(EE.head) || OE.m.cursor(EE.head))), uE.mainIndex);
            return !pE.eq(uE) && (XE(mE.update({
              selection: pE
            })), !0)
          })({
            state: mE,
            dispatch: XE
          });
          let lE = mE.sliceDoc(pE[0].from, pE[0].to);
          if (mE.selection.Dc.some((EE => mE.sliceDoc(EE.from, EE.to) != lE))) return !1;
          let DE = function(EE, mE) {
            let {
              main: XE,
              Dc: uE
            } = EE.selection, OE = EE.wordAt(XE.head), pE = OE && OE.from == XE.from && OE.to == XE.to;
            for (let lE = !1, DE = new UE(EE.doc, mE, uE[uE.length - 1].to);;) {
              if (DE.next(), !DE.done) {
                if (lE && uE.some((EE => EE.from == DE.value.from))) continue;
                if (pE) {
                  let mE = EE.wordAt(DE.value.from);
                  if (!mE || mE.from != DE.value.from || mE.to != DE.value.to) continue
                }
                return DE.value
              }
              if (lE) return null;
              DE = new UE(EE.doc, mE, 0, Math.max(0, uE[uE.length - 1].from - 1)), lE = !0
            }
          }(mE, lE);
          return !!DE && (XE(mE.update({
            selection: mE.selection.addRange(OE.m.range(DE.from, DE.to), !1),
            effects: uE.f.scrollIntoView(DE.to)
          })), !0)
        },
        preventDefault: !0
      }];
    class Em {
      constructor(EE) {
        this.view = EE;
        let mE = this.query = EE.state.field(KE).query.spec;

        function XE(EE, mE, XE) {
          return (0, pE.b)("button", {
            class: "cm-button",
            name: EE,
            onclick: mE,
            type: "button"
          }, XE)
        }
        this.commit = this.commit.bind(this), this.searchField = (0, pE.b)("input", {
          value: mE.search,
          placeholder: mm(EE, "Find"),
          "aria-label": mm(EE, "Find"),
          class: "cm-textfield",
          name: "search",
          form: "",
          "main-field": "true",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.replaceField = (0, pE.b)("input", {
          value: mE.replace,
          placeholder: mm(EE, "Replace"),
          "aria-label": mm(EE, "Replace"),
          class: "cm-textfield",
          name: "replace",
          form: "",
          onchange: this.commit,
          onkeyup: this.commit
        }), this.caseField = (0, pE.b)("input", {
          type: "checkbox",
          name: "case",
          form: "",
          checked: mE.caseSensitive,
          onchange: this.commit
        }), this.reField = (0, pE.b)("input", {
          type: "checkbox",
          name: "re",
          form: "",
          checked: mE.regexp,
          onchange: this.commit
        }), this.wordField = (0, pE.b)("input", {
          type: "checkbox",
          name: "word",
          form: "",
          checked: mE.wholeWord,
          onchange: this.commit
        }), this.dom = (0, pE.b)("div", {
          onkeydown: EE => this.keydown(EE),
          class: "cm-search"
        }, [this.searchField, XE("next", (() => wE(EE)), [mm(EE, "next")]), XE("prev", (() => GE(EE)), [mm(EE, "previous")]), XE("select", (() => vE(EE)), [mm(EE, "all")]), (0, pE.b)("label", null, [this.caseField, mm(EE, "match case")]), (0, pE.b)("label", null, [this.reField, mm(EE, "regexp")]), (0, pE.b)("label", null, [this.wordField, mm(EE, "by word")]), ...EE.state.readOnly ? [] : [(0, pE.b)("br"), this.replaceField, XE("replace", (() => nE(EE)), [mm(EE, "replace")]), XE("replaceAll", (() => VE(EE)), [mm(EE, "replace all")])], (0, pE.b)("button", {
          name: "close",
          onclick: () => aE(EE),
          "aria-label": mm(EE, "close"),
          type: "button"
        }, ["\xd7"])])
      }
      commit() {
        let EE = new hE({
          search: this.searchField.value,
          caseSensitive: this.caseField.checked,
          regexp: this.reField.checked,
          wholeWord: this.wordField.checked,
          replace: this.replaceField.value
        });
        EE.eq(this.query) || (this.query = EE, this.view.dispatch({
          effects: BE.of(EE)
        }))
      }
      keydown(EE) {
        (0, uE.bb)(this.view, EE, "search-panel") ? EE.preventDefault(): 13 == EE.keyCode && EE.target == this.searchField ? (EE.preventDefault(), (EE.shiftKey ? GE : wE)(this.view)) : 13 == EE.keyCode && EE.target == this.replaceField && (EE.preventDefault(), nE(this.view))
      }
      update(EE) {
        for (let mE of EE.transactions)
          for (let EE of mE.effects) EE.is(BE) && !EE.value.eq(this.query) && this.setQuery(EE.value)
      }
      setQuery(EE) {
        this.query = EE, this.searchField.value = EE.search, this.replaceField.value = EE.replace, this.caseField.checked = EE.caseSensitive, this.reField.checked = EE.regexp, this.wordField.checked = EE.wholeWord
      }
      mount() {
        this.searchField.select()
      }
      get pos() {
        return 80
      }
      get top() {
        return this.view.state.facet(HE).top
      }
    }

    function mm(EE, mE) {
      return EE.state.phrase(mE)
    }
    const Xm = 30,
      um = /[\s\.,:;?!]/;

    function Om(EE, mE) {
      let {
        from: XE,
        to: OE
      } = mE, pE = EE.state.doc.lineAt(XE), lE = EE.state.doc.lineAt(OE).to, UE = Math.max(pE.from, XE - Xm), DE = Math.min(lE, OE + Xm), qE = EE.state.sliceDoc(UE, DE);
      if (UE != pE.from)
        for (let uE = 0; uE < Xm; uE++)
          if (!um.test(qE[uE + 1]) && um.test(qE[uE])) {
            qE = qE.slice(uE);
            break
          } if (DE != lE)
        for (let uE = qE.length - 1; uE > qE.length - Xm; uE--)
          if (!um.test(qE[uE - 1]) && um.test(qE[uE])) {
            qE = qE.slice(0, uE);
            break
          } return uE.f.announce.of(`${EE.state.phrase("current match")}. ${qE} ${EE.state.phrase("on line")} ${pE.number}.`)
    }
    const pm = uE.f.baseTheme({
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
      lm = [KE, OE.x.low(NE), pm]
  },
  54004: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => RE,
      e: () => qm,
      f: () => zO,
      j: () => Ul,
      m: () => dm,
      o: () => iE,
      p: () => sp,
      s: () => dO,
      t: () => Up,
      x: () => ap,
      z: () => rp,
      C: () => cl,
      H: () => Jp,
      G: () => Rl,
      I: () => ep,
      M: () => kp,
      N: () => KO,
      R: () => Ql,
      V: () => Ym,
      Y: () => Hp,
      Z: () => Qp,
      bb: () => xO,
      eb: () => ul,
      fb: () => Xl,
      gb: () => wp
    });
    for (var uE = XE(53995), OE = XE(54011), pE = {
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
      }, lE = {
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
      }, UE = "undefined" != typeof navigator && /Mac/.test(navigator.platform), DE = "undefined" != typeof navigator && /MSIE \d|Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(navigator.userAgent), qE = 0; qE < 10; qE++) pE[48 + qE] = pE[96 + qE] = String(qE);
    for (qE = 1; qE <= 24; qE++) pE[qE + 111] = "F" + qE;
    for (qE = 65; qE <= 90; qE++) pE[qE] = String.fromCharCode(qE + 32), lE[qE] = String.fromCharCode(qE);
    for (var CE in pE) lE.hasOwnProperty(CE) || (lE[CE] = pE[CE]);
    var IE = XE(54015);
    let cE = "undefined" != typeof navigator ? navigator : {
        userAgent: "",
        vendor: "",
        platform: ""
      },
      LE = "undefined" != typeof document ? document : {
        documentElement: {
          style: {}
        }
      };
    const ME = /Edge\/(\d+)/.exec(cE.userAgent),
      eE = /MSIE \d/.test(cE.userAgent),
      AE = /Trident\/(?:[7-9]|\d{2,})\..*rv:(\d+)/.exec(cE.userAgent),
      PE = !!(eE || AE || ME),
      oE = !PE && /gecko\/(\d+)/i.test(cE.userAgent),
      JE = !PE && /Chrome\/(\d+)/.exec(cE.userAgent),
      TE = "webkitFontSmoothing" in LE.documentElement.style,
      yE = !PE && /Apple Computer/.test(cE.vendor),
      bE = yE && (/Mobile\/\w+/.test(cE.userAgent) || cE.maxTouchPoints > 2);
    var HE = {
      mac: bE || /Mac/.test(cE.platform),
      windows: /Win/.test(cE.platform),
      linux: /Linux|X11/.test(cE.platform),
      ie: PE,
      ie_version: eE ? LE.documentMode || 6 : AE ? +AE[1] : ME ? +ME[1] : 0,
      gecko: oE,
      gecko_version: oE ? +(/Firefox\/(\d+)/.exec(cE.userAgent) || [0, 0])[1] : 0,
      chrome: !!JE,
      chrome_version: JE ? +JE[1] : 0,
      ios: bE,
      android: /Android\b/.test(cE.userAgent),
      webkit: TE,
      webkit_version: TE ? +(/\bAppleWebKit\/(\d+)/.exec(cE.userAgent) || [0, 0])[1] : 0,
      safari: yE,
      safari_version: yE ? +(/\bVersion\/(\d+(\.\d+)?)/.exec(cE.userAgent) || [0, 0])[1] : 0,
      tabSize: null != LE.documentElement.style.tabSize ? "tab-size" : "-moz-tab-size"
    };

    function hE(EE, mE) {
      for (let XE in EE) "class" == XE && mE.class ? mE.class += " " + EE.class : "style" == XE && mE.style ? mE.style += ";" + EE.style : mE[XE] = EE[XE];
      return mE
    }
    const jE = Object.create(null);

    function zE(EE, mE, XE) {
      if (EE == mE) return !0;
      EE || (EE = jE), mE || (mE = jE);
      let uE = Object.keys(EE),
        OE = Object.keys(mE);
      if (uE.length - (XE && uE.indexOf(XE) > -1 ? 1 : 0) != OE.length - (XE && OE.indexOf(XE) > -1 ? 1 : 0)) return !1;
      for (let pE of uE)
        if (pE != XE && (-1 == OE.indexOf(pE) || EE[pE] !== mE[pE])) return !1;
      return !0
    }

    function QE(EE, mE, XE) {
      let uE = !1;
      if (mE)
        for (let OE in mE) XE && OE in XE || (uE = !0, "style" == OE ? EE.style.cssText = "" : EE.removeAttribute(OE));
      if (XE)
        for (let OE in XE) mE && mE[OE] == XE[OE] || (uE = !0, "style" == OE ? EE.style.cssText = XE[OE] : EE.setAttribute(OE, XE[OE]));
      return uE
    }

    function SE(EE) {
      let mE = Object.create(null);
      for (let XE = 0; XE < EE.attributes.length; XE++) {
        let uE = EE.attributes[XE];
        mE[uE.name] = uE.value
      }
      return mE
    }
    class iE {
      eq(EE) {
        return !1
      }
      updateDOM(EE, mE, XE) {
        return !1
      }
      compare(EE) {
        return this == EE || this.constructor == EE.constructor && this.eq(EE)
      }
      get estimatedHeight() {
        return -1
      }
      get lineBreaks() {
        return 0
      }
      ignoreEvent(EE) {
        return !0
      }
      coordsAt(EE, mE, XE) {
        return null
      }
      get isHidden() {
        return !1
      }
      get editable() {
        return !1
      }
      destroy(EE) {}
    }
    var sE = function(EE) {
      return EE[EE.Text = 0] = "Text", EE[EE.WidgetBefore = 1] = "WidgetBefore", EE[EE.WidgetAfter = 2] = "WidgetAfter", EE[EE.WidgetRange = 3] = "WidgetRange", EE
    }(sE || (sE = {}));
    class RE extends uE.F {
      constructor(EE, mE, XE, uE) {
        super(), this.startSide = EE, this.endSide = mE, this.widget = XE, this.spec = uE
      }
      get heightRelevant() {
        return !1
      }
      static mark(EE) {
        return new BE(EE)
      }
      static widget(EE) {
        let mE = Math.max(-1e4, Math.min(1e4, EE.side || 0)),
          XE = !!EE.block;
        return mE += XE && !EE.inlineOrder ? mE > 0 ? 3e8 : -4e8 : mE > 0 ? 1e8 : -1e8, new KE(EE, mE, mE, XE, EE.widget || null, !1)
      }
      static replace(EE) {
        let mE, XE, uE = !!EE.block;
        if (EE.isBlockGap) mE = -5e8, XE = 4e8;
        else {
          let {
            start: OE,
            end: pE
          } = gE(EE, uE);
          mE = (OE ? uE ? -3e8 : -1 : 5e8) - 1, XE = 1 + (pE ? uE ? 2e8 : 1 : -6e8)
        }
        return new KE(EE, mE, XE, uE, EE.widget || null, !0)
      }
      static line(EE) {
        return new fE(EE)
      }
      static set(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return uE.E.of(EE, mE)
      }
      hasHeight() {
        return !!this.widget && this.widget.estimatedHeight > -1
      }
    }
    RE.none = uE.E.empty;
    class BE extends RE {
      constructor(EE) {
        let {
          start: mE,
          end: XE
        } = gE(EE);
        super(mE ? -1 : 5e8, XE ? 1 : -6e8, null, EE), this.tagName = EE.tagName || "span", this.attrs = EE.class && EE.attributes ? hE(EE.attributes, {
          class: EE.class
        }) : EE.class ? {
          class: EE.class
        } : EE.attributes || jE
      }
      eq(EE) {
        return this == EE || EE instanceof BE && this.tagName == EE.tagName && zE(this.attrs, EE.attrs)
      }
      range(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE;
        if (EE >= mE) throw new RangeError("Mark decorations may not be empty");
        return super.range(EE, mE)
      }
    }
    BE.prototype.point = !1;
    class fE extends RE {
      constructor(EE) {
        super(-2e8, -2e8, null, EE)
      }
      eq(EE) {
        return EE instanceof fE && this.spec.class == EE.spec.class && zE(this.spec.attributes, EE.spec.attributes)
      }
      range(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE;
        if (mE != EE) throw new RangeError("Line decoration ranges must be zero-length");
        return super.range(EE, mE)
      }
    }
    fE.prototype.mapMode = uE.v.TrackBefore, fE.prototype.point = !0;
    class KE extends RE {
      constructor(EE, mE, XE, OE, pE, lE) {
        super(mE, XE, pE, EE), this.block = OE, this.isReplace = lE, this.mapMode = OE ? mE <= 0 ? uE.v.TrackBefore : uE.v.TrackAfter : uE.v.TrackDel
      }
      get type() {
        return this.startSide != this.endSide ? sE.WidgetRange : this.startSide <= 0 ? sE.WidgetBefore : sE.WidgetAfter
      }
      get heightRelevant() {
        return this.block || !!this.widget && (this.widget.estimatedHeight >= 5 || this.widget.lineBreaks > 0)
      }
      eq(EE) {
        return EE instanceof KE && (mE = this.widget, XE = EE.widget, mE == XE || !!(mE && XE && mE.compare(XE))) && this.block == EE.block && this.startSide == EE.startSide && this.endSide == EE.endSide;
        var mE, XE
      }
      range(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : EE;
        if (this.isReplace && (EE > mE || EE == mE && this.startSide > 0 && this.endSide <= 0)) throw new RangeError("Invalid range for replacement decoration");
        if (!this.isReplace && mE != EE) throw new RangeError("Widget decorations can only have zero-length ranges");
        return super.range(EE, mE)
      }
    }

    function gE(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1],
        {
          inclusiveStart: XE,
          inclusiveEnd: uE
        } = EE;
      return null == XE && (XE = EE.inclusive), null == uE && (uE = EE.inclusive), {
        start: null !== XE && void 0 !== XE ? XE : mE,
        end: null !== uE && void 0 !== uE ? uE : mE
      }
    }

    function WE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        OE = XE.length - 1;
      OE >= 0 && XE[OE] + uE >= EE ? XE[OE] = Math.max(XE[OE], mE) : XE.push(EE, mE)
    }
    KE.prototype.point = !0;
    class xE extends uE.F {
      constructor(EE, mE) {
        super(), this.tagName = EE, this.attributes = mE
      }
      eq(EE) {
        return EE == this || EE instanceof xE && this.tagName == EE.tagName && zE(this.attributes, EE.attributes)
      }
      static create(EE) {
        return new xE(EE.tagName, EE.attributes || jE)
      }
      static set(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        return uE.E.of(EE, mE)
      }
    }

    function NE(EE) {
      let mE;
      return mE = 11 == EE.nodeType ? EE.getSelection ? EE : EE.ownerDocument : EE, mE.getSelection()
    }

    function FE(EE, mE) {
      return !!mE && (EE == mE || EE.contains(1 != mE.nodeType ? mE.parentNode : mE))
    }

    function wE(EE, mE) {
      if (!mE.anchorNode) return !1;
      try {
        return FE(EE, mE.anchorNode)
      } catch (XE) {
        return !1
      }
    }

    function GE(EE) {
      return 3 == EE.nodeType ? um(EE, 0, EE.nodeValue.length).getClientRects() : 1 == EE.nodeType ? EE.getClientRects() : []
    }

    function vE(EE, mE, XE, uE) {
      return !!XE && (YE(EE, mE, XE, uE, -1) || YE(EE, mE, XE, uE, 1))
    }

    function nE(EE) {
      for (var mE = 0;; mE++)
        if (!(EE = EE.previousSibling)) return mE
    }

    function VE(EE) {
      return 1 == EE.nodeType && /^(DIV|P|LI|UL|OL|BLOCKQUOTE|DD|DT|H\d|SECTION|PRE)$/.test(EE.nodeName)
    }

    function YE(EE, mE, XE, uE, OE) {
      for (;;) {
        if (EE == XE && mE == uE) return !0;
        if (mE == (OE < 0 ? 0 : kE(EE))) {
          if ("DIV" == EE.nodeName) return !1;
          let XE = EE.parentNode;
          if (!XE || 1 != XE.nodeType) return !1;
          mE = nE(EE) + (OE < 0 ? 0 : 1), EE = XE
        } else {
          if (1 != EE.nodeType) return !1;
          if (1 == (EE = EE.childNodes[mE + (OE < 0 ? -1 : 0)]).nodeType && "false" == EE.contentEditable) return !1;
          mE = OE < 0 ? kE(EE) : 0
        }
      }
    }

    function kE(EE) {
      return 3 == EE.nodeType ? EE.nodeValue.length : EE.childNodes.length
    }

    function rE(EE, mE) {
      let XE = mE ? EE.left : EE.right;
      return {
        left: XE,
        right: XE,
        top: EE.top,
        bottom: EE.bottom
      }
    }

    function ZE(EE) {
      let mE = EE.visualViewport;
      return mE ? {
        left: 0,
        right: mE.width,
        top: 0,
        bottom: mE.height
      } : {
        left: 0,
        right: EE.innerWidth,
        top: 0,
        bottom: EE.innerHeight
      }
    }

    function dE(EE, mE) {
      let XE = mE.width / EE.offsetWidth,
        uE = mE.height / EE.offsetHeight;
      return (XE > .995 && XE < 1.005 || !isFinite(XE) || Math.abs(mE.width - EE.offsetWidth) < 1) && (XE = 1), (uE > .995 && uE < 1.005 || !isFinite(uE) || Math.abs(mE.height - EE.offsetHeight) < 1) && (uE = 1), {
        scaleX: XE,
        scaleY: uE
      }
    }

    function aE(EE) {
      let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1],
        XE = EE.ownerDocument,
        uE = null,
        OE = null;
      for (let pE = EE.parentNode; pE && (pE != XE.body && (mE && !uE || !OE));)
        if (1 == pE.nodeType) !OE && pE.scrollHeight > pE.clientHeight && (OE = pE), mE && !uE && pE.scrollWidth > pE.clientWidth && (uE = pE), pE = pE.assignedSlot || pE.parentNode;
        else {
          if (11 != pE.nodeType) break;
          pE = pE.host
        } return {
        x: uE,
        y: OE
      }
    }
    xE.prototype.startSide = xE.prototype.endSide = -1;
    class tE {
      constructor() {
        this.anchorNode = null, this.anchorOffset = 0, this.focusNode = null, this.focusOffset = 0
      }
      eq(EE) {
        return this.anchorNode == EE.anchorNode && this.anchorOffset == EE.anchorOffset && this.focusNode == EE.focusNode && this.focusOffset == EE.focusOffset
      }
      setRange(EE) {
        let {
          anchorNode: mE,
          focusNode: XE
        } = EE;
        this.set(mE, Math.min(EE.anchorOffset, mE ? kE(mE) : 0), XE, Math.min(EE.focusOffset, XE ? kE(XE) : 0))
      }
      set(EE, mE, XE, uE) {
        this.anchorNode = EE, this.anchorOffset = mE, this.focusNode = XE, this.focusOffset = uE
      }
    }
    let Em, mm = null;

    function Xm(EE) {
      if (EE.setActive) return EE.setActive();
      if (mm) return EE.focus(mm);
      let mE = [];
      for (let XE = EE; XE && (mE.push(XE, XE.scrollTop, XE.scrollLeft), XE != XE.ownerDocument); XE = XE.parentNode);
      if (EE.focus(null == mm ? {
          get preventScroll() {
            return mm = {
              preventScroll: !0
            }, !0
          }
        } : void 0), !mm) {
        mm = !1;
        for (let EE = 0; EE < mE.length;) {
          let XE = mE[EE++],
            uE = mE[EE++],
            OE = mE[EE++];
          XE.scrollTop != uE && (XE.scrollTop = uE), XE.scrollLeft != OE && (XE.scrollLeft = OE)
        }
      }
    }

    function um(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE,
        uE = Em || (Em = document.createRange());
      return uE.setEnd(EE, XE), uE.setStart(EE, mE), uE
    }

    function Om(EE, mE, XE, uE) {
      let OE = {
        key: mE,
        code: mE,
        keyCode: XE,
        which: XE,
        cancelable: !0
      };
      uE && ({
        altKey: OE.altKey,
        ctrlKey: OE.ctrlKey,
        shiftKey: OE.shiftKey,
        metaKey: OE.metaKey
      } = uE);
      let pE = new KeyboardEvent("keydown", OE);
      pE.synthetic = !0, EE.dispatchEvent(pE);
      let lE = new KeyboardEvent("keyup", OE);
      return lE.synthetic = !0, EE.dispatchEvent(lE), pE.defaultPrevented || lE.defaultPrevented
    }

    function pm(EE) {
      return EE instanceof Window ? EE.pageYOffset > Math.max(0, EE.document.documentElement.scrollHeight - EE.innerHeight - 4) : EE.scrollTop > Math.max(1, EE.scrollHeight - EE.clientHeight - 4)
    }

    function lm(EE, mE) {
      for (let XE = EE, uE = mE;;) {
        if (3 == XE.nodeType && uE > 0) return {
          node: XE,
          offset: uE
        };
        if (1 == XE.nodeType && uE > 0) {
          if ("false" == XE.contentEditable) return null;
          XE = XE.childNodes[uE - 1], uE = kE(XE)
        } else {
          if (!XE.parentNode || VE(XE)) return null;
          uE = nE(XE), XE = XE.parentNode
        }
      }
    }

    function Um(EE, mE) {
      for (let XE = EE, uE = mE;;) {
        if (3 == XE.nodeType && uE < XE.nodeValue.length) return {
          node: XE,
          offset: uE
        };
        if (1 == XE.nodeType && uE < XE.childNodes.length) {
          if ("false" == XE.contentEditable) return null;
          XE = XE.childNodes[uE], uE = 0
        } else {
          if (!XE.parentNode || VE(XE)) return null;
          uE = nE(XE) + 1, XE = XE.parentNode
        }
      }
    }
    HE.safari && HE.safari_version >= 26 && (mm = !1);
    class Dm {
      constructor(EE, mE) {
        let XE = !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2];
        this.node = EE, this.offset = mE, this.precise = XE
      }
      static before(EE, mE) {
        return new Dm(EE.parentNode, nE(EE), mE)
      }
      static after(EE, mE) {
        return new Dm(EE.parentNode, nE(EE) + 1, mE)
      }
    }
    var qm = function(EE) {
      return EE[EE.LTR = 0] = "LTR", EE[EE.RTL = 1] = "RTL", EE
    }(qm || (qm = {}));
    const Cm = qm.LTR,
      Im = qm.RTL;

    function cm(EE) {
      let mE = [];
      for (let XE = 0; XE < EE.length; XE++) mE.push(1 << +EE[XE]);
      return mE
    }
    const Lm = cm("88888888888888888888888888888888888666888888787833333333337888888000000000000000000000000008888880000000000000000000000000088888888888888888888888888888888888887866668888088888663380888308888800000000000000000000000800000000000000000000000000000008"),
      Mm = cm("4444448826627288999999999992222222222222222222222222222222222222222222222229999999999999999999994444444444644222822222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222222999999949999999229989999223333333333"),
      em = Object.create(null),
      Am = [];
    for (let Bl of ["()", "[]", "{}"]) {
      let EE = Bl.charCodeAt(0),
        mE = Bl.charCodeAt(1);
      em[EE] = mE, em[mE] = -EE
    }

    function Pm(EE) {
      return EE <= 247 ? Lm[EE] : 1424 <= EE && EE <= 1524 ? 2 : 1536 <= EE && EE <= 1785 ? Mm[EE - 1536] : 1774 <= EE && EE <= 2220 ? 4 : 8192 <= EE && EE <= 8204 ? 256 : 64336 <= EE && EE <= 65023 ? 4 : 1
    }
    const om = /[\u0590-\u05f4\u0600-\u06ff\u0700-\u08ac\ufb50-\ufdff]/;
    class Jm {
      get dir() {
        return this.level % 2 ? Im : Cm
      }
      constructor(EE, mE, XE) {
        this.from = EE, this.to = mE, this.level = XE
      }
      side(EE, mE) {
        return this.dir == mE == EE ? this.to : this.from
      }
      forward(EE, mE) {
        return EE == (this.dir == mE)
      }
      static find(EE, mE, XE, uE) {
        let OE = -1;
        for (let pE = 0; pE < EE.length; pE++) {
          let lE = EE[pE];
          if (lE.from <= mE && lE.to >= mE) {
            if (lE.level == XE) return pE;
            (OE < 0 || (0 != uE ? uE < 0 ? lE.from < mE : lE.to > mE : EE[OE].level > lE.level)) && (OE = pE)
          }
        }
        if (OE < 0) throw new RangeError("Index out of range");
        return OE
      }
    }

    function Tm(EE, mE) {
      if (EE.length != mE.length) return !1;
      for (let XE = 0; XE < EE.length; XE++) {
        let uE = EE[XE],
          OE = mE[XE];
        if (uE.from != OE.from || uE.to != OE.to || uE.direction != OE.direction || !Tm(uE.inner, OE.inner)) return !1
      }
      return !0
    }
    const ym = [];

    function bm(EE, mE, XE, uE, OE, pE, lE) {
      let UE = uE % 2 ? 2 : 1;
      if (uE % 2 == OE % 2)
        for (let DE = mE, qE = 0; DE < XE;) {
          let mE = !0,
            CE = !1;
          if (qE == pE.length || DE < pE[qE].from) {
            let EE = ym[DE];
            EE != UE && (mE = !1, CE = 16 == EE)
          }
          let IE = mE || 1 != UE ? null : [],
            cE = mE ? uE : uE + 1,
            LE = DE;
          EE: for (;;)
            if (qE < pE.length && LE == pE[qE].from) {
              if (CE) break EE;
              let ME = pE[qE];
              if (!mE)
                for (let EE = ME.to, mE = qE + 1;;) {
                  if (EE == XE) break EE;
                  if (!(mE < pE.length && pE[mE].from == EE)) {
                    if (ym[EE] == UE) break EE;
                    break
                  }
                  EE = pE[mE++].to
                }
              if (qE++, IE) IE.push(ME);
              else {
                ME.from > DE && lE.push(new Jm(DE, ME.from, cE)), Hm(EE, ME.direction == Cm != !(cE % 2) ? uE + 1 : uE, OE, ME.inner, ME.from, ME.to, lE), DE = ME.to
              }
              LE = ME.to
            } else {
              if (LE == XE || (mE ? ym[LE] != UE : ym[LE] == UE)) break;
              LE++
            } IE ? bm(EE, DE, LE, uE + 1, OE, IE, lE) : DE < LE && lE.push(new Jm(DE, LE, cE)), DE = LE
        } else
          for (let DE = XE, qE = pE.length; DE > mE;) {
            let XE = !0,
              CE = !1;
            if (!qE || DE > pE[qE - 1].to) {
              let EE = ym[DE - 1];
              EE != UE && (XE = !1, CE = 16 == EE)
            }
            let IE = XE || 1 != UE ? null : [],
              cE = XE ? uE : uE + 1,
              LE = DE;
            EE: for (;;)
              if (qE && LE == pE[qE - 1].to) {
                if (CE) break EE;
                let ME = pE[--qE];
                if (!XE)
                  for (let EE = ME.from, XE = qE;;) {
                    if (EE == mE) break EE;
                    if (!XE || pE[XE - 1].to != EE) {
                      if (ym[EE - 1] == UE) break EE;
                      break
                    }
                    EE = pE[--XE].from
                  }
                if (IE) IE.push(ME);
                else {
                  ME.to < DE && lE.push(new Jm(ME.to, DE, cE)), Hm(EE, ME.direction == Cm != !(cE % 2) ? uE + 1 : uE, OE, ME.inner, ME.from, ME.to, lE), DE = ME.from
                }
                LE = ME.from
              } else {
                if (LE == mE || (XE ? ym[LE - 1] != UE : ym[LE - 1] == UE)) break;
                LE--
              } IE ? bm(EE, LE, DE, uE + 1, OE, IE, lE) : LE < DE && lE.push(new Jm(LE, DE, cE)), DE = LE
          }
    }

    function Hm(EE, mE, XE, uE, OE, pE, lE) {
      let UE = mE % 2 ? 2 : 1;
      ! function(EE, mE, XE, uE, OE) {
        for (let pE = 0; pE <= uE.length; pE++) {
          let lE = pE ? uE[pE - 1].to : mE,
            UE = pE < uE.length ? uE[pE].from : XE,
            DE = pE ? 256 : OE;
          for (let mE = lE, XE = DE, uE = DE; mE < UE; mE++) {
            let OE = Pm(EE.charCodeAt(mE));
            512 == OE ? OE = XE : 8 == OE && 4 == uE && (OE = 16), ym[mE] = 4 == OE ? 2 : OE, 7 & OE && (uE = OE), XE = OE
          }
          for (let EE = lE, mE = DE, uE = DE; EE < UE; EE++) {
            let OE = ym[EE];
            if (128 == OE) EE < UE - 1 && mE == ym[EE + 1] && 24 & mE ? OE = ym[EE] = mE : ym[EE] = 256;
            else if (64 == OE) {
              let OE = EE + 1;
              for (; OE < UE && 64 == ym[OE];) OE++;
              let pE = EE && 8 == mE || OE < XE && 8 == ym[OE] ? 1 == uE ? 1 : 8 : 256;
              for (let mE = EE; mE < OE; mE++) ym[mE] = pE;
              EE = OE - 1
            } else 8 == OE && 1 == uE && (ym[EE] = 1);
            mE = OE, 7 & OE && (uE = OE)
          }
        }
      }(EE, OE, pE, uE, UE),
      function(EE, mE, XE, uE, OE) {
        let pE = 1 == OE ? 2 : 1;
        for (let lE = 0, UE = 0, DE = 0; lE <= uE.length; lE++) {
          let qE = lE ? uE[lE - 1].to : mE,
            CE = lE < uE.length ? uE[lE].from : XE;
          for (let mE, XE, uE, lE = qE; lE < CE; lE++)
            if (XE = em[mE = EE.charCodeAt(lE)])
              if (XE < 0) {
                for (let EE = UE - 3; EE >= 0; EE -= 3)
                  if (Am[EE + 1] == -XE) {
                    let mE = Am[EE + 2],
                      XE = 2 & mE ? OE : 4 & mE ? 1 & mE ? pE : OE : 0;
                    XE && (ym[lE] = ym[Am[EE]] = XE), UE = EE;
                    break
                  }
              } else {
                if (189 == Am.length) break;
                Am[UE++] = lE, Am[UE++] = mE, Am[UE++] = DE
              }
          else if (2 == (uE = ym[lE]) || 1 == uE) {
            let EE = uE == OE;
            DE = EE ? 0 : 1;
            for (let mE = UE - 3; mE >= 0; mE -= 3) {
              let XE = Am[mE + 2];
              if (2 & XE) break;
              if (EE) Am[mE + 2] |= 2;
              else {
                if (4 & XE) break;
                Am[mE + 2] |= 4
              }
            }
          }
        }
      }(EE, OE, pE, uE, UE),
      function(EE, mE, XE, uE) {
        for (let OE = 0, pE = uE; OE <= XE.length; OE++) {
          let lE = OE ? XE[OE - 1].to : EE,
            UE = OE < XE.length ? XE[OE].from : mE;
          for (let DE = lE; DE < UE;) {
            let lE = ym[DE];
            if (256 == lE) {
              let lE = DE + 1;
              for (;;)
                if (lE == UE) {
                  if (OE == XE.length) break;
                  lE = XE[OE++].to, UE = OE < XE.length ? XE[OE].from : mE
                } else {
                  if (256 != ym[lE]) break;
                  lE++
                } let qE = 1 == pE,
                CE = qE == (1 == (lE < mE ? ym[lE] : uE)) ? qE ? 1 : 2 : uE;
              for (let mE = lE, uE = OE, pE = uE ? XE[uE - 1].to : EE; mE > DE;) mE == pE && (mE = XE[--uE].from, pE = uE ? XE[uE - 1].to : EE), ym[--mE] = CE;
              DE = lE
            } else pE = lE, DE++
          }
        }
      }(OE, pE, uE, UE), bm(EE, OE, pE, mE, XE, uE, lE)
    }

    function hm(EE, mE, XE) {
      if (!EE) return [new Jm(0, 0, mE == Im ? 1 : 0)];
      if (mE == Cm && !XE.length && !om.test(EE)) return jm(EE.length);
      if (XE.length)
        for (; EE.length > ym.length;) ym[ym.length] = 256;
      let uE = [],
        OE = mE == Cm ? 0 : 1;
      return Hm(EE, OE, OE, XE, 0, EE.length, uE), uE
    }

    function jm(EE) {
      return [new Jm(0, EE, 0)]
    }
    let zm = "";

    function Qm(EE, mE, XE, OE, pE) {
      var lE;
      let UE = OE.head - EE.from,
        DE = Jm.find(mE, UE, null !== (lE = OE.bidiLevel) && void 0 !== lE ? lE : -1, OE.assoc),
        qE = mE[DE],
        CE = qE.side(pE, XE);
      if (UE == CE) {
        let EE = DE += pE ? 1 : -1;
        if (EE < 0 || EE >= mE.length) return null;
        qE = mE[DE = EE], UE = qE.side(!pE, XE), CE = qE.side(pE, XE)
      }
      let IE = (0, uE.V)(EE.text, UE, qE.forward(pE, XE));
      (IE < qE.from || IE > qE.to) && (IE = CE), zm = EE.text.slice(Math.min(UE, IE), Math.max(UE, IE));
      let cE = DE == (pE ? mE.length - 1 : 0) ? null : mE[DE + (pE ? 1 : -1)];
      return cE && IE == CE && cE.level + (pE ? 0 : 1) < qE.level ? uE.m.cursor(cE.side(!pE, XE) + EE.from, cE.forward(pE, XE) ? 1 : -1, cE.level) : uE.m.cursor(IE + EE.from, qE.forward(pE, XE) ? -1 : 1, qE.level)
    }

    function Sm(EE, mE, XE) {
      for (let uE = mE; uE < XE; uE++) {
        let mE = Pm(EE.charCodeAt(uE));
        if (1 == mE) return Cm;
        if (2 == mE || 4 == mE) return Im
      }
      return Cm
    }
    const im = uE.s.define(),
      sm = uE.s.define(),
      Rm = uE.s.define(),
      Bm = uE.s.define(),
      fm = uE.s.define(),
      Km = uE.s.define(),
      gm = uE.s.define(),
      Wm = uE.s.define(),
      xm = uE.s.define(),
      Nm = uE.s.define({
        combine: EE => EE.some((EE => EE))
      }),
      Fm = uE.s.define({
        combine: EE => EE.some((EE => EE))
      }),
      wm = uE.s.define();
    class Gm {
      constructor(EE, mE, XE, uE, OE) {
        let pE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.range = EE, this.y = mE, this.x = XE, this.yMargin = uE, this.xMargin = OE, this.isSnapshot = pE
      }
      map(EE) {
        return EE.empty ? this : new Gm(this.range.map(EE), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
      clip(EE) {
        return this.range.to <= EE.doc.length ? this : new Gm(uE.m.cursor(EE.doc.length), this.y, this.x, this.yMargin, this.xMargin, this.isSnapshot)
      }
    }
    const nm = uE.H.define({
        map: (EE, mE) => EE.map(mE)
      }),
      Vm = uE.H.define();

    function Ym(EE, mE, XE) {
      let uE = EE.facet(Bm);
      uE.length ? uE[0](mE) : window.onerror && window.onerror(String(mE), XE, void 0, void 0, mE) || (XE ? console.error(XE + ":", mE) : console.error(mE))
    }
    const km = uE.s.define({
      combine: EE => !EE.length || EE[0]
    });
    let rm = 0;
    const Zm = uE.s.define({
      combine: EE => EE.filter(((mE, XE) => {
        for (let uE = 0; uE < XE; uE++)
          if (EE[uE].plugin == mE.plugin) return !1;
        return !0
      }))
    });
    class dm {
      constructor(EE, mE, XE, uE, OE) {
        this.id = EE, this.create = mE, this.domEventHandlers = XE, this.domEventObservers = uE, this.baseExtensions = OE(this), this.extension = this.baseExtensions.concat(Zm.of({
          plugin: this,
          arg: void 0
        }))
      }
      of(EE) {
        return this.baseExtensions.concat(Zm.of({
          plugin: this,
          arg: EE
        }))
      }
      static define(EE, mE) {
        const {
          eventHandlers: XE,
          eventObservers: uE,
          provide: OE,
          DX: pE
        } = mE || {};
        return new dm(rm++, EE, XE, uE, (EE => {
          let mE = [];
          return pE && mE.push(mX.of((mE => {
            let XE = mE.plugin(EE);
            return XE ? pE(XE) : RE.none
          }))), OE && mE.push(OE(EE)), mE
        }))
      }
      static fromClass(EE, mE) {
        return dm.define(((mE, XE) => new EE(mE, XE)), mE)
      }
    }
    class am {
      constructor(EE) {
        this.spec = EE, this.mustUpdate = null, this.value = null
      }
      get plugin() {
        return this.spec && this.spec.plugin
      }
      update(EE) {
        if (this.value) {
          if (this.mustUpdate) {
            let EE = this.mustUpdate;
            if (this.mustUpdate = null, this.value.update) try {
              this.value.update(EE)
            } catch (mE) {
              if (Ym(EE.state, mE, "CodeMirror plugin crashed"), this.value.destroy) try {
                this.value.destroy()
              } catch (XE) {}
              this.deactivate()
            }
          }
        } else if (this.spec) try {
          this.value = this.spec.plugin.create(EE, this.spec.arg)
        } catch (mE) {
          Ym(EE.state, mE, "CodeMirror plugin crashed"), this.deactivate()
        }
        return this
      }
      destroy(EE) {
        var mE;
        if (null === (mE = this.value) || void 0 === mE ? void 0 : mE.destroy) try {
          this.value.destroy()
        } catch (XE) {
          Ym(EE.state, XE, "CodeMirror plugin crashed")
        }
      }
      deactivate() {
        this.spec = this.value = null
      }
    }
    const tm = uE.s.define(),
      EX = uE.s.define(),
      mX = uE.s.define(),
      XX = uE.s.define(),
      uX = uE.s.define(),
      OX = uE.s.define(),
      pX = uE.s.define();

    function lX(EE, mE) {
      let XE = EE.state.facet(pX);
      if (!XE.length) return XE;
      let OE = XE.map((mE => mE instanceof Function ? mE(EE) : mE)),
        pE = [];
      return uE.E.spans(OE, mE.from, mE.to, {
        point() {},
        span(EE, XE, uE, OE) {
          let lE = EE - mE.from,
            UE = XE - mE.from,
            DE = pE;
          for (let pE = uE.length - 1; pE >= 0; pE--, OE--) {
            let EE, XE = uE[pE].spec.bidiIsolate;
            if (null == XE && (XE = Sm(mE.text, lE, UE)), OE > 0 && DE.length && (EE = DE[DE.length - 1]).to == lE && EE.direction == XE) EE.to = UE, DE = EE.inner;
            else {
              let EE = {
                from: lE,
                to: UE,
                direction: XE,
                inner: []
              };
              DE.push(EE), DE = EE.inner
            }
          }
        }
      }), pE
    }
    const UX = uE.s.define();

    function DX(EE) {
      let mE = 0,
        XE = 0,
        uE = 0,
        OE = 0;
      for (let pE of EE.state.facet(UX)) {
        let lE = pE(EE);
        lE && (null != lE.left && (mE = Math.max(mE, lE.left)), null != lE.right && (XE = Math.max(XE, lE.right)), null != lE.top && (uE = Math.max(uE, lE.top)), null != lE.bottom && (OE = Math.max(OE, lE.bottom)))
      }
      return {
        left: mE,
        right: XE,
        top: uE,
        bottom: OE
      }
    }
    const qX = uE.s.define();
    class CX {
      constructor(EE, mE, XE, uE) {
        this.fromA = EE, this.toA = mE, this.fromB = XE, this.toB = uE
      }
      join(EE) {
        return new CX(Math.min(this.fromA, EE.fromA), Math.max(this.toA, EE.toA), Math.min(this.fromB, EE.fromB), Math.max(this.toB, EE.toB))
      }
      addToSet(EE) {
        let mE = EE.length,
          XE = this;
        for (; mE > 0; mE--) {
          let uE = EE[mE - 1];
          if (!(uE.fromA > XE.toA)) {
            if (uE.toA < XE.fromA) break;
            XE = XE.join(uE), EE.splice(mE - 1, 1)
          }
        }
        return EE.splice(mE, 0, XE), EE
      }
      static extendWithRanges(EE, mE) {
        if (0 == mE.length) return EE;
        let XE = [];
        for (let uE = 0, OE = 0, pE = 0;;) {
          let lE = uE < EE.length ? EE[uE].fromB : 1e9,
            UE = OE < mE.length ? mE[OE] : 1e9,
            DE = Math.min(lE, UE);
          if (1e9 == DE) break;
          let qE = DE + pE,
            CE = DE,
            IE = qE;
          for (;;)
            if (OE < mE.length && mE[OE] <= CE) {
              let XE = mE[OE + 1];
              OE += 2, CE = Math.max(CE, XE);
              for (let mE = uE; mE < EE.length && EE[mE].fromB <= CE; mE++) pE = EE[mE].toA - EE[mE].toB;
              IE = Math.max(IE, XE + pE)
            } else {
              if (!(uE < EE.length && EE[uE].fromB <= CE)) break;
              {
                let mE = EE[uE++];
                CE = Math.max(CE, mE.toB), IE = Math.max(IE, mE.toA), pE = mE.toA - mE.toB
              }
            } XE.push(new CX(qE, IE, DE, CE))
        }
        return XE
      }
    }
    class IX {
      constructor(EE, mE, XE) {
        this.view = EE, this.state = mE, this.transactions = XE, this.flags = 0, this.startState = EE.state, this.changes = uE.ChangeSet.empty(this.startState.doc.length);
        for (let uE of XE) this.changes = this.changes.compose(uE.changes);
        let OE = [];
        this.changes.iterChangedRanges(((EE, mE, XE, uE) => OE.push(new CX(EE, mE, XE, uE)))), this.changedRanges = OE
      }
      static create(EE, mE, XE) {
        return new IX(EE, mE, XE)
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
        return this.transactions.some((EE => EE.selection))
      }
      get empty() {
        return 0 == this.flags && 0 == this.transactions.length
      }
    }
    const cX = [];
    class LX {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        this.dom = EE, this.length = mE, this.flags = XE, this.parent = null, EE.cmTile = this
      }
      get breakAfter() {
        return 1 & this.flags
      }
      get children() {
        return cX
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
      sync(EE) {
        if (this.flags |= 2, 4 & this.flags) {
          this.flags &= -5;
          let EE = this.domAttrs;
          EE && function(EE, mE) {
            for (let XE = EE.attributes.length - 1; XE >= 0; XE--) {
              let uE = EE.attributes[XE].name;
              null == mE[uE] && EE.removeAttribute(uE)
            }
            for (let XE in mE) {
              let uE = mE[XE];
              "style" == XE ? EE.style.cssText = uE : EE.getAttribute(XE) != uE && EE.setAttribute(XE, uE)
            }
          }(this.dom, EE)
        }
      }
      toString() {
        return this.constructor.name + (this.children.length ? `(${this.children})` : "") + (this.breakAfter ? "#" : "")
      }
      destroy() {
        this.parent = null
      }
      setDOM(EE) {
        this.dom = EE, EE.cmTile = this
      }
      get posAtStart() {
        return this.parent ? this.parent.posBefore(this) : 0
      }
      get posAtEnd() {
        return this.posAtStart + this.length
      }
      posBefore(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.posAtStart;
        for (let XE of this.children) {
          if (XE == EE) return mE;
          mE += XE.length + XE.breakAfter
        }
        throw new RangeError("Invalid child in posBefore")
      }
      posAfter(EE) {
        return this.posBefore(EE) + EE.length
      }
      covers(EE) {
        return !0
      }
      coordsIn(EE, mE) {
        return null
      }
      domPosFor(EE, mE) {
        let XE = nE(this.dom),
          uE = this.length ? EE > 0 : mE > 0;
        return new Dm(this.parent.dom, XE + (uE ? 1 : 0), 0 == EE || EE == this.length)
      }
      markDirty(EE) {
        this.flags &= -3, EE && (this.flags |= 4), this.parent && 2 & this.parent.flags && this.parent.markDirty(!1)
      }
      get overrideDOMText() {
        return null
      }
      get root() {
        for (let EE = this; EE; EE = EE.parent)
          if (EE instanceof AX) return EE;
        return null
      }
      static get(EE) {
        return EE.cmTile
      }
    }
    class MX extends LX {
      constructor(EE) {
        super(EE, 0), this._children = []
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
      append(EE) {
        this.children.push(EE), EE.parent = this
      }
      sync(EE) {
        if (2 & this.flags) return;
        super.sync(EE);
        let mE, XE = this.dom,
          uE = null,
          OE = (null === EE || void 0 === EE ? void 0 : EE.node) == XE ? EE : null,
          pE = 0;
        for (let lE of this.children) {
          if (lE.sync(EE), pE += lE.length + lE.breakAfter, mE = uE ? uE.nextSibling : XE.firstChild, OE && mE != lE.dom && (OE.written = !0), lE.dom.parentNode == XE)
            for (; mE && mE != lE.dom;) mE = eX(mE);
          else XE.insertBefore(lE.dom, mE);
          uE = lE.dom
        }
        for (mE = uE ? uE.nextSibling : XE.firstChild, OE && mE && (OE.written = !0); mE;) mE = eX(mE);
        this.length = pE
      }
    }

    function eX(EE) {
      let mE = EE.nextSibling;
      return EE.parentNode.removeChild(EE), mE
    }
    class AX extends MX {
      constructor(EE, mE) {
        super(mE), this.view = EE
      }
      owns(EE) {
        for (; EE; EE = EE.parent)
          if (EE == this) return !0;
        return !1
      }
      isBlock() {
        return !0
      }
      nearest(EE) {
        for (;;) {
          if (!EE) return null;
          let mE = LX.get(EE);
          if (mE && this.owns(mE)) return mE;
          EE = EE.parentNode
        }
      }
      blockTiles(EE) {
        for (let mE = [], XE = this, uE = 0, OE = 0;;)
          if (uE == XE.children.length) {
            if (!mE.length) return;
            XE = XE.parent, XE.breakAfter && OE++, uE = mE.pop()
          } else {
            let pE = XE.children[uE++];
            if (pE instanceof PX) mE.push(uE), XE = pE, uE = 0;
            else {
              let mE = OE + pE.length,
                XE = EE(pE, OE);
              if (void 0 !== XE) return XE;
              OE = mE + pE.breakAfter
            }
          }
      }
      resolveBlock(EE, mE) {
        let XE, uE, OE = -1,
          pE = -1;
        if (this.blockTiles(((lE, UE) => {
            let DE = UE + lE.length;
            if (EE >= UE && EE <= DE) {
              if (lE.isWidget() && mE >= -1 && mE <= 1) {
                if (32 & lE.flags) return !0;
                16 & lE.flags && (XE = void 0)
              }(UE < EE || EE == DE && (mE < -1 ? lE.length : lE.covers(1))) && (!XE || !lE.isWidget() && XE.isWidget()) && (XE = lE, OE = EE - UE), (DE > EE || EE == UE && (mE > 1 ? lE.length : lE.covers(-1))) && (!uE || !lE.isWidget() && uE.isWidget()) && (uE = lE, pE = EE - UE)
            }
          })), !XE && !uE) throw new Error("No tile at position " + EE);
        return XE && mE < 0 || !uE ? {
          tile: XE,
          offset: OE
        } : {
          tile: uE,
          offset: pE
        }
      }
    }
    class PX extends MX {
      constructor(EE, mE) {
        super(EE), this.wrapper = mE
      }
      isBlock() {
        return !0
      }
      covers(EE) {
        return !!this.children.length && (EE < 0 ? this.children[0].covers(-1) : this.lastChild.covers(1))
      }
      get domAttrs() {
        return this.wrapper.attributes
      }
      static of (EE, mE) {
        let XE = new PX(mE || document.createElement(EE.tagName), EE);
        return mE || (XE.flags |= 4), XE
      }
    }
    class oX extends MX {
      constructor(EE, mE) {
        super(EE), this.attrs = mE
      }
      isLine() {
        return !0
      }
      static start(EE, mE, XE) {
        let uE = new oX(mE || document.createElement("div"), EE);
        return mE && XE || (uE.flags |= 4), uE
      }
      get domAttrs() {
        return this.attrs
      }
      resolveInline(EE, mE, XE) {
        let uE = null,
          OE = -1,
          pE = null,
          lE = -1;
        ! function EE(UE, DE) {
          for (let qE = 0, CE = 0; qE < UE.children.length && CE <= DE; qE++) {
            let IE = UE.children[qE],
              cE = CE + IE.length;
            cE >= DE && (IE.isComposite() ? EE(IE, DE - CE) : (!pE || pE.isHidden && (mE > 0 || XE && JX(pE, IE))) && (cE > DE || 32 & IE.flags) ? (pE = IE, lE = DE - CE) : (CE < DE || 16 & IE.flags && !IE.isHidden) && (uE = IE, OE = DE - CE)), CE = cE
          }
        }(this, EE);
        let UE = (mE < 0 ? uE : pE) || uE || pE;
        return UE ? {
          tile: UE,
          offset: UE == uE ? OE : lE
        } : null
      }
      coordsIn(EE, mE) {
        let XE = this.resolveInline(EE, mE, !0);
        return XE ? XE.tile.coordsIn(Math.max(0, XE.offset), mE) : function(EE) {
          let mE = EE.dom.lastChild;
          if (!mE) return EE.dom.getBoundingClientRect();
          let XE = GE(mE);
          return XE[XE.length - 1] || null
        }(this)
      }
      domIn(EE, mE) {
        let XE = this.resolveInline(EE, mE);
        if (XE) {
          let {
            tile: EE,
            offset: uE
          } = XE;
          if (this.dom.contains(EE.dom)) return EE.isText() ? new Dm(EE.dom, Math.min(EE.dom.nodeValue.length, uE)) : EE.domPosFor(uE, 16 & EE.flags ? 1 : 32 & EE.flags ? -1 : mE);
          let OE = XE.tile.parent,
            pE = !1;
          for (let mE of OE.children) {
            if (pE) return new Dm(mE.dom, 0);
            mE == XE.tile && (pE = !0)
          }
        }
        return new Dm(this.dom, 0)
      }
    }

    function JX(EE, mE) {
      let XE = EE.coordsIn(0, 1),
        uE = mE.coordsIn(0, 1);
      return XE && uE && uE.top < XE.bottom
    }
    class TX extends MX {
      constructor(EE, mE) {
        super(EE), this.mark = mE
      }
      get domAttrs() {
        return this.mark.attrs
      }
      static of (EE, mE) {
        let XE = new TX(mE || document.createElement(EE.tagName), EE);
        return mE || (XE.flags |= 4), XE
      }
    }
    class yX extends LX {
      constructor(EE, mE) {
        super(EE, mE.length), this.text = mE
      }
      sync(EE) {
        2 & this.flags || (super.sync(EE), this.dom.nodeValue != this.text && (EE && EE.node == this.dom && (EE.written = !0), this.dom.nodeValue = this.text))
      }
      isText() {
        return !0
      }
      toString() {
        return JSON.stringify(this.text)
      }
      coordsIn(EE, mE) {
        let XE = this.dom.nodeValue.length;
        EE > XE && (EE = XE);
        let uE = EE,
          OE = EE,
          pE = 0;
        0 == EE && mE < 0 || EE == XE && mE >= 0 ? HE.chrome || HE.gecko || (EE ? (uE--, pE = 1) : OE < XE && (OE++, pE = -1)) : mE < 0 ? uE-- : OE < XE && OE++;
        let lE = um(this.dom, uE, OE).getClientRects();
        if (!lE.length) return null;
        let UE = lE[(pE ? pE < 0 : mE >= 0) ? 0 : lE.length - 1];
        return HE.safari && !pE && 0 == UE.width && (UE = Array.prototype.find.call(lE, (EE => EE.width)) || UE), pE ? rE(UE, pE < 0) : UE || null
      }
      static of (EE, mE) {
        let XE = new yX(mE || document.createTextNode(EE), EE);
        return mE || (XE.flags |= 2), XE
      }
    }
    class bX extends LX {
      constructor(EE, mE, XE, uE) {
        super(EE, mE, uE), this.widget = XE
      }
      isWidget() {
        return !0
      }
      get isHidden() {
        return this.widget.isHidden
      }
      covers(EE) {
        return !(48 & this.flags) && (this.flags & (EE < 0 ? 64 : 128)) > 0
      }
      coordsIn(EE, mE) {
        return this.coordsInWidget(EE, mE, !1)
      }
      coordsInWidget(EE, mE, XE) {
        let uE = this.widget.coordsAt(this.dom, EE, mE);
        if (uE) return uE;
        if (XE) return rE(this.dom.getBoundingClientRect(), this.length ? 0 == EE : mE <= 0);
        {
          let mE = this.dom.getClientRects(),
            XE = null;
          if (!mE.length) return null;
          let uE = !!(16 & this.flags) || !(32 & this.flags) && EE > 0;
          for (let OE = uE ? mE.length - 1 : 0; XE = mE[OE], !(EE > 0 ? 0 == OE : OE == mE.length - 1 || XE.top < XE.bottom); OE += uE ? -1 : 1);
          return rE(XE, !uE)
        }
      }
      get overrideDOMText() {
        if (!this.length) return uE.L.empty;
        let {
          root: EE
        } = this;
        if (!EE) return uE.L.empty;
        let mE = this.posAtStart;
        return EE.view.state.doc.slice(mE, mE + this.length)
      }
      destroy() {
        super.destroy(), this.widget.destroy(this.dom)
      }
      static of (EE, mE, XE, uE, OE) {
        return OE || (OE = EE.toDOM(mE), EE.editable || (OE.contentEditable = "false")), new bX(OE, XE, EE, uE)
      }
    }
    class HX extends LX {
      constructor(EE) {
        let mE = document.createElement("img");
        mE.className = "cm-widgetBuffer", mE.setAttribute("aria-hidden", "true"), super(mE, 0, EE)
      }
      get isHidden() {
        return !0
      }
      get overrideDOMText() {
        return uE.L.empty
      }
      coordsIn(EE) {
        return this.dom.getBoundingClientRect()
      }
    }
    class hX {
      constructor(EE) {
        this.index = 0, this.beforeBreak = !1, this.parents = [], this.tile = EE
      }
      advance(EE, mE, XE) {
        let {
          tile: uE,
          index: OE,
          beforeBreak: pE,
          parents: lE
        } = this;
        for (; EE || mE > 0;)
          if (uE.isComposite())
            if (pE) {
              if (!EE) break;
              XE && XE.break(), EE--, pE = !1
            } else if (OE == uE.children.length) {
          if (!EE && !lE.length) break;
          XE && XE.leave(uE), pE = !!uE.breakAfter, ({
            tile: uE,
            index: OE
          } = lE.pop()), OE++
        } else {
          let UE = uE.children[OE],
            DE = UE.breakAfter;
          !(mE > 0 ? UE.length <= EE : UE.length < EE) || XE && !1 === XE.skip(UE, 0, UE.length) && UE.isComposite ? (lE.push({
            tile: uE,
            index: OE
          }), uE = UE, OE = 0, XE && UE.isComposite() && XE.enter(UE)) : (pE = !!DE, OE++, EE -= UE.length)
        } else if (OE == uE.length) pE = !!uE.breakAfter, ({
          tile: uE,
          index: OE
        } = lE.pop()), OE++;
        else {
          if (!EE) break;
          {
            let mE = Math.min(EE, uE.length - OE);
            XE && XE.skip(uE, OE, OE + mE), EE -= mE, OE += mE
          }
        }
        return this.tile = uE, this.index = OE, this.beforeBreak = pE, this
      }
      get root() {
        return this.parents.length ? this.parents[0].tile : this.tile
      }
    }
    class jX {
      constructor(EE, mE, XE, uE) {
        this.from = EE, this.to = mE, this.wrapper = XE, this.rank = uE
      }
    }
    class zX {
      constructor(EE, mE, XE) {
        this.cache = EE, this.root = mE, this.blockWrappers = XE, this.curLine = null, this.lastBlock = null, this.afterWidget = null, this.pos = 0, this.wrappers = [], this.wrapperPos = 0
      }
      addText(EE, mE, XE, uE) {
        var OE;
        this.flushBuffer();
        let pE = this.ensureMarks(mE, XE),
          lE = pE.lastChild;
        if (lE && lE.isText() && !(8 & lE.flags) && lE.length + EE.length < 512) {
          this.cache.reused.set(lE, 2), (pE.children[pE.children.length - 1] = new yX(lE.dom, lE.text + EE)).parent = pE
        } else pE.append(uE || yX.of(EE, null === (OE = this.cache.find(yX)) || void 0 === OE ? void 0 : OE.dom));
        this.pos += EE.length, this.afterWidget = null
      }
      addComposition(EE, mE) {
        let XE = this.curLine;
        XE.dom != mE.line.dom && (XE.setDOM(this.cache.reused.has(mE.line) ? fX(mE.line.dom) : mE.line.dom), this.cache.reused.set(mE.line, 2));
        let uE = XE;
        for (let lE = mE.marks.length - 1; lE >= 0; lE--) {
          let EE = mE.marks[lE],
            XE = uE.lastChild;
          if (XE instanceof TX && XE.mark.eq(EE.mark)) XE.dom != EE.dom && XE.setDOM(fX(EE.dom)), uE = XE;
          else {
            if (this.cache.reused.get(EE)) {
              let mE = LX.get(EE.dom);
              mE && mE.setDOM(fX(EE.dom))
            }
            let mE = TX.of(EE.mark, EE.dom);
            uE.append(mE), uE = mE
          }
          this.cache.reused.set(EE, 2)
        }
        let OE = LX.get(EE.text);
        OE && this.cache.reused.set(OE, 2);
        let pE = new yX(EE.text, EE.text.nodeValue);
        pE.flags |= 8, uE.append(pE)
      }
      addInlineWidget(EE, mE, XE) {
        let uE = this.afterWidget && 48 & EE.flags && (48 & this.afterWidget.flags) == (48 & EE.flags);
        uE || this.flushBuffer();
        let OE = this.ensureMarks(mE, XE);
        uE || 16 & EE.flags || OE.append(this.getBuffer(1)), OE.append(EE), this.pos += EE.length, this.afterWidget = EE
      }
      addMark(EE, mE, XE) {
        this.flushBuffer(), this.ensureMarks(mE, XE).append(EE), this.pos += EE.length, this.afterWidget = null
      }
      addBlockWidget(EE) {
        this.getBlockPos().append(EE), this.pos += EE.length, this.lastBlock = EE, this.endLine()
      }
      continueWidget(EE) {
        (this.afterWidget || this.lastBlock).length += EE, this.pos += EE
      }
      addLineStart(EE, mE) {
        var XE;
        EE || (EE = BX);
        let uE = oX.start(EE, mE || (null === (XE = this.cache.find(oX)) || void 0 === XE ? void 0 : XE.dom), !!mE);
        this.getBlockPos().append(this.lastBlock = this.curLine = uE)
      }
      addLine(EE) {
        this.getBlockPos().append(EE), this.pos += EE.length, this.lastBlock = EE, this.endLine()
      }
      addBreak() {
        this.lastBlock.flags |= 1, this.endLine(), this.pos++
      }
      addLineStartIfNotCovered(EE) {
        this.blockPosCovered() || this.addLineStart(EE)
      }
      ensureLine(EE) {
        this.curLine || this.addLineStart(EE)
      }
      ensureMarks(EE, mE) {
        var XE;
        let uE = this.curLine;
        for (let OE = EE.length - 1; OE >= 0; OE--) {
          let pE, lE = EE[OE];
          if (mE > 0 && (pE = uE.lastChild) && pE instanceof TX && pE.mark.eq(lE)) uE = pE, mE--;
          else {
            let EE = TX.of(lE, null === (XE = this.cache.find(TX, (EE => EE.mark.eq(lE)))) || void 0 === XE ? void 0 : XE.dom);
            uE.append(EE), uE = EE, mE = 0
          }
        }
        return uE
      }
      endLine() {
        if (this.curLine) {
          this.flushBuffer();
          let EE = this.curLine.lastChild;
          EE && RX(this.curLine, !1) && ("BR" == EE.dom.nodeName || !EE.isWidget() || HE.ios && RX(this.curLine, !0)) || this.curLine.append(this.cache.findWidget(gX, 0, 32) || new bX(gX.toDOM(), 0, gX, 32)), this.curLine = this.afterWidget = null
        }
      }
      updateBlockWrappers() {
        this.wrapperPos > this.pos + 1e4 && (this.blockWrappers.goto(this.pos), this.wrappers.length = 0);
        for (let EE = this.wrappers.length - 1; EE >= 0; EE--) this.wrappers[EE].to < this.pos && this.wrappers.splice(EE, 1);
        for (let EE = this.blockWrappers; EE.value && EE.from <= this.pos; EE.next())
          if (EE.to >= this.pos) {
            let mE = new jX(EE.from, EE.to, EE.value, EE.rank),
              XE = this.wrappers.length;
            for (; XE > 0 && (this.wrappers[XE - 1].rank - mE.rank || this.wrappers[XE - 1].to - mE.to) < 0;) XE--;
            this.wrappers.splice(XE, 0, mE)
          } this.wrapperPos = this.pos
      }
      getBlockPos() {
        var EE;
        this.updateBlockWrappers();
        let mE = this.root;
        for (let XE of this.wrappers) {
          let uE = mE.lastChild;
          if (XE.from < this.pos && uE instanceof PX && uE.wrapper.eq(XE.wrapper)) mE = uE;
          else {
            let uE = PX.of(XE.wrapper, null === (EE = this.cache.find(PX, (EE => EE.wrapper.eq(XE.wrapper)))) || void 0 === EE ? void 0 : EE.dom);
            mE.append(uE), mE = uE
          }
        }
        return mE
      }
      blockPosCovered() {
        let EE = this.lastBlock;
        return null != EE && !EE.breakAfter && (!EE.isWidget() || (160 & EE.flags) > 0)
      }
      getBuffer(EE) {
        let mE = 2 | (EE < 0 ? 16 : 32),
          XE = this.cache.find(HX, void 0, 1);
        return XE && (XE.flags = mE), XE || new HX(mE)
      }
      flushBuffer() {
        !this.afterWidget || 32 & this.afterWidget.flags || (this.afterWidget.parent.append(this.getBuffer(-1)), this.afterWidget = null)
      }
    }
    class QX {
      constructor(EE) {
        this.skipCount = 0, this.text = "", this.textOff = 0, this.cursor = EE.iter()
      }
      skip(EE) {
        this.textOff + EE <= this.text.length ? this.textOff += EE : (this.skipCount += EE - (this.text.length - this.textOff), this.text = "", this.textOff = 0)
      }
      next(EE) {
        if (this.textOff == this.text.length) {
          let {
            value: mE,
            lineBreak: XE,
            done: uE
          } = this.cursor.next(this.skipCount);
          if (this.skipCount = 0, uE) throw new Error("Ran out of text content when drawing inline views");
          this.text = mE;
          let OE = this.textOff = Math.min(EE, mE.length);
          return XE ? null : mE.slice(0, OE)
        }
        let mE = Math.min(this.text.length, this.textOff + EE),
          XE = this.text.slice(this.textOff, mE);
        return this.textOff = mE, XE
      }
    }
    const SX = [bX, oX, yX, TX, HX, PX, AX];
    for (let Bl = 0; Bl < SX.length; Bl++) SX[Bl].bucket = Bl;
    class iX {
      constructor(EE) {
        this.view = EE, this.buckets = SX.map((() => [])), this.index = SX.map((() => 0)), this.reused = new Map
      }
      add(EE) {
        let mE = EE.constructor.bucket,
          XE = this.buckets[mE];
        XE.length < 6 ? XE.push(EE) : XE[this.index[mE] = (this.index[mE] + 1) % 6] = EE
      }
      find(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2,
          uE = EE.bucket,
          OE = this.buckets[uE],
          pE = this.index[uE];
        for (let lE = OE.length - 1; lE >= 0; lE--) {
          let EE = (lE + pE) % OE.length,
            UE = OE[EE];
          if ((!mE || mE(UE)) && !this.reused.has(UE)) return OE.splice(EE, 1), EE < pE && this.index[uE]--, this.reused.set(UE, XE), UE
        }
        return null
      }
      findWidget(EE, mE, XE) {
        let uE = this.buckets[0];
        if (uE.length)
          for (let OE = 0, pE = 0;; OE++) {
            if (OE == uE.length) {
              if (pE) return null;
              pE = 1, OE = 0
            }
            let lE = uE[OE];
            if (!this.reused.has(lE) && (0 == pE ? lE.widget.compare(EE) : lE.widget.constructor == EE.constructor && EE.updateDOM(lE.dom, this.view, lE.widget))) return uE.splice(OE, 1), OE < this.index[0] && this.index[0]--, lE.widget == EE && lE.length == mE && (497 & lE.flags) == XE ? (this.reused.set(lE, 1), lE) : (this.reused.set(lE, 2), new bX(lE.dom, mE, EE, -498 & lE.flags | XE))
          }
      }
      reuse(EE) {
        return this.reused.set(EE, 1), EE
      }
      maybeReuse(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 2;
        if (!this.reused.has(EE)) return this.reused.set(EE, mE), EE.dom
      }
      clear() {
        for (let EE = 0; EE < this.buckets.length; EE++) this.buckets[EE].length = this.index[EE] = 0
      }
    }
    class sX {
      constructor(EE, mE, XE, OE, pE) {
        this.view = EE, this.DX = OE, this.disallowBlockEffectsFor = pE, this.openWidget = !1, this.openMarks = 0, this.cache = new iX(EE), this.text = new QX(EE.state.doc), this.builder = new zX(this.cache, new AX(EE, EE.contentDOM), uE.E.iter(XE)), this.cache.reused.set(mE, 2), this.old = new hX(mE), this.reuseWalker = {
          skip: (EE, mE, XE) => {
            if (this.cache.add(EE), EE.isComposite()) return !1
          },
          enter: EE => this.cache.add(EE),
          leave: () => {},
          break: () => {}
        }
      }
      run(EE, mE) {
        let XE = mE && this.getCompositionContext(mE.text);
        for (let uE = 0, OE = 0, pE = 0;;) {
          let lE = pE < EE.length ? EE[pE++] : null,
            UE = lE ? lE.fromA : this.old.root.length;
          if (UE > uE) {
            let EE = UE - uE;
            this.preserve(EE, !pE, !lE), uE = UE, OE += EE
          }
          if (!lE) break;
          mE && lE.fromA <= mE.range.fromA && lE.toA >= mE.range.toA ? (this.forward(lE.fromA, mE.range.fromA, mE.range.fromA < mE.range.toA ? 1 : -1), this.emit(OE, mE.range.fromB), this.cache.clear(), this.builder.addComposition(mE, XE), this.text.skip(mE.range.toB - mE.range.fromB), this.forward(mE.range.fromA, lE.toA), this.emit(mE.range.toB, lE.toB)) : (this.forward(lE.fromA, lE.toA), this.emit(OE, lE.toB)), OE = lE.toB, uE = lE.toA
        }
        return this.builder.curLine && this.builder.endLine(), this.builder.root
      }
      preserve(EE, mE, XE) {
        let uE = function(EE) {
            let mE = [];
            for (let XE = EE.parents.length; XE > 1; XE--) {
              let uE = XE == EE.parents.length ? EE.tile : EE.parents[XE].tile;
              uE instanceof TX && mE.push(uE.mark)
            }
            return mE
          }(this.old),
          OE = this.openMarks;
        this.old.advance(EE, XE ? 1 : -1, {
          skip: (EE, mE, XE) => {
            if (EE.isWidget())
              if (this.openWidget) this.builder.continueWidget(XE - mE);
              else {
                let pE = XE > 0 || mE < EE.length ? bX.of(EE.widget, this.view, XE - mE, 496 & EE.flags, this.cache.maybeReuse(EE)) : this.cache.reuse(EE);
                256 & pE.flags ? (pE.flags &= -2, this.builder.addBlockWidget(pE)) : (this.builder.ensureLine(null), this.builder.addInlineWidget(pE, uE, OE), OE = uE.length)
              }
            else if (EE.isText()) this.builder.ensureLine(null), mE || XE != EE.length || this.cache.reused.has(EE) ? (this.cache.add(EE), this.builder.addText(EE.text.slice(mE, XE), uE, OE)) : this.builder.addText(EE.text, uE, OE, this.cache.reuse(EE)), OE = uE.length;
            else if (EE.isLine()) EE.flags &= -2, this.cache.reused.set(EE, 1), this.builder.addLine(EE);
            else if (EE instanceof HX) this.cache.add(EE);
            else {
              if (!(EE instanceof TX)) return !1;
              this.builder.ensureLine(null), this.builder.addMark(EE, uE, OE), this.cache.reused.set(EE, 1), OE = uE.length
            }
            this.openWidget = !1
          },
          enter: EE => {
            EE.isLine() ? this.builder.addLineStart(EE.attrs, this.cache.maybeReuse(EE)) : (this.cache.add(EE), EE instanceof TX && uE.unshift(EE.mark)), this.openWidget = !1
          },
          leave: EE => {
            EE.isLine() ? uE.length && (uE.length = OE = 0) : EE instanceof TX && (uE.shift(), OE = Math.min(OE, uE.length))
          },
          break: () => {
            this.builder.addBreak(), this.openWidget = !1
          }
        }), this.text.skip(EE)
      }
      emit(EE, mE) {
        let XE = null,
          OE = this.builder,
          pE = 0,
          lE = uE.E.spans(this.DX, EE, mE, {
            point: (EE, mE, uE, lE, UE, DE) => {
              if (uE instanceof KE) {
                if (this.disallowBlockEffectsFor[DE]) {
                  if (uE.block) throw new RangeError("Block decorations may not be specified via plugins");
                  if (mE > this.view.state.doc.lineAt(EE).to) throw new RangeError("Decorations that replace line breaks may not be specified via plugins")
                }
                if (pE = lE.length, UE > lE.length) OE.continueWidget(mE - EE);
                else {
                  let pE = uE.widget || (uE.block ? KX.block : KX.inline),
                    DE = function(EE) {
                      let mE = EE.isReplace ? (EE.startSide < 0 ? 64 : 0) | (EE.endSide > 0 ? 128 : 0) : EE.startSide > 0 ? 32 : 16;
                      EE.block && (mE |= 256);
                      return mE
                    }(uE),
                    qE = this.cache.findWidget(pE, mE - EE, DE) || bX.of(pE, this.view, mE - EE, DE);
                  uE.block ? (uE.startSide > 0 && OE.addLineStartIfNotCovered(XE), OE.addBlockWidget(qE)) : (OE.ensureLine(XE), OE.addInlineWidget(qE, lE, UE))
                }
                XE = null
              } else XE = function(EE, mE) {
                let XE = mE.spec.attributes,
                  uE = mE.spec.class;
                if (!XE && !uE) return EE;
                EE || (EE = {
                  class: "cm-line"
                });
                XE && hE(XE, EE);
                uE && (EE.class += " " + uE);
                return EE
              }(XE, uE);
              mE > EE && this.text.skip(mE - EE)
            },
            span: (EE, mE, uE, pE) => {
              for (let lE = EE; lE < mE;) {
                let UE = this.text.next(Math.min(512, mE - lE));
                null == UE ? (OE.addLineStartIfNotCovered(XE), OE.addBreak(), lE++) : (OE.ensureLine(XE), OE.addText(UE, uE, lE == EE ? pE : uE.length), lE += UE.length), XE = null
              }
            }
          });
        OE.addLineStartIfNotCovered(XE), this.openWidget = lE > pE, this.openMarks = lE
      }
      forward(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1;
        mE - EE <= 10 ? this.old.advance(mE - EE, XE, this.reuseWalker) : (this.old.advance(5, -1, this.reuseWalker), this.old.advance(mE - EE - 10, -1), this.old.advance(5, XE, this.reuseWalker))
      }
      getCompositionContext(EE) {
        let mE = [],
          XE = null;
        for (let uE = EE.parentNode;; uE = uE.parentNode) {
          let EE = LX.get(uE);
          if (uE == this.view.contentDOM) break;
          EE instanceof TX ? mE.push(EE) : (null === EE || void 0 === EE ? void 0 : EE.isLine()) ? XE = EE : EE instanceof PX || ("DIV" != uE.nodeName || XE || uE == this.view.contentDOM ? XE || mE.push(TX.of(new BE({
            tagName: uE.nodeName.toLowerCase(),
            attributes: SE(uE)
          }), uE)) : XE = new oX(uE, BX))
        }
        return {
          line: XE,
          marks: mE
        }
      }
    }

    function RX(EE, mE) {
      let XE = EE => {
        for (let uE of EE.children)
          if ((mE ? uE.isText() : uE.length) || XE(uE)) return !0;
        return !1
      };
      return XE(EE)
    }
    const BX = {
      class: "cm-line"
    };

    function fX(EE) {
      let mE = LX.get(EE);
      return mE && mE.setDOM(EE.cloneNode()), EE
    }
    class KX extends iE {
      constructor(EE) {
        super(), this.tag = EE
      }
      eq(EE) {
        return EE.tag == this.tag
      }
      toDOM() {
        return document.createElement(this.tag)
      }
      updateDOM(EE) {
        return EE.nodeName.toLowerCase() == this.tag
      }
      get isHidden() {
        return !0
      }
    }
    KX.inline = new KX("span"), KX.block = new KX("div");
    const gX = new class extends iE {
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
    class WX {
      constructor(EE) {
        this.view = EE, this.DX = [], this.blockWrappers = [], this.dynamicDecorationMap = [!1], this.domChanged = null, this.hasComposition = null, this.editContextFormatting = RE.none, this.lastCompositionAfterCursor = !1, this.minWidth = 0, this.minWidthFrom = 0, this.minWidthTo = 0, this.impreciseAnchor = null, this.impreciseHead = null, this.forceSelection = !1, this.lastUpdate = Date.now(), this.updateDeco(), this.tile = new AX(EE, EE.contentDOM), this.updateInner([new CX(0, 0, 0, EE.state.doc.length)], null)
      }
      update(EE) {
        var mE;
        let XE = EE.changedRanges;
        this.minWidth > 0 && XE.length && (XE.every((EE => {
          let {
            fromA: mE,
            toA: XE
          } = EE;
          return XE < this.minWidthFrom || mE > this.minWidthTo
        })) ? (this.minWidthFrom = EE.changes.mapPos(this.minWidthFrom, 1), this.minWidthTo = EE.changes.mapPos(this.minWidthTo, 1)) : this.minWidth = this.minWidthFrom = this.minWidthTo = 0), this.updateEditContextFormatting(EE);
        let OE = -1;
        this.view.inputState.composing >= 0 && !this.view.observer.editContext && ((null === (mE = this.domChanged) || void 0 === mE ? void 0 : mE.newSel) ? OE = this.domChanged.newSel.head : function(EE, mE) {
          let XE = !1;
          mE && EE.iterChangedRanges(((EE, uE) => {
            EE < mE.to && uE > mE.from && (XE = !0)
          }));
          return XE
        }(EE.changes, this.hasComposition) || EE.selectionSet || (OE = EE.state.selection.main.head));
        let pE = OE > -1 ? function(EE, mE, XE) {
          let uE = NX(EE, XE);
          if (!uE) return null;
          let {
            node: OE,
            from: pE,
            to: lE
          } = uE, UE = OE.nodeValue;
          if (/[\n\r]/.test(UE)) return null;
          if (EE.state.doc.sliceString(uE.from, uE.to) != UE) return null;
          let DE = mE.invertedDesc;
          return {
            range: new CX(DE.mapPos(pE), DE.mapPos(lE), pE, lE),
            text: OE
          }
        }(this.view, EE.changes, OE) : null;
        if (this.domChanged = null, this.hasComposition) {
          let {
            from: mE,
            to: uE
          } = this.hasComposition;
          XE = new CX(mE, uE, EE.changes.mapPos(mE, -1), EE.changes.mapPos(uE, 1)).addToSet(XE.slice())
        }
        this.hasComposition = pE ? {
          from: pE.range.fromB,
          to: pE.range.toB
        } : null, (HE.ie || HE.chrome) && !pE && EE && EE.state.doc.lines != EE.startState.doc.lines && (this.forceSelection = !0);
        let lE = this.DX,
          UE = this.blockWrappers;
        this.updateDeco();
        let DE = function(EE, mE, XE) {
          let OE = new FX;
          return uE.E.compare(EE, mE, XE, OE), OE.changes
        }(lE, this.DX, EE.changes);
        DE.length && (XE = CX.extendWithRanges(XE, DE));
        let qE = function(EE, mE, XE) {
          let OE = new wX;
          return uE.E.compare(EE, mE, XE, OE), OE.changes
        }(UE, this.blockWrappers, EE.changes);
        return qE.length && (XE = CX.extendWithRanges(XE, qE)), pE && !XE.some((EE => EE.fromA <= pE.range.fromA && EE.toA >= pE.range.toA)) && (XE = pE.range.addToSet(XE.slice())), !(2 & this.tile.flags && 0 == XE.length) && (this.updateInner(XE, pE), EE.transactions.length && (this.lastUpdate = Date.now()), !0)
      }
      updateInner(EE, mE) {
        this.view.viewState.mustMeasureContent = !0;
        let {
          observer: XE
        } = this.view;
        XE.ignore((() => {
          if (mE || EE.length) {
            let XE = this.tile,
              uE = new sX(this.view, XE, this.blockWrappers, this.DX, this.dynamicDecorationMap);
            mE && LX.get(mE.text) && uE.cache.reused.set(LX.get(mE.text), 2), this.tile = uE.run(EE, mE), xX(XE, uE.cache.reused)
          }
          this.tile.dom.style.height = this.view.viewState.contentHeight / this.view.scaleY + "px", this.tile.dom.style.flexBasis = this.minWidth ? this.minWidth + "px" : "";
          let uE = HE.chrome || HE.ios ? {
            node: XE.selectionRange.focusNode,
            written: !1
          } : void 0;
          this.tile.sync(uE), !uE || !uE.written && XE.selectionRange.focusNode == uE.node && this.tile.dom.contains(uE.node) || (this.forceSelection = !0), this.tile.dom.style.height = ""
        }));
        let uE = [];
        if (this.view.viewport.from || this.view.viewport.to < this.view.state.doc.length)
          for (let OE of this.tile.children) OE.isWidget() && OE.widget instanceof GX && uE.push(OE.dom);
        XE.updateGaps(uE)
      }
      updateEditContextFormatting(EE) {
        this.editContextFormatting = this.editContextFormatting.map(EE.changes);
        for (let mE of EE.transactions)
          for (let EE of mE.effects) EE.is(Vm) && (this.editContextFormatting = EE.value)
      }
      updateSelection() {
        let EE = arguments.length > 1 && void 0 !== arguments[1] && arguments[1];
        !(arguments.length > 0 && void 0 !== arguments[0] && arguments[0]) && this.view.observer.selectionRange.focusNode || this.view.observer.readSelectionRange();
        let {
          dom: mE
        } = this.tile, XE = this.view.root.activeElement, uE = XE == mE, OE = !uE && !(this.view.state.facet(km) || mE.tabIndex > -1) && wE(mE, this.view.observer.selectionRange) && !(XE && mE.contains(XE));
        if (!(uE || EE || OE)) return;
        let pE = this.forceSelection;
        this.forceSelection = !1;
        let lE, UE, DE = this.view.state.selection.main;
        if (DE.empty ? UE = lE = this.inlineDOMNearPos(DE.anchor, DE.assoc || 1) : (UE = this.inlineDOMNearPos(DE.head, DE.head == DE.from ? 1 : -1), lE = this.inlineDOMNearPos(DE.anchor, DE.anchor == DE.from ? 1 : -1)), HE.gecko && DE.empty && !this.hasComposition && (1 == (qE = lE).node.nodeType && qE.node.firstChild && (0 == qE.offset || "false" == qE.node.childNodes[qE.offset - 1].contentEditable) && (qE.offset == qE.node.childNodes.length || "false" == qE.node.childNodes[qE.offset].contentEditable))) {
          let EE = document.createTextNode("");
          this.view.observer.ignore((() => lE.node.insertBefore(EE, lE.node.childNodes[lE.offset] || null))), lE = UE = new Dm(EE, 0), pE = !0
        }
        var qE;
        let CE = this.view.observer.selectionRange;
        !pE && CE.focusNode && (vE(lE.node, lE.offset, CE.anchorNode, CE.anchorOffset) && vE(UE.node, UE.offset, CE.focusNode, CE.focusOffset) || this.suppressWidgetCursorChange(CE, DE)) || (this.view.observer.ignore((() => {
          HE.android && HE.chrome && mE.contains(CE.focusNode) && function(EE, mE) {
            for (let XE = EE; XE && XE != mE; XE = XE.assignedSlot || XE.parentNode)
              if (1 == XE.nodeType && "false" == XE.contentEditable) return !0;
            return !1
          }(CE.focusNode, mE) && (mE.blur(), mE.focus({
            preventScroll: !0
          }));
          let EE = NE(this.view.root);
          if (EE)
            if (DE.empty) {
              if (HE.gecko) {
                let EE = (uE = lE.node, pE = lE.offset, 1 != uE.nodeType ? 0 : (pE && "false" == uE.childNodes[pE - 1].contentEditable ? 1 : 0) | (pE < uE.childNodes.length && "false" == uE.childNodes[pE].contentEditable ? 2 : 0));
                if (EE && 3 != EE) {
                  let mE = (1 == EE ? lm : Um)(lE.node, lE.offset);
                  mE && (lE = new Dm(mE.node, mE.offset))
                }
              }
              EE.collapse(lE.node, lE.offset), null != DE.bidiLevel && void 0 !== EE.caretBidiLevel && (EE.caretBidiLevel = DE.bidiLevel)
            } else if (EE.extend) {
            EE.collapse(lE.node, lE.offset);
            try {
              EE.extend(UE.node, UE.offset)
            } catch (qE) {}
          } else {
            let mE = document.createRange();
            DE.anchor > DE.head && ([lE, UE] = [UE, lE]), mE.setEnd(UE.node, UE.offset), mE.setStart(lE.node, lE.offset), EE.removeAllRanges(), EE.addRange(mE)
          } else;
          var uE, pE;
          OE && this.view.root.activeElement == mE && (mE.blur(), XE && XE.focus())
        })), this.view.observer.setSelectionRange(lE, UE)), this.impreciseAnchor = lE.precise ? null : new Dm(CE.anchorNode, CE.anchorOffset), this.impreciseHead = UE.precise ? null : new Dm(CE.focusNode, CE.focusOffset)
      }
      suppressWidgetCursorChange(EE, mE) {
        return this.hasComposition && mE.empty && vE(EE.focusNode, EE.focusOffset, EE.anchorNode, EE.anchorOffset) && this.posFromDOM(EE.focusNode, EE.focusOffset) == mE.head
      }
      enforceCursorAssoc() {
        if (this.hasComposition) return;
        let {
          view: EE
        } = this, mE = EE.state.selection.main, XE = NE(EE.root), {
          anchorNode: uE,
          anchorOffset: OE
        } = EE.observer.selectionRange;
        if (!XE || !mE.empty || !mE.assoc || !XE.modify) return;
        let pE = this.lineAt(mE.head, mE.assoc);
        if (!pE) return;
        let lE = pE.posAtStart;
        if (mE.head == lE || mE.head == lE + pE.length) return;
        let UE = this.coordsAt(mE.head, -1),
          DE = this.coordsAt(mE.head, 1);
        if (!UE || !DE || UE.bottom > DE.top) return;
        let qE = this.domAtPos(mE.head + mE.assoc, mE.assoc);
        XE.collapse(qE.node, qE.offset), XE.modify("move", mE.assoc < 0 ? "forward" : "backward", "lineboundary"), EE.observer.readSelectionRange();
        let CE = EE.observer.selectionRange;
        EE.docView.posFromDOM(CE.anchorNode, CE.anchorOffset) != mE.from && XE.collapse(uE, OE)
      }
      posFromDOM(EE, mE) {
        let XE = this.tile.nearest(EE);
        if (!XE) return 2 & this.tile.dom.compareDocumentPosition(EE) ? 0 : this.view.state.doc.length;
        let uE = XE.posAtStart;
        if (!XE.isComposite()) return XE.isText() ? EE == XE.dom ? uE + mE : uE + (mE ? XE.length : 0) : uE;
        {
          let OE;
          if (EE == XE.dom) OE = XE.dom.childNodes[mE];
          else {
            let uE = 0 == kE(EE) ? 0 : 0 == mE ? -1 : 1;
            for (;;) {
              let mE = EE.parentNode;
              if (mE == XE.dom) break;
              0 == uE && mE.firstChild != mE.lastChild && (uE = EE == mE.firstChild ? -1 : 1), EE = mE
            }
            OE = uE < 0 ? EE : EE.nextSibling
          }
          if (OE == XE.dom.firstChild) return uE;
          for (; OE && !LX.get(OE);) OE = OE.nextSibling;
          if (!OE) return uE + XE.length;
          for (let EE = 0, mE = uE;; EE++) {
            let uE = XE.children[EE];
            if (uE.dom == OE) return mE;
            mE += uE.length + uE.breakAfter
          }
        }
      }
      domAtPos(EE, mE) {
        let {
          tile: XE,
          offset: uE
        } = this.tile.resolveBlock(EE, mE);
        return XE.isWidget() ? XE.domPosFor(EE, mE) : XE.domIn(uE, mE)
      }
      inlineDOMNearPos(EE, mE) {
        let XE, uE, OE = -1,
          pE = !1,
          lE = -1,
          UE = !1;
        return this.tile.blockTiles(((mE, DE) => {
          if (mE.isWidget()) {
            if (32 & mE.flags && DE >= EE) return !0;
            16 & mE.flags && (pE = !0)
          } else {
            let qE = DE + mE.length;
            if (DE <= EE && (XE = mE, OE = EE - DE, pE = qE < EE), qE >= EE && !uE && (uE = mE, lE = EE - DE, UE = DE > EE), DE > EE && uE) return !0
          }
        })), XE || uE ? (pE && uE ? XE = null : UE && XE && (uE = null), XE && mE < 0 || !uE ? XE.domIn(OE, mE) : uE.domIn(lE, mE)) : this.domAtPos(EE, mE)
      }
      coordsAt(EE, mE) {
        let {
          tile: XE,
          offset: uE
        } = this.tile.resolveBlock(EE, mE);
        return XE.isWidget() ? XE.widget instanceof GX ? null : XE.coordsInWidget(uE, mE, !0) : XE.coordsIn(uE, mE)
      }
      lineAt(EE, mE) {
        let {
          tile: XE
        } = this.tile.resolveBlock(EE, mE);
        return XE.isLine() ? XE : null
      }
      coordsForChar(EE) {
        let {
          tile: mE,
          offset: XE
        } = this.tile.resolveBlock(EE, 1);
        if (!mE.isLine()) return null;
        return function EE(mE, XE) {
          if (mE.isComposite())
            for (let uE of mE.children) {
              if (uE.length >= XE) {
                let mE = EE(uE, XE);
                if (mE) return mE
              }
              if ((XE -= uE.length) < 0) break
            } else if (mE.isText() && XE < mE.length) {
              let EE = (0, uE.V)(mE.text, XE);
              if (EE == XE) return null;
              let OE = um(mE.dom, XE, EE).getClientRects();
              for (let mE = 0; mE < OE.length; mE++) {
                let EE = OE[mE];
                if (mE == OE.length - 1 || EE.top < EE.bottom && EE.left < EE.right) return EE
              }
            } return null
        }(mE, XE)
      }
      measureVisibleLineHeights(EE) {
        let mE = [],
          {
            from: XE,
            to: uE
          } = EE,
          OE = this.view.contentDOM.clientWidth,
          pE = OE > Math.max(this.view.scrollDOM.clientWidth, this.minWidth) + 1,
          lE = -1,
          UE = this.view.textDirection == qm.LTR,
          DE = 0,
          qE = (EE, CE, IE) => {
            for (let cE = 0; cE < EE.children.length && !(CE > uE); cE++) {
              let uE = EE.children[cE],
                LE = CE + uE.length,
                ME = uE.dom.getBoundingClientRect(),
                {
                  height: eE
                } = ME;
              if (IE && !cE && (DE += ME.top - IE.top), uE instanceof PX) LE > XE && qE(uE, CE, ME);
              else if (CE >= XE && (DE > 0 && mE.push(-DE), mE.push(eE + DE), DE = 0, pE)) {
                let EE = uE.dom.lastChild,
                  mE = EE ? GE(EE) : [];
                if (mE.length) {
                  let EE = mE[mE.length - 1],
                    XE = UE ? EE.right - ME.left : ME.right - EE.left;
                  XE > lE && (lE = XE, this.minWidth = OE, this.minWidthFrom = CE, this.minWidthTo = LE)
                }
              }
              IE && cE == EE.children.length - 1 && (DE += IE.bottom - ME.bottom), CE = LE + uE.breakAfter
            }
          };
        return qE(this.tile, 0, null), mE
      }
      textDirectionAt(EE) {
        let {
          tile: mE
        } = this.tile.resolveBlock(EE, 1);
        return "rtl" == getComputedStyle(mE.dom).direction ? qm.RTL : qm.LTR
      }
      measureTextSize() {
        let EE = this.tile.blockTiles((EE => {
          if (EE.isLine() && EE.children.length && EE.length <= 20) {
            let mE, XE = 0;
            for (let uE of EE.children) {
              if (!uE.isText() || /[^ -~]/.test(uE.text)) return;
              let EE = GE(uE.dom);
              if (1 != EE.length) return;
              XE += EE[0].width, mE = EE[0].height
            }
            if (XE) return {
              lineHeight: EE.dom.getBoundingClientRect().height,
              charWidth: XE / EE.length,
              textHeight: mE
            }
          }
        }));
        if (EE) return EE;
        let mE, XE, uE, OE = document.createElement("div");
        return OE.className = "cm-line", OE.style.width = "99999px", OE.style.position = "absolute", OE.textContent = "abc def ghi jkl mno pqr stu", this.view.observer.ignore((() => {
          this.tile.dom.appendChild(OE);
          let EE = GE(OE.firstChild)[0];
          mE = OE.getBoundingClientRect().height, XE = EE && EE.width ? EE.width / 27 : 7, uE = EE && EE.height ? EE.height : mE, OE.remove()
        })), {
          lineHeight: mE,
          charWidth: XE,
          textHeight: uE
        }
      }
      computeBlockGapDeco() {
        let EE = [],
          mE = this.view.viewState;
        for (let XE = 0, uE = 0;; uE++) {
          let OE = uE == mE.viewports.length ? null : mE.viewports[uE],
            pE = OE ? OE.from - 1 : this.view.state.doc.length;
          if (pE > XE) {
            let uE = (mE.lineBlockAt(pE).bottom - mE.lineBlockAt(XE).top) / this.view.scaleY;
            EE.push(RE.replace({
              widget: new GX(uE),
              block: !0,
              inclusive: !0,
              isBlockGap: !0
            }).range(XE, pE))
          }
          if (!OE) break;
          XE = OE.to + 1
        }
        return RE.set(EE)
      }
      updateDeco() {
        let EE = 1,
          mE = this.view.state.facet(mX).map((mE => (this.dynamicDecorationMap[EE++] = "function" == typeof mE) ? mE(this.view) : mE)),
          XE = !1,
          OE = this.view.state.facet(uX).map(((EE, mE) => {
            let uE = "function" == typeof EE;
            return uE && (XE = !0), uE ? EE(this.view) : EE
          }));
        for (OE.length && (this.dynamicDecorationMap[EE++] = XE, mE.push(uE.E.join(OE))), this.DX = [this.editContextFormatting, ...mE, this.computeBlockGapDeco(), this.view.viewState.lineGapDeco]; EE < this.DX.length;) this.dynamicDecorationMap[EE++] = !1;
        this.blockWrappers = this.view.state.facet(XX).map((EE => "function" == typeof EE ? EE(this.view) : EE))
      }
      scrollIntoView(EE) {
        var mE;
        if (EE.isSnapshot) {
          let mE = this.view.viewState.lineBlockAt(EE.range.head);
          return this.view.scrollDOM.scrollTop = mE.top - EE.yMargin, void(this.view.scrollDOM.scrollLeft = EE.xMargin)
        }
        for (let CE of this.view.state.facet(wm)) try {
          if (CE(this.view, EE.range, EE)) return !0
        } catch (qE) {
          Ym(this.view.state, qE, "scroll handler")
        }
        let XE, {
            range: uE
          } = EE,
          OE = this.coordsAt(uE.head, null !== (mE = uE.assoc) && void 0 !== mE ? mE : uE.empty ? 0 : uE.head > uE.anchor ? -1 : 1);
        if (!OE) return;
        !uE.empty && (XE = this.coordsAt(uE.anchor, uE.anchor > uE.head ? -1 : 1)) && (OE = {
          left: Math.min(OE.left, XE.left),
          top: Math.min(OE.top, XE.top),
          right: Math.max(OE.right, XE.right),
          bottom: Math.max(OE.bottom, XE.bottom)
        });
        let pE = DX(this.view),
          lE = {
            left: OE.left - pE.left,
            top: OE.top - pE.top,
            right: OE.right + pE.right,
            bottom: OE.bottom + pE.bottom
          },
          {
            offsetWidth: UE,
            offsetHeight: DE
          } = this.view.scrollDOM;
        if (function(EE, mE, XE, uE, OE, pE, lE, UE) {
            let DE = EE.ownerDocument,
              qE = DE.defaultView || window;
            for (let CE = EE, IE = !1; CE && !IE;)
              if (1 == CE.nodeType) {
                let EE, cE = CE == DE.body,
                  LE = 1,
                  ME = 1;
                if (cE) EE = ZE(qE);
                else {
                  if (/^(fixed|sticky)$/.test(getComputedStyle(CE).position) && (IE = !0), CE.scrollHeight <= CE.clientHeight && CE.scrollWidth <= CE.clientWidth) {
                    CE = CE.assignedSlot || CE.parentNode;
                    continue
                  }
                  let mE = CE.getBoundingClientRect();
                  ({
                    scaleX: LE,
                    scaleY: ME
                  } = dE(CE, mE)), EE = {
                    left: mE.left,
                    right: mE.left + CE.clientWidth * LE,
                    top: mE.top,
                    bottom: mE.top + CE.clientHeight * ME
                  }
                }
                let eE = 0,
                  AE = 0;
                if ("nearest" == OE) mE.top < EE.top + lE ? (AE = mE.top - (EE.top + lE), XE > 0 && mE.bottom > EE.bottom + AE && (AE = mE.bottom - EE.bottom + lE)) : mE.bottom > EE.bottom - lE && (AE = mE.bottom - EE.bottom + lE, XE < 0 && mE.top - AE < EE.top && (AE = mE.top - (EE.top + lE)));
                else {
                  let uE = mE.bottom - mE.top,
                    pE = EE.bottom - EE.top;
                  AE = ("center" == OE && uE <= pE ? mE.top + uE / 2 - pE / 2 : "start" == OE || "center" == OE && XE < 0 ? mE.top - lE : mE.bottom - pE + lE) - EE.top
                }
                if ("nearest" == uE ? mE.left < EE.left + pE ? (eE = mE.left - (EE.left + pE), XE > 0 && mE.right > EE.right + eE && (eE = mE.right - EE.right + pE)) : mE.right > EE.right - pE && (eE = mE.right - EE.right + pE, XE < 0 && mE.left < EE.left + eE && (eE = mE.left - (EE.left + pE))) : eE = ("center" == uE ? mE.left + (mE.right - mE.left) / 2 - (EE.right - EE.left) / 2 : "start" == uE == UE ? mE.left - pE : mE.right - (EE.right - EE.left) + pE) - EE.left, eE || AE)
                  if (cE) qE.scrollBy(eE, AE);
                  else {
                    let EE = 0,
                      XE = 0;
                    if (AE) {
                      let EE = CE.scrollTop;
                      CE.scrollTop += AE / ME, XE = (CE.scrollTop - EE) * ME
                    }
                    if (eE) {
                      let mE = CE.scrollLeft;
                      CE.scrollLeft += eE / LE, EE = (CE.scrollLeft - mE) * LE
                    }
                    mE = {
                      left: mE.left - EE,
                      top: mE.top - XE,
                      right: mE.right - EE,
                      bottom: mE.bottom - XE
                    }, EE && Math.abs(EE - eE) < 1 && (uE = "nearest"), XE && Math.abs(XE - AE) < 1 && (OE = "nearest")
                  } if (cE) break;
                (mE.top < EE.top || mE.bottom > EE.bottom || mE.left < EE.left || mE.right > EE.right) && (mE = {
                  left: Math.max(mE.left, EE.left),
                  right: Math.min(mE.right, EE.right),
                  top: Math.max(mE.top, EE.top),
                  bottom: Math.min(mE.bottom, EE.bottom)
                }), CE = CE.assignedSlot || CE.parentNode
              } else {
                if (11 != CE.nodeType) break;
                CE = CE.host
              }
          }(this.view.scrollDOM, lE, uE.head < uE.anchor ? -1 : 1, EE.x, EE.y, Math.max(Math.min(EE.xMargin, UE), -UE), Math.max(Math.min(EE.yMargin, DE), -DE), this.view.textDirection == qm.LTR), window.visualViewport && window.innerHeight - window.visualViewport.height > 1 && (OE.top > window.pageYOffset + window.visualViewport.offsetTop + window.visualViewport.height || OE.bottom < window.pageYOffset + window.visualViewport.offsetTop)) {
          let EE = this.view.docView.lineAt(uE.head, 1);
          EE && EE.dom.scrollIntoView({
            block: "nearest"
          })
        }
      }
      lineHasWidget(EE) {
        let mE = EE => EE.isWidget() || EE.children.some(mE);
        return mE(this.tile.resolveBlock(EE, 1).tile)
      }
      destroy() {
        xX(this.tile)
      }
    }

    function xX(EE, mE) {
      let XE = null === mE || void 0 === mE ? void 0 : mE.get(EE);
      if (1 != XE) {
        null == XE && EE.destroy();
        for (let XE of EE.children) xX(XE, mE)
      }
    }

    function NX(EE, mE) {
      let XE = EE.observer.selectionRange;
      if (!XE.focusNode) return null;
      let uE = lm(XE.focusNode, XE.focusOffset),
        OE = Um(XE.focusNode, XE.focusOffset),
        pE = uE || OE;
      if (OE && uE && OE.node != uE.node) {
        let mE = LX.get(OE.node);
        if (!mE || mE.isText() && mE.text != OE.node.nodeValue) pE = OE;
        else if (EE.docView.lastCompositionAfterCursor) {
          let EE = LX.get(uE.node);
          !EE || EE.isText() && EE.text != uE.node.nodeValue || (pE = OE)
        }
      }
      if (EE.docView.lastCompositionAfterCursor = pE != uE, !pE) return null;
      let lE = mE - pE.offset;
      return {
        from: lE,
        to: lE + pE.node.nodeValue.length,
        node: pE.node
      }
    }
    let FX = class {
      constructor() {
        this.changes = []
      }
      compareRange(EE, mE) {
        WE(EE, mE, this.changes)
      }
      comparePoint(EE, mE) {
        WE(EE, mE, this.changes)
      }
      boundChange(EE) {
        WE(EE, EE, this.changes)
      }
    };
    class wX {
      constructor() {
        this.changes = []
      }
      compareRange(EE, mE) {
        WE(EE, mE, this.changes)
      }
      comparePoint() {}
      boundChange(EE) {
        WE(EE, EE, this.changes)
      }
    }
    class GX extends iE {
      constructor(EE) {
        super(), this.height = EE
      }
      toDOM() {
        let EE = document.createElement("div");
        return EE.className = "cm-gap", this.updateDOM(EE), EE
      }
      eq(EE) {
        return EE.height == this.height
      }
      updateDOM(EE) {
        return EE.style.height = this.height + "px", !0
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

    function vX(EE, mE, XE) {
      let uE = EE.lineBlockAt(mE);
      if (Array.isArray(uE.type)) {
        let EE;
        for (let OE of uE.type) {
          if (OE.from > mE) break;
          if (!(OE.to < mE)) {
            if (OE.from < mE && OE.to > mE) return OE;
            EE && (OE.type != sE.Text || EE.type == OE.type && !(XE < 0 ? OE.from < mE : OE.to > mE)) || (EE = OE)
          }
        }
        return EE || uE
      }
      return uE
    }

    function nX(EE, mE, XE, uE) {
      let OE = EE.state.doc.lineAt(mE.head),
        pE = EE.bidiSpans(OE),
        lE = EE.textDirectionAt(OE.from);
      for (let UE = mE, DE = null;;) {
        let mE = Qm(OE, pE, lE, UE, XE),
          qE = zm;
        if (!mE) {
          if (OE.number == (XE ? EE.state.doc.lines : 1)) return UE;
          qE = "\n", OE = EE.state.doc.line(OE.number + (XE ? 1 : -1)), pE = EE.bidiSpans(OE), mE = EE.visualLineSide(OE, !XE)
        }
        if (DE) {
          if (!DE(qE)) return UE
        } else {
          if (!uE) return mE;
          DE = uE(qE)
        }
        UE = mE
      }
    }

    function VX(EE, mE, XE) {
      for (;;) {
        let uE = 0;
        for (let OE of EE) OE.between(mE - 1, mE + 1, ((EE, OE, pE) => {
          if (mE > EE && mE < OE) {
            let pE = uE || XE || (mE - EE < OE - mE ? -1 : 1);
            mE = pE < 0 ? EE : OE, uE = pE
          }
        }));
        if (!uE) return mE
      }
    }

    function YX(EE, mE) {
      let XE = null;
      for (let OE = 0; OE < mE.Dc.length; OE++) {
        let pE = mE.Dc[OE],
          lE = null;
        if (pE.empty) {
          let mE = VX(EE, pE.from, 0);
          mE != pE.from && (lE = uE.m.cursor(mE, -1))
        } else {
          let mE = VX(EE, pE.from, -1),
            XE = VX(EE, pE.to, 1);
          mE == pE.from && XE == pE.to || (lE = uE.m.range(pE.from == pE.anchor ? mE : XE, pE.from == pE.head ? mE : XE))
        }
        lE && (XE || (XE = mE.Dc.slice()), XE[OE] = lE)
      }
      return XE ? uE.m.create(XE, mE.mainIndex) : mE
    }

    function kX(EE, mE, XE) {
      let OE = VX(EE.state.facet(OX).map((mE => mE(EE))), XE.from, mE.head > XE.from ? -1 : 1);
      return OE == XE.from ? XE : uE.m.cursor(OE, OE < XE.from ? 1 : -1)
    }
    class rX {
      constructor(EE, mE) {
        this.pos = EE, this.assoc = mE
      }
    }

    function ZX(EE, mE, XE, OE) {
      let pE, lE = EE.contentDOM.getBoundingClientRect(),
        UE = lE.top + EE.viewState.paddingTop,
        {
          x: DE,
          y: qE
        } = mE,
        CE = qE - UE;
      for (;;) {
        if (CE < 0) return new rX(0, 1);
        if (CE > EE.viewState.docHeight) return new rX(EE.state.doc.length, -1);
        if (pE = EE.elementAtHeight(CE), null == OE) break;
        if (pE.type == sE.Text) {
          if (OE < 0 ? pE.to < EE.viewport.from : pE.from > EE.viewport.to) break;
          let mE = EE.docView.coordsAt(OE < 0 ? pE.from : pE.to, OE > 0 ? -1 : 1);
          if (mE && (OE < 0 ? mE.top <= CE + UE : mE.bottom >= CE + UE)) break
        }
        let mE = EE.viewState.heightOracle.textHeight / 2;
        CE = OE > 0 ? pE.bottom + mE : pE.top - mE
      }
      if (EE.viewport.from >= pE.to || EE.viewport.to <= pE.from) {
        if (XE) return null;
        if (pE.type == sE.Text) {
          let mE = function(EE, mE, XE, OE, pE) {
            let lE = Math.round((OE - mE.left) * EE.defaultCharacterWidth);
            if (EE.lineWrapping && XE.height > 1.5 * EE.defaultLineHeight) {
              let mE = EE.viewState.heightOracle.textHeight;
              lE += Math.floor((pE - XE.top - .5 * (EE.defaultLineHeight - mE)) / mE) * EE.viewState.heightOracle.lineLength
            }
            let UE = EE.state.sliceDoc(XE.from, XE.to);
            return XE.from + (0, uE.X)(UE, lE, EE.state.tabSize)
          }(EE, lE, pE, DE, qE);
          return new rX(mE, mE == pE.from ? 1 : -1)
        }
      }
      if (pE.type != sE.Text) return CE < (pE.top + pE.bottom) / 2 ? new rX(pE.from, 1) : new rX(pE.to, -1);
      let IE = EE.docView.lineAt(pE.from, 2);
      return IE && IE.length == pE.length || (IE = EE.docView.lineAt(pE.from, -2)), new dX(EE, DE, qE, EE.textDirectionAt(pE.from)).scanTile(IE, pE.from)
    }
    class dX {
      constructor(EE, mE, XE, uE) {
        this.view = EE, this.x = mE, this.y = XE, this.baseDir = uE, this.line = null, this.spans = null
      }
      bidiSpansAt(EE) {
        return (!this.line || this.line.from > EE || this.line.to < EE) && (this.line = this.view.state.doc.lineAt(EE), this.spans = this.view.bidiSpans(this.line)), this
      }
      baseDirAt(EE, mE) {
        let {
          line: XE,
          spans: uE
        } = this.bidiSpansAt(EE);
        return uE[Jm.find(uE, EE - XE.from, -1, mE)].level == this.baseDir
      }
      dirAt(EE, mE) {
        let {
          line: XE,
          spans: uE
        } = this.bidiSpansAt(EE);
        return uE[Jm.find(uE, EE - XE.from, -1, mE)].dir
      }
      bidiIn(EE, mE) {
        let {
          spans: XE,
          line: uE
        } = this.bidiSpansAt(EE);
        return XE.length > 1 || XE.length && (XE[0].level != this.baseDir || XE[0].to + uE.from < mE)
      }
      scan(EE, mE) {
        let XE, uE, OE, pE = 0,
          lE = EE.length - 1,
          UE = new Set,
          DE = this.bidiIn(EE[0], EE[lE]),
          qE = -1,
          CE = 1e9;
        EE: for (; pE < lE;) {
          let IE = lE - pE,
            cE = pE + lE >> 1;
          mE: if (UE.has(cE)) {
            let EE = pE + Math.floor(Math.random() * IE);
            for (let mE = 0; mE < IE; mE++) {
              if (!UE.has(EE)) {
                cE = EE;
                break mE
              }
              EE++, EE == lE && (EE = pE)
            }
            break EE
          } UE.add(cE);
          let LE = mE(cE);
          if (LE)
            for (let mE = 0; mE < LE.length; mE++) {
              let UE = LE[mE],
                IE = 0;
              if (!(0 == UE.width && LE.length > 1)) {
                if (UE.bottom < this.y)(!XE || XE.bottom < UE.bottom) && (XE = UE), IE = 1;
                else if (UE.top > this.y)(!uE || uE.top > UE.top) && (uE = UE), IE = -1;
                else {
                  let EE = UE.left > this.x ? this.x - UE.left : UE.right < this.x ? this.x - UE.right : 0,
                    mE = Math.abs(EE);
                  mE < CE && (qE = cE, CE = mE, OE = UE), EE && (IE = EE < 0 == (this.baseDir == qm.LTR) ? -1 : 1)
                } - 1 != IE || DE && !this.baseDirAt(EE[cE], 1) ? 1 != IE || DE && !this.baseDirAt(EE[cE + 1], -1) || (pE = cE + 1) : lE = cE
              }
            }
        }
        if (!OE) {
          let OE = XE && (!uE || this.y - XE.bottom < uE.top - this.y) ? XE : uE;
          return this.y = (OE.top + OE.bottom) / 2, this.scan(EE, mE)
        }
        if (CE) {
          if (XE && XE.bottom > OE.top) return this.y = XE.bottom - 1, this.scan(EE, mE);
          if (uE && uE.top < OE.bottom) return this.y = uE.top + 1, this.scan(EE, mE)
        }
        let IE = (DE ? this.dirAt(EE[qE], 1) : this.baseDir) == qm.LTR;
        return {
          i: qE,
          after: this.x > (OE.left + OE.right) / 2 == IE
        }
      }
      scanText(EE, mE) {
        let XE = [];
        for (let pE = 0; pE < EE.length; pE = (0, uE.V)(EE.text, pE)) XE.push(mE + pE);
        XE.push(mE + EE.length);
        let OE = this.scan(XE, (uE => {
          let OE = XE[uE] - mE,
            pE = XE[uE + 1] - mE;
          return um(EE.dom, OE, pE).getClientRects()
        }));
        return OE.after ? new rX(XE[OE.i + 1], -1) : new rX(XE[OE.i], 1)
      }
      scanTile(EE, mE) {
        if (!EE.length) return new rX(mE, 1);
        if (1 == EE.children.length) {
          let XE = EE.children[0];
          if (XE.isText()) return this.scanText(XE, mE);
          if (XE.isComposite()) return this.scanTile(XE, mE)
        }
        let XE = [mE];
        for (let lE = 0, UE = mE; lE < EE.children.length; lE++) XE.push(UE += EE.children[lE].length);
        let uE = this.scan(XE, (mE => {
            let XE = EE.children[mE];
            return 48 & XE.flags ? null : (1 == XE.dom.nodeType ? XE.dom : um(XE.dom, 0, XE.length)).getClientRects()
          })),
          OE = EE.children[uE.i],
          pE = XE[uE.i];
        return OE.isText() ? this.scanText(OE, pE) : OE.isComposite() ? this.scanTile(OE, pE) : uE.after ? new rX(XE[uE.i + 1], -1) : new rX(pE, 1)
      }
    }
    const aX = "\uffff";
    class tX {
      constructor(EE, mE) {
        this.points = EE, this.view = mE, this.text = "", this.lineSeparator = mE.state.facet(uE.o.lineSeparator)
      }
      append(EE) {
        this.text += EE
      }
      lineBreak() {
        this.text += aX
      }
      readRange(EE, mE) {
        if (!EE) return this;
        let XE = EE.parentNode;
        for (let uE = EE;;) {
          this.findPointBefore(XE, uE);
          let EE = this.text.length;
          this.readNode(uE);
          let OE = LX.get(uE),
            pE = uE.nextSibling;
          if (pE == mE) {
            (null === OE || void 0 === OE ? void 0 : OE.breakAfter) && !pE && XE != this.view.contentDOM && this.lineBreak();
            break
          }
          let lE = LX.get(pE);
          (OE && lE ? OE.breakAfter : (OE ? OE.breakAfter : VE(uE)) || VE(pE) && ("BR" != uE.nodeName || (null === OE || void 0 === OE ? void 0 : OE.isWidget())) && this.text.length > EE) && !mu(pE, mE) && this.lineBreak(), uE = pE
        }
        return this.findPointBefore(XE, mE), this
      }
      readTextNode(EE) {
        let mE = EE.nodeValue;
        for (let XE of this.points) XE.node == EE && (XE.pos = this.text.length + Math.min(XE.offset, mE.length));
        for (let XE = 0, uE = this.lineSeparator ? null : /\r\n?|\n/g;;) {
          let OE, pE = -1,
            lE = 1;
          if (this.lineSeparator ? (pE = mE.indexOf(this.lineSeparator, XE), lE = this.lineSeparator.length) : (OE = uE.exec(mE)) && (pE = OE.index, lE = OE[0].length), this.append(mE.slice(XE, pE < 0 ? mE.length : pE)), pE < 0) break;
          if (this.lineBreak(), lE > 1)
            for (let mE of this.points) mE.node == EE && mE.pos > this.text.length && (mE.pos -= lE - 1);
          XE = pE + lE
        }
      }
      readNode(EE) {
        let mE = LX.get(EE),
          XE = mE && mE.overrideDOMText;
        if (null != XE) {
          this.findPointInside(EE, XE.length);
          for (let EE = XE.iter(); !EE.next().done;) EE.lineBreak ? this.lineBreak() : this.append(EE.value)
        } else 3 == EE.nodeType ? this.readTextNode(EE) : "BR" == EE.nodeName ? EE.nextSibling && this.lineBreak() : 1 == EE.nodeType && this.readRange(EE.firstChild, null)
      }
      findPointBefore(EE, mE) {
        for (let XE of this.points) XE.node == EE && EE.childNodes[XE.offset] == mE && (XE.pos = this.text.length)
      }
      findPointInside(EE, mE) {
        for (let XE of this.points)(3 == EE.nodeType ? XE.node == EE : EE.contains(XE.node)) && (XE.pos = this.text.length + (Eu(EE, XE.node, XE.offset) ? mE : 0))
      }
    }

    function Eu(EE, mE, XE) {
      for (;;) {
        if (!mE || XE < kE(mE)) return !1;
        if (mE == EE) return !0;
        XE = nE(mE) + 1, mE = mE.parentNode
      }
    }

    function mu(EE, mE) {
      let XE;
      for (; EE != mE && EE; EE = EE.nextSibling) {
        let mE = LX.get(EE);
        if (!(null === mE || void 0 === mE ? void 0 : mE.isWidget())) return !1;
        mE && (XE || (XE = [])).push(mE)
      }
      if (XE)
        for (let uE of XE) {
          let EE = uE.overrideDOMText;
          if (null === EE || void 0 === EE ? void 0 : EE.length) return !1
        }
      return !0
    }
    class Xu {
      constructor(EE, mE) {
        this.node = EE, this.offset = mE, this.pos = -1
      }
    }
    class uu {
      constructor(EE, mE, XE, OE) {
        this.typeOver = OE, this.bounds = null, this.text = "", this.domChanged = mE > -1;
        let {
          impreciseHead: pE,
          impreciseAnchor: lE
        } = EE.docView, UE = EE.state.selection;
        if (EE.state.readOnly && mE > -1) this.newSel = null;
        else if (mE > -1 && (this.bounds = Ou(EE.docView.tile, mE, XE, 0))) {
          let mE = pE || lE ? [] : function(EE) {
              let mE = [];
              if (EE.root.activeElement != EE.contentDOM) return mE;
              let {
                anchorNode: XE,
                anchorOffset: uE,
                focusNode: OE,
                focusOffset: pE
              } = EE.observer.selectionRange;
              XE && (mE.push(new Xu(XE, uE)), OE == XE && pE == uE || mE.push(new Xu(OE, pE)));
              return mE
            }(EE),
            XE = new tX(mE, EE);
          XE.readRange(this.bounds.startDOM, this.bounds.endDOM), this.text = XE.text, this.newSel = function(EE, mE) {
            if (0 == EE.length) return null;
            let XE = EE[0].pos,
              OE = 2 == EE.length ? EE[1].pos : XE;
            return XE > -1 && OE > -1 ? uE.m.single(XE + mE, OE + mE) : null
          }(mE, this.bounds.from)
        } else {
          let mE = EE.observer.selectionRange,
            XE = pE && pE.node == mE.focusNode && pE.offset == mE.focusOffset || !FE(EE.contentDOM, mE.focusNode) ? UE.main.head : EE.docView.posFromDOM(mE.focusNode, mE.focusOffset),
            OE = lE && lE.node == mE.anchorNode && lE.offset == mE.anchorOffset || !FE(EE.contentDOM, mE.anchorNode) ? UE.main.anchor : EE.docView.posFromDOM(mE.anchorNode, mE.anchorOffset),
            DE = EE.viewport;
          if ((HE.ios || HE.chrome) && UE.main.empty && XE != OE && (DE.from > 0 || DE.to < EE.state.doc.length)) {
            let mE = Math.min(XE, OE),
              uE = Math.max(XE, OE),
              pE = DE.from - mE,
              lE = DE.to - uE;
            0 != pE && 1 != pE && 0 != mE || 0 != lE && -1 != lE && uE != EE.state.doc.length || (XE = 0, OE = EE.state.doc.length)
          }
          if (EE.inputState.composing > -1 && UE.Dc.length > 1) this.newSel = UE.replaceRange(uE.m.range(OE, XE));
          else if (EE.lineWrapping && OE == XE && (!UE.main.empty || UE.main.head != XE) && EE.inputState.lastTouchTime > Date.now() - 100) {
            let mE = EE.coordsAtPos(XE, -1),
              OE = 0;
            mE && (OE = EE.inputState.lastTouchY <= mE.bottom ? -1 : 1), this.newSel = uE.m.create([uE.m.cursor(XE, OE)])
          } else this.newSel = uE.m.single(OE, XE)
        }
      }
    }

    function Ou(EE, mE, XE, uE) {
      if (EE.isComposite()) {
        let OE = -1,
          pE = -1,
          lE = -1,
          UE = -1;
        for (let DE = 0, qE = uE, CE = uE; DE < EE.children.length; DE++) {
          let uE = EE.children[DE],
            IE = qE + uE.length;
          if (qE < mE && IE > XE) return Ou(uE, mE, XE, qE);
          if (IE >= mE && -1 == OE && (OE = DE, pE = qE), qE > XE && uE.dom.parentNode == EE.dom) {
            lE = DE, UE = CE;
            break
          }
          CE = IE, qE = IE + uE.breakAfter
        }
        return {
          from: pE,
          to: UE < 0 ? uE + EE.length : UE,
          startDOM: (OE ? EE.children[OE - 1].dom.nextSibling : null) || EE.dom.firstChild,
          endDOM: lE < EE.children.length && lE >= 0 ? EE.children[lE].dom : null
        }
      }
      return EE.isText() ? {
        from: uE,
        to: uE + EE.length,
        startDOM: EE.dom,
        endDOM: EE.dom.nextSibling
      } : null
    }

    function pu(EE, mE) {
      let XE, {
          newSel: OE
        } = mE,
        {
          state: pE
        } = EE,
        lE = pE.selection.main,
        UE = EE.inputState.lastKeyTime > Date.now() - 100 ? EE.inputState.lastKeyCode : -1;
      if (mE.bounds) {
        let {
          from: EE,
          to: OE
        } = mE.bounds, DE = lE.from, qE = null;
        (8 === UE || HE.android && mE.text.length < OE - EE) && (DE = lE.to, qE = "end");
        let CE, IE, cE = pE.doc.sliceString(EE, OE, aX);
        !lE.empty && lE.from >= EE && lE.to <= OE && (mE.typeOver || cE != mE.text) && cE.slice(0, lE.from - EE) == mE.text.slice(0, lE.from - EE) && cE.slice(lE.to - EE) == mE.text.slice(CE = mE.text.length - (cE.length - (lE.to - EE))) ? XE = {
          from: lE.from,
          to: lE.to,
          insert: uE.L.of(mE.text.slice(lE.from - EE, CE).split(aX))
        } : (IE = Uu(cE, mE.text, DE - EE, qE)) && (HE.chrome && 13 == UE && IE.toB == IE.from + 2 && mE.text.slice(IE.from, IE.toB) == aX + aX && IE.toB--, XE = {
          from: EE + IE.from,
          to: EE + IE.toA,
          insert: uE.L.of(mE.text.slice(IE.from, IE.toB).split(aX))
        })
      } else OE && (!EE.hasFocus && pE.facet(km) || Du(OE, lE)) && (OE = null);
      if (!XE && !OE) return !1;
      if ((HE.mac || HE.android) && XE && XE.from == XE.to && XE.from == lE.head - 1 && /^\. ?$/.test(XE.insert.toString()) && "off" == EE.contentDOM.getAttribute("autocorrect") ? (OE && 2 == XE.insert.length && (OE = uE.m.single(OE.main.anchor - 1, OE.main.head - 1)), XE = {
          from: XE.from,
          to: XE.to,
          insert: uE.L.of([XE.insert.toString().replace(".", " ")])
        }) : pE.doc.lineAt(lE.from).to < lE.to && EE.docView.lineHasWidget(lE.to) && EE.inputState.insertingTextAt > Date.now() - 50 ? XE = {
          from: lE.from,
          to: lE.to,
          insert: pE.toText(EE.inputState.insertingText)
        } : HE.chrome && XE && XE.from == XE.to && XE.from == lE.head && "\n " == XE.insert.toString() && EE.lineWrapping && (OE && (OE = uE.m.single(OE.main.anchor - 1, OE.main.head - 1)), XE = {
          from: lE.from,
          to: lE.to,
          insert: uE.L.of([" "])
        }), XE) return lu(EE, XE, OE, UE);
      if (OE && !Du(OE, lE)) {
        let mE = !1,
          XE = "select";
        return EE.inputState.lastSelectionTime > Date.now() - 50 && ("select" == EE.inputState.lastSelectionOrigin && (mE = !0), XE = EE.inputState.lastSelectionOrigin, "select.pointer" == XE && (OE = YX(pE.facet(OX).map((mE => mE(EE))), OE))), EE.dispatch({
          selection: OE,
          scrollIntoView: mE,
          userEvent: XE
        }), !0
      }
      return !1
    }

    function lu(EE, mE, XE) {
      let OE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : -1;
      if (HE.ios && EE.inputState.flushIOSKey(mE)) return !0;
      let pE = EE.state.selection.main;
      if (HE.android && (mE.to == pE.to && (mE.from == pE.from || mE.from == pE.from - 1 && " " == EE.state.sliceDoc(mE.from, pE.from)) && 1 == mE.insert.length && 2 == mE.insert.lines && Om(EE.contentDOM, "Enter", 13) || (mE.from == pE.from - 1 && mE.to == pE.to && 0 == mE.insert.length || 8 == OE && mE.insert.length < mE.to - mE.from && mE.to > pE.head) && Om(EE.contentDOM, "Backspace", 8) || mE.from == pE.from && mE.to == pE.to + 1 && 0 == mE.insert.length && Om(EE.contentDOM, "Delete", 46))) return !0;
      let lE, UE = mE.insert.toString();
      EE.inputState.composing >= 0 && EE.inputState.composing++;
      let DE = () => lE || (lE = function(EE, mE, XE) {
        let OE, pE = EE.state,
          lE = pE.selection.main,
          UE = -1;
        if (mE.from == mE.to && mE.from < lE.from || mE.from > lE.to) {
          let XE = mE.from < lE.from ? -1 : 1,
            uE = XE < 0 ? lE.from : lE.to,
            OE = VX(pE.facet(OX).map((mE => mE(EE))), uE, XE);
          mE.from == OE && (UE = OE)
        }
        if (UE > -1) OE = {
          changes: mE,
          selection: uE.m.cursor(mE.from + mE.insert.length, -1)
        };
        else if (mE.from >= lE.from && mE.to <= lE.to && mE.to - mE.from >= (lE.to - lE.from) / 3 && (!XE || XE.main.empty && XE.main.from == mE.from + mE.insert.length) && EE.inputState.composing < 0) {
          let XE = lE.from < mE.from ? pE.sliceDoc(lE.from, mE.from) : "",
            uE = lE.to > mE.to ? pE.sliceDoc(mE.to, lE.to) : "";
          OE = pE.replaceSelection(EE.state.toText(XE + mE.insert.sliceString(0, void 0, EE.state.lineBreak) + uE))
        } else {
          let UE = pE.changes(mE),
            DE = XE && XE.main.to <= UE.newLength ? XE.main : void 0;
          if (pE.selection.Dc.length > 1 && (EE.inputState.composing >= 0 || EE.inputState.compositionPendingChange) && mE.to <= lE.to + 10 && mE.to >= lE.to - 10) {
            let qE, CE = EE.state.sliceDoc(mE.from, mE.to),
              IE = XE && NX(EE, XE.main.head);
            if (IE) {
              let EE = mE.insert.length - (mE.to - mE.from);
              qE = {
                from: IE.from,
                to: IE.to - EE
              }
            } else qE = EE.state.doc.lineAt(lE.head);
            let cE = lE.to - mE.to;
            OE = pE.changeByRange((XE => {
              if (XE.from == lE.from && XE.to == lE.to) return {
                changes: UE,
                range: DE || XE.map(UE)
              };
              let OE = XE.to - cE,
                IE = OE - CE.length;
              if (EE.state.sliceDoc(IE, OE) != CE || OE >= qE.from && IE <= qE.to) return {
                range: XE
              };
              let LE = pE.changes({
                  from: IE,
                  to: OE,
                  insert: mE.insert
                }),
                ME = XE.to - lE.to;
              return {
                changes: LE,
                range: DE ? uE.m.range(Math.max(0, DE.anchor + ME), Math.max(0, DE.head + ME)) : XE.map(LE)
              }
            }))
          } else OE = {
            changes: UE,
            selection: DE && pE.selection.replaceRange(DE)
          }
        }
        let DE = "input.type";
        (EE.composing || EE.inputState.compositionPendingChange && EE.inputState.compositionEndedAt > Date.now() - 50) && (EE.inputState.compositionPendingChange = !1, DE += ".compose", EE.inputState.compositionFirstChange && (DE += ".start", EE.inputState.compositionFirstChange = !1));
        return pE.update(OE, {
          userEvent: DE,
          scrollIntoView: !0
        })
      }(EE, mE, XE));
      return EE.state.facet(Km).some((XE => XE(EE, mE.from, mE.to, UE, DE))) || EE.dispatch(DE()), !0
    }

    function Uu(EE, mE, XE, uE) {
      let OE = Math.min(EE.length, mE.length),
        pE = 0;
      for (; pE < OE && EE.charCodeAt(pE) == mE.charCodeAt(pE);) pE++;
      if (pE == OE && EE.length == mE.length) return null;
      let lE = EE.length,
        UE = mE.length;
      for (; lE > 0 && UE > 0 && EE.charCodeAt(lE - 1) == mE.charCodeAt(UE - 1);) lE--, UE--;
      if ("end" == uE) {
        XE -= lE + Math.max(0, pE - Math.min(lE, UE)) - pE
      }
      if (lE < pE && EE.length < mE.length) {
        pE -= XE <= pE && XE >= lE ? pE - XE : 0, UE = pE + (UE - lE), lE = pE
      } else if (UE < pE) {
        pE -= XE <= pE && XE >= UE ? pE - XE : 0, lE = pE + (lE - UE), UE = pE
      }
      return {
        from: pE,
        toA: lE,
        toB: UE
      }
    }

    function Du(EE, mE) {
      return mE.head == EE.main.head && mE.anchor == EE.main.anchor
    }
    class qu {
      setSelectionOrigin(EE) {
        this.lastSelectionOrigin = EE, this.lastSelectionTime = Date.now()
      }
      constructor(EE) {
        this.view = EE, this.lastKeyCode = 0, this.lastKeyTime = 0, this.lastTouchTime = 0, this.lastTouchX = 0, this.lastTouchY = 0, this.lastFocusTime = 0, this.lastScrollTop = 0, this.lastScrollLeft = 0, this.lastWheelEvent = 0, this.pendingIOSKey = void 0, this.tabFocusMode = -1, this.lastSelectionOrigin = null, this.lastSelectionTime = 0, this.lastContextMenu = 0, this.scrollHandlers = [], this.handlers = Object.create(null), this.composing = -1, this.compositionFirstChange = null, this.compositionEndedAt = 0, this.compositionPendingKey = !1, this.compositionPendingChange = !1, this.insertingText = "", this.insertingTextAt = 0, this.mouseSelection = null, this.draggedContent = null, this.handleEvent = this.handleEvent.bind(this), this.notifiedFocused = EE.hasFocus, HE.safari && EE.contentDOM.addEventListener("input", (() => null)), HE.gecko && function(EE) {
          fu.has(EE) || (fu.add(EE), EE.addEventListener("copy", (() => {})), EE.addEventListener("cut", (() => {})))
        }(EE.contentDOM.ownerDocument)
      }
      handleEvent(EE) {
        (function(EE, mE) {
          if (!mE.bubbles) return !0;
          if (mE.defaultPrevented) return !1;
          for (let XE, uE = mE.target; uE != EE.contentDOM; uE = uE.parentNode)
            if (!uE || 11 == uE.nodeType || (XE = LX.get(uE)) && XE.isWidget() && !XE.isHidden && XE.widget.ignoreEvent(mE)) return !1;
          return !0
        })(this.view, EE) && !this.ignoreDuringComposition(EE) && ("keydown" == EE.type && this.keydown(EE) || (0 != this.view.updateState ? Promise.resolve().then((() => this.runHandlers(EE.type, EE))) : this.runHandlers(EE.type, EE)))
      }
      runHandlers(EE, mE) {
        let XE = this.handlers[EE];
        if (XE) {
          for (let EE of XE.observers) EE(this.view, mE);
          for (let EE of XE.handlers) {
            if (mE.defaultPrevented) break;
            if (EE(this.view, mE)) {
              mE.preventDefault();
              break
            }
          }
        }
      }
      ensureHandlers(EE) {
        let mE = Iu(EE),
          XE = this.handlers,
          uE = this.view.contentDOM;
        for (let OE in mE)
          if ("scroll" != OE) {
            let EE = !mE[OE].handlers.length,
              pE = XE[OE];
            pE && EE != !pE.handlers.length && (uE.removeEventListener(OE, this.handleEvent), pE = null), pE || uE.addEventListener(OE, this.handleEvent, {
              passive: EE
            })
          } for (let OE in XE) "scroll" == OE || mE[OE] || uE.removeEventListener(OE, this.handleEvent);
        this.handlers = mE
      }
      keydown(EE) {
        if (this.lastKeyCode = EE.keyCode, this.lastKeyTime = Date.now(), 9 == EE.keyCode && this.tabFocusMode > -1 && (!this.tabFocusMode || Date.now() <= this.tabFocusMode)) return !0;
        if (this.tabFocusMode > 0 && 27 != EE.keyCode && Mu.indexOf(EE.keyCode) < 0 && (this.tabFocusMode = -1), HE.android && HE.chrome && !EE.synthetic && (13 == EE.keyCode || 8 == EE.keyCode)) return this.view.observer.delayAndroidKey(EE.key, EE.keyCode), !0;
        let mE;
        return !HE.ios || EE.synthetic || EE.altKey || EE.metaKey || EE.shiftKey || !((mE = cu.find((mE => mE.keyCode == EE.keyCode))) && !EE.ctrlKey || Lu.indexOf(EE.key) > -1 && EE.ctrlKey) ? (229 != EE.keyCode && this.view.observer.forceFlush(), !1) : (this.pendingIOSKey = mE || EE, setTimeout((() => this.flushIOSKey()), 250), !0)
      }
      flushIOSKey(EE) {
        let mE = this.pendingIOSKey;
        return !!mE && (!("Enter" == mE.key && EE && EE.from < EE.to && /^\S+$/.test(EE.insert.toString())) && (this.pendingIOSKey = void 0, Om(this.view.contentDOM, mE.key, mE.keyCode, mE instanceof KeyboardEvent ? mE : void 0)))
      }
      ignoreDuringComposition(EE) {
        return !(!/^key/.test(EE.type) || EE.synthetic) && (this.composing > 0 || !!(HE.safari && !HE.ios && this.compositionPendingKey && Date.now() - this.compositionEndedAt < 100) && (this.compositionPendingKey = !1, !0))
      }
      startMouseSelection(EE) {
        this.mouseSelection && this.mouseSelection.destroy(), this.mouseSelection = EE
      }
      update(EE) {
        this.view.observer.update(EE), this.mouseSelection && this.mouseSelection.update(EE), this.draggedContent && EE.docChanged && (this.draggedContent = this.draggedContent.map(EE.changes)), EE.transactions.length && (this.lastKeyCode = this.lastSelectionTime = 0)
      }
      destroy() {
        this.mouseSelection && this.mouseSelection.destroy()
      }
    }

    function Cu(EE, mE) {
      return (XE, uE) => {
        try {
          return mE.call(EE, uE, XE)
        } catch (OE) {
          Ym(XE.state, OE)
        }
      }
    }

    function Iu(EE) {
      let mE = Object.create(null);

      function XE(EE) {
        return mE[EE] || (mE[EE] = {
          observers: [],
          handlers: []
        })
      }
      for (let uE of EE) {
        let EE = uE.spec,
          mE = EE && EE.plugin.domEventHandlers,
          OE = EE && EE.plugin.domEventObservers;
        if (mE)
          for (let pE in mE) {
            let EE = mE[pE];
            EE && XE(pE).handlers.push(Cu(uE.value, EE))
          }
        if (OE)
          for (let pE in OE) {
            let EE = OE[pE];
            EE && XE(pE).observers.push(Cu(uE.value, EE))
          }
      }
      for (let uE in Pu) XE(uE).handlers.push(Pu[uE]);
      for (let uE in ou) XE(uE).observers.push(ou[uE]);
      return mE
    }
    const cu = [{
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
      Lu = "dthko",
      Mu = [16, 17, 18, 20, 91, 92, 224, 225];

    function eu(EE) {
      return .7 * Math.max(0, EE) + 8
    }
    class Au {
      constructor(EE, mE, XE, OE) {
        this.view = EE, this.startEvent = mE, this.style = XE, this.mustSelect = OE, this.scrollSpeed = {
          x: 0,
          y: 0
        }, this.scrolling = -1, this.lastEvent = mE, this.scrollParents = aE(EE.contentDOM), this.atoms = EE.state.facet(OX).map((mE => mE(EE)));
        let pE = EE.contentDOM.ownerDocument;
        pE.addEventListener("mousemove", this.move = this.move.bind(this)), pE.addEventListener("mouseup", this.up = this.up.bind(this)), this.extend = mE.shiftKey, this.multiple = EE.state.facet(uE.o.allowMultipleSelections) && function(EE, mE) {
          let XE = EE.state.facet(im);
          return XE.length ? XE[0](mE) : HE.mac ? mE.metaKey : mE.ctrlKey
        }(EE, mE), this.dragging = !(! function(EE, mE) {
          let {
            main: XE
          } = EE.state.selection;
          if (XE.empty) return !1;
          let uE = NE(EE.root);
          if (!uE || 0 == uE.rangeCount) return !0;
          let OE = uE.getRangeAt(0).getClientRects();
          for (let pE = 0; pE < OE.length; pE++) {
            let EE = OE[pE];
            if (EE.left <= mE.clientX && EE.right >= mE.clientX && EE.top <= mE.clientY && EE.bottom >= mE.clientY) return !0
          }
          return !1
        }(EE, mE) || 1 != Qu(mE)) && null
      }
      start(EE) {
        !1 === this.dragging && this.select(EE)
      }
      move(EE) {
        if (0 == EE.buttons) return this.destroy();
        if (this.dragging || null == this.dragging && (mE = this.startEvent, XE = EE, Math.max(Math.abs(mE.clientX - XE.clientX), Math.abs(mE.clientY - XE.clientY)) < 10)) return;
        var mE, XE;
        this.select(this.lastEvent = EE);
        let uE = 0,
          OE = 0,
          pE = 0,
          lE = 0,
          UE = this.view.win.innerWidth,
          DE = this.view.win.innerHeight;
        this.scrollParents.x && ({
          left: pE,
          right: UE
        } = this.scrollParents.x.getBoundingClientRect()), this.scrollParents.y && ({
          top: lE,
          bottom: DE
        } = this.scrollParents.y.getBoundingClientRect());
        let qE = DX(this.view);
        EE.clientX - qE.left <= pE + 6 ? uE = -eu(pE - EE.clientX) : EE.clientX + qE.right >= UE - 6 && (uE = eu(EE.clientX - UE)), EE.clientY - qE.top <= lE + 6 ? OE = -eu(lE - EE.clientY) : EE.clientY + qE.bottom >= DE - 6 && (OE = eu(EE.clientY - DE)), this.setScrollSpeed(uE, OE)
      }
      up(EE) {
        null == this.dragging && this.select(this.lastEvent), this.dragging || EE.preventDefault(), this.destroy()
      }
      destroy() {
        this.setScrollSpeed(0, 0);
        let EE = this.view.contentDOM.ownerDocument;
        EE.removeEventListener("mousemove", this.move), EE.removeEventListener("mouseup", this.up), this.view.inputState.mouseSelection = this.view.inputState.draggedContent = null
      }
      setScrollSpeed(EE, mE) {
        this.scrollSpeed = {
          x: EE,
          y: mE
        }, EE || mE ? this.scrolling < 0 && (this.scrolling = setInterval((() => this.scroll()), 50)) : this.scrolling > -1 && (clearInterval(this.scrolling), this.scrolling = -1)
      }
      scroll() {
        let {
          x: EE,
          y: mE
        } = this.scrollSpeed;
        EE && this.scrollParents.x && (this.scrollParents.x.scrollLeft += EE, EE = 0), mE && this.scrollParents.y && (this.scrollParents.y.scrollTop += mE, mE = 0), (EE || mE) && this.view.win.scrollBy(EE, mE), !1 === this.dragging && this.select(this.lastEvent)
      }
      select(EE) {
        let {
          view: mE
        } = this, XE = YX(this.atoms, this.style.get(EE, this.extend, this.multiple));
        !this.mustSelect && XE.eq(mE.state.selection, !1 === this.dragging) || this.view.dispatch({
          selection: XE,
          userEvent: "select.pointer"
        }), this.mustSelect = !1
      }
      update(EE) {
        EE.transactions.some((EE => EE.isUserEvent("input.type"))) ? this.destroy() : this.style.update(EE) && setTimeout((() => this.select(this.lastEvent)), 20)
      }
    }
    const Pu = Object.create(null),
      ou = Object.create(null),
      Ju = HE.ie && HE.ie_version < 15 || HE.ios && HE.webkit_version < 604;

    function Tu(EE, mE, XE) {
      for (let uE of EE.facet(mE)) XE = uE(XE, EE);
      return XE
    }

    function yu(EE, mE) {
      mE = Tu(EE.state, Wm, mE);
      let XE, {
          state: OE
        } = EE,
        pE = 1,
        lE = OE.toText(mE),
        UE = lE.lines == OE.selection.Dc.length;
      if (null != iu && OE.selection.Dc.every((EE => EE.empty)) && iu == lE.toString()) {
        let EE = -1;
        XE = OE.changeByRange((XE => {
          let DE = OE.doc.lineAt(XE.from);
          if (DE.from == EE) return {
            range: XE
          };
          EE = DE.from;
          let qE = OE.toText((UE ? lE.line(pE++).text : mE) + OE.lineBreak);
          return {
            changes: {
              from: DE.from,
              insert: qE
            },
            range: uE.m.cursor(XE.from + qE.length)
          }
        }))
      } else XE = UE ? OE.changeByRange((EE => {
        let mE = lE.line(pE++);
        return {
          changes: {
            from: EE.from,
            to: EE.to,
            insert: mE.text
          },
          range: uE.m.cursor(EE.from + mE.length)
        }
      })) : OE.replaceSelection(lE);
      EE.dispatch(XE, {
        userEvent: "input.paste",
        scrollIntoView: !0
      })
    }

    function bu(EE, mE, XE, OE) {
      if (1 == OE) return uE.m.cursor(mE, XE);
      if (2 == OE) return function(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 1,
          OE = EE.charCategorizer(mE),
          pE = EE.doc.lineAt(mE),
          lE = mE - pE.from;
        if (0 == pE.length) return uE.m.cursor(mE);
        0 == lE ? XE = 1 : lE == pE.length && (XE = -1);
        let UE = lE,
          DE = lE;
        XE < 0 ? UE = (0, uE.V)(pE.text, lE, !1) : DE = (0, uE.V)(pE.text, lE);
        let qE = OE(pE.text.slice(UE, DE));
        for (; UE > 0;) {
          let EE = (0, uE.V)(pE.text, UE, !1);
          if (OE(pE.text.slice(EE, UE)) != qE) break;
          UE = EE
        }
        for (; DE < pE.length;) {
          let EE = (0, uE.V)(pE.text, DE);
          if (OE(pE.text.slice(DE, EE)) != qE) break;
          DE = EE
        }
        return uE.m.range(UE + pE.from, DE + pE.from)
      }(EE.state, mE, XE);
      {
        let OE = EE.docView.lineAt(mE, XE),
          pE = EE.state.doc.lineAt(OE ? OE.posAtEnd : mE),
          lE = OE ? OE.posAtStart : pE.from,
          UE = OE ? OE.posAtEnd : pE.to;
        return UE < EE.state.doc.length && UE == pE.to && UE++, uE.m.range(lE, UE)
      }
    }
    ou.scroll = EE => {
      EE.inputState.lastScrollTop = EE.scrollDOM.scrollTop, EE.inputState.lastScrollLeft = EE.scrollDOM.scrollLeft
    }, ou.wheel = ou.mousewheel = EE => {
      EE.inputState.lastWheelEvent = Date.now()
    }, Pu.keydown = (EE, mE) => (EE.inputState.setSelectionOrigin("select"), 27 == mE.keyCode && 0 != EE.inputState.tabFocusMode && (EE.inputState.tabFocusMode = Date.now() + 2e3), !1), ou.touchstart = (EE, mE) => {
      let XE = EE.inputState,
        uE = mE.targetTouches[0];
      XE.lastTouchTime = Date.now(), uE && (XE.lastTouchX = uE.clientX, XE.lastTouchY = uE.clientY), XE.setSelectionOrigin("select.pointer")
    }, ou.touchmove = EE => {
      EE.inputState.setSelectionOrigin("select.pointer")
    }, Pu.mousedown = (EE, mE) => {
      if (EE.observer.flush(), EE.inputState.lastTouchTime > Date.now() - 2e3) return !1;
      let XE = null;
      for (let uE of EE.state.facet(Rm))
        if (XE = uE(EE, mE), XE) break;
      if (XE || 0 != mE.button || (XE = function(EE, mE) {
          let XE = EE.posAndSideAtCoords({
              x: mE.clientX,
              y: mE.clientY
            }, !1),
            OE = Qu(mE),
            pE = EE.state.selection;
          return {
            update(EE) {
              EE.docChanged && (XE.pos = EE.changes.mapPos(XE.pos), pE = pE.map(EE.changes))
            },
            get(mE, lE, UE) {
              let DE, qE = EE.posAndSideAtCoords({
                  x: mE.clientX,
                  y: mE.clientY
                }, !1),
                CE = bu(EE, qE.pos, qE.assoc, OE);
              if (XE.pos != qE.pos && !lE) {
                let mE = bu(EE, XE.pos, XE.assoc, OE),
                  pE = Math.min(mE.from, CE.from),
                  lE = Math.max(mE.to, CE.to);
                CE = pE < CE.from ? uE.m.range(pE, lE, CE.assoc) : uE.m.range(lE, pE, CE.assoc)
              }
              return lE ? pE.replaceRange(pE.main.extend(CE.from, CE.to, CE.assoc)) : UE && 1 == OE && pE.Dc.length > 1 && (DE = function(EE, mE) {
                for (let XE = 0; XE < EE.Dc.length; XE++) {
                  let {
                    from: OE,
                    to: pE
                  } = EE.Dc[XE];
                  if (OE <= mE && pE >= mE) return uE.m.create(EE.Dc.slice(0, XE).concat(EE.Dc.slice(XE + 1)), EE.mainIndex == XE ? 0 : EE.mainIndex - (EE.mainIndex > XE ? 1 : 0))
                }
                return null
              }(pE, qE.pos)) ? DE : UE ? pE.addRange(CE) : uE.m.create([CE])
            }
          }
        }(EE, mE)), XE) {
        let uE = !EE.hasFocus;
        EE.inputState.startMouseSelection(new Au(EE, mE, XE, uE)), uE && EE.observer.ignore((() => {
          Xm(EE.contentDOM);
          let mE = EE.root.activeElement;
          mE && !mE.contains(EE.contentDOM) && mE.blur()
        }));
        let OE = EE.inputState.mouseSelection;
        if (OE) return OE.start(mE), !1 === OE.dragging
      } else EE.inputState.setSelectionOrigin("select.pointer");
      return !1
    };
    const Hu = HE.ie && HE.ie_version <= 11;
    let hu = null,
      ju = 0,
      zu = 0;

    function Qu(EE) {
      if (!Hu) return EE.detail;
      let mE = hu,
        XE = zu;
      return hu = EE, zu = Date.now(), ju = !mE || XE > Date.now() - 400 && Math.abs(mE.clientX - EE.clientX) < 2 && Math.abs(mE.clientY - EE.clientY) < 2 ? (ju + 1) % 3 : 1
    }

    function Su(EE, mE, XE, uE) {
      if (!(XE = Tu(EE.state, Wm, XE))) return;
      let OE = EE.posAtCoords({
          x: mE.clientX,
          y: mE.clientY
        }, !1),
        {
          draggedContent: pE
        } = EE.inputState,
        lE = uE && pE && function(EE, mE) {
          let XE = EE.state.facet(sm);
          return XE.length ? XE[0](mE) : HE.mac ? !mE.altKey : !mE.ctrlKey
        }(EE, mE) ? {
          from: pE.from,
          to: pE.to
        } : null,
        UE = {
          from: OE,
          insert: XE
        },
        DE = EE.state.changes(lE ? [lE, UE] : UE);
      EE.focus(), EE.dispatch({
        changes: DE,
        selection: {
          anchor: DE.mapPos(OE, -1),
          head: DE.mapPos(OE, 1)
        },
        userEvent: lE ? "move.drop" : "input.drop"
      }), EE.inputState.draggedContent = null
    }
    Pu.dragstart = (EE, mE) => {
      let {
        selection: {
          main: XE
        }
      } = EE.state;
      if (mE.target.draggable) {
        let OE = EE.docView.tile.nearest(mE.target);
        if (OE && OE.isWidget()) {
          let EE = OE.posAtStart,
            mE = EE + OE.length;
          (EE >= XE.to || mE <= XE.from) && (XE = uE.m.range(EE, mE))
        }
      }
      let {
        inputState: OE
      } = EE;
      return OE.mouseSelection && (OE.mouseSelection.dragging = !0), OE.draggedContent = XE, mE.dataTransfer && (mE.dataTransfer.setData("Text", Tu(EE.state, xm, EE.state.sliceDoc(XE.from, XE.to))), mE.dataTransfer.effectAllowed = "copyMove"), !1
    }, Pu.dragend = EE => (EE.inputState.draggedContent = null, !1), Pu.drop = (EE, mE) => {
      if (!mE.dataTransfer) return !1;
      if (EE.state.readOnly) return !0;
      let XE = mE.dataTransfer.files;
      if (XE && XE.length) {
        let uE = Array(XE.length),
          OE = 0,
          pE = () => {
            ++OE == XE.length && Su(EE, mE, uE.filter((EE => null != EE)).join(EE.state.lineBreak), !1)
          };
        for (let EE = 0; EE < XE.length; EE++) {
          let mE = new FileReader;
          mE.onerror = pE, mE.onload = () => {
            /[\x00-\x08\x0e-\x1f]{2}/.test(mE.result) || (uE[EE] = mE.result), pE()
          }, mE.readAsText(XE[EE])
        }
        return !0
      } {
        let XE = mE.dataTransfer.getData("Text");
        if (XE) return Su(EE, mE, XE, !0), !0
      }
      return !1
    }, Pu.paste = (EE, mE) => {
      if (EE.state.readOnly) return !0;
      EE.observer.flush();
      let XE = Ju ? null : mE.clipboardData;
      return XE ? (yu(EE, XE.getData("text/plain") || XE.getData("text/uri-list")), !0) : (function(EE) {
        let mE = EE.dom.parentNode;
        if (!mE) return;
        let XE = mE.appendChild(document.createElement("textarea"));
        XE.style.cssText = "position: fixed; left: -10000px; top: 10px", XE.focus(), setTimeout((() => {
          EE.focus(), XE.remove(), yu(EE, XE.value)
        }), 50)
      }(EE), !1)
    };
    let iu = null;
    Pu.copy = Pu.cut = (EE, mE) => {
      if (!wE(EE.contentDOM, EE.observer.selectionRange)) return !1;
      let {
        text: XE,
        Dc: uE,
        linewise: OE
      } = function(EE) {
        let mE = [],
          XE = [],
          uE = !1;
        for (let OE of EE.selection.Dc) OE.empty || (mE.push(EE.sliceDoc(OE.from, OE.to)), XE.push(OE));
        if (!mE.length) {
          let OE = -1;
          for (let {
              from: uE
            }
            of EE.selection.Dc) {
            let pE = EE.doc.lineAt(uE);
            pE.number > OE && (mE.push(pE.text), XE.push({
              from: pE.from,
              to: Math.min(EE.doc.length, pE.to + 1)
            })), OE = pE.number
          }
          uE = !0
        }
        return {
          text: Tu(EE, xm, mE.join(EE.lineBreak)),
          Dc: XE,
          linewise: uE
        }
      }(EE.state);
      if (!XE && !OE) return !1;
      iu = OE ? XE : null, "cut" != mE.type || EE.state.readOnly || EE.dispatch({
        changes: uE,
        scrollIntoView: !0,
        userEvent: "delete.cut"
      });
      let pE = Ju ? null : mE.clipboardData;
      return pE ? (pE.clearData(), pE.setData("text/plain", XE), !0) : (function(EE, mE) {
        let XE = EE.dom.parentNode;
        if (!XE) return;
        let uE = XE.appendChild(document.createElement("textarea"));
        uE.style.cssText = "position: fixed; left: -10000px; top: 10px", uE.value = mE, uE.focus(), uE.selectionEnd = mE.length, uE.selectionStart = 0, setTimeout((() => {
          uE.remove(), EE.focus()
        }), 50)
      }(EE, XE), !1)
    };
    const su = uE.d.define();

    function Ru(EE, mE) {
      let XE = [];
      for (let uE of EE.facet(gm)) {
        let OE = uE(EE, mE);
        OE && XE.push(OE)
      }
      return XE.length ? EE.update({
        effects: XE,
        annotations: su.of(!0)
      }) : null
    }

    function Bu(EE) {
      setTimeout((() => {
        let mE = EE.hasFocus;
        if (mE != EE.inputState.notifiedFocused) {
          let XE = Ru(EE.state, mE);
          XE ? EE.dispatch(XE) : EE.update([])
        }
      }), 10)
    }
    ou.focus = EE => {
      EE.inputState.lastFocusTime = Date.now(), EE.scrollDOM.scrollTop || !EE.inputState.lastScrollTop && !EE.inputState.lastScrollLeft || (EE.scrollDOM.scrollTop = EE.inputState.lastScrollTop, EE.scrollDOM.scrollLeft = EE.inputState.lastScrollLeft), Bu(EE)
    }, ou.blur = EE => {
      EE.observer.clearSelectionRange(), Bu(EE)
    }, ou.compositionstart = ou.compositionupdate = EE => {
      EE.observer.editContext || (null == EE.inputState.compositionFirstChange && (EE.inputState.compositionFirstChange = !0), EE.inputState.composing < 0 && (EE.inputState.composing = 0))
    }, ou.compositionend = EE => {
      EE.observer.editContext || (EE.inputState.composing = -1, EE.inputState.compositionEndedAt = Date.now(), EE.inputState.compositionPendingKey = !0, EE.inputState.compositionPendingChange = EE.observer.pendingRecords().length > 0, EE.inputState.compositionFirstChange = null, HE.chrome && HE.android ? EE.observer.flushSoon() : EE.inputState.compositionPendingChange ? Promise.resolve().then((() => EE.observer.flush())) : setTimeout((() => {
        EE.inputState.composing < 0 && EE.docView.hasComposition && EE.update([])
      }), 50))
    }, ou.contextmenu = EE => {
      EE.inputState.lastContextMenu = Date.now()
    }, Pu.beforeinput = (EE, mE) => {
      var XE, uE;
      if ("insertText" != mE.inputType && "insertCompositionText" != mE.inputType || (EE.inputState.insertingText = mE.data, EE.inputState.insertingTextAt = Date.now()), "insertReplacementText" == mE.inputType && EE.observer.editContext) {
        let uE = null === (XE = mE.dataTransfer) || void 0 === XE ? void 0 : XE.getData("text/plain"),
          OE = mE.getTargetRanges();
        if (uE && OE.length) {
          let mE = OE[0],
            XE = EE.posAtDOM(mE.startContainer, mE.startOffset),
            pE = EE.posAtDOM(mE.endContainer, mE.endOffset);
          return lu(EE, {
            from: XE,
            to: pE,
            insert: EE.state.toText(uE)
          }, null), !0
        }
      }
      let OE;
      if (HE.chrome && HE.android && (OE = cu.find((EE => EE.inputType == mE.inputType))) && (EE.observer.delayAndroidKey(OE.key, OE.keyCode), "Backspace" == OE.key || "Delete" == OE.key)) {
        let mE = (null === (uE = window.visualViewport) || void 0 === uE ? void 0 : uE.height) || 0;
        setTimeout((() => {
          var XE;
          ((null === (XE = window.visualViewport) || void 0 === XE ? void 0 : XE.height) || 0) > mE + 10 && EE.hasFocus && (EE.contentDOM.blur(), EE.focus())
        }), 100)
      }
      return HE.ios && "deleteContentForward" == mE.inputType && EE.observer.flushSoon(), HE.safari && "insertText" == mE.inputType && EE.inputState.composing >= 0 && setTimeout((() => ou.compositionend(EE, mE)), 20), !1
    };
    const fu = new Set;
    const Ku = ["pre-wrap", "normal", "pre-line", "break-spaces"];
    let gu = !1;

    function Wu() {
      gu = !1
    }
    class xu {
      constructor(EE) {
        this.lineWrapping = EE, this.doc = uE.L.empty, this.heightSamples = {}, this.lineHeight = 14, this.charWidth = 7, this.textHeight = 14, this.lineLength = 30
      }
      heightForGap(EE, mE) {
        let XE = this.doc.lineAt(mE).number - this.doc.lineAt(EE).number + 1;
        return this.lineWrapping && (XE += Math.max(0, Math.ceil((mE - EE - XE * this.lineLength * .5) / this.lineLength))), this.lineHeight * XE
      }
      heightForLine(EE) {
        if (!this.lineWrapping) return this.lineHeight;
        return (1 + Math.max(0, Math.ceil((EE - this.lineLength) / Math.max(1, this.lineLength - 5)))) * this.lineHeight
      }
      setDoc(EE) {
        return this.doc = EE, this
      }
      mustRefreshForWrapping(EE) {
        return Ku.indexOf(EE) > -1 != this.lineWrapping
      }
      mustRefreshForHeights(EE) {
        let mE = !1;
        for (let XE = 0; XE < EE.length; XE++) {
          let uE = EE[XE];
          uE < 0 ? XE++ : this.heightSamples[Math.floor(10 * uE)] || (mE = !0, this.heightSamples[Math.floor(10 * uE)] = !0)
        }
        return mE
      }
      refresh(EE, mE, XE, uE, OE, pE) {
        let lE = Ku.indexOf(EE) > -1,
          UE = Math.abs(mE - this.lineHeight) > .3 || this.lineWrapping != lE || Math.abs(XE - this.charWidth) > .1;
        if (this.lineWrapping = lE, this.lineHeight = mE, this.charWidth = XE, this.textHeight = uE, this.lineLength = OE, UE) {
          this.heightSamples = {};
          for (let EE = 0; EE < pE.length; EE++) {
            let mE = pE[EE];
            mE < 0 ? EE++ : this.heightSamples[Math.floor(10 * mE)] = !0
          }
        }
        return UE
      }
    }
    class Nu {
      constructor(EE, mE) {
        this.from = EE, this.heights = mE, this.index = 0
      }
      get more() {
        return this.index < this.heights.length
      }
    }
    class Fu {
      constructor(EE, mE, XE, uE, OE) {
        this.from = EE, this.length = mE, this.top = XE, this.height = uE, this._content = OE
      }
      get type() {
        return "number" == typeof this._content ? sE.Text : Array.isArray(this._content) ? this._content : this._content.type
      }
      get to() {
        return this.from + this.length
      }
      get bottom() {
        return this.top + this.height
      }
      get widget() {
        return this._content instanceof KE ? this._content.widget : null
      }
      get widgetLineBreaks() {
        return "number" == typeof this._content ? this._content : 0
      }
      join(EE) {
        let mE = (Array.isArray(this._content) ? this._content : [this]).concat(Array.isArray(EE._content) ? EE._content : [EE]);
        return new Fu(this.from, this.length + EE.length, this.top, this.height + EE.height, mE)
      }
    }
    var wu = function(EE) {
      return EE[EE.ByPos = 0] = "ByPos", EE[EE.ByHeight = 1] = "ByHeight", EE[EE.ByPosNoHeight = 2] = "ByPosNoHeight", EE
    }(wu || (wu = {}));
    const Gu = .001;
    class vu {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 2;
        this.length = EE, this.height = mE, this.flags = XE
      }
      get outdated() {
        return (2 & this.flags) > 0
      }
      set outdated(EE) {
        this.flags = (EE ? 2 : 0) | -3 & this.flags
      }
      setHeight(EE) {
        this.height != EE && (Math.abs(this.height - EE) > Gu && (gu = !0), this.height = EE)
      }
      replace(EE, mE, XE) {
        return vu.of(XE)
      }
      decomposeLeft(EE, mE) {
        mE.push(this)
      }
      decomposeRight(EE, mE) {
        mE.push(this)
      }
      applyChanges(EE, mE, XE, uE) {
        let OE = this,
          pE = XE.doc;
        for (let lE = uE.length - 1; lE >= 0; lE--) {
          let {
            fromA: UE,
            toA: DE,
            fromB: qE,
            toB: CE
          } = uE[lE], IE = OE.lineAt(UE, wu.ByPosNoHeight, XE.setDoc(mE), 0, 0), cE = IE.to >= DE ? IE : OE.lineAt(DE, wu.ByPosNoHeight, XE, 0, 0);
          for (CE += cE.to - DE, DE = cE.to; lE > 0 && IE.from <= uE[lE - 1].toA;) UE = uE[lE - 1].fromA, qE = uE[lE - 1].fromB, lE--, UE < IE.from && (IE = OE.lineAt(UE, wu.ByPosNoHeight, XE, 0, 0));
          qE += IE.from - UE, UE = IE.from;
          let LE = au.build(XE.setDoc(pE), EE, qE, CE);
          OE = nu(OE, OE.replace(UE, DE, LE))
        }
        return OE.updateHeight(XE, 0)
      }
      static empty() {
        return new ku(0, 0, 0)
      }
      static of (EE) {
        if (1 == EE.length) return EE[0];
        let mE = 0,
          XE = EE.length,
          uE = 0,
          OE = 0;
        for (;;)
          if (mE == XE)
            if (uE > 2 * OE) {
              let OE = EE[mE - 1];
              OE.break ? EE.splice(--mE, 1, OE.left, null, OE.right) : EE.splice(--mE, 1, OE.left, OE.right), XE += 1 + OE.break, uE -= OE.size
            } else {
              if (!(OE > 2 * uE)) break;
              {
                let mE = EE[XE];
                mE.break ? EE.splice(XE, 1, mE.left, null, mE.right) : EE.splice(XE, 1, mE.left, mE.right), XE += 2 + mE.break, OE -= mE.size
              }
            }
        else if (uE < OE) {
          let XE = EE[mE++];
          XE && (uE += XE.size)
        } else {
          let mE = EE[--XE];
          mE && (OE += mE.size)
        }
        let pE = 0;
        return null == EE[mE - 1] ? (pE = 1, mE--) : null == EE[mE] && (pE = 1, XE++), new Zu(vu.of(EE.slice(0, mE)), pE, vu.of(EE.slice(XE)))
      }
    }

    function nu(EE, mE) {
      return EE == mE ? EE : (EE.constructor != mE.constructor && (gu = !0), mE)
    }
    vu.prototype.size = 1;
    const Vu = RE.replace({});
    class Yu extends vu {
      constructor(EE, mE, XE) {
        super(EE, mE), this.deco = XE, this.spaceAbove = 0
      }
      mainBlock(EE, mE) {
        return new Fu(mE, this.length, EE + this.spaceAbove, this.height - this.spaceAbove, this.deco || 0)
      }
      blockAt(EE, mE, XE, uE) {
        return this.spaceAbove && EE < XE + this.spaceAbove ? new Fu(uE, 0, XE, this.spaceAbove, Vu) : this.mainBlock(XE, uE)
      }
      lineAt(EE, mE, XE, uE, OE) {
        let pE = this.mainBlock(uE, OE);
        return this.spaceAbove ? this.blockAt(0, XE, uE, OE).join(pE) : pE
      }
      forEachLine(EE, mE, XE, uE, OE, pE) {
        EE <= OE + this.length && mE >= OE && pE(this.lineAt(0, wu.ByPos, XE, uE, OE))
      }
      setMeasuredHeight(EE) {
        let mE = EE.heights[EE.index++];
        mE < 0 ? (this.spaceAbove = -mE, mE = EE.heights[EE.index++]) : this.spaceAbove = 0, this.setHeight(mE)
      }
      updateHeight(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          XE = arguments.length > 3 ? arguments[3] : void 0;
        return XE && XE.from <= mE && XE.more && this.setMeasuredHeight(XE), this.outdated = !1, this
      }
      toString() {
        return `block(${this.length})`
      }
    }
    class ku extends Yu {
      constructor(EE, mE, XE) {
        super(EE, mE, null), this.collapsed = 0, this.widgetHeight = 0, this.breaks = 0, this.spaceAbove = XE
      }
      mainBlock(EE, mE) {
        return new Fu(mE, this.length, EE + this.spaceAbove, this.height - this.spaceAbove, this.breaks)
      }
      replace(EE, mE, XE) {
        let uE = XE[0];
        return 1 == XE.length && (uE instanceof ku || uE instanceof ru && 4 & uE.flags) && Math.abs(this.length - uE.length) < 10 ? (uE instanceof ru ? uE = new ku(uE.length, this.height, this.spaceAbove) : uE.height = this.height, this.outdated || (uE.outdated = !1), uE) : vu.of(XE)
      }
      updateHeight(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          uE = arguments.length > 3 ? arguments[3] : void 0;
        return uE && uE.from <= mE && uE.more ? this.setMeasuredHeight(uE) : (XE || this.outdated) && (this.spaceAbove = 0, this.setHeight(Math.max(this.widgetHeight, EE.heightForLine(this.length - this.collapsed)) + this.breaks * EE.lineHeight)), this.outdated = !1, this
      }
      toString() {
        return `line(${this.length}${this.collapsed?-this.collapsed:""}${this.widgetHeight?":"+this.widgetHeight:""})`
      }
    }
    class ru extends vu {
      constructor(EE) {
        super(EE, 0)
      }
      heightMetrics(EE, mE) {
        let XE, uE = EE.doc.lineAt(mE).number,
          OE = EE.doc.lineAt(mE + this.length).number,
          pE = OE - uE + 1,
          lE = 0;
        if (EE.lineWrapping) {
          let mE = Math.min(this.height, EE.lineHeight * pE);
          XE = mE / pE, this.length > pE + 1 && (lE = (this.height - mE) / (this.length - pE - 1))
        } else XE = this.height / pE;
        return {
          firstLine: uE,
          lastLine: OE,
          perLine: XE,
          perChar: lE
        }
      }
      blockAt(EE, mE, XE, uE) {
        let {
          firstLine: OE,
          lastLine: pE,
          perLine: lE,
          perChar: UE
        } = this.heightMetrics(mE, uE);
        if (mE.lineWrapping) {
          let OE = uE + (EE < mE.lineHeight ? 0 : Math.round(Math.max(0, Math.min(1, (EE - XE) / this.height)) * this.length)),
            pE = mE.doc.lineAt(OE),
            DE = lE + pE.length * UE,
            qE = Math.max(XE, EE - DE / 2);
          return new Fu(pE.from, pE.length, qE, DE, 0)
        } {
          let uE = Math.max(0, Math.min(pE - OE, Math.floor((EE - XE) / lE))),
            {
              from: UE,
              length: DE
            } = mE.doc.line(OE + uE);
          return new Fu(UE, DE, XE + lE * uE, lE, 0)
        }
      }
      lineAt(EE, mE, XE, uE, OE) {
        if (mE == wu.ByHeight) return this.blockAt(EE, XE, uE, OE);
        if (mE == wu.ByPosNoHeight) {
          let {
            from: mE,
            to: uE
          } = XE.doc.lineAt(EE);
          return new Fu(mE, uE - mE, 0, 0, 0)
        }
        let {
          firstLine: pE,
          perLine: lE,
          perChar: UE
        } = this.heightMetrics(XE, OE), DE = XE.doc.lineAt(EE), qE = lE + DE.length * UE, CE = DE.number - pE, IE = uE + lE * CE + UE * (DE.from - OE - CE);
        return new Fu(DE.from, DE.length, Math.max(uE, Math.min(IE, uE + this.height - qE)), qE, 0)
      }
      forEachLine(EE, mE, XE, uE, OE, pE) {
        EE = Math.max(EE, OE), mE = Math.min(mE, OE + this.length);
        let {
          firstLine: lE,
          perLine: UE,
          perChar: DE
        } = this.heightMetrics(XE, OE);
        for (let qE = EE, CE = uE; qE <= mE;) {
          let mE = XE.doc.lineAt(qE);
          if (qE == EE) {
            let XE = mE.number - lE;
            CE += UE * XE + DE * (EE - OE - XE)
          }
          let uE = UE + DE * mE.length;
          pE(new Fu(mE.from, mE.length, CE, uE, 0)), CE += uE, qE = mE.to + 1
        }
      }
      replace(EE, mE, XE) {
        let uE = this.length - mE;
        if (uE > 0) {
          let EE = XE[XE.length - 1];
          EE instanceof ru ? XE[XE.length - 1] = new ru(EE.length + uE) : XE.push(null, new ru(uE - 1))
        }
        if (EE > 0) {
          let mE = XE[0];
          mE instanceof ru ? XE[0] = new ru(EE + mE.length) : XE.unshift(new ru(EE - 1), null)
        }
        return vu.of(XE)
      }
      decomposeLeft(EE, mE) {
        mE.push(new ru(EE - 1), null)
      }
      decomposeRight(EE, mE) {
        mE.push(null, new ru(this.length - EE - 1))
      }
      updateHeight(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          uE = arguments.length > 3 ? arguments[3] : void 0,
          OE = mE + this.length;
        if (uE && uE.from <= mE + this.length && uE.more) {
          let XE = [],
            pE = Math.max(mE, uE.from),
            lE = -1;
          for (uE.from > mE && XE.push(new ru(uE.from - mE - 1).updateHeight(EE, mE)); pE <= OE && uE.more;) {
            let mE = EE.doc.lineAt(pE).length;
            XE.length && XE.push(null);
            let OE = uE.heights[uE.index++],
              UE = 0;
            OE < 0 && (UE = -OE, OE = uE.heights[uE.index++]), -1 == lE ? lE = OE : Math.abs(OE - lE) >= Gu && (lE = -2);
            let DE = new ku(mE, OE, UE);
            DE.outdated = !1, XE.push(DE), pE += mE + 1
          }
          pE <= OE && XE.push(null, new ru(OE - pE).updateHeight(EE, pE));
          let UE = vu.of(XE);
          return (lE < 0 || Math.abs(UE.height - this.height) >= Gu || Math.abs(lE - this.heightMetrics(EE, mE).perLine) >= Gu) && (gu = !0), nu(this, UE)
        }
        return (XE || this.outdated) && (this.setHeight(EE.heightForGap(mE, mE + this.length)), this.outdated = !1), this
      }
      toString() {
        return `gap(${this.length})`
      }
    }
    class Zu extends vu {
      constructor(EE, mE, XE) {
        super(EE.length + mE + XE.length, EE.height + XE.height, mE | (EE.outdated || XE.outdated ? 2 : 0)), this.left = EE, this.right = XE, this.size = EE.size + XE.size
      }
      get break() {
        return 1 & this.flags
      }
      blockAt(EE, mE, XE, uE) {
        let OE = XE + this.left.height;
        return EE < OE ? this.left.blockAt(EE, mE, XE, uE) : this.right.blockAt(EE, mE, OE, uE + this.left.length + this.break)
      }
      lineAt(EE, mE, XE, uE, OE) {
        let pE = uE + this.left.height,
          lE = OE + this.left.length + this.break,
          UE = mE == wu.ByHeight ? EE < pE : EE < lE,
          DE = UE ? this.left.lineAt(EE, mE, XE, uE, OE) : this.right.lineAt(EE, mE, XE, pE, lE);
        if (this.break || (UE ? DE.to < lE : DE.from > lE)) return DE;
        let qE = mE == wu.ByPosNoHeight ? wu.ByPosNoHeight : wu.ByPos;
        return UE ? DE.join(this.right.lineAt(lE, qE, XE, pE, lE)) : this.left.lineAt(lE, qE, XE, uE, OE).join(DE)
      }
      forEachLine(EE, mE, XE, uE, OE, pE) {
        let lE = uE + this.left.height,
          UE = OE + this.left.length + this.break;
        if (this.break) EE < UE && this.left.forEachLine(EE, mE, XE, uE, OE, pE), mE >= UE && this.right.forEachLine(EE, mE, XE, lE, UE, pE);
        else {
          let DE = this.lineAt(UE, wu.ByPos, XE, uE, OE);
          EE < DE.from && this.left.forEachLine(EE, DE.from - 1, XE, uE, OE, pE), DE.to >= EE && DE.from <= mE && pE(DE), mE > DE.to && this.right.forEachLine(DE.to + 1, mE, XE, lE, UE, pE)
        }
      }
      replace(EE, mE, XE) {
        let uE = this.left.length + this.break;
        if (mE < uE) return this.balanced(this.left.replace(EE, mE, XE), this.right);
        if (EE > this.left.length) return this.balanced(this.left, this.right.replace(EE - uE, mE - uE, XE));
        let OE = [];
        EE > 0 && this.decomposeLeft(EE, OE);
        let pE = OE.length;
        for (let lE of XE) OE.push(lE);
        if (EE > 0 && du(OE, pE - 1), mE < this.length) {
          let EE = OE.length;
          this.decomposeRight(mE, OE), du(OE, EE)
        }
        return vu.of(OE)
      }
      decomposeLeft(EE, mE) {
        let XE = this.left.length;
        if (EE <= XE) return this.left.decomposeLeft(EE, mE);
        mE.push(this.left), this.break && (XE++, EE >= XE && mE.push(null)), EE > XE && this.right.decomposeLeft(EE - XE, mE)
      }
      decomposeRight(EE, mE) {
        let XE = this.left.length,
          uE = XE + this.break;
        if (EE >= uE) return this.right.decomposeRight(EE - uE, mE);
        EE < XE && this.left.decomposeRight(EE, mE), this.break && EE < uE && mE.push(null), mE.push(this.right)
      }
      balanced(EE, mE) {
        return EE.size > 2 * mE.size || mE.size > 2 * EE.size ? vu.of(this.break ? [EE, null, mE] : [EE, mE]) : (this.left = nu(this.left, EE), this.right = nu(this.right, mE), this.setHeight(EE.height + mE.height), this.outdated = EE.outdated || mE.outdated, this.size = EE.size + mE.size, this.length = EE.length + this.break+mE.length, this)
      }
      updateHeight(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          uE = arguments.length > 3 ? arguments[3] : void 0,
          {
            left: OE,
            right: pE
          } = this,
          lE = mE + OE.length + this.break,
          UE = null;
        return uE && uE.from <= mE + OE.length && uE.more ? UE = OE = OE.updateHeight(EE, mE, XE, uE) : OE.updateHeight(EE, mE, XE), uE && uE.from <= lE + pE.length && uE.more ? UE = pE = pE.updateHeight(EE, lE, XE, uE) : pE.updateHeight(EE, lE, XE), UE ? this.balanced(OE, pE) : (this.height = this.left.height + this.right.height, this.outdated = !1, this)
      }
      toString() {
        return this.left + (this.break ? " " : "-") + this.right
      }
    }

    function du(EE, mE) {
      let XE, uE;
      null == EE[mE] && (XE = EE[mE - 1]) instanceof ru && (uE = EE[mE + 1]) instanceof ru && EE.splice(mE - 1, 3, new ru(XE.length + 1 + uE.length))
    }
    class au {
      constructor(EE, mE) {
        this.pos = EE, this.oracle = mE, this.nodes = [], this.lineStart = -1, this.lineEnd = -1, this.covering = null, this.writtenTo = EE
      }
      get isCovered() {
        return this.covering && this.nodes[this.nodes.length - 1] == this.covering
      }
      span(EE, mE) {
        if (this.lineStart > -1) {
          let EE = Math.min(mE, this.lineEnd),
            XE = this.nodes[this.nodes.length - 1];
          XE instanceof ku ? XE.length += EE - this.pos : (EE > this.pos || !this.isCovered) && this.nodes.push(new ku(EE - this.pos, -1, 0)), this.writtenTo = EE, mE > EE && (this.nodes.push(null), this.writtenTo++, this.lineStart = -1)
        }
        this.pos = mE
      }
      point(EE, mE, XE) {
        if (EE < mE || XE.heightRelevant) {
          let uE = XE.widget ? XE.widget.estimatedHeight : 0,
            OE = XE.widget ? XE.widget.lineBreaks : 0;
          uE < 0 && (uE = this.oracle.lineHeight);
          let pE = mE - EE;
          XE.block ? this.RuE(new Yu(pE, uE, XE)) : (pE || OE || uE >= 5) && this.addLineDeco(uE, OE, pE)
        } else mE > EE && this.span(EE, mE);
        this.lineEnd > -1 && this.lineEnd < this.pos && (this.lineEnd = this.oracle.doc.lineAt(this.pos).to)
      }
      enterLine() {
        if (this.lineStart > -1) return;
        let {
          from: EE,
          to: mE
        } = this.oracle.doc.lineAt(this.pos);
        this.lineStart = EE, this.lineEnd = mE, this.writtenTo < EE && ((this.writtenTo < EE - 1 || null == this.nodes[this.nodes.length - 1]) && this.nodes.push(this.blankContent(this.writtenTo, EE - 1)), this.nodes.push(null)), this.pos > EE && this.nodes.push(new ku(this.pos - EE, -1, 0)), this.writtenTo = this.pos
      }
      blankContent(EE, mE) {
        let XE = new ru(mE - EE);
        return this.oracle.doc.lineAt(EE).to == mE && (XE.flags |= 4), XE
      }
      ensureLine() {
        this.enterLine();
        let EE = this.nodes.length ? this.nodes[this.nodes.length - 1] : null;
        if (EE instanceof ku) return EE;
        let mE = new ku(0, -1, 0);
        return this.nodes.push(mE), mE
      }
      RuE(EE) {
        this.enterLine();
        let mE = EE.deco;
        mE && mE.startSide > 0 && !this.isCovered && this.ensureLine(), this.nodes.push(EE), this.writtenTo = this.pos = this.pos + EE.length, mE && mE.endSide > 0 && (this.covering = EE)
      }
      addLineDeco(EE, mE, XE) {
        let uE = this.ensureLine();
        uE.length += XE, uE.collapsed += XE, uE.widgetHeight = Math.max(uE.widgetHeight, EE), uE.breaks += mE, this.writtenTo = this.pos = this.pos + XE
      }
      finish(EE) {
        let mE = 0 == this.nodes.length ? null : this.nodes[this.nodes.length - 1];
        !(this.lineStart > -1) || mE instanceof ku || this.isCovered ? (this.writtenTo < this.pos || null == mE) && this.nodes.push(this.blankContent(this.writtenTo, this.pos)) : this.nodes.push(new ku(0, -1, 0));
        let XE = EE;
        for (let uE of this.nodes) uE instanceof ku && uE.updateHeight(this.oracle, XE), XE += uE ? uE.length : 1;
        return this.nodes
      }
      static build(EE, mE, XE, OE) {
        let pE = new au(XE, EE);
        return uE.E.spans(mE, XE, OE, pE, 0), pE.finish(XE)
      }
    }
    class tu {
      constructor() {
        this.changes = []
      }
      compareRange() {}
      comparePoint(EE, mE, XE, uE) {
        (EE < mE || XE && XE.heightRelevant || uE && uE.heightRelevant) && WE(EE, mE, this.changes, 5)
      }
    }

    function EO(EE, mE) {
      let XE = EE.getBoundingClientRect(),
        uE = EE.ownerDocument,
        OE = uE.defaultView || window,
        pE = Math.max(0, XE.left),
        lE = Math.min(OE.innerWidth, XE.right),
        UE = Math.max(0, XE.top),
        DE = Math.min(OE.innerHeight, XE.bottom);
      for (let qE = EE.parentNode; qE && qE != uE.body;)
        if (1 == qE.nodeType) {
          let mE = qE,
            XE = window.getComputedStyle(mE);
          if ((mE.scrollHeight > mE.clientHeight || mE.scrollWidth > mE.clientWidth) && "visible" != XE.overflow) {
            let XE = mE.getBoundingClientRect();
            pE = Math.max(pE, XE.left), lE = Math.min(lE, XE.right), UE = Math.max(UE, XE.top), DE = Math.min(qE == EE.parentNode ? OE.innerHeight : DE, XE.bottom)
          }
          qE = "absolute" == XE.position || "fixed" == XE.position ? mE.offsetParent : mE.parentNode
        } else {
          if (11 != qE.nodeType) break;
          qE = qE.host
        } return {
        left: pE - XE.left,
        right: Math.max(pE, lE) - XE.left,
        top: UE - (XE.top + mE),
        bottom: Math.max(UE, DE) - (XE.top + mE)
      }
    }

    function mO(EE, mE) {
      let XE = EE.getBoundingClientRect();
      return {
        left: 0,
        right: XE.right - XE.left,
        top: mE,
        bottom: XE.bottom - (XE.top + mE)
      }
    }
    class XO {
      constructor(EE, mE, XE, uE) {
        this.from = EE, this.to = mE, this.size = XE, this.displaySize = uE
      }
      static same(EE, mE) {
        if (EE.length != mE.length) return !1;
        for (let XE = 0; XE < EE.length; XE++) {
          let uE = EE[XE],
            OE = mE[XE];
          if (uE.from != OE.from || uE.to != OE.to || uE.size != OE.size) return !1
        }
        return !0
      }
      draw(EE, mE) {
        return RE.replace({
          widget: new uO(this.displaySize * (mE ? EE.scaleY : EE.scaleX), mE)
        }).range(this.from, this.to)
      }
    }
    class uO extends iE {
      constructor(EE, mE) {
        super(), this.size = EE, this.vertical = mE
      }
      eq(EE) {
        return EE.size == this.size && EE.vertical == this.vertical
      }
      toDOM() {
        let EE = document.createElement("div");
        return this.vertical ? EE.style.height = this.size + "px" : (EE.style.width = this.size + "px", EE.style.height = "2px", EE.style.display = "inline-block"), EE
      }
      get estimatedHeight() {
        return this.vertical ? this.size : -1
      }
    }
    class OO {
      constructor(EE, mE) {
        this.view = EE, this.state = mE, this.pixelViewport = {
          left: 0,
          right: window.innerWidth,
          top: 0,
          bottom: 0
        }, this.inView = !0, this.paddingTop = 0, this.paddingBottom = 0, this.contentDOMWidth = 0, this.contentDOMHeight = 0, this.editorHeight = 0, this.editorWidth = 0, this.scaleX = 1, this.scaleY = 1, this.scrollOffset = 0, this.scrolledToBottom = !1, this.scrollAnchorPos = 0, this.scrollAnchorHeight = -1, this.scaler = DO, this.scrollTarget = null, this.printing = !1, this.mustMeasureContent = !0, this.defaultTextDirection = qm.LTR, this.PXE = [], this.mustEnforceCursorAssoc = !1;
        let XE = mE.facet(EX).some((EE => "function" != typeof EE && "cm-lineWrapping" == EE.class));
        this.heightOracle = new xu(XE), this.stateDeco = qO(mE), this.heightMap = vu.empty().applyChanges(this.stateDeco, uE.L.empty, this.heightOracle.setDoc(mE.doc), [new CX(0, 0, 0, mE.doc.length)]);
        for (let uE = 0; uE < 2 && (this.viewport = this.getViewport(0, null), this.updateForViewport()); uE++);
        this.updateViewportLines(), this.lineGaps = this.ensureLineGaps([]), this.lineGapDeco = RE.set(this.lineGaps.map((EE => EE.draw(this, !1)))), this.scrollParent = EE.scrollDOM, this.computeVisibleRanges()
      }
      updateForViewport() {
        let EE = [this.viewport],
          {
            main: mE
          } = this.state.selection;
        for (let XE = 0; XE <= 1; XE++) {
          let uE = XE ? mE.head : mE.anchor;
          if (!EE.some((EE => {
              let {
                from: mE,
                to: XE
              } = EE;
              return uE >= mE && uE <= XE
            }))) {
            let {
              from: mE,
              to: XE
            } = this.lineBlockAt(uE);
            EE.push(new pO(mE, XE))
          }
        }
        return this.viewports = EE.sort(((EE, mE) => EE.from - mE.from)), this.updateScaler()
      }
      updateScaler() {
        let EE = this.scaler;
        return this.scaler = this.heightMap.height <= 7e6 ? DO : new CO(this.heightOracle, this.heightMap, this.viewports), EE.eq(this.scaler) ? 0 : 2
      }
      updateViewportLines() {
        this.viewportLines = [], this.heightMap.forEachLine(this.viewport.from, this.viewport.to, this.heightOracle.setDoc(this.state.doc), 0, 0, (EE => {
          this.viewportLines.push(IO(EE, this.scaler))
        }))
      }
      update(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null;
        this.state = EE.state;
        let XE = this.stateDeco;
        this.stateDeco = qO(this.state);
        let OE = EE.changedRanges,
          pE = CX.extendWithRanges(OE, function(EE, mE, XE) {
            let OE = new tu;
            return uE.E.compare(EE, mE, XE, OE, 0), OE.changes
          }(XE, this.stateDeco, EE ? EE.changes : uE.ChangeSet.empty(this.state.doc.length))),
          lE = this.heightMap.height,
          UE = this.scrolledToBottom ? null : this.scrollAnchorAt(this.scrollOffset);
        Wu(), this.heightMap = this.heightMap.applyChanges(this.stateDeco, EE.startState.doc, this.heightOracle.setDoc(this.state.doc), pE), (this.heightMap.height != lE || gu) && (EE.flags |= 2), UE ? (this.scrollAnchorPos = EE.changes.mapPos(UE.from, -1), this.scrollAnchorHeight = UE.top) : (this.scrollAnchorPos = -1, this.scrollAnchorHeight = lE);
        let DE = pE.length ? this.mapViewport(this.viewport, EE.changes) : this.viewport;
        (mE && (mE.range.head < DE.from || mE.range.head > DE.to) || !this.viewportIsAppropriate(DE)) && (DE = this.getViewport(0, mE));
        let qE = DE.from != this.viewport.from || DE.to != this.viewport.to;
        this.viewport = DE, EE.flags |= this.updateForViewport(), (qE || !EE.changes.empty || 2 & EE.flags) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(this.mapLineGaps(this.lineGaps, EE.changes))), EE.flags |= this.computeVisibleRanges(EE.changes), mE && (this.scrollTarget = mE), !this.mustEnforceCursorAssoc && (EE.selectionSet || EE.focusChanged) && EE.view.lineWrapping && EE.state.selection.main.empty && EE.state.selection.main.assoc && !EE.state.facet(Fm) && (this.mustEnforceCursorAssoc = !0)
      }
      measure() {
        let {
          view: EE
        } = this, mE = EE.contentDOM, XE = window.getComputedStyle(mE), OE = this.heightOracle, pE = XE.whiteSpace;
        this.defaultTextDirection = "rtl" == XE.direction ? qm.RTL : qm.LTR;
        let lE = this.heightOracle.mustRefreshForWrapping(pE) || "refresh" === this.mustMeasureContent,
          UE = mE.getBoundingClientRect(),
          DE = lE || this.mustMeasureContent || this.contentDOMHeight != UE.height;
        this.contentDOMHeight = UE.height, this.mustMeasureContent = !1;
        let qE = 0,
          CE = 0;
        if (UE.width && UE.height) {
          let {
            scaleX: EE,
            scaleY: XE
          } = dE(mE, UE);
          (EE > .005 && Math.abs(this.scaleX - EE) > .005 || XE > .005 && Math.abs(this.scaleY - XE) > .005) && (this.scaleX = EE, this.scaleY = XE, qE |= 16, lE = DE = !0)
        }
        let IE = (parseInt(XE.paddingTop) || 0) * this.scaleY,
          cE = (parseInt(XE.paddingBottom) || 0) * this.scaleY;
        this.paddingTop == IE && this.paddingBottom == cE || (this.paddingTop = IE, this.paddingBottom = cE, qE |= 18), this.editorWidth != EE.scrollDOM.clientWidth && (OE.lineWrapping && (DE = !0), this.editorWidth = EE.scrollDOM.clientWidth, qE |= 16);
        let LE = aE(this.view.contentDOM, !1).y;
        LE != this.scrollParent && (this.scrollParent = LE, this.scrollAnchorHeight = -1, this.scrollOffset = 0);
        let ME = this.getScrollOffset();
        this.scrollOffset != ME && (this.scrollAnchorHeight = -1, this.scrollOffset = ME), this.scrolledToBottom = pm(this.scrollParent || EE.win);
        let eE = (this.printing ? mO : EO)(mE, this.paddingTop),
          AE = eE.top - this.pixelViewport.top,
          PE = eE.bottom - this.pixelViewport.bottom;
        this.pixelViewport = eE;
        let oE = this.pixelViewport.bottom > this.pixelViewport.top && this.pixelViewport.right > this.pixelViewport.left;
        if (oE != this.inView && (this.inView = oE, oE && (DE = !0)), !this.inView && !this.scrollTarget && ! function(EE) {
            let mE = EE.getBoundingClientRect(),
              XE = EE.ownerDocument.defaultView || window;
            return mE.left < XE.innerWidth && mE.right > 0 && mE.top < XE.innerHeight && mE.bottom > 0
          }(EE.dom)) return 0;
        let JE = UE.width;
        if (this.contentDOMWidth == JE && this.editorHeight == EE.scrollDOM.clientHeight || (this.contentDOMWidth = UE.width, this.editorHeight = EE.scrollDOM.clientHeight, qE |= 16), DE) {
          let mE = EE.docView.measureVisibleLineHeights(this.viewport);
          if (OE.mustRefreshForHeights(mE) && (lE = !0), lE || OE.lineWrapping && Math.abs(JE - this.contentDOMWidth) > OE.charWidth) {
            let {
              lineHeight: XE,
              charWidth: uE,
              textHeight: UE
            } = EE.docView.measureTextSize();
            lE = XE > 0 && OE.refresh(pE, XE, uE, UE, Math.max(5, JE / uE), mE), lE && (EE.docView.minWidth = 0, qE |= 16)
          }
          AE > 0 && PE > 0 ? CE = Math.max(AE, PE) : AE < 0 && PE < 0 && (CE = Math.min(AE, PE)), Wu();
          for (let XE of this.viewports) {
            let pE = XE.from == this.viewport.from ? mE : EE.docView.measureVisibleLineHeights(XE);
            this.heightMap = (lE ? vu.empty().applyChanges(this.stateDeco, uE.L.empty, this.heightOracle, [new CX(0, 0, 0, EE.state.doc.length)]) : this.heightMap).updateHeight(OE, 0, lE, new Nu(XE.from, pE))
          }
          gu && (qE |= 2)
        }
        let TE = !this.viewportIsAppropriate(this.viewport, CE) || this.scrollTarget && (this.scrollTarget.range.head < this.viewport.from || this.scrollTarget.range.head > this.viewport.to);
        return TE && (2 & qE && (qE |= this.updateScaler()), this.viewport = this.getViewport(CE, this.scrollTarget), qE |= this.updateForViewport()), (2 & qE || TE) && this.updateViewportLines(), (this.lineGaps.length || this.viewport.to - this.viewport.from > 4e3) && this.updateLineGaps(this.ensureLineGaps(lE ? [] : this.lineGaps, EE)), qE |= this.computeVisibleRanges(), this.mustEnforceCursorAssoc && (this.mustEnforceCursorAssoc = !1, EE.docView.enforceCursorAssoc()), qE
      }
      get visibleTop() {
        return this.scaler.fromDOM(this.pixelViewport.top)
      }
      get visibleBottom() {
        return this.scaler.fromDOM(this.pixelViewport.bottom)
      }
      getViewport(EE, mE) {
        let XE = .5 - Math.max(-.5, Math.min(.5, EE / 1e3 / 2)),
          uE = this.heightMap,
          OE = this.heightOracle,
          {
            visibleTop: pE,
            visibleBottom: lE
          } = this,
          UE = new pO(uE.lineAt(pE - 1e3 * XE, wu.ByHeight, OE, 0, 0).from, uE.lineAt(lE + 1e3 * (1 - XE), wu.ByHeight, OE, 0, 0).to);
        if (mE) {
          let {
            head: EE
          } = mE.range;
          if (EE < UE.from || EE > UE.to) {
            let XE, pE = Math.min(this.editorHeight, this.pixelViewport.bottom - this.pixelViewport.top),
              lE = uE.lineAt(EE, wu.ByPos, OE, 0, 0);
            XE = "center" == mE.y ? (lE.top + lE.bottom) / 2 - pE / 2 : "start" == mE.y || "nearest" == mE.y && EE < UE.from ? lE.top : lE.bottom - pE, UE = new pO(uE.lineAt(XE - 500, wu.ByHeight, OE, 0, 0).from, uE.lineAt(XE + pE + 500, wu.ByHeight, OE, 0, 0).to)
          }
        }
        return UE
      }
      mapViewport(EE, mE) {
        let XE = mE.mapPos(EE.from, -1),
          uE = mE.mapPos(EE.to, 1);
        return new pO(this.heightMap.lineAt(XE, wu.ByPos, this.heightOracle, 0, 0).from, this.heightMap.lineAt(uE, wu.ByPos, this.heightOracle, 0, 0).to)
      }
      viewportIsAppropriate(EE) {
        let {
          from: mE,
          to: XE
        } = EE, uE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (!this.inView) return !0;
        let {
          top: OE
        } = this.heightMap.lineAt(mE, wu.ByPos, this.heightOracle, 0, 0), {
          bottom: pE
        } = this.heightMap.lineAt(XE, wu.ByPos, this.heightOracle, 0, 0), {
          visibleTop: lE,
          visibleBottom: UE
        } = this;
        return (0 == mE || OE <= lE - Math.max(10, Math.min(-uE, 250))) && (XE == this.state.doc.length || pE >= UE + Math.max(10, Math.min(uE, 250))) && OE > lE - 2e3 && pE < UE + 2e3
      }
      mapLineGaps(EE, mE) {
        if (!EE.length || mE.empty) return EE;
        let XE = [];
        for (let uE of EE) mE.touchesRange(uE.from, uE.to) || XE.push(new XO(mE.mapPos(uE.from), mE.mapPos(uE.to), uE.size, uE.displaySize));
        return XE
      }
      ensureLineGaps(EE, mE) {
        let XE = this.heightOracle.lineWrapping,
          OE = XE ? 1e4 : 2e3,
          pE = OE >> 1,
          lE = OE << 1;
        if (this.defaultTextDirection != qm.LTR && !XE) return [];
        let UE = [],
          DE = (OE, lE, qE, CE) => {
            if (lE - OE < pE) return;
            let IE = this.state.selection.main,
              cE = [IE.from];
            IE.empty || cE.push(IE.to);
            for (let EE of cE)
              if (EE > OE && EE < lE) return DE(OE, EE - 10, qE, CE), void DE(EE + 10, lE, qE, CE);
            let LE = function(EE, mE) {
              for (let XE of EE)
                if (mE(XE)) return XE;
              return
            }(EE, (EE => EE.from >= qE.from && EE.to <= qE.to && Math.abs(EE.from - OE) < pE && Math.abs(EE.to - lE) < pE && !cE.some((mE => EE.from < mE && EE.to > mE))));
            if (!LE) {
              if (lE < qE.to && mE && XE && mE.PXE.some((EE => EE.from <= lE && EE.to >= lE))) {
                let EE = mE.moveToLineBoundary(uE.m.cursor(lE), !1, !0).head;
                EE > OE && (lE = EE)
              }
              let EE = this.gapSize(qE, OE, lE, CE);
              LE = new XO(OE, lE, EE, XE || EE < 2e6 ? EE : 2e6)
            }
            UE.push(LE)
          },
          qE = mE => {
            if (mE.length < lE || mE.type != sE.Text) return;
            let pE = function(EE, mE, XE) {
              let OE = [],
                pE = EE,
                lE = 0;
              uE.E.spans(XE, EE, mE, {
                span() {},
                point(EE, mE) {
                  EE > pE && (OE.push({
                    from: pE,
                    to: EE
                  }), lE += EE - pE), pE = mE
                }
              }, 20), pE < mE && (OE.push({
                from: pE,
                to: mE
              }), lE += mE - pE);
              return {
                total: lE,
                Dc: OE
              }
            }(mE.from, mE.to, this.stateDeco);
            if (pE.total < lE) return;
            let UE, qE, CE = this.scrollTarget ? this.scrollTarget.range.head : null;
            if (XE) {
              let EE, XE, uE = OE / this.heightOracle.lineLength * this.heightOracle.lineHeight;
              if (null != CE) {
                let OE = UO(pE, CE),
                  lE = ((this.visibleBottom - this.visibleTop) / 2 + uE) / mE.height;
                EE = OE - lE, XE = OE + lE
              } else EE = (this.visibleTop - mE.top - uE) / mE.height, XE = (this.visibleBottom - mE.top + uE) / mE.height;
              UE = lO(pE, EE), qE = lO(pE, XE)
            } else {
              let XE = pE.total * this.heightOracle.charWidth,
                uE = OE * this.heightOracle.charWidth,
                lE = 0;
              if (XE > 2e6)
                for (let OE of EE) OE.from >= mE.from && OE.from < mE.to && OE.size != OE.displaySize && OE.from * this.heightOracle.charWidth + lE < this.pixelViewport.left && (lE = OE.size - OE.displaySize);
              let DE, IE, cE = this.pixelViewport.left + lE,
                LE = this.pixelViewport.right + lE;
              if (null != CE) {
                let EE = UO(pE, CE),
                  mE = ((LE - cE) / 2 + uE) / XE;
                DE = EE - mE, IE = EE + mE
              } else DE = (cE - uE) / XE, IE = (LE + uE) / XE;
              UE = lO(pE, DE), qE = lO(pE, IE)
            }
            UE > mE.from && DE(mE.from, UE, mE, pE), qE < mE.to && DE(qE, mE.to, mE, pE)
          };
        for (let uE of this.viewportLines) Array.isArray(uE.type) ? uE.type.forEach(qE) : qE(uE);
        return UE
      }
      gapSize(EE, mE, XE, uE) {
        let OE = UO(uE, XE) - UO(uE, mE);
        return this.heightOracle.lineWrapping ? EE.height * OE : uE.total * this.heightOracle.charWidth * OE
      }
      updateLineGaps(EE) {
        XO.same(EE, this.lineGaps) || (this.lineGaps = EE, this.lineGapDeco = RE.set(EE.map((EE => EE.draw(this, this.heightOracle.lineWrapping)))))
      }
      computeVisibleRanges(EE) {
        let mE = this.stateDeco;
        this.lineGaps.length && (mE = mE.concat(this.lineGapDeco));
        let XE = [];
        uE.E.spans(mE, this.viewport.from, this.viewport.to, {
          span(EE, mE) {
            XE.push({
              from: EE,
              to: mE
            })
          },
          point() {}
        }, 20);
        let OE = 0;
        if (XE.length != this.PXE.length) OE = 12;
        else
          for (let uE = 0; uE < XE.length && !(8 & OE); uE++) {
            let mE = this.PXE[uE],
              pE = XE[uE];
            mE.from == pE.from && mE.to == pE.to || (OE |= 4, EE && EE.mapPos(mE.from, -1) == pE.from && EE.mapPos(mE.to, 1) == pE.to || (OE |= 8))
          }
        return this.PXE = XE, OE
      }
      lineBlockAt(EE) {
        return EE >= this.viewport.from && EE <= this.viewport.to && this.viewportLines.find((mE => mE.from <= EE && mE.to >= EE)) || IO(this.heightMap.lineAt(EE, wu.ByPos, this.heightOracle, 0, 0), this.scaler)
      }
      lineBlockAtHeight(EE) {
        return EE >= this.viewportLines[0].top && EE <= this.viewportLines[this.viewportLines.length - 1].bottom && this.viewportLines.find((mE => mE.top <= EE && mE.bottom >= EE)) || IO(this.heightMap.lineAt(this.scaler.fromDOM(EE), wu.ByHeight, this.heightOracle, 0, 0), this.scaler)
      }
      getScrollOffset() {
        return (this.scrollParent == this.view.scrollDOM ? this.scrollParent.scrollTop : (this.scrollParent ? this.scrollParent.getBoundingClientRect().top : 0) - this.view.contentDOM.getBoundingClientRect().top) * this.scaleY
      }
      scrollAnchorAt(EE) {
        let mE = this.lineBlockAtHeight(EE + 8);
        return mE.from >= this.viewport.from || this.viewportLines[0].top - EE > 200 ? mE : this.viewportLines[0]
      }
      elementAtHeight(EE) {
        return IO(this.heightMap.blockAt(this.scaler.fromDOM(EE), this.heightOracle, 0, 0), this.scaler)
      }
      get docHeight() {
        return this.scaler.toDOM(this.heightMap.height)
      }
      get contentHeight() {
        return this.docHeight + this.paddingTop + this.paddingBottom
      }
    }
    class pO {
      constructor(EE, mE) {
        this.from = EE, this.to = mE
      }
    }

    function lO(EE, mE) {
      let {
        total: XE,
        Dc: uE
      } = EE;
      if (mE <= 0) return uE[0].from;
      if (mE >= 1) return uE[uE.length - 1].to;
      let OE = Math.floor(XE * mE);
      for (let pE = 0;; pE++) {
        let {
          from: EE,
          to: mE
        } = uE[pE], XE = mE - EE;
        if (OE <= XE) return EE + OE;
        OE -= XE
      }
    }

    function UO(EE, mE) {
      let XE = 0;
      for (let {
          from: uE,
          to: OE
        }
        of EE.Dc) {
        if (mE <= OE) {
          XE += mE - uE;
          break
        }
        XE += OE - uE
      }
      return XE / EE.total
    }
    const DO = {
      toDOM: EE => EE,
      fromDOM: EE => EE,
      scale: 1,
      eq(EE) {
        return EE == this
      }
    };

    function qO(EE) {
      let mE = EE.facet(mX).filter((EE => "function" != typeof EE)),
        XE = EE.facet(uX).filter((EE => "function" != typeof EE));
      return XE.length && mE.push(uE.E.join(XE)), mE
    }
    class CO {
      constructor(EE, mE, XE) {
        let uE = 0,
          OE = 0,
          pE = 0;
        this.viewports = XE.map((XE => {
          let {
            from: OE,
            to: pE
          } = XE, lE = mE.lineAt(OE, wu.ByPos, EE, 0, 0).top, UE = mE.lineAt(pE, wu.ByPos, EE, 0, 0).bottom;
          return uE += UE - lE, {
            from: OE,
            to: pE,
            top: lE,
            bottom: UE,
            domTop: 0,
            domBottom: 0
          }
        })), this.scale = (7e6 - uE) / (mE.height - uE);
        for (let lE of this.viewports) lE.domTop = pE + (lE.top - OE) * this.scale, pE = lE.domBottom = lE.domTop + (lE.bottom - lE.top), OE = lE.bottom
      }
      toDOM(EE) {
        for (let mE = 0, XE = 0, uE = 0;; mE++) {
          let OE = mE < this.viewports.length ? this.viewports[mE] : null;
          if (!OE || EE < OE.top) return uE + (EE - XE) * this.scale;
          if (EE <= OE.bottom) return OE.domTop + (EE - OE.top);
          XE = OE.bottom, uE = OE.domBottom
        }
      }
      fromDOM(EE) {
        for (let mE = 0, XE = 0, uE = 0;; mE++) {
          let OE = mE < this.viewports.length ? this.viewports[mE] : null;
          if (!OE || EE < OE.domTop) return XE + (EE - uE) / this.scale;
          if (EE <= OE.domBottom) return OE.top + (EE - OE.domTop);
          XE = OE.bottom, uE = OE.domBottom
        }
      }
      eq(EE) {
        return EE instanceof CO && (this.scale == EE.scale && this.viewports.length == EE.viewports.length && this.viewports.every(((mE, XE) => mE.from == EE.viewports[XE].from && mE.to == EE.viewports[XE].to)))
      }
    }

    function IO(EE, mE) {
      if (1 == mE.scale) return EE;
      let XE = mE.toDOM(EE.top),
        uE = mE.toDOM(EE.bottom);
      return new Fu(EE.from, EE.length, XE, uE - XE, Array.isArray(EE._content) ? EE._content.map((EE => IO(EE, mE))) : EE._content)
    }
    const cO = uE.s.define({
        combine: EE => EE.join(" ")
      }),
      LO = uE.s.define({
        combine: EE => EE.indexOf(!0) > -1
      }),
      MO = OE.e.newName(),
      eO = OE.e.newName(),
      AO = OE.e.newName(),
      PO = {
        "&light": "." + eO,
        "&dark": "." + AO
      };

    function oO(EE, mE, XE) {
      return new OE.e(mE, {
        finish: mE => /&/.test(mE) ? mE.replace(/&\w*/, (mE => {
          if ("&" == mE) return EE;
          if (!XE || !XE[mE]) throw new RangeError(`Unsupported selector: ${mE}`);
          return XE[mE]
        })) : EE + " " + mE
      })
    }
    const JO = oO("." + MO, {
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
      }, PO),
      TO = {
        childList: !0,
        characterData: !0,
        subtree: !0,
        attributes: !0,
        characterDataOldValue: !0
      },
      yO = HE.ie && HE.ie_version <= 11;
    class bO {
      constructor(EE) {
        this.view = EE, this.active = !1, this.editContext = null, this.selectionRange = new tE, this.selectionChanged = !1, this.delayedFlush = -1, this.resizeTimeout = -1, this.queue = [], this.delayedAndroidKey = null, this.flushingAndroidKey = -1, this.lastChange = 0, this.scrollTargets = [], this.intersection = null, this.resizeScroll = null, this.intersecting = !1, this.gapIntersection = null, this.gaps = [], this.printQuery = null, this.parentCheck = -1, this.dom = EE.contentDOM, this.observer = new MutationObserver((mE => {
          for (let EE of mE) this.queue.push(EE);
          (HE.ie && HE.ie_version <= 11 || HE.ios && EE.composing) && mE.some((EE => "childList" == EE.type && EE.removedNodes.length || "characterData" == EE.type && EE.oldValue.length > EE.target.nodeValue.length)) ? this.flushSoon() : this.flush()
        })), !window.EditContext || !HE.android || !1 === EE.constructor.EDIT_CONTEXT || HE.chrome && HE.chrome_version < 126 || (this.editContext = new jO(EE), EE.state.facet(km) && (EE.contentDOM.editContext = this.editContext.editContext)), yO && (this.onCharData = EE => {
          this.queue.push({
            target: EE.target,
            type: "characterData",
            oldValue: EE.prevValue
          }), this.flushSoon()
        }), this.onSelectionChange = this.onSelectionChange.bind(this), this.aT = this.aT.bind(this), this.onPrint = this.onPrint.bind(this), this.onScroll = this.onScroll.bind(this), window.matchMedia && (this.printQuery = window.matchMedia("print")), "function" == typeof ResizeObserver && (this.resizeScroll = new ResizeObserver((() => {
          var EE;
          (null === (EE = this.view.docView) || void 0 === EE ? void 0 : EE.lastUpdate) < Date.now() - 75 && this.aT()
        })), this.resizeScroll.observe(EE.scrollDOM)), this.addWindowListeners(this.win = EE.win), this.start(), "function" == typeof IntersectionObserver && (this.intersection = new IntersectionObserver((EE => {
          this.parentCheck < 0 && (this.parentCheck = setTimeout(this.listenForScroll.bind(this), 1e3)), EE.length > 0 && EE[EE.length - 1].intersectionRatio > 0 != this.intersecting && (this.intersecting = !this.intersecting, this.intersecting != this.view.inView && this.onScrollChanged(document.createEvent("Event")))
        }), {
          threshold: [0, .001]
        }), this.intersection.observe(this.dom), this.gapIntersection = new IntersectionObserver((EE => {
          EE.length > 0 && EE[EE.length - 1].intersectionRatio > 0 && this.onScrollChanged(document.createEvent("Event"))
        }), {})), this.listenForScroll(), this.readSelectionRange()
      }
      onScrollChanged(EE) {
        this.view.inputState.runHandlers("scroll", EE), this.intersecting && this.view.measure()
      }
      onScroll(EE) {
        this.intersecting && this.flush(!1), this.editContext && this.view.requestMeasure(this.editContext.measureReq), this.onScrollChanged(EE)
      }
      aT() {
        this.resizeTimeout < 0 && (this.resizeTimeout = setTimeout((() => {
          this.resizeTimeout = -1, this.view.requestMeasure()
        }), 50))
      }
      onPrint(EE) {
        ("change" != EE.type && EE.type || EE.matches) && (this.view.viewState.printing = !0, this.view.measure(), setTimeout((() => {
          this.view.viewState.printing = !1, this.view.requestMeasure()
        }), 500))
      }
      updateGaps(EE) {
        if (this.gapIntersection && (EE.length != this.gaps.length || this.gaps.some(((mE, XE) => mE != EE[XE])))) {
          this.gapIntersection.disconnect();
          for (let mE of EE) this.gapIntersection.observe(mE);
          this.gaps = EE
        }
      }
      onSelectionChange(EE) {
        let mE = this.selectionChanged;
        if (!this.readSelectionRange() || this.delayedAndroidKey) return;
        let {
          view: XE
        } = this, uE = this.selectionRange;
        if (XE.state.facet(km) ? XE.root.activeElement != this.dom : !wE(this.dom, uE)) return;
        let OE = uE.anchorNode && XE.docView.tile.nearest(uE.anchorNode);
        OE && OE.isWidget() && OE.widget.ignoreEvent(EE) ? mE || (this.selectionChanged = !1) : (HE.ie && HE.ie_version <= 11 || HE.android && HE.chrome) && !XE.state.selection.main.empty && uE.focusNode && vE(uE.focusNode, uE.focusOffset, uE.anchorNode, uE.anchorOffset) ? this.flushSoon() : this.flush(!1)
      }
      readSelectionRange() {
        let {
          view: EE
        } = this, mE = NE(EE.root);
        if (!mE) return !1;
        let XE = HE.safari && 11 == EE.root.nodeType && EE.root.activeElement == this.dom && function(EE, mE) {
          if (mE.getComposedRanges) {
            let XE = mE.getComposedRanges(EE.root)[0];
            if (XE) return hO(EE, XE)
          }
          let XE = null;

          function uE(EE) {
            EE.preventDefault(), EE.stopImmediatePropagation(), XE = EE.getTargetRanges()[0]
          }
          return EE.contentDOM.addEventListener("beforeinput", uE, !0), EE.dom.ownerDocument.execCommand("indent"), EE.contentDOM.removeEventListener("beforeinput", uE, !0), XE ? hO(EE, XE) : null
        }(this.view, mE) || mE;
        if (!XE || this.selectionRange.eq(XE)) return !1;
        let uE = wE(this.dom, XE);
        return uE && !this.selectionChanged && EE.inputState.lastFocusTime > Date.now() - 200 && EE.inputState.lastTouchTime < Date.now() - 300 && function(EE, mE) {
          let XE = mE.focusNode,
            uE = mE.focusOffset;
          if (!XE || mE.anchorNode != XE || mE.anchorOffset != uE) return !1;
          for (uE = Math.min(uE, kE(XE));;)
            if (uE) {
              if (1 != XE.nodeType) return !1;
              let EE = XE.childNodes[uE - 1];
              "false" == EE.contentEditable ? uE-- : (XE = EE, uE = kE(XE))
            } else {
              if (XE == EE) return !0;
              uE = nE(XE), XE = XE.parentNode
            }
        }(this.dom, XE) ? (this.view.inputState.lastFocusTime = 0, EE.docView.updateSelection(), !1) : (this.selectionRange.setRange(XE), uE && (this.selectionChanged = !0), !0)
      }
      setSelectionRange(EE, mE) {
        this.selectionRange.set(EE.node, EE.offset, mE.node, mE.offset), this.selectionChanged = !1
      }
      clearSelectionRange() {
        this.selectionRange.set(null, 0, null, 0)
      }
      listenForScroll() {
        this.parentCheck = -1;
        let EE = 0,
          mE = null;
        for (let XE = this.dom; XE;)
          if (1 == XE.nodeType) !mE && EE < this.scrollTargets.length && this.scrollTargets[EE] == XE ? EE++ : mE || (mE = this.scrollTargets.slice(0, EE)), mE && mE.push(XE), XE = XE.assignedSlot || XE.parentNode;
          else {
            if (11 != XE.nodeType) break;
            XE = XE.host
          } if (EE < this.scrollTargets.length && !mE && (mE = this.scrollTargets.slice(0, EE)), mE) {
          for (let EE of this.scrollTargets) EE.removeEventListener("scroll", this.onScroll);
          for (let EE of this.scrollTargets = mE) EE.addEventListener("scroll", this.onScroll)
        }
      }
      ignore(EE) {
        if (!this.active) return EE();
        try {
          return this.stop(), EE()
        } finally {
          this.start(), this.clear()
        }
      }
      start() {
        this.active || (this.observer.observe(this.dom, TO), yO && this.dom.addEventListener("DOMCharacterDataModified", this.onCharData), this.active = !0)
      }
      stop() {
        this.active && (this.active = !1, this.observer.disconnect(), yO && this.dom.removeEventListener("DOMCharacterDataModified", this.onCharData))
      }
      clear() {
        this.processRecords(), this.queue.length = 0, this.selectionChanged = !1
      }
      delayAndroidKey(EE, mE) {
        var XE;
        if (!this.delayedAndroidKey) {
          let EE = () => {
            let EE = this.delayedAndroidKey;
            if (EE) {
              this.clearDelayedAndroidKey(), this.view.inputState.lastKeyCode = EE.keyCode, this.view.inputState.lastKeyTime = Date.now(), !this.flush() && EE.force && Om(this.dom, EE.key, EE.keyCode)
            }
          };
          this.flushingAndroidKey = this.view.win.requestAnimationFrame(EE)
        }
        this.delayedAndroidKey && "Enter" != EE || (this.delayedAndroidKey = {
          key: EE,
          keyCode: mE,
          force: this.lastChange < Date.now() - 50 || !!(null === (XE = this.delayedAndroidKey) || void 0 === XE ? void 0 : XE.force)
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
        for (let EE of this.observer.takeRecords()) this.queue.push(EE);
        return this.queue
      }
      processRecords() {
        let EE = this.pendingRecords();
        EE.length && (this.queue = []);
        let mE = -1,
          XE = -1,
          uE = !1;
        for (let OE of EE) {
          let EE = this.readMutation(OE);
          EE && (EE.typeOver && (uE = !0), -1 == mE ? ({
            from: mE,
            to: XE
          } = EE) : (mE = Math.min(EE.from, mE), XE = Math.max(EE.to, XE)))
        }
        return {
          from: mE,
          to: XE,
          typeOver: uE
        }
      }
      readChange() {
        let {
          from: EE,
          to: mE,
          typeOver: XE
        } = this.processRecords(), uE = this.selectionChanged && wE(this.dom, this.selectionRange);
        if (EE < 0 && !uE) return null;
        EE > -1 && (this.lastChange = Date.now()), this.view.inputState.lastFocusTime = 0, this.selectionChanged = !1;
        let OE = new uu(this.view, EE, mE, XE);
        return this.view.docView.domChanged = {
          newSel: OE.newSel ? OE.newSel.main : null
        }, OE
      }
      flush() {
        let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.delayedFlush >= 0 || this.delayedAndroidKey) return !1;
        EE && this.readSelectionRange();
        let mE = this.readChange();
        if (!mE) return this.view.requestMeasure(), !1;
        let XE = this.view.state,
          uE = pu(this.view, mE);
        return this.view.state == XE && (mE.domChanged || mE.newSel && !Du(this.view.state.selection, mE.newSel.main)) && this.view.update([]), uE
      }
      readMutation(EE) {
        let mE = this.view.docView.tile.nearest(EE.target);
        if (!mE || mE.isWidget()) return null;
        if (mE.markDirty("attributes" == EE.type), "childList" == EE.type) {
          let XE = HO(mE, EE.previousSibling || EE.target.previousSibling, -1),
            uE = HO(mE, EE.nextSibling || EE.target.nextSibling, 1);
          return {
            from: XE ? mE.posAfter(XE) : mE.posAtStart,
            to: uE ? mE.posBefore(uE) : mE.posAtEnd,
            typeOver: !1
          }
        }
        return "characterData" == EE.type ? {
          from: mE.posAtStart,
          to: mE.posAtEnd,
          typeOver: EE.target.nodeValue == EE.oldValue
        } : null
      }
      setWindow(EE) {
        EE != this.win && (this.removeWindowListeners(this.win), this.win = EE, this.addWindowListeners(this.win))
      }
      addWindowListeners(EE) {
        EE.addEventListener("resize", this.aT), this.printQuery ? this.printQuery.addEventListener ? this.printQuery.addEventListener("change", this.onPrint) : this.printQuery.addListener(this.onPrint) : EE.addEventListener("beforeprint", this.onPrint), EE.addEventListener("scroll", this.onScroll), EE.document.addEventListener("selectionchange", this.onSelectionChange)
      }
      removeWindowListeners(EE) {
        EE.removeEventListener("scroll", this.onScroll), EE.removeEventListener("resize", this.aT), this.printQuery ? this.printQuery.removeEventListener ? this.printQuery.removeEventListener("change", this.onPrint) : this.printQuery.removeListener(this.onPrint) : EE.removeEventListener("beforeprint", this.onPrint), EE.document.removeEventListener("selectionchange", this.onSelectionChange)
      }
      update(EE) {
        this.editContext && (this.editContext.update(EE), EE.startState.facet(km) != EE.state.facet(km) && (EE.view.contentDOM.editContext = EE.state.facet(km) ? this.editContext.editContext : null))
      }
      destroy() {
        var EE, mE, XE;
        this.stop(), null === (EE = this.intersection) || void 0 === EE || EE.disconnect(), null === (mE = this.gapIntersection) || void 0 === mE || mE.disconnect(), null === (XE = this.resizeScroll) || void 0 === XE || XE.disconnect();
        for (let uE of this.scrollTargets) uE.removeEventListener("scroll", this.onScroll);
        this.removeWindowListeners(this.win), clearTimeout(this.parentCheck), clearTimeout(this.resizeTimeout), this.win.cancelAnimationFrame(this.delayedFlush), this.win.cancelAnimationFrame(this.flushingAndroidKey), this.editContext && (this.view.contentDOM.editContext = null, this.editContext.destroy())
      }
    }

    function HO(EE, mE, XE) {
      for (; mE;) {
        let uE = LX.get(mE);
        if (uE && uE.parent == EE) return uE;
        let OE = mE.parentNode;
        mE = OE != EE.dom ? OE : XE > 0 ? mE.nextSibling : mE.previousSibling
      }
      return null
    }

    function hO(EE, mE) {
      let XE = mE.startContainer,
        uE = mE.startOffset,
        OE = mE.endContainer,
        pE = mE.endOffset,
        lE = EE.docView.domAtPos(EE.state.selection.main.anchor, 1);
      return vE(lE.node, lE.offset, OE, pE) && ([XE, uE, OE, pE] = [OE, pE, XE, uE]), {
        anchorNode: XE,
        anchorOffset: uE,
        focusNode: OE,
        focusOffset: pE
      }
    }
    class jO {
      constructor(EE) {
        this.from = 0, this.to = 0, this.pendingContextChange = null, this.handlers = Object.create(null), this.composing = null, this.resetRange(EE.state);
        let mE = this.editContext = new window.EditContext({
          text: EE.state.doc.sliceString(this.from, this.to),
          selectionStart: this.toContextPos(Math.max(this.from, Math.min(this.to, EE.state.selection.main.anchor))),
          selectionEnd: this.toContextPos(EE.state.selection.main.head)
        });
        this.handlers.textupdate = XE => {
          let OE = EE.state.selection.main,
            {
              anchor: pE,
              head: lE
            } = OE,
            UE = this.toEditorPos(XE.updateRangeStart),
            DE = this.toEditorPos(XE.updateRangeEnd);
          EE.inputState.composing >= 0 && !this.composing && (this.composing = {
            contextBase: XE.updateRangeStart,
            editorBase: UE,
            drifted: !1
          });
          let qE = DE - UE > XE.text.length;
          UE == this.from && pE < this.from ? UE = pE : DE == this.to && pE > this.to && (DE = pE);
          let CE = Uu(EE.state.sliceDoc(UE, DE), XE.text, (qE ? OE.from : OE.to) - UE, qE ? "end" : null);
          if (!CE) {
            let mE = uE.m.single(this.toEditorPos(XE.selectionStart), this.toEditorPos(XE.selectionEnd));
            return void(Du(mE, OE) || EE.dispatch({
              selection: mE,
              userEvent: "select"
            }))
          }
          let IE = {
            from: CE.from + UE,
            to: CE.toA + UE,
            insert: uE.L.of(XE.text.slice(CE.from, CE.toB).split("\n"))
          };
          if ((HE.mac || HE.android) && IE.from == lE - 1 && /^\. ?$/.test(XE.text) && "off" == EE.contentDOM.getAttribute("autocorrect") && (IE = {
              from: UE,
              to: DE,
              insert: uE.L.of([XE.text.replace(".", " ")])
            }), this.pendingContextChange = IE, !EE.state.readOnly) {
            let mE = this.to - this.from + (IE.to - IE.from + IE.insert.length);
            lu(EE, IE, uE.m.single(this.toEditorPos(XE.selectionStart, mE), this.toEditorPos(XE.selectionEnd, mE)))
          }
          this.pendingContextChange && (this.revertPending(EE.state), this.setSelection(EE.state)), IE.from < IE.to && !IE.insert.length && EE.inputState.composing >= 0 && !/[\\p{Alphabetic}\\p{Number}_]/.test(mE.text.slice(Math.max(0, XE.updateRangeStart - 1), Math.min(mE.text.length, XE.updateRangeStart + 1))) && this.handlers.compositionend(XE)
        }, this.handlers.characterboundsupdate = XE => {
          let uE = [],
            OE = null;
          for (let mE = this.toEditorPos(XE.rangeStart), pE = this.toEditorPos(XE.rangeEnd); mE < pE; mE++) {
            let XE = EE.coordsForChar(mE);
            OE = XE && new DOMRect(XE.left, XE.top, XE.right - XE.left, XE.bottom - XE.top) || OE || new DOMRect, uE.push(OE)
          }
          mE.updateCharacterBounds(XE.rangeStart, uE)
        }, this.handlers.textformatupdate = mE => {
          let XE = [];
          for (let EE of mE.getTextFormats()) {
            let mE = EE.underlineStyle,
              uE = EE.underlineThickness;
            if (!/none/i.test(mE) && !/none/i.test(uE)) {
              let OE = this.toEditorPos(EE.rangeStart),
                pE = this.toEditorPos(EE.rangeEnd);
              if (OE < pE) {
                let EE = `text-decoration: underline ${/^[a-z]/.test(mE)?mE+" ":"Dashed"==mE?"dashed ":"Squiggle"==mE?"wavy ":""}${/thin/i.test(uE)?1:2}px`;
                XE.push(RE.mark({
                  attributes: {
                    style: EE
                  }
                }).range(OE, pE))
              }
            }
          }
          EE.dispatch({
            effects: Vm.of(RE.set(XE))
          })
        }, this.handlers.compositionstart = () => {
          EE.inputState.composing < 0 && (EE.inputState.composing = 0, EE.inputState.compositionFirstChange = !0)
        }, this.handlers.compositionend = () => {
          if (EE.inputState.composing = -1, EE.inputState.compositionFirstChange = null, this.composing) {
            let {
              drifted: mE
            } = this.composing;
            this.composing = null, mE && this.reset(EE.state)
          }
        };
        for (let XE in this.handlers) mE.addEventListener(XE, this.handlers[XE]);
        this.measureReq = {
          read: EE => {
            this.editContext.updateControlBounds(EE.contentDOM.getBoundingClientRect());
            let mE = NE(EE.root);
            mE && mE.rangeCount && this.editContext.updateSelectionBounds(mE.getRangeAt(0).getBoundingClientRect())
          }
        }
      }
      applyEdits(EE) {
        let mE = 0,
          XE = !1,
          uE = this.pendingContextChange;
        return EE.changes.iterChanges(((OE, pE, lE, UE, DE) => {
          if (XE) return;
          let qE = DE.length - (pE - OE);
          if (uE && pE >= uE.to) {
            if (uE.from == OE && uE.to == pE && uE.insert.eq(DE)) return uE = this.pendingContextChange = null, mE += qE, void(this.to += qE);
            uE = null, this.revertPending(EE.state)
          }
          if (OE += mE, (pE += mE) <= this.from) this.from += qE, this.to += qE;
          else if (OE < this.to) {
            if (OE < this.from || pE > this.to || this.to - this.from + DE.length > 3e4) return void(XE = !0);
            this.editContext.updateText(this.toContextPos(OE), this.toContextPos(pE), DE.toString()), this.to += qE
          }
          mE += qE
        })), uE && !XE && this.revertPending(EE.state), !XE
      }
      update(EE) {
        let mE = this.pendingContextChange,
          XE = EE.startState.selection.main;
        this.composing && (this.composing.drifted || !EE.changes.touchesRange(XE.from, XE.to) && EE.transactions.some((EE => !EE.isUserEvent("input.type") && EE.changes.touchesRange(this.from, this.to)))) ? (this.composing.drifted = !0, this.composing.editorBase = EE.changes.mapPos(this.composing.editorBase)) : this.applyEdits(EE) && this.rangeIsValid(EE.state) ? (EE.docChanged || EE.selectionSet || mE) && this.setSelection(EE.state) : (this.pendingContextChange = null, this.reset(EE.state)), (EE.geometryChanged || EE.docChanged || EE.selectionSet) && EE.view.requestMeasure(this.measureReq)
      }
      resetRange(EE) {
        let {
          head: mE
        } = EE.selection.main;
        this.from = Math.max(0, mE - 1e4), this.to = Math.min(EE.doc.length, mE + 1e4)
      }
      reset(EE) {
        this.resetRange(EE), this.editContext.updateText(0, this.editContext.text.length, EE.doc.sliceString(this.from, this.to)), this.setSelection(EE)
      }
      revertPending(EE) {
        let mE = this.pendingContextChange;
        this.pendingContextChange = null, this.editContext.updateText(this.toContextPos(mE.from), this.toContextPos(mE.from + mE.insert.length), EE.doc.sliceString(mE.from, mE.to))
      }
      setSelection(EE) {
        let {
          main: mE
        } = EE.selection, XE = this.toContextPos(Math.max(this.from, Math.min(this.to, mE.anchor))), uE = this.toContextPos(mE.head);
        this.editContext.selectionStart == XE && this.editContext.selectionEnd == uE || this.editContext.updateSelection(XE, uE)
      }
      rangeIsValid(EE) {
        let {
          head: mE
        } = EE.selection.main;
        return !(this.from > 0 && mE - this.from < 500 || this.to < EE.doc.length && this.to - mE < 500 || this.to - this.from > 3e4)
      }
      toEditorPos(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : this.to - this.from;
        EE = Math.min(EE, mE);
        let XE = this.composing;
        return XE && XE.drifted ? XE.editorBase + (EE - XE.contextBase) : EE + this.from
      }
      toContextPos(EE) {
        let mE = this.composing;
        return mE && mE.drifted ? mE.contextBase + (EE - mE.editorBase) : EE - this.from
      }
      destroy() {
        for (let EE in this.handlers) this.editContext.removeEventListener(EE, this.handlers[EE])
      }
    }
    class zO {
      get state() {
        return this.viewState.state
      }
      get viewport() {
        return this.viewState.viewport
      }
      get PXE() {
        return this.viewState.PXE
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
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        var mE;
        this.plugins = [], this.pluginMap = new Map, this.editorAttrs = {}, this.contentAttrs = {}, this.bidiCache = [], this.destroyed = !1, this.updateState = 2, this.measureScheduled = -1, this.measureRequests = [], this.contentDOM = document.createElement("div"), this.scrollDOM = document.createElement("div"), this.scrollDOM.tabIndex = -1, this.scrollDOM.className = "cm-scroller", this.scrollDOM.appendChild(this.contentDOM), this.announceDOM = document.createElement("div"), this.announceDOM.className = "cm-announced", this.announceDOM.setAttribute("aria-live", "polite"), this.dom = document.createElement("div"), this.dom.appendChild(this.announceDOM), this.dom.appendChild(this.scrollDOM), EE.parent && EE.parent.appendChild(this.dom);
        let {
          dispatch: XE
        } = EE;
        this.dispatchTransactions = EE.dispatchTransactions || XE && (EE => EE.forEach((EE => XE(EE, this)))) || (EE => this.update(EE)), this.dispatch = this.dispatch.bind(this), this._root = EE.root || function(EE) {
          for (; EE;) {
            if (EE && (9 == EE.nodeType || 11 == EE.nodeType && EE.host)) return EE;
            EE = EE.assignedSlot || EE.parentNode
          }
          return null
        }(EE.parent) || document, this.viewState = new OO(this, EE.state || uE.o.create(EE)), EE.scrollTo && EE.scrollTo.is(nm) && (this.viewState.scrollTarget = EE.scrollTo.value.clip(this.viewState.state)), this.plugins = this.state.facet(Zm).map((EE => new am(EE)));
        for (let uE of this.plugins) uE.update(this);
        this.observer = new bO(this), this.inputState = new qu(this), this.inputState.ensureHandlers(this.plugins), this.docView = new WX(this), this.mountStyles(), this.updateAttrs(), this.updateState = 0, this.requestMeasure(), (null === (mE = document.fonts) || void 0 === mE ? void 0 : mE.ready) && document.fonts.ready.then((() => {
          this.viewState.mustMeasureContent = "refresh", this.requestMeasure()
        }))
      }
      dispatch() {
        for (var EE = arguments.length, mE = new Array(EE), XE = 0; XE < EE; XE++) mE[XE] = arguments[XE];
        let OE = 1 == mE.length && mE[0] instanceof uE.P ? mE : 1 == mE.length && Array.isArray(mE[0]) ? mE[0] : [this.state.update(...mE)];
        this.dispatchTransactions(OE, this)
      }
      update(EE) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.update are not allowed while an update is in progress");
        let mE, XE = !1,
          OE = !1,
          pE = this.state;
        for (let uE of EE) {
          if (uE.startState != pE) throw new RangeError("Trying to update state with a transaction that doesn't start from the previous state.");
          pE = uE.state
        }
        if (this.destroyed) return void(this.viewState.state = pE);
        let lE = this.hasFocus,
          UE = 0,
          DE = null;
        EE.some((EE => EE.annotation(su))) ? (this.inputState.notifiedFocused = lE, UE = 1) : lE != this.inputState.notifiedFocused && (this.inputState.notifiedFocused = lE, DE = Ru(pE, lE), DE || (UE = 1));
        let qE = this.observer.delayedAndroidKey,
          CE = null;
        if (qE ? (this.observer.clearDelayedAndroidKey(), CE = this.observer.readChange(), (CE && !this.state.doc.eq(pE.doc) || !this.state.selection.eq(pE.selection)) && (CE = null)) : this.observer.clear(), pE.facet(uE.o.phrases) != this.state.facet(uE.o.phrases)) return this.setState(pE);
        mE = IX.create(this, pE, EE), mE.flags |= UE;
        let IE = this.viewState.scrollTarget;
        try {
          this.updateState = 2;
          for (let mE of EE) {
            if (IE && (IE = IE.map(mE.changes)), mE.scrollIntoView) {
              let {
                main: EE
              } = mE.state.selection, {
                x: XE,
                y: OE
              } = this.state.facet(zO.cursorScrollMargin);
              IE = new Gm(EE.empty ? EE : uE.m.cursor(EE.head, EE.head > EE.anchor ? -1 : 1), "nearest", "nearest", OE, XE)
            }
            for (let EE of mE.effects) EE.is(nm) && (IE = EE.value.clip(this.state))
          }
          this.viewState.update(mE, IE), this.bidiCache = iO.update(this.bidiCache, mE.changes), mE.empty || (this.updatePlugins(mE), this.inputState.update(mE)), XE = this.docView.update(mE), this.state.facet(qX) != this.styleModules && this.mountStyles(), OE = this.updateAttrs(), this.showAnnouncements(EE), this.docView.updateSelection(XE, EE.some((EE => EE.isUserEvent("select.pointer"))))
        } finally {
          this.updateState = 0
        }
        if (mE.startState.facet(cO) != mE.state.facet(cO) && (this.viewState.mustMeasureContent = !0), (XE || OE || IE || this.viewState.mustEnforceCursorAssoc || this.viewState.mustMeasureContent) && this.requestMeasure(), XE && this.docViewUpdate(), !mE.empty)
          for (let uE of this.state.facet(fm)) try {
            uE(mE)
          } catch (cE) {
            Ym(this.state, cE, "update listener")
          }(DE || CE) && Promise.resolve().then((() => {
            DE && this.state == DE.startState && this.dispatch(DE), CE && !pu(this, CE) && qE.force && Om(this.contentDOM, qE.key, qE.keyCode)
          }))
      }
      setState(EE) {
        if (0 != this.updateState) throw new Error("Calls to EditorView.setState are not allowed while an update is in progress");
        if (this.destroyed) return void(this.viewState.state = EE);
        this.updateState = 2;
        let mE = this.hasFocus;
        try {
          for (let EE of this.plugins) EE.destroy(this);
          this.viewState = new OO(this, EE), this.plugins = EE.facet(Zm).map((EE => new am(EE))), this.pluginMap.clear();
          for (let EE of this.plugins) EE.update(this);
          this.docView.destroy(), this.docView = new WX(this), this.inputState.ensureHandlers(this.plugins), this.mountStyles(), this.updateAttrs(), this.bidiCache = []
        } finally {
          this.updateState = 0
        }
        mE && this.focus(), this.requestMeasure()
      }
      updatePlugins(EE) {
        let mE = EE.startState.facet(Zm),
          XE = EE.state.facet(Zm);
        if (mE != XE) {
          let uE = [];
          for (let OE of XE) {
            let XE = mE.indexOf(OE);
            if (XE < 0) uE.push(new am(OE));
            else {
              let mE = this.plugins[XE];
              mE.mustUpdate = EE, uE.push(mE)
            }
          }
          for (let mE of this.plugins) mE.mustUpdate != EE && mE.destroy(this);
          this.plugins = uE, this.pluginMap.clear()
        } else
          for (let uE of this.plugins) uE.mustUpdate = EE;
        for (let uE = 0; uE < this.plugins.length; uE++) this.plugins[uE].update(this);
        mE != XE && this.inputState.ensureHandlers(this.plugins)
      }
      docViewUpdate() {
        for (let mE of this.plugins) {
          let XE = mE.value;
          if (XE && XE.docViewUpdate) try {
            XE.docViewUpdate(this)
          } catch (EE) {
            Ym(this.state, EE, "doc view update listener")
          }
        }
      }
      measure() {
        let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        if (this.destroyed) return;
        if (this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.observer.delayedAndroidKey) return this.measureScheduled = -1, void this.requestMeasure();
        this.measureScheduled = 0, EE && this.observer.forceFlush();
        let mE = null,
          XE = this.viewState.scrollParent,
          uE = this.viewState.getScrollOffset(),
          {
            scrollAnchorPos: OE,
            scrollAnchorHeight: pE
          } = this.viewState;
        Math.abs(uE - this.viewState.scrollOffset) > 1 && (pE = -1), this.viewState.scrollAnchorHeight = -1;
        try {
          for (let EE = 0;; EE++) {
            if (pE < 0)
              if (pm(XE || this.win)) OE = -1, pE = this.viewState.heightMap.height;
              else {
                let EE = this.viewState.scrollAnchorAt(uE);
                OE = EE.from, pE = EE.top
              } this.updateState = 1;
            let UE = this.viewState.measure();
            if (!UE && !this.measureRequests.length && null == this.viewState.scrollTarget) break;
            if (EE > 5) {
              console.warn(this.measureRequests.length ? "Measure loop restarted more than 5 times" : "Viewport failed to stabilize");
              break
            }
            let DE = [];
            4 & UE || ([this.measureRequests, DE] = [DE, this.measureRequests]);
            let qE = DE.map((EE => {
                try {
                  return EE.read(this)
                } catch (mE) {
                  return Ym(this.state, mE), SO
                }
              })),
              CE = IX.create(this, this.state, []),
              IE = !1;
            CE.flags |= UE, mE ? mE.flags |= UE : mE = CE, this.updateState = 2, CE.empty || (this.updatePlugins(CE), this.inputState.update(CE), this.updateAttrs(), IE = this.docView.update(CE), IE && this.docViewUpdate());
            for (let EE = 0; EE < DE.length; EE++)
              if (qE[EE] != SO) try {
                let mE = DE[EE];
                mE.write && mE.write(qE[EE], this)
              } catch (lE) {
                Ym(this.state, lE)
              }
            if (IE && this.docView.updateSelection(!0), !CE.viewportChanged && 0 == this.measureRequests.length) {
              if (this.viewState.editorHeight) {
                if (this.viewState.scrollTarget) {
                  this.docView.scrollIntoView(this.viewState.scrollTarget), this.viewState.scrollTarget = null, pE = -1;
                  continue
                } {
                  let EE = ((OE < 0 ? this.viewState.heightMap.height : this.viewState.lineBlockAt(OE).top) - pE) / this.scaleY;
                  if ((EE > 1 || EE < -1) && (XE == this.scrollDOM || this.hasFocus || Math.max(this.inputState.lastWheelEvent, this.inputState.lastTouchTime) > Date.now() - 100)) {
                    uE += EE, XE ? XE.scrollTop += EE : this.win.scrollBy(0, EE), pE = -1;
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
        if (mE && !mE.empty)
          for (let UE of this.state.facet(fm)) UE(mE)
      }
      get themeClasses() {
        return MO + " " + (this.state.facet(LO) ? AO : eO) + " " + this.state.facet(cO)
      }
      updateAttrs() {
        let EE = sO(this, tm, {
            class: "cm-editor" + (this.hasFocus ? " cm-focused " : " ") + this.themeClasses
          }),
          mE = {
            spellcheck: "false",
            autocorrect: "off",
            autocapitalize: "off",
            writingsuggestions: "false",
            translate: "no",
            contenteditable: this.state.facet(km) ? "true" : "false",
            class: "cm-content",
            style: `${HE.tabSize}: ${this.state.tabSize}`,
            role: "textbox",
            "aria-multiline": "true"
          };
        this.state.readOnly && (mE["aria-readonly"] = "true"), sO(this, EX, mE);
        let XE = this.observer.ignore((() => {
          let XE = QE(this.contentDOM, this.contentAttrs, mE),
            uE = QE(this.dom, this.editorAttrs, EE);
          return XE || uE
        }));
        return this.editorAttrs = EE, this.contentAttrs = mE, XE
      }
      showAnnouncements(EE) {
        let mE = !0;
        for (let XE of EE)
          for (let EE of XE.effects)
            if (EE.is(zO.announce)) {
              mE && (this.announceDOM.textContent = ""), mE = !1, this.announceDOM.appendChild(document.createElement("div")).textContent = EE.value
            }
      }
      mountStyles() {
        this.styleModules = this.state.facet(qX);
        let EE = this.state.facet(zO.cspNonce);
        OE.e.mount(this.root, this.styleModules.concat(JO).reverse(), EE ? {
          nonce: EE
        } : void 0)
      }
      readMeasured() {
        if (2 == this.updateState) throw new Error("Reading the editor layout isn't allowed during an update");
        0 == this.updateState && this.measureScheduled > -1 && this.measure(!1)
      }
      requestMeasure(EE) {
        if (this.measureScheduled < 0 && (this.measureScheduled = this.win.requestAnimationFrame((() => this.measure()))), EE) {
          if (this.measureRequests.indexOf(EE) > -1) return;
          if (null != EE.key)
            for (let mE = 0; mE < this.measureRequests.length; mE++)
              if (this.measureRequests[mE].key === EE.key) return void(this.measureRequests[mE] = EE);
          this.measureRequests.push(EE)
        }
      }
      plugin(EE) {
        let mE = this.pluginMap.get(EE);
        return (void 0 === mE || mE && mE.plugin != EE) && this.pluginMap.set(EE, mE = this.plugins.find((mE => mE.plugin == EE)) || null), mE && mE.update(this).value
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
      elementAtHeight(EE) {
        return this.readMeasured(), this.viewState.elementAtHeight(EE)
      }
      lineBlockAtHeight(EE) {
        return this.readMeasured(), this.viewState.lineBlockAtHeight(EE)
      }
      get viewportLineBlocks() {
        return this.viewState.viewportLines
      }
      lineBlockAt(EE) {
        return this.viewState.lineBlockAt(EE)
      }
      get contentHeight() {
        return this.viewState.contentHeight
      }
      moveByChar(EE, mE, XE) {
        return kX(this, EE, nX(this, EE, mE, XE))
      }
      moveByGroup(EE, mE) {
        return kX(this, EE, nX(this, EE, mE, (mE => function(EE, mE, XE) {
          let OE = EE.state.charCategorizer(mE),
            pE = OE(XE);
          return EE => {
            let mE = OE(EE);
            return pE == uE.i.Space && (pE = mE), pE == mE
          }
        }(this, EE.head, mE))))
      }
      visualLineSide(EE, mE) {
        let XE = this.bidiSpans(EE),
          OE = this.textDirectionAt(EE.from),
          pE = XE[mE ? XE.length - 1 : 0];
        return uE.m.cursor(pE.side(mE, OE) + EE.from, pE.forward(!mE, OE) ? 1 : -1)
      }
      moveToLineBoundary(EE, mE) {
        return function(EE, mE, XE, OE) {
          let pE = vX(EE, mE.head, mE.assoc || -1),
            lE = OE && pE.type == sE.Text && (EE.lineWrapping || pE.widgetLineBreaks) ? EE.coordsAtPos(mE.assoc < 0 && mE.head > pE.from ? mE.head - 1 : mE.head) : null;
          if (lE) {
            let mE = EE.dom.getBoundingClientRect(),
              OE = EE.textDirectionAt(pE.from),
              UE = EE.posAtCoords({
                x: XE == (OE == qm.LTR) ? mE.right - 1 : mE.left + 1,
                y: (lE.top + lE.bottom) / 2
              });
            if (null != UE) return uE.m.cursor(UE, XE ? -1 : 1)
          }
          return uE.m.cursor(XE ? pE.to : pE.from, XE ? -1 : 1)
        }(this, EE, mE, !(arguments.length > 2 && void 0 !== arguments[2]) || arguments[2])
      }
      moveVertically(EE, mE, XE) {
        return kX(this, EE, function(EE, mE, XE, OE) {
          let pE = mE.head,
            lE = XE ? 1 : -1;
          if (pE == (XE ? EE.state.doc.length : 0)) return uE.m.cursor(pE, mE.assoc);
          let UE, DE = mE.goalColumn,
            qE = EE.contentDOM.getBoundingClientRect(),
            CE = EE.coordsAtPos(pE, mE.assoc || ((mE.empty ? XE : mE.head == mE.from) ? 1 : -1)),
            IE = EE.documentTop;
          if (CE) null == DE && (DE = CE.left - qE.left), UE = lE < 0 ? CE.top : CE.bottom;
          else {
            let mE = EE.viewState.lineBlockAt(pE);
            null == DE && (DE = Math.min(qE.right - qE.left, EE.defaultCharacterWidth * (pE - mE.from))), UE = (lE < 0 ? mE.top : mE.bottom) + IE
          }
          let cE = qE.left + DE,
            LE = EE.viewState.heightOracle.textHeight >> 1,
            ME = null !== OE && void 0 !== OE ? OE : LE;
          for (let eE = 0;; eE += LE) {
            let mE = UE + (ME + eE) * lE,
              OE = ZX(EE, {
                x: cE,
                y: mE
              }, !1, lE);
            if (XE ? mE > qE.bottom : mE < qE.top) return uE.m.cursor(OE.pos, OE.assoc);
            let pE = EE.coordsAtPos(OE.pos, OE.assoc),
              CE = pE ? (pE.top + pE.bottom) / 2 : 0;
            if (!pE || (XE ? CE > UE : CE < UE)) return uE.m.cursor(OE.pos, OE.assoc, void 0, DE)
          }
        }(this, EE, mE, XE))
      }
      domAtPos(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        return this.docView.domAtPos(EE, mE)
      }
      posAtDOM(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        return this.docView.posFromDOM(EE, mE)
      }
      posAtCoords(EE) {
        let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        this.readMeasured();
        let XE = ZX(this, EE, mE);
        return XE && XE.pos
      }
      posAndSideAtCoords(EE) {
        let mE = !(arguments.length > 1 && void 0 !== arguments[1]) || arguments[1];
        return this.readMeasured(), ZX(this, EE, mE)
      }
      coordsAtPos(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 1;
        this.readMeasured();
        let XE = this.docView.coordsAt(EE, mE);
        if (!XE || XE.left == XE.right) return XE;
        let uE = this.state.doc.lineAt(EE),
          OE = this.bidiSpans(uE);
        return rE(XE, OE[Jm.find(OE, EE - uE.from, -1, mE)].dir == qm.LTR == mE > 0)
      }
      coordsForChar(EE) {
        return this.readMeasured(), this.docView.coordsForChar(EE)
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
      textDirectionAt(EE) {
        return !this.state.facet(Nm) || EE < this.viewport.from || EE > this.viewport.to ? this.textDirection : (this.readMeasured(), this.docView.textDirectionAt(EE))
      }
      get lineWrapping() {
        return this.viewState.heightOracle.lineWrapping
      }
      bidiSpans(EE) {
        if (EE.length > QO) return jm(EE.length);
        let mE, XE = this.textDirectionAt(EE.from);
        for (let OE of this.bidiCache)
          if (OE.from == EE.from && OE.dir == XE && (OE.fresh || Tm(OE.isolates, mE = lX(this, EE)))) return OE.order;
        mE || (mE = lX(this, EE));
        let uE = hm(EE.text, XE, mE);
        return this.bidiCache.push(new iO(EE.from, EE.to, XE, mE, !0, uE)), uE
      }
      get hasFocus() {
        var EE;
        return (this.dom.ownerDocument.hasFocus() || HE.safari && (null === (EE = this.inputState) || void 0 === EE ? void 0 : EE.lastContextMenu) > Date.now() - 3e4) && this.root.activeElement == this.contentDOM
      }
      focus() {
        this.observer.ignore((() => {
          Xm(this.contentDOM), this.docView.updateSelection()
        }))
      }
      setRoot(EE) {
        this._root != EE && (this._root = EE, this.observer.setWindow((9 == EE.nodeType ? EE : EE.ownerDocument).defaultView || window), this.mountStyles())
      }
      destroy() {
        this.root.activeElement == this.contentDOM && this.contentDOM.blur();
        for (let EE of this.plugins) EE.destroy(this);
        this.plugins = [], this.inputState.destroy(), this.docView.destroy(), this.dom.remove(), this.observer.destroy(), this.measureScheduled > -1 && this.win.cancelAnimationFrame(this.measureScheduled), this.destroyed = !0
      }
      static scrollIntoView(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {};
        var XE, OE, pE, lE;
        return nm.of(new Gm("number" == typeof EE ? uE.m.cursor(EE) : EE, null !== (XE = mE.y) && void 0 !== XE ? XE : "nearest", null !== (OE = mE.x) && void 0 !== OE ? OE : "nearest", null !== (pE = mE.yMargin) && void 0 !== pE ? pE : 5, null !== (lE = mE.xMargin) && void 0 !== lE ? lE : 5))
      }
      scrollSnapshot() {
        let {
          scrollTop: EE,
          scrollLeft: mE
        } = this.scrollDOM, XE = this.viewState.scrollAnchorAt(EE);
        return nm.of(new Gm(uE.m.cursor(XE.from), "start", "start", XE.top - EE, mE, !0))
      }
      setTabFocusMode(EE) {
        null == EE ? this.inputState.tabFocusMode = this.inputState.tabFocusMode < 0 ? 0 : -1 : "boolean" == typeof EE ? this.inputState.tabFocusMode = EE ? 0 : -1 : 0 != this.inputState.tabFocusMode && (this.inputState.tabFocusMode = Date.now() + EE)
      }
      static domEventHandlers(EE) {
        return dm.define((() => ({})), {
          eventHandlers: EE
        })
      }
      static domEventObservers(EE) {
        return dm.define((() => ({})), {
          eventObservers: EE
        })
      }
      static theme(EE, mE) {
        let XE = OE.e.newName(),
          uE = [cO.of(XE), qX.of(oO(`.${XE}`, EE))];
        return mE && mE.dark && uE.push(LO.of(!0)), uE
      }
      static baseTheme(EE) {
        return uE.x.lowest(qX.of(oO("." + MO, EE, PO)))
      }
      static findFromDOM(EE) {
        var mE;
        let XE = EE.querySelector(".cm-content"),
          uE = XE && LX.get(XE) || LX.get(EE);
        return (null === (mE = null === uE || void 0 === uE ? void 0 : uE.root) || void 0 === mE ? void 0 : mE.view) || null
      }
    }
    zO.styleModule = qX, zO.inputHandler = Km, zO.clipboardInputFilter = Wm, zO.clipboardOutputFilter = xm, zO.scrollHandler = wm, zO.focusChangeEffect = gm, zO.perLineTextDirection = Nm, zO.exceptionSink = Bm, zO.updateListener = fm, zO.editable = km, zO.mouseSelectionStyle = Rm, zO.dragMovesSelection = sm, zO.clickAddsSelectionRange = im, zO.DX = mX, zO.blockWrappers = XX, zO.outerDecorations = uX, zO.atomicRanges = OX, zO.bidiIsolatedRanges = pX, zO.cursorScrollMargin = uE.s.define({
      combine: EE => {
        let mE = 5,
          XE = 5;
        for (let uE of EE) "number" == typeof uE ? mE = XE = uE : ({
          x: mE,
          y: XE
        } = uE);
        return {
          x: mE,
          y: XE
        }
      }
    }), zO.scrollMargins = UX, zO.darkTheme = LO, zO.cspNonce = uE.s.define({
      combine: EE => EE.length ? EE[0] : ""
    }), zO.contentAttributes = EX, zO.editorAttributes = tm, zO.lineWrapping = zO.contentAttributes.of({
      class: "cm-lineWrapping"
    }), zO.announce = uE.H.define();
    const QO = 4096,
      SO = {};
    class iO {
      constructor(EE, mE, XE, uE, OE, pE) {
        this.from = EE, this.to = mE, this.dir = XE, this.isolates = uE, this.fresh = OE, this.order = pE
      }
      static update(EE, mE) {
        if (mE.empty && !EE.some((EE => EE.fresh))) return EE;
        let XE = [],
          uE = EE.length ? EE[EE.length - 1].dir : qm.LTR;
        for (let OE = Math.max(0, EE.length - 10); OE < EE.length; OE++) {
          let pE = EE[OE];
          pE.dir != uE || mE.touchesRange(pE.from, pE.to) || XE.push(new iO(mE.mapPos(pE.from, 1), mE.mapPos(pE.to, -1), pE.dir, pE.isolates, !1, pE.order))
        }
        return XE
      }
    }

    function sO(EE, mE, XE) {
      for (let uE = EE.state.facet(mE), OE = uE.length - 1; OE >= 0; OE--) {
        let mE = uE[OE],
          pE = "function" == typeof mE ? mE(EE) : mE;
        pE && hE(pE, XE)
      }
      return XE
    }
    const RO = HE.mac ? "mac" : HE.windows ? "win" : HE.linux ? "linux" : "key";

    function BO(EE, mE, XE) {
      return mE.altKey && (EE = "Alt-" + EE), mE.ctrlKey && (EE = "Ctrl-" + EE), mE.metaKey && (EE = "Meta-" + EE), !1 !== XE && mE.shiftKey && (EE = "Shift-" + EE), EE
    }
    const fO = uE.x.default(zO.domEventHandlers({
        keydown: (EE, mE) => GO(WO(mE.state), EE, mE, "editor")
      })),
      KO = uE.s.define({
        enables: fO
      }),
      gO = new WeakMap;

    function WO(EE) {
      let mE = EE.facet(KO),
        XE = gO.get(mE);
      return XE || gO.set(mE, XE = function(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : RO,
          XE = Object.create(null),
          uE = Object.create(null),
          OE = (EE, mE) => {
            let XE = uE[EE];
            if (null == XE) uE[EE] = mE;
            else if (XE != mE) throw new Error("Key binding " + EE + " is used both as a regular binding and as a multi-stroke prefix")
          },
          pE = (EE, uE, pE, lE, UE) => {
            var DE, qE;
            let CE = XE[EE] || (XE[EE] = Object.create(null)),
              IE = uE.split(/ (?!$)/).map((EE => function(EE, mE) {
                const XE = EE.split(/-(?!$)/);
                let uE, OE, pE, lE, UE = XE[XE.length - 1];
                "Space" == UE && (UE = " ");
                for (let DE = 0; DE < XE.length - 1; ++DE) {
                  const EE = XE[DE];
                  if (/^(cmd|meta|m)$/i.test(EE)) lE = !0;
                  else if (/^a(lt)?$/i.test(EE)) uE = !0;
                  else if (/^(c|ctrl|control)$/i.test(EE)) OE = !0;
                  else if (/^s(hift)?$/i.test(EE)) pE = !0;
                  else {
                    if (!/^mod$/i.test(EE)) throw new Error("Unrecognized modifier name: " + EE);
                    "mac" == mE ? lE = !0 : OE = !0
                  }
                }
                return uE && (UE = "Alt-" + UE), OE && (UE = "Ctrl-" + UE), lE && (UE = "Meta-" + UE), pE && (UE = "Shift-" + UE), UE
              }(EE, mE)));
            for (let mE = 1; mE < IE.length; mE++) {
              let XE = IE.slice(0, mE).join(" ");
              OE(XE, !0), CE[XE] || (CE[XE] = {
                preventDefault: !0,
                stopPropagation: !1,
                run: [mE => {
                  let uE = NO = {
                    view: mE,
                    prefix: XE,
                    scope: EE
                  };
                  return setTimeout((() => {
                    NO == uE && (NO = null)
                  }), FO), !0
                }]
              })
            }
            let cE = IE.join(" ");
            OE(cE, !1);
            let LE = CE[cE] || (CE[cE] = {
              preventDefault: !1,
              stopPropagation: !1,
              run: (null === (qE = null === (DE = CE._any) || void 0 === DE ? void 0 : DE.run) || void 0 === qE ? void 0 : qE.slice()) || []
            });
            pE && LE.run.push(pE), lE && (LE.preventDefault = !0), UE && (LE.stopPropagation = !0)
          };
        for (let lE of EE) {
          let EE = lE.scope ? lE.scope.split(" ") : ["editor"];
          if (lE.any)
            for (let mE of EE) {
              let EE = XE[mE] || (XE[mE] = Object.create(null));
              EE._any || (EE._any = {
                preventDefault: !1,
                stopPropagation: !1,
                run: []
              });
              let {
                any: uE
              } = lE;
              for (let mE in EE) EE[mE].run.push((EE => uE(EE, wO)))
            }
          let uE = lE[mE] || lE.key;
          if (uE)
            for (let mE of EE) pE(mE, uE, lE.run, lE.preventDefault, lE.stopPropagation), lE.shift && pE(mE, "Shift-" + uE, lE.shift, lE.preventDefault, lE.stopPropagation)
        }
        return XE
      }(mE.reduce(((EE, mE) => EE.concat(mE)), []))), XE
    }

    function xO(EE, mE, XE) {
      return GO(WO(EE.state), mE, EE, XE)
    }
    let NO = null;
    const FO = 4e3;
    let wO = null;

    function GO(EE, mE, XE, OE) {
      wO = mE;
      let qE = function(EE) {
          var mE = !(UE && EE.metaKey && EE.shiftKey && !EE.ctrlKey && !EE.altKey || DE && EE.shiftKey && EE.key && 1 == EE.key.length || "Unidentified" == EE.key) && EE.key || (EE.shiftKey ? lE : pE)[EE.keyCode] || EE.key || "Unidentified";
          return "Esc" == mE && (mE = "Escape"), "Del" == mE && (mE = "Delete"), "Left" == mE && (mE = "ArrowLeft"), "Up" == mE && (mE = "ArrowUp"), "Right" == mE && (mE = "ArrowRight"), "Down" == mE && (mE = "ArrowDown"), mE
        }(mE),
        CE = (0, uE.Q)(qE, 0),
        IE = (0, uE.R)(CE) == qE.length && " " != qE,
        cE = "",
        LE = !1,
        ME = !1,
        eE = !1;
      NO && NO.view == XE && NO.scope == OE && (cE = NO.prefix + " ", Mu.indexOf(mE.keyCode) < 0 && (ME = !0, NO = null));
      let AE, PE, oE = new Set,
        JE = EE => {
          if (EE) {
            for (let mE of EE.run)
              if (!oE.has(mE) && (oE.add(mE), mE(XE))) return EE.stopPropagation && (eE = !0), !0;
            EE.preventDefault && (EE.stopPropagation && (eE = !0), ME = !0)
          }
          return !1
        },
        TE = EE[OE];
      return TE && (JE(TE[cE + BO(qE, mE, !IE)]) ? LE = !0 : !IE || !(mE.altKey || mE.metaKey || mE.ctrlKey) || HE.windows && mE.ctrlKey && mE.altKey || HE.mac && mE.altKey && !mE.ctrlKey && !mE.metaKey || !(AE = pE[mE.keyCode]) || AE == qE ? IE && mE.shiftKey && JE(TE[cE + BO(qE, mE, !0)]) && (LE = !0) : (JE(TE[cE + BO(AE, mE, !0)]) || mE.shiftKey && (PE = lE[mE.keyCode]) != qE && PE != AE && JE(TE[cE + BO(PE, mE, !1)])) && (LE = !0), !LE && JE(TE._any) && (LE = !0)), ME && (LE = !0), LE && eE && mE.stopPropagation(), wO = null, LE
    }
    class vO {
      constructor(EE, mE, XE, uE, OE) {
        this.className = EE, this.left = mE, this.top = XE, this.width = uE, this.height = OE
      }
      draw() {
        let EE = document.createElement("div");
        return EE.className = this.className, this.adjust(EE), EE
      }
      update(EE, mE) {
        return mE.className == this.className && (this.adjust(EE), !0)
      }
      adjust(EE) {
        EE.style.left = this.left + "px", EE.style.top = this.top + "px", null != this.width && (EE.style.width = this.width + "px"), EE.style.height = this.height + "px"
      }
      eq(EE) {
        return this.left == EE.left && this.top == EE.top && this.width == EE.width && this.height == EE.height && this.className == EE.className
      }
      static forRange(EE, mE, XE) {
        if (XE.empty) {
          let uE = EE.coordsAtPos(XE.head, XE.assoc || 1);
          if (!uE) return [];
          let OE = nO(EE);
          return [new vO(mE, uE.left - OE.left, uE.top - OE.top, null, uE.bottom - uE.top)]
        }
        return function(EE, mE, XE) {
          if (XE.to <= EE.viewport.from || XE.from >= EE.viewport.to) return [];
          let uE = Math.max(XE.from, EE.viewport.from),
            OE = Math.min(XE.to, EE.viewport.to),
            pE = EE.textDirection == qm.LTR,
            lE = EE.contentDOM,
            UE = lE.getBoundingClientRect(),
            DE = nO(EE),
            qE = lE.querySelector(".cm-line"),
            CE = qE && window.getComputedStyle(qE),
            IE = UE.left + (CE ? parseInt(CE.paddingLeft) + Math.min(0, parseInt(CE.textIndent)) : 0),
            cE = UE.right - (CE ? parseInt(CE.paddingRight) : 0),
            LE = vX(EE, uE, 1),
            ME = vX(EE, OE, -1),
            eE = LE.type == sE.Text ? LE : null,
            AE = ME.type == sE.Text ? ME : null;
          eE && (EE.lineWrapping || LE.widgetLineBreaks) && (eE = VO(EE, uE, 1, eE));
          AE && (EE.lineWrapping || ME.widgetLineBreaks) && (AE = VO(EE, OE, -1, AE));
          if (eE && AE && eE.from == AE.from && eE.to == AE.to) return oE(JE(XE.from, XE.to, eE));
          {
            let mE = eE ? JE(XE.from, null, eE) : TE(LE, !1),
              uE = AE ? JE(null, XE.to, AE) : TE(ME, !0),
              OE = [];
            return (eE || LE).to < (AE || ME).from - (eE && AE ? 1 : 0) || LE.widgetLineBreaks > 1 && mE.bottom + EE.defaultLineHeight / 2 < uE.top ? OE.push(PE(IE, mE.bottom, cE, uE.top)) : mE.bottom < uE.top && EE.elementAtHeight((mE.bottom + uE.top) / 2).type == sE.Text && (mE.bottom = uE.top = (mE.bottom + uE.top) / 2), oE(mE).concat(OE).concat(oE(uE))
          }

          function PE(EE, XE, uE, OE) {
            return new vO(mE, EE - DE.left, XE - DE.top, Math.max(0, uE - EE), OE - XE)
          }

          function oE(EE) {
            let {
              top: mE,
              bottom: XE,
              horizontal: uE
            } = EE, OE = [];
            for (let pE = 0; pE < uE.length; pE += 2) OE.push(PE(uE[pE], mE, uE[pE + 1], XE));
            return OE
          }

          function JE(mE, XE, uE) {
            let OE = 1e9,
              lE = -1e9,
              UE = [];

            function DE(mE, XE, DE, qE, CE) {
              let LE = EE.coordsAtPos(mE, mE == uE.to ? -2 : 2),
                ME = EE.coordsAtPos(DE, DE == uE.from ? 2 : -2);
              LE && ME && (OE = Math.min(LE.top, ME.top, OE), lE = Math.max(LE.bottom, ME.bottom, lE), CE == qm.LTR ? UE.push(pE && XE ? IE : LE.left, pE && qE ? cE : ME.right) : UE.push(!pE && qE ? IE : ME.left, !pE && XE ? cE : LE.right))
            }
            let qE = null !== mE && void 0 !== mE ? mE : uE.from,
              CE = null !== XE && void 0 !== XE ? XE : uE.to;
            for (let pE of EE.PXE)
              if (pE.to > qE && pE.from < CE)
                for (let uE = Math.max(pE.from, qE), OE = Math.min(pE.to, CE);;) {
                  let pE = EE.state.doc.lineAt(uE);
                  for (let lE of EE.bidiSpans(pE)) {
                    let EE = lE.from + pE.from,
                      UE = lE.to + pE.from;
                    if (EE >= OE) break;
                    UE > uE && DE(Math.max(EE, uE), null == mE && EE <= qE, Math.min(UE, OE), null == XE && UE >= CE, lE.dir)
                  }
                  if (uE = pE.to + 1, uE >= OE) break
                }
            return 0 == UE.length && DE(qE, null == mE, CE, null == XE, EE.textDirection), {
              top: OE,
              bottom: lE,
              horizontal: UE
            }
          }

          function TE(EE, mE) {
            let XE = UE.top + (mE ? EE.top : EE.bottom);
            return {
              top: XE,
              bottom: XE,
              horizontal: []
            }
          }
        }(EE, mE, XE)
      }
    }

    function nO(EE) {
      let mE = EE.scrollDOM.getBoundingClientRect();
      return {
        left: (EE.textDirection == qm.LTR ? mE.left : mE.right - EE.scrollDOM.clientWidth * EE.scaleX) - EE.scrollDOM.scrollLeft * EE.scaleX,
        top: mE.top - EE.scrollDOM.scrollTop * EE.scaleY
      }
    }

    function VO(EE, mE, XE, uE) {
      let OE = EE.coordsAtPos(mE, 2 * XE);
      if (!OE) return uE;
      let pE = EE.dom.getBoundingClientRect(),
        lE = (OE.top + OE.bottom) / 2,
        UE = EE.posAtCoords({
          x: pE.left + 1,
          y: lE
        }),
        DE = EE.posAtCoords({
          x: pE.right - 1,
          y: lE
        });
      return null == UE || null == DE ? uE : {
        from: Math.max(uE.from, Math.min(UE, DE)),
        to: Math.min(uE.to, Math.max(UE, DE))
      }
    }
    class YO {
      constructor(EE, mE) {
        this.view = EE, this.layer = mE, this.drawn = [], this.scaleX = 1, this.scaleY = 1, this.measureReq = {
          read: this.measure.bind(this),
          write: this.draw.bind(this)
        }, this.dom = EE.scrollDOM.appendChild(document.createElement("div")), this.dom.classList.add("cm-layer"), mE.above && this.dom.classList.add("cm-layer-above"), mE.class && this.dom.classList.add(mE.class), this.scale(), this.dom.setAttribute("aria-hidden", "true"), this.setOrder(EE.state), EE.requestMeasure(this.measureReq), mE.mount && mE.mount(this.dom, EE)
      }
      update(EE) {
        EE.startState.facet(kO) != EE.state.facet(kO) && this.setOrder(EE.state), (this.layer.update(EE, this.dom) || EE.geometryChanged) && (this.scale(), EE.view.requestMeasure(this.measureReq))
      }
      docViewUpdate(EE) {
        !1 !== this.layer.updateOnDocViewUpdate && EE.requestMeasure(this.measureReq)
      }
      setOrder(EE) {
        let mE = 0,
          XE = EE.facet(kO);
        for (; mE < XE.length && XE[mE] != this.layer;) mE++;
        this.dom.style.zIndex = String((this.layer.above ? 150 : -1) - mE)
      }
      measure() {
        return this.layer.markers(this.view)
      }
      scale() {
        let {
          scaleX: EE,
          scaleY: mE
        } = this.view;
        EE == this.scaleX && mE == this.scaleY || (this.scaleX = EE, this.scaleY = mE, this.dom.style.transform = `scale(${1/EE}, ${1/mE})`)
      }
      draw(EE) {
        if (EE.length != this.drawn.length || EE.some(((EE, mE) => {
            return XE = EE, uE = this.drawn[mE], !(XE.constructor == uE.constructor && XE.eq(uE));
            var XE, uE
          }))) {
          let mE = this.dom.firstChild,
            XE = 0;
          for (let uE of EE) uE.update && mE && uE.constructor && this.drawn[XE].constructor && uE.update(mE, this.drawn[XE]) ? (mE = mE.nextSibling, XE++) : this.dom.insertBefore(uE.draw(), mE);
          for (; mE;) {
            let EE = mE.nextSibling;
            mE.remove(), mE = EE
          }
          this.drawn = EE, HE.webkit && (this.dom.style.display = this.dom.firstChild ? "" : "none")
        }
      }
      destroy() {
        this.layer.destroy && this.layer.destroy(this.dom, this.view), this.dom.remove()
      }
    }
    const kO = uE.s.define();

    function rO(EE) {
      return [dm.define((mE => new YO(mE, EE))), kO.of(EE)]
    }
    const ZO = uE.s.define({
      combine: EE => (0, uE.T)(EE, {
        cursorBlinkRate: 1200,
        drawRangeCursor: !0,
        iosSelectionHandles: !0
      }, {
        cursorBlinkRate: (EE, mE) => Math.min(EE, mE),
        drawRangeCursor: (EE, mE) => EE || mE
      })
    });

    function dO() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [ZO.of(EE), tO, mp, Xp, Fm.of(!0)]
    }

    function aO(EE) {
      return EE.startState.facet(ZO) != EE.state.facet(ZO)
    }
    const tO = rO({
      above: !0,
      markers(EE) {
        let {
          state: mE
        } = EE, XE = mE.facet(ZO), OE = [];
        for (let pE of mE.selection.Dc) {
          let lE = pE == mE.selection.main;
          if (pE.empty || XE.drawRangeCursor && !(lE && HE.ios && XE.iosSelectionHandles)) {
            let mE = lE ? "cm-cursor cm-cursor-primary" : "cm-cursor cm-cursor-secondary",
              XE = pE.empty ? pE : uE.m.cursor(pE.head, pE.assoc);
            for (let uE of vO.forRange(EE, mE, XE)) OE.push(uE)
          }
        }
        return OE
      },
      update(EE, mE) {
        EE.transactions.some((EE => EE.selection)) && (mE.style.animationName = "cm-blink" == mE.style.animationName ? "cm-blink2" : "cm-blink");
        let XE = aO(EE);
        return XE && Ep(EE.state, mE), EE.docChanged || EE.selectionSet || XE
      },
      mount(EE, mE) {
        Ep(mE.state, EE)
      },
      class: "cm-cursorLayer"
    });

    function Ep(EE, mE) {
      mE.style.animationDuration = EE.facet(ZO).cursorBlinkRate + "ms"
    }
    const mp = rO({
        above: !1,
        markers(EE) {
          let mE = [],
            {
              main: XE,
              Dc: OE
            } = EE.state.selection;
          for (let uE of OE)
            if (!uE.empty)
              for (let XE of vO.forRange(EE, "cm-selectionBackground", uE)) mE.push(XE);
          if (HE.ios && !XE.empty && EE.state.facet(ZO).iosSelectionHandles) {
            for (let OE of vO.forRange(EE, "cm-selectionHandle cm-selectionHandle-start", uE.m.cursor(XE.from, 1))) mE.push(OE);
            for (let OE of vO.forRange(EE, "cm-selectionHandle cm-selectionHandle-end", uE.m.cursor(XE.to, 1))) mE.push(OE)
          }
          return mE
        },
        update: (EE, mE) => EE.docChanged || EE.selectionSet || EE.viewportChanged || aO(EE),
        class: "cm-selectionLayer"
      }),
      Xp = uE.x.highest(zO.theme({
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
      Op = uE.H.define({
        map: (EE, mE) => null == EE ? null : mE.mapPos(EE)
      }),
      pp = uE.I.define({
        create: () => null,
        update: (EE, mE) => (null != EE && (EE = mE.changes.mapPos(EE)), mE.effects.reduce(((EE, mE) => mE.is(Op) ? mE.value : EE), EE))
      }),
      lp = dm.fromClass(class {
        constructor(EE) {
          this.view = EE, this.cursor = null, this.measureReq = {
            read: this.readPos.bind(this),
            write: this.drawCursor.bind(this)
          }
        }
        update(EE) {
          var mE;
          let XE = EE.state.field(pp);
          null == XE ? null != this.cursor && (null === (mE = this.cursor) || void 0 === mE || mE.remove(), this.cursor = null) : (this.cursor || (this.cursor = this.view.scrollDOM.appendChild(document.createElement("div")), this.cursor.className = "cm-dropCursor"), (EE.startState.field(pp) != XE || EE.docChanged || EE.geometryChanged) && this.view.requestMeasure(this.measureReq))
        }
        readPos() {
          let {
            view: EE
          } = this, mE = EE.state.field(pp), XE = null != mE && EE.coordsAtPos(mE);
          if (!XE) return null;
          let uE = EE.scrollDOM.getBoundingClientRect();
          return {
            left: XE.left - uE.left + EE.scrollDOM.scrollLeft * EE.scaleX,
            top: XE.top - uE.top + EE.scrollDOM.scrollTop * EE.scaleY,
            height: XE.bottom - XE.top
          }
        }
        drawCursor(EE) {
          if (this.cursor) {
            let {
              scaleX: mE,
              scaleY: XE
            } = this.view;
            EE ? (this.cursor.style.left = EE.left / mE + "px", this.cursor.style.top = EE.top / XE + "px", this.cursor.style.height = EE.height / XE + "px") : this.cursor.style.left = "-100000px"
          }
        }
        destroy() {
          this.cursor && this.cursor.remove()
        }
        setDropPos(EE) {
          this.view.state.field(pp) != EE && this.view.dispatch({
            effects: Op.of(EE)
          })
        }
      }, {
        eventObservers: {
          dragover(EE) {
            this.setDropPos(this.view.posAtCoords({
              x: EE.clientX,
              y: EE.clientY
            }))
          },
          dragleave(EE) {
            EE.target != this.view.contentDOM && this.view.contentDOM.contains(EE.relatedTarget) || this.setDropPos(null)
          },
          dragend() {
            this.setDropPos(null)
          },
          drop() {
            this.setDropPos(null)
          }
        }
      });

    function Up() {
      return [pp, lp]
    }

    function Dp(EE, mE, XE, uE, OE) {
      mE.lastIndex = 0;
      for (let pE, lE = EE.iterRange(XE, uE), UE = XE; !lE.next().done; UE += lE.value.length)
        if (!lE.lineBreak)
          for (; pE = mE.exec(lE.value);) OE(UE + pE.index, pE)
    }
    class qp {
      constructor(EE) {
        const {
          regexp: mE,
          decoration: XE,
          decorate: uE,
          boundary: OE,
          maxLength: pE = 1e3
        } = EE;
        if (!mE.global) throw new RangeError("The regular expression given to MatchDecorator should have its 'g' flag set");
        if (this.regexp = mE, uE) this.addMatch = (EE, mE, XE, OE) => uE(OE, XE, XE + EE[0].length, EE, mE);
        else if ("function" == typeof XE) this.addMatch = (EE, mE, uE, OE) => {
          let pE = XE(EE, mE, uE);
          pE && OE(uE, uE + EE[0].length, pE)
        };
        else {
          if (!XE) throw new RangeError("Either 'decorate' or 'decoration' should be provided to MatchDecorator");
          this.addMatch = (EE, mE, uE, OE) => OE(uE, uE + EE[0].length, XE)
        }
        this.boundary = OE, this.maxLength = pE
      }
      createDeco(EE) {
        let mE = new uE.B,
          XE = mE.add.bind(mE);
        for (let {
            from: uE,
            to: OE
          }
          of
          function(EE, mE) {
            let XE = EE.PXE;
            if (1 == XE.length && XE[0].from == EE.viewport.from && XE[0].to == EE.viewport.to) return XE;
            let uE = [];
            for (let {
                from: OE,
                to: pE
              }
              of XE) OE = Math.max(EE.state.doc.lineAt(OE).from, OE - mE), pE = Math.min(EE.state.doc.lineAt(pE).to, pE + mE), uE.length && uE[uE.length - 1].to >= OE ? uE[uE.length - 1].to = pE : uE.push({
              from: OE,
              to: pE
            });
            return uE
          }(EE, this.maxLength)) Dp(EE.state.doc, this.regexp, uE, OE, ((mE, uE) => this.addMatch(uE, EE, mE, XE)));
        return mE.finish()
      }
      updateDeco(EE, mE) {
        let XE = 1e9,
          uE = -1;
        return EE.docChanged && EE.changes.iterChanges(((mE, OE, pE, lE) => {
          lE >= EE.view.viewport.from && pE <= EE.view.viewport.to && (XE = Math.min(pE, XE), uE = Math.max(lE, uE))
        })), EE.viewportMoved || uE - XE > 1e3 ? this.createDeco(EE.view) : uE > -1 ? this.updateRange(EE.view, mE.map(EE.changes), XE, uE) : mE
      }
      updateRange(EE, mE, XE, uE) {
        for (let OE of EE.PXE) {
          let pE = Math.max(OE.from, XE),
            lE = Math.min(OE.to, uE);
          if (lE >= pE) {
            let XE = EE.state.doc.lineAt(pE),
              uE = XE.to < lE ? EE.state.doc.lineAt(lE) : XE,
              UE = Math.max(OE.from, XE.from),
              DE = Math.min(OE.to, uE.to);
            if (this.boundary) {
              for (; pE > XE.from; pE--)
                if (this.boundary.test(XE.text[pE - 1 - XE.from])) {
                  UE = pE;
                  break
                } for (; lE < uE.to; lE++)
                if (this.boundary.test(uE.text[lE - uE.from])) {
                  DE = lE;
                  break
                }
            }
            let qE, CE = [],
              IE = (EE, mE, XE) => CE.push(XE.range(EE, mE));
            if (XE == uE)
              for (this.regexp.lastIndex = UE - XE.from;
                (qE = this.regexp.exec(XE.text)) && qE.index < DE - XE.from;) this.addMatch(qE, EE, qE.index + XE.from, IE);
            else Dp(EE.state.doc, this.regexp, UE, DE, ((mE, XE) => this.addMatch(XE, EE, mE, IE)));
            mE = mE.update({
              filterFrom: UE,
              filterTo: DE,
              filter: (EE, mE) => EE < UE || mE > DE,
              add: CE
            })
          }
        }
        return mE
      }
    }
    const Cp = null != /x/.unicode ? "gu" : "g",
      Ip = new RegExp("[\0-\b\n-\x1f\x7f-\x9f\xad\u061c\u200b\u200e\u200f\u2028\u2029\u202d\u202e\u2066\u2067\u2069\ufeff\ufff9-\ufffc]", Cp),
      cp = {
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
    let Lp = null;
    const Mp = uE.s.define({
      combine(EE) {
        let mE = (0, uE.T)(EE, {
          render: null,
          specialChars: Ip,
          addSpecialChars: null
        });
        return (mE.replaceTabs = ! function() {
          var EE;
          if (null == Lp && "undefined" != typeof document && document.body) {
            let mE = document.body.style;
            Lp = null != (null !== (EE = mE.tabSize) && void 0 !== EE ? EE : mE.MozTabSize)
          }
          return Lp || !1
        }()) && (mE.specialChars = new RegExp("\t|" + mE.specialChars.source, Cp)), mE.addSpecialChars && (mE.specialChars = new RegExp(mE.specialChars.source + "|" + mE.addSpecialChars.source, Cp)), mE
      }
    });

    function ep() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Mp.of(EE), Ap || (Ap = dm.fromClass(class {
        constructor(EE) {
          this.view = EE, this.DX = RE.none, this.decorationCache = Object.create(null), this.decorator = this.makeDecorator(EE.state.facet(Mp)), this.DX = this.decorator.createDeco(EE)
        }
        makeDecorator(EE) {
          return new qp({
            regexp: EE.specialChars,
            decoration: (mE, XE, OE) => {
              let {
                doc: pE
              } = XE.state, lE = (0, uE.Q)(mE[0], 0);
              if (9 == lE) {
                let EE = pE.lineAt(OE),
                  mE = XE.state.tabSize,
                  lE = (0, uE.U)(EE.text, mE, OE - EE.from);
                return RE.replace({
                  widget: new op((mE - lE % mE) * this.view.defaultCharacterWidth / this.view.scaleX)
                })
              }
              return this.decorationCache[lE] || (this.decorationCache[lE] = RE.replace({
                widget: new Pp(EE, lE)
              }))
            },
            boundary: EE.replaceTabs ? void 0 : /[^]/
          })
        }
        update(EE) {
          let mE = EE.state.facet(Mp);
          EE.startState.facet(Mp) != mE ? (this.decorator = this.makeDecorator(mE), this.DX = this.decorator.createDeco(EE.view)) : this.DX = this.decorator.updateDeco(EE, this.DX)
        }
      }, {
        DX: EE => EE.DX
      }))]
    }
    let Ap = null;
    class Pp extends iE {
      constructor(EE, mE) {
        super(), this.options = EE, this.code = mE
      }
      eq(EE) {
        return EE.code == this.code
      }
      toDOM(EE) {
        let mE = function(EE) {
            return EE >= 32 ? "\u2022" : 10 == EE ? "\u2424" : String.fromCharCode(9216 + EE)
          }(this.code),
          XE = EE.state.phrase("Control character") + " " + (cp[this.code] || "0x" + this.code.toString(16)),
          uE = this.options.render && this.options.render(this.code, XE, mE);
        if (uE) return uE;
        let OE = document.createElement("span");
        return OE.textContent = mE, OE.title = XE, OE.setAttribute("aria-label", XE), OE.className = "cm-specialChar", OE
      }
      ignoreEvent() {
        return !1
      }
    }
    class op extends iE {
      constructor(EE) {
        super(), this.width = EE
      }
      eq(EE) {
        return EE.width == this.width
      }
      toDOM() {
        let EE = document.createElement("span");
        return EE.textContent = "\t", EE.className = "cm-tab", EE.style.width = this.width + "px", EE
      }
      ignoreEvent() {
        return !1
      }
    }

    function Jp() {
      return yp
    }
    const Tp = RE.line({
        class: "cm-activeLine"
      }),
      yp = dm.fromClass(class {
        constructor(EE) {
          this.DX = this.getDeco(EE)
        }
        update(EE) {
          (EE.docChanged || EE.selectionSet) && (this.DX = this.getDeco(EE.view))
        }
        getDeco(EE) {
          let mE = -1,
            XE = [];
          for (let uE of EE.state.selection.Dc) {
            let OE = EE.lineBlockAt(uE.head);
            OE.from > mE && (XE.push(Tp.range(OE.from)), mE = OE.from)
          }
          return RE.set(XE)
        }
      }, {
        DX: EE => EE.DX
      });
    class bp extends iE {
      constructor(EE) {
        super(), this.content = EE
      }
      toDOM(EE) {
        let mE = document.createElement("span");
        return mE.className = "cm-placeholder", mE.style.pointerEvents = "none", mE.appendChild("string" == typeof this.content ? document.createTextNode(this.content) : "function" == typeof this.content ? this.content(EE) : this.content.cloneNode(!0)), mE.setAttribute("aria-hidden", "true"), mE
      }
      coordsAt(EE) {
        let mE = EE.firstChild ? GE(EE.firstChild) : [];
        if (!mE.length) return null;
        let XE = window.getComputedStyle(EE.parentNode),
          uE = rE(mE[0], "rtl" != XE.direction),
          OE = parseInt(XE.lineHeight);
        return uE.bottom - uE.top > 1.5 * OE ? {
          left: uE.left,
          right: uE.right,
          top: uE.top,
          bottom: uE.top + OE
        } : uE
      }
      ignoreEvent() {
        return !1
      }
    }

    function Hp(EE) {
      let mE = dm.fromClass(class {
        constructor(mE) {
          this.view = mE, this.placeholder = EE ? RE.set([RE.widget({
            widget: new bp(EE),
            side: 1
          }).range(0)]) : RE.none
        }
        get DX() {
          return this.view.state.doc.length ? RE.none : this.placeholder
        }
      }, {
        DX: EE => EE.DX
      });
      return "string" == typeof EE ? [mE, zO.contentAttributes.of({
        "aria-placeholder": EE
      })] : mE
    }
    const hp = 2e3;

    function jp(EE, mE) {
      let XE = EE.posAtCoords({
          x: mE.clientX,
          y: mE.clientY
        }, !1),
        OE = EE.state.doc.lineAt(XE),
        pE = XE - OE.from,
        lE = pE > hp ? -1 : pE == OE.length ? function(EE, mE) {
          let XE = EE.coordsAtPos(EE.viewport.from);
          return XE ? Math.round(Math.abs((XE.left - mE) / EE.defaultCharacterWidth)) : -1
        }(EE, mE.clientX) : (0, uE.U)(OE.text, EE.state.tabSize, XE - OE.from);
      return {
        line: OE.number,
        col: lE,
        off: pE
      }
    }

    function zp(EE, mE) {
      let XE = jp(EE, mE),
        OE = EE.state.selection;
      return XE ? {
        update(EE) {
          if (EE.docChanged) {
            let mE = EE.changes.mapPos(EE.startState.doc.line(XE.line).from),
              uE = EE.state.doc.lineAt(mE);
            XE = {
              line: uE.number,
              col: XE.col,
              off: Math.min(XE.off, uE.length)
            }, OE = OE.map(EE.changes)
          }
        },
        get(mE, pE, lE) {
          let UE = jp(EE, mE);
          if (!UE) return OE;
          let DE = function(EE, mE, XE) {
            let OE = Math.min(mE.line, XE.line),
              pE = Math.max(mE.line, XE.line),
              lE = [];
            if (mE.off > hp || XE.off > hp || mE.col < 0 || XE.col < 0) {
              let UE = Math.min(mE.off, XE.off),
                DE = Math.max(mE.off, XE.off);
              for (let mE = OE; mE <= pE; mE++) {
                let XE = EE.doc.line(mE);
                XE.length <= DE && lE.push(uE.m.range(XE.from + UE, XE.to + DE))
              }
            } else {
              let UE = Math.min(mE.col, XE.col),
                DE = Math.max(mE.col, XE.col);
              for (let mE = OE; mE <= pE; mE++) {
                let XE = EE.doc.line(mE),
                  OE = (0, uE.X)(XE.text, UE, EE.tabSize, !0);
                if (OE < 0) lE.push(uE.m.cursor(XE.to));
                else {
                  let mE = (0, uE.X)(XE.text, DE, EE.tabSize);
                  lE.push(uE.m.range(XE.from + OE, XE.from + mE))
                }
              }
            }
            return lE
          }(EE.state, XE, UE);
          return DE.length ? lE ? uE.m.create(DE.concat(OE.Dc)) : uE.m.create(DE) : OE
        }
      } : null
    }

    function Qp(EE) {
      let mE = (null === EE || void 0 === EE ? void 0 : EE.eventFilter) || (EE => EE.altKey && 0 == EE.button);
      return zO.mouseSelectionStyle.of(((EE, XE) => mE(XE) ? zp(EE, XE) : null))
    }
    const Sp = {
        Alt: [18, EE => !!EE.altKey],
        Control: [17, EE => !!EE.ctrlKey],
        Shift: [16, EE => !!EE.shiftKey],
        Meta: [91, EE => !!EE.metaKey]
      },
      ip = {
        style: "cursor: crosshair"
      };

    function sp() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {},
        [mE, XE] = Sp[EE.key || "Alt"],
        uE = dm.fromClass(class {
          constructor(EE) {
            this.view = EE, this.isDown = !1
          }
          set(EE) {
            this.isDown != EE && (this.isDown = EE, this.view.update([]))
          }
        }, {
          eventObservers: {
            keydown(EE) {
              this.set(EE.keyCode == mE || XE(EE))
            },
            keyup(EE) {
              EE.keyCode != mE && XE(EE) || this.set(!1)
            },
            mousemove(EE) {
              this.set(XE(EE))
            }
          }
        });
      return [uE, zO.contentAttributes.of((EE => {
        var mE;
        return (null === (mE = EE.plugin(uE)) || void 0 === mE ? void 0 : mE.isDown) ? ip : null
      }))]
    }
    const Rp = "-10000px";
    class Bp {
      constructor(EE, mE, XE, uE) {
        this.facet = mE, this.createTooltipView = XE, this.removeTooltipView = uE, this.input = EE.state.facet(mE), this.tooltips = this.input.filter((EE => EE));
        let OE = null;
        this.tooltipViews = this.tooltips.map((EE => OE = XE(EE, OE)))
      }
      update(EE, mE) {
        var XE;
        let uE = EE.state.facet(this.facet),
          OE = uE.filter((EE => EE));
        if (uE === this.input) {
          for (let mE of this.tooltipViews) mE.update && mE.update(EE);
          return !1
        }
        let pE = [],
          lE = mE ? [] : null;
        for (let UE = 0; UE < OE.length; UE++) {
          let XE = OE[UE],
            uE = -1;
          if (XE) {
            for (let EE = 0; EE < this.tooltips.length; EE++) {
              let mE = this.tooltips[EE];
              mE && mE.create == XE.create && (uE = EE)
            }
            if (uE < 0) pE[UE] = this.createTooltipView(XE, UE ? pE[UE - 1] : null), lE && (lE[UE] = !!XE.above);
            else {
              let XE = pE[UE] = this.tooltipViews[uE];
              lE && (lE[UE] = mE[uE]), XE.update && XE.update(EE)
            }
          }
        }
        for (let UE of this.tooltipViews) pE.indexOf(UE) < 0 && (this.removeTooltipView(UE), null === (XE = UE.destroy) || void 0 === XE || XE.call(UE));
        return mE && (lE.forEach(((EE, XE) => mE[XE] = EE)), mE.length = lE.length), this.input = uE, this.tooltips = OE, this.tooltipViews = pE, !0
      }
    }

    function fp(EE) {
      let mE = EE.dom.ownerDocument.documentElement;
      return {
        top: 0,
        left: 0,
        bottom: mE.clientHeight,
        right: mE.clientWidth
      }
    }
    const Kp = uE.s.define({
        combine: EE => {
          var mE, XE, uE;
          return {
            position: HE.ios ? "absolute" : (null === (mE = EE.find((EE => EE.position))) || void 0 === mE ? void 0 : mE.position) || "fixed",
            parent: (null === (XE = EE.find((EE => EE.parent))) || void 0 === XE ? void 0 : XE.parent) || null,
            tooltipSpace: (null === (uE = EE.find((EE => EE.tooltipSpace))) || void 0 === uE ? void 0 : uE.tooltipSpace) || fp
          }
        }
      }),
      gp = new WeakMap,
      Wp = dm.fromClass(class {
        constructor(EE) {
          this.view = EE, this.above = [], this.inView = !0, this.madeAbsolute = !1, this.lastTransaction = 0, this.measureTimeout = -1;
          let mE = EE.state.facet(Kp);
          this.position = mE.position, this.parent = mE.parent, this.classes = EE.themeClasses, this.createContainer(), this.measureReq = {
            read: this.readMeasure.bind(this),
            write: this.writeMeasure.bind(this),
            key: this
          }, this.resizeObserver = "function" == typeof ResizeObserver ? new ResizeObserver((() => this.measureSoon())) : null, this.manager = new Bp(EE, wp, ((EE, mE) => this.createTooltip(EE, mE)), (EE => {
            this.resizeObserver && this.resizeObserver.unobserve(EE.dom), EE.dom.remove()
          })), this.above = this.manager.tooltips.map((EE => !!EE.above)), this.intersectionObserver = "function" == typeof IntersectionObserver ? new IntersectionObserver((EE => {
            Date.now() > this.lastTransaction - 50 && EE.length > 0 && EE[EE.length - 1].intersectionRatio < 1 && this.measureSoon()
          }), {
            threshold: [1]
          }) : null, this.observeIntersection(), EE.win.addEventListener("resize", this.measureSoon = this.measureSoon.bind(this)), this.maybeMeasure()
        }
        createContainer() {
          this.parent ? (this.container = document.createElement("div"), this.container.style.position = "relative", this.container.className = this.view.themeClasses, this.parent.appendChild(this.container)) : this.container = this.view.dom
        }
        observeIntersection() {
          if (this.intersectionObserver) {
            this.intersectionObserver.disconnect();
            for (let EE of this.manager.tooltipViews) this.intersectionObserver.observe(EE.dom)
          }
        }
        measureSoon() {
          this.measureTimeout < 0 && (this.measureTimeout = setTimeout((() => {
            this.measureTimeout = -1, this.maybeMeasure()
          }), 50))
        }
        update(EE) {
          EE.transactions.length && (this.lastTransaction = Date.now());
          let mE = this.manager.update(EE, this.above);
          mE && this.observeIntersection();
          let XE = mE || EE.geometryChanged,
            uE = EE.state.facet(Kp);
          if (uE.position != this.position && !this.madeAbsolute) {
            this.position = uE.position;
            for (let EE of this.manager.tooltipViews) EE.dom.style.position = this.position;
            XE = !0
          }
          if (uE.parent != this.parent) {
            this.parent && this.container.remove(), this.parent = uE.parent, this.createContainer();
            for (let EE of this.manager.tooltipViews) this.container.appendChild(EE.dom);
            XE = !0
          } else this.parent && this.view.themeClasses != this.classes && (this.classes = this.container.className = this.view.themeClasses);
          XE && this.maybeMeasure()
        }
        createTooltip(EE, mE) {
          let XE = EE.create(this.view),
            uE = mE ? mE.dom : null;
          if (XE.dom.classList.add("cm-tooltip"), EE.arrow && !XE.dom.querySelector(".cm-tooltip > .cm-tooltip-arrow")) {
            let EE = document.createElement("div");
            EE.className = "cm-tooltip-arrow", XE.dom.appendChild(EE)
          }
          return XE.dom.style.position = this.position, XE.dom.style.top = Rp, XE.dom.style.left = "0px", this.container.insertBefore(XE.dom, uE), XE.mount && XE.mount(this.view), this.resizeObserver && this.resizeObserver.observe(XE.dom), XE
        }
        destroy() {
          var EE, mE, XE;
          this.view.win.removeEventListener("resize", this.measureSoon);
          for (let uE of this.manager.tooltipViews) uE.dom.remove(), null === (EE = uE.destroy) || void 0 === EE || EE.call(uE);
          this.parent && this.container.remove(), null === (mE = this.resizeObserver) || void 0 === mE || mE.disconnect(), null === (XE = this.intersectionObserver) || void 0 === XE || XE.disconnect(), clearTimeout(this.measureTimeout)
        }
        readMeasure() {
          let EE = 1,
            mE = 1,
            XE = !1;
          if ("fixed" == this.position && this.manager.tooltipViews.length) {
            let {
              dom: EE
            } = this.manager.tooltipViews[0];
            if (HE.safari) {
              let mE = EE.getBoundingClientRect();
              XE = Math.abs(mE.top + 1e4) > 1 || Math.abs(mE.left) > 1
            } else XE = !!EE.offsetParent && EE.offsetParent != this.container.ownerDocument.body
          }
          if (XE || "absolute" == this.position)
            if (this.parent) {
              let XE = this.parent.getBoundingClientRect();
              XE.width && XE.height && (EE = XE.width / this.parent.offsetWidth, mE = XE.height / this.parent.offsetHeight)
            } else({
              scaleX: EE,
              scaleY: mE
            } = this.view.viewState);
          let uE = this.view.scrollDOM.getBoundingClientRect(),
            OE = DX(this.view);
          return {
            visible: {
              left: uE.left + OE.left,
              top: uE.top + OE.top,
              right: uE.right - OE.right,
              bottom: uE.bottom - OE.bottom
            },
            parent: this.parent ? this.container.getBoundingClientRect() : this.view.dom.getBoundingClientRect(),
            pos: this.manager.tooltips.map(((EE, mE) => {
              let XE = this.manager.tooltipViews[mE];
              return XE.getCoords ? XE.getCoords(EE.pos) : this.view.coordsAtPos(EE.pos)
            })),
            size: this.manager.tooltipViews.map((EE => {
              let {
                dom: mE
              } = EE;
              return mE.getBoundingClientRect()
            })),
            space: this.view.state.facet(Kp).tooltipSpace(this.view),
            scaleX: EE,
            scaleY: mE,
            makeAbsolute: XE
          }
        }
        writeMeasure(EE) {
          var mE;
          if (EE.makeAbsolute) {
            this.madeAbsolute = !0, this.position = "absolute";
            for (let EE of this.manager.tooltipViews) EE.dom.style.position = "absolute"
          }
          let {
            visible: XE,
            space: uE,
            scaleX: OE,
            scaleY: pE
          } = EE, lE = [];
          for (let UE = 0; UE < this.manager.tooltips.length; UE++) {
            let DE = this.manager.tooltips[UE],
              qE = this.manager.tooltipViews[UE],
              {
                dom: CE
              } = qE,
              IE = EE.pos[UE],
              cE = EE.size[UE];
            if (!IE || !1 !== DE.clip && (IE.bottom <= Math.max(XE.top, uE.top) || IE.top >= Math.min(XE.bottom, uE.bottom) || IE.right < Math.max(XE.left, uE.left) - .1 || IE.left > Math.min(XE.right, uE.right) + .1)) {
              CE.style.top = Rp;
              continue
            }
            let LE = DE.arrow ? qE.dom.querySelector(".cm-tooltip-arrow") : null,
              ME = LE ? 7 : 0,
              eE = cE.right - cE.left,
              AE = null !== (mE = gp.get(qE)) && void 0 !== mE ? mE : cE.bottom - cE.top,
              PE = qE.offset || Fp,
              oE = this.view.textDirection == qm.LTR,
              JE = cE.width > uE.right - uE.left ? oE ? uE.left : uE.right - cE.width : oE ? Math.max(uE.left, Math.min(IE.left - (LE ? 14 : 0) + PE.x, uE.right - eE)) : Math.min(Math.max(uE.left, IE.left - eE + (LE ? 14 : 0) - PE.x), uE.right - eE),
              TE = this.above[UE];
            !DE.strictSide && (TE ? IE.top - AE - ME - PE.y < uE.top : IE.bottom + AE + ME + PE.y > uE.bottom) && TE == uE.bottom - IE.bottom > IE.top - uE.top && (TE = this.above[UE] = !TE);
            let yE = (TE ? IE.top - uE.top : uE.bottom - IE.bottom) - ME;
            if (yE < AE && !1 !== qE.resize) {
              if (yE < this.view.defaultLineHeight) {
                CE.style.top = Rp;
                continue
              }
              gp.set(qE, AE), CE.style.height = (AE = yE) / pE + "px"
            } else CE.style.height && (CE.style.height = "");
            let bE = TE ? IE.top - AE - ME - PE.y : IE.bottom + ME + PE.y,
              HE = JE + eE;
            if (!0 !== qE.overlap)
              for (let EE of lE) EE.left < HE && EE.right > JE && EE.top < bE + AE && EE.bottom > bE && (bE = TE ? EE.top - AE - 2 - ME : EE.bottom + ME + 2);
            if ("absolute" == this.position ? (CE.style.top = (bE - EE.parent.top) / pE + "px", xp(CE, (JE - EE.parent.left) / OE)) : (CE.style.top = bE / pE + "px", xp(CE, JE / OE)), LE) {
              let EE = IE.left + (oE ? PE.x : -PE.x) - (JE + 14 - 7);
              LE.style.left = EE / OE + "px"
            }!0 !== qE.overlap && lE.push({
              left: JE,
              top: bE,
              right: HE,
              bottom: bE + AE
            }), CE.classList.toggle("cm-tooltip-above", TE), CE.classList.toggle("cm-tooltip-below", !TE), qE.positioned && qE.positioned(EE.space)
          }
        }
        maybeMeasure() {
          if (this.manager.tooltips.length && (this.view.inView && this.view.requestMeasure(this.measureReq), this.inView != this.view.inView && (this.inView = this.view.inView, !this.inView)))
            for (let EE of this.manager.tooltipViews) EE.dom.style.top = Rp
        }
      }, {
        eventObservers: {
          scroll() {
            this.maybeMeasure()
          }
        }
      });

    function xp(EE, mE) {
      let XE = parseInt(EE.style.left, 10);
      (isNaN(XE) || Math.abs(mE - XE) > 1) && (EE.style.left = mE + "px")
    }
    const Np = zO.baseTheme({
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
      Fp = {
        x: 0,
        y: 0
      },
      wp = uE.s.define({
        enables: [Wp, Np]
      }),
      Gp = uE.s.define({
        combine: EE => EE.reduce(((EE, mE) => EE.concat(mE)), [])
      });
    class vp {
      static create(EE) {
        return new vp(EE)
      }
      constructor(EE) {
        this.view = EE, this.mounted = !1, this.dom = document.createElement("div"), this.dom.classList.add("cm-tooltip-hover"), this.manager = new Bp(EE, Gp, ((EE, mE) => this.createHostedView(EE, mE)), (EE => EE.dom.remove()))
      }
      createHostedView(EE, mE) {
        let XE = EE.create(this.view);
        return XE.dom.classList.add("cm-tooltip-section"), this.dom.insertBefore(XE.dom, mE ? mE.dom.nextSibling : this.dom.firstChild), this.mounted && XE.mount && XE.mount(this.view), XE
      }
      mount(EE) {
        for (let mE of this.manager.tooltipViews) mE.mount && mE.mount(EE);
        this.mounted = !0
      }
      positioned(EE) {
        for (let mE of this.manager.tooltipViews) mE.positioned && mE.positioned(EE)
      }
      update(EE) {
        this.manager.update(EE)
      }
      destroy() {
        var EE;
        for (let mE of this.manager.tooltipViews) null === (EE = mE.destroy) || void 0 === EE || EE.call(mE)
      }
      passProp(EE) {
        let mE;
        for (let XE of this.manager.tooltipViews) {
          let uE = XE[EE];
          if (void 0 !== uE)
            if (void 0 === mE) mE = uE;
            else if (mE !== uE) return
        }
        return mE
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
    const np = wp.compute([Gp], (EE => {
      let mE = EE.facet(Gp);
      return 0 === mE.length ? null : {
        pos: Math.min(...mE.map((EE => EE.pos))),
        end: Math.max(...mE.map((EE => {
          var mE;
          return null !== (mE = EE.end) && void 0 !== mE ? mE : EE.pos
        }))),
        create: vp.create,
        above: mE[0].above,
        arrow: mE.some((EE => EE.arrow))
      }
    }));
    class Vp {
      constructor(EE, mE, XE, uE, OE) {
        this.view = EE, this.source = mE, this.field = XE, this.setHover = uE, this.hoverTime = OE, this.hoverTimeout = -1, this.restartTimeout = -1, this.pending = null, this.lastMove = {
          x: 0,
          y: 0,
          target: EE.dom,
          time: 0
        }, this.checkHover = this.checkHover.bind(this), EE.dom.addEventListener("mouseleave", this.mouseleave = this.mouseleave.bind(this)), EE.dom.addEventListener("mousemove", this.mousemove = this.mousemove.bind(this))
      }
      update() {
        this.pending && (this.pending = null, clearTimeout(this.restartTimeout), this.restartTimeout = setTimeout((() => this.startHover()), 20))
      }
      get active() {
        return this.view.state.field(this.field)
      }
      checkHover() {
        if (this.hoverTimeout = -1, this.active.length) return;
        let EE = Date.now() - this.lastMove.time;
        EE < this.hoverTime ? this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime - EE) : this.startHover()
      }
      startHover() {
        clearTimeout(this.restartTimeout);
        let {
          view: EE,
          lastMove: mE
        } = this, XE = EE.docView.tile.nearest(mE.target);
        if (!XE) return;
        let uE, OE = 1;
        if (XE.isWidget()) uE = XE.posAtStart;
        else {
          if (uE = EE.posAtCoords(mE), null == uE) return;
          let XE = EE.coordsAtPos(uE);
          if (!XE || mE.y < XE.top || mE.y > XE.bottom || mE.x < XE.left - EE.defaultCharacterWidth || mE.x > XE.right + EE.defaultCharacterWidth) return;
          let pE = EE.bidiSpans(EE.state.doc.lineAt(uE)).find((EE => EE.from <= uE && EE.to >= uE)),
            lE = pE && pE.dir == qm.RTL ? -1 : 1;
          OE = mE.x < XE.left ? -lE : lE
        }
        let pE = this.source(EE, uE, OE);
        if (null === pE || void 0 === pE ? void 0 : pE.then) {
          let mE = this.pending = {
            pos: uE
          };
          pE.then((XE => {
            this.pending == mE && (this.pending = null, !XE || Array.isArray(XE) && !XE.length || EE.dispatch({
              effects: this.setHover.of(Array.isArray(XE) ? XE : [XE])
            }))
          }), (mE => Ym(EE.state, mE, "hover tooltip")))
        } else !pE || Array.isArray(pE) && !pE.length || EE.dispatch({
          effects: this.setHover.of(Array.isArray(pE) ? pE : [pE])
        })
      }
      get tooltip() {
        let EE = this.view.plugin(Wp),
          mE = EE ? EE.manager.tooltips.findIndex((EE => EE.create == vp.create)) : -1;
        return mE > -1 ? EE.manager.tooltipViews[mE] : null
      }
      mousemove(EE) {
        var mE, XE;
        this.lastMove = {
          x: EE.clientX,
          y: EE.clientY,
          target: EE.target,
          time: Date.now()
        }, this.hoverTimeout < 0 && (this.hoverTimeout = setTimeout(this.checkHover, this.hoverTime));
        let {
          active: uE,
          tooltip: OE
        } = this;
        if (uE.length && OE && ! function(EE, mE) {
            let XE, {
              left: uE,
              right: OE,
              top: pE,
              bottom: lE
            } = EE.getBoundingClientRect();
            if (XE = EE.querySelector(".cm-tooltip-arrow")) {
              let EE = XE.getBoundingClientRect();
              pE = Math.min(EE.top, pE), lE = Math.max(EE.bottom, lE)
            }
            return mE.clientX >= uE - Yp && mE.clientX <= OE + Yp && mE.clientY >= pE - Yp && mE.clientY <= lE + Yp
          }(OE.dom, EE) || this.pending) {
          let {
            pos: OE
          } = uE[0] || this.pending, pE = null !== (XE = null === (mE = uE[0]) || void 0 === mE ? void 0 : mE.end) && void 0 !== XE ? XE : OE;
          (OE == pE ? this.view.posAtCoords(this.lastMove) == OE : function(EE, mE, XE, uE, OE) {
            let pE = EE.scrollDOM.getBoundingClientRect(),
              lE = EE.documentTop + EE.documentPadding.top + EE.contentHeight;
            if (pE.left > uE || pE.right < uE || pE.top > OE || Math.min(pE.bottom, lE) < OE) return !1;
            let UE = EE.posAtCoords({
              x: uE,
              y: OE
            }, !1);
            return UE >= mE && UE <= XE
          }(this.view, OE, pE, EE.clientX, EE.clientY)) || (this.view.dispatch({
            effects: this.setHover.of([])
          }), this.pending = null)
        }
      }
      mouseleave(EE) {
        clearTimeout(this.hoverTimeout), this.hoverTimeout = -1;
        let {
          active: mE
        } = this;
        if (mE.length) {
          let {
            tooltip: mE
          } = this;
          mE && mE.dom.contains(EE.relatedTarget) ? this.watchTooltipLeave(mE.dom) : this.view.dispatch({
            effects: this.setHover.of([])
          })
        }
      }
      watchTooltipLeave(EE) {
        let mE = XE => {
          EE.removeEventListener("mouseleave", mE), this.active.length && !this.view.dom.contains(XE.relatedTarget) && this.view.dispatch({
            effects: this.setHover.of([])
          })
        };
        EE.addEventListener("mouseleave", mE)
      }
      destroy() {
        clearTimeout(this.hoverTimeout), clearTimeout(this.restartTimeout), this.view.dom.removeEventListener("mouseleave", this.mouseleave), this.view.dom.removeEventListener("mousemove", this.mousemove)
      }
    }
    const Yp = 4;

    function kp(EE) {
      let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : {},
        XE = uE.H.define(),
        OE = uE.I.define({
          create: () => [],
          update(EE, OE) {
            if (EE.length && (mE.hideOnChange && (OE.docChanged || OE.selection) ? EE = [] : mE.hideOn && (EE = EE.filter((EE => !mE.hideOn(OE, EE)))), OE.docChanged)) {
              let mE = [];
              for (let XE of EE) {
                let EE = OE.changes.mapPos(XE.pos, -1, uE.v.TrackDel);
                if (null != EE) {
                  let uE = Object.assign(Object.create(null), XE);
                  uE.pos = EE, null != uE.end && (uE.end = OE.changes.mapPos(uE.end)), mE.push(uE)
                }
              }
              EE = mE
            }
            for (let mE of OE.effects) mE.is(XE) && (EE = mE.value), mE.is(Zp) && (EE = []);
            return EE
          },
          provide: EE => Gp.from(EE)
        });
      return {
        active: OE,
        extension: [OE, dm.define((uE => new Vp(uE, EE, OE, XE, mE.hoverTime || 300))), np]
      }
    }

    function rp(EE, mE) {
      let XE = EE.plugin(Wp);
      if (!XE) return null;
      let uE = XE.manager.tooltips.indexOf(mE);
      return uE < 0 ? null : XE.manager.tooltipViews[uE]
    }
    const Zp = uE.H.define();
    const dp = uE.s.define({
      combine(EE) {
        let mE, XE;
        for (let uE of EE) mE = mE || uE.topContainer, XE = XE || uE.bottomContainer;
        return {
          topContainer: mE,
          bottomContainer: XE
        }
      }
    });

    function ap(EE, mE) {
      let XE = EE.plugin(tp),
        uE = XE ? XE.specs.indexOf(mE) : -1;
      return uE > -1 ? XE.panels[uE] : null
    }
    const tp = dm.fromClass(class {
      constructor(EE) {
        this.input = EE.state.facet(Xl), this.specs = this.input.filter((EE => EE)), this.panels = this.specs.map((mE => mE(EE)));
        let mE = EE.state.facet(dp);
        this.top = new El(EE, !0, mE.topContainer), this.bottom = new El(EE, !1, mE.bottomContainer), this.top.sync(this.panels.filter((EE => EE.top))), this.bottom.sync(this.panels.filter((EE => !EE.top)));
        for (let XE of this.panels) XE.dom.classList.add("cm-panel"), XE.mount && XE.mount()
      }
      update(EE) {
        let mE = EE.state.facet(dp);
        this.top.container != mE.topContainer && (this.top.sync([]), this.top = new El(EE.view, !0, mE.topContainer)), this.bottom.container != mE.bottomContainer && (this.bottom.sync([]), this.bottom = new El(EE.view, !1, mE.bottomContainer)), this.top.syncClasses(), this.bottom.syncClasses();
        let XE = EE.state.facet(Xl);
        if (XE != this.input) {
          let mE = XE.filter((EE => EE)),
            uE = [],
            OE = [],
            pE = [],
            lE = [];
          for (let XE of mE) {
            let mE, UE = this.specs.indexOf(XE);
            UE < 0 ? (mE = XE(EE.view), lE.push(mE)) : (mE = this.panels[UE], mE.update && mE.update(EE)), uE.push(mE), (mE.top ? OE : pE).push(mE)
          }
          this.specs = mE, this.panels = uE, this.top.sync(OE), this.bottom.sync(pE);
          for (let EE of lE) EE.dom.classList.add("cm-panel"), EE.mount && EE.mount()
        } else
          for (let uE of this.panels) uE.update && uE.update(EE)
      }
      destroy() {
        this.top.sync([]), this.bottom.sync([])
      }
    }, {
      provide: EE => zO.scrollMargins.of((mE => {
        let XE = mE.plugin(EE);
        return XE && {
          top: XE.top.scrollMargin(),
          bottom: XE.bottom.scrollMargin()
        }
      }))
    });
    class El {
      constructor(EE, mE, XE) {
        this.view = EE, this.top = mE, this.container = XE, this.dom = void 0, this.classes = "", this.panels = [], this.syncClasses()
      }
      sync(EE) {
        for (let mE of this.panels) mE.destroy && EE.indexOf(mE) < 0 && mE.destroy();
        this.panels = EE, this.syncDOM()
      }
      syncDOM() {
        if (0 == this.panels.length) return void(this.dom && (this.dom.remove(), this.dom = void 0));
        if (!this.dom) {
          this.dom = document.createElement("div"), this.dom.className = this.top ? "cm-panels cm-panels-top" : "cm-panels cm-panels-bottom", this.dom.style[this.top ? "top" : "bottom"] = "0";
          let EE = this.container || this.view.dom;
          EE.insertBefore(this.dom, this.top ? EE.firstChild : null)
        }
        let EE = this.dom.firstChild;
        for (let mE of this.panels)
          if (mE.dom.parentNode == this.dom) {
            for (; EE != mE.dom;) EE = ml(EE);
            EE = EE.nextSibling
          } else this.dom.insertBefore(mE.dom, EE);
        for (; EE;) EE = ml(EE)
      }
      scrollMargin() {
        return !this.dom || this.container ? 0 : Math.max(0, this.top ? this.dom.getBoundingClientRect().bottom - Math.max(0, this.view.scrollDOM.getBoundingClientRect().top) : Math.min(innerHeight, this.view.scrollDOM.getBoundingClientRect().bottom) - this.dom.getBoundingClientRect().top)
      }
      syncClasses() {
        if (this.container && this.classes != this.view.themeClasses) {
          for (let EE of this.classes.split(" ")) EE && this.container.classList.remove(EE);
          for (let EE of (this.classes = this.view.themeClasses).split(" ")) EE && this.container.classList.add(EE)
        }
      }
    }

    function ml(EE) {
      let mE = EE.nextSibling;
      return EE.remove(), mE
    }
    const Xl = uE.s.define({
      enables: tp
    });

    function ul(EE, mE) {
      let XE, OE = new Promise((EE => XE = EE)),
        pE = EE => function(EE, mE, XE) {
          let uE = mE.content ? mE.content(EE, (() => lE(null))) : null;
          if (!uE) {
            if (uE = (0, IE.b)("form"), mE.input) {
              let EE = (0, IE.b)("input", mE.input);
              /^(text|password|number|email|tel|url)$/.test(EE.type) && EE.classList.add("cm-textfield"), EE.name || (EE.name = "input"), uE.appendChild((0, IE.b)("label", (mE.label || "") + ": ", EE))
            } else uE.appendChild(document.createTextNode(mE.label || ""));
            uE.appendChild(document.createTextNode(" ")), uE.appendChild((0, IE.b)("button", {
              class: "cm-button",
              type: "submit"
            }, mE.submitLabel || "OK"))
          }
          let OE = "FORM" == uE.nodeName ? [uE] : uE.querySelectorAll("form");
          for (let UE = 0; UE < OE.length; UE++) {
            let EE = OE[UE];
            EE.addEventListener("keydown", (mE => {
              27 == mE.keyCode ? (mE.preventDefault(), lE(null)) : 13 == mE.keyCode && (mE.preventDefault(), lE(EE))
            })), EE.addEventListener("submit", (mE => {
              mE.preventDefault(), lE(EE)
            }))
          }
          let pE = (0, IE.b)("div", uE, (0, IE.b)("button", {
            onclick: () => lE(null),
            "aria-label": EE.state.phrase("close"),
            class: "cm-dialog-close",
            type: "button"
          }, ["\xd7"]));
          mE.class && (pE.className = mE.class);

          function lE(mE) {
            pE.contains(pE.ownerDocument.activeElement) && EE.focus(), XE(mE)
          }
          return pE.classList.add("cm-dialog"), {
            dom: pE,
            top: mE.top,
            mount: () => {
              if (mE.focus) {
                let EE;
                EE = "string" == typeof mE.focus ? uE.querySelector(mE.focus) : uE.querySelector("input") || uE.querySelector("button"), EE && "select" in EE ? EE.select() : EE && "focus" in EE && EE.focus()
              }
            }
          }
        }(EE, mE, XE);
      EE.state.field(Ol, !1) ? EE.dispatch({
        effects: pl.of(pE)
      }) : EE.dispatch({
        effects: uE.H.appendConfig.of(Ol.init((() => [pE])))
      });
      let lE = ll.of(pE);
      return {
        close: lE,
        result: OE.then((mE => ((EE.win.queueMicrotask || (mE => EE.win.setTimeout(mE, 10)))((() => {
          EE.state.field(Ol).indexOf(pE) > -1 && EE.dispatch({
            effects: lE
          })
        })), mE)))
      }
    }
    const Ol = uE.I.define({
        create: () => [],
        update(EE, mE) {
          for (let XE of mE.effects) XE.is(pl) ? EE = [XE.value].concat(EE) : XE.is(ll) && (EE = EE.filter((EE => EE != XE.value)));
          return EE
        },
        provide: EE => Xl.computeN([EE], (mE => mE.field(EE)))
      }),
      pl = uE.H.define(),
      ll = uE.H.define();
    class Ul extends uE.F {
      compare(EE) {
        return this == EE || this.constructor == EE.constructor && this.eq(EE)
      }
      eq(EE) {
        return !1
      }
      destroy(EE) {}
    }
    Ul.prototype.elementClass = "", Ul.prototype.toDOM = void 0, Ul.prototype.mapMode = uE.v.TrackBefore, Ul.prototype.startSide = Ul.prototype.endSide = -1, Ul.prototype.point = !0;
    const Dl = uE.s.define(),
      ql = uE.s.define(),
      Cl = {
        class: "",
        renderEmptyElements: !1,
        elementStyle: "",
        markers: () => uE.E.empty,
        lineMarker: () => null,
        widgetMarker: () => null,
        lineMarkerChange: null,
        initialSpacer: null,
        updateSpacer: null,
        domEventHandlers: {},
        side: "before"
      },
      Il = uE.s.define();

    function cl(EE) {
      return [Ml(), Il.of({
        ...Cl,
        ...EE
      })]
    }
    const Ll = uE.s.define({
      combine: EE => EE.some((EE => EE))
    });

    function Ml(EE) {
      let mE = [el];
      return EE && !1 === EE.fixed && mE.push(Ll.of(!0)), mE
    }
    const el = dm.fromClass(class {
      constructor(EE) {
        this.view = EE, this.domAfter = null, this.prevViewport = EE.viewport, this.dom = document.createElement("div"), this.dom.className = "cm-gutters cm-gutters-before", this.dom.setAttribute("aria-hidden", "true"), this.dom.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.gutters = EE.state.facet(Il).map((mE => new Jl(EE, mE))), this.fixed = !EE.state.facet(Ll);
        for (let mE of this.gutters) "after" == mE.config.side ? this.getDOMAfter().appendChild(mE.dom) : this.dom.appendChild(mE.dom);
        this.fixed && (this.dom.style.position = "sticky"), this.syncGutters(!1), EE.scrollDOM.insertBefore(this.dom, EE.contentDOM)
      }
      getDOMAfter() {
        return this.domAfter || (this.domAfter = document.createElement("div"), this.domAfter.className = "cm-gutters cm-gutters-after", this.domAfter.setAttribute("aria-hidden", "true"), this.domAfter.style.minHeight = this.view.contentHeight / this.view.scaleY + "px", this.domAfter.style.position = this.fixed ? "sticky" : "", this.view.scrollDOM.appendChild(this.domAfter)), this.domAfter
      }
      update(EE) {
        if (this.updateGutters(EE)) {
          let mE = this.prevViewport,
            XE = EE.view.viewport,
            uE = Math.min(mE.to, XE.to) - Math.max(mE.from, XE.from);
          this.syncGutters(uE < .8 * (XE.to - XE.from))
        }
        if (EE.geometryChanged) {
          let EE = this.view.contentHeight / this.view.scaleY + "px";
          this.dom.style.minHeight = EE, this.domAfter && (this.domAfter.style.minHeight = EE)
        }
        this.view.state.facet(Ll) != !this.fixed && (this.fixed = !this.fixed, this.dom.style.position = this.fixed ? "sticky" : "", this.domAfter && (this.domAfter.style.position = this.fixed ? "sticky" : "")), this.prevViewport = EE.view.viewport
      }
      syncGutters(EE) {
        let mE = this.dom.nextSibling;
        EE && (this.dom.remove(), this.domAfter && this.domAfter.remove());
        let XE = uE.E.iter(this.view.state.facet(Dl), this.view.viewport.from),
          OE = [],
          pE = this.gutters.map((EE => new ol(EE, this.view.viewport, -this.view.documentPadding.top)));
        for (let uE of this.view.viewportLineBlocks)
          if (OE.length && (OE = []), Array.isArray(uE.type)) {
            let EE = !0;
            for (let mE of uE.type)
              if (mE.type == sE.Text && EE) {
                Pl(XE, OE, mE.from);
                for (let EE of pE) EE.line(this.view, mE, OE);
                EE = !1
              } else if (mE.widget)
              for (let EE of pE) EE.widget(this.view, mE)
          } else if (uE.type == sE.Text) {
          Pl(XE, OE, uE.from);
          for (let EE of pE) EE.line(this.view, uE, OE)
        } else if (uE.widget)
          for (let EE of pE) EE.widget(this.view, uE);
        for (let uE of pE) uE.finish();
        EE && (this.view.scrollDOM.insertBefore(this.dom, mE), this.domAfter && this.view.scrollDOM.appendChild(this.domAfter))
      }
      updateGutters(EE) {
        let mE = EE.startState.facet(Il),
          XE = EE.state.facet(Il),
          OE = EE.docChanged || EE.heightChanged || EE.viewportChanged || !uE.E.eq(EE.startState.facet(Dl), EE.state.facet(Dl), EE.view.viewport.from, EE.view.viewport.to);
        if (mE == XE)
          for (let uE of this.gutters) uE.update(EE) && (OE = !0);
        else {
          OE = !0;
          let uE = [];
          for (let OE of XE) {
            let XE = mE.indexOf(OE);
            XE < 0 ? uE.push(new Jl(this.view, OE)) : (this.gutters[XE].update(EE), uE.push(this.gutters[XE]))
          }
          for (let EE of this.gutters) EE.dom.remove(), uE.indexOf(EE) < 0 && EE.destroy();
          for (let EE of uE) "after" == EE.config.side ? this.getDOMAfter().appendChild(EE.dom) : this.dom.appendChild(EE.dom);
          this.gutters = uE
        }
        return OE
      }
      destroy() {
        for (let EE of this.gutters) EE.destroy();
        this.dom.remove(), this.domAfter && this.domAfter.remove()
      }
    }, {
      provide: EE => zO.scrollMargins.of((mE => {
        let XE = mE.plugin(EE);
        if (!XE || 0 == XE.gutters.length || !XE.fixed) return null;
        let uE = XE.dom.offsetWidth * mE.scaleX,
          OE = XE.domAfter ? XE.domAfter.offsetWidth * mE.scaleX : 0;
        return mE.textDirection == qm.LTR ? {
          left: uE,
          right: OE
        } : {
          right: uE,
          left: OE
        }
      }))
    });

    function Al(EE) {
      return Array.isArray(EE) ? EE : [EE]
    }

    function Pl(EE, mE, XE) {
      for (; EE.value && EE.from <= XE;) EE.from == XE && mE.push(EE.value), EE.next()
    }
    class ol {
      constructor(EE, mE, XE) {
        this.gutter = EE, this.height = XE, this.i = 0, this.cursor = uE.E.iter(EE.markers, mE.from)
      }
      addElement(EE, mE, XE) {
        let {
          gutter: uE
        } = this, OE = (mE.top - this.height) / EE.scaleY, pE = mE.height / EE.scaleY;
        if (this.i == uE.elements.length) {
          let mE = new Tl(EE, pE, OE, XE);
          uE.elements.push(mE), uE.dom.appendChild(mE.dom)
        } else uE.elements[this.i].update(EE, pE, OE, XE);
        this.height = mE.bottom, this.i++
      }
      line(EE, mE, XE) {
        let uE = [];
        Pl(this.cursor, uE, mE.from), XE.length && (uE = uE.concat(XE));
        let OE = this.gutter.config.lineMarker(EE, mE, uE);
        OE && uE.unshift(OE);
        let pE = this.gutter;
        (0 != uE.length || pE.config.renderEmptyElements) && this.addElement(EE, mE, uE)
      }
      widget(EE, mE) {
        let XE = this.gutter.config.widgetMarker(EE, mE.widget, mE),
          uE = XE ? [XE] : null;
        for (let OE of EE.state.facet(ql)) {
          let XE = OE(EE, mE.widget, mE);
          XE && (uE || (uE = [])).push(XE)
        }
        uE && this.addElement(EE, mE, uE)
      }
      finish() {
        let EE = this.gutter;
        for (; EE.elements.length > this.i;) {
          let mE = EE.elements.pop();
          EE.dom.removeChild(mE.dom), mE.destroy()
        }
      }
    }
    class Jl {
      constructor(EE, mE) {
        this.view = EE, this.config = mE, this.elements = [], this.spacer = null, this.dom = document.createElement("div"), this.dom.className = "cm-gutter" + (this.config.class ? " " + this.config.class : "");
        for (let XE in mE.domEventHandlers) this.dom.addEventListener(XE, (uE => {
          let OE, pE = uE.target;
          if (pE != this.dom && this.dom.contains(pE)) {
            for (; pE.parentNode != this.dom;) pE = pE.parentNode;
            let EE = pE.getBoundingClientRect();
            OE = (EE.top + EE.bottom) / 2
          } else OE = uE.clientY;
          let lE = EE.lineBlockAtHeight(OE - EE.documentTop);
          mE.domEventHandlers[XE](EE, lE, uE) && uE.preventDefault()
        }));
        this.markers = Al(mE.markers(EE)), mE.initialSpacer && (this.spacer = new Tl(EE, 0, 0, [mE.initialSpacer(EE)]), this.dom.appendChild(this.spacer.dom), this.spacer.dom.style.cssText += "visibility: hidden; pointer-events: none")
      }
      update(EE) {
        let mE = this.markers;
        if (this.markers = Al(this.config.markers(EE.view)), this.spacer && this.config.updateSpacer) {
          let mE = this.config.updateSpacer(this.spacer.markers[0], EE);
          mE != this.spacer.markers[0] && this.spacer.update(EE.view, 0, 0, [mE])
        }
        let XE = EE.view.viewport;
        return !uE.E.eq(this.markers, mE, XE.from, XE.to) || !!this.config.lineMarkerChange && this.config.lineMarkerChange(EE)
      }
      destroy() {
        for (let EE of this.elements) EE.destroy()
      }
    }
    class Tl {
      constructor(EE, mE, XE, uE) {
        this.height = -1, this.above = 0, this.markers = [], this.dom = document.createElement("div"), this.dom.className = "cm-gutterElement", this.update(EE, mE, XE, uE)
      }
      update(EE, mE, XE, uE) {
        this.height != mE && (this.height = mE, this.dom.style.height = mE + "px"), this.above != XE && (this.dom.style.marginTop = (this.above = XE) ? XE + "px" : ""),
          function(EE, mE) {
            if (EE.length != mE.length) return !1;
            for (let XE = 0; XE < EE.length; XE++)
              if (!EE[XE].compare(mE[XE])) return !1;
            return !0
          }(this.markers, uE) || this.setMarkers(EE, uE)
      }
      setMarkers(EE, mE) {
        let XE = "cm-gutterElement",
          uE = this.dom.firstChild;
        for (let OE = 0, pE = 0;;) {
          let lE = pE,
            UE = OE < mE.length ? mE[OE++] : null,
            DE = !1;
          if (UE) {
            let EE = UE.elementClass;
            EE && (XE += " " + EE);
            for (let mE = pE; mE < this.markers.length; mE++)
              if (this.markers[mE].compare(UE)) {
                lE = mE, DE = !0;
                break
              }
          } else lE = this.markers.length;
          for (; pE < lE;) {
            let EE = this.markers[pE++];
            if (EE.toDOM) {
              EE.destroy(uE);
              let mE = uE.nextSibling;
              uE.remove(), uE = mE
            }
          }
          if (!UE) break;
          UE.toDOM && (DE ? uE = uE.nextSibling : this.dom.insertBefore(UE.toDOM(EE), uE)), DE && pE++
        }
        this.dom.className = XE, this.markers = mE
      }
      destroy() {
        this.setMarkers(null, [])
      }
    }
    const yl = uE.s.define(),
      bl = uE.s.define(),
      Hl = uE.s.define({
        combine: EE => (0, uE.T)(EE, {
          formatNumber: String,
          domEventHandlers: {}
        }, {
          domEventHandlers(EE, mE) {
            let XE = Object.assign({}, EE);
            for (let uE in mE) {
              let EE = XE[uE],
                OE = mE[uE];
              XE[uE] = EE ? (mE, XE, uE) => EE(mE, XE, uE) || OE(mE, XE, uE) : OE
            }
            return XE
          }
        })
      });
    class hl extends Ul {
      constructor(EE) {
        super(), this.number = EE
      }
      eq(EE) {
        return this.number == EE.number
      }
      toDOM() {
        return document.createTextNode(this.number)
      }
    }

    function jl(EE, mE) {
      return EE.state.facet(Hl).formatNumber(mE, EE.state)
    }
    const zl = Il.compute([Hl], (EE => ({
      class: "cm-lineNumbers",
      renderEmptyElements: !1,
      markers: EE => EE.state.facet(yl),
      lineMarker: (EE, mE, XE) => XE.some((EE => EE.toDOM)) ? null : new hl(jl(EE, EE.state.doc.lineAt(mE.from).number)),
      widgetMarker: (EE, mE, XE) => {
        for (let uE of EE.state.facet(bl)) {
          let OE = uE(EE, mE, XE);
          if (OE) return OE
        }
        return null
      },
      lineMarkerChange: EE => EE.startState.facet(Hl) != EE.state.facet(Hl),
      initialSpacer: EE => new hl(jl(EE, Sl(EE.state.doc.lines))),
      updateSpacer(EE, mE) {
        let XE = jl(mE.view, Sl(mE.view.state.doc.lines));
        return XE == EE.number ? EE : new hl(XE)
      },
      domEventHandlers: EE.facet(Hl).domEventHandlers,
      side: "before"
    })));

    function Ql() {
      let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
      return [Hl.of(EE), Ml(), zl]
    }

    function Sl(EE) {
      let mE = 9;
      for (; mE < EE;) mE = 10 * mE + 9;
      return mE
    }
    const il = new class extends Ul {
        constructor() {
          super(...arguments), this.elementClass = "cm-activeLineGutter"
        }
      },
      sl = Dl.compute(["selection"], (EE => {
        let mE = [],
          XE = -1;
        for (let uE of EE.selection.Dc) {
          let OE = EE.doc.lineAt(uE.head).from;
          OE > XE && (XE = OE, mE.push(il.range(OE)))
        }
        return uE.E.of(mE)
      }));

    function Rl() {
      return sl
    }
  },
  54025: (EE, mE, XE) => {
    XE.d(mE, {
      A: () => fE,
      D: () => ME,
      e: () => uE,
      i: () => LE,
      m: () => lE,
      n: () => CE,
      r: () => qE,
      u: () => BE,
      w: () => KE
    });
    const uE = 1024;
    let OE = 0;
    class pE {
      constructor(EE, mE) {
        this.from = EE, this.to = mE
      }
    }
    class lE {
      constructor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        this.id = OE++, this.perNode = !!EE.perNode, this.deserialize = EE.deserialize || (() => {
          throw new Error("This node type doesn't define a deserialize function")
        }), this.combine = EE.combine || null
      }
      add(EE) {
        if (this.perNode) throw new RangeError("Can't add per-node props to node types");
        return "function" != typeof EE && (EE = qE.match(EE)), mE => {
          let XE = EE(mE);
          return void 0 === XE ? null : [this, XE]
        }
      }
    }
    lE.closedBy = new lE({
      deserialize: EE => EE.split(" ")
    }), lE.openedBy = new lE({
      deserialize: EE => EE.split(" ")
    }), lE.group = new lE({
      deserialize: EE => EE.split(" ")
    }), lE.isolate = new lE({
      deserialize: EE => {
        if (EE && "rtl" != EE && "ltr" != EE && "auto" != EE) throw new RangeError("Invalid value for isolate: " + EE);
        return EE || "auto"
      }
    }), lE.contextHash = new lE({
      perNode: !0
    }), lE.lookAhead = new lE({
      perNode: !0
    }), lE.mounted = new lE({
      perNode: !0
    });
    class UE {
      constructor(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] && arguments[3];
        this.tree = EE, this.overlay = mE, this.parser = XE, this.bracketed = uE
      }
      static get(EE) {
        return EE && EE.props && EE.props[lE.mounted.id]
      }
    }
    const DE = Object.create(null);
    class qE {
      constructor(EE, mE, XE) {
        let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0;
        this.name = EE, this.props = mE, this.id = XE, this.flags = uE
      }
      static define(EE) {
        let mE = EE.props && EE.props.length ? Object.create(null) : DE,
          XE = (EE.top ? 1 : 0) | (EE.skipped ? 2 : 0) | (EE.error ? 4 : 0) | (null == EE.name ? 8 : 0),
          uE = new qE(EE.name || "", mE, EE.id, XE);
        if (EE.props)
          for (let OE of EE.props)
            if (Array.isArray(OE) || (OE = OE(uE)), OE) {
              if (OE[0].perNode) throw new RangeError("Can't store a per-node prop on a node type");
              mE[OE[0].id] = OE[1]
            } return uE
      }
      prop(EE) {
        return this.props[EE.id]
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
      is(EE) {
        if ("string" == typeof EE) {
          if (this.name == EE) return !0;
          let mE = this.prop(lE.group);
          return !!mE && mE.indexOf(EE) > -1
        }
        return this.id == EE
      }
      static match(EE) {
        let mE = Object.create(null);
        for (let XE in EE)
          for (let uE of XE.split(" ")) mE[uE] = EE[XE];
        return EE => {
          for (let XE = EE.prop(lE.group), uE = -1; uE < (XE ? XE.length : 0); uE++) {
            let OE = mE[uE < 0 ? EE.name : XE[uE]];
            if (OE) return OE
          }
        }
      }
    }
    qE.none = new qE("", Object.create(null), 0, 8);
    class CE {
      constructor(EE) {
        this.types = EE;
        for (let mE = 0; mE < EE.length; mE++)
          if (EE[mE].id != mE) throw new RangeError("Node type ids should correspond to array positions when creating a node set")
      }
      extend() {
        let EE = [];
        for (var mE = arguments.length, XE = new Array(mE), uE = 0; uE < mE; uE++) XE[uE] = arguments[uE];
        for (let OE of this.types) {
          let mE = null;
          for (let EE of XE) {
            let XE = EE(OE);
            if (XE) {
              mE || (mE = Object.assign({}, OE.props));
              let EE = XE[1],
                uE = XE[0];
              uE.combine && uE.id in mE && (EE = uE.combine(mE[uE.id], EE)), mE[uE.id] = EE
            }
          }
          EE.push(mE ? new qE(OE.name, mE, OE.id, OE.flags) : OE)
        }
        return new CE(EE)
      }
    }
    const IE = new WeakMap,
      cE = new WeakMap;
    var LE;
    ! function(EE) {
      EE[EE.ExcludeBuffers = 1] = "ExcludeBuffers", EE[EE.IncludeAnonymous = 2] = "IncludeAnonymous", EE[EE.IgnoreMounts = 4] = "IgnoreMounts", EE[EE.IgnoreOverlays = 8] = "IgnoreOverlays", EE[EE.EnterBracketed = 16] = "EnterBracketed"
    }(LE || (LE = {}));
    class ME {
      constructor(EE, mE, XE, uE, OE) {
        if (this.type = EE, this.children = mE, this.positions = XE, this.length = uE, this.props = null, OE && OE.length) {
          this.props = Object.create(null);
          for (let [EE, mE] of OE) this.props["number" == typeof EE ? EE : EE.id] = mE
        }
      }
      toString() {
        let EE = UE.get(this);
        if (EE && !EE.overlay) return EE.tree.toString();
        let mE = "";
        for (let XE of this.children) {
          let EE = XE.toString();
          EE && (mE && (mE += ","), mE += EE)
        }
        return this.type.name ? (/\W/.test(this.type.name) && !this.type.isError ? JSON.stringify(this.type.name) : this.type.name) + (mE.length ? "(" + mE + ")" : "") : mE
      }
      cursor() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0;
        return new QE(this.topNode, EE)
      }
      cursorAt(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          XE = IE.get(this) || this.topNode,
          uE = new QE(XE);
        return uE.moveTo(EE, mE), IE.set(this, uE._tree), uE
      }
      get topNode() {
        return new TE(this, 0, 0, null)
      }
      resolve(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          XE = oE(IE.get(this) || this.topNode, EE, mE, !1);
        return IE.set(this, XE), XE
      }
      resolveInner(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0,
          XE = oE(cE.get(this) || this.topNode, EE, mE, !0);
        return cE.set(this, XE), XE
      }
      resolveStack(EE) {
        return function(EE, mE, XE) {
          let uE = EE.resolveInner(mE, XE),
            OE = null;
          for (let pE = uE instanceof TE ? uE : uE.context.parent; pE; pE = pE.parent)
            if (pE.index < 0) {
              let EE = pE.parent;
              (OE || (OE = [uE])).push(EE.resolve(mE, XE)), pE = EE
            } else {
              let EE = UE.get(pE.tree);
              if (EE && EE.overlay && EE.overlay[0].from <= mE && EE.overlay[EE.overlay.length - 1].to >= mE) {
                let lE = new TE(EE.tree, EE.overlay[0].from + pE.from, -1, pE);
                (OE || (OE = [uE])).push(oE(lE, mE, XE, !1))
              }
            } return OE ? jE(OE) : uE
        }(this, EE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0)
      }
      iterate(EE) {
        let {
          enter: mE,
          leave: XE,
          from: uE = 0,
          to: OE = this.length
        } = EE, pE = EE.mode || 0, lE = (pE & LE.IncludeAnonymous) > 0;
        for (let UE = this.cursor(pE | LE.IncludeAnonymous);;) {
          let EE = !1;
          if (UE.from <= OE && UE.to >= uE && (!lE && UE.type.isAnonymous || !1 !== mE(UE))) {
            if (UE.firstChild()) continue;
            EE = !0
          }
          for (; EE && XE && (lE || !UE.type.isAnonymous) && XE(UE), !UE.nextSibling();) {
            if (!UE.parent()) return;
            EE = !0
          }
        }
      }
      prop(EE) {
        return EE.perNode ? this.props ? this.props[EE.id] : void 0 : this.type.prop(EE)
      }
      get propValues() {
        let EE = [];
        if (this.props)
          for (let mE in this.props) EE.push([+mE, this.props[mE]]);
        return EE
      }
      balance() {
        let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
        return this.children.length <= 8 ? this : RE(qE.none, this.children, this.positions, 0, this.children.length, 0, this.length, ((EE, mE, XE) => new ME(this.type, EE, mE, XE, this.propValues)), EE.makeTree || ((EE, mE, XE) => new ME(qE.none, EE, mE, XE)))
      }
      static build(EE) {
        return function(EE) {
          var mE;
          let {
            buffer: XE,
            nodeSet: OE,
            maxBufferLength: pE = uE,
            reused: UE = [],
            minRepeatType: DE = OE.types.length
          } = EE, qE = Array.isArray(XE) ? new eE(XE, XE.length) : XE, CE = OE.types, IE = 0, cE = 0;

          function LE(EE, mE, XE, uE, lE, ME) {
            let {
              id: eE,
              start: HE,
              end: hE,
              size: jE
            } = qE, zE = cE, QE = IE;
            if (jE < 0) {
              if (qE.next(), -1 == jE) {
                let mE = UE[eE];
                return XE.push(mE), void uE.push(HE - EE)
              }
              if (-3 == jE) return void(IE = eE);
              if (-4 == jE) return void(cE = eE);
              throw new RangeError(`Unrecognized record size: ${jE}`)
            }
            let SE, iE, sE = CE[eE],
              BE = HE - EE;
            if (hE - HE <= pE && (iE = yE(qE.pos - mE, lE))) {
              let mE = new Uint16Array(iE.size - iE.skip),
                XE = qE.pos - iE.size,
                uE = mE.length;
              for (; qE.pos > XE;) uE = bE(iE.start, mE, uE);
              SE = new AE(mE, hE - iE.start, OE), BE = iE.start - EE
            } else {
              let EE = qE.pos - jE;
              qE.next();
              let mE = [],
                XE = [],
                uE = eE >= DE ? eE : -1,
                OE = 0,
                lE = hE;
              for (; qE.pos > EE;) uE >= 0 && qE.id == uE && qE.size >= 0 ? (qE.end <= lE - pE && (JE(mE, XE, HE, OE, qE.end, lE, uE, zE, QE), OE = mE.length, lE = qE.end), qE.next()) : ME > 2500 ? PE(HE, EE, mE, XE) : LE(HE, EE, mE, XE, uE, ME + 1);
              if (uE >= 0 && OE > 0 && OE < mE.length && JE(mE, XE, HE, OE, HE, lE, uE, zE, QE), mE.reverse(), XE.reverse(), uE > -1 && OE > 0) {
                let EE = oE(sE, QE);
                SE = RE(sE, mE, XE, 0, mE.length, 0, hE - HE, EE, EE)
              } else SE = TE(sE, mE, XE, hE - HE, zE - hE, QE)
            }
            XE.push(SE), uE.push(BE)
          }

          function PE(EE, mE, XE, uE) {
            let lE = [],
              UE = 0,
              DE = -1;
            for (; qE.pos > mE;) {
              let {
                id: EE,
                start: mE,
                end: XE,
                size: uE
              } = qE;
              if (uE > 4) qE.next();
              else {
                if (DE > -1 && mE < DE) break;
                DE < 0 && (DE = XE - pE), lE.push(EE, mE, XE), UE++, qE.next()
              }
            }
            if (UE) {
              let mE = new Uint16Array(4 * UE),
                pE = lE[lE.length - 2];
              for (let EE = lE.length - 3, XE = 0; EE >= 0; EE -= 3) mE[XE++] = lE[EE], mE[XE++] = lE[EE + 1] - pE, mE[XE++] = lE[EE + 2] - pE, mE[XE++] = XE;
              XE.push(new AE(mE, lE[2] - pE, OE)), uE.push(pE - EE)
            }
          }

          function oE(EE, mE) {
            return (XE, uE, OE) => {
              let pE, UE, DE = 0,
                qE = XE.length - 1;
              if (qE >= 0 && (pE = XE[qE]) instanceof ME) {
                if (!qE && pE.type == EE && pE.length == OE) return pE;
                (UE = pE.prop(lE.lookAhead)) && (DE = uE[qE] + pE.length + UE)
              }
              return TE(EE, XE, uE, OE, DE, mE)
            }
          }

          function JE(EE, mE, XE, uE, pE, lE, UE, DE, qE) {
            let CE = [],
              IE = [];
            for (; EE.length > uE;) CE.push(EE.pop()), IE.push(mE.pop() + XE - pE);
            EE.push(TE(OE.types[UE], CE, IE, lE - pE, DE - lE, qE)), mE.push(pE - XE)
          }

          function TE(EE, mE, XE, uE, OE, pE, UE) {
            if (pE) {
              let EE = [lE.contextHash, pE];
              UE = UE ? [EE].concat(UE) : [EE]
            }
            if (OE > 25) {
              let EE = [lE.lookAhead, OE];
              UE = UE ? [EE].concat(UE) : [EE]
            }
            return new ME(EE, mE, XE, uE, UE)
          }

          function yE(EE, mE) {
            let XE = qE.fork(),
              uE = 0,
              OE = 0,
              lE = 0,
              UE = XE.end - pE,
              CE = {
                size: 0,
                start: 0,
                skip: 0
              };
            EE: for (let pE = XE.pos - EE; XE.pos > pE;) {
              let EE = XE.size;
              if (XE.id == mE && EE >= 0) {
                CE.size = uE, CE.start = OE, CE.skip = lE, lE += 4, uE += 4, XE.next();
                continue
              }
              let qE = XE.pos - EE;
              if (EE < 0 || qE < pE || XE.start < UE) break;
              let IE = XE.id >= DE ? 4 : 0,
                cE = XE.start;
              for (XE.next(); XE.pos > qE;) {
                if (XE.size < 0) {
                  if (-3 != XE.size && -4 != XE.size) break EE;
                  IE += 4
                } else XE.id >= DE && (IE += 4);
                XE.next()
              }
              OE = cE, uE += EE, lE += IE
            }
            return (mE < 0 || uE == EE) && (CE.size = uE, CE.start = OE, CE.skip = lE), CE.size > 4 ? CE : void 0
          }

          function bE(EE, mE, XE) {
            let {
              id: uE,
              start: OE,
              end: pE,
              size: lE
            } = qE;
            if (qE.next(), lE >= 0 && uE < DE) {
              let UE = XE;
              if (lE > 4) {
                let uE = qE.pos - (lE - 4);
                for (; qE.pos > uE;) XE = bE(EE, mE, XE)
              }
              mE[--XE] = UE, mE[--XE] = pE - EE, mE[--XE] = OE - EE, mE[--XE] = uE
            } else - 3 == lE ? IE = uE : -4 == lE && (cE = uE);
            return XE
          }
          let HE = [],
            hE = [];
          for (; qE.pos > 0;) LE(EE.start || 0, EE.bufferStart || 0, HE, hE, -1, 0);
          let jE = null !== (mE = EE.length) && void 0 !== mE ? mE : HE.length ? hE[0] + HE[0].length : 0;
          return new ME(CE[EE.topID], HE.reverse(), hE.reverse(), jE)
        }(EE)
      }
    }
    ME.empty = new ME(qE.none, [], [], 0);
    class eE {
      constructor(EE, mE) {
        this.buffer = EE, this.index = mE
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
        return new eE(this.buffer, this.index)
      }
    }
    class AE {
      constructor(EE, mE, XE) {
        this.buffer = EE, this.length = mE, this.set = XE
      }
      get type() {
        return qE.none
      }
      toString() {
        let EE = [];
        for (let mE = 0; mE < this.buffer.length;) EE.push(this.childString(mE)), mE = this.buffer[mE + 3];
        return EE.join(",")
      }
      childString(EE) {
        let mE = this.buffer[EE],
          XE = this.buffer[EE + 3],
          uE = this.set.types[mE],
          OE = uE.name;
        if (/\W/.test(OE) && !uE.isError && (OE = JSON.stringify(OE)), XE == (EE += 4)) return OE;
        let pE = [];
        for (; EE < XE;) pE.push(this.childString(EE)), EE = this.buffer[EE + 3];
        return OE + "(" + pE.join(",") + ")"
      }
      findChild(EE, mE, XE, uE, OE) {
        let {
          buffer: pE
        } = this, lE = -1;
        for (let UE = EE; UE != mE && !(PE(OE, uE, pE[UE + 1], pE[UE + 2]) && (lE = UE, XE > 0)); UE = pE[UE + 3]);
        return lE
      }
      slice(EE, mE, XE) {
        let uE = this.buffer,
          OE = new Uint16Array(mE - EE),
          pE = 0;
        for (let lE = EE, UE = 0; lE < mE;) {
          OE[UE++] = uE[lE++], OE[UE++] = uE[lE++] - XE;
          let mE = OE[UE++] = uE[lE++] - XE;
          OE[UE++] = uE[lE++] - EE, pE = Math.max(pE, mE)
        }
        return new AE(OE, pE, this.set)
      }
    }

    function PE(EE, mE, XE, uE) {
      switch (EE) {
        case -2:
          return XE < mE;
        case -1:
          return uE >= mE && XE < mE;
        case 0:
          return XE < mE && uE > mE;
        case 1:
          return XE <= mE && uE > mE;
        case 2:
          return uE > mE;
        case 4:
          return !0
      }
    }

    function oE(EE, mE, XE, uE) {
      for (var OE; EE.from == EE.to || (XE < 1 ? EE.from >= mE : EE.from > mE) || (XE > -1 ? EE.to <= mE : EE.to < mE);) {
        let mE = !uE && EE instanceof TE && EE.index < 0 ? null : EE.parent;
        if (!mE) return EE;
        EE = mE
      }
      let pE = uE ? 0 : LE.IgnoreOverlays;
      if (uE)
        for (let lE = EE, UE = lE.parent; UE; lE = UE, UE = lE.parent) lE instanceof TE && lE.index < 0 && (null === (OE = UE.enter(mE, XE, pE)) || void 0 === OE ? void 0 : OE.from) != lE.from && (EE = UE);
      for (;;) {
        let uE = EE.enter(mE, XE, pE);
        if (!uE) return EE;
        EE = uE
      }
    }
    class JE {
      cursor() {
        return new QE(this, arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : 0)
      }
      getChild(EE) {
        let mE = yE(this, EE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null);
        return mE.length ? mE[0] : null
      }
      getChildren(EE) {
        return yE(this, EE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : null, arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : null)
      }
      resolve(EE) {
        return oE(this, EE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !1)
      }
      resolveInner(EE) {
        return oE(this, EE, arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0, !0)
      }
      matchContext(EE) {
        return bE(this.parent, EE)
      }
      enterUnfinishedNodesBefore(EE) {
        let mE = this.childBefore(EE),
          XE = this;
        for (; mE;) {
          let EE = mE.lastChild;
          if (!EE || EE.to != mE.to) break;
          EE.type.isError && EE.from == EE.to ? (XE = mE, mE = EE.prevSibling) : mE = EE
        }
        return XE
      }
      get node() {
        return this
      }
      get next() {
        return this.parent
      }
    }
    class TE extends JE {
      constructor(EE, mE, XE, uE) {
        super(), this._tree = EE, this.from = mE, this.index = XE, this._parent = uE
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
      nextChild(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : 0;
        for (let pE = this;;) {
          for (let {
              children: lE,
              positions: DE
            } = pE._tree, qE = mE > 0 ? lE.length : -1; EE != qE; EE += mE) {
            let qE, CE = lE[EE],
              IE = DE[EE] + pE.from;
            if (OE & LE.EnterBracketed && CE instanceof ME && (qE = UE.get(CE)) && !qE.overlay && qE.bracketed && XE >= IE && XE <= IE + CE.length || PE(uE, XE, IE, IE + CE.length))
              if (CE instanceof AE) {
                if (OE & LE.ExcludeBuffers) continue;
                let lE = CE.findChild(0, CE.buffer.length, mE, XE - IE, uE);
                if (lE > -1) return new hE(new HE(pE, CE, EE, IE), null, lE)
              } else if (OE & LE.IncludeAnonymous || !CE.type.isAnonymous || SE(CE)) {
              let lE;
              if (!(OE & LE.IgnoreMounts) && (lE = UE.get(CE)) && !lE.overlay) return new TE(lE.tree, IE, EE, pE);
              let DE = new TE(CE, IE, EE, pE);
              return OE & LE.IncludeAnonymous || !DE.type.isAnonymous ? DE : DE.nextChild(mE < 0 ? CE.children.length - 1 : 0, mE, XE, uE, OE)
            }
          }
          if (OE & LE.IncludeAnonymous || !pE.type.isAnonymous) return null;
          if (EE = pE.index >= 0 ? pE.index + mE : mE < 0 ? -1 : pE._parent._tree.children.length, pE = pE._parent, !pE) return null
        }
      }
      get firstChild() {
        return this.nextChild(0, 1, 0, 4)
      }
      get lastChild() {
        return this.nextChild(this._tree.children.length - 1, -1, 0, 4)
      }
      childAfter(EE) {
        return this.nextChild(0, 1, EE, 2)
      }
      childBefore(EE) {
        return this.nextChild(this._tree.children.length - 1, -1, EE, -2)
      }
      prop(EE) {
        return this._tree.prop(EE)
      }
      enter(EE, mE) {
        let XE, uE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0;
        if (!(uE & LE.IgnoreOverlays) && (XE = UE.get(this._tree)) && XE.overlay) {
          let OE = EE - this.from,
            pE = uE & LE.EnterBracketed && XE.bracketed;
          for (let {
              from: EE,
              to: uE
            }
            of XE.overlay)
            if ((mE > 0 || pE ? EE <= OE : EE < OE) && (mE < 0 || pE ? uE >= OE : uE > OE)) return new TE(XE.tree, XE.overlay[0].from + this.from, -1, this)
        }
        return this.nextChild(0, 1, EE, mE, uE)
      }
      nextSignificantParent() {
        let EE = this;
        for (; EE.type.isAnonymous && EE._parent;) EE = EE._parent;
        return EE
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

    function yE(EE, mE, XE, uE) {
      let OE = EE.cursor(),
        pE = [];
      if (!OE.firstChild()) return pE;
      if (null != XE)
        for (let lE = !1; !lE;)
          if (lE = OE.type.is(XE), !OE.nextSibling()) return pE;
      for (;;) {
        if (null != uE && OE.type.is(uE)) return pE;
        if (OE.type.is(mE) && pE.push(OE.node), !OE.nextSibling()) return null == uE ? pE : []
      }
    }

    function bE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE.length - 1;
      for (let uE = EE; XE >= 0; uE = uE.parent) {
        if (!uE) return !1;
        if (!uE.type.isAnonymous) {
          if (mE[XE] && mE[XE] != uE.name) return !1;
          XE--
        }
      }
      return !0
    }
    class HE {
      constructor(EE, mE, XE, uE) {
        this.parent = EE, this.buffer = mE, this.index = XE, this.start = uE
      }
    }
    class hE extends JE {
      get name() {
        return this.type.name
      }
      get from() {
        return this.context.start + this.context.buffer.buffer[this.index + 1]
      }
      get to() {
        return this.context.start + this.context.buffer.buffer[this.index + 2]
      }
      constructor(EE, mE, XE) {
        super(), this.context = EE, this._parent = mE, this.index = XE, this.type = EE.buffer.set.types[EE.buffer.buffer[XE]]
      }
      child(EE, mE, XE) {
        let {
          buffer: uE
        } = this.context, OE = uE.findChild(this.index + 4, uE.buffer[this.index + 3], EE, mE - this.context.start, XE);
        return OE < 0 ? null : new hE(this.context, this, OE)
      }
      get firstChild() {
        return this.child(1, 0, 4)
      }
      get lastChild() {
        return this.child(-1, 0, 4)
      }
      childAfter(EE) {
        return this.child(1, EE, 2)
      }
      childBefore(EE) {
        return this.child(-1, EE, -2)
      }
      prop(EE) {
        return this.type.prop(EE)
      }
      enter(EE, mE) {
        if ((arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0) & LE.ExcludeBuffers) return null;
        let {
          buffer: XE
        } = this.context, uE = XE.findChild(this.index + 4, XE.buffer[this.index + 3], mE > 0 ? 1 : -1, EE - this.context.start, mE);
        return uE < 0 ? null : new hE(this.context, this, uE)
      }
      get parent() {
        return this._parent || this.context.parent.nextSignificantParent()
      }
      externalSibling(EE) {
        return this._parent ? null : this.context.parent.nextChild(this.context.index + EE, EE, 0, 4)
      }
      get nextSibling() {
        let {
          buffer: EE
        } = this.context, mE = EE.buffer[this.index + 3];
        return mE < (this._parent ? EE.buffer[this._parent.index + 3] : EE.buffer.length) ? new hE(this.context, this._parent, mE) : this.externalSibling(1)
      }
      get prevSibling() {
        let {
          buffer: EE
        } = this.context, mE = this._parent ? this._parent.index + 4 : 0;
        return this.index == mE ? this.externalSibling(-1) : new hE(this.context, this._parent, EE.findChild(mE, this.index, -1, 0, 4))
      }
      get tree() {
        return null
      }
      toTree() {
        let EE = [],
          mE = [],
          {
            buffer: XE
          } = this.context,
          uE = this.index + 4,
          OE = XE.buffer[this.index + 3];
        if (OE > uE) {
          let pE = XE.buffer[this.index + 1];
          EE.push(XE.slice(uE, OE, pE)), mE.push(0)
        }
        return new ME(this.type, EE, mE, this.to - this.from)
      }
      toString() {
        return this.context.buffer.childString(this.index)
      }
    }

    function jE(EE) {
      if (!EE.length) return null;
      let mE = 0,
        XE = EE[0];
      for (let pE = 1; pE < EE.length; pE++) {
        let uE = EE[pE];
        (uE.from > XE.from || uE.to < XE.to) && (XE = uE, mE = pE)
      }
      let uE = XE instanceof TE && XE.index < 0 ? null : XE.parent,
        OE = EE.slice();
      return uE ? OE[mE] = uE : OE.splice(mE, 1), new zE(OE, XE)
    }
    class zE {
      constructor(EE, mE) {
        this.heads = EE, this.node = mE
      }
      get next() {
        return jE(this.heads)
      }
    }
    class QE {
      get name() {
        return this.type.name
      }
      constructor(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        if (this.buffer = null, this.stack = [], this.index = 0, this.bufferNode = null, this.mode = mE & ~LE.EnterBracketed, EE instanceof TE) this.yieldNode(EE);
        else {
          this._tree = EE.context.parent, this.buffer = EE.context;
          for (let mE = EE._parent; mE; mE = mE._parent) this.stack.unshift(mE.index);
          this.bufferNode = EE, this.yieldBuf(EE.index)
        }
      }
      yieldNode(EE) {
        return !!EE && (this._tree = EE, this.type = EE.type, this.from = EE.from, this.to = EE.to, !0)
      }
      yieldBuf(EE, mE) {
        this.index = EE;
        let {
          start: XE,
          buffer: uE
        } = this.buffer;
        return this.type = mE || uE.set.types[uE.buffer[EE]], this.from = XE + uE.buffer[EE + 1], this.to = XE + uE.buffer[EE + 2], !0
      }
      yield(EE) {
        return !!EE && (EE instanceof TE ? (this.buffer = null, this.yieldNode(EE)) : (this.buffer = EE.context, this.yieldBuf(EE.index, EE.type)))
      }
      toString() {
        return this.buffer ? this.buffer.buffer.childString(this.index) : this._tree.toString()
      }
      enterChild(EE, mE, XE) {
        if (!this.buffer) return this.yield(this._tree.nextChild(EE < 0 ? this._tree._tree.children.length - 1 : 0, EE, mE, XE, this.mode));
        let {
          buffer: uE
        } = this.buffer, OE = uE.findChild(this.index + 4, uE.buffer[this.index + 3], EE, mE - this.buffer.start, XE);
        return !(OE < 0) && (this.stack.push(this.index), this.yieldBuf(OE))
      }
      firstChild() {
        return this.enterChild(1, 0, 4)
      }
      lastChild() {
        return this.enterChild(-1, 0, 4)
      }
      childAfter(EE) {
        return this.enterChild(1, EE, 2)
      }
      childBefore(EE) {
        return this.enterChild(-1, EE, -2)
      }
      enter(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : this.mode;
        return this.buffer ? !(XE & LE.ExcludeBuffers) && this.enterChild(1, EE, mE) : this.yield(this._tree.enter(EE, mE, XE))
      }
      parent() {
        if (!this.buffer) return this.yieldNode(this.mode & LE.IncludeAnonymous ? this._tree._parent : this._tree.parent);
        if (this.stack.length) return this.yieldBuf(this.stack.pop());
        let EE = this.mode & LE.IncludeAnonymous ? this.buffer.parent : this.buffer.parent.nextSignificantParent();
        return this.buffer = null, this.yieldNode(EE)
      }
      sibling(EE) {
        if (!this.buffer) return !!this._tree._parent && this.yield(this._tree.index < 0 ? null : this._tree._parent.nextChild(this._tree.index + EE, EE, 0, 4, this.mode));
        let {
          buffer: mE
        } = this.buffer, XE = this.stack.length - 1;
        if (EE < 0) {
          let EE = XE < 0 ? 0 : this.stack[XE] + 4;
          if (this.index != EE) return this.yieldBuf(mE.findChild(EE, this.index, -1, 0, 4))
        } else {
          let EE = mE.buffer[this.index + 3];
          if (EE < (XE < 0 ? mE.buffer.length : mE.buffer[this.stack[XE] + 3])) return this.yieldBuf(EE)
        }
        return XE < 0 && this.yield(this.buffer.parent.nextChild(this.buffer.index + EE, EE, 0, 4, this.mode))
      }
      nextSibling() {
        return this.sibling(1)
      }
      prevSibling() {
        return this.sibling(-1)
      }
      atLastNode(EE) {
        let mE, XE, {
          buffer: uE
        } = this;
        if (uE) {
          if (EE > 0) {
            if (this.index < uE.buffer.buffer.length) return !1
          } else
            for (let EE = 0; EE < this.index; EE++)
              if (uE.buffer.buffer[EE + 3] < this.index) return !1;
          ({
            index: mE,
            parent: XE
          } = uE)
        } else({
          index: mE,
          _parent: XE
        } = this._tree);
        for (; XE;
          ({
            index: mE,
            _parent: XE
          } = XE))
          if (mE > -1)
            for (let uE = mE + EE, OE = EE < 0 ? -1 : XE._tree.children.length; uE != OE; uE += EE) {
              let EE = XE._tree.children[uE];
              if (this.mode & LE.IncludeAnonymous || EE instanceof AE || !EE.type.isAnonymous || SE(EE)) return !1
            }
        return !0
      }
      move(EE, mE) {
        if (mE && this.enterChild(EE, 0, 4)) return !0;
        for (;;) {
          if (this.sibling(EE)) return !0;
          if (this.atLastNode(EE) || !this.parent()) return !1
        }
      }
      next() {
        let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(1, EE)
      }
      prev() {
        let EE = !(arguments.length > 0 && void 0 !== arguments[0]) || arguments[0];
        return this.move(-1, EE)
      }
      moveTo(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : 0;
        for (;
          (this.from == this.to || (mE < 1 ? this.from >= EE : this.from > EE) || (mE > -1 ? this.to <= EE : this.to < EE)) && this.parent(););
        for (; this.enterChild(1, EE, mE););
        return this
      }
      get node() {
        if (!this.buffer) return this._tree;
        let EE = this.bufferNode,
          mE = null,
          XE = 0;
        if (EE && EE.context == this.buffer) EE: for (let uE = this.index, OE = this.stack.length; OE >= 0;) {
          for (let pE = EE; pE; pE = pE._parent)
            if (pE.index == uE) {
              if (uE == this.index) return pE;
              mE = pE, XE = OE + 1;
              break EE
            } uE = this.stack[--OE]
        }
        for (let uE = XE; uE < this.stack.length; uE++) mE = new hE(this.buffer, mE, this.stack[uE]);
        return this.bufferNode = new hE(this.buffer, mE, this.index)
      }
      get tree() {
        return this.buffer ? null : this._tree._tree
      }
      iterate(EE, mE) {
        for (let XE = 0;;) {
          let uE = !1;
          if (this.type.isAnonymous || !1 !== EE(this)) {
            if (this.firstChild()) {
              XE++;
              continue
            }
            this.type.isAnonymous || (uE = !0)
          }
          for (;;) {
            if (uE && mE && mE(this), uE = this.type.isAnonymous, !XE) return;
            if (this.nextSibling()) break;
            this.parent(), XE--, uE = !0
          }
        }
      }
      matchContext(EE) {
        if (!this.buffer) return bE(this.node.parent, EE);
        let {
          buffer: mE
        } = this.buffer, {
          types: XE
        } = mE.set;
        for (let uE = EE.length - 1, OE = this.stack.length - 1; uE >= 0; OE--) {
          if (OE < 0) return bE(this._tree, EE, uE);
          let pE = XE[mE.buffer[this.stack[OE]]];
          if (!pE.isAnonymous) {
            if (EE[uE] && EE[uE] != pE.name) return !1;
            uE--
          }
        }
        return !0
      }
    }

    function SE(EE) {
      return EE.children.some((EE => EE instanceof AE || !EE.type.isAnonymous || SE(EE)))
    }
    const iE = new WeakMap;

    function sE(EE, mE) {
      if (!EE.isAnonymous || mE instanceof AE || mE.type != EE) return 1;
      let XE = iE.get(mE);
      if (null == XE) {
        XE = 1;
        for (let uE of mE.children) {
          if (uE.type != EE || !(uE instanceof ME)) {
            XE = 1;
            break
          }
          XE += sE(EE, uE)
        }
        iE.set(mE, XE)
      }
      return XE
    }

    function RE(EE, mE, XE, uE, OE, pE, lE, UE, DE) {
      let qE = 0;
      for (let LE = uE; LE < OE; LE++) qE += sE(EE, mE[LE]);
      let CE = Math.ceil(1.5 * qE / 8),
        IE = [],
        cE = [];
      return function mE(XE, uE, OE, lE, UE) {
        for (let qE = OE; qE < lE;) {
          let OE = qE,
            LE = uE[qE],
            ME = sE(EE, XE[qE]);
          for (qE++; qE < lE; qE++) {
            let mE = sE(EE, XE[qE]);
            if (ME + mE >= CE) break;
            ME += mE
          }
          if (qE == OE + 1) {
            if (ME > CE) {
              let EE = XE[OE];
              mE(EE.children, EE.positions, 0, EE.children.length, uE[OE] + UE);
              continue
            }
            IE.push(XE[OE])
          } else {
            let mE = uE[qE - 1] + XE[qE - 1].length - LE;
            IE.push(RE(EE, XE, uE, OE, qE, LE, mE, null, DE))
          }
          cE.push(LE + UE - pE)
        }
      }(mE, XE, uE, OE, 0), (UE || DE)(IE, cE, lE)
    }
    class BE {
      constructor() {
        this.map = new WeakMap
      }
      setBuffer(EE, mE, XE) {
        let uE = this.map.get(EE);
        uE || this.map.set(EE, uE = new Map), uE.set(mE, XE)
      }
      getBuffer(EE, mE) {
        let XE = this.map.get(EE);
        return XE && XE.get(mE)
      }
      set(EE, mE) {
        EE instanceof hE ? this.setBuffer(EE.context.buffer, EE.index, mE) : EE instanceof TE && this.map.set(EE.tree, mE)
      }
      get(EE) {
        return EE instanceof hE ? this.getBuffer(EE.context.buffer, EE.index) : EE instanceof TE ? this.map.get(EE.tree) : void 0
      }
      cursorSet(EE, mE) {
        EE.buffer ? this.setBuffer(EE.buffer.buffer, EE.index, mE) : this.map.set(EE.tree, mE)
      }
      cursorGet(EE) {
        return EE.buffer ? this.getBuffer(EE.buffer.buffer, EE.index) : this.map.get(EE.tree)
      }
    }
    class fE {
      constructor(EE, mE, XE, uE) {
        let OE = arguments.length > 4 && void 0 !== arguments[4] && arguments[4],
          pE = arguments.length > 5 && void 0 !== arguments[5] && arguments[5];
        this.from = EE, this.to = mE, this.tree = XE, this.offset = uE, this.open = (OE ? 1 : 0) | (pE ? 2 : 0)
      }
      get openStart() {
        return (1 & this.open) > 0
      }
      get openEnd() {
        return (2 & this.open) > 0
      }
      static addTree(EE) {
        let mE = arguments.length > 1 && void 0 !== arguments[1] ? arguments[1] : [],
          XE = arguments.length > 2 && void 0 !== arguments[2] && arguments[2],
          uE = [new fE(0, EE.length, EE, 0, !1, XE)];
        for (let OE of mE) OE.to > EE.length && uE.push(OE);
        return uE
      }
      static applyChanges(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 128;
        if (!mE.length) return EE;
        let uE = [],
          OE = 1,
          pE = EE.length ? EE[0] : null;
        for (let lE = 0, UE = 0, DE = 0;; lE++) {
          let qE = lE < mE.length ? mE[lE] : null,
            CE = qE ? qE.fromA : 1e9;
          if (CE - UE >= XE)
            for (; pE && pE.from < CE;) {
              let mE = pE;
              if (UE >= mE.from || CE <= mE.to || DE) {
                let EE = Math.max(mE.from, UE) - DE,
                  XE = Math.min(mE.to, CE) - DE;
                mE = EE >= XE ? null : new fE(EE, XE, mE.tree, mE.offset + DE, lE > 0, !!qE)
              }
              if (mE && uE.push(mE), pE.to > CE) break;
              pE = OE < EE.length ? EE[OE++] : null
            }
          if (!qE) break;
          UE = qE.toA, DE = qE.toA - qE.toB
        }
        return uE
      }
    }
    class KE {
      startParse(EE, mE, XE) {
        return "string" == typeof EE && (EE = new gE(EE)), XE = XE ? XE.length ? XE.map((EE => new pE(EE.from, EE.to))) : [new pE(0, 0)] : [new pE(0, EE.length)], this.createParse(EE, mE || [], XE)
      }
      parse(EE, mE, XE) {
        let uE = this.startParse(EE, mE, XE);
        for (;;) {
          let EE = uE.advance();
          if (EE) return EE
        }
      }
    }
    class gE {
      constructor(EE) {
        this.string = EE
      }
      get length() {
        return this.string.length
      }
      chunk(EE) {
        return this.string.slice(EE)
      }
      get lineChunks() {
        return !1
      }
      read(EE, mE) {
        return this.string.slice(EE, mE)
      }
    }
    new lE({
      perNode: !0
    })
  },
  54028: (EE, mE, XE) => {
    XE.d(mE, {
      b: () => cE,
      d: () => DE,
      f: () => IE,
      g: () => iE
    });
    var uE = XE(54025);
    let OE = 0;
    class pE {
      constructor(EE, mE, XE, uE) {
        this.name = EE, this.set = mE, this.base = XE, this.modified = uE, this.id = OE++
      }
      toString() {
        let {
          name: EE
        } = this;
        for (let mE of this.modified) mE.name && (EE = `${mE.name}(${EE})`);
        return EE
      }
      static define(EE, mE) {
        let XE = "string" == typeof EE ? EE : "?";
        if (EE instanceof pE && (mE = EE), null === mE || void 0 === mE ? void 0 : mE.base) throw new Error("Can not derive from a modified tag");
        let uE = new pE(XE, [], null, []);
        if (uE.set.push(uE), mE)
          for (let OE of mE.set) uE.set.push(OE);
        return uE
      }
      static defineModifier(EE) {
        let mE = new UE(EE);
        return EE => EE.modified.indexOf(mE) > -1 ? EE : UE.get(EE.base || EE, EE.modified.concat(mE).sort(((EE, mE) => EE.id - mE.id)))
      }
    }
    let lE = 0;
    class UE {
      constructor(EE) {
        this.name = EE, this.instances = [], this.id = lE++
      }
      static get(EE, mE) {
        if (!mE.length) return EE;
        let XE = mE[0].instances.find((XE => {
          return XE.base == EE && (uE = mE, OE = XE.modified, uE.length == OE.length && uE.every(((EE, mE) => EE == OE[mE])));
          var uE, OE
        }));
        if (XE) return XE;
        let uE = [],
          OE = new pE(EE.name, uE, EE, mE);
        for (let pE of mE) pE.instances.push(OE);
        let lE = function(EE) {
          let mE = [
            []
          ];
          for (let XE = 0; XE < EE.length; XE++)
            for (let uE = 0, OE = mE.length; uE < OE; uE++) mE.push(mE[uE].concat(EE[XE]));
          return mE.sort(((EE, mE) => mE.length - EE.length))
        }(mE);
        for (let pE of EE.set)
          if (!pE.modified.length)
            for (let EE of lE) uE.push(UE.get(pE, EE));
        return OE
      }
    }

    function DE(EE) {
      let mE = Object.create(null);
      for (let XE in EE) {
        let uE = EE[XE];
        Array.isArray(uE) || (uE = [uE]);
        for (let EE of XE.split(" "))
          if (EE) {
            let XE = [],
              OE = 2,
              pE = EE;
            for (let mE = 0;;) {
              if ("..." == pE && mE > 0 && mE + 3 == EE.length) {
                OE = 1;
                break
              }
              let uE = /^"(?:[^"\\]|\\.)*?"|[^\/!]+/.exec(pE);
              if (!uE) throw new RangeError("Invalid path: " + EE);
              if (XE.push("*" == uE[0] ? "" : '"' == uE[0][0] ? JSON.parse(uE[0]) : uE[0]), mE += uE[0].length, mE == EE.length) break;
              let lE = EE[mE++];
              if (mE == EE.length && "!" == lE) {
                OE = 0;
                break
              }
              if ("/" != lE) throw new RangeError("Invalid path: " + EE);
              pE = EE.slice(mE)
            }
            let lE = XE.length - 1,
              UE = XE[lE];
            if (!UE) throw new RangeError("Invalid path: " + EE);
            let DE = new CE(uE, OE, lE > 0 ? XE.slice(0, lE) : null);
            mE[UE] = DE.sort(mE[UE])
          }
      }
      return qE.add(mE)
    }
    const qE = new uE.m({
      combine(EE, mE) {
        let XE, uE, OE;
        for (; EE || mE;) {
          if (!EE || mE && EE.depth >= mE.depth ? (OE = mE, mE = mE.next) : (OE = EE, EE = EE.next), XE && XE.mode == OE.mode && !OE.context && !XE.context) continue;
          let pE = new CE(OE.tags, OE.mode, OE.context);
          XE ? XE.next = pE : uE = pE, XE = pE
        }
        return uE
      }
    });
    class CE {
      constructor(EE, mE, XE, uE) {
        this.tags = EE, this.mode = mE, this.context = XE, this.next = uE
      }
      get opaque() {
        return 0 == this.mode
      }
      get inherit() {
        return 1 == this.mode
      }
      sort(EE) {
        return !EE || EE.depth < this.depth ? (this.next = EE, this) : (EE.next = this.sort(EE.next), EE)
      }
      get depth() {
        return this.context ? this.context.length : 0
      }
    }

    function IE(EE, mE) {
      let XE = Object.create(null);
      for (let pE of EE)
        if (Array.isArray(pE.tag))
          for (let EE of pE.tag) XE[EE.id] = pE.class;
        else XE[pE.tag.id] = pE.class;
      let {
        scope: uE,
        all: OE = null
      } = mE || {};
      return {
        style: EE => {
          let mE = OE;
          for (let uE of EE)
            for (let EE of uE.set) {
              let uE = XE[EE.id];
              if (uE) {
                mE = mE ? mE + " " + uE : uE;
                break
              }
            }
          return mE
        },
        scope: uE
      }
    }

    function cE(EE, mE, XE) {
      let uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : 0,
        OE = arguments.length > 4 && void 0 !== arguments[4] ? arguments[4] : EE.length,
        pE = new LE(uE, Array.isArray(mE) ? mE : [mE], XE);
      pE.highlightRange(EE.cursor(), uE, OE, "", pE.highlighters), pE.flush(OE)
    }
    CE.empty = new CE([], 2, null);
    class LE {
      constructor(EE, mE, XE) {
        this.at = EE, this.highlighters = mE, this.span = XE, this.class = ""
      }
      startSpan(EE, mE) {
        mE != this.class && (this.flush(EE), EE > this.at && (this.at = EE), this.class = mE)
      }
      flush(EE) {
        EE > this.at && this.class && this.span(this.at, EE, this.class)
      }
      highlightRange(EE, mE, XE, OE, pE) {
        let {
          type: lE,
          from: UE,
          to: DE
        } = EE;
        if (UE >= XE || DE <= mE) return;
        lE.isTop && (pE = this.highlighters.filter((EE => !EE.scope || EE.scope(lE))));
        let IE = OE,
          cE = function(EE) {
            let mE = EE.type.prop(qE);
            for (; mE && mE.context && !EE.matchContext(mE.context);) mE = mE.next;
            return mE || null
          }(EE) || CE.empty,
          LE = function(EE, mE) {
            let XE = null;
            for (let uE of EE) {
              let EE = uE.style(mE);
              EE && (XE = XE ? XE + " " + EE : EE)
            }
            return XE
          }(pE, cE.tags);
        if (LE && (IE && (IE += " "), IE += LE, 1 == cE.mode && (OE += (OE ? " " : "") + LE)), this.startSpan(Math.max(mE, UE), IE), cE.opaque) return;
        let ME = EE.tree && EE.tree.prop(uE.m.mounted);
        if (ME && ME.overlay) {
          let uE = EE.node.enter(ME.overlay[0].from + UE, 1),
            lE = this.highlighters.filter((EE => !EE.scope || EE.scope(ME.tree.type))),
            qE = EE.firstChild();
          for (let CE = 0, cE = UE;; CE++) {
            let LE = CE < ME.overlay.length ? ME.overlay[CE] : null,
              eE = LE ? LE.from + UE : DE,
              AE = Math.max(mE, cE),
              PE = Math.min(XE, eE);
            if (AE < PE && qE)
              for (; EE.from < PE && (this.highlightRange(EE, AE, PE, OE, pE), this.startSpan(Math.min(PE, EE.to), IE), !(EE.to >= eE) && EE.nextSibling()););
            if (!LE || eE > XE) break;
            cE = LE.to + UE, cE > mE && (this.highlightRange(uE.cursor(), Math.max(mE, LE.from + UE), Math.min(XE, cE), "", lE), this.startSpan(Math.min(XE, cE), IE))
          }
          qE && EE.parent()
        } else if (EE.firstChild()) {
          ME && (OE = "");
          do {
            if (!(EE.to <= mE)) {
              if (EE.from >= XE) break;
              this.highlightRange(EE, mE, XE, OE, pE), this.startSpan(Math.min(XE, EE.to), IE)
            }
          } while (EE.nextSibling());
          EE.parent()
        }
      }
    }
    const ME = pE.define,
      eE = ME(),
      AE = ME(),
      PE = ME(AE),
      oE = ME(AE),
      JE = ME(),
      TE = ME(JE),
      yE = ME(JE),
      bE = ME(),
      HE = ME(bE),
      hE = ME(),
      jE = ME(),
      zE = ME(),
      QE = ME(zE),
      SE = ME(),
      iE = {
        comment: eE,
        lineComment: ME(eE),
        blockComment: ME(eE),
        docComment: ME(eE),
        name: AE,
        variableName: ME(AE),
        typeName: PE,
        tagName: ME(PE),
        propertyName: oE,
        attributeName: ME(oE),
        className: ME(AE),
        labelName: ME(AE),
        namespace: ME(AE),
        macroName: ME(AE),
        literal: JE,
        string: TE,
        docString: ME(TE),
        character: ME(TE),
        attributeValue: ME(TE),
        number: yE,
        integer: ME(yE),
        float: ME(yE),
        bool: ME(JE),
        regexp: ME(JE),
        escape: ME(JE),
        color: ME(JE),
        url: ME(JE),
        keyword: hE,
        self: ME(hE),
        null: ME(hE),
        atom: ME(hE),
        unit: ME(hE),
        modifier: ME(hE),
        operatorKeyword: ME(hE),
        controlKeyword: ME(hE),
        definitionKeyword: ME(hE),
        moduleKeyword: ME(hE),
        operator: jE,
        derefOperator: ME(jE),
        arithmeticOperator: ME(jE),
        logicOperator: ME(jE),
        bitwiseOperator: ME(jE),
        compareOperator: ME(jE),
        updateOperator: ME(jE),
        definitionOperator: ME(jE),
        typeOperator: ME(jE),
        controlOperator: ME(jE),
        punctuation: zE,
        separator: ME(zE),
        bracket: QE,
        angleBracket: ME(QE),
        squareBracket: ME(QE),
        paren: ME(QE),
        brace: ME(QE),
        content: bE,
        heading: HE,
        heading1: ME(HE),
        heading2: ME(HE),
        heading3: ME(HE),
        heading4: ME(HE),
        heading5: ME(HE),
        heading6: ME(HE),
        contentSeparator: ME(bE),
        list: ME(bE),
        quote: ME(bE),
        emphasis: ME(bE),
        strong: ME(bE),
        link: ME(bE),
        monospace: ME(bE),
        strikethrough: ME(bE),
        inserted: ME(),
        deleted: ME(),
        changed: ME(),
        invalid: ME(),
        meta: SE,
        documentMeta: ME(SE),
        annotation: ME(SE),
        processingInstruction: ME(SE),
        definition: pE.defineModifier("definition"),
        constant: pE.defineModifier("constant"),
        function: pE.defineModifier("function"),
        standard: pE.defineModifier("standard"),
        local: pE.defineModifier("local"),
        special: pE.defineModifier("special")
      };
    for (let sE in iE) {
      let EE = iE[sE];
      EE instanceof pE && (EE.name = sE)
    }
    IE([{
      tag: iE.link,
      class: "tok-link"
    }, {
      tag: iE.heading,
      class: "tok-heading"
    }, {
      tag: iE.emphasis,
      class: "tok-emphasis"
    }, {
      tag: iE.strong,
      class: "tok-strong"
    }, {
      tag: iE.keyword,
      class: "tok-keyword"
    }, {
      tag: iE.atom,
      class: "tok-atom"
    }, {
      tag: iE.bool,
      class: "tok-bool"
    }, {
      tag: iE.url,
      class: "tok-url"
    }, {
      tag: iE.labelName,
      class: "tok-labelName"
    }, {
      tag: iE.inserted,
      class: "tok-inserted"
    }, {
      tag: iE.deleted,
      class: "tok-deleted"
    }, {
      tag: iE.literal,
      class: "tok-literal"
    }, {
      tag: iE.string,
      class: "tok-string"
    }, {
      tag: iE.number,
      class: "tok-number"
    }, {
      tag: [iE.regexp, iE.escape, iE.special(iE.string)],
      class: "tok-string2"
    }, {
      tag: iE.variableName,
      class: "tok-variableName"
    }, {
      tag: iE.local(iE.variableName),
      class: "tok-variableName tok-local"
    }, {
      tag: iE.definition(iE.variableName),
      class: "tok-variableName tok-definition"
    }, {
      tag: iE.special(iE.variableName),
      class: "tok-variableName2"
    }, {
      tag: iE.definition(iE.propertyName),
      class: "tok-propertyName tok-definition"
    }, {
      tag: iE.typeName,
      class: "tok-typeName"
    }, {
      tag: iE.namespace,
      class: "tok-namespace"
    }, {
      tag: iE.className,
      class: "tok-className"
    }, {
      tag: iE.macroName,
      class: "tok-macroName"
    }, {
      tag: iE.propertyName,
      class: "tok-propertyName"
    }, {
      tag: iE.operator,
      class: "tok-operator"
    }, {
      tag: iE.comment,
      class: "tok-comment"
    }, {
      tag: iE.meta,
      class: "tok-meta"
    }, {
      tag: iE.invalid,
      class: "tok-invalid"
    }, {
      tag: iE.punctuation,
      class: "tok-punctuation"
    }])
  },
  54034: (EE, mE, XE) => {
    XE.d(mE, {
      c: () => UE.f,
      d: () => lE.x,
      g: () => lE.H,
      i: () => lE.I,
      l: () => UE.m,
      o: () => hX,
      p: () => UE.M,
      q: () => UE.gb
    });
    var uE = XE(1883),
      OE = XE(1875),
      pE = XE(86),
      lE = XE(53995),
      UE = XE(54004),
      DE = XE(54020),
      qE = XE(54025);

    function CE(EE, mE) {
      return XE => {
        let {
          state: uE,
          dispatch: OE
        } = XE;
        if (uE.readOnly) return !1;
        let pE = EE(mE, uE);
        return !!pE && (OE(uE.update(pE)), !0)
      }
    }
    const IE = CE(PE, 0),
      cE = CE(AE, 0),
      LE = CE(((EE, mE) => AE(EE, mE, function(EE) {
        let mE = [];
        for (let XE of EE.selection.Dc) {
          let uE = EE.doc.lineAt(XE.from),
            OE = XE.to <= uE.to ? uE : EE.doc.lineAt(XE.to);
          OE.from > uE.from && OE.from == XE.to && (OE = XE.to == uE.to + 1 ? uE : EE.doc.lineAt(XE.to - 1));
          let pE = mE.length - 1;
          pE >= 0 && mE[pE].to > uE.from ? mE[pE].to = OE.to : mE.push({
            from: uE.from + /^\s*/.exec(uE.text)[0].length,
            to: OE.to
          })
        }
        return mE
      }(mE))), 0);

    function ME(EE, mE) {
      let XE = EE.languageDataAt("commentTokens", mE, 1);
      return XE.length ? XE[0] : {}
    }
    const eE = 50;

    function AE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE.selection.Dc,
        uE = XE.map((EE => ME(mE, EE.from).block));
      if (!uE.every((EE => EE))) return null;
      let OE = XE.map(((EE, XE) => function(EE, mE, XE, uE) {
        let OE, pE, {
            open: lE,
            close: UE
          } = mE,
          DE = EE.sliceDoc(XE - eE, XE),
          qE = EE.sliceDoc(uE, uE + eE),
          CE = /\s*$/.exec(DE)[0].length,
          IE = /^\s*/.exec(qE)[0].length,
          cE = DE.length - CE;
        if (DE.slice(cE - lE.length, cE) == lE && qE.slice(IE, IE + UE.length) == UE) return {
          open: {
            pos: XE - CE,
            margin: CE && 1
          },
          close: {
            pos: uE + IE,
            margin: IE && 1
          }
        };
        uE - XE <= 2 * eE ? OE = pE = EE.sliceDoc(XE, uE) : (OE = EE.sliceDoc(XE, XE + eE), pE = EE.sliceDoc(uE - eE, uE));
        let LE = /^\s*/.exec(OE)[0].length,
          ME = /\s*$/.exec(pE)[0].length,
          AE = pE.length - ME - UE.length;
        return OE.slice(LE, LE + lE.length) == lE && pE.slice(AE, AE + UE.length) == UE ? {
          open: {
            pos: XE + LE + lE.length,
            margin: /\s/.test(OE.charAt(LE + lE.length)) ? 1 : 0
          },
          close: {
            pos: uE - ME - UE.length,
            margin: /\s/.test(pE.charAt(AE - 1)) ? 1 : 0
          }
        } : null
      }(mE, uE[XE], EE.from, EE.to)));
      if (2 != EE && !OE.every((EE => EE))) return {
        changes: mE.changes(XE.map(((EE, mE) => OE[mE] ? [] : [{
          from: EE.from,
          insert: uE[mE].open + " "
        }, {
          from: EE.to,
          insert: " " + uE[mE].close
        }])))
      };
      if (1 != EE && OE.some((EE => EE))) {
        let EE = [];
        for (let mE, XE = 0; XE < OE.length; XE++)
          if (mE = OE[XE]) {
            let OE = uE[XE],
              {
                open: pE,
                close: lE
              } = mE;
            EE.push({
              from: pE.pos - OE.open.length,
              to: pE.pos + pE.margin
            }, {
              from: lE.pos - lE.margin,
              to: lE.pos + OE.close.length
            })
          } return {
          changes: EE
        }
      }
      return null
    }

    function PE(EE, mE) {
      let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : mE.selection.Dc,
        uE = [],
        OE = -1;
      EE: for (let {
          from: pE,
          to: lE
        }
        of XE) {
        let EE, XE = uE.length,
          UE = 1e9;
        for (let DE = pE; DE <= lE;) {
          let XE = mE.doc.lineAt(DE);
          if (void 0 == EE && (EE = ME(mE, XE.from).line, !EE)) continue EE;
          if (XE.from > OE && (pE == lE || lE > XE.from)) {
            OE = XE.from;
            let mE = /^\s*/.exec(XE.text)[0].length,
              pE = mE == XE.length,
              lE = XE.text.slice(mE, mE + EE.length) == EE ? mE : -1;
            mE < XE.text.length && mE < UE && (UE = mE), uE.push({
              line: XE,
              comment: lE,
              token: EE,
              indent: mE,
              empty: pE,
              single: !1
            })
          }
          DE = XE.to + 1
        }
        if (UE < 1e9)
          for (let mE = XE; mE < uE.length; mE++) uE[mE].indent < uE[mE].line.text.length && (uE[mE].indent = UE);
        uE.length == XE + 1 && (uE[XE].single = !0)
      }
      if (2 != EE && uE.some((EE => EE.comment < 0 && (!EE.empty || EE.single)))) {
        let EE = [];
        for (let {
            line: mE,
            token: OE,
            indent: pE,
            empty: lE,
            single: UE
          }
          of uE) !UE && lE || EE.push({
          from: mE.from + pE,
          insert: OE + " "
        });
        let XE = mE.changes(EE);
        return {
          changes: XE,
          selection: mE.selection.map(XE, 1)
        }
      }
      if (1 != EE && uE.some((EE => EE.comment >= 0))) {
        let EE = [];
        for (let {
            line: mE,
            comment: XE,
            token: OE
          }
          of uE)
          if (XE >= 0) {
            let uE = mE.from + XE,
              pE = uE + OE.length;
            " " == mE.text[pE - mE.from] && pE++, EE.push({
              from: uE,
              to: pE
            })
          } return {
          changes: EE
        }
      }
      return null
    }
    const oE = lE.d.define(),
      JE = lE.d.define(),
      TE = lE.s.define(),
      yE = lE.s.define({
        combine: EE => (0, lE.T)(EE, {
          minDepth: 100,
          newGroupDelay: 500,
          joinToEvent: (EE, mE) => mE
        }, {
          minDepth: Math.max,
          newGroupDelay: Math.min,
          joinToEvent: (EE, mE) => (XE, uE) => EE(XE, uE) || mE(XE, uE)
        })
      }),
      bE = lE.I.define({
        create: () => NE.empty,
        update(EE, mE) {
          let XE = mE.state.facet(yE),
            uE = mE.annotation(oE);
          if (uE) {
            let OE = SE.fromTransaction(mE, uE.selection),
              pE = uE.side,
              lE = 0 == pE ? EE.undone : EE.done;
            return lE = OE ? iE(lE, lE.length, XE.minDepth, OE) : fE(lE, mE.startState.selection), new NE(0 == pE ? uE.rest : lE, 0 == pE ? lE : uE.rest)
          }
          let OE = mE.annotation(JE);
          if ("full" != OE && "before" != OE || (EE = EE.isolate()), !1 === mE.annotation(lE.P.addToHistory)) return mE.changes.empty ? EE : EE.addMapping(mE.changes.desc);
          let pE = SE.fromTransaction(mE),
            UE = mE.annotation(lE.P.time),
            DE = mE.annotation(lE.P.userEvent);
          return pE ? EE = EE.addChanges(pE, UE, DE, XE, mE) : mE.selection && (EE = EE.addSelection(mE.startState.selection, UE, DE, XE.newGroupDelay)), "full" != OE && "after" != OE || (EE = EE.isolate()), EE
        },
        toJSON: EE => ({
          done: EE.done.map((EE => EE.toJSON())),
          undone: EE.undone.map((EE => EE.toJSON()))
        }),
        fromJSON: EE => new NE(EE.done.map(SE.fromJSON), EE.undone.map(SE.fromJSON))
      });

    function HE(EE, mE) {
      return function(XE) {
        let {
          state: uE,
          dispatch: OE
        } = XE;
        if (!mE && uE.readOnly) return !1;
        let pE = uE.field(bE, !1);
        if (!pE) return !1;
        let lE = pE.pop(EE, uE, mE);
        return !!lE && (OE(lE), !0)
      }
    }
    const hE = HE(0, !1),
      jE = HE(1, !1),
      zE = HE(0, !0),
      QE = HE(1, !0);
    class SE {
      constructor(EE, mE, XE, uE, OE) {
        this.changes = EE, this.effects = mE, this.mapped = XE, this.startSelection = uE, this.selectionsAfter = OE
      }
      setSelAfter(EE) {
        return new SE(this.changes, this.effects, this.mapped, this.startSelection, EE)
      }
      toJSON() {
        var EE, mE, XE;
        return {
          changes: null === (EE = this.changes) || void 0 === EE ? void 0 : EE.toJSON(),
          mapped: null === (mE = this.mapped) || void 0 === mE ? void 0 : mE.toJSON(),
          startSelection: null === (XE = this.startSelection) || void 0 === XE ? void 0 : XE.toJSON(),
          selectionsAfter: this.selectionsAfter.map((EE => EE.toJSON()))
        }
      }
      static fromJSON(EE) {
        return new SE(EE.changes && lE.ChangeSet.fromJSON(EE.changes), [], EE.mapped && lE.g.fromJSON(EE.mapped), EE.startSelection && lE.m.fromJSON(EE.startSelection), EE.selectionsAfter.map(lE.m.fromJSON))
      }
      static fromTransaction(EE, mE) {
        let XE = RE;
        for (let uE of EE.startState.facet(TE)) {
          let mE = uE(EE);
          mE.length && (XE = XE.concat(mE))
        }
        return !XE.length && EE.changes.empty ? null : new SE(EE.changes.invert(EE.startState.doc), XE, void 0, mE || EE.startState.selection, RE)
      }
      static selection(EE) {
        return new SE(void 0, RE, void 0, void 0, EE)
      }
    }

    function iE(EE, mE, XE, uE) {
      let OE = mE + 1 > XE + 20 ? mE - XE - 1 : 0,
        pE = EE.slice(OE, mE);
      return pE.push(uE), pE
    }

    function sE(EE, mE) {
      return EE.length ? mE.length ? EE.concat(mE) : EE : mE
    }
    const RE = [],
      BE = 200;

    function fE(EE, mE) {
      if (EE.length) {
        let XE = EE[EE.length - 1],
          uE = XE.selectionsAfter.slice(Math.max(0, XE.selectionsAfter.length - BE));
        return uE.length && uE[uE.length - 1].eq(mE) ? EE : (uE.push(mE), iE(EE, EE.length - 1, 1e9, XE.setSelAfter(uE)))
      }
      return [SE.selection([mE])]
    }

    function KE(EE) {
      let mE = EE[EE.length - 1],
        XE = EE.slice();
      return XE[EE.length - 1] = mE.setSelAfter(mE.selectionsAfter.slice(0, mE.selectionsAfter.length - 1)), XE
    }

    function gE(EE, mE) {
      if (!EE.length) return EE;
      let XE = EE.length,
        uE = RE;
      for (; XE;) {
        let OE = WE(EE[XE - 1], mE, uE);
        if (OE.changes && !OE.changes.empty || OE.effects.length) {
          let mE = EE.slice(0, XE);
          return mE[XE - 1] = OE, mE
        }
        mE = OE.mapped, XE--, uE = OE.selectionsAfter
      }
      return uE.length ? [SE.selection(uE)] : RE
    }

    function WE(EE, mE, XE) {
      let uE = sE(EE.selectionsAfter.length ? EE.selectionsAfter.map((EE => EE.map(mE))) : RE, XE);
      if (!EE.changes) return SE.selection(uE);
      let OE = EE.changes.map(mE),
        pE = mE.mapDesc(EE.changes, !0),
        UE = EE.mapped ? EE.mapped.composeDesc(pE) : pE;
      return new SE(OE, lE.H.mapEffects(EE.effects, mE), UE, EE.startSelection.map(pE), uE)
    }
    const xE = /^(input\.type|delete)($|\.)/;
    class NE {
      constructor(EE, mE) {
        let XE = arguments.length > 2 && void 0 !== arguments[2] ? arguments[2] : 0,
          uE = arguments.length > 3 && void 0 !== arguments[3] ? arguments[3] : void 0;
        this.done = EE, this.undone = mE, this.prevTime = XE, this.prevUserEvent = uE
      }
      isolate() {
        return this.prevTime ? new NE(this.done, this.undone) : this
      }
      addChanges(EE, mE, XE, uE, OE) {
        let pE = this.done,
          UE = pE[pE.length - 1];
        return pE = UE && UE.changes && !UE.changes.empty && EE.changes && (!XE || xE.test(XE)) && (!UE.selectionsAfter.length && mE - this.prevTime < uE.newGroupDelay && uE.joinToEvent(OE, function(EE, mE) {
          let XE = [],
            uE = !1;
          return EE.iterChangedRanges(((EE, mE) => XE.push(EE, mE))), mE.iterChangedRanges(((EE, mE, OE, pE) => {
            for (let lE = 0; lE < XE.length;) {
              let EE = XE[lE++],
                mE = XE[lE++];
              pE >= EE && OE <= mE && (uE = !0)
            }
          })), uE
        }(UE.changes, EE.changes)) || "input.type.compose" == XE) ? iE(pE, pE.length - 1, uE.minDepth, new SE(EE.changes.compose(UE.changes), sE(lE.H.mapEffects(EE.effects, UE.changes), UE.effects), UE.mapped, UE.startSelection, RE)) : iE(pE, pE.length, uE.minDepth, EE), new NE(pE, RE, mE, XE)
      }
      addSelection(EE, mE, XE, uE) {
        let OE = this.done.length ? this.done[this.done.length - 1].selectionsAfter : RE;
        return OE.length > 0 && mE - this.prevTime < uE && XE == this.prevUserEvent && XE && /^select($|\.)/.test(XE) && (pE = OE[OE.length - 1], lE = EE, pE.Dc.length == lE.Dc.length && 0 === pE.Dc.filter(((EE, mE) => EE.empty != lE.Dc[mE].empty)).length) ? this : new NE(fE(this.done, EE), this.undone, mE, XE);
        var pE, lE
      }
      addMapping(EE) {
        return new NE(gE(this.done, EE), gE(this.undone, EE), this.prevTime, this.prevUserEvent)
      }
      pop(EE, mE, XE) {
        let uE = 0 == EE ? this.done : this.undone;
        if (0 == uE.length) return null;
        let OE = uE[uE.length - 1],
          pE = OE.selectionsAfter[0] || (OE.startSelection ? OE.startSelection.map(OE.changes.invertedDesc, 1) : mE.selection);
        if (XE && OE.selectionsAfter.length) return mE.update({
          selection: OE.selectionsAfter[OE.selectionsAfter.length - 1],
          annotations: oE.of({
            side: EE,
            rest: KE(uE),
            selection: pE
          }),
          userEvent: 0 == EE ? "select.undo" : "select.redo",
          scrollIntoView: !0
        });
        if (OE.changes) {
          let XE = 1 == uE.length ? RE : uE.slice(0, uE.length - 1);
          return OE.mapped && (XE = gE(XE, OE.mapped)), mE.update({
            changes: OE.changes,
            selection: OE.startSelection,
            effects: OE.effects,
            annotations: oE.of({
              side: EE,
              rest: XE,
              selection: pE
            }),
            filter: !1,
            userEvent: 0 == EE ? "undo" : "redo",
            scrollIntoView: !0
          })
        }
        return null
      }
    }
    NE.empty = new NE(RE, RE);
    const FE = [{
      key: "Mod-z",
      run: hE,
      preventDefault: !0
    }, {
      key: "Mod-y",
      mac: "Mod-Shift-z",
      run: jE,
      preventDefault: !0
    }, {
      linux: "Ctrl-Shift-z",
      run: jE,
      preventDefault: !0
    }, {
      key: "Mod-u",
      run: zE,
      preventDefault: !0
    }, {
      key: "Alt-u",
      mac: "Mod-Shift-u",
      run: QE,
      preventDefault: !0
    }];

    function wE(EE, mE) {
      return lE.m.create(EE.Dc.map(mE), EE.mainIndex)
    }

    function GE(EE, mE) {
      return EE.update({
        selection: mE,
        scrollIntoView: !0,
        userEvent: "select"
      })
    }

    function vE(EE, mE) {
      let {
        state: XE,
        dispatch: uE
      } = EE, OE = wE(XE.selection, mE);
      return !OE.eq(XE.selection, !0) && (uE(GE(XE, OE)), !0)
    }

    function nE(EE, mE) {
      return lE.m.cursor(mE ? EE.to : EE.from)
    }

    function VE(EE, mE) {
      return vE(EE, (XE => XE.empty ? EE.moveByChar(XE, mE) : nE(XE, mE)))
    }

    function YE(EE) {
      return EE.textDirectionAt(EE.state.selection.main.head) == UE.e.LTR
    }
    const kE = EE => VE(EE, !YE(EE)),
      rE = EE => VE(EE, YE(EE));

    function ZE(EE, mE) {
      return vE(EE, (XE => XE.empty ? EE.moveByGroup(XE, mE) : nE(XE, mE)))
    }
    "undefined" != typeof Intl && Intl.Segmenter;

    function dE(EE, mE, XE) {
      if (mE.type.prop(XE)) return !0;
      let uE = mE.to - mE.from;
      return uE && (uE > 2 || /[^\s,.;:]/.test(EE.sliceDoc(mE.from, mE.to))) || mE.firstChild
    }

    function aE(EE, mE, XE) {
      let uE, OE, pE = (0, DE.db)(EE).resolveInner(mE.head),
        UE = XE ? qE.m.closedBy : qE.m.openedBy;
      for (let lE = mE.head;;) {
        let mE = XE ? pE.childAfter(lE) : pE.childBefore(lE);
        if (!mE) break;
        dE(EE, mE, UE) ? pE = mE : lE = XE ? mE.to : mE.from
      }
      return OE = pE.type.prop(UE) && (uE = XE ? (0, DE.V)(EE, pE.from, 1) : (0, DE.V)(EE, pE.to, -1)) && uE.matched ? XE ? uE.end.to : uE.end.from : XE ? pE.to : pE.from, lE.m.cursor(OE, XE ? -1 : 1)
    }

    function tE(EE, mE) {
      return vE(EE, (XE => {
        if (!XE.empty) return nE(XE, mE);
        let uE = EE.moveVertically(XE, mE);
        return uE.head != XE.head ? uE : EE.moveToLineBoundary(XE, mE)
      }))
    }
    const Em = EE => tE(EE, !1),
      mm = EE => tE(EE, !0);

    function Xm(EE) {
      let mE, XE = EE.scrollDOM.clientHeight < EE.scrollDOM.scrollHeight - 2,
        uE = 0,
        OE = 0;
      if (XE) {
        for (let mE of EE.state.facet(UE.f.scrollMargins)) {
          let XE = mE(EE);
          (null === XE || void 0 === XE ? void 0 : XE.top) && (uE = Math.max(null === XE || void 0 === XE ? void 0 : XE.top, uE)), (null === XE || void 0 === XE ? void 0 : XE.bottom) && (OE = Math.max(null === XE || void 0 === XE ? void 0 : XE.bottom, OE))
        }
        mE = EE.scrollDOM.clientHeight - uE - OE
      } else mE = (EE.dom.ownerDocument.defaultView || window).innerHeight;
      return {
        marginTop: uE,
        marginBottom: OE,
        selfScroll: XE,
        height: Math.max(EE.defaultLineHeight, mE - 5)
      }
    }

    function um(EE, mE) {
      let XE, uE = Xm(EE),
        {
          state: OE
        } = EE,
        pE = wE(OE.selection, (XE => XE.empty ? EE.moveVertically(XE, mE, uE.height) : nE(XE, mE)));
      if (pE.eq(OE.selection)) return !1;
      if (uE.selfScroll) {
        let mE = EE.coordsAtPos(OE.selection.main.head),
          lE = EE.scrollDOM.getBoundingClientRect(),
          DE = lE.top + uE.marginTop,
          qE = lE.bottom - uE.marginBottom;
        mE && mE.top > DE && mE.bottom < qE && (XE = UE.f.scrollIntoView(pE.main.head, {
          y: "start",
          yMargin: mE.top - DE
        }))
      }
      return EE.dispatch(GE(OE, pE), {
        effects: XE
      }), !0
    }
    const Om = EE => um(EE, !1),
      pm = EE => um(EE, !0);

    function lm(EE, mE, XE) {
      let uE = EE.lineBlockAt(mE.head),
        OE = EE.moveToLineBoundary(mE, XE);
      if (OE.head == mE.head && OE.head != (XE ? uE.to : uE.from) && (OE = EE.moveToLineBoundary(mE, XE, !1)), !XE && OE.head == uE.from && uE.length) {
        let XE = /^\s*/.exec(EE.state.sliceDoc(uE.from, Math.min(uE.from + 100, uE.to)))[0].length;
        XE && mE.head != uE.from + XE && (OE = lE.m.cursor(uE.from + XE))
      }
      return OE
    }

    function Um(EE, mE, XE) {
      let uE = !1,
        OE = wE(EE.selection, (mE => {
          let OE = (0, DE.V)(EE, mE.head, -1) || (0, DE.V)(EE, mE.head, 1) || mE.head > 0 && (0, DE.V)(EE, mE.head - 1, 1) || mE.head < EE.doc.length && (0, DE.V)(EE, mE.head + 1, -1);
          if (!OE || !OE.end) return mE;
          uE = !0;
          let pE = OE.start.from == mE.head ? OE.end.to : OE.end.from;
          return XE ? lE.m.range(mE.anchor, pE) : lE.m.cursor(pE)
        }));
      return !!uE && (mE(GE(EE, OE)), !0)
    }

    function Dm(EE, mE) {
      let XE = wE(EE.state.selection, (EE => {
        let XE = mE(EE);
        return lE.m.range(EE.anchor, XE.head, XE.goalColumn, XE.bidiLevel || void 0, XE.assoc)
      }));
      return !XE.eq(EE.state.selection) && (EE.dispatch(GE(EE.state, XE)), !0)
    }

    function qm(EE, mE) {
      return Dm(EE, (XE => EE.moveByChar(XE, mE)))
    }
    const Cm = EE => qm(EE, !YE(EE)),
      Im = EE => qm(EE, YE(EE));

    function cm(EE, mE) {
      return Dm(EE, (XE => EE.moveByGroup(XE, mE)))
    }

    function Lm(EE, mE) {
      return Dm(EE, (XE => EE.moveVertically(XE, mE)))
    }
    const Mm = EE => Lm(EE, !1),
      em = EE => Lm(EE, !0);

    function Am(EE, mE) {
      return Dm(EE, (XE => EE.moveVertically(XE, mE, Xm(EE).height)))
    }
    const Pm = EE => Am(EE, !1),
      om = EE => Am(EE, !0),
      Jm = EE => {
        let {
          state: mE,
          dispatch: XE
        } = EE;
        return XE(GE(mE, {
          anchor: 0
        })), !0
      },
      Tm = EE => {
        let {
          state: mE,
          dispatch: XE
        } = EE;
        return XE(GE(mE, {
          anchor: mE.doc.length
        })), !0
      },
      ym = EE => {
        let {
          state: mE,
          dispatch: XE
        } = EE;
        return XE(GE(mE, {
          anchor: mE.selection.main.anchor,
          head: 0
        })), !0
      },
      bm = EE => {
        let {
          state: mE,
          dispatch: XE
        } = EE;
        return XE(GE(mE, {
          anchor: mE.selection.main.anchor,
          head: mE.doc.length
        })), !0
      };

    function Hm(EE, mE) {
      let {
        state: XE
      } = EE, uE = XE.selection, OE = XE.selection.Dc.slice();
      for (let pE of XE.selection.Dc) {
        let uE = XE.doc.lineAt(pE.head);
        if (mE ? uE.to < EE.state.doc.length : uE.from > 0)
          for (let XE = pE;;) {
            let pE = EE.moveVertically(XE, mE);
            if (pE.head < uE.from || pE.head > uE.to) {
              OE.some((EE => EE.head == pE.head)) || OE.push(pE);
              break
            }
            if (pE.head == XE.head) break;
            XE = pE
          }
      }
      return OE.length != uE.Dc.length && (EE.dispatch(GE(XE, lE.m.create(OE, OE.length - 1))), !0)
    }

    function hm(EE, mE) {
      if (EE.state.readOnly) return !1;
      let XE = "delete.selection",
        {
          state: uE
        } = EE,
        OE = uE.changeByRange((uE => {
          let {
            from: OE,
            to: pE
          } = uE;
          if (OE == pE) {
            let lE = mE(uE);
            lE < OE ? (XE = "delete.backward", lE = jm(EE, lE, !1)) : lE > OE && (XE = "delete.forward", lE = jm(EE, lE, !0)), OE = Math.min(OE, lE), pE = Math.max(pE, lE)
          } else OE = jm(EE, OE, !1), pE = jm(EE, pE, !0);
          return OE == pE ? {
            range: uE
          } : {
            changes: {
              from: OE,
              to: pE
            },
            range: lE.m.cursor(OE, OE < uE.head ? -1 : 1)
          }
        }));
      return !OE.changes.empty && (EE.dispatch(uE.update(OE, {
        scrollIntoView: !0,
        userEvent: XE,
        effects: "delete.selection" == XE ? UE.f.announce.of(uE.phrase("Selection deleted")) : void 0
      })), !0)
    }

    function jm(EE, mE, XE) {
      if (EE instanceof UE.f)
        for (let uE of EE.state.facet(UE.f.atomicRanges).map((mE => mE(EE)))) uE.between(mE, mE, ((EE, uE) => {
          EE < mE && uE > mE && (mE = XE ? uE : EE)
        }));
      return mE
    }
    const zm = (EE, mE, XE) => hm(EE, (uE => {
        let OE, pE, UE = uE.from,
          {
            state: qE
          } = EE,
          CE = qE.doc.lineAt(UE);
        if (XE && !mE && UE > CE.from && UE < CE.from + 200 && !/[^ \t]/.test(OE = CE.text.slice(0, UE - CE.from))) {
          if ("\t" == OE[OE.length - 1]) return UE - 1;
          let EE = (0, lE.U)(OE, qE.tabSize) % (0, DE.G)(qE) || (0, DE.G)(qE);
          for (let mE = 0; mE < EE && " " == OE[OE.length - 1 - mE]; mE++) UE--;
          pE = UE
        } else pE = (0, lE.V)(CE.text, UE - CE.from, mE, mE) + CE.from, pE == UE && CE.number != (mE ? qE.doc.lines : 1) ? pE += mE ? 1 : -1 : !mE && /[\ufe00-\ufe0f]/.test(CE.text.slice(pE - CE.from, UE - CE.from)) && (pE = (0, lE.V)(CE.text, pE - CE.from, !1, !1) + CE.from);
        return pE
      })),
      Qm = EE => zm(EE, !1, !0),
      Sm = EE => zm(EE, !0, !1),
      im = (EE, mE) => hm(EE, (XE => {
        let uE = XE.head,
          {
            state: OE
          } = EE,
          pE = OE.doc.lineAt(uE),
          UE = OE.charCategorizer(uE);
        for (let EE = null;;) {
          if (uE == (mE ? pE.to : pE.from)) {
            uE == XE.head && pE.number != (mE ? OE.doc.lines : 1) && (uE += mE ? 1 : -1);
            break
          }
          let DE = (0, lE.V)(pE.text, uE - pE.from, mE) + pE.from,
            qE = pE.text.slice(Math.min(uE, DE) - pE.from, Math.max(uE, DE) - pE.from),
            CE = UE(qE);
          if (null != EE && CE != EE) break;
          " " == qE && uE == XE.head || (EE = CE), uE = DE
        }
        return uE
      })),
      sm = EE => im(EE, !1);

    function Rm(EE) {
      let mE = [],
        XE = -1;
      for (let uE of EE.selection.Dc) {
        let OE = EE.doc.lineAt(uE.from),
          pE = EE.doc.lineAt(uE.to);
        if (uE.empty || uE.to != pE.from || (pE = EE.doc.lineAt(uE.to - 1)), XE >= OE.number) {
          let EE = mE[mE.length - 1];
          EE.to = pE.to, EE.Dc.push(uE)
        } else mE.push({
          from: OE.from,
          to: pE.to,
          Dc: [uE]
        });
        XE = pE.number + 1
      }
      return mE
    }

    function Bm(EE, mE, XE) {
      if (EE.readOnly) return !1;
      let uE = [],
        OE = [];
      for (let pE of Rm(EE)) {
        if (XE ? pE.to == EE.doc.length : 0 == pE.from) continue;
        let mE = EE.doc.lineAt(XE ? pE.to + 1 : pE.from - 1),
          UE = mE.length + 1;
        if (XE) {
          uE.push({
            from: pE.to,
            to: mE.to
          }, {
            from: pE.from,
            insert: mE.text + EE.lineBreak
          });
          for (let mE of pE.Dc) OE.push(lE.m.range(Math.min(EE.doc.length, mE.anchor + UE), Math.min(EE.doc.length, mE.head + UE)))
        } else {
          uE.push({
            from: mE.from,
            to: pE.from
          }, {
            from: pE.to,
            insert: EE.lineBreak + mE.text
          });
          for (let EE of pE.Dc) OE.push(lE.m.range(EE.anchor - UE, EE.head - UE))
        }
      }
      return !!uE.length && (mE(EE.update({
        changes: uE,
        scrollIntoView: !0,
        selection: lE.m.create(OE, EE.selection.mainIndex),
        userEvent: "move.line"
      })), !0)
    }

    function fm(EE, mE, XE) {
      if (EE.readOnly) return !1;
      let uE = [];
      for (let pE of Rm(EE)) XE ? uE.push({
        from: pE.from,
        insert: EE.doc.slice(pE.from, pE.to) + EE.lineBreak
      }) : uE.push({
        from: pE.to,
        insert: EE.lineBreak + EE.doc.slice(pE.from, pE.to)
      });
      let OE = EE.changes(uE);
      return mE(EE.update({
        changes: OE,
        selection: EE.selection.map(OE, XE ? 1 : -1),
        scrollIntoView: !0,
        userEvent: "input.copyline"
      })), !0
    }
    const Km = gm(!1);

    function gm(EE) {
      return mE => {
        let {
          state: XE,
          dispatch: uE
        } = mE;
        if (XE.readOnly) return !1;
        let OE = XE.changeByRange((mE => {
          let {
            from: uE,
            to: OE
          } = mE, pE = XE.doc.lineAt(uE), UE = !EE && uE == OE && function(EE, mE) {
            if (/\(\)|\[\]|\{\}/.test(EE.sliceDoc(mE - 1, mE + 1))) return {
              from: mE,
              to: mE
            };
            let XE, uE = (0, DE.db)(EE).resolveInner(mE),
              OE = uE.childBefore(mE),
              pE = uE.childAfter(mE);
            return OE && pE && OE.to <= mE && pE.from >= mE && (XE = OE.type.prop(qE.m.closedBy)) && XE.indexOf(pE.name) > -1 && EE.doc.lineAt(OE.to).from == EE.doc.lineAt(pE.from).from && !/\S/.test(EE.sliceDoc(OE.to, pE.from)) ? {
              from: OE.to,
              to: pE.from
            } : null
          }(XE, uE);
          EE && (uE = OE = (OE <= pE.to ? pE : XE.doc.lineAt(OE)).to);
          let CE = new DE.f(XE, {
              simulateBreak: uE,
              simulateDoubleBreak: !!UE
            }),
            IE = (0, DE.J)(CE, uE);
          for (null == IE && (IE = (0, lE.U)(/^\s*/.exec(XE.doc.lineAt(uE).text)[0], XE.tabSize)); OE < pE.to && /\s/.test(pE.text[OE - pE.from]);) OE++;
          UE ? ({
            from: uE,
            to: OE
          } = UE) : uE > pE.from && uE < pE.from + 100 && !/\S/.test(pE.text.slice(0, uE)) && (uE = pE.from);
          let cE = ["", (0, DE.O)(XE, IE)];
          return UE && cE.push((0, DE.O)(XE, CE.lineIndent(pE.from, -1))), {
            changes: {
              from: uE,
              to: OE,
              insert: lE.L.of(cE)
            },
            range: lE.m.cursor(uE + 1 + cE[1].length)
          }
        }));
        return uE(XE.update(OE, {
          scrollIntoView: !0,
          userEvent: "input"
        })), !0
      }
    }

    function Wm(EE, mE) {
      let XE = -1;
      return EE.changeByRange((uE => {
        let OE = [];
        for (let lE = uE.from; lE <= uE.to;) {
          let pE = EE.doc.lineAt(lE);
          pE.number > XE && (uE.empty || uE.to > pE.from) && (mE(pE, OE, uE), XE = pE.number), lE = pE.to + 1
        }
        let pE = EE.changes(OE);
        return {
          changes: OE,
          range: lE.m.range(pE.mapPos(uE.anchor, 1), pE.mapPos(uE.head, 1))
        }
      }))
    }
    const xm = EE => {
        let {
          state: mE,
          dispatch: XE
        } = EE;
        return !mE.readOnly && (XE(mE.update(Wm(mE, ((EE, XE) => {
          XE.push({
            from: EE.from,
            insert: mE.facet(DE.R)
          })
        })), {
          userEvent: "input.indent"
        })), !0)
      },
      Nm = EE => {
        let {
          state: mE,
          dispatch: XE
        } = EE;
        return !mE.readOnly && (XE(mE.update(Wm(mE, ((EE, XE) => {
          let uE = /^\s*/.exec(EE.text)[0];
          if (!uE) return;
          let OE = (0, lE.U)(uE, mE.tabSize),
            pE = 0,
            UE = (0, DE.O)(mE, Math.max(0, OE - (0, DE.G)(mE)));
          for (; pE < uE.length && pE < UE.length && uE.charCodeAt(pE) == UE.charCodeAt(pE);) pE++;
          XE.push({
            from: EE.from + pE,
            to: EE.from + uE.length,
            insert: UE.slice(pE)
          })
        })), {
          userEvent: "delete.dedent"
        })), !0)
      },
      Fm = [{
        key: "Alt-ArrowLeft",
        mac: "Ctrl-ArrowLeft",
        run: EE => vE(EE, (mE => aE(EE.state, mE, !YE(EE)))),
        shift: EE => Dm(EE, (mE => aE(EE.state, mE, !YE(EE))))
      }, {
        key: "Alt-ArrowRight",
        mac: "Ctrl-ArrowRight",
        run: EE => vE(EE, (mE => aE(EE.state, mE, YE(EE)))),
        shift: EE => Dm(EE, (mE => aE(EE.state, mE, YE(EE))))
      }, {
        key: "Alt-ArrowUp",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE;
          return Bm(mE, XE, !1)
        }
      }, {
        key: "Shift-Alt-ArrowUp",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE;
          return fm(mE, XE, !1)
        }
      }, {
        key: "Alt-ArrowDown",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE;
          return Bm(mE, XE, !0)
        }
      }, {
        key: "Shift-Alt-ArrowDown",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE;
          return fm(mE, XE, !0)
        }
      }, {
        key: "Mod-Alt-ArrowUp",
        run: EE => Hm(EE, !1)
      }, {
        key: "Mod-Alt-ArrowDown",
        run: EE => Hm(EE, !0)
      }, {
        key: "Escape",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE, uE = mE.selection, OE = null;
          return uE.Dc.length > 1 ? OE = lE.m.create([uE.main]) : uE.main.empty || (OE = lE.m.create([lE.m.cursor(uE.main.head)])), !!OE && (XE(GE(mE, OE)), !0)
        }
      }, {
        key: "Mod-Enter",
        run: gm(!0)
      }, {
        key: "Alt-l",
        mac: "Ctrl-l",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE, uE = Rm(mE).map((EE => {
            let {
              from: XE,
              to: uE
            } = EE;
            return lE.m.range(XE, Math.min(uE + 1, mE.doc.length))
          }));
          return XE(mE.update({
            selection: lE.m.create(uE),
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Mod-i",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE, uE = wE(mE.selection, (EE => {
            let XE = (0, DE.db)(mE),
              uE = XE.resolveStack(EE.from, 1);
            if (EE.empty) {
              let mE = XE.resolveStack(EE.from, -1);
              mE.node.from >= uE.node.from && mE.node.to <= uE.node.to && (uE = mE)
            }
            for (let mE = uE; mE; mE = mE.next) {
              let {
                node: XE
              } = mE;
              if ((XE.from < EE.from && XE.to >= EE.to || XE.to > EE.to && XE.from <= EE.from) && mE.next) return lE.m.range(XE.to, XE.from)
            }
            return EE
          }));
          return !uE.eq(mE.selection) && (XE(GE(mE, uE)), !0)
        },
        preventDefault: !0
      }, {
        key: "Mod-[",
        run: Nm
      }, {
        key: "Mod-]",
        run: xm
      }, {
        key: "Mod-Alt-\\",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE;
          if (mE.readOnly) return !1;
          let uE = Object.create(null),
            OE = new DE.f(mE, {
              overrideIndentation: EE => {
                let mE = uE[EE];
                return null == mE ? -1 : mE
              }
            }),
            pE = Wm(mE, ((EE, XE, pE) => {
              let lE = (0, DE.J)(OE, EE.from);
              if (null == lE) return;
              /\S/.test(EE.text) || (lE = 0);
              let UE = /^\s*/.exec(EE.text)[0],
                qE = (0, DE.O)(mE, lE);
              (UE != qE || pE.from < EE.from + UE.length) && (uE[EE.from] = lE, XE.push({
                from: EE.from,
                to: EE.from + UE.length,
                insert: qE
              }))
            }));
          return pE.changes.empty || XE(mE.update(pE, {
            userEvent: "indent"
          })), !0
        }
      }, {
        key: "Shift-Mod-k",
        run: EE => {
          if (EE.state.readOnly) return !1;
          let {
            state: mE
          } = EE, XE = mE.changes(Rm(mE).map((EE => {
            let {
              from: XE,
              to: uE
            } = EE;
            return XE > 0 ? XE-- : uE < mE.doc.length && uE++, {
              from: XE,
              to: uE
            }
          }))), uE = wE(mE.selection, (mE => {
            let XE;
            if (EE.lineWrapping) {
              let uE = EE.lineBlockAt(mE.head),
                OE = EE.coordsAtPos(mE.head, mE.assoc || 1);
              OE && (XE = uE.bottom + EE.documentTop - OE.bottom + EE.defaultLineHeight / 2)
            }
            return EE.moveVertically(mE, !0, XE)
          })).map(XE);
          return EE.dispatch({
            changes: XE,
            selection: uE,
            scrollIntoView: !0,
            userEvent: "delete.line"
          }), !0
        }
      }, {
        key: "Shift-Mod-\\",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE;
          return Um(mE, XE, !1)
        }
      }, {
        key: "Mod-/",
        run: EE => {
          let {
            state: mE
          } = EE, XE = mE.doc.lineAt(mE.selection.main.from), uE = ME(EE.state, XE.from);
          return uE.line ? IE(EE) : !!uE.block && LE(EE)
        }
      }, {
        key: "Alt-A",
        run: cE
      }, {
        key: "Ctrl-m",
        mac: "Shift-Alt-m",
        run: EE => (EE.setTabFocusMode(), !0)
      }].concat([{
        key: "ArrowLeft",
        run: kE,
        shift: Cm,
        preventDefault: !0
      }, {
        key: "Mod-ArrowLeft",
        mac: "Alt-ArrowLeft",
        run: EE => ZE(EE, !YE(EE)),
        shift: EE => cm(EE, !YE(EE)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowLeft",
        run: EE => vE(EE, (mE => lm(EE, mE, !YE(EE)))),
        shift: EE => Dm(EE, (mE => lm(EE, mE, !YE(EE)))),
        preventDefault: !0
      }, {
        key: "ArrowRight",
        run: rE,
        shift: Im,
        preventDefault: !0
      }, {
        key: "Mod-ArrowRight",
        mac: "Alt-ArrowRight",
        run: EE => ZE(EE, YE(EE)),
        shift: EE => cm(EE, YE(EE)),
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowRight",
        run: EE => vE(EE, (mE => lm(EE, mE, YE(EE)))),
        shift: EE => Dm(EE, (mE => lm(EE, mE, YE(EE)))),
        preventDefault: !0
      }, {
        key: "ArrowUp",
        run: Em,
        shift: Mm,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowUp",
        run: Jm,
        shift: ym
      }, {
        mac: "Ctrl-ArrowUp",
        run: Om,
        shift: Pm
      }, {
        key: "ArrowDown",
        run: mm,
        shift: em,
        preventDefault: !0
      }, {
        mac: "Cmd-ArrowDown",
        run: Tm,
        shift: bm
      }, {
        mac: "Ctrl-ArrowDown",
        run: pm,
        shift: om
      }, {
        key: "PageUp",
        run: Om,
        shift: Pm
      }, {
        key: "PageDown",
        run: pm,
        shift: om
      }, {
        key: "Home",
        run: EE => vE(EE, (mE => lm(EE, mE, !1))),
        shift: EE => Dm(EE, (mE => lm(EE, mE, !1))),
        preventDefault: !0
      }, {
        key: "Mod-Home",
        run: Jm,
        shift: ym
      }, {
        key: "End",
        run: EE => vE(EE, (mE => lm(EE, mE, !0))),
        shift: EE => Dm(EE, (mE => lm(EE, mE, !0))),
        preventDefault: !0
      }, {
        key: "Mod-End",
        run: Tm,
        shift: bm
      }, {
        key: "Enter",
        run: Km,
        shift: Km
      }, {
        key: "Mod-a",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE;
          return XE(mE.update({
            selection: {
              anchor: 0,
              head: mE.doc.length
            },
            userEvent: "select"
          })), !0
        }
      }, {
        key: "Backspace",
        run: Qm,
        shift: Qm,
        preventDefault: !0
      }, {
        key: "Delete",
        run: Sm,
        preventDefault: !0
      }, {
        key: "Mod-Backspace",
        mac: "Alt-Backspace",
        run: sm,
        preventDefault: !0
      }, {
        key: "Mod-Delete",
        mac: "Alt-Delete",
        run: EE => im(EE, !0),
        preventDefault: !0
      }, {
        mac: "Mod-Backspace",
        run: EE => hm(EE, (mE => {
          let XE = EE.moveToLineBoundary(mE, !1).head;
          return mE.head > XE ? XE : Math.max(0, mE.head - 1)
        })),
        preventDefault: !0
      }, {
        mac: "Mod-Delete",
        run: EE => hm(EE, (mE => {
          let XE = EE.moveToLineBoundary(mE, !0).head;
          return mE.head < XE ? XE : Math.min(EE.state.doc.length, mE.head + 1)
        })),
        preventDefault: !0
      }].concat([{
        key: "Ctrl-b",
        run: kE,
        shift: Cm,
        preventDefault: !0
      }, {
        key: "Ctrl-f",
        run: rE,
        shift: Im
      }, {
        key: "Ctrl-p",
        run: Em,
        shift: Mm
      }, {
        key: "Ctrl-n",
        run: mm,
        shift: em
      }, {
        key: "Ctrl-a",
        run: EE => vE(EE, (mE => lE.m.cursor(EE.lineBlockAt(mE.head).from, 1))),
        shift: EE => Dm(EE, (mE => lE.m.cursor(EE.lineBlockAt(mE.head).from)))
      }, {
        key: "Ctrl-e",
        run: EE => vE(EE, (mE => lE.m.cursor(EE.lineBlockAt(mE.head).to, -1))),
        shift: EE => Dm(EE, (mE => lE.m.cursor(EE.lineBlockAt(mE.head).to)))
      }, {
        key: "Ctrl-d",
        run: Sm
      }, {
        key: "Ctrl-h",
        run: Qm
      }, {
        key: "Ctrl-k",
        run: EE => hm(EE, (mE => {
          let XE = EE.lineBlockAt(mE.head).to;
          return mE.head < XE ? XE : Math.min(EE.state.doc.length, mE.head + 1)
        }))
      }, {
        key: "Ctrl-Alt-h",
        run: sm
      }, {
        key: "Ctrl-o",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE;
          if (mE.readOnly) return !1;
          let uE = mE.changeByRange((EE => ({
            changes: {
              from: EE.from,
              to: EE.to,
              insert: lE.L.of(["", ""])
            },
            range: lE.m.cursor(EE.from)
          })));
          return XE(mE.update(uE, {
            scrollIntoView: !0,
            userEvent: "input"
          })), !0
        }
      }, {
        key: "Ctrl-t",
        run: EE => {
          let {
            state: mE,
            dispatch: XE
          } = EE;
          if (mE.readOnly) return !1;
          let uE = mE.changeByRange((EE => {
            if (!EE.empty || 0 == EE.from || EE.from == mE.doc.length) return {
              range: EE
            };
            let XE = EE.from,
              uE = mE.doc.lineAt(XE),
              OE = XE == uE.from ? XE - 1 : (0, lE.V)(uE.text, XE - uE.from, !1) + uE.from,
              pE = XE == uE.to ? XE + 1 : (0, lE.V)(uE.text, XE - uE.from, !0) + uE.from;
            return {
              changes: {
                from: OE,
                to: pE,
                insert: mE.doc.slice(XE, pE).append(mE.doc.slice(OE, XE))
              },
              range: lE.m.cursor(pE)
            }
          }));
          return !uE.changes.empty && (XE(mE.update(uE, {
            scrollIntoView: !0,
            userEvent: "move.character"
          })), !0)
        }
      }, {
        key: "Ctrl-v",
        run: pm
      }].map((EE => ({
        mac: EE.key,
        run: EE.run,
        shift: EE.shift
      }))))),
      wm = {
        key: "Tab",
        run: xm,
        shift: Nm
      };
    var Gm = XE(54040),
      nm = XE(53986),
      Vm = XE(54045),
      Ym = function(EE) {
        void 0 === EE && (EE = {});
        var {
          crosshairCursor: mE = !1
        } = EE, XE = [];
        !1 !== EE.closeBracketsKeymap && (XE = XE.concat(nm.f)), !1 !== EE.defaultKeymap && (XE = XE.concat(Fm)), !1 !== EE.searchKeymap && (XE = XE.concat(Gm.k)), !1 !== EE.historyKeymap && (XE = XE.concat(FE)), !1 !== EE.foldKeymap && (XE = XE.concat(DE.B)), !1 !== EE.completionKeymap && (XE = XE.concat(nm.q)), !1 !== EE.lintKeymap && (XE = XE.concat(Vm.e));
        var uE = [];
        return !1 !== EE.lineNumbers && uE.push((0, UE.R)()), !1 !== EE.highlightActiveLineGutter && uE.push((0, UE.G)()), !1 !== EE.highlightSpecialChars && uE.push((0, UE.I)()), !1 !== EE.history && uE.push(function() {
          let EE = arguments.length > 0 && void 0 !== arguments[0] ? arguments[0] : {};
          return [bE, yE.of(EE), UE.f.domEventHandlers({
            beforeinput(EE, mE) {
              let XE = "historyUndo" == EE.inputType ? hE : "historyRedo" == EE.inputType ? jE : null;
              return !!XE && (EE.preventDefault(), XE(mE))
            }
          })]
        }()), !1 !== EE.foldGutter && uE.push((0, DE.x)()), !1 !== EE.drawSelection && uE.push((0, UE.s)()), !1 !== EE.dropCursor && uE.push((0, UE.t)()), !1 !== EE.allowMultipleSelections && uE.push(lE.o.allowMultipleSelections.of(!0)), !1 !== EE.indentOnInput && uE.push((0, DE.N)()), !1 !== EE.syntaxHighlighting && uE.push((0, DE._)(DE.q, {
          fallback: !0
        })), !1 !== EE.bracketMatching && uE.push((0, DE.k)()), !1 !== EE.closeBrackets && uE.push((0, nm.j)()), !1 !== EE.autocompletion && uE.push((0, nm.c)()), !1 !== EE.rectangularSelection && uE.push((0, UE.Z)()), !1 !== mE && uE.push((0, UE.p)()), !1 !== EE.highlightActiveLine && uE.push((0, UE.H)()), !1 !== EE.highlightSelectionMatches && uE.push((0, Gm.g)()), EE.tabSize && "number" === typeof EE.tabSize && uE.push(DE.R.of(" ".repeat(EE.tabSize))), uE.concat([UE.N.of(XE.flat())]).filter(Boolean)
      },
      km = XE(54028);
    const rm = "#e5c07b",
      Zm = "#e06c75",
      dm = "#56b6c2",
      am = "#ffffff",
      tm = "#abb2bf",
      EX = "#7d8799",
      mX = "#61afef",
      XX = "#98c379",
      uX = "#d19a66",
      OX = "#c678dd",
      pX = "#21252b",
      lX = "#2c313a",
      UX = "#282c34",
      DX = "#353a42",
      qX = "#3E4451",
      CX = "#528bff",
      IX = UE.f.theme({
        "&": {
          color: tm,
          backgroundColor: UX
        },
        ".cm-content": {
          caretColor: CX
        },
        ".cm-cursor, .cm-dropCursor": {
          borderLeftColor: CX
        },
        "&.cm-focused > .cm-scroller > .cm-selectionLayer .cm-selectionBackground, .cm-selectionBackground, .cm-content ::selection": {
          backgroundColor: qX
        },
        ".cm-panels": {
          backgroundColor: pX,
          color: tm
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
          backgroundColor: UX,
          color: EX,
          border: "none"
        },
        ".cm-activeLineGutter": {
          backgroundColor: lX
        },
        ".cm-foldPlaceholder": {
          backgroundColor: "transparent",
          border: "none",
          color: "#ddd"
        },
        ".cm-tooltip": {
          border: "none",
          backgroundColor: DX
        },
        ".cm-tooltip .cm-tooltip-arrow:before": {
          borderTopColor: "transparent",
          borderBottomColor: "transparent"
        },
        ".cm-tooltip .cm-tooltip-arrow:after": {
          borderTopColor: DX,
          borderBottomColor: DX
        },
        ".cm-tooltip-autocomplete": {
          "& > ul > li[aria-selected]": {
            backgroundColor: lX,
            color: tm
          }
        }
      }, {
        dark: !0
      }),
      cX = DE.d.define([{
        tag: km.g.keyword,
        color: OX
      }, {
        tag: [km.g.name, km.g.deleted, km.g.character, km.g.propertyName, km.g.macroName],
        color: Zm
      }, {
        tag: [km.g.function(km.g.variableName), km.g.labelName],
        color: mX
      }, {
        tag: [km.g.color, km.g.constant(km.g.name), km.g.standard(km.g.name)],
        color: uX
      }, {
        tag: [km.g.definition(km.g.name), km.g.separator],
        color: tm
      }, {
        tag: [km.g.typeName, km.g.className, km.g.number, km.g.changed, km.g.annotation, km.g.modifier, km.g.self, km.g.namespace],
        color: rm
      }, {
        tag: [km.g.operator, km.g.operatorKeyword, km.g.url, km.g.escape, km.g.regexp, km.g.link, km.g.special(km.g.string)],
        color: dm
      }, {
        tag: [km.g.meta, km.g.comment],
        color: EX
      }, {
        tag: km.g.strong,
        fontWeight: "bold"
      }, {
        tag: km.g.emphasis,
        fontStyle: "italic"
      }, {
        tag: km.g.strikethrough,
        textDecoration: "line-through"
      }, {
        tag: km.g.link,
        color: EX,
        textDecoration: "underline"
      }, {
        tag: km.g.heading,
        fontWeight: "bold",
        color: Zm
      }, {
        tag: [km.g.atom, km.g.bool, km.g.special(km.g.variableName)],
        color: uX
      }, {
        tag: [km.g.processingInstruction, km.g.string, km.g.inserted],
        color: XX
      }, {
        tag: km.g.invalid,
        color: am
      }]),
      LX = [IX, (0, DE._)(cX)];
    var MX = UE.f.theme({
      "&": {
        backgroundColor: "#fff"
      }
    }, {
      dark: !1
    });
    class eX {
      constructor(EE, mE) {
        this.timeLeftMS = void 0, this.timeoutMS = void 0, this.isCancelled = !1, this.isTimeExhausted = !1, this.callbacks = [], this.timeLeftMS = mE, this.timeoutMS = mE, this.callbacks.push(EE)
      }
      KI() {
        if (!this.isCancelled && !this.isTimeExhausted && (this.timeLeftMS--, this.timeLeftMS <= 0)) {
          this.isTimeExhausted = !0;
          var EE = this.callbacks.slice();
          this.callbacks.length = 0, EE.forEach((EE => {
            try {
              EE()
            } catch (mE) {
              console.error("TimeoutLatch callback error:", mE)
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
    class AX {
      constructor() {
        this.interval = null, this.latches = new Set
      }
      add(EE) {
        this.latches.add(EE), this.start()
      }
      remove(EE) {
        this.latches.delete(EE), 0 === this.latches.size && this.stop()
      }
      start() {
        null === this.interval && (this.interval = setInterval((() => {
          this.latches.forEach((EE => {
            EE.KI(), EE.isDone && this.remove(EE)
          }))
        }), 1))
      }
      stop() {
        null !== this.interval && (clearInterval(this.interval), this.interval = null)
      }
    }
    var PX = null,
      oX = lE.d.define(),
      JX = [];

    function TX(EE) {
      var {
        value: mE,
        selection: XE,
        onChange: uE,
        onStatistics: OE,
        onCreateEditor: DE,
        onUpdate: qE,
        extensions: CE = JX,
        autoFocus: IE,
        theme: cE = "light",
        height: LE = null,
        minHeight: ME = null,
        maxHeight: eE = null,
        width: AE = null,
        minWidth: PE = null,
        maxWidth: oE = null,
        placeholder: JE = "",
        editable: TE = !0,
        readOnly: yE = !1,
        indentWithTab: bE = !0,
        basicSetup: HE = !0,
        root: hE,
        initialState: jE
      } = EE, [zE, QE] = (0, pE.useState)(), [SE, iE] = (0, pE.useState)(), [sE, RE] = (0, pE.useState)(), BE = (0, pE.useState)((() => ({
        current: null
      })))[0], fE = (0, pE.useState)((() => ({
        current: null
      })))[0], KE = UE.f.theme({
        "&": {
          height: LE,
          minHeight: ME,
          maxHeight: eE,
          width: AE,
          minWidth: PE,
          maxWidth: oE
        },
        "& .cm-scroller": {
          height: "100% !important"
        }
      }), gE = UE.f.updateListener.of((EE => {
        if (EE.docChanged && "function" === typeof uE && !EE.transactions.some((EE => EE.annotation(oX)))) {
          BE.current ? BE.current.reset() : (BE.current = new eX((() => {
            if (fE.current) {
              var EE = fE.current;
              fE.current = null, EE()
            }
            BE.current = null
          }), 200), ("undefined" === typeof window ? new AX : (PX || (PX = new AX), PX)).add(BE.current));
          var mE = EE.state.doc.toString();
          uE(mE, EE)
        }
        OE && OE((EE => ({
          line: EE.state.doc.lineAt(EE.state.selection.main.from),
          lineCount: EE.state.doc.lines,
          lineBreak: EE.state.lineBreak,
          length: EE.state.doc.length,
          readOnly: EE.state.readOnly,
          tabSize: EE.state.tabSize,
          selection: EE.state.selection,
          selectionAsSingle: EE.state.selection.asSingle().main,
          Dc: EE.state.selection.Dc,
          selectionCode: EE.state.sliceDoc(EE.state.selection.main.from, EE.state.selection.main.to),
          selections: EE.state.selection.Dc.map((mE => EE.state.sliceDoc(mE.from, mE.to))),
          selectedText: EE.state.selection.Dc.some((EE => !EE.empty))
        }))(EE))
      })), WE = function(EE) {
        void 0 === EE && (EE = {});
        var {
          indentWithTab: mE = !0,
          editable: XE = !0,
          readOnly: uE = !1,
          theme: OE = "light",
          placeholder: pE = "",
          basicSetup: DE = !0
        } = EE, qE = [];
        switch (mE && qE.unshift(UE.N.of([wm])), DE && ("boolean" === typeof DE ? qE.unshift(Ym()) : qE.unshift(Ym(DE))), pE && qE.unshift((0, UE.Y)(pE)), OE) {
          case "light":
            qE.push(MX);
            break;
          case "dark":
            qE.push(LX);
            break;
          case "none":
            break;
          default:
            qE.push(OE)
        }
        return !1 === XE && qE.push(UE.f.editable.of(!1)), uE && qE.push(lE.o.readOnly.of(!0)), [...qE]
      }({
        theme: cE,
        editable: TE,
        readOnly: yE,
        placeholder: JE,
        indentWithTab: bE,
        basicSetup: HE
      }), xE = [gE, KE, ...WE];
      return qE && "function" === typeof qE && xE.push(UE.f.updateListener.of(qE)), xE = xE.concat(CE), (0, pE.useLayoutEffect)((() => {
        if (zE && !sE) {
          var EE = {
              doc: mE,
              selection: XE,
              extensions: xE
            },
            uE = jE ? lE.o.fromJSON(jE.json, EE, jE.fields) : lE.o.create(EE);
          if (RE(uE), !SE) {
            var OE = new UE.f({
              state: uE,
              parent: zE,
              root: hE
            });
            iE(OE), DE && DE(OE, uE)
          }
        }
        return () => {
          SE && (RE(void 0), iE(void 0))
        }
      }), [zE, sE]), (0, pE.useEffect)((() => {
        EE.container && QE(EE.container)
      }), [EE.container]), (0, pE.useEffect)((() => () => {
        SE && (SE.destroy(), iE(void 0)), BE.current && (BE.current.cancel(), BE.current = null)
      }), [SE]), (0, pE.useEffect)((() => {
        IE && SE && SE.focus()
      }), [IE, SE]), (0, pE.useEffect)((() => {
        SE && SE.dispatch({
          effects: lE.H.reconfigure.of(xE)
        })
      }), [cE, CE, LE, ME, eE, AE, PE, oE, JE, TE, yE, bE, HE, uE, qE]), (0, pE.useEffect)((() => {
        if (void 0 !== mE) {
          var EE = SE ? SE.state.doc.toString() : "";
          if (SE && mE !== EE) {
            var XE = () => {
              SE && mE !== SE.state.doc.toString() && SE.dispatch({
                changes: {
                  from: 0,
                  to: SE.state.doc.toString().length,
                  insert: mE || ""
                },
                annotations: [oX.of(!0)]
              })
            };
            BE.current && !BE.current.isDone ? fE.current = XE : XE()
          }
        }
      }), [mE, SE]), {
        state: sE,
        setState: RE,
        view: SE,
        setView: iE,
        container: zE,
        setContainer: QE
      }
    }
    var yX = XE(1412),
      bX = ["className", "value", "selection", "extensions", "onChange", "onStatistics", "onCreateEditor", "onUpdate", "autoFocus", "theme", "height", "minHeight", "maxHeight", "width", "minWidth", "maxWidth", "basicSetup", "placeholder", "indentWithTab", "editable", "readOnly", "root", "initialState"],
      HX = (0, pE.forwardRef)(((EE, mE) => {
        var {
          className: XE,
          value: lE = "",
          selection: UE,
          extensions: DE = [],
          onChange: qE,
          onStatistics: CE,
          onCreateEditor: IE,
          onUpdate: cE,
          autoFocus: LE,
          theme: ME = "light",
          height: eE,
          minHeight: AE,
          maxHeight: PE,
          width: oE,
          minWidth: JE,
          maxWidth: TE,
          basicSetup: yE,
          placeholder: bE,
          indentWithTab: HE,
          editable: hE,
          readOnly: jE,
          root: zE,
          initialState: QE
        } = EE, SE = (0, OE.d)(EE, bX), iE = (0, pE.useRef)(null), {
          state: sE,
          view: RE,
          container: BE,
          setContainer: fE
        } = TX({
          root: zE,
          value: lE,
          autoFocus: LE,
          theme: ME,
          height: eE,
          minHeight: AE,
          maxHeight: PE,
          width: oE,
          minWidth: JE,
          maxWidth: TE,
          basicSetup: yE,
          placeholder: bE,
          indentWithTab: HE,
          editable: hE,
          readOnly: jE,
          selection: UE,
          onChange: qE,
          onStatistics: CE,
          onCreateEditor: IE,
          onUpdate: cE,
          extensions: DE,
          initialState: QE
        });
        (0, pE.useImperativeHandle)(mE, (() => ({
          editor: iE.current,
          state: sE,
          view: RE
        })), [iE, BE, sE, RE]);
        var KE = (0, pE.useCallback)((EE => {
          iE.current = EE, fE(EE)
        }), [fE]);
        if ("string" !== typeof lE) throw new Error("value must be typeof string but got " + typeof lE);
        var gE = "string" === typeof ME ? "cm-theme-" + ME : "cm-theme";
        return (0, yX.jsx)("div", (0, uE.e)({
          ref: KE,
          className: gE + (XE ? " " + XE : "")
        }, SE))
      }));
    HX.displayName = "CodeMirror";
    const hX = HX
  },
  54015: (EE, mE, XE) => {
    function uE() {
      var EE = arguments[0];
      "string" == typeof EE && (EE = document.createElement(EE));
      var mE = 1,
        XE = arguments[1];
      if (XE && "object" == typeof XE && null == XE.nodeType && !Array.isArray(XE)) {
        for (var uE in XE)
          if (Object.prototype.hasOwnProperty.call(XE, uE)) {
            var pE = XE[uE];
            "string" == typeof pE ? EE.setAttribute(uE, pE) : null != pE && (EE[uE] = pE)
          } mE++
      }
      for (; mE < arguments.length; mE++) OE(EE, arguments[mE]);
      return EE
    }

    function OE(EE, mE) {
      if ("string" == typeof mE) EE.appendChild(document.createTextNode(mE));
      else if (null == mE);
      else if (null != mE.nodeType) EE.appendChild(mE);
      else {
        if (!Array.isArray(mE)) throw new RangeError("Unsupported child node: " + mE);
        for (var XE = 0; XE < mE.length; XE++) OE(EE, mE[XE])
      }
    }
    XE.d(mE, {
      b: () => uE
    })
  },
  54011: (EE, mE, XE) => {
    XE.d(mE, {
      e: () => lE
    });
    const uE = "undefined" == typeof Symbol ? "__\u037c" : Symbol.for("\u037c"),
      OE = "undefined" == typeof Symbol ? "__styleSet" + Math.floor(1e8 * Math.random()) : Symbol("styleSet"),
      pE = "undefined" != typeof globalThis ? globalThis : "undefined" != typeof window ? window : {};
    class lE {
      constructor(EE, mE) {
        this.rules = [];
        let {
          finish: XE
        } = mE || {};

        function uE(EE) {
          return /^@/.test(EE) ? [EE] : EE.split(/,\s*/)
        }

        function OE(EE, mE, pE, lE) {
          let UE = [],
            DE = /^@(\w+)\b/.exec(EE[0]),
            qE = DE && "keyframes" == DE[1];
          if (DE && null == mE) return pE.push(EE[0] + ";");
          for (let XE in mE) {
            let lE = mE[XE];
            if (/&/.test(XE)) OE(XE.split(/,\s*/).map((mE => EE.map((EE => mE.replace(/&/, EE))))).reduce(((EE, mE) => EE.concat(mE))), lE, pE);
            else if (lE && "object" == typeof lE) {
              if (!DE) throw new RangeError("The value of a property (" + XE + ") should be a primitive value.");
              OE(uE(XE), lE, UE, qE)
            } else null != lE && UE.push(XE.replace(/_.*/, "").replace(/[A-Z]/g, (EE => "-" + EE.toLowerCase())) + ": " + lE + ";")
          }(UE.length || qE) && pE.push((!XE || DE || lE ? EE : EE.map(XE)).join(", ") + " {" + UE.join(" ") + "}")
        }
        for (let pE in EE) OE(uE(pE), EE[pE], this.rules)
      }
      getRules() {
        return this.rules.join("\n")
      }
      static newName() {
        let EE = pE[uE] || 1;
        return pE[uE] = EE + 1, "\u037c" + EE.toString(36)
      }
      static mount(EE, mE, XE) {
        let uE = EE[OE],
          pE = XE && XE.nonce;
        uE ? pE && uE.setNonce(pE) : uE = new DE(EE, pE), uE.mount(Array.isArray(mE) ? mE : [mE], EE)
      }
    }
    let UE = new Map;
    class DE {
      constructor(EE, mE) {
        let XE = EE.ownerDocument || EE,
          uE = XE.defaultView;
        if (!EE.head && EE.adoptedStyleSheets && uE.CSSStyleSheet) {
          let mE = UE.get(XE);
          if (mE) return EE[OE] = mE;
          this.sheet = new uE.CSSStyleSheet, UE.set(XE, this)
        } else this.styleTag = XE.createElement("style"), mE && this.styleTag.setAttribute("nonce", mE);
        this.modules = [], EE[OE] = this
      }
      mount(EE, mE) {
        let XE = this.sheet,
          uE = 0,
          OE = 0;
        for (let pE = 0; pE < EE.length; pE++) {
          let mE = EE[pE],
            lE = this.modules.indexOf(mE);
          if (lE < OE && lE > -1 && (this.modules.splice(lE, 1), OE--, lE = -1), -1 == lE) {
            if (this.modules.splice(OE++, 0, mE), XE)
              for (let EE = 0; EE < mE.rules.length; EE++) XE.insertRule(mE.rules[EE], uE++)
          } else {
            for (; OE < lE;) uE += this.modules[OE++].rules.length;
            uE += mE.rules.length, OE++
          }
        }
        if (XE) mE.adoptedStyleSheets.indexOf(this.sheet) < 0 && (mE.adoptedStyleSheets = [this.sheet, ...mE.adoptedStyleSheets]);
        else {
          let EE = "";
          for (let mE = 0; mE < this.modules.length; mE++) EE += this.modules[mE].getRules() + "\n";
          this.styleTag.textContent = EE;
          let XE = mE.head || mE;
          this.styleTag.parentNode != XE && XE.insertBefore(this.styleTag, XE.firstChild)
        }
      }
      setNonce(EE) {
        this.styleTag && this.styleTag.getAttribute("nonce") != EE && this.styleTag.setAttribute("nonce", EE)
      }
    }
  }
};
Object.freeze(modules);
for (const EE in modules) Object.freeze(modules[EE]);